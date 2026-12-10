# BENX AI — Public app submission checklist

## Production identity

- Product: BENX AI
- Website: https://benx-ai-kabeesh395-7768.vercel.app
- MCP endpoint: https://benx-ai-kabeesh395-7768.vercel.app/api/mcp
- Support: https://benx-ai-kabeesh395-7768.vercel.app/support
- Privacy: https://benx-ai-kabeesh395-7768.vercel.app/privacy
- Terms: https://benx-ai-kabeesh395-7768.vercel.app/terms
- Registry identity: `io.github.kabeesh395-oss/benx-ai`

## OpenAI Apps Directory

1. Sign in to the OpenAI Platform using the developer account that will own this app.
2. Complete individual developer identity verification and request Apps Management write access (`api.apps.write`).
3. Create a new MCP-backed app submission and enter the production MCP endpoint above.
4. Complete the exact domain verification challenge issued by the portal. Do not invent or pre-fill a challenge token.
5. Scan the five tools. Confirm their descriptions and read-only annotations match the shipped implementation.
6. Provide the website, support, privacy, and terms URLs above.
7. Test valid and invalid tool inputs, confirm no upload/publishing claims, then submit for review.
8. The app becomes searchable in ChatGPT only after OpenAI approves and publishes it.

## MCP Registry

From this directory, run the official publisher CLI with the committed `server.json`:

```bash
mcp-publisher validate
mcp-publisher login github
mcp-publisher publish
```

The GitHub login step requires the owner to complete the device authorization. After publication, verify the listing by searching for `io.github.kabeesh395-oss/benx-ai` in the official MCP Registry.

## Current capability boundary

The five tools are stateless planning utilities. They do not render video, connect social accounts, upload or publish content, save drafts, translate supplied content, or independently verify facts or media rights.
