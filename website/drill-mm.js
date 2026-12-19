// Exam Drill chapter: Magnetism and Matter (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const R3 = (n, d) => { // n·√3/d as an exact value
    const g = DR.gcd(n, d); n /= g; d /= g;
    const top = (n === 1 ? '' : n) + '√3';
    return { h: d === 1 ? top : '<span class="fr"><i>' + top + '</i><i>' + d + '</i></span>', k: 'r' + n + '/' + d, x: n * Math.sqrt(3) / d };
  };

  DR.add('mm', { subj: 'physics', name: { en: 'Magnetism and Matter' }, sub: { en: 'Bar magnet fields, magnetic moment, torque and energy, susceptibility, Earth’s field' } }, [
    { id: 'mm1', type: 'num', unit: 'μT', make(r) {
        const k = r.pick([2, 3]), ax = r() < .5;
        const B = k === 2 ? r.pick([160, 320, 480, 640, 800, 960]) : r.pick([108, 216, 540, 1080]);
        const k3 = k * k * k;
        return ax ? { v: { B, k, k3, paI: 0, pbI: 1, rule: 'B<sub>eq</sub> = B<sub>axial</sub> ⁄ 2 = ' + B + ' ⁄ (2 × ' + k3 + ')' }, ans: B / (2 * k3), wr: [[B / k3, 0], [2 * B / k3, 1], [B / (2 * k * k), 2], [B / 2, 3]] }
          : { v: { B, k, k3, paI: 1, pbI: 0, rule: 'B<sub>axial</sub> = 2 B<sub>eq</sub> = 2 × ' + B + ' ⁄ ' + k3 }, ans: 2 * B / k3, wr: [[B / k3, 0], [B / (2 * k3), 1], [2 * B / (k * k), 2], [2 * B, 3]] };
      },
      T: { en: { w: { pa: ['on its axial line', 'on its equatorial line'], pb: ['on its axial line', 'on its equatorial line'] },
        q: 'At distance d from the centre of a short bar magnet, the field {pa} is <b>{B} μT</b>. Find the field {pb} at distance <b>{k}d</b> (in μT).',
        s: 'For a short magnet B ∝ 1 ⁄ d³, and at the same distance the axial field is twice the equatorial field. Going to {k}d divides by {k3}: {rule} = {ans} μT.',
        t: ['At the same distance the axial field is twice the equatorial field; you left out this factor 2.', 'Factor 2 the wrong way round: the axial field is the bigger one.', 'A magnet’s (dipole) field falls as 1/d³, not 1/d².', 'The distance also changed to {k}d: divide by {k}³ = {k3}.'] } } },

    { id: 'mm2', type: 'num', unit: 'A m²', make(r) {
        for (;;) {
          const p = r.pick([5, 10, 20, 25, 40]), L = r.pick([10, 12, 15, 20, 24, 30]), n = r.pick([2, 3, 4]), along = r() < .5;
          const m = p * L / (100 * n);
          if (ok2(m) && m >= 0.05 && (along ? ok2(p / n) : L % n === 0)) return { v: { p, L, n, cutI: along ? 1 : 0, ps: along ? DR.n(p / n) : p, ls: along ? DR.n(L / 100) : DR.n(L / (100 * n)) }, ans: m,
            wr: [[p * L / 100, 0], [m / n, 1], [p * L / n, 2]] };
        }
      },
      T: { en: { w: { cut: ['at right angles to its length', 'along its length'] },
        q: 'A bar magnet has pole strength <b>{p} A m</b> and magnetic length <b>{L} cm</b>. It is cut {cut} into <b>{n}</b> equal pieces. Find the magnetic moment of each piece (in A m²).',
        s: 'Each piece: pole strength {ps} A m, length {ls} m. m = pole strength × length = {ps} × {ls} = {ans} A m².',
        t: ['That is the moment of the whole magnet. Each piece has 1/{n} of it.', 'Only one of pole strength and length gets smaller, not both.', 'Convert {L} cm to metres.'] } } },

    { id: 'mm3', type: 'num', unit: 'J', make(r) {
        const tau = r.pick([0.2, 0.4, 0.5, 1, 1.2, 2]), th = r.pick([60, 120]), mB = 2 * tau, c = th === 60 ? 0.5 : -0.5;
        return { v: { tau: DR.n(tau), th, mB: DR.n(mB), c: DR.n(c), oc: DR.n(1 - c) }, ans: mB * (1 - c),
          wr: [[tau * (1 - c), 0], [-mB * c, 1], [mB * (1 + c), 2], [mB, 3]] };
      },
      T: { en: { q: 'A bar magnet in a uniform field feels a torque of <b>{tau} N m</b> when it is at 30° to the field. How much work (in J) is needed to turn it from the field direction to <b>{th}°</b>?',
        s: 'τ = mB sin 30° gives mB = {tau} ⁄ 0.5 = {mB} J. W = mB(1 − cos θ) = {mB} × (1 − ({c})) = {mB} × {oc} = {ans} J.',
        t: ['The torque is mB sin 30° = mB/2. So mB is twice the torque.', '−mB cos θ is the energy at {th}°; work is the change from 0° to {th}°.', 'W = mB(cos 0° − cos θ) = mB(1 − cos θ). Watch the sign.', 'mB(1 − cos θ) equals mB only for 90°.'] } } },

    { id: 'mm4', type: 'num', unit: 'A/m', make(r) {
        const mu = r.pick([21, 41, 51, 81, 101, 151]), H = r.pick([20, 50, 100, 200]);
        return { v: { mu, H, chi: mu - 1 }, ans: (mu - 1) * H, wr: [[mu * H, 0], [(mu + 1) * H, 1], [mu - 1, 2]] };
      },
      T: { en: { q: 'A rod of relative permeability <b>{mu}</b> is placed in a magnetising field H = <b>{H} A/m</b>. Find the intensity of magnetisation M (in A/m).',
        s: 'Susceptibility χ = μ<sub>r</sub> − 1 = {chi}. M = χH = {chi} × {H} = {ans} A/m.',
        t: ['M = χH, and χ = μ<sub>r</sub> − 1, not μ<sub>r</sub>.', 'μ<sub>r</sub> = 1 + χ, so χ = μ<sub>r</sub> − 1 (subtract 1).', 'That is the susceptibility χ. Multiply by H to get M.'] } } },

    { id: 'mm5', type: 'num', unit: 'μT', make(r) {
        const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
        const k = c === 5 ? r.pick([6, 8, 10, 12]) : c === 29 ? 2 : c === 25 ? 2 : c === 17 ? 3 : 4;
        const sw = r() < .5, H = (sw ? b : a) * k, V = (sw ? a : b) * k;
        return { v: { H, V, H2: H * H, V2: V * V }, ans: c * k, wr: [[H + V, 0], [H, 1], [H * H + V * V, 2]] };
      },
      T: { en: { q: 'At a place the horizontal component of the Earth’s field is <b>{H} μT</b> and the vertical component is <b>{V} μT</b>. Find the total field (in μT).',
        s: 'The components are at right angles: B = √(B<sub>H</sub>² + B<sub>V</sub>²) = √({H2} + {V2}) = {ans} μT.',
        t: ['The components are at right angles, so add their squares, not the values.', 'B<sub>H</sub> is only the horizontal part. The total includes B<sub>V</sub>.', 'You forgot the square root.'] } } },

    { id: 'mm6', type: 'mcq', make(r) {
        const H = r.pick([24, 27, 30, 33, 36]), d = r.pick([30, 60]);
        return d === 30 ? { v: { H, d, tn: '1/√3' }, ans: R3(H, 3), wr: [[R3(H, 1), 0], [fr(H, 2), 1], [R3(2 * H, 3), 2]] }
          : { v: { H, d, tn: '√3' }, ans: R3(H, 1), wr: [[R3(H, 3), 0], [R3(H, 2), 1], [fr(2 * H, 1), 2]] };
      },
      T: { en: { q: 'At a place the angle of dip is <b>{d}°</b> and the horizontal component of the Earth’s field is <b>{H} μT</b>. The vertical component (in μT) is',
        s: 'tan δ = B<sub>V</sub> ⁄ B<sub>H</sub>, so B<sub>V</sub> = B<sub>H</sub> tan δ = {H} × {tn} = {ans} μT.',
        t: ['tan δ = B<sub>V</sub>/B<sub>H</sub>; you used cot δ (ratio upside down).', 'B<sub>V</sub> = B sin δ uses the total field B, not B<sub>H</sub>.', 'B<sub>H</sub>/cos δ is the total field B, not the vertical component.'] } } }
  ]);
})();
