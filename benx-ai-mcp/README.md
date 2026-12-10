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

MCP endpoint: `POST /api/mcp`

## Deploy

Import this repository into Vercel and set the project Root Directory to `benx-ai-mcp`. Framework: Next.js. No secrets are required for the current stateless tools. After deployment, set `NEXT_PUBLIC_SITE_URL` to the exact production origin and redeploy.

## Registry

Copy `server.json.example` to `server.json`, replace the URL with the production `/api/mcp` endpoint, then validate and publish with the official `mcp-publisher` CLI using the verified GitHub namespace.

## Current limitations

The service provides planning outputs only. It does not render, upload, publish, persist drafts, connect social accounts, translate content, or independently verify factual claims or media rights.
