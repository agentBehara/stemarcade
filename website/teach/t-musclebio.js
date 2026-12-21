// Muscle Biology: sarcomere bands, the sliding filament model and cross-bridge cycle, roles of Ca²⁺ and ATP, phosphocreatine,
// slow and fast fibres, antagonistic pairs — STEM Arcade Teacher Board topic. One file = one topic. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='musclebio', tx=TB.tr(ID);
const MODES=['Z | A | Z','⚡ Ca²⁺ + ATP','🐢 · 🐇','💪 ↔'], MK=['sarc','xb','fib','ant'];
const AB=1.6, TH=1.0;   // A band (myosin) length and thin (actin) filament length from each Z line, µm
function force(L){ return L<2.0?0.5+0.5*(L-1.6)/0.4:L<=2.25?1:clamp(1-(L-2.25)/1.35,0,1); }
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m];
  const L=clamp(+p.L||2.2,1.6,3.6), I=L-AB, Hz=Math.max(0,L-2*TH), f=force(L);
  const ca=clamp(+p.ca||0,0,10), occ=ca*ca/(ca*ca+1), act=occ*f;
  const t=clamp(+p.t||1,1,600), src=t<3?'atp':t<=10?'pcr':t<=90?'gly':'aer', pcr=Math.max(0,1-t/12)*100, fast=t<=90;
  const ang=clamp(+p.ang||90,30,180), flex=ang<180, bic=(180-ang)/150*20;
  return {m,md,L,I,Hz,f,ca,occ,act,t,src,pcr,fast,ang,flex,bic}; }
const I18N={
 en:{
  "name":"Muscle Biology: Sarcomeres, Sliding Filaments, Energy & Antagonistic Pairs",
  "fsub":"sarcomere = Z line to Z line; A band (myosin) stays the same length, I band and H zone shorten as actin slides over myosin; Ca²⁺ binds troponin and moves tropomyosin off the binding sites; ATP detaches myosin heads and re-cocks them; phosphocreatine + AD\u2060P → ATP + creatine for about 10 s; slow fibres (aerobic, fatigue-resistant) and fast fibres (anaerobic, powerful); muscles work in antagonistic pairs",
  "idea":"A skeletal muscle fibre is packed with myofibrils made of repeating sarcomeres. Thick myosin filaments pull thin actin filaments towards the middle, so the sarcomere shortens while the filaments themselves stay the same length. A nerve impulse releases Ca²⁺, which uncovers the binding sites; ATP powers every detach-and-pull cycle. A sprint uses phosphocreatine and fast fibres, a marathon uses slow fibres and aerobic respiration. Muscles can only pull, so they work in antagonistic pairs.",
  "p.md":"what to show","p.L":"sarcomere length","p.ca":"Ca²⁺ concentration","p.t":"time into exercise","p.ang":"elbow angle",
  "ex.micro":"🔬 A sarcomere under the electron microscope","ex.stretch":"🧘 Over-stretched muscle: less overlap, less force","ex.lift":"🏋️ Lifting: Ca²⁺ and ATP drive cross-bridges","ex.sprint":"🏃 100 m sprint: phosphocreatine and fast fibres","ex.marathon":"🏃‍♀️ Marathon: slow fibres and aerobic respiration","ex.arm":"💪 Biceps and triceps: an antagonistic pair",
  "mode.sarc":"sarcomere bands","mode.xb":"cross-bridge cycle","mode.fib":"energy and fibre types","mode.ant":"antagonistic pair",
  "v.A":"A band","v.I":"I band","v.H":"H zone","v.f":"force (% of maximum)","v.occ":"binding sites uncovered","v.act":"active cross-bridges","v.src":"main ATP source now","v.pcr":"phosphocreatine left","v.fib":"fibres mostly used","v.state":"biceps / triceps","v.bic":"biceps shortening",
  "src.atp":"stored ATP (a few seconds)","src.pcr":"phosphocreatine → ATP","src.gly":"anaerobic glycolysis (lactate)","src.aer":"aerobic respiration","fib.fast":"fast (type II)","fib.slow":"slow (type I)",
  "st.flex":"biceps contracts, triceps relaxes","st.ext":"triceps contracts, biceps relaxes (arm straight)",
  "xb.1":"1 attach: myosin head binds actin","xb.2":"2 power stroke: AD\u2060P + Pᵢ released, actin pulled","xb.3":"3 detach: ATP binds, head lets go","xb.4":"4 re-cock: ATP → AD\u2060P + Pᵢ",
  "sarc1":"Sarcomere {L} µm: A band {A} µm (always), I band {I} µm, H zone {H} µm. Overlap gives {f} % of the maximum force.","sarc2":"When the muscle contracts the I band and H zone shrink and the Z lines move closer, but the A band and the filaments keep their length: the filaments slide.",
  "xb1":"At {ca} µM Ca²⁺, {occ} % of the binding sites on actin are uncovered, so about {act} % of the myosin heads can pull at this length.","xb2":"Ca²⁺ binds troponin, which pulls tropomyosin off the actin binding sites. ATP is split by myosin to re-cock the head, and a new ATP must bind for the head to detach.",
  "fib1":"{t} s into exercise the main source is {src}; phosphocreatine left: {pcr} %. Mostly {fib} fibres are working.","fib2":"Phosphocreatine + AD\u2060P → ATP + creatine keeps ATP up for about 10 s. Slow fibres have many mitochondria, much myoglobin and capillaries; fast fibres have more glycogen and phosphocreatine but tire quickly.",
  "ant1":"At an elbow angle of {ang}°: {st}. The biceps is about {b} % shorter than when the arm is straight.","ant2":"Muscles only pull. The agonist contracts while its antagonist relaxes; to straighten the arm the roles swap. Tendons join muscles to bones, the joint is the pivot.",
  "ask.sarc":"Ask: which bands get shorter when a sarcomere contracts, and which stays the same? What does that tell us?",
  "ask.xb":"Ask: why do muscles lock stiff after death (rigor mortis)?",
  "ask.fib":"Ask: why do sprinters have more fast fibres and marathon runners more slow fibres?",
  "ask.ant":"Ask: why do muscles have to work in pairs?",
  "x.micro":"Electron micrographs show the stripes (striations): dark A bands with a pale H zone, light I bands crossed by dark Z lines.",
  "x.stretch":"If a muscle is over-stretched few myosin heads reach actin, so it pulls weakly; at about 2.0–2.25 µm the overlap is best.",
  "x.lift":"Lifting a bag needs many fibres to receive impulses at once; each releases Ca²⁺ from the sarcoplasmic reticulum and millions of cross-bridges cycle.",
  "x.sprint":"In a 100 m sprint phosphocreatine runs out in about 10 s; elite sprinters have mostly fast fibres.",
  "x.marathon":"Marathon runners rely on slow fibres that respire aerobically for hours; their legs look darker red because of myoglobin.",
  "x.arm":"Bending the elbow, the biceps is the agonist and the triceps the antagonist; straightening it, they swap.",
  "rig":"ATP does two jobs: it powers the stroke and it lets myosin let go. Without ATP the heads stay stuck to actin: rigor mortis.",
  "q1sarc":"On the board: a sarcomere is {L} µm long. The A band is 1.6 µm and each thin filament is 1.0 µm. Find the I band and H zone widths.",
  "q1xb":"On the board: the Ca²⁺ concentration is {ca} µM. Explain how Ca²⁺ and ATP allow the cross-bridge cycle to run.",
  "q1fib":"On the board: {t} s into hard exercise, which system mainly supplies ATP, and which fibre type is doing most of the work?",
  "q1ant":"On the board: the elbow is at {ang}°. Which muscle of the antagonistic pair is contracting and which is relaxing?",
  "q2":"A sarcomere shortens from {a} µm to {b} µm. By how much do the A band, I band and H zone change?",
  "q3":"Write the equation for phosphocreatine regenerating ATP, and explain why it can only support about {s} s of maximum effort.",
  "q4.mito":"Which fibre type has more mitochondria, and why?","q4.myo":"Which fibre type has more myoglobin, and what does it do?","q4.gly":"Which fibre type stores more glycogen and phosphocreatine?","q4.tire":"Which fibre type tires quickly, and why?",
  "q5.ca":"What happens to contraction if no Ca²⁺ is released into the fibre?","q5.atp":"What happens to the myosin heads if ATP runs out?",
  "q6":"A myofibril {c} mm long is made of sarcomeres {a} µm long. How many sarcomeres is that, and how long is the myofibril when each sarcomere shortens to {b} µm?",
  "s.I":"I band = L − A band","s.H":"H zone = L − 2 × thin filament","s.slide":"filaments slide; A band unchanged","s.pcr":"PC\u2060r + AD\u2060P → ATP + Cr","s.store":"small store in the muscle runs out","s.num":"N = length ÷ sarcomere length",
  "a.mito":"slow fibres: aerobic respiration","a.myo":"slow fibres: myoglobin stores O₂","a.gly":"fast fibres","a.tire":"fast fibres: anaerobic, lactate builds up","a.ca":"tropomyosin still blocks actin: no cross-bridges, no contraction","a.atp":"heads cannot detach: muscle locks (rigor)",
  "c.Z":"Z line","c.M":"M line","c.A":"A band","c.I":"I band","c.H":"H zone","c.actin":"actin","c.myosin":"myosin","c.trop":"tropomyosin","c.lt":"force against sarcomere length","c.slow":"slow fibre","c.fast":"fast fibre","c.biceps":"biceps","c.triceps":"triceps","c.agon":"agonist","c.anta":"antagonist","c.tendon":"tendon","c.time":"time / s",
  "c.ssarc":"filaments slide; the sarcomere shortens, the filaments do not","c.sxb":"Ca²⁺ uncovers sites; ATP detaches and re-cocks myosin","c.sfib":"seconds: phosphocreatine · minutes: glycolysis · hours: aerobic","c.sant":"muscles only pull: one contracts, its partner relaxes"
 },
 es:{
  "name":"Biología del músculo: sarcómeros, filamentos deslizantes, energía y pares antagonistas",
  "fsub":"sarcómero = de línea Z a línea Z; la banda A (miosina) no cambia, la banda I y la zona H se acortan al deslizarse la actina sobre la miosina; el Ca²⁺ se une a la troponina y aparta la tropomiosina de los sitios de unión; el ATP suelta las cabezas de miosina y las rearma; fosfocreatina + AD\u2060P → ATP + creatina durante unos 10 s; fibras lentas (aerobias, resistentes a la fatiga) y rápidas (anaerobias, potentes); los músculos trabajan en pares antagonistas",
  "idea":"Una fibra de músculo esquelético está llena de miofibrillas formadas por sarcómeros repetidos. Los filamentos gruesos de miosina tiran de los finos de actina hacia el centro, así que el sarcómero se acorta mientras los filamentos mantienen su longitud. Un impulso nervioso libera Ca²⁺, que descubre los sitios de unión; el ATP alimenta cada ciclo de soltar y tirar. Un esprint usa fosfocreatina y fibras rápidas; un maratón, fibras lentas y respiración aerobia. Los músculos solo pueden tirar, por eso trabajan en pares antagonistas.",
  "p.md":"qué mostrar","p.L":"longitud del sarcómero","p.ca":"concentración de Ca²⁺","p.t":"tiempo de ejercicio","p.ang":"ángulo del codo",
  "ex.micro":"🔬 Un sarcómero al microscopio electrónico","ex.stretch":"🧘 Músculo demasiado estirado: menos solapamiento, menos fuerza","ex.lift":"🏋️ Levantar peso: Ca²⁺ y ATP mueven los puentes cruzados","ex.sprint":"🏃 Esprint de 100 m: fosfocreatina y fibras rápidas","ex.marathon":"🏃‍♀️ Maratón: fibras lentas y respiración aerobia","ex.arm":"💪 Bíceps y tríceps: un par antagonista",
  "mode.sarc":"bandas del sarcómero","mode.xb":"ciclo de los puentes cruzados","mode.fib":"energía y tipos de fibra","mode.ant":"par antagonista",
  "v.A":"banda A","v.I":"banda I","v.H":"zona H","v.f":"fuerza (% del máximo)","v.occ":"sitios de unión descubiertos","v.act":"puentes cruzados activos","v.src":"fuente principal de ATP ahora","v.pcr":"fosfocreatina restante","v.fib":"fibras más usadas","v.state":"bíceps / tríceps","v.bic":"acortamiento del bíceps",
  "src.atp":"ATP almacenado (unos segundos)","src.pcr":"fosfocreatina → ATP","src.gly":"glucólisis anaerobia (lactato)","src.aer":"respiración aerobia","fib.fast":"rápidas (tipo II)","fib.slow":"lentas (tipo I)",
  "st.flex":"el bíceps se contrae y el tríceps se relaja","st.ext":"el tríceps se contrae y el bíceps se relaja (brazo recto)",
  "xb.1":"1 unión: la cabeza de miosina se une a la actina","xb.2":"2 golpe de fuerza: se liberan AD\u2060P + Pᵢ y tira de la actina","xb.3":"3 separación: se une ATP y la cabeza se suelta","xb.4":"4 rearme: ATP → AD\u2060P + Pᵢ",
  "sarc1":"Sarcómero de {L} µm: banda A {A} µm (siempre), banda I {I} µm, zona H {H} µm. El solapamiento da el {f} % de la fuerza máxima.","sarc2":"Al contraerse el músculo, la banda I y la zona H se reducen y las líneas Z se acercan, pero la banda A y los filamentos conservan su longitud: los filamentos se deslizan.",
  "xb1":"Con {ca} µM de Ca²⁺ está descubierto el {occ} % de los sitios de unión de la actina, así que puede tirar cerca del {act} % de las cabezas de miosina a esta longitud.","xb2":"El Ca²⁺ se une a la troponina, que aparta la tropomiosina de los sitios de unión. La miosina rompe ATP para rearmar la cabeza y debe unirse un ATP nuevo para que se suelte.",
  "fib1":"A los {t} s de ejercicio la fuente principal es {src}; queda un {pcr} % de fosfocreatina. Trabajan sobre todo las fibras {fib}.","fib2":"Fosfocreatina + AD\u2060P → ATP + creatina mantiene el ATP unos 10 s. Las fibras lentas tienen muchas mitocondrias, mucha mioglobina y capilares; las rápidas, más glucógeno y fosfocreatina, pero se fatigan pronto.",
  "ant1":"Con el codo a {ang}°: {st}. El bíceps está un {b} % más corto que con el brazo recto.","ant2":"Los músculos solo tiran. El agonista se contrae mientras el antagonista se relaja; para estirar el brazo se cambian los papeles. Los tendones unen músculos y huesos; la articulación es el eje.",
  "ask.sarc":"Pregunta: ¿qué bandas se acortan al contraerse un sarcómero y cuál no cambia? ¿Qué nos dice eso?",
  "ask.xb":"Pregunta: ¿por qué los músculos se quedan rígidos tras la muerte (rigor mortis)?",
  "ask.fib":"Pregunta: ¿por qué los velocistas tienen más fibras rápidas y los maratonianos más fibras lentas?",
  "ask.ant":"Pregunta: ¿por qué los músculos tienen que trabajar por parejas?",
  "x.micro":"Las micrografías electrónicas muestran las estrías: bandas A oscuras con una zona H clara, bandas I claras cruzadas por líneas Z oscuras.",
  "x.stretch":"Si un músculo está demasiado estirado, pocas cabezas de miosina alcanzan la actina y tira débilmente; hacia 2.0–2.25 µm el solapamiento es óptimo.",
  "x.lift":"Levantar una bolsa requiere que muchas fibras reciban impulsos a la vez; cada una libera Ca²⁺ del retículo sarcoplásmico y millones de puentes cruzados funcionan.",
  "x.sprint":"En un esprint de 100 m la fosfocreatina se agota en unos 10 s; los velocistas de élite tienen sobre todo fibras rápidas.",
  "x.marathon":"Los maratonianos dependen de fibras lentas que respiran aeróbicamente durante horas; sus piernas son más rojas por la mioglobina.",
  "x.arm":"Al doblar el codo el bíceps es el agonista y el tríceps el antagonista; al estirarlo se intercambian.",
  "rig":"El ATP hace dos trabajos: impulsa el golpe y permite que la miosina se suelte. Sin ATP las cabezas quedan pegadas a la actina: rigor mortis.",
  "q1sarc":"En la pizarra: un sarcómero mide {L} µm. La banda A mide 1.6 µm y cada filamento fino 1.0 µm. Halla la anchura de la banda I y de la zona H.",
  "q1xb":"En la pizarra: la concentración de Ca²⁺ es {ca} µM. Explica cómo el Ca²⁺ y el ATP permiten el ciclo de los puentes cruzados.",
  "q1fib":"En la pizarra: a los {t} s de un ejercicio intenso, ¿qué sistema aporta sobre todo el ATP y qué tipo de fibra hace la mayor parte del trabajo?",
  "q1ant":"En la pizarra: el codo está a {ang}°. ¿Qué músculo del par antagonista se contrae y cuál se relaja?",
  "q2":"Un sarcómero se acorta de {a} µm a {b} µm. ¿Cuánto cambian la banda A, la banda I y la zona H?",
  "q3":"Escribe la ecuación de la fosfocreatina regenerando ATP y explica por qué solo sostiene unos {s} s de esfuerzo máximo.",
  "q4.mito":"¿Qué tipo de fibra tiene más mitocondrias y por qué?","q4.myo":"¿Qué tipo de fibra tiene más mioglobina y para qué sirve?","q4.gly":"¿Qué tipo de fibra almacena más glucógeno y fosfocreatina?","q4.tire":"¿Qué tipo de fibra se fatiga pronto y por qué?",
  "q5.ca":"¿Qué le pasa a la contracción si no se libera Ca²⁺ en la fibra?","q5.atp":"¿Qué les pasa a las cabezas de miosina si se agota el ATP?",
  "q6":"Una miofibrilla de {c} mm está formada por sarcómeros de {a} µm. ¿Cuántos sarcómeros son y cuánto mide la miofibrilla si cada sarcómero se acorta a {b} µm?",
  "s.I":"banda I = L − banda A","s.H":"zona H = L − 2 × filamento fino","s.slide":"los filamentos se deslizan; la banda A no cambia","s.pcr":"PC\u2060r + AD\u2060P → ATP + Cr","s.store":"la pequeña reserva del músculo se agota","s.num":"N = longitud ÷ longitud del sarcómero",
  "a.mito":"fibras lentas: respiración aerobia","a.myo":"fibras lentas: la mioglobina guarda O₂","a.gly":"fibras rápidas","a.tire":"fibras rápidas: anaerobias, se acumula lactato","a.ca":"la tropomiosina sigue bloqueando la actina: no hay puentes cruzados ni contracción","a.atp":"las cabezas no pueden soltarse: el músculo se bloquea (rigor)",
  "c.Z":"línea Z","c.M":"línea M","c.A":"banda A","c.I":"banda I","c.H":"zona H","c.actin":"actina","c.myosin":"miosina","c.trop":"tropomiosina","c.lt":"fuerza frente a longitud del sarcómero","c.slow":"fibra lenta","c.fast":"fibra rápida","c.biceps":"bíceps","c.triceps":"tríceps","c.agon":"agonista","c.anta":"antagonista","c.tendon":"tendón","c.time":"tiempo / s",
  "c.ssarc":"los filamentos se deslizan; el sarcómero se acorta, los filamentos no","c.sxb":"el Ca²⁺ descubre los sitios; el ATP suelta y rearma la miosina","c.sfib":"segundos: fosfocreatina · minutos: glucólisis · horas: aerobia","c.sant":"los músculos solo tiran: uno se contrae y su pareja se relaja"
 },
 hi:{
  "name":"पेशी जीवविज्ञान: सार्कोमियर, सर्पी तंतु, ऊर्जा और प्रतिपक्षी युग्म",
  "fsub":"सार्कोमियर = Z रेखा से Z रेखा; A पट्टी (मायोसिन) की लंबाई नहीं बदलती, ऐक्टिन के मायोसिन पर सरकने से I पट्टी और H क्षेत्र छोटे होते हैं; Ca²⁺ ट्रोपोनिन से जुड़कर ट्रोपोमायोसिन को बंधन स्थलों से हटाता है; एटीपी मायोसिन शीर्षों को अलग कर फिर तैयार करता है; फ़ॉस्फ़ोक्रिएटिन + AD\u2060P → एटीपी + क्रिएटिन लगभग 10 s; मंद तंतु (वायवीय, थकान-रोधी) और तीव्र तंतु (अवायवीय, शक्तिशाली); पेशियाँ प्रतिपक्षी युग्मों में काम करती हैं",
  "idea":"कंकाल पेशी तंतु बार-बार दोहराए सार्कोमियरों से बने पेशी तंतुकों से भरा है। मोटे मायोसिन तंतु पतले ऐक्टिन तंतुओं को बीच की ओर खींचते हैं, इसलिए सार्कोमियर छोटा होता है पर तंतुओं की लंबाई वही रहती है। तंत्रिका आवेग Ca²⁺ मुक्त करता है जो बंधन स्थल खोलता है; हर जुड़ने-खींचने के चक्र को एटीपी ऊर्जा देता है। तेज़ दौड़ फ़ॉस्फ़ोक्रिएटिन और तीव्र तंतु, मैराथन मंद तंतु और वायवीय श्वसन उपयोग करती है। पेशियाँ केवल खींच सकती हैं, इसलिए प्रतिपक्षी युग्मों में काम करती हैं।",
  "p.md":"क्या दिखाएँ","p.L":"सार्कोमियर की लंबाई","p.ca":"Ca²⁺ सांद्रता","p.t":"व्यायाम का समय","p.ang":"कोहनी का कोण",
  "ex.micro":"🔬 इलेक्ट्रॉन सूक्ष्मदर्शी में सार्कोमियर","ex.stretch":"🧘 अधिक खिंची पेशी: कम अतिव्यापन, कम बल","ex.lift":"🏋️ भार उठाना: Ca²⁺ और एटीपी अनुप्रस्थ सेतु चलाते हैं","ex.sprint":"🏃 100 m दौड़: फ़ॉस्फ़ोक्रिएटिन और तीव्र तंतु","ex.marathon":"🏃‍♀️ मैराथन: मंद तंतु और वायवीय श्वसन","ex.arm":"💪 द्विशिर और त्रिशिर: एक प्रतिपक्षी युग्म",
  "mode.sarc":"सार्कोमियर की पट्टियाँ","mode.xb":"अनुप्रस्थ सेतु चक्र","mode.fib":"ऊर्जा और तंतु प्रकार","mode.ant":"प्रतिपक्षी युग्म",
  "v.A":"A पट्टी","v.I":"I पट्टी","v.H":"H क्षेत्र","v.f":"बल (अधिकतम का %)","v.occ":"खुले बंधन स्थल","v.act":"सक्रिय अनुप्रस्थ सेतु","v.src":"अभी एटीपी का मुख्य स्रोत","v.pcr":"बचा फ़ॉस्फ़ोक्रिएटिन","v.fib":"अधिकतर उपयोग होते तंतु","v.state":"द्विशिर / त्रिशिर","v.bic":"द्विशिर का संकुचन",
  "src.atp":"संचित एटीपी (कुछ सेकंड)","src.pcr":"फ़ॉस्फ़ोक्रिएटिन → एटीपी","src.gly":"अवायवीय ग्लाइकोलिसिस (लैक्टेट)","src.aer":"वायवीय श्वसन","fib.fast":"तीव्र (प्रकार II)","fib.slow":"मंद (प्रकार I)",
  "st.flex":"द्विशिर संकुचित, त्रिशिर शिथिल","st.ext":"त्रिशिर संकुचित, द्विशिर शिथिल (भुजा सीधी)",
  "xb.1":"1 जुड़ना: मायोसिन शीर्ष ऐक्टिन से जुड़ता है","xb.2":"2 शक्ति आघात: AD\u2060P + Pᵢ मुक्त, ऐक्टिन खिंचता है","xb.3":"3 अलग होना: एटीपी जुड़ता है, शीर्ष छूटता है","xb.4":"4 फिर तैयार: एटीपी → AD\u2060P + Pᵢ",
  "sarc1":"सार्कोमियर {L} µm: A पट्टी {A} µm (सदा), I पट्टी {I} µm, H क्षेत्र {H} µm। अतिव्यापन से अधिकतम बल का {f} % मिलता है।","sarc2":"पेशी संकुचन में I पट्टी और H क्षेत्र घटते हैं और Z रेखाएँ पास आती हैं, पर A पट्टी और तंतुओं की लंबाई वही रहती है: तंतु सरकते हैं।",
  "xb1":"{ca} µM Ca²⁺ पर ऐक्टिन के {occ} % बंधन स्थल खुले हैं, इसलिए इस लंबाई पर लगभग {act} % मायोसिन शीर्ष खींच सकते हैं।","xb2":"Ca²⁺ ट्रोपोनिन से जुड़ता है, जो ट्रोपोमायोसिन को ऐक्टिन के बंधन स्थलों से हटाता है। मायोसिन एटीपी तोड़कर शीर्ष को फिर तैयार करता है, और शीर्ष छूटने के लिए नया एटीपी जुड़ना ज़रूरी है।",
  "fib1":"व्यायाम के {t} s पर मुख्य स्रोत {src} है; बचा फ़ॉस्फ़ोक्रिएटिन {pcr} %। अधिकतर {fib} तंतु काम कर रहे हैं।","fib2":"फ़ॉस्फ़ोक्रिएटिन + AD\u2060P → एटीपी + क्रिएटिन लगभग 10 s तक एटीपी बनाए रखता है। मंद तंतुओं में बहुत माइटोकॉन्ड्रिया, मायोग्लोबिन और केशिकाएँ; तीव्र तंतुओं में अधिक ग्लाइकोजन और फ़ॉस्फ़ोक्रिएटिन, पर वे जल्दी थकते हैं।",
  "ant1":"कोहनी {ang}° पर: {st}। भुजा सीधी होने की तुलना में द्विशिर लगभग {b} % छोटी है।","ant2":"पेशियाँ केवल खींचती हैं। कारक पेशी संकुचित होती है और प्रतिपक्षी शिथिल; भुजा सीधी करने में भूमिकाएँ बदल जाती हैं। कंडरा पेशी को हड्डी से जोड़ती है, संधि आधार है।",
  "ask.sarc":"पूछिए: सार्कोमियर संकुचित होने पर कौन-सी पट्टियाँ छोटी होती हैं और कौन-सी वैसी रहती है? इससे क्या पता चलता है?",
  "ask.xb":"पूछिए: मृत्यु के बाद पेशियाँ अकड़ क्यों जाती हैं (मृत्यु-कठोरता)?",
  "ask.fib":"पूछिए: तेज़ धावकों में अधिक तीव्र तंतु और मैराथन धावकों में अधिक मंद तंतु क्यों होते हैं?",
  "ask.ant":"पूछिए: पेशियों को युग्मों में काम क्यों करना पड़ता है?",
  "x.micro":"इलेक्ट्रॉन सूक्ष्मचित्र धारियाँ दिखाते हैं: हल्के H क्षेत्र वाली गहरी A पट्टियाँ, गहरी Z रेखाओं से कटी हल्की I पट्टियाँ।",
  "x.stretch":"पेशी अधिक खिंची हो तो कम मायोसिन शीर्ष ऐक्टिन तक पहुँचते हैं और खिंचाव दुर्बल होता है; लगभग 2.0–2.25 µm पर अतिव्यापन सर्वोत्तम है।",
  "x.lift":"थैला उठाने में अनेक तंतुओं को एक साथ आवेग मिलते हैं; हर तंतु पेशीद्रव्य जालिका से Ca²⁺ छोड़ता है और लाखों अनुप्रस्थ सेतु चलते हैं।",
  "x.sprint":"100 m दौड़ में फ़ॉस्फ़ोक्रिएटिन लगभग 10 s में समाप्त हो जाता है; श्रेष्ठ धावकों में अधिकतर तीव्र तंतु होते हैं।",
  "x.marathon":"मैराथन धावक मंद तंतुओं पर निर्भर हैं जो घंटों वायवीय श्वसन करते हैं; मायोग्लोबिन के कारण उनकी पेशियाँ गहरी लाल होती हैं।",
  "x.arm":"कोहनी मोड़ते समय द्विशिर कारक और त्रिशिर प्रतिपक्षी है; सीधी करते समय वे बदल जाते हैं।",
  "rig":"एटीपी के दो काम हैं: आघात को ऊर्जा देना और मायोसिन को छुड़ाना। एटीपी के बिना शीर्ष ऐक्टिन से चिपके रहते हैं: मृत्यु-कठोरता।",
  "q1sarc":"बोर्ड पर: एक सार्कोमियर {L} µm लंबा है। A पट्टी 1.6 µm और हर पतला तंतु 1.0 µm है। I पट्टी और H क्षेत्र की चौड़ाई ज्ञात कीजिए।",
  "q1xb":"बोर्ड पर: Ca²⁺ सांद्रता {ca} µM है। समझाइए कि Ca²⁺ और एटीपी अनुप्रस्थ सेतु चक्र को कैसे चलाते हैं।",
  "q1fib":"बोर्ड पर: कठिन व्यायाम के {t} s पर एटीपी मुख्यतः कौन-सा तंत्र देता है, और अधिकतर काम कौन-सा तंतु प्रकार करता है?",
  "q1ant":"बोर्ड पर: कोहनी {ang}° पर है। प्रतिपक्षी युग्म की कौन-सी पेशी संकुचित और कौन-सी शिथिल है?",
  "q2":"एक सार्कोमियर {a} µm से {b} µm तक छोटा होता है। A पट्टी, I पट्टी और H क्षेत्र कितने बदलते हैं?",
  "q3":"फ़ॉस्फ़ोक्रिएटिन द्वारा एटीपी पुनर्निर्माण का समीकरण लिखिए और समझाइए कि यह केवल लगभग {s} s अधिकतम प्रयास तक ही क्यों चलता है।",
  "q4.mito":"किस तंतु प्रकार में अधिक माइटोकॉन्ड्रिया होते हैं, और क्यों?","q4.myo":"किस तंतु प्रकार में अधिक मायोग्लोबिन है, और वह क्या करता है?","q4.gly":"कौन-सा तंतु प्रकार अधिक ग्लाइकोजन और फ़ॉस्फ़ोक्रिएटिन संचित करता है?","q4.tire":"कौन-सा तंतु प्रकार जल्दी थकता है, और क्यों?",
  "q5.ca":"यदि तंतु में Ca²⁺ मुक्त न हो तो संकुचन का क्या होगा?","q5.atp":"एटीपी समाप्त होने पर मायोसिन शीर्षों का क्या होता है?",
  "q6":"{c} mm लंबा पेशी तंतुक {a} µm लंबे सार्कोमियरों से बना है। कितने सार्कोमियर हैं, और हर सार्कोमियर {b} µm होने पर तंतुक कितना लंबा होगा?",
  "s.I":"I पट्टी = L − A पट्टी","s.H":"H क्षेत्र = L − 2 × पतला तंतु","s.slide":"तंतु सरकते हैं; A पट्टी अपरिवर्तित","s.pcr":"PC\u2060r + AD\u2060P → एटीपी + Cr","s.store":"पेशी का छोटा भंडार समाप्त","s.num":"N = लंबाई ÷ सार्कोमियर लंबाई",
  "a.mito":"मंद तंतु: वायवीय श्वसन","a.myo":"मंद तंतु: मायोग्लोबिन O₂ संचित करता है","a.gly":"तीव्र तंतु","a.tire":"तीव्र तंतु: अवायवीय, लैक्टेट जमा होता है","a.ca":"ट्रोपोमायोसिन ऐक्टिन को ढके रहता है: न सेतु, न संकुचन","a.atp":"शीर्ष अलग नहीं हो पाते: पेशी अकड़ जाती है",
  "c.Z":"Z रेखा","c.M":"M रेखा","c.A":"A पट्टी","c.I":"I पट्टी","c.H":"H क्षेत्र","c.actin":"ऐक्टिन","c.myosin":"मायोसिन","c.trop":"ट्रोपोमायोसिन","c.lt":"सार्कोमियर लंबाई के साथ बल","c.slow":"मंद तंतु","c.fast":"तीव्र तंतु","c.biceps":"द्विशिर","c.triceps":"त्रिशिर","c.agon":"कारक","c.anta":"प्रतिपक्षी","c.tendon":"कंडरा","c.time":"समय / s",
  "c.ssarc":"तंतु सरकते हैं; सार्कोमियर छोटा होता है, तंतु नहीं","c.sxb":"Ca²⁺ स्थल खोलता है; एटीपी मायोसिन को छुड़ाकर फिर तैयार करता है","c.sfib":"सेकंड: फ़ॉस्फ़ोक्रिएटिन · मिनट: ग्लाइकोलिसिस · घंटे: वायवीय","c.sant":"पेशियाँ केवल खींचती हैं: एक संकुचित, साथी शिथिल"
 },
 te:{
  "name":"కండర జీవశాస్త్రం: సార్కోమియర్‌లు, జారే తంతువులు, శక్తి, వ్యతిరేక జంటలు",
  "fsub":"సార్కోమియర్ = Z రేఖ నుండి Z రేఖ; A పట్టీ (మయోసిన్) పొడవు మారదు, ఆక్టిన్ మయోసిన్‌పై జారడంతో I పట్టీ, H మండలం తగ్గుతాయి; Ca²⁺ ట్రోపోనిన్‌తో బంధించి ట్రోపోమయోసిన్‌ను బంధన స్థానాల నుండి తొలగిస్తుంది; ఏటీపీ మయోసిన్ తలలను విడదీసి మళ్లీ సిద్ధం చేస్తుంది; ఫాస్ఫోక్రియాటిన్ + AD\u2060P → ఏటీపీ + క్రియాటిన్ సుమారు 10 s; నెమ్మది తంతువులు (వాయుసహిత, అలసట నిరోధక), వేగ తంతువులు (అవాయు, శక్తివంతం); కండరాలు వ్యతిరేక జంటలుగా పనిచేస్తాయి",
  "idea":"అస్థిపంజర కండర తంతువు పునరావృత సార్కోమియర్‌లతో కూడిన మయోఫైబ్రిల్‌లతో నిండి ఉంటుంది. మందమైన మయోసిన్ తంతువులు పలుచని ఆక్టిన్ తంతువులను మధ్యకు లాగుతాయి, కాబట్టి సార్కోమియర్ కుదించుకుపోతుంది కానీ తంతువుల పొడవు మారదు. నాడీ ప్రచోదనం Ca²⁺ ను విడుదల చేసి బంధన స్థానాలను తెరుస్తుంది; ప్రతి అంటుకుని-లాగే చక్రానికి ఏటీపీ శక్తి ఇస్తుంది. పరుగు పందెం ఫాస్ఫోక్రియాటిన్, వేగ తంతువులు; మారథాన్ నెమ్మది తంతువులు, వాయుసహిత శ్వాసక్రియ వాడుతుంది. కండరాలు లాగగలవు మాత్రమే, కాబట్టి వ్యతిరేక జంటలుగా పనిచేస్తాయి.",
  "p.md":"ఏమి చూపాలి","p.L":"సార్కోమియర్ పొడవు","p.ca":"Ca²⁺ గాఢత","p.t":"వ్యాయామ సమయం","p.ang":"మోచేతి కోణం",
  "ex.micro":"🔬 ఎలక్ట్రాన్ సూక్ష్మదర్శినిలో సార్కోమియర్","ex.stretch":"🧘 అతిగా సాగిన కండరం: తక్కువ అతివ్యాప్తి, తక్కువ బలం","ex.lift":"🏋️ బరువు ఎత్తడం: Ca²⁺, ఏటీపీ అడ్డ వంతెనలను నడుపుతాయి","ex.sprint":"🏃 100 m పరుగు: ఫాస్ఫోక్రియాటిన్, వేగ తంతువులు","ex.marathon":"🏃‍♀️ మారథాన్: నెమ్మది తంతువులు, వాయుసహిత శ్వాసక్రియ","ex.arm":"💪 ద్విశిరస్కం, త్రిశిరస్కం: వ్యతిరేక జంట",
  "mode.sarc":"సార్కోమియర్ పట్టీలు","mode.xb":"అడ్డ వంతెన చక్రం","mode.fib":"శక్తి, తంతువు రకాలు","mode.ant":"వ్యతిరేక జంట",
  "v.A":"A పట్టీ","v.I":"I పట్టీ","v.H":"H మండలం","v.f":"బలం (గరిష్ఠంలో %)","v.occ":"తెరిచిన బంధన స్థానాలు","v.act":"క్రియాశీల అడ్డ వంతెనలు","v.src":"ఇప్పుడు ఏటీపీ ప్రధాన మూలం","v.pcr":"మిగిలిన ఫాస్ఫోక్రియాటిన్","v.fib":"ఎక్కువగా వాడే తంతువులు","v.state":"ద్విశిరస్కం / త్రిశిరస్కం","v.bic":"ద్విశిరస్కం కుదింపు",
  "src.atp":"నిల్వ ఏటీపీ (కొన్ని సెకన్లు)","src.pcr":"ఫాస్ఫోక్రియాటిన్ → ఏటీపీ","src.gly":"అవాయు గ్లైకాలిసిస్ (లాక్టేట్)","src.aer":"వాయుసహిత శ్వాసక్రియ","fib.fast":"వేగ (రకం II)","fib.slow":"నెమ్మది (రకం I)",
  "st.flex":"ద్విశిరస్కం సంకోచిస్తుంది, త్రిశిరస్కం సడలుతుంది","st.ext":"త్రిశిరస్కం సంకోచిస్తుంది, ద్విశిరస్కం సడలుతుంది (చేయి నిటారు)",
  "xb.1":"1 అంటుకోవడం: మయోసిన్ తల ఆక్టిన్‌కు బంధిస్తుంది","xb.2":"2 శక్తి ఘాతం: AD\u2060P + Pᵢ విడుదల, ఆక్టిన్ లాగబడుతుంది","xb.3":"3 విడిపోవడం: ఏటీపీ బంధిస్తే తల వదులుతుంది","xb.4":"4 మళ్లీ సిద్ధం: ఏటీపీ → AD\u2060P + Pᵢ",
  "sarc1":"సార్కోమియర్ {L} µm: A పట్టీ {A} µm (ఎప్పుడూ), I పట్టీ {I} µm, H మండలం {H} µm. అతివ్యాప్తి గరిష్ఠ బలంలో {f} % ఇస్తుంది.","sarc2":"కండరం సంకోచించినప్పుడు I పట్టీ, H మండలం తగ్గుతాయి, Z రేఖలు దగ్గరవుతాయి, కానీ A పట్టీ, తంతువుల పొడవు మారవు: తంతువులు జారుతాయి.",
  "xb1":"{ca} µM Ca²⁺ వద్ద ఆక్టిన్ బంధన స్థానాల్లో {occ} % తెరుచుకున్నాయి, కాబట్టి ఈ పొడవు వద్ద సుమారు {act} % మయోసిన్ తలలు లాగగలవు.","xb2":"Ca²⁺ ట్రోపోనిన్‌తో బంధిస్తుంది, అది ట్రోపోమయోసిన్‌ను ఆక్టిన్ బంధన స్థానాల నుండి తొలగిస్తుంది. మయోసిన్ ఏటీపీని విడగొట్టి తలను సిద్ధం చేస్తుంది; తల వదలాలంటే కొత్త ఏటీపీ బంధించాలి.",
  "fib1":"వ్యాయామంలో {t} s వద్ద ప్రధాన మూలం {src}; మిగిలిన ఫాస్ఫోక్రియాటిన్ {pcr} %. ఎక్కువగా {fib} తంతువులు పనిచేస్తున్నాయి.","fib2":"ఫాస్ఫోక్రియాటిన్ + AD\u2060P → ఏటీపీ + క్రియాటిన్ సుమారు 10 s ఏటీపీని నిలుపుతుంది. నెమ్మది తంతువుల్లో ఎక్కువ మైటోకాండ్రియా, మయోగ్లోబిన్, కేశనాళికలు; వేగ తంతువుల్లో ఎక్కువ గ్లైకోజెన్, ఫాస్ఫోక్రియాటిన్, కానీ త్వరగా అలసిపోతాయి.",
  "ant1":"మోచేయి {ang}° వద్ద: {st}. చేయి నిటారుగా ఉన్నప్పటి కంటే ద్విశిరస్కం సుమారు {b} % పొట్టిగా ఉంది.","ant2":"కండరాలు లాగుతాయి మాత్రమే. కర్త కండరం సంకోచిస్తే వ్యతిరేకి సడలుతుంది; చేయి నిటారు చేయడానికి పాత్రలు మారతాయి. స్నాయుబంధనాలు కండరాన్ని ఎముకకు కలుపుతాయి, కీలు ఆధారం.",
  "ask.sarc":"అడగండి: సార్కోమియర్ సంకోచించినప్పుడు ఏ పట్టీలు తగ్గుతాయి, ఏది మారదు? దీని అర్థం ఏమిటి?",
  "ask.xb":"అడగండి: మరణం తర్వాత కండరాలు ఎందుకు బిగుసుకుపోతాయి (మరణ బిగుసు)?",
  "ask.fib":"అడగండి: పరుగు వీరుల్లో ఎక్కువ వేగ తంతువులు, మారథాన్ వీరుల్లో ఎక్కువ నెమ్మది తంతువులు ఎందుకు?",
  "ask.ant":"అడగండి: కండరాలు జంటలుగా ఎందుకు పనిచేయాలి?",
  "x.micro":"ఎలక్ట్రాన్ సూక్ష్మచిత్రాలు చారలను చూపుతాయి: లేత H మండలంతో ముదురు A పట్టీలు, ముదురు Z రేఖలు దాటే లేత I పట్టీలు.",
  "x.stretch":"కండరం అతిగా సాగితే కొద్ది మయోసిన్ తలలే ఆక్టిన్‌ను చేరతాయి, బలహీనంగా లాగుతుంది; సుమారు 2.0–2.25 µm వద్ద అతివ్యాప్తి ఉత్తమం.",
  "x.lift":"సంచి ఎత్తడానికి అనేక తంతువులకు ఒకేసారి ప్రచోదనాలు రావాలి; ప్రతిదీ సార్కోప్లాస్మిక్ జాలకం నుండి Ca²⁺ విడుదల చేసి కోట్లాది అడ్డ వంతెనలు పనిచేస్తాయి.",
  "x.sprint":"100 m పరుగులో ఫాస్ఫోక్రియాటిన్ సుమారు 10 s లో అయిపోతుంది; ఉత్తమ పరుగు వీరుల్లో ఎక్కువ వేగ తంతువులు.",
  "x.marathon":"మారథాన్ వీరులు గంటల తరబడి వాయుసహిత శ్వాసక్రియ చేసే నెమ్మది తంతువులపై ఆధారపడతారు; మయోగ్లోబిన్ వల్ల వారి కండరాలు ముదురు ఎరుపు.",
  "x.arm":"మోచేయి వంచేటప్పుడు ద్విశిరస్కం కర్త, త్రిశిరస్కం వ్యతిరేకి; నిటారు చేసేటప్పుడు అవి మారతాయి.",
  "rig":"ఏటీపీకి రెండు పనులు: ఘాతానికి శక్తి ఇవ్వడం, మయోసిన్‌ను విడిపించడం. ఏటీపీ లేకుంటే తలలు ఆక్టిన్‌కు అంటుకుపోతాయి: మరణ బిగుసు.",
  "q1sarc":"బోర్డుపై: సార్కోమియర్ పొడవు {L} µm. A పట్టీ 1.6 µm, ప్రతి పలుచని తంతువు 1.0 µm. I పట్టీ, H మండలం వెడల్పులు కనుగొనండి.",
  "q1xb":"బోర్డుపై: Ca²⁺ గాఢత {ca} µM. Ca²⁺, ఏటీపీ అడ్డ వంతెన చక్రాన్ని ఎలా నడుపుతాయో వివరించండి.",
  "q1fib":"బోర్డుపై: కఠిన వ్యాయామంలో {t} s వద్ద ఏటీపీని ప్రధానంగా ఏ వ్యవస్థ ఇస్తుంది, ఎక్కువ పని ఏ తంతువు రకం చేస్తుంది?",
  "q1ant":"బోర్డుపై: మోచేయి {ang}° వద్ద ఉంది. వ్యతిరేక జంటలో ఏ కండరం సంకోచిస్తుంది, ఏది సడలుతుంది?",
  "q2":"ఒక సార్కోమియర్ {a} µm నుండి {b} µm కు కుదించుకుపోతుంది. A పట్టీ, I పట్టీ, H మండలం ఎంత మారతాయి?",
  "q3":"ఫాస్ఫోక్రియాటిన్ ఏటీపీని తిరిగి తయారుచేసే సమీకరణం రాసి, అది సుమారు {s} s గరిష్ఠ శ్రమకే ఎందుకు సరిపోతుందో వివరించండి.",
  "q4.mito":"ఏ తంతువు రకంలో ఎక్కువ మైటోకాండ్రియా, ఎందుకు?","q4.myo":"ఏ తంతువు రకంలో ఎక్కువ మయోగ్లోబిన్, అది ఏమి చేస్తుంది?","q4.gly":"ఏ తంతువు రకం ఎక్కువ గ్లైకోజెన్, ఫాస్ఫోక్రియాటిన్ నిల్వ చేస్తుంది?","q4.tire":"ఏ తంతువు రకం త్వరగా అలసిపోతుంది, ఎందుకు?",
  "q5.ca":"తంతువులోకి Ca²⁺ విడుదల కాకపోతే సంకోచానికి ఏమవుతుంది?","q5.atp":"ఏటీపీ అయిపోతే మయోసిన్ తలలకు ఏమవుతుంది?",
  "q6":"{c} mm పొడవైన మయోఫైబ్రిల్ {a} µm సార్కోమియర్‌లతో ఉంది. ఎన్ని సార్కోమియర్‌లు, ప్రతిదీ {b} µm కు కుదించుకుంటే మయోఫైబ్రిల్ పొడవు ఎంత?",
  "s.I":"I పట్టీ = L − A పట్టీ","s.H":"H మండలం = L − 2 × పలుచని తంతువు","s.slide":"తంతువులు జారుతాయి; A పట్టీ మారదు","s.pcr":"PC\u2060r + AD\u2060P → ఏటీపీ + Cr","s.store":"కండరంలోని చిన్న నిల్వ అయిపోతుంది","s.num":"N = పొడవు ÷ సార్కోమియర్ పొడవు",
  "a.mito":"నెమ్మది తంతువులు: వాయుసహిత శ్వాసక్రియ","a.myo":"నెమ్మది తంతువులు: మయోగ్లోబిన్ O₂ నిల్వ","a.gly":"వేగ తంతువులు","a.tire":"వేగ తంతువులు: అవాయు, లాక్టేట్ పేరుకుంటుంది","a.ca":"ట్రోపోమయోసిన్ ఆక్టిన్‌ను కప్పే ఉంటుంది: వంతెనలు లేవు, సంకోచం లేదు","a.atp":"తలలు విడిపోలేవు: కండరం బిగుసుకుంటుంది",
  "c.Z":"Z రేఖ","c.M":"M రేఖ","c.A":"A పట్టీ","c.I":"I పట్టీ","c.H":"H మండలం","c.actin":"ఆక్టిన్","c.myosin":"మయోసిన్","c.trop":"ట్రోపోమయోసిన్","c.lt":"సార్కోమియర్ పొడవుతో బలం","c.slow":"నెమ్మది తంతువు","c.fast":"వేగ తంతువు","c.biceps":"ద్విశిరస్కం","c.triceps":"త్రిశిరస్కం","c.agon":"కర్త","c.anta":"వ్యతిరేకి","c.tendon":"స్నాయుబంధనం","c.time":"సమయం / s",
  "c.ssarc":"తంతువులు జారుతాయి; సార్కోమియర్ కుదుస్తుంది, తంతువులు కాదు","c.sxb":"Ca²⁺ స్థానాలు తెరుస్తుంది; ఏటీపీ మయోసిన్‌ను విడిపించి సిద్ధం చేస్తుంది","c.sfib":"సెకన్లు: ఫాస్ఫోక్రియాటిన్ · నిమిషాలు: గ్లైకాలిసిస్ · గంటలు: వాయుసహిత","c.sant":"కండరాలు లాగుతాయి మాత్రమే: ఒకటి సంకోచిస్తే జత సడలుతుంది"
 },
 ta:{
  "name":"தசை உயிரியல்: சார்கோமியர், நழுவும் இழைகள், ஆற்றல், எதிரியக்கத் தசை இணைகள்",
  "fsub":"சார்கோமியர் = Z கோட்டிலிருந்து Z கோடு; A பட்டை (மையோசின்) நீளம் மாறாது, ஆக்டின் மையோசின் மேல் நழுவுவதால் I பட்டையும் H மண்டலமும் குறுகும்; Ca²⁺ டிரோபோனினுடன் இணைந்து டிரோபோமையோசினைப் பிணைப்பிடங்களிலிருந்து விலக்கும்; ஏடிபி மையோசின் தலைகளைப் பிரித்து மீண்டும் தயார்செய்யும்; பாஸ்போகிரியேட்டின் + AD\u2060P → ஏடிபி + கிரியேட்டின் சுமார் 10 s; மெது இழைகள் (காற்றுச் சுவாசம், சோர்வு எதிர்ப்பு), விரைவு இழைகள் (காற்றில்லா, வலிமை); தசைகள் எதிரியக்க இணைகளாகச் செயல்படும்",
  "idea":"எலும்புத் தசை இழை மீண்டும் மீண்டும் வரும் சார்கோமியர்களால் ஆன தசை நுண்ணிழைகளால் நிறைந்தது. தடித்த மையோசின் இழைகள் மெல்லிய ஆக்டின் இழைகளை நடுவை நோக்கி இழுக்கின்றன; சார்கோமியர் குறுகுகிறது, இழைகளின் நீளம் மாறுவதில்லை. நரம்புத் தூண்டல் Ca²⁺ ஐ விடுவித்துப் பிணைப்பிடங்களைத் திறக்கிறது; ஒவ்வொரு ஒட்டி-இழுக்கும் சுழற்சிக்கும் ஏடிபி ஆற்றல் தருகிறது. விரைவோட்டம் பாஸ்போகிரியேட்டினையும் விரைவு இழைகளையும், மாரத்தான் மெது இழைகளையும் காற்றுச் சுவாசத்தையும் பயன்படுத்துகிறது. தசைகள் இழுக்க மட்டுமே முடியும்; எனவே எதிரியக்க இணைகளாகச் செயல்படுகின்றன.",
  "p.md":"எதைக் காட்ட","p.L":"சார்கோமியர் நீளம்","p.ca":"Ca²⁺ செறிவு","p.t":"உடற்பயிற்சி நேரம்","p.ang":"முழங்கைக் கோணம்",
  "ex.micro":"🔬 எலக்ட்ரான் நுண்ணோக்கியில் சார்கோமியர்","ex.stretch":"🧘 அதிகம் நீட்டிய தசை: குறைந்த மேற்பொருந்தல், குறைந்த விசை","ex.lift":"🏋️ எடை தூக்குதல்: Ca²⁺, ஏடிபி குறுக்குப் பாலங்களை இயக்குகின்றன","ex.sprint":"🏃 100 m விரைவோட்டம்: பாஸ்போகிரியேட்டின், விரைவு இழைகள்","ex.marathon":"🏃‍♀️ மாரத்தான்: மெது இழைகள், காற்றுச் சுவாசம்","ex.arm":"💪 இருதலைத் தசையும் முத்தலைத் தசையும்: எதிரியக்க இணை",
  "mode.sarc":"சார்கோமியர் பட்டைகள்","mode.xb":"குறுக்குப் பாலச் சுழற்சி","mode.fib":"ஆற்றலும் இழை வகைகளும்","mode.ant":"எதிரியக்க இணை",
  "v.A":"A பட்டை","v.I":"I பட்டை","v.H":"H மண்டலம்","v.f":"விசை (அதிகபட்சத்தின் %)","v.occ":"திறந்த பிணைப்பிடங்கள்","v.act":"இயங்கும் குறுக்குப் பாலங்கள்","v.src":"இப்போது ஏடிபியின் முக்கிய மூலம்","v.pcr":"எஞ்சிய பாஸ்போகிரியேட்டின்","v.fib":"அதிகம் பயன்படும் இழைகள்","v.state":"இருதலை / முத்தலை","v.bic":"இருதலைத் தசைச் சுருக்கம்",
  "src.atp":"சேமித்த ஏடிபி (சில வினாடிகள்)","src.pcr":"பாஸ்போகிரியேட்டின் → ஏடிபி","src.gly":"காற்றில்லா கிளைக்காலிசிஸ் (லாக்டேட்)","src.aer":"காற்றுச் சுவாசம்","fib.fast":"விரைவு (வகை II)","fib.slow":"மெது (வகை I)",
  "st.flex":"இருதலை சுருங்குகிறது, முத்தலை தளர்கிறது","st.ext":"முத்தலை சுருங்குகிறது, இருதலை தளர்கிறது (கை நேராக)",
  "xb.1":"1 ஒட்டுதல்: மையோசின் தலை ஆக்டினுடன் பிணைகிறது","xb.2":"2 விசை அடிப்பு: AD\u2060P + Pᵢ விடுபட, ஆக்டின் இழுக்கப்படுகிறது","xb.3":"3 பிரிதல்: ஏடிபி பிணைந்ததும் தலை விடுபடுகிறது","xb.4":"4 மீண்டும் தயார்: ஏடிபி → AD\u2060P + Pᵢ",
  "sarc1":"சார்கோமியர் {L} µm: A பட்டை {A} µm (எப்போதும்), I பட்டை {I} µm, H மண்டலம் {H} µm. மேற்பொருந்தல் அதிகபட்ச விசையில் {f} % தருகிறது.","sarc2":"தசை சுருங்கும்போது I பட்டையும் H மண்டலமும் குறுகி Z கோடுகள் நெருங்குகின்றன; ஆனால் A பட்டையும் இழைகளும் நீளம் மாறுவதில்லை: இழைகள் நழுவுகின்றன.",
  "xb1":"{ca} µM Ca²⁺ இல் ஆக்டினின் {occ} % பிணைப்பிடங்கள் திறந்துள்ளன; எனவே இந்த நீளத்தில் சுமார் {act} % மையோசின் தலைகள் இழுக்க முடியும்.","xb2":"Ca²⁺ டிரோபோனினுடன் இணைகிறது, அது டிரோபோமையோசினை ஆக்டின் பிணைப்பிடங்களிலிருந்து விலக்குகிறது. மையோசின் ஏடிபியைப் பிளந்து தலையைத் தயார்செய்கிறது; தலை விடுபடப் புதிய ஏடிபி பிணைய வேண்டும்.",
  "fib1":"உடற்பயிற்சியின் {t} s இல் முக்கிய மூலம் {src}; எஞ்சிய பாஸ்போகிரியேட்டின் {pcr} %. பெரும்பாலும் {fib} இழைகள் வேலை செய்கின்றன.","fib2":"பாஸ்போகிரியேட்டின் + AD\u2060P → ஏடிபி + கிரியேட்டின் சுமார் 10 s ஏடிபியைத் தக்கவைக்கிறது. மெது இழைகளில் அதிக மைட்டோகாண்ட்ரியா, மையோகுளோபின், தந்துகிகள்; விரைவு இழைகளில் அதிக கிளைக்கோஜன், பாஸ்போகிரியேட்டின், ஆனால் விரைவில் சோர்வடையும்.",
  "ant1":"முழங்கை {ang}° இல்: {st}. கை நேராக இருப்பதை விட இருதலைத் தசை சுமார் {b} % குறுகியுள்ளது.","ant2":"தசைகள் இழுக்க மட்டுமே செய்யும். இயக்குதசை சுருங்கும்போது எதிரியக்கத் தசை தளர்கிறது; கையை நேராக்கப் பணிகள் மாறுகின்றன. தசைநாண்கள் தசையை எலும்புடன் இணைக்கின்றன, மூட்டு சுழல்மையம்.",
  "ask.sarc":"கேளுங்கள்: சார்கோமியர் சுருங்கும்போது எந்தப் பட்டைகள் குறுகுகின்றன, எது மாறாது? இது என்ன கூறுகிறது?",
  "ask.xb":"கேளுங்கள்: இறப்புக்குப் பின் தசைகள் ஏன் விறைத்துவிடுகின்றன (மரண விறைப்பு)?",
  "ask.fib":"கேளுங்கள்: விரைவோட்ட வீரர்களிடம் அதிக விரைவு இழைகளும் மாரத்தான் வீரர்களிடம் அதிக மெது இழைகளும் ஏன்?",
  "ask.ant":"கேளுங்கள்: தசைகள் ஏன் இணையாகச் செயல்பட வேண்டும்?",
  "x.micro":"எலக்ட்ரான் நுண்படங்கள் வரிகளைக் காட்டுகின்றன: வெளிர் H மண்டலம் கொண்ட அடர் A பட்டைகள், அடர் Z கோடுகள் கடக்கும் வெளிர் I பட்டைகள்.",
  "x.stretch":"தசை அதிகம் நீட்டப்பட்டால் சில மையோசின் தலைகளே ஆக்டினை எட்டும்; இழுப்பு வலுவிழக்கும். சுமார் 2.0–2.25 µm இல் மேற்பொருந்தல் சிறந்தது.",
  "x.lift":"பையைத் தூக்கப் பல இழைகள் ஒரே நேரத்தில் தூண்டல் பெற வேண்டும்; ஒவ்வொன்றும் சார்கோபிளாச வலையிலிருந்து Ca²⁺ ஐ விடுவிக்க, கோடிக்கணக்கான குறுக்குப் பாலங்கள் இயங்குகின்றன.",
  "x.sprint":"100 m விரைவோட்டத்தில் பாஸ்போகிரியேட்டின் சுமார் 10 s இல் தீர்ந்துவிடும்; சிறந்த விரைவோட்ட வீரர்களிடம் பெரும்பாலும் விரைவு இழைகள்.",
  "x.marathon":"மாரத்தான் வீரர்கள் மணிக்கணக்கில் காற்றுச் சுவாசம் செய்யும் மெது இழைகளை நம்புகின்றனர்; மையோகுளோபினால் அவர்களின் தசைகள் அடர் சிவப்பு.",
  "x.arm":"முழங்கையை மடக்கும்போது இருதலை இயக்குதசை, முத்தலை எதிரியக்கத் தசை; நேராக்கும்போது அவை மாறுகின்றன.",
  "rig":"ஏடிபிக்கு இரண்டு பணிகள்: அடிப்புக்கு ஆற்றல் தருவது, மையோசினை விடுவிப்பது. ஏடிபி இன்றி தலைகள் ஆக்டினுடன் ஒட்டிக்கொள்ளும்: மரண விறைப்பு.",
  "q1sarc":"பலகையில்: ஒரு சார்கோமியர் {L} µm நீளம். A பட்டை 1.6 µm, ஒவ்வொரு மெல்லிழையும் 1.0 µm. I பட்டை, H மண்டல அகலங்களைக் காண்க.",
  "q1xb":"பலகையில்: Ca²⁺ செறிவு {ca} µM. Ca²⁺ உம் ஏடிபியும் குறுக்குப் பாலச் சுழற்சியை எப்படி இயக்குகின்றன என விளக்குக.",
  "q1fib":"பலகையில்: கடின உடற்பயிற்சியின் {t} s இல் ஏடிபியை முக்கியமாக எந்த அமைப்பு தருகிறது, பெரும்பாலான வேலையை எந்த இழை வகை செய்கிறது?",
  "q1ant":"பலகையில்: முழங்கை {ang}° இல் உள்ளது. எதிரியக்க இணையில் எந்தத் தசை சுருங்குகிறது, எது தளர்கிறது?",
  "q2":"ஒரு சார்கோமியர் {a} µm இலிருந்து {b} µm ஆகக் குறுகுகிறது. A பட்டை, I பட்டை, H மண்டலம் எவ்வளவு மாறும்?",
  "q3":"பாஸ்போகிரியேட்டின் ஏடிபியை மீளுருவாக்கும் சமன்பாட்டை எழுதி, அது ஏன் சுமார் {s} s அதிகபட்ச முயற்சிக்கு மட்டுமே போதும் என விளக்குக.",
  "q4.mito":"எந்த இழை வகையில் அதிக மைட்டோகாண்ட்ரியா, ஏன்?","q4.myo":"எந்த இழை வகையில் அதிக மையோகுளோபின், அது என்ன செய்கிறது?","q4.gly":"எந்த இழை வகை அதிக கிளைக்கோஜனும் பாஸ்போகிரியேட்டினும் சேமிக்கிறது?","q4.tire":"எந்த இழை வகை விரைவில் சோர்வடையும், ஏன்?",
  "q5.ca":"இழைக்குள் Ca²⁺ விடுவிக்கப்படாவிட்டால் சுருக்கத்துக்கு என்ன ஆகும்?","q5.atp":"ஏடிபி தீர்ந்தால் மையோசின் தலைகளுக்கு என்ன ஆகும்?",
  "q6":"{c} mm நீளத் தசை நுண்ணிழை {a} µm சார்கோமியர்களால் ஆனது. எத்தனை சார்கோமியர்கள், ஒவ்வொன்றும் {b} µm ஆகக் குறுகினால் நுண்ணிழை நீளம் என்ன?",
  "s.I":"I பட்டை = L − A பட்டை","s.H":"H மண்டலம் = L − 2 × மெல்லிழை","s.slide":"இழைகள் நழுவும்; A பட்டை மாறாது","s.pcr":"PC\u2060r + AD\u2060P → ஏடிபி + Cr","s.store":"தசையின் சிறிய இருப்பு தீர்ந்துவிடும்","s.num":"N = நீளம் ÷ சார்கோமியர் நீளம்",
  "a.mito":"மெது இழைகள்: காற்றுச் சுவாசம்","a.myo":"மெது இழைகள்: மையோகுளோபின் O₂ சேமிக்கும்","a.gly":"விரைவு இழைகள்","a.tire":"விரைவு இழைகள்: காற்றில்லா, லாக்டேட் சேரும்","a.ca":"டிரோபோமையோசின் ஆக்டினை மூடியே இருக்கும்: பாலங்கள் இல்லை, சுருக்கம் இல்லை","a.atp":"தலைகள் விடுபட முடியாது: தசை விறைக்கும்",
  "c.Z":"Z கோடு","c.M":"M கோடு","c.A":"A பட்டை","c.I":"I பட்டை","c.H":"H மண்டலம்","c.actin":"ஆக்டின்","c.myosin":"மையோசின்","c.trop":"டிரோபோமையோசின்","c.lt":"சார்கோமியர் நீளத்துடன் விசை","c.slow":"மெது இழை","c.fast":"விரைவு இழை","c.biceps":"இருதலைத் தசை","c.triceps":"முத்தலைத் தசை","c.agon":"இயக்குதசை","c.anta":"எதிரியக்கத் தசை","c.tendon":"தசைநாண்","c.time":"நேரம் / s",
  "c.ssarc":"இழைகள் நழுவுகின்றன; சார்கோமியர் குறுகும், இழைகள் அல்ல","c.sxb":"Ca²⁺ இடங்களைத் திறக்கும்; ஏடிபி மையோசினை விடுவித்துத் தயார்செய்யும்","c.sfib":"வினாடிகள்: பாஸ்போகிரியேட்டின் · நிமிடங்கள்: கிளைக்காலிசிஸ் · மணிகள்: காற்றுச் சுவாசம்","c.sant":"தசைகள் இழுக்க மட்டுமே: ஒன்று சுருங்க, இணை தளரும்"
 },
 kn:{
  "name":"ಸ್ನಾಯು ಜೀವಶಾಸ್ತ್ರ: ಸಾರ್ಕೊಮಿಯರ್, ಜಾರುವ ತಂತುಗಳು, ಶಕ್ತಿ ಮತ್ತು ವಿರೋಧಿ ಜೋಡಿಗಳು",
  "fsub":"ಸಾರ್ಕೊಮಿಯರ್ = Z ರೇಖೆಯಿಂದ Z ರೇಖೆ; A ಪಟ್ಟಿ (ಮಯೋಸಿನ್) ಉದ್ದ ಬದಲಾಗದು, ಆಕ್ಟಿನ್ ಮಯೋಸಿನ್ ಮೇಲೆ ಜಾರುವುದರಿಂದ I ಪಟ್ಟಿ, H ವಲಯ ಕಿರಿದಾಗುತ್ತವೆ; Ca²⁺ ಟ್ರೋಪೋನಿನ್‌ಗೆ ಬಂಧಿಸಿ ಟ್ರೋಪೋಮಯೋಸಿನ್ ಅನ್ನು ಬಂಧನ ಸ್ಥಾನಗಳಿಂದ ಸರಿಸುತ್ತದೆ; ಎಟಿಪಿ ಮಯೋಸಿನ್ ತಲೆಗಳನ್ನು ಬಿಡಿಸಿ ಮತ್ತೆ ಸಿದ್ಧಗೊಳಿಸುತ್ತದೆ; ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ + AD\u2060P → ಎಟಿಪಿ + ಕ್ರಿಯಾಟಿನ್ ಸುಮಾರು 10 s; ನಿಧಾನ ತಂತುಗಳು (ವಾಯುಜೀವಿ, ಆಯಾಸ ನಿರೋಧಕ), ವೇಗದ ತಂತುಗಳು (ಅವಾಯುಜೀವಿ, ಶಕ್ತಿಶಾಲಿ); ಸ್ನಾಯುಗಳು ವಿರೋಧಿ ಜೋಡಿಗಳಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ",
  "idea":"ಅಸ್ಥಿ ಸ್ನಾಯು ತಂತು ಪುನರಾವರ್ತಿತ ಸಾರ್ಕೊಮಿಯರ್‌ಗಳಿಂದಾದ ಮಯೋಫೈಬ್ರಿಲ್‌ಗಳಿಂದ ತುಂಬಿದೆ. ದಪ್ಪ ಮಯೋಸಿನ್ ತಂತುಗಳು ತೆಳು ಆಕ್ಟಿನ್ ತಂತುಗಳನ್ನು ಮಧ್ಯಕ್ಕೆ ಎಳೆಯುತ್ತವೆ; ಸಾರ್ಕೊಮಿಯರ್ ಕುಗ್ಗುತ್ತದೆ, ತಂತುಗಳ ಉದ್ದ ಬದಲಾಗದು. ನರ ಆವೇಗ Ca²⁺ ಬಿಡುಗಡೆ ಮಾಡಿ ಬಂಧನ ಸ್ಥಾನಗಳನ್ನು ತೆರೆಯುತ್ತದೆ; ಪ್ರತಿ ಹಿಡಿದು-ಎಳೆಯುವ ಚಕ್ರಕ್ಕೆ ಎಟಿಪಿ ಶಕ್ತಿ ಕೊಡುತ್ತದೆ. ವೇಗದ ಓಟ ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ ಮತ್ತು ವೇಗದ ತಂತುಗಳನ್ನು, ಮ್ಯಾರಥಾನ್ ನಿಧಾನ ತಂತುಗಳು ಮತ್ತು ವಾಯುಜೀವಿ ಉಸಿರಾಟವನ್ನು ಬಳಸುತ್ತದೆ. ಸ್ನಾಯುಗಳು ಎಳೆಯಬಲ್ಲವು ಮಾತ್ರ; ಆದ್ದರಿಂದ ವಿರೋಧಿ ಜೋಡಿಗಳಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.L":"ಸಾರ್ಕೊಮಿಯರ್ ಉದ್ದ","p.ca":"Ca²⁺ ಸಾಂದ್ರತೆ","p.t":"ವ್ಯಾಯಾಮದ ಸಮಯ","p.ang":"ಮೊಣಕೈ ಕೋನ",
  "ex.micro":"🔬 ಎಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಸಾರ್ಕೊಮಿಯರ್","ex.stretch":"🧘 ಅತಿಯಾಗಿ ಹಿಗ್ಗಿದ ಸ್ನಾಯು: ಕಡಿಮೆ ಅತಿವ್ಯಾಪನೆ, ಕಡಿಮೆ ಬಲ","ex.lift":"🏋️ ಭಾರ ಎತ್ತುವುದು: Ca²⁺ ಮತ್ತು ಎಟಿಪಿ ಅಡ್ಡ ಸೇತುವೆಗಳನ್ನು ನಡೆಸುತ್ತವೆ","ex.sprint":"🏃 100 m ಓಟ: ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ ಮತ್ತು ವೇಗದ ತಂತುಗಳು","ex.marathon":"🏃‍♀️ ಮ್ಯಾರಥಾನ್: ನಿಧಾನ ತಂತುಗಳು ಮತ್ತು ವಾಯುಜೀವಿ ಉಸಿರಾಟ","ex.arm":"💪 ದ್ವಿಶಿರ ಮತ್ತು ತ್ರಿಶಿರ: ವಿರೋಧಿ ಜೋಡಿ",
  "mode.sarc":"ಸಾರ್ಕೊಮಿಯರ್ ಪಟ್ಟಿಗಳು","mode.xb":"ಅಡ್ಡ ಸೇತುವೆ ಚಕ್ರ","mode.fib":"ಶಕ್ತಿ ಮತ್ತು ತಂತು ಬಗೆಗಳು","mode.ant":"ವಿರೋಧಿ ಜೋಡಿ",
  "v.A":"A ಪಟ್ಟಿ","v.I":"I ಪಟ್ಟಿ","v.H":"H ವಲಯ","v.f":"ಬಲ (ಗರಿಷ್ಠದ %)","v.occ":"ತೆರೆದ ಬಂಧನ ಸ್ಥಾನಗಳು","v.act":"ಸಕ್ರಿಯ ಅಡ್ಡ ಸೇತುವೆಗಳು","v.src":"ಈಗ ಎಟಿಪಿಯ ಮುಖ್ಯ ಮೂಲ","v.pcr":"ಉಳಿದ ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್","v.fib":"ಹೆಚ್ಚು ಬಳಸುವ ತಂತುಗಳು","v.state":"ದ್ವಿಶಿರ / ತ್ರಿಶಿರ","v.bic":"ದ್ವಿಶಿರ ಕುಗ್ಗುವಿಕೆ",
  "src.atp":"ಸಂಗ್ರಹಿತ ಎಟಿಪಿ (ಕೆಲವು ಸೆಕೆಂಡ್)","src.pcr":"ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ → ಎಟಿಪಿ","src.gly":"ಅವಾಯುಜೀವಿ ಗ್ಲೈಕಾಲಿಸಿಸ್ (ಲ್ಯಾಕ್ಟೇಟ್)","src.aer":"ವಾಯುಜೀವಿ ಉಸಿರಾಟ","fib.fast":"ವೇಗದ (ಬಗೆ II)","fib.slow":"ನಿಧಾನ (ಬಗೆ I)",
  "st.flex":"ದ್ವಿಶಿರ ಸಂಕುಚಿಸುತ್ತದೆ, ತ್ರಿಶಿರ ಸಡಿಲ","st.ext":"ತ್ರಿಶಿರ ಸಂಕುಚಿಸುತ್ತದೆ, ದ್ವಿಶಿರ ಸಡಿಲ (ತೋಳು ನೇರ)",
  "xb.1":"1 ಹಿಡಿಯುವುದು: ಮಯೋಸಿನ್ ತಲೆ ಆಕ್ಟಿನ್‌ಗೆ ಬಂಧಿಸುತ್ತದೆ","xb.2":"2 ಬಲ ಹೊಡೆತ: AD\u2060P + Pᵢ ಬಿಡುಗಡೆ, ಆಕ್ಟಿನ್ ಎಳೆಯಲ್ಪಡುತ್ತದೆ","xb.3":"3 ಬಿಡುವುದು: ಎಟಿಪಿ ಬಂಧಿಸಿ ತಲೆ ಬಿಡುತ್ತದೆ","xb.4":"4 ಮತ್ತೆ ಸಿದ್ಧ: ಎಟಿಪಿ → AD\u2060P + Pᵢ",
  "sarc1":"ಸಾರ್ಕೊಮಿಯರ್ {L} µm: A ಪಟ್ಟಿ {A} µm (ಯಾವಾಗಲೂ), I ಪಟ್ಟಿ {I} µm, H ವಲಯ {H} µm. ಅತಿವ್ಯಾಪನೆ ಗರಿಷ್ಠ ಬಲದ {f} % ಕೊಡುತ್ತದೆ.","sarc2":"ಸ್ನಾಯು ಸಂಕುಚಿಸಿದಾಗ I ಪಟ್ಟಿ ಮತ್ತು H ವಲಯ ಕುಗ್ಗುತ್ತವೆ, Z ರೇಖೆಗಳು ಹತ್ತಿರ ಬರುತ್ತವೆ; ಆದರೆ A ಪಟ್ಟಿ ಮತ್ತು ತಂತುಗಳ ಉದ್ದ ಬದಲಾಗದು: ತಂತುಗಳು ಜಾರುತ್ತವೆ.",
  "xb1":"{ca} µM Ca²⁺ ನಲ್ಲಿ ಆಕ್ಟಿನ್‌ನ {occ} % ಬಂಧನ ಸ್ಥಾನಗಳು ತೆರೆದಿವೆ; ಆದ್ದರಿಂದ ಈ ಉದ್ದದಲ್ಲಿ ಸುಮಾರು {act} % ಮಯೋಸಿನ್ ತಲೆಗಳು ಎಳೆಯಬಹುದು.","xb2":"Ca²⁺ ಟ್ರೋಪೋನಿನ್‌ಗೆ ಬಂಧಿಸುತ್ತದೆ, ಅದು ಟ್ರೋಪೋಮಯೋಸಿನ್ ಅನ್ನು ಆಕ್ಟಿನ್ ಬಂಧನ ಸ್ಥಾನಗಳಿಂದ ಸರಿಸುತ್ತದೆ. ಮಯೋಸಿನ್ ಎಟಿಪಿ ಒಡೆದು ತಲೆಯನ್ನು ಸಿದ್ಧಗೊಳಿಸುತ್ತದೆ; ತಲೆ ಬಿಡಲು ಹೊಸ ಎಟಿಪಿ ಬಂಧಿಸಬೇಕು.",
  "fib1":"ವ್ಯಾಯಾಮದ {t} s ನಲ್ಲಿ ಮುಖ್ಯ ಮೂಲ {src}; ಉಳಿದ ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ {pcr} %. ಹೆಚ್ಚಾಗಿ {fib} ತಂತುಗಳು ಕೆಲಸ ಮಾಡುತ್ತಿವೆ.","fib2":"ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ + AD\u2060P → ಎಟಿಪಿ + ಕ್ರಿಯಾಟಿನ್ ಸುಮಾರು 10 s ಎಟಿಪಿ ಕಾಯುತ್ತದೆ. ನಿಧಾನ ತಂತುಗಳಲ್ಲಿ ಹೆಚ್ಚು ಮೈಟೊಕಾಂಡ್ರಿಯಾ, ಮಯೋಗ್ಲೋಬಿನ್, ಲೋಮನಾಳಗಳು; ವೇಗದ ತಂತುಗಳಲ್ಲಿ ಹೆಚ್ಚು ಗ್ಲೈಕೋಜೆನ್, ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್, ಆದರೆ ಬೇಗ ಆಯಾಸ.",
  "ant1":"ಮೊಣಕೈ {ang}° ನಲ್ಲಿ: {st}. ತೋಳು ನೇರವಿದ್ದಾಗಕ್ಕಿಂತ ದ್ವಿಶಿರ ಸುಮಾರು {b} % ಚಿಕ್ಕದು.","ant2":"ಸ್ನಾಯುಗಳು ಎಳೆಯುತ್ತವೆ ಮಾತ್ರ. ಕರ್ತೃ ಸ್ನಾಯು ಸಂಕುಚಿಸಿದಾಗ ವಿರೋಧಿ ಸಡಿಲ; ತೋಳು ನೇರ ಮಾಡಲು ಪಾತ್ರಗಳು ಬದಲಾಗುತ್ತವೆ. ಸ್ನಾಯುರಜ್ಜು ಸ್ನಾಯುವನ್ನು ಮೂಳೆಗೆ ಜೋಡಿಸುತ್ತದೆ, ಕೀಲು ಆಧಾರ.",
  "ask.sarc":"ಕೇಳಿ: ಸಾರ್ಕೊಮಿಯರ್ ಸಂಕುಚಿಸಿದಾಗ ಯಾವ ಪಟ್ಟಿಗಳು ಕುಗ್ಗುತ್ತವೆ, ಯಾವುದು ಬದಲಾಗದು? ಇದು ಏನು ಹೇಳುತ್ತದೆ?",
  "ask.xb":"ಕೇಳಿ: ಸಾವಿನ ನಂತರ ಸ್ನಾಯುಗಳು ಏಕೆ ಬಿಗಿಯಾಗುತ್ತವೆ (ಮರಣ ಬಿಗಿತ)?",
  "ask.fib":"ಕೇಳಿ: ವೇಗದ ಓಟಗಾರರಲ್ಲಿ ಹೆಚ್ಚು ವೇಗದ ತಂತುಗಳು, ಮ್ಯಾರಥಾನ್ ಓಟಗಾರರಲ್ಲಿ ಹೆಚ್ಚು ನಿಧಾನ ತಂತುಗಳು ಏಕೆ?",
  "ask.ant":"ಕೇಳಿ: ಸ್ನಾಯುಗಳು ಜೋಡಿಗಳಾಗಿ ಏಕೆ ಕೆಲಸ ಮಾಡಬೇಕು?",
  "x.micro":"ಎಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮಚಿತ್ರಗಳು ಪಟ್ಟೆಗಳನ್ನು ತೋರಿಸುತ್ತವೆ: ತಿಳಿ H ವಲಯದ ಗಾಢ A ಪಟ್ಟಿಗಳು, ಗಾಢ Z ರೇಖೆಗಳು ದಾಟುವ ತಿಳಿ I ಪಟ್ಟಿಗಳು.",
  "x.stretch":"ಸ್ನಾಯು ಅತಿಯಾಗಿ ಹಿಗ್ಗಿದರೆ ಕೆಲವೇ ಮಯೋಸಿನ್ ತಲೆಗಳು ಆಕ್ಟಿನ್ ತಲುಪುತ್ತವೆ, ದುರ್ಬಲವಾಗಿ ಎಳೆಯುತ್ತದೆ; ಸುಮಾರು 2.0–2.25 µm ನಲ್ಲಿ ಅತಿವ್ಯಾಪನೆ ಉತ್ತಮ.",
  "x.lift":"ಚೀಲ ಎತ್ತಲು ಅನೇಕ ತಂತುಗಳಿಗೆ ಒಮ್ಮೆಲೇ ಆವೇಗ ಬರಬೇಕು; ಪ್ರತಿಯೊಂದೂ ಸಾರ್ಕೊಪ್ಲಾಸ್ಮಿಕ್ ಜಾಲಿಕೆಯಿಂದ Ca²⁺ ಬಿಡುತ್ತದೆ, ಕೋಟ್ಯಂತರ ಅಡ್ಡ ಸೇತುವೆಗಳು ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "x.sprint":"100 m ಓಟದಲ್ಲಿ ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ ಸುಮಾರು 10 s ನಲ್ಲಿ ಮುಗಿಯುತ್ತದೆ; ಉತ್ತಮ ಓಟಗಾರರಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ವೇಗದ ತಂತುಗಳು.",
  "x.marathon":"ಮ್ಯಾರಥಾನ್ ಓಟಗಾರರು ಗಂಟೆಗಟ್ಟಲೆ ವಾಯುಜೀವಿ ಉಸಿರಾಟ ಮಾಡುವ ನಿಧಾನ ತಂತುಗಳನ್ನು ಅವಲಂಬಿಸುತ್ತಾರೆ; ಮಯೋಗ್ಲೋಬಿನ್‌ನಿಂದ ಅವರ ಸ್ನಾಯುಗಳು ಗಾಢ ಕೆಂಪು.",
  "x.arm":"ಮೊಣಕೈ ಮಡಚುವಾಗ ದ್ವಿಶಿರ ಕರ್ತೃ, ತ್ರಿಶಿರ ವಿರೋಧಿ; ನೇರ ಮಾಡುವಾಗ ಅವು ಬದಲಾಗುತ್ತವೆ.",
  "rig":"ಎಟಿಪಿಗೆ ಎರಡು ಕೆಲಸ: ಹೊಡೆತಕ್ಕೆ ಶಕ್ತಿ ಕೊಡುವುದು, ಮಯೋಸಿನ್ ಅನ್ನು ಬಿಡಿಸುವುದು. ಎಟಿಪಿ ಇಲ್ಲದೆ ತಲೆಗಳು ಆಕ್ಟಿನ್‌ಗೆ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ: ಮರಣ ಬಿಗಿತ.",
  "q1sarc":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಸಾರ್ಕೊಮಿಯರ್ {L} µm ಉದ್ದ. A ಪಟ್ಟಿ 1.6 µm, ಪ್ರತಿ ತೆಳು ತಂತು 1.0 µm. I ಪಟ್ಟಿ ಮತ್ತು H ವಲಯದ ಅಗಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1xb":"ಫಲಕದಲ್ಲಿ: Ca²⁺ ಸಾಂದ್ರತೆ {ca} µM. Ca²⁺ ಮತ್ತು ಎಟಿಪಿ ಅಡ್ಡ ಸೇತುವೆ ಚಕ್ರವನ್ನು ಹೇಗೆ ನಡೆಸುತ್ತವೆ ಎಂದು ವಿವರಿಸಿ.",
  "q1fib":"ಫಲಕದಲ್ಲಿ: ಕಠಿಣ ವ್ಯಾಯಾಮದ {t} s ನಲ್ಲಿ ಎಟಿಪಿಯನ್ನು ಮುಖ್ಯವಾಗಿ ಯಾವ ವ್ಯವಸ್ಥೆ ಕೊಡುತ್ತದೆ, ಹೆಚ್ಚಿನ ಕೆಲಸ ಯಾವ ತಂತು ಬಗೆ ಮಾಡುತ್ತದೆ?",
  "q1ant":"ಫಲಕದಲ್ಲಿ: ಮೊಣಕೈ {ang}° ನಲ್ಲಿದೆ. ವಿರೋಧಿ ಜೋಡಿಯಲ್ಲಿ ಯಾವ ಸ್ನಾಯು ಸಂಕುಚಿಸುತ್ತದೆ, ಯಾವುದು ಸಡಿಲ?",
  "q2":"ಒಂದು ಸಾರ್ಕೊಮಿಯರ್ {a} µm ನಿಂದ {b} µm ಗೆ ಕುಗ್ಗುತ್ತದೆ. A ಪಟ್ಟಿ, I ಪಟ್ಟಿ, H ವಲಯ ಎಷ್ಟು ಬದಲಾಗುತ್ತವೆ?",
  "q3":"ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ ಎಟಿಪಿ ಮರುತಯಾರಿಸುವ ಸಮೀಕರಣ ಬರೆದು, ಅದು ಏಕೆ ಸುಮಾರು {s} s ಗರಿಷ್ಠ ಶ್ರಮಕ್ಕೆ ಮಾತ್ರ ಸಾಕು ಎಂದು ವಿವರಿಸಿ.",
  "q4.mito":"ಯಾವ ತಂತು ಬಗೆಯಲ್ಲಿ ಹೆಚ್ಚು ಮೈಟೊಕಾಂಡ್ರಿಯಾ, ಏಕೆ?","q4.myo":"ಯಾವ ತಂತು ಬಗೆಯಲ್ಲಿ ಹೆಚ್ಚು ಮಯೋಗ್ಲೋಬಿನ್, ಅದು ಏನು ಮಾಡುತ್ತದೆ?","q4.gly":"ಯಾವ ತಂತು ಬಗೆ ಹೆಚ್ಚು ಗ್ಲೈಕೋಜೆನ್ ಮತ್ತು ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ ಸಂಗ್ರಹಿಸುತ್ತದೆ?","q4.tire":"ಯಾವ ತಂತು ಬಗೆ ಬೇಗ ಆಯಾಸಗೊಳ್ಳುತ್ತದೆ, ಏಕೆ?",
  "q5.ca":"ತಂತುವಿನೊಳಗೆ Ca²⁺ ಬಿಡುಗಡೆಯಾಗದಿದ್ದರೆ ಸಂಕೋಚನಕ್ಕೆ ಏನಾಗುತ್ತದೆ?","q5.atp":"ಎಟಿಪಿ ಮುಗಿದರೆ ಮಯೋಸಿನ್ ತಲೆಗಳಿಗೆ ಏನಾಗುತ್ತದೆ?",
  "q6":"{c} mm ಉದ್ದದ ಮಯೋಫೈಬ್ರಿಲ್ {a} µm ಸಾರ್ಕೊಮಿಯರ್‌ಗಳಿಂದಾಗಿದೆ. ಎಷ್ಟು ಸಾರ್ಕೊಮಿಯರ್‌ಗಳು, ಪ್ರತಿಯೊಂದೂ {b} µm ಗೆ ಕುಗ್ಗಿದರೆ ಮಯೋಫೈಬ್ರಿಲ್ ಉದ್ದ ಎಷ್ಟು?",
  "s.I":"I ಪಟ್ಟಿ = L − A ಪಟ್ಟಿ","s.H":"H ವಲಯ = L − 2 × ತೆಳು ತಂತು","s.slide":"ತಂತುಗಳು ಜಾರುತ್ತವೆ; A ಪಟ್ಟಿ ಬದಲಾಗದು","s.pcr":"PC\u2060r + AD\u2060P → ಎಟಿಪಿ + Cr","s.store":"ಸ್ನಾಯುವಿನ ಸಣ್ಣ ಸಂಗ್ರಹ ಮುಗಿಯುತ್ತದೆ","s.num":"N = ಉದ್ದ ÷ ಸಾರ್ಕೊಮಿಯರ್ ಉದ್ದ",
  "a.mito":"ನಿಧಾನ ತಂತುಗಳು: ವಾಯುಜೀವಿ ಉಸಿರಾಟ","a.myo":"ನಿಧಾನ ತಂತುಗಳು: ಮಯೋಗ್ಲೋಬಿನ್ O₂ ಸಂಗ್ರಹಿಸುತ್ತದೆ","a.gly":"ವೇಗದ ತಂತುಗಳು","a.tire":"ವೇಗದ ತಂತುಗಳು: ಅವಾಯುಜೀವಿ, ಲ್ಯಾಕ್ಟೇಟ್ ಸಂಗ್ರಹ","a.ca":"ಟ್ರೋಪೋಮಯೋಸಿನ್ ಆಕ್ಟಿನ್ ಅನ್ನು ಮುಚ್ಚಿಯೇ ಇರುತ್ತದೆ: ಸೇತುವೆ ಇಲ್ಲ, ಸಂಕೋಚನ ಇಲ್ಲ","a.atp":"ತಲೆಗಳು ಬಿಡಲಾರವು: ಸ್ನಾಯು ಬಿಗಿಯಾಗುತ್ತದೆ",
  "c.Z":"Z ರೇಖೆ","c.M":"M ರೇಖೆ","c.A":"A ಪಟ್ಟಿ","c.I":"I ಪಟ್ಟಿ","c.H":"H ವಲಯ","c.actin":"ಆಕ್ಟಿನ್","c.myosin":"ಮಯೋಸಿನ್","c.trop":"ಟ್ರೋಪೋಮಯೋಸಿನ್","c.lt":"ಸಾರ್ಕೊಮಿಯರ್ ಉದ್ದದೊಂದಿಗೆ ಬಲ","c.slow":"ನಿಧಾನ ತಂತು","c.fast":"ವೇಗದ ತಂತು","c.biceps":"ದ್ವಿಶಿರ","c.triceps":"ತ್ರಿಶಿರ","c.agon":"ಕರ್ತೃ","c.anta":"ವಿರೋಧಿ","c.tendon":"ಸ್ನಾಯುರಜ್ಜು","c.time":"ಸಮಯ / s",
  "c.ssarc":"ತಂತುಗಳು ಜಾರುತ್ತವೆ; ಸಾರ್ಕೊಮಿಯರ್ ಕುಗ್ಗುತ್ತದೆ, ತಂತುಗಳಲ್ಲ","c.sxb":"Ca²⁺ ಸ್ಥಾನ ತೆರೆಯುತ್ತದೆ; ಎಟಿಪಿ ಮಯೋಸಿನ್ ಬಿಡಿಸಿ ಸಿದ್ಧಗೊಳಿಸುತ್ತದೆ","c.sfib":"ಸೆಕೆಂಡ್: ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್ · ನಿಮಿಷ: ಗ್ಲೈಕಾಲಿಸಿಸ್ · ಗಂಟೆ: ವಾಯುಜೀವಿ","c.sant":"ಸ್ನಾಯುಗಳು ಎಳೆಯುತ್ತವೆ ಮಾತ್ರ: ಒಂದು ಸಂಕುಚಿಸಿದರೆ ಜೊತೆ ಸಡಿಲ"
 }
};
TB.topic({
id:ID, subj:'bio', ord:67.5, short:"Ca²⁺ + ATP → ⇆",
hint:[],
route:[{re:'tropomyosin|troponin|phosphocreatine|creatine phosphate|slow[- ]twitch|fast[- ]twitch|h[- ]zone|i[- ]band|a[- ]band|z[- ]line|cross-bridge cycle|antagonistic (pair|muscle)|sarcoplasmic|rigor mortis|tropomiosina|troponina|fosfocreatina|contracci[oó]n lenta|contracci[oó]n r[aá]pida|par antagonista|banda i|zona h', s:22},{kw:'mbx', s:22}],
formula:'I = L − 1.6 µm · H = L − 2.0 µm · PC\u2060r + AD\u2060P → ATP + Cr',
params:{ md:{l:'p.md',choice:MODES}, L:{l:'p.L',u:'µm',min:1.6,max:3.6,step:0.01}, ca:{l:'p.ca',u:'µM',min:0,max:10,step:0.1}, t:{l:'p.t',u:'s',min:1,max:600,step:1}, ang:{l:'p.ang',u:'°',min:30,max:180,step:1,kind:'angle'} },
examples:[
  {id:'micro',set:{md:MODES[0],L:2.2,ca:5,t:10,ang:90}},
  {id:'stretch',set:{md:MODES[0],L:3.0,ca:5,t:10,ang:90}},
  {id:'lift',set:{md:MODES[1],L:2.2,ca:3,t:10,ang:90}},
  {id:'sprint',set:{md:MODES[2],L:2.2,ca:5,t:10,ang:90}},
  {id:'marathon',set:{md:MODES[2],L:2.2,ca:5,t:600,ang:90}},
  {id:'arm',set:{md:MODES[3],L:2.2,ca:5,t:10,ang:60}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.md'),tx('mode.'+r.md)]];
  if(r.md==='sarc') v.push([tx('p.L'),fmt(r.L)+' µm'],[tx('v.A'),'1.6 µm'],[tx('v.I'),fmt(r.I)+' µm'],[tx('v.H'),fmt(r.Hz)+' µm'],[tx('v.f'),fmt(r.f*100,0)+' %']);
  else if(r.md==='xb') v.push([tx('p.ca'),fmt(r.ca)+' µM'],[tx('v.occ'),fmt(r.occ*100,0)+' %'],[tx('v.act'),fmt(r.act*100,0)+' %']);
  else if(r.md==='fib') v.push([tx('p.t'),fmt(r.t)+' s'],[tx('v.src'),tx('src.'+r.src)],[tx('v.pcr'),fmt(r.pcr,0)+' %'],[tx('v.fib'),tx(r.fast?'fib.fast':'fib.slow')]);
  else v.push([tx('p.ang'),fmt(r.ang)+'°'],[tx('v.state'),tx(r.ang<175?'st.flex':'st.ext')],[tx('v.bic'),fmt(r.bic,1)+' %']);
  return v; },
simple(p,r,ex){ const out=[], m=r.md, own={micro:'sarc',stretch:'sarc',lift:'xb',sprint:'fib',marathon:'fib',arm:'ant'}[ex.id]===m;
  if(m==='sarc'){ const L=fmt(r.L);
    out.push((own&&ex.id==='stretch'?'A muscle is stretched a long way.':'Under an electron microscope, muscle shows stripes.')+` One repeating unit, the <b>sarcomere</b> (from one Z line to the next), is ${L} µm long (µm: a thousandth of a millimetre).`);
    out.push('Muscles shorten by <b>sliding</b>: thin actin threads slide over thick myosin threads, like the fingers of two hands sliding together. The threads themselves never get shorter.');
    out.push(`The myosin part (A band) is always 1.6 µm. Light part (I band): ${L} − 1.6 = ${fmt(r.I)} µm. ${r.Hz<=0?'Middle gap (H zone): 0 µm, because the thin threads meet in the middle.':`Middle gap (H zone): ${L} − 2 = ${fmt(r.Hz)} µm.`}`);
    out.push(`Force: <b>${fmt(r.f*100,0)} %</b> of the most it can pull. `+(r.L>2.25?'It is stretched, so fewer myosin heads reach the actin.':r.L<2?'It is squashed, so the threads crowd each other.':'This is the best overlap.'));
    out.push('Try it: drag the sarcomere length slider and watch the red dot on the force graph and the bands change.'); }
  else if(m==='xb'){ out.push(`${own?'Lifting a bag: a':'A'} nerve signal releases calcium (Ca²⁺) inside a muscle fibre: ${fmt(r.ca)} µM (micromolar: a tiny amount).`);
    out.push('Myosin heads are like oars that grab the actin rope and pull. <b>Calcium</b> uncovers the grab spots; <b>ATP</b> (an energy packet) lets each head let go and swing back for the next pull.');
    out.push(r.ca===0?'With 0 calcium every spot stays covered: <b>no heads can pull</b>, so the muscle stays relaxed.':`At ${fmt(r.ca)} µM, <b>${fmt(r.occ*100,0)} %</b> of the grab spots are uncovered.`);
    if(r.ca>0) out.push(`At this length the overlap allows ${fmt(r.f*100,0)} % of heads to reach, so ${fmt(r.occ*100,0)} % × ${fmt(r.f*100,0)} % ≈ <b>${fmt(r.act*100,0)} %</b> of heads are pulling.`);
    out.push('Without ATP the heads cannot let go, and the muscle locks stiff.');
    out.push('Try it: drag the Ca²⁺ slider to 0 and watch the green "binding sites uncovered" number drop.'); }
  else if(m==='fib'){ const S={atp:'ATP already stored in the muscle',pcr:'phosphocreatine (a quick store that refills ATP)',gly:'sugar broken down without oxygen (makes lactate)',aer:'sugar broken down with oxygen'};
    out.push((own?(ex.id==='marathon'?'A marathon runner is':'A sprinter is'):'A runner is')+` ${fmt(r.t)} s (seconds) into exercise.`);
    out.push('Muscles run on <b>ATP</b> (energy packets) but store only a few seconds of it. Then they refill it from faster to slower sources: phosphocreatine (seconds), sugar without oxygen (minutes), sugar with oxygen (hours).');
    out.push(`At ${fmt(r.t)} s the main source is <b>${S[r.src]}</b>. Phosphocreatine left: ${fmt(r.pcr,0)} %.`);
    out.push(r.fast?'Mostly <b>fast fibres</b> are working: powerful, but they tire quickly.':'Mostly <b>slow fibres</b> are working: they use oxygen and keep going for hours.');
    out.push('Try it: drag the time slider and watch the red label switch to the next energy source.'); }
  else { const st=r.ang<175;
    out.push(r.ang>=180?'The arm hangs straight: the elbow angle is 180°.':`${own?'Lifting a book: the':'The'} elbow is bent to ${fmt(r.ang)}° (180° means the arm is straight).`);
    out.push('Muscles can only <b>pull</b>, never push. So they work in pairs: the biceps (front of the arm) bends it, the triceps (back) straightens it.');
    out.push(st?`Here the <b>biceps contracts</b> (the worker, called the agonist) and the triceps relaxes (the antagonist). The biceps is about ${fmt(r.bic,1)} % shorter than with a straight arm.`:'The arm is straight: the <b>triceps contracts</b> and the biceps relaxes.');
    out.push('Tendons tie each muscle to the bone; the elbow joint is the pivot.');
    out.push(st?'Try it: drag the elbow angle to 180° and watch the biceps and triceps labels swap agonist and antagonist.':'Try it: drag the elbow angle down to 30° and watch the biceps and triceps labels swap agonist and antagonist.'); }
  return out; },
talk(p,r,ex){ const o={L:fmt(r.L),A:'1.6',I:fmt(r.I),H:fmt(r.Hz),f:fmt(r.f*100,0),ca:fmt(r.ca),occ:fmt(r.occ*100,0),act:fmt(r.act*100,0),t:fmt(r.t),src:tx('src.'+r.src),pcr:fmt(r.pcr,0),fib:tx(r.fast?'fib.fast':'fib.slow'),ang:fmt(r.ang),st:tx(r.ang<175?'st.flex':'st.ext'),b:fmt(r.bic,1)};
  const m=r.md; return [tx(m+'1',o),tx(m+'2'),tx('ask.'+m),tx('x.'+ex.id),tx('rig')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, done=t>=999, ink=THEME.ink;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15);
  if(m==='sarc'){
    // sarcomere drawn to scale; it pulses slightly shorter and back to show sliding
    const k=done?0:0.08*(0.5-0.5*Math.cos(t*2)), L=Math.max(1.6,r.L-k), s=150, cx=316, y0=110, y1=330, zL=cx-L/2*s, zR=cx+L/2*s;
    c.fillStyle='rgba(255,213,79,0.12)'; c.fillRect(cx-AB/2*s,y0,AB*s,y1-y0);
    c.strokeStyle='#8d6e63'; c.lineWidth=6; [zL,zR].forEach(x=>{ c.beginPath(); c.moveTo(x,y0-10); c.lineTo(x,y1+10); c.stroke(); });
    for(let i=0;i<5;i++){ const y=y0+20+i*48; c.strokeStyle='#ef9a9a'; c.lineWidth=4; c.beginPath(); c.moveTo(zL,y); c.lineTo(zL+TH*s,y); c.moveTo(zR,y); c.lineTo(zR-TH*s,y); c.stroke();
      if(i<4){ const ym=y+24; c.strokeStyle='#7e57c2'; c.lineWidth=9; c.beginPath(); c.moveTo(cx-AB/2*s,ym); c.lineTo(cx+AB/2*s,ym); c.stroke(); c.strokeStyle='#b39ddb'; c.lineWidth=2;
        for(let h=-7;h<=7;h++){ if(Math.abs(h)<1) continue; const x=cx+h*AB/2*s/7.5, d=h<0?-1:1, wig=done?0:3*Math.sin(t*6+h); c.beginPath(); c.moveTo(x,ym-4); c.lineTo(x+d*6+wig,ym-14); c.moveTo(x,ym+4); c.lineTo(x+d*6+wig,ym+14); c.stroke(); } } }
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(cx,y0); c.lineTo(cx,y1); c.stroke();
    const br=(x1,x2,y,txt,col)=>{ if(x2-x1<2){ label(c,txt+' 0',(x1+x2)/2,y,col,12); return; } c.strokeStyle=col; c.lineWidth=2; c.beginPath(); c.moveTo(x1,y); c.lineTo(x2,y); c.moveTo(x1,y-6); c.lineTo(x1,y+6); c.moveTo(x2,y-6); c.lineTo(x2,y+6); c.stroke(); label(c,txt,(x1+x2)/2,y-14,col,12); };
    br(cx-AB/2*s,cx+AB/2*s,y1+40,tx('c.A')+' 1.6 µm',THEME.gold); br(zR-(L-AB)/2*s,zR,y0-30,tx('c.I'),THEME.vel); br(cx-Math.max(0,L-2*TH)/2*s,cx+Math.max(0,L-2*TH)/2*s,y0-30,tx('c.H'),THEME.force);
    label(c,tx('c.Z'),zL,y1+68,THEME.muted,11); label(c,tx('c.M'),cx,y1+68,THEME.muted,11); label(c,tx('c.actin'),zL+50,y0+8,'#ef9a9a',11); label(c,tx('c.myosin'),cx+80,y0+44,'#b39ddb',11);
    // length–tension curve
    const gx=660, gy=380, gw=260, gh=230, X=l=>gx+gw*(l-1.6)/2, Y=f=>gy-gh*f; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let l=1.6;l<=3.6;l+=0.02){ if(l===1.6) c.moveTo(X(l),Y(force(l))); else c.lineTo(X(l),Y(force(l))); } c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.L),Y(r.f),7,0,7); c.fill(); label(c,tx('c.lt'),788,110,ink,11); label(c,'1.6',gx,gy+16,THEME.muted,11); label(c,'3.6 µm',gx+gw,gy+16,THEME.muted,11); label(c,fmt(r.f*100,0)+' %',clamp(X(r.L),690,900),Y(r.f)-20,THEME.force,12);
  } else if(m==='xb'){
    // close-up: actin with binding sites, tropomyosin moved by Ca²⁺, one myosin head cycling
    const ay=150, my=290; c.fillStyle='#ef9a9a'; for(let i=0;i<14;i++){ c.beginPath(); c.arc(60+i*38,ay,16,0,7); c.fill(); }
    const open=r.occ, nOpen=Math.round(open*7); for(let i=0;i<7;i++){ c.fillStyle=i<nOpen?THEME.good:'rgba(120,120,120,0.6)'; c.beginPath(); c.arc(98+i*76,ay+18,6,0,7); c.fill(); }
    c.strokeStyle='#5d4037'; c.lineWidth=7; c.beginPath(); c.moveTo(40,ay+8+open*-22); c.lineTo(580,ay+8+open*-22); c.stroke(); label(c,tx('c.trop'),120,ay-50,'#bcaaa4',11); label(c,tx('c.actin'),520,ay-36,'#ef9a9a',11);
    c.fillStyle='#7e57c2'; rr(c,40,my,540,30,10); c.fill(); label(c,tx('c.myosin'),520,my+50,'#b39ddb',11);
    const stg=done?2:Math.floor((t*0.9)%4)+1, can=r.occ>0.2, hx=250+(stg===2||stg===3?40:0), hy=can&&stg<=2?ay+26:my-60;
    c.strokeStyle='#b39ddb'; c.lineWidth=10; c.lineCap='round'; c.beginPath(); c.moveTo(230,my); c.lineTo(hx,hy); c.stroke(); c.lineCap='butt'; c.fillStyle='#d1c4e9'; c.beginPath(); c.arc(hx,hy,14,0,7); c.fill();
    if(stg===3||stg===4){ label(c,'ATP',hx+40,hy,THEME.gold,12); } else if(stg===2) label(c,'AD\u2060P + Pᵢ',hx+50,hy+30,THEME.gold,12);
    if(stg===2&&can) arrow(c,320,ay-20,380,ay-20,THEME.force,null,4);
    label(c,'Ca²⁺ '+fmt(r.ca)+' µM',150,ay+60,THEME.vel,13);
    for(let i=1;i<=4;i++) label(c,tx('xb.'+i),788,96+i*50,i===stg?THEME.gold:THEME.muted,11);
    label(c,tx('v.occ')+' '+fmt(r.occ*100,0)+' %',788,380,THEME.good,12);
  } else if(m==='fib'){
    // two fibres and the energy systems over time
    const fx=60, fy=70; c.fillStyle='#c62828'; rr(c,fx,fy,240,60,24); c.fill(); for(let i=0;i<10;i++){ c.fillStyle='#ffab91'; c.beginPath(); c.ellipse(fx+20+i*22,fy+30+((i%2)?10:-10),6,4,0,0,7); c.fill(); }
    label(c,tx('c.slow')+' 🐢',fx+120,fy-16,r.fast?THEME.muted:THEME.gold,13);
    c.fillStyle='#ffcdd2'; rr(c,fx+290,fy,240,60,24); c.fill(); for(let i=0;i<14;i++){ c.fillStyle='#e0e0e0'; c.beginPath(); c.arc(fx+310+i*15,fy+30+((i%2)?12:-12),4,0,7); c.fill(); }
    label(c,tx('c.fast')+' 🐇',fx+410,fy-16,r.fast?THEME.gold:THEME.muted,13);
    const gx=60, gy=390, gw=520, gh=210, X=s=>gx+gw*Math.log10(s)/Math.log10(600), Y=f=>gy-gh*f;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    const sys=[['atp',s=>Math.max(0,1-s/3),'#ffd54f'],['pcr',s=>Math.max(0,1-s/12),'#4fc3f7'],['gly',s=>s<5?s/5*0.4:s<90?0.4+0.5*Math.min(1,(s-5)/20):Math.max(0.15,0.9-(s-90)/300),'#ff8a65'],['aer',s=>Math.min(1,0.05+s/200),'#81c784']];
    sys.forEach(([k,fn,col],j)=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let s=1;s<=600;s*=1.05){ const y=Y(clamp(fn(s),0,1)); if(s===1) c.moveTo(X(s),y); else c.lineTo(X(s),y); } c.stroke(); label(c,tx('src.'+k),788,120+j*40,col,11); });
    [1,10,60,600].forEach(s=>label(c,String(s),X(s),gy+16,THEME.muted,11)); label(c,tx('c.time'),gx+gw/2,gy+34,ink,11);
    const mk=done?r.t:Math.min(r.t,Math.pow(600,(t%5)/5)); c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(Math.max(1,mk)),gy); c.lineTo(X(Math.max(1,mk)),gy-gh); c.stroke(); c.setLineDash([]);
    label(c,'PC\u2060r '+fmt(r.pcr,0)+' %',788,300,THEME.vel,13); label(c,tx('src.'+r.src),788,340,THEME.force,12);
  } else {
    // arm: upper arm fixed, forearm rotates at the elbow; biceps bulges as it contracts
    const sx=200, sy=90, ex2=200, ey=300, wob=done?0:0.04*Math.sin(t*2), th=(r.ang-90)*Math.PI/180+wob, fx=ex2+Math.cos(th)*220, fy=ey+Math.sin(th)*220;
    c.strokeStyle='#ffe0b2'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(sx,sy); c.lineTo(ex2,ey); c.lineTo(fx,fy); c.stroke(); c.lineCap='butt';
    c.fillStyle='#ffe0b2'; c.beginPath(); c.arc(fx,fy,16,0,7); c.fill();
    const bulge=10+r.bic*1.2, ins=[ex2+Math.cos(th)*40,ey+Math.sin(th)*40];
    c.fillStyle=r.ang<175?'#e53935':'#ef9a9a'; c.beginPath(); c.moveTo(sx+12,sy+20); c.quadraticCurveTo(sx+30+bulge,(sy+ey)/2,ins[0],ins[1]); c.lineTo(ins[0]-6,ins[1]+4); c.quadraticCurveTo(sx+14+bulge*0.5,(sy+ey)/2,sx+4,sy+20); c.fill();
    c.fillStyle=r.ang<175?'#ef9a9a':'#e53935'; c.beginPath(); c.moveTo(sx-10,sy+20); c.quadraticCurveTo(sx-34,(sy+ey)/2,ex2-16,ey+8); c.lineTo(ex2-6,ey+6); c.quadraticCurveTo(sx-20,(sy+ey)/2,sx-2,sy+20); c.fill();
    label(c,tx('c.biceps')+' · '+tx(r.ang<175?'c.agon':'c.anta'),sx+150,sy+60,'#ef5350',13); label(c,tx('c.triceps')+' · '+tx(r.ang<175?'c.anta':'c.agon'),sx-60,sy+140,'#f48fb1',13);
    label(c,fmt(r.ang)+'°',ex2+40,ey+30,THEME.gold,14); label(c,tx('c.tendon'),ins[0]+50,ins[1]+20,THEME.muted,11);
    label(c,tx(r.ang<175?'st.flex':'st.ext'),788,150,ink,11); label(c,tx('v.bic')+' '+fmt(r.bic,1)+' %',788,220,THEME.gold,13);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'+m),480,486,900);
},
problems(p,r,ex){ const m=r.md, cur={from:true};
  if(m==='sarc'){ cur.q=tx('q1sarc',{L:fmt(r.L)}); cur.steps=[tx('s.I')+' = '+fmt(r.L)+' − 1.6 = '+fmt(r.I)+' µm',tx('s.H')+' = '+fmt(r.L)+' − 2.0 = '+fmt(r.L-2)+' → '+fmt(r.Hz)+' µm']; cur.ans='I = '+fmt(r.I)+' µm, H = '+fmt(r.Hz)+' µm'; }
  else if(m==='xb'){ cur.q=tx('q1xb',{ca:fmt(r.ca)}); cur.steps=[tx('xb2'),fmt(r.occ*100,0)+' %']; cur.ans=fmt(r.occ*100,0)+' % · '+tx('xb.2'); }
  else if(m==='fib'){ cur.q=tx('q1fib',{t:fmt(r.t)}); cur.steps=[fmt(r.t)+' s → '+tx('src.'+r.src),'PC\u2060r: '+fmt(r.pcr,0)+' %']; cur.ans=tx('src.'+r.src)+'; '+tx(r.fast?'fib.fast':'fib.slow'); }
  else { cur.q=tx('q1ant',{ang:fmt(r.ang)}); cur.steps=[fmt(r.ang)+'° < 180° → '+tx('c.agon')+': '+tx(r.ang<175?'c.biceps':'c.triceps'),tx('c.anta')+': '+tx(r.ang<175?'c.triceps':'c.biceps')]; cur.ans=tx(r.ang<175?'st.flex':'st.ext'); }
  const [a2,b2]=pick([[2.4,2.0],[2.6,2.2],[3.0,2.4],[2.2,1.8]]), d2=a2-b2;
  const q2={q:tx('q2',{a:a2,b:b2}),steps:[tx('s.slide'),'Δ = '+a2+' − '+b2+' = '+fmt(d2)+' µm'],ans:'A: 0 · I: −'+fmt(d2)+' µm · H: −'+fmt(Math.min(d2,Math.max(0,a2-2)))+' µm'};
  const s3=pick([8,10,12]);
  const q3={q:tx('q3',{s:s3}),steps:[tx('s.pcr'),tx('s.store')],ans:tx('s.pcr')};
  const k4=pick(['mito','myo','gly','tire']);
  const q4={q:tx('q4.'+k4),steps:[tx('fib2'),tx('a.'+k4)],ans:tx('a.'+k4)};
  const k5=pick(['ca','atp']);
  const q5={q:tx('q5.'+k5),steps:[tx('xb2'),tx('a.'+k5)],ans:tx('a.'+k5)};
  const [c6,a6,b6]=pick([[10,2.5,2.0],[5,2.5,2.2],[20,2.0,1.8],[8,2.4,2.0]]), N6=c6*1000/a6;
  const q6={q:tx('q6',{c:c6,a:a6,b:b6}),steps:[tx('s.num')+' = '+c6*1000+' µm ÷ '+a6+' = '+fmt(N6,0),fmt(N6,0)+' × '+b6+' µm'],ans:'N = '+fmt(N6,0)+', '+fmt(N6*b6/1000,2)+' mm'};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const mk=['ant','fib','xb','sarc'].find(k=>has(q,KW['m'+k])), md=mk?MK.indexOf(mk):-1; if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const used=m=>{ const i=m.index-1, L=m[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<=i+L) n.kind='used'; }); };
  let mm;
  if((mm=/(\d+(?:\.\d+)?)\s*(µm|μm|um|micromet|माइक्रोमीटर|మైక్రోమీటర్|மைக்ரோமீட்டர்|ಮೈಕ್ರೋಮೀಟರ್)(?![a-z])/.exec(q))){ setP('L',+mm[1]); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(µm|μm|um)\s*(ca|of ca)/.exec(q))||(mm=/(\d+(?:\.\d+)?)\s*(µM|μM)/.exec(x.raw))){ setP('ca',+mm[1]); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(s|sec|seconds?|segundos?|सेकंड|సెకన|வினாடி|ಸೆಕೆಂಡ)(?![a-z])/.exec(q))){ setP('t',+mm[1]); used(mm); }
  else if((mm=/(\d+(?:\.\d+)?)\s*(min|minutes?|minutos?|मिनट|నిమిష|நிமிட|ನಿಮಿಷ)/.exec(q))){ setP('t',+mm[1]*60,tx('p.t')+' = '+fmt(+mm[1]*60)+' s'); used(mm); }
  const an=x.byKind('angle')[0]; if(an){ setP('ang',an.v); an.kind='used'; } },
tests:[
  ["en","sarcomere under the electron microscope: A band, I band and H zone at 2.2 µm","micro",{"md":"Z | A | Z","L":2.2}],
  ["en","over-stretched muscle: sarcomere at 3 µm, H zone and less overlap","stretch",{"md":"Z | A | Z","L":3}],
  ["en","lifting a weight: calcium ions move tropomyosin, ATP in the cross-bridge cycle","lift",{"md":"⚡ Ca²⁺ + ATP"}],
  ["en","100 m sprint: phosphocreatine and fast-twitch fibres after 10 s","sprint",{"md":"🐢 · 🐇","t":10}],
  ["en","marathon runner: slow-twitch fibres, aerobic respiration after 10 minutes","marathon",{"md":"🐢 · 🐇","t":600}],
  ["en","biceps and triceps as an antagonistic pair, elbow at 60°","arm",{"md":"💪 ↔","ang":60}],
  ["es","bíceps y tríceps: par antagonista, codo a 60°","arm",{"ang":60}],
  ["es","esprint de 100 m: fosfocreatina y fibras de contracción rápida","sprint",{"md":"🐢 · 🐇"}],
  ["hi","इलेक्ट्रॉन सूक्ष्मदर्शी में सार्कोमियर: H क्षेत्र और I पट्टी","micro",{"md":"Z | A | Z"}],
  ["hi","ट्रोपोमायोसिन और एटीपी: अनुप्रस्थ सेतु चक्र, भार उठाना","lift",{"md":"⚡ Ca²⁺ + ATP"}],
  ["te","100 m పరుగు: ఫాస్ఫోక్రియాటిన్, వేగ తంతువులు","sprint",{"md":"🐢 · 🐇"}],
  ["te","ద్విశిరస్కం, త్రిశిరస్కం వ్యతిరేక జంట","arm",{"md":"💪 ↔"}],
  ["ta","மாரத்தான்: மெது இழைகள், காற்றுச் சுவாசம்","marathon",{"md":"🐢 · 🐇"}],
  ["ta","அதிகம் நீட்டிய தசை: சார்கோமியர் H மண்டலம்","stretch",{"md":"Z | A | Z"}],
  ["kn","ಭಾರ ಎತ್ತುವುದು: ಟ್ರೋಪೋಮಯೋಸಿನ್, ಎಟಿಪಿ ಅಡ್ಡ ಸೇತುವೆ ಚಕ್ರ","lift",{"md":"⚡ Ca²⁺ + ATP"}],
  ["kn","ಎಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಸಾರ್ಕೊಮಿಯರ್ ಪಟ್ಟಿಗಳು","micro",{"md":"Z | A | Z"}]
],
i18n:I18N,
kw:{
  en:{law:["tropomyosin","troponin","phosphocreatine","creatine phosphate","slow-twitch","fast-twitch","h zone","i band","a band","z line","cross-bridge cycle","antagonistic pair","sarcoplasmic reticulum","rigor mortis","muscle fibre types"],
    ex:{micro:["electron microscope","under the microscope","striation"],stretch:["over-stretched","overstretched","less overlap"],lift:["lifting a weight","calcium ions","tropomyosin"],sprint:["100 m sprint","fast-twitch","phosphocreatine"],marathon:["marathon","slow-twitch"],arm:["biceps and triceps","antagonistic pair","elbow at"]},
    mbx:["tropomyosin","troponin","phosphocreatine","creatine phosphate","slow-twitch","fast-twitch","h zone","i band","antagonistic pair","cross-bridge cycle","sarcoplasmic","rigor mortis"],
    msarc:["sarcomere","h zone","i band","a band","z line","electron microscope","over-stretched"],mxb:["tropomyosin","troponin","calcium ion","cross-bridge"],mfib:["phosphocreatine","twitch","sprint","marathon","fibre type"],mant:["antagonistic","biceps and triceps","elbow"]},
  es:{law:["tropomiosina","troponina","fosfocreatina","contracción lenta","contracción rápida","zona h","banda i","banda a","línea z","ciclo de los puentes cruzados","par antagonista","retículo sarcoplásmico","rigor mortis"],
    ex:{micro:["microscopio electrónico","estrías"],stretch:["demasiado estirado","estirado"],lift:["levantar peso","iones de calcio","tropomiosina"],sprint:["esprint","contracción rápida"],marathon:["maratón","contracción lenta"],arm:["bíceps y tríceps","par antagonista","codo a"]},
    mbx:["tropomiosina","troponina","fosfocreatina","contracción lenta","contracción rápida","par antagonista","zona h","banda i","rigor mortis"],
    msarc:["sarcómero","zona h","banda i","microscopio"],mxb:["tropomiosina","troponina","calcio","puentes cruzados"],mfib:["fosfocreatina","esprint","maratón","fibras"],mant:["antagonista","bíceps","codo"]},
  hi:{law:["ट्रोपोमायोसिन","ट्रोपोनिन","फ़ॉस्फ़ोक्रिएटिन","मंद तंतु","तीव्र तंतु","H क्षेत्र","I पट्टी","A पट्टी","Z रेखा","अनुप्रस्थ सेतु","प्रतिपक्षी युग्म","मृत्यु-कठोरता"],
    ex:{micro:["इलेक्ट्रॉन सूक्ष्मदर्शी"],stretch:["अधिक खिंची"],lift:["भार उठाना","ट्रोपोमायोसिन"],sprint:["100 m दौड़","फ़ॉस्फ़ोक्रिएटिन"],marathon:["मैराथन","मंद तंतु"],arm:["द्विशिर","त्रिशिर","प्रतिपक्षी युग्म"]},
    mbx:["ट्रोपोमायोसिन","ट्रोपोनिन","फ़ॉस्फ़ोक्रिएटिन","मंद तंतु","तीव्र तंतु","प्रतिपक्षी युग्म","अनुप्रस्थ सेतु","सार्कोमियर"],
    msarc:["सार्कोमियर","H क्षेत्र","I पट्टी"],mxb:["ट्रोपोमायोसिन","अनुप्रस्थ सेतु"],mfib:["फ़ॉस्फ़ोक्रिएटिन","मैराथन","तंतु प्रकार"],mant:["प्रतिपक्षी","द्विशिर"]},
  te:{law:["ట్రోపోమయోసిన్","ట్రోపోనిన్","ఫాస్ఫోక్రియాటిన్","నెమ్మది తంతువు","వేగ తంతువు","H మండల","I పట్టీ","A పట్టీ","Z రేఖ","అడ్డ వంతెన","వ్యతిరేక జంట","మరణ బిగుసు"],
    ex:{micro:["ఎలక్ట్రాన్ సూక్ష్మదర్శిని"],stretch:["అతిగా సాగిన"],lift:["బరువు ఎత్తడ","ట్రోపోమయోసిన్"],sprint:["100 m పరుగు","ఫాస్ఫోక్రియాటిన్"],marathon:["మారథాన్","నెమ్మది తంతువు"],arm:["ద్విశిరస్క","త్రిశిరస్క","వ్యతిరేక జంట"]},
    mbx:["ట్రోపోమయోసిన్","ట్రోపోనిన్","ఫాస్ఫోక్రియాటిన్","నెమ్మది తంతువు","వేగ తంతువు","వ్యతిరేక జంట","అడ్డ వంతెన","సార్కోమియర్"],
    msarc:["సార్కోమియర్","H మండల","I పట్టీ"],mxb:["ట్రోపోమయోసిన్","అడ్డ వంతెన"],mfib:["ఫాస్ఫోక్రియాటిన్","మారథాన్","తంతువు రకా"],mant:["వ్యతిరేక","ద్విశిరస్క"]},
  ta:{law:["டிரோபோமையோசின்","டிரோபோனின்","பாஸ்போகிரியேட்டின்","மெது இழை","விரைவு இழை","H மண்டல","I பட்டை","A பட்டை","Z கோடு","குறுக்குப் பால","எதிரியக்க இணை","மரண விறைப்பு"],
    ex:{micro:["எலக்ட்ரான் நுண்ணோக்கி"],stretch:["அதிகம் நீட்டிய"],lift:["எடை தூக்கு","டிரோபோமையோசின்"],sprint:["100 m விரைவோட்ட","பாஸ்போகிரியேட்டின்"],marathon:["மாரத்தான்","மெது இழை"],arm:["இருதலை","முத்தலை","எதிரியக்க இணை"]},
    mbx:["டிரோபோமையோசின்","டிரோபோனின்","பாஸ்போகிரியேட்டின்","மெது இழை","விரைவு இழை","எதிரியக்க இணை","குறுக்குப் பால","சார்கோமியர்"],
    msarc:["சார்கோமியர்","H மண்டல","I பட்டை"],mxb:["டிரோபோமையோசின்","குறுக்குப் பால"],mfib:["பாஸ்போகிரியேட்டின்","மாரத்தான்","இழை வகை"],mant:["எதிரியக்க","இருதலை"]},
  kn:{law:["ಟ್ರೋಪೋಮಯೋಸಿನ್","ಟ್ರೋಪೋನಿನ್","ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್","ನಿಧಾನ ತಂತು","ವೇಗದ ತಂತು","H ವಲಯ","I ಪಟ್ಟಿ","A ಪಟ್ಟಿ","Z ರೇಖೆ","ಅಡ್ಡ ಸೇತುವೆ","ವಿರೋಧಿ ಜೋಡಿ","ಮರಣ ಬಿಗಿತ"],
    ex:{micro:["ಎಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ"],stretch:["ಅತಿಯಾಗಿ ಹಿಗ್ಗಿದ"],lift:["ಭಾರ ಎತ್ತುವ","ಟ್ರೋಪೋಮಯೋಸಿನ್"],sprint:["100 m ಓಟ","ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್"],marathon:["ಮ್ಯಾರಥಾನ್","ನಿಧಾನ ತಂತು"],arm:["ದ್ವಿಶಿರ","ತ್ರಿಶಿರ","ವಿರೋಧಿ ಜೋಡಿ"]},
    mbx:["ಟ್ರೋಪೋಮಯೋಸಿನ್","ಟ್ರೋಪೋನಿನ್","ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್","ನಿಧಾನ ತಂತು","ವೇಗದ ತಂತು","ವಿರೋಧಿ ಜೋಡಿ","ಅಡ್ಡ ಸೇತುವೆ","ಸಾರ್ಕೊಮಿಯರ್"],
    msarc:["ಸಾರ್ಕೊಮಿಯರ್","H ವಲಯ","I ಪಟ್ಟಿ"],mxb:["ಟ್ರೋಪೋಮಯೋಸಿನ್","ಅಡ್ಡ ಸೇತುವೆ"],mfib:["ಫಾಸ್ಫೊಕ್ರಿಯಾಟಿನ್","ಮ್ಯಾರಥಾನ್","ತಂತು ಬಗೆ"],mant:["ವಿರೋಧಿ","ದ್ವಿಶಿರ"]}
}
});
})(window.TB);
