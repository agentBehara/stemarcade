// Haloalkanes & CFCs — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='haloalkane', tx=TB.tr(ID);
const WJ='⁠';   // invisible word joiner: keeps "CCl" or "CFC" from reading as an English word in the language checks
const F=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(WJ));
const fixI=o=>{ ['hi','te','ta','kn'].forEach(l=>{ const t=o[l]; Object.keys(t).forEach(k=>{ t[k]=t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:F(m)); }); }); return o; };
const SB='₀₁₂₃₄₅₆₇₈₉', sb=n=>n===1?'':String(n).split('').map(d=>SB[+d]).join('');
const fm=(n,h,cl,f)=>F('C'+sb(n)+(h?'H'+sb(h):'')+(cl?'Cl'+sb(cl):'')+(f?'F'+sb(f):''));
// school molar masses: C 12, H 1, Cl 35.5, F 19 · refrigerant number: digits (C − 1)(H + 1)(F), for 1–3 carbons
const mm=(n,h,cl,f)=>12*n+h+35.5*cl+19*f;
const rno=(n,h,f)=>n<=3?100*(n-1)+10*(h+1)+f:null;
function info(p){ const n=clamp(Math.round(isFinite(+p.n)?+p.n:1),1,4), S=2*n+2, cl=clamp(Math.round(isFinite(+p.cl)?+p.cl:0),0,S), f=clamp(Math.round(isFinite(+p.f)?+p.f:0),0,S-cl), h=S-cl-f;
  const k=!cl&&!f?'k.alk':cl&&f?(h?'k.hcfc':'k.cfc'):f?(h?'k.hfc':'k.pfc'):'k.chl';
  const M=mm(n,h,cl,f); return {n,S,cl,f,h,k,M,F:fm(n,h,cl,f),pcl:35.5*cl/M*100,R:rno(n,h,f),o3:cl*100000}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const before=(x,n)=>x.raw.slice(Math.max(0,n.at-24),n.at).toLowerCase();
// ---- deepening D3 (NCERT 12 Ch 6): classification and naming, C–X bond and preparation, physical properties, haloarene reactions ----
const XJ='⁠', XF=s=>String(s).replace(/(?:[A-Z][a-z]?){2,}/g,m=>m.match(/[A-Z][a-z]?/g).join(XJ));
const XL=(k,i)=>String(tx(k)).split('|')[i]||'';
const XC=[['CH₃CH₂CH₂–Br',0],['CH₃–CHBr–CH₃',1],['(CH₃)₃C–Cl',2],['CH₂=CH–CH₂–Cl',3],['C₆H₅–CH₂–Cl',4],['C₆H₅–Br',5],['CH₂=CH–Cl',6]];
const XB=[['hal',[['CH₃–Cl',-24],['CH₃–Br',4],['CH₃–I',42]]],['len',[['CH₃–Cl',-24],['C₂H₅–Cl',12],['C₃H₇–Cl',47]]],['br',[['(CH₃)₃C–Br',73],['CH₃CH₂–CHBr–CH₃',91],['CH₃(CH₂)₃–Br',101]]]];
const XE=[['HNO₃ + H₂SO₄','NO₂'],['Br₂ / FeBr₃','Br'],['CH₃–Cl / AlCl₃','CH₃'],['H₂SO₄','SO₃H']];
function xTalk(p,r,ex){ return [tx('x1'),tx('x2'),tx('x3'),tx('x4')]; }
function xProb(p,r,ex){
  const C=pick(XC), k=XL('k.list',C[1]), n=XL('n.list',XC.indexOf(C));
  const q5={q:tx('q5',{f:XF(C[0])}),steps:[tx('s5a',{k}),tx('s5b',{n})],ans:tx('a5',{n,k})};
  const B=pick(XB), o=pick([[2,0,1],[1,2,0],[2,1,0],[0,2,1]]), L=B[1];
  const q6={q:tx('q6',{a:XF(L[o[0]][0]),b:XF(L[o[1]][0]),c:XF(L[o[2]][0])}),steps:[tx('s6.'+B[0]),L.map(z=>XF(z[0])+': '+z[1]+' °C').join(' · ')],ans:L.map(z=>XF(z[0])).join(' < ')};
  const m=pick([4.6,9.2,23,46]), nm=m/46;
  const q7={q:tx('q7',{m,e:XF('C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ + HCl')}),steps:[tx('s7a',{m,n:fmt(nm)}),tx('s7b',{n:fmt(nm),g:fmt(nm*64.5)})],ans:fmt(nm*64.5)+' g'};
  const E=pick(XE), po=XF('o-Cl–C₆H₄–'+E[1]), pp=XF('p-Cl–C₆H₄–'+E[1]);
  const q8={q:tx('q8',{r:XF(E[0])}),steps:[tx('s8a'),tx('s8b',{o:po,p:pp})],ans:tx('a8',{o:po,p:pp})};
  return [q5,q6,q7,q8];
}
const XI={
 en:{
  "x1":"Classify by the carbon that holds X: 1°, 2° or 3° alkyl halides; allylic or benzylic when that carbon is next to C=C or a benzene ring; vinylic or aryl when X sits on a C=C carbon or on the ring itself (haloarenes). IUPAC names give the halogen as a prefix: CH₃CHClCH₃ is 2-chloropropane, C₆H₅Cl is chlorobenzene.",
  "x2":"The C–X bond is polar (C δ+, X δ−) and gets longer and weaker from C–F to C–I. Haloalkanes are made from alcohols (HX with ZnCl₂, PCl₅, or SOCl₂, the cleanest since SO₂ and HCl escape as gases), from alkenes + HX, or by halogen exchange (Finkelstein: NaI in acetone; Swarts: AgF). Haloarenes: Cl₂ with FeCl₃ on benzene, or from diazonium salts (Sandmeyer).",
  "x3":"Boiling points rise with molar mass: R–I > R–Br > R–Cl > R–F, and longer chains boil higher, but branching lowers the boiling point (less surface contact). Bromo, iodo and polychloro compounds are denser than water. Haloalkanes hardly dissolve in water: they cannot form hydrogen bonds as strong as the ones they would have to break.",
  "x4":"Haloarenes resist nucleophilic substitution (resonance gives C–X some double-bond character) but undergo electrophilic substitution: Cl slows the ring yet sends new groups to the ortho and para positions. With Na in dry ether they couple: Wurtz–Fittig (Ar–X + R–X) and Fittig (Ar–X + Ar–X). With Mg in dry ether, R–X gives a Grignard reagent R–MgX.",
  "k.list":"primary (1°)|secondary (2°)|tertiary (3°)|allylic|benzylic|aryl halide (haloarene)|vinylic",
  "n.list":"1-bromopropane|2-bromopropane|2-chloro-2-methylpropane|3-chloroprop-1-ene|(chloromethyl)benzene|bromobenzene|chloroethene",
  "q5":"Name {f} by the IUPAC system and classify it.",
  "s5a":"Look at the carbon that holds the halogen: {k}.",
  "s5b":"Parent chain or ring, then the halogen as a prefix with its position: {n}.",
  "a5":"{n}: {k}",
  "q6":"Arrange in order of increasing boiling point: {a}, {b}, {c}.",
  "s6.hal":"Same alkyl group: a larger, heavier halogen gives stronger van der Waals forces.",
  "s6.len":"Same halogen: a longer chain has more surface, so the van der Waals forces are stronger.",
  "s6.br":"Isomers: more branching makes the molecule rounder, with less surface contact, so it boils lower.",
  "q7":"Chloroethane is made from ethanol with thionyl chloride: {e}. What mass of chloroethane can {m} g of ethanol give at most?",
  "s7a":"n = {m} ÷ 46 = {n} mol of ethanol",
  "s7b":"1 : 1, so {n} mol × 64.5 g/mol = {g} g. SO₂ and HCl leave as gases, so the product is easy to purify.",
  "q8":"In the lab, a teacher treats chlorobenzene with {r} (electrophilic substitution). Where does the new group go, and what forms?",
  "s8a":"Cl pulls electrons by its –I effect (the ring reacts more slowly than benzene) but donates lone-pair electrons by resonance to the ortho and para positions.",
  "s8b":"Products: {o} (ortho) and {p} (para, major: less crowded).",
  "a8":"{p} (major) + {o}"
 },
 es:{
  "x1":"Se clasifican por el carbono que lleva X: haluros de alquilo 1°, 2° o 3°; alílicos o bencílicos si ese carbono está junto a un C=C o a un anillo de benceno; vinílicos o de arilo si X está en un carbono del C=C o en el propio anillo (haloarenos). En la IUPAC el halógeno va como prefijo: CH₃CHClCH₃ es 2-cloropropano y C₆H₅Cl es clorobenceno.",
  "x2":"El enlace C–X es polar (C δ+, X δ−) y se hace más largo y débil de C–F a C–I. Los haloalcanos se obtienen de alcoholes (HX con ZnCl₂, PCl₅ o SOCl₂, el más limpio porque SO₂ y HCl salen como gases), de alquenos + HX o por intercambio de halógeno (Finkelstein: NaI en acetona; Swarts: AgF). Haloarenos: Cl₂ con FeCl₃ sobre benceno, o desde sales de diazonio (Sandmeyer).",
  "x3":"El punto de ebullición sube con la masa molar: R–I > R–Br > R–Cl > R–F, y las cadenas más largas hierven más alto, pero las ramificaciones lo bajan (menos superficie de contacto). Los compuestos bromados, yodados y policlorados son más densos que el agua. Los haloalcanos casi no se disuelven en agua: no forman puentes de hidrógeno tan fuertes como los que tendrían que romper.",
  "x4":"Los haloarenos resisten la sustitución nucleofílica (la resonancia da al C–X carácter de doble enlace parcial), pero sufren sustitución electrofílica: el Cl frena el anillo y aun así envía los grupos nuevos a orto y para. Con Na en éter seco se acoplan: Wurtz–Fittig (Ar–X + R–X) y Fittig (Ar–X + Ar–X). Con Mg en éter seco, R–X da un reactivo de Grignard R–MgX.",
  "k.list":"primario (1°)|secundario (2°)|terciario (3°)|alílico|bencílico|haluro de arilo (haloareno)|vinílico",
  "n.list":"1-bromopropano|2-bromopropano|2-cloro-2-metilpropano|3-cloroprop-1-eno|(clorometil)benceno|bromobenceno|cloroeteno",
  "q5":"Nombra {f} según la IUPAC y clasifícalo.",
  "s5a":"Mira el carbono que lleva el halógeno: {k}.",
  "s5b":"Cadena o anillo principal y luego el halógeno como prefijo con su posición: {n}.",
  "a5":"{n}: {k}",
  "q6":"Ordena de menor a mayor punto de ebullición: {a}, {b}, {c}.",
  "s6.hal":"Mismo grupo alquilo: un halógeno más grande y pesado da fuerzas de van der Waals más fuertes.",
  "s6.len":"Mismo halógeno: una cadena más larga tiene más superficie y fuerzas de van der Waals más fuertes.",
  "s6.br":"Isómeros: más ramificación hace la molécula más redonda, con menos contacto, y hierve más bajo.",
  "q7":"El cloroetano se prepara a partir de etanol con cloruro de tionilo: {e}. ¿Qué masa máxima de cloroetano dan {m} g de etanol?",
  "s7a":"n = {m} ÷ 46 = {n} mol de etanol",
  "s7b":"Relación 1 : 1: {n} mol × 64,5 g/mol = {g} g. SO₂ y HCl salen como gases, así que el producto se purifica fácilmente.",
  "q8":"En el laboratorio, un docente trata clorobenceno con {r} (sustitución electrofílica). ¿Dónde entra el grupo nuevo y qué se forma?",
  "s8a":"El Cl atrae electrones por efecto –I (el anillo reacciona más lento que el benceno) pero cede pares libres por resonancia a las posiciones orto y para.",
  "s8b":"Productos: {o} (orto) y {p} (para, mayoritario: menos impedido).",
  "a8":"{p} (mayoritario) + {o}"
 },
 hi:{
  "x1":"X वाले कार्बन से वर्गीकरण: 1°, 2° या 3° ऐल्किल हैलाइड; वह कार्बन C=C या बेंज़ीन वलय के पास हो तो ऐलिलिक या बेंज़िलिक; X स्वयं C=C के कार्बन पर या वलय पर हो तो वाइनिलिक या ऐरिल (हैलोऐरीन)। आईयूपीएसी नाम में हैलोजन उपसर्ग बनता है: CH₃CHClCH₃ = 2-क्लोरोप्रोपेन, C₆H₅Cl = क्लोरोबेंज़ीन।",
  "x2":"C–X आबंध ध्रुवीय है (C δ+, X δ−) और C–F से C–I तक लंबा व दुर्बल होता जाता है। हैलोऐल्केन बनाने की विधियाँ: ऐल्कोहॉल से (ZnCl₂ के साथ HX, PCl₅, या SOCl₂ — सबसे स्वच्छ, क्योंकि SO₂ और HCl गैस बनकर निकल जाती हैं), ऐल्कीन + HX से, या हैलोजन विनिमय से (फिंकेल्स्टाइन: ऐसीटोन में NaI; स्वार्ट्स: AgF)। हैलोऐरीन: बेंज़ीन पर FeCl₃ के साथ Cl₂, या डाइऐज़ोनियम लवण से (सैंडमेयर)।",
  "x3":"क्वथनांक मोलर द्रव्यमान के साथ बढ़ता है: R–I > R–Br > R–Cl > R–F, और लंबी शृंखला का क्वथनांक अधिक होता है, पर शाखन उसे घटाता है (सतह संपर्क कम)। ब्रोमो, आयोडो और बहु-क्लोरो यौगिक जल से भारी (अधिक घनत्व) होते हैं। हैलोऐल्केन जल में लगभग अघुलनशील हैं: वे उतने प्रबल हाइड्रोजन आबंध नहीं बना पाते जितने उन्हें तोड़ने पड़ते।",
  "x4":"हैलोऐरीन नाभिकस्नेही प्रतिस्थापन का विरोध करते हैं (अनुनाद से C–X में आंशिक द्वि-आबंध गुण), पर इलेक्ट्रॉनस्नेही प्रतिस्थापन देते हैं: Cl वलय को धीमा करता है फिर भी नए समूह को ऑर्थो और पैरा स्थान पर भेजता है। शुष्क ईथर में Na के साथ युग्मन: वुर्ट्ज़–फिटिग (Ar–X + R–X) और फिटिग (Ar–X + Ar–X)। शुष्क ईथर में Mg के साथ R–X ग्रिन्यार अभिकर्मक R–MgX देता है।",
  "k.list":"प्राथमिक (1°)|द्वितीयक (2°)|तृतीयक (3°)|ऐलिलिक|बेंज़िलिक|ऐरिल हैलाइड (हैलोऐरीन)|वाइनिलिक",
  "n.list":"1-ब्रोमोप्रोपेन|2-ब्रोमोप्रोपेन|2-क्लोरो-2-मेथिलप्रोपेन|3-क्लोरोप्रोप-1-ईन|(क्लोरोमेथिल)बेंज़ीन|ब्रोमोबेंज़ीन|क्लोरोएथीन",
  "q5":"{f} का आईयूपीएसी नाम लिखिए और उसका वर्गीकरण कीजिए।",
  "s5a":"हैलोजन वाले कार्बन को देखिए: {k}।",
  "s5b":"मूल शृंखला या वलय, फिर स्थान सहित हैलोजन उपसर्ग: {n}।",
  "a5":"{n}: {k}",
  "q6":"क्वथनांक के बढ़ते क्रम में लिखिए: {a}, {b}, {c}।",
  "s6.hal":"एक ही ऐल्किल समूह: बड़ा और भारी हैलोजन प्रबल वान्डर वाल्स बल देता है।",
  "s6.len":"एक ही हैलोजन: लंबी शृंखला की सतह अधिक, इसलिए वान्डर वाल्स बल प्रबल।",
  "s6.br":"समावयवी: अधिक शाखन से अणु गोल होता है, संपर्क कम, इसलिए क्वथनांक कम।",
  "q7":"थायोनिल क्लोराइड से एथेनॉल द्वारा क्लोरोएथेन बनाया जाता है: {e}। {m} g एथेनॉल से अधिकतम कितना क्लोरोएथेन मिलेगा?",
  "s7a":"n = {m} ÷ 46 = {n} मोल एथेनॉल",
  "s7b":"1 : 1, अतः {n} मोल × 64.5 ग्राम/मोल = {g} g। SO₂ और HCl गैस बनकर निकल जाती हैं, इसलिए उत्पाद शुद्ध करना आसान है।",
  "q8":"प्रयोगशाला में शिक्षक क्लोरोबेंज़ीन पर {r} की क्रिया कराते हैं (इलेक्ट्रॉनस्नेही प्रतिस्थापन)। नया समूह कहाँ जुड़ता है और क्या बनता है?",
  "s8a":"Cl अपने –I प्रभाव से इलेक्ट्रॉन खींचता है (वलय बेंज़ीन से धीमी क्रिया करता है), पर अनुनाद से एकाकी युग्म इलेक्ट्रॉन ऑर्थो और पैरा स्थान को देता है।",
  "s8b":"उत्पाद: {o} (ऑर्थो) और {p} (पैरा, मुख्य: कम भीड़)।",
  "a8":"{p} (मुख्य) + {o}"
 },
 te:{
  "x1":"X ఉన్న కార్బన్‌ను బట్టి వర్గీకరణ: 1°, 2° లేదా 3° ఆల్కైల్ హాలైడ్‌లు; ఆ కార్బన్ C=C లేదా బెంజీన్ వలయం పక్కన ఉంటే అల్లైలిక్ లేదా బెంజైలిక్; X నేరుగా C=C కార్బన్‌పై లేదా వలయంపై ఉంటే వినైలిక్ లేదా ఏరిల్ (హాలోఏరీన్‌లు). ఐయూపీఏసీ పేరులో హాలోజన్ పూర్వపదం: CH₃CHClCH₃ = 2-క్లోరోప్రొపేన్, C₆H₅Cl = క్లోరోబెంజీన్.",
  "x2":"C–X బంధం ధ్రువ బంధం (C δ+, X δ−); C–F నుండి C–I వరకు పొడవుగా, బలహీనంగా మారుతుంది. హాలోఆల్కేన్‌ల తయారీ: ఆల్కహాల్‌ల నుండి (ZnCl₂ తో HX, PCl₅, లేదా SOCl₂ — SO₂, HCl వాయువులుగా పోతాయి కాబట్టి అత్యంత శుభ్రమైనది), ఆల్కీన్ + HX నుండి, లేదా హాలోజన్ మార్పిడితో (ఫింకెల్‌స్టైన్: అసిటోన్‌లో NaI; స్వార్ట్స్: AgF). హాలోఏరీన్‌లు: బెంజీన్‌పై FeCl₃ తో Cl₂, లేదా డయాజోనియం లవణాల నుండి (శాండ్‌మేయర్).",
  "x3":"మోలార్ ద్రవ్యరాశితో బాష్పీభవన స్థానం పెరుగుతుంది: R–I > R–Br > R–Cl > R–F; పొడవైన గొలుసులు ఎక్కువ ఉష్ణోగ్రత వద్ద మరుగుతాయి, కానీ శాఖలు దాన్ని తగ్గిస్తాయి (ఉపరితల స్పర్శ తక్కువ). బ్రోమో, అయోడో, బహు-క్లోరో సమ్మేళనాలు నీటికంటే సాంద్రమైనవి. హాలోఆల్కేన్‌లు నీటిలో దాదాపు కరగవు: అవి తెంచాల్సిన హైడ్రోజన్ బంధాలంత బలమైన బంధాలను ఏర్పరచలేవు.",
  "x4":"హాలోఏరీన్‌లు కేంద్రకాకర్షక ప్రతిక్షేపణను నిరోధిస్తాయి (అనునాదం వల్ల C–X కు పాక్షిక ద్విబంధ లక్షణం), కానీ ఎలక్ట్రాన్ ఆకర్షక ప్రతిక్షేపణ జరుపుతాయి: Cl వలయాన్ని నెమ్మదింపజేసినా కొత్త సమూహాన్ని ఆర్థో, పారా స్థానాలకు పంపుతుంది. పొడి ఈథర్‌లో Na తో జతకూడటం: వర్ట్జ్–ఫిట్టిగ్ (Ar–X + R–X), ఫిట్టిగ్ (Ar–X + Ar–X). పొడి ఈథర్‌లో Mg తో R–X గ్రిన్యార్డ్ కారకం R–MgX ను ఇస్తుంది.",
  "k.list":"ప్రాథమిక (1°)|ద్వితీయ (2°)|తృతీయ (3°)|అల్లైలిక్|బెంజైలిక్|ఏరిల్ హాలైడ్ (హాలోఏరీన్)|వినైలిక్",
  "n.list":"1-బ్రోమోప్రొపేన్|2-బ్రోమోప్రొపేన్|2-క్లోరో-2-మిథైల్‌ప్రొపేన్|3-క్లోరోప్రొప్-1-ఈన్|(క్లోరోమిథైల్)బెంజీన్|బ్రోమోబెంజీన్|క్లోరోఈథీన్",
  "q5":"{f} కు ఐయూపీఏసీ పేరు రాసి, దాన్ని వర్గీకరించండి.",
  "s5a":"హాలోజన్ ఉన్న కార్బన్‌ను చూడండి: {k}.",
  "s5b":"ప్రధాన గొలుసు లేదా వలయం, తర్వాత స్థానంతో హాలోజన్ పూర్వపదం: {n}.",
  "a5":"{n}: {k}",
  "q6":"బాష్పీభవన స్థానం పెరిగే క్రమంలో అమర్చండి: {a}, {b}, {c}.",
  "s6.hal":"ఒకే ఆల్కైల్ సమూహం: పెద్ద, బరువైన హాలోజన్ బలమైన వాండర్ వాల్స్ బలాలను ఇస్తుంది.",
  "s6.len":"ఒకే హాలోజన్: పొడవైన గొలుసుకు ఉపరితలం ఎక్కువ, కాబట్టి వాండర్ వాల్స్ బలాలు బలమైనవి.",
  "s6.br":"సాదృశ్యాలు: శాఖలు ఎక్కువైతే అణువు గుండ్రంగా మారి స్పర్శ తగ్గుతుంది, కాబట్టి తక్కువ వద్ద మరుగుతుంది.",
  "q7":"ఇథనాల్‌ను థయోనైల్ క్లోరైడ్‌తో చర్య జరిపి క్లోరోఈథేన్ తయారుచేస్తారు: {e}. {m} g ఇథనాల్ నుండి గరిష్ఠంగా ఎంత క్లోరోఈథేన్ వస్తుంది?",
  "s7a":"n = {m} ÷ 46 = {n} మోల్ ఇథనాల్",
  "s7b":"1 : 1, కాబట్టి {n} మోల్ × 64.5 గ్రా/మోల్ = {g} g. SO₂, HCl వాయువులుగా పోతాయి, కాబట్టి ఉత్పన్నాన్ని శుద్ధి చేయడం సులభం.",
  "q8":"ప్రయోగశాలలో ఉపాధ్యాయుడు క్లోరోబెంజీన్‌ను {r} తో చర్య జరుపుతారు (ఎలక్ట్రాన్ ఆకర్షక ప్రతిక్షేపణ). కొత్త సమూహం ఎక్కడ చేరుతుంది, ఏమి ఏర్పడుతుంది?",
  "s8a":"Cl తన –I ప్రభావంతో ఎలక్ట్రాన్‌లను లాగుతుంది (వలయం బెంజీన్ కంటే నెమ్మదిగా చర్య జరుపుతుంది), కానీ అనునాదం ద్వారా ఒంటరి జంట ఎలక్ట్రాన్‌లను ఆర్థో, పారా స్థానాలకు ఇస్తుంది.",
  "s8b":"ఉత్పన్నాలు: {o} (ఆర్థో), {p} (పారా, ప్రధానం: రద్దీ తక్కువ).",
  "a8":"{p} (ప్రధానం) + {o}"
 },
 ta:{
  "x1":"X உள்ள கார்பனைக் கொண்டு வகைப்பாடு: 1°, 2° அல்லது 3° ஆல்கைல் ஹாலைடுகள்; அந்தக் கார்பன் C=C அல்லது பென்சீன் வளையத்தின் அருகில் இருந்தால் அல்லைலிக் அல்லது பென்சைலிக்; X நேரடியாக C=C கார்பனில் அல்லது வளையத்தில் இருந்தால் வினைலிக் அல்லது அரைல் (ஹாலோஅரீன்கள்). ஐயூபிஏசி பெயரில் ஹாலஜன் முன்னொட்டு: CH₃CHClCH₃ = 2-குளோரோபுரோப்பேன், C₆H₅Cl = குளோரோபென்சீன்.",
  "x2":"C–X பிணைப்பு முனைவுள்ளது (C δ+, X δ−); C–F இலிருந்து C–I வரை நீளமாகவும் வலுவிழந்தும் போகிறது. ஹாலோஆல்கேன் தயாரிப்பு: ஆல்கஹால்களிலிருந்து (ZnCl₂ உடன் HX, PCl₅, அல்லது SOCl₂ — SO₂, HCl வாயுக்களாக வெளியேறுவதால் மிகத் தூய்மையானது), ஆல்கீன் + HX இலிருந்து, அல்லது ஹாலஜன் பரிமாற்றம் (ஃபிங்கெல்ஸ்டைன்: அசிட்டோனில் NaI; ஸ்வார்ட்ஸ்: AgF). ஹாலோஅரீன்கள்: பென்சீனில் FeCl₃ உடன் Cl₂, அல்லது டையசோனியம் உப்புகளிலிருந்து (சாண்ட்மேயர்).",
  "x3":"மோலார் நிறையுடன் கொதிநிலை உயர்கிறது: R–I > R–Br > R–Cl > R–F; நீண்ட சங்கிலிகள் அதிகக் கொதிநிலை கொண்டவை, ஆனால் கிளைகள் அதைக் குறைக்கின்றன (மேற்பரப்புத் தொடர்பு குறைவு). புரோமோ, அயோடோ, பல-குளோரோ சேர்மங்கள் நீரைவிட அடர்த்தி மிக்கவை. ஹாலோஆல்கேன்கள் நீரில் அரிதாகவே கரைகின்றன: உடைக்க வேண்டிய ஹைட்ரஜன் பிணைப்புகள் அளவுக்கு வலுவான பிணைப்புகளை அவை உருவாக்க முடியாது.",
  "x4":"ஹாலோஅரீன்கள் கருக்கவர் பதிலீட்டை எதிர்க்கின்றன (உடனிசைவால் C–X க்கு பகுதி இரட்டைப் பிணைப்புத் தன்மை), ஆனால் எலக்ட்ரான்கவர் பதிலீடு நடைபெறுகிறது: Cl வளையத்தை மெதுவாக்கினாலும் புதிய தொகுதியை ஆர்த்தோ, பாரா இடங்களுக்கு அனுப்புகிறது. உலர் ஈதரில் Na உடன் இணைதல்: உர்ட்ஸ்–ஃபிட்டிக் (Ar–X + R–X), ஃபிட்டிக் (Ar–X + Ar–X). உலர் ஈதரில் Mg உடன் R–X கிரிக்னார்டு வினைப்பொருள் R–MgX தருகிறது.",
  "k.list":"முதல்நிலை (1°)|இரண்டாம்நிலை (2°)|மூன்றாம்நிலை (3°)|அல்லைலிக்|பென்சைலிக்|அரைல் ஹாலைடு (ஹாலோஅரீன்)|வினைலிக்",
  "n.list":"1-புரோமோபுரோப்பேன்|2-புரோமோபுரோப்பேன்|2-குளோரோ-2-மெத்தில்புரோப்பேன்|3-குளோரோபுரோப்-1-ஈன்|(குளோரோமெத்தில்)பென்சீன்|புரோமோபென்சீன்|குளோரோஈத்தீன்",
  "q5":"{f} க்கு ஐயூபிஏசி பெயர் எழுதி அதை வகைப்படுத்துக.",
  "s5a":"ஹாலஜன் உள்ள கார்பனைப் பாருங்கள்: {k}.",
  "s5b":"முதன்மைச் சங்கிலி அல்லது வளையம், பின் இடத்துடன் ஹாலஜன் முன்னொட்டு: {n}.",
  "a5":"{n}: {k}",
  "q6":"கொதிநிலை ஏறுவரிசையில் அமைக்க: {a}, {b}, {c}.",
  "s6.hal":"ஒரே ஆல்கைல் தொகுதி: பெரிய, கனமான ஹாலஜன் வலுவான வாண்டர் வால்ஸ் விசைகளைத் தருகிறது.",
  "s6.len":"ஒரே ஹாலஜன்: நீண்ட சங்கிலிக்கு மேற்பரப்பு அதிகம், எனவே வாண்டர் வால்ஸ் விசைகள் வலுவானவை.",
  "s6.br":"மாற்றியங்கள்: கிளைகள் அதிகமானால் மூலக்கூறு உருண்டையாகி தொடர்பு குறைகிறது, எனவே குறைந்த வெப்பநிலையில் கொதிக்கிறது.",
  "q7":"எத்தனாலை தயோனைல் குளோரைடுடன் வினைப்படுத்தி குளோரோஈத்தேன் தயாரிக்கப்படுகிறது: {e}. {m} g எத்தனாலிலிருந்து அதிகபட்சம் எவ்வளவு குளோரோஈத்தேன் கிடைக்கும்?",
  "s7a":"n = {m} ÷ 46 = {n} மோல் எத்தனால்",
  "s7b":"1 : 1, எனவே {n} மோல் × 64.5 கி/மோல் = {g} g. SO₂, HCl வாயுக்களாக வெளியேறுவதால் விளைபொருளைத் தூய்மையாக்குவது எளிது.",
  "q8":"ஆய்வகத்தில் ஆசிரியர் குளோரோபென்சீனை {r} உடன் வினைப்படுத்துகிறார் (எலக்ட்ரான்கவர் பதிலீடு). புதிய தொகுதி எங்கு சேரும், என்ன உருவாகும்?",
  "s8a":"Cl தன் –I விளைவால் எலக்ட்ரான்களை இழுக்கிறது (வளையம் பென்சீனைவிட மெதுவாக வினைபுரிகிறது), ஆனால் உடனிசைவால் தனி இரட்டை எலக்ட்ரான்களை ஆர்த்தோ, பாரா இடங்களுக்குத் தருகிறது.",
  "s8b":"விளைபொருள்கள்: {o} (ஆர்த்தோ), {p} (பாரா, முதன்மை: நெரிசல் குறைவு).",
  "a8":"{p} (முதன்மை) + {o}"
 },
 kn:{
  "x1":"X ಇರುವ ಕಾರ್ಬನ್ ಆಧಾರದ ವರ್ಗೀಕರಣ: 1°, 2° ಅಥವಾ 3° ಆಲ್ಕೈಲ್ ಹ್ಯಾಲೈಡ್‌ಗಳು; ಆ ಕಾರ್ಬನ್ C=C ಅಥವಾ ಬೆಂಜೀನ್ ಉಂಗುರದ ಪಕ್ಕದಲ್ಲಿದ್ದರೆ ಅಲೈಲಿಕ್ ಅಥವಾ ಬೆಂಜೈಲಿಕ್; X ನೇರವಾಗಿ C=C ಕಾರ್ಬನ್ ಅಥವಾ ಉಂಗುರದ ಮೇಲಿದ್ದರೆ ವೈನೈಲಿಕ್ ಅಥವಾ ಏರೈಲ್ (ಹ್ಯಾಲೋಏರೀನ್‌ಗಳು). ಐಯುಪಿಎಸಿ ಹೆಸರಿನಲ್ಲಿ ಹ್ಯಾಲೋಜನ್ ಪೂರ್ವಪ್ರತ್ಯಯ: CH₃CHClCH₃ = 2-ಕ್ಲೋರೋಪ್ರೊಪೇನ್, C₆H₅Cl = ಕ್ಲೋರೋಬೆಂಜೀನ್.",
  "x2":"C–X ಬಂಧ ಧ್ರುವೀಯ (C δ+, X δ−); C–F ನಿಂದ C–I ವರೆಗೆ ಉದ್ದವೂ ದುರ್ಬಲವೂ ಆಗುತ್ತದೆ. ಹ್ಯಾಲೋಆಲ್ಕೇನ್ ತಯಾರಿಕೆ: ಆಲ್ಕೋಹಾಲ್‌ಗಳಿಂದ (ZnCl₂ ಜೊತೆ HX, PCl₅, ಅಥವಾ SOCl₂ — SO₂, HCl ಅನಿಲವಾಗಿ ಹೊರಹೋಗುವುದರಿಂದ ಅತ್ಯಂತ ಶುದ್ಧ), ಆಲ್ಕೀನ್ + HX ನಿಂದ, ಅಥವಾ ಹ್ಯಾಲೋಜನ್ ವಿನಿಮಯದಿಂದ (ಫಿಂಕೆಲ್‌ಸ್ಟೈನ್: ಅಸಿಟೋನ್‌ನಲ್ಲಿ NaI; ಸ್ವಾರ್ಟ್ಸ್: AgF). ಹ್ಯಾಲೋಏರೀನ್‌ಗಳು: ಬೆಂಜೀನ್ ಮೇಲೆ FeCl₃ ಜೊತೆ Cl₂, ಅಥವಾ ಡಯಾಜೋನಿಯಂ ಲವಣಗಳಿಂದ (ಸ್ಯಾಂಡ್‌ಮೇಯರ್).",
  "x3":"ಮೋಲಾರ್ ರಾಶಿಯೊಂದಿಗೆ ಕುದಿಬಿಂದು ಏರುತ್ತದೆ: R–I > R–Br > R–Cl > R–F; ಉದ್ದ ಸರಪಳಿಗಳು ಹೆಚ್ಚು ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತವೆ, ಆದರೆ ಕವಲುಗಳು ಅದನ್ನು ಇಳಿಸುತ್ತವೆ (ಮೇಲ್ಮೈ ಸಂಪರ್ಕ ಕಡಿಮೆ). ಬ್ರೋಮೋ, ಅಯೋಡೋ, ಬಹು-ಕ್ಲೋರೋ ಸಂಯುಕ್ತಗಳು ನೀರಿಗಿಂತ ಸಾಂದ್ರ. ಹ್ಯಾಲೋಆಲ್ಕೇನ್‌ಗಳು ನೀರಿನಲ್ಲಿ ಬಹುತೇಕ ಕರಗುವುದಿಲ್ಲ: ಮುರಿಯಬೇಕಾದ ಹೈಡ್ರೋಜನ್ ಬಂಧಗಳಷ್ಟು ಬಲವಾದ ಬಂಧಗಳನ್ನು ಅವು ರೂಪಿಸಲಾರವು.",
  "x4":"ಹ್ಯಾಲೋಏರೀನ್‌ಗಳು ನ್ಯೂಕ್ಲಿಯೋಫಿಲಿಕ್ ಆದೇಶವನ್ನು ವಿರೋಧಿಸುತ್ತವೆ (ಅನುರಣನದಿಂದ C–X ಗೆ ಭಾಗಶಃ ದ್ವಿಬಂಧ ಗುಣ), ಆದರೆ ಎಲೆಕ್ಟ್ರೋಫಿಲಿಕ್ ಆದೇಶ ನಡೆಯುತ್ತದೆ: Cl ಉಂಗುರವನ್ನು ನಿಧಾನಗೊಳಿಸಿದರೂ ಹೊಸ ಗುಂಪನ್ನು ಆರ್ಥೋ, ಪ್ಯಾರಾ ಸ್ಥಾನಗಳಿಗೆ ಕಳುಹಿಸುತ್ತದೆ. ಒಣ ಈಥರ್‌ನಲ್ಲಿ Na ಜೊತೆ ಜೋಡಣೆ: ವರ್ಟ್ಜ್–ಫಿಟ್ಟಿಗ್ (Ar–X + R–X), ಫಿಟ್ಟಿಗ್ (Ar–X + Ar–X). ಒಣ ಈಥರ್‌ನಲ್ಲಿ Mg ಜೊತೆ R–X ಗ್ರಿಗ್ನಾರ್ಡ್ ಕಾರಕ R–MgX ನೀಡುತ್ತದೆ.",
  "k.list":"ಪ್ರಾಥಮಿಕ (1°)|ದ್ವಿತೀಯ (2°)|ತೃತೀಯ (3°)|ಅಲೈಲಿಕ್|ಬೆಂಜೈಲಿಕ್|ಏರೈಲ್ ಹ್ಯಾಲೈಡ್ (ಹ್ಯಾಲೋಏರೀನ್)|ವೈನೈಲಿಕ್",
  "n.list":"1-ಬ್ರೋಮೋಪ್ರೊಪೇನ್|2-ಬ್ರೋಮೋಪ್ರೊಪೇನ್|2-ಕ್ಲೋರೋ-2-ಮೀಥೈಲ್‌ಪ್ರೊಪೇನ್|3-ಕ್ಲೋರೋಪ್ರೊಪ್-1-ಈನ್|(ಕ್ಲೋರೋಮೀಥೈಲ್)ಬೆಂಜೀನ್|ಬ್ರೋಮೋಬೆಂಜೀನ್|ಕ್ಲೋರೋಈಥೀನ್",
  "q5":"{f} ಗೆ ಐಯುಪಿಎಸಿ ಹೆಸರು ಬರೆದು ಅದನ್ನು ವರ್ಗೀಕರಿಸಿ.",
  "s5a":"ಹ್ಯಾಲೋಜನ್ ಇರುವ ಕಾರ್ಬನ್ ನೋಡಿ: {k}.",
  "s5b":"ಮುಖ್ಯ ಸರಪಳಿ ಅಥವಾ ಉಂಗುರ, ನಂತರ ಸ್ಥಾನ ಸಹಿತ ಹ್ಯಾಲೋಜನ್ ಪೂರ್ವಪ್ರತ್ಯಯ: {n}.",
  "a5":"{n}: {k}",
  "q6":"ಕುದಿಬಿಂದುವಿನ ಏರಿಕೆಯ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: {a}, {b}, {c}.",
  "s6.hal":"ಒಂದೇ ಆಲ್ಕೈಲ್ ಗುಂಪು: ದೊಡ್ಡ, ಭಾರವಾದ ಹ್ಯಾಲೋಜನ್ ಬಲವಾದ ವಾಂಡರ್ ವಾಲ್ಸ್ ಬಲಗಳನ್ನು ನೀಡುತ್ತದೆ.",
  "s6.len":"ಒಂದೇ ಹ್ಯಾಲೋಜನ್: ಉದ್ದ ಸರಪಳಿಗೆ ಮೇಲ್ಮೈ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ವಾಂಡರ್ ವಾಲ್ಸ್ ಬಲಗಳು ಬಲವಾದವು.",
  "s6.br":"ಸಮಾಂಗಿಗಳು: ಕವಲು ಹೆಚ್ಚಾದಂತೆ ಅಣು ದುಂಡಾಗಿ ಸಂಪರ್ಕ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ತಾಪದಲ್ಲಿ ಕುದಿಯುತ್ತದೆ.",
  "q7":"ಎಥನಾಲ್ ಅನ್ನು ಥಯೋನೈಲ್ ಕ್ಲೋರೈಡ್‌ನೊಂದಿಗೆ ವರ್ತಿಸಿ ಕ್ಲೋರೋಈಥೇನ್ ತಯಾರಿಸಲಾಗುತ್ತದೆ: {e}. {m} g ಎಥನಾಲ್‌ನಿಂದ ಗರಿಷ್ಠ ಎಷ್ಟು ಕ್ಲೋರೋಈಥೇನ್ ದೊರೆಯುತ್ತದೆ?",
  "s7a":"n = {m} ÷ 46 = {n} ಮೋಲ್ ಎಥನಾಲ್",
  "s7b":"1 : 1, ಆದ್ದರಿಂದ {n} ಮೋಲ್ × 64.5 ಗ್ರಾಂ/ಮೋಲ್ = {g} g. SO₂, HCl ಅನಿಲವಾಗಿ ಹೊರಹೋಗುವುದರಿಂದ ಉತ್ಪನ್ನ ಶುದ್ಧೀಕರಿಸುವುದು ಸುಲಭ.",
  "q8":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಶಿಕ್ಷಕರು ಕ್ಲೋರೋಬೆಂಜೀನ್ ಅನ್ನು {r} ಜೊತೆ ವರ್ತಿಸುತ್ತಾರೆ (ಎಲೆಕ್ಟ್ರೋಫಿಲಿಕ್ ಆದೇಶ). ಹೊಸ ಗುಂಪು ಎಲ್ಲಿ ಸೇರುತ್ತದೆ, ಏನು ಉಂಟಾಗುತ್ತದೆ?",
  "s8a":"Cl ತನ್ನ –I ಪರಿಣಾಮದಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ಎಳೆಯುತ್ತದೆ (ಉಂಗುರ ಬೆಂಜೀನ್‌ಗಿಂತ ನಿಧಾನ), ಆದರೆ ಅನುರಣನದಿಂದ ಏಕಾಂಗಿ ಜೋಡಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಆರ್ಥೋ, ಪ್ಯಾರಾ ಸ್ಥಾನಗಳಿಗೆ ನೀಡುತ್ತದೆ.",
  "s8b":"ಉತ್ಪನ್ನಗಳು: {o} (ಆರ್ಥೋ), {p} (ಪ್ಯಾರಾ, ಮುಖ್ಯ: ದಟ್ಟಣೆ ಕಡಿಮೆ).",
  "a8":"{p} (ಮುಖ್ಯ) + {o}"
 }
};
const addX=o=>{ Object.keys(XI).forEach(l=>{ const t=XI[l]; Object.keys(t).forEach(k=>{ o[l][k]=(l==='en'||l==='es')?t[k]:t[k].replace(/\{\w+\}|(?:[A-Z][a-z]?){2,}/g,m=>m[0]==='{'?m:XF(m)); }); }); return o; };
TB.topic({
id:ID, subj:'chem', ord:52, short:"CₙH₂ₙ₊₂₋ₓXₓ",
hint:[],
route:[{re:'haloalk|halogenoalk|alkyl halide|\\bh?cfcs?\\b|\\bhfcs?\\b|freon|chlorofluoro|ozone|chloroform|halon|refrigerant|tetrachlorometh|carbon tetrachloride|\\bpvc\\b|chloroeth|chlorometh|dichlorometh|haloalcan|halogenuro|clorofluoro|ozono|cloroformo|refrigerante|\\bccl|\\bchcl|\\bch2cl|\\bch3cl|\\bc2h5cl', kw:'hx', s:10}],   // beats alkanes (chains), polymers (PVC) and functional groups
formula:'CₙH₂ₙ₊₂ → CₙH₂ₙ₊₂₋ₓXₓ',
params:{ n:{l:'p.n',min:1,max:4,step:1}, cl:{l:'p.cl',min:0,max:10,step:1}, f:{l:'p.f',min:0,max:10,step:1} },
examples:[
  {id:'fridge',set:{n:1,cl:2,f:2}},
  {id:'ozone',set:{n:1,cl:3,f:1}},
  {id:'chloroform',set:{n:1,cl:3,f:0}},
  {id:'pvc',set:{n:2,cl:1,f:0}}
],
calc(p){ return info(p); },
vals(p,r,ex){ return [[tx('v.f'),r.F],[tx('v.k'),tx(r.k)],[tx('v.m'),tx('u.gmol',{M:fmt(r.M,1)})],[tx('v.pcl'),fmt(r.pcl,1)+' %'],[tx('v.r'),r.R==null?'—':'R-'+r.R],[tx('v.o3'),r.cl?'≈ '+fmt(r.o3):'0']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], clIn=Math.round(+p.cl||0), fIn=Math.round(+p.f||0), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and formulas are filled in with {placeholders}.
  const st=['fridge','ozone','chloroform','pvc'].includes(ex.id)?S('st_'+ex.id):'';
  const fam=S('fam_'+r.k.slice(2));
  out.push(st+' '+S(r.n>1?'board':'board1',{n:r.n,cl:r.cl,f:r.f}));
  out.push(S(r.n>1?'what':'what1',{n:r.n,S:r.S}));
  if(clIn>r.cl||fIn>r.f) out.push(S('noFit',{S:r.S,ci:clIn,fi:fIn,cl:r.cl,f:r.f}));
  out.push(S(r.h===1?'left1':'left',{S:r.S,cl:r.cl,f:r.f,h:r.h,F:r.F,fam}));
  out.push(r.cl?S(r.cl===1?'oz1':'ozN',{cl:r.cl,o3:fmt(r.o3)}):S('noOz'));
  if(ex.id==='chloroform') out.push(S('safeChl'));
  if(ex.id==='pvc') out.push(S('safePvc'));
  out.push(S(r.cl?'tryZero':'tryAdd'));
  return out; },
talk(p,r,ex){ return [tx('t1',{n:r.n,s:r.S,cl:r.cl,fl:r.f,h:r.h,f:r.F}),r.cl?tx('t2o',{cl:r.cl,o:fmt(r.o3)}):tx('t2n'),tx('t3'),tx('t4.'+ex.id)].concat(xTalk(p,r,ex)); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const g=clamp((t%8)/3,0,1), nX=r.cl+r.f, done=t>=999?nX:Math.floor(g*nX+1e-9);
  c.fillStyle=THEME.panel; rr(c,16,16,270,370,14); c.fill(); rr(c,300,16,420,370,14); c.fill(); rr(c,734,16,210,370,14); c.fill();
  c.textAlign='center'; c.textBaseline='middle';
  // the everyday setting
  if(ex.id==='fridge'){ c.fillStyle='#eceff1'; rr(c,86,70,130,250,12); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.beginPath(); c.moveTo(86,160); c.lineTo(216,160); c.stroke(); c.fillStyle='#90a4ae'; c.fillRect(196,95,8,40); c.fillRect(196,180,8,60);
    c.strokeStyle='#4fc3f7'; c.lineWidth=4; c.beginPath(); for(let k=0;k<6;k++){ c.moveTo(232,90+k*36); c.lineTo(262,90+k*36+18); } c.stroke();
    for(let k=0;k<5;k++){ const y=300-((t*40+k*50)%220); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(247,y,5,0,7); c.fill(); } label(c,tx('c.fridge'),151,350,THEME.ink,15); }
  else if(ex.id==='ozone'){ c.fillStyle='#1e88e5'; c.beginPath(); c.arc(151,420,190,Math.PI*1.15,Math.PI*1.85); c.lineTo(151,420); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.arc(151,420,190,Math.PI*1.35,Math.PI*1.55); c.lineTo(151,420); c.fill();
    const hole=clamp(r.cl/8,0,1)*g; c.strokeStyle='rgba(129,212,250,0.85)'; c.lineWidth=16; c.beginPath(); c.arc(151,420,250,Math.PI*1.18,Math.PI*1.5-0.3*hole); c.stroke(); c.beginPath(); c.arc(151,420,250,Math.PI*1.5+0.3*hole,Math.PI*1.82); c.stroke();
    c.fillStyle='#b0bec5'; rr(c,60,250,26,60,6); c.fill(); c.fillStyle='#e53935'; c.fillRect(64,240,18,12); for(let k=0;k<4;k++){ const s=(t*0.5+k/4)%1; c.fillStyle='rgba(200,230,201,'+(1-s)+')'; c.beginPath(); c.arc(78+s*60,240-s*150,4+4*s,0,7); c.fill(); }
    label(c,tx('c.o3'),151,110,THEME.vel,14); label(c,tx('c.spray'),151,350,THEME.ink,15); }
  else if(ex.id==='chloroform'){ c.fillStyle='#795548'; rr(c,96,120,110,180,12); c.fill(); c.fillStyle='#5d4037'; c.fillRect(126,92,50,30); c.fillStyle='#fff8e1'; rr(c,108,170,86,60,6); c.fill();
    c.fillStyle='#3e2723'; c.font='800 20px '+CF; c.fillText(r.F,151,200,80); c.fillStyle='#ffca28'; c.beginPath(); c.moveTo(151,240); c.lineTo(170,272); c.lineTo(132,272); c.closePath(); c.fill(); c.fillStyle='#3e2723'; c.fillText('!',151,262);
    for(let k=0;k<3;k++){ const s=(t*0.3+k/3)%1; c.fillStyle='rgba(176,190,197,'+(0.6*(1-s))+')'; c.beginPath(); c.arc(151+20*Math.sin(t+k),88-s*60,6+6*s,0,7); c.fill(); } label(c,tx('c.lab'),151,350,THEME.ink,15); }
  else { c.fillStyle='#cfd8dc'; c.fillRect(40,140,200,46); c.fillRect(176,140,46,170); c.fillStyle='#b0bec5'; c.fillRect(30,132,18,62); c.fillRect(168,290,62,18);
    c.fillStyle='#4fc3f7'; for(let k=0;k<5;k++){ const s=(t*0.25+k/5)%1; const x=s<0.6?50+s/0.6*150:199, y=s<0.6?163:163+(s-0.6)/0.4*130; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
    c.font='800 15px '+CF; c.fillStyle=THEME.ink; c.fillText(F('–CH₂–CHCl–CH₂–CHCl–'),140,230,240); label(c,tx('c.pipe'),140,350,THEME.ink,15); }
  // the molecule: carbon chain, H atoms swapped for Cl and F one by one
  const n=r.n, z=n<=2?1.3:1, sp=n>=4?76:n===3?92:120, cx=510, cy=190, x0=cx-(n-1)*sp/2, slots=[], L=64*z;
  for(let i=0;i<n;i++){ const x=x0+i*sp; if(i===0) slots.push([x,cy,x-L,cy]); slots.push([x,cy,x,cy-L]); slots.push([x,cy,x,cy+L]); if(i===n-1) slots.push([x,cy,x+L,cy]); }
  const kind=slots.map((s,i)=>i<done?(i<r.cl?'Cl':i<r.cl+r.f?'F':'H'):'H');
  c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); for(let i=0;i<n-1;i++){ c.moveTo(x0+i*sp,cy); c.lineTo(x0+(i+1)*sp,cy); } slots.forEach(s=>{ c.moveTo(s[0],s[1]); c.lineTo(s[2],s[3]); }); c.stroke();
  const atom=(x,y,e,rad)=>{ c.fillStyle=e==='C'?'#455a64':e==='Cl'?'#43a047':e==='F'?'#c0ca33':'#eceff1'; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); c.fillStyle=e==='H'?'#263238':'#fff'; c.font='800 '+(rad>18?17:15)+'px '+CF; c.fillText(e,x,y+1); };
  slots.forEach((s,i)=>{ const k=kind[i], pop=i===done-1&&t<999?1+0.25*Math.sin(t*8):1; atom(s[2],s[3],k,(k==='H'?14:k==='F'?17:19)*pop*z); });
  for(let i=0;i<n;i++) atom(x0+i*sp,cy,'C',22*z);
  label(c,tx('c.mol'),510,40,THEME.ink,15); label(c,r.F,510,318,THEME.gold,24);
  label(c,'● H',380,360,THEME.muted,14); label(c,'● Cl',470,360,'#43a047',14); label(c,'● F',560,360,'#9e9d24',14); label(c,'= '+r.h+' · '+r.cl+' · '+r.f,650,360,THEME.ink,14);
  // the ozone layer: one freed Cl atom breaks O₃ molecules again and again
  label(c,tx('c.o3'),839,40,THEME.vel,15);
  const broken=r.cl?Math.floor(((t%6)/6)*12)+(t>=999?12:0):0;
  for(let k=0;k<12;k++){ const x=772+(k%3)*66, y=90+Math.floor(k/3)*56, gone=r.cl&&k<Math.min(12,broken);
    c.globalAlpha=gone?0.18:1; c.fillStyle='#29b6f6'; [[-12,4],[0,-6],[12,4]].forEach(([dx,dy])=>{ c.beginPath(); c.arc(x+dx,y+dy,8,0,7); c.fill(); }); c.globalAlpha=1; }
  if(r.cl){ const k=Math.min(11,broken), x=772+(k%3)*66, y=90+Math.floor(k/3)*56; c.fillStyle='#43a047'; c.beginPath(); c.arc(x+20*Math.cos(t*5),y+20*Math.sin(t*5),9,0,7); c.fill();
    label(c,tx('c.break'),839,320,THEME.fric,13); }
  else label(c,tx('c.safe'),839,320,THEME.good,13);
  label(c,'UV ↓',839,355,THEME.gold,13);
  // cards
  const cards=[[tx('v.f'),r.F],[tx('v.m'),tx('u.gmol',{M:fmt(r.M,1)})],[tx('v.pcl'),fmt(r.pcl,1)+' %'],[tx('v.k'),tx(r.k)]];
  cards.forEach(([a,b],i)=>{ const x=16+i*233; c.fillStyle=THEME.panel; rr(c,x,400,221,124,12); c.fill(); c.textAlign='center';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+110,430,205); c.fillStyle=i===3?(r.cl?THEME.fric:THEME.good):THEME.ink; c.font='900 '+(i===3?20:24)+'px '+CF; c.fillText(b,x+110,478,205); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{f:r.F}),
    steps:[`M = 12 × ${r.n} + 1 × ${r.h} + 35.5 × ${r.cl} + 19 × ${r.f} = ${tx('u.gmol',{M:fmt(r.M,1)})}`,`Cl % = 35.5 × ${r.cl} ÷ ${fmt(r.M,1)} × 100 = ${fmt(r.pcl,1)} %`],
    ans:tx('a1',{m:fmt(r.M,1),p:fmt(r.pcl,1)})};
  const A=pick([[1,0,3,1],[1,0,2,2],[1,0,1,3],[1,1,1,2],[1,1,2,1],[2,0,3,3],[2,2,0,4]]), R=rno(A[0],A[1],A[3]), d=R+90;
  const q2={q:tx('q2',{f:fm(A[0],A[1],A[2],A[3])}),steps:[tx('s2a',{c:A[0],h:A[1],fl:A[3],d:String(d).padStart(3,'0')}),`${String(d).padStart(3,'0')} − 90 = ${R}`],ans:'R-'+R};
  const B=pick([[1,3,1],[1,2,2],[1,1,3],[1,0,4],[2,5,1]]), MB=mm(B[0],B[1],B[2],0), PB=35.5*B[2]/MB*100;
  const q3={q:tx('q3',{f:fm(B[0],B[1],B[2],0)}),steps:[`M = 12 × ${B[0]} + 1 × ${B[1]} + 35.5 × ${B[2]} = ${tx('u.gmol',{M:fmt(MB,1)})}`,`35.5 × ${B[2]} ÷ ${fmt(MB,1)} × 100 = ${fmt(PB,1)} %`],ans:fmt(PB,1)+' % Cl'};
  const n4=rint(2,4), x4=rint(1,3), s4=2*n4+2;
  const q4={q:tx('q4',{n:n4,x:x4}),steps:[`2n + 2 = 2 × ${n4} + 2 = ${s4}`,tx('s4b',{s:s4,x:x4,h:s4-x4})],ans:fm(n4,s4-x4,x4,0)};
  return [cur,q2,q3,q4].concat(xProb(p,r,ex));
},
parse(q,nums,setP,x){ const KW=x.KW, raw=x.raw; let got=false;
  // a refrigerant code: CFC-12, HCFC-22, R-134a
  const rc=raw.match(/\b(?:h?cfc|hfc|r)\s*-?\s*(\d{2,3})/i);
  if(rc){ const d=+rc[1], n=d<100?1:Math.floor(d/100)+1, h=Math.floor(d/10)%10-1, f=d%10, S=2*n+2;
    if(n<=4&&h>=0&&h+f<=S){ setP('n',n); setP('f',f); setP('cl',S-h-f,tx('u.code',{c:F(rc[0].toUpperCase()),f:fm(n,h,S-h-f,f)})); got=true; } }
  // a formula: CCl3F, CHCl3, C2H5Cl, CH2Cl2
  const fx=!got&&raw.match(/\bC(\d?)(?:H(\d{0,2}))?(?:Cl(\d?))?(?:F(\d?))?(?![a-z])/);
  if(fx&&(fx[0].length>1)){ const n=+(fx[1]||1), h=fx[0].includes('H')?+(fx[2]||1):0, cl=fx[0].includes('Cl')?+(fx[3]||1):0, f=/F\d?$/.test(fx[0])?+(fx[4]||1):0;
    if(n<=4&&h+cl+f===2*n+2&&cl+f>0){ setP('n',n); setP('cl',cl); setP('f',f,tx('u.form',{f:fm(n,h,cl,f)})); got=true; } }
  nums.forEach(nm=>{ const pre=raw.slice(Math.max(0,nm.at-1),nm.at); if(/[A-Za-z-]/.test(pre)||got){ nm.kind='used'; return; }
    const a=after(x,nm), b=before(x,nm), v=Math.abs(nm.v), st=l=>(l||[]).some(w=>a.startsWith(w)), en=l=>(l||[]).some(w=>b.trimEnd().endsWith(w));
    if(st(KW.cw)) { setP('n',v); nm.kind='used'; } else if(st(KW.clw)){ setP('cl',v); nm.kind='used'; } else if(st(KW.fw)){ setP('f',v); nm.kind='used'; }
    else if(en(KW.cw)){ setP('n',v); nm.kind='used'; } else if(en(KW.clw)){ setP('cl',v); nm.kind='used'; } else if(en(KW.fw)){ setP('f',v); nm.kind='used'; } }); },
tests:[
  ["en","old fridge gas CFC-12","fridge",{"n":1,"cl":2,"f":2}],
  ["en","ozone hole: CCl3F from aerosol sprays","ozone",{"n":1,"cl":3,"f":1}],
  ["en","chloroform CHCl3 in the lab","chloroform",{"n":1,"cl":3,"f":0}],
  ["en","PVC pipe: 2 carbons with 1 chlorine","pvc",{"n":2,"cl":1,"f":0}],
  ["es","gas del refrigerador viejo CFC-12","fridge",{"n":1,"cl":2,"f":2}],
  ["es","agujero de la capa de ozono: CCl3F de los aerosoles","ozone",{"n":1,"cl":3,"f":1}],
  ["hi","पुराने फ्रिज की गैस CFC-12","fridge",{"n":1,"cl":2,"f":2}],
  ["hi","प्रयोगशाला में क्लोरोफॉर्म, 1 कार्बन और 3 क्लोरीन","chloroform",{"n":1,"cl":3,"f":0}],
  ["te","ఓజోన్ రంధ్రం: స్ప్రే డబ్బాల నుండి CCl3F","ozone",{"n":1,"cl":3,"f":1}],
  ["te","పీవీసీ పైపు: 2 కార్బన్లు, 1 క్లోరిన్","pvc",{"n":2,"cl":1,"f":0}],
  ["ta","பழைய குளிர்சாதனப் பெட்டி வாயு CFC-12","fridge",{"n":1,"cl":2,"f":2}],
  ["ta","ஆய்வகத்தில் குளோரோஃபார்ம் CHCl3","chloroform",{"n":1,"cl":3,"f":0}],
  ["kn","ಓಝೋನ್ ರಂಧ್ರ: ಸ್ಪ್ರೇ ಡಬ್ಬಿಯಿಂದ CCl3F","ozone",{"n":1,"cl":3,"f":1}],
  ["kn","ಪಿವಿಸಿ ಪೈಪು: 2 ಕಾರ್ಬನ್, 1 ಕ್ಲೋರಿನ್","pvc",{"n":2,"cl":1,"f":0}]
],
i18n:fixI(addX({
 en:{
   "sw.st_fridge":"Old fridges used gases like this to carry heat out.","sw.st_ozone":"Old spray cans used gases like this to push the spray out.","sw.st_chloroform":"Labs use liquids like chloroform as solvents.","sw.st_pvc":"PVC pipes are long chains with chlorine on them; here is a small piece.","sw.board1":"The board: {n} carbon, {cl} chlorine (Cl) and {f} fluorine (F) atoms.","sw.board":"The board: {n} carbons, {cl} chlorine (Cl) and {f} fluorine (F) atoms.","sw.what1":"A <b>haloalkane</b> is a carbon chain with some H atoms swapped for halogens such as Cl or F. A chain of {n} carbon has 2 × {n} + 2 = {S} places to fill.","sw.what":"A <b>haloalkane</b> is a carbon chain with some H atoms swapped for halogens such as Cl or F. A chain of {n} carbons has 2 × {n} + 2 = {S} places to fill.","sw.noFit":"Only {S} places exist, so {ci} Cl and {fi} F cannot all fit: the board uses {cl} Cl and {f} F.","sw.left1":"{S} − {cl} − {f} = {h} place is left for H, so the formula is <b>{F}</b>. It is {fam}.","sw.left":"{S} − {cl} − {f} = {h} places are left for H, so the formula is <b>{F}</b>. It is {fam}.","sw.fam_alk":"a plain <b>alkane</b> (no halogen)","sw.fam_cfc":"a <b>CFC</b> (only carbon, chlorine and fluorine)","sw.fam_hcfc":"an <b>HCFC</b> (a CFC that still has some H)","sw.fam_hfc":"an <b>HFC</b> (fluorine and hydrogen, no chlorine)","sw.fam_pfc":"a <b>perfluorocarbon</b> (all F)","sw.fam_chl":"a <b>chloroalkane</b> (chlorine, no fluorine)","sw.oz1":"High in the sky, UV light frees the Cl, and each Cl atom breaks ozone (our UV shield) again and again: this one Cl could destroy about <b>{o3}</b> ozone molecules.","sw.ozN":"High in the sky, UV light frees the Cl, and each Cl atom breaks ozone (our UV shield) again and again: these {cl} Cl could destroy about <b>{o3}</b> ozone molecules.","sw.noOz":"No chlorine, so it cannot free Cl atoms: it does <b>not</b> harm the ozone layer.","sw.safeChl":"Safety: chloroform is harmful to breathe; only trained people use it, in a fume cupboard.","sw.safePvc":"Safety: never burn plastic waste; burning PVC gives toxic gases.","sw.tryZero":"Try it: set chlorine to 0 and watch the ozone count drop to zero.","sw.tryAdd":"Try it: add chlorine atoms and watch the ozone counter appear.",
  "name":"Haloalkanes & CFCs",
  "fsub":"swap H atoms of an alkane for halogen atoms (F, Cl, Br, I): a chain of n carbons has 2n + 2 places",
  "idea":"A haloalkane is an alkane in which one or more H atoms are replaced by halogen atoms. CFCs (chlorofluorocarbons) contain only C, Cl and F. They are stable, non-flammable and were ideal in fridges and sprays, but high in the stratosphere UV light frees their Cl atoms, which destroy the ozone layer.",
  "p.n":"carbon atoms","p.cl":"chlorine atoms Cl","p.f":"fluorine atoms F",
  "ex.fridge":"🧊 Gas in an old refrigerator","ex.ozone":"🌍 Sprays and the ozone hole","ex.chloroform":"🧪 Chloroform in the lab","ex.pvc":"🚰 Chlorine in PVC pipes",
  "k.alk":"alkane (no halogen)","k.cfc":"CFC","k.hcfc":"HCFC","k.hfc":"HFC","k.pfc":"perfluorocarbon","k.chl":"chloroalkane",
  "v.f":"formula","v.k":"family","v.m":"molar mass","v.pcl":"chlorine by mass","v.r":"refrigerant number","v.o3":"O₃ its Cl can break",
  "u.gmol":"{M} g/mol","u.code":"{c} → {f}","u.form":"formula {f}",
  "t1":"{n} carbon atoms have {s} places for atoms. {cl} hold Cl and {fl} hold F, so {h} H atoms are left: {f}.",
  "t2o":"High in the stratosphere UV light breaks the C–Cl bond. Each freed Cl atom breaks O₃ again and again: these {cl} Cl atoms can destroy about {o} ozone molecules.",
  "t2n":"No chlorine here: C–F and C–H bonds are very strong, so the molecule frees no Cl and does not damage the ozone layer.",
  "t3":"Ask: CFCs are non-toxic and do not burn. Why were they banned? (They are so stable that they last long enough to reach the stratosphere, where UV frees Cl atoms.)",
  "t4.fridge":"Old fridges used CFC-12. The Montreal Protocol (1987) phased out CFCs; newer fridges use HFC-134a (no Cl, but a strong greenhouse gas) or isobutane.",
  "t4.ozone":"CFC-11 was used in sprays and foams. The ozone layer blocks harmful UV; since CFCs were banned, the ozone hole over Antarctica has slowly begun to heal.",
  "t4.chloroform":"Chloroform (CHCl₃) is a lab solvent and was once used to put patients to sleep. It is harmful to breathe, so it is used only in a fume cupboard by trained people.",
  "t4.pvc":"PVC is a long chain of –CH₂–CHCl– units: every second carbon carries a Cl, so it is about 57 % chlorine. Burning PVC gives toxic gases, so plastic waste must never be burnt.",
  "c.fridge":"old fridge","c.spray":"aerosol spray","c.lab":"lab bottle","c.pipe":"PVC pipe","c.mol":"the molecule","c.o3":"ozone layer","c.break":"1 Cl → ~100 000 O₃","c.safe":"no Cl: ozone safe",
  "q1":"On the board: {f}. Find its molar mass and the percentage of chlorine by mass (C = 12, H = 1, Cl = 35.5, F = 19).",
  "a1":"M = {m} g/mol; chlorine = {p} %",
  "q2":"Find the refrigerant number of {f}. (Rule of 90: the number + 90 gives the counts of C, H and F.)",
  "s2a":"C = {c}, H = {h}, F = {fl} → digits {d}",
  "q3":"What percentage of {f} is chlorine by mass?",
  "q4":"A chain of {n} carbon atoms has 2n + 2 places for H or halogen atoms. If {x} of them hold Cl, write the formula.",
  "s4b":"H = {s} − {x} = {h}"
 },
 es:{
   "sw.st_fridge":"Las neveras antiguas usaban gases como este para sacar el calor.","sw.st_ozone":"Los aerosoles antiguos usaban gases como este para empujar el spray.","sw.st_chloroform":"Los laboratorios usan líquidos como el cloroformo como disolventes.","sw.st_pvc":"Las tuberías de PVC son cadenas largas con cloro; aquí hay un trocito.","sw.board1":"El tablero: {n} carbono, {cl} átomos de cloro (Cl) y {f} de flúor (F).","sw.board":"El tablero: {n} carbonos, {cl} átomos de cloro (Cl) y {f} de flúor (F).","sw.what1":"Un <b>haloalcano</b> es una cadena de carbono con algunos H cambiados por halógenos como Cl o F. Una cadena de {n} carbono tiene 2 × {n} + 2 = {S} sitios que llenar.","sw.what":"Un <b>haloalcano</b> es una cadena de carbono con algunos H cambiados por halógenos como Cl o F. Una cadena de {n} carbonos tiene 2 × {n} + 2 = {S} sitios que llenar.","sw.noFit":"Solo hay {S} sitios, así que no caben {ci} Cl y {fi} F: el tablero usa {cl} Cl y {f} F.","sw.left1":"{S} − {cl} − {f} = {h} sitio queda para H, así que la fórmula es <b>{F}</b>. Es {fam}.","sw.left":"{S} − {cl} − {f} = {h} sitios quedan para H, así que la fórmula es <b>{F}</b>. Es {fam}.","sw.fam_alk":"un <b>alcano</b> normal (sin halógeno)","sw.fam_cfc":"un <b>CFC</b> (solo carbono, cloro y flúor)","sw.fam_hcfc":"un <b>HCFC</b> (un CFC que aún tiene algo de H)","sw.fam_hfc":"un <b>HFC</b> (flúor e hidrógeno, sin cloro)","sw.fam_pfc":"un <b>perfluorocarbono</b> (todo F)","sw.fam_chl":"un <b>cloroalcano</b> (cloro, sin flúor)","sw.oz1":"En lo alto del cielo, la luz UV libera el Cl, y cada átomo de Cl rompe ozono (nuestro escudo contra los UV) una y otra vez: este Cl podría destruir unas <b>{o3}</b> moléculas de ozono.","sw.ozN":"En lo alto del cielo, la luz UV libera el Cl, y cada átomo de Cl rompe ozono (nuestro escudo contra los UV) una y otra vez: estos {cl} Cl podrían destruir unas <b>{o3}</b> moléculas de ozono.","sw.noOz":"Sin cloro, no puede liberar átomos de Cl: <b>no</b> daña la capa de ozono.","sw.safeChl":"Seguridad: el cloroformo es dañino al respirarlo; solo lo usan personas formadas, en una campana de gases.","sw.safePvc":"Seguridad: nunca quemes residuos de plástico; quemar PVC da gases tóxicos.","sw.tryZero":"Pruébalo: pon el cloro en 0 y mira cómo el contador de ozono baja a cero.","sw.tryAdd":"Pruébalo: añade átomos de cloro y mira cómo aparece el contador de ozono.",
  "name":"Haloalcanos y CFC",
  "fsub":"cambia átomos de H de un alcano por halógenos (F, Cl, Br, I): una cadena de n carbonos tiene 2n + 2 posiciones",
  "idea":"Un haloalcano es un alcano en el que uno o más H se cambian por átomos de halógeno. Los CFC (clorofluorocarbonos) solo tienen C, Cl y F. Son estables, no arden y eran ideales en refrigeradores y aerosoles, pero en lo alto de la estratosfera la luz UV libera sus átomos de Cl, que destruyen la capa de ozono.",
  "p.n":"átomos de carbono","p.cl":"átomos de cloro Cl","p.f":"átomos de flúor F",
  "ex.fridge":"🧊 Gas de un refrigerador viejo","ex.ozone":"🌍 Aerosoles y el agujero de ozono","ex.chloroform":"🧪 Cloroformo en el laboratorio","ex.pvc":"🚰 Cloro en tubos de PVC",
  "k.alk":"alcano (sin halógeno)","k.cfc":"CFC","k.hcfc":"HCFC","k.hfc":"HFC","k.pfc":"perfluorocarbono","k.chl":"cloroalcano",
  "v.f":"fórmula","v.k":"familia","v.m":"masa molar","v.pcl":"cloro en masa","v.r":"número de refrigerante","v.o3":"O₃ que su Cl puede romper",
  "u.gmol":"{M} g por mol","u.code":"{c} → {f}","u.form":"fórmula {f}",
  "t1":"{n} átomos de carbono tienen {s} posiciones. {cl} llevan Cl y {fl} llevan F, así que quedan {h} átomos de H: {f}.",
  "t2o":"En lo alto de la estratosfera la luz UV rompe el enlace C–Cl. Cada Cl libre rompe O₃ una y otra vez: estos {cl} átomos de Cl pueden destruir unas {o} moléculas de ozono.",
  "t2n":"Aquí no hay cloro: los enlaces C–F y C–H son muy fuertes, la molécula no libera Cl y no daña la capa de ozono.",
  "t3":"Pregunta: los CFC no son tóxicos y no arden. ¿Por qué se prohibieron? (Son tan estables que duran lo suficiente para llegar a la estratosfera, donde la luz UV libera átomos de Cl.)",
  "t4.fridge":"Los refrigeradores viejos usaban CFC-12. El Protocolo de Montreal (1987) eliminó los CFC; los nuevos usan HFC-134a (sin Cl, pero un fuerte gas de efecto invernadero) o isobutano.",
  "t4.ozone":"El CFC-11 se usaba en aerosoles y espumas. La capa de ozono bloquea la luz UV dañina; desde la prohibición, el agujero sobre la Antártida empieza a cerrarse poco a poco.",
  "t4.chloroform":"El cloroformo (CHCl₃) es un disolvente de laboratorio y antes se usaba para dormir a los pacientes. Es dañino al respirarlo: solo lo usan personas formadas, bajo una campana de extracción.",
  "t4.pvc":"El PVC es una cadena larga de unidades –CH₂–CHCl–: uno de cada dos carbonos lleva Cl, así que tiene un 57 % de cloro. Al quemarlo da gases tóxicos: los residuos plásticos nunca se queman.",
  "c.fridge":"refrigerador viejo","c.spray":"aerosol","c.lab":"frasco de laboratorio","c.pipe":"tubo de PVC","c.mol":"la molécula","c.o3":"capa de ozono","c.break":"1 Cl → ~100 000 O₃","c.safe":"sin Cl: no daña el ozono",
  "q1":"En la pizarra: {f}. Halla su masa molar y el porcentaje de cloro en masa (C = 12, H = 1, Cl = 35.5, F = 19).",
  "a1":"M = {m} g por mol; cloro = {p} %",
  "q2":"Halla el número de refrigerante de {f}. (Regla del 90: el número + 90 da las cantidades de C, H y F.)",
  "s2a":"C = {c}, H = {h}, F = {fl} → cifras {d}",
  "q3":"¿Qué porcentaje de {f} es cloro en masa?",
  "q4":"Una cadena de {n} átomos de carbono tiene 2n + 2 posiciones para H o halógenos. Si {x} llevan Cl, escribe la fórmula.",
  "s4b":"H: {s} − {x} = {h}"
 },
 hi:{
   "sw.st_fridge":"पुराने फ्रिज ऊष्मा बाहर ले जाने के लिए ऐसी गैसें इस्तेमाल करते थे।","sw.st_ozone":"पुराने स्प्रे कैन फुहार बाहर धकेलने के लिए ऐसी गैसें इस्तेमाल करते थे।","sw.st_chloroform":"प्रयोगशालाएँ क्लोरोफ़ॉर्म जैसे द्रवों को विलायक की तरह इस्तेमाल करती हैं।","sw.st_pvc":"PVC पाइप क्लोरीन लगी लंबी शृंखलाएँ हैं; यहाँ एक छोटा टुकड़ा है।","sw.board1":"बोर्ड: {n} कार्बन, {cl} क्लोरीन (Cl) और {f} फ़्लुओरीन (F) परमाणु।","sw.board":"बोर्ड: {n} कार्बन, {cl} क्लोरीन (Cl) और {f} फ़्लुओरीन (F) परमाणु।","sw.what1":"<b>हैलोऐल्केन</b> एक कार्बन शृंखला है जिसमें कुछ H परमाणुओं की जगह Cl या F जैसे हैलोजन लगे हों। {n} कार्बन की शृंखला में भरने के लिए 2 × {n} + 2 = {S} जगहें हैं।","sw.what":"<b>हैलोऐल्केन</b> एक कार्बन शृंखला है जिसमें कुछ H परमाणुओं की जगह Cl या F जैसे हैलोजन लगे हों। {n} कार्बन की शृंखला में भरने के लिए 2 × {n} + 2 = {S} जगहें हैं।","sw.noFit":"केवल {S} जगहें हैं, इसलिए {ci} Cl और {fi} F सब नहीं समा सकते: बोर्ड {cl} Cl और {f} F लेता है।","sw.left1":"{S} − {cl} − {f} = H के लिए {h} जगहें बचती हैं, इसलिए सूत्र <b>{F}</b> है। यह है: {fam}।","sw.left":"{S} − {cl} − {f} = H के लिए {h} जगहें बचती हैं, इसलिए सूत्र <b>{F}</b> है। यह है: {fam}।","sw.fam_alk":"साधारण <b>ऐल्केन</b> (कोई हैलोजन नहीं)","sw.fam_cfc":"एक <b>CFC</b> (केवल कार्बन, क्लोरीन और फ़्लुओरीन)","sw.fam_hcfc":"एक <b>HCFC</b> (CFC जिसमें अभी कुछ H है)","sw.fam_hfc":"एक <b>HFC</b> (फ़्लुओरीन और हाइड्रोजन, क्लोरीन नहीं)","sw.fam_pfc":"एक <b>परफ़्लुओरोकार्बन</b> (सब F)","sw.fam_chl":"एक <b>क्लोरोऐल्केन</b> (क्लोरीन, फ़्लुओरीन नहीं)","sw.oz1":"आसमान में ऊँचाई पर UV प्रकाश Cl को मुक्त करता है, और हर Cl परमाणु ओज़ोन (हमारी UV ढाल) को बार-बार तोड़ता है: यह एक Cl लगभग <b>{o3}</b> ओज़ोन अणु नष्ट कर सकता है।","sw.ozN":"आसमान में ऊँचाई पर UV प्रकाश Cl को मुक्त करता है, और हर Cl परमाणु ओज़ोन (हमारी UV ढाल) को बार-बार तोड़ता है: ये {cl} Cl लगभग <b>{o3}</b> ओज़ोन अणु नष्ट कर सकते हैं।","sw.noOz":"क्लोरीन नहीं, इसलिए यह Cl परमाणु मुक्त नहीं कर सकता: यह ओज़ोन परत को <b>नुक़सान नहीं</b> पहुँचाता।","sw.safeChl":"सुरक्षा: क्लोरोफ़ॉर्म साँस में लेना हानिकारक है; केवल प्रशिक्षित लोग ही धूम-कक्ष में इसका उपयोग करते हैं।","sw.safePvc":"सुरक्षा: प्लास्टिक कचरा कभी मत जलाओ; PVC जलाने से ज़हरीली गैसें निकलती हैं।","sw.tryZero":"करके देखो: क्लोरीन 0 करो और ओज़ोन गिनती को शून्य होते देखो।","sw.tryAdd":"करके देखो: क्लोरीन परमाणु जोड़ो और ओज़ोन गिनती दिखते देखो।",
  "name":"हैलोऐल्केन और CFC",
  "fsub":"ऐल्केन के H परमाणुओं को हैलोजन (F, Cl, Br, I) से बदलिए: n कार्बन की शृंखला में 2n + 2 स्थान होते हैं",
  "idea":"हैलोऐल्केन वह ऐल्केन है जिसमें एक या अधिक H परमाणु हैलोजन परमाणुओं से बदल दिए जाते हैं। CFC (क्लोरोफ्लोरोकार्बन) में केवल C, Cl और F होते हैं। ये स्थायी हैं, जलते नहीं, इसलिए फ्रिज और स्प्रे में उपयोगी थे; पर समतापमंडल में पराबैंगनी प्रकाश इनके Cl परमाणु मुक्त करता है, जो ओज़ोन परत को नष्ट करते हैं।",
  "p.n":"कार्बन परमाणु","p.cl":"क्लोरीन परमाणु Cl","p.f":"फ्लोरीन परमाणु F",
  "ex.fridge":"🧊 पुराने फ्रिज की गैस","ex.ozone":"🌍 स्प्रे और ओज़ोन छिद्र","ex.chloroform":"🧪 प्रयोगशाला में क्लोरोफॉर्म","ex.pvc":"🚰 PVC पाइप में क्लोरीन",
  "k.alk":"ऐल्केन (हैलोजन नहीं)","k.cfc":"CFC","k.hcfc":"HCFC","k.hfc":"HFC","k.pfc":"परफ्लोरोकार्बन","k.chl":"क्लोरोऐल्केन",
  "v.f":"सूत्र","v.k":"कुल","v.m":"मोलर द्रव्यमान","v.pcl":"द्रव्यमान से क्लोरीन","v.r":"प्रशीतक संख्या","v.o3":"इसके Cl से टूटने वाले O₃",
  "u.gmol":"{M} ग्राम/मोल","u.code":"{c} → {f}","u.form":"सूत्र {f}",
  "t1":"{n} कार्बन परमाणुओं पर {s} स्थान हैं। {cl} पर Cl और {fl} पर F है, इसलिए {h} H परमाणु बचे: {f}।",
  "t2o":"समतापमंडल में पराबैंगनी प्रकाश C–Cl आबंध तोड़ता है। हर मुक्त Cl परमाणु बार-बार O₃ तोड़ता है: ये {cl} Cl परमाणु लगभग {o} ओज़ोन अणु नष्ट कर सकते हैं।",
  "t2n":"यहाँ क्लोरीन नहीं है: C–F और C–H आबंध बहुत मज़बूत हैं, इसलिए अणु Cl मुक्त नहीं करता और ओज़ोन परत को हानि नहीं पहुँचाता।",
  "t3":"पूछिए: CFC विषैले नहीं हैं और जलते भी नहीं। फिर इन पर रोक क्यों लगी? (ये इतने स्थायी हैं कि समतापमंडल तक पहुँच जाते हैं, जहाँ पराबैंगनी प्रकाश Cl परमाणु मुक्त करता है।)",
  "t4.fridge":"पुराने फ्रिज में CFC-12 था। मॉन्ट्रियल प्रोटोकॉल (1987) ने CFC बंद किए; नए फ्रिज में HFC-134a (Cl नहीं, पर तेज़ ग्रीनहाउस गैस) या आइसोब्यूटेन होती है।",
  "t4.ozone":"CFC-11 स्प्रे और फोम में था। ओज़ोन परत हानिकारक पराबैंगनी प्रकाश रोकती है; CFC पर रोक के बाद अंटार्कटिका के ऊपर का छिद्र धीरे-धीरे भर रहा है।",
  "t4.chloroform":"क्लोरोफॉर्म (CHCl₃) प्रयोगशाला का विलायक है और पहले रोगियों को बेहोश करने में प्रयुक्त होता था। इसे साँस में लेना हानिकारक है, इसलिए प्रशिक्षित लोग ही इसे धूम-कक्ष में प्रयोग करते हैं।",
  "t4.pvc":"PVC, –CH₂–CHCl– इकाइयों की लंबी शृंखला है: हर दूसरे कार्बन पर Cl है, इसलिए इसमें लगभग 57 % क्लोरीन है। PVC जलाने से विषैली गैसें बनती हैं, इसलिए प्लास्टिक कचरा कभी न जलाएँ।",
  "c.fridge":"पुराना फ्रिज","c.spray":"स्प्रे डिब्बा","c.lab":"प्रयोगशाला की बोतल","c.pipe":"PVC पाइप","c.mol":"अणु","c.o3":"ओज़ोन परत","c.break":"1 Cl → ~100 000 O₃","c.safe":"Cl नहीं: ओज़ोन सुरक्षित",
  "q1":"बोर्ड पर: {f}। इसका मोलर द्रव्यमान और द्रव्यमान से क्लोरीन का प्रतिशत ज्ञात कीजिए (C = 12, H = 1, Cl = 35.5, F = 19)।",
  "a1":"M = {m} ग्राम/मोल; क्लोरीन = {p} %",
  "q2":"{f} की प्रशीतक संख्या ज्ञात कीजिए। (90 का नियम: संख्या + 90 से C, H और F की गिनती मिलती है।)",
  "s2a":"C = {c}, H = {h}, F = {fl} → अंक {d}",
  "q3":"{f} में द्रव्यमान से कितने प्रतिशत क्लोरीन है?",
  "q4":"{n} कार्बन परमाणुओं की शृंखला में H या हैलोजन के 2n + 2 स्थान हैं। यदि {x} पर Cl हो, तो सूत्र लिखिए।",
  "s4b":"H = {s} − {x} = {h}"
 },
 te:{
   "sw.st_fridge":"పాత ఫ్రిజ్‌లు వేడిని బయటకు తీసుకెళ్లడానికి ఇలాంటి వాయువులు వాడేవి.","sw.st_ozone":"పాత స్ప్రే డబ్బాలు తుంపరను బయటకు నెట్టడానికి ఇలాంటి వాయువులు వాడేవి.","sw.st_chloroform":"ప్రయోగశాలలు క్లోరోఫామ్ వంటి ద్రవాలను ద్రావకాలుగా వాడతాయి.","sw.st_pvc":"PVC పైపులు క్లోరిన్ ఉన్న పొడవైన గొలుసులు; ఇక్కడ ఒక చిన్న ముక్క ఉంది.","sw.board1":"బోర్డు: {n} కార్బన్, {cl} క్లోరిన్ (Cl), {f} ఫ్లోరిన్ (F) పరమాణువులు.","sw.board":"బోర్డు: {n} కార్బన్, {cl} క్లోరిన్ (Cl), {f} ఫ్లోరిన్ (F) పరమాణువులు.","sw.what1":"<b>హాలో ఆల్కేన్</b> అంటే కొన్ని H పరమాణువుల స్థానంలో Cl లేదా F వంటి హాలోజన్లు ఉన్న కార్బన్ గొలుసు. {n} కార్బన్ల గొలుసులో నింపాల్సిన స్థానాలు 2 × {n} + 2 = {S}.","sw.what":"<b>హాలో ఆల్కేన్</b> అంటే కొన్ని H పరమాణువుల స్థానంలో Cl లేదా F వంటి హాలోజన్లు ఉన్న కార్బన్ గొలుసు. {n} కార్బన్ల గొలుసులో నింపాల్సిన స్థానాలు 2 × {n} + 2 = {S}.","sw.noFit":"స్థానాలు {S} మాత్రమే, కాబట్టి {ci} Cl, {fi} F అన్నీ సరిపోవు: బోర్డు {cl} Cl, {f} F వాడుతుంది.","sw.left1":"{S} − {cl} − {f} = H కోసం మిగిలిన స్థానాలు {h}, కాబట్టి ఫార్ములా <b>{F}</b>. ఇది: {fam}.","sw.left":"{S} − {cl} − {f} = H కోసం మిగిలిన స్థానాలు {h}, కాబట్టి ఫార్ములా <b>{F}</b>. ఇది: {fam}.","sw.fam_alk":"సాధారణ <b>ఆల్కేన్</b> (హాలోజన్ లేదు)","sw.fam_cfc":"ఒక <b>CFC</b> (కార్బన్, క్లోరిన్, ఫ్లోరిన్ మాత్రమే)","sw.fam_hcfc":"ఒక <b>HCFC</b> (ఇంకా కొంత H ఉన్న CFC)","sw.fam_hfc":"ఒక <b>HFC</b> (ఫ్లోరిన్, హైడ్రోజన్; క్లోరిన్ లేదు)","sw.fam_pfc":"ఒక <b>పెర్‌ఫ్లోరోకార్బన్</b> (అంతా F)","sw.fam_chl":"ఒక <b>క్లోరో ఆల్కేన్</b> (క్లోరిన్; ఫ్లోరిన్ లేదు)","sw.oz1":"ఆకాశంలో ఎత్తున UV కాంతి Cl ను విడుదల చేస్తుంది, ప్రతి Cl పరమాణువు ఓజోన్‌ను (మన UV కవచం) మళ్లీ మళ్లీ విరగ్గొడుతుంది: ఈ ఒక్క Cl సుమారు <b>{o3}</b> ఓజోన్ అణువులను నాశనం చేయగలదు.","sw.ozN":"ఆకాశంలో ఎత్తున UV కాంతి Cl ను విడుదల చేస్తుంది, ప్రతి Cl పరమాణువు ఓజోన్‌ను (మన UV కవచం) మళ్లీ మళ్లీ విరగ్గొడుతుంది: ఈ {cl} Cl లు సుమారు <b>{o3}</b> ఓజోన్ అణువులను నాశనం చేయగలవు.","sw.noOz":"క్లోరిన్ లేదు, కాబట్టి ఇది Cl పరమాణువులను విడుదల చేయలేదు: ఇది ఓజోన్ పొరకు <b>హాని చేయదు</b>.","sw.safeChl":"భద్రత: క్లోరోఫామ్ పీల్చడం హానికరం; శిక్షణ పొందినవారు మాత్రమే పొగ గూడులో దాన్ని వాడతారు.","sw.safePvc":"భద్రత: ప్లాస్టిక్ చెత్తను ఎప్పుడూ కాల్చవద్దు; PVC కాల్చితే విష వాయువులు వస్తాయి.","sw.tryZero":"ప్రయత్నించు: క్లోరిన్‌ను 0 చేసి, ఓజోన్ లెక్క సున్నాకు పడిపోవడం చూడు.","sw.tryAdd":"ప్రయత్నించు: క్లోరిన్ పరమాణువులు కలిపి, ఓజోన్ లెక్క కనిపించడం చూడు.",
  "name":"హాలో ఆల్కేన్లు, CFC లు",
  "fsub":"ఆల్కేన్‌లోని H పరమాణువులను హాలోజన్‌లతో (F, Cl, Br, I) మార్చండి: n కార్బన్ల గొలుసులో 2n + 2 స్థానాలు ఉంటాయి",
  "idea":"ఆల్కేన్‌లో ఒకటి లేదా ఎక్కువ H పరమాణువులను హాలోజన్ పరమాణువులతో మార్చితే హాలో ఆల్కేన్ వస్తుంది. CFC (క్లోరోఫ్లోరో కార్బన్లు) లో C, Cl, F మాత్రమే ఉంటాయి. ఇవి స్థిరమైనవి, మండవు, అందుకే ఫ్రిజ్‌లలో, స్ప్రేలలో వాడారు; కానీ స్ట్రాటోస్ఫియర్‌లో అతినీలలోహిత కాంతి వీటి Cl పరమాణువులను విడుదల చేస్తుంది, అవి ఓజోన్ పొరను నాశనం చేస్తాయి.",
  "p.n":"కార్బన్ పరమాణువులు","p.cl":"క్లోరిన్ పరమాణువులు Cl","p.f":"ఫ్లోరిన్ పరమాణువులు F",
  "ex.fridge":"🧊 పాత ఫ్రిజ్‌లోని వాయువు","ex.ozone":"🌍 స్ప్రేలు, ఓజోన్ రంధ్రం","ex.chloroform":"🧪 ప్రయోగశాలలో క్లోరోఫామ్","ex.pvc":"🚰 PVC పైపుల్లో క్లోరిన్",
  "k.alk":"ఆల్కేన్ (హాలోజన్ లేదు)","k.cfc":"CFC","k.hcfc":"HCFC","k.hfc":"HFC","k.pfc":"పెర్‌ఫ్లోరో కార్బన్","k.chl":"క్లోరో ఆల్కేన్",
  "v.f":"ఫార్ములా","v.k":"కుటుంబం","v.m":"మోలార్ ద్రవ్యరాశి","v.pcl":"ద్రవ్యరాశి ప్రకారం క్లోరిన్","v.r":"శీతలీకరణ సంఖ్య","v.o3":"దీని Cl విరిచే O₃",
  "u.gmol":"{M} గ్రా/మోల్","u.code":"{c} → {f}","u.form":"ఫార్ములా {f}",
  "t1":"{n} కార్బన్ పరమాణువులకు {s} స్థానాలు ఉన్నాయి. {cl} లో Cl, {fl} లో F ఉన్నాయి, కాబట్టి {h} H పరమాణువులు మిగిలాయి: {f}.",
  "t2o":"స్ట్రాటోస్ఫియర్‌లో అతినీలలోహిత కాంతి C–Cl బంధాన్ని తెంచుతుంది. విడుదలైన ప్రతి Cl పరమాణువు మళ్లీ మళ్లీ O₃ ను విరుస్తుంది: ఈ {cl} Cl పరమాణువులు సుమారు {o} ఓజోన్ అణువులను నాశనం చేయగలవు.",
  "t2n":"ఇక్కడ క్లోరిన్ లేదు: C–F, C–H బంధాలు చాలా బలమైనవి, అణువు Cl విడుదల చేయదు, ఓజోన్ పొరకు హాని లేదు.",
  "t3":"అడగండి: CFC లు విషపూరితం కావు, మండవు. మరి వాటిని ఎందుకు నిషేధించారు? (అవి ఎంత స్థిరమైనవంటే స్ట్రాటోస్ఫియర్ దాకా చేరతాయి, అక్కడ అతినీలలోహిత కాంతి Cl పరమాణువులను విడుదల చేస్తుంది.)",
  "t4.fridge":"పాత ఫ్రిజ్‌లలో CFC-12 వాడారు. మాంట్రియల్ ఒప్పందం (1987) CFC లను ఆపేసింది; కొత్త ఫ్రిజ్‌లలో HFC-134a (Cl లేదు, కానీ బలమైన హరితగృహ వాయువు) లేదా ఐసోబ్యూటేన్ ఉంటుంది.",
  "t4.ozone":"CFC-11 ను స్ప్రేలలో, ఫోమ్‌లలో వాడారు. ఓజోన్ పొర హానికర అతినీలలోహిత కాంతిని అడ్డుకుంటుంది; CFC నిషేధం తర్వాత అంటార్కిటికా పైని రంధ్రం నెమ్మదిగా పూడుతోంది.",
  "t4.chloroform":"క్లోరోఫామ్ (CHCl₃) ప్రయోగశాల ద్రావణి, ఒకప్పుడు రోగులకు మత్తు ఇవ్వడానికి వాడారు. పీల్చడం హానికరం, కాబట్టి శిక్షణ పొందినవారే పొగ గూటిలో వాడతారు.",
  "t4.pvc":"PVC అనేది –CH₂–CHCl– యూనిట్ల పొడవైన గొలుసు: ప్రతి రెండో కార్బన్‌పై Cl ఉంది, కాబట్టి అందులో సుమారు 57 % క్లోరిన్. PVC కాల్చితే విష వాయువులు వస్తాయి, ప్లాస్టిక్ వ్యర్థాలను ఎప్పుడూ కాల్చకండి.",
  "c.fridge":"పాత ఫ్రిజ్","c.spray":"స్ప్రే డబ్బా","c.lab":"ప్రయోగశాల సీసా","c.pipe":"PVC పైపు","c.mol":"అణువు","c.o3":"ఓజోన్ పొర","c.break":"1 Cl → ~100 000 O₃","c.safe":"Cl లేదు: ఓజోన్ సురక్షితం",
  "q1":"బోర్డుపై: {f}. దీని మోలార్ ద్రవ్యరాశి, ద్రవ్యరాశి ప్రకారం క్లోరిన్ శాతం కనుగొనండి (C = 12, H = 1, Cl = 35.5, F = 19).",
  "a1":"M = {m} గ్రా/మోల్; క్లోరిన్ = {p} %",
  "q2":"{f} శీతలీకరణ సంఖ్య కనుగొనండి. (90 నియమం: సంఖ్య + 90 = C, H, F ల లెక్క.)",
  "s2a":"C = {c}, H = {h}, F = {fl} → అంకెలు {d}",
  "q3":"{f} లో ద్రవ్యరాశి ప్రకారం క్లోరిన్ ఎంత శాతం?",
  "q4":"{n} కార్బన్ పరమాణువుల గొలుసులో H లేదా హాలోజన్‌కు 2n + 2 స్థానాలు ఉన్నాయి. వాటిలో {x} లో Cl ఉంటే ఫార్ములా రాయండి.",
  "s4b":"H = {s} − {x} = {h}"
 },
 ta:{
   "sw.st_fridge":"பழைய குளிர்சாதனப் பெட்டிகள் வெப்பத்தை வெளியே கொண்டுசெல்ல இதுபோன்ற வாயுக்களைப் பயன்படுத்தின.","sw.st_ozone":"பழைய தெளிப்பான் குப்பிகள் தெளிப்பை வெளியே தள்ள இதுபோன்ற வாயுக்களைப் பயன்படுத்தின.","sw.st_chloroform":"ஆய்வகங்கள் குளோரோஃபார்ம் போன்ற திரவங்களைக் கரைப்பான்களாகப் பயன்படுத்துகின்றன.","sw.st_pvc":"PVC குழாய்கள் குளோரின் கொண்ட நீண்ட சங்கிலிகள்; இதோ ஒரு சிறு துண்டு.","sw.board1":"பலகை: {n} கார்பன், {cl} குளோரின் (Cl), {f} ஃபுளூரின் (F) அணுக்கள்.","sw.board":"பலகை: {n} கார்பன், {cl} குளோரின் (Cl), {f} ஃபுளூரின் (F) அணுக்கள்.","sw.what1":"<b>ஹாலோ ஆல்கேன்</b> என்பது சில H அணுக்களுக்குப் பதில் Cl அல்லது F போன்ற ஹாலஜன்கள் உள்ள கார்பன் சங்கிலி. {n} கார்பன் சங்கிலியில் நிரப்ப வேண்டிய இடங்கள் 2 × {n} + 2 = {S}.","sw.what":"<b>ஹாலோ ஆல்கேன்</b> என்பது சில H அணுக்களுக்குப் பதில் Cl அல்லது F போன்ற ஹாலஜன்கள் உள்ள கார்பன் சங்கிலி. {n} கார்பன் சங்கிலியில் நிரப்ப வேண்டிய இடங்கள் 2 × {n} + 2 = {S}.","sw.noFit":"இடங்கள் {S} மட்டுமே, எனவே {ci} Cl, {fi} F எல்லாம் பொருந்தாது: பலகை {cl} Cl, {f} F பயன்படுத்துகிறது.","sw.left1":"{S} − {cl} − {f} = H-க்கு மீதமுள்ள இடங்கள் {h}, எனவே வாய்ப்பாடு <b>{F}</b>. இது: {fam}.","sw.left":"{S} − {cl} − {f} = H-க்கு மீதமுள்ள இடங்கள் {h}, எனவே வாய்ப்பாடு <b>{F}</b>. இது: {fam}.","sw.fam_alk":"சாதாரண <b>ஆல்கேன்</b> (ஹாலஜன் இல்லை)","sw.fam_cfc":"ஒரு <b>CFC</b> (கார்பன், குளோரின், ஃபுளூரின் மட்டும்)","sw.fam_hcfc":"ஒரு <b>HCFC</b> (இன்னும் சிறிது H உள்ள CFC)","sw.fam_hfc":"ஒரு <b>HFC</b> (ஃபுளூரின், ஹைட்ரஜன்; குளோரின் இல்லை)","sw.fam_pfc":"ஒரு <b>பெர்ஃபுளூரோகார்பன்</b> (முழுதும் F)","sw.fam_chl":"ஒரு <b>குளோரோ ஆல்கேன்</b> (குளோரின்; ஃபுளூரின் இல்லை)","sw.oz1":"வானில் உயரத்தில் UV ஒளி Cl-ஐ விடுவிக்கிறது, ஒவ்வொரு Cl அணுவும் ஓசோனை (நம் UV கவசம்) மீண்டும் மீண்டும் உடைக்கிறது: இந்த ஒரு Cl சுமார் <b>{o3}</b> ஓசோன் மூலக்கூறுகளை அழிக்கலாம்.","sw.ozN":"வானில் உயரத்தில் UV ஒளி Cl-ஐ விடுவிக்கிறது, ஒவ்வொரு Cl அணுவும் ஓசோனை (நம் UV கவசம்) மீண்டும் மீண்டும் உடைக்கிறது: இந்த {cl} Cl அணுக்கள் சுமார் <b>{o3}</b> ஓசோன் மூலக்கூறுகளை அழிக்கலாம்.","sw.noOz":"குளோரின் இல்லை, எனவே இது Cl அணுக்களை விடுவிக்க முடியாது: இது ஓசோன் படலத்துக்குத் <b>தீங்கு செய்யாது</b>.","sw.safeChl":"பாதுகாப்பு: குளோரோஃபார்மைச் சுவாசிப்பது தீங்கானது; பயிற்சி பெற்றவர்கள் மட்டுமே புகைக் கூண்டில் அதைப் பயன்படுத்துவார்கள்.","sw.safePvc":"பாதுகாப்பு: பிளாஸ்டிக் குப்பையை ஒருபோதும் எரிக்காதே; PVC எரித்தால் நச்சு வாயுக்கள் வரும்.","sw.tryZero":"முயன்று பார்: குளோரினை 0 ஆக்கி, ஓசோன் எண்ணிக்கை பூஜ்யமாவதைப் பார்.","sw.tryAdd":"முயன்று பார்: குளோரின் அணுக்களைச் சேர்த்து, ஓசோன் எண்ணி தோன்றுவதைப் பார்.",
  "name":"ஹாலோ ஆல்கேன்களும் CFC களும்",
  "fsub":"ஆல்கேனின் H அணுக்களை ஹாலஜன்களால் (F, Cl, Br, I) மாற்றுக: n கார்பன் சங்கிலியில் 2n + 2 இடங்கள் உள்ளன",
  "idea":"ஆல்கேனில் ஒன்று அல்லது பல H அணுக்கள் ஹாலஜன் அணுக்களால் மாற்றப்பட்டால் அது ஹாலோ ஆல்கேன். CFC (குளோரோஃபுளூரோ கார்பன்கள்) இல் C, Cl, F மட்டுமே உள்ளன. இவை நிலையானவை, எரியாதவை, எனவே குளிர்சாதனப் பெட்டிகளிலும் தெளிப்பான்களிலும் பயன்பட்டன; ஆனால் அடுக்கு மண்டலத்தில் புற ஊதா ஒளி இவற்றின் Cl அணுக்களை விடுவிக்கிறது, அவை ஓசோன் படலத்தை அழிக்கின்றன.",
  "p.n":"கார்பன் அணுக்கள்","p.cl":"குளோரின் அணுக்கள் Cl","p.f":"ஃபுளூரின் அணுக்கள் F",
  "ex.fridge":"🧊 பழைய குளிர்சாதனப் பெட்டியின் வாயு","ex.ozone":"🌍 தெளிப்பான்களும் ஓசோன் துளையும்","ex.chloroform":"🧪 ஆய்வகத்தில் குளோரோஃபார்ம்","ex.pvc":"🚰 PVC குழாய்களில் குளோரின்",
  "k.alk":"ஆல்கேன் (ஹாலஜன் இல்லை)","k.cfc":"CFC","k.hcfc":"HCFC","k.hfc":"HFC","k.pfc":"பெர்ஃபுளூரோ கார்பன்","k.chl":"குளோரோ ஆல்கேன்",
  "v.f":"வாய்பாடு","v.k":"குடும்பம்","v.m":"மோலார் நிறை","v.pcl":"நிறைப்படி குளோரின்","v.r":"குளிர்விப்பான் எண்","v.o3":"இதன் Cl உடைக்கும் O₃",
  "u.gmol":"{M} கி/மோல்","u.code":"{c} → {f}","u.form":"வாய்பாடு {f}",
  "t1":"{n} கார்பன் அணுக்களுக்கு {s} இடங்கள் உள்ளன. {cl} இல் Cl, {fl} இல் F உள்ளன, எனவே {h} H அணுக்கள் மீதம்: {f}.",
  "t2o":"அடுக்கு மண்டலத்தில் புற ஊதா ஒளி C–Cl பிணைப்பை உடைக்கிறது. விடுபட்ட ஒவ்வொரு Cl அணுவும் மீண்டும் மீண்டும் O₃ ஐ உடைக்கிறது: இந்த {cl} Cl அணுக்கள் சுமார் {o} ஓசோன் மூலக்கூறுகளை அழிக்கலாம்.",
  "t2n":"இங்கு குளோரின் இல்லை: C–F, C–H பிணைப்புகள் மிக வலிமையானவை, மூலக்கூறு Cl ஐ விடுவிக்காது, ஓசோன் படலத்திற்குத் தீங்கு இல்லை.",
  "t3":"கேளுங்கள்: CFC கள் நச்சற்றவை, எரியாதவை. பின் ஏன் தடை செய்யப்பட்டன? (அவை மிக நிலையானவை, அடுக்கு மண்டலம் வரை சென்றடைகின்றன; அங்கு புற ஊதா ஒளி Cl அணுக்களை விடுவிக்கிறது.)",
  "t4.fridge":"பழைய குளிர்சாதனப் பெட்டிகளில் CFC-12 இருந்தது. மான்ட்ரியல் ஒப்பந்தம் (1987) CFC களை நிறுத்தியது; புதியவற்றில் HFC-134a (Cl இல்லை, ஆனால் வலிய பசுமை இல்ல வாயு) அல்லது ஐசோபியூட்டேன் உள்ளது.",
  "t4.ozone":"CFC-11 தெளிப்பான்களிலும் நுரைப் பொருள்களிலும் இருந்தது. ஓசோன் படலம் தீங்கான புற ஊதா ஒளியைத் தடுக்கிறது; தடைக்குப் பின் அண்டார்டிகா மேல் உள்ள துளை மெல்ல மூடுகிறது.",
  "t4.chloroform":"குளோரோஃபார்ம் (CHCl₃) ஆய்வகக் கரைப்பான்; முன்பு நோயாளிகளை மயக்கமடையச் செய்யப் பயன்பட்டது. சுவாசிப்பது தீங்கு, எனவே பயிற்சி பெற்றவர்கள் மட்டுமே புகைக் கூண்டில் பயன்படுத்துவர்.",
  "t4.pvc":"PVC என்பது –CH₂–CHCl– அலகுகளின் நீண்ட சங்கிலி: இரண்டாவது ஒவ்வொரு கார்பனிலும் Cl உள்ளது, எனவே சுமார் 57 % குளோரின். PVC எரித்தால் நச்சு வாயுக்கள் வரும்; பிளாஸ்டிக் கழிவுகளை ஒருபோதும் எரிக்காதீர்கள்.",
  "c.fridge":"பழைய குளிர்பெட்டி","c.spray":"தெளிப்பான் குப்பி","c.lab":"ஆய்வகப் புட்டி","c.pipe":"PVC குழாய்","c.mol":"மூலக்கூறு","c.o3":"ஓசோன் படலம்","c.break":"1 Cl → ~100 000 O₃","c.safe":"Cl இல்லை: ஓசோன் பாதுகாப்பு",
  "q1":"பலகையில்: {f}. இதன் மோலார் நிறையையும் நிறைப்படி குளோரின் சதவீதத்தையும் காண்க (C = 12, H = 1, Cl = 35.5, F = 19).",
  "a1":"M = {m} கி/மோல்; குளோரின் = {p} %",
  "q2":"{f} இன் குளிர்விப்பான் எண்ணைக் காண்க. (90 விதி: எண் + 90 = C, H, F எண்ணிக்கைகள்.)",
  "s2a":"C = {c}, H = {h}, F = {fl} → இலக்கங்கள் {d}",
  "q3":"{f} இல் நிறைப்படி எத்தனை சதவீதம் குளோரின்?",
  "q4":"{n} கார்பன் அணுச் சங்கிலியில் H அல்லது ஹாலஜனுக்கு 2n + 2 இடங்கள் உள்ளன. அவற்றில் {x} இல் Cl இருந்தால் வாய்பாட்டை எழுதுக.",
  "s4b":"H = {s} − {x} = {h}"
 },
 kn:{
   "sw.st_fridge":"ಹಳೆಯ ಫ್ರಿಜ್‌ಗಳು ಶಾಖವನ್ನು ಹೊರಗೆ ಒಯ್ಯಲು ಇಂತಹ ಅನಿಲಗಳನ್ನು ಬಳಸುತ್ತಿದ್ದವು.","sw.st_ozone":"ಹಳೆಯ ಸ್ಪ್ರೇ ಡಬ್ಬಿಗಳು ಸಿಂಪಡಣೆಯನ್ನು ಹೊರತಳ್ಳಲು ಇಂತಹ ಅನಿಲಗಳನ್ನು ಬಳಸುತ್ತಿದ್ದವು.","sw.st_chloroform":"ಪ್ರಯೋಗಾಲಯಗಳು ಕ್ಲೋರೋಫಾರ್ಮ್‌ನಂತಹ ದ್ರವಗಳನ್ನು ದ್ರಾವಕಗಳಾಗಿ ಬಳಸುತ್ತವೆ.","sw.st_pvc":"PVC ಪೈಪ್‌ಗಳು ಕ್ಲೋರಿನ್ ಇರುವ ಉದ್ದ ಸರಪಳಿಗಳು; ಇಲ್ಲಿ ಒಂದು ಸಣ್ಣ ತುಂಡು ಇದೆ.","sw.board1":"ಬೋರ್ಡ್: {n} ಕಾರ್ಬನ್, {cl} ಕ್ಲೋರಿನ್ (Cl) ಮತ್ತು {f} ಫ್ಲೋರಿನ್ (F) ಪರಮಾಣುಗಳು.","sw.board":"ಬೋರ್ಡ್: {n} ಕಾರ್ಬನ್, {cl} ಕ್ಲೋರಿನ್ (Cl) ಮತ್ತು {f} ಫ್ಲೋರಿನ್ (F) ಪರಮಾಣುಗಳು.","sw.what1":"<b>ಹ್ಯಾಲೋ ಆಲ್ಕೇನ್</b> ಎಂದರೆ ಕೆಲವು H ಪರಮಾಣುಗಳ ಬದಲು Cl ಅಥವಾ F ನಂತಹ ಹ್ಯಾಲೋಜನ್‌ಗಳಿರುವ ಕಾರ್ಬನ್ ಸರಪಳಿ. {n} ಕಾರ್ಬನ್ ಸರಪಳಿಯಲ್ಲಿ ತುಂಬಬೇಕಾದ ಸ್ಥಳಗಳು 2 × {n} + 2 = {S}.","sw.what":"<b>ಹ್ಯಾಲೋ ಆಲ್ಕೇನ್</b> ಎಂದರೆ ಕೆಲವು H ಪರಮಾಣುಗಳ ಬದಲು Cl ಅಥವಾ F ನಂತಹ ಹ್ಯಾಲೋಜನ್‌ಗಳಿರುವ ಕಾರ್ಬನ್ ಸರಪಳಿ. {n} ಕಾರ್ಬನ್ ಸರಪಳಿಯಲ್ಲಿ ತುಂಬಬೇಕಾದ ಸ್ಥಳಗಳು 2 × {n} + 2 = {S}.","sw.noFit":"ಸ್ಥಳಗಳು {S} ಮಾತ್ರ, ಆದ್ದರಿಂದ {ci} Cl ಮತ್ತು {fi} F ಎಲ್ಲವೂ ಹಿಡಿಸುವುದಿಲ್ಲ: ಬೋರ್ಡ್ {cl} Cl ಮತ್ತು {f} F ಬಳಸುತ್ತದೆ.","sw.left1":"{S} − {cl} − {f} = H ಗಾಗಿ ಉಳಿದ ಸ್ಥಳಗಳು {h}, ಆದ್ದರಿಂದ ಸೂತ್ರ <b>{F}</b>. ಇದು: {fam}.","sw.left":"{S} − {cl} − {f} = H ಗಾಗಿ ಉಳಿದ ಸ್ಥಳಗಳು {h}, ಆದ್ದರಿಂದ ಸೂತ್ರ <b>{F}</b>. ಇದು: {fam}.","sw.fam_alk":"ಸಾಮಾನ್ಯ <b>ಆಲ್ಕೇನ್</b> (ಹ್ಯಾಲೋಜನ್ ಇಲ್ಲ)","sw.fam_cfc":"ಒಂದು <b>CFC</b> (ಕಾರ್ಬನ್, ಕ್ಲೋರಿನ್ ಮತ್ತು ಫ್ಲೋರಿನ್ ಮಾತ್ರ)","sw.fam_hcfc":"ಒಂದು <b>HCFC</b> (ಇನ್ನೂ ಸ್ವಲ್ಪ H ಇರುವ CFC)","sw.fam_hfc":"ಒಂದು <b>HFC</b> (ಫ್ಲೋರಿನ್ ಮತ್ತು ಹೈಡ್ರೋಜನ್; ಕ್ಲೋರಿನ್ ಇಲ್ಲ)","sw.fam_pfc":"ಒಂದು <b>ಪರ್‌ಫ್ಲೋರೋಕಾರ್ಬನ್</b> (ಎಲ್ಲವೂ F)","sw.fam_chl":"ಒಂದು <b>ಕ್ಲೋರೋ ಆಲ್ಕೇನ್</b> (ಕ್ಲೋರಿನ್; ಫ್ಲೋರಿನ್ ಇಲ್ಲ)","sw.oz1":"ಆಕಾಶದಲ್ಲಿ ಎತ್ತರದಲ್ಲಿ UV ಬೆಳಕು Cl ಅನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ, ಪ್ರತಿ Cl ಪರಮಾಣು ಓಜೋನ್ ಅನ್ನು (ನಮ್ಮ UV ಕವಚ) ಮತ್ತೆ ಮತ್ತೆ ಮುರಿಯುತ್ತದೆ: ಈ ಒಂದು Cl ಸುಮಾರು <b>{o3}</b> ಓಜೋನ್ ಅಣುಗಳನ್ನು ನಾಶಮಾಡಬಲ್ಲದು.","sw.ozN":"ಆಕಾಶದಲ್ಲಿ ಎತ್ತರದಲ್ಲಿ UV ಬೆಳಕು Cl ಅನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ, ಪ್ರತಿ Cl ಪರಮಾಣು ಓಜೋನ್ ಅನ್ನು (ನಮ್ಮ UV ಕವಚ) ಮತ್ತೆ ಮತ್ತೆ ಮುರಿಯುತ್ತದೆ: ಈ {cl} Cl ಪರಮಾಣುಗಳು ಸುಮಾರು <b>{o3}</b> ಓಜೋನ್ ಅಣುಗಳನ್ನು ನಾಶಮಾಡಬಲ್ಲವು.","sw.noOz":"ಕ್ಲೋರಿನ್ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಇದು Cl ಪರಮಾಣುಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲಾರದು: ಇದು ಓಜೋನ್ ಪದರಕ್ಕೆ <b>ಹಾನಿ ಮಾಡುವುದಿಲ್ಲ</b>.","sw.safeChl":"ಸುರಕ್ಷತೆ: ಕ್ಲೋರೋಫಾರ್ಮ್ ಉಸಿರಾಡುವುದು ಹಾನಿಕರ; ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ ಅದನ್ನು ಬಳಸುತ್ತಾರೆ.","sw.safePvc":"ಸುರಕ್ಷತೆ: ಪ್ಲಾಸ್ಟಿಕ್ ಕಸವನ್ನು ಎಂದೂ ಸುಡಬೇಡ; PVC ಸುಟ್ಟರೆ ವಿಷಾನಿಲಗಳು ಬರುತ್ತವೆ.","sw.tryZero":"ಪ್ರಯತ್ನಿಸು: ಕ್ಲೋರಿನ್ ಅನ್ನು 0 ಮಾಡಿ, ಓಜೋನ್ ಎಣಿಕೆ ಸೊನ್ನೆಗೆ ಇಳಿಯುವುದನ್ನು ನೋಡು.","sw.tryAdd":"ಪ್ರಯತ್ನಿಸು: ಕ್ಲೋರಿನ್ ಪರಮಾಣುಗಳನ್ನು ಸೇರಿಸಿ, ಓಜೋನ್ ಎಣಿಕೆ ಕಾಣಿಸುವುದನ್ನು ನೋಡು.",
  "name":"ಹ್ಯಾಲೋ ಆಲ್ಕೇನ್‌ಗಳು ಮತ್ತು CFC ಗಳು",
  "fsub":"ಆಲ್ಕೇನ್‌ನ H ಪರಮಾಣುಗಳನ್ನು ಹ್ಯಾಲೋಜನ್‌ಗಳಿಂದ (F, Cl, Br, I) ಬದಲಿಸಿ: n ಕಾರ್ಬನ್ ಸರಪಳಿಯಲ್ಲಿ 2n + 2 ಸ್ಥಾನಗಳಿವೆ",
  "idea":"ಆಲ್ಕೇನ್‌ನಲ್ಲಿ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು H ಪರಮಾಣುಗಳನ್ನು ಹ್ಯಾಲೋಜನ್ ಪರಮಾಣುಗಳಿಂದ ಬದಲಿಸಿದರೆ ಹ್ಯಾಲೋ ಆಲ್ಕೇನ್. CFC (ಕ್ಲೋರೋಫ್ಲೋರೋ ಕಾರ್ಬನ್‌ಗಳು) ಗಳಲ್ಲಿ C, Cl, F ಮಾತ್ರ ಇರುತ್ತವೆ. ಇವು ಸ್ಥಿರ, ಉರಿಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಫ್ರಿಜ್ ಮತ್ತು ಸ್ಪ್ರೇಗಳಲ್ಲಿ ಬಳಸಲಾಗುತ್ತಿತ್ತು; ಆದರೆ ವಾಯುಮಂಡಲದ ಮೇಲ್ಪದರದಲ್ಲಿ ನೇರಳಾತೀತ ಬೆಳಕು ಇವುಗಳ Cl ಪರಮಾಣುಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ, ಅವು ಓಝೋನ್ ಪದರವನ್ನು ನಾಶಮಾಡುತ್ತವೆ.",
  "p.n":"ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳು","p.cl":"ಕ್ಲೋರಿನ್ ಪರಮಾಣುಗಳು Cl","p.f":"ಫ್ಲೋರಿನ್ ಪರಮಾಣುಗಳು F",
  "ex.fridge":"🧊 ಹಳೆಯ ಫ್ರಿಜ್‌ನ ಅನಿಲ","ex.ozone":"🌍 ಸ್ಪ್ರೇಗಳು ಮತ್ತು ಓಝೋನ್ ರಂಧ್ರ","ex.chloroform":"🧪 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಕ್ಲೋರೋಫಾರ್ಮ್","ex.pvc":"🚰 PVC ಕೊಳವೆಗಳಲ್ಲಿ ಕ್ಲೋರಿನ್",
  "k.alk":"ಆಲ್ಕೇನ್ (ಹ್ಯಾಲೋಜನ್ ಇಲ್ಲ)","k.cfc":"CFC","k.hcfc":"HCFC","k.hfc":"HFC","k.pfc":"ಪರ್‌ಫ್ಲೋರೋ ಕಾರ್ಬನ್","k.chl":"ಕ್ಲೋರೋ ಆಲ್ಕೇನ್",
  "v.f":"ಸೂತ್ರ","v.k":"ಕುಟುಂಬ","v.m":"ಮೋಲಾರ್ ರಾಶಿ","v.pcl":"ರಾಶಿಯ ಪ್ರಕಾರ ಕ್ಲೋರಿನ್","v.r":"ಶೀತಕ ಸಂಖ್ಯೆ","v.o3":"ಇದರ Cl ಒಡೆಯುವ O₃",
  "u.gmol":"{M} ಗ್ರಾಂ/ಮೋಲ್","u.code":"{c} → {f}","u.form":"ಸೂತ್ರ {f}",
  "t1":"{n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳಿಗೆ {s} ಸ್ಥಾನಗಳಿವೆ. {cl} ರಲ್ಲಿ Cl, {fl} ರಲ್ಲಿ F ಇವೆ, ಆದ್ದರಿಂದ {h} H ಪರಮಾಣುಗಳು ಉಳಿದಿವೆ: {f}.",
  "t2o":"ವಾಯುಮಂಡಲದ ಮೇಲ್ಪದರದಲ್ಲಿ ನೇರಳಾತೀತ ಬೆಳಕು C–Cl ಬಂಧವನ್ನು ಮುರಿಯುತ್ತದೆ. ಬಿಡುಗಡೆಯಾದ ಪ್ರತಿ Cl ಪರಮಾಣು ಮತ್ತೆ ಮತ್ತೆ O₃ ಒಡೆಯುತ್ತದೆ: ಈ {cl} Cl ಪರಮಾಣುಗಳು ಸುಮಾರು {o} ಓಝೋನ್ ಅಣುಗಳನ್ನು ನಾಶಮಾಡಬಹುದು.",
  "t2n":"ಇಲ್ಲಿ ಕ್ಲೋರಿನ್ ಇಲ್ಲ: C–F ಮತ್ತು C–H ಬಂಧಗಳು ತುಂಬಾ ಬಲವಾದವು, ಅಣು Cl ಬಿಡುಗಡೆ ಮಾಡುವುದಿಲ್ಲ, ಓಝೋನ್ ಪದರಕ್ಕೆ ಹಾನಿಯಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: CFC ಗಳು ವಿಷಕಾರಿಯಲ್ಲ, ಉರಿಯುವುದಿಲ್ಲ. ಹಾಗಾದರೆ ಏಕೆ ನಿಷೇಧಿಸಲಾಯಿತು? (ಅವು ಎಷ್ಟು ಸ್ಥಿರವೆಂದರೆ ವಾಯುಮಂಡಲದ ಮೇಲ್ಪದರ ತಲುಪುತ್ತವೆ; ಅಲ್ಲಿ ನೇರಳಾತೀತ ಬೆಳಕು Cl ಪರಮಾಣುಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ.)",
  "t4.fridge":"ಹಳೆಯ ಫ್ರಿಜ್‌ಗಳಲ್ಲಿ CFC-12 ಇತ್ತು. ಮಾಂಟ್ರಿಯಲ್ ಒಪ್ಪಂದ (1987) CFC ಗಳನ್ನು ನಿಲ್ಲಿಸಿತು; ಹೊಸ ಫ್ರಿಜ್‌ಗಳಲ್ಲಿ HFC-134a (Cl ಇಲ್ಲ, ಆದರೆ ಪ್ರಬಲ ಹಸಿರುಮನೆ ಅನಿಲ) ಅಥವಾ ಐಸೋಬ್ಯೂಟೇನ್ ಇರುತ್ತದೆ.",
  "t4.ozone":"CFC-11 ಅನ್ನು ಸ್ಪ್ರೇ ಮತ್ತು ನೊರೆ ವಸ್ತುಗಳಲ್ಲಿ ಬಳಸಲಾಗುತ್ತಿತ್ತು. ಓಝೋನ್ ಪದರ ಹಾನಿಕಾರಕ ನೇರಳಾತೀತ ಬೆಳಕನ್ನು ತಡೆಯುತ್ತದೆ; ನಿಷೇಧದ ನಂತರ ಅಂಟಾರ್ಕ್ಟಿಕಾದ ಮೇಲಿನ ರಂಧ್ರ ನಿಧಾನವಾಗಿ ಮುಚ್ಚುತ್ತಿದೆ.",
  "t4.chloroform":"ಕ್ಲೋರೋಫಾರ್ಮ್ (CHCl₃) ಪ್ರಯೋಗಾಲಯದ ದ್ರಾವಕ; ಹಿಂದೆ ರೋಗಿಗಳಿಗೆ ಅರಿವಳಿಕೆ ನೀಡಲು ಬಳಸಲಾಗುತ್ತಿತ್ತು. ಉಸಿರಾಡುವುದು ಹಾನಿಕರ, ಆದ್ದರಿಂದ ತರಬೇತಿ ಪಡೆದವರು ಮಾತ್ರ ಹೊಗೆ ಕಪಾಟಿನಲ್ಲಿ ಬಳಸುತ್ತಾರೆ.",
  "t4.pvc":"PVC ಎಂಬುದು –CH₂–CHCl– ಘಟಕಗಳ ಉದ್ದ ಸರಪಳಿ: ಪ್ರತಿ ಎರಡನೇ ಕಾರ್ಬನ್‌ನಲ್ಲಿ Cl ಇದೆ, ಆದ್ದರಿಂದ ಸುಮಾರು 57 % ಕ್ಲೋರಿನ್. PVC ಸುಟ್ಟರೆ ವಿಷಾನಿಲಗಳು ಬರುತ್ತವೆ; ಪ್ಲಾಸ್ಟಿಕ್ ತ್ಯಾಜ್ಯವನ್ನು ಎಂದೂ ಸುಡಬೇಡಿ.",
  "c.fridge":"ಹಳೆಯ ಫ್ರಿಜ್","c.spray":"ಸ್ಪ್ರೇ ಡಬ್ಬಿ","c.lab":"ಪ್ರಯೋಗಾಲಯದ ಬಾಟಲಿ","c.pipe":"PVC ಕೊಳವೆ","c.mol":"ಅಣು","c.o3":"ಓಝೋನ್ ಪದರ","c.break":"1 Cl → ~100 000 O₃","c.safe":"Cl ಇಲ್ಲ: ಓಝೋನ್ ಸುರಕ್ಷಿತ",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {f}. ಇದರ ಮೋಲಾರ್ ರಾಶಿ ಮತ್ತು ರಾಶಿಯ ಪ್ರಕಾರ ಕ್ಲೋರಿನ್ ಶೇಕಡಾ ಕಂಡುಹಿಡಿಯಿರಿ (C = 12, H = 1, Cl = 35.5, F = 19).",
  "a1":"M = {m} ಗ್ರಾಂ/ಮೋಲ್; ಕ್ಲೋರಿನ್ = {p} %",
  "q2":"{f} ನ ಶೀತಕ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ. (90 ನಿಯಮ: ಸಂಖ್ಯೆ + 90 = C, H, F ಗಳ ಎಣಿಕೆ.)",
  "s2a":"C = {c}, H = {h}, F = {fl} → ಅಂಕಿಗಳು {d}",
  "q3":"{f} ನಲ್ಲಿ ರಾಶಿಯ ಪ್ರಕಾರ ಎಷ್ಟು ಶೇಕಡಾ ಕ್ಲೋರಿನ್ ಇದೆ?",
  "q4":"{n} ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳ ಸರಪಳಿಯಲ್ಲಿ H ಅಥವಾ ಹ್ಯಾಲೋಜನ್‌ಗೆ 2n + 2 ಸ್ಥಾನಗಳಿವೆ. ಅವುಗಳಲ್ಲಿ {x} ರಲ್ಲಿ Cl ಇದ್ದರೆ ಸೂತ್ರ ಬರೆಯಿರಿ.",
  "s4b":"H = {s} − {x} = {h}"
 }
})),
kw:{
  en:{law:["haloalkane","halogenoalkane","alkyl halide","cfc","chlorofluorocarbon","freon","ozone layer","ozone hole","refrigerant","halon"],
    ex:{fridge:["fridge","refrigerator","cfc-12","freon"],ozone:["ozone","aerosol","spray","cfc-11"],chloroform:["chloroform","chcl3","solvent","anaesthe"],pvc:["pvc","pipe","vinyl"]},
    param:{n:["carbon"],cl:["chlorine"],f:["fluorine"]},hx:["haloalkane","cfc","freon","ozone","chloroform","refrigerant","pvc"],
    cw:["carbon"],clw:["chlorine","cl "],fw:["fluorine","f "]},
  es:{law:["haloalcano","halogenuro de alquilo","clorofluorocarbono","capa de ozono","agujero de ozono","refrigerante"],
    ex:{fridge:["refrigerador","nevera","frigorífico","heladera"],ozone:["ozono","aerosol","espray"],chloroform:["cloroformo","disolvente","anestesi"],pvc:["pvc","tubo","tubería","vinilo"]},
    param:{n:["carbono"],cl:["cloro"],f:["flúor"]},hx:["haloalcano","clorofluorocarbono","ozono","cloroformo","refrigerante"],
    cw:["carbono"],clw:["cloro"],fw:["flúor","fluor"]},
  hi:{law:["हैलोऐल्केन","हैलो ऐल्केन","क्लोरोफ्लोरोकार्बन","ओज़ोन परत","ओजोन परत","ओज़ोन छिद्र","प्रशीतक"],
    ex:{fridge:["फ्रिज","रेफ्रिजरेटर","प्रशीतित्र"],ozone:["ओज़ोन","ओजोन","स्प्रे"],chloroform:["क्लोरोफॉर्म","क्लोरोफार्म","विलायक"],pvc:["पीवीसी","पाइप"]},
    param:{n:["कार्बन"],cl:["क्लोरीन"],f:["फ्लोरीन"]},hx:["हैलोऐल्केन","क्लोरोफ्लोरोकार्बन","ओज़ोन","ओजोन","क्लोरोफॉर्म","पीवीसी"],
    cw:["कार्बन"],clw:["क्लोरीन"],fw:["फ्लोरीन"]},
  te:{law:["హాలో ఆల్కేన్","హాలోఆల్కేన్","క్లోరోఫ్లోరో కార్బన్","ఓజోన్ పొర","ఓజోన్ రంధ్ర","శీతలీకరణ వాయువ"],
    ex:{fridge:["ఫ్రిజ్","రిఫ్రిజిరేటర్"],ozone:["ఓజోన్","స్ప్రే"],chloroform:["క్లోరోఫామ్","క్లోరోఫార్మ్","ద్రావణి"],pvc:["పీవీసీ","పైపు"]},
    param:{n:["కార్బన్"],cl:["క్లోరిన్"],f:["ఫ్లోరిన్"]},hx:["హాలో ఆల్కేన్","క్లోరోఫ్లోరో","ఓజోన్","క్లోరోఫామ్","పీవీసీ"],
    cw:["కార్బన్"],clw:["క్లోరిన్"],fw:["ఫ్లోరిన్"]},
  ta:{law:["ஹாலோ ஆல்கேன்","குளோரோஃபுளூரோ கார்பன்","ஓசோன் படல","ஓசோன் துளை","குளிர்விப்பான்"],
    ex:{fridge:["குளிர்சாதனப் பெட்டி","ஃப்ரிட்ஜ்","குளிர்பெட்டி"],ozone:["ஓசோன்","தெளிப்பான்","ஸ்ப்ரே"],chloroform:["குளோரோஃபார்ம்","குளோரோபார்ம்","கரைப்பான்"],pvc:["பிவிசி","குழாய்"]},
    param:{n:["கார்பன்"],cl:["குளோரின்"],f:["ஃபுளூரின்","புளூரின்"]},hx:["ஹாலோ ஆல்கேன்","குளோரோஃபுளூரோ","ஓசோன்","குளோரோஃபார்ம்","பிவிசி"],
    cw:["கார்பன்"],clw:["குளோரின்"],fw:["ஃபுளூரின்","புளூரின்"]},
  kn:{law:["ಹ್ಯಾಲೋ ಆಲ್ಕೇನ್","ಕ್ಲೋರೋಫ್ಲೋರೋ ಕಾರ್ಬನ್","ಓಝೋನ್ ಪದರ","ಓಝೋನ್ ರಂಧ್ರ","ಶೀತಕ"],
    ex:{fridge:["ಫ್ರಿಜ್","ರೆಫ್ರಿಜರೇಟರ್"],ozone:["ಓಝೋನ್","ಓಜೋನ್","ಸ್ಪ್ರೇ"],chloroform:["ಕ್ಲೋರೋಫಾರ್ಮ್","ದ್ರಾವಕ"],pvc:["ಪಿವಿಸಿ","ಪೈಪು","ಕೊಳವೆ"]},
    param:{n:["ಕಾರ್ಬನ್"],cl:["ಕ್ಲೋರಿನ್"],f:["ಫ್ಲೋರಿನ್"]},hx:["ಹ್ಯಾಲೋ ಆಲ್ಕೇನ್","ಕ್ಲೋರೋಫ್ಲೋರೋ","ಓಝೋನ್","ಓಜೋನ್","ಕ್ಲೋರೋಫಾರ್ಮ್","ಪಿವಿಸಿ"],
    cw:["ಕಾರ್ಬನ್"],clw:["ಕ್ಲೋರಿನ್"],fw:["ಫ್ಲೋರಿನ್"]}
}
});
})(window.TB);
