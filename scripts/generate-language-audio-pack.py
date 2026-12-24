#!/usr/bin/env -S uv run
# /// script
# requires-python = ">=3.11"
# dependencies = ["edge-tts>=7.0.0"]
# ///
"""
Generate Human-Like Neural TTS Audio Packs (`scripts/generate-language-audio-pack.py`)

Synthesizes, normalizes, compresses, packs, and verifies raw-frame MP3 static audio packs
for any of the 17 UNL languages:
  - public/audio/<LANG>/core.mp3pack   (32 kbps mono 24 kHz raw-frame MP3)
  - public/audio/<LANG>/chunks.mp3pack (24 kbps mono 24 kHz raw-frame MP3)
  - public/audio/<LANG>/manifest.json  (exact shared player-eng/pipeline-eng v1 schema)
  - scripts/audio-audits/<LANG>-report.json

Run with zero global pip installs:
  uv run scripts/generate-language-audio-pack.py --lang ES
  uv run scripts/generate-language-audio-pack.py --lang ES --limit 12
  uv run scripts/generate-language-audio-pack.py --lang ES --verify-only
"""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import math
import os
import random
import re
import shutil
import subprocess
import sys
import tempfile
import time
import unicodedata
import urllib.error
import urllib.request
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import edge_tts

# Verified Neural Voice Map across all 17 UNL languages
NEURAL_VOICE_MAP: dict[str, str] = {
    "EN": "en-US-AvaMultilingualNeural",
    "ES": "es-ES-ElviraNeural",
    "FR": "fr-FR-YvetteNeural",
    "DE": "de-DE-TanjaNeural",
    "IT": "it-IT-IsabellaNeural",
    "PT": "pt-BR-FranciscaNeural",
    "JA": "ja-JP-NanamiNeural",
    "KO": "ko-KR-SunHiNeural",
    "ZH": "zh-CN-XiaoxiaoNeural",
    "AR": "ar-SA-ZariyahNeural",
    "HI": "hi-IN-SwaraNeural",
    "RU": "ru-RU-SvetlanaNeural",
    "UK": "uk-UA-PolinaNeural",
    "NL": "nl-NL-FennaNeural",
    "HE": "he-IL-HilaNeural",
    "ASL": "en-US-EmmaMultilingualNeural",
    "BRL": "en-US-AndrewMultilingualNeural",
}

# macOS `say` voice fallbacks matching src/data/languageModelSupportMap.ts
MACOS_VOICE_MAP: dict[str, list[str]] = {
    "EN": ["Samantha", "Daniel", "Karen"],
    "ES": ["Paulina", "Mónica", "Monica"],
    "FR": ["Amélie", "Amelie", "Thomas"],
    "DE": ["Anna"],
    "IT": ["Alice"],
    "PT": ["Luciana", "Joana"],
    "JA": ["Kyoko"],
    "KO": ["Yuna"],
    "ZH": ["Tingting", "Meijia"],
    "AR": ["Majed"],
    "HI": ["Lekha"],
    "RU": ["Milena"],
    "UK": ["Lesya"],
    "NL": ["Xander", "Ellen"],
    "HE": ["Carmit"],
    "ASL": ["Samantha", "Daniel"],
    "BRL": ["Daniel", "Samantha"],
}

KOKORO_VOICE_MAP: dict[str, str] = {
    "EN": "af_nicole",
    "ES": "ef_dora",
    "FR": "ff_siwis",
    "IT": "if_sara",
    "PT": "pf_dora",
    "JA": "jf_alpha",
    "ZH": "zf_xiaobei",
    "HI": "hf_alpha",
    "ASL": "af_nicole",
    "BRL": "am_michael",
}

PIPER_VOICE_MAP: dict[str, str] = {
    "EN": "en_US-lessac-medium",
    "ES": "es_ES-davefx-medium",
    "FR": "fr_FR-siwis-medium",
    "DE": "de_DE-thorsten-high",
    "IT": "it_IT-riccardo-x_low",
    "PT": "pt_BR-faber-medium",
    "JA": "ja_JP-local-fallback",
    "KO": "ko_KR-local-fallback",
    "ZH": "zh_CN-huayan-medium",
    "AR": "ar_JO-kareem-medium",
    "HI": "hi_IN-pratham-medium",
    "RU": "ru_RU-dmitri-medium",
    "UK": "uk_UA-lada-x_low",
    "NL": "nl_NL-mls_5809-low",
    "HE": "he_IL-local-fallback",
    "ASL": "en_US-lessac-medium",
    "BRL": "en_US-lessac-medium",
}

MAX_PACK_BYTES = 8 * 1024 * 1024  # 8 MB auto-split threshold
MIN_CLIP_BYTES = 257  # must be > 256 bytes
MIN_CLIP_DURATION_MS = 80
MIN_MEAN_VOLUME_DB = -55.0
DSP_CACHE_VERSION = "v1"

REPO_ROOT = Path(__file__).resolve().parent.parent
CACHE_ROOT = REPO_ROOT / ".cache" / "tts-pack-build"
DEFAULT_PUBLIC_AUDIO = REPO_ROOT / "public" / "audio"
DEFAULT_AUDIT_DIR = REPO_ROOT / "scripts" / "audio-audits"


def resolve_binary(preferred: str, fallback_name: str) -> str:
    if os.path.isfile(preferred) and os.access(preferred, os.X_OK):
        return preferred
    found = shutil.which(fallback_name)
    if found:
        return found
    raise RuntimeError(f"Required binary not found: {preferred} or {fallback_name} on PATH")


FFMPEG_BIN = resolve_binary("/opt/homebrew/bin/ffmpeg", "ffmpeg")
FFPROBE_BIN = resolve_binary("/opt/homebrew/bin/ffprobe", "ffprobe")


def has_mpeg_frame_sync(data: bytes) -> bool:
    return len(data) >= 2 and data[0] == 0xFF and (data[1] & 0xE0) == 0xE0


def is_speakable_text(text: str) -> bool:
    """Returns True if text contains at least one letter or digit (not bare combining/punct)."""
    for ch in text:
        if ch.isalnum():
            return True
    return False


def parse_ffmpeg_volumedetect(stderr_text: str) -> tuple[int, float | None]:
    """
    Parses duration (ms) and mean_volume (dB) from `ffmpeg -i <file> -af volumedetect -f null -`.
    Uses actual decoded `time=HH:MM:SS.xx` when available, falling back to header `Duration:`.
    """
    duration_ms = 0
    time_matches = re.findall(r"time=(\d+):(\d+):(\d+(?:\.\d+)?)", stderr_text)
    if time_matches:
        h, m, s = time_matches[-1]
        duration_ms = int(round((int(h) * 3600 + int(m) * 60 + float(s)) * 1000))
    else:
        dur_match = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", stderr_text)
        if dur_match:
            h, m, s = dur_match.groups()
            duration_ms = int(round((int(h) * 3600 + int(m) * 60 + float(s)) * 1000))

    mv_match = re.search(r"mean_volume:\s*(-?\d+(?:\.\d+)?)\s*dB", stderr_text)
    mean_vol = float(mv_match.group(1)) if mv_match else None
    return duration_ms, mean_vol


def probe_duration_ms(path: Path) -> int:
    proc = subprocess.run(
        [
            FFPROBE_BIN,
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode == 0 and proc.stdout.strip():
        try:
            return int(round(float(proc.stdout.strip()) * 1000))
        except ValueError:
            pass
    return 0


def validate_mp3_clip(mp3_path: Path) -> tuple[bool, int, float | None, str]:
    """
    Validates a single encoded raw-frame MP3 clip:
      - bytes > 256
      - valid MPEG frame sync at byte 0 (`0xFF` + `b1 & 0xE0 == 0xE0`)
      - clean ffmpeg decode + volumedetect
      - duration >= 80ms
      - mean_volume > -55.0 dB
    """
    if not mp3_path.exists():
        return False, 0, None, "file missing"

    data = mp3_path.read_bytes()
    if len(data) < MIN_CLIP_BYTES:
        return False, 0, None, f"too small ({len(data)} bytes <= 256)"

    if not has_mpeg_frame_sync(data):
        return (
            False,
            0,
            None,
            f"invalid MPEG sync header ({data[:4].hex()})",
        )

    proc = subprocess.run(
        [
            FFMPEG_BIN,
            "-hide_banner",
            "-nostats",
            "-v",
            "info",
            "-i",
            str(mp3_path),
            "-af",
            "volumedetect",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if proc.returncode != 0:
        return False, 0, None, f"ffmpeg decode failed (rc={proc.returncode})"

    duration_ms, mean_vol = parse_ffmpeg_volumedetect(proc.stderr)
    if duration_ms <= 0:
        duration_ms = probe_duration_ms(mp3_path)

    if duration_ms < MIN_CLIP_DURATION_MS:
        return False, duration_ms, mean_vol, f"duration too short ({duration_ms}ms < 80ms)"

    if mean_vol is None:
        return False, duration_ms, mean_vol, "volumedetect missing mean_volume"

    if mean_vol <= MIN_MEAN_VOLUME_DB:
        return False, duration_ms, mean_vol, f"audio silent (mean_volume={mean_vol:.1f} dB)"

    return True, duration_ms, mean_vol, "ok"


def dsp_normalize_and_encode(
    raw_audio_path: Path,
    out_mp3_path: Path,
    tier: str,
    is_multiword_phrase: bool,
) -> tuple[bool, int, float | None, str]:
    """
    Applies silence trimming (with <80ms fallback to no-trim), duration-aware loudness
    normalization (`loudnorm` for >= 0.4s, `dynaudnorm` for ultra-short < 0.4s clips),
    and raw-frame mono 24 kHz MP3 encoding (`32k` core / `24k` chunks).
    """
    bitrate = "32k" if tier == "core" else "24k"

    with tempfile.TemporaryDirectory(prefix="unl_dsp_") as tmpdir:
        pcm_path = Path(tmpdir) / "trimmed.pcm"

        # Step 1: Trim silence into raw 24 kHz mono s16le PCM to measure exact trimmed duration.
        # For single words / chunks: use tight silenceremove so stitched word playback has zero dead air.
        # For multi-word core phrases: trim leading + trailing silence cleanly while preserving internal cadence.
        if is_multiword_phrase:
            trim_filter = (
                "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,"
                "areverse,"
                "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
                "areverse"
            )
        else:
            trim_filter = (
                "silenceremove=start_periods=1:start_threshold=-45dB:"
                "stop_periods=-1:stop_threshold=-45dB:stop_duration=0.06"
            )

        rc_trim = subprocess.run(
            [
                FFMPEG_BIN,
                "-y",
                "-v",
                "error",
                "-i",
                str(raw_audio_path),
                "-af",
                trim_filter,
                "-ac",
                "1",
                "-ar",
                "24000",
                "-f",
                "s16le",
                str(pcm_path),
            ],
            capture_output=True,
            text=True,
            check=False,
        )

        trimmed_sec = (
            pcm_path.stat().st_size / (24000 * 2)
            if rc_trim.returncode == 0 and pcm_path.exists()
            else 0.0
        )

        # Safe fallback to no-trim if a tiny single-letter clip trimmed to < 80ms
        if trimmed_sec < 0.08:
            rc_notrim = subprocess.run(
                [
                    FFMPEG_BIN,
                    "-y",
                    "-v",
                    "error",
                    "-i",
                    str(raw_audio_path),
                    "-ac",
                    "1",
                    "-ar",
                    "24000",
                    "-f",
                    "s16le",
                    str(pcm_path),
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            if rc_notrim.returncode != 0 or not pcm_path.exists():
                return False, 0, None, f"ffmpeg raw decode failed: {rc_notrim.stderr.strip()}"
            trimmed_sec = pcm_path.stat().st_size / (24000 * 2)

        if trimmed_sec < 0.08:
            return False, int(trimmed_sec * 1000), None, f"input too short ({trimmed_sec*1000:.0f}ms)"

        # Step 2: Duration-aware loudness normalization + raw-frame MP3 encoding
        if trimmed_sec >= 0.40:
            norm_filter = "loudnorm=I=-16:TP=-1.5:LRA=11"
        else:
            norm_filter = "dynaudnorm=f=75:g=5:p=0.9:m=10"

        tmp_mp3 = Path(tmpdir) / "encoded.mp3"
        rc_enc = subprocess.run(
            [
                FFMPEG_BIN,
                "-y",
                "-v",
                "error",
                "-f",
                "s16le",
                "-ar",
                "24000",
                "-ac",
                "1",
                "-i",
                str(pcm_path),
                "-af",
                norm_filter,
                "-map_metadata",
                "-1",
                "-ac",
                "1",
                "-ar",
                "24000",
                "-c:a",
                "libmp3lame",
                "-b:a",
                bitrate,
                "-write_xing",
                "0",
                "-id3v2_version",
                "0",
                "-write_id3v1",
                "0",
                "-f",
                "mp3",
                str(tmp_mp3),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        if rc_enc.returncode != 0 or not tmp_mp3.exists():
            return False, 0, None, f"ffmpeg encode failed: {rc_enc.stderr.strip()}"

        ok, dur_ms, mean_vol, msg = validate_mp3_clip(tmp_mp3)
        if not ok:
            return False, dur_ms, mean_vol, msg

        out_mp3_path.parent.mkdir(parents=True, exist_ok=True)
        tmp_dest = out_mp3_path.with_suffix(".mp3.tmp")
        shutil.copyfile(tmp_mp3, tmp_dest)
        os.replace(tmp_dest, out_mp3_path)
        return True, dur_ms, mean_vol, "ok"


def list_installed_macos_voices() -> list[str]:
    if sys.platform != "darwin" or not os.path.isfile("/usr/bin/say"):
        return []
    proc = subprocess.run(["/usr/bin/say", "-v", "?"], capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        return []
    voices: list[str] = []
    for line in proc.stdout.splitlines():
        m = re.match(r"^(.+?)\s+[a-z]{2}_[A-Za-z0-9]+\s+#", line)
        if m:
            voices.append(m.group(1).strip())
    return voices


def select_macos_voice(lang: str, installed: list[str]) -> str:
    preferred = MACOS_VOICE_MAP.get(lang, ["Samantha"])
    installed_lower = {v.lower(): v for v in installed}
    for cand in preferred:
        if cand.lower() in installed_lower:
            return installed_lower[cand.lower()]
    return preferred[0]


def probe_http_endpoint(url: str, timeout_sec: float = 0.5) -> bool:
    try:
        req = urllib.request.Request(url, method="GET")
        with urllib.request.urlopen(req, timeout=timeout_sec) as resp:
            return 200 <= resp.status < 500
    except Exception:
        return False


def synthesize_local_http_wav(
    engine: str, text: str, lang: str, out_wav: Path
) -> tuple[bool, str]:
    try:
        if engine == "kokoro":
            voice = KOKORO_VOICE_MAP.get(lang)
            if not voice:
                return False, f"kokoro unsupported for {lang}"
            url = os.environ.get("KOKORO_TTS_URL", "http://127.0.0.1:8880/v1/audio/speech")
            payload = json.dumps(
                {
                    "model": "kokoro",
                    "input": text,
                    "voice": voice,
                    "response_format": "wav",
                    "speed": 1.0,
                }
            ).encode("utf-8")
        else:
            voice = PIPER_VOICE_MAP.get(lang, "en_US-lessac-medium")
            url = os.environ.get("LOCAL_PIPER_URL", "http://127.0.0.1:5000/api/tts")
            payload = json.dumps({"text": text, "voice": voice}).encode("utf-8")

        req = urllib.request.Request(
            url,
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=15.0) as resp:
            body = resp.read()
        if len(body) < 1024:
            return False, f"{engine} returned tiny payload ({len(body)} bytes)"
        out_wav.write_bytes(body)
        return True, voice
    except Exception as exc:
        return False, str(exc)


def synthesize_macos_say_wav(
    text: str, lang: str, installed_voices: list[str], out_wav: Path
) -> tuple[bool, str]:
    if sys.platform != "darwin" or not os.path.isfile("/usr/bin/say") or not os.path.isfile("/usr/bin/afconvert"):
        return False, "macOS say/afconvert unavailable"
    voice = select_macos_voice(lang, installed_voices)
    aiff_path = out_wav.with_suffix(".aiff")
    try:
        p1 = subprocess.run(
            ["/usr/bin/say", "-v", voice, "-o", str(aiff_path), "--", text],
            capture_output=True,
            text=True,
            timeout=20,
            check=False,
        )
        if p1.returncode != 0 or not aiff_path.exists():
            return False, f"say failed: {p1.stderr.strip()}"
        p2 = subprocess.run(
            ["/usr/bin/afconvert", "-f", "WAVE", "-d", "LEI16@24000", str(aiff_path), str(out_wav)],
            capture_output=True,
            text=True,
            timeout=20,
            check=False,
        )
        if p2.returncode != 0 or not out_wav.exists():
            return False, f"afconvert failed: {p2.stderr.strip()}"
        return True, voice
    except Exception as exc:
        return False, str(exc)
    finally:
        if aiff_path.exists():
            try:
                aiff_path.unlink()
            except OSError:
                pass


def fold_exotic_latin_diacritics(text: str) -> str | None:
    """
    Folds exotic academic Latin transliteration diacritics/modifiers (e.g. Arabic
    `aṣ-ṣabr`, `miftāḥ`, `shāʾ`) to clean base Latin letters (`as-sabr`, `miftah`, `sha`)
    so neural edge-tts voices can speak them cleanly instead of returning NoAudioReceived.
    Returns None if text has no Latin letters or does not change after folding.
    """
    if not re.search(r"[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]", text):
        return None
    decomposed = unicodedata.normalize("NFKD", text)
    stripped = "".join(
        ch for ch in decomposed if unicodedata.category(ch) not in ("Mn", "Lm")
    )
    cleaned = re.sub(r"[\u02B0-\u02FF\u2018\u2019]+", "", stripped).strip()
    if cleaned and cleaned != text and is_speakable_text(cleaned):
        return cleaned
    return None


async def synthesize_edge_tts_with_retries(
    text: str,
    voice: str,
    out_raw_mp3: Path,
    max_attempts: int = 7,
) -> tuple[bool, int, str, str]:
    """
    Synthesizes speech via `edge-tts` with exponential backoff + jitter up to `max_attempts`.
    IMPORTANT: In edge-tts>=7.4, `ConnectionClosedBeforeAudio` is a subclass of `NoAudioReceived`.
    We explicitly classify transient disconnect/websocket subclasses FIRST so they ALWAYS retry
    with backoff instead of bailing out on attempt 0.
    Returns `(ok, retries_used, error_message, error_kind)` where `error_kind` is
    `"ok"`, `"no_audio"`, or `"transient"`.
    """
    last_err = ""
    last_kind = "transient"
    no_audio_hits = 0
    conn_closed_cls = getattr(edge_tts.exceptions, "ConnectionClosedBeforeAudio", None)
    for attempt in range(max_attempts):
        try:
            comm = edge_tts.Communicate(text, voice)
            await comm.save(str(out_raw_mp3))
            if out_raw_mp3.exists() and out_raw_mp3.stat().st_size > 128:
                return True, attempt, "", "ok"
            last_err = "empty edge-tts output"
            last_kind = "transient"
        except Exception as exc:
            exc_name = type(exc).__name__
            last_err = f"{exc_name}: {exc}"
            is_conn_closed = conn_closed_cls is not None and isinstance(exc, conn_closed_cls)
            is_exact_no_audio = (
                not is_conn_closed and type(exc) is edge_tts.exceptions.NoAudioReceived
            )
            if is_exact_no_audio:
                no_audio_hits += 1
                last_kind = "no_audio"
                # 1-2 char symbol/combining mark: deterministic voice rejection on attempt 0.
                # Multi-char word/phrase (e.g. exotic diacritic `aṣ-ṣabr`): confirm with 1 retry
                # so transient blips don't misclassify, then hand off to folded edge-tts fallback.
                if len(text.strip()) <= 2 or no_audio_hits >= 2:
                    return False, attempt, last_err, "no_audio"
            else:
                last_kind = "transient"

        if attempt + 1 < max_attempts:
            is_rate_or_ws = any(
                tok in last_err
                for tok in (
                    "429",
                    "Too Many Requests",
                    "ConnectionClosedBeforeAudio",
                    "1006",
                    "WebSocket",
                    "IncompleteAudio",
                )
            )
            base_delay = (1.5 if is_rate_or_ws else 0.8) * (2**attempt)
            jitter = random.uniform(0.2, 0.9)
            await asyncio.sleep(min(24.0, base_delay + jitter))

    return False, max_attempts - 1, last_err, last_kind


@dataclass
class ClipBuildResult:
    key: str
    tier: str
    mp3_path: Path
    bytes_len: int
    duration_ms: int
    mean_volume_db: float | None
    engine_used: str
    voice_used: str
    from_cache: bool
    retries: int
    fallback_used: bool
    fallback_reason: str | None


def compute_clip_cache_stem(lang: str, tier: str, voice: str, engine_mode: str, key: str) -> str:
    payload = f"{DSP_CACHE_VERSION}::{lang}::{tier}::{voice}::{engine_mode}::{key}"
    return hashlib.sha1(payload.encode("utf-8")).hexdigest()


def is_single_char_or_symbol(text: str) -> bool:
    stripped = text.strip()
    return len(stripped) <= 2 or not is_speakable_text(stripped)


def try_load_cached_clip(
    cache_dir: Path,
    stem: str,
    key: str,
    tier: str,
    engine_mode: str,
    spoken_text: str,
    retry_fallbacks: bool = False,
) -> ClipBuildResult | None:
    mp3_path = cache_dir / f"{stem}.mp3"
    meta_path = cache_dir / f"{stem}.json"
    if not mp3_path.exists() or not meta_path.exists():
        return None
    try:
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        cached_engine = str(meta.get("engine", "edge-tts"))
        # Automatically re-synthesize any previously cached `macos-say` clip when running in
        # `hybrid` or `edge` mode so packs upgrade to 100% neural `edge-tts` cleanly on resume.
        if engine_mode in ("hybrid", "edge") and cached_engine == "macos-say":
            return None
        if retry_fallbacks and bool(meta.get("fallbackUsed", False)):
            return None
        data = mp3_path.read_bytes()
        if (
            len(data) >= MIN_CLIP_BYTES
            and len(data) == int(meta.get("bytes", -1))
            and has_mpeg_frame_sync(data)
            and int(meta.get("durationMs", 0)) >= MIN_CLIP_DURATION_MS
        ):
            return ClipBuildResult(
                key=key,
                tier=tier,
                mp3_path=mp3_path,
                bytes_len=len(data),
                duration_ms=int(meta["durationMs"]),
                mean_volume_db=meta.get("meanVolumeDb"),
                engine_used=cached_engine,
                voice_used=str(meta.get("voice", "")),
                from_cache=True,
                retries=0,
                fallback_used=bool(meta.get("fallbackUsed", False)),
                fallback_reason=meta.get("fallbackReason"),
            )
    except Exception:
        return None
    return None


def save_clip_cache_meta(meta_path: Path, res: ClipBuildResult, text_used: str) -> None:
    meta = {
        "key": res.key,
        "tier": res.tier,
        "bytes": res.bytes_len,
        "durationMs": res.duration_ms,
        "meanVolumeDb": res.mean_volume_db,
        "engine": res.engine_used,
        "voice": res.voice_used,
        "textUsed": text_used,
        "retries": res.retries,
        "fallbackUsed": res.fallback_used,
        "fallbackReason": res.fallback_reason,
    }
    tmp = meta_path.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, meta_path)


async def build_single_clip(
    item: dict[str, Any],
    lang: str,
    voice: str,
    engine_mode: str,
    cache_dir: Path,
    installed_mac_voices: list[str],
    kokoro_live: bool,
    piper_live: bool,
    force: bool,
    semaphore: asyncio.Semaphore,
    retry_fallbacks: bool = False,
) -> ClipBuildResult:
    key: str = item["key"]
    tier: str = item["tier"]
    spoken_text: str = item["spokenText"]
    fallback_text: str | None = item.get("fallbackTtsText")
    folded_latin: str | None = fold_exotic_latin_diacritics(spoken_text)
    stem = compute_clip_cache_stem(lang, tier, voice, engine_mode, key)

    if not force:
        cached = try_load_cached_clip(
            cache_dir, stem, key, tier, engine_mode, spoken_text, retry_fallbacks=retry_fallbacks
        )
        if cached is not None:
            return cached

    mp3_path = cache_dir / f"{stem}.mp3"
    meta_path = cache_dir / f"{stem}.json"
    is_multiword_phrase = tier == "core" and len(spoken_text.split()) >= 2

    async with semaphore:
        total_retries = 0
        fallback_used = False
        fallback_reason: str | None = None
        last_error = ""
        edge_had_transient_failure = False

        # Candidate synthesis attempts in priority order
        # Each tuple: (engine_label, text_to_speak, is_fallback, reason_hint)
        candidates: list[tuple[str, str, bool, str | None]] = []

        if engine_mode == "edge":
            if is_speakable_text(spoken_text):
                candidates.append(("edge-tts", spoken_text, False, None))
            if fallback_text and fallback_text != spoken_text:
                candidates.append(("edge-tts", fallback_text, True, "fallbackTtsText"))
            if folded_latin and folded_latin != fallback_text:
                candidates.append(
                    ("edge-tts", folded_latin, True, "diacritic-folded Latin fallback")
                )
        elif engine_mode == "macos":
            candidates.append(("macos-say", spoken_text, False, None))
            if fallback_text and fallback_text != spoken_text:
                candidates.append(("macos-say", fallback_text, True, "fallbackTtsText"))
        elif engine_mode == "kokoro":
            candidates.append(("kokoro-http", spoken_text, False, None))
            if fallback_text and fallback_text != spoken_text:
                candidates.append(("kokoro-http", fallback_text, True, "fallbackTtsText"))
        elif engine_mode == "piper":
            candidates.append(("piper-http", spoken_text, False, None))
            if fallback_text and fallback_text != spoken_text:
                candidates.append(("piper-http", fallback_text, True, "fallbackTtsText"))
        else:
            # hybrid: edge-tts primary -> edge-tts with fallbackTtsText -> edge-tts with
            # NFKD-folded Latin (e.g. `aṣ-ṣabr` -> `as-sabr`) -> live kokoro/piper ->
            # macOS say ONLY on deterministic NoAudioReceived / non-speakable symbols
            # (NEVER silently downgrade to macOS say on transient network disconnects!).
            if is_speakable_text(spoken_text):
                candidates.append(("edge-tts", spoken_text, False, None))
            if fallback_text and fallback_text != spoken_text:
                candidates.append(
                    (
                        "edge-tts",
                        fallback_text,
                        True,
                        "non-standalone symbol/character fallback text",
                    )
                )
            if folded_latin and folded_latin != fallback_text:
                candidates.append(
                    ("edge-tts", folded_latin, True, "diacritic-folded Latin fallback")
                )
            if kokoro_live and lang in KOKORO_VOICE_MAP:
                candidates.append(("kokoro-http", spoken_text, True, "edge-tts failed -> kokoro"))
            if piper_live:
                candidates.append(("piper-http", spoken_text, True, "edge-tts failed -> piper"))
            candidates.append(("macos-say", spoken_text, True, "edge-tts NoAudioReceived -> macos-say"))
            if fallback_text and fallback_text != spoken_text:
                candidates.append(
                    (
                        "macos-say",
                        fallback_text,
                        True,
                        "edge-tts NoAudioReceived -> macos-say fallback text",
                    )
                )

        with tempfile.TemporaryDirectory(prefix="unl_synth_") as tmpdir:
            tmp_dir_path = Path(tmpdir)
            for idx, (eng, text_cand, is_fb, reason_hint) in enumerate(candidates):
                # Never degrade to robotic macOS say after a transient Edge TTS network disconnect
                if eng == "macos-say" and engine_mode == "hybrid" and edge_had_transient_failure:
                    continue

                raw_path = tmp_dir_path / f"raw_{idx}.{'mp3' if eng == 'edge-tts' else 'wav'}"
                voice_used = voice
                ok_synth = False

                if eng == "edge-tts":
                    ok_synth, retries_used, err, err_kind = await synthesize_edge_tts_with_retries(
                        text_cand, voice, raw_path, max_attempts=7
                    )
                    total_retries += retries_used
                    if not ok_synth:
                        if err_kind == "transient":
                            edge_had_transient_failure = True
                        last_error = f"edge-tts({text_cand!r}): {err}"
                        continue
                elif eng == "kokoro-http":
                    ok_synth, v_or_err = await asyncio.to_thread(
                        synthesize_local_http_wav, "kokoro", text_cand, lang, raw_path
                    )
                    if not ok_synth:
                        last_error = f"kokoro({text_cand!r}): {v_or_err}"
                        continue
                    voice_used = v_or_err
                elif eng == "piper-http":
                    ok_synth, v_or_err = await asyncio.to_thread(
                        synthesize_local_http_wav, "piper", text_cand, lang, raw_path
                    )
                    if not ok_synth:
                        last_error = f"piper({text_cand!r}): {v_or_err}"
                        continue
                    voice_used = v_or_err
                elif eng == "macos-say":
                    ok_synth, v_or_err = await asyncio.to_thread(
                        synthesize_macos_say_wav, text_cand, lang, installed_mac_voices, raw_path
                    )
                    if not ok_synth:
                        last_error = f"macos-say({text_cand!r}): {v_or_err}"
                        continue
                    voice_used = v_or_err

                ok_dsp, dur_ms, mean_vol, dsp_msg = await asyncio.to_thread(
                    dsp_normalize_and_encode, raw_path, mp3_path, tier, is_multiword_phrase
                )
                if not ok_dsp:
                    last_error = f"{eng} DSP validation failed ({text_cand!r}): {dsp_msg}"
                    continue

                if is_fb:
                    fallback_used = True
                    fallback_reason = reason_hint or last_error

                res = ClipBuildResult(
                    key=key,
                    tier=tier,
                    mp3_path=mp3_path,
                    bytes_len=mp3_path.stat().st_size,
                    duration_ms=dur_ms,
                    mean_volume_db=mean_vol,
                    engine_used=eng,
                    voice_used=voice_used,
                    from_cache=False,
                    retries=total_retries,
                    fallback_used=fallback_used,
                    fallback_reason=fallback_reason,
                )
                save_clip_cache_meta(meta_path, res, text_cand)
                return res

        raise RuntimeError(
            f"All synthesis attempts failed for [{lang}] key={key!r} spoken={spoken_text!r}: {last_error}"
        )


def ensure_exported_corpus(lang: str, corpus_arg: str | None, refresh: bool) -> dict[str, Any]:
    if corpus_arg:
        p = Path(corpus_arg).resolve()
        if not p.exists():
            raise FileNotFoundError(f"Corpus file not found: {p}")
        return json.loads(p.read_text(encoding="utf-8"))

    default_path = CACHE_ROOT / lang / "corpus.json"
    if default_path.exists() and not refresh:
        return json.loads(default_path.read_text(encoding="utf-8"))

    script_path = REPO_ROOT / "scripts" / "export-language-corpus.ts"
    print(f"[{lang}] Exporting corpus via {script_path.name}...", flush=True)

    # Prefer `bun` if installed, else `node node_modules/tsx/dist/cli.mjs` (avoids macOS SIP
    # stripping DYLD_LIBRARY_PATH via /usr/bin/env), else `npx tsx`
    bun_bin = shutil.which("bun")
    node_bin = shutil.which("node")
    npx_bin = shutil.which("npx")
    tsx_cli = REPO_ROOT / "node_modules" / "tsx" / "dist" / "cli.mjs"
    env = os.environ.copy()

    commands: list[tuple[list[str], bool]] = []
    if bun_bin:
        commands.append(
            ([bun_bin, str(script_path), f"--lang={lang}", f"--out={default_path}"], False)
        )
    if node_bin and tsx_cli.exists():
        commands.append(
            (
                [node_bin, str(tsx_cli), str(script_path), f"--lang={lang}", f"--out={default_path}"],
                True,
            )
        )
    if npx_bin:
        commands.append(
            ([npx_bin, "tsx", str(script_path), f"--lang={lang}", f"--out={default_path}"], True)
        )

    last_err = ""
    for cmd, use_simdjson_fallback in commands:
        run_env = env.copy()
        if use_simdjson_fallback:
            simdjson_fallback = Path("/opt/homebrew/Cellar/simdjson/5.4.1/lib")
            if simdjson_fallback.is_dir() and "DYLD_LIBRARY_PATH" not in run_env:
                run_env["DYLD_LIBRARY_PATH"] = str(simdjson_fallback)
        proc = subprocess.run(cmd, cwd=str(REPO_ROOT), env=run_env, capture_output=True, text=True)
        if proc.returncode == 0 and default_path.exists():
            if proc.stdout.strip():
                print(proc.stdout.strip(), flush=True)
            return json.loads(default_path.read_text(encoding="utf-8"))
        last_err = proc.stderr.strip() or proc.stdout.strip()

    raise RuntimeError(f"Failed to export corpus for {lang}: {last_err}")


def pack_tier_clips(
    tier: str,
    clips: list[ClipBuildResult],
    out_dir: Path,
) -> tuple[dict[str, dict[str, Any]], dict[str, list[Any]]]:
    """
    Concatenates raw-frame MP3 clips for a tier into `<tier>.mp3pack`, or auto-splits
    into `<tier>-0.mp3pack`, `<tier>-1.mp3pack`, ... if total bytes exceed 8 MB.
    """
    if not clips:
        return {}, {}

    total_bytes = sum(c.bytes_len for c in clips)
    shards: list[list[ClipBuildResult]] = []

    if total_bytes <= MAX_PACK_BYTES:
        shards.append(clips)
    else:
        current: list[ClipBuildResult] = []
        current_bytes = 0
        for clip in clips:
            if current and current_bytes + clip.bytes_len > MAX_PACK_BYTES:
                shards.append(current)
                current = []
                current_bytes = 0
            current.append(clip)
            current_bytes += clip.bytes_len
        if current:
            shards.append(current)

    packs_meta: dict[str, dict[str, Any]] = {}
    entries_meta: dict[str, list[Any]] = {}
    multi_shard = len(shards) > 1

    for shard_idx, shard_clips in enumerate(shards):
        pack_id = f"{tier}-{shard_idx}" if multi_shard else tier
        file_name = f"{pack_id}.mp3pack"
        pack_path = out_dir / file_name
        tmp_path = out_dir / f"{file_name}.tmp"

        offset = 0
        with tmp_path.open("wb") as fh:
            for clip in shard_clips:
                raw = clip.mp3_path.read_bytes()
                if not has_mpeg_frame_sync(raw):
                    raise RuntimeError(
                        f"Refusing to pack clip without MPEG sync: {clip.key!r} ({clip.mp3_path})"
                    )
                fh.write(raw)
                entries_meta[clip.key] = [pack_id, offset, len(raw), clip.duration_ms]
                offset += len(raw)

        os.replace(tmp_path, pack_path)
        packs_meta[pack_id] = {
            "file": file_name,
            "bytes": offset,
            "clips": len(shard_clips),
        }

    return packs_meta, entries_meta


def verify_packed_language_dir(lang: str, pack_dir: Path) -> dict[str, Any]:
    """
    Verifies manifest schema, pack byte sizes, EVERY entry's byte bounds & MPEG sync
    header inside the binary `.mp3pack` files, sampled + boundary slice decode via ffmpeg,
    and raw-frame concatenation stitching decode.
    """
    errors: list[str] = []
    manifest_path = pack_dir / "manifest.json"
    if not manifest_path.exists():
        return {
            "passed": False,
            "entriesChecked": 0,
            "mpegSyncVerified": 0,
            "sliceDecodeSampled": 0,
            "sliceDecodePassed": 0,
            "stitchDecodePassed": False,
            "errors": [f"Missing manifest: {manifest_path}"],
        }

    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    except Exception as exc:
        return {
            "passed": False,
            "entriesChecked": 0,
            "mpegSyncVerified": 0,
            "sliceDecodeSampled": 0,
            "sliceDecodePassed": 0,
            "stitchDecodePassed": False,
            "errors": [f"Invalid JSON in manifest.json: {exc}"],
        }

    if manifest.get("version") != 1:
        errors.append(f"Expected version=1, got {manifest.get('version')!r}")
    if manifest.get("lang") != lang:
        errors.append(f"Expected lang={lang!r}, got {manifest.get('lang')!r}")
    if manifest.get("mimeType") != "audio/mpeg":
        errors.append(f"Expected mimeType='audio/mpeg', got {manifest.get('mimeType')!r}")
    for field in ("voice", "engine", "generatedAt"):
        if not manifest.get(field):
            errors.append(f"Missing required manifest field: {field}")

    packs = manifest.get("packs")
    entries = manifest.get("entries")
    if not isinstance(packs, dict) or not packs:
        errors.append("manifest.packs must be a non-empty object")
        packs = {}
    if not isinstance(entries, dict) or not entries:
        errors.append("manifest.entries must be a non-empty object")
        entries = {}

    pack_buffers: dict[str, bytes] = {}
    for pack_id, pinfo in packs.items():
        fname = pinfo.get("file") if isinstance(pinfo, dict) else None
        expected_bytes = pinfo.get("bytes") if isinstance(pinfo, dict) else None
        if not fname:
            errors.append(f"Pack {pack_id!r} missing file field")
            continue
        p_path = pack_dir / fname
        if not p_path.exists():
            errors.append(f"Pack file missing: {p_path}")
            continue
        buf = p_path.read_bytes()
        if expected_bytes is not None and len(buf) != expected_bytes:
            errors.append(
                f"Pack {pack_id!r} size mismatch: manifest={expected_bytes}, actual={len(buf)}"
            )
        pack_buffers[pack_id] = buf

    entries_checked = 0
    mpeg_sync_ok = 0
    entries_by_pack: dict[str, list[tuple[str, int, int, int]]] = {}

    for key, tup in entries.items():
        entries_checked += 1
        if not isinstance(tup, list) or len(tup) != 4:
            errors.append(f"Entry {key!r} must be [packId, offset, length, durationMs]")
            continue
        pack_id, offset, length, duration_ms = tup
        if pack_id not in pack_buffers:
            errors.append(f"Entry {key!r} references missing packId {pack_id!r}")
            continue
        buf = pack_buffers[pack_id]
        if (
            not isinstance(offset, int)
            or not isinstance(length, int)
            or offset < 0
            or length < MIN_CLIP_BYTES
            or offset + length > len(buf)
        ):
            errors.append(
                f"Entry {key!r} out of bounds: offset={offset}, len={length}, packBytes={len(buf)}"
            )
            continue
        if not isinstance(duration_ms, int) or duration_ms < MIN_CLIP_DURATION_MS:
            errors.append(f"Entry {key!r} durationMs invalid: {duration_ms}")
            continue
        if not has_mpeg_frame_sync(buf[offset : offset + 2]):
            errors.append(
                f"Entry {key!r} at {pack_id}+{offset} lacks MPEG sync ({buf[offset:offset+4].hex()})"
            )
            continue
        mpeg_sync_ok += 1
        entries_by_pack.setdefault(pack_id, []).append((key, offset, length, duration_ms))

    # Sample + boundary clip slice decode via ffmpeg stdin pipe
    slice_decode_sampled = 0
    slice_decode_passed = 0
    stitch_candidates: list[bytes] = []

    for pack_id, items in entries_by_pack.items():
        buf = pack_buffers[pack_id]
        items_sorted = sorted(items, key=lambda x: x[1])
        n = len(items_sorted)
        sample_indices: list[int] = []
        if n <= 12:
            sample_indices = list(range(n))
        else:
            # Always include first, last, and 10 evenly spaced interior clips
            step = (n - 1) / 11.0
            sample_indices = sorted({0, n - 1, *[int(round(i * step)) for i in range(1, 11)]})

        for idx in sample_indices:
            key, offset, length, _ = items_sorted[idx]
            clip_bytes = buf[offset : offset + length]
            slice_decode_sampled += 1
            proc = subprocess.run(
                [FFMPEG_BIN, "-v", "error", "-f", "mp3", "-i", "pipe:0", "-f", "null", "-"],
                input=clip_bytes,
                capture_output=True,
                check=False,
            )
            if proc.returncode == 0:
                slice_decode_passed += 1
                if len(stitch_candidates) < 2 and (pack_id.startswith("chunks") or len(entries_by_pack) == 1):
                    stitch_candidates.append(clip_bytes)
            else:
                errors.append(
                    f"Slice decode failed for {key!r} ({pack_id}[{offset}:{offset+length}]): "
                    f"{proc.stderr.decode('utf-8', errors='replace').strip()}"
                )

    # Verify raw-frame concatenation of 2 clips decodes cleanly (word-sequence stitching test)
    stitch_decode_passed = True
    if len(stitch_candidates) < 2:
        # Grab any two clips if chunks had < 2 clips
        for pack_id, items in entries_by_pack.items():
            buf = pack_buffers[pack_id]
            for _, offset, length, _ in items[:2]:
                stitch_candidates.append(buf[offset : offset + length])
                if len(stitch_candidates) >= 2:
                    break
            if len(stitch_candidates) >= 2:
                break

    if len(stitch_candidates) >= 2:
        stitched = stitch_candidates[0] + stitch_candidates[1]
        proc = subprocess.run(
            [FFMPEG_BIN, "-v", "error", "-f", "mp3", "-i", "pipe:0", "-f", "null", "-"],
            input=stitched,
            capture_output=True,
            check=False,
        )
        stitch_decode_passed = proc.returncode == 0
        if not stitch_decode_passed:
            errors.append(
                f"Stitched raw-frame MP3 decode failed: {proc.stderr.decode('utf-8', errors='replace').strip()}"
            )

    return {
        "passed": len(errors) == 0 and entries_checked > 0,
        "entriesChecked": entries_checked,
        "mpegSyncVerified": mpeg_sync_ok,
        "sliceDecodeSampled": slice_decode_sampled,
        "sliceDecodePassed": slice_decode_passed,
        "stitchDecodePassed": stitch_decode_passed,
        "errors": errors[:50],
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate and verify UNL raw-frame MP3 neural TTS audio packs."
    )
    parser.add_argument("--lang", required=True, help="Language code (EN, ES, FR, ..., ASL, BRL)")
    parser.add_argument("--voice", default=None, help="Override edge-tts neural voice name")
    parser.add_argument(
        "--engine",
        choices=["hybrid", "edge", "macos", "kokoro", "piper"],
        default="hybrid",
        help="Synthesis engine mode (default: hybrid)",
    )
    parser.add_argument(
        "--concurrency",
        type=int,
        default=4,
        help="Max concurrent synthesis tasks (default: 4)",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="Limit total clips (balanced core+chunks sample for smoke testing)",
    )
    parser.add_argument(
        "--corpus",
        default=None,
        help="Path to pre-exported corpus JSON (auto-exports if omitted)",
    )
    parser.add_argument(
        "--refresh-corpus",
        action="store_true",
        help="Force re-export of corpus JSON even if cached",
    )
    parser.add_argument(
        "--verify-only",
        action="store_true",
        help="Verify existing public/audio/<LANG>/ pack without regenerating",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Ignore per-clip scratch cache and re-synthesize clips",
    )
    parser.add_argument(
        "--retry-fallbacks",
        action="store_true",
        help="Re-synthesize any cached clip marked fallbackUsed=True (note: cached macos-say clips are always auto-upgraded in hybrid/edge mode)",
    )
    parser.add_argument(
        "--out-dir",
        default=None,
        help="Override output directory (default: public/audio/<LANG>)",
    )
    parser.add_argument(
        "--report-out",
        default=None,
        help="Override audit report path (default: scripts/audio-audits/<LANG>-report.json)",
    )
    return parser.parse_args()


async def run_build(args: argparse.Namespace) -> int:
    lang = args.lang.strip().upper()
    if lang not in NEURAL_VOICE_MAP:
        print(
            f"Error: unsupported language {lang!r}. Valid: {', '.join(NEURAL_VOICE_MAP.keys())}",
            file=sys.stderr,
        )
        return 1

    out_dir = Path(args.out_dir).resolve() if args.out_dir else (DEFAULT_PUBLIC_AUDIO / lang)
    report_path = (
        Path(args.report_out).resolve()
        if args.report_out
        else (DEFAULT_AUDIT_DIR / f"{lang}-report.json")
    )

    if args.verify_only:
        print(f"[{lang}] Verify-only mode on {out_dir}...", flush=True)
        verification = verify_packed_language_dir(lang, out_dir)
        print(json.dumps(verification, indent=2), flush=True)
        return 0 if verification["passed"] else 1

    t0 = time.monotonic()
    voice = args.voice or NEURAL_VOICE_MAP[lang]
    concurrency = max(1, min(16, int(args.concurrency)))
    cache_dir = CACHE_ROOT / lang
    cache_dir.mkdir(parents=True, exist_ok=True)

    corpus = ensure_exported_corpus(lang, args.corpus, args.refresh_corpus)
    core_items: list[dict[str, Any]] = list(corpus.get("core", []))
    chunk_items: list[dict[str, Any]] = list(corpus.get("chunks", []))

    if args.limit is not None and args.limit > 0:
        limit = int(args.limit)
        if limit == 1:
            core_items = core_items[:1]
            chunk_items = []
        else:
            core_take = min(len(core_items), max(1, math.ceil(limit * 0.6)))
            chunk_take = min(len(chunk_items), max(0, limit - core_take))
            core_items = core_items[:core_take]
            chunk_items = chunk_items[:chunk_take]

    all_items = core_items + chunk_items
    if not all_items:
        print(f"[{lang}] No corpus items found to synthesize.", file=sys.stderr)
        return 1

    installed_mac_voices = list_installed_macos_voices()
    kokoro_live = False
    piper_live = False
    if args.engine in ("hybrid", "kokoro"):
        kokoro_url = os.environ.get("KOKORO_TTS_URL", "http://127.0.0.1:8880/v1/audio/voices")
        kokoro_live = probe_http_endpoint(kokoro_url, 0.35)
    if args.engine in ("hybrid", "piper"):
        piper_url = os.environ.get("LOCAL_PIPER_URL", "http://127.0.0.1:5000/")
        piper_live = probe_http_endpoint(piper_url, 0.35)

    print(
        f"[{lang}] Building neural audio pack | voice={voice} | engine={args.engine} | "
        f"core={len(core_items)} chunks={len(chunk_items)} total={len(all_items)} | "
        f"concurrency={concurrency} | kokoro_live={kokoro_live} piper_live={piper_live}",
        flush=True,
    )

    semaphore = asyncio.Semaphore(concurrency)
    completed = 0
    total = len(all_items)
    results_by_idx: list[ClipBuildResult | None] = [None] * total

    async def worker(idx: int, item: dict[str, Any]) -> None:
        nonlocal completed
        res = await build_single_clip(
            item=item,
            lang=lang,
            voice=voice,
            engine_mode=args.engine,
            cache_dir=cache_dir,
            installed_mac_voices=installed_mac_voices,
            kokoro_live=kokoro_live,
            piper_live=piper_live,
            force=args.force,
            semaphore=semaphore,
            retry_fallbacks=args.retry_fallbacks,
        )
        results_by_idx[idx] = res
        completed += 1
        if completed == total or completed % 50 == 0 or (total <= 30 and completed % 4 == 0):
            elapsed = time.monotonic() - t0
            rate = completed / max(0.01, elapsed)
            print(
                f"[{lang}] Progress {completed}/{total} ({100.0 * completed / total:.1f}%) "
                f"| {rate:.1f} clips/s | last={res.engine_used} ({res.duration_ms}ms, {res.bytes_len}B)",
                flush=True,
            )

    await asyncio.gather(*(worker(i, item) for i, item in enumerate(all_items)))

    built_results = [r for r in results_by_idx if r is not None]
    core_built = [r for r in built_results if r.tier == "core"]
    chunk_built = [r for r in built_results if r.tier == "chunks"]

    # Write binary packs & manifest
    out_dir.mkdir(parents=True, exist_ok=True)
    core_packs, core_entries = pack_tier_clips("core", core_built, out_dir)
    chunk_packs, chunk_entries = pack_tier_clips("chunks", chunk_built, out_dir)

    all_packs = {**core_packs, **chunk_packs}
    all_entries = {**core_entries, **chunk_entries}

    # Remove stale .mp3pack files not referenced by current manifest
    referenced_files = {p["file"] for p in all_packs.values()}
    for old_pack in out_dir.glob("*.mp3pack"):
        if old_pack.name not in referenced_files:
            old_pack.unlink()

    engines_used: dict[str, int] = {}
    for r in built_results:
        engines_used[r.engine_used] = engines_used.get(r.engine_used, 0) + 1
    dominant_engine = max(engines_used.items(), key=lambda kv: kv[1])[0]

    generated_at = datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")
    manifest = {
        "version": 1,
        "lang": lang,
        "voice": voice,
        "engine": dominant_engine,
        "mimeType": "audio/mpeg",
        "generatedAt": generated_at,
        "packs": all_packs,
        "entries": all_entries,
    }

    manifest_tmp = out_dir / "manifest.json.tmp"
    manifest_tmp.write_text(
        json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )
    os.replace(manifest_tmp, out_dir / "manifest.json")

    # Post-pack verification
    verification = verify_packed_language_dir(lang, out_dir)

    durations = [r.duration_ms for r in built_results]
    total_pack_bytes = sum(p["bytes"] for p in all_packs.values())
    fallback_items = [
        {"key": r.key, "engine": r.engine_used, "voice": r.voice_used, "reason": r.fallback_reason}
        for r in built_results
        if r.fallback_used
    ]

    report = {
        "lang": lang,
        "voice": voice,
        "requestedEngine": args.engine,
        "manifestEngine": dominant_engine,
        "generatedAt": generated_at,
        "elapsedSec": round(time.monotonic() - t0, 2),
        "limitApplied": args.limit,
        "totalClips": len(built_results),
        "coreClips": len(core_built),
        "chunkClips": len(chunk_built),
        "enginesUsed": engines_used,
        "cacheHits": sum(1 for r in built_results if r.from_cache),
        "synthesizedNew": sum(1 for r in built_results if not r.from_cache),
        "retriesTotal": sum(r.retries for r in built_results),
        "fallbacksUsed": len(fallback_items),
        "fallbackItems": fallback_items[:50],
        "packs": all_packs,
        "totalPackBytes": total_pack_bytes,
        "totalPackMB": round(total_pack_bytes / (1024 * 1024), 3),
        "durationStats": {
            "minMs": min(durations),
            "maxMs": max(durations),
            "avgMs": round(sum(durations) / len(durations), 1),
            "totalMs": sum(durations),
        },
        "verification": verification,
        "contentAudit": corpus.get("audit", {}),
    }

    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    status = "PASSED" if verification["passed"] else "FAILED"
    print(
        f"[{lang}] {status} | clips={len(built_results)} (core={len(core_built)}, chunks={len(chunk_built)}) "
        f"| packSize={report['totalPackMB']:.2f} MB ({total_pack_bytes} bytes) "
        f"| engines={engines_used} | retries={report['retriesTotal']} fallbacks={report['fallbacksUsed']} "
        f"| sliceDecode={verification['sliceDecodePassed']}/{verification['sliceDecodeSampled']} "
        f"| stitchOk={verification['stitchDecodePassed']} "
        f"| elapsed={report['elapsedSec']}s",
        flush=True,
    )
    print(f"[{lang}] Manifest: {out_dir / 'manifest.json'}", flush=True)
    print(f"[{lang}] Report:   {report_path}", flush=True)

    if not verification["passed"]:
        print(f"[{lang}] Verification errors: {verification['errors']}", file=sys.stderr)
        return 1
    return 0


def main() -> None:
    args = parse_args()
    rc = asyncio.run(run_build(args))
    sys.exit(rc)


if __name__ == "__main__":
    main()
