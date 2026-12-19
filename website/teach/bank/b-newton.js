// Practice bank: Newton's Second Law. Format (see BANK-FORMAT.md):
//   s: strings per language ({name} placeholders); g: generators {lv, f(R)} returning
//   {q:[key,vars], a:answer, u:unit, tol, sf, h:[hint lines], st:[solution lines]}; c: concept questions {q, o[4], a, e}.
TB_BANK.newton = {
  g: [
    { lv: 1, f(R) { const m = R.pick([2, 4, 5, 8, 10, 20]), a = R.int(2, 6), F = m * a;
      return { q: ['q1', { m, a }], a: F, u: 'N', h: ['h1'], st: [['s1', { m, a, F }]] }; } },
    { lv: 1, f(R) { const m = R.pick([2, 4, 5, 10, 20]), a = R.int(2, 9), F = m * a;
      return { q: ['q2', { m, F }], a: a, u: 'm/s²', h: ['h2'], st: [['s2', { m, F, a }]] }; } },
    { lv: 2, f(R) { const m = R.pick([20, 40, 50, 80]), f = R.pick([20, 40, 60]), a = R.int(1, 4), F = m * a + f;
      return { q: ['q3', { m, F, f }], a: a, u: 'm/s²', h: ['h3'], st: [['s3a', { F, f, net: F - f }], ['s3b', { net: F - f, m, a }]] }; } },
    { lv: 2, f(R) { const a = R.int(2, 5), m = R.pick([3, 6, 12, 15]), F1 = m * a + R.pick([10, 20, 30]), F2 = F1 - m * a;
      return { q: ['q4', { F1, F2, a }], a: m, u: 'kg', h: ['h4'], st: [['s4a', { F1, F2, net: F1 - F2 }], ['s4b', { net: F1 - F2, a, m }]] }; } },
    { lv: 3, f(R) { const m = R.pick([800, 1000, 1200, 1500]), v = R.pick([10, 15, 20, 25]), t = R.pick([2, 4, 5]), a = v / t, F = m * a;
      return { q: ['q5', { m, v, t }], a: F, u: 'N', h: ['h5'], st: [['s5a', { v, t, a }], ['s5b', { m, a, F }]] }; } },
    { lv: 3, f(R) { const m = R.pick([50, 60, 70, 80]), a = R.pick([1, 1.5, 2, 2.5]), g = 9.8, N = m * (g + a);
      return { q: ['q6', { m, a }], a: N, u: 'N', sf: 3, h: ['h6'], st: [['s6a'], ['s6b', { m, a, N }]] }; } },
  ],
  c: [
    { q: 'c1q', o: ['c1a', 'c1b', 'c1c', 'c1d'], a: 1, e: 'c1e' },
    { q: 'c2q', o: ['c2a', 'c2b', 'c2c', 'c2d'], a: 2, e: 'c2e' },
    { q: 'c3q', o: ['c3a', 'c3b', 'c3c', 'c3d'], a: 0, e: 'c3e' },
  ],
  s: {
    en: {
      q1: 'A {m} kg trolley accelerates at {a} m/s². What resultant force acts on it?', h1: 'Use F = m × a.', s1: 'F = m × a = {m} × {a} = {F} N',
      q2: 'A resultant force of {F} N acts on a {m} kg box. What is its acceleration?', h2: 'Rearrange F = m × a to a = F ÷ m.', s2: 'a = F ÷ m = {F} ÷ {m} = {a} m/s²',
      q3: 'A {m} kg crate is pushed with {F} N. Friction is {f} N. What is the acceleration?', h3: 'First find the resultant (net) force: push minus friction.', s3a: 'Resultant force = {F} − {f} = {net} N', s3b: 'a = {net} ÷ {m} = {a} m/s²',
      q4: 'Two teams pull a sledge: {F1} N to the right and {F2} N to the left. It accelerates at {a} m/s² to the right. What is its mass?', h4: 'Resultant force = bigger pull − smaller pull, then m = F ÷ a.', s4a: 'Resultant force = {F1} − {F2} = {net} N', s4b: 'm = {net} ÷ {a} = {m} kg',
      q5: 'A {m} kg car brakes from {v} m/s to rest in {t} s. What average braking force acts on it?', h5: 'Find the deceleration a = change in speed ÷ time first.', s5a: 'a = {v} ÷ {t} = {a} m/s²', s5b: 'F = m × a = {m} × {a} = {F} N',
      q6: 'A {m} kg person stands on scales in a lift accelerating upwards at {a} m/s². What force do the scales push with? (g = 9.8 m/s²)', h6: 'The scales must hold the weight and also give the upward acceleration: N − mg = ma.', s6a: 'N − mg = ma, so N = m(g + a)', s6b: 'N = {m} × (9.8 + {a}) = {N} N',
      c1q: 'A ball moves at a steady speed in a straight line. What is the resultant force on it?', c1a: 'Equal to its weight', c1b: 'Zero', c1c: 'In the direction it moves', c1d: 'Getting smaller all the time', c1e: 'Steady speed in a straight line means no acceleration, so the resultant force is zero (Newton’s first law).',
      c2q: 'The same force pushes a full trolley and an empty one. Which accelerates more?', c2a: 'The full one', c2b: 'Both the same', c2c: 'The empty one', c2d: 'Neither moves', c2e: 'a = F ÷ m: the smaller mass gets the bigger acceleration.',
      c3q: 'If the resultant force on an object doubles and its mass stays the same, its acceleration…', c3a: 'doubles', c3b: 'halves', c3c: 'stays the same', c3d: 'becomes four times as big', c3e: 'a is proportional to F when m is fixed, so doubling F doubles a.',
    },
    es: {
      q1: 'Un carrito de {m} kg acelera a {a} m/s². ¿Qué fuerza resultante actúa sobre él?', h1: 'Usa F = m × a.', s1: 'F = m × a = {m} × {a} = {F} N',
      q2: 'Una fuerza resultante de {F} N actúa sobre una caja de {m} kg. ¿Cuál es su aceleración?', h2: 'Despeja F = m × a como a = F ÷ m.', s2: 'a = F ÷ m = {F} ÷ {m} = {a} m/s²',
      q3: 'Se empuja una caja de {m} kg con {F} N. El rozamiento es de {f} N. ¿Cuál es la aceleración?', h3: 'Primero halla la fuerza resultante (neta): empuje menos rozamiento.', s3a: 'Fuerza resultante = {F} − {f} = {net} N', s3b: 'a = {net} ÷ {m} = {a} m/s²',
      q4: 'Dos equipos tiran de un trineo: {F1} N hacia la derecha y {F2} N hacia la izquierda. Acelera a {a} m/s² hacia la derecha. ¿Cuál es su masa?', h4: 'Fuerza resultante = tirón mayor − tirón menor; después m = F ÷ a.', s4a: 'Fuerza resultante = {F1} − {F2} = {net} N', s4b: 'm = {net} ÷ {a} = {m} kg',
      q5: 'Un coche de {m} kg frena desde {v} m/s hasta pararse en {t} s. ¿Qué fuerza media de frenado actúa sobre él?', h5: 'Primero halla la deceleración: a = cambio de rapidez ÷ tiempo.', s5a: 'a = {v} ÷ {t} = {a} m/s²', s5b: 'F = m × a = {m} × {a} = {F} N',
      q6: 'Una persona de {m} kg está sobre una báscula en un ascensor que acelera hacia arriba a {a} m/s². ¿Con qué fuerza empuja la báscula? (g = 9.8 m/s²)', h6: 'La báscula sostiene el peso y además da la aceleración hacia arriba: N − mg = ma.', s6a: 'N − mg = ma, así que N = m(g + a)', s6b: 'N = {m} × (9.8 + {a}) = {N} N',
      c1q: 'Una pelota se mueve con rapidez constante en línea recta. ¿Cuál es la fuerza resultante sobre ella?', c1a: 'Igual a su peso', c1b: 'Cero', c1c: 'En la dirección en que se mueve', c1d: 'Cada vez menor', c1e: 'Rapidez constante en línea recta significa que no hay aceleración, así que la fuerza resultante es cero (primera ley de Newton).',
      c2q: 'La misma fuerza empuja un carrito lleno y uno vacío. ¿Cuál acelera más?', c2a: 'El lleno', c2b: 'Los dos igual', c2c: 'El vacío', c2d: 'Ninguno se mueve', c2e: 'a = F ÷ m: la masa menor tiene la aceleración mayor.',
      c3q: 'Si la fuerza resultante sobre un objeto se duplica y su masa no cambia, su aceleración…', c3a: 'se duplica', c3b: 'se reduce a la mitad', c3c: 'no cambia', c3d: 'se hace cuatro veces mayor', c3e: 'Con m fija, a es proporcional a F; si F se duplica, a se duplica.',
    },
    hi: {
      q1: '{m} kg की एक ट्रॉली {a} m/s² से त्वरित होती है। उस पर कितना परिणामी बल लगता है?', h1: 'F = m × a का प्रयोग करें।', s1: 'F = m × a = {m} × {a} = {F} N',
      q2: '{m} kg के एक डिब्बे पर {F} N का परिणामी बल लगता है। उसका त्वरण कितना है?', h2: 'F = m × a को a = F ÷ m के रूप में लिखें।', s2: 'a = F ÷ m = {F} ÷ {m} = {a} m/s²',
      q3: '{m} kg के एक बक्से को {F} N से धकेला जाता है। घर्षण {f} N है। त्वरण कितना है?', h3: 'पहले परिणामी (नेट) बल निकालें: धक्का घटा घर्षण।', s3a: 'परिणामी बल = {F} − {f} = {net} N', s3b: 'a = {net} ÷ {m} = {a} m/s²',
      q4: 'दो टीमें एक स्लेज खींचती हैं: {F1} N दाईं ओर और {F2} N बाईं ओर। वह दाईं ओर {a} m/s² से त्वरित होती है। उसका द्रव्यमान कितना है?', h4: 'परिणामी बल = बड़ा खिंचाव − छोटा खिंचाव, फिर m = F ÷ a।', s4a: 'परिणामी बल = {F1} − {F2} = {net} N', s4b: 'm = {net} ÷ {a} = {m} kg',
      q5: '{m} kg की एक कार {v} m/s से {t} s में रुक जाती है। उस पर औसत ब्रेक बल कितना है?', h5: 'पहले मंदन निकालें: a = चाल में परिवर्तन ÷ समय।', s5a: 'a = {v} ÷ {t} = {a} m/s²', s5b: 'F = m × a = {m} × {a} = {F} N',
      q6: '{m} kg का एक व्यक्ति लिफ़्ट में तराज़ू पर खड़ा है, जो {a} m/s² से ऊपर की ओर त्वरित हो रही है। तराज़ू कितने बल से धकेलता है? (g = 9.8 m/s²)', h6: 'तराज़ू भार को सँभालता है और ऊपर का त्वरण भी देता है: N − mg = ma।', s6a: 'N − mg = ma, इसलिए N = m(g + a)', s6b: 'N = {m} × (9.8 + {a}) = {N} N',
      c1q: 'एक गेंद सीधी रेखा में एकसमान चाल से चल रही है। उस पर परिणामी बल कितना है?', c1a: 'उसके भार के बराबर', c1b: 'शून्य', c1c: 'उसकी गति की दिशा में', c1d: 'लगातार घटता हुआ', c1e: 'सीधी रेखा में एकसमान चाल का अर्थ है कोई त्वरण नहीं, इसलिए परिणामी बल शून्य है (न्यूटन का पहला नियम)।',
      c2q: 'एक ही बल भरी हुई और खाली ट्रॉली को धकेलता है। किसका त्वरण अधिक होगा?', c2a: 'भरी हुई का', c2b: 'दोनों का बराबर', c2c: 'खाली का', c2d: 'कोई नहीं चलेगी', c2e: 'a = F ÷ m: कम द्रव्यमान को अधिक त्वरण मिलता है।',
      c3q: 'यदि किसी वस्तु पर परिणामी बल दोगुना हो जाए और द्रव्यमान वही रहे, तो उसका त्वरण…', c3a: 'दोगुना हो जाता है', c3b: 'आधा हो जाता है', c3c: 'वही रहता है', c3d: 'चार गुना हो जाता है', c3e: 'm स्थिर हो तो a, F के समानुपाती है; F दोगुना होने पर a दोगुना होता है।',
    },
    te: {
      q1: '{m} kg ట్రాలీ {a} m/s² త్వరణంతో కదులుతోంది. దానిపై ఫలిత బలం ఎంత?', h1: 'F = m × a వాడండి.', s1: 'F = m × a = {m} × {a} = {F} N',
      q2: '{m} kg పెట్టెపై {F} N ఫలిత బలం పనిచేస్తోంది. దాని త్వరణం ఎంత?', h2: 'F = m × a ను a = F ÷ m గా మార్చండి.', s2: 'a = F ÷ m = {F} ÷ {m} = {a} m/s²',
      q3: '{m} kg పెట్టెను {F} N బలంతో నెడుతున్నారు. ఘర్షణ {f} N. త్వరణం ఎంత?', h3: 'ముందుగా ఫలిత (నికర) బలం కనుగొనండి: తోపుడు మైనస్ ఘర్షణ.', s3a: 'ఫలిత బలం = {F} − {f} = {net} N', s3b: 'a = {net} ÷ {m} = {a} m/s²',
      q4: 'రెండు జట్లు ఒక స్లెడ్జ్‌ను లాగుతున్నాయి: కుడివైపు {F1} N, ఎడమవైపు {F2} N. అది కుడివైపు {a} m/s² త్వరణంతో కదులుతుంది. దాని ద్రవ్యరాశి ఎంత?', h4: 'ఫలిత బలం = పెద్ద లాగుడు − చిన్న లాగుడు, తర్వాత m = F ÷ a.', s4a: 'ఫలిత బలం = {F1} − {F2} = {net} N', s4b: 'm = {net} ÷ {a} = {m} kg',
      q5: '{m} kg కారు {v} m/s వేగం నుండి {t} s లో ఆగిపోతుంది. దానిపై సగటు బ్రేకు బలం ఎంత?', h5: 'ముందుగా మందగమనం కనుగొనండి: a = వేగంలో మార్పు ÷ కాలం.', s5a: 'a = {v} ÷ {t} = {a} m/s²', s5b: 'F = m × a = {m} × {a} = {F} N',
      q6: '{m} kg వ్యక్తి {a} m/s² త్వరణంతో పైకి వెళ్తున్న లిఫ్ట్‌లో త్రాసుపై నిలబడ్డాడు. త్రాసు ఎంత బలంతో నెడుతుంది? (g = 9.8 m/s²)', h6: 'త్రాసు బరువును మోస్తుంది, పైకి త్వరణాన్ని కూడా ఇస్తుంది: N − mg = ma.', s6a: 'N − mg = ma, కాబట్టి N = m(g + a)', s6b: 'N = {m} × (9.8 + {a}) = {N} N',
      c1q: 'ఒక బంతి సరళరేఖలో స్థిర వేగంతో కదులుతోంది. దానిపై ఫలిత బలం ఎంత?', c1a: 'దాని బరువుకు సమానం', c1b: 'సున్నా', c1c: 'అది కదిలే దిశలో', c1d: 'క్రమంగా తగ్గుతూ', c1e: 'సరళరేఖలో స్థిర వేగం అంటే త్వరణం లేదు, కాబట్టి ఫలిత బలం సున్నా (న్యూటన్ మొదటి నియమం).',
      c2q: 'ఒకే బలం నిండిన ట్రాలీని, ఖాళీ ట్రాలీని నెడుతుంది. దేనికి ఎక్కువ త్వరణం?', c2a: 'నిండినదానికి', c2b: 'రెండింటికీ సమానం', c2c: 'ఖాళీదానికి', c2d: 'ఏదీ కదలదు', c2e: 'a = F ÷ m: తక్కువ ద్రవ్యరాశికి ఎక్కువ త్వరణం.',
      c3q: 'ఒక వస్తువుపై ఫలిత బలం రెట్టింపై, ద్రవ్యరాశి అలాగే ఉంటే, దాని త్వరణం…', c3a: 'రెట్టింపు అవుతుంది', c3b: 'సగం అవుతుంది', c3c: 'అలాగే ఉంటుంది', c3d: 'నాలుగు రెట్లు అవుతుంది', c3e: 'm స్థిరంగా ఉంటే a, F కు అనులోమానుపాతం; F రెట్టింపైతే a రెట్టింపు.',
    },
    ta: {
      q1: '{m} kg தள்ளுவண்டி {a} m/s² முடுக்கத்தில் செல்கிறது. அதன் மீது செயல்படும் தொகுபயன் விசை எவ்வளவு?', h1: 'F = m × a பயன்படுத்துங்கள்.', s1: 'F = m × a = {m} × {a} = {F} N',
      q2: '{m} kg பெட்டியின் மீது {F} N தொகுபயன் விசை செயல்படுகிறது. அதன் முடுக்கம் எவ்வளவு?', h2: 'F = m × a ஐ a = F ÷ m என மாற்றுங்கள்.', s2: 'a = F ÷ m = {F} ÷ {m} = {a} m/s²',
      q3: '{m} kg பெட்டி {F} N விசையால் தள்ளப்படுகிறது. உராய்வு {f} N. முடுக்கம் எவ்வளவு?', h3: 'முதலில் தொகுபயன் (நிகர) விசையைக் காணுங்கள்: தள்ளல் கழித்தல் உராய்வு.', s3a: 'தொகுபயன் விசை = {F} − {f} = {net} N', s3b: 'a = {net} ÷ {m} = {a} m/s²',
      q4: 'இரண்டு அணிகள் ஒரு சறுக்குவண்டியை இழுக்கின்றன: வலப்புறம் {F1} N, இடப்புறம் {F2} N. அது வலப்புறம் {a} m/s² முடுக்கத்தில் செல்கிறது. அதன் நிறை எவ்வளவு?', h4: 'தொகுபயன் விசை = பெரிய இழுப்பு − சிறிய இழுப்பு, பிறகு m = F ÷ a.', s4a: 'தொகுபயன் விசை = {F1} − {F2} = {net} N', s4b: 'm = {net} ÷ {a} = {m} kg',
      q5: '{m} kg மகிழுந்து {v} m/s வேகத்திலிருந்து {t} s இல் நிற்கிறது. அதன் மீது சராசரி தடுப்பு விசை எவ்வளவு?', h5: 'முதலில் எதிர் முடுக்கத்தைக் காணுங்கள்: a = வேக மாற்றம் ÷ நேரம்.', s5a: 'a = {v} ÷ {t} = {a} m/s²', s5b: 'F = m × a = {m} × {a} = {F} N',
      q6: '{m} kg நபர் {a} m/s² முடுக்கத்தில் மேலே செல்லும் மின்தூக்கியில் தராசின் மீது நிற்கிறார். தராசு எவ்வளவு விசையுடன் தள்ளுகிறது? (g = 9.8 m/s²)', h6: 'தராசு எடையைத் தாங்குவதுடன் மேல்நோக்கு முடுக்கத்தையும் தருகிறது: N − mg = ma.', s6a: 'N − mg = ma, எனவே N = m(g + a)', s6b: 'N = {m} × (9.8 + {a}) = {N} N',
      c1q: 'ஒரு பந்து நேர்கோட்டில் சீரான வேகத்தில் செல்கிறது. அதன் மீது தொகுபயன் விசை எவ்வளவு?', c1a: 'அதன் எடைக்குச் சமம்', c1b: 'சுழி', c1c: 'அது செல்லும் திசையில்', c1d: 'தொடர்ந்து குறைந்துகொண்டே', c1e: 'நேர்கோட்டில் சீரான வேகம் என்றால் முடுக்கம் இல்லை, எனவே தொகுபயன் விசை சுழி (நியூட்டனின் முதல் விதி).',
      c2q: 'ஒரே விசை நிரம்பிய தள்ளுவண்டியையும் காலியான ஒன்றையும் தள்ளுகிறது. எது அதிகம் முடுக்கம் பெறும்?', c2a: 'நிரம்பியது', c2b: 'இரண்டும் சமம்', c2c: 'காலியானது', c2d: 'எதுவும் நகராது', c2e: 'a = F ÷ m: குறைந்த நிறைக்கு அதிக முடுக்கம்.',
      c3q: 'ஒரு பொருளின் மீது தொகுபயன் விசை இரு மடங்கானால், நிறை மாறாவிட்டால், அதன் முடுக்கம்…', c3a: 'இரு மடங்காகும்', c3b: 'பாதியாகும்', c3c: 'மாறாது', c3d: 'நான்கு மடங்காகும்', c3e: 'm மாறாதபோது a, F க்கு நேர்விகிதம்; F இரு மடங்கானால் a இரு மடங்காகும்.',
    },
    kn: {
      q1: '{m} kg ತಳ್ಳುಗಾಡಿ {a} m/s² ವೇಗೋತ್ಕರ್ಷದಿಂದ ಚಲಿಸುತ್ತದೆ. ಅದರ ಮೇಲೆ ಫಲಿತ ಬಲ ಎಷ್ಟು?', h1: 'F = m × a ಬಳಸಿ.', s1: 'F = m × a = {m} × {a} = {F} N',
      q2: '{m} kg ಪೆಟ್ಟಿಗೆಯ ಮೇಲೆ {F} N ಫಲಿತ ಬಲ ವರ್ತಿಸುತ್ತದೆ. ಅದರ ವೇಗೋತ್ಕರ್ಷ ಎಷ್ಟು?', h2: 'F = m × a ಅನ್ನು a = F ÷ m ಎಂದು ಬದಲಿಸಿ.', s2: 'a = F ÷ m = {F} ÷ {m} = {a} m/s²',
      q3: '{m} kg ಪೆಟ್ಟಿಗೆಯನ್ನು {F} N ಬಲದಿಂದ ತಳ್ಳಲಾಗುತ್ತದೆ. ಘರ್ಷಣೆ {f} N. ವೇಗೋತ್ಕರ್ಷ ಎಷ್ಟು?', h3: 'ಮೊದಲು ಫಲಿತ (ನಿವ್ವಳ) ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ: ತಳ್ಳುವಿಕೆ ಕಳೆ ಘರ್ಷಣೆ.', s3a: 'ಫಲಿತ ಬಲ = {F} − {f} = {net} N', s3b: 'a = {net} ÷ {m} = {a} m/s²',
      q4: 'ಎರಡು ತಂಡಗಳು ಒಂದು ಜಾರುಬಂಡಿಯನ್ನು ಎಳೆಯುತ್ತವೆ: ಬಲಕ್ಕೆ {F1} N, ಎಡಕ್ಕೆ {F2} N. ಅದು ಬಲಕ್ಕೆ {a} m/s² ವೇಗೋತ್ಕರ್ಷದಿಂದ ಚಲಿಸುತ್ತದೆ. ಅದರ ರಾಶಿ ಎಷ್ಟು?', h4: 'ಫಲಿತ ಬಲ = ದೊಡ್ಡ ಎಳೆತ − ಸಣ್ಣ ಎಳೆತ, ನಂತರ m = F ÷ a.', s4a: 'ಫಲಿತ ಬಲ = {F1} − {F2} = {net} N', s4b: 'm = {net} ÷ {a} = {m} kg',
      q5: '{m} kg ಕಾರು {v} m/s ವೇಗದಿಂದ {t} s ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ. ಅದರ ಮೇಲಿನ ಸರಾಸರಿ ಬ್ರೇಕ್ ಬಲ ಎಷ್ಟು?', h5: 'ಮೊದಲು ಮಂದನ ಕಂಡುಹಿಡಿಯಿರಿ: a = ವೇಗದ ಬದಲಾವಣೆ ÷ ಸಮಯ.', s5a: 'a = {v} ÷ {t} = {a} m/s²', s5b: 'F = m × a = {m} × {a} = {F} N',
      q6: '{m} kg ವ್ಯಕ್ತಿ {a} m/s² ವೇಗೋತ್ಕರ್ಷದಿಂದ ಮೇಲಕ್ಕೆ ಹೋಗುವ ಲಿಫ್ಟ್‌ನಲ್ಲಿ ತಕ್ಕಡಿಯ ಮೇಲೆ ನಿಂತಿದ್ದಾರೆ. ತಕ್ಕಡಿ ಎಷ್ಟು ಬಲದಿಂದ ತಳ್ಳುತ್ತದೆ? (g = 9.8 m/s²)', h6: 'ತಕ್ಕಡಿ ತೂಕವನ್ನು ಹೊರುತ್ತದೆ ಮತ್ತು ಮೇಲ್ಮುಖ ವೇಗೋತ್ಕರ್ಷವನ್ನೂ ನೀಡುತ್ತದೆ: N − mg = ma.', s6a: 'N − mg = ma, ಆದ್ದರಿಂದ N = m(g + a)', s6b: 'N = {m} × (9.8 + {a}) = {N} N',
      c1q: 'ಒಂದು ಚೆಂಡು ಸರಳರೇಖೆಯಲ್ಲಿ ಸ್ಥಿರ ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ. ಅದರ ಮೇಲೆ ಫಲಿತ ಬಲ ಎಷ್ಟು?', c1a: 'ಅದರ ತೂಕಕ್ಕೆ ಸಮ', c1b: 'ಸೊನ್ನೆ', c1c: 'ಅದು ಚಲಿಸುವ ದಿಕ್ಕಿನಲ್ಲಿ', c1d: 'ಸತತವಾಗಿ ಕಡಿಮೆಯಾಗುತ್ತಾ', c1e: 'ಸರಳರೇಖೆಯಲ್ಲಿ ಸ್ಥಿರ ವೇಗ ಎಂದರೆ ವೇಗೋತ್ಕರ್ಷ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಫಲಿತ ಬಲ ಸೊನ್ನೆ (ನ್ಯೂಟನ್‌ನ ಮೊದಲ ನಿಯಮ).',
      c2q: 'ಒಂದೇ ಬಲ ತುಂಬಿದ ತಳ್ಳುಗಾಡಿಯನ್ನೂ ಖಾಲಿ ತಳ್ಳುಗಾಡಿಯನ್ನೂ ತಳ್ಳುತ್ತದೆ. ಯಾವುದಕ್ಕೆ ಹೆಚ್ಚು ವೇಗೋತ್ಕರ್ಷ?', c2a: 'ತುಂಬಿದದ್ದಕ್ಕೆ', c2b: 'ಎರಡಕ್ಕೂ ಸಮ', c2c: 'ಖಾಲಿಯದ್ದಕ್ಕೆ', c2d: 'ಯಾವುದೂ ಚಲಿಸುವುದಿಲ್ಲ', c2e: 'a = F ÷ m: ಕಡಿಮೆ ರಾಶಿಗೆ ಹೆಚ್ಚು ವೇಗೋತ್ಕರ್ಷ.',
      c3q: 'ವಸ್ತುವಿನ ಮೇಲಿನ ಫಲಿತ ಬಲ ಎರಡರಷ್ಟಾಗಿ, ರಾಶಿ ಬದಲಾಗದಿದ್ದರೆ, ಅದರ ವೇಗೋತ್ಕರ್ಷ…', c3a: 'ಎರಡರಷ್ಟಾಗುತ್ತದೆ', c3b: 'ಅರ್ಧವಾಗುತ್ತದೆ', c3c: 'ಬದಲಾಗುವುದಿಲ್ಲ', c3d: 'ನಾಲ್ಕರಷ್ಟಾಗುತ್ತದೆ', c3e: 'm ಸ್ಥಿರವಾಗಿದ್ದರೆ a, F ಗೆ ಅನುಪಾತೀಯ; F ಎರಡರಷ್ಟಾದರೆ a ಎರಡರಷ್ಟಾಗುತ್ತದೆ.',
    },
  },
};
