#!/bin/bash
# Rendu + mixage de la version 3D des 10 reels (depuis la racine du dépôt).
# Sorties : instagram/livraison/serie2-3d/ et instagram/livraison/serie2-3d/sans-musique/
set -e
for d in ${@:-$(cut -d' ' -f1 instagram/serie2/_commun/durees.txt)}; do
  dur=$(grep "^$d " instagram/serie2/_commun/durees.txt | cut -d' ' -f2)
  m=$(python3 -c "import sys;sys.path.insert(0,'instagram/serie2/_commun');from specs import REELS;print(REELS['$d']['music'])")
  g=-10; [ "$m" = "electro-hiphop" ] && g=-12.5
  node instagram/reels/render.cjs instagram/serie2/$d --duration $dur | tail -1
  python3 instagram/reels/_base/mix.py instagram/serie2/$d CRTV-s2-$d-3D --music instagram/reels/_base/musique/$m.mp3 --music-gain $g --out-sub serie2-3d | tail -1
  python3 instagram/reels/_base/mix.py instagram/serie2/$d CRTV-s2-$d-3D --out-sub serie2-3d/sans-musique | tail -1
done
echo FINI
