// Exam Drill chapter: Continuity and Differentiation (AP Inter 1B / JEE Main). Original problems.
(function () {
  const fr = DR.fr, N = DR.n;
  const sg = (c, first) => (c < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c));
  const poly = (cs, ps) => { let s = ''; cs.forEach((c, k) => { if (!c) return; const p = ps[k]; const x = p === 0 ? '' : p === 1 ? 'x' : 'x' + (p === 2 ? '²' : '³'); s += p === 0 ? (c < 0 ? (s ? ' − ' : '−') : (s ? ' + ' : '')) + Math.abs(c) : sg(c, !s) + x; }); return s || '0'; };
  const d2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const far = (a, ws) => ws.every(w => Math.abs(w - a) > Math.max(0.011, Math.abs(a) * 0.005) + 0.002);
  const pw = (base, p) => '(' + base + ')' + (p > 1 ? '<sup>' + p + '</sup>' : '');
  const co = p => (p === 1 ? '' : p);
  const cs = p => (p === 1 ? '' : p + ' ');
  const X = v => (v && typeof v === 'object' ? v.x : v);
  const uniq = (a, wr) => new Set([a].concat(wr.map(w => w[0])).map(v => X(v).toFixed(6))).size === wr.length + 1;

  DR.add('cont', { subj: 'maths', name: { en: 'Continuity and Differentiation' }, sub: { en: 'Continuity, one-sided limits, quotient, implicit, logarithmic and parametric derivatives' } }, [
    { id: 'cont1', type: 'num', make(r) {
        let a, b, c, k, e, R, w;
        do {
          a = r.pick([2, 4, 5]); b = r.int(-6, 6) || 3; c = r.int(1, 3); k = r.int(-5, 6) || 2;
          e = k * a + b - c * a * a; R = c * a * a + e;
          w = [R / a, (R + b) / a, 2 * c * a];
        } while (!e || !w.every(d2) || !far(k, w));
        return { v: { a, bs: (b < 0 ? ' − ' : ' + ') + Math.abs(b), g: poly([c, e], [2, 0]), R: N(R), R2: N(R - b), b: N(b) }, ans: k, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
      },
      T: { en: { q: 'f(x) = <b>kx{bs}</b> for x ≤ {a}, and f(x) = <b>{g}</b> for x > {a}. If f is continuous at x = {a}, find k.',
        s: 'Left value at x = {a}: {a}k{bs}. Right-hand limit: {g} at x = {a} gives {R}. Equate them: {a}k = {R2}, so k = {ans}.',
        t: ['You left out the constant {b} of the first piece.', 'Sign slip: move {b} to the other side and change its sign.', 'Continuity needs equal values, not equal slopes. You matched the derivatives.'] } } },

    { id: 'cont2', type: 'num', make(r) {
        const p = r.int(2, 5), q = r.int(1, 4), n = r.int(1, 4);
        return { v: { p, q, n, n1: n - 1 }, ans: p * (n - 1) + q * n, wr: [[p * n + q * n, 0], [p * (n - 1) + q * (n - 1), 1], [p * (n - 0.5) + q * n, 2]] };
      },
      T: { en: { q: 'f(x) = <b>{p}[x] + {q}x</b>, where [x] is the greatest integer ≤ x. Find lim<sub>x→{n}⁻</sub> f(x).',
        s: 'Just left of {n}, [x] = {n1} while x → {n}. So the left-hand limit = {p} × {n1} + {q} × {n} = {ans}.',
        t: ['[x] = {n} only from x = {n} onwards. Just left of {n}, [x] = {n1}.', 'Only [x] jumps to {n1}; the term {q}x still tends to {q} × {n}.', 'The left-hand limit is not the average of the two one-sided values.'] } } },

    { id: 'cont3', type: 'mcq', make(r) {
        let a, b, c, p, q, s, top, num, den;
        do {
          [a, b, c] = r.shuffle([1, 2, 3]); p = r.int(1, 3); q = r.int(1, 2); s = r.int(1, 2);
          top = a ** p * b ** q; num = p * b * c + q * a * c - s * a * b; den = a * b * c;
        } while (!num || Math.abs(top * num) > 400);
        const y0 = fr(top, c ** s), S = fr(num, den);
        const wr = [[S, 0], [fr(top * (p * b * c + q * a * c + s * a * b), c ** s * den), 1], [fr(p * a ** (p - 1) * q * b ** (q - 1), s * c ** (s - 1)), 2]];
        if (!uniq(fr(top * num, c ** s * den), wr)) return this.make(r);
        return { v: { y: pw('x + ' + a, p) + ' ' + pw('x + ' + b, q) + ' ⁄ ' + pw('x + ' + c, s), a, b, c, p: cs(p), q: cs(q), s: cs(s), P: p, Q: q, Sx: s, y0, S },
          ans: fr(top * num, c ** s * den),
          wr };
      },
      T: { en: { q: 'If y = <b>{y}</b>, find dy/dx at x = 0.',
        s: 'log y = {p}log(x + {a}) + {q}log(x + {b}) − {s}log(x + {c}). So y′ ⁄ y = {P} ⁄ (x + {a}) + {Q} ⁄ (x + {b}) − {Sx} ⁄ (x + {c}). At x = 0: y = {y0} and y′ ⁄ y = {S}, so y′ = y × (y′ ⁄ y) = {ans}.',
        t: ['That is y′ ⁄ y. Multiply by y at x = 0 to get y′.', 'The factor in the denominator gives a minus sign after taking log.', 'The derivative of a product is not the product of the derivatives.'] } } },

    { id: 'cont4', type: 'mcq', make(r) {
        let a, b, c, d, x0, D, L;
        do { a = r.int(1, 4); b = r.int(-5, 5); c = r.int(1, 4); d = r.int(-5, 5); x0 = r.int(0, 2); D = a * d - b * c; L = c * x0 + d; }
        while (!D || !b || !d || !L || Math.abs(L) === 1 || !uniq(fr(D, L * L), [[fr(-D, L * L)], [fr(D, L)], [fr(a, c)]]));
        return { v: { u: poly([a, b], [1, 0]), w: poly([c, d], [1, 0]), a, b: N(b), c, d: N(d), x0, D: N(D), L: N(L) }, ans: fr(D, L * L),
          wr: [[fr(-D, L * L), 0], [fr(D, L), 1], [fr(a, c), 2]] };
      },
      T: { en: { q: 'If y = <b>({u}) ⁄ ({w})</b>, find dy/dx at x = {x0}.',
        s: 'Quotient rule: dy/dx = [({w})·{a} − ({u})·{c}] ⁄ ({w})². The top simplifies to {D}, so dy/dx = {D} ⁄ ({w})². At x = {x0}, {w} = {L}, so dy/dx = {ans}.',
        t: ['Order matters: (denominator × derivative of numerator) − (numerator × derivative of denominator).', 'The denominator must be squared.', 'You divided the derivatives. Use the quotient rule.'] } } },

    { id: 'cont5', type: 'mcq', make(r) {
        let a, p, q, A, B;
        do { a = r.int(1, 3); p = r.int(-3, 3); q = r.int(-3, 3); A = 2 * p + a * q; B = a * p + 2 * q; }
        while (!p || !q || !A || !B || !uniq(fr(-A, B), [[fr(-A, 2 * q)], [fr(A, B)], [fr(-B, A)]]));
        const K = p * p + a * p * q + q * q;
        return { v: { e: 'x² + ' + co(a) + 'xy + y² = ' + N(K), a: co(a), p: N(p), q: N(q), A: N(A), B: N(B) }, ans: fr(-A, B),
          wr: [[fr(-A, 2 * q), 0], [fr(A, B), 1], [fr(-B, A), 2]] };
      },
      T: { en: { q: 'Find dy/dx for the curve <b>{e}</b> at the point ({p}, {q}).',
        s: 'Differentiate: 2x + {a}(y + x·y′) + 2y·y′ = 0, so y′ = −(2x + {a}y) ⁄ ({a}x + 2y). At ({p}, {q}): 2x + {a}y = {A} and {a}x + 2y = {B}, so y′ = {ans}.',
        t: ['xy is a product: its derivative is y + x·y′. You missed the x·y′ part.', 'Sign slip: move the terms without y′ to the other side.', 'Upside down: that is dx/dy.'] } } },

    { id: 'cont6', type: 'mcq', make(r) {
        const a = r.int(1, 4), t = r.pick([1, 2, -2, 3]);
        return { v: { a: co(a), a2: 2 * a, t: N(t) }, ans: fr(-1, 2 * a * t ** 3), wr: [[fr(-1, t * t), 0], [fr(1, t), 1], [0, 2]] };
      },
      T: { en: { q: 'If x = <b>{a}t²</b> and y = <b>{a2}t</b>, find d²y/dx² at t = {t}.',
        s: 'dy/dx = {a2} ⁄ ({a2}t) = 1/t. d²y/dx² = d/dt(1/t) ÷ dx/dt = (−1/t²) ⁄ ({a2}t) = −1 ⁄ ({a2}t³). At t = {t}: {ans}.',
        t: ['After d/dt(1/t), you must still divide by dx/dt.', 'That is the first derivative dy/dx.', 'd²y/dx² is not (d²y/dt²) ⁄ (d²x/dt²).'] } } }
  ]);
})();
