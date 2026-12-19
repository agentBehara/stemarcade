// Exam Drill chapter: De Moivre's Theorem (AP Inter 2A / JEE Main). Original problems.
(function () {
  const U = [{ h: '1', k: 'u0', x: 1 }, { h: 'i', k: 'u1', x: 1000 }, { h: '−1', k: 'u2', x: -1 }, { h: '−i', k: 'u3', x: -1000 }];
  const uq = t => U[(((t % 360) + 360) % 360) / 90];

  DR.add('dmv', { subj: 'maths', name: { en: "De Moivre's Theorem" }, sub: { en: 'Powers of cos θ + i sin θ, cube roots of unity, nth roots, (1 + i)ⁿ' } }, [
    { id: 'dmv1', type: 'mcq', make(r) {
        const A = [10, 15, 18, 20, 30, 36, 40, 45];
        for (;;) {
          const al = r.pick(A), be = r.pick(A), p = r.int(2, 9), q = r.int(2, 9);
          const T = p * al - q * be;
          if (T % 90 || al === be) continue;
          const ans = uq(T), plus = uq(p * al + q * be), neg = uq(-T);
          const wr = U.filter(u => u !== ans).map(u => [u, u === plus ? 0 : u === neg ? 1 : 2]);
          return { v: { al, be, p, q, pa: p * al, qb: q * be, T: DR.n(T) }, ans, wr };
        }
      },
      T: { en: { q: 'Simplify <b>(cos {al}° + i sin {al}°)<sup>{p}</sup> (cos {be}° − i sin {be}°)<sup>{q}</sup></b>.',
        s: 'cos θ − i sin θ = cos(−θ) + i sin(−θ). By De Moivre the product is cos({pa}° − {qb}°) + i sin({pa}° − {qb}°) = cos {T}° + i sin {T}° = {ans}.',
        t: ['cos β − i sin β is cis(−β): subtract its angle, do not add it.', 'Sign slip in i sin: the angle {T}° must keep its sign.', 'Check cos and sin of the final angle: cos 90° = 0, sin 90° = 1, cos 180° = −1.'] } } },

    { id: 'dmv2', type: 'num', make(r) {
        const n = r.pick([3, 5, 7, 9]), s = n % 3 ? -1 : 2;
        const ans = (-2) ** n * s;
        return { v: { n, s: DR.n(s) }, ans, wr: [[2 ** n * s, 0], [(-2) ** n * (n % 3 ? 2 : -1), 1], [-2 * s, 2]] };
      },
      T: { en: { q: 'If ω is a non-real cube root of unity, find <b>(1 − ω + ω²)<sup>{n}</sup> + (1 + ω − ω²)<sup>{n}</sup></b>.',
        s: '1 + ω + ω² = 0, so 1 + ω² = −ω and 1 + ω = −ω². The sum is (−2ω)<sup>{n}</sup> + (−2ω²)<sup>{n}</sup> = (−2)<sup>{n}</sup>(ω<sup>{n}</sup> + ω<sup>2·{n}</sup>). Here ω<sup>{n}</sup> + ω<sup>2·{n}</sup> = {s}, so the value is {ans}.',
        t: ['1 + ω² = −ω, not ω: keep the minus sign.', 'ωⁿ + ω²ⁿ = 2 when 3 divides n, and −1 otherwise. You swapped the cases.', '(−2ω)ⁿ = (−2)ⁿ ωⁿ: the power applies to the −2 as well.'] } } },

    { id: 'dmv3', type: 'num', make(r) {
        let a, b; do { a = r.int(2, 5); b = r.int(2, 5); } while (a === b);
        return { v: { a, b, q: a * a - a * b + b * b }, ans: a ** 3 + b ** 3, wr: [[(a + b) ** 3, 0], [(a + b) * (a * a + a * b + b * b), 1], [3 * (a ** 3 + b ** 3), 2]] };
      },
      T: { en: { q: 'ω is a non-real cube root of unity. x = <b>{a} + {b}</b>, y = <b>{a}ω + {b}ω²</b>, z = <b>{a}ω² + {b}ω</b>. Find <b>xyz</b>.',
        s: 'yz = {a}² + {b}² + {a}·{b}(ω + ω²) = {a}² + {b}² − {a}·{b} = {q} (using ω³ = 1, ω + ω² = −1). xyz = ({a} + {b}) × {q} = {a}³ + {b}³ = {ans}.',
        t: ['y and z are not equal to x: ω ≠ 1.', 'ω + ω² = −1, not 1.', '3(a³ + b³) is x³ + y³ + z³, not xyz.'] } } },

    { id: 'dmv4', type: 'num', make(r) {
        for (;;) {
          const c = r.int(2, 4), n = r.int(3, 5);
          if (c ** n > 300) continue;
          const L = n === 3 ? '1, α, α²' : '1, α, α², …, α<sup>' + (n - 1) + '</sup>', Pr = n === 3 ? '(' + c + ' − α)(' + c + ' − α²)' : '(' + c + ' − α)(' + c + ' − α²)…(' + c + ' − α<sup>' + (n - 1) + '</sup>)';
          return { v: { c, n, L, Pr, cn: c ** n - 1, c1: c - 1 }, ans: (c ** n - 1) / (c - 1), wr: [[c ** n - 1, 0], [c ** n, 1], [c ** (n - 1), 2]] };
        }
      },
      T: { en: { q: '{L} are the roots of x<sup>{n}</sup> = 1. Find <b>{Pr}</b>.',
        s: 'xⁿ − 1 = (x − 1)(x − α)…(x − αⁿ⁻¹). Divide by x − 1 and put x = {c}: the product = ({c}<sup>{n}</sup> − 1) ⁄ ({c} − 1) = {cn} ⁄ {c1} = {ans}.',
        t: ['The factor (x − 1) for the root 1 is not in the product: divide by {c} − 1.', 'xⁿ − 1 has the − 1: the product comes from {c}<sup>{n}</sup> − 1.', 'The roots αᵏ are not 0; you cannot drop them from each bracket.'] } } },

    { id: 'dmv5', type: 'num', make(r) {
        const k = r.int(1, 4), n = 4 * k, s = k % 2 ? -1 : 1, ans = 2 * (-4) ** k;
        return { v: { n, h: 2 * k, k, c: DR.n(s), p: 2 ** (2 * k) }, ans, wr: [[-ans, 0], [2 * s * 2 ** n, 1], [(-4) ** k, 2]] };
      },
      T: { en: { q: 'Find <b>(1 + i)<sup>{n}</sup> + (1 − i)<sup>{n}</sup></b>.',
        s: '1 ± i = √2 (cos 45° ± i sin 45°). By De Moivre the sum is 2 · (√2)<sup>{n}</sup> cos({n} × 45°) = 2 × {p} × ({c}) = {ans}.',
        t: ['Sign slip: (1 + i)⁴ = (2i)² = −4.', '|1 + i| = √2, not 2.', 'You found only one term. The imaginary parts cancel and the real parts add.'] } } },

    { id: 'dmv6', type: 'num', make(r) {
        const [z, th, n] = r.pick([['1 + i√3', 60, 3], ['1 + i√3', 60, 6], ['1 + i√3', 60, 9], ['√3 + i', 30, 6], ['−1 + i√3', 120, 3], ['−1 + i√3', 120, 6], ['1 − i√3', -60, 3], ['√3 − i', -30, 6], ['−√3 + i', 150, 6]]);
        const s = Math.round(Math.cos(n * th * Math.PI / 180)), ans = s * 2 ** n;
        return { v: { z, th: DR.n(th), n, nt: DR.n(n * th), p: 2 ** n, c: DR.n(s) }, ans, wr: [[-ans, 0], [s * 2 * n, 1], [s, 2]] };
      },
      T: { en: { q: 'Find <b>({z})<sup>{n}</sup></b>.',
        s: '{z} = 2(cos {th}° + i sin {th}°). By De Moivre, ({z})<sup>{n}</sup> = 2<sup>{n}</sup>(cos {nt}° + i sin {nt}°) = {p} × ({c}) = {ans}.',
        t: ['Check the argument and the sign of cos {nt}°.', 'rⁿ means 2 to the power {n}, not 2 × {n}.', 'You forgot the modulus: multiply by 2<sup>{n}</sup>.'] } } }
  ]);
})();
