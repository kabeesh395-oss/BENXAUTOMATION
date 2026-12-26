from __future__ import annotations

import argparse
import json
import os
from pathlib import Path

from autoclip_app.youtube import require_publication_enabled, upload_public_video, youtube_status


def require_approval(confirm_public_upload: bool, confirm_rights: bool) -> None:
    if not confirm_public_upload or not confirm_rights:
        raise ValueError(
            "Publishing blocked: both explicit public-upload approval and source-rights confirmation are required."
        )


def _write_secret(name: str, destination: Path) -> None:
    value = os.environ.get(name, "")
    if not value.strip():
        raise RuntimeError(f"Missing GitHub Actions secret: {name}")
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(value, encoding="utf-8")


def publish_preview(job_dir: Path, confirm_public_upload: bool, confirm_rights: bool) -> dict:
    require_approval(confirm_public_upload, confirm_rights)
    manifest_path = job_dir / "preview.json"
    if not manifest_path.is_file():
        raise FileNotFoundError("Preview manifest not found. Generate and inspect a preview first.")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    clips = manifest.get("clips")
    if manifest.get("status") != "preview_ready" or not isinstance(clips, list) or not clips:
        raise ValueError("Preview manifest is invalid or contains no clips.")

    require_publication_enabled()
    root = Path(__file__).resolve().parent
    _write_secret("YOUTUBE_CLIENT_SECRETS_JSON", root / "client_secrets.json")
    _write_secret("YOUTUBE_TOKEN_JSON", root / "data" / "youtube_token.json")
    status = youtube_status()
    if not status.get("connected"):
        raise RuntimeError(f"YouTube OAuth is not usable: {status.get('message')}")

    uploaded = []
    resolved_job_dir = job_dir.resolve()
    for clip in clips:
        filename = Path(str(clip.get("video_url", ""))).name
        if not filename:
            raise ValueError("Preview clip is missing its video filename.")
        video_path = (resolved_job_dir / filename).resolve()
        if video_path.parent != resolved_job_dir or not video_path.is_file():
            raise FileNotFoundError(f"Preview video is missing or outside the preview directory: {filename}")
        result = upload_public_video(
            video_path,
            str(clip.get("youtube_title") or clip.get("title") or video_path.stem),
            str(clip.get("youtube_description") or clip.get("reason") or ""),
            clip.get("youtube_tags") if isinstance(clip.get("youtube_tags"), list) else [],
        )
        uploaded.append({
            "title": str(clip.get("youtube_title") or clip.get("title") or video_path.stem),
            "url": result["url"],
            "privacy_status": result["privacy_status"],
        })

    summary = {
        "source_url": manifest.get("source_url", ""),
        "uploaded_count": len(uploaded),
        "uploads": uploaded,
        "rights_confirmed": True,
        "public_upload_confirmed": True,
    }
    (resolved_job_dir / "upload-summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description="Publish a previously generated AutoClip preview.")
    parser.add_argument("--job-dir", type=Path, required=True)
    parser.add_argument("--confirm-public-upload", action="store_true")
    parser.add_argument("--confirm-rights", action="store_true")
    args = parser.parse_args()
    summary = publish_preview(args.job_dir, args.confirm_public_upload, args.confirm_rights)
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
