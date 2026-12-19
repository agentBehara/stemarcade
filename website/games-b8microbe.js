/* ================= MIDDLE SCHOOL · Life Science · Microbes: Friend & Foe (syllabus topic H218, Grade 8) =================
   Microbes are living things too small to see without a microscope: bacteria, fungi, protozoa, algae and viruses.
   Some help us, some spoil food or cause disease. This game takes the lab angle: sorting, sizing, counting.
   Eight rounds: naming the group of a pond microbe, how many viruses fit along a bacterium, a bacterium doubling
   every 20 minutes, root nodules that feed the soil, the mould that stopped bacteria, compost made by decomposers,
   why salted fish keeps, and bacteria per millilitre from a colony count.
   Animated: a single cell swimming with beating hairs, a bacterium and a virus drifting on a scale, a cell growing
   and splitting, soil dots drifting round root nodules, colonies spreading on a dish, a steaming compost bin, salt
   grains settling, colonies appearing one by one.
   The student's value goes on its own bar, never lined up against the answer. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Science · Grade 8 · Microbes';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const ell = (ctx, x, y, rx, ry, rot, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const word = (ctx, s, x, y, col = SOFT, size = 15, align = 'left', maxW = 200) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    U.text(ctx, s, x, y, { size: w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, color:col, align }); };
  const tag = (ctx, s, x, y, maxW = 150, col = INK, size = 15) => { ctx.save(); ctx.font = FONT(size); const w = Math.min(maxW, ctx.measureText(s).width); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - w / 2 - 8, y - size - 2, w + 16, size + 11, 8); ctx.fill(); word(ctx, s, x, y, col, size, 'center', maxW); };
  const given = (ctx, list, x = 40, y = 150, size = 19, maxW = 640) => { ctx.save(); ctx.font = FONT(size); let tot = list.reduce((a, g) => a + ctx.measureText(g).width + 38, -12); ctx.restore();
    if (tot > maxW) size = Math.max(11, Math.floor(size * maxW / tot));
    list.forEach(g => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = '#cfc6e6'; ctx.lineWidth = 2; ctx.stroke(); };
  const gauge = (ctx, v, max, ticks, key) => { const x = 790, y0 = 476, h = 210; panel(ctx, 720, 206, 210, 302); word(ctx, key, 825, 236, INK, 14, 'center', 196);
    ctx.fillStyle = '#efeaff'; U.rr(ctx, x - 16, y0 - h, 32, h, 10); ctx.fill(); const f = cl(v / max, 0, 1);
    if (f > 0.005) { ctx.fillStyle = VIO; U.rr(ctx, x - 16, y0 - h * f, 32, h * f, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 16, y0 - h * f * fr(now() / 2.2), 32, 4); }
    ticks.forEach(t => { const y = y0 - h * t / max; line(ctx, x + 18, y, x + 26, y, SOFT, 1.5); U.text(ctx, fmt(t), x + 32, y + 5, { size:13, color:SOFT }); }); };
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = FONT(sz); const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };
  const seed = i => fr(Math.sin(i * 127.1 + 311.7) * 43758.5453);

  /* ---- a microscope view: a round field with a soft glow ---- */
  const field = (ctx, cx, cy, R, draw) => { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, R); g.addColorStop(0, '#fbfff4'); g.addColorStop(1, '#dfeccd'); ctx.fillStyle = g; ctx.fill(); ctx.clip(); draw(); ctx.restore(); circ(ctx, cx, cy, R, null, '#3d3d50', 10); circ(ctx, cx, cy, R + 6, null, '#6b6b80', 3); };
  // a slipper-shaped single cell with a nucleus, a mouth groove and hairs that beat in waves
  const protist = (ctx, x, y, a, t, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    for (let k = 0; k < 44; k++) { const q = k / 44 * TAU, px = 92 * Math.cos(q), py = 38 * Math.sin(q), nx = Math.cos(q), ny = Math.sin(q) * 2.4, L = Math.hypot(nx, ny), w = 5 * Math.sin(q * 6 - t * 7);
      line(ctx, px, py, px + (nx / L) * 12 + w * (-ny / L) * 0.4, py + (ny / L) * 12 + w * (nx / L) * 0.4, 'rgba(90,120,70,.65)', 1.5); }
    ell(ctx, 0, 0, 92, 38, 0, 'rgba(170,205,140,.75)', '#5f8a45', 2.5);
    ell(ctx, -10, 2, 22, 14, 0.2, 'rgba(110,90,170,.7)'); ctx.strokeStyle = '#5f8a45'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(20, 30); ctx.quadraticCurveTo(28, 6, 10, -4); ctx.stroke();
    [[-60, -8], [52, -14], [40, 16], [-40, 18]].forEach(([px, py], i) => circ(ctx, px, py, 7 + 2 * Math.sin(t * 1.3 + i), 'rgba(255,255,255,.55)', '#7aa060', 1.2));
    for (let k = 0; k < 12; k++) circ(ctx, -70 + seed(k) * 140, -20 + seed(k + 20) * 40, 2.5, 'rgba(80,110,60,.5)');
    ctx.restore(); };

  /* R1: a pond-water drop under the microscope: the cell swims slowly across the field */
  const r1 = ctx => { const t = now();
    ctx.fillStyle = '#eef3ea'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill();
    field(ctx, 265, 310, 180, () => { for (let k = 0; k < 18; k++) circ(ctx, 100 + seed(k) * 330, 140 + seed(k + 9) * 340 + 6 * Math.sin(t * 0.5 + k), 3 + 3 * seed(k + 3), 'rgba(120,150,90,.35)');
      const x = 265 + 60 * Math.sin(t * 0.35), y = 310 + 30 * Math.sin(t * 0.5); protist(ctx, x, y, 0.25 * Math.sin(t * 0.35 + 1), t, 1.15); }); };

  /* R2: a scale bar with one rod-shaped bacterium (2 µm) and one virus (0.1 µm); the student's count on the bar */
  const PXU = 140;   // pixels per micrometre
  const rod = (ctx, x, y, L, t) => { ctx.fillStyle = '#e7b04a'; ctx.strokeStyle = '#a8741c'; ctx.lineWidth = 3; U.rr(ctx, x, y - 34, L, 68, 34); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(168,116,28,.5)'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const px = x + 30 + i / 40 * (L - 60), py = y + 10 * Math.sin(i * 0.9 + t); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = '#a8741c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + (k - 1) * 14); for (let i = 1; i <= 12; i++) ctx.lineTo(x - i * 5, y + (k - 1) * 14 + 6 * Math.sin(i * 0.9 - t * 4 + k)); ctx.stroke(); } };
  const virus = (ctx, x, y, d, t) => { const r = d / 2; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + t * 0.4; line(ctx, x + r * Math.cos(a), y + r * Math.sin(a), x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a), '#8b3a62', 2); circ(ctx, x + (r + 5) * Math.cos(a), y + (r + 5) * Math.sin(a), 1.8, '#8b3a62'); }
    circ(ctx, x, y, r, '#c25c8d', '#8b3a62', 1.5); };
  const r2 = (ctx, v) => { given(ctx, [T('bacterium') + ' 2 µm', T('virus') + ' 0.1 µm']); const t = now();
    ctx.fillStyle = '#f6f8f2'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    const x0 = 120, y = 320, dy = 4 * Math.sin(t * 0.8); rod(ctx, x0, y + dy, 2 * PXU, t); virus(ctx, 470 + 30 * Math.sin(t * 0.5), 300 + 8 * Math.cos(t * 0.7), 0.1 * PXU, t);
    tag(ctx, T('bacterium'), x0 + PXU, 260, 200, '#a8741c', 15); tag(ctx, T('virus'), 470, 262, 160, '#8b3a62', 15);
    const sy = 430; line(ctx, x0, sy, x0 + 3 * PXU, sy, INK, 2); for (let i = 0; i <= 30; i++) { const x = x0 + i * PXU / 10; line(ctx, x, sy, x, sy - (i % 10 ? 7 : 14), INK, 1.5); } [0, 1, 2, 3].forEach(i => U.text(ctx, i + ' µm', x0 + i * PXU, sy + 22, { size:13, color:SOFT, align:'center' }));
    gauge(ctx, v, 50, [0, 10, 20, 30, 40, 50], T('viruses along one bacterium')); };

  /* R3: a bacterium grows and splits in two (a 4 s loop), above a clock face marked every 20 minutes */
  const rodAt = (ctx, x, y, L, w = 40) => { ctx.fillStyle = '#e7b04a'; ctx.strokeStyle = '#a8741c'; ctx.lineWidth = 3; U.rr(ctx, x - L / 2, y - w / 2, L, w, w / 2); ctx.fill(); ctx.stroke(); circ(ctx, x - L / 6, y, 5, 'rgba(168,116,28,.5)'); circ(ctx, x + L / 6, y + 4, 4, 'rgba(168,116,28,.5)'); };
  const split = (ctx, cx, cy, t) => { const q = fr(t / 4);
    if (q < 0.55) { rodAt(ctx, cx, cy, 90 + 70 * (q / 0.55)); return; }
    const p = Math.min(1, (q - 0.55) / 0.3), gap = 6 + 40 * p, a = q > 0.9 ? 1 - (q - 0.9) / 0.1 : 1;
    ctx.save(); ctx.globalAlpha = a; rodAt(ctx, cx - 40 - gap / 2, cy, 80); rodAt(ctx, cx + 40 + gap / 2, cy, 80); ctx.restore();
    if (q > 0.9) { ctx.save(); ctx.globalAlpha = (q - 0.9) / 0.1; rodAt(ctx, cx, cy, 90); ctx.restore(); } };
  const clock = (ctx, cx, cy, R, t) => { circ(ctx, cx, cy, R, '#fff', '#8a8fa8', 3);
    for (let m = 0; m < 60; m += 5) { const a = m / 60 * TAU - Math.PI / 2; line(ctx, cx + (R - 8) * Math.cos(a), cy + (R - 8) * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a), m % 20 ? SOFT : ORG, m % 20 ? 1.5 : 4); }
    const a = fr(t / 12) * TAU - Math.PI / 2; line(ctx, cx, cy, cx + (R - 14) * Math.cos(a), cy + (R - 14) * Math.sin(a), INK, 3); circ(ctx, cx, cy, 4, INK); };
  const r3 = (ctx, v) => { given(ctx, [T('splits every 20 min'), T('start: 1'), '2 h']); const t = now();
    ctx.fillStyle = '#f6f8f2'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill();
    field(ctx, 220, 352, 136, () => split(ctx, 220, 352, t)); clock(ctx, 530, 352, 90, t);
    gauge(ctx, v, 128, [0, 32, 64, 96, 128], T('bacteria after 2 hours')); };

  /* R4: a bean plant's roots with small round nodules; soil air and water dots drift slowly between the grains */
  const r4 = ctx => { const t = now();
    ctx.fillStyle = '#d9ecf8'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); ctx.save(); U.rr(ctx, 30, 112, 470, 396, 18); ctx.clip();
    ctx.fillStyle = '#8a6542'; ctx.fillRect(30, 230, 470, 280);
    for (let k = 0; k < 60; k++) ell(ctx, 40 + seed(k) * 450, 240 + seed(k + 60) * 260, 7 + 5 * seed(k + 7), 5, seed(k + 3) * 3, '#77563a');
    for (let k = 0; k < 26; k++) { const x = 40 + seed(k + 200) * 450 + 10 * Math.sin(t * 0.4 + k), y = 245 + seed(k + 230) * 250 + 6 * Math.cos(t * 0.3 + k); circ(ctx, x, y, 3, 'rgba(230,240,255,.75)'); }
    ctx.strokeStyle = '#e8dcc0'; ctx.lineCap = 'round'; const roots = [[265, 230, 180, 470], [265, 230, 330, 480], [265, 230, 260, 500], [265, 230, 120, 400], [265, 230, 420, 410]];
    roots.forEach(([x0, y0, x1, y1], i) => { ctx.lineWidth = 7 - i * 0.6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + (i % 2 ? 30 : -30), (y0 + y1) / 2, x1, y1); ctx.stroke();
      for (let k = 1; k <= 3; k++) { const f = k / 4, mx = (x0 + x1) / 2 + (i % 2 ? 30 : -30), x = (1 - f) * (1 - f) * x0 + 2 * (1 - f) * f * mx + f * f * x1, y = (1 - f) * (1 - f) * y0 + 2 * (1 - f) * f * (y0 + y1) / 2 + f * f * y1;
        circ(ctx, x + 8, y, 8 + 1.2 * Math.sin(t * 0.8 + i + k), '#e9a3a0', '#b9706c', 2); } });
    line(ctx, 265, 232, 265, 150, '#3f7a3c', 6); [[-1, 190], [1, 170], [-1, 150]].forEach(([s, y], k) => { ctx.save(); ctx.translate(265, y); ctx.rotate(s * 0.5 + 0.05 * Math.sin(t * 0.7 + k)); ell(ctx, s * 30, 0, 32, 12, 0, '#4f9a4a'); ctx.restore(); });
    ctx.restore();
    const zx = 420, zy = 180, R = 52; ctx.save(); ctx.beginPath(); ctx.arc(zx, zy, R, 0, TAU); ctx.fillStyle = '#f6d6d4'; ctx.fill(); ctx.clip();
    for (let k = 0; k < 22; k++) { const x = zx - 40 + seed(k + 300) * 80 + 3 * Math.sin(t + k), y = zy - 40 + seed(k + 330) * 80 + 3 * Math.cos(t * 0.8 + k); U.rr(ctx, x - 6, y - 3, 12, 6, 3); ctx.fillStyle = '#c0605c'; ctx.fill(); }
    ctx.restore(); circ(ctx, zx, zy, R, null, '#6b5fa0', 4); line(ctx, zx - R * 0.7, zy + R * 0.7, 345, 292, '#6b5fa0', 2); };

  /* ---- a dish seen from above ---- */
  const dish = (ctx, cx, cy, R, fill = '#f3e6b8') => { circ(ctx, cx, cy, R + 8, 'rgba(220,230,240,.6)', '#9fb3c8', 3); circ(ctx, cx, cy, R, fill, '#c8b77a', 2); };
  const colony = (ctx, x, y, r, col = '#f7f2e2', edge = '#cbbf9a') => { circ(ctx, x, y, r, col, edge, 1.5); circ(ctx, x - r * 0.3, y - r * 0.3, r * 0.35, 'rgba(255,255,255,.6)'); };
  /* R5: bacteria cover a dish; a blue-green mould grows at one side with a clear ring around it where no bacteria grow */
  const r5 = ctx => { const t = now(), cx = 265, cy = 310, R = 170, mx = 330, my = 260;
    ctx.fillStyle = '#eef1f6'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); dish(ctx, cx, cy, R);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    for (let k = 0; k < 150; k++) { const a = seed(k) * TAU, r = Math.sqrt(seed(k + 400)) * (R - 8), x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); if (Math.hypot(x - mx, y - my) < 78) continue; colony(ctx, x, y, 4 + 3 * seed(k + 800) + 0.6 * Math.sin(t * 0.6 + k)); }
    ctx.restore();
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + 0.15 * Math.sin(t * 0.5 + k), r = 26 + 6 * Math.sin(t * 0.7 + k * 2); circ(ctx, mx + r * Math.cos(a), my + r * Math.sin(a), 14, 'rgba(70,140,120,.75)'); }
    circ(ctx, mx, my, 26, '#3f8f7a', '#2d6b5a', 2); for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; line(ctx, mx + 30 * Math.cos(a), my + 30 * Math.sin(a), mx + (40 + 3 * Math.sin(t + k)) * Math.cos(a), my + (40 + 3 * Math.sin(t + k)) * Math.sin(a), 'rgba(45,107,90,.6)', 2); } };

  /* R6: a compost bin in a garden: layers of kitchen waste turning dark, small microbes wiggling, warm air rising */
  const r6 = (ctx, v) => { given(ctx, ['60 kg ' + T('kitchen waste'), T('about one quarter left')]); const t = now();
    ctx.fillStyle = '#e6f0dc'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); ctx.fillStyle = '#7a5a3c'; ctx.fillRect(30, 470, 670, 38);
    const bx = 160, by = 250, bw = 280, bh = 220; ctx.fillStyle = '#5d7a4a'; U.rr(ctx, bx - 10, by - 14, bw + 20, 20, 6); ctx.fill();
    const layers = ['#9bbf5a', '#c9a35a', '#8c6a3e', '#6d4f30', '#4f3923']; layers.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(bx, by + 8 + i * (bh - 8) / 5, bw, (bh - 8) / 5 + 1); });
    for (let k = 0; k < 18; k++) { const x = bx + 15 + seed(k) * (bw - 30), y = by + 30 + seed(k + 40) * (bh - 50), a = t * 2 + k; ctx.strokeStyle = 'rgba(255,240,200,.85)'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 6; i++) { const px = x + i * 2.5, py = y + 2.5 * Math.sin(a + i); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
    ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 4; ctx.strokeRect(bx, by, bw, bh); for (let k = 1; k < 7; k++) line(ctx, bx + k * bw / 7, by, bx + k * bw / 7, by + bh, 'rgba(74,58,42,.45)', 2);
    for (let k = 0; k < 4; k++) { const q = fr(t / 5 + k / 4); ctx.strokeStyle = 'rgba(255,255,255,' + (0.6 * Math.sin(Math.PI * q)).toFixed(2) + ')'; ctx.lineWidth = 4; ctx.beginPath(); const x = bx + 50 + k * 60; for (let i = 0; i <= 10; i++) { const py = by - 10 - q * 40 - i * 4, px = x + 6 * Math.sin(i * 0.8 + t); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
    gauge(ctx, v, 40, [0, 10, 20, 30, 40], T('compost (kg)')); };

  /* R7: a fish under a thick layer of salt crystals; salt grains drift down and settle */
  const r7 = ctx => { const t = now();
    ctx.fillStyle = '#eef3f8'; U.rr(ctx, 30, 112, 470, 396, 18); ctx.fill(); ctx.fillStyle = '#c9a36b'; U.rr(ctx, 60, 360, 410, 120, 16); ctx.fill(); ctx.fillStyle = '#b48e58'; U.rr(ctx, 60, 360, 410, 18, 8); ctx.fill();
    ctx.save(); ctx.translate(265, 400); ell(ctx, 0, 0, 140, 34, 0, '#9fb0bf', '#6f8394', 3); ctx.fillStyle = '#8a9cad'; ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-180, -30); ctx.lineTo(-180, 30); ctx.closePath(); ctx.fill(); circ(ctx, 110, -6, 6, '#fff', '#555', 1.5); ctx.restore();
    for (let k = 0; k < 70; k++) { const x = 90 + seed(k) * 350, y = 372 + seed(k + 70) * 50; ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fillRect(x, y, 5, 5); ctx.strokeStyle = 'rgba(160,170,190,.8)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, 5, 5); }
    for (let k = 0; k < 16; k++) { const q = fr(t / 4 + seed(k + 5)), x = 100 + seed(k + 11) * 330 + 6 * Math.sin(t + k), y = 140 + q * 230; ctx.save(); ctx.globalAlpha = Math.min(1, (1 - q) * 4); ctx.fillStyle = '#fff'; ctx.translate(x, y); ctx.rotate(q * 3 + k); ctx.fillRect(-3, -3, 6, 6); ctx.strokeStyle = '#a0aabe'; ctx.strokeRect(-3, -3, 6, 6); ctx.restore(); } };

  /* R8: a dish where colonies appear one by one up to the 45 counted, then the loop starts again */
  const COL = (() => { const out = []; let k = 0; while (out.length < 45 && k < 999) { const a = seed(k + 900) * TAU, r = Math.sqrt(seed(k + 1900)) * 140, x = 300 + r * Math.cos(a), y = 352 + r * Math.sin(a); if (out.every(([px, py]) => Math.hypot(px - x, py - y) > 22)) out.push([x, y, 6 + 4 * seed(k + 50)]); k++; } return out; })();
  const r8 = (ctx, v) => { given(ctx, ['0.1 mL ' + T('of milk'), '45 ' + T('colonies')]); const t = now(), u = fr(t / 12 + 0.95) * 12, n = u < 8 ? Math.round(COL.length * u / 8) : COL.length;
    ctx.fillStyle = '#eef1f6'; U.rr(ctx, 30, 196, 670, 312, 18); ctx.fill(); dish(ctx, 300, 352, 150, '#f6efd2');
    for (let i = 0; i < n; i++) { const [x, y, r] = COL[i]; colony(ctx, x, y, r); }
    ctx.save(); ctx.translate(560, 300); ctx.rotate(0.5); ctx.fillStyle = 'rgba(200,220,240,.9)'; U.rr(ctx, -8, -90, 16, 140, 6); ctx.fill(); ctx.strokeStyle = '#7f9bb6'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#fffdf5'; U.rr(ctx, -6, 0, 12, 48, 4); ctx.fill(); ctx.restore();
    gauge(ctx, v, 1000, [0, 250, 500, 750, 1000], T('bacteria per mL')); };

  /* ================= H218 · Microbes: Friend & Foe ================= */
  G('ms-life')('H218', 'b8microbe', '🦠', 'Microbes: Friend & Foe', 'Microorganisms: groups, sizes, growth, useful and harmful microbes',
    '<b>Microbes</b> (microorganisms) are living things too small to see without a microscope. Sizes are measured in <b>micrometres</b>: 1 µm is a thousandth of a millimetre. Bacteria grow by <b>splitting in two</b>, so their numbers double again and again. Some microbes are foes that spoil food or cause diseases, but many are friends. There are five main groups: <b>bacteria</b> (single cells with no nucleus), <b>fungi</b> (yeasts and moulds), <b>protozoa</b> (single cells with a nucleus that often swim or crawl), <b>algae</b> (they make food from light) and <b>viruses</b>, which are far smaller and can reproduce only inside living cells. Yeast makes bread rise, some bacteria turn milk into curd, others <b>fix nitrogen</b> from the air into the soil, <b>decomposers</b> turn dead matter into compost, and some moulds make <b>antibiotics</b> that kill bacteria. We preserve food by taking away what microbes need: salt and sugar draw out water, cold slows them, heat kills them, and vinegar makes food too acidic.',
    'number of doublings = time ÷ doubling time      count = start × 2 × 2 × … (once per doubling)      how many fit = big length ÷ small length      per mL = colonies ÷ mL spread',
    'Use the same unit for both sizes before dividing. For doubling, first count how many doubling times fit in the total time. For a colony count, divide by the volume spread on the dish.',
    'Leave a slice of bread in a closed plastic bag in a warm place for a week (do not open or smell it). Look through the bag each day and sketch the patches of mould that grow.',
    [ chp('Pond-water drop', 'A drop of pond water under a microscope shows a <b>single cell</b> with a <b>nucleus</b>, swimming by beating rows of tiny hairs. Which group of microbes is it in?', ['Bacteria, single cells with no nucleus', 'Protozoa, single cells with a nucleus', 'Viruses, which live only inside cells', 'Fungi, like the mould on old bread'], 2,
        'It is a protozoan, like Paramecium: one cell with a nucleus that swims with hair-like cilia. Bacteria have no nucleus, viruses are not cells at all, and moulds grow as threads.', r1),
      pic('Size it up', 'A rod-shaped bacterium is <b>2 µm</b> long. A small virus is <b>0.1 µm</b> across. How many of these viruses would fit in a row along one bacterium?', 20, [0, 50, 1, 'viruses along one bacterium'],
        'Number = 2 µm ÷ 0.1 µm = 20. Viruses are so small that an ordinary light microscope cannot show them; scientists use electron microscopes.', r2),
      pic('Doubling time', 'In warm milk, a bacterium splits in two every <b>20 minutes</b>. Starting with <b>1</b> bacterium, how many are there after <b>2 hours</b>?', 64, [0, 128, 1, 'bacteria after 2 hours'],
        '2 hours = 120 minutes = 120 ÷ 20 = 6 doublings: 1 → 2 → 4 → 8 → 16 → 32 → 64. That is why milk left out on a warm day goes sour so fast.', r3),
      chp('Root lumps', 'Pea and bean plants have small round <b>lumps (nodules)</b> on their roots, full of bacteria. How do these bacteria help?', ['They eat the old roots so new ones grow', 'They turn nitrogen from air into plant food', 'They make oxygen for the roots at night', 'They kill every other microbe in the soil'], 2,
        'These bacteria fix nitrogen: they take nitrogen gas from the air in the soil and turn it into compounds the plant uses to make proteins. Farmers grow beans and peas to make the soil richer.', r4),
      chp('The clear ring', 'A scientist sees a blue-green <b>mould</b> on a dish of bacteria. Around the mould there is a <b>clear ring</b> where no bacteria grow. What is the mould making?', ['A vaccine that trains the bacteria', 'An antibiotic that kills the bacteria', 'Extra food that the bacteria need', 'Alcohol and gas from the sugar'], 2,
        'The mould Penicillium makes penicillin, an antibiotic, which spreads into the jelly and kills bacteria nearby. This 1928 discovery by Alexander Fleming led to medicines that cure bacterial infections. Antibiotics do not work against viruses.', r5),
      pic('Compost makers', 'A school puts <b>60 kg</b> of kitchen and garden waste in a compost bin. Decomposer microbes break it down until about <b>one quarter</b> of the mass is left as compost. How many kilograms of compost is that?', 15, [0, 40, 1, 'compost (kg)'],
        'Compost = 60 kg ÷ 4 = 15 kg. The microbes used the rest as food: they respired it into carbon dioxide and water, which is why the bin gets warm.', r6),
      chp('Salted fish', 'Fish packed in a thick layer of <b>salt</b> keeps for months without going bad. Why?', ['The salt makes the fish too cold for microbes', 'The salt draws out water that microbes need', 'The salt adds an antibiotic to the fish', 'The salt seals out all the air from the fish'], 2,
        'Microbes need water to grow. Salt pulls water out of the fish and out of any microbe cells, so they cannot grow. Sugar in jam works the same way.', r7),
      pic('Count the colonies', 'To test milk, a lab spreads <b>0.1 mL</b> of it on a dish. Each bacterium grows into a dot called a colony. After a day there are <b>45 colonies</b>. How many bacteria were in each mL of milk?', 450, [0, 1000, 10, 'bacteria per mL'],
        'Bacteria per mL = 45 ÷ 0.1 = 450. Food labs use counts like this to check that milk was heated and stored properly.', r8) ]);
})();
