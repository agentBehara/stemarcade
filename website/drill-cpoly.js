// Exam Drill chapter: Polymers (AP Inter 2nd year chemistry / JEE Main). Fact questions come from banks; molar masses are calculated.
(function () {
  const N = DR.n;
  const hash = s => { let a = 7; for (const ch of s) a = (a * 131 + ch.codePointAt(0)) % 1000003; return a + 0.5; };
  const V = h => ({ h, k: 's' + h, x: hash(h) });
  const L5 = a => ({ en: a[0], te: a[1], ta: a[2], kn: a[3], ml: a[4] });
  const FW = o => ({ q0: o.q0, q1: o.q1, ss: o.ss, X: [''].concat(o.X || []), d0: o.D, d1: o.D, d2: o.D, dA: o.D });
  // fact template: items are strings (same in every language) or [en, te, ta, kn, ml]; mode(r) -> { a, w: [3 wrong], x: subject index }
  function FT(id, items, modes, en) {
    const lab = i => (typeof items[i] === 'string' ? V(items[i]) : { L: L5(items[i]), k: id + 'w' + i, x: i + 1 });
    return { id, type: 'mcq', make(r) {
        const m = r.int(0, modes.length - 1), g = modes[m](r);
        return { v: { q0I: m, q1I: m, ssI: m, XI: g.x === undefined ? 0 : g.x + 1, dAI: g.a, d0I: g.w[0], d1I: g.w[1], d2I: g.w[2] }, ans: lab(g.a), wr: g.w.map((i, j) => [lab(i), j]) };
      }, T: { en: { q: '{q0}<b>{X}</b>{q1}', s: '{ss} {dA}', t: ['{d0}', '{d1}', '{d2}'], w: FW(en) } } };
  }
  const pk = (r, pool, not) => r.shuffle(pool.filter(i => i !== not)).slice(0, 3);

  // polymers: index → name (natural rubber is translated), monomers, three confusable polymers
  const NR = ['Natural rubber', 'సహజ రబ్బరు', 'இயற்கை ரப்பர்', 'ನೈಸರ್ಗಿಕ ರಬ್ಬರ್', 'പ്രകൃതിദത്ത റബ്ബർ'];
  const PN = ['Polythene', 'PVC', 'Teflon', 'Polystyrene', 'Orlon (polyacrylonitrile)', NR, 'Neoprene', 'Buna-S', 'Buna-N', 'Nylon-6,6', 'Nylon-6', 'Terylene (Dacron)', 'Bakelite', 'Glyptal',
    'Nylon-2–nylon-6', 'PHBV', 'Melamine–formaldehyde resin'];
  const PM = ['CH₂=CH₂', 'CH₂=CHCl', 'CF₂=CF₂', 'C₆H₅CH=CH₂', 'CH₂=CHCN', 'CH₂=C(CH₃)–CH=CH₂', 'CH₂=C(Cl)–CH=CH₂', 'CH₂=CH–CH=CH₂ + C₆H₅CH=CH₂', 'CH₂=CH–CH=CH₂ + CH₂=CHCN',
    'H₂N(CH₂)₆NH₂ + HOOC(CH₂)₄COOH', 'caprolactam (C₆H₁₁NO)', 'HOCH₂CH₂OH + p-HOOC–C₆H₄–COOH', 'C₆H₅OH + HCHO', 'HOCH₂CH₂OH + o-HOOC–C₆H₄–COOH', 'H₂NCH₂COOH + H₂N(CH₂)₅COOH',
    'CH₃CH(OH)CH₂COOH + CH₃CH₂CH(OH)CH₂COOH', 'melamine + HCHO'];
  const PC = [[1, 2, 3], [2, 0, 6], [1, 0, 6], [7, 0, 4], [8, 1, 3], [6, 7, 8], [5, 1, 7], [8, 3, 5], [7, 4, 6], [10, 14, 11], [9, 14, 15], [13, 9, 12], [16, 11, 13], [11, 12, 9], [9, 10, 15], [14, 11, 13], [12, 9, 13]];
  const PD = ['Polythene: addition polymer of ethene, CH₂=CH₂; not biodegradable.', 'PVC: addition polymer of vinyl chloride, CH₂=CHCl; not biodegradable.', 'Teflon: addition polymer of tetrafluoroethene, CF₂=CF₂; not biodegradable.',
    'Polystyrene: addition polymer of styrene, C₆H₅CH=CH₂; not biodegradable.', 'Orlon (PAN): addition polymer of acrylonitrile, CH₂=CHCN.', 'Natural rubber: cis-1,4-polyisoprene, from isoprene CH₂=C(CH₃)–CH=CH₂.',
    'Neoprene: addition polymer of chloroprene, CH₂=C(Cl)–CH=CH₂.', 'Buna-S: addition copolymer of 1,3-butadiene and styrene.', 'Buna-N: addition copolymer of 1,3-butadiene and acrylonitrile.',
    'Nylon-6,6: condensation polymer of hexamethylenediamine and adipic acid; not biodegradable.', 'Nylon-6: made by heating caprolactam with water.', 'Terylene (Dacron): condensation polymer of ethylene glycol and terephthalic acid; not biodegradable.',
    'Bakelite: condensation polymer of phenol and formaldehyde; not biodegradable.', 'Glyptal: condensation polymer of ethylene glycol and phthalic acid.', 'Nylon-2–nylon-6: biodegradable condensation copolymer of glycine and aminocaproic acid.',
    'PHBV: biodegradable copolymer of 3-hydroxybutanoic acid and 3-hydroxypentanoic acid.', 'Melamine–formaldehyde: condensation polymer of melamine and formaldehyde.'];
  const NP = PN.length, ALL = PN.concat(PM), DD = PD.concat(PD);
  const loc = (a, i) => a.map(e => (typeof e === 'string' ? e : e[i])); // subject names in language i
  const COND = [9, 11, 12, 13, 14, 15, 16], ADD = [0, 1, 2, 3, 4, 6, 7, 8];

  // classes by intermolecular forces
  const CL = [['elastomer', 'ఎలాస్టోమర్ (స్థితిస్థాపక పాలిమర్)', 'மீள்சக்தி பலபடி (எலாஸ்டோமர்)', 'ಎಲಾಸ್ಟೋಮರ್ (ಸ್ಥಿತಿಸ್ಥಾಪಕ ಪಾಲಿಮರ್)', 'ഇലാസ്റ്റോമർ'],
    ['fibre', 'తంతువు (ఫైబర్)', 'இழை', 'ನಾರು (ಫೈಬರ್)', 'നാര് (ഫൈബർ)'],
    ['thermoplastic', 'థర్మోప్లాస్టిక్', 'வெப்ப நெகிழி', 'ಥರ್ಮೋಪ್ಲಾಸ್ಟಿಕ್', 'തെർമോപ്ലാസ്റ്റിക്'],
    ['thermosetting polymer', 'థర్మోసెట్టింగ్ పాలిమర్', 'வெப்ப இறுகும் பலபடி', 'ಥರ್ಮೋಸೆಟ್ಟಿಂಗ್ ಪಾಲಿಮರ್', 'തെർമോസെറ്റിങ് പോളിമർ']];
  const CLB = [[7, 8, 6], [9, 11], [0, 1, 3], [12, 16]];
  const CLD = ['Elastomers (Buna-S, Buna-N, neoprene): weakest forces between chains; they stretch and spring back.', 'Fibres (nylon-6,6, terylene): strong H-bonds or dipole forces; high tensile strength.',
    'Thermoplastics (polythene, PVC, polystyrene): intermediate forces; soften on heating and harden on cooling again and again.', 'Thermosetting polymers (bakelite, melamine–formaldehyde): heavily cross-linked; set permanently on heating.'];

  // every pair of values at least 2% apart, so a trap is never accepted as the answer
  const far = a => a.every((x, i) => a.every((y, j) => i === j || Math.abs(x - y) > 0.02 * Math.max(x, y)));
  const MS = [10000, 20000, 30000, 40000, 50000, 60000, 80000, 100000];

  DR.add('cpoly', { tb: { ALL, PN }, subj: 'chemistry', name: { en: 'Polymers' }, sub: { en: 'Monomers, addition and condensation polymers, number- and weight-average molar mass, biodegradable polymers, classes by forces' } }, [
    FT('cpoly1', ALL, [
      r => { const p = r.int(0, NP - 1); return { a: NP + p, w: PC[p].map(i => NP + i), x: p }; },
      r => { const p = r.int(0, NP - 1); return { a: p, w: PC[p], x: NP + p }; }
    ], { q0: ['The monomer(s) of ', 'The polymer made from '], q1: [' is/are', ' is'], ss: ['', ''], X: loc(ALL, 0), D: DD }),

    FT('cpoly2', PN, [
      r => { const a = r.pick(COND); return { a, w: pk(r, ADD) }; },
      r => { const a = r.pick(ADD); return { a, w: pk(r, COND) }; }
    ], { q0: ['Which of these is a condensation polymer?', 'Which of these is an addition polymer?'], q1: ['', ''],
      ss: ['Condensation polymers form with the loss of small molecules such as H₂O.', 'Addition polymers form from monomers with C=C bonds; no molecule is lost.'], D: PD }),

    { id: 'cpoly3', type: 'num', unit: 'g mol⁻¹', make(r) {
        for (let k = 0; k < 500; k++) {
          const m = r.shuffle(MS).slice(0, 3).sort((a, b) => a - b), n = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
          const S = n[0] + n[1] + n[2], NM = n[0] * m[0] + n[1] * m[1] + n[2] * m[2];
          if (NM % S) continue;
          const Mn = NM / S, mean = (m[0] + m[1] + m[2]) / 3, Mw = (n[0] * m[0] * m[0] + n[1] * m[1] * m[1] + n[2] * m[2] * m[2]) / NM;
          const sw = (n[2] * m[0] + n[1] * m[1] + n[0] * m[2]) / S;
          if (!far([Mn, mean, Mw, sw]) || n[0] === n[2]) continue;
          return { v: { n1: n[0], n2: n[1], n3: n[2], m1: m[0], m2: m[1], m3: m[2], num: NM, den: S }, ans: Mn, wr: [[Math.round(mean), 0], [Math.round(Mw), 1], [Math.round(sw), 2]] };
        }
      },
      T: { en: { q: 'A polymer sample has <b>{n1}</b> molecules of molar mass <b>{m1}</b>, <b>{n2}</b> of <b>{m2}</b> and <b>{n3}</b> of <b>{m3}</b> g mol⁻¹. Find its number-average molar mass M̄ₙ (in g mol⁻¹).',
        s: 'M̄ₙ = ΣNᵢMᵢ ⁄ ΣNᵢ = ({n1} × {m1} + {n2} × {m2} + {n3} × {m3}) ⁄ ({n1} + {n2} + {n3}) = {num} ⁄ {den} = {ans} g mol⁻¹.',
        t: ['A plain average of the masses ignores how many molecules have each mass.', 'That is the weight-average M̄w (it uses Mᵢ²); M̄ₙ divides ΣNᵢMᵢ by ΣNᵢ.', 'Pair each number of molecules with its own molar mass.'] } } },

    { id: 'cpoly4', type: 'num', unit: 'g mol⁻¹', make(r) {
        for (let k = 0; k < 500; k++) {
          const [a, b] = r.shuffle(MS).slice(0, 2).sort((x, y) => x - y), n1 = r.int(2, 9), n2 = r.int(2, 9);
          if (n1 === n2) continue;
          const top = n1 * a * a + n2 * b * b, bot = n1 * a + n2 * b;
          if (top % bot) continue;
          const Mw = top / bot, Mn = bot / (n1 + n2), mean = (a + b) / 2, sw = (n2 * a * a + n1 * b * b) / (n2 * a + n1 * b);
          if (!far([Mw, Mn, mean, sw])) continue;
          return { v: { n1, n2, m1: a, m2: b }, ans: Mw, wr: [[Math.round(Mn), 0], [Math.round(mean), 1], [Math.round(sw), 2]] };
        }
      },
      T: { en: { q: 'A polymer sample has <b>{n1}</b> molecules of molar mass <b>{m1}</b> g mol⁻¹ and <b>{n2}</b> molecules of molar mass <b>{m2}</b> g mol⁻¹. Find its weight-average molar mass M̄w (in g mol⁻¹).',
        s: 'M̄w = ΣNᵢMᵢ² ⁄ ΣNᵢMᵢ = ({n1} × {m1}² + {n2} × {m2}²) ⁄ ({n1} × {m1} + {n2} × {m2}) = {ans} g mol⁻¹.',
        t: ['That is M̄ₙ = ΣNᵢMᵢ ⁄ ΣNᵢ; M̄w weights each mass by its own mass (Mᵢ²).', 'A plain average of the two masses ignores the numbers of molecules.', 'Pair each number of molecules with its own molar mass.'] } } },

    FT('cpoly5', ALL, [
      r => ({ a: r.pick([14, 15]), w: pk(r, [0, 1, 2, 3, 9, 11, 12]) }),
      r => ({ a: NP + 15, w: r.shuffle([14, 9, 11, 13]).slice(0, 3).map(i => NP + i), x: 15 }),
      r => ({ a: NP + 14, w: [9, 10, 15].map(i => NP + i), x: 14 })
    ], { q0: ['Which of these polymers is biodegradable?', 'The monomers of ', 'The monomers of '], q1: ['', ' are', ' are'],
      ss: ['Biodegradable polymers are broken down by micro-organisms; PHBV and nylon-2–nylon-6 are the textbook examples.', '', ''], X: loc(ALL, 0), D: DD }),

    FT('cpoly6', CL, [
      r => { const c = r.int(0, 3), p = r.pick(CLB[c]); return { a: c, w: [0, 1, 2, 3].filter(i => i !== c), x: p }; }
    ], { q0: ['Based on intermolecular forces, '], q1: [' is a'], ss: [''], X: loc(PN, 0), D: CLD })
  ]);
})();
