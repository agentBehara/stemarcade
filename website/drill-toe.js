// Exam Drill chapter: Theory of Equations (AP Inter 2A / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const pw = ts => { let s = ''; ts.forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), m = (a === 1 && v) ? '' : String(a); s += s ? (c < 0 ? ' − ' : ' + ') + m + v : (c < 0 ? '−' : '') + m + v; }); return s || '0'; };
  const cub = (a, b, c, d) => pw([[a, 'x³'], [b, 'x²'], [c, 'x'], [d, '']]);
  const ceq = (a, b, c, d) => ({ h: cub(a, b, c, d) + ' = 0', k: 'c' + [a, b, c, d].join(','), x: ((a * 2000 + b) * 2000 + c) * 2000 + d + 0.25 });
  const nz = (r, lo, hi) => { let x; do x = r.int(lo, hi); while (!x); return x; };

  DR.add('toe', { subj: 'maths', name: { en: 'Theory of Equations' }, sub: { en: 'Roots and coefficients of cubics, roots in A.P. and G.P., transformed equations, rational roots' } }, [
    { id: 'toe1', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(1, 3), b = nz(r, -6, 6), c = nz(r, -6, 6), d = nz(r, -6, 6);
          const ans = fr(-c, d), w = [fr(c, d), fr(-d, c), fr(c, a)];
          if (new Set([ans.k].concat(w.map(x => x.k))).size < 4) continue;
          return { v: { e: cub(a, b, c, d), s2: fr(c, a), s3: fr(-d, a) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'α, β, γ are the roots of <b>{e} = 0</b>. Find <b>1/α + 1/β + 1/γ</b>.',
        s: '1/α + 1/β + 1/γ = (αβ + βγ + γα) ⁄ αβγ. Σαβ = c/a = {s2} and αβγ = −d/a = {s3}. So the value is −c/d = {ans}.',
        t: ['Sign slip: for a cubic, αβγ = −d/a.', 'Upside down: it is Σαβ ⁄ αβγ.', 'That is Σαβ. You still have to divide by αβγ.'] } } },

    { id: 'toe2', type: 'num', make(r) {
        for (;;) {
          const a = r.pick([1, 1, 2]), s = nz(r, -5, 5), t = nz(r, -6, 6), d = nz(r, -8, 8) * a;
          const ans = s * s - 2 * t;
          if (new Set([ans, s * s, s * s + 2 * t, s * s - t]).size < 4) continue;
          return { v: { e: cub(a, -a * s, a * t, d), s: DR.n(s), t: DR.n(t), s2: s * s, t2: DR.n(2 * t) }, ans, wr: [[s * s, 0], [s * s + 2 * t, 1], [s * s - t, 2]] };
        }
      },
      T: { en: { q: 'α, β, γ are the roots of <b>{e} = 0</b>. Find <b>α² + β² + γ²</b>.',
        s: 'Σα = −b/a = {s} and Σαβ = c/a = {t}. Σα² = (Σα)² − 2Σαβ = {s2} − ({t2}) = {ans}.',
        t: ['You forgot to subtract 2Σαβ.', 'Sign slip: (Σα)² = Σα² + 2Σαβ, so subtract.', '(Σα)² has 2Σαβ, not Σαβ.'] } } },

    { id: 'toe3', type: 'mcq', make(r) {
        for (;;) {
          const m = r.int(1, 3), d = r.int(1, 4);
          if (m === d) continue;
          const R = m * (m * m - d * d), k = 3 * m * m - d * d;
          const kOf = x => fr(-(x ** 3) + 3 * m * x * x + R, x);
          const w0 = kOf(3 * m), w1 = kOf(-m), w2 = fr(2 * m ** 3 - R, m);
          const ans = fr(k, 1);
          if (new Set([ans.k, w0.k, w1.k, w2.k]).size < 4) continue;
          return { v: { e: pw([[1, 'x³'], [-3 * m, 'x²']]) + ' + kx' + (R < 0 ? ' + ' + (-R) : ' − ' + R), m, m3: 3 * m }, ans, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'The roots of <b>{e} = 0</b> are in A.P. Find <b>k</b>.',
        s: 'Take the roots as p − q, p, p + q. Their sum 3p = {m3}, so the middle root is p = {m}. It satisfies the equation: put x = {m} and solve for k: k = {ans}.',
        t: ['{m3} is the sum of the three roots. The middle root is the sum ⁄ 3.', 'Sign slip: Σα = −b/a = +{m3}, so the middle root is +{m}.', 'Sign slip when moving the constant term across.'] } } },

    { id: 'toe4', type: 'num', make(r) {
        for (;;) {
          const p = r.pick([1, 2, 3]), q = r.pick([2, 3, -2]);
          const g = p * q, a = p * (1 + q + q * q), c = g ** 3, k = a * g;
          if (Math.abs(c) > 300 || Math.abs(k) > 300) continue;
          const ans = k, w = [-2 * g * g - a * g, g * g, -k];
          if (new Set([ans].concat(w)).size < 4) continue;
          return { v: { e: pw([[1, 'x³'], [-a, 'x²']]) + ' + kx ' + (c < 0 ? '+ ' + (-c) : '− ' + c), g: DR.n(g), c: DR.n(c), a: DR.n(a) }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'The roots of <b>{e} = 0</b> are in G.P. Find <b>k</b>.',
        s: 'Take the roots as p⁄q, p, pq. Their product p³ = −d/a = {c}, so the middle root is p = {g}. Put x = {g}: ({g})³ − {a}({g})² + k({g}) − ({c}) = 0, so k = {ans}.',
        t: ['Sign slip: αβγ = −d/a, which is {c} here.', 'k is Σαβ, not αβγ ⁄ (middle root).', 'Sign slip when solving for k.'] } } },

    { id: 'toe5', type: 'mcq', make(r) {
        for (;;) {
          const b = nz(r, -5, 5), c = nz(r, -5, 5), d = nz(r, -5, 5), m = r.pick([2, 3]);
          const ans = ceq(1, m * b, m * m * c, m ** 3 * d), w0 = ceq(1, m * b, m * c, m * d), w1 = ceq(m ** 3, m * m * b, m * c, d), w2 = ceq(1, -m * b, m * m * c, -(m ** 3) * d);
          if (new Set([ans.k, w0.k, w1.k, w2.k]).size < 4) continue;
          return { v: { e: cub(1, b, c, d), m: DR.n(m) }, ans, wr: [[w0, 0], [w1, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'The equation whose roots are <b>{m}</b> times the roots of <b>{e} = 0</b> is',
        s: 'If y = {m}x then x = y ⁄ {m}. Put x = y ⁄ {m} in the equation and multiply by {m}³: the x² term gets ×{m}, the x term ×{m}², the constant ×{m}³. This gives {ans} (with y written as x).',
        t: ['Multiply the coefficients by m, m², m³ in turn, not all by m.', 'You put x = my. That divides the roots by m.', 'Sign slip: that equation has roots −{m} times the given ones.'] } } },

    { id: 'toe6', type: 'mcq', make(r) {
        for (;;) {
          const a = r.int(2, 4), b = nz(r, -5, 5), p = r.int(-3, 3), q = r.int(1, 5);
          if (DR.gcd(a, b) > 1 || p * p >= 4 * q) continue;
          const ans = fr(b, a), w = [fr(a, b), fr(-b, a), fr(b, 1)];
          if (new Set([ans.k].concat(w.map(x => x.k))).size < 4) continue;
          return { v: { e: cub(a, a * p - b, a * q - b * p, -b * q), a, f: pw([[1, 'x²'], [p, 'x'], [q, '']]), fac: '(' + pw([[a, 'x'], [-b, '']]) + ')' }, ans, wr: [[w[0], 0], [w[1], 1], [w[2], 2]] };
        }
      },
      T: { en: { q: 'Which of these is a root of <b>{e} = 0</b>?',
        s: 'A rational root p/q has p dividing the constant term and q dividing the leading coefficient {a}. Testing gives x = {ans}, and the cubic factors as {fac}({f}); the quadratic has no real roots.',
        t: ['Upside down: the numerator divides the constant term, the denominator divides the leading coefficient.', 'Sign slip: check by putting the value into the cubic.', 'With leading coefficient {a}, the rational root may be a fraction. That integer is not a root.'] } } }
  ]);
})();
