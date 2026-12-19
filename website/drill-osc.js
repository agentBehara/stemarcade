// Exam Drill chapter: Oscillations (AP Inter 1st year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr, P = (n, d) => fr(n, d, 'π');
  const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const R2 = x => Math.round(x * 100) / 100;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.02, Math.abs(a) * 0.01));

  DR.add('osc', { subj: 'physics', name: { en: 'Oscillations' }, sub: { en: 'SHM equations, speed and acceleration, springs, pendulum, energy, phase' } }, [
    { id: 'osc1', type: 'num', unit: 's', make(r) {
        const T = r.pick([1.2, 2.4, 3.6, 4.8, 6, 12]), ext = r() < 0.5;
        const ans = R2(ext ? T / 6 : T / 12), oth = R2(ext ? T / 12 : T / 6);
        return { v: { T: DR.n(T), stI: ext ? 1 : 0, dv: ext ? 6 : 12,
          fm: ext ? 'x = A cos(2πt ⁄ T) = A/2 ⇒ 2πt ⁄ T = π/3 ⇒ t = T/6' : 'x = A sin(2πt ⁄ T) = A/2 ⇒ 2πt ⁄ T = π/6 ⇒ t = T/12' },
          ans, wr: [[oth, 0], [R2(T / 8), 1], [R2(T / 4), 2]] };
      },
      T: { en: { w: { st: ['the mean position', 'an extreme position'] }, q: 'A particle does SHM with period <b>{T} s</b> and amplitude A. Starting from <b>{st}</b>, how long (in s) does it take to first reach x = <b>A/2</b>?',
        s: '{fm} = {T} ⁄ {dv} = {ans} s.',
        t: ['Starting point mixed up: from the mean position x = A sin ωt; from an extreme x = A cos ωt.', 'x does not change evenly with time, so A/2 is not reached at half of T/4.', 'T/4 is the time between the mean position and an extreme.'] } } },

    { id: 'osc2', type: 'num', unit: 'm/s²', make(r) {
        for (;;) {
          const A = r.pick([2, 4, 5, 10, 20, 25]), v = r.pick([0.2, 0.4, 0.5, 1, 2]), Am = A / 100;
          const a = v * v / Am, w = [v / Am, v * v / A, v * v / (2 * Am)];
          if (!nice(a) || w.some(x => !nice(x)) || new Set([a].concat(w)).size < 4 || !far(a, w)) continue;
          return { v: { A, v: DR.n(v), Am: DR.n(Am), w: DR.n(v / Am), v2: DR.n(v * v) }, ans: a, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'A particle in SHM has amplitude <b>{A} cm</b> and maximum speed <b>{v} m/s</b>. Find its maximum acceleration (in m/s²).',
        s: 'v<sub>max</sub> = Aω, so ω = {v} ⁄ {Am} = {w} rad/s. a<sub>max</sub> = Aω² = v<sub>max</sub>² ⁄ A = {v2} ⁄ {Am} = {ans} m/s².',
        t: ['That is ω (in rad/s). a<sub>max</sub> = Aω².', 'Change cm to m first.', 'v² = 2as is only for constant acceleration. In SHM a<sub>max</sub> = v<sub>max</sub>² ⁄ A.'] } } },

    { id: 'osc3', type: 'num', unit: 's', make(r) {
        const s = r.pick([0.4, 0.5, 0.8, 2, 2.5]), l = Math.round(s * s * 100);
        return { v: { l, lm: DR.n(s * s), s: DR.n(s) }, ans: R2(2 * s), wr: [[R2(20 / s), 0], [R2(20 * s), 1], [s, 2]] };
      },
      T: { en: { q: 'A simple pendulum is <b>{l} cm</b> long. Find its period (in s). Take g = 10 m/s² and π² = 10.',
        s: 'T = 2π√(l ⁄ g) = 2√(π² l ⁄ g) = 2√(10 × {lm} ⁄ 10) = 2 × {s} = {ans} s.',
        t: ['Ratio upside down: T = 2π√(l ⁄ g), with l on top.', 'Change cm to m first.', 'You dropped the 2 in 2π.'] } } },

    { id: 'osc4', type: 'num', unit: 's', make(r) {
        for (;;) {
          const k1 = r.pick([100, 200, 300, 400, 600]), k2 = r.pick([100, 200, 300, 400, 600]), ser = r() < 0.5, s = r.pick([0.2, 0.4, 0.5, 0.6, 0.8, 1]);
          const ks = k1 * k2 / (k1 + k2), kp = k1 + k2, ke = ser ? ks : kp, ko = ser ? kp : ks, m = s * s * ke / 10;
          if (!nice(ke) || !nice(m) || m < 0.1 || m > 50) continue;
          const T = q => R2(2 * Math.sqrt(10 * m / q));
          const ans = R2(2 * s), w = [T(ko), T(k1), R2(1 / (2 * s))];
          if (new Set([ans].concat(w)).size < 4) continue;
          return { v: { k1, k2, cmI: ser ? 0 : 1, m: DR.n(m), ke: DR.n(ke), kf: ser ? 'k = k₁k₂ ⁄ (k₁ + k₂)' : 'k = k₁ + k₂' }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { w: { cm: ['in series (one below the other)', 'in parallel (side by side)'] }, q: 'Two springs of force constants <b>{k1} N/m</b> and <b>{k2} N/m</b> are joined {cm} and a <b>{m} kg</b> mass hangs from them. Find the period of oscillation (in s). Take π² = 10.',
        s: '{kf} = {ke} N/m. T = 2π√(m ⁄ k) = 2√(10 × {m} ⁄ {ke}) = {ans} s.',
        t: ['Series and parallel mixed up: in parallel k = k₁ + k₂; in series 1 ⁄ k = 1 ⁄ k₁ + 1 ⁄ k₂.', 'Both springs act on the mass: combine them first.', 'That is the frequency 1 ⁄ T, not the period.'] } } },

    { id: 'osc5', type: 'num', unit: 'J', make(r) {
        for (;;) {
          const k = r.pick([100, 200, 400, 500, 800]), A = r.pick([4, 5, 6, 8, 10]), x = r.int(1, A - 1);
          const E = v => k * v / 20000, ans = E(A * A - x * x), w = [E(x * x), E(A * A), E((A - x) * (A - x))];
          if (!nice(ans) || w.some(y => !nice(y)) || new Set([ans].concat(w)).size < 4 || !far(ans, w)) continue;
          return { v: { k, A, x, Am: DR.n(A / 100), xm: DR.n(x / 100) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'A block on a spring of force constant <b>{k} N/m</b> oscillates with amplitude <b>{A} cm</b>. Find its kinetic energy (in J) when its displacement is <b>{x} cm</b>.',
        s: 'Total energy ½kA² stays fixed. KE = ½k(A² − x²) = ½ × {k} × ({Am}² − {xm}²) = {ans} J.',
        t: ['That is the potential energy ½kx² at that point.', 'That is the total energy ½kA². Subtract the PE.', 'Use A² − x², not (A − x)².'] } } },

    { id: 'osc6', type: 'mcq', make(r) {
        const [x0, sv, d] = r.pick([['A/2', '1/2', 6], ['√3A/2', '√3/2', 3]]), away = r() < 0.5;
        const n = away ? 1 : d - 1, ph = P(n, d);
        return { v: { x0, sv, dirI: away ? 0 : 1, sgI: away ? 0 : 1, p1: P(1, d).h, p2: P(d - 1, d).h }, ans: ph,
          wr: [[P(away ? d - 1 : 1, d), 0], [P(-n, d), 1], [P(d - 2 * n, 2 * d), 2]] };
      },
      T: { en: { w: { dir: ['away from the mean position', 'towards the mean position'], sg: ['positive', 'negative'] },
        q: 'A particle moves in SHM as x = A sin(ωt + φ). At t = 0 it is at x = <b>{x0}</b>, moving <b>{dir}</b>. Find φ.',
        s: 'At t = 0, sin φ = {sv}, so φ = {p1} or {p2}. The velocity Aω cos φ must be {sg}, so φ = {ans}.',
        t: ['Both {p1} and {p2} give x = {x0}. Use the direction of motion (the sign of cos φ) to choose.', 'x is positive, so sin φ > 0: φ cannot be negative here.', 'You solved cos φ = {sv} instead of sin φ = {sv}.'] } } }
  ]);
})();
