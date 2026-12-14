"""Génère motion/reel.html et sfx.json de chaque reel de la série 2 à partir de specs.py.
Usage (depuis la racine du dépôt) : python3 instagram/serie2/_commun/gen.py [dossier ...]
Mots : (texte, temps) ; un texte qui commence par * est en dégradé fuchsia -> abricot.
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from specs import REELS
import layout3d

HERE = os.path.dirname(os.path.abspath(__file__))
SERIE = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(SERIE))
site = open(os.path.join(ROOT, "public/index.html")).read()
ICON_DEFS = re.search(r"<defs>(.*?)</defs>", site, re.S).group(1)

CSS = """
.row { position: absolute; left: 0; right: 0; display: flex; justify-content: center; gap: 34px; }
.row .pill { position: relative; font-size: 58px; padding: 22px 40px; }
.row .pill.gp { background: linear-gradient(100deg, rgba(255,47,142,.9), rgba(255,156,85,.9)); border-color: transparent; }
.ic { position: relative; width: 190px; height: 190px; border-radius: 44px; display: grid; place-items: center; opacity: 0;
  background: linear-gradient(160deg, rgba(47,43,255,.5), rgba(14,16,48,.92)); border: 2px solid rgba(140,150,255,.35); box-shadow: 0 20px 60px rgba(0,0,0,.5); }
.ic svg { width: 100px; height: 100px; fill: #fff; }
.phone { position: absolute; left: 50%; width: 380px; height: 676px; margin-left: -190px; border-radius: 46px; border: 6px solid rgba(255,255,255,.95);
  background: #000; box-shadow: 0 0 90px rgba(47,43,255,.7), 0 0 0 14px rgba(47,43,255,.15); opacity: 0; overflow: hidden; }
.phone img { position: absolute; left: 0; top: 0; width: 368px; height: 664px; object-fit: cover; opacity: 0; }
.clock { position: absolute; left: 0; right: 0; text-align: center; opacity: 0; }
.clock .d { font: 800 230px/1 "Nunito"; letter-spacing: .02em; font-variant-numeric: tabular-nums; text-shadow: 0 0 60px rgba(47,43,255,.9); }
.clock .t { display: inline-block; margin-top: 18px; padding: 14px 30px; border-radius: 999px; font: 800 38px/1 "Nunito"; letter-spacing: .14em; background: rgba(255,47,85,.18); border: 2px solid rgba(255,47,85,.6); color: #ff8fa5; }
.tl { position: absolute; left: 110px; right: 110px; height: 200px; opacity: 0; }
.tl .lab { font: 800 38px/1 "Nunito"; letter-spacing: .12em; color: rgba(255,255,255,.75); display: flex; justify-content: space-between; }
.tl .lab b { color: #ff5a7a; }
.tl .track { position: absolute; left: 0; right: 0; top: 70px; height: 40px; border-radius: 20px; background: rgba(255,255,255,.12); overflow: hidden; }
.tl .fill { position: absolute; inset: 0; background: linear-gradient(90deg, #2f2bff, #6f6bff); transform-origin: left center; }
.tl .hl { position: absolute; top: 50px; height: 80px; width: 60px; border-radius: 14px; background: linear-gradient(180deg, #ff2f8e, #ff9c55); box-shadow: 0 0 30px rgba(255,47,142,.9); opacity: 0; }
.vf { position: absolute; left: 50%; width: 440px; height: 600px; margin-left: -220px; opacity: 0; }
.vf .c { position: absolute; width: 80px; height: 80px; border-color: #fff; border-style: solid; border-width: 0; }
.vf .tl_ { left: 0; top: 0; border-top-width: 8px; border-left-width: 8px; border-radius: 18px 0 0 0; }
.vf .tr { right: 0; top: 0; border-top-width: 8px; border-right-width: 8px; border-radius: 0 18px 0 0; }
.vf .bl { left: 0; bottom: 0; border-bottom-width: 8px; border-left-width: 8px; border-radius: 0 0 0 18px; }
.vf .br { right: 0; bottom: 0; border-bottom-width: 8px; border-right-width: 8px; border-radius: 0 0 18px 0; }
.vf .rec { position: absolute; left: 50%; top: 40px; transform: translateX(-50%); display: flex; align-items: center; gap: 14px; font: 800 40px/1 "Nunito"; letter-spacing: .1em; }
.vf .rec i { width: 30px; height: 30px; border-radius: 50%; background: #ff2f55; box-shadow: 0 0 20px #ff2f55; }
.vf .time { position: absolute; left: 0; right: 0; bottom: 40px; text-align: center; font: 800 46px/1 "Nunito"; font-variant-numeric: tabular-nums; }
.week { position: absolute; left: 140px; right: 140px; display: flex; justify-content: space-between; opacity: 0; }
.week div { width: 96px; text-align: center; font: 800 36px/1 "Nunito"; color: rgba(255,255,255,.7); }
.week i { display: block; width: 74px; height: 74px; margin: 18px auto 0; border-radius: 20px; border: 3px solid rgba(255,255,255,.3); }
.post { position: absolute; left: 190px; right: 190px; height: 330px; padding: 40px; border-radius: 28px; background: rgba(255,255,255,.08); border: 2px solid rgba(255,255,255,.22); opacity: 0; }
.post .who { display: flex; align-items: center; gap: 20px; margin-bottom: 34px; } .post .who i { width: 70px; height: 70px; border-radius: 50%; background: rgba(255,255,255,.3); } .post .who b { width: 220px; height: 22px; border-radius: 11px; background: rgba(255,255,255,.35); }
.post .ln { height: 22px; border-radius: 11px; background: rgba(255,255,255,.22); margin-bottom: 22px; }
.post .strike { position: absolute; left: -30px; right: -30px; top: 50%; height: 14px; border-radius: 7px; background: var(--grad); box-shadow: 0 0 30px rgba(255,47,142,.9); transform-origin: left center; transform: scaleX(0) rotate(-8deg); }
.thumb { position: absolute; left: 140px; right: 140px; height: 450px; border-radius: 30px; overflow: hidden; opacity: 0; border: 4px solid rgba(255,255,255,.85); box-shadow: 0 30px 80px rgba(0,0,0,.6); }
.thumb.good { background: radial-gradient(circle at 75% 40%, #ff9c55 0, #ff2f8e 30%, #2f2bff 70%, #0b0c2a 100%); }
.thumb.good .tt { position: absolute; left: 40px; top: 60px; width: 470px; font: 800 96px/.95 "Bricolage"; font-stretch: 80%; text-shadow: 0 6px 0 #05060d, 0 0 40px rgba(0,0,0,.6); }
.thumb.good .face { position: absolute; right: 50px; bottom: 0; width: 230px; height: 300px; border-radius: 115px 115px 0 0; background: rgba(5,6,13,.85); }
.thumb.bad { background: linear-gradient(135deg, #5b5f6e, #3a3d48); filter: blur(5px) saturate(.4); }
.thumb.bad .tt { position: absolute; left: 30px; top: 40px; font: 600 30px/1.1 sans-serif; color: #c8c8c8; width: 300px; }
.thumb .tm { position: absolute; right: 18px; bottom: 16px; padding: 6px 12px; border-radius: 8px; background: rgba(0,0,0,.8); font: 800 30px/1 "Nunito"; filter: none; }
.dots { position: absolute; left: 50%; margin-left: -230px; width: 460px; display: flex; gap: 20px; opacity: 0; }
.dots span { flex: 1; height: 14px; border-radius: 7px; background: rgba(255,255,255,.18); overflow: hidden; position: relative; }
.dots em { position: absolute; inset: 0; background: var(--grad); transform-origin: left center; transform: scaleX(0); }
.sticker { position: absolute; left: 50%; width: 1000px; height: 1026px; margin-left: -500px; transform-origin: 50% 100%;
  filter: drop-shadow(0 18px 40px rgba(0,0,0,.6)) drop-shadow(0 0 50px rgba(47,43,255,.55)); }
.sticker img { width: 100%; height: 100%; display: block; }
.illu { position: absolute; left: 40px; width: 1000px; height: 720px; transform-origin: 50% 0; opacity: 0; filter: drop-shadow(0 0 28px rgba(47,43,255,.35)); }
.illu > svg { display: block; overflow: visible; }
.illu svg svg { overflow: hidden; }
.row.wrap { flex-wrap: wrap; gap: 22px; padding: 0 60px; }
.row.wrap .pill { font-size: 46px; padding: 16px 30px; }
.line { filter: drop-shadow(0 4px 12px rgba(5,6,13,.95)) drop-shadow(0 0 3px rgba(5,6,13,.9)); }
.ptag { position: absolute; left: 0; right: 0; text-align: center; font: 800 42px/1 "Nunito"; letter-spacing: .12em; text-transform: uppercase; color: #c9cdff; }
"""


def words_html(ws):
    out = []
    for txt, s in ws:
        g = txt.startswith("*")
        txt = txt.lstrip("*")
        out.append(f'<span class="w{" g" if g else ""}" data-s="{s:.2f}">{txt} </span>')
    out[-1] = out[-1].replace(" </span>", "</span>")
    return "".join(out)


def prop_html(o):
    t, i = o["type"], o["id"]
    y = o.get("y", 0)
    if t == "illu":
        return f'<div class="illu" id="{i}" style="top:{y}px"></div>'
    if t == "pills" and o.get("row_y"):
        return f'<div class="row wrap" style="top:{o["row_y"]}px">' + "".join(f'<div class="pill{" gp" if lab.startswith("*") else ""}" id="{i}{k}">{lab.lstrip("*")}</div>' for k, (lab, s, yy) in enumerate(o["items"])) + "</div>"
    if t == "pills":
        return "".join(f'<div class="row" style="top:{yy}px"><div class="pill{" gp" if lab.startswith("*") else ""}" id="{i}{k}">{lab.lstrip("*")}</div></div>' for k, (lab, s, yy) in enumerate(o["items"]))
    if t == "icons":
        cards = "".join(f'<div class="ic" id="{i}{k}"><svg viewBox="0 0 24 24"><use href="#ic-{ic}"/></svg></div>' for k, (ic, s) in enumerate(o["items"]))
        return f'<div class="row" style="top:{y}px">{cards}</div>'
    if t == "phone":
        imgs = "".join(f'<img src="{o["src"]}/f{k:02d}.jpg" alt="">' for k in range(1, o["n"] + 1))
        return f'<div class="phone" id="{i}" style="top:{y}px">{imgs}</div>' + (f'<div class="line tag ptag" style="top:{y+700}px"><span class="w" data-s="{o["tag_s"]:.2f}">{o["tag"]}</span></div>' if o.get("tag") else "")
    if t == "clock":
        tag = f'<br><span class="t">{o["tag"]}</span>' if o.get("tag") else ""
        return f'<div class="clock" id="{i}" style="top:{y}px"><div class="d"></div>{tag}</div>'
    if t == "timeline":
        hls = "".join(f'<i class="hl" style="left:{x}%"></i>' for x in o.get("hlx", []))
        return f'<div class="tl" id="{i}" style="top:{y}px"><div class="lab"><span>{o["left"]}</span><b>{o["right"]}</b></div><div class="track"><div class="fill"></div></div>{hls}</div>'
    if t == "vf":
        return f'<div class="vf" id="{i}" style="top:{y}px;{o.get("style","")}"><i class="c tl_"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i><div class="rec"><i></i>REC</div><div class="time">00:00</div></div>'
    if t == "week":
        days = "".join(f"<div>{d}<i></i></div>" for d in "LMMJVSD")
        return f'<div class="week" id="{i}" style="top:{y}px">{days}</div>'
    if t == "post":
        return f'<div class="post" id="{i}" style="top:{y}px"><div class="who"><i></i><b></b></div><div class="ln"></div><div class="ln" style="width:85%"></div><div class="ln" style="width:60%"></div><div class="strike"></div></div>'
    if t == "thumb":
        if o["kind"] == "good":
            inner = f'<div class="tt">{o["title"]}</div><div class="face"></div><div class="tm">12:04</div>'
        else:
            inner = '<div class="tt">vlog du jour partie 3 final (vraiment)</div><div class="tm">12:04</div>'
        return f'<div class="thumb {o["kind"]}" id="{i}" style="top:{y}px">{inner}</div>'
    if t == "dots":
        return f'<div class="dots" id="{i}" style="top:{y}px">' + "<span><em></em></span>" * len(o["at"]) + "</div>"
    if t == "sticker":
        return f'<div class="sticker" id="{i}" style="top:{y}px"><img src="../../../../public/assets/stickers/lucia-jason.webp" alt=""></div>'
    raise ValueError(t)


def prop_js(o):
    t, i = o["type"], o["id"]
    if t == "pills" and o.get("row_y"):
        return [dict(type="pill", id=f"{i}{k}", s=s, dy=60) for k, (lab, s, yy) in enumerate(o["items"])]
    if t == "pills":
        return [dict(type="pill", id=f"{i}{k}", s=s, dx=(150 if k % 2 else -150)) for k, (lab, s, yy) in enumerate(o["items"])]
    if t == "icons":
        return [dict(type="pill", id=f"{i}{k}", s=s, dy=120) for k, (ic, s) in enumerate(o["items"])]
    keep = {k: v for k, v in o.items() if k not in ("items",)}
    return [keep]


def build(d, R):
    layout3d.apply(d, R)
    scenes, sc_html, props, css = {}, [], [], []
    start = 0.0
    for k, sc in enumerate(R["scenes"]):
        sid = f"s{k}"
        end = sc["end"]
        scenes[sid] = [start, end]
        h = []
        for p_ in sc.get("props", []):
            h.append(prop_html(p_))
            props += prop_js(p_)
        for (y, size, ws) in sc["lines"]:
            h.append(f'<div class="line" style="top:{y}px;font-size:{size}px">{words_html(ws)}</div>')
        sc_html.append(f'<div class="scene" id="{sid}">' + "".join(h) + "</div>")
        start = end
    cta = R["cta"]
    scenes["sZ"] = [cta["in"], 99]
    sc_html.append('<div class="scene" id="sZ"><div id="comment"><div class="q">Écrivez en DM</div><div class="box"><div class="av"></div><div class="txt"><span id="typed"></span><span class="caret" id="caret"></span></div><div class="send" id="send">Envoyer</div></div></div></div>')
    logo = R["logo"]
    hits = sorted(set([0.0, logo["in"], cta["in"]] + R.get("hits", [])))
    reel = dict(hookEnd=R["hook"], scenes=scenes, hits=hits, sweeps=[logo["in"] + 0.15, cta["in"] + 0.1], logo=logo,
                cta=dict(cta, word=R["kw"]))
    html = f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Série 2 · {d}</title>
<link rel="stylesheet" href="../../../reels/_base/base.css">
<style>{CSS}</style>
</head>
<body>
<div id="stage">
{chr(10).join(sc_html)}
</div>
<svg width="0" height="0" style="position:absolute"><defs>{ICON_DEFS}</defs></svg>
<script src="../../_commun/props.js"></script>
<script>
const PROPS = {json.dumps(props, ensure_ascii=False)};
window.REEL = Object.assign({json.dumps(reel, ensure_ascii=False)}, {{
  custom(t) {{ for (const o of PROPS) PROP[o.type](t, o); }},
}});
</script>
<script src="../../_commun/illus.js"></script>
<script src="../../../reels/_base/base.js"></script>
</body>
</html>
"""
    os.makedirs(os.path.join(SERIE, d, "motion"), exist_ok=True)
    open(os.path.join(SERIE, d, "motion", "reel.html"), "w").write(html)
    # effets sonores
    sfx = [[0.0, "impact", -5]]
    for sid, (a, b) in list(scenes.items())[1:-1]:
        sfx.append([round(a - 0.05, 2), "whoosh", -14])
    for o in props:
        if o["type"] == "pill": sfx.append([o["s"], "pop", -9])
        if o["type"] == "phone": sfx.append([o["s"], "shine", -12])
        if o["type"] == "clock" and o["s"] > 0: sfx.append([o["s"], "tick", -13])
        if o["type"] == "thumb" and o["s"] > 0: sfx.append([o["s"], "glitch" if o.get("kind") == "bad" else "pop", -12])
        if o["type"] == "post": sfx.append([o["strike"], "cut", -8])
        if o["type"] == "dots": sfx += [[x, "tick", -14] for x in o["at"]]
        if o["type"] == "vf": sfx.append([o["s"], "cut", -10])
        if o["type"] == "illu":
            sfx.append([round(o["s"], 2), "pop", -11])
            sfx += [[round(x, 2), "pop", -12] for x in o.get("at", [])[1:]]
            if o.get("s2"): sfx.append([round(o["s2"], 2), "shine", -10])
    sfx += [[logo["in"], "impact", -5], [round(logo["in"] + 0.18, 2), "shine", -9], [logo["dock"], "whoosh", -15],
            [cta["in"], "riser>", -15], [cta["type"], "typing", -8], [round(cta["type"] + 0.1 * len(R["kw"]) + 0.1, 2), "ding", -10]]
    sfx.sort(key=lambda x: x[0])
    json.dump(sfx, open(os.path.join(SERIE, d, "sfx.json"), "w"))
    open(os.path.join(SERIE, d, "script.txt"), "w").write(R["script"] + "\n")
    print("ok", d, "durée", R["dur"])


if __name__ == "__main__":
    for d, R in REELS.items():
        if len(sys.argv) > 1 and d not in sys.argv[1:]:
            continue
        build(d, R)
