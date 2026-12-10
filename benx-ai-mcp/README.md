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

## Current limitations

The service provides planning outputs only. It does not render, upload, publish, persist drafts, connect social accounts, translate content, or independently verify factual claims or media rights.
