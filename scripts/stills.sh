#!/bin/bash
# usage: scripts/stills.sh <Composition> <name> <round> <frames,...> [<frames,...>]  : one bundle, 3 frames at a time, one contact sheet per list
export COMP=$1 CONC=4 REMOTION_TMP="C:/Users/there/AIShorts/.remotion-tmp"
n=$2; r=$3; shift 3; mkdir -p out/$n/$r; all=$(IFS=,; echo "$*")
node scripts/bridge-stills.mjs out/$n/$r/f_ $all 0.5 2>&1 | grep -vE "^still|DevTools" | sort | uniq -c | head -8
.venv/Scripts/python - $n/$r "$@" <<'P'
import sys
from PIL import Image,ImageDraw
r=sys.argv[1]
for n,fr in enumerate(sys.argv[2:],1):
    fs=fr.split(',');c=min(6,len(fs));rows=-(-len(fs)//c);w,h=315,560
    S=Image.new('RGB',(c*w,rows*h));d=ImageDraw.Draw(S)
    for i,f in enumerate(fs):
        x,y=i%c*w,i//c*h;S.paste(Image.open(f'out/{r}/f_{f}.jpg').resize((w,h)),(x,y));d.rectangle((x,y,x+34,y+13),fill='black');d.text((x+3,y+1),f,fill='yellow')
    S.save(f'out/{r}/sheet{n}.jpg',quality=88)
P
rm -rf .remotion-tmp/remotion-webpack-bundle-*
