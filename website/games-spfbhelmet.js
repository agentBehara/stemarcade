/* ================= HIGH SCHOOL · Real world · Sports · Helmet Impact (syllabus topic H185) =================
   Safety-focused: how padding, helmets and rules reduce the force on a player. Plain silhouettes only, no injury imagery.
   Scenes: a practice drill where a player (plain blue silhouette) drives into a padded blocking sled whose foam squashes;
   a helmet-testing rig where a test headform (bare, or wearing a helmet with a foam liner) is stopped against a steel anvil
   in slow motion, with a timer and a force–time curve traced live (lower and wider with padding); a helmet cross-section
   whose liner crushes; and "heads-up" tackling form. Every loop ends at contact and fades back, so no speed after a collision
   is ever shown. Eight rounds: momentum, speed after the hit, stopping force without and with padding, why helmets use
   crushable foam, deceleration in g, why rules ban leading with the head, and kinetic energy. Real World → Sports. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, BLU } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'Real World · Sports · American Football: Helmet Impact';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion, so every picture is complete at t = 0
  const TAU = Math.PI * 2, FONT = n => '800 ' + n + 'px Nunito, "Noto Sans", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, mod = (x, m) => ((x % m) + m) % m;
  const HAWK = '#2f6fb5', RAM = '#c2492f', EDGE = '#d4cfe6', FOAM = '#f2c14e', FOAM2 = '#d9a521', STEEL = '#6d7486', PAD = '#d9534f', GRASS = '#46a653', SKY = '#eef5ff';
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3, hd = 11) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return;
    const h = Math.min(hd, L * 0.7); line(ctx, x0, y0, x1 - h * 0.6 * Math.cos(a), y1 - h * 0.6 * Math.sin(a), col, lw);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const panel = (ctx, x, y, w, h, r = 14) => { ctx.fillStyle = 'rgba(255,255,255,.9)'; U.rr(ctx, x, y, w, h, r); ctx.fill(); ctx.strokeStyle = EDGE; ctx.lineWidth = 2; ctx.stroke(); };
  const data = (ctx, list, x, y, col = VIO, size = 18, gap = 27) => list.forEach((s, i) => txt(ctx, s, x, y + i * gap, col, size));
  const timer = (ctx, x, y, s) => { ctx.fillStyle = '#2f3445'; U.rr(ctx, x, y, 136, 30, 8); ctx.fill(); txt(ctx, s, x + 68, y + 21, '#fff', 15, 'center'); };

  /* ---- a plain player silhouette, facing right (dir 1) or left (−1); ph = running phase, lean in radians ---- */
  const player = (ctx, x, gy, col, ph = 0, run = 1, lean = 0.18, dir = 1, a = 1, headUp = true) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, gy); ctx.scale(dir, 1);
    const hip = [0, -52];
    // legs (thigh + shin), the back leg a little darker
    [-1, 1].forEach((sg, i) => { const q = sg * 0.55 * Math.sin(ph) * run, kx = hip[0] + 24 * Math.sin(q), ky = hip[1] + 24 * Math.cos(q), q2 = q - run * 0.55 * (1 + sg * Math.cos(ph)), fx = kx + 26 * Math.sin(q2), fy = ky + 26 * Math.cos(q2);
      ctx.strokeStyle = i ? col : shade(col); ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(kx, ky); ctx.lineTo(fx, Math.min(0, fy)); ctx.stroke(); });
    ctx.rotate(lean);
    // torso with shoulder pads
    ctx.fillStyle = col; U.rr(ctx, -15, -100, 30, 54, 10); ctx.fill(); ctx.fillStyle = shade(col); U.rr(ctx, -20, -102, 40, 16, 8); ctx.fill();
    // arms
    ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(4, -92); ctx.lineTo(18 + 6 * Math.sin(ph + 1) * run, -70); ctx.lineTo(26, -62 - 6 * run); ctx.stroke();
    // helmet with face mask (head up: eyes forward)
    const hy = headUp ? -116 : -108, hx = headUp ? 2 : 10; ctx.fillStyle = shade(col); ctx.beginPath(); ctx.arc(hx, hy, 14, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(hx - 8, hy - 3, 8, 3);
    ctx.strokeStyle = '#d7dbe6'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(hx + 9, hy - 6); ctx.lineTo(hx + 17, hy - 2); ctx.lineTo(hx + 17, hy + 9); ctx.lineTo(hx + 8, hy + 12); ctx.moveTo(hx + 12, hy + 3); ctx.lineTo(hx + 17, hy + 3); ctx.stroke();
    ctx.restore(); };
  const shade = c => c === HAWK ? '#1f4f86' : c === RAM ? '#8f3320' : '#4a4f63';

  /* ---- practice drill: the player runs at the padded sled; the loop stops at contact (foam squashes) and fades back ---- */
  const SLED_X = 600, GY = 440;
  const drill = (ctx, o = {}) => { const t = now(), per = 5.2, tt = mod(t, per), run = 2.3, sq = 0.6;
    const k = tt < run ? tt / run : 1, contact = tt >= run, c = contact ? ease((tt - run) / sq) : 0, a = tt < per - 0.9 ? 1 : tt < per - 0.45 ? 1 - (tt - per + 0.9) / 0.45 : (tt - per + 0.45) / 0.45;
    const startX = 150, px = (tt < per - 0.45 ? startX + (SLED_X - 46 - startX) * k + c * 10 : startX);
    ctx.fillStyle = SKY; U.rr(ctx, 20, 200, 920, GY - 200, 14); ctx.fill(); ctx.fillStyle = GRASS; ctx.fillRect(20, GY, 920, 30);
    for (let k2 = 0; k2 < 12; k2++) line(ctx, 60 + k2 * 76, GY, 60 + k2 * 76, GY + 30, 'rgba(255,255,255,.4)', 2);
    // the sled: skids, frame and a foam pad that squashes by up to 12 px
    const padW = 36 - 12 * c; ctx.fillStyle = STEEL; ctx.fillRect(SLED_X - 10, GY - 8, 150, 8); line(ctx, SLED_X + 20, GY - 8, SLED_X + 60, GY - 100, STEEL, 6); line(ctx, SLED_X + 100, GY - 8, SLED_X + 60, GY - 100, STEEL, 6);
    ctx.fillStyle = '#4a4f63'; U.rr(ctx, SLED_X - 6, GY - 140, 14, 120, 4); ctx.fill();
    ctx.fillStyle = PAD; U.rr(ctx, SLED_X - 6 - padW, GY - 138, padW, 116, 10); ctx.fill(); ctx.strokeStyle = '#a63c38'; ctx.lineWidth = 2; ctx.stroke();
    for (let j = 0; j < 5; j++) line(ctx, SLED_X - 6 - padW + 4, GY - 120 + j * 22, SLED_X - 10, GY - 120 + j * 22, 'rgba(255,255,255,.35)', 2);
    player(ctx, px, GY, HAWK, tt * 9, contact ? 0.2 : 1, 0.25, 1, clamp(a, 0, 1));
    if (o.arrow !== false && !contact && a > 0.99) { arrow(ctx, px - 10, GY - 150, px + 70, GY - 150, RAM, 4); txt(ctx, '6 m/s', px + 30, GY - 162, RAM, 15, 'center'); }
    return { px, contact, c }; };

  /* ---- helmet test rig: a headform on a carriage rides a rail and is stopped against a steel anvil ----
     dt: stopping time in s (0.01 bare, 0.03 with a helmet); the contact is shown in slow motion (×100) with a timer */
  const AX = 470, RY = 330;
  const rigTime = dt => { const appr = 1.4, stop = dt * 100, per = appr + stop + 1.6, tt = mod(now(), per);
    if (tt < appr) return { ph:0, k:tt / appr, tc:0, a:1 };
    if (tt < appr + stop) return { ph:1, k:1, tc:(tt - appr) / 100, a:1 };
    const e = tt - appr - stop; return { ph:2, k:1, tc:dt, a:e < 1 ? 1 : 1 - (e - 1) / 0.6 }; };
  const headform = (ctx, x, y, helmet, crush, a = 1) => { ctx.save(); ctx.globalAlpha = a;
    // carriage on the rail and the neck post
    ctx.fillStyle = '#4a4f63'; U.rr(ctx, x - 70, y + 48, 70, 18, 5); ctx.fill(); line(ctx, x - 34, y + 48, x - 26, y + 18, STEEL, 10);
    // the headform: a plain smooth oval (no face details)
    ctx.fillStyle = '#d8c3a5'; ctx.beginPath(); ctx.ellipse(x - 32, y, 34, 40, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a89274'; ctx.lineWidth = 2; ctx.stroke();
    if (helmet) { const liner = 14 * (1 - 0.65 * crush);
      ctx.fillStyle = FOAM; ctx.beginPath(); ctx.ellipse(x - 32 + 0.5 * (14 - liner), y, 34 + liner, 40 + liner * 0.8, 0, -1.9, 1.9); ctx.lineTo(x - 32, y + 30); ctx.lineTo(x - 32, y - 30); ctx.closePath(); ctx.fill();
      for (let j = 0; j < 7; j++) { const an = -1.5 + j * 0.5; dot(ctx, x - 32 + (34 + liner * 0.5) * Math.cos(an) + 0.5 * (14 - liner), y + (40 + liner * 0.4) * Math.sin(an), FOAM2, 2); }
      ctx.strokeStyle = HAWK; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(x - 32 + 0.5 * (14 - liner), y, 34 + liner + 4, 40 + liner * 0.8 + 4, 0, -1.9, 1.9); ctx.stroke(); }
    ctx.restore(); };
  const rig = (ctx, dt, helmet, o = {}) => { const s = rigTime(dt), gap = helmet ? 18 : 0, ex = AX - 4 - gap;  // where the front of the head stops
    panel(ctx, 20, 196, 580, 280);
    line(ctx, 40, RY + 66, AX + 60, RY + 66, '#9aa0b5', 4); for (let j = 0; j < 9; j++) line(ctx, 50 + j * 50, RY + 66, 44 + j * 50, RY + 76, '#9aa0b5', 2);
    ctx.fillStyle = '#3f4456'; U.rr(ctx, AX, RY - 70, 40, 150, 6); ctx.fill(); ctx.fillStyle = '#7d8496'; U.rr(ctx, AX + 40, RY - 90, 26, 190, 6); ctx.fill();
    const crush = s.ph === 0 ? 0 : s.ph === 1 ? ease(s.tc / dt) : 1;
    const front = s.ph === 0 ? 120 + (ex - 120) * s.k : ex + (helmet ? 9 * crush : 2 * crush);
    headform(ctx, front - (helmet ? 14 + 4 : 2), RY, helmet, crush, s.a);
    // velocity arrow: 6 m/s during the approach, shrinking to zero over the stop
    const vv = s.ph === 0 ? 6 : s.ph === 1 ? 6 * (1 - s.tc / dt) : 0; if (vv > 0.05 && s.a > 0.99) { arrow(ctx, front - 80, RY - 76, front - 80 + vv * 16, RY - 76, RAM, 4); txt(ctx, vv.toFixed(1) + ' m/s', front - 80, RY - 92, RAM, 14); }
    timer(ctx, 440, 206, 't = ' + s.tc.toFixed(3) + ' s');
    return s; };
  // force–time graph traced live: a half-sine pulse with the same area (impulse) for every stopping time
  const GX = 630, GYB = 440, GW = 280, GH = 200, FS = 200 / ((Math.PI / 2) * 3000);
  const graph = (ctx, dt, s, ghost) => { panel(ctx, 612, 206, 316, 270);
    line(ctx, GX, GYB, GX + GW, GYB, INK, 2); line(ctx, GX, GYB, GX, GYB - GH - 10, INK, 2); txt(ctx, 'F', GX - 4, GYB - GH - 16, INK, 16, 'center'); txt(ctx, 't (s)', GX + GW - 14, GYB + 34, SOFT, 13, 'center');
    const X = t => GX + t / 0.04 * GW, pk = d => (Math.PI / 2) * (5 * 6 / d) * FS;
    [0.01, 0.02, 0.03, 0.04].forEach(q => { line(ctx, X(q), GYB, X(q), GYB + 6, SOFT, 1.5); txt(ctx, String(q), X(q), GYB + 20, SOFT, 12, 'center'); });
    const curve = (d, upto, col, lw, dash) => { ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(X(0), GYB);
      for (let i = 1; i <= 60; i++) { const tt = d * i / 60; if (tt > upto + 1e-9) break; ctx.lineTo(X(tt), GYB - pk(d) * Math.sin(Math.PI * tt / d)); } ctx.stroke(); ctx.setLineDash([]); };
    if (ghost) curve(ghost, ghost, 'rgba(150,150,170,.6)', 2, [5, 5]);
    curve(dt, dt, 'rgba(194,73,47,.28)', 3);   // the whole pulse, faint, so the graph is complete at time 0; the live trace runs over it
    const upto = s.ph === 0 ? 0 : s.tc; if (upto > 0) { curve(dt, upto, RAM, 3.5); const tt = Math.min(upto, dt); dot(ctx, X(tt), GYB - pk(dt) * Math.sin(Math.PI * tt / dt), RAM, 5); } };

  // choice rounds: picture on the left (x < 505), the four options drawn as boxes on the right, long options wrap
  const wrap = (ctx, s, maxW, size) => { ctx.save(); ctx.font = FONT(size); const ws = s.split(' '), rows = []; let cur = '';
    ws.forEach(w => { const c = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(c).width > maxW) { rows.push(cur); cur = w; } else cur = c; }); rows.push(cur); ctx.restore(); return rows; };
  const fits = (ctx, rows, size, W) => { ctx.save(); ctx.font = FONT(size); const ok = rows.every(q => ctx.measureText(q).width <= W); ctx.restore(); return ok; };
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      txt(ctx, 'ABCD'[i], 542, y + 45, on ? '#fff' : VIO, 20, 'center'); const s = T(o); let size = 19, rows = wrap(ctx, s, 340, size);
      while ((rows.length > 2 || !fits(ctx, rows, size, 350)) && size > 11) { size--; rows = wrap(ctx, s, 340, size); }
      rows.slice(0, 2).forEach((q, j) => txt(ctx, q, 566, y + 37 + (j - (rows.length > 1 ? 0.5 : 0)) * (size + 4) + size * 0.35, on ? '#fff' : INK, size)); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1/R2: the player runs at the sled (the loop ends at contact, so no speed after the hit is shown)
  const r1 = ctx => { drill(ctx); data(ctx, ['m = 90 kg', 'v = 6 m/s'], 40, 150, VIO, 19); };
  const r2 = ctx => { drill(ctx); data(ctx, ['90 kg, 6 m/s', '100 kg, 0 m/s'], 40, 150, VIO, 19); txt(ctx, '100 kg', SLED_X + 60, GY - 112, '#4a4f63', 15, 'center'); };
  const r3 = ctx => { const s = rig(ctx, 0.01, false); graph(ctx, 0.01, s); data(ctx, ['m = 5 kg', 'v = 6 m/s → 0', 'Δt = 0.01 s'], 40, 140, VIO, 18, 22); };
  const r4 = ctx => { const s = rig(ctx, 0.03, true); graph(ctx, 0.03, s); data(ctx, ['m = 5 kg', 'v = 6 m/s → 0', 'Δt = 0.03 s'], 40, 140, VIO, 18, 22); };
  const r6 = ctx => { const s = rig(ctx, 0.03, true); graph(ctx, 0.03, s); data(ctx, ['v = 6 m/s → 0', 'Δt = 0.03 s', 'g = 10 m/s²'], 40, 140, VIO, 18, 22); };
  // R5: a helmet cut in half on a test plate: shell outside, foam liner inside, the liner squashing slowly and recovering between loops
  const r5 = ctx => { const t = now(), per = 4, tt = mod(t, per), c = tt < 1.2 ? ease(tt / 1.2) : tt < 2.4 ? 1 : 1 - ease((tt - 2.4) / 1.2);
    panel(ctx, 20, 120, 480, 350); const cx = 260, cy = 270 + 8 * c, R = 92;
    ctx.fillStyle = '#7d8496'; U.rr(ctx, 70, 398, 380, 24, 6); ctx.fill();
    // shell (outer) and liner (inner); the liner thins at the bottom where it meets the plate
    ctx.save(); ctx.beginPath(); ctx.rect(20, 120, 480, 278); ctx.clip();
    ctx.fillStyle = HAWK; ctx.beginPath(); ctx.ellipse(cx, cy, R + 16, R + 16 - 8 * c, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = FOAM; ctx.beginPath(); ctx.ellipse(cx, cy, R + 6, R + 6 - 8 * c, 0, 0, TAU); ctx.fill();
    for (let j = 0; j < 26; j++) { const an = j * TAU / 26; dot(ctx, cx + (R - 4) * Math.cos(an), cy + (R - 4 - 8 * c) * Math.sin(an), FOAM2, 2.2); }
    ctx.fillStyle = '#d8c3a5'; ctx.beginPath(); ctx.ellipse(cx, cy - 4 * c, R - 18, R - 18, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#a89274'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    arrow(ctx, cx, 140, cx, 176, RAM, 4); };
  // R7: "heads-up" form: the tackler approaches with the head up and the shoulder in front; the loop ends before contact
  const r7 = ctx => { const t = now(), per = 4, tt = mod(t, per), k = ease(tt / 2.6), a = tt < 3.2 ? 1 : tt < 3.6 ? 1 - (tt - 3.2) / 0.4 : (tt - 3.6) / 0.4;
    ctx.fillStyle = SKY; U.rr(ctx, 20, 150, 480, 290, 14); ctx.fill(); ctx.fillStyle = GRASS; ctx.fillRect(20, 410, 480, 30);
    const x1 = tt < 3.6 ? 90 + 150 * k : 90, x2 = tt < 3.6 ? 430 - 90 * k : 430;
    player(ctx, x1, 410, HAWK, tt * 8, 1, 0.35, 1, clamp(a, 0, 1), true); player(ctx, x2, 410, RAM, tt * 8 + 1, 1, 0.2, -1, clamp(a, 0, 1), true);
    // the eyes-forward sight line of the tackler
    if (a > 0.99) { ctx.setLineDash([4, 6]); line(ctx, x1 + 30, 296, x1 + 110, 296, 'rgba(47,111,181,.6)', 2); ctx.setLineDash([]); } };
  // R8: the player running across the field with his speed arrow; the student's energy fills a bar
  const r8 = (ctx, v) => { const t = now(), per = 4.5, tt = mod(t, per), a = tt < 3.9 ? 1 : tt < 4.2 ? 1 - (tt - 3.9) / 0.3 : (tt - 4.2) / 0.3, x = tt < 4.2 ? 100 + 120 * tt : 100;
    ctx.fillStyle = SKY; U.rr(ctx, 20, 200, 920, 240, 14); ctx.fill(); ctx.fillStyle = GRASS; ctx.fillRect(20, GY, 920, 30); for (let k2 = 0; k2 < 12; k2++) line(ctx, 60 + k2 * 76, GY, 60 + k2 * 76, GY + 30, 'rgba(255,255,255,.4)', 2);
    player(ctx, x, GY, HAWK, t * 9, 1, 0.2, 1, clamp(a, 0, 1)); if (a > 0.99) { arrow(ctx, x - 10, GY - 150, x + 70, GY - 150, RAM, 4); txt(ctx, '6 m/s', x + 30, GY - 162, RAM, 15, 'center'); }
    data(ctx, ['m = 90 kg', 'v = 6 m/s'], 40, 150, VIO, 19);
    const W = 300, bx = 600, by = 226, f = clamp(v / 3000, 0, 1); ctx.fillStyle = '#eef0f6'; U.rr(ctx, bx, by, W, 24, 8); ctx.fill();
    if (f > 0) { ctx.fillStyle = 'rgba(123,92,255,.8)'; U.rr(ctx, bx, by, Math.max(8, W * f), 24, 8); ctx.fill(); } ctx.strokeStyle = '#9aa0b5'; ctx.lineWidth = 1.5; U.rr(ctx, bx, by, W, 24, 8); ctx.stroke();
    [0, 1000, 2000, 3000].forEach(q => { line(ctx, bx + W * q / 3000, by + 24, bx + W * q / 3000, by + 31, SOFT, 1.5); txt(ctx, q + ' J', bx + W * q / 3000, by + 47, SOFT, 12, 'center'); }); };

  /* ================= H185 · Helmet Impact ================= */
  G('w-sport')('H185', 'spfbhelmet', '⛑️', 'Helmet Impact', 'Momentum and Impulse: p = mv, F = Δp ÷ Δt',
    'A moving player carries <b>momentum p = mv</b>. When two bodies collide and move off together, their total momentum stays the same. To stop a moving body, a force must act for some time: <b>F = Δp ÷ Δt</b>, so the same change in momentum spread over a <b>longer time</b> needs a <b>smaller force</b>. That is the job of padding and of a helmet\'s crushable foam liner: it squashes and makes the stop last longer, so the force on the head is lower. The deceleration a = Δv ÷ Δt is often given in g (÷ 10 here). Moving bodies also carry kinetic energy ½mv², which the padding absorbs. Safety rules such as tackling with the head up protect the brain and neck.',
    'p = mv      total p before = total p after      F = Δp ÷ Δt = m Δv ÷ Δt      a = Δv ÷ Δt      a in g = a ÷ 10      KE = ½mv²',
    'Momentum is mass × speed. After the players move together, divide the total momentum by the total mass. Force = change in momentum ÷ time; a longer stop gives a smaller force.',
    'Drop an egg-sized ball of modelling clay onto a hard floor and onto a folded towel from the same height: the towel makes the stop longer and gentler. Then catch a soft ball with stiff hands and with hands that move back as you catch: which stings less?',
    [ pic('Momentum of a runner', 'In a practice drill a <b>90 kg</b> player runs at <b>6 m/s</b>. What is his momentum?', 540, [0, 1000, 10, 'momentum (kg·m/s)'],
        'p = mv = 90 × 6 = 540 kg·m/s.', r1),
      pic('Into the sled', 'The <b>90 kg</b> player at <b>6 m/s</b> drives into a padded blocking sled of <b>100 kg</b> at rest. Just after the hit they move together. How fast do they move, to one decimal place (ignore friction)?', 2.8, [0, 6, 0.1, 'speed after (m/s)'],
        'Momentum is conserved: 90 × 6 = 540 kg·m/s before. After, (90 + 100) × v = 540, so v = 540 ÷ 190 ≈ 2.84, about 2.8 m/s.', r2),
      pic('A hard stop', 'In a helmet-testing lab a <b>5 kg</b> test headform moving at <b>6 m/s</b> hits a steel anvil with no helmet and stops in <b>0.01 s</b>. What is the average force on it?', 3000, [0, 6000, 100, 'force (N)'],
        'Δp = 5 × 6 = 30 kg·m/s. F = Δp ÷ Δt = 30 ÷ 0.01 = 3000 N.', r3),
      pic('Foam makes it gentler', 'Now the headform wears a helmet. The foam liner squashes and makes the same stop last <b>0.03 s</b>. What is the average force now (<b>5 kg</b>, <b>6 m/s</b>)?', 1000, [0, 6000, 100, 'force (N)'],
        'F = Δp ÷ Δt = 30 ÷ 0.03 = 1000 N: three times the stopping time gives one third of the force.', r4),
      chp('Why crushable foam?', 'Helmet liners are made of foam that <b>squashes</b> on impact. Why does that protect the head?',
        ['Foam makes the head lighter', 'A longer stop means a smaller force', 'Foam bounces the head back faster', 'Foam removes the momentum'], 2,
        'The momentum change is the same either way, but F = Δp ÷ Δt: squashing foam makes Δt longer, so the force on the head is smaller.', r5),
      pic('Deceleration in g', 'With the helmet the headform goes from <b>6 m/s</b> to rest in <b>0.03 s</b>. What is its average deceleration in g (1 g = 10 m/s²)?', 20, [0, 100, 1, 'deceleration (g)'],
        'a = Δv ÷ Δt = 6 ÷ 0.03 = 200 m/s², and 200 ÷ 10 = 20 g. Without the helmet (0.01 s) it would be 600 m/s², 60 g.', r6),
      chp('Heads up', 'Safety rules ban tackling by <b>leading with the head</b>; players are taught to keep the head up and hit with the shoulder. What is the main reason?',
        ['Helmets make head-first hits fully safe', 'To protect the brain and the neck', 'Head-first tackles are slower', 'It only helps the referee see'], 2,
        'With the head down, the neck takes the whole stop in a straight line and the head can be stopped very fast. Keeping the head up and using the shoulder protects the brain and the neck; no helmet makes a head-first hit safe.', r7),
      pic('Energy to absorb', 'The <b>90 kg</b> player runs at <b>6 m/s</b>. How much kinetic energy does he carry (energy that the tackle and the padding must absorb)?', 1620, [0, 3000, 10, 'energy to absorb (J)'],
        'KE = ½mv² = ½ × 90 × 6² = 45 × 36 = 1620 J.', r8) ]);
})();
