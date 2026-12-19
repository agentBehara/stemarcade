/* ================= HIGH SCHOOL · Real world · Transport: traffic-signal timing (syllabus topic H136) =================
   An original top-down city junction (two four-lane roads, zebra crossings, stop lines and loop detectors cut into the
   approach lanes) with a signal head for each road. The heads cycle on a fixed demo clock (main green, amber, all-red,
   side green, amber, all-red); queued cars wait over the loops and pull away only on their own green, and they come to
   rest at the stop line well before amber, so no car ever runs a red or hurries through an amber. A pedestrian crosses
   the side road while the main road has green. The green-wave round shows an avenue with three junctions whose demo
   greens follow one another so a steady platoon meets green after green.
   Eight rounds: stopping distance v t_r + v² ÷ 2a, amber time t_r + v ÷ 2a, the dilemma zone, all-red time
   (W + L) ÷ v, how a loop detector senses a car, green split in proportion to the flows, cars per green g ÷ h, and the
   green-wave offset d ÷ v.
   Motion rules: the signals and cars run only on the demo clock (a 20 s cycle with 3 s amber and 1 s all-red, chosen
   so it never times an answer); the slider only draws the student's own value (a distance bar, a stopwatch sweep, a
   green bar, a row of car icons, a second green band) in neutral colours. No signal colour, car or marker changes at
   the correct value. Placed in Real World → Transport & Logistics. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Transport · Traffic Signals';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x)), ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const ROAD = '#8e939f', GRASS = '#dcebd0', KERB = '#c6cad3', PAVE = '#eceae4', MARK = '#f4f4f0', YEL = '#e8c547', LOOPC = '#3b3f4c';
  const LAMP = { R:['#e5483f', '#5a2a2a', 'rgba(229,72,63,.35)'], A:['#f4b22e', '#5a4a24', 'rgba(244,178,46,.35)'], G:['#36c26b', '#24452f', 'rgba(54,194,107,.35)'] };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a part label with a thin leader line; long labels wrap inside maxW and shrink if one word is still too wide
  const tag = (ctx, key, px, py, lx, ly, side = 'r', maxW = 120) => { line(ctx, px, py, lx + (side === 'r' ? -4 : 4), ly - 5, '#4a4f63', 1.5); dot(ctx, px, py, '#4a4f63', 3);
    const s = T(key); ctx.save(); ctx.font = FONT(14); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur);
    const wide = Math.max(...rows.map(r => ctx.measureText(r).width)); ctx.restore(); const sz = wide > maxW ? Math.max(10, Math.floor(14 * maxW / wide)) : 14;
    rows.forEach((r, i) => { ctx.save(); ctx.font = FONT(sz); const w = ctx.measureText(r).width; ctx.restore(); const x0 = side === 'r' ? lx : lx - w;
      ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, x0 - 4, ly + i * 16 - 13, w + 8, 17, 5); ctx.fill(); txt(ctx, r, lx, ly + i * 16, '#2f3445', sz, side === 'r' ? 'left' : 'right'); }); };
  const data = (ctx, list, x = 530, y = 232, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 19));

  /* ---- the demo signal plan: a 20 s cycle (never an answer of any round) ----
     main road: green 0–8 s, amber 8–11 s, red 11–20 s;  side road: red 0–12 s, green 12–17 s, amber 17–19 s, red 19–20 s.
     So 11–12 s and 19–20 s are all-red. */
  const PER = 20;
  const phase = (road, t) => { const c = ((t % PER) + PER) % PER; return road === 'main' ? (c < 8 ? 'G' : c < 11 ? 'A' : 'R') : (c < 12 ? 'R' : c < 17 ? 'G' : c < 19 ? 'A' : 'R'); };

  // a signal head in side view: x, y top-left, s scale; st 'R' | 'A' | 'G'; dir 'h' or 'v' draws a small road-direction arrow under it
  const head = (ctx, x, y, st, s = 1, dir = null) => { const w = 28 * s, h = 76 * s;
    ctx.fillStyle = '#6b7080'; ctx.fillRect(x + w / 2 - 2.5 * s, y + h, 5 * s, 22 * s);
    ctx.fillStyle = '#2b2f3a'; U.rr(ctx, x, y, w, h, 6 * s); ctx.fill(); ctx.strokeStyle = '#151820'; ctx.lineWidth = 1.5; ctx.stroke();
    ['R', 'A', 'G'].forEach((k, i) => { const cy = y + 13 * s + i * 25 * s, on = st === k;
      if (on) circ(ctx, x + w / 2, cy, 12.5 * s, LAMP[k][2]);
      circ(ctx, x + w / 2, cy, 9 * s, on ? LAMP[k][0] : LAMP[k][1]);
      ctx.strokeStyle = '#151820'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(x + w / 2, cy, 11 * s, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); });
    if (dir) { const cx = x + w / 2, cy = y + h + 32 * s, L = 13 * s; ctx.fillStyle = '#fff'; U.rr(ctx, cx - 17 * s, cy - 11 * s, 34 * s, 22 * s, 5 * s); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1; ctx.stroke();
      if (dir === 'h') { arrow(ctx, cx, cy, cx + L, cy, '#4a4f63', 2); arrow(ctx, cx, cy, cx - L, cy, '#4a4f63', 2); }
      else { arrow(ctx, cx, cy, cx, cy - L * 0.75, '#4a4f63', 2); arrow(ctx, cx, cy, cx, cy + L * 0.75, '#4a4f63', 2); } } };

  // a car seen from above: centre (x, y), heading angle a, colour
  const car = (ctx, x, y, a, col, len = 25, wid = 13) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = 'rgba(0,0,0,.18)'; U.rr(ctx, -len / 2 + 1.5, -wid / 2 + 1.5, len, wid, 4); ctx.fill();
    ctx.fillStyle = col; U.rr(ctx, -len / 2, -wid / 2, len, wid, 4); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(40,50,70,.75)'; U.rr(ctx, len * 0.08, -wid / 2 + 2, len * 0.2, wid - 4, 2); ctx.fill(); U.rr(ctx, -len * 0.38, -wid / 2 + 2.5, len * 0.13, wid - 5, 2); ctx.fill();
    ctx.restore(); };
  const PAL = ['#5fa8e0', '#e86a6a', '#7dc27a', '#f2a541', '#b98ee0', '#4fb7a8', '#d97fb0', '#e9e4d8', '#6c7a96'];

  /* ---- the junction: centre (255, 318); each road is 100 px = 20 m wide (5 px per metre), two lanes each way;
     right-hand traffic. The picture fills x 14…500, y 112…512. ---- */
  const CX = 255, CY = 318, HW = 50, X0 = 14, X1 = 500, Y0 = 112, Y1 = 512;
  // approach lanes: (fixed coordinate c, unit direction d along x or y, stop position S of the car's front, road)
  const LANES = [
    { ax:'x', c:CY + 37.5, d:1, S:CX - HW - 23, road:'main' }, { ax:'x', c:CY + 12.5, d:1, S:CX - HW - 23, road:'main', sh:0.5 },
    { ax:'x', c:CY - 37.5, d:-1, S:CX + HW + 23, road:'main', sh:0.25 }, { ax:'x', c:CY - 12.5, d:-1, S:CX + HW + 23, road:'main', sh:0.75 },
    { ax:'y', c:CX - 37.5, d:1, S:CY - HW - 23, road:'side', sh:0.15 }, { ax:'y', c:CX - 12.5, d:1, S:CY - HW - 23, road:'side', sh:0.65 },
    { ax:'y', c:CX + 37.5, d:-1, S:CY + HW + 23, road:'side', sh:0.4 }, { ax:'y', c:CX + 12.5, d:-1, S:CY + HW + 23, road:'side', sh:0.9 } ];
  const GAP = 42, MOVE = 2 * GAP, WIN = { main:[0.6, 7.2], side:[12.6, 16.4] }, VEX = 70, TACC = 1.2;
  // distance gone after crossing the stop line, starting from rest: speed up over TACC s, then VEX px/s
  const gone = tau => tau <= 0 ? 0 : tau < TACC ? VEX * tau * tau / (2 * TACC) : VEX * (tau - TACC / 2);
  // positions (front of each car, measured along its lane, in the lane's own direction) of the cars of one lane at time t
  const laneCars = (L, t) => { const [w0, w1] = WIN[L.road], n = Math.floor(t / PER), c = t - n * PER, x = (c - w0) / (w1 - w0), m = MOVE * ease(x), out = [];
    // the queue keeps a slight lane-to-lane stagger so the two lanes don't move as one block
    const st = (L.sh || 0) * 10;
    for (let k = 0; k <= 4; k++) { const q = L.S - L.d * (k * GAP + st) + L.d * m; let p = q;
      if (k < 2 && x > (k ? 0.5 : 0)) { const tk = w0 + (k ? 0.5 : 0) * (w1 - w0), f = L.S + L.d * gone(c - tk); p = L.d > 0 ? Math.max(q, f) : Math.min(q, f); }
      out.push({ p, id:2 * n + k }); }
    return out; };
  const junction = (ctx, o = {}) => { const t = now();
    ctx.save(); U.rr(ctx, X0, Y0, X1 - X0, Y1 - Y0, 14); ctx.clip();
    ctx.fillStyle = GRASS; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    // pavements round each corner, then the roads
    ctx.fillStyle = PAVE; ctx.fillRect(X0, CY - HW - 12, X1 - X0, 2 * HW + 24); ctx.fillRect(CX - HW - 12, Y0, 2 * HW + 24, Y1 - Y0);
    ctx.fillStyle = ROAD; ctx.fillRect(X0, CY - HW, X1 - X0, 2 * HW); ctx.fillRect(CX - HW, Y0, 2 * HW, Y1 - Y0);
    ctx.strokeStyle = KERB; ctx.lineWidth = 2; [[X0, CY - HW, CX - HW, CY - HW], [CX + HW, CY - HW, X1, CY - HW], [X0, CY + HW, CX - HW, CY + HW], [CX + HW, CY + HW, X1, CY + HW],
      [CX - HW, Y0, CX - HW, CY - HW], [CX + HW, Y0, CX + HW, CY - HW], [CX - HW, CY + HW, CX - HW, Y1], [CX + HW, CY + HW, CX + HW, Y1]].forEach(([a, b, c, d]) => line(ctx, a, b, c, d, KERB, 2));
    // lane markings outside the box: dashed lane lines, a double yellow centre line
    ctx.setLineDash([10, 9]); [CY - 25, CY + 25].forEach(y => { line(ctx, X0, y, CX - HW - 24, y, MARK, 1.5); line(ctx, CX + HW + 24, y, X1, y, MARK, 1.5); });
    [CX - 25, CX + 25].forEach(x => { line(ctx, x, Y0, x, CY - HW - 24, MARK, 1.5); line(ctx, x, CY + HW + 24, x, Y1, MARK, 1.5); }); ctx.setLineDash([]);
    [-1.6, 1.6].forEach(e => { line(ctx, X0, CY + e, CX - HW - 24, CY + e, YEL, 1.5); line(ctx, CX + HW + 24, CY + e, X1, CY + e, YEL, 1.5);
      line(ctx, CX + e, Y0, CX + e, CY - HW - 24, YEL, 1.5); line(ctx, CX + e, CY + HW + 24, CX + e, Y1, YEL, 1.5); });
    // zebra crossings on all four arms (2 px clear of the box)
    ctx.fillStyle = MARK; for (let k = 0; k < 8; k++) { const u = CY - HW + 4 + k * 12.5;
      ctx.fillRect(CX - HW - 20, u, 17, 6.5); ctx.fillRect(CX + HW + 3, u, 17, 6.5); }
    for (let k = 0; k < 8; k++) { const u = CX - HW + 4 + k * 12.5; ctx.fillRect(u, CY - HW - 20, 6.5, 17); ctx.fillRect(u, CY + HW + 3, 6.5, 17); }
    // stop lines (approach half of each arm only) and loop detectors in each approach lane
    ctx.fillStyle = MARK; ctx.fillRect(CX - HW - 24, CY, 3.5, HW); ctx.fillRect(CX + HW + 20.5, CY - HW, 3.5, HW); ctx.fillRect(CX - HW, CY - HW - 24, HW, 3.5); ctx.fillRect(CX, CY + HW + 20.5, HW, 3.5);
    ctx.strokeStyle = LOOPC; ctx.lineWidth = 1.6; LANES.forEach(L => { const a = L.S - L.d * 6, b = L.S - L.d * 30, lo = Math.min(a, b);
      if (L.ax === 'x') { ctx.strokeRect(lo, L.c - 7, 24, 14); line(ctx, lo + 12, L.c + 7, lo + 12, L.c + 11.5, LOOPC, 1.2); }
      else { ctx.strokeRect(L.c - 7, lo, 14, 24); line(ctx, L.c + 7, lo + 12, L.c + 11.5, lo + 12, LOOPC, 1.2); } });
    // cars: queue over the loops, pull away on their own green only
    LANES.forEach((L, li) => laneCars(L, t).forEach(({ p, id }) => { const ctr = p - L.d * 12.5, col = PAL[((id % 9) + 9 + li * 4) % 9];
      const jg = 0.6 * Math.sin(t * 9 + id * 1.7 + li);   // a running engine: a slight idle shake
      if (L.ax === 'x') car(ctx, ctr, L.c + jg, L.d > 0 ? 0 : Math.PI, col); else car(ctx, L.c + jg, ctr, L.d > 0 ? Math.PI / 2 : -Math.PI / 2, col); }));
    // pedestrians cross the side road (north and south arms) while the main road has green; a 40 s loop so they walk there and back
    const c40 = ((t % (2 * PER)) + 2 * PER) % (2 * PER), go = c40 < PER ? ease((c40 - 0.8) / 6.2) : 1 - ease((c40 - PER - 0.8) / 6.2);
    const walker = (x, y, col, ph) => { circ(ctx, x, y, 6.5, col, '#2f3445', 1.5); circ(ctx, x, y, 3.2, '#5b4636'); const sw = 2.5 * Math.sin(ph); dot(ctx, x - 2 + sw, y + 8, '#2f3445', 2); };
    const ph = t * 7 * (Math.abs(go - 0.5) < 0.499 ? 1 : 0);
    walker(CX - HW - 6 + (2 * HW + 12) * go, CY - HW - 11, '#f28c38', ph); walker(CX + HW + 6 - (2 * HW + 12) * go, CY + HW + 11, '#7b5cff', ph + 1.5);
    ctx.restore();
    // signal heads: the main road's head at the south-west corner, the side road's at the north-west corner
    head(ctx, CX - HW - 58, CY + HW + 24, phase('main', t), 0.92, 'h'); head(ctx, CX - HW - 58, Y0 + 14, phase('side', t), 0.92, 'v');
    ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; U.rr(ctx, X0, Y0, X1 - X0, Y1 - Y0, 14); ctx.stroke();
    if (o.dims) { const y = CY - HW - 30, a = CX - HW, b = CX + HW; ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, b + 8, y - 30, 58, 24, 6); ctx.fill();
      line(ctx, a, y, b, y, INK, 2); line(ctx, a, y - 7, a, y + 7, INK, 2); line(ctx, b, y - 7, b, y + 7, INK, 2); txt(ctx, '20 m', b + 37, y - 12, INK, 16, 'center'); } };

  /* ---- slider readouts: only the student's own value, in neutral colours ---- */
  const stopwatch = (ctx, x, y, R, val, max, marks) => { const t = now(); circ(ctx, x, y, R, '#fff', '#4a4f63', 4); ctx.fillStyle = '#4a4f63'; U.rr(ctx, x - 9, y - R - 16, 18, 12, 3); ctx.fill();
    const a0 = -Math.PI / 2, a1 = a0 + cl(val, 0, max) / max * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.20)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 5, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < max; k++) { const a = a0 + k / max * TAU; line(ctx, x + (R - 9) * Math.cos(a), y + (R - 9) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), '#4a4f63', 2); }
    marks.forEach(m => { const a = a0 + m / max * TAU; txt(ctx, String(m), x + (R - 24) * Math.cos(a), y + (R - 24) * Math.sin(a) + 5, SOFT, 14, 'center'); });
    line(ctx, x, y, x + (R - 14) * Math.cos(a1), y + (R - 14) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5);
    // a small seconds tick that runs all the time (the same for every value)
    const b = a0 + fr(t / 4) * TAU; line(ctx, x, y, x + 16 * Math.cos(b), y + 16 * Math.sin(b), '#9aa0b5', 2); txt(ctx, 's', x, y + R + 22, SOFT, 15, 'center'); };
  // a distance ruler 0–100 m with a car at the start and a bar to the distance set
  const ruler = (ctx, v) => { const x0 = 560, y = 430, k = 3.6, t = now();
    ctx.fillStyle = '#9aa0ab'; U.rr(ctx, x0 - 34, y - 22, 34 + 100 * k + 10, 44, 8); ctx.fill(); ctx.setLineDash([10, 9]); line(ctx, x0 - 30, y, x0 + 100 * k + 6, y, MARK, 1.5); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(123,92,255,.45)'; ctx.fillRect(x0, y - 15, cl(v, 0, 100) * k, 30); ctx.strokeStyle = VIO; ctx.lineWidth = 2; ctx.strokeRect(x0, y - 15, cl(v, 0, 100) * k, 30);
    car(ctx, x0 - 14, y + 0.6 * Math.sin(t * 9), 0, '#5fa8e0', 25, 14);
    for (let m = 0; m <= 100; m += 10) { const x = x0 + m * k; line(ctx, x, y + 22, x, y + (m % 20 ? 28 : 32), '#4a4f63', 2); if (m % 20 === 0) txt(ctx, String(m), x, y + 50, SOFT, 14, 'center'); }
    txt(ctx, 'm', x0 + 100 * k + 22, y + 50, SOFT, 14, 'center'); };

  /* ---- choice boxes on the right: 20 px if it fits, else 17 px, else two lines at 17 px (smaller only if still too long) ---- */
  const fit = (ctx, s, W) => { ctx.save(); ctx.font = FONT(20); const w20 = ctx.measureText(s).width; ctx.font = FONT(17); const w17 = ctx.measureText(s).width;
    if (w20 <= W) { ctx.restore(); return { sz:20, rows:[s] }; } if (w17 <= W) { ctx.restore(); return { sz:17, rows:[s] }; }
    const ws = s.split(' '); let best = null;
    for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width); if (!best || m < best.m) best = { m, rows:[a, b] }; }
    ctx.restore(); if (!best) return { sz:Math.max(11, Math.floor(17 * W / w17)), rows:[s] };
    return { sz:best.m <= W ? 17 : Math.max(11, Math.floor(17 * W / best.m)), rows:best.rows }; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); const f = fit(ctx, T(o), 345);
      if (f.rows.length === 1) txt(ctx, f.rows[0], 572, y + 44, col, f.sz); else f.rows.forEach((s, j) => txt(ctx, s, 572, y + 32 + j * (f.sz + 5), col, f.sz)); }); };
    r._fit = fit; return r; };

  /* ---- the green-wave avenue: three junctions 175 px (= 400 m) apart; on the demo clock each signal turns green 5 s
     after the one before, and a platoon at a steady demo speed (175 px per 5 s) meets green at each. ---- */
  const AY = 300, AW = 30, JX = [90, 265, 440], SW = 24, VPL = 35;
  const avenue = ctx => { const t = now() + 8;   // shifted so the platoon is on screen at time 0
    ctx.save(); U.rr(ctx, X0, Y0, X1 - X0, Y1 - Y0, 14); ctx.clip(); ctx.fillStyle = GRASS; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    ctx.fillStyle = PAVE; ctx.fillRect(X0, AY - AW - 8, X1 - X0, 2 * AW + 16); JX.forEach(x => ctx.fillRect(x - SW - 8, Y0, 2 * SW + 16, Y1 - Y0));
    ctx.fillStyle = ROAD; ctx.fillRect(X0, AY - AW, X1 - X0, 2 * AW); JX.forEach(x => ctx.fillRect(x - SW, Y0, 2 * SW, Y1 - Y0));
    [-1.6, 1.6].forEach(e => { let x = X0; JX.forEach(j => { line(ctx, x, AY + e, j - SW - 14, AY + e, YEL, 1.5); x = j + SW + 14; }); line(ctx, x, AY + e, X1, AY + e, YEL, 1.5); });
    ctx.fillStyle = MARK; JX.forEach(j => { for (let k = 0; k < 5; k++) { const u = AY - AW + 3 + k * 12; ctx.fillRect(j - SW - 12, u, 9, 6); ctx.fillRect(j + SW + 3, u, 9, 6); }
      ctx.fillRect(j - SW - 15, AY, 3, AW); });
    // the platoon: three cars, lead from x = −100 to 600 every 20 s
    const lead = -100 + VPL * (((t % PER) + PER) % PER); [0, 1, 2].forEach(i => car(ctx, lead - i * 40 - 12.5, AY + 15, 0, PAL[i * 2 + 1]));
    ctx.restore();
    JX.forEach((j, i) => { const c = (((t - 2 - 5 * i) % PER) + PER) % PER, st = c < 9 ? 'G' : c < 11 ? 'A' : 'R'; head(ctx, j - SW - 34, AY + AW + 20, st, 0.72);
      if (i < 2) { ctx.fillStyle = '#fff'; U.rr(ctx, j - SW - 33, AY + AW + 102, 18, 20, 5); ctx.fill(); txt(ctx, 'AB'[i], j - SW - 24, AY + AW + 118, INK, 15, 'center'); } });
    const y = AY - AW - 40; line(ctx, JX[0], y, JX[1], y, INK, 2); line(ctx, JX[0], y - 7, JX[0], y + 7, INK, 2); line(ctx, JX[1], y - 7, JX[1], y + 7, INK, 2);
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, (JX[0] + JX[1]) / 2 - 34, y - 32, 68, 24, 6); ctx.fill(); txt(ctx, '400 m', (JX[0] + JX[1]) / 2, y - 14, INK, 16, 'center');
    ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; U.rr(ctx, X0, Y0, X1 - X0, Y1 - Y0, 14); ctx.stroke(); };

  /* ---- round pictures ---- */
  const r1 = (ctx, v) => { junction(ctx); data(ctx, ['v = 15 m/s', 't_r = 1 s', 'a = 3 m/s²']); ruler(ctx, v); };
  const r2 = (ctx, v) => { junction(ctx); data(ctx, ['v = 15 m/s', 't_r = 1 s', 'a = 3 m/s²']); stopwatch(ctx, 810, 385, 72, v, 8, [0, 2, 4, 6]); };
  const r3 = ctx => { junction(ctx); tag(ctx, 'stop line', CX + HW + 22, CY - 20, 360, 172, 'r'); tag(ctx, 'pedestrian crossing', CX + 30, CY + HW + 12, 330, 440, 'r', 140); };
  const r4 = (ctx, v) => { junction(ctx, { dims:true }); data(ctx, ['W = 20 m', 'L = 5 m', 'v = 12.5 m/s']); stopwatch(ctx, 810, 385, 72, v, 6, [0, 2, 4]); };
  const r5 = ctx => { junction(ctx); tag(ctx, 'loop detector', CX + HW + 42, CY - 37.5, 360, 172, 'r'); };
  // R6: a 0–90 s bar: the main road's green as set (violet) and what is left of the 84 s for the side road (grey)
  const r6 = (ctx, v) => { junction(ctx); data(ctx, ['G = 84 s', 'q₁ = 600 /h', 'q₂ = 300 /h']);
    const x0 = 560, y = 405, k = 4, g = cl(v, 0, 84);
    ctx.fillStyle = '#fff'; ctx.fillRect(x0, y - 18, 84 * k, 36); ctx.fillStyle = 'rgba(123,92,255,.45)'; ctx.fillRect(x0, y - 18, g * k, 36);
    ctx.fillStyle = 'rgba(150,156,170,.35)'; ctx.fillRect(x0 + g * k, y - 18, (84 - g) * k, 36); ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 2; ctx.strokeRect(x0, y - 18, 84 * k, 36);
    line(ctx, x0 + g * k, y - 24, x0 + g * k, y + 24, VIO, 3);
    for (let m = 0; m <= 90; m += 10) { const x = x0 + m * k; line(ctx, x, y + 20, x, y + (m % 30 ? 25 : 29), '#4a4f63', 2); if (m % 30 === 0) txt(ctx, String(m), x, y + 46, SOFT, 14, 'center'); }
    txt(ctx, 's', x0 + 90 * k + 16, y + 46, SOFT, 14, 'center');
    [[VIO, 'main road', 'rgba(123,92,255,.45)'], ['#4a4f63', 'side road', 'rgba(150,156,170,.35)']].forEach(([c, s, f], i) => { const yy = y + 76 + i * 0; const xx = x0 + i * 190;
      ctx.fillStyle = f; ctx.fillRect(xx, yy - 13, 22, 16); ctx.strokeStyle = c; ctx.lineWidth = 1.5; ctx.strokeRect(xx, yy - 13, 22, 16);
      ctx.save(); ctx.font = FONT(15); const w = ctx.measureText(T(s)).width; ctx.restore(); txt(ctx, T(s), xx + 30, yy, INK, w > 150 ? Math.max(10, Math.floor(15 * 150 / w)) : 15); }); };
  // R7: up to 50 car icons; as many filled in as the value set
  const r7 = (ctx, v) => { junction(ctx); data(ctx, ['g = 56 s', 'h = 2 s']); const n = Math.round(cl(v, 0, 50));
    for (let i = 0; i < 50; i++) { const x = 570 + (i % 10) * 36, y = 312 + Math.floor(i / 10) * 34;
      if (i < n) car(ctx, x, y, 0, PAL[i % 9], 26, 14); else { ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 1.5; U.rr(ctx, x - 13, y - 7, 26, 14, 4); ctx.stroke(); } } };
  // R8: green bands of signals A and B on a 0–90 s time line; B's green starts at the offset set
  const r8 = (ctx, v) => { avenue(ctx); data(ctx, ['d = 400 m', 'v = 40 km/h']);
    const x0 = 570, k = 4, rows = [[355, 0], [415, cl(v, 0, 90)]];
    rows.forEach(([y, s], i) => { ctx.fillStyle = '#fff'; ctx.fillRect(x0, y - 14, 90 * k, 28); ctx.strokeStyle = '#4a4f63'; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y - 14, 90 * k, 28);
      ctx.save(); ctx.beginPath(); ctx.rect(x0, y - 14, 90 * k, 28); ctx.clip();
      ctx.fillStyle = 'rgba(54,194,107,.55)'; ctx.fillRect(x0 + s * k, y - 14, 30 * k, 28); ctx.fillStyle = 'rgba(244,178,46,.7)'; ctx.fillRect(x0 + (s + 30) * k, y - 14, 3 * k, 28); ctx.restore();
      ctx.fillStyle = '#fff'; U.rr(ctx, x0 - 34, y - 12, 22, 24, 5); ctx.fill(); ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1; ctx.stroke(); txt(ctx, 'AB'[i], x0 - 23, y + 6, INK, 15, 'center'); });
    line(ctx, x0 + rows[1][1] * k, 432, x0 + rows[1][1] * k, 398, VIO, 3);
    for (let m = 0; m <= 90; m += 10) { const x = x0 + m * k; line(ctx, x, 434, x, m % 30 ? 439 : 443, '#4a4f63', 2); if (m % 30 === 0) txt(ctx, String(m), x, 462, SOFT, 14, 'center'); }
    txt(ctx, 's', x0 + 90 * k + 16, 462, SOFT, 14, 'center'); };

  /* ================= H136 · Traffic-signal timing ================= */
  G('w-transport')('H136', 'hssignal', '🚦', 'Signal Timer', 'Signal Timing: s = v t_r + v² ÷ 2a, amber = t_r + v ÷ 2a, offset = d ÷ v',
    'A traffic signal shares one junction, in turns, between streams of traffic that would otherwise cross. Each cycle is split into phases: green for one road, then amber, then a short all-red, then green for the other road. Engineers set every one of these times from physics and from traffic counts, not by guesswork. Amber means: stop at the line if you can do so safely; it is never a signal to speed up. To stop, a driver needs a reaction distance <b>v × t_r</b> plus a braking distance <b>v² ÷ 2a</b>, so the amber must last at least <b>t = t_r + v ÷ 2a</b>. With a shorter amber there is a <b>dilemma zone</b>: a stretch where a driver is too close to stop comfortably but too far to reach the stop line before red at a steady speed. The <b>all-red</b> lets the last car clear: it must cover the junction width plus its own length, <b>t = (W + L) ÷ v</b>. The green is shared in proportion to the flows, <b>g = G × q ÷ Σq</b>, and a moving queue passes about one car per <b>headway</b> h, so a green lets through about <b>g ÷ h</b> cars. A <b>loop detector</b> cut into the road carries an alternating current; the metal of a car above it changes the loop\'s <b>inductance</b>, so the controller knows a car is waiting, and <b>adaptive signals</b> give green where it is needed. Along an avenue each signal turns green an <b>offset = d ÷ v</b> after the one before, making a <b>green wave</b> for drivers who keep to the limit.',
    'stopping distance = v × t_r + v² ÷ 2a      amber t = t_r + v ÷ 2a      all-red t = (W + L) ÷ v      g = G × q ÷ Σq      cars = g ÷ h      offset = d ÷ v      km/h ÷ 3.6 = m/s',
    'Work in metres and seconds: divide km/h by 3.6 to get m/s. The reaction part uses the full speed (v × t_r); the braking part is v² ÷ 2a as a distance and v ÷ 2a as a time. In the all-red the car must clear the whole junction and its own length.',
    'With an adult, stand well back on the pavement near a signalled junction and time the amber and the all-red with a phone stopwatch. Compare them with t_r + v ÷ 2a for the local speed limit (t_r = 1 s, a = 3 m/s²). Never step into the road to measure, and if you ride or drive, treat amber as a signal to stop when you safely can.',
    [ pic('Stopping distance', 'A car approaches a city junction at <b>15 m/s</b> (54 km/h). The driver takes <b>1 s</b> to react and then brakes at <b>3 m/s²</b>. Set the total distance the car needs to stop, in metres.', 52.5, [0, 100, 0.5, 'total stopping distance (m)'],
        'Reaction distance = v × t_r = 15 × 1 = 15 m. Braking distance = v² ÷ 2a = 15² ÷ (2 × 3) = 225 ÷ 6 = 37.5 m. Total = 15 + 37.5 = 52.5 m.', r1),
      pic('Amber time', 'On the same approach (<b>15 m/s</b>, reaction time <b>1 s</b>, braking at <b>3 m/s²</b>) the amber must last at least <b>t = t_r + v ÷ 2a</b>. Set the amber time, in seconds.', 3.5, [0, 8, 0.1, 'amber time (s)'],
        't = 1 + 15 ÷ (2 × 3) = 1 + 2.5 = 3.5 s. A driver just inside the 52.5 m stopping distance when amber starts cannot stop comfortably, but at a steady 15 m/s covers 52.5 m in 52.5 ÷ 15 = 3.5 s, so reaches the stop line before red without speeding up.', r2),
      chp('Dilemma zone', 'If the amber is too short, the approach to a signal has a <b>dilemma zone</b>, where a driver who sees amber has no safe choice. Which stretch of road is it?', ['Where the loop detector is buried', 'The waiting area behind the stop line', 'Too close to stop, too far to clear', 'The box where the two roads cross'], 3,
        'In the dilemma zone a driver is closer than the stopping distance, so cannot stop comfortably, yet too far away to reach the stop line before red at a steady speed. An amber of at least t_r + v ÷ 2a makes these two distances meet, so the zone disappears: every driver can either stop or carry on safely without speeding up.', r3),
      pic('All-red', 'After the amber, every approach shows red for a moment so the junction can clear. The junction is <b>20 m</b> across, a car is <b>5 m</b> long, and a car that crossed the stop line at the end of amber moves at <b>12.5 m/s</b>. Set the all-red time it needs to clear completely, in seconds.', 2, [0, 6, 0.1, 'all-red time (s)'],
        'The car must travel the junction width plus its own length: 20 + 5 = 25 m. Time = 25 ÷ 12.5 = 2 s. Using only the 20 m width would give 1.6 s, with the back of the car still in the junction.', r4),
      chp('Loop detector', 'Just before each stop line a rectangle of wire is cut into the road and connected to the signal controller. How does this <b>loop detector</b> know that a car is waiting?', ['The car\'s weight presses a hidden switch', 'Its metal changes the loop\'s inductance', 'A camera reads the car\'s number plate', 'The engine\'s heat warms up the wire loop'], 2,
        'An alternating current in the loop makes a magnetic field. The metal body of a car above it changes the loop\'s inductance (and so its frequency), and the controller detects the change. No weight, heat or camera is needed, which is why a bicycle should wait right over the cut lines.', r5),
      pic('Share the green', 'A junction has <b>84 s</b> of green in each cycle to share between the main road, carrying <b>600</b> vehicles per hour, and the side road, carrying <b>300</b> vehicles per hour. Sharing in proportion to the flows, set the main road\'s green time, in seconds.', 56, [0, 84, 1, 'main-road green (s)'],
        'Total flow = 600 + 300 = 900 vehicles per hour, so the main road\'s share is 600 ÷ 900 = 2/3. Green = 84 × 2/3 = 56 s, leaving 84 − 56 = 28 s for the side road.', r6),
      pic('Cars per green', 'The main road gets <b>56 s</b> of green. Once the queue is moving, one car crosses the stop line every <b>2 s</b>. Set how many cars get through in one green.', 28, [0, 50, 1, 'cars per green'],
        'Cars = green time ÷ headway = 56 ÷ 2 = 28. In real life the first car or two lose a little time starting off, so slightly fewer get through.', r7),
      pic('Green wave', 'Signals A and B on an avenue are <b>400 m</b> apart, and the speed limit is <b>40 km/h</b>. Set the offset, in seconds, between A turning green and B turning green, so that a car keeping to the limit meets green at both.', 36, [0, 90, 1, 'green-wave offset (s)'],
        '40 km/h = 40 ÷ 3.6 ≈ 11.1 m/s. Offset = distance ÷ speed = 400 ÷ 11.1 ≈ 36 s (exactly 400 × 3.6 ÷ 40 = 36 s). Drivers who keep to the limit meet green after green; speeding only brings them to a red.', r8) ]);
})();
