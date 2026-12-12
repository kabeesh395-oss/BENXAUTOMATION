from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from urllib.parse import urlparse

import yt_dlp

from autoclip_app.pipeline import process

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data"
OUTPUTS = DATA / "remote_outputs"


def download_source(url: str, destination: Path) -> Path:
    parsed = urlparse(url)
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        raise ValueError("Source URL must be a valid http(s) URL.")
    destination.mkdir(parents=True, exist_ok=True)
    options = {
        "outtmpl": str(destination / "%(title).80s-%(id)s.%(ext)s"),
        "format": "bv*+ba/b",
        "merge_output_format": "mp4",
        "noplaylist": True,
        "quiet": True,
        "no_warnings": True,
        "restrictfilenames": True,
    }
    with yt_dlp.YoutubeDL(options) as downloader:
        info = downloader.extract_info(url, download=True)
        filename = Path(downloader.prepare_filename(info))
    if not filename.exists():
        merged = filename.with_suffix(".mp4")
        if merged.exists():
            filename = merged
    if not filename.exists():
        matches = [p for p in destination.iterdir()
                   if p.suffix.lower() in {".mp4", ".mkv", ".webm", ".mov"}]
        if not matches:
            raise RuntimeError("Source download completed but no video file was found.")
        filename = matches[0]
    return filename


def write_preview_manifest(job_dir: Path, source_url: str, clips: list[dict]) -> Path:
    manifest = {
        "status": "preview_ready",
        "source_url": source_url,
        "uploaded_count": 0,
        "clips": clips,
        "note": "Preview only. No YouTube credentials were loaded and no uploads were attempted.",
    }
    target = job_dir / "preview.json"
    target.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return target


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate AutoClip previews without publishing.")
    parser.add_argument("--url", required=True)
    parser.add_argument("--language", default="")
    parser.add_argument("--model", default="small")
    parser.add_argument("--count", type=int, default=5)
    args = parser.parse_args()

    run_id = os.getenv("GITHUB_RUN_ID", "manual")
    job_dir = OUTPUTS / run_id
    source = download_source(args.url, DATA / "remote_source" / run_id)
    clips = process(source, job_dir, args.language or None, args.model, max(1, min(args.count, 5)))
    if not clips:
        raise RuntimeError("AutoClip did not produce any valid clips.")
    write_preview_manifest(job_dir, args.url, clips)
    print(f"Preview ready: {len(clips)} clips. No uploads were attempted.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
