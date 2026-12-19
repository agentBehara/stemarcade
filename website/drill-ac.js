// Exam Drill chapter: Alternating Current (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const fr = DR.fr;
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const R2 = (n, d) => { // n·√2/d as an exact value
    const g = DR.gcd(n, d); n /= g; d /= g;
    const top = (n === 1 ? '' : n) + '√2';
    return { h: d === 1 ? top : '<span class="fr"><i>' + top + '</i><i>' + d + '</i></span>', k: 's' + n + '/' + d, x: n * Math.SQRT2 / d };
  };
  const overPi = n => ({ h: '<span class="fr"><i>' + n + '</i><i>π</i></span>', k: 'p' + n, x: n / Math.PI });

  DR.add('ac', { subj: 'physics', name: { en: 'Alternating Current' }, sub: { en: 'rms values, reactance, LCR impedance, resonance, power factor, transformers' } }, [
    { id: 'ac1', type: 'mcq', make(r) {
        const a = r.int(1, 6), R = r.pick([10, 20, 50, 100]), w = r.pick([100, 120]);
        return { v: { V0: a * R, R, w, a }, ans: R2(a, 2), wr: [[fr(a, 1), 0], [R2(a, 1), 1], [overPi(2 * a), 2]] };
      },
      T: { en: { q: 'A voltage v = <b>{V0} sin({w}πt)</b> V is applied across a <b>{R} Ω</b> resistor. The rms current (in A) is',
        s: 'Peak current I₀ = {V0} ⁄ {R} = {a} A. I<sub>rms</sub> = I₀ ⁄ √2 = {a} ⁄ √2 = {ans} A.',
        t: ['That is the peak current. Divide by √2 for rms.', 'Divide by √2 to go from peak to rms, do not multiply.', '2I₀/π is the average over a half cycle, not the rms value.'] } } },

    { id: 'ac2', type: 'num', unit: 'Ω', make(r) {
        const [f1, f2] = r.pick([[50, 100], [50, 200], [100, 50], [200, 50], [25, 100], [100, 400], [400, 100]]);
        const X = r.pick([32, 64, 80, 160, 320, 480]), L = r() < .5, k = f2 / f1;
        const ans = L ? X * k : X / k;
        return { v: { X, f1, f2, elI: L ? 0 : 1, work: L ? X + ' × ' + f2 + ' ⁄ ' + f1 : X + ' × ' + f1 + ' ⁄ ' + f2 },
          ans, wr: [[L ? X / k : X * k, 0], [X, 1], [L ? X * k * k : X / (k * k), 2]] };
      },
      T: { en: { w: { el: ['An inductor', 'A capacitor'] },
        q: '{el} has a reactance of <b>{X} Ω</b> at <b>{f1} Hz</b>. What is its reactance (in Ω) at <b>{f2} Hz</b>?',
        s: 'X<sub>L</sub> = 2πfL grows with f; X<sub>C</sub> = 1 ⁄ (2πfC) falls as f grows. So the new reactance = {work} = {ans} Ω.',
        t: ['Rules swapped: X<sub>L</sub> ∝ f but X<sub>C</sub> ∝ 1/f.', 'Reactance depends on frequency (only resistance does not).', 'Reactance changes in simple proportion to f (or 1/f), not f².'] } } },

    { id: 'ac3', type: 'num', unit: 'Ω', make(r) {
        const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [6, 8, 10]]);
        const k = r.pick([2, 5, 10]), R = a * k, X = b * k, XC = r.int(2, 15) * 10, up = r() < .5;
        const XL = up ? XC + X : XC - X;
        if (XL <= 0) return this.make(r);
        return { v: { R, XL, XC, X, R2: R * R, X2: X * X }, ans: c * k, wr: [[R + X, 0], [R + XL + XC, 1], [X, 2]] };
      },
      T: { en: { q: 'A series LCR circuit has R = <b>{R} Ω</b>, X<sub>L</sub> = <b>{XL} Ω</b> and X<sub>C</sub> = <b>{XC} Ω</b>. Find its impedance (in Ω).',
        s: 'X<sub>L</sub> and X<sub>C</sub> act in opposite directions: net reactance = |{XL} − {XC}| = {X} Ω. Z = √(R² + X²) = √({R2} + {X2}) = {ans} Ω.',
        t: ['R and the reactance are at 90° to each other: add their squares, not the values.', 'X<sub>L</sub> and X<sub>C</sub> oppose each other: subtract them.', 'You left out the resistance R.'] } } },

    { id: 'ac4', type: 'num', unit: 'Hz', make(r) {
        const [a, b] = r.pick([[1, 4], [4, 1], [2, 2], [1, 25], [25, 1], [5, 5], [1, 100], [100, 1], [10, 10], [4, 25], [25, 4], [20, 5]]);
        const s = Math.sqrt(a * b);
        return { v: { a, b, s, ab: a * b }, ans: 500 / s, wr: [[1000 / s, 0], [500 / (a * b), 1], [0.5 / s, 2]] };
      },
      T: { en: { q: 'A series LCR circuit has L = <b>{a}/π H</b> and C = <b>{b}/π μF</b>. Find its resonant frequency (in Hz).',
        s: '√(LC) = √({ab} × 10⁻⁶) ⁄ π = {s} × 10⁻³ ⁄ π. f = 1 ⁄ (2π√(LC)) = 1 ⁄ (2 × {s} × 10⁻³) = {ans} Hz.',
        t: ['f = 1/(2π√LC); you left out the 2.', 'Take the square root of LC.', '1 μF = 10⁻⁶ F; convert C before using the formula.'] } } },

    { id: 'ac5', type: 'num', unit: 'W', make(r) {
        for (;;) {
          const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [6, 8, 10]]);
          const k = r.pick([2, 4, 5, 10]), I = r.pick([1, 2, 3, 4, 5]);
          const R = a * k, X = b * k, Z = c * k, V = I * Z, P = I * I * R;
          if (ok2(V * V / R)) return { v: { R, X, V, Z, I, pf: fr(a, c).h }, ans: P, wr: [[V * I, 0], [I * I * X, 1], [V * V / R, 2]] };
        }
      },
      T: { en: { q: 'A coil of resistance <b>{R} Ω</b> and inductive reactance <b>{X} Ω</b> is connected to a <b>{V} V</b> (rms) AC supply. Find the average power used (in W).',
        s: 'Z = √(R² + X<sub>L</sub>²) = {Z} Ω, I = V ⁄ Z = {I} A, power factor cos φ = R ⁄ Z = {pf}. P = VI cos φ = I²R = {I}² × {R} = {ans} W.',
        t: ['VI is the apparent power. Multiply by the power factor cos φ = R/Z.', 'Power is used only in the resistance: P = I²R, not I²X.', 'V²/R ignores the reactance. The current is V/Z, not V/R.'] } } },

    { id: 'ac6', type: 'num', unit: 'A', make(r) {
        for (;;) {
          const n = r.pick([2, 4, 5, 10, 11, 20]), Ns = r.pick([50, 100, 200]), Vp = r.pick([220, 240, 110, 200]), eta = r.pick([80, 75, 50]), Is = r.pick([1, 2, 3, 4, 5, 6, 8, 10]);
          const Vs = Vp / n, Ip = Is / (n * eta / 100);
          if (ok2(Vs) && ok2(Ip) && ok2(Is / n) && ok2(eta / 100 * Is / n)) return { v: { Np: n * Ns, Ns, Vp, Vs: DR.n(Vs), eta, Is, Ps: DR.n(Vs * Is), Pp: DR.n(Vp * Ip) }, ans: Ip,
            wr: [[Is / n, 0], [eta / 100 * Is / n, 1], [Is * n / (eta / 100), 2]] };
        }
      },
      T: { en: { q: 'A transformer with <b>{Np}</b> primary turns and <b>{Ns}</b> secondary turns runs on <b>{Vp} V</b>. Its efficiency is <b>{eta}%</b> and the load draws <b>{Is} A</b>. Find the primary current (in A).',
        s: 'V<sub>s</sub> = {Vp} × {Ns} ⁄ {Np} = {Vs} V. Output power = {Vs} × {Is} = {Ps} W. Input power = {Ps} ⁄ ({eta}/100) = {Pp} W. I<sub>p</sub> = {Pp} ⁄ {Vp} = {ans} A.',
        t: ['That is for an ideal transformer. Input power is more than output: divide by the efficiency.', 'Input = output ÷ efficiency, not × efficiency.', 'Turns ratio upside down: a step-down transformer has the smaller current in the primary.'] } } }
  ]);
})();
