/* ================= HIGH SCHOOL · Real world · Sports: soccer, shootout probability (syllabus topic H179) =================
   Probability in a penalty shootout between two fictional teams (orange and blue shirts): probability trees whose
   branches light up kick by kick, the five places a single miss can fall, a row of takers kicking in turn, squads
   choosing five takers and shuffling their order, a sudden-death tree, a shot map, and a histogram of the round in which
   simulated sudden deaths end, with balls dropping into its bins.
   Eight rounds: P(all 5 score) = 0.8⁵, P(exactly 4) = 5 × 0.8⁴ × 0.2, expected goals n × p, ¹¹C₅, 5!, P(sudden death
   decided in a round) = 2 × 0.8 × 0.2, why a kicker should mix sides at random, and P(still level after 3) = 0.68³.
   Motion rules: lights run along every branch in turn for the same time, the combinations and orders cycle at a fixed
   pace, kick outcomes follow fixed sequences in the given proportions, and the student's value is drawn only on the
   gauge at the right. No probability for the asked event is written on the picture, and the histogram has no
   vertical scale. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · Soccer';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => Math.max(0, ANIM_NOW());   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, DARK = '#2f3445', fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const FONT = sz => '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif';
  const TEAM = ['#e8773f', '#3d7fd6'], EDGE = '#9aa1b2', LIT = '#f2a516';
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const lab = (ctx, s, x, y, size = 16, col = '#24405e') => U.text(ctx, s, x, y, { size, color:col, align:'center', bg:'rgba(255,255,255,.92)' });
  const panel = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(85,164,82,.14)'; U.rr(ctx, x, y, w, h, 16); ctx.fill(); };
  const ball = (ctx, x, y, r, spin = 0) => { circ(ctx, x, y, r, '#ffffff', DARK, Math.max(1, r * 0.1)); if (r > 3) for (let k = 0; k < 3; k++) { const a = spin + k * TAU / 3; circ(ctx, x + r * 0.5 * Math.cos(a), y + r * 0.5 * Math.sin(a), r * 0.26, DARK); } };
  const glove = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#f2b233'; ctx.strokeStyle = '#a8761a'; ctx.lineWidth = 2;
    U.rr(ctx, -16, -18, 32, 30, 10); ctx.fill(); ctx.stroke(); for (let k = 0; k < 4; k++) { U.rr(ctx, -15 + k * 8, -34, 7, 20, 3.5); ctx.fill(); ctx.stroke(); } U.rr(ctx, 12, -12, 14, 8, 4); ctx.fill(); ctx.stroke(); ctx.restore(); };
  // a player seen from the front: shirt colour col, height h px, standing at foot point (x, y); sw swings the arms
  const player = (ctx, x, y, h, col, sw = 0) => { const u = h / 10; ctx.lineCap = 'round';
    ctx.strokeStyle = '#2b2f3d'; ctx.lineWidth = u * 1.2; ctx.beginPath(); ctx.moveTo(x - u * 0.8, y); ctx.lineTo(x - u * 0.6, y - 4 * u); ctx.moveTo(x + u * 0.8, y); ctx.lineTo(x + u * 0.6, y - 4 * u); ctx.stroke();
    ctx.fillStyle = col; U.rr(ctx, x - 1.9 * u, y - 7.6 * u, 3.8 * u, 4 * u, u); ctx.fill();
    ctx.strokeStyle = '#c98b5e'; ctx.lineWidth = u * 0.9; ctx.beginPath(); ctx.moveTo(x - 1.8 * u, y - 7 * u); ctx.lineTo(x - 2.6 * u, y - (4.4 - sw) * u); ctx.moveTo(x + 1.8 * u, y - 7 * u); ctx.lineTo(x + 2.6 * u, y - (4.4 + sw) * u); ctx.stroke();
    ctx.lineCap = 'butt'; circ(ctx, x, y - 8.8 * u, 1.2 * u, '#3b2a20'); };
  // a small goal seen from the front, net ripple r 0…1
  const goalFront = (ctx, x, y, w, h, rip = 0) => { ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(80,90,110,.4)'; ctx.lineWidth = 1; for (let k = 1; k < 12; k++) { const xx = x + k * w / 12; ctx.beginPath(); ctx.moveTo(xx, y); ctx.quadraticCurveTo(xx + rip * 6 * Math.sin(k), y + h / 2, xx, y + h); ctx.stroke(); }
    for (let k = 1; k < 5; k++) line(ctx, x, y + k * h / 5, x + w, y + k * h / 5, 'rgba(80,90,110,.3)', 1);
    ctx.strokeStyle = '#f4f6fb'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h); ctx.stroke(); line(ctx, x - 20, y + h, x + w + 20, y + h, '#ffffff', 2); };

  /* ---- gauges: a vertical scale on the right; the bar and the pointer show the slider value only ---- */
  const gauge = (ctx, v, max, tick, unit) => { const x = 850, y0 = 480, y1 = 216, Y = q => y0 - (y0 - y1) * cl(q, 0, max) / max;
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 16, y1 - 8, 32, y0 - y1 + 16, 10); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    for (let q = 0; q <= max + 1e-9; q += tick) { line(ctx, x + 16, Y(q), x + 26, Y(q), '#5d6475', 2); txt(ctx, fmt(q) + unit, x + 30, Y(q) + 5, SOFT, 13); }
    ctx.fillStyle = 'rgba(123,92,255,.3)'; ctx.fillRect(x - 10, Y(v), 20, y0 - Y(v));
    ctx.fillStyle = VIO; ctx.beginPath(); ctx.moveTo(x - 18, Y(v)); ctx.lineTo(x - 32, Y(v) - 8); ctx.lineTo(x - 32, Y(v) + 8); ctx.closePath(); ctx.fill(); };
  const pct = (ctx, v) => gauge(ctx, v, 100, 25, '%');

  /* ---- choice rounds: four boxes on the right; long answers shrink to 17 px on one line, then wrap onto two ---- */
  const BOXX = 525, BOXW = 410, TXTX = BOXX + 50, TXTW = BOXW - 64;
  const fitText = (ctx, s) => { ctx.save(); const W = sz => { ctx.font = FONT(sz); return ctx.measureText(s).width; };
    for (let sz = 20; sz >= 17; sz--) if (W(sz) <= TXTW) { ctx.restore(); return { size:sz, rows:[s] }; }
    const words = s.split(' '); let best = null;
    for (let sz = 17; sz >= 12 && !best; sz--) { W(sz); let rows, a;
      let bi = -1, bw = Infinity; for (let i = 1; i < words.length; i++) { const l = ctx.measureText(words.slice(0, i).join(' ')).width, r = ctx.measureText(words.slice(i).join(' ')).width, m = Math.max(l, r); if (m < bw) { bw = m; bi = i; } }
      if (bi > 0) { rows = [words.slice(0, bi).join(' '), words.slice(bi).join(' ')]; a = bw; } else { rows = [s]; a = ctx.measureText(s).width; }
      if (a <= TXTW || sz === 12) best = { size:sz, rows }; }
    ctx.restore(); return best; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, BOXX, y, BOXW, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const col = on ? '#fff' : INK, f = fitText(ctx, T(o)); txt(ctx, 'ABCD'[i], BOXX + 20, y + 45, col, 20);
      if (f.rows.length === 1) txt(ctx, f.rows[0], TXTX, y + 44, col, f.size); else f.rows.forEach((s, j) => txt(ctx, s, TXTX, y + 32 + j * (f.size + 5), col, f.size)); }); };
    return r; };

  // a tree edge lit from a to b by fraction f
  const edge = (ctx, a, b, f) => { line(ctx, a[0], a[1], b[0], b[1], EDGE, 4); if (f > 0) line(ctx, a[0], a[1], a[0] + (b[0] - a[0]) * cl(f, 0, 1), a[1] + (b[1] - a[1]) * cl(f, 0, 1), LIT, 6); };
  const node = (ctx, x, y, kind, spin = 0) => { circ(ctx, x, y, 22, '#fff', '#5d6475', 2.5); if (kind === 'g') ball(ctx, x, y, 11, spin); else if (kind === 'm') glove(ctx, x, y + 6, 0.42); else circ(ctx, x, y, 6, '#5d6475'); };

  /* ---- R1: the chain of five scoring kicks; the light runs along it kick by kick ---- */
  const S1 = [0, 1, 2, 3, 4, 5].map(i => [70 + i * 100, 300 - i * 26]), M1 = [1, 2, 3, 4, 5].map(i => [S1[i][0] - 10, S1[i][1] + 132]);
  const r1 = (ctx, v) => { const t = now(), q = fr(t / 6.2) * 6.2, seg = q / 0.9; panel(ctx, 26, 130, 650, 370);
    for (let i = 0; i < 5; i++) { edge(ctx, S1[i], M1[i], 0); edge(ctx, S1[i], S1[i + 1], t > 0 ? seg - i : 0); }
    for (let i = 0; i < 5; i++) { lab(ctx, '0.8', (S1[i][0] + S1[i + 1][0]) / 2, (S1[i][1] + S1[i + 1][1]) / 2 - 10); lab(ctx, '0.2', (S1[i][0] + M1[i][0]) / 2 - 18, (S1[i][1] + M1[i][1]) / 2 + 6); }
    node(ctx, S1[0][0], S1[0][1], 's'); for (let i = 1; i <= 5; i++) node(ctx, S1[i][0], S1[i][1], 'g', t * (seg > i - 0.05 && seg < i + 0.6 ? 4 : 0.8));
    M1.forEach(([x, y]) => node(ctx, x, y, 'm')); for (let i = 1; i <= 5; i++) txt(ctx, String(i), S1[i][0], S1[i][1] - 30, SOFT, 14, 'center'); pct(ctx, v); };

  /* ---- R2: the five ways to score exactly 4; the rows light up in turn and their kicks pop one by one ---- */
  const r2 = (ctx, v) => { const t = now(), row = Math.floor(t / 1.6) % 5, q = fr(t / 1.6); panel(ctx, 26, 130, 650, 370);
    for (let c = 0; c < 5; c++) txt(ctx, String(c + 1), 120 + c * 96, 160, SOFT, 15, 'center');
    for (let r = 0; r < 5; r++) { const y = 196 + r * 62, on = t > 0 && r === row; if (on) { ctx.fillStyle = 'rgba(242,165,22,.18)'; U.rr(ctx, 70, y - 28, 500, 56, 14); ctx.fill(); }
      for (let c = 0; c < 5; c++) { const x = 120 + c * 96, pop = on ? 1 + 0.18 * Math.max(0, Math.sin(cl(q * 6 - c, 0, 1) * Math.PI)) : 1;
        if (c === r) glove(ctx, x - 12, y + 5, 0.4 * pop); else ball(ctx, x - 12, y, 11 * pop, 0);
        txt(ctx, c === r ? '0.2' : '0.8', x + 14, y + 6, '#24405e', 13, 'left'); } }
    pct(ctx, v); };

  /* ---- R3: five takers kick in turn at one goal; outcomes follow a fixed run of 10 kicks with 8 goals ---- */
  const OUT3 = [1, 0, 0, 1, 1, 1, 1, 1, 1, 1];
  const r3 = (ctx, v) => { const t = now(), k = Math.floor(t / 1.3) % 10, q = fr(t / 1.3), who = k % 5, gx = 200, gy = 160, gw = 260, gh = 90;
    panel(ctx, 26, 130, 650, 370); const scored = OUT3[k], fly = t > 0 ? ease(q / 0.6) : 0;
    goalFront(ctx, gx, gy, gw, gh, scored && q > 0.6 ? Math.sin((q - 0.6) / 0.4 * Math.PI) : 0);
    const xs = [100, 215, 330, 445, 560], y0 = 470;
    xs.forEach((x, i) => { player(ctx, x, y0, 70, TEAM[0], i === who && t > 0 ? 1.5 * Math.sin(q * TAU) : 0); txt(ctx, 'p = 0.8', x, y0 - 92, '#24405e', 14, 'center'); });
    const bx0 = xs[who] + 16, by0 = y0 - 6, tx = gx + gw * (0.25 + 0.5 * ((k * 7) % 5) / 4), ty = gy + gh * 0.55;
    if (t > 0 && q < 0.98) { const bx = bx0 + (tx - bx0) * fly, by = by0 + (ty - by0) * fly - 60 * Math.sin(fly * Math.PI); ball(ctx, bx, by, 9 - 3 * fly, t * 6); }
    else ball(ctx, bx0, by0, 9, 0);
    if (t > 0 && !scored && q > 0.5) glove(ctx, tx, ty + 6, 0.5);
    gauge(ctx, v, 5, 1, ''); };

  /* ---- R4: eleven players; groups of five step forward in turn ---- */
  const COMB = [[0, 2, 4, 6, 8], [1, 3, 5, 7, 9], [0, 1, 2, 3, 10], [2, 5, 6, 9, 10], [3, 4, 7, 8, 10], [0, 4, 5, 8, 9], [1, 2, 6, 7, 10], [0, 3, 5, 6, 9]];
  const r4 = (ctx, v) => { const t = now(), st = Math.floor(t / 1.9), q = ease(fr(t / 1.9) / 0.4), a = COMB[st % COMB.length], b = COMB[(st + COMB.length - 1) % COMB.length];
    panel(ctx, 26, 130, 650, 370); ctx.fillStyle = 'rgba(255,255,255,.7)'; U.rr(ctx, 50, 170, 600, 96, 14); ctx.fill();
    for (let i = 0; i < 11; i++) { const inA = a.includes(i), inB = b.includes(i), f = t > 0 ? (inB ? 1 : 0) + ((inA ? 1 : 0) - (inB ? 1 : 0)) * q : (inA ? 1 : 0), x = 80 + i * 54, y = 450 - 200 * f;
      player(ctx, x, y, 74, TEAM[1], 0); }
    gauge(ctx, v, 1000, 250, ''); };

  /* ---- R5: five takers swap places, one pair at a time; slots 1…5 mark the kicking order ---- */
  const SWAPS = [0, 2, 1, 3, 0, 2, 3, 1];
  const ORD = (() => { const o = [[0, 1, 2, 3, 4]]; for (let s = 0; s < 40; s++) { const p = o[o.length - 1].slice(), j = SWAPS[s % SWAPS.length]; [p[j], p[j + 1]] = [p[j + 1], p[j]]; o.push(p); } return o; })();
  const SHIRT = ['#e8773f', '#3d7fd6', '#4caf6a', '#9b6ad6', '#e0b02c'];
  const r5 = (ctx, v) => { const t = now(), st = Math.floor(t / 1.5) % 40, q = t > 0 ? ease(fr(t / 1.5) / 0.6) : 1, p0 = ORD[st], p1 = ORD[st + 1];
    panel(ctx, 26, 130, 650, 370);
    for (let s = 0; s < 5; s++) { const x = 130 + s * 110; ctx.fillStyle = '#fff'; U.rr(ctx, x - 34, 420, 68, 50, 10); ctx.fill(); ctx.strokeStyle = '#c3c8d6'; ctx.lineWidth = 2; ctx.stroke(); txt(ctx, String(s + 1), x, 454, SOFT, 20, 'center'); }
    for (let pl = 0; pl < 5; pl++) { const s0 = p0.indexOf(pl), s1 = p1.indexOf(pl), x = 130 + (s0 + (s1 - s0) * q) * 110, hop = s0 !== s1 ? (s1 > s0 ? -1 : 1) * 40 * Math.sin(q * Math.PI) : 0;
      player(ctx, x, 400 + hop * 0.6, 110, SHIRT[pl], 0); }
    gauge(ctx, v, 200, 50, ''); };

  /* ---- R6: one round of sudden death: A kicks, then B; the light runs to each of the four outcomes in turn ---- */
  const N6 = { r:[80, 320], a1:[250, 220], a0:[250, 420], l:[[470, 170], [470, 270], [470, 370], [470, 470]] };
  const leafIcon = (ctx, [x, y], aG, bG) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 40, y - 22, 80, 44, 12); ctx.fill(); ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, x - 18, y, 15, TEAM[0]); circ(ctx, x + 18, y, 15, TEAM[1]); if (aG) ball(ctx, x - 18, y, 9, 0); else glove(ctx, x - 18, y + 5, 0.3); if (bG) ball(ctx, x + 18, y, 9, 0); else glove(ctx, x + 18, y + 5, 0.3); };
  const r6 = (ctx, v) => { const t = now(), k = Math.floor(t / 2.2) % 4, q = fr(t / 2.2), sp = t > 0 ? Math.min(1, q / 0.6) * 2 : 0, mid = k < 2 ? N6.a1 : N6.a0;
    panel(ctx, 26, 130, 650, 370);
    edge(ctx, N6.r, N6.a1, k < 2 ? sp : 0); edge(ctx, N6.r, N6.a0, k >= 2 ? sp : 0);
    N6.l.forEach((L, i) => edge(ctx, i < 2 ? N6.a1 : N6.a0, L, i === k ? sp - 1 : 0));
    lab(ctx, '0.8', 165, 258); lab(ctx, '0.2', 165, 384); [[360, 188, '0.8'], [360, 254, '0.2'], [360, 388, '0.8'], [360, 454, '0.2']].forEach(([x, y, s]) => lab(ctx, s, x, y));
    circ(ctx, N6.r[0], N6.r[1], 24, '#fff', '#5d6475', 2.5); circ(ctx, N6.r[0], N6.r[1], 14, TEAM[0]); ball(ctx, N6.r[0], N6.r[1], 8, t * 2);
    [[N6.a1, 1], [N6.a0, 0]].forEach(([[x, y], g]) => { circ(ctx, x, y, 24, '#fff', '#5d6475', 2.5); circ(ctx, x, y, 14, TEAM[1]); if (g) ball(ctx, x - 1, y, 8, 0); else glove(ctx, x, y + 4, 0.3); });
    // (A scores?, B scores?) for each leaf
    [[1, 1], [1, 0], [0, 1], [0, 0]].forEach(([a, b], i) => leafIcon(ctx, N6.l[i], a, b));
    if (sp >= 2) { const [x, y] = N6.l[k]; ctx.strokeStyle = LIT; ctx.lineWidth = 3; U.rr(ctx, x - 45, y - 27, 90, 54, 14); ctx.stroke(); }
    pct(ctx, v); };

  /* ---- R7: a shot map: one kicker's shots appear one by one, spread over the goal; the keeper shifts his weight ---- */
  const SHOTS = [[0.12, 0.7], [0.85, 0.3], [0.2, 0.25], [0.9, 0.75], [0.5, 0.8], [0.15, 0.5], [0.78, 0.55], [0.3, 0.8], [0.88, 0.15], [0.1, 0.2], [0.65, 0.75], [0.22, 0.6]];
  const r7 = ctx => { const t = now(), gx = 60, gy = 170, gw = 420, gh = 150, n = t > 0 ? Math.floor(fr(t / 9.6) * 12) + 1 : 12;
    panel(ctx, 26, 130, 476, 370); goalFront(ctx, gx, gy, gw, gh, 0);
    const kx = gx + gw / 2 + 26 * Math.sin(t * TAU / 2.4); player(ctx, kx, gy + gh, 120, '#f2b233', 1.2 * Math.sin(t * TAU / 2.4));
    for (let i = 0; i < n; i++) { const [u, w] = SHOTS[i], x = gx + 14 + u * (gw - 28), y = gy + 12 + (1 - w) * (gh - 24), al = i === n - 1 && t > 0 ? cl(fr(t / 0.8) * 2, 0.3, 1) : 1;
      ctx.globalAlpha = al; ball(ctx, x, y, 9, 0); ctx.globalAlpha = 1; }
    player(ctx, 270, 482, 70, TEAM[1], 0); ball(ctx, 288, 478, 8, 0); };

  /* ---- R8: the histogram of the sudden-death round in which simulated shootouts end; balls drop into the bins ---- */
  const PK = [1, 2, 3, 4, 5, 6, 7].map(k => 0.32 * Math.pow(0.68, k - 1)).concat([Math.pow(0.68, 7)]);
  const DROPS = (() => { const c = []; let acc = 0; PK.forEach(p => { acc += p; c.push(acc); }); const out = []; let s = 0.137; for (let i = 0; i < 40; i++) { s = fr(s + 0.618034); out.push(c.findIndex(x => x >= s)); } return out; })();
  const r8 = (ctx, v) => { const t = now(), x0 = 80, bw = 62, y0 = 460, HH = 250; panel(ctx, 26, 130, 650, 370);
    line(ctx, x0 - 14, y0, x0 + 8 * bw + 6, y0, '#5d6475', 2);
    PK.forEach((p, i) => { const h = HH * p / PK[0], x = x0 + i * bw; ctx.fillStyle = i < 3 ? 'rgba(61,127,214,.55)' : 'rgba(61,127,214,.55)'; ctx.fillRect(x, y0 - h, bw - 12, h); ctx.strokeStyle = '#3d7fd6'; ctx.lineWidth = 2; ctx.strokeRect(x, y0 - h, bw - 12, h);
      txt(ctx, i < 7 ? String(i + 1) : '8+', x + (bw - 12) / 2, y0 + 22, SOFT, 15, 'center'); });
    if (t > 0) { const k = Math.floor(t / 0.45) % 40, q = fr(t / 0.45), bin = DROPS[k], x = x0 + bin * bw + (bw - 12) / 2, top = y0 - HH * PK[bin] / PK[0];
      ball(ctx, x, 160 + (top - 172) * q * q, 9, t * 5); }
    else ball(ctx, x0 + (bw - 12) / 2, 160, 9, 0);
    pct(ctx, v); };

  /* ================= H179 · Shootout probability ================= */
  G('w-sport')('H179', 'spscshoot', '🎯', 'Shootout Probability', 'Binomial Chances, Counting and Sudden Death: P = ⁿCₖ pᵏ(1 − p)ⁿ⁻ᵏ',
    'In a penalty shootout each kick is a chance event. If every kick scores with probability <b>p</b>, independently of the others, the chance of a whole run of results is found by <b>multiplying</b> the chances of each kick. When the same number of goals can happen in several orders, count the orders with <b>ⁿCₖ</b> and add them up: the <b>binomial</b> rule P = ⁿCₖ pᵏ(1 − p)ⁿ⁻ᵏ. The <b>expected</b> (average) number of goals from n kicks is n × p. Choosing r people from n when order does not matter gives <b>ⁿCᵣ = n! ÷ (r! (n − r)!)</b>, and putting r people in order gives <b>r!</b>. In sudden death a round is decided only when one team scores and the other misses; the chance of staying level round after round is found by multiplying again. Game theory adds a last idea: a kicker who mixes sides at random gives the keeper nothing to read.',
    'P(all n) = pⁿ      P(k of n) = ⁿCₖ pᵏ(1 − p)ⁿ⁻ᵏ      E = n × p      ⁿCᵣ = n! ÷ (r!(n − r)!)      n! = n × (n − 1) × … × 1',
    'Multiply the chances of kicks that must all happen. Add the chances of different ways the same result can happen. Percent = chance × 100.',
    'Take a ten-sided spinner or ten cards, eight marked "goal" and two "miss". Play 20 shootouts of 5 kicks and tally how many have all 5 goals and how many have exactly 4; compare your fractions with 0.8⁵ and 5 × 0.8⁴ × 0.2.',
    [ pic('All five score', 'Each of a team\'s kickers scores with chance <b>p = 0.8</b>, independently. In a shootout of <b>5</b> kicks, what is the chance that <b>all 5</b> score? Give it as a percentage to the nearest 0.1.', 32.8, [0, 100, 0.1, 'all 5 score (%)'],
        'The kicks are independent, so multiply: 0.8 × 0.8 × 0.8 × 0.8 × 0.8 = 0.8⁵ = 0.32768 ≈ 32.8%. Even good kickers miss sometimes.', r1),
      pic('Exactly four', 'Same team, <b>p = 0.8</b> per kick. What is the chance of <b>exactly 4</b> goals from the <b>5</b> kicks? The one miss can be any of the 5 kicks. Give a percentage to the nearest 0.1.', 41, [0, 100, 0.1, 'exactly 4 goals (%)'],
        'Each order with one miss has chance 0.8⁴ × 0.2 = 0.4096 × 0.2 = 0.08192, and there are ⁵C₄ = 5 orders. 5 × 0.08192 = 0.4096 ≈ 41.0%, more likely than all 5.', r2),
      pic('Expected goals', 'With <b>p = 0.8</b> per kick, how many goals does the team score from <b>5</b> kicks <b>on average</b>?', 4, [0, 5, 0.1, 'expected goals'],
        'Expected goals = n × p = 5 × 0.8 = 4. One shootout always gives a whole number, but over many shootouts the average is 4.', r3),
      pic('Picking the takers', 'The coach must pick <b>5</b> penalty takers from the <b>11</b> players on the pitch. The order does not matter yet. How many different groups of 5 are possible, <b>¹¹C₅</b>?', 462, [0, 1000, 1, 'groups of 5 takers'],
        '¹¹C₅ = (11 × 10 × 9 × 8 × 7) ÷ (5 × 4 × 3 × 2 × 1) = 55 440 ÷ 120 = 462 different groups.', r4),
      pic('Kicking order', 'The <b>5</b> takers are chosen. In how many different orders can they take their kicks?', 120, [0, 200, 1, 'kicking orders'],
        '5 choices for the first kicker, then 4, 3, 2 and 1: 5! = 5 × 4 × 3 × 2 × 1 = 120 orders.', r5),
      pic('Sudden death', 'After 5 kicks each the score is level, so it goes to <b>sudden death</b>: one kick each per round. Both teams score with <b>p = 0.8</b>. What is the chance this round is <b>decided</b> (one team scores and the other misses)?', 32, [0, 100, 1, 'decided this round (%)'],
        'Decided if A scores and B misses, or A misses and B scores: 0.8 × 0.2 + 0.2 × 0.8 = 0.16 + 0.16 = 0.32 = 32%. Both score (0.64) or both miss (0.04) leaves it level.', r6),
      chp('Mixing it up', 'A keeper studies videos of every kicker before the shootout. Why should a kicker pick a side <b>at random</b> each time rather than always use a favourite side?', ['Random kicks are always more powerful', 'The rules make kickers change sides', 'A predictable kicker is easy to read', 'Changing sides makes every kick score'], 3,
        'A keeper who knows a kicker always goes left can dive left early. A kicker who mixes sides at random gives nothing away, so the keeper\'s guess is right only about half the time: a mixed strategy.', r7),
      pic('Still level', 'In sudden death each round stays level with chance <b>0.68</b> (both score or both miss). What is the chance the shootout is <b>still level after 3 rounds</b>? Give a percentage to the nearest 0.1.', 31.4, [0, 100, 0.1, 'still level after 3 (%)'],
        'The rounds are independent, so multiply: 0.68 × 0.68 × 0.68 = 0.68³ ≈ 0.314 = 31.4%. Nearly a third of these shootouts go on to a fourth round.', r8) ]);
})();
