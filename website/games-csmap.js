/* ================= HIGH SCHOOL · Real world · Career Case File: Map Maker (syllabus topic H151) =================
   The student is a non-partisan redistricting commissioner for a made-up state of 100 voters (fictional Orange Party 60,
   fictional Purple Party 40) that must be split into 5 districts of 20. Original drawings only: a 10 × 10 voter grid in two
   colours (Orange voters are round, Purple voters are square, so the map also reads without colour) and district outlines
   taken from the two draft maps given in the rounds. No real parties, politicians or maps appear anywhere.
   The same 100 voters are used for both maps:
     Map A = five 2-row bands: every district Orange 12, Purple 8   → wasted: Orange 5 × 2 = 10, Purple 5 × 8 = 40, gap 30 %
     Map B = five 2-column bands: Orange 16–4 in three, Purple 14–6 in two
                                  → wasted: Orange 3 × 6 + 2 × 6 = 30, Purple 3 × 4 + 2 × 4 = 20, gap 10 %
   Eight rounds: Orange's vote share, Map A's seats, cracking, Purple's wasted votes, Map A's gap, Map B's gap,
   the fairer map, and what independent commissions aim for. Placed in Real World → Government & Elections. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Government & Elections · Map Maker';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const mod = (x, m) => ((x % m) + m) % m;
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DARK = '#3d3656', EDGE = '#cfc9e2';
  const ORA = '#e07b1a', PUR = '#7b4fc4';
  // a word (already translated), shrunk to fit maxW
  const word = (ctx, s, x, y, col = SOFT, size = 15, maxW = 140, align = 'left') => { ctx.save(); ctx.font = FONT(size); const w = ctx.measureText(s).width; ctx.restore();
    txt(ctx, s, x, y, col, w > maxW ? Math.max(9, Math.floor(size * maxW / w)) : size, align); };

  /* ---- the voters: 1 = Orange, 0 = Purple (60 and 40). Rows are the 2-row bands of Map A, columns pairs the bands of Map B ---- */
  const VOTERS = ['1110011001', '0111111000', '0111111000', '1110011100', '1110111001', '1111100000', '1111110000', '0111110001', '0111110001', '1110100011'].map(r => [...r].map(Number));
  // district number of a cell for each draft map (null: no districts drawn)
  const MAPS = { A:(r, c) => Math.floor(r / 2), B:(r, c) => Math.floor(c / 2) };
  const PH = VOTERS.map((row, r) => row.map((_, c) => mod(r * 2.39 + c * 1.71 + r * c * 0.37, TAU)));   // fixed phases for the gentle bob

  // one voter: Orange a round token, Purple a square token
  const voter = (ctx, x, y, s, isO) => { const col = isO ? ORA : PUR, R = s * 0.27;
    if (isO) { dot(ctx, x, y - s * 0.08, col, R); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y + s * 0.3, R * 1.25, R * 0.62, 0, Math.PI, TAU); ctx.fill(); }
    else { ctx.fillStyle = col; U.rr(ctx, x - R, y - s * 0.08 - R, 2 * R, 2 * R, R * 0.3); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y + s * 0.3, R * 1.25, R * 0.62, 0, Math.PI, TAU); ctx.fill(); } };

  /* ---- the 10 × 10 grid at (x0, y0) with cell size s; map: 'A', 'B' or null. Districts get neutral alternating tints
     (never coloured by who wins), and their borders are dashed lines that drift slowly along. ---- */
  const grid = (ctx, x0, y0, s, map) => { const t = now(), D = map ? MAPS[map] : null, W = 10 * s;
    ctx.fillStyle = 'rgba(60,50,90,.10)'; U.rr(ctx, x0 - 6, y0 - 2, W + 16, W + 16, 12); ctx.fill();
    ctx.fillStyle = '#fbfaff'; U.rr(ctx, x0 - 8, y0 - 8, W + 16, W + 16, 12); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) { const x = x0 + c * s, y = y0 + r * s;
      ctx.fillStyle = D ? (D(r, c) % 2 ? '#ebe7f5' : '#f7f5fc') : ((r + c) % 2 ? '#f1eff8' : '#f8f7fc'); ctx.fillRect(x, y, s, s); }
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) voter(ctx, x0 + c * s + s / 2, y0 + r * s + s / 2 + 1.4 * Math.sin(t * 1.3 + PH[r][c]), s, VOTERS[r][c] === 1);
    if (!D) { ctx.strokeStyle = DARK; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, W, W); return; }
    // inner borders between cells of different districts, as marching dashes
    ctx.save(); ctx.strokeStyle = DARK; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.setLineDash([9, 6]); ctx.lineDashOffset = -mod(t * 6, 15); ctx.beginPath();
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
      if (c < 9 && D(r, c) !== D(r, c + 1)) { ctx.moveTo(x0 + (c + 1) * s, y0 + r * s); ctx.lineTo(x0 + (c + 1) * s, y0 + (r + 1) * s); }
      if (r < 9 && D(r, c) !== D(r + 1, c)) { ctx.moveTo(x0 + c * s, y0 + (r + 1) * s); ctx.lineTo(x0 + (c + 1) * s, y0 + (r + 1) * s); } }
    ctx.stroke(); ctx.restore();
    ctx.strokeStyle = DARK; ctx.lineWidth = 4; ctx.strokeRect(x0, y0, W, W); };

  // legend: round Orange token, square Purple token
  const legend = (ctx, x, y) => { voter(ctx, x, y - 4, 26, true); word(ctx, T('Orange Party'), x + 16, y + 2, ORA, 15, 130);
    voter(ctx, x + 160, y - 4, 26, false); word(ctx, T('Purple Party'), x + 176, y + 2, PUR, 15, 130); };

  /* ---- a 0–max strip filled to the slider value (the student's own value; no marks at any particular number) ---- */
  const strip = (ctx, x, y, w, v, max, col, label, unit) => { ctx.fillStyle = '#fff'; U.rr(ctx, x, y, w, 34, 8); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke();
    const f = clamp(v / max, 0, 1); if (f > 0) { ctx.save(); U.rr(ctx, x, y, w, 34, 8); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(x, y, w * f, 34);
      // a soft sheen drifting across the filled part only
      const sx = x + mod(now() * 40, w * f + 60) - 30; const gr = ctx.createLinearGradient(sx - 30, 0, sx + 30, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gr; ctx.fillRect(x, y, w * f, 34); ctx.restore(); }
    [0, 0.25, 0.5, 0.75, 1].forEach(p => { line(ctx, x + w * p, y + 34, x + w * p, y + 42, DARK, 2); txt(ctx, Math.round(p * max) + unit, x + w * p, y + 60, SOFT, 13, 'center'); });
    if (label) word(ctx, label, x, y - 12, SOFT, 15, w); };

  /* ---- five seats in a row: the first n filled Orange (the student's count), the rest empty outlines ---- */
  const seats = (ctx, x, y, n) => { const t = now();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; U.rr(ctx, x - 20, y - 70, 470, 150, 16); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 5; i++) { const cx = x + 40 + i * 86, cy = y + 2 * Math.sin(t * 1.1 + i * 1.2), f = clamp(n - i, 0, 1);
      // chair back and seat
      ctx.lineWidth = 3; ctx.strokeStyle = '#8f88a8'; ctx.fillStyle = '#fff'; U.rr(ctx, cx - 24, cy - 46, 48, 44, 10); ctx.fill(); ctx.stroke(); U.rr(ctx, cx - 30, cy - 4, 60, 16, 6); ctx.fill(); ctx.stroke();
      line(ctx, cx - 22, cy + 12, cx - 22, cy + 34, '#8f88a8', 3); line(ctx, cx + 22, cy + 12, cx + 22, cy + 34, '#8f88a8', 3);
      if (f > 0) { ctx.save(); ctx.beginPath(); ctx.rect(cx - 32, cy - 48, 64 * f, 64); ctx.clip(); ctx.fillStyle = ORA; U.rr(ctx, cx - 24, cy - 46, 48, 44, 10); ctx.fill(); U.rr(ctx, cx - 30, cy - 4, 60, 16, 6); ctx.fill(); ctx.restore(); } }
    word(ctx, T('seats'), x + 215, y + 64, SOFT, 15, 300, 'center'); };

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

  /* ---- round pictures (grid on the left; the value badge sits at x 700–920, y 90–186) ---- */
  const GX = 70, GY = 134, GS = 31;          // big grid: 310 × 310
  const left = (ctx, map) => { grid(ctx, GX, GY, GS, map); legend(ctx, GX + 4, GY + 10 * GS + 38); };
  const tag = (ctx, s, x, y) => { ctx.save(); ctx.font = FONT(16); const w = Math.min(112, ctx.measureText(s).width + 26); ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 32, 10); ctx.fill(); ctx.strokeStyle = DARK; ctx.lineWidth = 2; ctx.stroke(); word(ctx, s, x + w / 2, y, DARK, 16, w - 16, 'center'); };
  // R1: the voter map with no districts yet; a 0–100 % strip filled to the slider value
  const r1 = (ctx, v) => { left(ctx, null); strip(ctx, 450, 300, 450, v, 100, ORA, T('Orange share of all votes'), ' %'); };
  // R2: Map A drawn on the voters; five seats, the first v filled
  const r2 = (ctx, v) => { left(ctx, 'A'); tag(ctx, T('Map A'), GX + 10 * GS + 16, GY + 22); seats(ctx, 470, 330, v); };
  // R3: Map A only (no marks on any district)
  const r3 = ctx => { left(ctx, 'A'); tag(ctx, T('Map A'), GX + 10 * GS + 16, GY + 22); };
  // R4: Map A; a 0–100 votes strip filled to the slider value
  const r4 = (ctx, v) => { left(ctx, 'A'); tag(ctx, T('Map A'), GX + 10 * GS + 16, GY + 22); strip(ctx, 450, 300, 450, v, 100, PUR, T('Purple wasted votes'), ''); };
  // R5 and R6: a map; a 0–100 % strip filled to the slider value in a neutral colour
  const r5 = (ctx, v) => { left(ctx, 'A'); tag(ctx, T('Map A'), GX + 10 * GS + 16, GY + 22); strip(ctx, 450, 300, 450, v, 100, '#5b8fd6', T('efficiency gap'), ' %'); };
  const r6 = (ctx, v) => { left(ctx, 'B'); tag(ctx, T('Map B'), GX + 10 * GS + 16, GY + 22); strip(ctx, 450, 300, 450, v, 100, '#5b8fd6', T('efficiency gap'), ' %'); };
  // R7: both drafts side by side, the same voters
  const r7 = ctx => { grid(ctx, 34, 186, 21, 'A'); grid(ctx, 280, 186, 21, 'B'); tag(ctx, T('Map A'), 36, 160); tag(ctx, T('Map B'), 282, 160); legend(ctx, 60, 438); };
  // R8: the voter map with no districts; a pencil travels slowly round the state border, a draft line in its trail
  const r8 = ctx => { left(ctx, null); const t = now(), W = 10 * GS, per = 4 * W, d = mod(t * 55, per);
    const pt = q => q < W ? [GX + q, GY] : q < 2 * W ? [GX + W, GY + q - W] : q < 3 * W ? [GX + 3 * W - q, GY + W] : [GX, GY + 4 * W - q];
    ctx.save(); ctx.strokeStyle = 'rgba(58,111,216,.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
    for (let q = Math.max(0, d - 160), i = 0; q <= d; q += 8, i++) { const [x, y] = pt(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    const [px, py] = pt(d); ctx.save(); ctx.translate(px, py); ctx.rotate(-0.7);
    ctx.fillStyle = '#f2c14e'; ctx.fillRect(4, -5, 46, 10); ctx.fillStyle = '#e9a0a0'; ctx.fillRect(50, -5, 9, 10); ctx.fillStyle = '#f3dcb4'; ctx.beginPath(); ctx.moveTo(4, -5); ctx.lineTo(-8, 0); ctx.lineTo(4, 5); ctx.closePath(); ctx.fill();
    dot(ctx, -6, 0, DARK, 2.5); ctx.restore(); };

  /* ================= H151 · Map Maker ================= */
  G('w-gov')('H151', 'csmap', '🗺️', 'Map Maker', 'Drawing Fair Districts: Seats, Votes and Wasted Votes',
    'In many countries, voters are grouped into <b>districts</b> and each district elects one representative, so the lines on the map matter as much as the votes. After each census, these lines are redrawn so that every district holds about the same number of people. A party\'s <b>vote share</b> is its votes ÷ all votes × 100 %, and its <b>seat share</b> is the seats it wins ÷ all seats × 100 %; with the same voters, two different maps can turn the same vote share into very different seat shares. Drawing district lines on purpose to help one side is called <b>gerrymandering</b>. Two classic methods are <b>cracking</b>, which spreads a group\'s voters thinly across many districts so they fall short everywhere, and <b>packing</b>, which squeezes them into a few districts that they win by huge margins. One way to measure this counts <b>wasted votes</b>: every vote for a losing side is wasted, and so is every vote for the winner beyond half of the district. The <b>efficiency gap</b> is the difference between the two parties\' wasted votes ÷ all votes × 100 %; a large gap means one party\'s votes were turned into seats far less efficiently. In 2016 a federal court in the United States used an efficiency gap of about 11.7–13 % as part of its reasons for striking down Wisconsin\'s 2011 state assembly map, and in June 2018 the Supreme Court sent the case, Gill v. Whitford, back to the lower court without ruling on whether the measure should be used. Map makers also weigh other goals that can pull against each other: <b>compact</b> districts with simple shapes, keeping <b>communities</b> such as towns and neighbourhoods together, and seats that roughly follow the votes (<b>proportionality</b>). A compact map can still crack a group, and keeping a community whole can make a shape less compact, so no single number decides what is fair. Some states hand the job to independent or bipartisan commissions that publish their rules and draft maps for the public to check.',
    'vote share = party votes ÷ all votes × 100 %      seat share = seats won ÷ all seats × 100 %      wasted votes = all votes for the loser + the winner\'s votes above half the district      efficiency gap = (wasted votes of one party − wasted votes of the other) ÷ all votes × 100 %',
    'In each district the losing side wastes all of its votes and the winner wastes only the votes above half (10 of 20). Add each party\'s wasted votes over all districts, then subtract and divide by all the votes.',
    'Draw a 5 × 5 grid and colour 15 squares one colour and 10 another. Split it into 5 districts of 5 touching squares in two ways: one where the larger colour wins every district, and one where the seats roughly follow the votes. Work out the efficiency gap of each map.',
    [ pic('Case file: the voter map', '<b>Case file:</b> a state of <b>100</b> voters must be split into <b>5</b> districts of <b>20</b>. You are a <b>non-partisan redistricting commissioner</b>. On the map, <b>60</b> voters support the fictional Orange Party and <b>40</b> the fictional Purple Party. What is Orange\'s share of the statewide vote?', 60, [0, 100, 1, 'Orange statewide share (%)'],
        'share = 60 ÷ 100 × 100 % = 60 %. Purple has 40 ÷ 100 × 100 % = 40 %, and 60 + 40 = 100 %.', r1),
      pic('Draft Map A', 'Draft <b>Map A</b> cuts the state into <b>5</b> districts of <b>20</b>. In every district Orange has <b>12</b> voters and Purple <b>8</b>, and each district elects the party with more votes. How many of the 5 districts does Orange win?', 5, [0, 5, 1, 'Map A districts won by Orange'],
        '12 is more than 8 in all 5 districts, so Orange wins 5 of 5 seats: 100 % of the seats from 60 % of the votes. Check: 5 × 12 = 60 Orange voters and 5 × 8 = 40 Purple voters.', r2),
      chp('Spread thin', 'In <b>Map A</b>, Purple\'s <b>40</b> voters are split so that every district holds <b>8</b> of them, never enough to win. What do map makers call spreading one group\'s voters thinly across many districts?', ['Packing', 'Cracking', 'Balancing', 'Rounding'], 2,
        'Cracking splits a group so that it falls short everywhere: 8 of 20 loses in all 5 districts. The opposite method, packing, squeezes a group into a few districts that it wins by huge margins. Either way, that group\'s votes elect fewer representatives than its numbers suggest.', r3),
      pic('Wasted votes', 'A vote is <b>wasted</b> if it goes to the losing side, or to the winner beyond <b>10</b>, half of a 20-voter district. In <b>Map A</b>, Orange wins every district <b>12</b> to <b>8</b>. How many Purple votes are wasted in Map A altogether?', 40, [0, 100, 1, 'Purple wasted votes in Map A'],
        'Purple loses all 5 districts, so every Purple vote is wasted: 5 × 8 = 40. Orange wastes only its votes above half: 12 − 10 = 2 per district, so 5 × 2 = 10.', r4),
      pic('The efficiency gap', 'The <b>efficiency gap</b> = (difference in wasted votes) ÷ (all votes) × 100 %. In <b>Map A</b>, Orange wastes <b>10</b> votes and Purple wastes <b>40</b>, out of <b>100</b> votes. What is Map A\'s efficiency gap?', 30, [0, 100, 1, 'Map A efficiency gap (%)'],
        'gap = (40 − 10) ÷ 100 × 100 % = 30 %, in Orange\'s favour: Purple\'s votes were wasted far more often, so Orange turned its votes into seats much more efficiently.', r5),
      pic('Draft Map B', 'Draft <b>Map B</b> uses the same <b>100</b> voters. Orange wins <b>3</b> districts by <b>16</b> to <b>4</b>, and Purple wins <b>2</b> districts by <b>14</b> to <b>6</b>. Count each party\'s wasted votes and find Map B\'s efficiency gap.', 10, [0, 100, 1, 'Map B efficiency gap (%)'],
        'Orange wastes 3 × (16 − 10) = 18 where it wins and 2 × 6 = 12 where it loses: 30. Purple wastes 3 × 4 = 12 plus 2 × (14 − 10) = 8: 20. gap = (30 − 20) ÷ 100 × 100 % = 10 %, now slightly in Purple\'s favour.', r6),
      chp('The commission decides', 'Compare the drafts. <b>Map A</b>: Orange wins all <b>5</b> seats and the gap is <b>30 %</b>. <b>Map B</b>: Orange wins <b>3</b> seats, Purple <b>2</b>, and the gap is <b>10 %</b>. The state votes <b>60 %</b> to <b>40 %</b>. Which draft is the fairer choice?', ['Map A: Orange won more votes', 'Map A: every district is close', 'Neither: the shapes are the same', 'Map B: seats follow the votes'], 4,
        'Map B turns 60 % and 40 % of the votes into 3 of 5 and 2 of 5 seats (60 % and 40 %), with the smaller gap, 10 % against 30 %. Map A gives Orange every seat although 40 % voted Purple. Both drafts use equally compact bands, so shape alone cannot tell them apart; commissions also weigh keeping communities whole, and some people value close, competitive districts like Map A\'s, so these goals can pull against each other.', r7),
      chp('The lesson', 'Some states now give map drawing to <b>independent</b> or <b>bipartisan</b> commissions instead of to the lawmakers who will run in the districts. What do such commissions aim for?', ['More seats for the party in power', 'Equal seats for each party, always', 'Fair rules agreed before drawing', 'As many safe districts as possible'], 3,
        'Commissions agree their rules before drawing: districts of equal population, compact shapes, communities kept together, and no favouring of any party. They publish draft maps and measures such as the efficiency gap so the public can check them. The rules can conflict, so the trade-offs are weighed in the open.', r8) ]);
})();
