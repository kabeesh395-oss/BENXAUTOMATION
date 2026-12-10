# BENX AI — Public directory submission checklist

## Product details

- Product: BENX AI
- Website: https://benx-ai-kabeesh395-7768.vercel.app
- MCP endpoint: https://benx-ai-kabeesh395-7768.vercel.app/api/mcp
- Support: https://benx-ai-kabeesh395-7768.vercel.app/support
- Privacy: https://benx-ai-kabeesh395-7768.vercel.app/privacy
- Terms: https://benx-ai-kabeesh395-7768.vercel.app/terms
- Official MCP Registry identity: `io.github.kabeesh395-oss/benx-ai`

## OpenAI Plugins Directory — current package flow

1. Build the portable Agent Plugins ZIP from `benx-ai-plugin/` using **Build BENX AI OpenAI Plugin ZIP**.
2. Sign in to the OpenAI Platform and select the verified developer identity / organization.
3. Complete individual or business identity verification and confirm Apps Management write permission (`api.apps.write`).
4. Upload the ZIP artifact as a new or existing plugin.
5. Inspect imported metadata, icon assets, the single Streamable HTTP MCP server, and no-sign-in configuration.
6. Complete the domain challenge issued by the portal. Set the exact token in Vercel as `OPENAI_APPS_CHALLENGE_TOKEN`, deploy the latest challenge route, then verify the domain.
7. Connect the MCP server and scan the five tools. Confirm tool names, schemas, output schemas, and read-only annotations.
8. Verify all five positive and three negative test cases. Add an accessible video walkthrough URL in Review details; no recording has been fabricated or supplied in this repository.
9. Resolve blocking findings, complete policy attestations, and submit for review.
10. After approval, choose **Publish plugin**. The app is not publicly searchable before publication.

## Account-owner actions / blockers

- Identity verification and final submission require the account owner.
- The portal must issue the domain challenge token; never invent it or commit it.
- A real reviewer-accessible demo recording must be created and added in the portal.
- Vercel deployment quota previously returned HTTP 402 with a 24-hour retry window. The current production deployment is in ERROR on an older branch commit; deploy latest main after the quota window expires.
- Review and approval are separate from official MCP Registry publication.

## MCP Registry

The official MCP Registry publication is separate from OpenAI's public directory listing. BENX AI is published as `io.github.kabeesh395-oss/benx-ai` version 1.0.1.

## Capability boundary

The five tools are stateless planning utilities. They do not render video, connect social accounts, upload or publish content, save drafts, execute translations, or independently verify facts or media rights.
