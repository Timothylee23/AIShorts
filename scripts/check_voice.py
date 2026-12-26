# Line-by-line check of a narration: what two recognisers hear, plus weak or rushed words.
# Usage: .venv-tts/Scripts/python scripts/check_voice.py <short-dir>
import difflib, glob, json, os, re, sys
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
d = os.path.join(sys.argv[1], "voice"); v, SR = sf.read(os.path.join(d, "voice.wav"))
L = json.load(open(os.path.join(d, "lines.json"), encoding="utf-8")); W = json.load(open(os.path.join(d, "words.json"), encoding="utf-8"))
sm = os.path.dirname(glob.glob(".models/whisper/**/model.bin", recursive=True)[0])
n = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower().replace("-", " ")).split()
for name, m in (("small", WhisperModel(sm, device="cpu", compute_type="int8")), ("base", WhisperModel("base.en", device="cpu", compute_type="int8"))):
    for l in L:
        x = resample_poly(np.pad(v[int(l["s"] * SR):int(l["e"] * SR)], SR // 2), 1, 3).astype(np.float32)
        h = " ".join(s.text for s in m.transcribe(x, language="en", beam_size=5)[0]); a, b = n(l["text"]), n(h)
        o = [(a[i:j], b[k:q]) for t, i, j, k, q in difflib.SequenceMatcher(None, a, b, False).get_opcodes() if t != "equal"]
        if o: print(name, l["s"], o)
print("first word of each line: level vs the line, length")
for l in L:
    w = next(w for w in W if w["s"] >= l["s"] - .01); r = lambda a, b: 20 * np.log10(np.sqrt(np.mean(v[int(a * SR):int(b * SR)] ** 2)) + 1e-9)
    on = l["s"] + .05; print(f"  {l['s']:6.2f} {w['w']:10} {r(on, on + .15) - r(l['s'], l['e']):6.1f} dB  {l['e'] - l['s']:.2f} s, {len(l['text'].split()) / (l['e'] - l['s']):.1f} words/s")
