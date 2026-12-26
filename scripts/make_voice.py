# Narration + word timings for a short, fully offline (Kokoro voice, faster-whisper timings).
# Usage: .venv-tts/Scripts/python scripts/make_voice.py <short-dir> [--voice am_fenrir] [--speed 1.2] [--gap 0.12]
# Reads the "## Voice-over" section of <short-dir>/SCRIPT.md (one sentence per line).
# Writes <short-dir>/voice/voice.wav (48 kHz mono 16-bit), words.json [{w,s,e}] and lines.json [{text,s,e}].
import argparse, difflib, json, os, re

import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS = os.path.join(ROOT, ".models")
SR = 48000
SAY = lambda s: s.replace("1980", "nineteen eighty")  # spoken forms the voice would misread

ap = argparse.ArgumentParser()
ap.add_argument("dir")
ap.add_argument("--voice", default="am_fenrir")
ap.add_argument("--speed", type=float, default=1.2)
ap.add_argument("--gap", type=float, default=0.12)
a = ap.parse_args()

md = open(os.path.join(a.dir, "SCRIPT.md"), encoding="utf-8").read()
lines = [l.strip() for l in md.split("## Voice-over", 1)[1].split("\n## ", 1)[0].splitlines() if l.strip()]

# ---- speech: one take per line, silence trimmed, fixed gap between lines
tts = Kokoro(os.path.join(MODELS, "kokoro-v1.0.onnx"), os.path.join(MODELS, "voices-v1.0.bin"))
parts, spans, t = [], [], 0.0
for i, line in enumerate(lines):
    x, sr = tts.create(SAY(line), voice=a.voice, speed=a.speed, trim=False, lang="en-gb" if a.voice[0] == "b" else "en-us")
    x = resample_poly(np.asarray(x, np.float64), SR, sr)
    loud = np.flatnonzero(np.abs(x) > 0.002)
    x = x[max(0, loud[0] - int(0.05 * SR)): loud[-1] + int(0.08 * SR)]
    n = int(0.005 * SR)
    x[:n] *= np.linspace(0, 1, n)
    x[-n:] *= np.linspace(1, 0, n)
    spans.append({"text": line, "s": round(t, 3), "e": round(t + len(x) / SR, 3)})
    parts += [x, np.zeros(int(a.gap * SR))]
    t += len(x) / SR + int(a.gap * SR) / SR
y = np.concatenate(parts[:-1])
y *= 0.89 / np.abs(y).max()
out = os.path.join(a.dir, "voice")
os.makedirs(out, exist_ok=True)
wav = os.path.join(out, "voice.wav")
sf.write(wav, y, SR, subtype="PCM_16")

# ---- word times: recognise each line on its own, map onto the script's words
asr = WhisperModel("small.en", device="cpu", compute_type="int8", download_root=os.path.join(MODELS, "whisper"))
audio = resample_poly(y, 1, 3).astype(np.float32)  # 48 kHz -> 16 kHz
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
words, bad = [], []
for sp in spans:
    clip = audio[int(sp["s"] * 16000): int(sp["e"] * 16000)]
    clip = np.pad(clip, 8000)  # 0.5 s of silence each side, or edge words get dropped
    segs, _ = asr.transcribe(clip, word_timestamps=True, beam_size=5, language="en")
    heard = [w for s in segs for w in s.words]
    want = sp["text"].split()
    H, W = [norm(w.word) for w in heard], [norm(w) for w in want]
    times = [None] * len(want)
    for op, i0, i1, j0, j1 in difflib.SequenceMatcher(None, W, H, autojunk=False).get_opcodes():
        if op == "equal":
            for k in range(i1 - i0):
                times[i0 + k] = [min(max(float(x) - 0.5, 0.0), sp["e"] - sp["s"]) for x in (heard[j0 + k].start, heard[j0 + k].end)]
        else:
            bad.append((" ".join(want[i0:i1]), " ".join(h.word.strip() for h in heard[j0:j1])))
    # unmatched words share the gap between their matched neighbours, by length
    i = 0
    while i < len(want):
        if times[i] is None:
            j = i
            while j < len(want) and times[j] is None: j += 1
            lo = times[i - 1][1] if i else 0.0
            hi = times[j][0] if j < len(want) else sp["e"] - sp["s"]
            L = [len(w) for w in want[i:j]]
            c = lo + np.concatenate([[0], np.cumsum(L)]) / sum(L) * max(hi - lo, 0)
            for k in range(i, j): times[k] = [c[k - i], c[k - i + 1]]
            i = j
        i += 1
    for w, (s, e) in zip(want, times):
        words.append({"w": w, "s": round(float(sp["s"] + s), 3), "e": round(float(sp["s"] + e), 3)})
json.dump(words, open(os.path.join(out, "words.json"), "w", encoding="utf-8"), indent=0)
json.dump(spans, open(os.path.join(out, "lines.json"), "w", encoding="utf-8"), indent=1)

dur = len(y) / SR
mono = all(p["s"] <= q["s"] for p, q in zip(words, words[1:]))
short = [w["w"] for w in words if w["e"] - w["s"] < 0.03]
print(f"{a.voice} speed {a.speed}: {dur:.2f} s, {len(words)} words, {len(words) / dur:.2f} words/s; in order: {mono}; <30 ms: {short}")
print("script vs heard:", bad or "all words matched")
