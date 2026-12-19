// Exam Drill chapter: Laws of Motion (AP Inter 1st year physics / JEE Main). g = 10 m/s². Original problems.
(function () {
  DR.add('nlm', { subj: 'physics', name: { en: 'Laws of Motion' }, sub: { en: 'Connected blocks, pulleys, friction, lifts, impulse, inclines' } }, [
    { id: 'nl1', type: 'num', unit: 'N', make(r) {
        const m1 = r.int(1, 6), m2 = r.int(1, 6), a = r.int(1, 4), F = (m1 + m2) * a;
        return { v: { m1, m2, F, M: m1 + m2, a }, ans: m2 * a, wr: [[F, 0], [m1 * a, 1], [F / 2, 2]] };
      },
      T: { en: { q: 'Blocks of <b>{m1} kg</b> and <b>{m2} kg</b> touch on a smooth floor. A force of <b>{F} N</b> pushes the {m1} kg block. Find the force between the blocks (in N).',
        s: 'Both move together: a = F ⁄ (m₁ + m₂) = {F} ⁄ {M} = {a} m/s². The {m2} kg block is pushed only by the contact force: N = {m2} × {a} = {ans} N.',
        t: ['The full {F} N accelerates both blocks; the second block needs only its share.', 'That is the force needed for the {m1} kg block. The contact force moves the {m2} kg block.', 'The force is shared by mass, not split in half.'] } } },

    { id: 'nl2', type: 'num', unit: 'm/s²', make(r) {
        const [m1, m2] = r.pick([[3, 2], [4, 1], [6, 4], [7, 3], [5, 3], [9, 1], [3, 1]]);
        return { v: { m1, m2, d: m1 - m2, s: m1 + m2 }, ans: (m1 - m2) * 10 / (m1 + m2), wr: [[(m1 - m2) * 10 / m1, 0], [(m1 - m2) * 10, 1], [2 * m1 * m2 * 10 / (m1 + m2), 2]] };
      },
      T: { en: { q: 'Masses <b>{m1} kg</b> and <b>{m2} kg</b> hang over a light, smooth pulley. Find their acceleration (in m/s²). g = 10 m/s².',
        s: 'Net pull = ({m1} − {m2})g = {d} × 10 N. Total mass moved = {s} kg. a = {d} × 10 ⁄ {s} = {ans} m/s².',
        t: ['Divide by the total mass {s} kg: both blocks move.', 'That is the net force in newtons; divide by the total mass.', 'That is the string tension (in N), not the acceleration.'] } } },

    { id: 'nl3', type: 'num', unit: 'm/s²', make(r) {
        const m = r.pick([2, 4, 5, 10]), mu = r.pick([0.1, 0.2, 0.25, 0.5]), f = mu * m * 10;
        const moves = r() < .7, F = moves ? f + m * r.int(1, 4) : Math.max(1, Math.round(f / 2));
        return { v: { m, mu: DR.n(mu), F, f: DR.n(f) }, ans: moves ? (F - f) / m : 0, wr: [[F / m, 0], [(F + f) / m, 1], [(F - f) / m, 2]] };
      },
      T: { en: { q: 'A <b>{m} kg</b> block rests on a floor with μ = <b>{mu}</b>. A horizontal force of <b>{F} N</b> acts on it. Find its acceleration (in m/s²). g = 10 m/s².',
        s: 'Maximum friction = μmg = {mu} × {m} × 10 = {f} N. If F ≤ {f} N the block stays still (a = 0). Otherwise a = (F − {f}) ⁄ {m}. Answer: {ans} m/s².',
        t: ['You ignored friction.', 'Friction opposes the motion, so subtract it.', 'Friction cannot push the block backwards: if F is smaller than μmg, the block just stays at rest and a = 0.'] } } },

    { id: 'nl4', type: 'mcq', unit: 'N', make(r) {
        const m = r.pick([40, 50, 60, 70]), a = r.int(1, 4), up = r() < .5;
        return { v: { m, a, dirI: up ? 0 : 1, sg: up ? '+' : '−' }, ans: m * (10 + (up ? a : -a)), wr: [[m * (10 + (up ? -a : a)), 0], [m * 10, 1], [m * a, 2]] };
      },
      T: { en: { w: { dir: ['up', 'down'] }, q: 'A <b>{m} kg</b> person stands on a scale in a lift accelerating <b>{dir}</b> at <b>{a} m/s²</b>. What does the scale read (in N)? g = 10 m/s².',
        s: 'The scale pushes with N. N − mg = ±ma, so N = m(g {sg} a) = {m} × (10 {sg} {a}) = {ans} N.',
        t: ['Direction mix-up: accelerating up feels heavier, down feels lighter.', 'mg is the reading only when the lift moves at steady speed.', 'ma is the extra or missing force, not the whole reading.'] } } },

    { id: 'nl5', type: 'num', unit: 'N', make(r) {
        const g = r.pick([100, 200, 250, 400, 500]), v = r.pick([5, 10, 20]), t = r.pick([0.01, 0.02, 0.05, 0.1]);
        const m = g / 1000;
        return { v: { g, v, t: DR.n(t), m: DR.n(m), dp: DR.n(2 * m * v) }, ans: 2 * m * v / t, wr: [[m * v / t, 0], [2 * m * v, 1], [2 * g * v / t, 2]] };
      },
      T: { en: { q: 'A <b>{g} g</b> ball hits a wall at <b>{v} m/s</b> and bounces back at the same speed. Contact lasts <b>{t} s</b>. Find the average force on the ball (in N).',
        s: 'Change of momentum = m(v − (−v)) = 2mv = 2 × {m} × {v} = {dp} kg·m/s. Force = Δp ⁄ Δt = {dp} ⁄ {t} = {ans} N.',
        t: ['The ball reverses: the change is 2mv, not mv.', 'That is the impulse (in N·s). Divide by the contact time to get force.', 'Convert grams to kilograms first.'] } } },

    { id: 'nl6', type: 'num', unit: 'm/s²', make(r) {
        const mu = r.pick([0.25, 0.5, 0.125, 0.375]);
        return { v: { mu: String(mu), mc: String(0.8 * mu) }, ans: 10 * (0.6 - 0.8 * mu), wr: [[6, 0], [10 * (0.6 + 0.8 * mu), 1], [10 * (0.8 - 0.6 * mu), 2]] };
      },
      T: { en: { q: 'A block slides down a rough slope at angle θ with <b>sin θ = 3/5</b> (cos θ = 4/5). μ = <b>{mu}</b>. Find its acceleration (in m/s²). g = 10 m/s².',
        s: 'Down the slope: g sin θ = 6. Friction: μ g cos θ = {mu} × 10 × 0.8 = {mc} × 10. a = g(sin θ − μ cos θ) = 10 × (0.6 − {mc}) = {ans} m/s².',
        t: ['You ignored friction: 6 m/s² is for a smooth slope.', 'The block slides down, so friction acts up the slope: subtract it.', 'sin and cos swapped: the pull down the slope is g sin θ.'] } } }
  ]);
})();
