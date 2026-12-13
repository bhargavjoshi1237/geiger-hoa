import assert from "node:assert/strict";
import test from "node:test";

const overview = await import("../features/overview/utils.js").catch(() => ({}));

test("planned modules cover the v1 plan with unique keys", () => {
  assert.ok(Array.isArray(overview.PLANNED_MODULES));
  const keys = overview.PLANNED_MODULES.map((entry) => entry.key);
  assert.equal(new Set(keys).size, keys.length);
  for (const key of ["association", "owners", "dues", "funds", "owner-portal", "board-portal", "announcements", "records", "violations", "architectural", "voting", "minutes"]) {
    assert.ok(keys.includes(key), `missing planned module ${key}`);
  }
  for (const entry of overview.PLANNED_MODULES) {
    assert.ok(entry.title && entry.description, `${entry.key} needs a title and description`);
  }
});

test("copy makes no compliance or guarantee claims", () => {
  const copy = [overview.PRODUCT_SUMMARY, ...overview.FOUNDATION_CAPABILITIES, ...overview.PLANNED_MODULES.flatMap((m) => [m.title, m.description])].join(" ");
  assert.doesNotMatch(copy, /\b(certif|guarantee|compliant)/i);
});

test("overview facts come only from the verified project and session", () => {
  const facts = overview.overviewFacts({ name: "Palm Court", inheritedRole: "admin" }, { email: "board@example.test" });
  assert.deepEqual(facts.map((fact) => fact.value), ["Palm Court", "Connected", "admin"]);
  const empty = overview.overviewFacts(null, null);
  assert.deepEqual(empty.map((fact) => fact.value), ["No project", "Signed out", "None"]);
});
