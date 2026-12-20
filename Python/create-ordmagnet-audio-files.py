import json
import re
import subprocess
import time
from pathlib import Path

from gtts import gTTS


def load_words(root: Path) -> list[str]:
    result = subprocess.run(
        [
            "node",
            "-e",
            "const {sentences} = require('./word-magnets-data.js'); "
            "console.log(JSON.stringify([...new Set(sentences.flatMap(s => s.split(/\\s+/u)))].sort()));",
        ],
        cwd=root,
        check=True,
        capture_output=True,
        encoding="utf-8",
    )
    words = json.loads(result.stdout)
    if not isinstance(words, list) or not words or not all(
        isinstance(word, str) and re.fullmatch("[a-zæøå]+", word) for word in words
    ):
        raise ValueError("Expected lowercase Danish words from the sentence collection")
    return words


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    words = load_words(root)
    output = root / "audio-ordmagnet"
    output.mkdir(exist_ok=True)
    for index, word in enumerate(words, start=1):
        filename = output / f"{word}.mp3"
        if filename.is_file() and filename.stat().st_size > 0:
            print(f"[{index}/{len(words)}] Already exists: {filename}", flush=True)
            continue
        temporary = output / f"{word}.mp3.tmp"
        try:
            gTTS(text=f"{word} , ", lang="da", slow=True, timeout=(10, 30)).save(str(temporary))
            if temporary.stat().st_size == 0:
                raise RuntimeError(f"No audio generated for {word}")
            temporary.replace(filename)
        finally:
            temporary.unlink(missing_ok=True)
        print(f"[{index}/{len(words)}] Saved {filename}", flush=True)
        time.sleep(0.2)
    print(f"Ready: {len(words)} word recordings in {output}", flush=True)


if __name__ == "__main__":
    main()
