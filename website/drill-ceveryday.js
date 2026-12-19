// Exam Drill chapter: Chemistry in Everyday Life (AP Inter 2nd year chemistry / JEE Main). Textbook classes and examples only; no doses.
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
  const others = (n, a) => Array.from({ length: n }, (_, i) => i).filter(i => i !== a);
  const byClass = (cls, D) => cls.map(c => D[c]); // description of each substance = description of its class

  // 1. drug classes
  const DC = [['antacid', 'ఆంటాసిడ్ (ఆమ్ల విరోధి)', 'அமில நீக்கி (ஆன்டாசிட்)', 'ಪ್ರತ್ಯಾಮ್ಲ (ಆಂಟಾಸಿಡ್)', 'ആന്റാസിഡ്'], ['antihistamine', 'యాంటీహిస్టమిన్', 'ஹிஸ்டமின் எதிர்ப்பி', 'ಆಂಟಿಹಿಸ್ಟಮಿನ್', 'ആന്റിഹിസ്റ്റമിൻ'],
    ['tranquilliser', 'ప్రశాంతకారి (ట్రాంక్విలైజర్)', 'அமைதியூட்டி', 'ಶಾಮಕ (ಟ್ರ್ಯಾಂಕ್ವಿಲೈಸರ್)', 'ശാന്തീകാരി (ട്രാൻക്വിലൈസർ)'], ['analgesic', 'నొప్పి నివారిణి (అనాల్జెసిక్)', 'வலி நிவாரணி', 'ನೋವು ನಿವಾರಕ', 'വേദനസംഹാരി'],
    ['antimicrobial', 'సూక్ష్మజీవి నాశిని (యాంటీమైక్రోబియల్)', 'நுண்ணுயிர் எதிர்ப்பி', 'ಸೂಕ್ಷ್ಮಜೀವಿ ನಿರೋಧಕ', 'ആന്റിമൈക്രോബിയൽ'], ['antiseptic', 'పూతిరోధి (యాంటీసెప్టిక్)', 'புரைத்தடுப்பான்', 'ನಂಜುನಿರೋಧಕ', 'ആന്റിസെപ്റ്റിക്']];
  const DX = [['sodium hydrogencarbonate', 0], ['cimetidine', 0], ['ranitidine', 0], ['omeprazole', 0], ['lansoprazole', 0], ['Mg(OH)₂ + Al(OH)₃', 0], ['brompheniramine', 1], ['terfenadine', 1],
    ['equanil (meprobamate)', 2], ['chlordiazepoxide', 2], ['valium', 2], ['veronal', 2], ['luminal', 2], ['iproniazid', 2], ['aspirin', 3], ['paracetamol', 3], ['morphine', 3], ['codeine', 3],
    ['penicillin', 4], ['chloramphenicol', 4], ['ampicillin', 4], ['ofloxacin', 4], ['salvarsan', 4], ['sulphanilamide', 4], ['furacine', 5], ['soframicine', 5], ['dettol', 5], ['bithional', 5], ['iodoform', 5]];
  const DCD = ['Antacids (NaHCO₃, metal hydroxides, cimetidine, ranitidine, omeprazole) reduce excess acid in the stomach.', 'Antihistamines (brompheniramine, terfenadine) act against allergy; they do not change acid secretion in the stomach.',
    'Tranquillisers (equanil, chlordiazepoxide, valium, barbiturates such as veronal and luminal) treat stress and mental disease.', 'Analgesics (aspirin, paracetamol, morphine, codeine) relieve pain without causing loss of consciousness.',
    'Antimicrobials (penicillin, chloramphenicol, ofloxacin, salvarsan, sulpha drugs) kill or stop micro-organisms in the body.', 'Antiseptics (dettol, furacine, soframicine, bithional, iodoform) are applied to living tissue such as wounds and skin.'];

  // 2. sub-groups of analgesics and antibiotics
  const AB = ['morphine', 'codeine', 'heroin', 'aspirin', 'paracetamol', 'penicillin', 'ofloxacin', 'tetracycline', 'chloramphenicol', 'erythromycin', 'ampicillin', 'amoxycillin', 'penicillin G'];
  const ABD = ['Morphine: a narcotic analgesic (opium alkaloid).', 'Codeine: a narcotic analgesic (opium alkaloid).', 'Heroin: a narcotic analgesic (a morphine derivative).', 'Aspirin: a non-narcotic analgesic; it also lowers fever.',
    'Paracetamol: a non-narcotic analgesic; it also lowers fever.', 'Penicillin: a bactericidal antibiotic.', 'Ofloxacin: a bactericidal drug.', 'Tetracycline: a bacteriostatic antibiotic.', 'Chloramphenicol: a bacteriostatic, broad-spectrum antibiotic.',
    'Erythromycin: a bacteriostatic antibiotic.', 'Ampicillin: a broad-spectrum antibiotic (a modified penicillin).', 'Amoxycillin: a broad-spectrum antibiotic (a modified penicillin).', 'Penicillin G: a narrow-spectrum antibiotic, mainly against Gram-positive bacteria.'];

  // 3. antiseptic or disinfectant
  const AD = [['antiseptic', 'పూతిరోధి (యాంటీసెప్టిక్)', 'புரைத்தடுப்பான்', 'ನಂಜುನಿರೋಧಕ', 'ആന്റിസെപ്റ്റിക്'], ['disinfectant', 'క్రిమిసంహారిణి (డిస్‌ఇన్ఫెక్టెంట్)', 'தொற்றுநீக்கி', 'ಸೋಂಕುನಿವಾರಕ', 'അണുനാശിനി (ഡിസിൻഫെക്റ്റന്റ്)'],
    ['antibiotic', 'యాంటీబయాటిక్', 'நுண்ணுயிர்க்கொல்லி (ஆன்டிபயாட்டிக்)', 'ಪ್ರತಿಜೀವಕ', 'ആന്റിബയോട്ടിക്'], ['analgesic', 'నొప్పి నివారిణి (అనాల్జెసిక్)', 'வலி நிவாரணி', 'ನೋವು ನಿವಾರಕ', 'വേദനസംഹാരി']];
  const ADA = [0, 1, 1, 1, 0, 0, 0, 0, 0];
  const ADD = ['Antiseptics are applied to living tissue such as wounds and skin (dettol, tincture of iodine, 0.2% phenol).', 'Disinfectants are used on floors, drains, instruments and water; they harm living tissue (1% phenol, chlorine at 0.2–0.4 ppm, low SO₂).',
    'Antibiotics act on micro-organisms inside the body; they are made by (or modelled on) micro-organisms.', 'Analgesics relieve pain; they do not kill micro-organisms.'];

  // 4. artificial sweeteners
  const SW = ['aspartame', 'saccharin', 'sucralose', 'alitame', '100', '550', '600', '2000'];
  const SWD = ['Aspartame: about 100 times as sweet as cane sugar; methyl ester of a dipeptide of aspartic acid and phenylalanine; unstable at cooking temperature, so used only in cold foods and soft drinks.',
    'Saccharin: about 550 times as sweet as cane sugar; excreted unchanged in urine; the first popular artificial sweetener.', 'Sucralose: trichloro derivative of sucrose; about 600 times as sweet as cane sugar; stable at cooking temperature.',
    'Alitame: about 2000 times as sweet as cane sugar; so potent that the sweetness of food is hard to control.'];

  // 5. food additives
  const FA = [['preservative', 'నిల్వకారి (ప్రిజర్వేటివ్)', 'பாதுகாப்புப் பொருள் (பிரிசர்வேட்டிவ்)', 'ಸಂರಕ್ಷಕ', 'പ്രിസർവേറ്റീവ്'], ['antioxidant', 'ప్రతిఆక్సీకరణి (యాంటీఆక్సిడెంట్)', 'ஆக்ஸிஜனேற்ற எதிர்ப்பி', 'ಉತ್ಕರ್ಷಣ ನಿರೋಧಕ', 'ആന്റിഓക്സിഡന്റ്'],
    ['artificial sweetener', 'కృత్రిమ తీపికారి', 'செயற்கை இனிப்பூட்டி', 'ಕೃತಕ ಸಿಹಿಕಾರಕ', 'കൃത്രിമ മധുരം'], ['antacid', 'ఆంటాసిడ్ (ఆమ్ల విరోధి)', 'அமில நீக்கி (ஆன்டாசிட்)', 'ಪ್ರತ್ಯಾಮ್ಲ (ಆಂಟಾಸಿಡ್)', 'ആന്റാസിഡ്'],
    'sodium benzoate (C₆H₅COONa)', 'potassium sorbate (a salt of sorbic acid)', 'sodium propanoate', 'BHT (butylated hydroxytoluene)', 'BHA (butylated hydroxyanisole)', 'saccharin', 'aspartame', 'sucralose', 'Mg(OH)₂'];
  const FAC = [0, 0, 0, 1, 1, 2, 2, 2, 3];
  const FAD = ['Preservatives (sodium benzoate, salts of sorbic and propanoic acids, common salt, sugar) stop the growth of microbes in food.', 'Antioxidants (BHT, BHA) react with oxygen more readily than the food does, so the food is protected from oxidation and rancidity.',
    'Artificial sweeteners (saccharin, aspartame, sucralose, alitame) give sweetness with little or no calories.', 'Antacids (Mg(OH)₂, Al(OH)₃) neutralise excess stomach acid; they are medicines, not food additives.'];

  // 6. soaps and detergents
  const SD = [['soap', 'సబ్బు', 'சோப்பு', 'ಸಾಬೂನು', 'സോപ്പ്'], ['anionic detergent', 'ఆనయానిక డిటర్జెంట్', 'எதிர்மின் அயனி டிடர்ஜென்ட்', 'ಋಣಾಯಾನಿಕ ಮಾರ್ಜಕ', 'ആനയോണിക ഡിറ്റർജന്റ്'],
    ['cationic detergent', 'కాటయానిక డిటర్జెంట్', 'நேர்மின் அயனி டிடர்ஜென்ட்', 'ಧನಾಯಾನಿಕ ಮಾರ್ಜಕ', 'കാറ്റയോണിക ഡിറ്റർജന്റ്'], ['non-ionic detergent', 'అయానికేతర డిటర్జెంట్', 'அயனியற்ற டிடர்ஜென்ட்', 'ಅಯಾನಿಕವಲ್ಲದ ಮಾರ್ಜಕ', 'അയോണികമല്ലാത്ത ഡിറ്റർജന്റ്']];
  const SDX = ['sodium stearate, C₁₇H₃₅COO⁻Na⁺', 'sodium lauryl sulphate, CH₃(CH₂)₁₀CH₂OSO₃⁻Na⁺', 'sodium dodecylbenzenesulphonate', 'cetyltrimethylammonium bromide', 'polyethylene glycol stearate'];
  const SDA = [0, 1, 1, 2, 3, 2, 3, 1, 0];
  const SDD = ['Soaps: sodium or potassium salts of long-chain fatty acids (e.g. sodium stearate); they form scum with hard water.', 'Anionic detergents: sodium salts of long-chain alkyl sulphates or alkylbenzenesulphonates; used for household cleaning and in toothpastes.',
    'Cationic detergents: quaternary ammonium salts (e.g. cetyltrimethylammonium bromide); germicidal, used in hair conditioners.', 'Non-ionic detergents: carry no ions (e.g. polyethylene glycol stearate); used in liquid dishwashing detergents.'];

  DR.add('ceveryday', { tb: { DXN: DX.map(d => d[0]), SW, FAX: FA.slice(4), FAC, SDX }, subj: 'chemistry', name: { en: 'Chemistry in Everyday Life' }, sub: { en: 'Classes of drugs, antiseptics and disinfectants, artificial sweeteners, food preservatives and antioxidants, soaps and detergents' } }, [
    FT('ceveryday1', DC, [
      r => { const x = r.int(0, DX.length - 1), a = DX[x][1]; return { a, w: pk(r, others(6, a)), x }; }
    ], { q0: [''], q1: [' belongs to which class of drugs?'], ss: [''], X: DX.map(d => d[0]), D: DCD }),

    FT('ceveryday2', AB, [
      r => ({ a: r.int(0, 2), w: [3, 4, r.int(5, 12)] }), r => ({ a: r.int(3, 4), w: [0, 1, 2] }), r => ({ a: r.int(5, 6), w: [7, 8, 9] }),
      r => ({ a: r.int(7, 9), w: [5, 6, r.int(3, 4)] }), r => ({ a: r.pick([8, 10, 11]), w: [12].concat(pk(r, [0, 1, 3, 4]).slice(0, 2)) }), r => ({ a: 12, w: [8, 10, 11] })
    ], { q0: ['Which of these is a narcotic analgesic?', 'Which of these is a non-narcotic analgesic?', 'Which of these is bactericidal?', 'Which of these is bacteriostatic?', 'Which of these is a broad-spectrum antibiotic?', 'Which of these is a narrow-spectrum antibiotic?'],
      q1: ['', '', '', '', '', ''],
      ss: ['Narcotic analgesics (morphine and its derivatives) relieve severe pain and produce sleep; they are habit-forming.', 'Non-narcotic analgesics such as aspirin and paracetamol are not habit-forming.', 'Bactericidal drugs kill micro-organisms.',
        'Bacteriostatic drugs stop micro-organisms from growing.', 'Broad-spectrum antibiotics act on a wide range of Gram-positive and Gram-negative bacteria.', 'Narrow-spectrum antibiotics act mainly on one group of bacteria.'], D: ABD }),

    FT('ceveryday3', AD, [
      r => { const x = r.int(0, 8), a = ADA[x]; return { a, w: others(4, a), x }; }
    ], { q0: [''], q1: [' acts as'], ss: ['The same substance can be an antiseptic or a disinfectant depending on its concentration (phenol: 0.2% or 1%).'],
      X: ['0.2% phenol solution', '1% phenol solution', 'chlorine at 0.2–0.4 ppm in drinking water', 'sulphur dioxide in very low concentration', 'dettol (chloroxylenol + terpineol)', 'tincture of iodine (2–3% iodine in alcohol–water)', 'iodoform applied on wounds', 'bithional added to soaps', 'dilute boric acid used for eyes'], D: ADD }),

    FT('ceveryday4', SW, [
      r => { const i = r.int(0, 3); return { a: 4 + i, w: [4, 5, 6, 7].filter(j => j !== 4 + i), x: i }; },
      r => { const i = r.int(0, 3); return { a: i, w: [0, 1, 2, 3].filter(j => j !== i), x: 4 + i }; },
      r => ({ a: 0, w: [1, 2, 3] }), r => ({ a: 2, w: [0, 1, 3] }), r => ({ a: 1, w: [0, 2, 3] }), r => ({ a: 3, w: [0, 1, 2] })
    ], { q0: ['About how many times as sweet as cane sugar is ', 'Which artificial sweetener is about ', 'Which sweetener is unstable at cooking temperature, so it is used only in cold foods and soft drinks?', 'Which sweetener is a trichloro derivative of sucrose?', 'Which sweetener is excreted from the body unchanged in urine?', 'Which of these is the sweetest?'],
      q1: ['?', ' times as sweet as cane sugar?', '', '', '', ''], ss: ['', '', '', '', '', ''], X: SW, D: SWD.concat(SWD) }),

    FT('ceveryday5', FA, [
      r => { const x = r.int(0, 8), a = FAC[x]; return { a, w: others(4, a), x }; },
      r => ({ a: r.int(4, 6), w: pk(r, [7, 8, 9, 10, 11, 12]) }), r => ({ a: r.int(7, 8), w: pk(r, [4, 5, 6, 9, 10, 11, 12]) })
    ], { q0: ['In food or medicine, ', 'Which of these is used as a food preservative?', 'Which of these is an antioxidant added to food?'], q1: [' is used as', '', ''], ss: ['', '', ''],
      X: FA.slice(4), D: FAD.concat(byClass(FAC, FAD)) }),

    FT('ceveryday6', SD, [
      r => { const x = r.int(0, 4), a = SDA[x]; return { a, w: others(4, a), x }; },
      r => { const x = r.int(5, 8), a = SDA[x]; return { a, w: others(4, a), x }; }
    ], { q0: ['What kind of cleansing agent is ', 'Which type '], q1: ['?', '?'], ss: ['', ''],
      X: SDX.concat(['is used in hair conditioners (germicidal)', 'is used in liquid dishwashing detergents', 'is used for household cleaning and in toothpastes', 'forms an insoluble scum with hard water (Ca²⁺, Mg²⁺)']), D: SDD })
  ]);
})();
