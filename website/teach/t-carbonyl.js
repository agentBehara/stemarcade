// Aldehydes & Ketones (the carbonyl group) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='carbonyl', tx=TB.tr(ID);
// Tollens: R–CHO + 2 Ag⁺ → R–COO⁻ + 2 Ag (aldehydes only; Ag = 108) · Fehling: R–CHO + 2 Cu²⁺ → Cu₂O (aliphatic aldehydes only; Cu₂O = 143)
// 2,4-DNP (M = 198): any C=O + Ar–NH–NH₂ → C=N–NH–Ar + H₂O, so the hydrazone has M + 180
const CMP=['H₂C=O','CH₃–CH=O','CH₃–CO–CH₃','C₆H₅–CH=O','C₈H₈O₃'], CM=[30,44,58,106,152], ALD=[1,1,0,1,1], ARO=[0,0,0,1,1];
const TST=['🪞 [Ag(NH₃)₂]⁺','🟥 Cu²⁺','🟧 Ar–NH–NH₂'];
const num=(v,d)=>isFinite(+v)?+v:d;
function info(p){ let ci=CMP.indexOf(p.c); if(ci<0) ci=1; let ti=TST.indexOf(p.r); if(ti<0) ti=0; const m=clamp(num(p.m,1),0,1000), M=CM[ci], mol=m/M;
  const pos=ti===2?true:ti===0?!!ALD[ci]:(ALD[ci]&&!ARO[ci]), why=!ALD[ci]?'w.ket':'w.aro';
  const pm=ti===0?2*mol:mol, Mp=ti===0?108:ti===1?143:M+180, g=pos?pm*Mp:0;
  return {ci,ti,m,M,mol,pos,why,pm:pos?pm:0,Mp,g,f:CMP[ci],ald:!!ALD[ci],aro:!!ARO[ci]}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
// ---- deepening D3 (NCERT 12 Ch 8): naming and preparation, physical properties, nucleophilic addition, Clemmensen / Wolff–Kishner / iodoform, aldol and Cannizzaro ----
const XJ='⁠', XF=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(XJ));
const XC=['H–CHO','CH₃–CHO','CH₃–CO–CH₃'], XR=[['HCN','hcn'],['CH₃MgBr, H₂O','gr'],['NaHSO₃','bs'],['NH₂OH','ox']];
const XP=[['HO–CH₂–CN','CH₃CH₂–OH','HO–CH₂–SO₃Na','H₂C=N–OH'],['CH₃–CH(OH)–CN','(CH₃)₂CH–OH','CH₃–CH(OH)–SO₃Na','CH₃–CH=N–OH'],['(CH₃)₂C(OH)–CN','(CH₃)₃C–OH','(CH₃)₂C(OH)–SO₃Na','(CH₃)₂C=N–OH']];
const XD=[['CH₃–CO–CH₃',58,'CH₃–CH₂–CH₃',44],['C₆H₅–CO–CH₃',120,'C₆H₅–CH₂–CH₃',106],['CH₃–CO–C₂H₅',72,'CH₃(CH₂)₂CH₃',58]];
const XY=[['CH₃CH₂–OH',1],['CH₃–CH(OH)–CH₃',1],['CH₃–CO–CH₃',1],['CH₃–CHO',1],['CH₃–CO–C₂H₅',1],['CH₃CH₂–CHO',0],['C₂H₅–CO–C₂H₅',0],['CH₃–OH',0]];
const XQ=[['CH₃–CHO','NaOH (10 %)','al','CH₃–CH(OH)–CH₂–CHO → CH₃–CH=CH–CHO'],['CH₃–CO–CH₃','Ba(OH)₂','al','(CH₃)₂C(OH)–CH₂–CO–CH₃'],['H–CHO','KOH (50 %)','ca','CH₃–OH + H–COOK'],['C₆H₅–CHO','KOH (50 %)','ca','C₆H₅–CH₂–OH + C₆H₅–COOK']];
function xTalk(p,r,ex){ return [tx('x1'),tx('x2'),tx('x3'),tx('x4')]; }
function xProb(p,r,ex){
  const i=pick([0,1,2]), j=pick([0,1,2,3]), pr=XP[i][j];
  const q5={q:tx('q5',{f:XF(XC[i]),r:XF(XR[j][0])}),steps:[tx('s5a'),tx('s5.'+XR[j][1]),XF(XC[i]+' → '+pr)],ans:XF(pr)};
  const D=pick(XD), mk=pick(['cl','wk']), m=pick([1,2,5,10])*D[1]/10, n=m/D[1];
  const q6={q:tx('q6.'+mk,{m:fmt(m),f:XF(D[0])}),steps:[tx('s6.'+mk,{f:XF(D[2])}),tx('s6n',{m:fmt(m),M:D[1],n:fmt(n)}),`${fmt(n)} × ${D[3]} = ${fmt(n*D[3])} g`],ans:XF(D[2])+': '+fmt(n*D[3])+' g'};
  const Y=pick(XY);
  const q7={q:tx('q7',{f:XF(Y[0])}),steps:[tx('s7a'),tx(Y[1]?'s7.y':'s7.n')],ans:tx(Y[1]?'a7.y':'a7.n')};
  const Q=pick(XQ);
  const q8={q:tx('q8',{f:XF(Q[0]),r:XF(Q[1])}),steps:[tx('s8.'+Q[2]),XF(Q[3])],ans:tx('a8.'+Q[2])+': '+XF(Q[3].split(' → ').pop())};
  return [q5,q6,q7,q8];
}
const XI={
 en:{
  "s6n":"n = {m} ÷ {M} = {n} mol",
  "x1":"Names: methanal, ethanal, propanone, butan-2-one, benzaldehyde. Preparation: oxidise a 1° alcohol (PCC) to an aldehyde or a 2° alcohol to a ketone; ozonolysis of an alkene (O₃, then Zn and water); Rosenmund: acyl chloride + H₂ over Pd/BaSO₄ → aldehyde; Stephen: nitrile + SnCl₂/HCl, then water → aldehyde; Etard: toluene + CrO₂Cl₂ → benzaldehyde. Ketones also come from nitriles with Grignard reagents and from Friedel–Crafts acylation.",
  "x2":"Aldehydes and ketones have no O–H, so they cannot hydrogen-bond with each other: they boil higher than alkanes and ethers of similar mass (the C=O dipoles attract) but lower than alcohols. Methanal, ethanal and propanone mix with water because water hydrogen-bonds to the C=O oxygen; solubility falls as the carbon chain grows.",
  "x3":"Nucleophilic additions to C=O: HCN gives a cyanohydrin; NaHSO₃ gives a crystalline addition product (used to purify aldehydes); a Grignard reagent, then water, gives an alcohol (methanal → 1°, other aldehydes → 2°, ketones → 3°); alcohols with dry HCl give hemiacetals and acetals; ammonia derivatives (hydroxylamine, hydrazine, 2,4-DNP, semicarbazide) add and then lose water to give C=N–Z.",
  "x4":"C=O to CH₂: Clemmensen (zinc amalgam + conc. HCl) or Wolff–Kishner (hydrazine, then KOH in ethylene glycol, heated). Iodoform test: a CH₃–CO– group (or CH₃–CH(OH)–, which is oxidised to it) gives yellow CHI₃ with iodine and NaOH. With an α-hydrogen, dilute alkali gives aldol condensation; with no α-hydrogen (methanal, benzaldehyde), concentrated alkali gives the Cannizzaro reaction: half becomes an alcohol and half a carboxylate salt.",
  "q5":"What forms when {f} reacts with {r}?",
  "s5a":"The nucleophile attacks the δ+ carbonyl carbon; the oxygen then picks up H⁺ (nucleophilic addition).",
  "s5.hcn":"CN⁻ adds: a cyanohydrin forms (one more carbon atom).",
  "s5.gr":"CH₃⁻ of the Grignard reagent adds; water then gives the alcohol (one class higher than the carbonyl carbon had).",
  "s5.bs":"The bisulphite ion adds through sulphur: a crystalline salt that gives the carbonyl back with dilute acid.",
  "s5.ox":"NH₂OH adds and then loses water: an oxime with C=N–OH.",
  "q6.cl":"{m} g of {f} is reduced by the Clemmensen reduction. What forms, and what mass at most?",
  "q6.wk":"{m} g of {f} is reduced by the Wolff–Kishner reduction. What forms, and what mass at most?",
  "s6.cl":"Zinc amalgam and concentrated HCl turn C=O into CH₂: {f}.",
  "s6.wk":"Hydrazine forms a hydrazone; KOH in hot ethylene glycol then releases N₂, leaving CH₂: {f}.",
  "q7":"Does {f} give the iodoform test (I₂ + Na⁠OH, warmed by a teacher)?",
  "s7a":"The test needs a CH₃–CO– group, or a CH₃–CH(OH)– group that the reagent oxidises to it.",
  "s7.y":"It has that group: the three H atoms of the CH₃ are replaced by I, and yellow CHI₃ separates out.",
  "s7.n":"It has neither group, so no yellow precipitate forms.",
  "a7.y":"yes: yellow CHI₃",
  "a7.n":"no",
  "q8":"What forms when {f} is treated with {r}?",
  "s8.al":"It has an α-hydrogen: the alkali removes it, and the carbanion adds to a second molecule (aldol); warming removes water.",
  "s8.ca":"It has no α-hydrogen: one molecule is reduced to an alcohol and another oxidised to a carboxylate (Cannizzaro).",
  "a8.al":"aldol condensation",
  "a8.ca":"Cannizzaro reaction"
 },
 es:{
  "s6n":"cantidad: n = {m} ÷ {M} = {n} mol",
  "x1":"Nombres: metanal, etanal, propanona, butan-2-ona, benzaldehído. Obtención: oxidar un alcohol 1° (PCC) a aldehído o uno 2° a cetona; ozonólisis de un alqueno (O₃, luego Zn y agua); Rosenmund: cloruro de acilo + H₂ sobre Pd/BaSO₄ → aldehído; Stephen: nitrilo + SnCl₂/HCl y luego agua → aldehído; Etard: tolueno + CrO₂Cl₂ → benzaldehído. Las cetonas también salen de nitrilos con reactivos de Grignard y de la acilación de Friedel–Crafts.",
  "x2":"Aldehídos y cetonas no tienen O–H, así que no forman puentes de hidrógeno entre sí: hierven más alto que alcanos y éteres de masa parecida (los dipolos C=O se atraen) pero más bajo que los alcoholes. Metanal, etanal y propanona se mezclan con agua porque el agua forma puentes de hidrógeno con el oxígeno del C=O; la solubilidad baja al crecer la cadena.",
  "x3":"Adiciones nucleofílicas al C=O: HCN da una cianohidrina; NaHSO₃ da un producto de adición cristalino (sirve para purificar aldehídos); un reactivo de Grignard y luego agua dan un alcohol (metanal → 1°, otros aldehídos → 2°, cetonas → 3°); alcoholes con HCl seco dan hemiacetales y acetales; los derivados del amoníaco (hidroxilamina, hidracina, 2,4-DNP, semicarbazida) se adicionan y pierden agua dando C=N–Z.",
  "x4":"De C=O a CH₂: Clemmensen (amalgama de zinc + HCl concentrado) o Wolff–Kishner (hidracina, luego KOH en etilenglicol caliente). Prueba del yodoformo: un grupo CH₃–CO– (o CH₃–CH(OH)–, que se oxida a él) da CHI₃ amarillo con yodo y NaOH. Con un hidrógeno α, el álcali diluido produce la condensación aldólica; sin hidrógeno α (metanal, benzaldehído), el álcali concentrado produce la reacción de Cannizzaro: la mitad pasa a alcohol y la otra mitad a sal de ácido.",
  "q5":"¿Qué se forma cuando {f} reacciona con {r}?",
  "s5a":"El nucleófilo ataca el carbono carbonílico δ+; luego el oxígeno toma un H⁺ (adición nucleofílica).",
  "s5.hcn":"Se adiciona CN⁻: se forma una cianohidrina (un carbono más).",
  "s5.gr":"Se adiciona el CH₃⁻ del reactivo de Grignard; el agua da luego el alcohol (una clase más que el carbono carbonílico).",
  "s5.bs":"El ion bisulfito se une por el azufre: una sal cristalina que devuelve el compuesto carbonílico con ácido diluido.",
  "s5.ox":"El NH₂OH se adiciona y luego pierde agua: una oxima con C=N–OH.",
  "q6.cl":"Se reducen {m} g de {f} por la reducción de Clemmensen. ¿Qué se forma y qué masa como máximo?",
  "q6.wk":"Se reducen {m} g de {f} por la reducción de Wolff–Kishner. ¿Qué se forma y qué masa como máximo?",
  "s6.cl":"La amalgama de zinc y el HCl concentrado convierten C=O en CH₂: {f}.",
  "s6.wk":"La hidracina forma una hidrazona; el KOH en etilenglicol caliente libera N₂ y deja CH₂: {f}.",
  "q7":"¿Da {f} la prueba del yodoformo (I₂ + Na⁠OH, calentado por un docente)?",
  "s7a":"La prueba necesita un grupo CH₃–CO–, o un grupo CH₃–CH(OH)– que el reactivo oxida a él.",
  "s7.y":"Tiene ese grupo: los tres H del CH₃ se cambian por I y se separa CHI₃ amarillo.",
  "s7.n":"No tiene ninguno de esos grupos, así que no aparece precipitado amarillo.",
  "a7.y":"sí: CHI₃ amarillo",
  "a7.n":"no",
  "q8":"¿Qué se forma al tratar {f} con {r}?",
  "s8.al":"Tiene un hidrógeno α: el álcali lo quita y el carbanión se une a otra molécula (aldol); al calentar se pierde agua.",
  "s8.ca":"No tiene hidrógeno α: una molécula se reduce a alcohol y otra se oxida a carboxilato (Cannizzaro).",
  "a8.al":"condensación aldólica",
  "a8.ca":"reacción de Cannizzaro"
 },
 hi:{
  "s6n":"n = {m} ÷ {M} = {n} मोल",
  "x1":"नाम: मेथेनैल, एथेनैल, प्रोपेनोन, ब्यूटेन-2-ओन, बेंज़ैल्डिहाइड। विरचन: 1° ऐल्कोहॉल (PCC) का ऑक्सीकरण → ऐल्डिहाइड, 2° → कीटोन; ऐल्कीन का ओज़ोनी अपघटन (O₃, फिर Zn और जल); रोज़ेनमुंड: ऐसिल क्लोराइड + H₂, Pd/BaSO₄ पर → ऐल्डिहाइड; स्टीफ़न: नाइट्राइल + SnCl₂/HCl, फिर जल → ऐल्डिहाइड; इटार्ड: टॉलूईन + CrO₂Cl₂ → बेंज़ैल्डिहाइड। कीटोन नाइट्राइल व ग्रिन्यार अभिकर्मक से तथा फ़्रीडेल–क्राफ़्ट्स ऐसिलन से भी बनते हैं।",
  "x2":"ऐल्डिहाइड और कीटोन में O–H नहीं होता, इसलिए वे आपस में हाइड्रोजन आबंध नहीं बनाते: समान द्रव्यमान के ऐल्केन व ईथर से उनका क्वथनांक अधिक (C=O द्विध्रुव आकर्षण) पर ऐल्कोहॉल से कम होता है। मेथेनैल, एथेनैल और प्रोपेनोन जल में मिल जाते हैं क्योंकि जल C=O के ऑक्सीजन से हाइड्रोजन आबंध बनाता है; शृंखला बढ़ने पर विलेयता घटती है।",
  "x3":"C=O पर नाभिकस्नेही योग: HCN से सायनोहाइड्रिन; NaHSO₃ से क्रिस्टलीय योगज (ऐल्डिहाइड शुद्ध करने में उपयोगी); ग्रिन्यार अभिकर्मक, फिर जल से ऐल्कोहॉल (मेथेनैल → 1°, अन्य ऐल्डिहाइड → 2°, कीटोन → 3°); शुष्क HCl के साथ ऐल्कोहॉल से हेमीऐसीटैल व ऐसीटैल; अमोनिया व्युत्पन्न (हाइड्रॉक्सिलऐमीन, हाइड्रैज़ीन, 2,4-DNP, सेमीकार्बेज़ाइड) जुड़कर जल खोते हैं और C=N–Z बनता है।",
  "x4":"C=O से CH₂: क्लेमेन्सन (ज़िंक अमलगम + सांद्र HCl) या वोल्फ़–किश्नर (हाइड्रैज़ीन, फिर एथिलीन ग्लाइकॉल में KOH, गर्म)। आयोडोफ़ॉर्म परीक्षण: CH₃–CO– समूह (या CH₃–CH(OH)–, जो उसमें ऑक्सीकृत होता है) आयोडीन और NaOH से पीला CHI₃ देता है। α-हाइड्रोजन हो तो तनु क्षार से ऐल्डोल संघनन; α-हाइड्रोजन न हो (मेथेनैल, बेंज़ैल्डिहाइड) तो सांद्र क्षार से कैनिज़ारो अभिक्रिया: आधा ऐल्कोहॉल और आधा कार्बोक्सिलेट लवण बनता है।",
  "q5":"{f} की {r} से अभिक्रिया पर क्या बनता है?",
  "s5a":"नाभिकस्नेही δ+ कार्बोनिल कार्बन पर आक्रमण करता है; फिर ऑक्सीजन H⁺ लेता है (नाभिकस्नेही योग)।",
  "s5.hcn":"CN⁻ जुड़ता है: सायनोहाइड्रिन बनता है (एक कार्बन अधिक)।",
  "s5.gr":"ग्रिन्यार अभिकर्मक का CH₃⁻ जुड़ता है; फिर जल से ऐल्कोहॉल (कार्बोनिल कार्बन से एक वर्ग ऊपर)।",
  "s5.bs":"बाइसल्फ़ाइट आयन सल्फ़र द्वारा जुड़ता है: क्रिस्टलीय लवण, जो तनु अम्ल से फिर कार्बोनिल यौगिक देता है।",
  "s5.ox":"NH₂OH जुड़कर जल खोता है: C=N–OH वाला ऑक्सिम।",
  "q6.cl":"{m} g {f} का क्लेमेन्सन अपचयन किया जाता है। क्या बनता है और अधिकतम कितना?",
  "q6.wk":"{m} g {f} का वोल्फ़–किश्नर अपचयन किया जाता है। क्या बनता है और अधिकतम कितना?",
  "s6.cl":"ज़िंक अमलगम और सांद्र HCl, C=O को CH₂ में बदलते हैं: {f}।",
  "s6.wk":"हाइड्रैज़ीन हाइड्रैज़ोन बनाता है; फिर गर्म एथिलीन ग्लाइकॉल में KOH से N₂ निकलती है और CH₂ बचता है: {f}।",
  "q7":"क्या {f} आयोडोफ़ॉर्म परीक्षण देता है (I₂ + Na⁠OH, शिक्षक द्वारा गर्म)?",
  "s7a":"परीक्षण के लिए CH₃–CO– समूह, या CH₃–CH(OH)– समूह चाहिए जिसे अभिकर्मक उसमें ऑक्सीकृत कर दे।",
  "s7.y":"यह समूह मौजूद है: CH₃ के तीनों H, I से बदलते हैं और पीला CHI₃ अलग होता है।",
  "s7.n":"इनमें से कोई समूह नहीं, इसलिए पीला अवक्षेप नहीं बनता।",
  "a7.y":"हाँ: पीला CHI₃",
  "a7.n":"नहीं",
  "q8":"{f} को {r} के साथ उपचारित करने पर क्या बनता है?",
  "s8.al":"इसमें α-हाइड्रोजन है: क्षार उसे हटाता है और कार्बऋणायन दूसरे अणु से जुड़ता है (ऐल्डोल); गर्म करने पर जल निकलता है।",
  "s8.ca":"इसमें α-हाइड्रोजन नहीं है: एक अणु ऐल्कोहॉल में अपचित और दूसरा कार्बोक्सिलेट में ऑक्सीकृत होता है (कैनिज़ारो)।",
  "a8.al":"ऐल्डोल संघनन",
  "a8.ca":"कैनिज़ारो अभिक्रिया"
 },
 te:{
  "s6n":"n = {m} ÷ {M} = {n} మోల్",
  "x1":"పేర్లు: మీథనేల్, ఈథనేల్, ప్రొపనోన్, బ్యూటేన్-2-ఓన్, బెంజాల్డిహైడ్. తయారీ: 1° ఆల్కహాల్ (PCC) ఆక్సీకరణం → ఆల్డిహైడ్, 2° → కీటోన్; ఆల్కీన్ ఓజోనీకరణం (O₃, తర్వాత Zn, నీరు); రోసెన్‌మండ్: ఎసైల్ క్లోరైడ్ + H₂, Pd/BaSO₄ పై → ఆల్డిహైడ్; స్టీఫెన్: నైట్రైల్ + SnCl₂/HCl, తర్వాత నీరు → ఆల్డిహైడ్; ఎటార్డ్: టోలీన్ + CrO₂Cl₂ → బెంజాల్డిహైడ్. కీటోన్‌లు నైట్రైల్‌లు, గ్రిన్యార్డ్ కారకాల నుండి, ఫ్రీడెల్–క్రాఫ్ట్స్ ఎసైలేషన్ నుండి కూడా వస్తాయి.",
  "x2":"ఆల్డిహైడ్‌లు, కీటోన్‌లలో O–H లేదు, కాబట్టి అవి పరస్పరం హైడ్రోజన్ బంధాలు ఏర్పరచవు: సమాన ద్రవ్యరాశి గల ఆల్కేన్‌లు, ఈథర్‌ల కంటే ఎక్కువ (C=O ద్విధ్రువ ఆకర్షణ), ఆల్కహాల్‌ల కంటే తక్కువ బాష్పీభవన స్థానం. మీథనేల్, ఈథనేల్, ప్రొపనోన్ నీటిలో కలుస్తాయి, ఎందుకంటే నీరు C=O ఆక్సిజన్‌తో హైడ్రోజన్ బంధం ఏర్పరుస్తుంది; గొలుసు పెరిగితే ద్రావణీయత తగ్గుతుంది.",
  "x3":"C=O పై కేంద్రకాకర్షక సంకలనాలు: HCN తో సయనోహైడ్రిన్; NaHSO₃ తో స్ఫటిక సంకలన ఉత్పన్నం (ఆల్డిహైడ్‌ల శుద్ధికి); గ్రిన్యార్డ్ కారకం, తర్వాత నీరు → ఆల్కహాల్ (మీథనేల్ → 1°, ఇతర ఆల్డిహైడ్‌లు → 2°, కీటోన్‌లు → 3°); పొడి HCl తో ఆల్కహాల్‌లు → హెమీఎసిటాల్, ఎసిటాల్; అమ్మోనియా ఉత్పన్నాలు (హైడ్రాక్సిలమీన్, హైడ్రజీన్, 2,4-DNP, సెమీకార్బజైడ్) చేరి నీటిని కోల్పోయి C=N–Z ఇస్తాయి.",
  "x4":"C=O నుండి CH₂: క్లెమెన్సన్ (జింక్ అమాల్గమ్ + గాఢ HCl) లేదా వోల్ఫ్–కిష్నర్ (హైడ్రజీన్, తర్వాత ఇథిలీన్ గ్లైకాల్‌లో KOH, వేడి). అయోడోఫార్మ్ పరీక్ష: CH₃–CO– సమూహం (లేదా దానిగా ఆక్సీకరణం చెందే CH₃–CH(OH)–) అయోడిన్, NaOH తో పసుపు CHI₃ ఇస్తుంది. α-హైడ్రోజన్ ఉంటే విలీన క్షారంతో ఆల్డాల్ సంఘననం; α-హైడ్రోజన్ లేకపోతే (మీథనేల్, బెంజాల్డిహైడ్) గాఢ క్షారంతో కానిజారో చర్య: సగం ఆల్కహాల్‌గా, సగం కార్బాక్సిలేట్ లవణంగా మారుతుంది.",
  "q5":"{f} ను {r} తో చర్య జరిపితే ఏమి ఏర్పడుతుంది?",
  "s5a":"కేంద్రకాకర్షకం δ+ కార్బొనిల్ కార్బన్‌పై దాడి చేస్తుంది; తర్వాత ఆక్సిజన్ H⁺ ను తీసుకుంటుంది (కేంద్రకాకర్షక సంకలనం).",
  "s5.hcn":"CN⁻ చేరుతుంది: సయనోహైడ్రిన్ ఏర్పడుతుంది (ఒక కార్బన్ ఎక్కువ).",
  "s5.gr":"గ్రిన్యార్డ్ కారకంలోని CH₃⁻ చేరుతుంది; తర్వాత నీరు ఆల్కహాల్‌ను ఇస్తుంది (కార్బొనిల్ కార్బన్ కంటే ఒక తరగతి పైది).",
  "s5.bs":"బైసల్ఫైట్ అయాన్ సల్ఫర్ ద్వారా చేరుతుంది: స్ఫటిక లవణం, విలీన ఆమ్లంతో మళ్లీ కార్బొనిల్ సమ్మేళనాన్ని ఇస్తుంది.",
  "s5.ox":"NH₂OH చేరి నీటిని కోల్పోతుంది: C=N–OH గల ఆక్సైమ్.",
  "q6.cl":"{m} g {f} ను క్లెమెన్సన్ క్షయకరణం చేస్తారు. ఏమి ఏర్పడుతుంది, గరిష్ఠంగా ఎంత?",
  "q6.wk":"{m} g {f} ను వోల్ఫ్–కిష్నర్ క్షయకరణం చేస్తారు. ఏమి ఏర్పడుతుంది, గరిష్ఠంగా ఎంత?",
  "s6.cl":"జింక్ అమాల్గమ్, గాఢ HCl C=O ను CH₂ గా మారుస్తాయి: {f}.",
  "s6.wk":"హైడ్రజీన్ హైడ్రజోన్‌ను ఏర్పరుస్తుంది; తర్వాత వేడి ఇథిలీన్ గ్లైకాల్‌లో KOH N₂ ను విడుదల చేసి CH₂ ను మిగుల్చుతుంది: {f}.",
  "q7":"{f} అయోడోఫార్మ్ పరీక్షను ఇస్తుందా (I₂ + Na⁠OH, ఉపాధ్యాయుడు వేడిచేస్తారు)?",
  "s7a":"పరీక్షకు CH₃–CO– సమూహం, లేదా కారకం దానిగా ఆక్సీకరించే CH₃–CH(OH)– సమూహం కావాలి.",
  "s7.y":"ఆ సమూహం ఉంది: CH₃ లోని మూడు H లు I తో మారి పసుపు CHI₃ వేరవుతుంది.",
  "s7.n":"ఈ రెండు సమూహాల్లో ఏదీ లేదు, కాబట్టి పసుపు అవక్షేపం రాదు.",
  "a7.y":"అవును: పసుపు CHI₃",
  "a7.n":"లేదు",
  "q8":"{f} ను {r} తో చర్య జరిపితే ఏమి ఏర్పడుతుంది?",
  "s8.al":"దీనికి α-హైడ్రోజన్ ఉంది: క్షారం దాన్ని తొలగిస్తుంది, కార్బ్ఆనయాన్ రెండో అణువుతో చేరుతుంది (ఆల్డాల్); వేడిచేస్తే నీరు పోతుంది.",
  "s8.ca":"దీనికి α-హైడ్రోజన్ లేదు: ఒక అణువు ఆల్కహాల్‌గా క్షయకరణం, మరొకటి కార్బాక్సిలేట్‌గా ఆక్సీకరణం చెందుతాయి (కానిజారో).",
  "a8.al":"ఆల్డాల్ సంఘననం",
  "a8.ca":"కానిజారో చర్య"
 },
 ta:{
  "s6n":"n = {m} ÷ {M} = {n} மோல்",
  "x1":"பெயர்கள்: மெத்தனேல், எத்தனேல், புரோப்பனோன், பியூட்டேன்-2-ஓன், பென்சால்டிஹைடு. தயாரிப்பு: 1° ஆல்கஹாலை (PCC) ஆக்சிஜனேற்றம் → ஆல்டிஹைடு, 2° → கீட்டோன்; ஆல்கீனின் ஓசோனாற்பகுப்பு (O₃, பின் Zn, நீர்); ரோசன்மண்ட்: அசைல் குளோரைடு + H₂, Pd/BaSO₄ மேல் → ஆல்டிஹைடு; ஸ்டீஃபன்: நைட்ரைல் + SnCl₂/HCl, பின் நீர் → ஆல்டிஹைடு; எட்டார்டு: டொலுயீன் + CrO₂Cl₂ → பென்சால்டிஹைடு. கீட்டோன்கள் நைட்ரைல்கள், கிரிக்னார்டு வினைப்பொருள்களிலிருந்தும், ஃப்ரீடல்–கிராஃப்ட்ஸ் அசைலேற்றத்திலிருந்தும் கிடைக்கின்றன.",
  "x2":"ஆல்டிஹைடுகள், கீட்டோன்களில் O–H இல்லை, எனவே அவை தமக்குள் ஹைட்ரஜன் பிணைப்பு உருவாக்காது: ஒத்த நிறையுள்ள ஆல்கேன்கள், ஈதர்களைவிட அதிகக் கொதிநிலை (C=O இருமுனை ஈர்ப்பு), ஆனால் ஆல்கஹால்களைவிடக் குறைவு. மெத்தனேல், எத்தனேல், புரோப்பனோன் நீரில் கலக்கின்றன, ஏனெனில் நீர் C=O ஆக்சிஜனுடன் ஹைட்ரஜன் பிணைப்பு உருவாக்குகிறது; சங்கிலி நீளும்போது கரைதிறன் குறைகிறது.",
  "x3":"C=O மீது கருக்கவர் சேர்ப்புகள்: HCN → சயனோஹைட்ரின்; NaHSO₃ → படிக சேர்ப்புப் பொருள் (ஆல்டிஹைடுகளைத் தூய்மையாக்க); கிரிக்னார்டு வினைப்பொருள், பின் நீர் → ஆல்கஹால் (மெத்தனேல் → 1°, பிற ஆல்டிஹைடுகள் → 2°, கீட்டோன்கள் → 3°); உலர் HCl உடன் ஆல்கஹால்கள் → ஹெமிஅசிட்டால், அசிட்டால்; அம்மோனியா வழிப்பொருள்கள் (ஹைட்ராக்சிலமீன், ஹைட்ரசீன், 2,4-DNP, செமிகார்பசைடு) சேர்ந்து நீரை இழந்து C=N–Z தருகின்றன.",
  "x4":"C=O இலிருந்து CH₂: கிளெமென்சன் (துத்தநாக இரசக்கலவை + அடர் HCl) அல்லது வுல்ஃப்–கிஷ்னர் (ஹைட்ரசீன், பின் எத்திலீன் கிளைக்காலில் KOH, சூடாக்கல்). அயோடோஃபார்ம் சோதனை: CH₃–CO– தொகுதி (அல்லது அதாக ஆக்சிஜனேற்றம் அடையும் CH₃–CH(OH)–) அயோடின், NaOH உடன் மஞ்சள் CHI₃ தருகிறது. α-ஹைட்ரஜன் இருந்தால் நீர்த்த காரம் ஆல்டால் குறுக்கம் தருகிறது; α-ஹைட்ரஜன் இல்லையெனில் (மெத்தனேல், பென்சால்டிஹைடு) அடர் காரம் கனிசாரோ வினை தருகிறது: பாதி ஆல்கஹாலாகவும் பாதி கார்பாக்சிலேட் உப்பாகவும் மாறுகிறது.",
  "q5":"{f} ஐ {r} உடன் வினைப்படுத்தினால் என்ன உருவாகும்?",
  "s5a":"கருக்கவர்பொருள் δ+ கார்பனைல் கார்பனைத் தாக்குகிறது; பின் ஆக்சிஜன் H⁺ ஐப் பெறுகிறது (கருக்கவர் சேர்ப்பு).",
  "s5.hcn":"CN⁻ சேர்கிறது: சயனோஹைட்ரின் உருவாகிறது (ஒரு கார்பன் கூடுதல்).",
  "s5.gr":"கிரிக்னார்டு வினைப்பொருளின் CH₃⁻ சேர்கிறது; பின் நீர் ஆல்கஹாலைத் தருகிறது (கார்பனைல் கார்பனைவிட ஒரு நிலை மேல்).",
  "s5.bs":"பைசல்பைட் அயனி கந்தகம் வழியாகச் சேர்கிறது: படிக உப்பு, நீர்த்த அமிலத்துடன் மீண்டும் கார்பனைல் சேர்மம் தருகிறது.",
  "s5.ox":"NH₂OH சேர்ந்து நீரை இழக்கிறது: C=N–OH உள்ள ஆக்சைம்.",
  "q6.cl":"{m} g {f} கிளெமென்சன் ஒடுக்கத்துக்கு உட்படுத்தப்படுகிறது. என்ன உருவாகும், அதிகபட்சம் எவ்வளவு?",
  "q6.wk":"{m} g {f} வுல்ஃப்–கிஷ்னர் ஒடுக்கத்துக்கு உட்படுத்தப்படுகிறது. என்ன உருவாகும், அதிகபட்சம் எவ்வளவு?",
  "s6.cl":"துத்தநாக இரசக்கலவையும் அடர் HCl உம் C=O ஐ CH₂ ஆக மாற்றுகின்றன: {f}.",
  "s6.wk":"ஹைட்ரசீன் ஹைட்ரசோனை உருவாக்குகிறது; பின் சூடான எத்திலீன் கிளைக்காலில் KOH N₂ ஐ வெளியேற்றி CH₂ ஐ விட்டுச்செல்கிறது: {f}.",
  "q7":"{f} அயோடோஃபார்ம் சோதனையைத் தருமா (I₂ + Na⁠OH, ஆசிரியர் சூடாக்குவார்)?",
  "s7a":"சோதனைக்கு CH₃–CO– தொகுதி, அல்லது வினைப்பொருள் அதாக ஆக்சிஜனேற்றும் CH₃–CH(OH)– தொகுதி தேவை.",
  "s7.y":"அந்தத் தொகுதி உள்ளது: CH₃ இன் மூன்று H களும் I ஆல் மாற்றப்பட்டு மஞ்சள் CHI₃ பிரிகிறது.",
  "s7.n":"இந்த இரண்டு தொகுதிகளில் எதுவும் இல்லை, எனவே மஞ்சள் வீழ்படிவு இல்லை.",
  "a7.y":"ஆம்: மஞ்சள் CHI₃",
  "a7.n":"இல்லை",
  "q8":"{f} ஐ {r} உடன் வினைப்படுத்தினால் என்ன உருவாகும்?",
  "s8.al":"இதற்கு α-ஹைட்ரஜன் உள்ளது: காரம் அதை நீக்குகிறது, கார்பனயனி இரண்டாவது மூலக்கூறுடன் சேர்கிறது (ஆல்டால்); சூடாக்கினால் நீர் வெளியேறுகிறது.",
  "s8.ca":"இதற்கு α-ஹைட்ரஜன் இல்லை: ஒரு மூலக்கூறு ஆல்கஹாலாக ஒடுக்கம், மற்றொன்று கார்பாக்சிலேட்டாக ஆக்சிஜனேற்றம் (கனிசாரோ).",
  "a8.al":"ஆல்டால் குறுக்கம்",
  "a8.ca":"கனிசாரோ வினை"
 },
 kn:{
  "s6n":"n = {m} ÷ {M} = {n} ಮೋಲ್",
  "x1":"ಹೆಸರುಗಳು: ಮೀಥನೇಲ್, ಈಥನೇಲ್, ಪ್ರೊಪನೋನ್, ಬ್ಯುಟೇನ್-2-ಓನ್, ಬೆಂಜಾಲ್ಡಿಹೈಡ್. ತಯಾರಿಕೆ: 1° ಆಲ್ಕೋಹಾಲ್ (PCC) ಉತ್ಕರ್ಷಣ → ಆಲ್ಡಿಹೈಡ್, 2° → ಕೀಟೋನ್; ಆಲ್ಕೀನ್ ಓಜೋನೀಕರಣ (O₃, ನಂತರ Zn, ನೀರು); ರೋಸೆನ್‌ಮಂಡ್: ಏಸೈಲ್ ಕ್ಲೋರೈಡ್ + H₂, Pd/BaSO₄ ಮೇಲೆ → ಆಲ್ಡಿಹೈಡ್; ಸ್ಟೀಫನ್: ನೈಟ್ರೈಲ್ + SnCl₂/HCl, ನಂತರ ನೀರು → ಆಲ್ಡಿಹೈಡ್; ಎಟಾರ್ಡ್: ಟೊಲ್ಯೂಯೀನ್ + CrO₂Cl₂ → ಬೆಂಜಾಲ್ಡಿಹೈಡ್. ಕೀಟೋನ್‌ಗಳು ನೈಟ್ರೈಲ್ ಮತ್ತು ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕಗಳಿಂದ, ಫ್ರೀಡೆಲ್–ಕ್ರಾಫ್ಟ್ಸ್ ಏಸೈಲೀಕರಣದಿಂದಲೂ ದೊರೆಯುತ್ತವೆ.",
  "x2":"ಆಲ್ಡಿಹೈಡ್, ಕೀಟೋನ್‌ಗಳಲ್ಲಿ O–H ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅವು ಪರಸ್ಪರ ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸುವುದಿಲ್ಲ: ಸಮಾನ ರಾಶಿಯ ಆಲ್ಕೇನ್, ಈಥರ್‌ಗಳಿಗಿಂತ ಹೆಚ್ಚು (C=O ದ್ವಿಧ್ರುವ ಆಕರ್ಷಣೆ), ಆಲ್ಕೋಹಾಲ್‌ಗಳಿಗಿಂತ ಕಡಿಮೆ ಕುದಿಬಿಂದು. ಮೀಥನೇಲ್, ಈಥನೇಲ್, ಪ್ರೊಪನೋನ್ ನೀರಿನಲ್ಲಿ ಬೆರೆಯುತ್ತವೆ, ಏಕೆಂದರೆ ನೀರು C=O ಆಮ್ಲಜನಕದೊಂದಿಗೆ ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸುತ್ತದೆ; ಸರಪಳಿ ಉದ್ದವಾದಂತೆ ವಿಲೇಯತೆ ಕಡಿಮೆ.",
  "x3":"C=O ಮೇಲೆ ನ್ಯೂಕ್ಲಿಯೋಫಿಲಿಕ್ ಸಂಕಲನ: HCN → ಸಯನೋಹೈಡ್ರಿನ್; NaHSO₃ → ಸ್ಫಟಿಕ ಸಂಕಲನ ಉತ್ಪನ್ನ (ಆಲ್ಡಿಹೈಡ್ ಶುದ್ಧೀಕರಣಕ್ಕೆ); ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕ, ನಂತರ ನೀರು → ಆಲ್ಕೋಹಾಲ್ (ಮೀಥನೇಲ್ → 1°, ಇತರ ಆಲ್ಡಿಹೈಡ್ → 2°, ಕೀಟೋನ್ → 3°); ಒಣ HCl ಜೊತೆ ಆಲ್ಕೋಹಾಲ್ → ಹೆಮಿಅಸಿಟಾಲ್, ಅಸಿಟಾಲ್; ಅಮೋನಿಯಾ ಉತ್ಪನ್ನಗಳು (ಹೈಡ್ರಾಕ್ಸಿಲಮೀನ್, ಹೈಡ್ರಜೀನ್, 2,4-DNP, ಸೆಮಿಕಾರ್ಬಜೈಡ್) ಸೇರಿ ನೀರು ಕಳೆದುಕೊಂಡು C=N–Z ನೀಡುತ್ತವೆ.",
  "x4":"C=O ನಿಂದ CH₂: ಕ್ಲೆಮೆನ್ಸನ್ (ಸತು ಪಾದರಸ ಮಿಶ್ರಲೋಹ + ಸಾರೀಕೃತ HCl) ಅಥವಾ ವೋಲ್ಫ್–ಕಿಷ್ನರ್ (ಹೈಡ್ರಜೀನ್, ನಂತರ ಎಥಿಲೀನ್ ಗ್ಲೈಕಾಲ್‌ನಲ್ಲಿ KOH, ಬಿಸಿ). ಅಯೋಡೋಫಾರ್ಮ್ ಪರೀಕ್ಷೆ: CH₃–CO– ಗುಂಪು (ಅಥವಾ ಅದಾಗಿ ಉತ್ಕರ್ಷಣಗೊಳ್ಳುವ CH₃–CH(OH)–) ಅಯೋಡಿನ್, NaOH ಜೊತೆ ಹಳದಿ CHI₃ ನೀಡುತ್ತದೆ. α-ಹೈಡ್ರೋಜನ್ ಇದ್ದರೆ ಸಾರರಹಿತ ಕ್ಷಾರ ಆಲ್ಡಾಲ್ ಸಾಂದ್ರೀಕರಣ ನೀಡುತ್ತದೆ; α-ಹೈಡ್ರೋಜನ್ ಇಲ್ಲದಿದ್ದರೆ (ಮೀಥನೇಲ್, ಬೆಂಜಾಲ್ಡಿಹೈಡ್) ಸಾರೀಕೃತ ಕ್ಷಾರ ಕ್ಯಾನಿಜಾರೋ ಕ್ರಿಯೆ ನೀಡುತ್ತದೆ: ಅರ್ಧ ಆಲ್ಕೋಹಾಲ್, ಅರ್ಧ ಕಾರ್ಬಾಕ್ಸಿಲೇಟ್ ಲವಣ.",
  "q5":"{f} ಅನ್ನು {r} ಜೊತೆ ವರ್ತಿಸಿದರೆ ಏನು ಉಂಟಾಗುತ್ತದೆ?",
  "s5a":"ನ್ಯೂಕ್ಲಿಯೋಫೈಲ್ δ+ ಕಾರ್ಬೊನಿಲ್ ಕಾರ್ಬನ್ ಮೇಲೆ ದಾಳಿ ಮಾಡುತ್ತದೆ; ನಂತರ ಆಮ್ಲಜನಕ H⁺ ಪಡೆಯುತ್ತದೆ (ನ್ಯೂಕ್ಲಿಯೋಫಿಲಿಕ್ ಸಂಕಲನ).",
  "s5.hcn":"CN⁻ ಸೇರುತ್ತದೆ: ಸಯನೋಹೈಡ್ರಿನ್ ಉಂಟಾಗುತ್ತದೆ (ಒಂದು ಕಾರ್ಬನ್ ಹೆಚ್ಚು).",
  "s5.gr":"ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕದ CH₃⁻ ಸೇರುತ್ತದೆ; ನಂತರ ನೀರು ಆಲ್ಕೋಹಾಲ್ ನೀಡುತ್ತದೆ (ಕಾರ್ಬೊನಿಲ್ ಕಾರ್ಬನ್‌ಗಿಂತ ಒಂದು ವರ್ಗ ಮೇಲೆ).",
  "s5.bs":"ಬೈಸಲ್ಫೈಟ್ ಅಯಾನು ಗಂಧಕದ ಮೂಲಕ ಸೇರುತ್ತದೆ: ಸ್ಫಟಿಕ ಲವಣ, ಸಾರರಹಿತ ಆಮ್ಲದಿಂದ ಮತ್ತೆ ಕಾರ್ಬೊನಿಲ್ ಸಂಯುಕ್ತ ನೀಡುತ್ತದೆ.",
  "s5.ox":"NH₂OH ಸೇರಿ ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ: C=N–OH ಇರುವ ಆಕ್ಸೈಮ್.",
  "q6.cl":"{m} g {f} ಅನ್ನು ಕ್ಲೆಮೆನ್ಸನ್ ಅಪಕರ್ಷಣಕ್ಕೆ ಒಳಪಡಿಸಲಾಗುತ್ತದೆ. ಏನು ಉಂಟಾಗುತ್ತದೆ, ಗರಿಷ್ಠ ಎಷ್ಟು?",
  "q6.wk":"{m} g {f} ಅನ್ನು ವೋಲ್ಫ್–ಕಿಷ್ನರ್ ಅಪಕರ್ಷಣಕ್ಕೆ ಒಳಪಡಿಸಲಾಗುತ್ತದೆ. ಏನು ಉಂಟಾಗುತ್ತದೆ, ಗರಿಷ್ಠ ಎಷ್ಟು?",
  "s6.cl":"ಸತು ಪಾದರಸ ಮಿಶ್ರಲೋಹ ಮತ್ತು ಸಾರೀಕೃತ HCl C=O ಅನ್ನು CH₂ ಆಗಿಸುತ್ತವೆ: {f}.",
  "s6.wk":"ಹೈಡ್ರಜೀನ್ ಹೈಡ್ರಜೋನ್ ರೂಪಿಸುತ್ತದೆ; ನಂತರ ಬಿಸಿ ಎಥಿಲೀನ್ ಗ್ಲೈಕಾಲ್‌ನಲ್ಲಿ KOH N₂ ಬಿಡುಗಡೆ ಮಾಡಿ CH₂ ಉಳಿಸುತ್ತದೆ: {f}.",
  "q7":"{f} ಅಯೋಡೋಫಾರ್ಮ್ ಪರೀಕ್ಷೆ ನೀಡುತ್ತದೆಯೇ (I₂ + Na⁠OH, ಶಿಕ್ಷಕರು ಬಿಸಿಮಾಡುತ್ತಾರೆ)?",
  "s7a":"ಪರೀಕ್ಷೆಗೆ CH₃–CO– ಗುಂಪು, ಅಥವಾ ಕಾರಕ ಅದಾಗಿ ಉತ್ಕರ್ಷಿಸುವ CH₃–CH(OH)– ಗುಂಪು ಬೇಕು.",
  "s7.y":"ಆ ಗುಂಪು ಇದೆ: CH₃ ನ ಮೂರು H ಗಳು I ನಿಂದ ಬದಲಾಗಿ ಹಳದಿ CHI₃ ಬೇರ್ಪಡುತ್ತದೆ.",
  "s7.n":"ಈ ಎರಡು ಗುಂಪುಗಳಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಹಳದಿ ಅವಕ್ಷೇಪ ಇಲ್ಲ.",
  "a7.y":"ಹೌದು: ಹಳದಿ CHI₃",
  "a7.n":"ಇಲ್ಲ",
  "q8":"{f} ಅನ್ನು {r} ಜೊತೆ ವರ್ತಿಸಿದರೆ ಏನು ಉಂಟಾಗುತ್ತದೆ?",
  "s8.al":"ಇದಕ್ಕೆ α-ಹೈಡ್ರೋಜನ್ ಇದೆ: ಕ್ಷಾರ ಅದನ್ನು ತೆಗೆಯುತ್ತದೆ, ಕಾರ್ಬ್‌ಆನಯಾನ್ ಎರಡನೇ ಅಣುವಿಗೆ ಸೇರುತ್ತದೆ (ಆಲ್ಡಾಲ್); ಬಿಸಿಮಾಡಿದರೆ ನೀರು ಹೊರಹೋಗುತ್ತದೆ.",
  "s8.ca":"ಇದಕ್ಕೆ α-ಹೈಡ್ರೋಜನ್ ಇಲ್ಲ: ಒಂದು ಅಣು ಆಲ್ಕೋಹಾಲ್ ಆಗಿ ಅಪಕರ್ಷಣ, ಇನ್ನೊಂದು ಕಾರ್ಬಾಕ್ಸಿಲೇಟ್ ಆಗಿ ಉತ್ಕರ್ಷಣ (ಕ್ಯಾನಿಜಾರೋ).",
  "a8.al":"ಆಲ್ಡಾಲ್ ಸಾಂದ್ರೀಕರಣ",
  "a8.ca":"ಕ್ಯಾನಿಜಾರೋ ಕ್ರಿಯೆ"
 }
};
const addX=o=>{ Object.keys(XI).forEach(l=>{ const t=XI[l]; Object.keys(t).forEach(k=>{ o[l][k]=(l==='en'||l==='es')?t[k]:t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:XF(m)); }); }); return o; };
TB.topic({
id:ID, subj:'chem', ord:64, short:"R–C\u2060HO · R–CO–R′",
hint:["mass"],
route:[{re:'carbonyl|carbonilo|aldehyd|aldeh[ií]d|tollens|fehling|silver mirror|espejo de plata|2,4-dnp|\\bdnp\\b|dinitrophenyl|dinitrofenil|formalin|formaldehyd|formol|vanillin|vainillin|nucleophilic addition|adici[oó]n nucle[oó]fil|aldehydes? and ketones?|aldeh[ií]dos y cetonas', kw:'cb', s:20}],   // beats Functional Groups (ketone, acetone) and Isomers
formula:'R–CHO + 2 Ag⁺ → R–COO⁻ + 2 Ag↓ · C=O + Ar–NH–NH₂ → C=N–NH–Ar + H₂O',
params:{ c:{l:'p.c',choice:CMP}, r:{l:'p.r',choice:TST}, m:{l:'p.m',u:'g',min:0.1,max:20,step:0.01} },
examples:[
  {id:'formalin',set:{c:'H₂C=O',r:'🟥 Cu²⁺',m:0.3}},
  {id:'nail',set:{c:'CH₃–CO–CH₃',r:'🟧 Ar–NH–NH₂',m:5.8}},
  {id:'vanilla',set:{c:'C₈H₈O₃',r:'🟧 Ar–NH–NH₂',m:1.52}},
  {id:'mirror',set:{c:'CH₃–CH=O',r:'🪞 [Ag(NH₃)₂]⁺',m:0.44}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.c'),r.f+' · M = '+r.M],[tx('v.kind'),tx(r.ald?(r.aro?'w.aroald':'w.ald'):'w.ketone')],[tx('v.mol'),tx('u.mol',{n:fmt(r.mol)})],[tx('v.res'),tx(r.pos?'w.pos'+r.ti:'w.neg')],[tx('v.g'),fmt(r.g)+' g']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], N=t=>+String(t).replace(/,/g,''), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, formulas and names are filled in with {placeholders}.
  const nm=S('n'+r.ci), Nm=nm.charAt(0).toUpperCase()+nm.slice(1);
  const home={formalin:0,nail:2,vanilla:4,mirror:1}[ex.id];
  const eq=(a,b)=>Math.abs(a-N(b))<1e-9?'=':'≈';
  out.push((home===r.ci&&['formalin','nail','vanilla','mirror'].includes(ex.id)?S(ex.id)+' ':'')+S('board',{m:fmt(r.m),nm,f:r.f,tn:S('t'+r.ti)}));
  out.push(S('co'));
  out.push(r.ti===2?S('dnp'):r.pos?S(r.ti===0?'posT':'posF',{Nm}):r.why==='w.ket'?S('ket',{Nm}):S('arom',{Nm}));
  if(r.pos){ const per=r.ti===0?216:r.Mp;
    out.push(S('amt'+r.ti,{M:r.M,s:S('s'+r.ci),per,m:fmt(r.m),e:eq(N(fmt(r.m))*per/r.M,fmt(r.g)),g:fmt(r.g)})); }
  if(ex.id==='formalin'&&home===r.ci) out.push(S('safeF'));
  if(ex.id==='nail'&&home===r.ci) out.push(S('safeN'));
  if(ex.id==='mirror') out.push(S('safeM'));
  out.push(S(r.ti===2?'tryT':'tryE'));
  return out; },
talk(p,r,ex){ const v={m:fmt(r.m),f:r.f,M:r.M,mol:fmt(r.mol),p:fmt(r.pm),g:fmt(r.g),Mp:r.Mp};
  return [tx(r.pos?'t1.'+r.ti:'t1n',v),tx(r.pos?'t2':'t2.'+r.why),tx('t3'),tx('t4.'+ex.id)].concat(xTalk(p,r,ex)); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting (top right of the left panel)
  const px=548, py=86;
  if(ex.id==='formalin'){ c.fillStyle='rgba(200,230,201,0.5)'; rr(c,px-30,py-40,60,84,10); c.fill(); c.fillStyle='#8d6e63'; c.fillRect(px-34,py-48,68,10);
    c.fillStyle='#689f38'; c.beginPath(); c.ellipse(px,py+6+3*Math.sin(t),12,22,0.3,0,7); c.fill(); c.strokeStyle='#33691e'; c.lineWidth=2; c.beginPath(); c.moveTo(px,py-14); c.lineTo(px+2,py+26); c.stroke(); }
  else if(ex.id==='nail'){ c.fillStyle='#f48fb1'; rr(c,px-22,py-10,44,50,10); c.fill(); c.fillStyle='#424242'; c.fillRect(px-8,py-40,16,32);
    for(let k=0;k<3;k++){ c.fillStyle='rgba(225,190,231,'+(0.5-0.15*k)+')'; c.beginPath(); c.arc(px+26+5*Math.sin(t*2+k),py-30-k*12-((t*10)%12),5+k,0,7); c.fill(); } }
  else if(ex.id==='vanilla'){ c.fillStyle='#ffe0b2'; c.beginPath(); c.moveTo(px-18,py); c.lineTo(px+18,py); c.lineTo(px,py+44); c.closePath(); c.fill(); c.fillStyle='#fff8e1'; c.beginPath(); c.arc(px,py-6,20,0,7); c.fill();
    c.strokeStyle='#4e342e'; c.lineWidth=5; c.beginPath(); c.moveTo(px-50,py+30); c.quadraticCurveTo(px-40,py-30+4*Math.sin(t),px-26,py-44); c.stroke(); }
  else { c.fillStyle='#b0bec5'; c.beginPath(); c.ellipse(px,py-4,26,34,0,0,7); c.fill(); c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(px,py-4,20,28,0,0,7); c.fill(); c.fillStyle='#8d6e63'; c.fillRect(px-5,py+28,10,26);
    const s=Math.abs(Math.sin(t*2)); c.fillStyle='rgba(255,255,255,'+s+')'; c.beginPath(); c.arc(px-8,py-14,4,0,7); c.fill(); }
  const atom=(x,y,R,fill,txt,tc)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+Math.round(R*0.75)+'px '+CF; c.fillText(txt,x,y+1,R*2.4); } };
  const line=(x1,y1,x2,y2,col,w,dash)=>{ c.strokeStyle=col; c.lineWidth=w||5; c.setLineDash(dash?[6,6]:[]); c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); c.setLineDash([]); };
  // the carbonyl molecule
  const cx=220, cy=220, ox=330, a=ease(T/0.4), b=ease((T-0.45)/0.35);
  const R1=r.ci===0?'H':r.ci===3||r.ci===4?'Ar':'CH₃', R2=r.ald?'H':'CH₃';
  line(cx,cy,cx-62,cy-58,THEME.muted,4); line(cx,cy,cx-62,cy+58,THEME.muted,4);
  atom(cx-62,cy-58,R1==='H'?14:24,R1==='H'?'#eceff1':R1==='Ar'?'#6d4c41':'#78909c',R1,R1==='H'?'#37474f':'#fff');
  const oxid=r.pos&&r.ti<2, dnp=r.pos&&r.ti===2;
  if(oxid&&b>0.5){ atom(cx-62,cy+58,18,'#e53935','O⁻'); } else atom(cx-62,cy+58,R2==='H'?14:24,R2==='H'?'#eceff1':'#78909c',R2,R2==='H'?'#37474f':'#fff');
  const Xn=dnp&&b>0.5; line(cx,cy-6,ox,cy-6,THEME.ink,5); line(cx,cy+6,ox,cy+6,THEME.vel,5);
  atom(cx,cy,22,'#37474f','C'); atom(ox,cy,22,Xn?'#3949ab':'#e53935',Xn?'N':'O');
  if(!Xn){ label(c,'δ+',cx,cy-40,THEME.gold,14); label(c,'δ−',ox,cy-40,THEME.gold,14); }
  else { line(ox,cy,ox+70,cy+40,THEME.muted,4); atom(ox+70,cy+40,18,'#3949ab','NH'); line(ox+70,cy+40,ox+140,cy+20,THEME.muted,4); atom(ox+140,cy+20,24,'#ef6c00','Ar');
    const wx=ox+30+120*b, wy=cy-80-40*b; atom(wx,wy,20,'#29b6f6','H₂O'); }
  let cap;
  if(r.ti===2){ if(!Xn){ const rx=cx+220-170*a, ry=cy+130-50*a; atom(rx,ry,26,'#ef6c00','Ar–N'); line(rx-22,ry-12,cx+10,cy+18,THEME.force,3,true); } cap=a<1?tx('c.attack'):tx('c.cond'); }
  else { // Ag⁺ or Cu²⁺ ions come in; with an aldehyde they are reduced and fall out
    const ion=r.ti===0?['#cfd8dc','Ag⁺','#9e9e9e','Ag']:['#1e88e5','Cu²⁺','#c62828','Cu₂O'];
    for(let k=0;k<2;k++){ const x0=450+k*60, y0=110+k*40, done=r.pos&&b>0.5;
      const x=done?420+k*56:r.pos?x0-(x0-250-k*40)*a:x0-90*Math.sin(Math.PI*clamp(T/0.6,0,1)), y=done?300:r.pos?y0+(cy+40+k*24-y0)*a:y0;
      atom(x,y,done?16:18,done?ion[2]:ion[0],done?ion[3]:ion[1],done?'#fff':'#0d1b2a'); }
    cap=r.pos?(b>0.5?tx('c.red'):tx('c.oxid')):tx('c.none'); }
  if(!r.pos) label(c,tx('c.none'),cx+60,cy+120,THEME.fric,16);
  label(c,cap,316,34,THEME.ink,16);
  label(c,tx(r.ald?(r.aro?'w.aroald':'w.ald'):'w.ketone')+' · '+r.f,316,360,THEME.vel,15);
  // right panel: the test tube
  const g2=t>=999?1:clamp((t%6)/4,0,1), tx0=747, ty0=70, tw=80, th=250, liq=[ 'rgba(236,239,241,0.35)','rgba(30,136,229,0.75)','rgba(255,193,7,0.7)'][r.ti];
  label(c,tx('c.t'+r.ti),787,40,THEME.ink,15);
  c.fillStyle=liq; c.beginPath(); c.moveTo(tx0+4,ty0+70); c.lineTo(tx0+4,ty0+th-40); c.arc(tx0+tw/2,ty0+th-40,tw/2-4,Math.PI,0,true); c.lineTo(tx0+tw-4,ty0+70); c.closePath(); c.fill();
  if(r.pos){ const amt=clamp(Math.sqrt(r.g)*14,8,60)*g2;
    if(r.ti===0){ const gr=c.createLinearGradient(tx0,0,tx0+tw,0); gr.addColorStop(0,'rgba(176,190,197,'+(0.95*g2)+')'); gr.addColorStop(0.5,'rgba(255,255,255,'+(0.5*g2)+')'); gr.addColorStop(1,'rgba(120,144,156,'+(0.95*g2)+')');
      c.fillStyle=gr; c.beginPath(); c.moveTo(tx0+2,ty0+60); c.lineTo(tx0+2,ty0+th-40); c.arc(tx0+tw/2,ty0+th-40,tw/2-2,Math.PI,0,true); c.lineTo(tx0+tw-2,ty0+60); c.closePath(); c.fill(); }
    else { c.fillStyle=r.ti===1?'#c62828':'#e65100'; c.beginPath(); c.arc(tx0+tw/2,ty0+th-40,tw/2-6,0,Math.PI); c.lineTo(tx0+6,ty0+th-40-amt*0.6); c.lineTo(tx0+tw-6,ty0+th-40-amt*0.6); c.closePath(); c.fill();
      for(let k=0;k<6;k++){ const y=ty0+80+((t*40+k*37)%(th-130)); c.globalAlpha=0.7*(1-g2*0.5); c.fillRect(tx0+12+(k*13)%56,y,4,4); c.globalAlpha=1; } } }
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(tx0,ty0); c.lineTo(tx0,ty0+th-40); c.arc(tx0+tw/2,ty0+th-40,tw/2,Math.PI,0,true); c.lineTo(tx0+tw,ty0); c.stroke();
  label(c,r.pos?fmt(r.g)+' g '+['Ag','Cu₂O',''][r.ti]:tx('c.none'),787,350,r.pos?THEME.gold:THEME.fric,16);
  // cards
  const cards=[[tx('v.c'),r.f],[tx('v.mol'),tx('u.mol',{n:fmt(r.mol)})],[tx('v.res'),tx(r.pos?'w.pos'+r.ti:'w.neg')],[tx('v.g'),fmt(r.g)+' g']];
  cards.forEach(([a2,b2],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,x+110,430,205); c.fillStyle=i===3?THEME.gold:i===2&&!r.pos?THEME.fric:THEME.ink; c.font='900 '+(i===2?19:24)+'px '+CF; c.fillText(b2,x+110,478,205); });
},
problems(p,r,ex){
  const s1=tx('s.n',{m:fmt(r.m),M:r.M,mol:fmt(r.mol)}), v={m:fmt(r.m),f:r.f,M:r.M,Mp:r.Mp};
  const cur=!r.pos?{from:true,q:tx('q1n',v),steps:[s1,tx(r.why)],ans:'0 g'}
    :r.ti===0?{from:true,q:tx('q1.0',v),steps:[s1,tx('s.ag',{mol:fmt(r.mol),p:fmt(r.pm),g:fmt(r.g)})],ans:fmt(r.g)+' g'}
    :{from:true,q:tx('q1.'+r.ti,v),steps:[s1,`${fmt(r.mol)} × ${r.Mp} = ${fmt(r.g)} g`],ans:fmt(r.g)+' g'};
  const m2=pick([0.22,0.44,0.88,1.1,2.2]), n2=m2/44;
  const q2={q:tx('q2',{m:m2}),steps:[tx('s.n',{m:m2,M:44,mol:fmt(n2)}),tx('s.ag',{mol:fmt(n2),p:fmt(2*n2),g:fmt(2*n2*108)})],ans:fmt(2*n2*108)+' g'};
  const m3=pick([0.29,0.58,1.16,2.9]), n3=m3/58;
  const q3={q:tx('q3',{m:m3}),steps:[tx('s.n',{m:m3,M:58,mol:fmt(n3)}),`${fmt(n3)} × 143 = ${fmt(n3*143)} g`],ans:fmt(n3*143)+' g'};
  const m4=pick([0.58,1.16,2.9,5.8]), n4=m4/58;
  const q4={q:tx('q4',{m:m4}),steps:[tx('s.n',{m:m4,M:58,mol:fmt(n4)}),'M = 58 + 198 − 18 = 238',`${fmt(n4)} × 238 = ${fmt(n4*238)} g`],ans:fmt(n4*238)+' g'};
  return [cur,q2,q3,q4].concat(xProb(p,r,ex));
},
parse(q,nums,setP,x){ const KW=x.KW;
  const cs=[['c0',0],['c4',4],['c3',3],['c2',2],['c1',1]]; for(const [k,i] of cs) if(x.has(q,KW[k])){ setP('c',CMP[i],tx('p.c')+': '+CMP[i]); break; }
  if(x.has(q,KW.tdnp)) setP('r',TST[2],tx('p.r')+': '+TST[2]); else if(x.has(q,KW.tfeh)) setP('r',TST[1],tx('p.r')+': '+TST[1]); else if(x.has(q,KW.ttol)) setP('r',TST[0],tx('p.r')+': '+TST[0]);
  nums.forEach(n=>{ const pre=x.raw[n.at-1]||' ';
    if(/[a-zऀ-೿,]/i.test(pre)||n.v<0){ if(!n.kind) n.kind='used'; return; }
    if(n.kind==='mass') setP('m',n.v*n.f*1000); else if(!n.kind&&(KW.gram||[]).some(w=>after(x,n).startsWith(w))){ setP('m',n.v); n.kind='used'; } else if(!n.kind&&/^\s*[,-]\s*\d/.test(x.raw.slice(n.at).replace(/^\d+/,''))) n.kind='used'; }); },
tests:[
  ["en","formalin preservative: 0.3 g of formaldehyde with Fehling's solution","formalin",{"c":"H₂C=O","r":"🟥 Cu²⁺","m":0.3}],
  ["en","nail polish remover acetone, a carbonyl compound: 5.8 g with 2,4-DNP","nail",{"c":"CH₃–CO–CH₃","r":"🟧 Ar–NH–NH₂","m":5.8}],
  ["en","vanilla flavour: 1.52 g of vanillin, an aromatic aldehyde, with 2,4-DNP","vanilla",{"c":"C₈H₈O₃","r":"🟧 Ar–NH–NH₂","m":1.52}],
  ["en","silver mirror test: 0.44 g of acetaldehyde with Tollens' reagent","mirror",{"c":"CH₃–CH=O","r":"🪞 [Ag(NH₃)₂]⁺","m":0.44}],
  ["en","Tollens' test on acetone from nail polish remover, aldehydes and ketones, 2.9 g","nail",{"c":"CH₃–CO–CH₃","r":"🪞 [Ag(NH₃)₂]⁺","m":2.9}],
  ["es","prueba del espejo de plata: 0.88 g de acetaldehído con reactivo de Tollens","mirror",{"c":"CH₃–CH=O","r":"🪞 [Ag(NH₃)₂]⁺","m":0.88}],
  ["es","formol conservante: 0.3 g de formaldehído con licor de Fehling","formalin",{"c":"H₂C=O","r":"🟥 Cu²⁺","m":0.3}],
  ["hi","रजत दर्पण परीक्षण: 0.88 ग्राम ऐसीटैल्डिहाइड, टॉलेन अभिकर्मक","mirror",{"c":"CH₃–CH=O","r":"🪞 [Ag(NH₃)₂]⁺","m":0.88}],
  ["te","నెయిల్ పాలిష్ రిమూవర్ ఎసిటోన్ కార్బొనిల్: 5.8 గ్రాములు, 2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్","nail",{"c":"CH₃–CO–CH₃","r":"🟧 Ar–NH–NH₂","m":5.8}],
  ["ta","வெனிலா மணம்: 1.52 கிராம் வெனிலின் ஆல்டிஹைடு, 2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீன்","vanilla",{"c":"C₈H₈O₃","r":"🟧 Ar–NH–NH₂","m":1.52}],
  ["kn","ಫಾರ್ಮಾಲಿನ್ ಸಂರಕ್ಷಕ: 0.6 ಗ್ರಾಂ ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್, ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣ","formalin",{"c":"H₂C=O","r":"🟥 Cu²⁺","m":0.6}]
],
i18n:addX({
 en:{
  "sw.n0":"methanal, or formaldehyde","sw.n1":"ethanal","sw.n2":"propanone, or acetone","sw.n3":"benzaldehyde","sw.n4":"vanillin","sw.s0":"methanal","sw.s1":"ethanal","sw.s2":"propanone","sw.s3":"benzaldehyde","sw.s4":"vanillin","sw.t0":"Tollens' reagent (silver ions)","sw.t1":"Fehling's solution (blue copper ions)","sw.t2":"2,4-DNP (an orange-making reagent)","sw.formalin":"Formalin, used to preserve specimens, is formaldehyde in water.","sw.nail":"Nail-polish remover is mostly acetone.","sw.vanilla":"Vanillin gives vanilla its smell.","sw.mirror":"A lab test can coat a tube with a mirror of silver.","sw.board":"Board: {m} g of {nm} ({f}), tested with {tn}.","sw.co":"Aldehydes and ketones both have a <b>C=O</b> group. An <b>aldehyde</b> also has an H on that carbon, so a gentle reagent can change it; a <b>ketone</b> has no such H.","sw.dnp":"2,4-DNP reacts with <b>every</b> C=O group and makes an orange solid, so it shows a C=O is there but not which kind.","sw.posT":"{Nm} is an aldehyde, so it turns the silver ions into shiny metal: a <b>silver mirror</b>.","sw.posF":"{Nm} is an aldehyde, so it turns the blue copper ions into a <b>red solid</b> (Cu₂O).","sw.ket":"{Nm} is a ketone, with no H on the C=O carbon: <b>no change</b>. That is how the test tells them apart.","sw.arom":"{Nm} is an aldehyde, but one on a benzene ring: these do <b>not</b> react with Fehling's solution, so there is no change.","sw.amt0":"Every {M} g of {s} gives 2 × 108 = 216 g of silver. So {m} g gives {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt1":"Every {M} g of {s} gives {per} g of red solid. So {m} g gives {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt2":"Every {M} g of {s} gives {per} g of orange solid (it gains the reagent, minus water). So {m} g gives {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.safeF":"Safety: formaldehyde is toxic; it is used only with gloves and good airflow.","sw.safeN":"Safety: acetone catches fire very easily.","sw.safeM":"Safety: a lab test, done with a teacher.","sw.tryT":"Try it: switch to Tollens' reagent and see which compounds still react.","sw.tryE":"Try it: switch between ethanal and propanone and compare the test tube.",
  "name":"Aldehydes & Ketones",
  "fsub":"the C=O (carbonyl) group: aldehydes R–C⁠HO are oxidised and give positive Tollens' and Fehling's tests; every carbonyl gives an orange precipitate with 2,4-DNP",
  "idea":"Aldehydes (R–C⁠HO) and ketones (R–CO–R′) both contain the carbonyl group C=O. Oxygen pulls the electrons, so the carbon is δ+ and nucleophiles attack it: nucleophilic addition. Aldehydes are more reactive than ketones because one side is only H (less crowding, more δ+ carbon). An aldehyde still has an H on the carbonyl carbon, so mild oxidising agents turn it into an acid: Tollens' reagent [Ag(NH₃)₂]⁺ gives a silver mirror, and Fehling's solution gives red Cu₂O (aliphatic aldehydes only). Ketones give neither. With 2,4-dinitrophenylhydrazine (2,4-DNP) every carbonyl compound adds and loses water, giving an orange precipitate.",
  "p.c":"carbonyl compound","p.r":"test reagent","p.m":"mass of compound",
  "ex.formalin":"🧫 Formalin preservative","ex.nail":"💅 Nail-polish remover (acetone)","ex.vanilla":"🍦 Vanilla flavour (vanillin)","ex.mirror":"🪞 Silver mirror test (lab)",
  "v.c":"compound","v.kind":"type","v.mol":"amount","v.res":"result","v.g":"precipitate",
  "u.mol":"{n} mol","w.ald":"aldehyde","w.aroald":"aromatic aldehyde","w.ketone":"ketone",
  "w.pos0":"silver mirror ✔","w.pos1":"red Cu₂O ✔","w.pos2":"orange precipitate ✔","w.neg":"no change ✘",
  "t1.0":"{m} g of {f} (M = {M} g/mol) is {mol} mol of –C⁠HO. Each aldehyde group reduces 2 Ag⁺ to silver: {p} mol of Ag = {g} g coats the glass as a mirror.",
  "t1.1":"{m} g of {f} is {mol} mol. Each –C⁠HO reduces 2 Cu²⁺ to Cu⁺, so {p} mol of red Cu₂O (M = 143 g/mol) forms: {g} g.",
  "t1.2":"{m} g of {f} is {mol} mol of C=O. Each adds one 2,4-DNP molecule and loses water: {g} g of orange hydrazone (M = {Mp} g/mol).",
  "t1n":"{m} g of {f} ({mol} mol) gives no precipitate with this reagent: the tube stays the same.",
  "t2":"The C=O bond is polar: C is δ+ and O is δ−, so nucleophiles attack the carbon. Aldehydes react faster than ketones: H instead of a second alkyl group means less crowding and a more δ+ carbon.",
  "t2.w.ket":"A ketone has no H on its carbonyl carbon, so mild oxidising agents like Tollens' and Fehling's reagents cannot oxidise it. This is how the tests tell aldehydes from ketones.",
  "t2.w.aro":"Aromatic aldehydes such as benzaldehyde and vanillin give a silver mirror with Tollens' reagent but do not reduce Fehling's solution.",
  "t3":"Ask: how can you tell an aldehyde from a ketone? (Tollens' reagent: an aldehyde is oxidised and silver coats the tube; a ketone does not react. Both give an orange precipitate with 2,4-DNP.)",
  "t4.formalin":"Formalin is about 37% formaldehyde in water. Museums and labs preserve specimens in it because it cross-links proteins. It is toxic, so it is used only with gloves and good ventilation.",
  "t4.nail":"Nail-polish remover is mostly acetone (propanone), the simplest ketone. It dissolves the polish film and evaporates fast; it is very flammable.",
  "t4.vanilla":"Vanillin, an aromatic aldehyde, gives vanilla its smell. Most vanilla flavour is made in factories; natural vanilla comes from cured orchid pods.",
  "t4.mirror":"The silver mirror test is a lab test: an aldehyde reduces Tollens' reagent and silver plates the clean glass. Mirrors were once silvered in a similar way.",
  "w.ket":"a ketone has no H on the carbonyl carbon, so it is not oxidised → no precipitate","w.aro":"aromatic aldehydes do not reduce Fehling's solution → no precipitate",
  "c.attack":"nucleophile attacks C","c.cond":"water leaves: C=N","c.oxid":"aldehyde is oxidised","c.red":"ions reduced","c.none":"no reaction",
  "c.t0":"Tollens' reagent","c.t1":"Fehling's solution","c.t2":"2,4-DNP",
  "q1.0":"On the board: {m} g of {f} (M = {M} g/mol) reacts fully with Tollens' reagent. What mass of silver (108 g/mol) is deposited?",
  "q1.1":"On the board: {m} g of {f} (M = {M} g/mol) reacts fully with Fehling's solution. What mass of Cu₂O (M = 143 g/mol) forms?",
  "q1.2":"On the board: {m} g of {f} (M = {M} g/mol) reacts fully with 2,4-DNP. What mass of hydrazone (M = {Mp} g/mol) forms?",
  "q1n":"On the board: {m} g of {f} (M = {M} g/mol) is tested with this reagent. What mass of precipitate forms, and why?",
  "s.n":"n = {m} ÷ {M} = {mol} mol","s.ag":"Ag: 2 × {mol} = {p} mol → {p} × 108 = {g} g",
  "q2":"{m} g of ethanal (CH₃–CH=O, M = 44 g/mol) is warmed with Tollens' reagent. What mass of silver is deposited?",
  "q3":"{m} g of propanal (M = 58 g/mol) reacts fully with Fehling's solution. What mass of red Cu₂O (143 g/mol) forms?",
  "q4":"{m} g of acetone (M = 58 g/mol) reacts with 2,4-DNP (M = 198 g/mol), losing one water. What mass of hydrazone forms?"
 },
 es:{
  "sw.n0":"metanal, o formaldehído","sw.n1":"etanal","sw.n2":"propanona, o acetona","sw.n3":"benzaldehído","sw.n4":"vainillina","sw.s0":"metanal","sw.s1":"etanal","sw.s2":"propanona","sw.s3":"benzaldehído","sw.s4":"vainillina","sw.t0":"el reactivo de Tollens (iones de plata)","sw.t1":"el licor de Fehling (iones de cobre azules)","sw.t2":"2,4-DNP (un reactivo que forma un sólido naranja)","sw.formalin":"El formol, que se usa para conservar muestras, es formaldehído en agua.","sw.nail":"El quitaesmalte es sobre todo acetona.","sw.vanilla":"La vainillina da a la vainilla su olor.","sw.mirror":"Una prueba de laboratorio puede cubrir un tubo con un espejo de plata.","sw.board":"En la pizarra: {m} g de {nm} ({f}), probado con {tn}.","sw.co":"Los aldehídos y las cetonas tienen un grupo <b>C=O</b>. Un <b>aldehído</b> tiene además un H en ese carbono, así que un reactivo suave puede cambiarlo; una <b>cetona</b> no tiene ese H.","sw.dnp":"El 2,4-DNP reacciona con <b>todo</b> grupo C=O y forma un sólido naranja, así que muestra que hay un C=O pero no de qué tipo.","sw.posT":"Es un aldehído ({Nm}), así que convierte los iones de plata en metal brillante: un <b>espejo de plata</b>.","sw.posF":"Es un aldehído ({Nm}), así que convierte los iones de cobre azules en un <b>sólido rojo</b> (Cu₂O).","sw.ket":"Es una cetona ({Nm}), sin H en el carbono del C=O: <b>no hay cambio</b>. Así distingue la prueba unos de otras.","sw.arom":"Es un aldehído ({Nm}), pero unido a un anillo de benceno: estos <b>no</b> reaccionan con el licor de Fehling, así que no hay cambio.","sw.amt0":"Cada {M} g de {s} dan 2 × 108 = 216 g de plata. Así que {m} g dan {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt1":"Cada {M} g de {s} dan {per} g de sólido rojo. Así que {m} g dan {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt2":"Cada {M} g de {s} dan {per} g de sólido naranja (gana el reactivo y pierde agua). Así que {m} g dan {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.safeF":"Seguridad: el formaldehído es tóxico; solo se usa con guantes y buena ventilación.","sw.safeN":"Seguridad: la acetona arde con muchísima facilidad.","sw.safeM":"Seguridad: es una prueba de laboratorio, hecha con un profesor.","sw.tryT":"Pruébalo: cambia al reactivo de Tollens y mira qué compuestos siguen reaccionando.","sw.tryE":"Pruébalo: cambia entre etanal y propanona y compara el tubo de ensayo.",
  "name":"Aldehídos y cetonas",
  "fsub":"el grupo C=O (carbonilo): los aldehídos R–C⁠HO se oxidan y dan positivas las pruebas de Tollens y Fehling; todo carbonilo da un precipitado naranja con 2,4-DNP",
  "idea":"Los aldehídos (R–C⁠HO) y las cetonas (R–CO–R′) tienen el grupo carbonilo C=O. El oxígeno atrae los electrones, así que el carbono es δ+ y los nucleófilos lo atacan: adición nucleófila. Los aldehídos son más reactivos que las cetonas porque un lado es solo H (menos impedimento, carbono más δ+). Un aldehído aún tiene un H en el carbono del carbonilo, así que los oxidantes suaves lo convierten en ácido: el reactivo de Tollens [Ag(NH₃)₂]⁺ forma un espejo de plata y el licor de Fehling da Cu₂O rojo (solo aldehídos alifáticos). Las cetonas no dan ninguna. Con 2,4-dinitrofenilhidrazina (2,4-DNP) todo compuesto carbonílico se suma y pierde agua, y aparece un precipitado naranja.",
  "p.c":"compuesto carbonílico","p.r":"reactivo de prueba","p.m":"masa del compuesto",
  "ex.formalin":"🧫 Formol conservante","ex.nail":"💅 Quitaesmalte (acetona)","ex.vanilla":"🍦 Sabor a vainilla (vainillina)","ex.mirror":"🪞 Espejo de plata (laboratorio)",
  "v.c":"compuesto","v.kind":"tipo","v.mol":"cantidad","v.res":"resultado","v.g":"precipitado",
  "u.mol":"{n} moles","w.ald":"aldehído","w.aroald":"aldehído aromático","w.ketone":"cetona",
  "w.pos0":"espejo de plata ✔","w.pos1":"Cu₂O rojo ✔","w.pos2":"precipitado naranja ✔","w.neg":"sin cambio ✘",
  "t1.0":"{m} g de {f} (M = {M} g/mol) son {mol} moles de –C⁠HO. Cada grupo aldehído reduce 2 Ag⁺ a plata: {p} moles de Ag = {g} g recubren el vidrio como un espejo.",
  "t1.1":"{m} g de {f} son {mol} moles. Cada –C⁠HO reduce 2 Cu²⁺ a Cu⁺, así que se forman {p} moles de Cu₂O rojo (M = 143 g/mol): {g} g.",
  "t1.2":"{m} g de {f} son {mol} moles de C=O. Cada uno suma una molécula de 2,4-DNP y pierde agua: {g} g de hidrazona naranja (M = {Mp} g/mol).",
  "t1n":"{m} g de {f} ({mol} moles) no dan precipitado con este reactivo: el tubo no cambia.",
  "t2":"El enlace C=O es polar: el C es δ+ y el O δ−, así que los nucleófilos atacan al carbono. Los aldehídos reaccionan más rápido que las cetonas: un H en lugar de otro grupo alquilo deja más espacio y un carbono más δ+.",
  "t2.w.ket":"Una cetona no tiene H en el carbono del carbonilo, así que los oxidantes suaves como los reactivos de Tollens y Fehling no la oxidan. Así distinguen las pruebas aldehídos de cetonas.",
  "t2.w.aro":"Los aldehídos aromáticos como el benzaldehído y la vainillina dan espejo de plata con Tollens, pero no reducen el licor de Fehling.",
  "t3":"Pregunta: ¿cómo distinguir un aldehído de una cetona? (Reactivo de Tollens: el aldehído se oxida y la plata recubre el tubo; la cetona no reacciona. Los dos dan un precipitado naranja con 2,4-DNP.)",
  "t4.formalin":"El formol es formaldehído al 37 % en agua aproximadamente. Museos y laboratorios conservan muestras en él porque entrecruza las proteínas. Es tóxico: se usa solo con guantes y buena ventilación.",
  "t4.nail":"El quitaesmalte es sobre todo acetona (propanona), la cetona más sencilla. Disuelve la película del esmalte y se evapora rápido; es muy inflamable.",
  "t4.vanilla":"La vainillina, un aldehído aromático, da el olor a vainilla. Casi todo el sabor a vainilla se fabrica en industrias; la vainilla natural viene de vainas curadas de una orquídea.",
  "t4.mirror":"La prueba del espejo de plata es de laboratorio: un aldehído reduce el reactivo de Tollens y la plata recubre el vidrio limpio. Antes los espejos se plateaban de forma parecida.",
  "w.ket":"una cetona no tiene H en el carbono del carbonilo, así que no se oxida → sin precipitado","w.aro":"los aldehídos aromáticos no reducen el licor de Fehling → sin precipitado",
  "c.attack":"el nucleófilo ataca al C","c.cond":"sale agua: C=N","c.oxid":"el aldehído se oxida","c.red":"iones reducidos","c.none":"no reacciona",
  "c.t0":"reactivo de Tollens","c.t1":"licor de Fehling","c.t2":"2,4-DNP",
  "q1.0":"En la pizarra: {m} g de {f} (M = {M} g/mol) reaccionan por completo con el reactivo de Tollens. ¿Qué masa de plata (108 g/mol) se deposita?",
  "q1.1":"En la pizarra: {m} g de {f} (M = {M} g/mol) reaccionan por completo con el licor de Fehling. ¿Qué masa de Cu₂O (M = 143 g/mol) se forma?",
  "q1.2":"En la pizarra: {m} g de {f} (M = {M} g/mol) reaccionan por completo con 2,4-DNP. ¿Qué masa de hidrazona (M = {Mp} g/mol) se forma?",
  "q1n":"En la pizarra: {m} g de {f} (M = {M} g/mol) se prueban con este reactivo. ¿Qué masa de precipitado se forma y por qué?",
  "s.n":"n = {m} ÷ {M} = {mol} moles","s.ag":"Ag: 2 × {mol} = {p} moles → {p} × 108 = {g} g",
  "q2":"Se calientan {m} g de etanal (CH₃–CH=O, M = 44 g/mol) con reactivo de Tollens. ¿Qué masa de plata se deposita?",
  "q3":"{m} g de propanal (M = 58 g/mol) reaccionan por completo con licor de Fehling. ¿Qué masa de Cu₂O rojo (143 g/mol) se forma?",
  "q4":"{m} g de acetona (M = 58 g/mol) reaccionan con 2,4-DNP (M = 198 g/mol) y pierden una molécula de agua. ¿Qué masa de hidrazona se forma?"
 },
 hi:{
  "sw.n0":"मेथेनैल, यानी फ़ॉर्मेल्डिहाइड","sw.n1":"एथेनैल","sw.n2":"प्रोपेनोन, यानी ऐसीटोन","sw.n3":"बेंज़ैल्डिहाइड","sw.n4":"वैनिलिन","sw.s0":"मेथेनैल","sw.s1":"एथेनैल","sw.s2":"प्रोपेनोन","sw.s3":"बेंज़ैल्डिहाइड","sw.s4":"वैनिलिन","sw.t0":"टॉलेन अभिकर्मक (चाँदी के आयन)","sw.t1":"फेलिंग विलयन (नीले कॉपर आयन)","sw.t2":"2,4-DNP (नारंगी ठोस बनाने वाला अभिकर्मक)","sw.formalin":"नमूनों को सुरक्षित रखने वाला फ़ॉर्मेलिन पानी में घुला फ़ॉर्मेल्डिहाइड है।","sw.nail":"नेल-पॉलिश रिमूवर में ज़्यादातर ऐसीटोन होता है।","sw.vanilla":"वैनिलिन से वनीला की ख़ुशबू आती है।","sw.mirror":"प्रयोगशाला का एक परीक्षण नली पर चाँदी का दर्पण चढ़ा सकता है।","sw.board":"बोर्ड पर: {nm} ({f}), {m} g। परीक्षण अभिकर्मक: {tn}।","sw.co":"ऐल्डिहाइड और कीटोन दोनों में <b>C=O</b> समूह होता है। <b>ऐल्डिहाइड</b> में उस कार्बन पर एक H भी होता है, इसलिए हल्का अभिकर्मक उसे बदल सकता है; <b>कीटोन</b> में ऐसा H नहीं होता।","sw.dnp":"2,4-DNP <b>हर</b> C=O समूह से अभिक्रिया करके नारंगी ठोस बनाता है, इसलिए यह बताता है कि C=O है, पर किस प्रकार का, यह नहीं।","sw.posT":"{Nm} एक ऐल्डिहाइड है, इसलिए यह चाँदी के आयनों को चमकदार धातु में बदल देता है: <b>रजत दर्पण</b>।","sw.posF":"{Nm} एक ऐल्डिहाइड है, इसलिए यह नीले कॉपर आयनों को <b>लाल ठोस</b> (Cu₂O) में बदल देता है।","sw.ket":"{Nm} एक कीटोन है, C=O कार्बन पर कोई H नहीं: <b>कोई बदलाव नहीं</b>। इसी से परीक्षण दोनों को अलग पहचानता है।","sw.arom":"{Nm} एक ऐल्डिहाइड है, पर बेंज़ीन वलय पर लगा हुआ: ये फेलिंग विलयन से अभिक्रिया <b>नहीं</b> करते, इसलिए कोई बदलाव नहीं।","sw.amt0":"{s} के हर {M} g से 2 × 108 = 216 g चाँदी मिलती है। इसलिए {m} g से {m} × {per} ÷ {M} {e} <b>{g} g</b> मिलती है।","sw.amt1":"{s} के हर {M} g से {per} g लाल ठोस मिलता है। इसलिए {m} g से {m} × {per} ÷ {M} {e} <b>{g} g</b> मिलता है।","sw.amt2":"{s} के हर {M} g से {per} g नारंगी ठोस मिलता है (अभिकर्मक जुड़ता है, पानी निकलता है)। इसलिए {m} g से {m} × {per} ÷ {M} {e} <b>{g} g</b> मिलता है।","sw.safeF":"सुरक्षा: फ़ॉर्मेल्डिहाइड ज़हरीला है; इसे केवल दस्तानों और अच्छे हवादार स्थान में इस्तेमाल करते हैं।","sw.safeN":"सुरक्षा: ऐसीटोन बहुत आसानी से आग पकड़ता है।","sw.safeM":"सुरक्षा: यह प्रयोगशाला का परीक्षण है, शिक्षक के साथ किया जाता है।","sw.tryT":"करके देखें: टॉलेन अभिकर्मक पर बदलें और देखें कि कौन से यौगिक अब भी अभिक्रिया करते हैं।","sw.tryE":"करके देखें: एथेनैल और प्रोपेनोन के बीच बदलें और परखनली की तुलना करें।",
  "name":"ऐल्डिहाइड और कीटोन",
  "fsub":"C=O (कार्बोनिल) समूह: ऐल्डिहाइड R–C⁠HO ऑक्सीकृत होकर टॉलेन और फेलिंग परीक्षण देते हैं; हर कार्बोनिल 2,4-डाइनाइट्रोफ़ेनिलहाइड्रेज़ीन से नारंगी अवक्षेप देता है",
  "idea":"ऐल्डिहाइड (R–C⁠HO) और कीटोन (R–CO–R′) दोनों में कार्बोनिल समूह C=O होता है। ऑक्सीजन इलेक्ट्रॉन खींचती है, इसलिए कार्बन δ+ है और नाभिकरागी उस पर आक्रमण करते हैं: नाभिकरागी योगज अभिक्रिया। ऐल्डिहाइड कीटोन से अधिक क्रियाशील हैं क्योंकि एक ओर केवल H है (कम भीड़, अधिक δ+ कार्बन)। ऐल्डिहाइड के कार्बोनिल कार्बन पर H बचा रहता है, इसलिए हल्के ऑक्सीकारक उसे अम्ल बना देते हैं: टॉलेन अभिकर्मक [Ag(NH₃)₂]⁺ रजत दर्पण देता है और फेलिंग विलयन लाल Cu₂O (केवल ऐलिफ़ैटिक ऐल्डिहाइड)। कीटोन दोनों में से कुछ नहीं देते। 2,4-डाइनाइट्रोफ़ेनिलहाइड्रेज़ीन के साथ हर कार्बोनिल यौगिक जुड़कर जल खोता है और नारंगी अवक्षेप बनता है।",
  "p.c":"कार्बोनिल यौगिक","p.r":"परीक्षण अभिकर्मक","p.m":"यौगिक का द्रव्यमान",
  "ex.formalin":"🧫 फ़ॉर्मेलिन परिरक्षक","ex.nail":"💅 नेल-पॉलिश रिमूवर (ऐसीटोन)","ex.vanilla":"🍦 वनीला सुगंध (वैनिलिन)","ex.mirror":"🪞 रजत दर्पण परीक्षण (प्रयोगशाला)",
  "v.c":"यौगिक","v.kind":"प्रकार","v.mol":"मात्रा","v.res":"परिणाम","v.g":"अवक्षेप",
  "u.mol":"{n} मोल","w.ald":"ऐल्डिहाइड","w.aroald":"ऐरोमैटिक ऐल्डिहाइड","w.ketone":"कीटोन",
  "w.pos0":"रजत दर्पण ✔","w.pos1":"लाल Cu₂O ✔","w.pos2":"नारंगी अवक्षेप ✔","w.neg":"कोई परिवर्तन नहीं ✘",
  "t1.0":"{m} g {f} (M = {M} ग्राम/मोल) = {mol} मोल –C⁠HO। हर ऐल्डिहाइड समूह 2 Ag⁺ को चाँदी में अपचयित करता है: {p} मोल Ag = {g} g काँच पर दर्पण बनाती है।",
  "t1.1":"{m} g {f} = {mol} मोल। हर –C⁠HO 2 Cu²⁺ को Cu⁺ में अपचयित करता है, इसलिए {p} मोल लाल Cu₂O (M = 143 ग्राम/मोल) बनता है: {g} g।",
  "t1.2":"{m} g {f} = {mol} मोल C=O। हर एक 2,4-डाइनाइट्रोफ़ेनिलहाइड्रेज़ीन का एक अणु जोड़कर जल खोता है: {g} g नारंगी हाइड्रेज़ोन (M = {Mp} ग्राम/मोल)।",
  "t1n":"{m} g {f} ({mol} मोल) इस अभिकर्मक से कोई अवक्षेप नहीं देता: परखनली वैसी ही रहती है।",
  "t2":"C=O आबंध ध्रुवीय है: C δ+ और O δ− है, इसलिए नाभिकरागी कार्बन पर आक्रमण करते हैं। ऐल्डिहाइड कीटोन से तेज़ अभिक्रिया करते हैं: दूसरे ऐल्किल समूह की जगह H होने से कम भीड़ और अधिक δ+ कार्बन।",
  "t2.w.ket":"कीटोन के कार्बोनिल कार्बन पर H नहीं होता, इसलिए टॉलेन और फेलिंग जैसे हल्के ऑक्सीकारक उसे ऑक्सीकृत नहीं कर पाते। इसी से ये परीक्षण ऐल्डिहाइड और कीटोन में भेद करते हैं।",
  "t2.w.aro":"बेंज़ैल्डिहाइड और वैनिलिन जैसे ऐरोमैटिक ऐल्डिहाइड टॉलेन से रजत दर्पण देते हैं, पर फेलिंग विलयन को अपचयित नहीं करते।",
  "t3":"पूछिए: ऐल्डिहाइड और कीटोन में भेद कैसे करें? (टॉलेन अभिकर्मक: ऐल्डिहाइड ऑक्सीकृत होता है और परखनली पर चाँदी चढ़ जाती है; कीटोन अभिक्रिया नहीं करता। 2,4-डाइनाइट्रोफ़ेनिलहाइड्रेज़ीन से दोनों नारंगी अवक्षेप देते हैं।)",
  "t4.formalin":"फ़ॉर्मेलिन जल में लगभग 37% फ़ॉर्मैल्डिहाइड है। संग्रहालय और प्रयोगशालाएँ इसमें नमूने सुरक्षित रखती हैं क्योंकि यह प्रोटीनों को आपस में जोड़ देता है। यह विषैला है, इसलिए केवल दस्ताने और अच्छे संवातन के साथ प्रयोग होता है।",
  "t4.nail":"नेल-पॉलिश रिमूवर मुख्यतः ऐसीटोन (प्रोपेनोन) है, सबसे सरल कीटोन। यह पॉलिश की परत घोल देता है और जल्दी वाष्पित होता है; यह अत्यंत ज्वलनशील है।",
  "t4.vanilla":"वैनिलिन, एक ऐरोमैटिक ऐल्डिहाइड, वनीला की सुगंध देता है। अधिकतर वनीला सुगंध कारखानों में बनती है; प्राकृतिक वनीला एक ऑर्किड की सुखाई फलियों से आती है।",
  "t4.mirror":"रजत दर्पण परीक्षण प्रयोगशाला का परीक्षण है: ऐल्डिहाइड टॉलेन अभिकर्मक को अपचयित करता है और साफ़ काँच पर चाँदी चढ़ जाती है। पुराने दर्पण भी कुछ इसी तरह बनते थे।",
  "w.ket":"कीटोन के कार्बोनिल कार्बन पर H नहीं, इसलिए ऑक्सीकरण नहीं → कोई अवक्षेप नहीं","w.aro":"ऐरोमैटिक ऐल्डिहाइड फेलिंग विलयन को अपचयित नहीं करते → कोई अवक्षेप नहीं",
  "c.attack":"नाभिकरागी C पर","c.cond":"जल निकला: C=N","c.oxid":"ऐल्डिहाइड ऑक्सीकृत","c.red":"आयन अपचयित","c.none":"कोई अभिक्रिया नहीं",
  "c.t0":"टॉलेन अभिकर्मक","c.t1":"फेलिंग विलयन","c.t2":"2,4-डाइनाइट्रोफ़ेनिलहाइड्रेज़ीन",
  "q1.0":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) टॉलेन अभिकर्मक से पूरी अभिक्रिया करता है। कितनी चाँदी (108 ग्राम/मोल) जमा होगी?",
  "q1.1":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) फेलिंग विलयन से पूरी अभिक्रिया करता है। कितना Cu₂O (M = 143 ग्राम/मोल) बनेगा?",
  "q1.2":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) 2,4-डाइनाइट्रोफ़ेनिलहाइड्रेज़ीन से पूरी अभिक्रिया करता है। कितना हाइड्रेज़ोन (M = {Mp} ग्राम/मोल) बनेगा?",
  "q1n":"बोर्ड पर: {m} g {f} (M = {M} ग्राम/मोल) का इस अभिकर्मक से परीक्षण होता है। कितना अवक्षेप बनेगा, और क्यों?",
  "s.n":"n = {m} ÷ {M} = {mol} मोल","s.ag":"Ag: 2 × {mol} = {p} मोल → {p} × 108 = {g} g",
  "q2":"{m} g एथेनैल (CH₃–CH=O, M = 44 ग्राम/मोल) को टॉलेन अभिकर्मक के साथ गरम किया गया। कितनी चाँदी जमा होगी?",
  "q3":"{m} g प्रोपेनैल (M = 58 ग्राम/मोल) फेलिंग विलयन से पूरी अभिक्रिया करता है। कितना लाल Cu₂O (143 ग्राम/मोल) बनेगा?",
  "q4":"{m} g ऐसीटोन (M = 58 ग्राम/मोल) 2,4-डाइनाइट्रोफ़ेनिलहाइड्रेज़ीन (M = 198 ग्राम/मोल) से अभिक्रिया कर एक जल अणु खोता है। कितना हाइड्रेज़ोन बनेगा?"
 },
 te:{
  "sw.n0":"మిథనేల్ (ఫార్మాల్డిహైడ్)","sw.n1":"ఇథనేల్","sw.n2":"ప్రొపనోన్ (ఎసిటోన్)","sw.n3":"బెంజాల్డిహైడ్","sw.n4":"వెనిలిన్","sw.s0":"మిథనేల్","sw.s1":"ఇథనేల్","sw.s2":"ప్రొపనోన్","sw.s3":"బెంజాల్డిహైడ్","sw.s4":"వెనిలిన్","sw.t0":"టోలెన్ కారకం (వెండి అయాన్లు)","sw.t1":"ఫెహ్లింగ్ ద్రావణం (నీలి రాగి అయాన్లు)","sw.t2":"2,4-DNP (నారింజ ఘనం ఇచ్చే కారకం)","sw.formalin":"నమూనాలను భద్రపరిచే ఫార్మాలిన్ అంటే నీటిలో ఫార్మాల్డిహైడ్.","sw.nail":"నెయిల్ పాలిష్ రిమూవర్ ఎక్కువగా ఎసిటోన్.","sw.vanilla":"వెనిలాకు వాసన ఇచ్చేది వెనిలిన్.","sw.mirror":"ప్రయోగశాల పరీక్ష ఒకటి పరీక్షనాళికకు వెండి దర్పణం పూత వేయగలదు.","sw.board":"బోర్డు: {nm} ({f}), {m} g. పరీక్ష కారకం: {tn}.","sw.co":"ఆల్డిహైడ్‌లు, కీటోన్‌లు రెండింటిలోనూ <b>C=O</b> సమూహం ఉంటుంది. <b>ఆల్డిహైడ్</b>‌లో ఆ కార్బన్‌పై ఒక H కూడా ఉంటుంది, కాబట్టి తేలికపాటి కారకం దాన్ని మార్చగలదు; <b>కీటోన్</b>‌లో అలాంటి H ఉండదు.","sw.dnp":"2,4-DNP <b>ప్రతి</b> C=O సమూహంతో చర్య జరిపి నారింజ ఘనాన్ని ఇస్తుంది, కాబట్టి C=O ఉందని చూపిస్తుంది కానీ ఏ రకమో చెప్పదు.","sw.posT":"{Nm}: ఇది ఆల్డిహైడ్, కాబట్టి వెండి అయాన్లను మెరిసే లోహంగా మారుస్తుంది: <b>వెండి దర్పణం</b>.","sw.posF":"{Nm}: ఇది ఆల్డిహైడ్, కాబట్టి నీలి రాగి అయాన్లను <b>ఎరుపు ఘనం</b> (Cu₂O) గా మారుస్తుంది.","sw.ket":"{Nm}: ఇది కీటోన్, C=O కార్బన్‌పై H లేదు: <b>మార్పు లేదు</b>. పరీక్ష వీటిని ఇలాగే వేరు చేస్తుంది.","sw.arom":"{Nm}: ఇది ఆల్డిహైడ్, కానీ బెంజీన్ వలయానికి అతుక్కున్నది: ఇవి ఫెహ్లింగ్ ద్రావణంతో చర్య జరపవు, కాబట్టి మార్పు <b>లేదు</b>.","sw.amt0":"{s}: ప్రతి {M} g నుంచి 2 × 108 = 216 g వెండి వస్తుంది. కాబట్టి {m} g నుంచి {m} × {per} ÷ {M} {e} <b>{g} g</b> వస్తుంది.","sw.amt1":"{s}: ప్రతి {M} g నుంచి {per} g ఎరుపు ఘనం వస్తుంది. కాబట్టి {m} g నుంచి {m} × {per} ÷ {M} {e} <b>{g} g</b> వస్తుంది.","sw.amt2":"{s}: ప్రతి {M} g నుంచి {per} g నారింజ ఘనం వస్తుంది (కారకం కలుస్తుంది, నీరు పోతుంది). కాబట్టి {m} g నుంచి {m} × {per} ÷ {M} {e} <b>{g} g</b> వస్తుంది.","sw.safeF":"భద్రత: ఫార్మాల్డిహైడ్ విషపూరితం; చేతి తొడుగులు, మంచి గాలి ప్రసరణతో మాత్రమే వాడతారు.","sw.safeN":"భద్రత: ఎసిటోన్ చాలా సులభంగా మంట అంటుకుంటుంది.","sw.safeM":"భద్రత: ఇది ప్రయోగశాల పరీక్ష, ఉపాధ్యాయుడితో కలిసి చేస్తారు.","sw.tryT":"ప్రయత్నించండి: టోలెన్ కారకానికి మార్చి, ఏ సమ్మేళనాలు ఇంకా చర్య జరుపుతాయో చూడండి.","sw.tryE":"ప్రయత్నించండి: ఇథనేల్, ప్రొపనోన్ మధ్య మార్చి పరీక్షనాళికను పోల్చండి.",
  "name":"ఆల్డిహైడ్‌లు, కీటోన్‌లు",
  "fsub":"C=O (కార్బొనిల్) సమూహం: ఆల్డిహైడ్‌లు R–C⁠HO ఆక్సీకరణం చెంది టోలెన్, ఫెహ్లింగ్ పరీక్షలు ఇస్తాయి; ప్రతి కార్బొనిల్ 2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్‌తో నారింజ అవక్షేపం ఇస్తుంది",
  "idea":"ఆల్డిహైడ్‌లు (R–C⁠HO), కీటోన్‌లు (R–CO–R′) రెండింటిలోనూ కార్బొనిల్ సమూహం C=O ఉంటుంది. ఆక్సిజన్ ఎలక్ట్రాన్లను లాగుతుంది, కాబట్టి కార్బన్ δ+, కేంద్రకాభిలాషులు దానిపై దాడి చేస్తాయి: కేంద్రకాభిలాషి సంకలనం. ఒక వైపు H మాత్రమే ఉండటం వల్ల (తక్కువ రద్దీ, ఎక్కువ δ+ కార్బన్) ఆల్డిహైడ్‌లు కీటోన్‌ల కంటే చురుకైనవి. ఆల్డిహైడ్ కార్బొనిల్ కార్బన్‌పై H ఉంటుంది, కాబట్టి తేలికపాటి ఆక్సీకరణులు దాన్ని ఆమ్లంగా మారుస్తాయి: టోలెన్ కారకం [Ag(NH₃)₂]⁺ వెండి దర్పణం ఇస్తుంది, ఫెహ్లింగ్ ద్రావణం ఎరుపు Cu₂O ఇస్తుంది (ఎలిఫాటిక్ ఆల్డిహైడ్‌లు మాత్రమే). కీటోన్‌లు రెండూ ఇవ్వవు. 2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్‌తో ప్రతి కార్బొనిల్ సమ్మేళనం కలిసి నీటిని కోల్పోయి నారింజ అవక్షేపం ఇస్తుంది.",
  "p.c":"కార్బొనిల్ సమ్మేళనం","p.r":"పరీక్ష కారకం","p.m":"సమ్మేళనం ద్రవ్యరాశి",
  "ex.formalin":"🧫 ఫార్మలిన్ సంరక్షకం","ex.nail":"💅 నెయిల్ పాలిష్ రిమూవర్ (ఎసిటోన్)","ex.vanilla":"🍦 వెనిల్లా సువాసన (వెనిలిన్)","ex.mirror":"🪞 వెండి దర్పణ పరీక్ష (ప్రయోగశాల)",
  "v.c":"సమ్మేళనం","v.kind":"రకం","v.mol":"పరిమాణం","v.res":"ఫలితం","v.g":"అవక్షేపం",
  "u.mol":"{n} మోల్","w.ald":"ఆల్డిహైడ్","w.aroald":"ఆరోమాటిక్ ఆల్డిహైడ్","w.ketone":"కీటోన్",
  "w.pos0":"వెండి దర్పణం ✔","w.pos1":"ఎరుపు Cu₂O ✔","w.pos2":"నారింజ అవక్షేపం ✔","w.neg":"మార్పు లేదు ✘",
  "t1.0":"{m} g {f} (M = {M} గ్రా/మోల్) = {mol} మోల్ –C⁠HO. ప్రతి ఆల్డిహైడ్ సమూహం 2 Ag⁺ ను వెండిగా క్షయకరణం చేస్తుంది: {p} మోల్ Ag = {g} g గాజుపై దర్పణంగా పేరుకుంటుంది.",
  "t1.1":"{m} g {f} = {mol} మోల్. ప్రతి –C⁠HO 2 Cu²⁺ ను Cu⁺ గా క్షయకరణం చేస్తుంది, కాబట్టి {p} మోల్ ఎరుపు Cu₂O (M = 143 గ్రా/మోల్) ఏర్పడుతుంది: {g} g.",
  "t1.2":"{m} g {f} = {mol} మోల్ C=O. ప్రతిదీ ఒక 2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్ అణువును కలుపుకుని నీటిని కోల్పోతుంది: {g} g నారింజ హైడ్రజోన్ (M = {Mp} గ్రా/మోల్).",
  "t1n":"{m} g {f} ({mol} మోల్) ఈ కారకంతో అవక్షేపం ఇవ్వదు: పరీక్ష నాళిక మారదు.",
  "t2":"C=O బంధం ధ్రువీయం: C δ+, O δ−, కాబట్టి కేంద్రకాభిలాషులు కార్బన్‌పై దాడి చేస్తాయి. రెండో ఆల్కైల్ సమూహానికి బదులు H ఉండటం వల్ల తక్కువ రద్దీ, ఎక్కువ δ+ కార్బన్: ఆల్డిహైడ్‌లు కీటోన్‌ల కంటే వేగంగా చర్య జరుపుతాయి.",
  "t2.w.ket":"కీటోన్ కార్బొనిల్ కార్బన్‌పై H ఉండదు, కాబట్టి టోలెన్, ఫెహ్లింగ్ లాంటి తేలికపాటి ఆక్సీకరణులు దాన్ని ఆక్సీకరించలేవు. ఈ పరీక్షలు ఆల్డిహైడ్‌లను కీటోన్‌ల నుంచి ఇలాగే వేరు చేస్తాయి.",
  "t2.w.aro":"బెంజాల్డిహైడ్, వెనిలిన్ లాంటి ఆరోమాటిక్ ఆల్డిహైడ్‌లు టోలెన్‌తో వెండి దర్పణం ఇస్తాయి, కానీ ఫెహ్లింగ్ ద్రావణాన్ని క్షయకరించవు.",
  "t3":"అడగండి: ఆల్డిహైడ్‌ను కీటోన్ నుంచి ఎలా వేరు చేస్తారు? (టోలెన్ కారకం: ఆల్డిహైడ్ ఆక్సీకరణం చెంది నాళికపై వెండి పేరుకుంటుంది; కీటోన్ చర్య జరపదు. 2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్‌తో రెండూ నారింజ అవక్షేపం ఇస్తాయి.)",
  "t4.formalin":"ఫార్మలిన్ నీటిలో సుమారు 37% ఫార్మాల్డిహైడ్. ప్రోటీన్‌లను అడ్డంగా బంధిస్తుంది కాబట్టి సంగ్రహాలయాలు, ప్రయోగశాలలు నమూనాలను దానిలో భద్రపరుస్తాయి. ఇది విషపూరితం, చేతి తొడుగులు, మంచి గాలి ప్రసరణతోనే వాడతారు.",
  "t4.nail":"నెయిల్ పాలిష్ రిమూవర్ ముఖ్యంగా ఎసిటోన్ (ప్రొపనోన్), అతి సరళ కీటోన్. ఇది పాలిష్ పొరను కరిగించి త్వరగా ఆవిరవుతుంది; చాలా సులభంగా మండుతుంది.",
  "t4.vanilla":"వెనిలిన్ అనే ఆరోమాటిక్ ఆల్డిహైడ్ వెనిల్లాకు సువాసన ఇస్తుంది. చాలా వెనిల్లా సువాసన కర్మాగారాల్లో తయారవుతుంది; సహజ వెనిల్లా ఒక ఆర్కిడ్ ఎండబెట్టిన కాయల నుంచి వస్తుంది.",
  "t4.mirror":"వెండి దర్పణ పరీక్ష ప్రయోగశాల పరీక్ష: ఆల్డిహైడ్ టోలెన్ కారకాన్ని క్షయకరించగా శుభ్రమైన గాజుపై వెండి పూత ఏర్పడుతుంది. పాత అద్దాలకూ ఇలాగే వెండి పూసేవారు.",
  "w.ket":"కీటోన్ కార్బొనిల్ కార్బన్‌పై H లేదు, కాబట్టి ఆక్సీకరణం లేదు → అవక్షేపం లేదు","w.aro":"ఆరోమాటిక్ ఆల్డిహైడ్‌లు ఫెహ్లింగ్ ద్రావణాన్ని క్షయకరించవు → అవక్షేపం లేదు",
  "c.attack":"కేంద్రకాభిలాషి C పై","c.cond":"నీరు వెళ్లింది: C=N","c.oxid":"ఆల్డిహైడ్ ఆక్సీకరణం","c.red":"అయాన్లు క్షయకరణం","c.none":"చర్య లేదు",
  "c.t0":"టోలెన్ కారకం","c.t1":"ఫెహ్లింగ్ ద్రావణం","c.t2":"2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్",
  "q1.0":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) టోలెన్ కారకంతో పూర్తిగా చర్య జరుపుతుంది. ఎంత వెండి (108 గ్రా/మోల్) పేరుకుంటుంది?",
  "q1.1":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) ఫెహ్లింగ్ ద్రావణంతో పూర్తిగా చర్య జరుపుతుంది. ఎంత Cu₂O (M = 143 గ్రా/మోల్) ఏర్పడుతుంది?",
  "q1.2":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) 2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్‌తో పూర్తిగా చర్య జరుపుతుంది. ఎంత హైడ్రజోన్ (M = {Mp} గ్రా/మోల్) ఏర్పడుతుంది?",
  "q1n":"బోర్డుపై: {m} g {f} (M = {M} గ్రా/మోల్) ను ఈ కారకంతో పరీక్షిస్తారు. ఎంత అవక్షేపం ఏర్పడుతుంది, ఎందుకు?",
  "s.n":"n = {m} ÷ {M} = {mol} మోల్","s.ag":"Ag: 2 × {mol} = {p} మోల్ → {p} × 108 = {g} g",
  "q2":"{m} g అసిటాల్డిహైడ్ (CH₃–CH=O, M = 44 గ్రా/మోల్) ను టోలెన్ కారకంతో వేడి చేశారు. ఎంత వెండి పేరుకుంటుంది?",
  "q3":"{m} g ప్రొపనాల్ ఆల్డిహైడ్ (M = 58 గ్రా/మోల్) ఫెహ్లింగ్ ద్రావణంతో పూర్తిగా చర్య జరుపుతుంది. ఎంత ఎరుపు Cu₂O (143 గ్రా/మోల్) ఏర్పడుతుంది?",
  "q4":"{m} g ఎసిటోన్ (M = 58 గ్రా/మోల్) 2,4-డై నైట్రో ఫినైల్ హైడ్రజీన్‌తో (M = 198 గ్రా/మోల్) చర్య జరిపి ఒక నీటి అణువును కోల్పోతుంది. ఎంత హైడ్రజోన్ ఏర్పడుతుంది?"
 },
 ta:{
  "sw.n0":"மெத்தனேல் (ஃபார்மால்டிஹைடு)","sw.n1":"எத்தனேல்","sw.n2":"புரொப்பனோன் (அசிட்டோன்)","sw.n3":"பென்சால்டிஹைடு","sw.n4":"வெனிலின்","sw.s0":"மெத்தனேல்","sw.s1":"எத்தனேல்","sw.s2":"புரொப்பனோன்","sw.s3":"பென்சால்டிஹைடு","sw.s4":"வெனிலின்","sw.t0":"டாலன்ஸ் வினைப்பொருள் (வெள்ளி அயனிகள்)","sw.t1":"ஃபெலிங் கரைசல் (நீல செப்பு அயனிகள்)","sw.t2":"2,4-DNP (ஆரஞ்சுத் திண்மம் தரும் வினைப்பொருள்)","sw.formalin":"மாதிரிகளைப் பாதுகாக்கும் ஃபார்மலின் என்பது நீரில் உள்ள ஃபார்மால்டிஹைடு.","sw.nail":"நகப்பூச்சு நீக்கி பெரும்பாலும் அசிட்டோன்.","sw.vanilla":"வெனிலாவுக்கு மணம் தருவது வெனிலின்.","sw.mirror":"ஓர் ஆய்வகச் சோதனை சோதனைக் குழாயில் வெள்ளி ஆடியைப் பூச முடியும்.","sw.board":"பலகை: {nm} ({f}), {m} g. சோதனை வினைப்பொருள்: {tn}.","sw.co":"ஆல்டிஹைடுகளிலும் கீட்டோன்களிலும் <b>C=O</b> தொகுதி உள்ளது. <b>ஆல்டிஹைடில்</b> அந்தக் கார்பனில் ஒரு H உம் உள்ளது, எனவே மென்மையான வினைப்பொருள் அதை மாற்ற முடியும்; <b>கீட்டோனில்</b> அத்தகைய H இல்லை.","sw.dnp":"2,4-DNP <b>எல்லா</b> C=O தொகுதிகளுடனும் வினைபுரிந்து ஆரஞ்சுத் திண்மம் தருகிறது, எனவே C=O உள்ளது என்று காட்டும், ஆனால் எந்த வகை என்று காட்டாது.","sw.posT":"{Nm}: இது ஆல்டிஹைடு, எனவே வெள்ளி அயனிகளைப் பளபளக்கும் உலோகமாக மாற்றுகிறது: <b>வெள்ளி ஆடி</b>.","sw.posF":"{Nm}: இது ஆல்டிஹைடு, எனவே நீல செப்பு அயனிகளைச் <b>சிவப்புத் திண்மமாக</b> (Cu₂O) மாற்றுகிறது.","sw.ket":"{Nm}: இது கீட்டோன், C=O கார்பனில் H இல்லை: <b>மாற்றம் இல்லை</b>. சோதனை இவற்றை இப்படித்தான் பிரித்தறிகிறது.","sw.arom":"{Nm}: இது ஆல்டிஹைடு, ஆனால் பென்சீன் வளையத்தில் இணைந்தது: இவை ஃபெலிங் கரைசலுடன் வினைபுரிவதில்லை, எனவே மாற்றம் <b>இல்லை</b>.","sw.amt0":"{s}: ஒவ்வொரு {M} g உம் 2 × 108 = 216 g வெள்ளி தருகிறது. எனவே {m} g தருவது {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt1":"{s}: ஒவ்வொரு {M} g உம் {per} g சிவப்புத் திண்மம் தருகிறது. எனவே {m} g தருவது {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt2":"{s}: ஒவ்வொரு {M} g உம் {per} g ஆரஞ்சுத் திண்மம் தருகிறது (வினைப்பொருள் சேர்கிறது, நீர் நீங்குகிறது). எனவே {m} g தருவது {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.safeF":"பாதுகாப்பு: ஃபார்மால்டிஹைடு நச்சு; கையுறைகளும் நல்ல காற்றோட்டமும் இருந்தால் மட்டுமே பயன்படுத்தப்படுகிறது.","sw.safeN":"பாதுகாப்பு: அசிட்டோன் மிக எளிதில் தீப்பிடிக்கும்.","sw.safeM":"பாதுகாப்பு: இது ஆய்வகச் சோதனை, ஆசிரியருடன் செய்யப்படுகிறது.","sw.tryT":"முயன்று பாருங்கள்: டாலன்ஸ் வினைப்பொருளுக்கு மாற்றி, எந்தச் சேர்மங்கள் இன்னும் வினைபுரிகின்றன என்று பாருங்கள்.","sw.tryE":"முயன்று பாருங்கள்: எத்தனேல், புரொப்பனோன் இடையே மாற்றிச் சோதனைக் குழாயை ஒப்பிடுங்கள்.",
  "name":"ஆல்டிஹைடுகளும் கீட்டோன்களும்",
  "fsub":"C=O (கார்பனைல்) தொகுதி: ஆல்டிஹைடுகள் R–C⁠HO ஆக்சிஜனேற்றம் அடைந்து டாலன்ஸ், ஃபெலிங் சோதனைகளைத் தருகின்றன; எல்லாக் கார்பனைல்களும் 2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீனுடன் ஆரஞ்சு வீழ்படிவு தருகின்றன",
  "idea":"ஆல்டிஹைடுகளிலும் (R–C⁠HO) கீட்டோன்களிலும் (R–CO–R′) கார்பனைல் தொகுதி C=O உள்ளது. ஆக்சிஜன் எலக்ட்ரான்களை இழுப்பதால் கார்பன் δ+, கருக்கவர் பொருள்கள் அதைத் தாக்குகின்றன: கருக்கவர் சேர்க்கை வினை. ஒரு பக்கம் H மட்டும் இருப்பதால் (குறைந்த நெரிசல், அதிக δ+ கார்பன்) ஆல்டிஹைடுகள் கீட்டோன்களை விட வினைத்திறன் மிக்கவை. ஆல்டிஹைடின் கார்பனைல் கார்பனில் H உள்ளது, எனவே மென்மையான ஆக்சிஜனேற்றிகள் அதை அமிலமாக மாற்றுகின்றன: டாலன்ஸ் வினைப்பொருள் [Ag(NH₃)₂]⁺ வெள்ளி ஆடியைத் தருகிறது, ஃபெலிங் கரைசல் சிவப்பு Cu₂O தருகிறது (அலிஃபாட்டிக் ஆல்டிஹைடுகள் மட்டும்). கீட்டோன்கள் இரண்டையும் தருவதில்லை. 2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீனுடன் எல்லாக் கார்பனைல் சேர்மங்களும் இணைந்து நீரை இழந்து ஆரஞ்சு வீழ்படிவு தருகின்றன.",
  "p.c":"கார்பனைல் சேர்மம்","p.r":"சோதனை வினைப்பொருள்","p.m":"சேர்மத்தின் நிறை",
  "ex.formalin":"🧫 ஃபார்மலின் பாதுகாப்புப் பொருள்","ex.nail":"💅 நகப்பூச்சு நீக்கி (அசிட்டோன்)","ex.vanilla":"🍦 வெனிலா மணம் (வெனிலின்)","ex.mirror":"🪞 வெள்ளி ஆடிச் சோதனை (ஆய்வகம்)",
  "v.c":"சேர்மம்","v.kind":"வகை","v.mol":"அளவு","v.res":"முடிவு","v.g":"வீழ்படிவு",
  "u.mol":"{n} மோல்","w.ald":"ஆல்டிஹைடு","w.aroald":"அரோமேட்டிக் ஆல்டிஹைடு","w.ketone":"கீட்டோன்",
  "w.pos0":"வெள்ளி ஆடி ✔","w.pos1":"சிவப்பு Cu₂O ✔","w.pos2":"ஆரஞ்சு வீழ்படிவு ✔","w.neg":"மாற்றமில்லை ✘",
  "t1.0":"{m} g {f} (M = {M} கிராம்/மோல்) = {mol} மோல் –C⁠HO. ஒவ்வொரு ஆல்டிஹைடு தொகுதியும் 2 Ag⁺ ஐ வெள்ளியாக ஒடுக்குகிறது: {p} மோல் Ag = {g} g கண்ணாடியில் ஆடியாகப் படிகிறது.",
  "t1.1":"{m} g {f} = {mol} மோல். ஒவ்வொரு –C⁠HO உம் 2 Cu²⁺ ஐ Cu⁺ ஆக ஒடுக்குகிறது, எனவே {p} மோல் சிவப்பு Cu₂O (M = 143 கிராம்/மோல்) உருவாகிறது: {g} g.",
  "t1.2":"{m} g {f} = {mol} மோல் C=O. ஒவ்வொன்றும் ஒரு 2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீன் மூலக்கூறைச் சேர்த்து நீரை இழக்கிறது: {g} g ஆரஞ்சு ஹைட்ரசோன் (M = {Mp} கிராம்/மோல்).",
  "t1n":"{m} g {f} ({mol} மோல்) இந்த வினைப்பொருளுடன் வீழ்படிவு தருவதில்லை: சோதனைக் குழாய் மாறுவதில்லை.",
  "t2":"C=O பிணைப்பு முனைவுள்ளது: C δ+, O δ−, எனவே கருக்கவர் பொருள்கள் கார்பனைத் தாக்குகின்றன. இரண்டாவது ஆல்கைல் தொகுதிக்குப் பதிலாக H இருப்பதால் குறைந்த நெரிசல், அதிக δ+ கார்பன்: ஆல்டிஹைடுகள் கீட்டோன்களை விட வேகமாக வினைபுரிகின்றன.",
  "t2.w.ket":"கீட்டோனின் கார்பனைல் கார்பனில் H இல்லை, எனவே டாலன்ஸ், ஃபெலிங் போன்ற மென்மையான ஆக்சிஜனேற்றிகள் அதை ஆக்சிஜனேற்ற முடியாது. இப்படித்தான் இச்சோதனைகள் ஆல்டிஹைடுகளைக் கீட்டோன்களிலிருந்து பிரித்தறிகின்றன.",
  "t2.w.aro":"பென்சால்டிஹைடு, வெனிலின் போன்ற அரோமேட்டிக் ஆல்டிஹைடுகள் டாலன்ஸுடன் வெள்ளி ஆடி தருகின்றன, ஆனால் ஃபெலிங் கரைசலை ஒடுக்குவதில்லை.",
  "t3":"கேளுங்கள்: ஆல்டிஹைடையும் கீட்டோனையும் எப்படிப் பிரித்தறிவது? (டாலன்ஸ் வினைப்பொருள்: ஆல்டிஹைடு ஆக்சிஜனேற்றம் அடைந்து குழாயில் வெள்ளி படிகிறது; கீட்டோன் வினைபுரிவதில்லை. 2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீனுடன் இரண்டும் ஆரஞ்சு வீழ்படிவு தருகின்றன.)",
  "t4.formalin":"ஃபார்மலின் என்பது நீரில் சுமார் 37% ஃபார்மால்டிஹைடு. புரதங்களைக் குறுக்காக இணைப்பதால் அருங்காட்சியகங்களும் ஆய்வகங்களும் மாதிரிகளை அதில் பாதுகாக்கின்றன. இது நச்சுத்தன்மை உடையது, கையுறையுடனும் நல்ல காற்றோட்டத்துடனும் மட்டுமே பயன்படுத்தப்படுகிறது.",
  "t4.nail":"நகப்பூச்சு நீக்கி பெரும்பாலும் அசிட்டோன் (புரோப்பனோன்), எளிய கீட்டோன். இது பூச்சுப் படலத்தைக் கரைத்து விரைவாக ஆவியாகிறது; எளிதில் தீப்பற்றக்கூடியது.",
  "t4.vanilla":"வெனிலின் என்ற அரோமேட்டிக் ஆல்டிஹைடு வெனிலாவுக்கு மணம் தருகிறது. பெரும்பாலான வெனிலா மணம் தொழிற்சாலைகளில் தயாரிக்கப்படுகிறது; இயற்கை வெனிலா ஒரு ஆர்க்கிட்டின் பதப்படுத்தப்பட்ட காய்களிலிருந்து வருகிறது.",
  "t4.mirror":"வெள்ளி ஆடிச் சோதனை ஆய்வகச் சோதனை: ஆல்டிஹைடு டாலன்ஸ் வினைப்பொருளை ஒடுக்க, சுத்தமான கண்ணாடியில் வெள்ளி படிகிறது. பழைய கண்ணாடிகளுக்கும் இதே முறையில் வெள்ளி பூசப்பட்டது.",
  "w.ket":"கீட்டோனின் கார்பனைல் கார்பனில் H இல்லை, எனவே ஆக்சிஜனேற்றம் இல்லை → வீழ்படிவு இல்லை","w.aro":"அரோமேட்டிக் ஆல்டிஹைடுகள் ஃபெலிங் கரைசலை ஒடுக்குவதில்லை → வீழ்படிவு இல்லை",
  "c.attack":"கருக்கவர் C ஐத் தாக்குகிறது","c.cond":"நீர் வெளியேறுகிறது: C=N","c.oxid":"ஆல்டிஹைடு ஆக்சிஜனேற்றம்","c.red":"அயனிகள் ஒடுக்கம்","c.none":"வினை இல்லை",
  "c.t0":"டாலன்ஸ் வினைப்பொருள்","c.t1":"ஃபெலிங் கரைசல்","c.t2":"2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீன்",
  "q1.0":"பலகையில்: {m} g {f} (M = {M} கிராம்/மோல்) டாலன்ஸ் வினைப்பொருளுடன் முழுமையாக வினைபுரிகிறது. எவ்வளவு வெள்ளி (108 கிராம்/மோல்) படியும்?",
  "q1.1":"பலகையில்: {m} g {f} (M = {M} கிராம்/மோல்) ஃபெலிங் கரைசலுடன் முழுமையாக வினைபுரிகிறது. எவ்வளவு Cu₂O (M = 143 கிராம்/மோல்) உருவாகும்?",
  "q1.2":"பலகையில்: {m} g {f} (M = {M} கிராம்/மோல்) 2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீனுடன் முழுமையாக வினைபுரிகிறது. எவ்வளவு ஹைட்ரசோன் (M = {Mp} கிராம்/மோல்) உருவாகும்?",
  "q1n":"பலகையில்: {m} g {f} (M = {M} கிராம்/மோல்) இந்த வினைப்பொருளுடன் சோதிக்கப்படுகிறது. எவ்வளவு வீழ்படிவு உருவாகும், ஏன்?",
  "s.n":"n = {m} ÷ {M} = {mol} மோல்","s.ag":"Ag: 2 × {mol} = {p} மோல் → {p} × 108 = {g} g",
  "q2":"{m} g அசிட்டால்டிஹைடு (CH₃–CH=O, M = 44 கிராம்/மோல்) டாலன்ஸ் வினைப்பொருளுடன் சூடாக்கப்படுகிறது. எவ்வளவு வெள்ளி படியும்?",
  "q3":"{m} g புரோப்பனால் ஆல்டிஹைடு (M = 58 கிராம்/மோல்) ஃபெலிங் கரைசலுடன் முழுமையாக வினைபுரிகிறது. எவ்வளவு சிவப்பு Cu₂O (143 கிராம்/மோல்) உருவாகும்?",
  "q4":"{m} g அசிட்டோன் (M = 58 கிராம்/மோல்) 2,4-டை நைட்ரோ ஃபீனைல் ஹைட்ரசீனுடன் (M = 198 கிராம்/மோல்) வினைபுரிந்து ஒரு நீர் மூலக்கூறை இழக்கிறது. எவ்வளவு ஹைட்ரசோன் உருவாகும்?"
 },
 kn:{
  "sw.n0":"ಮೀಥನೇಲ್ (ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್)","sw.n1":"ಎಥನೇಲ್","sw.n2":"ಪ್ರೊಪನೋನ್ (ಅಸಿಟೋನ್)","sw.n3":"ಬೆಂಜಾಲ್ಡಿಹೈಡ್","sw.n4":"ವೆನಿಲಿನ್","sw.s0":"ಮೀಥನೇಲ್","sw.s1":"ಎಥನೇಲ್","sw.s2":"ಪ್ರೊಪನೋನ್","sw.s3":"ಬೆಂಜಾಲ್ಡಿಹೈಡ್","sw.s4":"ವೆನಿಲಿನ್","sw.t0":"ಟಾಲೆನ್ಸ್ ಕಾರಕ (ಬೆಳ್ಳಿಯ ಅಯಾನುಗಳು)","sw.t1":"ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣ (ನೀಲಿ ತಾಮ್ರದ ಅಯಾನುಗಳು)","sw.t2":"2,4-DNP (ಕಿತ್ತಳೆ ಘನ ಕೊಡುವ ಕಾರಕ)","sw.formalin":"ಮಾದರಿಗಳನ್ನು ಕಾಪಾಡುವ ಫಾರ್ಮಲಿನ್ ಎಂದರೆ ನೀರಿನಲ್ಲಿರುವ ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್.","sw.nail":"ನೇಲ್ ಪಾಲಿಶ್ ರಿಮೂವರ್ ಹೆಚ್ಚಾಗಿ ಅಸಿಟೋನ್.","sw.vanilla":"ವೆನಿಲಾಕ್ಕೆ ಪರಿಮಳ ಕೊಡುವುದು ವೆನಿಲಿನ್.","sw.mirror":"ಪ್ರಯೋಗಾಲಯದ ಒಂದು ಪರೀಕ್ಷೆ ಪರೀಕ್ಷಾನಳಿಕೆಗೆ ಬೆಳ್ಳಿಯ ಕನ್ನಡಿ ಲೇಪಿಸಬಲ್ಲದು.","sw.board":"ಫಲಕ: {nm} ({f}), {m} g. ಪರೀಕ್ಷಾ ಕಾರಕ: {tn}.","sw.co":"ಆಲ್ಡಿಹೈಡ್‌ಗಳು ಮತ್ತು ಕೀಟೋನ್‌ಗಳಲ್ಲಿ <b>C=O</b> ಗುಂಪು ಇರುತ್ತದೆ. <b>ಆಲ್ಡಿಹೈಡ್</b>‌ನಲ್ಲಿ ಆ ಕಾರ್ಬನ್ ಮೇಲೆ ಒಂದು H ಕೂಡ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸೌಮ್ಯ ಕಾರಕ ಅದನ್ನು ಬದಲಿಸಬಲ್ಲದು; <b>ಕೀಟೋನ್</b>‌ನಲ್ಲಿ ಅಂತಹ H ಇಲ್ಲ.","sw.dnp":"2,4-DNP <b>ಪ್ರತಿ</b> C=O ಗುಂಪಿನೊಂದಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಿ ಕಿತ್ತಳೆ ಘನ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ C=O ಇದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ, ಆದರೆ ಯಾವ ಬಗೆ ಎಂದಲ್ಲ.","sw.posT":"{Nm}: ಇದು ಆಲ್ಡಿಹೈಡ್, ಆದ್ದರಿಂದ ಬೆಳ್ಳಿಯ ಅಯಾನುಗಳನ್ನು ಹೊಳೆಯುವ ಲೋಹವಾಗಿಸುತ್ತದೆ: <b>ಬೆಳ್ಳಿ ಕನ್ನಡಿ</b>.","sw.posF":"{Nm}: ಇದು ಆಲ್ಡಿಹೈಡ್, ಆದ್ದರಿಂದ ನೀಲಿ ತಾಮ್ರದ ಅಯಾನುಗಳನ್ನು <b>ಕೆಂಪು ಘನ</b>ವಾಗಿಸುತ್ತದೆ (Cu₂O).","sw.ket":"{Nm}: ಇದು ಕೀಟೋನ್, C=O ಕಾರ್ಬನ್ ಮೇಲೆ H ಇಲ್ಲ: <b>ಬದಲಾವಣೆ ಇಲ್ಲ</b>. ಪರೀಕ್ಷೆ ಇವುಗಳನ್ನು ಹೀಗೆಯೇ ಬೇರ್ಪಡಿಸುತ್ತದೆ.","sw.arom":"{Nm}: ಇದು ಆಲ್ಡಿಹೈಡ್, ಆದರೆ ಬೆಂಜೀನ್ ಉಂಗುರಕ್ಕೆ ಅಂಟಿಕೊಂಡದ್ದು: ಇವು ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣದೊಂದಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಬದಲಾವಣೆ <b>ಇಲ್ಲ</b>.","sw.amt0":"{s}: ಪ್ರತಿ {M} g ಯಿಂದ 2 × 108 = 216 g ಬೆಳ್ಳಿ ಸಿಗುತ್ತದೆ. ಆದ್ದರಿಂದ {m} g ಕೊಡುವುದು {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt1":"{s}: ಪ್ರತಿ {M} g ಯಿಂದ {per} g ಕೆಂಪು ಘನ ಸಿಗುತ್ತದೆ. ಆದ್ದರಿಂದ {m} g ಕೊಡುವುದು {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.amt2":"{s}: ಪ್ರತಿ {M} g ಯಿಂದ {per} g ಕಿತ್ತಳೆ ಘನ ಸಿಗುತ್ತದೆ (ಕಾರಕ ಸೇರುತ್ತದೆ, ನೀರು ಹೋಗುತ್ತದೆ). ಆದ್ದರಿಂದ {m} g ಕೊಡುವುದು {m} × {per} ÷ {M} {e} <b>{g} g</b>.","sw.safeF":"ಸುರಕ್ಷತೆ: ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್ ವಿಷಕಾರಿ; ಕೈಗವಸು ಮತ್ತು ಉತ್ತಮ ಗಾಳಿಯಾಡುವಿಕೆಯೊಂದಿಗೆ ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.","sw.safeN":"ಸುರಕ್ಷತೆ: ಅಸಿಟೋನ್ ತುಂಬಾ ಸುಲಭವಾಗಿ ಬೆಂಕಿ ಹಿಡಿಯುತ್ತದೆ.","sw.safeM":"ಸುರಕ್ಷತೆ: ಇದು ಪ್ರಯೋಗಾಲಯದ ಪರೀಕ್ಷೆ, ಶಿಕ್ಷಕರೊಂದಿಗೆ ಮಾಡಲಾಗುತ್ತದೆ.","sw.tryT":"ಪ್ರಯತ್ನಿಸಿ: ಟಾಲೆನ್ಸ್ ಕಾರಕಕ್ಕೆ ಬದಲಿಸಿ, ಯಾವ ಸಂಯುಕ್ತಗಳು ಇನ್ನೂ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತವೆ ಎಂದು ನೋಡಿ.","sw.tryE":"ಪ್ರಯತ್ನಿಸಿ: ಎಥನೇಲ್ ಮತ್ತು ಪ್ರೊಪನೋನ್ ನಡುವೆ ಬದಲಿಸಿ ಪರೀಕ್ಷಾನಳಿಕೆಯನ್ನು ಹೋಲಿಸಿ.",
  "name":"ಆಲ್ಡಿಹೈಡ್‌ಗಳು ಮತ್ತು ಕೀಟೋನ್‌ಗಳು",
  "fsub":"C=O (ಕಾರ್ಬೊನಿಲ್) ಗುಂಪು: ಆಲ್ಡಿಹೈಡ್‌ಗಳು R–C⁠HO ಉತ್ಕರ್ಷಣಗೊಂಡು ಟಾಲೆನ್ಸ್ ಮತ್ತು ಫೆಹ್ಲಿಂಗ್ ಪರೀಕ್ಷೆ ಕೊಡುತ್ತವೆ; ಎಲ್ಲಾ ಕಾರ್ಬೊನಿಲ್‌ಗಳು 2,4-ಡೈನೈಟ್ರೋಫಿನೈಲ್‌ಹೈಡ್ರಜೀನ್ ಜೊತೆ ಕಿತ್ತಳೆ ಅವಕ್ಷೇಪ ಕೊಡುತ್ತವೆ",
  "idea":"ಆಲ್ಡಿಹೈಡ್‌ಗಳು (R–C⁠HO) ಮತ್ತು ಕೀಟೋನ್‌ಗಳಲ್ಲಿ (R–CO–R′) ಕಾರ್ಬೊನಿಲ್ ಗುಂಪು C=O ಇರುತ್ತದೆ. ಆಮ್ಲಜನಕ ಎಲೆಕ್ಟ್ರಾನ್ ಸೆಳೆಯುವುದರಿಂದ ಕಾರ್ಬನ್ δ+, ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್‌ಗಳು ಅದರ ಮೇಲೆ ದಾಳಿ ಮಾಡುತ್ತವೆ: ನ್ಯೂಕ್ಲಿಯೊಫಿಲಿಕ್ ಸಂಕಲನ. ಒಂದು ಬದಿಯಲ್ಲಿ H ಮಾತ್ರ ಇರುವುದರಿಂದ (ಕಡಿಮೆ ದಟ್ಟಣೆ, ಹೆಚ್ಚು δ+ ಕಾರ್ಬನ್) ಆಲ್ಡಿಹೈಡ್‌ಗಳು ಕೀಟೋನ್‌ಗಳಿಗಿಂತ ಹೆಚ್ಚು ಕ್ರಿಯಾಶೀಲ. ಆಲ್ಡಿಹೈಡ್‌ನ ಕಾರ್ಬೊನಿಲ್ ಕಾರ್ಬನ್ ಮೇಲೆ H ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಸೌಮ್ಯ ಉತ್ಕರ್ಷಕಗಳು ಅದನ್ನು ಆಮ್ಲವಾಗಿಸುತ್ತವೆ: ಟಾಲೆನ್ಸ್ ಕಾರಕ [Ag(NH₃)₂]⁺ ಬೆಳ್ಳಿ ಕನ್ನಡಿ ಕೊಡುತ್ತದೆ, ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣ ಕೆಂಪು Cu₂O ಕೊಡುತ್ತದೆ (ಅಲಿಫ್ಯಾಟಿಕ್ ಆಲ್ಡಿಹೈಡ್‌ಗಳು ಮಾತ್ರ). ಕೀಟೋನ್‌ಗಳು ಎರಡನ್ನೂ ಕೊಡುವುದಿಲ್ಲ. 2,4-ಡೈನೈಟ್ರೋಫಿನೈಲ್‌ಹೈಡ್ರಜೀನ್ ಜೊತೆ ಎಲ್ಲಾ ಕಾರ್ಬೊನಿಲ್ ಸಂಯುಕ್ತಗಳು ಸೇರಿ ನೀರು ಕಳೆದುಕೊಂಡು ಕಿತ್ತಳೆ ಅವಕ್ಷೇಪ ಕೊಡುತ್ತವೆ.",
  "p.c":"ಕಾರ್ಬೊನಿಲ್ ಸಂಯುಕ್ತ","p.r":"ಪರೀಕ್ಷಾ ಕಾರಕ","p.m":"ಸಂಯುಕ್ತದ ರಾಶಿ",
  "ex.formalin":"🧫 ಫಾರ್ಮಾಲಿನ್ ಸಂರಕ್ಷಕ","ex.nail":"💅 ನೇಲ್ ಪಾಲಿಷ್ ರಿಮೂವರ್ (ಅಸಿಟೋನ್)","ex.vanilla":"🍦 ವೆನಿಲ್ಲಾ ಸುವಾಸನೆ (ವೆನಿಲಿನ್)","ex.mirror":"🪞 ಬೆಳ್ಳಿ ಕನ್ನಡಿ ಪರೀಕ್ಷೆ (ಪ್ರಯೋಗಾಲಯ)",
  "v.c":"ಸಂಯುಕ್ತ","v.kind":"ಬಗೆ","v.mol":"ಪ್ರಮಾಣ","v.res":"ಫಲಿತಾಂಶ","v.g":"ಅವಕ್ಷೇಪ",
  "u.mol":"{n} ಮೋಲ್","w.ald":"ಆಲ್ಡಿಹೈಡ್","w.aroald":"ಆರೋಮ್ಯಾಟಿಕ್ ಆಲ್ಡಿಹೈಡ್","w.ketone":"ಕೀಟೋನ್",
  "w.pos0":"ಬೆಳ್ಳಿ ಕನ್ನಡಿ ✔","w.pos1":"ಕೆಂಪು Cu₂O ✔","w.pos2":"ಕಿತ್ತಳೆ ಅವಕ್ಷೇಪ ✔","w.neg":"ಬದಲಾವಣೆ ಇಲ್ಲ ✘",
  "t1.0":"{m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) = {mol} ಮೋಲ್ –C⁠HO. ಪ್ರತಿ ಆಲ್ಡಿಹೈಡ್ ಗುಂಪು 2 Ag⁺ ಅನ್ನು ಬೆಳ್ಳಿಯಾಗಿ ಅಪಕರ್ಷಿಸುತ್ತದೆ: {p} ಮೋಲ್ Ag = {g} g ಗಾಜಿನ ಮೇಲೆ ಕನ್ನಡಿಯಾಗಿ ಕೂರುತ್ತದೆ.",
  "t1.1":"{m} g {f} = {mol} ಮೋಲ್. ಪ್ರತಿ –C⁠HO 2 Cu²⁺ ಅನ್ನು Cu⁺ ಆಗಿ ಅಪಕರ್ಷಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ {p} ಮೋಲ್ ಕೆಂಪು Cu₂O (M = 143 ಗ್ರಾಂ/ಮೋಲ್) ಆಗುತ್ತದೆ: {g} g.",
  "t1.2":"{m} g {f} = {mol} ಮೋಲ್ C=O. ಪ್ರತಿಯೊಂದೂ ಒಂದು 2,4-ಡೈನೈಟ್ರೋಫಿನೈಲ್‌ಹೈಡ್ರಜೀನ್ ಅಣು ಸೇರಿಸಿಕೊಂಡು ನೀರು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ: {g} g ಕಿತ್ತಳೆ ಹೈಡ್ರಜೋನ್ (M = {Mp} ಗ್ರಾಂ/ಮೋಲ್).",
  "t1n":"{m} g {f} ({mol} ಮೋಲ್) ಈ ಕಾರಕದೊಂದಿಗೆ ಅವಕ್ಷೇಪ ಕೊಡುವುದಿಲ್ಲ: ಪರೀಕ್ಷಾ ನಳಿಕೆ ಬದಲಾಗದು.",
  "t2":"C=O ಬಂಧ ಧ್ರುವೀಯ: C δ+, O δ−, ಆದ್ದರಿಂದ ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್‌ಗಳು ಕಾರ್ಬನ್ ಮೇಲೆ ದಾಳಿ ಮಾಡುತ್ತವೆ. ಎರಡನೇ ಆಲ್ಕೈಲ್ ಗುಂಪಿನ ಬದಲು H ಇರುವುದರಿಂದ ಕಡಿಮೆ ದಟ್ಟಣೆ, ಹೆಚ್ಚು δ+ ಕಾರ್ಬನ್: ಆಲ್ಡಿಹೈಡ್‌ಗಳು ಕೀಟೋನ್‌ಗಳಿಗಿಂತ ವೇಗವಾಗಿ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ.",
  "t2.w.ket":"ಕೀಟೋನ್‌ನ ಕಾರ್ಬೊನಿಲ್ ಕಾರ್ಬನ್ ಮೇಲೆ H ಇಲ್ಲ, ಆದ್ದರಿಂದ ಟಾಲೆನ್ಸ್, ಫೆಹ್ಲಿಂಗ್‌ನಂತಹ ಸೌಮ್ಯ ಉತ್ಕರ್ಷಕಗಳು ಅದನ್ನು ಉತ್ಕರ್ಷಿಸಲಾರವು. ಹೀಗೆಯೇ ಈ ಪರೀಕ್ಷೆಗಳು ಆಲ್ಡಿಹೈಡ್ ಮತ್ತು ಕೀಟೋನ್‌ಗಳನ್ನು ಬೇರ್ಪಡಿಸುತ್ತವೆ.",
  "t2.w.aro":"ಬೆಂಜಾಲ್ಡಿಹೈಡ್, ವೆನಿಲಿನ್‌ನಂತಹ ಆರೋಮ್ಯಾಟಿಕ್ ಆಲ್ಡಿಹೈಡ್‌ಗಳು ಟಾಲೆನ್ಸ್ ಜೊತೆ ಬೆಳ್ಳಿ ಕನ್ನಡಿ ಕೊಡುತ್ತವೆ, ಆದರೆ ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣವನ್ನು ಅಪಕರ್ಷಿಸುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: ಆಲ್ಡಿಹೈಡ್ ಮತ್ತು ಕೀಟೋನ್ ಅನ್ನು ಹೇಗೆ ಬೇರ್ಪಡಿಸುವುದು? (ಟಾಲೆನ್ಸ್ ಕಾರಕ: ಆಲ್ಡಿಹೈಡ್ ಉತ್ಕರ್ಷಣಗೊಂಡು ನಳಿಕೆಯ ಮೇಲೆ ಬೆಳ್ಳಿ ಕೂರುತ್ತದೆ; ಕೀಟೋನ್ ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ. 2,4-ಡೈನೈಟ್ರೋಫಿನೈಲ್‌ಹೈಡ್ರಜೀನ್ ಜೊತೆ ಎರಡೂ ಕಿತ್ತಳೆ ಅವಕ್ಷೇಪ ಕೊಡುತ್ತವೆ.)",
  "t4.formalin":"ಫಾರ್ಮಾಲಿನ್ ನೀರಿನಲ್ಲಿ ಸುಮಾರು 37% ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್. ಪ್ರೋಟೀನ್‌ಗಳನ್ನು ಅಡ್ಡಬಂಧಿಸುವುದರಿಂದ ವಸ್ತುಸಂಗ್ರಹಾಲಯಗಳು ಮತ್ತು ಪ್ರಯೋಗಾಲಯಗಳು ಮಾದರಿಗಳನ್ನು ಅದರಲ್ಲಿ ಸಂರಕ್ಷಿಸುತ್ತವೆ. ಇದು ವಿಷಕಾರಿ, ಕೈಗವಸು ಮತ್ತು ಉತ್ತಮ ಗಾಳಿಯಾಡುವಿಕೆಯೊಂದಿಗೆ ಮಾತ್ರ ಬಳಸುತ್ತಾರೆ.",
  "t4.nail":"ನೇಲ್ ಪಾಲಿಷ್ ರಿಮೂವರ್ ಮುಖ್ಯವಾಗಿ ಅಸಿಟೋನ್ (ಪ್ರೊಪನೋನ್), ಸರಳ ಕೀಟೋನ್. ಇದು ಪಾಲಿಷ್ ಪದರವನ್ನು ಕರಗಿಸಿ ಬೇಗ ಆವಿಯಾಗುತ್ತದೆ; ಬಹಳ ಸುಲಭವಾಗಿ ಉರಿಯುತ್ತದೆ.",
  "t4.vanilla":"ವೆನಿಲಿನ್ ಎಂಬ ಆರೋಮ್ಯಾಟಿಕ್ ಆಲ್ಡಿಹೈಡ್ ವೆನಿಲ್ಲಾಕ್ಕೆ ಪರಿಮಳ ಕೊಡುತ್ತದೆ. ಹೆಚ್ಚಿನ ವೆನಿಲ್ಲಾ ಸುವಾಸನೆ ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ತಯಾರಾಗುತ್ತದೆ; ನೈಸರ್ಗಿಕ ವೆನಿಲ್ಲಾ ಒಂದು ಆರ್ಕಿಡ್‌ನ ಸಂಸ್ಕರಿಸಿದ ಕಾಯಿಗಳಿಂದ ಬರುತ್ತದೆ.",
  "t4.mirror":"ಬೆಳ್ಳಿ ಕನ್ನಡಿ ಪರೀಕ್ಷೆ ಪ್ರಯೋಗಾಲಯದ ಪರೀಕ್ಷೆ: ಆಲ್ಡಿಹೈಡ್ ಟಾಲೆನ್ಸ್ ಕಾರಕವನ್ನು ಅಪಕರ್ಷಿಸಿದಾಗ ಸ್ವಚ್ಛ ಗಾಜಿನ ಮೇಲೆ ಬೆಳ್ಳಿ ಲೇಪನವಾಗುತ್ತದೆ. ಹಳೆಯ ಕನ್ನಡಿಗಳಿಗೂ ಇದೇ ರೀತಿ ಬೆಳ್ಳಿ ಲೇಪಿಸುತ್ತಿದ್ದರು.",
  "w.ket":"ಕೀಟೋನ್‌ನ ಕಾರ್ಬೊನಿಲ್ ಕಾರ್ಬನ್ ಮೇಲೆ H ಇಲ್ಲ, ಆದ್ದರಿಂದ ಉತ್ಕರ್ಷಣ ಇಲ್ಲ → ಅವಕ್ಷೇಪ ಇಲ್ಲ","w.aro":"ಆರೋಮ್ಯಾಟಿಕ್ ಆಲ್ಡಿಹೈಡ್‌ಗಳು ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣವನ್ನು ಅಪಕರ್ಷಿಸುವುದಿಲ್ಲ → ಅವಕ್ಷೇಪ ಇಲ್ಲ",
  "c.attack":"ನ್ಯೂಕ್ಲಿಯೊಫೈಲ್ C ಮೇಲೆ","c.cond":"ನೀರು ಹೊರಕ್ಕೆ: C=N","c.oxid":"ಆಲ್ಡಿಹೈಡ್ ಉತ್ಕರ್ಷಣ","c.red":"ಅಯಾನು ಅಪಕರ್ಷಣ","c.none":"ಕ್ರಿಯೆ ಇಲ್ಲ",
  "c.t0":"ಟಾಲೆನ್ಸ್ ಕಾರಕ","c.t1":"ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣ","c.t2":"2,4-ಡೈನೈಟ್ರೋಫಿನೈಲ್‌ಹೈಡ್ರಜೀನ್",
  "q1.0":"ಫಲಕದಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಟಾಲೆನ್ಸ್ ಕಾರಕದೊಂದಿಗೆ ಪೂರ್ಣ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ. ಎಷ್ಟು ಬೆಳ್ಳಿ (108 ಗ್ರಾಂ/ಮೋಲ್) ಕೂರುತ್ತದೆ?",
  "q1.1":"ಫಲಕದಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣದೊಂದಿಗೆ ಪೂರ್ಣ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ. ಎಷ್ಟು Cu₂O (M = 143 ಗ್ರಾಂ/ಮೋಲ್) ಆಗುತ್ತದೆ?",
  "q1.2":"ಫಲಕದಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) 2,4-ಡೈನೈಟ್ರೋಫಿನೈಲ್‌ಹೈಡ್ರಜೀನ್ ಜೊತೆ ಪೂರ್ಣ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ. ಎಷ್ಟು ಹೈಡ್ರಜೋನ್ (M = {Mp} ಗ್ರಾಂ/ಮೋಲ್) ಆಗುತ್ತದೆ?",
  "q1n":"ಫಲಕದಲ್ಲಿ: {m} g {f} (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ಅನ್ನು ಈ ಕಾರಕದಿಂದ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು ಅವಕ್ಷೇಪ ಆಗುತ್ತದೆ, ಏಕೆ?",
  "s.n":"n = {m} ÷ {M} = {mol} ಮೋಲ್","s.ag":"Ag: 2 × {mol} = {p} ಮೋಲ್ → {p} × 108 = {g} g",
  "q2":"{m} g ಅಸಿಟಾಲ್ಡಿಹೈಡ್ (CH₃–CH=O, M = 44 ಗ್ರಾಂ/ಮೋಲ್) ಅನ್ನು ಟಾಲೆನ್ಸ್ ಕಾರಕದೊಂದಿಗೆ ಬಿಸಿ ಮಾಡಲಾಗಿದೆ. ಎಷ್ಟು ಬೆಳ್ಳಿ ಕೂರುತ್ತದೆ?",
  "q3":"{m} g ಪ್ರೊಪನಾಲ್ ಆಲ್ಡಿಹೈಡ್ (M = 58 ಗ್ರಾಂ/ಮೋಲ್) ಫೆಹ್ಲಿಂಗ್ ದ್ರಾವಣದೊಂದಿಗೆ ಪೂರ್ಣ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ. ಎಷ್ಟು ಕೆಂಪು Cu₂O (143 ಗ್ರಾಂ/ಮೋಲ್) ಆಗುತ್ತದೆ?",
  "q4":"{m} g ಅಸಿಟೋನ್ (M = 58 ಗ್ರಾಂ/ಮೋಲ್) 2,4-ಡೈನೈಟ್ರೋಫಿನೈಲ್‌ಹೈಡ್ರಜೀನ್ (M = 198 ಗ್ರಾಂ/ಮೋಲ್) ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸಿ ಒಂದು ನೀರಿನ ಅಣು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಎಷ್ಟು ಹೈಡ್ರಜೋನ್ ಆಗುತ್ತದೆ?"
 }
}),
kw:{
  en:{gram:["gram"],law:["aldehyde","carbonyl","tollens","fehling","silver mirror","2,4-dnp","nucleophilic addition","aldehydes and ketones"],
    ex:{formalin:["formalin","preservative","specimen","museum","formaldehyde"],nail:["nail polish","polish remover","nail-polish","acetone"],vanilla:["vanilla","vanillin","ice cream","flavour","flavor"],mirror:["silver mirror","mirror test","test tube","acetaldehyde"]},
    param:{m:["mass","sample"]},cb:["carbonyl","aldehyde","tollens","fehling","silver mirror","2,4-dnp","formalin","vanillin"],
    c0:["formaldehyde","formalin","methanal"],c1:["acetaldehyde","ethanal"],c2:["acetone","propanone","ketone"],c3:["benzaldehyde"],c4:["vanillin","vanilla"],
    ttol:["tollens","silver mirror","silver nitrate"],tfeh:["fehling","benedict"],tdnp:["2,4-dnp","dnp","dinitrophenyl","brady"]},
  es:{gram:["gramo"],law:["aldehído","carbonilo","tollens","fehling","espejo de plata","2,4-dnp","adición nucleófila","aldehídos y cetonas"],
    ex:{formalin:["formol","formalina","conservante","museo","formaldehído"],nail:["quitaesmalte","esmalte de uñas","acetona"],vanilla:["vainilla","vainillina","helado","sabor"],mirror:["espejo de plata","tubo de ensayo","acetaldehído"]},
    param:{m:["masa","muestra"]},cb:["carbonilo","aldehído","tollens","fehling","espejo de plata","formol","vainillina"],
    c0:["formaldehído","formol","metanal"],c1:["acetaldehído","etanal"],c2:["acetona","propanona","cetona"],c3:["benzaldehído"],c4:["vainillina","vainilla"],
    ttol:["tollens","espejo de plata"],tfeh:["fehling"],tdnp:["2,4-dnp","dinitrofenil"]},
  hi:{gram:["ग्राम"],law:["ऐल्डिहाइड","एल्डिहाइड","कार्बोनिल","टॉलेन","फेलिंग","रजत दर्पण","नाभिकरागी योगज"],
    ex:{formalin:["फ़ॉर्मेलिन","फॉर्मेलिन","परिरक्षक","संग्रहालय","फ़ॉर्मैल्डिहाइड"],nail:["नेल-पॉलिश","नेल पॉलिश","ऐसीटोन","एसीटोन"],vanilla:["वनीला","वैनिलिन","आइसक्रीम"],mirror:["रजत दर्पण","दर्पण परीक्षण","ऐसीटैल्डिहाइड"]},
    param:{m:["द्रव्यमान"]},cb:["कार्बोनिल","ऐल्डिहाइड","एल्डिहाइड","टॉलेन","फेलिंग","रजत दर्पण","फ़ॉर्मेलिन","वैनिलिन"],
    c0:["फ़ॉर्मैल्डिहाइड","फॉर्मेल्डिहाइड","फ़ॉर्मेलिन","फॉर्मेलिन","मेथेनैल"],c1:["ऐसीटैल्डिहाइड","एसीटैल्डिहाइड","एथेनैल"],c2:["ऐसीटोन","एसीटोन","प्रोपेनोन"],c3:["बेंज़ैल्डिहाइड"],c4:["वैनिलिन","वनीला"],
    ttol:["टॉलेन","रजत दर्पण"],tfeh:["फेलिंग"],tdnp:["डाइनाइट्रोफ़ेनिल","डाइनाइट्रो"]},
  te:{gram:["గ్రా"],law:["ఆల్డిహైడ్","కార్బొనిల్","టోలెన్","ఫెహ్లింగ్","వెండి దర్పణ"],
    ex:{formalin:["ఫార్మలిన్","సంరక్షక","సంగ్రహాలయ","ఫార్మాల్డిహైడ్"],nail:["నెయిల్ పాలిష్","ఎసిటోన్"],vanilla:["వెనిల్లా","వెనిలిన్","ఐస్ క్రీమ్"],mirror:["వెండి దర్పణ","అసిటాల్డిహైడ్"]},
    param:{m:["ద్రవ్యరాశి"]},cb:["కార్బొనిల్","ఆల్డిహైడ్","టోలెన్","ఫెహ్లింగ్","వెండి దర్పణ","ఫార్మలిన్","వెనిలిన్"],
    c0:["ఫార్మాల్డిహైడ్","ఫార్మలిన్"],c1:["అసిటాల్డిహైడ్"],c2:["ఎసిటోన్","ప్రొపనోన్"],c3:["బెంజాల్డిహైడ్"],c4:["వెనిలిన్","వెనిల్లా"],
    ttol:["టోలెన్","వెండి దర్పణ"],tfeh:["ఫెహ్లింగ్"],tdnp:["డై నైట్రో","హైడ్రజీన్"]},
  ta:{gram:["கிராம்"],law:["ஆல்டிஹைடு","கார்பனைல்","டாலன்ஸ்","ஃபெலிங்","வெள்ளி ஆடி"],
    ex:{formalin:["ஃபார்மலின்","பாதுகாப்புப் பொருள்","அருங்காட்சியக","ஃபார்மால்டிஹைடு"],nail:["நகப்பூச்சு","அசிட்டோன்"],vanilla:["வெனிலா","வெனிலின்","ஐஸ்கிரீம்"],mirror:["வெள்ளி ஆடி","அசிட்டால்டிஹைடு"]},
    param:{m:["நிறை"]},cb:["கார்பனைல்","ஆல்டிஹைடு","டாலன்ஸ்","ஃபெலிங்","வெள்ளி ஆடி","ஃபார்மலின்","வெனிலின்"],
    c0:["ஃபார்மால்டிஹைடு","ஃபார்மலின்"],c1:["அசிட்டால்டிஹைடு"],c2:["அசிட்டோன்","புரோப்பனோன்"],c3:["பென்சால்டிஹைடு"],c4:["வெனிலின்","வெனிலா"],
    ttol:["டாலன்ஸ்","வெள்ளி ஆடி"],tfeh:["ஃபெலிங்"],tdnp:["டை நைட்ரோ","ஹைட்ரசீன்"]},
  kn:{gram:["ಗ್ರಾಂ"],law:["ಆಲ್ಡಿಹೈಡ್","ಕಾರ್ಬೊನಿಲ್","ಟಾಲೆನ್ಸ್","ಫೆಹ್ಲಿಂಗ್","ಬೆಳ್ಳಿ ಕನ್ನಡಿ"],
    ex:{formalin:["ಫಾರ್ಮಾಲಿನ್","ಸಂರಕ್ಷಕ","ವಸ್ತುಸಂಗ್ರಹಾಲಯ","ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್"],nail:["ನೇಲ್ ಪಾಲಿಷ್","ಅಸಿಟೋನ್"],vanilla:["ವೆನಿಲ್ಲಾ","ವೆನಿಲಿನ್","ಐಸ್ ಕ್ರೀಮ್"],mirror:["ಬೆಳ್ಳಿ ಕನ್ನಡಿ","ಅಸಿಟಾಲ್ಡಿಹೈಡ್"]},
    param:{m:["ರಾಶಿ"]},cb:["ಕಾರ್ಬೊನಿಲ್","ಆಲ್ಡಿಹೈಡ್","ಟಾಲೆನ್ಸ್","ಫೆಹ್ಲಿಂಗ್","ಬೆಳ್ಳಿ ಕನ್ನಡಿ","ಫಾರ್ಮಾಲಿನ್","ವೆನಿಲಿನ್"],
    c0:["ಫಾರ್ಮಾಲ್ಡಿಹೈಡ್","ಫಾರ್ಮಾಲಿನ್"],c1:["ಅಸಿಟಾಲ್ಡಿಹೈಡ್"],c2:["ಅಸಿಟೋನ್","ಪ್ರೊಪನೋನ್"],c3:["ಬೆಂಜಾಲ್ಡಿಹೈಡ್"],c4:["ವೆನಿಲಿನ್","ವೆನಿಲ್ಲಾ"],
    ttol:["ಟಾಲೆನ್ಸ್","ಬೆಳ್ಳಿ ಕನ್ನಡಿ"],tfeh:["ಫೆಹ್ಲಿಂಗ್"],tdnp:["ಡೈನೈಟ್ರೋ","ಹೈಡ್ರಜೀನ್"]}
}
});
})(window.TB);
