/* ================= HIGH SCHOOL · Physics · Banked turns (syllabus topic H67) =================
   An airliner seen from behind banking in a turn: the lift N, perpendicular to the wings, splits into
   N cos θ (holding up mg) and N sin θ (towards the centre of the turn), with a top-view inset of the circle.
   Later rounds: a banked race track with a car seen from behind on the slope.
   Six rounds: what gives the centripetal force, turn radius at 45° and at 10°, the no-friction bank angle,
   friction above the design speed, and the apparent weight ("g-force") at 60°. Placed in the Mechanics section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 11 · Laws of Motion · Banking and Circular Motion';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const D = Math.PI / 180;
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 4) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(16, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  const dash = (ctx, x0, y0, x1, y1, col, lw = 2) => { ctx.setLineDash([7, 6]); line(ctx, x0, y0, x1, y1, col, lw); ctx.setLineDash([]); };
  const caption = (ctx, s, x, y, align = 'left') => txt(ctx, T(s), x, y, SOFT, 15, align);
  const SKY = '#dcebfb', HULL = '#f4f6fb', EDGE = '#5d6475';

  // sky with slowly drifting clouds over the area x0…x0+w, y0…y1
  const sky = (ctx, x0, w, y0, y1) => { ctx.fillStyle = SKY; ctx.fillRect(x0, y0, w, y1 - y0); const t = now();
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, y1 - y0); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.85)';
    [[0.1, 0.25, 1], [0.55, 0.6, 0.8], [0.8, 0.2, 0.7]].forEach(([fx, fy, s], i) => { const cx = x0 + ((fx * w + t * (12 + i * 5)) % (w + 160)) - 80, cy = y0 + fy * (y1 - y0);
      ctx.beginPath(); ctx.ellipse(cx, cy, 46 * s, 14 * s, 0, 0, 7); ctx.ellipse(cx + 22 * s, cy - 10 * s, 28 * s, 14 * s, 0, 0, 7); ctx.fill(); }); ctx.restore(); };

  /* ---- an airliner seen from behind, banked th degrees (right wing down, so the turn's centre is to the right) ---- */
  // forces: o.N (length of the lift arrow, px), o.mg (length of the weight arrow), o.parts (draw N sin θ and N cos θ)
  const plane = (ctx, x, y, s, th, o = {}) => { const bob = Math.sin(now() * 1.6) * 3; y += bob;
    ctx.save(); ctx.translate(x, y); ctx.rotate(th * D); ctx.scale(s, s);
    // wings with a slight dihedral, engines below
    ctx.fillStyle = '#d5dae6'; ctx.strokeStyle = EDGE; ctx.lineWidth = 2;
    [-1, 1].forEach(k => { ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(k * 190, -10); ctx.lineTo(k * 190, -3); ctx.lineTo(0, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#b9c0d2'; ctx.beginPath(); ctx.ellipse(k * 72, 20, 15, 15, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3b3f4e'; ctx.beginPath(); ctx.arc(k * 72, 20, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#d5dae6';
      ctx.fillStyle = '#c9cfdd'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(k * 62, -46); ctx.lineTo(k * 62, -41); ctx.lineTo(0, -33); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d5dae6'; });
    // tail fin and round fuselage
    ctx.globalAlpha = 0.55; ctx.fillStyle = '#c3cadb'; ctx.beginPath(); ctx.moveTo(-7, -24); ctx.lineTo(-4, -78); ctx.lineTo(4, -78); ctx.lineTo(7, -24); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.fillStyle = HULL; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9aa3b8'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill();
    // wing-tip lights
    dot(ctx, -190, -7, '#e0453a', 4); dot(ctx, 190, -7, '#2f9e5a', 4);
    ctx.restore();
    const c = Math.cos(th * D), sn = Math.sin(th * D);
    if (o.mg) { arrow(ctx, x, y + 8, x, y + 8 + o.mg, RED, 5); txt(ctx, 'mg', x - 12, y + o.mg + 4, RED, 20, 'right'); }
    if (o.parts) { const L = o.N; dash(ctx, x, y, x + L * sn, y, VIO); dash(ctx, x + L * sn, y, x + L * sn, y - L * c, '#c7cbe0', 1.5);
      arrow(ctx, x, y, x + L * sn, y, VIO, 4); arrow(ctx, x, y, x, y - L * c, GRN, 4);
      txt(ctx, 'N sin θ', x + L * sn + 10, y + (th < 20 ? -14 : 26), VIO, 18); txt(ctx, 'N cos θ', x - 12, y - L * c + 6, GRN, 18, 'right'); }
    if (o.N) { arrow(ctx, x, y, x + o.N * sn, y - o.N * c, BLU, 5); txt(ctx, 'N', x + o.N * sn + 10, y - o.N * c - 4, BLU, 22); }
    if (o.arc) { ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; dash(ctx, x, y, x, y - 70, SOFT, 1.5); ctx.beginPath(); ctx.arc(x, y, 58, -Math.PI / 2, -Math.PI / 2 + th * D); ctx.stroke(); txt(ctx, 'θ', x + 18, y - 64, SOFT, 18); }
    dot(ctx, x, y, INK, 4); };

  /* ---- top view of the circular path: centre (x, y), drawn radius R px; a small plane (or car) goes round clockwise ---- */
  const top = (ctx, x, y, R, car) => { const R0 = Math.max(R, 4);
    ctx.fillStyle = '#fff'; U.rr(ctx, x - 150, y - 150, 300, 300, 14); ctx.fill(); ctx.strokeStyle = '#c7cbe0'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(x - 148, y - 148, 296, 296); ctx.clip();
    if (car) { ctx.strokeStyle = '#c9cdd8'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(x, y, R0, 0, 7); ctx.stroke(); }
    ctx.strokeStyle = car ? '#fff' : '#9aa0bd'; ctx.lineWidth = 2; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.arc(x, y, R0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    dot(ctx, x, y, INK, 5); line(ctx, x, y, x - R0, y, '#c7cbe0', 1.5);
    // speed on screen is the same for every radius, so a wider circle takes longer
    const a = Math.PI + (now() * 70) / R0, px = x + R0 * Math.cos(a), py = y + R0 * Math.sin(a);
    ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI);
    if (car) { ctx.fillStyle = ORG; U.rr(ctx, -6, -9, 12, 18, 3); ctx.fill(); }
    else { ctx.fillStyle = '#5d6475'; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(3, -2); ctx.lineTo(12, 3); ctx.lineTo(3, 3); ctx.lineTo(2, 9); ctx.lineTo(5, 12); ctx.lineTo(-5, 12); ctx.lineTo(-2, 9); ctx.lineTo(-3, 3); ctx.lineTo(-12, 3); ctx.lineTo(-3, -2); ctx.closePath(); ctx.fill(); }
    ctx.restore(); ctx.restore(); };

  /* ---- a banked track seen from behind: the road slopes down to the right (the centre side) at th degrees ---- */
  const track = (ctx, x, y, th, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(th * D);
    ctx.fillStyle = '#e8d6b0'; ctx.fillRect(-170, 0, 340, 60); ctx.fillStyle = '#6f7484'; ctx.fillRect(-170, -8, 340, 12);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.setLineDash([14, 10]); line(ctx, -170, -2, 170, -2, '#fff', 2); ctx.setLineDash([]);
    // the car from behind, sitting on the road
    ctx.fillStyle = '#26262e'; U.rr(ctx, -62, -30, 22, 26, 4); ctx.fill(); U.rr(ctx, 40, -30, 22, 26, 4); ctx.fill();
    ctx.fillStyle = ORG; U.rr(ctx, -68, -66, 136, 42, 10); ctx.fill(); ctx.fillStyle = '#e48a3c'; U.rr(ctx, -46, -96, 92, 34, 10); ctx.fill();
    ctx.fillStyle = '#bfd8f0'; U.rr(ctx, -38, -90, 76, 22, 6); ctx.fill();
    ctx.fillStyle = '#e0453a'; U.rr(ctx, -62, -56, 20, 9, 3); ctx.fill(); U.rr(ctx, 42, -56, 20, 9, 3); ctx.fill();
    ctx.fillStyle = '#fff'; U.rr(ctx, -16, -42, 32, 11, 2); ctx.fill();
    ctx.restore();
    // a plain level reference and the angle
    if (o.arc) { dash(ctx, x - 190, y, x + 200, y, SOFT, 1.5); ctx.strokeStyle = SOFT; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 150, 0, th * D); ctx.stroke();
      txt(ctx, 'θ', x + 158 * Math.cos(th * D / 2) + 8, y + 158 * Math.sin(th * D / 2) + 8, SOFT, 20); }
    const c = Math.cos(th * D), sn = Math.sin(th * D), cx = x + 50 * sn, cy = y - 50 * c; // car's centre
    if (o.N) arrow(ctx, cx, cy, cx + o.N * sn, cy - o.N * c, BLU, 5), txt(ctx, 'N', cx + o.N * sn + 10, cy - o.N * c, BLU, 22);
    if (o.mg) arrow(ctx, cx, cy, cx, cy + o.mg, RED, 5), txt(ctx, 'mg', cx - 12, cy + o.mg - 4, RED, 20, 'right');
    dot(ctx, cx, cy, INK, 4);
    return [cx, cy, c, sn]; };

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: the banked airliner with N and mg only, and the circle seen from above
  const r1 = ctx => { sky(ctx, 10, 490, 118, 510); plane(ctx, 230, 300, 0.95, 30, { N:150, mg:110 });
    arrow(ctx, 390, 150, 470, 150, SOFT, 3); caption(ctx, 'centre of turn', 470, 140, 'right');
    caption(ctx, 'seen from behind', 20, 500); };

  // R2/R3: the plane at a fixed bank with N split into parts; the top-view circle follows the slider (radius on a fixed scale)
  const turn = (th, max, unit, bar) => (ctx, v) => { sky(ctx, 10, 560, 118, 510); plane(ctx, 250, 330, 0.95, th, { N:160, mg:160 * Math.cos(th * D), parts:true, arc:true });
    caption(ctx, 'seen from behind', 20, 500);
    txt(ctx, 'v = 100 m/s', 30, 150, INK, 20); txt(ctx, 'θ = ' + th + '°', 30, 178, INK, 20);
    const S = 130 / max; top(ctx, 760, 355, v * S, false); caption(ctx, 'top view', 620, 225);
    line(ctx, 630, 488, 630 + bar * S, 488, INK, 3); line(ctx, 630, 482, 630, 494, INK, 2); line(ctx, 630 + bar * S, 482, 630 + bar * S, 494, INK, 2);
    txt(ctx, bar + ' ' + unit, 630 + bar * S + 8, 494, INK, 15);
    txt(ctx, 'r', 760 - Math.max(v * S, 4) / 2, 345, SOFT, 16, 'center'); };
  const r2 = turn(45, 3000, 'm', 500);
  const r3 = turn(10, 10, 'km', 2);

  // R4: the race track; the slope follows the slider, with a top view of the 40 m curve
  const r4 = (ctx, v) => { const th = Math.max(0, Math.min(80, v)); ctx.fillStyle = SKY; ctx.fillRect(10, 118, 560, 392);
    track(ctx, 280, 330, th, { N:130, mg:110, arc:true }); caption(ctx, 'seen from behind', 20, 500);
    txt(ctx, 'v = 20 m/s', 30, 150, INK, 20); txt(ctx, 'r = 40 m', 30, 178, INK, 20);
    arrow(ctx, 460, 150, 540, 150, SOFT, 3); caption(ctx, 'centre of turn', 540, 140, 'right');
    top(ctx, 760, 355, 90, true); caption(ctx, 'top view', 620, 225); txt(ctx, 'r = 40 m', 760 - 45, 345, SOFT, 15, 'center'); };

  // R5: the same 45° track; the car goes faster, the extra force is a question mark along the slope
  const r5 = ctx => { sky(ctx, 10, 490, 118, 510);   // clouds drift by; neutral motion that says nothing about the friction
    const [cx, cy, c, sn] = track(ctx, 250, 340, 45, { N:120, mg:100, arc:true });
    // a dashed line along the slope through the tyres, with a question mark at each end
    const px = 250, py = 340 - 6; dash(ctx, px - 150 * c, py - 150 * sn, px + 150 * c, py + 150 * sn, VIO, 2);
    txt(ctx, '?', px + 160 * c + 6, py + 160 * sn + 4, VIO, 34); txt(ctx, '?', px - 160 * c - 22, py - 160 * sn + 4, VIO, 34);
    arrow(ctx, 390, 150, 470, 150, SOFT, 3); caption(ctx, 'centre of turn', 470, 140, 'right');
    txt(ctx, 'v > 20 m/s', 30, 150, INK, 20); caption(ctx, 'seen from behind', 20, 500); };

  // R6: a 60° bank; the lift arrow's length follows the slider (in units of mg)
  const r6 = (ctx, v) => { const n = Math.max(0, Math.min(4, v)), U1 = 55; sky(ctx, 10, 640, 118, 510);
    plane(ctx, 260, 360, 0.85, 60, { N:n * U1, mg:U1, arc:true }); caption(ctx, 'seen from behind', 20, 500);
    txt(ctx, 'θ = 60°', 30, 150, INK, 20); txt(ctx, T('level turn'), 30, 178, INK, 20);
    // a scale for the arrows: one mg
    line(ctx, 470, 470, 470 + U1, 470, RED, 4); txt(ctx, '= mg', 470 + U1 + 8, 476, RED, 16); };

  /* ================= H67 · Banked turns ================= */
  G('mech')('H67', 'hsbank', '✈️', 'Banked Turn', 'Banking: tan θ = v²/(rg)',
    'To turn, a plane or car needs a <b>centripetal force mv²/r</b> towards the centre. A plane gets it by <b>banking</b>: the lift N acts perpendicular to the wings, so tilting the wings tilts N. Its vertical part <b>N cos θ = mg</b> holds up the weight and its horizontal part <b>N sin θ = mv²/r</b> bends the path. Dividing the two gives <b>tan θ = v²/(rg)</b>, so a faster turn needs a steeper bank or a wider circle, <b>r = v²/(g tan θ)</b>. Race tracks and highways are banked the same way so that at the design speed no friction is needed. Faster than that, friction must act <b>down the slope</b>; slower, up the slope. Because N = mg/cos θ is bigger than mg, riders feel heavier in a steep turn.',
    'N cos θ = mg      N sin θ = mv²/r      tan θ = v²/(rg)      r = v²/(g tan θ)      apparent weight: N = mg/cos θ',
    'Resolve N into a vertical part N cos θ that balances mg and a horizontal part N sin θ that gives mv²/r. Dividing them gives tan θ = v²/(rg): square the speed, then divide by g tan θ for the radius, or by rg for tan θ.',
    'Ride a bicycle round a corner, first slowly and then faster: you lean in more for the faster or tighter turn, just as tan θ = v²/(rg) says.',
    [ chp('What bends the path?', 'An airliner banks to turn. It does not slip sideways, and no friction acts on it. Which force provides the <b>centripetal force</b> that bends its path into a circle?', ['Horizontal part of the lift, N sin θ', 'The weight, mg', 'The engine thrust', 'Vertical part of the lift, N cos θ'], 1,
        'The lift N acts perpendicular to the wings, so in a bank it tilts. Its vertical part N cos θ balances the weight mg, and its horizontal part N sin θ points to the centre and supplies mv²/r.', r1),
      pic('Steep bank', 'An airliner flies at <b>100 m/s</b> (360 km/h) in a level turn banked at <b>45°</b> (tan 45° = 1). Set the radius of its turn, <b>r = v²/(g tan θ)</b>.', 1000, [0, 3000, 50, 'turn radius (m)'],
        'r = v²/(g tan θ) = 100² ÷ (10 × 1) = 10000 ÷ 10 = 1000 m. A steeper bank gives a bigger N sin θ and so a tighter turn.', r2),
      pic('Gentle bank', 'Passenger jets usually bank gently. The same plane at <b>100 m/s</b> banks at only <b>10°</b>. Using <b>g = 9.8 m/s²</b> and <b>tan 10° ≈ 0.176</b>, set the turn radius in km.', 5.8, [0, 10, 0.1, 'turn radius (km)'],
        'r = 100² ÷ (9.8 × 0.176) = 10000 ÷ 1.725 ≈ 5800 m ≈ 5.8 km. A gentle bank makes a wide, comfortable turn.', r3),
      pic('Race track', 'A race track curve has radius <b>40 m</b>. It is banked so that a car at <b>20 m/s</b> needs no friction at all. Set the bank angle, using <b>tan θ = v²/(rg)</b>.', 45, [0, 80, 1, 'bank angle (°)'],
        'tan θ = 20² ÷ (40 × 10) = 400 ÷ 400 = 1, so θ = 45°. At this design speed the push N of the road alone holds the car up and turns it.', r4),
      chp('Too fast', 'On that <b>45°</b> track a car goes round <b>faster than 20 m/s</b>. N sin θ alone is now too small to supply mv²/r. What extra force keeps the car on its circle?', ['Friction up the slope', 'Friction down the slope', 'More weight', 'No extra force is needed'], 2,
        'Faster needs more centripetal force, so the car tends to slide up and out of the bank. Friction opposes that by acting down the slope, and its horizontal part adds to N sin θ. A car slower than 20 m/s needs friction up the slope.', r5),
      pic('Feeling heavy', 'In a test flight an airliner makes a level turn banked at <b>60°</b> (cos 60° = 0.5). The vertical part of the lift still holds up the weight, <b>N cos θ = mg</b>. Set the apparent weight <b>N</b> in units of mg (the "g-force").', 2, [0, 4, 0.1, 'apparent weight (g)'],
        'N = mg ÷ cos 60° = mg ÷ 0.5 = 2 mg, so everyone on board feels twice as heavy: 2 g. Airliners stay below about 30° of bank to keep this small.', r6) ]);
})();
