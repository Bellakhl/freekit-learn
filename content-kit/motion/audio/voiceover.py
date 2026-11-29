"""Build the voiceover track for any motion video.

    python voiceover.py 02-opencode-basics

Reads videos/<id>.json, which holds one line per scene plus the scene's time
window. If a line runs past its window the speaking rate is raised until it
fits, and the rate used is printed.

English only by default. A spec opts into Arabic with "langs": ["en", "ar"].

Outputs, under audio/:
    segments/<id>/<lang>/<scene>.mp3   one file per scene (also fine for CapCut)
    voiceover-<id>-<lang>.mp3          the full track, laid on the timeline

Needs ffmpeg + ffprobe on PATH.
"""

from __future__ import annotations

import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

HERE = Path(__file__).parent
LEAD = 0.35   # silence before speech starts in each scene
MAX_RATE = 24  # never speed up more than this (%)
LANGS = ("en",)  # default; a spec overrides this with its own "langs" list


def duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "json", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(json.loads(out.stdout)["format"]["duration"])


def load(video: str) -> dict:
    spec = HERE / "videos" / f"{video}.json"
    if not spec.exists():
        raise SystemExit(f"no spec at {spec}")
    return json.loads(spec.read_text(encoding="utf-8"))


async def synth(text: str, voice: str, rate: int, out: Path) -> float:
    await edge_tts.Communicate(text, voice, rate=f"{rate:+d}%").save(str(out))
    return duration(out)


async def fit(scene: dict, lang: str, voice: str, video: str) -> dict:
    """Synthesise one scene, raising the rate until it fits its window."""
    slot = (scene["end"] - scene["start"]) - LEAD - 0.15
    out = HERE / "segments" / video / lang / f"{scene['id']}.mp3"
    out.parent.mkdir(parents=True, exist_ok=True)

    rate = 0
    dur = await synth(scene[lang], voice, rate, out)
    tries = 0
    while dur > slot and rate < MAX_RATE and tries < 4:
        need = int(((dur / slot) - 1) * 100) + 4
        rate = min(MAX_RATE, max(rate + need, rate + 2))
        dur = await synth(scene[lang], voice, rate, out)
        tries += 1

    return {
        "id": scene["id"], "start": scene["start"], "slot": round(slot, 2),
        "dur": round(dur, 2), "rate": rate, "fits": dur <= slot, "path": out,
    }


def build_track(results: list[dict], lang: str, video: str, total: float) -> Path:
    inputs: list[str] = []
    chains: list[str] = []
    for i, r in enumerate(results):
        inputs += ["-i", str(r["path"])]
        delay = int(round((r["start"] + LEAD) * 1000))
        chains.append(f"[{i}:a]aresample=48000,adelay={delay}|{delay}[a{i}]")
    labels = "".join(f"[a{i}]" for i in range(len(results)))
    filt = (
        ";".join(chains)
        + f";{labels}amix=inputs={len(results)}:normalize=0:dropout_transition=0,"
        + "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[out]"
    )
    out = HERE / f"voiceover-{video}-{lang}.mp3"
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", filt,
         "-map", "[out]", "-t", str(total), "-c:a", "libmp3lame", "-b:a", "192k",
         str(out)],
        check=True,
    )
    return out


async def main(video: str) -> int:
    spec = load(video)
    langs = tuple(spec.get("langs", LANGS))
    problems = 0
    for lang in langs:
        results = []
        for scene in spec["scenes"]:
            r = await fit(scene, lang, spec["voices"][lang], video)
            results.append(r)
            problems += 0 if r["fits"] else 1
            flag = "" if r["fits"] else "  <-- TOO LONG"
            print(
                f"{lang}  {r['id']:<14} slot {r['slot']:>5.2f}s  "
                f"audio {r['dur']:>5.2f}s  rate {r['rate']:+3d}%{flag}"
            )
        track = build_track(results, lang, video, spec["total"])
        print(f"{lang}  ->  {track.name}  ({duration(track):.2f}s)\n")
    return problems


if __name__ == "__main__":
    sys.exit(asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else "01-opencode-windows")))
