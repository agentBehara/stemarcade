// Exam Drill chapter: Partial Fractions (AP Inter 2A / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const pw = ts => { let s = ''; ts.forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), m = (a === 1 && v) ? '' : String(a); s += s ? (c < 0 ? ' − ' : ' + ') + m + v : (c < 0 ? '−' : '') + m + v; }); return s || '0'; };
  const fx = a => a === 0 ? 'x' : a > 0 ? '(x − ' + a + ')' : '(x + ' + (-a) + ')';
  const fx1 = a => a === 0 ? 'x' : a > 0 ? 'x − ' + a : 'x + ' + (-a);
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };
  const uniq = a => new Set(a.map(x => x.k)).size === a.length;

  DR.add('pf', { subj: 'maths', name: { en: 'Partial Fractions' }, sub: { en: 'Linear factors, repeated factors, quadratic factors, finding a coefficient' } }, [
    { id: 'pf1', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(-4, 4), b = r.int(-4, 4), p = nz(r, -5, 5), q = r.int(-6, 6);
          if (a === b || !(p * a + q) || !(p * b + q)) continue;
          const ans = fr(p * a + q, a - b), w = [fr(p * b + q, b - a), fr(p * a + q, b - a), fr(p * a + q, 1)];
          if (!uniq([ans].concat(w))) continue;
          return { v: { n: pw([[p, 'x'], [q, '']]), d: fx(a) + fx(b), fa: fx1(a), fb: fx1(b), a: DR.n(a), na: DR.n(p * a + q), ab: DR.n(a - b) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: '<b>({n}) ⁄ {d}</b> = A ⁄ ({fa}) + B ⁄ ({fb}). Find <b>A</b>.',
        s: 'Multiply by ({fa}) and put x = {a}: A = ({n}) ⁄ ({fb}) at x = {a}, which is {na} ⁄ ({ab}) = {ans}.',
        t: ['That is B, the constant over ({fb}).', 'Sign slip in the denominator: put x = {a} into ({fb}).', 'You forgot to divide by the other factor ({fb}) at x = {a}.'] } } },

    { id: 'pf2', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(-3, 3), b = r.int(-3, 3), c = r.int(-3, 3), u = r.int(-4, 4), v = r.int(-6, 6);
          if (a === b || b === c || a === c || -c === a || -c === b || !c) continue;
          const f = x => x * x + u * x + v;
          if (!f(c)) continue;
          const ans = fr(f(c), (c - a) * (c - b)), w = [fr(f(c), c - a), fr(-f(c), (c - a) * (c - b)), fr(f(-c), (-c - a) * (-c - b))];
          if (!w[2].x || !uniq([ans].concat(w))) continue;
          return { v: { n: pw([[1, 'x²'], [u, 'x'], [v, '']]), d: fx(a) + fx(b) + fx(c), fa: fx1(a), fb: fx1(b), fc: fx1(c), c: DR.n(c), nc: DR.n(f(c)), dc: DR.n((c - a) * (c - b)) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: '<b>({n}) ⁄ {d}</b> = A ⁄ ({fa}) + B ⁄ ({fb}) + C ⁄ ({fc}). Find <b>C</b>.',
        s: 'Cover up ({fc}) and put x = {c} in the rest: C = {nc} ⁄ ({dc}) = {ans}.',
        t: ['Both other factors go in the denominator: ({fa}) and ({fb}) at x = {c}.', 'Sign slip in one of the factors at x = {c}.', '{fc} = 0 means x = {c}: you put in the wrong sign.'] } } },

    { id: 'pf3', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(-3, 3), b = r.int(-3, 3), p = nz(r, -4, 4), q = r.int(-6, 6);
          const fa = p * a + q, fb = p * b + q;
          if (a === b || !fa || !fb) continue;
          const ans = fr(fa, a - b), w = [fr(fb, (b - a) * (b - a)), fr(fa, (a - b) * (a - b)), fr(fa, b - a)];
          if (!uniq([ans].concat(w))) continue;
          return { v: { n: pw([[p, 'x'], [q, '']]), d: fx(b) + fx(a) + '²', fa: fx1(a), fb: fx1(b), a: DR.n(a), na: DR.n(fa), ab: DR.n(a - b) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: '<b>({n}) ⁄ {d}</b> = A ⁄ ({fa}) + B ⁄ ({fa})² + C ⁄ ({fb}). Find <b>B</b>.',
        s: 'Multiply by ({fa})² and put x = {a}: B = {na} ⁄ ({ab}) = {ans}.',
        t: ['That is C, the constant over ({fb}).', 'Only ({fb}) is left in the denominator after you multiply by ({fa})². Do not square it.', 'Sign slip: put x = {a} into ({fb}).'] } } },

    { id: 'pf4', type: 'num', make(r) {
        for (;;) {
          const a = r.int(-3, 3), b = r.int(-3, 3), p = r.int(1, 4), q = r.int(-6, 6), s = r.int(-6, 6);
          if (a === b) continue;
          const f = x => p * x * x + q * x + s, D = (b - a) * (b - a);
          if (f(b) % D || f(a) % (a - b) || !f(b)) continue;
          const C = f(b) / D, A = p - C, B = f(a) / (a - b);
          if (new Set([A, C, p + C, B]).size < 4) continue;
          return { v: { n: pw([[p, 'x²'], [q, 'x'], [s, '']]), d: fx(b) + fx(a) + '²', fa: fx1(a), fb: fx1(b), b: DR.n(b), p, C: DR.n(C), nb: DR.n(f(b)), D }, ans: A, wr: [[C, 0], [p + C, 1], [B, 2]] };
        }
      },
      T: { en: { q: '<b>({n}) ⁄ {d}</b> = A ⁄ ({fa}) + B ⁄ ({fa})² + C ⁄ ({fb}). Find <b>A</b>.',
        s: 'Cover-up at x = {b}: C = {nb} ⁄ {D} = {C}. Compare the x² coefficients after clearing the denominator: A + C = {p}. So A = {p} − ({C}) = {ans}.',
        t: ['That is C. A needs one more step: compare the x² coefficients.', 'Sign slip: A + C = {p}, so A = {p} − C.', 'That is B, the constant over ({fa})².'] } } },

    { id: 'pf5', type: 'num', make(r) {
        for (;;) {
          const a = r.int(-4, 4), b = r.int(-4, 4), u = nz(r, -4, 4), v = r.int(-6, 6);
          const ans = a + b + u;
          if (a === b || !ans || new Set([ans, ans + 1, 0, a + b]).size < 4) continue;
          return { v: { n: pw([[1, 'x²'], [u, 'x'], [v, '']]), d: fx(a) + fx(b), fa: fx1(a), fb: fx1(b), a: DR.n(a), b: DR.n(b), ab: DR.n(a + b), u: DR.n(u) }, ans, wr: [[ans + 1, 0], [0, 1], [a + b, 2]] };
        }
      },
      T: { en: { q: '<b>({n}) ⁄ {d}</b> = 1 + A ⁄ ({fa}) + B ⁄ ({fb}). Find <b>A + B</b>.',
        s: 'Clear the denominators: {n} = {d} + A({fb}) + B({fa}). Compare the x coefficients: {u} = −({ab}) + A + B, so A + B = {ans}.',
        t: ['The 1 from the division is separate. It is not part of A + B.', 'A + B = 0 only when the numerator has degree at least 2 less than the denominator. Here it is improper.', 'You dropped the x term ({u})x of the numerator.'] } } },

    { id: 'pf6', type: 'mcq', make(r) {
        for (;;) {
          const a = nz(r, -3, 3), k = r.int(1, 5), p = nz(r, -5, 5), q = r.int(-6, 6);
          const na = p * a + q;
          if (!na) continue;
          const ans = fr(na, a * a + k), w = [fr(na, a * a), fr(na, 1), fr(-na, a * a + k)];
          if (!uniq([ans].concat(w))) continue;
          return { v: { n: pw([[p, 'x'], [q, '']]), d: fx(a) + '(x² + ' + k + ')', fa: fx1(a), k, a: DR.n(a), na: DR.n(na), den: a * a + k }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: '<b>({n}) ⁄ {d}</b> = A ⁄ ({fa}) + (Bx + C) ⁄ (x² + {k}). Find <b>A</b>.',
        s: 'Multiply by ({fa}) and put x = {a}: A = {na} ⁄ (({a})² + {k}) = {na} ⁄ {den} = {ans}.',
        t: ['x² + {k} at x = {a} is {den}: you left out the {k}.', 'You forgot to divide by x² + {k} at x = {a}.', 'That is B: comparing x² coefficients gives A + B = 0.'] } } }
  ]);
})();
