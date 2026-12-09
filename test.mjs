import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { dailyCase, expandPracticeCases, record, scorePercent, toggleSaved, zoomStep } from "./logic.js";

const data = JSON.parse(readFileSync(new URL("./content.json", import.meta.url)));
const cases = expandPracticeCases(data.cases);

test("every advertised entry is playable", () => {
  const byId = new Map(cases.map(entry => [entry.id, entry]));
  assert.equal(byId.size, 440);
  assert.equal(cases.filter(entry => !entry.routeIds.length).length, 40);
  assert.equal(data.routes.length, 10);
  const seen = new Set();
  for (const route of data.routes) {
    assert.equal(route.caseIds.length, 40);
    for (const id of route.caseIds) {
      assert.ok(!seen.has(id), id);
      seen.add(id);
      assert.deepEqual(byId.get(id)?.routeIds, [route.id]);
    }
  }
  assert.equal(seen.size, 400);
  const questionIds = new Set();
  for (const entry of cases) {
    assert.ok(existsSync(new URL("./artworks/" + entry.artwork.metObjectId + ".webp", import.meta.url)));
    assert.equal(entry.questions.length, 3);
    for (const q of entry.questions) {
      assert.ok(!questionIds.has(q.id), q.id);
      questionIds.add(q.id);
      assert.ok(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length);
      for (const lang of ["el", "en"]) {
        const options = q.options.map(option => option[lang].normalize("NFKC").trim().toLowerCase());
        assert.equal(new Set(options).size, options.length);
        assert.ok(q.prompt[lang] && q.feedback[lang]);
      }
    }
  }
  assert.equal(questionIds.size, 1320);
});

test("local game logic remains stable", () => {
  assert.equal(scorePercent(2, 3), 66);
  assert.equal(record({ best: 66, attempts: 1 }, 33).best, 66);
  assert.equal(toggleSaved({ saved: true }).saved, false);
  assert.equal(zoomStep(4, 1), 4);
  const day = new Date(2026, 11, 9);
  assert.equal(dailyCase(cases, day).id, dailyCase(cases, new Date(2026, 11, 29)).id);
  assert.ok(!dailyCase(cases, day).practiceOf);
});

test("each practice entry has a playable source and preserves correct answers", () => {
  const sources = new Map(cases.filter(entry => !entry.practiceOf).map(entry => [entry.id, entry]));
  const practice = cases.filter(entry => entry.practiceOf);
  assert.equal(practice.length, 220);
  for (const entry of practice) {
    const source = sources.get(entry.practiceOf);
    assert.ok(source, entry.id);
    assert.equal(entry.number, source.number + 20);
    assert.deepEqual(entry.routeIds, source.routeIds);
    assert.equal(entry.artwork.metObjectId, source.artwork.metObjectId);
    assert.equal(entry.questions.length, 3);
    const original = [...source.questions.slice(1), source.questions[0]];
    for (const [index, question] of entry.questions.entries()) {
      assert.notEqual(question.id, original[index].id);
      assert.deepEqual(question.options[question.correctIndex], original[index].options[original[index].correctIndex]);
    }
  }
});
