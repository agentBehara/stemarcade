/* ================= HIGH SCHOOL · Chemistry · Bonds to properties (syllabus topic H162) =================
   Why metals and ionic compounds behave as they do: positive ions in a sea of delocalised electrons (metals) and a
   lattice of + and − ions (ionic compounds), drawn as original particle diagrams that vibrate and drift calmly.
   Eight rounds: why a copper wire conducts, why salt conducts only molten or dissolved, why salt shatters but a metal
   bends (all asked before any picture acts them out), the length of wire drawn from 1 cm³ of copper, the thickness of
   gold leaf, the heat to warm an aluminium pan, the salt that dissolves in 250 g of water, and the metal that breaks the rules.
   Exam level only: no lab procedures. Placed in the Chemical Bonding section. Topic notes come from topics-hsbondprop.js. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Class 10 · Metals, Ionic Compounds & Their Properties';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);

  /* ---- drawing helpers ---- */
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2;
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const txt = (ctx, s, x, y, col = INK, size = 17, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  // a translated caption that shrinks to fit maxW
  const cap = (ctx, key, x, y, col = SOFT, size = 17, align = 'center', maxW = 200) => { const s = T(key); txt(ctx, s, x, y, col, fitSize(ctx, s, maxW, size, 11), align); };
  const CU = '#c8742c', AU = '#e2ad1f', AL = '#7c879e', NA = '#9b7be8', CL = '#4fb878', EL = '#2f6fd6', SEA = 'rgba(96,150,240,.2)', GLASS = '#8fa3c0';
  // fixed pseudo-random numbers (no Math.random inside a draw)
  const hsh = k => { const s = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
  // thermal vibration of particle k about its site
  const jig = (k, A = 2) => [A * Math.sin(now() * 5.1 + k * 1.7), A * Math.sin(now() * 4.3 + k * 2.9)];
  // a free electron wandering about its start point with no drift in any direction
  const wander = (k, A) => { const t = now(); return [A * (0.7 * Math.sin(0.9 * t + k * 1.3) + 0.3 * Math.sin(2.1 * t + k * 2.7)), A * (0.7 * Math.cos(0.8 * t + k * 1.9) + 0.3 * Math.sin(1.7 * t + k * 0.6))]; };
  // a shaded ion with its sign
  const ion = (ctx, x, y, R, col, sign) => { const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.35, R * 0.1, x, y, R);
    g.addColorStop(0, '#fff'); g.addColorStop(0.4, col); g.addColorStop(1, col); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,30,80,.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    if (sign && R >= 6) { const d = R * 0.42; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1.6, R * 0.16); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - d, y); ctx.lineTo(x + d, y);
      if (sign === '+') { ctx.moveTo(x, y - d); ctx.lineTo(x, y + d); } ctx.stroke(); ctx.lineCap = 'butt'; } };
  const elec = (ctx, x, y) => dot(ctx, x, y, EL, 3.4);
  // a patch of metal: rows of + ions in a sea of electrons, inside the rectangle (x, y, w, h)
  // amp: ion vibration (px); nE electrons wander about fixed seeded spots
  const metal = (ctx, x, y, w, h, gap, R, col, amp = 1.8, nE = 30, seed = 0) => {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = SEA; ctx.fillRect(x, y, w, h);
    const nx = Math.floor(w / gap), ny = Math.floor(h / gap), ox = x + (w - (nx - 1) * gap) / 2, oy = y + (h - (ny - 1) * gap) / 2; let k = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [dx, dy] = jig(k++ + seed, amp); ion(ctx, ox + i * gap + dx, oy + j * gap + dy, R, col, '+'); }
    let e = 0; for (let j = -1; j < ny; j++) for (let i = -1; i < nx; i++) { if (nE < 0 && hsh(e + seed + 90) < 0.3) { e++; continue; } const [dx, dy] = wander(e + seed, gap * 0.38);
      elec(ctx, ox + (i + 0.5 + 0.5 * (hsh(e + seed) - 0.5)) * gap + dx, oy + (j + 0.5 + 0.5 * (hsh(e + seed + 50) - 0.5)) * gap + dy); e++; }
    ctx.restore(); };
  // a block of Na⁺/Cl⁻ in a lattice, top-left ion at (x, y)
  const lattice = (ctx, x, y, nx, ny, gap, rn, rc, amp = 1.8, seed = 0) => { let k = 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const [dx, dy] = jig(k++ + seed, amp), na = (i + j) % 2 === 0;
      ion(ctx, x + i * gap + dx, y + j * gap + dy, na ? rn : rc, na ? NA : CL, na ? '+' : '−'); } };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), h = 11; line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const lamp = (ctx, x, y, on, r = 16) => { if (on) { const a = 0.45 + 0.08 * Math.sin(now() * 1.3); ctx.fillStyle = 'rgba(255,214,90,' + a.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(x, y, r * 1.9, 0, TAU); ctx.fill(); }
    ctx.fillStyle = on ? '#fff3c4' : '#eef0f5'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    const d = r * 0.65; line(ctx, x - d, y - d, x + d, y + d, INK, 2); line(ctx, x + d, y - d, x - d, y + d, INK, 2); };
  // a cell (long plate = +) on a vertical wire at (x, y)
  const cell = (ctx, x, y) => { ctx.fillStyle = '#fff'; ctx.fillRect(x - 20, y - 9, 40, 18); line(ctx, x - 18, y - 7, x + 18, y - 7, INK, 3); line(ctx, x - 9, y + 7, x + 9, y + 7, INK, 6); };
  const path = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const flow = (ctx, pts, col, speed) => { ctx.setLineDash([7, 11]); ctx.lineDashOffset = -now() * speed; path(ctx, pts, col, 2.5); ctx.setLineDash([]); ctx.lineDashOffset = 0; };
  const legend = (ctx, x, y) => { ion(ctx, x, y, 9, NA, '+'); txt(ctx, 'Na⁺', x + 16, y + 6, INK, 16); ion(ctx, x + 84, y, 12, CL, '−'); txt(ctx, 'Cl⁻', x + 102, y + 6, INK, 16); };

  // a four-way choice with a picture on the left; long options shrink, then wrap onto two lines
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: a cell lights a lamp through a copper wire; the magnifier shows the metal: + ions vibrate in place, electrons wander (no drift shown)
  const wireCircuit = ctx => { const loop = [[70, 178], [70, 140], [440, 140], [440, 240], [70, 240], [70, 192]];
    path(ctx, loop, INK, 2.5); flow(ctx, [[70, 178], [70, 140], [440, 140], [440, 240], [70, 240], [70, 192]], '#f0a640', 22);
    path(ctx, [[170, 240], [330, 240]], CU, 10); lamp(ctx, 440, 190, true); cell(ctx, 70, 185); txt(ctx, '+', 96, 176, RED, 18); txt(ctx, '−', 96, 206, BLU, 20);
    cap(ctx, 'copper wire', 250, 228, CU, 17, 'center', 300);
    const cx = 250, cy = 388, R = 112; line(ctx, 170, 246, cx - R * 0.8, cy - R * 0.6, '#9aa0b5', 1.5); line(ctx, 330, 246, cx + R * 0.8, cy - R * 0.6, '#9aa0b5', 1.5);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    metal(ctx, cx - R, cy - R, 2 * R, 2 * R, 44, 14, CU, 1.8, 30, 3); ctx.restore();
    ctx.strokeStyle = CU; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    ion(ctx, 40, 440, 12, CU, '+'); txt(ctx, 'Cu²⁺', 58, 446, INK, 16); elec(ctx, 40, 478); txt(ctx, 'e⁻', 58, 484, INK, 16); };

  // R2: the same salt three ways; every ion only jiggles the same small amount, the lamps follow what the question states
  const SPOTS = []; for (let k = 0; k < 16; k++) SPOTS.push([((k % 4) + 0.5 + 0.55 * (hsh(k + 7) - 0.5)) / 4, (Math.floor(k / 4) + 0.5 + 0.55 * (hsh(k + 31) - 0.5)) / 4]);
  const WSP = []; for (let k = 0; k < 16; k++) WSP.push([0.05 + 0.9 * hsh(k + 91), 0.05 + 0.9 * hsh(k + 123)]);
  const saltThree = ctx => { [['solid salt', 0], ['molten salt', 1], ['salt solution', 2]].forEach(([key, n]) => {
    const x0 = 22 + n * 160, cx = x0 + 72, top = 290, bot = 420, ex = 34;
    // circuit: electrode, up to the lamp, across to the cell, down to the other electrode
    path(ctx, [[cx - ex, 215], [cx - ex, 160], [cx - 16, 160]], INK, 2.5); path(ctx, [[cx + 16, 160], [cx + ex, 160], [cx + ex, 215]], INK, 2.5); cell(ctx, cx + ex, 196);
    lamp(ctx, cx, 160, n > 0, 14);
    // container and contents
    if (n === 1) { ctx.fillStyle = 'rgba(245,160,70,.28)'; ctx.fillRect(x0 + 6, top + 10, 132, bot - top - 10); }
    if (n === 2) { ctx.fillStyle = 'rgba(110,170,240,.25)'; ctx.fillRect(x0 + 6, top + 10, 132, bot - top - 10); }
    ctx.fillStyle = '#7d8496'; [[cx - ex, 0], [cx + ex, 1]].forEach(([x]) => { ctx.fillRect(x - 4, 215, 8, bot - 230); });
    if (n === 0) lattice(ctx, x0 + 22, top + 26, 5, 4, 25, 8, 11, 1.6, n * 40);
    else { if (n === 2) WSP.forEach(([u, w], k) => { const [dx, dy] = jig(k + 200, 1.6); dot(ctx, x0 + 10 + u * 124 + dx, top + 16 + w * 108 + dy, '#7fb2ea', 3.2); });
      SPOTS.forEach(([u, w], k) => { const [dx, dy] = jig(k + n * 40, 1.6), na = k % 2 === 0; ion(ctx, x0 + 16 + u * 112 + dx, top + 22 + w * 96 + dy, na ? 8 : 11, na ? NA : CL, na ? '+' : '−'); }); }
    ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + 4, top - 10); ctx.lineTo(x0 + 4, bot); ctx.lineTo(x0 + 140, bot); ctx.lineTo(x0 + 140, top - 10); ctx.stroke();
    cap(ctx, key, cx, bot + 30, INK, 17, 'center', 150); });
    legend(ctx, 150, 490); };

  // R3: a salt crystal and a copper block, each under a resting hammer; nothing is struck
  const hammer = (ctx, x, y) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35); ctx.fillStyle = '#b07a46'; U.rr(ctx, -6, -6, 12, 92, 5); ctx.fill();
    ctx.fillStyle = '#5d6475'; U.rr(ctx, -34, -26, 68, 30, 6); ctx.fill(); ctx.restore(); };
  const twoBlocks = ctx => { hammer(ctx, 150, 168); hammer(ctx, 380, 168);
    ctx.fillStyle = '#f6f4fb'; ctx.fillRect(40, 232, 220, 210); lattice(ctx, 60, 252, 7, 6, 30, 10, 13, 1.6, 0);
    ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.strokeRect(40, 232, 220, 210);
    metal(ctx, 285, 232, 200, 210, 34, 13, CU, 1.6, 26, 60); ctx.strokeStyle = CU; ctx.lineWidth = 2; ctx.strokeRect(285, 232, 200, 210);
    cap(ctx, 'salt crystal', 150, 470, INK, 18, 'center', 220); cap(ctx, 'copper block', 385, 470, CU, 18, 'center', 200);
    legend(ctx, 60, 500); ion(ctx, 300, 494, 9, CU, '+'); txt(ctx, 'Cu²⁺', 314, 500, INK, 15); elec(ctx, 372, 494); txt(ctx, 'e⁻', 382, 500, INK, 15); };

  // R4: a copper cube is pulled through a die into wire; the wire laid out along the scale has the length set on the slider
  const drawWire = (ctx, v) => {
    // the cube, in a simple 3-D view
    const cx = 70, cy = 170, s = 70, d = 26; ctx.fillStyle = '#e6a066'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + d, cy - d * 0.7); ctx.lineTo(cx + s + d, cy - d * 0.7); ctx.lineTo(cx + s, cy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a95e22'; ctx.beginPath(); ctx.moveTo(cx + s, cy); ctx.lineTo(cx + s + d, cy - d * 0.7); ctx.lineTo(cx + s + d, cy + s - d * 0.7); ctx.lineTo(cx + s, cy + s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = CU; ctx.fillRect(cx, cy, s, s);
    txt(ctx, '1 cm³ = 1000 mm³', cx - 8, cy + s + 30, INK, 17);
    // the die: a hard block with a small hole; wire leaves it moving steadily to the right
    arrow(ctx, 180, 205, 250, 205, SOFT, 3);
    ctx.fillStyle = '#6b7184'; U.rr(ctx, 262, 150, 34, 110, 6); ctx.fill(); dot(ctx, 279, 205, '#2f3445', 4);
    line(ctx, 296, 205, 660, 205, CU, 4); ctx.setLineDash([10, 14]); ctx.lineDashOffset = -now() * 30; line(ctx, 296, 205, 660, 205, '#f6c79a', 2); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    // cross-section of the wire
    ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(360, 285, 26, 0, TAU); ctx.stroke(); line(ctx, 360, 207, 360, 259, '#9aa0b5', 1.5);
    dot(ctx, 360, 285, CU, 9); txt(ctx, 'A = 0.01 mm²', 300, 336, INK, 17);
    // inside the wire: layers of ions slide past each other while the electron sea holds them
    const ix = 500, iy = 238, iw = 200, ih = 112; line(ctx, 560, 207, ix + iw / 2, iy, '#9aa0b5', 1.5);
    ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(ix, iy, iw, ih); ctx.fillStyle = SEA; ctx.fillRect(ix, iy, iw, ih);
    for (let j = 0; j < 4; j++) { const sh = (j - 1.5) * 9 * Math.sin(now() * TAU / 5); for (let i = -1; i < 8; i++) ion(ctx, ix + 14 + i * 28 + sh + (j % 2) * 14, iy + 17 + j * 26, 11, CU, '+'); }
    for (let k = 0; k < 18; k++) { const [dx, dy] = wander(k + 700, 10); elec(ctx, ix + 10 + hsh(k + 710) * (iw - 20) + dx, iy + 8 + hsh(k + 730) * (ih - 16) + dy); }
    ctx.restore(); ctx.strokeStyle = CU; ctx.lineWidth = 2; ctx.strokeRect(ix, iy, iw, ih);
    // the wire laid out along a scale in metres
    const X = m => 70 + m / 200 * 820, y = 420, L = Math.max(0, Math.min(200, v));
    line(ctx, X(0), y, X(200), y, '#5b4a8a', 3);
    for (let m = 0; m <= 200; m += 25) { const major = m % 50 === 0; line(ctx, X(m), y - (major ? 9 : 5), X(m), y + (major ? 9 : 5), '#5b4a8a', 2); if (major) txt(ctx, m + ' m', X(m), y + 32, SOFT, 15, 'center'); }
    if (L > 0) { line(ctx, X(0), y - 18, X(L), y - 18, CU, 5); dot(ctx, X(L), y - 18, '#a95e22', 6); }
    dot(ctx, X(0), y - 18, '#a95e22', 6); };

  // R5: a hammer beats a gold lump on an anvil; the 1 m² leaf lets more light through the thinner it is; a bar shows the thickness set
  const goldLeaf = (ctx, v) => { const t = now(), th = Math.max(0, Math.min(500, v));
    txt(ctx, 'm = 1.93 g', 40, 160, INK, 18); txt(ctx, 'ρ = 19.3 g/cm³', 40, 190, INK, 18);
    // anvil and lump
    ctx.fillStyle = '#5d6475'; ctx.beginPath(); ctx.moveTo(50, 380); ctx.lineTo(210, 380); ctx.lineTo(190, 400); ctx.lineTo(160, 400); ctx.lineTo(160, 450); ctx.lineTo(100, 450); ctx.lineTo(100, 400); ctx.lineTo(70, 400); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4a5060'; ctx.fillRect(80, 450, 100, 14);
    ctx.fillStyle = AU; ctx.beginPath(); ctx.ellipse(130, 374, 26, 7, 0, 0, TAU); ctx.fill();
    // the hammer swings about its grip, striking the lump once every 1.6 s
    const a = -0.12 + 0.82 * (0.5 + 0.5 * Math.cos(t * TAU / 1.6)); ctx.save(); ctx.translate(250, 330); ctx.rotate(a);
    ctx.fillStyle = '#b07a46'; U.rr(ctx, -110, -5, 112, 10, 4); ctx.fill(); ctx.fillStyle = '#9aa1b2'; U.rr(ctx, -136, -28, 30, 44, 6); ctx.fill(); ctx.restore();
    // the leaf: 1 m by 1 m, seen at a slant
    const P = [[300, 380], [600, 380], [670, 250], [370, 250]], alpha = 0.18 + 0.72 * th / 500;
    ctx.fillStyle = '#e8eef8'; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
    for (let k = 0; k < 5; k++) line(ctx, 330 + k * 60, 390, 400 + k * 60, 240, '#c3c8d6', 2);
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = AU; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip();
    const sx = 260 + ((t / 5) % 1) * 520; ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.moveTo(sx, 390); ctx.lineTo(sx + 40, 390); ctx.lineTo(sx + 110, 240); ctx.lineTo(sx + 70, 240); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#a07c10'; ctx.lineWidth = 2; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.stroke();
    txt(ctx, '1 m', 450, 408, INK, 17, 'center'); txt(ctx, '1 m', 652, 326, INK, 17); txt(ctx, '1 m² = 10 000 cm²', 485, 450, INK, 17, 'center');
    // thickness scale in nm
    const Y = n => 470 - n / 500 * 240, bx = 800;
    line(ctx, bx - 30, Y(0), bx - 30, Y(500), '#5b4a8a', 2.5);
    for (let n = 0; n <= 500; n += 100) { line(ctx, bx - 36, Y(n), bx - 24, Y(n), '#5b4a8a', 2); txt(ctx, String(n), bx - 42, Y(n) + 5, SOFT, 14, 'right'); }
    ctx.fillStyle = AU; if (th > 0) ctx.fillRect(bx - 14, Y(th), 60, Y(0) - Y(th)); ctx.strokeStyle = '#a07c10'; ctx.lineWidth = 2; ctx.strokeRect(bx - 14, Y(500), 60, Y(0) - Y(500));
    txt(ctx, 'nm', bx + 16, Y(0) + 26, SOFT, 15, 'center'); };

  // R6: an aluminium pan on a flame; in the magnifier the ions vibrate harder the more heat is set
  const panHeat = (ctx, v) => { const t = now(), q = Math.max(0, Math.min(200, v)) / 200;
    // flame (soft, slow flicker)
    for (let k = 0; k < 5; k++) { const fx = 160 + k * 28, h = 30 + 8 * Math.sin(t * 2.4 + k * 1.3); ctx.fillStyle = 'rgba(80,130,235,.75)'; ctx.beginPath(); ctx.moveTo(fx - 10, 420); ctx.quadraticCurveTo(fx - 8, 420 - h * 0.6, fx, 420 - h); ctx.quadraticCurveTo(fx + 8, 420 - h * 0.6, fx + 10, 420); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#3f4456'; ctx.fillRect(130, 420, 170, 12); ctx.fillRect(110, 432, 210, 30);
    // pan
    ctx.fillStyle = '#c9ced9'; ctx.beginPath(); ctx.moveTo(110, 310); ctx.lineTo(320, 310); ctx.lineTo(310, 378); ctx.lineTo(120, 378); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = AL; ctx.fillRect(118, 372, 194, 8); ctx.fillStyle = '#3f4456'; U.rr(ctx, 318, 312, 130, 12, 6); ctx.fill();
    // heat rising into the pan base
    for (let k = 0; k < 4; k++) { const hx = 165 + k * 34, p = (t * 0.5 + k * 0.27) % 1, hy = 410 - p * 26; ctx.globalAlpha = 1 - p; arrow(ctx, hx, hy + 12, hx, hy - 4, ORG, 2.5); ctx.globalAlpha = 1; }
    txt(ctx, 'm = 1 kg', 360, 160, INK, 18); txt(ctx, 'c = 900 J/kg°C', 360, 190, INK, 18);
    // thermometer: start and end temperatures from the question
    const tx = 60, Yt = c => 440 - c * 1.6; ctx.fillStyle = '#fff'; U.rr(ctx, tx - 8, 230, 16, 214, 8); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    dot(ctx, tx, 452, RED, 13); ctx.fillStyle = RED; ctx.fillRect(tx - 3.5, Yt(20), 7, 452 - Yt(20));
    [20, 120].forEach(c => { line(ctx, tx + 8, Yt(c), tx + 16, Yt(c), '#5d6475', 2); txt(ctx, c + ' °C', tx + 20, Yt(c) + 5, INK, 15); });
    ctx.setLineDash([5, 4]); line(ctx, tx - 20, Yt(120), tx + 8, Yt(120), ORG, 2); ctx.setLineDash([]); arrow(ctx, tx - 22, Yt(20) - 6, tx - 22, Yt(120) + 6, ORG, 2.5);
    // magnifier on the pan base
    const cx = 590, cy = 360, R = 108; line(ctx, 300, 378, cx - R * 0.95, cy - R * 0.3, '#9aa0b5', 1.5); line(ctx, 300, 380, cx - R * 0.9, cy + R * 0.45, '#9aa0b5', 1.5);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    metal(ctx, cx - R, cy - R, 2 * R, 2 * R, 42, 14, AL, 1 + 6 * q, 28, 120); ctx.restore();
    ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    ion(ctx, 760, 420, 12, AL, '+'); txt(ctx, 'Al³⁺', 778, 426, INK, 16); elec(ctx, 760, 456); txt(ctx, 'e⁻', 778, 462, INK, 16); };

  // R7: a salt crystal dissolving at a steady rate in 250 g of water; the pile on the balance is the mass set on the slider
  const DIS = []; for (let k = 0; k < 12; k++) DIS.push([hsh(k + 300) * TAU, 0.6 + 0.8 * hsh(k + 333), k / 12]);
  const dissolve = (ctx, v) => { const t = now(), m = Math.max(0, Math.min(150, v));
    // beaker of water
    ctx.fillStyle = 'rgba(110,170,240,.25)'; ctx.fillRect(96, 250, 228, 196);
    for (let k = 0; k < 22; k++) { const [dx, dy] = jig(k + 400, 1.6); dot(ctx, 108 + hsh(k + 500) * 204 + dx, 262 + hsh(k + 520) * 150 + dy, '#7fb2ea', 3); }
    lattice(ctx, 186, 410, 4, 2, 16, 6, 8, 1.2, 70);
    // ions leave the crystal one after another and spread into the water
    DIS.forEach(([a, sp, ph], k) => { const p = (t / 6 + ph) % 1, na = k % 2 === 0, d = p * 120 * sp, x = 210 + Math.cos(a) * d * 0.9, y = 410 - Math.abs(Math.sin(a)) * d - p * 30;
      ctx.globalAlpha = p < 0.85 ? 1 : (1 - p) / 0.15; ion(ctx, x, y, na ? 6 : 8, na ? NA : CL, ''); ctx.globalAlpha = 1; });
    ctx.strokeStyle = GLASS; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(92, 200); ctx.lineTo(92, 450); ctx.lineTo(328, 450); ctx.lineTo(328, 200); ctx.stroke();
    txt(ctx, '250 g H₂O', 210, 236, BLU, 18, 'center');
    // solubility card
    ctx.fillStyle = '#fff'; U.rr(ctx, 400, 214, 270, 74, 12); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke();
    txt(ctx, '100 g H₂O → 36 g NaCl', 535, 244, INK, 18, 'center'); txt(ctx, '20 °C', 535, 274, SOFT, 16, 'center');
    // balance with a pile of salt whose size follows the mass set
    const bx = 560, by = 430; ctx.fillStyle = '#6b7184'; ctx.fillRect(bx - 70, by + 8, 140, 22); ctx.fillRect(bx - 6, by - 4, 12, 14);
    ctx.fillStyle = '#c9ced9'; ctx.beginPath(); ctx.ellipse(bx, by - 6, 90, 10, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#6b7184'; ctx.lineWidth = 2; ctx.stroke();
    if (m > 0) { const h = 110 * Math.sqrt(m / 150), w = h * 1.4; ctx.fillStyle = '#f4f6fb'; ctx.beginPath(); ctx.moveTo(bx - w, by - 8); ctx.quadraticCurveTo(bx, by - 8 - 2 * h, bx + w, by - 8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#b8bfcc'; ctx.lineWidth = 2; ctx.stroke();
      for (let k = 0; k < 10; k++) { const u = hsh(k + 600) * 1.6 - 0.8, hh = h * (1 - u * u) * hsh(k + 640); dot(ctx, bx + u * w * 0.9, by - 12 - hh, '#cfd5e2', 2.2); } }
    legend(ctx, 120, 494); };

  // R8: the usual model of a metal: a block of + ions in a sea of electrons, with a slow shine sweeping over it
  const metalRule = ctx => { metal(ctx, 40, 140, 440, 280, 46, 15, '#8a94b0', 1.8, 44, 900);
    ctx.save(); ctx.beginPath(); ctx.rect(40, 140, 440, 280); ctx.clip(); const sx = -100 + ((now() / 6) % 1) * 700;
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.moveTo(sx, 420); ctx.lineTo(sx + 50, 420); ctx.lineTo(sx + 160, 140); ctx.lineTo(sx + 110, 140); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 3; ctx.strokeRect(40, 140, 440, 280);
    ion(ctx, 60, 458, 12, '#8a94b0', '+'); cap(ctx, 'metal ion', 80, 464, INK, 16, 'left', 150); elec(ctx, 260, 458); cap(ctx, 'free electron', 274, 464, INK, 16, 'left', 200); };

  /* ================= H162 · Bonds to properties ================= */
  G('c-bond')('H162', 'hsbondprop', '🔩', 'Bonds to Properties', 'Metallic & Ionic Bonding: Structure → Properties',
    'The way the particles of a solid are held together, its <b>bonding</b>, decides how the solid behaves. A <b>ductile</b> solid can be drawn out into wire, and a <b>malleable</b> one can be hammered into thin sheets; in both the volume stays the same. The heat needed to warm a solid is <b>Q = mcΔT</b>, where c is its specific heat capacity. <b>Solubility</b> is given in grams per 100 g of water at a stated temperature, so it scales with the mass of water. A metal is a lattice of <b>positive ions in a sea of delocalised electrons</b>: the free electrons carry charge and heat, and the layers of ions can slide while the electron sea holds them, so metals bend, shine and conduct as solids. An ionic compound is a lattice of <b>+ and − ions</b> held by strong attraction in every direction: it has a high melting point (NaCl 801 °C, MgO about 2850 °C, because double charges attract more strongly), it is brittle, and it conducts only when <b>molten or dissolved</b>, when the ions can move. Many ionic compounds dissolve in water, but calcium carbonate, silver chloride and barium sulfate barely do. A few metals break the usual rules: mercury is a liquid at room temperature, and sodium and potassium are soft, low-melting and so reactive that they are stored under oil and handled only by a teacher.',
    'length = V ÷ A      thickness = V ÷ area      V = m ÷ ρ      Q = mcΔT      dissolved mass = solubility × (mass of water ÷ 100 g)',
    'Make the units match first: 1 cm³ = 1000 mm³, 1 m² = 10 000 cm², 1 cm = 10 000 000 nm and 1 kJ = 1000 J. Volume does not change when a metal is drawn or beaten.',
    'Look at grains of table salt with a magnifying glass: they are tiny cubes, the shape of the ion lattice. Then fold a strip of kitchen foil back and forth: it bends many times before it tears, because the layers of metal ions slide.',
    [ chp('Copper wire', 'A <b>solid</b> copper wire joins a cell to a lamp, and the lamp lights. What carries the charge through the solid copper?', ['Its + ions move along the wire', 'Delocalised electrons move freely', 'Shared electron pairs hop along', 'Its atoms are packed very closely'], 2,
        'In a metal the outer electrons leave their atoms and form a sea of delocalised electrons around fixed + ions. When the cell is connected these free electrons drift through the wire and carry the current; the ions only vibrate in place.', wireCircuit),
      chp('Salt and current', 'Solid <b>sodium chloride</b> does not conduct electricity, yet the same salt conducts when it is <b>molten</b> or <b>dissolved</b> in water. Why?', ['Melting frees electrons from the ions', 'Its ions can only move in a liquid', 'Water alone carries the current', 'Heating gives the ions extra charge'], 2,
        'The charge is carried by Na⁺ and Cl⁻ ions. In the solid lattice each ion is held in place by its neighbours, so no charge can flow; once the salt melts or dissolves, the ions are free to move to the electrodes. Ionic compounds have no free electrons, and pure water conducts very poorly.', saltThree),
      chp('Shatter or bend', 'Strike a salt crystal with a hammer and it <b>shatters</b>; strike a copper block and it only <b>bends</b>. Why the difference?', ['Ionic bonds are weaker than metal bonds', 'A shift puts like charges side by side', 'Copper ions carry no electric charge', 'Salt crystals are full of air holes'], 2,
        'A blow shifts one layer of the ion lattice along by one ion, so + sits next to + and − next to −; they repel and the crystal splits along that plane. In a metal the layers of + ions slide over each other and the sea of electrons still holds them together, so the metal bends instead of breaking.', twoBlocks),
      pic('Draw a wire', 'Copper is <b>ductile</b>. A <b>1 cm³</b> (1000 mm³) block of copper is drawn into a wire of cross-section <b>0.01 mm²</b>. Set the length of the wire in metres.', 100, [0, 200, 5, 'wire length (m)'],
        'The volume stays the same, so length = volume ÷ cross-section = 1000 ÷ 0.01 = 100 000 mm, and 100 000 ÷ 1000 = 100 m of wire from a cube the size of a sugar lump.', drawWire),
      pic('Beat it thin', 'Gold is the most <b>malleable</b> metal. <b>1.93 g</b> of gold (density <b>19.3 g/cm³</b>) is beaten into a leaf that covers <b>1 m²</b> (10 000 cm²). Set the thickness of the leaf in nanometres (1 cm = 10 000 000 nm).', 100, [0, 500, 10, 'leaf thickness (nm)'],
        'Volume = mass ÷ density = 1.93 ÷ 19.3 = 0.1 cm³. Thickness = volume ÷ area = 0.1 ÷ 10 000 = 0.00001 cm, and 0.00001 × 10 000 000 = 100 nm, only a few hundred atoms thick.', goldLeaf),
      pic('Heat the pan', 'Metals are good conductors of heat. A <b>1 kg</b> aluminium pan (c = <b>900 J/kg°C</b>) is warmed from <b>20 °C</b> to <b>120 °C</b>. Set the heat it takes in kJ.', 90, [0, 200, 5, 'heat taken (kJ)'],
        'Q = mcΔT = 1 × 900 × (120 − 20) = 900 × 100 = 90 000 J = 90 kJ. Using 120 °C instead of the rise of 100 °C would give 108 kJ.', panHeat),
      pic('Salt in water', 'Many ionic compounds dissolve in water. About <b>36 g</b> of sodium chloride dissolves in <b>100 g</b> of water at 20 °C. How much can dissolve in <b>250 g</b> of water at the same temperature?', 90, [0, 150, 2, 'salt that dissolves (g)'],
        'Solubility scales with the mass of water: 36 × (250 ÷ 100) = 36 × 2.5 = 90 g. Not every ionic compound dissolves: calcium carbonate (chalk) barely does.', dissolve),
      chp('The odd metal out', 'Metals are usually solid, shiny, malleable and good conductors, with high melting points. Which fact below is an <b>exception</b> to those usual rules?', ['Copper conducts electricity', 'Gold can be hammered thin', 'Mercury is liquid at 25 °C', 'Iron melts at 1538 °C'], 3,
        'Mercury melts at −39 °C, so it is a liquid at room temperature, though it still shines and conducts. Copper conducting, gold being malleable and iron melting at 1538 °C are what metals usually do. Sodium and potassium are exceptions too: they are soft and melt below 100 °C.', metalRule) ]);
})();
