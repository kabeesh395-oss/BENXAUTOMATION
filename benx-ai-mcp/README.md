# BENX AI

BENX AI is an independent, stateless creator-video planning assistant exposed through a public Model Context Protocol (MCP) server.

## Capabilities

- Create timed YouTube Shorts blueprints.
- Plan long-form videos with chapters and production notes.
- Estimate script speaking duration.
- Prepare multilingual adaptation briefs.
- Build publishing-readiness checklists.

The tools provide planning guidance only. They do not render videos, translate or dub content, connect social accounts, store drafts, upload or publish media, or independently verify facts or media rights.

## Run locally

```bash
npm install
npm run typecheck
npm test
npm run build
npm run dev
```

The Vercel project Root Directory must be set to benx-ai-mcp. Framework: Next.js. No secrets are required for the current stateless tools. After deployment, set NEXT_PUBLIC_SITE_URL to the exact production origin and redeploy.

## MCP endpoint

- Production: https://benx-ai-kabeesh395-7768.vercel.app/api/mcp
- Transport: Streamable HTTP
- Authentication: none
- Official MCP Registry identity: io.github.kabeesh395-oss/benx-ai, version 1.0.1

## Client setup

See [CLIENT-CONNECTIONS.md](docs/CLIENT-CONNECTIONS.md) for Claude, VS Code / GitHub Copilot, ChatGPT custom MCP connections, and other MCP-compatible clients. The public website exposes setup guidance at /connect.

## OpenAI public Plugins Directory submission

The current OpenAI public directory flow requires a distributable plugin ZIP containing a portable Agent Plugins manifest and the remote MCP configuration.

- Package source: [benx-ai-plugin/](../benx-ai-plugin/)
- Build workflow: [Build BENX AI OpenAI Plugin ZIP](../.github/workflows/build-openai-plugin-package.yml)
- Submission checklist: [OpenAI submission guide](docs/openai-app-submission.md)
- Package includes plugin.json, mcp.json, onboarding skill, listing assets, and five positive / three negative review cases.
- The account owner must complete identity verification, upload the ZIP, complete the portal-issued domain challenge, connect and scan the MCP tools, add an accessible demo recording URL, submit for review, and publish after approval.

Do not use the old chatgpt-app-submission.json bundle as the current plugin upload. It is retained as historical preparation material only.

Official guide: https://developers.openai.com/plugins/deploy/submission

The MCP Registry listing is already published. The OpenAI public directory listing is a separate submission and approval process.
