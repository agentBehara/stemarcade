// Group & Period Chemistry: Group 2 trends and uses, Group 7 halogens, displacement and halide tests (teacher demonstration or simulation
// only), Period 3 elements and their oxides — STEM Arcade Teacher Board topic. One file = one topic. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='groupchem', tx=TB.tr(ID);
const MOL='m\u2060ol', J='\u2060', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // word joiner inside formulas so they never read as English words
const MODES=['2 · Be–Ba','7 · F–I','3 · Na–Ar'], MK=['g2','g7','p3'];
// Group 2: symbol, Ar, atomic radius (pm), first ionisation energy (kJ/mol), melting point (°C), hydroxide and sulfate solubility (g per 100 g water), reactivity with water 0–1
const G2={Mg:[24.3,160,738,650,0.0009,35.1,0.15],Ca:[40.1,197,590,842,0.17,0.21,0.5],Sr:[87.6,215,550,777,1.8,0.013,0.75],Ba:[137.3,222,503,727,3.9,0.00024,0.95]}, E2=Object.keys(G2);
// Group 7: halogen, electronegativity, boiling point (°C), colour, rank; halides: NaX molar mass, AgX molar mass, precipitate colour
const G7={'F₂':[4.0,-188,'#e6ee9c',0],'Cl₂':[3.0,-34,'#c5e1a5',1],'Br₂':[2.8,59,'#d84315',2],'I₂':[2.5,184,'#4a148c',3]}, HX=Object.keys(G7).slice(1);
const HAL={'Cl⁻':[58.44,143.3,'#f5f5f5','cl',1],'Br⁻':[102.9,187.8,'#fff3c4','br',2],'I⁻':[149.9,234.8,'#fff176','i',3]}, HD=Object.keys(HAL);
// Period 3: symbol, Ar, oxide formula, atoms of element per oxide unit, oxide molar mass, oxide melting point (°C), structure key, pH in water (null = insoluble), character
const P3={Na:[23.0,'Na₂O',2,62.0,1132,'ion',14,'base'],Mg:[24.3,'MgO',1,40.3,2852,'ion',9,'base'],Al:[27.0,'Al₂O₃',2,102.0,2072,'ion',null,'amph'],Si:[28.1,'SiO₂',1,60.1,1710,'cov',null,'acid'],P:[31.0,'P₄O₁₀',4,283.9,340,'mol',0,'acid'],S:[32.1,'SO₂',1,64.1,-72,'mol',3,'acid']}, E3=Object.keys(P3);
const phCol=ph=>ph==null?'#bdbdbd':ph<=2?'#e53935':ph<=4?'#fb8c00':ph<=6?'#fdd835':ph<=8?'#43a047':ph<=11?'#1e88e5':'#5e35b1';
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m], ms=clamp(+p.m||1,0.1,5);
  const e2=E2.includes(p.e2)?p.e2:'Mg', g=G2[e2], n2=ms/g[0], vH=n2*24000;
  const hx=HX.includes(p.hx)?p.hx:'Cl₂', hd=HD.includes(p.hd)?p.hd:'Br⁻', X=G7[hx], Y=HAL[hd], disp=X[3]<Y[4], nX=ms/Y[0], mAg=nX*Y[1];
  const e3=E3.includes(p.e3)?p.e3:'Na', o=P3[e3], n3=ms/o[0], mOx=n3/o[2]*o[3];
  return {m,md,ms,e2,g,n2,vH,hx,hd,X,Y,disp,nX,mAg,e3,o,n3,mOx}; }
const I18N={
 en:{
   "sw.nm_Mg":"magnesium","sw.nm_Ca":"calcium","sw.nm_Sr":"strontium","sw.nm_Ba":"barium","sw.nm_Na":"sodium","sw.nm_Al":"aluminium","sw.nm_Si":"silicon","sw.nm_P":"phosphorus","sw.nm_S":"sulfur","sw.hn_cl":"chlorine","sw.hn_br":"bromine","sw.hn_i":"iodine","sw.hC_cl":"Chlorine","sw.hC_br":"Bromine","sw.hC_i":"Iodine","sw.xn_cl":"chloride","sw.xn_br":"bromide","sw.xn_i":"iodide","sw.own_barium":"Barium meal: a patient swallows barium sulfate so the gut shows up on an X-ray.","sw.own_water":"A teacher demo with Group 2 metals and water.","sw.g2a":"On the board, {m} g (grams) of {e} drops into water.","sw.g2b":"<b>Group 2</b> is one column of the periodic table, so its metals react the same way: metal + water → hydroxide + <b>hydrogen</b> gas. Lower down the column the atoms are bigger, lose their outer electrons more easily, and react faster.","sw.g2c":"Count the atoms: {mg} mg ÷ {a} mg per mmol ≈ <b>{mm} mmol</b> (millimoles: a mmol is a fixed, huge pack of atoms).","sw.g2d":"Each atom of metal makes one hydrogen molecule, and 1 mmol of gas fills 24 cm³ at room temperature: {mm} × 24 ≈ <b>{v} cm³</b> of hydrogen.","sw.g2mg":"But magnesium barely reacts with cold water (it needs steam), so the bubbles come very slowly.","sw.baYes":"Barium sulfate hardly dissolves (only about 2 mg in a litre of water), so it passes through the body. Other barium compounds that dissolve are poisonous: only a hospital gives a barium meal.","sw.baNo":"Down the group, sulfates dissolve less and less: barium sulfate hardly dissolves at all, which is why it is safe for a barium meal (given only in hospital).","sw.g2try":"Teacher demo only. Try it: pick another Group 2 metal and watch the bubbles in the beaker speed up or slow down.","sw.own_pool":"Chlorine keeps pool and tap water clean.","sw.own_test":"A lab test for which halide is in a solution.","sw.g7a":"On the board, {h} is added to a solution of {x} ions ({hd}), and {m} g of sodium {x} is tested with silver nitrate.","sw.g7b":"<b>Halogens</b> (Group 7) grab electrons. One higher up the column grabs harder, so it can steal the electron from a halide ion lower down and push it out: that is <b>displacement</b>.","sw.dispO":"{hc} is higher than {h2}, so it wins: {x} turns into {h2} and the tube turns orange.","sw.dispB":"{hc} is higher than {h2}, so it wins: {x} turns into {h2} and the tube turns brown.","sw.same":"It is the same element on both sides, so there is nothing to swap: <b>no reaction</b>.","sw.weak":"{hc} is lower than {h2}, so it is too weak to steal the electron: <b>no reaction</b>, the tube stays pale.","sw.ppt":"Silver nitrate makes a <b>{col}</b> precipitate (a solid that appears in the liquid). {mg} mg ÷ {a} mg per mmol ≈ {mm} mmol, and each mmol makes {b} mg of silver {x}: {mm} × {b} ≈ {mga} mg = <b>{g} g</b> of solid.","sw.g7try":"Teacher demo or simulation only. Try it: change the halide ion and watch the colour of the solid in the right-hand tube.","sw.own_flare":"Flares burn magnesium for a dazzling white light.","sw.own_acid":"Burning fuel that contains sulfur gives off sulfur dioxide, which causes acid rain.","sw.p3a":"On the board, {m} g of {e} burns in oxygen to make its <b>oxide</b> ({ox}).","sw.p3b":"An oxide is an element joined to oxygen. Across Period 3 (one row of the periodic table), metal oxides on the left make water <b>basic</b> ({phu} above 7); non-metal oxides on the right make it <b>acidic</b> ({phu} below 7).","sw.p3c1":"Count the atoms: {mg} mg ÷ {a} mg per mmol ≈ {mm} mmol. One {ox} unit uses {k} atom of {e} and each mmol of {ox} weighs {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> of oxide. The extra mass is the oxygen it took from the air.","sw.p3cN":"Count the atoms: {mg} mg ÷ {a} mg per mmol ≈ {mm} mmol. One {ox} unit uses {k} atoms of {e} and each mmol of {ox} weighs {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> of oxide. The extra mass is the oxygen it took from the air.","sw.insol":"{ox} does not dissolve in water, so it does not change the {phu}.","sw.amph":"It is <b>amphoteric</b>: it reacts with both acids and bases.","sw.stillAcid":"It is still acidic: it reacts with bases.","sw.ph":"{ox} in water gives {phu} about {ph}: <b>{chr}</b>.","sw.caustic":"That is strongly caustic (burns skin).","sw.strong":"That is a very strong acid.","sw.p3try":"Teacher demo only (some of these burn fiercely or make poisonous gas). Try it: pick another Period 3 element and watch its {phu} colour box and gold melting-point bar.",
  "name":"Group & Period Chemistry: Group 2, the Halogens & Period 3 Oxides",
  "fsub":"Group 2: M + 2H₂O → M(OH)₂ + H₂, reactivity rises down the group, M(OH)₂ more soluble and MSO₄ less soluble down the group; Group 7: oxidising power falls down the group, X₂ + 2Y⁻ → 2X⁻ + Y₂ when X is above Y, Ag⁺ + X⁻ → AgX(s); Period 3 oxides: basic (Na, Mg) → amphoteric (Al) → acidic (Si, P, S)",
  "idea":"Elements in a group have the same outer electrons, so their reactions match while the trends follow atom size. Down Group 2 the atoms get bigger, the outer electrons are easier to lose and the metals react faster with water. Down Group 7 the halogens get weaker at gaining electrons, so a halogen pushes out (displaces) the halides below it. Across Period 3 the oxides change from ionic and basic to covalent and acidic. Reactions here are teacher demonstrations or simulations only, never to be mixed at home.",
  "p.md":"what to show","p.m":"mass m","p.e2":"Group 2 metal","p.hx":"halogen added","p.hd":"halide ion","p.e3":"Period 3 element",
  "ex.water":"🧪 Calcium and water (teacher demo)","ex.barium":"🏥 Barium meal: insoluble barium sulfate","ex.pool":"🏊 Chlorine in water treatment: displacement","ex.test":"🔬 Silver nitrate test for halides (simulation)","ex.flare":"🎆 Magnesium flare: a basic oxide","ex.acid":"🌧️ Sulfur dioxide: an acidic oxide",
  "mode.g2":"Group 2","mode.g7":"Group 7 halogens","mode.p3":"Period 3 oxides",
  "v.r":"atomic radius","v.ie":"first ionisation energy","v.mp":"melting point","v.oh":"hydroxide solubility","v.so4":"sulfate solubility","v.vH":"hydrogen made (room conditions)",
  "v.chi":"electronegativity","v.bp":"boiling point","v.disp":"displacement?","v.ppt":"silver halide precipitate","v.nh3":"ammonia test","v.mAg":"mass of precipitate",
  "v.ox":"oxide","v.str":"structure","v.mpo":"oxide melting point","v.ph":"pH in water","v.chr":"character","v.mOx":"mass of oxide",
  "yes":"yes","no":"no",
  "ppt.cl":"white","ppt.br":"cream","ppt.i":"yellow","nh3.cl":"dissolves in dilute ammonia","nh3.br":"dissolves in concentrated ammonia","nh3.i":"insoluble even in concentrated ammonia",
  "str.ion":"giant ionic","str.cov":"giant covalent","str.mol":"simple molecular","chr.base":"basic","chr.amph":"amphoteric","chr.acid":"acidic","insol":"insoluble",
  "g21":"{e} (radius {r} pm, first ionisation energy {ie} kJ/mol) reacts with water to form {e}(OH)₂ and hydrogen; {m} g gives about {v} cm³ of hydrogen.",
  "g22":"Down the group the atoms are bigger and more shielded, so the outer electrons are lost more easily: reactivity rises while melting points mostly fall.",
  "g71":"{x} with {y}: {d}. Electronegativity of the halogen {chi}; with silver nitrate, {y} gives a {ppt} precipitate ({nh3}).",
  "g72":"Down Group 7 the atoms are bigger, so the halogens are weaker oxidising agents, while the halide ions are stronger reducing agents.",
  "p31":"{e} burns to form {ox}, a {str} oxide that melts at {mp} °C; in water it is {chr} ({ph}). {m} g of {e} gives {mo} g of oxide.",
  "p32":"Across Period 3 the bonding changes from ionic (Na₂O, MgO) to giant covalent (SiO₂) to simple molecular (P₄O₁₀, SO₂); the oxides change from basic to acidic, with amphoteric Al₂O₃ between.",
  "ask.g2":"Ask: why is barium sulfate safe to swallow for an X-ray when soluble barium compounds are toxic?",
  "ask.g7":"Ask: why can bromine water displace iodide but not chloride?",
  "ask.p3":"Ask: Al₂O₃ reacts with both acids and bases. What does amphoteric mean, and why does SiO₂ not dissolve in water?",
  "x.water":"Calcium fizzes steadily in water and the water turns cloudy: calcium hydroxide (limewater) is only slightly soluble. Magnesium needs steam; barium reacts fast.",
  "x.barium":"Barium sulfate is so insoluble that it passes through the gut and shows it on an X-ray (barium meal). Acidified barium chloride is the lab test for sulfate ions.",
  "x.pool":"Chlorine kills microbes in drinking water and pools. Because it is the stronger oxidising agent, chlorine water turns bromide solution orange (bromine forms).",
  "x.test":"Add dilute nitric acid, then silver nitrate: white AgCl, cream AgBr, yellow AgI. Ammonia solution tells them apart. Done by a teacher or as a simulation.",
  "x.flare":"Magnesium burns with a dazzling white flame to give white MgO, which makes an alkaline solution (pH about 9): used in flares and once in camera flashes.",
  "x.acid":"Burning fuels that contain sulfur releases SO₂, which dissolves in rain to make an acidic solution (acid rain). Calcium oxide or carbonate removes it in power stations.",
  "safe":"Safety: these reactions are shown as a teacher demonstration or a simulation; never mix chemicals at home.",
  "q1g2":"On the board: {m} g of {e} reacts completely with water. Write the equation and find the volume of hydrogen at room conditions (24 dm³ per mol).",
  "q1g7":"On the board: excess silver nitrate is added to a solution of {m} g of sodium halide containing {y}. What colour is the precipitate and what is its mass?",
  "q1p3":"On the board: {m} g of {e} burns completely in oxygen. Name the oxide, find its mass, and say whether it is acidic, basic or amphoteric.",
  "q2":"Which has the higher first ionisation energy, {a} or {b}? Explain.",
  "q3":"Will {x} react with a solution containing {y}? If so, write the ionic equation.",
  "q4":"A halide solution is acidified and silver nitrate added: a {ppt} precipitate forms that {nh3}. Which halide ion is present?",
  "q5":"Write an equation for {ox} reacting with water and give the approximate pH.",
  "q6.acid":"Write an equation to show Al₂O₃ acting as a base with hydrochloric acid.",
  "q6.base":"Write an equation to show Al₂O₃ acting as an acid with sodium hydroxide solution.",
  "s2":"down the group: bigger atom, more shielding → outer electron easier to remove","s3.yes":"{x} is above {y} in Group 7 → stronger oxidising agent → displaces it","s3.no":"{x} is below the halogen of {y} → weaker oxidising agent → no reaction","s4":"colour and ammonia test match","s6":"amphoteric: reacts with both acids and bases",
  "c.demo":"teacher demo / simulation","c.down":"down the group","c.across":"across the period","c.agno3":"+ AgNO₃","c.nh3":"+ NH₃(aq)","c.halide":"halide solution","c.noreact":"no reaction","c.react":"reaction","c.oxide":"oxide",
  "c.sg2":"down Group 2: bigger atoms → faster reaction with water","c.sg7":"down Group 7: weaker oxidising agents; halide ions identified with Ag⁺","c.sp3":"Period 3 oxides: basic → amphoteric → acidic"
 },
 es:{
   "sw.nm_Mg":"magnesio","sw.nm_Ca":"calcio","sw.nm_Sr":"estroncio","sw.nm_Ba":"bario","sw.nm_Na":"sodio","sw.nm_Al":"aluminio","sw.nm_Si":"silicio","sw.nm_P":"fósforo","sw.nm_S":"azufre","sw.hn_cl":"cloro","sw.hn_br":"bromo","sw.hn_i":"yodo","sw.hC_cl":"El cloro","sw.hC_br":"El bromo","sw.hC_i":"El yodo","sw.xn_cl":"cloruro","sw.xn_br":"bromuro","sw.xn_i":"yoduro","sw.own_barium":"Papilla de bario: un paciente traga sulfato de bario para que el intestino se vea en una radiografía.","sw.own_water":"Una demostración del profesor con metales del grupo 2 y agua.","sw.g2a":"En la pizarra, {m} g (gramos) de {e} caen en agua.","sw.g2b":"El <b>grupo 2</b> es una columna de la tabla periódica, así que sus metales reaccionan igual: metal + agua → hidróxido + gas <b>hidrógeno</b>. Más abajo en la columna los átomos son más grandes, pierden sus electrones externos con más facilidad y reaccionan más rápido.","sw.g2c":"Cuenta los átomos: {mg} mg ÷ {a} mg por mmol ≈ <b>{mm} mmol</b> (milimoles: un mmol es un paquete fijo y enorme de átomos).","sw.g2d":"Cada átomo de metal forma una molécula de hidrógeno, y 1 mmol de gas ocupa 24 cm³ a temperatura ambiente: {mm} × 24 ≈ <b>{v} cm³</b> de hidrógeno.","sw.g2mg":"Pero el magnesio apenas reacciona con agua fría (necesita vapor), así que las burbujas salen muy despacio.","sw.baYes":"El sulfato de bario casi no se disuelve (solo unos 2 mg en un litro de agua), así que atraviesa el cuerpo. Otros compuestos de bario que sí se disuelven son venenosos: solo un hospital da una papilla de bario.","sw.baNo":"Al bajar por el grupo, los sulfatos se disuelven cada vez menos: el sulfato de bario casi no se disuelve, por eso es seguro para una papilla de bario (que solo se da en el hospital).","sw.g2try":"Solo demostración del profesor. Pruébalo: elige otro metal del grupo 2 y mira cómo las burbujas del vaso se aceleran o se frenan.","sw.own_pool":"El cloro mantiene limpia el agua de la piscina y del grifo.","sw.own_test":"Una prueba de laboratorio para saber qué haluro hay en una disolución.","sw.g7a":"En la pizarra, se añade {h} a una disolución de iones {x} ({hd}), y se prueban {m} g de {x} de sodio con nitrato de plata.","sw.g7b":"Los <b>halógenos</b> (grupo 7) atrapan electrones. Uno más arriba en la columna atrapa con más fuerza, así que puede robar el electrón a un ion haluro de más abajo y expulsarlo: eso es el <b>desplazamiento</b>.","sw.dispO":"{hc} está más arriba que el {h2}, así que gana: el {x} se convierte en {h2} y el tubo se vuelve naranja.","sw.dispB":"{hc} está más arriba que el {h2}, así que gana: el {x} se convierte en {h2} y el tubo se vuelve marrón.","sw.same":"Es el mismo elemento en los dos lados, así que no hay nada que intercambiar: <b>no hay reacción</b>.","sw.weak":"{hc} está más abajo que el {h2}, así que es demasiado débil para robar el electrón: <b>no hay reacción</b>, el tubo sigue pálido.","sw.ppt":"El nitrato de plata forma un precipitado <b>{col}</b> (un sólido que aparece en el líquido). {mg} mg ÷ {a} mg por mmol ≈ {mm} mmol, y cada mmol forma {b} mg de {x} de plata: {mm} × {b} ≈ {mga} mg = <b>{g} g</b> de sólido.","sw.g7try":"Solo demostración del profesor o simulación. Pruébalo: cambia el ion haluro y mira el color del sólido en el tubo de la derecha.","sw.own_flare":"Las bengalas queman magnesio para dar una luz blanca deslumbrante.","sw.own_acid":"Quemar combustible que contiene azufre desprende dióxido de azufre, que causa lluvia ácida.","sw.p3a":"En la pizarra, {m} g de {e} arden en oxígeno y forman su <b>óxido</b> ({ox}).","sw.p3b":"Un óxido es un elemento unido al oxígeno. A lo largo del periodo 3 (una fila de la tabla periódica), los óxidos metálicos de la izquierda hacen el agua <b>básica</b> ({phu} mayor que 7); los óxidos no metálicos de la derecha la hacen <b>ácida</b> ({phu} menor que 7).","sw.p3c1":"Cuenta los átomos: {mg} mg ÷ {a} mg por mmol ≈ {mm} mmol. Una unidad de {ox} usa {k} átomo de {e} y cada mmol de {ox} pesa {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> de óxido. La masa extra es el oxígeno que tomó del aire.","sw.p3cN":"Cuenta los átomos: {mg} mg ÷ {a} mg por mmol ≈ {mm} mmol. Una unidad de {ox} usa {k} átomos de {e} y cada mmol de {ox} pesa {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> de óxido. La masa extra es el oxígeno que tomó del aire.","sw.insol":"El {ox} no se disuelve en agua, así que no cambia el {phu}.","sw.amph":"Es <b>anfótero</b>: reacciona con ácidos y con bases.","sw.stillAcid":"Aun así es ácido: reacciona con bases.","sw.ph":"El {ox} en agua da un {phu} de unos {ph}: <b>{chr}</b>.","sw.caustic":"Eso es muy cáustico (quema la piel).","sw.strong":"Eso es un ácido muy fuerte.","sw.p3try":"Solo demostración del profesor (algunos arden con fuerza o producen gas venenoso). Pruébalo: elige otro elemento del periodo 3 y mira su recuadro de color del {phu} y la barra dorada del punto de fusión.",
  "name":"Química de grupos y periodos: grupo 2, halógenos y óxidos del periodo 3",
  "fsub":"Grupo 2: M + 2H₂O → M(OH)₂ + H₂, la reactividad aumenta al bajar en el grupo, el M(OH)₂ es más soluble y el MSO₄ menos soluble al bajar; grupo 17 (7): el poder oxidante disminuye al bajar, X₂ + 2Y⁻ → 2X⁻ + Y₂ si X está por encima de Y, Ag⁺ + X⁻ → AgX(s); óxidos del periodo 3: básicos (Na, Mg) → anfótero (Al) → ácidos (Si, P, S)",
  "idea":"Los elementos de un grupo tienen los mismos electrones externos, así que reaccionan igual mientras las tendencias siguen el tamaño del átomo. Al bajar en el grupo 2 los átomos crecen, los electrones externos se pierden más fácilmente y los metales reaccionan más rápido con el agua. Al bajar en el grupo de los halógenos cuesta más ganar electrones, así que un halógeno desplaza a los haluros situados debajo. A lo largo del periodo 3 los óxidos pasan de iónicos y básicos a covalentes y ácidos. Aquí las reacciones son demostraciones del profesor o simulaciones, nunca para mezclar en casa.",
  "p.md":"qué mostrar","p.m":"masa m","p.e2":"metal del grupo 2","p.hx":"halógeno añadido","p.hd":"ion haluro","p.e3":"elemento del periodo 3",
  "ex.water":"🧪 Calcio y agua (demostración del profesor)","ex.barium":"🏥 Papilla de bario: sulfato de bario insoluble","ex.pool":"🏊 Cloro en el tratamiento del agua: desplazamiento","ex.test":"🔬 Prueba de haluros con nitrato de plata (simulación)","ex.flare":"🎆 Bengala de magnesio: un óxido básico","ex.acid":"🌧️ Dióxido de azufre: un óxido ácido",
  "mode.g2":"grupo 2","mode.g7":"halógenos","mode.p3":"óxidos del periodo 3",
  "v.r":"radio atómico","v.ie":"primera energía de ionización","v.mp":"punto de fusión","v.oh":"solubilidad del hidróxido","v.so4":"solubilidad del sulfato","v.vH":"hidrógeno producido (condiciones ambiente)",
  "v.chi":"electronegatividad","v.bp":"punto de ebullición","v.disp":"¿desplazamiento?","v.ppt":"precipitado de haluro de plata","v.nh3":"prueba con amoníaco","v.mAg":"masa del precipitado",
  "v.ox":"óxido","v.str":"estructura","v.mpo":"punto de fusión del óxido","v.ph":"pH en agua","v.chr":"carácter","v.mOx":"masa de óxido",
  "yes":"sí","no":"no",
  "ppt.cl":"blanco","ppt.br":"crema","ppt.i":"amarillo","nh3.cl":"se disuelve en amoníaco diluido","nh3.br":"se disuelve en amoníaco concentrado","nh3.i":"insoluble incluso en amoníaco concentrado",
  "str.ion":"iónica gigante","str.cov":"covalente gigante","str.mol":"molecular simple","chr.base":"básico","chr.amph":"anfótero","chr.acid":"ácido","insol":"no se disuelve",
  "g21":"El {e} (radio {r} pm, primera energía de ionización {ie} kJ/mol) reacciona con agua formando {e}(OH)₂ e hidrógeno; {m} g dan unos {v} cm³ de hidrógeno.",
  "g22":"Al bajar en el grupo los átomos son mayores y están más apantallados, así que pierden el electrón externo con más facilidad: la reactividad aumenta y el punto de fusión casi siempre baja.",
  "g71":"{x} con {y}: {d}. Electronegatividad del halógeno {chi}; con nitrato de plata, {y} da un precipitado {ppt} ({nh3}).",
  "g72":"Al bajar en el grupo los átomos son mayores, así que los halógenos son oxidantes más débiles y los iones haluro reductores más fuertes.",
  "p31":"El {e} arde formando {ox}, un óxido de estructura {str} que funde a {mp} °C; en agua es {chr} ({ph}). {m} g de {e} dan {mo} g de óxido.",
  "p32":"A lo largo del periodo 3 el enlace pasa de iónico (Na₂O, MgO) a covalente gigante (SiO₂) y a molecular simple (P₄O₁₀, SO₂); los óxidos pasan de básicos a ácidos, con el Al₂O₃ anfótero en medio.",
  "ask.g2":"Pregunta: ¿por qué el sulfato de bario se puede tragar para una radiografía si los compuestos solubles de bario son tóxicos?",
  "ask.g7":"Pregunta: ¿por qué el agua de bromo desplaza al yoduro pero no al cloruro?",
  "ask.p3":"Pregunta: el Al₂O₃ reacciona con ácidos y con bases. ¿Qué significa anfótero y por qué el SiO₂ no se disuelve en agua?",
  "x.water":"El calcio burbujea de forma constante en el agua y esta se enturbia: el hidróxido de calcio (agua de cal) es poco soluble. El magnesio necesita vapor; el bario reacciona rápido.",
  "x.barium":"El sulfato de bario es tan insoluble que recorre el intestino y lo hace visible en una radiografía. El cloruro de bario acidificado es la prueba de laboratorio para el ion sulfato.",
  "x.pool":"El cloro mata microbios en el agua potable y en las piscinas. Como es el oxidante más fuerte, el agua de cloro vuelve naranja una disolución de bromuro (se forma bromo).",
  "x.test":"Se añade ácido nítrico diluido y luego nitrato de plata: AgCl blanco, AgBr crema, AgI amarillo. El amoníaco los distingue. Lo hace el profesor o se simula.",
  "x.flare":"El magnesio arde con una llama blanca deslumbrante y da MgO blanco, que forma una disolución alcalina (pH ≈ 9): se usa en bengalas y antes en flashes.",
  "x.acid":"Quemar combustibles con azufre libera SO₂, que se disuelve en la lluvia y la vuelve ácida (lluvia ácida). El óxido o el carbonato de calcio lo eliminan en las centrales.",
  "safe":"Seguridad: estas reacciones se muestran como demostración del profesor o simulación; nunca mezcles sustancias químicas en casa.",
  "q1g2":"En la pizarra: {m} g de {e} reaccionan por completo con agua. Escribe la ecuación y halla el volumen de hidrógeno en condiciones ambiente (24 dm³ por mol).",
  "q1g7":"En la pizarra: se añade nitrato de plata en exceso a una disolución con {m} g de haluro de sodio que contiene {y}. ¿De qué color es el precipitado y qué masa tiene?",
  "q1p3":"En la pizarra: {m} g de {e} arden por completo en oxígeno. Nombra el óxido, halla su masa y di si es ácido, básico o anfótero.",
  "q2":"¿Cuál tiene mayor primera energía de ionización, {a} o {b}? Explica.",
  "q3":"¿Reacciona {x} con una disolución que contiene {y}? Si es así, escribe la ecuación iónica.",
  "q4":"Se acidifica una disolución de haluro y se añade nitrato de plata: se forma un precipitado {ppt} que {nh3}. ¿Qué ion haluro hay?",
  "q5":"Escribe la ecuación de {ox} con agua e indica el pH aproximado.",
  "q6.acid":"Escribe una ecuación en la que el Al₂O₃ actúe como base con ácido clorhídrico.",
  "q6.base":"Escribe una ecuación en la que el Al₂O₃ actúe como ácido con hidróxido de sodio.",
  "s2":"al bajar en el grupo: átomo mayor, más apantallamiento → el electrón externo se arranca más fácil","s3.yes":"{x} está por encima de {y} en el grupo → oxidante más fuerte → lo desplaza","s3.no":"{x} está por debajo del halógeno de {y} → oxidante más débil → no reacciona","s4":"el color y la prueba con amoníaco coinciden","s6":"anfótero: reacciona con ácidos y con bases",
  "c.demo":"demostración / simulación","c.down":"al bajar en el grupo","c.across":"a lo largo del periodo","c.agno3":"+ AgNO₃","c.nh3":"+ NH₃(aq)","c.halide":"disolución de haluro","c.noreact":"no reacciona","c.react":"reacciona","c.oxide":"óxido",
  "c.sg2":"al bajar en el grupo 2: átomos mayores → reacción más rápida con agua","c.sg7":"al bajar en los halógenos: oxidantes más débiles; haluros identificados con Ag⁺","c.sp3":"óxidos del periodo 3: básicos → anfótero → ácidos"
 },
 hi:{
   "sw.nm_Mg":"मैग्नीशियम","sw.nm_Ca":"कैल्शियम","sw.nm_Sr":"स्ट्रॉन्शियम","sw.nm_Ba":"बेरियम","sw.nm_Na":"सोडियम","sw.nm_Al":"ऐलुमिनियम","sw.nm_Si":"सिलिकॉन","sw.nm_P":"फॉस्फोरस","sw.nm_S":"गंधक","sw.hn_cl":"क्लोरीन","sw.hn_br":"ब्रोमीन","sw.hn_i":"आयोडीन","sw.hC_cl":"क्लोरीन","sw.hC_br":"ब्रोमीन","sw.hC_i":"आयोडीन","sw.xn_cl":"क्लोराइड","sw.xn_br":"ब्रोमाइड","sw.xn_i":"आयोडाइड","sw.own_barium":"बेरियम मील: मरीज़ बेरियम सल्फ़ेट निगलता है ताकि आँतें एक्स-रे में दिखें।","sw.own_water":"वर्ग 2 की धातुओं और पानी के साथ शिक्षक का प्रदर्शन।","sw.g2a":"बोर्ड पर {m} g (ग्राम) {e} पानी में गिरता है।","sw.g2b":"<b>वर्ग 2</b> आवर्त सारणी का एक स्तंभ है, इसलिए इसकी धातुएँ एक जैसी अभिक्रिया करती हैं: धातु + पानी → हाइड्रॉक्साइड + <b>हाइड्रोजन</b> गैस। स्तंभ में नीचे परमाणु बड़े होते हैं, बाहरी इलेक्ट्रॉन आसानी से खोते हैं, और तेज़ी से अभिक्रिया करते हैं।","sw.g2c":"परमाणु गिनो: {mg} mg ÷ {a} mg प्रति mmol ≈ <b>{mm} mmol</b> (मिलीमोल: mmol परमाणुओं का एक तय, विशाल पैकेट है)।","sw.g2d":"धातु का हर परमाणु हाइड्रोजन का एक अणु बनाता है, और कमरे के ताप पर 1 mmol गैस 24 cm³ भरती है: {mm} × 24 ≈ <b>{v} cm³</b> हाइड्रोजन।","sw.g2mg":"पर मैग्नीशियम ठंडे पानी से मुश्किल से अभिक्रिया करता है (उसे भाप चाहिए), इसलिए बुलबुले बहुत धीरे आते हैं।","sw.baYes":"बेरियम सल्फ़ेट लगभग नहीं घुलता (एक लीटर पानी में सिर्फ़ लगभग 2 mg), इसलिए वह शरीर से होकर निकल जाता है। घुलने वाले दूसरे बेरियम यौगिक ज़हरीले होते हैं: बेरियम मील सिर्फ़ अस्पताल देता है।","sw.baNo":"वर्ग में नीचे जाने पर सल्फ़ेट कम-कम घुलते हैं: बेरियम सल्फ़ेट लगभग बिल्कुल नहीं घुलता, इसीलिए वह बेरियम मील के लिए सुरक्षित है (सिर्फ़ अस्पताल में दिया जाता है)।","sw.g2try":"केवल शिक्षक का प्रदर्शन। करके देखो: वर्ग 2 की दूसरी धातु चुनो और बीकर में बुलबुलों को तेज़ या धीमा होते देखो।","sw.own_pool":"क्लोरीन तरणताल और नल के पानी को साफ़ रखती है।","sw.own_test":"घोल में कौन-सा हैलाइड है, इसकी प्रयोगशाला जाँच।","sw.g7a":"बोर्ड पर {x} आयनों ({hd}) के घोल में {h} मिलाई जाती है, और {m} g सोडियम {x} को सिल्वर नाइट्रेट से जाँचा जाता है।","sw.g7b":"<b>हैलोजन</b> (वर्ग 7) इलेक्ट्रॉन पकड़ते हैं। स्तंभ में ऊपर वाला ज़्यादा ज़ोर से पकड़ता है, इसलिए वह नीचे वाले हैलाइड आयन से इलेक्ट्रॉन छीनकर उसे बाहर कर सकता है: यही <b>विस्थापन</b> है।","sw.dispO":"{hc} {h2} से ऊपर है, इसलिए वह जीतती है: {x} {h2} में बदल जाता है और नली नारंगी हो जाती है।","sw.dispB":"{hc} {h2} से ऊपर है, इसलिए वह जीतती है: {x} {h2} में बदल जाता है और नली भूरी हो जाती है।","sw.same":"दोनों तरफ़ एक ही तत्व है, इसलिए अदला-बदली को कुछ नहीं: <b>कोई अभिक्रिया नहीं</b>।","sw.weak":"{hc} {h2} से नीचे है, इसलिए वह इलेक्ट्रॉन छीनने के लिए बहुत कमज़ोर है: <b>कोई अभिक्रिया नहीं</b>, नली फीकी रहती है।","sw.ppt":"सिल्वर नाइट्रेट <b>{col}</b> अवक्षेप (द्रव में दिखने वाला ठोस) बनाता है। {mg} mg ÷ {a} mg प्रति mmol ≈ {mm} mmol, और हर mmol से {b} mg सिल्वर {x} बनता है: {mm} × {b} ≈ {mga} mg = <b>{g} g</b> ठोस।","sw.g7try":"केवल शिक्षक का प्रदर्शन या अनुकरण। करके देखो: हैलाइड आयन बदलो और दाईं नली में ठोस का रंग देखो।","sw.own_flare":"फ़्लेयर चौंधियाने वाली सफ़ेद रोशनी के लिए मैग्नीशियम जलाते हैं।","sw.own_acid":"गंधक वाला ईंधन जलाने से सल्फ़र डाइऑक्साइड निकलती है, जो अम्ल वर्षा का कारण है।","sw.p3a":"बोर्ड पर {m} g {e} ऑक्सीजन में जलकर अपना <b>ऑक्साइड</b> ({ox}) बनाता है।","sw.p3b":"ऑक्साइड वह तत्व है जो ऑक्सीजन से जुड़ा हो। आवर्त 3 (आवर्त सारणी की एक पंक्ति) में बाईं ओर के धातु ऑक्साइड पानी को <b>क्षारीय</b> ({phu} 7 से ऊपर) बनाते हैं; दाईं ओर के अधातु ऑक्साइड उसे <b>अम्लीय</b> ({phu} 7 से नीचे) बनाते हैं।","sw.p3c1":"परमाणु गिनो: {mg} mg ÷ {a} mg प्रति mmol ≈ {mm} mmol। {ox} की एक इकाई में {e} के {k} परमाणु लगते हैं और {ox} का हर mmol {b} mg का है: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ऑक्साइड। अतिरिक्त द्रव्यमान वह ऑक्सीजन है जो उसने हवा से ली।","sw.p3cN":"परमाणु गिनो: {mg} mg ÷ {a} mg प्रति mmol ≈ {mm} mmol। {ox} की एक इकाई में {e} के {k} परमाणु लगते हैं और {ox} का हर mmol {b} mg का है: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ऑक्साइड। अतिरिक्त द्रव्यमान वह ऑक्सीजन है जो उसने हवा से ली।","sw.insol":"{ox} पानी में नहीं घुलता, इसलिए वह {phu} नहीं बदलता।","sw.amph":"यह <b>उभयधर्मी</b> है: यह अम्लों और क्षारकों दोनों से अभिक्रिया करता है।","sw.stillAcid":"फिर भी यह अम्लीय है: यह क्षारकों से अभिक्रिया करता है।","sw.ph":"पानी में {ox} लगभग {ph} {phu} देता है: <b>{chr}</b>।","sw.caustic":"यह बहुत दाहक है (त्वचा जलाता है)।","sw.strong":"यह बहुत प्रबल अम्ल है।","sw.p3try":"केवल शिक्षक का प्रदर्शन (इनमें से कुछ तेज़ी से जलते हैं या ज़हरीली गैस बनाते हैं)। करके देखो: आवर्त 3 का दूसरा तत्व चुनो और उसका {phu} रंग वाला खाना और सुनहरी गलनांक पट्टी देखो।",
  "name":"वर्ग और आवर्त रसायन: वर्ग 2, हैलोजन और आवर्त 3 के ऑक्साइड",
  "fsub":"वर्ग 2: M + 2H₂O → M(OH)₂ + H₂, वर्ग में नीचे अभिक्रियाशीलता बढ़ती है, M(OH)₂ अधिक और MSO₄ कम विलेय; वर्ग 17 (7): नीचे ऑक्सीकारक क्षमता घटती है, X₂ + 2Y⁻ → 2X⁻ + Y₂ यदि X, Y से ऊपर हो, Ag⁺ + X⁻ → AgX(s); आवर्त 3 के ऑक्साइड: क्षारीय (Na, Mg) → उभयधर्मी (Al) → अम्लीय (Si, P, S)",
  "idea":"एक वर्ग के तत्वों के बाहरी इलेक्ट्रॉन समान होते हैं, इसलिए उनकी अभिक्रियाएँ मिलती हैं और प्रवृत्तियाँ परमाणु आकार पर चलती हैं। वर्ग 2 में नीचे परमाणु बड़े होते हैं, बाहरी इलेक्ट्रॉन आसानी से निकलते हैं और धातुएँ जल से तेज़ी से अभिक्रिया करती हैं। हैलोजन में नीचे इलेक्ट्रॉन ग्रहण करना कठिन होता है, इसलिए ऊपर का हैलोजन नीचे के हैलाइड को विस्थापित करता है। आवर्त 3 में ऑक्साइड आयनिक और क्षारीय से सहसंयोजक और अम्लीय होते जाते हैं। यहाँ अभिक्रियाएँ केवल शिक्षक प्रदर्शन या अनुकरण हैं, घर पर कभी न मिलाएँ।",
  "p.md":"क्या दिखाएँ","p.m":"द्रव्यमान m","p.e2":"वर्ग 2 की धातु","p.hx":"मिलाया गया हैलोजन","p.hd":"हैलाइड आयन","p.e3":"आवर्त 3 का तत्व",
  "ex.water":"🧪 कैल्शियम और जल (शिक्षक प्रदर्शन)","ex.barium":"🏥 बेरियम मील: अविलेय बेरियम सल्फ़ेट","ex.pool":"🏊 जल शोधन में क्लोरीन: विस्थापन","ex.test":"🔬 हैलाइडों का सिल्वर नाइट्रेट परीक्षण (अनुकरण)","ex.flare":"🎆 मैग्नीशियम फ़्लेयर: क्षारीय ऑक्साइड","ex.acid":"🌧️ सल्फ़र डाइऑक्साइड: अम्लीय ऑक्साइड",
  "mode.g2":"वर्ग 2","mode.g7":"हैलोजन","mode.p3":"आवर्त 3 के ऑक्साइड",
  "v.r":"परमाणु त्रिज्या","v.ie":"प्रथम आयनन ऊर्जा","v.mp":"गलनांक","v.oh":"हाइड्रॉक्साइड की विलेयता","v.so4":"सल्फ़ेट की विलेयता","v.vH":"बनी हाइड्रोजन (कमरे की दशा)",
  "v.chi":"विद्युत ऋणात्मकता","v.bp":"क्वथनांक","v.disp":"विस्थापन?","v.ppt":"सिल्वर हैलाइड अवक्षेप","v.nh3":"अमोनिया परीक्षण","v.mAg":"अवक्षेप का द्रव्यमान",
  "v.ox":"ऑक्साइड","v.str":"संरचना","v.mpo":"ऑक्साइड का गलनांक","v.ph":"जल में pH","v.chr":"प्रकृति","v.mOx":"ऑक्साइड का द्रव्यमान",
  "yes":"हाँ","no":"नहीं",
  "ppt.cl":"सफ़ेद","ppt.br":"मलाईदार","ppt.i":"पीला","nh3.cl":"तनु अमोनिया में घुलता है","nh3.br":"सांद्र अमोनिया में घुलता है","nh3.i":"सांद्र अमोनिया में भी अविलेय",
  "str.ion":"विशाल आयनिक","str.cov":"विशाल सहसंयोजक","str.mol":"सरल आण्विक","chr.base":"क्षारीय","chr.amph":"उभयधर्मी","chr.acid":"अम्लीय","insol":"अविलेय",
  "g21":"{e} (त्रिज्या {r} pm, प्रथम आयनन ऊर्जा {ie} kJ/mol) जल से अभिक्रिया कर {e}(OH)₂ और हाइड्रोजन बनाता है; {m} g से लगभग {v} cm³ हाइड्रोजन।",
  "g22":"वर्ग में नीचे परमाणु बड़े और अधिक परिरक्षित होते हैं, इसलिए बाहरी इलेक्ट्रॉन आसानी से निकलते हैं: अभिक्रियाशीलता बढ़ती है और गलनांक प्रायः घटता है।",
  "g71":"{x} और {y}: {d}। हैलोजन की विद्युत ऋणात्मकता {chi}; सिल्वर नाइट्रेट से {y} {ppt} अवक्षेप देता है ({nh3})।",
  "g72":"हैलोजन वर्ग में नीचे परमाणु बड़े होते हैं, इसलिए हैलोजन दुर्बल ऑक्सीकारक और हैलाइड आयन प्रबल अपचायक होते हैं।",
  "p31":"{e} जलकर {ox} बनाता है, {str} संरचना वाला ऑक्साइड जो {mp} °C पर पिघलता है; जल में यह {chr} है ({ph})। {m} g {e} से {mo} g ऑक्साइड।",
  "p32":"आवर्त 3 में बंधन आयनिक (Na₂O, MgO) से विशाल सहसंयोजक (SiO₂) और सरल आण्विक (P₄O₁₀, SO₂) होता है; ऑक्साइड क्षारीय से अम्लीय होते हैं, बीच में उभयधर्मी Al₂O₃।",
  "ask.g2":"पूछिए: घुलनशील बेरियम यौगिक विषैले हैं, फिर भी एक्स-किरण के लिए बेरियम सल्फ़ेट निगलना सुरक्षित क्यों है?",
  "ask.g7":"पूछिए: ब्रोमीन जल आयोडाइड को विस्थापित करता है पर क्लोराइड को क्यों नहीं?",
  "ask.p3":"पूछिए: Al₂O₃ अम्ल और क्षार दोनों से अभिक्रिया करता है। उभयधर्मी का क्या अर्थ है, और SiO₂ जल में क्यों नहीं घुलता?",
  "x.water":"कैल्शियम जल में लगातार बुदबुदाता है और जल दूधिया हो जाता है: कैल्शियम हाइड्रॉक्साइड (चूने का पानी) अल्प विलेय है। मैग्नीशियम को भाप चाहिए; बेरियम तेज़ी से अभिक्रिया करता है।",
  "x.barium":"बेरियम सल्फ़ेट इतना अविलेय है कि आँत से गुज़रकर एक्स-किरण पर उसे दिखाता है (बेरियम मील)। अम्लीकृत बेरियम क्लोराइड सल्फ़ेट आयन का प्रयोगशाला परीक्षण है।",
  "x.pool":"क्लोरीन पेयजल और तरणताल में सूक्ष्मजीव मारती है। प्रबल ऑक्सीकारक होने से क्लोरीन जल ब्रोमाइड विलयन को नारंगी कर देता है (ब्रोमीन बनता है)।",
  "x.test":"तनु नाइट्रिक अम्ल, फिर सिल्वर नाइट्रेट मिलाएँ: सफ़ेद AgCl, मलाईदार AgBr, पीला AgI। अमोनिया विलयन उन्हें अलग पहचानता है। यह शिक्षक करते हैं या अनुकरण से।",
  "x.flare":"मैग्नीशियम चकाचौंध सफ़ेद ज्वाला से जलकर सफ़ेद MgO देता है, जो क्षारीय विलयन (pH लगभग 9) बनाता है: फ़्लेयर में और पहले कैमरा फ़्लैश में उपयोग।",
  "x.acid":"सल्फ़र वाले ईंधन जलाने से SO₂ निकलती है, जो वर्षा में घुलकर उसे अम्लीय बनाती है (अम्ल वर्षा)। बिजलीघरों में कैल्शियम ऑक्साइड या कार्बोनेट इसे हटाते हैं।",
  "safe":"सुरक्षा: ये अभिक्रियाएँ शिक्षक प्रदर्शन या अनुकरण के रूप में दिखाई जाती हैं; घर पर कभी रसायन न मिलाएँ।",
  "q1g2":"बोर्ड पर: {m} g {e} जल से पूर्ण अभिक्रिया करता है। समीकरण लिखिए और कमरे की दशा में हाइड्रोजन का आयतन ज्ञात कीजिए (24 dm³ प्रति मोल)।",
  "q1g7":"बोर्ड पर: {y} वाले {m} g सोडियम हैलाइड के विलयन में अधिक सिल्वर नाइट्रेट मिलाया जाता है। अवक्षेप का रंग और द्रव्यमान क्या है?",
  "q1p3":"बोर्ड पर: {m} g {e} ऑक्सीजन में पूर्ण जलता है। ऑक्साइड का नाम, द्रव्यमान बताइए और कहिए कि वह अम्लीय, क्षारीय या उभयधर्मी है।",
  "q2":"{a} और {b} में किसकी प्रथम आयनन ऊर्जा अधिक है? समझाइए।",
  "q3":"क्या {x}, {y} वाले विलयन से अभिक्रिया करेगा? यदि हाँ, तो आयनिक समीकरण लिखिए।",
  "q4":"एक हैलाइड विलयन को अम्लीकृत कर सिल्वर नाइट्रेट मिलाया जाता है: {ppt} अवक्षेप बनता है जो {nh3}। कौन-सा हैलाइड आयन है?",
  "q5":"{ox} की जल से अभिक्रिया का समीकरण लिखिए और लगभग pH बताइए।",
  "q6.acid":"हाइड्रोक्लोरिक अम्ल के साथ Al₂O₃ को क्षार की तरह कार्य करते दिखाने वाला समीकरण लिखिए।",
  "q6.base":"सोडियम हाइड्रॉक्साइड विलयन के साथ Al₂O₃ को अम्ल की तरह कार्य करते दिखाने वाला समीकरण लिखिए।",
  "s2":"वर्ग में नीचे: बड़ा परमाणु, अधिक परिरक्षण → बाहरी इलेक्ट्रॉन निकालना आसान","s3.yes":"{x} वर्ग में {y} से ऊपर → प्रबल ऑक्सीकारक → विस्थापित करता है","s3.no":"{x}, {y} के हैलोजन से नीचे → दुर्बल ऑक्सीकारक → अभिक्रिया नहीं","s4":"रंग और अमोनिया परीक्षण मेल खाते हैं","s6":"उभयधर्मी: अम्ल और क्षार दोनों से अभिक्रिया",
  "c.demo":"शिक्षक प्रदर्शन / अनुकरण","c.down":"वर्ग में नीचे","c.across":"आवर्त में आगे","c.agno3":"+ AgNO₃","c.nh3":"+ NH₃(aq)","c.halide":"हैलाइड विलयन","c.noreact":"अभिक्रिया नहीं","c.react":"अभिक्रिया","c.oxide":"ऑक्साइड",
  "c.sg2":"वर्ग 2 में नीचे: बड़े परमाणु → जल से तेज़ अभिक्रिया","c.sg7":"हैलोजन में नीचे: दुर्बल ऑक्सीकारक; Ag⁺ से हैलाइड की पहचान","c.sp3":"आवर्त 3 के ऑक्साइड: क्षारीय → उभयधर्मी → अम्लीय"
 },
 te:{
   "sw.nm_Mg":"మెగ్నీషియం","sw.nm_Ca":"కాల్షియం","sw.nm_Sr":"స్ట్రాన్షియం","sw.nm_Ba":"బేరియం","sw.nm_Na":"సోడియం","sw.nm_Al":"అల్యూమినియం","sw.nm_Si":"సిలికాన్","sw.nm_P":"ఫాస్ఫరస్","sw.nm_S":"గంధకం","sw.hn_cl":"క్లోరిన్","sw.hn_br":"బ్రోమిన్","sw.hn_i":"అయోడిన్","sw.hC_cl":"క్లోరిన్","sw.hC_br":"బ్రోమిన్","sw.hC_i":"అయోడిన్","sw.xn_cl":"క్లోరైడ్","sw.xn_br":"బ్రోమైడ్","sw.xn_i":"అయోడైడ్","sw.own_barium":"బేరియం మీల్: పేగులు ఎక్స్-రేలో కనిపించేలా రోగి బేరియం సల్ఫేట్ మింగుతాడు.","sw.own_water":"గ్రూపు 2 లోహాలు, నీటితో ఉపాధ్యాయుడి ప్రదర్శన.","sw.g2a":"బోర్డుపై {m} g (గ్రాములు) {e} నీటిలో పడుతుంది.","sw.g2b":"<b>గ్రూపు 2</b> ఆవర్తన పట్టికలో ఒక నిలువు వరుస, కాబట్టి దాని లోహాలు ఒకే విధంగా చర్య జరుపుతాయి: లోహం + నీరు → హైడ్రాక్సైడ్ + <b>హైడ్రోజన్</b> వాయువు. వరుసలో కిందకు వెళ్లే కొద్దీ పరమాణువులు పెద్దవి, బాహ్య ఎలక్ట్రాన్లను సులువుగా కోల్పోతాయి, వేగంగా చర్య జరుపుతాయి.","sw.g2c":"పరమాణువులు లెక్కించు: {mg} mg ÷ ఒక్కో mmol కు {a} mg ≈ <b>{mm} mmol</b> (మిల్లీమోల్‌లు: mmol అంటే పరమాణువుల స్థిర, భారీ పొట్లం).","sw.g2d":"లోహంలోని ప్రతి పరమాణువు ఒక హైడ్రోజన్ అణువును ఇస్తుంది, గది ఉష్ణోగ్రత వద్ద 1 mmol వాయువు 24 cm³ నింపుతుంది: {mm} × 24 ≈ <b>{v} cm³</b> హైడ్రోజన్.","sw.g2mg":"కానీ మెగ్నీషియం చల్లని నీటితో దాదాపు చర్య జరపదు (దానికి ఆవిరి కావాలి), కాబట్టి బుడగలు చాలా నెమ్మదిగా వస్తాయి.","sw.baYes":"బేరియం సల్ఫేట్ దాదాపు కరగదు (ఒక లీటరు నీటిలో సుమారు 2 mg మాత్రమే), కాబట్టి అది శరీరం గుండా బయటికి వెళ్లిపోతుంది. కరిగే ఇతర బేరియం సమ్మేళనాలు విషపూరితం: బేరియం మీల్‌ను ఆసుపత్రి మాత్రమే ఇస్తుంది.","sw.baNo":"గ్రూపులో కిందకు వెళ్లే కొద్దీ సల్ఫేట్‌లు తక్కువగా కరుగుతాయి: బేరియం సల్ఫేట్ దాదాపు అస్సలు కరగదు, అందుకే అది బేరియం మీల్‌కు సురక్షితం (ఆసుపత్రిలో మాత్రమే ఇస్తారు).","sw.g2try":"ఉపాధ్యాయుడి ప్రదర్శన మాత్రమే. ప్రయత్నించు: గ్రూపు 2 లో వేరే లోహం ఎంచుకుని, బీకరులో బుడగలు వేగమవడం లేదా నెమ్మదించడం చూడు.","sw.own_pool":"క్లోరిన్ ఈతకొలను, కుళాయి నీటిని శుభ్రంగా ఉంచుతుంది.","sw.own_test":"ద్రావణంలో ఏ హాలైడ్ ఉందో తెలుసుకునే ప్రయోగశాల పరీక్ష.","sw.g7a":"బోర్డుపై {x} అయాన్‌ల ({hd}) ద్రావణంలో {h} కలుపుతారు, {m} g సోడియం {x} లవణాన్ని సిల్వర్ నైట్రేట్‌తో పరీక్షిస్తారు.","sw.g7b":"<b>హాలోజన్‌లు</b> (గ్రూపు 7) ఎలక్ట్రాన్లను పట్టుకుంటాయి. వరుసలో పైన ఉన్నది ఎక్కువ బలంగా పట్టుకుంటుంది, కాబట్టి కింద ఉన్న హాలైడ్ అయాన్ నుంచి ఎలక్ట్రాన్‌ను లాక్కుని దాన్ని బయటకు నెట్టగలదు: అదే <b>స్థానభ్రంశం</b>.","sw.dispO":"{hc} {h2} కంటే పైన ఉంది, కాబట్టి అది గెలుస్తుంది: {x} మారి {h2} అవుతుంది, నాళిక నారింజ రంగుకు మారుతుంది.","sw.dispB":"{hc} {h2} కంటే పైన ఉంది, కాబట్టి అది గెలుస్తుంది: {x} మారి {h2} అవుతుంది, నాళిక గోధుమ రంగుకు మారుతుంది.","sw.same":"రెండు వైపులా ఒకే మూలకం, కాబట్టి మార్చుకోవడానికి ఏమీ లేదు: <b>చర్య లేదు</b>.","sw.weak":"{hc} {h2} కంటే కింద ఉంది, కాబట్టి ఎలక్ట్రాన్‌ను లాక్కోవడానికి అది చాలా బలహీనం: <b>చర్య లేదు</b>, నాళిక లేత రంగులోనే ఉంటుంది.","sw.ppt":"సిల్వర్ నైట్రేట్ <b>{col}</b> రంగు అవక్షేపాన్ని (ద్రవంలో కనిపించే ఘనపదార్థం) ఏర్పరుస్తుంది. {mg} mg ÷ ఒక్కో mmol కు {a} mg ≈ {mm} mmol, ప్రతి mmol నుంచి {b} mg సిల్వర్ {x} వస్తుంది: {mm} × {b} ≈ {mga} mg = <b>{g} g</b> ఘనపదార్థం.","sw.g7try":"ఉపాధ్యాయుడి ప్రదర్శన లేదా అనుకరణ మాత్రమే. ప్రయత్నించు: హాలైడ్ అయాన్ మార్చి, కుడివైపు నాళికలో ఘనపదార్థం రంగు చూడు.","sw.own_flare":"ఫ్లేర్‌లు కళ్లు మిరుమిట్లు గొలిపే తెల్లని కాంతి కోసం మెగ్నీషియంను మండిస్తాయి.","sw.own_acid":"గంధకం ఉన్న ఇంధనాన్ని మండిస్తే సల్ఫర్ డయాక్సైడ్ వెలువడుతుంది, అది ఆమ్ల వర్షానికి కారణం.","sw.p3a":"బోర్డుపై {m} g {e} ఆక్సిజన్‌లో మండుతుంది, దాని <b>ఆక్సైడ్</b> ({ox}) ఏర్పడుతుంది.","sw.p3b":"ఆక్సైడ్ అంటే ఆక్సిజన్‌తో కలిసిన మూలకం. ఆవర్తనం 3 (ఆవర్తన పట్టికలో ఒక అడ్డు వరుస) లో ఎడమవైపు లోహ ఆక్సైడ్‌లు నీటిని <b>క్షార</b> స్వభావంగా ({phu} 7 కంటే ఎక్కువ) చేస్తాయి; కుడివైపు అలోహ ఆక్సైడ్‌లు దాన్ని <b>ఆమ్ల</b> స్వభావంగా ({phu} 7 కంటే తక్కువ) చేస్తాయి.","sw.p3c1":"పరమాణువులు లెక్కించు: {mg} mg ÷ ఒక్కో mmol కు {a} mg ≈ {mm} mmol. ఒక {ox} యూనిట్‌కు {e} పరమాణువులు {k} కావాలి, {ox} ప్రతి mmol బరువు {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ఆక్సైడ్. అదనపు ద్రవ్యరాశి అది గాలి నుంచి తీసుకున్న ఆక్సిజన్.","sw.p3cN":"పరమాణువులు లెక్కించు: {mg} mg ÷ ఒక్కో mmol కు {a} mg ≈ {mm} mmol. ఒక {ox} యూనిట్‌కు {e} పరమాణువులు {k} కావాలి, {ox} ప్రతి mmol బరువు {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ఆక్సైడ్. అదనపు ద్రవ్యరాశి అది గాలి నుంచి తీసుకున్న ఆక్సిజన్.","sw.insol":"{ox} నీటిలో కరగదు, కాబట్టి అది {phu} విలువను మార్చదు.","sw.amph":"ఇది <b>ద్విస్వభావ</b> ఆక్సైడ్: ఆమ్లాలు, క్షారాలు రెండింటితోనూ చర్య జరుపుతుంది.","sw.stillAcid":"అయినా ఇది ఆమ్ల స్వభావం కలది: క్షారాలతో చర్య జరుపుతుంది.","sw.ph":"నీటిలో {ox} సుమారు {ph} {phu} ఇస్తుంది: <b>{chr}</b>.","sw.caustic":"అది తీవ్రంగా దహించేది (చర్మాన్ని కాలుస్తుంది).","sw.strong":"అది చాలా బలమైన ఆమ్లం.","sw.p3try":"ఉపాధ్యాయుడి ప్రదర్శన మాత్రమే (వీటిలో కొన్ని తీవ్రంగా మండుతాయి లేదా విష వాయువు ఇస్తాయి). ప్రయత్నించు: ఆవర్తనం 3 లో వేరే మూలకం ఎంచుకుని, దాని {phu} రంగు పెట్టె, బంగారు రంగు ద్రవీభవన స్థానం పట్టీ చూడు.",
  "name":"సమూహ, ఆవర్తన రసాయనశాస్త్రం: గ్రూపు 2, హాలోజన్‌లు, ఆవర్తనం 3 ఆక్సైడ్‌లు",
  "fsub":"గ్రూపు 2: M + 2H₂O → M(OH)₂ + H₂, గ్రూపులో కిందకు చర్యాశీలత పెరుగుతుంది, M(OH)₂ ఎక్కువ, MSO₄ తక్కువ ద్రావణీయం; గ్రూపు 17 (7): కిందకు ఆక్సీకరణ సామర్థ్యం తగ్గుతుంది, X పైన ఉంటే X₂ + 2Y⁻ → 2X⁻ + Y₂, Ag⁺ + X⁻ → AgX(s); ఆవర్తనం 3 ఆక్సైడ్‌లు: క్షార (Na, Mg) → ద్విస్వభావ (Al) → ఆమ్ల (Si, P, S)",
  "idea":"ఒకే గ్రూపు మూలకాలకు బాహ్య ఎలక్ట్రాన్లు ఒకటే, కాబట్టి వాటి చర్యలు పోలుతాయి, ధోరణులు పరమాణు పరిమాణాన్ని అనుసరిస్తాయి. గ్రూపు 2 లో కిందకు పరమాణువులు పెద్దవవుతాయి, బాహ్య ఎలక్ట్రాన్లు సులభంగా పోతాయి, లోహాలు నీటితో వేగంగా చర్య జరుపుతాయి. హాలోజన్‌లలో కిందకు ఎలక్ట్రాన్లు పొందడం కష్టం, కాబట్టి పై హాలోజన్ కింది హాలైడ్‌ను స్థానభ్రంశం చేస్తుంది. ఆవర్తనం 3 లో ఆక్సైడ్‌లు అయానిక, క్షార స్వభావం నుండి సమయోజనీయ, ఆమ్ల స్వభావానికి మారతాయి. ఇక్కడ చర్యలు ఉపాధ్యాయుల ప్రదర్శన లేదా అనుకరణ మాత్రమే, ఇంట్లో ఎప్పుడూ కలపవద్దు.",
  "p.md":"ఏమి చూపాలి","p.m":"ద్రవ్యరాశి m","p.e2":"గ్రూపు 2 లోహం","p.hx":"కలిపిన హాలోజన్","p.hd":"హాలైడ్ అయాన్","p.e3":"ఆవర్తనం 3 మూలకం",
  "ex.water":"🧪 కాల్షియం, నీరు (ఉపాధ్యాయ ప్రదర్శన)","ex.barium":"🏥 బేరియం మీల్: అద్రావణీయ బేరియం సల్ఫేట్","ex.pool":"🏊 నీటి శుద్ధిలో క్లోరిన్: స్థానభ్రంశం","ex.test":"🔬 హాలైడ్‌లకు సిల్వర్ నైట్రేట్ పరీక్ష (అనుకరణ)","ex.flare":"🎆 మెగ్నీషియం ఫ్లేర్: క్షార ఆక్సైడ్","ex.acid":"🌧️ సల్ఫర్ డయాక్సైడ్: ఆమ్ల ఆక్సైడ్",
  "mode.g2":"గ్రూపు 2","mode.g7":"హాలోజన్‌లు","mode.p3":"ఆవర్తనం 3 ఆక్సైడ్‌లు",
  "v.r":"పరమాణు వ్యాసార్ధం","v.ie":"ప్రథమ అయనీకరణ శక్తి","v.mp":"ద్రవీభవన స్థానం","v.oh":"హైడ్రాక్సైడ్ ద్రావణీయత","v.so4":"సల్ఫేట్ ద్రావణీయత","v.vH":"ఏర్పడిన హైడ్రోజన్ (గది పరిస్థితులు)",
  "v.chi":"విద్యుదృణాత్మకత","v.bp":"బాష్పీభవన స్థానం","v.disp":"స్థానభ్రంశం?","v.ppt":"సిల్వర్ హాలైడ్ అవక్షేపం","v.nh3":"అమ్మోనియా పరీక్ష","v.mAg":"అవక్షేపం ద్రవ్యరాశి",
  "v.ox":"ఆక్సైడ్","v.str":"నిర్మాణం","v.mpo":"ఆక్సైడ్ ద్రవీభవన స్థానం","v.ph":"నీటిలో pH","v.chr":"స్వభావం","v.mOx":"ఆక్సైడ్ ద్రవ్యరాశి",
  "yes":"అవును","no":"కాదు",
  "ppt.cl":"తెలుపు","ppt.br":"మీగడ రంగు","ppt.i":"పసుపు","nh3.cl":"విలీన అమ్మోనియాలో కరుగుతుంది","nh3.br":"గాఢ అమ్మోనియాలో కరుగుతుంది","nh3.i":"గాఢ అమ్మోనియాలో కూడా కరగదు",
  "str.ion":"బృహత్ అయానిక","str.cov":"బృహత్ సమయోజనీయ","str.mol":"సరళ అణు","chr.base":"క్షార","chr.amph":"ద్విస్వభావ","chr.acid":"ఆమ్ల","insol":"అద్రావణీయం",
  "g21":"{e} (వ్యాసార్ధం {r} pm, ప్రథమ అయనీకరణ శక్తి {ie} kJ/mol) నీటితో చర్య జరిపి {e}(OH)₂, హైడ్రోజన్ ఏర్పరుస్తుంది; {m} g నుండి సుమారు {v} cm³ హైడ్రోజన్.",
  "g22":"గ్రూపులో కిందకు పరమాణువులు పెద్దవి, ఎక్కువ కవచితం, కాబట్టి బాహ్య ఎలక్ట్రాన్ సులభంగా పోతుంది: చర్యాశీలత పెరుగుతుంది, ద్రవీభవన స్థానం సాధారణంగా తగ్గుతుంది.",
  "g71":"{x}, {y}: {d}. హాలోజన్ విద్యుదృణాత్మకత {chi}; సిల్వర్ నైట్రేట్‌తో {y} {ppt} అవక్షేపం ఇస్తుంది ({nh3}).",
  "g72":"హాలోజన్‌లలో కిందకు పరమాణువులు పెద్దవి, కాబట్టి హాలోజన్‌లు బలహీన ఆక్సీకరణులు, హాలైడ్ అయాన్లు బలమైన క్షయకరణులు.",
  "p31":"{e} మండి {ox} ఏర్పరుస్తుంది, {str} నిర్మాణ ఆక్సైడ్, {mp} °C వద్ద కరుగుతుంది; నీటిలో {chr} ({ph}). {m} g {e} నుండి {mo} g ఆక్సైడ్.",
  "p32":"ఆవర్తనం 3 లో బంధం అయానిక (Na₂O, MgO) నుండి బృహత్ సమయోజనీయ (SiO₂), సరళ అణు (P₄O₁₀, SO₂) కు మారుతుంది; ఆక్సైడ్‌లు క్షార నుండి ఆమ్లానికి, మధ్యలో ద్విస్వభావ Al₂O₃.",
  "ask.g2":"అడగండి: ద్రావణీయ బేరియం సమ్మేళనాలు విషపూరితం అయినా ఎక్స్-కిరణం కోసం బేరియం సల్ఫేట్ మింగడం ఎందుకు సురక్షితం?",
  "ask.g7":"అడగండి: బ్రోమిన్ నీరు అయోడైడ్‌ను స్థానభ్రంశం చేస్తుంది కానీ క్లోరైడ్‌ను ఎందుకు చేయదు?",
  "ask.p3":"అడగండి: Al₂O₃ ఆమ్లాలు, క్షారాలు రెండింటితో చర్య జరుపుతుంది. ద్విస్వభావం అంటే ఏమిటి, SiO₂ నీటిలో ఎందుకు కరగదు?",
  "x.water":"కాల్షియం నీటిలో స్థిరంగా బుడగలు వస్తుంది, నీరు మసకబారుతుంది: కాల్షియం హైడ్రాక్సైడ్ (సున్నపు నీరు) కొద్దిగా మాత్రమే ద్రావణీయం. మెగ్నీషియంకు ఆవిరి కావాలి; బేరియం వేగంగా చర్య జరుపుతుంది.",
  "x.barium":"బేరియం సల్ఫేట్ చాలా అద్రావణీయం కాబట్టి ప్రేగుల గుండా వెళ్లి ఎక్స్-కిరణంలో వాటిని చూపుతుంది (బేరియం మీల్). ఆమ్లీకృత బేరియం క్లోరైడ్ సల్ఫేట్ అయాన్ ప్రయోగశాల పరీక్ష.",
  "x.pool":"క్లోరిన్ తాగునీటిలో, ఈత కొలనుల్లో సూక్ష్మజీవులను చంపుతుంది. బలమైన ఆక్సీకరణి కావడంతో క్లోరిన్ నీరు బ్రోమైడ్ ద్రావణాన్ని నారింజ రంగుకు మారుస్తుంది (బ్రోమిన్ ఏర్పడుతుంది).",
  "x.test":"విలీన నైట్రిక్ ఆమ్లం, తర్వాత సిల్వర్ నైట్రేట్ కలపండి: తెల్లని AgCl, మీగడ రంగు AgBr, పసుపు AgI. అమ్మోనియా ద్రావణం వాటిని వేరు చేస్తుంది. ఉపాధ్యాయులు చేస్తారు లేదా అనుకరణ.",
  "x.flare":"మెగ్నీషియం మిరుమిట్లు గొలిపే తెల్లని మంటతో మండి తెల్లని MgO ఇస్తుంది, అది క్షార ద్రావణం (pH సుమారు 9) చేస్తుంది: ఫ్లేర్‌లలో, ఒకప్పుడు కెమెరా ఫ్లాష్‌లో వాడేవారు.",
  "x.acid":"సల్ఫర్ ఉన్న ఇంధనాలను మండిస్తే SO₂ విడుదలై వర్షంలో కరిగి ఆమ్లంగా మారుస్తుంది (ఆమ్ల వర్షం). విద్యుత్ కేంద్రాల్లో కాల్షియం ఆక్సైడ్ లేదా కార్బొనేట్ దాన్ని తొలగిస్తాయి.",
  "safe":"భద్రత: ఈ చర్యలు ఉపాధ్యాయ ప్రదర్శనగా లేదా అనుకరణగా చూపబడతాయి; ఇంట్లో ఎప్పుడూ రసాయనాలను కలపవద్దు.",
  "q1g2":"బోర్డుపై: {m} g {e} నీటితో పూర్తిగా చర్య జరుపుతుంది. సమీకరణం రాసి గది పరిస్థితుల్లో హైడ్రోజన్ ఘనపరిమాణం కనుగొనండి (మోల్‌కు 24 dm³).",
  "q1g7":"బోర్డుపై: {y} ఉన్న {m} g సోడియం హాలైడ్ ద్రావణానికి అధిక సిల్వర్ నైట్రేట్ కలుపుతారు. అవక్షేపం రంగు, ద్రవ్యరాశి ఎంత?",
  "q1p3":"బోర్డుపై: {m} g {e} ఆక్సిజన్‌లో పూర్తిగా మండుతుంది. ఆక్సైడ్ పేరు, ద్రవ్యరాశి చెప్పి అది ఆమ్ల, క్షార లేదా ద్విస్వభావమా చెప్పండి.",
  "q2":"{a}, {b} లలో దేనికి ప్రథమ అయనీకరణ శక్తి ఎక్కువ? వివరించండి.",
  "q3":"{x} ను {y} ఉన్న ద్రావణంతో కలిపితే చర్య జరుగుతుందా? అయితే అయానిక సమీకరణం రాయండి.",
  "q4":"హాలైడ్ ద్రావణాన్ని ఆమ్లీకరించి సిల్వర్ నైట్రేట్ కలిపితే {ppt} అవక్షేపం ఏర్పడి {nh3}. ఏ హాలైడ్ అయాన్ ఉంది?",
  "q5":"{ox} నీటితో చర్య సమీకరణం రాసి సుమారు pH చెప్పండి.",
  "q6.acid":"హైడ్రోక్లోరిక్ ఆమ్లంతో Al₂O₃ క్షారంలా పనిచేసే సమీకరణం రాయండి.",
  "q6.base":"సోడియం హైడ్రాక్సైడ్ ద్రావణంతో Al₂O₃ ఆమ్లంలా పనిచేసే సమీకరణం రాయండి.",
  "s2":"గ్రూపులో కిందకు: పెద్ద పరమాణువు, ఎక్కువ కవచం → బాహ్య ఎలక్ట్రాన్ తీయడం సులభం","s3.yes":"{x} గ్రూపులో {y} కంటే పైన → బలమైన ఆక్సీకరణి → స్థానభ్రంశం చేస్తుంది","s3.no":"{x}, {y} హాలోజన్ కంటే కింద → బలహీన ఆక్సీకరణి → చర్య లేదు","s4":"రంగు, అమ్మోనియా పరీక్ష సరిపోతాయి","s6":"ద్విస్వభావం: ఆమ్లాలు, క్షారాలు రెండింటితో చర్య",
  "c.demo":"ఉపాధ్యాయ ప్రదర్శన / అనుకరణ","c.down":"గ్రూపులో కిందకు","c.across":"ఆవర్తనంలో ముందుకు","c.agno3":"+ AgNO₃","c.nh3":"+ NH₃(aq)","c.halide":"హాలైడ్ ద్రావణం","c.noreact":"చర్య లేదు","c.react":"చర్య","c.oxide":"ఆక్సైడ్",
  "c.sg2":"గ్రూపు 2 లో కిందకు: పెద్ద పరమాణువులు → నీటితో వేగమైన చర్య","c.sg7":"హాలోజన్‌లలో కిందకు: బలహీన ఆక్సీకరణులు; Ag⁺ తో హాలైడ్‌ల గుర్తింపు","c.sp3":"ఆవర్తనం 3 ఆక్సైడ్‌లు: క్షార → ద్విస్వభావ → ఆమ్ల"
 },
 ta:{
   "sw.nm_Mg":"மெக்னீசியம்","sw.nm_Ca":"கால்சியம்","sw.nm_Sr":"ஸ்ட்ரான்சியம்","sw.nm_Ba":"பேரியம்","sw.nm_Na":"சோடியம்","sw.nm_Al":"அலுமினியம்","sw.nm_Si":"சிலிக்கான்","sw.nm_P":"பாஸ்பரஸ்","sw.nm_S":"கந்தகம்","sw.hn_cl":"குளோரின்","sw.hn_br":"புரோமின்","sw.hn_i":"அயோடின்","sw.hC_cl":"குளோரின்","sw.hC_br":"புரோமின்","sw.hC_i":"அயோடின்","sw.xn_cl":"குளோரைடு","sw.xn_br":"புரோமைடு","sw.xn_i":"அயோடைடு","sw.own_barium":"பேரியம் உணவு: குடல் எக்ஸ்-கதிர்ப் படத்தில் தெரிய நோயாளி பேரியம் சல்பேட்டை விழுங்குகிறார்.","sw.own_water":"தொகுதி 2 உலோகங்களும் நீரும் கொண்டு ஆசிரியர் செய்துகாட்டல்.","sw.g2a":"பலகையில் {m} g (கிராம்) {e} நீரில் விழுகிறது.","sw.g2b":"<b>தொகுதி 2</b> என்பது ஆவர்த்தன அட்டவணையின் ஒரு நெடுவரிசை, எனவே அதன் உலோகங்கள் ஒரே மாதிரி வினைபுரிகின்றன: உலோகம் + நீர் → ஹைட்ராக்சைடு + <b>ஹைட்ரஜன்</b> வாயு. நெடுவரிசையில் கீழே செல்லச் செல்ல அணுக்கள் பெரியவை, வெளி எலக்ட்ரான்களை எளிதில் இழக்கின்றன, வேகமாக வினைபுரிகின்றன.","sw.g2c":"அணுக்களை எண்ணு: {mg} mg ÷ ஒரு mmol க்கு {a} mg ≈ <b>{mm} mmol</b> (மில்லிமோல்: mmol என்பது அணுக்களின் நிலையான, மிகப் பெரிய பொதி).","sw.g2d":"உலோகத்தின் ஒவ்வொரு அணுவும் ஒரு ஹைட்ரஜன் மூலக்கூறைத் தருகிறது, அறை வெப்பநிலையில் 1 mmol வாயு 24 cm³ நிரப்புகிறது: {mm} × 24 ≈ <b>{v} cm³</b> ஹைட்ரஜன்.","sw.g2mg":"ஆனால் மெக்னீசியம் குளிர்ந்த நீருடன் அரிதாகவே வினைபுரிகிறது (அதற்கு நீராவி தேவை), எனவே குமிழ்கள் மிக மெதுவாக வருகின்றன.","sw.baYes":"பேரியம் சல்பேட் அரிதாகவே கரைகிறது (ஒரு லிட்டர் நீரில் சுமார் 2 mg மட்டுமே), எனவே அது உடல் வழியே வெளியேறுகிறது. கரையும் பிற பேரியம் சேர்மங்கள் நச்சு: பேரியம் உணவை மருத்துவமனை மட்டுமே தரும்.","sw.baNo":"தொகுதியில் கீழே செல்லச் செல்ல சல்பேட்டுகள் குறைவாகவே கரைகின்றன: பேரியம் சல்பேட் கிட்டத்தட்டக் கரைவதே இல்லை, அதனால்தான் அது பேரியம் உணவுக்குப் பாதுகாப்பானது (மருத்துவமனையில் மட்டுமே தரப்படும்).","sw.g2try":"ஆசிரியர் செய்துகாட்டல் மட்டுமே. செய்து பார்: தொகுதி 2 இல் வேறு உலோகத்தைத் தேர்ந்தெடுத்து, முகவையில் குமிழ்கள் வேகமாவதையோ மெதுவாவதையோ பார்.","sw.own_pool":"குளோரின் நீச்சல்குள நீரையும் குழாய் நீரையும் சுத்தமாக வைக்கிறது.","sw.own_test":"கரைசலில் எந்த ஹாலைடு உள்ளது என்பதற்கான ஆய்வகச் சோதனை.","sw.g7a":"பலகையில் {x} அயனிகள் ({hd}) உள்ள கரைசலில் {h} சேர்க்கப்படுகிறது, {m} g சோடியம் {x} வெள்ளி நைட்ரேட்டால் சோதிக்கப்படுகிறது.","sw.g7b":"<b>ஹாலஜன்கள்</b> (தொகுதி 7) எலக்ட்ரான்களைப் பற்றுகின்றன. நெடுவரிசையில் மேலே உள்ளது வலுவாகப் பற்றுகிறது, எனவே கீழே உள்ள ஹாலைடு அயனியிடமிருந்து எலக்ட்ரானைப் பறித்து அதை வெளியேற்ற முடியும்: அதுவே <b>இடப்பெயர்ச்சி</b>.","sw.dispO":"நெடுவரிசையில் {hc} மேலே, {h2} கீழே உள்ளது, எனவே {hc} வெல்கிறது: {x} மாறி {h2} உருவாகிறது, குழாய் ஆரஞ்சு நிறமாகிறது.","sw.dispB":"நெடுவரிசையில் {hc} மேலே, {h2} கீழே உள்ளது, எனவே {hc} வெல்கிறது: {x} மாறி {h2} உருவாகிறது, குழாய் பழுப்பு நிறமாகிறது.","sw.same":"இரு பக்கங்களிலும் ஒரே தனிமம், எனவே மாற்றிக்கொள்ள எதுவும் இல்லை: <b>வினை இல்லை</b>.","sw.weak":"நெடுவரிசையில் {hc} கீழே, {h2} மேலே உள்ளது, எனவே எலக்ட்ரானைப் பறிக்க அது மிகவும் பலவீனம்: <b>வினை இல்லை</b>, குழாய் வெளிறியே இருக்கிறது.","sw.ppt":"வெள்ளி நைட்ரேட் <b>{col}</b> நிற வீழ்படிவை (திரவத்தில் தோன்றும் திண்மம்) உருவாக்குகிறது. {mg} mg ÷ ஒரு mmol க்கு {a} mg ≈ {mm} mmol, ஒவ்வொரு mmol உம் {b} mg வெள்ளி {x} தருகிறது: {mm} × {b} ≈ {mga} mg = <b>{g} g</b> திண்மம்.","sw.g7try":"ஆசிரியர் செய்துகாட்டல் அல்லது உருவகப்படுத்தல் மட்டுமே. செய்து பார்: ஹாலைடு அயனியை மாற்றி, வலப்புறக் குழாயில் திண்மத்தின் நிறத்தைப் பார்.","sw.own_flare":"ஒளிச்சுடர்கள் கண் கூசும் வெண்ணொளிக்காக மெக்னீசியத்தை எரிக்கின்றன.","sw.own_acid":"கந்தகம் உள்ள எரிபொருளை எரித்தால் சல்பர் டைஆக்சைடு வெளியேறுகிறது, அது அமில மழைக்குக் காரணம்.","sw.p3a":"பலகையில் {m} g {e} ஆக்சிஜனில் எரிந்து தன் <b>ஆக்சைடை</b> ({ox}) உருவாக்குகிறது.","sw.p3b":"ஆக்சைடு என்பது ஆக்சிஜனுடன் இணைந்த தனிமம். வரிசை 3 இல் (ஆவர்த்தன அட்டவணையின் ஒரு கிடைவரிசை) இடப்புற உலோக ஆக்சைடுகள் நீரைக் <b>காரத்</b> தன்மையாக்குகின்றன ({phu} 7 அளவுக்கு மேல்); வலப்புற அலோக ஆக்சைடுகள் அதை <b>அமிலத்</b> தன்மையாக்குகின்றன ({phu} 7 அளவுக்குக் கீழ்).","sw.p3c1":"அணுக்களை எண்ணு: {mg} mg ÷ ஒரு mmol க்கு {a} mg ≈ {mm} mmol. ஒரு {ox} அலகுக்கு {e} அணுக்கள் {k} தேவை, ஒவ்வொரு mmol {ox} எடையும் {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ஆக்சைடு. கூடுதல் நிறை அது காற்றிலிருந்து எடுத்த ஆக்சிஜன்.","sw.p3cN":"அணுக்களை எண்ணு: {mg} mg ÷ ஒரு mmol க்கு {a} mg ≈ {mm} mmol. ஒரு {ox} அலகுக்கு {e} அணுக்கள் {k} தேவை, ஒவ்வொரு mmol {ox} எடையும் {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ஆக்சைடு. கூடுதல் நிறை அது காற்றிலிருந்து எடுத்த ஆக்சிஜன்.","sw.insol":"{ox} நீரில் கரைவதில்லை, எனவே அது {phu} அளவை மாற்றுவதில்லை.","sw.amph":"இது <b>ஈரியல்பு</b> கொண்டது: அமிலங்கள், காரங்கள் இரண்டுடனும் வினைபுரிகிறது.","sw.stillAcid":"இருந்தாலும் இது அமிலத் தன்மையுடையது: காரங்களுடன் வினைபுரிகிறது.","sw.ph":"நீரில் {ox} சுமார் {ph} {phu} தருகிறது: <b>{chr}</b>.","sw.caustic":"அது கடுமையாக அரிக்கும் (தோலை எரிக்கும்).","sw.strong":"அது மிக வலிமையான அமிலம்.","sw.p3try":"ஆசிரியர் செய்துகாட்டல் மட்டுமே (இவற்றில் சில கடுமையாக எரியும் அல்லது நச்சு வாயுவைத் தரும்). செய்து பார்: வரிசை 3 இல் வேறு தனிமத்தைத் தேர்ந்தெடுத்து, அதன் {phu} நிறப் பெட்டியையும் பொன்னிற உருகுநிலைப் பட்டையையும் பார்.",
  "name":"தொகுதி, வரிசை வேதியியல்: தொகுதி 2, ஹாலஜன்கள், வரிசை 3 ஆக்சைடுகள்",
  "fsub":"தொகுதி 2: M + 2H₂O → M(OH)₂ + H₂, தொகுதியில் கீழே வினைத்திறன் கூடும், M(OH)₂ அதிகம், MSO₄ குறைவாகக் கரையும்; தொகுதி 17 (7): கீழே ஆக்சிஜனேற்றத் திறன் குறையும், X மேலே இருந்தால் X₂ + 2Y⁻ → 2X⁻ + Y₂, Ag⁺ + X⁻ → AgX(s); வரிசை 3 ஆக்சைடுகள்: காரத்தன்மை (Na, Mg) → ஈரியல்பு (Al) → அமிலத்தன்மை (Si, P, S)",
  "idea":"ஒரு தொகுதியின் தனிமங்களுக்கு வெளிக்கூடு எலக்ட்ரான்கள் ஒன்றே; எனவே வினைகள் ஒத்திருக்கும், போக்குகள் அணு அளவைப் பின்பற்றும். தொகுதி 2 இல் கீழே அணுக்கள் பெரிதாகும், வெளி எலக்ட்ரான்கள் எளிதில் இழக்கப்படும், உலோகங்கள் நீருடன் வேகமாக வினைபுரியும். ஹாலஜன்களில் கீழே எலக்ட்ரான் ஏற்பது கடினம்; எனவே மேலுள்ள ஹாலஜன் கீழுள்ள ஹாலைடை இடப்பெயர்க்கும். வரிசை 3 இல் ஆக்சைடுகள் அயனி, காரத்தன்மையிலிருந்து சகப்பிணைப்பு, அமிலத்தன்மைக்கு மாறும். இங்கு வினைகள் ஆசிரியர் செய்துகாட்டல் அல்லது பாவனை மட்டுமே; வீட்டில் ஒருபோதும் கலக்க வேண்டாம்.",
  "p.md":"எதைக் காட்ட","p.m":"நிறை m","p.e2":"தொகுதி 2 உலோகம்","p.hx":"சேர்க்கும் ஹாலஜன்","p.hd":"ஹாலைடு அயனி","p.e3":"வரிசை 3 தனிமம்",
  "ex.water":"🧪 கால்சியமும் நீரும் (ஆசிரியர் செய்துகாட்டல்)","ex.barium":"🏥 பேரியம் உணவு: கரையாத பேரியம் சல்பேட்","ex.pool":"🏊 நீர் சுத்திகரிப்பில் குளோரின்: இடப்பெயர்ச்சி","ex.test":"🔬 ஹாலைடுகளுக்கு வெள்ளி நைட்ரேட் சோதனை (பாவனை)","ex.flare":"🎆 மெக்னீசிய எரிசுடர்: கார ஆக்சைடு","ex.acid":"🌧️ சல்பர் டைஆக்சைடு: அமில ஆக்சைடு",
  "mode.g2":"தொகுதி 2","mode.g7":"ஹாலஜன்கள்","mode.p3":"வரிசை 3 ஆக்சைடுகள்",
  "v.r":"அணு ஆரம்","v.ie":"முதல் அயனியாக்க ஆற்றல்","v.mp":"உருகுநிலை","v.oh":"ஹைட்ராக்சைடு கரைதிறன்","v.so4":"சல்பேட் கரைதிறன்","v.vH":"உருவான ஹைட்ரஜன் (அறை நிலை)",
  "v.chi":"எலக்ட்ரான் கவர்திறன்","v.bp":"கொதிநிலை","v.disp":"இடப்பெயர்ச்சி?","v.ppt":"வெள்ளி ஹாலைடு வீழ்படிவு","v.nh3":"அம்மோனியா சோதனை","v.mAg":"வீழ்படிவின் நிறை",
  "v.ox":"ஆக்சைடு","v.str":"அமைப்பு","v.mpo":"ஆக்சைடு உருகுநிலை","v.ph":"நீரில் pH","v.chr":"இயல்பு","v.mOx":"ஆக்சைடின் நிறை",
  "yes":"ஆம்","no":"இல்லை",
  "ppt.cl":"வெள்ளை","ppt.br":"இளமஞ்சள்","ppt.i":"மஞ்சள்","nh3.cl":"நீர்த்த அம்மோனியாவில் கரையும்","nh3.br":"அடர் அம்மோனியாவில் கரையும்","nh3.i":"அடர் அம்மோனியாவிலும் கரையாது",
  "str.ion":"பேரியல் அயனி","str.cov":"பேரியல் சகப்பிணைப்பு","str.mol":"எளிய மூலக்கூறு","chr.base":"காரம்","chr.amph":"ஈரியல்பு","chr.acid":"அமிலம்","insol":"கரையாது",
  "g21":"{e} (ஆரம் {r} pm, முதல் அயனியாக்க ஆற்றல் {ie} kJ/mol) நீருடன் வினைபுரிந்து {e}(OH)₂, ஹைட்ரஜன் தருகிறது; {m} g இலிருந்து சுமார் {v} cm³ ஹைட்ரஜன்.",
  "g22":"தொகுதியில் கீழே அணுக்கள் பெரியவை, அதிக மறைப்பு; எனவே வெளி எலக்ட்ரான் எளிதில் இழக்கப்படும்: வினைத்திறன் கூடும், உருகுநிலை பெரும்பாலும் குறையும்.",
  "g71":"{x} உடன் {y}: {d}. ஹாலஜனின் எலக்ட்ரான் கவர்திறன் {chi}; வெள்ளி நைட்ரேட்டுடன் {y} {ppt} வீழ்படிவு தரும் ({nh3}).",
  "g72":"ஹாலஜன்களில் கீழே அணுக்கள் பெரியவை; எனவே ஹாலஜன்கள் வலிமை குறைந்த ஆக்சிஜனேற்றிகள், ஹாலைடு அயனிகள் வலிய ஒடுக்கிகள்.",
  "p31":"{e} எரிந்து {ox} தருகிறது, {str} அமைப்பு ஆக்சைடு, {mp} °C இல் உருகும்; நீரில் {chr} ({ph}). {m} g {e} இலிருந்து {mo} g ஆக்சைடு.",
  "p32":"வரிசை 3 இல் பிணைப்பு அயனி (Na₂O, MgO) இலிருந்து பேரியல் சகப்பிணைப்பு (SiO₂), எளிய மூலக்கூறு (P₄O₁₀, SO₂) ஆக மாறுகிறது; ஆக்சைடுகள் காரத்திலிருந்து அமிலத்துக்கு, நடுவில் ஈரியல்பு Al₂O₃.",
  "ask.g2":"கேளுங்கள்: கரையும் பேரியம் சேர்மங்கள் நச்சு என்றாலும் எக்ஸ்-கதிருக்காகப் பேரியம் சல்பேட்டை விழுங்குவது ஏன் பாதுகாப்பானது?",
  "ask.g7":"கேளுங்கள்: புரோமின் நீர் அயோடைடை இடப்பெயர்க்கும், குளோரைடை ஏன் இல்லை?",
  "ask.p3":"கேளுங்கள்: Al₂O₃ அமிலம், காரம் இரண்டுடனும் வினைபுரிகிறது. ஈரியல்பு என்றால் என்ன, SiO₂ ஏன் நீரில் கரையாது?",
  "x.water":"கால்சியம் நீரில் சீராகக் குமிழ்கிறது, நீர் கலங்குகிறது: கால்சியம் ஹைட்ராக்சைடு (சுண்ணாம்பு நீர்) சிறிதே கரையும். மெக்னீசியத்துக்கு நீராவி தேவை; பேரியம் வேகமாக வினைபுரியும்.",
  "x.barium":"பேரியம் சல்பேட் மிகக் குறைவாகக் கரைவதால் குடல் வழியே சென்று எக்ஸ்-கதிரில் அதைக் காட்டுகிறது (பேரியம் உணவு). அமிலமாக்கிய பேரியம் குளோரைடு சல்பேட் அயனிக்கான ஆய்வக சோதனை.",
  "x.pool":"குளோரின் குடிநீரிலும் நீச்சல் குளங்களிலும் நுண்ணுயிரிகளைக் கொல்கிறது. வலிய ஆக்சிஜனேற்றி என்பதால் குளோரின் நீர் புரோமைடு கரைசலை ஆரஞ்சாக்குகிறது (புரோமின் உருவாகிறது).",
  "x.test":"நீர்த்த நைட்ரிக் அமிலம், பின் வெள்ளி நைட்ரேட் சேர்க்கவும்: வெள்ளை AgCl, இளமஞ்சள் AgBr, மஞ்சள் AgI. அம்மோனியா கரைசல் அவற்றை வேறுபடுத்தும். ஆசிரியர் செய்வது அல்லது பாவனை.",
  "x.flare":"மெக்னீசியம் கண்கூசும் வெண்சுடருடன் எரிந்து வெண்ணிற MgO தருகிறது, அது காரக் கரைசல் (pH சுமார் 9) தரும்: எரிசுடர்களிலும் முன்பு கேமரா மின்னொளியிலும் பயன்பட்டது.",
  "x.acid":"சல்பர் உள்ள எரிபொருள்களை எரித்தால் SO₂ வெளியாகி மழையில் கரைந்து அமிலமாக்கும் (அமில மழை). மின் நிலையங்களில் கால்சியம் ஆக்சைடு அல்லது கார்பனேட் அதை நீக்குகிறது.",
  "safe":"பாதுகாப்பு: இவ்வினைகள் ஆசிரியர் செய்துகாட்டலாக அல்லது பாவனையாகக் காட்டப்படுகின்றன; வீட்டில் ஒருபோதும் வேதிப்பொருள்களைக் கலக்க வேண்டாம்.",
  "q1g2":"பலகையில்: {m} g {e} நீருடன் முழுமையாக வினைபுரிகிறது. சமன்பாடு எழுதி அறை நிலையில் ஹைட்ரஜன் கனஅளவைக் காண்க (ஒரு மோலுக்கு 24 dm³).",
  "q1g7":"பலகையில்: {y} உள்ள {m} g சோடியம் ஹாலைடு கரைசலில் மிகை வெள்ளி நைட்ரேட் சேர்க்கப்படுகிறது. வீழ்படிவின் நிறமும் நிறையும் என்ன?",
  "q1p3":"பலகையில்: {m} g {e} ஆக்சிஜனில் முழுமையாக எரிகிறது. ஆக்சைடின் பெயர், நிறை கூறி அது அமிலமா, காரமா, ஈரியல்பா எனக் கூறுக.",
  "q2":"{a}, {b} இல் எதன் முதல் அயனியாக்க ஆற்றல் அதிகம்? விளக்குக.",
  "q3":"{x}, {y} உள்ள கரைசலுடன் வினைபுரியுமா? ஆம் எனில் அயனிச் சமன்பாடு எழுதுக.",
  "q4":"ஒரு ஹாலைடு கரைசலை அமிலமாக்கி வெள்ளி நைட்ரேட் சேர்த்தால் {ppt} வீழ்படிவு உருவாகி {nh3}. எந்த ஹாலைடு அயனி உள்ளது?",
  "q5":"{ox} நீருடன் வினைபுரியும் சமன்பாட்டை எழுதி தோராயமான pH கூறுக.",
  "q6.acid":"ஹைட்ரோகுளோரிக் அமிலத்துடன் Al₂O₃ காரமாகச் செயல்படுவதைக் காட்டும் சமன்பாடு எழுதுக.",
  "q6.base":"சோடியம் ஹைட்ராக்சைடு கரைசலுடன் Al₂O₃ அமிலமாகச் செயல்படுவதைக் காட்டும் சமன்பாடு எழுதுக.",
  "s2":"தொகுதியில் கீழே: பெரிய அணு, அதிக மறைப்பு → வெளி எலக்ட்ரானை நீக்குவது எளிது","s3.yes":"{x} தொகுதியில் {y} க்கு மேலே → வலிய ஆக்சிஜனேற்றி → இடப்பெயர்க்கும்","s3.no":"{x}, {y} இன் ஹாலஜனுக்குக் கீழே → வலிமை குறைந்த ஆக்சிஜனேற்றி → வினை இல்லை","s4":"நிறமும் அம்மோனியா சோதனையும் பொருந்துகின்றன","s6":"ஈரியல்பு: அமிலம், காரம் இரண்டுடனும் வினை",
  "c.demo":"ஆசிரியர் செய்துகாட்டல் / பாவனை","c.down":"தொகுதியில் கீழே","c.across":"வரிசையில் முன்னே","c.agno3":"+ AgNO₃","c.nh3":"+ NH₃(aq)","c.halide":"ஹாலைடு கரைசல்","c.noreact":"வினை இல்லை","c.react":"வினை","c.oxide":"ஆக்சைடு",
  "c.sg2":"தொகுதி 2 இல் கீழே: பெரிய அணுக்கள் → நீருடன் வேகமான வினை","c.sg7":"ஹாலஜன்களில் கீழே: வலிமை குறைந்த ஆக்சிஜனேற்றிகள்; Ag⁺ மூலம் ஹாலைடு அறிதல்","c.sp3":"வரிசை 3 ஆக்சைடுகள்: காரம் → ஈரியல்பு → அமிலம்"
 },
 kn:{
   "sw.nm_Mg":"ಮೆಗ್ನೀಸಿಯಂ","sw.nm_Ca":"ಕ್ಯಾಲ್ಸಿಯಂ","sw.nm_Sr":"ಸ್ಟ್ರಾನ್ಶಿಯಂ","sw.nm_Ba":"ಬೇರಿಯಂ","sw.nm_Na":"ಸೋಡಿಯಂ","sw.nm_Al":"ಅಲ್ಯೂಮಿನಿಯಂ","sw.nm_Si":"ಸಿಲಿಕಾನ್","sw.nm_P":"ರಂಜಕ","sw.nm_S":"ಗಂಧಕ","sw.hn_cl":"ಕ್ಲೋರಿನ್","sw.hn_br":"ಬ್ರೋಮಿನ್","sw.hn_i":"ಅಯೋಡಿನ್","sw.hC_cl":"ಕ್ಲೋರಿನ್","sw.hC_br":"ಬ್ರೋಮಿನ್","sw.hC_i":"ಅಯೋಡಿನ್","sw.xn_cl":"ಕ್ಲೋರೈಡ್","sw.xn_br":"ಬ್ರೋಮೈಡ್","sw.xn_i":"ಅಯೋಡೈಡ್","sw.own_barium":"ಬೇರಿಯಂ ಊಟ: ಕರುಳು ಎಕ್ಸ್-ರೇಯಲ್ಲಿ ಕಾಣುವಂತೆ ರೋಗಿ ಬೇರಿಯಂ ಸಲ್ಫೇಟ್ ನುಂಗುತ್ತಾನೆ.","sw.own_water":"ಗುಂಪು 2 ಲೋಹಗಳು ಮತ್ತು ನೀರಿನೊಂದಿಗೆ ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ.","sw.g2a":"ಫಲಕದಲ್ಲಿ {m} g (ಗ್ರಾಂ) {e} ನೀರಿಗೆ ಬೀಳುತ್ತದೆ.","sw.g2b":"<b>ಗುಂಪು 2</b> ಆವರ್ತ ಕೋಷ್ಟಕದ ಒಂದು ಕಂಬಸಾಲು, ಆದ್ದರಿಂದ ಅದರ ಲೋಹಗಳು ಒಂದೇ ರೀತಿ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ: ಲೋಹ + ನೀರು → ಹೈಡ್ರಾಕ್ಸೈಡ್ + <b>ಹೈಡ್ರೋಜನ್</b> ಅನಿಲ. ಕಂಬಸಾಲಿನಲ್ಲಿ ಕೆಳಗೆ ಹೋದಂತೆ ಪರಮಾಣುಗಳು ದೊಡ್ಡವು, ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಸುಲಭವಾಗಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ವೇಗವಾಗಿ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ.","sw.g2c":"ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸು: {mg} mg ÷ ಪ್ರತಿ mmol ಗೆ {a} mg ≈ <b>{mm} mmol</b> (ಮಿಲಿಮೋಲ್: mmol ಎಂದರೆ ಪರಮಾಣುಗಳ ನಿಗದಿತ, ಭಾರಿ ಪೊಟ್ಟಣ).","sw.g2d":"ಲೋಹದ ಪ್ರತಿ ಪರಮಾಣು ಒಂದು ಹೈಡ್ರೋಜನ್ ಅಣು ಕೊಡುತ್ತದೆ, ಕೋಣೆಯ ತಾಪದಲ್ಲಿ 1 mmol ಅನಿಲ 24 cm³ ತುಂಬುತ್ತದೆ: {mm} × 24 ≈ <b>{v} cm³</b> ಹೈಡ್ರೋಜನ್.","sw.g2mg":"ಆದರೆ ಮೆಗ್ನೀಸಿಯಂ ತಣ್ಣೀರಿನೊಂದಿಗೆ ಅಷ್ಟೇನೂ ಕ್ರಿಯೆ ನಡೆಸುವುದಿಲ್ಲ (ಅದಕ್ಕೆ ಹಬೆ ಬೇಕು), ಆದ್ದರಿಂದ ಗುಳ್ಳೆಗಳು ತುಂಬಾ ನಿಧಾನವಾಗಿ ಬರುತ್ತವೆ.","sw.baYes":"ಬೇರಿಯಂ ಸಲ್ಫೇಟ್ ಬಹುತೇಕ ಕರಗುವುದಿಲ್ಲ (ಒಂದು ಲೀಟರ್ ನೀರಿನಲ್ಲಿ ಸುಮಾರು 2 mg ಮಾತ್ರ), ಆದ್ದರಿಂದ ಅದು ದೇಹದ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ. ಕರಗುವ ಇತರ ಬೇರಿಯಂ ಸಂಯುಕ್ತಗಳು ವಿಷಕಾರಿ: ಬೇರಿಯಂ ಊಟವನ್ನು ಆಸ್ಪತ್ರೆ ಮಾತ್ರ ಕೊಡುತ್ತದೆ.","sw.baNo":"ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಹೋದಂತೆ ಸಲ್ಫೇಟ್‌ಗಳು ಕಡಿಮೆ ಕರಗುತ್ತವೆ: ಬೇರಿಯಂ ಸಲ್ಫೇಟ್ ಬಹುತೇಕ ಕರಗುವುದೇ ಇಲ್ಲ, ಅದಕ್ಕೇ ಅದು ಬೇರಿಯಂ ಊಟಕ್ಕೆ ಸುರಕ್ಷಿತ (ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಮಾತ್ರ ಕೊಡುತ್ತಾರೆ).","sw.g2try":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ. ಮಾಡಿ ನೋಡು: ಗುಂಪು 2 ರ ಬೇರೆ ಲೋಹ ಆರಿಸಿ, ಬೀಕರಿನಲ್ಲಿ ಗುಳ್ಳೆಗಳು ವೇಗವಾಗುವುದನ್ನು ಅಥವಾ ನಿಧಾನವಾಗುವುದನ್ನು ನೋಡು.","sw.own_pool":"ಕ್ಲೋರಿನ್ ಈಜುಕೊಳ ಮತ್ತು ನಲ್ಲಿ ನೀರನ್ನು ಶುದ್ಧವಾಗಿಡುತ್ತದೆ.","sw.own_test":"ದ್ರಾವಣದಲ್ಲಿ ಯಾವ ಹ್ಯಾಲೈಡ್ ಇದೆ ಎಂದು ತಿಳಿಯುವ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ.","sw.g7a":"ಫಲಕದಲ್ಲಿ {x} ಅಯಾನುಗಳ ({hd}) ದ್ರಾವಣಕ್ಕೆ {h} ಸೇರಿಸುತ್ತಾರೆ, {m} g ಸೋಡಿಯಂ {x} ಲವಣವನ್ನು ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್‌ನಿಂದ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.","sw.g7b":"<b>ಹ್ಯಾಲೋಜನ್‌ಗಳು</b> (ಗುಂಪು 7) ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಹಿಡಿಯುತ್ತವೆ. ಕಂಬಸಾಲಿನಲ್ಲಿ ಮೇಲಿರುವುದು ಹೆಚ್ಚು ಬಲವಾಗಿ ಹಿಡಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೆಳಗಿನ ಹ್ಯಾಲೈಡ್ ಅಯಾನಿನಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ಕಸಿದು ಅದನ್ನು ಹೊರಹಾಕಬಲ್ಲದು: ಅದೇ <b>ಸ್ಥಾನಪಲ್ಲಟ</b>.","sw.dispO":"ಕಂಬಸಾಲಿನಲ್ಲಿ {hc} ಮೇಲಿದೆ, {h2} ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ {hc} ಗೆಲ್ಲುತ್ತದೆ: {x} ಬದಲಾಗಿ {h2} ಉಂಟಾಗುತ್ತದೆ, ನಳಿಕೆ ಕಿತ್ತಳೆ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತದೆ.","sw.dispB":"ಕಂಬಸಾಲಿನಲ್ಲಿ {hc} ಮೇಲಿದೆ, {h2} ಕೆಳಗಿದೆ, ಆದ್ದರಿಂದ {hc} ಗೆಲ್ಲುತ್ತದೆ: {x} ಬದಲಾಗಿ {h2} ಉಂಟಾಗುತ್ತದೆ, ನಳಿಕೆ ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತದೆ.","sw.same":"ಎರಡೂ ಕಡೆ ಒಂದೇ ಧಾತು, ಆದ್ದರಿಂದ ಅದಲುಬದಲಿಗೆ ಏನೂ ಇಲ್ಲ: <b>ಕ್ರಿಯೆ ಇಲ್ಲ</b>.","sw.weak":"ಕಂಬಸಾಲಿನಲ್ಲಿ {hc} ಕೆಳಗಿದೆ, {h2} ಮೇಲಿದೆ, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ಕಸಿಯಲು ಅದು ತುಂಬಾ ದುರ್ಬಲ: <b>ಕ್ರಿಯೆ ಇಲ್ಲ</b>, ನಳಿಕೆ ಮಸುಕಾಗಿಯೇ ಇರುತ್ತದೆ.","sw.ppt":"ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ <b>{col}</b> ಬಣ್ಣದ ಅವಕ್ಷೇಪ (ದ್ರವದಲ್ಲಿ ಕಾಣುವ ಘನ) ಉಂಟುಮಾಡುತ್ತದೆ. {mg} mg ÷ ಪ್ರತಿ mmol ಗೆ {a} mg ≈ {mm} mmol, ಪ್ರತಿ mmol ನಿಂದ {b} mg ಸಿಲ್ವರ್ {x} ಸಿಗುತ್ತದೆ: {mm} × {b} ≈ {mga} mg = <b>{g} g</b> ಘನ.","sw.g7try":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಅಥವಾ ಅನುಕರಣೆ ಮಾತ್ರ. ಮಾಡಿ ನೋಡು: ಹ್ಯಾಲೈಡ್ ಅಯಾನ್ ಬದಲಿಸಿ, ಬಲಭಾಗದ ನಳಿಕೆಯಲ್ಲಿ ಘನದ ಬಣ್ಣ ನೋಡು.","sw.own_flare":"ಫ್ಲೇರ್‌ಗಳು ಕಣ್ಣು ಕುಕ್ಕುವ ಬಿಳಿ ಬೆಳಕಿಗಾಗಿ ಮೆಗ್ನೀಸಿಯಂ ಸುಡುತ್ತವೆ.","sw.own_acid":"ಗಂಧಕ ಇರುವ ಇಂಧನ ಸುಟ್ಟರೆ ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್ ಹೊರಬರುತ್ತದೆ, ಅದು ಆಮ್ಲ ಮಳೆಗೆ ಕಾರಣ.","sw.p3a":"ಫಲಕದಲ್ಲಿ {m} g {e} ಆಕ್ಸಿಜನ್‌ನಲ್ಲಿ ಉರಿದು ತನ್ನ <b>ಆಕ್ಸೈಡ್</b> ({ox}) ಉಂಟುಮಾಡುತ್ತದೆ.","sw.p3b":"ಆಕ್ಸೈಡ್ ಎಂದರೆ ಆಕ್ಸಿಜನ್‌ಗೆ ಸೇರಿದ ಧಾತು. ಆವರ್ತ 3 ರಲ್ಲಿ (ಆವರ್ತ ಕೋಷ್ಟಕದ ಒಂದು ಅಡ್ಡಸಾಲು) ಎಡಭಾಗದ ಲೋಹ ಆಕ್ಸೈಡ್‌ಗಳು ನೀರನ್ನು <b>ಪ್ರತ್ಯಾಮ್ಲೀಯ</b> ಮಾಡುತ್ತವೆ ({phu} 7 ಮಟ್ಟಕ್ಕಿಂತ ಹೆಚ್ಚು); ಬಲಭಾಗದ ಅಲೋಹ ಆಕ್ಸೈಡ್‌ಗಳು ಅದನ್ನು <b>ಆಮ್ಲೀಯ</b> ಮಾಡುತ್ತವೆ ({phu} 7 ಮಟ್ಟಕ್ಕಿಂತ ಕಡಿಮೆ).","sw.p3c1":"ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸು: {mg} mg ÷ ಪ್ರತಿ mmol ಗೆ {a} mg ≈ {mm} mmol. ಒಂದು {ox} ಘಟಕಕ್ಕೆ {e} ಪರಮಾಣುಗಳು {k} ಬೇಕು, ಪ್ರತಿ mmol {ox} ತೂಕ {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ಆಕ್ಸೈಡ್. ಹೆಚ್ಚುವರಿ ರಾಶಿ ಅದು ಗಾಳಿಯಿಂದ ತೆಗೆದುಕೊಂಡ ಆಕ್ಸಿಜನ್.","sw.p3cN":"ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸು: {mg} mg ÷ ಪ್ರತಿ mmol ಗೆ {a} mg ≈ {mm} mmol. ಒಂದು {ox} ಘಟಕಕ್ಕೆ {e} ಪರಮಾಣುಗಳು {k} ಬೇಕು, ಪ್ರತಿ mmol {ox} ತೂಕ {b} mg: {mm}{div} × {b} ≈ {mgo} mg = <b>{g} g</b> ಆಕ್ಸೈಡ್. ಹೆಚ್ಚುವರಿ ರಾಶಿ ಅದು ಗಾಳಿಯಿಂದ ತೆಗೆದುಕೊಂಡ ಆಕ್ಸಿಜನ್.","sw.insol":"{ox} ನೀರಿನಲ್ಲಿ ಕರಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದು {phu} ಮೌಲ್ಯವನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ.","sw.amph":"ಇದು <b>ಉಭಯಧರ್ಮೀಯ</b>: ಆಮ್ಲಗಳು ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲಗಳು ಎರಡರೊಂದಿಗೂ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.","sw.stillAcid":"ಆದರೂ ಇದು ಆಮ್ಲೀಯ: ಪ್ರತ್ಯಾಮ್ಲಗಳೊಂದಿಗೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ.","sw.ph":"ನೀರಿನಲ್ಲಿ {ox} ಸುಮಾರು {ph} {phu} ಕೊಡುತ್ತದೆ: <b>{chr}</b>.","sw.caustic":"ಅದು ತೀವ್ರವಾಗಿ ದಾಹಕ (ಚರ್ಮ ಸುಡುತ್ತದೆ).","sw.strong":"ಅದು ತುಂಬಾ ಪ್ರಬಲ ಆಮ್ಲ.","sw.p3try":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಮಾತ್ರ (ಇವುಗಳಲ್ಲಿ ಕೆಲವು ತೀವ್ರವಾಗಿ ಉರಿಯುತ್ತವೆ ಅಥವಾ ವಿಷಾನಿಲ ಉಂಟುಮಾಡುತ್ತವೆ). ಮಾಡಿ ನೋಡು: ಆವರ್ತ 3 ರ ಬೇರೆ ಧಾತು ಆರಿಸಿ, ಅದರ {phu} ಬಣ್ಣದ ಪೆಟ್ಟಿಗೆ ಮತ್ತು ಚಿನ್ನದ ಬಣ್ಣದ ದ್ರವನಬಿಂದು ಪಟ್ಟಿ ನೋಡು.",
  "name":"ಗುಂಪು ಮತ್ತು ಆವರ್ತ ರಸಾಯನ: ಗುಂಪು 2, ಹ್ಯಾಲೋಜನ್‌ಗಳು ಮತ್ತು ಆವರ್ತ 3 ಆಕ್ಸೈಡ್‌ಗಳು",
  "fsub":"ಗುಂಪು 2: M + 2H₂O → M(OH)₂ + H₂, ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಕ್ರಿಯಾಶೀಲತೆ ಹೆಚ್ಚು, M(OH)₂ ಹೆಚ್ಚು, MSO₄ ಕಡಿಮೆ ವಿಲೇಯ; ಗುಂಪು 17 (7): ಕೆಳಗೆ ಉತ್ಕರ್ಷಣ ಸಾಮರ್ಥ್ಯ ಕಡಿಮೆ, X ಮೇಲಿದ್ದರೆ X₂ + 2Y⁻ → 2X⁻ + Y₂, Ag⁺ + X⁻ → AgX(s); ಆವರ್ತ 3 ಆಕ್ಸೈಡ್‌ಗಳು: ಪ್ರತ್ಯಾಮ್ಲೀಯ (Na, Mg) → ಉಭಯಧರ್ಮೀಯ (Al) → ಆಮ್ಲೀಯ (Si, P, S)",
  "idea":"ಒಂದು ಗುಂಪಿನ ಧಾತುಗಳಿಗೆ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಒಂದೇ; ಆದ್ದರಿಂದ ಕ್ರಿಯೆಗಳು ಹೋಲುತ್ತವೆ, ಪ್ರವೃತ್ತಿಗಳು ಪರಮಾಣು ಗಾತ್ರವನ್ನು ಅನುಸರಿಸುತ್ತವೆ. ಗುಂಪು 2 ರಲ್ಲಿ ಕೆಳಗೆ ಪರಮಾಣುಗಳು ದೊಡ್ಡವು, ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ಸುಲಭವಾಗಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ಲೋಹಗಳು ನೀರಿನೊಂದಿಗೆ ವೇಗವಾಗಿ ಕ್ರಿಯಿಸುತ್ತವೆ. ಹ್ಯಾಲೋಜನ್‌ಗಳಲ್ಲಿ ಕೆಳಗೆ ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆಯುವುದು ಕಷ್ಟ; ಆದ್ದರಿಂದ ಮೇಲಿನ ಹ್ಯಾಲೋಜನ್ ಕೆಳಗಿನ ಹ್ಯಾಲೈಡ್ ಅನ್ನು ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆ. ಆವರ್ತ 3 ರಲ್ಲಿ ಆಕ್ಸೈಡ್‌ಗಳು ಅಯಾನಿಕ, ಪ್ರತ್ಯಾಮ್ಲೀಯದಿಂದ ಸಹವೇಲೆನ್ಸೀಯ, ಆಮ್ಲೀಯಕ್ಕೆ ಬದಲಾಗುತ್ತವೆ. ಇಲ್ಲಿ ಕ್ರಿಯೆಗಳು ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಅಥವಾ ಅನುಕರಣೆ ಮಾತ್ರ; ಮನೆಯಲ್ಲಿ ಎಂದೂ ಬೆರೆಸಬೇಡಿ.",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.m":"ದ್ರವ್ಯರಾಶಿ m","p.e2":"ಗುಂಪು 2 ಲೋಹ","p.hx":"ಸೇರಿಸಿದ ಹ್ಯಾಲೋಜನ್","p.hd":"ಹ್ಯಾಲೈಡ್ ಅಯಾನ್","p.e3":"ಆವರ್ತ 3 ಧಾತು",
  "ex.water":"🧪 ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ನೀರು (ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ)","ex.barium":"🏥 ಬೇರಿಯಂ ಊಟ: ಅವಿಲೇಯ ಬೇರಿಯಂ ಸಲ್ಫೇಟ್","ex.pool":"🏊 ನೀರಿನ ಶುದ್ಧೀಕರಣದಲ್ಲಿ ಕ್ಲೋರಿನ್: ಸ್ಥಾನಪಲ್ಲಟ","ex.test":"🔬 ಹ್ಯಾಲೈಡ್‌ಗಳಿಗೆ ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ಪರೀಕ್ಷೆ (ಅನುಕರಣೆ)","ex.flare":"🎆 ಮೆಗ್ನೀಸಿಯಂ ಜ್ವಾಲೆ: ಪ್ರತ್ಯಾಮ್ಲೀಯ ಆಕ್ಸೈಡ್","ex.acid":"🌧️ ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್: ಆಮ್ಲೀಯ ಆಕ್ಸೈಡ್",
  "mode.g2":"ಗುಂಪು 2","mode.g7":"ಹ್ಯಾಲೋಜನ್‌ಗಳು","mode.p3":"ಆವರ್ತ 3 ಆಕ್ಸೈಡ್‌ಗಳು",
  "v.r":"ಪರಮಾಣು ತ್ರಿಜ್ಯ","v.ie":"ಮೊದಲ ಅಯಾನೀಕರಣ ಶಕ್ತಿ","v.mp":"ದ್ರವನ ಬಿಂದು","v.oh":"ಹೈಡ್ರಾಕ್ಸೈಡ್ ವಿಲೇಯತೆ","v.so4":"ಸಲ್ಫೇಟ್ ವಿಲೇಯತೆ","v.vH":"ಉಂಟಾದ ಹೈಡ್ರೋಜನ್ (ಕೋಣೆ ಸ್ಥಿತಿ)",
  "v.chi":"ವಿದ್ಯುದೃಣತೆ","v.bp":"ಕುದಿಬಿಂದು","v.disp":"ಸ್ಥಾನಪಲ್ಲಟ?","v.ppt":"ಸಿಲ್ವರ್ ಹ್ಯಾಲೈಡ್ ಅವಕ್ಷೇಪ","v.nh3":"ಅಮೋನಿಯಾ ಪರೀಕ್ಷೆ","v.mAg":"ಅವಕ್ಷೇಪದ ದ್ರವ್ಯರಾಶಿ",
  "v.ox":"ಆಕ್ಸೈಡ್","v.str":"ರಚನೆ","v.mpo":"ಆಕ್ಸೈಡ್ ದ್ರವನ ಬಿಂದು","v.ph":"ನೀರಿನಲ್ಲಿ pH","v.chr":"ಸ್ವಭಾವ","v.mOx":"ಆಕ್ಸೈಡ್ ದ್ರವ್ಯರಾಶಿ",
  "yes":"ಹೌದು","no":"ಇಲ್ಲ",
  "ppt.cl":"ಬಿಳಿ","ppt.br":"ಕೆನೆ ಬಣ್ಣ","ppt.i":"ಹಳದಿ","nh3.cl":"ತೆಳು ಅಮೋನಿಯಾದಲ್ಲಿ ಕರಗುತ್ತದೆ","nh3.br":"ಸಾರ ಅಮೋನಿಯಾದಲ್ಲಿ ಕರಗುತ್ತದೆ","nh3.i":"ಸಾರ ಅಮೋನಿಯಾದಲ್ಲೂ ಕರಗುವುದಿಲ್ಲ",
  "str.ion":"ಬೃಹತ್ ಅಯಾನಿಕ","str.cov":"ಬೃಹತ್ ಸಹವೇಲೆನ್ಸೀಯ","str.mol":"ಸರಳ ಅಣು","chr.base":"ಪ್ರತ್ಯಾಮ್ಲೀಯ","chr.amph":"ಉಭಯಧರ್ಮೀಯ","chr.acid":"ಆಮ್ಲೀಯ","insol":"ಅವಿಲೇಯ",
  "g21":"{e} (ತ್ರಿಜ್ಯ {r} pm, ಮೊದಲ ಅಯಾನೀಕರಣ ಶಕ್ತಿ {ie} kJ/mol) ನೀರಿನೊಂದಿಗೆ ಕ್ರಿಯಿಸಿ {e}(OH)₂ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಕೊಡುತ್ತದೆ; {m} g ಯಿಂದ ಸುಮಾರು {v} cm³ ಹೈಡ್ರೋಜನ್.",
  "g22":"ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ ಪರಮಾಣುಗಳು ದೊಡ್ಡವು, ಹೆಚ್ಚು ಕವಚಿತ; ಆದ್ದರಿಂದ ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ಸುಲಭವಾಗಿ ಹೋಗುತ್ತದೆ: ಕ್ರಿಯಾಶೀಲತೆ ಹೆಚ್ಚು, ದ್ರವನ ಬಿಂದು ಹೆಚ್ಚಾಗಿ ಕಡಿಮೆ.",
  "g71":"{x} ಮತ್ತು {y}: {d}. ಹ್ಯಾಲೋಜನ್ ವಿದ್ಯುದೃಣತೆ {chi}; ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್‌ನೊಂದಿಗೆ {y} {ppt} ಅವಕ್ಷೇಪ ಕೊಡುತ್ತದೆ ({nh3}).",
  "g72":"ಹ್ಯಾಲೋಜನ್‌ಗಳಲ್ಲಿ ಕೆಳಗೆ ಪರಮಾಣುಗಳು ದೊಡ್ಡವು; ಆದ್ದರಿಂದ ಹ್ಯಾಲೋಜನ್‌ಗಳು ದುರ್ಬಲ ಉತ್ಕರ್ಷಕಗಳು, ಹ್ಯಾಲೈಡ್ ಅಯಾನ್‌ಗಳು ಪ್ರಬಲ ಅಪಕರ್ಷಕಗಳು.",
  "p31":"{e} ಉರಿದು {ox} ಕೊಡುತ್ತದೆ, {str} ರಚನೆಯ ಆಕ್ಸೈಡ್, {mp} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ; ನೀರಿನಲ್ಲಿ {chr} ({ph}). {m} g {e} ಯಿಂದ {mo} g ಆಕ್ಸೈಡ್.",
  "p32":"ಆವರ್ತ 3 ರಲ್ಲಿ ಬಂಧ ಅಯಾನಿಕ (Na₂O, MgO) ದಿಂದ ಬೃಹತ್ ಸಹವೇಲೆನ್ಸೀಯ (SiO₂), ಸರಳ ಅಣು (P₄O₁₀, SO₂) ಆಗುತ್ತದೆ; ಆಕ್ಸೈಡ್‌ಗಳು ಪ್ರತ್ಯಾಮ್ಲೀಯದಿಂದ ಆಮ್ಲೀಯಕ್ಕೆ, ಮಧ್ಯೆ ಉಭಯಧರ್ಮೀಯ Al₂O₃.",
  "ask.g2":"ಕೇಳಿ: ವಿಲೇಯ ಬೇರಿಯಂ ಸಂಯುಕ್ತಗಳು ವಿಷಕಾರಿ ಆದರೂ ಕ್ಷ-ಕಿರಣಕ್ಕಾಗಿ ಬೇರಿಯಂ ಸಲ್ಫೇಟ್ ನುಂಗುವುದು ಏಕೆ ಸುರಕ್ಷಿತ?",
  "ask.g7":"ಕೇಳಿ: ಬ್ರೋಮಿನ್ ನೀರು ಅಯೋಡೈಡ್ ಅನ್ನು ಸ್ಥಾನಪಲ್ಲಟಗೊಳಿಸುತ್ತದೆ, ಕ್ಲೋರೈಡ್ ಅನ್ನು ಏಕೆ ಇಲ್ಲ?",
  "ask.p3":"ಕೇಳಿ: Al₂O₃ ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲ ಎರಡರೊಂದಿಗೂ ಕ್ರಿಯಿಸುತ್ತದೆ. ಉಭಯಧರ್ಮೀಯ ಎಂದರೇನು, SiO₂ ನೀರಿನಲ್ಲಿ ಏಕೆ ಕರಗುವುದಿಲ್ಲ?",
  "x.water":"ಕ್ಯಾಲ್ಸಿಯಂ ನೀರಿನಲ್ಲಿ ಸ್ಥಿರವಾಗಿ ಗುಳ್ಳೆ ಬಿಡುತ್ತದೆ, ನೀರು ಮಬ್ಬಾಗುತ್ತದೆ: ಕ್ಯಾಲ್ಸಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ (ಸುಣ್ಣದ ನೀರು) ಸ್ವಲ್ಪವೇ ವಿಲೇಯ. ಮೆಗ್ನೀಸಿಯಂಗೆ ಆವಿ ಬೇಕು; ಬೇರಿಯಂ ವೇಗವಾಗಿ ಕ್ರಿಯಿಸುತ್ತದೆ.",
  "x.barium":"ಬೇರಿಯಂ ಸಲ್ಫೇಟ್ ಅಷ್ಟು ಅವಿಲೇಯವಾಗಿರುವುದರಿಂದ ಕರುಳಿನ ಮೂಲಕ ಹೋಗಿ ಕ್ಷ-ಕಿರಣದಲ್ಲಿ ಅದನ್ನು ತೋರಿಸುತ್ತದೆ (ಬೇರಿಯಂ ಊಟ). ಆಮ್ಲೀಕೃತ ಬೇರಿಯಂ ಕ್ಲೋರೈಡ್ ಸಲ್ಫೇಟ್ ಅಯಾನ್‌ನ ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ.",
  "x.pool":"ಕ್ಲೋರಿನ್ ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಈಜುಕೊಳಗಳಲ್ಲಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳನ್ನು ಕೊಲ್ಲುತ್ತದೆ. ಪ್ರಬಲ ಉತ್ಕರ್ಷಕವಾದ್ದರಿಂದ ಕ್ಲೋರಿನ್ ನೀರು ಬ್ರೋಮೈಡ್ ದ್ರಾವಣವನ್ನು ಕಿತ್ತಳೆ ಮಾಡುತ್ತದೆ (ಬ್ರೋಮಿನ್ ಉಂಟಾಗುತ್ತದೆ).",
  "x.test":"ತೆಳು ನೈಟ್ರಿಕ್ ಆಮ್ಲ, ನಂತರ ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ಸೇರಿಸಿ: ಬಿಳಿ AgCl, ಕೆನೆ ಬಣ್ಣದ AgBr, ಹಳದಿ AgI. ಅಮೋನಿಯಾ ದ್ರಾವಣ ಅವನ್ನು ಬೇರ್ಪಡಿಸುತ್ತದೆ. ಶಿಕ್ಷಕರು ಮಾಡುತ್ತಾರೆ ಅಥವಾ ಅನುಕರಣೆ.",
  "x.flare":"ಮೆಗ್ನೀಸಿಯಂ ಕಣ್ಣು ಕುಕ್ಕುವ ಬಿಳಿ ಜ್ವಾಲೆಯೊಂದಿಗೆ ಉರಿದು ಬಿಳಿ MgO ಕೊಡುತ್ತದೆ, ಅದು ಪ್ರತ್ಯಾಮ್ಲೀಯ ದ್ರಾವಣ (pH ಸುಮಾರು 9) ಮಾಡುತ್ತದೆ: ಜ್ವಾಲೆ ದೀಪಗಳಲ್ಲಿ, ಹಿಂದೆ ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್‌ನಲ್ಲಿ ಬಳಕೆ.",
  "x.acid":"ಸಲ್ಫರ್ ಇರುವ ಇಂಧನ ಉರಿಸಿದರೆ SO₂ ಬಿಡುಗಡೆಯಾಗಿ ಮಳೆಯಲ್ಲಿ ಕರಗಿ ಆಮ್ಲೀಯಗೊಳಿಸುತ್ತದೆ (ಆಮ್ಲ ಮಳೆ). ವಿದ್ಯುತ್ ಸ್ಥಾವರಗಳಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ ಆಕ್ಸೈಡ್ ಅಥವಾ ಕಾರ್ಬೊನೇಟ್ ಅದನ್ನು ತೆಗೆಯುತ್ತದೆ.",
  "safe":"ಸುರಕ್ಷತೆ: ಈ ಕ್ರಿಯೆಗಳನ್ನು ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಅಥವಾ ಅನುಕರಣೆಯಾಗಿ ತೋರಿಸಲಾಗಿದೆ; ಮನೆಯಲ್ಲಿ ಎಂದೂ ರಾಸಾಯನಿಕಗಳನ್ನು ಬೆರೆಸಬೇಡಿ.",
  "q1g2":"ಫಲಕದಲ್ಲಿ: {m} g {e} ನೀರಿನೊಂದಿಗೆ ಪೂರ್ಣವಾಗಿ ಕ್ರಿಯಿಸುತ್ತದೆ. ಸಮೀಕರಣ ಬರೆದು ಕೋಣೆ ಸ್ಥಿತಿಯಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ಗಾತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ (ಪ್ರತಿ ಮೋಲ್‌ಗೆ 24 dm³).",
  "q1g7":"ಫಲಕದಲ್ಲಿ: {y} ಇರುವ {m} g ಸೋಡಿಯಂ ಹ್ಯಾಲೈಡ್ ದ್ರಾವಣಕ್ಕೆ ಹೆಚ್ಚುವರಿ ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ಸೇರಿಸಲಾಗಿದೆ. ಅವಕ್ಷೇಪದ ಬಣ್ಣ ಮತ್ತು ದ್ರವ್ಯರಾಶಿ ಎಷ್ಟು?",
  "q1p3":"ಫಲಕದಲ್ಲಿ: {m} g {e} ಆಕ್ಸಿಜನ್‌ನಲ್ಲಿ ಪೂರ್ಣವಾಗಿ ಉರಿಯುತ್ತದೆ. ಆಕ್ಸೈಡ್ ಹೆಸರು, ದ್ರವ್ಯರಾಶಿ ಹೇಳಿ, ಅದು ಆಮ್ಲೀಯವೋ ಪ್ರತ್ಯಾಮ್ಲೀಯವೋ ಉಭಯಧರ್ಮೀಯವೋ ಹೇಳಿ.",
  "q2":"{a} ಮತ್ತು {b} ಯಲ್ಲಿ ಯಾವುದರ ಮೊದಲ ಅಯಾನೀಕರಣ ಶಕ್ತಿ ಹೆಚ್ಚು? ವಿವರಿಸಿ.",
  "q3":"{x}, {y} ಇರುವ ದ್ರಾವಣದೊಂದಿಗೆ ಕ್ರಿಯಿಸುತ್ತದೆಯೇ? ಹೌದಾದರೆ ಅಯಾನಿಕ ಸಮೀಕರಣ ಬರೆಯಿರಿ.",
  "q4":"ಒಂದು ಹ್ಯಾಲೈಡ್ ದ್ರಾವಣವನ್ನು ಆಮ್ಲೀಕರಿಸಿ ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್ ಸೇರಿಸಿದಾಗ {ppt} ಅವಕ್ಷೇಪ ಉಂಟಾಗಿ {nh3}. ಯಾವ ಹ್ಯಾಲೈಡ್ ಅಯಾನ್ ಇದೆ?",
  "q5":"{ox} ನೀರಿನೊಂದಿಗೆ ಕ್ರಿಯಿಸುವ ಸಮೀಕರಣ ಬರೆದು ಅಂದಾಜು pH ಹೇಳಿ.",
  "q6.acid":"ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲದೊಂದಿಗೆ Al₂O₃ ಪ್ರತ್ಯಾಮ್ಲವಾಗಿ ವರ್ತಿಸುವ ಸಮೀಕರಣ ಬರೆಯಿರಿ.",
  "q6.base":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ ದ್ರಾವಣದೊಂದಿಗೆ Al₂O₃ ಆಮ್ಲವಾಗಿ ವರ್ತಿಸುವ ಸಮೀಕರಣ ಬರೆಯಿರಿ.",
  "s2":"ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ: ದೊಡ್ಡ ಪರಮಾಣು, ಹೆಚ್ಚು ಕವಚ → ಹೊರ ಎಲೆಕ್ಟ್ರಾನ್ ತೆಗೆಯುವುದು ಸುಲಭ","s3.yes":"{x} ಗುಂಪಿನಲ್ಲಿ {y} ಗಿಂತ ಮೇಲೆ → ಪ್ರಬಲ ಉತ್ಕರ್ಷಕ → ಸ್ಥಾನಪಲ್ಲಟ","s3.no":"{x}, {y} ಯ ಹ್ಯಾಲೋಜನ್‌ಗಿಂತ ಕೆಳಗೆ → ದುರ್ಬಲ ಉತ್ಕರ್ಷಕ → ಕ್ರಿಯೆ ಇಲ್ಲ","s4":"ಬಣ್ಣ ಮತ್ತು ಅಮೋನಿಯಾ ಪರೀಕ್ಷೆ ಹೊಂದುತ್ತವೆ","s6":"ಉಭಯಧರ್ಮೀಯ: ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲ ಎರಡರೊಂದಿಗೂ ಕ್ರಿಯೆ",
  "c.demo":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ / ಅನುಕರಣೆ","c.down":"ಗುಂಪಿನಲ್ಲಿ ಕೆಳಗೆ","c.across":"ಆವರ್ತದಲ್ಲಿ ಮುಂದೆ","c.agno3":"+ AgNO₃","c.nh3":"+ NH₃(aq)","c.halide":"ಹ್ಯಾಲೈಡ್ ದ್ರಾವಣ","c.noreact":"ಕ್ರಿಯೆ ಇಲ್ಲ","c.react":"ಕ್ರಿಯೆ","c.oxide":"ಆಕ್ಸೈಡ್",
  "c.sg2":"ಗುಂಪು 2 ರಲ್ಲಿ ಕೆಳಗೆ: ದೊಡ್ಡ ಪರಮಾಣು → ನೀರಿನೊಂದಿಗೆ ವೇಗದ ಕ್ರಿಯೆ","c.sg7":"ಹ್ಯಾಲೋಜನ್‌ಗಳಲ್ಲಿ ಕೆಳಗೆ: ದುರ್ಬಲ ಉತ್ಕರ್ಷಕ; Ag⁺ ನಿಂದ ಹ್ಯಾಲೈಡ್ ಗುರುತು","c.sp3":"ಆವರ್ತ 3 ಆಕ್ಸೈಡ್‌ಗಳು: ಪ್ರತ್ಯಾಮ್ಲೀಯ → ಉಭಯಧರ್ಮೀಯ → ಆಮ್ಲೀಯ"
 }
};
Object.values(I18N).forEach(t=>Object.keys(t).forEach(k=>{ t[k]=F(t[k]).replace(/\bmol\b/g,MOL); }));
TB.topic({
id:ID, subj:'chem', ord:24.5, short:"X₂ + 2Y⁻ → 2X⁻ + Y₂",
hint:[],
route:[{re:'group 2(?!\\d)|group ii\\b|group 7(?!\\d)|group vii\\b|group 17|halide|period 3 (oxide|element|chloride)|alkaline earth|barium (meal|sulfate|sulphate)|amphoteric|grupo 2|grupo 17|haluro|óxidos del periodo 3|alcalinot[eé]rre|anf[oó]ter', s:16},{kw:'gcx', s:16}],
formula:F('M + 2H₂O → M(OH)₂ + H₂ · X₂ + 2Y⁻ → 2X⁻ + Y₂ · Ag⁺ + X⁻ → AgX(s) · Na₂O → Al₂O₃ → SO₂'),
params:{ md:{l:'p.md',choice:MODES}, m:{l:'p.m',u:'g',min:0.1,max:5,step:0.01,kind:'mass'}, e2:{l:'p.e2',choice:E2}, hx:{l:'p.hx',choice:HX}, hd:{l:'p.hd',choice:HD}, e3:{l:'p.e3',choice:E3} },
examples:[
  {id:'water',set:{md:MODES[0],m:0.4,e2:'Ca',hx:'Cl₂',hd:'Br⁻',e3:'Na'}},
  {id:'barium',set:{md:MODES[0],m:1,e2:'Ba',hx:'Cl₂',hd:'Br⁻',e3:'Na'}},
  {id:'pool',set:{md:MODES[1],m:1,e2:'Mg',hx:'Cl₂',hd:'Br⁻',e3:'Na'}},
  {id:'test',set:{md:MODES[1],m:1.5,e2:'Mg',hx:'Br₂',hd:'I⁻',e3:'Na'}},
  {id:'flare',set:{md:MODES[2],m:2.43,e2:'Mg',hx:'Cl₂',hd:'Br⁻',e3:'Mg'}},
  {id:'acid',set:{md:MODES[2],m:3.2,e2:'Mg',hx:'Cl₂',hd:'Br⁻',e3:'S'}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.md'),tx('mode.'+r.md)]], g=r.g, o=r.o;
  if(r.md==='g2') v.push([tx('p.e2'),r.e2],[tx('v.r'),g[1]+' pm'],[tx('v.ie'),g[2]+' kJ/'+MOL],[tx('v.mp'),g[3]+' °C'],[tx('v.oh'),fmt(g[4],4)+' g/100 g'],[tx('v.so4'),fmt(g[5],5)+' g/100 g'],[tx('v.vH'),fmt(r.vH)+' cm³']);
  else if(r.md==='g7') v.push([tx('p.hx')+' + '+tx('p.hd'),r.hx+' + '+r.hd],[tx('v.disp'),tx(r.disp?'yes':'no')],[tx('v.chi'),fmt(r.X[0],1)],[tx('v.ppt'),F('Ag'+r.hd.replace('⁻',''))+' · '+tx('ppt.'+r.Y[3])],[tx('v.nh3'),tx('nh3.'+r.Y[3])],[tx('v.mAg'),fmt(r.mAg,3)+' g']);
  else v.push([tx('p.e3'),r.e3],[tx('v.ox'),F(o[1])],[tx('v.str'),tx('str.'+o[5])],[tx('v.mpo'),o[4]+' °C'],[tx('v.ph'),o[6]==null?tx('insol'):'≈ '+o[6]],[tx('v.chr'),tx('chr.'+o[7])],[tx('v.mOx'),fmt(r.mOx,3)+' g']);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=r.md, ms=fmt(r.ms), out=[], S=(k,v)=>tx('sw.'+k,v), NM=e=>S('nm_'+e), HK={'Cl₂':'cl','Br₂':'br','I₂':'i','Cl⁻':'cl','Br⁻':'br','I⁻':'i'};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); element, halogen and halide names are keys too (nm_*, hn_*, hC_*, xn_*).
  if(m==='g2'){ const e=NM(r.e2), mm=r.n2*1000;
    out.push((ex.id==='barium'?S('own_barium')+' ':ex.id==='water'?S('own_water')+' ':'')+S('g2a',{m:ms,e}));
    out.push(S('g2b'));
    out.push(S('g2c',{mg:fmt(r.ms*1000),a:r.g[0],mm:fmt(mm)}));
    out.push(S('g2d',{mm:fmt(mm),v:fmt(r.vH)})+(r.e2==='Mg'?' '+S('g2mg'):''));
    if(ex.id==='barium') out.push(S(r.e2==='Ba'?'baYes':'baNo'));
    out.push(S('g2try')); }
  else if(m==='g7'){ const hk=HK[r.hx], dk=HK[r.hd], h=S('hn_'+hk), x=S('xn_'+dk), mm=r.nX*1000, col=tx('ppt.'+r.Y[3]);
    out.push((ex.id==='pool'&&r.hx==='Cl₂'?S('own_pool')+' ':ex.id==='test'?S('own_test')+' ':'')+S('g7a',{h,x,hd:r.hd,m:ms}));
    out.push(S('g7b'));
    out.push(r.disp?S(r.Y[3]==='br'?'dispO':'dispB',{hc:S('hC_'+hk),h2:S('hn_'+dk),x})
      :r.hx.replace('₂','')===r.hd.replace('⁻','')?S('same'):S('weak',{hc:S('hC_'+hk),h2:S('hn_'+dk)}));
    out.push(S('ppt',{col,mg:fmt(r.ms*1000),a:r.Y[0],mm:fmt(mm),b:r.Y[1],x,mga:fmt(r.mAg*1000),g:fmt(r.mAg,3)}));
    out.push(S('g7try')); }
  else { const e=NM(r.e3), o=r.o, ox=F(o[1]), mm=r.n3*1000, ph=o[6];
    out.push((ex.id==='flare'&&r.e3==='Mg'?S('own_flare')+' ':ex.id==='acid'&&r.e3==='S'?S('own_acid')+' ':'')+S('p3a',{m:ms,e,ox}));
    out.push(S('p3b',{phu:'pH'}));
    out.push(S(o[2]>1?'p3cN':'p3c1',{mg:fmt(r.ms*1000),a:o[0],mm:fmt(mm),ox,k:o[2],e,b:o[3],div:o[2]>1?' ÷ '+o[2]:'',mgo:fmt(r.mOx*1000),g:fmt(r.mOx,3)}));
    out.push(ph==null?S('insol',{ox,phu:'pH'})+' '+S(r.e3==='Al'?'amph':'stillAcid')
      :S('ph',{ox,ph,chr:tx('chr.'+o[7]),phu:'pH'})+(ph>=13?' '+S('caustic'):ph<=1?' '+S('strong'):''));
    out.push(S('p3try',{phu:'pH'})); }
  return out; },
talk(p,r,ex){ const g=r.g, o=r.o;
  const a={e:r.e2,r:g[1],ie:g[2],m:fmt(r.ms),v:fmt(r.vH),x:r.hx,y:r.hd,d:tx(r.disp?'c.react':'c.noreact')+(r.disp?' → '+r.hd.replace('⁻','')+'₂':''),chi:fmt(r.X[0],1),ppt:tx('ppt.'+r.Y[3]),nh3:tx('nh3.'+r.Y[3]),
    ox:F(o[1]),str:tx('str.'+o[5]),mp:o[4],chr:tx('chr.'+o[7]),ph:o[6]==null?tx('insol'):'pH ≈ '+o[6],mo:fmt(r.mOx,3)};
  if(r.md==='p3') a.e=r.e3;
  const m=r.md; return [tx(m+'1',a),tx(m+'2'),tx('ask.'+m),tx('x.'+ex.id),tx('safe')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, done=t>=999, u=done?0.7:(t%4)/4, ink=THEME.ink;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15); label(c,'⚠ '+tx('c.demo'),316,420,THEME.fric,12);
  const tube=(x,y,w,h,liq,lvl)=>{ c.fillStyle=liq; c.fillRect(x+3,y+h*(1-lvl),w-6,h*lvl-3); c.strokeStyle=ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+h-w/2); c.arc(x+w/2,y+h-w/2,w/2,Math.PI,0,true); c.lineTo(x+w,y); c.stroke(); };
  if(m==='g2'){
    // the four Group 2 atoms to scale; the chosen one reacts with water in a beaker
    E2.forEach((e,i)=>{ const g=G2[e], x=70+i*130, rad=g[1]/8, sel=e===r.e2; c.fillStyle=sel?'#ffcc80':'rgba(200,200,200,0.35)'; c.beginPath(); c.arc(x,100,rad,0,7); c.fill(); if(sel){ c.strokeStyle=THEME.force; c.lineWidth=3; c.stroke(); } c.fillStyle='#263238'; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,x,100);
      label(c,g[1]+' pm',x,140,THEME.muted,11); });
    arrow(c,60,170,560,170,THEME.gold,null,3); label(c,tx('c.down')+' →',310,190,THEME.gold,12);
    const bx=210, by=230; c.fillStyle='rgba(79,195,247,0.25)'; c.fillRect(bx,by+40,200,130); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx,by+170); c.lineTo(bx+200,by+170); c.lineTo(bx+200,by); c.stroke();
    c.fillStyle='rgba(255,255,255,'+(0.1+0.4*clamp(r.g[4],0,4)/4)+')'; c.fillRect(bx+3,by+42,194,125);
    c.fillStyle='#9e9e9e'; c.fillRect(bx+90,by+150,20,14); const rate=r.g[6], nb=Math.round(4+rate*20);
    for(let i=0;i<nb;i++){ const s=((t*(0.4+rate*1.6)+i/nb)%1), x=bx+70+((i*37)%60), y=by+150-s*110; c.strokeStyle='#e3f2fd'; c.lineWidth=1.5; c.beginPath(); c.arc(x,y,3+(i%3),0,7); c.stroke(); }
    label(c,F(r.e2+' + 2H₂O → '+r.e2+'(OH)₂ + H₂'),310,by+20,ink,13);
    // right panel: trend bars
    const bars=(y0,key,idx,max,unit)=>{ label(c,tx(key),788,y0,ink,12); E2.forEach((e,i)=>{ const v=G2[e][idx], w=clamp(v/max,0,1)*200; c.fillStyle=e===r.e2?THEME.gold:THEME.muted; c.fillRect(690,y0+16+i*16,w,12); c.fillStyle=ink; c.font='700 11px '+CF; c.textAlign='left'; c.fillText(e,664,y0+26+i*16); }); };
    bars(72,'v.r',1,240); bars(162,'v.ie',2,800); bars(252,'v.mp',3,900);
    label(c,F('M(OH)₂ ↑ · MSO₄ ↓'),788,350,THEME.vel,13); label(c,'V(H₂) = '+fmt(r.vH)+' cm³',788,390,THEME.good,13);
  } else if(m==='g7'){
    // halogen tubes, a displacement tube and the silver nitrate test
    Object.keys(G7).forEach((h,i)=>{ const x=50+i*70, d=G7[h]; tube(x,60,34,110,d[2],0.7); label(c,h,x+17,190,h===r.hx?THEME.gold:ink,13); });
    arrow(c,40,214,320,214,THEME.gold,null,3); label(c,tx('c.down'),180,232,THEME.gold,11);
    // displacement
    const k=done?1:clamp(u*1.5,0,1), res=r.disp?{cl:'#c5e1a5',br:'#ef6c00',i:'#6d4c41'}[r.Y[3]]:'#e0f7fa';
    const mix=r.disp?res:'#e0f7fa'; tube(400,60,44,130,k<0.5?'#e0f7fa':mix,0.65); label(c,tx('c.halide')+' '+r.hd,422,206,ink,12);
    if(!done){ c.fillStyle=G7[r.hx][2]; for(let i=0;i<4;i++){ const y=40+((t*60+i*15)%60); c.beginPath(); c.arc(422,y,4,0,7); c.fill(); } }
    label(c,'+ '+r.hx,422,40,ink,13); label(c,r.disp?tx('c.react')+': '+F(r.hx.replace('₂','')+'₂ + 2'+r.hd.replace('⁻','')+'⁻ → 2'+r.hx.replace('₂','')+'⁻ + '+r.hd.replace('⁻','')+'₂'):tx('c.noreact'),316,262,r.disp?THEME.good:THEME.muted,13);
    // silver nitrate test (right panel)
    const pk=done?1:clamp(u*2,0,1); tube(700,90,46,140,'#eceff1',0.6); c.fillStyle=r.Y[2]; c.fillRect(704,210-40*pk,38,36*pk); c.strokeStyle='#9e9e9e'; c.lineWidth=1; c.strokeRect(704,210-40*pk,38,36*pk);
    label(c,tx('c.agno3'),723,70,ink,12); label(c,F('Ag'+r.hd.replace('⁻','')),790,150,ink,14);
    tube(840,90,46,140,r.Y[3]==='i'?'#fff9c4':'#eceff1',0.6); if(r.Y[3]==='i'){ c.fillStyle=r.Y[2]; c.fillRect(844,190,38,20); }
    label(c,tx('c.nh3'),863,70,ink,12); label(c,tx('ppt.'+r.Y[3]),788,270,THEME.gold,14); label(c,tx('nh3.'+r.Y[3]),788,306,ink,11);
    label(c,'m = '+fmt(r.mAg,3)+' g',788,350,THEME.good,13);
    readout(c,[F('Ag⁺ + '+r.hd+' → Ag'+r.hd.replace('⁻','')+'(s)')],24,300);
  } else {
    // Period 3 row with oxides coloured by universal indicator; the chosen element burns
    E3.forEach((e,i)=>{ const o=P3[e], x=60+i*92, sel=e===r.e3; c.fillStyle=sel?'#ffe082':'rgba(200,200,200,0.3)'; rr(c,x-34,60,68,54,8); c.fill(); c.fillStyle='#263238'; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,x,87);
      c.fillStyle=phCol(o[6]); rr(c,x-34,124,68,30,6); c.fill(); label(c,F(o[1]),x,170,sel?THEME.gold:ink,11); c.fillStyle='#fff'; c.font='800 12px '+CF; c.fillText(o[6]==null?'—':'pH '+o[6],x,139); });
    arrow(c,40,196,580,196,THEME.gold,null,3); label(c,tx('c.across'),310,214,THEME.gold,11);
    // gas jar with burning element
    const jx=170, jy=240; c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(jx,jy,120,160); c.fillStyle='rgba(144,202,249,0.12)'; c.fillRect(jx+2,jy+2,116,156);
    const fc={Na:'#ffb300',Mg:'#ffffff',Al:'#fff9c4',Si:'#ffe0b2',P:'#fff59d',S:'#42a5f5'}[r.e3], fl=done?1:0.8+0.2*Math.sin(t*12);
    const gl=c.createRadialGradient(jx+60,jy+90,2,jx+60,jy+90,40*fl); gl.addColorStop(0,fc); gl.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=gl; c.beginPath(); c.arc(jx+60,jy+90,40*fl,0,7); c.fill();
    label(c,F(r.e3+' + O₂ → '+r.o[1]),jx+60,jy-10,ink,13);
    const o=r.o; label(c,tx('str.'+o[5]),450,260,ink,13); label(c,o[4]+' °C',450,296,THEME.muted,12); label(c,tx('chr.'+o[7]),450,332,phCol(o[6]),15); label(c,o[6]==null?tx('insol'):'pH ≈ '+o[6],450,366,ink,12);
    // right panel: oxide melting points across the period
    E3.forEach((e,i)=>{ const mp=P3[e][4], h=clamp((mp+100)/3000,0.02,1)*220, x=664+i*44; c.fillStyle=e===r.e3?THEME.gold:THEME.muted; c.fillRect(x,330-h,30,h); c.fillStyle=ink; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(e,x+15,350); });
    label(c,tx('v.mpo'),788,80,ink,12); label(c,'m = '+fmt(r.mOx,3)+' g',788,390,THEME.good,13);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'+m),480,486,900);
},
problems(p,r,ex){ const m=r.md, cur={from:true};
  if(m==='g2'){ cur.q=tx('q1g2',{m:fmt(r.ms),e:r.e2}); cur.steps=[F(r.e2+' + 2H₂O → '+r.e2+'(OH)₂ + H₂'),'n = '+fmt(r.ms)+' ÷ '+r.g[0]+' = '+fmt(r.n2,4)+' '+MOL,'V = '+fmt(r.n2,4)+' × 24 000 cm³']; cur.ans='V(H₂) = '+fmt(r.vH)+' cm³'; }
  else if(m==='g7'){ const ag=F('Ag'+r.hd.replace('⁻','')); cur.q=tx('q1g7',{m:fmt(r.ms),y:r.hd}); cur.steps=[F('Ag⁺ + '+r.hd+' → '+ag+'(s)'),'n = '+fmt(r.ms)+' ÷ '+r.Y[0]+' = '+fmt(r.nX,4)+' '+MOL,'m = '+fmt(r.nX,4)+' × '+r.Y[1]]; cur.ans=tx('ppt.'+r.Y[3])+' '+ag+', '+fmt(r.mAg,3)+' g'; }
  else { const o=r.o; cur.q=tx('q1p3',{m:fmt(r.ms),e:r.e3}); cur.steps=['n = '+fmt(r.ms)+' ÷ '+o[0]+' = '+fmt(r.n3,4)+' '+MOL,F(o[1])+': n ÷ '+o[2]+' × '+o[3]]; cur.ans=F(o[1])+', '+fmt(r.mOx,3)+' g, '+tx('chr.'+o[7]); }
  const [a2,b2]=pick([['Mg','Ca'],['Ca','Ba'],['Sr','Mg'],['Ba','Ca']]), hi2=G2[a2][2]>G2[b2][2]?a2:b2;
  const q2={q:tx('q2',{a:a2,b:b2}),steps:[a2+': '+G2[a2][2]+' kJ/'+MOL+' · '+b2+': '+G2[b2][2]+' kJ/'+MOL,tx('s2')],ans:hi2};
  const [x3,y3]=pick([['Cl₂','Br⁻'],['Cl₂','I⁻'],['Br₂','I⁻'],['Br₂','Cl⁻'],['I₂','Br⁻']]), d3=G7[x3][3]<HAL[y3][4], xa=x3.replace('₂',''), ya=y3.replace('⁻','');
  const q3={q:tx('q3',{x:x3,y:y3}),steps:[tx(d3?'s3.yes':'s3.no',{x:x3,y:y3}),d3?F(x3+' + 2'+y3+' → 2'+xa+'⁻ + '+ya+'₂'):'—'],ans:d3?F(x3+' + 2'+y3+' → 2'+xa+'⁻ + '+ya+'₂'):tx('c.noreact')};
  const y4=pick(HD), Y4=HAL[y4];
  const q4={q:tx('q4',{ppt:tx('ppt.'+Y4[3]),nh3:tx('nh3.'+Y4[3])}),steps:[F('Ag⁺ + '+y4+' → Ag'+y4.replace('⁻','')+'(s)'),tx('s4')],ans:y4};
  const [ox5,eq5,ph5]=pick([['Na₂O','Na₂O + H₂O → 2NaOH','14'],['MgO','MgO + H₂O → Mg(OH)₂','9'],['SO₂','SO₂ + H₂O → H₂SO₃','2–3'],['P₄O₁₀','P₄O₁₀ + 6H₂O → 4H₃PO₄','0–1'],['SO₃','SO₃ + H₂O → H₂SO₄','0–1']]);
  const q5={q:tx('q5',{ox:F(ox5)}),steps:[F(eq5),'pH ≈ '+ph5],ans:F(eq5)+'; pH ≈ '+ph5};
  const k6=pick(['acid','base']), eq6=k6==='acid'?'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O':'Al₂O₃ + 2NaOH + 3H₂O → 2NaAl(OH)₄';
  const q6={q:tx('q6.'+k6),steps:[tx('s6'),F(eq6)],ans:F(eq6)};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const mk=['p3','g7','g2'].find(k=>has(q,KW['m'+k])), md=mk?MK.indexOf(mk):-1; if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const el=(grp,list,key)=>{ for(const e of list){ if(has(q,KW[grp+e.replace(/[₂⁻]/g,'')])) { setP(key,e); return true; } } return false; };
  el('e',E2,'e2'); el('h',HX,'hx'); el('i',HD,'hd'); el('e',E3,'e3');
  const g=x.byKind('mass')[0]; if(g){ setP('m',g.v*g.f*1000,tx('p.m')+' = '+fmt(g.v*g.f*1000)+' g'); g.kind='used'; } },
tests:[
  ["en","group 2 metals: calcium reacting with water in a teacher demo, 0.4 g","water",{"md":"2 · Be–Ba","e2":"Ca","m":0.4}],
  ["en","barium meal: why is barium sulfate insoluble? group 2 sulfate solubility","barium",{"md":"2 · Be–Ba","e2":"Ba"}],
  ["en","group 7 displacement: chlorine water added to potassium bromide in water treatment","pool",{"md":"7 · F–I","hx":"Cl₂","hd":"Br⁻"}],
  ["en","silver nitrate test for halide ions: iodide gives a yellow precipitate","test",{"md":"7 · F–I","hd":"I⁻"}],
  ["en","period 3 oxides: magnesium flare burning 2.43 g of magnesium, basic oxide","flare",{"md":"3 · Na–Ar","e3":"Mg","m":2.43}],
  ["en","period 3 acidic oxide: sulfur burns to sulfur dioxide, acid rain","acid",{"md":"3 · Na–Ar","e3":"S"}],
  ["es","grupo 2: calcio con agua, demostración del profesor","water",{"e2":"Ca"}],
  ["es","prueba del nitrato de plata para haluros: yoduro","test",{"hd":"I⁻"}],
  ["hi","वर्ग 2: कैल्शियम और जल, शिक्षक प्रदर्शन","water",{"e2":"Ca"}],
  ["hi","हैलाइडों का सिल्वर नाइट्रेट परीक्षण: आयोडाइड","test",{"hd":"I⁻"}],
  ["te","ఆవర్తనం 3 ఆక్సైడ్‌లు: సల్ఫర్ డయాక్సైడ్ ఆమ్ల ఆక్సైడ్","acid",{"md":"3 · Na–Ar","e3":"S"}],
  ["te","బేరియం మీల్: బేరియం సల్ఫేట్ గ్రూపు 2","barium",{"e2":"Ba"}],
  ["ta","ஹாலஜன் இடப்பெயர்ச்சி: குளோரின் நீர் புரோமைடு, நீர் சுத்திகரிப்பு","pool",{"md":"7 · F–I","hx":"Cl₂","hd":"Br⁻"}],
  ["ta","வரிசை 3 ஆக்சைடுகள்: மெக்னீசிய எரிசுடர்","flare",{"e3":"Mg"}],
  ["kn","ಗುಂಪು 2: ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ನೀರು, ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ","water",{"e2":"Ca"}],
  ["kn","ಆವರ್ತ 3: ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್ ಆಮ್ಲೀಯ ಆಕ್ಸೈಡ್","acid",{"e3":"S"}]
],
i18n:I18N,
kw:{
  en:{law:["group 2 ","alkaline earth","group 7 ","halogens","halide ions","silver nitrate test","period 3 oxide","amphoteric","acidic oxide","basic oxide"],
    ex:{water:["calcium reacting with water","calcium and water","reacting with water"],barium:["barium meal","barium sulfate","barium sulphate"],pool:["water treatment","chlorine water","swimming pool"],test:["silver nitrate test","halide test","halide ions","precipitate"],flare:["magnesium flare","flare","magnesium burning"],acid:["sulfur dioxide","sulphur dioxide","acid rain"]},
    gcx:["group 2 ","group 7 ","halide","silver nitrate test","period 3 oxide","amphoteric","alkaline earth","barium sulfate","barium meal","acidic oxide","basic oxide"],
    mg2:["group 2","alkaline earth","barium","calcium","with water"],mg7:["group 7","halogen","halide","silver nitrate","displacement","chlorine water"],mp3:["period 3","oxide"],
    eMg:["magnesium"],eCa:["calcium"],eSr:["strontium"],eBa:["barium"],hCl:["chlorine"],hBr:["bromine"],hI:["iodine"],iCl:["chloride"],iBr:["bromide"],iI:["iodide"],eNa:["sodium"],eAl:["aluminium","aluminum"],eSi:["silicon"],eP:["phosphorus"],eS:["sulfur","sulphur"]},
  es:{law:["grupo 2","alcalinotérreo","halógenos","iones haluro","prueba del nitrato de plata","óxidos del periodo 3","anfótero","óxido ácido","óxido básico"],
    ex:{water:["calcio con agua","calcio y agua"],barium:["papilla de bario","sulfato de bario"],pool:["tratamiento del agua","agua de cloro","piscina"],test:["prueba del nitrato de plata","haluros"],flare:["bengala","magnesio arde"],acid:["dióxido de azufre","lluvia ácida"]},
    gcx:["grupo 2","haluro","prueba del nitrato de plata","óxidos del periodo 3","anfótero","alcalinotérreo","sulfato de bario","halógeno"],
    mg2:["grupo 2","alcalinotérreo","bario","calcio"],mg7:["halógeno","haluro","nitrato de plata","desplazamiento"],mp3:["periodo 3","óxido"],
    eMg:["magnesio"],eCa:["calcio"],eSr:["estroncio"],eBa:["bario"],hCl:["cloro"],hBr:["bromo"],hI:["yodo"],iCl:["cloruro"],iBr:["bromuro"],iI:["yoduro"],eNa:["sodio"],eAl:["aluminio"],eSi:["silicio"],eP:["fósforo"],eS:["azufre"]},
  hi:{law:["वर्ग 2","क्षारीय मृदा","हैलोजन","हैलाइड","सिल्वर नाइट्रेट","आवर्त 3","उभयधर्मी","अम्लीय ऑक्साइड","क्षारीय ऑक्साइड"],
    ex:{water:["कैल्शियम और जल","जल से अभिक्रिया"],barium:["बेरियम मील","बेरियम सल्फ़ेट"],pool:["जल शोधन","क्लोरीन जल","तरणताल"],test:["सिल्वर नाइट्रेट","हैलाइडों"],flare:["फ़्लेयर","मैग्नीशियम जलना"],acid:["सल्फ़र डाइऑक्साइड","अम्ल वर्षा"]},
    gcx:["वर्ग 2","हैलाइड","सिल्वर नाइट्रेट","आवर्त 3","उभयधर्मी","क्षारीय मृदा","बेरियम सल्फ़ेट","बेरियम मील"],
    mg2:["वर्ग 2","बेरियम","कैल्शियम"],mg7:["हैलोजन","हैलाइड","सिल्वर नाइट्रेट","विस्थापन"],mp3:["आवर्त 3","ऑक्साइड"],
    eMg:["मैग्नीशियम"],eCa:["कैल्शियम"],eSr:["स्ट्रॉन्शियम"],eBa:["बेरियम"],hCl:["क्लोरीन"],hBr:["ब्रोमीन"],hI:["आयोडीन"],iCl:["क्लोराइड"],iBr:["ब्रोमाइड"],iI:["आयोडाइड"],eNa:["सोडियम"],eAl:["ऐलुमिनियम"],eSi:["सिलिकन"],eP:["फ़ॉस्फ़ोरस"],eS:["सल्फ़र"]},
  te:{law:["గ్రూపు 2","క్షార మృత్తిక","హాలోజన్","హాలైడ్","సిల్వర్ నైట్రేట్","ఆవర్తనం 3","ద్విస్వభావ","ఆమ్ల ఆక్సైడ్","క్షార ఆక్సైడ్"],
    ex:{water:["కాల్షియం, నీరు","నీటితో చర్య"],barium:["బేరియం మీల్","బేరియం సల్ఫేట్"],pool:["నీటి శుద్ధి","క్లోరిన్ నీరు","ఈత కొలను"],test:["సిల్వర్ నైట్రేట్","హాలైడ్‌లకు"],flare:["ఫ్లేర్","మెగ్నీషియం మండ"],acid:["సల్ఫర్ డయాక్సైడ్","ఆమ్ల వర్షం"]},
    gcx:["గ్రూపు 2","హాలైడ్","సిల్వర్ నైట్రేట్","ఆవర్తనం 3","ద్విస్వభావ","క్షార మృత్తిక","బేరియం సల్ఫేట్","బేరియం మీల్"],
    mg2:["గ్రూపు 2","బేరియం","కాల్షియం"],mg7:["హాలోజన్","హాలైడ్","సిల్వర్ నైట్రేట్","స్థానభ్రంశ"],mp3:["ఆవర్తనం 3","ఆక్సైడ్"],
    eMg:["మెగ్నీషియం"],eCa:["కాల్షియం"],eSr:["స్ట్రాన్షియం"],eBa:["బేరియం"],hCl:["క్లోరిన్"],hBr:["బ్రోమిన్"],hI:["అయోడిన్"],iCl:["క్లోరైడ్"],iBr:["బ్రోమైడ్"],iI:["అయోడైడ్"],eNa:["సోడియం"],eAl:["అల్యూమినియం"],eSi:["సిలికాన్"],eP:["ఫాస్ఫరస్"],eS:["సల్ఫర్"]},
  ta:{law:["தொகுதி 2","காரமண்","ஹாலஜன்","ஹாலைடு","வெள்ளி நைட்ரேட்","வரிசை 3","ஈரியல்பு","அமில ஆக்சைடு","கார ஆக்சைடு"],
    ex:{water:["கால்சியமும் நீரும்","நீருடன் வினை"],barium:["பேரியம் உணவு","பேரியம் சல்பேட்"],pool:["நீர் சுத்திகரிப்பு","குளோரின் நீர்","நீச்சல் குள"],test:["வெள்ளி நைட்ரேட்","ஹாலைடுகளுக்கு"],flare:["எரிசுடர்","மெக்னீசிய எரி"],acid:["சல்பர் டைஆக்சைடு","அமில மழை"]},
    gcx:["தொகுதி 2","ஹாலைடு","வெள்ளி நைட்ரேட்","வரிசை 3","ஈரியல்பு","காரமண்","பேரியம் சல்பேட்","ஹாலஜன் இடப்பெயர்ச்சி"],
    mg2:["தொகுதி 2","பேரியம்","கால்சியம்"],mg7:["ஹாலஜன்","ஹாலைடு","வெள்ளி நைட்ரேட்","இடப்பெயர்ச்சி"],mp3:["வரிசை 3","ஆக்சைடு"],
    eMg:["மெக்னீசிய"],eCa:["கால்சிய"],eSr:["ஸ்ட்ரான்சிய"],eBa:["பேரிய"],hCl:["குளோரின்"],hBr:["புரோமின்"],hI:["அயோடின்"],iCl:["குளோரைடு"],iBr:["புரோமைடு"],iI:["அயோடைடு"],eNa:["சோடிய"],eAl:["அலுமினிய"],eSi:["சிலிக்கான்"],eP:["பாஸ்பரஸ்"],eS:["சல்பர்"]},
  kn:{law:["ಗುಂಪು 2","ಕ್ಷಾರೀಯ ಮೃತ್ತಿಕಾ","ಹ್ಯಾಲೋಜನ್","ಹ್ಯಾಲೈಡ್","ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್","ಆವರ್ತ 3","ಉಭಯಧರ್ಮೀಯ","ಆಮ್ಲೀಯ ಆಕ್ಸೈಡ್","ಪ್ರತ್ಯಾಮ್ಲೀಯ ಆಕ್ಸೈಡ್"],
    ex:{water:["ಕ್ಯಾಲ್ಸಿಯಂ ಮತ್ತು ನೀರು","ನೀರಿನೊಂದಿಗೆ ಕ್ರಿಯೆ"],barium:["ಬೇರಿಯಂ ಊಟ","ಬೇರಿಯಂ ಸಲ್ಫೇಟ್"],pool:["ನೀರಿನ ಶುದ್ಧೀಕರಣ","ಕ್ಲೋರಿನ್ ನೀರು","ಈಜುಕೊಳ"],test:["ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್","ಹ್ಯಾಲೈಡ್‌ಗಳಿಗೆ"],flare:["ಜ್ವಾಲೆ ದೀಪ","ಮೆಗ್ನೀಸಿಯಂ ಜ್ವಾಲೆ"],acid:["ಸಲ್ಫರ್ ಡೈಆಕ್ಸೈಡ್","ಆಮ್ಲ ಮಳೆ"]},
    gcx:["ಗುಂಪು 2","ಹ್ಯಾಲೈಡ್","ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್","ಆವರ್ತ 3","ಉಭಯಧರ್ಮೀಯ","ಕ್ಷಾರೀಯ ಮೃತ್ತಿಕಾ","ಬೇರಿಯಂ ಸಲ್ಫೇಟ್","ಬೇರಿಯಂ ಊಟ"],
    mg2:["ಗುಂಪು 2","ಬೇರಿಯಂ","ಕ್ಯಾಲ್ಸಿಯಂ"],mg7:["ಹ್ಯಾಲೋಜನ್","ಹ್ಯಾಲೈಡ್","ಸಿಲ್ವರ್ ನೈಟ್ರೇಟ್","ಸ್ಥಾನಪಲ್ಲಟ"],mp3:["ಆವರ್ತ 3","ಆಕ್ಸೈಡ್"],
    eMg:["ಮೆಗ್ನೀಸಿಯಂ"],eCa:["ಕ್ಯಾಲ್ಸಿಯಂ"],eSr:["ಸ್ಟ್ರಾನ್ಷಿಯಂ"],eBa:["ಬೇರಿಯಂ"],hCl:["ಕ್ಲೋರಿನ್"],hBr:["ಬ್ರೋಮಿನ್"],hI:["ಅಯೋಡಿನ್"],iCl:["ಕ್ಲೋರೈಡ್"],iBr:["ಬ್ರೋಮೈಡ್"],iI:["ಅಯೋಡೈಡ್"],eNa:["ಸೋಡಿಯಂ"],eAl:["ಅಲ್ಯೂಮಿನಿಯಂ"],eSi:["ಸಿಲಿಕಾನ್"],eP:["ಫಾಸ್ಫರಸ್"],eS:["ಸಲ್ಫರ್"]}
}
});
})(window.TB);
