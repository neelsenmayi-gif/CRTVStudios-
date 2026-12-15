"""Effets sonores des reels illustrés de la série 2.

Demandes de Neelsen (15/12) : des effets vifs et variés, chacun calé sur ce qu'on voit à l'écran
(ciseaux = clac-clac, marteau, poêle, clavier, crayon…), pas de cloches à répétition.
Règle : un objet à l'écran = son propre son ; les sons génériques (swoosh, pop) seulement pour les transitions.

Sons : instagram/reels/_base/sfx/ok/<nom>.wav (générés avec ElevenLabs, sauf recbeep synthétisé)
Sortie : [[t, nom, gain_dB], ...] et [[t, ambiance, gain_dB, durée], ...] pour mix.py
(un nom suffixé de ">" se termine à t).
"""
import os

PI = 3.141592653589793
TRANSITIONS = ["swoosh", "whip", "slide", "deepwhoosh"]


def _every(a, b, period, phase=0.0):
    """Temps a+phase, a+phase+period, ... strictement avant b."""
    out, t = [], a + phase
    while t < b - 0.05:
        out.append(t)
        t += period
    return out


def illu_cues(o, end):
    """Effets d'une illustration visible de o["s"] à end (fin de scène), d'après son animation dans illus.js."""
    s, k, at = o["s"], o["k"], o.get("at") or []
    c = [[s - 0.05, "whup", -13]]  # l'illustration monte en place (discret)
    lf = o.get("left")

    # --- artisans ---
    if k == "artisan" or (k == "duo" and lf == "artisan"):
        c += [[t, "hammer", -8] for t in _every(s, end, 1 / 2.6, 0.25 / 2.6)]  # chaque coup de marteau
    if k == "artisan":
        c.append([s + 0.2, "recbeep", -12])  # le point REC du téléphone
        if o.get("s2"):
            c.append([o["s2"], "sparkle", -7])  # « en reels soignés » : étincelles
    if k == "trio" and len(at) == 3:
        c += [[t, "plane", -7] for t in _every(at[0], at[1] + 0.3, PI / 5, 0.0)]  # le rabot glisse sur la planche
        c += [[at[1], "thump", -7]]  # « la matière » : le bloc se pose
        c += [[at[2], "sparkle", -6]]  # « le résultat » : brille
    if k == "watchers":
        c += [[t, "hammer", -15] for t in _every(s, end, 1 / 2.4, 0.3 / 2.4)]  # le mini artisan à l'écran
        c += [[t, "heart", -10] for t in _every(s, end, 0.85, 0.5)]  # les cœurs qui montent

    # --- montage ---
    if k in ("editor", "duo", "upload"):
        c.append([s + 0.15, "keyboard", -11])  # le monteur tape
    if k == "editor":
        c += [[s + 0.35, "mouse", -10], [s + 1.1, "mouse", -12]]
        c += [[t, "keyboard", -14] for t in _every(s, end, 1.6, 1.7)]
    if k == "duo":
        if lf == "streamer":
            c.append([s + 0.1, "keyboard", -12])
        if lf in ("youtuber", "creator"):
            c.append([s + 0.15, "recbeep", -10])
        c += [[s + 0.3 + j * 0.45, "whip", -10] for j in range(3)]  # les clips volent vers le monteur
        c.append([s + 1.8, "check", -8])  # validé
    if k == "cut":
        c.append([s, "filmreel", -14])  # la pellicule défile
        c += [[t, "scissors", -3] for t in _every(s, end, 2 * PI / 7, 0.05)]  # clac-clac des ciseaux
        c += [[s + 0.3 + j * 0.5, "whip", -12] for j in range(3)]  # les extraits coupés s'envolent
        c += [[s + 0.9 + j * 0.5, "pop", -13] for j in range(3)]
    if k == "upload":
        c += [[t, "whip", -13] for t in _every(s, end, 1 / 0.7, 0.2)]  # fichiers qui partent
        c.append([s + 2.45, "progress", -8])  # barre d'envoi pleine

    # --- téléphones et écrans ---
    if k == "phones":
        d0 = 0.9 if o.get("v") == "wide" else 0.0
        if d0:
            c += [[s + 0.05, "play", -9], [s + d0, "whdown", -11]]  # la vidéo YouTube se replie
        c += [[s + d0 + j * 0.18, "slide", -10] for j in range(3)]
        c += [[s + d0 + 0.32 + j * 0.18, "pop", -10] for j in range(3)]
        if o.get("v") == "sub":
            c += [[t, "tick", -17] for t in _every(s, end, 1 / 3, 0.0)]  # le mot surligné avance
    if k == "player":
        c.append([s + 0.1, "play", -7])
        c += [[s + 0.3 + j * 0.45, "mouse", -11] for j in range(4)]  # coupes posées sur la timeline
        c.append([s + 2.4, "check", -9])
    if k == "postphone":
        c += [[s + 0.5, "slide", -9], [s + 0.95, "vibrate", -14]]
        c += [[s + 1.0 + j * 0.45, "heart", -9] for j in range(3)]
    if k == "share":
        c += [[s + 0.2 + j * 0.22, "send", -9] for j in range(3)]  # partages
        c += [[s + 0.7 + j * 0.22, "heart", -10] for j in range(3)]
    if k == "crowd":
        c += [[s + 0.1, "keyboard", -13], [s + 0.3, "footsteps", -10], [s + 1.7, "footsteps", -12]]
    if k == "grid":
        c += [[s + j * 0.12, "pop", -11] for j in range(6)]  # les miniatures se posent
        c += [[t, "mouse", -15] for t in _every(s, end, 1 / 1.6, 0.95)]  # le curseur passe de l'une à l'autre
    if k == "channel":
        c += [[s + 0.2 + j * 0.15, "pop", -11] for j in range(4)]
        c += [[s + 0.6, "slide", -14], [s + 1.35, "mouse", -5], [s + 1.42, "check", -7]]  # clic « S'abonner »

    # --- commerces ---
    if k == "resto" and len(at) == 3:
        c += [[at[0], "sizzle", -6]]  # « une assiette qui grésille »
        c += [[at[1], "bag", -6]]  # « une commande qui part »
        c += [[t, "pantoss", -8] for t in _every(at[2], end, 1 / 1.6, 0.0)]  # le chef fait sauter la poêle
    if k == "filmphone":
        c += [[s + 0.2, "recbeep", -8], [s + 0.5, "sizzle", -15]]
    if k == "beauty":
        c.append([s + 0.2, "recbeep", -10])
        c += [[t, "spray", -9] for t in _every(s, end, 1.25, 0.35)]  # brumisateur au rythme des étincelles
    if k == "coach":
        c.append([s + 0.15, "recbeep", -10])
        c += [[s + 0.2 + j * 0.6, "bloop", -9] for j in range(3)]  # bulles de conseils

    # --- méthode / graphisme ---
    if k == "pipeline" and len(at) == 3:
        c += [[at[0], "scissors", -4], [at[1] - 0.3, "slide", -11], [at[1], "sparkle", -8],
              [at[2] - 0.3, "slide", -11], [at[2] + 0.35, "whip", -8], [at[2] + 0.4, "send", -10]]
    if k == "dm":
        c += [[s + 0.2, "send", -7], [s + 0.75, "notif", -9], [s + 1.25, "keyboard", -15], [s + 2.0, "notif", -8]]
    if k == "quote":
        c += [[s + 0.4, "paper", -8], [s + 1.0, "stamp", -4]]
        c += [[t, "paper", -12] for t in _every(s, end, 1 / 0.6, 0.85 / 0.6)]  # la page se tourne
    if k == "review":
        c += [[s + 0.2 + j * 0.3, "mouse", -9] for j in range(3)]  # commentaires épinglés
        c += [[s + 1.2, "check", -7], [s + 1.7, "whip", -10]]
    if k == "designer":
        c += [[s + 0.05, "pencil", -8], [s + 1.3, "pencil", -11]]  # le stylet dessine
        c += [[t, "pop", -9] for t in at]
    return [x for x in c if x[0] < end]


VARIANTES = {"pop": ["pop2", "pop3"], "slide": ["slide2"], "thump": ["thump2"], "whip": ["whip2"],
             "mouse": ["mouse2"], "click": ["click2"], "tick": ["tick2"]}
OK = os.path.join(os.path.dirname(__file__), "..", "..", "reels", "_base", "sfx", "ok")


def build(R, scenes, props, scene_of):
    """Toutes les pistes d'effets d'un reel. scene_of[id] = (début, fin) de la scène d'une prop."""
    logo, cta = R["logo"], R["cta"]
    sfx = [[0.0, "impact", -4]]
    # changement de scène : un seul swoosh, varié d'une coupe à l'autre
    for j, (sid, (a, b)) in enumerate(list(scenes.items())[1:-1]):
        sfx.append([a - 0.1, TRANSITIONS[j % 4], -7])
    # sous-titres : coup sourd léger sur les mots en couleur
    for sc in R["scenes"]:
        for (y, size, ws) in sc["lines"]:
            for txt, t in ws:
                if txt.startswith("*") and t > 0.1:
                    sfx.append([t, "thump", -12])
    # apparition / départ du personnage 3D
    for a, b in R.get("charon", []):
        if a > 0.1:
            sfx.append([a - 0.05, "whup", -9])
        if b < R["dur"] - 0.3:
            sfx.append([b - 0.2, "whdown", -11])
    for o in props:
        t = o["type"]
        sc_end = scene_of.get(o["id"], (0, o.get("s", 0) + 3))[1]
        if t == "pill": sfx += [[o["s"] - 0.04, "slide", -12], [o["s"], "pop", -9]]
        if t == "phone": sfx += [[o["s"], "vibrate", -15], [o["s"] + 0.1, "play", -10]]
        if t == "clock":
            a = max(0.0, o["s"])
            sfx.append([a, "clocktick", -9, round(min(2.4, sc_end - a), 2)])  # tic-tac de l'horloge
        if t == "thumb" and o["s"] > 0:
            sfx.append([o["s"], "buzzer" if o.get("kind") == "bad" else "flash", -9])
        if t == "post": sfx += [[o["strike"], "marker", -5], [o["strike"] + 0.3, "buzzer", -12]]  # rayé au feutre
        if t == "dots": sfx += [[x, "check", -10] for x in o["at"]]
        if t == "vf": sfx.append([o["s"], "shutter", -8])
        if t == "week": sfx += [[o["s"] + 0.1 + j * 0.1, "click", -13] for j in range(5)]
        if t == "timeline":
            sfx.append([max(0.0, o["s"]), "filmreel", -14])
            if o.get("hl"):
                sfx += [[o["hl"] + j * 0.3, "pop", -10] for j in range(3)]
        if t == "sticker" and o.get("hit"):
            sfx.append([o["hit"], "thump", -8])
        if t == "illu":
            sfx += illu_cues(o, sc_end)
    # logo puis appel final
    sfx += [[logo["in"], "impact", -4], [round(logo["in"] + 0.18, 2), "shine", -9], [logo["dock"] - 0.05, "swoosh", -11],
            [cta["in"] - 0.1, "whip", -7], [cta["in"], "riser>", -14], [cta["type"], "typing", -7]]
    send = round(cta["type"] + 0.1 * len(R["kw"]) + 0.1, 2)
    sfx += [[send - 0.05, "mouse", -6], [send, "send", -6], [send + 0.1, "ding", -9]]
    sfx = [x for x in sfx if x[0] < R["dur"] - 0.1]
    # nettoyage : pas deux fois le même son à moins de 90 ms
    sfx = sorted([[round(max(0.0, x[0]), 2)] + x[1:] for x in sfx], key=lambda x: x[0])
    out, last = [], {}
    for x in sfx:
        if x[0] - last.get(x[1], -9) < 0.09:
            continue
        last[x[1]] = x[0]
        out.append(x)
    # variantes : les sons les plus fréquents alternent entre plusieurs prises (15/12)
    seen = {}
    for x in out:
        n = x[1].rstrip(">")
        vs = [v for v in VARIANTES.get(n, []) if os.path.exists(os.path.join(OK, v + ".wav"))]
        if vs:
            k = seen.get(n, 0); seen[n] = k + 1
            x[1] = ([n] + vs)[k % (len(vs) + 1)] + (">" if x[1].endswith(">") else "")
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
