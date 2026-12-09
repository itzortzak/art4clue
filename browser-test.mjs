import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, firefox, webkit } from "playwright";
import { expandPracticeCases } from "./logic.js";

const require = createRequire(import.meta.url);
const axeFile = require.resolve("axe-core/axe.min.js");
const root = fileURLToPath(new URL(".", import.meta.url));
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp"
};

let simulateOffline = false;
const server = createServer(async (req, res) => {
  if (simulateOffline) {
    req.socket.destroy();
    return;
  }
  const path = new URL(req.url, "http://localhost").pathname;
  const prefix = "/art4clue/";
  if (path === prefix + "axe-test.js") {
    res.writeHead(200, { "Content-Type": "text/javascript" }).end(await readFile(axeFile));
    return;
  }
  const relativized = path.slice(prefix.length) || "index.html";
  const file = resolve(root, relativized);
  if (!path.startsWith(prefix) || !file.startsWith(resolve(root) + sep) || !types[extname(file)]) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});
const base = "http://127.0.0.1:" + server.address().port + "/art4clue/";
const data = JSON.parse(await readFile(new URL("content.json", import.meta.url), "utf8"));
data.cases = expandPracticeCases(data.cases);
const game = data.cases[0];
const engines = { chromium, firefox, webkit };
const sizes = [{ width: 320, height: 700 }, { width: 768, height: 1024 }, { width: 1440, height: 900 }];

async function widthFits(page) {
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  assert.ok(fits, "Horizontal overflow at " + page.viewportSize().width + " on " + page.url());
}

async function assertPressed(link, val) {
  assert.equal(await link.getAttribute("aria-current"), val);
}

async function accessibility(page, screen) {
  const available = await page.evaluate(() => Boolean(window.axe));
  if (!available) await page.addScriptTag({ url: base + "axe-test.js" });
  const result = await page.evaluate(() => window.axe.run({
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }
  }));
  assert.deepEqual(result.violations.map(rule => ({
    id: rule.id, nodes: rule.nodes.map(node => node.target)
  })), [], "Accessibility rules violated on " + screen);
  console.log("Chromium WCAG-tagged scan passed on " + screen);
}

async function browse(browser, viewport, audit) {
  const context = await browser.newContext({ viewport });
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(10_000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base);
    await page.getByRole("heading", { name: "Παρατήρησε. Ερμήνευσε. Ανακάλυψε." }).waitFor();
    assert.equal(await page.locator("html").getAttribute("lang"), "el");
    if (audit) {
      await accessibility(page, "Greek home, light theme");
      await page.locator("#theme").click();
      await accessibility(page, "Greek home, dark theme");
      await page.locator("#theme").click();
    }
    await widthFits(page);

    const nav = page.getByRole("navigation");
    await assertPressed(nav.getByRole("link", { name: "Αρχική", exact: true }), "page");
    await page.locator("#skip").focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.id), "main");
    await page.locator("#language").selectOption("en");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await nav.getByRole("link", { name: "Thematic routes" }).click();
    await page.getByRole("heading", { name: "Thematic routes", exact: true }).waitFor();
    await widthFits(page);
    const route = data.routes.find(item => item.id === "architecture-ages");
    await page.getByRole("button", { name: "Open " + route.title.en }).click();
    await page.getByRole("heading", { name: route.title.en, exact: true, level: 1 }).waitFor();
    await page.getByRole("searchbox").waitFor();
    await assertPressed(nav.getByRole("link", { name: "Thematic routes" }), "page");
    assert.equal(await page.locator("main .exhibit-card").count(), 40);
    assert.equal(await page.getByLabel("Access filter").count(), 0);
    const last = data.cases.find(entry => entry.id === route.caseIds.at(-1));
    await page.getByRole("button", { name: "Open " + last.title.en, exact: true }).click();
    await page.getByRole("button", { name: "Examine the artwork" }).click();
    await page.getByRole("heading", { name: last.questions[0].prompt.en }).waitFor();
    await page.getByRole("button", { name: "Back", exact: true }).click();
    const temple = data.cases.find(entry => entry.id === "route-architecture-ages-02");
    await page.getByRole("button", { name: "Open " + temple.title.en }).click();
    await page.getByRole("heading", { name: temple.title.en, exact: true }).waitFor();
    await widthFits(page);
    await nav.getByRole("link", { name: "Main cases" }).click();
    await page.getByRole("searchbox").fill(game.title.en);
    await page.getByRole("button", { name: "Open " + game.title.en }).click();
    await page.getByRole("heading", { name: game.title.en }).waitFor();
    await widthFits(page);

    const zoom = page.getByRole("button", { name: "Enlarge image" });
    await zoom.click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "Zoom in" }).click();
    assert.equal(await dialog.locator("output").textContent(), "150%");
    if (audit) await accessibility(page, "artwork magnifier");
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await zoom.evaluate(el => el === document.activeElement), true);
    await page.getByRole("button", { name: "Examine the artwork" }).click();
    if (audit) await accessibility(page, "quiz");
    for (const [index, question] of game.questions.entries()) {
      await page.getByRole("button", { name: question.options[question.correctIndex].en, exact: true }).click();
      if (index === 0) {
        await page.locator("#language").selectOption("el");
        const selected = page.getByRole("button", { name: question.options[question.correctIndex].el, exact: true });
        assert.equal(await selected.getAttribute("aria-pressed"), "true");
        await page.locator("#language").selectOption("en");
      }
      await page.getByRole("button", { name: "Check answer" }).click();
      await page.getByText("Correct answer", { exact: true }).waitFor();
      assert.equal(await page.evaluate(() => document.activeElement.id), "feedback");
      await page.getByRole("button", { name: index === game.questions.length - 1 ? "Show result" : "Next question" }).click();
    }
    await page.getByRole("heading", { name: "Result: 100%" }).waitFor();
    await page.getByText("Accession number JP1847").waitFor();
    if (audit) await accessibility(page, "results");
    await page.getByRole("button", { name: "Add to museum" }).click();
    assert.equal(await page.getByRole("button", { name: "Remove from museum" }).evaluate(el => el === document.activeElement), true);
    await page.reload();
    await nav.getByRole("link", { name: "My museum" }).click();
    await page.getByRole("heading", { name: game.artwork.title.en }).waitFor();
    await page.getByText("First 100% score", { exact: true }).waitFor();
    await widthFits(page);

    const practice = data.cases.find(entry => entry.id === "case-21");
    await page.goto(base + "#case/" + practice.id);
    await page.getByRole("button", { name: "Examine the artwork" }).click();
    for (const [index, question] of practice.questions.entries()) {
      await page.getByRole("button", { name: question.options[question.correctIndex].en, exact: true }).click();
      await page.getByRole("button", { name: "Check answer" }).click();
      await page.getByText("Correct answer", { exact: true }).waitFor();
      await page.getByRole("button", { name: index === practice.questions.length - 1 ? "Show result" : "Next question" }).click();
    }
    await page.getByRole("heading", { name: "Result: 100%" }).waitFor();
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
}

async function offline(browser) {
  const context = await browser.newContext();
  try {
    const page = await context.newPage();
    await page.goto(base);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker?.controller));
    simulateOffline = true;
    await page.goto(base + "?offline");
    await page.getByRole("heading", { name: "Παρατήρησε. Ερμήνευσε. Ανακάλυψε." }).waitFor();
    await page.waitForFunction(() => document.querySelector(".hero-art img")?.naturalWidth > 0);
  } finally {
    simulateOffline = false;
    await context.close();
  }
}

try {
  const names = process.argv.slice(2);
  for (const name of names.length ? names : Object.keys(engines)) {
    assert.ok(engines[name], "Unknown browser engine: " + name);
    const browser = await engines[name].launch();
    try {
      for (const size of sizes) {
        await browse(browser, size, name === "chromium" && size.width === 320);
        console.log(name + " " + size.width + "×" + size.height + " passed");
      }
      await offline(browser);
      console.log(name + " offline reload passed");
    } finally {
      await browser.close();
    }
  }
} finally {
  server.close();
}
