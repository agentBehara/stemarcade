// Exam Drill chapter: Semiconductor Electronics (AP Inter 2nd year physics / JEE Main). Original problems.
(function () {
  const ok2 = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-6;
  const r2 = x => Math.round(x * 100) / 100;
  const G = ['AND', 'OR', 'NAND', 'NOR'];
  const gv = i => ({ h: G[i], k: 'g' + G[i], x: i + 1 });
  const comp = i => i ^ 2;  // AND↔NAND, OR↔NOR
  const dual = i => i ^ 1;  // AND↔OR, NAND↔NOR

  DR.add('semi', { subj: 'physics', name: { en: 'Semiconductor Electronics' }, sub: { en: 'Diode circuits, rectifiers, transistor gains, logic gates, Zener diode' } }, [
    { id: 'semi1', type: 'num', unit: 'mA', make(r) {
        for (;;) {
          const E = r.pick([3, 5, 6, 9, 12]), R = r.pick([0.5, 1, 2, 4]), fwd = r() < 0.6;
          const I = (E - 0.7) / R;
          if (!ok2(I) || !ok2(E / R) || !ok2((E + 0.7) / R)) continue;
          const wr = fwd ? [[r2(E / R), 0], [r2((E + 0.7) / R), 1], [0, 3]] : [[r2(I), 2], [r2(E / R), 2], [r2((E + 0.7) / R), 2]];
          return { v: { E, R: DR.n(R), endI: fwd ? 0 : 1, Ed: DR.n(E - 0.7) }, ans: fwd ? r2(I) : 0, wr };
        }
      },
      T: { en: { w: { end: ['positive', 'negative'] }, q: 'A silicon diode (forward drop 0.7 V), a <b>{R} kΩ</b> resistor and a <b>{E} V</b> battery are in series. The p-side of the diode is joined to the <b>{end}</b> terminal. Find the current (in mA).',
        s: 'p-side to + means forward bias: I = ({E} − 0.7) ⁄ {R} kΩ = {Ed} ⁄ {R}. p-side to − means reverse bias: the diode blocks, I ≈ 0. Answer: {ans} mA.',
        t: ['You ignored the 0.7 V drop across the diode.', 'The diode drop is subtracted from the battery voltage, not added.', 'The p-side is on the negative terminal: the diode is reverse biased and (almost) no current flows.', 'The p-side is on the positive terminal: the diode is forward biased and conducts.'] } } },

    { id: 'semi2', type: 'num', unit: 'Hz', make(r) {
        const f = r.pick([50, 60, 100, 400]), full = r() < 0.5;
        const wr = full ? [[f, 3], [f / 2, 1], [0, 2]] : [[2 * f, 0], [f / 2, 1], [0, 2]];
        return { v: { f, tI: full ? 1 : 0 }, ans: full ? 2 * f : f, wr };
      },
      T: { en: { w: { t: ['half-wave', 'full-wave'] }, q: 'An AC supply of frequency <b>{f} Hz</b> is fed to a <b>{t}</b> rectifier. What is the basic frequency (in Hz) of the ripple in the output?',
        s: 'A half-wave rectifier gives one pulse per input cycle (ripple = f). A full-wave rectifier gives two pulses per cycle (ripple = 2f). Answer: {ans} Hz.',
        t: ['Half-wave gives one pulse per cycle, so the ripple frequency is f; full-wave gives 2f.', 'A rectifier never lowers the frequency: there is at least one pulse in every input cycle.', 'The output is pulsating DC, not steady DC: it still has a ripple.', 'Full-wave uses both halves of each cycle: two pulses per cycle, so 2f.'] } } },

    { id: 'semi3', type: 'num', make(r) {
        for (;;) {
          const b = r.pick([9, 19, 24, 49, 99]), IB = r.pick([10, 20, 25, 40, 50, 100]), IE = (b + 1) * IB / 1000;
          if (!ok2(IE) || IE > 20) continue;
          return { v: { IE: DR.n(IE), IB, IC: DR.n(b * IB / 1000) }, ans: b, wr: [[b + 1, 0], [r2(b / (b + 1)), 1], [b + 2, 2]] };
        }
      },
      T: { en: { q: 'In a transistor, the emitter current is <b>{IE} mA</b> and the base current is <b>{IB} μA</b>. Find the current gain β.',
        s: 'I<sub>C</sub> = I<sub>E</sub> − I<sub>B</sub> = {IE} mA − {IB} μA = {IC} mA. β = I<sub>C</sub> ⁄ I<sub>B</sub> = {IC} mA ⁄ {IB} μA = {ans}.',
        t: ['You used I<sub>E</sub>. β = I<sub>C</sub>/I<sub>B</sub>, and I<sub>C</sub> = I<sub>E</sub> − I<sub>B</sub>.', 'That is α = I<sub>C</sub>/I<sub>E</sub>, not β.', 'I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub>, so I<sub>C</sub> = I<sub>E</sub> − I<sub>B</sub>, not I<sub>E</sub> + I<sub>B</sub>.'] } } },

    { id: 'semi4', type: 'mcq', make(r) {
        const g = r.int(0, 3), both = r() < 0.5;
        const ans = both ? dual(g) : comp(dual(g));
        const wr = both ? [[gv(g), 0], [gv(comp(g)), 3], [gv(comp(dual(g))), 4]] : [[gv(g), 0], [gv(comp(g)), 1], [gv(dual(g)), 2]];
        return { v: { g: G[g], oI: both ? 1 : 0 }, ans: gv(ans), wr };
      },
      T: { en: { w: { o: ['goes straight out', 'also passes through a NOT gate'] }, q: 'Inputs A and B each pass through a <b>NOT</b> gate and then go into a two-input <b>{g}</b> gate. Its output <b>{o}</b>. The whole circuit works like which single gate?',
        s: 'Use De Morgan’s laws: (A̅·B̅) = (A + B)‾ and (A̅ + B̅) = (A·B)‾. Inverting both inputs swaps AND ↔ OR and also inverts the output (AND → NOR, OR → NAND, NAND → OR, NOR → AND). A NOT gate at the output inverts it once more. So the circuit is {ans}.',
        t: ['You ignored the NOT gates.', 'Inverting the inputs is not the same as inverting the output.', 'By De Morgan, AND becomes OR (and OR becomes AND), but the output is also inverted.', 'With both inputs and the output inverted, the result is the dual gate: only AND ↔ OR (or NAND ↔ NOR) swap.', 'You forgot the NOT gate at the output.'] } } },

    { id: 'semi5', type: 'num', unit: 'mA', make(r) {
        for (;;) {
          const Vs = r.pick([12, 15, 18, 20, 24]), Vz = r.pick([5, 6, 9, 10]), R = r.pick([100, 200, 250, 500]), RL = r.pick([500, 1000, 2000, 2500]);
          const IR = (Vs - Vz) / R * 1000, IL = Vz / RL * 1000, Iz = IR - IL, w1 = Vs / R * 1000 - IL;
          if (Vs - Vz < 3 || Iz < 2 || ![IR, IL, Iz, w1].every(ok2)) continue;
          return { v: { Vs, Vz, R, RL, VR: Vs - Vz, IR: DR.n(IR), IL: DR.n(IL) }, ans: r2(Iz), wr: [[r2(IR), 0], [r2(w1), 1], [r2(IR + IL), 2]] };
        }
      },
      T: { en: { q: 'A <b>{Vs} V</b> supply feeds a Zener diode (V<sub>Z</sub> = <b>{Vz} V</b>) through a <b>{R} Ω</b> series resistor. A <b>{RL} Ω</b> load is across the Zener. Find the Zener current (in mA).',
        s: 'Series resistor: I = ({Vs} − {Vz}) ⁄ {R} = {IR} mA. Load: I<sub>L</sub> = {Vz} ⁄ {RL} = {IL} mA. I<sub>Z</sub> = {IR} − {IL} = {ans} mA.',
        t: ['That is the total current. Part of it goes through the load.', 'The series resistor has only {Vs} − {Vz} = {VR} V across it.', 'The load current is taken away from the total, not added.'] } } },

    { id: 'semi6', type: 'num', make(r) {
        for (;;) {
          const b = r.pick([20, 25, 40, 50, 100]), Ri = r.pick([0.5, 1, 2, 4]), RL = r.pick([2, 4, 5, 10]), pw = r() < 0.5;
          const Av = b * RL / Ri, inv = b * Ri / RL;
          if (!ok2(inv) || !ok2(Av) || RL === Ri) continue;
          const ans = pw ? b * Av : Av;
          const wr = pw ? [[r2(b * inv), 0], [b * b, 1], [Av, 2]] : [[r2(inv), 0], [b, 1], [b * Av, 2]];
          return { v: { b, Ri: DR.n(Ri), RL, gI: pw ? 1 : 0, Av: DR.n(Av) }, ans, wr };
        }
      },
      T: { en: { w: { g: ['voltage gain', 'power gain'] }, q: 'A common-emitter amplifier has β = <b>{b}</b>, input resistance <b>{Ri} kΩ</b> and load resistance <b>{RL} kΩ</b>. Find its <b>{g}</b>.',
        s: 'Voltage gain = β × R<sub>L</sub> ⁄ R<sub>i</sub> = {b} × {RL} ⁄ {Ri} = {Av}. Power gain = β × voltage gain. Answer: {ans}.',
        t: ['Resistance ratio upside down: use R<sub>L</sub>/R<sub>i</sub>.', 'The gain also depends on the resistance ratio R<sub>L</sub>/R<sub>i</sub>.', 'Voltage gain = β R<sub>L</sub>/R<sub>i</sub>; power gain = β × voltage gain. You mixed them up.'] } } }
  ]);
})();
