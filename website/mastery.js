/* Concept mastery: which concepts each game teaches, and how well this student knows each one.
   Everything stays in this browser, under the student's nickname; nothing is sent anywhere. */
(() => {
  const L6 = (en, es, hi, te, ta, kn) => ({ en, es, hi, te, ta, kn });
  /* Pilot: grades 9–10 Physics, mechanics and fluids */
  const CONCEPTS = {
    forces:      { games:['fma', 'newton'],            name:L6("Forces & Newton's laws", 'Fuerzas y leyes de Newton', 'बल और न्यूटन के नियम', 'బలాలు & న్యూటన్ నియమాలు', 'விசைகள் & நியூட்டன் விதிகள்', 'ಬಲಗಳು & ನ್ಯೂಟನ್ ನಿಯಮಗಳು') },
    kinematics:  { games:['eqmotion'],                 name:L6('Motion & equations of motion', 'Movimiento y ecuaciones del movimiento', 'गति और गति के समीकरण', 'చలనం & చలన సమీకరణాలు', 'இயக்கம் & இயக்கச் சமன்பாடுகள்', 'ಚಲನೆ & ಚಲನೆಯ ಸಮೀಕರಣಗಳು') },
    projectile:  { games:['projectile'],               name:L6('Projectile motion', 'Movimiento de proyectiles', 'प्रक्षेप्य गति', 'ప్రక్షేపక చలనం', 'எறிபொருள் இயக்கம்', 'ಪ್ರಕ್ಷೇಪಕ ಚಲನೆ') },
    vectors:     { games:['vectors'],                  name:L6('Vectors', 'Vectores', 'सदिश', 'సదిశలు', 'வெக்டர்கள்', 'ಸದಿಶಗಳು') },
    friction:    { games:['friction'],                 name:L6('Friction', 'Fricción', 'घर्षण', 'ఘర్షణ', 'உராய்வு', 'ಘರ್ಷಣೆ') },
    energy:      { games:['workenergy', 'energy', 'hscone'], name:L6('Work & energy', 'Trabajo y energía', 'कार्य और ऊर्जा', 'పని & శక్తి', 'வேலை & ஆற்றல்', 'ಕೆಲಸ & ಶಕ್ತಿ') },
    momentum:    { games:['momentum', 'hscradle'],     name:L6('Momentum & collisions', 'Momento y choques', 'संवेग और टक्कर', 'ద్రవ్యవేగం & ఢీకొనడం', 'உந்தம் & மோதல்கள்', 'ಸಂವೇಗ & ಡಿಕ್ಕಿಗಳು') },
    springs:     { games:['hooke', 'hsflywheel'],      name:L6('Springs & oscillations', 'Resortes y oscilaciones', 'स्प्रिंग और दोलन', 'స్ప్రింగులు & డోలనాలు', 'சுருள்வில்கள் & அலைவுகள்', 'ಸ್ಪ್ರಿಂಗ್‌ಗಳು & ಆಂದೋಲನಗಳು') },
    gravitation: { games:['gravity', 'kepler'],        name:L6('Gravity & orbits', 'Gravedad y órbitas', 'गुरुत्वाकर्षण और कक्षाएँ', 'గురుత్వాకర్షణ & కక్ష్యలు', 'ஈர்ப்பு & சுற்றுப்பாதைகள்', 'ಗುರುತ್ವಾಕರ್ಷಣೆ & ಕಕ್ಷೆಗಳು') },
    rotation:    { games:['angmom', 'hsflywheel'],     name:L6('Rotation & angular momentum', 'Rotación y momento angular', 'घूर्णन और कोणीय संवेग', 'భ్రమణం & కోణీయ ద్రవ్యవేగం', 'சுழற்சி & கோண உந்தம்', 'ಭ್ರಮಣೆ & ಕೋನೀಯ ಸಂವೇಗ') },
    pressure:    { games:['hsjack'],                   name:L6("Pressure & Pascal's law", 'Presión y ley de Pascal', 'दाब और पास्कल का नियम', 'పీడనం & పాస్కల్ నియమం', 'அழுத்தம் & பாஸ்கல் விதி', 'ಒತ್ತಡ & ಪಾಸ್ಕಲ್ ನಿಯಮ') },
    bernoulli:   { games:['hsairtrick'],               name:L6("Fluid flow & Bernoulli's principle", 'Flujo de fluidos y principio de Bernoulli', 'द्रव प्रवाह और बर्नौली सिद्धांत', 'ద్రవ ప్రవాహం & బెర్నౌలీ సూత్రం', 'பாய்ம ஓட்டம் & பெர்னௌலி தத்துவம்', 'ದ್ರವ ಹರಿವು & ಬರ್ನೌಲಿ ತತ್ವ') }
  };
  const byGame = {};
  for (const [c, d] of Object.entries(CONCEPTS)) d.games.forEach(g => (byGame[g] = byGame[g] || []).push(c));

  const KEY = 'pa_mastery', START = 40;
  const nick = () => { try { return (JSON.parse(localStorage.getItem('pa_players') || '{}').active) || '_'; } catch (e) { return '_'; } };
  const all = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const mine = () => all()[nick()] || {};
  function save(m) { const a = all(); a[nick()] = m; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  const blank = () => ({ ab:START, n:0, ok:0, mis:{}, seen:{} });
  const get = c => Object.assign(blank(), mine()[c] || {});

  /* ability 0–100 against question difficulty (level 1 ≈ 30, 2 ≈ 55, 3 ≈ 80), Elo-style */
  const DIFF = { 1:30, 2:55, 3:80 };
  function record(c, correct, lvl, opt) {
    if (!CONCEPTS[c]) return;
    const m = mine(), s = Object.assign(blank(), m[c] || {}), w = (opt && opt.weight) || 1;
    const exp = 1 / (1 + Math.pow(10, (DIFF[lvl || 2] - s.ab) / 25));
    const k = s.n < 10 ? 14 : 8;
    s.ab = Math.max(0, Math.min(100, s.ab + k * w * ((correct ? 1 : 0) - exp)));
    s.n++; if (correct) s.ok++;
    if (!correct && opt && opt.mis) s.mis[opt.mis] = (s.mis[opt.mis] || 0) + 1;
    if (correct && opt && opt.mis === undefined && opt.tags) opt.tags.forEach(t => { if (s.mis[t]) s.mis[t] = Math.max(0, s.mis[t] - 1); });
    if (opt && opt.qid) s.seen[opt.qid] = (s.seen[opt.qid] || 0) + 1;
    s.last = Date.now(); m[c] = s; save(m);
    window.dispatchEvent(new CustomEvent('mastery', { detail:{ concept:c } }));
  }
  const band = ab => ab < 40 ? 0 : ab < 60 ? 1 : ab < 80 ? 2 : 3;
  /* in-game answers count for the game's concepts, at half weight */
  function onToast(g, good) {
    if (!g || !byGame[g.id] || (good !== true && good !== false && good !== undefined)) return;
    byGame[g.id].forEach(c => record(c, good === true, 2, { weight:0.5 }));
  }
  window.Mastery = { CONCEPTS, byGame, get, record, band, onToast, nick };
})();
