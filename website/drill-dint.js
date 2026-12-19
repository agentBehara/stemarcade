// Exam Drill chapter: Definite Integrals (AP Inter 2B / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const SU = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SU[c]).join('');
  // polynomial from [coef, power] pairs, highest power first
  const poly = ts => { let s = ''; ts.forEach(([c, p]) => { if (!c) return; const a = Math.abs(c); const x = p === 0 ? '' : p === 1 ? 'x' : 'x' + sup(p); s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + (a === 1 && p ? '' : a) + x; }); return s || '0'; };
  const IN = (a, b) => '∫<sub>' + a + '</sub><sup>' + b + '</sup>';

  DR.add('dint', { subj: 'maths', name: { en: 'Definite Integrals' }, sub: { en: 'Evaluation, properties, odd and even functions, area, limit of a sum' } }, [
    { id: 'dint1', type: 'num', make(r) {
        for (;;) {
          const a = r.int(1, 2), b = r.int(a + 1, 4), c = r.int(1, 3), d = r.int(-3, 3), e = r.int(0, 6);
          const Fn = t => c * t ** 3 + d * t * t + e * t, f = t => 3 * c * t * t + 2 * d * t + e;
          const ans = Fn(b) - Fn(a);
          if (!ans) continue;
          return { v: { a, b, f: poly([[3 * c, 2], [2 * d, 1], [e, 0]]), F: poly([[c, 3], [d, 2], [e, 1]]), Fb: DR.n(Fn(b)), Fa: DR.n(Fn(a)), I: IN(a, b) }, ans,
            wr: [[Fn(b), 0], [3 * c * (b ** 3 - a ** 3) + 2 * d * (b * b - a * a) + e * (b - a), 1], [f(b) - f(a), 2]] };
        }
      },
      T: { en: { q: 'Evaluate <b>{I} ({f}) dx</b>.',
        s: 'An antiderivative is F(x) = {F}. So the integral = F({b}) − F({a}) = {Fb} − ({Fa}) = {ans}.',
        t: ['You forgot to subtract F({a}) at the lower limit.', 'When the power goes up by 1, divide by the new power too.', 'You put the limits into the integrand itself; first find the antiderivative.'] } } },

    { id: 'dint2', type: 'mcq', make(r) {
        const m = r.int(1, 6), k = r.int(2, 5);
        return { v: { m, k, mk: fr(m, k), g: (m === 1 ? '' : m + ' ') + 'sin ' + k + 'x', I: IN(0, 'π/' + k) }, ans: fr(2 * m, k),
          wr: [[2 * m, 0], [fr(-2 * m, k), 1], [fr(m, k), 2]] };
      },
      T: { en: { q: '<b>{I} {g}</b> dx =',
        s: '∫ sin {k}x dx = −cos {k}x ⁄ {k}. So the value is {mk} × (−cos π + cos 0) = {mk} × (1 + 1) = {ans}.',
        t: ['Chain rule in reverse: divide by {k}.', 'Sign slip: ∫ sin = −cos, so you get −cos π + cos 0 = 2.', 'cos π = −1, not 0.'] } } },

    { id: 'dint3', type: 'num', make(r) {
        const a = r.int(1, 5), b = a + r.int(2, 9), S = a + b, n = r.pick([0, 2, 3, 4, 5]);
        const f = t => (n === 0 ? '√' + (t === 'x' ? 'x' : '(' + t + ')') : (t === 'x' ? 'x' : '(' + t + ')') + sup(n));
        const g1 = f('x'), g2 = f(S + ' − x');
        return { v: { a, b, S, ba: b - a, g1, g2, I: IN(a, b) }, ans: (b - a) / 2, wr: [[b - a, 0], [S / 2, 1], [0, 2]] };
      },
      T: { en: { q: 'Evaluate <b>{I} {g1} ⁄ ({g1} + {g2}) dx</b>.',
        s: 'Call it I. Use ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx: putting {S} − x for x gives I = ∫ {g2} ⁄ ({g2} + {g1}) dx. Add the two forms: 2I = ∫ 1 dx = {b} − {a} = {ba}. So I = {ans}.',
        t: ['That is 2I. Divide by 2.', 'The integral of 1 from {a} to {b} is {b} − {a}, not {a} + {b}.', 'The two forms add to 1; they do not cancel.'] } } },

    { id: 'dint4', type: 'num', make(r) {
        for (;;) {
          const a = r.int(1, 3), p = r.pick([-2, -1, 1, 2]), qq = r.int(-2, 3), q = 3 * qq, rr = r.int(-4, 4), s = r.int(0, 5);
          if (!rr || !qq || (p * a ** 4) % 2) continue;
          const half = qq * a ** 3 + s * a, ans = 2 * half, odd = p * a ** 4 / 2 + rr * a * a;
          if (!ans || !odd) continue;
          return { v: { a, f: poly([[p, 3], [q, 2], [rr, 1], [s, 0]]), od: poly([[p, 3], [rr, 1]]), ev: poly([[q, 2], [s, 0]]), EF: poly([[qq, 3], [s, 1]]), h: DR.n(half), I: IN('−' + a, a) }, ans,
            wr: [[0, 0], [half, 1], [ans + odd, 2]] };
        }
      },
      T: { en: { q: 'Evaluate <b>{I} ({f}) dx</b>.',
        s: 'On [−{a}, {a}] the odd part {od} integrates to 0. The even part gives 2 ∫<sub>0</sub><sup>{a}</sup> ({ev}) dx = 2[{EF}]<sub>0</sub><sup>{a}</sup> = 2 × ({h}) = {ans}.',
        t: ['Only the odd terms give 0. The even terms {ev} remain.', 'For an even function, ∫ from −a to a is <b>twice</b> ∫ from 0 to a.', 'The odd terms ({od}) give 0; do not double them.'] } } },

    { id: 'dint5', type: 'mcq', make(r) {
        const m = r.int(1, 2), n = r.int(1, 6), m2 = m * m, n3 = n ** 3;
        return { v: { cu: (m === 1 ? '' : m) + 'x²', li: (n === 1 ? '' : n) + 'x', xm: fr(n, m), L: fr(n3, 2 * m2), P: fr(n3, 3 * m2) }, ans: fr(n3, 6 * m2),
          wr: [[fr(n3, 2 * m2), 0], [fr(n3, 3 * m2), 1], [fr(5 * n3, 6 * m2), 2]] };
      },
      T: { en: { q: 'Find the area enclosed between <b>y = {cu}</b> and <b>y = {li}</b>.',
        s: 'They meet where {cu} = {li}: x = 0 and x = {xm}. Area = ∫<sub>0</sub><sup>{xm}</sup> ({li} − {cu}) dx = {L} − {P} = {ans}.',
        t: ['That is the area under the line only. Subtract the area under the parabola.', 'That is the area under the parabola only.', 'Between two curves, subtract the areas; do not add them.'] } } },

    { id: 'dint6', type: 'mcq', make(r) {
        const p = r.int(1, 4), p1 = p + 1, P2 = 2 ** p1, pw = p === 1 ? '' : sup(p);
        return { v: { pw, p1s: sup(p1), p1, P2, top: '(n + r)' + pw }, ans: fr(P2 - 1, p1),
          wr: [[fr(1, p1), 0], [fr(P2, p1), 1], [P2 - 1, 2]] };
      },
      T: { en: { q: 'lim<sub>n→∞</sub> Σ<sub>r=1</sub><sup>n</sup> <b>{top} ⁄ n{p1s}</b> =',
        s: 'Write the sum as (1/n) Σ (1 + r/n){pw}. As n → ∞ it becomes ∫<sub>0</sub><sup>1</sup> (1 + x){pw} dx = [(1 + x){p1s} ⁄ {p1}]<sub>0</sub><sup>1</sup> = ({P2} − 1) ⁄ {p1} = {ans}.',
        t: ['r/n becomes x, but the 1 in (1 + r/n) stays: integrate (1 + x){pw}, not x{pw}.', 'You forgot the lower limit: (1 + 0){p1s} = 1 must be subtracted.', 'Divide by the new power {p1}.'] } } }
  ]);
})();
