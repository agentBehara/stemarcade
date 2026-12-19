/* ================= MIDDLE SCHOOL · Maths foundations (syllabus-map topics M1–M17) =================
   One game per topic, four rounds each, built on MA.roundGame. Every game id starts with "ms".
   The "why it matters / where it is used / real-world scenario" lines come from ms-topics.js in the chosen language. */
(() => {
  const TOP = (window.MS_TOPICS || { t:{ en:{} }, ui:{ en:[] } });
  const LANGS = ['es', 'hi', 'te', 'ta', 'kn'];
  /* ---- two new sections in the Maths room ---- */
  const SECT = [
    { id:'ms-num', sub:'math', name:'Middle School · Numbers', icon:'🔢', note:'Grades 6–8 · Place value · Fractions · Decimals · Integers · Powers',
      tr:{ es:'Secundaria básica · Números', hi:'माध्यमिक कक्षाएँ · संख्याएँ', te:'మాధ్యమిక తరగతులు · సంఖ్యలు', ta:'நடுநிலை வகுப்புகள் · எண்கள்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ಸಂಖ್ಯೆಗಳು' } },
    { id:'ms-ratio', sub:'math', name:'Middle School · Ratio & Percent', icon:'⚖️', note:'Grades 6–8 · Unit rates · Scale · Percent · Inverse proportion',
      tr:{ es:'Secundaria básica · Razones y porcentajes', hi:'माध्यमिक कक्षाएँ · अनुपात और प्रतिशत', te:'మాధ్యమిక తరగతులు · నిష్పత్తి, శాతం', ta:'நடுநிலை வகுப்புகள் · விகிதம், சதவீதம்', kn:'ಮಾಧ್ಯಮಿಕ ತರಗತಿಗಳು · ಅನುಪಾತ, ಶೇಕಡಾ' } } ];
  SECT.forEach(c => { if (CATS.some(x => x.id === c.id)) return; const tr = c.tr; delete c.tr; CATS.push(c); if (window.CATS_EN) CATS_EN[c.id] = c;
    LANGS.forEach(l => { const L = window.I18N && I18N[l]; if (!L) return; L.ui = L.ui || {}; L.ui.cats = L.ui.cats || {}; if (!L.ui.cats[c.id]) L.ui.cats[c.id] = [tr[l], c.note]; }); });

  /* ---- drawing helpers (canvas is 960 × 520) ---- */
  const fmt = v => (Math.round(v * 100) / 100).toLocaleString('en-US');
  const INK = '#2b2340', SOFT = '#5b6378', VIO = '#3a2fb0', GRN = '#2f8f6b', ORG = '#e3772c', BLU = '#3a6fd8', RED = '#c0392b';
  const head = (ctx, icon, t) => U.text(ctx, icon + '  ' + t, 40, 52, { size:22, color:INK });
  const big = (ctx, txt, sub, y = 250) => { ctx.fillStyle = '#fff'; U.rr(ctx, 260, y - 66, 440, 116, 22); ctx.fill(); ctx.strokeStyle = '#7b5cff'; ctx.lineWidth = 3; ctx.stroke();
    U.text(ctx, txt, 480, y + 6, { align:'center', size:String(txt).length > 14 ? 30 : 44, color:VIO }); if (sub) U.text(ctx, sub, 480, y + 36, { align:'center', size:15, color:SOFT }); };
  const note = (ctx, txt, y = 470, color = SOFT) => U.text(ctx, txt, 480, y, { align:'center', size:17, color });
  const fill = (ctx, f, y = 380, col = GRN) => { f = Math.max(0, Math.min(1, f)); ctx.fillStyle = '#fff'; U.rr(ctx, 160, y, 640, 26, 13); ctx.fill(); if (f > 0.02) { ctx.fillStyle = col; U.rr(ctx, 160, y, 640 * f, 26, 13); ctx.fill(); } ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; U.rr(ctx, 160, y, 640, 26, 13); ctx.stroke(); };
  // a pizza cut into `den` slices with `n` of them taken
  const pizza = (ctx, cx, cy, R, den, n, col = ORG) => { for (let i = 0; i < den; i++) { const a0 = -Math.PI / 2 + i * 2 * Math.PI / den, a1 = a0 + 2 * Math.PI / den; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath(); ctx.fillStyle = i < n ? col : '#fff3cf'; ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.stroke(); } };
  // a bar cut into `den` equal parts with `n` shaded
  const fbar = (ctx, y, den, n, col, label) => { const x0 = 230, w = 560, h = 46; for (let i = 0; i < den; i++) { ctx.fillStyle = i < n ? col : '#fff'; ctx.fillRect(x0 + i * w / den, y, w / den, h); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.strokeRect(x0 + i * w / den, y, w / den, h); } U.text(ctx, label, x0 - 16, y + 30, { align:'right', size:20, color:INK }); };
  // a horizontal number line from a to b with a marker at v
  const nline = (ctx, a, b, v, step, y = 300, marks = []) => { const X = n => 110 + (n - a) / (b - a) * 740; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(90, y); ctx.lineTo(870, y); ctx.stroke();
    for (let n = a; n <= b + 1e-9; n += step) { ctx.beginPath(); ctx.moveTo(X(n), y - 9); ctx.lineTo(X(n), y + 9); ctx.stroke(); U.text(ctx, fmt(n), X(n), y + 30, { align:'center', size:13, color:SOFT }); }
    if (a < 0 && b > 0) { ctx.strokeStyle = RED; ctx.beginPath(); ctx.moveTo(X(0), y - 18); ctx.lineTo(X(0), y + 18); ctx.stroke(); }
    marks.forEach(([n, lab, col]) => { ctx.fillStyle = col || BLU; ctx.beginPath(); ctx.arc(X(n), y, 8, 0, 7); ctx.fill(); U.text(ctx, lab, X(n), y - 52, { align:'center', size:14, color:col || BLU }); });
    ctx.fillStyle = ORG; ctx.beginPath(); ctx.moveTo(X(v), y - 12); ctx.lineTo(X(v) - 12, y - 34); ctx.lineTo(X(v) + 12, y - 34); ctx.closePath(); ctx.fill(); U.text(ctx, fmt(v), X(v), y - 42, { align:'center', size:18, color:ORG }); };
  // a row of things: n copies of an icon, wrapped
  const row = (ctx, icon, n, y = 360, max = 24) => { n = Math.max(0, Math.min(max, Math.round(n))); const per = 12, x0 = 480 - Math.min(n, per) * 26; for (let i = 0; i < n; i++) U.text(ctx, icon, x0 + (i % per) * 52, y + Math.floor(i / per) * 44, { size:30 }); };

  /* ---- local motion helpers (only used by the games in this file; the shared kit above is unchanged) ---- */
  const now = () => ANIM_NOW(), TAU = Math.PI * 2;
  // a progress bar like fill(), with soft chevrons drifting along the whole track
  const fillA = (ctx, f, y = 380, col = GRN) => { fill(ctx, f, y, col); const off = (now() * 36) % 32; ctx.save(); U.rr(ctx, 160, y, 640, 26, 13); ctx.clip(); ctx.strokeStyle = 'rgba(80,60,150,.22)'; ctx.lineWidth = 3;
    for (let x = 128 + off; x < 812; x += 32) { ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.lineTo(x + 8, y + 13); ctx.lineTo(x, y + 21); ctx.stroke(); } ctx.restore(); };
  // a dot hopping along nline()'s number line from `from` to `to` in jumps of `step` (rests at `to` at time 0)
  const hop = (ctx, a, b, from, to, step, y = 300) => { const X = n => 110 + (n - a) / (b - a) * 740, d = to - from, sg = Math.sign(d), n = Math.ceil(Math.abs(d) / step - 1e-9), per = 0.38;
    let x, h; if (!n) { const s = (now() % 1.4) / 1.4; x = X(to); h = 12 * Math.sin(Math.PI * s); }
    else { const L = n * per + 1.2, u = (now() + n * per + 0.6) % L, k = Math.min(n, Math.floor(u / per)), s = k >= n ? 0 : (u - k * per) / per;
      const p0 = from + sg * Math.min(k * step, Math.abs(d)), p1 = from + sg * Math.min((k + 1) * step, Math.abs(d)); x = X(p0 + (p1 - p0) * s); h = k >= n ? 0 : 26 * Math.sin(Math.PI * s); }
    ctx.fillStyle = GRN; ctx.beginPath(); ctx.arc(x, y - 8 - h, 7, 0, TAU); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); };
  // n dots streaming along a straight path at `speed` px/s
  const stream = (ctx, x0, y0, x1, y1, n, speed, col, r = 4) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1; ctx.fillStyle = col; for (let i = 0; i < n; i++) { const s = (i / n + now() * speed / L) % 1; ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * s, y0 + (y1 - y0) * s, r, 0, TAU); ctx.fill(); } };
  // row() with the pictures bobbing gently in a travelling wave
  const rowA = (ctx, icon, n, y = 360, max = 24) => { n = Math.max(0, Math.min(max, Math.round(n))); const per = 12, x0 = 480 - Math.min(n, per) * 26, t = now(); for (let i = 0; i < n; i++) U.text(ctx, icon, x0 + (i % per) * 52, y + Math.floor(i / per) * 44 + 3 * Math.sin(t * 2.6 - i * 0.55), { size:30 }); };
  // a coin falling from y0 to y1 at x, repeating (phase in 0..1)
  const coin = (ctx, x, y0, y1, ph, period = 1.6) => { const s = ((now() / period + ph) % 1); const y = y0 + (y1 - y0) * s * s; ctx.globalAlpha = s > 0.85 ? (1 - s) / 0.15 : 1; ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.ellipse(x, y, 8, 8, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1; };
  // a vehicle box driving right from x0 to x1 then pausing (it sits at x1 at time 0); wheels turn with the distance
  const drive = (ctx, x0, x1, y, secs, col = BLU) => { const L = secs + 1.4, u = (now() + secs + 0.7) % L, x = x0 + (x1 - x0) * Math.min(1, u / secs);
    ctx.fillStyle = col; U.rr(ctx, x - 34, y - 26, 68, 22, 6); ctx.fill(); U.rr(ctx, x - 6, y - 40, 30, 16, 5); ctx.fill(); ctx.fillStyle = '#dff0ff'; ctx.fillRect(x + 2, y - 36, 16, 9);
    [x - 20, x + 20].forEach(cx => { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx, y, 9, 0, TAU); ctx.fill(); ctx.strokeStyle = '#ddd'; ctx.lineWidth = 2; const a = (x - x0) / 9; ctx.beginPath(); ctx.moveTo(cx - 7 * Math.cos(a), y - 7 * Math.sin(a)); ctx.lineTo(cx + 7 * Math.cos(a), y + 7 * Math.sin(a)); ctx.stroke(); }); };
  // translucent light band sweeping across a rectangle
  const sheen = (ctx, x, y, w, h, period = 3) => { if (w <= 2) return; const s = (now() % period) / period, bx = x - 60 + (w + 120) * s; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); const g = ctx.createLinearGradient(bx - 40, 0, bx + 40, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 40, y, 80, h); ctx.restore(); };

  // pizza() with the taken slices lifting out and settling back in a slow wave
  const pizzaA = (ctx, cx0, cy0, R, den, n, col = ORG) => { const t = now(), cx = 0, cy = 0; ctx.save(); ctx.translate(cx0, cy0); ctx.rotate(t * 0.25); pizza(ctx, cx, cy, R, den, 0, col); for (let i = 0; i < Math.min(n, den); i++) { const a0 = -Math.PI / 2 + i * TAU / den, a1 = a0 + TAU / den, am = (a0 + a1) / 2, o = 6 * (0.5 - 0.5 * Math.cos(t * 2.2 - i * 0.8));
    ctx.beginPath(); ctx.moveTo(cx + o * Math.cos(am), cy + o * Math.sin(am)); ctx.arc(cx + o * Math.cos(am), cy + o * Math.sin(am), R, a0, a1); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.lineWidth = 2; ctx.stroke(); } ctx.restore(); };
  // fbar() with a light band sweeping over the shaded parts
  const fbarA = (ctx, y, den, n, col, label) => { fbar(ctx, y, den, n, col, label); sheen(ctx, 230, y, 560 * Math.min(n, den) / den, 46); };
  // v counters that keep regrouping into columns of 2, 3, 4 and 5 (counters that do not fill a column are orange)
  const groups = (ctx, v) => { const ks = [2, 3, 4, 5], P = 2.4, ph = now() / P, i0 = Math.floor(ph) % 4, i1 = (i0 + 1) % 4, f = ph - Math.floor(ph), e = f < 0.55 ? 0 : (1 - Math.cos((f - 0.55) / 0.45 * Math.PI)) / 2;
    const pos = (k, j) => { const cols = Math.ceil(v / k), c = Math.floor(j / k); return [480 + (c - (cols - 1) / 2) * 22, 318 + (j % k) * 22]; };
    for (let j = 0; j < v; j++) { const a = pos(ks[i0], j), b = pos(ks[i1], j), k = ks[e < 0.5 ? i0 : i1]; ctx.fillStyle = j >= Math.floor(v / k) * k ? ORG : BLU; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e + 2 * Math.sin(now() * 3 - j * 0.5), 8, 0, TAU); ctx.fill(); } };

  const dial = (ctx, x, y, frac) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 26, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 20 * Math.cos(a), y + 20 * Math.sin(a)); ctx.lineTo(x + 24 * Math.cos(a), y + 24 * Math.sin(a)); ctx.stroke(); }
    const a = TAU * frac - Math.PI / 2; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18 * Math.cos(a), y + 18 * Math.sin(a)); ctx.stroke(); };
  /* ---- game builder ---- */
  // round: title, mission, answer, [min, max, step, slider label], explanation, drawing(ctx, value, round)
  const rd = (t, m, ans, c, why, draw) => ({ t, m, ans, tol: c[2] / 4, why, ctl:{ v:{ label:c[3], min:c[0], max:c[1], step:c[2], value:c[4] != null ? c[4] : c[0] } }, _d:draw });
  const game = (topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, dflt, controls, chapter) => {
    const en = TOP.t.en[topic] || [title, '', '', '', ''];
    rounds.forEach((r, i) => { const d = r._d || dflt; delete r._d; r.draw = (ctx, p, s) => { const t = (window.playOf && playOf(id, i).r.t) || r.t; head(ctx, icon, t); d(ctx, p.v, r, p); }; });
    MA.roundGame(Object.assign({ diff:'E', tryIt, hint, rounds }, controls ? { controls } : {}, {
      meta:{ id, cat, icon, title, law, chapter:chapter || 'Middle School Maths · Grades 6–8', learned, formula, uses:[[en[2], en[1]], [en[3], en[4]]] } }));
    // why / where / scenario in the chosen language
    const g = GAMES[GAMES.length - 1];
    Object.defineProperty(g, 'uses', { configurable:true, enumerable:true, get(){ let l = 'en'; try { l = LANG; } catch (e) {} if (!TOP.t[l] || !TOP.t[l][topic]) l = 'en'; const r = TOP.t[l][topic], u = TOP.ui[l]; if (!r) return [];
      return [[u[0], r[1]], [u[1], r[2] + ' · ' + r[3]], [u[2], r[4]]]; } });
    LANGS.forEach(l => { const L = window.I18N && I18N[l], r = TOP.t[l] && TOP.t[l][topic]; if (!L || !r) return; L.games = L.games || {}; L.games[id] = Object.assign({ t:r[0], l:r[0] }, L.games[id] || {}); });
  };

  // shared with the later middle-school batches
  window.MSK = { TOP, LANGS, game, rd, fmt, head, big, note, fill, row, nline, INK, SOFT, VIO, GRN, ORG, BLU, RED };

  /* ================= M1 · Large numbers, place value, estimation ================= */
  game('M1', 'msbig', 'ms-num', '🏟️', 'Stadium Estimator', 'Large Numbers, Place Value & Estimation',
    'Each place in a number is worth <b>ten times</b> the place to its right. <b>Rounding</b> swaps a messy number for a nearby easy one, and <b>estimating</b> with rounded numbers tells you quickly whether an answer makes sense.',
    'round to the nearest 1000: look at the hundreds digit (5 or more → round up)      estimate: round each number first, then calculate',
    'To round, look at the digit just to the right of the place you are rounding to. To estimate a product, round both numbers to easy ones first.',
    'Find a big number in a newspaper or on a bill and round it to the nearest thousand.',
    [ rd('Count the fans', 'A city has <b>48,650</b> cricket fans. Round this to the <b>nearest thousand</b>.', 49000, [40000, 60000, 1000, 'fans, to the nearest thousand'], 'The hundreds digit is 6, which is 5 or more, so 48,650 rounds up to 49,000.'),
      rd('Seats in the stadium', 'The stadium has <b>38 blocks</b> with <b>512 seats</b> in each. Estimate the total by rounding to <b>40 × 500</b>.', 20000, [0, 40000, 1000, 'estimated seats'], '40 × 500 = 20,000. The exact answer is 19,456, so the estimate is close.'),
      rd('What is the 4 worth?', 'The ticket office sold <b>7,345,210</b> tickets in ten years. What is the <b>value of the digit 4</b> in that number?', 40000, [0, 100000, 10000, 'value of the 4'], 'The 4 sits in the ten-thousands place, so it is worth 4 × 10,000 = 40,000.'),
      rd('How many matches?', 'The stadium seats <b>20,000</b>. About <b>49,000</b> fans each want to watch one match. What is the <b>smallest number of matches</b> needed?', 3, [1, 8, 1, 'matches'], 'Two matches seat only 40,000. Three matches seat 60,000, which is enough.') ],
    (ctx, v, r) => { big(ctx, fmt(v), r.ctl.v.label, 230); fillA(ctx, (v - r.ctl.v.min) / (r.ctl.v.max - r.ctl.v.min), 360, BLU); note(ctx, 'ten-thousands · thousands · hundreds · tens · ones'); });

  /* ================= M2 · Factors, multiples, primes, HCF, LCM ================= */
  game('M2', 'msfactor', 'ms-num', '🚌', 'Bus Stop Timer', 'Factors, Multiples, Primes, HCF & LCM',
    'A <b>multiple</b> of a number is in its times table. The <b>lowest common multiple (LCM)</b> tells you when repeating events line up again. A <b>factor</b> divides a number exactly, and the <b>highest common factor (HCF)</b> is the biggest equal share two amounts allow. A <b>prime</b> has exactly two factors: 1 and itself.',
    'LCM(12, 18) = 36      HCF(48, 60) = 12      prime: only 1 and itself divide it',
    '"When do they meet again?" is an LCM question. "What is the biggest equal group?" is an HCF question.',
    'Two things at home repeat on different schedules (bins, classes, buses). Work out when they fall on the same day.',
    [ rd('Two bus routes', 'Route A leaves every <b>12 minutes</b> and Route B every <b>18 minutes</b>. Both leave at 8:00. After how many minutes do they <b>next leave together</b>?', 36, [0, 120, 6, 'minutes'], 'Multiples of 12: 12, 24, 36. Multiples of 18: 18, 36. The first number in both lists is 36.',
        (ctx, v) => { nline(ctx, 0, 120, v, 12, 330); [12, 24, 36, 48, 60, 72, 84, 96, 108, 120].forEach(n => U.text(ctx, '🚌', 110 + n / 120 * 740 - 12, 200, { size:22 })); [18, 36, 54, 72, 90, 108].forEach(n => U.text(ctx, '🚍', 110 + n / 120 * 740 - 12, 240, { size:22 })); U.text(ctx, 'A', 70, 200, { size:16, color:SOFT }); U.text(ctx, 'B', 70, 240, { size:16, color:SOFT }); const tx = 110 + (now() * 8 % 120) / 120 * 740; ctx.strokeStyle = 'rgba(58,47,176,.45)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(tx, 168); ctx.lineTo(tx, 252); ctx.stroke(); ctx.setLineDash([]); note(ctx, 'Find the first time both rows have a bus.'); }),
      rd('School kits', 'You have <b>48 pens</b> and <b>60 notebooks</b>. You want identical kits with <b>nothing left over</b>. What is the <b>greatest number of kits</b>?', 12, [1, 30, 1, 'kits'], 'The HCF of 48 and 60 is 12. Each kit gets 4 pens and 5 notebooks.',
        (ctx, v) => { stream(ctx, 120, 230, 258, 230, 4, 50, BLU, 5); stream(ctx, 840, 230, 702, 230, 4, 50, ORG, 5); big(ctx, v + ' kits', 'pens per kit: ' + fmt(48 / v) + '   ·   notebooks per kit: ' + fmt(60 / v), 230); note(ctx, 48 % v === 0 && 60 % v === 0 ? 'Both divide exactly ✔ Is it the greatest?' : 'Something is left over ✘', 360, SOFT); }),
      rd('Prime platform', 'Platform numbers at the depot are <b>prime numbers</b>. What is the <b>smallest prime greater than 20</b>?', 23, [20, 30, 1, 'platform number'], '21 = 3 × 7 and 22 = 2 × 11 are not prime. 23 has no factors except 1 and 23.',
        (ctx, v) => { const f = []; for (let i = 2; i < v; i++) if (v % i === 0) f.push(i); big(ctx, '' + v, f.length ? 'also divides by ' + f.join(', ') : 'only 1 and ' + v + ' divide it', 230); groups(ctx, v); }),
      rd('Three signal lights', 'Three lights blink every <b>4 s</b>, <b>6 s</b> and <b>10 s</b>. They blink together now. After how many seconds do they <b>all blink together again</b>?', 60, [0, 120, 2, 'seconds'], 'LCM of 4, 6 and 10 is 60: it is the first number in all three times tables.',
        (ctx, v) => { [4, 6, 10].forEach((n, i) => { const on = v > 0 && v % n === 0; ctx.fillStyle = on ? '#ffd24a' : '#cfc7b8'; ctx.beginPath(); ctx.arc(330 + i * 150, 230, 44, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); const a = -Math.PI / 2 + TAU * ((now() / 3 + i * 0.37) % 1), cx = 330 + i * 150; /* same speed for all three hands: timing them must not give the answer */ ctx.beginPath(); ctx.moveTo(cx, 230); ctx.lineTo(cx + 32 * Math.cos(a), 230 + 32 * Math.sin(a)); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx, 230, 4, 0, TAU); ctx.fill(); U.text(ctx, 'every ' + n + ' s', 330 + i * 150, 310, { align:'center', size:15, color:SOFT }); }); note(ctx, 'At ' + v + ' s: lit lights are blinking', 380); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M3 · Fractions ================= */
  game('M3', 'msfrac', 'ms-num', '🍕', 'Pizza Party', 'Fractions: Meaning, Equivalence, Adding & Subtracting',
    'A fraction names <b>equal parts of a whole</b>. Multiplying the top and bottom by the same number gives an <b>equivalent fraction</b>. To add or subtract fractions, first rewrite them with the <b>same denominator</b>.',
    'a/b = (a × n)/(b × n)      a/c + b/c = (a + b)/c      1/2 + 1/4 = 2/4 + 1/4 = 3/4',
    'Cut everything into pieces of the same size first. Then count the pieces.',
    'Next time food is shared at home, say what fraction each person gets.',
    [ rd('Fair shares', '<b>3 pizzas</b> are each cut into <b>8 slices</b>. <b>6 friends</b> share them equally. How many <b>slices</b> does each friend get?', 4, [0, 8, 1, 'slices each'], '3 × 8 = 24 slices. 24 ÷ 6 = 4 slices each, which is half a pizza.',
        (ctx, v) => { for (let k = 0; k < 3; k++) pizzaA(ctx, 250 + k * 230, 240, 95, 8, Math.max(0, Math.min(8, v * 6 - k * 8))); note(ctx, '6 friends × ' + v + ' slices = ' + v * 6 + ' of 24 slices', 400, SOFT); }),
      rd('How much was eaten?', 'Asha ate <b>1/2</b> of a pizza and Ravi ate <b>1/4</b> of the same pizza. How many <b>eighths</b> were eaten altogether?', 6, [0, 8, 1, 'eighths eaten'], '1/2 = 4/8 and 1/4 = 2/8, so 4/8 + 2/8 = 6/8 (which is 3/4).',
        (ctx, v) => { pizzaA(ctx, 300, 250, 110, 4, 3, '#d9534f'); U.text(ctx, '1/2 + 1/4', 300, 400, { align:'center', size:20, color:INK }); pizzaA(ctx, 660, 250, 110, 8, v); U.text(ctx, v + '/8', 660, 400, { align:'center', size:20, color:ORG }); note(ctx, 'Make the right pizza match the left one.'); }),
      rd('Same amount, more slices', 'A recipe needs <b>2/3</b> of a cake. The cake is cut into <b>12</b> pieces. How many pieces is that? (2/3 = ?/12)', 8, [0, 12, 1, 'pieces out of 12'], '3 × 4 = 12, so multiply the top by 4 as well: 2 × 4 = 8. So 2/3 = 8/12.',
        (ctx, v) => { fbarA(ctx, 170, 3, 2, BLU, '2/3'); fbarA(ctx, 290, 12, v, ORG, v + '/12'); note(ctx, 'Make the two bars the same length.', 400); }),
      rd('What is left?', 'A jug is <b>3/4</b> full of juice. You pour out <b>1/3</b> of a jug. How many <b>twelfths</b> of a jug are left? (3/4 − 1/3 = ?/12)', 5, [0, 12, 1, 'twelfths left'], '3/4 = 9/12 and 1/3 = 4/12. 9/12 − 4/12 = 5/12.',
        (ctx, v) => { fbarA(ctx, 130, 4, 3, BLU, '3/4'); fbarA(ctx, 220, 3, 1, RED, '− 1/3'); fbarA(ctx, 330, 12, v, ORG, v + '/12'); note(ctx, 'Change both to twelfths, then subtract.', 430); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M4 · Multiplying and dividing fractions ================= */
  game('M4', 'msrecipe', 'ms-num', '🍲', 'Recipe Scaler', 'Multiplying & Dividing Fractions',
    'To take a <b>fraction of</b> something, multiply. Multiply fractions top × top and bottom × bottom. To <b>divide by a fraction</b>, ask how many of that fraction fit in, which is the same as multiplying by the fraction turned upside down.',
    'a/b × c/d = ac/bd      a ÷ b/c = a × c/b      2/3 × 3/4 = 6/12 = 1/2',
    '"Of" means multiply. "How many pieces of size … fit?" means divide.',
    'Pick a recipe at home and work out the amounts for twice as many people.',
    [ rd('Cook for eight', 'A recipe for <b>4 people</b> uses <b>3/4 cup</b> of rice. How many cups do you need for <b>8 people</b>?', 1.5, [0, 4, 0.25, 'cups of rice'], '8 people is twice 4, so 2 × 3/4 = 6/4 = 1 1/2 cups.'),
      rd('Cook for ten', 'A soup for <b>4 people</b> uses <b>2 cups</b> of lentils. How many cups do you need for <b>10 people</b>?', 5, [0, 10, 0.5, 'cups of lentils'], 'Each person needs 2 ÷ 4 = 1/2 cup. 10 × 1/2 = 5 cups.'),
      rd('Cut the ribbon', 'A <b>6 m</b> ribbon is cut into pieces <b>3/4 m</b> long. How many pieces do you get?', 8, [0, 12, 1, 'pieces'], '6 ÷ 3/4 = 6 × 4/3 = 8 pieces.',
        (ctx, v) => { const w = Math.min(v * 0.75, 9) / 9 * 700; ctx.fillStyle = '#fff'; ctx.fillRect(130, 200, 6 / 9 * 700, 44); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(130, 200, 6 / 9 * 700, 44); U.text(ctx, '6 m ribbon', 130, 190, { size:15, color:SOFT }); U.text(ctx, '✂️', 120 + ((now() * 90) % (6 / 9 * 700)), 266, { size:24 });
          for (let i = 0; i < v; i++) { ctx.fillStyle = i % 2 ? '#f6b26b' : ORG; ctx.fillRect(130 + i * 0.75 / 9 * 700, 290, 0.75 / 9 * 700 - 2, 44); } U.text(ctx, v + ' pieces × 3/4 m = ' + fmt(v * 0.75) + ' m', 130, 370, { size:17, color: SOFT }); }),
      rd('Part of a part', 'A bag holds <b>3/4 kg</b> of flour. A cake uses <b>2/3 of the bag</b>. How many kilograms is that?', 0.5, [0, 1, 0.05, 'kg of flour'], '2/3 × 3/4 = 6/12 = 1/2 kg.') ],
    (ctx, v, r) => { big(ctx, fmt(v), r.ctl.v.label, 230); fillA(ctx, v / r.ctl.v.max, 360, ORG); });

  /* ================= M5 · Decimals: place value, adding, subtracting ================= */
  const decD = extra => (ctx, v, r) => { big(ctx, v.toFixed(2), r.ctl.v.label, 230); note(ctx, 'ones . tenths hundredths', 360); extra(ctx, v); };
  const tray = c => { c.strokeStyle = '#a8742a'; c.lineWidth = 3; c.beginPath(); c.moveTo(290, 452); c.lineTo(310, 466); c.lineTo(650, 466); c.lineTo(670, 452); c.stroke(); };
  game('M5', 'msdec', 'ms-num', '🧾', 'Shop Bill Checker', 'Decimals: Place Value, Adding & Subtracting',
    'Decimals continue place value to the right of the point: <b>tenths, hundredths, thousandths</b>. To add or subtract decimals, <b>line up the decimal points</b> so that tenths meet tenths and hundredths meet hundredths.',
    '3.47 = 3 ones + 4 tenths + 7 hundredths      line up the points, then add or subtract as usual',
    'Line up the decimal points before you add or subtract. Fill empty places with 0.',
    'Check the total on a real shopping bill by adding the prices yourself.',
    [ rd('Add the bill', 'Your basket has items costing <b>12.50</b>, <b>7.25</b> and <b>3.40</b>. What is the <b>total</b>?', 23.15, [15, 30, 0.05, 'total'], '12.50 + 7.25 = 19.75, and 19.75 + 3.40 = 23.15.', decD(c => { for (let i = 0; i < 4; i++) coin(c, 330 + i * 100, 392, 452, i / 4); tray(c); })),
      rd('Count the change', 'The bill is <b>23.15</b> and you pay with a <b>50</b> note. How much <b>change</b> should you get?', 26.85, [20, 30, 0.05, 'change'], '50.00 − 23.15 = 26.85.', decD(c => { for (let i = 0; i < 4; i++) coin(c, 330 + i * 100, 392, 452, i / 4); tray(c); })),
      rd('What is the 7 worth?', 'A bag of nuts weighs <b>3.47 kg</b>. What is the <b>value of the digit 7</b>?', 0.07, [0, 1, 0.01, 'value of the 7'], 'The 7 is in the hundredths place: 7 × 0.01 = 0.07.', decD(c => { const a = 0.08 * Math.sin(now() * 2), px = 480 + 60 * Math.sin(a), py = 392 + 60 * Math.cos(a); c.strokeStyle = SOFT; c.lineWidth = 2; c.beginPath(); c.moveTo(480, 392); c.lineTo(px - 40, py); c.moveTo(480, 392); c.lineTo(px + 40, py); c.stroke(); c.fillStyle = INK; c.fillRect(470, 380, 20, 12); c.fillStyle = "#cdb48a"; c.beginPath(); c.ellipse(px, py + 6, 50, 9, 0, 0, TAU); c.fill(); c.strokeStyle = "#a8742a"; c.stroke(); U.text(c, "🥜", px - 15, py, { size:24 }); })),
      rd('Photo finish', 'Two runners finish in <b>12.4 s</b> and <b>11.85 s</b>. By how many seconds did the faster runner win?', 0.55, [0, 2, 0.05, 'seconds'], 'Write 12.4 as 12.40. Then 12.40 − 11.85 = 0.55 s.', decD(c => { const u = (now() + 5) % 6, t = u * 3; [[12.4, ORG, 410], [11.85, BLU, 450]].forEach(([T, col, y]) => { c.strokeStyle = "rgba(0,0,0,.18)"; c.lineWidth = 2; c.beginPath(); c.moveTo(200, y + 12); c.lineTo(780, y + 12); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(200 + 560 * Math.min(1, t / T), y, 10, 0, TAU); c.fill(); }); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(770, 392); c.lineTo(770, 466); c.stroke(); })) ],
    decD(() => {}));

  /* ================= M6 · Multiplying and dividing decimals ================= */
  const fuelD = extra => (ctx, v, r) => { big(ctx, fmt(v), r.ctl.v.label, 230); fillA(ctx, (v - r.ctl.v.min) / (r.ctl.v.max - r.ctl.v.min), 360, BLU); extra(ctx, v); };
  game('M6', 'msfuel', 'ms-num', '⛽', 'Fuel Trip Planner', 'Multiplying & Dividing Decimals',
    'Multiply decimals as if they were whole numbers, then place the point so the answer has as many decimal places as the two numbers <b>together</b>. To divide by a decimal, multiply both numbers by 10 or 100 first so that you divide by a whole number.',
    '2.5 × 3.20 = 8.00      240 ÷ 16 = 15      cost = quantity × price per unit',
    'Cost = how many × price for one. Estimate first with round numbers so you can spot a misplaced point.',
    'On the next car or bus trip, estimate the fuel cost from the distance and the price per litre.',
    [ rd('Fruit for the road', 'Apples cost <b>3.20 per kg</b>. You buy <b>2.5 kg</b>. How much do you pay?', 8, [0, 20, 0.5, 'cost'], '2.5 × 3.20 = 8.00. (Check: 2 kg cost 6.40 and half a kg costs 1.60.)', fuelD(c => { for (let i = 0; i < 3; i++) { const s = (now() / 1.8 + i / 3) % 1; c.globalAlpha = s > 0.85 ? (1 - s) / 0.15 : 1; U.text(c, "🍎", 468, 418 + 30 * s * s, { size:20 }); c.globalAlpha = 1; } U.text(c, "🧺", 458, 474, { size:30 }); })),
      rd('Litres needed', 'The trip is <b>240 km</b>. The car travels <b>16 km on each litre</b>. How many litres of fuel does it need?', 15, [0, 40, 1, 'litres'], '240 ÷ 16 = 15 litres.', fuelD(c => { c.strokeStyle = SOFT; c.lineWidth = 3; c.beginPath(); c.moveTo(160, 470); c.lineTo(800, 470); c.stroke(); drive(c, 200, 760, 461, 4); })),
      rd('Fuel bill', 'Fuel costs <b>1.60 per litre</b> and you need <b>15 litres</b>. What is the fuel bill?', 24, [0, 40, 0.5, 'fuel cost'], '15 × 1.60 = 24.00.', fuelD(c => { c.fillStyle = INK; U.rr(c, 440, 400, 60, 14, 5); c.fill(); for (let i = 0; i < 3; i++) { const s = (now() / 1.2 + i / 3) % 1; c.fillStyle = "rgba(227,119,44," + (1 - s * 0.6) + ")"; c.beginPath(); c.arc(495, 420 + 42 * s, 5, 0, TAU); c.fill(); } c.strokeStyle = SOFT; c.lineWidth = 3; c.strokeRect(470, 460, 50, 30); })),
      rd('Change your money', 'One dollar is worth <b>83.5 rupees</b>. How many rupees do you get for <b>20 dollars</b>?', 1670, [1000, 2000, 10, 'rupees'], '20 × 83.5 = 1670 rupees.', fuelD(c => { U.text(c, "$", 300, 452, { align:"center", size:30, color:GRN }); U.text(c, "₹", 660, 452, { align:"center", size:30, color:ORG }); c.strokeStyle = SOFT; c.lineWidth = 2; c.beginPath(); c.moveTo(330, 442); c.lineTo(630, 442); c.stroke(); stream(c, 335, 442, 625, 442, 6, 60, "#f2c230", 7); })) ],
    fuelD(() => {}));

  /* ================= M7 · Negative numbers and the number line ================= */
  const lift = (ctx, v, lo, hi, from) => { const Y = n => 440 - (n - lo) / (hi - lo) * 360; ctx.fillStyle = '#fff'; ctx.fillRect(380, Y(hi) - 12, 200, Y(lo) - Y(hi) + 24); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(380, Y(hi) - 12, 200, Y(lo) - Y(hi) + 24);
    for (let n = lo; n <= hi; n++) { ctx.strokeStyle = n === 0 ? RED : 'rgba(0,0,0,.15)'; ctx.lineWidth = n === 0 ? 3 : 1; ctx.beginPath(); ctx.moveTo(380, Y(n) + 12); ctx.lineTo(580, Y(n) + 12); ctx.stroke(); U.text(ctx, '' + n, 360, Y(n) + 6, { align:'right', size:14, color: n < 0 ? RED : SOFT }); }
    if (from != null) { U.text(ctx, 'start ▸', 600, Y(from) + 6, { size:14, color:BLU }); const y0 = Y(from), y1 = Y(v), L = Math.abs(y1 - y0); if (L > 4) { const dir = Math.sign(y1 - y0); ctx.fillStyle = 'rgba(58,111,216,.55)'; for (let k = 0; k < L / 24; k++) { const yy = y0 + dir * ((k * 24 + now() * 40) % L); ctx.beginPath(); ctx.moveTo(404, yy + dir * 7); ctx.lineTo(396, yy - dir * 5); ctx.lineTo(412, yy - dir * 5); ctx.closePath(); ctx.fill(); } } }
    ctx.strokeStyle = 'rgba(43,35,64,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(480, Y(hi) - 12); ctx.lineTo(480, Y(v) - 11); ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.25 + 0.2 * Math.sin(now() * 2.4); ctx.fillStyle = '#ffd24a'; U.rr(ctx, 434, Y(v) - 17, 92, 34, 9); ctx.fill(); ctx.restore(); ctx.fillStyle = ORG; U.rr(ctx, 440, Y(v) - 11, 80, 22, 6); ctx.fill(); U.text(ctx, '' + v, 480, Y(v) + 6, { align:'center', size:15, color:'#fff' }); U.text(ctx, 'ground = 0', 600, Y(0) + 26, { size:13, color:RED }); };
  game('M7', 'mslift', 'ms-num', '🛗', 'Mall Lift', 'Negative Numbers & the Number Line',
    'Numbers <b>below zero</b> are negative. On a number line they sit to the left of (or below) zero. Moving up adds, moving down subtracts, and the <b>distance</b> between two numbers is how many steps apart they are.',
    '3 − 5 = −2      −4 + 9 = 5      distance from −3 to 6 = 6 − (−3) = 9',
    'Picture a number line. Start at the first number, then step up for + and down for −.',
    'Look at a lift panel or a winter weather report and find a number below zero.',
    [ rd('Down to the car park', 'The lift is on <b>floor 3</b>. It goes <b>down 5 floors</b>. Which floor is it on now? (Ground is 0, basements are negative.)', -2, [-5, 10, 1, 'floor', 3], '3 − 5 = −2: two floors below ground.', (ctx, v) => lift(ctx, v, -5, 10, 3)),
      rd('Cold morning', 'At dawn it was <b>−4 °C</b>. By noon the temperature had <b>risen 9 degrees</b>. What is the noon temperature?', 5, [-10, 10, 1, 'temperature (°C)', -4], '−4 + 9 = 5 °C.', (ctx, v) => { nline(ctx, -10, 10, v, 1, 300, [[-4, 'dawn']]); hop(ctx, -10, 10, -4, v, 1); }),
      rd('How far apart?', 'The gym is on <b>floor −3</b> and the cinema is on <b>floor 6</b>. How many floors does the lift travel between them?', 9, [0, 12, 1, 'floors travelled'], '6 − (−3) = 9. Count: 3 floors up to ground, then 6 more.', (ctx, v) => { lift(ctx, -3 + Math.min(v, 13), -5, 10, -3); U.text(ctx, '◂ cinema', 600, 440 - 11 / 15 * 360 + 6, { size:14, color:GRN }); }),
      rd('Pocket money', 'You have <b>20</b> in your account and spend <b>35</b>. What is your balance now?', -15, [-30, 30, 5, 'balance', 20], '20 − 35 = −15. You owe 15.', (ctx, v) => { nline(ctx, -30, 30, v, 5, 300, [[20, 'start']]); hop(ctx, -30, 30, 20, v, 5); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M8 · Operations with integers and rational numbers ================= */
  game('M8', 'msledger', 'ms-num', '📒', 'Shop Ledger', 'Operations with Integers',
    'Gains are positive and losses are negative. <b>Adding a negative</b> is the same as subtracting. Multiplying or dividing two numbers with <b>different signs</b> gives a negative answer; with the <b>same sign</b> it gives a positive answer.',
    '(+) × (−) = (−)      (−) × (−) = (+)      a + (−b) = a − b',
    'Same signs give a positive product. Different signs give a negative product.',
    'Track your own money for one week: write income as + and spending as −, then find the total.',
    [ rd('A week at the shop', 'The shop\'s daily results are <b>+120, −45, −30, +60, −80</b>. What is the <b>total</b> for the week?', 25, [-100, 150, 5, 'total for the week', 0], 'Gains: 120 + 60 = 180. Losses: 45 + 30 + 80 = 155. 180 − 155 = 25.',
        (ctx, v) => { const d = [120, -45, -30, 60, -80]; d.forEach((n, i) => { const h = n / 150 * 120; ctx.fillStyle = n > 0 ? GRN : RED; ctx.fillRect(200 + i * 120, 220 - Math.max(h, 0), 70, Math.abs(h)); ctx.fillStyle = 'rgba(255,255,255,.7)'; for (let k = 0; k < 3; k++) { const s = (now() / 1.6 + k / 3) % 1, yy = n > 0 ? 220 - s * h : 220 - h * s; ctx.beginPath(); ctx.arc(235 + i * 120, yy, 4, 0, TAU); ctx.fill(); } U.text(ctx, (n > 0 ? '+' : '') + n, 235 + i * 120, n > 0 ? 210 - h : 240 - h, { align:'center', size:15, color:INK }); }); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(170, 220); ctx.lineTo(800, 220); ctx.stroke(); nline(ctx, -100, 150, v, 25, 410); hop(ctx, -100, 150, 0, v, 25, 410); }),
      rd('Four bad days', 'A stall <b>loses 15</b> every day for <b>4 days</b>. What is the total change? (4 × −15)', -60, [-100, 100, 5, 'total change', 0], '4 × (−15) = −60. Different signs give a negative answer.', (ctx, v) => { nline(ctx, -100, 100, v, 20, 300, [[-15, 'day 1'], [-30, '2'], [-45, '3']]); hop(ctx, -100, 100, 0, v, 5); }),
      rd('Diving submarine', 'A submarine\'s depth changes by <b>−72 m</b> in <b>8 minutes</b> at a steady rate. What is the change <b>each minute</b>?', -9, [-20, 20, 1, 'change per minute (m)', 0], '−72 ÷ 8 = −9 m each minute.', (ctx, v) => { nline(ctx, -20, 20, v, 4, 280); hop(ctx, -20, 20, 0, v, 1, 280); note(ctx, '8 minutes × ' + v + ' m = ' + 8 * v + ' m', 400, SOFT); }),
      rd('Debts cancelled', 'A friend <b>cancels 3 debts of 5</b> that you owed. By how much does your money go up? (−3 × −5)', 15, [-30, 30, 5, 'change in your money', 0], '(−3) × (−5) = +15. Taking away debts makes you better off.', (ctx, v) => { nline(ctx, -30, 30, v, 5, 300); hop(ctx, -30, 30, 0, v, 5); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M9 · Exponents, powers, scientific notation ================= */
  // nested squares, each ten times the next, zooming in (dir 1) or out (dir −1) for ever
  const zoom = (ctx, dir) => { const ph = ((now() / 2.5) % 1) * dir, cx = 480, cyy = 400; ctx.save(); ctx.fillStyle = '#fff'; U.rr(ctx, 400, 330, 160, 140, 14); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.rect(402, 332, 156, 136); ctx.clip();
    for (let k = -2; k <= 2; k++) { const sz = 120 * Math.pow(10, (k + ph) / 2); if (sz < 2 || sz > 400) continue; ctx.strokeStyle = k % 2 ? VIO : ORG; ctx.globalAlpha = Math.max(0.15, Math.min(1, 1.6 - sz / 160)); ctx.lineWidth = 3; ctx.strokeRect(cx - sz / 2, cyy - sz / 2, sz, sz); } ctx.restore(); };
  game('M9', 'mspower', 'ms-num', '🔭', 'Powers of Ten Zoom', 'Exponents, Powers & Scientific Notation',
    'A <b>power</b> is repeated multiplication: 2⁵ = 2 × 2 × 2 × 2 × 2. <b>Scientific notation</b> writes a number as a value between 1 and 10 times a power of ten, so very large and very small numbers are short to write. When you multiply powers of the same base, <b>add the exponents</b>.',
    'aⁿ = a × a × … (n times)      384,000 = 3.84 × 10⁵      0.0000001 = 10⁻⁷      10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ',
    'Count how many places the decimal point moves. Left for big numbers (positive power), right for tiny numbers (negative power).',
    'Look up the distance from Earth to the Sun and write it in scientific notation.',
    [ rd('Doubling bacteria', 'One bacterium <b>doubles every hour</b>. How many are there after <b>5 hours</b>? (2⁵)', 32, [0, 64, 1, 'bacteria'], '2 × 2 × 2 × 2 × 2 = 32.', (ctx, v) => { rowA(ctx, '🦠', v, 150, 64); dial(ctx, 880, 440, (now() / 3) % 1); note(ctx, v + ' bacteria   ·   1 → 2 → 4 → 8 → 16 → ?', 470); }),
      rd('Distance to the Moon', 'The Moon is about <b>384,000 km</b> away. Written as <b>3.84 × 10ⁿ</b>, what is <b>n</b>?', 5, [0, 9, 1, 'power n'], 'Move the point 5 places left: 384,000 = 3.84 × 10⁵.', (ctx, v) => { big(ctx, '3.84 × 10^' + v, '= ' + fmt(3.84 * Math.pow(10, v)) + ' km'); zoom(ctx, -1); }),
      rd('Width of a virus', 'A virus is about <b>0.0000001 m</b> wide. Written as <b>10ⁿ</b> metres, what is <b>n</b>?', -7, [-10, 0, 1, 'power n', 0], 'The 1 is in the 7th decimal place, so the width is 10⁻⁷ m.', (ctx, v) => { big(ctx, '10^' + v, '= ' + (v ? '0.' + '0'.repeat(-v - 1) + '1' : '1') + ' m'); zoom(ctx, 1); }),
      rd('Multiply the powers', 'A city has <b>10³</b> streets with <b>10⁴</b> bricks in each wall. The total is 10³ × 10⁴ = <b>10ⁿ</b>. What is <b>n</b>?', 7, [0, 12, 1, 'power n'], 'Add the exponents: 3 + 4 = 7. That is 10,000,000.', (ctx, v) => { big(ctx, '10^' + v, '= ' + fmt(Math.pow(10, v))); zoom(ctx, -1); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M10 · Squares, cubes and their roots ================= */
  const sq = (ctx, side, max, lab, icon = '🌻') => { const s = side / max * 300; if (icon === '💧') { const f = (now() / 1.5) % 1; ctx.globalAlpha = 1 - f * 0.7; U.text(ctx, icon, 272, 250 + 160 * f * f, { size:30 }); ctx.globalAlpha = 1; } else U.text(ctx, icon, 268 + 3 * Math.sin(now() * 1.3), 418 + 3 * Math.sin(now() * 2.9), { size:34 }); ctx.fillStyle = '#bfe3c0'; ctx.fillRect(330, 420 - s, s, s);
    if (side >= 1) { const u = s / side; ctx.strokeStyle = 'rgba(47,143,107,.35)'; ctx.lineWidth = 1; for (let k = 1; k < side; k++) { ctx.beginPath(); ctx.moveTo(330 + k * u, 420 - s); ctx.lineTo(330 + k * u, 420); ctx.moveTo(330, 420 - k * u); ctx.lineTo(330 + s, 420 - k * u); ctx.stroke(); }
      const yb = 420 - ((now() * 1.2) % side + 1) * u; ctx.fillStyle = 'rgba(255,210,74,.55)'; ctx.fillRect(330, Math.max(420 - s, yb), s, Math.min(u, yb + u - (420 - s))); }
    ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.strokeRect(330, 420 - s, s, s); U.text(ctx, fmt(side), 330 + s / 2, 445, { align:'center', size:16, color:INK }); U.text(ctx, lab, 660, 250, { size:20, color:VIO }); };
  game('M10', 'msroot', 'ms-num', '🌻', 'Garden Square', 'Squares, Cubes & Their Roots',
    'The <b>square</b> of a number is the area of a square with that side; the <b>cube</b> is the volume of a cube with that edge. A <b>square root</b> goes backwards from area to side, and a <b>cube root</b> goes backwards from volume to edge.',
    'area = side²      side = √area      volume = edge³      edge = ∛volume',
    'Side to area: multiply the side by itself. Area to side: which number times itself gives the area?',
    'Measure a square tile or table and work out its area.',
    [ rd('Fence the garden', 'A <b>square</b> garden has an area of <b>144 m²</b>. How long is each <b>side</b>?', 12, [0, 20, 1, 'side (m)'], '12 × 12 = 144, so √144 = 12 m.', (ctx, v) => sq(ctx, v, 20, 'area = ' + v * v + ' m²')),
      rd('Water tank', 'A tank shaped like a <b>cube</b> holds <b>27 m³</b> of water. How long is each <b>edge</b>?', 3, [0, 8, 1, 'edge (m)'], '3 × 3 × 3 = 27, so ∛27 = 3 m.', (ctx, v) => sq(ctx, v, 8, 'volume = ' + v * v * v + ' m³', '💧')),
      rd('Tile the hall', 'A <b>square</b> hall has sides of <b>15 m</b>. What is its <b>area</b>?', 225, [0, 400, 5, 'area (m²)'], '15 × 15 = 225 m².', (ctx, v) => { sq(ctx, 15, 20, 'your area: ' + v + ' m²'); }),
      rd('Packing box', 'A box shaped like a <b>cube</b> has edges of <b>4 cm</b>. What is its <b>volume</b>?', 64, [0, 100, 1, 'volume (cm³)'], '4 × 4 × 4 = 64 cm³.', (ctx, v) => { sq(ctx, 4, 8, 'your volume: ' + v + ' cm³', '📦'); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M11 · Irrational numbers, estimating roots ================= */
  game('M11', 'msdiag', 'ms-num', '📏', 'Diagonal Estimator', 'Irrational Numbers & Estimating Roots',
    'Some numbers, such as <b>√2</b> and <b>π</b>, cannot be written as an exact fraction: their decimals go on for ever without repeating. We <b>estimate</b> them by finding the two whole numbers they lie between and then narrowing down.',
    '7² = 49 < 50 < 64 = 8², so 7 < √50 < 8      diagonal of a square = side × √2 ≈ side × 1.41      circumference = π × diameter',
    'Find the perfect squares on either side. The root lies between their square roots.',
    'Measure the side and the diagonal of a square tile. Divide diagonal by side: you should get about 1.41.',
    [ rd('Between two whole numbers', '<b>√50</b> lies between 7 and 8, because 7² = 49 and 8² = 64. Estimate √50 to <b>one decimal place</b>.', 7.1, [7, 8, 0.1, 'estimate of √50'], '7.1² = 50.41 is very close to 50, so √50 ≈ 7.1.', (ctx, v) => { nline(ctx, 7, 8, v, 0.1, 280); hop(ctx, 7, 8, 7, v, 0.1, 280); note(ctx, fmt(v) + '² = ' + (v * v).toFixed(2) + '   (target 50)', 400, SOFT); }),
      rd('Fence across the plot', 'A <b>square</b> plot has sides of <b>10 m</b>. A fence runs along its <b>diagonal</b>. How long is the fence, to one decimal place? (√200)', 14.1, [10, 20, 0.1, 'diagonal (m)'], 'diagonal = 10 × √2 ≈ 10 × 1.41 = 14.1 m.', (ctx, v) => { ctx.fillStyle = '#bfe3c0'; ctx.fillRect(340, 130, 260, 260); ctx.strokeStyle = GRN; ctx.lineWidth = 3; ctx.strokeRect(340, 130, 260, 260); ctx.strokeStyle = ORG; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(340, 390); ctx.lineTo(340 + 260 * v / 14.14, 390 - 260 * v / 14.14); ctx.stroke(); { const f = (now() / 3) % 1 * Math.min(v / 14.14, 1.05); ctx.fillStyle = VIO; ctx.beginPath(); ctx.arc(340 + 260 * f, 390 - 260 * f, 8, 0, TAU); ctx.fill(); } U.text(ctx, '10 m', 470, 415, { align:'center', size:15, color:INK }); note(ctx, fmt(v) + '² = ' + (v * v).toFixed(1) + '   (target 200)', 460, SOFT); }),
      rd('Once round the wheel', 'A wheel has a <b>diameter of 2 m</b>. Using <b>π ≈ 3.14</b>, how far does it roll in <b>one full turn</b>?', 6.28, [0, 10, 0.02, 'distance (m)'], 'circumference = π × diameter = 3.14 × 2 = 6.28 m.', (ctx, v) => { const p = v * (0.5 + 0.5 * Math.cos(TAU * now() / 6)); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(170 + p * 60, 250, 60, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(170 + p * 60, 250); ctx.lineTo(170 + p * 60 + 60 * Math.sin(p), 250 - 60 * Math.cos(p)); ctx.stroke(); { const a0 = now() * 1.5 - Math.PI / 2, a1 = a0 + 1.2, cx = 170 + p * 60; ctx.strokeStyle = 'rgba(58,111,216,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, 250, 76, a0, a1); ctx.stroke(); ctx.fillStyle = 'rgba(58,111,216,.7)'; const ax = cx + 76 * Math.cos(a1), ay = 250 + 76 * Math.sin(a1), tx = -Math.sin(a1), ty = Math.cos(a1); ctx.beginPath(); ctx.moveTo(ax + 10 * tx, ay + 10 * ty); ctx.lineTo(ax - 6 * Math.cos(a1) - 2 * tx, ay - 6 * Math.sin(a1) - 2 * ty); ctx.lineTo(ax + 6 * Math.cos(a1) - 2 * tx, ay + 6 * Math.sin(a1) - 2 * ty); ctx.closePath(); ctx.fill(); } ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(110, 312); ctx.lineTo(850, 312); ctx.stroke(); ctx.strokeStyle = ORG; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(170, 316); ctx.lineTo(170 + v * 60, 316); ctx.stroke(); note(ctx, 'rolled ' + v.toFixed(2) + ' m', 400); }),
      rd('Nearest whole number', 'A ladder must reach <b>√90 m</b>. Which <b>whole number</b> is √90 closest to?', 9, [5, 15, 1, 'whole number'], '9² = 81 and 10² = 100. 90 is nearer to 81, and √90 ≈ 9.49, so the closest whole number is 9.', (ctx, v) => { nline(ctx, 5, 15, v, 1, 280); hop(ctx, 5, 15, 5, v, 1, 280); note(ctx, v + '² = ' + v * v + '   (target 90)', 400); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M12 · Number systems, other bases ================= */
  const bulbs = (ctx, v, bits = 5) => { const xs = i => 480 + (i - (bits - 1) / 2) * 120; ctx.strokeStyle = SOFT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xs(0) - 60, 150); ctx.lineTo(xs(bits - 1), 150); ctx.stroke(); stream(ctx, xs(0) - 60, 150, xs(bits - 1), 150, 14, 50, BLU, 3.5);
    for (let i = 0; i < bits; i++) { const x = xs(i); ctx.strokeStyle = SOFT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 150); ctx.lineTo(x, 178); ctx.stroke(); if ((v >> (bits - 1 - i)) & 1) { stream(ctx, x, 150, x, 178, 2, 30, BLU, 3.5); ctx.fillStyle = 'rgba(255,210,74,' + (0.22 + 0.12 * Math.sin(now() * 2)) + ')'; ctx.beginPath(); ctx.arc(x, 220, 54, 0, TAU); ctx.fill(); } }
    for (let i = 0; i < bits; i++) { const on = (v >> (bits - 1 - i)) & 1, x = 480 + (i - (bits - 1) / 2) * 120; ctx.fillStyle = on ? '#ffd24a' : '#cfc7b8'; ctx.beginPath(); ctx.arc(x, 220, 42, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); U.text(ctx, on ? '1' : '0', x, 232, { align:'center', size:30, color:INK }); U.text(ctx, '' + (1 << (bits - 1 - i)), x, 300, { align:'center', size:16, color:SOFT }); } note(ctx, 'your number: ' + v + '   ·   each lamp is worth the number under it', 380); };
  const clockF = ctx => { const cx = 480, c0 = 400; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, c0, 56, 0, TAU); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    [['XII', 0], ['III', 3], ['VI', 6], ['IX', 9]].forEach(([t, h]) => { const a = h / 12 * TAU - Math.PI / 2; U.text(ctx, t, cx + 42 * Math.cos(a), c0 + 42 * Math.sin(a) + 5, { align:'center', size:13, color:INK }); });
    const a = TAU * (now() % 12) / 12 - Math.PI / 2; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, c0); ctx.lineTo(cx + 36 * Math.cos(a), c0 + 36 * Math.sin(a)); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx, c0, 4, 0, TAU); ctx.fill(); };
  game('M12', 'msbinary', 'ms-num', '💡', 'Binary Decoder', 'Number Systems & Place Value in Other Bases',
    'Our everyday numbers use <b>base ten</b>: each place is worth ten times the one to its right. Computers use <b>base two (binary)</b>: each place is worth <b>twice</b> the one to its right (1, 2, 4, 8, 16 …) and the only digits are 0 and 1. Other systems, such as Roman numerals, have no place value at all.',
    'binary 1101 = 8 + 4 + 0 + 1 = 13      places: … 16, 8, 4, 2, 1      Roman: X = 10, V = 5, I = 1, IV = 4',
    'Write the place values 16, 8, 4, 2, 1 above the digits and add the ones that are switched on.',
    'Write your age in binary.',
    [ rd('Three lamps', 'A machine shows the binary number <b>101</b>. What is it in ordinary (base ten) numbers?', 5, [0, 31, 1, 'your number'], '101 = 4 + 0 + 1 = 5.', (ctx, v) => bulbs(ctx, v)),
      rd('Four lamps', 'The message is the binary number <b>1101</b>. Decode it.', 13, [0, 31, 1, 'your number'], '1101 = 8 + 4 + 0 + 1 = 13.', (ctx, v) => bulbs(ctx, v)),
      rd('Clock tower', 'An old clock shows the Roman numeral <b>XIV</b>. What number is it?', 14, [0, 30, 1, 'your number'], 'X = 10 and IV = 4 (one before five), so XIV = 14.', (ctx, v) => { const R = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let n = v, s = ''; R.forEach(([k, t]) => { while (n >= k) { s += t; n -= k; } }); big(ctx, s || '—', 'your number ' + v + ' in Roman numerals'); clockF(ctx); }),
      rd('All lamps on', 'What is the <b>largest number</b> you can show with <b>four</b> binary digits (1111)?', 15, [0, 31, 1, 'your number'], '1111 = 8 + 4 + 2 + 1 = 15.', (ctx, v) => bulbs(ctx, v)) ],
    (ctx, v) => bulbs(ctx, v));

  /* ================= M13 · Number patterns ================= */
  const seq = (ctx, list, v) => { const n = list.length + 1, w = Math.min(110, 760 / n); list.concat([v]).forEach((t, i) => { const x = 480 + (i - (n - 1) / 2) * w, last = i === n - 1; ctx.fillStyle = last ? '#fff3cf' : '#fff'; U.rr(ctx, x - w / 2 + 6, 190, w - 12, 80, 12); ctx.fill(); ctx.strokeStyle = last ? ORG : '#7b6aa8'; ctx.lineWidth = last ? 4 : 2; ctx.stroke(); U.text(ctx, '' + t, x, 242, { align:'center', size:26, color: last ? ORG : INK }); });
    { const per = 0.6, L = (n - 1) * per + 1, u = now() % L, k = Math.floor(u / per); if (k < n - 1) { const f = (u - k * per) / per, xa = 480 + (k - (n - 1) / 2) * w, x = xa + w * f; ctx.fillStyle = GRN; ctx.beginPath(); ctx.arc(x, 182 - 28 * Math.sin(Math.PI * f), 7, 0, TAU); ctx.fill(); } }
    for (let i = 1; i < list.length; i++) { const x = 480 + (i - 0.5 - (n - 1) / 2) * w; U.text(ctx, (list[i] - list[i - 1] >= 0 ? '+' : '') + (list[i] - list[i - 1]), x, 310, { align:'center', size:14, color:SOFT }); } note(ctx, 'The small numbers show the jump between neighbours.', 380); };
  game('M13', 'mslock', 'ms-num', '🔐', 'Number Lock', 'Number Patterns',
    'A number pattern follows a <b>rule</b>. Look at how you get from each number to the next: do you <b>add the same amount</b>, <b>multiply by the same amount</b>, or do the jumps themselves follow a pattern? Once you know the rule you can predict any later number.',
    'add a constant: 3, 7, 11, 15 …      multiply by a constant: 2, 6, 18, 54 …      squares: 1, 4, 9, 16 …      add the last two: 1, 1, 2, 3, 5, 8 …',
    'Write the jump between neighbours. If the jumps are equal, keep adding. If not, try multiplying or look for a pattern in the jumps.',
    'Find a pattern in a calendar, a tiled floor or house numbers on your street.',
    [ rd('First lock', 'The lock shows <b>3, 7, 11, 15, ?</b>. What number opens it?', 19, [0, 40, 1, 'next number'], 'Each number is 4 more than the last: 15 + 4 = 19.', (ctx, v) => seq(ctx, [3, 7, 11, 15], v)),
      rd('Second lock', 'The lock shows <b>2, 6, 18, 54, ?</b>. What comes next?', 162, [0, 300, 2, 'next number'], 'Each number is 3 times the last: 54 × 3 = 162.', (ctx, v) => seq(ctx, [2, 6, 18, 54], v)),
      rd('Third lock', 'The lock shows <b>1, 4, 9, 16, ?</b>. What comes next?', 25, [0, 50, 1, 'next number'], 'These are square numbers: 1², 2², 3², 4², so next is 5² = 25. The jumps are 3, 5, 7, 9.', (ctx, v) => seq(ctx, [1, 4, 9, 16], v)),
      rd('Master lock', 'The lock shows <b>1, 1, 2, 3, 5, 8, ?</b>. What comes next?', 13, [0, 30, 1, 'next number'], 'Each number is the sum of the two before it: 5 + 8 = 13.', (ctx, v) => seq(ctx, [1, 1, 2, 3, 5, 8], v)) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M14 · Ratios, rates, unit rates ================= */
  game('M14', 'msrate', 'ms-ratio', '🛒', 'Best Buy Detective', 'Ratios, Rates & Unit Rates',
    'A <b>ratio</b> compares two quantities. A <b>rate</b> compares quantities with different units, such as price and weight. A <b>unit rate</b> is the amount for <b>one</b> unit (price per kg, km per hour), and it lets you compare deals fairly.',
    'unit rate = total ÷ number of units      speed = distance ÷ time      a : b = ka : kb',
    'Divide to find the amount for one. Then compare, or multiply up.',
    'In a shop, compare two pack sizes of the same product by working out the price per kilogram or per litre.',
    [ rd('Price for one kilogram', 'A <b>5 kg</b> bag of rice costs <b>60</b>. What is the price <b>per kg</b>?', 12, [0, 30, 0.5, 'price per kg'], '60 ÷ 5 = 12 per kg.', (ctx, v) => { big(ctx, fmt(v) + ' per kg', '5 kg would cost ' + fmt(v * 5), 230); row(ctx, '🍚', 5, 350); for (let i = 0; i < 5; i++) coin(ctx, 365 + i * 52, 292, 318, i / 5, 1.5); }),
      rd('Which pack is cheaper?', 'A <b>2 kg</b> pack costs <b>26</b> and a <b>5 kg</b> pack costs <b>60</b>. What is the price per kg of the <b>cheaper</b> deal?', 12, [0, 30, 0.5, 'lower price per kg'], '26 ÷ 2 = 13 per kg and 60 ÷ 5 = 12 per kg. The 5 kg pack is cheaper at 12 per kg.', (ctx, v) => { [[2, 26, 300], [5, 60, 660]].forEach(([kg, c, x]) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 110, 150, 220, 150, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, kg + ' kg pack', x, 195, { align:'center', size:20, color:INK }); U.text(ctx, 'costs ' + c, x, 235, { align:'center', size:18, color:SOFT }); U.text(ctx, c + ' ÷ ' + kg + ' = ?', x, 275, { align:'center', size:16, color:BLU }); const a = 0.06 * Math.sin(now() * 1.8); ctx.strokeStyle = SOFT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 70 * Math.cos(a), 330 - 70 * Math.sin(a)); ctx.lineTo(x + 70 * Math.cos(a), 330 + 70 * Math.sin(a)); ctx.stroke(); ctx.fillStyle = SOFT; ctx.beginPath(); ctx.moveTo(x, 330); ctx.lineTo(x - 9, 348); ctx.lineTo(x + 9, 348); ctx.closePath(); ctx.fill(); }); note(ctx, 'your answer: ' + fmt(v) + ' per kg', 380); }),
      rd('Speed of the van', 'A delivery van travels <b>150 km</b> in <b>3 hours</b>. What is its speed in <b>km per hour</b>?', 50, [0, 100, 5, 'speed (km/h)'], '150 ÷ 3 = 50 km per hour.', (ctx, v) => { { const secs = 3, L = secs + 1.4, u = (now() + secs + 0.7) % L, d = Math.min(v * 3, 300) * Math.min(1, u / secs); U.text(ctx, '🚚', 110 + d / 300 * 700, 250, { size:44 }); dial(ctx, 880, 180, Math.min(u, secs)); } ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(110, 270); ctx.lineTo(860, 270); ctx.stroke(); U.text(ctx, '0 km', 110, 300, { size:14, color:SOFT }); U.text(ctx, '150 km', 460, 300, { align:'center', size:14, color:GRN }); note(ctx, 'in 3 hours at ' + v + ' km/h the van covers ' + v * 3 + ' km', 380, SOFT); }),
      rd('Mixing green paint', 'Green paint is made from blue and yellow in the ratio <b>2 : 3</b>. You use <b>6 litres of blue</b>. How many litres of <b>yellow</b> do you need?', 9, [0, 15, 0.5, 'yellow (litres)'], '6 is 3 times 2, so yellow is 3 times 3 = 9 litres.', (ctx, v) => { rowA(ctx, '🟦', 6, 180); rowA(ctx, '🟨', v, 260); { const a = now() * 1.5; ctx.save(); ctx.translate(872, 230); ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.clip(); for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#3a6fd8' : '#ffd24a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 34, a + k * TAU / 6, a + (k + 1) * TAU / 6); ctx.closePath(); ctx.fill(); } ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(872, 230, 34, 0, TAU); ctx.stroke(); } note(ctx, 'blue : yellow = 6 : ' + fmt(v) + '   (needs 2 : 3)', 380, SOFT); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M15 · Proportional relationships and scale ================= */
  game('M15', 'msmap', 'ms-ratio', '🗺️', 'Map Scale Trek', 'Proportional Relationships & Scale',
    'Two quantities are <b>proportional</b> when one is always the same multiple of the other. A <b>scale</b> is that fixed multiple: every centimetre on a map stands for the same real distance. To scale up or down, multiply every part by the same number.',
    'real distance = map distance × scale      y = kx      a/b = c/d',
    'Find the multiplier for one unit, then multiply.',
    'Open a map, find its scale bar and work out a real distance you know.',
    [ rd('Plan the trek', 'On the map, <b>1 cm stands for 5 km</b>. The trail measures <b>7 cm</b> on the map. How long is the real trail?', 35, [0, 60, 1, 'real distance (km)'], '7 × 5 = 35 km.', (ctx, v) => { ctx.strokeStyle = GRN; ctx.lineWidth = 6; ctx.setLineDash([14, 8]); ctx.lineDashOffset = -now() * 30; ctx.beginPath(); ctx.moveTo(130, 300); ctx.quadraticCurveTo(300, 150, 480, 260); ctx.quadraticCurveTo(650, 360, 830, 200); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0; { const q = (a, b, c, s) => (1 - s) * (1 - s) * a + 2 * (1 - s) * s * b + s * s * c, u = (now() / 6) % 1 * 2, s1 = u % 1, P = u < 1 ? [q(130, 300, 480, s1), q(300, 150, 260, s1)] : [q(480, 650, 830, s1), q(260, 360, 200, s1)]; ctx.fillStyle = ORG; ctx.beginPath(); ctx.arc(P[0], P[1], 8, 0, TAU); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); } U.text(ctx, '⛺', 105, 310, { size:30 }); U.text(ctx, '🏔️', 820, 195, { size:30 }); U.text(ctx, '7 cm on the map   ·   1 cm = 5 km', 480, 120, { align:'center', size:18, color:INK }); note(ctx, 'your answer: ' + v + ' km', 400); }),
      rd('Model bus', 'A model is built at a scale of <b>1 : 50</b>. The real bus is <b>10 m (1000 cm)</b> long. How long is the model in <b>centimetres</b>?', 20, [0, 50, 1, 'model length (cm)'], '1000 cm ÷ 50 = 20 cm.', (ctx, v) => { U.text(ctx, '🚌', 220, 260, { size:120 }); U.text(ctx, '🚌', 620, 255, { size:20 + v * 2 }); ctx.strokeStyle = 'rgba(0,0,0,.2)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(360, 362); ctx.lineTo(600, 362); ctx.stroke(); for (let k = 0; k < 5; k++) { const f = (k / 5 + now() / 2.5) % 1; ctx.fillStyle = ORG; ctx.beginPath(); ctx.arc(360 + 240 * f, 362, 10 - 8 * f, 0, TAU); ctx.fill(); } U.text(ctx, 'real: 1000 cm', 280, 330, { align:'center', size:16, color:SOFT }); U.text(ctx, 'model: ' + v + ' cm', 660, 330, { align:'center', size:16, color:ORG }); note(ctx, 'model × 50 = ' + v * 50 + ' cm', 400, SOFT); }),
      rd('More lemonade', 'A recipe uses <b>3 lemons</b> for <b>2 litres</b> of lemonade. How many lemons do you need for <b>8 litres</b>?', 12, [0, 20, 1, 'lemons'], '8 litres is 4 times 2 litres, so 4 × 3 = 12 lemons.', (ctx, v) => { rowA(ctx, '🍋', v, 190); { const m = Math.min(Math.round(v), 12), x0 = 480 - m * 26; for (let k = 0; k < m; k++) { const f = (now() / 1.4 + k * 0.37) % 1; ctx.fillStyle = 'rgba(230,190,30,' + (1 - f) + ')'; ctx.beginPath(); ctx.arc(x0 + k * 52 + 15, 205 + (v > 12 && k < v - 12 ? 44 : 0) + 60 * f * f, 4, 0, TAU); ctx.fill(); }
          ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.fillStyle = 'rgba(255,236,140,.75)'; ctx.beginPath(); ctx.moveTo(840, 300); ctx.lineTo(845, 360); ctx.lineTo(895, 360); ctx.lineTo(900, 300); ctx.stroke(); ctx.fillRect(844, 318, 52, 41); for (let k = 0; k < 4; k++) { const f = (now() / 2 + k / 4) % 1; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(855 + k * 10, 356 - 36 * f, 3, 0, TAU); ctx.fill(); } } note(ctx, v + ' lemons for 8 litres   (3 lemons for every 2 litres)', 380); }),
      rd('Notebook order', '<b>6 notebooks</b> cost <b>90</b>. At the same price, what do <b>10 notebooks</b> cost?', 150, [0, 300, 5, 'cost of 10'], 'One notebook costs 90 ÷ 6 = 15. Ten cost 10 × 15 = 150.', (ctx, v) => { rowA(ctx, '📓', 10, 190); big(ctx, fmt(v), 'that is ' + fmt(v / 10) + ' each', 330); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M16 · Percentages, discount, interest ================= */
  const pbar = (ctx, f, lab) => { fillA(ctx, f, 300, ORG); for (let i = 0; i <= 4; i++) U.text(ctx, i * 25 + '%', 160 + i * 160, 350, { align:'center', size:13, color:SOFT }); U.text(ctx, lab, 480, 260, { align:'center', size:20, color:INK }); };
  game('M16', 'mssale', 'ms-ratio', '🏷️', 'Sale Spotter', 'Percentages, Discount & Interest',
    '<b>Percent</b> means "out of 100". To find a percentage of an amount, multiply by the percent and divide by 100. A <b>discount</b> is a percentage taken off a price. <b>Simple interest</b> is a percentage of the starting amount, earned or paid every year.',
    'part = percent × whole ÷ 100      sale price = price − discount      simple interest = principal × rate × years ÷ 100',
    '10% is one tenth. Build other percentages from it: 20% is double, 5% is half, 25% is a quarter of the whole.',
    'Find a sale sign and work out the price you would really pay.',
    [ rd('Twenty per cent off', 'A school bag costs <b>250</b>. The shop gives <b>20% off</b>. What is the <b>sale price</b>?', 200, [0, 250, 5, 'sale price', 250], '20% of 250 is 50. 250 − 50 = 200.', (ctx, v) => pbar(ctx, v / 250, 'you pay ' + v + ' of 250  =  ' + fmt(v / 250 * 100) + '% of the price')),
      rd('Two offers', 'Shop A sells a phone for <b>400 with 25% off</b>. Shop B sells it for <b>320</b>. What is the <b>lower price</b>?', 300, [200, 400, 5, 'lower price', 400], 'Shop A: 25% of 400 is 100, so the price is 300. That beats 320.', (ctx, v) => { [['Shop A', '400, 25% off', 300], ['Shop B', '320, no discount', 660]].forEach(([n, t, x]) => { ctx.fillStyle = '#fff'; U.rr(ctx, x - 120, 150, 240, 130, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, n, x, 200, { align:'center', size:22, color:INK }); U.text(ctx, t, x, 240, { align:'center', size:17, color:SOFT }); const a = 0.25 * Math.sin(now() * 2.2 + x), hx = x + 100, hy = 150; ctx.strokeStyle = SOFT; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 30 * Math.sin(a), hy + 30 * Math.cos(a)); ctx.stroke(); ctx.save(); ctx.translate(hx + 30 * Math.sin(a), hy + 30 * Math.cos(a)); ctx.rotate(-a); ctx.fillStyle = '#ffd24a'; U.rr(ctx, -12, 0, 24, 30, 5); ctx.fill(); ctx.strokeStyle = '#a8742a'; ctx.stroke(); ctx.restore(); }); note(ctx, 'your answer: ' + v, 380); }),
      rd('Test score', 'You scored <b>18 out of 24</b> in a test. What is that as a <b>percentage</b>?', 75, [0, 100, 1, 'per cent'], '18 ÷ 24 = 0.75, which is 75%.', (ctx, v) => pbar(ctx, v / 100, v + '% of 24 marks = ' + fmt(v / 100 * 24) + ' marks   (you scored 18)')),
      rd('Savings interest', 'You put <b>1000</b> in a savings account that pays <b>5% simple interest each year</b>. How much <b>interest</b> do you earn in <b>3 years</b>?', 150, [0, 300, 10, 'interest'], '5% of 1000 is 50 each year. 3 × 50 = 150.', (ctx, v) => { [1, 2, 3].forEach(y => { ctx.fillStyle = BLU; ctx.fillRect(250 + y * 110, 320 - 150, 70, 150); ctx.fillStyle = ORG; const h = v / 3 * y / 1000 * 150 * 3; ctx.fillRect(250 + y * 110, 170 - h, 70, h); { const f = (now() / 1.8 + y / 3) % 1, yy = 170 - (h + 24) * f; if (yy > 116) { ctx.globalAlpha = 1 - f; ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(285 + y * 110, yy, 7, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; } } U.text(ctx, 'year ' + y, 285 + y * 110, 345, { align:'center', size:14, color:SOFT }); }); note(ctx, 'interest after 3 years: ' + v + '   ·   each year: ' + fmt(v / 3), 400); }) ],
    (ctx, v) => big(ctx, fmt(v)));

  /* ================= M17 · Inverse proportion ================= */
  // water falling from every tap in the row drawn by row(ctx, '🚰', n, 180): more taps, more streams
  const taps = (ctx, n) => { { const t = now(); ctx.fillStyle = 'rgba(58,111,216,.25)'; ctx.beginPath(); ctx.moveTo(150, 350); for (let x = 150; x <= 810; x += 10) ctx.lineTo(x, 300 + 4 * Math.sin(x / 40 - t * 2)); ctx.lineTo(810, 350); ctx.closePath(); ctx.fill(); }
    n = Math.max(0, Math.min(24, Math.round(n))); const x0 = 480 - Math.min(n, 12) * 26; for (let c = 0; c < Math.min(n, 12); c++) { const y0 = 180 + (c < n - 12 ? 44 : 0) + 6; for (let k = 0; k < 3; k++) { const f = (now() / 0.9 + k / 3 + c * 0.13) % 1; ctx.fillStyle = 'rgba(58,111,216,' + (0.9 - 0.6 * f) + ')'; ctx.beginPath(); ctx.ellipse(x0 + c * 52 + 8, y0 + 100 * f, 3, 5, 0, 0, TAU); ctx.fill(); } } };
  game('M17', 'mspump', 'ms-ratio', '🚰', 'Pump Squad', 'Inverse Proportion',
    'In <b>inverse proportion</b>, when one quantity doubles the other <b>halves</b>, so their <b>product stays the same</b>. More pumps take less time; a faster vehicle takes less time for the same distance.',
    'x × y = constant      pumps × hours = total pump-hours      speed × time = distance',
    'First find the total job: multiply the two starting numbers. Then divide that total by the new number.',
    'If 2 people take 6 hours to paint a room, how long would 3 people take? Check with the product rule.',
    [ rd('Double the pumps', '<b>4 pumps</b> empty a flooded basement in <b>6 hours</b>. How long do <b>8 pumps</b> take?', 3, [0, 12, 0.5, 'hours'], 'The job is 4 × 6 = 24 pump-hours. 24 ÷ 8 = 3 hours.', (ctx, v) => { row(ctx, '🚰', 8, 180); taps(ctx, 8); note(ctx, '8 pumps × ' + fmt(v) + ' hours = ' + fmt(8 * v) + ' pump-hours   (job needs 24)', 380, SOFT); }),
      rd('Beat the storm', 'The same basement (24 pump-hours of work) must be empty in <b>2 hours</b>. How many pumps do you need?', 12, [0, 20, 1, 'pumps'], '24 ÷ 2 = 12 pumps.', (ctx, v) => { row(ctx, '🚰', v, 180); taps(ctx, v); note(ctx, v + ' pumps × 2 hours = ' + v * 2 + ' pump-hours   (job needs 24)', 380, SOFT); }),
      rd('Faster bus', 'At <b>60 km/h</b> a journey takes <b>4 hours</b>. How long does it take at <b>80 km/h</b>?', 3, [0, 8, 0.25, 'hours'], 'Distance = 60 × 4 = 240 km. 240 ÷ 80 = 3 hours.', (ctx, v) => { { const L = v + 1.4, u = (now() + v + 0.7) % L, d = Math.min(80 * Math.min(u, v), 300); U.text(ctx, '🚌', 110 + d / 300 * 700, 250, { size:44 }); dial(ctx, 880, 180, u); } ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(110, 270); ctx.lineTo(860, 270); ctx.stroke(); U.text(ctx, '240 km', 110 + 240 / 300 * 700, 300, { align:'center', size:14, color:GRN }); note(ctx, '80 km/h × ' + fmt(v) + ' h = ' + fmt(80 * v) + ' km', 380, SOFT); }),
      rd('More workers', '<b>6 workers</b> build a wall in <b>10 days</b>. How many days do <b>15 workers</b> need?', 4, [0, 12, 1, 'days'], 'The job is 6 × 10 = 60 worker-days. 60 ÷ 15 = 4 days.', (ctx, v) => { rowA(ctx, '👷', 15, 170); note(ctx, '15 workers × ' + v + ' days = ' + 15 * v + ' worker-days   (job needs 60)', 380, SOFT); }) ],
    (ctx, v) => big(ctx, fmt(v)));
})();
