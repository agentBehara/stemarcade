/* ================= HIGH SCHOOL · Real world · Induction cooktop (syllabus topic H129) =================
   An induction hob cut open from the side: glass top, flat copper coil with ferrite bars underneath, and a pan whose base
   carries eddy currents. The coil's field lines breathe gently (the field alternates far too fast to draw), the eddy loops
   swirl in a view of the pan base from above, water circulates and steams, and a gas burner is drawn for the comparison round.
   Eight rounds: period at 25 kHz, why above 20 kHz, Q = mcΔT, heating time at 90 % efficiency, gas energy at 40 %,
   which pan works, eddy-current heating P = I²R, and why the glass top stays cooler. No mains wiring is shown.
   Placed in Real World → Technology. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Home Machines · Induction Cooktop';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475', STEEL = '#7d8496', COPPER = '#c9782f', FIELD = '#4f7fd9', WATER = 'rgba(96,160,226,.55)';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke = DARK, r = 6, lw = 2) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a word (through the translation table), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  // a part label with a thin leader line from the part (px, py) to the text at (lx, ly)
  // the leader ends just above the text when the part is above it, just below the text when the part is below it
  const tag = (ctx, key, px, py, lx, ly, align = 'left', maxW = 110) => { const ex = lx + (align === 'left' ? 8 : align === 'right' ? -8 : 0), ey = py < ly ? ly - 16 : ly + 5;
    line(ctx, px, py, ex, ey, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    word(ctx, T(key), lx, ly, '#4a4f63', 14, maxW, align); };
  const data = (ctx, list, x = 520, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the hob, cut open from the side ----
     body x 40…500, glass top y 340…354, coil turns at y 372 either side of CX, ferrite bars under them.
     o.pan: 'pan' (a pan with water), 'ghost' (a dashed outline with ?), 'none'; o.gas draws a gas burner instead of the hob;
     o.eddy draws the eddy-current marks in the base; o.hot 0…1 glow of the base; o.steam; o.warmGlass (heat into the glass). */
  const CX = 270, GY = 340, CY = 372, PX0 = 130, PX1 = 410, BY = 316, WY = 238;
  const TURNS = [36, 52, 68, 84, 100, 116, 132, 148];
  // convection: dots run round two loops in the water (up the middle, out along the top, down the walls)
  const LOOP = s => [[CX - s * 12, 308], [CX - s * 12, 252], [CX - s * 118, 252], [CX - s * 118, 308]];
  const along = (pts, f) => { const seg = []; let L = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], d = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(d); L += d; }
    let s = ((f % 1) + 1) % 1 * L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const a = pts[i], b = pts[(i + 1) % pts.length], q = seg[i] ? s / seg[i] : 0;
    return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; };
  const field = (ctx, k = 1) => { const t = now(), br = 0.5 + 0.5 * Math.sin(t * TAU / 2.6);
    ctx.save(); ctx.strokeStyle = FIELD; ctx.lineWidth = 2;
    [-1, 1].forEach(s => [0, 1, 2].forEach(j => { const sc = 1 + 0.07 * br * k; ctx.globalAlpha = (0.28 + 0.32 * br) * k * (1 - j * 0.18);
      ctx.beginPath(); ctx.ellipse(CX + s * 92, CY, (58 + 16 * j) * sc, (18 + 12 * j) * sc, 0, 0, TAU); ctx.stroke(); }));
    ctx.restore(); };
  const hob = (ctx, o = {}) => { const t = now();
    // worktop and hob body
    box(ctx, 20, 470, 500, 12, '#d9cdb8', '#b8a98f', 3, 1.5);
    if (o.gas) {
      box(ctx, 40, 360, 460, 110, '#e8ebf3', DARK, 10, 2.5);
      box(ctx, CX - 110, 346, 220, 14, '#5d6475', null, 4);   // burner ring
      for (let i = 0; i <= 10; i++) { const x = CX - 100 + i * 20, h = 22 + 5 * Math.sin(t * 3 + i * 1.7);
        ctx.fillStyle = 'rgba(80,130,255,.85)'; ctx.beginPath(); ctx.moveTo(x - 7, 346); ctx.quadraticCurveTo(x - 6, 346 - h * 0.6, x, 346 - h); ctx.quadraticCurveTo(x + 6, 346 - h * 0.6, x + 7, 346); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,200,90,.85)'; ctx.beginPath(); ctx.moveTo(x - 3, 346); ctx.quadraticCurveTo(x - 2, 346 - h * 0.35, x, 346 - h * 0.55); ctx.quadraticCurveTo(x + 2, 346 - h * 0.35, x + 3, 346); ctx.closePath(); ctx.fill(); }
      // pan supports
      [PX0 - 6, PX1 - 14].forEach(x => box(ctx, x, BY + 24, 20, 22, '#3f4456', null, 3));
    } else {
      box(ctx, 40, GY + 12, 460, 118, '#e8ebf3', DARK, 10, 2.5);
      // ferrite bars and the copper coil (seen cut through: a row of wire ends either side of the centre)
      [-1, 1].forEach(s => { ctx.fillStyle = '#4a4f63'; ctx.fillRect(s < 0 ? CX - 160 : CX + 28, 388, 132, 9);
        TURNS.forEach(d => circ(ctx, CX + s * d, CY, 6.5, COPPER, '#8a4d18', 1.5)); });
      field(ctx, o.field != null ? o.field : 1);
      // glass top (warmer just under a hot pan)
      ctx.fillStyle = 'rgba(176,214,232,.92)'; ctx.fillRect(30, GY, 480, 14); ctx.strokeStyle = '#7aa3b8'; ctx.lineWidth = 1.5; ctx.strokeRect(30, GY, 480, 14);
      if (o.warmGlass) { const g = ctx.createLinearGradient(PX0, 0, PX1, 0); g.addColorStop(0, 'rgba(255,150,90,0)'); g.addColorStop(0.5, 'rgba(255,150,90,.35)'); g.addColorStop(1, 'rgba(255,150,90,0)'); ctx.fillStyle = g; ctx.fillRect(PX0, GY, PX1 - PX0, 14); }
      ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(34, GY + 2, 470, 3);
    }
    const lift = o.gas ? -2 : 0;
    if (o.pan === 'ghost') { ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(PX0, 214); ctx.lineTo(PX0, GY); ctx.lineTo(PX1, GY); ctx.lineTo(PX1, 214); ctx.stroke(); ctx.restore();
      txt(ctx, '?', CX, 300, '#8a8fa8', 54, 'center'); }
    if (o.pan === 'pan') { ctx.save(); ctx.translate(0, lift);
      // water and its circulation
      ctx.fillStyle = WATER; ctx.beginPath(); ctx.moveTo(PX0 + 10, BY); ctx.lineTo(PX0 + 10, WY);
      for (let x = PX0 + 10; x <= PX1 - 10; x += 10) ctx.lineTo(x, WY + 2 * Math.sin(x * 0.07 + t * 2)); ctx.lineTo(PX1 - 10, BY); ctx.closePath(); ctx.fill();
      [-1, 1].forEach(s => { const P = LOOP(s); for (let j = 0; j < 7; j++) { const [x, y] = along(P, t * 0.12 + j / 7); dot(ctx, x, y, 'rgba(40,96,170,.55)', 3); } });
      if (o.steam) for (let k = 0; k < 4; k++) { const p = ((t * 0.35 + k * 0.25) % 1 + 1) % 1, x0 = CX - 90 + k * 60;
        ctx.strokeStyle = 'rgba(150,160,180,' + (0.55 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3; ctx.beginPath();
        for (let j = 0; j <= 8; j++) { const y = WY - 8 - p * 70 - j * 5, x = x0 + 6 * Math.sin(j * 0.8 + t * 1.5 + k); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
      // walls, handle and the thick base
      ctx.fillStyle = STEEL; ctx.fillRect(PX0, 214, 10, BY - 214); ctx.fillRect(PX1 - 10, 214, 10, BY - 214);
      ctx.strokeStyle = '#3f4456'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(PX1, 232); ctx.lineTo(488, 222); ctx.stroke(); ctx.lineCap = 'butt';
      box(ctx, PX0, BY, PX1 - PX0, GY - BY, '#6b7284', '#3f4456', 3, 2);
      const hot = o.hot || 0; if (hot > 0.01) { const a = hot * (0.55 + 0.15 * Math.sin(t * TAU / 3)); const g = ctx.createLinearGradient(PX0, 0, PX1, 0);
        g.addColorStop(0, 'rgba(255,110,40,' + (a * 0.35).toFixed(3) + ')'); g.addColorStop(0.5, 'rgba(255,110,40,' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,110,40,' + (a * 0.35).toFixed(3) + ')');
        ctx.fillStyle = g; ctx.fillRect(PX0 + 2, BY + 2, PX1 - PX0 - 4, GY - BY - 4); }
      if (o.eddy) [-1, 1].forEach(s => { const x = CX + s * 92, y = (BY + GY) / 2; circ(ctx, x, y, 7.5, '#fff', '#b4441c', 2);
        if (s < 0) dot(ctx, x, y, '#b4441c', 2.6); else { line(ctx, x - 4, y - 4, x + 4, y + 4, '#b4441c', 2); line(ctx, x - 4, y + 4, x + 4, y - 4, '#b4441c', 2); } });
      ctx.restore(); }
    if (o.warmGlass) for (let k = 0; k < 5; k++) { const x = PX0 + 40 + k * 50, p = ((t * 0.4 + k * 0.37) % 1 + 1) % 1, y = GY - 2 + p * 12;
      ctx.globalAlpha = 0.9 * (1 - p); arrow(ctx, x, y - 6, x, y + 4, '#e0602a', 2); ctx.globalAlpha = 1; } };
  const scope = (ctx, x, y, w, h, A = 0.36) => { box(ctx, x, y, w, h, '#1f2533', '#3f4456', 8, 2); ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y + 4, w - 8, h - 8); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1; for (let gx = x + 30; gx < x + w; gx += 30) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
    const m = y + h / 2; line(ctx, x, m, x + w, m, 'rgba(255,255,255,.22)', 1);
    ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 2.5; ctx.beginPath(); const sh = now() * 30;
    for (let px = x; px <= x + w; px += 2) { const yy = m - A * h * Math.sin(TAU * (px - x - sh) / 60); px === x ? ctx.moveTo(px, yy) : ctx.lineTo(px, yy); } ctx.stroke(); ctx.restore(); };
  // the pan base seen from above, with the eddy currents swirling round in rings; glow = heating power set on the slider
  const baseTop = (ctx, x, y, R, glow = 0) => { const t = now(); circ(ctx, x, y, R + 8, '#5d6475'); circ(ctx, x, y, R, '#8a90a2');
    if (glow > 0.005) { const g = ctx.createRadialGradient(x, y, R * 0.15, x, y, R); g.addColorStop(0, 'rgba(255,90,30,' + (0.75 * glow).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,140,60,' + (0.25 * glow).toFixed(3) + ')'); circ(ctx, x, y, R, g); }
    [0.3, 0.55, 0.8].forEach((f, i) => { const r = R * f; ctx.save(); ctx.strokeStyle = '#ffe3a0'; ctx.lineWidth = 2.5; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 18; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
      for (let k = 0; k < 2; k++) { const a = t * 18 / r + k * Math.PI + i; arrow(ctx, x + r * Math.cos(a - 0.25), y + r * Math.sin(a - 0.25), x + r * Math.cos(a), y + r * Math.sin(a), '#fff1c8', 2.5); } }); };
  const bar = (ctx, x, y, w, v, max, ticks, unit) => { box(ctx, x, y, w, 26, '#fff', DARK, 6, 2); const f = clamp(v / max, 0, 1);
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.55)'; U.rr(ctx, x + 2, y + 2, (w - 4) * f, 22, 5); ctx.fill(); }
    ticks.forEach(k => { const tx = x + w * k / max; line(ctx, tx, y + 26, tx, y + 34, DARK, 2); txt(ctx, String(k), tx, y + 54, SOFT, 14, 'center'); }); txt(ctx, unit, x + w, y - 8, SOFT, 14, 'right'); };
  const thermo = (ctx, x, yb, temp) => { const Y = c => yb - 18 - c * 1.4; box(ctx, x - 9, Y(108), 18, yb - Y(108), '#fff', DARK, 9, 2); circ(ctx, x, yb + 4, 15, RED, DARK, 2);
    ctx.fillStyle = RED; ctx.fillRect(x - 4, Y(temp), 8, yb - Y(temp)); [20, 100].forEach(c => { line(ctx, x + 9, Y(c), x + 17, Y(c), DARK, 2); txt(ctx, c + ' °C', x + 22, Y(c) + 5, SOFT, 14); }); };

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

  const labels = (ctx, eddy) => { tag(ctx, 'glass top', 52, GY + 7, 22, 316, 'left', 100); tag(ctx, 'induction coil', CX - 132, CY + 6, 60, 506, 'left', 200);
    if (eddy) tag(ctx, 'eddy currents', CX + 92, (BY + GY) / 2 + 8, 300, 506, 'left', 200); };

  /* ---- round pictures ---- */
  // R1: the coil current alternating at 25 kHz on a scope (no time scale drawn)
  const r1 = ctx => { hob(ctx, { pan:'pan', eddy:true, hot:0.4 }); labels(ctx, true);
    scope(ctx, 520, 218, 410, 150); word(ctx, T('coil current'), 522, 210, SOFT, 14, 170);
    data(ctx, ['f = 25 kHz = 25 000 Hz', '1 s = 1 000 000 µs'], 520, 410); };
  // R2: the same hob, with a small trace of the coil current above the pan
  const r2 = ctx => { hob(ctx, { pan:'pan', eddy:true, hot:0.4 }); labels(ctx, true);
    word(ctx, T('coil current'), 42, 126, SOFT, 14, 290); scope(ctx, 40, 134, 300, 62); txt(ctx, '25 kHz', 352, 172, VIO, 18); };
  // R3: 2 kg of water warming from 20 °C to 100 °C (a demo loop); the bar shows the energy set on the slider
  const r3 = (ctx, v) => { const t = now(), p = (t % 9) / 9, q = p < 0.8 ? p / 0.8 : 1 - (p - 0.8) / 0.2, temp = 20 + 80 * (q * q * (3 - 2 * q));
    hob(ctx, { pan:'pan', eddy:true, hot:0.5, steam:true }); labels(ctx, true);
    data(ctx, ['m = 2 kg', 'c = 4200 J/(kg·K)', '20 °C → 100 °C'], 520, 228); thermo(ctx, 856, 470, temp);
    bar(ctx, 520, 400, 270, v, 1000, [0, 500, 1000], 'kJ'); };
  // R4: the clock face shades the heating time set on the slider (0–600 s)
  const r4 = (ctx, v) => { hob(ctx, { pan:'pan', eddy:true, hot:0.55, steam:true }); labels(ctx, true);
    data(ctx, ['Q = 672 kJ', 'P = 2 kW', 'η = 90 %'], 520, 228);
    const x = 826, y = 392, R = 74; circ(ctx, x, y, R, '#fff', DARK, 3); const a0 = -Math.PI / 2, a1 = a0 + clamp(v, 0, 600) / 600 * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 600; k += 50) { const a = a0 + k / 600 * TAU, l = k % 150 ? 7 : 13; line(ctx, x + (R - l) * Math.cos(a), y + (R - l) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2); }
    [0, 150, 300, 450].forEach(k => { const a = a0 + k / 600 * TAU; txt(ctx, String(k), x + (R - 30) * Math.cos(a), y + (R - 30) * Math.sin(a) + 6, SOFT, 14, 'center'); });
    line(ctx, x, y, x + (R - 16) * Math.cos(a1), y + (R - 16) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 's', x + R + 12, y + R - 4, SOFT, 16); };
  // R5: a gas burner heating the same pan; hot gas spills up past the sides
  const r5 = (ctx, v) => { const t = now(); hob(ctx, { pan:'pan', gas:true, steam:true });
    for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1, p = ((t * 0.3 + k * 0.29) % 1 + 1) % 1, x0 = s < 0 ? PX0 - 22 : PX1 + 22, y = GY - 4 - p * 120;
      ctx.globalAlpha = 0.85 * (1 - p); arrow(ctx, x0 + s * 6 * Math.sin(p * 6 + k), y + 14, x0 + s * (4 + 6 * Math.sin(p * 6 + k + 0.6)), y, '#e0602a', 2.5); ctx.globalAlpha = 1; }
    tag(ctx, 'gas flame', CX - 100, GY - 6, 22, 300, 'left', 98); tag(ctx, 'heat lost', PX1 + 30, 250, 430, 196, 'left', 80);
    data(ctx, ['Q = 672 kJ', 'η = 40 %'], 520, 228); bar(ctx, 520, 400, 400, v, 3000, [0, 1000, 2000, 3000], 'kJ'); };
  // R6: the coil and its field with no pan on it yet
  const r6 = ctx => { hob(ctx, { pan:'ghost' }); labels(ctx, false); };
  // R7: eddy currents swirl round the base (seen from above); the glow follows the heating power set on the slider
  const r7 = (ctx, v) => { hob(ctx, { pan:'pan', eddy:true, hot:0.45 }); labels(ctx, true);
    data(ctx, ['I = 200 A', 'R = 0.02 Ω'], 520, 228); baseTop(ctx, 800, 372, 82, clamp(v / 2000, 0, 1));
    word(ctx, T('pan base, seen from above'), 800, 498, SOFT, 14, 250, 'center'); };
  // R8: a hot pan; heat creeps down from the base into the glass just under it
  const r8 = ctx => { hob(ctx, { pan:'pan', hot:0.9, steam:true, warmGlass:true }); labels(ctx, false); tag(ctx, 'pan base', PX0 + 30, BY + 10, 22, 280, 'left', 100); };

  /* ================= H129 · Induction cooktop ================= */
  G('w-tech')('H129', 'hsinduction', '🍳', 'Induction Cooktop', 'Induction Heating: eddy currents and P = I²R',
    'An induction hob hides a flat spiral of copper wire, the <b>coil</b>, under its glass top. Electronics feed the coil an <b>alternating current</b> of high frequency f, so its magnetic field reverses many thousands of times a second, and each cycle lasts one <b>period T = 1 ÷ f</b>. Warming food takes energy <b>Q = mcΔT</b>, and only a share η (the efficiency) of the power P reaches it, so the time is <b>t = Q ÷ (η × P)</b>. For any stove, the energy it takes in is the useful heat divided by its efficiency. The changing field induces swirling <b>eddy currents</b> in a metal pan base, and the base heats itself with power <b>P = I²R</b>. Steel and cast iron are magnetic and resist the current fairly strongly, so they heat well; glass and clay do not conduct, and plain aluminium hardly heats on an ordinary hob. The glass top is an electrical insulator, so no current flows in it: it only warms from the hot pan resting on it. The coil runs above about 20 kHz, beyond human hearing, and a faster change induces more current. It is the same eddy-current effect that slows the cars in the Magnetic Coaster Brakes game.',
    'T = 1 ÷ f      Q = mcΔT      t = Q ÷ (η × P)      energy in = Q ÷ η      P = I²R',
    'T = 1 ÷ f, and 1 s = 1 000 000 µs. In Q = mcΔT use the temperature rise, not the final temperature. Only η × P heats the water, and energy taken in = useful energy ÷ η. In P = I²R square the current first.',
    'Hold a fridge magnet to the bottom of the pans at home: the ones it sticks to will work on an induction hob. Then drop a strong magnet down a copper or aluminium pipe and watch it fall slowly: eddy currents in the pipe push back on it, just as they do in a pan base.',
    [ pic('Coil frequency', 'The electronics drive the coil with an alternating current at <b>25 kHz</b> (25 000 cycles every second). Set the <b>period</b> of one cycle in microseconds (1 µs = 0.000001 s).', 40, [0, 100, 1, 'coil period (µs)'],
        'T = 1 ÷ f = 1 ÷ 25 000 = 0.00004 s, and 0.00004 × 1 000 000 = 40 µs. The field reverses direction twice in every 40 µs cycle.', r1),
      chp('Why so fast?', 'The coil current alternates at <b>25 kHz</b>, above <b>20 kHz</b>. Why do designers choose a frequency above 20 kHz?', ['The glass only lets fast fields pass through', 'Silent to us, and faster change induces more', 'It heats the water directly, like a microwave', 'A higher frequency uses less electricity'], 2,
        'People hear up to about 20 kHz, so parts vibrating at 25 kHz make no audible whine. The induced voltage depends on how fast the field changes, so a higher frequency also induces more current in the pan.', r2),
      pic('Heat the water', 'The pan holds <b>2 kg</b> of water at <b>20 °C</b>, to be brought to <b>100 °C</b>. Water has <b>c = 4200 J/(kg·K)</b>. Set the energy the water must gain, in kJ.', 672, [0, 1000, 4, 'heat for the water (kJ)'],
        'Q = mcΔT = 2 × 4200 × (100 − 20) = 2 × 4200 × 80 = 672 000 J = 672 kJ. Using 100 °C instead of the rise of 80 °C would give too much.', r3),
      pic('Heating time', 'The hob draws <b>2 kW</b>, and <b>90 %</b> of it ends up in the water. How long does it take to give the water <b>672 kJ</b>? Set the time to the nearest second.', 373, [0, 600, 1, 'heating time (s)'],
        'Useful power = 0.9 × 2000 = 1800 W. t = Q ÷ P = 672 000 ÷ 1800 ≈ 373.3 s, so about 373 s, just over 6 minutes.', r4),
      pic('Gas stove', 'A gas stove passes only about <b>40 %</b> of the energy in its flame into the pan; the rest heats the air around it. How much gas energy must burn to give the same water <b>672 kJ</b>?', 1680, [0, 3000, 10, 'gas energy burned (kJ)'],
        'Energy in = useful energy ÷ efficiency = 672 ÷ 0.4 = 1680 kJ, 2.5 times the useful 672 kJ. The induction hob needs only 672 ÷ 0.9 ≈ 747 kJ.', r5),
      chp('Which pan?', 'You try four different pots on the <b>same ordinary</b> induction hob. Which one heats up well?', ['A heat-proof glass bowl', 'A plain aluminium pan', 'A cast-iron or steel pan', 'A clay pot with a thick base'], 3,
        'Steel and cast iron conduct and are magnetic, so the field crowds into a thin layer of the base, whose resistance is fairly high, and the eddy currents heat it strongly. Glass and clay do not conduct at all, and plain aluminium is non-magnetic with so little resistance that an ordinary hob hardly heats it.', r6),
      pic('Eddy-current heating', 'The changing field drives an eddy current of about <b>200 A</b> round the pan base, whose resistance to it is <b>0.02 Ω</b>. Set the heating power P = I²R in watts.', 800, [0, 2000, 10, 'heating power in the pan (W)'],
        'P = I²R = 200² × 0.02 = 40 000 × 0.02 = 800 W. Only a few volts are induced, but the base is a thick metal loop with a tiny resistance, so the current is large.', r7),
      chp('Cool glass top', 'While frying, the pan base reaches about <b>200 °C</b>, yet the glass top a few centimetres from the pan stays far cooler. Why does the coil\'s field heat the pan but not the glass?', ['The magnetic field cannot pass through glass', 'A fan blows cold air across the glass top', 'Glass reflects the field back to the coil', 'Glass does not conduct, so no current flows'], 4,
        'Glass is an electrical insulator, so the changing field drives no current in it and P = I²R is zero there. The field passes straight through the glass; the glass only warms from the hot pan resting on it.', r8) ]);
})();
