# AutoClip remote previews

Public publishing is disabled. Scheduled local jobs create previews, public upload requests return HTTP 403, and the YouTube transport rejects calls before OAuth. The GitHub publishing job is locked off. There is no environment switch for enabling it.

## Review a preview

1. Run **Actions → AutoClip Remote Preview** with a source you own or are licensed to reuse. Confirm rights for that source. This is an attestation and does not establish legal ownership.
2. For scheduled runs, set both `AUTOCLIP_DAILY_VIDEO_URL` and `AUTOCLIP_RIGHTS_CONFIRMED_URL` to the same reviewed source. A missing or mismatched confirmation skips the job.
3. Review the private-to-the-workflow artifact and inspect every clip, title, description and tag. GitHub artifact access follows repository permissions. Do not process private material in a public repository.

Local scheduling serializes duplicate-day checks and claims queued rows conditionally to prevent two workers from processing the same row. This does not guarantee content deduplication across different sources or dates.

Before any future publication, require explicit authorization, rights evidence, OAuth validation, reviewed environment protection, duplicate checks, and supervised end-to-end testing. No public YouTube or Instagram upload is verified here. Run `python -m pytest tests/test_remote_publishing_safety.py` in `autoclip-app`.
