/* ================= HIGH SCHOOL · Real world · Face unlock (syllabus topic H140) =================
   A phone (drawn side-on, no maker's name or logo) projects a grid of infrared dots onto an abstract face shape
   (an oval with simple line features, not a real person); the dots land shifted by the depth of each point.
   A top view shows the triangulation z = f × b ÷ d, a plot shows two face templates as points and the distance
   between them, a number line shows the distance against the unlock threshold, and two curves show the owner's and
   strangers' match distances. All drawings are original.
   Eight rounds: why infrared, depth by triangulation, the distance between two templates, unlock or not,
   comparing false-match odds, a stricter threshold, why a flat photo fails, and identical twins.
   Placed in Real World → Chips & Smart Machines. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Electronics · Face Unlock';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', BODY = '#3f4456', SKIN = '#e6e3f1', EDGE = '#8f8aa8', IR = '#d6453d';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const osc = (t, per) => 0.5 - 0.5 * Math.cos(TAU * t / per);   // 0 → 1 → 0 every `per` seconds
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const dashed = (ctx, x0, y0, x1, y1, col, lw = 2, d = [6, 5]) => { ctx.setLineDash(d); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  // a part label with a thin leader line from the point (px, py)
  const tag = (ctx, key, px, py, lx, ly, align = 'left', maxW = 120) => { line(ctx, px, py, lx + (align === 'left' ? -4 : align === 'right' ? 4 : 0), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3); word(ctx, T(key), lx, ly, '#4a4f63', 14, maxW, align); };
  const data = (ctx, list, x = 704, y = 228, col = VIO) => list.forEach((s, i) => word(ctx, s, x, y + i * 30, col, 19, 216));
  // dots moving along a straight segment at sp px/s, one every gap px
  const stream = (ctx, x0, y0, x1, y1, col, gap = 30, sp = 60, R = 3) => { const L = Math.hypot(x1 - x0, y1 - y0), off = (now() * sp) % gap;
    for (let d = off; d < L; d += gap) dot(ctx, x0 + (x1 - x0) * d / L, y0 + (y1 - y0) * d / L, col, R); };

  /* ---- the abstract face: an oval with line features; depth h(u, v) for u, v in −1…1 ---- */
  const G2 = (x, s) => Math.exp(-x * x / s);
  const depth = (u, v) => { const d = Math.sqrt(Math.max(0, 1 - u * u - v * v));
    return 0.45 * d + 0.32 * G2(u, 0.012) * G2(v - 0.08, 0.06) - 0.1 * G2(Math.abs(u) - 0.38, 0.02) * G2(v + 0.12, 0.012) + 0.06 * G2(u, 0.05) * G2(v - 0.62, 0.02); };
  const GRID = (() => { const out = []; for (let v = -0.94; v <= 0.95; v += 0.105) for (let u = -0.94; u <= 0.95; u += 0.13) if (u * u + v * v < 0.93) out.push([u, v, depth(u, v)]); return out; })();
  const FLAT = (() => { const out = []; for (let v = -0.88; v <= 0.9; v += 0.105) for (let u = -0.86; u <= 0.87; u += 0.13) out.push([u, v, 0]); return out; })();
  // brightness of a dot as a scan band sweeps down the face (period 3.5 s); complete (all dots visible) at t = 0
  const scanA = (v, t, ph = 0) => { const s = -1.4 + 2.8 * (((t + ph) / 3.5) % 1); return 0.5 + 0.5 * Math.exp(-(v - s) * (v - s) / 0.05); };
  // o.yaw: small head turn; o.k: how far a dot shifts per unit depth (px); o.ph: scan phase; o.dots false: no dots
  const face = (ctx, cx, cy, rx, ry, o = {}) => { const t = now(), yaw = o.yaw || 0, k = o.k == null ? 10 : o.k, cy0 = Math.cos(yaw), sy = Math.sin(yaw);
    const P = (u, v) => { const h = depth(u, v); return [cx + rx * (u * cy0 + 0.7 * h * sy), cy + ry * v]; };
    ctx.save(); ctx.translate(cx, cy); ctx.scale(cy0 * 0.15 + 0.85, 1); ctx.translate(-cx, -cy);
    // neck and head
    ctx.fillStyle = SKIN; U.rr(ctx, cx - rx * 0.35, cy + ry * 0.8, rx * 0.7, ry * 0.42, 12); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fillStyle = SKIN; ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    // simple features (lines only), moved with the turn
    ctx.strokeStyle = '#7d7898'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    [-1, 1].forEach(s => { const [ex, ey] = P(0.38 * s, -0.12); ctx.beginPath(); ctx.ellipse(ex, ey, rx * 0.15, ry * 0.045, 0, 0, TAU); ctx.stroke();
      const [bx, by] = P(0.38 * s, -0.27); line(ctx, bx - rx * 0.16, by + 2, bx + rx * 0.16, by - 1, '#7d7898', 2.5); });
    const n0 = P(0.02, -0.05), n1 = P(0.07, 0.25), n2 = P(-0.07, 0.27); ctx.beginPath(); ctx.moveTo(n0[0], n0[1]); ctx.lineTo(n1[0], n1[1]); ctx.lineTo(n2[0], n2[1]); ctx.stroke();
    const m0 = P(-0.24, 0.47), m1 = P(0, 0.55), m2 = P(0.24, 0.47); ctx.beginPath(); ctx.moveTo(m0[0], m0[1]); ctx.quadraticCurveTo(m1[0], m1[1] + 4, m2[0], m2[1]); ctx.stroke(); ctx.lineCap = 'butt';
    if (o.dots === false) return;
    // the projected dots: each lands shifted sideways in proportion to its depth (what the offset camera sees)
    GRID.forEach(([u, v, h]) => { const [x, y] = P(u, v); ctx.globalAlpha = scanA(v, t, o.ph || 0); dot(ctx, x + k * h, y, IR, 2.6); }); ctx.globalAlpha = 1; };
  // a printed photo: a flat card turned by yaw; the dots are evenly spread, all at one depth
  const card = (ctx, cx, cy, w, h, yaw) => { const t = now(), c = Math.cos(yaw), x0 = cx - w / 2 * c, sk = Math.sin(yaw) * 18;
    const Q = (u, v) => [cx + u * w / 2 * c, cy + v * h / 2 + u * sk * (v < 0 ? -1 : 1) * Math.abs(v) * 0.5];
    ctx.fillStyle = '#fbfaf6'; ctx.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v], i) => { const [x, y] = Q(u, v); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#a7a2bd'; ctx.lineWidth = 3; ctx.stroke();
    // the printed face: an oval and lines, flat on the card
    ctx.strokeStyle = '#b4afc9'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let a = 0; a <= TAU + 0.01; a += 0.2) { const [x, y] = Q(0.62 * Math.cos(a), 0.7 * Math.sin(a) - 0.02); a ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    [-1, 1].forEach(s => { const [ex, ey] = Q(0.25 * s, -0.16); ctx.beginPath(); ctx.ellipse(ex, ey, 11 * c, 4, 0, 0, TAU); ctx.stroke(); });
    { const a = Q(0, -0.06), b = Q(0.04, 0.16), d = Q(-0.04, 0.17); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); }
    { const a = Q(-0.18, 0.36), b = Q(0.18, 0.36); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(cx, a[1] + 8, b[0], b[1]); ctx.stroke(); }
    FLAT.forEach(([u, v]) => { const [x, y] = Q(u, v); ctx.globalAlpha = scanA(v, t); dot(ctx, x + 4, y, IR, 2.6); }); ctx.globalAlpha = 1;
    return x0; };

  /* ---- the phone, side-on (no brand): a slab with a sensor strip; returns the projector and camera points ---- */
  const phone = (ctx, x, y, h = 220) => { ctx.fillStyle = BODY; U.rr(ctx, x, y, 18, h, 8); ctx.fill(); ctx.fillStyle = '#7f88a3'; U.rr(ctx, x + 12, y + 12, 5, h - 24, 2); ctx.fill();
    const pj = [x + 19, y + 34], cam = [x + 19, y + 66];
    ctx.fillStyle = '#2a2e3b'; U.rr(ctx, x + 14, y + 24, 9, 54, 3); ctx.fill(); circ(ctx, pj[0], pj[1], 5, '#8e3a36', '#1d2029', 1.5); circ(ctx, x + 19, y + 50, 3.5, '#6d7486'); circ(ctx, cam[0], cam[1], 5, '#4f6a9a', '#1d2029', 1.5);
    return { pj, cam }; };
  // a faint cone of infrared from the projector to a target box, with light dots travelling out along a few rays
  const beam = (ctx, pj, x1, yTop, yBot, n = 5, sp = 70) => { ctx.fillStyle = 'rgba(214,69,61,0.07)'; ctx.beginPath(); ctx.moveTo(pj[0], pj[1]); ctx.lineTo(x1, yTop); ctx.lineTo(x1, yBot); ctx.closePath(); ctx.fill();
    for (let i = 0; i < n; i++) { const y = yTop + (yBot - yTop) * (i + 0.5) / n; dashed(ctx, pj[0], pj[1], x1, y, 'rgba(214,69,61,0.35)', 1.2, [3, 6]); stream(ctx, pj[0], pj[1], x1, y, 'rgba(214,69,61,0.8)', 46, sp, 2.4); } };

  /* ---- four-option boxes that shrink (20 → 17 px) and then wrap onto two lines, so every language fits ---- */
  const optText = (ctx, s, x, y, w, col) => { ctx.save(); let n = 20;
    for (; n >= 17; n--) { ctx.font = FONT(n); if (ctx.measureText(s).width <= w) break; }
    if (n >= 17) { ctx.restore(); txt(ctx, s, x, y + 45, col, n); return; }
    const ws = s.split(' '); let best = null;
    for (n = 17; n >= 11 && !best; n--) { ctx.font = FONT(n); let pick = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!pick || m < pick[2]) pick = [a, b, m]; }
      if (pick && pick[2] <= w) best = [pick[0], pick[1], n]; else if (!pick && ctx.measureText(s).width <= w) best = [s, '', n]; }
    if (!best) { ctx.font = FONT(11); best = [s, '', 11]; }
    ctx.restore(); if (best[1]) { txt(ctx, best[0], x, y + 32, col, best[2]); txt(ctx, best[1], x, y + 32 + best[2] + 6, col, best[2]); } else txt(ctx, best[0], x, y + 45, col, best[2]); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the phone shines its dot grid on the face; the camera beside the projector looks back
  const r1 = ctx => { const t = now(), { pj, cam } = phone(ctx, 56, 196);
    beam(ctx, pj, 270, 190, 420); face(ctx, 370, 300, 100, 132, { yaw:0.1 * Math.sin(t * 0.5) });
    stream(ctx, 300, 330, cam[0] + 4, cam[1], 'rgba(79,106,154,0.7)', 40, 55, 2.2);
    tag(ctx, 'dot projector', pj[0] + 2, pj[1] - 4, 100, 150); tag(ctx, 'IR camera', cam[0] + 2, cam[1] + 4, 100, 470); };

  // R2: top view. Projector ray straight ahead to the nose tip at distance z (the slider); the camera b away sees it at an angle
  const r2 = (ctx, v) => { const t = now(), S = 700, X0 = 104, YP = 340, YC = 260, z = Math.max(0, v), xf = Math.min(X0 + z * S, 520), far = X0 + z * S > 520;
    // phone from above: a thin slab, projector and camera on its front edge
    ctx.fillStyle = BODY; U.rr(ctx, X0 - 16, 220, 16, 160, 5); ctx.fill(); circ(ctx, X0, YP, 6, '#8e3a36', '#1d2029', 1.5); circ(ctx, X0, YC, 6, '#4f6a9a', '#1d2029', 1.5);
    // head from above: an oval with a nose at the front
    const hx = xf + 92; ctx.fillStyle = SKIN; ctx.beginPath(); ctx.ellipse(hx, YP, 82, 74, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx - 80, YP - 16); ctx.lineTo(xf, YP); ctx.lineTo(hx - 80, YP + 16); ctx.closePath(); ctx.fillStyle = SKIN; ctx.fill(); ctx.stroke();
    [-1, 1].forEach(s => { ctx.beginPath(); ctx.ellipse(hx - 4, YP + s * 76, 10, 6, 0, 0, TAU); ctx.fillStyle = SKIN; ctx.fill(); ctx.stroke(); });
    if (far) txt(ctx, '»', xf - 30, YP - 30, SOFT, 26, 'center');
    // rays: projector → nose tip → camera, with light travelling along them; a dashed line shows where a very far dot would be seen
    line(ctx, X0, YP, xf, YP, IR, 2.5); line(ctx, xf, YP, X0, YC, '#4f6a9a', 2); dot(ctx, xf, YP, IR, 5);
    stream(ctx, X0, YP, xf, YP, IR, 34, 80, 3); stream(ctx, xf, YP, X0, YC, '#4f6a9a', 34, 80, 3);
    dashed(ctx, X0, YC, 690, YC, '#a8afc4', 1.5);
    const a = Math.atan2(YP - YC, Math.max(1, xf - X0)); ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(X0, YC, 46, 0, a); ctx.stroke();
    // baseline b and distance z
    line(ctx, 66, YC, 66, YP, INK, 2); line(ctx, 60, YC, 72, YC, INK, 2); line(ctx, 60, YP, 72, YP, INK, 2); txt(ctx, 'b', 52, (YC + YP) / 2 + 6, INK, 20, 'center');
    const yz = 452; line(ctx, X0, yz - 8, X0, yz + 8, INK, 2); line(ctx, xf, yz - 8, xf, yz + 8, INK, 2); arrow(ctx, (X0 + xf) / 2, yz, X0 + 2, yz, INK, 2); arrow(ctx, (X0 + xf) / 2, yz, xf - 2, yz, INK, 2);
    txt(ctx, 'z', (X0 + xf) / 2, yz + 26, INK, 20, 'center');
    tag(ctx, 'dot projector', X0 + 4, YP + 8, 130, 420); tag(ctx, 'IR camera', X0 + 4, YC - 8, 130, 160);
    // inside the camera (enlarged): lens, sensor, and where the dot lands. The shift d grows as z shrinks: d = f b ÷ z.
    const bx = 704, by = 340, bw = 216, bh = 140; ctx.fillStyle = '#f3f4f9'; U.rr(ctx, bx, by, bw, bh, 12); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke();
    const lx = bx + 40, sy0 = by + 120, sx = bx + 22, sw = 176; ctx.fillStyle = '#4f6a9a'; ctx.beginPath(); ctx.ellipse(lx, by + 36, 22, 7, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a2e3b'; ctx.fillRect(sx, sy0, sw, 8); const dpx = z > 0 ? 600 * 0.02 / z : 999, dd = Math.min(sw - 22, dpx * 1.9), xd = lx + dd;
    dashed(ctx, lx, by + 14, lx, sy0, '#a8afc4', 1.5); line(ctx, lx + (lx - xd) * 0.25, by + 14, xd, sy0, IR, 1.5); dot(ctx, xd, sy0 - 3, IR, 5 + 0.6 * osc(t, 2));
    line(ctx, lx, sy0 + 13, xd, sy0 + 13, ORG, 2); txt(ctx, 'd', (lx + xd) / 2 + (dd < 12 ? 10 : 0), by + 108, ORG, 17, 'center');
    line(ctx, bx + 12, by + 36, bx + 12, sy0, SOFT, 1.5); txt(ctx, 'f', bx + 16, by + 84, SOFT, 16);
    data(ctx, ['f = 600 px', 'b = 0.02 m', 'd = 40 px'], 704, 220); };

  // R3: two templates as points; dashed steps across and up, a dot runs along the straight line between them; a dial shows the slider
  const r3 = (ctx, v) => { const t = now(), ox = 110, oy = 470, s = 38, X = x => ox + x * s, Y = y => oy - y * s;
    for (let i = 0; i <= 10; i++) { line(ctx, X(i), Y(0), X(i), Y(9), '#eceef5', 1); txt(ctx, String(i), X(i), oy + 22, SOFT, 13, 'center'); }
    for (let j = 0; j <= 9; j++) { line(ctx, X(0), Y(j), X(10), Y(j), '#eceef5', 1); if (j) txt(ctx, String(j), ox - 14, Y(j) + 5, SOFT, 13, 'center'); }
    line(ctx, X(0), Y(0), X(10.4), Y(0), SOFT, 2); line(ctx, X(0), Y(0), X(0), Y(9.4), SOFT, 2);
    const sx = X(3), sy = Y(4), nx = X(6), ny = Y(8);
    dashed(ctx, sx, sy, nx, sy, ORG, 2.5); dashed(ctx, nx, sy, nx, ny, ORG, 2.5); line(ctx, sx, sy, nx, ny, VIO, 3);
    const q = osc(t, 4); dot(ctx, sx + (nx - sx) * q, sy + (ny - sy) * q, '#f4c542', 5);
    [[sx, sy, 0], [nx, ny, 1.5]].forEach(([x, y, ph]) => { const p = ((t + ph) / 3) % 1; ctx.globalAlpha = 0.6 * (1 - p); circ(ctx, x, y, 9 + 14 * p, null, VIO, 2); ctx.globalAlpha = 1; });
    dot(ctx, sx, sy, BLU, 8); dot(ctx, nx, ny, RED, 8);
    txt(ctx, '(3, 4)', sx + 14, sy + 24, BLU, 17); txt(ctx, '(6, 8)', nx + 14, ny + 6, RED, 17);
    word(ctx, T('stored face'), sx + 14, sy + 46, BLU, 15, 150); word(ctx, T('new scan'), nx + 14, ny + 28, RED, 15, 150);
    // dial: needle follows the slider on a 0–10 scale
    const cx = 812, cy = 430, R = 92; ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.stroke();
    for (let i = 0; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI; line(ctx, cx + (R - 16) * Math.cos(a), cy + (R - 16) * Math.sin(a), cx + (R - 6) * Math.cos(a), cy + (R - 6) * Math.sin(a), DARK, 2); }
    [0, 5, 10].forEach(i => { const a = Math.PI + i / 10 * Math.PI; txt(ctx, String(i), cx + (R + 16) * Math.cos(a), cy + (R + 16) * Math.sin(a) + 5, SOFT, 14, 'center'); });
    const a = Math.PI + clamp(v, 0, 10) / 10 * Math.PI; line(ctx, cx, cy, cx + (R - 22) * Math.cos(a), cy + (R - 22) * Math.sin(a), VIO, 4); dot(ctx, cx, cy, VIO, 6); };

  // R4: the scan, then its distance on a number line with the unlock threshold
  const r4 = ctx => { const t = now(), { pj } = phone(ctx, 46, 140, 180); beam(ctx, pj, 236, 150, 330, 4); face(ctx, 320, 236, 74, 98, { yaw:0.08 * Math.sin(t * 0.5), k:8 });
    const x0 = 60, x1 = 480, y = 430, X = d => x0 + (x1 - x0) * d; line(ctx, x0, y, x1 + 12, y, INK, 2.5);
    for (let i = 0; i <= 10; i++) line(ctx, X(i / 10), y - (i % 2 ? 6 : 10), X(i / 10), y + (i % 2 ? 6 : 10), INK, 2);
    [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(d => txt(ctx, String(d), X(d), y + 30, SOFT, 14, 'center'));
    dashed(ctx, X(0.6), 372, X(0.6), y + 12, VIO, 3, [7, 5]); word(ctx, T('unlock threshold'), X(0.6) + 8, 378, VIO, 15, 140);
    const p = Math.min(1, ((t + 2.5) % 4) / 2.5); arrow(ctx, X(0), y - 22, X(0.4 * Math.max(0.08, p)), y - 22, ORG, 2.5);
    dot(ctx, X(0.4), y, RED, 8); word(ctx, T('new scan'), X(0.4), y - 34, RED, 15, 130, 'center'); };

  // R5: tries before one false match, drawn to scale: 50 000 for A, 1 000 000 for B; tiny face tokens stream along each bar
  const r5 = ctx => { const t = now(), x0 = 90, L = 560, bars = [[230, 50000, 'A', '1 / 50 000'], [380, 1000000, 'B', '1 / 1 000 000']];
    bars.forEach(([y, n, nm, s]) => { const w = L * n / 1e6;
      txt(ctx, nm, 52, y + 9, INK, 26, 'center'); txt(ctx, s, x0, y - 26, VIO, 19);
      ctx.fillStyle = '#eef0f7'; U.rr(ctx, x0, y - 12, L, 24, 8); ctx.fill();
      ctx.save(); ctx.beginPath(); U.rr(ctx, x0, y - 12, w, 24, 8); ctx.clip(); ctx.fillStyle = '#c9c3e6'; ctx.fillRect(x0, y - 12, w, 24);
      for (let k = -1; k < w / 16 + 1; k++) { const x = x0 + k * 16 + (t * 20) % 16; circ(ctx, x, y, 4.5, '#f5f3fb', '#8f8aa8', 1.2); } ctx.restore();
      ctx.strokeStyle = '#8f8aa8'; ctx.lineWidth = 2; U.rr(ctx, x0, y - 12, w, 24, 8); ctx.stroke();
      dot(ctx, x0 + w, y, RED, 8 + osc(t, 2.4)); });
    dot(ctx, 104, 470, RED, 8); word(ctx, T('false match'), 120, 476, INK, 16, 300); };

  // R6: match distances of the owner's own scans and of strangers, the old threshold 0.6 and the new one 0.4; samples drop in
  const OWN = [0.3, 0.11], STR = [0.82, 0.14];
  const BELL = (x, m, s) => Math.exp(-(x - m) * (x - m) / (2 * s * s));
  const SAMP = (() => { const out = []; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 24; i++) { const own = i % 2 === 0, m = own ? OWN[0] : STR[0], sd = own ? OWN[1] : STR[1]; let x = m + sd * (rnd() + rnd() + rnd() - 1.5) * 1.6; x = clamp(x, 0.02, 1.18); out.push([x, rnd(), own, rnd() * 4]); } return out; })();
  const r6 = ctx => { const t = now(), x0 = 50, x1 = 490, yb = 420, hgt = 210, X = d => x0 + (x1 - x0) * d / 1.2;
    line(ctx, x0, yb, x1 + 10, yb, INK, 2.5); [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(d => { line(ctx, X(d), yb - 6, X(d), yb + 6, INK, 2); txt(ctx, String(d), X(d), yb + 26, SOFT, 14, 'center'); });
    [[OWN[0], OWN[1], BLU, 'rgba(58,141,222,0.16)'], [STR[0], STR[1], RED, 'rgba(217,83,79,0.14)']].forEach(([m, sd, col, fill]) => { ctx.beginPath(); ctx.moveTo(X(0), yb);
      for (let d = 0; d <= 1.2001; d += 0.01) ctx.lineTo(X(d), yb - hgt * BELL(d, m, sd)); ctx.lineTo(X(1.2), yb); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); for (let d = 0; d <= 1.2001; d += 0.01) { const x = X(d), y = yb - hgt * BELL(d, m, sd); d ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); });
    // samples falling into place under their curve (positions fixed; only the falling repeats)
    SAMP.forEach(([d, r, own, ph]) => { const top = yb - hgt * BELL(d, ...(own ? OWN : STR)), yEnd = yb - 6 - r * Math.max(0, yb - top - 12), f = ((t + ph) % 4) / 4, fall = Math.min(1, f / 0.35);
      const y = 214 + (yEnd - 214) * fall * fall; ctx.globalAlpha = f > 0.9 ? (1 - f) * 10 : 1; dot(ctx, X(d), y, own ? BLU : RED, 4); ctx.globalAlpha = 1; });
    line(ctx, X(0.6), 150, X(0.6), yb + 8, VIO, 3); txt(ctx, '0.6', X(0.6), 142, VIO, 17, 'center');
    dashed(ctx, X(0.4), 150, X(0.4), yb + 8, ORG, 3, [7, 5]); txt(ctx, '0.4', X(0.4), 142, ORG, 17, 'center'); arrow(ctx, X(0.6) - 6, 170, X(0.4) + 8, 170, ORG, 2.5);
    word(ctx, T('owner'), X(OWN[0]), yb - hgt - 12, BLU, 16, 120, 'center'); word(ctx, T('strangers'), X(STR[0]), yb - hgt - 12, RED, 16, 120, 'center');
    word(ctx, T('match distance'), (x0 + x1) / 2, yb + 54, SOFT, 15, 300, 'center'); };

  // R7: a printed photo held up to the phone; the card turns a little and the dots spread evenly over it
  const r7 = ctx => { const t = now(), { pj } = phone(ctx, 56, 196); const yaw = 0.25 * Math.sin(t * 0.6);
    beam(ctx, pj, 290, 200, 410); card(ctx, 380, 302, 190, 250, yaw);
    tag(ctx, 'printed photo', 380, 180, 420, 150, 'left', 90); tag(ctx, 'dot projector', pj[0] + 2, pj[1] - 4, 100, 150, 'left', 110); };

  // R8: two very similar face shapes; the projector scans one, then the other
  const r8 = ctx => { const t = now(), { pj } = phone(ctx, 36, 210, 200), w = osc(t, 7);
    ctx.globalAlpha = 0.25 + 0.75 * (1 - w); beam(ctx, pj, 128, 190, 400, 3); ctx.globalAlpha = 0.25 + 0.75 * w; beam(ctx, pj, 316, 200, 390, 3); ctx.globalAlpha = 1;
    face(ctx, 196, 290, 70, 96, { yaw:0.06 * Math.sin(t * 0.5), k:7 }); face(ctx, 396, 290, 70, 96, { yaw:-0.06 * Math.sin(t * 0.5 + 1), k:7, ph:1.75 }); };

  /* ================= H140 · Face unlock ================= */
  G('w-chip')('H140', 'hsfaceid', '🙂', 'Face Unlock', 'Depth from Dot Shift: z = f × b ÷ d, then Match by Distance',
    'Face unlock is a small measuring system built into a phone. A projector sends thousands of tiny <b>dots</b> onto the face, and a camera a short distance <b>b</b> (the baseline) away from it photographs where they land. Each dot appears shifted sideways by a <b>disparity d</b>, and similar triangles turn that shift into a distance from the phone: <b>z = f × b ÷ d</b>, where f is the camera\'s focal length in pixels. The face is then summed up as a short list of numbers (a <b>template</b>), and two templates are compared by their <b>distance</b>, √(Δ₁² + Δ₂² + …), just like the distance between two points. A nearer point shifts more, so the dots together give a whole <b>depth map</b> of the face. In short, the phone projects infrared dots, builds a depth map from how the dots shift, turns the face into a list of numbers, and unlocks only if that list is <b>close enough</b> to the stored one (the distance is below a <b>threshold</b>). The face data stays on the phone, in a protected part of its chip. A lower threshold means fewer <b>false accepts</b> (a stranger let in) but more <b>false rejects</b> (the owner turned away). Makers quote the false-match odds, such as 1 in 1 000 000, and warn that identical twins may fool it.',
    'z = f × b ÷ d      distance = √((x₂ − x₁)² + (y₂ − y₁)²)      unlock if distance < threshold      ratio = N_B ÷ N_A',
    'For depth, multiply f by b (in metres) and divide by the shift d: both f and d are in pixels, so they cancel. For the distance between two lists, subtract matching numbers, square, add, then take the square root. To compare odds of "1 in N", divide the bigger N by the smaller.',
    'In a dark room, point a TV remote at a phone camera (try the front camera if the back one shows nothing) and press a button: the camera sees infrared light that your eyes cannot. Then hold a finger near your nose and look at it with one eye, then the other: it jumps much more than things far away. That shift, the disparity, is how depth is measured.',
    [ chp('Why infrared?', 'The phone projects its grid of thousands of dots with <b>infrared</b> light, not ordinary visible light. Why infrared?', ['It senses the heat of the skin', 'It shows the colours of the face', 'Invisible, and works in the dark', 'It sees through the skin to bones'], 3,
        'Infrared is invisible to our eyes, so thousands of dots can be shone on a face without dazzling anyone, and because the phone brings its own light it works in a dark room too. It is not a heat camera and does not see inside the skin: it only measures where its own dots land.', r1),
      pic('Depth from the shift', 'The IR camera sits <b>b = 0.02 m</b> from the dot projector and has a focal length of <b>f = 600 px</b>. A dot on the tip of the nose appears shifted by <b>d = 40 px</b>. Use <b>z = f × b ÷ d</b> to find how far the nose is from the phone, in metres.', 0.3, [0, 1, 0.01, 'face distance z (m)'],
        'z = f × b ÷ d = 600 × 0.02 ÷ 40 = 12 ÷ 40 = 0.3 m, about 30 cm. A nearer point would shift more (a bigger d), so the depth of every dot follows from its own shift.', r2),
      pic('How far apart?', 'A real template has many numbers; here it is shortened to two. The <b>stored</b> face gives <b>(3, 4)</b> and a <b>new scan</b> gives <b>(6, 8)</b>. Set the distance between the two templates.', 5, [0, 10, 0.5, 'template distance'],
        'distance = √((6 − 3)² + (8 − 4)²) = √(3² + 4²) = √(9 + 16) = √25 = 5. A real template with many numbers works the same way: square every difference, add them all, then take the square root.', r3),
      chp('Unlock or not?', 'The phone unlocks only when the distance between the new scan and the stored template is below the <b>threshold</b>, which is set to <b>0.6</b>. A new scan gives a distance of <b>0.4</b>. What happens?', ['Locked: it must be above 0.6', 'Unlocks: 0.4 is within the limit', 'Locked: only 0 means the same face', 'Unlocks only at exactly 0.6'], 2,
        'A distance of 0.4 is below the threshold of 0.6, so the new scan is close enough to the stored template and the phone unlocks. Two scans of the same face are never exactly equal, so a phone that waited for a distance of 0 would lock its owner out every time.', r4),
      pic('Safer odds', 'System A wrongly matches a random stranger <b>1 time in 50 000</b>. System B, with depth sensing, does so <b>1 time in 1 000 000</b>. How many times less likely is a false match with System B?', 20, [0, 50, 1, 'times less likely (×)'],
        '1 000 000 ÷ 50 000 = 20, so a stranger is 20 times less likely to be let in by System B. Subtracting the odds would not compare them: "how many times" means divide.', r5),
      chp('A stricter threshold', 'A <b>false accept</b> lets a stranger in; a <b>false reject</b> turns the owner away. The threshold is made stricter: lowered from <b>0.6</b> to <b>0.4</b>, so a scan must match more closely. What happens?', ['More false accepts, fewer false rejects', 'Fewer false accepts and false rejects', 'More false accepts and false rejects', 'Fewer false accepts, more false rejects'], 4,
        'With a limit of 0.4 instead of 0.6, strangers\' faces, which are usually far from the template, almost never get close enough, so false accepts fall. But the owner\'s own scans (new glasses, poor light, a tilted head) miss the tighter limit more often, so false rejects rise. Every threshold trades one mistake for the other.', r6),
      chp('A printed photo', 'Someone holds up a sharp printed <b>photo</b> of the owner\'s face in front of the phone. Why does a face unlock that measures depth refuse it?', ['A photo is flat: it has no depth', 'A photo has the wrong colours', 'A photo is too small and blurry', 'Paper blocks all infrared light'], 1,
        'On a flat photo every dot lies at almost the same depth, so the depth map is a flat sheet with no nose, eye sockets or cheeks, and its numbers are far from the owner\'s template. The paper does reflect the dots; it is the missing shape that gives it away.', r7),
      chp('Identical twins', 'Identical twins can have almost exactly the same face shape. What does this mean for face unlock?', ['Never fooled: twins have different DNA', 'Never fooled: it scans fingerprints too', 'A twin may unlock it: use a passcode', 'Twins can never set up face unlock'], 3,
        'The phone compares only face shape, not DNA or fingerprints. A twin\'s template can be so close to the owner\'s that the distance falls below the threshold, so makers advise a passcode for anyone whose twin or a very similar sibling could pick up the phone.', r8) ]);
})();
