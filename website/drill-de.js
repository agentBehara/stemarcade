// Exam Drill chapter: Differential Equations (AP Inter 2B / JEE Main). Original problems.
(function () {
  const F = (t, b) => '<span class="fr"><i>' + t + '</i><i>' + b + '</i></span>';
  const E = (h, i) => ({ h, k: 'e' + h, x: i });
  const pack = (v, a, w) => { const hs = [a].concat(w.map(z => z[0])); if (new Set(hs).size !== 4) return null; return { v, ans: E(a, 0), wr: w.map((z, i) => [E(z[0], i + 1), z[1]]) }; };
  const SU = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SU[c]).join('');
  const term = (c, s) => (c === 0 ? '' : (c < 0 ? ' − ' : ' + ') + (Math.abs(c) === 1 ? '' : Math.abs(c)) + s);
  const ex = p => 'e<sup>' + (p === 1 ? '' : p === -1 ? '−' : DR.n(p)) + 'x</sup>';

  DR.add('de', { subj: 'maths', name: { en: 'Differential Equations' }, sub: { en: 'Order and degree, separable, homogeneous, linear, forming equations' } }, [
    { id: 'de1', type: 'mcq', make(r) {
        const D = ['dy/dx', 'd²y/dx²', 'd³y/dx³'];
        for (;;) {
          const o = r.int(2, 3), p = r.int(1, 4), q = r.int(2, 5), k = r.int(2, 9);
          if (p === q || p === o) continue;
          const pw = n => (n === 1 ? '' : sup(n));
          const A = '(' + D[o - 1] + ')' + pw(p), B = '(' + D[o - 2] + ')' + pw(q);
          const m = pack({ o, p, hd: D[o - 1], eq: (r() < .5 ? A + ' + ' + B : B + ' + ' + A) + ' + ' + k + 'y = 0' },
            '(' + o + ', ' + p + ')', [['(' + o + ', ' + q + ')', 0], ['(' + p + ', ' + o + ')', 1], ['(' + (o - 1) + ', ' + q + ')', 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: 'For <b>{eq}</b>, (order, degree) =',
        s: 'Order = order of the highest derivative = {o} ({hd}). Degree = power of that highest derivative = {p}. So (order, degree) = {ans}.',
        t: ['Degree is the power of the <b>highest</b> derivative, not the biggest power in the equation.', 'You swapped order and degree.', 'The highest derivative is {hd}, so the order is {o}.'] } } },

    { id: 'de2', type: 'num', make(r) {
        const [u, c, w] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [12, 9, 15], [9, 12, 15]]);
        const s = r.pick([1, 2, 3].filter(d => u % d === 0)), p = s * s, X = u / s;
        return { v: { pl: p === 1 ? '' : p, p, c, X, c2: c * c, pX2: u * u, w2: w * w }, ans: w, wr: [[u + c, 0], [w * w, 1], [u, 2]] };
      },
      T: { en: { q: 'If <b>dy/dx = {pl}x ⁄ y</b>, y > 0 and y(0) = <b>{c}</b>, find y when x = <b>{X}</b>.',
        s: 'Separate: y dy = {pl}x dx. Integrate: y²/2 = {pl}x²/2 + C, so y² = {pl}x² + {c2} (from y(0) = {c}). At x = {X}: y² = {pX2} + {c2} = {w2}, so y = {ans}.',
        t: ['√(A + B) is not √A + √B. Find y² first, then take the root.', 'That is y². Take the square root.', 'You forgot the constant from y(0) = {c}.'] } } },

    { id: 'de3', type: 'mcq', make(r) {
        for (;;) {
          const kind = r.int(0, 3), Q = r.pick(['x', 'x²', 'cos x', '1']), k = r.int(2, 4);
          let m;
          if (kind === 0) m = pack({ P: k + '/x', iP: k + ' log x', Q }, 'x' + sup(k), [[F('1', 'x' + sup(k)), 0], [k + ' log x', 1], ['e<sup>−' + k + '/x²</sup>', 2]]);
          else if (kind === 1) m = pack({ P: 'tan x', iP: 'log|sec x|', Q }, 'sec x', [['cos x', 0], ['log|sec x|', 1], ['e<sup>sec²x</sup>', 2]]);
          else if (kind === 2) m = pack({ P: 'cot x', iP: 'log|sin x|', Q }, 'sin x', [['cosec x', 0], ['log|sin x|', 1], ['e<sup>−cosec²x</sup>', 2]]);
          else { const h = k / 2 === 1 ? '' : k / 2; if (k % 2) continue; m = pack({ P: k + 'x', iP: h + 'x²', Q }, 'e<sup>' + h + 'x²</sup>', [['e<sup>−' + h + 'x²</sup>', 0], [h + 'x²', 1], ['e<sup>' + k + '</sup>', 2]]); }
          if (m) return m;
        }
      },
      T: { en: { q: 'The integrating factor of <b>dy/dx + ({P}) y = {Q}</b> is',
        s: 'IF = e<sup>∫P dx</sup>. Here P = {P}, so ∫P dx = {iP} and IF = {ans}.',
        t: ['Sign slip: IF = e<sup>+∫P dx</sup>.', 'That is only ∫P dx. The IF is e raised to it.', 'You differentiated P instead of integrating it.'] } } },

    { id: 'de4', type: 'mcq', make(r) {
        for (;;) {
          const k = r.int(1, 4), c = r.int(1, 5), j = r.int(1, 2), xe = j === 1 ? 'e' : 'e²';
          const N = n => (n === 0 ? '0' : (n === 1 ? '' : n === -1 ? '−' : DR.n(n)) + xe);
          const m = pack({ k, kl: k === 1 ? '' : k, c, j, xe, jk: j * k }, N(j * k + c),
            [[DR.n(j * k + c), 0], [N(j * k), 1], [N(c - j * k), 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: 'If <b>dy/dx = (y + {kl}x) ⁄ x</b> and y(1) = <b>{c}</b>, then y at x = <b>{xe}</b> is',
        s: 'Homogeneous: put y = vx. Then v + x dv/dx = v + {k}, so dv = {k} dx ⁄ x and v = {kl} log x + C. At x = 1, v = {c}, so C = {c}. Thus y = x({kl} log x + {c}). At x = {xe}, log x = {j}: y = {xe}({jk} + {c}) = {ans}.',
        t: ['That is v = y/x. Multiply by x to get y.', 'You forgot the constant from y(1) = {c}.', 'Sign slip: v cancels, leaving x dv/dx = +{k}.'] } } },

    { id: 'de5', type: 'mcq', make(r) {
        for (;;) {
          const p = r.int(-3, 4), q = r.int(-3, 4);
          if (!p || !q || p === q || p + q === 0) continue;
          const eq = (b, c) => 'y″' + term(b, 'y′') + term(c, 'y') + ' = 0';
          const m = pack({ y: 'y = A' + ex(p) + ' + B' + ex(q), p: DR.n(p), q: DR.n(q), pq: DR.n(p * q) }, eq(-(p + q), p * q),
            [[eq(p + q, p * q), 0], [eq(-(p + q), -p * q), 1], ['y′' + term(-p, 'y') + ' = 0', 2]]);
          if (m) return m;
        }
      },
      T: { en: { q: 'Eliminating the constants A and B from <b>{y}</b> gives',
        s: 'y = Ae<sup>m₁x</sup> + Be<sup>m₂x</sup> satisfies y″ − (m₁ + m₂)y′ + m₁m₂ y = 0, since m₁, m₂ are roots of m² − (m₁ + m₂)m + m₁m₂ = 0. With m₁ = {p}, m₂ = {q}: {ans}.',
        t: ['Sign slip: the coefficient of y′ is −(m₁ + m₂).', 'The coefficient of y is +m₁m₂ = {pq}.', 'Two arbitrary constants need a second-order equation.'] } } },

    { id: 'de6', type: 'num', make(r) {
        const m = r.int(0, 2), b = r.int(1, 3); let y1; do y1 = r.int(1, 6); while (y1 === b); const a = (m + 2) * b, C = y1 - b, B2 = b * 2 ** (m + 2);
        const X = p => (p === 0 ? '' : p === 1 ? 'x' : 'x' + sup(p));
        return { v: { rhs: a + X(m), rhs1: a + X(m + 1), y1, bx: (b === 1 ? '' : b) + X(m + 2), C: DR.n(C), xy: DR.n(B2 + C), B2 }, ans: (B2 + C) / 2,
          wr: [[B2 / 2, 0], [B2 + C, 1], [(B2 + y1) / 2, 2]] };
      },
      T: { en: { q: 'If <b>dy/dx + y ⁄ x = {rhs}</b> and y(1) = <b>{y1}</b>, find y when x = <b>2</b>.',
        s: 'IF = e<sup>∫dx/x</sup> = x. So d(xy)/dx = {rhs1}, and xy = {bx} + C. y(1) = {y1} gives C = {C}. At x = 2: 2y = {B2} + ({C}) = {xy}, so y = {ans}.',
        t: ['You forgot the constant C from y(1) = {y1}.', 'That is xy. Divide by the IF x = 2 to get y.', 'At x = 1 the term {bx} is not 0, so C ≠ {y1}.'] } } }
  ]);
})();
