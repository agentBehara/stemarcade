// Exam Drill chapter: Biomolecules (AP Inter 2nd year chemistry / JEE Main). Textbook-level fact questions generated from banks.
(function () {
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
  const pick = (r, A, B) => ({ a: r.pick(A), w: pk(r, B) });
  const LANG = ['en', 'te', 'ta', 'kn', 'ml'];

  // 1. carbohydrates
  const SU = ['glucose', 'fructose', 'galactose', 'ribose', 'sucrose', 'maltose', 'lactose', 'starch', 'cellulose', 'glycogen'];
  const SUD = ['Glucose: an aldohexose (monosaccharide); a reducing sugar.', 'Fructose: a ketohexose (monosaccharide); a reducing sugar.', 'Galactose: an aldohexose (monosaccharide); a reducing sugar.',
    'Ribose: an aldopentose (monosaccharide), the sugar of RNA.', 'Sucrose: a disaccharide (glucose + fructose); non-reducing.', 'Maltose: a disaccharide (glucose + glucose); reducing.',
    'Lactose: a disaccharide (galactose + glucose); reducing.', 'Starch: a polysaccharide of α-D-glucose.', 'Cellulose: a polysaccharide of β-D-glucose.', 'Glycogen: a polysaccharide of α-D-glucose (animal starch).'];

  // 2. glycosidic links and hydrolysis products
  const GL = ['C1 (α-glucose) – C2 (β-fructose)', 'α(1→4)', 'β(1→4)', 'α(1→4) + α(1→6) branches', 'D-glucose + D-fructose',
    ['only D-glucose', 'D-glucose మాత్రమే', 'D-glucose மட்டும்', 'D-glucose ಮಾತ್ರ', 'D-glucose മാത്രം'], 'D-galactose + D-glucose',
    ['only D-fructose', 'D-fructose మాత్రమే', 'D-fructose மட்டும்', 'D-fructose ಮಾತ್ರ', 'D-fructose മാത്രം']];
  const GX = ['sucrose', 'maltose', 'lactose', 'cellulose', 'amylose', 'amylopectin', 'glycogen', 'starch'];
  const GLA = [0, 1, 2, 2, 1, 3, 3], GHA = [4, 5, 6, 5, 5, -1, 5, 5];
  const GLD = ['C1–C2 link (α-glucose to β-fructose): found in sucrose.', 'α(1→4) link: found in maltose and amylose.', 'β(1→4) link: found in lactose and cellulose.',
    'α(1→4) chains with α(1→6) branch points: amylopectin and glycogen.', 'D-glucose + D-fructose: hydrolysis products of sucrose (invert sugar).', 'Only D-glucose: from maltose, starch, cellulose and glycogen.',
    'D-galactose + D-glucose: hydrolysis products of lactose (milk sugar).', 'Only D-fructose: none of these sugars gives fructose alone.'];

  // 3. amino acids and protein structure
  const AA = ['valine', 'leucine', 'isoleucine', 'lysine', 'threonine', 'methionine', 'phenylalanine', 'tryptophan', 'glycine', 'alanine', 'serine', 'cysteine', 'aspartic acid', 'glutamic acid', 'tyrosine', 'proline'];
  const LV = [['primary', 'ప్రాథమిక', 'முதல்நிலை', 'ಪ್ರಾಥಮಿಕ', 'പ്രാഥമിക'], ['secondary', 'ద్వితీయ', 'இரண்டாம்நிலை', 'ದ್ವಿತೀಯ', 'ദ്വിതീയ'], ['tertiary', 'తృతీయ', 'மூன்றாம்நிலை', 'ತೃತೀಯ', 'തൃതീയ'], ['quaternary', 'చతుర్థ', 'நான்காம்நிலை', 'ಚತುರ್ಥ', 'ചതുർഥ']];
  const AAD = (E, G, N, P) => Array(8).fill(E).concat([G], Array(7).fill(N), P); // descriptions in the same order as the items
  const FEAT = [16, 17, 17, 18, 19, 16];

  // 4. nucleic acids
  const NU = ['adenine (A)', 'guanine (G)', 'cytosine (C)', 'thymine (T)', 'uracil (U)', '2-deoxy-D-ribose', 'D-ribose', 'D-glucose', 'D-fructose'];
  const NUD = ['Adenine (A): a purine; pairs with T in DNA and with U in RNA.', 'Guanine (G): a purine; pairs with C.', 'Cytosine (C): a pyrimidine; pairs with G.', 'Thymine (T): a pyrimidine found only in DNA; pairs with A.',
    'Uracil (U): a pyrimidine found only in RNA; pairs with A.', '2-Deoxy-D-ribose: the sugar of DNA.', 'D-Ribose: the sugar of RNA.', 'D-Glucose: not a sugar of nucleic acids.', 'D-Fructose: not a sugar of nucleic acids.'];
  const NQ = [[3, [1, 2, 4]], [2, [0, 3, 4]], [4, [3, 1, 2]], [1, [0, 3, 4]], [4, [0, 1, 2, 3]], [3, [0, 1, 2, 4]], [-1, [2, 3, 4]], [5, [6, 7, 8]], [6, [5, 7, 8]]];

  // 5. vitamins
  const VP = ['Vitamin ', 'విటమిన్ ', 'வைட்டமின் ', 'ವಿಟಮಿನ್ ', 'വിറ്റാമിൻ '];
  const VN = ['A', 'B₁', 'B₂', 'B₆', 'B₁₂', 'C', 'D', 'E', 'K'].map(v => VP.map(p => p + v));
  const DIS = [['night blindness', 'రేచీకటి', 'மாலைக்கண் நோய்', 'ಇರುಳುಗುರುಡು', 'നിശാന്ധത'], ['beriberi', 'బెరిబెరి', 'பெரிபெரி', 'ಬೆರಿಬೆರಿ', 'ബെറിബെറി'],
    ['cheilosis (cracked lips)', 'కీలోసిస్ (పెదవుల పగుళ్లు)', 'கீலோசிஸ் (உதட்டு வெடிப்பு)', 'ಕೀಲೋಸಿಸ್ (ತುಟಿ ಒಡೆತ)', 'കീലോസിസ് (ചുണ്ട് വിണ്ടുകീറൽ)'], ['convulsions', 'మూర్ఛలు (ఈడ్పులు)', 'வலிப்பு', 'ಸೆಳವು', 'കോച്ചിപ്പിടിത്തം (കൺവൾഷൻ)'],
    ['pernicious anaemia', 'పెర్నీషియస్ రక్తహీనత', 'பெர்னீஷியஸ் இரத்தசோகை', 'ಪರ್ನಿಶಿಯಸ್ ರಕ್ತಹೀನತೆ', 'പെർണിഷ്യസ് അനീമിയ'], ['scurvy', 'స్కర్వీ', 'ஸ்கர்வி', 'ಸ್ಕರ್ವಿ', 'സ്കർവി'], ['rickets', 'రికెట్స్', 'ரிக்கட்ஸ்', 'ರಿಕೆಟ್ಸ್', 'റിക്കറ്റ്സ്'],
    ['fragile red blood cells and muscular weakness', 'ఎర్ర రక్తకణాల పెళుసుదనం, కండరాల బలహీనత', 'எளிதில் உடையும் இரத்தச் சிவப்பணுக்கள், தசை பலவீனம்', 'ಸುಲಭವಾಗಿ ಒಡೆಯುವ ಕೆಂಪು ರಕ್ತಕಣಗಳು, ಸ್ನಾಯು ದೌರ್ಬಲ್ಯ', 'എളുപ്പം പൊട്ടുന്ന ചുവന്ന രക്താണുക്കളും പേശി ബലഹീനതയും'],
    ['increased blood clotting time', 'రక్తం గడ్డకట్టే సమయం పెరగడం', 'இரத்தம் உறையும் நேரம் அதிகரித்தல்', 'ರಕ್ತ ಹೆಪ್ಪುಗಟ್ಟುವ ಸಮಯ ಹೆಚ್ಚಳ', 'രക്തം കട്ടപിടിക്കാനുള്ള സമയം കൂടൽ']];
  const VIT = VN.concat(DIS), FAT = [0, 6, 7, 8], WAT = [1, 2, 3, 4, 5];
  const VD = ['Vitamin A (fat-soluble): its deficiency causes night blindness (xerophthalmia).', 'Vitamin B₁ (thiamine, water-soluble): its deficiency causes beriberi.',
    'Vitamin B₂ (riboflavin, water-soluble): its deficiency causes cheilosis (cracked lips) and digestive disorders.', 'Vitamin B₆ (pyridoxine, water-soluble): its deficiency causes convulsions.',
    'Vitamin B₁₂ (water-soluble): its deficiency causes pernicious anaemia.', 'Vitamin C (ascorbic acid, water-soluble): its deficiency causes scurvy (bleeding gums).',
    'Vitamin D (fat-soluble): its deficiency causes rickets in children and osteomalacia in adults.', 'Vitamin E (fat-soluble): its deficiency makes red blood cells fragile and muscles weak.',
    'Vitamin K (fat-soluble): its deficiency increases blood clotting time.'];
  const col = (t, i) => t.map(e => e[i]);

  // 6. hormones
  const HC = [['steroid', 'స్టెరాయిడ్', 'ஸ்டீராய்டு', 'ಸ್ಟೀರಾಯ್ಡ್', 'സ്റ്റിറോയ്ഡ്'], ['polypeptide (protein)', 'పాలీపెప్టైడ్ (ప్రోటీన్)', 'பாலிபெப்டைடு (புரதம்)', 'ಪಾಲಿಪೆಪ್ಟೈಡ್ (ಪ್ರೋಟೀನ್)', 'പോളിപെപ്റ്റൈഡ് (പ്രോട്ടീൻ)'],
    ['amino acid derivative', 'అమైనో ఆమ్ల ఉత్పన్నం', 'அமினோ அமில வழிப்பொருள்', 'ಅಮೈನೋ ಆಮ್ಲ ವ್ಯುತ್ಪನ್ನ', 'അമിനോ ആസിഡ് വ്യുൽപ്പന്നം'], ['carbohydrate', 'కార్బోహైడ్రేట్', 'கார்போஹைட்ரேட்', 'ಕಾರ್ಬೋಹೈಡ್ರೇಟ್', 'കാർബോഹൈഡ്രേറ്റ്'],
    'insulin', 'glucagon', 'thyroxine', 'adrenaline (epinephrine)', 'cortisol (glucocorticoid)', 'aldosterone (mineralocorticoid)'];
  const HX = ['insulin', 'glucagon', 'endorphins', 'thyroxine', 'adrenaline (epinephrine)', 'noradrenaline (norepinephrine)', 'cortisol (glucocorticoid)', 'aldosterone (mineralocorticoid)'];
  const HXC = [1, 1, 1, 2, 2, 2, 0, 0], HF = [4, 5, 6, 9, 8, 7];
  const HD = ['Steroid hormones (such as glucocorticoids and mineralocorticoids) have the steroid ring skeleton.', 'Polypeptide hormones (insulin, glucagon, endorphins) are chains of amino acids.',
    'Amino acid derivatives (thyroxine, adrenaline, noradrenaline) are made from a single amino acid, tyrosine.', 'Hormones are steroids, polypeptides or amino acid derivatives; none is a carbohydrate.',
    'Insulin: a polypeptide hormone; it lowers blood glucose.', 'Glucagon: a polypeptide hormone; it raises blood glucose.', 'Thyroxine: an iodinated derivative of tyrosine; a low level causes hypothyroidism.',
    'Adrenaline (epinephrine): an amino acid derivative; it mediates responses to external stimuli.', 'Cortisol: a steroid (glucocorticoid); it controls carbohydrate metabolism and inflammatory reactions.',
    'Aldosterone: a steroid (mineralocorticoid); it controls the excretion of water and salt by the kidney.'];

  DR.add('cbio', { tb: { VIT, LANG, col }, subj: 'chemistry', name: { en: 'Biomolecules' }, sub: { en: 'Carbohydrates, glycosidic links, amino acids, protein structure, nucleic acids, vitamins, hormones' } }, [
    FT('cbio1', SU, [
      r => pick(r, [0, 1, 2, 3], [4, 5, 6, 7, 8, 9]), r => pick(r, [4, 5, 6], [0, 1, 2, 3, 7, 8, 9]), r => pick(r, [7, 8, 9], [0, 1, 2, 3, 4, 5, 6]),
      r => pick(r, [4], [0, 1, 2, 5, 6]), r => pick(r, [1], [0, 2, 3]), r => pick(r, [3], [0, 1, 2])
    ], { q0: ['Which of these is a monosaccharide?', 'Which of these is a disaccharide?', 'Which of these is a polysaccharide?', 'Which of these is a non-reducing sugar?', 'Which of these is a ketohexose?', 'Which of these is a pentose?'],
      q1: ['', '', '', '', '', ''],
      ss: ['Monosaccharides cannot be hydrolysed to simpler sugars.', 'A disaccharide gives two monosaccharide units on hydrolysis.', 'A polysaccharide gives many monosaccharide units on hydrolysis.',
        'In sucrose the reducing groups of both units (C1 of glucose, C2 of fructose) are used in the glycosidic bond.', 'A ketohexose has six carbon atoms and a keto (C=O) group.', 'A pentose has five carbon atoms.'], D: SUD }),

    FT('cbio2', GL, [
      r => { const x = r.int(0, 6); return { a: GLA[x], w: [0, 1, 2, 3].filter(i => i !== GLA[x]), x }; },
      r => { let x; do { x = r.int(0, 7); } while (GHA[x] < 0); return { a: GHA[x], w: [4, 5, 6, 7].filter(i => i !== GHA[x]), x }; }
    ], { q0: ['The glycosidic linkage in ', 'On hydrolysis, '], q1: [' is', ' gives'], ss: ['', ''], X: GX, D: GLD }),

    FT('cbio3', AA.concat(LV), [
      r => pick(r, [0, 1, 2, 3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13, 14, 15]), r => pick(r, [8, 9, 10, 11, 12, 13, 14, 15], [0, 1, 2, 3, 4, 5, 6, 7]),
      r => ({ a: 8, w: pk(r, [0, 1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]) }),
      r => { const f = r.int(0, 5), a = FEAT[f]; return { a, w: [16, 17, 18, 19].filter(i => i !== a), x: f }; }
    ], { q0: ['Which of these is an essential amino acid?', 'Which of these is a non-essential amino acid?', 'Which of these amino acids is optically inactive?', 'Which level of protein structure is this: '],
      q1: ['', '', '', '?'],
      ss: ['Essential amino acids cannot be made in the body.', 'Non-essential amino acids are made in the body.', 'An amino acid with R = H has no chiral carbon.', 'Levels: primary (sequence), secondary (helix or sheet), tertiary (overall folding), quaternary (subunits).'],
      X: ['the sequence in which amino acids are linked', 'the α-helix of a polypeptide chain', 'the β-pleated sheet', 'folding of the chain into a globular shape', 'haemoglobin built from four polypeptide subunits', 'the level that stays intact when a protein is denatured'],
      D: AAD('An essential amino acid: the body cannot make it, so it must come from food.', 'Glycine (R = H): non-essential, and the only common amino acid that is not optically active.', 'A non-essential amino acid: the body can make it.',
        ['Primary structure: the sequence of amino acids in the chain.', 'Secondary structure: α-helix or β-pleated sheet, held by H-bonds along the backbone.', 'Tertiary structure: overall folding of the chain (fibrous or globular), held by H-bonds, disulphide links, van der Waals and ionic forces.', 'Quaternary structure: the arrangement of two or more polypeptide subunits.']) }),

    FT('cbio4', NU, [
      ...NQ.map(([a, w]) => r => (a < 0 ? { a: r.pick([0, 1]), w } : { a, w: w.length > 3 ? pk(r, w) : w }))
    ], { q0: ['In DNA, adenine pairs with', 'In DNA, guanine pairs with', 'In RNA, adenine pairs with', 'In DNA, cytosine pairs with', 'Which base is present in RNA but not in DNA?', 'Which base is present in DNA but not in RNA?', 'Which of these is a purine base?', 'The sugar present in DNA is', 'The sugar present in RNA is'],
      q1: ['', '', '', '', '', '', '', '', ''], ss: ['', '', '', '', '', '', '', '', ''], D: NUD }),

    FT('cbio5', VIT, [
      r => { const v = r.int(0, 8); return { a: 9 + v, w: pk(r, [9, 10, 11, 12, 13, 14, 15, 16, 17], 9 + v), x: v }; },
      r => { const v = r.int(0, 8); return { a: v, w: pk(r, [0, 1, 2, 3, 4, 5, 6, 7, 8], v), x: 9 + v }; },
      r => pick(r, FAT, WAT), r => pick(r, WAT, FAT)
    ], { q0: ['Deficiency of ', 'Which vitamin deficiency causes ', 'Which of these vitamins is fat-soluble?', 'Which of these vitamins is water-soluble?'], q1: [' causes', '?', '', ''],
      ss: ['', '', 'Vitamins A, D, E and K are fat-soluble.', 'The B-group vitamins and vitamin C are water-soluble.'], X: col(VIT, 0), D: VD.concat(VD) }),

    FT('cbio6', HC, [
      r => { const h = r.int(0, 7), c = HXC[h]; return { a: c, w: [0, 1, 2, 3].filter(i => i !== c), x: h }; },
      r => { const f = r.int(0, 5), a = HF[f]; return { a, w: pk(r, [4, 5, 6, 7, 8, 9], a), x: 8 + f }; }
    ], { q0: ['What type of hormone is ', 'Which hormone '], q1: ['?', '?'], ss: ['', ''],
      X: HX.concat(['lowers blood glucose', 'raises blood glucose', 'causes hypothyroidism when its level is low', 'controls the excretion of water and salt by the kidney', 'controls carbohydrate metabolism and inflammatory reactions', 'mediates responses to external stimuli']), D: HD })
  ]);
})();
