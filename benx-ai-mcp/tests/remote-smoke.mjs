import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const url = process.env.BENX_MCP_URL || "https://benx-ai.vercel.app/api/mcp";
const client = new Client({ name: "benx-ai-public-smoke-test", version: "1.0.3" });
const transport = new StreamableHTTPClientTransport(new URL(url));

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert.equal(tools.length, 5, "Public endpoint must expose exactly five tools");
  for (const tool of tools) {
    assert.ok(tool.description && tool.description.length >= 40, `${tool.name} must have a meaningful description`);
    assert.equal(tool.annotations?.readOnlyHint, true, `${tool.name} must be marked read-only`);
    assert.equal(tool.annotations?.idempotentHint, true, `${tool.name} must be marked idempotent`);
    const properties = tool.inputSchema?.properties || {};
    assert.ok(Object.keys(properties).length > 0, `${tool.name} must expose input properties`);
    for (const [name, schema] of Object.entries(properties)) {
      assert.ok(schema.description && schema.description.length >= 12, `${tool.name}.${name} must describe its argument`);
    }
  }
  const result = await client.callTool({
    name: "estimate_script_runtime",
    arguments: { script: "one two three four five", pace_wpm: 100 },
  });
  const text = result.content?.find((item) => item.type === "text")?.text || "";
  assert.match(text, /Word count: 5/);
  assert.match(text, /Estimated duration: 0m 3s/);
  process.stdout.write(`Public MCP endpoint passed: ${tools.length} tools discovered, all tool/argument descriptions and read-only annotations verified, and runtime tool executed.\\n`);
} finally {
  await client.close();
}
