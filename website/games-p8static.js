/* ================= MIDDLE SCHOOL · Physical science · Grade 8 chapter: Static Charge & Lightning (syllabus topic H204) =================
   The Grade 8 chapter as NCERT ("some natural phenomena") and NGSS (electric forces) teach it: charging by rubbing, like and
   unlike charges, the electroscope and earthing, how lightning forms, the flash-to-thunder distance, lightning conductors
   and lightning safety.
   Eight rounds: what moves when a balloon is rubbed, counting the extra electrons on a rod, two rubbed balloons, touching an
   electroscope, how lightning forms, how far away a strike was, the copper strip of a lightning conductor, and what to do in
   a storm in an open field.
   Animated: a balloon rubs on hair, charges jiggle on the rod, balloons and leaves sway, ice bits swirl in the cloud, thunder
   rings spread at the speed of sound (given data), charge runs down the conductor, rain falls. No flashing (the lightning
   glows slowly); nothing changes at the right value; every picture is complete at time 0. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, line } = H;
  const CH = 'Middle School Science · Grade 8 · Static Electricity';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, fr = x => x - Math.floor(x), cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const seed = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const circ = (ctx, x, y, r, fill, stroke, lw = 2) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
  const panel = (ctx, x, y, w, h, fill = '#f6f9ff') => { ctx.fillStyle = fill; U.rr(ctx, x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = '#9fb3cf'; ctx.lineWidth = 2; ctx.stroke(); };
  const given = (ctx, list, x = 40, y = 150, size = 19) => { list.forEach(g => { ctx.save(); ctx.font = '800 ' + size + 'px Nunito, "Noto Sans", sans-serif'; const w = ctx.measureText(g).width + 26; ctx.restore();
    ctx.fillStyle = '#fff'; U.rr(ctx, x, y - 22, w, 36, 18); ctx.fill(); ctx.strokeStyle = '#b9aee0'; ctx.lineWidth = 2; ctx.stroke(); U.text(ctx, g, x + 13, y + 3, { size, color:VIO }); x += w + 12; }); };

  /* ---- four-option rounds: the picture on the left (x < 505), the options on the right ---- */
  const optText = (ctx, s, x, y, w, col) => { let size = 19, rows; const fit = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; const ws = s.split(' '), r = []; let cur = '';
      ws.forEach(wd => { const c = cur ? cur + ' ' + wd : wd; if (cur && ctx.measureText(c).width > w) { r.push(cur); cur = wd; } else cur = c; }); r.push(cur); return r; };
    ctx.save(); for (; size >= 12; size--) { rows = fit(size); if (rows.length <= 2 && rows.every(r => ctx.measureText(r).width <= w)) break; } ctx.restore();
    rows.slice(0, 2).forEach((r, i) => U.text(ctx, r, x, y + (rows.length > 1 ? (i - 0.5) * (size + 3) : 0) + size * 0.35, { size, color:col })); };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      U.text(ctx, 'ABCD'[i], 540, y + 45, { size:20, color:on ? '#fff' : VIO }); optText(ctx, T(o), 572, y + 37, 344, on ? '#fff' : INK); }); };
    return r; };

  /* ---- shared drawings ---- */
  const sign = (ctx, x, y, plus, r = 11) => { circ(ctx, x, y, r, plus ? '#fde3e0' : '#dfe9ff', plus ? RED : BLU, 2); line(ctx, x - r * 0.55, y, x + r * 0.55, y, plus ? RED : BLU, 2.5); if (plus) line(ctx, x, y - r * 0.55, x, y + r * 0.55, RED, 2.5); };
  const balloon = (ctx, x, y, col, rx = 42, ry = 52) => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 7, y + ry + 8); ctx.lineTo(x, y + ry - 2); ctx.lineTo(x + 7, y + ry + 8); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x - rx * 0.35, y - ry * 0.4, rx * 0.18, ry * 0.25, -0.5, 0, TAU); ctx.fill(); ctx.restore(); };
  const cloud = (ctx, x, y, s = 1, col = '#5d6475') => { ctx.fillStyle = col; [[0, 0, 60], [55, -18, 52], [110, 0, 58], [55, 22, 50], [-45, 18, 40], [150, 22, 40]].forEach(([a, b, r]) => circ(ctx, x + a * s, y + b * s, r * s, col)); };
  const bolt = (ctx, pts, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,230,120,.55)'; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.strokeStyle = '#fff6c8'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); };
  // a vertical measuring tape with its own scale for the student's value
  const vtape = (ctx, x, yb, h, max, step, v, unit) => { ctx.fillStyle = '#fff6cf'; ctx.fillRect(x - 14, yb - h, 28, h); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(x - 14, yb - h, 28, h);
    for (let s = 0; s <= max + 1e-9; s += step) { const y = yb - h * s / max; line(ctx, x + 2, y, x + 14, y, '#8a6d00', 2); U.text(ctx, fmt(s) + (s === max ? ' ' + unit : ''), x + 20, y + 5, { size:13, color:'#5a4a00' }); }
    const L = h * cl(v, 0, max) / max; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x - 12, yb - L, 24, L); line(ctx, x - 22, yb - L, x + 14, yb - L, VIO, 4); const sh = fr(now() / 2.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x - 12, yb - L * sh, 24, 4); } };
  const tape = (ctx, x, y, w, max, step, v, unit) => { ctx.fillStyle = '#fff6cf'; ctx.fillRect(x, y - 14, w, 28); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(x, y - 14, w, 28);
    for (let s = 0; s <= max + 1e-9; s += step) { const px = x + w * s / max; line(ctx, px, y - 14, px, y - 2, '#8a6d00', 2); U.text(ctx, fmt(s) + (s === max ? ' ' + unit : ''), px, y + 30, { size:13, color:'#5a4a00', align:'center' }); }
    const L = w * cl(v, 0, max) / max; if (L > 1) { ctx.fillStyle = 'rgba(123,92,255,.35)'; ctx.fillRect(x, y - 12, L, 24); line(ctx, x + L, y - 22, x + L, y + 14, VIO, 4); const sh = fr(now() / 2.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(x + L * sh, y - 12, 4, 24); } };

  /* ---- round pictures ---- */
  // R1: a balloon rubbing back and forth on a child's hair (no charges drawn: what moves is the question)
  const r1 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now(), dx = 40 * Math.sin(t * 2.2), hx = 200, hy = 330;
    ctx.fillStyle = '#7b5cff'; U.rr(ctx, hx - 60, hy + 50, 120, 110, 30); ctx.fill(); circ(ctx, hx, hy, 58, '#a8714a');
    ctx.strokeStyle = '#2b2f3c'; ctx.lineWidth = 4; for (let i = 0; i < 14; i++) { const a = Math.PI * (1.05 + 0.9 * i / 13), r0 = 52; ctx.beginPath(); ctx.moveTo(hx + r0 * Math.cos(a), hy + r0 * Math.sin(a));
      ctx.quadraticCurveTo(hx + (r0 + 16) * Math.cos(a) + 4 * Math.sin(t * 2.2 + i), hy + (r0 + 16) * Math.sin(a), hx + (r0 + 22) * Math.cos(a + 0.08) + 6 * Math.sin(t * 2.2 + i), hy + (r0 + 22) * Math.sin(a + 0.08)); ctx.stroke(); }
    circ(ctx, hx - 20, hy + 4, 4, '#2b2f3c'); circ(ctx, hx + 20, hy + 4, 4, '#2b2f3c'); ctx.strokeStyle = '#2b2f3c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(hx, hy + 18, 14, 0.2, Math.PI - 0.2); ctx.stroke();
    balloon(ctx, hx + 96 + dx * 0.4, hy - 74 + dx * 0.25, '#e5534b', 46, 56); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx + 96 + dx * 0.4, hy - 10 + dx * 0.25); ctx.quadraticCurveTo(hx + 140, hy + 30, hx + 150, hy + 90); ctx.stroke();
    arrow(ctx, 380, 210, 440, 210, SOFT, 2); arrow(ctx, 440, 230, 380, 230, SOFT, 2); };
  // R2: a rubbed rod with + and − signs at fixed spots (14 plus, 20 minus), each jiggling a little; the student's count of extra electrons as dots
  const SIGNS = (() => { const out = [], cells = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) cells.push([r, c]);
    const order = cells.map((c, i) => [seed(i + 3), c]).sort((a, b) => a[0] - b[0]).map(a => a[1]).slice(0, 34); order.forEach(([r, c], i) => out.push([c, r, i < 14, i])); return out; })();
  const r2 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const x0 = 70, y0 = 250, t = now();
    ctx.fillStyle = '#f2e6c9'; U.rr(ctx, x0 - 20, y0 - 30, 600, 150, 40); ctx.fill(); ctx.strokeStyle = '#b79a5a'; ctx.lineWidth = 3; ctx.stroke();
    SIGNS.forEach(([c, r, plus, i]) => sign(ctx, x0 + 22 + c * 48 + 4 * Math.sin(t * 1.7 + i), y0 + 4 + r * 44 + 4 * Math.cos(t * 1.3 + i * 1.7), plus, 14));
    const n = Math.round(cl(v, 0, 12)); for (let i = 0; i < 12; i++) { const x = 90 + i * 46, y = 440; if (i < n) sign(ctx, x, y, false, 15); else circ(ctx, x, y, 15, '#fff', '#c9d3e6', 2); } };
  // R3: two rubbed balloons on threads, held from one hand, swaying gently together (their final spacing is not shown)
  const r3 = ctx => { panel(ctx, 24, 120, 476, 370); const a = 0.04 * Math.sin(now() * 1.3);
    ctx.fillStyle = '#8a5a2b'; U.rr(ctx, 120, 150, 280, 14, 6); ctx.fill();
    [180, 340].forEach(px => { const L = 190, bx = px + L * Math.sin(a), by = 164 + L * Math.cos(a); line(ctx, px, 164, bx, by, '#7f8a9e', 2); balloon(ctx, bx, by + 50, '#e5534b', 40, 50); }); };
  // R4: an electroscope: a jar, a metal rod with a cap, two thin leaves; a charged plastic rod drifts above the cap (never touching)
  const scope = (ctx, x, y, spread = 0) => { ctx.fillStyle = 'rgba(190,220,245,.45)'; U.rr(ctx, x - 90, y, 180, 190, 26); ctx.fill(); ctx.strokeStyle = '#7f9bb8'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x - 30, y - 10, 60, 22); line(ctx, x, y - 50, x, y + 110, '#b08d3a', 6); circ(ctx, x, y - 62, 18, '#d4b04a', '#9c7a1c', 2);
    [-1, 1].forEach(s => { ctx.fillStyle = '#f2c94c'; ctx.beginPath(); ctx.moveTo(x, y + 105); ctx.lineTo(x + s * (4 + spread), y + 175); ctx.lineTo(x + s * (12 + spread), y + 172); ctx.lineTo(x + s * 3, y + 105); ctx.closePath(); ctx.fill(); }); };
  const r4 = ctx => { panel(ctx, 24, 120, 476, 370); scope(ctx, 260, 270, 0); const ry = 186 + 10 * Math.sin(now() * 1.2);
    ctx.save(); ctx.translate(320, ry); ctx.rotate(-0.2); ctx.fillStyle = '#4a4f63'; U.rr(ctx, -10, -12, 170, 24, 10); ctx.fill(); ctx.restore();
    [[330, ry - 2], [354, ry - 7], [378, ry - 12]].forEach(([x, y], i) => sign(ctx, x + 2 * Math.sin(now() * 2 + i), y + 6, false, 9)); };
  // R5: a storm cloud; ice and water bits ride up and down inside it; the cloud base is negative and the ground below positive (given)
  const ICE = Array.from({ length:26 }, (_, i) => [seed(i + 40), seed(i + 90), seed(i + 7)]);
  const r5 = ctx => { panel(ctx, 24, 120, 476, 370); const t = now(); cloud(ctx, 140, 230, 1.25, '#6b7385');
    ICE.forEach(([a, b, p], i) => { const ang = t * 0.9 * (i % 2 ? 1 : -1) + p * TAU, x = 210 + 120 * a + 22 * Math.cos(ang), y = 222 + 26 * Math.sin(ang) + 10 * (b - 0.5); circ(ctx, x, y, i % 3 ? 3 : 4.5, i % 3 ? '#e8f4ff' : '#bfe0ff'); });
    for (let i = 0; i < 6; i++) sign(ctx, 140 + i * 46, 296 + 3 * Math.sin(t * 1.4 + i), false, 10);
    ctx.fillStyle = '#7cb36a'; ctx.fillRect(26, 440, 472, 48); for (let i = 0; i < 7; i++) sign(ctx, 110 + i * 50, 460, true, 10); };
  // R6: lightning at the left (a steady bolt with a slow glow), thunder rings spreading towards a listener at the given speed; the student's km on a tape
  const BOLT = [[120, 270], [100, 320], [128, 340], [104, 400], [130, 418], [112, 448]];
  const r6 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const t = now(); cloud(ctx, 70, 240, 0.8, '#6b7385'); bolt(ctx, BOLT, 0.75 + 0.25 * Math.sin(t * 1.2));
    ctx.fillStyle = '#7cb36a'; ctx.fillRect(26, 448, 672, 46); const lx = 600; ctx.fillStyle = '#3d4152'; U.rr(ctx, lx - 10, 396, 20, 52, 6); ctx.fill(); circ(ctx, lx, 384, 12, '#a8714a');
    ctx.save(); U.rr(ctx, 24, 196, 676, 300, 16); ctx.clip(); const per = 5; for (let k = 0; k < 3; k++) { const f = fr(t / per + k / 3), r = 20 + (lx - 140) * f; ctx.save(); ctx.globalAlpha = Math.min(1, (1 - f) / 0.15) * 0.6; ctx.strokeStyle = VIO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(112, 448, r, -Math.PI / 2, 0); ctx.stroke(); ctx.restore(); } ctx.restore();
    tape(ctx, 70, 470, 560, 5, 1, v, 'km'); given(ctx, ['5 s', '340 m/s', '1 km = 1000 m']); };
  // R7: a building with a lightning conductor: rod 2 m above the roof, building 45 m, earth plate 3 m down; charge dots run down the strip
  const r7 = (ctx, v) => { panel(ctx, 24, 196, 676, 300); const t = now(), gy = 400, S = 3.6, bx = 160, bw = 190, top = gy - 45 * S * 0.9;
    ctx.fillStyle = '#c9b38f'; ctx.fillRect(26, gy, 672, 94); ctx.fillStyle = '#9b8463'; for (let i = 0; i < 30; i++) circ(ctx, 40 + seed(i) * 640, gy + 12 + seed(i + 50) * 76, 2.5, '#9b8463');
    ctx.fillStyle = '#e8ecf2'; ctx.fillRect(bx, top, bw, gy - top); ctx.strokeStyle = '#7f8a9e'; ctx.lineWidth = 2; ctx.strokeRect(bx, top, bw, gy - top);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = '#9cc7e6'; ctx.fillRect(bx + 18 + c * 44, top + 16 + r * 30, 24, 16); }
    const sx = bx + bw - 14, rt = top - 2 * S * 3, pl = gy + 3 * S * 6; line(ctx, sx, rt, sx, top, '#b06a2b', 5); line(ctx, sx, top, bx + bw + 14, top, '#b06a2b', 4); line(ctx, bx + bw + 14, top, bx + bw + 14, pl, '#b06a2b', 4);
    ctx.fillStyle = '#b06a2b'; ctx.fillRect(bx + bw - 6, pl, 40, 8); ctx.beginPath(); ctx.moveTo(sx - 6, rt + 6); ctx.lineTo(sx, rt - 10); ctx.lineTo(sx + 6, rt + 6); ctx.closePath(); ctx.fill();
    const path = [[sx, rt], [sx, top], [bx + bw + 14, top], [bx + bw + 14, pl]], L = (top - rt) + 14 + (pl - top);
    for (let k = 0; k < 5; k++) { let s = fr(t / 3 + k / 5) * L, x, y; if (s < top - rt) { x = sx; y = rt + s; } else if (s < top - rt + 14) { x = sx + (s - (top - rt)); y = top; } else { x = bx + bw + 14; y = top + s - (top - rt) - 14; } circ(ctx, x, y, 4.5, '#ffd54a', '#b07a00', 1.5); }
    const lab = (s, x, y) => U.text(ctx, s, x, y, { size:15, color:INK, bg:'rgba(255,255,255,.85)' }); lab('2 m', sx + 12, rt + 10); lab('45 m', bx + 60, (top + gy) / 2 + 60); lab('3 m', bx + bw + 24, pl - 14);
    vtape(ctx, 560, 470, 250, 80, 10, v, 'm'); given(ctx, ['2 m', '45 m', '3 m']); };
  // R8: an open field in a storm: a lone tall tree, a fence, rain falling; no person drawn
  const RAIN = Array.from({ length:60 }, (_, i) => [seed(i + 200), seed(i + 300)]);
  const r8 = ctx => { panel(ctx, 24, 120, 476, 370, '#e3e8ef'); const t = now(); cloud(ctx, 90, 180, 0.9, '#6b7385'); cloud(ctx, 300, 170, 0.8, '#7a8294');
    ctx.save(); U.rr(ctx, 24, 120, 476, 370, 16); ctx.clip(); ctx.strokeStyle = 'rgba(70,110,170,.5)'; ctx.lineWidth = 2;
    RAIN.forEach(([a, b]) => { const x = 30 + a * 460, y = 200 + fr(b + t * 0.8) * 250; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 14); ctx.stroke(); }); ctx.restore();
    ctx.fillStyle = '#7cb36a'; ctx.fillRect(26, 430, 472, 58); const sw = 0.03 * Math.sin(t * 1.1);
    ctx.save(); ctx.translate(380, 432); ctx.rotate(sw); ctx.fillStyle = '#6b4a2b'; ctx.fillRect(-9, -170, 18, 170); circ(ctx, 0, -190, 48, '#4f8f4a'); circ(ctx, -32, -160, 34, '#4f8f4a'); circ(ctx, 32, -160, 34, '#4f8f4a'); ctx.restore();
    for (let i = 0; i < 6; i++) { line(ctx, 60 + i * 30, 400, 60 + i * 30, 432, '#8a6a45', 4); } line(ctx, 56, 410, 214, 410, '#8a6a45', 3); };

  /* ================= H204 · Static Charge & Lightning ================= */
  G('ms-phys')('H204', 'p8static', '⚡', 'Static Charge & Lightning', 'Charging by Rubbing, Like and Unlike Charges, Earthing and Lightning Safety',
    'Everything is made of atoms, which hold positive protons and negative electrons. Normally an object has equal numbers of both, so it is neutral. Rubbing two different materials together can leave both of them charged. These charges stay put on the object, so we call them static charges. When things are rubbed, only electrons move: the object that gains electrons becomes negative and the one that loses them becomes positive. <b>Like charges repel and unlike charges attract.</b> An electroscope shows charge: its two thin metal leaves get the same kind of charge and push apart. Connecting a charged object to the Earth lets its charge flow away; this is <b>earthing</b>. In a storm cloud, rubbing ice and water bits build up huge charges until a giant spark, lightning, jumps to the ground. Light reaches us almost at once but thunder travels at about <b>340 m/s</b>, so distance = 340 × the time gap. A lightning conductor carries a strike safely down to the Earth. Outdoors in a storm, stay low and keep away from tall, lone trees.',
    'extra electrons = electrons − protons      distance to lightning = 340 m/s × time from flash to thunder      1 km = 1000 m',
    'Electrons are the charges that move. Light from the flash is almost instant, so only the sound\'s travel time counts.',
    'Rub an inflated balloon on dry hair and hold it near small bits of paper or a thin stream of tap water. Watch them move towards the balloon. Do it on a dry day.',
    [ chp('Rubbing a balloon', 'You rub a balloon on dry hair. Afterwards the balloon is negatively charged and the hair is positively charged. What moved?',
        ['Electrons moved from hair to balloon', 'Protons moved from balloon to hair', 'Electrons moved from balloon to hair', 'Nothing moved; rubbing made new charge'], 1,
        'Only electrons move when things are rubbed. The balloon gained electrons (negative) and the hair lost the same number (positive). Charge is not made, only moved.', r1),
      pic('Count the charges', 'This rubbed rod has some <b>+</b> charges (protons) and some <b>−</b> charges (electrons). Count them. How many extra electrons does the rod have?', 6, [0, 12, 1, 'extra electrons on the rod'],
        'There are 20 electrons (−) and 14 protons (+). Extra electrons = 20 − 14 = 6, so the rod is negatively charged.', r2),
      chp('Two charged balloons', 'Two balloons are both rubbed on the same dry hair, so they get the same kind of charge. They hang side by side on threads. What do they do?',
        ['They push each other apart', 'They pull together and touch', 'They stay just as they were', 'One pulls and the other pushes'], 1,
        'Both balloons carry the same (negative) charge. Like charges repel, so the balloons swing away from each other.', r3),
      chp('Electroscope', 'A negatively charged plastic rod touches the metal cap of an electroscope. What happens to its two thin metal leaves?',
        ['They get the same charge and spread apart', 'They get opposite charges and stick together', 'They stay still, metal cannot hold charge', 'They hang down and then melt from a spark'], 1,
        'Some charge flows down the metal to both leaves. Both leaves now have negative charge, and like charges repel, so they spread apart. Touching the cap with a finger would let the charge flow to the Earth (earthing), and they would fall back.', r4),
      chp('How lightning forms', 'In a storm cloud, strong winds rub ice and water bits together. The bottom of the cloud gets a large negative charge and the ground below becomes positive. What is lightning?',
        ['A giant spark as the charges jump across', 'Two clouds cracking as they bump together', 'Sunlight trapped in the cloud breaking out', 'Raindrops burning as they fall very fast'], 1,
        'When the charges grow very large, the air can no longer hold them apart. They jump across as a giant spark: lightning. The air heats suddenly and expands with a bang: thunder.', r5),
      pic('Flash, then thunder', 'You see a lightning flash and hear its thunder <b>5 s</b> later. Light reaches you almost at once; sound travels at about <b>340 m/s</b>. How far away was the lightning, in kilometres?', 1.7, [0, 5, 0.1, 'distance to the lightning (km)'],
        'Distance = 340 m/s × 5 s = 1700 m = 1.7 km. A quick rule: about 3 s for every kilometre.', r6),
      pic('Lightning conductor', 'A lightning conductor\'s copper strip starts at a rod tip <b>2 m</b> above the roof, runs down a <b>45 m</b> tall building and ends at a metal plate <b>3 m</b> under the ground. How long is the strip, from tip to plate?', 50, [0, 80, 1, 'length of the copper strip (m)'],
        'Length = 2 + 45 + 3 = 50 m. The strip gives the charge an easy path into the Earth, so the strike does not pass through the building.', r7),
      chp('Caught in a storm', 'You are in an open field when a thunderstorm starts. There is no building or car nearby. What is the safest thing to do?',
        ['Crouch low, away from the trees', 'Shelter under the tall tree in the field', 'Lie flat on your back on the wet grass', 'Open an umbrella with a metal tip'], 1,
        'Lightning tends to strike tall objects, so a lone tree is dangerous. Crouch low with your feet together and head down, touching the ground as little as you can, until you can reach a building.', r8) ]);
})();
