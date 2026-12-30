# Re-record a narration in connected groups of sentences, so the melody carries across lines, while every line keeps
# its place on the existing timeline (picture and effects stay in sync).
# Usage: .venv-tts/Scripts/python scripts/smooth_voice.py <short-dir> "1-3,4-6,..." [--speed 1.2] [--shift 0.2] [--ref lines.json]
# New narration (no timeline yet): add --fresh [--pauses "12:.6,14:.45"] to read SCRIPT.md and write voice.wav + lines.json;
# --pauses sets the pause after a line, .25 s otherwise. Then: make_voice.py <short-dir> --align, check_voice.py <short-dir>.
# --natural (with --fresh) keeps the voice's own pauses inside a group and evens the loudness between groups.
# Otherwise writes <short-dir>/voice/smooth.wav + smooth_lines.json.
import argparse, difflib, glob, json, os, re
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro
from scipy.optimize import minimize
from scipy.signal import resample_poly
ap = argparse.ArgumentParser(); ap.add_argument("dir"); ap.add_argument("groups"); ap.add_argument("--speed", type=float, default=1.2); ap.add_argument("--shift", type=float, default=.2); ap.add_argument("--ref", default="lines.json"); ap.add_argument("--voice", default="am_fenrir")
ap.add_argument("--fresh", action="store_true"); ap.add_argument("--pauses", default=""); ap.add_argument("--natural", action="store_true"); a = ap.parse_args(); SR = 48000; D = os.path.join(a.dir, "voice")
def spoken_years(s):
    """1923 -> nineteen twenty-three, 2018 -> twenty eighteen, plus names the voice would misread"""
    ones = "x one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(); tens = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()
    two = lambda n: ones[n] if n < 20 else tens[n // 10] + ("-" + ones[n % 10] if n % 10 else "")
    s = re.sub(r"\b(17|18|19|20)([1-9]\d)\b", lambda m: two(int(m[1])) + " " + two(int(m[2])), s)
    return s.replace("Olav", "Oolav").replace("Heter", "Heeter").replace("Chassenée", "Shassenay").replace("CIA", "C.I.A.")


SAY = lambda s: spoken_years(s).replace("1957", "nineteen fifty-seven").replace("1880", "eighteen eighty").replace("Detlie", "Detly").replace("1942", "nineteen forty-two").replace("1859", "eighteen fifty-nine").replace("1876", "eighteen seventy-six").replace("Crijnssen", "Krynesen").replace("Cutlar", "Cutler").replace("20th of March", "twentieth of March").replace("1980", "nineteen eighty").replace("1904", "nineteen oh four").replace("1967", "nineteen sixty-seven").replace("1955", "nineteen fifty-five").replace("St. Louis", "Saint Louis").replace("1992", "nineteen ninety-two").replace("2003", "two thousand and three").replace("1932", "nineteen thirty-two").replace("1942", "nineteen forty-two").replace("exciting, a fence", "exciting... A fence")
if a.fresh:
    assert not os.path.exists(os.path.join(D, "voice.wav")), "voice.wav exists: move it to takes/ first"
    os.makedirs(D, exist_ok=True); L = [{"text": t.strip()} for t in open(os.path.join(a.dir, "SCRIPT.md"), encoding="utf-8").read().split("## Voice-over", 1)[1].split("\n## ", 1)[0].splitlines() if t.strip()]
else: L = json.load(open(os.path.join(D, a.ref), encoding="utf-8"))
tts = Kokoro(".models/kokoro-v1.0.onnx", ".models/voices-v1.0.bin")
asr = WhisperModel(os.path.dirname(glob.glob(".models/whisper/**/model.bin", recursive=True)[0]), device="cpu", compute_type="int8")
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())


def firm(text):
    """phonemes for a group; an opening "The" gets light stress, or the voice swallows it"""
    ph = tts.tokenizer.phonemize(text, "en-us").replace("ðɛɹwˌʌz", "ðɛɹ wˌʌz").replace("wˈɑːdʒtɛk", "vˈɔɪtɛk").replace("ɪŋkˈaɪ", "ˈɪŋki").replace("tˈɔːkiːtnə", "tælkˈiːtnə")  # or "There was" blurs into "there is"
    return "ðˈʌ " + ph.split(" ", 1)[1] if text.startswith("The ") else ph


def split(x, lines):
    """cut a group take into its lines at the longest silence near each sentence boundary"""
    segs, _ = asr.transcribe(np.pad(resample_poly(x, 1, 3), 8000).astype(np.float32), word_timestamps=True, language="en", beam_size=5)
    H = [w for s in segs for w in s.words]; W = [w for l in lines for w in SAY(l["text"]).split()]
    hit = {}
    for op, i0, i1, j0, j1 in difflib.SequenceMatcher(None, [norm(w) for w in W], [norm(w.word) for w in H], False).get_opcodes():
        if op == "equal": hit.update({i0 + k: (H[j0 + k].start - .5, H[j0 + k].end - .5) for k in range(i1 - i0)})
    h = SR // 200; r = np.sqrt(np.convolve(x ** 2, np.ones(h) / h, "same"))[::h]; q = r < .004 * 1.5
    on = np.flatnonzero(np.abs(x) > .002); first, last = on[0] // h + 40, on[-1] // h - 20  # only pauses inside the speech
    cuts, n = [], 0
    for l in lines[:-1]:
        n += len(SAY(l["text"]).split()); b = hit.get(n, hit.get(n + 1, (0, 0)))[0]; e = hit.get(n - 1, (b, b))[1]
        lo, hi = int((min(b, e) - .35) * 200), int((max(b, e) + .35) * 200); best = (0, 0, 0); i = max(lo, first, cuts[-1][1] // h + 40 if cuts else 0)
        while i < min(hi, last):
            j = i
            while j < len(q) and q[j]: j += 1
            if j - i > best[0]: best = (j - i, i, j)
            i = max(j, i + 1)
        cuts.append((best[1] * h, best[2] * h))
    s = [on[0]] + [c[1] for c in cuts]; e = [c[0] for c in cuts] + [on[-1]]
    return [x[max(0, i - int(.03 * SR)):j + int(.05 * SR)].copy() for i, j in zip(s, e)], [(c[1] - c[0]) / SR for c in cuts]


P = []; own = {}


def take(i, j):
    """lines i..j in one breath; where two lines run together with no clean pause, record them as two takes instead"""
    ls = L[i - 1:j]
    x = resample_poly(np.asarray(tts.create(firm(" ".join(SAY(l["text"]) for l in ls)), voice=a.voice, speed=a.speed, trim=False, lang="en-us", is_phonemes=True)[0], np.float64), SR, 24000)
    if a.natural: x *= .08 / np.sqrt(np.mean(x[np.abs(x) > .01] ** 2))
    p, natural = split(x, ls)
    if natural and min(natural) <= .08:
        k = i + int(np.argmin(natural)); print(f"{i}-{j}: no clean pause after line {k}, recorded as two takes"); take(i, k); take(k + 1, j); return
    P.extend(p); own.update({i + k: max(v, .2) for k, v in enumerate(natural)}); print(f"{i}-{j}", "natural pauses", [round(v, 2) for v in natural])


for g in a.groups.split(","): take(*(int(v) for v in (g.split("-") * 2)[:2]))
d = np.array([len(p) / SR - .08 for p in P]); n = len(L); gap = lambda s: s[1:] - s[:-1] - d[:-1]; assert n == len(P), "groups must cover every line"
if a.fresh:
    beat = {int(k): float(v) for k, v in (q.split(":") for q in a.pauses.split(",") if q)}
    X = old = np.concatenate([[0], np.cumsum(d[:-1] + [beat.get(k, own.get(k, .25) if a.natural else .25) for k in range(1, n)])])
else:
    # even pauses (PAUSE s) against staying near the old line starts (at most SHIFT s away)
    PAUSE, SHIFT = .2, a.shift; old = np.array([l["s"] for l in L])
    r = minimize(lambda s: ((gap(s) - PAUSE) ** 2).sum() + .15 * ((s - old) ** 2).sum(), old, method="SLSQP", bounds=[(0, 0)] + [(o - SHIFT, o + SHIFT) for o in old[1:]], constraints={"type": "ineq", "fun": lambda s: gap(s) - .1}, options={"maxiter": 500}); assert r.success, r.message
    X = r.x
out = np.zeros(int((X[-1] + d[-1] + .3) * SR)); spans = []
for i, (l, p, s) in enumerate(zip(L, P, X)):
    k = int(.012 * SR); p[:k] *= np.linspace(0, 1, k); p[-k:] *= np.linspace(1, 0, k); q = int(s * SR); out[q:q + len(p)] += p
    spans.append({"text": l["text"], "s": round(float(s), 3), "e": round(float(s + d[i] + .06), 3)}); print(f"{s:6.2f} shift {s - old[i]:+.2f} pause after {gap(X)[i] if i < n - 1 else 0:.2f} length {d[i]:.2f} {l['text'][:44]}")
out *= .89 / np.abs(out).max(); sf.write(os.path.join(D, "voice.wav" if a.fresh else "smooth.wav"), out, SR, subtype="PCM_16")
json.dump(spans, open(os.path.join(D, "lines.json" if a.fresh else "smooth_lines.json"), "w", encoding="utf-8"), indent=1); print(f"{len(out) / SR:.2f} s")
