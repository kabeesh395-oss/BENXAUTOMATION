# Connect BENX AI to AI clients

BENX AI is a public, stateless MCP server. The endpoint uses Streamable HTTP and does not require sign-in:

`https://benx-ai-kabeesh395-7768.vercel.app/api/mcp`

It exposes five planning tools: Shorts blueprints, long-form blueprints, script runtime estimates, multilingual adaptation briefs, and publishing checklists. It does not render, translate, upload, or publish videos.

## Official MCP Registry

BENX AI is published as `io.github.kabeesh395-oss/benx-ai` version `1.0.1`. Search for that exact name at https://registry.modelcontextprotocol.io/.

## GitHub MCP Registry / VS Code and Copilot directory

The official MCP Registry release is published. GitHub's own registry is separately curated; see [GITHUB-MCP-REGISTRY-REQUEST.md](GITHUB-MCP-REGISTRY-REQUEST.md) for the prepared onboarding request and discussion link. Approval is decided by GitHub.

## Claude

Remote MCP custom connectors are supported by Claude, Cowork, and Claude Desktop.

1. Open **Customize → Connectors**.
2. Select **Add custom connector**.
3. Name it **BENX AI**.
4. Paste the endpoint URL above.
5. Choose **No sign-in** when asked about authentication.
6. Add the connector and enable it in a conversation.

Official guide: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp

## Visual Studio Code / GitHub Copilot

1. Open the Command Palette and run **MCP: Add Server**.
2. Choose **HTTP**.
3. Enter the endpoint URL above.
4. Choose a unique server ID such as `benx-ai`.
5. Save it to your user profile or workspace.

Equivalent editor-managed configuration:

```json
{
  "servers": {
    "benx-ai": {
      "type": "http",
      "url": "https://benx-ai-kabeesh395-7768.vercel.app/api/mcp"
    }
  }
}
```

Official guide: https://code.visualstudio.com/docs/agent-customization/mcp-servers

## ChatGPT

The public ChatGPT/Codex directory listing is a separate OpenAI review and publication process. After OpenAI approves and publishes BENX AI, users can find it in the Plugins Directory. Until then, a user can connect a custom MCP app using the public endpoint if Developer Mode is available in their ChatGPT account.

Official submission guide: https://developers.openai.com/plugins/deploy/submission

## Other MCP-compatible clients

For clients that support remote Streamable HTTP MCP servers, add a server named `benx-ai` and use the endpoint URL above. Choose no authentication. If a client requires a configuration format, follow that client's own MCP configuration reference rather than copying another client's JSON schema.

## Security and data handling

The tools are read-only, stateless planning utilities. No user account or application database is used. Do not submit passwords, API keys, sensitive personal information, or confidential scripts. Hosting providers may process technical request data under their own privacy policies.
