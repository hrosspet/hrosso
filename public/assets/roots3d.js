/* The family tree in three dimensions. Left-right and front-back are the real map, down is time. Plain WebGL, no libraries.
   Below the ground: a root goes down at the village where somebody was born (family.js).
   Above the ground: a branch reaches out over the town where people live now (living.js; without that file the tree is only a tree). */
(function () {
  "use strict";
  var D = window.FAM, M = window.MAP, U = window.UI, P = D.people, K = 1.75, AX = M.tree[0], AZ = M.tree[1], FOV = 34 * Math.PI / 180;
  var cv = document.getElementById("gl"), ov = document.getElementById("over"), g2 = ov.getContext("2d"), gl = cv.getContext("webgl", { antialias: true, alpha: false });
  if (!gl || !gl.getExtension("OES_element_index_uint")) { document.getElementById("no3d").hidden = false; return; }
  var A = window.LIVING && window.LIVING.people || [], NP = P.length, NA = A.length; // people have one numbering: first the ancestors, then the people above the ground, then the pieces of wood
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches, touch = matchMedia("(hover:none)").matches;
  var PEAR = [.95, .83, .30], BARK = [.56, .46, .31], ROOT = [.93, .88, .75];
  function rnd(i) { var s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }
  function mix3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function hex(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }
  function Y(year) { return (year - D.ground) * K; }

  // ---- where everybody stands: at their village, one beside the other; a line that stays in a village goes straight down
  var parents = P.map(function () { return []; }); P.forEach(function (p, i) { p.c.forEach(function (c) { parents[c].push(i); }); });
  var pos = [], off = [], vil = [], cnt = {};
  P.forEach(function (p, i) {
    var q = p, n = 0; while (q && !q.p && n++ < 20) q = q.c.length ? P[q.c[0]] : null; var v = vil[i] = q ? q.p : null, c = p.c[0], heir = false;
    if (c != null && vil[c] === v) { var ps = parents[c].slice().sort(function (a, b) { return (P[b].L ? 999 : P[b].w) - (P[a].L ? 999 : P[a].w); }); heir = ps[0] === i; }
    if (heir) off[i] = [off[c][0] + (rnd(i) - .5) * 1.6, off[c][1] + (rnd(i + 50) - .5) * 1.6];
    else { var k = cnt[v] = (cnt[v] || 0) + 1, r = 3 * Math.sqrt(k), a = k * 2.39996; off[i] = [Math.cos(a) * r, Math.sin(a) * r]; }
    var m = v ? D.places[v] : [AX + (rnd(i) - .5) * 90, AZ + 30 + rnd(i + 9) * 40]; pos[i] = [m[0] - AX + off[i][0], Y(p.y), m[1] - AZ + off[i][1]];
  });

  // ---- geometry
  var V = [], N = [], C = [], I = [], B = [], F = [], n0 = 0; // position, normal, colour, person, bark (direction round the root, distance along it, strength), indices
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function norm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function ease(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function wob(x, s) { var i = Math.floor(x), f = ease(0, 1, x - i); return (rnd(i + s) * (1 - f) + rnd(i + 1 + s) * f) * 2 - 1; } // smooth random line between -1 and 1
  // skin (optional): a, z = the first or last ring lies level, so that two roots meet without a gap, k = strength of the bark pattern, tw(s) = how far the section has turned after the distance s, m(a, s, t, n) = [radius factor, brightness]
  function tube(pts, rad, col, id, sides, skin) {
    var base = n0, u = null, s = 0, L = pts.length - 1, k = skin ? skin.k : 0, m = skin && skin.m;
    pts.forEach(function (p, i) {
      if (i) s += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1], p[2] - pts[i - 1][2]);
      var t = norm(sub(pts[Math.min(L, i + 1)], pts[Math.max(0, i - 1)])); if (!u) u = norm(cross(t, Math.abs(t[1]) > .8 ? [1, 0, 0] : [0, 1, 0]));
      if (m) { var up1 = Math.max(skin.z ? 1 - (L - i) * .28 : 0, skin.a ? 1 - i * .28 : 0); if (up1 > 0) t = norm(mix3(t, [0, -1, 0], up1)); }
      var w = cross(t, u); u = norm(cross(w, t)); w = norm(cross(t, u)); var r = rad(i / L), c = col(p, i / L), tw = m ? skin.tw(s) : 0;
      for (var q = 0; q < sides; q++) {
        var a = q / sides * 6.28319, x = Math.cos(a + tw), y = Math.sin(a + tw), n = [u[0] * x + w[0] * y, u[1] * x + w[1] * y, u[2] * x + w[2] * y], f = m ? m(a, s, i / L, n) : [1, 1];
        V.push(p[0] + n[0] * r * f[0], p[1] + n[1] * r * f[0], p[2] + n[2] * r * f[0]); N.push(n[0], n[1], n[2]); C.push(c[0] * f[1], c[1] * f[1], c[2] * f[1]); B.push(Math.cos(a), Math.sin(a), s, k); I.push(typeof id === "function" ? id(i / L) : id); n0++;
      }
      if (i) for (q = 0; q < sides; q++) { var a0 = base + (i - 1) * sides + q, a1 = base + (i - 1) * sides + (q + 1) % sides; F.push(a0, a1, a0 + sides, a1, a1 + sides, a0 + sides); }
    });
    if (m) for (var i = skin.a ? 1 : 0; i <= (skin.z ? L - 1 : L); i++) for (var q = 0; q < sides; q++) { // the real normals of the ridged surface
      var o = base + i * sides, g = function (v) { return [V[v * 3], V[v * 3 + 1], V[v * 3 + 2]]; }, b = (o + q) * 3, e = norm(cross(sub(g(o + (q + 1) % sides), g(o + (q + sides - 1) % sides)), sub(g(base + Math.min(L, i + 1) * sides + q), g(base + Math.max(0, i - 1) * sides + q))));
      if (e[0] * N[b] + e[1] * N[b + 1] + e[2] * N[b + 2] < 0) e = [-e[0], -e[1], -e[2]]; N[b] = e[0]; N[b + 1] = e[1]; N[b + 2] = e[2];
    }
  }
  // the skin of a thick root: a few grooves run along it, wind round it, open and close; it swells and flattens, and beside the trunk it stands on edge
  function gnarl(id, amt, turn, foot) {
    var g = [0, 1, 2, 3, 4].map(function (j) { return (j + .62 * rnd(id * 7 + j + 2000)) / 5 * 6.28319; }), S = id * 100;
    return { k: Math.min(1, amt * 1.3), tw: function (s) { return s * turn + .5 * wob(s / 26, S + 3000); }, m: function (a, s, t, n) {
      var d = 0, e = amt * (1 - .9 * ease(.8, 1, t)) * (foot ? 1 : .1 + .9 * ease(0, .2, t)); g.forEach(function (q, j) { var w = Math.abs(a - q); w = Math.min(w, 6.28319 - w) / .34; d += Math.max(0, .5 + .75 * wob(s / 24 + 9 * j, S + 4000)) * Math.exp(-w * w); });
      return [(1 + e * (.1 - .36 * d + .1 * Math.cos(a - s / 37 + id) + .1 * Math.cos(2 * a + s / 29) + .13 * wob(s / 13, S + 5000))) * (1 + foot * Math.exp(-s / 24) * n[1] * n[1]), 1 + e * (.08 - .5 * d)];
    } };
  }
  var slim = Math.min(1, Math.sqrt(500 / P.length));      // a bigger tree gets thinner roots, the name line keeps its size
  function thick(p) { return Math.pow(p.w, .5) * .42 * (p.L ? 1.9 : slim) + (p.L ? 1.1 : .34); }
  function tint(p) { return function (q) { return p.L ? mix3(BARK, PEAR, Math.max(0, Math.min(1, -q[1] / 26 + .15))) : mix3(BARK, ROOT, Math.max(0, Math.min(1, -q[1] / 130))); }; }
  var lines = []; // a few points of every root, for finding the root under the pointer
  function root(i, a, b, ra, rb, top, open) { // open: this link is not proven
    var p = P[i], big = rb > 2 && !open, h = Math.hypot(b[0] - a[0], b[2] - a[2]), len = Math.abs(b[1] - a[1]) + h, n = Math.max(7, Math.min(26, Math.round(len / (p.w > 3 ? 7 : 9)))) * (big ? 2 : 1), ph = rnd(i) * 6.28, ph2 = rnd(i + 300) * 6.28, amp = Math.min(3.4, len * .035), fr = 5 + rnd(i + 900) * 5, pts = [];
    for (var s = 0; s <= n; s++) {
      var t = s / n, e = Math.min(1, t / .72), k = e * e * (3 - 2 * e), q = Math.sin(t * Math.PI);
      pts.push([a[0] + (b[0] - a[0]) * k + q * amp * Math.sin(t * fr + ph), a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * k + q * amp * Math.sin(t * fr * .8 + ph2)]);
    }
    var col = tint(p), sides = p.w > 25 || p.L ? 9 : p.w > 3 ? 6 : 5, r = Math.max(.6, rb), skin = big ? gnarl(i, Math.min(.75, rb * .2), (rnd(i + 70) < .5 ? -1 : 1) * .022, 0) : null; if (big) skin.a = skin.z = 1;
    var cut = r > 1.3 ? [[0, .07, .22, .78, .93, 1], [.25, .72, 1, 1, .72, .25], 7] : [[0, .12, .88, 1], [.3, 1, 1, .3], 5];      // a dash with rounded ends
    if (open) for (s = 0; s + 1 < pts.length; s += 2) tube(cut[0].map(function (t) { return mix3(pts[s], pts[s + 1], t); }), function (t) { return r * cut[1][Math.round(t * (cut[1].length - 1))]; }, col, i, cut[2]);
    else tube(pts, function (t) { return ra + (rb - ra) * t + (big ? (top - ra) * (1 - ease(0, .3, t)) : 0); }, col, i, big ? 15 : sides, skin);
    lines.push([i, pts]);
  }
  // the first roots leave the trunk along the ground: they wander, dip, and two that go the same way wind round each other for a while
  var tops = P.map(function (p, i) { return i; }).filter(function (i) { return !P[i].c.length; }), foot = [], go = {};
  function broad(i) { return thick(P[i]) * 1.5 + .8; }
  tops.forEach(function (i) {
    var mate = null, o = pos[i], big = thick(P[i]) > 2; if (big) tops.forEach(function (j) { if (j !== i && thick(P[j]) > 2 && Math.hypot(pos[j][0] - o[0], pos[j][2] - o[2]) < 40) mate = j; });
    if (mate != null) o = mix3(o, pos[mate], .5); var g = go[mate == null ? i : Math.min(i, mate)] || { S: i * 100 + 7000, o: o, ang: Math.atan2(o[2], o[0]), r: mate == null ? 0 : (broad(i) + broad(mate)) * .42, w: 0, turn: 0 }; g.w = Math.max(g.w, broad(i) + g.r); go[i] = g;
  });
  // neighbours leave the trunk a little further apart than their villages lie, so that they do not run through each other
  for (var n1 = 0; n1 < 40; n1++) tops.forEach(function (i) { tops.forEach(function (j) { var a = go[i], b = go[j]; if (a === b || a.w < 4 || b.w < 4) return; var d = a.ang + a.turn - b.ang - b.turn; d = Math.atan2(Math.sin(d), Math.cos(d)); var miss = (a.w + b.w) / 24 - Math.abs(d); if (miss > 0) a.turn = Math.max(-.4, Math.min(.4, a.turn + (d < 0 ? -1 : 1) * miss * .1)); }); });
  function first(i) {
    var p = P[i], b = pos[i], rb = thick(p), ra = broad(i), big = rb > 2, G = go[i], ang = G.ang, h = Math.hypot(b[0], b[2]), S = G.S, amp = Math.max(2.4, Math.min(6, h * .035)), n = Math.round((h - b[1]) / (big ? 3.4 : 5)), pts = [], o = G.o, rm = G.r, ph0 = S === i * 100 + 7000 ? 0 : Math.PI, sx = -Math.sin(ang), sz = Math.cos(ang);
    for (var s = 0; s <= n; s++) {
      var t = s / n, k = Math.sin(t * Math.PI / 2), d = h * k, g = d + t * t * -b[1], env = Math.pow(Math.sin(t * Math.PI), .7), own = ease(.45, .95, t), e = mix3(o, b, own), ph = ph0 + 3.7 * ease(.08, .85, t), R = rm * ease(-.05, .06, t) * (1 - ease(.5, .95, t));
      var side = env * (amp * wob(g / 40, S) + 1.7 * wob(g / 13, S + 40)) + R * Math.cos(ph) + G.turn * d * Math.exp(-d / 45) * (1 - t), y = 5 + (e[1] - 5) * Math.pow(t, 1.9) + 8 * Math.exp(-d / 9) + env * (2.6 * wob(g / 31, S + 60) + 1.1 * wob(g / 12, S + 80)) + R * .7 * Math.sin(ph);
      pts.push(s === n ? b.slice() : [e[0] * k + sx * side, y, e[2] * k + sz * side]);
    }
    var col = tint(p), skin = gnarl(i, big ? 1 : .6, (rnd(i + 70) < .5 ? -1 : 1) * .02, .5); skin.z = big; foot.push([Math.atan2(pts[4][2], pts[4][0]), ra]);
    tube(pts, function (t) { return (ra + (rb - ra) * t) * (.35 + .65 * ease(0, 15 / h, t * 1.5)); }, col, i, big ? 26 : 10, skin); lines.push([i, pts]);
    // thin rootlets: only decoration, always much thinner than any root that stands for a person
    for (var j = 0, m = big ? 12 : 3; j < m; j++) {
      var q = S + i + j * 9 + 500, at = Math.round(n * (.1 + .75 * (j + rnd(q)) / m)), c = pts[at], dir = norm(sub(pts[Math.min(n, at + 2)], c)), sd = j % 2 ? 1 : -1, v = [dir[0] * .7 - dir[2] * sd, -.25, dir[2] * .7 + dir[0] * sd], l = [c], st = 1.6 + rnd(q + 1) * 2.4;
      for (s = 0; s < 9; s++) { v = norm([v[0] + (rnd(q + s * 3 + 11) - .5) * .9, v[1] - .16 + (rnd(q + s * 3 + 12) - .5) * .5, v[2] + (rnd(q + s * 3 + 13) - .5) * .9]); var z = l[l.length - 1], w = s ? st : ra * .8; l.push([z[0] + v[0] * w, z[1] + v[1] * w, z[2] + v[2] * w]); }
      tube(l, function (t) { return .46 * (1 - t) + .05; }, function (q) { return mix3(col(q), [.2, .15, .1], .25); }, i, 4);
    }
  }
  tops.forEach(first);
  // where two thick roots meet at a person, a round knot closes the gap between their ends
  P.forEach(function (p, i) { var r = thick(p) * .96; if (r < 2 || p.q || !parents[i].length) return; tube([-1, -.92, -.7, -.38, 0, .38, .7, .92, 1].map(function (v) { return [pos[i][0], pos[i][1] - v * r, pos[i][2]]; }), function (t) { return [.02, .39, .71, .92, 1, .92, .71, .39, .02][Math.round(t * 8)] * r; }, tint(p), i, 14, { k: .4, tw: function () { return 0; }, m: function () { return [1, 1]; } }); });
  P.forEach(function (p, i) { p.c.forEach(function (c) { root(i, pos[c], pos[i], Math.min(thick(P[c]), thick(p) * 1.12), thick(p), thick(P[c]), p.q || !!p.qc && p.qc.indexOf(c) >= 0); }); });
  P.forEach(function (p, i) { if (parents[i].length) return; var l = 9 + rnd(i) * 13, e = [pos[i][0] + (rnd(i + 3) - .5) * 9, pos[i][1] - l, pos[i][2] + (rnd(i + 4) - .5) * 9], m = [(pos[i][0] + e[0]) / 2 + (rnd(i + 5) - .5) * 3, pos[i][1] - l * .55, (pos[i][2] + e[2]) / 2]; tube([pos[i], m, e], function (t) { return thick(p) * (1 - t) + .06; }, function () { return p.L ? PEAR : ROOT; }, i, 5); });

  // ---- the pear tree
  var LEAVES = ["#24482A", "#2C5530", "#3F6E38", "#5C8A3E", "#7FA44C"].map(hex), Hc = 178, RX = 74, RY = 104, clump = [], R0 = 1000;
  // the trunk: its foot reaches out to every big root, and the ridges between them run up and fade
  var TR = [[-8, .3, 0], [-7, 5.5, 0], [-4.5, 9.5, 0], [-1, 12, 0], [4, 12, 0], [14, 10.2, 0], [50, 8.6, 1], [110, 6.6, -1], [180, 3.8, 2], [250, 1, 0]], ys = [], bole = gnarl(77, .55, .006, 0), bm = bole.m;
  for (var y9 = -8; y9 < 250; y9 += y9 < 0 ? 1.2 : y9 < 36 ? 2.6 : 8) ys.push(y9); ys.push(250);
  function trunk(y, c) { for (var i = 0; i < TR.length - 2 && y > TR[i + 1][0]; i++); return TR[i][c] + (TR[i + 1][c] - TR[i][c]) * (y - TR[i][0]) / (TR[i + 1][0] - TR[i][0]); }
  bole.m = function (a, s, t, n) { var y = s - 8, f = bm(a, s, .5, n), o = 0, an = Math.atan2(n[2], n[0]); foot.forEach(function (r) { var d = Math.abs(an - r[0]); d = Math.min(d, 6.28319 - d) / (.1 + r[1] * .045); o = Math.max(o, r[1] * Math.exp(-d * d)); }); return [f[0] + o * .05 * Math.exp(-Math.abs(y) / 13), f[1]]; };
  var bole0 = n0, twig0 = [];
  tube(ys.map(function (y) { return [trunk(y, 2), y, 0]; }), function (t) { return trunk(ys[Math.round(t * (ys.length - 1))], 1); }, function () { return BARK; }, -1, 36, bole);
  for (var t0 = 0; t0 < 5000 && clump.length < 62; t0++) {
    var u = rnd(R0++) * 2 - 1, an = rnd(R0++) * 6.283, rr = Math.pow(rnd(R0++), .42), yy = u * rr, xr = Math.sqrt(Math.max(0, 1 - u * u)) * rr, wdt = 1 - .28 * Math.max(0, yy);
    var c = [Math.cos(an) * xr * RX * wdt, Hc + yy * RY, Math.sin(an) * xr * RX * wdt]; if (clump.every(function (o) { return Math.hypot(o[0] - c[0], o[1] - c[1], o[2] - c[2]) > 25; })) clump.push(c);
  }
  function low(c) { return Math.max(62, c[1] - 26 - Math.hypot(c[0], c[2]) * .75); } // where the twig to these leaves starts on the trunk
  function leaf(q, d, sd, nx, L, w, col, id) {
    var b = n0; [[0, 0], [.42, w], [.42, -w], [1, 0]].forEach(function (v) { V.push(q[0] + d[0] * L * v[0] + sd[0] * v[1], q[1] + d[1] * L * v[0] + sd[1] * v[1], q[2] + d[2] * L * v[0] + sd[2] * v[1]); N.push(nx[0], nx[1], nx[2]); C.push(col[0], col[1], col[2]); B.push(0, 0, 0, 0); I.push(id); n0++; });
    F.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
  }
  clump.forEach(function (c, j) {
    var y0 = low(c); twig0[j] = n0; tube([[0, y0, 0], [c[0] * .35, y0 + (c[1] - y0) * .5, c[2] * .35], c], function (t) { return 2.9 * (1 - t) + .5; }, function () { return BARK; }, -1, 5, { k: .5 });
    for (var l = 0; l < 46; l++) {
      var s = j * 100 + l + 5000, a = rnd(s) * 6.283, z = rnd(s + .3) * 2 - 1, r = 21 * Math.pow(rnd(s + .6), .4), o = [Math.cos(a) * Math.sqrt(1 - z * z) * r, z * r * .85, Math.sin(a) * Math.sqrt(1 - z * z) * r], q = [c[0] + o[0], c[1] + o[1], c[2] + o[2]];
      var d = norm([o[0] + (rnd(s + .1) - .5) * 22, o[1] + (rnd(s + .2) - .72) * 22, o[2] + (rnd(s + .4) - .5) * 22]), sd = norm(cross(d, [rnd(s + .7) - .5, .9, rnd(s + .8) - .5])), nn = norm(cross(sd, d)); if (nn[1] < 0) nn = [-nn[0], -nn[1], -nn[2]];
      var L = 9 + rnd(s + .9) * 5, w = L * .3, out = norm([q[0], (q[1] - Hc) * .8, q[2]]), sh = .5 + .5 * Math.min(1, Math.hypot(q[0] / RX, (q[1] - Hc) / RY, q[2] / RX)), col = LEAVES[Math.max(0, Math.min(4, Math.floor(sh * 3.1 + (q[1] - Hc) / RY * .9 + rnd(s + .55) * 1.5)))];
      leaf(q, d, sd, norm([nn[0] * .45 + out[0], nn[1] * .45 + out[1] + .25, nn[2] * .45 + out[2]]), L, w, col, -1);
    }
  });
  var prof = [[0, .3], [2, 3.2], [6, 3.6], [11, 5], [16, 7.4], [21, 7.6], [25, 5.4], [27, .3]], hung = [];
  function bare0(c, j) { var o = norm([c[0], 0, c[2]]), x = c[0] + o[0] * 15, z = c[2] + o[2] * 15, y = c[1] - 8; pear(x, y, z, .86, hung.no[j], -1); tube([[x, y + 9, z], [x + .8, y + 4, z], [x, y - 1, z]], function () { return .7; }, function () { return [.35, .26, .15]; }, -1, 4); } // a pear that is nobody
  function pear(x, y, z, k, j, id) { tube(prof.map(function (q) { return [x, y - q[0] * k, z]; }), function (t) { return prof[Math.round(t * 7)][1] * k; }, function (q, t) { return mix3([.93, .82, .32], [.80, .55, .22], t > .5 && rnd(j) > .5 ? .35 : 0); }, id, 12); }
  clump.slice().sort(function (a, b) { return Math.hypot(b[0], b[2]) - Math.hypot(a[0], a[2]); }).forEach(function (c, j) {
    if (hung.length > 15 || hung.some(function (h) { return Math.hypot(h[0] - c[0], h[1] - c[1], h[2] - c[2]) < 52; })) return; hung.push(c); (hung.no = hung.no || []).push(j);
  });

  // ---- the people above the ground. Everything here follows from living.js: no town, name or direction is fixed.
  // The wood is a tree of pieces: every piece knows the piece it grows out of, so the way from a child to its parent is a way along the branches.
  var wood = [], bole1 = 0, seat = [], kidsUp = {}, marks = [], reachR = 95, firsts = [], STEM = [.40, .31, .18], DRY = [.80, .60, .30];
  function grow(from) { return wood.push(from) - 1; }
  function wid(n) { return NP + NA + n; }
  function kidsOf(k) { return A.map(function (_, c) { return c; }).filter(function (c) { return A[c].parents.indexOf(k) >= 0; }); }
  A.forEach(function (p, k) { p.roots.forEach(function (r) { (kidsUp[r] = kidsUp[r] || []).push(k); }); });
  if (NA) [].forEach.call(document.querySelectorAll(".liv"), function (e) { e.hidden = false; }); // the words that are only true with people in the tree
  if (NA) (function () {
    var TOWN = window.LIVING.towns, houses = [], home = [], towns = {}, crown = [], stop = [], lost = [], turnOf = function (a, b) { return Math.atan2(Math.sin(a - b), Math.cos(a - b)); };
    function mean(l) { var x = 0, z = 0; l.forEach(function (a) { x += Math.cos(a); z += Math.sin(a); }); return Math.atan2(z, x); }
    function where(k) { return TOWN[A[k].town] ? A[k].town : ""; } function near2(a, b) { return !A[a].dead && !A[b].dead && where(a) === where(b); }

    // households: partners and those of their children who live in the same town and have no partner or child there themselves
    A.forEach(function (p, k) { if (p.dead) return; if (p.partner != null && near2(k, p.partner)) home[k] = Math.min(k, p.partner); else if (kidsOf(k).some(function (c) { return near2(c, k); })) home[k] = k; });
    A.forEach(function (p, k) { if (p.dead) return; if (home[k] == null) { var q = p.parents.filter(function (q) { return near2(q, k); })[0]; home[k] = q == null ? k : home[q]; }
      var h = houses.filter(function (h) { return h.id === home[k]; })[0]; if (!h) houses.push(h = { id: home[k], m: [], mid: [], town: where(k) }); h.m.push(k); });
    firsts = houses.length ? houses[0].m.slice() : []; // the household at the head of the list: its names may stand further from the pears, and their lines may pass over other pears
    houses.forEach(function (h) {
      h.m.sort(function (a, b) { return A[b].gen - A[a].gen || a - b; }); if (!h.town) { crown.push(h); return; }
      var m = TOWN[h.town], t = towns[h.town] = towns[h.town] || { n: h.town, x: m[0] - AX, z: m[1] - AZ, h: [], mid: [], c: 0 }; t.r = Math.hypot(t.x, t.z); t.a = Math.atan2(t.z, t.x); t.h.push(h); t.c += h.m.length;
    });

    // towns share a limb when they are close together, or lie in roughly one direction and brothers and sisters live in both. The limb forks on the way
    function apart(a, b) { return Math.hypot(a.x - b.x, a.z - b.z); }
    function bind(l, tied) { var g = []; l.forEach(function (t) { var o = [t]; g = g.filter(function (q) { if (q.some(function (p) { return tied(p, t); })) { o = q.concat(o); return false; } return true; }); g.push(o); }); return g; }
    function kindred(a, b) { return Math.abs(turnOf(a.a, b.a)) < .87 && A.some(function (p, k) { var l = kidsOf(k).map(where); return p.dead && l.indexOf(a.n) >= 0 && l.indexOf(b.n) >= 0; }); }
    function limbOf(l) { return { t: l, a: mean(l.map(function (t) { return t.a; })), dead: [], c: l.reduce(function (n, t) { return n + t.c; }, 0), r: Math.min.apply(null, l.map(function (t) { return t.r; })) }; }
    var limbs = bind(Object.keys(towns).map(function (n) { return towns[n]; }), function (a, b) { return apart(a, b) < 60 || kindred(a, b); }).map(limbOf).sort(function (a, b) { return a.r - b.r; }); limbs.forEach(function (f, i) {
      var g = bind(f.t, function (a, b) { return apart(a, b) < 60; }), over = limbs.slice(0, i).filter(function (o) { return Math.abs(turnOf(o.a, f.a)) < .8; }).length; f.from = 50 + 5 * i + 10 * over; // of two limbs in one direction the longer one runs above the other
      function ends(o, l) { l.sort(function (a, b) { return a.r - b.r; }); if (l.length > 1) o.sub = l.map(function (t) { return limbOf([t]); }); (o.sub || [o]).forEach(function (q, k) { q.y = 18 * over + (l.length > 1 ? 60 + 58 * k / (l.length - 1) : 92); }); }
      if (g.length < 2 || f.t.length === g.length) ends(f, f.t); else f.sub = g.map(function (l) { var o = limbOf(l); ends(o, l); return o; });
    });

    // those who have died sit where the branches of their children part
    function lies(k) { return A[k].dead ? seat[k] : where(k) ? { t: [towns[where(k)]] } : { h: houses.filter(function (h) { return h.m.indexOf(k) >= 0; })[0] }; }
    var bare = []; A.map(function (_, k) { return k; }).filter(function (k) { return A[k].dead; }).sort(function (a, b) { return A[a].gen - A[b].gen || a - b; }).forEach(function (k) {
      if (seat[k]) return; var m = A[k].partner, two = m != null && A[m].dead ? [k, m] : [k], l = [], ks = kidsOf(k).concat(two[1] != null ? kidsOf(m) : []).filter(function (c) { return !A[c].dead || seat[c]; }); if (!ks.length && m != null && !A[m].dead) ks = [m];
      var at = ks.map(lies), t = [], h = at.length && at[0].h, all = at.every(function (q) { return q.t; }), s; at.forEach(function (q) { (q.t || []).forEach(function (o) { if (t.indexOf(o) < 0) t.push(o); }); });
      if (h && at.every(function (q) { return q.h === h; })) { s = { h: h }; two.forEach(function (d) { h.mid.push(d); }); }
      else if (all && t.length === 1) { s = { t: t }; t[0].mid.push(two); }
      else if (all && t.length) { var best = null; (function look(l) { l.forEach(function (f) { if (t.every(function (o) { return f.t.indexOf(o) >= 0; })) { best = f; look(f.sub || []); } }); })(limbs); if (best) { s = { t: best.t }; best.dead.push(two); } }
      if (!s) { s = { trunk: 1 }; bare.push({ d: two, a: t.length ? mean(t.map(function (o) { return limbs.filter(function (f) { return f.t.indexOf(o) >= 0; })[0].a; })) : bare.length * 2.4, y: 0 }); }
      two.forEach(function (d) { seat[d] = s; });
    });
    bare.forEach(function (b, i) { b.y = Math.max(20, 45 - 12 * i); });

    // people whose town is not known hang in the crown, near their relatives
    var free1 = hung.slice(); clump.forEach(function (c) { if (free1.length < crown.length + 4 && free1.indexOf(c) < 0 && Math.hypot(c[0], c[2]) > 30) free1.push(c); });
    function kin(h) { var l = []; h.m.forEach(function (k) { A[k].parents.concat(kidsOf(k), A[k].parents.reduce(function (o, q) { return o.concat(kidsOf(q)); }, [])).forEach(function (q) { if (A[q].dead) return; if (where(q)) l.push(towns[where(q)].a); else houses.forEach(function (o) { if (o !== h && o.spot && o.m.indexOf(q) >= 0) l.push(Math.atan2(o.spot[2], o.spot[0])); }); }); }); return l; }
    crown.slice().forEach(function () {
      var h = crown.filter(function (h) { return !h.spot; }).sort(function (a, b) { return !!kin(b).length - !!kin(a).length || b.m.length - a.m.length; })[0], l = kin(h), a = l.length ? mean(l) : null;
      h.spot = free1.sort(function (p, q) { function cost(c) { return (a == null ? 0 : Math.abs(turnOf(Math.atan2(c[2], c[0]), a))) + Math.abs(c[1] - 165) * .006; } return cost(p) - cost(q); }).shift(); h.spot.used = 1;
    });

    // the trunk, piece by piece
    limbs.forEach(function (f) { stop.push(f.from); }); bare.forEach(function (b) { stop.push(b.y); }); crown.forEach(function (h) { stop.push(low(h.spot)); });
    stop = stop.sort(function (a, b) { return a - b; }).filter(function (y, i) { return !i || y > stop[i - 1]; }); var tn = stop.map(function (y, i) { return grow(i - 1); }); bole1 = grow(tn.length - 1) + 1;
    function onTrunk(y) { return tn[stop.indexOf(y)]; }
    ys.forEach(function (y, r) { var j = 0; while (j < stop.length && y > stop[j] + 1) j++; for (var q = 0; q < 36; q++) I[bole0 + r * 36 + q] = wid(j); });

    function bud(k, p, d, r, id) { // a dry leaf on a small knot
      var side = norm(cross(d, [0, 1, .2])), n = norm(cross(side, d)), base = [p[0] + d[0] * r * .7, p[1] + d[1] * r * .7, p[2] + d[2] * r * .7], q = norm([d[0], d[1] - .5, d[2]]);
      tube([-1, -.7, 0, .7, 1].map(function (v) { return [base[0], base[1] + v * r * .6, base[2]]; }), function (t) { return [.03, .7, 1, .7, .03][Math.round(t * 4)] * r * .62; }, function () { return BARK; }, id, 8, { k: .5 });
      [0, .5].forEach(function (o, i) { leaf(base, norm([q[0] + side[0] * (o - .2), q[1] - o * .5, q[2] + side[2] * (o - .2)]), side, n[1] < 0 ? [-n[0], -n[1], -n[2]] : n, 14 - 4 * i, 4.4 - i, mix3(DRY, [.62, .42, .20], i * .5), NP + k); });
      pos[NP + k] = [base[0] + q[0] * 8, base[1] + q[1] * 8, base[2] + q[2] * 8]; seat[k] = id - NP - NA;
    }
    function hang(k, from, top, x, y, z) { var g = A[k].gen, n = seat[k] = grow(from), s = g ? .8 : .64; tube([top, [(top[0] + x) / 2, (top[1] + y) / 2 + 3, (top[2] + z) / 2], [x, y - 1, z]], function () { return .6; }, function () { return STEM; }, wid(n), 5); pear(x, y, z, s, k, NP + k); pos[NP + k] = [x, y - 15 * s, z]; }
    function tuft(c, R, n, S) {
      for (var l = 0; l < n; l++) {
        var s = S + l * 1.37, a = rnd(s) * 6.283, z = rnd(s + .3) * 2 - 1, r = R * Math.pow(rnd(s + .6), .4), h = Math.sqrt(1 - z * z), o = [Math.cos(a) * h * r, z * r * .62, Math.sin(a) * h * r];
        var d = norm([o[0] + (rnd(s + .1) - .5) * R, o[1] + (rnd(s + .2) - .72) * R, o[2] + (rnd(s + .4) - .5) * R]), sd = norm(cross(d, [rnd(s + .7) - .5, .9, rnd(s + .8) - .5])), nn = norm(cross(sd, d)); if (nn[1] < 0) nn = [-nn[0], -nn[1], -nn[2]]; var u = norm(o), L = 8 + rnd(s + .9) * 5;
        leaf([c[0] + o[0], c[1] + o[1], c[2] + o[2]], d, sd, norm([nn[0] * .45 + u[0], nn[1] * .45 + u[1] + .35, nn[2] * .45 + u[2]]), L, L * .3, LEAVES[Math.max(0, Math.min(4, Math.floor(1.5 + u[1] * 1.3 + rnd(s + .55) * 1.8)))], -1);
      }
    }
    // a limb from a to b (p = point, d = direction there); mid = couples who sit along it, the youngest nearest to its end
    function limb(a, b, ra, rb, from, mid, S) {
      var L = Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]), k = L * .38, n = Math.max(10, Math.round(L / 4)), pts = [], cut = [], s;
      for (s = 0; s <= n; s++) { var t = s / n, u = 1 - t, e = Math.sin(t * Math.PI) * 2.4, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; pts.push([0, 1, 2].map(function (i) { return a.p[i] * c[0] + (a.p[i] + a.d[i] * k) * c[1] + (b.p[i] - b.d[i] * k) * c[2] + b.p[i] * c[3] + e * wob(t * L / 20, S + 40 * i); })); }
      mid.map(function (m, i) { return { m: m, t: .25 + .5 * (mid.length - i - .25) / mid.length }; }).reverse().forEach(function (o) { from = grow(from); cut.push({ t: o.t, n: from, m: o.m }); }); from = grow(from); cut.push({ t: 9, n: from });
      tube(pts, function (t) { return ra + (rb - ra) * t; }, function () { return BARK; }, function (t) { return wid(cut.filter(function (o) { return t <= o.t + .001; })[0].n); }, ra > 3 ? 14 : 10, gnarl(S, .6, .03, 0));
      cut.forEach(function (o) { if (o.m) couple(o.m, pts[Math.round(o.t * n)], sub(pts[Math.round(o.t * n) + 1], pts[Math.round(o.t * n) - 1]), ra + (rb - ra) * o.t, wid(o.n)); });
      [.42, .62, .8, .93].forEach(function (t, i) { if (t * L > 26) { var p = pts[Math.round(t * n)]; tuft([p[0], p[1] + 5, p[2]], 9, 9, S + 500 + i * 31); } }); return from;
    }
    function couple(m, p, d, r, id) { var o = norm(cross(d, [0, 1, 0])); m.forEach(function (k, i) { var g = i ? -1 : 1; bud(k, p, norm([o[0] * g, .25, o[2] * g]), Math.max(2.6, r * 1.15), id); }); }
    function thickness(c) { return 1.7 + .72 * Math.sqrt(c); }
    function reachOut(f, a, from, r0, y0, S) {
      var ca = Math.cos(f.a), sa = Math.sin(f.a), ra = thickness(f.c);
      if (f.sub) {
        var tight = f.t.every(function (t) { return apart(t, f.t[0]) < 80; }), r = r0 + (f.r - r0) * (tight ? .66 : .49), y = y0 + (r - r0) * .36, b = { p: [ca * r, y, sa * r], d: norm([ca, .32, sa]) }, big = Math.max.apply(null, f.sub.map(function (q) { return q.c; })), n = limb(a, b, ra * 1.12, thickness(big), from, [], S);
        f.dead.forEach(function (m, i) { couple(m, [b.p[0], b.p[1] - i * 5, b.p[2]], b.d, thickness(big) * 1.1, wid(n)); });
        f.sub.forEach(function (q, i) { var o = norm(sub([Math.cos(q.a) * 200, y + 30, Math.sin(q.a) * 200], b.p)); reachOut(q, { p: b.p, d: norm(mix3(b.d, o, .6)) }, n, r, y, S + 1000 * (i + 1)); }); return;
      }
      var t = f.t[0], out = t.r < 115 ? 9 : 0, H = [t.x + ca * out, f.y + 8, t.z + sa * out], end = limb(a, { p: H, d: norm([ca, -.22, sa]) }, ra, 1.7 + .3 * Math.sqrt(t.c), from, t.mid, S), one = t.h.length < 2, R = one ? 0 : 4 + 7.6 * Math.sqrt(t.c);
      t.h.sort(function (p, q) { return q.m.length - p.m.length; }).forEach(function (h, i) {
        var an = f.a + (t.h.length === 2 ? Math.PI / 2 : 0) + i * 6.28319 / t.h.length, c = [H[0] + Math.cos(an) * R, f.y + (i % 2 ? 7 : 0) + (one ? 0 : 3), H[2] + Math.sin(an) * R], nh = one ? end : limb({ p: H, d: norm([Math.cos(an), .5, Math.sin(an)]) }, { p: [c[0], c[1] + 5, c[2]], d: norm([Math.cos(an), -.3, Math.sin(an)]) }, 1.9, 1.2, end, [], S + 100 * (i + 3)), m = h.m.length, q = m < 2 ? 0 : 6.2 + m * 1.6;
        tuft([c[0], c[1] + 7, c[2]], 9 + m * 1.6, 26 + 9 * m, S + 2000 + i * 97);
        h.m.forEach(function (k, j) { var b = an + .6 + j * 6.28319 / m, x = c[0] + Math.cos(b) * q, z = c[2] + Math.sin(b) * q; hang(k, nh, [c[0] + Math.cos(b) * q * .3, c[1] + 6, c[2] + Math.sin(b) * q * .3], x, c[1] - 5 - (j % 2) * 5, z); reachR = Math.max(reachR, Math.hypot(x, z)); });
        tube([[c[0], c[1] + 2, c[2]], [(c[0] * 2 + t.x) / 3, c[1] * .62, (c[2] * 2 + t.z) / 3], [(c[0] + t.x * 3) / 4, c[1] * .25, (c[2] + t.z * 3) / 4], [t.x, .8, t.z]], function () { return .36; }, function () { return STEM; }, -1, 4);
      });
      tube([[t.x, -.6, t.z], [t.x, .9, t.z], [t.x, 1.6, t.z]], function (v) { return [3.8, 3.4, .2][Math.round(v * 2)]; }, function () { return PEAR; }, -1, 16); marks.push({ n: t.n, p: [t.x, 1, t.z], who: t.h.map(function (h) { return h.m.filter(function (k) { return !A[k].dead; }).sort(function (a, b) { return A[b].gen - A[a].gen; }); }) });
    }
    limbs.forEach(function (f, i) { var c = Math.cos(f.a), s = Math.sin(f.a); reachOut(f, { p: [c * 2, f.from, s * 2], d: norm([c, .75, s]) }, onTrunk(f.from), 0, f.from, 20000 + i * 5000); });
    bare.forEach(function (b) { b.d.forEach(function (k, i) { var a = b.a + (b.d.length > 1 ? (i ? -.5 : .5) : 0), r = trunk(b.y, 1); bud(k, [Math.cos(a) * (r - 1) + trunk(b.y, 2), b.y - i * 3, Math.sin(a) * (r - 1)], [Math.cos(a), .15, Math.sin(a)], 2.8, wid(onTrunk(b.y))); }); });
    crown.forEach(function (h) {
      var c = h.spot, o = norm([c[0], 0, c[2]]), t = [-o[2], 0, o[0]], n = grow(onTrunk(low(c))), m = h.m.length, x = c[0] + o[0] * 15, z = c[2] + o[2] * 15, y = c[1] - 8, j0 = twig0[clump.indexOf(c)]; for (var q = 0; q < 15; q++) I[j0 + q] = wid(n);
      h.m.forEach(function (k, j) { var v = (j - (m - 1) / 2) * 12; hang(k, n, [x + t[0] * v * .5, y + 9, z + t[2] * v * .5], x + t[0] * v, y - (j % 2) * 7, z + t[2] * v); });
      h.mid.forEach(function (k, j) { var v = (j - (h.mid.length - 1) / 2) * 15; bud(k, [x + t[0] * v, y + 17, z + t[2] * v], norm([o[0], .1, o[2]]), 2.4, wid(grow(n))); });
    });
  })();

  hung.forEach(function (c, j) { if (!c.used) bare0(c, j); });

  // ---- shaders
  var HEAD = "precision highp float;uniform vec3 uCam,uTgt;uniform vec2 uRes;uniform float uTan,uK,uPitch,uYaw,uDist,uFront;" +
    "vec3 lay(float e,float w){vec3 c=vec3(.169,.125,.098);" + [[58, "#47301F"], [126, "#6B4326"], [204, "#575040"], [281, "#37424A"], [354, "#232B31"]].map(function (l, i) { return "c=mix(c,vec3(" + hex(l[1]).map(function (v) { return v.toFixed(3); }) + "),smoothstep(-.6,.6,e-" + l[0] + ".-3.*sin(w*.021+" + (i * 2.2).toFixed(1) + ")-1.4*sin(w*.063+" + i + ".)));"; }).join("") + "return c;}" +
    "vec3 bgd(vec2 f,float lo){vec2 p=f/uRes*2.-1.;vec3 d0=normalize(uTgt-uCam),r=normalize(cross(d0,vec3(0,1,0))),u=cross(r,d0);vec3 d=normalize(d0+r*p.x*uTan*uRes.x/uRes.y+u*p.y*uTan);" +
    "vec3 h=normalize(vec3(uTgt.x-uCam.x,0.,uTgt.z-uCam.z));float t=dot(uTgt-uCam,h)/max(dot(d,h),.03);vec3 q=uCam+d*t;float e=max(-q.y/uK,lo),w=dot(q-uTgt,r)+uYaw*260.;" +
    "vec3 c=lay(e,w);c=mix(c,vec3(.247,.431,.22),(1.-smoothstep(1.2,2.,e)));c=mix(c,vec3(.863,.918,.941),1.-smoothstep(-.2,.2,e));" +
    "float m=smoothstep(.42,.95,uPitch);return mix(c,vec3(.150,.120,.098)*(1.15-.35*dot(p,p)),m);}vec3 bg(vec2 f){return bgd(f,-1e4);}"; // bgd: the same picture, but never higher than the depth lo
  function prog(vs, fs) {
    var p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, HEAD + fs]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    gl.linkProgram(p); var c = {}; return { p: p, u: function (n) { return c[n] || (c[n] = gl.getUniformLocation(p, n)); }, a: function (n) { return gl.getAttribLocation(p, n); } };
  }
  var FOG = "float f=smoothstep(uDist*.92,uDist*1.75,length(vP-uCam))*.72;";
  var pBg = prog("attribute vec2 a;void main(){gl_Position=vec4(a,.9999,1.);}", "void main(){gl_FragColor=vec4(bg(gl_FragCoord.xy),1.);}");
  var pMesh = prog("attribute vec3 aP,aN,aC;attribute vec4 aB;attribute float aH;uniform mat4 uVP;varying vec3 vP,vN,vC;varying vec4 vB;varying float vH;void main(){vP=aP;vN=aN;vC=aC;vB=aB;vH=aH;gl_Position=uVP*vec4(aP,1.);}",
    "uniform vec3 uL;uniform float uAny,uThru;varying vec3 vP,vN,vC;varying vec4 vB;varying float vH;" +
    "float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}" +
    "float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 o=vec2(0.,1.);return mix(mix(mix(h3(i),h3(i+o.yxx),f.x),mix(h3(i+o.xyx),h3(i+o.yyx),f.x),f.y),mix(mix(h3(i+o.xxy),h3(i+o.yxy),f.x),mix(h3(i+o.xyy),h3(i+o.yyy),f.x),f.y),f.z);}" +
    "void main(){if(vP.y<uFront||uThru<1.&&(vH>1.5?vH>2.2:vP.y>-6.))discard;vec3 n=normalize(vN);float l=.56+.5*max(dot(n,uL),0.)+.12*n.y;vec3 c=vC*l;" +
    // bark: long streaks that follow the twist of the root; they fade out where they would be finer than a pixel
    "if(vB.w>0.){float px=length(vP-uCam)*2.*uTan/uRes.y;vec3 q=vec3(vB.xy*2.6+20.,vB.z*.05);float a=ns(q),b=ns(vec3(vB.xy*8.+40.,vB.z*.13));c*=1.+vB.w*((a-.5)*.34+(b-.5)*.3*clamp(1.3-px*1.6,0.,1.)-.17*smoothstep(.6,1.,1.-abs(2.*ns(vec3(vB.xy*5.+60.,vB.z*.045))-1.))*clamp(1.2-px*2.,0.,1.));}" + FOG + "if(uAny>.5&&vH>-.5){if(vH>1.5){c=mix(c,vec3(1.,.62,.08)*(.72+.4*l),clamp(3.-vH,0.,1.)*.86);}else if(vH>.5){c=mix(vC*l,mix(vec3(1.,.985,.92),vec3(1.,.62,.08)*(.72+.4*l),vH>1.1?smoothstep(-50.,-4.,vP.y):0.),.78);f*=.25;}else{float h=smoothstep(-40.,4.,vP.y),d=mix(.68,.52,h);c=mix(c,bgd(gl_FragCoord.xy,3.),d);f=max(f-d,0.)/(1.-d)*(1.-.85*h);}}gl_FragColor=vec4(mix(c,bg(gl_FragCoord.xy),f),uThru);}");
  var pFlat = prog("attribute vec3 aP;uniform mat4 uVP;uniform float uY;varying vec3 vP;void main(){vP=vec3(aP.x,aP.y+uY,aP.z);gl_Position=uVP*vec4(vP,1.);}", "uniform vec4 uC;varying vec3 vP;void main(){float f=smoothstep(uDist*.9,uDist*2.2,length(vP-uCam));gl_FragColor=vec4(uC.rgb,uC.a*(1.-f*.8));}");
  var pDot = prog("attribute vec3 aP,aC;attribute float aS,aH;uniform mat4 uVP;uniform float uPx;varying vec3 vC,vP;varying float vH;void main(){vP=aP;vC=aC;vH=aH;gl_Position=uVP*vec4(aP,1.);gl_PointSize=max(2.5,aS*uPx/gl_Position.w)*(1.+max(aH,0.)*.5);}",
    "uniform float uAny;varying vec3 vC,vP;varying float vH;void main(){if(vP.y<uFront)discard;vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;" + FOG + "if(uAny>.5&&vH>-.5)f=vH>.5?0.:max(f,.6);vec3 c=vH>.5?vec3(1.,.985,.92):vC*(1.12-.32*r);gl_FragColor=vec4(mix(c,bg(gl_FragCoord.xy),f),1.-smoothstep(.75,1.,r));}");
  function buf(d, t) { var b = gl.createBuffer(); gl.bindBuffer(t || gl.ARRAY_BUFFER, b); gl.bufferData(t || gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; }
  function attr(p, n, b, s) { var l = p.a(n); if (l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 0, 0); }
  var bV = buf(new Float32Array(V)), bN = buf(new Float32Array(N)), bC = buf(new Float32Array(C)), bB = buf(new Float32Array(B)), bI = buf(new Uint32Array(F), gl.ELEMENT_ARRAY_BUFFER), hiA = new Float32Array(n0), bH = buf(hiA), bLit = gl.createBuffer(), nLit = 0, bQ = buf(new Float32Array([-1, -1, 3, -1, -1, 3]));
  var land = [], edge = []; M.tris.forEach(function (t) { land.push(t[0] - AX, 0, t[1] - AZ); }); M.rings.forEach(function (r) { r.forEach(function (a, i) { var b = r[(i + 1) % r.length]; edge.push(a[0] - AX, 0, a[1] - AZ, b[0] - AX, 0, b[1] - AZ); }); });
  var bLand = buf(new Float32Array(land)), bEdge = buf(new Float32Array(edge));
  var dp = [], dc = [], ds = []; P.forEach(function (p, i) { dp.push.apply(dp, pos[i]); dc.push.apply(dc, p.L ? PEAR : [.97, .93, .82]); ds.push(p.L ? 9 : thick(p) * 2 + 2.1); });
  var bDP = buf(new Float32Array(dp)), bDC = buf(new Float32Array(dc)), bDS = buf(new Float32Array(ds)), hiD = new Float32Array(P.length), bDH = buf(hiD);

  // ---- camera: yaw round the trunk, pitch, distance, and the point it looks at
  var W, H, dpr, FARTHEST = Y(D.first) - 20, cam = { yaw: -.5, pitch: .1, dist: 900, x: 0, y: 40, z: 0 }, goal = {}, front = calm ? -1e9 : 6, sel = null, hover = null, turning = !calm, VP, eye;
  Object.keys(cam).forEach(function (k) { goal[k] = cam[k]; });
  function mul(a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) for (var k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; }
  function setCam() {
    var c = cam, cp = Math.cos(c.pitch); eye = [c.x + Math.sin(c.yaw) * cp * c.dist, c.y + Math.sin(c.pitch) * c.dist, c.z + Math.cos(c.yaw) * cp * c.dist];
    var f = norm(sub([c.x, c.y, c.z], eye)), r = norm(cross(f, [0, 1, 0])), u = cross(r, f), n = 5, z = 6000, t = 1 / Math.tan(FOV / 2), dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
    VP = mul(new Float32Array([t * H / W, 0, 0, 0, 0, t, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, 2 * z * n / (n - z), 0]), new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1]));
  }
  function proj(p) { var w = VP[3] * p[0] + VP[7] * p[1] + VP[11] * p[2] + VP[15]; if (w < 5) return null; return [((VP[0] * p[0] + VP[4] * p[1] + VP[8] * p[2] + VP[12]) / w + 1) / 2 * W, (1 - (VP[1] * p[0] + VP[5] * p[1] + VP[9] * p[2] + VP[13]) / w) / 2 * H, w]; }
  function common(p) { gl.useProgram(p.p); gl.uniform3f(p.u("uCam"), eye[0], eye[1], eye[2]); gl.uniform3f(p.u("uTgt"), cam.x, cam.y, cam.z); gl.uniform2f(p.u("uRes"), W * dpr, H * dpr); gl.uniform1f(p.u("uTan"), Math.tan(FOV / 2)); gl.uniform1f(p.u("uK"), K); gl.uniform1f(p.u("uPitch"), cam.pitch); gl.uniform1f(p.u("uYaw"), cam.yaw); gl.uniform1f(p.u("uDist"), cam.dist); gl.uniform1f(p.u("uFront"), front); gl.uniformMatrix4fv(p.u("uVP"), false, VP); gl.uniform1f(p.u("uAny"), sel != null || hover != null ? 1 : 0); }
  function year() { return Math.max(D.first, Math.min(D.ground, Math.round(D.ground + Math.min(0, cam.y) / K))); }
  function draw() {
    setCam(); gl.viewport(0, 0, W * dpr, H * dpr); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); common(pBg); attr(pBg, "a", bQ, 2); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); common(pMesh); var ly = cam.yaw + .75, L = norm([Math.sin(ly) * .75, .72, Math.cos(ly) * .75]); gl.uniform3f(pMesh.u("uL"), L[0], L[1], L[2]); gl.uniform1f(pMesh.u("uThru"), 1);
    attr(pMesh, "aP", bV, 3); attr(pMesh, "aN", bN, 3); attr(pMesh, "aC", bC, 3); attr(pMesh, "aB", bB, 4); attr(pMesh, "aH", bH, 1); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bI); gl.drawElements(gl.TRIANGLES, F.length, gl.UNSIGNED_INT, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    // under the ground the chosen line shines through the roots in front of it
    if (nLit) { gl.uniform1f(pMesh.u("uThru"), .55); gl.depthFunc(gl.GREATER); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bLit); gl.drawElements(gl.TRIANGLES, nLit, gl.UNSIGNED_INT, 0); gl.depthFunc(gl.LESS); }
    common(pDot); gl.uniform1f(pDot.u("uPx"), H * dpr / 2 / Math.tan(FOV / 2)); attr(pDot, "aP", bDP, 3); attr(pDot, "aC", bDC, 3); attr(pDot, "aS", bDS, 1); attr(pDot, "aH", bDH, 1); gl.drawArrays(gl.POINTS, 0, P.length);
    common(pFlat); var up = Math.max(0, Math.min(1, (cam.pitch - .3) / .7)), near = Math.max(0, 1 - Math.max(0, -cam.y - 40) / 160); function flat(b, mode, n, y, c) { attr(pFlat, "aP", b, 3); gl.uniform1f(pFlat.u("uY"), y); gl.uniform4f(pFlat.u("uC"), c[0], c[1], c[2], c[3]); gl.drawArrays(mode, 0, n); }
    flat(bLand, gl.TRIANGLES, land.length / 3, 0, [.29, .47, .24, (.08 + .5 * up) * (.25 + .75 * near)]); flat(bEdge, gl.LINES, edge.length / 3, 0, [.75, .86, .62, .8]);
    [1800, 1700, 1600].forEach(function (y) { if (front < Y(y)) flat(bEdge, gl.LINES, edge.length / 3, Y(y), [.95, .91, .82, .2]); });
    if (cam.y < -8) { flat(bLand, gl.TRIANGLES, land.length / 3, cam.y, [.95, .91, .82, .045]); flat(bEdge, gl.LINES, edge.length / 3, cam.y, [.95, .91, .82, .55]); }
    [pMesh, pDot, pFlat, pBg].forEach(function (p) { ["aP", "aN", "aC", "aB", "aH", "aS", "a"].forEach(function (n) { var l = p.a(n); if (l >= 0) gl.disableVertexAttribArray(l); }); });
    overlay();
  }
  var order = P.map(function (p, i) { return i; }).sort(function (a, b) { return (P[b].L ? 1e4 : 0) + P[b].w - (P[a].L ? 1e4 : 0) - P[a].w; }), hud = document.querySelector(".hud3"), slider = document.getElementById("yr");
  function overlay() {
    g2.setTransform(dpr, 0, 0, dpr, 0, 0); g2.clearRect(0, 0, W, H); g2.textBaseline = "middle"; g2.lineJoin = "round"; var used = [[0, 0, W, 62]].concat(rows), hi = sel != null ? sel : hover, path = hi != null ? lamp : null, y = year();
    if (!card.hidden) used.push(W < 861 && hi >= NP ? [0, card.getBoundingClientRect().top - 6, W, H] : [W - 380, 60, W, H]);
    function put(t, x, yy, s, bold, col, al, both) { g2.font = (bold ? "700 " : "400 ") + s + 'px "Clear Sans",sans-serif'; var w = g2.measureText(t).width; return [[x + 9, yy], [x - 9 - w, yy], [x - w / 2, yy + s + 4]].slice(0, both ? 3 : 1).some(function (p) { var b = [p[0] - 3, p[1] - s * .62, p[0] + w + 3, p[1] + s * .62]; if (b[0] < 4 || b[2] > W - 4 || b[3] > H || used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; })) return false; used.push(b); g2.globalAlpha = al; g2.strokeStyle = "rgba(32,25,20,.8)"; g2.lineWidth = 4; g2.strokeText(t, p[0], p[1]); g2.fillStyle = col; g2.fillText(t, p[0], p[1]); g2.globalAlpha = 1; return true; }); }
    function person(i, al) { if (pos[i][1] < front) return; var q = proj(pos[i]); if (!q || q[0] < 0 || q[0] > W || q[1] < 60 || q[1] > H) return; put(P[i].n + "  " + (P[i].b ? "" : "~") + P[i].y, q[0], q[1], 14, P[i].L, P[i].L ? "#F0D248" : "#F6EEDA", al, true); }
    if (NA) upper(used, hi, path);
    if (path) order.forEach(function (i) { if (path[i] > 0) person(i, 1); });
    order.forEach(function (i) { if (P[i].L && !path) person(i, 1); });
    var alive = {}, n = 0; P.forEach(function (p, i) { if (p.y <= y && (p.d || p.y + 62) >= y) { n++; if (vil[i]) alive[vil[i]] = (alive[vil[i]] || 0) + 1; } });
    if ((cam.pitch > .38 || cam.dist < 620) && !(hi >= NP)) Object.keys(alive).filter(function (v) { return !marks.some(function (m) { return m.n === v; }); }).sort(function (a, b) { return alive[b] - alive[a]; }).forEach(function (v) { var m = D.places[v], q = proj([m[0] - AX, cam.y < -8 ? cam.y : 0, m[1] - AZ]); if (q) { put(v, q[0], q[1], 13, false, "#CFE3B8", .95, true); } });
    if (!path && cam.pitch < .9) order.forEach(function (i) { var d = Math.hypot(pos[i][0] - eye[0], pos[i][1] - eye[1], pos[i][2] - eye[2]); if (!P[i].L && d < cam.dist * .99 && P[i].w > cam.dist / 95 / slim / slim && Math.abs(pos[i][1] - cam.y) < cam.dist * .4) person(i, .9); });
    [1900, 1800, 1700, 1600].forEach(function (c) { var q = proj([Math.cos(cam.yaw) * -cam.dist * .36 + cam.x, Y(c), Math.sin(cam.yaw) * cam.dist * .36 + cam.z]); if (q && front < Y(c) && cam.pitch < .5 && !rows.some(function (r) { return q[0] + 36 > r[0] && Math.max(14, q[0]) < r[2] && q[1] + 8 > r[1] && q[1] - 8 < r[3]; })) { g2.globalAlpha = .6; g2.font = '700 15px "Latin Modern",serif'; g2.fillStyle = "#F6EEDA"; g2.fillText(c, Math.max(14, q[0]), q[1]); g2.globalAlpha = 1; } });
    hud.querySelector("b").textContent = y; hud.querySelector("span").textContent = (n === 1 ? U.hud1 : U.hud.replace("{n}", n)); if (document.activeElement !== slider || !sliding) slider.value = y;
  }
  // names above the ground: the chosen ones first, then the towns, then the others in the order of living.js. A name that does not fit beside its pear moves a little and gets a line; what does not fit at all is left out
  var tags = [], slot = [], SLOTS = []; [0, 16, 32, 48, 64, 84, 104].forEach(function (v) { [0, 18, 40, 64, 96].forEach(function (h) { [1, -1].forEach(function (d) { [1, -1].forEach(function (e) { if (v || e > 0) SLOTS.push([d, h, v * e, v * 1.3 + h]); }); }); }); }); SLOTS.sort(function (a, b) { return a[3] - b[3]; }); var SLOTD = SLOTS.filter(function (c) { return c[2] && c[3] < 66; }); // a dry leaf sits on a branch: its name goes above or below
  var order2 = [], tryNext = null;
  function scale(w) { return H / 2 / Math.tan(FOV / 2) / w; }
  function behind(p) { // is the crown or the trunk between the eye and this point?
    var a = [(eye[0] - p[0]) / RX / .78, (eye[1] - p[1]) / RY / .86, (eye[2] - p[2]) / RX / .78], o = [p[0] / RX / .78, (p[1] - Hc) / RY / .86, p[2] / RX / .78], A2 = a[0] * a[0] + a[1] * a[1] + a[2] * a[2], B2 = a[0] * o[0] + a[1] * o[1] + a[2] * o[2], C2 = o[0] * o[0] + o[1] * o[1] + o[2] * o[2] - 1, D2 = B2 * B2 - A2 * C2;
    return B2 < 0 && (C2 <= 0 || D2 > 0) || Math.hypot(p[0], p[2]) < 26 && p[1] < 60 && p[0] * eye[0] + p[2] * eye[2] < 0;
  }
  function upper(used, hi, path) {
    tags = []; if (cam.y < -260) return; var Q = [], own = [], mine = {}, S = W < 861 ? 14 : 15, strings = [], far = path ? 12 : cam.pitch > .9 ? 240 : cam.dist > 760 ? 56 : 150; if (hi >= NP) mine[hi - NP] = 1; if (point != null) mine[point] = 1;
    A.forEach(function (p, k) { var v = pos[NP + k], q = proj(v), r; if (!q || q[0] < 0 || q[0] > W || q[1] < 56 || q[1] > H) return; r = scale(q[2]); Q.push({ k: k, x: q[0], y: q[1], w: q[2], r: r * (p.dead ? 4 : 6), hid: behind(v), on: mine[k] ? 2 : path && path[NP + k] ? 1 : 0 }); if (!p.dead) own.push([q[0] - r * 5, q[1] - r * 9, q[0] + r * 5, q[1] + r * 8, k]); });
    function clear(b, k) { return !(b[0] < 4 || b[2] > W - 4 || b[1] < 54 || b[3] > H - 4) && !used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }) && !own.some(function (u) { return u[4] !== k && b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
    var night = cam.pitch > .9; // over the map the names are light
    function ink(t, x, y, col, al) { if (night) col = { "#14301D": "#F6EEDA", "#6E5A3C": "#D3C19A", "#2E6B2B": "#F0D248" }[col]; g2.globalAlpha = al; g2.strokeStyle = night ? "rgba(24,30,18,.9)" : "rgba(231,241,243,.9)"; g2.lineWidth = 4; g2.strokeText(t, x, y); g2.fillStyle = col; g2.fillText(t, x, y); g2.globalAlpha = 1; }
    function line(o, c, b) { return [o.x + c[0] * o.r * .5, o.y, c[0] > 0 ? b[0] : b[2], o.y + c[2]]; }
    function side(l, x, y) { return (l[2] - l[0]) * (y - l[1]) - (l[3] - l[1]) * (x - l[0]); }
    function free2(l, k, loose) { // a line between a pear and its name crosses no other line, name or pear
      if (strings.some(function (m) { return side(l, m[0], m[1]) * side(l, m[2], m[3]) < 0 && side(m, l[0], l[1]) * side(m, l[2], l[3]) < 0; })) return false;
      for (var t = .15; t < 1; t += .14) { var x = l[0] + (l[2] - l[0]) * t, y = l[1] + (l[3] - l[1]) * t; if (used.some(function (u) { return x > u[0] && x < u[2] && y > u[1] && y < u[3]; }) || !loose && own.some(function (u) { return u[4] !== k && x > u[0] && x < u[2] && y > u[1] && y < u[3]; })) return false; } return true;
    }
    // from above every town gets a list of its people next to the tree, household by household, with one line to their pears
    function lists() {
      marks.forEach(function (m) { m.box = null; }); if (cam.pitch < .9) return; var z = W < 861 ? 12 : 14, lh = z + 3, mid = proj([0, Hc, 0]), dots = own.concat(marks.map(function (m) { var q = proj(m.p) || [-99, -99]; return [q[0] - 6, q[1] - 6, q[0] + 6, q[1] + 6, -1]; }));
      function hit(b, l) { return l.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
      function cuts(l, b) { for (var t = 0; t < .96; t += .05) { var x = l[0] + (l[2] - l[0]) * t, y = l[1] + (l[3] - l[1]) * t; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) return true; } return false; }
      function crossing(l, m) { return side(l, m[0], m[1]) * side(l, m[2], m[3]) < 0 && side(m, l[0], l[1]) * side(m, l[2], l[3]) < 0; }
      var L = marks.map(function (m) {
        var o = { m: m, x: 0, y: 0, n: 0, h: z + 6, w: 0, q: [] }; g2.font = "700 " + (z + 2) + 'px "Clear Sans",sans-serif'; o.w = g2.measureText(m.n).width; g2.font = "700 " + z + 'px "Clear Sans",sans-serif';
        m.who.forEach(function (h) { h.forEach(function (k) { o.w = Math.max(o.w, g2.measureText(A[k].n).width); o.h += lh; Q.forEach(function (p) { if (p.k === k) { o.x += p.x; o.y += p.y; o.n++; o.q.push(p); } }); }); o.h += 5; }); o.x /= o.n; o.y /= o.n; return o;
      }).filter(function (o) { return o.n; });
      function place(names) { // the towns in this order; the largest first where the order says nothing
        var all = [], lead = [], got = [], no = []; function at(o) { var n = names.indexOf(o.m.n); return n < 0 ? 1e4 - o.h : n; }
        L.slice().sort(function (a, b) { return at(a) - at(b); }).forEach(function (o) { var t = spot(o, all, lead); if (!t) { no.push(o.m.n); return; } all.push(t[0]); lead.push(t[1]); t.o = o; got.push(t); }); return { names: names, l: got, next: no.concat(got.map(function (t) { return t.o.m.n; })) };
      }
      function spot(o, all, lead) {
        var best = null, low = 1e9, out = Math.atan2(o.y - mid[1], o.x - mid[0]);
        function box(c) { var b = [c[0] - 5, c[1] - 4, c[0] + o.w + 5, c[1] + o.h], ax = Math.max(b[0], Math.min(b[2], o.x)), ay = Math.max(b[1], Math.min(b[3], o.y)); if (b[0] < 5 || b[2] > W - 5 || b[1] < 58 || b[3] > H - 6 || hit(b, used) || hit(b, dots) || hit(b, all)) return null; var l = [ax, ay, o.x, o.y]; if (all.some(function (u) { return cuts(l, u); }) || lead.some(function (u) { return crossing(l, u) || cuts(u, b); })) return null; return [b, l]; }
        for (var r = 20; r < 420; r += 14) for (var j = 0; j < 28; j++) {
          var a = out + j / 28 * 2 * Math.PI, cx = Math.cos(a), sy = Math.sin(a), c = [o.x + cx * (r + o.w / 2) - o.w / 2, o.y + sy * (r + o.h / 2) - o.h / 2], cost = r + 46 * (1 - Math.cos(a - out)) - (o.m.off && Math.hypot(c[0] - o.x - o.m.off[0], c[1] - o.y - o.m.off[1]) < 12 ? 40 : 0); if (cost >= low) continue; var t = box(c); if (t) { best = [t[0], t[1], c, cost]; low = cost; }
        }
        return best;
      }
      // the lists are set in the order that worked last time; when a town finds no room, it goes first in the next attempt
      var got = place(order2); if (got.l.length < L.length) { var alt = place(tryNext || got.next); tryNext = alt.next; function people(g) { return g.l.reduce(function (n, t) { return n + t.o.n; }, 0); } if (people(alt) > people(got)) { got = alt; order2 = alt.names; } }
      L.forEach(function (o) { o.m.off = null; }); got.l.forEach(function (best) { var o = best.o; o.c = best[2]; o.m.off = [o.c[0] - o.x, o.c[1] - o.y]; o.m.box = best;
        g2.lineCap = "round"; [["rgba(32,25,20,.7)", 4], ["#CFE3B8", 1.5]].forEach(function (l) { g2.strokeStyle = l[0]; g2.lineWidth = l[1]; g2.beginPath(); g2.moveTo(best[1][0], best[1][1]); g2.lineTo(best[1][2], best[1][3]); g2.stroke(); });
        o.right = best[1][0] < o.x - 4 && best[0][2] < o.x; g2.textAlign = o.right ? "right" : "left"; var x = o.right ? o.c[0] + o.w : o.c[0], y = o.c[1] + z * .6 + 2;
        function say(t, size, bold, col, al) { g2.font = (bold ? "700 " : "400 ") + size + 'px "Clear Sans",sans-serif'; g2.globalAlpha = al; g2.strokeStyle = "rgba(24,30,18,.9)"; g2.lineWidth = 4; g2.strokeText(t, x, y); g2.fillStyle = col; g2.fillText(t, x, y); g2.globalAlpha = 1; }
        say(o.m.n, z + 2, true, "#F0D248", 1); y += 3;
        o.m.who.forEach(function (h) { h.forEach(function (k) { y += lh; var q = o.q.filter(function (p) { return p.k === k; })[0], on = q ? q.on : 0; if (q) q.said = true; say(A[k].n, z, on === 2, "#F6EEDA", path && !on ? .7 : 1); tags.push([[best[0][0], y - lh / 2, best[0][2], y + lh / 2], NP + k]); }); y += 5; }); g2.textAlign = "left";
      });
      got.l.forEach(function (b) { used.push(b[0]); });
    }
    function name(o) {
      var p = A[o.k], z = p.dead ? S - 2 : S, w, box, al = o.on || !path ? 1 : .75; g2.font = (o.on === 2 ? "700 " : "400 ") + z + 'px "Clear Sans",sans-serif'; var first = !path && firsts.indexOf(o.k) >= 0, loose = false, txt = [p.b || p.d ? p.n + "  " + (p.b || "") + "–" + (p.d || "") : "", p.n].filter(Boolean), say; // the years are the first thing to go when there is no room
      function fit(c) { var x = c[0] > 0 ? o.x + o.r + 4 + c[1] : o.x - o.r - 4 - c[1] - w, y = o.y + c[2], b = [x - 3, y - z * .6, x + w + 3, y + z * .6]; if (!clear(b, o.k) || c[3] > 12 && !free2(line(o, c, b), o.k, loose)) return false; box = b; slot[o.k] = c; return true; }
      function fits() { return txt.some(function (x) { say = x; w = g2.measureText(x).width; return slot[o.k] && fit(slot[o.k]) || (p.dead ? SLOTD : SLOTS).some(function (c) { return (o.on || p.dead || c[3] <= far || first) && fit(c); }); }); }
      if (!fits() && !(first && (loose = true) && fits())) { if (o.on < 2) return; slot[o.k] = null; var x0 = Math.max(6, Math.min(W - w - 6, o.x + o.r + 4)); box = [x0 - 3, o.y - z * .6, x0 + w + 3, o.y + z * .6]; }
      var c = slot[o.k]; used.push(box); tags.push([box, NP + o.k]);
      if (c && c[3] > 12) { var n = line(o, c, box); strings.push(n); g2.globalAlpha = al * .8; g2.lineCap = "round"; (night ? [["rgba(32,25,20,.7)", 4], ["#CFE3B8", 1.2]] : [["rgba(231,241,243,.8)", 3], ["#4C6A50", 1.1]]).forEach(function (l) { g2.strokeStyle = l[0]; g2.lineWidth = l[1]; g2.beginPath(); g2.moveTo(n[0], n[1]); g2.lineTo(n[2], n[3]); g2.stroke(); }); g2.globalAlpha = 1; }
      ink(say, box[0] + 3, o.y + (c ? c[2] : 0), p.dead ? "#6E5A3C" : "#14301D", p.dead ? al * .92 : al);
    }
    lists(); Q.sort(function (a, b) { return a.w - b.w; }); [2, 1].forEach(function (n) { Q.forEach(function (o) { if (o.on === n && !o.said) name(o); }); });
    marks.forEach(function (m) { // a town always has its sign: beside its mark if it can, otherwise a little further away with a line, and at the worst over a pear
      var q = proj(m.p), z = S + 1, w; if (!q || q[0] < 0 || q[0] > W || q[1] > H || m.p[1] < cam.y - 400) return; g2.font = "700 " + z + 'px "Clear Sans",sans-serif'; w = g2.measureText(m.n).width; var l = -w / 2;
      var at = [[l, 15], [10, 0], [-10 - w, 0], [l, -15], [l, 32], [10, 20], [-10 - w, 20], [10, -20], [-10 - w, -20], [l, 50], [l, -34], [24, 40], [-24 - w, 40], [24, -40], [-24 - w, -40], [l, 70]];
      if (m.box) return; if (cam.pitch < .5) at.length = 11; [0, 1].some(function (over) { return at.some(function (c) {
        var x = q[0] + c[0], y = q[1] + c[1], b = [x - 4, y - z * .62, x + w + 4, y + z * .62]; if (over ? b[0] < 0 || b[2] > W || used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }) : !clear(b, -1)) return false;
        if (Math.abs(c[1]) > 30) { g2.strokeStyle = "#8FBF7A"; g2.lineWidth = 1.4; g2.beginPath(); g2.moveTo(q[0], q[1]); g2.lineTo(Math.max(b[0], Math.min(b[2], q[0])), c[1] > 0 ? b[1] : b[3]); g2.stroke(); }
        used.push(b); ink(m.n, x, y, "#2E6B2B", 1); return true; }); });
    });
    Q.sort(function (a, b) { return a.k - b.k || a.w - b.w; }).forEach(function (o) { if (!o.on && !o.said && !o.hid && !(path && o.w > cam.dist)) name(o); });
  }
  function up(i) { var s = {}, q = [i]; while (q.length) { var a = q.pop(); if (s[a]) continue; s[a] = 1; P[a].c.forEach(function (c) { q.push(c); }); } return s; }
  // what lights up. An ancestor: the way up to the surface. Somebody above the ground: the way along the branches to their parents, grandparents and into the first roots; what lies below those roots stays as it is, everything else goes dark
  function way(a, b, s) { var seen = {}, n, top; function on(n) { s[wid(n)] = n < bole1 ? 2.55 : 2; } for (n = a; n >= 0; n = wood[n]) seen[n] = 1; for (n = b; n >= 0 && !seen[n]; n = wood[n]) on(n); top = n; for (n = a; n >= 0 && n !== top; n = wood[n]) on(n); }
  function reach(i) {
    if (i < NP) { var u = up(i); (kidsUp[i] || []).forEach(function (c) { way(seat[c], -1, u); u[NP + c] = 2.3; }); return u; }
    var s = {}, q = [i - NP]; while (q.length) {
      var a = q.pop(); if (s[NP + a]) continue; s[NP + a] = NP + a === i ? 2 : 2.3; A[a].parents.forEach(function (b) { way(seat[a], seat[b], s); q.push(b); });
      A[a].roots.forEach(function (r) { way(seat[a], -1, s); s[r] = 1.2; var l = parents[r].slice(); while (l.length) { var x = l.pop(); if (!s[x]) { s[x] = -1; l.push.apply(l, parents[x]); } } });
    } return s;
  }
  var lamp = {}; function light() {
    var i = sel != null ? sel : hover, s = lamp = i == null ? {} : reach(i), k; for (k = 0; k < n0; k++) hiA[k] = I[k] < 0 ? -1 : s[I[k]] || (I[k] < NP ? 0 : 3); for (k = 0; k < P.length; k++) hiD[k] = s[k] || 0; gl.bindBuffer(gl.ARRAY_BUFFER, bH); gl.bufferData(gl.ARRAY_BUFFER, hiA, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, bDH); gl.bufferData(gl.ARRAY_BUFFER, hiD, gl.DYNAMIC_DRAW);
    var lit = []; if (i != null) for (k = 0; k < F.length; k += 3) if (hiA[F[k]] > .5 && hiA[F[k]] < 2.2) lit.push(F[k], F[k + 1], F[k + 2]); nLit = lit.length; if (nLit) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bLit); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(lit), gl.DYNAMIC_DRAW); } }

  // ---- movement
  function lim() { goal.pitch = Math.max(-.1, Math.min(1.45, goal.pitch)); goal.dist = Math.max(170, Math.min(NA ? 2400 : 1700, goal.dist)); goal.y = Math.max(FARTHEST, Math.min(NA ? 250 : 110, goal.y)); }
  var last = 0, dirty = true; function wake() { dirty = true; }
  function loop(t) {
    var dt = Math.min(.05, (t - last) / 1000); last = t; if (turning && !down) { goal.yaw += dt * .11; if (NA && fitted && sel == null) goal.dist = whole(goal.yaw).dist; dirty = true; } if (front > FARTHEST - 40) { front -= dt * (90 - front) * .62; dirty = true; }
    var e = calm ? 1 : 1 - Math.exp(-dt * 6.5), mv = 0; for (var k in cam) { var d = goal[k] - cam[k]; mv += Math.abs(d) * (k === "yaw" || k === "pitch" ? 200 : 1); cam[k] += d * e; } if (mv > .05) dirty = true;
    if (dirty) { dirty = false; draw(); } requestAnimationFrame(loop);
  }
  var rows = []; function measure() { rows = [].map.call(document.querySelectorAll(".left3,.z3,.hud3"), function (e) { var r = e.getBoundingClientRect(); return [r.left - 8, r.top - 6, r.right + 8, r.bottom + 6]; }); wake(); } // where the buttons are: no names there
  function size() { W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); [cv, ov].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; }); measure(); }
  var down = 0, pts = {}, moved = 0, pinch = null, turnB = document.getElementById("turn"); function turn(on) { turning = on; turnB.textContent = on ? U.stop : U.turn; turnB.setAttribute("aria-pressed", on); measure(); }
  var point = null; // the pear under the mouse, also while somebody else is chosen
  function above(x, y, max) {
    var b = null, d = 1; tags.forEach(function (t) { if (x > t[0][0] && x < t[0][2] && y > t[0][1] && y < t[0][3]) b = t[1]; }); if (b != null) return b;
    A.forEach(function (p, k) { var q = proj(pos[NP + k]), r; if (!q || q[1] < 52 || behind(pos[NP + k])) return; r = scale(q[2]); var e = Math.hypot((q[0] - x) / Math.max(max, r * 8), (q[1] - y) / Math.max(max, r * 11)) + q[2] / cam.dist * .05; if (e < d) { d = e; b = NP + k; } }); return b;
  }
  function at(x, y, max) { var b = above(x, y, max), d = max; if (b != null) return b; function t(i, p) { if (p[1] < front) return; var q = proj(p); if (!q) return; var e = Math.hypot(q[0] - x, q[1] - y) + q[2] / cam.dist * 3; if (e < d) { d = e; b = i; } } P.forEach(function (p, i) { t(i, pos[i]); }); if (b == null) lines.forEach(function (l) { l[1].forEach(function (p) { t(l[0], p); }); }); return b; }
  ov.addEventListener("pointerdown", function (e) { ov.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.clientX, e.clientY]; down++; if (down === 1) moved = 0; pinch = null; if (turning) turn(false); });
  ov.addEventListener("pointermove", function (e) {
    var o = pts[e.pointerId]; if (!o) { if (e.pointerType !== "mouse") return; if (NA) { var a0 = above(e.clientX, e.clientY, 15); a0 = a0 == null ? null : a0 - NP; if (a0 !== point) { point = a0; if (sel != null) ov.style.cursor = a0 == null ? "" : "pointer"; wake(); } } if (sel == null) { var h = at(e.clientX, e.clientY, 15); if (h !== hover) { hover = h; ov.style.cursor = h == null ? "" : "pointer"; light(); wake(); } } return; }
    var dx = e.clientX - o[0], dy = e.clientY - o[1], k = Object.keys(pts); pts[e.pointerId] = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy); if (moved < 5) return;
    if (k.length > 1) { var a = pts[k[0]], b = pts[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) goal.dist *= pinch / d; pinch = d; fitted = false; goal.pitch += dy * .0025; goal.yaw -= dx * .002; }
    else { goal.yaw -= dx * .0065; if (e.pointerType === "mouse") goal.pitch += dy * .006; else goal.y += dy * goal.dist / H * .62; } lim(); wake();
  });
  function rel(e) { if (!pts[e.pointerId]) return; if (down === 1 && moved < 6 && e.type === "pointerup") { var i = at(e.clientX, e.clientY, e.pointerType === "mouse" ? 15 : 28); if (i != null) show(i, false); else close(); } delete pts[e.pointerId]; down = Math.max(0, down - 1); pinch = null; }
  ov.addEventListener("pointerup", rel); ov.addEventListener("pointercancel", rel);
  ov.addEventListener("wheel", function (e) { e.preventDefault(); if (e.ctrlKey || e.metaKey) { goal.dist *= Math.exp(e.deltaY * .01); fitted = false; } else { goal.y -= e.deltaY * goal.dist / H * .55; goal.yaw += e.deltaX * .003; } lim(); wake(); }, { passive: false });
  ov.addEventListener("keydown", function (e) { var m = { ArrowLeft: ["yaw", -.14], ArrowRight: ["yaw", .14], ArrowUp: ["y", 40], ArrowDown: ["y", -40], "+": ["dist", -90], "=": ["dist", -90], "-": ["dist", 90], PageUp: ["pitch", .12], PageDown: ["pitch", -.12] }[e.key]; if (m) { turn(false); fitted = false; goal[m[0]] += m[1]; lim(); wake(); e.preventDefault(); } });
  function near(a, b) { while (b - a > Math.PI) b -= 2 * Math.PI; while (b - a < -Math.PI) b += 2 * Math.PI; return b; }
  function fly(i) { var p = pos[i], sh = W > 860 ? .1 : 0; turn(false); fitted = false; goal.yaw = near(cam.yaw, Math.atan2(p[0], p[2]) - .35 + sh); goal.pitch = .2; goal.dist = W > 860 ? 520 : 640; goal.x = p[0] * .6; goal.z = p[2] * .6; goal.y = p[1] + 26 - (W > 860 ? 0 : 95); lim(); wake(); }
  function flyUp(k) { var p = pos[NP + k], wide = W > 860; turn(false); fitted = false; goal.yaw = near(cam.yaw, Math.atan2(p[0], p[2]) - (wide ? .5 : .3)); goal.pitch = .17; goal.dist = wide ? 520 : 720; goal.x = p[0] * .62; goal.z = p[2] * .62; goal.y = wide ? Math.max(60, p[1] - 25) : p[1] - 110; lim(); wake(); }
  function free() { goal.x = goal.z = 0; }
  // the view that shows the whole tree: the crown under the bar, the branches between the left and the right edge, the first roots below
  function whole(yaw) {
    var t = Math.tan(FOV / 2), y = W > 860 ? 42 : 8, c = Math.cos(yaw), q = Math.sin(yaw), d = Math.max(900, (294 - y) / t / (1 - 190 / H)); if (W < 861) d = Math.max(NA ? 900 : 1250, (294 - y) / t / (1 - 230 / H));
    for (var i = NP; i < NP + NA; i++) d = Math.max(d, pos[i][0] * q + pos[i][2] * c + (Math.abs(pos[i][0] * c - pos[i][2] * q) + 9) * H / t / (W - 36)); return { y: y, dist: d };
  }
  var fitted = true; // until somebody zooms, the distance follows the turning tree
  document.getElementById("side").onclick = function () { free(); var w = whole(goal.yaw); fitted = true; goal.pitch = .08; goal.dist = w.dist; goal.y = w.y; wake(); }; document.getElementById("above").onclick = function () { free(); fitted = false; goal.pitch = 1.35; goal.yaw = near(cam.yaw, 0); goal.y = NA ? 0 : Math.min(goal.y, 0); goal.dist = 1150; if (NA && W < 861) { var x = marks.map(function (m) { return m.p[0]; }).concat(0), z = marks.map(function (m) { return m.p[2]; }).concat(0), a = Math.min.apply(0, x), b = Math.max.apply(0, x); goal.x = (a + b) / 2; goal.z = (Math.min.apply(0, z) + Math.max.apply(0, z)) / 2; goal.dist = Math.max(1150, Math.min(2200, (b - a + 110) * .62 * H / W / Math.tan(FOV / 2))); } turn(false); wake(); };
  document.getElementById("zin").onclick = function () { goal.dist *= .72; fitted = false; lim(); wake(); }; document.getElementById("zout").onclick = function () { goal.dist *= 1.38; fitted = false; lim(); wake(); }; turnB.onclick = function () { turn(!turning); };
  var sliding = false; slider.addEventListener("input", function () { sliding = true; goal.y = Y(+slider.value); lim(); wake(); }); slider.addEventListener("change", function () { sliding = false; });

  // ---- card and stories
  var card = document.getElementById("card"), tales = window.TALES, at3 = -1, keys = window.TOUR; function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function span(p) { return (p.b ? (p.ba ? U.about + " " : "") + p.b : U.about + " " + p.y) + (p.d ? "–" + p.d : ""); }
  function link(i) { var b = el("button", "p", P[i].n), d = el("dd"); b.type = "button"; b.onclick = function () { show(i, true); }; d.appendChild(b); d.appendChild(document.createTextNode(" (" + span(P[i]) + ")")); return d; }
  function linkUp(k) { var b = el("button", "p", A[k].n), d = el("dd"); b.type = "button"; b.onclick = function () { show(NP + k, true); }; d.appendChild(b); return d; }
  function open(name) { card.hidden = false; card.innerHTML = ""; card.scrollTop = 0; var x = el("button", "x", "×"); x.type = "button"; x.setAttribute("aria-label", U.close); x.onclick = close; card.appendChild(x); card.appendChild(el("h2", "", name)); }
  function showUp(k, go) {
    sel = NP + k; hover = null; var p = A[k], d = el("dl"), folk = p.parents.concat(p.roots.map(function (r) { return -1 - r; })); open(p.n);
    if (p.born) card.appendChild(el("div", "", U.nee.replace("{s}", p.born))); if (p.dead) card.appendChild(el("div", "", p.b || p.d ? [p.b && U.born + " " + p.b, p.d && U.died + " " + p.d].filter(Boolean).join(", ") : U.dead));
    function row(t, l) { if (!l.length) return; d.appendChild(el("dt", "", t)); l.forEach(function (q) { d.appendChild(q < 0 ? link(-1 - q) : linkUp(q)); }); }
    if (p.town) { d.appendChild(el("dt", "", U.town)); d.appendChild(el("dd", "", p.town)); } row(U.parents, folk); if (p.partner != null) row(U.partner, [p.partner]);
    row(U.siblings, A.map(function (_, c) { return c; }).filter(function (c) { return c !== k && (A[c].parents.some(function (q) { return p.parents.indexOf(q) >= 0; }) || A[c].roots.some(function (r) { return p.roots.indexOf(r) >= 0; })); })); row(U.children, kidsOf(k));
    card.appendChild(d); light(); wake(); if (go) flyUp(k);
  }
  function show(i, go) {
    if (i >= NP) { showUp(i - NP, go); return; }
    sel = i; hover = null; var p = P[i], ups = kidsUp[i] || []; open(p.n);
    card.appendChild(el("div", "", (p.b ? U.born + " " + (p.ba ? U.about + " " : "") + p.b : U.est.replace("{y}", p.y)) + (p.d ? ", " + U.died + " " + p.d : ""))); if (p.h) card.appendChild(el("div", "", (p.nm ? U.nomaiden : U.husband).replace("{s}", p.h)));
    if (p.q || p.u) card.appendChild(el("p", "warn", p.q ? U.unproven : U.unproven2)); if (tales[i]) { var t = el("div", "tale"); t.appendChild(el("b", "", tales[i][0])); t.appendChild(document.createTextNode(tales[i][1])); card.appendChild(t); if (W < 861) { var nb = el("button", "btn", document.getElementById("next").textContent); nb.type = "button"; nb.onclick = function () { tour(1); }; nb.style.marginTop = "14px"; card.appendChild(nb); } }
    var d = el("dl"), a = function (k, v) { d.appendChild(el("dt", "", k)); d.appendChild(v); }; if (p.p) a(U.village, el("dd", "", p.p)); if (p.t) a(U.trade, el("dd", "", p.t.map(function (k) { return U.trades[k] || k; }).join(", ")));
    d.appendChild(el("dt", "", U.parents)); if (parents[i].length) parents[i].forEach(function (k) { d.appendChild(link(k)); }); else d.appendChild(el("dd", "", U.noparents)); d.appendChild(el("dt", "", ups.length + p.c.length > 1 && ups.length ? U.children : U.child)); p.c.forEach(function (k) { d.appendChild(link(k)); }); ups.forEach(function (k) { d.appendChild(linkUp(k)); }); if (!p.c.length && !ups.length) d.appendChild(el("dd", "", U.private)); card.appendChild(d);
    light(); wake(); if (go) fly(i);
  }
  function close() { if (sel == null) return; sel = null; card.hidden = true; free(); light(); wake(); }
  function tour(s) { front = -1e9; at3 = (at3 + s + keys.length) % keys.length; show(keys[at3], true); } document.getElementById("next").onclick = function () { tour(1); }; document.getElementById("prev").onclick = function () { tour(at3 < 0 ? 0 : -1); };
  addEventListener("keydown", function (e) { if (e.key === "Escape") close(); }); addEventListener("resize", size);
  window.R3 = { cam: cam, goal: goal, show: show, jump: function (o) { turn(false); for (var k in o) goal[k] = cam[k] = o[k]; front = -1e9; wake(); draw(); }, info: function () { return n0 + " points, " + F.length / 3 + " triangles"; } };
  size(); (function () { // a narrow screen starts from the side where the branches spread least
    if (W < 861 && NA) for (var a = cam.yaw, b = a, best = 1e9; a < cam.yaw + 6.28; a += .1) { var d = whole(a).dist; if (d < best) { best = d; b = a; } } if (b != null) cam.yaw = goal.yaw = b; var w = whole(cam.yaw); cam.dist = goal.dist = w.dist; cam.y = goal.y = w.y;
  })(); turn(turning); light(); if (document.fonts) document.fonts.ready.then(measure); requestAnimationFrame(function (t) { last = t; loop(t); });
})();
