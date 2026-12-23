/* The roots in three dimensions. Left-right and front-back are the real map, down is time. Plain WebGL, no libraries. */
(function () {
  "use strict";
  var D = window.FAM, M = window.MAP, U = window.UI, P = D.people, K = 1.75, AX = M.tree[0], AZ = M.tree[1], FOV = 34 * Math.PI / 180;
  var cv = document.getElementById("gl"), ov = document.getElementById("over"), g2 = ov.getContext("2d"), gl = cv.getContext("webgl", { antialias: true, alpha: false });
  if (!gl || !gl.getExtension("OES_element_index_uint")) { document.getElementById("no3d").hidden = false; return; }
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
  var V = [], N = [], C = [], I = [], F = [], n0 = 0; // position, normal, colour, person, indices
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function norm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function tube(pts, rad, col, id, sides) {
    var base = n0, u = null;
    pts.forEach(function (p, i) {
      var t = norm(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)])); if (!u) u = norm(cross(t, Math.abs(t[1]) > .8 ? [1, 0, 0] : [0, 1, 0]));
      var w = cross(t, u); u = norm(cross(w, t)); w = norm(cross(t, u)); var r = rad(i / (pts.length - 1)), c = col(p, i / (pts.length - 1));
      for (var s = 0; s < sides; s++) {
        var a = s / sides * 6.28319, x = Math.cos(a), y = Math.sin(a), n = [u[0] * x + w[0] * y, u[1] * x + w[1] * y, u[2] * x + w[2] * y];
        V.push(p[0] + n[0] * r, p[1] + n[1] * r, p[2] + n[2] * r); N.push(n[0], n[1], n[2]); C.push(c[0], c[1], c[2]); I.push(id); n0++;
      }
      if (i) for (s = 0; s < sides; s++) { var a0 = base + (i - 1) * sides + s, a1 = base + (i - 1) * sides + (s + 1) % sides; F.push(a0, a1, a0 + sides, a1, a1 + sides, a0 + sides); }
    });
  }
  function thick(p) { return Math.pow(p.w, .5) * .42 * (p.L ? 1.9 : 1) + (p.L ? 1.1 : .34); }
  var lines = []; // a few points of every root, for finding the root under the pointer
  function root(i, a, b, ra, rb, first) {
    var p = P[i], h = Math.hypot(b[0] - a[0], b[2] - a[2]), len = Math.abs(b[1] - a[1]) + h, n = Math.max(7, Math.min(26, Math.round(len / 7))), ph = rnd(i) * 6.28, ph2 = rnd(i + 300) * 6.28, amp = Math.min(3.4, len * .035), fr = 5 + rnd(i + 900) * 5, pts = [];
    for (var s = 0; s <= n; s++) {
      var t = s / n, e = Math.min(1, t / (first ? 1 : .72)), k = first ? Math.sin(e * Math.PI / 2) : e * e * (3 - 2 * e), q = Math.sin(t * Math.PI);
      pts.push([a[0] + (b[0] - a[0]) * k + q * amp * Math.sin(t * fr + ph), a[1] + (b[1] - a[1]) * (first ? Math.pow(t, 1.9) : t), a[2] + (b[2] - a[2]) * k + q * amp * Math.sin(t * fr * .8 + ph2)]);
    }
    var col = function (q) { return p.L ? mix3(BARK, PEAR, Math.min(1, -q[1] / 26 + .15)) : mix3(BARK, ROOT, Math.min(1, -q[1] / 130)); }, sides = p.w > 25 || p.L ? 9 : 6;
    if (p.q) for (s = 0; s + 1 < pts.length; s += 2) tube([pts[s], pts[s + 1]], function () { return Math.max(.6, rb); }, col, i, sides); else tube(pts, function (t) { return ra + (rb - ra) * t; }, col, i, sides);
    lines.push([i, pts]);
  }
  var tops = P.map(function (p, i) { return i; }).filter(function (i) { return !P[i].c.length; });
  tops.forEach(function (i) { var a = Math.atan2(pos[i][2], pos[i][0]), r = 9; root(i, [Math.cos(a) * r, 5, Math.sin(a) * r], pos[i], thick(P[i]) * 1.5 + .8, thick(P[i]), true); });
  P.forEach(function (p, i) { p.c.forEach(function (c) { root(i, pos[c], pos[i], Math.min(thick(P[c]), thick(p) * 1.12), thick(p)); }); });
  P.forEach(function (p, i) { if (parents[i].length) return; var l = 9 + rnd(i) * 13, e = [pos[i][0] + (rnd(i + 3) - .5) * 9, pos[i][1] - l, pos[i][2] + (rnd(i + 4) - .5) * 9], m = [(pos[i][0] + e[0]) / 2 + (rnd(i + 5) - .5) * 3, pos[i][1] - l * .55, (pos[i][2] + e[2]) / 2]; tube([pos[i], m, e], function (t) { return thick(p) * (1 - t) + .06; }, function () { return p.L ? PEAR : ROOT; }, i, 5); });
  var rootIdx = F.length;

  // ---- the pear tree
  var LEAVES = ["#24482A", "#2C5530", "#3F6E38", "#5C8A3E", "#7FA44C"].map(hex), Hc = 178, RX = 74, RY = 104, clump = [], R0 = 1000;
  tube([[0, -3, 0], [0, 3, 0], [0, 14, 0], [1, 50, 0], [-1, 110, 1], [2, 180, 0], [0, 250, 0]], function (t) { return [17, 13.5, 10.5, 8.6, 6.6, 3.8, 1][Math.round(t * 6)]; }, function () { return BARK; }, -1, 12);
  for (var t0 = 0; t0 < 5000 && clump.length < 62; t0++) {
    var u = rnd(R0++) * 2 - 1, an = rnd(R0++) * 6.283, rr = Math.pow(rnd(R0++), .42), yy = u * rr, xr = Math.sqrt(Math.max(0, 1 - u * u)) * rr, wdt = 1 - .28 * Math.max(0, yy);
    var c = [Math.cos(an) * xr * RX * wdt, Hc + yy * RY, Math.sin(an) * xr * RX * wdt]; if (clump.every(function (o) { return Math.hypot(o[0] - c[0], o[1] - c[1], o[2] - c[2]) > 25; })) clump.push(c);
  }
  clump.forEach(function (c, j) {
    var y0 = Math.max(62, c[1] - 26 - Math.hypot(c[0], c[2]) * .75); tube([[0, y0, 0], [c[0] * .35, y0 + (c[1] - y0) * .5, c[2] * .35], c], function (t) { return 2.9 * (1 - t) + .5; }, function () { return BARK; }, -1, 5);
    for (var l = 0; l < 46; l++) {
      var s = j * 100 + l + 5000, a = rnd(s) * 6.283, z = rnd(s + .3) * 2 - 1, r = 21 * Math.pow(rnd(s + .6), .4), o = [Math.cos(a) * Math.sqrt(1 - z * z) * r, z * r * .85, Math.sin(a) * Math.sqrt(1 - z * z) * r], q = [c[0] + o[0], c[1] + o[1], c[2] + o[2]];
      var d = norm([o[0] + (rnd(s + .1) - .5) * 22, o[1] + (rnd(s + .2) - .72) * 22, o[2] + (rnd(s + .4) - .5) * 22]), sd = norm(cross(d, [rnd(s + .7) - .5, .9, rnd(s + .8) - .5])), nn = norm(cross(sd, d)); if (nn[1] < 0) nn = [-nn[0], -nn[1], -nn[2]];
      var L = 9 + rnd(s + .9) * 5, w = L * .3, out = norm([q[0], (q[1] - Hc) * .8, q[2]]), sh = .5 + .5 * Math.min(1, Math.hypot(q[0] / RX, (q[1] - Hc) / RY, q[2] / RX)), col = LEAVES[Math.max(0, Math.min(4, Math.floor(sh * 3.1 + (q[1] - Hc) / RY * .9 + rnd(s + .55) * 1.5)))];
      var nx = norm([nn[0] * .45 + out[0], nn[1] * .45 + out[1] + .25, nn[2] * .45 + out[2]]), b = n0;
      [[q, 0, 0], [q, .42, w], [q, .42, -w], [q, 1, 0]].forEach(function (v) { V.push(q[0] + d[0] * L * v[1] + sd[0] * v[2], q[1] + d[1] * L * v[1] + sd[1] * v[2], q[2] + d[2] * L * v[1] + sd[2] * v[2]); N.push(nx[0], nx[1], nx[2]); C.push(col[0], col[1], col[2]); I.push(-1); n0++; });
      F.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    }
  });
  var prof = [[0, .3], [2, 3.2], [6, 3.6], [11, 5], [16, 7.4], [21, 7.6], [25, 5.4], [27, .3]], hung = [];
  clump.slice().sort(function (a, b) { return Math.hypot(b[0], b[2]) - Math.hypot(a[0], a[2]); }).forEach(function (c, j) {
    if (hung.length > 15 || hung.some(function (h) { return Math.hypot(h[0] - c[0], h[1] - c[1], h[2] - c[2]) < 52; })) return; hung.push(c);
    var o = norm([c[0], 0, c[2]]), x = c[0] + o[0] * 15, z = c[2] + o[2] * 15, y = c[1] - 8, pr = prof.map(function (q) { return [x, y - q[0] * .86, z]; });
    tube(pr, function (t) { return prof[Math.round(t * 7)][1] * .86; }, function (q, t) { return mix3([.93, .82, .32], [.80, .55, .22], t > .5 && rnd(j) > .5 ? .35 : 0); }, -1, 12); tube([[x, y + 9, z], [x + .8, y + 4, z], [x, y - 1, z]], function () { return .7; }, function () { return [.35, .26, .15]; }, -1, 4);
  });

  // ---- shaders
  var HEAD = "precision highp float;uniform vec3 uCam,uTgt;uniform vec2 uRes;uniform float uTan,uK,uPitch,uYaw,uDist,uFront;" +
    "vec3 lay(float e,float w){vec3 c=vec3(.169,.125,.098);" + [[58, "#47301F"], [126, "#6B4326"], [204, "#575040"], [281, "#37424A"], [354, "#232B31"]].map(function (l, i) { return "c=mix(c,vec3(" + hex(l[1]).map(function (v) { return v.toFixed(3); }) + "),smoothstep(-.6,.6,e-" + l[0] + ".-3.*sin(w*.021+" + (i * 2.2).toFixed(1) + ")-1.4*sin(w*.063+" + i + ".)));"; }).join("") + "return c;}" +
    "vec3 bg(vec2 f){vec2 p=f/uRes*2.-1.;vec3 d0=normalize(uTgt-uCam),r=normalize(cross(d0,vec3(0,1,0))),u=cross(r,d0);vec3 d=normalize(d0+r*p.x*uTan*uRes.x/uRes.y+u*p.y*uTan);" +
    "vec3 h=normalize(vec3(uTgt.x-uCam.x,0.,uTgt.z-uCam.z));float t=dot(uTgt-uCam,h)/max(dot(d,h),.03);vec3 q=uCam+d*t;float e=-q.y/uK,w=dot(q-uTgt,r)+uYaw*260.;" +
    "vec3 c=lay(e,w);c=mix(c,vec3(.247,.431,.22),(1.-smoothstep(1.2,2.,e)));c=mix(c,vec3(.863,.918,.941),1.-smoothstep(-.2,.2,e));" +
    "float m=smoothstep(.42,.95,uPitch);return mix(c,vec3(.150,.120,.098)*(1.15-.35*dot(p,p)),m);}";
  function prog(vs, fs) {
    var p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, HEAD + fs]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    gl.linkProgram(p); var c = {}; return { p: p, u: function (n) { return c[n] || (c[n] = gl.getUniformLocation(p, n)); }, a: function (n) { return gl.getAttribLocation(p, n); } };
  }
  var FOG = "float f=smoothstep(uDist*.92,uDist*1.75,length(vP-uCam))*.72;";
  var pBg = prog("attribute vec2 a;void main(){gl_Position=vec4(a,.9999,1.);}", "void main(){gl_FragColor=vec4(bg(gl_FragCoord.xy),1.);}");
  var pMesh = prog("attribute vec3 aP,aN,aC;attribute float aH;uniform mat4 uVP;varying vec3 vP,vN,vC;varying float vH;void main(){vP=aP;vN=aN;vC=aC;vH=aH;gl_Position=uVP*vec4(aP,1.);}",
    "uniform vec3 uL;uniform float uAny;varying vec3 vP,vN,vC;varying float vH;void main(){if(vP.y<uFront)discard;vec3 n=normalize(vN);float l=.56+.5*max(dot(n,uL),0.)+.12*n.y;vec3 c=vC*l;" + FOG + "if(uAny>.5&&vP.y<4.){if(vH>.5){c=mix(vC*l,vec3(1.,.985,.92),.78);f*=.25;}else f=max(f,.68);}gl_FragColor=vec4(mix(c,bg(gl_FragCoord.xy),f),1.);}");
  var pFlat = prog("attribute vec3 aP;uniform mat4 uVP;uniform float uY;varying vec3 vP;void main(){vP=vec3(aP.x,aP.y+uY,aP.z);gl_Position=uVP*vec4(vP,1.);}", "uniform vec4 uC;varying vec3 vP;void main(){float f=smoothstep(uDist*.9,uDist*2.2,length(vP-uCam));gl_FragColor=vec4(uC.rgb,uC.a*(1.-f*.8));}");
  var pDot = prog("attribute vec3 aP,aC;attribute float aS,aH;uniform mat4 uVP;uniform float uPx;varying vec3 vC,vP;varying float vH;void main(){vP=aP;vC=aC;vH=aH;gl_Position=uVP*vec4(aP,1.);gl_PointSize=max(2.5,aS*uPx/gl_Position.w)*(1.+aH*.5);}",
    "uniform float uAny;varying vec3 vC,vP;varying float vH;void main(){if(vP.y<uFront)discard;vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;" + FOG + "if(uAny>.5)f=vH>.5?0.:max(f,.6);vec3 c=vH>.5?vec3(1.,.985,.92):vC*(1.12-.32*r);gl_FragColor=vec4(mix(c,bg(gl_FragCoord.xy),f),1.-smoothstep(.75,1.,r));}");
  function buf(d, t) { var b = gl.createBuffer(); gl.bindBuffer(t || gl.ARRAY_BUFFER, b); gl.bufferData(t || gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; }
  function attr(p, n, b, s) { var l = p.a(n); if (l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 0, 0); }
  var bV = buf(new Float32Array(V)), bN = buf(new Float32Array(N)), bC = buf(new Float32Array(C)), bI = buf(new Uint32Array(F), gl.ELEMENT_ARRAY_BUFFER), hiA = new Float32Array(n0), bH = buf(hiA), bQ = buf(new Float32Array([-1, -1, 3, -1, -1, 3]));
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
    gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); common(pMesh); var ly = cam.yaw + .75, L = norm([Math.sin(ly) * .75, .72, Math.cos(ly) * .75]); gl.uniform3f(pMesh.u("uL"), L[0], L[1], L[2]);
    attr(pMesh, "aP", bV, 3); attr(pMesh, "aN", bN, 3); attr(pMesh, "aC", bC, 3); attr(pMesh, "aH", bH, 1); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bI); gl.drawElements(gl.TRIANGLES, F.length, gl.UNSIGNED_INT, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); common(pDot); gl.uniform1f(pDot.u("uPx"), H * dpr / 2 / Math.tan(FOV / 2)); attr(pDot, "aP", bDP, 3); attr(pDot, "aC", bDC, 3); attr(pDot, "aS", bDS, 1); attr(pDot, "aH", bDH, 1); gl.drawArrays(gl.POINTS, 0, P.length);
    common(pFlat); var up = Math.max(0, Math.min(1, (cam.pitch - .3) / .7)), near = Math.max(0, 1 - Math.max(0, -cam.y - 40) / 160); function flat(b, mode, n, y, c) { attr(pFlat, "aP", b, 3); gl.uniform1f(pFlat.u("uY"), y); gl.uniform4f(pFlat.u("uC"), c[0], c[1], c[2], c[3]); gl.drawArrays(mode, 0, n); }
    flat(bLand, gl.TRIANGLES, land.length / 3, 0, [.29, .47, .24, (.08 + .5 * up) * (.25 + .75 * near)]); flat(bEdge, gl.LINES, edge.length / 3, 0, [.75, .86, .62, .8]);
    [1800, 1700, 1600].forEach(function (y) { if (front < Y(y)) flat(bEdge, gl.LINES, edge.length / 3, Y(y), [.95, .91, .82, .2]); });
    if (cam.y < -8) { flat(bLand, gl.TRIANGLES, land.length / 3, cam.y, [.95, .91, .82, .045]); flat(bEdge, gl.LINES, edge.length / 3, cam.y, [.95, .91, .82, .55]); }
    [pMesh, pDot, pFlat, pBg].forEach(function (p) { ["aP", "aN", "aC", "aH", "aS", "a"].forEach(function (n) { var l = p.a(n); if (l >= 0) gl.disableVertexAttribArray(l); }); });
    overlay();
  }
  var order = P.map(function (p, i) { return i; }).sort(function (a, b) { return (P[b].L ? 1e4 : 0) + P[b].w - (P[a].L ? 1e4 : 0) - P[a].w; }), hud = document.querySelector(".hud3"), slider = document.getElementById("yr");
  function overlay() {
    g2.setTransform(dpr, 0, 0, dpr, 0, 0); g2.clearRect(0, 0, W, H); g2.textBaseline = "middle"; g2.lineJoin = "round"; var used = [[0, 0, W, 62], [W - 300, H - 150, W, H], [0, H - 90, 420, H]], hi = sel != null ? sel : hover, path = hi != null ? up(hi) : null, y = year();
    if (!card.hidden) used.push([W - 380, 60, W, H]);
    function put(t, x, yy, s, bold, col, al, both) { g2.font = (bold ? "700 " : "400 ") + s + 'px "Clear Sans",sans-serif'; var w = g2.measureText(t).width; return [[x + 9, yy], [x - 9 - w, yy], [x - w / 2, yy + s + 4]].slice(0, both ? 3 : 1).some(function (p) { var b = [p[0] - 3, p[1] - s * .62, p[0] + w + 3, p[1] + s * .62]; if (b[0] < 4 || b[2] > W - 4 || used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; })) return false; used.push(b); g2.globalAlpha = al; g2.strokeStyle = "rgba(32,25,20,.8)"; g2.lineWidth = 4; g2.strokeText(t, p[0], p[1]); g2.fillStyle = col; g2.fillText(t, p[0], p[1]); g2.globalAlpha = 1; return true; }); }
    function person(i, al) { if (pos[i][1] < front) return; var q = proj(pos[i]); if (!q || q[0] < 0 || q[0] > W || q[1] < 60 || q[1] > H) return; put(P[i].n + "  " + (P[i].b ? "" : "~") + P[i].y, q[0], q[1], 14, P[i].L, P[i].L ? "#F0D248" : "#F6EEDA", al, true); }
    if (path) order.forEach(function (i) { if (path[i]) person(i, 1); });
    order.forEach(function (i) { if (P[i].L && !path) person(i, 1); });
    var alive = {}, n = 0; P.forEach(function (p, i) { if (p.y <= y && (p.d || p.y + 62) >= y) { n++; if (vil[i]) alive[vil[i]] = (alive[vil[i]] || 0) + 1; } });
    if (cam.pitch > .38 || cam.dist < 620) Object.keys(alive).sort(function (a, b) { return alive[b] - alive[a]; }).forEach(function (v) { var m = D.places[v], q = proj([m[0] - AX, cam.y < -8 ? cam.y : 0, m[1] - AZ]); if (q) { put(v, q[0], q[1], 13, false, "#CFE3B8", .95, true); } });
    if (!path && cam.pitch < .9) order.forEach(function (i) { var d = Math.hypot(pos[i][0] - eye[0], pos[i][1] - eye[1], pos[i][2] - eye[2]); if (!P[i].L && d < cam.dist * .99 && P[i].w > cam.dist / 95 && Math.abs(pos[i][1] - cam.y) < cam.dist * .4) person(i, .9); });
    [1900, 1800, 1700, 1600].forEach(function (c) { var q = proj([Math.cos(cam.yaw) * -cam.dist * .36 + cam.x, Y(c), Math.sin(cam.yaw) * cam.dist * .36 + cam.z]); if (q && front < Y(c) && cam.pitch < .5) { g2.globalAlpha = .6; g2.font = '700 15px "Latin Modern",serif'; g2.fillStyle = "#F6EEDA"; g2.fillText(c, Math.max(14, q[0]), q[1]); g2.globalAlpha = 1; } });
    hud.querySelector("b").textContent = y; hud.querySelector("span").textContent = (n === 1 ? U.hud1 : U.hud.replace("{n}", n)); if (document.activeElement !== slider || !sliding) slider.value = y;
  }
  function up(i) { var s = {}, q = [i]; while (q.length) { var a = q.pop(); if (s[a]) continue; s[a] = 1; P[a].c.forEach(function (c) { q.push(c); }); } return s; }
  function light() { var i = sel != null ? sel : hover, s = i == null ? {} : up(i), k; for (k = 0; k < n0; k++) hiA[k] = I[k] >= 0 && s[I[k]] ? 1 : 0; for (k = 0; k < P.length; k++) hiD[k] = s[k] ? 1 : 0; gl.bindBuffer(gl.ARRAY_BUFFER, bH); gl.bufferData(gl.ARRAY_BUFFER, hiA, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, bDH); gl.bufferData(gl.ARRAY_BUFFER, hiD, gl.DYNAMIC_DRAW); }

  // ---- movement
  function lim() { goal.pitch = Math.max(-.1, Math.min(1.45, goal.pitch)); goal.dist = Math.max(170, Math.min(1700, goal.dist)); goal.y = Math.max(FARTHEST, Math.min(110, goal.y)); }
  var last = 0, dirty = true; function wake() { dirty = true; }
  function loop(t) {
    var dt = Math.min(.05, (t - last) / 1000); last = t; if (turning && !down) { goal.yaw += dt * .11; dirty = true; } if (front > FARTHEST - 40) { front -= dt * (90 - front) * .62; dirty = true; }
    var e = calm ? 1 : 1 - Math.exp(-dt * 6.5), mv = 0; for (var k in cam) { var d = goal[k] - cam[k]; mv += Math.abs(d) * (k === "yaw" || k === "pitch" ? 200 : 1); cam[k] += d * e; } if (mv > .05) dirty = true;
    if (dirty) { dirty = false; draw(); } requestAnimationFrame(loop);
  }
  function size() { W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); [cv, ov].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; }); wake(); }
  var down = 0, pts = {}, moved = 0, pinch = null, turnB = document.getElementById("turn"); function turn(on) { turning = on; turnB.textContent = on ? U.stop : U.turn; turnB.setAttribute("aria-pressed", on); wake(); }
  function at(x, y, max) { var b = null, d = max; function t(i, p) { if (p[1] < front) return; var q = proj(p); if (!q) return; var e = Math.hypot(q[0] - x, q[1] - y) + q[2] / cam.dist * 3; if (e < d) { d = e; b = i; } } P.forEach(function (p, i) { t(i, pos[i]); }); if (b == null) lines.forEach(function (l) { l[1].forEach(function (p) { t(l[0], p); }); }); return b; }
  ov.addEventListener("pointerdown", function (e) { ov.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.clientX, e.clientY]; down++; if (down === 1) moved = 0; pinch = null; if (turning) turn(false); });
  ov.addEventListener("pointermove", function (e) {
    var o = pts[e.pointerId]; if (!o) { if (e.pointerType === "mouse" && sel == null) { var h = at(e.clientX, e.clientY, 15); if (h !== hover) { hover = h; ov.style.cursor = h == null ? "" : "pointer"; light(); wake(); } } return; }
    var dx = e.clientX - o[0], dy = e.clientY - o[1], k = Object.keys(pts); pts[e.pointerId] = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy); if (moved < 5) return;
    if (k.length > 1) { var a = pts[k[0]], b = pts[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) goal.dist *= pinch / d; pinch = d; goal.pitch += dy * .0025; goal.yaw -= dx * .002; }
    else { goal.yaw -= dx * .0065; if (e.pointerType === "mouse") goal.pitch += dy * .006; else goal.y += dy * goal.dist / H * .62; } lim(); wake();
  });
  function rel(e) { if (!pts[e.pointerId]) return; if (down === 1 && moved < 6 && e.type === "pointerup") { var i = at(e.clientX, e.clientY, e.pointerType === "mouse" ? 15 : 28); if (i != null) show(i, false); else close(); } delete pts[e.pointerId]; down = Math.max(0, down - 1); pinch = null; }
  ov.addEventListener("pointerup", rel); ov.addEventListener("pointercancel", rel);
  ov.addEventListener("wheel", function (e) { e.preventDefault(); if (e.ctrlKey || e.metaKey) goal.dist *= Math.exp(e.deltaY * .01); else { goal.y -= e.deltaY * goal.dist / H * .55; goal.yaw += e.deltaX * .003; } lim(); wake(); }, { passive: false });
  ov.addEventListener("keydown", function (e) { var m = { ArrowLeft: ["yaw", -.14], ArrowRight: ["yaw", .14], ArrowUp: ["y", 40], ArrowDown: ["y", -40], "+": ["dist", -90], "=": ["dist", -90], "-": ["dist", 90], PageUp: ["pitch", .12], PageDown: ["pitch", -.12] }[e.key]; if (m) { turn(false); goal[m[0]] += m[1]; lim(); wake(); e.preventDefault(); } });
  function near(a, b) { while (b - a > Math.PI) b -= 2 * Math.PI; while (b - a < -Math.PI) b += 2 * Math.PI; return b; }
  function fly(i) { var p = pos[i], sh = W > 860 ? .1 : 0; turn(false); goal.yaw = near(cam.yaw, Math.atan2(p[0], p[2]) - .35 + sh); goal.pitch = .2; goal.dist = W > 860 ? 520 : 640; goal.x = p[0] * .6; goal.z = p[2] * .6; goal.y = p[1] + 26 - (W > 860 ? 0 : 60); lim(); wake(); }
  function free() { goal.x = goal.z = 0; }
  document.getElementById("side").onclick = function () { free(); goal.pitch = .08; goal.dist = 900; wake(); }; document.getElementById("above").onclick = function () { free(); goal.pitch = 1.35; goal.yaw = near(cam.yaw, 0); goal.y = Math.min(goal.y, 0); goal.dist = 1150; turn(false); wake(); };
  document.getElementById("zin").onclick = function () { goal.dist *= .72; lim(); wake(); }; document.getElementById("zout").onclick = function () { goal.dist *= 1.38; lim(); wake(); }; turnB.onclick = function () { turn(!turning); };
  var sliding = false; slider.addEventListener("input", function () { sliding = true; goal.y = Y(+slider.value); lim(); wake(); }); slider.addEventListener("change", function () { sliding = false; });

  // ---- card and stories
  var card = document.getElementById("card"), tales = window.TALES, at3 = -1, keys = window.TOUR; function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function span(p) { return (p.b ? (p.ba ? U.about + " " : "") + p.b : U.about + " " + p.y) + (p.d ? "–" + p.d : ""); }
  function link(i) { var b = el("button", "p", P[i].n), d = el("dd"); b.type = "button"; b.onclick = function () { show(i, true); }; d.appendChild(b); d.appendChild(document.createTextNode(" (" + span(P[i]) + ")")); return d; }
  function show(i, go) {
    sel = i; hover = null; var p = P[i]; card.hidden = false; card.innerHTML = ""; var x = el("button", "x", "×"); x.type = "button"; x.setAttribute("aria-label", U.close); x.onclick = close; card.appendChild(x); card.appendChild(el("h2", "", p.n));
    card.appendChild(el("div", "", (p.b ? U.born + " " + (p.ba ? U.about + " " : "") + p.b : U.est.replace("{y}", p.y)) + (p.d ? ", " + U.died + " " + p.d : ""))); if (p.h) card.appendChild(el("div", "", (p.nm ? U.nomaiden : U.husband).replace("{s}", p.h)));
    if (p.q || p.u) card.appendChild(el("p", "warn", p.q ? U.unproven : U.unproven2)); if (tales[i]) { var t = el("div", "tale"); t.appendChild(el("b", "", tales[i][0])); t.appendChild(document.createTextNode(tales[i][1])); card.appendChild(t); if (W < 861) { var nb = el("button", "btn", document.getElementById("next").textContent); nb.type = "button"; nb.onclick = function () { tour(1); }; nb.style.marginTop = "14px"; card.appendChild(nb); } }
    var d = el("dl"), a = function (k, v) { d.appendChild(el("dt", "", k)); d.appendChild(v); }; if (p.p) a(U.village, el("dd", "", p.p)); if (p.t) a(U.trade, el("dd", "", p.t.map(function (k) { return U.trades[k] || k; }).join(", ")));
    d.appendChild(el("dt", "", U.parents)); if (parents[i].length) parents[i].forEach(function (k) { d.appendChild(link(k)); }); else d.appendChild(el("dd", "", U.noparents)); d.appendChild(el("dt", "", U.child)); if (p.c.length) p.c.forEach(function (k) { d.appendChild(link(k)); }); else d.appendChild(el("dd", "", U.private)); card.appendChild(d);
    light(); wake(); if (go) fly(i);
  }
  function close() { if (sel == null) return; sel = null; card.hidden = true; free(); light(); wake(); }
  function tour(s) { front = -1e9; at3 = (at3 + s + keys.length) % keys.length; show(keys[at3], true); } document.getElementById("next").onclick = function () { tour(1); }; document.getElementById("prev").onclick = function () { tour(at3 < 0 ? 0 : -1); };
  addEventListener("keydown", function (e) { if (e.key === "Escape") close(); }); addEventListener("resize", size);
  window.R3 = { cam: cam, goal: goal, show: show, jump: function (o) { turn(false); for (var k in o) goal[k] = cam[k] = o[k]; front = -1e9; wake(); draw(); }, info: function () { return n0 + " points, " + F.length / 3 + " triangles"; } };
  size(); if (W < 861) { cam.dist = goal.dist = 1250; } turn(turning); light(); if (document.fonts) document.fonts.ready.then(wake); requestAnimationFrame(function (t) { last = t; loop(t); });
})();
