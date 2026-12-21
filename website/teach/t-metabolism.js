// Metabolism & Survival: metabolic rate and respirometers, oxygen delivery (heart chambers), conformers vs regulators, surviving
// adverse conditions (dormancy, hibernation, migration) and extremophiles — STEM Arcade Teacher Board topic. One file = one topic.
// Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='metabolism', tx=TB.tr(ID);
const MODES=['O₂ → 💧 mm','🐟 🐸 🐦 ❤️','🦎 ↔ 🐭','💤 🐻 🦅 🦠'], MK=['resp','heart','conf','surv'];
const AN=['🐟','🐸','🐦'], AK=['fish','amph','bird'], SV=['💤','🐻','🦅','🦠'], SK=['dorm','hib','mig','ext'];
const RAD=0.5, MIN='mi\u2060n', J='\u2060', F=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+J);   // capillary tube radius (mm)
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m];
  const d=clamp(+p.d||0,0,50), tm=clamp(+p.tm||1,1,60), ms=clamp(+p.m||1,1,100), V=Math.PI*RAD*RAD*d, rate=V/ms/tm*60;   // mm³ of O₂; mm³ per g per hour
  const ai=Math.max(0,AN.indexOf(p.an)), ak=AK[ai];
  const Te=clamp(+p.Te||20,-10,110), Tc=clamp(Te,-2,45), Tr=37, MRc=Math.pow(2,(clamp(Te,-2,40)-20)/10), MRr=Te<25?1+(25-Te)*0.06:Te>35?1+(Te-35)*0.08:1;
  const si=Math.max(0,SV.indexOf(p.sv)), sk=SK[si];
  const Tb=sk==='hib'?Math.max(2,Te+1):37, MRh=sk==='hib'?4:100, gr=Math.exp(-Math.pow((Te-72)/14,2)), gm=Math.exp(-Math.pow((Te-37)/10,2));
  return {m,md,d,tm,ms,V,rate,ai,ak,Te,Tc,Tr,MRc,MRr,si,sk,Tb,MRh,gr,gm}; }
const I18N={
 en:{
  "name":"Metabolism & Survival: Metabolic Rate, Conformers & Regulators, Hibernation, Migration, Extremophiles",
  "fsub":"metabolic rate = energy used per unit time, measured by O₂ used, CO₂ made or heat given out; respirometer: CO₂ absorbed by soda lime, so liquid movement = O₂ used, V = πr²d; conformers let body conditions follow the environment, regulators keep them steady at an energy cost; adverse conditions are survived by dormancy (hibernation, aestivation, daily torpor) or migration; extremophiles thrive in extreme heat, salt or acidity",
  "idea":"Every organism must balance energy in and energy out. Its metabolic rate can be measured with a respirometer (oxygen used) or a calorimeter (heat). High metabolic rates need efficient oxygen delivery, so birds and mammals have a four-chambered heart and complete double circulation. Conformers save energy but are limited to stable habitats; regulators can live almost anywhere but pay for it. When conditions are too harsh, organisms reduce metabolism (dormancy, hibernation) or leave (migration); extremophiles have enzymes that work where others denature.",
  "p.md":"what to show","p.d":"liquid movement d","p.tm":"time","p.m":"mass of organisms","p.an":"animal","p.Te":"outside temperature","p.sv":"strategy",
  "ex.peas":"🌱 Germinating peas in a respirometer","ex.fish":"🐟 Fish, frog and bird hearts","ex.lizard":"🦎 Lizard and mouse in the cold","ex.bear":"🐻 A hibernating dormouse","ex.tern":"🐦 The Arctic tern's migration","ex.vent":"🌋 Hot-spring bacteria: extremophiles",
  "mode.resp":"metabolic rate and respirometers","mode.heart":"oxygen delivery: hearts","mode.conf":"conformers and regulators","mode.surv":"surviving adverse conditions",
  "an.fish":"fish","an.amph":"amphibian","an.bird":"bird or mammal","sv.dorm":"dormancy (aestivation, torpor, diapause)","sv.hib":"hibernation","sv.mig":"migration","sv.ext":"extremophile",
  "v.V":"oxygen used","v.rate":"O₂ uptake rate (mm³ per g per h)","v.ch":"heart chambers","v.circ":"circulation","v.Tc":"conformer body temperature","v.Tr":"regulator body temperature","v.MRc":"conformer metabolic rate","v.MRr":"regulator metabolic rate","v.Tb":"body temperature","v.MR":"metabolic rate (% of normal)","v.gr":"growth of a thermophile","v.gm":"growth of a mesophile",
  "circ.fish":"single: heart → gills → body","circ.amph":"incomplete double: some mixing","circ.bird":"complete double: lungs and body separate",
  "resp1":"The liquid moved {d} mm in a 0.5 mm radius tube: V = πr²d = {V} mm³ of O₂ in {tm} min for {m} g, about {rate} mm³ per g per hour.","resp2":"Soda lime (or KOH) absorbs the CO₂ given out, so the liquid moves only because O₂ is used. A control tube with dead peas or glass beads shows any temperature or pressure change.",
  "heart1":"A {an} has {ch} chambers and {circ}.","heart2":"Birds and mammals have high metabolic rates. Complete double circulation sends blood back to the heart after the lungs, so oxygenated blood reaches the body at high pressure.",
  "conf1":"At {Te} °C the conformer's body is about {Tc} °C, with metabolic rate × {mc}; the regulator stays at 37 °C but uses × {mr} of its resting energy.","conf2":"Conformers (most fish, reptiles, invertebrates) have low energy costs but a narrow range of habitats. Regulators use homeostasis (negative feedback by the hypothalamus) to live in many habitats.",
  "surv.dorm":"Dormancy lowers metabolic rate, heart rate, breathing and body temperature. Predictive dormancy starts before conditions worsen (a hedgehog before winter); consequential dormancy starts after (aestivation of snails in drought). Daily torpor saves energy in tiny birds and mammals.",
  "surv.hib":"At {Te} °C outside, the hibernating animal's body cools to about {Tb} °C and its metabolic rate falls to about {mh} % of normal, so its fat lasts the whole winter.",
  "surv.mig":"Migration avoids adverse conditions by moving away. The Arctic tern flies about 70 000 km a year between the Arctic and the Antarctic. Scientists track migrants with leg rings, satellite tags and geolocators; the behaviour is partly innate and partly learned.",
  "surv.ext":"At {Te} °C a thermophile grows at {gr} % of its best rate while a body-temperature microbe manages {gm} %. Extremophiles have enzymes that stay folded in heat, acid or salt.",
  "surv2":"Surviving adverse conditions: reduce metabolism (dormancy), move away (migration), or be built for the extreme (extremophiles).",
  "ask.resp":"Ask: why must a respirometer have a control tube and be kept at constant temperature?",
  "ask.heart":"Ask: why do fish manage with a single circulation but birds need a double one?",
  "ask.conf":"Ask: a lizard basks in the morning sun. Is it a conformer or a regulator, and how does behaviour help?",
  "ask.surv":"Ask: how is hibernation different from simply being asleep?",
  "x.peas":"Germinating peas respire fast as they break down their food store to grow. Respirometers also measure insects, maggots or woodlice.",
  "x.fish":"A fish heart pumps blood through the gills and then on to the body at low pressure; a frog's three-chambered heart lets some oxygenated and deoxygenated blood mix.",
  "x.lizard":"On a cold morning a lizard is sluggish because its enzymes are slow; a mouse stays at 37 °C but must eat much more food for its size.",
  "x.bear":"A dormouse's heart may slow from hundreds of beats a minute to a few, and its body cools close to the temperature of its nest.",
  "x.tern":"Arctic terns see two summers a year; many migratory birds, such as the bar-headed goose crossing the Himalaya, rest at wetlands in India on the way.",
  "x.vent":"Thermus aquaticus from hot springs gave Taq polymerase, the heat-stable enzyme that makes PCR possible.",
  "q1resp":"On the board: in a respirometer the coloured liquid moves {d} mm along a tube of radius 0.5 mm in {tm} min. The peas have a mass of {m} g. Find the O₂ uptake per g per hour.",
  "q1heart":"On the board: describe the heart and circulation of a {an}, and link it to the animal's metabolic rate.",
  "q1conf":"On the board: at {Te} °C outside, what is the body temperature of a conformer and of a regulator? Which uses more energy?",
  "q1surv":"On the board: explain how {sv} helps an organism survive adverse conditions.",
  "q2":"A respirometer's liquid moves {d} mm in {tm} min along a tube of radius 0.5 mm. Find the volume of O₂ used per minute.",
  "q3":"A person uses {o} L of oxygen per minute. Each litre of O₂ releases about 20 kJ. Find the metabolic rate in kJ per minute and in watts.",
  "q4.a":"An animal's body temperature stays at 39 °C whether the air is 5 °C or 30 °C. Conformer or regulator?","q4.b":"A crab's body fluids follow the salt concentration of the sea water around it. Conformer or regulator?","q4.c":"A snake's body temperature is 12 °C on a cold night and 30 °C in the afternoon. Conformer or regulator?",
  "q5":"A dormouse normally uses {e} kJ per day. Hibernating, it uses 4 % of this. How much energy does it save in {n} days?",
  "q6":"An Arctic tern flies about 70 000 km in a year, spending about {n} days on the wing. Find its average distance flown per flying day.",
  "s.V":"V = πr²d","s.per":"divide by mass and time","s.ch":"count chambers; follow the blood","s.conf":"conformer: body follows outside; regulator: stays steady","s.save":"saving = 96 % of normal use × days",
  "a.reg":"regulator","a.conf":"conformer","a.mig":"moves to better conditions","a.dorm":"lowers metabolic rate to save energy","a.ext":"enzymes and membranes stay stable","a.hib":"body cools, metabolism falls to a few %",
  "c.liquid":"coloured liquid","c.soda":"soda lime","c.peas":"peas","c.ctrl":"control","c.gills":"gills","c.lungs":"lungs","c.body":"body","c.A":"atrium","c.V":"ventricle","c.cold":"cold","c.hot":"hot","c.out":"outside °C","c.bodyT":"body °C","c.MR":"metabolic rate","c.therm":"thermophile","c.meso":"mesophile","c.route":"about 70 000 km a year","c.normal":"normal","c.hibern":"hibernating",
  "c.sresp":"O₂ used per gram per hour = metabolic rate","c.sheart":"high metabolic rate needs complete double circulation","c.sconf":"conformers follow the outside; regulators pay to stay steady","c.ssurv":"slow down, move away or be built for the extreme"
 },
 es:{
  "name":"Metabolismo y supervivencia: tasa metabólica, conformadores y reguladores, hibernación, migración, extremófilos",
  "fsub":"tasa metabólica = energía usada por unidad de tiempo, medida por el O₂ usado, el CO₂ producido o el calor desprendido; respirómetro: la cal sodada absorbe el CO₂, así que el movimiento del líquido = O₂ usado, V = πr²d; los conformadores dejan que su cuerpo siga al ambiente y los reguladores lo mantienen estable con gasto de energía; las condiciones adversas se superan con letargo (hibernación, estivación, sopor diario) o migración; los extremófilos prosperan con calor, sal o acidez extremos",
  "idea":"Todo organismo debe equilibrar la energía que entra y la que sale. Su tasa metabólica se mide con un respirómetro (oxígeno usado) o un calorímetro (calor). Las tasas altas necesitan un buen reparto de oxígeno, por eso aves y mamíferos tienen un corazón de cuatro cavidades y circulación doble completa. Los conformadores ahorran energía pero viven en hábitats estables; los reguladores viven casi en cualquier sitio, pero lo pagan. Cuando las condiciones son muy duras, los organismos reducen el metabolismo (letargo, hibernación) o se van (migración); los extremófilos tienen enzimas que funcionan donde otras se desnaturalizan.",
  "p.md":"qué mostrar","p.d":"desplazamiento del líquido d","p.tm":"tiempo","p.m":"masa de los organismos","p.an":"animal","p.Te":"temperatura exterior","p.sv":"estrategia",
  "ex.peas":"🌱 Guisantes germinando en un respirómetro","ex.fish":"🐟 Corazones de pez, rana y ave","ex.lizard":"🦎 Lagarto y ratón con frío","ex.bear":"🐻 Un lirón que hiberna","ex.tern":"🐦 La migración del charrán ártico","ex.vent":"🌋 Bacterias de aguas termales: extremófilos",
  "mode.resp":"tasa metabólica y respirómetros","mode.heart":"reparto de oxígeno: corazones","mode.conf":"conformadores y reguladores","mode.surv":"supervivencia en condiciones adversas",
  "an.fish":"pez","an.amph":"anfibio","an.bird":"ave o mamífero","sv.dorm":"letargo (estivación, sopor, diapausa)","sv.hib":"hibernación","sv.mig":"migración","sv.ext":"extremófilo",
  "v.V":"oxígeno usado","v.rate":"captación de O₂ (mm³ por g por h)","v.ch":"cavidades del corazón","v.circ":"circulación","v.Tc":"temperatura corporal del conformador","v.Tr":"temperatura corporal del regulador","v.MRc":"tasa metabólica del conformador","v.MRr":"tasa metabólica del regulador","v.Tb":"temperatura corporal","v.MR":"tasa metabólica (% de lo normal)","v.gr":"crecimiento de un termófilo","v.gm":"crecimiento de un mesófilo",
  "circ.fish":"simple: corazón → branquias → cuerpo","circ.amph":"doble incompleta: algo de mezcla","circ.bird":"doble completa: pulmones y cuerpo separados",
  "resp1":"El líquido avanzó {d} mm en un tubo de 0.5 mm de radio: V = πr²d = {V} mm³ de O₂ en {tm} min para {m} g, unos {rate} mm³ por g por hora.","resp2":"La cal sodada (o el KOH) absorbe el CO₂ desprendido, así que el líquido solo se mueve porque se usa O₂. Un tubo control con guisantes muertos o bolas de vidrio muestra cambios de temperatura o presión.",
  "heart1":"Un {an} tiene {ch} cavidades y circulación {circ}.","heart2":"Aves y mamíferos tienen tasas metabólicas altas. La circulación doble completa devuelve la sangre al corazón tras los pulmones, así que la sangre oxigenada llega al cuerpo a alta presión.",
  "conf1":"A {Te} °C el cuerpo del conformador está a unos {Tc} °C, con tasa metabólica × {mc}; el regulador sigue a 37 °C pero usa × {mr} de su energía en reposo.","conf2":"Los conformadores (casi todos los peces, reptiles, invertebrados) gastan poca energía pero viven en pocos hábitats. Los reguladores usan la homeostasis (retroalimentación negativa del hipotálamo) para vivir en muchos hábitats.",
  "surv.dorm":"El letargo baja la tasa metabólica, el ritmo cardiaco, la respiración y la temperatura corporal. El letargo predictivo empieza antes de que empeoren las condiciones (un erizo antes del invierno); el consecuente, después (la estivación de los caracoles en la sequía). El sopor diario ahorra energía a aves y mamíferos diminutos.",
  "surv.hib":"Con {Te} °C fuera, el cuerpo del animal que hiberna se enfría a unos {Tb} °C y su tasa metabólica baja a cerca del {mh} % de lo normal, así que su grasa dura todo el invierno.",
  "surv.mig":"La migración evita las condiciones adversas alejándose. El charrán ártico vuela unos 70 000 km al año entre el Ártico y la Antártida. Los científicos siguen a los migrantes con anillas, emisores por satélite y geolocalizadores; la conducta es en parte innata y en parte aprendida.",
  "surv.ext":"A {Te} °C un termófilo crece al {gr} % de su ritmo óptimo mientras un microbio de temperatura corporal llega al {gm} %. Los extremófilos tienen enzimas que no se despliegan con calor, ácido o sal.",
  "surv2":"Sobrevivir a condiciones adversas: reducir el metabolismo (letargo), irse (migración) o estar hecho para lo extremo (extremófilos).",
  "ask.resp":"Pregunta: ¿por qué un respirómetro necesita un tubo control y mantenerse a temperatura constante?",
  "ask.heart":"Pregunta: ¿por qué a los peces les basta una circulación simple y las aves necesitan una doble?",
  "ask.conf":"Pregunta: un lagarto toma el sol por la mañana. ¿Es conformador o regulador, y cómo le ayuda su conducta?",
  "ask.surv":"Pregunta: ¿en qué se diferencia la hibernación de simplemente dormir?",
  "x.peas":"Los guisantes al germinar respiran rápido porque descomponen su reserva para crecer. Los respirómetros también miden insectos, larvas o cochinillas.",
  "x.fish":"El corazón del pez bombea la sangre por las branquias y luego al cuerpo a baja presión; el corazón de tres cavidades de la rana deja que se mezcle algo de sangre oxigenada y desoxigenada.",
  "x.lizard":"En una mañana fría el lagarto está torpe porque sus enzimas van lentas; el ratón sigue a 37 °C pero debe comer mucho más para su tamaño.",
  "x.bear":"El corazón de un lirón puede bajar de cientos de latidos por minuto a unos pocos, y su cuerpo se enfría casi a la temperatura del nido.",
  "x.tern":"Los charranes árticos viven dos veranos al año; muchas aves migratorias, como el ánsar indio que cruza el Himalaya, descansan en humedales de la India por el camino.",
  "x.vent":"De Thermus aquaticus, de aguas termales, se obtuvo la polimerasa Taq, la enzima resistente al calor que hace posible la PCR.",
  "q1resp":"En la pizarra: en un respirómetro el líquido coloreado avanza {d} mm por un tubo de 0.5 mm de radio en {tm} min. Los guisantes tienen una masa de {m} g. Halla la captación de O₂ por g y por hora.",
  "q1heart":"En la pizarra: describe el corazón y la circulación de un {an} y relaciónalos con su tasa metabólica.",
  "q1conf":"En la pizarra: con {Te} °C fuera, ¿qué temperatura corporal tiene un conformador y un regulador? ¿Cuál usa más energía?",
  "q1surv":"En la pizarra: explica cómo la estrategia {sv} ayuda a un organismo a sobrevivir a condiciones adversas.",
  "q2":"El líquido de un respirómetro avanza {d} mm en {tm} min por un tubo de 0.5 mm de radio. Halla el volumen de O₂ usado por minuto.",
  "q3":"Una persona usa {o} L de oxígeno por minuto. Cada litro de O₂ libera unos 20 kJ. Halla la tasa metabólica en kJ por minuto y en vatios.",
  "q4.a":"La temperatura corporal de un animal se mantiene en 39 °C tanto si el aire está a 5 °C como a 30 °C. ¿Conformador o regulador?","q4.b":"Los líquidos corporales de un cangrejo siguen la concentración de sal del agua de mar que lo rodea. ¿Conformador o regulador?","q4.c":"La temperatura corporal de una serpiente es 12 °C en una noche fría y 30 °C por la tarde. ¿Conformador o regulador?",
  "q5":"Un lirón usa normalmente {e} kJ al día. Al hibernar usa el 4 % de eso. ¿Cuánta energía ahorra en {n} días?",
  "q6":"Un charrán ártico vuela unos 70 000 km al año y pasa unos {n} días volando. Halla la distancia media recorrida por día de vuelo.",
  "s.V":"V = πr²d","s.per":"divide entre la masa y el tiempo","s.ch":"cuenta las cavidades; sigue la sangre","s.conf":"conformador: el cuerpo sigue al exterior; regulador: se mantiene estable","s.save":"ahorro = 96 % del uso normal × días",
  "a.reg":"regulador","a.conf":"conformador","a.mig":"se traslada a mejores condiciones","a.dorm":"baja la tasa metabólica para ahorrar energía","a.ext":"enzimas y membranas siguen estables","a.hib":"el cuerpo se enfría y el metabolismo baja a un pequeño %",
  "c.liquid":"líquido coloreado","c.soda":"cal sodada","c.peas":"guisantes","c.ctrl":"tubo control","c.gills":"branquias","c.lungs":"pulmones","c.body":"cuerpo","c.A":"aurícula","c.V":"ventrículo","c.cold":"frío","c.hot":"calor","c.out":"exterior °C","c.bodyT":"cuerpo °C","c.MR":"tasa metabólica","c.therm":"termófilo","c.meso":"mesófilo","c.route":"unos 70 000 km al año","c.normal":"normal","c.hibern":"hibernando",
  "c.sresp":"O₂ usado por gramo y por hora = tasa metabólica","c.sheart":"una tasa metabólica alta necesita circulación doble completa","c.sconf":"los conformadores siguen al exterior; los reguladores pagan por mantenerse estables","c.ssurv":"frenar, irse o estar hecho para lo extremo"
 },
 hi:{
  "name":"उपापचय और उत्तरजीविता: उपापचयी दर, अनुरूपक और नियामक, शीतनिद्रा, प्रवास, चरमजीवी",
  "fsub":"उपापचयी दर = प्रति इकाई समय उपयोग हुई ऊर्जा, उपयोग हुई O₂, बनी CO₂ या निकली ऊष्मा से मापी जाती है; श्वसनमापी: सोडा लाइम CO₂ सोखता है, इसलिए द्रव का खिसकना = उपयोग हुई O₂, V = πr²d; अनुरूपक शरीर की दशा को वातावरण के साथ बदलने देते हैं, नियामक ऊर्जा खर्च कर उसे स्थिर रखते हैं; प्रतिकूल दशाओं से सुप्तावस्था (शीतनिद्रा, ग्रीष्मनिद्रा, दैनिक जड़ता) या प्रवास द्वारा बचा जाता है; चरमजीवी अत्यधिक ताप, लवण या अम्लता में पनपते हैं",
  "idea":"हर जीव को ऊर्जा के आने और जाने में संतुलन रखना होता है। उसकी उपापचयी दर श्वसनमापी (उपयोग हुई ऑक्सीजन) या कैलोरीमापी (ऊष्मा) से मापी जाती है। ऊँची उपापचयी दर के लिए कुशल ऑक्सीजन आपूर्ति चाहिए, इसलिए पक्षियों और स्तनधारियों का हृदय चार कक्षों वाला और परिसंचरण पूर्ण दोहरा है। अनुरूपक ऊर्जा बचाते हैं पर स्थिर आवासों तक सीमित हैं; नियामक लगभग कहीं भी रह सकते हैं पर कीमत चुकाते हैं। दशाएँ बहुत कठोर होने पर जीव उपापचय घटाते हैं (सुप्तावस्था, शीतनिद्रा) या चले जाते हैं (प्रवास); चरमजीवियों के एंज़ाइम वहाँ काम करते हैं जहाँ दूसरे विकृत हो जाते हैं।",
  "p.md":"क्या दिखाएँ","p.d":"द्रव का खिसकना d","p.tm":"समय","p.m":"जीवों का द्रव्यमान","p.an":"जंतु","p.Te":"बाहर का ताप","p.sv":"उपाय",
  "ex.peas":"🌱 श्वसनमापी में अंकुरित मटर","ex.fish":"🐟 मछली, मेंढक और पक्षी के हृदय","ex.lizard":"🦎 ठंड में छिपकली और चूहा","ex.bear":"🐻 शीतनिद्रा में डॉरमाउस","ex.tern":"🐦 आर्कटिक टर्न का प्रवास","ex.vent":"🌋 गर्म झरनों के जीवाणु: चरमजीवी",
  "mode.resp":"उपापचयी दर और श्वसनमापी","mode.heart":"ऑक्सीजन आपूर्ति: हृदय","mode.conf":"अनुरूपक और नियामक","mode.surv":"प्रतिकूल दशाओं में उत्तरजीविता",
  "an.fish":"मछली","an.amph":"उभयचर","an.bird":"पक्षी या स्तनधारी","sv.dorm":"सुप्तावस्था (ग्रीष्मनिद्रा, जड़ता, डायापॉज़)","sv.hib":"शीतनिद्रा","sv.mig":"प्रवास","sv.ext":"चरमजीवी",
  "v.V":"उपयोग हुई ऑक्सीजन","v.rate":"O₂ ग्रहण दर (mm³ प्रति g प्रति h)","v.ch":"हृदय के कक्ष","v.circ":"परिसंचरण","v.Tc":"अनुरूपक का शरीर ताप","v.Tr":"नियामक का शरीर ताप","v.MRc":"अनुरूपक की उपापचयी दर","v.MRr":"नियामक की उपापचयी दर","v.Tb":"शरीर ताप","v.MR":"उपापचयी दर (सामान्य का %)","v.gr":"ऊष्मरागी की वृद्धि","v.gm":"मध्यतापरागी की वृद्धि",
  "circ.fish":"एकल: हृदय → क्लोम → शरीर","circ.amph":"अपूर्ण दोहरा: कुछ मिश्रण","circ.bird":"पूर्ण दोहरा: फेफड़े और शरीर अलग",
  "resp1":"0.5 mm त्रिज्या की नली में द्रव {d} mm खिसका: V = πr²d = {m} g के लिए {tm} मिनट में {V} mm³ O₂, लगभग {rate} mm³ प्रति g प्रति घंटा।","resp2":"सोडा लाइम (या KOH) निकली CO₂ सोख लेता है, इसलिए द्रव केवल O₂ उपयोग से खिसकता है। मृत मटर या काँच की गोलियों वाली नियंत्रण नली ताप या दाब का कोई बदलाव दिखाती है।",
  "heart1":"{an} के हृदय में {ch} कक्ष हैं और परिसंचरण {circ} है।","heart2":"पक्षियों और स्तनधारियों की उपापचयी दर ऊँची है। पूर्ण दोहरा परिसंचरण फेफड़ों के बाद रक्त को हृदय में लौटाता है, इसलिए ऑक्सीजनित रक्त ऊँचे दाब पर शरीर तक पहुँचता है।",
  "conf1":"{Te} °C पर अनुरूपक का शरीर लगभग {Tc} °C पर है, उपापचयी दर × {mc}; नियामक 37 °C पर रहता है पर विश्राम ऊर्जा का × {mr} उपयोग करता है।","conf2":"अनुरूपक (अधिकांश मछलियाँ, सरीसृप, अकशेरुकी) कम ऊर्जा खर्च करते हैं पर उनके आवास सीमित हैं। नियामक समस्थापन (हाइपोथैलेमस का ऋणात्मक पुनर्भरण) से अनेक आवासों में रहते हैं।",
  "surv.dorm":"सुप्तावस्था उपापचयी दर, हृदय दर, श्वसन और शरीर ताप घटाती है। पूर्वानुमानी सुप्तावस्था दशाएँ बिगड़ने से पहले शुरू होती है (सर्दी से पहले साही); परिणामी सुप्तावस्था बाद में (सूखे में घोंघों की ग्रीष्मनिद्रा)। दैनिक जड़ता छोटे पक्षियों और स्तनधारियों की ऊर्जा बचाती है।",
  "surv.hib":"बाहर {Te} °C पर शीतनिद्रा वाले जंतु का शरीर लगभग {Tb} °C तक ठंडा होता है और उपापचयी दर सामान्य के लगभग {mh} % तक गिरती है, इसलिए उसकी वसा पूरी सर्दी चलती है।",
  "surv.mig":"प्रवास दूर जाकर प्रतिकूल दशाओं से बचाता है। आर्कटिक टर्न आर्कटिक और अंटार्कटिक के बीच वर्ष में लगभग 70 000 km उड़ता है। वैज्ञानिक पैर के छल्लों, उपग्रह टैग और भू-स्थानांकक से प्रवासियों का पीछा करते हैं; यह व्यवहार कुछ जन्मजात और कुछ सीखा हुआ है।",
  "surv.ext":"{Te} °C पर ऊष्मरागी अपनी सर्वोत्तम दर के {gr} % पर बढ़ता है जबकि शरीर-ताप वाला सूक्ष्मजीव {gm} %। चरमजीवियों के एंज़ाइम ताप, अम्ल या लवण में भी मुड़े रहते हैं।",
  "surv2":"प्रतिकूल दशाओं में जीवित रहना: उपापचय घटाना (सुप्तावस्था), दूर जाना (प्रवास), या चरम के लिए बने होना (चरमजीवी)।",
  "ask.resp":"पूछिए: श्वसनमापी में नियंत्रण नली क्यों चाहिए और उसे स्थिर ताप पर क्यों रखा जाता है?",
  "ask.heart":"पूछिए: मछलियों का काम एकल परिसंचरण से क्यों चल जाता है पर पक्षियों को दोहरा क्यों चाहिए?",
  "ask.conf":"पूछिए: छिपकली सुबह धूप सेंकती है। वह अनुरूपक है या नियामक, और व्यवहार कैसे मदद करता है?",
  "ask.surv":"पूछिए: शीतनिद्रा सामान्य नींद से कैसे भिन्न है?",
  "x.peas":"अंकुरित मटर बढ़ने के लिए भोजन भंडार तोड़ते हुए तेज़ी से श्वसन करते हैं। श्वसनमापी कीटों, इल्लियों या काष्ठकीटों को भी मापते हैं।",
  "x.fish":"मछली का हृदय रक्त को क्लोमों से और फिर कम दाब पर शरीर तक भेजता है; मेंढक का तीन कक्षों वाला हृदय कुछ ऑक्सीजनित और विऑक्सीजनित रक्त मिलने देता है।",
  "x.lizard":"ठंडी सुबह में छिपकली सुस्त होती है क्योंकि उसके एंज़ाइम धीमे हैं; चूहा 37 °C पर रहता है पर अपने आकार के हिसाब से बहुत अधिक खाना खाना पड़ता है।",
  "x.bear":"डॉरमाउस का हृदय सैकड़ों धड़कन प्रति मिनट से घटकर कुछ ही रह जाता है, और शरीर लगभग घोंसले के ताप तक ठंडा हो जाता है।",
  "x.tern":"आर्कटिक टर्न वर्ष में दो गर्मियाँ देखते हैं; हिमालय पार करने वाले पट्टीदार सिर वाले हंस जैसे कई प्रवासी पक्षी रास्ते में भारत की आर्द्रभूमियों में रुकते हैं।",
  "x.vent":"गर्म झरनों के थर्मस एक्वाटिकस से टैक पॉलीमरेज़ मिला, वह ताप-स्थायी एंज़ाइम जो पीसीआर को संभव बनाता है।",
  "q1resp":"बोर्ड पर: श्वसनमापी में रंगीन द्रव 0.5 mm त्रिज्या की नली में {tm} मिनट में {d} mm खिसकता है। मटर का द्रव्यमान {m} g है। प्रति g प्रति घंटा O₂ ग्रहण ज्ञात कीजिए।",
  "q1heart":"बोर्ड पर: एक {an} के हृदय और परिसंचरण का वर्णन कर उसे उसकी उपापचयी दर से जोड़िए।",
  "q1conf":"बोर्ड पर: बाहर {Te} °C पर अनुरूपक और नियामक का शरीर ताप क्या है? कौन अधिक ऊर्जा उपयोग करता है?",
  "q1surv":"बोर्ड पर: समझाइए कि {sv} किसी जीव को प्रतिकूल दशाओं में जीवित रहने में कैसे मदद करता है।",
  "q2":"श्वसनमापी का द्रव 0.5 mm त्रिज्या की नली में {tm} मिनट में {d} mm खिसकता है। प्रति मिनट उपयोग हुई O₂ का आयतन ज्ञात कीजिए।",
  "q3":"एक व्यक्ति प्रति मिनट {o} L ऑक्सीजन उपयोग करता है। हर लीटर O₂ लगभग 20 kJ देता है। उपापचयी दर kJ प्रति मिनट और वाट में ज्ञात कीजिए।",
  "q4.a":"हवा 5 °C हो या 30 °C, एक जंतु का शरीर ताप 39 °C रहता है। अनुरूपक या नियामक?","q4.b":"एक केकड़े के शरीर द्रव आसपास के समुद्री जल की लवण सांद्रता के साथ बदलते हैं। अनुरूपक या नियामक?","q4.c":"एक साँप का शरीर ताप ठंडी रात में 12 °C और दोपहर में 30 °C है। अनुरूपक या नियामक?",
  "q5":"एक डॉरमाउस सामान्यतः प्रतिदिन {e} kJ उपयोग करता है। शीतनिद्रा में इसका 4 % उपयोग करता है। {n} दिनों में कितनी ऊर्जा बचती है?",
  "q6":"आर्कटिक टर्न वर्ष में लगभग 70 000 km उड़ता है और लगभग {n} दिन उड़ान में बिताता है। प्रति उड़ान दिवस औसत दूरी ज्ञात कीजिए।",
  "s.V":"V = πr²d","s.per":"द्रव्यमान और समय से भाग दीजिए","s.ch":"कक्ष गिनिए; रक्त का मार्ग देखिए","s.conf":"अनुरूपक: शरीर बाहर के साथ; नियामक: स्थिर","s.save":"बचत = सामान्य का 96 % × दिन",
  "a.reg":"नियामक","a.conf":"अनुरूपक","a.mig":"बेहतर दशाओं की ओर जाता है","a.dorm":"ऊर्जा बचाने के लिए उपापचयी दर घटाता है","a.ext":"एंज़ाइम और झिल्लियाँ स्थिर रहती हैं","a.hib":"शरीर ठंडा, उपापचय कुछ % तक घटता है",
  "c.liquid":"रंगीन द्रव","c.soda":"सोडा लाइम","c.peas":"मटर","c.ctrl":"नियंत्रण","c.gills":"क्लोम","c.lungs":"फेफड़े","c.body":"शरीर","c.A":"अलिंद","c.V":"निलय","c.cold":"ठंडा","c.hot":"गर्म","c.out":"बाहर °C","c.bodyT":"शरीर °C","c.MR":"उपापचयी दर","c.therm":"ऊष्मरागी","c.meso":"मध्यतापरागी","c.route":"वर्ष में लगभग 70 000 km","c.normal":"सामान्य","c.hibern":"शीतनिद्रा में",
  "c.sresp":"प्रति ग्राम प्रति घंटा उपयोग हुई O₂ = उपापचयी दर","c.sheart":"ऊँची उपापचयी दर के लिए पूर्ण दोहरा परिसंचरण","c.sconf":"अनुरूपक बाहर के साथ बदलते हैं; नियामक स्थिर रहने की कीमत चुकाते हैं","c.ssurv":"धीमे हों, दूर जाएँ या चरम के लिए बने हों"
 },
 te:{
  "name":"జీవక్రియ, మనుగడ: జీవక్రియ రేటు, అనుకూలకాలు, నియంత్రకాలు, శీతనిద్ర, వలస, అతిజీవులు",
  "fsub":"జీవక్రియ రేటు = ఒక యూనిట్ కాలంలో వాడిన శక్తి, వాడిన O₂, ఏర్పడిన CO₂ లేదా విడుదలైన ఉష్ణంతో కొలుస్తారు; శ్వాసక్రియామాపకం: సోడా లైమ్ CO₂ ను పీల్చుకుంటుంది, కాబట్టి ద్రవం కదలిక = వాడిన O₂, V = πr²d; అనుకూలకాలు శరీర పరిస్థితులను పరిసరాలతో మారనిస్తాయి, నియంత్రకాలు శక్తి ఖర్చుతో స్థిరంగా ఉంచుతాయి; ప్రతికూల పరిస్థితులను సుప్తావస్థ (శీతనిద్ర, గ్రీష్మనిద్ర, రోజువారీ జడత్వం) లేదా వలసతో దాటుతాయి; అతిజీవులు తీవ్ర వేడి, లవణం, ఆమ్లత్వంలో వర్ధిల్లుతాయి",
  "idea":"ప్రతి జీవి శక్తి లోపలికి, బయటకు వెళ్లడాన్ని సమతుల్యం చేయాలి. దాని జీవక్రియ రేటును శ్వాసక్రియామాపకం (వాడిన ఆక్సిజన్) లేదా కేలరీమీటర్ (ఉష్ణం) తో కొలుస్తారు. ఎక్కువ జీవక్రియ రేటుకు సమర్థ ఆక్సిజన్ సరఫరా కావాలి, అందుకే పక్షులు, క్షీరదాలకు నాలుగు గదుల గుండె, పూర్తి ద్వంద్వ ప్రసరణ ఉంటాయి. అనుకూలకాలు శక్తి ఆదా చేస్తాయి కానీ స్థిర ఆవాసాలకే పరిమితం; నియంత్రకాలు దాదాపు ఎక్కడైనా జీవిస్తాయి కానీ మూల్యం చెల్లిస్తాయి. పరిస్థితులు కఠినమైతే జీవులు జీవక్రియ తగ్గిస్తాయి (సుప్తావస్థ, శీతనిద్ర) లేదా వెళ్లిపోతాయి (వలస); అతిజీవుల ఎంజైమ్‌లు ఇతరవి స్వభావం కోల్పోయే చోట పనిచేస్తాయి.",
  "p.md":"ఏమి చూపాలి","p.d":"ద్రవం కదలిక d","p.tm":"సమయం","p.m":"జీవుల ద్రవ్యరాశి","p.an":"జంతువు","p.Te":"బయటి ఉష్ణోగ్రత","p.sv":"వ్యూహం",
  "ex.peas":"🌱 శ్వాసక్రియామాపకంలో మొలకెత్తే బఠానీలు","ex.fish":"🐟 చేప, కప్ప, పక్షి గుండెలు","ex.lizard":"🦎 చలిలో బల్లి, ఎలుక","ex.bear":"🐻 శీతనిద్రలో డార్‌మౌస్","ex.tern":"🐦 ఆర్కిటిక్ టెర్న్ వలస","ex.vent":"🌋 వేడి నీటి బుగ్గల బ్యాక్టీరియా: అతిజీవులు",
  "mode.resp":"జీవక్రియ రేటు, శ్వాసక్రియామాపకాలు","mode.heart":"ఆక్సిజన్ సరఫరా: గుండెలు","mode.conf":"అనుకూలకాలు, నియంత్రకాలు","mode.surv":"ప్రతికూల పరిస్థితుల్లో మనుగడ",
  "an.fish":"చేప","an.amph":"ఉభయచరం","an.bird":"పక్షి లేదా క్షీరదం","sv.dorm":"సుప్తావస్థ (గ్రీష్మనిద్ర, జడత్వం, డయాపాజ్)","sv.hib":"శీతనిద్ర","sv.mig":"వలస","sv.ext":"అతిజీవి",
  "v.V":"వాడిన ఆక్సిజన్","v.rate":"O₂ గ్రహణ రేటు (mm³ ప్రతి g ప్రతి h)","v.ch":"గుండె గదులు","v.circ":"ప్రసరణ","v.Tc":"అనుకూలక శరీర ఉష్ణోగ్రత","v.Tr":"నియంత్రక శరీర ఉష్ణోగ్రత","v.MRc":"అనుకూలక జీవక్రియ రేటు","v.MRr":"నియంత్రక జీవక్రియ రేటు","v.Tb":"శరీర ఉష్ణోగ్రత","v.MR":"జీవక్రియ రేటు (సాధారణంలో %)","v.gr":"ఉష్ణప్రియ జీవి పెరుగుదల","v.gm":"మధ్యోష్ణప్రియ జీవి పెరుగుదల",
  "circ.fish":"ఏక: గుండె → మొప్పలు → శరీరం","circ.amph":"అసంపూర్ణ ద్వంద్వ: కొంత కలయిక","circ.bird":"పూర్తి ద్వంద్వ: ఊపిరితిత్తులు, శరీరం వేరు",
  "resp1":"0.5 mm వ్యాసార్ధ గొట్టంలో ద్రవం {d} mm కదిలింది: V = πr²d = {m} g కి {tm} నిమిషాల్లో {V} mm³ O₂, సుమారు {rate} mm³ ప్రతి g ప్రతి గంట.","resp2":"సోడా లైమ్ (లేదా KOH) విడుదలైన CO₂ ను పీల్చుకుంటుంది, కాబట్టి O₂ వాడకం వల్లనే ద్రవం కదులుతుంది. చనిపోయిన బఠానీలు లేదా గాజు గోళీలతో నియంత్రణ గొట్టం ఉష్ణోగ్రత, పీడన మార్పులను చూపుతుంది.",
  "heart1":"{an} గుండెలో {ch} గదులు ఉన్నాయి, ప్రసరణ {circ}.","heart2":"పక్షులు, క్షీరదాల జీవక్రియ రేటు ఎక్కువ. పూర్తి ద్వంద్వ ప్రసరణ ఊపిరితిత్తుల తర్వాత రక్తాన్ని గుండెకు తెస్తుంది, కాబట్టి ఆక్సిజనీకృత రక్తం అధిక పీడనంతో శరీరాన్ని చేరుతుంది.",
  "conf1":"{Te} °C వద్ద అనుకూలక శరీరం సుమారు {Tc} °C, జీవక్రియ రేటు × {mc}; నియంత్రకం 37 °C వద్ద ఉంటుంది కానీ విశ్రాంతి శక్తిలో × {mr} వాడుతుంది.","conf2":"అనుకూలకాలు (చాలా చేపలు, సరీసృపాలు, అకశేరుకాలు) తక్కువ శక్తి ఖర్చు చేస్తాయి కానీ ఆవాసాలు పరిమితం. నియంత్రకాలు సమస్థితి (హైపోథాలమస్ రుణాత్మక పునర్నివేశం) తో అనేక ఆవాసాల్లో జీవిస్తాయి.",
  "surv.dorm":"సుప్తావస్థ జీవక్రియ రేటు, హృదయ స్పందన, శ్వాస, శరీర ఉష్ణోగ్రతను తగ్గిస్తుంది. ముందస్తు సుప్తావస్థ పరిస్థితులు దిగజారకముందే మొదలవుతుంది (చలికాలానికి ముందు ముళ్లపంది); పర్యవసాన సుప్తావస్థ తర్వాత (కరవులో నత్తల గ్రీష్మనిద్ర). రోజువారీ జడత్వం చిన్న పక్షులు, క్షీరదాల శక్తిని ఆదా చేస్తుంది.",
  "surv.hib":"బయట {Te} °C వద్ద శీతనిద్ర జంతువు శరీరం సుమారు {Tb} °C కు చల్లబడుతుంది, జీవక్రియ రేటు సాధారణంలో సుమారు {mh} % కు పడిపోతుంది, కాబట్టి దాని కొవ్వు చలికాలమంతా సరిపోతుంది.",
  "surv.mig":"వలస దూరంగా వెళ్లి ప్రతికూల పరిస్థితులను తప్పించుకుంటుంది. ఆర్కిటిక్ టెర్న్ ఆర్కిటిక్, అంటార్కిటిక్ మధ్య సంవత్సరానికి సుమారు 70 000 km ఎగురుతుంది. శాస్త్రవేత్తలు కాలి ఉంగరాలు, ఉపగ్రహ ట్యాగ్‌లు, భూ-స్థానసూచికలతో వలస జీవులను గమనిస్తారు; ఈ ప్రవర్తన కొంత సహజం, కొంత నేర్చుకున్నది.",
  "surv.ext":"{Te} °C వద్ద ఉష్ణప్రియ జీవి తన ఉత్తమ రేటులో {gr} % పెరుగుతుంది, శరీర ఉష్ణోగ్రత సూక్ష్మజీవి {gm} %. అతిజీవుల ఎంజైమ్‌లు వేడి, ఆమ్లం, లవణంలోనూ మడత విడవవు.",
  "surv2":"ప్రతికూల పరిస్థితుల్లో మనుగడ: జీవక్రియ తగ్గించడం (సుప్తావస్థ), దూరంగా వెళ్లడం (వలస), లేదా తీవ్రతకు తగ్గట్టు ఉండటం (అతిజీవులు).",
  "ask.resp":"అడగండి: శ్వాసక్రియామాపకానికి నియంత్రణ గొట్టం ఎందుకు కావాలి, స్థిర ఉష్ణోగ్రత వద్ద ఎందుకు ఉంచాలి?",
  "ask.heart":"అడగండి: చేపలకు ఏక ప్రసరణ సరిపోతుంది కానీ పక్షులకు ద్వంద్వ ప్రసరణ ఎందుకు కావాలి?",
  "ask.conf":"అడగండి: బల్లి ఉదయం ఎండ కాచుకుంటుంది. అది అనుకూలకమా నియంత్రకమా, ప్రవర్తన ఎలా సహాయపడుతుంది?",
  "ask.surv":"అడగండి: శీతనిద్ర సాధారణ నిద్ర నుండి ఎలా భిన్నం?",
  "x.peas":"మొలకెత్తే బఠానీలు పెరగడానికి ఆహార నిల్వను విడగొడుతూ వేగంగా శ్వాసిస్తాయి. శ్వాసక్రియామాపకాలు కీటకాలు, లార్వాలు, చెక్క పురుగులను కూడా కొలుస్తాయి.",
  "x.fish":"చేప గుండె రక్తాన్ని మొప్పల గుండా, తర్వాత తక్కువ పీడనంతో శరీరానికి పంపుతుంది; కప్ప మూడు గదుల గుండె కొంత ఆక్సిజనీకృత, విఆక్సిజనీకృత రక్తాన్ని కలవనిస్తుంది.",
  "x.lizard":"చల్లని ఉదయం బల్లి మందకొడిగా ఉంటుంది ఎందుకంటే దాని ఎంజైమ్‌లు నెమ్మదిగా పనిచేస్తాయి; ఎలుక 37 °C వద్ద ఉంటుంది కానీ దాని పరిమాణానికి చాలా ఎక్కువ తినాలి.",
  "x.bear":"డార్‌మౌస్ గుండె నిమిషానికి వందల స్పందనల నుండి కొన్నిటికి తగ్గుతుంది, శరీరం దాదాపు గూడు ఉష్ణోగ్రతకు చల్లబడుతుంది.",
  "x.tern":"ఆర్కిటిక్ టెర్న్‌లు సంవత్సరానికి రెండు వేసవులు చూస్తాయి; హిమాలయాలు దాటే పట్టీ తల బాతు వంటి అనేక వలస పక్షులు దారిలో భారతదేశ చిత్తడి నేలల్లో ఆగుతాయి.",
  "x.vent":"వేడి నీటి బుగ్గల థర్మస్ ఆక్వాటికస్ నుండి టాక్ పాలిమరేజ్ వచ్చింది, పీసీఆర్ సాధ్యం చేసే ఉష్ణ-స్థిర ఎంజైమ్.",
  "q1resp":"బోర్డుపై: శ్వాసక్రియామాపకంలో రంగు ద్రవం 0.5 mm వ్యాసార్ధ గొట్టంలో {tm} నిమిషాల్లో {d} mm కదులుతుంది. బఠానీల ద్రవ్యరాశి {m} g. ప్రతి g ప్రతి గంట O₂ గ్రహణం కనుగొనండి.",
  "q1heart":"బోర్డుపై: ఒక {an} గుండె, ప్రసరణను వివరించి దాని జీవక్రియ రేటుతో కలపండి.",
  "q1conf":"బోర్డుపై: బయట {Te} °C వద్ద అనుకూలకం, నియంత్రకం శరీర ఉష్ణోగ్రతలు ఎంత? ఏది ఎక్కువ శక్తి వాడుతుంది?",
  "q1surv":"బోర్డుపై: {sv} ప్రతికూల పరిస్థితుల్లో జీవి మనుగడకు ఎలా సహాయపడుతుందో వివరించండి.",
  "q2":"శ్వాసక్రియామాపకం ద్రవం 0.5 mm వ్యాసార్ధ గొట్టంలో {tm} నిమిషాల్లో {d} mm కదులుతుంది. నిమిషానికి వాడిన O₂ ఘనపరిమాణం కనుగొనండి.",
  "q3":"ఒక వ్యక్తి నిమిషానికి {o} L ఆక్సిజన్ వాడతాడు. ప్రతి లీటర్ O₂ సుమారు 20 kJ ఇస్తుంది. జీవక్రియ రేటును నిమిషానికి kJ లో, వాట్లలో కనుగొనండి.",
  "q4.a":"గాలి 5 °C అయినా 30 °C అయినా ఒక జంతువు శరీర ఉష్ణోగ్రత 39 °C. అనుకూలకమా నియంత్రకమా?","q4.b":"ఒక పీత శరీర ద్రవాలు చుట్టూ ఉన్న సముద్ర నీటి లవణ గాఢతను అనుసరిస్తాయి. అనుకూలకమా నియంత్రకమా?","q4.c":"ఒక పాము శరీర ఉష్ణోగ్రత చల్లని రాత్రి 12 °C, మధ్యాహ్నం 30 °C. అనుకూలకమా నియంత్రకమా?",
  "q5":"ఒక డార్‌మౌస్ సాధారణంగా రోజుకు {e} kJ వాడుతుంది. శీతనిద్రలో దానిలో 4 % వాడుతుంది. {n} రోజుల్లో ఎంత శక్తి ఆదా అవుతుంది?",
  "q6":"ఆర్కిటిక్ టెర్న్ సంవత్సరానికి సుమారు 70 000 km ఎగురుతూ సుమారు {n} రోజులు ఎగరడంలో గడుపుతుంది. ఎగిరే రోజుకు సగటు దూరం కనుగొనండి.",
  "s.V":"V = πr²d","s.per":"ద్రవ్యరాశి, సమయంతో భాగించండి","s.ch":"గదులు లెక్కించండి; రక్త మార్గం అనుసరించండి","s.conf":"అనుకూలకం: శరీరం బయటిని అనుసరిస్తుంది; నియంత్రకం: స్థిరం","s.save":"ఆదా = సాధారణ వాడకంలో 96 % × రోజులు",
  "a.reg":"నియంత్రకం","a.conf":"అనుకూలకం","a.mig":"మెరుగైన పరిస్థితులకు వెళుతుంది","a.dorm":"శక్తి ఆదాకు జీవక్రియ రేటు తగ్గిస్తుంది","a.ext":"ఎంజైమ్‌లు, త్వచాలు స్థిరంగా ఉంటాయి","a.hib":"శరీరం చల్లబడుతుంది, జీవక్రియ కొన్ని % కు తగ్గుతుంది",
  "c.liquid":"రంగు ద్రవం","c.soda":"సోడా లైమ్","c.peas":"బఠానీలు","c.ctrl":"నియంత్రణ","c.gills":"మొప్పలు","c.lungs":"ఊపిరితిత్తులు","c.body":"శరీరం","c.A":"కర్ణిక","c.V":"జఠరిక","c.cold":"చలి","c.hot":"వేడి","c.out":"బయట °C","c.bodyT":"శరీరం °C","c.MR":"జీవక్రియ రేటు","c.therm":"ఉష్ణప్రియ","c.meso":"మధ్యోష్ణప్రియ","c.route":"సంవత్సరానికి సుమారు 70 000 km","c.normal":"సాధారణం","c.hibern":"శీతనిద్రలో",
  "c.sresp":"గ్రాముకు గంటకు వాడిన O₂ = జీవక్రియ రేటు","c.sheart":"ఎక్కువ జీవక్రియ రేటుకు పూర్తి ద్వంద్వ ప్రసరణ","c.sconf":"అనుకూలకాలు బయటిని అనుసరిస్తాయి; నియంత్రకాలు స్థిరత్వానికి మూల్యం చెల్లిస్తాయి","c.ssurv":"నెమ్మదించడం, దూరం వెళ్లడం, లేదా తీవ్రతకు తగ్గట్టు ఉండటం"
 },
 ta:{
  "name":"வளர்சிதை மாற்றமும் உயிர்வாழ்வும்: வளர்சிதை வீதம், இயைபவை, ஒழுங்குபடுத்திகள், குளிர்கால உறக்கம், வலசை, தீவிரச்சூழல் உயிரிகள்",
  "fsub":"வளர்சிதை வீதம் = ஓரலகு நேரத்தில் பயன்படும் ஆற்றல், பயன்பட்ட O₂, உருவான CO₂ அல்லது வெளியான வெப்பத்தால் அளக்கப்படுகிறது; சுவாசமானி: சோடா சுண்ணாம்பு CO₂ ஐ உறிஞ்சுவதால் திரவ நகர்வு = பயன்பட்ட O₂, V = πr²d; இயைபவை உடல் நிலையைச் சூழலுடன் மாற விடுகின்றன, ஒழுங்குபடுத்திகள் ஆற்றல் செலவில் நிலையாக வைக்கின்றன; பாதகமான நிலைகளை உறங்குநிலை (குளிர்கால உறக்கம், கோடை உறக்கம், தினசரி மந்தநிலை) அல்லது வலசையால் தாண்டுகின்றன; தீவிரச்சூழல் உயிரிகள் கடும் வெப்பம், உப்பு, அமிலத்தில் செழிக்கின்றன",
  "idea":"ஒவ்வொரு உயிரியும் உள்வரும், வெளிச்செல்லும் ஆற்றலைச் சமன் செய்ய வேண்டும். அதன் வளர்சிதை வீதத்தைச் சுவாசமானி (பயன்பட்ட ஆக்சிஜன்) அல்லது கலோரிமானி (வெப்பம்) கொண்டு அளக்கலாம். அதிக வளர்சிதை வீதத்துக்குத் திறமையான ஆக்சிஜன் வழங்கல் தேவை; எனவே பறவைகள், பாலூட்டிகளுக்கு நான்கறை இதயமும் முழு இரட்டைச் சுற்றோட்டமும் உள்ளன. இயைபவை ஆற்றலைச் சேமிக்கின்றன, ஆனால் நிலையான வாழிடங்களுக்கே வரம்புபட்டவை; ஒழுங்குபடுத்திகள் ஏறக்குறைய எங்கும் வாழ்கின்றன, ஆனால் விலை கொடுக்கின்றன. நிலைகள் கடுமையானால் உயிரிகள் வளர்சிதையைக் குறைக்கின்றன (உறங்குநிலை, குளிர்கால உறக்கம்) அல்லது இடம்பெயர்கின்றன (வலசை); தீவிரச்சூழல் உயிரிகளின் நொதிகள் மற்றவை சிதையும் இடத்தில் வேலை செய்கின்றன.",
  "p.md":"எதைக் காட்ட","p.d":"திரவ நகர்வு d","p.tm":"நேரம்","p.m":"உயிரிகளின் நிறை","p.an":"விலங்கு","p.Te":"வெளி வெப்பநிலை","p.sv":"உத்தி",
  "ex.peas":"🌱 சுவாசமானியில் முளைக்கும் பட்டாணி","ex.fish":"🐟 மீன், தவளை, பறவை இதயங்கள்","ex.lizard":"🦎 குளிரில் பல்லியும் எலியும்","ex.bear":"🐻 குளிர்கால உறக்கத்தில் டார்மவுஸ்","ex.tern":"🐦 ஆர்க்டிக் ஆலாவின் வலசை","ex.vent":"🌋 வெந்நீர் ஊற்றுப் பாக்டீரியா: தீவிரச்சூழல் உயிரிகள்",
  "mode.resp":"வளர்சிதை வீதமும் சுவாசமானிகளும்","mode.heart":"ஆக்சிஜன் வழங்கல்: இதயங்கள்","mode.conf":"இயைபவையும் ஒழுங்குபடுத்திகளும்","mode.surv":"பாதகமான நிலைகளில் உயிர்வாழ்வு",
  "an.fish":"மீன்","an.amph":"இருவாழ்வி","an.bird":"பறவை அல்லது பாலூட்டி","sv.dorm":"உறங்குநிலை (கோடை உறக்கம், மந்தநிலை, டயாபாஸ்)","sv.hib":"குளிர்கால உறக்கம்","sv.mig":"வலசை","sv.ext":"தீவிரச்சூழல் உயிரி",
  "v.V":"பயன்பட்ட ஆக்சிஜன்","v.rate":"O₂ உள்ளெடுப்பு வீதம் (mm³ ஒரு g ஒரு h)","v.ch":"இதய அறைகள்","v.circ":"சுற்றோட்டம்","v.Tc":"இயைபவையின் உடல் வெப்பநிலை","v.Tr":"ஒழுங்குபடுத்தியின் உடல் வெப்பநிலை","v.MRc":"இயைபவையின் வளர்சிதை வீதம்","v.MRr":"ஒழுங்குபடுத்தியின் வளர்சிதை வீதம்","v.Tb":"உடல் வெப்பநிலை","v.MR":"வளர்சிதை வீதம் (இயல்பின் %)","v.gr":"வெப்பம் விரும்பியின் வளர்ச்சி","v.gm":"மிதவெப்பம் விரும்பியின் வளர்ச்சி",
  "circ.fish":"ஒற்றை: இதயம் → செவுள் → உடல்","circ.amph":"முழுமையற்ற இரட்டை: சற்றுக் கலப்பு","circ.bird":"முழு இரட்டை: நுரையீரலும் உடலும் தனி",
  "resp1":"0.5 mm ஆரக் குழாயில் திரவம் {d} mm நகர்ந்தது: V = πr²d = {m} g க்கு {tm} நிமிடத்தில் {V} mm³ O₂, சுமார் {rate} mm³ ஒரு g ஒரு மணிக்கு.","resp2":"சோடா சுண்ணாம்பு (அல்லது KOH) வெளியான CO₂ ஐ உறிஞ்சுகிறது; எனவே O₂ பயன்பாட்டால் மட்டுமே திரவம் நகர்கிறது. இறந்த பட்டாணி அல்லது கண்ணாடி மணிகள் கொண்ட கட்டுப்பாட்டுக் குழாய் வெப்பநிலை, அழுத்த மாற்றங்களைக் காட்டும்.",
  "heart1":"{an} இதயத்தில் {ch} அறைகள், சுற்றோட்டம் {circ}.","heart2":"பறவைகள், பாலூட்டிகளின் வளர்சிதை வீதம் அதிகம். முழு இரட்டைச் சுற்றோட்டம் நுரையீரலுக்குப் பின் இரத்தத்தை இதயத்துக்குத் திருப்புவதால் ஆக்சிஜனேறிய இரத்தம் உயர் அழுத்தத்தில் உடலை அடைகிறது.",
  "conf1":"{Te} °C இல் இயைபவையின் உடல் சுமார் {Tc} °C, வளர்சிதை வீதம் × {mc}; ஒழுங்குபடுத்தி 37 °C இல் இருக்கும், ஆனால் ஓய்வு ஆற்றலின் × {mr} பயன்படுத்தும்.","conf2":"இயைபவை (பெரும்பாலான மீன்கள், ஊர்வன, முதுகெலும்பிலிகள்) குறைந்த ஆற்றல் செலவழிக்கின்றன, ஆனால் வாழிடங்கள் குறைவு. ஒழுங்குபடுத்திகள் சமநிலைப் பேணலால் (ஹைப்போதாலமஸின் எதிர்மறைப் பின்னூட்டம்) பல வாழிடங்களில் வாழ்கின்றன.",
  "surv.dorm":"உறங்குநிலை வளர்சிதை வீதம், இதயத் துடிப்பு, சுவாசம், உடல் வெப்பநிலையைக் குறைக்கிறது. முன்கணிப்பு உறங்குநிலை நிலைகள் மோசமாவதற்கு முன் தொடங்கும் (குளிர்காலத்துக்கு முன் முள்ளெலி); விளைவு உறங்குநிலை பின்னர் (வறட்சியில் நத்தைகளின் கோடை உறக்கம்). தினசரி மந்தநிலை சிறிய பறவைகள், பாலூட்டிகளின் ஆற்றலைச் சேமிக்கிறது.",
  "surv.hib":"வெளியே {Te} °C இல் குளிர்கால உறக்க விலங்கின் உடல் சுமார் {Tb} °C க்குக் குளிர்கிறது, வளர்சிதை வீதம் இயல்பின் சுமார் {mh} % க்கு விழுகிறது; எனவே அதன் கொழுப்பு குளிர்காலம் முழுவதும் போதுமானது.",
  "surv.mig":"வலசை தொலைவு சென்று பாதகமான நிலைகளைத் தவிர்க்கிறது. ஆர்க்டிக் ஆலா ஆர்க்டிக், அண்டார்க்டிக் இடையே ஆண்டுக்குச் சுமார் 70 000 km பறக்கிறது. அறிவியலாளர்கள் கால் வளையங்கள், செயற்கைக்கோள் குறிகள், புவியிடங்காட்டிகளால் வலசையாளர்களைப் பின்தொடர்கின்றனர்; இந்த நடத்தை ஓரளவு பிறவியிலேயே, ஓரளவு கற்றது.",
  "surv.ext":"{Te} °C இல் வெப்பம் விரும்பி தன் சிறந்த வீதத்தின் {gr} % வளர்கிறது, உடல் வெப்பநிலை நுண்ணுயிரி {gm} %. தீவிரச்சூழல் உயிரிகளின் நொதிகள் வெப்பம், அமிலம், உப்பிலும் மடிப்பு விலகுவதில்லை.",
  "surv2":"பாதகமான நிலைகளில் உயிர்வாழ: வளர்சிதையைக் குறைத்தல் (உறங்குநிலை), தொலைவு செல்லுதல் (வலசை), அல்லது தீவிரத்துக்கேற்ப அமைதல் (தீவிரச்சூழல் உயிரிகள்).",
  "ask.resp":"கேளுங்கள்: சுவாசமானிக்கு ஏன் கட்டுப்பாட்டுக் குழாய் தேவை, ஏன் நிலையான வெப்பநிலையில் வைக்க வேண்டும்?",
  "ask.heart":"கேளுங்கள்: மீன்களுக்கு ஒற்றைச் சுற்றோட்டம் போதும், பறவைகளுக்கு ஏன் இரட்டை தேவை?",
  "ask.conf":"கேளுங்கள்: பல்லி காலை வெயிலில் காய்கிறது. அது இயைபவையா ஒழுங்குபடுத்தியா, நடத்தை எப்படி உதவுகிறது?",
  "ask.surv":"கேளுங்கள்: குளிர்கால உறக்கம் சாதாரண உறக்கத்திலிருந்து எப்படி வேறுபடுகிறது?",
  "x.peas":"முளைக்கும் பட்டாணி வளர உணவுச் சேமிப்பைச் சிதைத்து வேகமாகச் சுவாசிக்கிறது. சுவாசமானிகள் பூச்சிகள், புழுக்கள், மரப்பேன்களையும் அளக்கின்றன.",
  "x.fish":"மீன் இதயம் இரத்தத்தைச் செவுள்கள் வழியே, பின் குறைந்த அழுத்தத்தில் உடலுக்கு அனுப்புகிறது; தவளையின் மூவறை இதயம் சிறிது ஆக்சிஜனேறிய, ஆக்சிஜனிறங்கிய இரத்தத்தைக் கலக்க விடுகிறது.",
  "x.lizard":"குளிர் காலையில் பல்லி மந்தமாக இருக்கும், ஏனெனில் அதன் நொதிகள் மெதுவானவை; எலி 37 °C இல் இருக்கும், ஆனால் தன் அளவுக்கு மிக அதிகம் உண்ண வேண்டும்.",
  "x.bear":"டார்மவுஸின் இதயம் நிமிடத்துக்கு நூற்றுக்கணக்கான துடிப்புகளிலிருந்து சிலவற்றுக்குக் குறையலாம்; உடல் கூட்டின் வெப்பநிலை அளவுக்குக் குளிரும்.",
  "x.tern":"ஆர்க்டிக் ஆலாக்கள் ஆண்டுக்கு இரண்டு கோடைகளைக் காண்கின்றன; இமயமலையைக் கடக்கும் வரித்தலை வாத்து போன்ற பல வலசைப் பறவைகள் வழியில் இந்தியாவின் ஈரநிலங்களில் தங்குகின்றன.",
  "x.vent":"வெந்நீர் ஊற்றுகளின் தெர்மஸ் அக்வாட்டிகஸிலிருந்து டாக் பாலிமரேஸ் கிடைத்தது; பிசிஆர் ஐ சாத்தியமாக்கும் வெப்பநிலை நொதி அது.",
  "q1resp":"பலகையில்: சுவாசமானியில் வண்ணத் திரவம் 0.5 mm ஆரக் குழாயில் {tm} நிமிடத்தில் {d} mm நகர்கிறது. பட்டாணியின் நிறை {m} g. ஒரு g ஒரு மணிக்கு O₂ உள்ளெடுப்பைக் காண்க.",
  "q1heart":"பலகையில்: ஒரு {an} இன் இதயத்தையும் சுற்றோட்டத்தையும் விவரித்து அதன் வளர்சிதை வீதத்துடன் இணைக்க.",
  "q1conf":"பலகையில்: வெளியே {Te} °C இல் இயைபவை, ஒழுங்குபடுத்தியின் உடல் வெப்பநிலை என்ன? எது அதிக ஆற்றல் பயன்படுத்துகிறது?",
  "q1surv":"பலகையில்: {sv} ஓர் உயிரி பாதகமான நிலைகளில் உயிர்வாழ எப்படி உதவுகிறது என விளக்குக.",
  "q2":"சுவாசமானித் திரவம் 0.5 mm ஆரக் குழாயில் {tm} நிமிடத்தில் {d} mm நகர்கிறது. நிமிடத்துக்குப் பயன்பட்ட O₂ கனஅளவைக் காண்க.",
  "q3":"ஒருவர் நிமிடத்துக்கு {o} L ஆக்சிஜன் பயன்படுத்துகிறார். ஒவ்வொரு லிட்டர் O₂ உம் சுமார் 20 kJ தருகிறது. வளர்சிதை வீதத்தை நிமிடத்துக்கு kJ இலும் வாட்டிலும் காண்க.",
  "q4.a":"காற்று 5 °C ஆனாலும் 30 °C ஆனாலும் ஒரு விலங்கின் உடல் வெப்பநிலை 39 °C. இயைபவையா ஒழுங்குபடுத்தியா?","q4.b":"ஒரு நண்டின் உடல் திரவங்கள் சுற்றியுள்ள கடல்நீரின் உப்புச் செறிவைப் பின்பற்றுகின்றன. இயைபவையா ஒழுங்குபடுத்தியா?","q4.c":"ஒரு பாம்பின் உடல் வெப்பநிலை குளிர் இரவில் 12 °C, பிற்பகலில் 30 °C. இயைபவையா ஒழுங்குபடுத்தியா?",
  "q5":"ஒரு டார்மவுஸ் இயல்பாக நாளுக்கு {e} kJ பயன்படுத்துகிறது. குளிர்கால உறக்கத்தில் அதில் 4 % பயன்படுத்துகிறது. {n} நாளில் எவ்வளவு ஆற்றல் சேமிக்கிறது?",
  "q6":"ஆர்க்டிக் ஆலா ஆண்டுக்குச் சுமார் 70 000 km பறந்து சுமார் {n} நாள் பறப்பில் செலவிடுகிறது. பறக்கும் நாளுக்குச் சராசரித் தூரத்தைக் காண்க.",
  "s.V":"V = πr²d","s.per":"நிறையாலும் நேரத்தாலும் வகுக்க","s.ch":"அறைகளை எண்ணுக; இரத்தப் பாதையைப் பின்பற்றுக","s.conf":"இயைபவை: உடல் வெளியைப் பின்பற்றும்; ஒழுங்குபடுத்தி: நிலையாக","s.save":"சேமிப்பு = இயல்புப் பயன்பாட்டின் 96 % × நாள்கள்",
  "a.reg":"ஒழுங்குபடுத்தி","a.conf":"இயைபவை","a.mig":"சிறந்த நிலைகளுக்கு இடம்பெயர்கிறது","a.dorm":"ஆற்றல் சேமிக்க வளர்சிதை வீதத்தைக் குறைக்கிறது","a.ext":"நொதிகளும் சவ்வுகளும் நிலையாக இருக்கின்றன","a.hib":"உடல் குளிர்கிறது, வளர்சிதை சில % க்குக் குறைகிறது",
  "c.liquid":"வண்ணத் திரவம்","c.soda":"சோடா சுண்ணாம்பு","c.peas":"பட்டாணி","c.ctrl":"கட்டுப்பாடு","c.gills":"செவுள்கள்","c.lungs":"நுரையீரல்","c.body":"உடல்","c.A":"ஆரிக்கிள்","c.V":"வென்ட்ரிக்கிள்","c.cold":"குளிர்","c.hot":"வெப்பம்","c.out":"வெளி °C","c.bodyT":"உடல் °C","c.MR":"வளர்சிதை வீதம்","c.therm":"வெப்பம் விரும்பி","c.meso":"மிதவெப்பம் விரும்பி","c.route":"ஆண்டுக்குச் சுமார் 70 000 km","c.normal":"இயல்பு","c.hibern":"குளிர்கால உறக்கத்தில்",
  "c.sresp":"கிராமுக்கு மணிக்குப் பயன்பட்ட O₂ = வளர்சிதை வீதம்","c.sheart":"அதிக வளர்சிதை வீதத்துக்கு முழு இரட்டைச் சுற்றோட்டம்","c.sconf":"இயைபவை வெளியைப் பின்பற்றும்; ஒழுங்குபடுத்திகள் நிலைக்கு விலை கொடுக்கும்","c.ssurv":"மெதுவாகு, தொலைவு செல், அல்லது தீவிரத்துக்கேற்ப அமை"
 },
 kn:{
  "name":"ಚಯಾಪಚಯ ಮತ್ತು ಉಳಿವು: ಚಯಾಪಚಯ ದರ, ಅನುರೂಪಿಗಳು ಮತ್ತು ನಿಯಂತ್ರಕಗಳು, ಶೀತನಿದ್ರೆ, ವಲಸೆ, ತೀವ್ರಪರಿಸರ ಜೀವಿಗಳು",
  "fsub":"ಚಯಾಪಚಯ ದರ = ಏಕಮಾನ ಸಮಯದಲ್ಲಿ ಬಳಸಿದ ಶಕ್ತಿ, ಬಳಸಿದ O₂, ಉಂಟಾದ CO₂ ಅಥವಾ ಬಿಡುಗಡೆಯಾದ ಉಷ್ಣದಿಂದ ಅಳೆಯಲಾಗುತ್ತದೆ; ಉಸಿರಾಟ ಮಾಪಕ: ಸೋಡಾ ಸುಣ್ಣ CO₂ ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ ದ್ರವದ ಚಲನೆ = ಬಳಸಿದ O₂, V = πr²d; ಅನುರೂಪಿಗಳು ದೇಹ ಸ್ಥಿತಿಯನ್ನು ಪರಿಸರದೊಂದಿಗೆ ಬದಲಾಗಲು ಬಿಡುತ್ತವೆ, ನಿಯಂತ್ರಕಗಳು ಶಕ್ತಿ ವೆಚ್ಚದಲ್ಲಿ ಸ್ಥಿರವಾಗಿಡುತ್ತವೆ; ಪ್ರತಿಕೂಲ ಸ್ಥಿತಿಗಳನ್ನು ಸುಪ್ತಾವಸ್ಥೆ (ಶೀತನಿದ್ರೆ, ಗ್ರೀಷ್ಮನಿದ್ರೆ, ದೈನಂದಿನ ಜಡತೆ) ಅಥವಾ ವಲಸೆಯಿಂದ ದಾಟುತ್ತವೆ; ತೀವ್ರಪರಿಸರ ಜೀವಿಗಳು ತೀವ್ರ ಉಷ್ಣ, ಲವಣ, ಆಮ್ಲತೆಯಲ್ಲಿ ಬೆಳೆಯುತ್ತವೆ",
  "idea":"ಪ್ರತಿ ಜೀವಿಯೂ ಒಳಬರುವ ಮತ್ತು ಹೊರಹೋಗುವ ಶಕ್ತಿಯನ್ನು ಸಮತೋಲನಗೊಳಿಸಬೇಕು. ಅದರ ಚಯಾಪಚಯ ದರವನ್ನು ಉಸಿರಾಟ ಮಾಪಕ (ಬಳಸಿದ ಆಕ್ಸಿಜನ್) ಅಥವಾ ಕ್ಯಾಲೊರಿಮಾಪಕ (ಉಷ್ಣ) ದಿಂದ ಅಳೆಯಬಹುದು. ಹೆಚ್ಚಿನ ಚಯಾಪಚಯ ದರಕ್ಕೆ ಸಮರ್ಥ ಆಕ್ಸಿಜನ್ ಪೂರೈಕೆ ಬೇಕು; ಆದ್ದರಿಂದ ಪಕ್ಷಿ, ಸಸ್ತನಿಗಳಿಗೆ ನಾಲ್ಕು ಕೋಣೆಯ ಹೃದಯ ಮತ್ತು ಪೂರ್ಣ ದ್ವಿ ಪರಿಚಲನೆ. ಅನುರೂಪಿಗಳು ಶಕ್ತಿ ಉಳಿಸುತ್ತವೆ, ಆದರೆ ಸ್ಥಿರ ಆವಾಸಗಳಿಗೆ ಸೀಮಿತ; ನಿಯಂತ್ರಕಗಳು ಬಹುತೇಕ ಎಲ್ಲೆಡೆ ಬದುಕುತ್ತವೆ, ಆದರೆ ಬೆಲೆ ತೆರುತ್ತವೆ. ಸ್ಥಿತಿ ಕಠಿಣವಾದರೆ ಜೀವಿಗಳು ಚಯಾಪಚಯ ತಗ್ಗಿಸುತ್ತವೆ (ಸುಪ್ತಾವಸ್ಥೆ, ಶೀತನಿದ್ರೆ) ಅಥವಾ ಹೊರಡುತ್ತವೆ (ವಲಸೆ); ತೀವ್ರಪರಿಸರ ಜೀವಿಗಳ ಕಿಣ್ವಗಳು ಇತರವು ಕೆಡುವಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.d":"ದ್ರವದ ಚಲನೆ d","p.tm":"ಸಮಯ","p.m":"ಜೀವಿಗಳ ದ್ರವ್ಯರಾಶಿ","p.an":"ಪ್ರಾಣಿ","p.Te":"ಹೊರಗಿನ ತಾಪ","p.sv":"ತಂತ್ರ",
  "ex.peas":"🌱 ಉಸಿರಾಟ ಮಾಪಕದಲ್ಲಿ ಮೊಳಕೆಯೊಡೆಯುವ ಬಟಾಣಿ","ex.fish":"🐟 ಮೀನು, ಕಪ್ಪೆ, ಪಕ್ಷಿಯ ಹೃದಯಗಳು","ex.lizard":"🦎 ಚಳಿಯಲ್ಲಿ ಹಲ್ಲಿ ಮತ್ತು ಇಲಿ","ex.bear":"🐻 ಶೀತನಿದ್ರೆಯಲ್ಲಿ ಡಾರ್‌ಮೌಸ್","ex.tern":"🐦 ಆರ್ಕ್ಟಿಕ್ ಟರ್ನ್ ವಲಸೆ","ex.vent":"🌋 ಬಿಸಿನೀರಿನ ಬುಗ್ಗೆಯ ಬ್ಯಾಕ್ಟೀರಿಯಾ: ತೀವ್ರಪರಿಸರ ಜೀವಿಗಳು",
  "mode.resp":"ಚಯಾಪಚಯ ದರ ಮತ್ತು ಉಸಿರಾಟ ಮಾಪಕಗಳು","mode.heart":"ಆಕ್ಸಿಜನ್ ಪೂರೈಕೆ: ಹೃದಯಗಳು","mode.conf":"ಅನುರೂಪಿಗಳು ಮತ್ತು ನಿಯಂತ್ರಕಗಳು","mode.surv":"ಪ್ರತಿಕೂಲ ಸ್ಥಿತಿಯಲ್ಲಿ ಉಳಿವು",
  "an.fish":"ಮೀನು","an.amph":"ಉಭಯವಾಸಿ","an.bird":"ಪಕ್ಷಿ ಅಥವಾ ಸಸ್ತನಿ","sv.dorm":"ಸುಪ್ತಾವಸ್ಥೆ (ಗ್ರೀಷ್ಮನಿದ್ರೆ, ಜಡತೆ, ಡಯಾಪಾಸ್)","sv.hib":"ಶೀತನಿದ್ರೆ","sv.mig":"ವಲಸೆ","sv.ext":"ತೀವ್ರಪರಿಸರ ಜೀವಿ",
  "v.V":"ಬಳಸಿದ ಆಕ್ಸಿಜನ್","v.rate":"O₂ ಗ್ರಹಣ ದರ (mm³ ಪ್ರತಿ g ಪ್ರತಿ h)","v.ch":"ಹೃದಯದ ಕೋಣೆಗಳು","v.circ":"ಪರಿಚಲನೆ","v.Tc":"ಅನುರೂಪಿಯ ದೇಹ ತಾಪ","v.Tr":"ನಿಯಂತ್ರಕದ ದೇಹ ತಾಪ","v.MRc":"ಅನುರೂಪಿಯ ಚಯಾಪಚಯ ದರ","v.MRr":"ನಿಯಂತ್ರಕದ ಚಯಾಪಚಯ ದರ","v.Tb":"ದೇಹ ತಾಪ","v.MR":"ಚಯಾಪಚಯ ದರ (ಸಾಮಾನ್ಯದ %)","v.gr":"ಉಷ್ಣಪ್ರಿಯ ಜೀವಿಯ ಬೆಳವಣಿಗೆ","v.gm":"ಮಧ್ಯೋಷ್ಣಪ್ರಿಯ ಜೀವಿಯ ಬೆಳವಣಿಗೆ",
  "circ.fish":"ಏಕ: ಹೃದಯ → ಕಿವಿರು → ದೇಹ","circ.amph":"ಅಪೂರ್ಣ ದ್ವಿ: ಸ್ವಲ್ಪ ಬೆರಕೆ","circ.bird":"ಪೂರ್ಣ ದ್ವಿ: ಶ್ವಾಸಕೋಶ ಮತ್ತು ದೇಹ ಪ್ರತ್ಯೇಕ",
  "resp1":"0.5 mm ತ್ರಿಜ್ಯದ ನಳಿಕೆಯಲ್ಲಿ ದ್ರವ {d} mm ಚಲಿಸಿತು: V = πr²d = {m} g ಗೆ {tm} ನಿಮಿಷದಲ್ಲಿ {V} mm³ O₂, ಸುಮಾರು {rate} mm³ ಪ್ರತಿ g ಪ್ರತಿ ಗಂಟೆ.","resp2":"ಸೋಡಾ ಸುಣ್ಣ (ಅಥವಾ KOH) ಬಿಡುಗಡೆಯಾದ CO₂ ಹೀರುತ್ತದೆ; ಆದ್ದರಿಂದ O₂ ಬಳಕೆಯಿಂದ ಮಾತ್ರ ದ್ರವ ಚಲಿಸುತ್ತದೆ. ಸತ್ತ ಬಟಾಣಿ ಅಥವಾ ಗಾಜಿನ ಮಣಿಗಳ ನಿಯಂತ್ರಣ ನಳಿಕೆ ತಾಪ ಅಥವಾ ಒತ್ತಡದ ಬದಲಾವಣೆ ತೋರಿಸುತ್ತದೆ.",
  "heart1":"{an} ಹೃದಯದಲ್ಲಿ {ch} ಕೋಣೆಗಳು, ಪರಿಚಲನೆ {circ}.","heart2":"ಪಕ್ಷಿ, ಸಸ್ತನಿಗಳ ಚಯಾಪಚಯ ದರ ಹೆಚ್ಚು. ಪೂರ್ಣ ದ್ವಿ ಪರಿಚಲನೆ ಶ್ವಾಸಕೋಶದ ನಂತರ ರಕ್ತವನ್ನು ಹೃದಯಕ್ಕೆ ಮರಳಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಆಕ್ಸಿಜನೀಕೃತ ರಕ್ತ ಹೆಚ್ಚು ಒತ್ತಡದಲ್ಲಿ ದೇಹ ತಲುಪುತ್ತದೆ.",
  "conf1":"{Te} °C ನಲ್ಲಿ ಅನುರೂಪಿಯ ದೇಹ ಸುಮಾರು {Tc} °C, ಚಯಾಪಚಯ ದರ × {mc}; ನಿಯಂತ್ರಕ 37 °C ನಲ್ಲಿರುತ್ತದೆ, ಆದರೆ ವಿಶ್ರಾಂತಿ ಶಕ್ತಿಯ × {mr} ಬಳಸುತ್ತದೆ.","conf2":"ಅನುರೂಪಿಗಳು (ಹೆಚ್ಚಿನ ಮೀನು, ಸರೀಸೃಪ, ಅಕಶೇರುಕಗಳು) ಕಡಿಮೆ ಶಕ್ತಿ ಖರ್ಚು ಮಾಡುತ್ತವೆ, ಆದರೆ ಆವಾಸಗಳು ಸೀಮಿತ. ನಿಯಂತ್ರಕಗಳು ಸಮಸ್ಥಿತಿ (ಹೈಪೋಥಾಲಮಸ್‌ನ ಋಣ ಪ್ರತಿಪೋಷಣೆ) ಯಿಂದ ಅನೇಕ ಆವಾಸಗಳಲ್ಲಿ ಬದುಕುತ್ತವೆ.",
  "surv.dorm":"ಸುಪ್ತಾವಸ್ಥೆ ಚಯಾಪಚಯ ದರ, ಹೃದಯ ಬಡಿತ, ಉಸಿರಾಟ, ದೇಹ ತಾಪವನ್ನು ತಗ್ಗಿಸುತ್ತದೆ. ಮುನ್ಸೂಚಕ ಸುಪ್ತಾವಸ್ಥೆ ಸ್ಥಿತಿ ಹದಗೆಡುವ ಮೊದಲೇ ಶುರು (ಚಳಿಗಾಲಕ್ಕೆ ಮೊದಲು ಮುಳ್ಳುಹಂದಿ); ಪರಿಣಾಮಿ ಸುಪ್ತಾವಸ್ಥೆ ನಂತರ (ಬರಗಾಲದಲ್ಲಿ ಬಸವನಹುಳುಗಳ ಗ್ರೀಷ್ಮನಿದ್ರೆ). ದೈನಂದಿನ ಜಡತೆ ಸಣ್ಣ ಪಕ್ಷಿ, ಸಸ್ತನಿಗಳ ಶಕ್ತಿ ಉಳಿಸುತ್ತದೆ.",
  "surv.hib":"ಹೊರಗೆ {Te} °C ನಲ್ಲಿ ಶೀತನಿದ್ರೆಯ ಪ್ರಾಣಿಯ ದೇಹ ಸುಮಾರು {Tb} °C ಗೆ ತಣ್ಣಗಾಗುತ್ತದೆ, ಚಯಾಪಚಯ ದರ ಸಾಮಾನ್ಯದ ಸುಮಾರು {mh} % ಗೆ ಇಳಿಯುತ್ತದೆ; ಆದ್ದರಿಂದ ಅದರ ಕೊಬ್ಬು ಚಳಿಗಾಲವಿಡೀ ಸಾಕು.",
  "surv.mig":"ವಲಸೆ ದೂರ ಹೋಗಿ ಪ್ರತಿಕೂಲ ಸ್ಥಿತಿ ತಪ್ಪಿಸುತ್ತದೆ. ಆರ್ಕ್ಟಿಕ್ ಟರ್ನ್ ಆರ್ಕ್ಟಿಕ್ ಮತ್ತು ಅಂಟಾರ್ಕ್ಟಿಕ್ ನಡುವೆ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 70 000 km ಹಾರುತ್ತದೆ. ವಿಜ್ಞಾನಿಗಳು ಕಾಲುಂಗುರ, ಉಪಗ್ರಹ ಗುರುತುಪಟ್ಟಿ, ಭೂ-ಸ್ಥಾನಸೂಚಕಗಳಿಂದ ವಲಸಿಗರನ್ನು ಹಿಂಬಾಲಿಸುತ್ತಾರೆ; ಈ ವರ್ತನೆ ಭಾಗಶಃ ಸಹಜ, ಭಾಗಶಃ ಕಲಿತದ್ದು.",
  "surv.ext":"{Te} °C ನಲ್ಲಿ ಉಷ್ಣಪ್ರಿಯ ಜೀವಿ ತನ್ನ ಉತ್ತಮ ದರದ {gr} % ಬೆಳೆಯುತ್ತದೆ, ದೇಹ-ತಾಪದ ಸೂಕ್ಷ್ಮಜೀವಿ {gm} %. ತೀವ್ರಪರಿಸರ ಜೀವಿಗಳ ಕಿಣ್ವಗಳು ಉಷ್ಣ, ಆಮ್ಲ, ಲವಣದಲ್ಲೂ ಮಡಿಕೆ ಬಿಡುವುದಿಲ್ಲ.",
  "surv2":"ಪ್ರತಿಕೂಲ ಸ್ಥಿತಿಯಲ್ಲಿ ಉಳಿಯಲು: ಚಯಾಪಚಯ ತಗ್ಗಿಸುವುದು (ಸುಪ್ತಾವಸ್ಥೆ), ದೂರ ಹೋಗುವುದು (ವಲಸೆ), ಅಥವಾ ತೀವ್ರತೆಗೆ ತಕ್ಕಂತೆ ರಚನೆ (ತೀವ್ರಪರಿಸರ ಜೀವಿಗಳು).",
  "ask.resp":"ಕೇಳಿ: ಉಸಿರಾಟ ಮಾಪಕಕ್ಕೆ ನಿಯಂತ್ರಣ ನಳಿಕೆ ಏಕೆ ಬೇಕು, ಸ್ಥಿರ ತಾಪದಲ್ಲಿ ಏಕೆ ಇಡಬೇಕು?",
  "ask.heart":"ಕೇಳಿ: ಮೀನುಗಳಿಗೆ ಏಕ ಪರಿಚಲನೆ ಸಾಕು, ಪಕ್ಷಿಗಳಿಗೆ ದ್ವಿ ಪರಿಚಲನೆ ಏಕೆ ಬೇಕು?",
  "ask.conf":"ಕೇಳಿ: ಹಲ್ಲಿ ಬೆಳಿಗ್ಗೆ ಬಿಸಿಲು ಕಾಯಿಸುತ್ತದೆ. ಅದು ಅನುರೂಪಿಯೋ ನಿಯಂತ್ರಕವೋ, ವರ್ತನೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?",
  "ask.surv":"ಕೇಳಿ: ಶೀತನಿದ್ರೆ ಸಾಮಾನ್ಯ ನಿದ್ರೆಗಿಂತ ಹೇಗೆ ಭಿನ್ನ?",
  "x.peas":"ಮೊಳಕೆಯೊಡೆಯುವ ಬಟಾಣಿ ಬೆಳೆಯಲು ಆಹಾರ ಸಂಗ್ರಹ ಒಡೆಯುತ್ತಾ ವೇಗವಾಗಿ ಉಸಿರಾಡುತ್ತದೆ. ಉಸಿರಾಟ ಮಾಪಕಗಳು ಕೀಟ, ಹುಳು, ಮರಹುಳುಗಳನ್ನೂ ಅಳೆಯುತ್ತವೆ.",
  "x.fish":"ಮೀನಿನ ಹೃದಯ ರಕ್ತವನ್ನು ಕಿವಿರುಗಳ ಮೂಲಕ, ನಂತರ ಕಡಿಮೆ ಒತ್ತಡದಲ್ಲಿ ದೇಹಕ್ಕೆ ಕಳಿಸುತ್ತದೆ; ಕಪ್ಪೆಯ ಮೂರು ಕೋಣೆಯ ಹೃದಯ ಸ್ವಲ್ಪ ಆಕ್ಸಿಜನೀಕೃತ ಮತ್ತು ಆಕ್ಸಿಜನ್‌ರಹಿತ ರಕ್ತ ಬೆರೆಯಲು ಬಿಡುತ್ತದೆ.",
  "x.lizard":"ಚಳಿಯ ಬೆಳಿಗ್ಗೆ ಹಲ್ಲಿ ಮಂದವಾಗಿರುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಕಿಣ್ವಗಳು ನಿಧಾನ; ಇಲಿ 37 °C ನಲ್ಲಿರುತ್ತದೆ, ಆದರೆ ತನ್ನ ಗಾತ್ರಕ್ಕೆ ಬಹಳ ಹೆಚ್ಚು ತಿನ್ನಬೇಕು.",
  "x.bear":"ಡಾರ್‌ಮೌಸ್‌ನ ಹೃದಯ ನಿಮಿಷಕ್ಕೆ ನೂರಾರು ಬಡಿತದಿಂದ ಕೆಲವಕ್ಕೆ ಇಳಿಯಬಹುದು, ದೇಹ ಗೂಡಿನ ತಾಪದಷ್ಟು ತಣ್ಣಗಾಗುತ್ತದೆ.",
  "x.tern":"ಆರ್ಕ್ಟಿಕ್ ಟರ್ನ್‌ಗಳು ವರ್ಷಕ್ಕೆ ಎರಡು ಬೇಸಿಗೆ ಕಾಣುತ್ತವೆ; ಹಿಮಾಲಯ ದಾಟುವ ಪಟ್ಟೆತಲೆ ಹೆಬ್ಬಾತಿನಂತಹ ಅನೇಕ ವಲಸೆ ಹಕ್ಕಿಗಳು ದಾರಿಯಲ್ಲಿ ಭಾರತದ ಜೌಗು ಪ್ರದೇಶಗಳಲ್ಲಿ ತಂಗುತ್ತವೆ.",
  "x.vent":"ಬಿಸಿನೀರಿನ ಬುಗ್ಗೆಯ ಥರ್ಮಸ್ ಅಕ್ವಾಟಿಕಸ್‌ನಿಂದ ಟ್ಯಾಕ್ ಪಾಲಿಮರೇಸ್ ಸಿಕ್ಕಿತು; ಪಿಸಿಆರ್ ಸಾಧ್ಯವಾಗಿಸುವ ಉಷ್ಣ-ಸ್ಥಿರ ಕಿಣ್ವ.",
  "q1resp":"ಫಲಕದಲ್ಲಿ: ಉಸಿರಾಟ ಮಾಪಕದಲ್ಲಿ ಬಣ್ಣದ ದ್ರವ 0.5 mm ತ್ರಿಜ್ಯದ ನಳಿಕೆಯಲ್ಲಿ {tm} ನಿಮಿಷದಲ್ಲಿ {d} mm ಚಲಿಸುತ್ತದೆ. ಬಟಾಣಿಯ ದ್ರವ್ಯರಾಶಿ {m} g. ಪ್ರತಿ g ಪ್ರತಿ ಗಂಟೆ O₂ ಗ್ರಹಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1heart":"ಫಲಕದಲ್ಲಿ: ಒಂದು {an} ನ ಹೃದಯ ಮತ್ತು ಪರಿಚಲನೆ ವಿವರಿಸಿ, ಅದರ ಚಯಾಪಚಯ ದರದೊಂದಿಗೆ ಜೋಡಿಸಿ.",
  "q1conf":"ಫಲಕದಲ್ಲಿ: ಹೊರಗೆ {Te} °C ನಲ್ಲಿ ಅನುರೂಪಿ ಮತ್ತು ನಿಯಂತ್ರಕದ ದೇಹ ತಾಪ ಎಷ್ಟು? ಯಾವುದು ಹೆಚ್ಚು ಶಕ್ತಿ ಬಳಸುತ್ತದೆ?",
  "q1surv":"ಫಲಕದಲ್ಲಿ: {sv} ಜೀವಿಯು ಪ್ರತಿಕೂಲ ಸ್ಥಿತಿಯಲ್ಲಿ ಉಳಿಯಲು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಎಂದು ವಿವರಿಸಿ.",
  "q2":"ಉಸಿರಾಟ ಮಾಪಕದ ದ್ರವ 0.5 mm ತ್ರಿಜ್ಯದ ನಳಿಕೆಯಲ್ಲಿ {tm} ನಿಮಿಷದಲ್ಲಿ {d} mm ಚಲಿಸುತ್ತದೆ. ನಿಮಿಷಕ್ಕೆ ಬಳಸಿದ O₂ ಗಾತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಬ್ಬ ವ್ಯಕ್ತಿ ನಿಮಿಷಕ್ಕೆ {o} L ಆಕ್ಸಿಜನ್ ಬಳಸುತ್ತಾನೆ. ಪ್ರತಿ ಲೀಟರ್ O₂ ಸುಮಾರು 20 kJ ಕೊಡುತ್ತದೆ. ಚಯಾಪಚಯ ದರವನ್ನು ನಿಮಿಷಕ್ಕೆ kJ ಮತ್ತು ವಾಟ್‌ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4.a":"ಗಾಳಿ 5 °C ಆಗಲಿ 30 °C ಆಗಲಿ ಒಂದು ಪ್ರಾಣಿಯ ದೇಹ ತಾಪ 39 °C. ಅನುರೂಪಿಯೋ ನಿಯಂತ್ರಕವೋ?","q4.b":"ಒಂದು ಏಡಿಯ ದೇಹ ದ್ರವಗಳು ಸುತ್ತಲಿನ ಸಮುದ್ರ ನೀರಿನ ಲವಣ ಸಾಂದ್ರತೆಯನ್ನು ಅನುಸರಿಸುತ್ತವೆ. ಅನುರೂಪಿಯೋ ನಿಯಂತ್ರಕವೋ?","q4.c":"ಒಂದು ಹಾವಿನ ದೇಹ ತಾಪ ಚಳಿಯ ರಾತ್ರಿ 12 °C, ಮಧ್ಯಾಹ್ನ 30 °C. ಅನುರೂಪಿಯೋ ನಿಯಂತ್ರಕವೋ?",
  "q5":"ಒಂದು ಡಾರ್‌ಮೌಸ್ ಸಾಮಾನ್ಯವಾಗಿ ದಿನಕ್ಕೆ {e} kJ ಬಳಸುತ್ತದೆ. ಶೀತನಿದ್ರೆಯಲ್ಲಿ ಅದರ 4 % ಬಳಸುತ್ತದೆ. {n} ದಿನಗಳಲ್ಲಿ ಎಷ್ಟು ಶಕ್ತಿ ಉಳಿಯುತ್ತದೆ?",
  "q6":"ಆರ್ಕ್ಟಿಕ್ ಟರ್ನ್ ವರ್ಷಕ್ಕೆ ಸುಮಾರು 70 000 km ಹಾರಿ ಸುಮಾರು {n} ದಿನ ಹಾರಾಟದಲ್ಲಿ ಕಳೆಯುತ್ತದೆ. ಹಾರುವ ದಿನಕ್ಕೆ ಸರಾಸರಿ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.V":"V = πr²d","s.per":"ದ್ರವ್ಯರಾಶಿ ಮತ್ತು ಸಮಯದಿಂದ ಭಾಗಿಸಿ","s.ch":"ಕೋಣೆಗಳನ್ನು ಎಣಿಸಿ; ರಕ್ತದ ದಾರಿ ಅನುಸರಿಸಿ","s.conf":"ಅನುರೂಪಿ: ದೇಹ ಹೊರಗನ್ನು ಅನುಸರಿಸುತ್ತದೆ; ನಿಯಂತ್ರಕ: ಸ್ಥಿರ","s.save":"ಉಳಿತಾಯ = ಸಾಮಾನ್ಯ ಬಳಕೆಯ 96 % × ದಿನಗಳು",
  "a.reg":"ನಿಯಂತ್ರಕ","a.conf":"ಅನುರೂಪಿ","a.mig":"ಉತ್ತಮ ಸ್ಥಿತಿಯ ಕಡೆ ಹೋಗುತ್ತದೆ","a.dorm":"ಶಕ್ತಿ ಉಳಿಸಲು ಚಯಾಪಚಯ ದರ ತಗ್ಗಿಸುತ್ತದೆ","a.ext":"ಕಿಣ್ವ ಮತ್ತು ಪೊರೆಗಳು ಸ್ಥಿರ","a.hib":"ದೇಹ ತಣ್ಣಗಾಗುತ್ತದೆ, ಚಯಾಪಚಯ ಕೆಲವು % ಗೆ ಇಳಿಯುತ್ತದೆ",
  "c.liquid":"ಬಣ್ಣದ ದ್ರವ","c.soda":"ಸೋಡಾ ಸುಣ್ಣ","c.peas":"ಬಟಾಣಿ","c.ctrl":"ನಿಯಂತ್ರಣ","c.gills":"ಕಿವಿರು","c.lungs":"ಶ್ವಾಸಕೋಶ","c.body":"ದೇಹ","c.A":"ಹೃತ್ಕರ್ಣ","c.V":"ಹೃತ್ಕುಕ್ಷಿ","c.cold":"ಚಳಿ","c.hot":"ಬಿಸಿ","c.out":"ಹೊರಗೆ °C","c.bodyT":"ದೇಹ °C","c.MR":"ಚಯಾಪಚಯ ದರ","c.therm":"ಉಷ್ಣಪ್ರಿಯ","c.meso":"ಮಧ್ಯೋಷ್ಣಪ್ರಿಯ","c.route":"ವರ್ಷಕ್ಕೆ ಸುಮಾರು 70 000 km","c.normal":"ಸಾಮಾನ್ಯ","c.hibern":"ಶೀತನಿದ್ರೆಯಲ್ಲಿ",
  "c.sresp":"ಗ್ರಾಂಗೆ ಗಂಟೆಗೆ ಬಳಸಿದ O₂ = ಚಯಾಪಚಯ ದರ","c.sheart":"ಹೆಚ್ಚು ಚಯಾಪಚಯ ದರಕ್ಕೆ ಪೂರ್ಣ ದ್ವಿ ಪರಿಚಲನೆ","c.sconf":"ಅನುರೂಪಿಗಳು ಹೊರಗನ್ನು ಅನುಸರಿಸುತ್ತವೆ; ನಿಯಂತ್ರಕಗಳು ಸ್ಥಿರತೆಗೆ ಬೆಲೆ ತೆರುತ್ತವೆ","c.ssurv":"ನಿಧಾನಿಸು, ದೂರ ಹೋಗು, ಅಥವಾ ತೀವ್ರತೆಗೆ ತಕ್ಕಂತೆ ಇರು"
 }
};
Object.values(I18N).forEach(o=>Object.keys(o).forEach(k=>{ o[k]=F(o[k]); }));
TB.topic({
id:ID, subj:'bio', ord:68.5, short:"V = πr²d · 🐻 💤 🦅 🦠",
hint:[],
route:[{re:'metabolic rate|respirometer|calorimeter|conformer|regulator|hibernat|aestivat|estivat|torpor|diapause|migrat(ion|ory)|extremophile|thermophile|dormanc|tasa metab[oó]lica|respir[oó]metro|conformador|regulador|hibernaci|letargo|migraci[oó]n|extrem[oó]filo|term[oó]filo', s:16},{kw:'mtx', s:16}],
formula:'V = πr²d · O₂ ÷ (m × t) · 🐻 💤 ≈ 4 %',
params:{ md:{l:'p.md',choice:MODES}, d:{l:'p.d',u:'mm',min:0,max:50,step:0.5}, tm:{l:'p.tm',u:MIN,min:1,max:60,step:1}, m:{l:'p.m',u:'g',min:1,max:100,step:0.5,kind:'mass'},
  an:{l:'p.an',choice:AN}, Te:{l:'p.Te',u:'°C',min:-10,max:110,step:1}, sv:{l:'p.sv',choice:SV} },
examples:[
  {id:'peas',set:{md:MODES[0],d:12,tm:10,m:10,an:AN[0],Te:20,sv:SV[0]}},
  {id:'fish',set:{md:MODES[1],d:12,tm:10,m:10,an:AN[0],Te:20,sv:SV[0]}},
  {id:'lizard',set:{md:MODES[2],d:12,tm:10,m:10,an:AN[0],Te:10,sv:SV[0]}},
  {id:'bear',set:{md:MODES[3],d:12,tm:10,m:10,an:AN[0],Te:2,sv:SV[1]}},
  {id:'tern',set:{md:MODES[3],d:12,tm:10,m:10,an:AN[2],Te:20,sv:SV[2]}},
  {id:'vent',set:{md:MODES[3],d:12,tm:10,m:10,an:AN[0],Te:75,sv:SV[3]}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.md'),tx('mode.'+r.md)]];
  if(r.md==='resp') v.push([tx('p.d'),fmt(r.d)+' mm'],[tx('v.V'),fmt(r.V,3)+' mm³'],[tx('p.m'),fmt(r.ms)+' g'],[tx('v.rate'),fmt(r.rate,3)]);
  else if(r.md==='heart') v.push([tx('p.an'),tx('an.'+r.ak)],[tx('v.ch'),String(r.ai+2)],[tx('v.circ'),tx('circ.'+r.ak)]);
  else if(r.md==='conf') v.push([tx('p.Te'),fmt(r.Te)+' °C'],[tx('v.Tc'),fmt(r.Tc)+' °C'],[tx('v.Tr'),'37 °C'],[tx('v.MRc'),'× '+fmt(r.MRc,2)],[tx('v.MRr'),'× '+fmt(r.MRr,2)]);
  else { v.push([tx('p.sv'),tx('sv.'+r.sk)],[tx('p.Te'),fmt(r.Te)+' °C']); if(r.sk==='hib') v.push([tx('v.Tb'),fmt(r.Tb)+' °C'],[tx('v.MR'),fmt(r.MRh)+' %']); else if(r.sk==='ext') v.push([tx('v.gr'),fmt(r.gr*100,0)+' %'],[tx('v.gm'),fmt(r.gm*100,0)+' %']); }
  return v; },
simple(p,r,ex){ const out=[], m=r.md, T=fmt(r.Te);
  if(m==='resp'){ out.push(`${fmt(r.ms)} g of germinating peas sit in a sealed tube (a respirometer) for ${fmt(r.tm)} min. As they breathe, a drop of coloured liquid in a thin tube moves ${fmt(r.d)} mm.`);
    out.push('<b>Metabolic rate</b> = how fast a living thing uses energy. Breathing cells use up oxygen, and soda lime soaks up the CO₂ they give out, so the gas inside shrinks and pulls the liquid along.');
    if(r.d===0) out.push('The liquid did not move (0 mm), so <b>no oxygen</b> was used, just like the control tube with nothing alive in it.');
    else { out.push(`The tube is a thin cylinder 0.5 mm in radius. Oxygen used = 3.14 × 0.5 × 0.5 × ${fmt(r.d)} ≈ <b>${fmt(r.V,3)} mm³</b> (cubic millimetres).`);
      out.push(`Per gram, per hour: ${fmt(r.V,3)} ÷ ${fmt(r.ms)} g ÷ ${fmt(r.tm)} min × 60 ≈ <b>${fmt(r.rate,3)} mm³</b> of oxygen per g per hour.`); }
    out.push('Try it: drag the "liquid movement d" slider and watch the green rate number change.'); }
  else if(m==='heart'){ const n=r.ai+2, nm={fish:'fish',amph:'frog (amphibian)',bird:'bird or mammal'}[r.ak];
    out.push(`Every animal's heart pumps blood that carries oxygen to the body. The board shows a <b>${nm}</b> heart with ${n} chambers (rooms).`);
    out.push('Animals that burn energy fast, like warm birds and mammals, need oxygen-rich blood kept apart from used blood. Each extra chamber helps keep them apart.');
    out.push({fish:'A fish has <b>one loop</b>: heart → gills (to pick up oxygen) → body → back to the heart. Blood passes the heart once per trip.',amph:'A frog has <b>two loops</b> (lungs and body), but they share one pumping room, so some fresh and used blood <b>mix</b>.',bird:'A bird or mammal has <b>two separate loops</b>: one to the lungs, one to the body. Fresh and used blood never mix, so the body gets the richest blood.'}[r.ak]);
    out.push('Try it: switch the animal and watch the number of chambers and the blood loops change.'); }
  else if(m==='conf'){ out.push(`A lizard and a mouse sit outside at ${T} °C (degrees Celsius).`);
    out.push('A <b>conformer</b> (the lizard) lets its body temperature follow the outside. A <b>regulator</b> (the mouse) keeps its body at 37 °C, but pays for it with extra energy.');
    out.push(`The lizard's body is ${fmt(r.Tc)} °C. Its body works at × ${fmt(r.MRc,2)} its speed at 20 °C: every 10 °C colder roughly halves it, every 10 °C warmer doubles it.`);
    out.push(`The mouse stays at 37 °C. Its energy use is × ${fmt(r.MRr,2)} normal`+(r.MRr>1.001?(r.Te<25?': it burns extra fuel to keep warm.':': it works extra to cool down.'):': it is comfortable here.'));
    out.push('Try it: drag the outside temperature and watch the lizard’s line follow it while the mouse’s line stays flat at 37 °C.'); }
  else { const k=r.sk;
    out.push({dorm:`Outside it is ${T} °C. Snails, hedgehogs and some insects go <b>dormant</b>: a deep rest.`,hib:`Outside it is ${T} °C. A dormouse curls up to <b>hibernate</b> for the winter.`,mig:'Winter is coming. The Arctic tern <b>migrates</b>, flying about 70 000 km a year between the Arctic and the Antarctic.',ext:`In a hot spring at ${T} °C live <b>extremophiles</b>: microbes built for extreme places.`}[k]);
    out.push('When conditions get harsh (cold, drought, heat), living things survive by <b>slowing down</b>, <b>moving away</b>, or being <b>built for the extreme</b>.');
    out.push({dorm:'Dormancy lowers heart rate, breathing and body temperature, so very little food is used until good times return.',hib:`Its body cools to about ${fmt(r.Tb)} °C and burns only about <b>${fmt(r.MRh)} %</b> of its normal energy, so its stored fat lasts the whole winter.`,mig:'Moving away avoids the bad season completely. Scientists follow migrants with leg rings and satellite tags.',ext:`A heat-loving microbe grows at <b>${fmt(r.gr*100,0)} %</b> of its best speed here; a microbe used to body heat manages ${fmt(r.gm*100,0)} %. Heat-lovers have proteins that stay in shape when hot.`}[k]);
    out.push(k==='ext'?'Try it: drag the outside temperature to about 72 °C and watch the heat-lover reach its best growth.':'Try it: switch the strategy and compare how each one deals with the same harsh weather.'); }
  return out; },
talk(p,r,ex){ const o={d:fmt(r.d),V:fmt(r.V,3),tm:fmt(r.tm),m:fmt(r.ms),rate:fmt(r.rate,3),an:tx('an.'+r.ak),ch:r.ai+2,circ:tx('circ.'+r.ak),Te:fmt(r.Te),Tc:fmt(r.Tc),mc:fmt(r.MRc,2),mr:fmt(r.MRr,2),Tb:fmt(r.Tb),mh:fmt(r.MRh),gr:fmt(r.gr*100,0),gm:fmt(r.gm*100,0)};
  const m=r.md, first=m==='surv'?tx('surv.'+r.sk,o):tx(m+'1',o), second=m==='surv'?tx('surv2'):tx(m+'2',o);
  return [first,second,tx('ask.'+m),tx('x.'+ex.id),tx(m==='conf'?'surv2':'resp2')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, done=t>=999, ink=THEME.ink;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15);
  if(m==='resp'){
    // two respirometer tubes (peas and control) joined by a manometer capillary; liquid creeps towards the peas
    const tube=(x,lab,alive)=>{ c.strokeStyle=ink; c.lineWidth=3; rr(c,x,120,110,220,16); c.stroke(); c.fillStyle='#546e7a'; c.fillRect(x+10,290,90,40); label(c,tx('c.soda'),x+55,310,'#eceff1',10);
      c.fillStyle='#bdbdbd'; c.fillRect(x+10,270,90,8); for(let i=0;i<9;i++){ c.fillStyle=alive?'#9ccc65':'#bcaaa4'; c.beginPath(); c.arc(x+22+(i%5)*18,170+Math.floor(i/5)*30,9,0,7); c.fill(); } label(c,lab,x+55,104,ink,12); };
    tube(60,tx('c.peas'),true); tube(450,tx('c.ctrl'),false);
    const cy=230, x0=170, x1=450; c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(x0,cy-6); c.lineTo(x1,cy-6); c.moveTo(x0,cy+6); c.lineTo(x1,cy+6); c.stroke();
    for(let i=0;i<=50;i+=10){ const x=x1-10-i*5.2; c.beginPath(); c.moveTo(x,cy+6); c.lineTo(x,cy+14); c.stroke(); label(c,String(i),x,cy+28,THEME.muted,10); }
    const prog=done?1:clamp((t%6)/5,0,1), pos=x1-10-r.d*5.2*prog; c.fillStyle='#e53935'; c.fillRect(pos-18,cy-5,36,10); arrow(c,pos+30,cy-26,pos-10,cy-26,THEME.force,null,3);
    label(c,tx('c.liquid')+' '+fmt(r.d*prog)+' mm',310,cy-50,THEME.force,12); label(c,'mm',x1-10,cy+46,THEME.muted,10);
    for(let k=0;k<3;k++){ const s=(t*0.5+k/3)%1; c.fillStyle='rgba(79,195,247,'+(1-s)+')'; c.font='700 12px '+CF; c.textAlign='center'; c.fillText('O₂',90+k*25,160-s*30); }
    label(c,'V = π × 0.5² × '+fmt(r.d)+' = '+fmt(r.V,3)+' mm³',788,140,THEME.gold,13); label(c,fmt(r.rate,3)+' mm³ g⁻¹ h⁻¹',788,200,THEME.good,14);
    label(c,fmt(r.ms)+' g · '+fmt(r.tm)+' '+MIN,788,260,ink,12);
  } else if(m==='heart'){
    // three hearts side by side, the chosen one highlighted; blood route drawn below
    const hearts=[['fish',2],['amph',3],['bird',4]];
    hearts.forEach(([k,n],i)=>{ const x=120+i*180, y=150, sel=k===r.ak, s=sel?(done?1:1+0.06*Math.sin(t*6)):0.85;
      c.globalAlpha=sel?1:0.4; c.fillStyle='#c62828';
      if(n===2){ rr(c,x-40*s,y-60*s,80*s,50*s,10); c.fill(); c.fillStyle='#e57373'; rr(c,x-40*s,y,80*s,60*s,10); c.fill(); }
      else if(n===3){ c.fillStyle='#1e88e5'; rr(c,x-45*s,y-60*s,42*s,50*s,10); c.fill(); c.fillStyle='#e53935'; rr(c,x+3*s,y-60*s,42*s,50*s,10); c.fill(); c.fillStyle='#8e24aa'; rr(c,x-45*s,y,90*s,60*s,10); c.fill(); }
      else { c.fillStyle='#1e88e5'; rr(c,x-45*s,y-60*s,42*s,50*s,10); c.fill(); rr(c,x-45*s,y,42*s,60*s,10); c.fill(); c.fillStyle='#e53935'; rr(c,x+3*s,y-60*s,42*s,50*s,10); c.fill(); rr(c,x+3*s,y,42*s,60*s,10); c.fill(); }
      c.globalAlpha=1; label(c,AN[i]+' '+n,x,y+90,sel?THEME.gold:THEME.muted,14); });
    // circulation loop diagram for the chosen animal
    const ly=340; c.strokeStyle=ink; c.lineWidth=2;
    if(r.ak==='fish'){ const pts=[[120,ly],[300,ly],[480,ly]]; ['❤️',tx('c.gills'),tx('c.body')].forEach((s,i)=>label(c,s,pts[i][0],ly,ink,13)); arrow(c,150,ly,260,ly,THEME.force,null,3); arrow(c,340,ly,440,ly,THEME.force,null,3); c.beginPath(); c.moveTo(480,ly+20); c.lineTo(480,ly+50); c.lineTo(120,ly+50); c.lineTo(120,ly+20); c.stroke(); }
    else { label(c,tx('c.lungs'),150,ly,ink,13); label(c,'❤️',310,ly,ink,15); label(c,tx('c.body'),470,ly,ink,13); arrow(c,280,ly-10,190,ly-10,THEME.vel,null,3); arrow(c,190,ly+12,280,ly+12,THEME.force,null,3); arrow(c,340,ly-10,430,ly-10,THEME.force,null,3); arrow(c,430,ly+12,340,ly+12,THEME.vel,null,3);
      if(r.ak==='amph') label(c,'↔ 🔀',310,ly+40,'#ce93d8',11); }
    const dot=done?0.5:(t*0.3)%1; c.fillStyle=THEME.gold; c.beginPath(); c.arc(150+dot*330,ly-26,5,0,7); c.fill();
    label(c,tx('an.'+r.ak),788,120,THEME.gold,14); label(c,tx('v.ch')+': '+(r.ai+2),788,170,ink,13); label(c,tx('circ.'+r.ak),788,230,ink,11);
  } else if(m==='conf'){
    // body temperature against outside temperature, and metabolic cost
    const gx=70, gy=380, gw=500, gh=300, X=T=>gx+gw*(T+10)/60, Y=T=>gy-gh*(T+10)/60;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    [-10,0,10,20,30,40,50].forEach(T=>{ label(c,String(T),X(T),gy+16,THEME.muted,10); label(c,String(T),gx-22,Y(T),THEME.muted,10); });
    label(c,tx('c.out'),gx+gw/2,gy+36,ink,12); label(c,tx('c.bodyT'),gx+40,gy-gh-14,ink,12);
    c.strokeStyle='#8bc34a'; c.lineWidth=3; c.beginPath(); c.moveTo(X(-2),Y(-2)); c.lineTo(X(45),Y(45)); c.stroke(); c.strokeStyle='#ffb74d'; c.beginPath(); c.moveTo(X(-10),Y(37)); c.lineTo(X(50),Y(37)); c.stroke();
    label(c,'🦎',X(Math.min(45,r.Tc+4)),Y(r.Tc)-16,'#8bc34a',16); label(c,'🐭',X(-6),Y(37)-18,'#ffb74d',16);
    const Tx=clamp(r.Te,-10,50); c.strokeStyle=THEME.force; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(Tx),gy); c.lineTo(X(Tx),gy-gh); c.stroke(); c.setLineDash([]);
    c.fillStyle='#8bc34a'; c.beginPath(); c.arc(X(clamp(r.Tc,-10,50)),Y(clamp(r.Tc,-10,50)),7,0,7); c.fill(); c.fillStyle='#ffb74d'; c.beginPath(); c.arc(X(Tx),Y(37),7,0,7); c.fill();
    // metabolic cost bars (pulse with breathing)
    const pl=done?1:0.92+0.08*Math.sin(t*4);
    [[r.MRc,'#8bc34a','🦎'],[r.MRr,'#ffb74d','🐭']].forEach(([v,col,em],i)=>{ const h=clamp(v/4,0,1)*220*pl; c.fillStyle=col; c.fillRect(700+i*110,370-h,60,h); label(c,em+' × '+fmt(v,2),730+i*110,390,col,12); });
    label(c,tx('c.MR'),788,110,ink,12);
  } else {
    if(r.sk==='hib'||r.sk==='dorm'){
      // a curled animal in a nest; heart beats slowly; body temperature and metabolic rate bars
      const hb=done?0:Math.pow(Math.max(0,Math.sin(t*(r.sk==='hib'?0.8:2))),8);
      c.fillStyle='#6d4c41'; c.beginPath(); c.ellipse(300,300,170,70,0,0,7); c.fill(); c.fillStyle='#a1887f'; c.beginPath(); c.arc(300,262,70+hb*4,0,7); c.fill(); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(260,240,24,0,7); c.fill();
      label(c,r.sk==='hib'?'💤 🐻':'💤 🐌',300,150,ink,22); label(c,tx('sv.'+r.sk),300,410,THEME.gold,12);
      [[100,THEME.vel,tx('c.normal')],[r.sk==='hib'?r.MRh:15,THEME.force,tx('c.hibern')]].forEach(([v,col,lb],i)=>{ const h=v/100*220; c.fillStyle=col; c.fillRect(700+i*110,370-h,60,h); label(c,lb,730+i*110,390,col,11); label(c,fmt(v)+' %',730+i*110,360-h,col,12); });
      label(c,tx('c.MR'),788,110,ink,12); if(r.sk==='hib') label(c,'T ≈ '+fmt(r.Tb)+' °C',300,190,THEME.vel,13);
    } else if(r.sk==='mig'){
      // globe-like map: tern flies pole to pole
      c.fillStyle='rgba(79,195,247,0.2)'; c.beginPath(); c.ellipse(316,226,230,190,0,0,7); c.fill();
      c.fillStyle='#e3f2fd'; c.fillRect(220,40,190,30); c.fillRect(200,382,230,30); label(c,'❄️',316,55,ink,14); label(c,'❄️',316,397,ink,14);
      c.fillStyle='#81c784'; c.beginPath(); c.ellipse(250,170,60,40,0.4,0,7); c.fill(); c.beginPath(); c.ellipse(390,250,50,70,-0.3,0,7); c.fill();
      const s=done?0.5:(t*0.15)%1, ph=s<0.5?s*2:2-s*2, y=70+ph*310, x=316+90*Math.sin(ph*Math.PI*1.2); c.strokeStyle=THEME.gold; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); for(let k=0;k<=40;k++){ const q=k/40; const yy=70+q*310, xx=316+90*Math.sin(q*Math.PI*1.2); if(k) c.lineTo(xx,yy); else c.moveTo(xx,yy); } c.stroke(); c.setLineDash([]);
      label(c,'🐦',x,y,ink,18); label(c,tx('c.route'),788,140,THEME.gold,13); label(c,tx('sv.mig'),788,200,ink,12);
    } else {
      // growth rate against temperature for a mesophile and a thermophile
      const gx=70, gy=380, gw=500, gh=280, X=T=>gx+gw*T/110, Y=f=>gy-gh*f; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
      [0,20,40,60,80,100].forEach(T=>label(c,String(T),X(T),gy+16,THEME.muted,10)); label(c,tx('c.out'),gx+gw/2,gy+36,ink,12);
      const curve=(mu,sd,col)=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let T=0;T<=110;T+=1){ const y=Y(Math.exp(-Math.pow((T-mu)/sd,2))); if(T===0) c.moveTo(X(T),y); else c.lineTo(X(T),y); } c.stroke(); };
      curve(37,10,THEME.vel); curve(72,14,THEME.force); label(c,tx('c.meso'),X(37),Y(1)-14,THEME.vel,12); label(c,tx('c.therm'),X(72),Y(1)-14,THEME.force,12);
      const Tx=clamp(r.Te,0,110); c.strokeStyle=THEME.gold; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(Tx),gy); c.lineTo(X(Tx),gy-gh); c.stroke(); c.setLineDash([]);
      const bub=done?0:t; for(let i=0;i<6;i++){ const yy=gy-((bub*40+i*45)%gh); c.strokeStyle='rgba(255,255,255,0.4)'; c.beginPath(); c.arc(X(Tx)+((i%2)?8:-8),yy,4,0,7); c.stroke(); }
      label(c,fmt(r.Te)+' °C',788,140,THEME.gold,14); label(c,tx('c.therm')+' '+fmt(r.gr*100,0)+' %',788,200,THEME.force,13); label(c,tx('c.meso')+' '+fmt(r.gm*100,0)+' %',788,250,THEME.vel,13);
    }
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'+m),480,486,900);
},
problems(p,r,ex){ const m=r.md, cur={from:true};
  if(m==='resp'){ cur.q=tx('q1resp',{d:fmt(r.d),tm:fmt(r.tm),m:fmt(r.ms)}); cur.steps=[tx('s.V')+' = π × 0.5² × '+fmt(r.d)+' = '+fmt(r.V,3)+' mm³',tx('s.per')+': '+fmt(r.V,3)+' ÷ '+fmt(r.ms)+' ÷ '+fmt(r.tm)+' × 60']; cur.ans=fmt(r.rate,3)+' mm³ g⁻¹ h⁻¹'; }
  else if(m==='heart'){ cur.q=tx('q1heart',{an:tx('an.'+r.ak)}); cur.steps=[tx('s.ch'),(r.ai+2)+' · '+tx('circ.'+r.ak)]; cur.ans=tx('circ.'+r.ak); }
  else if(m==='conf'){ cur.q=tx('q1conf',{Te:fmt(r.Te)}); cur.steps=[tx('s.conf'),'🦎 '+fmt(r.Tc)+' °C · 🐭 37 °C']; cur.ans=r.MRr>r.MRc?tx('a.reg'):tx('a.conf'); }
  else { cur.q=tx('q1surv',{sv:tx('sv.'+r.sk)}); cur.steps=[tx('surv2'),r.sk==='hib'?'MR ≈ '+r.MRh+' %, T ≈ '+fmt(r.Tb)+' °C':'—']; cur.ans=tx('a.'+(r.sk==='hib'?'hib':r.sk==='mig'?'mig':r.sk==='ext'?'ext':'dorm')); }
  const [d2,t2]=pick([[15,5],[24,8],[10,4],[36,12],[20,10]]), V2=Math.PI*0.25*d2;
  const q2={q:tx('q2',{d:d2,tm:t2}),steps:['V = π × 0.5² × '+d2+' = '+fmt(V2,3)+' mm³','÷ '+t2+' '+MIN],ans:fmt(V2/t2,3)+' mm³/'+MIN};
  const o3=pick([0.25,0.3,0.5,1.5,2.4]);
  const q3={q:tx('q3',{o:o3}),steps:[o3+' × 20 = '+fmt(o3*20,2)+' kJ/'+MIN,fmt(o3*20,2)+' × 1000 ÷ 60'],ans:fmt(o3*20,2)+' kJ/'+MIN+' ≈ '+fmt(o3*20000/60,0)+' W'};
  const k4=pick(['a','b','c']);
  const q4={q:tx('q4.'+k4),steps:[tx('s.conf'),k4==='a'?'39 °C':'↕'],ans:tx(k4==='a'?'a.reg':'a.conf')};
  const [e5,n5]=pick([[60,100],[50,150],[80,120],[40,180]]);
  const q5={q:tx('q5',{e:e5,n:n5}),steps:[tx('s.save'),'0.96 × '+e5+' × '+n5],ans:fmt(0.96*e5*n5,0)+' kJ'};
  const n6=pick([150,175,200,250]);
  const q6={q:tx('q6',{n:n6}),steps:['70 000 km ÷ '+n6,'≈ '+fmt(70000/n6,0)+' km'],ans:fmt(70000/n6,0)+' km'};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const mk=['surv','conf','heart','resp'].find(k=>has(q,KW['m'+k])), md=mk?MK.indexOf(mk):-1; if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const si=SK.findIndex(k=>has(q,KW['s'+k])); if(si>=0) setP('sv',SV[si],tx('p.sv')+' = '+tx('sv.'+SK[si]));
  const ai=AK.findIndex(k=>has(q,KW['a'+k])); if(ai>=0) setP('an',AN[ai],tx('p.an')+' = '+tx('an.'+AK[ai]));
  const used=m=>{ const i=m.index-1, L=m[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<=i+L) n.kind='used'; }); };
  let mm;
  if((mm=/([-−]?\d+(?:\.\d+)?)\s*(°\s*c|℃|degrees? c|grados)/.exec(q))){ setP('Te',+mm[1].replace('−','-')); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*mm(?![a-z³])/.exec(q))){ setP('d',+mm[1]); used(mm); }
  if((mm=/(\d+(?:\.\d+)?)\s*(min|minutes?|minutos?|मिनट|నిమిష|நிமிட|ನಿಮಿಷ)/.exec(q))){ setP('tm',+mm[1]); used(mm); }
  const g=x.byKind('mass')[0]; if(g){ setP('m',g.v*g.f*1000,tx('p.m')+' = '+fmt(g.v*g.f*1000)+' g'); g.kind='used'; } },
tests:[
  ["en","respirometer with germinating peas: liquid moves 12 mm in 10 min, 10 g of peas, metabolic rate","peas",{"md":"O₂ → 💧 mm","d":12,"tm":10,"m":10}],
  ["en","fish, frog and bird hearts: oxygen delivery for a high metabolic rate","fish",{"md":"🐟 🐸 🐦 ❤️"}],
  ["en","conformer or regulator: a lizard and a mouse at 10 °C","lizard",{"md":"🦎 ↔ 🐭","Te":10}],
  ["en","hibernation of a dormouse at 2 °C: metabolic rate falls","bear",{"md":"💤 🐻 🦅 🦠","sv":"🐻","Te":2}],
  ["en","migration of the arctic tern: tracking migratory birds","tern",{"md":"💤 🐻 🦅 🦠","sv":"🦅"}],
  ["en","extremophile thermophile bacteria in a hot spring at 75 °C","vent",{"md":"💤 🐻 🦅 🦠","sv":"🦠","Te":75}],
  ["es","respirómetro con guisantes germinando: tasa metabólica","peas",{"md":"O₂ → 💧 mm"}],
  ["es","hibernación de un lirón a 2 °C","bear",{"sv":"🐻","Te":2}],
  ["hi","श्वसनमापी में अंकुरित मटर: उपापचयी दर","peas",{"md":"O₂ → 💧 mm"}],
  ["hi","आर्कटिक टर्न का प्रवास","tern",{"sv":"🦅"}],
  ["te","అనుకూలకమా నియంత్రకమా: చలిలో బల్లి, ఎలుక","lizard",{"md":"🦎 ↔ 🐭"}],
  ["te","వేడి నీటి బుగ్గల అతిజీవులు, ఉష్ణప్రియ బ్యాక్టీరియా","vent",{"sv":"🦠"}],
  ["ta","மீன் இதயம் ஒற்றைச் சுற்றோட்டம், பறவை இரட்டைச் சுற்றோட்டம்","fish",{"md":"🐟 🐸 🐦 ❤️"}],
  ["ta","டார்மவுஸ் குளிர்கால உறக்கம்","bear",{"sv":"🐻"}],
  ["kn","ಆರ್ಕ್ಟಿಕ್ ಟರ್ನ್ ವಲಸೆ","tern",{"sv":"🦅"}],
  ["kn","ಉಸಿರಾಟ ಮಾಪಕದಲ್ಲಿ ಬಟಾಣಿ: ಚಯಾಪಚಯ ದರ","peas",{"md":"O₂ → 💧 mm"}]
],
i18n:I18N,
kw:{
  en:{law:["metabolic rate","respirometer","calorimeter","conformer","regulator","hibernation","torpor","diapause","migration","migratory","extremophile","thermophile","adverse conditions"],
    ex:{peas:["germinating peas","peas","respirometer","woodlice"],fish:["fish heart","bird hearts","frog","three-chambered","heart chambers"],lizard:["lizard","a mouse"],bear:["dormouse","hibernat","hedgehog"],tern:["arctic tern","tern","migratory birds"],vent:["hot spring","hot-spring","thermophile","taq"]},
    mtx:["metabolic rate","respirometer","conformer","regulator","hibernat","aestivat","torpor","diapause","migratory","extremophile","thermophile"],
    mresp:["respirometer","metabolic rate","germinating"],mheart:["circulation","heart chamber","hearts","fish heart"],mconf:["conformer","regulator"],msurv:["hibernat","migrat","extremophile","thermophile","dormancy","torpor","aestivat","diapause"],
    sdorm:["dormancy","torpor","aestivat","diapause"],shib:["hibernat"],smig:["migrat","tern"],sext:["extremophile","thermophile","hot spring"],afish:["fish"],aamph:["frog","amphibian"],abird:["bird","mammal"]},
  es:{law:["tasa metabólica","respirómetro","calorímetro","conformador","regulador","hibernación","estivación","letargo","diapausa","migración","extremófilo","termófilo","condiciones adversas"],
    ex:{peas:["guisantes","respirómetro"],fish:["corazón de pez","circulación simple"],lizard:["lagarto","ratón"],bear:["lirón","hibernación"],tern:["charrán","migración"],vent:["aguas termales","termófilo"]},
    mtx:["tasa metabólica","respirómetro","conformador","regulador","hibernaci","estivaci","letargo","migraci","extremófilo","termófilo"],
    mresp:["respirómetro","tasa metabólica"],mheart:["circulación","corazón de"],mconf:["conformador","regulador"],msurv:["hibernaci","migraci","extremófilo","termófilo","letargo"],
    sdorm:["letargo","estivaci","diapausa"],shib:["hibernaci","lirón"],smig:["migraci","charrán"],sext:["extremófilo","termófilo","termales"],afish:["pez"],aamph:["rana","anfibio"],abird:["ave","mamífero"]},
  hi:{law:["उपापचयी दर","श्वसनमापी","कैलोरीमापी","अनुरूपक","नियामक","शीतनिद्रा","ग्रीष्मनिद्रा","सुप्तावस्था","प्रवास","चरमजीवी","ऊष्मरागी"],
    ex:{peas:["अंकुरित मटर","मटर"],fish:["मछली का हृदय","एकल परिसंचरण"],lizard:["छिपकली","चूहा"],bear:["डॉरमाउस","शीतनिद्रा"],tern:["आर्कटिक टर्न","टर्न"],vent:["गर्म झरन","ऊष्मरागी"]},
    mtx:["उपापचयी दर","श्वसनमापी","अनुरूपक","शीतनिद्रा","ग्रीष्मनिद्रा","प्रवास","चरमजीवी","ऊष्मरागी","परिसंचरण"],
    mresp:["श्वसनमापी","उपापचयी दर"],mheart:["परिसंचरण","हृदय"],mconf:["अनुरूपक","नियामक"],msurv:["शीतनिद्रा","प्रवास","चरमजीवी","सुप्तावस्था"],
    sdorm:["सुप्तावस्था","ग्रीष्मनिद्रा"],shib:["शीतनिद्रा"],smig:["प्रवास","टर्न"],sext:["चरमजीवी","ऊष्मरागी"],afish:["मछली"],aamph:["मेंढक","उभयचर"],abird:["पक्षी","स्तनधारी"]},
  te:{law:["జీవక్రియ రేటు","శ్వాసక్రియామాపక","అనుకూలక","నియంత్రక","శీతనిద్ర","గ్రీష్మనిద్ర","వలస","అతిజీవి","ఉష్ణప్రియ"],
    ex:{peas:["బఠానీ","మొలకెత్తే"],fish:["చేప గుండె","ఏక ప్రసరణ"],lizard:["బల్లి","ఎలుక"],bear:["డార్‌మౌస్","శీతనిద్ర"],tern:["ఆర్కిటిక్ టెర్న్","టెర్న్"],vent:["వేడి నీటి బుగ్గ","ఉష్ణప్రియ"]},
    mtx:["జీవక్రియ రేటు","శ్వాసక్రియామాపక","అనుకూలక","శీతనిద్ర","గ్రీష్మనిద్ర","వలస","అతిజీవి","ఉష్ణప్రియ","ప్రసరణ"],
    mresp:["శ్వాసక్రియామాపక","జీవక్రియ రేటు"],mheart:["ప్రసరణ","గుండె"],mconf:["అనుకూలక","నియంత్రక"],msurv:["శీతనిద్ర","వలస","అతిజీవి","సుప్తావస్థ"],
    sdorm:["సుప్తావస్థ","గ్రీష్మనిద్ర"],shib:["శీతనిద్ర"],smig:["వలస","టెర్న్"],sext:["అతిజీవి","ఉష్ణప్రియ"],afish:["చేప"],aamph:["కప్ప","ఉభయచర"],abird:["పక్షి","క్షీరద"]},
  ta:{law:["வளர்சிதை வீதம்","சுவாசமானி","கலோரிமானி","இயைபவை","ஒழுங்குபடுத்தி","குளிர்கால உறக்கம்","கோடை உறக்கம்","உறங்குநிலை","வலசை","தீவிரச்சூழல் உயிரி","வெப்பம் விரும்பி"],
    ex:{peas:["பட்டாணி","முளைக்கும்"],fish:["மீன் இதயம்","ஒற்றைச் சுற்றோட்டம்"],lizard:["பல்லி","எலி"],bear:["டார்மவுஸ்","குளிர்கால உறக்கம்"],tern:["ஆர்க்டிக் ஆலா","ஆலா"],vent:["வெந்நீர் ஊற்று","வெப்பம் விரும்பி"]},
    mtx:["வளர்சிதை வீதம்","சுவாசமானி","இயைபவை","குளிர்கால உறக்கம்","கோடை உறக்கம்","வலசை","தீவிரச்சூழல்","வெப்பம் விரும்பி","சுற்றோட்டம்"],
    mresp:["சுவாசமானி","வளர்சிதை வீதம்"],mheart:["சுற்றோட்டம்","இதயம்"],mconf:["இயைபவை","ஒழுங்குபடுத்தி"],msurv:["குளிர்கால உறக்கம்","வலசை","தீவிரச்சூழல்","உறங்குநிலை"],
    sdorm:["உறங்குநிலை","கோடை உறக்கம்"],shib:["குளிர்கால உறக்கம்"],smig:["வலசை","ஆலா"],sext:["தீவிரச்சூழல்","வெப்பம் விரும்பி"],afish:["மீன்"],aamph:["தவளை","இருவாழ்வி"],abird:["பறவை","பாலூட்டி"]},
  kn:{law:["ಚಯಾಪಚಯ ದರ","ಉಸಿರಾಟ ಮಾಪಕ","ಕ್ಯಾಲೊರಿಮಾಪಕ","ಅನುರೂಪಿ","ನಿಯಂತ್ರಕ","ಶೀತನಿದ್ರೆ","ಗ್ರೀಷ್ಮನಿದ್ರೆ","ವಲಸೆ","ತೀವ್ರಪರಿಸರ ಜೀವಿ","ಉಷ್ಣಪ್ರಿಯ"],
    ex:{peas:["ಬಟಾಣಿ","ಮೊಳಕೆ"],fish:["ಮೀನಿನ ಹೃದಯ","ಏಕ ಪರಿಚಲನೆ"],lizard:["ಹಲ್ಲಿ","ಇಲಿ"],bear:["ಡಾರ್‌ಮೌಸ್","ಶೀತನಿದ್ರೆ"],tern:["ಆರ್ಕ್ಟಿಕ್ ಟರ್ನ್","ಟರ್ನ್"],vent:["ಬಿಸಿನೀರಿನ ಬುಗ್ಗೆ","ಉಷ್ಣಪ್ರಿಯ"]},
    mtx:["ಚಯಾಪಚಯ ದರ","ಉಸಿರಾಟ ಮಾಪಕ","ಅನುರೂಪಿ","ಶೀತನಿದ್ರೆ","ಗ್ರೀಷ್ಮನಿದ್ರೆ","ವಲಸೆ","ತೀವ್ರಪರಿಸರ","ಉಷ್ಣಪ್ರಿಯ","ಪರಿಚಲನೆ"],
    mresp:["ಉಸಿರಾಟ ಮಾಪಕ","ಚಯಾಪಚಯ ದರ"],mheart:["ಪರಿಚಲನೆ","ಹೃದಯ"],mconf:["ಅನುರೂಪಿ","ನಿಯಂತ್ರಕ"],msurv:["ಶೀತನಿದ್ರೆ","ವಲಸೆ","ತೀವ್ರಪರಿಸರ","ಸುಪ್ತಾವಸ್ಥೆ"],
    sdorm:["ಸುಪ್ತಾವಸ್ಥೆ","ಗ್ರೀಷ್ಮನಿದ್ರೆ"],shib:["ಶೀತನಿದ್ರೆ"],smig:["ವಲಸೆ","ಟರ್ನ್"],sext:["ತೀವ್ರಪರಿಸರ","ಉಷ್ಣಪ್ರಿಯ"],afish:["ಮೀನ"],aamph:["ಕಪ್ಪೆ","ಉಭಯವಾಸಿ"],abird:["ಪಕ್ಷಿ","ಸಸ್ತನಿ"]}
}
});
})(window.TB);
