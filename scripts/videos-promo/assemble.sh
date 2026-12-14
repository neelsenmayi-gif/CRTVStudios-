#!/bin/bash
set -e
D=$(cd "$(dirname "$0")"; pwd); PY=$D/../rbenv/bin/python; U=/root/.claude/uploads/e01dd455-2da9-56ac-bd16-284d99874f80
ENC="-c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -profile:v high -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart"
AN="loudnorm=I=-14:TP=-1.5:LRA=11"
motion(){ id=$1; prog=$2; seed=$3; name=$4
  $PY $D/synth.py motion $D/tmp/$id.json $prog $seed $D/tmp/$id.wav
  ffmpeg -v error -y -i $D/tmp/$id.mp4 -i $D/tmp/$id.wav -map 0:v -map 1:a -af $AN $ENC -shortest "$D/out/$name.mp4"; echo "$name ok"; }
real(){ id=$1; src=$2; crop=$3; prog=$4; seed=$5; name=$6
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src"); cd_=$(python3 -c "import math;print(math.floor($dur*30-1)/30)")
  ti=$(python3 -c "import json;print(json.load(open('$D/tmp/$id-intro.json'))['total'])"); to=$(python3 -c "import json;print(json.load(open('$D/tmp/$id-outro.json'))['total'])")
  $PY $D/synth.py real "$src" $cd_ $ti $to $prog $seed $D/tmp/$id.wav
  ffmpeg -v error -y -i $D/tmp/$id-intro.mp4 -i "$src" -framerate 30 -loop 1 -i $D/tmp/$id-badge.png -framerate 30 -loop 1 -i $D/tmp/$id-lower.png -i $D/tmp/$id-outro.mp4 -i $D/tmp/$id.wav -filter_complex "\
[1:v]trim=0:$cd_,setpts=PTS-STARTPTS,fps=30,${crop}scale=1080:1920:flags=lanczos,setsar=1,format=yuv420p[c];\
[2:v]format=rgba,trim=0:$cd_,setpts=PTS-STARTPTS,fade=in:st=0:d=0.4:alpha=1[b];\
[3:v]format=rgba,trim=0:$cd_,setpts=PTS-STARTPTS,fade=in:st=0.3:d=0.5:alpha=1,fade=out:st=4.5:d=0.6:alpha=1[l];\
[c][b]overlay=0:0[cb];[cb][l]overlay=0:0,format=yuv420p[cv];[0:v]setsar=1[iv];[4:v]setsar=1[ov];\
[iv][cv][ov]concat=n=3:v=1:a=0[v]" -map "[v]" -map 5:a -af $AN $ENC -shortest "$D/out/$name.mp4"; echo "$name ok"; }
case "$1" in
 motion) motion 01-presentation am 1 "01 - Presentation CRTV Studios"; motion 02-jeunes-createurs dm 2 "02 - Offres jeunes createurs"; motion 03-clipping am 3 "03 - Packs de clipping"; motion 04-gta6 fm 4 "04 - Streamers GTA 6"; motion 05-methode dm 5 "05 - Notre methode"; motion 06-sur-mesure am 6 "06 - Projets sur mesure"; motion 07-pourquoi-crtv fm 7 "07 - Pourquoi CRTV Studios";;
 real) real 08-le-144 $U/5cc0c348-Le_144_CRTV_Studios.mov "" am 8 "08 - Realisation Le 144"; real 09-andrysogood $U/1aeb1d8f-AndrySoGood_CRTV_Studios.MP4 "crop=702:1248:9:20," fm 9 "09 - Realisation AndrySoGood"; real 10-luna-aesthetic $U/e25ca9de-Luna_Aesthetic_CRTV_STUDIOS.mov "" dm 10 "10 - Realisation Luna Aesthetic";;
esac
