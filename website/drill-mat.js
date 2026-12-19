// Exam Drill chapter: Matrices and Determinants (AP Inter 1A / JEE Main). Original problems.
(function () {
  const fr = DR.fr, N = DR.n;
  const P = x => (x < 0 ? '(' + N(x) + ')' : String(x)); // wrap negatives in brackets
  const mat = m => '[' + m.map(row => '[' + row.map(x => (typeof x === 'string' ? x : N(x))).join(', ') + ']').join(', ') + ']';
  const det2 = (a, b, c, d) => a * d - b * c;
  const det3 = m => m[0][0] * det2(m[1][1], m[1][2], m[2][1], m[2][2]) - m[0][1] * det2(m[1][0], m[1][2], m[2][0], m[2][2]) + m[0][2] * det2(m[1][0], m[1][1], m[2][0], m[2][1]);
  const lin = (cs, vars) => { let s = ''; cs.forEach((c, k) => { if (!c) return; const m = Math.abs(c) === 1 ? '' : Math.abs(c); s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + m + vars[k]; }); return s || '0'; };
  const rnd3 = (r, lo, hi) => [0, 1, 2].map(() => [0, 1, 2].map(() => r.int(lo, hi)));

  DR.add('mat', { subj: 'maths', name: { en: 'Matrices and Determinants' }, sub: { en: 'Determinants, adjoint and inverse, singular matrices, products, symmetric parts, Cramer’s rule' } }, [
    { id: 'mat1', type: 'num', make(r) {
        let m, d, m11, m12, m13, t0, t1;
        do {
          m = rnd3(r, -3, 4);
          d = det3(m); m11 = det2(m[1][1], m[1][2], m[2][1], m[2][2]); m12 = det2(m[1][0], m[1][2], m[2][0], m[2][2]); m13 = det2(m[1][0], m[1][1], m[2][0], m[2][1]);
          t0 = d + 2 * m[0][1] * m12; t1 = m[0][0] * m[1][1] * m[2][2] - m[0][2] * m[1][1] * m[2][0];
        } while (!d || Math.abs(d) > 60 || !m[0][1] || !m12 || t0 === d || t1 === d || t1 === -d || t0 === -d || t0 === t1);
        return { v: { A: mat(m), a11: P(m[0][0]), a12: P(m[0][1]), a13: P(m[0][2]), m11: P(m11), m12: P(m12), m13: P(m13) }, ans: d,
          wr: [[t0, 0], [t1, 1], [-d, 2]] };
      },
      T: { en: { q: 'Find the determinant of <b>A = {A}</b> (rows listed in order).',
        s: 'Expand along row 1 with signs + − +: |A| = {a11}×{m11} − {a12}×{m12} + {a13}×{m13} = {ans}.',
        t: ['The middle term of the expansion carries a minus sign (+ − +).', 'Only multiplying two diagonals is not enough for a 3 × 3 determinant; use all six products or expand by cofactors.', 'Each 2 × 2 minor is (leading diagonal) − (other diagonal); you took them the other way round.'] } } },

    { id: 'mat2', type: 'mcq', make(r) {
        let a, b, c, d, D;
        do { a = r.int(-5, 6); b = r.int(-5, 6); c = r.int(-5, 6); d = r.int(-5, 6); D = det2(a, b, c, d); }
        while (!b || !c || b === c || b === -c || Math.abs(D) < 2 || Math.abs(D) > 9 || b === c * D || c === b * D);
        const one = r() < .5; // entry (1,2) or (2,1)
        const e = one ? b : c, o = one ? c : b;
        return { v: { A: mat([[a, b], [c, d]]), i: one ? 1 : 2, j: one ? 2 : 1, D: P(D), adj: mat([[d, -b], [-c, a]]), e: N(-e) }, ans: fr(-e, D),
          wr: [[fr(e, D), 0], [fr(-o, D), 1], [-e, 2]] };
      },
      T: { en: { q: 'For <b>A = {A}</b>, find the ({i}, {j}) entry of <b>A⁻¹</b>.',
        s: '|A| = {D}. adj A = {adj} (swap the leading diagonal, change the sign of the other two). A⁻¹ = adj A ⁄ |A|, so the ({i}, {j}) entry is {e} ⁄ {D} = {ans}.',
        t: ['In adj A the off-diagonal entries change sign.', 'adj A is the transpose of the cofactor matrix: you did not transpose, so you picked the wrong off-diagonal entry.', 'You forgot to divide by |A| = {D}.'] } } },

    { id: 'mat3', type: 'num', make(r) {
        let m, al, rest, k, t1, t2;
        do {
          m = rnd3(r, -3, 4);
          al = det2(m[1][1], m[1][2], m[2][1], m[2][2]);
          const m12 = det2(m[1][0], m[1][2], m[2][0], m[2][2]), m13 = det2(m[1][0], m[1][1], m[2][0], m[2][1]);
          rest = -m[0][1] * m12 + m[0][2] * m13; k = -rest / al;
          t1 = -(m[0][1] * m12 + m[0][2] * m13) / al; t2 = -rest;
        } while (Math.abs(al) < 2 || !rest || !Number.isInteger(k) || Math.abs(k) > 9 || !Number.isInteger(t1) || t1 === k || t1 === -k || !m[0][1]);
        const shown = m.map((row, i) => row.map((x, j) => (i === 0 && j === 0 ? 'k' : x)));
        return { v: { A: mat(shown), al: P(al), rest: P(rest) }, ans: k, wr: [[-k, 0], [t1, 1], [t2, 2]] };
      },
      T: { en: { q: 'For what value of <b>k</b> is the matrix <b>{A}</b> singular?',
        s: 'Singular means determinant = 0. Expanding along row 1: k×{al} + {rest} = 0, so k = {ans}.',
        t: ['Sign slip when moving the constant term to the other side.', 'The middle term of the expansion carries a minus sign (+ − +).', 'After moving the constant, divide by the coefficient of k ({al}).'] } } },

    { id: 'mat4', type: 'num', make(r) {
        let A, B, i, j, ans, t0, t1, t2;
        const g = () => [[r.int(-3, 5), r.int(-3, 5)], [r.int(-3, 5), r.int(-3, 5)]];
        const mul = (X, Y, i, j) => X[i][0] * Y[0][j] + X[i][1] * Y[1][j];
        do {
          A = g(); B = g(); i = r.int(0, 1); j = r.int(0, 1);
          ans = mul(A, B, i, j); t0 = A[i][j] * B[i][j]; t1 = mul(B, A, i, j); t2 = A[i][0] * B[j][0] + A[i][1] * B[j][1];
        } while (new Set([ans, t0, t1, t2]).size < 4);
        return { v: { A: mat(A), B: mat(B), i: i + 1, j: j + 1, w: P(A[i][0]) + '×' + P(B[0][j]) + ' + ' + P(A[i][1]) + '×' + P(B[1][j]) }, ans,
          wr: [[t0, 0], [t1, 1], [t2, 2]] };
      },
      T: { en: { q: 'If <b>A = {A}</b> and <b>B = {B}</b>, find the ({i}, {j}) entry of <b>AB</b>.',
        s: '(AB) entry ({i}, {j}) = row {i} of A · column {j} of B = {w} = {ans}.',
        t: ['Matrices are not multiplied entry by entry.', 'That is the entry of BA. In general AB ≠ BA.', 'Use row {i} of A with column {j} of B, not row {j} of B.'] } } },

    { id: 'mat5', type: 'mcq', make(r) {
        let b, c;
        do { b = r.int(-6, 9); c = r.int(-6, 9); } while (b === c || b === -c || !b || !c || b === 3 * c || b === -3 * c);
        const p = r.int(-4, 6), q = r.int(-4, 6), sym = r() < .5;
        const val = sym ? fr(b + c, 2) : fr(b - c, 2);
        return { v: { A: mat([[p, b], [c, q]]), X: sym ? 'P' : 'Q', form: sym ? '½(A + Aᵀ)' : '½(A − Aᵀ)', calc: '½(' + N(b) + (sym ? ' + ' : ' − ') + P(c) + ')', c: N(c) }, ans: val,
          wr: sym ? [[fr(b - c, 2), 0], [b + c, 1], [b, 2]] : [[fr(b + c, 2), 3], [b - c, 1], [b, 2]] };
      },
      T: { en: { q: '<b>A = {A}</b> is written as P + Q, where P is symmetric and Q is skew-symmetric. The (1, 2) entry of <b>{X}</b> is',
        s: '{X} = {form}. The (1, 2) entry of Aᵀ is the (2, 1) entry of A, {c}. So the entry is {calc} = {ans}.',
        t: ['That is the entry of the skew-symmetric part ½(A − Aᵀ).', 'You forgot the factor ½.', 'A’s own entry is not the answer: A is neither symmetric nor skew-symmetric.', 'That is the entry of the symmetric part ½(A + Aᵀ).'] } } },

    { id: 'mat6', type: 'num', make(r) {
        const V = ['x', 'y', 'z'];
        let M, sol, D, k, Dk, other, t2;
        do {
          M = rnd3(r, -2, 3); sol = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)];
          D = det3(M); k = r.int(0, 2);
          const rhs = M.map(row => row[0] * sol[0] + row[1] * sol[1] + row[2] * sol[2]);
          M.rhs = rhs;
          const Mk = M.map((row, i) => row.map((x, j) => (j === k ? rhs[i] : x)));
          Dk = det3(Mk);
          const Mr = M.map((row, i) => (i === k ? rhs.slice() : row.slice()));
          t2 = D ? det3(Mr) / D : 0;
          other = sol[(k + 1) % 3];
        } while (Math.abs(D) < 2 || M.some(row => !row.some(x => x)) || !sol[k] || other === sol[k] || !Number.isInteger(t2) || new Set([sol[k], Dk, other, t2]).size < 4);
        const eqs = M.map(row => lin(row, V) + ' = ' + N(row[0] * sol[0] + row[1] * sol[1] + row[2] * sol[2])).join(', ');
        return { v: { eqs, X: V[k], D: P(D), Dn: N(D), Dk: N(Dk) }, ans: sol[k], wr: [[Dk, 0], [other, 1], [t2, 2]] };
      },
      T: { en: { q: 'Solve by Cramer’s rule: <b>{eqs}</b>. Find <b>{X}</b>.',
        s: 'Δ = determinant of the coefficients = {Dn}. Replace the {X}-column by the constants: Δ<sub>{X}</sub> = {Dk}. {X} = Δ<sub>{X}</sub> ⁄ Δ = {Dk} ⁄ {D} = {ans}.',
        t: ['You forgot to divide by Δ = {Dn}.', 'You replaced the wrong column: that is the value of another unknown.', 'Replace a column (the {X}-coefficients), not a row, by the constants.'] } } }
  ]);
})();
