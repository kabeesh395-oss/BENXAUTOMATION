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

The committed `server.json` contains the registry identity and production MCP URL. BENX AI v1.0.0 is already published as `io.github.kabeesh395-oss/benx-ai`. For a later release, increment the `server.json` version, create a matching `benx-ai-vX.Y.Z` tag, or run the **Publish BENX AI to MCP Registry** workflow manually. It uses GitHub OIDC (`id-token: write`), so no personal access token is stored.


## Connect other AI clients

See [CLIENT-CONNECTIONS.md](docs/CLIENT-CONNECTIONS.md) for setup instructions for Claude, VS Code / GitHub Copilot, ChatGPT, and other MCP-compatible clients. The public website also exposes these instructions at `/connect`.

## ChatGPT / Codex public plugin submission

- Portable Agent Plugins package: `openai-plugin/plugin.json`, `openai-plugin/mcp.json`, and `openai-plugin/assets/`.
- Submission prefill: `openai-plugin/chatgpt-app-submission.json` (five positive cases, three negative cases, and explicit justifications for all five tool annotations).
- The **Build BENX AI OpenAI Plugin ZIP** workflow publishes two separate artifacts: `BENX-AI-OpenAI-Plugin` and `BENX-AI-ChatGPT-Submission-JSON`.
- Upload the plugin ZIP through the OpenAI Platform plugin submission portal. Upload the submission JSON in the testing/app-info import step. Complete developer identity verification and the exact domain challenge, scan the live MCP tools, then submit for review. OpenAI approval and a separate Publish action are required before directory search can find BENX AI.
- BENX AI v1.0.0 is already published as `io.github.kabeesh395-oss/benx-ai`. For a later release, increment the `server.json` version and create a matching `benx-ai-vX.Y.Z` tag, or run **Publish BENX AI to MCP Registry** manually. The workflow uses GitHub OIDC and no stored personal access token.
- Official instructions: https://developers.openai.com/plugins/deploy/submission

The initial MCP Registry release was published successfully as `io.github.kabeesh395-oss/benx-ai@1.0.0`. Search for that exact server name in the official registry.

## Current limitations

The service provides planning outputs only. It does not render, upload, publish, persist drafts, connect social accounts, translate content, or independently verify factual claims or media rights.
