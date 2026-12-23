#!/usr/bin/env python3
"""Public data + root layout -> ../public/data/family.json   (run by build_site.py)"""
import collections, hashlib, json, math, os, re, sys
import public_data as pd
HERE = os.path.dirname(os.path.abspath(__file__))
PLACES = json.load(open(os.path.join(HERE, "places.json"), encoding="utf-8"))

# people the graph keeps only as rejected or duplicate alternatives
SKIP = {"AA-ANASTAZIE-DOUBRAVOVA", "FS976947578"}
CHLUM = [(("SB_", "FS_", "FB_"), "Chlum u Svatého Jana"), (("HT_",), "Chlum u Štědré")]      # three villages called Chlum; the plain name is the one near Rakovník
UNPROVEN = {"MH232", "RB_HAVEL", "MU_MATEJ_1611", "MU_SALOMENA"}      # links that rest on trees or inference only
OVER = {"MH17": dict(birth_surname="Krajícová"), "MH232": dict(est=1750, nobirth=True)}

def place(s):
    if not s: return None
    t = s.replace("č.", "No.")
    R = [("Štědrá parish|Stiedra|Štědrá", None), ("Schl(ö|o)ssl|Schlössles|[Zz]ámecký mlýn|Castle Mill|Prohoř", "Prohoř"), ("Rabas|Buček|Spálený", "Buček"), ("Burnt Mill", "Líté"),
         ("Mozol", "Lomany"), ("Pobuda|Řemešín", "Řemešín"), ("Neuhof|Nový Dvůr", "Nový Dvůr"), ("Wabrinhof|Vavřín", "Vavřín"), ("Dorn|Lohof|Luhov", "Luhov"), ("Zwaindorf", "Mostky"),
         ("Hodina|Hodyně", "Hodyně"), ("Kis-J", "Malé Jacovce"), ("Dovor|Ujfalu", "Veľké Dvorany"), ("Lazy|Láz|Laz\\)", "Lazy pod Makytou"), ("Vidrn|Vydrn", "Vidrná"), ("Kolárovic", "Kolárovice"),
         ("Kumerau|Komárov", "Komárov"), ("Häusles", "Häusles"), ("Sohors|Žár", "Žár"), ("Sonnberg|Wolfersdorf|Žumberk", "Žumberk"), ("Prague|Praha|Podskal", "Praha"), ("Týnec", "Mariánský Týnec"),
         ("Pořešín", "Pořešín"), ("Lednice", "Lednice"), ("Lhota", "Lhota"), ("St Wenceslas", "Plasy"), ("Kuzmic", "Kuzmice"), ("Bedzany", "Veľké Bedzany"), ("Bytča", "Bytča"), ("Skoky", "Skoky")]
    if re.match(r"Chlum", t) and "Štědrá" in t: return "Chlum u Štědré"
    if re.match(r"Hvozd No\. 21|Hvozd.*Manětín", t): return "Hvozd u Manětína"
    if "parish; born at" in t: t = t.split("born at")[1]
    for rx, n in R:
        if n and re.search(rx, t): return n
    b = re.sub(r"\s+No\..*|,.*|\s*\(.*|\?$", "", t).strip()
    if b in PLACES: return b
    if b.startswith("Štědrá"): return "Štědrá"
    if "Štědrá" in t: return "Štědrá"
    return None

TR = [("miller|master of the mill|mlyn[aá]ř", "miller"), ("smith|farrier", "smith"), ("shepherd|herdsman", "shepherd"), ("headman|reeve|rychtář|mayor|magistrate|Richter", "headman"), ("baker|pekař", "baker"),
      ("steward|granar", "steward"), ("tinsmith", "smith"), ("carpenter", "carpenter"), ("wheelwright", "wheelwright"), ("cooper", "cooper"), ("weaver", "weaver"), ("tailor", "tailor"), ("shoemaker", "shoemaker"),
      ("mason|bricklayer", "mason"), ("brickmaker", "brickmaker"), ("innkeeper|beer", "innkeeper"), ("railway", "railwayman"), ("soldier|dragoon", "soldier"), ("gardener", "gardener"), ("burgher|councillor", "burgher"),
      ("farmer|hospodář|rolník|sedlák|peasant", "farmer"), ("cottager", "cottager"), ("labour|servant|lodger|Tag", "labourer"), ("factory|machine|fitter", "fitter")]
def trades(c, P, cl):
    out = []
    for k in cl[c]:
        for f, v in (P[k].get("other_fields") or {}).items():
            if not f.startswith("Occupation"): continue
            for rx, t in TR:
                if re.search(rx, v, re.I) and not (t == "miller" and "mill worker" in v) and t not in out: out.append(t)
    return out

def clean(s):
    return re.sub(r"\s*\([^)]*\)|,.*|\?", "", s or "").strip()

def export():
    G = pd.build(); P, cl, par, dep, kids = G["P"], G["cl"], G["par"], G["dep"], G["kids"]
    skip = {c for c in dep if set(cl[c]) & SKIP}
    # drop what hangs only from a skipped person
    pub = [c for c in G["pub"] if c not in skip]
    pubs = set(pub)
    par = {c: [p for p in par[c] if p not in skip] for c in dep}
    for c in pub:
        for k in cl[c]:
            o = OVER.get(k, {})
            if "est" in o: G["est"][c] = o["est"]
            if o.get("nobirth"): G["B"][c] = None
    size = {}
    def sz(c, seen=()):
        if c not in size: size[c] = 1 + sum(sz(p) for p in par[c])
        return size[c]
    # ---- horizontal order: father's side | child | mother's side, so that every child stands between its parents.
    # The name line is the taproot in the middle; the other great branches are placed left and right of it.
    root = G["root"]; order = []; placed = set()
    def walk(c, flip=False):
        ps = sorted(par[c], key=lambda p: G["sexes"][p] != "M")
        if flip: ps.reverse()
        left, right = (ps + [None, None])[:2]
        if left and left not in placed: walk(left, flip)
        if c not in placed: placed.add(c); order.append(c)
        if right and right not in placed: walk(right, flip)
    for k in pd.PRIVATE["branches_left_to_right"]: walk(next(c for c in dep if k in cl[c]))
    order = [c for c in order if c in pubs]
    idx = {c: i for i, c in enumerate(order)}
    # x: every person without public parents gets one slot; others stand at the middle of their parents
    slot = 0; x = {}
    for c in order:
        if not [p for p in par[c] if p in pubs and idx.get(p) is not None]: x[c] = slot; slot += 1
    for c in sorted(pub, key=lambda c: -dep[c]):
        ps = [x[p] for p in par[c] if p in x]
        if c not in x: x[c] = sum(ps) / len(ps) if ps else 0
    lo, hi = min(x.values()), max(x.values())
    ids = {c: i for i, c in enumerate(sorted(pub, key=lambda c: (dep[c], x[c], G["sexes"][c] or "", sorted(cl[c])[0])))}
    people = []
    for c in sorted(pub, key=ids.get):
        ks = sorted(cl[c]); get = lambda f: next((clean(P[k].get(f)) for k in ks if clean(P[k].get(f))), "")
        given, sur, born = get("given"), get("surname"), get("birth_surname")
        for k in ks: born = OVER.get(k, {}).get("birth_surname", born)
        name = (given + " " + (born or sur)).strip()
        unknown_maiden = G["sexes"][c] == "F" and not born
        if unknown_maiden: name = given or "?"
        given_kid = next((k for k in kids[c] if k in pubs), None)
        where = {}
        for kind, keys in (("b", ("birth", "christening", "baptism")), ("m", ("marriage",)), ("r", ("residence",)), ("d", ("death", "burial"))):
            if kind == "b" and any(OVER.get(k, {}).get("nobirth") for k in ks): continue
            for e in G["evs"](c, *keys):
                q = place(e.get("place"))
                if q == "Chlum": q = next((n for pre, n in CHLUM if any(k.startswith(pre) for k in ks)), q)
                if q and q in PLACES and PLACES[q]: where.setdefault(kind, q)
        pl = where.get("b") or where.get("r") or where.get("m") or where.get("d")
        approx = any(re.search(r"about|asi|kolem|circa|before|after", e.get("date") or "", re.I) for e in list(G["evs"](c, "birth", "christening"))[:1])
        name = name.replace("Mutínsk", "Mutinsk").replace("Joannis ", "Joannes "); sur = sur.replace("Mutínsk", "Mutinsk")
        rec = dict(i=hashlib.sha1(ks[0].encode()).hexdigest()[:6], n=name, s=G["sexes"][c], y=G["est"][c], x=round((x[c] - lo) / (hi - lo), 4), g=dep[c], w=size.get(c) or sz(c))
        if G["B"][c]: rec["b"] = G["B"][c]
        if approx: rec["ba"] = 1
        if G["D"][c]: rec["d"] = G["D"][c]
        rec["_s"] = "" if unknown_maiden else (born or sur).replace("Mutínsk", "Mutinsk")
        if unknown_maiden and sur: rec["h"] = sur; rec["nm"] = 1           # known only by her husband's name
        elif sur and born and G["sexes"][c] == "F" and sur != born: rec["h"] = sur
        if pl: rec["p"] = pl
        dp = where.get("d")
        if dp and dp != pl: rec["dp"] = dp
        t = trades(c, P, cl)
        if t: rec["t"] = t
        cs = [k for k in kids[c] if k in pubs]
        rec["c"] = [ids[k] for k in cs]
        if any((k, c) in G["hyp"] for k in kids[c]) or set(ks) & UNPROVEN: rec["q"] = 1
        rec["_k"] = ks
        people.append(rec)
    # the proven part: everything on the path below an unproven link is unproven too
    for r in people:
        i = r; 
        while True:
            if i.get("q"): r["u"] = 1; break
            if not i["c"]: break
            i = people[i["c"][0]]
    # name line
    i = next(r for r in people if pd.PRIVATE["name_line_starts_at"] in r["_k"])
    while i:
        i["L"] = 1; me = people.index(i)
        i = next((r for r in people if me in r["c"] and r["s"] == "M"), None)
    return people, G

if __name__ == "__main__":
    people, G = export()
    print(len(people), "people;", "no place", sum("p" not in r for r in people), "; unproven", sum("u" in r for r in people), "; dates estimated", sum("b" not in r for r in people))
    print("name line", [(r["n"], r.get("b"), r["y"], r["x"], r.get("u")) for r in people if r.get("L")])
    print(collections.Counter(t for r in people for t in r.get("t", [])).most_common())
    print("places", len({r["p"] for r in people if "p" in r}))
    print("top", [(r["n"], r["x"], r["w"]) for r in people if not r["c"]])
    un = collections.Counter(e["place"] for c in G["pub"] for k in ("birth", "christening", "marriage", "death", "burial", "residence") for e in G["evs"](c, k) if e.get("place") and not place(e["place"]))
    print("unplaced", un)
    print([r["n"] for r in people if not re.match(r"^[\w ]+$", r["n"])][:40])
    print("multi child", [(r["n"], r["c"]) for r in people if len(r["c"]) > 1][:10])
