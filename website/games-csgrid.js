/* ================= HIGH SCHOOL · Real world · Career Case File: Grid Emergency Room (syllabus topic H148) =================
   The student is the grid operator on shift during a winter storm on a fictional grid modelled on the real Texas
   emergency of 15 February 2021 (the real facts are in the topic notes). Original drawings only: a supply/demand
   balance, generators whose rotors turn, a control-room frequency dial whose needle plays fixed demo data, a breaker
   panel, and a made-up map of six zones. No disaster imagery and no wiring or mains procedures.
   Eight rounds: the shortfall, what the frequency does, time left before plants trip, rolling-outage blocks, the share
   per zone, the load that can be shed in one zone, what is never cut, and the lasting fix. Real World → Energy. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy & Environment · Grid Emergency Room';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const mod = (x, m) => ((x % m) + m) % m;
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#5d6475', CARD = '#fffdf7', EDGE = '#b9b2cf', GREY = '#a3a8b8', PALE = '#eef1f7';
  const SUP = '#1f9488', DEM = '#d98a1c', WIRE = '#8b93a7', VOLT = '#f2b632', LIM = '#c9564b';
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const panel = (ctx, x, y, w, h, r = 14) => { ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = '#d4cfe6'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- small icons ---- */
  // a generator hall with a turning rotor (the same steady speed in every round)
  const gen = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#dfe6f0'; U.rr(ctx, -30, -22, 60, 44, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#c3cddc'; ctx.fillRect(-36, -28, 72, 8);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 2, 15, 0, TAU); ctx.fill(); ctx.stroke();
    const a = now() * 2.2; for (let k = 0; k < 3; k++) { const b = a + k * TAU / 3; line(ctx, 0, 2, 13 * Math.cos(b), 2 + 13 * Math.sin(b), SUP, 3); }
    dot(ctx, 0, 2, DARK, 3); ctx.restore(); };
  const house = (ctx, x, y, s = 1, col = '#f6e2c4') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = col; ctx.fillRect(-12, -8, 24, 18); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.strokeRect(-12, -8, 24, 18);
    ctx.fillStyle = '#b8664a'; ctx.beginPath(); ctx.moveTo(-15, -7); ctx.lineTo(0, -20); ctx.lineTo(15, -7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff7d6'; ctx.fillRect(-7, -3, 6, 6); ctx.fillRect(2, -3, 6, 6); ctx.restore(); };
  const padlock = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = DARK; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -6, 6, Math.PI, 0); ctx.stroke(); line(ctx, -6, -6, -6, -1, DARK, 2.4); line(ctx, 6, -6, 6, -1, DARK, 2.4);
    ctx.fillStyle = '#8a7fb0'; U.rr(ctx, -9, -2, 18, 14, 3); ctx.fill(); dot(ctx, 0, 4, '#fff', 2); ctx.restore(); };
  // neutral building icons for the map of round 7 (all drawn in the same plain style)
  const ICON = {
    hospital:(ctx, x, y) => { ctx.fillStyle = '#f4f6fb'; U.rr(ctx, x - 16, y - 14, 32, 28, 3); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.stroke(); ctx.fillStyle = '#c9564b'; ctx.fillRect(x - 3, y - 9, 6, 16); ctx.fillRect(x - 8, y - 4, 16, 6); },
    water:(ctx, x, y) => { ctx.fillStyle = '#d6ecf7'; ctx.beginPath(); ctx.ellipse(x, y - 6, 14, 9, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.stroke(); line(ctx, x - 8, y + 2, x - 10, y + 14, DARK, 2); line(ctx, x + 8, y + 2, x + 10, y + 14, DARK, 2);
      ctx.fillStyle = '#3a8fd0'; ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.quadraticCurveTo(x + 5, y - 5, x, y - 2); ctx.quadraticCurveTo(x - 5, y - 5, x, y - 12); ctx.fill(); },
    gas:(ctx, x, y) => { ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 10, y + 14); ctx.lineTo(x, y - 14); ctx.lineTo(x + 10, y + 14); ctx.moveTo(x - 6, y + 2); ctx.lineTo(x + 6, y + 2); ctx.stroke();
      ctx.fillStyle = '#e9d9a8'; ctx.fillRect(x + 12, y + 4, 12, 10); ctx.strokeRect(x + 12, y + 4, 12, 10); },
    factory:(ctx, x, y) => { ctx.fillStyle = '#e4e0ef'; ctx.beginPath(); ctx.moveTo(x - 16, y + 14); ctx.lineTo(x - 16, y - 2); ctx.lineTo(x - 6, y - 8); ctx.lineTo(x - 6, y - 2); ctx.lineTo(x + 4, y - 8); ctx.lineTo(x + 4, y - 2); ctx.lineTo(x + 16, y - 8); ctx.lineTo(x + 16, y + 14); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.stroke(); },
    office:(ctx, x, y) => { ctx.fillStyle = '#e1e9f3'; ctx.fillRect(x - 9, y - 16, 18, 30); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.strokeRect(x - 9, y - 16, 18, 30); for (let r = 0; r < 4; r++) { ctx.fillStyle = '#fff7d6'; ctx.fillRect(x - 6, y - 13 + r * 7, 4, 4); ctx.fillRect(x + 2, y - 13 + r * 7, 4, 4); } },
    homes:(ctx, x, y) => { house(ctx, x - 9, y + 2, 0.7); house(ctx, x + 9, y + 4, 0.7, '#e7eef8'); } };

  // dots moving along a polyline at a steady speed (n dots spread evenly; nothing depends on the answer)
  const flow = (ctx, pts, n, col = VOLT, spd = 0.25, R = 3.5) => { const L = []; let tot = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    if (!tot) return; const t = now();
    for (let k = 0; k < n; k++) { let s = mod(t * spd + k / n, 1) * tot, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; }
      const f = L[i] ? s / L[i] : 0; dot(ctx, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, col, R); } };
  const wire = (ctx, pts, col = WIRE, lw = 3) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };

  /* ---- the supply/demand balance: tilt set by the given numbers only, with a gentle rock ---- */
  const balance = (ctx, cx, cy, L, sup, dem) => {
    const a = clamp((dem - sup) * 0.011, -0.24, 0.24) + 0.015 * Math.sin(now() * 1.3);
    ctx.fillStyle = '#cfd5e2'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 34, cy + 150); ctx.lineTo(cx + 34, cy + 150); ctx.closePath(); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#b9c1d3'; U.rr(ctx, cx - 60, cy + 148, 120, 12, 4); ctx.fill();
    const ex = [-1, 1].map(s => [cx + s * L * Math.cos(a), cy + s * L * Math.sin(a)]);
    line(ctx, ex[0][0], ex[0][1], ex[1][0], ex[1][1], DARK, 7); dot(ctx, cx, cy, '#fff', 7); dot(ctx, cx, cy, DARK, 3.5);
    ex.forEach(([x, y], i) => { const py = y + 64, col = i ? DEM : SUP;
      line(ctx, x, y, x - 46, py, GREY, 1.6); line(ctx, x, y, x + 46, py, GREY, 1.6);
      ctx.fillStyle = i ? '#fbe6c4' : '#cdeeea'; ctx.beginPath(); ctx.moveTo(x - 58, py); ctx.lineTo(x + 58, py); ctx.lineTo(x + 44, py + 14); ctx.lineTo(x - 44, py + 14); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke();
      if (i) { house(ctx, x - 34, py - 10, 0.85); house(ctx, x - 11, py - 10, 0.85, '#e7eef8'); house(ctx, x + 12, py - 10, 0.85); house(ctx, x + 35, py - 10, 0.85, '#e7eef8'); }
      else { gen(ctx, x - 26, py - 20, 0.55); gen(ctx, x + 26, py - 20, 0.55); }
      ctx.fillStyle = '#fff'; U.rr(ctx, x - 62, py + 22, 124, 46, 10); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
      word(ctx, T(i ? 'demand' : 'supply'), x, py + 40, col, 14, 112, 'center'); txt(ctx, (i ? dem : sup) + ' GW', x, py + 61, col, 17, 'center'); }); };

  /* ---- the control-room frequency dial, 59.0–61.0 Hz; the needle plays a fixed demo recording ---- */
  const DEMO = [59.33, 59.28, 59.31, 59.26, 59.30, 59.35, 59.29, 59.32];   // demo readings, all below 59.4 Hz (given in round 3)
  const demoHz = () => { const t = now() / 1.6, i = Math.floor(t), f = t - i, a = DEMO[mod(i, DEMO.length)], b = DEMO[mod(i + 1, DEMO.length)]; return a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * f)); };
  const A0 = Math.PI * 5 / 6, SW = Math.PI * 4 / 3, hzA = f => A0 + SW * clamp((f - 59) / 2, 0, 1);
  const dial = (ctx, cx, cy, r) => {
    ctx.fillStyle = '#26304a'; ctx.beginPath(); ctx.arc(cx, cy, r + 14, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fbfcff'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(201,86,75,.35)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(cx, cy, r - 14, hzA(59), hzA(59.4)); ctx.stroke();
    for (let k = 0; k <= 20; k++) { const f = 59 + k * 0.1, a = hzA(f), big = k % 5 === 0, r1 = r - 6, r0 = r - (big ? 26 : 16);
      line(ctx, cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), DARK, big ? 3 : 1.5);
      if (k % 10 === 0) txt(ctx, String(59 + k / 10), cx + (r - 44) * Math.cos(a), cy + (r - 44) * Math.sin(a) + 6, INK, 16, 'center'); }
    const al = hzA(59.4); line(ctx, cx + (r - 30) * Math.cos(al), cy + (r - 30) * Math.sin(al), cx + (r + 10) * Math.cos(al), cy + (r + 10) * Math.sin(al), LIM, 3);
    txt(ctx, '59.4', cx + (r + 30) * Math.cos(al) - 4, cy + (r + 30) * Math.sin(al), LIM, 15, 'center');
    txt(ctx, 'Hz', cx, cy + r * 0.42, SOFT, 18, 'center');
    const a = hzA(demoHz()); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 4; line(ctx, cx - 16 * Math.cos(a), cy - 16 * Math.sin(a), cx + (r - 20) * Math.cos(a), cy + (r - 20) * Math.sin(a), '#2b3550', 4); ctx.restore();
    dot(ctx, cx, cy, '#2b3550', 8); dot(ctx, cx, cy, '#fff', 3); };

  /* ---- a stopwatch face, 0–10 minutes; the coloured arc and long hand follow the slider; a small hand sweeps ---- */
  const stopwatch = (ctx, cx, cy, r, v) => {
    ctx.fillStyle = '#5d6475'; U.rr(ctx, cx - 10, cy - r - 18, 20, 12, 3); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 4; ctx.stroke();
    const a0 = -Math.PI / 2, f = clamp(v / 10, 0, 1);
    if (f > 0) { ctx.fillStyle = 'rgba(58,111,216,.18)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r - 6, a0, a0 + TAU * f); ctx.closePath(); ctx.fill(); }
    for (let k = 0; k < 10; k++) { const a = a0 + TAU * k / 10; line(ctx, cx + (r - 12) * Math.cos(a), cy + (r - 12) * Math.sin(a), cx + (r - 3) * Math.cos(a), cy + (r - 3) * Math.sin(a), DARK, 2); }
    [0, 5].forEach(k => { const a = a0 + TAU * k / 10; txt(ctx, String(k), cx + (r - 24) * Math.cos(a), cy + (r - 24) * Math.sin(a) + 5, SOFT, 13, 'center'); });
    const ah = a0 + TAU * f; line(ctx, cx, cy, cx + (r - 14) * Math.cos(ah), cy + (r - 14) * Math.sin(ah), '#3a6fd8', 4);
    const as = a0 + now() * TAU / 6; line(ctx, cx, cy, cx + (r - 30) * Math.cos(as), cy + (r - 30) * Math.sin(as), GREY, 1.6);
    dot(ctx, cx, cy, DARK, 4); };

  /* ---- a made-up map of six zones A–F (a jittered 3 × 2 grid with wavy shared borders) ---- */
  const makeMap = (x0, y0, w, h) => { const P = [], J = [[0, 0], [6, -9], [-8, 7], [0, 0]], M = {};
    for (let i = 0; i <= 3; i++) { P[i] = []; for (let j = 0; j <= 2; j++) { const inner = i > 0 && i < 3, jx = inner ? J[i][0] + (j === 1 ? 10 * (i === 1 ? 1 : -1) : 0) : 0, jy = j === 1 ? (i % 2 ? 12 : -10) : 0;
      P[i][j] = [x0 + i * w / 3 + jx, y0 + j * h / 2 + jy]; } }
    const mid = (a, b) => { const k = [a, b].map(p => p.join(',')).sort().join('|'); if (M[k]) return M[k];
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), s = Math.sin(mx * 0.07 + my * 0.11) * 12;
      return (M[k] = [mx - dy / d * s, my + dx / d * s]); };
    const cells = [];
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { const c = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]], poly = [];
      c.forEach((p, k) => { poly.push(p); poly.push(mid(p, c[(k + 1) % 4])); });
      cells.push({ poly, cx:c.reduce((s, p) => s + p[0], 0) / 4, cy:c.reduce((s, p) => s + p[1], 0) / 4 }); }
    return cells; };
  const ZCOL = ['#e6f1e4', '#f3ecdc', '#e4eef6', '#efe6f3', '#f6e9e4', '#e8f0ec'];
  const drawMap = (ctx, cells) => cells.forEach((c, k) => { ctx.fillStyle = ZCOL[k]; ctx.beginPath(); c.poly.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#9aa1b6'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]); });
  const MAP5 = makeMap(50, 150, 600, 330), MAP7 = makeMap(24, 140, 470, 330);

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
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, col = on ? '#fff' : INK; ctx.fillStyle = on ? '#3a6fd8' : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, col, 20); optText(ctx, T(o), 572, y, 340, col); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: plants feed homes along a line; the balance tips toward demand (given numbers); a 0–40 GW gauge follows the slider
  const r1 = (ctx, v) => {
    [215, 305, 395].forEach(y => gen(ctx, 62, y)); [[880, 250], [850, 300], [895, 330], [860, 380]].forEach(([x, y], i) => house(ctx, x, y, 1.1, i % 2 ? '#e7eef8' : '#f6e2c4'));
    const W = [[92, 400], [118, 400], [118, 420], [820, 420], [820, 400], [840, 400]]; wire(ctx, W); flow(ctx, W, 14, VOLT, 0.12);
    [215, 305].forEach(y => wire(ctx, [[92, y], [118, y], [118, 400]])); flow(ctx, [[92, 215], [118, 215], [118, 400]], 3, VOLT, 0.3); flow(ctx, [[92, 305], [118, 305], [118, 400]], 2, VOLT, 0.3);
    balance(ctx, 470, 175, 175, 52, 70);
    const x0 = 210, x1 = 760, y = 452, f = clamp(v / 40, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 22, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0) { ctx.save(); U.rr(ctx, x0, y, x1 - x0, 22, 8); ctx.clip(); ctx.fillStyle = 'rgba(201,86,75,.55)'; ctx.fillRect(x0, y, (x1 - x0) * f, 22); ctx.restore(); }
    for (let k = 0; k <= 40; k += 10) { const x = x0 + (x1 - x0) * k / 40; line(ctx, x, y + 22, x, y + 28, DARK, 2); txt(ctx, String(k), x, y + 44, SOFT, 13, 'center'); }
    word(ctx, T('shortfall') + ' (GW)', x0 - 12, y + 16, SOFT, 15, 170, 'right'); };
  // R2: the same balance, and a large generator rotor turning at its usual steady speed
  const r2 = ctx => { balance(ctx, 255, 150, 150, 52, 70);
    ctx.fillStyle = '#26304a'; U.rr(ctx, 120, 400, 270, 90, 14); ctx.fill();
    const t = now(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(255, 445, 34, 0, TAU); ctx.fill();
    for (let k = 0; k < 6; k++) { const a = t * 2.2 + k * TAU / 6; ctx.fillStyle = k % 2 ? '#7fc9c1' : SUP; ctx.beginPath(); ctx.moveTo(255, 445); ctx.arc(255, 445, 30, a, a + TAU / 12); ctx.closePath(); ctx.fill(); }
    dot(ctx, 255, 445, DARK, 5); line(ctx, 140, 445, 216, 445, '#9aa1b6', 6); line(ctx, 294, 445, 370, 445, '#9aa1b6', 6); };
  // R3: the frequency dial (demo needle), a 0–10 minute timeline with the time already used and the trip limit, a stopwatch for the slider
  const r3 = (ctx, v) => { dial(ctx, 190, 300, 140);
    stopwatch(ctx, 560, 226, 66, v); word(ctx, T('time left'), 560, 318, SOFT, 15, 170, 'center');
    const x0 = 400, x1 = 900, y = 380, X = m => x0 + (x1 - x0) * m / 10;
    ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 28, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(201,86,75,.45)'; ctx.fillRect(x0 + 1, y + 1, X(4.4) - x0, 26);
    const tp = X(4.4) - 6; ctx.fillStyle = 'rgba(201,86,75,.9)'; ctx.beginPath(); ctx.arc(tp, y + 14, 4 + 1.5 * Math.sin(now() * 2), 0, TAU); ctx.fill();
    for (let m = 0; m <= 10; m++) { line(ctx, X(m), y + 28, X(m), y + (m % 2 ? 33 : 37), DARK, 2); if (m % 2 === 0) txt(ctx, String(m), X(m), y + 54, SOFT, 13, 'center'); }
    txt(ctx, 'min', x1 + 16, y + 54, SOFT, 13, 'left');
    line(ctx, X(9), y - 18, X(9), y + 30, LIM, 3); word(ctx, T('trip limit'), X(9), y - 24, LIM, 14, 110, 'center');
    word(ctx, '< 59.4 Hz', (x0 + X(4.4)) / 2, y - 10, LIM, 14, 200, 'center'); };
  // R4: a breaker panel of 30 switches; the first ones open as the slider rises; power keeps flowing through the closed ones
  const r4 = (ctx, v) => { const n = Math.round(v);
    panel(ctx, 40, 140, 630, 350);
    for (let row = 0; row < 3; row++) { const by = 180 + row * 106; line(ctx, 70, by, 640, by, '#6f7891', 5);
      flow(ctx, [[70, by], [640, by]], 10, VOLT, 0.1, 3);
      for (let c = 0; c < 10; c++) { const i = row * 10 + c, x = 92 + c * 56, open = i < n;
        line(ctx, x, by, x, by + 14, '#6f7891', 3);
        ctx.fillStyle = open ? '#eceef3' : '#dfe6f0'; U.rr(ctx, x - 18, by + 14, 36, 52, 6); ctx.fill(); ctx.strokeStyle = open ? GREY : DARK; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = open ? GREY : '#2b3550'; U.rr(ctx, x - 5, open ? by + 20 : by + 42, 10, 18, 3); ctx.fill();
        line(ctx, x, by + 66, x, by + 82, open ? '#d0d4de' : '#6f7891', 3);
        if (!open) { const ph = mod(now() * 0.8 + c * 0.13 + row * 0.37, 1); dot(ctx, x, by + 66 + 16 * ph, VOLT, 2.6); } } }
    panel(ctx, 700, 250, 220, 200); word(ctx, T('one block'), 810, 282, SOFT, 15, 190, 'center');
    [[760, 340], [800, 330], [840, 345], [780, 380], [825, 385], [865, 372]].forEach(([x, y], i) => house(ctx, x, y, 0.9, i % 2 ? '#e7eef8' : '#f6e2c4'));
    txt(ctx, '1.5 GW', 810, 432, DEM, 20, 'center'); };
  // R5: the six zones; power flows out from the control centre; every zone's meter (0–10 GW) follows the slider
  const r5 = (ctx, v) => { drawMap(ctx, MAP5);
    const hub = [800, 330];
    ctx.fillStyle = '#26304a'; U.rr(ctx, hub[0] - 70, hub[1] - 40, 140, 80, 12); ctx.fill(); txt(ctx, '18 GW', hub[0], hub[1] + 8, '#fff', 20, 'center');
    // inside every zone: a small substation feeding a few homes (the same steady flow everywhere)
    MAP5.forEach((c, k) => { const sx = c.cx - 52, sy = c.cy + 18;
      [[c.cx - 78, c.cy + 58], [c.cx - 44, c.cy + 62], [c.cx - 12, c.cy + 56]].forEach(([hx, hy], j) => { const P = [[sx, sy], [sx, hy - 22], [hx, hy - 22], [hx, hy - 10]]; wire(ctx, P, '#b5bccb', 2); flow(ctx, P, 2, VOLT, 0.22 + 0.03 * j, 2.6); house(ctx, hx, hy, 0.75, j % 2 ? '#e7eef8' : '#f6e2c4'); });
      ctx.fillStyle = '#5d6475'; U.rr(ctx, sx - 9, sy - 9, 18, 18, 3); ctx.fill(); line(ctx, sx - 4, sy, sx + 4, sy, VOLT, 2); });
    MAP5.forEach((c, k) => { txt(ctx, 'ABCDEF'[k], c.cx - 48, c.cy - 26, DARK, 22, 'center');
      const x = c.cx + 10, yb = c.cy + 50, h = 100, f = clamp(v / 10, 0, 1);
      ctx.fillStyle = '#fff'; U.rr(ctx, x, yb - h, 22, h, 5); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.stroke();
      if (f > 0) { ctx.fillStyle = 'rgba(201,86,75,.6)'; ctx.fillRect(x + 2, yb - h * f, 18, h * f - 1); }
      [0, 5, 10].forEach(g => line(ctx, x - 4, yb - h * g / 10, x, yb - h * g / 10, DARK, 1.5)); });
    word(ctx, T('cut in each zone') + ' (0–10 GW)', 350, 500, SOFT, 14, 520, 'center'); };
  // R6: zone C close up: five 1 GW feeders, two marked critical with a padlock; a separate 0–6 GW gauge follows the slider
  const r6 = (ctx, v) => { ctx.fillStyle = ZCOL[2]; ctx.beginPath(); [[40, 150], [360, 132], [620, 160], [640, 330], [610, 480], [300, 492], [50, 470], [30, 300]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#9aa1b6'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
    txt(ctx, 'C', 70, 190, DARK, 26, 'center'); txt(ctx, '5 GW', 120, 190, SOFT, 18, 'left');
    ctx.fillStyle = '#26304a'; U.rr(ctx, 70, 220, 56, 240, 10); ctx.fill();
    const LOCK = [false, true, false, true, false];
    for (let i = 0; i < 5; i++) { const y = 245 + i * 48, P = [[126, y], [470, y]]; wire(ctx, P, '#6f7891', 3); flow(ctx, P, 6, VOLT, 0.14, 3);
      txt(ctx, '1 GW', 150, y - 8, SOFT, 13, 'left');
      [500, 535, 570].forEach((x, j) => house(ctx, x, y + 6, 0.8, (i + j) % 2 ? '#e7eef8' : '#f6e2c4'));
      if (LOCK[i]) padlock(ctx, 290, y - 2, 1); }
    padlock(ctx, 700, 245, 1); word(ctx, T('critical circuit'), 718, 250, SOFT, 15, 200, 'left');
    const x = 760, yb = 470, h = 180, f = clamp(v / 6, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x, yb - h, 40, h, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0) { ctx.fillStyle = 'rgba(201,86,75,.6)'; ctx.fillRect(x + 3, yb - h * f, 34, h * f - 2); }
    for (let g = 0; g <= 6; g++) { const y = yb - h * g / 6; line(ctx, x + 40, y, x + 48, y, DARK, 2); if (g % 2 === 0) txt(ctx, String(g), x + 54, y + 5, SOFT, 13, 'left'); }
    word(ctx, T('can be shed') + ' (GW)', x + 20, yb + 26, SOFT, 14, 190, 'center'); };
  // R7: the zone map with many kinds of load, all drawn in the same plain style; power flows from a plant along the lines
  const R7ICONS = [['homes', 0], ['hospital', 1], ['factory', 2], ['water', 3], ['office', 4], ['gas', 5], ['homes', 2], ['office', 0], ['homes', 4]];
  const r7 = ctx => { drawMap(ctx, MAP7);
    const P0 = [258, 312]; gen(ctx, P0[0], P0[1], 0.9);
    const spots = MAP7.map(c => [c.cx, c.cy]);
    R7ICONS.forEach(([kind, z], i) => { const c = spots[z], dx = (i >= 6 ? 34 : -22), dy = (i >= 6 ? 34 : -10), x = c[0] + dx, y = c[1] + dy;
      const L = [[P0[0], P0[1]], [x, P0[1] + (y - P0[1]) * 0.4], [x, y]]; wire(ctx, L, '#c2c8d6', 2); flow(ctx, L, 3, VOLT, 0.18, 2.6); });
    R7ICONS.forEach(([kind, z], i) => { const c = spots[z], x = c[0] + (i >= 6 ? 34 : -22), y = c[1] + (i >= 6 ? 34 : -10); ICON[kind](ctx, x, y); });
    gen(ctx, P0[0], P0[1], 0.9); };
  // R8: a winter night: snow falls on a generator hall, a wind turbine and a gas line (seeded flakes, steady motion)
  const FLAKES = []; { let s = 11; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 60; i++) FLAKES.push([20 + rnd() * 480, rnd(), 0.6 + rnd() * 0.8, rnd() * TAU]); }
  const r8 = ctx => { const t = now();
    ctx.fillStyle = '#e9eef7'; U.rr(ctx, 20, 130, 480, 370, 16); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(20, 430); ctx.quadraticCurveTo(160, 400, 300, 425); ctx.quadraticCurveTo(420, 445, 500, 420); ctx.lineTo(500, 500); ctx.lineTo(20, 500); ctx.closePath(); ctx.fill();
    // wind turbine
    line(ctx, 400, 420, 410, 230, '#c3cad8', 7); const a = t * 1.1; for (let k = 0; k < 3; k++) { const b = a + k * TAU / 3; line(ctx, 410, 230, 410 + 70 * Math.cos(b), 230 + 70 * Math.sin(b), '#9aa3b8', 6); } dot(ctx, 410, 230, DARK, 6);
    // gas line from a wellhead to the plant
    ICON.gas(ctx, 300, 400); const G1 = [[300, 420], [300, 440], [150, 440], [150, 410]]; wire(ctx, G1, '#c8b37a', 6); flow(ctx, G1, 6, '#e9d9a8', 0.15, 3);
    gen(ctx, 140, 370, 1.6);
    ctx.save(); U.rr(ctx, 20, 130, 480, 370, 16); ctx.clip(); FLAKES.forEach(([x, y0, sp, ph]) => { const y = 135 + mod(y0 + t * 0.06 * sp, 1) * 360; dot(ctx, x + 6 * Math.sin(t * 0.9 + ph), y, '#b9c6dc', 2.4); }); ctx.restore(); };

  /* ================= H148 · Grid emergency room ================= */
  G('w-energy')('H148', 'csgrid', '⚡', 'Grid Emergency Room', 'Keeping a Grid Alive: Supply = Demand, Every Second',
    'A power grid stores almost no energy, so power stations must produce what homes, shops and factories use, second by second. Grid operators in a control room watch the <b>demand</b> (power being used) and the <b>supply</b> (power being generated), both in gigawatts (GW), and the gap between them, the <b>shortfall</b>. They also watch the grid\'s <b>frequency</b>: the big generators all spin in step, and their speed sets it, at 60 Hz in North America and 50 Hz in India and Europe. Protection settings tell each plant how long it may keep running when the frequency is outside its normal band. When demand is above supply, the missing power is drawn from the spinning machines, which slow down, so the frequency <b>falls</b>; when supply is above demand it rises. If the frequency stays too low for too long, plants disconnect (<b>trip</b>) to protect themselves, which makes the shortfall worse. As a last resort the operator orders <b>rolling outages</b>: blocks of load are switched off in turn and the cuts are shared between zones, so that the whole grid does not collapse. Some circuits stay on throughout, above all hospitals, water treatment, and the gas and fuel supply that power plants themselves depend on. The lasting fixes are <b>winterising</b> plants and fuel lines and keeping <b>reserve capacity</b> above the expected peak. The Balance the Grid game shows the everyday side of the same job: matching supply to demand as it changes through the day.',
    'shortfall = demand − supply      time left = trip limit − time already below the limit      blocks = shortfall ÷ block size      share per zone = total cut ÷ number of zones      can be shed = zone load − critical load',
    'Subtract supply from demand to find the gap. To share it out, divide by the block size or by the number of zones, and never count critical load as load that can be switched off.',
    'Many grid operators publish live dashboards of demand and supply online. Watch one for a day and note when demand peaks, and which kinds of power plant are running at that time. How does the evening peak change between summer and winter?',
    [ pic('Case file: the storm night', '<b>Case file:</b> a winter storm on a fictional grid modelled on a real one. You are the <b>grid operator</b> on the night shift. Heaters push demand up to <b>70 GW</b>, but frozen equipment has cut supply to <b>52 GW</b>. How many gigawatts short is the grid?', 18, [0, 40, 1, 'grid shortfall (GW)'],
        'shortfall = demand − supply = 70 − 52 = 18 GW. Supply has to match demand every second, so the operator must find or remove 18 GW.', r1),
      chp('What the frequency does', 'Demand (<b>70 GW</b>) is above supply (<b>52 GW</b>). The big generators all spin in step, and their speed sets the grid frequency, normally <b>60 Hz</b>. What happens to the frequency?', ['It rises above 60 Hz', 'It falls below 60 Hz', 'It stays fixed at 60 Hz', 'It jumps straight to 50 Hz'], 2,
        'For a moment the missing power is taken from the kinetic energy of the spinning generators, so they slow down and the frequency falls below 60 Hz. If supply were above demand they would speed up and it would rise. Grids that run at 50 Hz behave the same way.', r2),
      pic('The clock is running', 'The frequency has now been below <b>59.4 Hz</b> for <b>4.4 minutes</b>. Many plants are set to disconnect if it stays below 59.4 Hz for <b>9 minutes</b>, which would make the shortfall even bigger. How many minutes are left?', 4.6, [0, 10, 0.1, 'minutes until plants trip'],
        'time left = 9 − 4.4 = 4.6 minutes. If more plants tripped, supply would drop further and the frequency would fall faster, so the operator must act well before the limit.', r3),
      pic('Rolling outages', 'The fastest way to close an <b>18 GW</b> gap is to cut demand. The operator orders <b>rolling outages</b> in blocks of <b>1.5 GW</b>: each block is a group of neighbourhoods switched off in turn. How many blocks must be off at the same time?', 12, [0, 30, 1, 'outage blocks of 1.5 GW'],
        'blocks = 18 ÷ 1.5 = 12. Check: 12 × 1.5 = 18 GW. Rotating which blocks are off spreads the hours without power between neighbourhoods.', r4),
      pic('Share the cuts', 'The grid has <b>6</b> zones, A to F, and the <b>18 GW</b> of cuts is shared equally between them. How many gigawatts must each zone cut?', 3, [0, 10, 0.5, 'GW cut in each zone'],
        'each zone = 18 ÷ 6 = 3 GW. Check: 6 × 3 = 18 GW. Real operators share cuts in proportion to each area\'s load; here the zones are taken as equal.', r5),
      pic('Protect the critical circuits', 'Zone C uses <b>5 GW</b>. Of that, <b>2 GW</b> runs through circuits marked <b>critical</b>, which must stay on. What is the most load the operator can switch off in zone C?', 3, [0, 6, 0.5, 'GW to shed in zone C'],
        'can be shed = 5 − 2 = 3 GW, just enough for the zone\'s 3 GW share. A zone with more critical load would have to pass part of its share to the other zones.', r6),
      chp('Decision: what stays on', 'Rolling outages must skip a few circuits, but every circuit you protect means longer outages for everyone else. Which loads should <b>never</b> be cut?', ['Big factories, offices and shopping centres', 'Hospitals, water plants and power-plant fuel', 'The areas that use the most electricity', 'None: every circuit takes equal turns'], 2,
        'Hospitals and water treatment keep people safe and healthy, and power plants need gas and fuel to run: cutting their supply removes even more generation. Equal turns for every circuit sounds fairest, and each protected circuit does make other outages longer, so operators keep the protected list short and up to date.', r7),
      chp('The lesson: what changed', 'After the storm, the review finds that most of the lost supply came from frozen equipment and fuel problems at power plants and gas fields. Which change does most to stop it happening again?', ['Winterise plants and keep spare reserve capacity', 'Lower the 59.4 Hz limit so plants stay on longer', 'Build only one kind of power plant everywhere', 'Plan rolling outages for every cold day'], 1,
        'Insulating and heating pipes, valves and sensors (winterising) keeps plants and gas supply running in the cold, and reserve capacity above the expected peak gives the operator a margin. Running machines below their safe frequency can damage them, outages are a last resort rather than a plan, and units of every kind of plant failed in the cold.', r8) ]);
})();
