/* ================= HIGH SCHOOL · Real world · Capstan and rope friction (syllabus topic H57) =================
   A rope wound round a turning drum: friction lets a small pull on one end hold a huge load on the other,
   T_load = T_hand × e^(μθ). Every full turn multiplies the tension by the same factor.
   Six rounds: how tension grows, the factor per turn, three turns, a slippery rope, which way friction acts,
   and the hand pull needed to hold a ship. Placed in Real World → Transport. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Friction at Work · The Capstan Equation';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const ROPE = '#d8c79a', ROPED = '#a8955f', STEEL = '#9aa1b2';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const group = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  /* ---- the capstan, seen from the side ---- */
  // (x, y): centre of the drum; n: number of turns of rope (0…10); the drum turns and the rope crawls
  const capstan = (ctx, x, y, n, o = {}) => { const t = now(), W = 46, Hh = 110;
    // deck
    ctx.fillStyle = '#c9cfdc'; ctx.fillRect(x - 230, y + Hh / 2 + 10, 460, 14);
    // drum body with turning ribs
    ctx.fillStyle = STEEL; U.rr(ctx, x - W, y - Hh / 2, 2 * W, Hh, 8); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#7d8496'; ctx.beginPath(); ctx.ellipse(x, y - Hh / 2, W + 8, 12, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b8bfcd'; ctx.beginPath(); ctx.ellipse(x, y - Hh / 2, W, 9, 0, 0, 7); ctx.fill();
    for (let k = 0; k < 6; k++) { const a = t * 1.1 + k * Math.PI / 3, xx = x + W * Math.sin(a); if (Math.cos(a) > 0) line(ctx, xx, y - Hh / 2 + 6, xx, y + Hh / 2 - 6, '#7d8496', 2); }
    ctx.fillStyle = '#5d6475'; ctx.fillRect(x - W - 6, y + Hh / 2, 2 * W + 12, 12);
    // rope turns: front halves drawn as slanted bands, moving texture
    const m = Math.max(0, Math.round(n)), gap = Math.min(16, (Hh - 20) / Math.max(1, m)), y0 = y + (m - 1) * gap / 2;
    for (let i = 0; i < m; i++) { const yy = y0 - i * gap; ctx.strokeStyle = ROPED; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - W - 2, yy + 5); ctx.quadraticCurveTo(x, yy + 14, x + W + 2, yy - 3); ctx.stroke();
      ctx.strokeStyle = ROPE; ctx.lineWidth = 4; ctx.setLineDash([6, 4]); ctx.lineDashOffset = -t * 20; ctx.beginPath(); ctx.moveTo(x - W - 2, yy + 5); ctx.quadraticCurveTo(x, yy + 14, x + W + 2, yy - 3); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; }
    // the two free ends: hand side (left, low tension) and load side (right, high tension)
    const yl = m ? y0 + 5 : y, yr = m ? y0 - (m - 1) * gap - 3 : y;
    ctx.strokeStyle = ROPED; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - W - 2, yl); ctx.lineTo(x - 190, y + 18); ctx.stroke();
    ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + W + 2, yr); ctx.lineTo(x + 200, y - 30); ctx.stroke();
    // a sailor's hands (simple) and the ship's line
    ctx.fillStyle = '#3a64c8'; U.rr(ctx, x - 222, y - 20, 30, 64, 8); ctx.fill(); ctx.fillStyle = '#f1c27d'; ctx.beginPath(); ctx.arc(x - 207, y - 32, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(x - 207, y - 40, 13, Math.PI, 0); ctx.fill();
    arrow(ctx, x - 150, y + 32, x - 205, y + 46, BLU, 3); txt(ctx, o.hand || T('hand'), x - 210, y + 76, BLU, 15);
    arrow(ctx, x + 140, y - 20, x + 215, y - 36, RED, 4); txt(ctx, o.load || T('ship\'s pull'), x + 120, y - 50, RED, 15);
    // turning arrow on top of the drum
    ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y - Hh / 2 - 22, W + 4, 8, 0, 0.3, 2.6); ctx.stroke(); };
  // bars of the tension after 0, 1, 2… turns (values in N); null draws '?'
  const bars = (ctx, x, y, h, vals, max, labs) => { line(ctx, x - 6, y, x + vals.length * 78, y, SOFT, 2);
    vals.forEach((v, i) => { const bx = x + i * 78; if (v == null) { txt(ctx, '?', bx + 26, y - 20, VIO, 30, 'center'); } else { const hh = Math.max(2, Math.min(1, v / max) * h); ctx.fillStyle = i ? '#c0563a' : BLU; ctx.fillRect(bx, y - hh, 52, hh); txt(ctx, group(v), bx + 26, y - hh - 8, i ? '#c0563a' : BLU, 13, 'center'); }
      txt(ctx, labs[i], bx + 26, y + 18, SOFT, 13, 'center'); }); };
  const turnLabs = n => [T('hand')].concat(Array.from({ length:n }, (_, i) => (i + 1) + ' ' + T(i ? 'rope turns' : 'turn')));
  const data = (ctx, list, x = 520, y = 230, col = VIO) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, col, 18));

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the measured tensions after each turn: 50, 330, 2170, 14 300 N
  const r1 = ctx => { capstan(ctx, 250, 200, 3, { hand:'50 N' }); bars(ctx, 120, 480, 120, [50, 330, 2170, 14300], 14300, turnLabs(3)); };
  // R2: one turn; the factor from the slider sets the load
  const r2 = (ctx, v) => { capstan(ctx, 260, 210, 1, { hand:'50 N', load:'? N' }); data(ctx, ['μ = 0.30', 'θ = 2π', 'e^(μθ) = e^(1.88)'], 540, 250);
    bars(ctx, 560, 480, 120, [50, 50 * v], 600, turnLabs(1)); };
  // R3: three turns; bar for the slider's answer (kN)
  const r3 = (ctx, v) => { capstan(ctx, 260, 210, 3, { hand:'80 N' }); data(ctx, ['μ = 0.30', '× 6.59 ' + T('per turn')], 540, 250);
    bars(ctx, 520, 480, 110, [80, 527, 3474, v * 1000], 30000, turnLabs(3)); };
  // R4: an oily rope with half the friction; the slider sets the number of turns
  const r4 = (ctx, v) => { const n = Math.max(0, Math.min(10, Math.round(v))); capstan(ctx, 260, 210, n); data(ctx, ['μ = 0.15', T('before') + ': μ = 0.30, 3 ' + T('rope turns')], 540, 250); };
  // R5: the drum seen from above with a few rope coils; arrows show the ship's pull and the hand's pull
  const r5 = ctx => { const x = 250, y = 300, t = now(); ctx.fillStyle = '#c9cfdc'; ctx.beginPath(); ctx.arc(x, y, 120, 0, 7); ctx.fill();
    [104, 92, 80].forEach(r => { ctx.strokeStyle = ROPED; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.strokeStyle = ROPE; ctx.lineWidth = 5; ctx.setLineDash([8, 6]); ctx.lineDashOffset = t * 25; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; });
    ctx.fillStyle = STEEL; ctx.beginPath(); ctx.arc(x, y, 66, 0, 7); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let k = 0; k < 6; k++) { const a = t * 0.9 + k * Math.PI / 3; line(ctx, x, y, x + 60 * Math.cos(a), y + 60 * Math.sin(a), '#7d8496', 3); }
    ctx.strokeStyle = ROPED; ctx.lineWidth = 9; line(ctx, x - 104, y, x - 104, y + 160, ROPED, 9); line(ctx, x + 80, y - 30, x + 230, y - 30, ROPED, 11);
    arrow(ctx, x - 125, y + 120, x - 125, y + 175, BLU, 3); txt(ctx, T('hand'), x - 135, y + 196, BLU, 15, 'right');
    arrow(ctx, x + 180, y - 52, x + 240, y - 52, RED, 4); txt(ctx, T('ship\'s pull'), x + 130, y - 66, RED, 15);
    txt(ctx, T('seen from above'), 30, 110, SOFT, 15); };
  // R6: ship pulls 20 000 N on three turns; the slider sets the hand's pull
  const r6 = (ctx, v) => { capstan(ctx, 260, 210, 3, { hand:fmt(v) + ' N', load:'20 000 N' }); data(ctx, ['μ = 0.30', '× 6.59 ' + T('per turn'), '6.59³ ≈ 286'], 540, 250);
    bars(ctx, 520, 480, 110, [v, v * 6.59, v * 6.59 * 6.59, v * 286], 30000, turnLabs(3)); };

  /* ================= H57 · Capstan ================= */
  G('w-transport')('H57', 'hscapstan', '⚓', 'Capstan Pull', 'The Capstan Equation: T₂ = T₁ e^(μθ)',
    'When a rope is wound round a drum, friction between them carries most of the load. Along the rope the tension grows by the same <b>factor</b> for each bit of wrap, so <b>T₂ = T₁ e^(μθ)</b>, where <b>μ</b> is the friction coefficient and <b>θ</b> the wrap angle in radians (one full turn is 2π). With μ = 0.30 each turn multiplies the tension by <b>e^(0.30 × 2π) ≈ 6.6</b>, so three turns give about 6.6³ ≈ 290 times: a 50 N pull holds over 14 000 N. Friction on the rope points <b>against the load\'s pull</b>, towards the hand. The grip depends on the product <b>μθ</b>, so a slippery rope needs more wrap.',
    'T₂ = T₁ e^(μθ)      θ = 2π × turns      factor per turn = e^(2πμ)      μ = 0.30: × 6.59 per turn      n turns: factor = (e^(2πμ))ⁿ',
    'Find the factor for one turn, e^(μ × 2π), then multiply by it once for every turn. To go the other way, divide the load by the total factor.',
    'Wrap a rope or a belt twice round a smooth pole and ask a friend to pull hard on one end. You can hold it with one hand: three turns, and you can hold them with two fingers.',
    [ chp('Turn by turn', 'A sailor pulls with <b>50 N</b>. After 1, 2 and 3 turns round the drum the rope tension is <b>330 N</b>, <b>2170 N</b> and <b>14 300 N</b>. How does the tension grow?', ['By the same factor every turn', 'By the same amount every turn', 'It doubles every turn', 'Only the last turn matters'], 1,
        '330 ÷ 50 ≈ 6.6, 2170 ÷ 330 ≈ 6.6 and 14 300 ÷ 2170 ≈ 6.6: each turn multiplies the tension by the same factor. Adding a fixed amount would give 50, 330, 610, 890.', r1),
      pic('Factor per turn', 'The rope and drum have <b>μ = 0.30</b>. One full turn is <b>θ = 2π</b>. Set the factor <b>e^(μθ)</b> by which one turn multiplies the tension.', 6.6, [1, 10, 0.1, 'factor per turn'],
        'μθ = 0.30 × 2π ≈ 1.88, and e^1.88 ≈ 6.6. So 50 N on the hand side becomes about 330 N after one turn.', r2),
      pic('Three turns', 'With <b>3 turns</b> (× <b>6.59</b> per turn) a sailor pulls with <b>80 N</b>. Set the load the rope can hold, in kN.', 22.9, [0, 30, 0.1, 'load (kN)'],
        '80 × 6.59³ = 80 × 286 ≈ 22 900 N ≈ 22.9 kN: about the weight of 2.3 tonnes, held with the pull of an 8 kg bag.', r3),
      pic('Oily rope', 'Oil on the rope halves the friction to <b>μ = 0.15</b>. Before, <b>3 turns</b> at μ = 0.30 held the ship. How many turns give the same grip now?', 6, [0, 10, 1, 'turns'],
        'The factor is e^(μθ), so it depends on μ × θ. Halving μ needs double θ: 2 × 3 = 6 turns.', r4),
      chp('Which way?', 'The drum turns and the ship pulls hard on one end. Which way does the drum\'s friction push on the <b>rope</b>?', ['Towards the hand, against the ship\'s pull', 'Towards the ship, with its pull', 'Straight into the drum', 'No friction while the drum turns'], 1,
        'The tension falls from the ship\'s side to the hand\'s side, so along the rope something must pull back against the ship: that is the drum\'s friction, pointing towards the hand.', r5),
      pic('Hold the ship', 'A ship pulls with <b>20 000 N</b> on a rope with <b>3 turns</b> (total factor ≈ <b>286</b>). Set the pull the sailor needs on the hand side.', 70, [0, 200, 1, 'hand pull (N)'],
        'T_hand = 20 000 ÷ 286 ≈ 70 N: about the weight of a 7 kg bag. The motor-driven drum does the real work.', r6) ]);
})();
