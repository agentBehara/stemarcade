/* ================= MIDDLE SCHOOL · Physical science · Grade 7 chapter: Curved Mirrors (syllabus topic H203) =================
   The Grade 7 mirrors chapter as NCERT and NGSS teach it: the plane-mirror image (same size, as far behind, left and right
   swapped), two mirrors at an angle, concave and convex mirrors, real and virtual images, the focus, and everyday uses.
   Eight rounds: distance to your image, mirror writing on an ambulance, walking towards a mirror, a kaleidoscope's images,
   the back of a spoon, an image on a card, the focus of a mirror cut from a ball, and the right mirror for each job.
   Animated: light pulses run along rays, Priya and her image walk towards the mirror together, a coin glints between two
   mirrors, a spoon tilts, rays from a far tree meet on a card, parallel rays travel to the mirror and on to the student's focus.
   Nothing stops or changes colour at the right value; every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Science · Grade 7 · Light';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const RAY = '#f2b233', PULSE = '#d9600f', GLASS = '#9cc7e6', SILVER = '#6f8fae';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, fill = '#f6f9ff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; ctx.stroke(); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  // light pulses running along a path of points: n short bright dashes, one lap every `per` seconds (evenly spread at time 0)
  const pulses = (ctx, pts, per, n, col = PULSE, len = 14, lw = 4) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    const at = s => { let i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const f = seg[i] ? cl(s / seg[i], 0, 1) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; };
    const t = now(); for (let k = 0; k < n; k++) { const p = fr(t / per + (k + 0.5) / n), s = p * tot, a = at(s), b = at(Math.max(0, s - len));
      ctx.globalAlpha = Math.min(1, p / 0.06, (1 - p) / 0.06); line(ctx, b[0], b[1], a[0], a[1], col, lw); } ctx.globalAlpha = 1; };
  const ray = (ctx, pts, per = 3, n = 2, col = RAY) => { ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); pulses(ctx, pts, per, n); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- shared drawings ---- */
  // a child seen from the side, feet at (x, y); dir = +1 faces right, −1 faces left; a = opacity
  const kid = (ctx, x, y, dir, a = 1, step = 0) => { ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; const sw = 10 * Math.sin(step);
    ctx.strokeStyle = '#3d4152'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - sw * 0.6, y); ctx.lineTo(x, y - 52); ctx.lineTo(x + sw * 0.6, y); ctx.stroke();
    ctx.fillStyle = '#7b5cff'; U.rr(ctx, x - 15, y - 112, 30, 64, 10); ctx.fill(); ctx.strokeStyle = '#a8714a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y - 102); ctx.lineTo(x + dir * 16, y - 66 - sw * 0.3); ctx.stroke();
    circ(ctx, x, y - 132, 17, '#a8714a'); ctx.fillStyle = '#2b2f3c'; ctx.beginPath(); ctx.arc(x - dir * 2, y - 136, 18, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); circ(ctx, x + dir * 9, y - 134, 2.5, '#2b2f3c'); ctx.restore(); };
  const plane = (ctx, x, y0, y1) => { ctx.fillStyle = GLASS; ctx.fillRect(x - 5, y0, 10, y1 - y0); ctx.fillStyle = SILVER; ctx.fillRect(x + 5, y0, 5, y1 - y0);
    for (let yy = y0 + 8; yy < y1; yy += 14) line(ctx, x + 10, yy, x + 18, yy - 8, 'rgba(111,143,174,.6)', 1.5); };
  const shine = (ctx, x, y, w, h) => { const k = fr(now() / 3.2); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff'; ctx.fillRect(x + (w - 8) * k, y, 8, h); ctx.restore(); };
  // a round dial for a speed, 0 … max
  const dial = (ctx, x, y, r, v, max, step, unit) => { circ(ctx, x, y, r, '#fff', '#7f8a9e', 3); const A0 = Math.PI * 0.8, A1 = Math.PI * 2.2, ang = s => A0 + (A1 - A0) * s / max;
    ctx.strokeStyle = '#e3dcf7'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, r - 14, A0, A1); ctx.stroke();
    for (let s = 0; s <= max + 1e-9; s += step) { const a = ang(s); line(ctx, x + (r - 8) * Math.cos(a), y + (r - 8) * Math.sin(a), x + (r - 20) * Math.cos(a), y + (r - 20) * Math.sin(a), SOFT, 2);
      U.text(ctx, fmt(s), x + (r - 34) * Math.cos(a), y + (r - 34) * Math.sin(a) + 5, { size:13, color:SOFT, align:'center' }); }
    const a = ang(cl(v, 0, max)); line(ctx, x, y, x + (r - 22) * Math.cos(a), y + (r - 22) * Math.sin(a), VIO, 4); circ(ctx, x, y, 7, VIO); U.text(ctx, unit, x, y + r * 0.55, { size:14, color:SOFT, align:'center' }); };
  // a measuring tape with its own scale: 0 … max over w pixels, the student's length shaded
  const tape = (ctx, x, y, w, max, step, v, unit) => { ctx.fillStyle = '#fff6cf'; ctx.fillRect(x, y - 14, w, 28); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(x, y - 14, w, 28);
    for (let s = 0; s <= max + 1e-9; s += step) { const px = x + w * s / max; line(ctx, px, y - 14, px, y - 2, '#8a6d00', 2); U.text(ctx, fmt(s) + (s === max ? ' ' + unit : ''), px, y + 30, { size:13, color:'#5a4a00', align:'center' }); }
    const L = w * cl(v, 0, max) / max; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x, y - 12, L, 24); line(ctx, x + L, y - 22, x + L, y + 14, VIO, 4); const sh = fr(now() / 2.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x + L * sh, y - 12, 4, 24); } };

  /* ---- round pictures ---- */
  // R1: Priya 1.5 m in front of a plane mirror, her image as far behind; a light ray from her hand to the mirror and back to her eye
  //     (the dashed part shows where the eye thinks the light comes from); the student's distance on a separate tape
  const r1 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const fy = 392, mx = 360, px = mx - 150, ix = mx + 150, b = 2 * Math.sin(now() * 1.6);
    ctx.fillStyle = '#e6edf5'; ctx.fillRect(26, fy, 672, 20); plane(ctx, mx, 214, fy); kid(ctx, px, fy, 1, 1); kid(ctx, ix, fy, -1, 0.35);
    const hx = px + 16, hy = fy - 66, ey = fy - 134 + b * 0.2, my = (hy + ey) / 2; ray(ctx, [[hx, hy], [mx - 5, my], [px + 10, ey]], 2.6, 2);
    ctx.save(); ctx.setLineDash([5, 6]); line(ctx, mx, my, ix - 16, hy, 'rgba(242,178,51,.7)', 2); ctx.restore();
    arrow(ctx, px, fy + 10, mx - 8, fy + 10, INK, 2); arrow(ctx, mx - 8, fy + 10, px, fy + 10, INK, 2); U.text(ctx, '1.5 m', (px + mx) / 2, fy + 2, { size:15, color:INK, align:'center' });
    tape(ctx, 60, 452, 600, 6, 1, v, 'm'); given(ctx, ['1.5 m']); };
  // R2: the front of an ambulance with its word written back to front; a soft beacon glow; road lines sliding past
  const r2 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now(); ctx.save(); U.rr(ctx, 24, 120, 476, 370, 16); ctx.clip();
    ctx.fillStyle = '#8f98a8'; ctx.beginPath(); ctx.moveTo(150, 490); ctx.lineTo(240, 330); ctx.lineTo(284, 330); ctx.lineTo(374, 490); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 4; k++) { const f = fr(t / 2 + k / 4), y = 330 + 160 * f * f, w = 2 + 8 * f; ctx.fillStyle = '#fff'; ctx.fillRect(262 - w / 2, y, w, 6 + 14 * f); } ctx.restore();
    ctx.fillStyle = '#f7f7f2'; U.rr(ctx, 130, 190, 264, 230, 18); ctx.fill(); ctx.strokeStyle = '#8f98a8'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#9cc7e6'; U.rr(ctx, 152, 210, 220, 70, 10); ctx.fill(); ctx.fillStyle = RED; ctx.fillRect(130, 296, 264, 40);
    ctx.save(); ctx.translate(262, 324); ctx.scale(-1, 1); const s = T('AMBULANCE'); ctx.font = '900 26px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width, k = Math.min(1, 240 / w);
    ctx.scale(k, 1); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(s, 0, 0); ctx.restore(); ctx.textAlign = 'left';
    [170, 354].forEach(x => circ(ctx, x, 372, 16, '#fff3b0', '#8f98a8', 2)); ctx.fillStyle = '#3b3f4c'; ctx.fillRect(140, 416, 40, 22); ctx.fillRect(344, 416, 40, 22);
    const g = 0.35 + 0.3 * Math.sin(t * 2.4); ctx.save(); ctx.globalAlpha = g; circ(ctx, 262, 176, 30, '#6fa8ff'); ctx.restore(); ctx.fillStyle = BLU; U.rr(ctx, 248, 168, 28, 22, 6); ctx.fill(); };
  // R3: Priya walks towards the mirror and her image walks towards it from the other side, step for step; the student's closing speed on a dial
  const r3 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const fy = 430, mx = 270, u = fr(now() / 6 + 0.15), d = 210 - 150 * u, a = Math.min(1, u / 0.08, (1 - u) / 0.08), st = now() * 5;
    ctx.fillStyle = '#e6edf5'; ctx.fillRect(26, fy, 672, 20); plane(ctx, mx, 220, fy);
    kid(ctx, mx - d, fy, 1, a, st); kid(ctx, mx + d, fy, -1, 0.35 * a, st); ctx.save(); ctx.globalAlpha = a; arrow(ctx, mx - d - 10, fy + 12, mx - d + 40, fy + 12, ORG, 3); arrow(ctx, mx + d + 10, fy + 12, mx + d - 40, fy + 12, 'rgba(217,96,15,.5)', 3); ctx.restore();
    dial(ctx, 595, 340, 92, v, 3, 0.5, 'm/s'); given(ctx, ['0.5 m/s']); };
  // R4: two plane mirrors at 60° seen from above, a coin between them glinting; the student's count as a row of coin icons
  const coin = (ctx, x, y, r, glint = 0) => { circ(ctx, x, y, r, '#e2b13c', '#a07a10', 2); circ(ctx, x, y, r * 0.65, null, 'rgba(160,122,16,.6)', 1.5);
    if (glint) { ctx.save(); ctx.globalAlpha = 0.8 * glint; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; const k = r * 0.9; line(ctx, x - k, y, x + k, y, '#fff', 2); line(ctx, x, y - k, x, y + k, '#fff', 2); ctx.restore(); } };
  const r4 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const vx = 230, vy = 470, L = 250, a1 = -Math.PI / 2 - Math.PI / 6, a2 = -Math.PI / 2 + Math.PI / 6;
    [a1, a2].forEach(a => { ctx.save(); ctx.translate(vx, vy); ctx.rotate(a); ctx.fillStyle = GLASS; ctx.fillRect(0, -5, L, 10); ctx.fillStyle = SILVER; ctx.fillRect(0, a === a1 ? -10 : 5, L, 5); ctx.restore(); });
    ctx.strokeStyle = ORG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(vx, vy, 52, a1, a2); ctx.stroke(); U.text(ctx, '60°', vx, vy - 62, { size:16, color:ORG, align:'center' });
    const cx = vx, cy = vy - 150; coin(ctx, cx, cy, 18, 0.5 + 0.5 * Math.sin(now() * 2));
    const m1 = [vx + 170 * Math.cos(a1), vy + 170 * Math.sin(a1)]; ray(ctx, [[cx, cy], m1, [vx - 40, vy - 30]], 3, 2);
    const n = Math.round(cl(v, 0, 12)); for (let i = 0; i < 12; i++) { const x = 470 + (i % 4) * 50, y = 270 + Math.floor(i / 4) * 64; if (i < n) coin(ctx, x, y, 17); else circ(ctx, x, y, 17, '#fff', '#d9cfa8', 2); }
    given(ctx, ['60°', '360° ÷ 60° − 1']); };
  // R5: a shiny spoon tilting gently, an eye looking at the back of its bowl
  const r5 = ctx => { panel(ctx, 24, 120, 476, 370); const a = 0.1 * Math.sin(now() * 0.9), cx = 300, cy = 290;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.strokeStyle = '#c9d3df'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(26, 84); ctx.quadraticCurveTo(60, 140, 120, 170); ctx.stroke(); ctx.lineCap = 'butt';
    const g = ctx.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8fa2b8'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(30, -90); ctx.quadraticCurveTo(-70, 0, 30, 90); ctx.quadraticCurveTo(-30, 0, 30, -90); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6f7f95'; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.6; const k = fr(now() / 3.2), yy = -70 + 140 * k; circ(ctx, -20 + 0.004 * yy * yy, yy, 5, '#fff'); ctx.restore(); ctx.restore();
    const ex = 100, ey = 290; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, 26, 15, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); circ(ctx, ex + 8, ey, 8, '#5a3b22'); circ(ctx, ex + 9, ey, 3.5, '#111');
    ctx.save(); ctx.setLineDash([5, 7]); ctx.lineDashOffset = -now() * 14; line(ctx, ex + 30, ey, cx - 24, cy, 'rgba(58,47,176,.5)', 2); ctx.restore(); };
  // R6: a far tree, a concave mirror on the right, a card between; light from the tree reflects and meets on the card as a bright patch
  const r6 = ctx => { panel(ctx, 24, 120, 476, 370); const mxv = 470, my = 300, Rm = 300, card = 330;
    ctx.fillStyle = '#6b4a2b'; ctx.fillRect(62, 300, 8, 40); circ(ctx, 66, 290, 22, '#5aa055'); circ(ctx, 56, 304, 14, '#5aa055'); circ(ctx, 78, 302, 15, '#5aa055');
    ctx.strokeStyle = SILVER; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(mxv - Rm, my, Rm, -0.3, 0.3); ctx.stroke(); ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(mxv - Rm - 5, my, Rm, -0.3, 0.3); ctx.stroke();
    [-70, -35, 35, 70].forEach((dy, i) => { const hx = mxv - Rm + Math.sqrt(Rm * Rm - dy * dy) - 5; ray(ctx, [[90, my - 20 + dy * 0.15], [hx, my + dy], [card + 4, my - 8 + i * 5]], 3.2, 2); });
    ctx.fillStyle = '#fff'; ctx.fillRect(card - 4, my - 60, 10, 120); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; ctx.strokeRect(card - 4, my - 60, 10, 120);
    const gl = ctx.createRadialGradient(card, my, 2, card, my, 22); gl.addColorStop(0, 'rgba(255,214,90,.95)'); gl.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(card, my, 22 + 2 * Math.sin(now() * 1.5), 0, TAU); ctx.fill(); };
  // R7: a concave mirror cut from a hollow ball (dashed); its centre C; parallel rays travel in, bounce and run to the student's F
  const r7 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const S = 7, mxv = 100, cy = 346, C = mxv + 40 * S, fx = mxv + cl(v, 0, 50) * S;
    ctx.save(); U.rr(ctx, 24, 196, 676, 300, 16); ctx.clip(); ctx.setLineDash([6, 8]); ctx.strokeStyle = 'rgba(111,143,174,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(C, cy, 40 * S, 0, TAU); ctx.stroke(); ctx.restore();
    line(ctx, 40, cy, 690, cy, 'rgba(93,100,117,.5)', 1.5); ctx.strokeStyle = SILVER; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(C, cy, 40 * S, Math.PI - 0.42, Math.PI + 0.42); ctx.stroke();
    circ(ctx, C, cy, 6, INK); U.text(ctx, 'C', C, cy - 14, { size:18, color:INK, align:'center' });
    [-90, -45, 45, 90].forEach(dy => { const hx = C - Math.sqrt(1600 * S * S - dy * dy); ray(ctx, [[680, cy + dy], [hx, cy + dy], [fx, cy]], 3, 2); });
    circ(ctx, fx, cy, 8, VIO, '#fff', 2); U.text(ctx, 'F', fx, cy + 30, { size:18, color:VIO, align:'center' });
    arrow(ctx, mxv, 478, C, 478, INK, 2); arrow(ctx, C, 478, mxv, 478, INK, 2); U.text(ctx, '40 cm', (mxv + C) / 2, 470, { size:15, color:INK, align:'center' }); given(ctx, ['R = 40 cm', 'f = R ÷ 2']); };
  // R8: the three jobs in a row: a torch, a shaving mirror on a stand, a car's side mirror; each surface has a slow shine
  const r8 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now();
    // 1 torch
    ctx.fillStyle = '#3b3f4c'; U.rr(ctx, 50, 290, 80, 34, 8); ctx.fill(); ctx.fillStyle = '#5d6475'; ctx.beginPath(); ctx.moveTo(130, 286); ctx.lineTo(160, 270); ctx.lineTo(160, 344); ctx.lineTo(130, 328); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.5 + 0.2 * Math.sin(t * 2); circ(ctx, 152, 307, 9, '#ffe27a'); ctx.restore(); U.text(ctx, '1', 100, 390, { size:24, color:VIO, align:'center' });
    // 2 shaving mirror on a stand
    const sw = 0.08 * Math.sin(t * 1.1); line(ctx, 250, 340, 250, 380, '#7f8a9e', 5); ctx.fillStyle = '#7f8a9e'; ctx.fillRect(222, 378, 56, 8);
    ctx.save(); ctx.translate(250, 290); ctx.rotate(sw); circ(ctx, 0, 0, 48, '#dfeaf5', '#7f8a9e', 5); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.clip(); shine(ctx, -44, -44, 88, 88); ctx.restore(); ctx.restore();
    U.text(ctx, '2', 250, 420, { size:24, color:VIO, align:'center' });
    // 3 car side mirror
    ctx.fillStyle = '#c0392b'; U.rr(ctx, 350, 270, 110, 76, 22); ctx.fill(); ctx.fillStyle = '#dfeaf5'; U.rr(ctx, 360, 280, 90, 56, 16); ctx.fill(); ctx.save(); U.rr(ctx, 360, 280, 90, 56, 16); ctx.clip(); shine(ctx, 360, 280, 90, 56); ctx.restore();
    ctx.fillStyle = '#c0392b'; ctx.fillRect(390, 346, 18, 30); U.text(ctx, '3', 405, 420, { size:24, color:VIO, align:'center' }); };

  /* ================= H203 · Curved Mirrors ================= */
  G('ms-phys')('H203', 'p7mirror', '🥄', 'Curved Mirrors', 'Plane, Concave and Convex Mirrors: Images, Focus and Uses',
    'A mirror reflects light, and we see an image in it. A plane mirror gives an upright image of the same size, as far behind the mirror as the object is in front. In the image, left and right are swapped; this is called lateral inversion. Curved mirrors are pieces of a hollow shiny ball. If the shiny side curves inward like a cave, the mirror is <b>concave</b>; if it bulges outward, it is <b>convex</b>. An image that can be caught on a screen is <b>real</b>; one that cannot is <b>virtual</b>. A concave mirror brings light from far away to a point called the <b>focus</b>, halfway between the mirror and the centre of the ball. A convex mirror always gives a small, upright, virtual image and shows a wide view.',
    'plane mirror: image distance = object distance      two mirrors at an angle: images = 360° ÷ angle − 1      focal length = radius of the ball ÷ 2',
    'In a plane mirror the image is as far behind the mirror as you are in front. For a curved mirror, the focus is halfway between the mirror and the centre of the ball.',
    'Look at your face in both sides of a shiny steel spoon, first close up and then at arm\'s length. Notice when the image is upright and when it turns upside down.',
    [ pic('You and your image', 'Priya stands <b>1.5 m</b> in front of a plane mirror. Her image is as far behind the mirror as she is in front of it. How far is Priya from her image?', 3, [0, 6, 0.5, 'Priya to her image (m)'],
        'The image is 1.5 m behind the mirror, so the distance is 1.5 + 1.5 = 3 m.', r1),
      chp('Mirror writing', 'On the front of many ambulances the word AMBULANCE is written back to front. Why?',
        ['So drivers ahead read it in their mirrors', 'So it can be read from much farther away', 'So it looks the same from front and back', 'Because mirrors make letters look bigger'], 1,
        'A mirror swaps left and right (lateral inversion). The reversed word flips back in the mirror of the car ahead, so the driver reads it correctly and makes way.', r2),
      pic('Walking to the mirror', 'Priya walks straight towards a plane mirror at <b>0.5 m/s</b>. Her image stays as far behind the mirror as she is in front. How fast do Priya and her image get closer to each other?', 1, [0, 3, 0.25, 'closing speed (m/s)'],
        'Each second Priya comes 0.5 m closer to the mirror and her image also comes 0.5 m closer, so the gap shrinks by 0.5 + 0.5 = 1 m every second: 1 m/s.', r3),
      pic('Kaleidoscope', 'Two plane mirrors stand at <b>60°</b> to each other, with a coin between them. The number of images is <b>360° ÷ angle − 1</b>. How many images of the coin do you see?', 5, [0, 12, 1, 'images of the coin'],
        '360° ÷ 60° = 6, and 6 − 1 = 5 images. A kaleidoscope uses mirrors like this to make its patterns.', r4),
      chp('Back of a spoon', 'You look at the back of a shiny steel spoon, which bulges out towards you. Your face looks small and upright, even from far away. What kind of mirror is the back of the spoon?',
        ['A convex mirror', 'A concave mirror', 'A plane mirror', 'A lens, not a mirror'], 1,
        'A shiny surface that bulges outward is a convex mirror. It always gives a small, upright image, near or far.', r5),
      chp('Picture on a card', 'A concave mirror faces a tree far away. A white card held in front of the mirror shows a sharp, bright image of the tree. What kind of image is it?',
        ['Real and upside down', 'Virtual and upright', 'Virtual and upside down', 'Real and upright'], 1,
        'An image that forms on a screen or card is real. The concave mirror\'s real image of a far object is upside down (inverted).', r6),
      pic('Where is the focus?', 'A concave mirror is cut from a hollow shiny ball of radius <b>40 cm</b>. Its focus F is halfway between the mirror and the ball\'s centre C. How far is F from the mirror?', 20, [0, 50, 1, 'mirror to focus F (cm)'],
        'Focal length = radius ÷ 2 = 40 ÷ 2 = 20 cm. Light from far away meets at F, 20 cm in front of the mirror.', r7),
      chp('Right mirror for the job', 'Which list gives the right mirror for each job, in this order: <b>1</b> a torch reflector, <b>2</b> a shaving mirror, <b>3</b> a car\'s side mirror?',
        ['Concave, concave, convex', 'Convex, concave, plane', 'Concave, convex, convex', 'Plane, concave, convex'], 1,
        'A torch has its bulb at the focus of a concave mirror, so it sends out a strong beam. A concave mirror held close gives an enlarged face for shaving. A convex side mirror gives drivers a wide view.', r8) ]);
})();
