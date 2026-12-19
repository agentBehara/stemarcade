// Exam Drill chapter: Kinematics (AP Inter 1st year physics / JEE Main). g = 10 m/s². Original problems.
(function () {
  DR.add('kin', { subj: 'physics', name: { en: 'Kinematics' }, sub: { en: 'Equations of motion, stopping distance, projectiles, relative motion, free fall' } }, [
    { id: 'kn1', type: 'num', unit: 'm', make(r) {
        const u = r.int(0, 10), a = r.int(1, 6), t = r.int(2, 8);
        return { v: { u, a, t, ut: u * t, h: a * t * t / 2 }, ans: u * t + a * t * t / 2, wr: [[u * t + a * t * t, 0], [a * t * t / 2, 1], [(u + a * t) * t, 2]] };
      },
      T: { en: { q: 'A body starts with speed <b>{u} m/s</b> and accelerates at <b>{a} m/s²</b> for <b>{t} s</b>. How far does it go (in m)?',
        s: 's = ut + ½at² = {u} × {t} + ½ × {a} × {t}² = {ut} + {h} = {ans} m.',
        t: ['You forgot the ½ in ½at².', 'You left out the ut part: it already had speed {u} m/s at the start.', 'Final speed × time overestimates: the speed was lower at the start. Use the average speed.'] } } },

    { id: 'kn2', type: 'num', unit: 'm', make(r) {
        const a = r.pick([2, 4, 5, 8, 10]), u = r.pick([10, 20, 30, 40]);
        return { v: { u, a, u2: u * u, a2: 2 * a }, ans: u * u / (2 * a), wr: [[u * u / a, 0], [u / a, 1], [u / (2 * a), 2]] };
      },
      T: { en: { q: 'A car moving at <b>{u} m/s</b> brakes with a steady deceleration of <b>{a} m/s²</b>. What is its stopping distance (in m)?',
        s: 'v² = u² − 2as with v = 0, so s = u² ⁄ 2a = {u2} ⁄ {a2} = {ans} m.',
        t: ['You dropped the 2 in v² = u² − 2as.', 'u ⁄ a is the stopping time in seconds, not the distance.', 'Square the speed: s = u² ⁄ 2a.'] } } },

    { id: 'kn3', type: 'num', unit: 'm', make(r) {
        const th = r.pick([15, 45, 75]), u = r.pick([10, 20, 30, 40]), s2 = th === 45 ? 1 : 0.5;
        return { v: { th, u, th2: 2 * th, s2: th === 45 ? '1' : '½', u2: u * u }, ans: u * u * s2 / 10, wr: [[u * u * s2 / 20, 0], [2 * u * u * s2 / 10, 1], [u * u / 10, 2]] };
      },
      T: { en: { q: 'A ball is thrown at <b>{u} m/s</b> at <b>{th}°</b> above the ground. Find its horizontal range (in m). Take g = 10 m/s².',
        s: 'R = u² sin 2θ ⁄ g. sin {th2}° = {s2}, so R = {u2} × {s2} ⁄ 10 = {ans} m.',
        t: ['That is half the range. R = u² sin 2θ ⁄ g has no ½.', 'sin 2θ already includes the 2 from 2 sin θ cos θ; do not double it again.', 'You ignored the angle. Only 45° gives the full u² ⁄ g.'] } } },

    { id: 'kn4', type: 'mcq', unit: 's', make(r) {
        const th = r.pick([30, 90]), u = r.pick([10, 20, 30, 40, 50]), s = th === 30 ? 0.5 : 1;
        return { v: { th, u, s: th === 30 ? '½' : '1' }, ans: 2 * u * s / 10, wr: [[u * s / 10, 0], [2 * u / 10, 1], [u * s / 20, 2]] };
      },
      T: { en: { q: 'A stone is thrown at <b>{u} m/s</b> at <b>{th}°</b> to the horizontal. How long is it in the air (g = 10 m/s²)?',
        s: 'Time of flight T = 2u sin θ ⁄ g = 2 × {u} × {s} ⁄ 10 = {ans} s.',
        t: ['That is the time to reach the top. The flight takes twice as long.', 'Only the vertical part of the speed, u sin θ, decides the flight time.', 'Up and down: T = 2u sin θ ⁄ g, not u sin θ ⁄ 2g.'] } } },

    { id: 'kn5', type: 'num', unit: 's', make(r) {
        const [vs, ms] = r.pick([[54, 15], [72, 20], [90, 25], [108, 30]]);
        const v1 = r.pick([18, 36, 54].filter(x => x < vs)), v2 = vs - v1;
        const k = r.int(2, 6), L = ms * k * 5, L1 = r.pick([100, 125, 150, 175, 200].filter(x => x < L)) || Math.round(L / 2), L2 = L - L1;
        return { v: { v1, v2, L1, L2, vs, ms, L }, ans: L / ms, wr: [[v1 === v2 ? NaN : L / (Math.abs(v1 - v2) * 5 / 18), 0], [L1 / ms, 1], [L / vs, 2]] };
      },
      T: { en: { q: 'Trains <b>{L1} m</b> and <b>{L2} m</b> long run on parallel tracks in <b>opposite directions</b> at <b>{v1} km/h</b> and <b>{v2} km/h</b>. How long do they take to cross each other (in s)?',
        s: 'Relative speed = {v1} + {v2} = {vs} km/h = {vs} × 5⁄18 = {ms} m/s. Distance = sum of lengths = {L} m. Time = {L} ⁄ {ms} = {ans} s.',
        t: ['Opposite directions: speeds add. Subtract only for the same direction.', 'To cross completely, the trains cover both lengths: {L1} + {L2}.', 'Convert km/h to m/s (× 5⁄18) before dividing metres by speed.'] } } },

    { id: 'kn6', type: 'mcq', unit: 'm', make(r) {
        const n = r.int(2, 8);
        return { v: { n, n2: 2 * n - 1 }, ans: 5 * (2 * n - 1), wr: [[5 * n * n, 0], [10 * n, 1], [5 * (2 * n + 1), 2]] };
      },
      T: { en: { q: 'A stone is dropped from rest. How far does it fall <b>during the {n}th second</b>? (g = 10 m/s²)',
        s: 'Distance in the nth second = u + g(2n − 1) ⁄ 2 = 0 + 10 × {n2} ⁄ 2 = {ans} m.',
        t: ['That is the total distance in {n} seconds, not the distance during the {n}th second alone.', 'That is the speed after {n} s (in m/s), not a distance.', 'It is (2n − 1), not (2n + 1).'] } } }
  ]);
})();
