#!/usr/bin/env python3
"""Chercher et télécharger des sons libres avec l'API Openverse (https://api.openverse.org/v1/audio/, sans clé).

  python3 openverse.py search "whoosh" [--commercial] [--n 10] [--length shortest,short] [--license cc0]
  python3 openverse.py get ID [--name whoosh_air] [--dest DOSSIER] [--commercial]

Limites de l'API sans clé, tenues par ce script : 20 recherches par minute, 200 par jour
(compteur dans ~/.cache/sons-openverse/quota.json). Chaque appel à l'API compte (recherche ou fiche d'un son).
Chaque son téléchargé reçoit sa ligne de crédit dans CREDITS.md, à côté du fichier.
"""
import argparse, json, os, re, sys, time, urllib.parse, urllib.request

API = "https://api.openverse.org/v1/audio/"
UA = "sons-openverse/1.0 (Claude Code skill)"
DEST = os.path.normpath(os.path.join(os.path.dirname(__file__), "..", "..", "..", "..",
                                     "instagram", "reels", "_base", "sfx", "openverse"))
QUOTA = os.path.expanduser("~/.cache/sons-openverse/quota.json")
COMMERCIAL_OK = {"cc0", "pdm", "by", "by-sa"}  # licences qui autorisent l'usage commercial


def quota():
    """Attend si 20 appels ont déjà eu lieu dans la minute ; refuse au-delà de 200 dans la journée."""
    os.makedirs(os.path.dirname(QUOTA), exist_ok=True)
    try:
        calls = json.load(open(QUOTA))
    except Exception:
        calls = []
    now = time.time()
    calls = [c for c in calls if now - c < 86400]
    if len(calls) >= 200:
        sys.exit("Limite de 200 appels sur 24 h atteinte : réessayer plus tard.")
    last_min = [c for c in calls if now - c < 60]
    if len(last_min) >= 20:
        wait = 60 - (now - min(last_min)) + 1
        print(f"(limite de 20 par minute : pause de {wait:.0f} s)", file=sys.stderr)
        time.sleep(wait)
    calls.append(time.time())
    json.dump(calls, open(QUOTA, "w"))
    return 200 - len(calls)


def api(url):
    left = quota()
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.load(r)
    except urllib.error.HTTPError as e:
        if e.code != 429:
            raise
        # l'API freine plus tôt que prévu : on attend le délai qu'elle indique (une seule nouvelle tentative)
        wait = int(e.headers.get("Retry-After") or 60)
        print(f"(l'API demande d'attendre {wait} s)", file=sys.stderr)
        if wait > 300:
            sys.exit(f"Openverse limite les appels : réessayer dans {wait // 60} min.")
        time.sleep(wait)
        quota()
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.load(r)
    print(f"(appels restants aujourd'hui : {left})", file=sys.stderr)
    return data


def search(a):
    p = {"q": a.query, "page_size": a.n}
    if a.commercial:
        p["license_type"] = "commercial"
    for k in ("license", "length", "extension", "source"):
        if getattr(a, k):
            p[k] = getattr(a, k)
    d = api(API + "?" + urllib.parse.urlencode(p))
    print(f"{d['result_count']} résultats pour « {a.query} »" + (" (usage commercial)" if a.commercial else ""))
    for r in d["results"]:
        dur = f"{(r.get('duration') or 0) / 1000:.1f} s"
        print(f"{r['id']}  {dur:>7}  {r['license']} {r.get('license_version') or ''}  {r['source']}  {r['title'][:60]}")


def slug(s):
    s = re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")
    return s[:40] or "son"


def get(a):
    r = api(API + a.id + "/")
    lic = r["license"]
    if a.commercial and lic not in COMMERCIAL_OK:
        sys.exit(f"Refusé : licence {lic}, pas utilisable commercialement.")
    dest = a.dest or DEST
    os.makedirs(dest, exist_ok=True)
    ext = (r.get("filetype") or os.path.splitext(urllib.parse.urlparse(r["url"]).path)[1].lstrip(".") or "mp3")
    name = (a.name or slug(r["title"])) + "_ov" + r["id"][:6] + "." + ext
    path = os.path.join(dest, name)
    req = urllib.request.Request(r["url"], headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as src, open(path, "wb") as out:
        out.write(src.read())
    credits = os.path.join(dest, "CREDITS.md")
    if not os.path.exists(credits):
        open(credits, "w").write("# Crédits des sons Openverse\n\n"
                                 "Un son CC BY ou CC BY-SA doit être crédité (par exemple dans la légende ou la description).\n"
                                 "Un son CC0 ou dans le domaine public ne l'exige pas ; la ligne est gardée pour la traçabilité.\n\n")
    lv = r.get("license_version") or ""
    must = "à créditer" if lic.startswith("by") else "crédit facultatif"
    line = (f"- `{name}` : « {r['title']} » par {r.get('creator') or 'auteur inconnu'}, "
            f"licence {lic.upper()} {lv} ({r.get('license_url') or ''}), source {r['source']} "
            f"({r.get('foreign_landing_url') or ''}) — {must}. Attribution : {r.get('attribution') or ''}\n")
    with open(credits, "a") as f:
        f.write(line)
    print(path)
    print(line.strip())


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("search"); s.add_argument("query"); s.add_argument("--n", type=int, default=10)
    s.add_argument("--commercial", action="store_true"); s.add_argument("--license"); s.add_argument("--length")
    s.add_argument("--extension"); s.add_argument("--source")
    g = sp.add_parser("get"); g.add_argument("id"); g.add_argument("--name"); g.add_argument("--dest")
    g.add_argument("--commercial", action="store_true")
    a = ap.parse_args()
    {"search": search, "get": get}[a.cmd](a)


if __name__ == "__main__":
    main()
