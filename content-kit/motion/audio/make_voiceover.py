"""Build the voiceover track for 01-opencode-windows.html.

Each line is written to fit the scene window in the animation. If a line runs
long, the script raises the speaking rate until it fits, then re-checks.

    python make_voiceover.py

Outputs, in this folder:
    segments/en/01-hook.mp3 ...     one file per scene (also usable in CapCut)
    segments/ar/01-hook.mp3 ...
    voiceover-en.mp3                full 78 s English track
    voiceover-ar.mp3                full 78 s Arabic track

Needs ffmpeg + ffprobe on PATH (already installed).
"""

from __future__ import annotations

import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

HERE = Path(__file__).parent
TOTAL = 78.0          # length of the animation, seconds
LEAD = 0.35           # silence before speech starts in each scene
MAX_RATE = 24         # never speed up more than this (%)

# Scene windows taken from data-start / data-end in the HTML.
SCENES = [
    {
        "id": "01-hook",
        "start": 0.0,
        "end": 6.0,
        "en": "Four commands, and OpenCode runs on your Windows machine.",
        "ar": "أربعة أوامر فقط، ويعمل OpenCode على ويندوز.",
    },
    {
        "id": "02-what",
        "start": 6.0,
        "end": 18.2,
        "en": (
            "It's a coding agent that lives in your terminal. It reads the folder "
            "you start it in, sends what it needs to a model, and edits the files "
            "when you ask."
        ),
        "ar": (
            "إنه وكيل برمجة داخل الطرفية. يقرأ المجلد الذي تبدأ منه، ويسأل نموذجًا، "
            "ويعدّل الملفات عندما تطلب منه."
        ),
    },
    {
        "id": "03-checks",
        "start": 18.2,
        "end": 30.2,
        "en": (
            "Two checks first. Node, version twenty or newer. And npm, which "
            "ships with it. If either one is missing, nothing else works."
        ),
        "ar": (
            "فحصان قبل أي شيء: Node إصدار عشرين أو أحدث، وnpm الذي يأتي معه. "
            "إن غاب أحدهما فلن يعمل الباقي."
        ),
    },
    {
        "id": "04-command",
        "start": 30.2,
        "end": 44.2,
        "en": (
            "One command installs it globally. Then close the terminal, open a "
            "new one, and check the version. You want a two, not a one. That "
            "number is the whole test."
        ),
        "ar": (
            "أمر واحد يثبّته على جهازك. ثم أغلق الطرفية، وافتح أخرى جديدة، "
            "وتحقّق من الإصدار. تريد اثنين، لا واحدًا."
        ),
    },
    {
        "id": "05-error-one",
        "start": 44.2,
        "end": 58.2,
        "en": (
            "Error one. PowerShell blocks the script that runs npm. Don't touch "
            "your system policy. Type npm dot cmd instead, and the install finishes."
        ),
        "ar": (
            "الخطأ الأول: PowerShell يمنع السكربت الذي يشغّل npm. لا تغيّر سياسة "
            "النظام. اكتب npm.cmd بدلًا منه، ويكتمل التثبيت."
        ),
    },
    {
        "id": "06-error-two",
        "start": 58.2,
        "end": 72.2,
        "en": (
            "Error two. The folder where npm puts its programs isn't on your "
            "PATH. Add it, then reopen the terminal. A window that's already "
            "open never sees the change."
        ),
        "ar": (
            "الخطأ الثاني: المجلد الذي يضع فيه npm برامجه ليس على PATH. أضفه، "
            "ثم أعد فتح الطرفية. النافذة المفتوحة لا ترى التغيير."
        ),
    },
    {
        "id": "07-outro",
        "start": 72.2,
        "end": 78.0,
        "en": "Full written steps and a free setup sheet are linked below.",
        "ar": "الخطوات المكتوبة وورقة الإعداد المجانية في الوصف.",
    },
]

VOICES = {
    "en": "en-US-GuyNeural",
    "ar": "ar-EG-SalmaNeural",
}


def duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "json", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(json.loads(out.stdout)["format"]["duration"])


async def synth(text: str, voice: str, rate: int, out: Path) -> float:
    comm = edge_tts.Communicate(text, voice, rate=f"{rate:+d}%")
    await comm.save(str(out))
    return duration(out)


async def fit(line: dict, lang: str) -> dict:
    """Synthesise one scene, raising the rate until it fits its window."""
    voice = VOICES[lang]
    slot = (line["end"] - line["start"]) - LEAD - 0.15
    out = HERE / "segments" / lang / f"{line['id']}.mp3"
    out.parent.mkdir(parents=True, exist_ok=True)

    rate = 0
    dur = await synth(line[lang], voice, rate, out)
    tries = 0
    while dur > slot and rate < MAX_RATE and tries < 4:
        need = int(((dur / slot) - 1) * 100) + 4
        rate = min(MAX_RATE, max(rate + need, rate + 2))
        dur = await synth(line[lang], voice, rate, out)
        tries += 1

    return {
        "id": line["id"], "lang": lang, "start": line["start"],
        "slot": round(slot, 2), "dur": round(dur, 2),
        "rate": rate, "fits": dur <= slot, "path": out,
    }


def build_track(results: list[dict], lang: str) -> Path:
    """Lay the scene clips onto a silent 78 s bed at their start times."""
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
    out = HERE / f"voiceover-{lang}.mp3"
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", filt,
         "-map", "[out]", "-t", str(TOTAL), "-c:a", "libmp3lame", "-b:a", "192k",
         str(out)],
        check=True,
    )
    return out


async def main() -> int:
    problems = 0
    for lang in ("en", "ar"):
        results = []
        for line in SCENES:
            r = await fit(line, lang)
            results.append(r)
            flag = "" if r["fits"] else "  <-- TOO LONG"
            problems += 0 if r["fits"] else 1
            print(
                f"{lang}  {r['id']:<14} slot {r['slot']:>5.2f}s  "
                f"audio {r['dur']:>5.2f}s  rate {r['rate']:+3d}%{flag}"
            )
        track = build_track(results, lang)
        print(f"{lang}  ->  {track.name}  ({duration(track):.2f}s)\n")
    return problems


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
