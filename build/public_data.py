#!/usr/bin/env python3
"""Makes the public data set for hrosso.com from the private family graph.

THE RULE follows the Czech law on registers (births open after 100 years, deaths after 30): a person is public
only if they were born at least 100 years ago AND died at least 30 years ago. With no death date they must have
been born (or be estimated to have been born) at least 110 years ago. Everyone else is left out completely:
no name, no year, no place, not even an anonymous record. Only the direct ancestors of the root are used, so
collateral relatives and living cousins never enter this file. Free-text notes are never copied.
"""
import collections, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
PRIVATE = json.load(open(os.path.join(HERE, "private.json"), encoding="utf-8"))      # not in git, see README.md
GRAPH = os.path.join(HERE, PRIVATE["graph"])
sys.path.insert(0, GRAPH)
import build_graph as bg
THIS_YEAR = 2026
OPEN_BEFORE = THIS_YEAR - 100

def load():
    d = json.load(open(os.path.join(GRAPH, "rodina.json"), encoding="utf-8"))
    P, R = d["people"], d["relations"]
    P = P if isinstance(P, dict) else {p["key"]: p for p in P}
    return P, R

def build():
    P, R = load()
    cid, cl = bg.cluster_people(P, R)
    par = bg.relation_maps(R, cid)[0]
    root = cid[PRIVATE["root"]]
    hyp = set()
    solid = set()
    for r in R:
        if r["type"] != "parent": continue
        e = (cid.get(r["b"]), cid.get(r["a"]))
        (hyp if r.get("hypothesis") else solid).add(e)
    hyp -= solid
    dep, q, kids = {root: 0}, [root], collections.defaultdict(list)
    for c in q:
        for p in par[c]:
            kids[p].append(c)
            if p not in dep: dep[p] = dep[c] + 1; q.append(p)
    def evs(c, *ks):
        for k in ks:
            for m in cl[c]:
                for e in P[m].get("events", {}).get(k, []) or []: yield e
    def year(c, *ks):
        for e in evs(c, *ks):
            y = bg.year_of(e.get("date") or "")
            if y: return y
    B = {c: year(c, "birth", "christening", "baptism") for c in dep}
    D = {c: year(c, "death", "burial") for c in dep}
    M = {c: year(c, "marriage") for c in dep}
    sexes = {c: next((P[m].get("sex") for m in cl[c] if P[m].get("sex")), None) for c in dep}
    est = {}
    for c in sorted(dep, key=lambda c: dep[c]):          # children first
        if B[c]: est[c] = B[c]; continue
        g = []
        kb = [est[k] for k in kids[c] if k in est]
        if kb: g.append(min(kb) - (32 if sexes[c] == "M" else 28))
        if M[c]: g.append(M[c] - (27 if sexes[c] == "M" else 23))
        est[c] = min(g) if g else None
    def public(c):
        if D[c] and D[c] > THIS_YEAR - 30: return False
        b = B[c] or est[c]
        return b is not None and b <= (OPEN_BEFORE if D[c] else THIS_YEAR - 110)
    pub = [c for c in dep if public(c)]
    return dict(P=P, cl=cl, par=par, dep=dep, kids=kids, B=B, D=D, M=M, est=est, sexes=sexes, pub=pub, root=root, hyp=hyp, evs=evs, cid=cid)

if __name__ == "__main__":
    G = build(); P, cl = G["P"], G["cl"]
    print("ancestors", len(G["dep"]) - 1, "public", len(G["pub"]), "private", len(G["dep"]) - len(G["pub"]))
    for c in sorted(set(G["dep"]) - set(G["pub"]), key=lambda c: G["dep"][c]):
        print("  private", G["dep"][c], [P[m]["display_name"] for m in cl[c]][:1], G["B"][c], G["D"][c], G["est"][c])
    print("top public", [(P[sorted(cl[c])[0]]["display_name"], G["B"][c], G["D"][c]) for c in G["pub"] if any(k not in G["pub"] for k in G["kids"][c])])
    print("est earliest", min(G["est"][c] for c in G["pub"]))
    bad = [(P[sorted(cl[c])[0]]["display_name"], G["est"][c], [G["est"][k] for k in G["kids"][c]]) for c in G["pub"] if any(not 14 <= G["est"][k] - G["est"][c] <= 75 for k in G["kids"][c])]
    print("odd ages", bad)
