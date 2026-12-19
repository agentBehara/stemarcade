/* ================= HIGH SCHOOL · Real world · The desalination plant (syllabus topic H130) =================
   An original drawing of a reverse-osmosis plant: sea intake, filters, high-pressure pump, a membrane vessel in which water
   molecules cross the membrane while Na⁺ and Cl⁻ ions are held back and carried away, the fresh-water tank and the brine
   outfall; a U-tube osmosis cell with a piston and gauge; close-ups of an energy-recovery device and of the pre-treatment.
   Eight rounds: osmotic pressure π = iMRT, why the pump must beat π (choice), recovery, brine salinity, energy per day,
   average power, the energy-recovery device (choice) and why pre-treatment is needed (choice).
   Rounds 1–2 show only the U-tube cell with molecules jiggling (no net flow), so nothing acts out round 2's answer; the
   plant in rounds 3–6 has no energy-recovery device, and the filters never show particles caught, so rounds 7–8 stay open.
   Placed in Real World → Energy. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Energy · The Desalination Plant';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', STEEL = '#a9afbf', PIPE = '#7d8fae', HPIPE = '#5b6680',
    SEA = '#4a8fcf', FEED = '#cfe4ef', PERM = '#e4f3ff', BRINE = '#c9d9cf', H2O = '#3f8fe0', NA = '#e8902a', CL = '#3a9a5b', LAB = '#4a4f63';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const pipe = (ctx, pts, col = PIPE, lw = 9) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.lineCap = 'butt'; };
  // moving dashes along a pipe: the flow direction, at a calm fixed speed
  const flow = (ctx, pts, col, lw = 3, speed = 26) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([7, 8]); ctx.lineDashOffset = -now() * speed; ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  // a translated label that shrinks to fit maxW, then wraps onto two lines (the second line sits at y)
  const lab = (ctx, key, x, y, align = 'center', maxW = 110, col = LAB) => { const s = T(key), size = fitSize(ctx, s, maxW, 15, 12);
    if (wid(ctx, s, size) <= maxW || !s.includes(' ')) { txt(ctx, s, x, y, col, wid(ctx, s, size) <= maxW ? size : fitSize(ctx, s, maxW, 12, 8), align); return; }
    const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m = Math.max(wid(ctx, w.slice(0, j).join(' '), 13), wid(ctx, w.slice(j).join(' '), 13)); if (m < bw) { bw = m; best = j; } }
    const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, maxW, 14, 9), fitSize(ctx, b, maxW, 14, 9));
    txt(ctx, a, x, y - sz - 2, col, sz, align); txt(ctx, b, x, y, col, sz, align); };
  // ions and molecules
  const ion = (ctx, x, y, plus) => { circ(ctx, x, y, plus ? 4.5 : 5.5, plus ? NA : CL); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 2.5, y); ctx.lineTo(x + 2.5, y);
    if (plus) { ctx.moveTo(x, y - 2.5); ctx.lineTo(x, y + 2.5); } ctx.stroke(); };
  const mol = (ctx, x, y) => circ(ctx, x, y, 3, H2O);
  // a pump: casing and a turning impeller
  const pump = (ctx, x, y, r, spd) => { circ(ctx, x, y, r, '#dfe3ec', DARK, 3); const a0 = now() * spd;
    for (let k = 0; k < 5; k++) { const a = a0 + k * TAU / 5; line(ctx, x + 5 * Math.cos(a), y + 5 * Math.sin(a), x + (r - 5) * Math.cos(a + 0.35), y + (r - 5) * Math.sin(a + 0.35), DARK, 3); } circ(ctx, x, y, 5, DARK); };
  const sea = (ctx, x0, x1, top, bot) => { const t = now(); ctx.fillStyle = 'rgba(74,143,207,.75)'; ctx.beginPath(); ctx.moveTo(x0, bot);
    for (let x = x0; x <= x1; x += 4) ctx.lineTo(x, top + 4 * Math.sin(x * 0.09 + t * 1.6)); ctx.lineTo(x1, bot); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { const yy = top + 40 + k * 60; ctx.beginPath();
      for (let x = x0 + 6; x <= x1 - 6; x += 4) { const y = yy + 3 * Math.sin(x * 0.12 - t * 1.2 + k); x === x0 + 6 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); } };

  /* ---- the U-tube osmosis cell: seawater (left, under a piston) and pure water (right), membrane in the bottom ----
     molecules only jiggle in place, so the picture shows no net flow either way for any pressure */
  const SEED = Array.from({ length:60 }, (_, k) => [fr(k * 0.7548777 + 0.11), fr(k * 0.5698403 + 0.37), fr(k * 0.618 + 0.2)]);
  const cell = (ctx, F, gauge) => { const t = now(), L0 = 150, L1 = 250, R0 = 350, R1 = 450, TOP = 230, B0 = 420, B1 = 470, MX = 300;
    // liquids: left arm + left half of the bottom seawater, right half + right arm pure water
    ctx.fillStyle = FEED; ctx.fillRect(L0, TOP, L1 - L0, B1 - TOP); ctx.fillRect(L1, B0, MX - L1, B1 - B0);
    ctx.fillStyle = PERM; ctx.fillRect(R0, TOP, R1 - R0, B1 - TOP); ctx.fillRect(MX, B0, R0 - MX, B1 - B0);
    const jig = (k, a) => a * Math.sin(t * (1.3 + SEED[k][2]) + k * 1.7);
    for (let k = 0; k < 22; k++) { const s = SEED[k], inArm = k < 15;
      const x = inArm ? L0 + 10 + s[0] * 80 : L1 + 6 + s[0] * 36, y = inArm ? TOP + 14 + s[1] * 170 : B0 + 8 + s[1] * 34; mol(ctx, x + jig(k, 3), y + jig(k + 7, 3)); }
    for (let k = 22; k < 44; k++) { const s = SEED[k], inArm = k < 37;
      const x = inArm ? R0 + 10 + s[0] * 80 : MX + 8 + s[0] * 36, y = inArm ? TOP + 14 + s[1] * 170 : B0 + 8 + s[1] * 34; mol(ctx, x + jig(k, 3), y + jig(k + 5, 3)); }
    for (let k = 44; k < 56; k++) { const s = SEED[k], inArm = k < 52;
      const x = inArm ? L0 + 12 + s[1] * 76 : L1 + 8 + s[1] * 32, y = inArm ? TOP + 20 + s[0] * 160 : B0 + 10 + s[0] * 30; ion(ctx, x + jig(k, 4), y + jig(k + 3, 4), k % 2 === 0); }
    // glass outline
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(L0, 190); ctx.lineTo(L0, B1); ctx.lineTo(R1, B1); ctx.lineTo(R1, 200);
    ctx.moveTo(L1, 190); ctx.lineTo(L1, B0); ctx.lineTo(R0, B0); ctx.lineTo(R0, 200); ctx.stroke();
    // the membrane across the bottom tube, with pores
    ctx.fillStyle = '#8c93a6'; ctx.fillRect(MX - 4, B0, 8, B1 - B0); ctx.fillStyle = PERM; for (let y = B0 + 5; y < B1 - 3; y += 9) ctx.fillRect(MX - 4, y, 8, 3);
    // the water surface on the right, gently rippling
    ctx.strokeStyle = '#7fb3e0'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = R0 + 2; x <= R1 - 2; x += 4) { const y = TOP + 1.5 * Math.sin(x * 0.15 + t * 2); x === R0 + 2 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    // piston on the seawater, its rod and the push arrow
    ctx.fillStyle = '#c3c8d6'; ctx.fillRect(L0 + 3, TOP - 18, L1 - L0 - 6, 18); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(L0 + 3, TOP - 18, L1 - L0 - 6, 18);
    ctx.fillStyle = '#9aa1b2'; ctx.fillRect((L0 + L1) / 2 - 5, 150, 10, TOP - 168);
    const A = 14 + F; arrow(ctx, (L0 + L1) / 2 + 26, TOP - 22 - A, (L0 + L1) / 2 + 26, TOP - 22, RED, 4); arrow(ctx, (L0 + L1) / 2 - 26, TOP - 22 - A, (L0 + L1) / 2 - 26, TOP - 22, RED, 4);
    lab(ctx, 'piston', L0 - 10, 200, 'right', 120); lab(ctx, 'seawater', (L0 + L1) / 2, 500, 'center', 150); lab(ctx, 'pure water', (R0 + R1) / 2, 500, 'center', 150);
    line(ctx, MX, B0 - 4, MX, B0 - 16, '#8a8fa8', 1.5); lab(ctx, 'membrane', MX, B0 - 22, 'center', 96);
    if (gauge) gauge(ctx, L1, TOP + 30); };
  // a pressure gauge 0…60 bar; needle at p; optional dashed mark at mk
  const dial = (ctx, x, y, R, p, mk, nums) => { circ(ctx, x, y, R, '#fff', DARK, 3); const A = q => Math.PI * 0.75 + clamp(q, 0, 60) / 60 * Math.PI * 1.5;
    for (let q = 0; q <= 60; q += 5) { const a = A(q), l = q % 10 ? 6 : 11; line(ctx, x + (R - l) * Math.cos(a), y + (R - l) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), DARK, 2);
      if (nums && q % 10 === 0) txt(ctx, String(q), x + (R - 24) * Math.cos(a), y + (R - 24) * Math.sin(a) + 5, SOFT, 13, 'center'); }
    if (mk != null) { const a = A(mk); ctx.setLineDash([4, 3]); line(ctx, x + 8 * Math.cos(a), y + 8 * Math.sin(a), x + (R - 4) * Math.cos(a), y + (R - 4) * Math.sin(a), ORG, 2.5); ctx.setLineDash([]); }
    const a = A(p); line(ctx, x, y, x + (R - 12) * Math.cos(a), y + (R - 12) * Math.sin(a), VIO, 4); circ(ctx, x, y, 5, VIO); txt(ctx, 'bar', x, y + R - 10, SOFT, 13, 'center'); };

  /* ---- the plant, full width (slider rounds) ----
     sea x 0…78; filters x 100…192; pump (245, 300); membrane vessel x 320…620, y 245…375 (membrane at y 310);
     fresh-water tank x 400…600, y 405…480; brine pipe down x 670 and back along y 500 to the sea. The panel x 700…930 is free. */
  const VX0 = 320, VX1 = 620, VY0 = 245, VY1 = 375, MY = 310;
  const WSEED = Array.from({ length:40 }, (_, k) => [fr(k * 0.618 + 0.05), fr(k * 0.4142 + 0.3), fr(k * 0.7321 + 0.6)]);
  const vessel = (ctx, x0, x1, y0, y1, my) => { const t = now(), W = x1 - x0;
    ctx.fillStyle = FEED; U.rr(ctx, x0, y0, W, my - y0, 10); ctx.fill(); ctx.fillStyle = PERM; U.rr(ctx, x0, my, W, y1 - my, 10); ctx.fill();
    // salt ions in the feed: they drift towards the brine end and crowd there (the feed grows saltier along the vessel)
    for (let k = 0; k < 22; k++) { const s = WSEED[k], p = fr(s[0] + t * 0.05), x = x0 + 8 + Math.sqrt(p) * (W - 18), hy = my - y0 - 16;
      const y = y0 + 8 + s[1] * hy + 2.5 * Math.sin(t * 1.7 + k); ion(ctx, x, Math.min(my - 7, y + Math.max(0, (p - 0.4)) * 6), k % 2 === 0); }
    // water molecules in the feed, some of them crossing the membrane into the fresh side
    for (let k = 0; k < 18; k++) { const s = WSEED[k + 20], p = fr(s[0] + t * 0.08), x = x0 + 8 + p * (W - 16); mol(ctx, x, y0 + 8 + s[1] * (my - y0 - 14) + 2 * Math.sin(t * 2 + k)); }
    for (let k = 0; k < 12; k++) { const s = WSEED[k], p = fr(k / 12 + t * 0.09), xs = x0 + 20 + s[2] * (W - 60), x = xs + p * 40;
      const ys = y0 + 10 + s[1] * (my - y0 - 20), y = p < 0.5 ? ys + (my - ys) * p * 2 : my + (p - 0.5) * 2 * (y1 - my - 12);
      mol(ctx, Math.min(x1 - 8, x), Math.min(y1 - 6, y)); }
    // fresh water flowing out along the bottom
    for (let k = 0; k < 10; k++) { const p = fr(k / 10 + t * 0.07); mol(ctx, x0 + 8 + p * (W - 16), my + 14 + (y1 - my - 26) * fr(k * 0.618) + 2 * Math.sin(t * 2 + k)); }
    // membrane with pores
    ctx.fillStyle = '#8c93a6'; ctx.fillRect(x0, my - 4, W, 8); ctx.fillStyle = PERM; for (let x = x0 + 6; x < x1 - 4; x += 11) ctx.fillRect(x, my - 4, 3, 8);
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; U.rr(ctx, x0, y0, W, y1 - y0, 10); ctx.stroke(); };
  const plant = (ctx, o = {}) => { const t = now();
    sea(ctx, 0, 78, 240, 520);
    // brine line back to the sea, with a pressure-release valve
    const brine = [[VX1, 265], [670, 265], [670, 500], [40, 500]]; pipe(ctx, brine, '#8aa596', 9); flow(ctx, brine, '#eef6f0', 3, 22);
    ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(660, 392); ctx.lineTo(680, 392); ctx.lineTo(660, 412); ctx.lineTo(680, 412); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 5; k++) { const p = fr(k / 5 + t * 0.1); ion(ctx, 600 - p * 540, 500, k % 2 === 0); }
    // intake, filters, pump, high-pressure line
    const low = [[40, 300], [228, 300]]; pipe(ctx, low, PIPE, 9); flow(ctx, low, '#e8f2ff', 3, 22);
    ctx.fillStyle = DARK; U.rr(ctx, 26, 288, 18, 24, 4); ctx.fill();
    [[100, 140], [152, 192]].forEach(([a, b]) => { ctx.fillStyle = '#eef0f5'; U.rr(ctx, a, 250, b - a, 120, 12); ctx.fill(); ctx.fillStyle = '#e6d6a8'; ctx.fillRect(a + 3, 312, b - a - 6, 50);
      ctx.fillStyle = '#cdb67a'; for (let k = 0; k < 10; k++) dot(ctx, a + 7 + (k * 7) % (b - a - 12), 318 + (k * 13) % 40, '#bfa565', 2);
      ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; U.rr(ctx, a, 250, b - a, 120, 12); ctx.stroke(); });
    const hp = [[262, 300], [300, 300], [300, 272], [VX0, 272]]; pipe(ctx, hp, HPIPE, 11); flow(ctx, hp, '#e8f2ff', 3, 34);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 228, 236, 34, 34, 6); ctx.fill(); line(ctx, 245, 270, 245, 280, DARK, 4); pump(ctx, 245, 300, 22, 6);
    // fresh-water line and tank
    const fw = [[VX1, 352], [640, 352], [640, 442], [600, 442]]; pipe(ctx, fw, '#6fa6d8', 8); flow(ctx, fw, '#ffffff', 3, 20);
    ctx.fillStyle = '#fff'; U.rr(ctx, 400, 405, 200, 76, 10); ctx.fill(); ctx.fillStyle = 'rgba(120,180,235,.55)'; ctx.beginPath(); ctx.moveTo(402, 479);
    for (let x = 402; x <= 598; x += 4) ctx.lineTo(x, 425 + 2 * Math.sin(x * 0.08 + t * 1.8)); ctx.lineTo(598, 479); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; U.rr(ctx, 400, 405, 200, 76, 10); ctx.stroke();
    vessel(ctx, VX0, VX1, VY0, VY1, MY);
    lab(ctx, 'sea intake', 8, 232, 'left', 88); lab(ctx, 'filters', 146, 240, 'center', 96); lab(ctx, 'high-pressure pump', 250, 226, 'center', 118);
    line(ctx, 336, 318, 336, 384, '#8a8fa8', 1.5); lab(ctx, 'membrane', 326, 398, 'left', 70); lab(ctx, 'fresh water', 392, 452, 'right', 100); lab(ctx, 'brine', 250, 490, 'center', 120);
    if (o.given) o.given.forEach(([s, x, y, al]) => txt(ctx, s, x, y, VIO, 17, al || 'left')); };
  // the round's slider picture lives in the panel x 700…930, y 205…495
  const panel = ctx => { ctx.fillStyle = '#f7f8fc'; U.rr(ctx, 700, 205, 230, 290, 14); ctx.fill(); ctx.strokeStyle = '#d6d9e4'; ctx.lineWidth = 2; ctx.stroke(); };

  /* ---- round pictures ---- */
  // R1: the cell with a big gauge; the needle and the push arrows follow the slider
  const r1 = (ctx, v) => { cell(ctx, clamp(v, 0, 60) * 0.9, null);
    const gx = 610, gy = 300; pipe(ctx, [[250, 245], [300, 245], [300, 175], [gx, 175], [gx, gy - 72]], STEEL, 5); dial(ctx, gx, gy, 72, v, null, true);
    ['M = 0.55 mol/L', 'i = 2', 'R = 0.083 L·bar/(mol·K)', 'T = 300 K'].forEach((s, i) => txt(ctx, s, 560, 410 + i * 26, VIO, 17)); };
  // R2: the same cell at 60 bar, with π = 27 bar marked on the gauge
  const r2 = ctx => cell(ctx, 54, () => { pipe(ctx, [[250, 300], [258, 300]], STEEL, 5); dial(ctx, 300, 310, 42, 60, 27, false); });
  // R3: recovery; a bar splits 100 m³ of feed into fresh water (blue, the slider's share) and brine
  const r3 = (ctx, v) => { plant(ctx, { given:[['100 m³ →', 100, 392], ['45 m³', 500, 468, 'center']] }); panel(ctx);
    const f = clamp(v, 0, 100) / 100, x = 720, y = 300, W = 190, Hh = 70; ctx.fillStyle = BRINE; ctx.fillRect(x, y, W, Hh); ctx.fillStyle = '#8fc0ea'; ctx.fillRect(x, y, W * f, Hh);
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, W, Hh);
    for (let k = 0; k <= 4; k++) { line(ctx, x + W * k / 4, y + Hh, x + W * k / 4, y + Hh + 8, DARK, 2); txt(ctx, (k * 25) + '', x + W * k / 4, y + Hh + 26, SOFT, 13, 'center'); }
    const t = now(); for (let k = 0; k < 8; k++) { const p = fr(k / 8 + t * 0.15); if (W * f > 12) mol(ctx, x + 6 + p * (W * f - 12), y + 12 + (k * 9) % 46);
      if (W * (1 - f) > 12) ion(ctx, x + W * f + 6 + p * (W * (1 - f) - 12), y + 14 + (k * 11) % 42, k % 2 === 0); }
    lab(ctx, 'fresh water', x, y - 14, 'left', 100); lab(ctx, 'brine', x + W, y - 14, 'right', 90); txt(ctx, '%', x + W / 2, y + Hh + 52, SOFT, 15, 'center'); };
  // R4: brine salinity; a beaker of seawater (35 g/L) beside a beaker whose salt grows with the slider
  const beaker = (ctx, x, y, n, fill) => { const t = now(); ctx.fillStyle = fill; ctx.fillRect(x + 3, y + 30, 84, 120); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 150); ctx.lineTo(x + 90, y + 150); ctx.lineTo(x + 90, y + 10); ctx.stroke();
    for (let k = 0; k < n; k++) { const sx = fr(k * 0.7548777 + 0.1), sy = fr(k * 0.5698403 + 0.27); ion(ctx, x + 10 + sx * 70 + 2 * Math.sin(t * 1.5 + k), y + 40 + sy * 102 + 2 * Math.cos(t * 1.3 + k), k % 2 === 0); } };
  const r4 = (ctx, v) => { plant(ctx, { given:[['100 m³ →', 100, 392], ['55 m³', 250, 470, 'center']] }); panel(ctx);
    beaker(ctx, 715, 270, 14, FEED); beaker(ctx, 825, 270, Math.round(clamp(v, 0, 120) * 0.4), BRINE);
    txt(ctx, '35 g/L', 760, 448, VIO, 15, 'center'); lab(ctx, 'seawater', 760, 250, 'center', 100); lab(ctx, 'brine', 870, 250, 'center', 100); };
  // R5: energy per day; a tall energy column fills with the slider, with a power line feeding the pump
  const r5 = (ctx, v) => { plant(ctx, { given:[['3.5 kWh/m³', 20, 150], ['100 000 m³ / 24 h', 20, 178]] }); panel(ctx);
    const x = 790, y0 = 470, Hh = 230, W = 50, f = clamp(v, 0, 800) / 800; ctx.fillStyle = '#fff'; ctx.fillRect(x, y0 - Hh, W, Hh);
    ctx.fillStyle = 'rgba(232,144,42,.75)'; ctx.fillRect(x, y0 - Hh * f, W, Hh * f); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.strokeRect(x, y0 - Hh, W, Hh);
    for (let k = 0; k <= 4; k++) { const yy = y0 - Hh * k / 4; line(ctx, x + W, yy, x + W + 8, yy, DARK, 2); txt(ctx, String(k * 200), x + W + 12, yy + 5, SOFT, 13); }
    txt(ctx, 'MWh', x + W / 2, y0 + 20, SOFT, 14, 'center');
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(745, 230); ctx.lineTo(730, 262); ctx.lineTo(742, 262); ctx.lineTo(734, 290); ctx.lineTo(756, 252); ctx.lineTo(744, 252); ctx.lineTo(752, 230); ctx.closePath(); ctx.fill(); };
  // R6: average power; a power meter whose needle follows the slider (0…40 MW)
  const r6 = (ctx, v) => { plant(ctx, { given:[['350 MWh / 24 h', 20, 165]] }); panel(ctx);
    const x = 815, y = 370, R = 90, A = q => Math.PI + clamp(q, 0, 40) / 40 * Math.PI; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, TAU); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, TAU); ctx.stroke();
    for (let q = 0; q <= 40; q += 5) { const a = A(q), l = q % 10 ? 7 : 13; line(ctx, x + (R - l) * Math.cos(a), y + (R - l) * Math.sin(a), x + (R - 2) * Math.cos(a), y + (R - 2) * Math.sin(a), DARK, 2);
      if (q % 10 === 0) txt(ctx, String(q), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + (q % 40 ? 5 : -4), SOFT, 13, 'center'); }
    const a = A(v); line(ctx, x, y, x + (R - 14) * Math.cos(a), y + (R - 14) * Math.sin(a), VIO, 4); circ(ctx, x, y, 6, VIO); txt(ctx, 'MW', x, y + 30, SOFT, 15, 'center');
    // a small clock: the plant runs all day and night
    const cx = 815, cy = 450, cr = 22, t = now(); circ(ctx, cx, cy, cr, '#fff', DARK, 2.5); line(ctx, cx, cy, cx + 14 * Math.cos(t * 0.5 - Math.PI / 2), cy + 14 * Math.sin(t * 0.5 - Math.PI / 2), DARK, 2.5);
    line(ctx, cx, cy, cx + 9 * Math.cos(t * 0.04 - Math.PI / 2), cy + 9 * Math.sin(t * 0.04 - Math.PI / 2), DARK, 3); txt(ctx, '24 h', cx + 30, cy + 6, SOFT, 14); };
  // R7: close-up of the energy-recovery device between the brine line and the seawater line (no gauges, no pressures shown)
  const r7 = ctx => { const t = now();
    // seawater in from the left: one branch to the high-pressure pump, one to the device
    const sw1 = [[10, 412], [60, 412], [60, 222], [104, 222]], sw2 = [[60, 412], [180, 412]];
    pipe(ctx, sw1, PIPE, 9); pipe(ctx, sw2, PIPE, 9); flow(ctx, sw1, '#e8f2ff', 3, 22); flow(ctx, sw2, '#e8f2ff', 3, 22);
    const hp = [[150, 222], [205, 222]]; pipe(ctx, hp, HPIPE, 11); flow(ctx, hp, '#e8f2ff', 3, 30);
    const back = [[195, 382], [195, 232]]; pipe(ctx, back, HPIPE, 9); flow(ctx, back, '#e8f2ff', 3, 22);
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 110, 160, 34, 30, 6); ctx.fill(); line(ctx, 127, 190, 127, 200, DARK, 4); pump(ctx, 127, 222, 22, 6);
    // the membrane vessel
    vessel(ctx, 205, 470, 190, 270, 232);
    const br = [[470, 205], [500, 205], [500, 412], [420, 412]]; pipe(ctx, br, '#8aa596', 9); flow(ctx, br, '#eef6f0', 3, 22);
    const out = [[400, 440], [400, 480], [10, 480]]; pipe(ctx, out, '#8aa596', 9); flow(ctx, out, '#eef6f0', 3, 18);
    const fw = [[350, 270], [350, 345], [470, 345]]; pipe(ctx, fw, '#6fa6d8', 8); flow(ctx, fw, '#ffffff', 3, 20); arrow(ctx, 450, 345, 488, 345, '#6fa6d8', 4);
    // the device: a drum with a turning rotor between the two streams
    ctx.fillStyle = '#e6e9f0'; U.rr(ctx, 180, 382, 240, 60, 14); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    const a0 = t * 1.6; for (let k = 0; k < 8; k++) { const ph = a0 + k * TAU / 8, xx = 300 + 92 * Math.cos(ph); if (Math.sin(ph) > 0) { ctx.fillStyle = k % 2 ? '#b9c9da' : '#c7d6cc'; ctx.fillRect(xx - 7, 388, 14, 48); } }
    ctx.strokeStyle = DARK; ctx.lineWidth = 1.5; for (let k = 0; k < 8; k++) { const ph = a0 + k * TAU / 8; if (Math.sin(ph) > 0) { const xx = 300 + 92 * Math.cos(ph); ctx.strokeRect(xx - 7, 388, 14, 48); } }
    lab(ctx, 'seawater', 12, 448, 'left', 100); lab(ctx, 'high-pressure pump', 127, 150, 'center', 130); lab(ctx, 'membrane', 337, 182, 'center', 130);
    lab(ctx, 'energy-recovery device', 300, 372, 'center', 170); lab(ctx, 'brine', 240, 470, 'center', 150); lab(ctx, 'fresh water', 410, 334, 'center', 110); };
  // R8: close-up of the pre-treatment line: intake screen, sand filter, cartridge filter, then the membranes (no dirt shown)
  const r8 = ctx => { const t = now(); sea(ctx, 0, 70, 200, 500);
    const ln = [[40, 330], [395, 330]]; pipe(ctx, ln, PIPE, 9); flow(ctx, ln, '#e8f2ff', 3, 22);
    // intake screen: a grid of bars in a channel
    ctx.fillStyle = '#eef0f5'; U.rr(ctx, 88, 270, 34, 120, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2.5; ctx.stroke();
    for (let y = 278; y < 386; y += 9) line(ctx, 92, y, 118, y, '#8a8fa8', 2); for (let x = 96; x < 120; x += 8) line(ctx, x, 274, x, 386, '#8a8fa8', 2);
    // sand filter: a tall tank, gravel at the bottom, sand above, water trickling down
    const sx = 150, sw = 100; ctx.fillStyle = '#eef0f5'; U.rr(ctx, sx, 200, sw, 230, 18); ctx.fill();
    ctx.fillStyle = '#e8d8a8'; ctx.fillRect(sx + 4, 290, sw - 8, 100); ctx.fillStyle = '#b8b0a0'; ctx.fillRect(sx + 4, 390, sw - 8, 34);
    for (let k = 0; k < 30; k++) dot(ctx, sx + 10 + (k * 37) % (sw - 20), 296 + (k * 23) % 90, '#c9ae6a', 2.2);
    for (let k = 0; k < 10; k++) circ(ctx, sx + 12 + (k * 29) % (sw - 24), 400 + (k * 7) % 18, 5, '#9d9585');
    for (let k = 0; k < 7; k++) { const p = fr(k / 7 + t * 0.12); mol(ctx, sx + 16 + (k * 13) % (sw - 30), 215 + p * 200); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; U.rr(ctx, sx, 200, sw, 230, 18); ctx.stroke();
    // cartridge filter: a housing with a pleated cartridge
    const cx = 290, cw = 60; ctx.fillStyle = '#eef0f5'; U.rr(ctx, cx, 240, cw, 170, 14); ctx.fill(); ctx.fillStyle = '#f6f1e2'; ctx.fillRect(cx + 12, 256, cw - 24, 140);
    ctx.strokeStyle = '#c9bfa0'; ctx.lineWidth = 2; ctx.beginPath(); for (let y = 258; y <= 394; y += 6) { ctx.moveTo(cx + 12, y); ctx.lineTo(cx + cw - 12, y + 3); } ctx.stroke();
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; U.rr(ctx, cx, 240, cw, 170, 14); ctx.stroke();
    // the membranes beyond
    vessel(ctx, 395, 500, 296, 366, 330);
    lab(ctx, 'intake screen', 108, 414, 'center', 76); lab(ctx, 'sand filter', sx + sw / 2, 188, 'center', 110); lab(ctx, 'cartridge filter', cx + cw / 2, 228, 'center', 104);
    lab(ctx, 'membrane', 448, 284, 'center', 104); lab(ctx, 'seawater', 35, 488, 'center', 66, '#fff'); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H130 · The desalination plant ================= */
  G('w-energy')('H130', 'hsdesal', '🌊', 'Desalination Plant', 'Reverse Osmosis: π = iMRT, pump pressure > π',
    'Sea water holds about 35 g of dissolved salt in every litre, far too much to drink or to water crops. A <b>semi-permeable membrane</b> lets small water molecules through but holds back the dissolved Na⁺ and Cl⁻ ions. Left alone, water moves through such a membrane from the less salty side into the saltier side; this is <b>osmosis</b>, and the pressure needed to stop it is the <b>osmotic pressure</b>, π = iMRT, where i is the number of particles each formula unit splits into. The <b>recovery</b> of a plant is the share of the feed that comes out as fresh water, and the rest leaves as <b>brine</b>. <b>Reverse osmosis</b> pushes sea water against the membrane at a pressure above its osmotic pressure, so water passes and the salt stays behind in the brine. Because the membrane keeps the salt, all the salt of the feed leaves in the smaller volume of brine. Pumping costs energy: energy per day = (kWh per m³) × (m³ per day), and the average power is that energy ÷ 24 h. An <b>energy-recovery device</b> passes the pressure of the leaving brine on to the incoming sea water, and <b>pre-treatment</b> filters keep sand, algae and oil from clogging the membranes.',
    'π = iMRT      recovery = fresh water out ÷ feed in × 100 %      brine salt = salt in ÷ brine volume      E = (kWh per m³) × V      P = E ÷ t',
    'For NaCl, i = 2 because it splits into Na⁺ and Cl⁻. The membrane keeps the salt, so all the salt that comes in leaves in the brine. 1 MWh = 1000 kWh, and a day has 24 h.',
    'Put one slice of raw potato in strong salt water and another in plain water for 30 minutes: the slice in salt water goes limp as water leaves its cells by osmosis. Read the label of a home RO water purifier: find how much water it gives and how much it sends to the drain, and work out its recovery in %.',
    [ pic('Osmotic pressure', 'Sea water is close to a <b>0.55 mol/L</b> NaCl solution. NaCl splits into Na⁺ and Cl⁻, so <b>i = 2</b>. Use <b>π = iMRT</b> with <b>R = 0.083 L·bar/(mol·K)</b> and <b>T = 300 K</b>. Set the osmotic pressure to the nearest bar.', 27, [0, 60, 1, 'osmotic pressure (bar)'],
        'π = iMRT = 2 × 0.55 × 0.083 × 300 ≈ 27.4 bar, so about 27 bar: roughly 27 times the pressure of the air around us.', r1),
      chp('Beat the osmotic pressure', 'Left alone, water moves through the membrane from the <b>pure water</b> into the <b>seawater</b>. The plant pushes the seawater at <b>60 bar</b>, above its osmotic pressure of <b>27 bar</b>. Why must the push be above π?',
        ['To force the salt ions through the membrane', 'To heat it so that the salt settles out', 'Above π the net flow of water reverses', 'To stretch the membrane so that its pores open'], 3,
        'Osmosis pushes water into the salty side as if with a pressure π = 27 bar. A push above π beats it and reverses the net flow: water molecules are forced out of the seawater through the membrane, while the salt ions stay behind. The extra 60 − 27 = 33 bar drives the flow.', r2),
      pic('Recovery', 'Each hour <b>100 m³</b> of seawater enters the membranes and <b>45 m³</b> of fresh water comes out. Set the plant\'s <b>recovery</b> in %.', 45, [0, 100, 1, 'fresh-water recovery (%)'],
        'Recovery = fresh water out ÷ seawater in × 100 % = 45 ÷ 100 × 100 % = 45 %. The other 100 − 45 = 55 m³ leaves as brine.', r3),
      pic('Brine salinity', 'The seawater holds <b>35 g/L</b> of salt (35 kg in every m³). The membranes keep back all the salt, so the salt in <b>100 m³</b> of feed leaves in only <b>55 m³</b> of brine. Set the salt content of the brine, to the nearest g/L.', 64, [0, 120, 1, 'brine salinity (g/L)'],
        'Salt in = 35 × 100 = 3500 kg. All of it leaves in 55 m³ of brine: 3500 ÷ 55 ≈ 63.6 kg/m³, about 64 g/L, nearly twice as salty as the sea. Outfall pipes spread the brine so that it mixes quickly.', r4),
      pic('Energy per day', 'Reverse osmosis needs about <b>3.5 kWh</b> of electricity for each m³ of fresh water, and the city needs <b>100 000 m³</b> a day. Set the plant\'s energy use per day in MWh (1 MWh = 1000 kWh).', 350, [0, 800, 10, 'plant energy per day (MWh)'],
        'E = 3.5 × 100 000 = 350 000 kWh, and 350 000 ÷ 1000 = 350 MWh every day.', r5),
      pic('Average power', 'The plant uses <b>350 MWh</b> every day and runs around the clock, <b>24 h</b> a day. Set its average electric power in MW, to one decimal place.', 14.6, [0, 40, 0.1, 'plant average power (MW)'],
        'P = E ÷ t = 350 MWh ÷ 24 h ≈ 14.58 MW, about 14.6 MW. Large plants are often built next to a power station or a solar or wind farm.', r6),
      chp('Energy recovery', 'The brine leaving the membranes passes through an <b>energy-recovery device</b> that is also joined to the incoming <b>seawater</b> line. How does it cut the plant\'s energy use?',
        ['The warm brine heats up the incoming seawater', 'The brine\'s pressure pushes new seawater in', 'It takes the salt out, so the pump works less', 'Salt crystals from the brine store the energy'], 2,
        'The brine leaves the membranes still at almost the full pump pressure. The device hands that pressure straight to the incoming seawater, so the high-pressure pump only has to make up the small difference. This saves a large part of the pumping energy.', r7),
      chp('Pre-treatment', 'Before the high-pressure pump the seawater passes an <b>intake screen</b>, a <b>sand filter</b> and fine <b>cartridge filters</b>. Why is this pre-treatment needed?',
        ['To remove most of the salt before the membrane', 'To warm the seawater so that it flows easily', 'To raise the pressure that the membrane needs', 'Sand, algae and oil would clog the membranes'], 4,
        'The membrane\'s pores are far smaller than any grain of sand or living cell. Sand, algae, bacteria and oil would coat and block it, the flow would drop and the pump would need ever more pressure. The filters do not remove the dissolved salt: only the membrane does that.', r8) ]);
})();
