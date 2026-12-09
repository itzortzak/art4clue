import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { achievementProgress, completion, dailyCase, record, scorePercent, toggleSaved, zoomStep } from "./logic.js";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const { cases, routes } = JSON.parse(read("./content.json"));
const free = cases.filter(entry => entry.access === "FREE");
const locked = cases.filter(entry => entry.access === "PREMIUM");
const languages = ["el", "en"];
const normal = value => value.normalize("NFKC").trim().toLowerCase();
const byId = new Map(cases.map(entry => [entry.id, entry]));
const museumUrl = /^https:\/\/www\.metmuseum\.org\/(?:art\/collection\/search\/\d+|essays\/[a-z0-9-]+)$/;

function isBilingual(field) {
  assert.ok(field && languages.every(lang => typeof field[lang] === "string" && field[lang].trim()));
}

test("public catalogue and route membership", () => {
  assert.equal(byId.size, cases.length);
  assert.equal(free.length, 220);
  assert.equal(locked.length, 220);
  assert.equal(cases.length, free.length + locked.length);
  assert.equal(free.filter(entry => entry.routeIds.length === 0).length, 20);
  assert.equal(locked.filter(entry => entry.routeIds.length === 0).length, 20);
  assert.equal(routes.length, 10);
  const routed = new Set();
  for (const route of routes) {
    isBilingual(route.title);
    isBilingual(route.description);
    assert.equal(route.caseIds.length, 40);
    assert.equal(route.caseIds.filter(id => byId.get(id)?.access === "FREE").length, 20);
    for (const id of route.caseIds) {
      assert.ok(!routed.has(id), id);
      routed.add(id);
      assert.deepEqual(byId.get(id)?.routeIds, [route.id], id);
    }
  }
  assert.equal(routed.size, cases.filter(entry => entry.routeIds.length > 0).length);
  for (const entry of locked) {
    assert.deepEqual(Object.keys(entry).sort(), ["access", "id", "number", "routeIds", "title"]);
    assert.ok(entry.number >= 21 && entry.number <= 40);
    isBilingual(entry.title);
  }
});

test("questions have bilingual options and a single valid answer index", () => {
  const ids = new Set();
  for (const entry of free) {
    for (const field of ["title", "subtitle", "learningObjective", "openingClue", "evidenceReveal"]) {
      isBilingual(entry[field]);
    }
    assert.equal(entry.questions.length, 3, entry.id);
    for (const question of entry.questions) {
      assert.ok(!ids.has(question.id), question.id);
      ids.add(question.id);
      isBilingual(question.prompt);
      isBilingual(question.feedback);
      assert.ok(Number.isInteger(question.correctIndex));
      assert.ok(question.correctIndex >= 0 && question.correctIndex < question.options.length);
      assert.ok(question.options.length >= 2);
      question.options.forEach(isBilingual);
      for (const lang of languages) {
        const choices = question.options.map(option => normal(option[lang]));
        assert.equal(new Set(choices).size, question.options.length, question.id);
      }
      if (question.sourceUrl) assert.match(question.sourceUrl, museumUrl);
    }
  }
  assert.equal(ids.size, 660);
});

test("artwork assets and museum metadata agree across levels", () => {
  const unique = new Map();
  for (const entry of free) {
    const { id, ...art } = entry.artwork;
    for (const field of ["title", "artist", "date", "medium", "museum", "creditLine", "rights", "altText"]) {
      isBilingual(art[field]);
    }
    assert.match(art.accession, /^[A-Za-z0-9.]+$/);
    assert.equal(art.sourceUrl, "https://www.metmuseum.org/art/collection/search/" + art.metObjectId);
    if (unique.has(art.metObjectId)) assert.deepEqual(art, unique.get(art.metObjectId));
    unique.set(art.metObjectId, art);
  }
  const names = [...unique.keys()].map(id => id + ".webp").sort();
  assert.equal(names.length, 20);
  assert.deepEqual(readdirSync(new URL("./artworks/", import.meta.url)).sort(), names);
  for (const file of names) {
    const buffer = readFileSync(new URL("./artworks/" + file, import.meta.url));
    assert.equal(buffer.toString("ascii", 0, 4), "RIFF");
    assert.equal(buffer.toString("ascii", 8, 12), "WEBP");
  }
  const dendur = unique.get(547802);
  assert.equal(dendur.accession, "68.154");
  assert.doesNotMatch(dendur.date.en, /\d/);
  isBilingual(dendur.dateNote);
  assert.match(dendur.dateSourceUrl, museumUrl);
});

test("progress, daily assignment and zoom remain stable for saved games", () => {
  assert.equal(scorePercent(2, 3), 66);
  assert.equal(scorePercent(0, 0), 0);
  assert.deepEqual(record({ best: 66, attempts: 1, saved: true }, 33),
    { best: 66, attempts: 2, saved: true });
  assert.throws(() => record({}, -1));
  assert.deepEqual(toggleSaved({ saved: true, best: 66 }), { saved: false, best: 66 });
  assert.equal(zoomStep(4, 1), 4);
  assert.equal(zoomStep(1, -1), 1);
  assert.equal(zoomStep(1, 1), 1.5);
  assert.deepEqual(completion(free, { [free[0].id]: { attempts: 1 } }), { count: 1, total: 220 });
  const a = dailyCase(cases, new Date(2026, 11, 9));
  assert.equal(a.access, "FREE");
  assert.equal(a.routeIds.length, 0);
  assert.equal(dailyCase(cases, new Date(2026, 11, 29)).id, a.id);
});

test("manifest entry points are relative to the project and resolve locally", () => {
  const manifest = JSON.parse(read("./manifest.webmanifest"));
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.display, "standalone");
  for (const icon of manifest.icons) assert.ok(readFileSync(new URL(icon.src, import.meta.url)).length);
});

test("thematic recognition keys agree with the artwork record", () => {
  for (const entry of free.filter(item => item.routeIds.length)) {
    const [attribution, medium] = entry.questions;
    const a = entry.artwork;
    assert.equal(medium.options[medium.correctIndex].en, a.medium.en, entry.id);
    if (a.metObjectId === 547802) {
      assert.equal(attribution.options[attribution.correctIndex].en, "Roman Period, reign of Augustus");
    } else {
      assert.equal(attribution.options[attribution.correctIndex].en, a.artist.en, entry.id);
    }
  }
});

test("achievements derive from established public progress", () => {
  const route = routes[0];
  const available = route.caseIds.filter(id => byId.get(id)?.access === "FREE");
  const progress = Object.fromEntries(available.map(id => [id, { best: 66, attempts: 1 }]));
  assert.deepEqual(achievementProgress(cases, routes, {}), {
    started: false, perfect: false, finishedRoutes: []
  });
  assert.deepEqual(achievementProgress(cases, routes, progress), {
    started: true, perfect: false, finishedRoutes: [route.id]
  });
  progress[available[0]].best = 100;
  assert.equal(achievementProgress(cases, routes, progress).perfect, true);
  delete progress[available[1]];
  assert.deepEqual(achievementProgress(cases, routes, progress).finishedRoutes, []);
});
