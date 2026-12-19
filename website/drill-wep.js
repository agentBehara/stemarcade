// Exam Drill chapter: Work, Energy and Power (AP Inter 1st year physics / JEE Main). g = 10 m/s². Original problems.
(function () {
  const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const R2 = x => Math.round(x * 100) / 100;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.02, Math.abs(a) * 0.01));

  DR.add('wep', { subj: 'physics', name: { en: 'Work, Energy and Power' }, sub: { en: 'Work by a force, work–energy theorem, springs, power, collisions' } }, [
    { id: 'wep1', type: 'num', unit: 'J', make(r) {
        const F = r.pick([10, 20, 25, 40, 50, 100]), d = r.pick([2, 3, 4, 5, 10]), th = r.pick([37, 53]);
        const c = th === 37 ? 0.8 : 0.6, s = 1.4 - c;
        return { v: { F, d, th, c: DR.n(c) }, ans: R2(F * d * c), wr: [[R2(F * d * s), 0], [F * d, 1], [R2(F * c), 2]] };
      },
      T: { en: { q: 'A box is pulled <b>{d} m</b> along a level floor by a force of <b>{F} N</b> acting at <b>{th}°</b> above the horizontal. Find the work done by this force (in J). Take sin 37° = cos 53° = 0.6, cos 37° = sin 53° = 0.8.',
        s: 'Only the part of the force along the motion does work: W = F d cos θ = {F} × {d} × {c} = {ans} J.',
        t: ['Use cos θ: θ is the angle between the force and the motion.', 'Only the horizontal part of the force does work here.', 'That is the horizontal force (in N). Multiply by the distance.'] } } },

    { id: 'wep2', type: 'num', unit: 'N', make(r) {
        for (;;) {
          const m = r.pick([1, 2, 4, 5, 10]), u = r.int(4, 12), v = r.int(1, u - 2), d = r.pick([2, 4, 5, 10, 20, 25]);
          const dK = m * (u * u - v * v) / 2, F = dK / d;
          if (!nice(F) || !nice(m * (u - v) * (u - v) / (2 * d)) || F > 500 || d === 2) continue;
          return { v: { m, u, v, d, u2: u * u, v2: v * v, dK: DR.n(dK) }, ans: F, wr: [[m * (u - v) * (u - v) / (2 * d), 0], [2 * F, 1], [dK, 2]] };
        }
      },
      T: { en: { q: 'A <b>{m} kg</b> block slides on a rough floor. Its speed falls from <b>{u} m/s</b> to <b>{v} m/s</b> over <b>{d} m</b>. Find the average friction force (in N).',
        s: 'Work–energy theorem: work by friction = loss of KE. F·d = ½m(u² − v²) = ½ × {m} × ({u2} − {v2}) = {dK} J. F = {dK} ⁄ {d} = {ans} N.',
        t: ['Use u² − v², not (u − v)²: square each speed first.', 'You forgot the ½ in KE = ½mv².', 'That is the loss of KE (in J). Divide by the distance to get the force.'] } } },

    { id: 'wep3', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const m = r.int(1, 5), H = r.pick([20, 30, 40, 45, 50, 60, 80, 100]), h = 5 * r.int(1, H / 5 - 1);
          if (2 * h === H) continue;
          return { v: { m, H, h, dh: H - h }, ans: m * 10 * (H - h), wr: [[m * 10 * h, 0], [m * 10 * H, 1], [m * (H - h), 2]] };
        }
      },
      T: { en: { q: 'A <b>{m} kg</b> stone is dropped from a height of <b>{H} m</b>. Find its kinetic energy (in J) when it is <b>{h} m</b> above the ground. Ignore air resistance; g = 10 m/s².',
        s: 'Energy is conserved: KE gained = PE lost = mg(H − h) = {m} × 10 × {dh} = {ans} J.',
        t: ['That is the PE still left at {h} m. KE comes from the PE lost: use the distance fallen.', 'That is the KE just before it hits the ground.', 'Multiply by g = 10 m/s².'] } } },

    { id: 'wep4', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const k = r.pick([100, 200, 400, 500, 800, 1000, 1200]), x1 = r.int(1, 5), x2 = x1 + r.int(1, 6);
          const W = k * (x2 * x2 - x1 * x1) / 20000, w0 = k * (x2 - x1) * (x2 - x1) / 20000;
          if (!nice(W) || !nice(w0) || W < 0.05 || !far(W, [w0])) continue;
          return { v: { k, x1, x2, a1: DR.n(x1 / 100), a2: DR.n(x2 / 100) }, ans: W, wr: [[w0, 0], [2 * W, 1], [W * 10000, 2]] };
        }
      },
      T: { en: { q: 'A spring of force constant <b>{k} N/m</b> is already stretched by <b>{x1} cm</b>. How much work (in J) is needed to stretch it further, to a total stretch of <b>{x2} cm</b>?',
        s: 'Work = increase in spring energy = ½k(x₂² − x₁²). In metres x₁ = {a1}, x₂ = {a2}: ½ × {k} × ({a2}² − {a1}²) = {ans} J.',
        t: ['Use x₂² − x₁², not (x₂ − x₁)²: the spring was already stretched.', 'Spring energy is ½kx²: you forgot the ½.', 'Change cm to m before squaring.'] } } },

    { id: 'wep5', type: 'num', unit: 'W', make(r) {
        for (;;) {
          const m = r.pick([20, 50, 100, 200, 500]), h = r.pick([5, 10, 12, 15, 20, 30]), t = r.pick([5, 10, 20, 25, 50]), e = r.pick([50, 60, 75, 80, 90]);
          const Po = m * 10 * h / t, Pi = Po * 100 / e;
          if (!nice(Po) || !nice(Pi) || !nice(Po * e / 100)) continue;
          return { v: { m, h, t, e, Po: DR.n(Po) }, ans: Pi, wr: [[Po * e / 100, 0], [Po, 1], [m * 10 * h, 2]] };
        }
      },
      T: { en: { q: 'A motor lifts a <b>{m} kg</b> load through <b>{h} m</b> at steady speed in <b>{t} s</b>. Its efficiency is <b>{e}%</b>. Find the electrical power input (in W). g = 10 m/s².',
        s: 'Useful power = mgh ⁄ t = {m} × 10 × {h} ⁄ {t} = {Po} W. Input = useful ⁄ efficiency = {Po} × 100 ⁄ {e} = {ans} W.',
        t: ['Input power must be more than the useful power: divide by the efficiency.', 'That is the useful (output) power. The motor wastes some energy, so it needs more input.', 'That is the energy (in J). Divide by the time.'] } } },

    { id: 'wep6', type: 'num', unit: 'm/s', make(r) {
        for (;;) {
          const m1 = r.int(1, 6), m2 = r.int(1, 6), u = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), e = r.pick([0.25, 0.5, 0.75, 1]);
          if (m1 === m2) continue;
          const v2 = m1 * u * (1 + e) / (m1 + m2), w = [m1 * u / (m1 + m2), e * u, m1 * u / m2];
          if (!nice(v2) || w.some(x => !nice(x)) || new Set([v2].concat(w)).size < 4) continue;
          return { v: { m1, m2, u, e: DR.n(e), eu: DR.n(e * u), e1: DR.n(1 + e), M: m1 + m2 }, ans: v2, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'A <b>{m1} kg</b> ball moving at <b>{u} m/s</b> hits a <b>{m2} kg</b> ball at rest head-on. The coefficient of restitution is <b>{e}</b>. Find the speed of the {m2} kg ball after the collision (in m/s).',
        s: 'Momentum: {m1} × {u} = {m1}v₁ + {m2}v₂. Restitution: v₂ − v₁ = e·u = {eu}. Solving: v₂ = m₁u(1 + e) ⁄ (m₁ + m₂) = {m1} × {u} × {e1} ⁄ {M} = {ans} m/s.',
        t: ['That is the common speed when the balls stick together (e = 0).', 'e·u is the speed of separation v₂ − v₁, not v₂ itself.', 'The first ball does not stop: it keeps some momentum. Use momentum and e together.'] } } }
  ]);
})();
