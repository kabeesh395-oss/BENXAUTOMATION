import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const url = process.env.BENX_MCP_URL || "https://benx-ai-kabeesh395-7768.vercel.app/api/mcp";
const client = new Client({ name: "benx-ai-public-smoke-test", version: "1.0.0" });
const transport = new StreamableHTTPClientTransport(new URL(url));

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert.equal(tools.length, 5, "Public endpoint must expose exactly five tools");
  const result = await client.callTool({
    name: "estimate_script_runtime",
    arguments: { script: "one two three four five", pace_wpm: 100 },
  });
  const text = result.content?.find((item) => item.type === "text")?.text || "";
  assert.match(text, /Word count: 5/);
  assert.match(text, /Estimated duration: 0m 3s/);
  process.stdout.write(`Public MCP endpoint passed: ${tools.length} tools discovered and runtime tool executed.\\n`);
} finally {
  await client.close();
}
