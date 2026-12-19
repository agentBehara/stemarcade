// Exam Drill chapter: Ray Optics (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => isFinite(x) && Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const c = x => Math.round(x * 1e6) / 1e6;
  const S = (h, x) => ({ h, k: 's' + h, x });
  const fr = DR.fr;
  const R2 = S('√2', Math.SQRT2), R3 = S('√3', Math.sqrt(3));
  const sq = (n, d, x) => S('<span class="fr"><i>' + n + '</i><i>' + d + '</i></span>', x);
  DR.add('ray', { subj: 'physics', name: { en: 'Ray Optics' }, sub: { en: 'Mirrors, lenses, power, refraction, prisms, microscope' } }, [
    { id: 'ray1', type: 'num', unit: 'cm', make(r) {
        for (;;) {
          const F = r.pick([10, 12, 15, 20, 24, 30]), U = r.int(F + 2, 4 * F), v = c(U * F / (U - F));
          if (Number.isInteger(v) && v !== U) return { v: { F, U }, ans: v, wr: [[c(U * F / (U + F)), 0], [U - F, 1], [c((U - F) / (U * F)), 2]] };
        }
      },
      T: { en: { q: 'An object is placed <b>{U} cm</b> in front of a concave mirror of focal length <b>{F} cm</b>. How far from the mirror is the image formed (in cm)?',
        s: 'With signs: u = −{U}, f = −{F}. 1 ⁄ v = 1 ⁄ f − 1 ⁄ u = −1 ⁄ {F} + 1 ⁄ {U}. So |v| = {U}·{F} ⁄ ({U} − {F}) = {ans} cm, in front of the mirror (real image).',
        t: ['Sign error: u and f are both negative for a concave mirror, so 1/v = −1/{F} + 1/{U}.', 'Distances do not simply subtract. Use 1/v + 1/u = 1/f.', 'That is 1/v. Take the reciprocal at the end.'] } } },

    { id: 'ray2', type: 'num', unit: 'cm', make(r) {
        for (;;) {
          const F = r.pick([10, 12, 15, 20, 25, 30]), U = r.int(F + 2, 4 * F), h = r.int(1, 6);
          const v = c(U * F / (U - F)), hi = c(h * F / (U - F));
          if (Number.isInteger(v) && ok2(hi) && hi !== h) return { v: { F, U, h, vv: v }, ans: hi, wr: [[c(h * (U - F) / F), 0], [h, 1], [c(h * F / (U + F)), 2]] };
        }
      },
      T: { en: { q: 'A <b>{h} cm</b> tall object stands <b>{U} cm</b> from a convex lens of focal length <b>{F} cm</b>. Find the height of the image (in cm).',
        s: '1 ⁄ v − 1 ⁄ u = 1 ⁄ f with u = −{U}: 1 ⁄ v = 1 ⁄ {F} − 1 ⁄ {U}, so v = {vv} cm. Magnification |m| = v ⁄ |u| = {vv} ⁄ {U}. Image height = {h} × {vv} ⁄ {U} = {ans} cm (inverted).',
        t: ['Magnification upside down: m = v/u, not u/v.', 'A lens changes the size: image height = m × object height.', 'Sign error in the lens formula: u is negative, so 1/v = 1/f − 1/{U}.'] } } },

    { id: 'ray3', type: 'num', unit: 'D', make(r) {
        for (;;) {
          const f1 = r.pick([10, 20, 25, 40, 50, 100]), f2 = r.pick([10, 20, 25, 40, 50, 100]);
          if (f1 === f2) continue;
          const P1 = 100 / f1, P2 = 100 / f2, P = c(P1 - P2);
          if (ok2(P) && ok2(100 / P) && ok2(P1) && ok2(P2)) return { v: { f1, f2, P1: DR.n(P1), P2: DR.n(P2) }, ans: P, wr: [[c(P1 + P2), 0], [c(1 / f1 - 1 / f2), 1], [c(100 / P), 2]] };
        }
      },
      T: { en: { q: 'A convex lens of focal length <b>{f1} cm</b> is kept in contact with a concave lens of focal length <b>{f2} cm</b>. Find the power of the combination (in D).',
        s: 'P = 100 ⁄ f(cm). Convex: +{P1} D. Concave: −{P2} D. Powers add: P = {P1} − {P2} = {ans} D.',
        t: ['A concave lens has negative power. Subtract its power.', 'Power in dioptres needs f in metres: P = 100/f(cm).', 'That is the focal length of the combination in cm, not its power.'] } } },

    { id: 'ray4', type: 'num', unit: 'cm', make(r) {
        for (;;) {
          const [n, d] = r.pick([[3, 4], [2, 3], [3, 5], [5, 8], [4, 5]]), D = 6 * r.int(2, 15);
          const s = n / d, a = c(D * s);
          if (ok2(a) && ok2(D / s) && ok2(D / s - D)) return { v: { n, d, D }, ans: a, wr: [[c(D / s), 0], [c(D - a), 1], [c(D / s - D), 2]] };
        }
      },
      T: { en: { q: 'The critical angle C for light going from a liquid to air has sin C = <b>{n}/{d}</b>. A coin lies <b>{D} cm</b> deep in this liquid. Seen from straight above, how deep does it appear (in cm)?',
        s: 'μ = 1 ⁄ sin C = {d} ⁄ {n}. Apparent depth = real depth ⁄ μ = {D} × {n} ⁄ {d} = {ans} cm.',
        t: ['You multiplied by μ. The coin looks raised, so divide by μ.', 'That is how much the coin seems raised (the shift), not its apparent depth.', 'You used (μ − 1). Apparent depth = real depth/μ.'] } } },

    { id: 'ray5', type: 'mcq', make(r) {
        const k = r.pick([
          [60, 30, R2, fr(3, 2), sq('√6', 3, Math.sqrt(6) / 3), sq('√2', 2, Math.SQRT2 / 2)],
          [60, 60, R3, 2, 1, sq('√3', 3, Math.sqrt(3) / 3)],
          [90, 30, sq('√6', 2, Math.sqrt(6) / 2), fr(4, 3), sq('√3', 2, Math.sqrt(3) / 2), sq('√6', 3, Math.sqrt(6) / 3)]]);
        const [A, dm] = k;
        return { v: { A, dm, h: (A + dm) / 2, a2: A / 2 }, ans: k[2], wr: [[k[3], 0], [k[4], 1], [k[5], 2]] };
      },
      T: { en: { q: 'A prism of angle <b>{A}°</b> gives a minimum deviation of <b>{dm}°</b>. Find its refractive index.',
        s: 'μ = sin((A + δ<sub>m</sub>) ⁄ 2) ⁄ sin(A ⁄ 2) = sin {h}° ⁄ sin {a2}° = {ans}.',
        t: ['Use the sines of the angles, not the angles themselves.', 'The bottom is sin(A/2), not sin A.', 'Formula upside down: sin((A + δₘ)/2) goes on top.'] } } },

    { id: 'ray6', type: 'num', make(r) {
        const fe = r.pick([2.5, 5, 12.5]), mo = r.int(4, 20), k = 25 / fe;
        return { v: { fe: DR.n(fe), mo, k, k1: k + 1 }, ans: mo * (1 + k), wr: [[mo * k, 0], [mo + 1 + k, 1], [c(mo * (1 + fe / 25)), 2]] };
      },
      T: { en: { q: 'In a compound microscope the objective makes an image <b>{mo} times</b> the size of the object. The eyepiece has focal length <b>{fe} cm</b>. The final image is at the near point (25 cm). Find the magnifying power.',
        s: 'Eyepiece (image at near point): mₑ = 1 + D ⁄ fₑ = 1 + 25 ⁄ {fe} = {k1}. Total M = m₀ × mₑ = {mo} × {k1} = {ans}.',
        t: ['D/fₑ is for the final image at infinity. At the near point mₑ = 1 + D/fₑ.', 'Magnifications multiply, they do not add.', 'Eyepiece ratio upside down: mₑ = 1 + D/fₑ.'] } } }
  ]);
})();
