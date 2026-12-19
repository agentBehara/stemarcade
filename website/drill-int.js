// Exam Drill chapter: Integration (AP Inter 2B / JEE Main). Original problems.
// Answers are expressions, so options are custom values {h, k, x}: x is just an index (0 = answer).
(function () {
  const F = (t, b) => '<span class="fr"><i>' + t + '</i><i>' + b + '</i></span>';
  const SU = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SU[c]).join('');
  const X = p => (p === 0 ? '' : p === 1 ? 'x' : 'x' + sup(p));
  const E = (h, i) => ({ h, k: 'e' + h, x: i });
  // options must be 4 different expressions; returns null if two coincide
  const pack = (v, a, w) => { const hs = [a].concat(w.map(z => z[0])); if (new Set(hs).size !== 4) return null; return { v, ans: E(a, 0), wr: w.map((z, i) => [E(z[0], i + 1), z[1]]) }; };
  const lin = (c, root) => 'x' + (root < 0 ? ' + ' + (-root) : ' − ' + root); // x − root
  const ex = a => 'e<sup>' + (a === 1 ? '' : a) + 'x</sup>';

  DR.add('int', { subj: 'maths', name: { en: 'Integration' }, sub: { en: 'Power rule, substitution, by parts, standard forms, partial fractions' } }, [
    { id: 'int1', type: 'mcq', make(r) {
        for (;;) {
          const n = r.int(2, 5), k = r.int(1, 4), b = r.int(1, 9), a = k * (n + 1), n1 = n + 1;
          const kk = k === 1 ? '' : k, bx = (b === 1 ? '' : b) + 'x';
          const m = pack({ a, n: sup(n), b, bx, n1, n1s: sup(n1) },
            kk + X(n1) + ' + ' + bx + ' + C',
            [[a + X(n1) + ' + ' + bx + ' + C', 0], [a * n + X(n - 1) + ' + C', 1], [kk + X(n1) + ' + C', 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: '∫ (<b>{a}x{n} + {b}</b>) dx =',
        s: '∫xⁿ dx = xⁿ⁺¹ ⁄ (n + 1). So ∫{a}x{n} dx = {a}x{n1s} ⁄ {n1} and ∫{b} dx = {bx}. Answer: {ans}.',
        t: ['Raise the power by 1 and also divide by the new power {n1}.', 'You differentiated instead of integrating.', 'The constant {b} integrates to {bx}, not to 0.'] } } },

    { id: 'int2', type: 'mcq', make(r) {
        for (;;) {
          const n = r.int(2, 5), c = r.int(1, 9), n1 = n + 1, B = '(x² + ' + c + ')' + sup(n1);
          const m = pack({ n: sup(n), c, n1, n1s: sup(n1), d2: 2 * n1 },
            F(B, 2 * n1) + ' + C',
            [[F(B, n1) + ' + C', 0], [(n1 % 2 ? F('2' + B, n1) : F(B, n1 / 2)) + ' + C', 1], [F('x²' + B, 4 * n1) + ' + C', 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: '∫ <b>x (x² + {c}){n}</b> dx =',
        s: 'Put t = x² + {c}. Then dt = 2x dx, so x dx = dt ⁄ 2. ∫ t{n} dt ⁄ 2 = t{n1s} ⁄ {d2}. Answer: {ans}.',
        t: ['x dx = dt ⁄ 2: you forgot the ½.', 'Since dt = 2x dx, divide by 2; do not multiply.', 'You cannot integrate x and the bracket separately and multiply the results.'] } } },

    { id: 'int3', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(2, 4), a2 = a * a, kind = r.int(0, 1);
          let m;
          if (kind === 0) {
            const e = ex(a);
            m = pack({ a, g: e, v1: F(e, a), uv: F('x' + e, a), f: 'x' + e },
              F(e + '(' + a + 'x − 1)', a2) + ' + C',
              [[F(e + '(' + a + 'x + 1)', a2) + ' + C', 0], [F(e + '(x − 1)', a) + ' + C', 1], [F('x' + e, a) + ' + C', 2]]);
          } else {
            const s = 'sin ' + a + 'x', c = 'cos ' + a + 'x';
            m = pack({ a, g: c, v1: F(s, a), uv: F('x ' + s, a), f: 'x ' + c },
              F('x ' + s, a) + ' + ' + F(c, a2) + ' + C',
              [[F('x ' + s, a) + ' − ' + F(c, a2) + ' + C', 0], [F('x ' + s, a) + ' + ' + F(c, a) + ' + C', 1], [F('x ' + s, a) + ' + C', 2]]);
          }
          if (m) return m;
        }
      },
      T: { en: { q: '∫ <b>{f}</b> dx =',
        s: 'By parts with u = x, dv = {g} dx, so v = {v1}. ∫u dv = uv − ∫v du = {uv} − ∫{v1} dx = {ans}.',
        t: ['Sign slip in uv − ∫v du.', 'Integrating a second time divides by {a} again, giving {a}² below.', 'You dropped the − ∫v du part of the formula.'] } } },

    { id: 'int4', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(2, 7), a2 = a * a, kind = r.int(0, 1);
          const lg = F('1', 2 * a) + ' log|' + F('x − ' + a, 'x + ' + a) + '| + C';
          const m = kind === 0
            ? pack({ a, a2, den: '(x² + ' + a2 + ')', std: '∫ dx ⁄ (x² + a²) = (1/a) tan⁻¹(x/a) + C' },
              F('1', a) + ' tan⁻¹' + F('x', a) + ' + C',
              [['tan⁻¹' + F('x', a) + ' + C', 0], [F('1', a2) + ' tan⁻¹' + F('x', a2) + ' + C', 1], [lg, 2]])
            : pack({ a, a2, den: '√(' + a2 + ' − x²)', std: '∫ dx ⁄ √(a² − x²) = sin⁻¹(x/a) + C' },
              'sin⁻¹' + F('x', a) + ' + C',
              [[F('1', a) + ' sin⁻¹' + F('x', a) + ' + C', 0], ['sin⁻¹' + F('x', a2) + ' + C', 1], ['log|x + √(x² − ' + a2 + ')| + C', 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: '∫ <b>dx ⁄ {den}</b> =',
        s: 'Standard form: {std}. Here a² = {a2}, so a = {a}. Answer: {ans}.',
        t: ['Only ∫ dx ⁄ (x² + a²) has 1/a in front; ∫ dx ⁄ √(a² − x²) = sin⁻¹(x/a) has none.', 'Here a² = {a2}, so a = {a}. You used {a2} as a.', 'That standard form is for x² − a², not for this integral.'] } } },

    { id: 'int5', type: 'mcq', make(r) {
        for (;;) {
          const p = r.int(-4, 5), q = r.int(-5, 4);
          if (!p || !q || p - q < 2) continue;
          const d = p - q, fp = lin(1, p), fq = lin(1, q), s = p + q, pq = p * q;
          const quad = 'x²' + (s === 0 ? '' : (s > 0 ? ' − ' : ' + ') + (Math.abs(s) === 1 ? '' : Math.abs(s)) + 'x') + (pq > 0 ? ' + ' : ' − ') + Math.abs(pq);
          const m = pack({ quad, fp, fq, d },
            F('1', d) + ' log|' + F(fp, fq) + '| + C',
            [[F('1', d) + ' log|' + F(fq, fp) + '| + C', 0], ['log|' + F(fp, fq) + '| + C', 1], ['log|(' + fp + ')(' + fq + ')| + C', 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: '∫ <b>dx ⁄ ({quad})</b> =',
        s: '{quad} = ({fp})({fq}). Partial fractions: 1 ⁄ (({fp})({fq})) = (1/{d})[1 ⁄ ({fp}) − 1 ⁄ ({fq})]. Integrate each part: {ans}.',
        t: ['Order slip: the answer is (1/{d})(log|{fp}| − log|{fq}|), so ({fp}) goes on top.', 'You forgot the factor 1/{d} from the partial fractions.', '1 ⁄ (AB) is not 1/A + 1/B: split into partial fractions first.'] } } },

    { id: 'int6', type: 'mcq', make(r) {
        const L = [['sin x', 'cos x', a => a + ' sin x + cos x', 'cos x'], ['cos x', '−sin x', a => a + ' cos x − sin x', '(−sin x)'],
          ['x²', '2x', a => a + 'x² + 2x', '2x'], ['log x', '1/x', a => a + ' log x + 1/x', '(1/x)'],
          ['tan x', 'sec²x', a => a + ' tan x + sec²x', 'sec²x'], ['x³', '3x²', a => a + 'x³ + 3x²', '3x²']];
        for (;;) {
          const [f, fpt, sum, fp] = r.pick(L), a = r.int(2, 4), e = ex(a), P = g => (/^\d*x/.test(g) ? g + ' ' + e : e + ' ' + g);
          const m = pack({ a, e, f, fp: fpt, g: e + '(' + sum(a) + ')' },
            P(f) + ' + C',
            [[P(fp) + ' + C', 0], [a + (/^\d*x/.test(f) ? f + e : e + ' ' + f) + ' + C', 1], [F(P(f), a) + ' + C', 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: '∫ <b>{g}</b> dx =',
        s: 'd/dx [{e} f(x)] = {e}({a} f(x) + f′(x)). Here f(x) = {f} and f′(x) = {fp}, so the integral is {ans}.',
        t: ['You kept f′(x). Keep the function whose derivative also appears: f(x) = {f}.', 'Do not keep the {a}: it comes from differentiating {e} and is already inside the bracket.', 'Do not divide by {a}: the bracket already holds the {a} f(x) term.'] } } }
  ]);
})();
