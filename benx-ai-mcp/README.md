# BENX AI — Independent MCP Server

A standalone, Vercel-deployable Model Context Protocol server and product website. This deployment does not depend on Floot.

## Stack

- Next.js App Router
- MCP TypeScript SDK, Streamable HTTP transport
- Stateless read-only tools
- Vercel Hobby-compatible deployment

## Tools

- `create_shorts_blueprint`
- `create_longform_blueprint`
- `estimate_script_runtime`
- `create_multilingual_adaptation_brief`
- `build_publish_checklist`

## Local development

```bash
npm install
npm run typecheck
npm test
npm run dev
```

MCP endpoint: `POST https://benx-ai-kabeesh395-7768.vercel.app/api/mcp` (the deployment currently needs a refresh after Vercel's daily deployment API limit resets)

## Deploy

Import this repository into Vercel and set the project Root Directory to `benx-ai-mcp`. Framework: Next.js. No secrets are required for the current stateless tools. After deployment, set `NEXT_PUBLIC_SITE_URL` to the exact production origin and redeploy.

## Registry

The committed `server.json` contains the registry identity and production MCP URL. After the latest production deployment is live, run the GitHub Actions workflow **Publish BENX AI to MCP Registry** from the repository's Actions tab. It validates the manifest and authenticates with GitHub OIDC (`id-token: write`), so no personal access token is stored. Verify the resulting listing before claiming public discovery.


## Connect other AI clients

See [CLIENT-CONNECTIONS.md](docs/CLIENT-CONNECTIONS.md) for setup instructions for Claude, VS Code / GitHub Copilot, ChatGPT, and other MCP-compatible clients. The public website also exposes these instructions at `/connect`.

## ChatGPT / Codex public plugin submission

- Portable Agent Plugins package: `openai-plugin/plugin.json`, `openai-plugin/mcp.json`, and `openai-plugin/assets/`.
- Submission prefill: `openai-plugin/chatgpt-app-submission.json` (five positive cases, three negative cases, and explicit justifications for all five tool annotations).
- The **Build BENX AI OpenAI Plugin ZIP** workflow publishes two separate artifacts: `BENX-AI-OpenAI-Plugin` and `BENX-AI-ChatGPT-Submission-JSON`.
- Upload the plugin ZIP through the OpenAI Platform plugin submission portal. Upload the submission JSON in the testing/app-info import step. Complete developer identity verification and the exact domain challenge, scan the live MCP tools, then submit for review. OpenAI approval and a separate Publish action are required before directory search can find BENX AI.
- The MCP Registry has a separate manual workflow: **Publish BENX AI to MCP Registry**. Run it only after the public endpoint is live and the manifest validates.
- Official instructions: https://developers.openai.com/plugins/deploy/submission

The initial MCP Registry release was published successfully as `io.github.kabeesh395-oss/benx-ai@1.0.0`. Search for that exact server name in the official registry.

## Current limitations

The service provides planning outputs only. It does not render, upload, publish, persist drafts, connect social accounts, translate content, or independently verify factual claims or media rights.
