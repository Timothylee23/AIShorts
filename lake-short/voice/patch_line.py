# Replaces "The lake does not." with a clearer take (Kokoro am_fenrir, speed 1.1, phonemes "ðˌʌ lˈeɪk dˈʌz nˈɑːt.").
# Run after make_voice.py; always starts from takes/*_original, total length unchanged.
import json, os, numpy as np, soundfile as sf
os.chdir(os.path.dirname(os.path.abspath(__file__)))
v, SR = sf.read("takes/voice_original.wav"); x, _ = sf.read("takes/the_lake_does_not.wav")
A, B = int(26.08 * SR), int(27.20 * SR); old = v[int(26.159 * SR):int(27.1 * SR)]
r = lambda z: np.sqrt(np.mean(z[np.abs(z) > .02] ** 2)); x = x * min(r(old) / r(x), .89 / np.abs(x).max())
at = int(26.12 * SR); assert at + len(x) <= B, (at + len(x)) / SR
v[A:B] = 0; v[at:at + len(x)] = x; sf.write("voice.wav", v, SR, subtype="PCM_16")
t0 = at / SR; W = json.load(open("takes/words_original.json", encoding="utf-8")); i = next(i for i, w in enumerate(W) if w["w"] == "The" and w["s"] > 26)
for w, (s, e) in zip(W[i:i + 4], [(.0, .14), (.14, .31), (.36, .60), (.60, .97)]): w["s"], w["e"] = round(t0 + s, 3), round(t0 + e, 3)
json.dump(W, open("words.json", "w", encoding="utf-8"), indent=0)
L = json.load(open("lines.json", encoding="utf-8")); q = next(l for l in L if l["text"] == "The lake does not."); q["s"], q["e"] = round(t0, 3), round(t0 + len(x) / SR, 3); json.dump(L, open("lines.json", "w", encoding="utf-8"), indent=1)
print("patched", q, "edges", np.abs(v[A - 2]), np.abs(v[B + 1]))
