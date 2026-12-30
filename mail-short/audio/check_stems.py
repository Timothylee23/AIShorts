# level per section, clicks, dead air, balance, plus a spectrogram-style overview picture
import sys, numpy as np
from dsp import read_wav, integrated, ns, SR
import music
M,F,V,X=[read_wav(f)[0] for f in ("stem_music.wav","stem_sfx.wav","stem_voice.wav","mix.wav")]
print("section   voice  music    sfx    mix")
for n,s,e,l in music.SECTIONS:
    print(f"{n:8}"+" ".join(f"{integrated(np.pad(z[:,ns(s):ns(e)],((0,0),(0,ns(.3))))):6.1f}" for z in (V,M,F,X)))
w=ns(.05); r=np.array([20*np.log10(np.sqrt(np.mean(X[:,i:i+w]**2))+1e-9) for i in range(0,X.shape[1]-w,w)])
q=np.where(r<-55)[0]*.05; print("near-silent 50 ms blocks:",len(q),q[:12].round(2)); print("L/R rms dB",(20*np.log10(np.sqrt((X**2).mean(1)))).round(1),"finite",np.isfinite(X).all(),"max sample jump",np.abs(np.diff(X)).max().round(2),"at",round(np.abs(np.diff(X)).max(0).argmax()/SR,2))
