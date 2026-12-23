# BENX AI — ChatGPT public directory submission

This is a **form-prefill and review-materials folder**, not an installable plugin ZIP. The ChatGPT public Plugins Directory uses the OpenAI Platform submission portal and a live MCP endpoint.

## Submission details

- Product: BENX AI
- Website: https://benx-ai-kabeesh395-7768.vercel.app
- MCP endpoint: https://benx-ai-kabeesh395-7768.vercel.app/api/mcp
- Support: https://benx-ai-kabeesh395-7768.vercel.app/support
- Privacy: https://benx-ai-kabeesh395-7768.vercel.app/privacy
- Terms: https://benx-ai-kabeesh395-7768.vercel.app/terms
- Authentication: No sign-in
- MCP type: Universal remote MCP server
- Registry identity: `io.github.kabeesh395-oss/benx-ai` (MCP Registry, separate directory)

## Steps the publisher must complete

1. Sign in to the OpenAI Platform and select the organization that will own the listing.
2. Complete individual developer identity verification if publishing under a personal name, or business verification if publishing under a company identity. The identity must match the public listing.
3. Confirm the organization role has Apps Management write permission.
4. Open the plugin submission portal, choose **Create plugin**, then **With MCP**.
5. Fill the listing fields using the values above. Upload `assets/logo.svg` as the logo if the portal accepts SVG; otherwise export it to a supported raster format.
6. In the MCP tab, choose **Universal**, enter the endpoint URL above, choose **No sign-in**, and define a narrow CSP only if a custom UI is later added. BENX AI currently has no custom UI or external browser fetches.
7. When the portal issues a domain challenge, set the exact token as the Vercel production environment variable `OPENAI_APPS_CHALLENGE_TOKEN`. The route `/.well-known/openai-apps-challenge` returns only that token as plain text. Deploy the latest source before completing verification.
8. Select **Scan Tools**. Confirm that all five tool names, schemas, output schemas, and read-only annotations match the live endpoint.
9. Import `chatgpt-app-submission.json` in the submission form to prefill app info, tool justifications, and the five positive / three negative test cases. Review every value and choose availability regions.
10. Add the starter prompts, release notes, and policy attestations. Submit for review. After OpenAI approves the plugin, the publisher must choose **Publish** before it appears in the public directory.

## Included files

- `chatgpt-app-submission.json`: exact submission prefill format; five positive and three negative cases.
- `assets/logo.svg`: 512×512 logo.
- `assets/icon.svg`: 128×128 icon.
- This guide: publisher steps and current blockers.

## Review findings from source inspection

- All five MCP tools declare `readOnlyHint: true`, `openWorldHint: false`, and `destructiveHint: false` explicitly.
- All five tools declare an output schema.
- No tool input asks for passwords, API keys, government IDs, payment data, or other sensitive identifiers.
- Tool names and descriptions match their implementation: planning outputs only.
- The tools do not access third-party systems, write external state, or persist user content.
- No custom UI is shipped, so no widget CSP domains are currently needed.

## Current release blockers

- Vercel returned a 402 daily deployment API quota error with a 24-hour retry window. The current public endpoint is live and passed the MCP smoke test, but the latest source (including the domain-challenge route and the public `/connect` page) still needs a fresh deployment.
- The OpenAI domain challenge token does not exist until the portal issues it; do not invent one.
- Developer identity verification and final portal submission require the account owner.
- OpenAI review and approval are separate from MCP Registry publication.

## Official guide

https://developers.openai.com/plugins/deploy/submission
