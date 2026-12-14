# Série 2 — 10 reels CRTV Studios (14/12/2026)

Montés avec le pipeline de la branche `claude/laughing-cannon-90em5n` (`instagram/reels/_base/`, `render.cjs`, `mix.py`).
Ce dossier suppose que `instagram/reels/_base/` (et `reels/03-commerces/` pour rien d'autre) est présent : fusionner avec cette branche avant de refaire un rendu.

| Reel | Cible | Mot-clé | Musique | Extrait client |
|---|---|---|---|---|
| 01 Streamers GTA 6 : clips à 3 h du matin | streamers GTA (clipping) | CLIP | synthwave | — (sticker Lucia et Jason) |
| 02 Streamers Twitch : live de 4 h | streamers | CLIP | electro-hiphop | — |
| 03 YouTubeurs : plus de temps à monter qu'à tourner | YouTubeurs | CLIP | electro-hiphop | — |
| 04 Restaurants, fast-foods | commerces | DEVIS | chill-house | — |
| 05 Instituts de beauté | commerces | DEVIS | chill-house | Luna Aesthetic 0,9 s sans son |
| 06 Coachs, formateurs | pros | DEVIS | electro-hiphop | — |
| 07 Artisans | commerces | DEVIS | chill-house | — |
| 08 Créateurs : publier tous les jours | créateurs | CLIP | electro-hiphop | AndrySoGood 0,9 s sans son |
| 09 Une vidéo pro en 4 étapes | tous | DEVIS | electro-hiphop | — |
| 10 Créateurs : miniatures, covers, logo | créateurs YouTube | CLIP | electro-hiphop | — |

- Livraison : `instagram/livraison/serie2/` (avec musique) et `sans-musique/` (pour un son tendance ajouté dans l'app).
- Chaque dossier : `script.txt`, `voix-brute.mp3` (Hugo, eleven_v4, flow ElevenLabs f7nCfOTWSrNF2XjGytbo), `voix.mp3` (nettoyée), `sfx.json`, `motion/reel.html`.
- Refaire : `python3 instagram/serie2/_commun/gen.py`, puis `node instagram/reels/render.cjs instagram/serie2/<dossier> --duration <durée de _commun/durees.txt>`, puis `instagram/serie2/_commun/mixer.sh`.
- Planche de contrôle : `instagram/serie2/_commun/planche.sh instagram/serie2/<dossier> 0,3,6,9`.

## Contrôle et corrections (session Instagram, 14/12/2026)
Contrôle des 10 reels : durées 16,2-18,1 s, -14,4 à -14,9 LUFS, accroche lisible dès l'image 1, aucun prix ni @, GTA seulement dans le 01, extraits clients < 1 s sans son (05 Luna, 08 Andry), fin « Écrivez CLIP/DEVIS en DM ». Trois corrections :
- 02 : « tout le monde les partage » (promesse) → « ça se partage » (nouvelle voix Hugo, 145 crédits, minutage refait).
- 03 : écran presque vide juste après l'accroche (3,2-4,3 s) → titre « Le montage, » + barre de rushs qui se remplit sous les mots.
- 09 : le gros logo couvrait le chiffre « 3 » pendant ~1,5 s → le « 3 » et sa phrase passent sous le logo.
