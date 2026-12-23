#!/usr/bin/env python3
"""Refuses to pass if anything private is in ../public. Run after every build, before every publish."""
import json, os, re, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.normpath(os.path.join(HERE, "..", "public")); sys.path.insert(0, HERE)
import public_data as pd
flat = lambda s: unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower()
bad, warn = [], []
files = {os.path.relpath(os.path.join(r, f), PUB): os.path.join(r, f) for r, _, fs in os.walk(PUB) for f in fs if ".git" not in os.path.relpath(r, PUB).split(os.sep)}
ok = re.compile(r"\.(html|css|js|svg|woff2|txt|png)$|^CNAME$|^\.nojekyll$")
bad += [f"file that does not belong on the site: {n}" for n in files if not ok.search(n)]
text = {n: open(p, encoding="utf-8").read() for n, p in files.items() if not n.endswith((".woff2", ".png"))}
G = pd.build(); P, cl = G["P"], G["cl"]; pub = set(G["pub"])
# 1. every person in the data must pass the rule by themselves
D = json.loads(text["assets/family.js"][len("window.FAM="):-1]); Y = D["ground"] + 100
for p in D["people"]:
    b, d = p.get("b"), p.get("d")
    if b and b > Y - 100 or p["y"] > Y - 100: bad.append(f"born less than 100 years ago: {p['n']} {b or p['y']}")
    if d and d > Y - 30: bad.append(f"died less than 30 years ago: {p['n']} {d}")
    if not d and p["y"] > Y - 110: bad.append(f"no death date and younger than 110 years: {p['n']} {p['y']}")
    extra = set(p) - set("i n s y x g w b ba d h nm p dp t c q qc u L".split())      # qc: which of the links in c are not proven
    if extra: bad.append(f"unexpected field {extra} for {p['n']}")
# 2. names of everybody who is not public, in every spelling the graph has
public_names = {flat(p["n"]) for p in D["people"]} | {flat((p["n"].split()[0]) + " " + p["h"]) for p in D["people"] if p.get("h")}
priv = set()
def year(q, *ks): return next((int(m.group(1)) for k in ks for e in (q.get("events") or {}).get(k) or [] for m in [re.search(r"\b(1[5-9]\d\d|20\d\d)\b", str(e.get("date") or ""))] if m), None)
for J in pd.PRIVATE["more_graphs_to_check"]:
    J = os.path.join(pd.GRAPH, J)
    j = json.load(open(J, encoding="utf-8"))["people"]; P = {**(j if isinstance(j, dict) else {p["key"]: p for p in j}), **P}
hidden = {k for c in G["dep"] if c not in pub for k in cl[c]}
for k, q in P.items():
    if k in hidden or q.get("private") or (year(q, "birth", "christening") or 0) > Y - 100 or (year(q, "marriage") or 0) > Y - 75 or (year(q, "death", "burial") or 0) > Y - 30:
        for s in {q.get("display_name") or "", f"{q.get('given') or ''} {q.get('surname') or ''}", f"{q.get('given') or ''} {q.get('birth_surname') or ''}"}:
            s = flat(re.sub(r"\([^)]*\)", "", s)).strip(); s = re.sub(r"\s+", " ", s)
            if len(s.split()) >= 2 and s not in public_names: priv.add(s)
private_words = [w.strip() for w in open(os.path.join(HERE, "private_words.txt"), encoding="utf-8") if w.strip() and not w.startswith("#")]
for n, t in text.items():
    f = re.sub(r"\s+", " ", flat(re.sub(r"<[^>]+>", " ", t)))
    for s in priv:
        if re.search(r"\b" + re.escape(s) + r"\b", f): bad.append(f"private name in {n}: {s}")
    for w in private_words:
        if re.search(r"\b" + re.escape(flat(w)), f): bad.append(f"private word in {n}: {w}")
    cfg = json.load(open(os.path.join(HERE, "config.json"))); mails = set(re.findall(r"[\w.+-]+@[\w-]+\.[\w.]+", t)) - {cfg["contact_email"]}
    if mails: bad.append(f"e-mail address in {n}: {mails}")
    if re.search(r"/Users/|round3|agent_reports|familysearch\.org/|myheritage", t, re.I): bad.append(f"internal path or link in {n}")
    ext = [u for u in re.findall(r"""(?:src|href)=["'](https?://[^"']+)|url\((https?://[^)]+)""", t) for u in u if u and not u.startswith(cfg["url"])]
    if ext: bad.append(f"loads or links to another server in {n}: {ext[:3]}")
    if "data-todo" in t: warn.append(f"{n}: the contact address is not set (contact_email in build/config.json)")
print(f"{len(files)} files, {len(D['people'])} people, {len(priv)} private names and {len(private_words)} private words searched for")
for w in warn: print("STILL TO DO:", w)
for b in sorted(set(bad)): print("PROBLEM:", b)
print("NOT READY TO PUBLISH" if bad else "Privacy check passed" + (", but see the open point above." if warn else "."))
sys.exit(1 if bad else 0)
