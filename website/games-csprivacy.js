/* ================= HIGH SCHOOL · Real world · Career Case File: a privacy regulator applying the EU's GDPR (syllabus topic H150) =================
   Original drawings, kept calm and neutral: a made-up quiz app on a phone with data cards drifting round it, two server
   racks with data cards crossing the sea, a consent screen of a made-up photo app under a magnifier, blocks and bars
   for turnover and fines, a 100-square turnover grid, a regulator's desk with a clock and a filing cabinet, and a
   gavel resting on its block. Only fictional companies appear in play. Eight rounds (case-file format): what a quiz app
   needs, which fine tier covers an unlawful transfer, which consent is not valid, the upper-tier cap for a giant and for
   a start-up, the lower-tier cap, the best response to a small breach reported fast, and a real-sized fine as a share
   of turnover. No picture marks an answer: blocks, bars and squares fill with the slider only, there is no target line,
   and the motion (drifting cards, a gavel, a sweeping review beam, a clock hand) runs from the round's given data only.
   No legal advice: the game shows how the rule is applied. Placed in Real World → Law & Justice. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, BLU } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Real World · Career Case Files · Privacy Court';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#4f5568', LAB = '#4a4f63', PAPER = '#fffdf6', CARD = '#e7ebf5', CARDD = '#9aa6c2',
    WOOD = '#b98a5e', WOODD = '#8a6040', BLOCK = '#cfd8ea', BLOCKD = '#8f9dbd', FILL = 'rgba(123,92,255,.78)', FILLD = '#5a43c9';
  const fr = x => x - Math.floor(x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const FONT = n => '800 ' + n + 'px "Nunito", "Noto Sans", sans-serif';
  const wid = (ctx, s, size) => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  const fitSize = (ctx, s, maxW, hi, lo) => { let size = hi; while (size > lo && wid(ctx, s, size) > maxW) size--; return size; };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const box = (ctx, x, y, w, h, fill, stroke, r = 10, lw = 2) => { U.rr(ctx, x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  // a translated label that shrinks to fit maxW, then wraps onto two lines
  const lab = (ctx, key, x, y, maxW = 200, col = LAB, hi = 15, align = 'left') => { const s = T(key), size = fitSize(ctx, s, maxW, hi, 12);
    if (wid(ctx, s, size) <= maxW || !s.includes(' ')) { txt(ctx, s, x, y, col, wid(ctx, s, size) <= maxW ? size : fitSize(ctx, s, maxW, 12, 8), align); return 1; }
    const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m = Math.max(wid(ctx, w.slice(0, j).join(' '), 13), wid(ctx, w.slice(j).join(' '), 13)); if (m < bw) { bw = m; best = j; } }
    const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, maxW, 14, 9), fitSize(ctx, b, maxW, 14, 9));
    txt(ctx, a, x, y, col, sz, align); txt(ctx, b, x, y + sz + 3, col, sz, align); return 2; };

  /* ---- shared pieces ---- */
  // small icons drawn inside a data card (all in the same neutral ink)
  const ICON = {
    house: (ctx, x, y) => { ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(x - 11, y - 1); ctx.lineTo(x, y - 11); ctx.lineTo(x + 11, y - 1); ctx.closePath(); ctx.fill(); ctx.fillRect(x - 8, y - 1, 16, 11); ctx.fillStyle = PAPER; ctx.fillRect(x - 2, y + 3, 5, 7); },
    phone: (ctx, x, y) => { box(ctx, x - 6, y - 11, 12, 22, DARK, null, 3); ctx.fillStyle = PAPER; ctx.fillRect(x - 4, y - 8, 8, 13); },
    cake: (ctx, x, y) => { ctx.fillStyle = DARK; ctx.fillRect(x - 11, y - 1, 22, 11); ctx.fillRect(x - 1, y - 10, 2, 8); circ(ctx, x, y - 12, 2.5, '#d9772f'); ctx.fillStyle = PAPER; ctx.fillRect(x - 11, y + 3, 22, 2); },
    face: (ctx, x, y) => { circ(ctx, x, y, 11, null, DARK, 2.2); circ(ctx, x - 4, y - 3, 1.8, DARK); circ(ctx, x + 4, y - 3, 1.8, DARK); ctx.beginPath(); ctx.arc(x, y + 1, 5, 0.2, Math.PI - 0.2); ctx.stroke(); },
    pin: (ctx, x, y) => { ctx.fillStyle = DARK; ctx.beginPath(); ctx.arc(x, y - 4, 7, Math.PI, 0); ctx.lineTo(x, y + 11); ctx.closePath(); ctx.fill(); circ(ctx, x, y - 4, 2.6, PAPER); },
    book: (ctx, x, y) => { box(ctx, x - 10, y - 11, 20, 22, DARK, null, 2); circ(ctx, x, y - 3, 3.5, PAPER); ctx.fillStyle = PAPER; ctx.beginPath(); ctx.arc(x, y + 7, 6, Math.PI, 0); ctx.fill(); },
    tag: (ctx, x, y) => { ctx.fillStyle = DARK; ctx.beginPath(); ctx.moveTo(x - 12, y - 7); ctx.lineTo(x + 6, y - 7); ctx.lineTo(x + 12, y); ctx.lineTo(x + 6, y + 7); ctx.lineTo(x - 12, y + 7); ctx.closePath(); ctx.fill(); ctx.fillStyle = PAPER; ctx.fillRect(x - 8, y - 2, 10, 2); circ(ctx, x + 6, y, 1.8, PAPER); },
    star: (ctx, x, y) => { ctx.fillStyle = DARK; ctx.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 4.5 : 11, a = -Math.PI / 2 + k * Math.PI / 5; ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); ctx.fill(); },
    doc: (ctx, x, y) => { box(ctx, x - 8, y - 10, 16, 20, PAPER, DARK, 2, 1.6); ctx.fillStyle = DARK; for (let k = 0; k < 3; k++) ctx.fillRect(x - 5, y - 5 + k * 5, 10, 1.6); }
  };
  // one data card: pale card, folded corner, an icon
  const dataCard = (ctx, x, y, w, h, icon) => { box(ctx, x, y, w, h, CARD, CARDD, 6, 1.5);
    ctx.fillStyle = '#d3d9e8'; ctx.beginPath(); ctx.moveTo(x + w - 10, y); ctx.lineTo(x + w, y + 10); ctx.lineTo(x + w - 10, y + 10); ctx.closePath(); ctx.fill();
    if (ICON[icon]) ICON[icon](ctx, x + w / 2, y + h / 2 + 1); };
  // the regulator's gavel resting on its block, lifted and set down slowly every 4 s (the same for every value)
  const gavel = (ctx, x, y) => { const p = fr(now() / 4), lift = p < 0.5 ? Math.sin(Math.PI * p / 0.5) : 0, a = 0.04 + 0.45 * lift * lift;
    ctx.fillStyle = WOODD; ctx.beginPath(); ctx.ellipse(x, y + 8, 46, 11, 0, 0, TAU); ctx.fill(); ctx.fillStyle = WOOD; ctx.beginPath(); ctx.ellipse(x, y, 46, 11, 0, 0, TAU); ctx.fill();
    const px = x + 110, py = y - 22; ctx.save(); ctx.translate(px, py); ctx.rotate(a);
    ctx.fillStyle = WOODD; ctx.fillRect(-104, -4, 104, 8); box(ctx, -132, -18, 30, 36, WOOD, WOODD, 5, 2); ctx.fillStyle = '#d9b48a'; ctx.fillRect(-124, -18, 4, 36); ctx.fillRect(-114, -18, 4, 36);
    ctx.restore(); circ(ctx, px, py, 4, WOODD); };
  // the review beam: a soft light band sweeping slowly across a region, looping every 7 s
  const beam = (ctx, x, y, w, h) => { const bx = x - 60 + fr(now() / 7) * (w + 120), g = ctx.createLinearGradient(bx - 50, 0, bx + 50, 0);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,250,215,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save(); ctx.beginPath(); ctx.rect(x - 6, y - 6, w + 12, h + 12); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(bx - 50, y - 6, 100, h + 12); ctx.restore(); };
  // a horizontal bar on its own scale 0…max with ticks every `tick`, filled to v (or full when v is null); no target mark
  const hbar = (ctx, key, x, y, w, v, max, tick, fill = FILL) => { lab(ctx, key, x, y - 12, w, LAB, 15);
    box(ctx, x, y, w, 30, '#f1f2f6', null, 4); ctx.fillStyle = fill; ctx.fillRect(x, y, clamp(v, 0, max) / max * w, 30); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 30);
    for (let k = 0; k <= max + 1e-9; k += tick) { const xx = x + k / max * w; line(ctx, xx, y + 30, xx, y + 38, SOFT, 2); txt(ctx, fmt(k), xx, y + 56, SOFT, 13, 'center'); } };
  // coins sliding steadily along a bar: money flowing as turnover (speed fixed, not tied to the slider)
  const coins = (ctx, x, y, w, n, per) => { const t = now(); for (let i = 0; i < n; i++) { const k = fr(t / per + i / n), cx = x + 12 + k * (w - 24);
    ctx.globalAlpha = k < 0.08 ? k / 0.08 : k > 0.92 ? (1 - k) / 0.08 : 1; circ(ctx, cx, y + 15, 8, '#f2cf73', '#b58b26', 1.6); ctx.globalAlpha = 1; } };
  // blocks: a grid of n squares, the first `v` of them (fractional for the last one) filled
  const blocks = (ctx, x, y, n, cols, s, g, v) => { for (let i = 0; i < n; i++) { const bx = x + (i % cols) * (s + g), by = y + Math.floor(i / cols) * (s + g);
    box(ctx, bx, by, s, s, BLOCK, BLOCKD, 3, 1.2); const f = clamp(v - i, 0, 1); if (f > 0) { ctx.fillStyle = FILL; ctx.fillRect(bx + 1, by + 1, (s - 2) * f, s - 2); } } };

  /* ---- round pictures ---- */
  // R1: the made-up quiz app on a phone; eight data cards drift slowly round it, all alike
  const R1C = ['house', 'tag', 'phone', 'star', 'cake', 'pin', 'face', 'book'];
  const r1 = ctx => { const t = now(), cx = 260, cy = 318;
    ctx.strokeStyle = 'rgba(154,166,194,.45)'; ctx.lineWidth = 2; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.ellipse(cx, cy, 200, 150, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
    // phone with a quiz screen: a question bubble and four answer bars
    box(ctx, cx - 62, cy - 112, 124, 224, '#2f3445', null, 18); box(ctx, cx - 54, cy - 98, 108, 192, '#f6f7fb', null, 8);
    box(ctx, cx - 38, cy - 86, 76, 46, '#e3dcff', '#7b6aa8', 12, 2); txt(ctx, '?', cx, cy - 50, '#5a43c9', 30, 'center');
    for (let k = 0; k < 4; k++) box(ctx, cx - 42, cy - 26 + k * 28, 84, 20, '#fff', '#c9cfdc', 6, 1.5);
    circ(ctx, cx, cy + 102, 4, '#6b7186');
    R1C.forEach((ic, i) => { const a = i / R1C.length * TAU + t * 0.12; dataCard(ctx, cx + 200 * Math.cos(a) - 27, cy + 150 * Math.sin(a) - 20, 54, 40, ic); }); };
  // R2: two server racks, one inside a ring of stars, the other across the sea; data cards travel along the arc
  const rack = (ctx, x, y) => { box(ctx, x - 34, y - 60, 68, 120, '#3a4052', null, 8); for (let k = 0; k < 4; k++) { box(ctx, x - 26, y - 50 + k * 28, 52, 20, '#59607a', null, 4); circ(ctx, x + 16, y - 40 + k * 28, 3, '#9fe0b0'); } };
  const r2 = ctx => { const t = now(), L = [130, 300], R = [400, 300];
    ctx.fillStyle = '#e9f0fb'; ctx.beginPath(); ctx.ellipse(L[0], L[1], 100, 110, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#eef3e8'; ctx.beginPath(); ctx.ellipse(R[0], R[1], 80, 110, 0, 0, TAU); ctx.fill();
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, sx = L[0] + 84 * Math.cos(a), sy = L[1] + 92 * Math.sin(a); ctx.fillStyle = '#d9b13a'; ctx.beginPath(); for (let j = 0; j < 10; j++) { const r = j % 2 ? 2.4 : 6, b = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(sx + r * Math.cos(b), sy + r * Math.sin(b)); } ctx.closePath(); ctx.fill(); }
    // the sea between them
    ctx.strokeStyle = '#9cc3e6'; ctx.lineWidth = 2.5; for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let x = 236; x <= 316; x += 4) ctx.lineTo(x, 330 + r * 22 + 5 * Math.sin(x / 9 + t * 1.2 + r)); ctx.stroke(); }
    rack(ctx, L[0], L[1]); rack(ctx, R[0], R[1]);
    // the arc and the cards moving along it (left to right), 6 s per crossing
    const ax = L[0] + 30, bx = R[0] - 30, ay = 230, peak = 150; const P = k => [ax + (bx - ax) * k, ay - 4 * (ay - peak) * k * (1 - k)];
    ctx.setLineDash([5, 6]); ctx.strokeStyle = CARDD; ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 1.001; k += 0.05) { const [x, y] = P(k); ctx.lineTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 3; i++) { const k = fr(t / 6 + i / 3), [x, y] = P(k); ctx.globalAlpha = k < 0.1 ? k / 0.1 : k > 0.9 ? (1 - k) / 0.1 : 1; dataCard(ctx, x - 17, y - 13, 34, 26, i === 1 ? 'face' : i === 2 ? 'pin' : 'tag'); ctx.globalAlpha = 1; }
    // the regulator's desk below
    box(ctx, 90, 436, 340, 18, WOOD, WOODD, 4, 2); ctx.fillStyle = '#a77a50'; ctx.fillRect(110, 454, 300, 40); ctx.strokeStyle = WOODD; ctx.strokeRect(110, 454, 300, 40);
    circ(ctx, 260, 474, 12, '#e7d3b0', WOODD, 2); };
  // R3: a consent screen of a made-up photo app (no words), text scrolling slowly under a gliding magnifier
  const r3 = ctx => { const t = now(), x0 = 150, y0 = 132, w = 220, h = 360;
    box(ctx, x0, y0, w, h, '#2f3445', null, 22); box(ctx, x0 + 10, y0 + 16, w - 20, h - 34, '#f6f7fb', null, 10);
    // header with a camera logo
    box(ctx, x0 + 10, y0 + 16, w - 20, 40, '#e3dcff', null, 10); box(ctx, x0 + 24, y0 + 25, 30, 22, '#7b6aa8', null, 5); circ(ctx, x0 + 39, y0 + 36, 6, '#e3dcff'); ctx.fillStyle = '#c9c2e8'; ctx.fillRect(x0 + 64, y0 + 32, 90, 8);
    // a row of photo thumbnails (hills and a sun)
    for (let k = 0; k < 3; k++) { const tx = x0 + 22 + k * 62, ty = y0 + 66; box(ctx, tx, ty, 52, 44, '#cfe6f7', null, 5); ctx.fillStyle = '#8fc59a'; ctx.beginPath(); ctx.moveTo(tx, ty + 44); ctx.lineTo(tx + 18, ty + 22); ctx.lineTo(tx + 32, ty + 34); ctx.lineTo(tx + 52, ty + 18); ctx.lineTo(tx + 52, ty + 44); ctx.closePath(); ctx.fill(); circ(ctx, tx + 40, ty + 11, 5, '#f2cf73'); }
    // the policy text scrolls slowly in its window
    const wy = y0 + 122, wh = 150; ctx.save(); ctx.beginPath(); ctx.rect(x0 + 18, wy, w - 36, wh); ctx.clip(); const off = fr(t / 12) * 120;
    for (let k = 0; k < 13; k++) { const ly = wy + 8 + k * 20 - off, lw = [150, 170, 120, 160, 140, 175, 110, 165, 150, 130, 170, 145, 120][k]; ctx.fillStyle = '#c3c8d6'; ctx.fillRect(x0 + 24, ly, lw, 7); ctx.fillRect(x0 + 24, ly + 120, lw, 7); }
    ctx.restore(); ctx.strokeStyle = '#d6dae5'; ctx.lineWidth = 1.5; ctx.strokeRect(x0 + 18, wy, w - 36, wh);
    // two buttons of the same size and colour
    box(ctx, x0 + 22, y0 + 288, 82, 30, '#d7dbe6', '#9aa3b8', 15, 1.5); box(ctx, x0 + w - 104, y0 + 288, 82, 30, '#d7dbe6', '#9aa3b8', 15, 1.5);
    // the magnifier glides over the screen
    const mx = x0 + 40 + (0.5 - 0.5 * Math.cos(TAU * t / 10)) * (w - 80), my = y0 + 190 + 60 * Math.sin(TAU * t / 15);
    circ(ctx, mx, my, 30, 'rgba(220,235,255,.35)', DARK, 4); line(ctx, mx + 22, my + 22, mx + 44, my + 44, DARK, 7);
    // the regulator's case cards at the side
    dataCard(ctx, 400, 200, 64, 48, 'doc'); dataCard(ctx, 412, 262, 64, 48, 'face'); dataCard(ctx, 400, 324, 64, 48, 'doc'); };
  // R4: 100 turnover blocks (one per billion); the first v blocks fill with the slider, and the fine tray holds v blocks
  const r4 = (ctx, v) => { lab(ctx, 'yearly turnover', 40, 142, 300, INK, 18);
    blocks(ctx, 40, 156, 100, 20, 24, 6, v); beam(ctx, 40, 156, 594, 144);
    box(ctx, 40, 314, 24, 24, BLOCK, BLOCKD, 3, 1.2); lab(ctx, '€1 billion', 72, 332, 200, SOFT, 14);
    box(ctx, 40, 378, 340, 70, PAPER, '#c9bfa6', 10, 2); lab(ctx, 'fine', 48, 370, 300, LAB, 15);
    blocks(ctx, 54, 400, Math.ceil(v - 1e-9), 10, 24, 6, v);
    gavel(ctx, 740, 430); };
  // R5–R6: the turnover bar (coins flowing along it) above the fine bar, which follows the slider
  const ledger = (ctx, v, turn, tTick, fMax, fTick) => { hbar(ctx, 'yearly turnover (€ million)', 40, 176, 600, turn, turn, tTick, 'rgba(242,207,115,.55)'); coins(ctx, 40, 176, 600, 6, 5);
    hbar(ctx, 'fine (€ million)', 40, 330, 600, v, fMax, fTick); gavel(ctx, 740, 470); };
  const r5 = (ctx, v) => ledger(ctx, v, 50, 10, 50, 10);
  const r6 = (ctx, v) => ledger(ctx, v, 300, 50, 30, 5);
  // R7: the regulator's desk: a case folder, a wall clock whose hands turn, and a filing cabinet that a report card slides into
  const r7 = ctx => { const t = now();
    // wall clock
    const cx = 380, cy = 196; circ(ctx, cx, cy, 52, '#fff', DARK, 4); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; line(ctx, cx + 42 * Math.cos(a), cy + 42 * Math.sin(a), cx + 48 * Math.cos(a), cy + 48 * Math.sin(a), DARK, k % 3 ? 2 : 4); }
    const am = -Math.PI / 2 + TAU * t / 600, as = -Math.PI / 2 + TAU * t / 60; line(ctx, cx, cy, cx + 24 * Math.cos(-Math.PI / 2 + 2.1 + t * TAU / 7200), cy + 24 * Math.sin(-Math.PI / 2 + 2.1 + t * TAU / 7200), INK, 5);
    line(ctx, cx, cy, cx + 36 * Math.cos(am), cy + 36 * Math.sin(am), INK, 3.5); line(ctx, cx, cy, cx + 40 * Math.cos(as), cy + 40 * Math.sin(as), '#d9772f', 2); circ(ctx, cx, cy, 5, DARK);
    // filing cabinet with a padlock
    box(ctx, 52, 150, 120, 200, '#c9cfdc', '#8f98ad', 6, 2); for (let k = 0; k < 3; k++) { box(ctx, 62, 162 + k * 62, 100, 52, '#dde2ec', '#8f98ad', 4, 1.5); box(ctx, 96, 182 + k * 62, 32, 8, '#8f98ad', null, 3); }
    ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(112, 222, 7, Math.PI, 0); ctx.stroke(); box(ctx, 102, 222, 20, 16, '#d9b13a', '#a5841f', 3, 1.5);
    // the desk
    box(ctx, 30, 360, 460, 20, WOOD, WOODD, 4, 2); ctx.fillStyle = '#a77a50'; ctx.fillRect(50, 380, 420, 110); ctx.strokeStyle = WOODD; ctx.lineWidth = 2; ctx.strokeRect(50, 380, 420, 110);
    circ(ctx, 260, 435, 22, '#e7d3b0', WOODD, 2); ctx.fillStyle = WOODD; ctx.fillRect(250, 425, 20, 20);
    // an open case folder on the desk
    ctx.fillStyle = '#f2d98f'; ctx.beginPath(); ctx.moveTo(250, 358); ctx.lineTo(282, 300); ctx.lineTo(372, 300); ctx.lineTo(340, 358); ctx.closePath(); ctx.fill();
    box(ctx, 290, 306, 70, 46, PAPER, '#c9bfa6', 3, 1.2); ctx.fillStyle = '#c3c8d6'; for (let k = 0; k < 4; k++) ctx.fillRect(298, 314 + k * 9, 50 - k * 6, 3);
    // a report card slides from the desk into the cabinet's top drawer, every 5 s
    const p = fr(t / 5), q = clamp(p / 0.7, 0, 1), e = q * q * (3 - 2 * q), sx = 200, sy = 318, tx = 84, ty = 168;
    ctx.globalAlpha = p < 0.8 ? 1 : 1 - (p - 0.8) / 0.2; dataCard(ctx, sx + (tx - sx) * e, sy + (ty - sy) * e - 30 * Math.sin(Math.PI * e), 46, 34, 'doc'); ctx.globalAlpha = 1; };
  // R8: a 100-square turnover grid (each square 1 % of turnover); the first v squares fill with the slider
  const r8 = (ctx, v) => { lab(ctx, 'yearly turnover', 40, 142, 300, INK, 18);
    blocks(ctx, 40, 156, 100, 10, 28, 5, v); beam(ctx, 40, 156, 325, 325);
    box(ctx, 400, 200, 28, 28, BLOCK, BLOCKD, 3, 1.2); lab(ctx, '1 % of turnover', 438, 220, 230, SOFT, 14);
    box(ctx, 400, 250, 28, 28, BLOCK, BLOCKD, 3, 1.2); ctx.fillStyle = FILL; ctx.fillRect(401, 251, 26, 26); lab(ctx, 'fine', 438, 270, 230, SOFT, 14);
    coins(ctx, 400, 300, 260, 4, 5); gavel(ctx, 740, 470); };

  /* ---- four-way choice with the picture on the left; long options shrink to 17 px, then wrap onto two lines ---- */
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92, MW = 345; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:col });
      if (wid(ctx, s, 17) <= MW) U.text(ctx, s, 568, y + 45, { size:fitSize(ctx, s, MW, 20, 17), color:col });
      else { const w = s.split(' '); let best = 1, bw = 1e9; for (let j = 1; j < w.length; j++) { const m2 = Math.max(wid(ctx, w.slice(0, j).join(' '), 17), wid(ctx, w.slice(j).join(' '), 17)); if (m2 < bw) { bw = m2; best = j; } }
        const a = w.slice(0, best).join(' '), b = w.slice(best).join(' '), sz = Math.min(fitSize(ctx, a, MW, 17, 11), fitSize(ctx, b, MW, 17, 11));
        U.text(ctx, a, 568, y + 33, { size:sz, color:col }); U.text(ctx, b, 568, y + 58, { size:sz, color:col }); } }); };
    return r; };

  /* ================= H150 · Career Case File: privacy court ================= */
  G('w-law')('H150', 'csprivacy', '🔏', 'Privacy Court', 'GDPR fines: the higher of a fixed amount and a share of turnover',
    'The European Union\'s <b>General Data Protection Regulation</b> (GDPR), in force since May 2018, sets the rules for any organisation that handles personal data about people in the EU, wherever the organisation is based. <b>Personal data</b> is anything that can identify a person, such as a name, an email address, a location, a photo or an online ID. Every use of personal data needs a <b>lawful basis</b>, such as a contract, a legal duty or the person\'s consent, and a clear purpose stated in advance. Each EU country has an independent <b>data-protection authority</b> that investigates complaints and enforces the rules. <b>Data minimisation</b> means collecting only the data the purpose needs. <b>Consent</b> must be freely given, specific, informed and unambiguous, given by a clear action of the person, and as easy to withdraw as to give, so silence or a pre-ticked box is not consent. Fines have two tiers: up to <b>€10 million or 2 %</b> of worldwide yearly turnover for breaking duties such as keeping records, securing data and reporting breaches, and up to <b>€20 million or 4 %</b> for breaking the basic principles, people\'s rights or the rules for sending data outside the EU, <b>whichever is higher</b>. The central idea is that the cap is the higher of a fixed amount and a share of turnover, so a fine can matter to a small start-up and to a global giant alike; the cap is a ceiling, not a price. Within it, the regulator weighs the gravity and length of the breach, how many people were affected, whether it was deliberate or careless, what the company did to limit the harm, how well it cooperated and its past record, and it can choose a warning, a reprimand or an order to fix instead of a fine. This game shows how the rule is applied; it is not legal advice.',
    'upper-tier cap = max(€20 million, 4 % × worldwide yearly turnover)      lower-tier cap = max(€10 million, 2 % × turnover)      share = fine ÷ turnover × 100 %',
    'Work out both amounts, the fixed one and the share of turnover, and keep the higher one. Watch the units: 1 billion = 1000 million.',
    'Make a table of five made-up companies with yearly turnovers from €10 million to €10 billion. For each one, work out 4 % of the turnover and compare it with €20 million. Find the turnover at which the share starts to be the higher amount (divide 20 by 0.04), then do the same for the lower tier with €10 million and 2 %.',
    [ chp('What does the app need?', '<b>Case file:</b> you are a privacy regulator applying the EU\'s <b>GDPR</b>. The fictional school quiz app <b>QuizNest</b> lets pupils answer quizzes and shows each class a leaderboard of scores. Under <b>data minimisation</b>, an app may collect only the data its purpose needs. Which data does QuizNest need?',
        ['A home address and a phone number', 'A nickname and the quiz score', 'A date of birth and a face photo', 'A location history and a contact list'], 2,
        'A leaderboard needs a name to show and a score to rank, and a nickname is enough, so pupils need not be identified to the whole class. A home address, phone number, date of birth, face photo, location history or contact list are not needed to run a quiz, so collecting them would break data minimisation and add risk if the data ever leaked.', r1),
      chp('Data sent abroad', 'The fictional travel firm <b>Brightlane</b> copied its customers\' passport details to servers outside the EU without the safeguards the rules require. GDPR fines come in two tiers: duties such as keeping records and securing data sit in the <b>lower tier</b>; breaking the basic principles, people\'s rights or the rules for sending data abroad sits in the <b>upper tier</b>, whose caps are twice as high. Which tier applies?',
        ['Lower tier: up to €10 million or 2 %', 'Upper tier: up to €20 million or 4 %', 'Upper tier: up to €10 million or 2 %', 'Lower tier: up to €20 million or 4 %'], 2,
        'Sending personal data outside the EU without the required safeguards breaks the transfer rules, which sit in the upper tier: up to €20 million or 4 % of worldwide yearly turnover, whichever is higher. The lower tier, up to €10 million or 2 %, is for duties such as keeping records and securing data, and its caps are half as high.', r2),
      chp('Is it real consent?', 'The fictional photo app <b>PixelPal</b> wants to use people\'s photos to train its filters, and it relies on <b>consent</b>. Under GDPR, consent must be <b>freely given, specific, informed and unambiguous</b>, given by a clear action of the person, and as easy to withdraw as to give. Which of these does <b>not</b> give valid consent?',
        ['A box that people tick for themselves', 'A box that comes already ticked', 'A separate Yes or No for each use', 'A choice people can take back any time'], 2,
        'A box that is ticked before the person arrives records no action by the person, so it is not unambiguous consent; the rules say silence, pre-ticked boxes or doing nothing do not count. A box people tick themselves, a separate choice for each use and a choice that can be withdrawn at any time are all features of valid consent.', r3),
      pic('The cap for a giant', 'The fictional <b>Zentaro Group</b> has a worldwide yearly turnover of <b>€100 billion</b> and broke an upper-tier rule. The upper-tier cap is <b>€20 million or 4 %</b> of worldwide yearly turnover, <b>whichever is higher</b>. Set the maximum fine, in € billion.', 4, [0, 10, 0.1, 'upper-tier cap (€ billion)'],
        '4 % of €100 billion = 0.04 × 100 = €4 billion. The fixed amount, €20 million, is only €0.02 billion, so the higher one is €4 billion. A share of turnover keeps the cap large enough to matter to a very big company.', r4),
      pic('The cap for a start-up', 'The fictional start-up <b>Fernwick Labs</b> has a worldwide yearly turnover of <b>€50 million</b> and also broke an upper-tier rule. The cap is the same: <b>€20 million or 4 %</b> of turnover, <b>whichever is higher</b>. Set its maximum fine, in € million.', 20, [0, 50, 1, 'start-up cap (€ million)'],
        '4 % of €50 million = 0.04 × 50 = €2 million, which is lower than the fixed €20 million, so the cap is €20 million. The fixed amount stops a small company\'s cap from being tiny; the share only wins above 20 ÷ 0.04 = €500 million of turnover.', r5),
      pic('A lower-tier breach', 'The fictional chain <b>Orvia Retail</b>, with a worldwide yearly turnover of <b>€300 million</b>, did not keep the required records of how it uses customer data: a <b>lower-tier</b> breach. The lower-tier cap is <b>€10 million or 2 %</b> of turnover, <b>whichever is higher</b>. Set its maximum fine, in € million.', 10, [0, 30, 1, 'lower-tier cap (€ million)'],
        '2 % of €300 million = 0.02 × 300 = €6 million, which is lower than the fixed €10 million, so the cap is €10 million. The two amounts would be equal at a turnover of 10 ÷ 0.02 = €500 million.', r6),
      chp('Weighing the response', 'The fictional game studio <b>Lumora Games</b> found a bug that exposed the email addresses of <b>40</b> players. It reported the breach to you within <b>a day</b> (the rules allow up to <b>72 hours</b>), fixed the bug, told the players and has no past breaches. What is the best response?',
        ['The maximum fine, as a warning to others', 'A reprimand and an order to fix the bug', 'A ban on using any personal data for a year', 'No action at all, since few were affected'], 2,
        'Fines must be effective, proportionate and dissuasive, and the regulator weighs the gravity, how many were affected, intent or carelessness, steps to limit harm, cooperation and past record. Here 40 people, a report within 24 of the 72 hours, a quick fix and a clean record point to a reprimand and an order to improve security. The other view: a heavy fine deters other companies, and regulators do fine firms that hide breaches or harm many people; but doing nothing would ignore a real breach.', r7),
      pic('The lesson: a cap is a ceiling', 'The lesson: the cap is a ceiling, not a price. The fictional network <b>Kestrova Social</b> was fined <b>€1.2 billion</b> for sending users\' data abroad without proper safeguards; its worldwide yearly turnover is <b>€120 billion</b>. Set the fine as a share of turnover, in %.', 1, [0, 5, 0.1, 'fine ÷ turnover (%)'],
        '1.2 ÷ 120 = 0.01 = 1 %. The upper-tier cap would be 4 % × 120 = €4.8 billion, so after weighing the factors the regulator set the fine at a quarter of the cap. The largest real GDPR fine so far, €1.2 billion in May 2023, was also about transfers of user data to the US.', r8) ]);
})();
