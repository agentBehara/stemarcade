/* ================= HIGH SCHOOL · Real world · Career Case File: Ranked Ballots (syllabus topic H142) =================
   The student is the election officer for a made-up town council seat with three fictional candidates, Teal, Amber
   and Violet, and 1000 ranked ballots. Original drawings only: a ballot box with cards dropping in, a tally board of
   bars, ranked ballot cards, and transfer arrows that carry an eliminated candidate's ballots to their next choices.
   No real candidates, parties, places or people appear anywhere.
   Eight rounds: Teal's first-choice share, is there a majority (and who is eliminated), Amber's and Teal's totals after
   the transfer, Amber's share of the ballots still counting, the plurality winner, what ranked choice guarantees,
   and why two similar candidates can split a vote. Placed in Real World → Government & Elections. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Government & Elections · Ranked Ballots';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const mod = (x, m) => ((x % m) + m) % m;
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#5d6475', CARD = '#fffdf7', EDGE = '#b9b2cf', GREY = '#a3a8b8';
  // the three fictional candidates: [label key, colour, light colour]
  const C = { t:['Teal', '#1f9488', '#cdeeea'], a:['Amber', '#d98a1c', '#fbe6c4'], v:['Violet', '#8a63c9', '#e7ddf6'] };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(12, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };
  const dashed = (ctx, x0, y0, x1, y1, col, lw = 2, d = [6, 5]) => { ctx.setLineDash(d); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };

  /* ---- a ballot card: header stripe and three rows (colour chip, short bar for the name, rank box) ----
     rows: list of [candidate key, mark] where mark is a rank number, 'x' (a single cross), '' (blank) or null;
     o.dim: rows to fade; o.strike: row index drawn struck out; o.draw: 0…1 how much of the marks is written so far */
  const ballot = (ctx, x, y, w, h, rows, o = {}) => {
    ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
    ctx.fillStyle = 'rgba(60,50,90,.12)'; U.rr(ctx, 3, 4, w, h, 8); ctx.fill();
    ctx.fillStyle = CARD; U.rr(ctx, 0, 0, w, h, 8); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#d9d3ea'; U.rr(ctx, 6, 6, w - 12, Math.max(4, h * 0.12), 3); ctx.fill();
    const top = 6 + h * 0.12 + h * 0.05, rh = (h - top - 6) / rows.length;
    rows.forEach(([k, mark], i) => { const ry = top + i * rh, cy = ry + rh / 2, fade = o.dim && o.dim.includes(i);
      ctx.globalAlpha = fade ? 0.35 : 1;
      const r = Math.min(rh * 0.28, w * 0.07); dot(ctx, 8 + r + 2, cy, C[k][1], r);
      ctx.fillStyle = '#cfd3de'; U.rr(ctx, 8 + 2 * r + 8, cy - Math.max(2, rh * 0.08), w * 0.42, Math.max(4, rh * 0.16), 2); ctx.fill();
      const bs = Math.min(rh * 0.7, w * 0.2), bx = w - bs - 8, by = cy - bs / 2;
      ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.strokeRect(bx, by, bs, bs);
      const shown = o.draw == null ? 1 : clamp(o.draw * rows.length - i, 0, 1);
      if (mark && shown > 0) { ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bs * shown, bs); ctx.clip();
        if (mark === 'x') { line(ctx, bx + bs * 0.2, by + bs * 0.2, bx + bs * 0.8, by + bs * 0.8, INK, 2.4); line(ctx, bx + bs * 0.8, by + bs * 0.2, bx + bs * 0.2, by + bs * 0.8, INK, 2.4); }
        else txt(ctx, String(mark), bx + bs / 2, by + bs * 0.78, INK, Math.round(bs * 0.75), 'center');
        ctx.restore(); }
      ctx.globalAlpha = 1;
      if (o.strike === i) line(ctx, 6, cy, w - 6, cy, '#7d7890', 2.5); });
    ctx.restore(); };

  /* ---- a ballot box with cards dropping into the slot (a seeded colour order, the same for every slider value) ---- */
  const ORDER = 'tatvtavtatvtatvatvtatvtav';   // 25 first choices: 10 Teal, 8 Amber, 7 Violet (= 400 : 320 : 280)
  const box = (ctx, x, y, w = 130, h = 104) => { const t = now();
    for (let k = 0; k < 3; k++) { const ph = mod(t * 0.45 + k / 3, 1), idx = mod(Math.floor(t * 0.45 + k / 3) * 3 + k, ORDER.length), key = ORDER[idx];
      const cy = y - 78 + ph * 74; if (ph < 0.97) { ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - 120, w + 40, 120 + 6); ctx.clip();
        ballot(ctx, x + w / 2 - 22 + 4 * Math.sin(k * 2.1), cy, 44, 54, [[key, 1], [key === 't' ? 'a' : 't', ''], [key === 'v' ? 'a' : 'v', '']]); ctx.restore(); } }
    ctx.fillStyle = '#e8e4f4'; U.rr(ctx, x, y, w, h, 10); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#4a4160'; U.rr(ctx, x + w / 2 - 34, y - 3, 68, 8, 3); ctx.fill();
    ctx.fillStyle = '#fff'; U.rr(ctx, x + w / 2 - 26, y + 34, 52, 34, 6); ctx.fill(); ctx.strokeStyle = '#b6acd6'; ctx.lineWidth = 2; ctx.stroke();
    line(ctx, x + w / 2 - 14, y + 47, x + w / 2 + 14, y + 47, '#b6acd6', 2); line(ctx, x + w / 2 - 14, y + 56, x + w / 2 + 6, y + 56, '#b6acd6', 2); };

  /* ---- a tally board: vertical bars on a grid. cols: [{k, v, x, ghost, faded, grey, label}] ---- */
  const S = 0.35;         // pixels per ballot (800 ballots fill a board)
  const board = (ctx, x0, x1, base, top, cols, o = {}) => {
    ctx.fillStyle = 'rgba(255,255,255,.82)'; U.rr(ctx, x0, top - 16, x1 - x0, base - top + 52, 14); ctx.fill(); ctx.strokeStyle = '#d4cfe6'; ctx.lineWidth = 2; ctx.stroke();
    for (let n = 100; n * S <= base - top; n += 100) { const y = base - n * S; line(ctx, x0 + 40, y, x1 - 10, y, '#ece9f4', 1.5); txt(ctx, String(n), x0 + 34, y + 5, '#9a98ad', 12, 'right'); }
    line(ctx, x0 + 40, base, x1 - 10, base, DARK, 2.5);
    cols.forEach(c => { const col = c.grey ? GREY : C[c.k][1], w = c.w || 54, h = Math.max(0, c.v) * S;
      ctx.globalAlpha = c.faded ? 0.3 : 1; ctx.fillStyle = col; U.rr(ctx, c.x - w / 2, base - h, w, h, 4); ctx.fill(); ctx.globalAlpha = 1;
      if (c.ghost != null) dashed(ctx, c.x - w / 2 - 6, base - c.ghost * S, c.x + w / 2 + 6, base - c.ghost * S, DARK, 2, [5, 4]);
      if (c.faded) { ctx.setLineDash([5, 4]); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(c.x - w / 2, base - c.full * S, w, c.full * S); ctx.setLineDash([]); }
      if (c.num != null) txt(ctx, String(c.num), c.x, base - Math.max(h, c.faded ? c.full * S : 0) - 8, c.grey ? SOFT : col, 16, 'center');
      word(ctx, c.grey ? T(c.label) : T(C[c.k][0]), c.x, base + 24, c.grey ? SOFT : col, c.grey ? 13 : 16, c.lw || 96, 'center'); }); };

  /* ---- a ballot "token" moving along a curved path from (x0,y0) to (x1,y1) over a peak at height yp ---- */
  const qpt = (x0, y0, x1, y1, yp, p) => { const cx = (x0 + x1) / 2, cy = 2 * yp - (y0 + y1) / 2, q = 1 - p; return [q * q * x0 + 2 * q * p * cx + p * p * x1, q * q * y0 + 2 * q * p * cy + p * p * y1]; };
  const curve = (ctx, x0, y0, x1, y1, yp, col, lw) => { const cx = (x0 + x1) / 2, cy = 2 * yp - (y0 + y1) / 2; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
    const [ax, ay] = qpt(x0, y0, x1, y1, yp, 0.93); arrow(ctx, ax, ay, x1, y1, col, lw); };
  // n tokens spread evenly along the path, all moving at the same speed (more ballots → more tokens, from the given counts)
  const tokens = (ctx, x0, y0, x1, y1, yp, n, col) => { const t = now();
    for (let i = 0; i < n; i++) { const p = mod(t * 0.18 + i / n, 1), [x, y] = qpt(x0, y0, x1, y1, yp, 0.06 + p * 0.82);
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.25 * Math.sin(TAU * p)); ctx.fillStyle = CARD; U.rr(ctx, -7, -9, 14, 18, 3); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); dot(ctx, 0, -3, col, 2.6); ctx.restore(); } };

  /* ---- the transfer scene of round 2 (rounds 3 and 4): Violet's ballots move to their next choices ----
     teal / amber: the heights of those two bars; ghostT / ghostA: dashed marks at their round-1 totals */
  const BASE = 430, TOPB = 150, XT = 110, XV = 270, XE = 400, XA = 545;
  const transfer = (ctx, teal, amber, ghostT, ghostA) => {
    board(ctx, 30, 670, BASE, TOPB, [ { k:'t', v:teal, x:XT, ghost:ghostT }, { k:'v', v:0, x:XV, faded:true, full:280, num:280 },
      { k:'a', v:amber, x:XA, ghost:ghostA }, { grey:true, v:30, x:XE, label:'no next choice', lw:110 } ]);
    const vy = BASE - 280 * S - 30;
    [[XA, BASE - Math.max(amber, 320) * S - 22, 136, 180, C.a[1], 9], [XT, BASE - Math.max(teal, 400) * S - 22, 150, 70, C.t[1], 4], [XE, BASE - 30 * S - 30, vy - 34, 30, GREY, 2]].forEach(([x1, y1, yp, n, col, k], i) => {
      const x0 = XV + (i === 1 ? -14 : 14); curve(ctx, x0, vy, x1, y1, yp, col, 2.5); tokens(ctx, x0, vy, x1, y1, yp, k, col);
      const [lx, ly] = qpt(x0, vy, x1, y1, yp, i === 2 ? 0.55 : 0.5); ctx.fillStyle = '#fff'; U.rr(ctx, lx - 22, ly - 26, 44, 22, 8); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, String(n), lx, ly - 9, col === GREY ? SOFT : col, 15, 'center'); });
    // a Violet-first ballot on the right: the cross-out moves its count to the next choice (three example ballots in turn)
    const t = now(), ex = [[['v', 1], ['a', 2], ['t', 3]], [['v', 1], ['t', 2], ['a', 3]], [['v', 1], ['a', ''], ['t', '']]], j = mod(Math.floor(t / 3), 3), ph = mod(t, 3) / 3;
    ballot(ctx, 726, 250, 170, 190, ex[j], { strike:0 });
    const rh = (190 - 12 - 190 * 0.17) / 3, y0 = 250 + 6 + 190 * 0.17 + rh / 2, col = j === 2 ? GREY : (j === 0 ? C.a[1] : C.t[1]);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(722, y0); ctx.quadraticCurveTo(700, y0 + rh / 2, 718, y0 + rh); ctx.stroke(); arrow(ctx, 712, y0 + rh - 3, 721, y0 + rh, col, 3);
    if (j === 2) txt(ctx, '?', 708, y0 + rh * 1.8, SOFT, 16, 'center');
    dot(ctx, 722 - 14 * Math.sin(Math.PI * ph) + 0 * ph, y0 + rh * ph, col, 4); };

  /* ---- a share strip: 0–100 % in a long bar, filled to the slider value ---- */
  const strip = (ctx, x, y, w, v, col, label) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 34, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const f = clamp(v / 100, 0, 1); if (f > 0) { ctx.save(); U.rr(ctx, x, y, w, 34, 8); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x, y, w * f, 34); ctx.restore(); }
    [0, 25, 50, 75, 100].forEach(p => { line(ctx, x + w * p / 100, y + 34, x + w * p / 100, y + 42, DARK, 2); txt(ctx, p + ' %', x + w * p / 100, y + 60, SOFT, 13, 'center'); });
    if (label) word(ctx, label, x, y - 12, SOFT, 15, w); };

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

  const FIRST = [ { k:'t', v:400, num:400 }, { k:'a', v:320, num:320 }, { k:'v', v:280, num:280 } ];
  const firstCols = xs => FIRST.map((c, i) => Object.assign({}, c, { x:xs[i] }));

  /* ---- round pictures ---- */
  // R1: ballots drop into the box; first-choice tally; a 0–100 % strip filled to the slider value
  const r1 = (ctx, v) => { box(ctx, 44, 330); word(ctx, '1000 ' + T('ballots'), 109, 462, SOFT, 15, 150, 'center');
    board(ctx, 210, 520, 420, 170, firstCols([300, 375, 450]));
    const g = 10, x0 = 560, y0 = 214, cs = 22;   // 10 × 10 grid: one square = 1 % = 10 ballots
    for (let i = 0; i < 100; i++) { const cx = x0 + (i % g) * (cs + 2), cy = y0 + Math.floor(i / g) * (cs + 2), f = clamp(v - i, 0, 1);
      ctx.fillStyle = '#f4f2fa'; ctx.fillRect(cx, cy, cs, cs); if (f > 0) { ctx.fillStyle = C.t[1]; ctx.fillRect(cx, cy, cs * f, cs); } ctx.strokeStyle = '#d4cfe6'; ctx.lineWidth = 1; ctx.strokeRect(cx, cy, cs, cs); }
    txt(ctx, '□ = 10 ' + T('ballots'), x0 + 120, y0 + 262, SOFT, 14, 'center'); };
  // R2: the same tally, cards still arriving; no marks or lines on the board
  const r2 = ctx => { box(ctx, 40, 218, 110, 86); word(ctx, '1000 ' + T('ballots'), 95, 328, SOFT, 15, 140, 'center');
    board(ctx, 170, 500, 430, 160, firstCols([258, 340, 422]));
    ballot(ctx, 50, 346, 92, 112, [['a', 1], ['v', 2], ['t', 3]], { draw:mod(now() * 0.3 + 1, 1.4) }); };
  // R3: Violet's ballots move on; Amber's bar follows the slider (dashed mark: Amber's round-1 total)
  const r3 = (ctx, v) => transfer(ctx, 400, v, null, 320);
  // R4: Teal's bar follows the slider (dashed mark: Teal's round-1 total); Amber's total is given
  const r4 = (ctx, v) => transfer(ctx, v, 500, 400, null);
  // R5: the final count; cards keep arriving at both piles; the strip shows the share set on the slider
  const r5 = (ctx, v) => { board(ctx, 30, 480, BASE, TOPB, [ { k:'t', v:470, x:130, num:470 }, { k:'a', v:500, x:260, num:500 }, { grey:true, v:30, x:390, num:30, label:'no next choice', lw:110 } ]);
    const t = now(), SEQ = 'atatatatatatatatatatatatatatatatatatatatatatatatatatatatatatata'.slice(0, 63) + 'a';   // 1 ballot in 64 more for Amber ≈ 500 : 470
    ctx.fillStyle = '#ece9f4'; U.rr(ctx, 540, 420, 380, 40, 10); ctx.fill();
    for (let k = 0; k < 9; k++) { const p = mod(t * 0.12 + k / 9, 1), idx = mod(Math.floor(t * 0.12 + k / 9) * 9 + k, SEQ.length), col = C[SEQ[idx]][1];
      ctx.save(); ctx.translate(556 + p * 348, 440); ctx.fillStyle = CARD; U.rr(ctx, -9, -13, 18, 26, 3); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); dot(ctx, 0, -4, col, 3); ctx.restore(); }
    strip(ctx, 540, 300, 380, v, C.a[1], '970 ' + T('still counting')); };
  // R6: a ranked ballot where only the top row is read; the first-choice tally beside it
  const r6 = ctx => { const t = now(); ballot(ctx, 30, 160, 150, 190, [['t', 2], ['a', 1], ['v', 3]], { dim:[0, 2] });
    const sy = 160 + 190 * (0.5 - 0.5 * Math.cos(t * 1.4));
    ctx.fillStyle = 'rgba(58,111,216,.10)'; ctx.fillRect(24, sy - 5, 162, 10); line(ctx, 24, sy, 186, sy, 'rgba(58,111,216,.45)', 1.5);
    word(ctx, T('plurality'), 105, 392, SOFT, 16, 160, 'center');
    board(ctx, 210, 500, 430, 160, firstCols([290, 365, 440])); };
  // R7: the two kinds of ballot being filled in, side by side
  const r7 = ctx => { const t = now(), d = mod(t * 0.25 + 1, 1.3);
    ballot(ctx, 40, 170, 190, 210, [['t', ''], ['a', 'x'], ['v', '']], { draw:Math.min(1, d * 1.2), rot:0.025 * Math.sin(t * 0.9) }); ballot(ctx, 280, 170, 190, 210, [['t', 2], ['a', 1], ['v', 3]], { draw:d, rot:0.025 * Math.sin(t * 0.9 + 2) });
    word(ctx, T('plurality'), 135, 420, SOFT, 17, 190, 'center'); word(ctx, T('ranked choice'), 375, 420, SOFT, 17, 190, 'center'); };
  // R8: voters as dots (1 dot = 20 voters) in three groups; the Amber and Violet groups sit close together
  const SEEDS = []; { let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    [['t', 20, 120, 270], ['a', 16, 330, 230], ['v', 14, 410, 300]].forEach(([k, n, cx, cy]) => { for (let i = 0; i < n; i++) { const a = rnd() * TAU, r = 6 + 50 * Math.sqrt(rnd()); SEEDS.push([k, cx + r * Math.cos(a), cy + r * Math.sin(a) * 0.8, rnd() * TAU]); } }); }
  const r8 = ctx => { const t = now();
    ctx.fillStyle = 'rgba(217,138,28,.07)'; ctx.beginPath(); ctx.ellipse(370, 265, 125, 92, 0.35, 0, TAU); ctx.fill();
    SEEDS.forEach(([k, x, y, ph]) => dot(ctx, x + 3 * Math.sin(t * 0.8 + ph), y + 3 * Math.cos(t * 0.7 + ph * 1.3), C[k][1], 7));
    word(ctx, T('Teal'), 120, 355, C.t[1], 17, 120, 'center'); word(ctx, T('Amber'), 312, 168, C.a[1], 17, 120, 'center'); word(ctx, T('Violet'), 430, 372, C.v[1], 17, 120, 'center');
    txt(ctx, '● = 20', 260, 450, SOFT, 15, 'center'); };

  /* ================= H142 · Ranked ballots ================= */
  G('w-gov')('H142', 'csballot', '🗳️', 'Ranked Ballots', 'Counting Ranked Ballots: Eliminate the Last, Transfer, Repeat',
    'An election officer turns a pile of ballots into a result that anyone can check, step by step. On a <b>ranked ballot</b> each voter writes 1 next to their favourite, 2 next to their next choice, and so on. A candidate\'s <b>share</b> is their votes ÷ the ballots counted × 100 %, and a <b>majority</b> means more than half. The same ballots can be counted under different rules, and each rule answers a slightly different question. Under <b>plurality</b> (first past the post) only first choices are counted, once, and the candidate with the most wins, even with less than half. A <b>two-round runoff</b> holds a second vote between the top two. <b>Ranked choice</b> (instant runoff) does that in one sitting: if no one has a majority, the last-placed candidate is <b>eliminated</b> and each of their ballots moves to the next choice marked on it. A ballot with no next choice is <b>exhausted</b> and stops counting, and rounds repeat until one candidate has a majority of the ballots <b>still counting</b>. Plurality is simple, quick and easy to check; ranked choice and runoffs aim for a majority winner but take longer to count and explain. Under plurality, two similar candidates can split their supporters between them. All three rules are used in real elections, and choosing between them is a question of what voters and lawmakers value.',
    'share = votes ÷ ballots counted × 100 %      majority: more than half      new total = old total + ballots transferred in      still counting = all ballots − exhausted ballots',
    'Add each transfer to the candidate\'s old total. For a share in a later round, divide by the ballots still counting, not by all the ballots.',
    'Run a ranked vote with friends or classmates on something fun, like a snack for a class party: everyone ranks three options 1, 2, 3. Count it once by plurality (first choices only) and once by ranked choice. Do the two rules pick the same winner?',
    [ pic('Case file: the first count', '<b>Case file:</b> a town council seat. You are the <b>election officer</b>. Voters ranked three fictional candidates, Teal, Amber and Violet, on <b>1000</b> ballots. First choices: Teal <b>400</b>, Amber <b>320</b>, Violet <b>280</b>. What percentage of the first choices did Teal get?', 40, [0, 100, 1, 'Teal first-choice share (%)'],
        'share = 400 ÷ 1000 × 100 % = 40 %. Amber has 320 ÷ 1000 = 32 % and Violet 280 ÷ 1000 = 28 %; together 40 + 32 + 28 = 100 %.', r1),
      chp('Is there a majority?', 'After the first count: Teal <b>400</b>, Amber <b>320</b>, Violet <b>280</b>, out of <b>1000</b> ballots. Under the ranked-choice rules, does anyone have a majority, and what happens next?', ['Yes: Teal has the most votes', 'Yes: Teal and Amber share it', 'No: eliminate Violet, the lowest', 'No: eliminate Teal, the leader'], 3,
        'A majority of 1000 is more than 500, so at least 501. Teal\'s 400 is the most but not a majority. The last-placed candidate, Violet with 280, is eliminated and those ballots move to their next choices.', r2),
      pic('Transfer to Amber', 'Violet is eliminated. Each of Violet\'s <b>280</b> ballots now counts for its next choice: <b>180</b> rank Amber next, <b>70</b> rank Teal next and <b>30</b> rank no one else. Amber had <b>320</b>. Set Amber\'s total in round 2.', 500, [0, 800, 10, 'Amber round-2 total'],
        'Amber keeps the 320 first choices and gains the 180 transferred ballots: 320 + 180 = 500. Check: 180 + 70 + 30 = 280, all of Violet\'s ballots.', r3),
      pic('Transfer to Teal', 'Amber now has <b>500</b>. Teal had <b>400</b> first choices and receives the <b>70</b> transferred ballots that rank Teal next. Set Teal\'s total in round 2.', 470, [0, 800, 10, 'Teal round-2 total'],
        '400 + 70 = 470. The 30 ballots with no next choice are exhausted: they are kept in the records, but they no longer count for anyone.', r4),
      pic('The final round', 'Round 2: Amber <b>500</b>, Teal <b>470</b>. The <b>30</b> exhausted ballots no longer count, so <b>970</b> ballots are still counting. Set Amber\'s share of the ballots still counting, to one decimal place.', 51.5, [0, 100, 0.1, 'Amber round-2 share (%)'],
        '500 ÷ 970 × 100 % ≈ 51.5 %, more than half, so Amber has a majority and wins. Teal has 470 ÷ 970 × 100 % ≈ 48.5 %, and 51.5 + 48.5 = 100.', r5),
      chp('Count it by plurality', 'Now count the same ballots by <b>plurality</b> (first past the post): only each ballot\'s <b>first choice</b> is counted, once. First choices: Teal <b>400</b>, Amber <b>320</b>, Violet <b>280</b>. Who wins?', ['Teal: the most first choices', 'Amber: the ranked-choice winner', 'Violet: the fewest votes against', 'No one: nobody has over half'], 1,
        'Plurality gives the seat to the most first choices: Teal with 400, although that is only 40 %, less than half. Ranked choice picked Amber, so the same 1000 ballots give different winners under different rules.', r6),
      chp('The trade-off', 'Compare the two rules. What does a ranked-choice count make sure of that a plurality count does not?', ['A majority of all the ballots cast', 'A majority of ballots still counting', 'The most first choices of anyone', 'A result after one single count'], 2,
        'Ranked choice keeps eliminating until one candidate has more than half of the ballots still counting, as Amber did with 500 of 970; 500 of all 1000 ballots is exactly half, not more. Plurality only needs the most votes, which can be less than half, like Teal\'s 400 of 1000. Supporters of plurality value its simplicity and a single count that is quick to check; both rules are used in real elections.', r7),
      chp('The lesson: a split vote', 'Suppose Amber and Violet are seen as <b>similar</b>, and together they were the first choice of <b>600</b> voters, yet under plurality Teal leads with <b>400</b>. Why can two similar candidates "split" a vote under plurality?', ['Plurality adds their votes together', 'Similar candidates are removed first', 'Voters must rank both of them last', 'Their backers divide, so a rival leads'], 4,
        'With one mark per ballot, voters who like either of two similar candidates are divided between them (320 and 280), so another candidate can lead with 400 although 600 voters preferred one of the pair. Ranked choice lets a ballot move on to its next choice and a runoff holds a second vote; plurality keeps one simple count. Each rule has trade-offs.', r8) ]);
})();
