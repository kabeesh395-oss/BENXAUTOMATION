# BENX AI — Independent MCP Server

A standalone, Vercel-deployable Model Context Protocol server and product website. This deployment does not depend on Floot.

## Stack

- Free to use without sign-in; all five tools are stateless and read-only.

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

MCP endpoint: `POST https://benx-ai.vercel.app/api/mcp`

Listing icon: `https://benx-ai.vercel.app/benx-ai-icon.png` (512×512 PNG).

## Deploy

Import this repository into Vercel and set the project Root Directory to `benx-ai-mcp`. Framework: Next.js. No secrets are required for the current stateless tools. After deployment, set `NEXT_PUBLIC_SITE_URL` to the exact production origin and redeploy.

## Registry

The committed `server.json` contains the registry identity and production MCP URL. BENX AI v1.0.3 is already published as `io.github.kabeesh395-oss/benx-ai`. For a later release, increment the `server.json` version, create a matching `benx-ai-vX.Y.Z` tag, or run the **Publish BENX AI to MCP Registry** workflow manually. It uses GitHub OIDC (`id-token: write`), so no personal access token is stored.


## Connect other AI clients

See [CLIENT-CONNECTIONS.md](docs/CLIENT-CONNECTIONS.md) for setup instructions for Claude, VS Code / GitHub Copilot, ChatGPT, and other MCP-compatible clients. The public website also exposes these instructions at `/connect`.

## ChatGPT public directory submission

The OpenAI public Plugins Directory uses the OpenAI Platform submission portal and the live MCP endpoint; it does **not** require uploading a plugin ZIP.

- Submission materials: `chatgpt-submission/chatgpt-app-submission.json` (app info, all five tool annotations and justifications, five positive cases, and three negative cases).
- Brand assets: `chatgpt-submission/assets/logo.svg` and `icon.svg`.
- Publisher checklist: `chatgpt-submission/SUBMISSION.md`.
- The **Build BENX AI ChatGPT Submission Materials** workflow creates a downloadable bundle containing those files.
- The account owner must complete developer identity verification, enter the public MCP URL in a **With MCP** submission, configure the exact domain challenge token, scan the tools, import the JSON, submit for review, and publish after approval.
- Official guide: https://developers.openai.com/plugins/deploy/submission

BENX AI v1.0.3 is already published in the Official MCP Registry as `io.github.kabeesh395-oss/benx-ai`. That registry listing is separate from OpenAI's public directory.

## Portable Agent Plugins package

The separate [`benx-ai-plugin/`](../benx-ai-plugin/) bundle is built and validated by [Build BENX AI OpenAI Plugin ZIP](../.github/workflows/build-openai-plugin-package.yml). Use the artifact where a client or workflow accepts portable Agent Plugins. The ZIP does not replace the live MCP submission steps above or establish domain verification, directory approval, or publication.

## Current limitations

The service provides planning outputs only. It does not render, upload, publish, persist drafts, connect social accounts, translate content, or independently verify factual claims or media rights.
