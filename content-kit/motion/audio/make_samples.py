"""Generate voice samples for the OpenCode Windows video.

Run:  python make_samples.py
Output: sample-*.mp3 in this folder.
"""

import asyncio
from pathlib import Path

import edge_tts

HERE = Path(__file__).parent

EN_LINE = (
    "Four commands, and OpenCode runs on your Windows machine. "
    "Two errors will try to stop you. I'll show both."
)

AR_LINE = (
    "أربعة أوامر فقط، ويعمل OpenCode على جهاز ويندوز الخاص بك. "
    "خطآن سيحاولان إيقافك، وسأريك كليهما."
)

SAMPLES = [
    ("sample-en-guy.mp3", "en-US-GuyNeural", EN_LINE, "+4%"),
    ("sample-en-jenny.mp3", "en-US-JennyNeural", EN_LINE, "+4%"),
    ("sample-ar-salma.mp3", "ar-EG-SalmaNeural", AR_LINE, "+4%"),
    ("sample-ar-shakir.mp3", "ar-EG-ShakirNeural", AR_LINE, "+4%"),
    ("sample-ar-laith.mp3", "ar-SY-LaithNeural", AR_LINE, "+4%"),
]


async def main() -> None:
    for name, voice, text, rate in SAMPLES:
        out = HERE / name
        kwargs = {"rate": rate}
        await edge_tts.Communicate(text, voice, **kwargs).save(str(out))
        print(f"{name:26} {out.stat().st_size // 1024:>4} KB   {voice}")


if __name__ == "__main__":
    asyncio.run(main())
