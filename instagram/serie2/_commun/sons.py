"""Effets sonores des reels illustrés de la série 2 (demande de Neelsen du 15/12 :
« plus de sound effects vifs, des sons qui accompagnent les effets, des swooshs »).

Chaque effet est calé sur l'animation qu'il accompagne (temps tirés de illus.js et props.js).
Sons : instagram/reels/_base/sfx/ok/<nom>.wav
  anciens : cut ding glitch impact pop printer riser shine tick typing whoosh
  15/12   : swoosh click hammer snip shutter notif send sparkle boing stamp sizzle thump whup whdown
Sortie : liste [[t, nom, gain_dB], ...] pour mix.py (un nom suffixé de ">" se termine à t).
"""

PI = 3.141592653589793


def _every(a, b, period, phase=0.0):
    """Temps a+phase, a+phase+period, ... strictement avant b."""
    out, t = [], a + phase
    while t < b - 0.05:
        out.append(t)
        t += period
    return out


def illu_cues(o, end):
    """Effets d'une illustration visible de o["s"] à end (fin de scène)."""
    s, k, at = o["s"], o["k"], o.get("at") or []
    c = [[s - 0.05, "whup", -10], [s + 0.02, "boing", -15]]  # l'illustration monte en place
    if k == "artisan" or (k == "duo" and o.get("left") == "artisan"):
        c += [[t, "hammer", -9] for t in _every(s, end, 1 / 2.6, 0.25 / 2.6)]
        c.append([s + 0.3, "shutter", -11])
    if k == "artisan" and o.get("s2"):
        c += [[o["s2"], "sparkle", -6], [o["s2"] + 0.15, "pop", -12]]
    if k == "duo":
        lf = o.get("left")
        if lf == "streamer":
            c.append([s + 0.1, "typing", -14])
        if lf in ("youtuber", "creator"):
            c.append([s + 0.15, "shutter", -10])
        c += [[s + 0.3 + j * 0.45, "swoosh", -9] for j in range(3)]  # les clips volent vers le monteur
        c.append([s + 1.8, "notif", -8])  # validé
    if k == "trio" and len(at) == 3:
        c += [[at[0], "swoosh", -8], [at[0] + 0.1, "hammer", -10], [at[1], "thump", -6], [at[1] + 0.05, "whdown", -12],
              [at[2], "sparkle", -6], [at[2] + 0.05, "ding", -12]]
    if k == "watchers":
        c += [[t, "hammer", -15] for t in _every(s, end, 1 / 2.4, 0.3 / 2.4)]
        c += [[t, "notif", -13] for t in _every(s, end, 1 / 0.7 / 5 * 3, 0.4)]  # cœurs qui montent
    if k in ("editor", "upload", "duo"):
        c.append([s + 0.15, "typing", -13])
        c += [[s + 0.2 + j * 0.18, "click", -14] for j in range(6) if s + 0.2 + j * 0.18 < end]  # blocs de la timeline
    if k == "editor":
        c += [[t, "sparkle", -12] for t in _every(s, end, 1.25, 0.6)]
    if k == "cut":
        c += [[t, "snip", -4] for t in _every(s, end, PI / 7, 0.05)]  # les ciseaux s'ouvrent et se ferment
        c += [[s + 0.3 + j * 0.5, "swoosh", -9] for j in range(3)]
        c += [[s + 0.9 + j * 0.5, "pop", -11] for j in range(3)]
    if k == "phones":
        d0 = 0.9 if o.get("v") == "wide" else 0.0
        if d0:
            c += [[s + d0, "whdown", -10], [s + d0 + 0.05, "glitch", -14]]
        c += [[s + d0 + j * 0.18, "swoosh", -11] for j in range(3)]
        c += [[s + d0 + 0.3 + j * 0.18, "pop", -9] for j in range(3)]
        if o.get("v") == "sub":
            c += [[t, "tick", -16] for t in _every(s, end, 1 / 3, 0.0)]
    if k == "share":
        c += [[s + 0.2 + j * 0.22, "send", -8] for j in range(3)]
        c += [[s + 0.75 + j * 0.22, "notif", -11] for j in range(3)]
    if k == "crowd":
        c += [[s + 0.1, "typing", -15], [s + 0.5, "notif", -10]]
        c += [[t, "pop", -15] for t in _every(s, end, 0.48, 0.9)]
    if k == "player":
        c += [[s + 0.3 + j * 0.45, "click", -8] for j in range(4)]
        c.append([s + 2.4, "ding", -12])
    if k == "resto" and len(at) == 3:
        c += [[at[0], "sizzle", -6], [at[0] + 0.6, "sizzle", -12], [at[1], "send", -7], [at[1] + 0.05, "swoosh", -10]]
        c += [[t, "whup", -12] for t in _every(at[2], end, 1 / 1.6, 0.0)]  # le chef fait sauter la poêle
        c += [[t + 0.31, "thump", -12] for t in _every(at[2], end, 1 / 1.6, 0.0)]
    if k == "filmphone":
        c += [[s + 0.25, "shutter", -6], [s + 0.6, "sizzle", -14]]
        c += [[t, "tick", -17] for t in _every(s, end, 1.0, 0.5)]
    if k == "beauty":
        c.append([s + 0.25, "shutter", -8])
        c += [[t, "sparkle", -8] for t in _every(s, end, 1.25, 0.3)]
    if k == "pipeline" and len(at) == 3:
        c += [[at[0], "snip", -3], [at[1] - 0.3, "swoosh", -9], [at[1], "sparkle", -7],
              [at[2] - 0.3, "swoosh", -9], [at[2], "stamp", -7], [at[2] + 0.35, "whup", -8], [at[2] + 0.4, "send", -9]]
    if k == "postphone":
        c += [[s + 0.5, "whdown", -9], [s + 0.95, "thump", -10], [s + 1.0, "notif", -8], [s + 1.6, "notif", -12], [s + 2.2, "notif", -12]]
    if k == "coach":
        c.append([s + 0.15, "shutter", -11])
        c += [[s + 0.2 + j * 0.6, "send", -8] for j in range(3)]
    if k == "upload":
        c += [[t, "swoosh", -12] for t in _every(s, end, 1 / 0.7 / 2, 0.2)]
        c.append([s + 2.6, "ding", -9])
    if k == "dm":
        c += [[s + 0.2, "send", -7], [s + 0.75, "notif", -9], [s + 1.2, "typing", -12], [s + 2.0, "notif", -7]]
    if k == "quote":
        c += [[s + 0.4, "pop", -9], [s + 0.95, "whdown", -12], [s + 1.0, "stamp", -4]]
        c += [[t, "swoosh", -13] for t in _every(s, end, 1 / 0.6, 0.85 / 0.6)]
    if k == "review":
        c += [[s + 0.2 + j * 0.3, "click", -8] for j in range(3)]
        c += [[s + 1.2, "notif", -8], [s + 1.7, "whup", -9], [s + 2.1, "swoosh", -11]]
    if k == "designer":
        c += [[s + 0.1, "swoosh", -12], [s + 0.4, "swoosh", -13], [s + 0.7, "swoosh", -13]]
        c += [[t, "pop", -8] for t in at] + [[t + 0.05, "sparkle", -14] for t in at]
    if k == "grid":
        c += [[s + j * 0.12, "click", -10] for j in range(6)]
        c += [[t, "tick", -16] for t in _every(s, end, 1 / 1.6, 0.95)]
    if k == "channel":
        c += [[s + 0.2 + j * 0.15, "pop", -10] for j in range(4)]
        c += [[s + 0.6, "swoosh", -13], [s + 1.35, "click", -4], [s + 1.42, "sparkle", -7], [s + 1.5, "notif", -9]]
    return [x for x in c if x[0] < end]


def build(R, scenes, props, scene_of):
    """Toutes les pistes d'effets d'un reel. scene_of[id] = (début, fin) de la scène d'une prop."""
    logo, cta = R["logo"], R["cta"]
    sfx = [[0.0, "impact", -4], [0.02, "whup", -8]]
    # changement de scène : swoosh vif + whoosh d'ambiance
    # (alternance de trois swooshs pour ne pas répéter le même son)
    TR = ["deepwhoosh", "whip", "slide"]
    for j, (sid, (a, b)) in enumerate(list(scenes.items())[1:-1]):
        sfx += [[a - 0.12, "swoosh", -6], [a - 0.05, "whoosh", -14], [a - 0.1, TR[j % 3], -7], [a + 0.08, "bell" if j % 2 else "bloop", -12]]
    # sous-titres : petit swoosh à chaque ligne, coup sourd sur chaque mot en dégradé
    for sc in R["scenes"]:
        for (y, size, ws) in sc["lines"]:
            if ws and ws[0][1] > 0.1:
                sfx.append([ws[0][1] - 0.02, "swoosh", -15])
            for txt, t in ws:
                if txt.startswith("*"):
                    sfx += [[t, "thump", -9], [t + 0.02, "pop", -14], [t + 0.03, "bloop", -12]]
            # petite cloche sur le premier mot en couleur de chaque scène
        gw = [t for (_, _, ws) in sc["lines"] for txt, t in ws if txt.startswith("*")]
        if gw:
            sfx.append([gw[0] + 0.04, "bell", -9])
    # apparition / départ du personnage 3D
    for a, b in R.get("charon", []):
        if a > 0.1:
            sfx += [[a - 0.05, "whup", -8], [a + 0.05, "boing", -12]]
        if b < R["dur"] - 0.3:
            sfx.append([b - 0.2, "whdown", -10])
    for o in props:
        t = o["type"]
        if t == "pill": sfx += [[o["s"], "pop", -7], [o["s"] - 0.04, "slide", -11], [o["s"] + 0.03, "bloop", -11]]
        if t == "phone": sfx += [[o["s"], "shine", -11], [o["s"] + 0.1, "notif", -14]]
        if t == "clock" and o["s"] > 0: sfx.append([o["s"], "tick", -12])
        if t == "thumb" and o["s"] > 0: sfx.append([o["s"], "glitch" if o.get("kind") == "bad" else "pop", -10])
        if t == "post": sfx += [[o["strike"], "cut", -6], [o["strike"] + 0.03, "stamp", -12]]
        if t == "dots": sfx += [[x, "click", -10] for x in o["at"]]
        if t == "vf": sfx += [[o["s"], "cut", -8], [o["s"] + 0.05, "thump", -12]]
        if t == "week": sfx += [[o["s"] + j * 0.12, "click", -13] for j in range(5)]
        if t == "illu":
            sfx += illu_cues(o, scene_of.get(o["id"], (0, o["s"] + 3))[1])
    sfx += [[logo["in"] - 0.1, "whup", -8], [logo["in"], "impact", -4], [round(logo["in"] + 0.18, 2), "shine", -8],
            [logo["in"] + 0.2, "sparkle", -11], [logo["dock"], "whoosh", -13], [logo["dock"] - 0.05, "swoosh", -10],
            [cta["in"] - 0.1, "swoosh", -6], [cta["in"], "riser>", -14], [cta["in"] + 0.05, "boing", -11],
            [cta["type"], "typing", -7], [cta["in"] + 0.1, "deepwhoosh", -8]]
    send = round(cta["type"] + 0.1 * len(R["kw"]) + 0.1, 2)
    sfx += [[send - 0.05, "click", -6], [send, "send", -6], [send + 0.05, "ding", -9], [send + 0.35, "notif", -9],
            [send + 0.1, "deskbell", -6], [send + 0.15, "chime", -7], [send + 0.25, "cheer", -12]]
    sfx += [[logo["in"] + 0.05, "chime", -8], [R["hook"] - 0.1, "bell", -10]]
    sfx = [x for x in sfx if x[0] < R["dur"] - 0.1]
    # nettoyage : pas deux fois le même son à moins de 90 ms, rien après la fin
    sfx = sorted([[round(max(0.0, t), 2), n, g] for t, n, g in sfx], key=lambda x: x[0])
    out, last = [], {}
    for t, n, g in sfx:
        if t - last.get(n, -9) < 0.09:
            continue
        last[n] = t
        out.append([t, n, g])
    return out + ambiances(R, props, scene_of)


# Ambiance de fond par illustration (boucles de 6 s, très bas sous la voix)
AMB = {"resto": "amb_kitchen", "filmphone": "amb_kitchen", "artisan": "amb_workshop", "trio": "amb_workshop",
       "watchers": "amb_workshop", "beauty": "amb_salon", "crowd": "amb_stream", "player": "amb_stream"}


def ambiances(R, props, scene_of):
    out = []
    if "GTA" in R["script"]:
        out.append([0.0, "amb_city", -8, round(R["dur"], 2)])  # ville de nuit sous tout le reel GTA
    for o in props:
        if o["type"] != "illu":
            continue
        k = o["k"]
        a = AMB.get(k)
        if k == "duo":
            a = {"artisan": "amb_workshop", "streamer": "amb_stream"}.get(o.get("left"), "amb_studio")
        a = a or "amb_studio"
        s, e = scene_of.get(o["id"], (o["s"], o["s"] + 3))
        out.append([round(max(0.0, s), 2), a, -6, round(max(0.5, e - s), 2)])
    out.append([round(R["cta"]["in"], 2), "amb_studio", -7, round(R["dur"] - R["cta"]["in"], 2)])
    # deux ambiances identiques qui se suivent : une seule boucle continue
    m = []
    for x in out:
        if m and m[-1][1] == x[1] and abs(m[-1][0] + m[-1][3] - x[0]) < 0.05:
            m[-1][3] = round(x[0] + x[3] - m[-1][0], 2)
        else:
            m.append(x)
    return m
