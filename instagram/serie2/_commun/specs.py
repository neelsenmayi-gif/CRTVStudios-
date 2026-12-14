# Série 2 : 10 reels (15-18 s). Temps = minutage des mots de la voix Hugo (ElevenLabs, 14/12).
# Règles : accroche lisible dès l'image 1 et adressée à la cible, aucun prix, pas de @ ni de nom sous le logo,
# « Creative Studios » à l'oral, GTA 6 seulement dans les reels clipping/YouTube, extraits clients Luna/Andry < 1 s sans son.
REELS = {
"01-gta6-nuits": dict(
  script="Streamers GTA 6 : vous montez vos clips à trois heures du matin ? Votre live est fini… et le travail recommence. Creative Studios découpe vos meilleurs moments. Des clips verticaux, pour TikTok, Reels et Shorts. Vous streamez. On s'occupe du reste. Écrivez CLIP en DM.",
  music="synthwave", kw="CLIP", dur=17.3, hook=3.75,
  logo={"in": 6.8, "dock": 7.4}, cta={"in": 14.45, "type": 14.92},
  scenes=[
    dict(end=3.8, lines=[(300, 124, [("Streamers", 0), ("*GTA 6 :", 0.56)]), (440, 100, [("vous montez vos clips", 1.71)]), (560, 110, [("à", 2.52), ("*3 h du matin ?", 2.64)])],
         props=[dict(type="sticker", id="st", y=980, hit=0.56)]),
    dict(end=6.75, lines=[(400, 116, [("Votre live", 3.84), ("est fini…", 4.36)]), (530, 104, [("et le travail", 5.28)]), (650, 120, [("*recommence.", 5.92)])],
         props=[dict(type="clock", id="ck", y=860, s=3.9, tag="LIVE TERMINÉ"), dict(type="sticker", id="st2", y=1250, hit=99)]),
    dict(end=9.3, lines=[(560, 104, [("vos meilleurs", 8.28)]), (680, 124, [("*moments.", 8.8)])],
         props=[dict(type="timeline", id="tl", y=900, s=7.9, hl=8.4, left="LIVE", right="4:00:00", hlx=[14, 47, 78])]),
    dict(end=12.5, lines=[(500, 110, [("Des clips", 9.36), ("*verticaux", 9.8)])],
         props=[dict(type="icons", id="ic", y=720, items=[("tiktok", 10.56), ("instagram", 11.28), ("youtubeshorts", 11.84)])]),
    dict(end=14.45, lines=[(560, 120, [("Vous streamez.", 12.56)]), (700, 110, [("On s'occupe", 13.32)]), (820, 130, [("*du reste.", 13.72)])]),
  ]),
"02-twitch-live-4h": dict(
  script="Streamers Twitch : un live de quatre heures, personne ne le revoit en entier. Mais trente secondes fortes, ça se partage. Creative Studios repère vos meilleurs moments et les découpe en clips. Sous-titrés, rythmés, prêts à poster. Le clip fait venir les gens sur le live. Écrivez CLIP en DM.",
  music="electro-hiphop", kw="CLIP", dur=17.6, hook=4.2,
  logo={"in": 6.68, "dock": 7.3}, cta={"in": 14.3, "type": 14.8},
  scenes=[
    dict(end=4.2, lines=[(330, 124, [("Streamers", 0), ("*Twitch :", 0.52)]), (470, 104, [("un live de 4 h,", 1.17)]), (590, 96, [("personne ne le revoit", 2.68)]), (700, 110, [("*en entier.", 3.48)])],
         props=[dict(type="timeline", id="tl0", y=900, s=0, left="LIVE", right="4:00:00")]),
    dict(end=6.65, lines=[(420, 120, [("Mais", 4.24), ("*30 secondes", 4.4)]), (550, 110, [("fortes,", 4.96)]), (690, 130, [("ça se", 5.52), ("*partage.", 5.76)])]),
    dict(end=9.95, lines=[(540, 100, [("vos meilleurs moments", 7.76)]), (660, 116, [("découpés", 8.92), ("*en clips.", 9.24)])],
         props=[dict(type="timeline", id="tl", y=880, s=7.8, hl=8.4, left="LIVE", right="4:00:00", hlx=[12, 44, 80])]),
    dict(end=12.34, lines=[], props=[dict(type="pills", id="pl", items=[("Sous-titrés", 9.96, 560), ("Rythmés", 10.76, 720), ("*Prêts à poster", 11.4, 880)])]),
    dict(end=14.3, lines=[(540, 110, [("Le clip", 12.36), ("fait venir", 12.8)]), (660, 110, [("les gens", 13.28)]), (780, 124, [("*sur le live.", 13.56)])]),
  ]),
"03-youtubeurs": dict(
  script="YouTubeurs : vous passez plus de temps à monter qu'à tourner ? Dérushage, rythme, sous-titres, musique. Creative Studios monte vos vidéos YouTube de A à Z. Et vos meilleurs passages deviennent des shorts. Vous tournez. On s'occupe du reste. Écrivez CLIP en DM.",
  music="electro-hiphop", kw="CLIP", dur=16.5, hook=3.2,
  logo={"in": 6.4, "dock": 7.0}, cta={"in": 13.65, "type": 14.16},
  scenes=[
    dict(end=3.2, lines=[(380, 130, [("*YouTubeurs :", 0)]), (530, 92, [("vous passez plus de temps", 0.99)]), (650, 110, [("à monter", 1.96)]), (770, 120, [("*qu'à tourner ?", 2.44)])]),
    dict(end=6.35, lines=[(330, 110, [("Le montage,", 3.25)])], props=[dict(type="pills", id="pl", items=[("Dérushage", 3.25, 500), ("Rythme", 4.16, 660), ("Sous-titres", 4.76, 820), ("*Musique", 5.64, 980)]), dict(type="timeline", id="tl1", y=1180, s=3.25, hl=3.4, left="RUSHS", right="2:14:00", hlx=[18, 46, 71])]),
    dict(end=9.6, lines=[(540, 104, [("vos vidéos", 7.28), ("*YouTube", 8.0)]), (660, 120, [("de A à Z.", 8.52)])],
         props=[dict(type="timeline", id="tl", y=860, s=7.3, hl=7.9, left="MONTAGE", right="12:04", hlx=[10, 30, 52, 74])]),
    dict(end=11.8, lines=[(480, 100, [("Vos meilleurs passages", 9.64)]), (600, 104, [("deviennent", 10.72)]), (720, 124, [("*des shorts.", 11.04)])],
         props=[dict(type="icons", id="ic", y=900, items=[("youtubeshorts", 11.2), ("tiktok", 11.35), ("instagram", 11.5)])]),
    dict(end=13.65, lines=[(560, 120, [("Vous tournez.", 11.84)]), (700, 110, [("On s'occupe", 12.52)]), (820, 130, [("*du reste.", 12.96)])]),
  ]),
"04-restaurants": dict(
  script="Restaurants, fast-foods : vos plats méritent mieux qu'une photo. Une assiette qui grésille, une commande qui part, un service qui tourne. Filmez avec votre téléphone. Creative Studios en fait des reels courts et réguliers. Montage, sous-titres, musique. Écrivez DEVIS en DM.",
  music="chill-house", kw="DEVIS", dur=18.1, hook=3.75,
  logo={"in": 9.64, "dock": 10.2}, cta={"in": 14.6, "type": 15.36},
  scenes=[
    dict(end=3.75, lines=[(360, 112, [("*Restaurants,", 0)]), (480, 112, [("*fast-foods :", 1.04)]), (620, 100, [("vos plats méritent", 1.92)]), (740, 110, [("mieux qu'une photo.", 2.68)])],
         props=[dict(type="post", id="po", y=930, strike=3.1)]),
    dict(end=7.8, lines=[(460, 90, [("Une assiette", 3.84), ("*qui grésille,", 4.32)]), (600, 90, [("une commande", 5.24), ("*qui part,", 5.76)]), (740, 90, [("un service", 6.48), ("*qui tourne.", 7.0)])]),
    dict(end=9.55, lines=[(380, 110, [("Filmez avec", 7.88)]), (500, 116, [("*votre téléphone.", 8.36)])],
         props=[dict(type="vf", id="vf", y=680, s=7.9)]),
    dict(end=12.55, lines=[(560, 110, [("des reels courts", 10.48)]), (690, 120, [("*et réguliers.", 11.6)])],
         props=[dict(type="week", id="wk", y=880, s=11.7)]),
    dict(end=14.6, lines=[], props=[dict(type="pills", id="pl", items=[("Montage", 12.6, 560), ("Sous-titres", 13.25, 720), ("*Musique", 14.0, 880)])]),
  ]),
"05-instituts-luna": dict(
  script="Instituts de beauté : vos soins se voient mieux en vidéo. Comme ce reel pour Luna Aesthetic, en Suisse. Vous filmez votre cabine, vos gestes, vos résultats. Creative Studios monte, habille et livre. Prêt à poster, chaque semaine. Écrivez DEVIS en DM.",
  music="chill-house", kw="DEVIS", dur=16.4, hook=3.15,
  logo={"in": 9.08, "dock": 9.6}, cta={"in": 13.28, "type": 13.92},
  scenes=[
    dict(end=3.15, lines=[(400, 120, [("*Instituts de beauté :", 0)]), (550, 104, [("vos soins se voient", 1.44)]), (670, 120, [("mieux", 2.2), ("*en vidéo.", 2.44)])]),
    dict(end=5.88, lines=[(270, 84, [("Comme ce reel pour", 3.2)]), (370, 104, [("*Luna Aesthetic", 4.08)])],
         props=[dict(type="phone", id="ph", y=540, s=3.6, start=4.1, n=27, src="luna", tag="Institut de beauté · Suisse", tag_s=5.08)]),
    dict(end=9.0, lines=[(420, 116, [("Vous filmez", 5.92)])],
         props=[dict(type="pills", id="pl", items=[("votre cabine", 6.4, 600), ("vos gestes", 7.28, 760), ("*vos résultats", 8.04, 920)])]),
    dict(end=11.6, lines=[(540, 120, [("Monté.", 9.92)]), (670, 120, [("Habillé.", 10.52)]), (800, 130, [("*Livré.", 10.92)])]),
    dict(end=13.28, lines=[(540, 120, [("Prêt à poster,", 11.64)]), (670, 120, [("*chaque semaine.", 12.52)])],
         props=[dict(type="week", id="wk", y=860, s=12.5)]),
  ]),
"06-coachs": dict(
  script="Coachs, formateurs : vos conseils valent plus qu'un post texte. Face caméra, trois minutes, avec votre téléphone. Creative Studios en tire des reels sous-titrés, rythmés, à votre image. Une vidéo, plusieurs formats pour la semaine. Écrivez DEVIS en DM.",
  music="electro-hiphop", kw="DEVIS", dur=16.2, hook=3.75,
  logo={"in": 6.72, "dock": 7.3}, cta={"in": 13.1, "type": 13.68},
  scenes=[
    dict(end=3.75, lines=[(340, 120, [("*Coachs,", 0), ("*formateurs :", 0.68)]), (480, 100, [("vos conseils valent plus", 1.52)]), (600, 110, [("qu'un post texte.", 2.68)])],
         props=[dict(type="post", id="po", y=820, strike=3.2)]),
    dict(end=6.65, lines=[(330, 116, [("Face caméra,", 3.84)]), (450, 116, [("*3 minutes,", 4.72)]), (1250, 80, [("avec votre téléphone.", 5.52)])],
         props=[dict(type="vf", id="vf", y=610, s=3.9)]),
    dict(end=10.8, lines=[(520, 110, [("des reels", 7.6)])],
         props=[dict(type="pills", id="pl", items=[("Sous-titrés", 8.48, 680), ("Rythmés", 9.32, 840), ("*À votre image", 9.96, 1000)])]),
    dict(end=13.1, lines=[(480, 116, [("Une vidéo,", 10.88)]), (610, 116, [("*plusieurs formats", 11.72)]), (740, 100, [("pour la semaine.", 12.36)])],
         props=[dict(type="week", id="wk", y=920, s=12.4)]),
  ]),
"07-artisans": dict(
  script="Artisans : votre savoir-faire tient en quinze secondes. Le geste, la matière, le résultat. Vos clients veulent voir comment vous travaillez. Creative Studios transforme vos vidéos d'atelier ou de chantier en reels soignés. Vous travaillez. On s'occupe du reste. Écrivez DEVIS en DM.",
  music="chill-house", kw="DEVIS", dur=17.8, hook=3.25,
  logo={"in": 8.2, "dock": 8.8}, cta={"in": 14.75, "type": 15.4},
  scenes=[
    dict(end=3.25, lines=[(340, 140, [("*Artisans :", 0)]), (500, 110, [("votre savoir-faire", 0.85)]), (620, 110, [("tient en", 1.76), ("*15 secondes.", 2.32)])],
         props=[dict(type="clock", id="ck", y=830, s=0, mode="count")]),
    dict(end=5.85, lines=[(460, 130, [("Le geste.", 3.32)]), (600, 130, [("La matière.", 4.04)]), (740, 140, [("*Le résultat.", 4.92)])]),
    dict(end=8.15, lines=[(520, 96, [("Vos clients veulent voir", 5.89)]), (640, 110, [("*comment vous travaillez.", 6.96)])]),
    dict(end=12.7, lines=[(560, 104, [("vos vidéos", 9.2)]), (980, 116, [("*en reels soignés.", 11.36)])],
         props=[dict(type="pills", id="pl", items=[("d'atelier", 10.03, 700), ("de chantier", 10.56, 840)])]),
    dict(end=14.75, lines=[(560, 120, [("Vous travaillez.", 12.75)]), (700, 110, [("On s'occupe", 13.64)]), (820, 130, [("*du reste.", 14.04)])]),
  ]),
"08-createurs-andry": dict(
  script="Créateurs : publier tous les jours, sans monter tous les jours. Exemple : ce short pour AndrySoGood, créateur TikTok et Instagram. Vous envoyez vos rushs. Creative Studios monte vos shorts, à votre rythme et à votre style. Vous créez. On monte. Écrivez CLIP en DM.",
  music="electro-hiphop", kw="CLIP", dur=18.0, hook=3.75,
  logo={"in": 9.64, "dock": 10.2}, cta={"in": 15.1, "type": 15.6},
  scenes=[
    dict(end=3.75, lines=[(320, 140, [("*Créateurs :", 0)]), (480, 104, [("publier tous les jours,", 0.99)]), (600, 104, [("sans monter", 2.32)]), (720, 116, [("*tous les jours.", 2.88)])],
         props=[dict(type="week", id="wk", y=920, s=0)]),
    dict(end=8.2, lines=[(270, 84, [("Exemple : ce short pour", 3.8)]), (370, 104, [("*AndrySoGood", 5.28)])],
         props=[dict(type="phone", id="ph", y=540, s=4.6, start=5.3, n=27, src="andry", tag="Créateur TikTok · Instagram", tag_s=6.24)]),
    dict(end=9.6, lines=[(560, 120, [("Vous envoyez", 8.24)]), (690, 130, [("*vos rushs.", 8.8)])]),
    dict(end=13.48, lines=[(520, 116, [("vos shorts,", 10.48)]), (650, 110, [("à votre rythme", 11.4)]), (770, 116, [("*et à votre style.", 12.24)])]),
    dict(end=15.1, lines=[(580, 140, [("Vous créez.", 13.52)]), (740, 150, [("*On monte.", 14.4)])]),
  ]),
"09-methode": dict(
  script="Une vidéo pro, en quatre étapes. Un : vous nous écrivez en DM. Deux : un prix et un délai clairs, sous vingt-quatre à quarante-huit heures. Trois : Creative Studios s'occupe de tout. Quatre : on relit ensemble, puis on livre. Écrivez DEVIS en DM.",
  music="electro-hiphop", kw="DEVIS", dur=17.4, hook=2.25,
  logo={"in": 9.71, "dock": 10.2}, cta={"in": 14.25, "type": 14.8},
  scenes=[
    dict(end=2.25, lines=[(520, 130, [("Une vidéo pro,", 0)]), (670, 140, [("*en 4 étapes.", 1.08)])],
         props=[dict(type="dots", id="d0", y=920, at=[9, 9, 9, 9])]),
    dict(end=4.68, lines=[(420, 260, [("*1", 2.32)]), (760, 110, [("Vous nous écrivez", 2.91)]), (880, 120, [("*en DM.", 3.68)])],
         props=[dict(type="dots", id="d1", y=1100, at=[2.32, 99, 99, 99])]),
    dict(end=8.85, lines=[(420, 260, [("*2", 4.72)]), (760, 92, [("Un prix et un délai clairs,", 5.33)]), (880, 104, [("*sous 24 à 48 h.", 6.93)])],
         props=[dict(type="dots", id="d2", y=1100, at=[0, 4.72, 99, 99])]),
    dict(end=11.72, lines=[(420, 260, [("*3", 10.22)]), (780, 120, [("On s'occupe", 10.56), ("*de tout.", 11.12)])],
         props=[dict(type="dots", id="d3", y=1100, at=[0, 0, 8.88, 99])]),
    dict(end=14.25, lines=[(420, 260, [("*4", 11.76)]), (760, 110, [("On relit ensemble,", 12.43)]), (880, 120, [("*puis on livre.", 13.4)])],
         props=[dict(type="dots", id="d4", y=1100, at=[0, 0, 0, 11.76])]),
  ]),
"10-miniatures": dict(
  script="Créateurs : sur YouTube, on clique d'abord sur une miniature. Une image floue, un titre illisible… et la vidéo passe à côté. Creative Studios crée vos miniatures, vos covers, votre logo. Cohérents avec vos vidéos. Votre chaîne mérite une vraie identité. Écrivez CLIP en DM.",
  music="electro-hiphop", kw="CLIP", dur=18.0, hook=3.6,
  logo={"in": 7.68, "dock": 8.2}, cta={"in": 15.05, "type": 15.6},
  scenes=[
    dict(end=3.6, lines=[(300, 130, [("*Créateurs :", 0)]), (440, 96, [("sur YouTube, on clique", 1.07)]), (560, 96, [("d'abord", 2.19)]), (670, 110, [("*sur une miniature.", 2.56)])],
         props=[dict(type="thumb", id="tg", kind="good", y=860, s=0, title="CRÉER UNE MINIATURE")]),
    dict(end=7.6, lines=[(340, 116, [("Image floue,", 3.68)]), (460, 116, [("titre illisible…", 4.76)]), (1300, 104, [("*la vidéo passe à côté.", 6.12)])],
         props=[dict(type="thumb", id="tb", kind="bad", y=700, s=3.7, out=6.2, rot=-2)]),
    dict(end=11.35, lines=[], props=[dict(type="pills", id="pl", items=[("Miniatures", 8.6, 560), ("Covers", 9.76, 720), ("*Logo", 10.52, 880)])]),
    dict(end=13.0, lines=[(560, 140, [("*Cohérents", 11.41)]), (700, 116, [("avec vos vidéos.", 11.92)])]),
    dict(end=15.05, lines=[(560, 116, [("Votre chaîne mérite", 13.08)]), (690, 120, [("*une vraie identité.", 13.88)])]),
  ]),
}

# --- Voix féminine (Léa, ElevenLabs wfDtV888aGZ8ogLCfmeT) pour les reels « créatrice » ---
# Ancrages (ancien temps Hugo -> nouveau temps Léa) tirés des horodatages mot à mot ;
# tous les temps du reel sont recalés par interpolation linéaire entre ces points.
VOIX_LEA = {
  "04-restaurants": dict(dur=19.5, A=[(0, 0), (1.04, 0.96), (1.92, 2.0), (2.68, 2.84), (3.84, 4.0), (5.24, 5.52), (6.48, 6.8),
      (7.0, 7.36), (7.88, 8.32), (8.36, 8.9), (9.64, 9.92), (10.48, 11.2), (11.6, 12.1), (12.6, 13.24), (13.25, 13.92),
      (14.0, 14.76), (14.6, 15.47), (15.36, 16.24)]),
  "05-instituts-luna": dict(dur=18.0, A=[(0, 0), (1.44, 1.44), (2.2, 2.28), (2.44, 2.5), (3.2, 3.36), (4.08, 4.32), (5.08, 5.44),
      (5.92, 6.24), (6.4, 6.9), (7.28, 7.64), (8.04, 8.44), (9.08, 9.68), (9.92, 10.64), (10.52, 11.16), (10.92, 11.88),
      (11.64, 12.44), (12.52, 13.44), (13.28, 14.36), (13.92, 15.04)]),
  "06-coachs": dict(dur=17.8, A=[(0, 0), (0.68, 0.76), (1.52, 1.76), (2.68, 2.92), (3.2, 3.44), (3.75, 4.14), (3.84, 4.24),
      (4.72, 5.12), (5.52, 6.04), (6.72, 7.36), (7.6, 8.68), (8.48, 9.16), (9.32, 10.0), (9.96, 10.68), (10.88, 11.84),
      (11.72, 12.68), (12.36, 13.36), (13.1, 14.32), (13.68, 14.92)]),
  "07-artisans": dict(dur=19.4, A=[(0, 0), (0.85, 0.93), (1.76, 1.84), (2.32, 2.4), (3.25, 3.42), (3.32, 3.52), (4.04, 4.32),
      (4.92, 5.32), (5.85, 6.24), (5.89, 6.32), (6.96, 7.44), (8.15, 8.54), (8.2, 8.64), (9.2, 10.24), (10.03, 10.76),
      (10.56, 11.48), (11.36, 12.16), (12.7, 13.56), (12.75, 13.6), (13.64, 14.56), (14.04, 15.0), (14.75, 15.8), (15.4, 16.4)]),
  "09-methode": dict(dur=19.4, A=[(0, 0), (1.08, 1.16), (2.25, 2.52), (2.32, 2.56), (2.91, 3.12), (3.68, 4.0), (4.68, 5.08),
      (4.72, 5.12), (5.33, 5.81), (6.93, 7.48), (8.85, 9.56), (8.88, 9.6), (9.71, 10.5), (10.56, 11.2), (11.12, 11.56),
      (11.72, 12.34), (11.76, 12.36), (12.43, 13.09), (13.4, 14.24), (14.25, 15.47), (14.8, 16.2)]),
}

def _remap(R, A):
    def f(t):
        if not isinstance(t, (int, float)) or t <= 0 or t >= 90: return t
        for (a0, b0), (a1, b1) in zip(A, A[1:]):
            if a0 <= t <= a1: return round(b0 + (t - a0) * (b1 - b0) / (a1 - a0), 2)
        return round(A[-1][1] + t - A[-1][0], 2)
    R["hook"] = f(R["hook"])
    for k in ("in", "dock"): R["logo"][k] = f(R["logo"][k])
    for k in ("in", "type"): R["cta"][k] = f(R["cta"][k])
    if "hits" in R: R["hits"] = [f(x) for x in R["hits"]]
    for sc in R["scenes"]:
        sc["end"] = f(sc["end"])
        sc["lines"] = [(y, s, [(txt, f(t)) for txt, t in toks]) for y, s, toks in sc["lines"]]
        for p in sc.get("props", []):
            for k in ("s", "strike", "out", "tag_s", "start", "hl"):
                if k in p: p[k] = f(p[k])
            if "at" in p: p["at"] = [f(x) for x in p["at"]]
            if "items" in p: p["items"] = [(it[0], f(it[1])) + tuple(it[2:]) for it in p["items"]]

for _d, _v in VOIX_LEA.items():
    if _d in REELS:
        _remap(REELS[_d], _v["A"]); REELS[_d]["dur"] = _v["dur"]
