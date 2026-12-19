// Exam Drill chapter: Moving Charges and Magnetism (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr, P = (n, d) => fr(n, d, 'π');
  const far = (a, ws) => ws.every(w => Math.abs(a - w) > Math.max(0.03, 0.02 * Math.abs(a)));
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6; // at most 2 decimal places
  const R3 = (n, d) => { // n·√3/d as an exact value
    const g = DR.gcd(n, d); n /= g; d /= g;
    const top = (n === 1 ? '' : n) + '√3';
    return { h: d === 1 ? top : '<span class="fr"><i>' + top + '</i><i>' + d + '</i></span>', k: 'r' + n + '/' + d, x: n * Math.sqrt(3) / d };
  };
  const mkV = (p, d, root) => root ? R3(p, d) : fr(p, d);

  DR.add('mag', { subj: 'physics', name: { en: 'Moving Charges and Magnetism' }, sub: { en: 'Force qvB, circular paths, fields of wires and coils, galvanometers, torque' } }, [
    { id: 'mag1', type: 'num', unit: 'mN', make(r) {
        const q = r.pick([2, 4, 5, 8]), vk = r.pick([1, 2, 3, 5]), B = r.pick([0.2, 0.4, 0.5, 2]), th = r.pick([30, 150]);
        const F = 5 * q * vk * B;
        return { v: { q, vk, B: DR.n(B), th }, ans: F, wr: [[2 * F, 0], [1000 * F, 1], [5 * q * vk / B, 2]] };
      },
      T: { en: { q: 'A particle of charge <b>{q} μC</b> moves at <b>{vk} × 10⁴ m/s</b> at <b>{th}°</b> to a uniform magnetic field of <b>{B} T</b>. Find the magnetic force on it (in mN).',
        s: 'F = qvB sin θ = {q} × 10⁻⁶ × {vk} × 10⁴ × {B} × sin {th}°. sin {th}° = 0.5, so F = {ans} × 10⁻³ N = {ans} mN.',
        t: ['You left out sin θ. Only the part of v across the field matters: sin {th}° = 0.5.', 'μ means 10⁻⁶, not 10⁻³.', 'B multiplies in F = qvB sin θ; you divided by it.'] } } },

    { id: 'mag2', type: 'mcq', unit: 's', make(r) {
        for (;;) {
          const m = r.pick([1, 2, 3, 4, 6, 8]), q = r.pick([1, 2, 4, 5]), B = r.pick([1, 2, 4, 5]), v = r.pick([2, 3, 5, 10]);
          if (m === q * B) continue;
          return { v: { m, q, B, v, mq: m + ' ⁄ (' + q + ' × ' + B + ')' }, ans: P(2 * m, q * B),
            wr: [[P(m, q * B), 0], [P(2 * q * B, m), 1], [P(2 * m * v, q * B), 2]] };
        }
      },
      T: { en: { q: 'A particle of mass <b>{m} mg</b> and charge <b>{q} μC</b> enters a uniform field of <b>{B} T</b> at right angles, with speed <b>{v} m/s</b>. Its period of revolution (in s) is',
        s: 'T = 2πm ⁄ (qB). 1 mg = 10⁻⁶ kg and 1 μC = 10⁻⁶ C, so the powers of ten cancel: T = 2π × {mq} = {ans} s. T does not depend on the speed.',
        t: ['πm/(qB) is the time for half a circle. One full turn takes 2πm/(qB).', 'Formula upside down: T = 2πm/(qB).', 'The period does not depend on speed: a faster particle moves on a bigger circle in the same time.'] } } },

    { id: 'mag3', type: 'mcq', unit: 'μT', make(r) {
        const N = r.pick([10, 20, 50, 100]), I = r.pick([1, 2, 3, 5]), R = r.pick([5, 10, 20, 25]);
        return { v: { N, I, R }, ans: P(20 * N * I, R), wr: [[fr(20 * N * I, R), 0], [P(20 * I, R), 1], [fr(5 * N * I, R), 2]] };
      },
      T: { en: { q: 'A circular coil of <b>{N} turns</b> and radius <b>{R} cm</b> carries <b>{I} A</b>. Find the magnetic field at its centre (in μT). μ₀ = 4π × 10⁻⁷ T m/A.',
        s: 'B = μ₀NI ⁄ (2R) = 4π × 10⁻⁷ × {N} × {I} ⁄ (2 × {R} × 10⁻²) T. Multiply by 10⁶ for μT: B = {ans} μT.',
        t: ['μ₀I/(2πr) is for a long straight wire. At the centre of a loop B = μ₀NI/(2R).', 'Each of the {N} turns adds its field: multiply by N.', 'μ₀ = 4π × 10⁻⁷, not 10⁻⁷ (that is μ₀/4π).'] } } },

    { id: 'mag4', type: 'num', unit: 'μN', make(r) {
        for (;;) {
          const I1 = r.pick([2, 3, 4, 5, 6, 8, 10]), I2 = r.pick([2, 4, 5, 10, 15, 20]), L = r.pick([3, 4, 5]), d = r.pick([2, 4, 5, 8, 10, 20]), same = r() < .5;
          const F = 20 * I1 * I2 * L / d;
          if (ok2(F) && ok2(F / 100) && F >= 5 && F <= 2000) return { v: { I1, I2, L, d, dirI: same ? 0 : 1, arI: same ? 0 : 1, pl: DR.n(20 * I1 * I2 / d) }, ans: F, wr: [[F / L, 0], [F / 100, 1], [F / 2, 2]] };
        }
      },
      T: { en: { w: { dir: ['the same direction', 'opposite directions'], ar: ['attract', 'repel'] },
        q: 'Two long parallel wires <b>{d} cm</b> apart carry <b>{I1} A</b> and <b>{I2} A</b> in {dir}. Find the force on a <b>{L} m</b> length of either wire (in μN). μ₀/2π = 2 × 10⁻⁷ T m/A.',
        s: 'Force per metre = 2 × 10⁻⁷ × {I1} × {I2} ⁄ ({d} × 10⁻²) = {pl} μN/m. On {L} m: {pl} × {L} = {ans} μN. The wires {ar} each other.',
        t: ['That is the force per metre. Multiply by the length {L} m.', 'Convert {d} cm to metres before dividing.', 'μ₀/2π = 2 × 10⁻⁷; you used 10⁻⁷ (that is μ₀/4π).'] } } },

    { id: 'mag5', type: 'num', unit: 'Ω', make(r) {
        for (;;) {
          if (r() < .5) {
            const Ig = r.pick([5, 10, 20, 50]), I = r.pick([0.1, 0.5, 1, 2]), G = r.int(10, 200), ig = Ig / 1000;
            if (I < 5 * ig) continue;
            const S = ig * G / (I - ig);
            if (!ok2(S) || S < 0.2 || !far(S, [ig * G / I, ig * G])) continue;
            return { v: { G, Ig, rng: DR.n(I) + ' A', kindI: 0, howI: 0, work: 'S = I<sub>g</sub>G ⁄ (I − I<sub>g</sub>) = ' + ig + ' × ' + G + ' ⁄ (' + DR.n(I) + ' − ' + ig + ')' },
              ans: S, wr: [[ig * G / I, 0], [G * (I - ig) / ig, 1], [ig * G, 2]] };
          } else {
            const Ig = r.pick([1, 2, 5, 10]), V = r.pick([5, 10, 15, 20, 50]), G = r.int(4, 40) * 5, ig = Ig / 1000;
            const Rs = V / ig - G;
            if (Rs <= 0 || !ok2(Rs) || !far(Rs, [V / ig, V / ig + G])) continue;
            return { v: { G, Ig, rng: V + ' V', kindI: 1, howI: 1, work: 'R = V ⁄ I<sub>g</sub> − G = ' + V + ' ⁄ ' + ig + ' − ' + G },
              ans: Rs, wr: [[V / ig, 3], [V / ig + G, 4], [ig * G, 2]] };
          }
        }
      },
      T: { en: { w: { kind: ['an ammeter', 'a voltmeter'], how: ['in parallel (shunt)', 'in series'] },
        q: 'A galvanometer of resistance <b>{G} Ω</b> gives full-scale deflection at <b>{Ig} mA</b>. To use it as {kind} of range <b>{rng}</b>, what resistance (in Ω) must be joined {how}?',
        s: 'I<sub>g</sub> = {Ig} mA. {work} = {ans} Ω.',
        t: ['The shunt carries only I − I<sub>g</sub>; the rest goes through the galvanometer.', 'Formula upside down: S = I<sub>g</sub>G/(I − I<sub>g</sub>).', 'I<sub>g</sub>G is the full-scale voltage of the galvanometer, not the resistance you need.', 'V/I<sub>g</sub> is the total resistance; subtract the galvanometer’s own G.', 'G is already part of the total V/I<sub>g</sub>: subtract it, do not add.'] } } },

    { id: 'mag6', type: 'mcq', make(r) {
        for (;;) {
          const N = r.pick([50, 100, 200]), I = r.pick([1, 2, 5]), A = r.pick([10, 20, 50, 100]), B = r.pick([0.1, 0.2, 0.5]), al = r.pick([30, 60]);
          const p = Math.round(N * I * A * B * 10); // NIAB = p/100000 N m
          const d = 2 * 100000, root = al === 30;
          const P1 = N * I * A * B / 10000;
          if (P1 > 2 || P1 < 0.01) continue;
          return { v: { N, I, A, B: DR.n(B), al, nab: DR.n(P1), cs: root ? '√3/2' : '1/2' }, ans: mkV(p, d, root),
            wr: [[mkV(p, d, !root), 0], [mkV(p, d * N, root), 1], [mkV(p * 100, d, root), 2]] };
        }
      },
      T: { en: { q: 'A rectangular coil of <b>{N} turns</b> and area <b>{A} cm²</b> carries <b>{I} A</b> in a uniform field of <b>{B} T</b>. The plane of the coil makes <b>{al}°</b> with the field. The torque on it (in N m) is',
        s: 'The normal to the coil makes 90° − {al}° with B, so τ = NIAB cos {al}°. NIAB = {N} × {I} × {A} × 10⁻⁴ × {B} = {nab}. τ = {nab} × {cs} = {ans} N m.',
        t: ['The {al}° is between the plane and B. The formula τ = NIAB sin θ uses the angle between the normal and B, so use cos {al}°.', 'Each of the {N} turns feels the torque: multiply by N.', '1 cm² = 10⁻⁴ m², not 10⁻² m².'] } } }
  ]);
})();
