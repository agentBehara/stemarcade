// Exam Drill chapter: Group 17 and Group 18 Elements (AP Inter 2nd year chemistry / JEE Main). Original problems, textbook facts.
(function () {
  const hx = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) % 1000003; return h + 1; };
  const F = h => ({ h, k: 'c' + h, x: hx(h) });
  const sx = (k, rest, ch) => (k === 1 ? 'x' : k + 'x') + ' + (' + DR.n(rest) + ') = ' + DR.n(ch);

  // orders (w.p order): answer, wrong [order, trap, other-property index for {o}]
  // traps: 0 reversed, 1 order of another property ({o1}), 2 order of another property ({o2}), 3 special ({sp})
  const ORD = [
    ['Cl₂ > Br₂ > F₂ > I₂', [['F₂ > Cl₂ > Br₂ > I₂', 3], ['I₂ > F₂ > Br₂ > Cl₂', 0], ['I₂ > Br₂ > Cl₂ > F₂', 1, 2]]],
    ['F₂ > Cl₂ > Br₂ > I₂', [['Cl₂ > F₂ > Br₂ > I₂', 3], ['I₂ > Br₂ > Cl₂ > F₂', 0], ['Cl₂ > Br₂ > F₂ > I₂', 1, 0]]],
    ['I₂ > Br₂ > Cl₂ > F₂', [['F₂ > Cl₂ > Br₂ > I₂', 0], ['Cl₂ > Br₂ > F₂ > I₂', 1, 0], ['I₂ > Br₂ > F₂ > Cl₂', 3]]],
    ['F > Cl > Br > I', [['Cl > F > Br > I', 1, 4], ['I > Br > Cl > F', 0], ['Cl > Br > F > I', 2, 0]]],
    ['Cl > F > Br > I', [['F > Cl > Br > I', 3], ['I > Br > F > Cl', 0], ['I > Br > Cl > F', 1, 5]]],
    ['I > Br > Cl > F', [['F > Cl > Br > I', 0], ['Cl > F > Br > I', 1, 4], ['Cl > Br > F > I', 2, 0]]],
    ['HI > HBr > HCl > HF', [['HF > HCl > HBr > HI', 1, 7], ['HF > HI > HBr > HCl', 2, 8], ['HCl > HBr > HI > HF', 3]]],
    ['HF > HCl > HBr > HI', [['HI > HBr > HCl > HF', 1, 6], ['HF > HI > HBr > HCl', 2, 8], ['HCl > HF > HBr > HI', 3]]],
    ['HF > HI > HBr > HCl', [['HI > HBr > HCl > HF', 3], ['HF > HCl > HBr > HI', 1, 7], ['HCl > HBr > HI > HF', 0]]]];

  // acid strength sets: members (strongest first)
  const AC = [['HClO₄', 'HClO₃', 'HClO₂', 'HOCl'], ['HI', 'HBr', 'HCl', 'HF'], ['HClO₃', 'HOCl', 'HOBr', 'HOI']];

  // VSEPR: formula, central atom, σ bonds, lone pairs on central atom, lone pairs on outer atoms, π bonds, shape, [wrong shape, trap]
  // shapes: 0 linear 1 bent 2 T 3 trig planar 4 trig pyramidal 5 tetrahedral 6 see-saw 7 square planar 8 square pyramidal 9 TBP 10 octahedral 11 distorted oct 12 pentagonal bipyramidal
  const VS = [
    ['ClF', 'Cl', 1, 3, 3, 0, 0, null], ['ClF₃', 'Cl', 3, 2, 9, 0, 2, [[9, 0], [3, 1], [4, 2]]], ['BrF₃', 'Br', 3, 2, 9, 0, 2, [[9, 0], [3, 1], [4, 2]]],
    ['ClF₅', 'Cl', 5, 1, 15, 0, 8, [[10, 0], [9, 1], [7, 3]]], ['BrF₅', 'Br', 5, 1, 15, 0, 8, [[10, 0], [9, 1], [7, 3]]], ['IF₅', 'I', 5, 1, 15, 0, 8, [[10, 0], [9, 1], [7, 3]]],
    ['IF₇', 'I', 7, 0, 21, 0, 12, [[11, 3], [10, 4], [8, 4]]], ['XeF₂', 'Xe', 2, 3, 6, 0, 0, [[9, 0], [1, 2], [2, 2]]], ['XeF₄', 'Xe', 4, 2, 12, 0, 7, [[10, 0], [5, 1], [6, 3]]],
    ['XeF₆', 'Xe', 6, 1, 18, 0, 11, [[12, 0], [10, 1], [8, 3]]], ['XeO₃', 'Xe', 3, 1, 6, 3, 4, [[5, 0], [3, 1], [2, 2]]], ['XeOF₄', 'Xe', 5, 1, 14, 1, 8, [[10, 0], [9, 1], [7, 3]]]];
  const HY = { 2: 'sp', 3: 'sp²', 4: 'sp³', 5: 'sp³d', 6: 'sp³d²', 7: 'sp³d³' };
  const SH = [['linear', 'రేఖీయ', 'நேர்கோட்டு', 'ರೇಖೀಯ', 'രേഖീയം'], ['bent (V-shaped)', 'కోణీయ (V-ఆకారం)', 'கோண வடிவம் (V)', 'ಬಾಗಿದ (V-ಆಕಾರ)', 'കോണീയം (V-ആകൃതി)'],
    ['T-shaped', 'T-ఆకారం', 'T-வடிவம்', 'T-ಆಕಾರ', 'T-ആകൃതി'], ['trigonal planar', 'సమతల త్రిభుజాకారం', 'முக்கோணத் தளம்', 'ತ್ರಿಕೋನೀಯ ಸಮತಲ', 'ത്രികോണ സമതലം'],
    ['trigonal pyramidal', 'త్రిభుజాకార పిరమిడ్', 'முக்கோணப் பிரமிடு', 'ತ್ರಿಕೋನೀಯ ಪಿರಮಿಡ್', 'ത്രികോണ പിരമിഡ്'], ['tetrahedral', 'చతుర్ముఖీయం', 'நான்முகி', 'ಚತುಷ್ಫಲಕೀಯ', 'ചതുഷ്ഫലകം'],
    ['see-saw', 'సీ-సా', 'சீ-சா', 'ಸೀ-ಸಾ', 'സീ-സോ'], ['square planar', 'సమతల చతురస్రం', 'சதுரத் தளம்', 'ಚೌಕ ಸಮತಲ', 'സമചതുര സമതലം'],
    ['square pyramidal', 'చతురస్ర పిరమిడ్', 'சதுரப் பிரமிடு', 'ಚೌಕ ಪಿರಮಿಡ್', 'സമചതുര പിരമിഡ്'], ['trigonal bipyramidal', 'త్రిభుజాకార ద్విపిరమిడ్', 'முக்கோண இருபிரமிடு', 'ತ್ರಿಕೋನೀಯ ದ್ವಿಪಿರಮಿಡ್', 'ത്രികോണ ദ്വിപിരമിഡ്'],
    ['octahedral', 'అష్టముఖీయం', 'எண்முகி', 'ಅಷ್ಟಫಲಕೀಯ', 'അഷ്ടഫലകം'], ['distorted octahedral', 'వికృత అష్టముఖీయం', 'உருக்குலைந்த எண்முகி', 'ವಿರೂಪ ಅಷ್ಟಫಲಕೀಯ', 'വികൃത അഷ്ടഫലകം'],
    ['pentagonal bipyramidal', 'పంచభుజ ద్విపిరమిడ్', 'ஐங்கோண இருபிரமிடு', 'ಪಂಚಕೋನೀಯ ದ್ವಿಪಿರಮಿಡ್', 'പഞ്ചഭുജ ദ്വിപിരമിഡ്']];
  const LG = ['en', 'te', 'ta', 'kn', 'ml'];
  const S = i => { const L = {}; LG.forEach((l, j) => { L[l] = SH[i][j]; }); return { L, k: 'w-sh' + i, x: 100 + i }; };

  // oxidation states: formula, element, atoms of it, sum of other atoms, charge, trap for the sign slip
  const OX = [['HOCl', 'Cl', 1, -1, 0, 0], ['HClO₂', 'Cl', 1, -3, 0, 0], ['HClO₃', 'Cl', 1, -5, 0, 0], ['HClO₄', 'Cl', 1, -7, 0, 0], ['Cl₂O', 'Cl', 2, -2, 0, 0], ['ClO₂', 'Cl', 1, -4, 0, 0],
    ['Cl₂O₇', 'Cl', 2, -14, 0, 0], ['ClO₄⁻', 'Cl', 1, -8, -1, 0], ['ClF₃', 'Cl', 1, -3, 0, 2], ['BrF₅', 'Br', 1, -5, 0, 2], ['IF₇', 'I', 1, -7, 0, 2], ['ICl', 'I', 1, -1, 0, 2],
    ['XeF₂', 'Xe', 1, -2, 0, 3], ['XeF₄', 'Xe', 1, -4, 0, 3], ['XeF₆', 'Xe', 1, -6, 0, 3], ['XeO₃', 'Xe', 1, -6, 0, 3], ['XeOF₄', 'Xe', 1, -6, 0, 3], ['XeO₄', 'Xe', 1, -8, 0, 3]];

  // reactions: left part, condition (w.cd index), right part, answer, wrong [formula, trap]
  const RX = [['XeF₆ + 3H₂O', 0, ' → ? + 6HF', 'XeO₃', [['XeOF₄', 0], ['XeO₂F₂', 3], ['XeO₄', 1]]],
    ['XeF₆ + H₂O', 0, ' → ? + 2HF', 'XeOF₄', [['XeO₃', 2], ['XeO₂F₂', 3], ['XeF₄', 1]]],
    ['Cl₂ + 2NaOH', 1, ' → NaCl + ? + H₂O', 'NaOCl', [['NaClO₃', 4], ['NaClO₄', 6], ['NaClO₂', 6]]],
    ['3Cl₂ + 6NaOH', 2, ' → 5NaCl + ? + 3H₂O', 'NaClO₃', [['NaOCl', 5], ['NaClO₄', 6], ['NaClO₂', 6]]],
    ['Cl₂ + H₂O', 0, ' → HCl + ?', 'HOCl', [['O₂', 7], ['HClO₃', 6], ['HClO₂', 6]]],
    ['2F₂ + 2H₂O', 0, ' → 4HF + ?', 'O₂', [['H₂', 8], ['H₂O₂', 8], ['OF₂', 6]]],
    ['XeF₄ + O₂F₂', 0, ' → ? + O₂', 'XeF₆', [['XeF₂', 9], ['XeOF₄', 9], ['XeO₃', 9]]],
    ['2Ca(OH)₂ + 2Cl₂', 0, ' → ? + CaCl₂ + 2H₂O', 'Ca(OCl)₂', [['Ca(ClO₃)₂', 6], ['Ca(ClO₄)₂', 6], ['CaO', 6]]]];

  DR.add('cp17', { subj: 'chemistry', name: { en: 'Group 17 and 18 Elements' }, sub: { en: 'Halogen trends, acid strength, interhalogens, xenon compounds: shapes, oxidation states, reactions' } }, [
    { id: 'cp171', type: 'mcq', make(r) {
        const pI = r.int(0, ORD.length - 1), [a, w] = ORD[pI];
        const v = { pI, whyI: pI, spI: pI, o1I: 0, o2I: 0 };
        w.forEach(x => { if (x[1] === 1) v.o1I = x[2]; if (x[1] === 2) v.o2I = x[2]; });
        return { v, ans: F(a), wr: w.map(x => [F(x[0]), x[1]]) };
      },
      T: { en: { w: {
          p: ['X–X bond dissociation enthalpy', 'oxidising power of X₂', 'X–X bond length', 'electronegativity', 'magnitude of electron gain enthalpy', 'atomic radius', 'acid strength in water', 'thermal stability', 'boiling point'],
          o1: ['X–X bond dissociation enthalpy', 'oxidising power of X₂', 'X–X bond length', 'electronegativity', 'magnitude of electron gain enthalpy', 'atomic radius', 'acid strength in water', 'thermal stability', 'boiling point'],
          o2: ['X–X bond dissociation enthalpy', 'oxidising power of X₂', 'X–X bond length', 'electronegativity', 'magnitude of electron gain enthalpy', 'atomic radius', 'acid strength in water', 'thermal stability', 'boiling point'],
          why: ['Bond enthalpy falls with size, but F₂ is low because the lone pairs on the two small F atoms repel.', 'F₂ is the strongest oxidant (weak F–F bond, very high hydration enthalpy of F⁻); oxidising power falls down the group.', 'Bond length grows with atomic size down the group.', 'Electronegativity falls down the group; F is the most electronegative element.', 'Electron gain enthalpy becomes less negative down the group, except that Cl is more negative than the very small F.', 'Atomic radius increases down the group.', 'The H–X bond weakens down the group, so HI gives up H⁺ most easily; HF is the weakest.', 'The H–X bond is strongest in HF and weakest in HI.', 'Boiling point rises with molar mass from HCl to HI; HF is the highest because of H-bonding.'],
          sp: ['F₂ is the exception: lone-pair repulsion weakens the F–F bond, so F₂ falls below Br₂.', 'Cl has the most negative electron gain enthalpy, but F₂ is still the strongest oxidant.', 'Bond length simply grows with atomic size; F₂ has the shortest bond.', '', 'The small F atom repels the incoming electron, so Cl, not F, has the most negative value.', '', 'HF is the weakest: its H–F bond is the strongest.', 'The H–F bond is the strongest, so HF is the most stable.', 'HF is H-bonded, so it boils highest despite its low mass.'] },
        q: 'Correct order of <b>{p}</b>:',
        s: '{why} So: {ans}.',
        t: ['That order is reversed.', 'That is the order of {o1}.', 'That is the order of {o2}.', '{sp}'] } } },

    { id: 'cp172', type: 'mcq', make(r) {
        const sI = r.int(0, AC.length - 1), m = AC[sI], strong = r() < .5;
        const ans = strong ? m[0] : m[3], opp = strong ? m[3] : m[0];
        return { v: { askI: strong ? 0 : 1, whyI: sI, ord: m.join(' > '), list: r.shuffle(m).join(', ') }, ans: F(ans), wr: [[F(opp), 0], [F(m[1]), 1], [F(m[2]), 1]] };
      },
      T: { en: { w: { ask: ['strongest acid', 'weakest acid'],
          why: ['More O atoms on Cl spread the negative charge of the anion, so ClO₄⁻ is the most stable anion and HClO₄ the strongest acid.', 'The H–X bond weakens from HF to HI, so HI ionises most easily.', 'More O atoms make HClO₃ the strongest; among HOX, the more electronegative X pulls electrons better: HOCl > HOBr > HOI.'] },
        q: 'Among <b>{list}</b>, which is the <b>{ask}</b>?',
        s: '{why} Acid strength: {ord}. Answer: {ans}.',
        t: ['That is the other end of the series: {ord}.', 'That one lies in the middle: {ord}.'] } } },

    { id: 'cp173', type: 'mcq', make(r) {
        for (;;) {
          const [f, c, bp, lp, olp, pi] = r.pick(VS), sn = bp + lp;
          const v = { f, c, bp, lp, sn, hy: HY[sn], pi };
          if (r() < .5) {
            const wr = [];
            if (lp && HY[bp]) wr.push([F(HY[bp]), 0]);
            if (pi && HY[sn + pi]) wr.push([F(HY[sn + pi]), 1]);
            [sn + 1, sn - 1, sn + 2, sn - 2, sn - 3, sn + 3].forEach(n => { if (HY[n] && wr.length < 3 && !wr.some(w => w[0].h === HY[n])) wr.push([F(HY[n]), 2]); });
            if (wr.length < 3) continue;
            return { v: Object.assign(v, { askI: 0 }), ans: F(HY[sn]), wr: wr.slice(0, 3) };
          }
          const wr = [[lp + olp, 3]];
          if (lp) wr.push([2 * lp, 4]); else wr.push([1, 5]);
          return { v: Object.assign(v, { askI: 1 }), ans: lp, wr };
        }
      },
      T: { en: { w: { ask: ['hybridisation of the central atom', 'number of lone pairs on the central atom'] },
        q: 'In <b>{f}</b>, what is the <b>{ask}</b>?',
        s: '{c} in {f} forms {bp} σ bonds and keeps {lp} lone pair(s). Steric number = {bp} + {lp} = {sn} → {hy}. Answer: {ans}.',
        t: ['You ignored the {lp} lone pair(s) on {c}: count σ bonds + lone pairs.', 'π bonds do not count: use σ bonds + lone pairs = {sn}.', 'Steric number = σ bonds + lone pairs = {sn} → {hy}.', 'Count only the lone pairs on the central atom {c}, not those on the outer atoms.', 'Lone pairs = non-bonding electrons ÷ 2.', '{c} keeps no lone pair here: all its valence electrons are used in bonds.'] } } },

    { id: 'cp174', type: 'mcq', make(r) {
        const e = r.pick(VS.filter(x => x[7]));
        const [f, c, bp, lp, , , sh, w] = e;
        return { v: { f, c, bp, lp }, ans: S(sh), wr: w.map(([i, t]) => [S(i), t]) };
      },
      T: { en: { q: 'What is the shape of <b>{f}</b> (VSEPR)?',
        s: '{c} has {bp} bond pair(s) and {lp} lone pair(s). Lone pairs take the positions that keep repulsion lowest; the shape describes the atoms only: {ans}.',
        t: ['That is the arrangement of all the electron pairs; the shape counts only the atoms.', 'You ignored the {lp} lone pair(s) on {c}.', 'Lone pairs take the positions that keep them far apart (equatorial in a trigonal bipyramid); check where they go.', 'Count the lone pairs on {c} again: it has {lp}.', '{c} forms {bp} bonds; count them again.'] } } },

    { id: 'cp175', type: 'num', make(r) {
        const [f, E, k, rest, ch, st] = r.pick(OX), x = (ch - rest) / k;
        const wr = [[-x, st]];
        if (k > 1) wr.push([x * k, 1]);
        return { v: { f, E, k, work: sx(k, rest, ch) }, ans: x, wr };
      },
      T: { en: { q: 'Find the oxidation state of <b>{E}</b> in <b>{f}</b>.',
        s: 'Take H = +1, O = −2 and F = −1 (in an interhalogen the more electronegative halogen is −1), and the overall charge. With x for {E}: {work}, so x = {ans}.',
        t: ['Sign slip: solve {work} carefully.', 'That is the total for all {k} {E} atoms; divide by {k}.', 'In an interhalogen the more electronegative halogen is −1, so the central halogen is positive.', 'O (−2) and F (−1) are more electronegative, so Xe is positive.'] } } },

    { id: 'cp176', type: 'mcq', make(r) {
        const [e1, cdI, e2, a, w] = r.pick(RX);
        return { v: { e1, cdI, e2, full: e1 + e2.replace('?', a) }, ans: F(a), wr: w.map(([o, t]) => [F(o), t]) };
      },
      T: { en: { w: { cd: ['', ' (cold, dilute)', ' (hot, concentrated)'] },
        q: 'Find the missing product: <b>{e1}{cd}{e2}</b>',
        s: 'The missing product is {ans}: {full}.',
        t: ['That is partial hydrolysis (one H₂O per XeF₆).', 'Hydrolysis does not change the oxidation state of Xe (+6).', 'XeO₃ needs complete hydrolysis with 3 H₂O.', 'XeO₂F₂ forms with 2 H₂O and gives 4HF; check the balance.', 'Hot, concentrated alkali gives chlorate (NaClO₃); cold, dilute gives hypochlorite.', 'Cold, dilute alkali gives hypochlorite (NaOCl); hot, concentrated gives chlorate.', 'Balance the atoms and the oxidation states: that product does not fit.', 'Cl₂ forms HOCl with water; it is F₂ that oxidises water to O₂.', 'F₂ is a strong oxidant: it oxidises water to O₂.', 'O₂F₂ is a fluorinating agent: Xe goes from +4 to +6, giving XeF₆.'] } } }
  ]);
})();
