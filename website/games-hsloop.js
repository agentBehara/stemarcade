/* ================= HIGH SCHOOL · Real world · Instrument loop: RTD & 4–20 mA (syllabus topic H107) =================
   A process-instrumentation loop: a Pt100 RTD in a thermowell (or a pressure transmitter on a tapping) on a process pipe,
   a 2-wire head transmitter with a small display, the field pair through a junction box, and the control-room cabinet
   with a 24 V DC supply, the DCS/PLC analog-input card (250 Ω input resistor) and a DCS bar graph.
   Current dots run round the loop at a speed set by the round's given current; the RTD tip warms with heat flowing in
   from the process; the DCS bar sits at the given current with a little process noise. Nothing depends on the student's value.
   Eight rounds: Pt100 at 100 °C, temperature from resistance, 2-wire lead error, why 3- or 4-wire, 4–20 mA scaling,
   the live zero (0 mA = fault), the 250 Ω input voltage, and choosing an RTD style. Placed in Real World → Chips & Smart Machines. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Process Instrumentation · RTD & 4–20 mA Loop';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, STEEL = '#9aa1b2', DARK = '#5d6475', PIPE = '#8d96aa', WP = '#d9473f', WN = '#2f3445', CAB = '#eef1f6';
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const box = (ctx, x, y, w, h, fill, stroke = DARK, r = 6, lw = 2) => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // dots moving along a polyline: about one dot every `gap` px, `sp` px per second
  const dots = (ctx, pts, sp, col, gap = 34, R = 3.2) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    const k = Math.max(1, Math.round(L / gap));
    for (let j = 0; j < k; j++) { let s = ((now() * sp + j * L / k) % L + L) % L, i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
      const f = seg[i] ? s / seg[i] : 0; dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, col, R); } };
  // a part label with a thin leader line; long labels (any language) wrap onto a second line inside maxW
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 120) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore();
    rows.forEach((r, i) => txt(ctx, r, lx, ly + i * 16, '#4a4f63', 14, side === 'r' ? 'left' : 'right')); };
  // a word centred under something, shrunk to fit maxW
  const word = (ctx, key, x, y, col = SOFT, size = 15, maxW = 120) => { const s = T(key); ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, 'center'); };
  const data = (ctx, list, x = 530, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the process pipe with flowing liquid (x 24…262, y 420…470) ---- */
  const pipeRun = ctx => { const t = now();
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(24, 414, 238, 62); ctx.fillStyle = 'rgba(214,140,70,.35)'; ctx.fillRect(24, 422, 238, 46);
    line(ctx, 24, 414, 262, 414, DARK, 3); line(ctx, 24, 476, 262, 476, DARK, 3);
    [[24, 406, 10, 78], [252, 406, 10, 78]].forEach(([x, y, w, h]) => box(ctx, x, y, w, h, '#aab1c1', DARK, 2, 2));
    ctx.save(); ctx.beginPath(); ctx.rect(34, 422, 218, 46); ctx.clip(); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 40;
    [432, 446, 460].forEach((y, i) => line(ctx, 30, y, 260, y, 'rgba(255,255,255,' + (0.55 - i * 0.12) + ')', 2)); ctx.setLineDash([]); ctx.restore();
    arrow(ctx, 196, 490, 240, 490, DARK, 2.5); };

  /* ---- the RTD in its thermowell, with the tip warming: heat dots flow in from the hot liquid ---- */
  const rtd = (ctx, x = 130) => { const t = now();
    ctx.fillStyle = '#b8bfcd'; ctx.fillRect(x - 7, 372, 14, 90); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x - 7, 372, 14, 90);
    box(ctx, x - 16, 396, 32, 12, '#9aa1b2', DARK, 2, 2);   // process connection (thread) on the pipe
    const g = 0.55 + 0.25 * Math.sin(t * TAU / 3); ctx.fillStyle = 'rgba(230,110,40,' + g.toFixed(2) + ')'; U.rr(ctx, x - 5, 436, 10, 24, 4); ctx.fill();
    // a thin platinum coil inside the tip
    ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 1.4; ctx.beginPath(); for (let k = 0; k <= 8; k++) { const y = 438 + k * 2.6; k ? ctx.lineTo(x + (k % 2 ? 3 : -3), y) : ctx.moveTo(x - 3, y); } ctx.stroke();
    for (let k = 0; k < 6; k++) { const f = (t * 0.45 + k / 6) % 1, side = k % 2 ? 1 : -1, r0 = 44 - 30 * f;
      dot(ctx, x + side * (8 + r0 * 0.9), 448 + (k % 3 - 1) * 10 * (1 - f), 'rgba(226,96,36,' + (0.25 + 0.6 * f).toFixed(2) + ')', 2.6); } };
  // a pressure transmitter on a tapping with a small isolation valve (rounds 5 and 6)
  const ptx = (ctx, x = 130) => { ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x - 6, 372, 12, 44); box(ctx, x - 14, 384, 28, 16, '#7d8496', DARK, 3, 2); line(ctx, x - 22, 392, x + 22, 392, DARK, 3);
    circ(ctx, x + 24, 392, 5, RED, DARK, 1.5); };

  /* ---- the head transmitter with its display (x 86…174, y 312…372); + terminal (112, 312), − terminal (148, 312) ---- */
  const head = (ctx, disp, x = 130) => { const t = now();
    box(ctx, x - 44, 312, 88, 60, '#dfe3ec', DARK, 14, 2.5); box(ctx, x - 34, 322, 68, 28, '#cfe6c8', '#4a5560', 4, 1.5);
    if (disp) { ctx.save(); ctx.font = FONT(14); const w = ctx.measureText(disp).width; ctx.restore(); txt(ctx, disp, x, 341, '#1e3a24', w > 62 ? Math.max(9, Math.floor(14 * 62 / w)) : 14, 'center');
      // a small activity mark sliding along the bottom of the display (calm, 4 s loop)
      const u = (Math.sin(t * TAU / 4) + 1) / 2; line(ctx, x - 28 + u * 48, 346, x - 20 + u * 48, 346, '#3c6b45', 2); }
    dot(ctx, x - 18, 312, WP, 5); dot(ctx, x + 18, 312, WN, 5); txt(ctx, '+', x - 30, 308, WP, 15, 'center'); txt(ctx, '−', x + 30, 308, WN, 16, 'center');
    circ(ctx, x, 362, 4, '#aab1c1', DARK, 1.5); };

  /* ---- the whole loop (left half, x 20…506). o.I: the given loop current in mA (sets the dot speed and the DCS bar),
     o.disp: the transmitter display text ('' = lit but blank, the same in every round that uses it), o.ro: show the DCS readout, o.press: a pressure transmitter instead of the RTD ---- */
  const PLUS = [[345, 186], [345, 214], [112, 214], [112, 312]];
  const MINUS = [[148, 312], [148, 240], [405, 240], [405, 352], [490, 352], [490, 160], [478, 160]];
  const loop = (ctx, o = {}) => { const t = now(), I = o.I != null ? o.I : 12;
    // control-room cabinet
    box(ctx, 300, 118, 206, 384, CAB, '#7d8496', 10, 2.5); line(ctx, 300, 372, 506, 372, '#c3c8d6', 1.5);
    // 24 V DC supply
    box(ctx, 326, 130, 152, 46, '#3f4a5c', null, 6); txt(ctx, '24 V DC', 402, 160, '#fff', 17, 'center'); dot(ctx, 345, 178, WP, 5); dot(ctx, 478, 160, WN, 5);
    // analog-input card with its 250 Ω resistor
    box(ctx, 344, 254, 120, 110, '#dfe9f6', '#5b7fc4', 8, 2); txt(ctx, 'AI', 356, 276, '#3a64c8', 16, 'left');
    ctx.fillStyle = '#fff'; ctx.fillRect(395, 278, 20, 54); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.strokeRect(395, 278, 20, 54); txt(ctx, '250 Ω', 390, 312, INK, 13, 'right');
    // wires (behind the junction box)
    poly(ctx, [...PLUS.slice(0, 3), [112, 312]], WP, 3); poly(ctx, MINUS.slice(0, 4), WN, 3); poly(ctx, MINUS.slice(3), WN, 3);
    ctx.fillStyle = '#fff'; ctx.fillRect(397, 280, 16, 50); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.strokeRect(395, 278, 20, 54);
    // junction box on the field pair
    box(ctx, 200, 198, 62, 58, '#c9cfdc', DARK, 6, 2.5); [214, 240].forEach(y => { dot(ctx, 216, y, '#7d8496', 4); dot(ctx, 246, y, '#7d8496', 4); });
    // field: pipe, sensor, transmitter
    pipeRun(ctx); if (o.press) ptx(ctx); else rtd(ctx); head(ctx, o.disp || '');
    // conventional current: out of the supply's +, through the transmitter, back through the 250 Ω to the supply's −
    if (I > 0) { const sp = 7 * I; dots(ctx, PLUS, sp, '#ff9f43'); dots(ctx, MINUS, sp, '#ff9f43'); }
    // DCS screen with the current bar (scale 0…22 mA, marks at 4 and 20)
    box(ctx, 316, 382, 176, 110, '#10233f', '#5d6475', 8, 2);
    const Y = m => 478 - m / 22 * 84, bv = I > 0 ? clamp(I + 0.12 * Math.sin(t * 1.3) + 0.06 * Math.sin(t * 3.1 + 1), 0, 22) : 0;
    ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(336, Y(22), 30, 84); ctx.fillStyle = '#5fd0a0'; ctx.fillRect(336, Y(bv), 30, 478 - Y(bv));
    [4, 20].forEach(m => { line(ctx, 330, Y(m), 372, Y(m), '#ffd27f', 1.5); txt(ctx, String(m), 376, Y(m) + 5, '#c9d3e6', 12); });
    txt(ctx, 'mA', 351, 490, '#c9d3e6', 11, 'center');
    if (o.ro != null) txt(ctx, o.ro, 446, 446, '#7fe0a0', 22, 'center'); else { ctx.strokeStyle = '#7fe0a0'; ctx.lineWidth = 2; ctx.beginPath();
      for (let k = 0; k <= 40; k++) { const px = 404 + k * 2.1, py = 440 - (I > 0 ? 10 * Math.sin((k * 0.25) + t * 1.2) * Math.sin(k * 0.11 + 0.5) : 0); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
    tag(ctx, 'junction box', 231, 198, 186, 146, 'l', 110); tag(ctx, o.press ? 'pressure transmitter' : 'transmitter', 86, 330, 30, 268, 'r', 74);
    if (!o.press) tag(ctx, 'RTD', 130, 458, 92, 504, 'l', 70); tag(ctx, 'DCS', 492, 420, 518, 470, 'r', 60); };

  /* ---- a round dial gauge: needle at v on a min…max scale (sweep 270°), numbered ticks ---- */
  const dial = (ctx, x, y, R, min, max, v, nums, unit) => { circ(ctx, x, y, R, '#fff', DARK, 4); const A = f => Math.PI * 0.75 + f * Math.PI * 1.5;
    for (let k = 0; k <= 20; k++) { const a = A(k / 20), r0 = k % 5 ? R - 10 : R - 18; line(ctx, x + r0 * Math.cos(a), y + r0 * Math.sin(a), x + (R - 4) * Math.cos(a), y + (R - 4) * Math.sin(a), DARK, k % 5 ? 1.5 : 2.5); }
    nums.forEach(n => { const a = A((n - min) / (max - min)); txt(ctx, String(n), x + (R - 34) * Math.cos(a), y + (R - 34) * Math.sin(a) + 5, SOFT, 14, 'center'); });
    txt(ctx, unit, x, y + R * 0.55, INK, 18, 'center');
    const a = A(clamp((v - min) / (max - min), 0, 1)); line(ctx, x, y, x + (R - 14) * Math.cos(a), y + (R - 14) * Math.sin(a), RED, 4); dot(ctx, x, y, INK, 6); };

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
  // R1: Pt100 at 100 °C; an ohmmeter dial follows the slider
  const r1 = (ctx, v) => { loop(ctx, { disp:'100.0 °C' }); data(ctx, ['R₀ = 100 Ω', 'α = 0.00385 /°C', 'T = 100 °C']); dial(ctx, 790, 400, 92, 100, 200, v, [100, 125, 150, 175, 200], 'Ω'); };
  // R2: 119.25 Ω measured; a thermometer fills to the slider value
  const r2 = (ctx, v) => { loop(ctx, { disp:'119.25 Ω' }); data(ctx, ['R = 119.25 Ω', 'R₀ = 100 Ω', 'α = 0.00385 /°C']);
    const x = 820, yb = 470, top = 230, Y = c => yb - 22 - c / 150 * (yb - 22 - top - 10);
    box(ctx, x - 11, top, 22, yb - top, '#fff', DARK, 11, 2); circ(ctx, x, yb + 4, 18, RED, DARK, 2);
    const c = clamp(v, 0, 150); ctx.fillStyle = RED; ctx.fillRect(x - 5, Y(c), 10, yb - Y(c));
    for (let k = 0; k <= 150; k += 10) line(ctx, x + 11, Y(k), x + (k % 50 ? 18 : 24), Y(k), DARK, k % 50 ? 1.5 : 2.5);
    [0, 50, 100, 150].forEach(k => txt(ctx, k + ' °C', x + 30, Y(k) + 5, SOFT, 14)); };
  // R3: 2-wire connection with a 0.5 Ω resistance in each lead; the arrow shows the reading's error set on the slider
  const r3 = (ctx, v) => { loop(ctx, { disp:'Pt100' }); data(ctx, ['R₀ = 100 Ω', 'α = 0.00385 /°C'], 530, 228);
    const y1 = 312, y2 = 372, x0 = 580, x1 = 900;
    box(ctx, 530, 298, 56, 90, '#dfe3ec', DARK, 10, 2.5); tag(ctx, 'transmitter', 558, 388, 558, 410, 'r', 90);
    poly(ctx, [[586, y1], [x1, y1], [x1, 322]], WP, 3); poly(ctx, [[586, y2], [x1, y2], [x1, 362]], WN, 3);
    [[700, y1], [700, y2]].forEach(([x, y]) => { box(ctx, x - 26, y - 10, 52, 20, '#fff', INK, 3, 2); txt(ctx, '0.5 Ω', x, y - 16, INK, 14, 'center'); });
    ctx.fillStyle = '#fff3d6'; ctx.fillRect(x1 - 11, 322, 22, 40); ctx.strokeStyle = '#c8742c'; ctx.lineWidth = 2.5; ctx.strokeRect(x1 - 11, 322, 22, 40); txt(ctx, 'Pt100', x1 - 16, 347, INK, 14, 'right');
    dots(ctx, [[586, y1], [x1, y1], [x1, y2], [586, y2]], 60, '#ff9f43', 36, 3);
    // error arrow on a short temperature strip: the true temperature at the left end
    const sx = 600, sw = 300, ys = 470; line(ctx, sx, ys, sx + sw, ys, DARK, 2); for (let k = 0; k <= 10; k++) line(ctx, sx + k * sw / 10, ys - (k % 5 ? 5 : 9), sx + k * sw / 10, ys + (k % 5 ? 5 : 9), DARK, 1.5);
    txt(ctx, '0', sx, ys + 24, SOFT, 13, 'center'); txt(ctx, '10 °C', sx + sw, ys + 24, SOFT, 13, 'center');
    dot(ctx, sx, ys, GRN, 6); const L = clamp(v, 0, 10) / 10 * sw; if (L > 3) arrow(ctx, sx, ys - 16, sx + L, ys - 16, RED, 3);
    word(ctx, 'true temperature', sx + 40, ys - 30, GRN, 14, 140); };
  // R4: 2-, 3- and 4-wire connections, each lead with a small resistance r; current dots run in the current-carrying leads
  const r4 = ctx => { const t = now();
    const rows = [['2-wire', 150], ['3-wire', 270], ['4-wire', 390]];
    rows.forEach(([key, y0], ri) => { const n = ri + 2, ys = [...Array(n)].map((q, i) => y0 + 14 + i * (n === 2 ? 52 : n === 3 ? 30 : 22)), xr = 440;
      box(ctx, 34, y0, 74, 92, '#dfe3ec', DARK, 10, 2.5); word(ctx, key, 71, y0 + 52, INK, 15, 66);
      // the RTD at the right: two leads land on its top end, the others on its bottom end
      const top = y0 + 10, bot = y0 + 82; ctx.fillStyle = '#fff3d6'; ctx.fillRect(xr + 12, top + 14, 20, bot - top - 28); ctx.strokeStyle = '#c8742c'; ctx.lineWidth = 2.5; ctx.strokeRect(xr + 12, top + 14, 20, bot - top - 28);
      line(ctx, xr + 22, top, xr + 22, top + 14, INK, 2.5); line(ctx, xr + 22, bot - 14, xr + 22, bot, INK, 2.5);
      const nTop = n === 2 ? 1 : n === 3 ? 1 : 2;
      ys.forEach((y, i) => { const toTop = i < nTop, ye = toTop ? top : bot, col = toTop ? WP : WN; poly(ctx, [[108, y], [xr + 22 - (i % 2 ? 8 : 0), y], [xr + 22 - (i % 2 ? 8 : 0), ye], [xr + 22, ye]], col, 2.5);
        box(ctx, 230 + i * 24, y - 7, 34, 14, '#fff', INK, 3, 1.5); txt(ctx, 'r', 247 + i * 24, y + 5, INK, 12, 'center'); });
      // current enters on the first lead and returns on the last; sense leads carry (almost) none
      const yF = ys[0], yL = ys[n - 1], xL = xr + 22 - ((n - 1) % 2 ? 8 : 0);
      dots(ctx, [[108, yF], [xr + 22, yF], [xr + 22, top], [xr + 22, bot], [xL, bot], [xL, yL], [108, yL]], 55, '#ff9f43', 40, 3); });
    // the RTD tip warms in every row (same gentle 3 s glow)
    const g = 0.15 + 0.12 * Math.sin(t * TAU / 3); rows.forEach(([, y0]) => { ctx.fillStyle = 'rgba(230,110,40,' + g.toFixed(2) + ')'; U.rr(ctx, 448, y0 + 20, 28, 52, 8); ctx.fill(); });
    tag(ctx, 'RTD', 474, 190, 482, 132, 'l', 60); };
  // R5: a pressure loop at 12 mA; a pressure gauge follows the slider
  const r5 = (ctx, v) => { loop(ctx, { I:12, disp:'12.00 mA', ro:'12.0 mA', press:true }); data(ctx, ['LRV: 0 bar = 4 mA', 'URV: 16 bar = 20 mA']); dial(ctx, 790, 400, 92, 0, 16, v, [0, 4, 8, 12, 16], 'bar'); };
  // R6: the DCS reads 0 mA; no current moves (the given reading), the process still flows
  const r6 = ctx => loop(ctx, { I:0, disp:'', ro:'0.0 mA', press:true });
  // R7: 20 mA through the 250 Ω input resistor; a voltmeter across it follows the slider
  const r7 = (ctx, v) => { loop(ctx, { I:20, disp:'20.00 mA', ro:'20.0 mA' }); data(ctx, ['I = 20 mA', 'R = 250 Ω']);
    poly(ctx, [[415, 286], [540, 286], [540, 372], [700, 372]], '#7b6aa8', 2); poly(ctx, [[415, 326], [522, 326], [522, 428], [700, 428]], '#7b6aa8', 2);
    dial(ctx, 790, 400, 92, 0, 10, v, [0, 5, 10], 'V'); };
  // R8: three places that need a temperature measurement; each has an empty port marked '?'
  const r8 = ctx => { const t = now();
    // crude-oil storage tank (cut open), liquid surface rippling
    box(ctx, 40, 140, 170, 150, '#dfe3ec', DARK, 6, 2.5); ctx.save(); ctx.beginPath(); ctx.rect(42, 142, 166, 146); ctx.clip(); ctx.fillStyle = '#5a4630'; ctx.beginPath(); ctx.moveTo(42, 290);
    for (let x = 42; x <= 210; x += 6) ctx.lineTo(x, 190 + 3 * Math.sin(x * 0.07 + t * 1.6)); ctx.lineTo(210, 290); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.moveTo(34, 142); ctx.lineTo(125, 118); ctx.lineTo(216, 142); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    box(ctx, 210, 236, 22, 18, '#fff', DARK, 3, 2); txt(ctx, '?', 221, 251, VIO, 15, 'center'); word(ctx, 'crude-oil tank', 125, 312, INK, 15, 200);
    // dairy pipe: polished stainless with a clamp, milk flowing
    ctx.fillStyle = '#e8ecf2'; ctx.fillRect(40, 352, 200, 40); line(ctx, 40, 352, 240, 352, STEEL, 3); line(ctx, 40, 392, 240, 392, STEEL, 3);
    ctx.save(); ctx.beginPath(); ctx.rect(40, 355, 200, 34); ctx.clip(); ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 36; line(ctx, 40, 372, 240, 372, '#ffffff', 6); ctx.setLineDash([]); ctx.restore();
    box(ctx, 128, 340, 24, 12, '#fff', DARK, 3, 2); txt(ctx, '?', 140, 336, VIO, 15, 'center'); circ(ctx, 92, 372, 23, null, STEEL, 3); word(ctx, 'dairy pipe', 140, 418, INK, 15, 200);
    // hazardous area: a solvent pump skid with drifting vapour and the Ex warning triangle
    const hx = 330; box(ctx, hx, 340, 120, 52, '#d6dbe6', DARK, 8, 2.5); circ(ctx, hx + 36, 366, 18, '#aab1c1', DARK, 2);
    for (let k = 0; k < 4; k++) { const a = t * 2 + k * TAU / 4; line(ctx, hx + 36, 366, hx + 36 + 13 * Math.cos(a), 366 + 13 * Math.sin(a), DARK, 2); }
    box(ctx, hx + 84, 330, 22, 12, '#fff', DARK, 3, 2); txt(ctx, '?', hx + 95, 326, VIO, 15, 'center');
    for (let k = 0; k < 5; k++) { const f = (t * 0.18 + k / 5) % 1; ctx.fillStyle = 'rgba(160,200,120,' + (0.4 * (1 - f)).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(hx + 20 + k * 20 + 8 * Math.sin(t + k), 330 - f * 120, 8 + 10 * f, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.moveTo(390, 150); ctx.lineTo(440, 236); ctx.lineTo(340, 236); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, 'Ex', 390, 222, INK, 24, 'center'); word(ctx, 'hazardous area', hx + 60, 418, INK, 15, 200);
  };

  /* ================= H107 · Instrument loop: RTD & 4–20 mA ================= */
  G('w-chip')('H107', 'hsloop', '🎚️', 'Instrument Loop: RTD & 4–20 mA', 'R = R₀(1 + αT) and the 4–20 mA Current Loop',
    'Factories measure temperature with <b>RTDs</b>: a thin platinum wire whose resistance rises steadily with temperature, <b>R = R₀(1 + αT)</b> with α = 0.00385 per °C. A <b>Pt100</b> has R₀ = 100 Ω at 0 °C (a Pt1000 has 1000 Ω, so at 25 °C it reads 1000 × 1.09625 = 1096.25 Ω). The wires to the RTD add their own resistance: with <b>2 wires</b> it is read as extra temperature, so plants use <b>3- or 4-wire</b> connections that measure or bypass the leads. A <b>2-wire transmitter</b> powered from <b>24 V DC</b> turns the reading into a current from <b>4 mA</b> (bottom of the range) to <b>20 mA</b> (top), sent through a junction box to the DCS or PLC analog input, which reads it as a voltage across a <b>250 Ω</b> resistor (1–5 V). A current is the same everywhere in a series loop, so long cables do not change it, and the <b>live zero</b> of 4 mA means 0 mA can only be a fault.',
    'R = R₀(1 + αT)      T = (R ÷ R₀ − 1) ÷ α      ΔT = lead resistance ÷ (R₀α)      I = 4 + 16 × (value − LRV) ÷ (URV − LRV)      V = IR',
    'Use R = R₀(1 + αT) with α = 0.00385 per °C (R₀ = 100 Ω for a Pt100). In the loop 4 mA is the bottom of the range and 20 mA the top, a span of 16 mA. Change mA into A (÷ 1000) before using V = IR.',
    'With a multimeter on its 200 Ω range, measure a 100 Ω resistor first through two short wires and then through two long, thin wires: the extra ohms are the lead resistance that a 2-wire RTD would read as extra temperature. Then warm the resistor in your hand and watch the reading change a little.',
    [ pic('Pt100 at 100 °C', 'A <b>Pt100</b> RTD has <b>R₀ = 100 Ω</b> at 0 °C, and its resistance rises with <b>α = 0.00385 /°C</b>. Set its resistance at <b>100 °C</b>.', 138.5, [100, 200, 0.5, 'resistance (Ω)'],
        'R = R₀(1 + αT) = 100 × (1 + 0.00385 × 100) = 100 × 1.385 = 138.5 Ω. Every °C adds 100 × 0.00385 = 0.385 Ω.', r1),
      pic('Read the temperature', 'The transmitter measures <b>119.25 Ω</b> across the <b>Pt100</b> (R₀ = 100 Ω, α = 0.00385 /°C). Set the process temperature.', 50, [0, 150, 1, 'temperature (°C)'],
        'T = (R ÷ R₀ − 1) ÷ α = (119.25 ÷ 100 − 1) ÷ 0.00385 = 0.1925 ÷ 0.00385 = 50 °C.', r2),
      pic('2-wire lead error', 'A <b>Pt100</b> is connected with <b>2 wires</b>, and each wire has <b>0.5 Ω</b>. The transmitter counts both wires as part of the RTD. How many °C too high does it read? (R₀ = 100 Ω, α = 0.00385 /°C)', 2.6, [0, 10, 0.1, 'error (°C)'],
        'The two leads add 2 × 0.5 = 1 Ω. A Pt100 changes by R₀α = 100 × 0.00385 = 0.385 Ω per °C, so the reading is 1 ÷ 0.385 ≈ 2.6 °C too high.', r3),
      chp('Why 3 or 4 wires?', 'Plants connect RTDs with <b>3 wires</b> or <b>4 wires</b> instead of 2. How does that remove the lead-resistance error?', ['Thicker wires have no resistance', 'Extra wires let it cancel the leads', 'More wires make the RTD more sensitive', 'More wires double the loop current'], 2,
        'In a 4-wire connection two wires carry the current and two others sense the voltage right at the RTD; almost no current flows in those, so their resistance drops no voltage. A 3-wire connection measures one lead and subtracts it, assuming the leads are equal.', r4),
      pic('4–20 mA scaling', 'A pressure transmitter is ranged <b>0 bar = 4 mA</b> (LRV) to <b>16 bar = 20 mA</b> (URV). The DCS reads <b>12 mA</b>. Set the pressure.', 8, [0, 16, 0.5, 'pressure (bar)'],
        'The span is 20 − 4 = 16 mA for 16 bar. Pressure = (12 − 4) ÷ 16 × 16 = 8 bar. Check: I = 4 + 16 × 8 ÷ 16 = 12 mA.', r5),
      chp('Live zero', 'On a 4–20 mA pressure loop the DCS analog input suddenly reads <b>0 mA</b>. What does that tell the operator?', ['Broken wire or lost power: a fault', 'The pressure has fallen to 0 bar', 'The pressure is below 0 bar (vacuum)', 'The transmitter is in test mode'], 1,
        'The bottom of the range is 4 mA, not 0 mA, and this live zero also keeps the 2-wire transmitter powered. A real 0 bar gives 4 mA, so 0 mA means no current at all: a broken wire, a blown fuse or a dead supply.', r6),
      pic('Voltage at the input', 'The DCS analog input turns the loop current into a voltage across a <b>250 Ω</b> resistor. Set the voltage when the current is <b>20 mA</b>.', 5, [0, 10, 0.1, 'voltage (V)'],
        'V = IR = 0.020 × 250 = 5 V. At 4 mA it is 0.004 × 250 = 1 V, so 4–20 mA becomes 1–5 V at the card.', r7),
      chp('Pick the RTD', 'Choose the RTD style for each place: a <b>crude-oil tank</b>, a <b>dairy pipe</b> in a food plant, and a pump in a <b>hazardous area</b> where flammable vapour may be present.', ['Tank: sanitary; dairy: insertion; hazard: Ex d', 'Tank: insertion; dairy: Ex d; hazard: sanitary', 'Tank: insertion; dairy: sanitary; hazard: Ex d', 'Tank: surface; dairy: sanitary; hazard: insertion'], 3,
        'A tank needs an insertion RTD in a thermowell that reaches into the liquid. A food plant needs a sanitary RTD with smooth, crevice-free fittings that can be cleaned. In a hazardous area a flameproof Ex d housing keeps any spark inside.', r8) ]);
})();
