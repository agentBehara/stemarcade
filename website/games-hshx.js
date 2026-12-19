/* ================= HIGH SCHOOL · Physics · Heat exchangers (syllabus topic H94) =================
   A shell-and-tube heat exchanger drawn cut open: hot fluid (red) winds through the shell around the baffles, cold water
   (blue) runs along the tubes, and small heat dots cross from the shell into the tube walls. Under it, the temperature of
   each fluid is plotted along the length, worked out from the round's given data (ΔT varies exponentially along the area,
   and both temperatures change in step with the heat passed).
   Eight rounds: heat duty Q = ṁcΔT, the heat balance (hot outlet temperature), the LMTD, the area A = Q/(U·LMTD),
   counterflow vs parallel flow, effectiveness ε = Q/Q_max, NTU = UA/C_min, and fouling (1/U = 1/U_clean + R_f).
   Placed in Physics → Fluids & Heat.
   Motion rules: fluids move at speeds set by each round's given mass flow rates; heat dots cross the walls at a steady,
   neutral rate (or, where the slider is a heat rate, in step with the student's own value); a profile is drawn from the
   given data, or ends at the student's own value where that value is the unknown. Nothing stops, changes colour or lines
   up at the correct value. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Grade 12 · Heat Exchangers';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, EDGE = '#5d6475', HOT = '#d9473f', HOT2 = '#f08a5d', COLD = '#2f74c8', COLD2 = '#8fbdf0', HEAT = '#f08a2c', STEEL = '#9aa1b2';
  const FONT = '800 {s}px Nunito, "Noto Sans", sans-serif';
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT.replace('{s}', size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  // a word on the canvas (translated), shrunk to stay inside maxW in any language
  const lab = (ctx, key, x, y, col = SOFT, size = 15, align = 'center', maxW = 120) => { const s = T(key), w = width(ctx, s, size);
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), h = 10; line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const plen = pts => pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
  const at = (pts, d) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, e] = pts[i], L = Math.hypot(c - a, e - b); if (d <= L) return [a + (c - a) * d / L, b + (e - b) * d / L]; d -= L; } return pts[pts.length - 1]; };
  // dots carried along a path at sp px/s
  const stream = (ctx, pts, sp, col, gap = 26, r = 3.4, ph = 0) => { const L = plen(pts), off = (((now() * sp + ph) % gap) + gap) % gap;
    ctx.fillStyle = col; for (let d = off; d < L; d += gap) { const [x, y] = at(pts, d); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } };
  const speed = mdot => 10 + 14 * mdot;   // on-screen flow speed (px/s) from a given mass flow rate (kg/s)
  const data = (ctx, list, x = 704, y = 228, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 29, col, 18));
  // the student's value on a fixed scale (just the value, nothing marks the answer)
  const scale = (ctx, x, y, w, v, max, step, unit) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 18, 9); ctx.fill(); ctx.strokeStyle = '#b9b2d8'; ctx.lineWidth = 2; ctx.stroke();
    const f = Math.max(0, Math.min(1, v / max)); if (f > 0.005) { ctx.fillStyle = 'rgba(123,92,255,.45)'; U.rr(ctx, x + 2, y + 2, Math.max(6, (w - 4) * f), 14, 7); ctx.fill(); }
    for (let a = 0; a <= max + 1e-9; a += step) { const xx = x + w * a / max; line(ctx, xx, y + 18, xx, y + 25, SOFT, 2); txt(ctx, String(+a.toFixed(2)), xx, y + 42, SOFT, 13, 'center'); }
    if (unit) txt(ctx, unit, x + w + 10, y + 15, SOFT, 14); };

  /* ---- the shell-and-tube exchanger, local frame: shell x 0…480, y 0…120; drawn at (ox, oy) with scale s ----
     o.mode 'counter' (hot enters at the right, against the cold flow) or 'parallel' (hot enters at the left);
     o.mh, o.mc: mass flow rates (kg/s) that set the on-screen speeds; o.q: 0…1, how busy the heat dots are;
     o.tags: {hin, hout, cin, cout} temperature strings written by the nozzles (screen-sized text). */
  const TUBES = [30, 60, 90], BAFFLES = [[120, 'top'], [240, 'bottom'], [360, 'top']];
  const PATH_P = [[40, -40], [40, 28], [88, 102], [150, 102], [205, 22], [275, 22], [330, 102], [400, 102], [440, 106], [440, 160]];
  const PATH_C = PATH_P.map(([x, y]) => [480 - x, y]);
  // fixed heat-dot seeds: [x along the shell, tube index, above (−1) or below (+1), phase]
  const SEEDS = Array.from({ length:30 }, (_, k) => [24 + ((k * 151) % 432), k % 3, (k * 7) % 2 ? 1 : -1, ((k * 0.381) % 1)]);
  const hx = (ctx, ox, oy, s, o = {}) => { const t = now(), counter = o.mode !== 'parallel', path = counter ? PATH_C : PATH_P;
    const hs = speed(o.mh != null ? o.mh : 2), cs = speed(o.mc != null ? o.mc : 2), q = o.q != null ? o.q : 0.6;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
    // hot nozzles (in and out) and cold pipes (in at the left, out at the right)
    const hin = path[0][0], hout = path[path.length - 1][0];
    poly(ctx, [[hin, -40], [hin, 4]], '#4a5670', 22); poly(ctx, [[hin, -40], [hin, 4]], HOT, 16);
    poly(ctx, [[hout, 116], [hout, 160]], '#4a5670', 22); poly(ctx, [[hout, 116], [hout, 160]], HOT2, 16);
    poly(ctx, [[-82, 60], [-34, 60]], '#4a5670', 20); poly(ctx, [[-82, 60], [-34, 60]], COLD, 14);
    poly(ctx, [[514, 60], [562, 60]], '#4a5670', 20); poly(ctx, [[514, 60], [562, 60]], COLD2, 14);
    // shell: the hot side shades from its inlet colour to a cooler tint at its outlet
    const g = ctx.createLinearGradient(0, 0, 480, 0); g.addColorStop(counter ? 1 : 0, '#f9b9a6'); g.addColorStop(counter ? 0 : 1, '#fde6dc');
    ctx.fillStyle = g; U.rr(ctx, 0, 0, 480, 120, 20); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 4; ctx.stroke();
    // channel heads at both ends
    [[-36, 0], [480, 1]].forEach(([x, r]) => { ctx.fillStyle = r ? '#d3e3f7' : '#bcd6f5'; U.rr(ctx, x, 6, 36, 108, 10); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.stroke(); });
    // hot fluid winding round the baffles
    ctx.save(); ctx.beginPath(); U.rr(ctx, 2, 2, 476, 116, 18); ctx.clip();
    stream(ctx, path, hs, 'rgba(201,58,46,.75)', 24, 4); stream(ctx, path.map(([x, y]) => [x + 10, y + 8]), hs, 'rgba(201,58,46,.45)', 31, 3, 9);
    // heat dots: from the hot shell fluid into each tube wall
    const n = Math.round(6 + 24 * Math.max(0, Math.min(1, q)));
    for (let k = 0; k < n; k++) { const [x, ti, side, ph] = SEEDS[k], p = (t * 0.6 + ph) % 1, y0 = TUBES[ti] + side * 15, y1 = TUBES[ti] + side * 6;
      ctx.globalAlpha = 0.35 + 0.65 * Math.sin(Math.PI * p); dot(ctx, x, y0 + (y1 - y0) * p, HEAT, 2.6); }
    ctx.globalAlpha = 1; ctx.restore();
    // tubes, warming from their inlet (left) to their outlet (right)
    const gt = ctx.createLinearGradient(-36, 0, 516, 0); gt.addColorStop(0, '#a9cdf5'); gt.addColorStop(1, '#d9c9ec');
    TUBES.forEach(y => { ctx.fillStyle = gt; ctx.fillRect(-30, y - 6, 540, 12); line(ctx, -30, y - 6, 510, y - 6, '#4a6fa5', 2); line(ctx, -30, y + 6, 510, y + 6, '#4a6fa5', 2);
      stream(ctx, [[-30, y], [510, y]], cs, 'rgba(36,96,180,.85)', 22, 2.6, y); });
    // baffles (the tubes pass through holes in them)
    BAFFLES.forEach(([x, side]) => { const ya = side === 'top' ? 2 : 34, yb = side === 'top' ? 86 : 118; ctx.fillStyle = '#7d8496'; ctx.fillRect(x - 3, ya, 6, yb - ya); });
    // tube sheets
    [0, 480].forEach(x => { ctx.fillStyle = '#6b7184'; ctx.fillRect(x - 3, 4, 6, 112); });
    // flow arrows on the nozzles
    ctx.restore();
    const P = (x, y) => [ox + x * s, oy + y * s];
    const A = (a, b, col) => { const p = P(...a), r = P(...b); arrow(ctx, p[0], p[1], r[0], r[1], col, 3); };
    A([hin + 30, -38], [hin + 30, -8], HOT); A([hout - 30, 122], [hout - 30, 156], HOT2); A([-80, 40], [-44, 40], COLD); A([524, 40], [560, 40], COLD2);
    const tg = o.tags || {}, fs = Math.max(12, Math.round(16 * Math.min(1, s * 1.25)));
    if (tg.hin) { const p = P(hin - 18, -22); txt(ctx, tg.hin, p[0], p[1], HOT, fs, 'right'); }
    if (tg.hout) { const p = P(hout + 18, 150); txt(ctx, tg.hout, p[0], p[1], HOT, fs, 'left'); }
    if (tg.cin) { if (s < 1) { const p = P(-82, 114); txt(ctx, tg.cin, p[0], p[1] + fs + 4, COLD, fs, 'left'); }   // small drawing: below the channel head
      else { const p = P(-58, 60); txt(ctx, tg.cin, p[0], p[1] + 11 * s + fs + 2, COLD, fs, 'center'); } }
    if (tg.cout) { const p = P(538, 60); txt(ctx, tg.cout, p[0], p[1] + 11 * s + fs + 2, COLD, fs, 'center'); } };
  // the colour key, top right of the picture
  const key = (ctx, x = 606, y = 142) => { dot(ctx, x, y - 5, HOT, 7); lab(ctx, 'hot', x + 14, y, HOT, 15, 'left', 80); dot(ctx, x, y + 19, COLD, 7); lab(ctx, 'cold', x + 14, y + 24, COLD, 15, 'left', 80); };

  /* ---- temperature along the length: Th0/Tc0 at the left end, Th1/Tc1 at the right end ----
     Between the ends ΔT changes exponentially with length and both temperatures change in step with the heat passed. */
  const frac = (dA, dB, x) => (dA > 0.3 && dB > 0.3 && Math.abs(dA - dB) > 0.05) ? (dA - dA * Math.pow(dB / dA, x)) / (dA - dB) : x;
  const chart = (ctx, X, Y, W, Hh, o) => { const t = now(), { tmin, tmax } = o, yy = T0 => Y + Hh - Hh * (Math.max(tmin, Math.min(tmax, T0)) - tmin) / (tmax - tmin);
    ctx.fillStyle = 'rgba(255,255,255,.8)'; U.rr(ctx, X - 10, Y - 12, W + 20, Hh + 24, 10); ctx.fill();
    line(ctx, X, Y - 4, X, Y + Hh, EDGE, 2); line(ctx, X, Y + Hh, X + W + 6, Y + Hh, EDGE, 2); arrow(ctx, X + W - 4, Y + Hh, X + W + 10, Y + Hh, EDGE, 2);
    txt(ctx, 'T (°C)', X - 4, Y - 18, SOFT, 14); lab(ctx, 'length', X + W / 2, Y + Hh + 22, SOFT, 14, 'center', 160);
    const curve = (T0, T1, U0, U1, col, dir) => { const pts = []; for (let i = 0; i <= 40; i++) { const x = i / 40, f = frac(T0 - U0, T1 - U1, x); pts.push([X + W * x, yy(T0 + (T1 - T0) * f)]); }
      poly(ctx, pts, col, 4); for (let k = 0; k < 2; k++) { const p = (t * 0.22 + k * 0.5) % 1, d = plen(pts) * (dir > 0 ? p : 1 - p), [px, py] = at(pts, d); circ(ctx, px, py, 5, '#fff', col, 3); } };
    if (o.h) curve(o.h[0], o.h[1], o.c[0], o.c[1], HOT, o.hdir || 1);
    if (o.c) curve(o.c[0], o.c[1], o.h ? o.h[0] : o.c[0], o.h ? o.h[1] : o.c[1], COLD, 1);
    // end labels: only given temperatures are written
    (o.ends || []).forEach(([side, T0, col]) => txt(ctx, T0 + ' °C', side ? X + W + 12 : X - 12, yy(T0) + 5, col, 14, side ? 'left' : 'right'));
    return yy; };

  /* ---- four-option rounds: picture on the left, option boxes on the right; long options shrink or wrap to two lines ---- */
  const optText = (ctx, s, x, y, h, maxW, col) => {
    for (let size = 20; size >= 17; size--) if (width(ctx, s, size) <= maxW) { txt(ctx, s, x, y + h / 2 + size * 0.36, col, size); return; }
    const ws = s.split(' ');
    for (let size = 17; size >= 10; size--) { let best = null;
      for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(width(ctx, a, size), width(ctx, b, size)); if (!best || m < best[2]) best = [a, b, m]; }
      if (best && (best[2] <= maxW || size === 10)) { const lh = size + 4; txt(ctx, best[0], x, y + h / 2 - lh / 2 + size * 0.36, col, size); txt(ctx, best[1], x, y + h / 2 + lh / 2 + size * 0.36, col, size); return; } }
    const size = Math.max(9, Math.floor(20 * maxW / width(ctx, s, 20))); txt(ctx, s, x, y + h / 2 + size * 0.36, col, size); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 44, on ? '#fff' : VIO, 20); optText(ctx, T(o), 572, y, 74, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- round pictures ---- */
  const OX = 100, OY = 178, CX = 96, CY = 382, CW = 450, CHh = 98;
  // R1: water heated 20 → 50 °C in the tubes; the heat dots get busier as the heat duty on the slider rises
  const r1 = (ctx, v) => { hx(ctx, OX, OY, 1, { mode:'counter', mc:2, mh:2, q:Math.max(0, v) / 500, tags:{ cin:'20 °C', cout:'50 °C' } }); key(ctx);
    chart(ctx, CX, CY, CW, CHh, { tmin:0, tmax:60, c:[20, 50], ends:[[0, 20, COLD], [1, 50, COLD]] });
    data(ctx, ['ṁ = 2 kg/s', 'c = 4.2 kJ/kg·K', 'ΔT = 50 − 20']); scale(ctx, 704, 430, 180, v, 500, 100, 'kW'); };
  // R2: oil 150 °C in (right) against water 20 → 40 °C; the oil's curve ends at the student's outlet value
  const r2 = (ctx, v) => { hx(ctx, OX, OY, 1, { mode:'counter', mh:3, mc:1.5, tags:{ hin:'150 °C', hout:'? °C', cin:'20 °C', cout:'40 °C' } }); key(ctx);
    chart(ctx, CX, CY, CW, CHh, { tmin:0, tmax:160, h:[v, 150], c:[20, 40], hdir:-1, ends:[[1, 150, HOT], [0, 20, COLD], [1, 40, COLD]] });
    data(ctx, [T('oil') + ': 3 kg/s', 'c = 2.1 kJ/kg·K', T('water') + ': 1.5 kg/s', 'c = 4.2 kJ/kg·K']); };
  // R3: counterflow 100 → 50 °C hot, 30 → 40 °C cold, with the two end differences marked
  const r3 = (ctx, v) => { hx(ctx, OX, OY, 1, { mode:'counter', mh:1, mc:2.5, tags:{ hin:'100 °C', hout:'50 °C', cin:'30 °C', cout:'40 °C' } }); key(ctx);
    const yy = chart(ctx, CX + 40, CY, CW - 80, CHh, { tmin:0, tmax:110, h:[50, 100], c:[30, 40], hdir:-1 });
    const brk = (x, Ta, Tb, s, side) => { const ya = yy(Ta), yb = yy(Tb); line(ctx, x, ya, x, yb, VIO, 2.5); line(ctx, x - 5, ya, x + 5, ya, VIO, 2.5); line(ctx, x - 5, yb, x + 5, yb, VIO, 2.5); txt(ctx, s, x + (side ? 8 : -8), (ya + yb) / 2 + 6, VIO, 16, side ? 'left' : 'right'); };
    brk(CX + 26, 50, 30, 'ΔT₂', 0); brk(CX + CW - 26, 100, 40, 'ΔT₁', 1);
    data(ctx, ['ΔT₁ = 100 − 40', 'ΔT₂ = 50 − 30', 'ln 3 ≈ 1.0986']); scale(ctx, 704, 430, 180, v, 80, 20, 'K'); };
  // R4: an end view of the tube sheet shows more tubes as the area on the slider grows
  const SHEET = (() => { const out = []; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = (i + (j % 2 ? 0.5 : 0)) * 15, y = j * 13; if (Math.hypot(x, y) < 64) out.push([x, y]); }
    return out.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)); })();
  const r4 = (ctx, v) => { hx(ctx, OX, OY, 1, { mode:'counter', mh:2, mc:2 }); key(ctx);
    chart(ctx, CX, CY, CW, CHh, { tmin:0, tmax:110, h:[45, 95], c:[20, 40], hdir:-1 });
    data(ctx, ['Q = 120 kW', 'U = 500 W/m²·K', 'LMTD = 40 K']);
    const x = 808, y = 400, n = Math.min(SHEET.length, Math.round(Math.max(0, v) * 2)), a = now() * 0.4;
    circ(ctx, x, y, 78, '#e9edf5', EDGE, 4); for (let k = 0; k < n; k++) { const [dx, dy] = SHEET[k]; circ(ctx, x + dx, y + dy, 5.5, '#bcd6f5', '#4a6fa5', 1.5);
      dot(ctx, x + dx + 2.5 * Math.cos(a * 6 + k), y + dy + 2.5 * Math.sin(a * 6 + k), COLD, 1.6); } };
  // R5: the two arrangements, drawn alike with only their given inlet temperatures
  const r5 = ctx => { [['parallel', 'parallel flow', 172], ['counter', 'counterflow', 372]].forEach(([mode, name, oy]) => {
      lab(ctx, name, 36, oy - 40, VIO, 17, 'left', 170); hx(ctx, 74, oy, 0.62, { mode, mh:2, mc:2, tags:{ hin:'150 °C', cin:'20 °C' } }); }); };
  // R6: oil 150 °C in, water 30 °C in; profiles from the given duty (no outlet numbers written)
  const r6 = (ctx, v) => { hx(ctx, OX, OY, 1, { mode:'counter', mh:2, mc:2, tags:{ hin:'150 °C', cin:'30 °C' } }); key(ctx);
    chart(ctx, CX, CY, CW, CHh, { tmin:0, tmax:160, h:[60, 150], c:[30, 30 + 360 / 8.4], hdir:-1, ends:[[1, 150, HOT], [0, 30, COLD]] });
    data(ctx, ['C_h = 4 kW/K', 'C_c = 8.4 kW/K', 'Q = 360 kW']); scale(ctx, 704, 430, 180, v, 1, 0.25, 'ε'); };
  // R7: oil 1.5 kg/s against water 2 kg/s; profile shape from the given U, A and flow rates
  const r7 = (ctx, v) => { hx(ctx, OX, OY, 1, { mode:'counter', mh:1.5, mc:2 }); key(ctx);
    const Cr = 3.6 / 8.4, e = Math.exp(-(7.2 / 3.6) * (1 - Cr)), eps = (1 - e) / (1 - Cr * e);
    chart(ctx, CX, CY, CW, CHh, { tmin:0, tmax:130, h:[120 - eps * 100, 120], c:[20, 20 + eps * 100 * Cr], hdir:-1 });
    data(ctx, ['U = 600 W/m²·K', 'A = 12 m²', T('oil') + ': 1.5 × 2.4', T('water') + ': 2 × 4.2']); scale(ctx, 704, 430, 180, v, 5, 1, 'NTU'); };
  // R8: a close-up of one tube wall with a layer of scale on the water side; heat dots cross all the layers
  const LAYER_SEEDS = Array.from({ length:14 }, (_, k) => [52 + ((k * 97) % 400), (k * 0.437) % 1]);
  const r8 = ctx => { const t = now(), x0 = 40, x1 = 490, yH = 128, yW = 218, yS = 246, yC = 270, yE = 360;
    ctx.fillStyle = '#fbd3c6'; ctx.fillRect(x0, yH, x1 - x0, yW - yH); ctx.fillStyle = '#9aa1b2'; ctx.fillRect(x0, yW, x1 - x0, yS - yW);
    ctx.fillStyle = '#c8a06a'; ctx.fillRect(x0, yS, x1 - x0, yC - yS); for (let k = 0; k < 30; k++) dot(ctx, x0 + 8 + k * 15, yS + 6 + (k * 5) % 14, '#a47c45', 2.2);
    ctx.fillStyle = '#cfe3f8'; ctx.fillRect(x0, yC, x1 - x0, yE - yC); ctx.strokeStyle = EDGE; ctx.lineWidth = 3; ctx.strokeRect(x0, yH, x1 - x0, yE - yH);
    stream(ctx, [[x0 + 6, yH + 30], [x1 - 6, yH + 30]], 40, 'rgba(201,58,46,.7)', 34, 4); stream(ctx, [[x1 - 6, yC + 50], [x0 + 6, yC + 50]], 36, 'rgba(36,96,180,.75)', 34, 4);
    LAYER_SEEDS.forEach(([x, ph]) => { const p = (t * 0.35 + ph) % 1, y = yH + 50 + (yE - 25 - yH - 50) * p; ctx.globalAlpha = 0.35 + 0.65 * Math.sin(Math.PI * p); dot(ctx, x, y, HEAT, 3.2); }); ctx.globalAlpha = 1;
    lab(ctx, 'hot', x0 + 10, yH + 22, HOT, 15, 'left', 120); lab(ctx, 'tube wall', x0 + 10, yW + 20, '#fff', 15, 'left', 160); lab(ctx, 'scale', x0 + 10, yS + 18, '#4a3418', 15, 'left', 160); lab(ctx, 'cold', x0 + 10, yE - 12, COLD, 15, 'left', 120);
    // the same tube seen end on: the scale narrows its bore
    const ex = 265, ey = 424; circ(ctx, ex, ey, 52, '#fbd3c6'); circ(ctx, ex, ey, 40, '#9aa1b2', EDGE, 2); circ(ctx, ex, ey, 33, '#c8a06a'); circ(ctx, ex, ey, 26, '#cfe3f8', '#a47c45', 2);
    const a = t * 0.8; dot(ctx, ex + 12 * Math.cos(a), ey + 12 * Math.sin(a), COLD, 3); dot(ctx, ex - 12 * Math.cos(a), ey - 12 * Math.sin(a), COLD, 3); };

  /* ================= H94 · Heat exchangers ================= */
  G('fluid')('H94', 'hshx', '🔥', 'Heat Exchanger', 'Heat Exchangers: Q = ṁcΔT, LMTD and ε–NTU',
    'A heat exchanger passes heat from a hot fluid to a cold one through a metal wall, without mixing them. The heat a stream gains or loses is its <b>heat duty Q = ṁcΔT</b>, and with no losses the hot side loses exactly what the cold side gains (the <b>heat balance</b>). The temperature difference changes along the length, so the right average is the <b>log mean temperature difference</b>, LMTD = (ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂), and the area needed is <b>A = Q/(U·LMTD)</b>. <b>Counterflow</b> keeps the difference more even than parallel flow, so it needs less area and lets the cold fluid leave hotter than the hot outlet. The <b>effectiveness ε = Q/Q_max</b> compares the heat moved with the most possible, Q_max = C_min(T_h,in − T_c,in), and <b>NTU = UA/C_min</b> measures how big the exchanger is. <b>Fouling</b> adds a resistance, so U falls.',
    'Q = ṁcΔT      Q_hot = Q_cold      LMTD = (ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂)      A = Q/(U·LMTD)      ε = Q/Q_max,  Q_max = C_min(T_h,in − T_c,in)      NTU = UA/C_min      1/U = 1/U_clean + R_f',
    'A capacity rate C = ṁc is in kW/K when ṁ is in kg/s and c in kJ/kg·K. Keep Q in watts when U is in W/m²·K. ΔT₁ and ΔT₂ are the differences between the two fluids at the two ends.',
    'Run warm tap water through a coiled copper pipe sitting in a bowl of cold water and feel how warm the outlet is. Then slow the flow: the outlet gets cooler, because each litre spends longer passing its heat to the bowl.',
    [ pic('Heat duty', 'Water flows through the tubes at <b>2 kg/s</b> and is heated from <b>20 °C</b> to <b>50 °C</b>. Water has <b>c = 4.2 kJ/kg·K</b>. Set the heat duty <b>Q = ṁcΔT</b>, in kW.', 252, [0, 500, 4, 'heat duty (kW)'],
        'Q = ṁcΔT = 2 × 4.2 × (50 − 20) = 2 × 4.2 × 30 = 252 kW. Using 50 °C instead of the rise of 30 K would give 420 kW.', r1),
      pic('Heat balance', 'Hot oil (<b>3 kg/s</b>, <b>c = 2.1 kJ/kg·K</b>) enters the shell at <b>150 °C</b>. It heats <b>1.5 kg/s</b> of water (<b>c = 4.2 kJ/kg·K</b>) from <b>20 °C</b> to <b>40 °C</b>, and no heat is lost to the air. At what temperature does the oil leave?', 130, [40, 150, 1, 'oil outlet (°C)'],
        'The water gains Q = 1.5 × 4.2 × (40 − 20) = 126 kW. The oil loses the same 126 kW, so its drop is 126 ÷ (3 × 2.1) = 126 ÷ 6.3 = 20 K, and it leaves at 150 − 20 = 130 °C.', r2),
      pic('Log mean ΔT', 'In a counterflow exchanger the hot fluid cools from <b>100 °C</b> to <b>50 °C</b> and the cold fluid warms from <b>30 °C</b> to <b>40 °C</b>. So <b>ΔT₁ = 60 K</b> at one end and <b>ΔT₂ = 20 K</b> at the other. Find the <b>LMTD = (ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂)</b> (ln 3 ≈ 1.0986).', 36.4, [10, 70, 0.2, 'log mean ΔT (K)'],
        'LMTD = (60 − 20) ÷ ln(60 ÷ 20) = 40 ÷ ln 3 = 40 ÷ 1.0986 ≈ 36.4 K. It is less than the plain average of 40 K, because the small difference at one end holds the heat flow back.', r3),
      pic('Size the area', 'An exchanger must pass <b>Q = 120 kW</b>. Its overall heat-transfer coefficient is <b>U = 500 W/m²·K</b> and its LMTD is <b>40 K</b>. How much tube area <b>A = Q/(U·LMTD)</b> does it need?', 6, [0, 20, 0.5, 'area (m²)'],
        'A = Q ÷ (U × LMTD) = 120 000 ÷ (500 × 40) = 120 000 ÷ 20 000 = 6 m². Q must be in watts (120 kW = 120 000 W) because U is in W/m²·K.', r4),
      chp('Counterflow or parallel?', 'Two exchangers have the same inlets: hot fluid at <b>150 °C</b> and cold fluid at <b>20 °C</b>. One runs in <b>parallel flow</b>, the other in <b>counterflow</b>. Which statement is true?',
        ['Parallel flow: the cold outlet can be hotter than the hot outlet', 'Both arrangements always give the same LMTD', 'Counterflow: larger LMTD, and the cold outlet can pass the hot outlet', 'Counterflow needs more area for the same heat duty'], 3,
        'In counterflow the cold fluid leaves next to the hot inlet at 150 °C, so it can leave hotter than the hot outlet, and the difference stays more even along the length, giving a larger LMTD and a smaller area A = Q/(U·LMTD). In parallel flow both outlets are at the same end, so the cold outlet always stays below the hot outlet.', r5),
      pic('Effectiveness', 'Hot oil with <b>C_h = ṁc = 4 kW/K</b> enters at <b>150 °C</b>, and cold water with <b>C_c = 8.4 kW/K</b> enters at <b>30 °C</b>. The exchanger passes <b>Q = 360 kW</b>. Find the effectiveness <b>ε = Q/Q_max</b>, where <b>Q_max = C_min(T_h,in − T_c,in)</b>.', 0.75, [0, 1, 0.01, 'effectiveness ε'],
        'C_min is the smaller capacity rate, the oil\'s 4 kW/K. Q_max = 4 × (150 − 30) = 4 × 120 = 480 kW, so ε = 360 ÷ 480 = 0.75: the exchanger passes 75% of the most heat it ever could.', r6),
      pic('Number of transfer units', 'Oil (<b>1.5 kg/s</b>, <b>c = 2.4 kJ/kg·K</b>) is cooled by water (<b>2 kg/s</b>, <b>c = 4.2 kJ/kg·K</b>). The exchanger has <b>U = 600 W/m²·K</b> and <b>A = 12 m²</b>. Find <b>NTU = UA/C_min</b>.', 2, [0, 5, 0.1, 'NTU value'],
        'C_oil = 1.5 × 2.4 = 3.6 kW/K and C_water = 2 × 4.2 = 8.4 kW/K, so C_min = 3.6 kW/K = 3600 W/K. UA = 600 × 12 = 7200 W/K, and NTU = 7200 ÷ 3600 = 2.', r7),
      chp('Fouling', 'After a year a layer of scale coats the tubes. When clean the exchanger has <b>U = 500 W/m²·K</b>, and the scale adds a fouling resistance <b>R_f = 0.0005 m²·K/W</b> in series. What happens?',
        ['U rises to 625 W/m²·K: more heat flows', 'U falls to 400 W/m²·K: less heat flows', 'U stays 500 W/m²·K: only the pump works harder', 'U falls to 0.0025 W/m²·K: almost no heat flows'], 2,
        'Resistances in series add: 1/U = 1/500 + 0.0005 = 0.002 + 0.0005 = 0.0025, so U = 1 ÷ 0.0025 = 400 W/m²·K. With the same area and LMTD, Q = UA·LMTD falls by a fifth, which is why fouled tubes are cleaned regularly.', r8) ]);
})();
