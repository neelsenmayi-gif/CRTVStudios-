#!/bin/bash
# Planche de contrôle : planche.sh <dossier> t1,t2,...
d=$1; ts=$2
rm -rf $d/apercu; node instagram/reels/render.cjs $d --stills $ts >/dev/null
in=""; f=""; i=0; for x in $(ls $d/apercu/*.png | sort -t t -k2 -g); do in="$in -i $x"; f="$f[$i]scale=270:480[v$i];"; i=$((i+1)); done
st=""; for k in $(seq 0 $((i-1))); do st="$st[v$k]"; done
ffmpeg -v error -y $in -filter_complex "${f}${st}hstack=inputs=$i" $d/apercu/planche.png
