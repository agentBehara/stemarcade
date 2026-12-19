/* ================= MIDDLE SCHOOL · Life Science · Moving plants (syllabus topic H133) =================
   Plants move without muscles: a touch sets off an electrical signal, and special cells change their water
   pressure (turgor) or their shape; slower moves such as a young sunflower following the Sun come from uneven growth.
   Eight rounds: why a Venus flytrap needs two touches, touches at 0 s and 12 s, snap versus blink (times faster),
   why about five more touches start digestion, why a touch-me-not (Mimosa) leaflet folds, how long the signal takes
   along a 15 cm stalk, how a sunflower turns, and why the flytrap does not snap at everything.
   Animated: a flytrap snapping and reopening, an eye blinking, a Mimosa leaf folding pair by pair, a fold signal
   flowing along a stalk, the Sun crossing the sky with a young sunflower turning after it, rain and specks in a bog.
   Placed in Middle School · Life Science, grades 6–8. Original drawings. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Middle School Science · Grades 6–8 · Moving Plants';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#5d6475';
  const LEAF = '#4f9d4a', LEAF_D = '#3a7d37', LEAF_L = '#7cc06a', TRAP_IN = '#d9576a', TRAP_IN2 = '#ef8a8f';
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };   // fixed pseudo-random numbers
  const ease = x => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, fill = '#fff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; ctx.stroke(); };
  const frame = (ctx, x, y, w, h) => { ctx.strokeStyle = '#c9bdf2'; ctx.lineWidth = 2; U.rr(ctx, x, y, w, h, 16); ctx.stroke(); };
  const FONT = s => '800 ' + s + 'px Nunito, "Noto Sans", sans-serif';
  const width = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };

  /* ---- an option label: one line at 19 px if it fits, otherwise two lines at 17 px (shrinking only if still too wide) ---- */
  const split2 = (ctx, s, size, maxW) => { const w = s.split(' '); if (w.length < 2) return null; let best = null;
    for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), m = Math.max(width(ctx, a, size), width(ctx, b, size)); if (!best || m < best[2]) best = [a, b, m]; }
    return best; };
  const optText = (ctx, s, x, top, maxW, col) => { if (width(ctx, s, 19) <= maxW) { txt(ctx, s, x, top + 45, col, 19); return; }
    let size = 17, two = split2(ctx, s, size, maxW); while (two && two[2] > maxW && size > 12) { size--; two = split2(ctx, s, size, maxW); }
    if (!two) { const w = width(ctx, s, 19); txt(ctx, s, x, top + 45, col, Math.max(11, Math.floor(19 * maxW / w))); return; }
    txt(ctx, two[0], x, top + 33, col, size); txt(ctx, two[1], x, top + 33 + size + 4, col, size); };
  // four-option rounds: the picture on the left, the options on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 540, y + 45, on ? '#fff' : VIO, 20); optText(ctx, T(o), 572, y, 345, on ? '#fff' : INK); }); };
    return r; };

  /* ---- a Venus flytrap seen from the side, like an open mouth ----
     (x, y) is the hinge (midrib), L the lobe length, open 0…1 (1 = wide open, 0 = shut), tilt turns the whole trap. */
  const lobe = (ctx, L, W, upper) => { const s = upper ? -1 : 1;
    // the lobe: between the lip (a straight line from the hinge to the tip) and its curved back
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(0.45 * L, s * 1.35 * W, L, 0); ctx.closePath();
    ctx.fillStyle = TRAP_IN; ctx.fill();
    ctx.beginPath(); ctx.moveTo(0.08 * L, s * 0.05 * W); ctx.quadraticCurveTo(0.45 * L, s * 0.75 * W, 0.92 * L, s * 0.03 * W); ctx.quadraticCurveTo(0.5 * L, s * 0.2 * W, 0.08 * L, s * 0.05 * W); ctx.fillStyle = TRAP_IN2; ctx.fill();
    ctx.strokeStyle = LEAF; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(0.45 * L, s * 1.35 * W, L, 0); ctx.stroke();
    // three trigger hairs standing on the inner face
    [0.34, 0.5, 0.66].forEach(f => { const bx = f * L, by = s * 0.42 * W; line(ctx, bx, by, bx + 0.05 * L, by - s * 0.2 * W, '#7a2633', 2); dot(ctx, bx + 0.05 * L, by - s * 0.2 * W, '#7a2633', 1.8); });
    // the fringe of stiff teeth along the lip, pointing across the gap
    for (let k = 0; k < 9; k++) { const f = 0.22 + 0.78 * k / 8, bx = f * L; line(ctx, bx, 0, bx + 0.05 * L, -s * 0.3 * L, '#8fbf55', 2.4); } };
  const trap = (ctx, x, y, L, open, tilt = -0.35) => { const a = 0.02 + 0.5 * open, W = 0.42 * L;
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
    ctx.save(); ctx.rotate(a); lobe(ctx, L, W, false); ctx.restore();
    ctx.save(); ctx.rotate(-a); lobe(ctx, L, W, true); ctx.restore();
    circ(ctx, 0, 0, 0.07 * L, LEAF_D); ctx.restore(); };
  // the flat, winged leaf stalk that carries a trap, from the ground (gx, gy) to the hinge (x, y)
  const stalk = (ctx, gx, gy, x, y, w = 14) => { const mx = (gx + x) / 2 - 20, my = (gy + y) / 2;
    ctx.fillStyle = LEAF_L; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.quadraticCurveTo(mx - w, my, x, y); ctx.quadraticCurveTo(mx + w, my + w, gx + 4, gy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = LEAF; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx + 2, gy); ctx.quadraticCurveTo(mx, my + 4, x, y); ctx.stroke(); };
  // a small fly: body, head, two clear wings and six legs (no harm shown)
  const fly = (ctx, x, y, s, rot = 0, flap = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.strokeStyle = '#3b3f4c'; ctx.lineWidth = 1.4; [-1, 1].forEach(q => [-5, 0, 5].forEach(lx => { ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + q * 2 - 2, q * 9); ctx.lineTo(lx + q * 1 - 5, q * 12); ctx.stroke(); }));
    ctx.fillStyle = 'rgba(200,225,255,.75)'; ctx.strokeStyle = '#8aa1c1'; ctx.lineWidth = 1;
    [-1, 1].forEach(q => { ctx.beginPath(); ctx.ellipse(-2, q * (6 + 1.5 * flap), 9, 4.5, q * 0.5, 0, TAU); ctx.fill(); ctx.stroke(); });
    ctx.fillStyle = '#4a4f60'; ctx.beginPath(); ctx.ellipse(-6, 0, 8, 5, 0, 0, TAU); ctx.fill(); circ(ctx, 4, 0, 4.5, '#3b3f4c'); circ(ctx, 10, 0, 3.5, '#3b3f4c');
    dot(ctx, 11, -2, '#c0392b', 1.4); dot(ctx, 11, 2, '#c0392b', 1.4); ctx.restore(); };
  // an ant: three body parts and six legs
  const ant = (ctx, x, y, s, rot = 0, step = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = '#3b2a22'; ctx.lineWidth = 1.3;
    [-1, 1].forEach(q => [-3, 0, 3].forEach((lx, j) => { const sw = 2 * Math.sin(step + j * 2 + (q > 0 ? Math.PI : 0)); ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + sw, q * 6); ctx.lineTo(lx + sw - 1, q * 8); ctx.stroke(); }));
    ctx.fillStyle = '#4a2f24'; ctx.beginPath(); ctx.ellipse(-7, 0, 5, 3.4, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 2.2, 0, 0, TAU); ctx.fill(); circ(ctx, 5.5, 0, 2.8, '#4a2f24');
    line(ctx, 7.5, -1, 11, -4, '#3b2a22', 1); line(ctx, 7.5, 1, 11, 4, '#3b2a22', 1); ctx.restore(); };
  // bog ground: dark peat, moss tufts and a little water
  const MOSS = Array.from({ length: 26 }, (_, i) => [seed(i + 7), seed(i + 31), seed(i + 59)]);
  const bog = (ctx, x, gy, w, h) => { ctx.fillStyle = '#5b4a3a'; ctx.fillRect(x, gy, w, h); ctx.fillStyle = 'rgba(110,150,190,.55)'; ctx.beginPath(); ctx.ellipse(x + w * 0.78, gy + 30, 70, 10, 0, 0, TAU); ctx.fill();
    MOSS.forEach(([a, b, c]) => { ctx.fillStyle = c > 0.5 ? '#7fae4f' : '#93bf5e'; ctx.beginPath(); ctx.ellipse(x + a * w, gy + 2 + b * 10, 10 + 12 * c, 6 + 3 * b, 0, Math.PI, TAU); ctx.fill(); }); };

  /* ---- a touch-me-not (Mimosa) leaf part: a stalk (rachis) from (x, y) at angle ang with n pairs of leaflets ----
     fold(i) gives 0 (open) … 1 (folded) for pair i, counted from the base. */
  const pinna = (ctx, x, y, ang, len, n, fold, lf = 15) => { const ux = Math.cos(ang), uy = Math.sin(ang);
    line(ctx, x, y, x + ux * len, y + uy * len, LEAF_D, 3);
    for (let i = 0; i < n; i++) { const d = len * (0.1 + 0.88 * i / (n - 1)), px = x + ux * d, py = y + uy * d, f = ease(fold(i)), size = lf * (0.75 + 0.25 * Math.sin(Math.PI * (i + 1) / (n + 1)));
      [-1, 1].forEach(q => { const a = ang + q * (Math.PI / 2 - 0.15 - f * (Math.PI / 2 - 0.4)), cx = px + Math.cos(a) * size * 0.55, cy = py + Math.sin(a) * size * 0.55;
        ctx.fillStyle = f > 0.5 ? '#5aa04f' : LEAF_L; ctx.beginPath(); ctx.ellipse(cx, cy, size * 0.6, size * (0.24 - 0.1 * f), a, 0, TAU); ctx.fill(); ctx.strokeStyle = LEAF_D; ctx.lineWidth = 1; ctx.stroke(); }); } };
  const finger = (ctx, x, y, rot = 0.6) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#f1c7a5'; ctx.strokeStyle = '#c99a78'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.arc(0, 0, 9, Math.PI, 0, true); ctx.lineTo(9, -70); ctx.lineTo(-9, -70); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8ddd0'; ctx.beginPath(); ctx.ellipse(0, -4, 5, 7, 0, 0, TAU); ctx.fill(); ctx.restore(); };

  /* ---- a clock face that shades the seconds set on the slider (a full turn = M seconds) ---- */
  const clock = (ctx, x, y, R, v, M, labels) => { circ(ctx, x, y, R, '#fff', DARK, 3); const a0 = -Math.PI / 2, a1 = a0 + Math.max(0, Math.min(M, v)) / M * TAU;
    ctx.fillStyle = 'rgba(123,92,255,.22)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, R - 4, a0, a1); ctx.closePath(); ctx.fill();
    for (let k = 0; k < M; k++) { const a = a0 + k / M * TAU, bg = labels.includes(k); line(ctx, x + (R - (bg ? 14 : 7)) * Math.cos(a), y + (R - (bg ? 14 : 7)) * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a), DARK, bg ? 2.5 : 1.2); }
    labels.forEach(k => { const a = a0 + k / M * TAU; txt(ctx, String(k), x + (R - 28) * Math.cos(a), y + (R - 28) * Math.sin(a) + 6, SOFT, 15, 'center'); });
    line(ctx, x, y, x + (R - 18) * Math.cos(a1), y + (R - 18) * Math.sin(a1), VIO, 4); dot(ctx, x, y, VIO, 5); txt(ctx, 's', x, y + R + 24, SOFT, 15, 'center'); };

  /* ================= round pictures (choice rounds use x 20…505; slider rounds keep clear of the badge at x 700–920, y 90–186) ================= */
  const sky = (ctx, x, y, w, h, c0 = '#d6e9fb', c1 = '#eef6e6') => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); };

  // R1: a bog with three open traps; a magnifier shows the trigger hairs on one inner face; an ant wanders on the moss
  const r1 = ctx => { const t = now(); ctx.save(); U.rr(ctx, 24, 112, 480, 390, 16); ctx.clip(); sky(ctx, 24, 112, 480, 390); bog(ctx, 24, 420, 480, 90);
    [[110, 422, 150, 300, 70, -0.5], [250, 424, 270, 250, 92, -0.25], [400, 422, 380, 320, 60, -0.15]].forEach(([gx, gy, x, y, L, tl], i) => { const sw = 0.03 * Math.sin(t * 0.7 + i * 2);
      stalk(ctx, gx, gy, x, y); trap(ctx, x, y, L, 1, tl + sw); });
    const p = (t * 0.05) % 1, ax = 40 + p * 440; ant(ctx, ax, 446 + 3 * Math.sin(p * 20), 1.3, 0.1 * Math.sin(p * 30), t * 9);
    ctx.restore(); frame(ctx, 24, 112, 480, 390);
    // magnifier: the inner face of a lobe with its three trigger hairs
    const mx = 420, my = 190, R = 62; line(ctx, mx - R * 0.7, my + R * 0.7, 318, 262, '#9aa0b5', 2); circ(ctx, 312, 268, 12, null, '#9aa0b5', 2);
    ctx.save(); ctx.beginPath(); ctx.arc(mx, my, R, 0, TAU); ctx.fillStyle = TRAP_IN2; ctx.fill(); ctx.clip(); ctx.fillStyle = TRAP_IN; ctx.beginPath(); ctx.ellipse(mx, my + 30, 80, 50, 0, 0, TAU); ctx.fill();
    [-26, 0, 26].forEach((dx, i) => { const bend = 2 * Math.sin(t * 1.1 + i * 1.7); line(ctx, mx + dx, my + 30, mx + dx + 4 + bend, my - 24, '#7a2633', 3); dot(ctx, mx + dx + 4 + bend, my - 24, '#7a2633', 3.5); });
    ctx.restore(); circ(ctx, mx, my, R, null, '#6b5fa0', 5); };

  // R2: one big open trap and a time line with the two touches marked
  const r2 = ctx => { const t = now(); ctx.save(); U.rr(ctx, 24, 112, 480, 390, 16); ctx.clip(); sky(ctx, 24, 112, 480, 390); bog(ctx, 24, 380, 480, 130);
    stalk(ctx, 150, 382, 200, 280, 18); trap(ctx, 200, 280, 150, 1, -0.3 + 0.02 * Math.sin(t * 0.6));
    // the ant walks up and down the lower lip, back and forth (it does not stop anywhere special)
    const p = 0.5 - 0.5 * Math.cos(t * 0.5), a = -0.3 + 0.52, ax = 200 + Math.cos(a) * (40 + p * 95), ay = 280 + Math.sin(a) * (40 + p * 95) - 6;
    ant(ctx, ax, ay, 1.3, a + (Math.sin(t * 0.5) > 0 ? 0 : Math.PI), t * 8);
    ctx.restore(); frame(ctx, 24, 112, 480, 390);
    // time line: 0 … 30 s, touches at 0 s and 12 s
    const X = s => 60 + s * 13.5, Y = 456; line(ctx, X(0), Y, X(30) + 10, Y, '#ffffff', 6); line(ctx, X(0), Y, X(30) + 10, Y, DARK, 3);
    ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(X(30) + 18, Y); ctx.lineTo(X(30) + 6, Y - 7); ctx.lineTo(X(30) + 6, Y + 7); ctx.closePath(); ctx.fill();
    for (let s = 0; s <= 30; s += 5) line(ctx, X(s), Y - 6, X(s), Y + 6, DARK, 2);
    [[0, '0 s'], [12, '12 s']].forEach(([s, lab], i) => { const pr = 1 + 0.12 * Math.sin(t * 2 + i * Math.PI); circ(ctx, X(s), Y, 9 * pr, ORG, '#fff', 2.5); txt(ctx, lab, X(s), Y - 18, INK, 16, 'center'); }); };

  // R3: a trap snapping (in about 0.1 s) and an eye blinking (in about 0.3 s), each on its own loop; the slider fills a row of small traps
  const SNAP = 4.2, BLINK = 3.1;
  const trapOpen = t => { const q = ((t % SNAP) + SNAP) % SNAP; if (q < 1.6) return 1; if (q < 1.7) return 1 - (q - 1.6) / 0.1; if (q < 2.7) return 0; return ease((q - 2.7) / 1.5); };
  const lidClose = t => { const q = ((t % BLINK) + BLINK) % BLINK; if (q < 2.2) return 0; if (q < 2.35) return (q - 2.2) / 0.15; if (q < 2.5) return 1 - (q - 2.35) / 0.15; return 0; };
  const eye = (ctx, x, y, w, h, c) => { ctx.save(); ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y - h * 2, x + w, y); ctx.quadraticCurveTo(x, y + h * 2, x - w, y); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip(); circ(ctx, x, y, h * 0.95, '#5b8fd6'); circ(ctx, x, y, h * 0.45, '#1f2433'); dot(ctx, x - h * 0.3, y - h * 0.3, '#fff', h * 0.18);
    // the upper eyelid comes down by c (0 open … 1 shut)
    const ly = y - h * 1.2 + c * h * 2.4; ctx.fillStyle = '#f1c7a5'; ctx.fillRect(x - w, y - h * 2, 2 * w, ly - (y - h * 2)); line(ctx, x - w, ly, x + w, ly, '#c99a78', 2); ctx.restore();
    ctx.strokeStyle = '#6a4a3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y - h * 2, x + w, y); ctx.quadraticCurveTo(x, y + h * 2, x - w, y); ctx.stroke();
    ctx.strokeStyle = '#6a4a3a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - w * 0.9, y - h * 2.3); ctx.quadraticCurveTo(x, y - h * 3.1, x + w * 0.9, y - h * 2.2); ctx.stroke(); };
  const r3 = (ctx, v) => { const t = now(); panel(ctx, 30, 112, 300, 270, '#f2f8ec'); ctx.save(); U.rr(ctx, 30, 112, 300, 270, 16); ctx.clip(); bog(ctx, 30, 330, 300, 60);
    stalk(ctx, 120, 332, 150, 250, 14); trap(ctx, 150, 250, 120, trapOpen(t), -0.3);
    // a fly hovers in front of the trap and darts away whenever the trap shuts (it is never caught here)
    const o = trapOpen(t), fx = 250 + 18 * Math.sin(t * 1.3) + (1 - o) * 50, fy = 175 + 10 * Math.sin(t * 2.1) - (1 - o) * 30; fly(ctx, fx, fy, 1.1, 0.3 * Math.sin(t), Math.sin(t * 12));
    ctx.restore(); frame(ctx, 30, 112, 300, 270); txt(ctx, '0.1 s', 180, 410, VIO, 22, 'center');
    panel(ctx, 350, 200, 330, 182, '#fdf3ea'); eye(ctx, 515, 300, 95, 26, lidClose(t)); txt(ctx, '0.3 s', 515, 410, VIO, 22, 'center');
    // the slider value as a row of small traps (whole ones and a part of the last)
    const n = Math.max(0, Math.min(8, v)); for (let i = 0; i < 8; i++) { const x = 70 + i * 108, y = 470;
      ctx.save(); if (i + 1 > n) { ctx.beginPath(); ctx.rect(x - 40, y - 50, Math.max(0, n - i) * 90, 100); ctx.clip(); } trap(ctx, x - 26, y, 52, 0.15, -0.15); ctx.restore();
      ctx.strokeStyle = 'rgba(123,106,168,.35)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); U.rr(ctx, x - 40, y - 34, 90, 62, 10); ctx.stroke(); ctx.setLineDash([]); } };

  // R4: a shut trap with a small fly inside, still moving; the trap's signals ripple out calmly
  const r4 = ctx => { const t = now(); ctx.save(); U.rr(ctx, 24, 112, 480, 390, 16); ctx.clip(); sky(ctx, 24, 112, 480, 390); bog(ctx, 24, 420, 480, 90);
    const hx = 150, hy = 300, L = 200, tl = -0.25;
    stalk(ctx, 110, 422, hx, hy, 18);
    for (let k = 0; k < 3; k++) { const p = (t * 0.33 + k / 3) % 1; ctx.strokeStyle = 'rgba(240,170,40,' + (0.6 * (1 - p)).toFixed(2) + ')'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(hx + Math.cos(tl) * L * 0.5, hy + Math.sin(tl) * L * 0.5, 70 + p * 110, 0, TAU); ctx.stroke(); }
    // the fly sits in the slit between the lips; it wriggles a little
    const fxx = hx + Math.cos(tl) * L * 0.55, fyy = hy + Math.sin(tl) * L * 0.55; fly(ctx, fxx + 4 * Math.sin(t * 1.7), fyy + 2 * Math.sin(t * 2.3), 1.25, tl + 0.25 * Math.sin(t * 1.3), Math.sin(t * 5));
    trap(ctx, hx, hy, L, 0.06, tl);
    ctx.restore(); frame(ctx, 24, 112, 480, 390); };

  // R5: a touch-me-not sprig: a finger touches a tip and the leaflets fold pair by pair, then slowly open again
  const M5 = 12, PINNAE = [[-1.35, 175], [-1.0, 185], [-0.62, 170], [-0.25, 150]];
  const r5 = ctx => { const t = now(), p = ((t / M5) % 1 + 1) % 1; ctx.save(); U.rr(ctx, 24, 112, 480, 390, 16); ctx.clip(); sky(ctx, 24, 112, 480, 390, '#e6f1fb', '#f3f7ea');
    ctx.fillStyle = '#b07a52'; ctx.beginPath(); ctx.moveTo(60, 502); ctx.lineTo(80, 440); ctx.lineTo(200, 440); ctx.lineTo(220, 502); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#8f5f3c'; ctx.fillRect(72, 432, 136, 14);
    const bx = 140, by = 430, tx = 150, ty = 330; ctx.strokeStyle = LEAF_D; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + 4, by - 60, tx, ty); ctx.stroke();
    // the signal starts at the touched tip of the last pinna and spreads; each pair folds as the signal passes it
    const touch = 0.12, prog = (p - touch) / 0.33, back = p > 0.72 ? ease((p - 0.72) / 0.24) : 0;
    PINNAE.forEach(([ang, len], j) => { const delay = (PINNAE.length - 1 - j) * 0.22; pinna(ctx, tx, ty, ang, len, 9, i => { const pos = (8 - i) / 8 * 0.6 + delay; return p < touch ? 0 : Math.min(1, Math.max(0, (prog * 1.6 - pos) / 0.18)) * (1 - back); }, 16); });
    // the finger moves in, touches the tip of the right-hand pinna, and moves away
    const [a3, l3] = PINNAE[3], ex = tx + Math.cos(a3) * l3, ey = ty + Math.sin(a3) * l3, near = p < touch ? ease(p / touch) : p < 0.2 ? 1 : 1 - ease((p - 0.2) / 0.1);
    finger(ctx, ex + 10 + (1 - near) * 60, ey - 8 - (1 - near) * 50, 0.9);
    ctx.restore(); frame(ctx, 24, 112, 480, 390); };

  // R6: one Mimosa leaf stalk on a ruler; neutral pulses flow along it; the clock shows the slider's seconds
  const r6 = (ctx, v) => { const t = now(), x0 = 70, x1 = 610, y = 280; panel(ctx, 30, 196, 640, 270, '#f4f8ef');
    pinna(ctx, x0, y, 0, x1 - x0, 15, () => 0, 26);
    ctx.save(); ctx.strokeStyle = 'rgba(240,160,40,.9)'; ctx.lineWidth = 5; ctx.setLineDash([10, 26]); ctx.lineDashOffset = -t * 24; line(ctx, x0, y, x1, y, 'rgba(240,160,40,.9)', 5); ctx.restore(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    finger(ctx, x0 - 6, y - 10 + 3 * Math.sin(t * 0.9), -0.5);
    // ruler under the stalk: 15 cm
    const ry = 380, cm = (x1 - x0) / 15; ctx.fillStyle = '#f7e7b5'; ctx.fillRect(x0 - 10, ry, x1 - x0 + 20, 44); ctx.strokeStyle = '#b8984a'; ctx.lineWidth = 2; ctx.strokeRect(x0 - 10, ry, x1 - x0 + 20, 44);
    for (let k = 0; k <= 15; k++) line(ctx, x0 + k * cm, ry, x0 + k * cm, ry + (k % 5 ? 10 : 18), '#7a6230', 2);
    txt(ctx, '0', x0, ry + 38, INK, 15, 'center'); txt(ctx, '15 cm', x1, ry + 38, INK, 15, 'center');
    clock(ctx, 812, 360, 92, v, 30, [0, 10, 20]); };

  // R7: the Sun crosses the sky; a young sunflower turns its bud after it by day and swings back east at night
  const M7 = 14;
  const r7 = ctx => { const t = now(), p = ((t / M7) % 1 + 1) % 1, day = p < 0.7, th = day ? Math.PI * (1 - p / 0.7) : 0, night = day ? 0 : Math.sin(Math.PI * (p - 0.7) / 0.3);
    const face = day ? Math.cos(th) : Math.cos(Math.PI * ease((p - 0.7) / 0.3));   // −1 east (left) … +1 west (right)
    ctx.save(); U.rr(ctx, 24, 112, 480, 390, 16); ctx.clip(); sky(ctx, 24, 112, 480, 390, '#bfdcf7', '#f6e9cf');
    const cx = 264, gy = 430, R = 230; if (day) { const sx = cx + R * Math.cos(th), sy = gy - R * Math.sin(th) * 0.95; circ(ctx, sx, sy, 26, '#ffd36a', '#f2b544', 2);
      for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + t * 0.2; line(ctx, sx + 33 * Math.cos(a), sy + 33 * Math.sin(a), sx + 45 * Math.cos(a), sy + 45 * Math.sin(a), 'rgba(242,181,68,.8)', 3); } }
    ctx.setLineDash([5, 8]); ctx.strokeStyle = 'rgba(200,150,60,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, gy, R, R * 0.95, 0, Math.PI, TAU); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#86b866'; ctx.fillRect(24, gy, 480, 80); ctx.fillStyle = '#6d9e52'; ctx.fillRect(24, gy + 40, 480, 40);
    // stem bends a little towards where the bud faces; two leaves
    const hx = cx + face * 26, hy = 250; ctx.strokeStyle = LEAF_D; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(cx, gy + 6); ctx.quadraticCurveTo(cx - face * 4, 330, hx, hy); ctx.stroke();
    [[-1, 370], [1, 336]].forEach(([q, ly]) => { ctx.fillStyle = LEAF; ctx.beginPath(); ctx.ellipse(cx + q * 36, ly, 34, 14, q * -0.4, 0, TAU); ctx.fill(); line(ctx, cx, ly + 6, cx + q * 62, ly - q * 6 * 0, LEAF_D, 2); });
    // the bud: a ring of petals around a dark centre, squashed and shifted to show which way it faces
    const sq = 0.45 + 0.55 * (1 - Math.abs(face) * 0.75), off = face * 14;
    for (let k = 0; k < 14; k++) { const a = k * TAU / 14; ctx.fillStyle = '#f6c431'; ctx.beginPath(); ctx.ellipse(hx + off * 0.6 + Math.cos(a) * 30 * sq, hy + Math.sin(a) * 30, 11 * sq + 2, 6, a, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#7a8f3c'; ctx.beginPath(); ctx.ellipse(hx - face * 8, hy, 26 * (1 - sq * 0.6) + 4, 26, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#6a4423'; ctx.beginPath(); ctx.ellipse(hx + off, hy, 21 * sq, 21, 0, 0, TAU); ctx.fill();
    for (let k = 0; k < 10; k++) dot(ctx, hx + off + (seed(k + 3) - 0.5) * 26 * sq, hy + (seed(k + 13) - 0.5) * 26, '#8a5a2e', 2);
    // night: the sky darkens gently and a few stars appear
    if (night > 0) { ctx.fillStyle = 'rgba(20,30,70,' + (0.5 * night).toFixed(2) + ')'; ctx.fillRect(24, 112, 480, 390); for (let k = 0; k < 10; k++) dot(ctx, 40 + seed(k + 50) * 440, 130 + seed(k + 70) * 160, 'rgba(255,255,255,' + (0.8 * night).toFixed(2) + ')', 2); }
    ctx.restore(); frame(ctx, 24, 112, 480, 390); };

  // R8: a day in the bog: raindrops, a drifting seed and dust specks pass the open trap; a fly buzzes about
  const DROPS = Array.from({ length: 14 }, (_, i) => [seed(i + 200), seed(i + 230), seed(i + 260)]);
  const SPECKS = Array.from({ length: 12 }, (_, i) => [seed(i + 400), seed(i + 430)]);
  const r8 = ctx => { const t = now(); ctx.save(); U.rr(ctx, 24, 112, 480, 390, 16); ctx.clip(); sky(ctx, 24, 112, 480, 390, '#c9d8ea', '#eef3e6'); bog(ctx, 24, 420, 480, 90);
    ctx.fillStyle = '#e7ecf3'; [[110, 150], [300, 140], [430, 165]].forEach(([x, y], i) => { const dx = 8 * Math.sin(t * 0.2 + i); ctx.beginPath(); ctx.ellipse(x + dx, y, 60, 20, 0, 0, TAU); ctx.ellipse(x + dx + 30, y - 10, 36, 18, 0, 0, TAU); ctx.fill(); });
    stalk(ctx, 200, 422, 230, 310, 16); trap(ctx, 230, 310, 140, 1, -0.3 + 0.02 * Math.sin(t * 0.5));
    DROPS.forEach(([a, b, c]) => { const p = (t * (0.35 + 0.2 * c) + b) % 1, x = 40 + a * 450, y = 170 + p * 250; ctx.strokeStyle = 'rgba(80,130,200,.65)'; ctx.lineWidth = 2; line(ctx, x, y, x - 2, y + 12, 'rgba(80,130,200,.65)', 2); });
    SPECKS.forEach(([a, b], i) => { const x = 40 + ((a * 450 + t * 12) % 450), y = 200 + b * 200 + 10 * Math.sin(t * 0.6 + i); dot(ctx, x, y, 'rgba(120,100,80,.6)', 2); });
    // a fluffy seed drifts across
    const sp = (t * 0.06) % 1, sx = 30 + sp * 470, sy = 200 + 40 * Math.sin(sp * 6); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 1.2; for (let k = 0; k < 10; k++) { const a = -Math.PI + k * Math.PI / 9; line(ctx, sx, sy, sx + 12 * Math.cos(a), sy + 12 * Math.sin(a) , 'rgba(255,255,255,.95)', 1.2); } line(ctx, sx, sy, sx, sy + 12, '#8a7a60', 1.5); dot(ctx, sx, sy + 13, '#6b5a40', 2.5);
    fly(ctx, 380 + 40 * Math.sin(t * 0.7), 260 + 25 * Math.sin(t * 1.1), 1, Math.PI + 0.3 * Math.sin(t * 0.7), Math.sin(t * 12));
    ctx.restore(); frame(ctx, 24, 112, 480, 390); };

  /* ================= H133 · Moving plants ================= */
  G('ms-life')('H133', 'msplantmove', '🌿', 'Moving Plants', 'Plant Movement: Touch, Turgor and Growth',
    'Plants have no muscles and no nerves, yet many of them move. Some moves are quick enough to watch, like a trap snapping or a leaf folding; others take hours. A plant can sense touch, light and gravity, and it answers with a movement that helps it survive. You can time these moves with a stopwatch and a ruler, just like the motion of a car: speed = distance ÷ time. The central idea: <b>plants move without muscles</b>. A <b>touch sets off an electrical signal</b>, and special cells then change their <b>water pressure (turgor)</b> or their <b>shape</b>. A Venus flytrap in a nutrient-poor bog shuts its two lobes when its trigger hairs are touched twice within about 20 seconds, and catches insects for the nitrogen its soil lacks. A touch-me-not (Mimosa) in a garden folds its leaflets pair by pair when touched, and slowly opens them again. A young sunflower follows the Sun across the sky by <b>growing</b> faster on one side of its stem.',
    'speed = distance ÷ time      time = distance ÷ speed      times faster = slower time ÷ faster time',
    'Ask what the plant gains or risks with each move. For a signal along a stalk use time = distance ÷ speed, and to compare two moves divide the slower time by the faster time.',
    'If you can find a touch-me-not (Mimosa) plant, gently touch the tip of one leaf and use a phone stopwatch to time how long the folding takes to travel down the leaf, then how long the leaf takes to open again. Do not poke a flytrap for fun: every snap uses up some of its energy.',
    [ chp('Two touches', 'A <b>Venus flytrap</b> shuts only if its <b>trigger hairs</b> are touched <b>twice</b> within about <b>20 s</b>. One touch is not enough. Why is this a good rule for the plant?', ['A single touch makes no signal at all', 'So a raindrop or speck won\'t waste a snap', 'Its muscles need two pushes before closing', 'The first touch only wakes the plant up'], 2,
        'Each touch does make a small electrical signal, but the trap waits for a second one. A raindrop or a speck of dust usually touches only once, so the trap does not waste a snap; a live insect walking about soon touches a hair again.', r1),
      chp('Is it a meal?', 'An ant brushes one trigger hair at <b>0 s</b> and another trigger hair at <b>12 s</b>. The rule is two touches within about <b>20 s</b>. Does the trap close?', ['No: both touches must hit the same hair', 'No: the touches had to be at once', 'Only after a third touch within 20 s', 'Yes: 12 s is less than about 20 s'], 4,
        'The second touch came 12 − 0 = 12 s after the first, which is less than about 20 s, so the trap snaps shut. The two touches may be on the same hair or on different hairs.', r2),
      pic('Faster than a blink', 'A Venus flytrap snaps shut in about <b>0.1 s</b>. A blink of your eye takes about <b>0.3 s</b>. How many times faster than a blink is the snap?', 3, [1, 8, 0.5, 'times faster'],
        'times faster = slower time ÷ faster time = 0.3 ÷ 0.1 = 3. The trap shuts 3 times faster than you can blink, too fast for most insects to escape.', r3),
      chp('Wait before eating', 'The trap has shut on a small insect. Only after the insect touches the trigger hairs about <b>five more times</b> does the trap seal tight and start to digest. Why wait for those extra touches?', ['They warm the trap up so its juices work', 'They squeeze the insect into small pieces', 'They prove that live prey is trapped inside', 'They tell the roots to send up more water'], 3,
        'Only living prey keeps moving. Counting about five more touches tells the trap that its catch is alive and food, so it does not waste digestive juices on a raindrop, a seed or a dead leaf.', r4),
      chp('Touch-me-not', 'Touch the tip of a <b>touch-me-not (Mimosa)</b> leaf and its leaflets fold up <b>pair by pair</b> within seconds. The plant has no muscles. What makes each leaflet fold?', ['Tiny muscles in the leaf stalk pull it', 'The leaflet dries out in the sunlight', 'The leaflet grows faster on one side', 'Cells at its base quickly lose water'], 4,
        'The touch sends an electrical signal along the leaf. Special cells at the base of each leaflet let water out, lose their pressure (turgor) and go limp, so the leaflet folds. When the cells fill with water again, the leaf slowly opens.', r5),
      pic('Signal on the move', 'In a <b>Mimosa</b> leaf, the fold signal travels along the stalk at about <b>1 cm</b> per second. The stalk is <b>15 cm</b> long. How many seconds does the signal take to reach the far end?', 15, [0, 30, 1, 'signal time (s)'],
        'time = distance ÷ speed = 15 cm ÷ 1 cm/s = 15 s. That is why the leaflets fold one pair after another and not all at once.', r6),
      chp('Follow the Sun', 'A <b>young sunflower</b> faces east at sunrise and turns its bud to follow the Sun to the west during the day; at night it swings back to face east. How does its stem bend?', ['Cells at a joint lose water, like Mimosa', 'The stem\'s east side grows faster by day', 'Tiny muscles in the stem pull on it', 'The wind pushes the bud round each day'], 2,
        'Sunflowers turn by growth, not turgor: by day the east side of the stem grows faster, so the stem bends west after the Sun; at night the west side grows faster and it swings back. Fully grown sunflowers stop turning and stay facing east.', r7),
      chp('Not for everything', 'During one day, a raindrop, a falling seed and a speck of dust all brush the trap\'s hairs. Why doesn\'t a Venus flytrap snap at <b>everything</b> that touches it?', ['Snapping too often would tire out its muscles', 'It cannot feel anything lighter than a large fly', 'A snap costs energy; traps reopen only a few times', 'Its trigger hairs can only sense things at night'], 3,
        'Each snap uses a lot of the plant\'s energy, reopening takes many hours, and a trap can close only a few times before it dies off. Snapping at rain or dust would waste all that and catch no food.', r8) ]);
})();
