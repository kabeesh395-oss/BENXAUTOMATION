import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const manifest = JSON.parse(read("../server.json"));

test("public discovery manifest advertises the registry's current server", () => {
  assert.deepEqual(JSON.parse(read("../public/server.json")), manifest);
});

test("public agent and client setup guides direct users to the registry endpoint", () => {
  const endpoint = manifest.remotes[0].url;
  const agentGuide = read("../public/llms.txt");
  const clientGuide = read("../docs/CLIENT-CONNECTIONS.md");
  for (const guide of [agentGuide, clientGuide]) {
    assert.ok(guide.includes(endpoint), "Expected registry endpoint in connection guide");
    assert.ok(guide.includes(manifest.version), "Expected current registry version in connection guide");
    assert.doesNotMatch(guide, /benx-ai-kabeesh395-7768\.vercel\.app/);
  }
});
