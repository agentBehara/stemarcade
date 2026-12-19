/* ================= HIGH SCHOOL · Electricity · Electrical measurements (syllabus topic H95) =================
   Meter Lab: the basics of electrical and electronic measurements. Analog meters whose needles swing in and settle on the
   given readings, a CRO screen with a scrolling trace, an energy-meter disc turning at the given speed and a balanced bridge.
   Eight rounds: ammeter shunt, voltmeter multiplier, percentage error, limiting error, CRO frequency, PMMC vs moving iron,
   energy-meter power and a balanced Wheatstone bridge. Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Electrical Measurements · Meters, CRO and Bridges';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4a4f63', WIRE = '#5d6475', CU = '#e08a2e', FACE = '#fbf8ee';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col = WIRE, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  // charges (conventional current) moving along a wire path at `speed` px/s; spacing is fixed, so the picture is complete at t = 0
  const flow = (ctx, pts, speed, col = ORG, gap = 30, r = 3.5) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, d, pts[i - 1], pts[i]]); L += d; }
    for (let s = (now() * speed) % gap; s < L; s += gap) { const g = seg.find(q => s >= q[0] && s <= q[0] + q[1]) || seg[seg.length - 1], k = g[1] ? (s - g[0]) / g[1] : 0;
      dot(ctx, g[2][0] + (g[3][0] - g[2][0]) * k, g[2][1] + (g[3][1] - g[2][1]) * k, col, r); } };
  // a zigzag resistor from (ax, ay) to (bx, by): straight leads, zigzag in the middle
  const zig = (ctx, ax, ay, bx, by, col = DARK, n = 8, amp = 9, lead = 0.2) => { const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const p = [[ax, ay], [ax + dx * lead, ay + dy * lead]]; const z0 = L * lead, z1 = L * (1 - lead);
    for (let i = 1; i < n * 2; i++) { const s = z0 + (z1 - z0) * i / (n * 2), a = i % 2 ? amp : -amp; p.push([ax + ux * s + nx * a, ay + uy * s + ny * a]); }
    p.push([ax + dx * (1 - lead), ay + dy * (1 - lead)], [bx, by]); poly(ctx, p, col, 2.5); };
  const data = (ctx, list, x = 712, y = 230, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- analog meter: pivot (x, y), scale radius R; frac 0…1 along the scale; labels [[frac, text], ...] ---- */
  const A0 = -Math.PI * 5 / 6, A1 = -Math.PI / 6;
  const meter = (ctx, x, y, R, frac, o = {}) => { const n = o.ticks || 10, maj = o.major || 5;
    ctx.fillStyle = '#e9ecf3'; U.rr(ctx, x - R - 16, y - R - 20, 2 * R + 32, R + 52, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = FACE; U.rr(ctx, x - R - 6, y - R - 10, 2 * R + 12, R + 22, 10); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R, A0, A1); ctx.stroke();
    for (let k = 0; k <= n; k++) { const a = A0 + (A1 - A0) * k / n, l = k % maj ? 7 : 13; line(ctx, x + R * Math.cos(a), y + R * Math.sin(a), x + (R - l) * Math.cos(a), y + (R - l) * Math.sin(a), INK, k % maj ? 1.5 : 2.5); }
    (o.labels || []).forEach(([f, s]) => { const a = A0 + (A1 - A0) * f; txt(ctx, s, x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 5, SOFT, R > 90 ? 15 : 13, 'center'); });
    if (o.sym) txt(ctx, o.sym, x, y + 28, VIO, 16, 'center');
    if (o.band) { const a0 = A0 + (A1 - A0) * (frac - o.band), a1 = A0 + (A1 - A0) * (frac + o.band); ctx.fillStyle = 'rgba(232,87,63,.16)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill(); }
    const a = A0 + (A1 - A0) * clamp(frac, -0.02, 1.04); line(ctx, x, y, x + (R - 6) * Math.cos(a), y + (R - 6) * Math.sin(a), RED, 3); circ(ctx, x, y, 6, DARK);
    [[x - R + 4, y + 22], [x + R - 4, y + 22]].forEach(([tx, ty], i) => { circ(ctx, tx, ty, 6, i ? '#333' : RED, DARK, 1.5); }); };
  // the needle swings in from zero and settles on the reading, then rests; at t = 0 it is already at rest on the reading
  const settle = (target, off = 0) => { const p = (now() + off) % 7; if (p < 4) return target; if (p < 4.6) return target * (1 - ease((p - 4) / 0.6));
    const q = p - 4.6; return target * (1 - Math.exp(-2.2 * q) * Math.cos(4.5 * q)); };
  // a plain bar gauge for the slider value (no target marks)
  const gauge = (ctx, v, max, lo, hi, x = 716, y = 410, w = 190, col = VIO) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 20, 10); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke();
    const f = clamp(v / max, 0, 1); if (f > 0.01) { ctx.fillStyle = col; U.rr(ctx, x + 2, y + 2, (w - 4) * f, 16, 8); ctx.fill(); }
    txt(ctx, lo, x, y + 42, SOFT, 14); txt(ctx, hi, x + w, y + 42, SOFT, 14, 'right'); };
  const battery = (ctx, x, y, vert = true) => { if (vert) { line(ctx, x - 18, y - 6, x + 18, y - 6, INK, 3); line(ctx, x - 10, y + 6, x + 10, y + 6, INK, 6); txt(ctx, '+', x + 24, y - 8, RED, 16); }
    else { line(ctx, x - 6, y - 18, x - 6, y + 18, INK, 3); line(ctx, x + 6, y - 10, x + 6, y + 10, INK, 6); txt(ctx, '+', x - 14, y - 22, RED, 16, 'center'); } };

  // choice round: picture on the left, four boxes on the right; long option texts shrink or wrap onto two lines
  const optText = (ctx, s, x, y, col) => { const W = 340, f = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; return ctx.measureText(s).width; };
    ctx.save(); let sz = 20; while (sz > 15 && f(sz) > W) sz--; if (f(sz) <= W) { ctx.restore(); U.text(ctx, s, x, y + 45, { size:sz, color:col }); return; }
    const ws = s.split(' '); let best = null;
    for (sz = 18; sz >= 11 && !best; sz--) { for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' ');
        ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width;
        if (wa <= W && wb <= W && (!best || Math.max(wa, wb) < best.m)) best = { a, b, sz, m:Math.max(wa, wb) }; } }
    if (!best) { sz = 11; while (sz > 8 && f(sz) > W) sz--; ctx.restore(); U.text(ctx, s, x, y + 45, { size:sz, color:col }); return; }
    ctx.restore(); U.text(ctx, best.a, x, y + 33, { size:best.sz, color:col }); U.text(ctx, best.b, x, y + 33 + best.sz + 4, { size:best.sz, color:col }); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : INK }); optText(ctx, T(o), 572, y, on ? '#fff' : INK); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: a galvanometer with a shunt in parallel; the slider sets the shunt (a thicker strip has less resistance)
  const r1 = (ctx, v) => { const A = [150, 330], B = [570, 330];
    const top = [A, [150, 272], [289, 272]], top2 = [[421, 272], [570, 272], B], bot = [A, [150, 420], [250, 420]], bot2 = [[460, 420], [570, 420], B];
    [[[50, 330], A], [B, [650, 330]], top, top2, bot, bot2].forEach(p => poly(ctx, p));
    dot(ctx, A[0], A[1], DARK, 6); dot(ctx, B[0], B[1], DARK, 6);
    flow(ctx, top.concat(top2), 6, ORG, 60);   // drawn first so the meter case covers the dots inside it
    meter(ctx, 355, 250, 58, settle(1), { sym:'G' });
    const th = clamp(4 + 30 / (1 + 1.2 * Math.max(0, v)), 4, 34); ctx.fillStyle = '#b8894a'; U.rr(ctx, 250, 420 - th / 2, 210, th, Math.min(8, th / 2)); ctx.fill(); ctx.strokeStyle = '#7a5a2c'; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, 'R_sh', 355, 470, INK, 18, 'center'); txt(ctx, 'R_m', 220, 262, SOFT, 15, 'center');
    flow(ctx, [[50, 330], A], 70); flow(ctx, [B, [650, 330]], 70); flow(ctx, bot.concat(bot2), 70);
    txt(ctx, 'I', 70, 316, ORG, 20); txt(ctx, 'I', 625, 316, ORG, 20);
    data(ctx, ['I_m = 10 mA', 'R_m = 99 Ω', 'I = 1 A']); gauge(ctx, v, 5, '0', '5 Ω'); };
  // R2: battery, series multiplier and meter in one loop; the zigzag grows with the multiplier set
  const r2 = (ctx, v) => { const w = clamp(40 + 2.4 * Math.max(0, v), 40, 440), x0 = 150, yT = 220, yB = 462, xR = 640;
    const path = [[90, 330], [90, yT], [x0, yT], [x0 + w, yT], [xR, yT], [xR, yB], [416, yB], [294, yB], [90, yB], [90, 360]];
    poly(ctx, [[90, 324], [90, yT], [x0, yT]]); zig(ctx, x0, yT, x0 + w, yT, DARK, Math.round(6 + w / 30), 10, 0.04); poly(ctx, [[x0 + w, yT], [xR, yT], [xR, yB], [410, yB]]); poly(ctx, [[300, yB], [90, yB], [90, 352]]);
    battery(ctx, 90, 340); txt(ctx, '100 V', 118, 350, INK, 17);
    txt(ctx, 'R_s', x0 + w / 2, yT - 22, INK, 18, 'center');
    flow(ctx, path, 28, ORG, 34);   // drawn first so the meter case covers the dots inside it
    meter(ctx, 355, 440, 46, settle(1), { sym:'V' });
    data(ctx, ['I_m = 1 mA', 'R_m = 100 Ω', 'V = 100 V']); gauge(ctx, v, 200, '0', '200 kΩ'); };
  // R3: an analog voltmeter and a digital standard on the same supply; the slider moves a pointer on an error line
  const r3 = (ctx, v) => {
    poly(ctx, [[160, 398], [160, 480], [600, 480]]); poly(ctx, [[340, 398], [340, 494], [620, 494]]); poly(ctx, [[520, 296], [520, 480]]); poly(ctx, [[580, 296], [580, 494]]);
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 600, 470, 60, 34, 8); ctx.fill(); txt(ctx, '~', 630, 495, '#fff', 22, 'center');
    meter(ctx, 250, 380, 112, settle(242 / 300), { sym:'V', ticks:30, major:10, labels:[[0, '0'], [1 / 3, '100'], [2 / 3, '200'], [1, '300']] });
    ctx.fillStyle = '#e9ecf3'; U.rr(ctx, 440, 200, 220, 96, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#cfe8c8'; U.rr(ctx, 458, 214, 184, 52, 8); ctx.fill(); txt(ctx, '250.0 V', 550, 252, '#24502a', 30, 'center');
    const c = 0.5 + 0.5 * Math.sin(now() * 1.6); dot(ctx, 470, 280, 'rgba(60,160,80,' + (0.35 + 0.5 * c).toFixed(2) + ')', 4);
    data(ctx, ['V_m = 242 V', 'V_t = 250 V']);
    const x0 = 716, x1 = 906, y = 420, X = e => x0 + (x1 - x0) * (e + 10) / 20; line(ctx, x0, y, x1, y, SOFT, 2);
    for (let e = -10; e <= 10; e += 1) line(ctx, X(e), y - (e % 5 ? 4 : 8), X(e), y + (e % 5 ? 4 : 8), SOFT, e % 5 ? 1 : 2);
    txt(ctx, '−10', X(-10), y + 30, SOFT, 14, 'center'); txt(ctx, '0', X(0), y + 30, SOFT, 14, 'center'); txt(ctx, '+10', X(10), y + 30, SOFT, 14, 'center');
    const px = X(clamp(v, -10, 10)); ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(px, y - 4); ctx.lineTo(px - 9, y - 20); ctx.lineTo(px + 9, y - 20); ctx.closePath(); ctx.fill(); txt(ctx, '%', x1, y - 22, SOFT, 15, 'right'); };
  // R4: a 150 V meter reading 60 V; the shaded wedge is the meter's possible error, the bar shows the slider
  const r4 = (ctx, v) => { poly(ctx, [[202, 432], [202, 490], [560, 490]]); poly(ctx, [[398, 432], [398, 476], [560, 476]]);
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 560, 462, 70, 40, 8); ctx.fill(); txt(ctx, '60 V', 595, 489, '#fff', 15, 'center');
    flow(ctx, [[560, 490], [202, 490], [202, 434]], 20, ORG, 30, 3); flow(ctx, [[398, 434], [398, 476], [560, 476]], 20, ORG, 30, 3);   // the meter's small current, + terminal in
    meter(ctx, 300, 410, 140, settle(60 / 150, 1.2), { sym:'V', ticks:15, major:5, band:0.01, labels:[[0, '0'], [1 / 3, '50'], [2 / 3, '100'], [1, '150']] });
    data(ctx, ['FS = 150 V', '±1 % FS', 'V = 60 V']); gauge(ctx, v, 10, '0', '10 %'); };
  // R5: a CRO; the trace (4 div peak to peak, 5 div per cycle) scrolls across the screen; the slider turns the generator dial
  const r5 = (ctx, v) => { const sx = 60, sy = 150, d = 40, t = now();
    ctx.fillStyle = '#5d6475'; U.rr(ctx, 36, 126, 500, 368, 18); ctx.fill(); ctx.fillStyle = '#10261a'; U.rr(ctx, sx, sy, 10 * d, 8 * d, 8); ctx.fill();
    for (let i = 0; i <= 10; i++) line(ctx, sx + i * d, sy, sx + i * d, sy + 8 * d, i === 5 ? 'rgba(140,220,160,.45)' : 'rgba(140,220,160,.2)', 1);
    for (let j = 0; j <= 8; j++) line(ctx, sx, sy + j * d, sx + 10 * d, sy + j * d, j === 4 ? 'rgba(140,220,160,.45)' : 'rgba(140,220,160,.2)', 1);
    const P = 5 * d, Am = 2 * d, y0 = sy + 4 * d, ph = t * 45;
    ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, 10 * d, 8 * d); ctx.clip(); ctx.shadowColor = '#7dff9a'; ctx.shadowBlur = 8; ctx.strokeStyle = '#8dffa8'; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let x = 0; x <= 10 * d; x += 4) { const y = y0 - Am * Math.sin(TAU * (x + ph) / P); x ? ctx.lineTo(sx + x, y) : ctx.moveTo(sx + x, y); } ctx.stroke(); ctx.restore();
    [[490, 190, 0.8], [490, 290, -0.6], [490, 390, 0.3]].forEach(([x, y, a]) => { circ(ctx, x, y, 17, '#e9ecf3', '#2f3445', 2); line(ctx, x, y, x + 13 * Math.cos(a - 1.57), y + 13 * Math.sin(a - 1.57), '#2f3445', 3); });
    txt(ctx, 'V/div', 490, 224, '#e9ecf3', 12, 'center'); txt(ctx, 's/div', 490, 324, '#e9ecf3', 12, 'center');
    circ(ctx, 490, 456, 9, '#c9cfdc', '#2f3445', 2);
    poly(ctx, [[499, 456], [600, 456], [600, 500], [740, 500], [740, 486]], '#2f3445', 4);
    data(ctx, ['2 V/div', '0.5 ms/div']);
    ctx.fillStyle = '#e9ecf3'; U.rr(ctx, 712, 320, 200, 166, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#10261a'; U.rr(ctx, 726, 334, 70, 40, 6); ctx.fill(); ctx.strokeStyle = '#8dffa8'; ctx.lineWidth = 2; ctx.beginPath();
    for (let x = 0; x <= 60; x += 3) { const y = 354 - 12 * Math.sin(TAU * x / 30); x ? ctx.lineTo(731 + x, y) : ctx.moveTo(731 + x, y); } ctx.stroke();
    const cx = 850, cy = 410, R = 42; circ(ctx, cx, cy, R, '#fff', DARK, 3);
    const b0 = Math.PI * 0.75, b1 = Math.PI * 2.25; for (let k = 0; k <= 10; k++) { const a = b0 + (b1 - b0) * k / 10; line(ctx, cx + (R - 7) * Math.cos(a), cy + (R - 7) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), DARK, 1.5); }
    const a = b0 + (b1 - b0) * clamp(v / 1000, 0, 1); line(ctx, cx, cy, cx + (R - 10) * Math.cos(a), cy + (R - 10) * Math.sin(a), VIO, 4); circ(ctx, cx, cy, 6, VIO);
    txt(ctx, 'Hz', 760, 420, SOFT, 16, 'center'); };
  // R6: a PMMC movement (coil between magnet poles) and a moving-iron movement (iron vane in a fixed coil); neutral motion only
  const r6 = ctx => {
    // PMMC
    const px = 140, py = 340, a1 = (settle(0.55) - 0.5) * 1.6;
    ctx.fillStyle = '#d9473f'; U.rr(ctx, px - 96, py - 50, 40, 100, 8); ctx.fill(); ctx.fillStyle = '#3a64c8'; U.rr(ctx, px + 56, py - 50, 40, 100, 8); ctx.fill();
    ctx.fillStyle = '#8a8fa8'; U.rr(ctx, px - 96, py + 50, 192, 22, 8); ctx.fill();
    txt(ctx, 'N', px - 76, py + 8, '#fff', 22, 'center'); txt(ctx, 'S', px + 76, py + 8, '#fff', 22, 'center');
    [-26, 0, 26].forEach(dy => { ctx.setLineDash([5, 5]); line(ctx, px - 56, py + dy, px + 56, py + dy, '#9aa0b5', 1.5); ctx.setLineDash([]); });
    circ(ctx, px, py, 22, '#c9cfdc', DARK, 2);
    ctx.save(); ctx.translate(px, py); ctx.rotate(a1); ctx.strokeStyle = CU; ctx.lineWidth = 6; ctx.strokeRect(-34, -30, 68, 60); ctx.restore();
    flow(ctx, [[px - 34 * Math.cos(a1) + 30 * Math.sin(a1), py - 34 * Math.sin(a1) - 30 * Math.cos(a1)], [px - 34 * Math.cos(a1) - 30 * Math.sin(a1), py - 34 * Math.sin(a1) + 30 * Math.cos(a1)]], 30, '#fff3c4', 20, 2.5);
    line(ctx, px, py, px + 150 * Math.sin(a1), py - 150 * Math.cos(a1), RED, 3); circ(ctx, px, py, 5, DARK);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 150, -Math.PI / 2 - 0.85, -Math.PI / 2 + 0.85); ctx.stroke();
    ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const r = 4 + k * 0.35, a = k * 0.5 + a1; k ? ctx.lineTo(px + r * Math.cos(a), py + 92 + r * Math.sin(a)) : ctx.moveTo(px + r * Math.cos(a), py + 92 + r * Math.sin(a)); } ctx.stroke();
    txt(ctx, 'PMMC', px, 470, VIO, 20, 'center');
    // moving iron
    const mx = 380, my = 340, a2 = (settle(0.55, 2) - 0.5) * 1.6;
    for (let k = 0; k < 7; k++) { const x = mx - 60 + k * 20; ctx.strokeStyle = CU; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, my, 9, 44, 0, 0, TAU); ctx.stroke(); }
    flow(ctx, [[mx - 60, my - 44], [mx + 60, my - 44]], 30, '#fff3c4', 20, 2.5);
    ctx.fillStyle = '#7d8496'; ctx.fillRect(mx - 40, my - 30, 10, 60);
    ctx.save(); ctx.translate(mx, my); ctx.rotate(a2); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(-28, -6, 56, 12); ctx.restore();
    line(ctx, mx, my, mx + 150 * Math.sin(a2), my - 150 * Math.cos(a2), RED, 3); circ(ctx, mx, my, 5, DARK);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mx, my, 150, -Math.PI / 2 - 0.85, -Math.PI / 2 + 0.85); ctx.stroke();
    const s = T('moving iron'); ctx.save(); ctx.font = '800 20px Nunito, "Noto Sans", sans-serif'; const wd = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, mx, 470, VIO, wd > 200 ? Math.max(12, Math.floor(20 * 200 / wd)) : 20, 'center');
  };
  // R7: an energy meter whose disc turns at 90 rev/min (1.5 rev/s), a heater as the load and a stopwatch; the slider fills a power bar
  const r7 = (ctx, v) => { const t = now(), cx = 260, cy = 330;
    ctx.fillStyle = '#e9ecf3'; U.rr(ctx, 120, 140, 280, 320, 18); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 160, 170, 200, 44, 8); ctx.fill();
    for (let k = 0; k < 5; k++) { ctx.fillStyle = k === 4 ? '#f3d9d2' : '#f4f6fb'; U.rr(ctx, 168 + k * 38, 177, 32, 30, 4); ctx.fill(); }
    txt(ctx, 'kWh', 260, 236, SOFT, 15, 'center');
    ctx.fillStyle = '#fff'; U.rr(ctx, 140, 290, 240, 80, 12); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.ellipse(cx, cy, 100, 14, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 2; ctx.stroke();
    const th = t * TAU * 1.5; if (Math.cos(th) > 0) { const mxp = cx + 96 * Math.sin(th); ctx.fillStyle = '#2f3445'; ctx.fillRect(mxp - 4, cy - 6, 8, 12 + 4 * Math.cos(th)); }
    line(ctx, cx, cy - 34, cx, cy + 34, '#7d8496', 3);
    txt(ctx, '3600 rev/kWh', 260, 400, INK, 18, 'center');
    [[180, 446], [220, 446], [300, 446], [340, 446]].forEach(([x, y]) => circ(ctx, x, y, 6, '#c9cfdc', DARK, 2));
    poly(ctx, [[300, 446], [300, 490], [520, 490], [520, 440]]); poly(ctx, [[340, 446], [340, 476], [610, 476], [610, 440]]);
    flow(ctx, [[300, 452], [300, 490], [520, 490], [520, 440]], 40, ORG, 30);
    ctx.fillStyle = '#e9ecf3'; U.rr(ctx, 490, 300, 150, 140, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#ff7a2e'; ctx.lineWidth = 5; ctx.shadowColor = '#ff8a3d'; ctx.shadowBlur = 10; ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const x = 510 + k * 9.2, y = 370 + (k % 2 ? -26 : 26); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.shadowBlur = 0;
    for (let k = 0; k < 3; k++) { const p = (t * 0.4 + k / 3) % 1, x = 530 + k * 35; ctx.strokeStyle = 'rgba(255,140,60,' + (0.5 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath();
      for (let j = 0; j <= 8; j++) { const yy = 292 - p * 28 - j * 4; j ? ctx.lineTo(x + 5 * Math.sin(j * 0.9 + t * 2), yy) : ctx.moveTo(x + 5 * Math.sin(t * 2), yy); } ctx.stroke(); }
    const wx = 565, wy = 190, R = 44; circ(ctx, wx, wy, R, '#fff', DARK, 3); ctx.fillStyle = DARK; ctx.fillRect(wx - 6, wy - R - 12, 12, 10);
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line(ctx, wx + (R - 7) * Math.cos(a), wy + (R - 7) * Math.sin(a), wx + R * Math.cos(a), wy + R * Math.sin(a), DARK, 2); }
    const ha = -Math.PI / 2 + (t % 60) / 60 * TAU; line(ctx, wx, wy, wx + (R - 10) * Math.cos(ha), wy + (R - 10) * Math.sin(ha), RED, 3); circ(ctx, wx, wy, 4, DARK);
    data(ctx, ['3600 rev/kWh', '90 rev', 't = 1 min']); gauge(ctx, v, 5, '0', '5 kW'); };
  // R8: a balanced Wheatstone bridge (galvanometer at zero, as given); the slider turns R4's knob; charges move slower in the arm with more resistance
  const r8 = (ctx, v) => { const A = [330, 150], B = [170, 310], C = [330, 470], D = [490, 310], M = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    poly(ctx, [A, [330, 128], [70, 128], [70, 296]]); poly(ctx, [[70, 324], [70, 496], [330, 496], C]); battery(ctx, 70, 310);
    zig(ctx, ...A, ...B); zig(ctx, ...B, ...C); zig(ctx, ...A, ...D); zig(ctx, ...D, ...C, VIO);
    const R4 = Math.max(0, v), sl = 9000 / 200, sr = 9000 / (360 + R4);
    flow(ctx, [[330, 128], A, B, C], sl, ORG, 34); flow(ctx, [A, D, C], sr, ORG, 34);
    flow(ctx, [[70, 296], [70, 128], [330, 128]], 45, ORG, 34); flow(ctx, [C, [330, 496], [70, 496], [70, 324]], 45, ORG, 34);
    poly(ctx, [B, [292, 310]]); poly(ctx, [[368, 310], D]); circ(ctx, 330, 310, 38, FACE, DARK, 3);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(330, 322, 26, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke(); line(ctx, 330, 296, 330, 302, INK, 2);
    line(ctx, 330, 322, 330, 298, RED, 2.5); circ(ctx, 330, 322, 3.5, DARK); txt(ctx, 'G', 330, 342, VIO, 14, 'center');
    [A, B, C, D].forEach(p => dot(ctx, p[0], p[1], DARK, 6));
    const lab = [[A, B, 'R₁', -1], [B, C, 'R₂', -1], [A, D, 'R₃', 1], [D, C, 'R₄', 1]];
    lab.forEach(([p, q, s]) => { const m = M(p, q), dx = m[0] - 330, dy = m[1] - 310, L = Math.hypot(dx, dy); txt(ctx, s, m[0] + 36 * dx / L, m[1] + 36 * dy / L + 7, s === 'R₄' ? VIO : INK, 20, 'center'); });
    const m = M(D, C), kx = 562, ky = 404; circ(ctx, kx, ky, 20, '#fff', VIO, 3); const a = -Math.PI * 1.25 + Math.PI * 1.5 * clamp(R4 / 500, 0, 1);
    line(ctx, kx, ky, kx + 15 * Math.cos(a), ky + 15 * Math.sin(a), VIO, 3); ctx.setLineDash([4, 4]); line(ctx, 448, 372, kx - 19, ky - 6, VIO, 1.5); ctx.setLineDash([]);
    data(ctx, ['R₁ = 150 Ω', 'R₂ = 50 Ω', 'R₃ = 360 Ω']); };

  /* ================= H95 · Electrical measurements ================= */
  G('elec')('H95', 'hsmeter', '🎛️', 'Meter Lab', 'Electrical Measurements: Shunts, Multipliers, Errors, CRO and Bridges',
    'A moving-coil (<b>PMMC</b>) meter is a sensitive current meter: a small full-scale current I_m through a coil of resistance R_m. A low-resistance <b>shunt</b> in parallel carries the rest of the current and turns it into an ammeter, R_sh = I_m R_m ÷ (I − I_m). A large <b>series multiplier</b> turns it into a voltmeter, R_s = V ÷ I_m − R_m. The <b>percentage error</b> is (measured − true) ÷ true × 100, and a meter accurate to ±1 % of full scale has a much larger <b>limiting error</b> at small readings. On a <b>CRO</b>, volts = divisions × V/div and the period = divisions × time/div, so f = 1 ÷ T. PMMC meters read <b>DC only</b>; moving-iron meters read <b>AC and DC</b>. An <b>energy meter</b> disc makes a fixed number of turns per kWh, and a <b>Wheatstone bridge</b> is balanced when R₁/R₂ = R₃/R₄.',
    'R_sh = I_m R_m ÷ (I − I_m)      R_s = V ÷ I_m − R_m      % error = (M − T) ÷ T × 100      f = 1 ÷ (div × time/div)      P = (rev ÷ k) ÷ t      R₁/R₂ = R₃/R₄',
    'Change mA into A (÷ 1000) and ms into s before dividing. A shunt shares the meter\'s voltage; a multiplier shares its current.',
    'With only the kettle switched on, count the turns or flashes of your home energy meter in one minute. Use the number printed on the meter (rev/kWh or imp/kWh) to work out the kettle\'s power, and compare it with its rating plate.',
    [ pic('Ammeter shunt', 'A galvanometer gives full-scale deflection at <b>10 mA</b> and has a resistance of <b>99 Ω</b>. To use it as an ammeter reading up to <b>1 A</b>, a shunt is connected in parallel with it. Set the shunt resistance in ohms.', 1, [0, 5, 0.05, 'shunt (Ω)'],
        'At full scale the meter carries 10 mA = 0.01 A, so the shunt carries 1 − 0.01 = 0.99 A at the same voltage. R_sh = I_m R_m ÷ (I − I_m) = 0.01 × 99 ÷ 0.99 = 0.99 ÷ 0.99 = 1 Ω.', r1),
      pic('Voltmeter multiplier', 'A meter movement of <b>1 mA</b> full scale and <b>100 Ω</b> is to become a voltmeter reading up to <b>100 V</b>. Set the resistance of the series multiplier in kΩ.', 99.9, [0, 200, 0.1, 'multiplier (kΩ)'],
        'At full scale the whole circuit needs V ÷ I_m = 100 ÷ 0.001 = 100 000 Ω. The meter gives 100 Ω of it, so R_s = 100 000 − 100 = 99 900 Ω = 99.9 kΩ.', r2),
      pic('Percentage error', 'A voltmeter reads <b>242 V</b> on a supply whose true voltage, from a standard meter, is <b>250 V</b>. Set the percentage error of the reading (a reading below the true value has a negative error).', -3.2, [-10, 10, 0.1, 'error (%)'],
        'Percentage error = (measured − true) ÷ true × 100 = (242 − 250) ÷ 250 × 100 = −8 ÷ 250 × 100 = −3.2 %. The meter reads low.', r3),
      pic('Limiting error', 'A <b>150 V</b> voltmeter is accurate to <b>±1 %</b> of full scale. It reads <b>60 V</b>. Set the limiting error of this reading as a percentage of the reading (±).', 2.5, [0, 10, 0.1, 'limiting error (± %)'],
        'The possible error is set by the full scale: 1 % of 150 V = ±1.5 V. At a 60 V reading that is 1.5 ÷ 60 × 100 = ±2.5 %, so low readings on a meter are less accurate.', r4),
      pic('CRO frequency', 'A CRO is set to <b>2 V/div</b> and <b>0.5 ms/div</b>. The trace is <b>4 divisions</b> from peak to peak, and one full cycle spans <b>5 divisions</b>. Set the frequency of the signal in hertz.', 400, [0, 1000, 10, 'frequency (Hz)'],
        'Peak to peak: 4 × 2 = 8 V. Period: T = 5 × 0.5 = 2.5 ms = 0.0025 s, so f = 1 ÷ T = 1 ÷ 0.0025 = 400 Hz.', r5),
      chp('PMMC or moving iron?', 'A <b>PMMC</b> meter and a <b>moving-iron</b> meter are on the bench. One must measure the <b>230 V AC</b> mains, the other a <b>12 V</b> battery. Which statement is right?',
        ['PMMC reads AC and DC; moving iron DC only', 'Both read DC only', 'PMMC reads DC only; moving iron AC and DC', 'PMMC reads AC only; moving iron DC only'], 3,
        'In a PMMC meter the torque is proportional to I, so on AC it reverses 50 times a second and averages to zero: it reads DC only. In a moving-iron meter the coil\'s field and the iron\'s magnetism reverse together, so the torque (proportional to I²) always acts one way: it reads AC and DC.', r6),
      pic('Energy meter', 'An energy meter is marked <b>3600 rev/kWh</b>. With only an electric heater switched on, its disc makes <b>90 revolutions</b> in <b>1 minute</b>. Set the heater\'s power in kW.', 1.5, [0, 5, 0.1, 'power (kW)'],
        '90 revolutions are 90 ÷ 3600 = 0.025 kWh of energy. That took 1 minute = 1/60 h, so P = 0.025 × 60 = 1.5 kW.', r7),
      pic('Balanced bridge', 'A Wheatstone bridge is <b>balanced</b> (the galvanometer reads zero). One side has R₁ = <b>150 Ω</b> above R₂ = <b>50 Ω</b>; the other has R₃ = <b>360 Ω</b> above the unknown R₄. Set R₄ in ohms.', 120, [0, 500, 5, 'unknown R₄ (Ω)'],
        'At balance R₁/R₂ = R₃/R₄, so R₄ = R₃ × R₂ ÷ R₁ = 360 × 50 ÷ 150 = 18 000 ÷ 150 = 120 Ω. Check: 150/50 = 3 and 360/120 = 3.', r8) ]);
})();
