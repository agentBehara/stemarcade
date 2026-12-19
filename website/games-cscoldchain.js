/* ================= HIGH SCHOOL · Real world · Career Case File: Cold Chain Commander (syllabus topic H149) =================
   The student is a state health logistics officer planning the delivery of an ultra-cold vaccine, modelled on the
   2020 mRNA vaccine cold chain (the real facts are in the topic notes; no company is named). Original drawings only:
   a freezer temperature log, insulated shipper boxes, a tray of vials, a fridge, trucks and a made-up delivery map.
   Boxes, trucks and freezers only: nobody handles dry ice in any picture. No medical advice.
   Eight rounds: the out-of-range reading, storage days in a shipper, re-icings in a 23-day plan, doses per day from a
   thawed tray, vials per day, trucks for 50 clinics, where the first ultra-cold doses go, and why easier-storage
   vaccines changed the plan. Real World → Government & Elections. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Government & Elections · Cold Chain Commander';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const mod = (x, m) => ((x % m) + m) % m;
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#5d6475', GREY = '#a3a8b8', PALE = '#eef3f9';
  const ICE = '#3a8fd0', ICEL = '#d6ecf7', BOX = '#e9dcc3', BOXD = '#b89d6e', ROAD = '#c9ced9', BAR = '#5b8fd9';
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const panel = (ctx, x, y, w, h, r = 14) => { ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = '#d4cfe6'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- small icons ---- */
  const flake = (ctx, x, y, r, col = ICE, lw = 2) => { for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; line(ctx, x - r * Math.cos(a), y - r * Math.sin(a), x + r * Math.cos(a), y + r * Math.sin(a), col, lw); } };
  // an insulated shipper box: cardboard outside, foam lid, a snowflake mark and a small temperature logger whose light blinks slowly
  const shipper = (ctx, x, y, s = 1, ph = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = BOX; U.rr(ctx, -40, -26, 80, 56, 5); ctx.fill(); ctx.strokeStyle = BOXD; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#f7f4ec'; U.rr(ctx, -44, -36, 88, 12, 4); ctx.fill(); ctx.strokeStyle = BOXD; ctx.stroke();
    line(ctx, -40, 2, 40, 2, 'rgba(184,157,110,.5)', 2);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-14, 4, 12, 0, TAU); ctx.fill(); flake(ctx, -14, 4, 8, ICE, 2);
    ctx.fillStyle = '#2b3550'; U.rr(ctx, 6, -12, 26, 16, 3); ctx.fill();
    const on = 0.5 + 0.5 * Math.cos(TAU * (now() * 0.5 + ph));   // one slow blink every 2 s
    dot(ctx, 27, -4, 'rgba(120,220,160,' + (0.35 + 0.6 * on).toFixed(2) + ')', 2.6); line(ctx, 10, -4, 20, -4, '#8fb3e8', 2);
    ctx.restore(); };
  // a delivery truck facing right; the wheels turn with time when `roll` is set
  const truck = (ctx, x, y, s = 1, roll = true) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#f4f7fb'; U.rr(ctx, -50, -36, 70, 40, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    flake(ctx, -15, -16, 9, ICE, 2.2);
    ctx.fillStyle = '#7fa6d6'; ctx.beginPath(); ctx.moveTo(22, 4); ctx.lineTo(22, -24); ctx.lineTo(38, -24); ctx.lineTo(48, -8); ctx.lineTo(48, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dff0fb'; ctx.beginPath(); ctx.moveTo(27, -20); ctx.lineTo(37, -20); ctx.lineTo(43, -9); ctx.lineTo(27, -9); ctx.closePath(); ctx.fill();
    const a = roll ? now() * 3 : 0;
    [-34, 32].forEach(wx => { ctx.fillStyle = '#3c4256'; ctx.beginPath(); ctx.arc(wx, 6, 8, 0, TAU); ctx.fill(); ctx.fillStyle = '#cfd4de'; ctx.beginPath(); ctx.arc(wx, 6, 3.4, 0, TAU); ctx.fill();
      line(ctx, wx, 6, wx + 7 * Math.cos(a), 6 + 7 * Math.sin(a), '#cfd4de', 1.6); });
    ctx.restore(); };
  // an upright ultra-cold freezer with a display and a small fan that turns
  const freezer = (ctx, x, y, s = 1, shown = '−70 °C') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#eef2f7'; U.rr(ctx, -40, -80, 80, 160, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.4; ctx.stroke();
    line(ctx, -40, -44, 40, -44, DARK, 2); ctx.fillStyle = '#2b3550'; U.rr(ctx, -30, -72, 42, 20, 4); ctx.fill();
    txt(ctx, shown, -9, -57, '#9fe3c0', 11, 'center');
    ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(26, -62, 8, 0, TAU); ctx.stroke();
    const a = now() * 2.4; for (let k = 0; k < 3; k++) { const b = a + k * TAU / 3; line(ctx, 26, -62, 26 + 7 * Math.cos(b), -62 + 7 * Math.sin(b), GREY, 2); }
    line(ctx, 30, -30, 30, 10, DARK, 4); for (let k = 0; k < 4; k++) line(ctx, -32, -20 + k * 24, -6, -20 + k * 24, '#d6dce6', 2);
    ctx.restore(); };
  // an ordinary fridge (2–8 °C) with a door handle
  const fridge = (ctx, x, y, w, h) => { ctx.fillStyle = '#f7f9fc'; U.rr(ctx, x, y, w, h, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.4; ctx.stroke();
    line(ctx, x + w - 14, y + 20, x + w - 14, y + 70, DARK, 4); };
  // a small glass vial with a coloured cap
  const vial = (ctx, x, y, s = 1, cap = '#8a7fb0') => { ctx.fillStyle = 'rgba(214,236,247,.9)'; U.rr(ctx, x - 4 * s, y - 6 * s, 8 * s, 14 * s, 2 * s); ctx.fill();
    ctx.strokeStyle = '#7d93ad'; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = cap; ctx.fillRect(x - 4.5 * s, y - 9 * s, 9 * s, 4 * s); };
  // a building: a hub hospital (cross) or a small clinic
  const building = (ctx, x, y, big) => { const w = big ? 64 : 40, h = big ? 50 : 32;
    ctx.fillStyle = big ? '#f4f6fb' : '#f6efe2'; U.rr(ctx, x - w / 2, y - h, w, h, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.8; ctx.stroke();
    if (big) { ctx.fillStyle = '#c9564b'; ctx.fillRect(x - 4, y - h + 8, 8, 20); ctx.fillRect(x - 10, y - h + 14, 20, 8); }
    else { ctx.fillStyle = '#b8664a'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 4, y - h + 1); ctx.lineTo(x, y - h - 14); ctx.lineTo(x + w / 2 + 4, y - h + 1); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#fff7d6'; ctx.fillRect(x - w / 2 + 6, y - 14, 8, 8); ctx.fillRect(x + w / 2 - 14, y - 14, 8, 8); };

  // a point moving along a polyline at a steady speed (phase 0…1)
  const along = (pts, f) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let s = mod(f, 1) * tot, i = 0; while (i < L.length - 1 && s > L[i]) { s -= L[i]; i++; } const k = L[i] ? s / L[i] : 0;
    return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; };
  const road = (ctx, pts, lw = 10) => { ctx.strokeStyle = ROAD; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; };
  // a small van icon (used as a moving marker on maps)
  const van = (ctx, x, y) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 9, y - 6, 18, 11, 2); ctx.fill(); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 1.8; ctx.stroke(); dot(ctx, x - 5, y + 6, '#3c4256', 2.4); dot(ctx, x + 5, y + 6, '#3c4256', 2.4); };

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
  // R1: the freezer's temperature log, five readings on a −90…−50 °C chart (all points drawn alike); a scan line sweeps steadily
  const LOG = [-68, -72, -75, -58, -70];
  const r1 = ctx => { panel(ctx, 24, 128, 480, 372);
    word(ctx, T('freezer log') + ' (°C)', 44, 158, SOFT, 16, 300);
    const x0 = 100, x1 = 470, y0 = 190, y1 = 450, Y = c => y0 + (y1 - y0) * (-50 - c) / 40, X = i => x0 + 30 + i * (x1 - x0 - 60) / 4;
    for (let c = -90; c <= -50; c += 10) { line(ctx, x0, Y(c), x1, Y(c), '#e1e5ee', 1.5); txt(ctx, '−' + Math.abs(c), x0 - 10, Y(c) + 5, SOFT, 13, 'right'); }
    line(ctx, x0, y0 - 6, x0, y1, DARK, 2); line(ctx, x0, y1, x1, y1, DARK, 2);
    const sx = x0 + mod(now() * 0.12, 1) * (x1 - x0); ctx.fillStyle = 'rgba(58,111,216,.10)'; ctx.fillRect(sx - 10, y0, 20, y1 - y0); line(ctx, sx, y0, sx, y1, 'rgba(58,111,216,.45)', 2);
    ctx.strokeStyle = '#8a9bbb'; ctx.lineWidth = 2; ctx.beginPath(); LOG.forEach((c, i) => i ? ctx.lineTo(X(i), Y(c)) : ctx.moveTo(X(i), Y(c))); ctx.stroke();
    LOG.forEach((c, i) => { dot(ctx, X(i), Y(c), '#fff', 7); ctx.strokeStyle = '#3a6fd8'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(X(i), Y(c), 6, 0, TAU); ctx.stroke();
      txt(ctx, '−' + Math.abs(c), X(i), Y(c) - 13, INK, 13, 'center'); txt(ctx, String(i + 1), X(i), y1 + 20, SOFT, 13, 'center'); });
    freezer(ctx, 474, 160, 0.26); };

  // R2: a shipper, the 10 days it holds unopened, and a 0–60 day bar that follows the slider (striped, moving stripes)
  const dayBar = (ctx, x0, x1, y, D, v, col = BAR) => { const X = d => x0 + (x1 - x0) * d / D, f = clamp(v / D, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 26, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0) { ctx.save(); U.rr(ctx, x0, y, x1 - x0, 26, 8); ctx.clip(); ctx.beginPath(); ctx.rect(x0, y, (x1 - x0) * f, 26); ctx.clip();
      ctx.fillStyle = col; ctx.fillRect(x0, y, x1 - x0, 26); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 6; const off = mod(now() * 14, 18);
      for (let x = x0 - 30 + off; x < x1 + 30; x += 18) { ctx.beginPath(); ctx.moveTo(x, y + 26); ctx.lineTo(x + 14, y); ctx.stroke(); } ctx.restore(); }
    for (let d = 0; d <= D; d += 5) { line(ctx, X(d), y + 26, X(d), y + (d % 10 ? 32 : 36), DARK, 2); if (d % 10 === 0) txt(ctx, String(d), X(d), y + 52, SOFT, 13, 'center'); }
    return X; };
  const r2 = (ctx, v) => {
    shipper(ctx, 140, 260, 1.6);
    const x0 = 80, x1 = 880, y = 400, X = dayBar(ctx, x0, x1, y, 60, v);
    word(ctx, T('storage days'), x1, y + 76, SOFT, 15, 220, 'right');
    // the given 10 days unopened, as a bracket above the bar
    line(ctx, X(0), y - 14, X(10), y - 14, ICE, 3); line(ctx, X(0), y - 22, X(0), y - 6, ICE, 3); line(ctx, X(10), y - 22, X(10), y - 6, ICE, 3);
    word(ctx, T('unopened') + ': 10', (X(0) + X(10)) / 2, y - 26, ICE, 14, 170, 'center');
    // six 5-day fills (given), drawn as small cold boxes in a row, the same for every slider value
    panel(ctx, 290, 206, 380, 90);
    for (let k = 0; k < 6; k++) { const bx = 345 + k * 54, by = 254; ctx.fillStyle = ICEL; U.rr(ctx, bx - 20, by - 16, 40, 30, 5); ctx.fill(); ctx.strokeStyle = ICE; ctx.lineWidth = 1.8; ctx.stroke(); flake(ctx, bx, by - 1, 7, ICE, 1.8); } };

  // R3: a 0–30 day calendar with the 23-day plan; a day marker walks through the plan; the slider stacks re-icing tokens in a tray
  const r3 = (ctx, v) => { const n = Math.round(clamp(v, 0, 8));
    const x0 = 80, x1 = 880, y = 410, D = 30, X = d => x0 + (x1 - x0) * d / D;
    ctx.fillStyle = 'rgba(91,143,217,.16)'; ctx.fillRect(X(0), y - 40, X(23) - X(0), 66);
    ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 26, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    for (let d = 0; d <= D; d++) { line(ctx, X(d), y + 26, X(d), y + (d % 5 ? 31 : 38), DARK, d % 5 ? 1.2 : 2.4); if (d % 5 === 0) txt(ctx, String(d), X(d), y + 56, SOFT, 13, 'center'); }
    line(ctx, X(23), y - 52, X(23), y + 30, '#c9564b', 3); word(ctx, T('plan ends') + ': 23', X(23), y - 58, '#c9564b', 14, 180, 'center');
    const d = mod(now() * 2.6, 23); const mx = X(d); ctx.fillStyle = '#3a6fd8'; ctx.beginPath(); ctx.moveTo(mx, y - 2); ctx.lineTo(mx - 7, y - 14); ctx.lineTo(mx + 7, y - 14); ctx.closePath(); ctx.fill();
    shipper(ctx, mx, y - 26, 0.4, 0.3);
    panel(ctx, 60, 176, 560, 130); word(ctx, T('ice top-ups'), 80, 204, SOFT, 15, 300);
    for (let k = 0; k < 8; k++) { const bx = 100 + k * 64, by = 258; ctx.strokeStyle = '#cfd5e2'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); U.rr(ctx, bx - 24, by - 22, 48, 40, 6); ctx.stroke(); ctx.setLineDash([]);
      if (k < n) { ctx.fillStyle = ICEL; U.rr(ctx, bx - 22, by - 20, 44, 36, 6); ctx.fill(); ctx.strokeStyle = ICE; ctx.lineWidth = 2; ctx.stroke(); flake(ctx, bx, by - 2, 9, ICE, 2); } }
    shipper(ctx, 720, 280, 0.9, 0.6); };

  // R4: a tray of 195 vials goes into a fridge; five day columns whose bars follow the slider (0–400 doses a day); a day light moves along
  const r4 = (ctx, v) => {
    panel(ctx, 30, 130, 300, 230); word(ctx, T('tray') + ': 1170', 50, 158, SOFT, 15, 260);
    for (let r = 0; r < 13; r++) for (let c = 0; c < 15; c++) vial(ctx, 60 + c * 17.5, 182 + r * 13.5, 0.62, '#8a7fb0');
    const ax = 340 + 12 * (0.5 - 0.5 * Math.cos(now() * 1.6)); line(ctx, 338, 250, ax + 30, 250, DARK, 3); ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(ax + 40, 250); ctx.lineTo(ax + 28, 242); ctx.lineTo(ax + 28, 258); ctx.closePath(); ctx.fill();
    fridge(ctx, 400, 150, 150, 200); word(ctx, T('fridge'), 475, 178, SOFT, 15, 120, 'center'); txt(ctx, '2–8 °C', 475, 200, ICE, 16, 'center');
    for (let s = 0; s < 3; s++) { line(ctx, 412, 230 + s * 40, 526, 230 + s * 40, '#d6dce6', 2); for (let k = 0; k < 6; k++) vial(ctx, 424 + k * 18, 222 + s * 40, 0.7, '#8a7fb0'); }
    const x0 = 590, yb = 470, h = 230, f = clamp(v / 400, 0, 1), hl = Math.floor(mod(now() * 0.6, 5));
    for (let g = 0; g <= 400; g += 100) { const yy = yb - h * g / 400; line(ctx, x0 - 6, yy, x0 + 330, yy, '#e8ebf2', 1.2); txt(ctx, String(g), x0 - 10, yy + 5, SOFT, 12, 'right'); }
    for (let d = 0; d < 5; d++) { const bx = x0 + 14 + d * 64;
      if (d === hl) { ctx.fillStyle = 'rgba(242,182,50,.16)'; U.rr(ctx, bx - 8, yb - h - 8, 56, h + 34, 8); ctx.fill(); }
      ctx.fillStyle = '#fff'; U.rr(ctx, bx, yb - h, 40, h, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.stroke();
      if (f > 0) { ctx.fillStyle = BAR; ctx.fillRect(bx + 3, yb - h * f, 34, h * f - 2); }
      txt(ctx, String(d + 1), bx + 20, yb + 20, SOFT, 13, 'center'); }
    word(ctx, T('day of use'), x0 + 170, yb + 42, SOFT, 14, 200, 'center'); };

  // R5: fridge shelves with as many vials as the slider (up to 60); each vial shows its 6 doses; cool air drifts inside
  const AIR = []; { let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 22; i++) AIR.push([rnd(), rnd(), 0.5 + rnd()]); }
  const r5 = (ctx, v) => { const n = Math.round(clamp(v, 0, 60));
    fridge(ctx, 40, 130, 640, 370); txt(ctx, '2–8 °C', 70, 160, ICE, 16, 'left');
    const t = now(); AIR.forEach(([a, b, sp]) => { const x = 70 + a * 560, y = 170 + mod(b + t * 0.05 * sp, 1) * 310; dot(ctx, x + 5 * Math.sin(t + a * 9), y, 'rgba(58,143,208,.18)', 3); });
    for (let s = 0; s < 6; s++) line(ctx, 60, 228 + s * 46, 640, 228 + s * 46, '#d6dce6', 3);
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 10), c = i % 10, x = 90 + c * 54, y = 206 + r * 46;
      vial(ctx, x, y, 1.25, '#8a7fb0'); for (let k = 0; k < 6; k++) dot(ctx, x + 12 + (k % 2) * 7, y - 8 + Math.floor(k / 2) * 7, '#8fb3e8', 2.4); }
    panel(ctx, 700, 260, 220, 120); txt(ctx, '234', 810, 312, INK, 28, 'center'); word(ctx, T('doses a day'), 810, 346, SOFT, 15, 190, 'center'); };

  // R6: a depot with 50 shippers (given); the slider sets how many trucks wait on the road, each with 8 empty bays; the road moves
  const r6 = (ctx, v) => { const n = Math.round(clamp(v, 0, 12));
    panel(ctx, 24, 128, 320, 372); word(ctx, T('depot') + ': 50', 44, 156, SOFT, 15, 280);
    for (let i = 0; i < 50; i++) { const r = Math.floor(i / 5), c = i % 5; shipper(ctx, 66 + c * 60, 186 + r * 31, 0.42, (i % 7) / 7); }
    const ry = [300, 440], off = mod(now() * 40, 40);
    ry.forEach(y => { ctx.fillStyle = '#dfe3ea'; ctx.fillRect(364, y + 12, 576, 26); for (let x = 364 - 40 + off; x < 940; x += 40) if (x > 364) line(ctx, x, y + 25, Math.min(x + 18, 940), y + 25, '#fff', 3); });
    for (let i = 0; i < n; i++) { const r = Math.floor(i / 6), c = i % 6, x = 420 + c * 90, y = ry[r];
      truck(ctx, x, y, 0.82); for (let b = 0; b < 8; b++) { const bx = x - 38 + (b % 4) * 13, by = y - 26 + Math.floor(b / 4) * 13; ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 1.2; ctx.strokeRect(bx, by, 10, 10); } } };

  // R7: a made-up state map: a central depot, two hub hospitals with freezers, four rural clinics; vans drive every road at the same speed
  const DEPOT = [250, 300], HUBS = [[110, 200], [400, 420]], CLIN = [[70, 420], [200, 470], [430, 180], [330, 160]];
  const ROUTES = [...HUBS, ...CLIN].map(([x, y]) => [DEPOT, [x, DEPOT[1] + (y - DEPOT[1]) * 0.3], [x, y]]);
  const r7 = ctx => { ctx.fillStyle = '#eaf2e6'; U.rr(ctx, 24, 128, 480, 372, 22); ctx.fill(); ctx.strokeStyle = '#c4d3bd'; ctx.lineWidth = 2; ctx.stroke();
    ROUTES.forEach(R => road(ctx, R, 8));
    ROUTES.forEach((R, i) => { const [x, y] = along(R, mod(now() * 0.11 + i * 0.17, 1)); van(ctx, x, y); });
    HUBS.forEach(([x, y]) => { building(ctx, x, y + 6, true); freezer(ctx, x + 44, y - 6, 0.22, ''); });
    CLIN.forEach(([x, y]) => building(ctx, x, y + 6, false));
    ctx.fillStyle = '#26304a'; U.rr(ctx, DEPOT[0] - 34, DEPOT[1] - 22, 68, 44, 8); ctx.fill(); flake(ctx, DEPOT[0], DEPOT[1], 12, '#bfe0f5', 2.4);
    word(ctx, T('hub'), 110, 228, SOFT, 14, 100, 'center'); word(ctx, T('clinic'), 70, 446, SOFT, 14, 100, 'center'); };

  // R8: an ultra-cold freezer at a hub and an ordinary fridge at a small pharmacy; one truck drives a loop past both
  const LOOP = [[70, 470], [470, 470], [470, 440], [70, 440]];
  const r8 = ctx => { panel(ctx, 24, 128, 480, 372);
    freezer(ctx, 140, 300, 1.05);
    word(ctx, T('ultra-cold'), 140, 410, SOFT, 15, 170, 'center');
    fridge(ctx, 300, 210, 130, 180); txt(ctx, '2–8 °C', 365, 240, ICE, 16, 'center');
    for (let s = 0; s < 2; s++) { line(ctx, 310, 290 + s * 50, 410, 290 + s * 50, '#d6dce6', 2); for (let k = 0; k < 5; k++) vial(ctx, 322 + k * 18, 282 + s * 50, 0.8, '#8a7fb0'); }
    word(ctx, T('fridge'), 365, 410, SOFT, 15, 150, 'center');
    road(ctx, [[70, 455], [470, 455]], 24); const t = mod(now() * 0.08, 1), x = 70 + 400 * (0.5 - 0.5 * Math.cos(TAU * t));
    ctx.save(); ctx.translate(x, 456); if (Math.sin(TAU * t) < 0) ctx.scale(-1, 1); truck(ctx, 0, 0, 0.5); ctx.restore(); };

  /* ================= H149 · Cold chain commander ================= */
  G('w-gov')('H149', 'cscoldchain', '🧊', 'Cold Chain Commander', 'Keeping Medicine in Range: Temperature, Time and Trucks',
    'A <b>cold chain</b> is an unbroken line of freezers, fridges, insulated boxes and trucks that keeps a medicine inside its safe temperature range all the way from the factory to the place where it is used. A range written as <b>−70 °C ± 10 °C</b> allows anything from 10 degrees colder to 10 degrees warmer than −70 °C, and small <b>data loggers</b> record the temperature so that any reading outside the range can be spotted and checked. Insulated <b>shippers</b> packed with dry ice keep the cold while they stay closed, and once a site starts opening one, its dry ice has to be topped up on a fixed schedule, so logistics officers count days and refills on a calendar. Planners turn a stock into a daily rate by dividing by the days available, and when things travel in fixed loads, such as doses per vial or boxes per truck, they <b>round up</b>, because a part-full truck still has to make the trip. In 2020 the first mRNA vaccine had to be stored at −70 °C ± 10 °C: its dry-ice shippers held that temperature for 10 days unopened and could serve as storage for up to 30 days if re-iced every 5 days, and once moved into an ordinary fridge at 2–8 °C the doses had to be used within 5 days. Because few places had ultra-cold freezers, many plans sent the first doses to <b>hubs</b> that had them, then worked on fair ways to reach rural areas; vaccines that keep in an ordinary fridge later made that much easier. Public-health officers, supply-chain managers and pharmacists all work on these plans.',
    'in range: −80 °C ≤ reading ≤ −60 °C  (−70 ± 10)      storage days = number of 5-day fills × 5      re-icings = 5-day steps that fall inside the plan      doses per day = doses ÷ days      vials = doses ÷ doses per vial      trucks = shippers ÷ shippers per truck, rounded up',
    'Turn ± into a range first. For schedules, count only the refills that fall inside the plan; divide a stock by the days to get a daily rate; and round up whenever a part-full load still needs its own truck.',
    'Put a thermometer in your kitchen fridge and read it at the same time every day for a week. Does it stay inside 2–8 °C? How does the reading change just after the door has been open for a while, and how long does it take to recover?',
    [ chp('Case file: the freezer log', '<b>Case file:</b> a new vaccine must be kept at <b>−70 °C ± 10 °C</b>. You are the state\'s <b>health logistics officer</b>, checking a freezer\'s data log before doses go out. The log reads <b>−68</b>, <b>−72</b>, <b>−75</b>, <b>−58</b> and <b>−70 °C</b>. Which reading is outside the allowed range?', ['−68 °C', '−72 °C', '−75 °C', '−58 °C'], 4,
        '−70 ± 10 means from −70 − 10 = −80 °C up to −70 + 10 = −60 °C. −68, −72, −75 and −70 all lie between −80 and −60, but −58 is 2 degrees warmer than −60, so that reading is out of range and must be checked.', r1),
      pic('Shipper as a freezer', 'The doses travel in an insulated <b>shipper</b> packed with dry ice, which holds the temperature for <b>10 days</b> unopened. Once a clinic starts opening it, the dry ice must be topped up every <b>5 days</b>, and the shipper may be used for <b>6</b> of these 5-day stretches. For how many days can it serve as the clinic\'s freezer?', 30, [0, 60, 1, 'days of shipper storage'],
        'storage = 6 × 5 = 30 days, three times the 10 days it holds unopened. A clinic without an ultra-cold freezer can store doses this way, as long as the dry ice is topped up on time.', r2),
      pic('The re-icing calendar', 'A clinic plans to keep doses in a shipper for <b>23 days</b>. It is filled on day <b>0</b> and must be re-iced every <b>5 days</b> after that. How many re-icings fall inside the 23-day plan?', 4, [0, 8, 1, 're-icings in the plan'],
        'Re-icings fall on days 5, 10, 15 and 20, which is 4. The next would be day 25, after the plan ends on day 23. Check: 23 ÷ 5 = 4.6, and only whole 5-day steps count, so 4.', r3),
      pic('Thawed tray', 'A tray holds <b>1170</b> doses. Once it is moved into an ordinary fridge at <b>2–8 °C</b>, every dose must be used within <b>5 days</b>. If the clinic uses the same number each day, how many doses a day must it give?', 234, [0, 400, 2, 'doses to use per day'],
        'doses per day = 1170 ÷ 5 = 234. Check: 234 × 5 = 1170. Giving fewer than 234 a day would leave doses that pass their 5-day limit.', r4),
      pic('Vials per day', 'The clinic gives <b>234</b> doses a day, and each vial holds <b>6</b> doses. How many vials must be taken out each day?', 39, [0, 60, 1, 'vials taken out per day'],
        'vials = 234 ÷ 6 = 39. Check: 39 × 6 = 234. So the tray holds 39 × 5 = 195 vials, which is 1170 ÷ 6.', r5),
      pic('Trucks for the clinics', 'Next week <b>50</b> clinics each need <b>1</b> shipper, and a refrigerated truck carries <b>8</b> shippers. How many trucks are needed?', 7, [0, 12, 1, 'trucks needed'],
        '50 ÷ 8 = 6.25. Six trucks carry only 6 × 8 = 48 shippers, so 2 would be left behind: round up to 7 trucks. The seventh truck carries just 2 shippers.', r6),
      chp('Decision: who gets the first doses', 'The first shipments need <b>ultra-cold</b> storage, and only a few hospitals have ultra-cold freezers. Rural clinics have ordinary fridges. Where should the first ultra-cold doses go?', ['Hubs with ultra-cold freezers first', 'An equal share to every clinic now', 'Only the biggest cities, all season', 'Nowhere until all sites have freezers'], 1,
        'Hubs with ultra-cold freezers can store the doses safely, so none are lost while the plan starts. Fairness matters too: rural people should not wait longest, so hubs can send shippers on to nearby clinics, and vaccines with easier storage can go to places without freezers. Holding all doses back would waste time, and sending them where they cannot be stored would waste doses.', r7),
      chp('The lesson: what changed', 'Later, vaccines arrived that keep for weeks in an <b>ordinary fridge</b> (<b>2–8 °C</b>), and storage rules were eased. Why did this change the delivery plan?', ['They no longer needed any cold storage', 'They made dry-ice shippers last longer', 'Small clinics could keep them in fridges', 'Ultra-cold freezers were no longer allowed'], 3,
        'Almost every clinic and pharmacy already has an ordinary fridge, so doses could be sent straight to small and rural sites without ultra-cold freezers or dry ice. They still needed a cold chain, just an easier one, and ultra-cold freezers stayed in use where they were needed.', r8) ]);
})();
