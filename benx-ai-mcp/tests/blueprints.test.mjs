import test from "node:test";
import assert from "node:assert/strict";
import { buildShortsTimeline, estimateRuntime, clamp } from "../lib/blueprints.ts";

test("shorts timeline ends exactly at target duration", () => {
  const timeline = buildShortsTimeline(45, [
    { name: "Hook", share: .12, purpose: "Open" },
    { name: "Core", share: .78, purpose: "Explain" },
    { name: "CTA", share: .10, purpose: "Close" },
  ]);
  assert.equal(timeline.at(-1).end, 45);
  assert.equal(timeline[0].start, 0);
});

test("runtime estimate counts words and converts duration", () => {
  const estimate = estimateRuntime("one two three four five", 100);
  assert.equal(estimate.words, 5);
  assert.equal(estimate.seconds, 3);
});

test("clamp enforces supported duration bounds", () => {
  assert.equal(clamp(5, 15, 180), 15);
  assert.equal(clamp(200, 15, 180), 180);
});
