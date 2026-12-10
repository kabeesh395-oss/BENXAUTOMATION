import test from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createBenxMcpServer } from "../lib/mcp-server.ts";

test("MCP server advertises all five creator tools", async () => {
  const server = createBenxMcpServer();
  const client = new Client({ name: "benx-ai-test-client", version: "1.0.0" });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  await client.connect(clientTransport);

  try {
    const { tools } = await client.listTools();
    assert.deepEqual(
      tools.map((tool) => tool.name).sort(),
      [
        "build_publish_checklist",
        "create_longform_blueprint",
        "create_multilingual_adaptation_brief",
        "create_shorts_blueprint",
        "estimate_script_runtime",
      ].sort(),
    );
  } finally {
    await client.close();
    await server.close();
  }
});

test("runtime tool returns structured estimate data", async () => {
  const server = createBenxMcpServer();
  const client = new Client({ name: "benx-ai-test-client", version: "1.0.0" });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  await client.connect(clientTransport);

  try {
    const result = await client.callTool({
      name: "estimate_script_runtime",
      arguments: { script: "one two three four five", pace_wpm: 100 },
    });
    assert.notEqual(result.isError, true);
    const payload = JSON.parse(result.content[0].text);
    assert.match(payload.result, /Word count: 5/);
    assert.match(payload.result, /Estimated duration: 0m 3s/);
  } finally {
    await client.close();
    await server.close();
  }
});
