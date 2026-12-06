# AutoClip remote preview and publishing

The GitHub-hosted workflow separates clip generation from YouTube publishing. A scheduled or manually dispatched run generates clips and a preview artifact. It does not receive YouTube credentials and does not upload videos.

## Preview workflow

1. Open **Actions → AutoClip Remote Preview and Publisher**.
2. Run the workflow with a source URL you own or are licensed to repurpose.
3. Wait for the **preview** job to finish.
4. Download and inspect the `autoclip-preview-<run-id>` artifact. Review every generated MP4, title, description and tag before requesting publication.

Scheduled runs use `AUTOCLIP_DAILY_VIDEO_URL` and are preview-only. Update that repository variable for each source. GitHub scheduled events can be delayed or skipped.

## Publishing approval

The separate **publish** job runs only for a manually dispatched workflow where both boolean inputs are explicitly enabled:

- `publish_public`: request public publishing.
- `confirm_rights`: confirm that you own or are licensed to repurpose the source.

The publish job depends on the preview job, downloads that run's preview artifact, verifies the preview manifest and clip files, and then uploads. The job uses the GitHub Environment named `youtube-publishing`.

**Required repository setup:** In **Settings → Environments → youtube-publishing**, configure required reviewers and prevent self-review where supported. Do not consider the post-preview human approval gate active until this environment protection is configured and verified. Without required reviewers, the two explicit dispatch confirmations still gate the publishing job, but GitHub will not pause for a second reviewer.

## One-time OAuth setup

Create these Actions secrets only when you are ready to publish:

- `AUTOCLIP_YOUTUBE_CLIENT_SECRETS_JSON`
- `AUTOCLIP_YOUTUBE_TOKEN_JSON`

The preview job does not receive these secrets. The publish job reads them from Actions secrets and never prints their values. Never put OAuth JSON in source files, issues, pull requests, artifacts or chat.

## Safety and limits

- Preview generation is the default and only behavior for scheduled runs.
- No upload occurs unless both approval inputs are true and the publish job is allowed to proceed.
- The publish job is protected by the `youtube-publishing` environment; required reviewers must be configured in repository settings.
- Only publish sources whose rights you have verified. Rights confirmation is a user attestation, not an automated copyright determination.
- Review the preview artifact before approving publication.
- The workflow uses GitHub-hosted runner resources and may be delayed or time out. It does not create a paid VPS or hosting service.
- End-to-end YouTube OAuth and upload behavior still require a controlled test with valid repository secrets and authorized footage.
