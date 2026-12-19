// Exam Drill chapter: Ionic Equilibrium, Acids and Bases (AP Inter 1st year chemistry / JEE Main). Original problems.
(function () {
  const r2 = x => Math.round(x * 100) / 100;
  const LG = { 1: 0, 2: 0.30, 3: 0.48, 4: 0.60, 5: 0.70, 6: 0.78, 8: 0.90 };
  // a value in scientific notation as an option: x = log10 so options compare well
  const sci = val => {
    let e = Math.floor(Math.log10(val) + 1e-9), m = Math.round(val / Math.pow(10, e) * 100) / 100;
    if (m >= 10) { m = Math.round(m / 10 * 100) / 100; e++; }
    const ex = '10<sup>' + (e < 0 ? '−' : '') + Math.abs(e) + '</sup>';
    return { h: (m === 1 ? '' : m + ' × ') + ex, k: 's' + m + 'e' + e, x: Math.log10(m) + e };
  };
  const WD = {
    c0: { L: { en: 'strong acid + strong base: no hydrolysis, pH = 7', te: 'ప్రబల ఆమ్లం + ప్రబల క్షారం: జలవిశ్లేషణ లేదు, pH = 7', ta: 'வலிமைமிகு அமிலம் + வலிமைமிகு காரம்: நீராற்பகுப்பு இல்லை, pH = 7', kn: 'ಪ್ರಬಲ ಆಮ್ಲ + ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ: ಜಲವಿಭಜನೆ ಇಲ್ಲ, pH = 7', ml: 'ശക്ത ആസിഡ് + ശക്ത ബേസ്: ജലവിശ്ലേഷണം ഇല്ല, pH = 7' }, k: 'w-sasb', x: 1 },
    c1: { L: { en: 'strong acid + weak base: cation hydrolyses, pH < 7', te: 'ప్రబల ఆమ్లం + దుర్బల క్షారం: కాటయాన్ జలవిశ్లేషణ, pH < 7', ta: 'வலிமைமிகு அமிலம் + வலிமைகுறை காரம்: நேர்அயனி நீராற்பகுப்பு, pH < 7', kn: 'ಪ್ರಬಲ ಆಮ್ಲ + ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ: ಕ್ಯಾಟಯಾನ್ ಜಲವಿಭಜನೆ, pH < 7', ml: 'ശക്ത ആസിഡ് + ദുർബല ബേസ്: കാറ്റയോൺ ജലവിശ്ലേഷണം, pH < 7' }, k: 'w-sawb', x: 2 },
    c2: { L: { en: 'weak acid + strong base: anion hydrolyses, pH > 7', te: 'దుర్బల ఆమ్లం + ప్రబల క్షారం: ఆనయాన్ జలవిశ్లేషణ, pH > 7', ta: 'வலிமைகுறை அமிலம் + வலிமைமிகு காரம்: எதிர்அயனி நீராற்பகுப்பு, pH > 7', kn: 'ದುರ್ಬಲ ಆಮ್ಲ + ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ: ಆನಯಾನ್ ಜಲವಿಭಜನೆ, pH > 7', ml: 'ദുർബല ആസിഡ് + ശക്ത ബേസ്: ആനയോൺ ജലവിശ്ലേഷണം, pH > 7' }, k: 'w-wasb', x: 3 },
    c3: { L: { en: 'weak acid + weak base: both ions hydrolyse, pH depends on Ka and Kb', te: 'దుర్బల ఆమ్లం + దుర్బల క్షారం: రెండు అయాన్లూ జలవిశ్లేషణ చెందుతాయి, pH Ka, Kb పై ఆధారపడుతుంది', ta: 'வலிமைகுறை அமிலம் + வலிமைகுறை காரம்: இரு அயனிகளும் நீராற்பகுப்படையும், pH ஆனது Ka, Kb ஐப் பொறுத்தது', kn: 'ದುರ್ಬಲ ಆಮ್ಲ + ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ: ಎರಡೂ ಅಯಾನುಗಳು ಜಲವಿಭಜನೆಗೊಳ್ಳುತ್ತವೆ, pH Ka ಮತ್ತು Kb ಮೇಲೆ ಅವಲಂಬಿತ', ml: 'ദുർബല ആസിഡ് + ദുർബല ബേസ്: രണ്ട് അയോണുകളും ജലവിശ്ലേഷണം ചെയ്യും, pH Ka, Kb എന്നിവയെ ആശ്രയിക്കുന്നു' }, k: 'w-wawb', x: 4 }
  };
  const fo = s => ({ h: s, k: 'f-' + s, x: [...s].reduce((a, c) => (a * 31 + c.codePointAt(0)) % 1000003, 7) });

  DR.add('cacid', { subj: 'chemistry', name: { en: 'Ionic Equilibrium: Acids and Bases' }, sub: { en: 'pH and pOH, weak acids, buffers, salt hydrolysis, Ksp and solubility, conjugate pairs, Lewis acids' } }, [
    { id: 'cacid1', type: 'num', make(r) {
        for (;;) {
          const [X, f, base] = r.pick([['HCl', 1, 0], ['HNO₃', 1, 0], ['H₂SO₄', 2, 0], ['NaOH', 1, 1], ['KOH', 1, 1], ['Ba(OH)₂', 2, 1], ['Ca(OH)₂', 2, 1]]);
          const m = r.pick([1, 2, 3, 4, 5]), n = r.int(2, 4), fm = f * m;
          if (LG[fm] === undefined || fm === 1) continue;
          const p = r2(n - LG[fm]), ans = base ? r2(14 - p) : p;
          const wr = [];
          if (f === 2) wr.push([base ? r2(14 - (n - LG[m])) : r2(n - LG[m]), 0]);
          if (base) wr.push([p, 1]); else wr.push([r2(14 - p), 3]);
          wr.push([base ? r2(14 - (n + LG[fm])) : r2(n + LG[fm]), 2]);
          if (m > 1) wr.push([base ? 14 - n : n, 4]);
          const c = (m === 1 ? '' : m + ' × ') + '10<sup>−' + n + '</sup>';
          return { v: { X, c, ion: base ? 'OH⁻' : 'H⁺', f, fc: (fm === 1 ? '' : fm + ' × ') + '10<sup>−' + n + '</sup>', p: DR.n(p), lg: DR.n(LG[fm]), n,
            st: base ? 'pOH = ' + n + ' − ' + DR.n(LG[fm]) + ' = ' + DR.n(p) + '; pH = 14 − ' + DR.n(p) : 'pH = ' + n + ' − ' + DR.n(LG[fm]) },
            ans, wr: wr.slice(0, 3) };
        }
      },
      T: { en: { q: 'Find the pH of a <b>{c} M</b> solution of <b>{X}</b> (fully ionised, 25 °C). log 2 = 0.30, log 3 = 0.48.',
        s: 'Each {X} gives {f} {ion}, so [{ion}] = {fc} M. {st} = {ans}.',
        t: ['{X} gives {f} {ion} per formula unit: multiply the concentration by {f}.', 'That is pOH. pH = 14 − pOH.', '−log(m × 10⁻ⁿ) = n − log m; you added log m.', '{X} is an acid: −log[H⁺] is already the pH. Do not subtract from 14.', 'You dropped the number in front of 10⁻ⁿ; it changes the log.'] } } },

    { id: 'cacid2', type: 'num', make(r) {
        for (;;) {
          const s = r.int(2, 6), k = r.int(2, 4), c = r.int(1, 2);
          const Ka = s * s * Math.pow(10, c - 2 * k);
          if (Ka / Math.pow(10, -c) > 0.0025 || Ka < 1e-10) continue;
          const ans = r2(k - LG[s]), w2 = r2(k - c - LG[s]);
          if (w2 <= 0.3 || c === ans) continue;
          return { v: { C: c === 1 ? '0.1' : '0.01', Ka: sci(Ka), H: (s === 1 ? '' : s + ' × ') + '10<sup>−' + k + '</sup>' },
            ans, wr: [[r2(2 * ans), 0], [c, 1], [w2, 2]] };
        }
      },
      T: { en: { q: 'Find the pH of a <b>{C} M</b> weak acid HA with K<sub>a</sub> = <b>{Ka}</b>. log 2 = 0.30, log 3 = 0.48.',
        s: '[H⁺] = √(K<sub>a</sub>·C) = √({Ka} × {C}) = {H} M. pH = −log[H⁺] = {ans}.',
        t: ['Take the square root: [H⁺] = √(Ka·C), not Ka·C.', 'A weak acid is only slightly ionised, so [H⁺] is much less than C.', 'pH = ½(pKa − log C); you used + log C.'] } } },

    { id: 'cacid3', type: 'num', make(r) {
        const base = r() < .45;
        const [sa, aa] = r.pick([[0.2, 0.1], [0.1, 0.2], [0.3, 0.1], [0.1, 0.3], [0.4, 0.1], [0.1, 0.4], [0.4, 0.2], [0.2, 0.4], [0.6, 0.2], [0.2, 0.6]]);
        const ratio = sa / aa, lr = ratio >= 1 ? LG[Math.round(ratio)] : -LG[Math.round(1 / ratio)];
        const pK = base ? r.pick([4.74, 4.2, 3.8, 5.0]) : r.pick([4.74, 4.2, 3.75, 5.0, 4.8]);
        const x = r2(pK + lr);
        if (!base) return { v: { pK: DR.n(pK), sa, aa, lr: DR.n(lr), x: DR.n(x), K: 'pK<sub>a</sub>', A: 'HA', S: 'NaA',
            st: 'pH = pK<sub>a</sub> + log([NaA] ⁄ [HA]) = ' + DR.n(pK) + ' + (' + DR.n(lr) + ')' },
          ans: x, wr: [[r2(pK - lr), 0], [pK, 1], [r2(14 - x), 2]] };
        return { v: { pK: DR.n(pK), sa, aa, lr: DR.n(lr), x: DR.n(x), K: 'pK<sub>b</sub>', A: 'BOH', S: 'BCl',
            st: 'pOH = pK<sub>b</sub> + log([BCl] ⁄ [BOH]) = ' + DR.n(pK) + ' + (' + DR.n(lr) + ') = ' + DR.n(x) + '; pH = 14 − ' + DR.n(x) },
          ans: r2(14 - x), wr: [[r2(14 - pK + lr), 0], [x, 3], [r2(14 - pK), 1]] };
      },
      T: { en: { q: 'A buffer has <b>{aa} M {A}</b> and <b>{sa} M {S}</b>. {K} = <b>{pK}</b>. Find its pH. log 2 = 0.30, log 3 = 0.48.',
        s: '{st} = {ans}.',
        t: ['Ratio upside down: it is log([salt] ⁄ [acid or base]).', 'The concentrations are not equal, so the log term is not zero.', 'This is an acidic buffer: Henderson gives the pH directly.', 'That is pOH. For a basic buffer pH = 14 − pOH.'] } } },

    { id: 'cacid4', type: 'mcq', make(r) {
        const B = [['NaCl', 'HCl', 'NaOH', 0], ['KNO₃', 'HNO₃', 'KOH', 0], ['KCl', 'HCl', 'KOH', 0], ['Na₂SO₄', 'H₂SO₄', 'NaOH', 0],
          ['NH₄Cl', 'HCl', 'NH₄OH', 1], ['(NH₄)₂SO₄', 'H₂SO₄', 'NH₄OH', 1], ['CuSO₄', 'H₂SO₄', 'Cu(OH)₂', 1], ['FeCl₃', 'HCl', 'Fe(OH)₃', 1], ['NH₄NO₃', 'HNO₃', 'NH₄OH', 1],
          ['CH₃COONa', 'CH₃COOH', 'NaOH', 2], ['Na₂CO₃', 'H₂CO₃', 'NaOH', 2], ['KCN', 'HCN', 'KOH', 2], ['CH₃COOK', 'CH₃COOH', 'KOH', 2],
          ['CH₃COONH₄', 'CH₃COOH', 'NH₄OH', 3], ['NH₄CN', 'HCN', 'NH₄OH', 3], ['(NH₄)₂CO₃', 'H₂CO₃', 'NH₄OH', 3]];
        const [X, A, Bs, c] = r.pick(B), all = [WD.c0, WD.c1, WD.c2, WD.c3];
        return { v: { X, A, B: Bs }, ans: all[c], wr: [0, 1, 2, 3].filter(i => i !== c).map(i => [all[i], i]) };
      },
      T: { en: { q: 'The salt <b>{X}</b> in water:',
        s: '{X} comes from {A} and {B}. Answer: {ans}.',
        t: ['Salts of a strong acid and a strong base do not hydrolyse; {X} is not of this type.', 'A salt of a strong acid and a weak base gives an acidic solution; {X} is not of this type.', 'A salt of a weak acid and a strong base gives a basic solution; {X} is not of this type.', 'Both ions hydrolyse only when both parents are weak; {X} is not of this type.'] } } },

    { id: 'cacid5', type: 'mcq', make(r) {
        const AB = [['AgCl', 'NaCl', 'Cl⁻'], ['BaSO₄', 'Na₂SO₄', 'SO₄²⁻'], ['AgBr', 'KBr', 'Br⁻']];
        const AB2 = [['CaF₂', 'NaF', 'F⁻'], ['PbI₂', 'KI', 'I⁻'], ['Mg(OH)₂', 'NaOH', 'OH⁻']];
        const A2B = [['Ag₂CrO₄'], ['Ag₂CO₃']];
        const mode = r.pick([0, 0, 1, 1, 2]);
        const base = { X: '', src: '', ion: '', ty: '', form: '', e: 0, e2: 0, given: '', how: '' };
        if (mode < 2) {
          const t = r.int(0, 2), [X] = r.pick([AB, AB2, A2B][t]), a = r.pick([1, 2, 3, 5]), n = t === 0 ? r.int(3, 6) : r.int(2, 5);
          const s = a * Math.pow(10, -n), ty = ['AB', 'AB₂', 'A₂B'][t], form = t === 0 ? 's²' : '4s³';
          const Ksp = t === 0 ? s * s : 4 * s * s * s;
          const v = Object.assign(base, { X, ty, form, e: n, e2: 2 * n });
          if (mode === 0) {
            v.given = 's = <b>' + sci(s).h + ' mol L⁻¹</b>'; v.how = 'K<sub>sp</sub> = ' + form + ' = ' + (t ? '4 × ' : '') + '(' + sci(s).h + ')' + (t ? '³' : '²');
            v.wantI = 0;
            return { v, ans: sci(Ksp), wr: t === 0 ? [[sci(4 * s * s * s), 0], [sci(2 * s * s), 3], [sci(s), 4]] : [[sci(s * s), 0], [sci(s * s * s), 1], [sci(2 * s * s * s), 2]] };
          }
          v.wantI = 1; v.given = 'K<sub>sp</sub> = <b>' + sci(Ksp).h + '</b>';
          if (t === 0) {
            const sk = sci(Ksp), m = Math.pow(10, sk.x - Math.floor(sk.x + 1e-9)), ek = Math.floor(sk.x + 1e-9);
            if (ek % 2 !== 0 || a === 1 || a === 5) return this.make(r);
            v.how = 's = √K<sub>sp</sub> = √(' + sk.h + ')';
            return { v, ans: sci(s), wr: [[sci(Math.cbrt(Ksp / 4)), 0], [sci(Ksp), 4], [sci(Math.sqrt(m) * Math.pow(10, ek)), 5]] };
          }
          v.how = 's = ∛(K<sub>sp</sub> ⁄ 4) = ∛(' + sci(Ksp).h + ' ⁄ 4)';
          return { v, ans: sci(s), wr: [[sci(Math.sqrt(Ksp)), 0], [sci(Math.cbrt(Ksp)), 1], [sci(Math.cbrt(Ksp / 2)), 2]] };
        }
        // common ion
        const ab = r() < .5, [X, src, ion] = r.pick(ab ? AB : AB2), c = r.pick([0.1, 0.01, 0.2]), a = r.pick([1, 2, 4, 5, 8]);
        const p = ab ? r.int(10, 13) : r.int(9, 12), Ksp = a * Math.pow(10, -p);
        const v = Object.assign(base, { X, src, ion, ty: ab ? 'AB' : 'AB₂', form: ab ? 's²' : '4s³', wantI: 2, given: 'K<sub>sp</sub> = <b>' + sci(Ksp).h + '</b>, [' + src + '] = <b>' + c + ' M</b>' });
        if (ab) { v.how = 's ≈ K<sub>sp</sub> ⁄ [' + ion + '] = ' + sci(Ksp).h + ' ⁄ ' + c; return { v, ans: sci(Ksp / c), wr: [[sci(Math.sqrt(Ksp)), 6], [sci(Ksp * c), 7], [sci(Ksp / (c * c)), 8]] }; }
        v.how = 's ≈ K<sub>sp</sub> ⁄ [' + ion + ']² = ' + sci(Ksp).h + ' ⁄ ' + c + '²';
        return { v, ans: sci(Ksp / (c * c)), wr: [[sci(Ksp / c), 9], [sci(Ksp / (4 * c * c)), 10], [sci(Math.cbrt(Ksp / 4)), 6]] };
      },
      T: { en: { w: { want: ['K<sub>sp</sub>', 'solubility s (mol L⁻¹)', 'solubility s (mol L⁻¹) in this solution'] },
        q: 'For <b>{X}</b>, {given}. Find its {want}.',
        s: '{how} = {ans}.',
        t: ['Wrong salt type: {X} is {ty}, so K<sub>sp</sub> = {form}.', 'The ion with coefficient 2 has concentration 2s, not s.', 'Square the whole 2s: (2s)² = 4s², not 2s².', 'There is no factor 2 for an AB salt: K<sub>sp</sub> = s × s = s².', 'K<sub>sp</sub> and s are not equal: K<sub>sp</sub> = s², so s = √K<sub>sp</sub>.', 'Take the square root of the power of 10 as well: √(10<sup>−{e2}</sup>) = 10<sup>−{e}</sup>.', 'The common ion is already present, so s is much smaller than in pure water.', 'Divide K<sub>sp</sub> by the common-ion concentration; do not multiply.', 'Only one {ion} per formula of {X}: s = K<sub>sp</sub> ⁄ c, not ⁄ c².', 'The common ion is squared in K<sub>sp</sub>: s = K<sub>sp</sub> ⁄ c².', 'Each {src} gives one {ion}, so [{ion}] = c, not 2c.'] } } },

    { id: 'cacid6', type: 'mcq', make(r) {
        const mode = r.pick([0, 0, 1, 1, 2, 3, 4]);
        if (mode < 2) {
          const B = mode === 0 ? [['H₂O', 'OH⁻', 'H₃O⁺', 'O²⁻', 'OH'], ['NH₃', 'NH₂⁻', 'NH₄⁺', 'NH²⁻', 'NH₂'], ['HCO₃⁻', 'CO₃²⁻', 'H₂CO₃', 'H₃CO₃⁺', 'CO₃⁻'],
              ['H₂PO₄⁻', 'HPO₄²⁻', 'H₃PO₄', 'PO₄³⁻', 'HPO₄⁻'], ['H₂SO₄', 'HSO₄⁻', 'H₃SO₄⁺', 'SO₄²⁻', 'HSO₄'], ['H₂S', 'HS⁻', 'H₃S⁺', 'S²⁻', 'HS'], ['CH₃COOH', 'CH₃COO⁻', 'CH₃COOH₂⁺', 'CH₃CO₂²⁻', 'CH₃COO']]
            : [['NH₃', 'NH₄⁺', 'NH₂⁻', 'NH₅²⁺', 'NH₄'], ['H₂O', 'H₃O⁺', 'OH⁻', 'H₄O²⁺', 'H₃O'], ['OH⁻', 'H₂O', 'O²⁻', 'H₃O⁺', 'H₂O⁻'], ['HPO₄²⁻', 'H₂PO₄⁻', 'PO₄³⁻', 'H₃PO₄', 'H₂PO₄²⁻'],
              ['HSO₄⁻', 'H₂SO₄', 'SO₄²⁻', 'H₃SO₄⁺', 'H₂SO₄⁻'], ['HS⁻', 'H₂S', 'S²⁻', 'H₃S⁺', 'H₂S⁻'], ['CO₃²⁻', 'HCO₃⁻', 'HCO₃²⁻', 'H₂CO₃', 'HCO₃']];
          const e = r.pick(B);
          if (mode === 1 && e[0] === 'CO₃²⁻') return { v: { X: '<b>CO₃²⁻</b>', qaI: 1, qbI: 1 }, ans: fo('HCO₃⁻'), wr: [[fo('H₂CO₃'), 1], [fo('HCO₃²⁻'), 2], [fo('HCO₃'), 2]] };
          return { v: { X: '<b>' + e[0] + '</b>', qaI: mode, qbI: mode }, ans: fo(e[1]), wr: [[fo(e[2]), 0], [fo(e[3]), 1], [fo(e[4]), 2]] };
        }
        const LA = ['BF₃', 'AlCl₃', 'BCl₃', 'Fe³⁺', 'Ag⁺', 'Co³⁺'], LB = ['NH₃', 'H₂O', 'OH⁻', 'Cl⁻', 'CN⁻', 'F⁻'];
        if (mode === 2) { const o = r.shuffle(LB).slice(0, 3); return { v: { X: '', qaI: 2, qbI: 2 }, ans: fo(r.pick(LA)), wr: o.map(x => [fo(x), 3]) }; }
        if (mode === 3) { const o = r.shuffle(LA).slice(0, 3); return { v: { X: '', qaI: 3, qbI: 3 }, ans: fo(r.pick(LB)), wr: o.map(x => [fo(x), 4]) }; }
        const AM = ['H₂O', 'HCO₃⁻', 'HSO₄⁻', 'H₂PO₄⁻', 'HPO₄²⁻', 'HS⁻'];
        const NO = r.shuffle([['CO₃²⁻', 5], ['SO₄²⁻', 5], ['PO₄³⁻', 5], ['Cl⁻', 5], ['S²⁻', 5], ['NH₄⁺', 6], ['BF₃', 7]]).slice(0, 3);
        return { v: { X: '', qaI: 4, qbI: 4 }, ans: fo(r.pick(AM)), wr: NO.map(([x, t]) => [fo(x), t]) };
      },
      T: { en: { w: { qa: ['The conjugate base of', 'The conjugate acid of', 'Which of these is a Lewis acid?', 'Which of these is a Lewis base?', 'Which of these can act both as a Brønsted acid and as a Brønsted base?'],
          qb: ['is', 'is', '', '', ''] },
        q: '{qa} {X} {qb}',
        s: 'Conjugate base = species − H⁺; conjugate acid = species + H⁺. A Lewis acid accepts an electron pair; a Lewis base donates one. Answer: {ans}.',
        t: ['Wrong direction: conjugate base = remove one H⁺; conjugate acid = add one H⁺.', 'A conjugate pair differs by exactly one H⁺, not two.', 'H⁺ carries a +1 charge, so the charge must change by one as well.', 'That species has a lone pair to donate, so it is a Lewis base.', 'That species accepts an electron pair (electron-deficient molecule or metal cation), so it is a Lewis acid.', 'That species has no H⁺ to give, so it can act only as a base.', 'NH₄⁺ can give H⁺ but has no lone pair to accept another, so it is only an acid.', 'BF₃ has no hydrogen at all: it is a Lewis acid, not a Brønsted acid or base.'] } } }
  ]);
})();
