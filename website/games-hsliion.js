/* ================= HIGH SCHOOL · Real world · The Li-ion charger (syllabus topic H113) =================
   A single-cell charger module (generic: USB socket, charger chip, programming resistor, red and green LEDs, B+ / B− pads)
   wired to one protected lithium-ion cell. The charger pushes a constant current (CC), then holds a constant voltage (CV)
   of 4.2 V while the current falls, and ends the charge when the current is small.
   Eight rounds: C-rate → charge current, programming resistor R = 1200 ÷ I, best estimate of the charge time, energy stored
   E = V × Q, heat in the module (P_in − P_cell), when the green LED comes on, why the voltage stops at 4.2 V, and what the
   protection circuit guards against. A fixed 12-second demo cycle drives the motion; it never depends on the student's value.
   Rounds that show the CC/CV graph keep both LEDs unlit, so no picture acts out when the green LED comes on.
   Safety: only protected cells; never charge a damaged or swollen cell; no instructions for building lithium batteries.
   Placed in Real World → Chips & Electronics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Electronics · The Li-ion Charger';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', PCB = '#2b5ea6', PAD = '#d8b25a', REDW = '#d0463c', BLKW = '#30343f', CUR = '#ffc93c', CELL = '#6a5bb8';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  // dots moving along a polyline: k dots at `sp` pixels per second (the phase is carried in `ph` so a speed change never jumps)
  const dots = (ctx, pts, ph, col, k = 7, R = 3.4) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    for (let j = 0; j < k; j++) { let s = ((ph + j * L / k) % L + L) % L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
      const f = seg[i] ? s / seg[i] : 0; dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, col, R); } };
  // a part label with a thin leader line; long labels wrap onto a second line inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 120) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  // a phase that grows at speed sp; kept per key so a speed change (a gliding slider) never makes the dots jump
  const phase = (() => { const st = {}; return (k, sp) => { const t = now(), s = st[k] || (st[k] = { t, p:t * sp }), dt = t - s.t; if (dt < 0 || dt > 1) s.p = t * sp; else s.p += dt * sp; s.t = t; return s.p; }; })();
  const data = (ctx, list, x = 716, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));

  /* ---- the fixed demo cycle (12 s), starting mid-charge at t = 0 ----
     u 0…7 constant current, 7…9.8 constant voltage (current falling), 9.8…12 finished (green LED). */
  const PER = 12, UCV = 7, UFULL = 9.8;
  const cycle = t => { const u = ((t + 3) % PER + PER) % PER, full = u >= UFULL;
    const q = u < UCV ? 0.08 + 0.7 * u / UCV : full ? 1 : 0.78 + 0.22 * (u - UCV) / (UFULL - UCV);
    return { u, full, q }; };
  const Vof = u => u < UCV ? 3.3 + 0.9 * (0.35 * (1 - Math.exp(-1.5 * u)) + 0.65 * Math.pow(u / UCV, 1.6)) : 4.2;
  const Iof = u => u < UCV ? 1 : Math.exp(-(u - UCV) / 1.3);

  /* ---- the module and the cell ----
     o.led: 'cycle' (red while charging, green when full), or 'dim' (both unlit: used where the picture must not show when they change)
     o.sp: current-dot speed factor (1 = normal); the dots stop only when the demo cycle shows a finished charge.
     o.prot: draw the protection board at the cell's − end. o.heat 0…1: warm glow and rising heat over the module. */
  const scene = (ctx, o = {}) => { const t = now(), S = cycle(t), led = o.led || 'cycle', sp = (o.sp == null ? 1 : o.sp) * (led === 'cycle' && S.full ? 0 : 1);
    // USB cable and plug
    poly(ctx, [[8, 215], [52, 215]], '#3a3f4e', 9); ctx.fillStyle = '#8d94a6'; U.rr(ctx, 50, 204, 40, 22, 4); ctx.fill(); ctx.fillStyle = '#c9cfdc'; ctx.fillRect(86, 208, 10, 14);
    // heat glow behind the board
    const hc = clamp(o.heat || 0, 0, 1);
    if (hc > 0.01) { const g = ctx.createRadialGradient(175, 215, 10, 175, 215, 90 + 40 * hc); g.addColorStop(0, 'rgba(255,120,40,' + (0.15 + 0.45 * hc).toFixed(2) + ')'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(60, 110, 240, 210); }
    // the board
    ctx.fillStyle = PCB; U.rr(ctx, 92, 160, 190, 110, 8); ctx.fill(); ctx.strokeStyle = '#1b3f73'; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 3; [[[112, 215], [150, 215]], [[200, 205], [258, 205], [268, 200]], [[200, 228], [258, 236], [268, 240]], [[175, 236], [175, 248]], [[200, 200], [222, 186]]].forEach(p => { ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); });
    ctx.fillStyle = '#b9c0ce'; U.rr(ctx, 92, 202, 22, 26, 3); ctx.fill(); ctx.fillStyle = '#6f7686'; ctx.fillRect(97, 211, 12, 8);
    // charger chip (no markings) with 4 pins a side, and the programming resistor below it
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#c9cfdc'; ctx.fillRect(144, 199 + k * 10, 7, 4); ctx.fillRect(199, 199 + k * 10, 7, 4); }
    ctx.fillStyle = '#1e2029'; U.rr(ctx, 150, 194, 50, 42, 3); ctx.fill(); circ(ctx, 157, 201, 2.5, '#454a58');
    ctx.fillStyle = '#e9e1cf'; ctx.fillRect(164, 248, 22, 10); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(160, 248, 5, 10); ctx.fillRect(185, 248, 5, 10);
    // the two LEDs
    [[228, RED, led === 'cycle' && !S.full], [252, GRN, led === 'cycle' && S.full]].forEach(([x, c, lit]) => {
      if (lit) { const g = ctx.createRadialGradient(x, 182, 2, x, 182, 18); g.addColorStop(0, c); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; circ(ctx, x, 182, 18, g); }
      ctx.fillStyle = lit ? c : c === RED ? '#8c5a5a' : '#5d8064'; ctx.globalAlpha = lit ? 1 : 0.75; U.rr(ctx, x - 6, 177, 12, 10, 2); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = '#e6e9f0'; ctx.lineWidth = 1; ctx.stroke(); });
    // B+ and B− pads
    circ(ctx, 270, 200, 7, PAD, '#9c7d2e', 2); circ(ctx, 270, 240, 7, PAD, '#9c7d2e', 2);
    txt(ctx, '+', 254, 205, '#fff', 15, 'center'); txt(ctx, '−', 254, 245, '#fff', 15, 'center');
    // wires to the cell
    const red = [[270, 200], [298, 168], [500, 168], [500, 220], [488, 220]], blk = [[322, 220], [302, 220], [302, 240], [270, 240]];
    poly(ctx, red, REDW, 5); poly(ctx, blk, BLKW, 5);
    // the cell: wrapper, + nub, state-of-charge window
    ctx.fillStyle = CELL; U.rr(ctx, 322, 194, 158, 52, 10); ctx.fill(); ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 478, 211, 10, 18, 3); ctx.fill(); ctx.fillStyle = '#b9c0ce'; ctx.fillRect(322, 200, 5, 40);
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, 340, 228, 120, 10, 4); ctx.fill(); ctx.fillStyle = '#69c27a'; U.rr(ctx, 341, 229, 118 * S.q, 8, 4); ctx.fill();
    txt(ctx, 'Li-ion', 400, 220, '#fff', 15, 'center'); txt(ctx, '+', 470, 209, '#fff', 14, 'center');
    if (o.prot) { ctx.fillStyle = '#2e7d52'; U.rr(ctx, 328, 197, 16, 46, 3); ctx.fill(); ctx.fillStyle = '#1e2029'; ctx.fillRect(331, 206, 10, 8); ctx.fillRect(331, 222, 10, 8); }
    // conventional current: into + and out of −, back to the board; and the USB supply into the board
    const ph = phase('scene', 46 * sp); dots(ctx, red, ph, CUR, 8); dots(ctx, blk, ph, CUR, 3); dots(ctx, [[8, 215], [50, 215]], ph, CUR, 2, 3);
    // heat rising off the board
    if (hc > 0.01) for (let k = 0; k < 5; k++) { const f = ((t * 0.5 + k / 5) % 1), x = 120 + k * 30, y = 156 - f * 36;
      ctx.strokeStyle = 'rgba(230,110,40,' + (hc * (1 - f) * 0.9).toFixed(2) + ')'; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let j = 0; j <= 8; j++) { const yy = y - j * 3, xx = x + 4 * Math.sin(j * 0.9 + t * 2 + k); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    tag(ctx, 'USB 5 V', 30, 215, 12, 262, 'r', 70); tag(ctx, 'charger module', 140, 270, 104, 300, 'r', 150); tag(ctx, 'Li-ion cell', 420, 246, 380, 290, 'r', 110);
    tag(ctx, 'charging', 228, 176, 314, 128, 'r', 180); tag(ctx, 'full', 252, 176, 314, 152, 'r', 180);
    return S; };

  /* ---- the CC/CV graph: the whole curve faint at time 0, the part up to a moving cursor drawn bold.
     The cursor runs from the start into the CV stage and loops; nothing on the graph marks the end of the charge. ---- */
  const graph = (ctx, gx0 = 66, gx1 = 470, gt = 340, gb = 482) => { const t = now(), uc = (t * 0.8 + 3) % 9.4, X = u => gx0 + (gx1 - gx0) * u / 11;
    const YV = V => gb - (gb - gt) * (V - 3.0) / 1.4, YI = I => gb - (gb - gt) * 0.58 * I;
    ctx.fillStyle = 'rgba(255,255,255,.7)'; U.rr(ctx, gx0 - 30, gt - 30, gx1 - gx0 + 56, gb - gt + 52, 12); ctx.fill();
    line(ctx, gx0, gb, gx1 + 8, gb, SOFT, 2); line(ctx, gx0, gb, gx0, gt - 8, SOFT, 2); arrow(ctx, gx1, gb, gx1 + 14, gb, SOFT, 2);
    ctx.setLineDash([5, 5]); line(ctx, X(UCV), gt - 10, X(UCV), gb, '#b3b8c8', 1.5); line(ctx, gx0, YV(4.2), gx1, YV(4.2), 'rgba(66,120,220,.45)', 1.5); ctx.setLineDash([]);
    txt(ctx, 'CC', X(UCV / 2), gt - 12, SOFT, 15, 'center'); txt(ctx, 'CV', X((UCV + 11) / 2), gt - 12, SOFT, 15, 'center');
    txt(ctx, '4.2 V', gx1, YV(4.2) - 7, BLU, 14, 'right'); txt(ctx, 'V', gx0 - 8, gt + 4, BLU, 16, 'right'); txt(ctx, 'I', gx0 - 8, YI(1) + 14, ORG, 16, 'right');
    txt(ctx, T('time'), gx1 + 14, gb + 18, SOFT, 14, 'right');
    const curve = (F, Y, col, u1, lw, a) => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); for (let u = 0, i = 0; u <= u1 + 1e-9; u += 0.1, i++) { const p = [X(u), Y(F(u))]; i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); ctx.restore(); };
    curve(Vof, YV, BLU, 11, 2, 0.3); curve(Iof, YI, ORG, 11, 2, 0.3); curve(Vof, YV, BLU, uc, 3.5, 1); curve(Iof, YI, ORG, uc, 3.5, 1);
    line(ctx, X(uc), gt - 4, X(uc), gb, 'rgba(93,100,117,.35)', 1.5); dot(ctx, X(uc), YV(Vof(uc)), BLU, 5); dot(ctx, X(uc), YI(Iof(uc)), ORG, 5); };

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
  // R1: an ammeter in the lead follows the slider; the current dots run faster for a bigger current
  const r1 = (ctx, v) => { const I = clamp(v, 0, 2000); scene(ctx, { sp:0.15 + I / 700 });
    const x = 610, y = 340, R = 62; circ(ctx, x, y, R, '#fff', DARK, 3); ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y + 14, 46, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    for (let k = 0; k <= 8; k++) { const a = Math.PI * 1.15 + k / 8 * Math.PI * 0.7; line(ctx, x + 40 * Math.cos(a), y + 14 + 40 * Math.sin(a), x + 48 * Math.cos(a), y + 14 + 48 * Math.sin(a), SOFT, 2); }
    const a = Math.PI * 1.15 + I / 2000 * Math.PI * 0.7; line(ctx, x, y + 14, x + 44 * Math.cos(a), y + 14 + 44 * Math.sin(a), RED, 3); dot(ctx, x, y + 14, DARK, 5); txt(ctx, 'mA', x, y + 44, SOFT, 16, 'center');
    data(ctx, ['Q = 1000 mAh', '0.5 C']);
    // three cells being charged at three C-rates: the same capacity filled in different times (a fixed loop, not the slider)
    const t = now(); [0.5, 1, 2].forEach((c, i) => { const yy = 400 + i * 30, f = ((t + 2) * 0.12 * c) % 1; ctx.fillStyle = '#fff'; U.rr(ctx, 60, yy, 200, 18, 6); ctx.fill(); ctx.strokeStyle = CELL; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = 'rgba(105,194,122,.85)'; U.rr(ctx, 61, yy + 1, 198 * f, 16, 6); ctx.fill(); txt(ctx, c + ' C', 270, yy + 15, SOFT, 15); }); };
  // R2: a magnifier on the programming resistor; its current dots slow as the resistance rises (I = 1200 ÷ R)
  const r2 = (ctx, v) => { const I = v > 0.05 ? Math.min(2.4, 1.2 / v) : 2.4; scene(ctx, { sp:0.12 + I * 0.6 });
    tag(ctx, 'programming resistor', 175, 258, 204, 334, 'r', 170);
    const x = 600, y = 360, R = 86; line(ctx, 188, 256, x - R * 0.95, y - R * 0.3, '#b3b8c8', 1.5); circ(ctx, x, y, R, '#f7f8fc', DARK, 4);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R - 3, 0, TAU); ctx.clip(); ctx.fillStyle = PCB; ctx.fillRect(x - R, y - R, 2 * R, 2 * R);
    ctx.fillStyle = '#1e2029'; ctx.fillRect(x - 60, y - R, 120, 40); for (let k = 0; k < 3; k++) { ctx.fillStyle = '#c9cfdc'; ctx.fillRect(x - 46 + k * 36, y - R + 40, 10, 14); }
    const path = [[x - 10, y - R + 54], [x - 10, y - 20], [x - 10, y + 40], [x - 10, y + R]];
    poly(ctx, path, '#c9a24a', 6); ctx.fillStyle = '#e9e1cf'; ctx.fillRect(x - 26, y - 22, 32, 62); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x - 26, y - 30, 32, 10); ctx.fillRect(x - 26, y + 38, 32, 10);
    const th = 3 + 9 * clamp(v / 10, 0, 1); ctx.strokeStyle = '#7a6b4f'; ctx.lineWidth = th; ctx.beginPath(); ctx.moveTo(x - 10, y - 14); ctx.lineTo(x - 10, y + 32); ctx.stroke();
    dots(ctx, path, phase('zoom', 40 * (0.12 + I * 0.6)), CUR, 5, 3.5); ctx.restore();
    data(ctx, ['R = 1200 ÷ I', 'I = 1 A']); };
  // R3: the cell fills on the demo cycle; a clock hand sweeps steadily (no numbers on its face)
  const r3 = ctx => { const S = scene(ctx), t = now(), x = 150, y = 418, R = 66; circ(ctx, x, y, R, '#fff', DARK, 3);
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line(ctx, x + (R - (k % 3 ? 7 : 13)) * Math.cos(a), y + (R - (k % 3 ? 7 : 13)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    const a = -Math.PI / 2 + t / 8 * TAU; line(ctx, x, y, x + (R - 16) * Math.cos(a), y + (R - 16) * Math.sin(a), VIO, 4); line(ctx, x, y, x + 32 * Math.cos(a / 12 - Math.PI * 11 / 24), y + 32 * Math.sin(a / 12 - Math.PI * 11 / 24), DARK, 5); dot(ctx, x, y, DARK, 5);
    ctx.fillStyle = '#fff'; U.rr(ctx, 270, 390, 210, 56, 14); ctx.fill(); ctx.strokeStyle = CELL; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 480, 406, 10, 24, 3); ctx.fill();
    ctx.fillStyle = 'rgba(105,194,122,.85)'; U.rr(ctx, 276, 396, 198 * S.q, 44, 10); ctx.fill(); };
  // R4: an energy gauge follows the slider; the cell fills on the demo cycle
  const r4 = (ctx, v) => { scene(ctx); const x = 590, yt = 226, yb = 470, f = clamp(v / 10, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 22, yt, 44, yb - yt, 12); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = 'rgba(123,92,255,.55)'; U.rr(ctx, x - 17, yb - 5 - (yb - yt - 10) * f, 34, (yb - yt - 10) * f, 8); ctx.fill();
    [0, 5, 10].forEach(k => { const yy = yb - 5 - (yb - yt - 10) * k / 10; line(ctx, x + 22, yy, x + 32, yy, DARK, 2); txt(ctx, String(k), x + 38, yy + 5, SOFT, 15); });
    txt(ctx, 'Wh', x, yb + 24, SOFT, 16, 'center');
    // a small lamp the stored energy could light, glowing gently on a fixed loop
    const t = now(), gl = 0.35 + 0.25 * Math.sin(t * 1.6); const g = ctx.createRadialGradient(150, 420, 4, 150, 420, 60); g.addColorStop(0, 'rgba(255,214,90,' + gl.toFixed(2) + ')'); g.addColorStop(1, 'rgba(255,214,90,0)');
    ctx.fillStyle = g; ctx.fillRect(80, 350, 140, 140); circ(ctx, 150, 410, 26, 'rgba(255,240,190,.9)', DARK, 3); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(138, 436, 24, 22);
    poly(ctx, [[143, 420], [148, 404], [152, 418], [157, 404]], '#d99a2b', 2);
    data(ctx, ['V = 3.7 V', 'Q = 1000 mAh']); };
  // R5: the module glows and heat rises more strongly as the slider's heat goes up; the CC/CV graph is traced (LEDs unlit)
  const r5 = (ctx, v) => { scene(ctx, { led:'dim', heat:clamp(v / 4, 0, 1) }); graph(ctx);
    data(ctx, ['V_in = 5 V', 'I = 1 A', 'V_cell = 4.2 V']); };
  // R6: the CC/CV graph is traced; both LEDs stay unlit so the picture never shows when they change
  const r6 = ctx => { scene(ctx, { led:'dim' }); graph(ctx); };
  // R7: the same graph; the 4.2 V line is the ceiling the voltage never crosses
  const r7 = ctx => { scene(ctx, { led:'dim' }); graph(ctx); };
  // R8: a protected cell: the small board under the wrapper at the − end, shown enlarged below
  const r8 = ctx => { scene(ctx, { prot:true }); const t = now();
    tag(ctx, 'protection circuit', 336, 243, 200, 340, 'l', 150);
    ctx.fillStyle = CELL; U.rr(ctx, 180, 380, 300, 76, 14); ctx.fill(); ctx.fillStyle = '#c9cfdc'; U.rr(ctx, 478, 404, 12, 28, 3); ctx.fill();
    ctx.fillStyle = '#2e7d52'; U.rr(ctx, 120, 372, 58, 92, 6); ctx.fill(); ctx.strokeStyle = '#1d5236'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#1e2029'; ctx.fillRect(132, 386, 34, 18); ctx.fillRect(132, 420, 34, 18); ctx.fillStyle = '#c9cfdc'; ctx.fillRect(90, 410, 30, 12);
    poly(ctx, [[60, 416], [90, 416]], BLKW, 5); const p = [[178, 418], [120, 418], [60, 418]]; dots(ctx, p, t * 30, CUR, 4, 3.2);
    // a shield outline over the little board
    const sx = 149, sy = 470; ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 16, sy + 6); ctx.lineTo(sx + 14, sy + 20); ctx.quadraticCurveTo(sx + 10, sy + 30, sx, sy + 34); ctx.quadraticCurveTo(sx - 10, sy + 30, sx - 14, sy + 20); ctx.lineTo(sx - 16, sy + 6); ctx.closePath(); ctx.stroke();
    txt(ctx, 'Li-ion', 330, 425, '#fff', 18, 'center'); txt(ctx, '+', 466, 400, '#fff', 16, 'center'); };

  /* ================= H113 · The Li-ion charger ================= */
  G('w-chip')('H113', 'hsliion', '🔋', 'Li-ion Charger', 'Constant Current, then Constant Voltage: t ≈ Q ÷ I, E = V × Q, P = V × I',
    'A single-cell charger module turns the <b>5 V</b> from a USB port into a safe charge for one lithium-ion cell. First it pushes a <b>constant current</b> (CC), set by one <b>programming resistor</b>: R = 1200 ÷ I. When the cell reaches <b>4.2 V</b> it changes to <b>constant voltage</b> (CV): it holds 4.2 V while the current slowly falls. When the current has dropped to about a tenth of the set value, the charge ends: the <b>red LED</b> (charging) goes out and the <b>green LED</b> (full) comes on. The current is often given as a <b>C-rate</b>: 1 C for a 1000 mAh cell is 1000 mA. Charge time ≈ capacity ÷ current, plus a slower CV finish; the energy stored is <b>E = V × Q</b>; and the power the module wastes as heat is the power in minus the power into the cell. Use only <b>protected cells</b>, and never charge a damaged or swollen cell.',
    'I = C-rate × capacity      R = 1200 ÷ I      t ≈ Q ÷ I (+ CV finish)      E = V × Q      P = V × I      heat = P_in − P_cell',
    'Change mAh into Ah (÷ 1000) before multiplying by volts. In R = 1200 ÷ I put I in amperes, and R comes out in ohms (1000 Ω = 1 kΩ). The heat is the power going in minus the power going into the cell.',
    'Read the label on a power bank or a phone battery: find the capacity in mAh, the voltage and the energy in Wh, and check that Wh ≈ V × mAh ÷ 1000. Never open, pierce or charge a battery that is swollen or damaged.',
    [ pic('Pick the current', 'A Li-ion cell has a capacity of <b>1000 mAh</b>. It is to be charged gently at <b>0.5 C</b>, where 1 C is the current that would fill it in one hour. Set the charge current in mA.', 500, [0, 2000, 50, 'charge current (mA)'],
        '1 C for a 1000 mAh cell is 1000 mA, so 0.5 C = 0.5 × 1000 = 500 mA (0.5 A). A higher C-rate charges faster but heats and wears the cell more.', r1),
      pic('Programming resistor', 'The module sets its charge current with one resistor: <b>R = 1200 ÷ I</b>, with I in amperes and R in ohms. Which resistor sets a charge current of <b>1 A</b>? Set it in kΩ.', 1.2, [0, 10, 0.1, 'resistor (kΩ)'],
        'R = 1200 ÷ 1 = 1200 Ω = 1.2 kΩ. A bigger resistor gives a smaller current: 2.4 kΩ would give 1200 ÷ 2400 = 0.5 A.', r2),
      chp('How long to charge?', 'A nearly empty <b>1000 mAh</b> cell is charged at <b>500 mA</b>. Which is the best estimate of the time until it is full?', ['About 0.5 hours: the current is 0.5 A', 'About 2000 hours: 1000 ÷ 0.5', 'Exactly 2 hours, all at full current', 'About 2.5 hours: 2 h plus a slow finish'], 4,
        'Capacity ÷ current = 1000 mAh ÷ 500 mA = 2 h at full current. The last part is the CV stage, where the current falls, so it adds roughly half an hour more: about 2.5 h. 1000 ÷ 0.5 = 2000 mixes mAh with A.', r3),
      pic('Energy stored', 'A Li-ion cell has a nominal (average) voltage of <b>3.7 V</b> and a capacity of <b>1000 mAh</b>. How much energy does it store when full, in watt-hours?', 3.7, [0, 10, 0.1, 'energy (Wh)'],
        '1000 mAh = 1 Ah, so E = V × Q = 3.7 V × 1 Ah = 3.7 Wh: enough to run a 3.7 W lamp for one hour.', r4),
      pic('Heat in the module', 'At the end of the CC stage the module takes <b>5 V</b> at <b>1 A</b> from USB and gives <b>1 A</b> to the cell, which is now at <b>4.2 V</b>. How much power turns into heat in the module?', 0.8, [0, 5, 0.1, 'heat (W)'],
        'P_in = 5 × 1 = 5 W and P_cell = 4.2 × 1 = 4.2 W, so the heat is 5 − 4.2 = 0.8 W. The module drops the extra voltage as heat, so it runs warmer when the cell voltage is lower.', r5),
      chp('Green LED', 'The cell has reached <b>4.2 V</b> and the module is now in the <b>CV</b> stage. When does the red LED go out and the green LED come on?', ['As soon as the cell reaches 4.2 V', 'When the current falls to about 1/10', 'As soon as the USB cable is plugged in', 'When the module becomes warm to touch'], 2,
        'Reaching 4.2 V only starts the CV stage: the cell is then about 70 to 80 % full. The module holds 4.2 V while the current falls, and when it drops to about 1/10 of the set current (100 mA for a 1 A setting) the charge ends and the LEDs change.', r6),
      chp('Why stop at 4.2 V?', 'USB gives <b>5 V</b>, yet the charger holds a Li-ion cell at <b>4.2 V</b> and never lets it go higher. Why?', ['USB cannot give more than 4.2 V', 'Above 4.2 V the cell gets damaged', 'The LEDs need exactly 4.2 V', 'An empty cell needs only 4.2 V'], 2,
        'A Li-ion cell is full at 4.2 V. Pushing it higher (over-charging) breaks down its materials, which can make it swell, overheat or even catch fire. USB gives 5 V, so the module must limit the voltage.', r7),
      chp('Protections', 'A <b>protected cell</b> has a small circuit board under its wrapper. What does that protection circuit guard against?', ['Over-charge, over-discharge, over-current and short circuits', 'Only dropping the cell or getting it wet', 'Damage: it makes swollen cells safe to charge', 'Only a USB port that gets too warm'], 1,
        'The protection circuit switches the cell off if its voltage goes too high (over-charge) or too low (over-discharge), or if too much current flows, as in a short circuit. It cannot repair a cell: a damaged or swollen cell must never be charged.', r8) ]);
})();
