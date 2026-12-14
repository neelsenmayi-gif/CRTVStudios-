#!/bin/bash
# Mixage voix + effets + musique de chaque reel de la série 2 (depuis la racine du dépôt).
# Sorties : instagram/livraison/serie2/ et instagram/livraison/serie2/sans-musique/
set -e
for d in $(cut -d' ' -f1 instagram/serie2/_commun/durees.txt); do
  m=$(python3 -c "import sys;sys.path.insert(0,'instagram/serie2/_commun');from specs import REELS;print(REELS['$d']['music'])")
  g=-10; [ "$m" = "electro-hiphop" ] && g=-12.5
  python3 instagram/reels/_base/mix.py instagram/serie2/$d CRTV-s2-$d --music instagram/reels/_base/musique/$m.mp3 --music-gain $g --out-sub serie2
  python3 instagram/reels/_base/mix.py instagram/serie2/$d CRTV-s2-$d --out-sub serie2/sans-musique
done
