from pathlib import Path

import pytest

from publish_remote import publish_preview, require_approval
from remote_worker import write_preview_manifest


def test_preview_manifest_records_no_uploads(tmp_path: Path):
    clips = [{"title": "A clip", "video_url": "/outputs/run/01-clip.mp4"}]
    manifest_path = write_preview_manifest(tmp_path, "https://example.com/video", clips)

    import json
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    assert manifest["status"] == "preview_ready"
    assert manifest["uploaded_count"] == 0
    assert manifest["clips"] == clips
    assert "no uploads were attempted" in manifest["note"].lower()


@pytest.mark.parametrize(
    ("public_approval", "rights_confirmation"),
    [(False, False), (True, False), (False, True)],
)
def test_publication_requires_both_approvals(public_approval: bool, rights_confirmation: bool):
    with pytest.raises(ValueError, match="both explicit"):
        require_approval(public_approval, rights_confirmation)


def test_publication_refuses_to_run_without_preview_even_with_approval(tmp_path: Path):
    with pytest.raises(FileNotFoundError, match="Preview manifest"):
        publish_preview(tmp_path, True, True)


def test_approved_preview_is_blocked_before_credentials(tmp_path: Path, monkeypatch):
    write_preview_manifest(tmp_path, "https://example.com/owned", [{"video_url": "clip.mp4"}])
    monkeypatch.setattr("publish_remote._write_secret", lambda *_: pytest.fail("credential access"))
    with pytest.raises(PermissionError, match="disabled"):
        publish_preview(tmp_path, True, True)


def test_direct_transport_stays_locked(tmp_path: Path, monkeypatch):
    from autoclip_app import youtube

    monkeypatch.setattr(youtube, "youtube_status", lambda: pytest.fail("OAuth access"))
    with pytest.raises(PermissionError, match="disabled"):
        youtube.upload_public_video(tmp_path / "clip.mp4", "title", "description")
