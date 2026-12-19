/* ================= HIGH SCHOOL · Real world · Career Case File: Bridge Guardian (syllabus topic H153) =================
   The student is a bridge inspector working on two fictional bridges modelled on real cases (the real facts are in the
   topic notes): the Kestrel Footbridge, a suspension footbridge with a corroded main cable, a renovated heavier deck and
   a large crowd; and the Harbour Gate Bridge, whose pier lies in the path of the fictional container ship Blue Heron.
   Original engineering diagrams only: a bridge elevation, a cable cross-section, gauges, load tags and a top view of a
   channel with a ship outline. No collapse, rescue or people imagery.
   Eight rounds: strength left in the cable, safety factor new, safety factor corroded, crowd weight, total load, ship
   momentum, the decision before reopening, and how piers are protected now. Real World → Civil engineering. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Civil Engineering · Bridge Guardian';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const mod = (x, m) => ((x % m) + m) % m;
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#5d6475', GREY = '#a3a8b8', STEEL = '#6f7891', CABLE = '#4b5670', DECK = '#8d7a62', WATER = '#dcebf5', WLINE = '#a9c9e2';
  const RUST = '#c4733f', LOADC = '#c9564b', BLUE = '#3a6fd8';
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const panel = (ctx, x, y, w, h, r = 14) => { ctx.fillStyle = 'rgba(255,255,255,.88)'; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = '#d4cfe6'; ctx.lineWidth = 2; ctx.stroke(); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hd = 10) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return;
    const h = Math.min(hd, L * 0.6); line(ctx, x0, y0, x1 - h * 0.6 * Math.cos(a), y1 - h * 0.6 * Math.sin(a), col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };

  /* ---- moving water: a band with wave lines drifting along it (same calm speed everywhere) ---- */
  const water = (ctx, x0, y0, w, h, dir = 1) => { ctx.fillStyle = WATER; ctx.fillRect(x0, y0, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.strokeStyle = WLINE; ctx.lineWidth = 2; const t = now();
    for (let r = 0; r < Math.max(1, Math.floor(h / 16)); r++) { const y = y0 + 10 + r * 16, off = mod(dir * t * 18 + r * 23, 60);
      for (let x = x0 - 60 + off; x < x0 + w; x += 60) { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 10, y - 4, x + 20, y); ctx.quadraticCurveTo(x + 30, y + 4, x + 40, y); ctx.stroke(); } }
    ctx.restore(); };

  /* ---- a suspension footbridge in elevation (side view): towers, main cable, hangers, deck, backstays, river ----
     o.sag: deck sag in px (follows a given load or the slider); o.sway: a gentle sway amplitude; o.mark: x of a marked cable point */
  const footbridge = (ctx, xa, xb, yd, Ht, o = {}) => {
    const ext = o.ext != null ? o.ext : 60, span = xb - xa, top = yd - Ht, t = now();
    const sag = (o.sag || 0) + (o.sway != null ? o.sway : 1.5) * Math.sin(t * 1.4);
    const deckY = x => (x <= xa || x >= xb) ? yd : yd + sag * Math.sin(Math.PI * (x - xa) / span);
    const low = yd - 14, cabY = x => top + (low - top) * (1 - Math.pow(2 * (x - xa) / span - 1, 2)) + sag * Math.sin(Math.PI * (x - xa) / span);
    water(ctx, xa - ext - 10, yd + 40, span + 2 * ext + 20, 48);
    // banks
    ctx.fillStyle = '#d9cfb8'; [[xa - ext - 10, -1], [xb + ext + 10, 1]].forEach(([x, s]) => { ctx.beginPath(); ctx.moveTo(x, yd + 6); ctx.lineTo(x + s * 44, yd + 6); ctx.lineTo(x + s * 4, yd + 92); ctx.lineTo(x, yd + 92); ctx.closePath(); ctx.fill(); });
    // backstays to the anchors
    [[xa, xa - ext], [xb, xb + ext]].forEach(([tx, ax]) => { line(ctx, tx, top, ax, yd - 2, CABLE, 3); ctx.fillStyle = '#9aa1b6'; U.rr(ctx, ax - 10, yd - 6, 20, 14, 3); ctx.fill(); });
    // hangers
    for (let x = xa + 22; x < xb - 10; x += 22) line(ctx, x, cabY(x), x, deckY(x), GREY, 1.6);
    // main cable
    ctx.strokeStyle = CABLE; ctx.lineWidth = 4; ctx.beginPath(); for (let x = xa; x <= xb + 0.5; x += 6) { const y = cabY(Math.min(x, xb)); x === xa ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    // deck
    ctx.strokeStyle = DECK; ctx.lineWidth = 7; ctx.beginPath(); for (let x = xa - ext; x <= xb + ext + 0.5; x += 6) { const y = deckY(x); x === xa - ext ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    if (o.deck2) { ctx.strokeStyle = o.deck2; ctx.lineWidth = 3; ctx.beginPath(); for (let x = xa; x <= xb + 0.5; x += 6) { const y = deckY(x) - 5; x === xa ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    // towers (on piers in the river)
    [xa, xb].forEach(x => { ctx.fillStyle = '#c9cfdb'; U.rr(ctx, x - 14, yd + 6, 28, 82, 4); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = '#e4e7ee'; U.rr(ctx, x - 8, top - 10, 16, yd - top + 18, 3); ctx.fill(); ctx.stroke(); dot(ctx, x, top, CABLE, 5); });
    if (o.mark != null) { const y = cabY(o.mark); ctx.strokeStyle = BLUE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(o.mark, y, 14, 0, TAU); ctx.stroke(); }
    return { deckY, cabY, top }; };

  /* ---- the main cable in cross-section: 49 wires in rings of 1, 8, 16 and 24; 22 corroded wires near the bottom, where water collects ---- */
  const WIRES = (() => { const P = [], R = [[1, 0, 0], [8, 1.65, 0.2], [16, 3.22, 0.1], [24, 4.8, 0.05]]; let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    R.forEach(([n, r, ph]) => { for (let k = 0; k < n; k++) { const a = ph + k * TAU / n; P.push({ x:r * Math.cos(a), y:r * Math.sin(a), bad:false, score:r * Math.sin(a) + 2 * rnd() + 0.3 * r }); } });
    P.slice().sort((a, b) => b.score - a.score).slice(0, 22).forEach(w => { w.bad = true; });
    return P; })();
  const section = (ctx, cx, cy, d, o = {}) => {
    ctx.fillStyle = '#eef1f6'; ctx.beginPath(); ctx.arc(cx, cy, d * 5.6, 0, TAU); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.stroke();
    WIRES.forEach((w, i) => { const x = cx + w.x * d, y = cy + w.y * d, rr = d * 0.6;
      ctx.fillStyle = w.bad ? RUST : '#c9d1de'; ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); ctx.strokeStyle = w.bad ? '#8a4a25' : STEEL; ctx.lineWidth = 1.5; ctx.stroke();
      if (w.bad) { ctx.strokeStyle = '#5a2f16'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - rr * 0.5, y - rr * 0.35); ctx.lineTo(x - rr * 0.05, y + rr * 0.15); ctx.lineTo(x + rr * 0.45, y - rr * 0.25); ctx.stroke(); }
      else { ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(x - rr * 0.3, y - rr * 0.3, rr * 0.25, 0, TAU); ctx.fill(); } });
    if (o.scan) { // an inspection scanner's beam sweeping round the cable at a steady speed
      const a = now() * 0.9; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, d * 5.6, 0, TAU); ctx.clip();
      ctx.fillStyle = 'rgba(58,111,216,.13)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, d * 6, a - 0.5, a); ctx.closePath(); ctx.fill(); ctx.restore();
      line(ctx, cx, cy, cx + d * 5.6 * Math.cos(a), cy + d * 5.6 * Math.sin(a), 'rgba(58,111,216,.55)', 2);
      ctx.strokeStyle = 'rgba(58,111,216,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, d * 5.6 + 8, a - 0.25, a + 0.25); ctx.stroke(); } };
  const legend = (ctx, x, y) => { [[0, '#c9d1de', STEEL, 'intact wire'], [1, RUST, '#8a4a25', 'corroded wire']].forEach(([k, f, s, w]) => { const yy = y + k * 26;
    ctx.fillStyle = f; ctx.beginPath(); ctx.arc(x, yy - 5, 8, 0, TAU); ctx.fill(); ctx.strokeStyle = s; ctx.lineWidth = 1.5; ctx.stroke(); word(ctx, T(w), x + 16, yy, SOFT, 15, 170); }); };

  /* ---- a dial gauge 0–max; the needle follows the slider, with no marks or colours tied to any answer ---- */
  const gauge = (ctx, cx, cy, r, v, max, minor, major, lab) => {
    const A0 = Math.PI * 5 / 6, SW = Math.PI * 4 / 3, ang = x => A0 + SW * clamp(x / max, 0, 1);
    ctx.fillStyle = '#26304a'; ctx.beginPath(); ctx.arc(cx, cy, r + 12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fbfcff'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
    for (let k = 0; k <= Math.round(max / minor); k++) { const x = k * minor, a = ang(x), M = Math.abs(x / major - Math.round(x / major)) < 1e-6, r1 = r - 6, r0 = r - (M ? 22 : 13);
      line(ctx, cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), DARK, M ? 3 : 1.5);
      if (M) txt(ctx, String(+x.toFixed(2)), cx + (r - 38) * Math.cos(a), cy + (r - 38) * Math.sin(a) + 6, INK, 15, 'center'); }
    word(ctx, T(lab), cx, cy + r * 0.62, SOFT, 14, r * 1.3, 'center');
    const a = ang(v); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 4; line(ctx, cx - 14 * Math.cos(a), cy - 14 * Math.sin(a), cx + (r - 18) * Math.cos(a), cy + (r - 18) * Math.sin(a), '#2b3550', 4); ctx.restore();
    dot(ctx, cx, cy, '#2b3550', 8); dot(ctx, cx, cy, '#fff', 3); };
  const tag = (ctx, x, y, w, h, key, val, col = INK) => { panel(ctx, x, y, w, h, 12); word(ctx, T(key), x + w / 2, y + 24, SOFT, 14, w - 16, 'center'); txt(ctx, val, x + w / 2, y + h - 14, col, 20, 'center'); };

  /* ---- top view of a channel crossed by a bridge on piers, and a container-ship outline ---- */
  const topView = (ctx, x0, y0, w, h, bx, piers) => { water(ctx, x0, y0, w, h, -1);
    ctx.fillStyle = '#d9cfb8'; ctx.fillRect(x0, y0, w, 14); ctx.fillRect(x0, y0 + h - 14, w, 14);
    ctx.fillStyle = '#c8ccd6'; ctx.fillRect(bx - 13, y0, 26, h); ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.strokeRect(bx - 13, y0, 26, h);
    line(ctx, bx, y0, bx, y0 + h, '#f4f6fa', 1.5);
    piers.forEach(py => { ctx.fillStyle = '#9aa1b6'; U.rr(ctx, bx - 22, py - 16, 44, 32, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); }); };
  // ship seen from above, bow pointing right, length L; the wake behind it drifts away at a steady pace
  const ship = (ctx, x, y, L, wake = true) => { const B = L * 0.16, t = now(), bob = 1.2 * Math.sin(t * 1.1);
    y += bob;
    if (wake) { ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2.5; for (let k = 0; k < 4; k++) { const f = mod(t * 0.35 + k / 4, 1), dx = 20 + f * L * 0.55, sp = B * 0.5 + f * B * 0.9;
      ctx.globalAlpha = 1 - f; ctx.beginPath(); ctx.moveTo(x - L / 2 - dx, y - sp); ctx.lineTo(x - L / 2 - dx + 14, y - sp * 0.7); ctx.moveTo(x - L / 2 - dx, y + sp); ctx.lineTo(x - L / 2 - dx + 14, y + sp * 0.7); ctx.stroke(); }
      ctx.globalAlpha = 1; }
    ctx.fillStyle = '#e9ecf2'; ctx.beginPath(); ctx.moveTo(x - L / 2, y - B / 2); ctx.lineTo(x + L * 0.3, y - B / 2); ctx.quadraticCurveTo(x + L / 2, y - B / 2, x + L / 2 + 2, y); ctx.quadraticCurveTo(x + L / 2, y + B / 2, x + L * 0.3, y + B / 2); ctx.lineTo(x - L / 2, y + B / 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const cols = ['#8fa8c8', '#c9a27a', '#9cc2a8', '#b8a6cf'], n = 9, cw = L * 0.62 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = cols[(i + j * 3) % 4]; ctx.fillRect(x - L * 0.3 + i * cw + 1, y - B / 2 + 3 + j * (B / 2 - 3), cw - 2, B / 2 - 4); }
    ctx.fillStyle = '#f7f8fb'; U.rr(ctx, x - L * 0.46, y - B / 2 + 2, L * 0.12, B - 4, 3); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 1.4; ctx.stroke(); };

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
  // R1: the footbridge with the inspected cable point circled; a callout to the cable's cross-section (scanner beam sweeping); a 0–100 % bar follows the slider
  const r1 = (ctx, v) => {
    footbridge(ctx, 120, 400, 290, 130, { mark:190 });
    const cx = 585, cy = 330, d = 17;
    ctx.strokeStyle = 'rgba(58,111,216,.5)'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(201, 238); ctx.lineTo(cx - 72, cy - 70); ctx.moveTo(201, 256); ctx.lineTo(cx - 72, cy + 70); ctx.stroke(); ctx.setLineDash([]);
    section(ctx, cx, cy, d, { scan:true }); legend(ctx, 740, 300);
    const x0 = 70, x1 = 420, y = 430, f = clamp(v / 100, 0, 1);
    ctx.fillStyle = '#fff'; U.rr(ctx, x0, y, x1 - x0, 22, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    if (f > 0) { ctx.save(); U.rr(ctx, x0, y, x1 - x0, 22, 8); ctx.clip(); ctx.fillStyle = 'rgba(58,111,216,.45)'; ctx.fillRect(x0, y, (x1 - x0) * f, 22); ctx.restore(); }
    for (let k = 0; k <= 100; k += 25) { const x = x0 + (x1 - x0) * k / 100; line(ctx, x, y + 22, x, y + 28, DARK, 2); txt(ctx, k + '%', x, y + 44, SOFT, 13, 'center'); }
    word(ctx, T('strength left'), x0, y - 10, SOFT, 15, 340); };
  // R2 / R3: the footbridge (gentle sway), a strength card and a load card, and a safety-factor gauge for the slider
  const r23 = (strength, corroded) => (ctx, v) => {
    footbridge(ctx, 110, 440, 290, 140, { sway:2, ext:62 });
    if (corroded) { line(ctx, 262, 232, 239, 263, 'rgba(58,111,216,.6)', 2); ctx.strokeStyle = BLUE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(236, 267, 9, 0, TAU); ctx.stroke(); section(ctx, 275, 212, 4.4); }
    tag(ctx, 50, 400, 200, 80, 'cable strength', strength + ' kN', corroded ? RUST : INK);
    tag(ctx, 290, 400, 200, 80, 'load in cable', '400 kN', LOADC);
    gauge(ctx, 800, 355, 112, v, 6, 0.25, 1, 'safety factor'); };
  // R4: the crowd as a distributed load: arrows along the span whose length follows the slider; the deck sags a little more as the load grows
  const r4 = (ctx, v) => { const f = clamp(v / 400, 0, 1);
    const B = footbridge(ctx, 110, 480, 330, 160, { sag:3 + 12 * f, sway:1.2, ext:60 });
    for (let k = 0; k < 13; k++) { const x = 135 + k * 26.7, yb = B.deckY(x) - 6, L = 8 + 92 * f; if (L > 9) arrow(ctx, x, yb - L, x, yb, 'rgba(201,86,75,.85)', 2.5, 9); }
    line(ctx, 135, B.deckY(135) - 14 - 92 * f, 455, B.deckY(455) - 14 - 92 * f, 'rgba(201,86,75,.5)', 2);
    word(ctx, T('crowd'), 295, 150, LOADC, 16, 200, 'center');
    panel(ctx, 610, 270, 290, 130); txt(ctx, '300 × 60 kg', 755, 320, INK, 24, 'center'); txt(ctx, 'g = 10 N/kg', 755, 362, SOFT, 20, 'center'); };
  // R5: the renovated footbridge with its three given loads on cards; the deck sag and a total-load gauge follow the slider
  const r5 = (ctx, v) => { const f = clamp(v / 800, 0, 1);
    footbridge(ctx, 100, 500, 280, 140, { sag:2 + 14 * f, sway:1.2, ext:60, deck2:'#b5a58b' });
    [['deck', '300 kN', DECK], ['heavier deck', '+ 50 kN', '#9c8763'], ['crowd', '+ 180 kN', LOADC]].forEach(([k, s, c], i) => tag(ctx, 40 + i * 190, 410, 170, 80, k, s, c));
    gauge(ctx, 800, 355, 112, v, 800, 50, 200, 'total load'); };
  // R6: top view of the channel; the ship outline steams toward a pier (wake drifting behind); its momentum arrow follows the slider
  const r6 = (ctx, v) => { topView(ctx, 30, 196, 650, 300, 600, [272, 420]);
    ctx.save(); ctx.beginPath(); ctx.rect(30, 210, 650, 272); ctx.clip(); ship(ctx, 230, 420, 260); ctx.restore();
    const bow = 362, L = 150 * clamp(v / 10, 0, 1); if (L > 2) arrow(ctx, bow + 6, 420, bow + 6 + L, 420, BLUE, 5, 16);
    word(ctx, 'p', bow + 8, 404, BLUE, 18, 30);
    panel(ctx, 40, 120, 250, 64); txt(ctx, 'm = 100 000 t', 165, 148, INK, 18, 'center'); txt(ctx, 'v = 3.3 m/s', 165, 174, SOFT, 18, 'center');
    word(ctx, T('pier'), 574, 392, DARK, 15, 110, 'right'); };
  // R7: the footbridge as it stands, river flowing beneath
  const r7 = ctx => { footbridge(ctx, 85, 405, 300, 150, { sway:2, ext:50 }); };
  // R8: top view of the old bridge's channel with plain piers, and a ship outline far off, under way
  const r8 = ctx => { topView(ctx, 20, 150, 480, 340, 400, [235, 405]); ctx.save(); ctx.beginPath(); ctx.rect(20, 164, 480, 312); ctx.clip(); ship(ctx, 140, 320, 170); ctx.restore(); };

  /* ================= H153 · Bridge Guardian ================= */
  G('w-civil')('H153', 'csbridge', '🌉', 'Bridge Guardian', 'Safety Factor = Strength ÷ Load;  Momentum p = m v',
    'A bridge has to carry its loads with plenty of strength to spare. Engineers compare the strength of each part with the load it actually carries, and that ratio is called the <b>safety factor</b>. In a suspension bridge the deck hangs from main cables made of many steel wires that share the pull, so every wire that rusts through leaves less strength for the rest. Loads add up: the weight of the deck itself, anything added during a renovation, and the people or vehicles on it all hang from the same cables. A margin that looks generous on paper can disappear when corrosion and extra load arrive together, which is why inspectors check cables, set crowd limits and load-test a bridge before it reopens. Bridges over shipping channels face another danger: a ship\'s <b>momentum</b>, p = m v. A large container ship has a mass of around a hundred million kilograms, so even at a few metres per second it carries far more momentum than a pier designed decades ago for smaller ships can absorb. Engineers now guard piers with fenders and protective islands that stop or turn a ship before it reaches the bridge. Structural engineers, bridge inspectors and port engineers share this work.',
    'strength left = intact wires ÷ all wires      safety factor = strength ÷ load      weight W = n × m × g      total load = sum of all the loads      momentum p = m × v',
    'Count the wires that still work and divide by all the wires. Safety factor = strength ÷ load. Weight = mass × g gives newtons; divide by 1000 for kilonewtons. For momentum, turn tonnes into kilograms first, then multiply by the speed.',
    'Make a "cable" from 10 sewing threads and hang a small bag from it. Add coins one at a time and note how many it holds before it snaps. Then try a cable of 5 threads. Does the strength drop in proportion to the number of threads?',
    [ pic('Case file: the footbridge cable', '<b>Case file:</b> the Kestrel Footbridge, a fictional suspension bridge modelled on a real one. You are the <b>bridge inspector</b>. One main cable is a bundle of <b>49</b> steel wires, and your scan shows <b>22</b> of them corroded and possibly broken. If every wire carries an equal share, what percentage of the cable\'s strength is left?', 55, [0, 100, 1, 'cable strength left (%)'],
        'intact wires = 49 − 22 = 27, so strength left = 27 ÷ 49 ≈ 0.551 ≈ 55 %. The pull that the broken wires used to carry has moved onto the 27 that remain.', r1),
      pic('Safety factor when new', 'When new, this cable could carry <b>1200 kN</b> before breaking. In normal use the design load in it is <b>400 kN</b>. Engineers divide strength by load to get the <b>safety factor</b>. What was it?', 3, [0, 6, 0.25, 'safety factor, new cable'],
        'safety factor = 1200 ÷ 400 = 3. The cable could hold three times its normal load: a margin for corrosion, crowds, wind and errors in the estimates.', r23(1200, false)),
      pic('Safety factor after corrosion', 'With only about <b>55 %</b> of its strength left, the cable can now carry <b>660 kN</b>. The load in it is still <b>400 kN</b>. What is the safety factor now?', 1.65, [0, 6, 0.05, 'safety factor, corroded cable'],
        '55 % of 1200 kN = 660 kN, and 660 ÷ 400 = 1.65. Most of the margin has gone, so any extra load is now far more dangerous.', r23(660, true)),
      pic('Crowd load', 'On a holiday about <b>300</b> people are on the deck at once. Take an average mass of <b>60 kg</b> and g = <b>10 N/kg</b>. What is the total weight of the crowd, in kilonewtons?', 180, [0, 400, 10, 'crowd weight (kN)'],
        'weight = 300 × 60 kg × 10 N/kg = 180 000 N = 180 kN (1 kN = 1000 N). That is far more people than a narrow footbridge like this should hold at once.', r4),
      pic('Add up the loads', 'The deck weighs <b>300 kN</b>. During the renovation a heavier deck added <b>50 kN</b>, and the crowd adds <b>180 kN</b>. What total load must the cables hold up?', 530, [0, 800, 10, 'total load on the cables (kN)'],
        'total = 300 + 50 + 180 = 530 kN, far more than the old deck plus the small crowd the design assumed. The pull in every cable rises with it, while the corroded cable has lost almost half its strength.', r5),
      pic('Second case file: the ship', '<b>Second case file:</b> another fictional bridge, the Harbour Gate Bridge, crosses a busy shipping channel. After electrical blackouts the container ship <b>Blue Heron</b>, mass <b>100 000 t</b>, loses steering and heads for a pier at <b>3.3 m/s</b>. What is its momentum, in units of 10⁸ kg·m/s?', 3.3, [0, 10, 0.1, 'ship momentum (× 10⁸ kg·m/s)'],
        '100 000 t = 100 000 000 kg = 10⁸ kg, so p = m × v = 10⁸ × 3.3 = 3.3 × 10⁸ kg·m/s. Even at jogging speed, a ship this heavy carries far more momentum than a pier built for smaller ships can stop.', r6),
      chp('Decision: before reopening', 'Back at the Kestrel Footbridge. The owner wants it open again for next week\'s festival, and every closed day costs the town ticket money and a busy crossing. What should the inspector require first?', ['Reopen now, since the new deck looks strong', 'Test or replace the cables, and cap the crowd', 'Add an even heavier deck to stiffen it up', 'Reopen, but let visitors on only in daylight'], 2,
        'Corroded cables cannot be judged by looking at a new deck: they must be inspected, load-tested or replaced, and a crowd limit must be set and checked at the gate. Keeping the bridge closed really does cost the town money and convenience, which is why owners push to reopen, but a heavier deck only adds load and daylight does not make the cables any stronger.', r7),
      chp('The lesson: guarding the piers', 'Ships have grown much larger since many bridges were built; the Harbour Gate Bridge dates from the 1970s. Which change best protects its piers from a ship that has lost control?', ['Fenders and rock islands around the piers', 'Paint the piers in bright warning colours', 'A lower speed limit for cars on the bridge', 'Thinner piers so that ships can pass easily'], 1,
        'Fenders and protective islands stop or turn a drifting ship before it reaches the pier, and many older bridges are now being checked and fitted with them. Bright paint helps crews who can still steer, but a ship that has lost power and steering cannot avoid the pier, and car speeds or thinner piers do nothing against its momentum.', r8) ]);
})();
