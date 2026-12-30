# Voice + ducked score + effects -> mix.wav (48 kHz stereo, -14.5 LUFS, true peak <= -1 dB), stems and cues.md.
import hashlib, json, pickle, os, sys, time
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from scipy import ndimage, signal
from dsp import SR, ns, st, dbg, read_wav, write_wav, integrated, true_peak, fades, bp

HERE = os.path.dirname(os.path.abspath(__file__)); VO = os.path.join(os.path.dirname(HERE), "voice")
N = ns(__import__('config').TOTAL / 30); TARGET = -14.5
MUSIC_DB = -3.0  # overall music trim (user asked for one step quieter, 2026-12-25)


def cached(name, deps, fn):
    """re-render a stem only when its code changed"""
    h = hashlib.md5(b"".join(open(os.path.join(HERE, p), "rb").read() for p in deps + ["dsp.py", "instruments.py", "sfx_gen.py"])).hexdigest()[:10]
    p = os.path.join(HERE, "_cache", f"{name}_{h}.pkl")
    if os.path.exists(p): return pickle.load(open(p, "rb"))
    x = fn(); os.makedirs(os.path.dirname(p), exist_ok=True); pickle.dump(x, open(p, "wb")); return x


def job(k, v_ref):
    if k == "music":
        import music; return cached("music", ["music.py", "compose.py", "kit_music.py", "config.py"], lambda: music.render())
    import sfx; return cached("sfx", ["sfx.py", "cuekit.py", "kit_sfx.py", "sfx_lib.py", "config.py"], lambda: sfx.render(v_ref))


def limiter(x, ceil=-1.3, look=.004):
    up = np.abs(signal.resample_poly(x, 4, 1, axis=-1)).max(0)[:4 * N].reshape(N, 4).max(1)
    g = np.minimum(1, dbg(ceil) / np.maximum(up, 1e-9)); w = 2 * ns(look) + 1
    g = ndimage.uniform_filter1d(ndimage.minimum_filter1d(g, w), w); return x * g, -20 * np.log10(g.min())


def main():
    t0 = time.time(); x, sr = read_wav(os.path.join(VO, "voice.wav")); assert sr == SR
    v = np.zeros(N); m = x.mean(0); v[:min(N, len(m))] = m[:N]; v = st(v); v_ref = integrated(v)
    words = json.load(open(os.path.join(VO, "words.json"), encoding="utf-8")); words = [w for w in words if w["e"] - w["s"] > .02]  # skip zero-length timings
    with ProcessPoolExecutor(2) as ex: a, b = ex.submit(job, "music", v_ref), ex.submit(job, "sfx", v_ref); mu, (fx, log) = a.result(), b.result()
    import music
    # 3 dB dip under speech, then each section set relative to the voice
    key = np.zeros(N)
    for w in words: key[max(0, ns(w["s"] - .08)):ns(w["e"] + .12)] = 1
    mu = mu * dbg(-3 * ndimage.uniform_filter1d(key, ns(.16)))[None]
    c = np.zeros(N)
    for name, s, e, lv in music.SECTIONS:
        L = integrated(np.pad(mu[:, ns(s):ns(e)], ((0, 0), (0, ns(.1))))); c[ns(s):ns(e)] = np.clip(v_ref + lv - L, -30, 24) if np.isfinite(L) else 0
    mu = mu * dbg(ndimage.uniform_filter1d(c, ns(.12)))[None]
    # wherever a word would be masked, dip music and effects just enough to leave it CLEAR dB on top (at most MAXDIP)
    CLEAR, MAXDIP = 8.0, 11.0; V = bp(v.mean(0), 300, 4000); rms = lambda z, w: 10 * np.log10(np.mean(z[ns(w["s"]):ns(w["e"])] ** 2) + 1e-12); dip = np.zeros(N)
    for _ in range(3):
        O = bp(((mu + fx) * dbg(dip)).mean(0), 300, 4000)
        for w in words:
            i, j = max(0, ns(w["s"] - .05)), ns(w["e"] + .05); d = CLEAR - (rms(V, w) - rms(O, w))
            if d > 0: dip[i:j] = np.minimum(dip[i:j], max(-MAXDIP, dip[(i + j) // 2] - d))
    dip = ndimage.uniform_filter1d(ndimage.minimum_filter1d(dip, ns(.08)), ns(.08)); mu, fx = mu * dbg(dip + MUSIC_DB), fx * dbg(dip)
    bed = v + mu + fx; g = TARGET - integrated(bed)
    for _ in range(4): y, gr = limiter(bed * dbg(g)); g += TARGET - integrated(y)
    y = fades(y, 0, .05); G = dbg(g)
    write_wav(os.path.join(HERE, "mix.wav"), y)
    for n, z in (("voice", v), ("music", mu), ("sfx", fx)): write_wav(os.path.join(HERE, f"stem_{n}.wav"), z * G)
    # speech clarity: voice vs everything else in the 300-4000 Hz band, per spoken word
    V, O = bp(v.mean(0), 300, 4000), bp((mu + fx).mean(0), 300, 4000); rms = lambda z, w: 10 * np.log10(np.mean(z[ns(w["s"]):ns(w["e"])] ** 2) + 1e-12)
    snr = np.array([rms(V, w) - rms(O, w) for w in words]); low = [(w["w"], round(w["s"], 1), round(float(q), 1)) for w, q in zip(words, snr) if q < 5]
    print(f"mix {integrated(y):.1f} LUFS, true peak {true_peak(y):.1f} dB, limiter max {gr:.1f} dB, length {y.shape[1] / SR:.3f} s, {time.time() - t0:.0f} s")
    print(f"voice {integrated(v):.1f}  music {integrated(mu):.1f}  sfx {integrated(fx):.1f} LUFS (before master gain); voice over bed per word: median {np.median(snr):.1f} dB, lowest 10% {np.percentile(snr, 10):.1f} dB"); print("words under 5 dB:", low)
    with open(os.path.join(HERE, "cues.md"), "w", encoding="utf-8") as f:
        f.write("# Sound cues\nAll sound is synthesized (sfx.py, music.py).\n\n| Time | Frame | Sound | Level (LU vs voice) |\n|---|---|---|---|\n"); [f.write(f"| {t:.2f} | {round(t * 30)} | {n} | {lv}{' (bed)' if k == 'bed' else ''} |\n") for t, n, lv, k in sorted(log, key=lambda q: q[0])]


if __name__ == "__main__": main()
