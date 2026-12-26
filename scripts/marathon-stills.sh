#!/bin/bash
# usage: scripts/marathon-stills.sh <round> <frames,...> [<frames,...>]  : one bundle, 3 frames at a time, one contact sheet per list
export COMP=MarathonShort CONC=4 REMOTION_TMP="C:/Users/there/AIShorts/.remotion-tmp"
r=$1; shift; mkdir -p out/marathon/$r; all=$(IFS=,; echo "$*")
node scripts/bridge-stills.mjs out/marathon/$r/f_ $all 0.5 2>&1 | grep -vE "^still|DevTools" | sort | uniq -c | head -8
.venv/Scripts/python - $r "$@" <<'P'
import sys
from PIL import Image,ImageDraw
r=sys.argv[1]
for n,fr in enumerate(sys.argv[2:],1):
    fs=fr.split(',');c=min(6,len(fs));rows=-(-len(fs)//c);w,h=315,560
    S=Image.new('RGB',(c*w,rows*h));d=ImageDraw.Draw(S)
    for i,f in enumerate(fs):
        x,y=i%c*w,i//c*h;S.paste(Image.open(f'out/marathon/{r}/f_{f}.jpg').resize((w,h)),(x,y));d.rectangle((x,y,x+34,y+13),fill='black');d.text((x+3,y+1),f,fill='yellow')
    S.save(f'out/marathon/{r}/sheet{n}.jpg',quality=88)
P
rm -rf .remotion-tmp/remotion-webpack-bundle-*
