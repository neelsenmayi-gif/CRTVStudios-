"""Mise en page « illustrée » des reels 3D de la série 2 (demande de Neelsen du 14/12) :
texte en haut, illustration animée au milieu, personnage 3D seulement sur l'accroche et l'appel final.
LAYOUT[reel][n° de scène] = dict(
  illu=[dict(k=nom, ...)]  illustrations (illus.js) ; "@mot" = temps où ce mot est prononcé,
  drop=[types]             éléments de la version précédente retirés,
  char=True/False          personnage 3D visible (défaut : scène 0 oui, les autres non),
  keep=True                garder la mise en page d'origine du texte,
  pills_row=True           pastilles sur une seule ligne sous le texte)."""

BLUE = "#2f2bff"
KW = ["timeline", "icons", "vf", "post", "clock"]  # retirés quand on garde le calendrier / les pastilles de progression
LAYOUT = {
  "01-gta6-nuits": {
    2: dict(illu=[dict(k="cut")]),
    3: dict(illu=[dict(k="phones")]),
    4: dict(illu=[dict(k="duo", left="streamer")]),
  },
  "02-twitch-live-4h": {
    1: dict(illu=[dict(k="share")]),
    2: dict(illu=[dict(k="cut")]),
    3: dict(illu=[dict(k="editor", shirt=BLUE)], pills_row=True),
    4: dict(illu=[dict(k="crowd")]),
  },
  "03-youtubeurs": {
    1: dict(illu=[dict(k="editor")], pills_row=True),
    2: dict(illu=[dict(k="player")]),
    3: dict(illu=[dict(k="phones", v="wide")]),
    4: dict(illu=[dict(k="duo", left="youtuber")]),
  },
  "04-restaurants": {
    1: dict(illu=[dict(k="resto", at=["@qui grésille,", "@qui part,", "@qui tourne."])]),
    2: dict(illu=[dict(k="filmphone")]),
    3: dict(illu=[dict(k="phones", v="styles")], drop=KW),
    4: dict(illu=[dict(k="editor")], pills_row=True),
  },
  "05-instituts-luna": {
    1: dict(char=False),
    2: dict(illu=[dict(k="beauty")], pills_row=True),
    3: dict(illu=[dict(k="pipeline", at=["@Monté.", "@Habillé.", "@Livré."])]),
    4: dict(illu=[dict(k="postphone")], drop=KW),
  },
  "06-coachs": {
    1: dict(illu=[dict(k="coach")]),
    2: dict(illu=[dict(k="phones", v="sub")], pills_row=True),
    3: dict(illu=[dict(k="phones", v="wide")], drop=KW),
  },
  "07-artisans": {
    1: dict(illu=[dict(k="trio", at=["@Le geste.", "@La matière.", "@Le résultat."])]),
    2: dict(illu=[dict(k="watchers")]),
    3: dict(illu=[dict(k="artisan", s2="@en reels soignés.")], pills_row=True),
    4: dict(illu=[dict(k="duo", left="artisan")]),
  },
  "08-createurs-andry": {
    1: dict(char=False),
    2: dict(illu=[dict(k="upload")]),
    3: dict(illu=[dict(k="phones", v="styles")]),
    4: dict(illu=[dict(k="duo", left="creator")]),
  },
  "09-methode": {
    1: dict(illu=[dict(k="dm")], drop=KW, num=170),
    2: dict(illu=[dict(k="quote")], drop=KW, num=170),
    3: dict(illu=[dict(k="editor")], drop=KW, num=170),
    4: dict(illu=[dict(k="review")], drop=KW, num=170),
  },
  "10-miniatures": {
    0: dict(char=False),
    2: dict(illu=[dict(k="designer", at=["@Miniatures", "@Covers", "@Logo"])], pills_row=True),
    3: dict(illu=[dict(k="grid")]),
    4: dict(illu=[dict(k="channel")]),
  },
}
BLUE = "#2f2bff"

TOP_EARLY, TOP_LATE, ILLU_H = 270, 480, 720


def _times(sc):
    m = {}
    for _, _, toks in sc["lines"]:
        for txt, t in toks: m.setdefault(txt.lstrip("*"), t)
    for p in sc.get("props", []):
        if p["type"] == "pills":
            for it in p["items"]: m.setdefault(it[0].lstrip("*"), it[1])
    return m


def apply(d, R):
    """Modifie R (mise en page illustrée) et renvoie les intervalles où le personnage 3D est visible."""
    L = LAYOUT.get(d, {})
    logo, starts = R["logo"], []
    start, charon = 0.0, []
    for k, sc in enumerate(R["scenes"]):
        end = sc["end"]; starts.append(start)
        cfg = L.get(k, {})
        if cfg.get("char", k == 0): charon.append([start, end])
        illus = cfg.get("illu", [])
        if not illus or cfg.get("keep"):
            start = end; continue
        sc["props"] = [p for p in sc.get("props", []) if p["type"] not in cfg.get("drop", ["timeline", "icons", "vf", "week", "post", "clock", "dots"])]
        tm = _times(sc)
        late = start >= logo["dock"] - 0.2 or logo["in"] < end
        y = TOP_LATE if late else TOP_EARLY
        lines = []
        for (_, size, toks) in sc["lines"]:
            if cfg.get("num") and len(toks) == 1 and toks[0][0].lstrip("*").isdigit(): size = cfg["num"]
            lines.append((y, size, toks)); y += int(size * (1.0 if cfg.get("num") and size == cfg.get("num") else 1.12))
        sc["lines"] = lines
        for p in sc["props"]:
            if p["type"] == "pills" and cfg.get("pills_row"):
                p["row_y"] = y + 10; y += 120
            elif p["type"] == "week":
                p["y"] = y + 10; y += 140
            elif p["type"] == "dots":
                p["y"] = y + 10; y += 50
        y += 20
        t0 = start + 0.15
        if start <= logo["in"] < end: t0 = max(t0, logo["dock"] + 0.05)
        for j, il in enumerate(illus):
            o = dict(il); o.update(type="illu", id=f"il{k}{j}")
            for key, v in list(o.items()):
                if isinstance(v, str) and v.startswith("@"): o[key] = tm[v[1:]]
                if isinstance(v, list): o[key] = [tm[x[1:]] if isinstance(x, str) and x.startswith("@") else x for x in v]
            o.setdefault("s", t0)
            o["y"] = o.get("y", y)
            o["sc"] = o.get("sc", round(min(1.2, (1640 - o["y"]) / ILLU_H), 3))
            sc["props"].append(o)
        start = end
    charon.append([R["cta"]["in"], 99])
    return charon
