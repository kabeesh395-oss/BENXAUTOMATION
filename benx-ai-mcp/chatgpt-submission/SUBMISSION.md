# BENX AI — OpenAI public directory submission

This repository now contains a portable Agent Plugins package at `benx-ai-plugin/`. OpenAI's current public directory flow requires a plugin ZIP upload; the earlier form-prefill-only JSON approach is not the current submission package.

## Package

- ZIP workflow: `.github/workflows/build-openai-plugin-package.yml`
- Manifest: `benx-ai-plugin/plugin.json`
- Remote MCP configuration: `benx-ai-plugin/mcp.json`
- Onboarding skill: `benx-ai-plugin/skills/get-started/SKILL.md`
- Icons: `benx-ai-plugin/assets/`
- Package identity: `benx-ai`, version `1.0.2`

The ZIP contains exactly one plugin root and declares one public Streamable HTTP MCP server with no sign-in. It includes five positive and three negative MCP review cases. The package workflow validates these fields and uploads a distributable ZIP artifact.

## Submission details

- Product: BENX AI
- Website: https://benx-ai.vercel.app
- MCP endpoint: https://benx-ai.vercel.app/api/mcp
- Support: https://benx-ai.vercel.app/support
- Privacy: https://benx-ai.vercel.app/privacy
- Terms: https://benx-ai.vercel.app/terms
- Authentication: No sign-in
- MCP transport: Streamable HTTP
- Separate MCP Registry identity: `io.github.kabeesh395-oss/benx-ai`

## Publisher steps still requiring account-owner action

1. Open the OpenAI Platform Plugins submission portal and select the verified developer identity / organization.
2. Complete individual or business identity verification. The public developer identity must match the verified identity.
3. Confirm the account has Apps Management write permission (`api.apps.write`).
4. Download the ZIP artifact produced by the **Build BENX AI OpenAI Plugin ZIP** workflow and upload it using **Upload new or existing plugin**.
5. Review the imported listing metadata, MCP URL, no-sign-in setting, icon, and five positive / three negative review cases.
6. Complete the domain challenge issued by the portal. Set the exact token as the Vercel production environment variable `OPENAI_APPS_CHALLENGE_TOKEN`, deploy the challenge route, then complete verification. The route returns only the token as plain text.
7. Connect the MCP server and select **Scan Tools**. Confirm all five tools, schemas, output schemas, and annotations match the live endpoint.
8. Add an accessible video walkthrough URL in Review details. No recording URL is included in the repository because no real demo recording has been created.
9. Run the positive and negative test cases against the connected app, resolve blocking findings, complete policy attestations, and submit for review.
10. After approval, choose **Publish plugin**. Approval alone does not make the listing public.

Do not put credentials, API keys, challenge tokens, or reviewer account passwords in the repository or ZIP. Do not invent the challenge token or demo recording URL.

## Deployment verification

Use the production host above for the package and the portal. A reachable MCP endpoint confirms transport availability, not domain verification, directory review, or publication. For an existing draft, inspect its MCP configuration and use the portal’s reconnect or update flow as applicable instead of creating a duplicate listing.

## Current capability boundary

BENX AI's five tools are stateless planning utilities. They do not render video, connect social accounts, upload or publish content, save drafts, execute translations, or independently verify facts or media rights.

## Official documentation

- https://developers.openai.com/plugins/deploy/submission
- https://developers.openai.com/plugins/build/plugins
- https://developers.openai.com/plugins/plugin-guidelines
