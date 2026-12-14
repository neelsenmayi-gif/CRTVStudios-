"""Ajoute la couche 3D (ville + personnages low poly qui parlent) à un reel de la série 2.
Usage (racine du dépôt) : python3 instagram/serie2/_commun/add3d.py <dossier> [...]
Crée motion/amp.js (enveloppe de la voix à 30 i/s, plans, appel final) et insère scene3d.js dans motion/reel.html."""
import json, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from specs import REELS
import layout3d
CHAR = {"01-gta6-nuits": "host", "02-twitch-live-4h": "host", "03-youtubeurs": "host", "08-createurs-andry": "host", "10-miniatures": "host",
        "04-restaurants": "creatrice", "05-instituts-luna": "creatrice", "06-coachs": "creatrice", "07-artisans": "creatrice", "09-methode": "creatrice"}
FROM = {"01-gta6-nuits": 6.75}  # le sticker Lucia & Jason occupe le bas de l'écran avant
SERIE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for d in sys.argv[1:]:
    R = REELS[d]; base = os.path.join(SERIE, d)
    raw = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", os.path.join(base, "voix.mp3"), "-ac", "1", "-ar", "12000", "-f", "s16le", "-"], capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(float) / 32768
    n = int(R["dur"] * 30) + 1; amp = []
    for i in range(n):
        seg = x[i * 400:(i + 1) * 400]
        amp.append(float(np.sqrt((seg ** 2).mean())) if len(seg) else 0.0)
    m = max(amp) or 1; amp = [round(min(1, a / m * 1.3), 3) for a in amp]
    charon = layout3d.apply(d, R)
    cuts = [round(s["end"], 2) for s in R["scenes"][:-1]]
    js = f"window.AMP={json.dumps(amp)};window.CUTS={json.dumps(cuts)};window.CTA={R['cta']['in']};window.CHAR=\"{CHAR[d]}\";window.CHAR_FROM={FROM.get(d, 0)};window.CHARON={json.dumps(charon)};\n"
    open(os.path.join(base, "motion", "amp.js"), "w").write(js)
    h = os.path.join(base, "motion", "reel.html"); s = open(h).read()
    tag = '<script src="amp.js"></script><script type="module" src="../../../reels/_base/scene3d.js"></script>'
    if "scene3d.js" not in s: s = s.replace("</body>", tag + "\n</body>")
    open(h, "w").write(s); print("3D ok", d, len(amp), "valeurs, plans", cuts)
