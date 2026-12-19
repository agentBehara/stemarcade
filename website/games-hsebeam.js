/* ================= HIGH SCHOOL · Physics · Electron beam welder (syllabus topic H58) =================
   A vacuum chamber: an electron gun at −60 kV fires a beam down onto earthed titanium drums that move in on a
   carriage, turn once while the seam is welded, and move on. The whole circuit is one loop with the HV supply:
   blue electron dots drift one way round it, red conventional-current arrows point the other way, and a small
   graph records the beam current switching on (50 mA) and off for each drum.
   Six rounds: direction of conventional current, P = VI, energy in eV and J, electrons per second n = I/e,
   energy of one weld E = Pt, and why the chamber must be a vacuum. Placed in the Electricity & Magnetism section. */
(() => {
  const K = window.MSK, K2 = window.MSK2, H = window.HSK; if (!K || !K2 || !H) return;
  const { game, rd, fmt, big, INK, SOFT, VIO, GRN, ORG, BLU, RED } = K, { T, CONTROLS, ch } = K2, { pic, dot, line } = H;
  const CH = 'NCERT Class 12 · Current Electricity & Moving Charges · Electron Beams';
  const G = cat => (topic, id, icon, title, law, learned, formula, hint, tryIt, rounds) => game(topic, id, cat, icon, title, law, learned, formula, hint, tryIt, rounds, (ctx, v) => big(ctx, fmt(v)), CONTROLS, CH);
  const txt = (ctx, s, x, y, col = INK, size = 16, align = 'left') => U.text(ctx, s, x, y, { size, color:col, align });
  const now = () => ANIM_NOW();   // shared clock: stays 0 under reduced motion
  const TAU = Math.PI * 2, ECOL = '#2f6fe0', TI = '#a9b0bd', TIDARK = '#6f7786', HOT = '#ff8a1f';
  const caption = (ctx, s, x, y, col = SOFT, size = 14, align = 'left') => txt(ctx, T(s), x, y, col, size, align);
  // a translated caption shrunk (down to 9 px) so that it fits in maxW pixels
  const fitcap = (ctx, s, x, y, maxW, col = SOFT, size = 14, align = 'left') => { const w = T(s); let z = size;
    ctx.save(); while (z > 9) { ctx.font = '800 ' + z + 'px Nunito, "Noto Sans", sans-serif'; if (ctx.measureText(w).width <= maxW) break; z -= 0.5; } ctx.restore(); txt(ctx, w, x, y, col, z, align); };
  const arrow = (ctx, x0, y0, x1, y1, col, lw = 3) => { const a = Math.atan2(y1 - y0, x1 - x0), h = 11;
    line(ctx, x0, y0, x1 - Math.cos(a) * h * 0.7, y1 - Math.sin(a) * h * 0.7, col, lw); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };

  /* ---- timing: a 6 s cycle per drum: 2 s moving in, then 4 s welding with the beam on ---- */
  const CYC = 6, MOVE = 2;
  const phase = () => now() % CYC;
  const beamOn = () => phase() >= MOVE;
  // seconds the beam has been on so far (electrons in the wires only drift while current flows)
  const onTime = () => Math.floor(now() / CYC) * (CYC - MOVE) + Math.max(0, phase() - MOVE);
  const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);

  // a point a fraction u (0…1) of the way along a polyline
  const along = (pts, u) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(L); tot += L; }
    let d = ((u % 1) + 1) % 1 * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i]) { const f = d / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } d -= seg[i]; } return pts[pts.length - 1]; };
  const path = (ctx, pts, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };

  /* ---- the whole welder, drawn in a local frame about 460 × 370 placed at (ox, oy) ----
     o.noI: hide the conventional-current arrows; o.glow: weld-spot size factor; o.dens: beam density factor */
  const GX = 130, GUNB = 62, DY = 230, DR = 36;
  // electrons in the wires: from the supply's − terminal to the gun (A), and from the drum to the supply's + terminal (B)
  const WA = [[335, 30], [335, -15], [GX, -15], [GX, 6]];
  const WB = [[GX, 300], [GX, 335], [455, 335], [455, 160], [335, 160], [335, 130]];
  const scene = (ctx, ox, oy, o = {}) => {
    const on = beamOn(), ph = phase(), t = now();
    ctx.save(); ctx.translate(ox, oy);
    // wires of the loop
    path(ctx, WA, INK, 2.5); path(ctx, WB, INK, 2.5);
    // earth connection on the bottom wire
    line(ctx, 250, 335, 250, 348, INK, 2.5); [[16, 348], [10, 354], [4, 360]].forEach(([w, y]) => line(ctx, 250 - w, y, 250 + w, y, INK, 2.5));
    txt(ctx, '0 V', 274, 358, INK, 15);
    // vacuum pump under the chamber
    line(ctx, 48, 300, 48, 308, '#7c8496', 6); ctx.fillStyle = '#d5d9e3'; U.rr(ctx, 16, 308, 64, 24, 6); ctx.fill(); ctx.strokeStyle = '#7c8496'; ctx.lineWidth = 1.5; ctx.stroke();
    const fa = t * 6; for (let k = 0; k < 3; k++) { const a = fa + k * TAU / 3; line(ctx, 48, 320, 48 + 9 * Math.cos(a), 320 + 9 * Math.sin(a), '#5b6374', 2.5); }
    caption(ctx, 'vacuum pump', 16, 348, SOFT, 12);
    // chamber walls and the vacuum inside
    ctx.fillStyle = '#8d95a6'; U.rr(ctx, 0, 0, 260, 300, 14); ctx.fill(); ctx.fillStyle = '#edf1f8'; U.rr(ctx, 8, 8, 244, 284, 9); ctx.fill();
    fitcap(ctx, 'vacuum', 244, 28, 82, SOFT, 13, 'right');
    // the HV supply
    ctx.fillStyle = '#fff4d6'; U.rr(ctx, 290, 30, 90, 100, 10); ctx.fill(); ctx.strokeStyle = '#b8902c'; ctx.lineWidth = 2; ctx.stroke();
    fitcap(ctx, 'HV supply', 335, 70, 82, INK, 14, 'center'); txt(ctx, '60 kV', 335, 94, VIO, 16, 'center');
    txt(ctx, '−', 349, 48, INK, 20); txt(ctx, '+', 349, 124, INK, 18);
    // inside the chamber: rail, carriage and drums (clipped to the chamber)
    ctx.save(); ctx.beginPath(); ctx.rect(8, 8, 244, 284); ctx.clip();
    ctx.fillStyle = '#7c8496'; ctx.fillRect(8, 272, 244, 8);
    const D = 120, s = ease(Math.min(ph / MOVE, 1)) * D;
    for (let j = -1; j <= 2; j++) { const x = GX - D + s + j * D, here = j === 0 && on, done = x > GX + 4 || (j === 1 && !on && s < 1);
      // a drum seen end-on, sitting on a small cradle; it turns once while it is welded
      ctx.fillStyle = '#5b6374'; ctx.fillRect(x - 18, DY + DR - 4, 36, 42 - DR + 10);
      ctx.fillStyle = TI; ctx.beginPath(); ctx.arc(x, DY, DR, 0, TAU); ctx.fill(); ctx.strokeStyle = TIDARK; ctx.lineWidth = 2; ctx.stroke();
      const rot = here ? (ph - MOVE) / (CYC - MOVE) * TAU : 0;
      for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + rot + k * TAU / 3; line(ctx, x, DY, x + (DR - 6) * Math.cos(a), DY + (DR - 6) * Math.sin(a), TIDARK, 2); }
      dot(ctx, x, DY, TIDARK, 5);
      // the weld seam: grows round the rim as the drum turns; finished drums show a full, cooled seam
      if (here) { ctx.strokeStyle = HOT; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, DY, DR, -Math.PI / 2 - Math.max(0.01, rot), -Math.PI / 2); ctx.stroke(); }
      else if (done) { ctx.strokeStyle = '#7d5b3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, DY, DR, 0, TAU); ctx.stroke(); } }
    // the beam: electrons from the gun to the drum
    if (on) { const n = Math.round(12 * (o.dens == null ? 1 : o.dens)), top = GUNB, bot = DY - DR;
      ctx.fillStyle = 'rgba(80,130,255,0.12)'; ctx.fillRect(GX - 7, top, 14, bot - top);
      for (let i = 0; i < n; i++) { const u = (t * 1.4 + i / Math.max(n, 1)) % 1, jx = Math.sin(i * 12.9898 + Math.floor(t * 1.4 + i / n) * 3.7) * 4; dot(ctx, GX + jx, top + u * (bot - top), ECOL, 3); }
      const g = o.glow == null ? 1 : o.glow; if (g > 0.01) { const R = 6 + 16 * g; const gr = ctx.createRadialGradient(GX, bot, 1, GX, bot, R); gr.addColorStop(0, 'rgba(255,240,180,0.95)'); gr.addColorStop(0.5, 'rgba(255,150,40,0.7)'); gr.addColorStop(1, 'rgba(255,120,20,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(GX, bot, R, 0, TAU); ctx.fill(); } }
    ctx.restore();
    caption(ctx, 'titanium drums', 140, 320, SOFT, 12);
    // the electron gun at the top
    ctx.fillStyle = '#4a5063'; U.rr(ctx, GX - 18, 6, 36, 48, 6); ctx.fill(); ctx.fillStyle = '#2c3040'; ctx.beginPath(); ctx.moveTo(GX - 12, 54); ctx.lineTo(GX + 12, 54); ctx.lineTo(GX + 5, GUNB); ctx.lineTo(GX - 5, GUNB); ctx.closePath(); ctx.fill();
    dot(ctx, GX, 30, on ? '#ffb347' : '#8a7a60', 5);
    fitcap(ctx, 'electron gun', GX - 26, 30, 92, INK, 13, 'right'); txt(ctx, '−60 kV', GX - 26, 50, VIO, 15, 'right');
    // electrons drifting round the wires (only while current flows)
    const dr = onTime() * 0.08;
    for (let i = 0; i < 6; i++) { const p = along(WA, dr + i / 6); dot(ctx, p[0], p[1], ECOL, 4); }
    for (let i = 0; i < 12; i++) { const p = along(WB, dr * 0.55 + i / 12); dot(ctx, p[0], p[1], ECOL, 4); }
    // conventional current: opposite to the electrons all the way round
    if (!o.noI && on) { arrow(ctx, 200, -15, 250, -15, RED, 3); arrow(ctx, 410, 335, 360, 335, RED, 3); arrow(ctx, 455, 210, 455, 260, RED, 3);
      arrow(ctx, GX + 22, 170, GX + 22, 110, RED, 3); txt(ctx, 'I', GX + 30, 146, RED, 16); }
    // beam current against time: on (50 mA) while a drum is welded, off while the next moves in
    const gx = 306, gy = 286, gw = 128, gh = 60;
    caption(ctx, 'beam current', gx - 4, 196, SOFT, 13);
    line(ctx, gx, gy, gx + gw + 6, gy, SOFT, 1.5); line(ctx, gx, gy + 4, gx, gy - gh - 14, SOFT, 1.5);
    line(ctx, gx - 4, gy - gh, gx + gw, gy - gh, '#e1e3ee', 1); txt(ctx, '50', gx - 6, gy - gh + 5, SOFT, 12, 'right'); txt(ctx, 'mA', gx + 4, gy - gh - 18, SOFT, 11);
    txt(ctx, 't', gx + gw + 8, gy + 5, SOFT, 13);
    ctx.strokeStyle = ECOL; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let i = 0; i <= 240; i++) { const tt = t - 12 + 12 * i / 240, I = (tt % CYC + CYC) % CYC >= MOVE ? 1 : 0, x = gx + gw * i / 240, y = gy - I * gh; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    dot(ctx, gx + gw, gy - (on ? gh : 0), RED, 4.5);
    ctx.restore(); };

  // legend under the picture
  const legend = (ctx, x, y, noI) => { dot(ctx, x + 6, y - 5, ECOL, 5); caption(ctx, 'electrons', x + 18, y, SOFT, 13);
    if (!noI) { arrow(ctx, x + 120, y - 5, x + 150, y - 5, RED, 3); caption(ctx, 'conventional current', x + 158, y, SOFT, 13); } };

  // chp: a four-way choice with the picture on the left and narrower option boxes on the right
  const chp = (t, m, opts, k, why, draw) => { const r = ch(t, m, opts, k, why);
    r._d = (ctx, v, rr, p) => { draw(ctx); opts.forEach((o, i) => { const on = p.o === i + 1, y = 100 + i * 92; ctx.fillStyle = on ? BLU : '#fff'; U.rr(ctx, 520, y, 410, 74, 16); ctx.fill(); ctx.strokeStyle = '#7b6aa8'; ctx.lineWidth = 2; ctx.stroke();
      const s = T(o); U.text(ctx, 'ABCD'[i] + '   ' + s, 540, y + 45, { size: s.length > 40 ? 15 : s.length > 30 ? 17 : 20, color:on ? '#fff' : INK }); }); };
    return r; };

  // a scale bar from 0 to max with the slider's value filled in
  const bar = (ctx, x, y, w, v, max, ticks, col, label) => { caption(ctx, label, x, y - 16, SOFT, 14);
    ctx.fillStyle = '#eef0f6'; U.rr(ctx, x, y, w, 26, 6); ctx.fill(); const f = Math.max(0, Math.min(1, v / max));
    if (f > 0) { ctx.fillStyle = col; U.rr(ctx, x, y, Math.max(8, w * f), 26, 6); ctx.fill(); }
    ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 1.5; U.rr(ctx, x, y, w, 26, 6); ctx.stroke();
    ticks.forEach(k => { const xx = x + w * k / max; line(ctx, xx, y + 26, xx, y + 33, SOFT, 1.5); txt(ctx, String(k), xx, y + 50, SOFT, 13, 'center'); }); };

  /* ---- round pictures ---- */
  const LX = 20, LY = 132;
  // R1: the loop with electrons only: which way is the current?
  const r1 = ctx => { scene(ctx, LX, LY, { noI:true }); legend(ctx, 30, 512, true);
    if (beamOn()) txt(ctx, 'I ?', LX + GX + 24, LY + 146, RED, 18); };

  // R2: beam power; the weld pool deepens with the power set on the slider
  const r2 = (ctx, v) => { const g = Math.max(0, Math.min(1, v / 10)); scene(ctx, LX, LY, { glow:g }); legend(ctx, 30, 512);
    bar(ctx, 530, 250, 380, v, 10, [0, 2, 4, 6, 8, 10], HOT, 'beam power (kW)');
    caption(ctx, 'weld pool, cut through the seam', 530, 352, SOFT, 14);
    ctx.fillStyle = TI; ctx.fillRect(560, 368, 330, 80); ctx.strokeStyle = TIDARK; ctx.lineWidth = 1.5; ctx.strokeRect(560, 368, 330, 80); line(ctx, 725, 368, 725, 448, TIDARK, 1);
    const d = 6 + 66 * g, w = 8 + 26 * Math.sqrt(g); ctx.fillStyle = HOT; ctx.beginPath(); ctx.ellipse(725, 368, w, d, 0, 0, Math.PI); ctx.fill(); };

  // R3: one electron speeding up from the gun to the drum, and its energy on a bar
  const r3 = (ctx, v) => { scene(ctx, LX, LY); legend(ctx, 30, 512);
    caption(ctx, 'one electron, gun to drum', 530, 236, SOFT, 14);
    const x0 = 545, x1 = 905, y = 280; line(ctx, x0, y, x1, y, '#c7cbe0', 2); txt(ctx, '−60 kV', x0, y + 26, VIO, 14); txt(ctx, '0 V', x1, y + 26, INK, 14, 'right');
    const u = (now() * 0.5) % 1, xe = x0 + (x1 - x0) * u * u; for (let k = 1; k <= 3; k++) dot(ctx, xe - k * 10 * u, y, 'rgba(47,111,224,' + (0.35 - k * 0.1) + ')', 5); dot(ctx, xe, y, ECOL, 7);
    bar(ctx, 530, 380, 380, v, 20, [0, 5, 10, 15, 20], ECOL, 'energy gained (×10⁻¹⁵ J)'); };

  // R4: electrons reaching the drum in one second: the beam gets denser with the slider
  const r4 = (ctx, v) => { const f = Math.max(0, Math.min(1, v / 60)); scene(ctx, LX, LY, { dens:0.3 + 2.2 * f }); legend(ctx, 30, 512);
    caption(ctx, 'electrons arriving in 1 s', 530, 236, SOFT, 14);
    ctx.strokeStyle = '#9aa0bd'; ctx.lineWidth = 1.5; U.rr(ctx, 530, 250, 380, 200, 10); ctx.stroke();
    const n = Math.round(v * 3); for (let i = 0; i < n; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678; dot(ctx, 545 + (a - Math.floor(a)) * 350, 265 + (b - Math.floor(b)) * 170, ECOL, 3); } };

  // R5: power against time for one weld; the energy bar fills with the slider
  const r5 = (ctx, v) => { scene(ctx, LX, LY); legend(ctx, 30, 512);
    const x = 560, y = 350, w = 330, h = 90, X = s => x + s / 6 * w, Y = p => y - p / 4 * h;
    caption(ctx, 'power during one weld', 530, 222, SOFT, 14);
    line(ctx, x, y, x + w + 8, y, SOFT, 2); line(ctx, x, y + 4, x, y - h - 10, SOFT, 2);
    [0, 2, 4, 6].forEach(s => txt(ctx, String(s), X(s), y + 20, SOFT, 13, 'center')); txt(ctx, 't (s)', x + w + 12, y + 5, SOFT, 13);
    txt(ctx, '3', x - 8, Y(3) + 5, SOFT, 13, 'right'); txt(ctx, 'P (kW)', x + 6, y - h - 14, SOFT, 13); line(ctx, x - 4, Y(3), x + w, Y(3), '#e1e3ee', 1);
    ctx.fillStyle = 'rgba(255,138,31,0.18)'; ctx.fillRect(X(1), Y(3), X(5) - X(1), y - Y(3));
    ctx.strokeStyle = HOT; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(X(1), y); ctx.lineTo(X(1), Y(3)); ctx.lineTo(X(5), Y(3)); ctx.lineTo(X(5), y); ctx.lineTo(X(6), y); ctx.stroke();
    bar(ctx, 530, 410, 380, v, 30, [0, 5, 10, 15, 20, 25, 30], HOT, 'energy delivered (kJ)'); };

  // R6: the pump runs to keep the chamber empty of air
  const r6 = ctx => { scene(ctx, LX, LY); legend(ctx, 30, 512); };

  /* ================= H58 · Electron beam welder ================= */
  G('elec')('H58', 'hsebeam', '⚡', 'Electron Beam Welder', 'Current Direction, P = VI and the Electronvolt',
    'A beam of electrons is an electric current. <b>Conventional current</b> is the way positive charge would move, so it points <b>opposite to the electrons</b>. An electron leaving a gun at <b>−60 kV</b> and landing on an earthed drum falls through 60 kV and gains <b>E = eV = 60 keV</b>; one <b>electronvolt</b> is 1.6 × 10⁻¹⁹ J. The current counts how many electrons arrive each second, <b>n = I/e</b>, and the supply gives the beam a power <b>P = VI</b>. Over a weld lasting t seconds the energy is <b>E = Pt</b>. The chamber is pumped to a <b>vacuum</b> so that air molecules do not scatter and slow the electrons.',
    'I = ne per second      n = I/e      E = eV      1 eV = 1.6 × 10⁻¹⁹ J      P = VI      E = Pt',
    'Change to SI units first: kV × 1000 gives V, mA ÷ 1000 gives A. Conventional current always points the way positive charge would move: against the electrons.',
    'An old CRT television or a school cathode-ray tube works the same way: electrons cross thousands of volts inside an evacuated glass tube and make a glowing spot where they hit the screen.',
    [ chp('Which way is the current?', 'Electrons leave the gun at <b>−60 kV</b> and travel <b>down</b> to the earthed drum. Which way does the <b>conventional current</b> flow in the beam?', ['Up, from the drum to the gun', 'Down, with the electrons', 'No current: it is a vacuum', 'Both ways at once'], 1,
        'Conventional current is the way positive charge would move, so it points opposite to the electrons: up, from the drum to the gun. Moving charge is a current, even in a vacuum with no wire.', r1),
      pic('Beam power', 'The gun is at <b>−60 kV</b> and the drum at <b>0 V</b>, so the beam crosses <b>60 kV</b>. The beam current is <b>50 mA</b>. Set the beam power <b>P = VI</b> in kW.', 3, [0, 10, 0.1, 'beam power (kW)'],
        'P = VI = 60 000 V × 0.050 A = 3 000 W = 3 kW. Each second the supply hands 3 000 J to the beam, which turns into heat where it hits the titanium.', r2),
      pic('One electron', 'Crossing <b>60 kV</b>, each electron gains <b>60 keV</b>. With <b>1 eV = 1.6 × 10⁻¹⁹ J</b>, set its energy in units of <b>10⁻¹⁵ J</b>.', 9.6, [0, 20, 0.1, 'energy (×10⁻¹⁵ J)'],
        'E = eV = 60 000 × 1.6 × 10⁻¹⁹ J = 9.6 × 10⁻¹⁵ J. One electronvolt is simply the energy one electron gains crossing 1 V.', r3),
      pic('Counting electrons', 'The beam current is <b>50 mA</b> and each electron carries <b>e = 1.6 × 10⁻¹⁹ C</b>. How many electrons reach the drum each second? Set <b>n = I/e</b> in units of <b>10¹⁶</b> per second.', 31.25, [0, 60, 0.25, 'electrons per second (×10¹⁶)'],
        'n = I/e = 0.050 ÷ 1.6 × 10⁻¹⁹ = 3.125 × 10¹⁷ = 31.25 × 10¹⁶ electrons every second. Even a small current is a huge number of electrons.', r4),
      pic('One weld', 'The beam delivers <b>3 kW</b>, and each drum is welded for <b>4 s</b> while it turns once. Set the energy delivered in one weld, in kJ.', 12, [0, 30, 0.5, 'energy per weld (kJ)'],
        'E = Pt = 3 kW × 4 s = 12 kJ, all poured into a thin line round the rim: enough to melt titanium, which melts at about 1670 °C.', r5),
      chp('Why a vacuum?', 'A pump keeps the welding chamber at a <b>vacuum</b>. Why does the electron beam need it?', ['Air would scatter and slow the electrons', 'Electrons only exist in a vacuum', 'Vacuum lowers titanium\'s melting point', 'To stop the drum rusting'], 1,
        'Air molecules would collide with the electrons, scattering the beam and taking its energy, so it could not reach a fine, hot spot. Electrons exist everywhere, and a vacuum does not change a melting point.', r6) ]);
})();
