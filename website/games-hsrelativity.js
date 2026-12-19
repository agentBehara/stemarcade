/* ================= HIGH SCHOOL · Modern physics · Relativity evidence (syllabus topic H112) =================
   The evidence for special and general relativity, at a high-school level. Original pictures on a dark sky panel:
   a light clock riding a fast rocket, clocks on a rocket and on Earth, GPS satellites round the Earth with an error
   circle on a map, starlight bending round the eclipsed Sun, ripples from two merging black holes passing an
   L-shaped detector, and a black hole with its glowing accretion disc.
   Eight rounds: γ at v = 0.6c, a moving clock's 10 s, the GPS drift c × 38 μs, the 1.75″ bend from 4GM/(c²R),
   ΔL = hL for a 4 km arm, r = 2GM/c² for 10 solar masses, what "proved" means in science, and the event horizon.
   Motion: everything moves from the round's given data (rocket speed 0.6c, orbits, ripples at twice the orbit
   frequency, Kepler-speed disc); slider values only set sizes or the student's own clock rate, never a colour,
   a stop or a lining-up at the answer. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Modern Physics · Relativity Evidence';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const SKY = '#121833', PALE = '#e3e8ff', DIM = '#9aa6d6', GOLD = '#ffd36b', BEAM = '#ffe9a8';
  const fr = x => x - Math.floor(x);
  const seed = n => fr(Math.sin(n * 127.1 + 311.7) * 43758.5453);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hs = 12) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(hs, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const data = (ctx, rows, x, y, col = PALE, size = 18, gap = 27) => rows.forEach((s, i) => txt(ctx, s, x, y + i * gap, i === 0 ? GOLD : col, size));

  /* ---- the dark sky panel with fixed, gently twinkling stars (seeded, never random per frame) ---- */
  const STARS = Array.from({ length:80 }, (_, i) => [seed(i + 1), seed(i + 101), seed(i + 201) * TAU, 0.7 + seed(i + 301) * 1.3]);
  const panel = (ctx, x, y, w, h) => { const t = now(); ctx.fillStyle = SKY; U.rr(ctx, x, y, w, h, 18); ctx.fill();
    STARS.forEach(([a, b, p, r]) => { ctx.globalAlpha = 0.4 + 0.3 * Math.sin(t * 0.8 + p); dot(ctx, x + 8 + a * (w - 16), y + 8 + b * (h - 16), '#dfe6ff', r); }); ctx.globalAlpha = 1; };
  const clipTo = (ctx, x, y, w, h) => { ctx.save(); U.rr(ctx, x, y, w, h, 18); ctx.clip(); };
  const PW = { x:24, y:118, w:656, h:388 };   // slider rounds: left of the value badge
  const PC = { x:20, y:118, w:480, h:388 };   // choice rounds: left of the four boxes

  /* ---- small icons ---- */
  const earth = (ctx, x, y, r) => { circ(ctx, x, y, r, '#3f7fd6'); ctx.fillStyle = '#5fae5a';
    [[-0.35, -0.3, 0.42, 0.28], [0.3, 0.15, 0.36, 0.4], [-0.15, 0.5, 0.3, 0.18]].forEach(([a, b, c, d]) => { ctx.beginPath(); ctx.ellipse(x + a * r, y + b * r, c * r, d * r, 0.4, 0, TAU); ctx.fill(); });
    circ(ctx, x, y, r, null, '#bcd4ff', 1.5); };
  // a rocket pointing right; s = scale, its centre at (x, y)
  const rocket = (ctx, x, y, s = 1, t = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const fl = 14 + 4 * Math.sin(t * 6);
    ctx.fillStyle = 'rgba(255,150,60,.85)'; ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(-34 - fl, 0); ctx.lineTo(-34, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c04a3e'; ctx.beginPath(); ctx.moveTo(-26, -12); ctx.lineTo(-38, -22); ctx.lineTo(-38, -10); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-26, 12); ctx.lineTo(-38, 22); ctx.lineTo(-38, 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e9edf7'; U.rr(ctx, -34, -13, 50, 26, 8); ctx.fill(); ctx.beginPath(); ctx.moveTo(14, -13); ctx.quadraticCurveTo(38, 0, 14, 13); ctx.closePath(); ctx.fill();
    circ(ctx, 4, 0, 6, '#7fb2f0', '#5d6475', 2); ctx.restore(); };
  // a clock dial; hand angle a (radians from 12 o'clock); ticks every 'tick' of 'full'; labels at the given values
  const dial = (ctx, x, y, R, a, o = {}) => { circ(ctx, x, y, R, '#f6f7fc', '#5d6475', 3);
    const full = o.full || 60, tick = o.tick || 5, A = u => -Math.PI / 2 + u / full * TAU;
    if (o.sec != null) { ctx.fillStyle = o.secCol || 'rgba(123,92,255,.25)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, A(0), A(clamp(o.sec, 0, full))); ctx.closePath(); ctx.fill(); }
    for (let k = 0; k < full; k += tick) { const q = A(k), big = o.lab && o.lab.includes(k); line(ctx, x + (R - (big ? 12 : 7)) * Math.cos(q), y + (R - (big ? 12 : 7)) * Math.sin(q), x + R * Math.cos(q), y + R * Math.sin(q), '#5d6475', 2); }
    (o.lab || []).forEach(k => { const q = A(k); txt(ctx, String(k), x + (R - 24) * Math.cos(q), y + (R - 24) * Math.sin(q) + 5, SOFT, 13, 'center'); });
    const q = -Math.PI / 2 + a; line(ctx, x, y, x + (R - 10) * Math.cos(q), y + (R - 10) * Math.sin(q), o.col || RED, 3.5); dot(ctx, x, y, '#3a3f52', 4.5); };
  const sat = (ctx, x, y, a, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    ctx.fillStyle = '#4b6fb8'; ctx.fillRect(-22, -5, 14, 10); ctx.fillRect(8, -5, 14, 10); ctx.strokeStyle = '#9fb8ec'; ctx.lineWidth = 1; ctx.strokeRect(-22, -5, 14, 10); ctx.strokeRect(8, -5, 14, 10);
    ctx.fillStyle = '#e0c068'; U.rr(ctx, -7, -7, 14, 14, 3); ctx.fill(); ctx.restore(); };

  /* ---- the black hole and its accretion disc (the disc's far half is drawn first, then the hole, then the near half) ---- */
  const DISC = []; for (let i = 0; i < 11; i++) for (let k = 0; k < 22; k++) DISC.push([i, k / 22 * TAU + seed(i * 40 + k) * 0.25, seed(i * 40 + k + 7)]);
  const blackHole = (ctx, cx, cy, rh, rx, ry, t) => {
    const r0 = 0.3, ringR = i => r0 + (1 - r0) * i / 10;
    const pts = DISC.map(([i, a0, s]) => { const R = ringR(i), w = 0.9 / Math.pow(R / r0, 1.5), a = a0 + t * w; return [cx + rx * R * Math.cos(a), cy + ry * R * Math.sin(a), i, s, Math.sin(a)]; });
    const col = (i, s) => { const h = 1 - i / 10; return 'rgba(' + 255 + ',' + Math.round(120 + 120 * h) + ',' + Math.round(40 + 170 * h * h) + ',' + (0.55 + 0.35 * s).toFixed(2) + ')'; };
    // soft glow of the whole disc
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ff9a3c'; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 1.04, ry * 1.25, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = 0.45; ctx.fillStyle = '#ffd38a'; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.62, ry * 0.75, 0, 0, TAU); ctx.fill(); ctx.restore();
    pts.forEach(([x, y, i, s, sn]) => { if (sn < 0) dot(ctx, x, y, col(i, s), 2.4 - i * 0.08); });
    // the hole: a thin bright photon ring round a black disc
    circ(ctx, cx, cy, rh + 5, 'rgba(255,214,140,.35)'); circ(ctx, cx, cy, rh + 1.5, null, 'rgba(255,230,180,.9)', 2.5); circ(ctx, cx, cy, rh, '#000');
    pts.forEach(([x, y, i, s, sn]) => { if (sn >= 0) dot(ctx, x, y, col(i, s), 2.6 - i * 0.08); });
    ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#ffe2a8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, rx * r0, ry * r0, 0, 0, Math.PI); ctx.stroke(); ctx.restore(); };

  /* ---- choice rounds: picture on the left, four boxes on the right; long options shrink to 17px on one line, then wrap to two ---- */
  const optText = (ctx, s, x, y, maxW, col) => { ctx.save(); let size = 20;
    for (; size >= 17; size--) { ctx.font = FONT(size); if (ctx.measureText(s).width <= maxW) { ctx.restore(); txt(ctx, s, x, y + 45, col, size); return; } }
    const ws = s.split(' '); let rows = [s, ''];
    for (size = 18; size >= 11; size--) { ctx.font = FONT(size); let a = '', i = 0;
      for (; i < ws.length; i++) { const c = a ? a + ' ' + ws[i] : ws[i]; if (a && ctx.measureText(c).width > maxW) break; a = c; }
      const b = ws.slice(i).join(' '); rows = [a, b]; if (ctx.measureText(a).width <= maxW && ctx.measureText(b).width <= maxW) break; }
    ctx.restore(); const g = size + 4; txt(ctx, rows[0], x, y + 37 - g / 2 + size / 2.6, col, size); txt(ctx, rows[1], x, y + 37 + g / 2 + size / 2.6, col, size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 542, y + 45, col, 20); optText(ctx, T(o), 574, y, 340, col); }); };
    return r; };

  /* ================= R1: a light clock riding a rocket at 0.6c, seen from Earth ================= */
  // screen speed of light 150 px/s: the rocket moves at 0.6 × 150 = 90 px/s, the light's up-down part is 0.8 × 150 = 120 px/s
  const LC = { c:150, beta:0.6, gap:60, yb:282 };
  const tri = s => { const k = fr(s / 2) * 2; return k < 1 ? k : 2 - k; };   // 0 → 1 → 0 every 2 units
  const r1 = (ctx, v) => { const t = now(), { x, y, w, h } = PW; panel(ctx, x, y, w, h);
    data(ctx, ['γ = 1 / √(1 − v²/c²)', 'v = 0.6c'], x + 20, y + 34);
    const u = LC.c * LC.beta, up = LC.c * Math.sqrt(1 - LC.beta * LC.beta), span = w + 220, P = span / u;
    const T0 = 380 / u, Y = tt => LC.yb - LC.gap * tri(tt * up / LC.gap);
    const ph = fr((t + T0) / P) * P, X = tau => x - 110 + tau * u;   // ph: seconds since the rocket last came in from the left
    clipTo(ctx, x, y, w, h);
    // the light's zig-zag path as seen from Earth (since the rocket last came in from the left)
    ctx.strokeStyle = 'rgba(255,233,168,.75)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
    for (let k = 0, n = Math.ceil(ph / 0.04); k <= n; k++) { const tau = Math.min(ph, k * 0.04), tt = t - ph + tau; k ? ctx.lineTo(X(tau), Y(tt)) : ctx.moveTo(X(tau), Y(tt)); } ctx.stroke(); ctx.setLineDash([]);
    // the rocket: a glass cabin holding the two mirrors of the light clock
    const rx = X(ph); ctx.fillStyle = 'rgba(200,215,255,.14)'; U.rr(ctx, rx - 46, LC.yb - LC.gap - 18, 92, LC.gap + 36, 14); ctx.fill(); ctx.strokeStyle = '#b9c6ee'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#c04a3e'; ctx.beginPath(); ctx.moveTo(rx + 46, LC.yb - LC.gap - 14); ctx.quadraticCurveTo(rx + 86, LC.yb - LC.gap / 2, rx + 46, LC.yb + 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,150,60,.85)'; const fl = 22 + 5 * Math.sin(t * 6); ctx.beginPath(); ctx.moveTo(rx - 46, LC.yb - 40); ctx.lineTo(rx - 46 - fl, LC.yb - 30); ctx.lineTo(rx - 46, LC.yb - 20); ctx.closePath(); ctx.fill();
    line(ctx, rx - 22, LC.yb - LC.gap - 4, rx + 22, LC.yb - LC.gap - 4, '#dfe6ff', 4); line(ctx, rx - 22, LC.yb + 4, rx + 22, LC.yb + 4, '#dfe6ff', 4);
    circ(ctx, rx, Y(t), 9, 'rgba(255,233,168,.35)'); dot(ctx, rx, Y(t), BEAM, 5);
    arrow(ctx, rx + 92, LC.yb - LC.gap / 2, rx + 126, LC.yb - LC.gap / 2, DIM, 2.5, 10);
    ctx.restore();
    // two clocks: Earth's ticks at 1 turn per 4 s; the rocket's runs slow by the γ set on the slider
    const g = clamp(v, 1, 10), cy = 418, R = 58;
    earth(ctx, 118, cy - 44, 16); dial(ctx, 200, cy, R, t * TAU / 4, { col:'#2f6fd0' });
    rocket(ctx, 400, cy - 44, 0.55, t); dial(ctx, 480, cy, R, t * TAU / (4 * g), { col:RED });
    txt(ctx, '÷ γ', 562, cy + 6, PALE, 20); };

  /* ================= R2: a flashing lamp on the rocket; the rocket's 10 s and Earth's time ================= */
  const r2 = (ctx, v) => { const t = now(), { x, y, w, h } = PW; panel(ctx, x, y, w, h);
    data(ctx, ['γ = 1.25', 'v = 0.6c', 'Δt₀ = 10 s'], x + 20, y + 34);
    clipTo(ctx, x, y, w, h);
    const span = w + 200, rx = x - 90 + fr((t * 70 + 330) / span) * span, ry = 236;
    // a gentle lamp glow, once every 2.5 s (well below 3 flashes a second)
    const gl = Math.exp(-6 * fr(t / 2.5)); circ(ctx, rx + 4, ry - 22, 8 + 22 * gl, 'rgba(255,233,168,' + (0.15 + 0.5 * gl).toFixed(2) + ')');
    rocket(ctx, rx, ry, 1.3, t); dot(ctx, rx + 4, ry - 22, BEAM, 4);
    ctx.restore();
    // the rocket's dial with its 10 s shaded; Earth's dial with the time set on the slider shaded; both read 0–30 s
    const cy = 412, R = 72, lab = [0, 10, 20];
    rocket(ctx, 150, cy - 86, 0.5, t); dial(ctx, 230, cy, R, t * TAU / 7.5, { full:30, tick:2.5, lab, sec:10, secCol:'rgba(217,71,63,.22)', col:RED });
    earth(ctx, 418, cy - 86, 15); dial(ctx, 500, cy, R, t * TAU / 6, { full:30, tick:2.5, lab, sec:clamp(v, 0, 30), col:'#2f6fd0' }); };

  /* ================= R3: GPS satellites round the Earth, and the error circle on a street map ================= */
  const r3 = (ctx, v) => { const t = now(), { x, y, w, h } = PW; panel(ctx, x, y, w, h);
    data(ctx, ['Δt = 38 μs / 24 h', 'c = 3 × 10⁸ m/s'], 380, y + 34);
    const ex = 190, ey = 330, er = 64, orb = 148;
    ctx.setLineDash([4, 6]); circ(ctx, ex, ey, orb, null, 'rgba(154,166,214,.6)', 1.5); ctx.setLineDash([]);
    earth(ctx, ex, ey, er);
    const ra = -0.95, rcx = ex + er * Math.cos(ra), rcy = ey + er * Math.sin(ra); dot(ctx, rcx, rcy, '#ff6b5e', 5);
    for (let k = 0; k < 4; k++) { const a = -t * TAU / 30 + k * TAU / 4 - 0.4, sx = ex + orb * Math.cos(a), sy = ey + orb * Math.sin(a);
      // signals only from satellites above the receiver's horizon
      const above = Math.cos(a - ra) > 0.25;
      if (above) { for (let j = 0; j < 3; j++) { const q = fr(t * 0.6 + j / 3 + k * 0.2); dot(ctx, sx + (rcx - sx) * q, sy + (rcy - sy) * q, 'rgba(140,220,255,.9)', 2.6); }
        line(ctx, sx, sy, rcx, rcy, 'rgba(140,220,255,.22)', 1.5); }
      sat(ctx, sx, sy, a + Math.PI / 2, 0.9); }
    // street map with the receiver; the dashed circle is the error set on the slider (40 px = 10 km)
    const mx = 400, my = 216, mw = 264, mh = 274, cx = mx + mw / 2, cy = my + mh / 2;
    ctx.fillStyle = '#eef3e6'; U.rr(ctx, mx, my, mw, mh, 12); ctx.fill();
    ctx.save(); U.rr(ctx, mx, my, mw, mh, 12); ctx.clip();
    for (let k = 0; k < 7; k++) { line(ctx, mx + 18 + k * 40, my, mx + 4 + k * 40, my + mh, '#d3d8cc', k % 3 ? 3 : 6); line(ctx, mx, my + 22 + k * 40, mx + mw, my + 30 + k * 40, '#d3d8cc', k % 3 ? 3 : 6); }
    ctx.fillStyle = '#bfe0a8'; ctx.beginPath(); ctx.ellipse(mx + 70, my + 200, 34, 22, 0.3, 0, TAU); ctx.fill();
    const er2 = clamp(v, 0, 30) * 4; if (er2 > 1) { ctx.fillStyle = 'rgba(217,71,63,.13)'; circ(ctx, cx, cy, er2, 'rgba(217,71,63,.13)'); ctx.setLineDash([7, 6]); ctx.lineDashOffset = -t * 8; circ(ctx, cx, cy, er2, null, RED, 2.5); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    const pr = fr(t / 2.4); circ(ctx, cx, cy, 6 + 16 * pr, null, 'rgba(47,111,208,' + (0.7 * (1 - pr)).toFixed(2) + ')', 2);
    circ(ctx, cx, cy, 6, '#2f6fd0', '#fff', 2); ctx.restore();
    ctx.strokeStyle = '#7b8199'; ctx.lineWidth = 2; U.rr(ctx, mx, my, mw, mh, 12); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, mx + mw - 74, my + mh - 32, 66, 24, 6); ctx.fill();
    line(ctx, mx + mw - 66, my + mh - 14, mx + mw - 26, my + mh - 14, INK, 2.5); line(ctx, mx + mw - 66, my + mh - 19, mx + mw - 66, my + mh - 9, INK, 2); line(ctx, mx + mw - 26, my + mh - 19, mx + mw - 26, my + mh - 9, INK, 2);
    txt(ctx, '10 km', mx + mw - 46, my + mh - 18, INK, 11, 'center'); };

  /* ================= R4: starlight bending round the Sun during a total eclipse ================= */
  const SUN = { x:300, y:330, r:44 };
  const BEND = (() => { // straight from the star, a smooth turn just above the Sun's edge, straight on to Earth; sampled once
    const A = [486, 214], B = [SUN.x, SUN.y - SUN.r - 10], C = [64, 392], pts = [], mix = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
    const P1 = mix(A, B, 0.85), Q1 = mix(B, C, 0.15);
    for (let i = 0; i <= 30; i++) pts.push(mix(A, P1, i / 30));
    for (let i = 1; i <= 20; i++) { const u = i / 20; pts.push([(1 - u) * (1 - u) * P1[0] + 2 * u * (1 - u) * B[0] + u * u * Q1[0], (1 - u) * (1 - u) * P1[1] + 2 * u * (1 - u) * B[1] + u * u * Q1[1]]); }
    for (let i = 1; i <= 40; i++) pts.push(mix(Q1, C, i / 40));
    const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const app = [A[0], Q1[1] + (A[0] - Q1[0]) * (C[1] - B[1]) / (C[0] - B[0])];   // where the arriving ray seems to come from
    return { pts, len, A, C, app }; })();
  const along = s => { const { pts, len } = BEND, L = len[len.length - 1], d = s * L; let i = 1; while (i < len.length - 1 && len[i] < d) i++;
    const f = (d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1]); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; };
  const r4 = ctx => { const t = now(), { x, y, w, h } = PC; panel(ctx, x, y, w, h);
    data(ctx, ['θ = 4GM / (c²R)'], x + 20, y + 34, PALE, 18);
    // corona round the Moon's dark disc, its streamers turning slowly
    const cg = ctx.createRadialGradient(SUN.x, SUN.y, SUN.r, SUN.x, SUN.y, SUN.r * 2.3); cg.addColorStop(0, 'rgba(255,240,205,.55)'); cg.addColorStop(1, 'rgba(255,240,205,0)');
    circ(ctx, SUN.x, SUN.y, SUN.r * 2.3, cg);
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + 0.3 + t * 0.05, L = SUN.r * (1.7 + 0.3 * Math.sin(k * 2.1 + t * 0.4));
      ctx.strokeStyle = 'rgba(255,244,215,.22)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(SUN.x + SUN.r * Math.cos(a), SUN.y + SUN.r * Math.sin(a)); ctx.lineTo(SUN.x + L * Math.cos(a), SUN.y + L * Math.sin(a)); ctx.stroke(); }
    circ(ctx, SUN.x, SUN.y, SUN.r + 9, 'rgba(255,236,190,.35)'); circ(ctx, SUN.x, SUN.y, SUN.r + 3, '#fff3cf'); circ(ctx, SUN.x, SUN.y, SUN.r, '#0b0f22');
    // the true star, where the light seems to come from, and the dashed line of sight
    const { A, C, app } = BEND;
    ctx.setLineDash([6, 6]); line(ctx, C[0], C[1], app[0], app[1], 'rgba(154,166,214,.7)', 1.5); ctx.setLineDash([]);
    const star = (sx, sy, col, r) => { ctx.fillStyle = col; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; ctx.lineTo(sx + rr * Math.cos(a), sy + rr * Math.sin(a)); } ctx.closePath(); ctx.fill(); };
    star(app[0], app[1], 'rgba(255,233,168,.4)', 9); star(A[0], A[1], BEAM, 10);
    // the bent path, with light pulses travelling along it from the star to Earth
    ctx.strokeStyle = 'rgba(255,233,168,.7)'; ctx.lineWidth = 2.5; ctx.beginPath(); BEND.pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke();
    for (let j = 0; j < 3; j++) { const [px, py] = along(fr(t * 0.22 + j / 3)); circ(ctx, px, py, 7, 'rgba(255,233,168,.3)'); dot(ctx, px, py, BEAM, 3.5); }
    earth(ctx, C[0] - 12, C[1] + 22, 24);
    // an inset: R is the Sun's radius, measured from its centre to where the light grazes
    line(ctx, SUN.x, SUN.y, SUN.x, SUN.y - SUN.r, DIM, 1.5); txt(ctx, 'R', SUN.x + 6, SUN.y - 14, DIM, 15); };

  /* ================= R5: two black holes spiralling, ripples spreading, a detector's arms stretching ================= */
  const r5 = (ctx, v) => { const t = now(), { x, y, w, h } = PW; panel(ctx, x, y, w, h);
    data(ctx, ['ΔL = h × L', 'h = 10⁻²¹', 'L = 4 km'], 470, y + 34);
    const bx = 170, by = 320, Torb = 3, Tw = Torb / 2, sp = 64;
    clipTo(ctx, x, y, w, h);
    // ripples leave the pair twice per orbit and travel outward at a steady speed
    for (let k = 0; k < 8; k++) { const r = (fr(t / Tw) + k) * sp * Tw; if (r < 8) continue; const al = clamp(0.55 * (1 - r / 560), 0, 0.55);
      ctx.strokeStyle = 'rgba(150,180,255,' + al.toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bx, by, r, r * 0.92, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
    const a = t * TAU / Torb; [[1, 30], [-1, 24]].forEach(([s, rr]) => { const px = bx + s * 26 * Math.cos(a), py = by + s * 26 * Math.sin(a) * 0.8;
      circ(ctx, px, py, rr * 0.55 + 6, 'rgba(255,200,120,.25)'); circ(ctx, px, py, rr * 0.55, '#000', 'rgba(255,214,140,.8)', 2); });
    // the L-shaped detector: laser, beam splitter at the corner, two arms with end mirrors, light sensor
    const ox = 450, oy = 452, L0 = 190, s = Math.sin(TAU * t / Tw), amp = clamp(v, 0, 10) * 2.2, Lx = L0 + amp * s, Ly = L0 - amp * s;
    ctx.fillStyle = 'rgba(220,228,255,.14)'; U.rr(ctx, ox - 8, oy - 10, L0 + 40, 20, 8); ctx.fill(); U.rr(ctx, ox - 10, oy - L0 - 30, 20, L0 + 40, 8); ctx.fill();
    line(ctx, ox, oy, ox + Lx, oy, 'rgba(255,90,90,.6)', 2); line(ctx, ox, oy, ox, oy - Ly, 'rgba(255,90,90,.6)', 2);
    for (let j = 0; j < 4; j++) { const q = fr(t * 0.5 + j / 4); dot(ctx, ox + Lx * q, oy, '#ff7a7a', 2.8); dot(ctx, ox, oy - Ly * q, '#ff7a7a', 2.8); }
    ctx.fillStyle = '#c9d3f2'; ctx.fillRect(ox + Lx, oy - 13, 7, 26); ctx.fillRect(ox - 13, oy - Ly - 7, 26, 7);
    line(ctx, ox - 10, oy + 10, ox + 10, oy - 10, '#dfe6ff', 3);
    ctx.fillStyle = '#5d6475'; U.rr(ctx, ox - 70, oy - 9, 36, 18, 4); ctx.fill(); line(ctx, ox - 34, oy, ox, oy, 'rgba(255,90,90,.6)', 2);
    ctx.fillStyle = '#5d6475'; U.rr(ctx, ox - 9, oy + 22, 18, 16, 4); ctx.fill(); line(ctx, ox, oy, ox, oy + 22, 'rgba(255,90,90,.6)', 2);
    txt(ctx, 'L', ox + L0 / 2, oy + 30, PALE, 17, 'center'); txt(ctx, 'L', ox - 22, oy - L0 / 2, PALE, 17, 'right'); };

  /* ================= R6: a 10-solar-mass black hole; the dark horizon set by the slider (0.9 px per km) ================= */
  const r6 = (ctx, v) => { const t = now(), { x, y, w, h } = PW; panel(ctx, x, y, w, h);
    data(ctx, ['r = 2GM / c²', 'M = 10 × 2 × 10³⁰ kg', 'G = 6.67 × 10⁻¹¹ N·m²/kg²', 'c = 3 × 10⁸ m/s'], x + 20, y + 34, PALE, 17, 25);
    blackHole(ctx, 370, 368, Math.max(1.5, clamp(v, 0, 100) * 0.9), 250, 56, t);
    const sx = x + 24, sy = y + h - 22; line(ctx, sx, sy, sx + 45, sy, PALE, 2.5); line(ctx, sx, sy - 5, sx, sy + 5, PALE, 2); line(ctx, sx + 45, sy - 5, sx + 45, sy + 5, PALE, 2);
    txt(ctx, '50 km', sx + 54, sy + 5, PALE, 14); };

  /* ================= R7: five lines of evidence feeding one theory ================= */
  const r7 = ctx => { const t = now(), { x, y, w, h } = PC; panel(ctx, x, y, w, h);
    const cx = 260, cy = 318, ex = 168, ey = 150;
    const pos = [-90, -18, 54, 126, 198].map(d => { const a = d * Math.PI / 180; return [cx + ex * Math.cos(a), cy + ey * Math.sin(a)]; });
    pos.forEach(([px, py]) => { line(ctx, px, py, cx, cy, 'rgba(154,166,214,.35)', 2); for (let j = 0; j < 2; j++) { const q = fr(t * 0.35 + j / 2); dot(ctx, px + (cx - px) * q, py + (cy - py) * q, '#b9a8ff', 3); } });
    ctx.fillStyle = '#2a2f55'; U.rr(ctx, cx - 92, cy - 24, 184, 48, 14); ctx.fill(); ctx.strokeStyle = '#b9a8ff'; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, 'Gμν = (8πG/c⁴) Tμν', cx, cy + 7, PALE, 18, 'center');
    const ring = (px, py) => circ(ctx, px, py, 36, '#1d2448', 'rgba(185,168,255,.7)', 2);
    // 1 a clock on a rocket
    let [px, py] = pos[0]; ring(px, py); dial(ctx, px - 8, py + 4, 20, t * TAU / 5, { tick:15 }); rocket(ctx, px + 16, py - 20, 0.35, t);
    // 2 a GPS satellite round the Earth
    [px, py] = pos[1]; ring(px, py); earth(ctx, px, py, 12); { const a = -t * TAU / 8; sat(ctx, px + 25 * Math.cos(a), py + 25 * Math.sin(a), a + Math.PI / 2, 0.5); }
    // 3 bent starlight past the Sun
    [px, py] = pos[2]; ring(px, py); circ(ctx, px + 4, py + 6, 11, '#ffd36b'); ctx.strokeStyle = BEAM; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 30, py - 18); ctx.quadraticCurveTo(px + 4, py - 12, px - 28, py + 2); ctx.stroke();
    { const q = fr(t * 0.4), qx = (1 - q) * (1 - q) * (px + 30) + 2 * q * (1 - q) * (px + 4) + q * q * (px - 28), qy = (1 - q) * (1 - q) * (py - 18) + 2 * q * (1 - q) * (py - 12) + q * q * (py + 2); dot(ctx, qx, qy, '#fff', 3); }
    // 4 gravitational-wave ripples
    [px, py] = pos[3]; ring(px, py); for (let k = 0; k < 3; k++) { const r = 6 + fr(t * 0.5 + k / 3) * 26; circ(ctx, px, py, r, null, 'rgba(150,180,255,' + (0.8 * (1 - r / 34)).toFixed(2) + ')', 2); } dot(ctx, px - 4, py, '#000', 4); dot(ctx, px + 4, py, '#000', 4);
    // 5 a black hole with its disc
    [px, py] = pos[4]; ring(px, py); ctx.save(); ctx.beginPath(); ctx.arc(px, py, 34, 0, TAU); ctx.clip(); blackHole(ctx, px, py, 8, 30, 9, t); ctx.restore(); };

  /* ================= R8: a black hole feeding on gas from a companion star ================= */
  const STREAM = Array.from({ length:26 }, (_, i) => i / 26);
  const r8 = ctx => { const t = now(), { x, y, w, h } = PC; panel(ctx, x, y, w, h);
    const cx = 236, cy = 340, sx = 430, sy = 178;
    circ(ctx, sx, sy, 34, 'rgba(255,170,90,.25)'); circ(ctx, sx, sy, 24, '#ffb15c', '#ffd9a0', 2);
    // gas spirals from the star into the disc (inward, in the disc's turning direction)
    const a0 = Math.atan2(sy - cy, sx - cx), d0 = Math.hypot(sx - cx, sy - cy);
    STREAM.forEach(q0 => { const q = fr(q0 + t * 0.08), ang = a0 + q * 2.2, d = d0 * (1 - 0.7 * q), px = cx + d * Math.cos(ang), py = cy + d * Math.sin(ang) * (1 - 0.6 * q);
      dot(ctx, px, py, 'rgba(255,190,110,' + (0.35 + 0.5 * q).toFixed(2) + ')', 2.6); });
    blackHole(ctx, cx, cy, 34, 190, 44, t); };

  /* ================= H112 · Relativity evidence ================= */
  G('modern')('H112', 'hsrelativity', '🌌', 'Relativity Evidence', 'Relativity: γ = 1/√(1 − v²/c²), ΔL = hL, r = 2GM/c²',
    'Relativity is not just an idea: it is tested every day. <b>Special relativity</b> says a moving clock runs slow by the <b>Lorentz factor γ = 1/√(1 − v²/c²)</b>: a time Δt₀ on the moving clock lasts <b>Δt = γΔt₀</b> for us. Fast muons from cosmic rays live long enough to reach the ground because of this. <b>General relativity</b> says gravity is curved space-time: clocks run faster higher up, light bends past the Sun by <b>θ = 4GM/(c²R)</b>, and accelerating masses send out <b>gravitational waves</b> that stretch a length L by <b>ΔL = hL</b>. GPS satellites must correct for both effects. A mass inside <b>r = 2GM/c²</b> is a black hole, and that sphere is its <b>event horizon</b>, from inside which not even light escapes. In science "proved" means <b>strongly confirmed by many tests</b>, while always open to new ones.',
    'γ = 1/√(1 − v²/c²)      Δt = γΔt₀      error = c × Δt      θ = 4GM/(c²R)      ΔL = hL      r = 2GM/c²',
    'For γ, square v/c first, take it from 1, then take the square root and divide 1 by it. For large and small numbers, multiply the front numbers and add the powers of ten.',
    'Stretch a bedsheet or a piece of stretchy cloth, put a heavy ball in the middle and roll a marble past it: its path bends, a model of starlight bending near the Sun. Then watch the blue dot of a phone map outdoors: it stays within a few metres only because the GPS satellite clocks are corrected for relativity.',
    [ pic('Lorentz factor', 'A rocket flies past Earth at <b>v = 0.6c</b>, 60% of the speed of light. Seen from Earth, its clocks run slow by the <b>Lorentz factor γ = 1/√(1 − v²/c²)</b>. Set γ to 0.01.', 1.25, [1, 3, 0.01, 'Lorentz factor γ'],
        'v²/c² = 0.6² = 0.36, so 1 − 0.36 = 0.64 and √0.64 = 0.8. Then γ = 1 ÷ 0.8 = 1.25: each second on the rocket lasts 1.25 s by Earth\'s clocks.', r1),
      pic('A moving clock', 'The rocket (<b>v = 0.6c</b>, <b>γ = 1.25</b>) carries a lamp that flashes once every <b>10 s</b> by the astronaut\'s own clock. How much time passes between two flashes by the clocks on Earth?', 12.5, [0, 30, 0.5, 'Earth time (s)'],
        'Δt = γΔt₀ = 1.25 × 10 s = 12.5 s. The astronaut notices nothing odd: for her the lamp flashes every 10 s; only the clocks she moves past disagree.', r2),
      pic('GPS needs relativity', 'A GPS satellite\'s clock loses <b>7 μs</b> a day from its speed (special relativity) and gains <b>45 μs</b> a day from the weaker gravity up high (general relativity): <b>38 μs</b> ahead each day. Radio signals travel at <b>c = 3 × 10⁸ m/s</b>. If nobody corrected this, how far would positions drift in one day? Set it to 0.1 km.', 11.4, [0, 30, 0.1, 'position error (km)'],
        'Net gain = 45 − 7 = 38 μs = 38 × 10⁻⁶ s. Error = c × Δt = 3 × 10⁸ × 38 × 10⁻⁶ = 11 400 m ≈ 11.4 km. So the satellite clocks are set to tick slightly slow before launch.', r3),
      chp('Bent starlight', 'Einstein\'s theory says starlight that just grazes the Sun is bent by <b>θ = 4GM/(c²R)</b>. Use <b>G = 6.67 × 10⁻¹¹</b>, <b>M = 2 × 10³⁰ kg</b>, <b>c = 3 × 10⁸ m/s</b>, <b>R = 7 × 10⁸ m</b> and 1 radian = 206 265″ (arc-seconds). Which bend is it?', ['0.87″', '3.5″', '1.75″', '0.17″'], 3,
        'θ = 4 × 6.67 × 10⁻¹¹ × 2 × 10³⁰ ÷ (9 × 10¹⁶ × 7 × 10⁸) = 5.34 × 10²⁰ ÷ 6.3 × 10²⁵ ≈ 8.47 × 10⁻⁶ rad, and 8.47 × 10⁻⁶ × 206 265 ≈ 1.75″. Treating light as falling particles gives only half, 0.87″; the 1919 eclipse measurements agreed with Einstein.', r4),
      pic('Ripples in space', 'Two black holes merge far away and send out a gravitational wave. At a detector with arms <b>L = 4 km</b> long, the wave\'s strain is <b>h = 10⁻²¹</b>, and it changes each arm\'s length by <b>ΔL = hL</b>. Set ΔL in units of 10⁻¹⁸ m.', 4, [0, 10, 0.1, 'arm change ΔL (× 10⁻¹⁸ m)'],
        'L = 4 km = 4000 m, so ΔL = hL = 10⁻²¹ × 4000 = 4 × 10⁻¹⁸ m, hundreds of times smaller than a proton. Lasers bouncing along the arms many times are needed to notice it.', r5),
      pic('A stellar black hole', 'A star collapses into a black hole of <b>10 solar masses</b>: <b>M = 10 × 2 × 10³⁰ kg = 2 × 10³¹ kg</b>. Use <b>G = 6.67 × 10⁻¹¹</b> N·m²/kg² and <b>c = 3 × 10⁸ m/s</b>. Set the radius of its event horizon, <b>r = 2GM/c²</b>, to the nearest km.', 30, [0, 100, 1, 'radius (km)'],
        'r = 2 × 6.67 × 10⁻¹¹ × 2 × 10³¹ ÷ (3 × 10⁸)² = 2.668 × 10²¹ ÷ (9 × 10¹⁶) ≈ 29 600 m ≈ 30 km. The radius grows in step with the mass: 10 times the mass, 10 times the radius.', r6),
      chp('"Proved"?', 'Slow clocks on fast rockets and satellites, bent starlight, gravitational waves and pictures of black holes all agree with relativity. People say relativity is <b>"proved"</b>. What does that mean in science?', ['Certain forever: no test could change it', 'Strongly confirmed, yet still open to testing', 'True because a famous scientist said so', 'An idea that has never been tested'], 2,
        'A scientific theory is never proved like a maths theorem. Relativity has passed every test so far, so it is strongly confirmed, but each new, more precise test could still show where it needs changing, as relativity itself refined Newton\'s laws.', r7),
      chp('Event horizon', 'Gas from a star spirals into a black hole and glows in a hot disc. Around the black hole is a sphere at <b>r = 2GM/c²</b> called the <b>event horizon</b>. What is it?', ['A solid surface that gas crashes into', 'The hot glowing disc of gas around it', 'The place where gravity suddenly stops', 'The boundary inside which not even light can escape'], 4,
        'The event horizon is not made of anything: it is the boundary at r = 2GM/c² where the escape speed reaches c. Light sent outward from inside it cannot get out, so nothing inside can ever be seen. The glowing disc lies outside the horizon.', r8) ]);
})();
