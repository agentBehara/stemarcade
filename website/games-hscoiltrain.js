/* ================= HIGH SCHOOL · Physics: the coil train (syllabus topic H80) =================
   An "electromagnetic train": a cell with a strong disc magnet on each end runs inside a long coil of bare copper wire.
   The magnets touch the coil, so current flows only in the turns between them; that short section is a solenoid whose
   field pushes one magnet and pulls the other, and the train carries its own field along with it.
   Eight rounds: turns per metre n = 1/d, why the wire is bare, the section's current I = V/R, the right-hand grip rule,
   the field B = μ₀nI, why like poles face outward, what flipping the cell does, and the train's speed.
   Motion runs on the shared clock ANIM_NOW(); it is complete at time 0 and never depends on whether the answer is right. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'High School Physics · Magnetic Effects of Current · Coil Train';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, COPPER = '#b8783e', COPPER_B = '#e0a35a', HOT = '#ffb534', FIELD = '#7b5cff';
  const smooth = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const head = (ctx, x, y, a, col, h = 9) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + h * Math.cos(a), y + h * Math.sin(a));
    ctx.lineTo(x - h * Math.cos(a - 0.5), y - h * Math.sin(a - 0.5)); ctx.lineTo(x - h * Math.cos(a + 0.5), y - h * Math.sin(a + 0.5)); ctx.closePath(); ctx.fill(); };
  // a word under the picture with a thin leader line up to the part it names
  const tag = (ctx, key, px, py, lx, ly, align = 'center') => { line(ctx, px, py, lx, ly - 15, '#8a8fa8', 1.5); dot(ctx, px, py, '#8a8fa8', 2.5); txt(ctx, T(key), lx, ly, '#4a4f63', 14, align); };
  const data = (ctx, list, x = 40, y = 140) => list.forEach((s, i) => txt(ctx, s, x, y + i * 27, VIO, 19));

  /* ---- the coil and the train, side view ----
     box: x0…x1 coil ends, cy axis height, s scale.  o.pos: train centre (default: the train slides along, looping, fading in
     and out at the coil ends).  o.plusLeft: the cell's + end on the left (default) or on the right (flipped).
     o.arrows: field-direction arrows that move (else plain, still field lines).  o.dots: 'flow' current dots, 'glow' a slow
     pulse with no direction.  o.cur: how fast the current dots travel.  o.fieldK 0…1: how strong the field lines look.
     o.poles: show N/S on the magnets.  o.labels: name the parts.  o.clip: [x, y, w, h] keeps everything off the badge/options.
     Geometry of the helix: a turn's front strand runs from the top down to the bottom while x grows by half a pitch, the back
     strand climbs again. With + on the left, conventional current runs left → right along the helix, i.e. DOWN the front of
     each turn, so by the right-hand grip rule the field inside points to the RIGHT. */
  const PIC = { x0:40, x1:920, cy:300, s:1, clip:[0, 192, 960, 328] }, CHO = { x0:30, x1:490, cy:290, s:0.9, clip:[0, 150, 505, 370] };
  const travel = (b, Hh, per = 9, u0 = 0.4) => { const u = (u0 + now() / per) % 1, a = b.x0 + Hh + 6, c = b.x1 - Hh - 6;
    return { pos:a + u * (c - a), alpha:smooth(u / 0.08) * smooth((1 - u) / 0.08) }; };
  const scene = (ctx, b, o = {}) => { const t = now(), s = b.s, R = 50 * s, p = 13 * s, bl = 140 * s, br = R - 15 * s, mw = 22 * s, mr = R - 4 * s, Hh = bl / 2 + mw, cy = b.cy;
    const tr = o.pos != null ? { pos:o.pos, alpha:1 } : travel(b, Hh, o.per, o.u0), pos = tr.pos, al = tr.alpha, xl = pos - Hh, xr = pos + Hh;
    const plusLeft = o.plusLeft !== false, dir = plusLeft ? 1 : -1, fk = o.fieldK != null ? o.fieldK : 1;
    ctx.save(); const c = o.clip || b.clip; ctx.beginPath(); ctx.rect(c[0], c[1], c[2], c[3]); ctx.clip();
    const nT = Math.floor((b.x1 - b.x0) / p), P = (x, th) => [x + p * th / TAU, cy - R * Math.cos(th)];
    const inSec = x => x + p / 2 > xl + 2 && x + p / 2 < xr - 2;
    // all the half-turns of one kind (lit or not) go into a single path, stroked once
    const strands = (th0, lit, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
      for (let i = 0; i < nT; i++) { const x = b.x0 + i * p; if (inSec(x) !== lit) continue; for (let k = 0; k <= 8; k++) { const q = P(x, th0 + Math.PI * k / 8); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } }
      ctx.stroke(); };
    // back halves of the turns
    strands(Math.PI, false, 'rgba(184,120,62,.45)', 2.2 * s); strands(Math.PI, true, 'rgba(224,150,60,' + (0.35 + 0.4 * al).toFixed(2) + ')', 2.2 * s);
    // the section's field: four loops through the section, closing round the outside (they travel with the train)
    const loops = [[cy - 0.42 * R, cy - R - 18 * s], [cy - 0.14 * R, cy - R - 44 * s], [cy + 0.42 * R, cy + R + 18 * s], [cy + 0.14 * R, cy + R + 44 * s]];
    const fa = al * (0.2 + 0.8 * fk);
    ctx.save(); ctx.globalAlpha = fa; loops.forEach(([yk, yt], j) => { const yc = yk + (yt - yk) / 0.75, ax = (j % 2 ? 62 : 38) * s;
      ctx.strokeStyle = FIELD; ctx.lineWidth = 2; if (o.arrows) { ctx.setLineDash([12, 7]); ctx.lineDashOffset = -dir * t * 24; }
      ctx.beginPath(); ctx.moveTo(xr, yk); ctx.bezierCurveTo(xr + ax, yc, xl - ax, yc, xl, yk); ctx.stroke(); ctx.setLineDash([]);
      if (o.arrows) head(ctx, pos - dir * 4, yt, dir > 0 ? Math.PI : 0, FIELD, 8); });
    ctx.restore();
    // the train: magnet, cell, magnet
    ctx.save(); ctx.globalAlpha = al;
    const bx = pos - bl / 2; ctx.fillStyle = '#33405a'; U.rr(ctx, bx, cy - br, bl, 2 * br, 8 * s); ctx.fill();
    const glow = 0.16 + 0.16 * (0.5 - 0.5 * Math.cos(TAU * t / 4));       // the cell's chemistry: a slow, soft glow
    const gr = ctx.createLinearGradient(bx, 0, bx + bl, 0); gr.addColorStop(0, 'rgba(110,220,150,' + glow.toFixed(3) + ')'); gr.addColorStop(0.5, 'rgba(150,240,190,' + (glow * 1.6).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(110,220,150,' + glow.toFixed(3) + ')');
    ctx.fillStyle = gr; U.rr(ctx, bx + 8 * s, cy - br + 7 * s, bl - 16 * s, 2 * br - 14 * s, 6 * s); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(bx + 4, cy - br + 3, bl - 8, 5 * s);
    txt(ctx, '+', plusLeft ? bx + 16 * s : bx + bl - 16 * s, cy + 7 * s, '#fff', 20 * s, 'center'); txt(ctx, '−', plusLeft ? bx + bl - 16 * s : bx + 16 * s, cy + 7 * s, '#fff', 20 * s, 'center');
    // the magnets have like poles outward (S at both ends), touching the coil
    [[bx - mw, -1], [bx + bl, 1]].forEach(([mx, side]) => { const out = side < 0 ? mx : mx + mw / 2, inn = side < 0 ? mx + mw / 2 : mx;
      if (o.poles) { ctx.fillStyle = '#4d6fc4'; ctx.fillRect(out, cy - mr, mw / 2, 2 * mr); ctx.fillStyle = '#cf5a52'; ctx.fillRect(inn, cy - mr, mw / 2, 2 * mr);
        txt(ctx, 'S', out + mw / 4, cy + 5 * s, '#fff', 12 * s, 'center'); txt(ctx, 'N', inn + mw / 4, cy + 5 * s, '#fff', 12 * s, 'center'); }
      else { ctx.fillStyle = '#b9c0cd'; ctx.fillRect(mx, cy - mr, mw, 2 * mr); }
      ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2; ctx.strokeRect(mx, cy - mr, mw, 2 * mr); });
    ctx.restore();
    // the field inside the section, faint over the train
    ctx.save(); ctx.globalAlpha = fa * 0.75; loops.forEach(([yk]) => { ctx.strokeStyle = FIELD; ctx.lineWidth = 2; if (o.arrows) { ctx.setLineDash([12, 7]); ctx.lineDashOffset = -dir * t * 24; }
      line(ctx, xl, yk, xr, yk, FIELD, 2); ctx.setLineDash([]); });
    if (o.arrows) for (let j = 0; j < 3; j++) { const L = xr - xl, f = ((dir * t * 24 / L + j / 3) % 1 + 1) % 1; head(ctx, xl + f * L, cy, dir > 0 ? 0 : Math.PI, FIELD, 9); }
    ctx.restore();
    // front halves; the turns between the magnets carry the current and are lit
    const pulse = o.dots === 'glow' ? 0.5 - 0.5 * Math.cos(TAU * t / 2.5) : 0;
    ctx.save(); ctx.globalAlpha = al * (0.42 + 0.3 * pulse); strands(0, true, HOT, 6.5 * s); ctx.restore();
    strands(0, false, COPPER, 2.8 * s); strands(0, true, al > 0.5 ? '#f3b562' : COPPER, 2.8 * s);
    // current: dots run down the front of each lit turn and up the back (conventional current, + to −)
    if (o.dots !== 'glow' && o.dots !== 'none') { const ph = o.phase != null ? o.phase : t * (o.cur != null ? o.cur : 0.5);
      ctx.save(); ctx.globalAlpha = al;
      for (let i = 0; i < nT; i++) { const x = b.x0 + i * p; if (!inSec(x)) continue;
        for (let k = 0; k < 2; k++) { const f = ((dir * ph + k * 0.5 + i * 0.13) % 1 + 1) % 1, th = f * TAU, q = P(x, th), front = Math.sin(th) >= 0;
          dot(ctx, q[0], q[1], front ? '#fff6d8' : 'rgba(255,214,140,.55)', front ? 2.8 * s : 2 * s); } }
      ctx.restore(); }
    ctx.restore();
    if (o.labels !== false) { ctx.save(); ctx.globalAlpha = Math.max(0.15, al);
      tag(ctx, 'cell', pos, cy + br - 4, pos, cy + R + 32 * s); ctx.font = '800 14px Nunito, "Noto Sans", sans-serif'; const hw = ctx.measureText(T('magnet')).width / 2 + 4, mx = bx + bl + mw / 2;
      tag(ctx, 'magnet', mx, cy + mr - 4, Math.max(b.x0 + hw, Math.min(b.x1 - hw, mx)), cy + R + 56 * s); ctx.restore();
      tag(ctx, 'bare copper coil', b.x0 + 3 * p, cy + R, b.x0, cy + R + 84 * s, 'left'); }
    return { pos, xl, xr, al, R, cy }; };

  // a choice round: picture on the left, four option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o), col = on ? '#fff' : INK; txt(ctx, 'ABCD'[i], 540, y + 45, col, 20);
      // fit the option into the box: one line if it fits at 15 px or more, else two lines
      const W = 340, wd = sz => { ctx.font = '800 ' + sz + 'px Nunito, "Noto Sans", sans-serif'; return ctx.measureText(s).width; }, one = Math.min(20, Math.floor(20 * W / wd(20)));
      if (one >= 15) txt(ctx, s, 572, y + 45, col, one);
      else { const ws = s.split(' '); let best = 1, bw = 1e9; for (let k = 1; k < ws.length; k++) { ctx.font = '800 20px Nunito, "Noto Sans", sans-serif';
          const m = Math.max(ctx.measureText(ws.slice(0, k).join(' ')).width, ctx.measureText(ws.slice(k).join(' ')).width); if (m < bw) { bw = m; best = k; } }
        const sz = Math.max(11, Math.min(17, Math.floor(20 * W / bw))); txt(ctx, ws.slice(0, best).join(' '), 572, y + 33, col, sz); txt(ctx, ws.slice(best).join(' '), 572, y + 35 + sz, col, sz); } }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the coil, plus a close-up of the wire turns lying side by side
  const r1 = ctx => { scene(ctx, PIC, { arrows:true, poles:true }); data(ctx, ['d = 1.0 mm'], 40, 150);
    const x0 = 300, y = 146, r = 13; for (let k = 0; k < 9; k++) { dot(ctx, x0 + r + k * 2 * r, y, COPPER, r); dot(ctx, x0 + r + k * 2 * r - 4, y - 4, COPPER_B, 4); }
    line(ctx, x0, y - r - 8, x0 + 2 * r, y - r - 8, INK, 2); line(ctx, x0, y - r - 13, x0, y - r - 3, INK, 2); line(ctx, x0 + 2 * r, y - r - 13, x0 + 2 * r, y - r - 3, INK, 2);
    txt(ctx, 'd', x0 + r, y - r - 14, INK, 15, 'center'); };
  // R2: why bare wire: the train running, magnets touching the turns
  const r2 = ctx => scene(ctx, CHO, { arrows:true, poles:true });
  // R3: the current in the section; the dots travel faster for a larger current set on the slider
  let ph3 = 0, last3 = null;
  const r3 = (ctx, v) => { const t = now(); if (last3 != null && t >= last3) ph3 += (t - last3) * 0.16 * Math.max(0, v); last3 = t; if (t === 0) ph3 = 0;
    scene(ctx, PIC, { arrows:true, poles:true, phase:ph3 }); data(ctx, ['V = 1.5 V', 'R = 0.3 Ω']); };
  // R4: the grip rule; the train parked, the current shown going round, the field lines without any direction
  const r4 = ctx => scene(ctx, CHO, { pos:(CHO.x0 + CHO.x1) / 2, arrows:false, poles:false });
  // R5: B = μ₀nI; the field lines look stronger for a larger field on the slider
  const r5 = (ctx, v) => { scene(ctx, PIC, { arrows:true, poles:true, fieldK:Math.min(1, Math.max(0, v) / 10) }); data(ctx, ['n = 2000 /m', 'I = 2 A', 'μ₀ ≈ 1.26 × 10⁻⁶ T·m/A'], 40, 132); };
  // R6: like poles outward
  const r6 = ctx => scene(ctx, CHO, { arrows:true, poles:true });
  // R7: the train turned end to end (+ now on the right); parked, current shown only as a slow glow, no field direction
  const r7 = ctx => scene(ctx, CHO, { pos:(CHO.x0 + CHO.x1) / 2, plusLeft:false, arrows:false, poles:true, dots:'glow' });
  // R8: the train's speed over the 0.60 m coil; the velocity arrow grows with the slider
  const r8 = (ctx, v) => { const m = scene(ctx, PIC, { arrows:true, poles:true, labels:false, per:7, u0:0.35 }); data(ctx, ['L = 0.60 m', 't = 1.5 s']);
    const y = m.cy + m.R + 30, len = 20 + 220 * Math.min(1, Math.max(0, v)); ctx.save(); ctx.globalAlpha = Math.max(0.25, m.al); arrow(ctx, m.pos - len / 2, y, m.pos + len / 2, y, RED, 3.5);
    txt(ctx, 'v', m.pos - len / 2 - 14, y + 6, RED, 18, 'center'); ctx.restore();
    const yr = m.cy + m.R + 82; line(ctx, PIC.x0, yr, PIC.x1, yr, SOFT, 2);
    for (let k = 0; k <= 6; k++) { const x = PIC.x0 + k * (PIC.x1 - PIC.x0) / 6; line(ctx, x, yr - (k % 3 ? 6 : 10), x, yr + (k % 3 ? 6 : 10), SOFT, 2); }
    txt(ctx, '0', PIC.x0, yr + 32, SOFT, 16, 'center'); txt(ctx, '0.60 m', PIC.x1 - 10, yr + 32, SOFT, 16, 'center'); };

  /* ================= H80 · The coil train ================= */
  G('elec')('H80', 'hscoiltrain', '🚆', 'Coil Train', 'Electromagnetic Train: B = μ₀nI',
    'A cell with a strong disc magnet on each end runs by itself inside a long coil of <b>bare copper wire</b>. The magnets conduct and touch the coil, so current flows <b>only through the turns between them</b>. That short section is a solenoid with a field <b>B = μ₀nI</b> inside, where n is the turns per metre (n = 1/d for wire of thickness d wound tightly) and the current is <b>I = V/R</b>, limited in practice by the cell\'s internal resistance. The <b>right-hand grip rule</b> gives the field\'s direction: curl your fingers the way the current goes round and your thumb points along the field. The section\'s field pushes one magnet and pulls the other; with <b>like poles outward</b> the two forces add. As the train moves, the lit section moves with it, so it keeps going. Flip the cell and the current, the field and the motion all reverse.',
    'n = 1 ÷ d      I = V ÷ R      B = μ₀ n I      μ₀ = 4π × 10⁻⁷ ≈ 1.26 × 10⁻⁶ T·m/A      1 mT = 0.001 T      v = L ÷ t',
    'Only the turns between the magnets carry current. Change mm into m before n = 1 ÷ d, and T into mT (× 1000) at the end of B = μ₀nI. For the field\'s direction, curl your right-hand fingers along the current.',
    'Watch a coil train in a video and notice that only the turns between the magnets matter: the rest of the coil just waits for the train. Safety, if you ever see one built: neodymium magnets snap together hard and can pinch, and the shorted cell gets hot, so it is run only briefly.',
    [ pic('Turns per metre', 'The coil is wound tightly from bare copper wire <b>1.0 mm</b> thick, each turn touching the next. How many <b>turns per metre</b> does it have?', 1000, [0, 2000, 50, 'turns per metre'],
        'Each turn takes up one wire thickness along the coil, so n = 1 ÷ d = 1 ÷ 0.001 m = 1000 turns per metre.', r1),
      chp('Why bare wire?', 'The coil is made of <b>bare</b> copper wire, not the enamelled (insulated) wire used in motors. Why?', ['Bare copper is more magnetic', 'Enamel would block the magnetic field', 'The magnets must touch it to close the circuit', 'Bare wire keeps the cell cool'], 3,
        'Current reaches the coil only through the magnets, which press on the bare turns. Enamel would insulate them, so no current would flow and there would be no field. A magnetic field passes through enamel easily.', r2),
      pic('Current in the section', 'The magnets touch the coil, so the cell drives current only through the turns between them. The cell gives <b>1.5 V</b> and that section has a resistance of <b>0.3 Ω</b>. What current flows?', 5, [0, 10, 0.5, 'current (A)'],
        'I = V ÷ R = 1.5 ÷ 0.3 = 5 A. In practice the cell\'s own internal resistance keeps the current lower than this.', r3),
      chp('Grip rule', 'The cell is parked in the coil. The dots show the current going <b>down the front</b> of each lit turn and up the back. Which way does the field point <b>inside</b> the lit section?', ['To the left, along the axis', 'To the right, along the axis', 'Round the turns, with the current', 'Upward, across the coil'], 2,
        'Curl the fingers of your right hand the way the current goes: down the front of each turn and up the back. Your thumb then points to the right, so inside the section the field points to the right along the axis.', r4),
      pic('Field inside', 'The lit section has <b>n = 2000</b> turns per metre and carries <b>I = 2 A</b>. Find the field inside, <b>B = μ₀nI</b>, in mT (μ₀ ≈ 1.26 × 10⁻⁶ T·m/A), to one decimal place.', 5, [0, 10, 0.1, 'field (mT)'],
        'B = μ₀nI = 1.26 × 10⁻⁶ × 2000 × 2 ≈ 5.04 × 10⁻³ T ≈ 5.0 mT to one decimal place (with μ₀ = 4π × 10⁻⁷ it is 5.03 mT, still 5.0).', r5),
      chp('Like poles outward', 'Both magnets are fitted with <b>like poles outward</b> (here S at both ends). Why must they face this way?', ['So the field can pass through the cell', 'So the push on one magnet and the pull on the other add up', 'So the magnets grip the cell more tightly', 'It makes no difference: either way works'], 2,
        'The section\'s field pushes one end of the train and pulls the other. With like poles outward both forces point the same way and add. Turn one magnet round and its force reverses, so the two cancel and the train stays put.', r6),
      chp('Flip the cell', 'The train is turned end to end, so the cell\'s <b>+</b> end now points the other way (the magnets still have like poles outward). What does the train do?', ['It stops: the forces cancel', 'It runs the same way as before', 'It runs faster, the same way', 'It runs the other way'], 4,
        'Turning the cell round reverses the current in the section, so the section\'s field reverses. The force on each magnet reverses too, and the train runs the other way.', r7),
      pic('Train speed', 'The train runs the whole <b>0.60 m</b> length of the coil in <b>1.5 s</b>. What is its average speed?', 0.4, [0, 1, 0.05, 'speed (m/s)'],
        'v = distance ÷ time = 0.60 ÷ 1.5 = 0.4 m/s.', r8) ]);
})();
