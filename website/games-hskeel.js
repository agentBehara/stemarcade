/* ================= HIGH SCHOOL · Physics · Canting keel (syllabus topic H56) =================
   A racing yacht seen from behind: wind heels it over, and swinging (canting) its heavy keel bulb
   towards the wind gives a bigger righting torque τ = m g d with lever arm d = L sin(heel + cant).
   Six rounds: which way to cant, lever arm, torque, lever arm with cant, cant needed to balance the wind,
   and the angle that gives the longest arm. Placed in the Mechanics section. g = 10 N/kg. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 11 · System of Particles & Rotational Motion · Torque';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const D = Math.PI / 180, PX = 42; // 1 m = 42 px
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 2) return; const h = Math.min(14, L * 0.6);
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.6, y1 - Math.sin(a) * h * 0.6, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };

  /* ---- the yacht, seen from behind ---- */
  // heel: degrees the boat leans away from the wind (to the right); cant: degrees the keel swings towards the wind
  // (x, y) is the keel pivot; the keel then points down and to the left at heel + cant from the vertical
  const yacht = (ctx, x, y, heel, cant, o = {}) => {
    const sea = y - 6, t = now();
    // sea
    ctx.fillStyle = 'rgba(120,170,220,.35)'; ctx.fillRect(o.x0 || 10, sea, (o.w || 480), 520 - sea);
    ctx.strokeStyle = '#6d9bd0'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const xx = (o.x0 || 10) + i / 60 * (o.w || 480); const yy = sea + Math.sin(i * 0.7 + t * 2) * 2; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
    // wind from the left
    if (!o.noWind) for (let k = 0; k < 3; k++) { const ww = ((t * 70 + k * 60) % 120); arrow(ctx, (o.x0 || 10) + 10 + ww, 110 + k * 40, (o.x0 || 10) + 60 + ww, 110 + k * 40, RED, 2.5); }
    if (!o.noWind) txt(ctx, T('wind'), (o.x0 || 10) + 14, 96, RED, 15);
    // hull, deck and mast, turned by the heel
    ctx.save(); ctx.translate(x, y); ctx.rotate(heel * D);
    ctx.fillStyle = '#f3f5fa'; ctx.strokeStyle = '#5d6475'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-95, -34); ctx.lineTo(95, -34); ctx.quadraticCurveTo(90, 8, 0, 10); ctx.quadraticCurveTo(-90, 8, -95, -34); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d8dce8'; ctx.fillRect(-30, -52, 60, 18); line(ctx, 0, -52, 0, -230, '#3b3f4e', 4);
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(4, -225); ctx.lineTo(4, -60); ctx.lineTo(70, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
    // the hull's own centre line, dashed
    if (o.centre) { ctx.setLineDash([5, 5]); line(ctx, 0, 0, 0, 4.2 * PX, '#9aa0bd', 1.5); ctx.setLineDash([]); }
    ctx.restore();
    // keel strut and bulb (drawn in world angles: heel + cant from the vertical, towards the left)
    const a = (heel + cant) * D, L = (o.L || 4) * PX, bx = x - L * Math.sin(a), by = y + L * Math.cos(a);
    line(ctx, x, y, bx, by, '#6b6f80', 7); ctx.fillStyle = '#4a4f60'; ctx.beginPath(); ctx.ellipse(bx, by, 22, 13, -a, 0, 7); ctx.fill(); dot(ctx, x, y, INK, 6);
    if (o.label) txt(ctx, T('pivot'), x + 14, y + 34, SOFT, 14);
    return [bx, by]; };
  // a vertical line under the pivot and the horizontal lever arm d to the bulb (d in metres, from the slider)
  const arm = (ctx, x, y, bx, by, d, col = BLU) => { ctx.setLineDash([5, 5]); line(ctx, x, y, x, by + 20, '#7b6aa8', 1.5); ctx.setLineDash([]);
    const xl = x - d * PX; arrow(ctx, x, by + 34, xl, by + 34, col, 2.5); arrow(ctx, xl, by + 34, x, by + 34, col, 2.5); txt(ctx, 'd', (x + xl) / 2, by + 56, col, 18, 'center');
    arrow(ctx, bx, by + 12, bx, by + 70, ORG, 3); txt(ctx, 'mg', bx - 8, by + 88, ORG, 15, 'right'); };
  const angLabel = (ctx, x, y, a0, a1, s, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 46, Math.PI / 2 + a0 * D, Math.PI / 2 + a1 * D); ctx.stroke(); txt(ctx, s, x - 40 - 30 * Math.sin((a0 + a1) / 2 * D), y + 70, col, 15, 'center'); };
  // torque bars (kN m): list of [value, colour, label]
  const bars = (ctx, x, y, h, max, list) => { line(ctx, x - 10, y, x + list.length * 90, y, SOFT, 2);
    list.forEach(([v, col, lab], i) => { const hh = Math.min(1, Math.max(0, v) / max) * h, bx = x + i * 90; ctx.fillStyle = col; ctx.fillRect(bx, y - hh, 60, hh); txt(ctx, fmt(Math.round(v)) + ' kN·m', bx + 30, y - hh - 8, col, 14, 'center'); txt(ctx, T(lab), bx + 30, y + 20, SOFT, 14, 'center'); }); };
  const data = (ctx, list, x = 520, y = 230) => list.forEach((s, i) => txt(ctx, s, x, y + i * 28, VIO, 18));

  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  /* ---- round pictures ---- */
  // R1: gusts heel the yacht; the keel stays on the centre line; two ghost bulbs show the choices
  const r1 = ctx => { const heel = 16 + 6 * Math.sin(now() * 1.3); const x = 270, y = 300;
    [[38, 'P'], [-38, 'Q']].forEach(([c, s]) => { const a = (heel + c) * D, bx = x - 4 * PX * Math.sin(a), by = y + 4 * PX * Math.cos(a); ctx.setLineDash([4, 5]); line(ctx, x, y, bx, by, '#b4b8c8', 3); ctx.setLineDash([]); ctx.strokeStyle = '#b4b8c8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(bx, by, 20, 12, -a, 0, 7); ctx.stroke(); txt(ctx, s, bx, by + 34, VIO, 18, 'center'); });
    yacht(ctx, x, y, heel, 0, { label:true }); };

  // R2: heel 30°, keel on the centre line; the arm d follows the slider
  const r2 = (ctx, v) => { const x = 330, y = 250, [bx, by] = yacht(ctx, x, y, 30, 0, { w:640, centre:true }); angLabel(ctx, x, y, 0, 30, '30°', VIO); arm(ctx, x, y, bx, by, Math.min(4, v));
    data(ctx, ['L = 4 m', T('heel') + ' = 30°', 'sin 30° = 0.5'], 690, 250); };

  // R3: the same yacht; bar of the righting torque from the slider
  const r3 = (ctx, v) => { const x = 280, y = 250, [bx, by] = yacht(ctx, x, y, 30, 0, { w:520 }); arm(ctx, x, y, bx, by, 2);
    data(ctx, ['m = 2500 kg', 'g = 10 N/kg', 'd = 2 m'], 560, 240); bars(ctx, 640, 480, 230, 120, [[v, BLU, 'keel']]); };

  // R4: heel 23°, keel canted 30° towards the wind; d follows the slider
  const r4 = (ctx, v) => { const x = 360, y = 250, [bx, by] = yacht(ctx, x, y, 23, 30, { w:660, centre:true }); angLabel(ctx, x, y, 0, 53, '23° + 30°', VIO); arm(ctx, x, y, bx, by, Math.min(4, v));
    data(ctx, ['L = 4 m', 'sin 53° ≈ 0.8'], 690, 250); };

  // R5: heel 20°; the cant follows the slider; bars compare the wind's torque with the keel's
  const r5 = (ctx, v) => { const c = Math.max(0, Math.min(40, v)), x = 260, y = 250, [bx, by] = yacht(ctx, x, y, 20, c, { w:500 }); const d = 4 * Math.sin((20 + c) * D);
    arm(ctx, x, y, bx, by, d); data(ctx, ['m = 2500 kg, L = 4 m', T('heel') + ' = 20°'], 540, 230);
    bars(ctx, 650, 480, 230, 120, [[80, RED, 'wind'], [25 * d, BLU, 'keel']]); };

  // R6: three keel angles from the vertical, drawn faintly
  const r6 = ctx => { const x = 250, y = 170; ctx.fillStyle = 'rgba(120,170,220,.25)'; ctx.fillRect(10, y - 6, 480, 330);
    // gentle waves on the surface (neutral motion: sweeping the keel would act out the answer)
    { const t = now(); ctx.strokeStyle = '#6d9bd0'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const xx = 10 + i * 8, yy = y - 6 + Math.sin(i * 0.7 + t * 2) * 2; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    [[0, '0°'], [45, '45°'], [90, '90°']].forEach(([a, s]) => { const bx = x - 4 * PX * Math.sin(a * D), by = y + 4 * PX * Math.cos(a * D); line(ctx, x, y, bx, by, '#6b6f80', 6); ctx.fillStyle = '#4a4f60'; ctx.beginPath(); ctx.ellipse(bx, by, 20, 12, -a * D, 0, 7); ctx.fill(); txt(ctx, s, bx - 6, by + 36, VIO, 18, 'center'); });
    dot(ctx, x, y, INK, 7); ctx.setLineDash([5, 5]); line(ctx, x, y, x, y + 200, '#7b6aa8', 1.5); ctx.setLineDash([]); txt(ctx, T('keel angle from the vertical'), 30, 120, SOFT, 15); };

  /* ================= H56 · Canting keel ================= */
  G('mech')('H56', 'hskeel', '⛵', 'Keel Swing', 'Torque and the Lever Arm: τ = m g d',
    'A force turns things more when it acts further from the pivot: the <b>torque τ = F × d</b>, where <b>d</b> is the <b>perpendicular distance</b> from the pivot to the force\'s line of action. A yacht\'s keel bulb hangs below the keel pivot; its weight <b>mg</b> acts straight down, so its lever arm is <b>d = L sin θ</b>, where θ is the strut\'s angle from the vertical. Wind <b>heels</b> the boat over; swinging (<b>canting</b>) the keel <b>towards the wind</b> adds to θ, lengthens d and gives a bigger <b>righting torque mgd</b> to balance the wind.',
    'τ = F × d      d = L sin θ      θ = heel + cant      righting torque = m g L sin θ      balance: wind torque = righting torque',
    'Draw the vertical line through the pivot. The lever arm is the horizontal distance from that line to the bulb, not the length of the strut.',
    'Hold a heavy bag at arm\'s length straight down, then lift it out to the side. It feels much heavier out to the side: same weight, bigger lever arm.',
    [ chp('Which way?', 'Wind from the left heels the yacht to the right. To push it back upright, should the keel swing to <b>P</b> or to <b>Q</b>?', ['P: towards the wind', 'Q: away from the wind', 'Keep it on the centre line', 'It makes no difference'], 1,
        'Towards the wind (P), the bulb moves further out on the windward side, so its weight has a longer lever arm and a bigger torque turning the boat upright. At Q its weight would help the wind.', r1),
      pic('Lever arm', 'The yacht heels <b>30°</b> with the keel on its centre line. The strut is <b>4 m</b> long. Set the lever arm <b>d = L sin θ</b> of the bulb\'s weight.', 2, [0, 4, 0.1, 'lever arm d (m)'],
        'With no cant, the strut is 30° from the vertical, so d = 4 × sin 30° = 4 × 0.5 = 2 m.', r2),
      pic('Righting torque', 'The bulb has mass <b>2500 kg</b> and lever arm <b>2 m</b>. Set its righting torque <b>τ = m g d</b> in kN·m (g = 10 N/kg).', 50, [0, 120, 1, 'torque (kN·m)'],
        'τ = m g d = 2500 × 10 × 2 = 50 000 N·m = 50 kN·m.', r3),
      pic('Cant the keel', 'Now the yacht heels <b>23°</b> and the keel is canted <b>30°</b> towards the wind, so the strut is <b>53°</b> from the vertical (sin 53° ≈ 0.8). Set the new lever arm.', 3.2, [0, 4, 0.1, 'lever arm d (m)'],
        'd = L sin(23° + 30°) = 4 × sin 53° ≈ 4 × 0.8 = 3.2 m: 60 % longer than the 2 m before, so the bulb rights the boat 60 % harder.', r4),
      pic('Balance the gust', 'A gust heels the yacht <b>20°</b> with a torque of <b>80 kN·m</b>. The keel alone must balance it (2500 kg, 4 m strut, sin 53° ≈ 0.8). Set the cant angle.', 33, [0, 40, 1, 'cant (°)'],
        'Needed: d = 80 000 ÷ (2500 × 10) = 3.2 m, so sin θ = 3.2 ÷ 4 = 0.8 and θ = 53°. The heel gives 20°, so the cant must add 53° − 20° = 33°.', r5),
      chp('Longest arm', 'At which angle from the vertical does the bulb\'s weight have the <b>longest lever arm</b>?', ['90°: the strut horizontal', '45°', '0°: straight down', 'The same at every angle'], 1,
        'd = L sin θ is largest when sin θ = 1, at 90°, where d = L. Straight down, d = 0. Real keels stop near 40° because a flatter strut lifts the bulb towards the surface.', r6) ]);
})();
