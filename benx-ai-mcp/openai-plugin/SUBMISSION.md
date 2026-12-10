# BENX AI — ChatGPT Plugin Directory submission

This folder is the portable OpenAI plugin package root. Zip the CONTENTS of `openai-plugin/`, not the surrounding website/server project.

## Included package files

- `plugin.json`: portable manifest, listing metadata, exactly five positive and three negative review cases, and release notes.
- `mcp.json`: public Streamable HTTP endpoint with anonymous auth (`none`).
- `assets/logo.svg` and `assets/icon.svg`: square listing/composer assets.

## Required before submission

1. Deploy the latest source to the stable production domain.
2. Confirm `https://benx-ai-kabeesh395-7768.vercel.app/api/mcp` is publicly reachable and passes MCP initialization/tool tests.
3. OpenAI's portal will issue a domain challenge. Set that exact token as the Vercel production environment variable `OPENAI_APPS_CHALLENGE_TOKEN`. The route `/.well-known/openai-apps-challenge` returns only the exact token as plain text. Do not include quotes, JSON, or extra text.
4. Record a short reviewer demo showing the website, MCP connection, and all five tools. Upload it to a stable reviewer-accessible URL, then add it as `extensions.com.openai.review.demo_recording_url` in `plugin.json` and rebuild the ZIP. No demo URL has been invented or inserted.
5. Verify the developer identity as an individual in the OpenAI Platform. The displayed developer name must match the verified identity. Request Apps Management Write (`api.apps.write`) if the account is not an organization owner.
6. Upload the ZIP in the Plugins directory portal. Connect the MCP server, complete domain verification, wait for the tool scan, and inspect every tool's schemas and annotations.
7. In the review form, explain the annotations for each tool:
   - `readOnlyHint: true`: every tool only computes and returns a planning result; it does not write external state or persist data.
   - `openWorldHint: false`: no tool accesses the public internet or open-ended external systems.
   - `destructiveHint: false`: no tool deletes, overwrites, uploads, publishes, or performs irreversible actions.
8. Submit for review only after the demo URL, challenge, tool scan, listing metadata, and policy attestations are complete. After approval, choose Publish plugin.

## Current product boundary

The five tools are stateless planning utilities. They do not render videos, connect social accounts, store drafts, upload or publish content, translate supplied content, or independently verify facts or media rights.

## Official requirements

The public directory requires verified developer identity, website/support/privacy/terms URLs, exactly five positive and three negative review cases, release notes, a demo recording, a public production MCP endpoint, domain verification, and a successful current tool scan. Review and approval are separate from publishing.
