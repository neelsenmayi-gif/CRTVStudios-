---
name: sons-openverse
description: Chercher et télécharger des sons libres (whoosh, impacts, foley, ambiances…) avec l'API Openverse, sans clé, pour les reels de CRTV Studios, et noter le crédit de chaque son dans CREDITS.md. À utiliser quand Neelsen demande de « trouver des sons », « des effets sonores réels », « un whoosh », « des bruitages libres », ou qu'un reel a besoin d'un son absent de la bibliothèque.
---

# Sons Openverse

API : `https://api.openverse.org/v1/audio/` (documentation : https://api.openverse.org/v1/), sans clé.
Script : `.claude/skills/sons-openverse/scripts/openverse.py` (bibliothèque Python standard, rien à installer).

## Règles

- **CRTV Studios est une entreprise : toujours `--commercial`** (filtre `license_type=commercial` à la recherche,
  et refus au téléchargement de toute licence NC ou ND). Licences gardées : CC0, PDM, CC BY, CC BY-SA.
- **Crédits** : chaque son téléchargé reçoit sa ligne dans `CREDITS.md`, à côté du fichier. Un son **CC BY** (ou
  BY-SA) **doit être crédité** là où la vidéo est publiée (légende Instagram, description). Préférer CC0 quand
  le choix existe : rien à créditer.
- **Limites de l'API sans clé : 20 appels par minute, 200 par jour.** Le script les compte
  (`~/.cache/sons-openverse/quota.json`) et attend ou refuse de lui-même. Chercher peu et bien : un mot précis,
  `--length shortest,short` pour un effet bref, `--n 10` au plus.
- Bibliothèque : `instagram/reels/_base/sfx/openverse/` (séparée de `sfx/ok/`, les sons ElevenLabs).
- Je ne peux pas écouter : après un téléchargement, décrire le son avec Earshot
  (`/home/user/outils/earshot/.venv/bin/earshot describe FICHIER`) avant de l'utiliser.
  Ne jamais utiliser `earshot llm` (le son partirait chez Google).

## Faire

```bash
S=.claude/skills/sons-openverse/scripts/openverse.py
python3 $S search "whoosh" --commercial --length shortest,short --n 10   # id, durée, licence, source, titre
python3 $S get <ID> --commercial --name whoosh_air                        # télécharge + ligne dans CREDITS.md
```

Le fichier est servi par le site d'origine (souvent `cdn.freesound.org`, aperçu MP3 de bonne qualité, ou
`upload.wikimedia.org`). Si un téléchargement est refusé par le réseau, le dire à Neelsen et proposer d'autoriser
ce site, sans contourner.

Après téléchargement, pour que Real SFX s'en serve :
`python3 .claude/skills/real-sfx/scripts/setup.py add-library openverse "instagram/reels/_base/sfx/openverse" --tier main --index`
(une fois ; ensuite relancer seulement l'index si de nouveaux sons arrivent).
