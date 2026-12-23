(function () {
  "use strict";
  var D = window.FAM, U = window.UI, P = D.people, cv = document.getElementById("map"), R = new Roots(cv, D), W, H, dpr, S = 1, L = 0, T = 0, sel = null, card = document.getElementById("card"), q = document.getElementById("q"), list = document.getElementById("hits");
  var parents = P.map(function () { return []; }); P.forEach(function (p, i) { p.c.forEach(function (c) { parents[c].push(i); }); });
  var order = P.map(function (p, i) { return i; }).sort(function (a, b) { return (P[b].L ? 1e4 : 0) + P[b].w - (P[a].L ? 1e4 : 0) - P[a].w; });
  var WX = Math.max(3600, P.length * 5.6), KY = 6.2, tales = window.TALES || {};
  R.layout({ x0: 0, sx: WX, trunk: P.reduce(function (a, p) { return p.L ? p.x : a; }, .4) * WX, k: KY, wide: 1.5 });
  function bounds() { return { l: -90, r: WX + 90, t: -40, b: R.Y(D.first) + 80 }; }
  var tick = false; function ask() { if (!tick) { tick = true; requestAnimationFrame(draw); } }
  function draw() {
    tick = false; var v = { w: W, h: H, top: T, left: L, scale: S, dpr: dpr }, g = R.g; R.hi = sel == null ? hover : sel; R.draw(v);
    if (T < 0) { g.fillStyle = "#DCEAF0"; g.fillRect(0, 0, W, -T * S); }
    g.font = '400 13px "Clear Sans",sans-serif'; g.textBaseline = "middle"; // years on the left edge
    var step = KY * S * 10 > 34 ? 10 : KY * S * 25 > 34 ? 25 : 50;
    for (var y = 1500; y <= D.ground; y += step) { var yy = (R.Y(y) - T) * S; if (yy < 74 || yy > H - 20) continue; g.fillStyle = "rgba(243,233,210,.62)"; g.fillText(y, 10, yy); g.fillStyle = "rgba(243,233,210,.12)"; g.fillRect(46, yy, W, 1); }
    var l = order.filter(function (i) { return P[i].L || P[i].w > 30 / Math.pow(S, 2.4) - 3; });
    if (R.hi != null) { var hp = R.path(R.hi); l = order.filter(function (i) { return hp[i]; }).concat(S > 1.1 ? l.filter(function (i) { return !hp[i]; }) : []); }
    R.labels({ w: W, h: H, top: T, left: L, scale: S, blocked: [[0, 0, 44, H], [0, 0, W, 66]].concat(card.hidden || W < 861 ? [] : [[W - 376, 0, W, 84 + card.offsetHeight]]) }, l, 14);
  }
  function clamp() { var b = bounds(), vw = W / S, vh = H / S; L = Math.min(b.r - vw * .35, Math.max(b.l - vw * .65, L)); T = Math.min(b.b - vh * .4, Math.max(b.t - vh * .5, T)); }
  function fit() { var b = bounds(); S = Math.max(W < 860 ? H / (b.b - b.t) : 0, Math.min(W / (b.r - b.l), (H - 60) / (b.b - b.t))); L = (b.l + b.r) / 2 - W / S / 2; if (W < 860) L = R.trunk - W / S / 2; T = -60 / S; ask(); }
  function zoom(f, x, y) { var n = Math.min(7, Math.max(.16, S * f)); L += x / S - x / n; T += y / S - y / n; S = n; clamp(); ask(); }
  function size() { W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; ask(); }
  var fly; function go(i, z) {
    cancelAnimationFrame(fly); var s0 = S, s1 = Math.max(S, z || 1.5), sheet = W < 861, tx = R.X(P[i]) - (W / 2 - (sheet ? 0 : 150)) / s1, ty = R.Y(P[i].y) - (sheet ? H * .24 : H * .5) / s1, l0 = L, t0 = T, a = performance.now(), ms = matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 650;
    (function f(t) { var e = ms ? Math.min(1, (t - a) / ms) : 1; e = e < 0 ? 0 : 1 - Math.pow(1 - e, 3); S = s0 + (s1 - s0) * e; L = l0 + (tx - l0) * e; T = t0 + (ty - t0) * e; draw(); if (e < 1) fly = requestAnimationFrame(f); })(a);
  }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function span(p) { return (p.b ? (p.ba ? U.about + " " : "") + p.b : U.about + " " + p.y) + (p.d ? "–" + p.d : ""); }
  function link(i) { var b = el("button", "p", P[i].n), d = el("dd"); b.type = "button"; b.onclick = function () { open(i, true); }; d.appendChild(b); d.appendChild(document.createTextNode(" (" + span(P[i]) + ")")); return d; }
  function open(i, move) {
    sel = i; var p = P[i]; card.hidden = false; card.innerHTML = ""; var x = el("button", "x", "×"); x.type = "button"; x.setAttribute("aria-label", U.close); x.onclick = close; card.appendChild(x);
    card.appendChild(el("h2", "", p.n)); var born = p.b ? U.born + " " + (p.ba ? U.about + " " : "") + p.b : U.est.replace("{y}", p.y); card.appendChild(el("div", "", born + (p.d ? ", " + U.died + " " + p.d : "")));
    if (p.h) card.appendChild(el("div", "", (p.nm ? U.nomaiden : U.husband).replace("{s}", p.h)));
    if (p.q || p.u) card.appendChild(el("p", "warn", p.q ? U.unproven : U.unproven2));
    if (tales[i]) { var t = el("div", "tale"); t.appendChild(el("b", "", tales[i][0])); t.appendChild(document.createTextNode(tales[i][1])); card.appendChild(t); }
    var d = el("dl"), a = function (k, v) { d.appendChild(el("dt", "", k)); d.appendChild(v); };
    if (p.p) a(U.village, el("dd", "", p.p)); if (p.t) a(U.trade, el("dd", "", p.t.map(function (k) { return U.trades[k] || k; }).join(", ")));
    d.appendChild(el("dt", "", U.parents)); if (parents[i].length) parents[i].forEach(function (k) { d.appendChild(link(k)); }); else d.appendChild(el("dd", "", U.noparents));
    d.appendChild(el("dt", "", U.child)); if (p.c.length) p.c.forEach(function (k) { d.appendChild(link(k)); }); else d.appendChild(el("dd", "", U.private));
    card.appendChild(d); history.replaceState(null, "", "#" + p.i); if (move) go(i); else ask();
  }
  function close() { sel = null; card.hidden = true; history.replaceState(null, "", location.pathname); ask(); cv.focus(); }
  // pointer: drag, pinch, click
  var pts = {}, moved = 0, hover = null, dist = 0;
  function at(e) { return R.near(e.clientX / S + L, e.clientY / S + T, (e.pointerType === "mouse" ? 12 : 26) / S); }
  cv.addEventListener("pointerdown", function (e) { cv.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.clientX, e.clientY]; if (Object.keys(pts).length === 1) moved = 0; dist = 0; cancelAnimationFrame(fly); });
  cv.addEventListener("pointermove", function (e) {
    var o = pts[e.pointerId]; if (!o) { if (e.pointerType === "mouse") { var h = at(e); if (h !== hover) { hover = h; cv.classList.toggle("hit", h != null); ask(); } } return; }
    var k = Object.keys(pts), dx = e.clientX - o[0], dy = e.clientY - o[1]; pts[e.pointerId] = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
    if (k.length > 1) { var a = pts[k[0]], b = pts[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (dist) zoom(d / dist, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); dist = d; }
    if (moved > 5) { cv.classList.add("grab"); L -= dx / S / k.length; T -= dy / S / k.length; clamp(); ask(); }
  });
  function up(e) { if (pts[e.pointerId] && Object.keys(pts).length === 1 && moved < 6 && e.type === "pointerup") { var i = at(e); if (i != null) open(i); else if (sel != null) close(); } delete pts[e.pointerId]; dist = 0; cv.classList.remove("grab"); }
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  cv.addEventListener("wheel", function (e) { e.preventDefault(); if (e.ctrlKey || Math.abs(e.deltaX) < 1) zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0022)), e.clientX, e.clientY); else { L += e.deltaX / S; T += e.deltaY / S; clamp(); ask(); } }, { passive: false });
  cv.addEventListener("keydown", function (e) { var m = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key]; if (m) { L += m[0] / S; T += m[1] / S; clamp(); ask(); e.preventDefault(); } if (e.key === "+" || e.key === "=") zoom(1.3, W / 2, H / 2); if (e.key === "-") zoom(1 / 1.3, W / 2, H / 2); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") { if (!list.hidden) { list.hidden = true; q.value = ""; } else if (sel != null) close(); } });
  document.getElementById("zin").onclick = function () { zoom(1.45, W / 2, H / 2); }; document.getElementById("zout").onclick = function () { zoom(1 / 1.45, W / 2, H / 2); }; document.getElementById("fit").onclick = function () { cancelAnimationFrame(fly); fit(); };
  function flat(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  var hay = P.map(function (p) { return flat(p.n + " " + (p.h || "") + " " + (p.p || "") + " " + (p.dp || "")); });
  q.addEventListener("input", function () {
    var w = flat(q.value).split(/\s+/).filter(Boolean); list.innerHTML = ""; list.hidden = !w.length; if (!w.length) return;
    var f = order.filter(function (i) { return w.every(function (x) { return hay[i].indexOf(x) >= 0; }); }).slice(0, 40);
    if (!f.length) { var n = el("li"); n.appendChild(el("span", "", U.noresult)); list.appendChild(n); }
    f.forEach(function (i) { var l = el("li"), b = el("button", "", P[i].n + ", " + span(P[i]) + (P[i].p ? ", " + P[i].p : "")); b.type = "button"; b.onclick = function () { list.hidden = true; q.value = ""; open(i, true); }; l.appendChild(b); list.appendChild(l); });
  });
  q.form.addEventListener("submit", function (e) { e.preventDefault(); var b = list.querySelector("button"); if (b) b.click(); });
  addEventListener("resize", function () { size(); clamp(); }); function hash() { var h = location.hash.slice(1), i = P.findIndex(function (p) { return p.i === h; }); if (i >= 0) open(i, true); }
  addEventListener("hashchange", hash); size(); fit(); if (location.hash) hash(); if (document.fonts) document.fonts.ready.then(ask);
})();
