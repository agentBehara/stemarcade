// Alcohols, Phenols & Ethers (the –OH group, acidity order) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='alcohols', tx=TB.tr(ID);
const J='⁠'; // word joiner: keeps formulas like Na⁠OH from reading as an English word
// 2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂ (every O–H) · Ar–OH + NaOH → Ar–O⁻Na⁺ + H₂O (phenols only) · Lucas ZnCl₂/HCl: R–OH → R–Cl (3° at once, 2° ~5 min, 1° no)
const CMP=['CH₃–OH','C₂H₅–OH','(CH₃)₂CH–OH','(CH₃)₃C–OH','C₆H₅–OH','O₂N–C₆H₄–OH','C₂H₅–O–C₂H₅'];
const CM=[32,46,60,74,94,139,74], PKA=[15.5,15.9,17.1,18,10,7.1,NaN], CLS=['p','p','s','t','ph','ph','e'];
const RG=['Na','Na'+J+'OH','Zn'+J+'Cl₂ + H'+J+'Cl'];
const RL=['CH₃','C₂H₅','(CH₃)₂CH','(CH₃)₃C','C₆H₅','O₂N–C₆H₄','C₂H₅'];
const num=(v,d)=>isFinite(+v)?+v:d;
function info(p){ let ci=CMP.indexOf(p.c); if(ci<0) ci=1; let ri=RG.indexOf(p.r); if(ri<0) ri=0; const m=clamp(num(p.m,4.6),0,1000), M=CM[ci], n=m/M, cls=CLS[ci], oh=cls!=='e';
  let ok=false, res='w.no', h=0, V=0, g=0, Mp=0, sp=0;
  if(ri===0){ ok=oh; h=ok?n/2:0; V=h*22400; res=ok?'w.h2':'w.no'; }
  else if(ri===1){ ok=cls==='ph'; g=ok?n*40:0; res=ok?'w.salt':'w.no'; }
  else { ok=cls==='t'||cls==='s'; sp=cls==='t'?2:cls==='s'?1:0; Mp=M+18.5; g=ok?n*Mp:0; res=cls==='t'?'w.fast':cls==='s'?'w.slow':'w.no'; }
  return {ci,ri,m,M,n,cls,oh,ok,res,h,V,g,Mp,sp,pka:PKA[ci],f:CMP[ci]}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
// ---- deepening D3 (NCERT 12 Ch 7): preparation, dehydration and oxidation, phenol reactions (Reimer–Tiemann, Kolbe), Williamson synthesis and ether cleavage ----
const XJ='⁠', XF=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(XJ));
// alcohol, class, products with [PCC, KMnO₄/H⁺, H₂SO₄ 443 K]
const XA=[['CH₃CH₂–OH',1,['CH₃–CHO','CH₃–COOH','CH₂=CH₂']],['CH₃CH₂CH₂–OH',1,['CH₃CH₂–CHO','CH₃CH₂–COOH','CH₃–CH=CH₂']],
  ['(CH₃)₂CH–OH',2,['CH₃–CO–CH₃','CH₃–CO–CH₃','CH₃–CH=CH₂']],['(CH₃)₃C–OH',3,[null,null,'(CH₃)₂C=CH₂']]];
const XR=['PCC','KMnO₄ / H⁺','H₂SO₄, 443 K'];
const XW=[['CH₃–O–C₂H₅','CH₃–Br','C₂H₅–O⁻Na⁺'],['(CH₃)₃C–O–CH₃','CH₃–Br','(CH₃)₃C–O⁻Na⁺'],['C₆H₅–O–CH₃','CH₃–Br','C₆H₅–O⁻Na⁺'],['C₂H₅–O–C₂H₅','C₂H₅–Br','C₂H₅–O⁻Na⁺']];
function xTalk(p,r,ex){ return [tx('x1'),tx('x2'),tx('x3'),tx('x4')]; }
function xProb(p,r,ex){
  const A=pick(XA), ri=pick([0,1,2]), pr=A[2][ri], why=ri===2?'s5.dh':A[1]===3?'s5.o3':A[1]===2?'s5.o2':ri===0?'s5.o1':'s5.o1s';
  const q5={q:tx('q5',{f:XF(A[0]),r:XF(XR[ri])}),steps:[tx(why),pr?XF(A[0]+' → '+pr):tx('s5.nr')],ans:pr?XF(pr):tx('a5.nr')};
  const m6=pick([0.94,1.88,4.7,9.4]), n6=m6/94;
  const q6={q:tx('q6',{m:m6}),steps:[tx('x.n',{m:m6,n:fmt(n6)}),tx('s6b',{n:fmt(n6),g:fmt(n6*331)})],ans:fmt(n6*331)+' g'};
  const k7=pick(['k','r']), m7=pick([4.7,9.4,18.8,47]), n7=m7/94, M7=k7==='k'?138:122;
  const q7={q:tx('q7.'+k7,{m:m7}),steps:[tx('x.n',{m:m7,n:fmt(n7)}),tx('s7b',{n:fmt(n7),M:M7,g:fmt(n7*M7)})],ans:fmt(n7*M7)+' g'};
  const W=pick(XW);
  const q8={q:tx('q8',{f:XF(W[0])}),steps:[tx('s8a'),XF(W[1]+' + '+W[2]+' → '+W[0]+' + NaBr')],ans:XF(W[1]+' + '+W[2])};
  return [q5,q6,q7,q8];
}
const XI={
 en:{
  "x1":"Making alcohols: hydration of alkenes with dilute acid (Markovnikov), hydroboration–oxidation (anti-Markovnikov), reduction of aldehydes and ketones (H₂/Pd, NaBH₄, LiAlH₄), or a Grignard reagent with a carbonyl compound. Phenol is made from chlorobenzene with NaOH at 623 K and 300 atm, from cumene (air oxidation, acetone forms too), from benzenesulphonic acid, or by warming a diazonium salt with water. Names: propan-2-ol, 2-methylpropan-2-ol, benzene-1,2-diol.",
  "x2":"Dehydration: conc. H₂SO₄ at 443 K turns ethanol into ethene; the ease is 3° > 2° > 1° because the carbocation step is easiest for 3°. Oxidation: a 1° alcohol gives an aldehyde (PCC) and then a carboxylic acid (KMnO₄ or K₂Cr₂O₇ in acid); a 2° alcohol gives a ketone; a 3° alcohol resists oxidation. Hot copper at 573 K turns 1° and 2° alcohols into aldehydes and ketones.",
  "x3":"The –OH group pushes electrons into the ring, so phenol reacts fast at ortho and para positions: bromine water gives a white precipitate of 2,4,6-tribromophenol, dilute HNO₃ gives o- and p-nitrophenol. Reimer–Tiemann: CHCl₃ + NaOH, then acid, puts –CHO at the ortho position (salicylaldehyde). Kolbe: sodium phenoxide + CO₂, then acid, gives salicylic acid, the raw material for aspirin.",
  "x4":"Williamson synthesis: R–X + R′–O⁻Na⁺ → R–O–R′ + NaX. It is SN2, so the halide should be methyl or 1°: a 3° halide eliminates to an alkene instead, and an aryl halide does not react. Ethers are split by hot HI: R–O–R′ + HI → R–OH + R′–I. Anisole gives phenol and CH₃I, because the O–aryl bond does not break.",
  "x.n":"n = {m} ÷ 94 = {n} mol of phenol",
  "q5":"What does {f} give with {r}?",
  "s5.o1":"A 1° alcohol: the mild oxidant PCC stops at the aldehyde.",
  "s5.o1s":"A 1° alcohol: a strong oxidant goes on past the aldehyde to the carboxylic acid.",
  "s5.o2":"A 2° alcohol is oxidised to a ketone; there is no H left on that carbon to oxidise further.",
  "s5.o3":"A 3° alcohol has no H on the C–OH carbon, so it is not oxidised under these conditions.",
  "s5.dh":"Concentrated H₂SO₄ removes a water molecule, so a C=C double bond forms (ease 3° > 2° > 1°).",
  "s5.nr":"No reaction: the solution keeps its colour.",
  "a5.nr":"no reaction",
  "q6":"In a lab demonstration, bromine water is added to {m} g of phenol. What mass of white 2,4,6-tribromophenol (M = 331 g/mol) can form?",
  "s6b":"1 : 1, so {n} mol × 331 g/mol = {g} g",
  "q7.k":"A factory turns {m} g of phenol into salicylic acid by Kolbe's reaction (Na⁠OH, CO₂ at 400 K and 4–7 atm, then acid). What mass of salicylic acid (M = 138 g/mol) can it make at most?",
  "q7.r":"A factory turns {m} g of phenol into salicylaldehyde by the Reimer–Tiemann reaction (CHCl₃ + Na⁠OH, then acid). What mass of salicylaldehyde (M = 122 g/mol) can it make at most?",
  "s7b":"1 mol phenol gives at most 1 mol product: {n} mol × {M} g/mol = {g} g",
  "q8":"Which alkyl halide and which sodium alkoxide would you use to make {f} by the Williamson synthesis?",
  "s8a":"Williamson synthesis is SN2: put the halogen on the methyl or 1° side. A 3° halide would eliminate to an alkene, and an aryl halide does not react."
 },
 es:{
  "x1":"Obtención de alcoholes: hidratación de alquenos con ácido diluido (Markovnikov), hidroboración–oxidación (anti-Markovnikov), reducción de aldehídos y cetonas (H₂/Pd, NaBH₄, LiAlH₄), o un reactivo de Grignard con un compuesto carbonílico. El fenol se obtiene del clorobenceno con NaOH a 623 K y 300 atm, del cumeno (oxidación con aire; también da acetona), del ácido bencenosulfónico o calentando una sal de diazonio con agua. Nombres: propan-2-ol, 2-metilpropan-2-ol, benceno-1,2-diol.",
  "x2":"Deshidratación: H₂SO₄ concentrado a 443 K convierte el etanol en eteno; la facilidad es 3° > 2° > 1° porque el carbocatión 3° se forma más fácil. Oxidación: un alcohol 1° da un aldehído (PCC) y luego un ácido carboxílico (KMnO₄ o K₂Cr₂O₇ en ácido); un alcohol 2° da una cetona; un alcohol 3° resiste la oxidación. El cobre caliente a 573 K convierte los alcoholes 1° y 2° en aldehídos y cetonas.",
  "x3":"El grupo –OH cede electrones al anillo, así que el fenol reacciona rápido en orto y para: el agua de bromo da un precipitado blanco de 2,4,6-tribromofenol y el HNO₃ diluido da o- y p-nitrofenol. Reimer–Tiemann: CHCl₃ + NaOH y luego ácido coloca –CHO en orto (salicilaldehído). Kolbe: fenóxido de sodio + CO₂ y luego ácido da ácido salicílico, materia prima de la aspirina.",
  "x4":"Síntesis de Williamson: R–X + R′–O⁻Na⁺ → R–O–R′ + NaX. Es SN2, así que el haluro debe ser metilo o 1°: un haluro 3° se elimina a alqueno y un haluro de arilo no reacciona. Los éteres se rompen con HI caliente: R–O–R′ + HI → R–OH + R′–I. El anisol da fenol y CH₃I, porque el enlace O–arilo no se rompe.",
  "x.n":"n = {m} ÷ 94 = {n} mol de fenol",
  "q5":"¿Qué da {f} con {r}?",
  "s5.o1":"Alcohol 1°: el oxidante suave PCC se detiene en el aldehído.",
  "s5.o1s":"Alcohol 1°: un oxidante fuerte pasa del aldehído al ácido carboxílico.",
  "s5.o2":"Un alcohol 2° se oxida a cetona; no queda H en ese carbono para seguir oxidando.",
  "s5.o3":"Un alcohol 3° no tiene H en el carbono del C–OH, así que no se oxida en estas condiciones.",
  "s5.dh":"El H₂SO₄ concentrado quita una molécula de agua y se forma un doble enlace C=C (facilidad 3° > 2° > 1°).",
  "s5.nr":"No hay reacción: la disolución conserva su color.",
  "a5.nr":"no hay reacción",
  "q6":"En una demostración de laboratorio se añade agua de bromo a {m} g de fenol. ¿Qué masa de 2,4,6-tribromofenol blanco (M = 331 g/mol) puede formarse?",
  "s6b":"1 : 1: {n} mol × 331 g/mol = {g} g",
  "q7.k":"Una fábrica convierte {m} g de fenol en ácido salicílico por la reacción de Kolbe (Na⁠OH, CO₂ a 400 K y 4–7 atm, luego ácido). ¿Qué masa máxima de ácido salicílico (M = 138 g/mol) obtiene?",
  "q7.r":"Una fábrica convierte {m} g de fenol en salicilaldehído por la reacción de Reimer–Tiemann (CHCl₃ + Na⁠OH, luego ácido). ¿Qué masa máxima de salicilaldehído (M = 122 g/mol) obtiene?",
  "s7b":"1 mol de fenol da como máximo 1 mol de producto: {n} mol × {M} g/mol = {g} g",
  "q8":"¿Qué haluro de alquilo y qué alcóxido de sodio usarías para preparar {f} por la síntesis de Williamson?",
  "s8a":"La síntesis de Williamson es SN2: el halógeno va en el lado metilo o 1°. Un haluro 3° se eliminaría a alqueno y un haluro de arilo no reacciona."
 },
 hi:{
  "x1":"ऐल्कोहॉल बनाना: तनु अम्ल से ऐल्कीनों का जलयोजन (मार्कोनीकॉफ), हाइड्रोबोरॉनन–ऑक्सीकरण (प्रति-मार्कोनीकॉफ), ऐल्डिहाइड व कीटोन का अपचयन (H₂/Pd, NaBH₄, LiAlH₄), या कार्बोनिल यौगिक के साथ ग्रिन्यार अभिकर्मक। फ़ीनॉल: क्लोरोबेंज़ीन से NaOH के साथ 623 K और 300 वायुमंडल पर, क्यूमीन से (वायु ऑक्सीकरण, साथ में ऐसीटोन), बेंज़ीनसल्फ़ोनिक अम्ल से, या डाइऐज़ोनियम लवण को जल के साथ गर्म करके। नाम: प्रोपेन-2-ऑल, 2-मेथिलप्रोपेन-2-ऑल, बेंज़ीन-1,2-डाइऑल।",
  "x2":"निर्जलन: सांद्र H₂SO₄ 443 K पर एथेनॉल को एथीन में बदलता है; सरलता 3° > 2° > 1°, क्योंकि 3° कार्बधनायन सबसे आसानी से बनता है। ऑक्सीकरण: 1° ऐल्कोहॉल से ऐल्डिहाइड (PCC), फिर कार्बोक्सिलिक अम्ल (अम्लीय KMnO₄ या K₂Cr₂O₇); 2° से कीटोन; 3° ऐल्कोहॉल ऑक्सीकृत नहीं होता। 573 K पर गर्म ताँबा 1° और 2° ऐल्कोहॉल को ऐल्डिहाइड व कीटोन में बदलता है।",
  "x3":"–OH समूह वलय में इलेक्ट्रॉन धकेलता है, इसलिए फ़ीनॉल ऑर्थो और पैरा स्थानों पर तेज़ी से अभिक्रिया करता है: ब्रोमीन जल से 2,4,6-ट्राइब्रोमोफ़ीनॉल का सफ़ेद अवक्षेप, तनु HNO₃ से o- और p-नाइट्रोफ़ीनॉल। राइमर–टीमान: CHCl₃ + NaOH, फिर अम्ल, ऑर्थो स्थान पर –CHO लगाता है (सैलिसिलैल्डिहाइड)। कोल्बे: सोडियम फ़ीनॉक्साइड + CO₂, फिर अम्ल से सैलिसिलिक अम्ल, जो ऐस्पिरिन का कच्चा माल है।",
  "x4":"विलियमसन संश्लेषण: R–X + R′–O⁻Na⁺ → R–O–R′ + NaX। यह SN2 है, अतः हैलाइड मेथिल या 1° होना चाहिए: 3° हैलाइड विलोपन से ऐल्कीन देता है और ऐरिल हैलाइड अभिक्रिया नहीं करता। गर्म HI ईथर को तोड़ता है: R–O–R′ + HI → R–OH + R′–I। ऐनिसोल से फ़ीनॉल और CH₃I मिलते हैं, क्योंकि O–ऐरिल आबंध नहीं टूटता।",
  "x.n":"n = {m} ÷ 94 = {n} मोल फ़ीनॉल",
  "q5":"{f} की {r} से अभिक्रिया पर क्या बनता है?",
  "s5.o1":"1° ऐल्कोहॉल: मृदु ऑक्सीकारक PCC ऐल्डिहाइड पर रुक जाता है।",
  "s5.o1s":"1° ऐल्कोहॉल: प्रबल ऑक्सीकारक ऐल्डिहाइड से आगे कार्बोक्सिलिक अम्ल तक ले जाता है।",
  "s5.o2":"2° ऐल्कोहॉल कीटोन में ऑक्सीकृत होता है; उस कार्बन पर आगे ऑक्सीकरण के लिए H नहीं बचता।",
  "s5.o3":"3° ऐल्कोहॉल के C–OH कार्बन पर H नहीं है, इसलिए इन परिस्थितियों में ऑक्सीकरण नहीं होता।",
  "s5.dh":"सांद्र H₂SO₄ एक जल अणु हटाता है, इसलिए C=C द्वि-आबंध बनता है (सरलता 3° > 2° > 1°)।",
  "s5.nr":"कोई अभिक्रिया नहीं: विलयन का रंग वैसा ही रहता है।",
  "a5.nr":"कोई अभिक्रिया नहीं",
  "q6":"प्रयोगशाला प्रदर्शन में {m} g फ़ीनॉल में ब्रोमीन जल मिलाया जाता है। सफ़ेद 2,4,6-ट्राइब्रोमोफ़ीनॉल (M = 331 ग्राम/मोल) कितना बन सकता है?",
  "s6b":"1 : 1, अतः {n} मोल × 331 ग्राम/मोल = {g} g",
  "q7.k":"एक कारखाना कोल्बे अभिक्रिया से {m} g फ़ीनॉल को सैलिसिलिक अम्ल में बदलता है (Na⁠OH, 400 K और 4–7 वायुमंडल पर CO₂, फिर अम्ल)। अधिकतम कितना सैलिसिलिक अम्ल (M = 138 ग्राम/मोल) बनेगा?",
  "q7.r":"एक कारखाना राइमर–टीमान अभिक्रिया से {m} g फ़ीनॉल को सैलिसिलैल्डिहाइड में बदलता है (CHCl₃ + Na⁠OH, फिर अम्ल)। अधिकतम कितना सैलिसिलैल्डिहाइड (M = 122 ग्राम/मोल) बनेगा?",
  "s7b":"1 मोल फ़ीनॉल से अधिकतम 1 मोल उत्पाद: {n} मोल × {M} ग्राम/मोल = {g} g",
  "q8":"विलियमसन संश्लेषण से {f} बनाने के लिए कौन-सा ऐल्किल हैलाइड और कौन-सा सोडियम ऐल्कॉक्साइड लेंगे?",
  "s8a":"विलियमसन संश्लेषण SN2 है: हैलोजन मेथिल या 1° भाग पर रखें। 3° हैलाइड विलोपन से ऐल्कीन देगा और ऐरिल हैलाइड अभिक्रिया नहीं करता।"
 },
 te:{
  "x1":"ఆల్కహాల్‌ల తయారీ: విలీన ఆమ్లంతో ఆల్కీన్‌ల జలయోజనం (మార్కోనికోవ్), హైడ్రోబోరేషన్–ఆక్సీకరణం (వ్యతిరేక మార్కోనికోవ్), ఆల్డిహైడ్‌లు, కీటోన్‌ల క్షయకరణం (H₂/Pd, NaBH₄, LiAlH₄), లేదా కార్బొనిల్ సమ్మేళనంతో గ్రిన్యార్డ్ కారకం. ఫినాల్: క్లోరోబెంజీన్‌ను NaOH తో 623 K, 300 వాతావరణాలు వద్ద, క్యూమీన్ నుండి (గాలితో ఆక్సీకరణం, అసిటోన్ కూడా వస్తుంది), బెంజీన్‌సల్ఫోనిక్ ఆమ్లం నుండి, లేదా డయాజోనియం లవణాన్ని నీటితో వేడిచేసి. పేర్లు: ప్రొపేన్-2-ఆల్, 2-మిథైల్‌ప్రొపేన్-2-ఆల్, బెంజీన్-1,2-డయాల్.",
  "x2":"నిర్జలీకరణం: గాఢ H₂SO₄ 443 K వద్ద ఇథనాల్‌ను ఈథీన్‌గా మారుస్తుంది; సౌలభ్యం 3° > 2° > 1°, ఎందుకంటే 3° కార్బోకాటయాన్ సులభంగా ఏర్పడుతుంది. ఆక్సీకరణం: 1° ఆల్కహాల్ ఆల్డిహైడ్ (PCC), తర్వాత కార్బాక్సిలిక్ ఆమ్లం (ఆమ్ల KMnO₄ లేదా K₂Cr₂O₇) ఇస్తుంది; 2° కీటోన్ ఇస్తుంది; 3° ఆక్సీకరణను నిరోధిస్తుంది. 573 K వద్ద వేడి రాగి 1°, 2° ఆల్కహాల్‌లను ఆల్డిహైడ్, కీటోన్‌లుగా మారుస్తుంది.",
  "x3":"–OH సమూహం వలయంలోకి ఎలక్ట్రాన్‌లను నెడుతుంది, కాబట్టి ఫినాల్ ఆర్థో, పారా స్థానాల్లో వేగంగా చర్య జరుపుతుంది: బ్రోమిన్ నీరు 2,4,6-ట్రైబ్రోమోఫినాల్ తెల్లని అవక్షేపం ఇస్తుంది, విలీన HNO₃ o-, p-నైట్రోఫినాల్ ఇస్తుంది. రైమర్–టీమన్: CHCl₃ + NaOH, తర్వాత ఆమ్లం, ఆర్థో స్థానంలో –CHO ను చేరుస్తుంది (సాలిసిలాల్డిహైడ్). కోల్బే: సోడియం ఫినాక్సైడ్ + CO₂, తర్వాత ఆమ్లం, సాలిసిలిక్ ఆమ్లాన్ని ఇస్తుంది — ఆస్పిరిన్ ముడిపదార్థం.",
  "x4":"విలియమ్సన్ సంశ్లేషణ: R–X + R′–O⁻Na⁺ → R–O–R′ + NaX. ఇది SN2, కాబట్టి హాలైడ్ మిథైల్ లేదా 1° అయి ఉండాలి: 3° హాలైడ్ విలోపనంతో ఆల్కీన్ ఇస్తుంది, ఏరిల్ హాలైడ్ చర్య జరపదు. వేడి HI ఈథర్‌లను విడదీస్తుంది: R–O–R′ + HI → R–OH + R′–I. అనిసోల్ ఫినాల్, CH₃I లను ఇస్తుంది, ఎందుకంటే O–ఏరిల్ బంధం తెగదు.",
  "x.n":"n = {m} ÷ 94 = {n} మోల్ ఫినాల్",
  "q5":"{f} ను {r} తో చర్య జరిపితే ఏమి వస్తుంది?",
  "s5.o1":"1° ఆల్కహాల్: మృదువైన ఆక్సీకరణి PCC ఆల్డిహైడ్ దగ్గరే ఆగుతుంది.",
  "s5.o1s":"1° ఆల్కహాల్: బలమైన ఆక్సీకరణి ఆల్డిహైడ్ దాటి కార్బాక్సిలిక్ ఆమ్లం వరకు తీసుకెళ్తుంది.",
  "s5.o2":"2° ఆల్కహాల్ కీటోన్‌గా ఆక్సీకరణం చెందుతుంది; ఆ కార్బన్‌పై ఇంకా ఆక్సీకరణకు H మిగలదు.",
  "s5.o3":"3° ఆల్కహాల్ C–OH కార్బన్‌పై H లేదు, కాబట్టి ఈ పరిస్థితుల్లో ఆక్సీకరణం జరగదు.",
  "s5.dh":"గాఢ H₂SO₄ ఒక నీటి అణువును తొలగిస్తుంది, కాబట్టి C=C ద్విబంధం ఏర్పడుతుంది (సౌలభ్యం 3° > 2° > 1°).",
  "s5.nr":"చర్య లేదు: ద్రావణం రంగు మారదు.",
  "a5.nr":"చర్య లేదు",
  "q6":"ప్రయోగశాల ప్రదర్శనలో {m} g ఫినాల్‌కు బ్రోమిన్ నీరు కలుపుతారు. తెల్లని 2,4,6-ట్రైబ్రోమోఫినాల్ (M = 331 గ్రా/మోల్) ఎంత ఏర్పడుతుంది?",
  "s6b":"1 : 1, కాబట్టి {n} మోల్ × 331 గ్రా/మోల్ = {g} g",
  "q7.k":"ఒక కర్మాగారం కోల్బే చర్యతో {m} g ఫినాల్‌ను సాలిసిలిక్ ఆమ్లంగా మారుస్తుంది (Na⁠OH, 400 K, 4–7 వాతావరణాలు వద్ద CO₂, తర్వాత ఆమ్లం). గరిష్ఠంగా ఎంత సాలిసిలిక్ ఆమ్లం (M = 138 గ్రా/మోల్) వస్తుంది?",
  "q7.r":"ఒక కర్మాగారం రైమర్–టీమన్ చర్యతో {m} g ఫినాల్‌ను సాలిసిలాల్డిహైడ్‌గా మారుస్తుంది (CHCl₃ + Na⁠OH, తర్వాత ఆమ్లం). గరిష్ఠంగా ఎంత సాలిసిలాల్డిహైడ్ (M = 122 గ్రా/మోల్) వస్తుంది?",
  "s7b":"1 మోల్ ఫినాల్ నుండి గరిష్ఠంగా 1 మోల్ ఉత్పన్నం: {n} మోల్ × {M} గ్రా/మోల్ = {g} g",
  "q8":"విలియమ్సన్ సంశ్లేషణతో {f} తయారుచేయడానికి ఏ ఆల్కైల్ హాలైడ్, ఏ సోడియం ఆల్కాక్సైడ్ వాడతారు?",
  "s8a":"విలియమ్సన్ సంశ్లేషణ SN2: హాలోజన్‌ను మిథైల్ లేదా 1° వైపు ఉంచండి. 3° హాలైడ్ విలోపనంతో ఆల్కీన్ ఇస్తుంది, ఏరిల్ హాలైడ్ చర్య జరపదు."
 },
 ta:{
  "x1":"ஆல்கஹால் தயாரிப்பு: நீர்த்த அமிலத்துடன் ஆல்கீன்களின் நீரேற்றம் (மார்கோனிகாஃப்), ஹைட்ரோபோரேஷன்–ஆக்சிஜனேற்றம் (எதிர் மார்கோனிகாஃப்), ஆல்டிஹைடு, கீட்டோன் ஒடுக்கம் (H₂/Pd, NaBH₄, LiAlH₄), அல்லது கார்பனைல் சேர்மத்துடன் கிரிக்னார்டு வினைப்பொருள். ஃபீனால்: குளோரோபென்சீனை NaOH உடன் 623 K, 300 வளிமண்டலம் இல், கியூமீனிலிருந்து (காற்று ஆக்சிஜனேற்றம், அசிட்டோனும் கிடைக்கும்), பென்சீன்சல்போனிக் அமிலத்திலிருந்து, அல்லது டையசோனியம் உப்பை நீருடன் சூடாக்கி. பெயர்கள்: புரோப்பேன்-2-ஆல், 2-மெத்தில்புரோப்பேன்-2-ஆல், பென்சீன்-1,2-டையால்.",
  "x2":"நீர்நீக்கம்: அடர் H₂SO₄ 443 K இல் எத்தனாலை ஈத்தீனாக மாற்றுகிறது; எளிமை 3° > 2° > 1°, ஏனெனில் 3° கார்போகேட்டயன் எளிதில் உருவாகிறது. ஆக்சிஜனேற்றம்: 1° ஆல்கஹால் ஆல்டிஹைடு (PCC), பின் கார்பாக்சிலிக் அமிலம் (அமில KMnO₄ அல்லது K₂Cr₂O₇) தருகிறது; 2° கீட்டோன் தருகிறது; 3° ஆக்சிஜனேற்றத்தை எதிர்க்கிறது. 573 K இல் சூடான தாமிரம் 1°, 2° ஆல்கஹால்களை ஆல்டிஹைடு, கீட்டோனாக மாற்றுகிறது.",
  "x3":"–OH தொகுதி வளையத்துக்குள் எலக்ட்ரான்களைத் தள்ளுகிறது, எனவே ஃபீனால் ஆர்த்தோ, பாரா இடங்களில் விரைவாக வினைபுரிகிறது: புரோமின் நீர் 2,4,6-டிரைபுரோமோஃபீனால் வெள்ளை வீழ்படிவு தருகிறது, நீர்த்த HNO₃ o-, p-நைட்ரோஃபீனால் தருகிறது. ரைமர்–டீமன்: CHCl₃ + NaOH, பின் அமிலம், ஆர்த்தோ இடத்தில் –CHO சேர்க்கிறது (சாலிசிலால்டிஹைடு). கோல்பே: சோடியம் ஃபீனாக்சைடு + CO₂, பின் அமிலம், சாலிசிலிக் அமிலம் தருகிறது — ஆஸ்பிரினின் மூலப்பொருள்.",
  "x4":"வில்லியம்சன் தொகுப்பு: R–X + R′–O⁻Na⁺ → R–O–R′ + NaX. இது SN2, எனவே ஹாலைடு மெத்தில் அல்லது 1° ஆக இருக்க வேண்டும்: 3° ஹாலைடு நீக்கல் மூலம் ஆல்கீன் தரும், அரைல் ஹாலைடு வினைபுரியாது. சூடான HI ஈதர்களைப் பிளக்கிறது: R–O–R′ + HI → R–OH + R′–I. அனிசோல் ஃபீனால், CH₃I தருகிறது, ஏனெனில் O–அரைல் பிணைப்பு உடைவதில்லை.",
  "x.n":"n = {m} ÷ 94 = {n} மோல் ஃபீனால்",
  "q5":"{f} ஐ {r} உடன் வினைப்படுத்தினால் என்ன கிடைக்கும்?",
  "s5.o1":"1° ஆல்கஹால்: மென்மையான ஆக்சிஜனேற்றி PCC ஆல்டிஹைடில் நின்றுவிடும்.",
  "s5.o1s":"1° ஆல்கஹால்: வலுவான ஆக்சிஜனேற்றி ஆல்டிஹைடைத் தாண்டி கார்பாக்சிலிக் அமிலம் வரை கொண்டுசெல்கிறது.",
  "s5.o2":"2° ஆல்கஹால் கீட்டோனாக ஆக்சிஜனேற்றம் அடைகிறது; அந்தக் கார்பனில் மேலும் ஆக்சிஜனேற்ற H இல்லை.",
  "s5.o3":"3° ஆல்கஹாலின் C–OH கார்பனில் H இல்லை, எனவே இந்நிலைகளில் ஆக்சிஜனேற்றம் இல்லை.",
  "s5.dh":"அடர் H₂SO₄ ஒரு நீர் மூலக்கூறை நீக்குகிறது, எனவே C=C இரட்டைப் பிணைப்பு உருவாகிறது (எளிமை 3° > 2° > 1°).",
  "s5.nr":"வினை இல்லை: கரைசலின் நிறம் மாறாது.",
  "a5.nr":"வினை இல்லை",
  "q6":"ஆய்வக செயல்விளக்கத்தில் {m} g ஃபீனாலுடன் புரோமின் நீர் சேர்க்கப்படுகிறது. வெள்ளை 2,4,6-டிரைபுரோமோஃபீனால் (M = 331 கி/மோல்) எவ்வளவு உருவாகும்?",
  "s6b":"1 : 1, எனவே {n} மோல் × 331 கி/மோல் = {g} g",
  "q7.k":"ஒரு தொழிற்சாலை கோல்பே வினையால் {m} g ஃபீனாலை சாலிசிலிக் அமிலமாக மாற்றுகிறது (Na⁠OH, 400 K, 4–7 வளிமண்டலம் இல் CO₂, பின் அமிலம்). அதிகபட்சம் எவ்வளவு சாலிசிலிக் அமிலம் (M = 138 கி/மோல்) கிடைக்கும்?",
  "q7.r":"ஒரு தொழிற்சாலை ரைமர்–டீமன் வினையால் {m} g ஃபீனாலை சாலிசிலால்டிஹைடாக மாற்றுகிறது (CHCl₃ + Na⁠OH, பின் அமிலம்). அதிகபட்சம் எவ்வளவு சாலிசிலால்டிஹைடு (M = 122 கி/மோல்) கிடைக்கும்?",
  "s7b":"1 மோல் ஃபீனாலிலிருந்து அதிகபட்சம் 1 மோல் விளைபொருள்: {n} மோல் × {M} கி/மோல் = {g} g",
  "q8":"வில்லியம்சன் தொகுப்பால் {f} தயாரிக்க எந்த ஆல்கைல் ஹாலைடு, எந்த சோடியம் ஆல்காக்சைடு பயன்படுத்துவீர்கள்?",
  "s8a":"வில்லியம்சன் தொகுப்பு SN2: ஹாலஜனை மெத்தில் அல்லது 1° பக்கம் வையுங்கள். 3° ஹாலைடு நீக்கல் மூலம் ஆல்கீன் தரும், அரைல் ஹாலைடு வினைபுரியாது."
 },
 kn:{
  "x1":"ಆಲ್ಕೋಹಾಲ್ ತಯಾರಿಕೆ: ಸಾರರಹಿತ ಆಮ್ಲದಿಂದ ಆಲ್ಕೀನ್‌ಗಳ ಜಲಸಂಯೋಜನೆ (ಮಾರ್ಕೊನಿಕೋವ್), ಹೈಡ್ರೋಬೋರೇಶನ್–ಉತ್ಕರ್ಷಣ (ವಿರುದ್ಧ ಮಾರ್ಕೊನಿಕೋವ್), ಆಲ್ಡಿಹೈಡ್, ಕೀಟೋನ್‌ಗಳ ಅಪಕರ್ಷಣ (H₂/Pd, NaBH₄, LiAlH₄), ಅಥವಾ ಕಾರ್ಬೊನಿಲ್ ಸಂಯುಕ್ತದೊಂದಿಗೆ ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕ. ಫಿನಾಲ್: ಕ್ಲೋರೋಬೆಂಜೀನ್ ಅನ್ನು NaOH ಜೊತೆ 623 K, 300 ವಾತಾವರಣ ನಲ್ಲಿ, ಕ್ಯೂಮೀನ್‌ನಿಂದ (ಗಾಳಿಯಿಂದ ಉತ್ಕರ್ಷಣ, ಅಸಿಟೋನ್ ಕೂಡ), ಬೆಂಜೀನ್‌ಸಲ್ಫೋನಿಕ್ ಆಮ್ಲದಿಂದ, ಅಥವಾ ಡಯಾಜೋನಿಯಂ ಲವಣವನ್ನು ನೀರಿನೊಂದಿಗೆ ಬಿಸಿಮಾಡಿ. ಹೆಸರುಗಳು: ಪ್ರೊಪೇನ್-2-ಆಲ್, 2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್-2-ಆಲ್, ಬೆಂಜೀನ್-1,2-ಡಯಾಲ್.",
  "x2":"ನಿರ್ಜಲೀಕರಣ: ಸಾರೀಕೃತ H₂SO₄ 443 K ನಲ್ಲಿ ಎಥನಾಲ್ ಅನ್ನು ಈಥೀನ್ ಆಗಿಸುತ್ತದೆ; ಸುಲಭತೆ 3° > 2° > 1°, ಏಕೆಂದರೆ 3° ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಸುಲಭವಾಗಿ ಉಂಟಾಗುತ್ತದೆ. ಉತ್ಕರ್ಷಣ: 1° ಆಲ್ಕೋಹಾಲ್ ಆಲ್ಡಿಹೈಡ್ (PCC), ನಂತರ ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ (ಆಮ್ಲೀಯ KMnO₄ ಅಥವಾ K₂Cr₂O₇) ನೀಡುತ್ತದೆ; 2° ಕೀಟೋನ್ ನೀಡುತ್ತದೆ; 3° ಉತ್ಕರ್ಷಣವನ್ನು ವಿರೋಧಿಸುತ್ತದೆ. 573 K ನಲ್ಲಿ ಬಿಸಿ ತಾಮ್ರ 1°, 2° ಆಲ್ಕೋಹಾಲ್‌ಗಳನ್ನು ಆಲ್ಡಿಹೈಡ್, ಕೀಟೋನ್ ಆಗಿಸುತ್ತದೆ.",
  "x3":"–OH ಗುಂಪು ಉಂಗುರಕ್ಕೆ ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಫಿನಾಲ್ ಆರ್ಥೋ, ಪ್ಯಾರಾ ಸ್ಥಾನಗಳಲ್ಲಿ ವೇಗವಾಗಿ ವರ್ತಿಸುತ್ತದೆ: ಬ್ರೋಮಿನ್ ನೀರು 2,4,6-ಟ್ರೈಬ್ರೋಮೋಫಿನಾಲ್ ಬಿಳಿ ಅವಕ್ಷೇಪ ನೀಡುತ್ತದೆ, ಸಾರರಹಿತ HNO₃ o-, p-ನೈಟ್ರೋಫಿನಾಲ್ ನೀಡುತ್ತದೆ. ರೈಮರ್–ಟೀಮನ್: CHCl₃ + NaOH, ನಂತರ ಆಮ್ಲ, ಆರ್ಥೋ ಸ್ಥಾನದಲ್ಲಿ –CHO ಸೇರಿಸುತ್ತದೆ (ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್). ಕೋಲ್ಬೆ: ಸೋಡಿಯಂ ಫಿನಾಕ್ಸೈಡ್ + CO₂, ನಂತರ ಆಮ್ಲ, ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲ ನೀಡುತ್ತದೆ — ಆಸ್ಪಿರಿನ್‌ನ ಕಚ್ಚಾವಸ್ತು.",
  "x4":"ವಿಲಿಯಮ್ಸನ್ ಸಂಶ್ಲೇಷಣೆ: R–X + R′–O⁻Na⁺ → R–O–R′ + NaX. ಇದು SN2, ಆದ್ದರಿಂದ ಹ್ಯಾಲೈಡ್ ಮೀಥೈಲ್ ಅಥವಾ 1° ಆಗಿರಬೇಕು: 3° ಹ್ಯಾಲೈಡ್ ನಿರ್ಮೂಲನದಿಂದ ಆಲ್ಕೀನ್ ನೀಡುತ್ತದೆ, ಏರೈಲ್ ಹ್ಯಾಲೈಡ್ ವರ್ತಿಸುವುದಿಲ್ಲ. ಬಿಸಿ HI ಈಥರ್‌ಗಳನ್ನು ಸೀಳುತ್ತದೆ: R–O–R′ + HI → R–OH + R′–I. ಅನಿಸೋಲ್ ಫಿನಾಲ್ ಮತ್ತು CH₃I ನೀಡುತ್ತದೆ, ಏಕೆಂದರೆ O–ಏರೈಲ್ ಬಂಧ ಮುರಿಯುವುದಿಲ್ಲ.",
  "x.n":"n = {m} ÷ 94 = {n} ಮೋಲ್ ಫಿನಾಲ್",
  "q5":"{f} ಅನ್ನು {r} ಜೊತೆ ವರ್ತಿಸಿದರೆ ಏನು ಉಂಟಾಗುತ್ತದೆ?",
  "s5.o1":"1° ಆಲ್ಕೋಹಾಲ್: ಮೃದು ಉತ್ಕರ್ಷಕ PCC ಆಲ್ಡಿಹೈಡ್‌ನಲ್ಲೇ ನಿಲ್ಲುತ್ತದೆ.",
  "s5.o1s":"1° ಆಲ್ಕೋಹಾಲ್: ಬಲವಾದ ಉತ್ಕರ್ಷಕ ಆಲ್ಡಿಹೈಡ್ ದಾಟಿ ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲದವರೆಗೆ ಒಯ್ಯುತ್ತದೆ.",
  "s5.o2":"2° ಆಲ್ಕೋಹಾಲ್ ಕೀಟೋನ್ ಆಗಿ ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ; ಆ ಕಾರ್ಬನ್‌ನಲ್ಲಿ ಮುಂದಿನ ಉತ್ಕರ್ಷಣಕ್ಕೆ H ಉಳಿಯುವುದಿಲ್ಲ.",
  "s5.o3":"3° ಆಲ್ಕೋಹಾಲ್‌ನ C–OH ಕಾರ್ಬನ್‌ನಲ್ಲಿ H ಇಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಸ್ಥಿತಿಗಳಲ್ಲಿ ಉತ್ಕರ್ಷಣ ಆಗುವುದಿಲ್ಲ.",
  "s5.dh":"ಸಾರೀಕೃತ H₂SO₄ ಒಂದು ನೀರಿನ ಅಣು ತೆಗೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ C=C ದ್ವಿಬಂಧ ಉಂಟಾಗುತ್ತದೆ (ಸುಲಭತೆ 3° > 2° > 1°).",
  "s5.nr":"ವರ್ತನೆ ಇಲ್ಲ: ದ್ರಾವಣದ ಬಣ್ಣ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "a5.nr":"ವರ್ತನೆ ಇಲ್ಲ",
  "q6":"ಪ್ರಯೋಗಾಲಯ ಪ್ರದರ್ಶನದಲ್ಲಿ {m} g ಫಿನಾಲ್‌ಗೆ ಬ್ರೋಮಿನ್ ನೀರು ಸೇರಿಸಲಾಗುತ್ತದೆ. ಬಿಳಿ 2,4,6-ಟ್ರೈಬ್ರೋಮೋಫಿನಾಲ್ (M = 331 ಗ್ರಾಂ/ಮೋಲ್) ಎಷ್ಟು ಉಂಟಾಗಬಹುದು?",
  "s6b":"1 : 1, ಆದ್ದರಿಂದ {n} ಮೋಲ್ × 331 ಗ್ರಾಂ/ಮೋಲ್ = {g} g",
  "q7.k":"ಒಂದು ಕಾರ್ಖಾನೆ ಕೋಲ್ಬೆ ಕ್ರಿಯೆಯಿಂದ {m} g ಫಿನಾಲ್ ಅನ್ನು ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲವಾಗಿಸುತ್ತದೆ (Na⁠OH, 400 K ಮತ್ತು 4–7 ವಾತಾವರಣ ನಲ್ಲಿ CO₂, ನಂತರ ಆಮ್ಲ). ಗರಿಷ್ಠ ಎಷ್ಟು ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲ (M = 138 ಗ್ರಾಂ/ಮೋಲ್) ದೊರೆಯುತ್ತದೆ?",
  "q7.r":"ಒಂದು ಕಾರ್ಖಾನೆ ರೈಮರ್–ಟೀಮನ್ ಕ್ರಿಯೆಯಿಂದ {m} g ಫಿನಾಲ್ ಅನ್ನು ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್ ಆಗಿಸುತ್ತದೆ (CHCl₃ + Na⁠OH, ನಂತರ ಆಮ್ಲ). ಗರಿಷ್ಠ ಎಷ್ಟು ಸ್ಯಾಲಿಸಿಲಾಲ್ಡಿಹೈಡ್ (M = 122 ಗ್ರಾಂ/ಮೋಲ್) ದೊರೆಯುತ್ತದೆ?",
  "s7b":"1 ಮೋಲ್ ಫಿನಾಲ್‌ನಿಂದ ಗರಿಷ್ಠ 1 ಮೋಲ್ ಉತ್ಪನ್ನ: {n} ಮೋಲ್ × {M} ಗ್ರಾಂ/ಮೋಲ್ = {g} g",
  "q8":"ವಿಲಿಯಮ್ಸನ್ ಸಂಶ್ಲೇಷಣೆಯಿಂದ {f} ತಯಾರಿಸಲು ಯಾವ ಆಲ್ಕೈಲ್ ಹ್ಯಾಲೈಡ್ ಮತ್ತು ಯಾವ ಸೋಡಿಯಂ ಆಲ್ಕಾಕ್ಸೈಡ್ ಬಳಸುತ್ತೀರಿ?",
  "s8a":"ವಿಲಿಯಮ್ಸನ್ ಸಂಶ್ಲೇಷಣೆ SN2: ಹ್ಯಾಲೋಜನ್ ಅನ್ನು ಮೀಥೈಲ್ ಅಥವಾ 1° ಬದಿಯಲ್ಲಿ ಇಡಿ. 3° ಹ್ಯಾಲೈಡ್ ನಿರ್ಮೂಲನದಿಂದ ಆಲ್ಕೀನ್ ನೀಡುತ್ತದೆ, ಏರೈಲ್ ಹ್ಯಾಲೈಡ್ ವರ್ತಿಸುವುದಿಲ್ಲ."
 }
};
const addX=o=>{ Object.keys(XI).forEach(l=>{ const t=XI[l]; Object.keys(t).forEach(k=>{ o[l][k]=(l==='en'||l==='es')?t[k]:t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:XF(m)); }); }); return o; };
TB.topic({
id:ID, subj:'chem', ord:70, short:"R–OH · Ar–OH · R–O–R′",
hint:["mass"],
route:[{re:'phenol|phénol|fen[oó]l|phenoxide|fenóxido|alkoxide|alc[oó]xido|lucas|\\bethers?\\b|diethyl ?ether|[eé]ter diet|\\béter\\b|methanol|metanol|methyl alcohol|alcohol met[ií]lico|wood spirit|hooch|spurious liquor|illicit liquor|propan-2-ol|isopropyl|isoprop[ií]lic|tert-butyl alcohol|2-methylpropan-2-ol|carbolic|alcohols?,? phenols?|alcoholes,? fenoles|acidity of alcohol|acidez de (los )?alcohol|(sodium|sodio) (metal|met[aá]lico)|with sodium|con sodio', kw:'al', s:16}],   // beats Functional Groups (alcohol, sanitiser), Isomers (ethanol) and Aromatic
formula:'2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂↑ · Ar–OH + NaOH → Ar–O⁻Na⁺ + H₂O',
params:{ c:{l:'p.c',choice:CMP}, r:{l:'p.r',choice:RG}, m:{l:'p.m',u:'g',min:0.5,max:50,step:0.1} },
examples:[
  {id:'sanit',set:{c:'C₂H₅–OH',r:'Na',m:4.6}},
  {id:'phenol',set:{c:'C₆H₅–OH',r:'Na'+J+'OH',m:9.4}},
  {id:'ether',set:{c:'C₂H₅–O–C₂H₅',r:'Na',m:7.4}},
  {id:'meth',set:{c:'CH₃–OH',r:'Zn'+J+'Cl₂ + H'+J+'Cl',m:3.2}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.c'),r.f+' · M = '+r.M],[tx('v.kind'),tx('w.cls.'+r.cls)],[tx('v.pka'),r.oh?fmt(r.pka):tx('w.noh')],[tx('v.mol'),tx('u.mol',{n:fmt(r.n)})],[tx('v.res'),tx(r.res,{v:fmt(r.V),g:fmt(r.g)})]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], N=t=>+String(t).replace(/,/g,''), eq=(a,b)=>Math.abs(a-N(b))<1e-9?'=':'≈', ci=r.ci, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, formulas and names are filled in with {placeholders}.
  const nm=S('n'+ci), Nm=nm.charAt(0).toUpperCase()+nm.slice(1);
  const home={sanit:1,phenol:4,ether:6,meth:0}[ex.id], at=home===ci;
  const v={nm,Nm,m:fmt(r.m),f:r.f,M:r.M,M2:2*r.M,V:fmt(r.V),g:fmt(r.g),Mp:fmt(r.Mp),rg:S('rg'+r.ri)};
  out.push((at&&['sanit','phenol','ether','meth'].includes(ex.id)?S(ex.id)+' ':'')+S('board',v));
  if(r.ri===0){ out.push(S('na1'));
    v.eq=eq(N(fmt(r.m))*22400/(2*r.M),fmt(r.V)); out.push(r.ok?S('naOk',v):S('naNo',v)); }
  else if(r.ri===1){ out.push(S('oh1'));
    v.eq=eq(N(fmt(r.m))*40/r.M,fmt(r.g)); out.push(r.ok?S('ohOk',v):S(r.oh?'ohAlc':'ohEth',v)); }
  else { out.push(S('lu1'));
    v.eq=eq(N(fmt(r.m))*r.Mp/r.M,fmt(r.g)); out.push(r.ok?S(r.cls==='t'?'lu3':'lu2',v):S(r.cls==='p'?(ci===0?'luM':'luP'):r.cls==='ph'?'luPh':'luE',v)); }
  if(r.ri===0) out.push(S('safeNa'));
  if(at&&ex.id==='meth') out.push(S('safeMeth'));
  else if(at&&(ex.id==='sanit'||ex.id==='ether')) out.push(S('safeFire',v));
  else if(at&&ex.id==='phenol') out.push(S('safePh'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const v={m:fmt(r.m),f:r.f,n:fmt(r.n),h:fmt(r.h),v:fmt(r.V),g:fmt(r.g),k:r.oh?fmt(r.pka):'—'};
  const k1=r.ri===0?(r.ok?'t1.na':'t1.nae'):r.ri===1?(r.ok?'t1.oh':'t1.ohn'):(r.sp===2?'t1.lf':r.sp===1?'t1.ls':'t1.ln');
  const k2=r.cls==='ph'?'t2.ph':r.cls==='e'?'t2.e':'t2.al';
  return [tx(k1,v),tx(k2,v),tx('t3'),tx('t4.'+ex.id)].concat(xTalk(p,r,ex)); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const atom=(x,y,R,fill,txt,tc)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+Math.round(Math.min(R*0.75,18))+'px '+CF; c.fillText(txt,x,y+1,R*2.2); } };
  const line=(x1,y1,x2,y2,col,w)=>{ c.strokeStyle=col; c.lineWidth=w||5; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); };
  const grp=(x,y,txt,fill)=>{ c.font='800 17px '+CF; const w=Math.max(46,c.measureText(txt).width+18); c.fillStyle=fill; rr(c,x-w/2,y-20,w,40,12); c.fill(); c.fillStyle='#fff'; c.fillText(txt,x,y+1); return w; };
  // the everyday setting (top left)
  const ix=62, iy=96;
  if(ex.id==='sanit'){ c.fillStyle='#b3e5fc'; rr(c,ix-20,iy-18,40,56,8); c.fill(); c.fillStyle='#0277bd'; c.fillRect(ix-6,iy-34,12,16); c.fillRect(ix-6,iy-38,26,6);
    const d=(t*0.8)%1; c.fillStyle='rgba(179,229,252,'+(1-d)+')'; c.beginPath(); c.arc(ix+20,iy-30+d*30,4,0,7); c.fill(); }
  else if(ex.id==='phenol'){ c.fillStyle='#6d4c41'; rr(c,ix-18,iy-16,36,54,8); c.fill(); c.fillStyle='#fff'; c.fillRect(ix-12,iy+2,24,18); c.fillStyle='#e53935'; c.fillRect(ix-3,iy+4,6,14); c.fillRect(ix-10,iy+8,20,6);
    c.fillStyle='#4e342e'; c.fillRect(ix-8,iy-26,16,10); }
  else if(ex.id==='ether'){ c.fillStyle='#90a4ae'; c.beginPath(); c.ellipse(ix,iy+8,22,28,0,0,7); c.fill(); c.fillStyle='#455a64'; c.fillRect(ix-6,iy-32,12,14);
    c.strokeStyle='#cfd8dc'; c.lineWidth=2; for(let k=0;k<3;k++){ const y=iy-40-k*9-((t*12)%9); c.beginPath(); c.moveTo(ix+10+k*4,y); c.quadraticCurveTo(ix+20+k*4,y-5,ix+12+k*4,y-9); c.stroke(); } }
  else { const a=0.6+0.4*Math.abs(Math.sin(t*2)); c.fillStyle='rgba(229,57,53,'+a+')'; c.beginPath(); c.moveTo(ix,iy-34); c.lineTo(ix+32,iy+24); c.lineTo(ix-32,iy+24); c.closePath(); c.fill();
    c.fillStyle='#fff'; c.fillRect(ix-3,iy-14,6,22); c.beginPath(); c.arc(ix,iy+15,3.5,0,7); c.fill(); }
  // the molecule
  const cx=200, cy=210, ox=300, A=ease(T/0.45), B=ease((T-0.5)/0.4);
  if(r.cls==='e'){ grp(cx,cy,RL[r.ci],'#78909c'); line(cx+40,cy,ox-20,cy,THEME.muted,5); atom(ox,cy,22,'#e53935','O'); line(ox+20,cy,ox+60,cy,THEME.muted,5); grp(ox+100,cy,'C₂H₅','#78909c');
    if(r.ri===0){ const x=470-120*Math.sin(Math.PI*clamp(T/0.7,0,1)); atom(x,cy-80,18,'#cfd8dc','Na','#263238'); } }
  else {
    const w=grp(cx-20,cy,RL[r.ci],r.cls==='ph'?'#6d4c41':'#78909c'); line(cx-20+w/2,cy,ox-20,cy,THEME.muted,5);
    const lucas=r.ri===2&&r.ok, lost=r.ok&&!lucas;
    if(lucas){ // the C–OH bond breaks, Cl⁻ comes in
      const ohx=ox+150*A, ohy=cy-70*A; atom(ox,cy,22,B>0.5?'#43a047':'#e53935',B>0.5?'Cl':(A>0.5?'+':'O'),'#fff');
      if(A>0.05&&B<=0.5){ atom(ohx,ohy,18,'#29b6f6','H₂O'); }
      if(B<=0.5){ const clx=ox+170-170*B*2, cly=cy+90; if(A>0.4) atom(clx,cly,18,'#43a047','Cl⁻'); }
      label(c,r.sp===2?'3° C⁺':'2° C⁺',ox,cy-52,THEME.gold,15); }
    else {
      atom(ox,cy,22,'#e53935',lost&&A>0.5?'O⁻':'O');
      const hx=lost?ox+60+40*A:ox+60, hy=lost?cy-100*A:cy; if(!lost||A<0.3) line(ox+20,cy,ox+48,cy,THEME.ink,4);
      atom(hx,hy,14,'#eceff1','H','#37474f'); if(lost){ label(c,'δ+',ox+60,cy-34,THEME.gold,13); }
      if(lost){ const nx=ox+40+130*(1-A), ny=cy+70; atom(nx,ny,18,'#cfd8dc','Na⁺','#263238');
        if(r.ri===0&&B>0.3){ atom(hx+28,hy,14,'#eceff1','H','#37474f'); label(c,'H₂ ↑',hx+14,hy-34,THEME.vel,15); }
        if(r.ri===1&&B>0.3){ atom(hx+30,hy+8,18,'#29b6f6','H₂O'); } }
      else if(r.ri<2){ const x=ox+170-90*Math.sin(Math.PI*clamp(T/0.7,0,1)); atom(x,cy+70,18,'#cfd8dc',r.ri===0?'Na':'OH⁻','#263238'); } } }
  label(c,r.ok?tx(r.ri===0?'c.h2':r.ri===1?'c.salt':'c.cloud'):tx('c.nr'),300,36,r.ok?THEME.good:THEME.fric,16);
  label(c,tx('w.cls.'+r.cls)+' · '+r.f,250,356,THEME.vel,15);
  // the test tube with the reagent
  const tx0=478, ty0=86, tw=64, th=230, g2=t>=999?1:clamp((t%6)/(r.sp===1?5:2.5),0,1);
  c.fillStyle=['rgba(236,239,241,0.35)','rgba(129,212,250,0.35)','rgba(200,230,201,0.4)'][r.ri];
  c.beginPath(); c.moveTo(tx0+4,ty0+60); c.lineTo(tx0+4,ty0+th-32); c.arc(tx0+tw/2,ty0+th-32,tw/2-4,Math.PI,0,true); c.lineTo(tx0+tw-4,ty0+60); c.closePath(); c.fill();
  if(r.ok&&r.ri===0){ c.fillStyle='#b0bec5'; c.fillRect(tx0+tw/2-9,ty0+th-44,18,12); const nb=Math.round(clamp(Math.sqrt(r.V)/6,3,12));
    for(let k=0;k<nb;k++){ const y=ty0+th-50-((t*60+k*37)%(th-110)); c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.arc(tx0+14+(k*17)%(tw-26),y,3+(k%3),0,7); c.stroke(); } }
  if(r.ok&&r.ri===1){ c.fillStyle='rgba(255,224,178,'+(0.7*(1-g2))+')'; c.fillRect(tx0+8,ty0+th-60,tw-16,18); }
  if(r.ok&&r.ri===2){ c.fillStyle='rgba(245,245,245,'+(0.85*g2)+')'; c.beginPath(); c.moveTo(tx0+4,ty0+60); c.lineTo(tx0+4,ty0+th-32); c.arc(tx0+tw/2,ty0+th-32,tw/2-4,Math.PI,0,true); c.lineTo(tx0+tw-4,ty0+60); c.closePath(); c.fill(); }
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(tx0,ty0); c.lineTo(tx0,ty0+th-32); c.arc(tx0+tw/2,ty0+th-32,tw/2,Math.PI,0,true); c.lineTo(tx0+tw,ty0); c.stroke();
  label(c,RG[r.ri],tx0+tw/2,ty0+30,THEME.ink,14);
  // right panel: the acidity ladder (pKa, lower = more acidic)
  const yk=k=>70+clamp(k,0,20)/20*270, ax=880;
  label(c,tx('c.lad'),787,40,THEME.ink,14);
  c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(ax,yk(0)); c.lineTo(ax,yk(20)); c.stroke();
  c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; for(let k=0;k<=20;k+=5){ c.fillText(String(k),ax+22,yk(k)); } c.textAlign='center';
  for(let i=0;i<6;i++){ c.fillStyle=i===r.ci?THEME.gold:THEME.muted; c.fillRect(ax-14,yk(PKA[i])-2,28,4); }
  c.fillStyle=THEME.vel; c.fillRect(ax-20,yk(15.7)-2,40,4); label(c,'H₂O · 15.7',ax-90,yk(15.7)-(r.ci<3?26:0),THEME.vel,13);
  if(r.oh){ const y=yk(r.pka)+(r.ci<3?22:0), pulse=0.5+0.5*Math.sin(t*4); c.fillStyle=THEME.gold; c.beginPath(); c.arc(ax,yk(r.pka),6+2*pulse,0,7); c.fill(); label(c,r.f+' · '+fmt(r.pka),ax-110,y,THEME.gold,13); }
  else label(c,tx('c.noh'),ax-100,yk(19),THEME.fric,14);
  c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(ax-150,yk(14)); c.lineTo(ax-150,yk(3)); c.stroke(); c.fillStyle=THEME.good; c.beginPath(); c.moveTo(ax-150,yk(1.5)); c.lineTo(ax-158,yk(3.5)); c.lineTo(ax-142,yk(3.5)); c.closePath(); c.fill();
  label(c,tx('c.acid'),ax-150,yk(0)+4,THEME.good,13);
  // cards
  const cards=[[tx('v.c'),r.f],[tx('v.pka'),r.oh?fmt(r.pka):tx('w.noh')],[tx('v.mol'),tx('u.mol',{n:fmt(r.n)})],[tx('v.res'),tx(r.res,{v:fmt(r.V),g:fmt(r.g)})]];
  cards.forEach(([a2,b2],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,x+110,430,205); c.fillStyle=i===3?(r.ok?THEME.gold:THEME.fric):THEME.ink; c.font='900 '+(i===3||i===0?18:24)+'px '+CF; c.fillText(b2,x+110,478,205); });
},
problems(p,r,ex){
  const v={m:fmt(r.m),f:r.f,M:r.M,n:fmt(r.n),h:fmt(r.h),v:fmt(r.V),g:fmt(r.g),Mp:fmt(r.Mp)}, s1=tx('s.n',v);
  const cur=!r.ok?{from:true,q:tx('q1n',Object.assign({rg:RG[r.ri]},v)),steps:[s1,tx(r.cls==='ph'||r.cls==='e'?(r.cls==='e'?'s.why.e':'s.why.ph'):(r.ri===1?'s.why.oh':'s.why.l'))],ans:tx('w.no')}
    :r.ri===0?{from:true,q:tx('q1.na',v),steps:[s1,tx('s.h2',v)],ans:fmt(r.V)+' mL'}
    :r.ri===1?{from:true,q:tx('q1.oh',v),steps:[s1,tx('s.naoh',v)],ans:fmt(r.g)+' g'}
    :{from:true,q:tx('q1.l',v),steps:[s1,tx('s.rcl',v),`${fmt(r.n)} × ${fmt(r.Mp)} = ${fmt(r.g)} g`],ans:fmt(r.g)+' g'};
  const m2=pick([2.3,4.6,9.2,13.8]), n2=m2/46;
  const q2={q:tx('q2',{m:m2}),steps:[tx('s.n',{m:m2,M:46,n:fmt(n2)}),tx('s.h2',{n:fmt(n2),h:fmt(n2/2),v:fmt(n2/2*22400)})],ans:fmt(n2/2*22400)+' mL'};
  const m3=pick([4.7,9.4,18.8,28.2]), n3=m3/94;
  const q3={q:tx('q3',{m:m3}),steps:[tx('s.n',{m:m3,M:94,n:fmt(n3)}),tx('s.naoh',{n:fmt(n3),g:fmt(n3*40)})],ans:fmt(n3*40)+' g'};
  const m4=pick([3.7,7.4,14.8,22.2]), n4=m4/74;
  const q4={q:tx('q4',{m:m4}),steps:[tx('s.n',{m:m4,M:74,n:fmt(n4)}),tx('s.rcl',{M:74,Mp:'92.5'}),`${fmt(n4)} × 92.5 = ${fmt(n4*92.5)} g`],ans:fmt(n4*92.5)+' g'};
  return [cur,q2,q3,q4].concat(xProb(p,r,ex));
},
parse(q,nums,setP,x){ const KW=x.KW;
  for(const [k,i] of [['c5',5],['c3',3],['c2',2],['c0',0],['c4',4],['c6',6],['c1',1]]) if(x.has(q,KW[k])){ setP('c',CMP[i],tx('p.c')+': '+CMP[i]); break; }
  if(x.has(q,KW.rl)) setP('r',RG[2],tx('p.r')+': '+RG[2]); else if(x.has(q,KW.rb)) setP('r',RG[1],tx('p.r')+': '+RG[1]); else if(x.has(q,KW.rn)) setP('r',RG[0],tx('p.r')+': '+RG[0]);
  nums.forEach(n=>{ const pre=x.raw[n.at-1]||' ';
    if(/[a-zऀ-೿,]/i.test(pre)||n.v<0){ if(!n.kind) n.kind='used'; return; }
    if(n.kind==='mass') setP('m',n.v*n.f*1000); else if(!n.kind&&(KW.gram||[]).some(w=>after(x,n).startsWith(w))){ setP('m',n.v); n.kind='used'; } else if(!n.kind&&/^\s*[,-]\s*\d/.test(x.raw.slice(n.at).replace(/^\d+/,''))) n.kind='used'; }); },
tests:[
  ["en","hand sanitiser ethanol: 4.6 g with sodium metal, how much hydrogen?","sanit",{"c":"C₂H₅–OH","r":"Na","m":4.6}],
  ["en","antiseptic phenol: 9.4 g of phenol with NaOH solution","phenol",{"c":"C₆H₅–OH","r":"Na⁠OH","m":9.4}],
  ["en","old anaesthetic diethyl ether, 7.4 g, with sodium metal","ether",{"c":"C₂H₅–O–C₂H₅","r":"Na","m":7.4}],
  ["en","methanol poisoning warning: Lucas test on 3.2 g of methanol","meth",{"c":"CH₃–OH","r":"Zn⁠Cl₂ + H⁠Cl","m":3.2}],
  ["en","Lucas test on 7.4 g of tert-butyl alcohol, alcohols phenols and ethers","meth",{"c":"(CH₃)₃C–OH","r":"Zn⁠Cl₂ + H⁠Cl","m":7.4}],
  ["es","desinfectante de manos: 9.2 g de etanol con sodio metálico","sanit",{"c":"C₂H₅–OH","r":"Na","m":9.2}],
  ["es","fenol antiséptico: 4.7 g de fenol con hidróxido de sodio","phenol",{"c":"C₆H₅–OH","r":"Na⁠OH","m":4.7}],
  ["hi","पुराना निश्चेतक डाइएथिल ईथर, 7.4 ग्राम, सोडियम धातु के साथ","ether",{"c":"C₂H₅–O–C₂H₅","r":"Na","m":7.4}],
  ["te","హ్యాండ్ శానిటైజర్ ఇథనాల్: 4.6 గ్రాములు సోడియం లోహంతో","sanit",{"c":"C₂H₅–OH","r":"Na","m":4.6}],
  ["ta","கிருமிநாசினி ஃபீனால்: 9.4 கிராம் சோடியம் ஹைட்ராக்சைடு உடன்","phenol",{"c":"C₆H₅–OH","r":"Na⁠OH","m":9.4}],
  ["kn","ಮೆಥನಾಲ್ ವಿಷ ಎಚ್ಚರಿಕೆ: 3.2 ಗ್ರಾಂ ಮೆಥನಾಲ್ ಲೂಕಾಸ್ ಪರೀಕ್ಷೆ","meth",{"c":"CH₃–OH","r":"Zn⁠Cl₂ + H⁠Cl","m":3.2}]
],
i18n:addX({
 en:{
  "sw.n0":"methanol","sw.n1":"ethanol","sw.n2":"propan-2-ol","sw.n3":"2-methylpropan-2-ol","sw.n4":"phenol","sw.n5":"4-nitrophenol","sw.n6":"diethyl ether","sw.rg0":"sodium metal","sw.rg1":"sodium hydroxide solution","sw.rg2":"Lucas reagent (zinc chloride in strong hydrochloric acid)","sw.sanit":"Hand sanitiser is mostly ethanol.","sw.phenol":"Phenol was one of the first antiseptics in hospitals.","sw.ether":"Ether was once used to put patients to sleep for surgery.","sw.meth":"Methanol looks like drinking alcohol but is a poison.","sw.board":"Board: {m} g of {nm} ({f}) with {rg}.","sw.na1":"Sodium takes the H from an <b>O–H</b> group, and hydrogen gas bubbles off. Any O–H will do; an ether has none.","sw.naOk":"Every 2 × {M} g of {nm} gives 22,400 mL of hydrogen (at standard conditions), so {m} g gives {m} × 22,400 ÷ {M2} {eq} <b>{V} mL</b> of gas.","sw.naNo":"{Nm} has no O–H (its oxygen sits between two carbons), so <b>nothing happens</b>. That is why ether can be dried over sodium.","sw.oh1":"Only a fairly strong acid gives its H to sodium hydroxide. <b>Phenols</b> are acidic enough; alcohols are weaker acids than water, and ethers have no O–H.","sw.ohOk":"{Nm} reacts: every {M} g uses 40 g of sodium hydroxide, so {m} g uses {m} × 40 ÷ {M} {eq} <b>{g} g</b>, making a salt that dissolves.","sw.ohAlc":"{Nm} is an alcohol, too weak an acid, so <b>nothing happens</b>.","sw.ohEth":"{Nm} is an ether, with no O–H, so <b>nothing happens</b>.","sw.lu1":"Lucas reagent swaps –OH for –Cl, and the new chloride makes the liquid <b>cloudy</b>. Crowded alcohols (3°) do it at once, 2° in about 5 minutes, 1° hardly at all.","sw.lu3":"{Nm} is a 3° alcohol: cloudy <b>at once</b>. Every {M} g gives {Mp} g of chloride, so {m} g gives {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.lu2":"{Nm} is a 2° alcohol: cloudy in <b>about 5 minutes</b>. Every {M} g gives {Mp} g of chloride, so {m} g gives {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.luM":"{Nm} behaves like a 1° alcohol: no cloudiness at room temperature, so <b>no change</b>.","sw.luP":"{Nm} is a 1° alcohol: no cloudiness at room temperature, so <b>no change</b>.","sw.luPh":"{Nm} is a phenol, which does not give this test, so <b>no change</b>.","sw.luE":"{Nm} is an ether, with no –OH to swap, so <b>no change</b>.","sw.safeNa":"Safety: sodium reacts violently with water; only a teacher handles it.","sw.safeMeth":"Safety: even a little methanol swallowed can blind or kill. Never drink unknown spirits; anyone exposed needs a doctor at once.","sw.safeFire":"Safety: {nm} catches fire easily; keep it away from flames.","sw.safePh":"Safety: pure phenol burns skin; only trained people handle it.","sw.try":"Try it: keep the compound and switch the reagent, then compare what happens.",
  "name":"Alcohols, Phenols & Ethers",
  "fsub":"the –OH group: alcohols and phenols give H₂ with sodium; only phenols are acidic enough to react with Na⁠OH; ethers R–O–R have no O–H",
  "idea":"Alcohols (R–OH) and phenols (Ar–OH) carry the hydroxyl group; ethers (R–O–R′) have an oxygen between two carbon groups and no O–H. The O–H bond is polar, so its H can leave as H⁺. Alkyl groups push electrons onto oxygen (+I effect), so alkoxide ions are unstable and alcohols are weaker acids than water: acidity falls from 1° to 2° to 3°. In the phenoxide ion the negative charge spreads into the benzene ring by resonance, so phenol (pKₐ 10) is about a million times more acidic than ethanol, and electron-pulling –NO₂ groups make it stronger still. All O–H compounds give hydrogen with sodium metal; only phenols react with Na⁠OH solution. The Lucas test (Zn⁠Cl₂ in conc. H⁠Cl) tells the alcohols apart: 3° turns cloudy at once, 2° in about 5 minutes, 1° not at room temperature.",
  "p.c":"compound","p.r":"reagent","p.m":"mass of compound",
  "ex.sanit":"🧴 Hand sanitiser (ethanol)","ex.phenol":"🏥 Antiseptic phenol","ex.ether":"😷 Ether, an old anaesthetic","ex.meth":"⚠️ Methanol poisoning warning",
  "v.c":"compound","v.kind":"type","v.pka":"pKₐ","v.mol":"amount","v.res":"result",
  "u.mol":"{n} mol",
  "w.cls.p":"primary alcohol","w.cls.s":"secondary alcohol","w.cls.t":"tertiary alcohol","w.cls.ph":"phenol","w.cls.e":"ether","w.noh":"no O–H",
  "w.h2":"{v} mL H₂ ✔","w.salt":"{g} g Na⁠OH used ✔","w.fast":"cloudy at once ✔","w.slow":"cloudy in ~5 min ✔","w.no":"no change ✘",
  "t1.na":"{m} g of {f} is {n} mol. Each O–H gives its H to sodium: 2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂, so {h} mol H₂ = {v} mL at STP bubbles off.",
  "t1.nae":"{f} is an ether: it has no O–H, so sodium does not react with it. That is why ether is dried by keeping it over sodium wire.",
  "t1.oh":"{m} g of {f} ({n} mol) is a phenol, acidic enough to react with Na⁠OH: {n} mol Na⁠OH = {g} g turns it into a sodium phenoxide salt that dissolves.",
  "t1.ohn":"Na⁠OH solution does not react with {f}: alcohols (pKₐ about 16–18) are weaker acids than water, and an ether has no O–H at all.",
  "t1.lf":"Lucas test: {f} is a tertiary alcohol, so its C–OH bond breaks easily to a stable 3° carbocation and the solution turns cloudy at once: {g} g of alkyl chloride from {m} g.",
  "t1.ls":"Lucas test: {f} is a secondary alcohol; the 2° carbocation forms more slowly, so cloudiness appears in about 5 minutes: {g} g of alkyl chloride from {m} g.",
  "t1.ln":"{f}: no cloudiness at room temperature. Primary alcohols and methanol react very slowly in the Lucas test, and phenols and ethers do not give it.",
  "t2.al":"Alkyl groups push electrons onto oxygen (+I effect), so the alkoxide ion R–O⁻ is less stable than OH⁻. Acidity falls 1° > 2° > 3° (here pKₐ {k}): alcohols react with Na but not with Na⁠OH.",
  "t2.ph":"In the phenoxide ion the negative charge spreads into the ring by resonance, so phenol (pKₐ 10) is far more acidic than alcohols. A –NO₂ group pulls charge further and makes it stronger still (here pKₐ {k}).",
  "t2.e":"An ether has no O–H, so it has no acidic hydrogen and no hydrogen bonding between its molecules: diethyl ether boils at 35 °C, far below butan-1-ol (118 °C) of the same molar mass.",
  "t3":"Ask: arrange water, ethanol, phenol and 4-nitrophenol by acidity. (4-nitrophenol > phenol > water > ethanol: the more the negative charge of the ion is spread out, the stronger the acid.)",
  "t4.sanit":"Hand sanitiser has 60–80% ethanol or propan-2-ol. It kills germs by damaging their proteins and fatty coats. It is flammable, so keep it away from flames.",
  "t4.phenol":"Phenol (carbolic acid) was one of the first antiseptics, used by Joseph Lister in surgery in 1867. Pure phenol burns the skin, so today milder phenol-based compounds are used in some disinfectants.",
  "t4.ether":"Diethyl ether was used as an anaesthetic in surgery from 1846. Safer medicines replaced it because it is very flammable and irritates the airways.",
  "t4.meth":"Methanol (wood spirit) is poisonous: even a small amount swallowed can cause blindness or death. Illicit liquor and industrial spirit can contain it, so never drink them; anyone exposed needs urgent medical help.",
  "c.acid":"more acidic","c.noh":"no O–H","c.h2":"O–H gives H₂","c.salt":"phenoxide forms","c.cloud":"cloudy: R–Cl forms","c.nr":"no reaction","c.lad":"pKₐ (lower = more acidic)",
  "q1.na":"On the board: {m} g of {f} (M = {M} g/mol) reacts fully with sodium. What volume of hydrogen forms at STP (22.4 L/mol)?",
  "q1.oh":"On the board: {m} g of {f} (M = {M} g/mol) is neutralised by Na⁠OH (40 g/mol). What mass of Na⁠OH is needed?",
  "q1.l":"On the board: {m} g of {f} (M = {M} g/mol) reacts fully with Lucas reagent. What mass of alkyl chloride forms?",
  "q1n":"On the board: {m} g of {f} (M = {M} g/mol) is mixed with {rg}. What do you see, and why?",
  "s.n":"n = {m} ÷ {M} = {n} mol","s.h2":"H₂: {n} ÷ 2 = {h} mol → {h} × 22400 = {v} mL","s.naoh":"Na⁠OH: 1 : 1 → {n} × 40 = {g} g","s.rcl":"R–OH → R–Cl: M = {M} − 17 + 35.5 = {Mp} g/mol",
  "s.why.e":"an ether has no O–H, so there is no H to give away","s.why.ph":"phenols do not give the Lucas test","s.why.oh":"an alcohol is a weaker acid than water, so Na⁠OH does not remove its H","s.why.l":"a primary alcohol forms no cloudiness at room temperature",
  "q2":"{m} g of ethanol (M = 46 g/mol) reacts with excess sodium. What volume of H₂ forms at STP?",
  "q3":"{m} g of phenol (M = 94 g/mol) is neutralised exactly by Na⁠OH. What mass of Na⁠OH (40 g/mol) is used?",
  "q4":"{m} g of 2-methylpropan-2-ol (M = 74 g/mol) is shaken with Lucas reagent. What mass of 2-chloro-2-methylpropane forms?"
 },
 es:{
  "sw.n0":"metanol","sw.n1":"etanol","sw.n2":"propan-2-ol","sw.n3":"2-metilpropan-2-ol","sw.n4":"fenol","sw.n5":"4-nitrofenol","sw.n6":"éter dietílico","sw.rg0":"sodio metálico","sw.rg1":"disolución de hidróxido de sodio","sw.rg2":"reactivo de Lucas (cloruro de zinc en ácido clorhídrico concentrado)","sw.sanit":"El gel desinfectante de manos es sobre todo etanol.","sw.phenol":"El fenol fue uno de los primeros antisépticos de los hospitales.","sw.ether":"El éter se usó antes para dormir a los pacientes en las operaciones.","sw.meth":"El metanol parece alcohol para beber, pero es un veneno.","sw.board":"En la pizarra: {m} g de {nm} ({f}) con {rg}.","sw.na1":"El sodio toma el H de un grupo <b>O–H</b> y se desprenden burbujas de hidrógeno. Sirve cualquier O–H; un éter no tiene ninguno.","sw.naOk":"Cada 2 × {M} g de {nm} dan 22,400 mL de hidrógeno (en condiciones normales), así que {m} g dan {m} × 22,400 ÷ {M2} {eq} <b>{V} mL</b> de gas.","sw.naNo":"El {nm} no tiene O–H (su oxígeno está entre dos carbonos), así que <b>no pasa nada</b>. Por eso el éter se puede secar con sodio.","sw.oh1":"Solo un ácido bastante fuerte cede su H al hidróxido de sodio. Los <b>fenoles</b> son lo bastante ácidos; los alcoholes son ácidos más débiles que el agua, y los éteres no tienen O–H.","sw.ohOk":"El {nm} reacciona: cada {M} g gastan 40 g de hidróxido de sodio, así que {m} g gastan {m} × 40 ÷ {M} {eq} <b>{g} g</b> y forman una sal que se disuelve.","sw.ohAlc":"El {nm} es un alcohol, un ácido demasiado débil, así que <b>no pasa nada</b>.","sw.ohEth":"El {nm} es un éter, sin O–H, así que <b>no pasa nada</b>.","sw.lu1":"El reactivo de Lucas cambia –OH por –Cl, y el cloruro nuevo pone el líquido <b>turbio</b>. Los alcoholes apretados (3°) lo hacen al instante, los 2° en unos 5 minutos y los 1° casi nada.","sw.lu3":"El {nm} es un alcohol 3°: se enturbia <b>al instante</b>. Cada {M} g dan {Mp} g de cloruro, así que {m} g dan {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.lu2":"El {nm} es un alcohol 2°: se enturbia en <b>unos 5 minutos</b>. Cada {M} g dan {Mp} g de cloruro, así que {m} g dan {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.luM":"El {nm} se comporta como un alcohol 1°: no hay turbidez a temperatura ambiente, así que <b>no hay cambio</b>.","sw.luP":"El {nm} es un alcohol 1°: no hay turbidez a temperatura ambiente, así que <b>no hay cambio</b>.","sw.luPh":"El {nm} es un fenol, que no da esta prueba, así que <b>no hay cambio</b>.","sw.luE":"El {nm} es un éter, sin –OH que cambiar, así que <b>no hay cambio</b>.","sw.safeNa":"Seguridad: el sodio reacciona con violencia con el agua; solo lo maneja el profesor.","sw.safeMeth":"Seguridad: tragar incluso un poco de metanol puede dejar ciego o matar. Nunca bebas licores de origen desconocido; quien se exponga necesita un médico de inmediato.","sw.safeFire":"Seguridad: el {nm} arde con facilidad; mantenlo lejos de las llamas.","sw.safePh":"Seguridad: el fenol puro quema la piel; solo lo manejan personas capacitadas.","sw.try":"Pruébalo: deja el compuesto y cambia el reactivo, y compara lo que pasa.",
  "name":"Alcoholes, fenoles y éteres",
  "fsub":"el grupo –OH: alcoholes y fenoles dan H₂ con sodio; solo los fenoles son tan ácidos que reaccionan con Na⁠OH; los éteres R–O–R no tienen O–H",
  "idea":"Los alcoholes (R–OH) y los fenoles (Ar–OH) tienen el grupo hidroxilo; los éteres (R–O–R′) tienen un oxígeno entre dos grupos de carbono y ningún O–H. El enlace O–H es polar, así que su H puede salir como H⁺. Los grupos alquilo empujan electrones hacia el oxígeno (efecto +I), por eso los iones alcóxido son inestables y los alcoholes son ácidos más débiles que el agua: la acidez baja de 1° a 2° y a 3°. En el ion fenóxido la carga negativa se reparte por el anillo por resonancia, así que el fenol (pKₐ 10) es casi un millón de veces más ácido que el etanol, y los grupos –NO₂, que atraen electrones, lo hacen aún más fuerte. Todo compuesto con O–H da hidrógeno con sodio metálico; solo los fenoles reaccionan con Na⁠OH. La prueba de Lucas (Zn⁠Cl₂ en H⁠Cl concentrado) distingue alcoholes: el 3° se enturbia al instante, el 2° en unos 5 minutos y el 1° no a temperatura ambiente.",
  "p.c":"compuesto","p.r":"reactivo","p.m":"masa del compuesto",
  "ex.sanit":"🧴 Desinfectante de manos (etanol)","ex.phenol":"🏥 Fenol antiséptico","ex.ether":"😷 Éter, un anestésico antiguo","ex.meth":"⚠️ Peligro: intoxicación por metanol",
  "v.c":"compuesto","v.kind":"tipo","v.pka":"pKₐ","v.mol":"cantidad","v.res":"resultado",
  "u.mol":"{n} moles",
  "w.cls.p":"alcohol primario","w.cls.s":"alcohol secundario","w.cls.t":"alcohol terciario","w.cls.ph":"fenol","w.cls.e":"éter","w.noh":"sin O–H",
  "w.h2":"{v} mL de H₂ ✔","w.salt":"{g} g de Na⁠OH ✔","w.fast":"turbio al instante ✔","w.slow":"turbio en ~5 min ✔","w.no":"sin cambio ✘",
  "t1.na":"{m} g de {f} son {n} moles. Cada O–H cede su H al sodio: 2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂, así que burbujean {h} moles de H₂ = {v} mL en condiciones normales.",
  "t1.nae":"{f} es un éter: no tiene O–H, así que el sodio no reacciona con él. Por eso el éter se seca guardándolo sobre hilo de sodio.",
  "t1.oh":"{m} g de {f} ({n} moles) son un fenol, bastante ácido para reaccionar con Na⁠OH: {n} moles de Na⁠OH = {g} g lo convierten en fenóxido de sodio, que se disuelve.",
  "t1.ohn":"La disolución de Na⁠OH no reacciona con {f}: los alcoholes (pKₐ de 16 a 18) son ácidos más débiles que el agua, y un éter no tiene O–H.",
  "t1.lf":"Prueba de Lucas: {f} es un alcohol terciario; su enlace C–OH se rompe con facilidad y da un carbocatión 3° estable, así que se enturbia al instante: {g} g de cloruro de alquilo a partir de {m} g.",
  "t1.ls":"Prueba de Lucas: {f} es un alcohol secundario; el carbocatión 2° se forma más despacio y la turbidez aparece en unos 5 minutos: {g} g de cloruro de alquilo a partir de {m} g.",
  "t1.ln":"{f}: no hay turbidez a temperatura ambiente. Los alcoholes primarios y el metanol reaccionan muy despacio en la prueba de Lucas; fenoles y éteres no la dan.",
  "t2.al":"Los grupos alquilo empujan electrones hacia el oxígeno (efecto +I), así que el ion alcóxido R–O⁻ es menos estable que el OH⁻. La acidez baja 1° > 2° > 3° (aquí pKₐ {k}): los alcoholes reaccionan con Na pero no con Na⁠OH.",
  "t2.ph":"En el ion fenóxido la carga negativa se reparte por el anillo por resonancia, así que el fenol (pKₐ 10) es mucho más ácido que los alcoholes. Un grupo –NO₂ atrae aún más carga y lo hace más fuerte (aquí pKₐ {k}).",
  "t2.e":"Un éter no tiene O–H: ni hidrógeno ácido ni puentes de hidrógeno entre sus moléculas. El éter dietílico hierve a 35 °C, muy por debajo del butan-1-ol (118 °C), que tiene la misma masa molar.",
  "t3":"Pregunta: ordena por acidez agua, etanol, fenol y 4-nitrofenol. (4-nitrofenol > fenol > agua > etanol: cuanto más se reparte la carga negativa del ion, más fuerte es el ácido.)",
  "t4.sanit":"El desinfectante de manos lleva entre 60 y 80 % de etanol o propan-2-ol. Mata los gérmenes dañando sus proteínas y sus capas de grasa. Es inflamable: mantenlo lejos de las llamas.",
  "t4.phenol":"El fenol (ácido carbólico) fue uno de los primeros antisépticos; Joseph Lister lo usó en cirugía en 1867. El fenol puro quema la piel, por eso hoy algunos desinfectantes usan derivados más suaves.",
  "t4.ether":"El éter dietílico se usó como anestésico en cirugía desde 1846. Lo sustituyeron medicamentos más seguros porque es muy inflamable e irrita las vías respiratorias.",
  "t4.meth":"El metanol (alcohol de madera) es venenoso: una pequeña cantidad ingerida puede causar ceguera o la muerte. El licor ilegal y el alcohol industrial pueden contenerlo, así que nunca se beben; quien se exponga necesita atención médica urgente.",
  "c.acid":"más ácido","c.noh":"sin O–H","c.h2":"el O–H da H₂","c.salt":"se forma fenóxido","c.cloud":"turbio: se forma R–Cl","c.nr":"no reacciona","c.lad":"pKₐ (menor = más ácido)",
  "q1.na":"En la pizarra: {m} g de {f} (M = {M} g/mol) reaccionan por completo con sodio. ¿Qué volumen de hidrógeno se forma en condiciones normales (22.4 L/mol)?",
  "q1.oh":"En la pizarra: {m} g de {f} (M = {M} g/mol) se neutralizan con Na⁠OH (40 g/mol). ¿Qué masa de Na⁠OH hace falta?",
  "q1.l":"En la pizarra: {m} g de {f} (M = {M} g/mol) reaccionan por completo con el reactivo de Lucas. ¿Qué masa de cloruro de alquilo se forma?",
  "q1n":"En la pizarra: {m} g de {f} (M = {M} g/mol) se mezclan con {rg}. ¿Qué se observa y por qué?",
  "s.n":"n = {m} ÷ {M} = {n} moles","s.h2":"H₂: {n} ÷ 2 = {h} moles → {h} × 22400 = {v} mL","s.naoh":"Na⁠OH: 1 : 1 → {n} × 40 = {g} g","s.rcl":"R–OH → R–Cl: masa molar = {M} − 17 + 35.5 = {Mp} g/mol",
  "s.why.e":"un éter no tiene O–H, así que no hay H que ceder","s.why.ph":"los fenoles no dan la prueba de Lucas","s.why.oh":"un alcohol es un ácido más débil que el agua, así que el Na⁠OH no le quita el H","s.why.l":"un alcohol primario no se enturbia a temperatura ambiente",
  "q2":"{m} g de etanol (M = 46 g/mol) reaccionan con sodio en exceso. ¿Qué volumen de H₂ se forma en condiciones normales?",
  "q3":"{m} g de fenol (M = 94 g/mol) se neutralizan exactamente con Na⁠OH. ¿Qué masa de Na⁠OH (40 g/mol) se usa?",
  "q4":"{m} g de 2-metilpropan-2-ol (M = 74 g/mol) se agitan con reactivo de Lucas. ¿Qué masa de 2-cloro-2-metilpropano se forma?"
 },
 hi:{
  "sw.n0":"मेथेनॉल","sw.n1":"एथेनॉल","sw.n2":"प्रोपेन-2-ऑल","sw.n3":"2-मेथिलप्रोपेन-2-ऑल","sw.n4":"फ़ीनॉल","sw.n5":"4-नाइट्रोफ़ीनॉल","sw.n6":"डाइएथिल ईथर","sw.rg0":"सोडियम धातु","sw.rg1":"सोडियम हाइड्रॉक्साइड विलयन","sw.rg2":"ल्यूकास अभिकर्मक (प्रबल हाइड्रोक्लोरिक अम्ल में ज़िंक क्लोराइड)","sw.sanit":"हैंड सैनिटाइज़र में ज़्यादातर एथेनॉल होता है।","sw.phenol":"फ़ीनॉल अस्पतालों के पहले रोगाणुरोधकों में से एक था।","sw.ether":"पहले ऑपरेशन के लिए मरीज़ों को बेहोश करने में ईथर का उपयोग होता था।","sw.meth":"मेथेनॉल पीने वाले ऐल्कोहॉल जैसा दिखता है, पर यह ज़हर है।","sw.board":"बोर्ड पर: {nm} ({f}), {m} g। अभिकर्मक: {rg}।","sw.na1":"सोडियम <b>O–H</b> समूह से H ले लेता है, और हाइड्रोजन गैस के बुलबुले निकलते हैं। कोई भी O–H चलेगा; ईथर में कोई O–H नहीं होता।","sw.naOk":"{nm} के हर 2 × {M} g से 22,400 mL हाइड्रोजन (मानक परिस्थितियों में) मिलती है, इसलिए {m} g से {m} × 22,400 ÷ {M2} {eq} <b>{V} mL</b> गैस मिलती है।","sw.naNo":"{Nm} में कोई O–H नहीं है (उसका ऑक्सीजन दो कार्बनों के बीच है), इसलिए <b>कुछ नहीं होता</b>। इसीलिए ईथर को सोडियम पर सुखाया जा सकता है।","sw.oh1":"केवल काफ़ी प्रबल अम्ल ही अपना H सोडियम हाइड्रॉक्साइड को देता है। <b>फ़ीनॉल</b> पर्याप्त अम्लीय हैं; ऐल्कोहॉल पानी से भी दुर्बल अम्ल हैं, और ईथर में O–H नहीं होता।","sw.ohOk":"{Nm} अभिक्रिया करता है: हर {M} g में 40 g सोडियम हाइड्रॉक्साइड लगता है, इसलिए {m} g में {m} × 40 ÷ {M} {eq} <b>{g} g</b> लगता है, और एक घुलने वाला लवण बनता है।","sw.ohAlc":"{Nm} एक ऐल्कोहॉल है, बहुत दुर्बल अम्ल, इसलिए <b>कुछ नहीं होता</b>।","sw.ohEth":"{Nm} एक ईथर है, इसमें O–H नहीं है, इसलिए <b>कुछ नहीं होता</b>।","sw.lu1":"ल्यूकास अभिकर्मक –OH को –Cl से बदल देता है, और नया क्लोराइड द्रव को <b>धुंधला</b> कर देता है। भीड़ वाले ऐल्कोहॉल (3°) तुरंत ऐसा करते हैं, 2° लगभग 5 मिनट में, 1° लगभग बिल्कुल नहीं।","sw.lu3":"{Nm} एक 3° ऐल्कोहॉल है: <b>तुरंत</b> धुंधला। हर {M} g से {Mp} g क्लोराइड बनता है, इसलिए {m} g से {m} × {Mp} ÷ {M} {eq} <b>{g} g</b> बनता है।","sw.lu2":"{Nm} एक 2° ऐल्कोहॉल है: <b>लगभग 5 मिनट में</b> धुंधला। हर {M} g से {Mp} g क्लोराइड बनता है, इसलिए {m} g से {m} × {Mp} ÷ {M} {eq} <b>{g} g</b> बनता है।","sw.luM":"{Nm} 1° ऐल्कोहॉल जैसा व्यवहार करता है: कमरे के ताप पर कोई धुंधलापन नहीं, इसलिए <b>कोई बदलाव नहीं</b>।","sw.luP":"{Nm} एक 1° ऐल्कोहॉल है: कमरे के ताप पर कोई धुंधलापन नहीं, इसलिए <b>कोई बदलाव नहीं</b>।","sw.luPh":"{Nm} एक फ़ीनॉल है, जो यह परीक्षण नहीं देता, इसलिए <b>कोई बदलाव नहीं</b>।","sw.luE":"{Nm} एक ईथर है, इसमें बदलने के लिए –OH नहीं है, इसलिए <b>कोई बदलाव नहीं</b>।","sw.safeNa":"सुरक्षा: सोडियम पानी के साथ ज़ोरदार अभिक्रिया करता है; इसे केवल शिक्षक ही संभालते हैं।","sw.safeMeth":"सुरक्षा: थोड़ा-सा मेथेनॉल निगलना भी अंधा कर सकता है या जान ले सकता है। अनजानी शराब कभी न पिएँ; जिस पर इसका असर हो उसे तुरंत डॉक्टर के पास ले जाएँ।","sw.safeFire":"सुरक्षा: {nm} आसानी से आग पकड़ता है; इसे लौ से दूर रखें।","sw.safePh":"सुरक्षा: शुद्ध फ़ीनॉल त्वचा जला देता है; इसे केवल प्रशिक्षित लोग ही संभालते हैं।","sw.try":"करके देखें: यौगिक वही रखें और अभिकर्मक बदलें, फिर तुलना करें कि क्या होता है।",
  "name":"ऐल्कोहॉल, फ़ीनॉल और ईथर",
  "fsub":"–OH समूह: ऐल्कोहॉल और फ़ीनॉल सोडियम से H₂ देते हैं; केवल फ़ीनॉल इतने अम्लीय हैं कि Na⁠OH से क्रिया करें; ईथर R–O–R में O–H नहीं होता",
  "idea":"ऐल्कोहॉल (R–OH) और फ़ीनॉल (Ar–OH) में हाइड्रॉक्सिल समूह होता है; ईथर (R–O–R′) में दो कार्बन समूहों के बीच ऑक्सीजन होती है और कोई O–H नहीं। O–H बंध ध्रुवीय है, इसलिए H, H⁺ बनकर निकल सकता है। ऐल्किल समूह ऑक्सीजन की ओर इलेक्ट्रॉन धकेलते हैं (+I प्रभाव), इसलिए ऐल्कॉक्साइड आयन अस्थिर हैं और ऐल्कोहॉल जल से दुर्बल अम्ल हैं: अम्लता 1° से 2° और 3° की ओर घटती है। फ़ीनॉक्साइड आयन में ऋण आवेश अनुनाद द्वारा बेंज़ीन वलय में फैल जाता है, इसलिए फ़ीनॉल (pKₐ 10) एथेनॉल से लगभग दस लाख गुना अधिक अम्लीय है, और इलेक्ट्रॉन खींचने वाले –NO₂ समूह उसे और प्रबल बनाते हैं। हर O–H यौगिक सोडियम धातु से हाइड्रोजन देता है; केवल फ़ीनॉल Na⁠OH विलयन से क्रिया करते हैं। ल्यूकास परीक्षण (सांद्र H⁠Cl में Zn⁠Cl₂) ऐल्कोहॉलों को पहचानता है: 3° तुरंत धुंधला होता है, 2° लगभग 5 मिनट में, 1° कमरे के ताप पर नहीं।",
  "p.c":"यौगिक","p.r":"अभिकर्मक","p.m":"यौगिक का द्रव्यमान",
  "ex.sanit":"🧴 हैंड सैनिटाइज़र (एथेनॉल)","ex.phenol":"🏥 पूतिरोधी फ़ीनॉल","ex.ether":"😷 ईथर, एक पुराना निश्चेतक","ex.meth":"⚠️ मेथेनॉल विषाक्तता की चेतावनी",
  "v.c":"यौगिक","v.kind":"प्रकार","v.pka":"pKₐ","v.mol":"मात्रा","v.res":"परिणाम",
  "u.mol":"{n} मोल",
  "w.cls.p":"प्राथमिक ऐल्कोहॉल","w.cls.s":"द्वितीयक ऐल्कोहॉल","w.cls.t":"तृतीयक ऐल्कोहॉल","w.cls.ph":"फ़ीनॉल","w.cls.e":"ईथर","w.noh":"O–H नहीं",
  "w.h2":"{v} mL H₂ ✔","w.salt":"{g} g Na⁠OH लगा ✔","w.fast":"तुरंत धुंधला ✔","w.slow":"~5 मिनट में धुंधला ✔","w.no":"कोई परिवर्तन नहीं ✘",
  "t1.na":"{m} g {f} = {n} मोल। हर O–H अपना H सोडियम को देता है: 2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂, इसलिए {h} मोल H₂ = मानक ताप-दाब पर {v} mL बुलबुलों में निकलती है।",
  "t1.nae":"{f} एक ईथर है: इसमें O–H नहीं है, इसलिए सोडियम इससे क्रिया नहीं करता। इसी कारण ईथर को सोडियम तार पर रखकर सुखाया जाता है।",
  "t1.oh":"{m} g {f} ({n} मोल) एक फ़ीनॉल है, जो Na⁠OH से क्रिया करने लायक अम्लीय है: {n} मोल Na⁠OH = {g} g इसे सोडियम फ़ीनॉक्साइड लवण में बदल देता है, जो घुल जाता है।",
  "t1.ohn":"Na⁠OH विलयन {f} से क्रिया नहीं करता: ऐल्कोहॉल (pKₐ लगभग 16–18) जल से दुर्बल अम्ल हैं, और ईथर में O–H होता ही नहीं।",
  "t1.lf":"ल्यूकास परीक्षण: {f} तृतीयक ऐल्कोहॉल है, इसलिए इसका C–OH बंध आसानी से टूटकर स्थायी 3° कार्बधनायन बनाता है और विलयन तुरंत धुंधला हो जाता है: {m} g से {g} g ऐल्किल क्लोराइड।",
  "t1.ls":"ल्यूकास परीक्षण: {f} द्वितीयक ऐल्कोहॉल है; 2° कार्बधनायन धीरे बनता है, इसलिए लगभग 5 मिनट में धुंधलापन आता है: {m} g से {g} g ऐल्किल क्लोराइड।",
  "t1.ln":"{f}: कमरे के ताप पर कोई धुंधलापन नहीं। प्राथमिक ऐल्कोहॉल और मेथेनॉल ल्यूकास परीक्षण में बहुत धीमे होते हैं, और फ़ीनॉल व ईथर यह परीक्षण नहीं देते।",
  "t2.al":"ऐल्किल समूह ऑक्सीजन की ओर इलेक्ट्रॉन धकेलते हैं (+I प्रभाव), इसलिए ऐल्कॉक्साइड आयन R–O⁻, OH⁻ से कम स्थायी है। अम्लता 1° > 2° > 3° (यहाँ pKₐ {k}): ऐल्कोहॉल Na से क्रिया करते हैं, Na⁠OH से नहीं।",
  "t2.ph":"फ़ीनॉक्साइड आयन में ऋण आवेश अनुनाद द्वारा वलय में फैलता है, इसलिए फ़ीनॉल (pKₐ 10) ऐल्कोहॉलों से कहीं अधिक अम्लीय है। –NO₂ समूह आवेश को और खींचकर उसे और प्रबल बनाता है (यहाँ pKₐ {k})।",
  "t2.e":"ईथर में O–H नहीं होता: न अम्लीय हाइड्रोजन, न अणुओं के बीच हाइड्रोजन बंध। डाइएथिल ईथर 35 °C पर उबलता है, जबकि समान मोलर द्रव्यमान वाला ब्यूटेन-1-ऑल 118 °C पर।",
  "t3":"पूछिए: जल, एथेनॉल, फ़ीनॉल और 4-नाइट्रोफ़ीनॉल को अम्लता के क्रम में रखो। (4-नाइट्रोफ़ीनॉल > फ़ीनॉल > जल > एथेनॉल: आयन का ऋण आवेश जितना अधिक फैले, अम्ल उतना प्रबल।)",
  "t4.sanit":"हैंड सैनिटाइज़र में 60–80% एथेनॉल या प्रोपेन-2-ऑल होता है। यह रोगाणुओं के प्रोटीन और वसा-परत को नष्ट करके उन्हें मारता है। यह ज्वलनशील है, इसलिए लौ से दूर रखें।",
  "t4.phenol":"फ़ीनॉल (कार्बोलिक अम्ल) पहले पूतिरोधियों में से था; जोसेफ़ लिस्टर ने 1867 में शल्यचिकित्सा में इसका उपयोग किया। शुद्ध फ़ीनॉल त्वचा को जलाता है, इसलिए आज कुछ विसंक्रामकों में इसके हल्के यौगिक प्रयुक्त होते हैं।",
  "t4.ether":"डाइएथिल ईथर 1846 से शल्यचिकित्सा में निश्चेतक के रूप में प्रयुक्त हुआ। अधिक सुरक्षित दवाओं ने इसकी जगह ली, क्योंकि यह बहुत ज्वलनशील है और श्वसन मार्ग में जलन करता है।",
  "t4.meth":"मेथेनॉल (काष्ठ स्पिरिट) विषैला है: थोड़ी-सी मात्रा निगलने से भी अंधापन या मृत्यु हो सकती है। अवैध शराब और औद्योगिक स्पिरिट में यह हो सकता है, इसलिए इन्हें कभी न पिएँ; संपर्क में आए व्यक्ति को तुरंत चिकित्सा सहायता चाहिए।",
  "c.acid":"अधिक अम्लीय","c.noh":"O–H नहीं","c.h2":"O–H से H₂","c.salt":"फ़ीनॉक्साइड बना","c.cloud":"धुंधला: R–Cl बना","c.nr":"कोई क्रिया नहीं","c.lad":"pKₐ (कम = अधिक अम्लीय)",
  "q1.na":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) सोडियम से पूरी क्रिया करता है। मानक ताप-दाब (22.4 L/मोल) पर कितनी हाइड्रोजन बनेगी?",
  "q1.oh":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) को Na⁠OH (40 ग्राम/मोल) से उदासीन किया जाता है। कितना Na⁠OH चाहिए?",
  "q1.l":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) ल्यूकास अभिकर्मक से पूरी क्रिया करता है। कितना ऐल्किल क्लोराइड बनेगा?",
  "q1n":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) को {rg} से मिलाया जाता है। क्या दिखेगा और क्यों?",
  "s.n":"n = {m} ÷ {M} = {n} मोल","s.h2":"H₂: {n} ÷ 2 = {h} मोल → {h} × 22400 = {v} mL","s.naoh":"Na⁠OH: 1 : 1 → {n} × 40 = {g} g","s.rcl":"R–OH → R–Cl: M = {M} − 17 + 35.5 = {Mp} ग्राम/मोल",
  "s.why.e":"ईथर में O–H नहीं, इसलिए देने के लिए कोई H नहीं","s.why.ph":"फ़ीनॉल ल्यूकास परीक्षण नहीं देते","s.why.oh":"ऐल्कोहॉल जल से दुर्बल अम्ल है, इसलिए Na⁠OH उसका H नहीं हटाता","s.why.l":"प्राथमिक ऐल्कोहॉल कमरे के ताप पर धुंधलापन नहीं देता",
  "q2":"{m} g एथेनॉल (M = 46 ग्राम/मोल) अधिक सोडियम से क्रिया करता है। मानक ताप-दाब पर कितनी H₂ बनेगी?",
  "q3":"{m} g फ़ीनॉल (M = 94 ग्राम/मोल) को Na⁠OH से ठीक उदासीन किया जाता है। कितना Na⁠OH (40 ग्राम/मोल) लगेगा?",
  "q4":"{m} g 2-मेथिलप्रोपेन-2-ऑल (M = 74 ग्राम/मोल) को ल्यूकास अभिकर्मक से हिलाया जाता है। कितना 2-क्लोरो-2-मेथिलप्रोपेन बनेगा?"
 },
 te:{
  "sw.n0":"మిథనాల్","sw.n1":"ఇథనాల్","sw.n2":"ప్రొపేన్-2-ఆల్","sw.n3":"2-మిథైల్‌ప్రొపేన్-2-ఆల్","sw.n4":"ఫినాల్","sw.n5":"4-నైట్రోఫినాల్","sw.n6":"డైఇథైల్ ఈథర్","sw.rg0":"సోడియం లోహం","sw.rg1":"సోడియం హైడ్రాక్సైడ్ ద్రావణం","sw.rg2":"లూకాస్ కారకం (గాఢ హైడ్రోక్లోరిక్ ఆమ్లంలో జింక్ క్లోరైడ్)","sw.sanit":"హ్యాండ్ శానిటైజర్‌లో ఎక్కువగా ఇథనాల్ ఉంటుంది.","sw.phenol":"ఆసుపత్రుల్లో వాడిన మొదటి క్రిమినాశకాల్లో ఫినాల్ ఒకటి.","sw.ether":"ఒకప్పుడు శస్త్రచికిత్సకు రోగులను నిద్రపుచ్చడానికి ఈథర్ వాడేవారు.","sw.meth":"మిథనాల్ తాగే ఆల్కహాల్ లాగా కనిపిస్తుంది, కానీ అది విషం.","sw.board":"బోర్డు: {nm} ({f}), {m} g. కారకం: {rg}.","sw.na1":"సోడియం <b>O–H</b> సమూహం నుంచి H తీసుకుంటుంది, హైడ్రోజన్ వాయువు బుడగలుగా వస్తుంది. ఏ O–H అయినా సరే; ఈథర్‌లో ఒక్కటీ లేదు.","sw.naOk":"{nm}: ప్రతి 2 × {M} g నుంచి 22,400 mL హైడ్రోజన్ (ప్రమాణ పరిస్థితుల్లో) వస్తుంది, కాబట్టి {m} g నుంచి {m} × 22,400 ÷ {M2} {eq} <b>{V} mL</b> వాయువు వస్తుంది.","sw.naNo":"{Nm}: O–H లేదు (దాని ఆక్సిజన్ రెండు కార్బన్‌ల మధ్య ఉంది), కాబట్టి <b>ఏమీ జరగదు</b>. అందుకే ఈథర్‌ను సోడియం మీద ఆరబెట్టవచ్చు.","sw.oh1":"బాగా బలమైన ఆమ్లం మాత్రమే తన H ని సోడియం హైడ్రాక్సైడ్‌కు ఇస్తుంది. <b>ఫినాల్‌లు</b> తగినంత ఆమ్లయుతం; ఆల్కహాల్‌లు నీటి కంటే బలహీన ఆమ్లాలు, ఈథర్‌లలో O–H లేదు.","sw.ohOk":"{Nm} చర్య జరుపుతుంది: ప్రతి {M} g కి 40 g సోడియం హైడ్రాక్సైడ్ ఖర్చవుతుంది, కాబట్టి {m} g కి {m} × 40 ÷ {M} {eq} <b>{g} g</b> ఖర్చవుతుంది, కరిగే లవణం ఏర్పడుతుంది.","sw.ohAlc":"{Nm} ఒక ఆల్కహాల్, చాలా బలహీన ఆమ్లం, కాబట్టి <b>ఏమీ జరగదు</b>.","sw.ohEth":"{Nm} ఒక ఈథర్, దీనిలో O–H లేదు, కాబట్టి <b>ఏమీ జరగదు</b>.","sw.lu1":"లూకాస్ కారకం –OH స్థానంలో –Cl ని పెడుతుంది, కొత్త క్లోరైడ్ ద్రవాన్ని <b>మబ్బుగా</b> చేస్తుంది. రద్దీగా ఉండే ఆల్కహాల్‌లు (3°) వెంటనే, 2° సుమారు 5 నిమిషాల్లో, 1° దాదాపు అసలు చేయవు.","sw.lu3":"{Nm} ఒక 3° ఆల్కహాల్: <b>వెంటనే</b> మబ్బు. ప్రతి {M} g నుంచి {Mp} g క్లోరైడ్ వస్తుంది, కాబట్టి {m} g నుంచి {m} × {Mp} ÷ {M} {eq} <b>{g} g</b> వస్తుంది.","sw.lu2":"{Nm} ఒక 2° ఆల్కహాల్: <b>సుమారు 5 నిమిషాల్లో</b> మబ్బు. ప్రతి {M} g నుంచి {Mp} g క్లోరైడ్ వస్తుంది, కాబట్టి {m} g నుంచి {m} × {Mp} ÷ {M} {eq} <b>{g} g</b> వస్తుంది.","sw.luM":"{Nm} 1° ఆల్కహాల్ లాగా ప్రవర్తిస్తుంది: గది ఉష్ణోగ్రత వద్ద మబ్బు రాదు, కాబట్టి <b>మార్పు లేదు</b>.","sw.luP":"{Nm} ఒక 1° ఆల్కహాల్: గది ఉష్ణోగ్రత వద్ద మబ్బు రాదు, కాబట్టి <b>మార్పు లేదు</b>.","sw.luPh":"{Nm} ఒక ఫినాల్, ఇది ఈ పరీక్ష ఇవ్వదు, కాబట్టి <b>మార్పు లేదు</b>.","sw.luE":"{Nm} ఒక ఈథర్, మార్చడానికి –OH లేదు, కాబట్టి <b>మార్పు లేదు</b>.","sw.safeNa":"భద్రత: సోడియం నీటితో తీవ్రంగా చర్య జరుపుతుంది; ఉపాధ్యాయుడు మాత్రమే దాన్ని పట్టుకోవాలి.","sw.safeMeth":"భద్రత: కొంచెం మిథనాల్ మింగినా కళ్ళు పోవచ్చు లేదా ప్రాణం పోవచ్చు. తెలియని మద్యం ఎప్పుడూ తాగకండి; దీని బారిన పడిన వారికి వెంటనే డాక్టర్ అవసరం.","sw.safeFire":"భద్రత: {nm} సులభంగా మంట అంటుకుంటుంది; దాన్ని మంటలకు దూరంగా ఉంచండి.","sw.safePh":"భద్రత: స్వచ్ఛమైన ఫినాల్ చర్మాన్ని కాలుస్తుంది; శిక్షణ పొందినవారు మాత్రమే దాన్ని వాడాలి.","sw.try":"ప్రయత్నించండి: సమ్మేళనాన్ని అలాగే ఉంచి కారకాన్ని మార్చండి, ఏం జరుగుతుందో పోల్చండి.",
  "name":"ఆల్కహాల్‌లు, ఫినాల్‌లు, ఈథర్‌లు",
  "fsub":"–OH సమూహం: ఆల్కహాల్‌లు, ఫినాల్‌లు సోడియంతో H₂ ఇస్తాయి; ఫినాల్‌లు మాత్రమే Na⁠OH తో చర్య జరిపేంత ఆమ్లత్వం కలిగి ఉంటాయి; ఈథర్ R–O–R లో O–H ఉండదు",
  "idea":"ఆల్కహాల్‌లు (R–OH), ఫినాల్‌లు (Ar–OH) హైడ్రాక్సిల్ సమూహాన్ని కలిగి ఉంటాయి; ఈథర్‌లలో (R–O–R′) రెండు కార్బన్ సమూహాల మధ్య ఆక్సిజన్ ఉంటుంది, O–H ఉండదు. O–H బంధం ధ్రువీయం, కాబట్టి H, H⁺ గా విడిపోగలదు. ఆల్కైల్ సమూహాలు ఆక్సిజన్ వైపు ఎలక్ట్రాన్లను నెడతాయి (+I ప్రభావం), కాబట్టి ఆల్కాక్సైడ్ అయాన్లు అస్థిరం, ఆల్కహాల్‌లు నీటి కంటే బలహీన ఆమ్లాలు: ఆమ్లత్వం 1° నుంచి 2°, 3° కి తగ్గుతుంది. ఫినాక్సైడ్ అయాన్‌లో రుణ ఆవేశం అనునాదం ద్వారా బెంజీన్ వలయంలోకి వ్యాపిస్తుంది, కాబట్టి ఫినాల్ (pKₐ 10) ఇథనాల్ కంటే సుమారు పది లక్షల రెట్లు ఎక్కువ ఆమ్లత్వం కలది; ఎలక్ట్రాన్లను లాగే –NO₂ సమూహాలు దాన్ని ఇంకా బలంగా చేస్తాయి. O–H ఉన్న ప్రతి సమ్మేళనం సోడియం లోహంతో హైడ్రోజన్ ఇస్తుంది; ఫినాల్‌లు మాత్రమే Na⁠OH ద్రావణంతో చర్య జరుపుతాయి. లూకాస్ పరీక్ష (గాఢ H⁠Cl లో Zn⁠Cl₂) ఆల్కహాల్‌లను గుర్తిస్తుంది: 3° వెంటనే మబ్బుగా మారుతుంది, 2° సుమారు 5 నిమిషాల్లో, 1° గది ఉష్ణోగ్రత వద్ద మారదు.",
  "p.c":"సమ్మేళనం","p.r":"కారకం","p.m":"సమ్మేళనం ద్రవ్యరాశి",
  "ex.sanit":"🧴 హ్యాండ్ శానిటైజర్ (ఇథనాల్)","ex.phenol":"🏥 పూతిరోధక ఫినాల్","ex.ether":"😷 ఈథర్, పాత మత్తుమందు","ex.meth":"⚠️ మిథనాల్ విష హెచ్చరిక",
  "v.c":"సమ్మేళనం","v.kind":"రకం","v.pka":"pKₐ","v.mol":"పరిమాణం","v.res":"ఫలితం",
  "u.mol":"{n} మోల్",
  "w.cls.p":"ప్రాథమిక ఆల్కహాల్","w.cls.s":"ద్వితీయ ఆల్కహాల్","w.cls.t":"తృతీయ ఆల్కహాల్","w.cls.ph":"ఫినాల్","w.cls.e":"ఈథర్","w.noh":"O–H లేదు",
  "w.h2":"{v} mL H₂ ✔","w.salt":"{g} g Na⁠OH వాడబడింది ✔","w.fast":"వెంటనే మబ్బు ✔","w.slow":"~5 నిమిషాల్లో మబ్బు ✔","w.no":"మార్పు లేదు ✘",
  "t1.na":"{m} g {f} = {n} మోల్. ప్రతి O–H తన H ను సోడియంకు ఇస్తుంది: 2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂, కాబట్టి {h} మోల్ H₂ = ప్రమాణ ఉష్ణోగ్రత పీడనాల వద్ద {v} mL బుడగలుగా వస్తుంది.",
  "t1.nae":"{f} ఒక ఈథర్: దీనిలో O–H లేదు, కాబట్టి సోడియం దీనితో చర్య జరపదు. అందుకే ఈథర్‌ను సోడియం తీగపై ఉంచి నీరు లేకుండా చేస్తారు.",
  "t1.oh":"{m} g {f} ({n} మోల్) ఒక ఫినాల్, Na⁠OH తో చర్య జరిపేంత ఆమ్లత్వం కలది: {n} మోల్ Na⁠OH = {g} g దాన్ని కరిగే సోడియం ఫినాక్సైడ్ లవణంగా మారుస్తుంది.",
  "t1.ohn":"Na⁠OH ద్రావణం {f} తో చర్య జరపదు: ఆల్కహాల్‌లు (pKₐ సుమారు 16–18) నీటి కంటే బలహీన ఆమ్లాలు, ఈథర్‌లో అసలు O–H లేదు.",
  "t1.lf":"లూకాస్ పరీక్ష: {f} తృతీయ ఆల్కహాల్, కాబట్టి దాని C–OH బంధం సులభంగా విడిపోయి స్థిరమైన 3° కార్బోకాటయాన్ ఏర్పడుతుంది, ద్రావణం వెంటనే మబ్బుగా మారుతుంది: {m} g నుంచి {g} g ఆల్కైల్ క్లోరైడ్.",
  "t1.ls":"లూకాస్ పరీక్ష: {f} ద్వితీయ ఆల్కహాల్; 2° కార్బోకాటయాన్ నెమ్మదిగా ఏర్పడుతుంది, కాబట్టి సుమారు 5 నిమిషాల్లో మబ్బు వస్తుంది: {m} g నుంచి {g} g ఆల్కైల్ క్లోరైడ్.",
  "t1.ln":"{f}: గది ఉష్ణోగ్రత వద్ద మబ్బు రాదు. ప్రాథమిక ఆల్కహాల్‌లు, మిథనాల్ లూకాస్ పరీక్షలో చాలా నెమ్మదిగా చర్య జరుపుతాయి; ఫినాల్‌లు, ఈథర్‌లు ఈ పరీక్ష ఇవ్వవు.",
  "t2.al":"ఆల్కైల్ సమూహాలు ఆక్సిజన్ వైపు ఎలక్ట్రాన్లను నెడతాయి (+I ప్రభావం), కాబట్టి ఆల్కాక్సైడ్ అయాన్ R–O⁻, OH⁻ కంటే తక్కువ స్థిరం. ఆమ్లత్వం 1° > 2° > 3° (ఇక్కడ pKₐ {k}): ఆల్కహాల్‌లు Na తో చర్య జరుపుతాయి, Na⁠OH తో కాదు.",
  "t2.ph":"ఫినాక్సైడ్ అయాన్‌లో రుణ ఆవేశం అనునాదం ద్వారా వలయంలోకి వ్యాపిస్తుంది, కాబట్టి ఫినాల్ (pKₐ 10) ఆల్కహాల్‌ల కంటే చాలా ఎక్కువ ఆమ్లత్వం కలది. –NO₂ సమూహం ఆవేశాన్ని ఇంకా లాగి దాన్ని మరింత బలంగా చేస్తుంది (ఇక్కడ pKₐ {k}).",
  "t2.e":"ఈథర్‌లో O–H లేదు: ఆమ్ల హైడ్రోజన్ గానీ, అణువుల మధ్య హైడ్రోజన్ బంధం గానీ లేవు. డైఇథైల్ ఈథర్ 35 °C వద్ద మరుగుతుంది, అదే మోలార్ ద్రవ్యరాశి గల బ్యూటాన్-1-ఆల్ 118 °C వద్ద.",
  "t3":"అడగండి: నీరు, ఇథనాల్, ఫినాల్, 4-నైట్రోఫినాల్‌లను ఆమ్లత్వ క్రమంలో అమర్చండి. (4-నైట్రోఫినాల్ > ఫినాల్ > నీరు > ఇథనాల్: అయాన్ రుణ ఆవేశం ఎంత ఎక్కువ వ్యాపిస్తే ఆమ్లం అంత బలం.)",
  "t4.sanit":"హ్యాండ్ శానిటైజర్‌లో 60–80% ఇథనాల్ లేదా ప్రొపాన్-2-ఆల్ ఉంటుంది. ఇది సూక్ష్మజీవుల ప్రోటీన్‌లు, కొవ్వు పొరలను దెబ్బతీసి వాటిని చంపుతుంది. ఇది మండే పదార్థం, మంటకు దూరంగా ఉంచండి.",
  "t4.phenol":"ఫినాల్ (కార్బాలిక్ ఆమ్లం) మొదటి పూతిరోధకాలలో ఒకటి; జోసెఫ్ లిస్టర్ 1867 లో శస్త్రచికిత్సలో దీన్ని వాడారు. శుద్ధ ఫినాల్ చర్మాన్ని కాలుస్తుంది, అందుకే నేడు కొన్ని క్రిమిసంహారకాల్లో తేలికపాటి ఫినాల్ ఉత్పన్నాలు వాడతారు.",
  "t4.ether":"డైఇథైల్ ఈథర్ 1846 నుంచి శస్త్రచికిత్సలో మత్తుమందుగా వాడబడింది. ఇది చాలా సులభంగా మండుతుంది, శ్వాసనాళాలను చికాకుపెడుతుంది కాబట్టి సురక్షితమైన మందులు దాని స్థానం తీసుకున్నాయి.",
  "t4.meth":"మిథనాల్ (చెక్క స్పిరిట్) విషం: కొద్ది మొత్తం మింగినా అంధత్వం లేదా మరణం రావచ్చు. నాటు సారా, పారిశ్రామిక స్పిరిట్‌లో ఇది ఉండవచ్చు, కాబట్టి వాటిని ఎప్పుడూ తాగకండి; ప్రభావితులకు వెంటనే వైద్య సహాయం అవసరం.",
  "c.acid":"ఎక్కువ ఆమ్లత్వం","c.noh":"O–H లేదు","c.h2":"O–H నుంచి H₂","c.salt":"ఫినాక్సైడ్ ఏర్పడింది","c.cloud":"మబ్బు: R–Cl ఏర్పడింది","c.nr":"చర్య లేదు","c.lad":"pKₐ (తక్కువ = ఎక్కువ ఆమ్లత్వం)",
  "q1.na":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) సోడియంతో పూర్తిగా చర్య జరుపుతుంది. ప్రమాణ ఉష్ణోగ్రత పీడనాల వద్ద (22.4 L/మోల్) ఎంత హైడ్రోజన్ ఏర్పడుతుంది?",
  "q1.oh":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) ను Na⁠OH (40 గ్రా/మోల్) తో తటస్థీకరిస్తారు. ఎంత Na⁠OH కావాలి?",
  "q1.l":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) లూకాస్ కారకంతో పూర్తిగా చర్య జరుపుతుంది. ఎంత ఆల్కైల్ క్లోరైడ్ ఏర్పడుతుంది?",
  "q1n":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) ను {rg} తో కలుపుతారు. ఏమి కనిపిస్తుంది, ఎందుకు?",
  "s.n":"n = {m} ÷ {M} = {n} మోల్","s.h2":"H₂: {n} ÷ 2 = {h} మోల్ → {h} × 22400 = {v} mL","s.naoh":"Na⁠OH: 1 : 1 → {n} × 40 = {g} g","s.rcl":"R–OH → R–Cl: M = {M} − 17 + 35.5 = {Mp} గ్రా/మోల్",
  "s.why.e":"ఈథర్‌లో O–H లేదు, కాబట్టి ఇవ్వడానికి H లేదు","s.why.ph":"ఫినాల్‌లు లూకాస్ పరీక్ష ఇవ్వవు","s.why.oh":"ఆల్కహాల్ నీటి కంటే బలహీన ఆమ్లం, కాబట్టి Na⁠OH దాని H ను తీయదు","s.why.l":"ప్రాథమిక ఆల్కహాల్ గది ఉష్ణోగ్రత వద్ద మబ్బు ఇవ్వదు",
  "q2":"{m} g ఇథనాల్ (M = 46 గ్రా/మోల్) అధిక సోడియంతో చర్య జరుపుతుంది. ప్రమాణ ఉష్ణోగ్రత పీడనాల వద్ద ఎంత H₂ ఏర్పడుతుంది?",
  "q3":"{m} g ఫినాల్ (M = 94 గ్రా/మోల్) ను Na⁠OH తో సరిగ్గా తటస్థీకరిస్తారు. ఎంత Na⁠OH (40 గ్రా/మోల్) వాడతారు?",
  "q4":"{m} g 2-మిథైల్‌ప్రొపాన్-2-ఆల్ (M = 74 గ్రా/మోల్) ను లూకాస్ కారకంతో కుదుపుతారు. ఎంత 2-క్లోరో-2-మిథైల్‌ప్రొపేన్ ఏర్పడుతుంది?"
 },
 ta:{
  "sw.n0":"மெத்தனால்","sw.n1":"எத்தனால்","sw.n2":"புரொப்பேன்-2-ஆல்","sw.n3":"2-மெத்தில்புரொப்பேன்-2-ஆல்","sw.n4":"ஃபீனால்","sw.n5":"4-நைட்ரோஃபீனால்","sw.n6":"டைஎத்தில் ஈதர்","sw.rg0":"சோடியம் உலோகம்","sw.rg1":"சோடியம் ஹைட்ராக்சைடு கரைசல்","sw.rg2":"லூகாஸ் வினைப்பொருள் (அடர் ஹைட்ரோகுளோரிக் அமிலத்தில் துத்தநாகக் குளோரைடு)","sw.sanit":"கைச் சுத்திகரிப்பானில் பெரும்பாலும் எத்தனால் உள்ளது.","sw.phenol":"மருத்துவமனைகளின் முதல் கிருமிநாசினிகளில் ஃபீனாலும் ஒன்று.","sw.ether":"ஒருகாலத்தில் அறுவைச் சிகிச்சைக்கு நோயாளிகளை உறங்கவைக்க ஈதர் பயன்பட்டது.","sw.meth":"மெத்தனால் குடிக்கும் ஆல்கஹால் போலத் தெரியும், ஆனால் அது நஞ்சு.","sw.board":"பலகை: {nm} ({f}), {m} g. வினைப்பொருள்: {rg}.","sw.na1":"சோடியம் <b>O–H</b> தொகுதியிலிருந்து H ஐ எடுக்கிறது, ஹைட்ரஜன் வாயு குமிழ்களாக வெளியேறுகிறது. எந்த O–H உம் போதும்; ஈதரில் ஒன்றுகூட இல்லை.","sw.naOk":"{nm}: ஒவ்வொரு 2 × {M} g உம் 22,400 mL ஹைட்ரஜன் (திட்ட நிலைகளில்) தருகிறது, எனவே {m} g தருவது {m} × 22,400 ÷ {M2} {eq} <b>{V} mL</b> வாயு.","sw.naNo":"{Nm}: O–H இல்லை (அதன் ஆக்சிஜன் இரண்டு கார்பன்களுக்கு இடையே உள்ளது), எனவே <b>எதுவும் நடப்பதில்லை</b>. அதனால்தான் ஈதரைச் சோடியம் மீது உலர்த்தலாம்.","sw.oh1":"ஓரளவு வலிமையான அமிலம் மட்டுமே தன் H ஐச் சோடியம் ஹைட்ராக்சைடுக்குத் தரும். <b>ஃபீனால்கள்</b> போதுமான அமிலத்தன்மை உடையவை; ஆல்கஹால்கள் நீரை விட வலிமை குறைந்த அமிலங்கள், ஈதர்களில் O–H இல்லை.","sw.ohOk":"{Nm} வினைபுரிகிறது: ஒவ்வொரு {M} g க்கும் 40 g சோடியம் ஹைட்ராக்சைடு செலவாகிறது, எனவே {m} g க்குச் செலவாவது {m} × 40 ÷ {M} {eq} <b>{g} g</b>; கரையும் உப்பு உருவாகிறது.","sw.ohAlc":"{Nm} ஓர் ஆல்கஹால், மிகவும் வலிமை குறைந்த அமிலம், எனவே <b>எதுவும் நடப்பதில்லை</b>.","sw.ohEth":"{Nm} ஓர் ஈதர், அதில் O–H இல்லை, எனவே <b>எதுவும் நடப்பதில்லை</b>.","sw.lu1":"லூகாஸ் வினைப்பொருள் –OH க்குப் பதில் –Cl ஐ வைக்கிறது, புதிய குளோரைடு திரவத்தைக் <b>கலங்கலாக்குகிறது</b>. நெருக்கமான ஆல்கஹால்கள் (3°) உடனே, 2° ஏறக்குறைய 5 நிமிடங்களில், 1° ஏறக்குறைய இல்லவே இல்லை.","sw.lu3":"{Nm} ஒரு 3° ஆல்கஹால்: <b>உடனே</b> கலங்கல். ஒவ்வொரு {M} g உம் {Mp} g குளோரைடு தருகிறது, எனவே {m} g தருவது {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.lu2":"{Nm} ஒரு 2° ஆல்கஹால்: <b>ஏறக்குறைய 5 நிமிடங்களில்</b> கலங்கல். ஒவ்வொரு {M} g உம் {Mp} g குளோரைடு தருகிறது, எனவே {m} g தருவது {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.luM":"{Nm} 1° ஆல்கஹால் போலச் செயல்படுகிறது: அறை வெப்பநிலையில் கலங்கல் இல்லை, எனவே <b>மாற்றம் இல்லை</b>.","sw.luP":"{Nm} ஒரு 1° ஆல்கஹால்: அறை வெப்பநிலையில் கலங்கல் இல்லை, எனவே <b>மாற்றம் இல்லை</b>.","sw.luPh":"{Nm} ஒரு ஃபீனால், இது இந்தச் சோதனையைத் தராது, எனவே <b>மாற்றம் இல்லை</b>.","sw.luE":"{Nm} ஓர் ஈதர், மாற்றுவதற்கு –OH இல்லை, எனவே <b>மாற்றம் இல்லை</b>.","sw.safeNa":"பாதுகாப்பு: சோடியம் நீருடன் கடுமையாக வினைபுரியும்; ஆசிரியர் மட்டுமே அதைக் கையாள வேண்டும்.","sw.safeMeth":"பாதுகாப்பு: சிறிதளவு மெத்தனால் விழுங்கினாலும் பார்வை போகலாம் அல்லது உயிர் போகலாம். தெரியாத மதுவை ஒருபோதும் குடிக்காதீர்கள்; பாதிக்கப்பட்டவருக்கு உடனே மருத்துவர் தேவை.","sw.safeFire":"பாதுகாப்பு: {nm} எளிதில் தீப்பிடிக்கும்; அதைச் சுடர்களிலிருந்து தள்ளி வையுங்கள்.","sw.safePh":"பாதுகாப்பு: தூய ஃபீனால் தோலைச் சுடும்; பயிற்சி பெற்றவர்கள் மட்டுமே அதைக் கையாள வேண்டும்.","sw.try":"முயன்று பாருங்கள்: சேர்மத்தை அப்படியே வைத்து வினைப்பொருளை மாற்றி, என்ன நடக்கிறது என்று ஒப்பிடுங்கள்.",
  "name":"ஆல்கஹால்கள், ஃபீனால்கள், ஈதர்கள்",
  "fsub":"–OH தொகுதி: ஆல்கஹால்களும் ஃபீனால்களும் சோடியத்துடன் H₂ தருகின்றன; ஃபீனால்கள் மட்டுமே Na⁠OH உடன் வினைபுரியும் அளவு அமிலத்தன்மை கொண்டவை; ஈதர் R–O–R இல் O–H இல்லை",
  "idea":"ஆல்கஹால்கள் (R–OH), ஃபீனால்கள் (Ar–OH) ஹைட்ராக்சில் தொகுதியைக் கொண்டுள்ளன; ஈதர்களில் (R–O–R′) இரண்டு கார்பன் தொகுதிகளுக்கு இடையே ஆக்சிஜன் உள்ளது, O–H இல்லை. O–H பிணைப்பு முனைவுள்ளது, எனவே H, H⁺ ஆக வெளியேறலாம். ஆல்கைல் தொகுதிகள் ஆக்சிஜனை நோக்கி எலக்ட்ரான்களைத் தள்ளுகின்றன (+I விளைவு), எனவே ஆல்காக்சைடு அயனிகள் நிலைப்புத்தன்மை குறைந்தவை, ஆல்கஹால்கள் நீரைவிட வலிமை குறைந்த அமிலங்கள்: அமிலத்தன்மை 1° இலிருந்து 2°, 3° க்குக் குறைகிறது. ஃபீனாக்சைடு அயனியில் எதிர் மின்சுமை உடனிசைவால் பென்சீன் வளையத்தில் பரவுகிறது, எனவே ஃபீனால் (pKₐ 10) எத்தனாலைவிட ஏறத்தாழ பத்து லட்சம் மடங்கு அமிலத்தன்மை கொண்டது; எலக்ட்ரான்களை இழுக்கும் –NO₂ தொகுதிகள் அதை மேலும் வலிமையாக்குகின்றன. O–H உள்ள ஒவ்வொரு சேர்மமும் சோடியம் உலோகத்துடன் ஹைட்ரஜன் தருகிறது; ஃபீனால்கள் மட்டுமே Na⁠OH கரைசலுடன் வினைபுரிகின்றன. லூகாஸ் சோதனை (அடர் H⁠Cl இல் Zn⁠Cl₂) ஆல்கஹால்களை வேறுபடுத்துகிறது: 3° உடனே கலங்குகிறது, 2° சுமார் 5 நிமிடத்தில், 1° அறை வெப்பநிலையில் இல்லை.",
  "p.c":"சேர்மம்","p.r":"வினைப்பொருள்","p.m":"சேர்மத்தின் நிறை",
  "ex.sanit":"🧴 கை சுத்திகரிப்பான் (எத்தனால்)","ex.phenol":"🏥 நோய்த்தடுப்பு ஃபீனால்","ex.ether":"😷 ஈதர், பழைய மயக்க மருந்து","ex.meth":"⚠️ மெத்தனால் நச்சு எச்சரிக்கை",
  "v.c":"சேர்மம்","v.kind":"வகை","v.pka":"pKₐ","v.mol":"அளவு","v.res":"முடிவு",
  "u.mol":"{n} மோல்",
  "w.cls.p":"முதல்நிலை ஆல்கஹால்","w.cls.s":"இரண்டாம்நிலை ஆல்கஹால்","w.cls.t":"மூன்றாம்நிலை ஆல்கஹால்","w.cls.ph":"ஃபீனால்","w.cls.e":"ஈதர்","w.noh":"O–H இல்லை",
  "w.h2":"{v} mL H₂ ✔","w.salt":"{g} g Na⁠OH செலவு ✔","w.fast":"உடனே கலங்கல் ✔","w.slow":"~5 நிமிடத்தில் கலங்கல் ✔","w.no":"மாற்றம் இல்லை ✘",
  "t1.na":"{m} g {f} = {n} மோல். ஒவ்வொரு O–H உம் தன் H ஐ சோடியத்திடம் தருகிறது: 2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂, எனவே {h} மோல் H₂ = திட்ட வெப்ப அழுத்த நிலையில் {v} mL குமிழ்களாக வெளியேறுகிறது.",
  "t1.nae":"{f} ஒரு ஈதர்: இதில் O–H இல்லை, எனவே சோடியம் இதனுடன் வினைபுரிவதில்லை. அதனால்தான் ஈதரை சோடியம் கம்பியின் மேல் வைத்து நீர் நீக்குகிறார்கள்.",
  "t1.oh":"{m} g {f} ({n} மோல்) ஒரு ஃபீனால், Na⁠OH உடன் வினைபுரியும் அளவு அமிலத்தன்மை கொண்டது: {n} மோல் Na⁠OH = {g} g அதைக் கரையும் சோடியம் ஃபீனாக்சைடு உப்பாக மாற்றுகிறது.",
  "t1.ohn":"Na⁠OH கரைசல் {f} உடன் வினைபுரிவதில்லை: ஆல்கஹால்கள் (pKₐ சுமார் 16–18) நீரைவிட வலிமை குறைந்த அமிலங்கள், ஈதரில் O–H இல்லவே இல்லை.",
  "t1.lf":"லூகாஸ் சோதனை: {f} மூன்றாம்நிலை ஆல்கஹால், எனவே அதன் C–OH பிணைப்பு எளிதில் உடைந்து நிலையான 3° கார்போகேட்டயான் உருவாகிறது, கரைசல் உடனே கலங்குகிறது: {m} g இலிருந்து {g} g ஆல்கைல் குளோரைடு.",
  "t1.ls":"லூகாஸ் சோதனை: {f} இரண்டாம்நிலை ஆல்கஹால்; 2° கார்போகேட்டயான் மெதுவாக உருவாகிறது, எனவே சுமார் 5 நிமிடத்தில் கலங்கல் தோன்றுகிறது: {m} g இலிருந்து {g} g ஆல்கைல் குளோரைடு.",
  "t1.ln":"{f}: அறை வெப்பநிலையில் கலங்கல் இல்லை. முதல்நிலை ஆல்கஹால்களும் மெத்தனாலும் லூகாஸ் சோதனையில் மிக மெதுவாக வினைபுரிகின்றன; ஃபீனால்களும் ஈதர்களும் இச்சோதனையைத் தருவதில்லை.",
  "t2.al":"ஆல்கைல் தொகுதிகள் ஆக்சிஜனை நோக்கி எலக்ட்ரான்களைத் தள்ளுகின்றன (+I விளைவு), எனவே ஆல்காக்சைடு அயனி R–O⁻, OH⁻ ஐவிட நிலைப்பு குறைந்தது. அமிலத்தன்மை 1° > 2° > 3° (இங்கே pKₐ {k}): ஆல்கஹால்கள் Na உடன் வினைபுரிகின்றன, Na⁠OH உடன் அல்ல.",
  "t2.ph":"ஃபீனாக்சைடு அயனியில் எதிர் மின்சுமை உடனிசைவால் வளையத்தில் பரவுகிறது, எனவே ஃபீனால் (pKₐ 10) ஆல்கஹால்களைவிட மிக அதிக அமிலத்தன்மை கொண்டது. –NO₂ தொகுதி மின்சுமையை மேலும் இழுத்து அதை இன்னும் வலிமையாக்குகிறது (இங்கே pKₐ {k}).",
  "t2.e":"ஈதரில் O–H இல்லை: அமில ஹைட்ரஜனும் இல்லை, மூலக்கூறுகளுக்கிடையே ஹைட்ரஜன் பிணைப்பும் இல்லை. டைஎத்தில் ஈதர் 35 °C இல் கொதிக்கிறது, அதே மோலார் நிறையுள்ள பியூட்டேன்-1-ஆல் 118 °C இல்.",
  "t3":"கேளுங்கள்: நீர், எத்தனால், ஃபீனால், 4-நைட்ரோஃபீனால் ஆகியவற்றை அமிலத்தன்மை வரிசையில் அடுக்குக. (4-நைட்ரோஃபீனால் > ஃபீனால் > நீர் > எத்தனால்: அயனியின் எதிர் மின்சுமை எவ்வளவு பரவுகிறதோ அவ்வளவு வலிமையான அமிலம்.)",
  "t4.sanit":"கை சுத்திகரிப்பானில் 60–80% எத்தனால் அல்லது புரோப்பேன்-2-ஆல் உள்ளது. இது நுண்ணுயிரிகளின் புரதங்களையும் கொழுப்புப் படலங்களையும் சிதைத்து அவற்றைக் கொல்கிறது. இது எளிதில் தீப்பற்றும், எனவே தீயிலிருந்து விலக்கி வைக்கவும்.",
  "t4.phenol":"ஃபீனால் (கார்பாலிக் அமிலம்) முதல் நோய்த்தடுப்பான்களில் ஒன்று; ஜோசப் லிஸ்டர் 1867 இல் அறுவை சிகிச்சையில் இதைப் பயன்படுத்தினார். தூய ஃபீனால் தோலைச் சுடும், எனவே இன்று சில கிருமிநாசினிகளில் மென்மையான ஃபீனால் வழிப்பொருள்கள் பயன்படுகின்றன.",
  "t4.ether":"டைஎத்தில் ஈதர் 1846 முதல் அறுவை சிகிச்சையில் மயக்க மருந்தாகப் பயன்பட்டது. இது எளிதில் தீப்பற்றும், மூச்சுக் குழாய்களை எரிச்சலூட்டும் என்பதால் பாதுகாப்பான மருந்துகள் அதன் இடத்தைப் பிடித்தன.",
  "t4.meth":"மெத்தனால் (மர ஸ்பிரிட்) நச்சானது: சிறிதளவு விழுங்கினாலும் பார்வை இழப்பு அல்லது மரணம் ஏற்படலாம். கள்ளச் சாராயம், தொழிற்சாலை ஸ்பிரிட்டில் இது இருக்கலாம், எனவே அவற்றை ஒருபோதும் குடிக்க வேண்டாம்; பாதிக்கப்பட்டவருக்கு உடனடி மருத்துவ உதவி தேவை.",
  "c.acid":"அதிக அமிலத்தன்மை","c.noh":"O–H இல்லை","c.h2":"O–H இலிருந்து H₂","c.salt":"ஃபீனாக்சைடு உருவானது","c.cloud":"கலங்கல்: R–Cl உருவானது","c.nr":"வினை இல்லை","c.lad":"pKₐ (குறைவு = அதிக அமிலம்)",
  "q1.na":"பலகையில்: {m} g {f} (M = {M} கி/மோல்) சோடியத்துடன் முழுமையாக வினைபுரிகிறது. திட்ட வெப்ப அழுத்த நிலையில் (22.4 L/மோல்) எவ்வளவு ஹைட்ரஜன் உருவாகும்?",
  "q1.oh":"பலகையில்: {m} g {f} (M = {M} கி/மோல்) Na⁠OH (40 கி/மோல்) ஆல் நடுநிலையாக்கப்படுகிறது. எவ்வளவு Na⁠OH தேவை?",
  "q1.l":"பலகையில்: {m} g {f} (M = {M} கி/மோல்) லூகாஸ் வினைப்பொருளுடன் முழுமையாக வினைபுரிகிறது. எவ்வளவு ஆல்கைல் குளோரைடு உருவாகும்?",
  "q1n":"பலகையில்: {m} g {f} (M = {M} கி/மோல்) {rg} உடன் கலக்கப்படுகிறது. என்ன காண்பீர்கள், ஏன்?",
  "s.n":"n = {m} ÷ {M} = {n} மோல்","s.h2":"H₂: {n} ÷ 2 = {h} மோல் → {h} × 22400 = {v} mL","s.naoh":"Na⁠OH: 1 : 1 → {n} × 40 = {g} g","s.rcl":"R–OH → R–Cl: M = {M} − 17 + 35.5 = {Mp} கி/மோல்",
  "s.why.e":"ஈதரில் O–H இல்லை, எனவே கொடுக்க H இல்லை","s.why.ph":"ஃபீனால்கள் லூகாஸ் சோதனையைத் தருவதில்லை","s.why.oh":"ஆல்கஹால் நீரைவிட வலிமை குறைந்த அமிலம், எனவே Na⁠OH அதன் H ஐ நீக்குவதில்லை","s.why.l":"முதல்நிலை ஆல்கஹால் அறை வெப்பநிலையில் கலங்கல் தருவதில்லை",
  "q2":"{m} g எத்தனால் (M = 46 கி/மோல்) மிகை சோடியத்துடன் வினைபுரிகிறது. திட்ட வெப்ப அழுத்த நிலையில் எவ்வளவு H₂ உருவாகும்?",
  "q3":"{m} g ஃபீனால் (M = 94 கி/மோல்) Na⁠OH ஆல் சரியாக நடுநிலையாக்கப்படுகிறது. எவ்வளவு Na⁠OH (40 கி/மோல்) செலவாகும்?",
  "q4":"{m} g 2-மெத்தில்புரோப்பேன்-2-ஆல் (M = 74 கி/மோல்) லூகாஸ் வினைப்பொருளுடன் குலுக்கப்படுகிறது. எவ்வளவு 2-குளோரோ-2-மெத்தில்புரோப்பேன் உருவாகும்?"
 },
 kn:{
  "sw.n0":"ಮೆಥನಾಲ್","sw.n1":"ಎಥನಾಲ್","sw.n2":"ಪ್ರೊಪೇನ್-2-ಆಲ್","sw.n3":"2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್-2-ಆಲ್","sw.n4":"ಫೀನಾಲ್","sw.n5":"4-ನೈಟ್ರೋಫೀನಾಲ್","sw.n6":"ಡೈಈಥೈಲ್ ಈಥರ್","sw.rg0":"ಸೋಡಿಯಂ ಲೋಹ","sw.rg1":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ದ್ರಾವಣ","sw.rg2":"ಲೂಕಾಸ್ ಕಾರಕ (ಸಾರೀಕೃತ ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲದಲ್ಲಿ ಸತುವಿನ ಕ್ಲೋರೈಡ್)","sw.sanit":"ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್ ಹೆಚ್ಚಾಗಿ ಎಥನಾಲ್.","sw.phenol":"ಆಸ್ಪತ್ರೆಗಳ ಮೊದಲ ರೋಗಾಣುನಾಶಕಗಳಲ್ಲಿ ಫೀನಾಲ್ ಒಂದು.","sw.ether":"ಹಿಂದೆ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ರೋಗಿಗಳನ್ನು ನಿದ್ರಿಸಲು ಈಥರ್ ಬಳಸುತ್ತಿದ್ದರು.","sw.meth":"ಮೆಥನಾಲ್ ಕುಡಿಯುವ ಆಲ್ಕೋಹಾಲ್‌ನಂತೆ ಕಾಣುತ್ತದೆ, ಆದರೆ ಅದು ವಿಷ.","sw.board":"ಫಲಕ: {nm} ({f}), {m} g. ಕಾರಕ: {rg}.","sw.na1":"ಸೋಡಿಯಂ <b>O–H</b> ಗುಂಪಿನಿಂದ H ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಹೈಡ್ರೋಜನ್ ಅನಿಲ ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ. ಯಾವುದೇ O–H ಸಾಕು; ಈಥರ್‌ನಲ್ಲಿ ಒಂದೂ ಇಲ್ಲ.","sw.naOk":"{nm}: ಪ್ರತಿ 2 × {M} g ಯಿಂದ 22,400 mL ಹೈಡ್ರೋಜನ್ (ಮಾನಕ ಸ್ಥಿತಿಯಲ್ಲಿ) ಸಿಗುತ್ತದೆ, ಆದ್ದರಿಂದ {m} g ಕೊಡುವುದು {m} × 22,400 ÷ {M2} {eq} <b>{V} mL</b> ಅನಿಲ.","sw.naNo":"{Nm}: O–H ಇಲ್ಲ (ಅದರ ಆಮ್ಲಜನಕ ಎರಡು ಕಾರ್ಬನ್‌ಗಳ ನಡುವೆ ಇದೆ), ಆದ್ದರಿಂದ <b>ಏನೂ ಆಗುವುದಿಲ್ಲ</b>. ಅದಕ್ಕೇ ಈಥರ್ ಅನ್ನು ಸೋಡಿಯಂ ಮೇಲೆ ಒಣಗಿಸಬಹುದು.","sw.oh1":"ಸಾಕಷ್ಟು ಪ್ರಬಲ ಆಮ್ಲ ಮಾತ್ರ ತನ್ನ H ಅನ್ನು ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್‌ಗೆ ಕೊಡುತ್ತದೆ. <b>ಫೀನಾಲ್‌ಗಳು</b> ಸಾಕಷ್ಟು ಆಮ್ಲೀಯ; ಆಲ್ಕೋಹಾಲ್‌ಗಳು ನೀರಿಗಿಂತ ದುರ್ಬಲ ಆಮ್ಲಗಳು, ಈಥರ್‌ಗಳಲ್ಲಿ O–H ಇಲ್ಲ.","sw.ohOk":"{Nm} ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ: ಪ್ರತಿ {M} g ಗೆ 40 g ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ಬೇಕು, ಆದ್ದರಿಂದ {m} g ಗೆ ಬೇಕಾದುದು {m} × 40 ÷ {M} {eq} <b>{g} g</b>; ಕರಗುವ ಲವಣ ಉಂಟಾಗುತ್ತದೆ.","sw.ohAlc":"{Nm} ಒಂದು ಆಲ್ಕೋಹಾಲ್, ತುಂಬಾ ದುರ್ಬಲ ಆಮ್ಲ, ಆದ್ದರಿಂದ <b>ಏನೂ ಆಗುವುದಿಲ್ಲ</b>.","sw.ohEth":"{Nm} ಒಂದು ಈಥರ್, ಇದರಲ್ಲಿ O–H ಇಲ್ಲ, ಆದ್ದರಿಂದ <b>ಏನೂ ಆಗುವುದಿಲ್ಲ</b>.","sw.lu1":"ಲೂಕಾಸ್ ಕಾರಕ –OH ಬದಲಿಗೆ –Cl ಇಡುತ್ತದೆ, ಹೊಸ ಕ್ಲೋರೈಡ್ ದ್ರವವನ್ನು <b>ಮಬ್ಬು</b> ಮಾಡುತ್ತದೆ. ಕಿಕ್ಕಿರಿದ ಆಲ್ಕೋಹಾಲ್‌ಗಳು (3°) ತಕ್ಷಣ, 2° ಸುಮಾರು 5 ನಿಮಿಷದಲ್ಲಿ, 1° ಬಹುತೇಕ ಇಲ್ಲವೇ ಇಲ್ಲ.","sw.lu3":"{Nm} ಒಂದು 3° ಆಲ್ಕೋಹಾಲ್: <b>ತಕ್ಷಣ</b> ಮಬ್ಬು. ಪ್ರತಿ {M} g ಯಿಂದ {Mp} g ಕ್ಲೋರೈಡ್ ಸಿಗುತ್ತದೆ, ಆದ್ದರಿಂದ {m} g ಕೊಡುವುದು {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.lu2":"{Nm} ಒಂದು 2° ಆಲ್ಕೋಹಾಲ್: <b>ಸುಮಾರು 5 ನಿಮಿಷದಲ್ಲಿ</b> ಮಬ್ಬು. ಪ್ರತಿ {M} g ಯಿಂದ {Mp} g ಕ್ಲೋರೈಡ್ ಸಿಗುತ್ತದೆ, ಆದ್ದರಿಂದ {m} g ಕೊಡುವುದು {m} × {Mp} ÷ {M} {eq} <b>{g} g</b>.","sw.luM":"{Nm} 1° ಆಲ್ಕೋಹಾಲ್‌ನಂತೆ ವರ್ತಿಸುತ್ತದೆ: ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಮಬ್ಬು ಇಲ್ಲ, ಆದ್ದರಿಂದ <b>ಬದಲಾವಣೆ ಇಲ್ಲ</b>.","sw.luP":"{Nm} ಒಂದು 1° ಆಲ್ಕೋಹಾಲ್: ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಮಬ್ಬು ಇಲ್ಲ, ಆದ್ದರಿಂದ <b>ಬದಲಾವಣೆ ಇಲ್ಲ</b>.","sw.luPh":"{Nm} ಒಂದು ಫೀನಾಲ್, ಇದು ಈ ಪರೀಕ್ಷೆ ಕೊಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ <b>ಬದಲಾವಣೆ ಇಲ್ಲ</b>.","sw.luE":"{Nm} ಒಂದು ಈಥರ್, ಬದಲಿಸಲು –OH ಇಲ್ಲ, ಆದ್ದರಿಂದ <b>ಬದಲಾವಣೆ ಇಲ್ಲ</b>.","sw.safeNa":"ಸುರಕ್ಷತೆ: ಸೋಡಿಯಂ ನೀರಿನೊಂದಿಗೆ ಉಗ್ರವಾಗಿ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ; ಶಿಕ್ಷಕರು ಮಾತ್ರ ಅದನ್ನು ನಿರ್ವಹಿಸಬೇಕು.","sw.safeMeth":"ಸುರಕ್ಷತೆ: ಸ್ವಲ್ಪ ಮೆಥನಾಲ್ ನುಂಗಿದರೂ ಕುರುಡುತನ ಅಥವಾ ಸಾವು ಬರಬಹುದು. ಅಪರಿಚಿತ ಮದ್ಯವನ್ನು ಎಂದಿಗೂ ಕುಡಿಯಬೇಡಿ; ಇದಕ್ಕೆ ತುತ್ತಾದವರಿಗೆ ತಕ್ಷಣ ವೈದ್ಯರು ಬೇಕು.","sw.safeFire":"ಸುರಕ್ಷತೆ: {nm} ಸುಲಭವಾಗಿ ಬೆಂಕಿ ಹಿಡಿಯುತ್ತದೆ; ಅದನ್ನು ಜ್ವಾಲೆಗಳಿಂದ ದೂರವಿಡಿ.","sw.safePh":"ಸುರಕ್ಷತೆ: ಶುದ್ಧ ಫೀನಾಲ್ ಚರ್ಮವನ್ನು ಸುಡುತ್ತದೆ; ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಅದನ್ನು ನಿರ್ವಹಿಸಬೇಕು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಂಯುಕ್ತವನ್ನು ಹಾಗೆಯೇ ಇಟ್ಟು ಕಾರಕವನ್ನು ಬದಲಿಸಿ, ಏನಾಗುತ್ತದೆ ಎಂದು ಹೋಲಿಸಿ.",
  "name":"ಆಲ್ಕೋಹಾಲ್‌ಗಳು, ಫೀನಾಲ್‌ಗಳು, ಈಥರ್‌ಗಳು",
  "fsub":"–OH ಗುಂಪು: ಆಲ್ಕೋಹಾಲ್ ಮತ್ತು ಫೀನಾಲ್‌ಗಳು ಸೋಡಿಯಂ ಜೊತೆ H₂ ಕೊಡುತ್ತವೆ; ಫೀನಾಲ್‌ಗಳು ಮಾತ್ರ Na⁠OH ಜೊತೆ ವರ್ತಿಸುವಷ್ಟು ಆಮ್ಲೀಯ; ಈಥರ್ R–O–R ನಲ್ಲಿ O–H ಇಲ್ಲ",
  "idea":"ಆಲ್ಕೋಹಾಲ್‌ಗಳು (R–OH) ಮತ್ತು ಫೀನಾಲ್‌ಗಳು (Ar–OH) ಹೈಡ್ರಾಕ್ಸಿಲ್ ಗುಂಪನ್ನು ಹೊಂದಿವೆ; ಈಥರ್‌ಗಳಲ್ಲಿ (R–O–R′) ಎರಡು ಕಾರ್ಬನ್ ಗುಂಪುಗಳ ನಡುವೆ ಆಕ್ಸಿಜನ್ ಇರುತ್ತದೆ, O–H ಇಲ್ಲ. O–H ಬಂಧ ಧ್ರುವೀಯ, ಆದ್ದರಿಂದ H, H⁺ ಆಗಿ ಹೊರಹೋಗಬಹುದು. ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು ಆಕ್ಸಿಜನ್ ಕಡೆಗೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ತಳ್ಳುತ್ತವೆ (+I ಪರಿಣಾಮ), ಆದ್ದರಿಂದ ಆಲ್ಕಾಕ್ಸೈಡ್ ಅಯಾನುಗಳು ಅಸ್ಥಿರ, ಆಲ್ಕೋಹಾಲ್‌ಗಳು ನೀರಿಗಿಂತ ದುರ್ಬಲ ಆಮ್ಲಗಳು: ಆಮ್ಲೀಯತೆ 1° ರಿಂದ 2°, 3° ಕ್ಕೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಫೀನಾಕ್ಸೈಡ್ ಅಯಾನಿನಲ್ಲಿ ಋಣ ಆವೇಶ ಅನುರಣನದಿಂದ ಬೆಂಜೀನ್ ಉಂಗುರದಲ್ಲಿ ಹರಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಫೀನಾಲ್ (pKₐ 10) ಎಥನಾಲ್‌ಗಿಂತ ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ಪಟ್ಟು ಹೆಚ್ಚು ಆಮ್ಲೀಯ; ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುವ –NO₂ ಗುಂಪುಗಳು ಅದನ್ನು ಇನ್ನಷ್ಟು ಪ್ರಬಲಗೊಳಿಸುತ್ತವೆ. O–H ಇರುವ ಪ್ರತಿ ಸಂಯುಕ್ತವೂ ಸೋಡಿಯಂ ಲೋಹದ ಜೊತೆ ಹೈಡ್ರೋಜನ್ ಕೊಡುತ್ತದೆ; ಫೀನಾಲ್‌ಗಳು ಮಾತ್ರ Na⁠OH ದ್ರಾವಣದ ಜೊತೆ ವರ್ತಿಸುತ್ತವೆ. ಲೂಕಾಸ್ ಪರೀಕ್ಷೆ (ಸಾರೀಕೃತ H⁠Cl ನಲ್ಲಿ Zn⁠Cl₂) ಆಲ್ಕೋಹಾಲ್‌ಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ: 3° ತಕ್ಷಣ ಮಬ್ಬಾಗುತ್ತದೆ, 2° ಸುಮಾರು 5 ನಿಮಿಷದಲ್ಲಿ, 1° ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಇಲ್ಲ.",
  "p.c":"ಸಂಯುಕ್ತ","p.r":"ಕಾರಕ","p.m":"ಸಂಯುಕ್ತದ ರಾಶಿ",
  "ex.sanit":"🧴 ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್ (ಎಥನಾಲ್)","ex.phenol":"🏥 ನಂಜುನಿರೋಧಕ ಫೀನಾಲ್","ex.ether":"😷 ಈಥರ್, ಹಳೆಯ ಅರಿವಳಿಕೆ","ex.meth":"⚠️ ಮೆಥನಾಲ್ ವಿಷದ ಎಚ್ಚರಿಕೆ",
  "v.c":"ಸಂಯುಕ್ತ","v.kind":"ಬಗೆ","v.pka":"pKₐ","v.mol":"ಪ್ರಮಾಣ","v.res":"ಫಲಿತಾಂಶ",
  "u.mol":"{n} ಮೋಲ್",
  "w.cls.p":"ಪ್ರಾಥಮಿಕ ಆಲ್ಕೋಹಾಲ್","w.cls.s":"ದ್ವಿತೀಯ ಆಲ್ಕೋಹಾಲ್","w.cls.t":"ತೃತೀಯ ಆಲ್ಕೋಹಾಲ್","w.cls.ph":"ಫೀನಾಲ್","w.cls.e":"ಈಥರ್","w.noh":"O–H ಇಲ್ಲ",
  "w.h2":"{v} mL H₂ ✔","w.salt":"{g} g Na⁠OH ಬಳಕೆ ✔","w.fast":"ತಕ್ಷಣ ಮಬ್ಬು ✔","w.slow":"~5 ನಿಮಿಷದಲ್ಲಿ ಮಬ್ಬು ✔","w.no":"ಬದಲಾವಣೆ ಇಲ್ಲ ✘",
  "t1.na":"{m} g {f} = {n} ಮೋಲ್. ಪ್ರತಿ O–H ತನ್ನ H ಅನ್ನು ಸೋಡಿಯಂಗೆ ಕೊಡುತ್ತದೆ: 2 R–OH + 2 Na → 2 R–O⁻Na⁺ + H₂, ಆದ್ದರಿಂದ {h} ಮೋಲ್ H₂ = ಪ್ರಮಾಣಿತ ತಾಪ ಒತ್ತಡದಲ್ಲಿ {v} mL ಗುಳ್ಳೆಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ.",
  "t1.nae":"{f} ಒಂದು ಈಥರ್: ಇದರಲ್ಲಿ O–H ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸೋಡಿಯಂ ಇದರ ಜೊತೆ ವರ್ತಿಸುವುದಿಲ್ಲ. ಅದಕ್ಕೇ ಈಥರ್ ಅನ್ನು ಸೋಡಿಯಂ ತಂತಿಯ ಮೇಲೆ ಇಟ್ಟು ಒಣಗಿಸುತ್ತಾರೆ.",
  "t1.oh":"{m} g {f} ({n} ಮೋಲ್) ಒಂದು ಫೀನಾಲ್, Na⁠OH ಜೊತೆ ವರ್ತಿಸುವಷ್ಟು ಆಮ್ಲೀಯ: {n} ಮೋಲ್ Na⁠OH = {g} g ಅದನ್ನು ಕರಗುವ ಸೋಡಿಯಂ ಫೀನಾಕ್ಸೈಡ್ ಲವಣವಾಗಿ ಬದಲಿಸುತ್ತದೆ.",
  "t1.ohn":"Na⁠OH ದ್ರಾವಣ {f} ಜೊತೆ ವರ್ತಿಸುವುದಿಲ್ಲ: ಆಲ್ಕೋಹಾಲ್‌ಗಳು (pKₐ ಸುಮಾರು 16–18) ನೀರಿಗಿಂತ ದುರ್ಬಲ ಆಮ್ಲಗಳು, ಈಥರ್‌ನಲ್ಲಿ O–H ಇರುವುದೇ ಇಲ್ಲ.",
  "t1.lf":"ಲೂಕಾಸ್ ಪರೀಕ್ಷೆ: {f} ತೃತೀಯ ಆಲ್ಕೋಹಾಲ್, ಆದ್ದರಿಂದ ಅದರ C–OH ಬಂಧ ಸುಲಭವಾಗಿ ಮುರಿದು ಸ್ಥಿರ 3° ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ಉಂಟಾಗುತ್ತದೆ, ದ್ರಾವಣ ತಕ್ಷಣ ಮಬ್ಬಾಗುತ್ತದೆ: {m} g ನಿಂದ {g} g ಆಲ್ಕೈಲ್ ಕ್ಲೋರೈಡ್.",
  "t1.ls":"ಲೂಕಾಸ್ ಪರೀಕ್ಷೆ: {f} ದ್ವಿತೀಯ ಆಲ್ಕೋಹಾಲ್; 2° ಕಾರ್ಬೋಕ್ಯಾಟಯಾನ್ ನಿಧಾನವಾಗಿ ಉಂಟಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸುಮಾರು 5 ನಿಮಿಷದಲ್ಲಿ ಮಬ್ಬು ಬರುತ್ತದೆ: {m} g ನಿಂದ {g} g ಆಲ್ಕೈಲ್ ಕ್ಲೋರೈಡ್.",
  "t1.ln":"{f}: ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಮಬ್ಬು ಇಲ್ಲ. ಪ್ರಾಥಮಿಕ ಆಲ್ಕೋಹಾಲ್‌ಗಳು ಮತ್ತು ಮೆಥನಾಲ್ ಲೂಕಾಸ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ತುಂಬಾ ನಿಧಾನ; ಫೀನಾಲ್ ಮತ್ತು ಈಥರ್‌ಗಳು ಈ ಪರೀಕ್ಷೆ ಕೊಡುವುದಿಲ್ಲ.",
  "t2.al":"ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು ಆಕ್ಸಿಜನ್ ಕಡೆಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತವೆ (+I ಪರಿಣಾಮ), ಆದ್ದರಿಂದ ಆಲ್ಕಾಕ್ಸೈಡ್ ಅಯಾನ್ R–O⁻, OH⁻ ಗಿಂತ ಕಡಿಮೆ ಸ್ಥಿರ. ಆಮ್ಲೀಯತೆ 1° > 2° > 3° (ಇಲ್ಲಿ pKₐ {k}): ಆಲ್ಕೋಹಾಲ್‌ಗಳು Na ಜೊತೆ ವರ್ತಿಸುತ್ತವೆ, Na⁠OH ಜೊತೆ ಅಲ್ಲ.",
  "t2.ph":"ಫೀನಾಕ್ಸೈಡ್ ಅಯಾನಿನಲ್ಲಿ ಋಣ ಆವೇಶ ಅನುರಣನದಿಂದ ಉಂಗುರದಲ್ಲಿ ಹರಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಫೀನಾಲ್ (pKₐ 10) ಆಲ್ಕೋಹಾಲ್‌ಗಳಿಗಿಂತ ತುಂಬಾ ಹೆಚ್ಚು ಆಮ್ಲೀಯ. –NO₂ ಗುಂಪು ಆವೇಶವನ್ನು ಇನ್ನಷ್ಟು ಎಳೆದು ಅದನ್ನು ಹೆಚ್ಚು ಪ್ರಬಲಗೊಳಿಸುತ್ತದೆ (ಇಲ್ಲಿ pKₐ {k}).",
  "t2.e":"ಈಥರ್‌ನಲ್ಲಿ O–H ಇಲ್ಲ: ಆಮ್ಲೀಯ ಹೈಡ್ರೋಜನ್ ಇಲ್ಲ, ಅಣುಗಳ ನಡುವೆ ಹೈಡ್ರೋಜನ್ ಬಂಧವೂ ಇಲ್ಲ. ಡೈಈಥೈಲ್ ಈಥರ್ 35 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಅದೇ ಮೋಲಾರ್ ರಾಶಿಯ ಬ್ಯೂಟೇನ್-1-ಆಲ್ 118 °C ನಲ್ಲಿ.",
  "t3":"ಕೇಳಿ: ನೀರು, ಎಥನಾಲ್, ಫೀನಾಲ್, 4-ನೈಟ್ರೋಫೀನಾಲ್ ಅನ್ನು ಆಮ್ಲೀಯತೆಯ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ. (4-ನೈಟ್ರೋಫೀನಾಲ್ > ಫೀನಾಲ್ > ನೀರು > ಎಥನಾಲ್: ಅಯಾನಿನ ಋಣ ಆವೇಶ ಎಷ್ಟು ಹರಡುತ್ತದೋ ಆಮ್ಲ ಅಷ್ಟು ಪ್ರಬಲ.)",
  "t4.sanit":"ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್‌ನಲ್ಲಿ 60–80% ಎಥನಾಲ್ ಅಥವಾ ಪ್ರೊಪೇನ್-2-ಆಲ್ ಇರುತ್ತದೆ. ಇದು ರೋಗಾಣುಗಳ ಪ್ರೋಟೀನ್ ಮತ್ತು ಕೊಬ್ಬಿನ ಪದರಗಳನ್ನು ಹಾಳುಮಾಡಿ ಅವುಗಳನ್ನು ಕೊಲ್ಲುತ್ತದೆ. ಇದು ಸುಲಭವಾಗಿ ಉರಿಯುತ್ತದೆ, ಬೆಂಕಿಯಿಂದ ದೂರವಿಡಿ.",
  "t4.phenol":"ಫೀನಾಲ್ (ಕಾರ್ಬಾಲಿಕ್ ಆಮ್ಲ) ಮೊದಲ ನಂಜುನಿರೋಧಕಗಳಲ್ಲಿ ಒಂದು; ಜೋಸೆಫ್ ಲಿಸ್ಟರ್ 1867 ರಲ್ಲಿ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಬಳಸಿದರು. ಶುದ್ಧ ಫೀನಾಲ್ ಚರ್ಮವನ್ನು ಸುಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಂದು ಕೆಲವು ಸೋಂಕುನಿವಾರಕಗಳಲ್ಲಿ ಸೌಮ್ಯ ಫೀನಾಲ್ ಉತ್ಪನ್ನಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.",
  "t4.ether":"ಡೈಈಥೈಲ್ ಈಥರ್ 1846 ರಿಂದ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಅರಿವಳಿಕೆಯಾಗಿ ಬಳಕೆಯಾಯಿತು. ಇದು ಸುಲಭವಾಗಿ ಉರಿಯುತ್ತದೆ ಮತ್ತು ಉಸಿರಾಟದ ನಾಳಗಳನ್ನು ಕೆರಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತ ಔಷಧಿಗಳು ಅದರ ಸ್ಥಾನ ಪಡೆದವು.",
  "t4.meth":"ಮೆಥನಾಲ್ (ಮರದ ಸ್ಪಿರಿಟ್) ವಿಷಕಾರಿ: ಸ್ವಲ್ಪ ನುಂಗಿದರೂ ಕುರುಡುತನ ಅಥವಾ ಸಾವು ಉಂಟಾಗಬಹುದು. ಕಳ್ಳಭಟ್ಟಿ ಸಾರಾಯಿ ಮತ್ತು ಕೈಗಾರಿಕಾ ಸ್ಪಿರಿಟ್‌ನಲ್ಲಿ ಇದು ಇರಬಹುದು, ಆದ್ದರಿಂದ ಅವನ್ನು ಎಂದಿಗೂ ಕುಡಿಯಬೇಡಿ; ಬಾಧಿತರಿಗೆ ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು ಬೇಕು.",
  "c.acid":"ಹೆಚ್ಚು ಆಮ್ಲೀಯ","c.noh":"O–H ಇಲ್ಲ","c.h2":"O–H ನಿಂದ H₂","c.salt":"ಫೀನಾಕ್ಸೈಡ್ ಉಂಟಾಯಿತು","c.cloud":"ಮಬ್ಬು: R–Cl ಉಂಟಾಯಿತು","c.nr":"ಕ್ರಿಯೆ ಇಲ್ಲ","c.lad":"pKₐ (ಕಡಿಮೆ = ಹೆಚ್ಚು ಆಮ್ಲೀಯ)",
  "q1.na":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಸೋಡಿಯಂ ಜೊತೆ ಪೂರ್ಣವಾಗಿ ವರ್ತಿಸುತ್ತದೆ. ಪ್ರಮಾಣಿತ ತಾಪ ಒತ್ತಡದಲ್ಲಿ (22.4 L/ಮೋಲ್) ಎಷ್ಟು ಹೈಡ್ರೋಜನ್ ಉಂಟಾಗುತ್ತದೆ?",
  "q1.oh":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಅನ್ನು Na⁠OH (40 ಗ್ರಾಂ/ಮೋಲ್) ನಿಂದ ತಟಸ್ಥಗೊಳಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು Na⁠OH ಬೇಕು?",
  "q1.l":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಲೂಕಾಸ್ ಕಾರಕದ ಜೊತೆ ಪೂರ್ಣವಾಗಿ ವರ್ತಿಸುತ್ತದೆ. ಎಷ್ಟು ಆಲ್ಕೈಲ್ ಕ್ಲೋರೈಡ್ ಉಂಟಾಗುತ್ತದೆ?",
  "q1n":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಅನ್ನು {rg} ಜೊತೆ ಬೆರೆಸಲಾಗುತ್ತದೆ. ಏನು ಕಾಣುತ್ತದೆ, ಏಕೆ?",
  "s.n":"n = {m} ÷ {M} = {n} ಮೋಲ್","s.h2":"H₂: {n} ÷ 2 = {h} ಮೋಲ್ → {h} × 22400 = {v} mL","s.naoh":"Na⁠OH: 1 : 1 → {n} × 40 = {g} g","s.rcl":"R–OH → R–Cl: M = {M} − 17 + 35.5 = {Mp} ಗ್ರಾಂ/ಮೋಲ್",
  "s.why.e":"ಈಥರ್‌ನಲ್ಲಿ O–H ಇಲ್ಲ, ಆದ್ದರಿಂದ ಕೊಡಲು H ಇಲ್ಲ","s.why.ph":"ಫೀನಾಲ್‌ಗಳು ಲೂಕಾಸ್ ಪರೀಕ್ಷೆ ಕೊಡುವುದಿಲ್ಲ","s.why.oh":"ಆಲ್ಕೋಹಾಲ್ ನೀರಿಗಿಂತ ದುರ್ಬಲ ಆಮ್ಲ, ಆದ್ದರಿಂದ Na⁠OH ಅದರ H ತೆಗೆಯುವುದಿಲ್ಲ","s.why.l":"ಪ್ರಾಥಮಿಕ ಆಲ್ಕೋಹಾಲ್ ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಮಬ್ಬು ಕೊಡುವುದಿಲ್ಲ",
  "q2":"{m} g ಎಥನಾಲ್ (M = 46 ಗ್ರಾಂ/ಮೋಲ್) ಹೆಚ್ಚುವರಿ ಸೋಡಿಯಂ ಜೊತೆ ವರ್ತಿಸುತ್ತದೆ. ಪ್ರಮಾಣಿತ ತಾಪ ಒತ್ತಡದಲ್ಲಿ ಎಷ್ಟು H₂ ಉಂಟಾಗುತ್ತದೆ?",
  "q3":"{m} g ಫೀನಾಲ್ (M = 94 ಗ್ರಾಂ/ಮೋಲ್) ಅನ್ನು Na⁠OH ನಿಂದ ಸರಿಯಾಗಿ ತಟಸ್ಥಗೊಳಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು Na⁠OH (40 ಗ್ರಾಂ/ಮೋಲ್) ಬಳಕೆಯಾಗುತ್ತದೆ?",
  "q4":"{m} g 2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್-2-ಆಲ್ (M = 74 ಗ್ರಾಂ/ಮೋಲ್) ಅನ್ನು ಲೂಕಾಸ್ ಕಾರಕದ ಜೊತೆ ಕುಲುಕಲಾಗುತ್ತದೆ. ಎಷ್ಟು 2-ಕ್ಲೋರೋ-2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್ ಉಂಟಾಗುತ್ತದೆ?"
 }
}),
kw:{
  en:{gram:["gram"],law:["phenol","alcohols","ether","lucas","alkoxide","phenoxide","acidity of alcohols","hydroxyl group"],
    ex:{sanit:["sanitiser","sanitizer","hand rub","rubbing alcohol"],phenol:["antiseptic","carbolic","lister","disinfectant"],ether:["anaesthetic","anesthetic","diethyl ether","surgery"],meth:["methanol","poison","hooch","wood spirit","illicit liquor"]},
    param:{m:["mass","sample"]},al:["phenol","lucas","diethyl ether","methanol","alkoxide","phenoxide"],
    c0:["methanol","methyl alcohol","wood spirit"],c1:["ethanol","ethyl alcohol"],c2:["propan-2-ol","isopropyl","isopropanol"],c3:["tert-butyl","2-methylpropan-2-ol","tertiary alcohol"],c4:["phenol","carbolic"],c5:["nitrophenol"],c6:["ether","anaesthetic","anesthetic"],
    rn:["sodium metal","with sodium","sodium"],rb:["naoh","sodium hydroxide","caustic soda"],rl:["lucas","zncl2"]},
  es:{gram:["gramo"],law:["fenol","alcoholes","éter","lucas","alcóxido","fenóxido","acidez de los alcoholes"],
    ex:{sanit:["desinfectante de manos","gel de manos","alcohol de friegas"],phenol:["antiséptico","ácido carbólico","lister"],ether:["anestésico","éter dietílico","cirugía"],meth:["metanol","veneno","intoxicación","alcohol de madera"]},
    param:{m:["masa","muestra"]},al:["fenol","lucas","éter","metanol","alcóxido","fenóxido"],
    c0:["metanol","alcohol metílico"],c1:["etanol","alcohol etílico"],c2:["propan-2-ol","isopropílico"],c3:["terc-butílico","2-metilpropan-2-ol","alcohol terciario"],c4:["fenol","carbólico"],c5:["nitrofenol"],c6:["éter","anestésico"],
    rn:["sodio metálico","con sodio"],rb:["naoh","hidróxido de sodio","sosa cáustica"],rl:["lucas","zncl2"]},
  hi:{gram:["ग्राम"],law:["फ़ीनॉल","फीनॉल","ईथर","ल्यूकास","ऐल्कॉक्साइड","फ़ीनॉक्साइड"],
    ex:{sanit:["सैनिटाइज़र","सैनिटाइजर"],phenol:["पूतिरोधी","कार्बोलिक","विसंक्रामक"],ether:["निश्चेतक","डाइएथिल","शल्यचिकित्सा"],meth:["मेथेनॉल","मेथनॉल","विषाक्तता","जहरीली शराब","अवैध शराब"]},
    param:{m:["द्रव्यमान"]},al:["सोडियम धातु","फ़ीनॉल","फीनॉल","ल्यूकास","ईथर","मेथेनॉल"],
    c0:["मेथेनॉल","मेथनॉल"],c1:["एथेनॉल","एथनॉल"],c2:["प्रोपेन-2-ऑल","आइसोप्रोपिल"],c3:["तृतीयक ऐल्कोहॉल","2-मेथिलप्रोपेन-2-ऑल"],c4:["फ़ीनॉल","फीनॉल","कार्बोलिक"],c5:["नाइट्रोफ़ीनॉल"],c6:["ईथर","निश्चेतक"],
    rn:["सोडियम धातु","सोडियम के साथ"],rb:["सोडियम हाइड्रॉक्साइड","कास्टिक सोडा"],rl:["ल्यूकास"]},
  te:{gram:["గ్రా"],law:["ఫినాల్","ఈథర్","లూకాస్","ఆల్కాక్సైడ్","ఫినాక్సైడ్"],
    ex:{sanit:["శానిటైజర్"],phenol:["పూతిరోధక","కార్బాలిక్","క్రిమిసంహారక"],ether:["మత్తుమందు","డైఇథైల్","శస్త్రచికిత్స"],meth:["మిథనాల్","విష","నాటు సారా","కల్తీ సారా"]},
    param:{m:["ద్రవ్యరాశి"]},al:["సోడియం లోహ","ఫినాల్","లూకాస్","ఈథర్","మిథనాల్"],
    c0:["మిథనాల్"],c1:["ఇథనాల్"],c2:["ప్రొపాన్-2-ఆల్","ఐసోప్రొపైల్"],c3:["తృతీయ ఆల్కహాల్"],c4:["ఫినాల్","కార్బాలిక్"],c5:["నైట్రోఫినాల్"],c6:["ఈథర్","మత్తుమందు"],
    rn:["సోడియం లోహ","సోడియంతో"],rb:["సోడియం హైడ్రాక్సైడ్","కాస్టిక్ సోడా"],rl:["లూకాస్"]},
  ta:{gram:["கிராம்"],law:["ஃபீனால்","ஈதர்","லூகாஸ்","ஆல்காக்சைடு","ஃபீனாக்சைடு"],
    ex:{sanit:["சுத்திகரிப்பான்","சானிடைசர்"],phenol:["கிருமிநாசினி","நோய்த்தடுப்பு","கார்பாலிக்"],ether:["மயக்க மருந்து","டைஎத்தில்","அறுவை"],meth:["மெத்தனால்","நச்சு","கள்ளச் சாராயம்"]},
    param:{m:["நிறை"]},al:["சோடியம் உலோக","ஃபீனால்","லூகாஸ்","ஈதர்","மெத்தனால்"],
    c0:["மெத்தனால்"],c1:["எத்தனால்"],c2:["புரோப்பேன்-2-ஆல்","ஐசோபுரோப்பைல்"],c3:["மூன்றாம்நிலை ஆல்கஹால்"],c4:["ஃபீனால்","கார்பாலிக்"],c5:["நைட்ரோஃபீனால்"],c6:["ஈதர்","மயக்க மருந்து"],
    rn:["சோடியம் உலோக","சோடியத்துடன்"],rb:["சோடியம் ஹைட்ராக்சைடு","காஸ்டிக் சோடா"],rl:["லூகாஸ்"]},
  kn:{gram:["ಗ್ರಾಂ"],law:["ಫೀನಾಲ್","ಈಥರ್","ಲೂಕಾಸ್","ಆಲ್ಕಾಕ್ಸೈಡ್","ಫೀನಾಕ್ಸೈಡ್"],
    ex:{sanit:["ಸ್ಯಾನಿಟೈಸರ್"],phenol:["ನಂಜುನಿರೋಧಕ","ಕಾರ್ಬಾಲಿಕ್","ಸೋಂಕುನಿವಾರಕ"],ether:["ಅರಿವಳಿಕೆ","ಡೈಈಥೈಲ್","ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ"],meth:["ಮೆಥನಾಲ್","ವಿಷ","ಕಳ್ಳಭಟ್ಟಿ"]},
    param:{m:["ರಾಶಿ"]},al:["ಸೋಡಿಯಂ ಲೋಹ","ಫೀನಾಲ್","ಲೂಕಾಸ್","ಈಥರ್","ಮೆಥನಾಲ್"],
    c0:["ಮೆಥನಾಲ್"],c1:["ಎಥನಾಲ್"],c2:["ಪ್ರೊಪೇನ್-2-ಆಲ್","ಐಸೋಪ್ರೊಪೈಲ್"],c3:["ತೃತೀಯ ಆಲ್ಕೋಹಾಲ್"],c4:["ಫೀನಾಲ್","ಕಾರ್ಬಾಲಿಕ್"],c5:["ನೈಟ್ರೋಫೀನಾಲ್"],c6:["ಈಥರ್","ಅರಿವಳಿಕೆ"],
    rn:["ಸೋಡಿಯಂ ಲೋಹ","ಸೋಡಿಯಂ ಜೊತೆ"],rb:["ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್","ಕಾಸ್ಟಿಕ್ ಸೋಡಾ"],rl:["ಲೂಕಾಸ್"]}
}
});
})(window.TB);
