/* ================= MIDDLE SCHOOL · Life Science · Survival tricks (syllabus topic H134) =================
   Living things survive hard places by keeping salt out, breathing through special roots, waiting as seeds
   or spores, or living hidden underground.
   Eight rounds: salt that gets past mangrove roots, why breathing roots poke out of the mud, salt crystals on
   mangrove leaves, what a dormant seed needs to wake up, a stored seed batch that halves every 10 years,
   a 2000-year-old seed that sprouted, mushrooms after rain, and a mushroom cap widening by the hour.
   Animated: tides rising and falling over a mangrove root zone, water crossing a root skin, leaves swaying,
   seedlings swaying, a seed waking in a pot, rain falling on a lawn, food flowing through underground threads.
   Placed in Middle School · Life Science, grades 6–8. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Middle School Science · Grades 6–8 · Survival Tricks';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2;
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // fixed pseudo-random numbers
  const ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const ell = (ctx, x, y, rx, ry, rot, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); ctx.fill(); };
  const frame = (ctx, x, y, w, h) => { ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 16); ctx.stroke(); };
  const clipBox = (ctx, x, y, w, h) => { ctx.save(); U.rr(ctx, x, y, w, h, 16); ctx.clip(); };
  // a word that must fit a width: the font shrinks for long translations
  const fit = (ctx, s, x, y, maxW, col = INK, size = 16, align = 'center') => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(10, Math.floor(size * maxW / w)) : size, align); };
  // a label on a soft white tag, so it reads on any background
  const tag = (ctx, s, x, y, maxW, col = INK, size = 15) => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = Math.min(maxW, ctx.measureText(s).width); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.86)'; U.rr(ctx, x - w / 2 - 8, y - size - 2, w + 16, size + 12, 8); ctx.fill(); fit(ctx, s, x, y, maxW, col, size); };
  // a round magnifier
  const zoom = (ctx, x, y, R, draw, from) => { if (from) { line(ctx, from[0], from[1], x - R * 0.72, y + R * 0.7, '#9aa0b5', 2); circ(ctx, from[0], from[1], 14, null, '#9aa0b5', 2); }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fillStyle = '#f7f8fd'; ctx.fill(); ctx.clip(); draw(); ctx.restore(); circ(ctx, x, y, R, null, '#6b5fa0', 5); };

  /* ---- four-option rounds with a picture on the left (x 24…504) and the options on the right ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 20); fit(ctx, T(o), 572, y + 45, 345, on ? '#fff' : INK, 19, 'left'); }); };
    return r; };

  /* ---- scenery ---- */
  const MUD = '#7a5a3c', MUD_D = '#5e4329', BARK = '#6d5137', LEAF = '#3f8f46', LEAF_D = '#2f7438', SEA = 'rgba(70,140,205,.5)';
  const sky = (ctx, x, y, w, h, a = '#cfe6fb', b = '#eef6ff') => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); };
  const mud = (ctx, x, y, w, h, k0 = 0) => { ctx.fillStyle = MUD; ctx.fillRect(x, y, w, h); ctx.fillStyle = MUD_D;
    for (let i = 0; i < 40; i++) { const px = x + seed(k0 + i) * w, py = y + 8 + seed(k0 + i + 50) * (h - 10); ctx.beginPath(); ctx.ellipse(px, py, 5 + 4 * seed(k0 + i + 90), 2, 0, 0, TAU); ctx.fill(); } };
  // tide water from level wy down to the mud at y1, with a gently moving surface
  const water = (ctx, x, w, wy, y1, t) => { if (wy >= y1) return; ctx.fillStyle = SEA; ctx.beginPath(); ctx.moveTo(x, y1);
    for (let k = 0; k <= 24; k++) { const px = x + k * w / 24; ctx.lineTo(px, wy + 2.5 * Math.sin(k * 0.8 + t * 1.3)); } ctx.lineTo(x + w, y1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 24; k++) { const px = x + k * w / 24, py = wy + 2.5 * Math.sin(k * 0.8 + t * 1.3); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); };
  // a pencil-like breathing root, base on the mud at (x, y), height h, with small pores
  const pneu = (ctx, x, y, h, i) => { ctx.fillStyle = '#8a6a48'; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x - 2.5, y - h); ctx.quadraticCurveTo(x, y - h - 5, x + 2.5, y - h); ctx.lineTo(x + 4, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d9c9a8'; for (let k = 1; k < 4; k++) ctx.fillRect(x - 1.5 + (k % 2 ? -1 : 1), y - h * k / 4, 3, 2); };
  // a mangrove tree standing on arching prop roots; base of the trunk at (cx, y0) above the mud line ym
  const mtree = (ctx, cx, y0, ym, s, t) => {
    for (let k = -3; k <= 3; k++) { if (!k) continue; const ex = cx + k * 34 * s, sx = cx + k * 6 * s, sy = y0 - (12 + Math.abs(k) * 10) * s;
      ctx.strokeStyle = BARK; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(cx + k * 30 * s, sy - 12 * s, ex, ym + 4); ctx.stroke(); }
    ctx.fillStyle = BARK; ctx.beginPath(); ctx.moveTo(cx - 10 * s, y0); ctx.lineTo(cx - 7 * s, y0 - 150 * s); ctx.lineTo(cx + 7 * s, y0 - 150 * s); ctx.lineTo(cx + 10 * s, y0); ctx.closePath(); ctx.fill();
    line(ctx, cx, y0 - 110 * s, cx - 40 * s, y0 - 160 * s, BARK, 6 * s); line(ctx, cx, y0 - 120 * s, cx + 44 * s, y0 - 165 * s, BARK, 6 * s);
    const sw = 3 * Math.sin(t * 0.7);
    [[-55, -175, 62, 34], [0, -200, 70, 40], [55, -178, 60, 34], [-25, -150, 54, 28], [30, -152, 54, 28]].forEach(([dx, dy, rx, ry], i) => ell(ctx, cx + (dx + sw * (i % 2 ? 1 : -0.6)) * s, y0 + dy * s, rx * s, ry * s, 0, i % 2 ? LEAF_D : LEAF));
    for (let i = 0; i < 14; i++) { const a = seed(i + 700) * TAU, r = 30 + 40 * seed(i + 720); ell(ctx, cx + (r * Math.cos(a) + sw) * s, y0 + (-178 + 0.5 * r * Math.sin(a)) * s, 9 * s, 4 * s, a, '#5aa85c'); } };

  /* ---- R1: a mangrove coast with the tide coming and going; the magnifier shows salt kept out at the root skin ---- */
  const inCircle = (n, k0, cx, cy, R, x0, x1) => { const out = []; let i = 0; while (out.length < n && i < 4000) { const x = x0 + seed(k0 + i) * (x1 - x0), y = cy - R + seed(k0 + i + 9000) * 2 * R; i++;
      if (Math.hypot(x - cx, y - cy) < R - 12 && !out.some(([a, b]) => Math.hypot(a - x, b - y) < 15)) out.push([x, y]); } return out; };
  const ZX = 820, ZY = 360, ZR = 120;
  const SEAPTS = inCircle(35, 11, ZX, ZY, ZR, ZX - ZR + 8, ZX - 16), SAPPTS = inCircle(20, 23, ZX, ZY, ZR, ZX + 16, ZX + ZR - 8);
  const r1 = (ctx, v) => { const t = now(), X = 24, Y = 112, W = 640, Hh = 388, ym = 400, wy = 372 + 18 * Math.sin(t * 0.45);
    clipBox(ctx, X, Y, W, Hh); sky(ctx, X, Y, W, Hh);
    ell(ctx, 120, 170, 60, 14, 0, 'rgba(255,255,255,.8)'); ell(ctx, 560, 150, 70, 15, 0, 'rgba(255,255,255,.8)');
    mud(ctx, X, ym, W, Y + Hh - ym, 3);
    for (let i = 0; i < 16; i++) pneu(ctx, 60 + i * 37 + 10 * seed(i + 400), ym + 2, 22 + 22 * seed(i + 420), i);
    mtree(ctx, 250, 352, ym, 0.94, t); mtree(ctx, 520, 360, ym, 0.76, t + 2);
    water(ctx, X, W, wy, ym + 2, t);
    ctx.restore(); frame(ctx, X, Y, W, Hh);
    tag(ctx, T('sea water') + ': 35 g/L', 170, 470, 260, BLU, 15);
    zoom(ctx, ZX, ZY, ZR, () => {
      ctx.fillStyle = 'rgba(96,160,226,.35)'; ctx.fillRect(ZX - ZR, ZY - ZR, ZR, 2 * ZR); ctx.fillStyle = 'rgba(150,205,120,.32)'; ctx.fillRect(ZX, ZY - ZR, ZR, 2 * ZR);
      // the root skin: a column of cells
      for (let k = -7; k <= 7; k++) { ctx.fillStyle = '#e4d6b2'; U.rr(ctx, ZX - 9, ZY + k * 17 - 8, 18, 16, 5); ctx.fill(); ctx.strokeStyle = '#a58b5c'; ctx.lineWidth = 1.5; ctx.stroke(); }
      // water particles pass through the skin from the sea into the sap
      for (let i = 0; i < 9; i++) { const p = (t * 0.22 + i / 9) % 1, y = ZY - 95 + i * 23 + 4 * Math.sin(t + i); dot(ctx, ZX - 70 + 140 * p, y, 'rgba(40,110,200,' + (0.85 * Math.sin(Math.PI * p)).toFixed(2) + ')', 3.5); }
      // salt: plenty in the sea water, only the slider's share in the sap (one dot per g/L on both sides)
      SEAPTS.forEach(([a, b], i) => { circ(ctx, a + 1.5 * Math.sin(t * 2 + i), b + 1.5 * Math.cos(t * 1.7 + i * 2), 4.5, '#ffffff', '#6b7488', 1.5); });
      const n = Math.max(0, Math.min(20, v)); SAPPTS.forEach(([a, b], i) => { if (i >= Math.ceil(n)) return; const al = Math.min(1, n - i);
        ctx.save(); ctx.globalAlpha = al; circ(ctx, a + 1.5 * Math.sin(t * 2 + i * 3), b + 1.5 * Math.cos(t * 1.7 + i), 4.5, '#ffffff', '#6b7488', 1.5); ctx.restore(); });
    }, [430, 418]);
    fit(ctx, T('sea water'), ZX - 62, ZY + ZR + 24, 120, BLU, 15); fit(ctx, T('sap'), ZX + 62, ZY + ZR + 24, 120, GRN, 15); };

  /* ---- R2: a cut through the mud: a cable root with breathing roots, the tide covering and uncovering them ---- */
  const PN = Array.from({ length: 11 }, (_, i) => [70 + i * 40 + 12 * seed(i + 60), 70 + 26 * seed(i + 80)]);
  const r2 = ctx => { const t = now(), X = 24, Y = 112, W = 480, Hh = 390, ym = 340, wy = 262 + 62 * Math.sin(t * 0.4);
    clipBox(ctx, X, Y, W, Hh); sky(ctx, X, Y, W, Hh);
    // a mangrove trunk and prop roots at the left edge
    ctx.fillStyle = BARK; ctx.fillRect(40, 112, 26, 170); [[53, 230, 110], [53, 250, 20], [53, 210, 150]].forEach(([sx, sy, ex]) => { ctx.strokeStyle = BARK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ex) / 2, sy - 30, ex, ym + 3); ctx.stroke(); });
    ell(ctx, 60, 112, 90, 34, 0, LEAF);
    mud(ctx, X, ym, W, Y + Hh - ym, 30);
    // the cable root runs along under the mud; breathing roots grow up from it
    ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(40, 420); ctx.bezierCurveTo(160, 400, 300, 440, 500, 418); ctx.stroke();
    PN.forEach(([x, h], i) => { const by = 420 + 10 * Math.sin((x - 40) / 460 * Math.PI) - 4; ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, ym); ctx.stroke(); pneu(ctx, x, ym + 1, h, i); });
    // a small crab walks to and fro on the mud
    const cx = 330 + 70 * Math.sin(t * 0.3), cy = ym - 7; ell(ctx, cx, cy, 13, 8, 0, '#d0573a'); for (let k = -1; k <= 1; k += 2) { line(ctx, cx + k * 10, cy + 3, cx + k * 18, cy + 8 + 2 * Math.sin(t * 6 + k), '#a8432b', 2.5); circ(ctx, cx + k * 15, cy - 9, 4, '#d0573a'); }
    water(ctx, X, W, wy, ym + 1, t);
    ctx.restore(); frame(ctx, X, Y, W, Hh); tag(ctx, T('mud'), 440, 480, 110, '#5e4329', 16); };

  /* ---- R3: a mangrove leaf with white salt crystals; the magnifier shows them sitting on tiny pores ---- */
  const CRY = Array.from({ length: 26 }, (_, i) => [seed(i + 210) * 2 - 1, seed(i + 240) * 2 - 1, 2 + 2.5 * seed(i + 270)]);
  const leafShape = (ctx, L, Wd) => { ctx.beginPath(); ctx.moveTo(-L, 0); ctx.quadraticCurveTo(-L * 0.2, -Wd * 1.25, L, 0); ctx.quadraticCurveTo(-L * 0.2, Wd * 1.25, -L, 0); ctx.closePath(); };
  const r3 = ctx => { const t = now(), X = 24, Y = 112, W = 480, Hh = 390;
    clipBox(ctx, X, Y, W, Hh); sky(ctx, X, Y, W, Hh, '#e3f1fb', '#f6fbf2');
    // sun in the corner with slowly turning rays
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + t * 0.1; line(ctx, 460 + 40 * Math.cos(a), 150 + 40 * Math.sin(a), 460 + 56 * Math.cos(a), 150 + 56 * Math.sin(a), 'rgba(250,190,80,.6)', 3); }
    circ(ctx, 460, 150, 30, '#ffd36a', '#f2b544', 2);
    // the twig and the leaf, swaying a little
    line(ctx, 30, 470, 160, 380, BARK, 7);
    ctx.save(); ctx.translate(250, 330); ctx.rotate(-0.42 + 0.03 * Math.sin(t * 0.8)); const L = 170, Wd = 70;
    line(ctx, -L - 30, 0, -L, 0, '#6a8b3a', 5);
    leafShape(ctx, L, Wd); ctx.fillStyle = '#4c9a4e'; ctx.fill(); ctx.strokeStyle = '#2f6e36'; ctx.lineWidth = 3; ctx.stroke();
    line(ctx, -L, 0, L - 6, 0, '#9ccf8a', 3); for (let k = -3; k <= 3; k++) { const x0 = k * 40; line(ctx, x0, 0, x0 + 34, -Wd * 0.62 * (1 - Math.abs(k) / 5), '#7fbf72', 2); line(ctx, x0, 0, x0 + 34, Wd * 0.62 * (1 - Math.abs(k) / 5), '#7fbf72', 2); }
    CRY.forEach(([a, b, s], i) => { const x = a * L * 0.8, y = b * Wd * 0.75 * (1 - Math.abs(a) * 0.55); ctx.fillStyle = '#ffffff'; ctx.save(); ctx.translate(x, y); ctx.rotate(i); ctx.fillRect(-s, -s, 2 * s, 2 * s); ctx.restore();
      const g = 0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7); if (g > 0.8) { ctx.strokeStyle = 'rgba(255,255,255,' + ((g - 0.8) * 4).toFixed(2) + ')'; ctx.lineWidth = 1.5; line(ctx, x - 7, y, x + 7, y, ctx.strokeStyle, 1.5); line(ctx, x, y - 7, x, y + 7, ctx.strokeStyle, 1.5); } });
    ctx.restore(); ctx.restore(); frame(ctx, X, Y, W, Hh);
    // magnifier: the leaf surface with tiny pores, crystals sitting on them
    zoom(ctx, 130, 220, 74, () => { ctx.fillStyle = '#5aa65a'; ctx.fillRect(56, 146, 148, 148);
      for (let i = 0; i < 9; i++) { const px = 82 + (i % 3) * 48 + (Math.floor(i / 3) % 2) * 12, py = 176 + Math.floor(i / 3) * 44; ell(ctx, px, py, 9, 6, 0, '#3e7f40'); ell(ctx, px, py, 4, 2.5, 0, '#244f27');
        if (i % 3 !== 1) { ctx.fillStyle = '#ffffff'; ctx.save(); ctx.translate(px + 1, py - 7); ctx.rotate(0.4 + i); ctx.fillRect(-6, -6, 12, 12); ctx.restore(); } }
    }, [205, 318]); };

  /* ---- R4: a bean seed cut open: seed coat, food store and the tiny plant inside ---- */
  const r4 = ctx => { const t = now(), X = 24, Y = 112, W = 480, Hh = 390;
    clipBox(ctx, X, Y, W, Hh); ctx.fillStyle = '#f6f1e6'; ctx.fillRect(X, Y, W, Hh);
    for (let i = 0; i < 14; i++) { const p = (t * 0.03 + seed(i + 30)) % 1; dot(ctx, X + seed(i + 50) * W, Y + Hh - p * Hh, 'rgba(180,160,120,' + (0.35 * Math.sin(Math.PI * p)).toFixed(2) + ')', 2); }
    const cx = 220, cy = 320;
    ctx.save(); ctx.translate(cx, cy);
    const bean = (sx, sy) => { ctx.beginPath(); ctx.moveTo(-150 * sx, 0); ctx.bezierCurveTo(-150 * sx, -110 * sy, 150 * sx, -110 * sy, 150 * sx, 0); ctx.bezierCurveTo(150 * sx, 80 * sy, 40 * sx, 95 * sy, 0, 60 * sy); ctx.bezierCurveTo(-40 * sx, 95 * sy, -150 * sx, 80 * sy, -150 * sx, 0); ctx.closePath(); };
    bean(1, 1); ctx.fillStyle = '#8b5a3c'; ctx.fill(); bean(0.92, 0.88); ctx.fillStyle = '#f3e3b5'; ctx.fill();
    // a slow sheen moves across the food store
    ctx.save(); bean(0.92, 0.88); ctx.clip(); const sx = -200 + ((t * 30) % 400); const g = ctx.createLinearGradient(sx - 40, 0, sx + 40, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -120, 320, 240); ctx.restore();
    // the embryo near the notch: a tiny root and the first folded leaves
    ctx.strokeStyle = '#d9b96a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-120, -20); ctx.bezierCurveTo(-60, 10, 60, 10, 120, -20); ctx.stroke();
    ctx.fillStyle = '#e8cf7a'; ctx.beginPath(); ctx.moveTo(-6, 40); ctx.quadraticCurveTo(-26, 10, -10, -18); ctx.quadraticCurveTo(4, -6, 8, 36); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#b8953f'; ctx.lineWidth = 2; ctx.stroke();
    ell(ctx, -16, -24, 12, 7, -0.6, '#a9c86a'); ell(ctx, -4, -28, 11, 6, 0.5, '#9cc060');
    ctx.restore();
    // a seed packet
    ctx.save(); ctx.translate(420, 190); ctx.rotate(0.12); ctx.fillStyle = '#f4d2a0'; U.rr(ctx, -50, -55, 100, 120, 8); ctx.fill(); ctx.strokeStyle = '#b98c4f'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#e7bf86'; ctx.fillRect(-50, -55, 100, 18); for (let i = 0; i < 4; i++) ell(ctx, -22 + (i % 2) * 40, 0 + Math.floor(i / 2) * 34, 14, 9, 0.3 * i, '#8b5a3c'); ctx.restore();
    ctx.restore(); frame(ctx, X, Y, W, Hh);
    // labels with leader lines
    line(ctx, cx - 140, cy - 40, 110, 178, '#7b6aa8', 2); tag(ctx, T('seed coat'), 110, 172, 170, VIO, 16);
    line(ctx, cx + 80, cy + 20, 330, 458, '#7b6aa8', 2); tag(ctx, T('food store'), 360, 476, 170, VIO, 16);
    line(ctx, cx - 10, cy + 20, 120, 458, '#7b6aa8', 2); tag(ctx, T('embryo'), 110, 476, 160, VIO, 16); };

  /* ---- R5: two trays of 20 seeds: today 16 sprout; after 30 years the slider's share sprouts ---- */
  const ORDER = Array.from({ length: 20 }, (_, i) => i).sort((a, b) => seed(a + 600) - seed(b + 600));
  const sprout = (ctx, x, y, g, i, t) => { ell(ctx, x, y, 11, 7, 0.2, '#8b5a3c'); if (g <= 0) return; const h = 46 * g, sw = 3 * g * Math.sin(t * 1.1 + i * 0.9);
    ctx.strokeStyle = '#4f9d4a'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.quadraticCurveTo(x + sw * 0.3, y - h * 0.6, x + sw, y - h); ctx.stroke();
    if (g > 0.35) { const s = (g - 0.35) / 0.65; ell(ctx, x + sw - 9 * s, y - h, 10 * s, 5 * s, -0.5, '#5fb45a'); ell(ctx, x + sw + 9 * s, y - h, 10 * s, 5 * s, 0.5, '#4fa64c'); } };
  const tray = (ctx, y, n, label, t) => { ctx.fillStyle = '#6b4b31'; U.rr(ctx, 40, y, 620, 62, 12); ctx.fill(); ctx.fillStyle = '#8a6545'; U.rr(ctx, 46, y + 6, 608, 30, 8); ctx.fill();
    for (let i = 0; i < 20; i++) { const r = ORDER.indexOf(i), x = 72 + i * 29.6, g = Math.max(0, Math.min(1, n - r)); sprout(ctx, x, y + 22, g, i, t); }
    tag(ctx, label, 160, y - 64, 220, VIO, 17); };
  const hourglass = (ctx, x0, y0, t) => { const c = (t / 10) % 1, p = Math.min(1, c / 0.88), h = 30, w = 20, x = 0, y = 0;
    // the sand runs down, then the glass turns over and it starts again (a seamless loop)
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(c > 0.88 ? Math.PI * ease((c - 0.88) / 0.12) : 0);
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.moveTo(x - w, y - h); ctx.lineTo(x + w, y - h); ctx.lineTo(x + 3, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x - w, y + h); ctx.lineTo(x - 3, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e2b96a'; const top = 0.25 + 0.5 * (1 - p), bot = 0.25 + 0.5 * p;   // the sand moves smoothly from the top bulb to the bottom one and loops
    ctx.beginPath(); ctx.moveTo(x - w * top, y - h * top); ctx.lineTo(x + w * top, y - h * top); ctx.lineTo(x + 2, y - 2); ctx.lineTo(x - 2, y - 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - w + 2, y + h - 1); ctx.lineTo(x + w - 2, y + h - 1); ctx.lineTo(x + w * (1 - bot) * 0.9, y + h * (1 - bot)); ctx.lineTo(x - w * (1 - bot) * 0.9, y + h * (1 - bot)); ctx.closePath(); ctx.fill();
    if (c < 0.88) line(ctx, x, y - 2, x, y + h - 2, '#e2b96a', 1.5);
    ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - w, y - h); ctx.lineTo(x + w, y - h); ctx.lineTo(x + 3, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x - w, y + h); ctx.lineTo(x - 3, y); ctx.closePath(); ctx.stroke();
    line(ctx, x - w - 6, y - h, x + w + 6, y - h, '#6b4b31', 5); line(ctx, x - w - 6, y + h, x + w + 6, y + h, '#6b4b31', 5); ctx.restore(); };
  const r5 = (ctx, v) => { const t = now(); tray(ctx, 230, 16, T('today'), t); tray(ctx, 410, Math.max(0, Math.min(16, v / 5)), T('after 30 years'), t);
    // the years passing: an hourglass between the trays, sand trickling down
    hourglass(ctx, 610, 336, t); };

  /* ---- R6: an ancient jar in a desert fortress, and the old seed waking in a pot ---- */
  const r6 = ctx => { const t = now(), X = 24, Y = 112, W = 480, Hh = 390;
    clipBox(ctx, X, Y, W, Hh); sky(ctx, X, Y, W, Hh, '#f9e3b8', '#fdf2dc');
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 + t * 0.1; line(ctx, 90 + 36 * Math.cos(a), 160 + 36 * Math.sin(a), 90 + 50 * Math.cos(a), 160 + 50 * Math.sin(a), 'rgba(240,170,60,.6)', 3); }
    circ(ctx, 90, 160, 26, '#ffcf5a', '#efa93a', 2);
    ctx.fillStyle = '#e2c38c'; ctx.beginPath(); ctx.moveTo(X, 330); ctx.quadraticCurveTo(200, 300, X + W, 320); ctx.lineTo(X + W, Y + Hh); ctx.lineTo(X, Y + Hh); ctx.closePath(); ctx.fill();
    // ruined stone wall
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4 - r; c++) { ctx.fillStyle = (r + c) % 2 ? '#c9a878' : '#bf9d6c'; U.rr(ctx, 150 + c * 44 + r * 22, 296 - r * 26, 42, 24, 4); ctx.fill(); }
    // the clay jar with a crack, and a date seed beside it
    ctx.save(); ctx.translate(120, 400); ctx.fillStyle = '#b5683e'; ctx.beginPath(); ctx.moveTo(-18, -78); ctx.lineTo(18, -78); ctx.quadraticCurveTo(14, -64, 34, -48); ctx.quadraticCurveTo(54, -10, 30, 30); ctx.lineTo(-30, 30); ctx.quadraticCurveTo(-54, -10, -34, -48); ctx.quadraticCurveTo(-14, -64, -18, -78); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7c4326'; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(10, -50); ctx.lineTo(2, -30); ctx.lineTo(12, -14); ctx.lineTo(4, 4); ctx.stroke(); line(ctx, -34, -20, 34, -20, '#d38a5c', 3); ctx.restore();
    ell(ctx, 190, 424, 13, 6, 0.2, '#7a4a2a'); line(ctx, 180, 424, 200, 424, '#5a341c', 1.5);
    // a pot cut open: the seed takes up water, a root grows down and a shoot pushes up (a slow loop)
    const px = 380, py = 360, g = 0.42 + 0.58 * (0.5 - 0.5 * Math.cos(TAU * t / 14));
    ctx.fillStyle = '#c0643a'; ctx.beginPath(); ctx.moveTo(px - 80, py - 60); ctx.lineTo(px + 80, py - 60); ctx.lineTo(px + 62, py + 110); ctx.lineTo(px - 62, py + 110); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6e4e33'; ctx.beginPath(); ctx.moveTo(px - 70, py - 46); ctx.lineTo(px + 70, py - 46); ctx.lineTo(px + 56, py + 100); ctx.lineTo(px - 56, py + 100); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9b4c2a'; ctx.fillRect(px - 86, py - 66, 172, 16);
    const sy = py + 4; ell(ctx, px, sy, 14, 7, 0.1, '#7a4a2a');
    ctx.strokeStyle = '#efe2c4'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 4, sy + 4); ctx.quadraticCurveTo(px - 10, sy + 40 * g, px - 2, sy + 82 * g); ctx.stroke();
    for (let k = 1; k <= 3; k++) if (g > 0.3 * k) line(ctx, px - 6, sy + 22 * k * g, px - 22, sy + 22 * k * g + 12, '#efe2c4', 1.5);
    const top = sy - 6 - 120 * g, sw = 4 * Math.sin(t * 0.9); ctx.strokeStyle = '#4f9d4a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px + 2, sy - 4); ctx.quadraticCurveTo(px + 6, (sy + top) / 2, px + 2 + sw, top); ctx.stroke();
    if (top < py - 50) { const s = Math.min(1, (py - 50 - top) / 50); ell(ctx, px + 2 + sw + 14 * s, top + 4, 18 * s, 4 * s, -0.5, '#5fb45a'); }
    ctx.restore(); frame(ctx, X, Y, W, Hh); };

  /* ---- R7: rain on a lawn where a ring of mushrooms has come up (nothing below the ground is shown) ---- */
  const RAIN = Array.from({ length: 40 }, (_, i) => [seed(i + 800), seed(i + 840), 0.7 + 0.6 * seed(i + 880)]);
  const RING = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * TAU + 0.3; return [255 + 170 * Math.cos(a), 400 + 50 * Math.sin(a), 0.75 + 0.25 * (0.5 + 0.5 * Math.sin(a)) + 0.1 * seed(i + 900)]; }).sort((a, b) => a[1] - b[1]);
  const mush = (ctx, x, y, s, k, t) => { const h = 34 * s, w = 30 * s, sw = 1.2 * Math.sin(t * 0.7 + k);
    ctx.fillStyle = '#f3ead8'; ctx.beginPath(); ctx.moveTo(x - 5 * s, y); ctx.lineTo(x - 4 * s + sw, y - h); ctx.lineTo(x + 4 * s + sw, y - h); ctx.lineTo(x + 5 * s, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c98e5a'; ctx.beginPath(); ctx.ellipse(x + sw, y - h, w, w * 0.62, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#9a6538'; ctx.lineWidth = 1.5; ctx.stroke();
    for (let j = 0; j < 3; j++) ell(ctx, x + sw + (j - 1) * w * 0.45, y - h - w * 0.32 + (j === 1 ? -4 * s : 0), 3 * s, 2 * s, 0, '#ecd3b3'); };
  const r7 = ctx => { const t = now(), X = 24, Y = 112, W = 480, Hh = 390;
    clipBox(ctx, X, Y, W, Hh); sky(ctx, X, Y, W, Hh, '#b9c6d6', '#dfe7ef');
    for (let k = 0; k < 4; k++) { const cx = X + ((k * 150 + t * 6) % (W + 200)) - 100; ell(ctx, cx, 150 + (k % 2) * 22, 90, 26, 0, 'rgba(150,160,178,.75)'); }
    ctx.fillStyle = '#7fb36a'; ctx.fillRect(X, 290, W, Y + Hh - 290); ctx.fillStyle = '#6fa45c'; for (let i = 0; i < 60; i++) ctx.fillRect(X + seed(i + 950) * W, 296 + seed(i + 990) * 200, 2, 7);
    // puddle rings where drops land
    ell(ctx, 420, 470, 50, 12, 0, 'rgba(120,160,200,.55)');
    for (let k = 0; k < 2; k++) { const p = (t * 0.4 + k / 2) % 1; ctx.strokeStyle = 'rgba(255,255,255,' + (0.7 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(410 + k * 18, 470, 4 + 30 * p, 1 + 7 * p, 0, 0, TAU); ctx.stroke(); }
    RING.forEach(([x, y, s], k) => mush(ctx, x, y, s * (0.8 + 0.4 * (y - 350) / 100), k, t));
    // rain: slanted streaks falling at a steady pace
    ctx.strokeStyle = 'rgba(90,120,170,.55)'; ctx.lineWidth = 2; RAIN.forEach(([a, b, c]) => { const y = Y + ((b * Hh + t * 160 * c) % Hh), x = X + a * W - (y - Y) * 0.12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 14); ctx.stroke(); });
    ctx.restore(); frame(ctx, X, Y, W, Hh); };

  /* ---- R8: a mushroom cut away down to its threads; the cap width follows the slider (2 cm at the start + the widening) ---- */
  const THREADS = (() => { const out = []; const grow = (x, y, a, L, d) => { if (d > 3) return; const x1 = x + L * Math.cos(a), y1 = y + L * Math.sin(a); out.push([x, y, x1, y1]);
      const cl = q => Math.max(0.12, Math.min(Math.PI - 0.12, q));   // threads only spread sideways and down, never up out of the soil
      grow(x1, y1, cl(a + 0.45 + 0.3 * seed(out.length)), L * 0.72, d + 1); grow(x1, y1, cl(a - 0.45 - 0.3 * seed(out.length + 40)), L * 0.72, d + 1); };
    [[Math.PI - 0.15, 95], [Math.PI - 0.6, 80], [0.15, 95], [0.6, 82], [Math.PI / 2 + 0.2, 60], [Math.PI / 2 - 0.25, 64]].forEach(([a, L]) => grow(300, 354, a, L, 0)); return out; })();
  const r8 = (ctx, v) => { const t = now(), X = 24, Y = 112, W = 646, Hh = 390, gy = 340, S = 16, wcm = 2 + Math.max(0, Math.min(12, v)), cw = wcm * S;
    clipBox(ctx, X, Y, W, Hh); sky(ctx, X, Y, W, gy - Y, '#d4e2ee', '#eef4f8');
    ctx.fillStyle = '#7fb36a'; ctx.fillRect(X, gy - 8, W, 10); ctx.fillStyle = '#6a4a30'; ctx.fillRect(X, gy, W, Y + Hh - gy);
    for (let i = 0; i < 30; i++) ell(ctx, X + seed(i + 1100) * W, gy + 10 + seed(i + 1130) * 140, 6, 2.5, seed(i) * 3, '#5a3d26');
    // the mycelium: a web of white threads; food and water flow along them towards the mushroom
    ctx.save(); ctx.beginPath(); ctx.rect(X, gy + 2, W, Y + Hh - gy); ctx.clip();
    THREADS.forEach(([a, b, c, d], i) => { line(ctx, a, b, c, d, 'rgba(245,240,228,.9)', 2); const p = ((t * 0.3 + seed(i + 1200)) % 1); dot(ctx, c + (a - c) * p, d + (b - d) * p, 'rgba(120,190,255,.95)', 2.6); }); ctx.restore();
    // stem and cap
    const cx = 300, sh = 70 + 3 * wcm, ty = gy - sh;
    ctx.fillStyle = '#f3ead8'; ctx.beginPath(); ctx.moveTo(cx - 12, gy + 12); ctx.lineTo(cx - 9, ty); ctx.lineTo(cx + 9, ty); ctx.lineTo(cx + 12, gy + 12); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#cbbf9f'; ctx.lineWidth = 1.5; ctx.stroke();
    for (let k = 0; k < 3; k++) { const p = (t * 0.35 + k / 3) % 1; dot(ctx, cx + (k - 1) * 4, gy + 10 - p * (sh + 6), 'rgba(120,190,255,.85)', 2.4); }
    ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9a8f7a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, ty, S, S * 0.62, 0, Math.PI, 0); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#c98e5a'; ctx.beginPath(); ctx.ellipse(cx, ty, cw / 2, Math.min(56, cw * 0.25 + 8), 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#9a6538'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#b07a48'; ctx.fillRect(cx - cw / 2, ty - 3, cw, 5);
    // a ruler under the cap, 1 cm per tick
    const rx = cx - 7 * S, ry = 148; ctx.fillStyle = '#fff6d6'; ctx.fillRect(rx - 6, ry - 14, 14 * S + 12, 30); ctx.strokeStyle = '#c7a94a'; ctx.lineWidth = 1.5; ctx.strokeRect(rx - 6, ry - 14, 14 * S + 12, 30);
    for (let k = 0; k <= 14; k++) { line(ctx, rx + k * S, ry - 14, rx + k * S, ry - (k % 2 ? 6 : 2), '#8a7a3a', 1.5); if (k % 2 === 0) txt(ctx, String(k), rx + k * S, ry + 12, '#8a7a3a', 11, 'center'); }
    line(ctx, cx - cw / 2, ry + 16, cx - cw / 2, ty - 4, 'rgba(123,92,255,.5)', 1.5); line(ctx, cx + cw / 2, ry + 16, cx + cw / 2, ty - 4, 'rgba(123,92,255,.5)', 1.5);
    txt(ctx, 'cm', rx + 14 * S + 14, ry + 6, '#8a7a3a', 13);
    // a few drops still falling
    for (let i = 0; i < 6; i++) { const p = (t * 0.5 + seed(i + 1300)) % 1; ell(ctx, 80 + seed(i + 1320) * 560, Y + p * (gy - Y - 12), 2, 5, 0, 'rgba(90,130,190,' + (0.6 * Math.sin(Math.PI * p)).toFixed(2) + ')'); }
    ctx.restore(); frame(ctx, X, Y, W, Hh); tag(ctx, T('mycelium'), 560, 470, 180, '#5a3d26', 16); };

  /* ================= H134 · Survival tricks ================= */
  G('ms-life')('H134', 'mssurvive', '🌱', 'Survival Tricks', 'Adaptations: Living Through Salt, Mud, Drought and Time',
    'Every living thing needs water, energy and the right conditions, yet many live where these are hard to get. Over many generations they have gained <b>adaptations</b>: body parts and habits that help them survive and reproduce in that place. There are four big tricks: keeping harmful things out, getting what they need in a special way, waiting until bad times pass, and living hidden from danger. A share that is kept out, or an amount that halves again and again, turns these tricks into numbers you can work out. <b>Mangrove</b> trees grow in salty mud on tropical coasts: their roots filter out most of the salt, salt glands in some leaves push the extra salt out, and <b>breathing roots</b> poke up because waterlogged mud holds almost no oxygen. A <b>seed</b> can stay <b>dormant</b> for years, using almost no energy, until it has water, oxygen and the right temperature; in storage the share that still sprouts keeps falling, so seed banks keep seeds cold and dry. A <b>fungus</b> lives mostly underground as <b>mycelium</b>, a web of thin threads; a mushroom is only its fruiting body, which pushes up after rain to spread spores.',
    'salt reaching the sap = salt in sea water × (1 − fraction kept out)      halving: amount left = start × (1/2)^(years ÷ halving time)      growth = rate × time',
    'For salt, find the share that gets through (100 % minus the share kept out) and multiply. For halving, count how many halving times fit into the years, then halve that many times. For growth, multiply the rate by the time. For the why-questions, ask what the living thing is short of and how its trick solves it.',
    'Soak a few dry beans overnight, then put them on a damp paper towel in a jar: in a few days the root comes out. Keep a second jar of dry beans to compare. Look for mushrooms after rain and photograph them, but never touch or eat wild mushrooms: many are poisonous.',
    [ pic('Keeping the salt out', 'Sea water in a mangrove swamp has <b>35 g</b> of salt in every litre. As water soaks into its roots, a mangrove tree keeps out <b>90 %</b> of the salt. How many grams of salt per litre reach the <b>sap</b> inside the tree?', 3.5, [0, 20, 0.5, 'salt reaching the sap (g/L)'],
        'The roots let through 100 % − 90 % = 10 % of the salt: 35 × (1 − 0.9) = 35 × 0.1 = 3.5 g per litre. The sap is ten times less salty than the sea, so the tree can still use the water.', r1),
      chp('Roots that stick up', 'Around a mangrove tree, hundreds of pencil-like <b>breathing roots</b> poke straight up out of the mud, and the tide covers them twice a day. Why does the tree need roots like these?', ['They drink fresh rainwater from the air', 'They push extra salt out of the tree', 'The wet mud holds almost no oxygen', 'They catch food carried in by the tide'], 3,
        'Root cells need oxygen to respire (release energy from food), but waterlogged mud holds almost none. The breathing roots have tiny pores that take in air at low tide and pass it down to the roots buried in the mud.', r2),
      chp('Salty leaves', 'On some mangrove leaves you can find tiny white <b>salt crystals</b>, even on high leaves that sea spray never reaches, and they come back after rain washes them off. Where does this salt come from?', ['Sea spray that dried on the leaf', 'Salt glands push extra salt out', 'The leaf makes salt from sunlight', 'Insects leave it behind on the leaf'], 2,
        'Some mangroves, such as the grey mangrove, have salt glands in their leaves that push extra salt out onto the surface; the water evaporates and leaves crystals. Together with roots that filter salt, this keeps the salt in the sap low.', r3),
      chp('Wake up, seed', 'A bean seed can lie in a dry packet for years without changing. It is <b>dormant</b>: alive, but resting. What does it need to wake up and start growing (germinate)?', ['Water, oxygen, the right temperature', 'Soil, bright sunlight and fertiliser', 'Sunlight, rich soil and a gentle wind', 'Light, soil and plenty of plant food'], 1,
        'A seed germinates when it takes in water, has oxygen to respire and is at the right temperature. Most seeds need no soil or light at first: the food store inside feeds the young plant until its first leaves can make food.', r4),
      pic('The seed bank', 'A seed bank tests a batch of seeds: today <b>80 %</b> of them sprout. In storage, the share that still sprouts <b>halves every 10 years</b>. What percentage will sprout after <b>30 years</b>?', 10, [0, 80, 5, 'seeds that sprout (%)'],
        '30 years is 30 ÷ 10 = 3 halvings: 80 % → 40 % → 20 % → 10 %. As a formula: 80 × (1/2)³ = 80 ÷ 8 = 10 %. Seed banks keep seeds cold and dry to slow this loss down.', r5),
      chp('The oldest seed', 'A date palm seed about <b>2000 years</b> old was found in an ancient jar in a dry desert fortress. Scientists planted it, and it <b>sprouted</b>. How could a seed stay alive for so long?', ['It kept growing slowly all that time', 'It made its own food inside the jar', 'Its coat let in fresh water each year', 'Dormant, it used almost no energy'], 4,
        'A dormant seed is dry and its cells are almost inactive, so it uses almost no energy and its food store lasts a very long time. The dry, cool, dark jar slowed it down even more. Once it had water, oxygen and warmth, it woke up.', r6),
      chp('Mushrooms after rain', 'After a night of heavy rain, a ring of <b>mushrooms</b> appears on a lawn that was bare the day before. How could they come up so fast?', ['Plant seeds in the soil sprouted overnight', 'Fungus threads were already underground', 'Spores in the raindrops grew overnight', 'The rain turned dead leaves into mushrooms'], 2,
        'A fungus lives mostly as mycelium, a web of thin threads hidden in the soil that feeds on dead leaves and roots. After rain it quickly pumps water into a mushroom, its fruiting body, which pushes up to spread spores. Fungi are not plants and have no seeds.', r7),
      pic('A growing cap', 'After the rain, the cap of a mushroom widens by <b>2 cm every hour</b> as water flows in from the threads below. By how many centimetres does the cap widen in <b>3 hours</b>?', 6, [0, 12, 0.5, 'cap widens by (cm)'],
        'Widening = rate × time = 2 cm per hour × 3 hours = 6 cm. A mushroom can grow this fast because its cells are already made: the mycelium mostly fills them with water.', r8) ]);
})();
