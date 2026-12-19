/* ================= HIGH SCHOOL · Real world · Sports · Stadium Gates: Fill & Empty (syllabus topic H186) =================
   A stadium bowl seen from above (fictional teams' fans in blue and red) beside an entry plaza with a column of turnstiles.
   Fans flow as dots along lanes through the turnstiles; the bowl's seats fill and empty in calm loops; after the game the
   fans stream out through exits around the rim. Loops run at a fixed pace for every slider value and show no timer, so the
   motion never acts out an answer. In the choice round the arrival and gate flows are shown as dot streams of honest
   density (1400 against 1000 a minute) with the space in front of the gates left unknown.
   Eight rounds: time to let everyone in, turnstiles needed, the late-rush arrival rate, what happens when arrivals beat the
   gates, the queue at kickoff, the wait by Little's law, time to empty through 20 exits, and exits needed to empty in 8 min.
   Fictional venue only; no real league, club or logo. Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · American Football: Stadium Gates';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = (x, m) => ((x % m) + m) % m;
  const HAWK = '#2f6fb5', RAM = '#c2492f', GOLD = '#e0b12f', EDGE = '#d4cfe6', STEEL = '#6d7486', GREY = '#d3d7e2';
  const hash = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };   // fixed seeded numbers, never random per frame
  const fanCol = i => i % 2 ? RAM : HAWK;
  const panel = (ctx, x, y, w, h, r = 14, fill = 'rgba(255,255,255,.9)') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };
  // many dots of one colour in a single path (light work per frame)
  const dots = (ctx, pts, col, R) => { if (!pts.length) return; ctx.fillStyle = col; ctx.beginPath(); pts.forEach(([x, y]) => { ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, TAU); }); ctx.fill(); };

  /* ---- small icons used beside the given numbers (no words on the canvas) ---- */
  const iconFans = (ctx, x, y) => { dot(ctx, x - 7, y - 5, HAWK, 5); dot(ctx, x + 5, y - 5, RAM, 5); dot(ctx, x - 1, y - 14, HAWK, 5); };
  const iconGate = (ctx, x, y, a = 0.5) => { ctx.fillStyle = STEEL; U.rr(ctx, x - 3, y - 16, 6, 18, 2); ctx.fill(); ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let k = 0; k < 3; k++) { const q = a + k * TAU / 3; ctx.moveTo(x, y - 9); ctx.lineTo(x + 10 * Math.cos(q), y - 9 + 10 * Math.sin(q)); } ctx.stroke(); };
  const iconExit = (ctx, x, y) => { ctx.fillStyle = GOLD; U.rr(ctx, x - 7, y - 18, 14, 20, 3); ctx.fill(); ctx.strokeStyle = '#8a7420'; ctx.lineWidth = 1.5; ctx.stroke(); dot(ctx, x + 3, y - 8, '#8a7420', 1.8); };
  const iconClock = (ctx, x, y, frac = 0.25) => { ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - 8, 9, 0, TAU); ctx.stroke(); line(ctx, x, y - 8, x, y - 14, SOFT, 2); line(ctx, x, y - 8, x + 6 * Math.sin(frac * TAU), y - 8 - 6 * Math.cos(frac * TAU), SOFT, 2); };
  // the given numbers, each after its icon: list of [icon, text]
  const data = (ctx, list, x = 40, y = 150, gap = 28) => list.forEach(([ic, s], i) => { const yy = y + i * gap; ({ fans:iconFans, gate:iconGate, exit:iconExit, clock:iconClock })[ic](ctx, x + 8, yy + 2); txt(ctx, s, x + 26, yy, VIO, 19); });

  /* ---- the stadium bowl from above: rings of seats around a field; f = fraction of seats filled ---- */
  const BX = 665, BY = 352, BRX = 245, BRY = 128;
  const SEATS = []; for (let r = 0; r < 4; r++) { const rx = BRX - 18 - r * 20, ry = BRY - 14 - r * 13, n = 58 - r * 7;
    for (let j = 0; j < n; j++) { const a = (j + 0.5 * (r % 2)) / n * TAU; SEATS.push({ x:BX + rx * Math.cos(a), y:BY + ry * Math.sin(a), c:SEATS.length % 2 }); } }
  const RANK = []; SEATS.map((s, i) => i).sort((a, b) => hash(a + 7) - hash(b + 7)).forEach((i, k) => { RANK[i] = k; });   // seeded fill order
  const clockFace = (ctx, x, y, r, frac) => { ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#2f3445'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 12; k++) { const q = k * TAU / 12; line(ctx, x + (r - 5) * Math.sin(q), y - (r - 5) * Math.cos(q), x + (r - 1) * Math.sin(q), y - (r - 1) * Math.cos(q), '#2f3445', k % 3 ? 1 : 2); }
    line(ctx, x, y, x + (r - 7) * Math.sin(frac * TAU), y - (r - 7) * Math.cos(frac * TAU), RAM, 2.5); dot(ctx, x, y, '#2f3445', 2.5); };
  // o.exits: number of exits drawn on the rim; o.out: fans streaming out of them; o.clock: a clock in the middle of the field
  const bowl = (ctx, f, o = {}) => { const t = now();
    ctx.fillStyle = '#dde1ea'; ctx.beginPath(); ctx.ellipse(BX, BY, BRX, BRY, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#eef0f5'; ctx.beginPath(); ctx.ellipse(BX, BY, BRX - 98, BRY - 64, 0, 0, TAU); ctx.fill();
    // the field: end zones in the two (fictional) teams' colours, white yard lines
    const fx = BX - 112, fy = BY - 40, fw = 224, fh = 80; ctx.fillStyle = '#46a653'; U.rr(ctx, fx, fy, fw, fh, 6); ctx.fill();
    ctx.fillStyle = HAWK; ctx.fillRect(fx + 2, fy + 2, 18, fh - 4); ctx.fillStyle = RAM; ctx.fillRect(fx + fw - 20, fy + 2, 18, fh - 4);
    for (let k = 1; k < 10; k++) line(ctx, fx + 20 + k * 18.4, fy + 3, fx + 20 + k * 18.4, fy + fh - 3, 'rgba(255,255,255,' + (k % 2 ? 0.45 : 0.85) + ')', 1.5);
    if (o.clock != null) clockFace(ctx, BX, BY, 24, o.clock);
    const nf = Math.round(clamp(f, 0, 1) * SEATS.length), fill = [[], []], empty = [];
    SEATS.forEach((s, i) => (RANK[i] < nf ? fill[s.c] : empty).push([s.x, s.y])); dots(ctx, empty, GREY, 4.2); dots(ctx, fill[0], HAWK, 4.2); dots(ctx, fill[1], RAM, 4.2);
    const n = Math.round(clamp(o.exits || 0, 0, 60));
    for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * TAU - Math.PI / 2, c = Math.cos(a), s = Math.sin(a), ex = BX + BRX * c, ey = BY + BRY * s;
      if (o.out) for (let j = 0; j < 2; j++) { const u = mod(t * 0.45 + j * 0.5 + hash(k) * 0.9, 1), r = 0.93 + 0.2 * u; ctx.globalAlpha = 1 - u; dot(ctx, BX + BRX * r * c, BY + BRY * r * s, fanCol(k + j), 3.2); ctx.globalAlpha = 1; }
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(a + Math.PI / 2); ctx.fillStyle = GOLD; U.rr(ctx, -5, -4, 10, 8, 2); ctx.fill(); ctx.strokeStyle = '#8a7420'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); } };
  // calm loops of the fill level, the same pace for every round and value; complete (part full) at t = 0
  const fillLoop = t => { const tt = mod(t + 3, 10); return tt < 7 ? tt / 7 : tt < 8.5 ? 1 : 1 - (tt - 8.5) / 1.5; };
  const emptyLoop = t => { const tt = mod(t + 2, 9); return tt < 1.2 ? { f:1, out:false } : tt < 7.2 ? { f:1 - (tt - 1.2) / 6, out:true } : tt < 7.8 ? { f:0, out:false } : { f:(tt - 7.8) / 1.2, out:false }; };

  /* ---- the entry plaza with a column of 8 turnstiles (each one drawn stands for many) ---- */
  const PX0 = 30, PY0 = 212, PW = 380, PH = 268, GX = 372, GY0 = 236, GDY = 31, NG = 8;
  const plaza = ctx => { panel(ctx, PX0, PY0, PW, PH, 14, '#f4f1ea'); for (let i = 0; i <= NG; i++) line(ctx, PX0 + 10, GY0 - GDY / 2 + i * GDY, GX - 16, GY0 - GDY / 2 + i * GDY, 'rgba(150,140,120,.2)', 1.5); };
  const turnstiles = (ctx, t, x = GX, y0 = GY0, dy = GDY, n = NG, spin = 1.2) => { ctx.fillStyle = STEEL; for (let i = 0; i < n; i++) { U.rr(ctx, x - 4, y0 + i * dy - 12, 8, 24, 3); ctx.fill(); }
    ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const q = t * spin + i * 0.7 + k * TAU / 3, cy = y0 + i * dy; ctx.moveTo(x, cy); ctx.lineTo(x + 11 * Math.cos(q), cy + 11 * Math.sin(q)); } ctx.stroke(); };
  // fans walking along each lane from xa, through the turnstiles and on towards the bowl; dens dots per lane
  const V = 38;   // walking speed on the screen, px/s, the same everywhere
  const flow = (ctx, t, xa, dens) => { const L = BX - BRX - xa;
    for (let i = 0; i < NG; i++) for (let j = 0; j < dens; j++) { const u = mod(t * V / L + j / dens + hash(i + 50) * 0.7, 1), x = xa + L * u, y = GY0 + i * GDY + Math.sin(u * 9 + i) * 2.5;
      ctx.globalAlpha = x > GX + 8 ? clamp(1 - (x - GX - 8) / (BX - BRX - GX - 8), 0, 1) : clamp(u * 8, 0, 1); dot(ctx, x, y, fanCol(i + j), 4.5); } ctx.globalAlpha = 1; };
  // a queue in front of the turnstiles: len dots deep in every lane (may be fractional), moving forward like a conveyor;
  // new fans walk in from the left to the back of it. hl: ring one fan in lane 3 and follow them to the gate.
  const queue = (ctx, t, len, hl) => { const s = mod(t * 0.9, 1), xq = p => p >= 0 ? GX - 20 - p * 13 : GX - 20 - p * 60, back = GX - 20 - len * 13;
    for (let i = 0; i < NG; i++) { const ly = GY0 + i * GDY;
      for (let c = 0; c <= Math.ceil(len) + 1; c++) { const p = c - s; if (p > len) continue; const a = p < 0 ? 1 + p : clamp(len - p, 0, 1);
        ctx.globalAlpha = clamp(a, 0, 1); dot(ctx, xq(p), ly + (p >= 0 ? Math.sin(c * 1.9 + i) * 3 : 0), fanCol(i + c), 4.5); }
      for (let j = 0; j < 3; j++) { const L = Math.max(10, back - PX0 - 14), u = mod(t * V / L + j / 3 + hash(i) * 0.8, 1); ctx.globalAlpha = Math.min(clamp(u * 8, 0, 1), clamp((1 - u) * 8, 0, 1)); dot(ctx, PX0 + 14 + L * u, ly + Math.sin(u * 8 + i) * 2.5, fanCol(i + j + 1), 4.5); } }
    ctx.globalAlpha = 1;
    if (hl) { const L = Math.round(len), p = L - mod(t * 0.9, L + 1); if (p > -0.9) { ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(xq(p), GY0 + 3 * GDY, 8.5, 0, TAU); ctx.stroke(); } } };

  // a horizontal bar for the student's own value on a fixed scale, with tick labels
  const valBar = (ctx, v, x, y, w, max, ticks) => { ctx.fillStyle = '#eef0f6'; U.rr(ctx, x, y, w, 20, 7); ctx.fill(); const f = clamp(v / max, 0, 1);
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.8)'; U.rr(ctx, x, y, Math.max(8, w * f), 20, 7); ctx.fill(); } ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; U.rr(ctx, x, y, w, 20, 7); ctx.stroke();
    ticks.forEach(q => { line(ctx, x + w * q / max, y + 20, x + w * q / max, y + 27, SOFT, 1.5); txt(ctx, String(q).replace(/\B(?=(\d{3})+$)/, ' '), x + w * q / max, y + 42, SOFT, 12, 'center'); }); };

  // choice rounds: picture on the left (x < 505), the four options drawn as boxes on the right, long options wrap
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const fits = (ctx, rows, size, W) => { ctx.save(); ctx.font = FONT(size); const ok = rows.every(q => ctx.measureText(q).width <= W); ctx.restore(); return ok; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || !fits(ctx, rows, size, 350)) && size > 11) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };

  /* ---- round pictures: the plaza on the left (x 30–410), the bowl on the right (x 420–910, y 224–480) ---- */
  // R1: fans flow through the turnstiles while the bowl fills and empties in a calm loop
  const r1 = ctx => { const t = now(); plaza(ctx); flow(ctx, t, PX0 + 14, 6); turnstiles(ctx, t); bowl(ctx, fillLoop(t)); data(ctx, [['fans', '60 000'], ['gate', '80 × 10 / min']]); };
  // R2: the student's number of turnstiles, drawn as a grid (20 per row)
  const r2 = (ctx, v) => { const t = now(), n = clamp(Math.round(v), 0, 200); panel(ctx, PX0, PY0, PW, PH, 14, '#f4f1ea');
    ctx.fillStyle = STEEL; for (let k = 0; k < n; k++) { const x = 52 + (k % 20) * 17.4, y = 236 + Math.floor(k / 20) * 24.6; ctx.fillRect(x - 1.5, y - 7, 3, 14); }
    ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 1.6; ctx.beginPath();
    for (let k = 0; k < n; k++) { const x = 52 + (k % 20) * 17.4, y = 236 + Math.floor(k / 20) * 24.6; for (let j = 0; j < 3; j++) { const q = t * 1.2 + k * 0.37 + j * TAU / 3; ctx.moveTo(x, y); ctx.lineTo(x + 6 * Math.cos(q), y + 6 * Math.sin(q)); } } ctx.stroke();
    bowl(ctx, fillLoop(t)); data(ctx, [['fans', '60 000'], ['clock', '60 min'], ['gate', '10 / min']], 40, 136, 26); };
  // R3: arrivals over the 90 minutes before kickoff (30 % in the first 60 min, 70 % in the last 30), bar heights ∝ arrival rate;
  // a cursor sweeps the timeline and the bowl fills with the fans who have arrived so far; the student's rate fills a bar
  const r3 = (ctx, v) => { const t = now(), tc = mod(t + 3, 10), m = tc < 8 ? -90 + 90 * tc / 8 : 0, cum = m < -30 ? 0.3 * (m + 90) / 60 : 0.3 + 0.7 * (m + 30) / 30;
    panel(ctx, PX0, PY0, PW, PH + 20); const Xm = q => 60 + (q + 90) / 90 * 320, yb = 392, h1 = 34, h2 = h1 * 14 / 3;
    [[-90, -30, h1, HAWK], [-30, 0, h2, RAM]].forEach(([a, b, h, col]) => { ctx.fillStyle = col === HAWK ? 'rgba(47,111,181,.22)' : 'rgba(194,73,47,.22)'; ctx.fillRect(Xm(a), yb - h, Xm(b) - Xm(a), h);
      const e = clamp(m, a, b); if (e > a) { ctx.fillStyle = col === HAWK ? 'rgba(47,111,181,.6)' : 'rgba(194,73,47,.6)'; ctx.fillRect(Xm(a), yb - h, Xm(e) - Xm(a), h); } });
    txt(ctx, '30 %', (Xm(-90) + Xm(-30)) / 2, yb - h1 - 8, HAWK, 16, 'center'); txt(ctx, '70 %', (Xm(-30) + Xm(0)) / 2, yb - h2 + 22, '#8f3320', 16, 'center');
    line(ctx, Xm(-90), yb, Xm(0) + 8, yb, INK, 2); [-90, -60, -30, 0].forEach(q => { line(ctx, Xm(q), yb, Xm(q), yb + 6, SOFT, 1.5); txt(ctx, (q < 0 ? '−' : '') + Math.abs(q), Xm(q), yb + 21, SOFT, 13, 'center'); });
    line(ctx, Xm(m), yb, Xm(m), yb - h2 - 8, '#2f3445', 2); dot(ctx, Xm(m), yb - h2 - 8, '#2f3445', 4);
    valBar(ctx, v, 60, 432, 320, 3000, [0, 1000, 2000, 3000]);
    bowl(ctx, cum); data(ctx, [['fans', '60 000'], ['clock', '90 min']]); };
  // R4 (choice): arrivals (dense stream) and the gates' flow (thinner stream), same walking speed, so the dot density shows each rate;
  // the space in front of the gates is left as an unknown
  const r4 = ctx => { const t = now(), x0 = 36, xb = 214, xg = 322, x1 = 497, ly = i => 196 + i * 54;
    panel(ctx, 16, 112, 488, 372); txt(ctx, '1400 / min', (x0 + xb) / 2, 160, VIO, 19, 'center'); txt(ctx, '1000 / min', (xg + x1) / 2, 160, VIO, 19, 'center'); iconGate(ctx, xg, 168, t * 1.2);
    for (let i = 0; i < 5; i++) { const y = ly(i);
      for (let j = 0; j < 7; j++) { const u = mod(t * V / (xb - x0) + j / 7 + hash(i + 9) * 0.6, 1); ctx.globalAlpha = Math.min(clamp(u * 8, 0, 1), clamp((1 - u) * 6, 0, 1)); dot(ctx, x0 + (xb - x0) * u, y + Math.sin(u * 8 + i) * 2.5, fanCol(i + j), 4.5); }
      for (let j = 0; j < 5; j++) { const u = mod(t * V / (x1 - xg) + j / 5 + hash(i + 19) * 0.6, 1); ctx.globalAlpha = Math.min(clamp(u * 8, 0, 1), clamp((1 - u) * 6, 0, 1)); dot(ctx, xg + (x1 - xg) * u, y + Math.sin(u * 8 + i) * 2.5, fanCol(i + j + 1), 4.5); } }
    ctx.globalAlpha = 1; ctx.setLineDash([6, 6]); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 2; U.rr(ctx, xb + 4, 172, xg - xb - 22, 268, 12); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, '?', (xb + xg) / 2 - 7, 318, SOFT, 34, 'center'); turnstiles(ctx, t, xg, 196, 54, 5); };
  // R5: the queue in front of the gates builds up during the rush while a clock in the field runs from 30 min before kickoff to kickoff;
  // the bowl fills with the fans who got through (from 30 % to 80 % full)
  const r5 = ctx => { const t = now(), tt = mod(t + 2, 8), k = tt < 6 ? tt / 6 : tt < 7 ? 1 : 1 - (tt - 7);
    plaza(ctx); queue(ctx, t, 1 + 11 * k, false); turnstiles(ctx, t); bowl(ctx, 0.3 + 0.5 * k, { clock:0.5 + 0.5 * k }); data(ctx, [['fans', '+400 / min'], ['clock', '30 min']]); };
  // R6: a long, steady queue moving forward; one fan (ringed) is followed from the back to the gate
  const r6 = ctx => { const t = now(); plaza(ctx); queue(ctx, t, 11, true); turnstiles(ctx, t); bowl(ctx, 0.8); data(ctx, [['fans', '12 000'], ['gate', '1000 / min']]); };
  // R7: after the game the bowl empties through 20 exits in a calm loop; the student's time fills a bar
  const r7 = (ctx, v) => { const t = now(), e = emptyLoop(t); panel(ctx, PX0, PY0, PW, PH); bowl(ctx, e.f, { exits:20, out:e.out });
    for (let k = 0; k < 20; k++) iconExit(ctx, 62 + (k % 10) * 32, 262 + Math.floor(k / 10) * 36);
    valBar(ctx, v, 60, 380, 320, 40, [0, 10, 20, 30, 40]); iconClock(ctx, 70, 366); data(ctx, [['fans', '60 000'], ['exit', '20 × 250 / min']]); };
  // R8: the student's number of exits, on the rim of the bowl and as a grid of doors; the bowl empties at the same calm pace for every value
  const r8 = (ctx, v) => { const t = now(), e = emptyLoop(t), n = clamp(Math.round(v), 0, 60); panel(ctx, PX0, PY0, PW, PH); bowl(ctx, e.f, { exits:n, out:e.out });
    for (let k = 0; k < n; k++) iconExit(ctx, 62 + (k % 10) * 32, 254 + Math.floor(k / 10) * 36);
    data(ctx, [['fans', '60 000'], ['clock', '8 min'], ['exit', '250 / min']], 40, 136, 26); };

  /* ================= H186 · Stadium Gates: Fill & Empty ================= */
  G('w-sport')('H186', 'spfbgates', '🏟️', 'Stadium Gates: Fill & Empty', 'Flow and Queues: time = amount ÷ rate, wait = number waiting ÷ rate served',
    'The <b>flow rate</b> through a set of gates is the number of people who pass each minute: number of gates × people per gate per minute. The <b>time</b> to move a crowd is the number of people ÷ the flow rate, and the number of gates needed is the rate you need ÷ the rate of one gate. When people <b>arrive faster</b> than the gates can let them in, a <b>queue</b> grows by the difference every minute. <b>Little\'s law</b> links a queue to the wait: average wait = number waiting ÷ rate served. Stadium designers use these ideas to plan enough turnstiles for the rush before kickoff and enough exits for everyone to leave safely.',
    'rate = gates × rate per gate      time = people ÷ rate      gates = rate needed ÷ rate per gate      queue growth per minute = arrival rate − service rate      wait = number waiting ÷ rate served',
    'Work out the total rate first (gates × people per gate each minute), then divide the number of people by it. A queue grows each minute by arrivals minus the number let through.',
    'Time how long your class takes to leave the room through one door, then through two doors. Work out the people per minute for one door and predict how long the whole school would take to leave through all its exits.',
    [ pic('Filling up', 'A stadium holds <b>60 000</b> fans. It has <b>80</b> turnstiles, and each lets in <b>10</b> fans a minute. How many minutes does it take to let everyone in?', 75, [0, 150, 1, 'time to fill (min)'],
        'Rate = 80 × 10 = 800 fans a minute. Time = 60 000 ÷ 800 = 75 minutes.', r1),
      pic('Faster entry', 'The organisers want all <b>60 000</b> fans inside within <b>60 minutes</b>. If each turnstile lets in <b>10</b> fans a minute, how many turnstiles are needed?', 100, [0, 200, 1, 'turnstiles needed'],
        'Rate needed = 60 000 ÷ 60 = 1000 fans a minute. Turnstiles = 1000 ÷ 10 = 100.', r2),
      pic('The late rush', 'Fans do not arrive evenly: <b>70 %</b> of the <b>60 000</b> fans arrive in the last <b>30 minutes</b> before kickoff. How many fans arrive per minute during that rush?', 1400, [0, 3000, 10, 'arrival rate (fans/min)'],
        '70 % of 60 000 = 0.7 × 60 000 = 42 000 fans. Rate = 42 000 ÷ 30 = 1400 fans a minute.', r3),
      chp('Arrivals beat the gates', 'In the rush <b>1400</b> fans arrive each minute, but the <b>100</b> turnstiles let in only <b>1000</b> a minute. What happens in front of the gates?',
        ['No queue forms: the gates keep up', 'A queue grows by 1400 people a minute', 'A queue grows by 400 people a minute', 'The queue shrinks by 400 people a minute'], 3,
        'Each minute 1400 fans arrive but only 1000 get through, so 1400 − 1000 = 400 more people join the queue every minute.', r4),
      pic('The queue at kickoff', 'The queue grows by <b>400</b> people every minute during the <b>30-minute</b> rush, starting from no queue. How many people are still queuing at kickoff?', 12000, [0, 30000, 500, 'people queuing'],
        'The queue grows by 400 a minute for 30 minutes: 400 × 30 = 12 000 people still waiting at kickoff.', r5),
      pic('How long is the wait?', 'Little\'s law: average wait = number waiting ÷ rate served. With <b>12 000</b> people in the queue and <b>1000</b> let in each minute, how many minutes does a fan who joins the back wait?', 12, [0, 40, 1, 'wait (min)'],
        'Wait = 12 000 ÷ 1000 = 12 minutes: everyone in front of the fan must pass through first, at 1000 a minute.', r6),
      pic('Emptying the stadium', 'After the game all <b>60 000</b> fans leave through <b>20</b> exits, and each exit lets out <b>250</b> people a minute. How many minutes does it take to empty the stadium?', 12, [0, 40, 1, 'time to empty (min)'],
        'Exit rate = 20 × 250 = 5000 people a minute. Time = 60 000 ÷ 5000 = 12 minutes.', r7),
      pic('Design the exits', 'Safety planners want the stadium (<b>60 000</b> fans) empty within <b>8 minutes</b>. If each exit lets out <b>250</b> people a minute, how many exits are needed?', 30, [0, 60, 1, 'exits needed'],
        'Rate needed = 60 000 ÷ 8 = 7500 people a minute. Exits = 7500 ÷ 250 = 30, which is 60 000 ÷ (8 × 250) = 30.', r8) ]);
})();
