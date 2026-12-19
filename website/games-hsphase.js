/* ================= MIDDLE SCHOOL · Matter · Changes of state (syllabus topic H87) =================
   The phase triangle: solid, liquid and gas at the corners and the six changes between them
   (melting, freezing, evaporation/boiling, condensation, sublimation, deposition).
   Eight rounds: dew on grass, dry-ice fog, frost on a window (an arrow of the triangle), which change needs heating,
   warming ice to its melting point, time to reach boiling, what stays constant while ice melts, and particles in each state.
   Animated: particles vibrating, sliding and flying, ice cubes bobbing and dripping, fog rolling off dry ice, heat flowing in.
   Placed in Middle School · Matter (Chemistry room), grades 6–8. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Middle School Science · Grades 6–8 · Changes of State';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, GLASS = '#7d8aa6', WATER = 'rgba(96,160,226,.45)', ICE = '#dff1ff', ICE_EDGE = '#8fbfe6', DARK = '#5d6475';
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // fixed pseudo-random numbers
  const tri = x => { const f = x - Math.floor(x); return f < 0.5 ? 2 * f : 2 - 2 * f; };                // 0 → 1 → 0, for bouncing
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(13, L * 0.5);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); };
  // a word that must fit a width: the font shrinks for long translations
  const fit = (ctx, s, x, y, maxW, col = INK, size = 16, align = 'center') => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };

  /* ---- particles of one substance in each state, inside a box (x, y, w, h) ----
     solid: a tight pattern, each particle vibrating about its place; liquid: touching, rows sliding past each other;
     gas: far apart, flying straight and bouncing off the walls. Motion is a smooth loop of the clock. */
  const PC = ['#5b7fd6', '#4f74cc', '#6a8de0'];
  const particles = (ctx, x, y, w, h, st, R = 8, k0 = 0) => { const t = now(); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const d = 2 * R + 1;
    if (st === 's') { const nx = Math.max(2, Math.floor((w - 8) / d)), ny = Math.max(2, Math.floor((h - 8) / d)), ox = x + (w - nx * d) / 2 + R, oy = y + h - ny * d - 4 + R;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = k0 + j * nx + i; dot(ctx, ox + i * d + 1.6 * Math.sin(t * 8 + n * 1.7), oy + j * d + 1.6 * Math.cos(t * 7 + n * 2.3), PC[n % 3], R); } }
    else if (st === 'l') { const nx = Math.max(2, Math.floor((w - 8) / d)), ny = Math.max(2, Math.floor((h * 0.62) / d)), ox = x + (w - nx * d) / 2 + R, oy = y + h - 4 - R;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx - (j % 2); i++) { const n = k0 + j * nx + i, s = (j % 2 ? 1 : -1) * 0.55 * d * Math.sin(t * 0.9 + j * 1.3);
        dot(ctx, ox + i * d + (j % 2) * d / 2 + s + 1.5 * Math.sin(t * 3 + n), oy - j * (d - 2) + 1.5 * Math.cos(t * 2.6 + n * 1.9), PC[n % 3], R); } }
    else { const n = Math.max(4, Math.round(w * h / 2600));
      for (let i = 0; i < n; i++) { const a = seed(k0 + i * 3), b = seed(k0 + i * 3 + 1), c = seed(k0 + i * 3 + 2);
        const px = x + R + (w - 2 * R) * tri(a + t * (0.16 + 0.22 * c) * 120 / w), py = y + R + (h - 2 * R) * tri(b + t * (0.12 + 0.2 * (1 - c)) * 120 / h); dot(ctx, px, py, PC[i % 3], R); } }
    ctx.restore(); };
  const pbox = (ctx, x, y, w, h, st, R, k0) => { ctx.fillStyle = '#f7f8fd'; U.rr(ctx, x, y, w, h, 12); ctx.fill(); particles(ctx, x + 3, y + 3, w - 6, h - 6, st, R, k0); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 3; U.rr(ctx, x, y, w, h, 12); ctx.stroke(); };
  // a round magnifier showing the particles
  const zoom = (ctx, x, y, R, draw, from) => { if (from) { line(ctx, from[0], from[1], x - R * 0.72, y + R * 0.7, '#9aa0b5', 2); circ(ctx, from[0], from[1], 14, null, '#9aa0b5', 2); }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fillStyle = '#f7f8fd'; ctx.fill(); ctx.clip(); draw(); ctx.restore(); circ(ctx, x, y, R, null, '#6b5fa0', 5); };

  /* ---- a beaker on a hot plate (x = left edge, y = bottom of the beaker) ---- */
  const hotplate = (ctx, x, y, w) => { const t = now(), g = 0.75 + 0.25 * Math.sin(t * 2.1);
    ctx.fillStyle = '#4a4f60'; U.rr(ctx, x - 20, y, w + 40, 40, 8); ctx.fill(); ctx.fillStyle = '#2f3343'; ctx.fillRect(x - 10, y, w + 20, 8);
    ctx.strokeStyle = 'rgba(255,' + Math.round(90 + 40 * g) + ',40,' + (0.6 + 0.35 * g).toFixed(2) + ')'; ctx.lineWidth = 4; ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const px = x + 6 + k * (w - 12) / 12, py = y + 3 + (k % 2 ? 3 : 0); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
    circ(ctx, x + w + 4, y + 26, 7, '#c9cfdc', '#2f3343', 2); line(ctx, x + w + 4, y + 26, x + w + 9, y + 21, '#2f3343', 2); };
  // heat flowing up from the plate into the beaker: wavy lines with moving dashes
  const heatIn = (ctx, x, y, w) => { const t = now(); ctx.strokeStyle = 'rgba(240,120,40,.75)'; ctx.lineWidth = 3; ctx.setLineDash([9, 8]); ctx.lineDashOffset = t * 22;
    [0.25, 0.5, 0.75].forEach(f => { const px = x + f * w; ctx.beginPath(); for (let k = 0; k <= 10; k++) { const py = y - 4 - k * 5; const qx = px + 5 * Math.sin(k * 0.9); k ? ctx.lineTo(qx, py) : ctx.moveTo(qx, py); } ctx.stroke(); });
    ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const thermo = (ctx, x, y0, y1, level) => { ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x - 6, y0, 12, y1 - y0, 6); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, x, y1, 10, RED, DARK, 2); ctx.fillStyle = RED; const top = y1 - 8 - level * (y1 - y0 - 18); ctx.fillRect(x - 2.5, top, 5, y1 - top);
    for (let k = 1; k < 6; k++) line(ctx, x + 6, y0 + k * (y1 - y0 - 14) / 6, x + 11, y0 + k * (y1 - y0 - 14) / 6, DARK, 1.5); };
  // o.water: 0…1 fill, o.ice: number of cubes, o.temp: thermometer column 0…1
  const beaker = (ctx, x, y, w, h, o = {}) => { const t = now(), wy = y - (o.water || 0) * h;
    hotplate(ctx, x, y, w);
    if (o.water) { ctx.fillStyle = WATER; ctx.beginPath(); ctx.moveTo(x + 4, y - 3); ctx.lineTo(x + 4, wy); for (let k = 0; k <= 12; k++) ctx.lineTo(x + 4 + k * (w - 8) / 12, wy + 2 * Math.sin(k * 0.9 + t * 1.6)); ctx.lineTo(x + w - 4, y - 3); ctx.closePath(); ctx.fill(); }
    for (let i = 0; i < (o.ice || 0); i++) { const s = 34 - (i % 2) * 6, cx = x + 22 + i * (w - 50) / Math.max(1, (o.ice - 1)), bob = 2.5 * Math.sin(t * 1.2 + i * 2),
        cy = o.water ? wy - s * 0.35 + bob : y - 8 - s / 2 - (i % 2) * (s - 4), rot = o.water ? 0.12 * Math.sin(t * 0.8 + i) : (i % 2 ? 0.2 : -0.1);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = ICE; U.rr(ctx, -s / 2, -s / 2, s, s, 6); ctx.fill(); ctx.strokeStyle = ICE_EDGE; ctx.lineWidth = 2; ctx.stroke();
      line(ctx, -s / 2 + 6, -s / 2 + 7, s / 2 - 10, -s / 2 + 7, '#ffffff', 3); ctx.restore();
      // meltwater drips from the cubes that sit in water
      if (o.water) { const p = (t * 0.5 + i * 0.37) % 1; dot(ctx, cx + s * 0.3, cy + s * 0.5 + p * 14, 'rgba(96,160,226,' + (0.8 * (1 - p)).toFixed(2) + ')', 3); } }
    if (o.temp != null) thermo(ctx, x + w - 26, y - h - 30, y - 22, o.temp);
    ctx.strokeStyle = GLASS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 6, y - h - 6); ctx.lineTo(x, y - h); ctx.lineTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y - h); ctx.stroke();
    line(ctx, x + 8, y - h + 14, x + 8, y - 16, 'rgba(255,255,255,.7)', 3); };

  /* ---- a clock face that shades the minutes set on the slider (a full turn = M minutes) ---- */
  const clock = (ctx, x, y, R, v, M, labels) => { circ(ctx, x, y, R, '#fff', DARK, 3); const a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(M, v)) / M * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < M; k++) { const a = a0 + k / M * TAU, big = labels.includes(k); line(ctx, x + (R - (big ? 14 : 7)) * Math.cos(a), y + (R - (big ? 14 : 7)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, big ? 2.5 : 1.2); }
    labels.forEach(k => { const a = a0 + k / M * TAU; txt(ctx, String(k), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 18) * Math.cos(a1), y + (R - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 'min', x, y + R + 24, SOFT, 15, 'center'); };
  const data = (ctx, list, x, y, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 30, col, 20));

  /* ---- four-option rounds with a picture on the left and the options on the right ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 20); fit(ctx, T(o), 572, y + 45, 345, on ? '#fff' : INK, 19, 'left'); }); };
    return r; };

  /* ---- scenery pieces ---- */
  const BLADES = Array.from({ length: 34 }, (_, i) => [seed(i + 40), 0.6 + 0.4 * seed(i + 90), seed(i + 140)]);
  const grass = (ctx, x, y, w, hgt, drops) => { const t = now();
    BLADES.forEach(([a, s, c], i) => { const bx = x + a * w, h = hgt * s, sw = 4 * Math.sin(t * 0.9 + i * 0.7), tx = bx + sw + (c - 0.5) * 16, ty = y - h;
      ctx.strokeStyle = i % 3 ? '#4f9d4a' : '#3f8a3c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx, y); ctx.quadraticCurveTo(bx + (c - 0.5) * 6, y - h * 0.6, tx, ty); ctx.stroke();
      if (drops && i % 2 === 0) { const dx = bx + (tx - bx) * 0.82, dy = y - h * 0.8; circ(ctx, dx, dy, 4.5, 'rgba(170,215,255,.95)', '#6aa8dd', 1.2);
        dot(ctx, dx - 1.5 + 0.8 * Math.sin(t * 0.7 + i), dy - 1.5, 'rgba(255,255,255,' + (0.6 + 0.35 * Math.sin(t * 1.1 + i)).toFixed(2) + ')', 1.6); } }); };
  // frost branches laid out in a 170 × 170 pane (scaled to the real pane when drawn)
  const FROSTPX = (() => { const out = []; const grow = (x, y, a, L, d) => { if (d > 2 || L < 5) return; const x1 = x + L * Math.cos(a), y1 = y + L * Math.sin(a); out.push([x, y, x1, y1, d]);
      for (let k = 1; k <= 3; k++) { const f = k / 4, px = x + f * (x1 - x), py = y + f * (y1 - y); grow(px, py, a + 1.0, L * 0.36, d + 1); grow(px, py, a - 1.0, L * 0.36, d + 1); } };
    [[0, 0, 0.7, 72], [170, 0, Math.PI - 0.7, 66], [0, 170, -0.6, 78], [170, 170, Math.PI + 0.6, 70], [85, 170, -Math.PI / 2 + 0.25, 48]].forEach(([x, y, a, L]) => grow(x, y, a, L, 0)); return out; })();

  const windowPane = (ctx, x, y, w, h) => { const t = now();
    ctx.fillStyle = '#1f2d55'; ctx.fillRect(x, y, w, h);
    for (let i = 0; i < 9; i++) dot(ctx, x + 10 + seed(i + 7) * (w - 20), y + 8 + seed(i + 17) * h * 0.5, 'rgba(255,255,255,' + (0.45 + 0.3 * Math.sin(t * 0.8 + i * 1.9)).toFixed(2) + ')', 1.8);
    // draw the branches: each starts at a pane corner (fx, fy in 0…1) and grows in pixels from there
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    FROSTPX.forEach(([x0, y0, x1, y1, d], i) => { ctx.strokeStyle = 'rgba(235,246,255,' + (0.75 - d * 0.1 + 0.12 * Math.sin(t * 0.6 + i * 0.4)).toFixed(2) + ')'; ctx.lineWidth = 3 - d * 0.6;
      ctx.beginPath(); ctx.moveTo(x + x0 * (w / 170), y + y0 * (h / 170)); ctx.lineTo(x + x1 * (w / 170), y + y1 * (h / 170)); ctx.stroke(); });
    ctx.restore();
    ctx.strokeStyle = '#e9e3d6'; ctx.lineWidth = 10; ctx.strokeRect(x, y, w, h); line(ctx, x + w / 2, y, x + w / 2, y + h, '#e9e3d6', 6); };
  /* ---- round pictures (choice rounds use x 20…505; slider rounds keep clear of the badge at x 700–920, y 90–186) ---- */
  // R1: early morning, dew on the grass; mist drifts slowly over the field
  const r1 = ctx => { const t = now(), x = 24, y = 112, w = 480, h = 390;
    ctx.save(); U.rr(ctx, x, y, w, h, 18); ctx.clip(); const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#cfe3fb'); g.addColorStop(0.55, '#fbe6cf'); g.addColorStop(1, '#e6f2dc'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    const sx = 400, sy = 300 - 6 * Math.sin(t * 0.15); for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + t * 0.12; line(ctx, sx + 44 * Math.cos(a), sy + 44 * Math.sin(a), sx + 62 * Math.cos(a), sy + 62 * Math.sin(a), 'rgba(250,190,80,.6)', 3); }
    circ(ctx, sx, sy, 34, '#ffd36a', '#f2b544', 2);
    ctx.fillStyle = '#8cc47a'; ctx.beginPath(); ctx.moveTo(x, 330); ctx.quadraticCurveTo(200, 300, x + w, 336); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 5; k++) { const mx = x + ((k * 120 + t * 9) % (w + 160)) - 80; ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(mx, 350 + (k % 2) * 18, 90, 14, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#6fae5f'; ctx.fillRect(x, 440, w, 62);
    grass(ctx, x + 10, 470, w - 20, 120, true);
    ctx.restore();
    // a close-up of one blade with its drops
    zoom(ctx, 130, 215, 70, () => { ctx.fillStyle = '#e8f3e0'; ctx.fillRect(60, 145, 140, 140); ctx.strokeStyle = '#4f9d4a'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(90, 290); ctx.quadraticCurveTo(120, 210, 190, 150); ctx.stroke();
      [[112, 224, 10], [134, 196, 8], [158, 174, 7], [100, 252, 7]].forEach(([dx, dy, r], i) => { circ(ctx, dx, dy, r, 'rgba(170,215,255,.95)', '#6aa8dd', 1.5); dot(ctx, dx - r * 0.35, dy - r * 0.35 + 0.6 * Math.sin(t + i), '#fff', r * 0.28); }); }, [150, 405]);
    ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 18); ctx.stroke(); };

  // R2: dry ice on a tray; cold white fog rolls over the rim and sinks to the table
  const FOG = Array.from({ length: 16 }, (_, i) => [seed(i + 300), seed(i + 330), seed(i + 360)]);
  const r2 = ctx => { const t = now(); panel(ctx, 24, 112, 480, 390, '#eef1f8');
    ctx.fillStyle = '#c8a77a'; ctx.fillRect(26, 400, 476, 100); line(ctx, 26, 400, 502, 400, '#a88a60', 3);
    // tray
    ctx.fillStyle = '#d7dbe5'; ctx.beginPath(); ctx.moveTo(110, 372); ctx.lineTo(410, 372); ctx.lineTo(390, 402); ctx.lineTo(130, 402); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#8b92a5'; ctx.lineWidth = 3; ctx.stroke();
    // the block of dry ice: rough white faces
    ctx.fillStyle = '#f4f7fb'; ctx.beginPath(); ctx.moveTo(185, 372); ctx.lineTo(185, 298); ctx.lineTo(222, 276); ctx.lineTo(330, 276); ctx.lineTo(330, 350); ctx.lineTo(300, 372); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#a9b4c6'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#e1e7f0'; ctx.beginPath(); ctx.moveTo(300, 372); ctx.lineTo(300, 298); ctx.lineTo(330, 276); ctx.lineTo(330, 350); ctx.closePath(); ctx.fill(); ctx.stroke();
    line(ctx, 185, 298, 300, 298, '#a9b4c6', 2.5); line(ctx, 300, 298, 300, 372, '#a9b4c6', 2.5);
    for (let i = 0; i < 14; i++) dot(ctx, 195 + seed(i + 500) * 100, 306 + seed(i + 520) * 60, '#d3dbe7', 2 + seed(i + 540) * 2);
    ctx.save(); U.rr(ctx, 24, 112, 480, 390, 16); ctx.clip();
    // fog: puffs leave the block, spread across the tray, spill over the rim and sink (cold gas is dense)
    FOG.forEach(([a, b, c], i) => { const p = (t * (0.08 + 0.05 * c) + a) % 1, side = i % 2 ? 1 : -1;
      const x0 = 258 + side * 60, x1 = 258 + side * (150 + 90 * b), xx = x0 + (x1 - x0) * Math.min(1, p * 1.6), yy = p < 0.55 ? 352 - 20 * Math.sin(p / 0.55 * Math.PI) * (0.4 + b) : 372 + (p - 0.55) / 0.45 * 50;
      const al = 0.55 * Math.sin(Math.PI * p), r = 18 + 26 * p; ctx.fillStyle = 'rgba(255,255,255,' + al.toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(xx, yy, r * 1.3, r * 0.6, 0, 0, TAU); ctx.fill(); });
    // a wisp above the block
    for (let k = 0; k < 4; k++) { const p = (t * 0.12 + k / 4) % 1; ctx.fillStyle = 'rgba(255,255,255,' + (0.45 * Math.sin(Math.PI * p)).toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(250 + 20 * Math.sin(k * 2 + t * 0.4), 270 - p * 40, 30, 10, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; U.rr(ctx, 24, 112, 480, 390, 16); ctx.stroke();
    // a glove-symbol warning: adults only (no words)
    ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.moveTo(70, 150); ctx.lineTo(108, 216); ctx.lineTo(32, 216); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#d9a400'; ctx.lineWidth = 3; ctx.stroke(); txt(ctx, '!', 70, 208, '#b07d00', 34, 'center');
    zoom(ctx, 410, 200, 64, () => particles(ctx, 346, 136, 128, 128, 'g', 7, 11)); txt(ctx, 'CO₂', 410, 292, SOFT, 16, 'center'); };

  // R3: frost on a window, and the phase triangle with all six arrows (all drawn the same way)
  const TRI = { s:[250, 432], l:[466, 432], g:[358, 206] };
  const r3 = ctx => { const t = now(); windowPane(ctx, 34, 124, 150, 150);
    const C = TRI, pairs = [['s', 'l'], ['l', 'g'], ['s', 'g']];
    pairs.forEach(([a, b], k) => { const [ax, ay] = C[a], [bx, by] = C[b], L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L, nx = -uy, ny = ux;
      [1, -1].forEach(sgn => { const o = 9 * sgn, sx = ax + ux * 46 + nx * o, sy = ay + uy * 46 + ny * o, ex = bx - ux * 46 + nx * o, ey = by - uy * 46 + ny * o;
        const [p0x, p0y, p1x, p1y] = sgn > 0 ? [sx, sy, ex, ey] : [ex, ey, sx, sy]; arrow(ctx, p0x, p0y, p1x, p1y, '#8f7fc4', 3);
        for (let j = 0; j < 2; j++) { const f = (t * 0.25 + j / 2 + k * 0.17) % 1; dot(ctx, p0x + (p1x - p0x) * f * 0.9, p0y + (p1y - p0y) * f * 0.9, ORG, 4); } }); });
    [['s', 'solid', 's'], ['l', 'liquid', 'l'], ['g', 'gas', 'g']].forEach(([key, word, st], i) => { const [x, y] = C[key]; zoom(ctx, x, y, 38, () => particles(ctx, x - 36, y - 36, 72, 72, st, 5, i * 20));
      fit(ctx, T(word), x, key === 'g' ? y - 50 : y + 62, 120, VIO, 18); }); };

  // R4: four small scenes: a puddle, a pond icing over, dew on grass, frost on a window
  const r4 = ctx => { const t = now(), P = [[28, 116], [270, 116], [28, 312], [270, 312]], W = 232, Hh = 186;
    P.forEach(([x, y], i) => { ctx.save(); U.rr(ctx, x, y, W, Hh, 14); ctx.clip(); ctx.fillStyle = '#dde8f6'; ctx.fillRect(x, y, W, Hh);
      if (i === 0) { ctx.fillStyle = '#b9a58a'; ctx.fillRect(x, y + 110, W, 80); ctx.fillStyle = 'rgba(96,150,210,.7)'; ctx.beginPath(); ctx.ellipse(x + 116, y + 148, 78, 18, 0, 0, TAU); ctx.fill();
        for (let k = 0; k < 2; k++) { const p = (t * 0.3 + k / 2) % 1; ctx.strokeStyle = 'rgba(255,255,255,' + (0.7 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x + 100, y + 148, 10 + 50 * p, 3 + 12 * p, 0, 0, TAU); ctx.stroke(); }
        for (let k = 0; k < 3; k++) { const p = (t * 0.2 + k / 3) % 1, wx = x + 70 + k * 45 + 6 * Math.sin(t + k * 2); ctx.strokeStyle = 'rgba(150,170,200,' + (0.6 * Math.sin(Math.PI * p)).toFixed(2) + ')'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(wx, y + 128 - p * 60); ctx.bezierCurveTo(wx + 8, y + 118 - p * 60, wx - 8, y + 108 - p * 60, wx, y + 98 - p * 60); ctx.stroke(); } }
      if (i === 1) { ctx.fillStyle = '#9fb98a'; ctx.fillRect(x, y + 100, W, 90); ctx.fillStyle = '#5c8fc4'; ctx.beginPath(); ctx.ellipse(x + 116, y + 145, 96, 30, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = 'rgba(225,240,255,.9)'; ctx.beginPath(); ctx.ellipse(x + 116, y + 145, 96, 30, 0, 0, TAU); ctx.ellipse(x + 116, y + 147, 52, 14, 0, 0, TAU); ctx.fill('evenodd');
        for (let k = 0; k < 6; k++) { const fx = x + 20 + k * 38 + 8 * Math.sin(t * 0.7 + k), fy = y + ((t * 18 + k * 37) % 120); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6;
          for (let a = 0; a < 3; a++) { const an = a * Math.PI / 3 + t * 0.3; line(ctx, fx - 5 * Math.cos(an), fy - 5 * Math.sin(an), fx + 5 * Math.cos(an), fy + 5 * Math.sin(an), '#ffffff', 1.6); } } }
      if (i === 2) { ctx.fillStyle = '#8cc47a'; ctx.fillRect(x, y + 140, W, 50); ctx.save(); ctx.translate(x, y); grass(ctx, 6, 186, W - 12, 110, true); ctx.restore(); }
      if (i === 3) { windowPane(ctx, x + 46, y + 18, 140, 150); }
      ctx.restore(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; U.rr(ctx, x, y, W, Hh, 14); ctx.stroke();
      txt(ctx, 'ABCD'[i], x + 16, y + 26, VIO, 18, 'center'); }); };

  // R5: ice from the freezer warming on a hot plate; the magnifier shows the solid's particles vibrating
  const r5 = (ctx, v) => { beaker(ctx, 70, 440, 170, 170, { ice:4, temp:0.12 }); heatIn(ctx, 70, 440, 170);
    zoom(ctx, 400, 330, 86, () => particles(ctx, 318, 248, 164, 164, 's', 9, 3), [150, 400]);
    data(ctx, ['−20 °C', '+4 °C / min'], 300, 150); clock(ctx, 810, 360, 92, v, 30, [0, 10, 20]); };

  // R6: water warming towards boiling, with a sketch of the heating curve (not to scale) that a dot runs along
  const curve = (ctx, x, y, w, h) => { const t = now(), P = [[0, 0.04], [0.12, 0.3], [0.32, 0.3], [0.66, 0.84], [0.88, 0.84], [1, 0.96]], X = f => x + f * w, Y = f => y + h - f * h;
    line(ctx, x, y + h, x + w + 10, y + h, SOFT, 2); line(ctx, x, y + h, x, y - 14, SOFT, 2);
    ctx.setLineDash([4, 5]); [0.3, 0.84].forEach(f => line(ctx, x, Y(f), X(f === 0.3 ? 0.32 : 0.88), Y(f), '#c5c9d8', 1.5)); ctx.setLineDash([]);
    txt(ctx, '0 °C', x - 8, Y(0.3) + 5, SOFT, 14, 'right'); txt(ctx, '100 °C', x - 8, Y(0.84) + 5, SOFT, 14, 'right');
    ctx.strokeStyle = ORG; ctx.lineWidth = 4; ctx.beginPath(); P.forEach(([a, b], i) => i ? ctx.lineTo(X(a), Y(b)) : ctx.moveTo(X(a), Y(b))); ctx.stroke();
    fit(ctx, T('melting'), X(0.22), Y(0.3) - 12, 110, BLU, 14); fit(ctx, T('boiling'), X(0.77), Y(0.84) - 12, 110, BLU, 14);
    fit(ctx, T('time'), x + w + 6, y + h + 22, 90, SOFT, 14, 'right'); fit(ctx, T('temperature'), x - 6, y - 22, 150, SOFT, 14, 'left');
    // the dot walks the whole curve again and again, at the same pace everywhere
    const f = (t / 10) % 1; let i = 1; while (i < P.length - 1 && P[i][0] < f) i++; const [a0, b0] = P[i - 1], [a1, b1] = P[i], q = (f - a0) / (a1 - a0 || 1);
    dot(ctx, X(a0 + (a1 - a0) * q), Y(b0 + (b1 - b0) * q), VIO, 7);
    // steam rising from the boiling part of the sketch
    for (let k = 0; k < 3; k++) { const p = (t * 0.25 + k / 3) % 1, wx = X(0.72 + k * 0.07) + 5 * Math.sin(t * 0.8 + k * 2), wy = Y(0.84) - 30 - p * 50;
      ctx.strokeStyle = 'rgba(150,165,195,' + (0.65 * Math.sin(Math.PI * p)).toFixed(2) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(wx, wy + 14); ctx.bezierCurveTo(wx + 7, wy + 7, wx - 7, wy, wx, wy - 7); ctx.stroke(); } };
  const r6 = (ctx, v) => { beaker(ctx, 60, 440, 170, 170, { water:0.62, temp:0.32 }); heatIn(ctx, 60, 440, 170);
    zoom(ctx, 170, 180, 52, () => particles(ctx, 118, 128, 104, 104, 'l', 7, 5), [120, 330]);
    data(ctx, ['0 °C', '+5 °C / min'], 300, 150); curve(ctx, 360, 250, 290, 190); clock(ctx, 810, 360, 92, v, 60, [0, 15, 30, 45]); };

  // R7: ice melting in water on a hot plate; heat keeps flowing in; the magnifier shows ice particles next to water particles
  const r7 = ctx => { beaker(ctx, 80, 450, 200, 190, { water:0.55, ice:3 }); heatIn(ctx, 80, 450, 200);
    zoom(ctx, 400, 230, 92, () => { particles(ctx, 308, 140, 92, 184, 's', 8, 40); ctx.fillStyle = 'rgba(96,160,226,.12)'; ctx.fillRect(402, 138, 92, 188); particles(ctx, 402, 150, 92, 172, 'l', 8, 70); }, [180, 300]); };

  // R8: three boxes of the same substance: P liquid, Q gas, R solid
  const r8 = ctx => { [['P', 'l'], ['Q', 'g'], ['R', 's']].forEach(([n, st], i) => { const x = 36 + i * 158; txt(ctx, n, x + 70, 178, VIO, 26, 'center'); pbox(ctx, x, 196, 140, 230, st, 8, i * 50); }); };

  /* ================= H87 · Changes of state ================= */
  G('ms-matter')('H87', 'hsphase', '🧊', 'Phase Change Triangle', 'Changes of State: Melting, Boiling, Condensing, Sublimation',
    'Every substance can be a <b>solid</b>, a <b>liquid</b> or a <b>gas</b>. In a solid the particles touch in a fixed pattern and only vibrate; in a liquid they still touch but slide past each other; in a gas they are far apart and fly about fast. The six changes between the states make a <b>phase triangle</b>: melting (solid → liquid) and freezing (liquid → solid), evaporation or boiling (liquid → gas) and condensation (gas → liquid), <b>sublimation</b> (solid → gas) and <b>deposition</b> (gas → solid). Melting, evaporation and sublimation need <b>heating</b>; freezing, condensation and deposition need <b>cooling</b>. During a change of state the <b>temperature stays the same</b>: at sea level pure water melts at 0 °C and boils at 100 °C, so its heating curve has two flat parts.',
    'solid ⇄ liquid: melting / freezing      liquid ⇄ gas: evaporation, boiling / condensation      solid ⇄ gas: sublimation / deposition      water: melts at 0 °C, boils at 100 °C (sea level)      time = temperature rise ÷ rise per minute',
    'Ask which state the substance starts in and which it ends in, then find that arrow on the triangle. Changes that spread particles out need heating; changes that bring them together need cooling.',
    'Put ice cubes in a glass of water with a kitchen thermometer and stir: it stays near 0 °C until the ice is gone. Breathe on a cold mirror and watch condensation appear, then evaporate. Dry ice is for adults only: it is so cold it burns skin.',
    [ chp('Dew on the grass', 'On a clear, still morning the grass is covered with tiny <b>drops of water</b>, although it did not rain. Water vapour in the air touched the cold grass during the night. Which change of state made the drops?', ['Evaporation', 'Condensation', 'Deposition', 'Melting'], 2,
        'Water vapour (a gas) cooled on the cold grass and turned into liquid drops: gas → liquid is condensation. It needs cooling: the vapour gives its heat to the grass.', r1),
      chp('Dry-ice fog', 'A block of <b>dry ice</b> (solid carbon dioxide) sits on a tray. It slowly shrinks and gives off a cold white fog, but it <b>never leaves a puddle</b>. What change is happening to the dry ice? (Only adults handle dry ice: it is so cold it burns skin.)', ['Melting', 'Evaporation', 'Sublimation', 'Condensation'], 3,
        'Dry ice turns straight from a solid into a gas at about −78 °C, with no liquid in between: that is sublimation, and it takes heat from the air. The white fog is tiny water drops: the cold gas makes water vapour in the air condense.', r2),
      chp('Frost on the window', 'On a freezing night, <b>frost</b> grows on a window: water vapour in the air turns straight into ice crystals without becoming liquid first. Which arrow of the phase triangle is this?', ['Liquid → solid: freezing', 'Gas → liquid: condensation', 'Solid → gas: sublimation', 'Gas → solid: deposition'], 4,
        'The vapour is a gas and the frost is a solid, with no liquid step: gas → solid is deposition, the reverse of sublimation. It needs cooling: the glass is below 0 °C.', r3),
      chp('Heat in or heat out?', 'Look at the four scenes. Which change needs the water to <b>take in heat</b> (be heated) rather than give heat out?', ['A puddle drying up', 'A pond freezing over', 'Dew forming on grass', 'Frost forming on a window'], 1,
        'A drying puddle is evaporation (liquid → gas): particles need energy to break away, so it needs heating, from the air, the ground or the Sun. Freezing, condensation (dew) and deposition (frost) all happen when the water gives heat out: they need cooling.', r4),
      pic('Warming the ice', 'Ice from a freezer at <b>−20 °C</b> is heated steadily. Its temperature rises by <b>4 °C every minute</b> until it reaches the melting point of ice, <b>0 °C</b>. After how many minutes does the ice start to melt?', 5, [0, 15, 0.5, 'time (min)'],
        'The ice must warm from −20 °C to 0 °C, a rise of 20 °C. At 4 °C per minute that takes 20 ÷ 4 = 5 minutes; then the heating curve goes flat while the ice melts.', r5),
      pic('Time to boil', 'All the ice has melted and the water is at <b>0 °C</b>. The heater now warms it by <b>5 °C every minute</b>. At sea level, after how many more minutes does the water start to <b>boil</b>?', 20, [0, 40, 1, 'time (min)'],
        'At sea level water boils at 100 °C. It must rise from 0 °C to 100 °C, a rise of 100 °C, and 100 ÷ 5 = 20 minutes. After that the temperature stays at 100 °C while the water boils away.', r6),
      chp('The flat part', 'Ice is melting in a beaker of water on a hot plate, and the heater stays <b>on</b> the whole time. While there is still some ice in the water, what does the thermometer in the water show?', ['The temperature rises steadily', 'The temperature stays at 0 °C', 'The temperature falls below 0 °C', 'It rises, then falls'], 2,
        'During a change of state the energy goes into pulling the particles out of their fixed pattern, not into making them move faster, so the temperature stays at 0 °C until all the ice has melted. That is the flat part of the heating curve.', r7),
      chp('Particle detective', 'Boxes <b>P</b>, <b>Q</b> and <b>R</b> show the particles of the same substance as a solid, a liquid and a gas. Look at how close the particles are and how they move. Which line names the states correctly?', ['P solid, Q gas, R liquid', 'P gas, Q liquid, R solid', 'P liquid, Q gas, R solid', 'P liquid, Q solid, R gas'], 3,
        'R is the solid: its particles touch in a fixed pattern and only vibrate. P is the liquid: its particles touch but slide past each other. Q is the gas: its particles are far apart and fly about fast in all directions.', r8) ]);
})();
