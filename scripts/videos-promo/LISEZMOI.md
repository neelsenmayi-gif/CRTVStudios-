# Vidéos promo CRTV Studios (9:16)

Générateur des 10 vidéos promo : animations en HTML/CSS rendues image par image (Playwright → ffmpeg), musique et bruitages synthétisés en Python (numpy/scipy), sans aucun son ni visuel sous droits.

- `specs.js` : textes et scènes des vidéos (modifier ici).
- `engine.css` / `engine.js` : charte (fond nuit, bleu, dégradé fuchsia → abricot, logo avec reflet) et moteur d'animation.
- `node stills.js <id> 1.5,4,8` : planche de contrôle à des instants donnés.
- `node render.js <id> …` : rendu des segments (dans `tmp/`), `node overlays.js` : calques des vidéos clients.
- `./assemble.sh motion` puis `./assemble.sh real` : musique + mixage −14 LUFS + export final dans `out/`.

Les chemins des vidéos clients d'origine dans `assemble.sh` pointent vers les fichiers envoyés dans la conversation : à adapter.
