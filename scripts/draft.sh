#!/bin/bash
# usage: scripts/draft.sh <Composition> <name> <audio.wav> [label] [scale] [crf]  : render, add sound, run the frame-by-frame check
export PATH="$PATH:$(dirname "$(find ~/AppData/Local/Microsoft/WinGet/Packages -name ffmpeg.exe | head -1)")"
set -o pipefail; C=$1; N=$2; A=$3; L=${4:-draft_v1}; O=out/$N/$L; mkdir -p $O/qa .remotion-tmp/$N-$L; export TEMP="$(pwd -W)/.remotion-tmp/$N-$L"; export TMP="$TEMP"
npx remotion render ${ENTRY:-src/index.ts} $C $O/silent.mp4 --codec h264 --crf ${6:-20} --scale ${5:-0.5} --concurrency ${CONC:-4} --log=error 2>&1 | tail -2 || exit 1
ffmpeg -v error -y -i $O/silent.mp4 -i "$A" -map 0:v:0 -map 1:a:0 -c:v copy -af apad -shortest -c:a aac -b:a 256k -movflags +faststart out/$N/${N}_$L.mp4 || exit 1
.venv/Scripts/python - src/videos/$N/story.ts $O/shots.json <<'P'
import re,sys,json
s=open(sys.argv[1],encoding="utf-8").read(); t=int(re.search(r"TOTAL = (\d+)",s)[1]); L=re.search(r"LEAD = (\d+)",s); L=int(L[1]) if L else 0
json.dump({"shots":[{"id":i+1,"a":int(a)+L*(i>0),"b":L+(t if b=="TOTAL" else int(b))} for i,(a,b) in enumerate(re.findall(r"\{ (?:id: \d+, )?a: (\d+), b: (\w+)",s))]},open(sys.argv[2],"w"))
P
.venv/Scripts/python claude-animated-shorts-main/templates/scripts/short_qa.py out/$N/${N}_$L.mp4 $O/qa $O/shots.json 2>&1 | head -7
rm -rf .remotion-tmp/$N-$L; ls -la out/$N/*.mp4
