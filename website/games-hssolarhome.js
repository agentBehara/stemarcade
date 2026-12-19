/* ================= HIGH SCHOOL · Real world · Home Solar & Battery (syllabus topic H120) =================
   A house with solar panels on the roof, a hybrid inverter, a battery, a breaker panel and the grid. The demo day
   (the same in every round, never tied to an answer): the Sun crosses the sky, energy dots run panels → inverter →
   home, the battery gauge fills by day and empties at night, and surplus goes to the grid once the battery is full.
   Eight rounds: array power P = n × P_panel, daily energy E = P × peak-sun hours, battery energy E = V × Ah,
   evening runtime t = E ÷ P, inverter loss E_AC = E_DC × η, inverter size (choice), what breakers are for (choice),
   and how a hybrid system chooses its source (choice). Physics and energy arithmetic only: no wiring or installation
   steps (installation is work for licensed electricians). Placed in Real World → Energy. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy · Home Solar & Battery';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', CABLE = '#5d6478', PANEL = '#2d4f86', WALL = '#f3e6cf', ROOF = '#b9614a';
  const fr = x => x - Math.floor(x);
  const sm = (a, b, x) => { const q = Math.max(0, Math.min(1, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
  const mix = (a, b, f) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return 'rgb(' + A.map((x, i) => Math.round(x + (B[i] - x) * f)).join(',') + ')'; };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const path = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const data = (ctx, list, x = 545, y = 232, col = VIO, size = 19) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, size));
  // a part label on a small white chip with a thin leader line (text through T so every language gets it)
  const tag = (ctx, key, px, py, lx, ly, align = 'left', size = 15) => { line(ctx, px, py, lx, ly - 5, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 3);
    const s = T(key); ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    const x0 = align === 'left' ? lx : align === 'right' ? lx - w - 12 : lx - w / 2 - 6; ctx.fillStyle = 'rgba(255,255,255,.92)'; U.rr(ctx, x0, ly - size - 2, w + 12, size + 10, 7); ctx.fill();
    txt(ctx, s, x0 + 6, ly + 1, '#3f4458', size, 'left'); };
  // a point a fraction u (0…1) of the way along a polyline
  const along = (pts, u) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(L); tot += L; }
    let d = u * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const f = seg[i] ? Math.min(1, d / seg[i]) : 0; return [pts[i][0] + f * (pts[i + 1][0] - pts[i][0]), pts[i][1] + f * (pts[i + 1][1] - pts[i][1])]; } d -= seg[i]; } return pts[0]; };
  const plen = pts => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
  // energy dots along a cable: steady speed, brightness = how much power flows (w 0…1), dir +1 along the points, −1 back
  const dots = (ctx, pts, w, dir, col) => { if (w < 0.03) return; const L = plen(pts), sp = 20, n = Math.max(1, Math.floor(L / sp)), off = fr(now() * 38 / L);
    ctx.globalAlpha = Math.min(1, w); for (let k = 0; k < n; k++) { let u = fr(k / n + off); if (dir < 0) u = 1 - u; const [x, y] = along(pts, u); circ(ctx, x, y, 3.6, col); } ctx.globalAlpha = 1; };

  /* ---------- the demo day ----------
     one day lasts DAY s on screen; u = 0…1 through the day, the Sun is up for u < DL. At time 0 it is late morning,
     so a still (reduced-motion) picture shows the Sun high, the panels working and the battery charging. */
  const DAY = 16, DL = 0.6;
  const phase = () => fr(now() / DAY + 0.3);
  const solar = u => u < DL ? Math.pow(Math.sin(Math.PI * u / DL), 1.5) : 0;
  const soc = u => u < 0.05 ? 0.2 : u < 0.4 ? 0.2 + 0.8 * sm(0.05, 0.4, u) : u < DL ? 1 : 1 - 0.8 * sm(DL, 1, u);
  const flows = u => ({ dc:solar(u),
    charge:sm(0.05, 0.1, u) * (1 - sm(0.36, 0.4, u)), discharge:sm(0.6, 0.65, u) * (1 - sm(0.95, 1, u)),
    exp:sm(0.4, 0.44, u) * (1 - sm(0.52, 0.56, u)), imp:(1 - sm(0.03, 0.07, u)) + sm(0.96, 1, u) });

  /* ---------- the house, drawn in its own frame (0…500 × 0…380); the caller places and scales it ----------
     sky 0…312, ground below; roof eaves y 200 (x 88…322), ridge y 120 (x 132…278); walls x 102…308, y 200…312.
     inverter (328, 196, 44 × 52), battery (392, 246, 46 × 64), breaker panel (256, 214, 30 × 40), grid pole x 478.
     o.still: neutral picture (no energy dots, battery gauge fixed half full); o.n: number of panels (default 10). */
  const DC = [[300, 160], [350, 160], [350, 196]], AC = [[328, 234], [286, 234]], BAT = [[372, 222], [415, 222], [415, 246]], GRID = [[466, 152], [430, 170], [372, 204]];
  const STARS = [[40, 40], [95, 78], [160, 30], [230, 64], [300, 26], [360, 80], [420, 40], [470, 92], [20, 120], [440, 118]];
  const house = (ctx, f, o = {}) => { const u = o.still ? fr(now() / DAY + 0.3) : phase(), lt = u < DL ? sm(0, 0.07, u) * (1 - sm(DL - 0.07, DL, u)) : 0, F = flows(u);
    ctx.save(); ctx.translate(f.x, f.y); ctx.scale(f.s, f.s);
    // sky and ground
    ctx.save(); U.rr(ctx, 0, 0, 500, 380, 16); ctx.clip();
    ctx.fillStyle = mix('#3f4c78', '#d9ecff', lt); ctx.fillRect(0, 0, 500, 312);
    if (lt < 0.6) STARS.forEach(([x, y], i) => circ(ctx, x, y, 1.6 + (i % 3) * 0.4, 'rgba(255,255,255,' + (0.8 * (1 - lt / 0.6)).toFixed(2) + ')'));
    // the Sun by day, the Moon by night, both rising on the left (east) and setting on the right
    const arc = a => [250 - 225 * Math.cos(a), 262 - 228 * Math.sin(a)];
    if (u < DL) { const [sx, sy] = arc(Math.PI * u / DL); circ(ctx, sx, sy, 34, 'rgba(255,214,90,.25)'); circ(ctx, sx, sy, 22, '#ffc93c', '#f0a92a', 2);
      // sunlight reaching the roof: dashes travel from the Sun to the panels
      ctx.globalAlpha = 0.25 + 0.6 * lt; ctx.setLineDash([10, 12]); ctx.lineDashOffset = -now() * 30;
      [[150, 175], [205, 160], [262, 175]].forEach(([x, y]) => line(ctx, sx, sy, x, y, '#f2b632', 2.5)); ctx.setLineDash([]); ctx.lineDashOffset = 0; ctx.globalAlpha = 1; }
    else { const [mx, my] = arc(Math.PI * (u - DL) / (1 - DL)); circ(ctx, mx, my, 15, '#eef1fa'); circ(ctx, mx + 6, my - 4, 12, mix('#3f4c78', '#d9ecff', lt)); }
    ctx.fillStyle = '#9fcb84'; ctx.fillRect(0, 312, 500, 68); line(ctx, 0, 312, 500, 312, '#7aa863', 3);
    ctx.restore();
    // grid pole and the wire to the inverter
    ctx.fillStyle = '#8a6a4a'; ctx.fillRect(474, 140, 9, 172); ctx.fillRect(458, 146, 40, 7); [462, 494].forEach(x => circ(ctx, x, 144, 3.5, '#e8ebf3', DARK, 1.5));
    path(ctx, GRID, CABLE, 3);
    // house walls, windows, door and the breaker panel on the wall (shown cut away)
    ctx.fillStyle = WALL; ctx.fillRect(102, 200, 206, 112); ctx.strokeStyle = '#a99474'; ctx.lineWidth = 2; ctx.strokeRect(102, 200, 206, 112);
    const win = mix('#ffd977', '#cfe3f5', lt); [[118, 222], [176, 222]].forEach(([x, y]) => { ctx.fillStyle = win; ctx.fillRect(x, y, 42, 34); ctx.strokeStyle = '#8b7a5c'; ctx.lineWidth = 3; ctx.strokeRect(x, y, 42, 34); line(ctx, x + 21, y, x + 21, y + 34, '#8b7a5c', 2); });
    ctx.fillStyle = '#9b6b45'; ctx.fillRect(228, 250, 26, 62); dot(ctx, 249, 282, '#f2d27a', 2.5);
    ctx.fillStyle = '#e6e8ee'; U.rr(ctx, 256, 214, 30, 40, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 3; k++) { ctx.fillStyle = DARK; ctx.fillRect(262 + k * 7, 222, 4, 10); ctx.fillRect(262 + k * 7, 238, 4, 10); }
    // roof and the panel array: 5 across × 2 rows on the front slope
    poly(ctx, [[88, 200], [322, 200], [278, 120], [132, 120]], ROOF, '#8d4636', 2);
    const n = o.n || 10, cols = 5, rows = Math.ceil(n / cols), xs = (y, f2) => { const g = (y - 120) / 80, l = 132 - 44 * g, r = 278 + 44 * g; return l + (r - l) * f2; };
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols && r * cols + c < n; c++) { const y0 = 130 + r * 34, y1 = y0 + 30, a = 0.07 + c * 0.172, b = a + 0.16;
      poly(ctx, [[xs(y0, a), y0], [xs(y0, b), y0], [xs(y1, b), y1], [xs(y1, a), y1]], PANEL, '#c8d3e6', 1.5);
      line(ctx, (xs(y0, a) + xs(y0, b)) / 2, y0, (xs(y1, a) + xs(y1, b)) / 2, y1, 'rgba(200,211,230,.5)', 1); line(ctx, xs(y0 + 15, a), y0 + 15, xs(y0 + 15, b), y0 + 15, 'rgba(200,211,230,.5)', 1); }
    // a soft glint that slides across the panels as the Sun moves
    if (lt > 0.05) { const gx = 110 + 200 * (u / DL); ctx.save(); poly(ctx, [[96, 196], [314, 196], [274, 124], [136, 124]]); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,' + (0.28 * lt).toFixed(2) + ')'; poly(ctx, [[gx, 200], [gx + 22, 200], [gx + 52, 120], [gx + 30, 120]]); ctx.fill(); ctx.restore(); }
    // cables: panels → inverter (DC), inverter → breaker panel → home (AC), inverter ↔ battery
    path(ctx, DC, CABLE, 3); path(ctx, AC, CABLE, 3); path(ctx, BAT, CABLE, 3);
    // inverter and battery
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 328, 196, 44, 52, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#2f3445'; U.rr(ctx, 335, 204, 30, 12, 3); ctx.fill(); ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const x = 336 + k * 2.3, y = 230 + 6 * Math.sin(k / 12 * TAU); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    ctx.fillStyle = '#e9ecf2'; U.rr(ctx, 392, 246, 46, 64, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = DARK; ctx.fillRect(408, 241, 14, 6);
    const lv = o.still ? 0.5 : soc(u); ctx.fillStyle = '#fff'; ctx.fillRect(402, 256, 26, 46); ctx.fillStyle = '#7fbf72'; ctx.fillRect(402, 256 + 46 * (1 - lv), 26, 46 * lv); ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 1.5; ctx.strokeRect(402, 256, 26, 46);
    // energy dots (left out in the neutral picture)
    if (!o.still) { const Y = '#f2a516';
      dots(ctx, DC, F.dc, 1, Y); dots(ctx, AC, 1, 1, Y); dots(ctx, BAT, F.charge, 1, Y); dots(ctx, BAT, F.discharge, -1, Y); dots(ctx, GRID, F.exp, -1, Y); dots(ctx, GRID, F.imp, 1, Y); }
    if (!o.noTags) { tag(ctx, 'panels', 150, 150, 14, 102); tag(ctx, 'inverter', 350, 248, 312, 352, 'center'); tag(ctx, 'battery', 415, 310, 440, 372, 'center');
      tag(ctx, 'grid', 478, 200, 492, 104, 'right'); if (o.brk) tag(ctx, 'breakers', 271, 254, 190, 352, 'center'); }
    ctx.restore(); };
  const BIG = { x:14, y:118, s:1 }, SMALL = { x:10, y:112, s:0.98 };

  /* ---------- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---------- */
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = '800 ' + size + 'px "Nunito", "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  // a plain horizontal meter for the slider value (neutral colour, scale marks only)
  const meter = (ctx, x, y, w, v, max, marks, unit) => { const f = Math.max(0, Math.min(1, v / max));
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 30, 8); ctx.fill(); ctx.fillStyle = 'rgba(123,92,255,.55)'; if (f > 0.005) { U.rr(ctx, x, y, Math.max(8, w * f), 30, 8); ctx.fill(); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; U.rr(ctx, x, y, w, 30, 8); ctx.stroke();
    marks.forEach(m => { const xx = x + w * m / max; line(ctx, xx, y + 30, xx, y + 38, DARK, 2); txt(ctx, String(m), xx, y + 56, SOFT, 14, 'center'); }); txt(ctx, unit, x + w + 10, y + 21, SOFT, 15); };

  /* ---------- round pictures ---------- */
  // R1: ten panels of 400 W; the meter shows the array power set on the slider
  const r1 = (ctx, v) => { house(ctx, BIG); data(ctx, ['N = 10', 'P = 400 W'], 560, 240);
    // one panel, close up
    poly(ctx, [[760, 210], [900, 210], [900, 300], [760, 300]], PANEL, '#c8d3e6', 2); for (let k = 1; k < 4; k++) line(ctx, 760 + k * 35, 210, 760 + k * 35, 300, 'rgba(200,211,230,.6)', 1);
    line(ctx, 760, 255, 900, 255, 'rgba(200,211,230,.6)', 1); const gx = 760 + 140 * fr(now() / 5); ctx.save(); ctx.beginPath(); ctx.rect(760, 210, 140, 90); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.22)'; poly(ctx, [[gx - 30, 300], [gx - 10, 300], [gx + 25, 210], [gx + 5, 210]]); ctx.fill(); ctx.restore();
    txt(ctx, '400 W', 830, 326, SOFT, 16, 'center'); meter(ctx, 560, 380, 330, v, 8, [0, 2, 4, 6, 8], 'kW'); };
  // R2: a day's power curve (peak 4 kW) with the equal-area "5 peak-sun hours" box; the meter shows the energy set
  const CURVE = []; for (let k = 0; k <= 48; k++) { const h = 6 + k / 4; CURVE.push([h, 4 * Math.pow(Math.sin(Math.PI * (h - 6) / 12), 3)]); }
  const r2 = (ctx, v) => { house(ctx, BIG); const X = h => 570 + (h - 6) * 28, Y = p => 360 - p * 30;
    line(ctx, X(6), Y(0), X(18) + 14, Y(0), DARK, 2); line(ctx, X(6), Y(0), X(6), Y(5) - 6, DARK, 2);
    [6, 12, 18].forEach(h => { line(ctx, X(h), Y(0), X(h), Y(0) + 6, DARK, 2); txt(ctx, h + ':00', X(h), Y(0) + 22, SOFT, 13, 'center'); });
    [2, 4].forEach(p => { line(ctx, X(6) - 6, Y(p), X(6), Y(p), DARK, 2); txt(ctx, String(p), X(6) - 10, Y(p) + 5, SOFT, 13, 'right'); }); txt(ctx, 'kW', X(6) - 4, Y(5) - 10, SOFT, 13, 'center');
    ctx.fillStyle = 'rgba(242,182,50,.22)'; ctx.beginPath(); ctx.moveTo(X(6), Y(0)); CURVE.forEach(([h, p]) => ctx.lineTo(X(h), Y(p))); ctx.lineTo(X(18), Y(0)); ctx.closePath(); ctx.fill();
    path(ctx, CURVE.map(([h, p]) => [X(h), Y(p)]), '#e39a16', 3);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = BLU; ctx.lineWidth = 2; ctx.strokeRect(X(9.5), Y(4), X(14.5) - X(9.5), Y(0) - Y(4)); ctx.setLineDash([]);
    txt(ctx, '5 h', X(9.5) + 4, Y(4) - 8, BLU, 15);
    const u = phase(); if (u < DL) { const h = 6 + 12 * u / DL, p = 4 * Math.pow(Math.sin(Math.PI * (h - 6) / 12), 3); circ(ctx, X(h), Y(p), 6, '#ffc93c', '#e39a16', 2); }
    meter(ctx, 570, 410, 320, v, 40, [0, 10, 20, 30, 40], 'kWh'); };
  // R3: the battery cabinet, 48 V and 200 Ah; the meter shows the stored energy set
  const r3 = (ctx, v) => { house(ctx, BIG); const u = phase(), lv = soc(u);
    ctx.fillStyle = '#e9ecf2'; U.rr(ctx, 570, 214, 110, 160, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    for (let k = 0; k < 4; k++) { const y = 224 + k * 37; ctx.fillStyle = '#fff'; U.rr(ctx, 582, y, 86, 30, 5); ctx.fill(); ctx.strokeStyle = '#9aa1b2'; ctx.lineWidth = 1.5; ctx.stroke();
      const full = Math.max(0, Math.min(1, lv * 4 - (3 - k))); ctx.fillStyle = '#7fbf72'; if (full > 0) ctx.fillRect(586, y + 4, 78 * full, 22); }
    ctx.fillStyle = DARK; ctx.fillRect(604, 206, 14, 8); ctx.fillRect(632, 206, 14, 8);
    data(ctx, ['V = 48 V', 'Q = 200 Ah'], 710, 260); meter(ctx, 570, 410, 320, v, 20, [0, 5, 10, 15, 20], 'kWh'); };
  // R4: the evening; the clock shades the hours set on the slider, starting at 6 pm
  const r4 = (ctx, v) => { house(ctx, BIG); data(ctx, ['E = 9 kWh', 'P = 1.5 kW'], 545, 240);
    const x = 790, y = 360, R = 92; circ(ctx, x, y, R, '#fff', DARK, 3); const a0 = Math.PI / 2, a1 = a0 + Math.max(0, Math.min(12, v)) / 12 * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + k / 12 * TAU; line(ctx, x + (R - 10) * Math.cos(a), y + (R - 10) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, 2);
      txt(ctx, String(k || 12), x + (R - 24) * Math.cos(a), y + (R - 24) * Math.sin(a) + 5, SOFT, 14, 'center'); }
    line(ctx, x, y, x + (R - 30) * Math.cos(a1), y + (R - 30) * Math.sin(a1), VIO, 4); line(ctx, x, y, x, y + R - 40, DARK, 2); dot(ctx, x, y, VIO, 5);
    // a small battery lighting a lamp at the steady 1.5 kW of the round (the same whatever the slider says)
    const lx = 600, ly = 330; circ(ctx, lx, ly, 28, 'rgba(255,214,90,.3)'); circ(ctx, lx, ly, 15, '#ffe08a', DARK, 2); ctx.fillStyle = DARK; ctx.fillRect(lx - 7, ly + 14, 14, 10);
    line(ctx, lx, ly + 24, lx, 420, CABLE, 3); ctx.fillStyle = '#e9ecf2'; U.rr(ctx, lx - 22, 420, 44, 54, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = DARK; ctx.fillRect(lx - 6, 415, 12, 6); ctx.fillStyle = '#7fbf72'; ctx.fillRect(lx - 14, 446, 28, 20); dots(ctx, [[lx, 420], [lx, ly + 24]], 1, 1, '#f2a516'); };
  // R5: the inverter turns 20 kWh of DC into AC; the AC band is as wide as the value set, the rest leaves as heat
  const r5 = (ctx, v) => { house(ctx, BIG); const k = 4.2, wIn = 20 * k, wOut = Math.max(0, v) * k, wLoss = Math.max(0, 20 - v) * k, yc = 330, t = now();
    ctx.fillStyle = 'rgba(242,165,22,.55)'; ctx.fillRect(545, yc - wIn / 2, 140, wIn); txt(ctx, 'DC', 560, yc + 6, '#6a4a08', 17);
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 680, yc - 56, 64, 112, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke(); txt(ctx, 'η = 95 %', 712, yc + 80, VIO, 16, 'center');
    ctx.strokeStyle = '#7d8496'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 16; j++) { const x = 690 + j * 2.75, y = yc + 12 * Math.sin(j / 16 * TAU + t * 2); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    if (wOut > 0.5) { ctx.fillStyle = 'rgba(123,92,255,.45)'; ctx.fillRect(744, yc - wOut / 2, 150, wOut); txt(ctx, 'AC', 870, yc + 6, '#3d2b8c', 17, 'center'); }
    if (wLoss > 0.5) { ctx.fillStyle = 'rgba(232,106,74,.4)'; ctx.fillRect(712 - wLoss / 2, 236, wLoss, yc - 56 - 236); }
    // the heat: wavy lines rising from the top of the inverter, more of them the more energy is not passed on
    const nh = Math.min(6, Math.round(wLoss / 8)); for (let j = 0; j < nh; j++) { const x = 712 + (j - (nh - 1) / 2) * 9, p = fr(t * 0.5 + j * 0.37); ctx.globalAlpha = 1 - p; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
      for (let q = 0; q <= 6; q++) { const yy = 234 - q * 4 - p * 22, xx = x + 3 * Math.sin(q * 0.9 + t * 3); q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.globalAlpha = 1; }
    if (wLoss > 0.5) txt(ctx, T('heat'), 760, 228, RED, 15);
    data(ctx, ['20 kWh'], 560, 236, '#6a4a08'); };
  // R6: the house and the loads that run at the same time at the busiest moment (the given loads only)
  const r6d = ctx => { house(ctx, { x:58, y:106, s:0.8 }); r6x(ctx); };
  const r6x = ctx => { const y = 470; const ic = ['kettle', 'washer', 'tv', 'fridge'], kws = [2, 0.6, 0.4, 0.2];
    ic.forEach((kind, i) => { const x = 70 + i * 116; ctx.fillStyle = '#fff'; U.rr(ctx, x - 50, y - 38, 100, 76, 10); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#d5d9e2'; ctx.strokeStyle = DARK; ctx.lineWidth = 2;
      if (kind === 'kettle') { ctx.beginPath(); ctx.moveTo(x - 14, y + 6); ctx.lineTo(x - 10, y - 20); ctx.lineTo(x + 10, y - 20); ctx.lineTo(x + 14, y + 6); ctx.closePath(); ctx.fill(); ctx.stroke(); line(ctx, x + 12, y - 10, x + 22, y - 18, DARK, 3);
        for (let j = 0; j < 2; j++) { const p = fr(now() * 0.6 + j * 0.5); ctx.globalAlpha = 1 - p; line(ctx, x - 3 + j * 6, y - 24 - p * 8, x - 1 + j * 6, y - 29 - p * 8, '#9aa1b2', 2); ctx.globalAlpha = 1; } }
      if (kind === 'washer') { ctx.fillRect(x - 16, y - 22, 32, 32); ctx.strokeRect(x - 16, y - 22, 32, 32); circ(ctx, x, y - 5, 10, '#fff', DARK, 2); const a = now() * 3; line(ctx, x, y - 5, x + 8 * Math.cos(a), y - 5 + 8 * Math.sin(a), DARK, 2); }
      if (kind === 'tv') { ctx.fillStyle = '#2f3445'; ctx.fillRect(x - 20, y - 22, 40, 26); ctx.fillStyle = 'rgba(120,170,230,' + (0.5 + 0.2 * Math.sin(now() * 1.5)).toFixed(2) + ')'; ctx.fillRect(x - 17, y - 19, 34, 20); line(ctx, x, y + 4, x, y + 9, DARK, 3); line(ctx, x - 9, y + 9, x + 9, y + 9, DARK, 3); }
      if (kind === 'fridge') { ctx.fillRect(x - 12, y - 26, 24, 36); ctx.strokeRect(x - 12, y - 26, 24, 36); line(ctx, x - 12, y - 12, x + 12, y - 12, DARK, 2); line(ctx, x + 7, y - 22, x + 7, y - 16, DARK, 2); line(ctx, x + 7, y - 7, x + 7, y + 2, DARK, 2); }
      txt(ctx, kws[i] + ' kW', x, y + 30, VIO, 15, 'center'); }); };
  // R7: the breaker panel, labelled
  const r7 = ctx => house(ctx, SMALL, { brk:true });
  // R8: neutral picture: the Sun moves and the panels glint, but no energy flows are acted out
  const r8 = ctx => house(ctx, SMALL, { still:true });

  /* ================= H120 · Home Solar & Battery ================= */
  G('w-energy')('H120', 'hssolarhome', '☀️', 'Home Solar & Battery', 'Solar Power and Storage: P = n × P₁, E = P × t, E = V × Ah',
    'Solar panels turn sunlight into DC electricity. Their <b>power</b> (in watts) says how fast they deliver energy, so an array of n panels gives <b>P = n × P₁</b>. <b>Energy</b> is power × time, measured in kilowatt-hours: a day\'s output is about the array power × the <b>peak-sun hours</b> (the hours of full sunshine that would give the same energy). A battery stores <b>E = V × Ah</b> (volts × amp-hours gives watt-hours), and it runs a load for <b>t = E ÷ P</b>. The inverter turns DC into the AC the home uses and wastes a few per cent as heat (<b>efficiency η</b>), and its AC rating must cover every load that runs <b>at the same time</b>. A hybrid system uses solar first, stores the surplus, and lets the grid fill any gap. Breakers protect the wires from overload and let each part be switched off for servicing. Choosing, wiring and installing a real system is work for licensed electricians; this game is only about the physics and the energy sums.',
    'P = n × P₁      E = P × t      E (Wh) = V × Ah      t = E ÷ P      E_AC = E_DC × η      1 kW = 1000 W,  1 kWh = 1000 Wh',
    'Watts measure power (how fast); watt-hours measure energy (how much). Power × hours = energy, and energy ÷ power = hours. Divide by 1000 to turn W into kW and Wh into kWh.',
    'Find your home\'s electricity bill: it counts energy in kWh. Read the power label (in W) on a kettle or a fan and work out how many kWh it uses in a week of normal use.',
    [ pic('Array power', 'The roof has <b>10 panels</b>, each rated <b>400 W</b> in full sunshine. Set the power of the whole array, in kW.', 4, [0, 8, 0.1, 'array power (kW)'],
        'P = n × P₁ = 10 × 400 W = 4000 W, and 4000 ÷ 1000 = 4 kW.', r1),
      pic('Energy in a day', 'The <b>4 kW</b> array gets about <b>5 peak-sun hours</b> a day: the same energy as 5 hours of full sunshine. Set the energy it makes in a day, in kWh.', 20, [0, 40, 0.5, 'energy per day (kWh)'],
        'E = P × t = 4 kW × 5 h = 20 kWh. The real sunshine rises and falls through the day, but the area under the curve equals the 4 kW × 5 h box.', r2),
      pic('Battery energy', 'The battery is rated <b>48 V</b> and <b>200 Ah</b>. Set the energy it stores, in kWh.', 9.6, [0, 20, 0.1, 'battery energy (kWh)'],
        'E = V × Ah = 48 × 200 = 9600 Wh, and 9600 ÷ 1000 = 9.6 kWh.', r3),
      pic('Evening runtime', 'After sunset the battery has <b>9 kWh</b> it can use, and the home draws a steady <b>1.5 kW</b>. For how many hours can the battery run the home?', 6, [0, 12, 0.5, 'runtime (h)'],
        't = E ÷ P = 9 kWh ÷ 1.5 kW = 6 h, so from 6 pm the battery lasts until midnight.', r4),
      pic('Inverter loss', 'The panels send <b>20 kWh</b> of DC energy to the inverter in a day, and the inverter is <b>95 %</b> efficient. Set the AC energy it delivers to the home, in kWh.', 19, [0, 25, 0.5, 'AC energy (kWh)'],
        'E_AC = E_DC × η = 20 × 0.95 = 19 kWh. The other 20 − 19 = 1 kWh is turned into heat in the inverter.', r5),
      chp('Inverter size', 'At the busiest moment these run at the <b>same time</b>: kettle <b>2 kW</b>, washing machine <b>0.6 kW</b>, lights and TV <b>0.4 kW</b>, fridge <b>0.2 kW</b>. The inverter\'s AC power rating must cover them all. Which rating suits?',
        ['2 kW: covers the biggest single appliance', '3 kW: close enough to the 3.2 kW total', '5 kW: more than the 3.2 kW at once', '10 kW: the energy the home uses in a day'], 3,
        'Add the loads that run together: 2 + 0.6 + 0.4 + 0.2 = 3.2 kW. A 3 kW unit would be overloaded and shut down, so the next size up, 5 kW, is needed. A rating in kW is power at one moment, not the energy (kWh) used in a day.', r6d),
      chp('What breakers do', 'The system has <b>breakers</b> and isolating switches between the panels, the inverter, the battery, the grid and the home\'s circuits. What are they for?',
        ['Switch off each part for safe servicing; trip on overload', 'Store spare solar energy so the home can use it at night', 'Raise the voltage of the panels so the grid accepts it', 'Make the panels turn more of the sunlight into power'], 1,
        'A breaker opens the circuit by itself when the current is too big for the wire, so the wire cannot overheat; switched off by hand, it cuts power to one part so a licensed electrician can work on it safely. Breakers do not store energy, make energy or change voltage.', r7),
      chp('Choosing the source', 'A <b>hybrid inverter</b> can use the panels, the battery and the grid. On a normal day, in what order does it usually supply the home?',
        ['Grid first, then the battery, and the solar panels last', 'Battery first; solar power is only used to charge it', 'Solar only; the home goes dark whenever it falls short', 'Solar first, surplus charges the battery, grid fills gaps'], 4,
        'Sunlight costs nothing, so solar supplies the home first. Any surplus charges the battery, and once the battery is full it can go to the grid where that is allowed. When solar and battery fall short (at night, or with a big load) the grid fills the gap, so the home never goes dark.', r8) ]);
})();
