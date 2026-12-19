/* ================= HIGH SCHOOL · Physics: thermistors and varistors (syllabus topic H79) =================
   Eight rounds: pick the PTC symbol, a PTC sensor's linear rise R = R₀(1 + αΔT), an NTC divider read from an R–T graph,
   an NTC inrush limiter on mains, what a tripped polyfuse does, where a varistor goes, a varistor's mains rating and
   the energy it soaks up from a surge (E = V I t). Placed in Physics · Electricity right after Component Workbench.
   Motion runs on the shared clock ANIM_NOW() and never depends on whether the slider value is right. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Electronics';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, E_COL = '#3a64c8', HEAT = '#e8743c';
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // dots spaced sp along the polyline pts, shifted by off px in the direction of travel (electrons in a wire)
  const pathDots = (ctx, pts, off, col = E_COL, sp = 26, a = 1, R = 4) => { const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l, pts[i - 1], pts[i]]); L += l; }
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
    for (let s = ((off % sp) + sp) % sp + 4; s < L - 4; s += sp) { const g = seg.find(q => s <= q[0] + q[1]) || seg[seg.length - 1], f = (s - g[0]) / g[1];
      ctx.beginPath(); ctx.arc(g[2][0] + (g[3][0] - g[2][0]) * f, g[2][1] + (g[3][1] - g[2][1]) * f, R, 0, 7); ctx.fill(); }
    ctx.restore(); };
  // a point a fraction u along a polyline
  const along = (pts, u) => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l, pts[i - 1], pts[i]]); L += l; }
    const s = Math.max(0, Math.min(1, u)) * L, g = seg.find(q => s <= q[0] + q[1]) || seg[seg.length - 1], f = g[1] ? (s - g[0]) / g[1] : 0;
    return [g[2][0] + (g[3][0] - g[2][0]) * f, g[2][1] + (g[3][1] - g[2][1]) * f, Math.atan2(g[3][1] - g[2][1], g[3][0] - g[2][0])]; };
  // wavy heat lines rising above (x, y); k (0–1) sets how strong they are
  const shimmer = (ctx, x, y, k = 1, n = 3, gap = 16) => { if (k <= 0.02) return; const t = now();
    for (let i = 0; i < n; i++) { const u = (t * 0.45 + i / n) % 1, yy = y - 6 - u * 46, xx = x + (i - (n - 1) / 2) * gap, a = k * (t > 0 ? Math.sin(Math.PI * u) : 0.8);
      ctx.strokeStyle = 'rgba(232,116,60,' + (0.85 * a).toFixed(2) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xx, yy + 10);
      ctx.quadraticCurveTo(xx + 6, yy + 5, xx, yy); ctx.quadraticCurveTo(xx - 6, yy - 5, xx, yy - 10); ctx.stroke(); } };
  /* ---- text that shrinks to fit a width ---- */
  const fit = (ctx, s, x, y, maxW, o) => { let size = o.size || 18; ctx.save(); for (; size > 11; size--) { ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; if (ctx.measureText(s).width <= maxW) break; } ctx.restore(); U.text(ctx, s, x, y, Object.assign({}, o, { size })); };
  // one line if it fits, otherwise two lines, shrinking the font as needed
  const wrap2 = (ctx, s, x, yMid, maxW, o) => { const words = s.split(' ');
    for (let size = o.size || 20; size >= 12; size--) { ctx.save(); ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; const w = q => ctx.measureText(q).width;
      if (w(s) <= maxW) { ctx.restore(); U.text(ctx, s, x, yMid + size * 0.35, Object.assign({}, o, { size })); return; }
      if (size <= 17 && words.length > 1) { let best = null; for (let i = 1; i < words.length; i++) { const a = words.slice(0, i).join(' '), b = words.slice(i).join(' '), m = Math.max(w(a), w(b)); if (m <= maxW && (!best || m < best[2])) best = [a, b, m]; }
        if (best) { ctx.restore(); U.text(ctx, best[0], x, yMid - size * 0.25, Object.assign({}, o, { size })); U.text(ctx, best[1], x, yMid + size * 0.95, Object.assign({}, o, { size })); return; } }
      ctx.restore(); }
    fit(ctx, s, x, yMid + 4, maxW, Object.assign({}, o, { size:12 })); };

  /* ---- four choices in a column on the right, picture on the left ---- */
  const side = (ctx, list, sel) => list.forEach((o, i) => { const on = sel === i + 1, y = 96 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 540, y, 390, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
    U.text(ctx, 'ABCD'[i], 562, y + 46, { size:22, color: on ? '#fff' : VIO }); wrap2(ctx, T(o), 596, y + 37, 318, { size:20, color: on ? '#fff' : INK }); });
  const chp = (t, m, opts, k, why, draw) => Object.assign(ch(t, m, opts, k, why), { _d:(ctx, v, r, p) => { draw(ctx); side(ctx, opts, p.o); } });

  /* ---- schematic symbols, drawn along the wire from (x1, y1) to (x2, y2) ---- */
  const stroke = (ctx, col = INK, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; };
  const box = ctx => { ctx.fillStyle = '#fff'; ctx.fillRect(-26, -11, 52, 22); ctx.strokeRect(-26, -11, 52, 22); };
  // a thermistor or varistor: the resistor box crossed by a bent line (a short flat foot, then a slope)
  const bent = ctx => { ctx.beginPath(); ctx.moveTo(-42, 21); ctx.lineTo(-30, 21); ctx.lineTo(30, -21); ctx.stroke(); };
  const BODY = {
    R: ctx => { box(ctx); return 26; },
    TH: ctx => { box(ctx); stroke(ctx, INK, 2.5); bent(ctx); stroke(ctx); return 26; },
    F: ctx => { ctx.fillStyle = '#fff'; ctx.fillRect(-22, -9, 44, 18); ctx.strokeRect(-22, -9, 44, 18); stroke(ctx, INK, 2); ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.stroke(); stroke(ctx); return 22; },
    C: ctx => { line(ctx, -7, -22, -7, 22, INK, 4); line(ctx, 7, -22, 7, 22, INK, 4); return 7; } };
  const comp = (ctx, kind, x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); ctx.save(); ctx.translate((x1 + x2) / 2, (y1 + y2) / 2); ctx.rotate(a); stroke(ctx);
    const s = BODY[kind](ctx); stroke(ctx); ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(-s, 0); ctx.moveTo(s, 0); ctx.lineTo(L / 2, 0); ctx.stroke(); ctx.restore(); };
  const wire = (ctx, pts, col = INK, lw = 3) => { stroke(ctx, col, lw); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const mark = (ctx, s, x, y, col = INK, size = 18) => txt(ctx, s, x, y, col, size, 'center');   // the +t°, −t° or U beside a symbol
  // an AC source: circle with a sine inside
  const acSrc = (ctx, x, y, r = 30) => { stroke(ctx); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath();
    for (let k = -18; k <= 18; k++) ctx.lineTo(x + k * r / 30, y - 10 * r / 30 * Math.sin(k / 18 * Math.PI)); ctx.stroke(); };
  const card = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#c9bff0'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- R1: four symbols in lettered tiles; electrons drift through each at the same speed ---- */
  const symbols = ctx => { const cells = [[150, 200, '−t°'], [390, 200, ''], [150, 385, 'U'], [390, 385, '+t°']], o = now() * 30;
    cells.forEach(([x, y, m], i) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 105, y - 84, 210, 158, 16); ctx.fill(); ctx.strokeStyle = '#c9bff0'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], x - 90, y - 54, { size:22, color:VIO }); comp(ctx, m ? 'TH' : 'R', x - 80, y + 4, x + 80, y + 4); if (m) mark(ctx, m, x + 44, y + 44, INK, 20);
      pathDots(ctx, [[x - 80, y + 4], [x - 28, y + 4]], o, E_COL, 22); pathDots(ctx, [[x + 28, y + 4], [x + 80, y + 4]], o, E_COL, 22); }); };

  /* ---- R2: a PTC sensor probe in hot water, wired to an ohmmeter that shows the slider value ---- */
  const BUB = [[0.1, 0.0], [0.35, 0.4], [0.6, 0.15], [0.8, 0.7], [0.48, 0.85], [0.22, 0.55]];
  const ptcBath = (ctx, v) => { const t = now(), bx = 90, by = 250, bw = 200, bh = 170;
    // hot plate
    const glow = 0.55 + 0.25 * Math.sin(t * 1.2); ctx.fillStyle = '#5d6475'; U.rr(ctx, bx - 20, by + bh + 4, bw + 40, 26, 8); ctx.fill();
    ctx.fillStyle = 'rgba(232,90,40,' + glow.toFixed(2) + ')'; U.rr(ctx, bx - 4, by + bh + 2, bw + 8, 8, 4); ctx.fill();
    // water and glass
    ctx.fillStyle = 'rgba(120,180,240,.45)'; ctx.fillRect(bx, by + 40, bw, bh - 40);
    for (const [fx, ph] of BUB) { const u = (t * 0.35 + ph) % 1; dot(ctx, bx + 14 + fx * (bw - 28) + 3 * Math.sin(t * 3 + ph * 9), by + bh - 8 - u * (bh - 56), 'rgba(255,255,255,.8)', 3 + 2 * u); }
    stroke(ctx, '#7d8496', 4); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
    shimmer(ctx, bx + bw / 2 - 30, by + 30, 1, 3, 30);
    // thermometer at 70 °C (given)
    const tx = bx + 40, t0 = by - 40, t1 = by + bh - 20; ctx.fillStyle = '#fff'; U.rr(ctx, tx - 7, t0, 14, t1 - t0, 7); ctx.fill(); stroke(ctx, '#7d8496', 2); ctx.stroke();
    const lev = t1 - (t1 - t0 - 20) * 0.7; ctx.fillStyle = RED; ctx.fillRect(tx - 3, lev, 6, t1 - lev); dot(ctx, tx, t1 + 4, RED, 10);
    txt(ctx, '70 °C', tx - 14, t0 - 10, RED, 18);
    // probe: a sheath with the sensor tip, leads to the meter
    const px = bx + 130; stroke(ctx, '#9aa1b2', 10); ctx.beginPath(); ctx.moveTo(px, by - 60); ctx.lineTo(px, by + bh - 30); ctx.stroke(); dot(ctx, px, by + bh - 30, '#2b2b2b', 9);
    const mx = 470, my = 330, leads = [[px - 4, by - 60], [px - 4, by - 100], [mx - 30, by - 100], [mx - 30, my - 50]], back = [[mx + 30, my - 50], [mx + 30, by - 120], [px + 4, by - 120], [px + 4, by - 60]];
    wire(ctx, leads, '#c0392b', 3); wire(ctx, back, '#2b2b2b', 3); pathDots(ctx, back, t * 26, E_COL, 26); pathDots(ctx, leads, t * 26, E_COL, 26);
    ctx.fillStyle = '#ffd23f'; U.rr(ctx, mx - 70, my - 50, 140, 150, 16); ctx.fill(); stroke(ctx, '#8a6d00', 3); ctx.stroke();
    ctx.fillStyle = '#10233f'; U.rr(ctx, mx - 54, my - 34, 108, 48, 8); ctx.fill(); txt(ctx, fmt(v) + ' Ω', mx, my - 2, '#7fe0a0', 22, 'center'); txt(ctx, 'Ω', mx, my + 70, '#5c4a00', 30, 'center');
    // given data
    card(ctx, 600, 230, 330, 150); txt(ctx, 'PTC', 620, 262, VIO, 20); txt(ctx, 'R₀ = 100 Ω  (20 °C)', 620, 300, INK, 19); txt(ctx, 'α = 0.004 /°C', 620, 336, INK, 19); txt(ctx, T('water') + ': 70 °C', 620, 368, BLU, 17); };

  /* ---- R3: NTC R–T graph with labelled points, a marker looping along it, and the divider with a voltmeter ---- */
  const ntcR = T => 10 * Math.exp(3950 * (1 / (T + 273.15) - 1 / 298.15));
  const PTS = [[0, '33'], [25, '10'], [50, '3.6'], [75, '1.5'], [100, '0.7']];
  const ntcDiv = (ctx, v) => { const t = now(), gx = 70, gy = 440, gw = 300, gh = 290, X = T => gx + T / 100 * gw, Y = R => gy - R / 35 * gh;
    line(ctx, gx, gy, gx + gw + 10, gy, SOFT, 2); line(ctx, gx, gy, gx, gy - gh - 10, SOFT, 2);
    [0, 25, 50, 75, 100].forEach(T => { txt(ctx, String(T), X(T), gy + 20, SOFT, 13, 'center'); if (T) line(ctx, X(T), gy, X(T), gy - gh, 'rgba(120,110,160,.18)', 1); });
    [10, 20, 30].forEach(R => { txt(ctx, String(R), gx - 8, Y(R) + 5, SOFT, 13, 'right'); line(ctx, gx, Y(R), gx + gw, Y(R), 'rgba(120,110,160,.18)', 1); });
    txt(ctx, T('temperature (°C)'), gx + gw / 2, gy + 44, SOFT, 14, 'center'); txt(ctx, 'R (kΩ)', gx - 10, gy - gh - 18, SOFT, 14);
    stroke(ctx, BLU, 3); ctx.beginPath(); for (let T = 0; T <= 100; T += 2) { const px = X(T), py = Y(ntcR(T)); T ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    PTS.forEach(([T, s]) => { dot(ctx, X(T), Y(ntcR(T)), BLU, 5); txt(ctx, s, X(T) + 8, Y(ntcR(T)) - 10, BLU, 15); });
    // marker sweeping 0 → 100 °C → 0 on its own 10 s loop
    { const Tm = 50 - 50 * Math.cos(TAU * t / 10), mx = X(Tm), my = Y(ntcR(Tm)); ctx.setLineDash([5, 5]); line(ctx, mx, my, mx, gy, 'rgba(232,116,60,.7)', 2); ctx.setLineDash([]); dot(ctx, mx, my, ORG, 8); }
    txt(ctx, 'NTC', gx + gw - 40, gy - gh + 10, BLU, 18);
    // divider: +12 V, 2.4 kΩ on top, NTC below, 0 V
    const x = 500, yt = 150, ym = 300, yb = 450;
    line(ctx, x - 30, yt, x + 30, yt, INK, 3); line(ctx, x - 30, yb, x + 30, yb, INK, 3); txt(ctx, '+12 V', x - 40, yt + 6, RED, 18, 'right'); txt(ctx, '0 V', x - 40, yb + 6, BLU, 18, 'right');
    comp(ctx, 'R', x, yt, x, ym); txt(ctx, '2.4 kΩ', x - 24, (yt + ym) / 2 + 6, INK, 17, 'right');
    comp(ctx, 'TH', x, ym, x, yb); mark(ctx, '−t°', x + 46, (ym + yb) / 2 - 24, INK, 18); txt(ctx, '50 °C', x - 24, (ym + yb) / 2 + 6, HEAT, 17, 'right'); dot(ctx, x, ym, INK, 6);
    shimmer(ctx, x + 40, (ym + yb) / 2 + 40, 0.7, 2, 14);
    { const o = t * 22; pathDots(ctx, [[x, yb], [x, (ym + yb) / 2 + 28]], o); pathDots(ctx, [[x, (ym + yb) / 2 - 28], [x, ym], [x, (yt + ym) / 2 + 28]], o); pathDots(ctx, [[x, (yt + ym) / 2 - 28], [x, yt]], o); }
    // voltmeter across the thermistor, needle follows the slider (0–12 V)
    const vx = 800, vy = 360, r = 64; wire(ctx, [[x, ym], [vx, ym], [vx, vy - r]], INK, 2); wire(ctx, [[x, yb], [vx, yb], [vx, vy + r]], INK, 2); dot(ctx, x, yb, INK, 6);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(vx, vy, r, 0, 7); ctx.fill(); stroke(ctx); ctx.stroke();
    const a0 = Math.PI * 1.15, span = Math.PI * 0.7; ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(vx, vy + 12, 44, a0, a0 + span); ctx.stroke();
    for (let k = 0; k <= 12; k += 3) { const an = a0 + k / 12 * span; line(ctx, vx + 40 * Math.cos(an), vy + 12 + 40 * Math.sin(an), vx + 48 * Math.cos(an), vy + 12 + 48 * Math.sin(an), SOFT, 2);
      txt(ctx, String(k), vx + 57 * Math.cos(an), vy + 17 + 57 * Math.sin(an), SOFT, 11, 'center'); }
    const an = a0 + Math.max(0, Math.min(12, v)) / 12 * span; line(ctx, vx, vy + 12, vx + 44 * Math.cos(an), vy + 12 + 44 * Math.sin(an), RED, 3); dot(ctx, vx, vy + 12, INK, 4);
    txt(ctx, 'V', vx, vy + 46, INK, 18, 'center'); };

  /* ---- R4: mains → cold NTC → a power supply's empty capacitor; electron speed follows the slider current ---- */
  const inrush = (ctx, v) => { const t = now(), xs = 80, yT = 200, yB = 400, xn = 250, xp = 430;
    // supply and its waveform
    acSrc(ctx, xs, (yT + yB) / 2, 32); fit(ctx, T('mains'), xs + 10, (yT + yB) / 2 + 56, 76, { size:15, color:SOFT }); txt(ctx, '230 V', xs + 10, (yT + yB) / 2 + 78, BLU, 17);
    wire(ctx, [[xs, (yT + yB) / 2 - 32], [xs, yT], [xn - 40, yT]]); comp(ctx, 'TH', xn - 40, yT, xn + 40, yT); wire(ctx, [[xn + 40, yT], [xp, yT]]);
    wire(ctx, [[xs, (yT + yB) / 2 + 32], [xs, yB], [xp, yB]]); mark(ctx, '−t°', xn + 46, yT + 42, INK, 18);
    // a gentle warm-up of the NTC on its own 7 s loop (heat shimmer grows, then fades)
    const ph = (t % 7) / 7, warm = t > 0 ? ease(ph / 0.6) * (1 - ease((ph - 0.85) / 0.15)) : 0;
    if (warm > 0.02) { ctx.fillStyle = 'rgba(232,116,60,' + (0.28 * warm).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(xn, yT, 52, 30, 0, 0, 7); ctx.fill(); comp(ctx, 'TH', xn - 40, yT, xn + 40, yT); }
    shimmer(ctx, xn - 6, yT - 26, warm, 3, 18);
    card(ctx, xn - 80, yT + 62, 160, 70); txt(ctx, T('cold') + ': 5 Ω', xn - 64, yT + 90, BLU, 17); txt(ctx, T('hot') + ': 0.5 Ω', xn - 64, yT + 118, HEAT, 17);
    // power supply box with its big smoothing capacitor
    ctx.fillStyle = '#eef1f7'; U.rr(ctx, xp, yT - 40, 200, yB - yT + 80, 16); ctx.fill(); stroke(ctx, '#7d8496', 2); ctx.stroke();
    fit(ctx, T('power supply'), xp + 100, yT - 12, 184, { size:15, color:SOFT, align:'center' });
    wire(ctx, [[xp, yT], [xp + 40, yT], [xp + 40, (yT + yB) / 2 - 30]]); wire(ctx, [[xp, yB], [xp + 40, yB], [xp + 40, (yT + yB) / 2 + 30]]); comp(ctx, 'C', xp + 40, (yT + yB) / 2 - 30, xp + 40, (yT + yB) / 2 + 30);
    fit(ctx, T('empty capacitor'), xp + 66, (yT + yB) / 2 + 6, 128, { size:14, color:INK });
    // electrons leave the capacitor's bottom plate side and flow round; speed ∝ slider current
    const o = t * 0.9 * Math.max(0, Math.min(200, v));
    pathDots(ctx, [[xp + 40, (yT + yB) / 2 + 30], [xp + 40, yB], [xs, yB], [xs, (yT + yB) / 2 + 32]], -o);
    pathDots(ctx, [[xs, (yT + yB) / 2 - 32], [xs, yT], [xn - 30, yT]], -o); pathDots(ctx, [[xn + 30, yT], [xp + 40, yT], [xp + 40, (yT + yB) / 2 - 30]], -o);
    // waveform card: the 230 V mains peaks at 325 V
    const wx = 660, wy = 260, ww = 260; card(ctx, wx - 10, wy - 50, ww + 20, 200); line(ctx, wx, wy + 50, wx + ww, wy + 50, SOFT, 1.5);
    stroke(ctx, BLU, 2.5); ctx.beginPath(); for (let k = 0; k <= 60; k++) { const px = wx + k / 60 * ww, py = wy + 50 - 70 * Math.sin(TAU * (k / 60 * 2) - t * 2); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    ctx.setLineDash([5, 5]); line(ctx, wx, wy - 20, wx + ww, wy - 20, 'rgba(192,57,43,.7)', 2); ctx.setLineDash([]);
    txt(ctx, T('peak') + ' 325 V', wx + ww, wy - 28, RED, 15, 'right'); txt(ctx, '230 V (rms)', wx + 4, wy + 140, SOFT, 14); };

  /* ---- R5: USB port → polyfuse → shorted gadget; as the polyfuse warms on its loop the charges slow down ---- */
  const polyfuse = ctx => { const t = now(), P = 8, p = t % P, xu = 70, yT = 180, yB = 400, xf = 230, xg = 370;
    // warmth w: 0 → 1 over 4 s, then held; the whole charge layer fades out and back in at the loop's seam
    const u = Math.min(1, p / 4), w = t > 0 ? ease(u) : 0, fade = t > 0 ? Math.min(1, p / 0.5, (P - p) / 0.8) : 1;
    const intW = 4 * (Math.pow(u, 3) - Math.pow(u, 4) / 2) + Math.max(0, p - 4), off = 70 * (p - 0.9 * intW);
    ctx.fillStyle = '#2f3542'; U.rr(ctx, xu - 40, yT - 20, 80, yB - yT + 40, 12); ctx.fill(); ctx.fillStyle = '#c4c9d4'; U.rr(ctx, xu - 16, (yT + yB) / 2 - 36, 32, 72, 4); ctx.fill();
    txt(ctx, T('USB port'), xu, yB + 50, SOFT, 15, 'center'); txt(ctx, '5 V', xu, yT - 30, RED, 17, 'center');
    wire(ctx, [[xu + 40, yT + 20], [xf - 40, yT + 20]]); comp(ctx, 'TH', xf - 40, yT + 20, xf + 40, yT + 20); wire(ctx, [[xf + 40, yT + 20], [xg, yT + 20], [xg, (yT + yB) / 2 - 30]]);
    wire(ctx, [[xu + 40, yB - 20], [xg, yB - 20], [xg, (yT + yB) / 2 + 30]]);
    if (w > 0.02) { ctx.fillStyle = 'rgba(232,116,60,' + (0.3 * w).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(xf, yT + 20, 52, 30, 0, 0, 7); ctx.fill(); comp(ctx, 'TH', xf - 40, yT + 20, xf + 40, yT + 20); }
    mark(ctx, '+t°', xf + 46, yT + 62, INK, 18); txt(ctx, T('polyfuse'), xf, yT - 24, VIO, 16, 'center'); shimmer(ctx, xf - 6, yT - 2, w, 3, 18);
    // gadget with a short across its terminals
    const ym = (yT + yB) / 2; ctx.fillStyle = '#eef1f7'; U.rr(ctx, xg - 40, ym - 44, 80, 88, 10); ctx.fill(); stroke(ctx, '#7d8496', 2); ctx.stroke();
    stroke(ctx, RED, 3); ctx.beginPath(); ctx.moveTo(xg, ym - 30); ctx.lineTo(xg - 14, ym - 14); ctx.lineTo(xg + 14, ym - 2); ctx.lineTo(xg - 14, ym + 12); ctx.lineTo(xg, ym + 30); ctx.stroke();
    fit(ctx, T('gadget'), xg + 50, ym - 8, 110, { size:15, color:SOFT }); fit(ctx, T('short circuit'), xg + 50, ym + 18, 110, { size:15, color:RED });
    const loopPts = [[xu + 40, yB - 20], [xg, yB - 20], [xg, (yT + yB) / 2 + 30], [xg, (yT + yB) / 2 - 30], [xg, yT + 20], [xf + 30, yT + 20]];
    pathDots(ctx, loopPts, off, E_COL, 26, fade); pathDots(ctx, [[xf - 30, yT + 20], [xu + 40, yT + 20]], off, E_COL, 26, fade);
    // inside the polyfuse body the charges crowd and crawl
    pathDots(ctx, [[xf + 26, yT + 20], [xf - 26, yT + 20]], off, '#7d4ad8', 13, fade, 3); };

  /* ---- R6: mains → fuse → TV; a spare varistor waits to be placed; a spike runs along the live wire to the TV ---- */
  const placeMov = ctx => { const t = now(), xs = 70, yT = 170, yB = 410, xf = 190, xtv = 390;
    acSrc(ctx, xs, (yT + yB) / 2, 30); fit(ctx, T('mains'), xs + 10, (yT + yB) / 2 + 54, 88, { size:15, color:SOFT });
    wire(ctx, [[xs, (yT + yB) / 2 - 30], [xs, yT], [xf - 40, yT]]); comp(ctx, 'F', xf - 40, yT, xf + 40, yT); wire(ctx, [[xf + 40, yT], [xtv, yT]]);
    wire(ctx, [[xs, (yT + yB) / 2 + 30], [xs, yB], [xtv, yB]]); txt(ctx, T('fuse'), xf, yT - 22, INK, 15, 'center');
    txt(ctx, T('live'), xs + 12, yT + 24, RED, 14); txt(ctx, T('neutral'), xs + 12, yB - 12, BLU, 14);
    // TV
    ctx.fillStyle = '#2f3542'; U.rr(ctx, xtv, yT - 20, 100, yB - yT + 40, 12); ctx.fill(); ctx.fillStyle = '#5a7fb8'; U.rr(ctx, xtv + 10, yT + 10, 80, yB - yT - 20, 6); ctx.fill();
    fit(ctx, T('TV'), xtv + 50, (yT + yB) / 2 + 8, 74, { size:20, color:'#fff', align:'center' });
    // mains electrons swaying back and forth (AC)
    const sw = 10 * Math.sin(t * 2.4); pathDots(ctx, [[xs, (yT + yB) / 2 - 30], [xs, yT], [xf - 26, yT]], sw); pathDots(ctx, [[xf + 26, yT], [xtv, yT]], sw); pathDots(ctx, [[xs, (yT + yB) / 2 + 30], [xs, yB], [xtv, yB]], -sw);
    // a spike running along the live wire from the mains towards the TV, every 4 s
    { const u = (t / 4) % 1, x = xs + 20 + u * (xtv - xs - 20), a = t > 0 ? Math.min(1, u / 0.1, (1 - u) / 0.15) : 1;
      if (x < xf - 40 || x > xf + 40) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,190,40,.95)'; stroke(ctx, '#c0392b', 2); ctx.beginPath(); ctx.moveTo(x - 16, yT - 2); ctx.lineTo(x - 3, yT - 46); ctx.lineTo(x + 3, yT - 46); ctx.lineTo(x + 16, yT - 2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    txt(ctx, T('spike'), 300, yT - 46, '#c0392b', 14, 'center');
    // the loose varistor in a dashed box
    const vx = 250, vy = 300; ctx.setLineDash([7, 6]); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, vx - 80, vy - 52, 160, 110, 14); ctx.stroke(); ctx.setLineDash([]);
    comp(ctx, 'TH', vx - 60, vy, vx + 60, vy); mark(ctx, 'U', vx + 40, vy + 40, INK, 18); txt(ctx, T('varistor') + ' ?', vx, vy - 28, VIO, 16, 'center'); };

  /* ---- R7: the mains waveform scrolls past; a varistor disc with an unknown rating ---- */
  const rating = ctx => { const t = now(), gx = 50, gy = 300, gw = 300, A = 120;
    card(ctx, gx - 20, gy - A - 40, gw + 40, 2 * A + 80); line(ctx, gx, gy, gx + gw, gy, SOFT, 1.5); line(ctx, gx, gy - A - 20, gx, gy + A + 20, SOFT, 1.5);
    stroke(ctx, BLU, 3); ctx.beginPath(); for (let k = 0; k <= 80; k++) { const px = gx + k / 80 * gw, py = gy - A * Math.sin(TAU * (k / 80 * 2.5) - t * 1.6); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    ctx.setLineDash([5, 5]); line(ctx, gx, gy - A, gx + gw, gy - A, 'rgba(192,57,43,.6)', 1.5); line(ctx, gx, gy + A, gx + gw, gy + A, 'rgba(192,57,43,.6)', 1.5); ctx.setLineDash([]);
    txt(ctx, '+325 V', gx + 6, gy - A - 6, RED, 14); txt(ctx, '−325 V', gx + 6, gy + A + 18, RED, 14); txt(ctx, '230 V AC', gx + gw, gy + A + 18, BLU, 15, 'right');
    // the disc varistor (a blue disc with two legs)
    const dx = 450, dy = 250; line(ctx, dx - 20, dy + 60, dx - 20, dy + 150, '#9aa1b2', 4); line(ctx, dx + 20, dy + 60, dx + 20, dy + 150, '#9aa1b2', 4);
    ctx.fillStyle = '#2f6db0'; ctx.beginPath(); ctx.ellipse(dx, dy, 62, 70, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#1f4c80'; ctx.lineWidth = 3; ctx.stroke();
    { const gxx = dx + 70 * Math.sin(t * 0.7); ctx.save(); ctx.beginPath(); ctx.ellipse(dx, dy, 62, 70, 0, 0, 7); ctx.clip(); const gr = ctx.createLinearGradient(gxx - 30, 0, gxx + 30, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.3)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(gxx - 30, dy - 70, 60, 140); ctx.restore(); }
    txt(ctx, '? V', dx, dy + 12, '#fff', 30, 'center'); txt(ctx, T('varistor'), dx, dy - 86, VIO, 16, 'center'); };

  /* ---- R8: a surge runs in along the live wire and is diverted down through the varistor; energy bar follows the slider ---- */
  const surge = (ctx, v) => { const t = now(), xs = 60, yT = 170, yB = 380, xv = 300, xa = 470;
    wire(ctx, [[xs, yT], [xa, yT]]); wire(ctx, [[xs, yB], [xa, yB]]); comp(ctx, 'TH', xv, yT, xv, yB); mark(ctx, 'U', xv + 42, (yT + yB) / 2 + 48, INK, 18); dot(ctx, xv, yT, INK, 6); dot(ctx, xv, yB, INK, 6);
    txt(ctx, T('varistor'), xv - 34, (yT + yB) / 2 + 6, VIO, 15, 'right');
    ctx.fillStyle = '#eef1f7'; U.rr(ctx, xa, yT - 30, 140, yB - yT + 60, 14); ctx.fill(); stroke(ctx, '#7d8496', 2); ctx.stroke(); fit(ctx, T('appliance'), xa + 70, (yT + yB) / 2 + 6, 124, { size:15, color:SOFT, align:'center' });
    txt(ctx, T('live'), xs + 10, yT - 12, RED, 14); txt(ctx, T('neutral'), xs + 10, yB + 24, BLU, 14);
    // the surge: along the live wire to the varistor, down through it, back along neutral; 5 s loop
    const path = [[xs, yT], [xv, yT], [xv, yB], [xs, yB]], u = (t / 5) % 1, k = Math.min(1, u / 0.85), a = t > 0 ? Math.min(1, u / 0.06, (1 - u) / 0.2) : 1;
    const [px, py] = along(path, k), inV = px === xv && py > yT + 4 && py < yB - 4;
    if (inV) { ctx.fillStyle = 'rgba(232,116,60,' + (0.35 * a).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(xv, (yT + yB) / 2, 34, 56, 0, 0, 7); ctx.fill(); comp(ctx, 'TH', xv, yT, xv, yB); }
    ctx.save(); ctx.globalAlpha = a; for (let j = 0; j < 4; j++) { const [qx, qy] = along(path, Math.max(0, k - j * 0.018)); dot(ctx, qx, qy, j ? 'rgba(255,190,40,.7)' : '#ffb21a', 9 - j * 1.5); } ctx.restore();
    // given data
    card(ctx, 640, 220, 290, 130); txt(ctx, T('clamping voltage') + ': 700 V', 656, 254, INK, 17); txt(ctx, T('current') + ': 100 A', 656, 288, INK, 17); txt(ctx, T('time') + ': 20 μs', 656, 322, INK, 17);
    // energy bar
    const x0 = 60, W = 560, y = 440, g = Math.max(0, Math.min(1, v / 5)); ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, W, 26, 13); ctx.fill(); if (g > 0.02) { ctx.fillStyle = ORG; U.rr(ctx, x0, y, W * g, 26, 13); ctx.fill(); }
    ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, x0, y, W, 26, 13); ctx.stroke(); txt(ctx, T('energy absorbed'), x0, y - 10, SOFT, 15);
    [0, 1, 2, 3, 4, 5].forEach(n => txt(ctx, n + ' J', x0 + W * n / 5, y + 46, SOFT, 13, 'center')); };

  /* ================= H79 · Thermistors and varistors ================= */
  G('elec')('H79', 'hstherm', '🌡️', 'Thermistors & Varistors', 'Temperature- and Voltage-Dependent Resistors',
    'A <b>thermistor</b> is a resistor whose resistance changes strongly with temperature. In a <b>PTC</b> thermistor (symbol marked +t°) resistance <b>rises</b> as it warms; a metal-type PTC sensor follows R = R₀(1 + αΔT). In an <b>NTC</b> thermistor (−t°) resistance <b>falls</b> as it warms, so it reads temperature in a divider and, cold, limits the switch-on surge of a power supply. A <b>polyfuse</b> is a PTC that trips on a fault and resets when it cools. A <b>varistor</b> (MOV, marked U) passes almost no current below its clamping voltage, then conducts hard: fitted across the supply with a fuse in series, it soaks up surges (E = V I t). Mains circuits are worked on only by qualified people.',
    'PTC: R = R₀(1 + αΔT)      divider: V = Vs × R_th ÷ (R_top + R_th)      surge: I = V_peak ÷ R,  V_peak ≈ 1.41 × V_rms      energy: E = V × I × t',
    'First decide what the part is: PTC (R rises with heat), NTC (R falls with heat) or varistor (R depends on voltage). Then write the formula and convert units: kΩ in both parts of a divider, μs to s, and the peak voltage for a surge.',
    'With an adult, set a multimeter to resistance and connect an NTC thermistor. Hold it between your fingers and watch the reading fall as it warms, then rise again as it cools.',
    [ chp('Spot the PTC', 'On a circuit diagram a thermistor is a resistor box crossed by a bent line and marked <b>+t°</b> or <b>−t°</b>. Which symbol is a <b>PTC thermistor</b>, whose resistance <b>rises</b> as it warms?', ['Symbol A', 'Symbol B', 'Symbol C', 'Symbol D'], 4,
        '+t° means a positive temperature coefficient: R goes up as T goes up, so D is the PTC. A (−t°) is an NTC, B is an ordinary resistor and C, marked U, is a varistor, whose resistance depends on voltage.', symbols),
      pic('PTC sensor', 'A PTC sensor has <b>R₀ = 100 Ω</b> at <b>20 °C</b> and <b>α = 0.004 /°C</b>. It is dipped into water at <b>70 °C</b>. What is its resistance now?', 120, [0, 200, 2, 'resistance (Ω)'],
        'ΔT = 70 − 20 = 50 °C, so R = 100 × (1 + 0.004 × 50) = 100 × 1.2 = 120 Ω. Its resistance rose by 20% as it warmed.', ptcBath),
      pic('NTC divider', 'An NTC thermistor follows the graph. It sits below a fixed <b>2.4 kΩ</b> resistor across a <b>12 V</b> supply. At <b>50 °C</b>, what is the voltage across the thermistor?', 7.2, [0, 12, 0.1, 'voltage across thermistor (V)'],
        'The graph gives R = 3.6 kΩ at 50 °C. V = 12 × 3.6 ÷ (2.4 + 3.6) = 12 × 3.6 ÷ 6 = 7.2 V; as it warms further its share of the 12 V falls.', ntcDiv),
      pic('Switch-on surge', 'At switch-on a power supply\'s empty capacitor acts almost like a short. A cold <b>5 Ω</b> NTC in series limits the surge. The <b>230 V</b> mains peaks at about <b>325 V</b>. What is the largest switch-on current?', 65, [0, 200, 5, 'surge current (A)'],
        'I = V ÷ R = 325 ÷ 5 = 65 A. Within seconds the NTC warms to about 0.5 Ω, so a 2 A load wastes only 2² × 0.5 = 2 W in it.', inrush),
      chp('Polyfuse', 'A <b>polyfuse</b> (a PTC resettable fuse) guards a USB port. A <b>short circuit</b> heats it, its resistance shoots up and the current drops to a trickle. What happens once the short is removed and the power is <b>off for a minute</b>?',
        ['It must be replaced, like a blown glass fuse', 'It cools, its resistance falls and the port works again', 'It works again only after a reset button is pressed', 'Its resistance stays high for ever'], 2,
        'The fault current heated the polymer, which expanded and broke its conducting carbon paths. Switched off, it cools, the paths rejoin and its resistance falls back to about 0.1 Ω, so the port works again with nothing to replace.', polyfuse),
      chp('Where does it go?', 'A <b>varistor</b> (MOV) must protect a TV from <b>voltage spikes</b> on the mains. A <b>fuse</b> is already in the live wire. Where should the varistor be connected?',
        ['In series in the live wire, after the fuse', 'Across live and neutral, after the fuse', 'In series in the neutral wire', 'Across the fuse, in parallel with it'], 2,
        'A varistor passes almost no current below its clamping voltage and conducts hard during a spike, so across live and neutral it diverts the spike away from the TV; if it ever fails short, the fuse blows. Mains wiring is fitted only by qualified electricians.', placeMov),
      chp('Pick the rating', 'You choose a varistor for a <b>230 V AC</b> mains socket strip. Which <b>continuous AC rating</b> should it have?', ['12 V AC', '230 V AC', '275 V AC', '1000 V AC'], 3,
        'Mains can run about 10% high, near 253 V, so a 230 V part would conduct and overheat; 275 V AC sits just above that and still clamps spikes early. A 12 V part would short the mains and a 1000 V part would let big spikes through.', rating),
      pic('Surge energy', 'A surge hits a socket strip. Its varistor clamps the spike at <b>700 V</b> while <b>100 A</b> flows through it for <b>20 μs</b>. How much <b>energy</b> does it absorb?', 1.4, [0, 5, 0.1, 'energy (J)'],
        'E = V × I × t = 700 × 100 × 0.00002 = 1.4 J. Every surge ages a varistor a little, so a protector that has taken many hits is replaced.', surge) ]);
})();
