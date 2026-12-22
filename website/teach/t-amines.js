// Amines & Basicity — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='amines', tx=TB.tr(ID);
// R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻, Kb = [R–NH₃⁺][OH⁻] ÷ [R–NH₂]; pKb in water at 25 °C (NCERT table); pH = 14 − pOH
const AM=['NH₃','CH₃–NH₂','(CH₃)₂NH','(CH₃)₃N','C₆H₅–NH₂'], PKB=[4.75,3.38,3.27,4.22,9.38], NR=[0,1,2,3,1];
const PK='p⁠Kb', POH='p⁠OH';
const num=(v,d)=>isFinite(+v)?+v:d;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e4) return fmt(x);
  let e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); if(Math.abs(+m.toFixed(2))>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[d]).join(''); };
function info(p){ let i=AM.indexOf(p.a); if(i<0) i=1; const C=clamp(num(p.C,0.1),1e-4,10), pk=PKB[i], Kb=Math.pow(10,-pk);
  const x=(-Kb+Math.sqrt(Kb*Kb+4*Kb*C))/2, poh=-Math.log10(x), ph=14-poh;
  return {i,C,pk,Kb,x,poh,ph,al:100*x/C,f:AM[i]}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
// ---- deepening D3 (NCERT 12 Ch 9): naming and structure, preparation, physical properties, reactions, diazonium salts ----
const XJ='⁠', XF=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(XJ));
const XL=(k,i)=>String(tx(k)).split('|')[i]||'';
const XN=[['CH₃–NH₂',0],['(CH₃)₂NH',1],['(CH₃)₃N',2],['C₂H₅–NH₂',0],['C₆H₅–NH₂',0],['CH₃–NH–C₂H₅',1]];
const XB=[['cl',[['(CH₃)₃N',3],['CH₃–NH–C₂H₅',37],['CH₃CH₂CH₂–NH₂',48]]],['oh',[['CH₃CH₂CH₃',-42],['C₂H₅–NH₂',17],['C₂H₅–OH',78]]]];
const XH=[['CH₃–CONH₂',59,'CH₃–NH₂',31],['C₂H₅–CONH₂',73,'C₂H₅–NH₂',45],['C₆H₅–CONH₂',121,'C₆H₅–NH₂',93]];
const XZ=[['CuCl / HCl','sm','C₆H₅–Cl'],['CuCN / KCN','sm','C₆H₅–CN'],['Cu / HBr','gt','C₆H₅–Br'],['KI','ki','C₆H₅–I'],['H₂O, 283 K','hy','C₆H₅–OH'],['H₃PO₂ + H₂O','rd','C₆H₆'],['C₆H₅–OH / NaOH','cp','C₆H₅–N=N–C₆H₄–OH']];
function xTalk(p,r,ex){ return [tx('x1'),tx('x2'),tx('x3'),tx('x4')]; }
function xProb(p,r,ex){
  const N=pick(XN), i=XN.indexOf(N), k=XL('k.list',N[1]), nm=XL('n.list',i);
  const q5={q:tx('q5',{f:XF(N[0])}),steps:[tx('s5a',{k}),tx('s5b',{n:nm})],ans:nm+' · '+k};
  const B=pick(XB), o=pick([[2,0,1],[1,2,0],[2,1,0],[0,2,1]]), L=B[1];
  const q6={q:tx('q6',{a:XF(L[o[0]][0]),b:XF(L[o[1]][0]),c:XF(L[o[2]][0])}),steps:[tx('s6.'+B[0]),L.map(z=>XF(z[0])+': '+z[1]+' °C').join(' · ')],ans:L.map(z=>XF(z[0])).join(' < ')};
  const H=pick(XH), m=pick([1,2,5,10])*H[1]/10, n=m/H[1];
  const q7={q:tx('q7',{m:fmt(m),f:XF(H[0])}),steps:[XF(H[0]+' + Br₂ + 4 NaOH → '+H[2]+' + Na₂CO₃ + 2 NaBr + 2 H₂O'),tx('s7b',{m:fmt(m),M:H[1],n:fmt(n)}),`${fmt(n)} × ${H[3]} = ${fmt(n*H[3])} g`],ans:XF(H[2])+': '+fmt(n*H[3])+' g'};
  const Z=pick(XZ);
  const q8={q:tx('q8',{r:XF(Z[0])}),steps:[tx('s8.'+Z[1]),XF('C₆H₅–N₂⁺Cl⁻ → '+Z[2])],ans:XF(Z[2])};
  return [q5,q6,q7,q8];
}
const XI={
 en:{
  "x1":"Classification: 1° R–NH₂, 2° R₂NH, 3° R₃N. Names: methanamine (CH₃NH₂), N-methylmethanamine ((CH₃)₂NH), N,N-dimethylmethanamine ((CH₃)₃N), benzenamine (aniline). Structure: N is sp³ with one lone pair, so amines are pyramidal; the C–N–H angle (about 108°) is a little below 109.5° because the lone pair pushes the bonds together.",
  "x2":"Preparation: reduce nitro compounds (Fe + HCl, or H₂ over Pd: nitrobenzene → aniline); ammonolysis of haloalkanes (NH₃ gives a mixture of 1°, 2° and 3° amines and a quaternary salt); reduce nitriles or amides with LiAlH₄; the Gabriel phthalimide synthesis gives pure 1° amines (not aryl amines); the Hoffmann bromamide degradation (amide + Br₂ + NaOH) gives an amine with one carbon fewer.",
  "x3":"1° and 2° amines hydrogen-bond through N–H, so for the same molar mass boiling points fall 1° > 2° > 3° (3° amines have no N–H). N–H…N bonds are weaker than O–H…O, so amines boil below alcohols. Small amines dissolve in water. Reactions: alkylation with R–X, acylation with acid chlorides (→ amides), the carbylamine test for 1° amines (CHCl₃ + KOH gives a foul-smelling, toxic isocyanide: a lab test done only by a teacher), and Hinsberg's reagent to tell 1°, 2° and 3° apart.",
  "x4":"With nitrous acid (Na⁠NO₂ + HCl at 273–278 K) aniline gives benzenediazonium chloride, while aliphatic 1° amines give N₂ gas and alcohols. –NH₂ makes the ring very reactive: bromine water gives 2,4,6-tribromoaniline at once, so –NH₂ is first acetylated to get a single product. Diazonium salts: Sandmeyer (CuCl, CuBr, CuCN) and Gattermann (Cu + HX) swap N₂ for Cl, Br or CN; KI gives iodobenzene; water gives phenol; H₃PO₂ gives benzene; coupling with phenol or aniline gives coloured azo dyes.",
  "k.list":"primary (1°)|secondary (2°)|tertiary (3°)",
  "n.list":"methanamine|N-methylmethanamine|N,N-dimethylmethanamine|ethanamine|benzenamine (aniline)|N-methylethanamine",
  "q5":"Name {f} by the IUPAC system and classify it.",
  "s5a":"Count the carbon groups on N: {k}.",
  "s5b":"Longest chain + 'amine'; other groups on N get the prefix N-: {n}.",
  "q6":"Arrange in order of increasing boiling point: {a}, {b}, {c}.",
  "s6.cl":"Same molar mass (59 g/mol): 1° has two N–H for hydrogen bonds, 2° has one, 3° has none.",
  "s6.oh":"Similar molar mass: no hydrogen bonds in the alkane; N–H…N bonds in the amine; stronger O–H…O bonds in the alcohol.",
  "q7":"{m} g of {f} is warmed with Br₂ and Na⁠OH (Hoffmann bromamide degradation). Which amine forms, and what mass at most?",
  "s7b":"n = {m} ÷ {M} = {n} mol; the C=O carbon leaves as carbonate, so the amine has one carbon fewer",
  "q8":"Benzenediazonium chloride is treated with {r}. What forms?",
  "s8.sm":"Sandmeyer reaction: the copper(I) salt helps N₂ leave and puts its own group on the ring.",
  "s8.gt":"Gattermann reaction: copper powder with HX swaps N₂ for the halogen.",
  "s8.ki":"Iodide needs no copper: warming with KI gives iodobenzene and N₂.",
  "s8.hy":"Warm water replaces N₂ by –OH, giving phenol.",
  "s8.rd":"Hypophosphorous acid replaces N₂ by H, giving benzene.",
  "s8.cp":"Coupling: N₂ stays and the diazonium ion joins the para position of phenol, giving an orange azo dye (–N=N–)."
 },
 es:{
  "x1":"Clasificación: 1° R–NH₂, 2° R₂NH, 3° R₃N. Nombres: metanamina (CH₃NH₂), N-metilmetanamina ((CH₃)₂NH), N,N-dimetilmetanamina ((CH₃)₃N), bencenamina (anilina). Estructura: el N es sp³ con un par libre, así que las aminas son piramidales; el ángulo C–N–H (unos 108°) es algo menor que 109,5° porque el par libre junta los enlaces.",
  "x2":"Obtención: reducir nitrocompuestos (Fe + HCl, o H₂ sobre Pd: nitrobenceno → anilina); amonólisis de haloalcanos (el NH₃ da una mezcla de aminas 1°, 2° y 3° y una sal cuaternaria); reducir nitrilos o amidas con LiAlH₄; la síntesis de Gabriel con ftalimida da aminas 1° puras (no arilaminas); la degradación de Hoffmann (amida + Br₂ + NaOH) da una amina con un carbono menos.",
  "x3":"Las aminas 1° y 2° forman puentes de hidrógeno por N–H, así que con igual masa molar el punto de ebullición baja 1° > 2° > 3° (las 3° no tienen N–H). Los enlaces N–H…N son más débiles que O–H…O, por eso las aminas hierven por debajo de los alcoholes. Las aminas pequeñas se disuelven en agua. Reacciones: alquilación con R–X, acilación con cloruros de ácido (→ amidas), prueba de la carbilamina para aminas 1° (CHCl₃ + KOH da un isocianuro tóxico de olor horrible: prueba solo de laboratorio, hecha por el docente) y el reactivo de Hinsberg para distinguir 1°, 2° y 3°.",
  "x4":"Con ácido nitroso (Na⁠NO₂ + HCl a 273–278 K) la anilina da cloruro de bencenodiazonio, mientras que las aminas 1° alifáticas dan N₂ y alcoholes. El –NH₂ activa mucho el anillo: el agua de bromo da 2,4,6-tribromoanilina enseguida, por eso primero se acetila el –NH₂ para obtener un solo producto. Sales de diazonio: Sandmeyer (CuCl, CuBr, CuCN) y Gattermann (Cu + HX) cambian N₂ por Cl, Br o CN; KI da yodobenceno; el agua da fenol; H₃PO₂ da benceno; el acoplamiento con fenol o anilina da colorantes azoicos.",
  "k.list":"primaria (1°)|secundaria (2°)|terciaria (3°)",
  "n.list":"metanamina|N-metilmetanamina|N,N-dimetilmetanamina|etanamina|bencenamina (anilina)|N-metiletanamina",
  "q5":"Nombra {f} según la IUPAC y clasifícala.",
  "s5a":"Cuenta los grupos de carbono sobre el N: {k}.",
  "s5b":"Cadena más larga + 'amina'; los otros grupos sobre el N llevan el prefijo N-: {n}.",
  "q6":"Ordena de menor a mayor punto de ebullición: {a}, {b}, {c}.",
  "s6.cl":"Misma masa molar (59 g/mol): la 1° tiene dos N–H para puentes de hidrógeno, la 2° uno y la 3° ninguno.",
  "s6.oh":"Masa molar parecida: el alcano no forma puentes de hidrógeno; la amina forma N–H…N; el alcohol forma O–H…O, más fuertes.",
  "q7":"Se calientan {m} g de {f} con Br₂ y Na⁠OH (degradación de Hoffmann). ¿Qué amina se forma y qué masa como máximo?",
  "s7b":"n = {m} ÷ {M} = {n} mol; el carbono del C=O sale como carbonato, así que la amina tiene un carbono menos",
  "q8":"Se trata cloruro de bencenodiazonio con {r}. ¿Qué se forma?",
  "s8.sm":"Reacción de Sandmeyer: la sal de cobre(I) ayuda a salir al N₂ y coloca su propio grupo en el anillo.",
  "s8.gt":"Reacción de Gattermann: el cobre en polvo con HX cambia N₂ por el halógeno.",
  "s8.ki":"El yoduro no necesita cobre: al calentar con KI se forman yodobenceno y N₂.",
  "s8.hy":"El agua tibia cambia N₂ por –OH y da fenol.",
  "s8.rd":"El ácido hipofosforoso cambia N₂ por H y da benceno.",
  "s8.cp":"Acoplamiento: el N₂ se queda y el ion diazonio se une a la posición para del fenol, dando un colorante azoico naranja (–N=N–)."
 },
 hi:{
  "x1":"वर्गीकरण: 1° R–NH₂, 2° R₂NH, 3° R₃N। नाम: मेथेनेमीन (CH₃NH₂), N-मेथिलमेथेनेमीन ((CH₃)₂NH), N,N-डाइमेथिलमेथेनेमीन ((CH₃)₃N), बेंज़ीनेमीन (ऐनिलीन)। संरचना: N एक एकाकी युग्म के साथ sp³ है, इसलिए ऐमीन पिरैमिडी होते हैं; C–N–H कोण (लगभग 108°) 109.5° से थोड़ा कम है क्योंकि एकाकी युग्म आबंधों को पास धकेलता है।",
  "x2":"विरचन: नाइट्रो यौगिकों का अपचयन (Fe + HCl, या Pd पर H₂: नाइट्रोबेंज़ीन → ऐनिलीन); हैलोऐल्केन का अमोनी अपघटन (NH₃ से 1°, 2°, 3° ऐमीन और चतुष्क लवण का मिश्रण); LiAlH₄ से नाइट्राइल या ऐमाइड का अपचयन; गैब्रियल थैलिमाइड संश्लेषण से शुद्ध 1° ऐमीन (ऐरिल ऐमीन नहीं); हॉफ़मान ब्रोमैमाइड निम्नीकरण (ऐमाइड + Br₂ + NaOH) से एक कार्बन कम वाला ऐमीन।",
  "x3":"1° और 2° ऐमीन N–H से हाइड्रोजन आबंध बनाते हैं, इसलिए समान मोलर द्रव्यमान पर क्वथनांक 1° > 2° > 3° (3° में N–H नहीं)। N–H…N आबंध O–H…O से दुर्बल हैं, इसलिए ऐमीन का क्वथनांक ऐल्कोहॉल से कम। छोटे ऐमीन जल में घुलते हैं। अभिक्रियाएँ: R–X से ऐल्किलन, अम्ल क्लोराइड से ऐसिलन (→ ऐमाइड), 1° ऐमीन का कार्बिलऐमीन परीक्षण (CHCl₃ + KOH से दुर्गंधयुक्त, विषैला आइसोसायनाइड: केवल शिक्षक द्वारा प्रयोगशाला परीक्षण), और 1°, 2°, 3° पहचानने के लिए हिंसबर्ग अभिकर्मक।",
  "x4":"नाइट्रस अम्ल (273–278 K पर Na⁠NO₂ + HCl) से ऐनिलीन बेंज़ीनडाइऐज़ोनियम क्लोराइड देता है, जबकि ऐलिफ़ैटिक 1° ऐमीन N₂ गैस और ऐल्कोहॉल देते हैं। –NH₂ वलय को बहुत सक्रिय बनाता है: ब्रोमीन जल तुरंत 2,4,6-ट्राइब्रोमोऐनिलीन देता है, इसलिए एक ही उत्पाद के लिए पहले –NH₂ का ऐसीटिलन करते हैं। डाइऐज़ोनियम लवण: सैंडमेयर (CuCl, CuBr, CuCN) और गाटरमान (Cu + HX) N₂ को Cl, Br या CN से बदलते हैं; KI से आयोडोबेंज़ीन; जल से फ़ीनॉल; H₃PO₂ से बेंज़ीन; फ़ीनॉल या ऐनिलीन से युग्मन पर रंगीन ऐज़ो रंजक।",
  "k.list":"प्राथमिक (1°)|द्वितीयक (2°)|तृतीयक (3°)",
  "n.list":"मेथेनेमीन|N-मेथिलमेथेनेमीन|N,N-डाइमेथिलमेथेनेमीन|एथेनेमीन|बेंज़ीनेमीन (ऐनिलीन)|N-मेथिलएथेनेमीन",
  "q5":"{f} का आईयूपीएसी नाम लिखिए और उसका वर्गीकरण कीजिए।",
  "s5a":"N पर कार्बन समूह गिनिए: {k}।",
  "s5b":"सबसे लंबी शृंखला + 'ऐमीन'; N पर अन्य समूहों को उपसर्ग N- मिलता है: {n}।",
  "q6":"क्वथनांक के बढ़ते क्रम में लिखिए: {a}, {b}, {c}।",
  "s6.cl":"समान मोलर द्रव्यमान (59 ग्राम/मोल): 1° में हाइड्रोजन आबंध के लिए दो N–H, 2° में एक, 3° में कोई नहीं।",
  "s6.oh":"लगभग समान मोलर द्रव्यमान: ऐल्केन में हाइड्रोजन आबंध नहीं; ऐमीन में N–H…N; ऐल्कोहॉल में प्रबल O–H…O।",
  "q7":"{m} g {f} को Br₂ और Na⁠OH के साथ गर्म किया जाता है (हॉफ़मान ब्रोमैमाइड निम्नीकरण)। कौन-सा ऐमीन बनता है और अधिकतम कितना?",
  "s7b":"n = {m} ÷ {M} = {n} मोल; C=O का कार्बन कार्बोनेट बनकर निकलता है, इसलिए ऐमीन में एक कार्बन कम होता है",
  "q8":"बेंज़ीनडाइऐज़ोनियम क्लोराइड को {r} के साथ उपचारित किया जाता है। क्या बनता है?",
  "s8.sm":"सैंडमेयर अभिक्रिया: कॉपर(I) लवण N₂ को निकलने में मदद करता है और अपना समूह वलय पर लगा देता है।",
  "s8.gt":"गाटरमान अभिक्रिया: HX के साथ ताँबे का चूर्ण N₂ को हैलोजन से बदलता है।",
  "s8.ki":"आयोडाइड को ताँबे की ज़रूरत नहीं: KI के साथ गर्म करने पर आयोडोबेंज़ीन और N₂ बनते हैं।",
  "s8.hy":"गुनगुना जल N₂ को –OH से बदलता है और फ़ीनॉल बनता है।",
  "s8.rd":"हाइपोफ़ॉस्फ़ोरस अम्ल N₂ को H से बदलता है और बेंज़ीन बनता है।",
  "s8.cp":"युग्मन: N₂ बना रहता है और डाइऐज़ोनियम आयन फ़ीनॉल के पैरा स्थान से जुड़कर नारंगी ऐज़ो रंजक (–N=N–) देता है।"
 },
 te:{
  "x1":"వర్గీకరణ: 1° R–NH₂, 2° R₂NH, 3° R₃N. పేర్లు: మీథనమీన్ (CH₃NH₂), N-మిథైల్‌మీథనమీన్ ((CH₃)₂NH), N,N-డైమిథైల్‌మీథనమీన్ ((CH₃)₃N), బెంజీనమీన్ (అనిలీన్). నిర్మాణం: N ఒక ఒంటరి జంటతో sp³, కాబట్టి అమీన్‌లు పిరమిడ్ ఆకారంలో ఉంటాయి; C–N–H కోణం (సుమారు 108°) 109.5° కంటే కొంచెం తక్కువ, ఎందుకంటే ఒంటరి జంట బంధాలను దగ్గరకు నెడుతుంది.",
  "x2":"తయారీ: నైట్రో సమ్మేళనాల క్షయకరణం (Fe + HCl, లేదా Pd పై H₂: నైట్రోబెంజీన్ → అనిలీన్); హాలోఆల్కేన్‌ల అమ్మోనోలిసిస్ (NH₃ 1°, 2°, 3° అమీన్‌లు, చతుర్థ లవణాల మిశ్రమం ఇస్తుంది); LiAlH₄ తో నైట్రైల్‌లు లేదా అమైడ్‌ల క్షయకరణం; గాబ్రియల్ థాలిమైడ్ సంశ్లేషణ శుద్ధ 1° అమీన్‌లను ఇస్తుంది (ఏరిల్ అమీన్‌లు కాదు); హాఫ్‌మన్ బ్రోమమైడ్ విఘటనం (అమైడ్ + Br₂ + NaOH) ఒక కార్బన్ తక్కువ అమీన్‌ను ఇస్తుంది.",
  "x3":"1°, 2° అమీన్‌లు N–H ద్వారా హైడ్రోజన్ బంధాలు ఏర్పరుస్తాయి, కాబట్టి సమాన మోలార్ ద్రవ్యరాశి వద్ద బాష్పీభవన స్థానాలు 1° > 2° > 3° (3° లో N–H లేదు). N–H…N బంధాలు O–H…O కంటే బలహీనం, కాబట్టి అమీన్‌లు ఆల్కహాల్‌ల కంటే తక్కువ వద్ద మరుగుతాయి. చిన్న అమీన్‌లు నీటిలో కరుగుతాయి. చర్యలు: R–X తో ఆల్కైలేషన్, ఆమ్ల క్లోరైడ్‌లతో ఎసైలేషన్ (→ అమైడ్‌లు), 1° అమీన్‌లకు కార్బిలమీన్ పరీక్ష (CHCl₃ + KOH దుర్వాసన గల, విషపూరిత ఐసోసయనైడ్ ఇస్తుంది: ఉపాధ్యాయుడు మాత్రమే చేసే ప్రయోగశాల పరీక్ష), 1°, 2°, 3° లను గుర్తించడానికి హిన్స్‌బర్గ్ కారకం.",
  "x4":"నైట్రస్ ఆమ్లంతో (273–278 K వద్ద Na⁠NO₂ + HCl) అనిలీన్ బెంజీన్‌డయాజోనియం క్లోరైడ్ ఇస్తుంది; ఆలిఫాటిక్ 1° అమీన్‌లు N₂ వాయువు, ఆల్కహాల్‌లను ఇస్తాయి. –NH₂ వలయాన్ని చాలా చురుకుగా చేస్తుంది: బ్రోమిన్ నీరు వెంటనే 2,4,6-ట్రైబ్రోమోఅనిలీన్ ఇస్తుంది, కాబట్టి ఒకే ఉత్పన్నం కోసం ముందుగా –NH₂ ను ఎసిటైలేట్ చేస్తారు. డయాజోనియం లవణాలు: శాండ్‌మేయర్ (CuCl, CuBr, CuCN), గాటర్‌మన్ (Cu + HX) N₂ ను Cl, Br లేదా CN తో మారుస్తాయి; KI అయోడోబెంజీన్; నీరు ఫినాల్; H₃PO₂ బెంజీన్; ఫినాల్ లేదా అనిలీన్‌తో యుగ్మనం రంగుల అజో రంజకాలను ఇస్తుంది.",
  "k.list":"ప్రాథమిక (1°)|ద్వితీయ (2°)|తృతీయ (3°)",
  "n.list":"మీథనమీన్|N-మిథైల్‌మీథనమీన్|N,N-డైమిథైల్‌మీథనమీన్|ఈథనమీన్|బెంజీనమీన్ (అనిలీన్)|N-మిథైల్‌ఈథనమీన్",
  "q5":"{f} కు ఐయూపీఏసీ పేరు రాసి, దాన్ని వర్గీకరించండి.",
  "s5a":"N పై ఉన్న కార్బన్ సమూహాలను లెక్కించండి: {k}.",
  "s5b":"పొడవైన గొలుసు + 'అమీన్'; N పై ఇతర సమూహాలకు N- పూర్వపదం: {n}.",
  "q6":"బాష్పీభవన స్థానం పెరిగే క్రమంలో అమర్చండి: {a}, {b}, {c}.",
  "s6.cl":"సమాన మోలార్ ద్రవ్యరాశి (59 గ్రా/మోల్): 1° కు హైడ్రోజన్ బంధాలకు రెండు N–H, 2° కు ఒకటి, 3° కు ఏదీ లేదు.",
  "s6.oh":"దాదాపు సమాన మోలార్ ద్రవ్యరాశి: ఆల్కేన్‌లో హైడ్రోజన్ బంధాలు లేవు; అమీన్‌లో N–H…N; ఆల్కహాల్‌లో బలమైన O–H…O.",
  "q7":"{m} g {f} ను Br₂, Na⁠OH తో వేడిచేస్తారు (హాఫ్‌మన్ బ్రోమమైడ్ విఘటనం). ఏ అమీన్ ఏర్పడుతుంది, గరిష్ఠంగా ఎంత?",
  "s7b":"n = {m} ÷ {M} = {n} మోల్; C=O కార్బన్ కార్బొనేట్‌గా పోతుంది, కాబట్టి అమీన్‌లో ఒక కార్బన్ తక్కువ",
  "q8":"బెంజీన్‌డయాజోనియం క్లోరైడ్‌ను {r} తో చర్య జరుపుతారు. ఏమి ఏర్పడుతుంది?",
  "s8.sm":"శాండ్‌మేయర్ చర్య: కాపర్(I) లవణం N₂ బయటకు పోవడానికి సాయపడి తన సమూహాన్ని వలయంపై ఉంచుతుంది.",
  "s8.gt":"గాటర్‌మన్ చర్య: HX తో రాగి పొడి N₂ ను హాలోజన్‌తో మారుస్తుంది.",
  "s8.ki":"అయోడైడ్‌కు రాగి అవసరం లేదు: KI తో వేడిచేస్తే అయోడోబెంజీన్, N₂ వస్తాయి.",
  "s8.hy":"గోరువెచ్చని నీరు N₂ ను –OH తో మార్చి ఫినాల్ ఇస్తుంది.",
  "s8.rd":"హైపోఫాస్ఫరస్ ఆమ్లం N₂ ను H తో మార్చి బెంజీన్ ఇస్తుంది.",
  "s8.cp":"యుగ్మనం: N₂ అలాగే ఉంటుంది, డయాజోనియం అయాన్ ఫినాల్ పారా స్థానంతో చేరి నారింజ రంగు అజో రంజకం (–N=N–) ఇస్తుంది."
 },
 ta:{
  "x1":"வகைப்பாடு: 1° R–NH₂, 2° R₂NH, 3° R₃N. பெயர்கள்: மெத்தனமீன் (CH₃NH₂), N-மெத்தில்மெத்தனமீன் ((CH₃)₂NH), N,N-டைமெத்தில்மெத்தனமீன் ((CH₃)₃N), பென்சீனமீன் (அனிலீன்). அமைப்பு: N ஒரு தனி இரட்டையுடன் sp³, எனவே அமீன்கள் பிரமிடு வடிவம்; C–N–H கோணம் (சுமார் 108°) 109.5° ஐவிடச் சற்றுக் குறைவு, ஏனெனில் தனி இரட்டை பிணைப்புகளை நெருக்குகிறது.",
  "x2":"தயாரிப்பு: நைட்ரோ சேர்மங்களின் ஒடுக்கம் (Fe + HCl, அல்லது Pd மேல் H₂: நைட்ரோபென்சீன் → அனிலீன்); ஹாலோஆல்கேன்களின் அம்மோனியாற்பகுப்பு (NH₃ 1°, 2°, 3° அமீன்கள், நான்கிணைய உப்பின் கலவை தருகிறது); LiAlH₄ ஆல் நைட்ரைல்கள் அல்லது அமைடுகளின் ஒடுக்கம்; காப்ரியல் தாலிமைடு தொகுப்பு தூய 1° அமீன்களைத் தருகிறது (அரைல் அமீன்கள் அல்ல); ஹாஃப்மன் புரோமமைடு சிதைவு (அமைடு + Br₂ + NaOH) ஒரு கார்பன் குறைந்த அமீனைத் தருகிறது.",
  "x3":"1°, 2° அமீன்கள் N–H வழியாக ஹைட்ரஜன் பிணைப்பு உருவாக்குகின்றன, எனவே ஒரே மோலார் நிறையில் கொதிநிலை 1° > 2° > 3° (3° இல் N–H இல்லை). N–H…N பிணைப்புகள் O–H…O ஐவிட வலுவற்றவை, எனவே அமீன்கள் ஆல்கஹால்களைவிடக் குறைவாகக் கொதிக்கின்றன. சிறிய அமீன்கள் நீரில் கரைகின்றன. வினைகள்: R–X உடன் ஆல்கைலேற்றம், அமில குளோரைடுகளுடன் அசைலேற்றம் (→ அமைடுகள்), 1° அமீன்களுக்கான கார்பிலமீன் சோதனை (CHCl₃ + KOH துர்நாற்றமுள்ள, நச்சு ஐசோசயனைடு தருகிறது: ஆசிரியர் மட்டும் செய்யும் ஆய்வகச் சோதனை), 1°, 2°, 3° ஐப் பிரித்தறிய ஹின்ஸ்பெர்க் வினைப்பொருள்.",
  "x4":"நைட்ரஸ் அமிலத்துடன் (273–278 K இல் Na⁠NO₂ + HCl) அனிலீன் பென்சீன்டையசோனியம் குளோரைடு தருகிறது; அலிஃபாட்டிக் 1° அமீன்கள் N₂ வாயுவும் ஆல்கஹால்களும் தருகின்றன. –NH₂ வளையத்தை மிகவும் வினைத்திறனுள்ளதாக்குகிறது: புரோமின் நீர் உடனே 2,4,6-டிரைபுரோமோஅனிலீன் தருகிறது, எனவே ஒரே விளைபொருளுக்கு முதலில் –NH₂ அசிட்டைலேற்றப்படுகிறது. டையசோனியம் உப்புகள்: சாண்ட்மேயர் (CuCl, CuBr, CuCN), காட்டர்மன் (Cu + HX) N₂ ஐ Cl, Br அல்லது CN ஆல் மாற்றுகின்றன; KI அயோடோபென்சீன்; நீர் ஃபீனால்; H₃PO₂ பென்சீன்; ஃபீனால் அல்லது அனிலீனுடன் இணைப்பு வண்ண அசோ சாயங்களைத் தருகிறது.",
  "k.list":"முதல்நிலை (1°)|இரண்டாம்நிலை (2°)|மூன்றாம்நிலை (3°)",
  "n.list":"மெத்தனமீன்|N-மெத்தில்மெத்தனமீன்|N,N-டைமெத்தில்மெத்தனமீன்|ஈத்தனமீன்|பென்சீனமீன் (அனிலீன்)|N-மெத்தில்ஈத்தனமீன்",
  "q5":"{f} க்கு ஐயூபிஏசி பெயர் எழுதி அதை வகைப்படுத்துக.",
  "s5a":"N மீதுள்ள கார்பன் தொகுதிகளை எண்ணுக: {k}.",
  "s5b":"நீண்ட சங்கிலி + 'அமீன்'; N மீதுள்ள பிற தொகுதிகளுக்கு N- முன்னொட்டு: {n}.",
  "q6":"கொதிநிலை ஏறுவரிசையில் அமைக்க: {a}, {b}, {c}.",
  "s6.cl":"ஒரே மோலார் நிறை (59 கி/மோல்): 1° க்கு ஹைட்ரஜன் பிணைப்புக்கு இரண்டு N–H, 2° க்கு ஒன்று, 3° க்கு இல்லை.",
  "s6.oh":"ஏறக்குறைய ஒரே மோலார் நிறை: ஆல்கேனில் ஹைட்ரஜன் பிணைப்பு இல்லை; அமீனில் N–H…N; ஆல்கஹாலில் வலுவான O–H…O.",
  "q7":"{m} g {f} Br₂, Na⁠OH உடன் சூடாக்கப்படுகிறது (ஹாஃப்மன் புரோமமைடு சிதைவு). எந்த அமீன் உருவாகும், அதிகபட்சம் எவ்வளவு?",
  "s7b":"n = {m} ÷ {M} = {n} மோல்; C=O கார்பன் கார்பனேட்டாக வெளியேறுகிறது, எனவே அமீனில் ஒரு கார்பன் குறைவு",
  "q8":"பென்சீன்டையசோனியம் குளோரைடு {r} உடன் வினைப்படுத்தப்படுகிறது. என்ன உருவாகும்?",
  "s8.sm":"சாண்ட்மேயர் வினை: காப்பர்(I) உப்பு N₂ வெளியேற உதவி தன் தொகுதியை வளையத்தில் வைக்கிறது.",
  "s8.gt":"காட்டர்மன் வினை: HX உடன் தாமிரத் தூள் N₂ ஐ ஹாலஜனால் மாற்றுகிறது.",
  "s8.ki":"அயோடைடுக்குத் தாமிரம் தேவையில்லை: KI உடன் சூடாக்கினால் அயோடோபென்சீனும் N₂ உம் கிடைக்கின்றன.",
  "s8.hy":"வெதுவெதுப்பான நீர் N₂ ஐ –OH ஆல் மாற்றி ஃபீனால் தருகிறது.",
  "s8.rd":"ஹைப்போபாஸ்பரஸ் அமிலம் N₂ ஐ H ஆல் மாற்றி பென்சீன் தருகிறது.",
  "s8.cp":"இணைப்பு: N₂ அப்படியே இருக்கிறது, டையசோனியம் அயனி ஃபீனாலின் பாரா இடத்துடன் சேர்ந்து ஆரஞ்சு அசோ சாயம் (–N=N–) தருகிறது."
 },
 kn:{
  "x1":"ವರ್ಗೀಕರಣ: 1° R–NH₂, 2° R₂NH, 3° R₃N. ಹೆಸರುಗಳು: ಮೀಥನಮೀನ್ (CH₃NH₂), N-ಮೀಥೈಲ್‌ಮೀಥನಮೀನ್ ((CH₃)₂NH), N,N-ಡೈಮೀಥೈಲ್‌ಮೀಥನಮೀನ್ ((CH₃)₃N), ಬೆಂಜೀನಮೀನ್ (ಅನಿಲೀನ್). ರಚನೆ: N ಒಂದು ಏಕಾಂಗಿ ಜೋಡಿಯೊಂದಿಗೆ sp³, ಆದ್ದರಿಂದ ಅಮೀನ್‌ಗಳು ಪಿರಮಿಡ್ ಆಕಾರ; C–N–H ಕೋನ (ಸುಮಾರು 108°) 109.5° ಗಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆ, ಏಕೆಂದರೆ ಏಕಾಂಗಿ ಜೋಡಿ ಬಂಧಗಳನ್ನು ಹತ್ತಿರ ತಳ್ಳುತ್ತದೆ.",
  "x2":"ತಯಾರಿಕೆ: ನೈಟ್ರೋ ಸಂಯುಕ್ತಗಳ ಅಪಕರ್ಷಣ (Fe + HCl, ಅಥವಾ Pd ಮೇಲೆ H₂: ನೈಟ್ರೋಬೆಂಜೀನ್ → ಅನಿಲೀನ್); ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳ ಅಮೋನೋಲಿಸಿಸ್ (NH₃ 1°, 2°, 3° ಅಮೀನ್ ಮತ್ತು ಚತುರ್ಥ ಲವಣದ ಮಿಶ್ರಣ ನೀಡುತ್ತದೆ); LiAlH₄ ನಿಂದ ನೈಟ್ರೈಲ್ ಅಥವಾ ಅಮೈಡ್ ಅಪಕರ್ಷಣ; ಗ್ಯಾಬ್ರಿಯಲ್ ಥ್ಯಾಲಿಮೈಡ್ ಸಂಶ್ಲೇಷಣೆ ಶುದ್ಧ 1° ಅಮೀನ್ ನೀಡುತ್ತದೆ (ಏರೈಲ್ ಅಮೀನ್ ಅಲ್ಲ); ಹಾಫ್‌ಮನ್ ಬ್ರೋಮಮೈಡ್ ವಿಘಟನೆ (ಅಮೈಡ್ + Br₂ + NaOH) ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ ಅಮೀನ್ ನೀಡುತ್ತದೆ.",
  "x3":"1°, 2° ಅಮೀನ್‌ಗಳು N–H ಮೂಲಕ ಹೈಡ್ರೋಜನ್ ಬಂಧ ರೂಪಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಮೋಲಾರ್ ರಾಶಿಯಲ್ಲಿ ಕುದಿಬಿಂದು 1° > 2° > 3° (3° ನಲ್ಲಿ N–H ಇಲ್ಲ). N–H…N ಬಂಧಗಳು O–H…O ಗಿಂತ ದುರ್ಬಲ, ಆದ್ದರಿಂದ ಅಮೀನ್‌ಗಳು ಆಲ್ಕೋಹಾಲ್‌ಗಿಂತ ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತವೆ. ಸಣ್ಣ ಅಮೀನ್‌ಗಳು ನೀರಿನಲ್ಲಿ ಕರಗುತ್ತವೆ. ಕ್ರಿಯೆಗಳು: R–X ಜೊತೆ ಆಲ್ಕೈಲೀಕರಣ, ಆಮ್ಲ ಕ್ಲೋರೈಡ್ ಜೊತೆ ಏಸೈಲೀಕರಣ (→ ಅಮೈಡ್), 1° ಅಮೀನ್‌ಗಳ ಕಾರ್ಬಿಲಮೀನ್ ಪರೀಕ್ಷೆ (CHCl₃ + KOH ದುರ್ವಾಸನೆಯ, ವಿಷಕಾರಿ ಐಸೋಸಯನೈಡ್ ನೀಡುತ್ತದೆ: ಶಿಕ್ಷಕರು ಮಾತ್ರ ಮಾಡುವ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ), 1°, 2°, 3° ಗುರುತಿಸಲು ಹಿನ್ಸ್‌ಬರ್ಗ್ ಕಾರಕ.",
  "x4":"ನೈಟ್ರಸ್ ಆಮ್ಲದೊಂದಿಗೆ (273–278 K ನಲ್ಲಿ Na⁠NO₂ + HCl) ಅನಿಲೀನ್ ಬೆಂಜೀನ್‌ಡಯಾಜೋನಿಯಂ ಕ್ಲೋರೈಡ್ ನೀಡುತ್ತದೆ; ಆಲಿಫ್ಯಾಟಿಕ್ 1° ಅಮೀನ್‌ಗಳು N₂ ಅನಿಲ ಮತ್ತು ಆಲ್ಕೋಹಾಲ್ ನೀಡುತ್ತವೆ. –NH₂ ಉಂಗುರವನ್ನು ಬಹಳ ಕ್ರಿಯಾಶೀಲಗೊಳಿಸುತ್ತದೆ: ಬ್ರೋಮಿನ್ ನೀರು ತಕ್ಷಣ 2,4,6-ಟ್ರೈಬ್ರೋಮೋಅನಿಲೀನ್ ನೀಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದೇ ಉತ್ಪನ್ನಕ್ಕೆ ಮೊದಲು –NH₂ ಅನ್ನು ಅಸಿಟೈಲೀಕರಿಸುತ್ತಾರೆ. ಡಯಾಜೋನಿಯಂ ಲವಣಗಳು: ಸ್ಯಾಂಡ್‌ಮೇಯರ್ (CuCl, CuBr, CuCN), ಗ್ಯಾಟರ್‌ಮನ್ (Cu + HX) N₂ ಅನ್ನು Cl, Br ಅಥವಾ CN ನಿಂದ ಬದಲಿಸುತ್ತವೆ; KI ಅಯೋಡೋಬೆಂಜೀನ್; ನೀರು ಫಿನಾಲ್; H₃PO₂ ಬೆಂಜೀನ್; ಫಿನಾಲ್ ಅಥವಾ ಅನಿಲೀನ್ ಜೊತೆ ಜೋಡಣೆ ಬಣ್ಣದ ಅಜೋ ವರ್ಣಗಳನ್ನು ನೀಡುತ್ತದೆ.",
  "k.list":"ಪ್ರಾಥಮಿಕ (1°)|ದ್ವಿತೀಯ (2°)|ತೃತೀಯ (3°)",
  "n.list":"ಮೀಥನಮೀನ್|N-ಮೀಥೈಲ್‌ಮೀಥನಮೀನ್|N,N-ಡೈಮೀಥೈಲ್‌ಮೀಥನಮೀನ್|ಈಥನಮೀನ್|ಬೆಂಜೀನಮೀನ್ (ಅನಿಲೀನ್)|N-ಮೀಥೈಲ್‌ಈಥನಮೀನ್",
  "q5":"{f} ಗೆ ಐಯುಪಿಎಸಿ ಹೆಸರು ಬರೆದು ಅದನ್ನು ವರ್ಗೀಕರಿಸಿ.",
  "s5a":"N ಮೇಲಿನ ಕಾರ್ಬನ್ ಗುಂಪುಗಳನ್ನು ಎಣಿಸಿ: {k}.",
  "s5b":"ಉದ್ದದ ಸರಪಳಿ + 'ಅಮೀನ್'; N ಮೇಲಿನ ಇತರ ಗುಂಪುಗಳಿಗೆ N- ಪೂರ್ವಪ್ರತ್ಯಯ: {n}.",
  "q6":"ಕುದಿಬಿಂದುವಿನ ಏರಿಕೆಯ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: {a}, {b}, {c}.",
  "s6.cl":"ಒಂದೇ ಮೋಲಾರ್ ರಾಶಿ (59 ಗ್ರಾಂ/ಮೋಲ್): 1° ಗೆ ಹೈಡ್ರೋಜನ್ ಬಂಧಕ್ಕೆ ಎರಡು N–H, 2° ಗೆ ಒಂದು, 3° ಗೆ ಇಲ್ಲ.",
  "s6.oh":"ಬಹುತೇಕ ಒಂದೇ ಮೋಲಾರ್ ರಾಶಿ: ಆಲ್ಕೇನ್‌ನಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಬಂಧ ಇಲ್ಲ; ಅಮೀನ್‌ನಲ್ಲಿ N–H…N; ಆಲ್ಕೋಹಾಲ್‌ನಲ್ಲಿ ಬಲವಾದ O–H…O.",
  "q7":"{m} g {f} ಅನ್ನು Br₂ ಮತ್ತು Na⁠OH ಜೊತೆ ಬಿಸಿಮಾಡಲಾಗುತ್ತದೆ (ಹಾಫ್‌ಮನ್ ಬ್ರೋಮಮೈಡ್ ವಿಘಟನೆ). ಯಾವ ಅಮೀನ್ ಉಂಟಾಗುತ್ತದೆ, ಗರಿಷ್ಠ ಎಷ್ಟು?",
  "s7b":"n = {m} ÷ {M} = {n} ಮೋಲ್; C=O ಕಾರ್ಬನ್ ಕಾರ್ಬೊನೇಟ್ ಆಗಿ ಹೊರಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅಮೀನ್‌ನಲ್ಲಿ ಒಂದು ಕಾರ್ಬನ್ ಕಡಿಮೆ",
  "q8":"ಬೆಂಜೀನ್‌ಡಯಾಜೋನಿಯಂ ಕ್ಲೋರೈಡ್ ಅನ್ನು {r} ಜೊತೆ ವರ್ತಿಸಲಾಗುತ್ತದೆ. ಏನು ಉಂಟಾಗುತ್ತದೆ?",
  "s8.sm":"ಸ್ಯಾಂಡ್‌ಮೇಯರ್ ಕ್ರಿಯೆ: ಕಾಪರ್(I) ಲವಣ N₂ ಹೊರಹೋಗಲು ಸಹಾಯ ಮಾಡಿ ತನ್ನ ಗುಂಪನ್ನು ಉಂಗುರದ ಮೇಲೆ ಇರಿಸುತ್ತದೆ.",
  "s8.gt":"ಗ್ಯಾಟರ್‌ಮನ್ ಕ್ರಿಯೆ: HX ಜೊತೆ ತಾಮ್ರದ ಪುಡಿ N₂ ಅನ್ನು ಹ್ಯಾಲೋಜನ್‌ನಿಂದ ಬದಲಿಸುತ್ತದೆ.",
  "s8.ki":"ಅಯೋಡೈಡ್‌ಗೆ ತಾಮ್ರ ಬೇಕಿಲ್ಲ: KI ಜೊತೆ ಬಿಸಿಮಾಡಿದರೆ ಅಯೋಡೋಬೆಂಜೀನ್ ಮತ್ತು N₂ ಉಂಟಾಗುತ್ತವೆ.",
  "s8.hy":"ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರು N₂ ಅನ್ನು –OH ನಿಂದ ಬದಲಿಸಿ ಫಿನಾಲ್ ನೀಡುತ್ತದೆ.",
  "s8.rd":"ಹೈಪೋಫಾಸ್ಫರಸ್ ಆಮ್ಲ N₂ ಅನ್ನು H ನಿಂದ ಬದಲಿಸಿ ಬೆಂಜೀನ್ ನೀಡುತ್ತದೆ.",
  "s8.cp":"ಜೋಡಣೆ: N₂ ಉಳಿಯುತ್ತದೆ, ಡಯಾಜೋನಿಯಂ ಅಯಾನು ಫಿನಾಲ್‌ನ ಪ್ಯಾರಾ ಸ್ಥಾನಕ್ಕೆ ಸೇರಿ ಕಿತ್ತಳೆ ಅಜೋ ವರ್ಣ (–N=N–) ನೀಡುತ್ತದೆ."
 }
};
const addX=o=>{ Object.keys(XI).forEach(l=>{ const t=XI[l]; Object.keys(t).forEach(k=>{ o[l][k]=(l==='en'||l==='es')?t[k]:t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:XF(m)); }); }); return o; };
TB.topic({
id:ID, subj:'chem', ord:65, short:"R–NH₂ + H⁺ → R–NH₃⁺",
hint:[],
route:[{re:'(?<!vit)amin[ae]s?\\b|anilin|basicity|basicidad|basic strength|fuerza b[aá]sica', kw:'amw', s:20}],   // beats Ionic Equilibrium (Kb, weak base) and Biomolecules (amino)
formula:'R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻ · Kb = [R–NH₃⁺][OH⁻] ÷ [R–NH₂]',
params:{ a:{l:'p.a',choice:AM}, C:{l:'p.C',u:'M',min:0.001,max:1,step:0.001} },
examples:[
  {id:'fish',set:{a:'(CH₃)₃N',C:0.01}},
  {id:'dye',set:{a:'C₆H₅–NH₂',C:0.1}},
  {id:'drug',set:{a:'(CH₃)₂NH',C:0.05}},
  {id:'order',set:{a:'CH₃–NH₂',C:0.1}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.a'),r.f],[PK,fmt(r.pk,2)],['Kb',sci(r.Kb)],['[OH⁻]',sci(r.x)+' M'],['pH',fmt(r.ph,2)],[tx('v.al'),fmt(r.al)+' %']]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), home={fish:3,dye:4,drug:2,order:1}[ex.id];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers, formulas and names are filled in with {placeholders}.
  const v={nm:S('n'+r.i),f:r.f,C:fmt(r.C),pK:'pKb',pk:fmt(r.pk,2),al:fmt(r.al,r.al<10?1:0),ph:fmt(r.ph,2)};
  out.push((home===r.i&&['fish','dye','drug','order'].includes(ex.id)?S(ex.id)+' ':'')+S('board',v));
  out.push(S('base'));
  out.push(S('why'+r.i)+' '+S('pkb',v));
  out.push(S(r.al<0.1?'few':'about',v));
  if(ex.id==='fish'&&home===r.i) out.push(S('lemon'));
  out.push(S(r.i===4?'tryDi':'tryAn'));
  return out; },
talk(p,r,ex){ const v={c:fmt(r.C),f:r.f,pk:fmt(r.pk,2),kb:sci(r.Kb),x:sci(r.x),ph:fmt(r.ph,2),al:fmt(r.al)};
  return [tx('t1',v),tx('t2.'+r.i),tx('t3'),tx('t4.'+ex.id)].concat(xTalk(p,r,ex)); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const T=t>=999?1:(t%6)/5;
  c.fillStyle=THEME.panel; rr(c,16,16,600,370,14); c.fill(); rr(c,630,16,314,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting (top right of the left panel)
  const px=548, py=84;
  if(ex.id==='fish'){ c.fillStyle='#90a4ae'; c.beginPath(); c.ellipse(px,py,40,16,0,0,7); c.fill(); c.beginPath(); c.moveTo(px+36,py); c.lineTo(px+56,py-14); c.lineTo(px+56,py+14); c.closePath(); c.fill();
    c.fillStyle='#263238'; c.beginPath(); c.arc(px-26,py-3,3,0,7); c.fill(); for(let k=0;k<3;k++){ c.strokeStyle='rgba(165,214,167,0.7)'; c.lineWidth=3; c.beginPath(); const y0=py-26-k*8-((t*10)%8); c.moveTo(px-10+k*12,y0); c.quadraticCurveTo(px-4+k*12,y0-8,px-10+k*12,y0-16); c.stroke(); } }
  else if(ex.id==='dye'){ ['#e53935','#fdd835','#1e88e5'].forEach((col,k)=>{ c.fillStyle=col; rr(c,px-46+k*32,py-30+6*Math.sin(t*2+k),26,64,4); c.fill(); }); }
  else if(ex.id==='drug'){ c.fillStyle='#eceff1'; rr(c,px-34,py-34,68,76,8); c.fill(); c.fillStyle='#43a047'; c.fillRect(px-6,py-22,12,36); c.fillRect(px-18,py-10,36,12);
    c.save(); c.translate(px+30,py+34); c.rotate(0.6+0.1*Math.sin(t)); c.fillStyle='#ef5350'; rr(c,-16,-7,16,14,7); c.fill(); c.fillStyle='#fff'; rr(c,0,-7,16,14,7); c.fill(); c.restore(); }
  else { ['#81d4fa','#4fc3f7','#29b6f6','#0288d1'].forEach((col,k)=>{ c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(px-48+k*24,py-30,16,56); c.fillStyle=col; c.fillRect(px-47+k*24,py-30+56*(0.5-0.15*k)+2*Math.sin(t+k),14,56*(0.5+0.15*k)-2); }); }
  const atom=(x,y,R,fill,txt,tc)=>{ c.fillStyle=fill; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); if(txt){ c.fillStyle=tc||'#fff'; c.font='800 '+Math.round(R*0.72)+'px '+CF; c.fillText(txt,x,y+1,R*2.4); } };
  const line=(x1,y1,x2,y2,col,w)=>{ c.strokeStyle=col; c.lineWidth=w||5; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); };
  // the amine: N with three groups and its lone pair (top)
  const nx=230, ny=220, a=ease(T/0.45), b=ease((T-0.45)/0.3), an=r.i===4, gr=[[-80,50],[80,50],[0,90]];
  const grp=k=>an?(k===0?'ring':'H'):(k<NR[r.i]?'CH₃':'H');
  gr.forEach(([dx,dy],k)=>{ const g=grp(k); line(nx,ny,nx+dx,ny+dy,THEME.muted,4);
    if(g==='ring'){ c.strokeStyle='#8d6e63'; c.lineWidth=4; c.beginPath(); for(let j=0;j<=6;j++){ const q=j*Math.PI/3; c.lineTo(nx+dx-26+26*Math.cos(q),ny+dy+26*Math.sin(q)); } c.stroke(); c.beginPath(); c.arc(nx+dx-26,ny+dy,13,0,7); c.stroke(); }
    else atom(nx+dx,ny+dy,g==='H'?14:24,g==='H'?'#eceff1':'#78909c',g,g==='H'?'#37474f':'#fff');
    if(g==='CH₃'){ const ax=nx+dx*0.62, ay=ny+dy*0.62; c.fillStyle=THEME.good; c.font='800 14px '+CF; c.fillText('→',ax+(dx<0?-2:dx>0?2:12),ay); } });
  if(an){ const s=0.5+0.5*Math.sin(t*3); c.strokeStyle='rgba(255,201,77,'+(0.4+0.4*s)+')'; c.lineWidth=3; c.beginPath(); c.moveTo(nx-10,ny-30); c.quadraticCurveTo(nx-60,ny-10,nx-96,ny+38); c.stroke(); }
  const lp=an?0.45:1;
  if(b<0.5){ c.fillStyle='rgba(255,201,77,'+(0.35*lp)+')'; c.beginPath(); c.ellipse(nx,ny-38,16,24,0,0,7); c.fill(); c.fillStyle=THEME.gold; c.globalAlpha=lp; c.beginPath(); c.arc(nx-6,ny-40,4,0,7); c.arc(nx+6,ny-40,4,0,7); c.fill(); c.globalAlpha=1; }
  else { line(nx,ny,nx,ny-62,THEME.muted,4); atom(nx,ny-62,14,'#eceff1','H','#37474f'); label(c,'+',nx+26,ny-26,THEME.gold,16); }
  atom(nx,ny,24,'#3949ab','N');
  // water gives up H⁺; OH⁻ drifts away
  const wx=nx+190-170*a*(b<0.5?1:0)-(b>=0.5?0:0), wy=ny-120+20*a;
  if(b<0.5){ atom(wx+10,wy,20,'#e53935','O'); atom(wx-14,wy+16,11,'#eceff1','H','#37474f'); atom(wx+34,wy+14,11,'#eceff1','H','#37474f'); if(a>0.6) label(c,'H⁺',nx+30,ny-80,THEME.gold,14); }
  else { const ox=nx+80+120*b, oy=ny-110; atom(ox,oy,20,'#e53935','OH⁻'); }
  const frac=clamp(r.al/100,0,1);
  label(c,tx(b<0.5?'c.lp':'c.prot'),316,34,THEME.ink,16);
  label(c,r.f+' + H₂O ⇌ '+(r.i===0?'NH₄⁺':r.i===2?'(CH₃)₂NH₂⁺':r.i===3?'(CH₃)₃NH⁺':r.f.replace('NH₂','NH₃⁺'))+' + OH⁻',316,362,THEME.vel,15);
  // share of molecules protonated: 20 dots
  for(let k=0;k<20;k++){ const on=k<Math.round(20*frac*clamp(T*1.5,0,1))||(frac>0&&k===0&&T>0.6); c.fillStyle=on?THEME.force:THEME.grid; c.beginPath(); c.arc(420+(k%5)*30,220+Math.floor(k/5)*28,9,0,7); c.fill(); }
  label(c,tx('c.share')+' '+fmt(r.al)+' %',480,330,THEME.force,14);
  // right panel: basicity ladder (bar = 10 − pKb) and pH meter
  label(c,tx('c.ladder'),787,36,THEME.ink,15); const grow=t>=999?1:clamp((t%6)/2,0,1);
  const order=[2,1,3,0,4], lab=['NH₃','CH₃NH₂','(CH₃)₂NH','(CH₃)₃N','C₆H₅NH₂'];
  order.forEach((j,k)=>{ const y=72+k*44, w=(10-PKB[j])*22*grow, on=j===r.i; c.fillStyle=on?THEME.gold:THEME.vel; c.globalAlpha=on?1:0.55; c.fillRect(760,y,w,24); c.globalAlpha=1;
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='right'; c.fillText(lab[j],754,y+12,110); c.textAlign='left'; c.fillText(fmt(PKB[j],2),764+w,y+12); c.textAlign='center'; });
  const phx=787, phy=320, ang=Math.PI*(1-clamp((r.ph-7)/7,0,1)*grow); c.strokeStyle=THEME.muted; c.lineWidth=10; c.beginPath(); c.arc(phx,phy,46,Math.PI,2*Math.PI); c.stroke();
  c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(phx,phy); c.lineTo(phx-40*Math.cos(ang),phy-40*Math.sin(ang)); c.stroke(); label(c,'pH '+fmt(r.ph,2),phx,phy+24,THEME.gold,15);
  // cards
  const cards=[[PK,fmt(r.pk,2)],['[OH⁻]',sci(r.x)+' M'],['pH',fmt(r.ph,2)],[tx('v.al'),fmt(r.al)+' %']];
  cards.forEach(([a2,b2],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a2,x+110,430,205); c.fillStyle=i===2?THEME.gold:THEME.ink; c.font='900 24px '+CF; c.fillText(b2,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{c:fmt(r.C),f:r.f,pk:fmt(r.pk,2)}),steps:[`Kb = 10^(−${fmt(r.pk,2)}) = ${sci(r.Kb)}`,`x² ÷ (${fmt(r.C)} − x) = ${sci(r.Kb)} → x = [OH⁻] = ${sci(r.x)} M`,`${POH} = −log(${sci(r.x)}) = ${fmt(r.poh,2)} → pH = 14 − ${fmt(r.poh,2)} = ${fmt(r.ph,2)}`],ans:'pH = '+fmt(r.ph,2)};
  const [k2,c2]=pick([[4e-4,0.25],[5e-4,0.2],[2.5e-4,0.4],[1.8e-5,0.05],[4.5e-4,0.02]]), x2=Math.sqrt(k2*c2), ph2=14+Math.log10(x2);
  const q2={q:tx('q2',{k:sci(k2),c:c2}),steps:[`[OH⁻] ≈ √(Kb × C) = √(${sci(k2)} × ${c2}) = ${sci(x2)} M`,`${POH} = ${fmt(-Math.log10(x2),2)} → pH = ${fmt(ph2,2)}`],ans:'pH ≈ '+fmt(ph2,2)};
  const [m3,e3]=pick([[4.2,4],[5.4,4],[1.8,5],[4.3,10],[6.5,4]]), pk3=e3-Math.log10(m3);
  const q3={q:tx('q3',{k:fmt(m3)+' × 10'+String(-e3).split('').map(d=>SUP[d]).join('')}),steps:[`${PK} = −log(Kb)`,`−log(${fmt(m3)} × 10^−${e3}) = ${e3} − ${fmt(Math.log10(m3),3)} = ${fmt(pk3,2)}`],ans:PK+' = '+fmt(pk3,2)};
  const [i4,j4]=pick([[2,0],[1,4],[0,4],[2,3],[3,0]]), d4=PKB[j4]-PKB[i4], f4=Math.pow(10,d4);
  const q4={q:tx('q4',{a:AM[i4],pa:fmt(PKB[i4],2),b:AM[j4],pb:fmt(PKB[j4],2)}),steps:[tx('s4a'),`10^(${fmt(PKB[j4],2)} − ${fmt(PKB[i4],2)}) = 10^${fmt(d4,2)} ≈ ${sci(f4)}`],ans:tx('a4',{a:AM[i4],r:sci(f4)})};
  return [cur,q2,q3,q4].concat(xProb(p,r,ex));
},
parse(q,nums,setP,x){ const KW=x.KW;
  for(const i of [4,3,2,1,0]) if(x.has(q,KW['a'+i])){ setP('a',AM[i],tx('p.a')+': '+AM[i]); break; }
  const raw=x.raw.toLowerCase().replace(/\s+/g,''); if(/c6h5nh2/.test(raw)) setP('a',AM[4],tx('p.a')+': '+AM[4]); else if(/\(ch3\)3n/.test(raw)) setP('a',AM[3],tx('p.a')+': '+AM[3]); else if(/\(ch3\)2nh/.test(raw)) setP('a',AM[2],tx('p.a')+': '+AM[2]); else if(/ch3nh2/.test(raw)) setP('a',AM[1],tx('p.a')+': '+AM[1]);
  nums.forEach(n=>{ const pre=x.raw[n.at-1]||' ', a=after(x,n);
    if(/[a-zऀ-೿)₀-₉]/i.test(pre)||n.v<0){ if(!n.kind) n.kind='used'; return; }
    if((n.kind==='length'&&n.u==='m')||(!n.kind&&(KW.molw||[]).some(w=>a.startsWith(w)))){ setP('C',n.v); n.kind='used'; } }); },
tests:[
  ["en","fish smell at the market: trimethylamine, an amine, 0.01 M","fish",{"a":"(CH₃)₃N","C":0.01}],
  ["en","aniline for dyes: 0.1 M solution, the lone pair is spread into the ring","dye",{"a":"C₆H₅–NH₂","C":0.1}],
  ["en","drug molecule with an amine group: dimethylamine 0.05 M","drug",{"a":"(CH₃)₂NH","C":0.05}],
  ["en","basicity order of amines: methylamine 0.1 M","order",{"a":"CH₃–NH₂","C":0.1}],
  ["es","olor a pescado en el mercado: trimetilamina 0.02 M","fish",{"a":"(CH₃)₃N","C":0.02}],
  ["es","orden de basicidad de las aminas: amoníaco 0.1 mol/L","order",{"a":"NH₃","C":0.1}],
  ["hi","ऐनिलीन से रंजक: 0.1 M विलयन, ऐमीन की क्षारकता","dye",{"a":"C₆H₅–NH₂","C":0.1}],
  ["te","చేపల వాసన: ట్రైమిథైల్ అమైన్ 0.01 M","fish",{"a":"(CH₃)₃N","C":0.01}],
  ["ta","அமீன்களின் காரத்தன்மை வரிசை: மெத்தில் அமீன் 0.1 M","order",{"a":"CH₃–NH₂","C":0.1}],
  ["kn","ಔಷಧ ಅಣುವಿನಲ್ಲಿ ಅಮೈನ್: ಡೈಮೀಥೈಲ್ ಅಮೈನ್ 0.05 M","drug",{"a":"(CH₃)₂NH","C":0.05}]
],
i18n:addX({
 en:{
  "sw.n0":"ammonia","sw.n1":"methylamine","sw.n2":"dimethylamine","sw.n3":"trimethylamine","sw.n4":"aniline","sw.fish":"The smell of fish comes mostly from trimethylamine.","sw.dye":"Many cloth dyes are made starting from aniline.","sw.drug":"Many medicines contain amine groups.","sw.order":"In the lab we compare how strong different amines are as bases.","sw.board":"Board: {nm} ({f}) in water at {C} M (moles per litre: how concentrated).","sw.base":"An amine is a <b>base</b>: its nitrogen has a spare pair of electrons that grabs H⁺ from water. That leaves OH⁻ behind, which makes the water basic (pH above 7).","sw.why0":"Ammonia is the reference base.","sw.why1":"Its CH₃ group pushes electrons onto the nitrogen, so it grabs H⁺ more easily: stronger than ammonia.","sw.why2":"Two CH₃ groups push even more: the strongest base here.","sw.why3":"Three CH₃ groups push electrons, but they crowd the nitrogen, so in water it is a little weaker than dimethylamine (still stronger than ammonia).","sw.why4":"The benzene ring pulls the spare pair into itself, so aniline is a much <b>weaker</b> base.","sw.pkb":"{pK} = {pk} (a base score: smaller = stronger).","sw.few":"Fewer than 1 in 1,000 molecules grab an H⁺, so the pH is <b>{ph}</b>.","sw.about":"About {al} in 100 molecules grab an H⁺, so the pH is <b>{ph}</b>.","sw.lemon":"Lemon juice turns it into a salt that cannot evaporate, so the smell fades.","sw.tryDi":"Try it: pick dimethylamine and watch the pH jump up.","sw.tryAn":"Try it: pick aniline and watch the pH drop toward 7.",
  "name":"Amines & Basicity",
  "fsub":"the lone pair on N accepts H⁺: the more available it is, the stronger the base and the smaller p⁠Kb (M = mol/L)",
  "idea":"Amines are ammonia with one, two or three H atoms replaced by alkyl or aryl groups. The N atom keeps a lone pair of electrons, which can accept H⁺, so amines are bases: R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻. Alkyl groups push electrons towards N (+I effect), so alkylamines are stronger bases than NH₃. In water, hydrogen bonding of the ion with water also matters, giving (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃. In aniline the lone pair is spread into the benzene ring by resonance, so aniline is a much weaker base. A smaller p⁠Kb means a stronger base.",
  "p.a":"amine","p.C":"concentration C",
  "ex.fish":"🐟 Fish smell (trimethylamine)","ex.dye":"🎨 Dyes from aniline","ex.drug":"💊 Amines in drug molecules","ex.order":"🧪 Basicity order (school lab)",
  "v.a":"amine","v.al":"molecules protonated",
  "t1":"{c} M {f}: p⁠Kb = {pk}, so Kb = {kb}. [OH⁻] = {x} M and pH = {ph}; {al}% of the molecules have taken an H⁺.",
  "t2.0":"Ammonia is the reference base (p⁠Kb 4.75). Replacing its H atoms with alkyl groups makes stronger bases; replacing one with a benzene ring makes a much weaker one.",
  "t2.1":"The CH₃ group pushes electrons towards N (+I effect), so the lone pair is shared more easily: methylamine is a stronger base than NH₃.",
  "t2.2":"Two CH₃ groups push even more electron density onto N, and the ion (CH₃)₂NH₂⁺ can still hydrogen-bond with water through two H atoms: the strongest of these bases in water.",
  "t2.3":"Three CH₃ groups push electrons in, but they crowd the N and the ion (CH₃)₃NH⁺ has only one H to hydrogen-bond with water, so in water it is weaker than (CH₃)₂NH.",
  "t2.4":"In aniline the lone pair is spread into the benzene ring (resonance), so it is far less available: aniline is tens of thousands of times weaker a base than NH₃.",
  "t3":"Ask: why is an amine a base? (Its N has a lone pair that accepts H⁺. The more available the lone pair, the stronger the base and the smaller p⁠Kb.)",
  "t4.fish":"The smell of fish comes mostly from trimethylamine. Lemon juice or vinegar turns it into a salt, (CH₃)₃NH⁺, which does not evaporate, so the smell fades.",
  "t4.dye":"Aniline is the starting point of azo dyes: in factories it is turned into a diazonium salt that couples with another ring to give bright colours for cloth.",
  "t4.drug":"Many medicines contain amine groups. They are often sold as hydrochloride salts (R–NH₃⁺ Cl⁻) because the ionic form dissolves better in water. (General chemistry, not medical advice.)",
  "t4.order":"Basicity order in water: (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃ ≫ C₆H₅–NH₂. Compare equal concentrations: the smaller p⁠Kb gives the higher pH.",
  "c.lp":"lone pair accepts H⁺","c.prot":"amine is protonated","c.share":"protonated:","c.ladder":"basicity (10 − p⁠Kb)",
  "q1":"On the board: a {c} M solution of {f} (p⁠Kb = {pk}). Find [OH⁻] and the pH.",
  "q2":"An amine has Kb = {k}. Find the pH of a {c} M solution (use [OH⁻] ≈ √(Kb × C)).",
  "q3":"An amine has Kb = {k}. What is its p⁠Kb?",
  "q4":"{a} has p⁠Kb = {pa} and {b} has p⁠Kb = {pb}. Which is the stronger base, and how many times larger is its Kb?",
  "s4a":"smaller p⁠Kb → larger Kb → stronger base; ratio of Kb = 10^(difference)",
  "a4":"{a}, Kb about {r} times larger"
 },
 es:{
  "sw.n0":"amoníaco","sw.n1":"metilamina","sw.n2":"dimetilamina","sw.n3":"trimetilamina","sw.n4":"anilina","sw.fish":"El olor del pescado viene sobre todo de la trimetilamina.","sw.dye":"Muchos tintes de tela se fabrican a partir de la anilina.","sw.drug":"Muchos medicamentos contienen grupos amino.","sw.order":"En el laboratorio comparamos qué tan fuertes son distintas aminas como bases.","sw.board":"En la pizarra: {nm} ({f}) en agua a {C} M (moles por litro: qué tan concentrada).","sw.base":"Una amina es una <b>base</b>: su nitrógeno tiene un par de electrones libre que atrapa H⁺ del agua. Eso deja OH⁻, que vuelve básica el agua (pH por encima de 7).","sw.why0":"El amoníaco es la base de referencia.","sw.why1":"Su grupo CH₃ empuja electrones hacia el nitrógeno, así que atrapa H⁺ con más facilidad: más fuerte que el amoníaco.","sw.why2":"Dos grupos CH₃ empujan todavía más: la base más fuerte de aquí.","sw.why3":"Tres grupos CH₃ empujan electrones, pero amontonan el nitrógeno, así que en agua es un poco más débil que la dimetilamina (aunque más fuerte que el amoníaco).","sw.why4":"El anillo de benceno atrae hacia sí el par libre, así que la anilina es una base mucho más <b>débil</b>.","sw.pkb":"{pK} = {pk} (una nota de basicidad: más pequeño = más fuerte).","sw.few":"Menos de 1 de cada 1,000 moléculas atrapa un H⁺, así que el pH es <b>{ph}</b>.","sw.about":"Unas {al} de cada 100 moléculas atrapan un H⁺, así que el pH es <b>{ph}</b>.","sw.lemon":"El jugo de limón la convierte en una sal que no se evapora, y el olor se va.","sw.tryDi":"Pruébalo: elige dimetilamina y mira cómo sube el pH.","sw.tryAn":"Pruébalo: elige anilina y mira cómo el pH baja hacia 7.",
  "name":"Aminas y basicidad",
  "fsub":"el par libre del N acepta H⁺: cuanto más disponible está, más fuerte es la base y menor el p⁠Kb (M = mol/L)",
  "idea":"Las aminas son amoníaco con uno, dos o tres H cambiados por grupos alquilo o arilo. El N conserva un par de electrones libre que puede aceptar H⁺, así que las aminas son bases: R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻. Los grupos alquilo empujan electrones hacia el N (efecto +I), por eso las alquilaminas son bases más fuertes que el NH₃. En agua también cuenta el puente de hidrógeno del ion con el agua, y el orden es (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃. En la anilina el par libre se reparte en el anillo de benceno por resonancia, así que es una base mucho más débil. Un p⁠Kb menor significa una base más fuerte.",
  "p.a":"amina","p.C":"concentración C",
  "ex.fish":"🐟 Olor a pescado (trimetilamina)","ex.dye":"🎨 Colorantes a partir de anilina","ex.drug":"💊 Aminas en moléculas de fármacos","ex.order":"🧪 Orden de basicidad (laboratorio escolar)",
  "v.a":"amina","v.al":"moléculas protonadas",
  "t1":"{c} M de {f}: p⁠Kb = {pk}, así que Kb = {kb}. [OH⁻] = {x} M y pH = {ph}; el {al}% de las moléculas ha tomado un H⁺.",
  "t2.0":"El amoníaco es la base de referencia (p⁠Kb 4.75). Cambiar sus H por grupos alquilo da bases más fuertes; cambiar uno por un anillo de benceno da una mucho más débil.",
  "t2.1":"El grupo CH₃ empuja electrones hacia el N (efecto +I), así que el par libre se comparte con más facilidad: la metilamina es más básica que el NH₃.",
  "t2.2":"Dos grupos CH₃ empujan aún más densidad electrónica hacia el N, y el ion (CH₃)₂NH₂⁺ todavía forma puentes de hidrógeno con el agua por dos H: es la más fuerte de estas bases en agua.",
  "t2.3":"Tres grupos CH₃ empujan electrones, pero amontonan el N y el ion (CH₃)₃NH⁺ solo tiene un H para formar puentes de hidrógeno con el agua, así que en agua es más débil que (CH₃)₂NH.",
  "t2.4":"En la anilina el par libre se reparte en el anillo de benceno (resonancia) y está mucho menos disponible: la anilina es decenas de miles de veces menos básica que el NH₃.",
  "t3":"Pregunta: ¿por qué una amina es una base? (Su N tiene un par libre que acepta H⁺. Cuanto más disponible está, más fuerte es la base y menor el p⁠Kb.)",
  "t4.fish":"El olor a pescado viene sobre todo de la trimetilamina. El jugo de limón o el vinagre la convierten en una sal, (CH₃)₃NH⁺, que no se evapora, y el olor baja.",
  "t4.dye":"La anilina es el punto de partida de los colorantes azoicos: en las fábricas se convierte en una sal de diazonio que se une a otro anillo y da colores vivos para la tela.",
  "t4.drug":"Muchos medicamentos tienen grupos amina. Suelen venderse como clorhidratos (R–NH₃⁺ Cl⁻) porque la forma iónica se disuelve mejor en agua. (Química general, no es consejo médico.)",
  "t4.order":"Orden de basicidad en agua: (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃ ≫ C₆H₅–NH₂. Con la misma concentración, el menor p⁠Kb da el pH más alto.",
  "c.lp":"el par libre acepta H⁺","c.prot":"la amina se protona","c.share":"protonadas:","c.ladder":"basicidad (10 − p⁠Kb)",
  "q1":"En la pizarra: una disolución {c} M de {f} (p⁠Kb = {pk}). Halla [OH⁻] y el pH.",
  "q2":"Una amina tiene Kb = {k}. Halla el pH de una disolución {c} M (usa [OH⁻] ≈ √(Kb × C)).",
  "q3":"Una amina tiene Kb = {k}. ¿Cuál es su p⁠Kb?",
  "q4":"{a} tiene p⁠Kb = {pa} y {b} tiene p⁠Kb = {pb}. ¿Cuál es la base más fuerte y cuántas veces mayor es su Kb?",
  "s4a":"p⁠Kb menor → Kb mayor → base más fuerte; la razón de Kb = 10^(diferencia)",
  "a4":"{a}, Kb unas {r} veces mayor"
 },
 hi:{
  "sw.n0":"अमोनिया","sw.n1":"मेथिलऐमीन","sw.n2":"डाइमेथिलऐमीन","sw.n3":"ट्राइमेथिलऐमीन","sw.n4":"ऐनिलीन","sw.fish":"मछली की गंध ज़्यादातर ट्राइमेथिलऐमीन से आती है।","sw.dye":"कपड़ों के कई रंजक ऐनिलीन से शुरू करके बनाए जाते हैं।","sw.drug":"कई दवाओं में ऐमीन समूह होते हैं।","sw.order":"प्रयोगशाला में हम तुलना करते हैं कि अलग-अलग ऐमीन क्षारक के रूप में कितने प्रबल हैं।","sw.board":"बोर्ड पर: पानी में {nm} ({f}), सांद्रता {C} M (मोल प्रति लीटर: कितना गाढ़ा)।","sw.base":"ऐमीन एक <b>क्षारक</b> है: उसके नाइट्रोजन पर इलेक्ट्रॉनों का एक फ़ालतू जोड़ा होता है जो पानी से H⁺ पकड़ लेता है। इससे OH⁻ बचता है, जो पानी को क्षारीय बनाता है (pH 7 से ऊपर)।","sw.why0":"अमोनिया तुलना के लिए मानक क्षारक है।","sw.why1":"इसका CH₃ समूह नाइट्रोजन की ओर इलेक्ट्रॉन धकेलता है, इसलिए यह H⁺ आसानी से पकड़ता है: अमोनिया से प्रबल।","sw.why2":"दो CH₃ समूह और ज़्यादा धकेलते हैं: यहाँ का सबसे प्रबल क्षारक।","sw.why3":"तीन CH₃ समूह इलेक्ट्रॉन धकेलते हैं, पर नाइट्रोजन के पास भीड़ कर देते हैं, इसलिए पानी में यह डाइमेथिलऐमीन से थोड़ा दुर्बल है (फिर भी अमोनिया से प्रबल)।","sw.why4":"बेंज़ीन वलय फ़ालतू जोड़े को अपनी ओर खींच लेता है, इसलिए ऐनिलीन बहुत <b>दुर्बल</b> क्षारक है।","sw.pkb":"{pK} = {pk} (क्षारक का अंक: छोटा = प्रबल)।","sw.few":"1,000 में से 1 से भी कम अणु H⁺ पकड़ते हैं, इसलिए pH <b>{ph}</b> है।","sw.about":"100 में से लगभग {al} अणु H⁺ पकड़ते हैं, इसलिए pH <b>{ph}</b> है।","sw.lemon":"नींबू का रस इसे ऐसे लवण में बदल देता है जो उड़ नहीं सकता, इसलिए गंध कम हो जाती है।","sw.tryDi":"करके देखें: डाइमेथिलऐमीन चुनें और pH को ऊपर उछलते देखें।","sw.tryAn":"करके देखें: ऐनिलीन चुनें और pH को 7 की ओर गिरते देखें।",
  "name":"ऐमीन और क्षारकता",
  "fsub":"N का एकाकी युग्म H⁺ ग्रहण करता है: यह जितना उपलब्ध, क्षारक उतना प्रबल और p⁠Kb उतना कम (M = मोल/लीटर)",
  "idea":"ऐमीन अमोनिया के व्युत्पन्न हैं जिनमें एक, दो या तीन H ऐल्किल या ऐरिल समूहों से बदले गए हैं। N पर इलेक्ट्रॉनों का एकाकी युग्म रहता है जो H⁺ ग्रहण कर सकता है, इसलिए ऐमीन क्षारक हैं: R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻। ऐल्किल समूह N की ओर इलेक्ट्रॉन धकेलते हैं (+I प्रभाव), इसलिए ऐल्किलऐमीन NH₃ से प्रबल क्षारक हैं। जल में आयन का जल से हाइड्रोजन आबंधन भी मायने रखता है, जिससे क्रम (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃ बनता है। ऐनिलीन में एकाकी युग्म अनुनाद से बेंज़ीन वलय में फैल जाता है, इसलिए ऐनिलीन बहुत दुर्बल क्षारक है। कम p⁠Kb का अर्थ है प्रबल क्षारक।",
  "p.a":"ऐमीन","p.C":"सांद्रता C",
  "ex.fish":"🐟 मछली की गंध (ट्राइमेथिलऐमीन)","ex.dye":"🎨 ऐनिलीन से रंजक","ex.drug":"💊 औषधि अणुओं में ऐमीन","ex.order":"🧪 क्षारकता का क्रम (विद्यालय प्रयोगशाला)",
  "v.a":"ऐमीन","v.al":"प्रोटॉनित अणु",
  "t1":"{c} M {f}: p⁠Kb = {pk}, इसलिए Kb = {kb}। [OH⁻] = {x} M और pH = {ph}; {al}% अणुओं ने H⁺ लिया है।",
  "t2.0":"अमोनिया तुलना का आधार है (p⁠Kb 4.75)। इसके H को ऐल्किल समूहों से बदलने पर प्रबल क्षारक बनते हैं; एक को बेंज़ीन वलय से बदलने पर बहुत दुर्बल।",
  "t2.1":"CH₃ समूह N की ओर इलेक्ट्रॉन धकेलता है (+I प्रभाव), इसलिए एकाकी युग्म आसानी से साझा होता है: मेथिलऐमीन NH₃ से प्रबल क्षारक है।",
  "t2.2":"दो CH₃ समूह N पर और अधिक इलेक्ट्रॉन घनत्व धकेलते हैं, और आयन (CH₃)₂NH₂⁺ दो H से जल के साथ हाइड्रोजन आबंध बना सकता है: जल में इनमें सबसे प्रबल क्षारक।",
  "t2.3":"तीन CH₃ समूह इलेक्ट्रॉन धकेलते हैं, पर N के चारों ओर भीड़ बढ़ाते हैं और आयन (CH₃)₃NH⁺ के पास जल से हाइड्रोजन आबंध के लिए केवल एक H है, इसलिए जल में यह (CH₃)₂NH से दुर्बल है।",
  "t2.4":"ऐनिलीन में एकाकी युग्म बेंज़ीन वलय में फैल जाता है (अनुनाद), इसलिए बहुत कम उपलब्ध है: ऐनिलीन NH₃ से हज़ारों गुना दुर्बल क्षारक है।",
  "t3":"पूछिए: ऐमीन क्षारक क्यों है? (उसके N पर एकाकी युग्म है जो H⁺ ग्रहण करता है। युग्म जितना उपलब्ध, क्षारक उतना प्रबल और p⁠Kb उतना कम।)",
  "t4.fish":"मछली की गंध मुख्यतः ट्राइमेथिलऐमीन से आती है। नींबू का रस या सिरका इसे लवण (CH₃)₃NH⁺ में बदल देता है जो वाष्पित नहीं होता, इसलिए गंध घट जाती है।",
  "t4.dye":"ऐनिलीन ऐज़ो रंजकों का आरंभिक पदार्थ है: कारखानों में इसे डाइऐज़ोनियम लवण में बदला जाता है, जो दूसरे वलय से युग्मित होकर कपड़ों के लिए चटक रंग देता है।",
  "t4.drug":"कई दवाओं में ऐमीन समूह होते हैं। इन्हें प्रायः हाइड्रोक्लोराइड लवण (R–NH₃⁺ Cl⁻) के रूप में बेचा जाता है क्योंकि आयनिक रूप जल में अधिक घुलता है। (सामान्य रसायन, चिकित्सा सलाह नहीं।)",
  "t4.order":"जल में क्षारकता का क्रम: (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃ ≫ C₆H₅–NH₂। समान सांद्रता पर कम p⁠Kb वाला अधिक pH देता है।",
  "c.lp":"एकाकी युग्म H⁺ लेता है","c.prot":"ऐमीन प्रोटॉनित","c.share":"प्रोटॉनित:","c.ladder":"क्षारकता (10 − p⁠Kb)",
  "q1":"बोर्ड पर: {f} का {c} M विलयन (p⁠Kb = {pk})। [OH⁻] और pH ज्ञात कीजिए।",
  "q2":"एक ऐमीन का Kb = {k} है। {c} M विलयन का pH ज्ञात कीजिए ([OH⁻] ≈ √(Kb × C) लें)।",
  "q3":"एक ऐमीन का Kb = {k} है। उसका p⁠Kb क्या है?",
  "q4":"{a} का p⁠Kb = {pa} और {b} का p⁠Kb = {pb} है। कौन प्रबल क्षारक है, और उसका Kb कितने गुना बड़ा है?",
  "s4a":"कम p⁠Kb → बड़ा Kb → प्रबल क्षारक; Kb का अनुपात = 10^(अंतर)",
  "a4":"{a}, Kb लगभग {r} गुना बड़ा"
 },
 te:{
  "sw.n0":"అమ్మోనియా","sw.n1":"మిథైల్ అమైన్","sw.n2":"డైమిథైల్ అమైన్","sw.n3":"ట్రైమిథైల్ అమైన్","sw.n4":"అనిలీన్","sw.fish":"చేపల వాసన ఎక్కువగా ట్రైమిథైల్ అమైన్ వల్ల వస్తుంది.","sw.dye":"చాలా బట్టల రంగులను అనిలీన్ నుంచి మొదలుపెట్టి తయారు చేస్తారు.","sw.drug":"చాలా మందుల్లో అమైన్ సమూహాలు ఉంటాయి.","sw.order":"ప్రయోగశాలలో వేర్వేరు అమైన్‌లు క్షారాలుగా ఎంత బలమైనవో పోలుస్తాం.","sw.board":"బోర్డు: నీటిలో {nm} ({f}), గాఢత {C} M (లీటరుకు మోల్‌లు: ఎంత గాఢం).","sw.base":"అమైన్ ఒక <b>క్షారం</b>: దాని నైట్రోజన్‌పై ఎలక్ట్రాన్ల అదనపు జంట ఉంటుంది, అది నీటి నుంచి H⁺ ను పట్టుకుంటుంది. దాంతో OH⁻ మిగులుతుంది, అది నీటిని క్షారయుతం చేస్తుంది (pH 7 కంటే ఎక్కువ).","sw.why0":"అమ్మోనియా పోలికకు ప్రమాణ క్షారం.","sw.why1":"దీని CH₃ సమూహం నైట్రోజన్ వైపు ఎలక్ట్రాన్లను నెడుతుంది, కాబట్టి ఇది H⁺ ను సులభంగా పట్టుకుంటుంది: అమ్మోనియా కంటే బలమైనది.","sw.why2":"రెండు CH₃ సమూహాలు ఇంకా ఎక్కువగా నెడతాయి: ఇక్కడ అత్యంత బలమైన క్షారం.","sw.why3":"మూడు CH₃ సమూహాలు ఎలక్ట్రాన్లను నెడతాయి, కానీ నైట్రోజన్ చుట్టూ రద్దీ చేస్తాయి, కాబట్టి నీటిలో ఇది డైమిథైల్ అమైన్ కంటే కొంచెం బలహీనం (అయినా అమ్మోనియా కంటే బలమైనది).","sw.why4":"బెంజీన్ వలయం అదనపు జంటను తనలోకి లాగుతుంది, కాబట్టి అనిలీన్ చాలా <b>బలహీన</b> క్షారం.","sw.pkb":"{pK} = {pk} (క్షార స్కోరు: చిన్నది = బలమైనది).","sw.few":"1,000 అణువుల్లో 1 కంటే తక్కువ అణువులు H⁺ ను పట్టుకుంటాయి, కాబట్టి pH <b>{ph}</b>.","sw.about":"100 అణువుల్లో సుమారు {al} అణువులు H⁺ ను పట్టుకుంటాయి, కాబట్టి pH <b>{ph}</b>.","sw.lemon":"నిమ్మరసం దాన్ని ఆవిరి కాలేని లవణంగా మారుస్తుంది, కాబట్టి వాసన తగ్గుతుంది.","sw.tryDi":"ప్రయత్నించండి: డైమిథైల్ అమైన్ ఎంచుకుని pH పైకి ఎగరడం చూడండి.","sw.tryAn":"ప్రయత్నించండి: అనిలీన్ ఎంచుకుని pH 7 వైపు పడిపోవడం చూడండి.",
  "name":"అమైన్‌లు, క్షారత",
  "fsub":"N పై ఒంటరి జంట H⁺ ను స్వీకరిస్తుంది: అది ఎంత అందుబాటులో ఉంటే క్షారం అంత బలమైనది, p⁠Kb అంత తక్కువ (M = మోల్/లీటరు)",
  "idea":"అమైన్‌లు అమ్మోనియాలో ఒకటి, రెండు లేదా మూడు H లను ఆల్కైల్ లేదా ఎరైల్ సమూహాలతో మార్చగా వచ్చేవి. N పై ఎలక్ట్రాన్ల ఒంటరి జంట ఉంటుంది, అది H⁺ ను స్వీకరించగలదు, కాబట్టి అమైన్‌లు క్షారాలు: R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻. ఆల్కైల్ సమూహాలు N వైపు ఎలక్ట్రాన్లను నెడతాయి (+I ప్రభావం), కాబట్టి ఆల్కైల్ అమైన్‌లు NH₃ కంటే బలమైన క్షారాలు. నీటిలో అయాన్ నీటితో హైడ్రోజన్ బంధం ఏర్పరచడమూ ముఖ్యం, దాంతో క్రమం (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃. అనిలీన్‌లో ఒంటరి జంట అనునాదం వల్ల బెంజీన్ వలయంలోకి వ్యాపిస్తుంది, కాబట్టి అది చాలా బలహీన క్షారం. తక్కువ p⁠Kb అంటే బలమైన క్షారం.",
  "p.a":"అమైన్","p.C":"గాఢత C",
  "ex.fish":"🐟 చేపల వాసన (ట్రైమిథైల్ అమైన్)","ex.dye":"🎨 అనిలీన్ నుంచి రంజకాలు","ex.drug":"💊 ఔషధ అణువుల్లో అమైన్‌లు","ex.order":"🧪 క్షారత క్రమం (పాఠశాల ప్రయోగశాల)",
  "v.a":"అమైన్","v.al":"ప్రోటాన్ పొందిన అణువులు",
  "t1":"{c} M {f}: p⁠Kb = {pk}, కాబట్టి Kb = {kb}. [OH⁻] = {x} M, pH = {ph}; {al}% అణువులు H⁺ ను తీసుకున్నాయి.",
  "t2.0":"అమ్మోనియా పోలికకు ఆధారం (p⁠Kb 4.75). దాని H లను ఆల్కైల్ సమూహాలతో మారిస్తే బలమైన క్షారాలు; ఒకదాన్ని బెంజీన్ వలయంతో మారిస్తే చాలా బలహీనమైనది వస్తుంది.",
  "t2.1":"CH₃ సమూహం N వైపు ఎలక్ట్రాన్లను నెడుతుంది (+I ప్రభావం), కాబట్టి ఒంటరి జంట సులభంగా పంచుకోబడుతుంది: మిథైల్ అమైన్ NH₃ కంటే బలమైన క్షారం.",
  "t2.2":"రెండు CH₃ సమూహాలు N పై ఇంకా ఎక్కువ ఎలక్ట్రాన్ సాంద్రతను నెడతాయి, అయాన్ (CH₃)₂NH₂⁺ రెండు H ల ద్వారా నీటితో హైడ్రోజన్ బంధం ఏర్పరచగలదు: నీటిలో వీటిలో అత్యంత బలమైన క్షారం.",
  "t2.3":"మూడు CH₃ సమూహాలు ఎలక్ట్రాన్లను నెడతాయి, కానీ N చుట్టూ రద్దీ పెంచుతాయి; అయాన్ (CH₃)₃NH⁺ కు నీటితో హైడ్రోజన్ బంధానికి ఒక్క H మాత్రమే ఉంది, కాబట్టి నీటిలో ఇది (CH₃)₂NH కంటే బలహీనం.",
  "t2.4":"అనిలీన్‌లో ఒంటరి జంట బెంజీన్ వలయంలోకి వ్యాపిస్తుంది (అనునాదం), కాబట్టి చాలా తక్కువ అందుబాటులో ఉంటుంది: అనిలీన్ NH₃ కంటే వేల రెట్లు బలహీన క్షారం.",
  "t3":"అడగండి: అమైన్ క్షారం ఎందుకు? (దాని N పై H⁺ ను స్వీకరించే ఒంటరి జంట ఉంది. జంట ఎంత అందుబాటులో ఉంటే క్షారం అంత బలమైనది, p⁠Kb అంత తక్కువ.)",
  "t4.fish":"చేపల వాసన ముఖ్యంగా ట్రైమిథైల్ అమైన్ నుంచి వస్తుంది. నిమ్మరసం లేదా వెనిగర్ దాన్ని లవణం (CH₃)₃NH⁺ గా మారుస్తుంది, అది ఆవిరి కాదు, కాబట్టి వాసన తగ్గుతుంది.",
  "t4.dye":"అనిలీన్ అజో రంజకాలకు ప్రారంభ పదార్థం: కర్మాగారాల్లో దాన్ని డయజోనియం లవణంగా మారుస్తారు, అది మరో వలయంతో కలిసి బట్టలకు ప్రకాశవంతమైన రంగులు ఇస్తుంది.",
  "t4.drug":"చాలా మందుల్లో అమైన్ సమూహాలు ఉంటాయి. అయానిక రూపం నీటిలో బాగా కరుగుతుంది కాబట్టి వాటిని తరచుగా హైడ్రోక్లోరైడ్ లవణాలుగా (R–NH₃⁺ Cl⁻) అమ్ముతారు. (సాధారణ రసాయన శాస్త్రం, వైద్య సలహా కాదు.)",
  "t4.order":"నీటిలో క్షారత క్రమం: (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃ ≫ C₆H₅–NH₂. సమాన గాఢత వద్ద తక్కువ p⁠Kb ఉన్నది ఎక్కువ pH ఇస్తుంది.",
  "c.lp":"ఒంటరి జంట H⁺ తీసుకుంటుంది","c.prot":"అమైన్‌కు ప్రోటాన్","c.share":"ప్రోటాన్ పొందినవి:","c.ladder":"క్షారత (10 − p⁠Kb)",
  "q1":"బోర్డుపై: {f} యొక్క {c} M ద్రావణం (p⁠Kb = {pk}). [OH⁻], pH కనుగొనండి.",
  "q2":"ఒక అమైన్ Kb = {k}. {c} M ద్రావణం pH కనుగొనండి ([OH⁻] ≈ √(Kb × C) వాడండి).",
  "q3":"ఒక అమైన్ Kb = {k}. దాని p⁠Kb ఎంత?",
  "q4":"{a} p⁠Kb = {pa}, {b} p⁠Kb = {pb}. ఏది బలమైన క్షారం, దాని Kb ఎన్ని రెట్లు పెద్దది?",
  "s4a":"తక్కువ p⁠Kb → పెద్ద Kb → బలమైన క్షారం; Kb నిష్పత్తి = 10^(తేడా)",
  "a4":"{a}, Kb సుమారు {r} రెట్లు పెద్దది"
 },
 ta:{
  "sw.n0":"அம்மோனியா","sw.n1":"மெத்தில் அமீன்","sw.n2":"டைமெத்தில் அமீன்","sw.n3":"ட்ரைமெத்தில் அமீன்","sw.n4":"அனிலீன்","sw.fish":"மீன் வாசனை பெரும்பாலும் ட்ரைமெத்தில் அமீனால் வருகிறது.","sw.dye":"பல துணிச் சாயங்கள் அனிலீனிலிருந்து தொடங்கித் தயாரிக்கப்படுகின்றன.","sw.drug":"பல மருந்துகளில் அமீன் தொகுதிகள் உள்ளன.","sw.order":"ஆய்வகத்தில் வெவ்வேறு அமீன்கள் காரங்களாக எவ்வளவு வலியவை என்று ஒப்பிடுகிறோம்.","sw.board":"பலகை: நீரில் {nm} ({f}), செறிவு {C} M (லிட்டருக்கு மோல்: எவ்வளவு அடர்த்தி).","sw.base":"அமீன் ஒரு <b>காரம்</b>: அதன் நைட்ரஜனில் கூடுதல் எலக்ட்ரான் இரட்டை உள்ளது, அது நீரிலிருந்து H⁺ ஐப் பிடிக்கிறது. அதனால் OH⁻ மீதமாகிறது, அது நீரைக் காரத்தன்மை உடையதாக்குகிறது (pH 7 க்கு மேல்).","sw.why0":"அம்மோனியா ஒப்பீட்டுக்கான அடிப்படைக் காரம்.","sw.why1":"இதன் CH₃ தொகுதி நைட்ரஜனை நோக்கி எலக்ட்ரான்களைத் தள்ளுகிறது, எனவே இது H⁺ ஐ எளிதாகப் பிடிக்கிறது: அம்மோனியாவை விட வலியது.","sw.why2":"இரண்டு CH₃ தொகுதிகள் இன்னும் அதிகமாகத் தள்ளுகின்றன: இங்குள்ள மிக வலிய காரம்.","sw.why3":"மூன்று CH₃ தொகுதிகள் எலக்ட்ரான்களைத் தள்ளுகின்றன, ஆனால் நைட்ரஜனைச் சுற்றி நெருக்கடி உண்டாக்குகின்றன, எனவே நீரில் இது டைமெத்தில் அமீனை விடச் சற்று வலிமை குறைந்தது (இருந்தும் அம்மோனியாவை விட வலியது).","sw.why4":"பென்சீன் வளையம் கூடுதல் இரட்டையைத் தன்னுள் இழுக்கிறது, எனவே அனிலீன் மிகவும் <b>வலிமை குறைந்த</b> காரம்.","sw.pkb":"{pK} = {pk} (கார மதிப்பெண்: சிறியது = வலியது).","sw.few":"1,000 மூலக்கூறுகளில் 1 ஐ விடக் குறைவானவையே H⁺ ஐப் பிடிக்கின்றன, எனவே pH <b>{ph}</b>.","sw.about":"100 மூலக்கூறுகளில் ஏறக்குறைய {al} மூலக்கூறுகள் H⁺ ஐப் பிடிக்கின்றன, எனவே pH <b>{ph}</b>.","sw.lemon":"எலுமிச்சைச் சாறு அதை ஆவியாக முடியாத உப்பாக மாற்றுகிறது, எனவே வாசனை குறைகிறது.","sw.tryDi":"முயன்று பாருங்கள்: டைமெத்தில் அமீனைத் தேர்ந்து pH மேலே தாவுவதைப் பாருங்கள்.","sw.tryAn":"முயன்று பாருங்கள்: அனிலீனைத் தேர்ந்து pH 7 நோக்கி இறங்குவதைப் பாருங்கள்.",
  "name":"அமீன்களும் காரத்தன்மையும்",
  "fsub":"N இல் உள்ள தனி இரட்டை H⁺ ஐ ஏற்கிறது: அது எவ்வளவு கிடைக்கிறதோ அவ்வளவு வலிய காரம், p⁠Kb அவ்வளவு குறைவு (M = மோல்/லிட்டர்)",
  "idea":"அமீன்கள் என்பவை அம்மோனியாவில் ஒன்று, இரண்டு அல்லது மூன்று H அணுக்கள் ஆல்கைல் அல்லது அரைல் தொகுதிகளால் மாற்றப்பட்டவை. N இல் எலக்ட்ரான்களின் தனி இரட்டை உள்ளது, அது H⁺ ஐ ஏற்கும், எனவே அமீன்கள் காரங்கள்: R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻. ஆல்கைல் தொகுதிகள் N நோக்கி எலக்ட்ரான்களைத் தள்ளுகின்றன (+I விளைவு), எனவே ஆல்கைல் அமீன்கள் NH₃ ஐ விட வலிய காரங்கள். நீரில் அயனி நீருடன் ஹைட்ரஜன் பிணைப்பு உருவாக்குவதும் முக்கியம், எனவே வரிசை (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃. அனிலீனில் தனி இரட்டை உடனிசைவால் பென்சீன் வளையத்தில் பரவுகிறது, எனவே அது மிகவும் வலிமை குறைந்த காரம். குறைந்த p⁠Kb என்றால் வலிய காரம்.",
  "p.a":"அமீன்","p.C":"செறிவு C",
  "ex.fish":"🐟 மீன் நாற்றம் (டிரைமெத்தில் அமீன்)","ex.dye":"🎨 அனிலீனிலிருந்து சாயங்கள்","ex.drug":"💊 மருந்து மூலக்கூறுகளில் அமீன்கள்","ex.order":"🧪 காரத்தன்மை வரிசை (பள்ளி ஆய்வகம்)",
  "v.a":"அமீன்","v.al":"புரோட்டான் ஏற்ற மூலக்கூறுகள்",
  "t1":"{c} M {f}: p⁠Kb = {pk}, எனவே Kb = {kb}. [OH⁻] = {x} M, pH = {ph}; {al}% மூலக்கூறுகள் H⁺ ஐ ஏற்றுள்ளன.",
  "t2.0":"அம்மோனியா ஒப்பீட்டுக்கான அடிப்படைக் காரம் (p⁠Kb 4.75). அதன் H களை ஆல்கைல் தொகுதிகளால் மாற்றினால் வலிய காரங்கள்; ஒன்றை பென்சீன் வளையத்தால் மாற்றினால் மிகவும் வலிமை குறைந்தது.",
  "t2.1":"CH₃ தொகுதி N நோக்கி எலக்ட்ரான்களைத் தள்ளுகிறது (+I விளைவு), எனவே தனி இரட்டை எளிதில் பகிரப்படுகிறது: மெத்தில் அமீன் NH₃ ஐ விட வலிய காரம்.",
  "t2.2":"இரண்டு CH₃ தொகுதிகள் N இல் இன்னும் அதிக எலக்ட்ரான் அடர்த்தியைத் தள்ளுகின்றன, அயனி (CH₃)₂NH₂⁺ இரண்டு H மூலம் நீருடன் ஹைட்ரஜன் பிணைப்பு உருவாக்கும்: நீரில் இவற்றுள் மிக வலிய காரம்.",
  "t2.3":"மூன்று CH₃ தொகுதிகள் எலக்ட்ரான்களைத் தள்ளுகின்றன, ஆனால் N ஐச் சுற்றி நெரிசல் ஏற்படுத்துகின்றன; அயனி (CH₃)₃NH⁺ க்கு நீருடன் ஹைட்ரஜன் பிணைப்புக்கு ஒரே ஒரு H, எனவே நீரில் இது (CH₃)₂NH ஐ விட வலிமை குறைந்தது.",
  "t2.4":"அனிலீனில் தனி இரட்டை பென்சீன் வளையத்தில் பரவுகிறது (உடனிசைவு), எனவே மிகக் குறைவாகவே கிடைக்கிறது: அனிலீன் NH₃ ஐ விட ஆயிரக்கணக்கான மடங்கு வலிமை குறைந்த காரம்.",
  "t3":"கேளுங்கள்: அமீன் ஏன் காரம்? (அதன் N இல் H⁺ ஐ ஏற்கும் தனி இரட்டை உள்ளது. அது எவ்வளவு கிடைக்கிறதோ அவ்வளவு வலிய காரம், p⁠Kb அவ்வளவு குறைவு.)",
  "t4.fish":"மீன் நாற்றம் பெரும்பாலும் டிரைமெத்தில் அமீனால் வருகிறது. எலுமிச்சைச் சாறு அல்லது வினிகர் அதை உப்பாக (CH₃)₃NH⁺ மாற்றுகிறது, அது ஆவியாவதில்லை, எனவே நாற்றம் குறைகிறது.",
  "t4.dye":"அனிலீன் அசோ சாயங்களின் தொடக்கப் பொருள்: தொழிற்சாலைகளில் அது டயசோனியம் உப்பாக மாற்றப்பட்டு மற்றொரு வளையத்துடன் இணைந்து துணிகளுக்குப் பளிச்சிடும் நிறங்களைத் தருகிறது.",
  "t4.drug":"பல மருந்துகளில் அமீன் தொகுதிகள் உள்ளன. அயனி வடிவம் நீரில் நன்கு கரைவதால் அவை பெரும்பாலும் ஹைட்ரோகுளோரைடு உப்புகளாக (R–NH₃⁺ Cl⁻) விற்கப்படுகின்றன. (பொது வேதியியல், மருத்துவ ஆலோசனை அல்ல.)",
  "t4.order":"நீரில் காரத்தன்மை வரிசை: (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃ ≫ C₆H₅–NH₂. சம செறிவில் குறைந்த p⁠Kb உடையது அதிக pH தருகிறது.",
  "c.lp":"தனி இரட்டை H⁺ ஏற்கிறது","c.prot":"அமீனுக்குப் புரோட்டான்","c.share":"புரோட்டான் ஏற்றவை:","c.ladder":"காரத்தன்மை (10 − p⁠Kb)",
  "q1":"பலகையில்: {f} இன் {c} M கரைசல் (p⁠Kb = {pk}). [OH⁻], pH ஐக் காண்க.",
  "q2":"ஒரு அமீனின் Kb = {k}. {c} M கரைசலின் pH ஐக் காண்க ([OH⁻] ≈ √(Kb × C) பயன்படுத்துக).",
  "q3":"ஒரு அமீனின் Kb = {k}. அதன் p⁠Kb என்ன?",
  "q4":"{a} இன் p⁠Kb = {pa}, {b} இன் p⁠Kb = {pb}. எது வலிய காரம், அதன் Kb எத்தனை மடங்கு பெரியது?",
  "s4a":"குறைந்த p⁠Kb → பெரிய Kb → வலிய காரம்; Kb விகிதம் = 10^(வேறுபாடு)",
  "a4":"{a}, Kb சுமார் {r} மடங்கு பெரியது"
 },
 kn:{
  "sw.n0":"ಅಮೋನಿಯಾ","sw.n1":"ಮೀಥೈಲ್ ಅಮೈನ್","sw.n2":"ಡೈಮೀಥೈಲ್ ಅಮೈನ್","sw.n3":"ಟ್ರೈಮೀಥೈಲ್ ಅಮೈನ್","sw.n4":"ಅನಿಲೀನ್","sw.fish":"ಮೀನಿನ ವಾಸನೆ ಹೆಚ್ಚಾಗಿ ಟ್ರೈಮೀಥೈಲ್ ಅಮೈನ್‌ನಿಂದ ಬರುತ್ತದೆ.","sw.dye":"ಅನೇಕ ಬಟ್ಟೆ ಬಣ್ಣಗಳನ್ನು ಅನಿಲೀನ್‌ನಿಂದ ಆರಂಭಿಸಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ.","sw.drug":"ಅನೇಕ ಔಷಧಗಳಲ್ಲಿ ಅಮೈನ್ ಗುಂಪುಗಳಿವೆ.","sw.order":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬೇರೆ ಬೇರೆ ಅಮೈನ್‌ಗಳು ಪ್ರತ್ಯಾಮ್ಲಗಳಾಗಿ ಎಷ್ಟು ಪ್ರಬಲ ಎಂದು ಹೋಲಿಸುತ್ತೇವೆ.","sw.board":"ಫಲಕ: ನೀರಿನಲ್ಲಿ {nm} ({f}), ಸಾರತೆ {C} M (ಲೀಟರಿಗೆ ಮೋಲ್: ಎಷ್ಟು ಸಾರ).","sw.base":"ಅಮೈನ್ ಒಂದು <b>ಪ್ರತ್ಯಾಮ್ಲ</b>: ಅದರ ನೈಟ್ರೋಜನ್ ಮೇಲೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಹೆಚ್ಚುವರಿ ಜೋಡಿ ಇದೆ, ಅದು ನೀರಿನಿಂದ H⁺ ಹಿಡಿಯುತ್ತದೆ. ಆಗ OH⁻ ಉಳಿಯುತ್ತದೆ, ಅದು ನೀರನ್ನು ಪ್ರತ್ಯಾಮ್ಲೀಯವಾಗಿಸುತ್ತದೆ (pH 7 ಕ್ಕಿಂತ ಹೆಚ್ಚು).","sw.why0":"ಅಮೋನಿಯಾ ಹೋಲಿಕೆಗೆ ಮಾನಕ ಪ್ರತ್ಯಾಮ್ಲ.","sw.why1":"ಇದರ CH₃ ಗುಂಪು ನೈಟ್ರೋಜನ್ ಕಡೆ ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು H⁺ ಅನ್ನು ಸುಲಭವಾಗಿ ಹಿಡಿಯುತ್ತದೆ: ಅಮೋನಿಯಾಕ್ಕಿಂತ ಪ್ರಬಲ.","sw.why2":"ಎರಡು CH₃ ಗುಂಪುಗಳು ಇನ್ನೂ ಹೆಚ್ಚು ತಳ್ಳುತ್ತವೆ: ಇಲ್ಲಿನ ಅತ್ಯಂತ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ.","sw.why3":"ಮೂರು CH₃ ಗುಂಪುಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತವೆ, ಆದರೆ ನೈಟ್ರೋಜನ್ ಸುತ್ತ ಕಿಕ್ಕಿರಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ ನೀರಿನಲ್ಲಿ ಇದು ಡೈಮೀಥೈಲ್ ಅಮೈನ್‌ಗಿಂತ ಸ್ವಲ್ಪ ದುರ್ಬಲ (ಆದರೂ ಅಮೋನಿಯಾಕ್ಕಿಂತ ಪ್ರಬಲ).","sw.why4":"ಬೆಂಜೀನ್ ಉಂಗುರ ಹೆಚ್ಚುವರಿ ಜೋಡಿಯನ್ನು ತನ್ನೊಳಗೆ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅನಿಲೀನ್ ಬಹಳ <b>ದುರ್ಬಲ</b> ಪ್ರತ್ಯಾಮ್ಲ.","sw.pkb":"{pK} = {pk} (ಪ್ರತ್ಯಾಮ್ಲದ ಅಂಕ: ಚಿಕ್ಕದು = ಪ್ರಬಲ).","sw.few":"1,000 ಅಣುಗಳಲ್ಲಿ 1 ಕ್ಕಿಂತ ಕಡಿಮೆ ಅಣುಗಳು H⁺ ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ pH <b>{ph}</b>.","sw.about":"100 ಅಣುಗಳಲ್ಲಿ ಸುಮಾರು {al} ಅಣುಗಳು H⁺ ಹಿಡಿಯುತ್ತವೆ, ಆದ್ದರಿಂದ pH <b>{ph}</b>.","sw.lemon":"ನಿಂಬೆರಸ ಅದನ್ನು ಆವಿಯಾಗಲಾರದ ಲವಣವಾಗಿ ಬದಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ವಾಸನೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.","sw.tryDi":"ಪ್ರಯತ್ನಿಸಿ: ಡೈಮೀಥೈಲ್ ಅಮೈನ್ ಆರಿಸಿ, pH ಮೇಲೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ.","sw.tryAn":"ಪ್ರಯತ್ನಿಸಿ: ಅನಿಲೀನ್ ಆರಿಸಿ, pH 7 ರ ಕಡೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಅಮೈನ್‌ಗಳು ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲೀಯತೆ",
  "fsub":"N ಮೇಲಿನ ಏಕಾಂಗಿ ಜೋಡಿ H⁺ ಸ್ವೀಕರಿಸುತ್ತದೆ: ಅದು ಎಷ್ಟು ಲಭ್ಯವೋ ಪ್ರತ್ಯಾಮ್ಲ ಅಷ್ಟು ಪ್ರಬಲ, p⁠Kb ಅಷ್ಟು ಕಡಿಮೆ (M = ಮೋಲ್/ಲೀಟರ್)",
  "idea":"ಅಮೈನ್‌ಗಳು ಅಮೋನಿಯಾದಲ್ಲಿ ಒಂದು, ಎರಡು ಅಥವಾ ಮೂರು H ಗಳನ್ನು ಆಲ್ಕೈಲ್ ಅಥವಾ ಏರೈಲ್ ಗುಂಪುಗಳಿಂದ ಬದಲಿಸಿದವು. N ಮೇಲೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಏಕಾಂಗಿ ಜೋಡಿ ಇರುತ್ತದೆ, ಅದು H⁺ ಸ್ವೀಕರಿಸಬಲ್ಲದು, ಆದ್ದರಿಂದ ಅಮೈನ್‌ಗಳು ಪ್ರತ್ಯಾಮ್ಲಗಳು: R–NH₂ + H₂O ⇌ R–NH₃⁺ + OH⁻. ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳು N ಕಡೆ ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತವೆ (+I ಪರಿಣಾಮ), ಆದ್ದರಿಂದ ಆಲ್ಕೈಲ್ ಅಮೈನ್‌ಗಳು NH₃ ಗಿಂತ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲಗಳು. ನೀರಿನಲ್ಲಿ ಅಯಾನು ನೀರಿನೊಂದಿಗೆ ಹೈಡ್ರೋಜನ್ ಬಂಧ ಮಾಡುವುದೂ ಮುಖ್ಯ, ಹೀಗಾಗಿ ಕ್ರಮ (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃. ಅನಿಲೀನ್‌ನಲ್ಲಿ ಏಕಾಂಗಿ ಜೋಡಿ ಅನುರಣನದಿಂದ ಬೆಂಜೀನ್ ಉಂಗುರಕ್ಕೆ ಹರಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ಬಹಳ ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ. ಕಡಿಮೆ p⁠Kb ಎಂದರೆ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ.",
  "p.a":"ಅಮೈನ್","p.C":"ಸಾರತೆ C",
  "ex.fish":"🐟 ಮೀನಿನ ವಾಸನೆ (ಟ್ರೈಮೀಥೈಲ್ ಅಮೈನ್)","ex.dye":"🎨 ಅನಿಲೀನ್‌ನಿಂದ ಬಣ್ಣಗಳು","ex.drug":"💊 ಔಷಧ ಅಣುಗಳಲ್ಲಿ ಅಮೈನ್‌ಗಳು","ex.order":"🧪 ಪ್ರತ್ಯಾಮ್ಲೀಯತೆಯ ಕ್ರಮ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)",
  "v.a":"ಅಮೈನ್","v.al":"ಪ್ರೋಟಾನ್ ಪಡೆದ ಅಣುಗಳು",
  "t1":"{c} M {f}: p⁠Kb = {pk}, ಆದ್ದರಿಂದ Kb = {kb}. [OH⁻] = {x} M, pH = {ph}; {al}% ಅಣುಗಳು H⁺ ಪಡೆದಿವೆ.",
  "t2.0":"ಅಮೋನಿಯಾ ಹೋಲಿಕೆಯ ಆಧಾರ ಪ್ರತ್ಯಾಮ್ಲ (p⁠Kb 4.75). ಅದರ H ಗಳನ್ನು ಆಲ್ಕೈಲ್ ಗುಂಪುಗಳಿಂದ ಬದಲಿಸಿದರೆ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲಗಳು; ಒಂದನ್ನು ಬೆಂಜೀನ್ ಉಂಗುರದಿಂದ ಬದಲಿಸಿದರೆ ಬಹಳ ದುರ್ಬಲವಾದದ್ದು.",
  "t2.1":"CH₃ ಗುಂಪು N ಕಡೆ ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತದೆ (+I ಪರಿಣಾಮ), ಆದ್ದರಿಂದ ಏಕಾಂಗಿ ಜೋಡಿ ಸುಲಭವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲ್ಪಡುತ್ತದೆ: ಮೀಥೈಲ್ ಅಮೈನ್ NH₃ ಗಿಂತ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ.",
  "t2.2":"ಎರಡು CH₃ ಗುಂಪುಗಳು N ಮೇಲೆ ಇನ್ನೂ ಹೆಚ್ಚು ಎಲೆಕ್ಟ್ರಾನ್ ಸಾಂದ್ರತೆ ತಳ್ಳುತ್ತವೆ, ಅಯಾನು (CH₃)₂NH₂⁺ ಎರಡು H ಮೂಲಕ ನೀರಿನೊಂದಿಗೆ ಹೈಡ್ರೋಜನ್ ಬಂಧ ಮಾಡಬಲ್ಲದು: ನೀರಿನಲ್ಲಿ ಇವುಗಳಲ್ಲಿ ಅತ್ಯಂತ ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ.",
  "t2.3":"ಮೂರು CH₃ ಗುಂಪುಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ತಳ್ಳುತ್ತವೆ, ಆದರೆ N ಸುತ್ತ ದಟ್ಟಣೆ ಮಾಡುತ್ತವೆ; ಅಯಾನು (CH₃)₃NH⁺ ಗೆ ನೀರಿನೊಂದಿಗೆ ಹೈಡ್ರೋಜನ್ ಬಂಧಕ್ಕೆ ಒಂದೇ H, ಆದ್ದರಿಂದ ನೀರಿನಲ್ಲಿ ಇದು (CH₃)₂NH ಗಿಂತ ದುರ್ಬಲ.",
  "t2.4":"ಅನಿಲೀನ್‌ನಲ್ಲಿ ಏಕಾಂಗಿ ಜೋಡಿ ಬೆಂಜೀನ್ ಉಂಗುರಕ್ಕೆ ಹರಡುತ್ತದೆ (ಅನುರಣನ), ಆದ್ದರಿಂದ ಬಹಳ ಕಡಿಮೆ ಲಭ್ಯ: ಅನಿಲೀನ್ NH₃ ಗಿಂತ ಸಾವಿರಾರು ಪಟ್ಟು ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ.",
  "t3":"ಕೇಳಿ: ಅಮೈನ್ ಏಕೆ ಪ್ರತ್ಯಾಮ್ಲ? (ಅದರ N ಮೇಲೆ H⁺ ಸ್ವೀಕರಿಸುವ ಏಕಾಂಗಿ ಜೋಡಿ ಇದೆ. ಅದು ಎಷ್ಟು ಲಭ್ಯವೋ ಪ್ರತ್ಯಾಮ್ಲ ಅಷ್ಟು ಪ್ರಬಲ, p⁠Kb ಅಷ್ಟು ಕಡಿಮೆ.)",
  "t4.fish":"ಮೀನಿನ ವಾಸನೆ ಮುಖ್ಯವಾಗಿ ಟ್ರೈಮೀಥೈಲ್ ಅಮೈನ್‌ನಿಂದ ಬರುತ್ತದೆ. ನಿಂಬೆರಸ ಅಥವಾ ವಿನೆಗರ್ ಅದನ್ನು ಲವಣ (CH₃)₃NH⁺ ಆಗಿ ಬದಲಿಸುತ್ತದೆ, ಅದು ಆವಿಯಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ವಾಸನೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "t4.dye":"ಅನಿಲೀನ್ ಅಜೋ ಬಣ್ಣಗಳ ಆರಂಭಿಕ ವಸ್ತು: ಕಾರ್ಖಾನೆಗಳಲ್ಲಿ ಅದನ್ನು ಡಯಜೋನಿಯಂ ಲವಣವಾಗಿಸುತ್ತಾರೆ, ಅದು ಇನ್ನೊಂದು ಉಂಗುರದೊಂದಿಗೆ ಜೋಡಿಸಿ ಬಟ್ಟೆಗಳಿಗೆ ಗಾಢ ಬಣ್ಣ ಕೊಡುತ್ತದೆ.",
  "t4.drug":"ಅನೇಕ ಔಷಧಗಳಲ್ಲಿ ಅಮೈನ್ ಗುಂಪುಗಳಿವೆ. ಅಯಾನಿಕ ರೂಪ ನೀರಿನಲ್ಲಿ ಚೆನ್ನಾಗಿ ಕರಗುವುದರಿಂದ ಅವನ್ನು ಹೆಚ್ಚಾಗಿ ಹೈಡ್ರೋಕ್ಲೋರೈಡ್ ಲವಣಗಳಾಗಿ (R–NH₃⁺ Cl⁻) ಮಾರುತ್ತಾರೆ. (ಸಾಮಾನ್ಯ ರಸಾಯನಶಾಸ್ತ್ರ, ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ.)",
  "t4.order":"ನೀರಿನಲ್ಲಿ ಪ್ರತ್ಯಾಮ್ಲೀಯತೆಯ ಕ್ರಮ: (CH₃)₂NH > CH₃–NH₂ > (CH₃)₃N > NH₃ ≫ C₆H₅–NH₂. ಸಮಾನ ಸಾರತೆಯಲ್ಲಿ ಕಡಿಮೆ p⁠Kb ಇರುವುದು ಹೆಚ್ಚು pH ಕೊಡುತ್ತದೆ.",
  "c.lp":"ಏಕಾಂಗಿ ಜೋಡಿ H⁺ ಪಡೆಯುತ್ತದೆ","c.prot":"ಅಮೈನ್‌ಗೆ ಪ್ರೋಟಾನ್","c.share":"ಪ್ರೋಟಾನ್ ಪಡೆದವು:","c.ladder":"ಪ್ರತ್ಯಾಮ್ಲೀಯತೆ (10 − p⁠Kb)",
  "q1":"ಫಲಕದಲ್ಲಿ: {f} ನ {c} M ದ್ರಾವಣ (p⁠Kb = {pk}). [OH⁻] ಮತ್ತು pH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಅಮೈನ್‌ನ Kb = {k}. {c} M ದ್ರಾವಣದ pH ಕಂಡುಹಿಡಿಯಿರಿ ([OH⁻] ≈ √(Kb × C) ಬಳಸಿ).",
  "q3":"ಒಂದು ಅಮೈನ್‌ನ Kb = {k}. ಅದರ p⁠Kb ಎಷ್ಟು?",
  "q4":"{a} ನ p⁠Kb = {pa}, {b} ನ p⁠Kb = {pb}. ಯಾವುದು ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ, ಅದರ Kb ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದು?",
  "s4a":"ಕಡಿಮೆ p⁠Kb → ದೊಡ್ಡ Kb → ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ; Kb ಅನುಪಾತ = 10^(ವ್ಯತ್ಯಾಸ)",
  "a4":"{a}, Kb ಸುಮಾರು {r} ಪಟ್ಟು ದೊಡ್ಡದು"
 }
}),
kw:{
  en:{law:["amine ","amines","basicity","aniline","basic strength","+i effect"],
    ex:{fish:["fish","trimethylamine","fishy smell","fish market"],dye:["dye","aniline","azo","colour for cloth"],drug:["drug","medicine","hydrochloride salt","pharmacy"],order:["basicity order","order of basicity","compare","which amine","strongest base"]},
    param:{C:["concentration"]},amw:["aniline","basicity"],
    a0:["ammonia","nh3"],a1:["methylamine","methanamine"],a2:["dimethylamine","n-methylmethanamine"],a3:["trimethylamine","fish"],a4:["aniline","phenylamine","benzenamine"],molw:["mol/l","mol l","mol per"]},
  es:{law:["amina ","aminas","basicidad","anilina","fuerza básica"],
    ex:{fish:["pescado","trimetilamina","olor a pescado"],dye:["colorante","anilina","azoico","tinte"],drug:["fármaco","medicamento","clorhidrato","farmacia"],order:["orden de basicidad","comparar","qué amina","base más fuerte"]},
    param:{C:["concentración"]},amw:["anilina","basicidad"],
    a0:["amoníaco","amoniaco"],a1:["metilamina"],a2:["dimetilamina"],a3:["trimetilamina","pescado"],a4:["anilina","fenilamina"],molw:["mol/l","mol por"]},
  hi:{law:["ऐमीन","एमीन","अमीन","क्षारकता","ऐनिलीन"],
    ex:{fish:["मछली","ट्राइमेथिल"],dye:["रंजक","ऐनिलीन","रंग"],drug:["औषधि","दवा","हाइड्रोक्लोराइड"],order:["क्षारकता का क्रम","तुलना","सबसे प्रबल"]},
    param:{C:["सांद्रता"]},amw:["ऐमीन","एमीन","अमीन","ऐनिलीन"],
    a0:["अमोनिया"],a1:["मेथिलऐमीन","मेथिल ऐमीन","मेथिलअमीन","मेथिल अमीन"],a2:["डाइमेथिल"],a3:["ट्राइमेथिल","मछली"],a4:["ऐनिलीन","एनिलीन"],molw:["मोल"]},
  te:{law:["అమైన్","క్షారత","అనిలీన్"],
    ex:{fish:["చేప","ట్రైమిథైల్"],dye:["రంజక","అనిలీన్","రంగు"],drug:["ఔషధ","మందు","హైడ్రోక్లోరైడ్"],order:["క్షారత క్రమం","పోలిక","బలమైన క్షారం"]},
    param:{C:["గాఢత"]},amw:["అమైన్","అనిలీన్"],
    a0:["అమ్మోనియా"],a1:["మిథైల్ అమైన్","మిథైలమైన్"],a2:["డైమిథైల్"],a3:["ట్రైమిథైల్","చేప"],a4:["అనిలీన్"],molw:["మోల్"]},
  ta:{law:["அமீன்","அனிலீன்"],
    ex:{fish:["மீன் நாற்ற","மீன் சந்தை","டிரைமெத்தில்"],dye:["சாய","அனிலீன்"],drug:["மருந்து","ஹைட்ரோகுளோரைடு"],order:["காரத்தன்மை வரிசை","ஒப்பீடு","வலிய காரம்"]},
    param:{C:["செறிவு"]},amw:["அமீன்","அனிலீன்"],
    a0:["அம்மோனியா"],a1:["மெத்தில் அமீன்","மெத்திலமீன்"],a2:["டைமெத்தில்"],a3:["டிரைமெத்தில்","மீன் நாற்ற"],a4:["அனிலீன்"],molw:["மோல்"]},
  kn:{law:["ಅಮೈನ್","ಪ್ರತ್ಯಾಮ್ಲೀಯತೆ","ಅನಿಲೀನ್"],
    ex:{fish:["ಮೀನು","ಮೀನಿನ","ಟ್ರೈಮೀಥೈಲ್"],dye:["ಬಣ್ಣ","ಅನಿಲೀನ್"],drug:["ಔಷಧ","ಹೈಡ್ರೋಕ್ಲೋರೈಡ್"],order:["ಪ್ರತ್ಯಾಮ್ಲೀಯತೆಯ ಕ್ರಮ","ಹೋಲಿಕೆ","ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ"]},
    param:{C:["ಸಾರತೆ"]},amw:["ಅಮೈನ್","ಅನಿಲೀನ್"],
    a0:["ಅಮೋನಿಯಾ"],a1:["ಮೀಥೈಲ್ ಅಮೈನ್","ಮೀಥೈಲಮೈನ್"],a2:["ಡೈಮೀಥೈಲ್"],a3:["ಟ್ರೈಮೀಥೈಲ್","ಮೀನು"],a4:["ಅನಿಲೀನ್"],molw:["ಮೋಲ್"]}
}
});
})(window.TB);
