// Carboxylic Acids (acidity with substituents & esterification) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='carboxylic', tx=TB.tr(ID);
const J='⁠', CO='CO'+J+'OH'; // word joiner: CO⁠OH is a formula, not an English word
// pKa at 25 °C (first ionisation for citric acid). Esterification R–COOH + C₂H₅OH ⇌ R–COO–C₂H₅ + H₂O, K ≈ 4 (ethanoic acid value, used for all)
const AC=['H–'+CO,'CH₃–'+CO,'C₃H₇–'+CO,'Cl–CH₂–'+CO,'Cl₃C–'+CO,'C₆H₅–'+CO,'C₆H₈O₇','C₉H₈O₄'];
const PKA=[3.75,4.76,4.82,2.86,0.65,4.2,3.13,3.5], AM=[46,60,88,94.5,163.5,122,192,180], XG=['H','CH₃','C₃H₇','Cl–CH₂','Cl₃C','C₆H₅','C₆H₇O₅','C₈H₇O₂'];
const EF=['ref','pI','pI','mI','mI3','ar','mI','ar'];   // what the group next to –COOH does
const num=(v,d)=>isFinite(+v)&&+v>0?+v:d;
const yieldK=n=>{ const b=4*(1+n), d=b*b-48*n; return (b-Math.sqrt(Math.max(0,d)))/6; };   // x²/((1−x)(n−x)) = 4
function info(p){ let ai=AC.indexOf(p.a); if(ai<0) ai=1; const c=clamp(num(p.c,0.1),0.001,2), n=clamp(num(p.n,1),0.2,5), pka=PKA[ai], Ka=Math.pow(10,-pka);
  const al=(-Ka+Math.sqrt(Ka*Ka+4*Ka*c))/(2*c), H=al*c, pH=-Math.log10(H), rel=Math.pow(10,4.76-pka), y=yieldK(n);
  return {ai,c,n,pka,Ka,al,H,pH,rel,y,f:AC[ai],M:AM[ai],Me:AM[ai]+28,ef:EF[ai]}; }
const sci=v=>{ if(!(v>0)) return '0'; const e=Math.floor(Math.log10(v)), m=v/Math.pow(10,e); return e>=-2&&e<=2?fmt(v):fmt(m,2)+' × 10'+String(e).replace(/-/,'⁻').replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]); };
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
// ---- deepening D3 (NCERT 12 Ch 8): preparation of carboxylic acids, Hell–Volhard–Zelinsky, decarboxylation, ring substitution ----
const XJ='⁠', XF=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(XJ));
const XD=[['CH₃–COONa',82,'CH₄',16],['C₂H₅–COONa',96,'C₂H₆',30],['C₆H₅–COONa',144,'C₆H₆',78]];
const XH=[['CH₃–COOH','Cl–CH₂–COOH'],['CH₃CH₂–COOH','CH₃–CHCl–COOH'],['(CH₃)₂CH–COOH','(CH₃)₂CCl–COOH'],['C₆H₅–COOH',null]];
const XGR=[['CH₃–MgBr','CH₃–COOH',60],['C₂H₅–MgBr','C₂H₅–COOH',74],['C₆H₅–MgBr','C₆H₅–COOH',122]];
function xTalk(p,r,ex){ return [tx('x1'),tx('x2'),tx('x3')]; }
function xProb(p,r,ex){
  const D=pick(XD), m=pick([0.5,1,2,5])*D[1]/10, n=m/D[1];
  const q5={q:tx('q5',{m:fmt(m),f:XF(D[0])}),steps:[XF(D[0]+' + NaOH → '+D[2]+' + Na₂CO₃'),tx('s5b',{m:fmt(m),M:D[1],n:fmt(n)}),`${fmt(n)} × ${D[3]} = ${fmt(n*D[3])} g`],ans:XF(D[2])+': '+fmt(n*D[3])+' g'};
  const H=pick(XH);
  const q6={q:tx('q6',{f:XF(H[0])}),steps:[tx('s6a'),H[1]?XF(H[0]+' → '+H[1]):tx('s6.no')],ans:H[1]?XF(H[1]):tx('a6.no')};
  const G=pick(XGR), nn=pick([0.1,0.2,0.25,0.5]);
  const q7={q:tx('q7',{n:nn,f:XF(G[0])}),steps:[XF(G[0]+' + CO₂ → R–COOMgBr → (H₃O⁺) → '+G[1]),tx('s7b',{n:nn,M:G[2],g:fmt(nn*G[2])})],ans:XF(G[1])+': '+fmt(nn*G[2])+' g'};
  return [q5,q6,q7];
}
const XI={
 en:{
  "x1":"Making carboxylic acids: oxidise 1° alcohols or aldehydes (KMnO₄ or K₂Cr₂O₇ in acid); oxidise an alkylbenzene with KMnO₄ (any side chain becomes –COOH: benzoic acid); hydrolyse nitriles or amides with acid or alkali; add a Grignard reagent to CO₂ (dry ice), then acid; or hydrolyse acyl chlorides, anhydrides and esters. Names: methanoic, ethanoic, propanoic, benzoic and ethane-1,2-dioic (oxalic) acid.",
  "x2":"Hell–Volhard–Zelinsky: an acid with an α-hydrogen, treated with Cl₂ or Br₂ and a little red phosphorus, is halogenated at the α-carbon (CH₃COOH → ClCH₂COOH). Decarboxylation: the sodium salt heated with soda lime (NaOH + CaO) loses CO₂ and gives an alkane with one carbon fewer (CH₃COONa → CH₄). LiAlH₄ reduces acids to 1° alcohols; PCl₅ or SOCl₂ gives acyl chlorides; NH₃ and heat give amides.",
  "x3":"On a benzene ring, –COOH pulls electrons: benzoic acid is nitrated and brominated at the meta position and does not undergo Friedel–Crafts reactions. Its acidity lies between methanoic and ethanoic acid.",
  "q5":"{m} g of {f} is heated with soda lime (a teacher's lab demonstration). What forms, and what mass at most?",
  "s5b":"n = {m} ÷ {M} = {n} mol; one CO₂ is removed, so the chain loses one carbon",
  "q6":"What does {f} give with Cl₂ and a little red phosphorus (Hell–Volhard–Zelinsky reaction)?",
  "s6a":"The reaction swaps one α-hydrogen (on the carbon next to –CO⁠OH) for a halogen.",
  "s6.no":"There is no α-hydrogen: the –CO⁠OH is fixed to the ring, so no Hell–Volhard–Zelinsky reaction takes place.",
  "a6.no":"no reaction (no α-hydrogen)",
  "q7":"{n} mol of {f} is poured onto dry ice (solid CO₂) and then acidified. Which acid forms, and what mass at most?",
  "s7b":"1 : 1, so {n} mol × {M} g/mol = {g} g"
 },
 es:{
  "x1":"Obtención de ácidos carboxílicos: oxidar alcoholes 1° o aldehídos (KMnO₄ o K₂Cr₂O₇ en ácido); oxidar un alquilbenceno con KMnO₄ (cualquier cadena lateral pasa a –COOH: ácido benzoico); hidrolizar nitrilos o amidas con ácido o álcali; añadir un reactivo de Grignard a CO₂ (hielo seco) y luego ácido; o hidrolizar cloruros de acilo, anhídridos y ésteres. Nombres: ácido metanoico, etanoico, propanoico, benzoico y etano-1,2-dioico (oxálico).",
  "x2":"Hell–Volhard–Zelinsky: un ácido con hidrógeno α, tratado con Cl₂ o Br₂ y un poco de fósforo rojo, se halogena en el carbono α (CH₃COOH → ClCH₂COOH). Descarboxilación: la sal de sodio calentada con cal sodada (NaOH + CaO) pierde CO₂ y da un alcano con un carbono menos (CH₃COONa → CH₄). El LiAlH₄ reduce los ácidos a alcoholes 1°; PCl₅ o SOCl₂ dan cloruros de acilo; NH₃ y calor dan amidas.",
  "x3":"En un anillo de benceno, el –COOH atrae electrones: el ácido benzoico se nitra y se broma en posición meta y no sufre reacciones de Friedel–Crafts. Su acidez está entre la del ácido metanoico y la del etanoico.",
  "q5":"Se calientan {m} g de {f} con cal sodada (demostración del docente en el laboratorio). ¿Qué se forma y qué masa como máximo?",
  "s5b":"n = {m} ÷ {M} = {n} mol; se elimina un CO₂, así que la cadena pierde un carbono",
  "q6":"¿Qué da {f} con Cl₂ y un poco de fósforo rojo (reacción de Hell–Volhard–Zelinsky)?",
  "s6a":"La reacción cambia un hidrógeno α (en el carbono vecino al –CO⁠OH) por un halógeno.",
  "s6.no":"No hay hidrógeno α: el –CO⁠OH está unido al anillo, así que no hay reacción de Hell–Volhard–Zelinsky.",
  "a6.no":"no hay reacción (sin hidrógeno α)",
  "q7":"Se vierten {n} mol de {f} sobre hielo seco (CO₂ sólido) y luego se acidifica. ¿Qué ácido se forma y qué masa como máximo?",
  "s7b":"1 : 1: {n} mol × {M} g/mol = {g} g"
 },
 hi:{
  "x1":"कार्बोक्सिलिक अम्ल बनाना: 1° ऐल्कोहॉल या ऐल्डिहाइड का ऑक्सीकरण (अम्लीय KMnO₄ या K₂Cr₂O₇); ऐल्किलबेंज़ीन का KMnO₄ से ऑक्सीकरण (कोई भी पार्श्व शृंखला –COOH बनती है: बेंज़ोइक अम्ल); नाइट्राइल या ऐमाइड का अम्ल या क्षार से जल-अपघटन; ग्रिन्यार अभिकर्मक को CO₂ (शुष्क बर्फ़) में डालकर फिर अम्ल; या ऐसिल क्लोराइड, ऐनहाइड्राइड और एस्टर का जल-अपघटन। नाम: मेथेनोइक, एथेनोइक, प्रोपेनोइक, बेंज़ोइक और एथेन-1,2-डाइओइक (ऑक्सैलिक) अम्ल।",
  "x2":"हेल–फ़ोलहार्ड–ज़ेलिंस्की: α-हाइड्रोजन वाला अम्ल, Cl₂ या Br₂ और थोड़े लाल फ़ॉस्फ़ोरस के साथ, α-कार्बन पर हैलोजनित होता है (CH₃COOH → ClCH₂COOH)। विकार्बोक्सिलन: सोडियम लवण को सोडा लाइम (NaOH + CaO) के साथ गर्म करने पर CO₂ निकलती है और एक कार्बन कम वाला ऐल्केन बनता है (CH₃COONa → CH₄)। LiAlH₄ अम्लों को 1° ऐल्कोहॉल में अपचित करता है; PCl₅ या SOCl₂ से ऐसिल क्लोराइड; NH₃ और ऊष्मा से ऐमाइड।",
  "x3":"बेंज़ीन वलय पर –COOH इलेक्ट्रॉन खींचता है: बेंज़ोइक अम्ल का नाइट्रोकरण और ब्रोमीनन मेटा स्थान पर होता है और फ़्रीडेल–क्राफ़्ट्स अभिक्रिया नहीं होती। इसकी अम्लता मेथेनोइक और एथेनोइक अम्ल के बीच है।",
  "q5":"{m} g {f} को सोडा लाइम के साथ गर्म किया जाता है (शिक्षक का प्रयोगशाला प्रदर्शन)। क्या बनता है और अधिकतम कितना?",
  "s5b":"n = {m} ÷ {M} = {n} मोल; एक CO₂ हटती है, इसलिए शृंखला में एक कार्बन कम होता है",
  "q6":"Cl₂ और थोड़े लाल फ़ॉस्फ़ोरस के साथ {f} क्या देता है (हेल–फ़ोलहार्ड–ज़ेलिंस्की अभिक्रिया)?",
  "s6a":"यह अभिक्रिया एक α-हाइड्रोजन (–CO⁠OH के पास वाले कार्बन पर) को हैलोजन से बदलती है।",
  "s6.no":"α-हाइड्रोजन नहीं है: –CO⁠OH सीधे वलय से जुड़ा है, इसलिए हेल–फ़ोलहार्ड–ज़ेलिंस्की अभिक्रिया नहीं होती।",
  "a6.no":"कोई अभिक्रिया नहीं (α-हाइड्रोजन नहीं)",
  "q7":"{n} मोल {f} को शुष्क बर्फ़ (ठोस CO₂) पर डालकर अम्लीय किया जाता है। कौन-सा अम्ल बनता है और अधिकतम कितना?",
  "s7b":"1 : 1, अतः {n} मोल × {M} ग्राम/मोल = {g} g"
 },
 te:{
  "x1":"కార్బాక్సిలిక్ ఆమ్లాల తయారీ: 1° ఆల్కహాల్‌లు లేదా ఆల్డిహైడ్‌ల ఆక్సీకరణం (ఆమ్ల KMnO₄ లేదా K₂Cr₂O₇); ఆల్కైల్‌బెంజీన్‌ను KMnO₄ తో ఆక్సీకరణం (ఏ పార్శ్వ గొలుసైనా –COOH అవుతుంది: బెంజోయిక్ ఆమ్లం); నైట్రైల్‌లు లేదా అమైడ్‌లను ఆమ్లం లేదా క్షారంతో జలవిశ్లేషణ; గ్రిన్యార్డ్ కారకాన్ని CO₂ (పొడి మంచు) కు కలిపి తర్వాత ఆమ్లం; లేదా ఎసైల్ క్లోరైడ్‌లు, అన్‌హైడ్రైడ్‌లు, ఎస్టర్‌ల జలవిశ్లేషణ. పేర్లు: మీథనోయిక్, ఈథనోయిక్, ప్రొపనోయిక్, బెంజోయిక్, ఈథేన్-1,2-డయోయిక్ (ఆక్సాలిక్) ఆమ్లం.",
  "x2":"హెల్–వోల్‌హార్డ్–జెలిన్‌స్కీ: α-హైడ్రోజన్ గల ఆమ్లాన్ని Cl₂ లేదా Br₂, కొద్దిగా ఎర్ర భాస్వరంతో చర్య జరిపితే α-కార్బన్ వద్ద హాలోజనీకరణం జరుగుతుంది (CH₃COOH → ClCH₂COOH). డీకార్బాక్సిలేషన్: సోడియం లవణాన్ని సోడా సున్నం (NaOH + CaO) తో వేడిచేస్తే CO₂ పోయి ఒక కార్బన్ తక్కువ ఆల్కేన్ వస్తుంది (CH₃COONa → CH₄). LiAlH₄ ఆమ్లాలను 1° ఆల్కహాల్‌లుగా క్షయకరిస్తుంది; PCl₅ లేదా SOCl₂ ఎసైల్ క్లోరైడ్‌లను ఇస్తాయి; NH₃, వేడి అమైడ్‌లను ఇస్తాయి.",
  "x3":"బెంజీన్ వలయంపై –COOH ఎలక్ట్రాన్‌లను లాగుతుంది: బెంజోయిక్ ఆమ్లం మెటా స్థానంలో నైట్రేషన్, బ్రోమినేషన్ చెందుతుంది, ఫ్రీడెల్–క్రాఫ్ట్స్ చర్యలు జరపదు. దాని ఆమ్లత్వం మీథనోయిక్, ఈథనోయిక్ ఆమ్లాల మధ్య ఉంటుంది.",
  "q5":"{m} g {f} ను సోడా సున్నంతో వేడిచేస్తారు (ఉపాధ్యాయుని ప్రయోగశాల ప్రదర్శన). ఏమి ఏర్పడుతుంది, గరిష్ఠంగా ఎంత?",
  "s5b":"n = {m} ÷ {M} = {n} మోల్; ఒక CO₂ తొలగుతుంది, కాబట్టి గొలుసులో ఒక కార్బన్ తగ్గుతుంది",
  "q6":"Cl₂, కొద్దిగా ఎర్ర భాస్వరంతో {f} ఏమి ఇస్తుంది (హెల్–వోల్‌హార్డ్–జెలిన్‌స్కీ చర్య)?",
  "s6a":"ఈ చర్య ఒక α-హైడ్రోజన్‌ను (–CO⁠OH పక్క కార్బన్‌పై) హాలోజన్‌తో మారుస్తుంది.",
  "s6.no":"α-హైడ్రోజన్ లేదు: –CO⁠OH నేరుగా వలయానికి అతుక్కుని ఉంది, కాబట్టి హెల్–వోల్‌హార్డ్–జెలిన్‌స్కీ చర్య జరగదు.",
  "a6.no":"చర్య లేదు (α-హైడ్రోజన్ లేదు)",
  "q7":"{n} మోల్ {f} ను పొడి మంచు (ఘన CO₂) పై పోసి, తర్వాత ఆమ్లీకరిస్తారు. ఏ ఆమ్లం ఏర్పడుతుంది, గరిష్ఠంగా ఎంత?",
  "s7b":"1 : 1, కాబట్టి {n} మోల్ × {M} గ్రా/మోల్ = {g} g"
 },
 ta:{
  "x1":"கார்பாக்சிலிக் அமிலங்கள் தயாரிப்பு: 1° ஆல்கஹால்கள் அல்லது ஆல்டிஹைடுகளின் ஆக்சிஜனேற்றம் (அமில KMnO₄ அல்லது K₂Cr₂O₇); ஆல்கைல்பென்சீனை KMnO₄ ஆல் ஆக்சிஜனேற்றம் (எந்தப் பக்கச் சங்கிலியும் –COOH ஆகிறது: பென்சாயிக் அமிலம்); நைட்ரைல்கள் அல்லது அமைடுகளை அமிலம் அல்லது காரத்துடன் நீராற்பகுப்பு; கிரிக்னார்டு வினைப்பொருளை CO₂ (உலர் பனி) உடன் சேர்த்து பின் அமிலம்; அல்லது அசைல் குளோரைடுகள், நீரிலிகள், எஸ்டர்களின் நீராற்பகுப்பு. பெயர்கள்: மெத்தனாயிக், எத்தனாயிக், புரோப்பனாயிக், பென்சாயிக், ஈத்தேன்-1,2-டையாயிக் (ஆக்ஸாலிக்) அமிலம்.",
  "x2":"ஹெல்–வோல்ஹார்டு–செலின்ஸ்கி: α-ஹைட்ரஜன் உள்ள அமிலத்தை Cl₂ அல்லது Br₂, சிறிது சிவப்பு பாஸ்பரஸுடன் வினைப்படுத்தினால் α-கார்பனில் ஹாலஜனேற்றம் நிகழ்கிறது (CH₃COOH → ClCH₂COOH). கார்பாக்சில் நீக்கம்: சோடியம் உப்பை சோடா சுண்ணாம்பு (NaOH + CaO) உடன் சூடாக்கினால் CO₂ வெளியேறி ஒரு கார்பன் குறைந்த ஆல்கேன் கிடைக்கிறது (CH₃COONa → CH₄). LiAlH₄ அமிலங்களை 1° ஆல்கஹால்களாக ஒடுக்குகிறது; PCl₅ அல்லது SOCl₂ அசைல் குளோரைடுகளைத் தருகின்றன; NH₃, வெப்பம் அமைடுகளைத் தருகின்றன.",
  "x3":"பென்சீன் வளையத்தில் –COOH எலக்ட்ரான்களை இழுக்கிறது: பென்சாயிக் அமிலம் மெட்டா இடத்தில் நைட்ரோஏற்றம், புரோமினேற்றம் அடைகிறது, ஃப்ரீடல்–கிராஃப்ட்ஸ் வினைகள் நிகழ்வதில்லை. அதன் அமிலத்தன்மை மெத்தனாயிக், எத்தனாயிக் அமிலங்களுக்கு இடையில் உள்ளது.",
  "q5":"{m} g {f} சோடா சுண்ணாம்புடன் சூடாக்கப்படுகிறது (ஆசிரியரின் ஆய்வக செயல்விளக்கம்). என்ன உருவாகும், அதிகபட்சம் எவ்வளவு?",
  "s5b":"n = {m} ÷ {M} = {n} மோல்; ஒரு CO₂ நீங்குகிறது, எனவே சங்கிலியில் ஒரு கார்பன் குறைகிறது",
  "q6":"Cl₂, சிறிது சிவப்பு பாஸ்பரஸுடன் {f} என்ன தரும் (ஹெல்–வோல்ஹார்டு–செலின்ஸ்கி வினை)?",
  "s6a":"இந்த வினை ஒரு α-ஹைட்ரஜனை (–CO⁠OH அருகிலுள்ள கார்பனில்) ஹாலஜனால் மாற்றுகிறது.",
  "s6.no":"α-ஹைட்ரஜன் இல்லை: –CO⁠OH நேரடியாக வளையத்துடன் இணைந்துள்ளது, எனவே ஹெல்–வோல்ஹார்டு–செலின்ஸ்கி வினை இல்லை.",
  "a6.no":"வினை இல்லை (α-ஹைட்ரஜன் இல்லை)",
  "q7":"{n} மோல் {f} உலர் பனி (திட CO₂) மீது ஊற்றப்பட்டு பின் அமிலமாக்கப்படுகிறது. எந்த அமிலம் உருவாகும், அதிகபட்சம் எவ்வளவு?",
  "s7b":"1 : 1, எனவே {n} மோல் × {M} கி/மோல் = {g} g"
 },
 kn:{
  "x1":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲಗಳ ತಯಾರಿಕೆ: 1° ಆಲ್ಕೋಹಾಲ್ ಅಥವಾ ಆಲ್ಡಿಹೈಡ್‌ಗಳ ಉತ್ಕರ್ಷಣ (ಆಮ್ಲೀಯ KMnO₄ ಅಥವಾ K₂Cr₂O₇); ಆಲ್ಕೈಲ್‌ಬೆಂಜೀನ್ ಅನ್ನು KMnO₄ ನಿಂದ ಉತ್ಕರ್ಷಣ (ಯಾವುದೇ ಪಾರ್ಶ್ವ ಸರಪಳಿ –COOH ಆಗುತ್ತದೆ: ಬೆಂಜೋಯಿಕ್ ಆಮ್ಲ); ನೈಟ್ರೈಲ್ ಅಥವಾ ಅಮೈಡ್‌ಗಳ ಆಮ್ಲ ಅಥವಾ ಕ್ಷಾರದೊಂದಿಗೆ ಜಲವಿಭಜನೆ; ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕವನ್ನು CO₂ (ಒಣ ಮಂಜುಗಡ್ಡೆ) ಗೆ ಸೇರಿಸಿ ನಂತರ ಆಮ್ಲ; ಅಥವಾ ಏಸೈಲ್ ಕ್ಲೋರೈಡ್, ಅನ್‌ಹೈಡ್ರೈಡ್, ಎಸ್ಟರ್‌ಗಳ ಜಲವಿಭಜನೆ. ಹೆಸರುಗಳು: ಮೀಥನೋಯಿಕ್, ಈಥನೋಯಿಕ್, ಪ್ರೊಪನೋಯಿಕ್, ಬೆಂಜೋಯಿಕ್, ಈಥೇನ್-1,2-ಡಯೋಯಿಕ್ (ಆಕ್ಸಾಲಿಕ್) ಆಮ್ಲ.",
  "x2":"ಹೆಲ್–ವೋಲ್‌ಹಾರ್ಡ್–ಜೆಲಿನ್‌ಸ್ಕಿ: α-ಹೈಡ್ರೋಜನ್ ಇರುವ ಆಮ್ಲವನ್ನು Cl₂ ಅಥವಾ Br₂ ಮತ್ತು ಸ್ವಲ್ಪ ಕೆಂಪು ರಂಜಕದೊಂದಿಗೆ ವರ್ತಿಸಿದರೆ α-ಕಾರ್ಬನ್‌ನಲ್ಲಿ ಹ್ಯಾಲೋಜನೀಕರಣ (CH₃COOH → ClCH₂COOH). ಡೀಕಾರ್ಬಾಕ್ಸಿಲೀಕರಣ: ಸೋಡಿಯಂ ಲವಣವನ್ನು ಸೋಡಾ ಸುಣ್ಣ (NaOH + CaO) ದೊಂದಿಗೆ ಬಿಸಿಮಾಡಿದರೆ CO₂ ಹೊರಹೋಗಿ ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ ಆಲ್ಕೇನ್ ಉಂಟಾಗುತ್ತದೆ (CH₃COONa → CH₄). LiAlH₄ ಆಮ್ಲಗಳನ್ನು 1° ಆಲ್ಕೋಹಾಲ್ ಆಗಿಸುತ್ತದೆ; PCl₅ ಅಥವಾ SOCl₂ ಏಸೈಲ್ ಕ್ಲೋರೈಡ್ ನೀಡುತ್ತವೆ; NH₃ ಮತ್ತು ಶಾಖ ಅಮೈಡ್ ನೀಡುತ್ತವೆ.",
  "x3":"ಬೆಂಜೀನ್ ಉಂಗುರದಲ್ಲಿ –COOH ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುತ್ತದೆ: ಬೆಂಜೋಯಿಕ್ ಆಮ್ಲ ಮೆಟಾ ಸ್ಥಾನದಲ್ಲಿ ನೈಟ್ರೀಕರಣ, ಬ್ರೋಮೀಕರಣಗೊಳ್ಳುತ್ತದೆ, ಫ್ರೀಡೆಲ್–ಕ್ರಾಫ್ಟ್ಸ್ ಕ್ರಿಯೆ ನಡೆಯುವುದಿಲ್ಲ. ಇದರ ಆಮ್ಲೀಯತೆ ಮೀಥನೋಯಿಕ್ ಮತ್ತು ಈಥನೋಯಿಕ್ ಆಮ್ಲಗಳ ನಡುವೆ.",
  "q5":"{m} g {f} ಅನ್ನು ಸೋಡಾ ಸುಣ್ಣದೊಂದಿಗೆ ಬಿಸಿಮಾಡಲಾಗುತ್ತದೆ (ಶಿಕ್ಷಕರ ಪ್ರಯೋಗಾಲಯ ಪ್ರದರ್ಶನ). ಏನು ಉಂಟಾಗುತ್ತದೆ, ಗರಿಷ್ಠ ಎಷ್ಟು?",
  "s5b":"n = {m} ÷ {M} = {n} ಮೋಲ್; ಒಂದು CO₂ ಹೊರಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸರಪಳಿಯಲ್ಲಿ ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ",
  "q6":"Cl₂ ಮತ್ತು ಸ್ವಲ್ಪ ಕೆಂಪು ರಂಜಕದೊಂದಿಗೆ {f} ಏನು ನೀಡುತ್ತದೆ (ಹೆಲ್–ವೋಲ್‌ಹಾರ್ಡ್–ಜೆಲಿನ್‌ಸ್ಕಿ ಕ್ರಿಯೆ)?",
  "s6a":"ಈ ಕ್ರಿಯೆ ಒಂದು α-ಹೈಡ್ರೋಜನ್ ಅನ್ನು (–CO⁠OH ಪಕ್ಕದ ಕಾರ್ಬನ್‌ನಲ್ಲಿ) ಹ್ಯಾಲೋಜನ್‌ನಿಂದ ಬದಲಿಸುತ್ತದೆ.",
  "s6.no":"α-ಹೈಡ್ರೋಜನ್ ಇಲ್ಲ: –CO⁠OH ನೇರವಾಗಿ ಉಂಗುರಕ್ಕೆ ಅಂಟಿದೆ, ಆದ್ದರಿಂದ ಹೆಲ್–ವೋಲ್‌ಹಾರ್ಡ್–ಜೆಲಿನ್‌ಸ್ಕಿ ಕ್ರಿಯೆ ನಡೆಯುವುದಿಲ್ಲ.",
  "a6.no":"ವರ್ತನೆ ಇಲ್ಲ (α-ಹೈಡ್ರೋಜನ್ ಇಲ್ಲ)",
  "q7":"{n} ಮೋಲ್ {f} ಅನ್ನು ಒಣ ಮಂಜುಗಡ್ಡೆ (ಘನ CO₂) ಮೇಲೆ ಸುರಿದು ನಂತರ ಆಮ್ಲೀಕರಿಸಲಾಗುತ್ತದೆ. ಯಾವ ಆಮ್ಲ ಉಂಟಾಗುತ್ತದೆ, ಗರಿಷ್ಠ ಎಷ್ಟು?",
  "s7b":"1 : 1, ಆದ್ದರಿಂದ {n} ಮೋಲ್ × {M} ಗ್ರಾಂ/ಮೋಲ್ = {g} g"
 }
};
const addX=o=>{ Object.keys(XI).forEach(l=>{ const t=XI[l]; Object.keys(t).forEach(k=>{ o[l][k]=(l==='en'||l==='es')?t[k]:t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:XF(m)); }); }); return o; };
TB.topic({
id:ID, subj:'chem', ord:71, short:"R–CO⁠OH ⇌ R–CO⁠O⁻ + H⁺",
hint:[],
route:[{re:'carboxylic acids? (acidity|strength)|acidity of carboxylic|strength of carboxylic|chloro ?acetic|chloroethanoic|(di|tri)chloro(acetic|ethanoic)|fluoro ?acetic|substituent|electron[- ]withdrawing (group|substituent)|esterification (yield|equilibrium|constant)|ester yield|methanoic acid|formic acid|butanoic|benzoic acid|citric acid|cloroac[eé]tico|tricloroac|[aá]cido f[oó]rmico|[aá]cido metanoico|[aá]cido butanoico|[aá]cido benzoico|[aá]cido c[ií]trico|rendimiento del [eé]ster|sustituyente|acidez de los [aá]cidos carbox', kw:'cx', s:16}],   // beats Functional Groups (carboxylic, ester), Ionic Equilibrium (Ka, vinegar) and pH (lemon)
formula:'R–CO⁠OH ⇌ R–CO⁠O⁻ + H⁺ · R–CO⁠OH + C₂H₅OH ⇌ R–CO⁠O–C₂H₅ + H₂O',
params:{ a:{l:'p.a',choice:AC}, c:{l:'p.c',u:'M',min:0.001,max:2,step:0.001}, n:{l:'p.n',min:0.2,max:5,step:0.1} },
examples:[
  {id:'vinegar',set:{a:'CH₃–'+CO,c:0.8,n:1}},
  {id:'lemon',set:{a:'C₆H₈O₇',c:0.1,n:1}},
  {id:'aspirin',set:{a:'C₉H₈O₄',c:0.003,n:1}},
  {id:'fruit',set:{a:'C₃H₇–'+CO,c:1,n:3}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.a'),r.f+' · pKₐ = '+fmt(r.pka)],[tx('v.ka'),sci(r.Ka)],[tx('v.al'),fmt(r.al*100)+' %'],['pH',fmt(r.pH)],[tx('v.rel'),tx('u.x',{x:fmt(r.rel)})],[tx('v.y'),fmt(r.y*100)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], ai=r.ai, S=(k,v)=>tx('sw.'+k,v), nm=S('n'+ai);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, formulas and names are filled in with {placeholders}.
  const home={vinegar:1,lemon:6,aspirin:7,fruit:2}[ex.id], at=home===ai, pct=r.al*100;
  out.push((at&&['vinegar','lemon','aspirin','fruit'].includes(ex.id)?S(ex.id)+' ':'')+S('board',{nm,f:r.f,c:fmt(r.c)}));
  out.push(S('give'));
  const ek={ref:'eRef',pI:ai===1?'ePI1':'ePIn',mI:ai===3?'eMICl':'eMIO',mI3:'eMI3',ar:'eAr'}[r.ef];
  out.push(S(ek)+' '+S(ai===1?'pkRef':r.rel<1?'pkWeak':'pkStrong',{pK:'pKa',pka:fmt(r.pka),rel:fmt(r.rel)}));
  out.push(S(pct<0.1?'few':pct<1?'k1000':'k100',{x:pct<1?fmt(pct*10,0):fmt(pct,0),pH:fmt(r.pH)}));
  out.push(S('ester',{n:fmt(r.n),y:fmt(r.y*100)}));
  if(at&&ex.id==='aspirin') out.push(S('med'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const v={f:r.f,c:fmt(r.c),k:fmt(r.pka),al:fmt(r.al*100),ph:fmt(r.pH),x:fmt(r.rel),n:fmt(r.n),y:fmt(r.y*100),e:fmt(r.y)};
  return [tx('t1',v),tx('t2.'+r.ef,v),tx('t3',v),tx('t4.'+ex.id)].concat(xTalk(p,r,ex)); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  const atom=(x,y,R,fill,txt,tc)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+Math.round(Math.min(R*0.8,17))+'px '+CF; c.fillText(txt,x,y+1,R*2.2); } };
  const line=(x1,y1,x2,y2,col,w)=>{ c.strokeStyle=col; c.lineWidth=w||5; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); };
  // the everyday setting (top left)
  const ix=60, iy=92;
  if(ex.id==='vinegar'){ c.fillStyle='rgba(255,236,179,0.8)'; rr(c,ix-16,iy-14,32,54,8); c.fill(); c.fillStyle='#8d6e63'; c.fillRect(ix-7,iy-30,14,16); c.fillStyle='#fff'; c.fillRect(ix-12,iy+4,24,14); }
  else if(ex.id==='lemon'){ const s=1+0.05*Math.sin(t*3); c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(ix,iy+6,28*s,20*s,0,0,7); c.fill(); c.fillStyle='#f9a825'; c.beginPath(); c.arc(ix+28*s,iy+6,5,0,7); c.fill(); c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(ix-18,iy-14,10,5,-0.5,0,7); c.fill(); }
  else if(ex.id==='aspirin'){ for(let k=0;k<3;k++){ c.fillStyle='#eceff1'; c.beginPath(); c.arc(ix-22+k*22,iy+8+3*Math.sin(t*2+k),11,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.beginPath(); c.moveTo(ix-30+k*22,iy+8+3*Math.sin(t*2+k)); c.lineTo(ix-14+k*22,iy+8+3*Math.sin(t*2+k)); c.stroke(); } }
  else { c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(ix,iy+10,18,26,0,0,7); c.fill(); c.strokeStyle='#e65100'; c.lineWidth=2; for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(ix-16,iy+k*12+10); c.lineTo(ix+16,iy-k*12+10); c.stroke(); }
    c.fillStyle='#43a047'; for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(ix+k*8,iy-14); c.lineTo(ix+k*14,iy-36-2*Math.sin(t*2+k)); c.lineTo(ix+k*8+4,iy-14); c.fill(); } }
  // the acid molecule: X–C(=O)–O–H, the H⁺ leaves; the group X pushes or pulls electrons
  const cx=290, cy=150, A=ease(T/0.5);
  c.font='800 17px '+CF; const xw=Math.max(56,c.measureText(XG[r.ai]).width+18), xx=cx-80-xw/2;
  const pull=r.ef==='mI'||r.ef==='mI3'||r.ef==='ar', push=r.ef==='pI';
  c.fillStyle=pull?'#43a047':push?'#78909c':'#90a4ae'; rr(c,xx-xw/2,cy-20,xw,40,12); c.fill(); c.fillStyle='#fff'; c.fillText(XG[r.ai],xx,cy+1);
  line(xx+xw/2,cy,cx-22,cy,THEME.muted,5); atom(cx,cy,22,'#37474f','C');
  line(cx-4,cy-20,cx-4,cy-62,THEME.ink,4); line(cx+6,cy-20,cx+6,cy-62,THEME.ink,4); atom(cx+1,cy-78,18,'#e53935','O');
  line(cx+22,cy,cx+68,cy,THEME.muted,5); atom(cx+86,cy,18,'#e53935',r.al>0.5&&A>0.5?'O⁻':'O');
  const hx=cx+124+90*A*Math.min(1,r.al*4+0.25), hy=cy-60*A*Math.min(1,r.al*4+0.25); if(A<0.2) line(cx+104,cy,cx+112,cy,THEME.ink,4); atom(hx,hy,13,'#eceff1',A>0.2?'H⁺':'H','#37474f');
  // electron push/pull arrows along the chain
  const ph=(t*1.6)%1, dir=pull?-1:1;
  if(pull||push){ for(let k=0;k<3;k++){ const f=((k/3+ph)%1), x=pull?(cx+40-f*(cx+40-xx-xw/2)):(xx+xw/2+f*(cx+40-xx-xw/2)); c.fillStyle=pull?THEME.good:THEME.fric; c.beginPath(); c.moveTo(x+dir*-8,cy+32); c.lineTo(x+dir*8,cy+26); c.lineTo(x+dir*8,cy+38); c.closePath(); c.fill(); }
    label(c,tx(pull?'c.pull':'c.push'),(xx+cx)/2,cy+60,pull?THEME.good:THEME.fric,14); }
  label(c,tx('c.ion',{al:fmt(r.al*100)}),300,36,THEME.ink,16);
  // the beaker: 24 particles, some ionised
  const bx=120, by=228, bw=200, bh=130, ni=Math.round(clamp(r.al,0,1)*24);
  c.fillStyle='rgba(129,212,250,0.25)'; rr(c,bx,by,bw,bh,10); c.fill(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx,by-8); c.lineTo(bx,by+bh); c.lineTo(bx+bw,by+bh); c.lineTo(bx+bw,by-8); c.stroke();
  for(let k=0;k<24;k++){ const gx=bx+18+(k%8)*23+4*Math.sin(t*2+k), gy=by+22+Math.floor(k/8)*38+4*Math.cos(t*1.7+k*1.3);
    if(k<ni){ c.fillStyle='#ffca28'; c.beginPath(); c.arc(gx,gy-7,4,0,7); c.fill(); c.fillStyle='#66bb6a'; c.beginPath(); c.arc(gx+3,gy+7,6,0,7); c.fill(); }
    else { c.fillStyle='#90a4ae'; c.beginPath(); c.arc(gx,gy,7,0,7); c.fill(); } }
  label(c,'pH '+fmt(r.pH)+' · '+fmt(r.c)+' M',bx+bw/2,by+bh+16,THEME.vel,14);
  // esterification bar
  const ex0=360, ey=236, ew=230, Y=t>=999?r.y:r.y*clamp((t%6)/3,0,1);
  label(c,tx('c.est'),ex0+ew/2,ey,THEME.ink,14);
  c.fillStyle=THEME.grid; rr(c,ex0,ey+28,ew,26,8); c.fill(); c.fillStyle=THEME.gold; rr(c,ex0,ey+28,Math.max(4,ew*Y),26,8); c.fill();
  label(c,fmt(Y*100)+' % · K ≈ 4',ex0+ew/2,ey+76,THEME.gold,14);
  label(c,tx('c.ratio',{n:fmt(r.n)}),ex0+ew/2,ey+110,THEME.muted,13);
  // right panel: acid strength of all eight acids (bar = 6 − pKa)
  label(c,tx('c.str'),787,40,THEME.ink,14);
  const order=[4,3,6,7,0,5,1,2];
  order.forEach((i,j)=>{ const y=76+j*38, L=clamp((6-PKA[i])/6,0.03,1)*140, on=i===r.ai;
    c.fillStyle=on?THEME.gold:THEME.muted; c.font=(on?'900 ':'700 ')+'12px '+CF; c.textAlign='right'; c.fillText(AC[i],760,y,116);
    c.fillStyle=on?THEME.gold:'rgba(127,140,200,0.55)'; rr(c,768,y-9,on?L*(0.85+0.15*Math.abs(Math.sin(t*2))):L,18,5); c.fill();
    c.fillStyle=on?THEME.ink:THEME.muted; c.textAlign='left'; c.fillText(fmt(PKA[i]),768+L+6,y,40); });
  c.textAlign='center'; label(c,tx('c.stronger'),787,370,THEME.good,13);
  // cards
  const cards=[['pH',fmt(r.pH)],[tx('v.al'),fmt(r.al*100)+' %'],[tx('v.rel'),tx('u.x',{x:fmt(r.rel)})],[tx('v.y'),fmt(r.y*100)+' %']];
  cards.forEach(([a2,b2],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,x+110,430,205); c.fillStyle=i===3?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b2,x+110,478,205); });
},
problems(p,r,ex){
  const v={f:r.f,c:fmt(r.c),k:fmt(r.pka),Ka:sci(r.Ka),H:sci(r.H),ph:fmt(r.pH)};
  const cur={from:true,q:tx('q1',v),steps:['Kₐ = 10^(−'+fmt(r.pka)+') = '+sci(r.Ka),tx('s.h',v),'pH = −log '+sci(r.H)+' = '+fmt(r.pH)],ans:'pH = '+fmt(r.pH)};
  const X=pick([['Cl–CH₂–'+CO,2.86],['Cl₂CH–'+CO,1.29],['Cl₃C–'+CO,0.65],['F–CH₂–'+CO,2.59],['H–'+CO,3.75]]), rx=Math.pow(10,4.76-X[1]);
  const q2={q:tx('q2',{f:X[0],k:X[1]}),steps:[tx('s.r',{k:X[1]}),'10^('+fmt(4.76-X[1])+') = '+fmt(rx)],ans:tx('u.x',{x:fmt(rx)})};
  const n3=pick([1,2,3,4]), y3=yieldK(n3);
  const q3={q:tx('q3',{n:n3}),steps:['x² ÷ ((1 − x)('+n3+' − x)) = 4','3x² − '+(4*(1+n3))+'x + '+(4*n3)+' = 0',tx('s.x',{x:fmt(y3)})],ans:tx('u.mol',{n:fmt(y3)})};
  const m4=pick([6,12,30,60]), n4=m4/60;
  const q4={q:tx('q4',{m:m4}),steps:[tx('s.n',{m:m4,n:fmt(n4)}),tx('s.e',{n:fmt(n4),e:fmt(n4*2/3),g:fmt(n4*2/3*88)})],ans:fmt(n4*2/3*88)+' g'};
  return [cur,q2,q3,q4].concat(xProb(p,r,ex));
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw;
  for(const [k,i] of [['a4',4],['a3',3],['a6',6],['a7',7],['a5',5],['a2',2],['a0',0],['a1',1]]) if(x.has(q,KW[k])){ setP('a',AC[i],tx('p.a')+': '+AC[i]); break; }
  nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,''), al=a.toLowerCase(), pre=raw[n.at-1]||' ';
    if(/[a-zऀ-೿]/i.test(pre)){ if(!n.kind) n.kind='used'; return; }
    const mM=/^mM(?![a-z])/.test(a), M=/^(M(?![a-zA-Z])|mol\s*\/\s*l|molar)/i.test(a)||(KW.molar||[]).some(w=>al.startsWith(w));
    if(mM||M){ setP('c',n.v*(mM?0.001:1)); n.kind='used'; }
    else if((KW.moles||[]).some(w=>al.startsWith(w))||/^(mol|moles)\b/.test(al)){ setP('n',n.v,tx('p.n')+' = '+tx('u.mol',{n:n.v})); n.kind='used'; } }); },
tests:[
  ["en","vinegar: 0.8 M ethanoic acid, carboxylic acid strength and ester yield","vinegar",{"a":"CH₃–CO⁠OH","c":0.8}],
  ["en","citric acid in lemon juice, 0.1 M","lemon",{"a":"C₆H₈O₇","c":0.1}],
  ["en","aspirin tablet: 0.003 M acetylsalicylic acid, acidity of carboxylic acids","aspirin",{"a":"C₉H₈O₄","c":0.003}],
  ["en","fruity ester: esterification yield of butanoic acid with 3 mol ethanol","fruit",{"a":"C₃H₇–CO⁠OH","n":3}],
  ["en","why is chloroacetic acid stronger? 0.1 M","vinegar",{"a":"Cl–CH₂–CO⁠OH","c":0.1}],
  ["es","ácido cítrico del limón, 0.2 M","lemon",{"a":"C₆H₈O₇","c":0.2}],
  ["es","aroma de piña: rendimiento del éster de ácido butanoico con 2 mol de etanol","fruit",{"a":"C₃H₇–CO⁠OH","n":2}],
  ["hi","नींबू में सिट्रिक अम्ल, 0.1 M","lemon",{"a":"C₆H₈O₇","c":0.1}],
  ["te","వెనిగర్: 0.8 M ఇథనోయిక్ ఆమ్లం, కార్బాక్సిలిక్ ఆమ్ల బలం","vinegar",{"a":"CH₃–CO⁠OH","c":0.8}],
  ["ta","ஆஸ்பிரின் மாத்திரை: கார்பாக்சிலிக் அமில வலிமை, 0.003 M","aspirin",{"a":"C₉H₈O₄","c":0.003}],
  ["kn","ಹಣ್ಣಿನ ಸುವಾಸನೆಯ ಎಸ್ಟರ್ ಇಳುವರಿ: ಬ್ಯೂಟನೋಯಿಕ್ ಆಮ್ಲ, 3 ಮೋಲ್ ಎಥನಾಲ್","fruit",{"a":"C₃H₇–CO⁠OH","n":3}]
],
i18n:addX({
 en:{
  "sw.n0":"methanoic acid","sw.n1":"ethanoic acid","sw.n2":"butanoic acid","sw.n3":"chloroethanoic acid","sw.n4":"trichloroethanoic acid","sw.n5":"benzoic acid","sw.n6":"citric acid","sw.n7":"aspirin","sw.vinegar":"Vinegar is ethanoic acid in water.","sw.lemon":"Lemons taste sour because of citric acid.","sw.aspirin":"Aspirin, a pain medicine, is a carboxylic acid.","sw.fruit":"Flavour factories make fruity smells from an acid and an alcohol.","sw.board":"Board: {nm} ({f}) at {c} M (moles per litre) in water.","sw.give":"A carboxylic acid gives away H⁺ from its –COOH group. Groups that <b>pull</b> electrons away make that easier (a stronger acid); groups that <b>push</b> electrons in make it harder.","sw.eRef":"Only an H is attached, with no carbon group pushing electrons in, so it is a bit stronger than ethanoic acid.","sw.ePI1":"Its CH₃ group pushes electrons in a little: this is the reference acid.","sw.ePIn":"Its carbon chain pushes electrons in, so it is a little weaker.","sw.eMICl":"The Cl atom pulls electrons away, so it is stronger.","sw.eMIO":"Its oxygen-rich groups pull electrons away, so it is stronger.","sw.eMI3":"Three Cl atoms pull electrons hard, so it is much stronger.","sw.eAr":"The ring next to –COOH pulls electrons slightly, so it is a little stronger.","sw.pkRef":"{pK} = {pka} (acid score: smaller = stronger).","sw.pkWeak":"{pK} = {pka} (acid score: smaller = stronger), a little above ethanoic acid's 4.76.","sw.pkStrong":"{pK} = {pka} (acid score: smaller = stronger), about <b>{rel} times</b> as strong as ethanoic acid.","sw.few":"Fewer than 1 in 1,000 molecules give away their H⁺, so the pH is <b>{pH}</b>.","sw.k1000":"About {x} in 1,000 molecules give away their H⁺, so the pH is <b>{pH}</b>.","sw.k100":"About {x} in 100 molecules give away their H⁺, so the pH is <b>{pH}</b>.","sw.ester":"With ethanol, the acid makes a fruity-smelling <b>ester</b>, but the reaction runs both ways and stops part way. With {n} mol of ethanol per mol of acid, about <b>{y} %</b> becomes ester; extra ethanol pushes it further.","sw.med":"Take medicines only as a doctor or pharmacist advises.","sw.try":"Try it: raise the ethanol slider and watch the ester bar grow.",
  "name":"Carboxylic Acids: Acidity & Esterification",
  "fsub":"the –CO⁠OH group gives up H⁺; groups that pull electrons (–I) make the acid stronger, groups that push them (+I) make it weaker; with an alcohol it forms a fruity ester",
  "idea":"A carboxylic acid R–CO⁠OH loses H⁺ from its O–H. The carboxylate ion R–CO⁠O⁻ is stabilised by resonance (the charge is shared by two oxygens), so carboxylic acids are much stronger than alcohols and phenols, though still weak acids (pKₐ about 3–5). Whatever is attached to the –CO⁠OH changes the strength: electron-withdrawing groups such as Cl, F or –NO₂ (–I effect) spread the negative charge and make the acid stronger, the more of them and the closer they are, the stronger; electron-donating alkyl groups (+I) make it weaker. So Cl₃C–CO⁠OH > Cl–CH₂–CO⁠OH > H–CO⁠OH > CH₃–CO⁠OH. With an alcohol and a little conc. sulphuric acid, a carboxylic acid forms an ester and water: this esterification is reversible (K ≈ 4 for ethanoic acid and ethanol), so extra alcohol or removing water raises the yield.",
  "p.a":"acid","p.c":"concentration","p.n":"ethanol per mole of acid",
  "ex.vinegar":"🫙 Vinegar (ethanoic acid)","ex.lemon":"🍋 Citric acid in lemons","ex.aspirin":"💊 Aspirin (a carboxylic acid)","ex.fruit":"🍍 Fruity esters (flavour factory)",
  "v.a":"acid","v.ka":"Kₐ","v.al":"ionised","v.rel":"vs ethanoic acid","v.y":"ester yield",
  "u.x":"{x} ×","u.mol":"{n} mol",
  "t1":"{c} mol/L of {f} (pKₐ {k}): only {al} % of the molecules give up H⁺, so pH = {ph}. It is {x} times as strong as ethanoic acid.",
  "t2.ref":"Methanoic acid has only H on its –CO⁠OH. With no electron-pushing alkyl group it is stronger than ethanoic acid (pKₐ 3.75 against 4.76).",
  "t2.pI":"The alkyl group pushes electrons towards –CO⁠O⁻ (+I effect). That puts more negative charge on the ion and makes it less stable, so the acid is weaker (pKₐ {k}).",
  "t2.mI":"Electronegative atoms near –CO⁠OH pull electrons away (–I effect). The negative charge of –CO⁠O⁻ is spread out and the ion is more stable, so the acid is stronger (pKₐ {k}).",
  "t2.mI3":"Three Cl atoms pull electrons hard (strong –I effect): trichloroethanoic acid (pKₐ {k}) is about 10 000 times as strong as ethanoic acid. More pulling groups, closer to –CO⁠OH, give a stronger acid.",
  "t2.ar":"An aromatic ring is attached here: its sp² carbon pulls electrons slightly, so the acid is a little stronger than ethanoic acid (pKₐ {k}).",
  "t3":"Ask: which is stronger, Cl–CH₂–CO⁠OH or CH₃–CO⁠OH, and why? (Chloroethanoic acid: Cl pulls electrons (–I) and stabilises the anion. Then ask what happens to the ester yield with {n} mol ethanol: {y} %.)",
  "t4.vinegar":"Vinegar is 4–8% ethanoic acid in water, made when bacteria oxidise the ethanol of a fermented liquid. It preserves pickles because few microbes grow in acid.",
  "t4.lemon":"Lemons contain about 5–6% citric acid, which has three –CO⁠OH groups; the first ionises most (pKₐ 3.13). Citric acid is also added to soft drinks and jams for a sour taste.",
  "t4.aspirin":"Aspirin (acetylsalicylic acid) is a carboxylic acid used to relieve pain and fever. It can irritate the stomach lining, so it should be taken only as a doctor or pharmacist advises.",
  "t4.fruit":"Esters give fruits their smell: ethyl butanoate smells of pineapple, ethyl ethanoate of pear drops. Flavour factories make them from an acid and an alcohol, using extra alcohol to push the reversible reaction forward.",
  "c.pull":"group pulls e⁻ (–I)","c.push":"group pushes e⁻ (+I)","c.ion":"{al} % ionised","c.est":"ester yield","c.ratio":"{n} mol ethanol : 1 mol acid","c.str":"acid strength (pKₐ)","c.stronger":"longer bar = stronger",
  "q1":"On the board: {c} mol/L of {f} (pKₐ = {k}). Find [H⁺] and the pH.",
  "s.h":"[H⁺] = (−Kₐ + √(Kₐ² + 4·Kₐ·{c})) ÷ 2 = {H} mol/L",
  "q2":"Ethanoic acid has pKₐ 4.76 and {f} has pKₐ {k}. How many times stronger is {f}?",
  "s.r":"Kₐ ratio = 10^(4.76 − {k})",
  "q3":"1 mol of ethanoic acid is heated with {n} mol of ethanol until equilibrium (K = 4). How many moles of ethyl ethanoate form?",
  "s.x":"take the root below 1: x = {x} mol",
  "q4":"{m} g of ethanoic acid (60 g/mol) is heated with an equal number of moles of ethanol (K = 4, yield 2/3). What mass of ethyl ethanoate (88 g/mol) forms?",
  "s.n":"n = {m} ÷ 60 = {n} mol","s.e":"ester = {n} × 2/3 = {e} mol → {e} × 88 = {g} g"
 },
 es:{
  "sw.n0":"ácido metanoico","sw.n1":"ácido etanoico","sw.n2":"ácido butanoico","sw.n3":"ácido cloroetanoico","sw.n4":"ácido tricloroetanoico","sw.n5":"ácido benzoico","sw.n6":"ácido cítrico","sw.n7":"aspirina","sw.vinegar":"El vinagre es ácido etanoico en agua.","sw.lemon":"Los limones saben agrios por el ácido cítrico.","sw.aspirin":"La aspirina, un medicamento para el dolor, es un ácido carboxílico.","sw.fruit":"Las fábricas de sabores hacen olores afrutados a partir de un ácido y un alcohol.","sw.board":"En la pizarra: {nm} ({f}) a {c} M (moles por litro) en agua.","sw.give":"Un ácido carboxílico cede H⁺ de su grupo –COOH. Los grupos que <b>atraen</b> electrones lo facilitan (ácido más fuerte); los que <b>empujan</b> electrones hacia dentro lo dificultan.","sw.eRef":"Solo lleva unido un H, sin ningún grupo de carbono que empuje electrones, así que es algo más fuerte que el ácido etanoico.","sw.ePI1":"Su grupo CH₃ empuja un poco de electrones hacia dentro: este es el ácido de referencia.","sw.ePIn":"Su cadena de carbonos empuja electrones hacia dentro, así que es un poco más débil.","sw.eMICl":"El átomo de Cl atrae electrones, así que es más fuerte.","sw.eMIO":"Sus grupos ricos en oxígeno atraen electrones, así que es más fuerte.","sw.eMI3":"Tres átomos de Cl atraen electrones con fuerza, así que es mucho más fuerte.","sw.eAr":"El anillo junto al –COOH atrae un poco los electrones, así que es algo más fuerte.","sw.pkRef":"{pK} = {pka} (nota de acidez: más pequeño = más fuerte).","sw.pkWeak":"{pK} = {pka} (nota de acidez: más pequeño = más fuerte), un poco por encima del 4.76 del ácido etanoico.","sw.pkStrong":"{pK} = {pka} (nota de acidez: más pequeño = más fuerte), unas <b>{rel} veces</b> más fuerte que el ácido etanoico.","sw.few":"Menos de 1 de cada 1,000 moléculas cede su H⁺, así que el pH es <b>{pH}</b>.","sw.k1000":"Unas {x} de cada 1,000 moléculas ceden su H⁺, así que el pH es <b>{pH}</b>.","sw.k100":"Unas {x} de cada 100 moléculas ceden su H⁺, así que el pH es <b>{pH}</b>.","sw.ester":"Con etanol, el ácido forma un <b>éster</b> de olor afrutado, pero la reacción va en los dos sentidos y se queda a medias. Con {n} mol de etanol por mol de ácido, cerca del <b>{y} %</b> se vuelve éster; más etanol lo empuja más allá.","sw.med":"Toma los medicamentos solo como indique el médico o el farmacéutico.","sw.try":"Pruébalo: sube el control de etanol y mira cómo crece la barra del éster.",
  "name":"Ácidos carboxílicos: acidez y esterificación",
  "fsub":"el grupo –CO⁠OH cede H⁺; los grupos que atraen electrones (–I) hacen el ácido más fuerte y los que los empujan (+I), más débil; con un alcohol forma un éster de olor afrutado",
  "idea":"Un ácido carboxílico R–CO⁠OH pierde H⁺ de su O–H. El ion carboxilato R–CO⁠O⁻ se estabiliza por resonancia (dos oxígenos comparten la carga), así que los ácidos carboxílicos son mucho más fuertes que alcoholes y fenoles, aunque siguen siendo ácidos débiles (pKₐ entre 3 y 5). Lo que va unido al –CO⁠OH cambia la fuerza: los grupos que atraen electrones como Cl, F o –NO₂ (efecto –I) reparten la carga negativa y hacen el ácido más fuerte, tanto más cuantos más haya y más cerca estén; los grupos alquilo, que ceden electrones (+I), lo hacen más débil. Así, Cl₃C–CO⁠OH > Cl–CH₂–CO⁠OH > H–CO⁠OH > CH₃–CO⁠OH. Con un alcohol y un poco de ácido sulfúrico concentrado, el ácido forma un éster y agua: la esterificación es reversible (K ≈ 4 para ácido etanoico y etanol), así que más alcohol o retirar el agua sube el rendimiento.",
  "p.a":"ácido","p.c":"concentración","p.n":"etanol por mol de ácido",
  "ex.vinegar":"🫙 Vinagre (ácido etanoico)","ex.lemon":"🍋 Ácido cítrico del limón","ex.aspirin":"💊 Aspirina (un ácido carboxílico)","ex.fruit":"🍍 Ésteres afrutados (fábrica de aromas)",
  "v.a":"ácido","v.ka":"Kₐ","v.al":"ionizado","v.rel":"frente al etanoico","v.y":"rendimiento del éster",
  "u.x":"{x} veces","u.mol":"{n} moles",
  "t1":"{c} mol/L de {f} (pKₐ {k}): solo el {al} % de las moléculas cede H⁺, así que pH = {ph}. Es {x} veces más fuerte que el ácido etanoico.",
  "t2.ref":"El ácido metanoico solo tiene H junto al –CO⁠OH. Sin grupo alquilo que ceda electrones, es más fuerte que el ácido etanoico (pKₐ 3.75 frente a 4.76).",
  "t2.pI":"El grupo alquilo empuja electrones hacia el –CO⁠O⁻ (efecto +I). Eso pone más carga negativa en el ion y lo hace menos estable, así que el ácido es más débil (pKₐ {k}).",
  "t2.mI":"Los átomos electronegativos cerca del –CO⁠OH atraen electrones (efecto –I). La carga negativa del –CO⁠O⁻ se reparte y el ion es más estable, así que el ácido es más fuerte (pKₐ {k}).",
  "t2.mI3":"Tres átomos de Cl atraen electrones con fuerza (efecto –I intenso): el ácido tricloroetanoico (pKₐ {k}) es unas 10 000 veces más fuerte que el etanoico. Más grupos atrayentes, y más cerca del –CO⁠OH, dan un ácido más fuerte.",
  "t2.ar":"Aquí va unido un anillo aromático: su carbono sp² atrae un poco los electrones, así que el ácido es algo más fuerte que el etanoico (pKₐ {k}).",
  "t3":"Pregunta: ¿cuál es más fuerte, Cl–CH₂–CO⁠OH o CH₃–CO⁠OH, y por qué? (El cloroetanoico: el Cl atrae electrones (–I) y estabiliza el anión. Luego pregunta qué pasa con el rendimiento del éster con {n} moles de etanol: {y} %.)",
  "t4.vinegar":"El vinagre es ácido etanoico al 4–8 % en agua; se forma cuando bacterias oxidan el etanol de un líquido fermentado. Conserva los encurtidos porque pocos microbios crecen en medio ácido.",
  "t4.lemon":"El limón tiene un 5–6 % de ácido cítrico, que tiene tres grupos –CO⁠OH; el primero es el que más se ioniza (pKₐ 3.13). También se añade a refrescos y mermeladas para dar sabor ácido.",
  "t4.aspirin":"La aspirina (ácido acetilsalicílico) es un ácido carboxílico que alivia el dolor y la fiebre. Puede irritar el estómago, así que solo debe tomarse como indique un médico o farmacéutico.",
  "t4.fruit":"Los ésteres dan su olor a las frutas: el butanoato de etilo huele a piña y el etanoato de etilo a caramelo de pera. Las fábricas de aromas los hacen con un ácido y un alcohol, con alcohol en exceso para desplazar la reacción reversible.",
  "c.pull":"el grupo atrae e⁻ (–I)","c.push":"el grupo cede e⁻ (+I)","c.ion":"{al} % ionizado","c.est":"rendimiento del éster","c.ratio":"{n} moles de etanol : 1 de ácido","c.str":"fuerza del ácido (pKₐ)","c.stronger":"barra más larga = más fuerte",
  "q1":"En la pizarra: {c} mol/L de {f} (pKₐ = {k}). Calcula [H⁺] y el pH.",
  "s.h":"[H⁺] = (−Kₐ + √(Kₐ² + 4·Kₐ·{c})) ÷ 2 = {H} moles por litro",
  "q2":"El ácido etanoico tiene pKₐ 4.76 y {f} tiene pKₐ {k}. ¿Cuántas veces más fuerte es {f}?",
  "s.r":"cociente de Kₐ = 10^(4.76 − {k})",
  "q3":"Se calienta 1 mol de ácido etanoico con {n} moles de etanol hasta el equilibrio (K = 4). ¿Cuántos moles de etanoato de etilo se forman?",
  "s.x":"se toma la raíz menor que 1: x = {x} moles",
  "q4":"Se calientan {m} g de ácido etanoico (60 g/mol) con el mismo número de moles de etanol (K = 4, rendimiento 2/3). ¿Qué masa de etanoato de etilo (88 g/mol) se forma?",
  "s.n":"n = {m} ÷ 60 = {n} moles","s.e":"éster = {n} × 2/3 = {e} moles → {e} × 88 = {g} g"
 },
 hi:{
  "sw.n0":"मेथेनोइक अम्ल","sw.n1":"एथेनॉइक अम्ल","sw.n2":"ब्यूटेनॉइक अम्ल","sw.n3":"क्लोरोएथेनॉइक अम्ल","sw.n4":"ट्राइक्लोरोएथेनॉइक अम्ल","sw.n5":"बेंज़ोइक अम्ल","sw.n6":"साइट्रिक अम्ल","sw.n7":"ऐस्पिरिन","sw.vinegar":"सिरका पानी में घुला एथेनॉइक अम्ल है।","sw.lemon":"नींबू साइट्रिक अम्ल के कारण खट्टे लगते हैं।","sw.aspirin":"दर्द की दवा ऐस्पिरिन एक कार्बोक्सिलिक अम्ल है।","sw.fruit":"स्वाद बनाने वाले कारखाने एक अम्ल और एक ऐल्कोहॉल से फलों जैसी गंध बनाते हैं।","sw.board":"बोर्ड पर: पानी में {nm} ({f}), सांद्रता {c} M (मोल प्रति लीटर)।","sw.give":"कार्बोक्सिलिक अम्ल अपने –CO⁠OH समूह से H⁺ देता है। इलेक्ट्रॉन दूर <b>खींचने</b> वाले समूह इसे आसान बनाते हैं (प्रबल अम्ल); इलेक्ट्रॉन अंदर <b>धकेलने</b> वाले समूह इसे कठिन बनाते हैं।","sw.eRef":"इसमें केवल एक H जुड़ा है, इलेक्ट्रॉन धकेलने वाला कोई कार्बन समूह नहीं, इसलिए यह एथेनॉइक अम्ल से थोड़ा प्रबल है।","sw.ePI1":"इसका CH₃ समूह थोड़े इलेक्ट्रॉन अंदर धकेलता है: यह तुलना का मानक अम्ल है।","sw.ePIn":"इसकी कार्बन शृंखला इलेक्ट्रॉन अंदर धकेलती है, इसलिए यह थोड़ा दुर्बल है।","sw.eMICl":"Cl परमाणु इलेक्ट्रॉन दूर खींचता है, इसलिए यह प्रबल है।","sw.eMIO":"इसके ऑक्सीजन-युक्त समूह इलेक्ट्रॉन दूर खींचते हैं, इसलिए यह प्रबल है।","sw.eMI3":"तीन Cl परमाणु इलेक्ट्रॉन ज़ोर से खींचते हैं, इसलिए यह बहुत प्रबल है।","sw.eAr":"–CO⁠OH के पास का वलय इलेक्ट्रॉन थोड़ा खींचता है, इसलिए यह थोड़ा प्रबल है।","sw.pkRef":"{pK} = {pka} (अम्ल का अंक: छोटा = प्रबल)।","sw.pkWeak":"{pK} = {pka} (अम्ल का अंक: छोटा = प्रबल), एथेनॉइक अम्ल के 4.76 से थोड़ा ऊपर।","sw.pkStrong":"{pK} = {pka} (अम्ल का अंक: छोटा = प्रबल), एथेनॉइक अम्ल से लगभग <b>{rel} गुना</b> प्रबल।","sw.few":"1,000 में से 1 से भी कम अणु अपना H⁺ देते हैं, इसलिए pH <b>{pH}</b> है।","sw.k1000":"1,000 में से लगभग {x} अणु अपना H⁺ देते हैं, इसलिए pH <b>{pH}</b> है।","sw.k100":"100 में से लगभग {x} अणु अपना H⁺ देते हैं, इसलिए pH <b>{pH}</b> है।","sw.ester":"एथेनॉल के साथ अम्ल फलों जैसी गंध वाला <b>एस्टर</b> बनाता है, पर अभिक्रिया दोनों दिशाओं में चलती है और बीच में रुक जाती है। अम्ल के हर मोल पर एथेनॉल {n} mol हो तो लगभग <b>{y} %</b> एस्टर बनता है; ज़्यादा एथेनॉल इसे और आगे धकेलता है।","sw.med":"दवाएँ केवल डॉक्टर या फ़ार्मासिस्ट की सलाह से ही लें।","sw.try":"करके देखें: एथेनॉल का स्लाइडर बढ़ाएँ और एस्टर की पट्टी बढ़ते देखें।",
  "name":"कार्बोक्सिलिक अम्ल: अम्लता और एस्टरीकरण",
  "fsub":"–CO⁠OH समूह H⁺ देता है; इलेक्ट्रॉन खींचने वाले समूह (–I) अम्ल को प्रबल और धकेलने वाले (+I) दुर्बल बनाते हैं; ऐल्कोहॉल के साथ यह फल जैसी गंध वाला एस्टर बनाता है",
  "idea":"कार्बोक्सिलिक अम्ल R–CO⁠OH अपने O–H से H⁺ खोता है। कार्बोक्सिलेट आयन R–CO⁠O⁻ अनुनाद से स्थायी होता है (आवेश दो ऑक्सीजनों में बँटता है), इसलिए कार्बोक्सिलिक अम्ल ऐल्कोहॉल और फ़ीनॉल से बहुत प्रबल हैं, फिर भी दुर्बल अम्ल हैं (pKₐ लगभग 3–5)। –CO⁠OH से जुड़ा समूह प्रबलता बदलता है: Cl, F या –NO₂ जैसे इलेक्ट्रॉन खींचने वाले समूह (–I प्रभाव) ऋण आवेश फैलाकर अम्ल को प्रबल बनाते हैं, जितने अधिक और जितने पास, उतना प्रबल; इलेक्ट्रॉन देने वाले ऐल्किल समूह (+I) उसे दुर्बल बनाते हैं। इसलिए Cl₃C–CO⁠OH > Cl–CH₂–CO⁠OH > H–CO⁠OH > CH₃–CO⁠OH। ऐल्कोहॉल और थोड़े सांद्र सल्फ़्यूरिक अम्ल के साथ कार्बोक्सिलिक अम्ल एस्टर और जल बनाता है: यह एस्टरीकरण उत्क्रमणीय है (एथेनॉइक अम्ल और एथेनॉल के लिए K ≈ 4), इसलिए अधिक ऐल्कोहॉल लेने या जल हटाने से लब्धि बढ़ती है।",
  "p.a":"अम्ल","p.c":"सांद्रता","p.n":"प्रति मोल अम्ल एथेनॉल",
  "ex.vinegar":"🫙 सिरका (एथेनॉइक अम्ल)","ex.lemon":"🍋 नींबू में सिट्रिक अम्ल","ex.aspirin":"💊 ऐस्पिरिन (एक कार्बोक्सिलिक अम्ल)","ex.fruit":"🍍 फल जैसी गंध वाले एस्टर (सुगंध कारखाना)",
  "v.a":"अम्ल","v.ka":"Kₐ","v.al":"आयनित","v.rel":"एथेनॉइक अम्ल की तुलना में","v.y":"एस्टर लब्धि",
  "u.x":"{x} गुना","u.mol":"{n} मोल",
  "t1":"{f} (pKₐ {k}) का {c} मोल/लीटर विलयन: केवल {al} % अणु H⁺ देते हैं, इसलिए pH = {ph}। यह एथेनॉइक अम्ल से {x} गुना प्रबल है।",
  "t2.ref":"मेथेनॉइक अम्ल के –CO⁠OH पर केवल H है। इलेक्ट्रॉन धकेलने वाला ऐल्किल समूह न होने से यह एथेनॉइक अम्ल से प्रबल है (pKₐ 3.75, जबकि 4.76)।",
  "t2.pI":"ऐल्किल समूह –CO⁠O⁻ की ओर इलेक्ट्रॉन धकेलता है (+I प्रभाव)। इससे आयन पर अधिक ऋण आवेश आता है और वह कम स्थायी होता है, इसलिए अम्ल दुर्बल है (pKₐ {k})।",
  "t2.mI":"–CO⁠OH के पास के विद्युतऋणी परमाणु इलेक्ट्रॉन खींचते हैं (–I प्रभाव)। –CO⁠O⁻ का ऋण आवेश फैल जाता है और आयन अधिक स्थायी होता है, इसलिए अम्ल प्रबल है (pKₐ {k})।",
  "t2.mI3":"तीन Cl परमाणु इलेक्ट्रॉन को ज़ोर से खींचते हैं (प्रबल –I प्रभाव): ट्राइक्लोरोएथेनॉइक अम्ल (pKₐ {k}) एथेनॉइक अम्ल से लगभग 10 000 गुना प्रबल है। जितने अधिक खींचने वाले समूह और –CO⁠OH के जितने पास, उतना प्रबल अम्ल।",
  "t2.ar":"यहाँ ऐरोमैटिक वलय जुड़ा है: इसका sp² कार्बन इलेक्ट्रॉन को थोड़ा खींचता है, इसलिए अम्ल एथेनॉइक अम्ल से थोड़ा प्रबल है (pKₐ {k})।",
  "t3":"पूछिए: Cl–CH₂–CO⁠OH और CH₃–CO⁠OH में कौन प्रबल है, और क्यों? (क्लोरोएथेनॉइक अम्ल: Cl इलेक्ट्रॉन खींचता है (–I) और ऋणायन को स्थायी करता है। फिर पूछिए कि {n} मोल एथेनॉल के साथ एस्टर लब्धि क्या होगी: {y} %।)",
  "t4.vinegar":"सिरका जल में 4–8% एथेनॉइक अम्ल है; यह तब बनता है जब जीवाणु किण्वित द्रव के एथेनॉल का ऑक्सीकरण करते हैं। यह अचार को सुरक्षित रखता है, क्योंकि अम्ल में कम सूक्ष्मजीव पनपते हैं।",
  "t4.lemon":"नींबू में लगभग 5–6% सिट्रिक अम्ल होता है, जिसमें तीन –CO⁠OH समूह हैं; पहला सबसे अधिक आयनित होता है (pKₐ 3.13)। खट्टे स्वाद के लिए इसे शीतल पेयों और जैम में भी मिलाया जाता है।",
  "t4.aspirin":"ऐस्पिरिन (ऐसीटिलसैलिसिलिक अम्ल) एक कार्बोक्सिलिक अम्ल है जो दर्द और बुखार में राहत देता है। यह आमाशय की परत में जलन कर सकता है, इसलिए इसे केवल डॉक्टर या फ़ार्मासिस्ट की सलाह से लेना चाहिए।",
  "t4.fruit":"फलों की गंध एस्टरों से आती है: एथिल ब्यूटेनोएट में अनन्नास की और एथिल एथेनोएट में नाशपाती जैसी गंध होती है। सुगंध कारखाने इन्हें अम्ल और ऐल्कोहॉल से बनाते हैं, और उत्क्रमणीय अभिक्रिया को आगे धकेलने के लिए अधिक ऐल्कोहॉल लेते हैं।",
  "c.pull":"समूह e⁻ खींचता है (–I)","c.push":"समूह e⁻ धकेलता है (+I)","c.ion":"{al} % आयनित","c.est":"एस्टर लब्धि","c.ratio":"{n} मोल एथेनॉल : 1 मोल अम्ल","c.str":"अम्ल की प्रबलता (pKₐ)","c.stronger":"लंबी पट्टी = प्रबल",
  "q1":"बोर्ड पर: {f} (pKₐ = {k}) का {c} मोल/लीटर विलयन। [H⁺] और pH ज्ञात करो।",
  "s.h":"[H⁺] = (−Kₐ + √(Kₐ² + 4·Kₐ·{c})) ÷ 2 = {H} मोल/लीटर",
  "q2":"एथेनॉइक अम्ल का pKₐ 4.76 है और {f} का pKₐ {k}। {f} कितने गुना प्रबल है?",
  "s.r":"Kₐ का अनुपात = 10^(4.76 − {k})",
  "q3":"1 मोल एथेनॉइक अम्ल को {n} मोल एथेनॉल के साथ साम्य तक गर्म किया जाता है (K = 4)। कितने मोल एथिल एथेनोएट बनेगा?",
  "s.x":"1 से छोटा मूल लें: x = {x} मोल",
  "q4":"{m} g एथेनॉइक अम्ल (60 ग्राम/मोल) को उतने ही मोल एथेनॉल के साथ गर्म किया जाता है (K = 4, लब्धि 2/3)। कितना एथिल एथेनोएट (88 ग्राम/मोल) बनेगा?",
  "s.n":"n = {m} ÷ 60 = {n} मोल","s.e":"एस्टर = {n} × 2/3 = {e} मोल → {e} × 88 = {g} g"
 },
 te:{
  "sw.n0":"మిథనోయిక్ ఆమ్లం","sw.n1":"ఇథనోయిక్ ఆమ్లం","sw.n2":"బ్యూటనోయిక్ ఆమ్లం","sw.n3":"క్లోరోఇథనోయిక్ ఆమ్లం","sw.n4":"ట్రైక్లోరోఇథనోయిక్ ఆమ్లం","sw.n5":"బెంజోయిక్ ఆమ్లం","sw.n6":"సిట్రిక్ ఆమ్లం","sw.n7":"ఆస్పిరిన్","sw.vinegar":"వెనిగర్ అంటే నీటిలో ఇథనోయిక్ ఆమ్లం.","sw.lemon":"సిట్రిక్ ఆమ్లం వల్ల నిమ్మకాయలు పుల్లగా ఉంటాయి.","sw.aspirin":"నొప్పి మందు ఆస్పిరిన్ ఒక కార్బాక్సిలిక్ ఆమ్లం.","sw.fruit":"రుచుల కర్మాగారాలు ఒక ఆమ్లం, ఒక ఆల్కహాల్ నుంచి పండ్ల వాసనలు తయారు చేస్తాయి.","sw.board":"బోర్డు: నీటిలో {nm} ({f}), గాఢత {c} M (లీటరుకు మోల్‌లు).","sw.give":"కార్బాక్సిలిక్ ఆమ్లం తన –CO⁠OH సమూహం నుంచి H⁺ ను ఇస్తుంది. ఎలక్ట్రాన్లను దూరంగా <b>లాగే</b> సమూహాలు దాన్ని సులభం చేస్తాయి (బలమైన ఆమ్లం); ఎలక్ట్రాన్లను లోపలికి <b>నెట్టే</b> సమూహాలు కష్టం చేస్తాయి.","sw.eRef":"దీనికి ఒక H మాత్రమే అతికి ఉంది, ఎలక్ట్రాన్లను నెట్టే కార్బన్ సమూహం లేదు, కాబట్టి ఇది ఇథనోయిక్ ఆమ్లం కంటే కొంచెం బలమైనది.","sw.ePI1":"దీని CH₃ సమూహం కొంచెం ఎలక్ట్రాన్లను లోపలికి నెడుతుంది: ఇదే పోలిక ప్రమాణ ఆమ్లం.","sw.ePIn":"దీని కార్బన్ గొలుసు ఎలక్ట్రాన్లను లోపలికి నెడుతుంది, కాబట్టి ఇది కొంచెం బలహీనం.","sw.eMICl":"Cl పరమాణువు ఎలక్ట్రాన్లను దూరంగా లాగుతుంది, కాబట్టి ఇది బలమైనది.","sw.eMIO":"దీని ఆక్సిజన్ ఎక్కువున్న సమూహాలు ఎలక్ట్రాన్లను దూరంగా లాగుతాయి, కాబట్టి ఇది బలమైనది.","sw.eMI3":"మూడు Cl పరమాణువులు ఎలక్ట్రాన్లను గట్టిగా లాగుతాయి, కాబట్టి ఇది చాలా బలమైనది.","sw.eAr":"–CO⁠OH పక్కన ఉన్న వలయం ఎలక్ట్రాన్లను కొంచెం లాగుతుంది, కాబట్టి ఇది కొంచెం బలమైనది.","sw.pkRef":"{pK} = {pka} (ఆమ్ల స్కోరు: చిన్నది = బలమైనది).","sw.pkWeak":"{pK} = {pka} (ఆమ్ల స్కోరు: చిన్నది = బలమైనది), ఇథనోయిక్ ఆమ్లం 4.76 కంటే కొంచెం ఎక్కువ.","sw.pkStrong":"{pK} = {pka} (ఆమ్ల స్కోరు: చిన్నది = బలమైనది), ఇథనోయిక్ ఆమ్లం కంటే సుమారు <b>{rel} రెట్లు</b> బలమైనది.","sw.few":"1,000 అణువుల్లో 1 కంటే తక్కువ అణువులు తమ H⁺ ను ఇస్తాయి, కాబట్టి pH <b>{pH}</b>.","sw.k1000":"1,000 అణువుల్లో సుమారు {x} అణువులు తమ H⁺ ను ఇస్తాయి, కాబట్టి pH <b>{pH}</b>.","sw.k100":"100 అణువుల్లో సుమారు {x} అణువులు తమ H⁺ ను ఇస్తాయి, కాబట్టి pH <b>{pH}</b>.","sw.ester":"ఇథనాల్‌తో ఆమ్లం పండ్ల వాసన గల <b>ఎస్టర్</b>‌ను తయారు చేస్తుంది, కానీ చర్య రెండు వైపులా నడిచి మధ్యలో ఆగుతుంది. ప్రతి మోల్ ఆమ్లానికి ఇథనాల్ {n} mol అయితే సుమారు <b>{y} %</b> ఎస్టర్ అవుతుంది; అదనపు ఇథనాల్ దాన్ని ఇంకా ముందుకు నెడుతుంది.","sw.med":"మందులను డాక్టర్ లేదా ఫార్మసిస్ట్ సలహా మేరకే వాడండి.","sw.try":"ప్రయత్నించండి: ఇథనాల్ స్లైడర్‌ను పెంచి, ఎస్టర్ పట్టీ పెరగడం చూడండి.",
  "name":"కార్బాక్సిలిక్ ఆమ్లాలు: ఆమ్లత్వం, ఎస్టరీకరణం",
  "fsub":"–CO⁠OH సమూహం H⁺ ను ఇస్తుంది; ఎలక్ట్రాన్లను లాగే సమూహాలు (–I) ఆమ్లాన్ని బలంగా, నెట్టేవి (+I) బలహీనంగా చేస్తాయి; ఆల్కహాల్‌తో పండ్ల సువాసన గల ఎస్టర్ ఏర్పరుస్తుంది",
  "idea":"కార్బాక్సిలిక్ ఆమ్లం R–CO⁠OH తన O–H నుంచి H⁺ ను కోల్పోతుంది. కార్బాక్సిలేట్ అయాన్ R–CO⁠O⁻ అనునాదం వల్ల స్థిరంగా ఉంటుంది (ఆవేశం రెండు ఆక్సిజన్‌లలో పంచుకోబడుతుంది), కాబట్టి కార్బాక్సిలిక్ ఆమ్లాలు ఆల్కహాల్‌లు, ఫినాల్‌ల కంటే చాలా బలమైనవి, అయినా బలహీన ఆమ్లాలే (pKₐ సుమారు 3–5). –CO⁠OH కి జతకలిసిన సమూహం బలాన్ని మారుస్తుంది: Cl, F, –NO₂ లాంటి ఎలక్ట్రాన్ ఆకర్షక సమూహాలు (–I ప్రభావం) రుణ ఆవేశాన్ని వ్యాపింపజేసి ఆమ్లాన్ని బలంగా చేస్తాయి, ఎన్ని ఎక్కువ, ఎంత దగ్గర ఉంటే అంత బలం; ఎలక్ట్రాన్ దాతలైన ఆల్కైల్ సమూహాలు (+I) దాన్ని బలహీనం చేస్తాయి. కాబట్టి Cl₃C–CO⁠OH > Cl–CH₂–CO⁠OH > H–CO⁠OH > CH₃–CO⁠OH. ఆల్కహాల్, కొద్దిగా గాఢ సల్ఫ్యూరిక్ ఆమ్లంతో కార్బాక్సిలిక్ ఆమ్లం ఎస్టర్, నీరు ఏర్పరుస్తుంది: ఈ ఎస్టరీకరణం ఉత్క్రమణీయం (ఇథనోయిక్ ఆమ్లం, ఇథనాల్‌కు K ≈ 4), కాబట్టి ఎక్కువ ఆల్కహాల్ వాడితే లేదా నీటిని తొలగిస్తే దిగుబడి పెరుగుతుంది.",
  "p.a":"ఆమ్లం","p.c":"గాఢత","p.n":"ప్రతి మోల్ ఆమ్లానికి ఇథనాల్",
  "ex.vinegar":"🫙 వెనిగర్ (ఇథనోయిక్ ఆమ్లం)","ex.lemon":"🍋 నిమ్మకాయల్లో సిట్రిక్ ఆమ్లం","ex.aspirin":"💊 ఆస్పిరిన్ (ఒక కార్బాక్సిలిక్ ఆమ్లం)","ex.fruit":"🍍 పండ్ల సువాసన ఎస్టర్‌లు (సువాసన కర్మాగారం)",
  "v.a":"ఆమ్లం","v.ka":"Kₐ","v.al":"అయనీకరణం","v.rel":"ఇథనోయిక్ ఆమ్లంతో పోలిస్తే","v.y":"ఎస్టర్ దిగుబడి",
  "u.x":"{x} రెట్లు","u.mol":"{n} మోల్",
  "t1":"{f} (pKₐ {k}) యొక్క {c} మోల్/లీటర్ ద్రావణం: {al} % అణువులు మాత్రమే H⁺ ఇస్తాయి, కాబట్టి pH = {ph}. ఇది ఇథనోయిక్ ఆమ్లం కంటే {x} రెట్లు బలం.",
  "t2.ref":"మెథనోయిక్ ఆమ్లం –CO⁠OH పై H మాత్రమే ఉంది. ఎలక్ట్రాన్లను నెట్టే ఆల్కైల్ సమూహం లేనందున ఇది ఇథనోయిక్ ఆమ్లం కంటే బలమైనది (pKₐ 3.75, అది 4.76).",
  "t2.pI":"ఆల్కైల్ సమూహం –CO⁠O⁻ వైపు ఎలక్ట్రాన్లను నెడుతుంది (+I ప్రభావం). దీనివల్ల అయాన్‌పై ఎక్కువ రుణ ఆవేశం చేరి అది తక్కువ స్థిరంగా ఉంటుంది, కాబట్టి ఆమ్లం బలహీనం (pKₐ {k}).",
  "t2.mI":"–CO⁠OH దగ్గరి ఋణవిద్యుదాత్మక పరమాణువులు ఎలక్ట్రాన్లను లాగుతాయి (–I ప్రభావం). –CO⁠O⁻ రుణ ఆవేశం వ్యాపించి అయాన్ ఎక్కువ స్థిరంగా ఉంటుంది, కాబట్టి ఆమ్లం బలమైనది (pKₐ {k}).",
  "t2.mI3":"మూడు Cl పరమాణువులు ఎలక్ట్రాన్లను గట్టిగా లాగుతాయి (బలమైన –I ప్రభావం): ట్రైక్లోరోఇథనోయిక్ ఆమ్లం (pKₐ {k}) ఇథనోయిక్ ఆమ్లం కంటే సుమారు 10 000 రెట్లు బలం. లాగే సమూహాలు ఎన్ని ఎక్కువ, –CO⁠OH కి ఎంత దగ్గర ఉంటే ఆమ్లం అంత బలం.",
  "t2.ar":"ఇక్కడ ఆరోమాటిక్ వలయం జతకలిసింది: దాని sp² కార్బన్ ఎలక్ట్రాన్లను కొంచెం లాగుతుంది, కాబట్టి ఆమ్లం ఇథనోయిక్ ఆమ్లం కంటే కొంచెం బలం (pKₐ {k}).",
  "t3":"అడగండి: Cl–CH₂–CO⁠OH, CH₃–CO⁠OH లలో ఏది బలమైనది, ఎందుకు? (క్లోరోఇథనోయిక్ ఆమ్లం: Cl ఎలక్ట్రాన్లను లాగి (–I) ఆనయాన్‌ను స్థిరపరుస్తుంది. తర్వాత {n} మోల్ ఇథనాల్‌తో ఎస్టర్ దిగుబడి ఎంత అని అడగండి: {y} %.)",
  "t4.vinegar":"వెనిగర్ నీటిలో 4–8% ఇథనోయిక్ ఆమ్లం; పులియబెట్టిన ద్రవంలోని ఇథనాల్‌ను బ్యాక్టీరియా ఆక్సీకరించినప్పుడు ఏర్పడుతుంది. ఆమ్లంలో కొద్ది సూక్ష్మజీవులే పెరుగుతాయి కాబట్టి ఇది ఊరగాయలను నిల్వ చేస్తుంది.",
  "t4.lemon":"నిమ్మకాయల్లో సుమారు 5–6% సిట్రిక్ ఆమ్లం ఉంటుంది, దానిలో మూడు –CO⁠OH సమూహాలు; మొదటిది ఎక్కువగా అయనీకరణం చెందుతుంది (pKₐ 3.13). పుల్లని రుచి కోసం దీన్ని శీతల పానీయాలు, జామ్‌లలో కూడా కలుపుతారు.",
  "t4.aspirin":"ఆస్పిరిన్ (ఎసిటైల్‌సాలిసిలిక్ ఆమ్లం) నొప్పి, జ్వరం తగ్గించే కార్బాక్సిలిక్ ఆమ్లం. ఇది జీర్ణాశయ పొరను చికాకుపెట్టవచ్చు, కాబట్టి వైద్యుడు లేదా ఫార్మసిస్ట్ సూచించినట్లే వాడాలి.",
  "t4.fruit":"పండ్లకు సువాసన ఎస్టర్‌ల నుంచి వస్తుంది: ఇథైల్ బ్యూటనోయేట్ అనాసపండు వాసన, ఇథైల్ ఇథనోయేట్ బేరి వాసన ఇస్తాయి. సువాసన కర్మాగారాలు వీటిని ఆమ్లం, ఆల్కహాల్ నుంచి తయారుచేస్తాయి; ఉత్క్రమణీయ చర్యను ముందుకు నెట్టడానికి ఎక్కువ ఆల్కహాల్ వాడతాయి.",
  "c.pull":"సమూహం e⁻ లాగుతుంది (–I)","c.push":"సమూహం e⁻ నెడుతుంది (+I)","c.ion":"{al} % అయనీకరణం","c.est":"ఎస్టర్ దిగుబడి","c.ratio":"{n} మోల్ ఇథనాల్ : 1 మోల్ ఆమ్లం","c.str":"ఆమ్ల బలం (pKₐ)","c.stronger":"పొడవైన పట్టీ = బలం",
  "q1":"బోర్డుపై: {f} (pKₐ = {k}) యొక్క {c} మోల్/లీటర్ ద్రావణం. [H⁺], pH కనుగొనండి.",
  "s.h":"[H⁺] = (−Kₐ + √(Kₐ² + 4·Kₐ·{c})) ÷ 2 = {H} మోల్/లీటర్",
  "q2":"ఇథనోయిక్ ఆమ్లం pKₐ 4.76, {f} pKₐ {k}. {f} ఎన్ని రెట్లు బలమైనది?",
  "s.r":"Kₐ నిష్పత్తి = 10^(4.76 − {k})",
  "q3":"1 మోల్ ఇథనోయిక్ ఆమ్లాన్ని {n} మోల్ ఇథనాల్‌తో సమతాస్థితి వరకు వేడిచేస్తారు (K = 4). ఎన్ని మోల్ ఇథైల్ ఇథనోయేట్ ఏర్పడుతుంది?",
  "s.x":"1 కంటే తక్కువ మూలం తీసుకోండి: x = {x} మోల్",
  "q4":"{m} g ఇథనోయిక్ ఆమ్లాన్ని (60 గ్రా/మోల్) అన్నే మోల్ ఇథనాల్‌తో వేడిచేస్తారు (K = 4, దిగుబడి 2/3). ఎంత ఇథైల్ ఇథనోయేట్ (88 గ్రా/మోల్) ఏర్పడుతుంది?",
  "s.n":"n = {m} ÷ 60 = {n} మోల్","s.e":"ఎస్టర్ = {n} × 2/3 = {e} మోల్ → {e} × 88 = {g} g"
 },
 ta:{
  "sw.n0":"மெத்தனாயிக் அமிலம்","sw.n1":"எத்தனாயிக் அமிலம்","sw.n2":"பியூட்டனாயிக் அமிலம்","sw.n3":"குளோரோஎத்தனாயிக் அமிலம்","sw.n4":"ட்ரைகுளோரோஎத்தனாயிக் அமிலம்","sw.n5":"பென்சாயிக் அமிலம்","sw.n6":"சிட்ரிக் அமிலம்","sw.n7":"ஆஸ்பிரின்","sw.vinegar":"வினிகர் என்பது நீரில் உள்ள எத்தனாயிக் அமிலம்.","sw.lemon":"சிட்ரிக் அமிலத்தால் எலுமிச்சை புளிக்கிறது.","sw.aspirin":"வலி மருந்தான ஆஸ்பிரின் ஒரு கார்பாக்சிலிக் அமிலம்.","sw.fruit":"சுவைத் தொழிற்சாலைகள் ஓர் அமிலத்திலிருந்தும் ஓர் ஆல்கஹாலிலிருந்தும் பழ மணங்களை உருவாக்குகின்றன.","sw.board":"பலகை: நீரில் {nm} ({f}), செறிவு {c} M (லிட்டருக்கு மோல்).","sw.give":"கார்பாக்சிலிக் அமிலம் தன் –CO⁠OH தொகுதியிலிருந்து H⁺ ஐக் கொடுக்கிறது. எலக்ட்ரான்களை வெளியே <b>இழுக்கும்</b> தொகுதிகள் அதை எளிதாக்குகின்றன (வலிய அமிலம்); எலக்ட்ரான்களை உள்ளே <b>தள்ளும்</b> தொகுதிகள் கடினமாக்குகின்றன.","sw.eRef":"இதில் ஒரு H மட்டுமே இணைந்துள்ளது, எலக்ட்ரான்களைத் தள்ளும் கார்பன் தொகுதி இல்லை, எனவே இது எத்தனாயிக் அமிலத்தை விடச் சற்று வலியது.","sw.ePI1":"இதன் CH₃ தொகுதி சிறிது எலக்ட்ரான்களை உள்ளே தள்ளுகிறது: இதுவே ஒப்பீட்டு அடிப்படை அமிலம்.","sw.ePIn":"இதன் கார்பன் சங்கிலி எலக்ட்ரான்களை உள்ளே தள்ளுகிறது, எனவே இது சற்று வலிமை குறைந்தது.","sw.eMICl":"Cl அணு எலக்ட்ரான்களை வெளியே இழுக்கிறது, எனவே இது வலியது.","sw.eMIO":"இதன் ஆக்சிஜன் நிறைந்த தொகுதிகள் எலக்ட்ரான்களை வெளியே இழுக்கின்றன, எனவே இது வலியது.","sw.eMI3":"மூன்று Cl அணுக்கள் எலக்ட்ரான்களை வலுவாக இழுக்கின்றன, எனவே இது மிக வலியது.","sw.eAr":"–CO⁠OH அருகே உள்ள வளையம் எலக்ட்ரான்களைச் சற்று இழுக்கிறது, எனவே இது சற்று வலியது.","sw.pkRef":"{pK} = {pka} (அமில மதிப்பெண்: சிறியது = வலியது).","sw.pkWeak":"{pK} = {pka} (அமில மதிப்பெண்: சிறியது = வலியது), எத்தனாயிக் அமிலத்தின் 4.76 ஐ விடச் சற்று அதிகம்.","sw.pkStrong":"{pK} = {pka} (அமில மதிப்பெண்: சிறியது = வலியது), எத்தனாயிக் அமிலத்தை விட ஏறக்குறைய <b>{rel} மடங்கு</b> வலியது.","sw.few":"1,000 மூலக்கூறுகளில் 1 ஐ விடக் குறைவானவையே தங்கள் H⁺ ஐக் கொடுக்கின்றன, எனவே pH <b>{pH}</b>.","sw.k1000":"1,000 மூலக்கூறுகளில் ஏறக்குறைய {x} மூலக்கூறுகள் தங்கள் H⁺ ஐக் கொடுக்கின்றன, எனவே pH <b>{pH}</b>.","sw.k100":"100 மூலக்கூறுகளில் ஏறக்குறைய {x} மூலக்கூறுகள் தங்கள் H⁺ ஐக் கொடுக்கின்றன, எனவே pH <b>{pH}</b>.","sw.ester":"எத்தனாலுடன் அமிலம் பழ மணம் கொண்ட <b>எஸ்டரை</b> உருவாக்குகிறது, ஆனால் வினை இரு திசைகளிலும் நடந்து பாதியில் நிற்கிறது. ஒவ்வொரு மோல் அமிலத்துக்கும் எத்தனால் {n} mol என்றால் ஏறக்குறைய <b>{y} %</b> எஸ்டராகிறது; கூடுதல் எத்தனால் அதை மேலும் தள்ளுகிறது.","sw.med":"மருந்துகளை மருத்துவர் அல்லது மருந்தாளர் அறிவுரைப்படி மட்டுமே எடுத்துக்கொள்ளுங்கள்.","sw.try":"முயன்று பாருங்கள்: எத்தனால் நகர்த்தியை உயர்த்தி, எஸ்டர் பட்டை வளர்வதைப் பாருங்கள்.",
  "name":"கார்பாக்சிலிக் அமிலங்கள்: அமிலத்தன்மை, எஸ்டராக்கல்",
  "fsub":"–CO⁠OH தொகுதி H⁺ ஐத் தருகிறது; எலக்ட்ரான்களை இழுக்கும் தொகுதிகள் (–I) அமிலத்தை வலிமையாக்குகின்றன, தள்ளுபவை (+I) வலிமை குறைக்கின்றன; ஆல்கஹாலுடன் பழ மணமுள்ள எஸ்டர் உருவாகிறது",
  "idea":"கார்பாக்சிலிக் அமிலம் R–CO⁠OH தன் O–H இலிருந்து H⁺ ஐ இழக்கிறது. கார்பாக்சிலேட் அயனி R–CO⁠O⁻ உடனிசைவால் நிலைப்புத்தன்மை பெறுகிறது (மின்சுமை இரண்டு ஆக்சிஜன்களில் பகிரப்படுகிறது), எனவே கார்பாக்சிலிக் அமிலங்கள் ஆல்கஹால்கள், ஃபீனால்களைவிட மிக வலிமையானவை, இருந்தாலும் வலிமை குறைந்த அமிலங்களே (pKₐ சுமார் 3–5). –CO⁠OH உடன் இணைந்த தொகுதி வலிமையை மாற்றுகிறது: Cl, F, –NO₂ போன்ற எலக்ட்ரான் கவரும் தொகுதிகள் (–I விளைவு) எதிர் மின்சுமையைப் பரப்பி அமிலத்தை வலிமையாக்குகின்றன, எண்ணிக்கை அதிகமாகவும் அருகிலும் இருந்தால் அதிக வலிமை; எலக்ட்ரான் தரும் ஆல்கைல் தொகுதிகள் (+I) வலிமையைக் குறைக்கின்றன. எனவே Cl₃C–CO⁠OH > Cl–CH₂–CO⁠OH > H–CO⁠OH > CH₃–CO⁠OH. ஆல்கஹாலும் சிறிது அடர் சல்பியூரிக் அமிலமும் சேர்ந்தால் கார்பாக்சிலிக் அமிலம் எஸ்டரும் நீரும் தருகிறது: இந்த எஸ்டராக்கல் மீள்வினை (எத்தனாயிக் அமிலம், எத்தனாலுக்கு K ≈ 4), எனவே அதிக ஆல்கஹால் அல்லது நீரை நீக்குதல் விளைச்சலை உயர்த்தும்.",
  "p.a":"அமிலம்","p.c":"செறிவு","p.n":"ஒரு மோல் அமிலத்துக்கு எத்தனால்",
  "ex.vinegar":"🫙 வினிகர் (எத்தனாயிக் அமிலம்)","ex.lemon":"🍋 எலுமிச்சையில் சிட்ரிக் அமிலம்","ex.aspirin":"💊 ஆஸ்பிரின் (ஒரு கார்பாக்சிலிக் அமிலம்)","ex.fruit":"🍍 பழ மண எஸ்டர்கள் (மணப்பொருள் தொழிற்சாலை)",
  "v.a":"அமிலம்","v.ka":"Kₐ","v.al":"அயனியாக்கம்","v.rel":"எத்தனாயிக் அமிலத்துடன் ஒப்பிட","v.y":"எஸ்டர் விளைச்சல்",
  "u.x":"{x} மடங்கு","u.mol":"{n} மோல்",
  "t1":"{f} (pKₐ {k}) இன் {c} மோல்/லிட்டர் கரைசல்: {al} % மூலக்கூறுகள் மட்டுமே H⁺ தருகின்றன, எனவே pH = {ph}. இது எத்தனாயிக் அமிலத்தைவிட {x} மடங்கு வலிமை.",
  "t2.ref":"மெத்தனாயிக் அமிலத்தின் –CO⁠OH இல் H மட்டுமே உள்ளது. எலக்ட்ரான் தள்ளும் ஆல்கைல் தொகுதி இல்லாததால் இது எத்தனாயிக் அமிலத்தைவிட வலிமையானது (pKₐ 3.75, அதற்கு 4.76).",
  "t2.pI":"ஆல்கைல் தொகுதி –CO⁠O⁻ ஐ நோக்கி எலக்ட்ரான்களைத் தள்ளுகிறது (+I விளைவு). இதனால் அயனியில் அதிக எதிர் மின்சுமை சேர்ந்து நிலைப்பு குறைகிறது, எனவே அமிலம் வலிமை குறைந்தது (pKₐ {k}).",
  "t2.mI":"–CO⁠OH அருகிலுள்ள எலக்ட்ரான் கவர் அணுக்கள் எலக்ட்ரான்களை இழுக்கின்றன (–I விளைவு). –CO⁠O⁻ இன் எதிர் மின்சுமை பரவி அயனி அதிக நிலைப்பு பெறுகிறது, எனவே அமிலம் வலிமையானது (pKₐ {k}).",
  "t2.mI3":"மூன்று Cl அணுக்கள் எலக்ட்ரான்களை வலுவாக இழுக்கின்றன (வலிமையான –I விளைவு): டிரைகுளோரோஎத்தனாயிக் அமிலம் (pKₐ {k}) எத்தனாயிக் அமிலத்தைவிட சுமார் 10 000 மடங்கு வலிமை. இழுக்கும் தொகுதிகள் அதிகமாகவும் –CO⁠OH க்கு அருகிலும் இருந்தால் அமிலம் அதிக வலிமை.",
  "t2.ar":"இங்கே அரோமேட்டிக் வளையம் இணைந்துள்ளது: அதன் sp² கார்பன் எலக்ட்ரான்களைச் சிறிது இழுக்கிறது, எனவே அமிலம் எத்தனாயிக் அமிலத்தைவிட சற்று வலிமை (pKₐ {k}).",
  "t3":"கேளுங்கள்: Cl–CH₂–CO⁠OH, CH₃–CO⁠OH இவற்றில் எது வலிமையானது, ஏன்? (குளோரோஎத்தனாயிக் அமிலம்: Cl எலக்ட்ரான்களை இழுத்து (–I) எதிர் அயனியை நிலைப்படுத்துகிறது. பின்னர் {n} மோல் எத்தனாலுடன் எஸ்டர் விளைச்சல் எவ்வளவு எனக் கேளுங்கள்: {y} %.)",
  "t4.vinegar":"வினிகர் நீரில் 4–8% எத்தனாயிக் அமிலம்; நொதித்த திரவத்தின் எத்தனாலை பாக்டீரியா ஆக்சிஜனேற்றும்போது உருவாகிறது. அமிலத்தில் சில நுண்ணுயிர்களே வளர்வதால் இது ஊறுகாயைப் பாதுகாக்கிறது.",
  "t4.lemon":"எலுமிச்சையில் சுமார் 5–6% சிட்ரிக் அமிலம் உள்ளது, அதில் மூன்று –CO⁠OH தொகுதிகள்; முதலாவது அதிகம் அயனியாகிறது (pKₐ 3.13). புளிப்புச் சுவைக்காக இது குளிர்பானங்கள், ஜாம்களிலும் சேர்க்கப்படுகிறது.",
  "t4.aspirin":"ஆஸ்பிரின் (அசிட்டைல்சாலிசிலிக் அமிலம்) வலி, காய்ச்சலைக் குறைக்கும் கார்பாக்சிலிக் அமிலம். இது இரைப்பைச் சுவரை எரிச்சலூட்டலாம், எனவே மருத்துவர் அல்லது மருந்தாளர் சொன்னபடி மட்டுமே எடுக்க வேண்டும்.",
  "t4.fruit":"பழங்களின் மணம் எஸ்டர்களால் வருகிறது: எத்தில் பியூட்டனோயேட் அன்னாசி மணமும், எத்தில் எத்தனோயேட் பேரிக்காய் மணமும் தருகின்றன. மணப்பொருள் தொழிற்சாலைகள் அமிலமும் ஆல்கஹாலும் கொண்டு இவற்றைச் செய்கின்றன; மீள்வினையை முன்னே தள்ள அதிக ஆல்கஹால் பயன்படுத்துகின்றன.",
  "c.pull":"தொகுதி e⁻ இழுக்கிறது (–I)","c.push":"தொகுதி e⁻ தள்ளுகிறது (+I)","c.ion":"{al} % அயனியாக்கம்","c.est":"எஸ்டர் விளைச்சல்","c.ratio":"{n} மோல் எத்தனால் : 1 மோல் அமிலம்","c.str":"அமில வலிமை (pKₐ)","c.stronger":"நீண்ட பட்டை = வலிமை",
  "q1":"பலகையில்: {f} (pKₐ = {k}) இன் {c} மோல்/லிட்டர் கரைசல். [H⁺], pH காண்க.",
  "s.h":"[H⁺] = (−Kₐ + √(Kₐ² + 4·Kₐ·{c})) ÷ 2 = {H} மோல்/லிட்டர்",
  "q2":"எத்தனாயிக் அமிலத்தின் pKₐ 4.76, {f} இன் pKₐ {k}. {f} எத்தனை மடங்கு வலிமையானது?",
  "s.r":"Kₐ விகிதம் = 10^(4.76 − {k})",
  "q3":"1 மோல் எத்தனாயிக் அமிலம் {n} மோல் எத்தனாலுடன் சமநிலை வரை சூடாக்கப்படுகிறது (K = 4). எத்தனை மோல் எத்தில் எத்தனோயேட் உருவாகும்?",
  "s.x":"1 ஐவிடக் குறைந்த மூலத்தை எடுக்கவும்: x = {x} மோல்",
  "q4":"{m} g எத்தனாயிக் அமிலம் (60 கி/மோல்) அதே மோல் எண்ணிக்கை எத்தனாலுடன் சூடாக்கப்படுகிறது (K = 4, விளைச்சல் 2/3). எவ்வளவு எத்தில் எத்தனோயேட் (88 கி/மோல்) உருவாகும்?",
  "s.n":"n = {m} ÷ 60 = {n} மோல்","s.e":"எஸ்டர் = {n} × 2/3 = {e} மோல் → {e} × 88 = {g} g"
 },
 kn:{
  "sw.n0":"ಮೀಥನೋಯಿಕ್ ಆಮ್ಲ","sw.n1":"ಎಥನೋಯಿಕ್ ಆಮ್ಲ","sw.n2":"ಬ್ಯೂಟನೋಯಿಕ್ ಆಮ್ಲ","sw.n3":"ಕ್ಲೋರೋಎಥನೋಯಿಕ್ ಆಮ್ಲ","sw.n4":"ಟ್ರೈಕ್ಲೋರೋಎಥನೋಯಿಕ್ ಆಮ್ಲ","sw.n5":"ಬೆಂಜೋಯಿಕ್ ಆಮ್ಲ","sw.n6":"ಸಿಟ್ರಿಕ್ ಆಮ್ಲ","sw.n7":"ಆಸ್ಪಿರಿನ್","sw.vinegar":"ವಿನೆಗರ್ ಎಂದರೆ ನೀರಿನಲ್ಲಿರುವ ಎಥನೋಯಿಕ್ ಆಮ್ಲ.","sw.lemon":"ಸಿಟ್ರಿಕ್ ಆಮ್ಲದಿಂದ ನಿಂಬೆಹಣ್ಣು ಹುಳಿಯಾಗಿರುತ್ತದೆ.","sw.aspirin":"ನೋವಿನ ಔಷಧ ಆಸ್ಪಿರಿನ್ ಒಂದು ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ.","sw.fruit":"ರುಚಿ ಕಾರ್ಖಾನೆಗಳು ಒಂದು ಆಮ್ಲ ಮತ್ತು ಒಂದು ಆಲ್ಕೋಹಾಲ್‌ನಿಂದ ಹಣ್ಣಿನ ಪರಿಮಳಗಳನ್ನು ಮಾಡುತ್ತವೆ.","sw.board":"ಫಲಕ: ನೀರಿನಲ್ಲಿ {nm} ({f}), ಸಾರತೆ {c} M (ಲೀಟರಿಗೆ ಮೋಲ್).","sw.give":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ ತನ್ನ –CO⁠OH ಗುಂಪಿನಿಂದ H⁺ ಕೊಡುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ದೂರ <b>ಎಳೆಯುವ</b> ಗುಂಪುಗಳು ಅದನ್ನು ಸುಲಭಗೊಳಿಸುತ್ತವೆ (ಪ್ರಬಲ ಆಮ್ಲ); ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಳಗೆ <b>ತಳ್ಳುವ</b> ಗುಂಪುಗಳು ಕಷ್ಟಗೊಳಿಸುತ್ತವೆ.","sw.eRef":"ಇದಕ್ಕೆ ಒಂದು H ಮಾತ್ರ ಜೋಡಣೆಯಾಗಿದೆ, ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುವ ಕಾರ್ಬನ್ ಗುಂಪು ಇಲ್ಲ, ಆದ್ದರಿಂದ ಇದು ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಪ್ರಬಲ.","sw.ePI1":"ಇದರ CH₃ ಗುಂಪು ಸ್ವಲ್ಪ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಳಗೆ ತಳ್ಳುತ್ತದೆ: ಇದೇ ಹೋಲಿಕೆಯ ಮಾನಕ ಆಮ್ಲ.","sw.ePIn":"ಇದರ ಕಾರ್ಬನ್ ಸರಪಳಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಒಳಗೆ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಸ್ವಲ್ಪ ದುರ್ಬಲ.","sw.eMICl":"Cl ಪರಮಾಣು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ದೂರ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಪ್ರಬಲ.","sw.eMIO":"ಇದರ ಆಮ್ಲಜನಕ ತುಂಬಿದ ಗುಂಪುಗಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ದೂರ ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದು ಪ್ರಬಲ.","sw.eMI3":"ಮೂರು Cl ಪರಮಾಣುಗಳು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬಲವಾಗಿ ಎಳೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದು ತುಂಬಾ ಪ್ರಬಲ.","sw.eAr":"–CO⁠OH ಪಕ್ಕದ ಉಂಗುರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಸ್ವಲ್ಪ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಸ್ವಲ್ಪ ಪ್ರಬಲ.","sw.pkRef":"{pK} = {pka} (ಆಮ್ಲದ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ).","sw.pkWeak":"{pK} = {pka} (ಆಮ್ಲದ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ), ಎಥನೋಯಿಕ್ ಆಮ್ಲದ 4.76 ಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು.","sw.pkStrong":"{pK} = {pka} (ಆಮ್ಲದ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ), ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ಸುಮಾರು <b>{rel} ಪಟ್ಟು</b> ಪ್ರಬಲ.","sw.few":"1,000 ಅಣುಗಳಲ್ಲಿ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಣುಗಳು ತಮ್ಮ H⁺ ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ pH <b>{pH}</b>.","sw.k1000":"1,000 ಅಣುಗಳಲ್ಲಿ ಸುಮಾರು {x} ಅಣುಗಳು ತಮ್ಮ H⁺ ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ pH <b>{pH}</b>.","sw.k100":"100 ಅಣುಗಳಲ್ಲಿ ಸುಮಾರು {x} ಅಣುಗಳು ತಮ್ಮ H⁺ ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ pH <b>{pH}</b>.","sw.ester":"ಎಥನಾಲ್ ಜೊತೆ ಆಮ್ಲ ಹಣ್ಣಿನ ಪರಿಮಳದ <b>ಎಸ್ಟರ್</b> ಮಾಡುತ್ತದೆ, ಆದರೆ ಕ್ರಿಯೆ ಎರಡೂ ದಿಕ್ಕಿನಲ್ಲಿ ನಡೆದು ಅರ್ಧದಲ್ಲೇ ನಿಲ್ಲುತ್ತದೆ. ಪ್ರತಿ ಮೋಲ್ ಆಮ್ಲಕ್ಕೆ ಎಥನಾಲ್ {n} mol ಆದರೆ ಸುಮಾರು <b>{y} %</b> ಎಸ್ಟರ್ ಆಗುತ್ತದೆ; ಹೆಚ್ಚುವರಿ ಎಥನಾಲ್ ಅದನ್ನು ಇನ್ನೂ ಮುಂದೆ ತಳ್ಳುತ್ತದೆ.","sw.med":"ಔಷಧಗಳನ್ನು ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರ ಸಲಹೆಯಂತೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಎಥನಾಲ್ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಎಸ್ಟರ್ ಪಟ್ಟಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲಗಳು: ಆಮ್ಲೀಯತೆ, ಎಸ್ಟರೀಕರಣ",
  "fsub":"–CO⁠OH ಗುಂಪು H⁺ ಕೊಡುತ್ತದೆ; ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುವ ಗುಂಪುಗಳು (–I) ಆಮ್ಲವನ್ನು ಪ್ರಬಲ, ತಳ್ಳುವವು (+I) ದುರ್ಬಲಗೊಳಿಸುತ್ತವೆ; ಆಲ್ಕೋಹಾಲ್ ಜೊತೆ ಹಣ್ಣಿನ ಪರಿಮಳದ ಎಸ್ಟರ್ ಉಂಟಾಗುತ್ತದೆ",
  "idea":"ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ R–CO⁠OH ತನ್ನ O–H ನಿಂದ H⁺ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಕಾರ್ಬಾಕ್ಸಿಲೇಟ್ ಅಯಾನ್ R–CO⁠O⁻ ಅನುರಣನದಿಂದ ಸ್ಥಿರವಾಗುತ್ತದೆ (ಆವೇಶ ಎರಡು ಆಕ್ಸಿಜನ್‌ಗಳಲ್ಲಿ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ), ಆದ್ದರಿಂದ ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲಗಳು ಆಲ್ಕೋಹಾಲ್ ಮತ್ತು ಫೀನಾಲ್‌ಗಳಿಗಿಂತ ತುಂಬಾ ಪ್ರಬಲ, ಆದರೂ ದುರ್ಬಲ ಆಮ್ಲಗಳೇ (pKₐ ಸುಮಾರು 3–5). –CO⁠OH ಗೆ ಜೋಡಿಸಿದ ಗುಂಪು ಪ್ರಬಲತೆಯನ್ನು ಬದಲಿಸುತ್ತದೆ: Cl, F, –NO₂ ನಂತಹ ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುವ ಗುಂಪುಗಳು (–I ಪರಿಣಾಮ) ಋಣ ಆವೇಶವನ್ನು ಹರಡಿ ಆಮ್ಲವನ್ನು ಪ್ರಬಲಗೊಳಿಸುತ್ತವೆ, ಹೆಚ್ಚು ಸಂಖ್ಯೆ ಮತ್ತು ಹತ್ತಿರವಿದ್ದಷ್ಟು ಹೆಚ್ಚು ಪ್ರಬಲ; ಎಲೆಕ್ಟ್ರಾನ್ ಕೊಡುವ ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು (+I) ಅದನ್ನು ದುರ್ಬಲಗೊಳಿಸುತ್ತವೆ. ಆದ್ದರಿಂದ Cl₃C–CO⁠OH > Cl–CH₂–CO⁠OH > H–CO⁠OH > CH₃–CO⁠OH. ಆಲ್ಕೋಹಾಲ್ ಮತ್ತು ಸ್ವಲ್ಪ ಸಾರೀಕೃತ ಸಲ್ಫ್ಯೂರಿಕ್ ಆಮ್ಲದ ಜೊತೆ ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ ಎಸ್ಟರ್ ಮತ್ತು ನೀರು ಕೊಡುತ್ತದೆ: ಈ ಎಸ್ಟರೀಕರಣ ಹಿಮ್ಮುಖ ಕ್ರಿಯೆ (ಎಥನೋಯಿಕ್ ಆಮ್ಲ ಮತ್ತು ಎಥನಾಲ್‌ಗೆ K ≈ 4), ಆದ್ದರಿಂದ ಹೆಚ್ಚು ಆಲ್ಕೋಹಾಲ್ ಅಥವಾ ನೀರನ್ನು ತೆಗೆಯುವುದು ಇಳುವರಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.",
  "p.a":"ಆಮ್ಲ","p.c":"ಸಾರತೆ","p.n":"ಪ್ರತಿ ಮೋಲ್ ಆಮ್ಲಕ್ಕೆ ಎಥನಾಲ್",
  "ex.vinegar":"🫙 ವಿನೆಗರ್ (ಎಥನೋಯಿಕ್ ಆಮ್ಲ)","ex.lemon":"🍋 ನಿಂಬೆಹಣ್ಣಿನಲ್ಲಿ ಸಿಟ್ರಿಕ್ ಆಮ್ಲ","ex.aspirin":"💊 ಆಸ್ಪಿರಿನ್ (ಒಂದು ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ)","ex.fruit":"🍍 ಹಣ್ಣಿನ ಪರಿಮಳದ ಎಸ್ಟರ್‌ಗಳು (ಸುವಾಸನೆ ಕಾರ್ಖಾನೆ)",
  "v.a":"ಆಮ್ಲ","v.ka":"Kₐ","v.al":"ಅಯಾನೀಕರಣ","v.rel":"ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕೆ ಹೋಲಿಸಿದರೆ","v.y":"ಎಸ್ಟರ್ ಇಳುವರಿ",
  "u.x":"{x} ಪಟ್ಟು","u.mol":"{n} ಮೋಲ್",
  "t1":"{f} (pKₐ {k}) ನ {c} ಮೋಲ್/ಲೀಟರ್ ದ್ರಾವಣ: ಕೇವಲ {al} % ಅಣುಗಳು H⁺ ಕೊಡುತ್ತವೆ, ಆದ್ದರಿಂದ pH = {ph}. ಇದು ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ {x} ಪಟ್ಟು ಪ್ರಬಲ.",
  "t2.ref":"ಮೆಥನೋಯಿಕ್ ಆಮ್ಲದ –CO⁠OH ಮೇಲೆ H ಮಾತ್ರ ಇದೆ. ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುವ ಆಲ್ಕೈಲ್ ಗುಂಪು ಇಲ್ಲದ್ದರಿಂದ ಇದು ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ಪ್ರಬಲ (pKₐ 3.75, ಅದಕ್ಕೆ 4.76).",
  "t2.pI":"ಆಲ್ಕೈಲ್ ಗುಂಪು –CO⁠O⁻ ಕಡೆಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತದೆ (+I ಪರಿಣಾಮ). ಇದರಿಂದ ಅಯಾನಿನ ಮೇಲೆ ಹೆಚ್ಚು ಋಣ ಆವೇಶ ಬಂದು ಅದು ಕಡಿಮೆ ಸ್ಥಿರವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಆಮ್ಲ ದುರ್ಬಲ (pKₐ {k}).",
  "t2.mI":"–CO⁠OH ಹತ್ತಿರದ ಋಣವಿದ್ಯುತ್ಕಾರಕ ಪರಮಾಣುಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುತ್ತವೆ (–I ಪರಿಣಾಮ). –CO⁠O⁻ ಋಣ ಆವೇಶ ಹರಡಿ ಅಯಾನ್ ಹೆಚ್ಚು ಸ್ಥಿರ, ಆದ್ದರಿಂದ ಆಮ್ಲ ಪ್ರಬಲ (pKₐ {k}).",
  "t2.mI3":"ಮೂರು Cl ಪರಮಾಣುಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಬಲವಾಗಿ ಎಳೆಯುತ್ತವೆ (ಪ್ರಬಲ –I ಪರಿಣಾಮ): ಟ್ರೈಕ್ಲೋರೋಎಥನೋಯಿಕ್ ಆಮ್ಲ (pKₐ {k}) ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ಸುಮಾರು 10 000 ಪಟ್ಟು ಪ್ರಬಲ. ಎಳೆಯುವ ಗುಂಪುಗಳು ಹೆಚ್ಚಾಗಿ, –CO⁠OH ಗೆ ಹತ್ತಿರವಿದ್ದಷ್ಟು ಆಮ್ಲ ಪ್ರಬಲ.",
  "t2.ar":"ಇಲ್ಲಿ ಆರೋಮ್ಯಾಟಿಕ್ ಉಂಗುರ ಜೋಡಣೆಯಾಗಿದೆ: ಅದರ sp² ಕಾರ್ಬನ್ ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಸ್ವಲ್ಪ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಆಮ್ಲ ಎಥನೋಯಿಕ್ ಆಮ್ಲಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಪ್ರಬಲ (pKₐ {k}).",
  "t3":"ಕೇಳಿ: Cl–CH₂–CO⁠OH ಮತ್ತು CH₃–CO⁠OH ಗಳಲ್ಲಿ ಯಾವುದು ಪ್ರಬಲ, ಏಕೆ? (ಕ್ಲೋರೋಎಥನೋಯಿಕ್ ಆಮ್ಲ: Cl ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆದು (–I) ಋಣ ಅಯಾನನ್ನು ಸ್ಥಿರಗೊಳಿಸುತ್ತದೆ. ನಂತರ {n} ಮೋಲ್ ಎಥನಾಲ್ ಜೊತೆ ಎಸ್ಟರ್ ಇಳುವರಿ ಎಷ್ಟು ಎಂದು ಕೇಳಿ: {y} %.)",
  "t4.vinegar":"ವಿನೆಗರ್ ನೀರಿನಲ್ಲಿ 4–8% ಎಥನೋಯಿಕ್ ಆಮ್ಲ; ಹುದುಗಿದ ದ್ರವದ ಎಥನಾಲ್ ಅನ್ನು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಉತ್ಕರ್ಷಿಸಿದಾಗ ಉಂಟಾಗುತ್ತದೆ. ಆಮ್ಲದಲ್ಲಿ ಕೆಲವೇ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಬೆಳೆಯುವುದರಿಂದ ಇದು ಉಪ್ಪಿನಕಾಯಿಯನ್ನು ಕಾಪಾಡುತ್ತದೆ.",
  "t4.lemon":"ನಿಂಬೆಹಣ್ಣಿನಲ್ಲಿ ಸುಮಾರು 5–6% ಸಿಟ್ರಿಕ್ ಆಮ್ಲ ಇದೆ, ಅದರಲ್ಲಿ ಮೂರು –CO⁠OH ಗುಂಪುಗಳು; ಮೊದಲನೆಯದು ಹೆಚ್ಚು ಅಯಾನೀಕರಿಸುತ್ತದೆ (pKₐ 3.13). ಹುಳಿ ರುಚಿಗಾಗಿ ಇದನ್ನು ತಂಪು ಪಾನೀಯ ಮತ್ತು ಜಾಮ್‌ಗಳಿಗೂ ಸೇರಿಸುತ್ತಾರೆ.",
  "t4.aspirin":"ಆಸ್ಪಿರಿನ್ (ಅಸಿಟೈಲ್‌ಸ್ಯಾಲಿಸಿಲಿಕ್ ಆಮ್ಲ) ನೋವು ಮತ್ತು ಜ್ವರ ಕಡಿಮೆ ಮಾಡುವ ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲ. ಇದು ಜಠರದ ಪದರವನ್ನು ಕೆರಳಿಸಬಹುದು, ಆದ್ದರಿಂದ ವೈದ್ಯರು ಅಥವಾ ಔಷಧಿಕಾರರು ಹೇಳಿದಂತೆ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಬೇಕು.",
  "t4.fruit":"ಹಣ್ಣುಗಳ ಪರಿಮಳ ಎಸ್ಟರ್‌ಗಳಿಂದ ಬರುತ್ತದೆ: ಈಥೈಲ್ ಬ್ಯೂಟನೋಯೇಟ್ ಅನಾನಸ್ ಪರಿಮಳ, ಈಥೈಲ್ ಎಥನೋಯೇಟ್ ಪೇರಳೆ ಪರಿಮಳ ಕೊಡುತ್ತವೆ. ಸುವಾಸನೆ ಕಾರ್ಖಾನೆಗಳು ಇವನ್ನು ಆಮ್ಲ ಮತ್ತು ಆಲ್ಕೋಹಾಲ್‌ನಿಂದ ತಯಾರಿಸುತ್ತವೆ; ಹಿಮ್ಮುಖ ಕ್ರಿಯೆಯನ್ನು ಮುಂದಕ್ಕೆ ತಳ್ಳಲು ಹೆಚ್ಚು ಆಲ್ಕೋಹಾಲ್ ಬಳಸುತ್ತವೆ.",
  "c.pull":"ಗುಂಪು e⁻ ಎಳೆಯುತ್ತದೆ (–I)","c.push":"ಗುಂಪು e⁻ ತಳ್ಳುತ್ತದೆ (+I)","c.ion":"{al} % ಅಯಾನೀಕರಣ","c.est":"ಎಸ್ಟರ್ ಇಳುವರಿ","c.ratio":"{n} ಮೋಲ್ ಎಥನಾಲ್ : 1 ಮೋಲ್ ಆಮ್ಲ","c.str":"ಆಮ್ಲದ ಪ್ರಬಲತೆ (pKₐ)","c.stronger":"ಉದ್ದ ಪಟ್ಟಿ = ಪ್ರಬಲ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f} (pKₐ = {k}) ನ {c} ಮೋಲ್/ಲೀಟರ್ ದ್ರಾವಣ. [H⁺] ಮತ್ತು pH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.h":"[H⁺] = (−Kₐ + √(Kₐ² + 4·Kₐ·{c})) ÷ 2 = {H} ಮೋಲ್/ಲೀಟರ್",
  "q2":"ಎಥನೋಯಿಕ್ ಆಮ್ಲದ pKₐ 4.76, {f} ನ pKₐ {k}. {f} ಎಷ್ಟು ಪಟ್ಟು ಪ್ರಬಲ?",
  "s.r":"Kₐ ಅನುಪಾತ = 10^(4.76 − {k})",
  "q3":"1 ಮೋಲ್ ಎಥನೋಯಿಕ್ ಆಮ್ಲವನ್ನು {n} ಮೋಲ್ ಎಥನಾಲ್ ಜೊತೆ ಸಮತೋಲನದವರೆಗೆ ಕಾಯಿಸಲಾಗುತ್ತದೆ (K = 4). ಎಷ್ಟು ಮೋಲ್ ಈಥೈಲ್ ಎಥನೋಯೇಟ್ ಉಂಟಾಗುತ್ತದೆ?",
  "s.x":"1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಮೂಲವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ: x = {x} ಮೋಲ್",
  "q4":"{m} g ಎಥನೋಯಿಕ್ ಆಮ್ಲವನ್ನು (60 ಗ್ರಾಂ/ಮೋಲ್) ಅಷ್ಟೇ ಮೋಲ್ ಎಥನಾಲ್ ಜೊತೆ ಕಾಯಿಸಲಾಗುತ್ತದೆ (K = 4, ಇಳುವರಿ 2/3). ಎಷ್ಟು ಈಥೈಲ್ ಎಥನೋಯೇಟ್ (88 ಗ್ರಾಂ/ಮೋಲ್) ಉಂಟಾಗುತ್ತದೆ?",
  "s.n":"n = {m} ÷ 60 = {n} ಮೋಲ್","s.e":"ಎಸ್ಟರ್ = {n} × 2/3 = {e} ಮೋಲ್ → {e} × 88 = {g} g"
 }
}),
kw:{
  en:{law:["carboxylic acid strength","acidity of carboxylic","esterification yield","ester yield","chloroacetic","chloroethanoic","substituent effect"],
    ex:{vinegar:["vinegar","ethanoic","acetic","chloroacetic","chloroethanoic","stronger acid"],lemon:["lemon","citric"],aspirin:["aspirin","acetylsalicylic"],fruit:["fruity","pineapple","flavour factory","ester yield","esterification"]},
    param:{c:["concentration"],n:["ethanol"]},cx:["chloroacetic","chloroethanoic","trichloroacetic","ester yield","esterification yield","citric acid","butanoic","benzoic acid","formic acid","methanoic acid"],
    molar:["molar","mol/l"],moles:["mol ","moles"],a0:["formic","methanoic"],a1:["acetic","ethanoic","vinegar"],a2:["butanoic","butyric"],a3:["chloroacetic","chloroethanoic"],a4:["trichloro"],a5:["benzoic"],a6:["citric","lemon"],a7:["aspirin","acetylsalicylic"]},
  es:{law:["fuerza del ácido carboxílico","acidez de los ácidos carboxílicos","rendimiento del éster","cloroacético","cloroetanoico"],
    ex:{vinegar:["vinagre","etanoico","acético"],lemon:["limón","cítrico"],aspirin:["aspirina","acetilsalicílico"],fruit:["afrutado","piña","fábrica de aromas","rendimiento del éster"]},
    param:{c:["concentración"],n:["etanol"]},cx:["cloroacético","cloroetanoico","tricloroacético","rendimiento del éster","ácido cítrico","butanoico","ácido benzoico","ácido fórmico","ácido metanoico"],
    molar:["molar"],moles:["mol ","moles"],a0:["fórmico","metanoico"],a1:["acético","etanoico","vinagre"],a2:["butanoico","butírico"],a3:["cloroacético","cloroetanoico"],a4:["tricloro"],a5:["benzoico"],a6:["cítrico","limón"],a7:["aspirina","acetilsalicílico"]},
  hi:{law:["कार्बोक्सिलिक अम्ल की प्रबलता","एस्टरीकरण","एस्टर लब्धि","क्लोरोएथेनॉइक","क्लोरोऐसीटिक"],
    ex:{vinegar:["सिरका","सिरके","एथेनॉइक","ऐसीटिक"],lemon:["नींबू","सिट्रिक"],aspirin:["ऐस्पिरिन","एस्पिरिन"],fruit:["फल जैसी गंध","अनन्नास","सुगंध कारखाना"]},
    param:{c:["सांद्रता"],n:["एथेनॉल"]},cx:["सिट्रिक अम्ल","क्लोरोएथेनॉइक","क्लोरोऐसीटिक","एस्टरीकरण","एस्टर लब्धि","कार्बोक्सिलिक अम्ल की प्रबलता"],
    molar:["मोलर"],moles:["मोल"],a0:["मेथेनॉइक","फ़ॉर्मिक"],a1:["एथेनॉइक","ऐसीटिक","सिरका"],a2:["ब्यूटेनॉइक","ब्यूटिरिक"],a3:["क्लोरोएथेनॉइक","क्लोरोऐसीटिक"],a4:["ट्राइक्लोरो"],a5:["बेंज़ोइक","बेन्ज़ोइक"],a6:["सिट्रिक","नींबू"],a7:["ऐस्पिरिन","एस्पिरिन"]},
  te:{law:["కార్బాక్సిలిక్ ఆమ్ల బలం","ఎస్టరీకరణ","ఎస్టర్ దిగుబడి","క్లోరోఇథనోయిక్","క్లోరోఎసిటిక్"],
    ex:{vinegar:["వెనిగర్","ఇథనోయిక్","ఎసిటిక్"],lemon:["నిమ్మ","సిట్రిక్"],aspirin:["ఆస్పిరిన్"],fruit:["పండ్ల సువాసన","అనాస","సువాసన కర్మాగార"]},
    param:{c:["గాఢత"],n:["ఇథనాల్"]},cx:["సిట్రిక్ ఆమ్ల","క్లోరోఇథనోయిక్","క్లోరోఎసిటిక్","ఎస్టరీకరణ","ఎస్టర్ దిగుబడి","కార్బాక్సిలిక్ ఆమ్ల బలం"],
    molar:["మోలార్"],moles:["మోల్"],a0:["మెథనోయిక్","ఫార్మిక్"],a1:["ఇథనోయిక్","ఎసిటిక్","వెనిగర్"],a2:["బ్యూటనోయిక్","బ్యూటిరిక్"],a3:["క్లోరోఇథనోయిక్","క్లోరోఎసిటిక్"],a4:["ట్రైక్లోరో"],a5:["బెంజోయిక్"],a6:["సిట్రిక్","నిమ్మ"],a7:["ఆస్పిరిన్"]},
  ta:{law:["கார்பாக்சிலிக் அமில வலிமை","எஸ்டராக்கல்","எஸ்டர் விளைச்சல்","குளோரோஎத்தனாயிக்","குளோரோஅசிட்டிக்"],
    ex:{vinegar:["வினிகர்","எத்தனாயிக்","அசிட்டிக்"],lemon:["எலுமிச்சை","சிட்ரிக்"],aspirin:["ஆஸ்பிரின்"],fruit:["பழ மண","அன்னாசி","மணப்பொருள் தொழிற்சாலை"]},
    param:{c:["செறிவு"],n:["எத்தனால்"]},cx:["சிட்ரிக் அமில","குளோரோஎத்தனாயிக்","குளோரோஅசிட்டிக்","எஸ்டராக்கல்","எஸ்டர் விளைச்சல்","கார்பாக்சிலிக் அமில வலிமை"],
    molar:["மோலார்"],moles:["மோல்"],a0:["மெத்தனாயிக்","ஃபார்மிக்"],a1:["எத்தனாயிக்","அசிட்டிக்","வினிகர்"],a2:["பியூட்டனாயிக்","பியூட்டிரிக்"],a3:["குளோரோஎத்தனாயிக்","குளோரோஅசிட்டிக்"],a4:["டிரைகுளோரோ"],a5:["பென்சாயிக்"],a6:["சிட்ரிக்","எலுமிச்சை"],a7:["ஆஸ்பிரின்"]},
  kn:{law:["ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲದ ಪ್ರಬಲತೆ","ಎಸ್ಟರೀಕರಣ","ಎಸ್ಟರ್ ಇಳುವರಿ","ಕ್ಲೋರೋಎಥನೋಯಿಕ್","ಕ್ಲೋರೋಅಸಿಟಿಕ್"],
    ex:{vinegar:["ವಿನೆಗರ್","ಎಥನೋಯಿಕ್","ಅಸಿಟಿಕ್"],lemon:["ನಿಂಬೆ","ಸಿಟ್ರಿಕ್"],aspirin:["ಆಸ್ಪಿರಿನ್"],fruit:["ಹಣ್ಣಿನ ಸುವಾಸನೆ","ಹಣ್ಣಿನ ಪರಿಮಳ","ಅನಾನಸ್","ಸುವಾಸನೆ ಕಾರ್ಖಾನೆ"]},
    param:{c:["ಸಾರತೆ"],n:["ಎಥನಾಲ್"]},cx:["ಸಿಟ್ರಿಕ್ ಆಮ್ಲ","ಕ್ಲೋರೋಎಥನೋಯಿಕ್","ಕ್ಲೋರೋಅಸಿಟಿಕ್","ಎಸ್ಟರೀಕರಣ","ಎಸ್ಟರ್ ಇಳುವರಿ","ಕಾರ್ಬಾಕ್ಸಿಲಿಕ್ ಆಮ್ಲದ ಪ್ರಬಲತೆ"],
    molar:["ಮೋಲಾರ್"],moles:["ಮೋಲ್"],a0:["ಮೆಥನೋಯಿಕ್","ಫಾರ್ಮಿಕ್"],a1:["ಎಥನೋಯಿಕ್","ಅಸಿಟಿಕ್","ವಿನೆಗರ್"],a2:["ಬ್ಯೂಟನೋಯಿಕ್","ಬ್ಯೂಟಿರಿಕ್"],a3:["ಕ್ಲೋರೋಎಥನೋಯಿಕ್","ಕ್ಲೋರೋಅಸಿಟಿಕ್"],a4:["ಟ್ರೈಕ್ಲೋರೋ"],a5:["ಬೆಂಜೋಯಿಕ್"],a6:["ಸಿಟ್ರಿಕ್","ನಿಂಬೆ"],a7:["ಆಸ್ಪಿರಿನ್"]}
}
});
})(window.TB);
