// Haemoglobin & Oxygen Transport: oxygen dissociation curves, loading and unloading, the Bohr shift, fetal and high-altitude
// haemoglobin, myoglobin — STEM Arcade Teacher Board topic. One file = one topic. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='haemoglobin', tx=TB.tr(ID);
const CV=['Hb A','Hb F','Mb','🦙 Hb'], CK=['adult','fetal','myo','llama'];
const P50={adult:3.5,fetal:2.6,myo:0.37,llama:2.9}, NH={adult:2.7,fetal:2.7,myo:1,llama:2.7};
const sat=(p,P,n)=>p<=0?0:Math.pow(p,n)/(Math.pow(p,n)+Math.pow(P,n));
function calc(p){ const ci=Math.max(0,CV.indexOf(p.cv)), k=CK[ci];
  const pL=clamp(+p.pL||13,3,14), pT=clamp(+p.pT||5,0.5,10), pc=clamp(+p.pc||5.3,4,10);
  const shift=k==='myo'?0:0.4*(pc-5.3), P=P50[k]+shift, n=NH[k];
  const sL=sat(pL,P50[k],n), sT=sat(pT,P,n), un=Math.max(0,sL-sT), mL=150*1.34*sL/1000*1000/1000;   // mL O2 per 100 mL blood: 15 g Hb × 1.34 mL/g × S
  const o2L=15*1.34*sL, o2T=15*1.34*sT;
  return {ci,k,pL,pT,pc,shift,P,n,sL,sT,un,o2L,o2T,o2U:o2L-o2T}; }
const I18N={
 en:{
   "sw.st_rest":"A body is resting.","sw.st_exercise":"A runner’s leg muscle is working hard.","sw.st_fetus":"At the placenta, a baby’s blood takes oxygen from the mother’s blood.","sw.st_altitude":"A llama lives high in the mountains, where the air is thin.","sw.st_seal":"A seal is diving deep under water.","sw.carrier":"The oxygen carrier is <b>{cv}</b>. Oxygen level (pO₂, in kPa) is {pL} kPa where blood loads and {pT} kPa in the tissue.","sw.truck":"<b>Haemoglobin</b> in red blood cells is a truck with 4 oxygen seats: it fills up where oxygen is plentiful and unloads where it is scarce. <b>% saturation</b> = how full it is.","sw.none":"It is {sL} % full where it loads and {sT} % full in the tissue, so it gives away <b>no oxygen</b> here.","sw.give":"Full where it loads: {sL} %; in the tissue: {sT} %. Given away: {sL} − {sT} {q} <b>{un} %</b> ({o2} mL per 100 mL of blood).","sw.myo":"Myoglobin, a one-seat cousin in muscle, ignores CO₂ and holds oxygen until the level is very low (half full at just {P} kPa): a store for hard times.","sw.normal":"CO₂ (carbon dioxide) is normal here ({pc} kPa), so the curve does not move: half full at {P} kPa.","sw.right":"Working cells make CO₂ ({pc} kPa; normal 5.3). It makes blood more acidic, so haemoglobin lets go more easily: half full at <b>{P} kPa</b> instead of {P0}.","sw.left":"CO₂ is below normal ({pc} kPa), so haemoglobin holds oxygen a bit tighter: half full at {P} kPa.","sw.doc":"Worried about your breathing or blood? See a doctor.","sw.tryMyo":"Try it: drag the \"pO₂ in the tissue\" slider down toward 0.5 and watch the gold tissue dot slide down the curve as myoglobin finally lets go.","sw.tryCO2":"Try it: raise the \"pCO₂ in the tissue\" slider: the curve slides right and the red ↓ number grows.",
  "name":"Haemoglobin & Oxygen Transport: Dissociation Curves, Bohr Shift & Myoglobin",
  "fsub":"% saturation of haemoglobin against partial pressure of oxygen pO₂ (kPa) is S-shaped (cooperative binding); P₅₀ = pO₂ at 50 % saturation; more CO₂ (lower pH) shifts the curve right (Bohr shift) so more O₂ is unloaded; fetal and high-altitude haemoglobins sit to the left (higher affinity); myoglobin's curve is far left and hyperbolic; 1 g Hb carries 1.34 mL O₂",
  "idea":"Haemoglobin in red blood cells picks up oxygen where pO₂ is high (lungs) and lets it go where pO₂ is low (respiring tissues). Each molecule holds up to four O₂, and binding one makes the next easier, so the curve is S-shaped. Respiring tissue makes CO₂, which lowers pH and makes haemoglobin release even more oxygen: the Bohr shift. A fetus's haemoglobin grabs oxygen from its mother's, and myoglobin in muscle holds a reserve for very low pO₂.",
  "p.cv":"pigment","p.pL":"pO₂ in the lungs","p.pT":"pO₂ in the tissue","p.pc":"pC⁠O₂ in the tissue",
  "ex.rest":"🛋️ Resting body: load in lungs, unload in tissues","ex.exercise":"🏃 Exercising muscle: the Bohr shift","ex.fetus":"🤰 Fetal haemoglobin at the placenta","ex.altitude":"🏔️ High-altitude animals: the llama","ex.seal":"🦭 Myoglobin: a diving seal's oxygen store",
  "cv.adult":"adult haemoglobin","cv.fetal":"fetal haemoglobin","cv.myo":"myoglobin","cv.llama":"llama haemoglobin",
  "v.sL":"saturation in the lungs","v.sT":"saturation in the tissue","v.un":"oxygen unloaded","v.P50":"P₅₀ (50 % saturated)","v.o2":"O₂ released per 100 mL blood","v.shift":"Bohr shift of P₅₀",
  "t1":"{cv}: {sL} % saturated in the lungs ({pL} kPa) but only {sT} % in the tissue ({pT} kPa), so {un} % of its oxygen is unloaded: about {o2} mL per 100 mL of blood.",
  "t2":"The curve is S-shaped because when one O₂ binds, the haemoglobin changes shape and the next O₂ binds more easily (cooperative binding). The steep middle lets a small fall in pO₂ release a lot of oxygen.",
  "t2b":"pC⁠O₂ = {pc} kPa moves P₅₀ by {sh} kPa. CO₂ forms carbonic acid, H⁺ ions lower the affinity of haemoglobin, and more oxygen goes to the working tissue: the Bohr shift.",
  "ask":"Ask: why is an S-shaped curve better for a transport pigment than a curve that rises steeply at very low pO₂?",
  "x.rest":"At rest only about a quarter of the oxygen leaves the blood; the rest is a reserve for exercise.",
  "x.exercise":"Working muscle is hot, acidic and full of CO₂, so its blood gives up far more oxygen: the curve shifts right exactly where it is needed.",
  "x.fetus":"Fetal haemoglobin has a higher affinity than the mother's, so at the placenta oxygen passes from the mother's blood to the baby's.",
  "x.altitude":"Llamas and bar-headed geese have haemoglobin with a higher affinity, loading enough oxygen from thin mountain air. People who move to altitude make more red blood cells.",
  "x.seal":"Myoglobin holds on to oxygen until pO₂ is very low, so seals, whales and hard-working muscles keep a store to use when blood supply runs short.",
  "safe":"This is general biology education; anyone worried about breathing, altitude sickness or blood health should see a doctor.",
  "q1":"On the board: {cv} with pO₂ = {pL} kPa in the lungs and {pT} kPa in the tissue (pC⁠O₂ {pc} kPa). What percentage of the oxygen is unloaded?",
  "q2":"Haemoglobin is {s} % saturated. Using 15 g of haemoglobin per 100 mL of blood and 1.34 mL O₂ per g, how much oxygen does 100 mL of blood carry?",
  "q3.up":"What happens to the oxygen dissociation curve when the CO₂ concentration rises? What does this do to oxygen unloading?",
  "q3.down":"What happens to the oxygen dissociation curve when the CO₂ concentration falls (as in the lungs)? What does this do to oxygen loading?",
  "q4":"At the placenta pO₂ is {p} kPa. Fetal haemoglobin is {f} % saturated there and the mother's is {a} %. Which way does oxygen move, and why?",
  "q5":"Blood is {a} % saturated in the lungs and {b} % in a muscle. What percentage of the oxygen it carried has been unloaded?",
  "q6":"Myoglobin has P₅₀ = 0.37 kPa. Is it more or less than half saturated at pO₂ = {p} kPa, and what does that tell you about when it releases oxygen?",
  "s.read":"read the % saturation from the curve at each pO₂","s.diff":"unloaded = saturation in lungs − saturation in tissue","s.bohr":"more CO₂ → lower pH → lower affinity","s.fet":"higher affinity at the same pO₂",
  "a.right":"curve shifts right; more O₂ unloaded","a.left":"curve shifts left; O₂ loads more easily","a.fet":"from mother to fetus","a.more":"more than half saturated: it releases O₂ only at very low pO₂",
  "c.sat":"% saturation","c.po2":"pO₂ / kPa","c.lungs":"lungs","c.tissue":"tissue","c.normal":"normal CO₂","c.rbc":"red blood cell",
  "c.s":"high pO₂ → load · low pO₂ + CO₂ → unload"
 },
 es:{
   "sw.st_rest":"Un cuerpo está en reposo.","sw.st_exercise":"El músculo de la pierna de un corredor trabaja duro.","sw.st_fetus":"En la placenta, la sangre de un bebé toma oxígeno de la sangre de la madre.","sw.st_altitude":"Una llama vive en lo alto de las montañas, donde el aire es escaso.","sw.st_seal":"Una foca bucea a gran profundidad.","sw.carrier":"El transportador de oxígeno es <b>{cv}</b>. El nivel de oxígeno (pO₂, en kPa) es {pL} kPa donde la sangre se carga y {pT} kPa en el tejido.","sw.truck":"La <b>hemoglobina</b> de los glóbulos rojos es un camión con 4 asientos para oxígeno: se llena donde hay mucho oxígeno y descarga donde hay poco. <b>% de saturación</b> = lo lleno que está.","sw.none":"Está lleno al {sL} % donde se carga y al {sT} % en el tejido, así que aquí <b>no entrega oxígeno</b>.","sw.give":"Lleno donde se carga: {sL} %; en el tejido: {sT} %. Entregado: {sL} − {sT} {q} <b>{un} %</b> ({o2} mL por cada 100 mL de sangre).","sw.myo":"La mioglobina, una prima de un solo asiento en el músculo, no hace caso al CO₂ y guarda el oxígeno hasta que el nivel es muy bajo (medio llena a solo {P} kPa): una reserva para momentos difíciles.","sw.normal":"El CO₂ (dióxido de carbono) es normal aquí ({pc} kPa), así que la curva no se mueve: medio llena a {P} kPa.","sw.right":"Las células que trabajan hacen CO₂ ({pc} kPa; normal 5.3). Eso vuelve la sangre más ácida, así que la hemoglobina suelta más fácilmente: medio llena a <b>{P} kPa</b> en vez de {P0}.","sw.left":"El CO₂ está por debajo de lo normal ({pc} kPa), así que la hemoglobina sujeta el oxígeno un poco más fuerte: medio llena a {P} kPa.","sw.doc":"¿Te preocupa tu respiración o tu sangre? Ve al médico.","sw.tryMyo":"Pruébalo: baja el deslizador \"pO₂ en el tejido\" hacia 0.5 y mira cómo el punto dorado del tejido baja por la curva cuando la mioglobina por fin suelta.","sw.tryCO2":"Pruébalo: sube el deslizador \"pCO₂ en el tejido\": la curva se desplaza a la derecha y el número rojo ↓ crece.",
  "name":"Hemoglobina y transporte de oxígeno: curvas de disociación, efecto Bohr y mioglobina",
  "fsub":"el % de saturación de la hemoglobina frente a la presión parcial de oxígeno pO₂ (kPa) tiene forma de S (unión cooperativa); P₅₀ = pO₂ al 50 % de saturación; más CO₂ (pH más bajo) desplaza la curva a la derecha (efecto Bohr) y se libera más O₂; las hemoglobinas fetal y de altura están a la izquierda (mayor afinidad); la curva de la mioglobina está muy a la izquierda y es hiperbólica; 1 g de Hb lleva 1.34 mL de O₂",
  "idea":"La hemoglobina de los glóbulos rojos capta oxígeno donde la pO₂ es alta (pulmones) y lo suelta donde es baja (tejidos que respiran). Cada molécula lleva hasta cuatro O₂, y unir uno facilita el siguiente, así que la curva tiene forma de S. El tejido que respira produce CO₂, que baja el pH y hace que la hemoglobina libere aún más oxígeno: el efecto Bohr. La hemoglobina del feto toma oxígeno de la de su madre, y la mioglobina del músculo guarda una reserva para pO₂ muy bajas.",
  "p.cv":"pigmento","p.pL":"pO₂ en los pulmones","p.pT":"pO₂ en el tejido","p.pc":"pC⁠O₂ en el tejido",
  "ex.rest":"🛋️ Cuerpo en reposo: carga en pulmones, descarga en tejidos","ex.exercise":"🏃 Músculo en ejercicio: el efecto Bohr","ex.fetus":"🤰 Hemoglobina fetal en la placenta","ex.altitude":"🏔️ Animales de altura: la llama","ex.seal":"🦭 Mioglobina: la reserva de oxígeno de una foca buceadora",
  "cv.adult":"hemoglobina adulta","cv.fetal":"hemoglobina fetal","cv.myo":"mioglobina","cv.llama":"hemoglobina de llama",
  "v.sL":"saturación en los pulmones","v.sT":"saturación en el tejido","v.un":"oxígeno liberado","v.P50":"P₅₀ (50 % saturada)","v.o2":"O₂ liberado por 100 mL de sangre","v.shift":"desplazamiento Bohr de P₅₀",
  "t1":"{cv}: {sL} % saturada en los pulmones ({pL} kPa) pero solo {sT} % en el tejido ({pT} kPa), así que libera el {un} % de su oxígeno: unos {o2} mL por 100 mL de sangre.",
  "t2":"La curva tiene forma de S porque al unirse un O₂ la hemoglobina cambia de forma y el siguiente se une más fácilmente (unión cooperativa). La parte empinada permite que una pequeña bajada de pO₂ libere mucho oxígeno.",
  "t2b":"Una pC⁠O₂ de {pc} kPa mueve P₅₀ en {sh} kPa. El CO₂ forma ácido carbónico, los iones H⁺ bajan la afinidad de la hemoglobina y llega más oxígeno al tejido que trabaja: el efecto Bohr.",
  "ask":"Pregunta: ¿por qué una curva en S es mejor para un pigmento de transporte que una que sube bruscamente a pO₂ muy bajas?",
  "x.rest":"En reposo solo sale de la sangre cerca de una cuarta parte del oxígeno; el resto es una reserva para el ejercicio.",
  "x.exercise":"El músculo que trabaja está caliente, ácido y lleno de CO₂, así que su sangre cede mucho más oxígeno: la curva se desplaza a la derecha justo donde hace falta.",
  "x.fetus":"La hemoglobina fetal tiene más afinidad que la de la madre, así que en la placenta el oxígeno pasa de la sangre de la madre a la del bebé.",
  "x.altitude":"Las llamas y los gansos cabecilistados tienen hemoglobina de mayor afinidad y cargan suficiente oxígeno del aire enrarecido. Las personas que se mudan a la altura fabrican más glóbulos rojos.",
  "x.seal":"La mioglobina retiene el oxígeno hasta que la pO₂ es muy baja, así que focas, ballenas y músculos que trabajan mucho guardan una reserva para cuando falta sangre.",
  "safe":"Es educación general de biología; quien tenga dudas sobre su respiración, el mal de altura o su sangre debe consultar a un médico.",
  "q1":"En la pizarra: {cv} con pO₂ = {pL} kPa en los pulmones y {pT} kPa en el tejido (pC⁠O₂ {pc} kPa). ¿Qué porcentaje del oxígeno se libera?",
  "q2":"La hemoglobina está saturada al {s} %. Con 15 g de hemoglobina por 100 mL de sangre y 1.34 mL de O₂ por g, ¿cuánto oxígeno llevan 100 mL de sangre?",
  "q3.up":"¿Qué le pasa a la curva de disociación del oxígeno cuando sube la concentración de CO₂? ¿Qué efecto tiene en la liberación de oxígeno?",
  "q3.down":"¿Qué le pasa a la curva de disociación cuando baja la concentración de CO₂ (como en los pulmones)? ¿Qué efecto tiene en la carga de oxígeno?",
  "q4":"En la placenta la pO₂ es {p} kPa. Allí la hemoglobina fetal está saturada al {f} % y la de la madre al {a} %. ¿Hacia dónde va el oxígeno y por qué?",
  "q5":"La sangre está saturada al {a} % en los pulmones y al {b} % en un músculo. ¿Qué porcentaje del oxígeno que llevaba se ha liberado?",
  "q6":"La mioglobina tiene P₅₀ = 0.37 kPa. ¿Está más o menos de medio saturada a pO₂ = {p} kPa y qué indica eso sobre cuándo libera oxígeno?",
  "s.read":"lee el % de saturación en la curva para cada pO₂","s.diff":"liberado = saturación en pulmones − saturación en tejido","s.bohr":"más CO₂ → pH más bajo → menor afinidad","s.fet":"mayor afinidad a la misma pO₂",
  "a.right":"la curva se desplaza a la derecha; se libera más O₂","a.left":"la curva se desplaza a la izquierda; el O₂ se carga más fácilmente","a.fet":"de la madre al feto","a.more":"más de medio saturada: solo libera O₂ a pO₂ muy bajas",
  "c.sat":"% de saturación","c.po2":"pO₂ / kPa","c.lungs":"pulmones","c.tissue":"tejido","c.normal":"CO₂ normal","c.rbc":"glóbulo rojo",
  "c.s":"pO₂ alta → carga · pO₂ baja + CO₂ → descarga"
 },
 hi:{
   "sw.st_rest":"एक शरीर आराम कर रहा है।","sw.st_exercise":"एक धावक की टाँग की मांसपेशी कड़ी मेहनत कर रही है।","sw.st_fetus":"अपरा पर बच्चे का रक्त माँ के रक्त से ऑक्सीजन लेता है।","sw.st_altitude":"एक लामा ऊँचे पहाड़ों पर रहता है, जहाँ हवा पतली है।","sw.st_seal":"एक सील पानी में गहरा गोता लगा रही है।","sw.carrier":"ऑक्सीजन वाहक <b>{cv}</b> है। ऑक्सीजन स्तर (pO₂, kPa में) वहाँ {pL} kPa है जहाँ रक्त भरता है, और ऊतक में {pT} kPa।","sw.truck":"लाल रक्त कोशिकाओं का <b>हीमोग्लोबिन</b> 4 ऑक्सीजन सीटों वाला ट्रक है: जहाँ ऑक्सीजन भरपूर हो वहाँ भरता है और जहाँ कम हो वहाँ उतारता है। <b>% संतृप्ति</b> = यह कितना भरा है।","sw.none":"भरने की जगह यह {sL} % भरा है और ऊतक में {sT} %, इसलिए यहाँ यह <b>कोई ऑक्सीजन नहीं</b> देता।","sw.give":"भरने की जगह भरा: {sL} %; ऊतक में: {sT} %। दिया गया: {sL} − {sT} {q} <b>{un} %</b> (हर 100 mL रक्त में {o2} mL)।","sw.myo":"मायोग्लोबिन, मांसपेशी में एक-सीट वाला रिश्तेदार, CO₂ की परवाह नहीं करता और ऑक्सीजन तब तक रखता है जब तक स्तर बहुत कम न हो (केवल {P} kPa पर आधा भरा): कठिन समय का भंडार।","sw.normal":"यहाँ CO₂ (कार्बन डाइऑक्साइड) सामान्य है ({pc} kPa), इसलिए वक्र नहीं खिसकता: {P} kPa पर आधा भरा।","sw.right":"काम करती कोशिकाएँ CO₂ बनाती हैं ({pc} kPa; सामान्य 5.3)। इससे रक्त ज़्यादा अम्लीय होता है, इसलिए हीमोग्लोबिन आसानी से छोड़ता है: {P0} की जगह <b>{P} kPa</b> पर आधा भरा।","sw.left":"CO₂ सामान्य से कम है ({pc} kPa), इसलिए हीमोग्लोबिन ऑक्सीजन को थोड़ा कसकर पकड़ता है: {P} kPa पर आधा भरा।","sw.doc":"अपनी साँस या रक्त को लेकर चिंता है? डॉक्टर को दिखाओ।","sw.tryMyo":"करके देखो: \"ऊतक में pO₂\" स्लाइडर को 0.5 की ओर नीचे लाओ और देखो कि मायोग्लोबिन के आख़िरकार छोड़ने पर सुनहरा ऊतक बिंदु वक्र पर नीचे फिसलता है।","sw.tryCO2":"करके देखो: \"ऊतक में pCO₂\" स्लाइडर बढ़ाओ: वक्र दाईं ओर खिसकता है और लाल ↓ संख्या बढ़ती है।",
  "name":"हीमोग्लोबिन और ऑक्सीजन परिवहन: वियोजन वक्र, बोर विस्थापन और मायोग्लोबिन",
  "fsub":"ऑक्सीजन के आंशिक दाब pO₂ (kPa) के विरुद्ध हीमोग्लोबिन की % संतृप्ति S-आकार की है (सहकारी बंधन); P₅₀ = 50 % संतृप्ति पर pO₂; अधिक CO₂ (कम pH) वक्र को दाईं ओर खिसकाता है (बोर विस्थापन), अधिक O₂ मुक्त होती है; भ्रूणीय और उच्च-ऊँचाई हीमोग्लोबिन बाईं ओर (अधिक बंधुता); मायोग्लोबिन का वक्र बहुत बाईं ओर और अतिपरवलयी; 1 g हीमोग्लोबिन 1.34 mL O₂ ले जाता है",
  "idea":"लाल रक्त कोशिकाओं का हीमोग्लोबिन वहाँ ऑक्सीजन लेता है जहाँ pO₂ अधिक है (फेफड़े) और वहाँ छोड़ता है जहाँ कम है (श्वसन करते ऊतक)। हर अणु चार O₂ तक रखता है, और एक जुड़ने से अगला जुड़ना आसान होता है, इसलिए वक्र S-आकार का है। श्वसन करता ऊतक CO₂ बनाता है, जो pH घटाकर हीमोग्लोबिन से और अधिक ऑक्सीजन छुड़वाता है: बोर विस्थापन। भ्रूण का हीमोग्लोबिन माँ के हीमोग्लोबिन से ऑक्सीजन लेता है, और पेशी का मायोग्लोबिन बहुत कम pO₂ के लिए भंडार रखता है।",
  "p.cv":"वर्णक","p.pL":"फेफड़ों में pO₂","p.pT":"ऊतक में pO₂","p.pc":"ऊतक में pC⁠O₂",
  "ex.rest":"🛋️ विश्राम में शरीर: फेफड़ों में भरना, ऊतकों में छोड़ना","ex.exercise":"🏃 व्यायाम करती पेशी: बोर विस्थापन","ex.fetus":"🤰 अपरा पर भ्रूणीय हीमोग्लोबिन","ex.altitude":"🏔️ ऊँचाई के जंतु: लामा","ex.seal":"🦭 मायोग्लोबिन: गोताखोर सील का ऑक्सीजन भंडार",
  "cv.adult":"वयस्क हीमोग्लोबिन","cv.fetal":"भ्रूणीय हीमोग्लोबिन","cv.myo":"मायोग्लोबिन","cv.llama":"लामा का हीमोग्लोबिन",
  "v.sL":"फेफड़ों में संतृप्ति","v.sT":"ऊतक में संतृप्ति","v.un":"मुक्त ऑक्सीजन","v.P50":"P₅₀ (50 % संतृप्त)","v.o2":"प्रति 100 mL रक्त मुक्त O₂","v.shift":"P₅₀ का बोर विस्थापन",
  "t1":"{cv}: फेफड़ों ({pL} kPa) में {sL} % संतृप्त पर ऊतक ({pT} kPa) में केवल {sT} %, इसलिए उसकी {un} % ऑक्सीजन मुक्त होती है: प्रति 100 mL रक्त लगभग {o2} mL।",
  "t2":"वक्र S-आकार का है क्योंकि एक O₂ जुड़ने पर हीमोग्लोबिन का आकार बदलता है और अगला O₂ आसानी से जुड़ता है (सहकारी बंधन)। तीव्र मध्य भाग pO₂ में थोड़ी गिरावट पर बहुत ऑक्सीजन छोड़ने देता है।",
  "t2b":"pC⁠O₂ = {pc} kPa P₅₀ को {sh} kPa खिसकाता है। CO₂ कार्बोनिक अम्ल बनाता है, H⁺ आयन हीमोग्लोबिन की बंधुता घटाते हैं और काम करते ऊतक को अधिक ऑक्सीजन मिलती है: बोर विस्थापन।",
  "ask":"पूछिए: परिवहन वर्णक के लिए S-आकार का वक्र, बहुत कम pO₂ पर तेज़ी से चढ़ने वाले वक्र से बेहतर क्यों है?",
  "x.rest":"विश्राम में रक्त से केवल लगभग एक-चौथाई ऑक्सीजन निकलती है; शेष व्यायाम के लिए भंडार है।",
  "x.exercise":"काम करती पेशी गर्म, अम्लीय और CO₂ से भरी होती है, इसलिए उसका रक्त कहीं अधिक ऑक्सीजन देता है: वक्र ठीक वहीं दाईं ओर खिसकता है जहाँ आवश्यकता है।",
  "x.fetus":"भ्रूणीय हीमोग्लोबिन की बंधुता माँ के हीमोग्लोबिन से अधिक है, इसलिए अपरा पर ऑक्सीजन माँ के रक्त से शिशु के रक्त में जाती है।",
  "x.altitude":"लामा और पट्टीदार सिर वाले हंस के हीमोग्लोबिन की बंधुता अधिक है, जिससे पतली पहाड़ी हवा से पर्याप्त ऑक्सीजन मिलती है। ऊँचाई पर जाने वाले लोग अधिक लाल रक्त कोशिकाएँ बनाते हैं।",
  "x.seal":"मायोग्लोबिन ऑक्सीजन को तब तक थामे रखता है जब तक pO₂ बहुत कम न हो, इसलिए सील, व्हेल और कड़ी मेहनत करती पेशियाँ रक्त कम पड़ने पर काम आने वाला भंडार रखती हैं।",
  "safe":"यह जीवविज्ञान की सामान्य शिक्षा है; साँस, ऊँचाई की बीमारी या रक्त स्वास्थ्य को लेकर चिंता हो तो डॉक्टर से मिलें।",
  "q1":"बोर्ड पर: {cv}, फेफड़ों में pO₂ = {pL} kPa और ऊतक में {pT} kPa (pC⁠O₂ {pc} kPa)। कितने प्रतिशत ऑक्सीजन मुक्त होती है?",
  "q2":"हीमोग्लोबिन {s} % संतृप्त है। प्रति 100 mL रक्त 15 g हीमोग्लोबिन और प्रति g 1.34 mL O₂ मानकर, 100 mL रक्त कितनी ऑक्सीजन ले जाता है?",
  "q3.up":"CO₂ सांद्रता बढ़ने पर ऑक्सीजन वियोजन वक्र का क्या होता है? इससे ऑक्सीजन मुक्त होने पर क्या प्रभाव पड़ता है?",
  "q3.down":"CO₂ सांद्रता घटने पर (जैसे फेफड़ों में) वियोजन वक्र का क्या होता है? इससे ऑक्सीजन भरने पर क्या प्रभाव पड़ता है?",
  "q4":"अपरा पर pO₂ = {p} kPa है। वहाँ भ्रूणीय हीमोग्लोबिन {f} % और माँ का {a} % संतृप्त है। ऑक्सीजन किस ओर जाती है, और क्यों?",
  "q5":"रक्त फेफड़ों में {a} % और एक पेशी में {b} % संतृप्त है। ले जाई गई ऑक्सीजन का कितना प्रतिशत मुक्त हुआ?",
  "q6":"मायोग्लोबिन का P₅₀ = 0.37 kPa है। pO₂ = {p} kPa पर क्या वह आधे से अधिक या कम संतृप्त है, और इससे पता चलता है कि वह ऑक्सीजन कब छोड़ता है?",
  "s.read":"हर pO₂ पर वक्र से % संतृप्ति पढ़िए","s.diff":"मुक्त = फेफड़ों में संतृप्ति − ऊतक में संतृप्ति","s.bohr":"अधिक CO₂ → कम pH → कम बंधुता","s.fet":"समान pO₂ पर अधिक बंधुता",
  "a.right":"वक्र दाईं ओर खिसकता है; अधिक O₂ मुक्त","a.left":"वक्र बाईं ओर खिसकता है; O₂ आसानी से भरती है","a.fet":"माँ से भ्रूण की ओर","a.more":"आधे से अधिक संतृप्त: बहुत कम pO₂ पर ही O₂ छोड़ता है",
  "c.sat":"% संतृप्ति","c.po2":"pO₂ / kPa","c.lungs":"फेफड़े","c.tissue":"ऊतक","c.normal":"सामान्य CO₂","c.rbc":"लाल रक्त कोशिका",
  "c.s":"अधिक pO₂ → भरना · कम pO₂ + CO₂ → छोड़ना"
 },
 te:{
   "sw.st_rest":"ఒక శరీరం విశ్రాంతిలో ఉంది.","sw.st_exercise":"ఒక పరుగుదారుడి కాలి కండరం గట్టిగా పనిచేస్తోంది.","sw.st_fetus":"జరాయువు వద్ద, శిశువు రక్తం తల్లి రక్తం నుంచి ఆక్సిజన్ తీసుకుంటుంది.","sw.st_altitude":"ఒక లామా గాలి పలచగా ఉండే ఎత్తైన కొండల్లో నివసిస్తుంది.","sw.st_seal":"ఒక సీల్ నీటి అడుగున లోతుగా మునుగుతోంది.","sw.carrier":"ఆక్సిజన్ వాహకం <b>{cv}</b>. రక్తం నిండే చోట ఆక్సిజన్ స్థాయి (pO₂, kPa లో) {pL} kPa, కణజాలంలో {pT} kPa.","sw.truck":"ఎర్ర రక్త కణాల్లోని <b>హిమోగ్లోబిన్</b> 4 ఆక్సిజన్ సీట్ల ట్రక్కు: ఆక్సిజన్ ఎక్కువ ఉన్న చోట నిండుతుంది, తక్కువ ఉన్న చోట దింపుతుంది. <b>% సంతృప్తత</b> = అది ఎంత నిండింది.","sw.none":"నిండే చోట అది {sL} % నిండింది, కణజాలంలో {sT} %, కాబట్టి ఇక్కడ అది <b>ఆక్సిజన్ ఇవ్వదు</b>.","sw.give":"నిండే చోట: {sL} %; కణజాలంలో: {sT} %. ఇచ్చినది: {sL} − {sT} {q} <b>{un} %</b> (ప్రతి 100 mL రక్తంలో {o2} mL).","sw.myo":"మయోగ్లోబిన్, కండరంలోని ఒకే సీటు బంధువు, CO₂ ను పట్టించుకోదు, స్థాయి చాలా తగ్గే వరకు ఆక్సిజన్‌ను పట్టి ఉంచుతుంది (కేవలం {P} kPa వద్ద సగం నిండుతుంది): కష్ట సమయాల నిల్వ.","sw.normal":"ఇక్కడ CO₂ (కార్బన్ డయాక్సైడ్) సాధారణంగా ఉంది ({pc} kPa), కాబట్టి వక్రం కదలదు: {P} kPa వద్ద సగం నిండుతుంది.","sw.right":"పనిచేసే కణాలు CO₂ తయారుచేస్తాయి ({pc} kPa; సాధారణం 5.3). అది రక్తాన్ని ఎక్కువ ఆమ్లంగా చేస్తుంది, కాబట్టి హిమోగ్లోబిన్ సులభంగా వదులుతుంది: {P0} కి బదులు <b>{P} kPa</b> వద్ద సగం నిండుతుంది.","sw.left":"CO₂ సాధారణం కంటే తక్కువ ({pc} kPa), కాబట్టి హిమోగ్లోబిన్ ఆక్సిజన్‌ను కొంచెం గట్టిగా పట్టుకుంటుంది: {P} kPa వద్ద సగం నిండుతుంది.","sw.doc":"నీ శ్వాస లేదా రక్తం గురించి ఆందోళనగా ఉందా? డాక్టర్‌ను కలువు.","sw.tryMyo":"ప్రయత్నించు: \"కణజాలంలో pO₂\" స్లైడర్‌ను 0.5 వైపు తగ్గించి, మయోగ్లోబిన్ చివరకు వదిలినప్పుడు బంగారు కణజాల చుక్క వక్రం మీద కిందకు జారడం చూడు.","sw.tryCO2":"ప్రయత్నించు: \"కణజాలంలో pCO₂\" స్లైడర్ పెంచు: వక్రం కుడి వైపు జరుగుతుంది, ఎరుపు ↓ సంఖ్య పెరుగుతుంది.",
  "name":"హిమోగ్లోబిన్, ఆక్సిజన్ రవాణా: వియోజన వక్రాలు, బోర్ విస్థాపనం, మయోగ్లోబిన్",
  "fsub":"ఆక్సిజన్ పాక్షిక పీడనం pO₂ (kPa) కు వ్యతిరేకంగా హిమోగ్లోబిన్ % సంతృప్తత S-ఆకారం (సహకార బంధనం); P₅₀ = 50 % సంతృప్తత వద్ద pO₂; ఎక్కువ CO₂ (తక్కువ pH) వక్రాన్ని కుడికి జరుపుతుంది (బోర్ విస్థాపనం), ఎక్కువ O₂ విడుదల; పిండ, ఎత్తైన ప్రాంత హిమోగ్లోబిన్‌లు ఎడమవైపు (ఎక్కువ అనుబంధం); మయోగ్లోబిన్ వక్రం చాలా ఎడమవైపు, అతిపరావలయం; 1 g హిమోగ్లోబిన్ 1.34 mL O₂ తీసుకెళుతుంది",
  "idea":"ఎర్ర రక్తకణాల్లోని హిమోగ్లోబిన్ pO₂ ఎక్కువ ఉన్నచోట (ఊపిరితిత్తులు) ఆక్సిజన్ తీసుకుని, తక్కువ ఉన్నచోట (శ్వాసించే కణజాలాలు) వదులుతుంది. ప్రతి అణువు నాలుగు O₂ వరకు పట్టుకుంటుంది, ఒకటి బంధితమైతే తర్వాతది సులభం, కాబట్టి వక్రం S-ఆకారం. శ్వాసించే కణజాలం CO₂ తయారు చేసి pH తగ్గిస్తుంది, హిమోగ్లోబిన్ ఇంకా ఎక్కువ ఆక్సిజన్ వదులుతుంది: బోర్ విస్థాపనం. పిండం హిమోగ్లోబిన్ తల్లి హిమోగ్లోబిన్ నుండి ఆక్సిజన్ తీసుకుంటుంది; కండరంలోని మయోగ్లోబిన్ చాలా తక్కువ pO₂ కోసం నిల్వ ఉంచుతుంది.",
  "p.cv":"వర్ణకం","p.pL":"ఊపిరితిత్తుల్లో pO₂","p.pT":"కణజాలంలో pO₂","p.pc":"కణజాలంలో pC⁠O₂",
  "ex.rest":"🛋️ విశ్రాంతి శరీరం: ఊపిరితిత్తుల్లో నింపడం, కణజాలాల్లో వదలడం","ex.exercise":"🏃 వ్యాయామ కండరం: బోర్ విస్థాపనం","ex.fetus":"🤰 జరాయువు వద్ద పిండ హిమోగ్లోబిన్","ex.altitude":"🏔️ ఎత్తైన ప్రాంత జంతువులు: లామా","ex.seal":"🦭 మయోగ్లోబిన్: మునిగే సీల్ ఆక్సిజన్ నిల్వ",
  "cv.adult":"వయోజన హిమోగ్లోబిన్","cv.fetal":"పిండ హిమోగ్లోబిన్","cv.myo":"మయోగ్లోబిన్","cv.llama":"లామా హిమోగ్లోబిన్",
  "v.sL":"ఊపిరితిత్తుల్లో సంతృప్తత","v.sT":"కణజాలంలో సంతృప్తత","v.un":"విడుదలైన ఆక్సిజన్","v.P50":"P₅₀ (50 % సంతృప్తం)","v.o2":"100 mL రక్తానికి విడుదలైన O₂","v.shift":"P₅₀ బోర్ విస్థాపనం",
  "t1":"{cv}: ఊపిరితిత్తుల్లో ({pL} kPa) {sL} % సంతృప్తం కానీ కణజాలంలో ({pT} kPa) {sT} % మాత్రమే, కాబట్టి దాని ఆక్సిజన్‌లో {un} % విడుదలవుతుంది: 100 mL రక్తానికి సుమారు {o2} mL.",
  "t2":"ఒక O₂ బంధితమైనప్పుడు హిమోగ్లోబిన్ ఆకారం మారి తర్వాతి O₂ సులభంగా బంధితమవుతుంది (సహకార బంధనం), కాబట్టి వక్రం S-ఆకారం. ఏటవాలు మధ్య భాగం pO₂ కొద్దిగా తగ్గినా ఎక్కువ ఆక్సిజన్ విడుదల చేస్తుంది.",
  "t2b":"pC⁠O₂ = {pc} kPa, P₅₀ ను {sh} kPa జరుపుతుంది. CO₂ కార్బోనిక్ ఆమ్లం ఏర్పరుస్తుంది, H⁺ అయాన్లు హిమోగ్లోబిన్ అనుబంధాన్ని తగ్గిస్తాయి, పనిచేసే కణజాలానికి ఎక్కువ ఆక్సిజన్: బోర్ విస్థాపనం.",
  "ask":"అడగండి: చాలా తక్కువ pO₂ వద్ద వేగంగా పెరిగే వక్రం కంటే S-ఆకార వక్రం రవాణా వర్ణకానికి ఎందుకు మంచిది?",
  "x.rest":"విశ్రాంతిలో రక్తం నుండి సుమారు నాలుగో వంతు ఆక్సిజన్ మాత్రమే వెళుతుంది; మిగిలింది వ్యాయామం కోసం నిల్వ.",
  "x.exercise":"పనిచేసే కండరం వేడిగా, ఆమ్లంగా, CO₂ తో నిండి ఉంటుంది, కాబట్టి దాని రక్తం చాలా ఎక్కువ ఆక్సిజన్ ఇస్తుంది: అవసరమైన చోటే వక్రం కుడికి జరుగుతుంది.",
  "x.fetus":"పిండ హిమోగ్లోబిన్ అనుబంధం తల్లిది కంటే ఎక్కువ, కాబట్టి జరాయువు వద్ద ఆక్సిజన్ తల్లి రక్తం నుండి శిశువు రక్తానికి వెళుతుంది.",
  "x.altitude":"లామాలు, పట్టీ తల బాతుల హిమోగ్లోబిన్ అనుబంధం ఎక్కువ, పలుచని పర్వత గాలి నుండి సరిపడా ఆక్సిజన్ నింపుకుంటాయి. ఎత్తుకు వెళ్లే మనుషులు ఎక్కువ ఎర్ర రక్తకణాలు తయారు చేసుకుంటారు.",
  "x.seal":"pO₂ చాలా తగ్గే వరకు మయోగ్లోబిన్ ఆక్సిజన్‌ను పట్టుకుంటుంది, కాబట్టి సీల్‌లు, తిమింగలాలు, కష్టపడే కండరాలు రక్త సరఫరా తగ్గినప్పుడు వాడే నిల్వ ఉంచుకుంటాయి.",
  "safe":"ఇది సాధారణ జీవశాస్త్ర విద్య; శ్వాస, ఎత్తు అనారోగ్యం లేదా రక్త ఆరోగ్యం గురించి ఆందోళన ఉంటే వైద్యుడిని సంప్రదించండి.",
  "q1":"బోర్డుపై: {cv}, ఊపిరితిత్తుల్లో pO₂ = {pL} kPa, కణజాలంలో {pT} kPa (pC⁠O₂ {pc} kPa). ఎంత శాతం ఆక్సిజన్ విడుదలవుతుంది?",
  "q2":"హిమోగ్లోబిన్ {s} % సంతృప్తం. 100 mL రక్తానికి 15 g హిమోగ్లోబిన్, g కి 1.34 mL O₂ తీసుకుంటే 100 mL రక్తం ఎంత ఆక్సిజన్ తీసుకెళుతుంది?",
  "q3.up":"CO₂ గాఢత పెరిగితే ఆక్సిజన్ వియోజన వక్రానికి ఏమవుతుంది? ఆక్సిజన్ విడుదలపై దాని ప్రభావం ఏమిటి?",
  "q3.down":"CO₂ గాఢత తగ్గితే (ఊపిరితిత్తుల్లో లాగా) వియోజన వక్రానికి ఏమవుతుంది? ఆక్సిజన్ నింపుకోవడంపై దాని ప్రభావం ఏమిటి?",
  "q4":"జరాయువు వద్ద pO₂ = {p} kPa. అక్కడ పిండ హిమోగ్లోబిన్ {f} %, తల్లిది {a} % సంతృప్తం. ఆక్సిజన్ ఏ వైపు వెళుతుంది, ఎందుకు?",
  "q5":"రక్తం ఊపిరితిత్తుల్లో {a} %, ఒక కండరంలో {b} % సంతృప్తం. తీసుకెళ్లిన ఆక్సిజన్‌లో ఎంత శాతం విడుదలైంది?",
  "q6":"మయోగ్లోబిన్ P₅₀ = 0.37 kPa. pO₂ = {p} kPa వద్ద అది సగం కంటే ఎక్కువ లేదా తక్కువ సంతృప్తమా, అది ఆక్సిజన్‌ను ఎప్పుడు వదులుతుందో ఇది ఏమి చెబుతుంది?",
  "s.read":"ప్రతి pO₂ వద్ద వక్రం నుండి % సంతృప్తత చదవండి","s.diff":"విడుదల = ఊపిరితిత్తుల సంతృప్తత − కణజాల సంతృప్తత","s.bohr":"ఎక్కువ CO₂ → తక్కువ pH → తక్కువ అనుబంధం","s.fet":"అదే pO₂ వద్ద ఎక్కువ అనుబంధం",
  "a.right":"వక్రం కుడికి జరుగుతుంది; ఎక్కువ O₂ విడుదల","a.left":"వక్రం ఎడమకు జరుగుతుంది; O₂ సులభంగా నిండుతుంది","a.fet":"తల్లి నుండి పిండానికి","a.more":"సగం కంటే ఎక్కువ సంతృప్తం: చాలా తక్కువ pO₂ వద్దే O₂ వదులుతుంది",
  "c.sat":"% సంతృప్తత","c.po2":"pO₂ / kPa","c.lungs":"ఊపిరితిత్తులు","c.tissue":"కణజాలం","c.normal":"సాధారణ CO₂","c.rbc":"ఎర్ర రక్తకణం",
  "c.s":"ఎక్కువ pO₂ → నింపడం · తక్కువ pO₂ + CO₂ → వదలడం"
 },
 ta:{
   "sw.st_rest":"ஒரு உடல் ஓய்வில் உள்ளது.","sw.st_exercise":"ஓட்டக்காரரின் கால் தசை கடுமையாக உழைக்கிறது.","sw.st_fetus":"நஞ்சுக்கொடியில், குழந்தையின் இரத்தம் தாயின் இரத்தத்திலிருந்து ஆக்சிஜனைப் பெறுகிறது.","sw.st_altitude":"காற்று மெலிதாக உள்ள உயர்ந்த மலைகளில் ஒரு லாமா வாழ்கிறது.","sw.st_seal":"ஒரு சீல் நீருக்கடியில் ஆழமாக மூழ்குகிறது.","sw.carrier":"ஆக்சிஜன் கடத்தி <b>{cv}</b>. இரத்தம் நிரம்பும் இடத்தில் ஆக்சிஜன் அளவு (pO₂, kPa இல்) {pL} kPa, திசுவில் {pT} kPa.","sw.truck":"சிவப்பு இரத்த செல்களில் உள்ள <b>ஹீமோகுளோபின்</b> 4 ஆக்சிஜன் இருக்கைகள் கொண்ட லாரி: ஆக்சிஜன் நிறைய உள்ள இடத்தில் நிரம்பி, குறைவான இடத்தில் இறக்குகிறது. <b>% செறிவு</b> = அது எவ்வளவு நிரம்பியுள்ளது.","sw.none":"நிரம்பும் இடத்தில் அது {sL} % நிரம்பியுள்ளது, திசுவில் {sT} %, எனவே இங்கே அது <b>ஆக்சிஜன் தருவதில்லை</b>.","sw.give":"நிரம்பும் இடத்தில்: {sL} %; திசுவில்: {sT} %. கொடுத்தது: {sL} − {sT} {q} <b>{un} %</b> (ஒவ்வொரு 100 mL இரத்தத்திலும் {o2} mL).","sw.myo":"தசையில் உள்ள ஒற்றை இருக்கை உறவினரான மயோகுளோபின் CO₂-ஐப் பொருட்படுத்தாது, அளவு மிகக் குறையும் வரை ஆக்சிஜனைப் பிடித்து வைக்கிறது (வெறும் {P} kPa-இல் பாதி நிரம்பும்): கடின நேரத்துக்கான சேமிப்பு.","sw.normal":"இங்கே CO₂ (கார்பன் டைஆக்சைடு) இயல்பாக உள்ளது ({pc} kPa), எனவே வளைவு நகராது: {P} kPa-இல் பாதி நிரம்பும்.","sw.right":"உழைக்கும் செல்கள் CO₂ உருவாக்குகின்றன ({pc} kPa; இயல்பு 5.3). அது இரத்தத்தை அதிக அமிலமாக்குகிறது, எனவே ஹீமோகுளோபின் எளிதாக விடுகிறது: {P0}-க்குப் பதில் <b>{P} kPa</b>-இல் பாதி நிரம்பும்.","sw.left":"CO₂ இயல்பைவிடக் குறைவு ({pc} kPa), எனவே ஹீமோகுளோபின் ஆக்சிஜனைச் சற்று இறுக்கமாகப் பிடிக்கிறது: {P} kPa-இல் பாதி நிரம்பும்.","sw.doc":"உன் சுவாசம் அல்லது இரத்தம் பற்றிக் கவலையா? மருத்துவரைப் பார்.","sw.tryMyo":"முயன்று பார்: \"திசுவில் pO₂\" நழுவியை 0.5 நோக்கிக் குறைத்து, மயோகுளோபின் இறுதியாக விடும்போது தங்க நிறத் திசுப் புள்ளி வளைவில் கீழே சறுக்குவதைப் பார்.","sw.tryCO2":"முயன்று பார்: \"திசுவில் pCO₂\" நழுவியை உயர்த்து: வளைவு வலப்பக்கம் நகர்கிறது, சிவப்பு ↓ எண் வளர்கிறது.",
  "name":"ஹீமோகுளோபினும் ஆக்சிஜன் கடத்தலும்: பிரிகை வளைவுகள், போர் பெயர்ச்சி, மையோகுளோபின்",
  "fsub":"ஆக்சிஜனின் பகுதி அழுத்தம் pO₂ (kPa) க்கு எதிராக ஹீமோகுளோபின் % செறிவுறல் S-வடிவம் (கூட்டுப் பிணைப்பு); P₅₀ = 50 % செறிவுறலில் pO₂; அதிக CO₂ (குறைந்த pH) வளைவை வலப்புறம் நகர்த்தும் (போர் பெயர்ச்சி), அதிக O₂ விடுவிக்கப்படும்; கரு, உயர்நில ஹீமோகுளோபின்கள் இடப்புறம் (அதிக ஈர்ப்பு); மையோகுளோபின் வளைவு மிக இடப்புறம், அதிபரவளைவு; 1 g ஹீமோகுளோபின் 1.34 mL O₂ சுமக்கும்",
  "idea":"சிவப்பணுக்களின் ஹீமோகுளோபின் pO₂ அதிகமுள்ள இடத்தில் (நுரையீரல்) ஆக்சிஜனை ஏற்று, குறைவான இடத்தில் (சுவாசிக்கும் திசுக்கள்) விடுகிறது. ஒவ்வொரு மூலக்கூறும் நான்கு O₂ வரை வைத்திருக்கும்; ஒன்று பிணைந்தால் அடுத்தது எளிது; எனவே வளைவு S-வடிவம். சுவாசிக்கும் திசு CO₂ உருவாக்கி pH ஐக் குறைக்கிறது; ஹீமோகுளோபின் இன்னும் அதிக ஆக்சிஜனை விடுகிறது: போர் பெயர்ச்சி. கருவின் ஹீமோகுளோபின் தாயினுடையதிலிருந்து ஆக்சிஜனைப் பெறுகிறது; தசையின் மையோகுளோபின் மிகக் குறைந்த pO₂ க்கான இருப்பை வைத்திருக்கிறது.",
  "p.cv":"நிறமி","p.pL":"நுரையீரலில் pO₂","p.pT":"திசுவில் pO₂","p.pc":"திசுவில் pC⁠O₂",
  "ex.rest":"🛋️ ஓய்வில் உடல்: நுரையீரலில் ஏற்றம், திசுவில் இறக்கம்","ex.exercise":"🏃 உடற்பயிற்சி தசை: போர் பெயர்ச்சி","ex.fetus":"🤰 சூல்கொடியில் கரு ஹீமோகுளோபின்","ex.altitude":"🏔️ உயரமான இடத்து விலங்குகள்: லாமா","ex.seal":"🦭 மையோகுளோபின்: மூழ்கும் சீலின் ஆக்சிஜன் இருப்பு",
  "cv.adult":"முதிர்ந்தோர் ஹீமோகுளோபின்","cv.fetal":"கரு ஹீமோகுளோபின்","cv.myo":"மையோகுளோபின்","cv.llama":"லாமா ஹீமோகுளோபின்",
  "v.sL":"நுரையீரலில் செறிவுறல்","v.sT":"திசுவில் செறிவுறல்","v.un":"விடுவிக்கப்பட்ட ஆக்சிஜன்","v.P50":"P₅₀ (50 % செறிவுற்றது)","v.o2":"100 mL இரத்தத்துக்கு விடுவிக்கப்படும் O₂","v.shift":"P₅₀ போர் பெயர்ச்சி",
  "t1":"{cv}: நுரையீரலில் ({pL} kPa) {sL} % செறிவுற்றது, திசுவில் ({pT} kPa) {sT} % மட்டுமே; எனவே அதன் ஆக்சிஜனில் {un} % விடுவிக்கப்படுகிறது: 100 mL இரத்தத்துக்குச் சுமார் {o2} mL.",
  "t2":"ஒரு O₂ பிணையும்போது ஹீமோகுளோபின் வடிவம் மாறி அடுத்த O₂ எளிதில் பிணைகிறது (கூட்டுப் பிணைப்பு); எனவே வளைவு S-வடிவம். செங்குத்தான நடுப்பகுதி pO₂ சிறிது குறைந்தாலும் அதிக ஆக்சிஜனை விடுவிக்கிறது.",
  "t2b":"pC⁠O₂ = {pc} kPa, P₅₀ ஐ {sh} kPa நகர்த்துகிறது. CO₂ கார்போனிக் அமிலத்தை உருவாக்குகிறது, H⁺ அயனிகள் ஹீமோகுளோபின் ஈர்ப்பைக் குறைக்கின்றன, வேலை செய்யும் திசுவுக்கு அதிக ஆக்சிஜன்: போர் பெயர்ச்சி.",
  "ask":"கேளுங்கள்: மிகக் குறைந்த pO₂ இல் செங்குத்தாக உயரும் வளைவை விட S-வடிவ வளைவு கடத்தும் நிறமிக்கு ஏன் சிறந்தது?",
  "x.rest":"ஓய்வில் இரத்தத்திலிருந்து சுமார் நான்கில் ஒரு பங்கு ஆக்சிஜன் மட்டுமே வெளியேறுகிறது; மீதி உடற்பயிற்சிக்கான இருப்பு.",
  "x.exercise":"வேலை செய்யும் தசை சூடாக, அமிலமாக, CO₂ நிறைந்ததாக இருக்கும்; எனவே அதன் இரத்தம் மிக அதிக ஆக்சிஜனைத் தருகிறது: தேவைப்படும் இடத்திலேயே வளைவு வலப்புறம் நகர்கிறது.",
  "x.fetus":"கரு ஹீமோகுளோபினின் ஈர்ப்பு தாயினுடையதை விட அதிகம்; எனவே சூல்கொடியில் ஆக்சிஜன் தாயின் இரத்தத்திலிருந்து குழந்தையின் இரத்தத்துக்குச் செல்கிறது.",
  "x.altitude":"லாமாக்களும் வரித்தலை வாத்துகளும் அதிக ஈர்ப்புள்ள ஹீமோகுளோபின் கொண்டவை; மெல்லிய மலைக் காற்றிலிருந்து போதுமான ஆக்சிஜனை ஏற்றுகின்றன. உயரத்துக்குச் செல்வோர் அதிக சிவப்பணுக்களை உருவாக்குகின்றனர்.",
  "x.seal":"pO₂ மிகக் குறையும் வரை மையோகுளோபின் ஆக்சிஜனைப் பிடித்து வைத்திருக்கும்; எனவே சீல்கள், திமிங்கிலங்கள், கடினமாக உழைக்கும் தசைகள் இரத்த வழங்கல் குறையும்போது பயன்படும் இருப்பை வைத்திருக்கின்றன.",
  "safe":"இது பொது உயிரியல் கல்வி; மூச்சு, உயர நோய் அல்லது இரத்த நலம் பற்றிக் கவலை இருந்தால் மருத்துவரை அணுகவும்.",
  "q1":"பலகையில்: {cv}, நுரையீரலில் pO₂ = {pL} kPa, திசுவில் {pT} kPa (pC⁠O₂ {pc} kPa). எத்தனை சதவீதம் ஆக்சிஜன் விடுவிக்கப்படுகிறது?",
  "q2":"ஹீமோகுளோபின் {s} % செறிவுற்றது. 100 mL இரத்தத்தில் 15 g ஹீமோகுளோபின், ஒரு g க்கு 1.34 mL O₂ எனக் கொண்டால் 100 mL இரத்தம் எவ்வளவு ஆக்சிஜன் சுமக்கும்?",
  "q3.up":"CO₂ செறிவு கூடும்போது ஆக்சிஜன் பிரிகை வளைவுக்கு என்ன ஆகும்? ஆக்சிஜன் விடுவிப்பில் அதன் விளைவு என்ன?",
  "q3.down":"CO₂ செறிவு குறையும்போது (நுரையீரலில் போல) பிரிகை வளைவுக்கு என்ன ஆகும்? ஆக்சிஜன் ஏற்றத்தில் அதன் விளைவு என்ன?",
  "q4":"சூல்கொடியில் pO₂ = {p} kPa. அங்கு கரு ஹீமோகுளோபின் {f} %, தாயினுடையது {a} % செறிவுற்றது. ஆக்சிஜன் எத்திசையில் செல்லும், ஏன்?",
  "q5":"இரத்தம் நுரையீரலில் {a} %, ஒரு தசையில் {b} % செறிவுற்றது. சுமந்த ஆக்சிஜனில் எத்தனை சதவீதம் விடுவிக்கப்பட்டது?",
  "q6":"மையோகுளோபினின் P₅₀ = 0.37 kPa. pO₂ = {p} kPa இல் அது பாதிக்கு மேல் செறிவுற்றதா குறைவா, அது ஆக்சிஜனை எப்போது விடும் என்பதை இது என்ன கூறுகிறது?",
  "s.read":"ஒவ்வொரு pO₂ இலும் வளைவிலிருந்து % செறிவுறலைப் படிக்க","s.diff":"விடுவிப்பு = நுரையீரல் செறிவுறல் − திசு செறிவுறல்","s.bohr":"அதிக CO₂ → குறைந்த pH → குறைந்த ஈர்ப்பு","s.fet":"அதே pO₂ இல் அதிக ஈர்ப்பு",
  "a.right":"வளைவு வலப்புறம் நகரும்; அதிக O₂ விடுவிப்பு","a.left":"வளைவு இடப்புறம் நகரும்; O₂ எளிதில் ஏறும்","a.fet":"தாயிலிருந்து கருவுக்கு","a.more":"பாதிக்கு மேல் செறிவுற்றது: மிகக் குறைந்த pO₂ இல் மட்டுமே O₂ விடும்",
  "c.sat":"% செறிவுறல்","c.po2":"pO₂ / kPa","c.lungs":"நுரையீரல்","c.tissue":"திசு","c.normal":"இயல்பான CO₂","c.rbc":"சிவப்பணு",
  "c.s":"அதிக pO₂ → ஏற்றம் · குறைந்த pO₂ + CO₂ → இறக்கம்"
 },
 kn:{
   "sw.st_rest":"ಒಂದು ದೇಹ ವಿಶ್ರಾಂತಿಯಲ್ಲಿದೆ.","sw.st_exercise":"ಓಟಗಾರನ ಕಾಲಿನ ಸ್ನಾಯು ಕಠಿಣವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ.","sw.st_fetus":"ಜರಾಯುವಿನಲ್ಲಿ, ಮಗುವಿನ ರಕ್ತ ತಾಯಿಯ ರಕ್ತದಿಂದ ಆಕ್ಸಿಜನ್ ಪಡೆಯುತ್ತದೆ.","sw.st_altitude":"ಗಾಳಿ ತೆಳುವಾಗಿರುವ ಎತ್ತರದ ಬೆಟ್ಟಗಳಲ್ಲಿ ಒಂದು ಲಾಮಾ ವಾಸಿಸುತ್ತದೆ.","sw.st_seal":"ಒಂದು ಸೀಲ್ ನೀರಿನಡಿ ಆಳಕ್ಕೆ ಮುಳುಗುತ್ತಿದೆ.","sw.carrier":"ಆಕ್ಸಿಜನ್ ವಾಹಕ <b>{cv}</b>. ರಕ್ತ ತುಂಬುವ ಸ್ಥಳದಲ್ಲಿ ಆಕ್ಸಿಜನ್ ಮಟ್ಟ (pO₂, kPa ನಲ್ಲಿ) {pL} kPa, ಅಂಗಾಂಶದಲ್ಲಿ {pT} kPa.","sw.truck":"ಕೆಂಪು ರಕ್ತ ಕಣಗಳಲ್ಲಿನ <b>ಹಿಮೋಗ್ಲೋಬಿನ್</b> 4 ಆಕ್ಸಿಜನ್ ಆಸನಗಳ ಟ್ರಕ್: ಆಕ್ಸಿಜನ್ ಹೆಚ್ಚಿರುವಲ್ಲಿ ತುಂಬುತ್ತದೆ, ಕಡಿಮೆ ಇರುವಲ್ಲಿ ಇಳಿಸುತ್ತದೆ. <b>% ಸಂತೃಪ್ತಿ</b> = ಅದು ಎಷ್ಟು ತುಂಬಿದೆ.","sw.none":"ತುಂಬುವ ಸ್ಥಳದಲ್ಲಿ ಅದು {sL} % ತುಂಬಿದೆ, ಅಂಗಾಂಶದಲ್ಲಿ {sT} %, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಅದು <b>ಆಕ್ಸಿಜನ್ ಕೊಡುವುದಿಲ್ಲ</b>.","sw.give":"ತುಂಬುವ ಸ್ಥಳದಲ್ಲಿ: {sL} %; ಅಂಗಾಂಶದಲ್ಲಿ: {sT} %. ಕೊಟ್ಟದ್ದು: {sL} − {sT} {q} <b>{un} %</b> (ಪ್ರತಿ 100 mL ರಕ್ತದಲ್ಲಿ {o2} mL).","sw.myo":"ಸ್ನಾಯುವಿನಲ್ಲಿರುವ ಒಂದೇ ಆಸನದ ಸಂಬಂಧಿ ಮಯೋಗ್ಲೋಬಿನ್ CO₂ ಅನ್ನು ಲೆಕ್ಕಿಸುವುದಿಲ್ಲ, ಮಟ್ಟ ತುಂಬಾ ಇಳಿಯುವವರೆಗೆ ಆಕ್ಸಿಜನ್ ಹಿಡಿದಿಡುತ್ತದೆ (ಕೇವಲ {P} kPa ನಲ್ಲಿ ಅರ್ಧ ತುಂಬುತ್ತದೆ): ಕಷ್ಟಕಾಲದ ಸಂಗ್ರಹ.","sw.normal":"ಇಲ್ಲಿ CO₂ (ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್) ಸಾಮಾನ್ಯವಾಗಿದೆ ({pc} kPa), ಆದ್ದರಿಂದ ವಕ್ರ ಸರಿಯುವುದಿಲ್ಲ: {P} kPa ನಲ್ಲಿ ಅರ್ಧ ತುಂಬುತ್ತದೆ.","sw.right":"ಕೆಲಸ ಮಾಡುವ ಕೋಶಗಳು CO₂ ಮಾಡುತ್ತವೆ ({pc} kPa; ಸಾಮಾನ್ಯ 5.3). ಅದು ರಕ್ತವನ್ನು ಹೆಚ್ಚು ಆಮ್ಲೀಯಗೊಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಹಿಮೋಗ್ಲೋಬಿನ್ ಸುಲಭವಾಗಿ ಬಿಡುತ್ತದೆ: {P0} ಬದಲು <b>{P} kPa</b> ನಲ್ಲಿ ಅರ್ಧ ತುಂಬುತ್ತದೆ.","sw.left":"CO₂ ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ ({pc} kPa), ಆದ್ದರಿಂದ ಹಿಮೋಗ್ಲೋಬಿನ್ ಆಕ್ಸಿಜನ್ ಅನ್ನು ಸ್ವಲ್ಪ ಬಿಗಿಯಾಗಿ ಹಿಡಿಯುತ್ತದೆ: {P} kPa ನಲ್ಲಿ ಅರ್ಧ ತುಂಬುತ್ತದೆ.","sw.doc":"ನಿನ್ನ ಉಸಿರಾಟ ಅಥವಾ ರಕ್ತದ ಬಗ್ಗೆ ಚಿಂತೆಯೇ? ವೈದ್ಯರನ್ನು ಕಾಣು.","sw.tryMyo":"ಪ್ರಯತ್ನಿಸು: \"ಅಂಗಾಂಶದಲ್ಲಿ pO₂\" ಸ್ಲೈಡರ್ ಅನ್ನು 0.5 ಕಡೆಗೆ ಇಳಿಸಿ, ಮಯೋಗ್ಲೋಬಿನ್ ಕೊನೆಗೂ ಬಿಟ್ಟಾಗ ಚಿನ್ನದ ಅಂಗಾಂಶ ಚುಕ್ಕೆ ವಕ್ರದ ಮೇಲೆ ಕೆಳಗೆ ಜಾರುವುದನ್ನು ನೋಡು.","sw.tryCO2":"ಪ್ರಯತ್ನಿಸು: \"ಅಂಗಾಂಶದಲ್ಲಿ pCO₂\" ಸ್ಲೈಡರ್ ಹೆಚ್ಚಿಸು: ವಕ್ರ ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ ಮತ್ತು ಕೆಂಪು ↓ ಸಂಖ್ಯೆ ಬೆಳೆಯುತ್ತದೆ.",
  "name":"ಹಿಮೋಗ್ಲೋಬಿನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಸಾಗಣೆ: ವಿಯೋಜನ ವಕ್ರಗಳು, ಬೋರ್ ಸ್ಥಾನಾಂತರ, ಮಯೋಗ್ಲೋಬಿನ್",
  "fsub":"ಆಕ್ಸಿಜನ್ ಆಂಶಿಕ ಒತ್ತಡ pO₂ (kPa) ವಿರುದ್ಧ ಹಿಮೋಗ್ಲೋಬಿನ್ % ಸಂತೃಪ್ತತೆ S-ಆಕಾರ (ಸಹಕಾರಿ ಬಂಧನ); P₅₀ = 50 % ಸಂತೃಪ್ತತೆಯ pO₂; ಹೆಚ್ಚು CO₂ (ಕಡಿಮೆ pH) ವಕ್ರವನ್ನು ಬಲಕ್ಕೆ ಸರಿಸುತ್ತದೆ (ಬೋರ್ ಸ್ಥಾನಾಂತರ), ಹೆಚ್ಚು O₂ ಬಿಡುಗಡೆ; ಭ್ರೂಣ ಮತ್ತು ಎತ್ತರ ಪ್ರದೇಶದ ಹಿಮೋಗ್ಲೋಬಿನ್ ಎಡಕ್ಕೆ (ಹೆಚ್ಚು ಆಕರ್ಷಣೆ); ಮಯೋಗ್ಲೋಬಿನ್ ವಕ್ರ ಬಹಳ ಎಡಕ್ಕೆ, ಅತಿಪರವಲಯ; 1 g ಹಿಮೋಗ್ಲೋಬಿನ್ 1.34 mL O₂ ಒಯ್ಯುತ್ತದೆ",
  "idea":"ಕೆಂಪು ರಕ್ತಕಣಗಳ ಹಿಮೋಗ್ಲೋಬಿನ್ pO₂ ಹೆಚ್ಚಿರುವಲ್ಲಿ (ಶ್ವಾಸಕೋಶ) ಆಕ್ಸಿಜನ್ ಹಿಡಿದು ಕಡಿಮೆ ಇರುವಲ್ಲಿ (ಉಸಿರಾಡುವ ಅಂಗಾಂಶ) ಬಿಡುತ್ತದೆ. ಪ್ರತಿ ಅಣು ನಾಲ್ಕು O₂ ವರೆಗೆ ಹಿಡಿಯುತ್ತದೆ; ಒಂದು ಬಂಧವಾದರೆ ಮುಂದಿನದು ಸುಲಭ; ಆದ್ದರಿಂದ ವಕ್ರ S-ಆಕಾರ. ಉಸಿರಾಡುವ ಅಂಗಾಂಶ CO₂ ತಯಾರಿಸಿ pH ಇಳಿಸುತ್ತದೆ; ಹಿಮೋಗ್ಲೋಬಿನ್ ಇನ್ನೂ ಹೆಚ್ಚು ಆಕ್ಸಿಜನ್ ಬಿಡುತ್ತದೆ: ಬೋರ್ ಸ್ಥಾನಾಂತರ. ಭ್ರೂಣದ ಹಿಮೋಗ್ಲೋಬಿನ್ ತಾಯಿಯದರಿಂದ ಆಕ್ಸಿಜನ್ ಪಡೆಯುತ್ತದೆ; ಸ್ನಾಯುವಿನ ಮಯೋಗ್ಲೋಬಿನ್ ಬಹಳ ಕಡಿಮೆ pO₂ ಗಾಗಿ ಸಂಗ್ರಹ ಇಡುತ್ತದೆ.",
  "p.cv":"ವರ್ಣಕ","p.pL":"ಶ್ವಾಸಕೋಶದಲ್ಲಿ pO₂","p.pT":"ಅಂಗಾಂಶದಲ್ಲಿ pO₂","p.pc":"ಅಂಗಾಂಶದಲ್ಲಿ pC⁠O₂",
  "ex.rest":"🛋️ ವಿಶ್ರಾಂತಿಯ ದೇಹ: ಶ್ವಾಸಕೋಶದಲ್ಲಿ ತುಂಬುವುದು, ಅಂಗಾಂಶದಲ್ಲಿ ಬಿಡುವುದು","ex.exercise":"🏃 ವ್ಯಾಯಾಮದ ಸ್ನಾಯು: ಬೋರ್ ಸ್ಥಾನಾಂತರ","ex.fetus":"🤰 ಜರಾಯುವಿನಲ್ಲಿ ಭ್ರೂಣ ಹಿಮೋಗ್ಲೋಬಿನ್","ex.altitude":"🏔️ ಎತ್ತರ ಪ್ರದೇಶದ ಪ್ರಾಣಿಗಳು: ಲಾಮಾ","ex.seal":"🦭 ಮಯೋಗ್ಲೋಬಿನ್: ಮುಳುಗುವ ಸೀಲ್‌ನ ಆಕ್ಸಿಜನ್ ಸಂಗ್ರಹ",
  "cv.adult":"ವಯಸ್ಕ ಹಿಮೋಗ್ಲೋಬಿನ್","cv.fetal":"ಭ್ರೂಣ ಹಿಮೋಗ್ಲೋಬಿನ್","cv.myo":"ಮಯೋಗ್ಲೋಬಿನ್","cv.llama":"ಲಾಮಾ ಹಿಮೋಗ್ಲೋಬಿನ್",
  "v.sL":"ಶ್ವಾಸಕೋಶದಲ್ಲಿ ಸಂತೃಪ್ತತೆ","v.sT":"ಅಂಗಾಂಶದಲ್ಲಿ ಸಂತೃಪ್ತತೆ","v.un":"ಬಿಡುಗಡೆಯಾದ ಆಕ್ಸಿಜನ್","v.P50":"P₅₀ (50 % ಸಂತೃಪ್ತ)","v.o2":"100 mL ರಕ್ತಕ್ಕೆ ಬಿಡುಗಡೆಯಾದ O₂","v.shift":"P₅₀ ಬೋರ್ ಸ್ಥಾನಾಂತರ",
  "t1":"{cv}: ಶ್ವಾಸಕೋಶದಲ್ಲಿ ({pL} kPa) {sL} % ಸಂತೃಪ್ತ, ಆದರೆ ಅಂಗಾಂಶದಲ್ಲಿ ({pT} kPa) ಕೇವಲ {sT} %; ಆದ್ದರಿಂದ ಅದರ ಆಕ್ಸಿಜನ್‌ನ {un} % ಬಿಡುಗಡೆ: 100 mL ರಕ್ತಕ್ಕೆ ಸುಮಾರು {o2} mL.",
  "t2":"ಒಂದು O₂ ಬಂಧವಾದಾಗ ಹಿಮೋಗ್ಲೋಬಿನ್ ಆಕಾರ ಬದಲಾಗಿ ಮುಂದಿನ O₂ ಸುಲಭವಾಗಿ ಬಂಧವಾಗುತ್ತದೆ (ಸಹಕಾರಿ ಬಂಧನ); ಆದ್ದರಿಂದ ವಕ್ರ S-ಆಕಾರ. ಕಡಿದಾದ ಮಧ್ಯಭಾಗ pO₂ ಸ್ವಲ್ಪ ಇಳಿದರೂ ಹೆಚ್ಚು ಆಕ್ಸಿಜನ್ ಬಿಡುತ್ತದೆ.",
  "t2b":"pC⁠O₂ = {pc} kPa, P₅₀ ಅನ್ನು {sh} kPa ಸರಿಸುತ್ತದೆ. CO₂ ಕಾರ್ಬಾನಿಕ್ ಆಮ್ಲ ಮಾಡುತ್ತದೆ, H⁺ ಅಯಾನ್‌ಗಳು ಹಿಮೋಗ್ಲೋಬಿನ್ ಆಕರ್ಷಣೆ ಇಳಿಸುತ್ತವೆ, ಕೆಲಸ ಮಾಡುವ ಅಂಗಾಂಶಕ್ಕೆ ಹೆಚ್ಚು ಆಕ್ಸಿಜನ್: ಬೋರ್ ಸ್ಥಾನಾಂತರ.",
  "ask":"ಕೇಳಿ: ಬಹಳ ಕಡಿಮೆ pO₂ ನಲ್ಲಿ ಕಡಿದಾಗಿ ಏರುವ ವಕ್ರಕ್ಕಿಂತ S-ಆಕಾರದ ವಕ್ರ ಸಾಗಣೆ ವರ್ಣಕಕ್ಕೆ ಏಕೆ ಉತ್ತಮ?",
  "x.rest":"ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ರಕ್ತದಿಂದ ಸುಮಾರು ಕಾಲು ಭಾಗ ಆಕ್ಸಿಜನ್ ಮಾತ್ರ ಹೊರಡುತ್ತದೆ; ಉಳಿದದ್ದು ವ್ಯಾಯಾಮಕ್ಕಾಗಿ ಸಂಗ್ರಹ.",
  "x.exercise":"ಕೆಲಸ ಮಾಡುವ ಸ್ನಾಯು ಬಿಸಿ, ಆಮ್ಲೀಯ, CO₂ ತುಂಬಿದ್ದು; ಆದ್ದರಿಂದ ಅದರ ರಕ್ತ ಬಹಳ ಹೆಚ್ಚು ಆಕ್ಸಿಜನ್ ಕೊಡುತ್ತದೆ: ಬೇಕಾದಲ್ಲೇ ವಕ್ರ ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ.",
  "x.fetus":"ಭ್ರೂಣ ಹಿಮೋಗ್ಲೋಬಿನ್ ಆಕರ್ಷಣೆ ತಾಯಿಯದಕ್ಕಿಂತ ಹೆಚ್ಚು; ಆದ್ದರಿಂದ ಜರಾಯುವಿನಲ್ಲಿ ಆಕ್ಸಿಜನ್ ತಾಯಿಯ ರಕ್ತದಿಂದ ಮಗುವಿನ ರಕ್ತಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
  "x.altitude":"ಲಾಮಾಗಳು ಮತ್ತು ಪಟ್ಟೆತಲೆ ಹೆಬ್ಬಾತುಗಳ ಹಿಮೋಗ್ಲೋಬಿನ್ ಆಕರ್ಷಣೆ ಹೆಚ್ಚು; ತೆಳು ಬೆಟ್ಟದ ಗಾಳಿಯಿಂದ ಸಾಕಷ್ಟು ಆಕ್ಸಿಜನ್ ತುಂಬಿಕೊಳ್ಳುತ್ತವೆ. ಎತ್ತರಕ್ಕೆ ಹೋಗುವ ಜನರು ಹೆಚ್ಚು ಕೆಂಪು ರಕ್ತಕಣ ತಯಾರಿಸುತ್ತಾರೆ.",
  "x.seal":"pO₂ ಬಹಳ ಇಳಿಯುವವರೆಗೆ ಮಯೋಗ್ಲೋಬಿನ್ ಆಕ್ಸಿಜನ್ ಹಿಡಿದಿಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಸೀಲ್, ತಿಮಿಂಗಿಲ ಮತ್ತು ಕಠಿಣವಾಗಿ ದುಡಿಯುವ ಸ್ನಾಯುಗಳು ರಕ್ತ ಪೂರೈಕೆ ಕಡಿಮೆಯಾದಾಗ ಬಳಸುವ ಸಂಗ್ರಹ ಇಡುತ್ತವೆ.",
  "safe":"ಇದು ಸಾಮಾನ್ಯ ಜೀವಶಾಸ್ತ್ರ ಶಿಕ್ಷಣ; ಉಸಿರಾಟ, ಎತ್ತರದ ಕಾಯಿಲೆ ಅಥವಾ ರಕ್ತದ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಚಿಂತೆ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {cv}, ಶ್ವಾಸಕೋಶದಲ್ಲಿ pO₂ = {pL} kPa, ಅಂಗಾಂಶದಲ್ಲಿ {pT} kPa (pC⁠O₂ {pc} kPa). ಎಷ್ಟು ಶೇಕಡಾ ಆಕ್ಸಿಜನ್ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ?",
  "q2":"ಹಿಮೋಗ್ಲೋಬಿನ್ {s} % ಸಂತೃಪ್ತ. 100 mL ರಕ್ತದಲ್ಲಿ 15 g ಹಿಮೋಗ್ಲೋಬಿನ್, ಪ್ರತಿ g ಗೆ 1.34 mL O₂ ಎಂದು ತೆಗೆದುಕೊಂಡರೆ 100 mL ರಕ್ತ ಎಷ್ಟು ಆಕ್ಸಿಜನ್ ಒಯ್ಯುತ್ತದೆ?",
  "q3.up":"CO₂ ಸಾಂದ್ರತೆ ಏರಿದಾಗ ಆಕ್ಸಿಜನ್ ವಿಯೋಜನ ವಕ್ರಕ್ಕೆ ಏನಾಗುತ್ತದೆ? ಆಕ್ಸಿಜನ್ ಬಿಡುಗಡೆಯ ಮೇಲೆ ಅದರ ಪರಿಣಾಮ ಏನು?",
  "q3.down":"CO₂ ಸಾಂದ್ರತೆ ಇಳಿದಾಗ (ಶ್ವಾಸಕೋಶದಂತೆ) ವಿಯೋಜನ ವಕ್ರಕ್ಕೆ ಏನಾಗುತ್ತದೆ? ಆಕ್ಸಿಜನ್ ತುಂಬುವಿಕೆಯ ಮೇಲೆ ಅದರ ಪರಿಣಾಮ ಏನು?",
  "q4":"ಜರಾಯುವಿನಲ್ಲಿ pO₂ = {p} kPa. ಅಲ್ಲಿ ಭ್ರೂಣ ಹಿಮೋಗ್ಲೋಬಿನ್ {f} %, ತಾಯಿಯದು {a} % ಸಂತೃಪ್ತ. ಆಕ್ಸಿಜನ್ ಯಾವ ಕಡೆ ಹೋಗುತ್ತದೆ, ಏಕೆ?",
  "q5":"ರಕ್ತ ಶ್ವಾಸಕೋಶದಲ್ಲಿ {a} %, ಒಂದು ಸ್ನಾಯುವಿನಲ್ಲಿ {b} % ಸಂತೃಪ್ತ. ಒಯ್ದ ಆಕ್ಸಿಜನ್‌ನ ಎಷ್ಟು ಶೇಕಡಾ ಬಿಡುಗಡೆಯಾಯಿತು?",
  "q6":"ಮಯೋಗ್ಲೋಬಿನ್ P₅₀ = 0.37 kPa. pO₂ = {p} kPa ನಲ್ಲಿ ಅದು ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ ಸಂತೃಪ್ತವೇ, ಅದು ಆಕ್ಸಿಜನ್ ಯಾವಾಗ ಬಿಡುತ್ತದೆ ಎಂದು ಇದು ಏನು ಹೇಳುತ್ತದೆ?",
  "s.read":"ಪ್ರತಿ pO₂ ನಲ್ಲಿ ವಕ್ರದಿಂದ % ಸಂತೃಪ್ತತೆ ಓದಿ","s.diff":"ಬಿಡುಗಡೆ = ಶ್ವಾಸಕೋಶ ಸಂತೃಪ್ತತೆ − ಅಂಗಾಂಶ ಸಂತೃಪ್ತತೆ","s.bohr":"ಹೆಚ್ಚು CO₂ → ಕಡಿಮೆ pH → ಕಡಿಮೆ ಆಕರ್ಷಣೆ","s.fet":"ಅದೇ pO₂ ನಲ್ಲಿ ಹೆಚ್ಚು ಆಕರ್ಷಣೆ",
  "a.right":"ವಕ್ರ ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ; ಹೆಚ್ಚು O₂ ಬಿಡುಗಡೆ","a.left":"ವಕ್ರ ಎಡಕ್ಕೆ ಸರಿಯುತ್ತದೆ; O₂ ಸುಲಭವಾಗಿ ತುಂಬುತ್ತದೆ","a.fet":"ತಾಯಿಯಿಂದ ಭ್ರೂಣಕ್ಕೆ","a.more":"ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಂತೃಪ್ತ: ಬಹಳ ಕಡಿಮೆ pO₂ ನಲ್ಲಿ ಮಾತ್ರ O₂ ಬಿಡುತ್ತದೆ",
  "c.sat":"% ಸಂತೃಪ್ತತೆ","c.po2":"pO₂ / kPa","c.lungs":"ಶ್ವಾಸಕೋಶ","c.tissue":"ಅಂಗಾಂಶ","c.normal":"ಸಾಮಾನ್ಯ CO₂","c.rbc":"ಕೆಂಪು ರಕ್ತಕಣ",
  "c.s":"ಹೆಚ್ಚು pO₂ → ತುಂಬುವುದು · ಕಡಿಮೆ pO₂ + CO₂ → ಬಿಡುವುದು"
 }
};
TB.topic({
id:ID, subj:'bio', ord:66.5, short:"S · CO₂ ↑ → P₅₀ ↑",
hint:[],
route:[{re:'myoglobin|of the llama|llama haemoglobin|high-altitude haemoglobin|bohr (shift|effect)|fetal h|foetal h|p50|p₅₀|oxygen saturation|% saturation|hemoglobina|mioglobina|efecto bohr|saturaci[oó]n de ox', s:24},{kw:'hbx', s:24}],
formula:'S = pO₂ⁿ ÷ (pO₂ⁿ + P₅₀ⁿ) · ΔS = S₁ − S₂ · CO₂ ↑ → P₅₀ ↑',
params:{ cv:{l:'p.cv',choice:CV}, pL:{l:'p.pL',u:'kPa',min:3,max:14,step:0.1,kind:'pressure'}, pT:{l:'p.pT',u:'kPa',min:0.5,max:10,step:0.1,kind:'pressure'}, pc:{l:'p.pc',u:'kPa',min:4,max:10,step:0.1} },
examples:[
  {id:'rest',set:{cv:CV[0],pL:13,pT:5.3,pc:5.3}},
  {id:'exercise',set:{cv:CV[0],pL:13,pT:2.7,pc:8}},
  {id:'fetus',set:{cv:CV[1],pL:4,pT:2.5,pc:6}},
  {id:'altitude',set:{cv:CV[3],pL:7,pT:3,pc:5.3}},
  {id:'seal',set:{cv:CV[2],pL:13,pT:0.6,pc:5.3}}
],
calc,
vals(p,r,ex){ return [[tx('p.cv'),tx('cv.'+r.k)],[tx('v.sL'),fmt(r.sL*100,1)+' %'],[tx('v.sT'),fmt(r.sT*100,1)+' %'],[tx('v.un'),fmt(r.un*100,1)+' %'],[tx('v.o2'),fmt(r.o2U,2)+' mL'],[tx('v.P50'),fmt(r.P,2)+' kPa'],[tx('v.shift'),(r.shift>=0?'+':'')+fmt(r.shift,2)+' kPa']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], cv=tx('cv.'+r.k), pL=fmt(r.pL), pT=fmt(r.pT), sL=fmt(r.sL*100,1), sT=fmt(r.sT*100,1), un=fmt(r.un*100,1), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['rest','exercise','fetus','altitude','seal'].includes(ex.id)?S('st_'+ex.id):'')+' '+S('carrier',{cv,pL,pT}));
  out.push(S('truck'));
  const a=+(r.sL*100).toFixed(1), b=+(r.sT*100).toFixed(1), eq=Math.abs(a-b-(+(r.un*100).toFixed(1)))<0.05?'=':'≈';
  out.push(S(r.un<=0?'none':'give',{sL,sT,q:eq,un,o2:fmt(r.o2U,2)}));
  out.push(S(r.k==='myo'?'myo':Math.abs(r.shift)<=0.05?'normal':r.shift>0?'right':'left',{P:fmt(r.P,2),pc:fmt(r.pc),P0:fmt(P50[r.k],2)}));
  out.push(S('doc'));
  out.push(S(r.k==='myo'?'tryMyo':'tryCO2'));
  return out; },
talk(p,r,ex){ const o={cv:tx('cv.'+r.k),sL:fmt(r.sL*100,1),sT:fmt(r.sT*100,1),un:fmt(r.un*100,1),o2:fmt(r.o2U,2),pL:fmt(r.pL),pT:fmt(r.pT),pc:fmt(r.pc),sh:(r.shift>=0?'+':'')+fmt(r.shift,2)};
  return [tx('t1',o),tx(Math.abs(r.shift)>0.05?'t2b':'t2',o),tx('ask'),tx('x.'+ex.id),tx('safe')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, ink=THEME.ink;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  const gx=80, gy=380, gw=500, gh=320, X=v=>gx+gw*v/14, Y=s=>gy-gh*s;
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let v=0;v<=14;v+=2){ c.beginPath(); c.moveTo(X(v),gy); c.lineTo(X(v),gy-gh); c.stroke(); } for(let s=0;s<=1;s+=0.25){ c.beginPath(); c.moveTo(gx,Y(s)); c.lineTo(gx+gw,Y(s)); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  for(let v=0;v<=14;v+=2) label(c,String(v),X(v),gy+16,THEME.muted,11); [0,50,100].forEach(s=>label(c,String(s),gx-24,Y(s/100),THEME.muted,11));
  label(c,tx('c.po2'),gx+gw/2,gy+38,ink,12); label(c,tx('c.sat'),gx+50,gy-gh-14,ink,12);
  const curve=(P,n,col,lw,dash,frac)=>{ c.strokeStyle=col; c.lineWidth=lw; c.setLineDash(dash?[6,5]:[]); c.beginPath(); for(let v=0;v<=14*frac;v+=0.1){ const y=Y(sat(v,P,n)); if(v===0) c.moveTo(X(v),y); else c.lineTo(X(v),y); } c.stroke(); c.setLineDash([]); };
  const fr=done?1:clamp((t%6)/3,0.08,1);
  // reference adult curve (normal CO₂), the chosen pigment, and its Bohr-shifted version in the tissue
  if(r.k!=='adult') curve(P50.adult,2.7,THEME.muted,2,true,1);
  curve(P50[r.k],r.n,THEME.vel,3.5,false,fr);
  if(Math.abs(r.shift)>0.05) curve(r.P,r.n,THEME.force,3,false,fr);
  label(c,tx('cv.'+r.k),X(Math.min(P50[r.k]+1.5,12)),Y(sat(P50[r.k]+1.5,P50[r.k],r.n))-30,THEME.vel,12);
  if(r.k!=='adult') label(c,tx('cv.adult'),X(8),Y(sat(8,P50.adult,2.7))+26,THEME.muted,11);
  if(Math.abs(r.shift)>0.05) label(c,'pC⁠O₂ '+fmt(r.pc)+' kPa',X(Math.min(r.P+1,12)),Y(sat(r.P+1,r.P,r.n))+30,THEME.force,12);
  // points: lungs and tissue, and the unloading drop
  c.fillStyle=THEME.good; c.beginPath(); c.arc(X(r.pL),Y(r.sL),8,0,7); c.fill(); label(c,tx('c.lungs')+' '+fmt(r.sL*100,0)+' %',clamp(X(r.pL),130,520),Y(r.sL)-22,THEME.good,12);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(r.pT),Y(r.sT),8,0,7); c.fill(); label(c,tx('c.tissue')+' '+fmt(r.sT*100,0)+' %',clamp(X(r.pT)+70,140,540),Y(r.sT)+20,THEME.gold,12);
  c.strokeStyle=THEME.gold; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(r.pT),Y(r.sL)); c.lineTo(X(r.pL),Y(r.sL)); c.stroke(); c.setLineDash([]);
  if(r.un>0.02) arrow(c,X(r.pT)-14,Y(r.sL),X(r.pT)-14,Y(r.sT),THEME.force,null,3);
  // right panel: a red blood cell carrying 4 O₂ per haemoglobin, loading in the lungs and unloading in the tissue
  const ph=done?0:(t%4)/4, inLungs=ph<0.5, s=inLungs?r.sL:r.sT, nb=Math.round(4*s);
  c.fillStyle='#e53935'; c.beginPath(); c.ellipse(788,170,90,56,0,0,7); c.fill(); c.fillStyle='#b71c1c'; c.beginPath(); c.ellipse(788,170,50,28,0,0,7); c.fill();
  for(let i=0;i<4;i++){ const a=i*Math.PI/2+0.6, x=788+Math.cos(a)*70, y=170+Math.sin(a)*40; c.fillStyle=i<nb?'#4fc3f7':'rgba(255,255,255,0.25)'; c.beginPath(); c.arc(x,y,12,0,7); c.fill(); if(i<nb){ c.fillStyle='#01579b'; c.font='800 10px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('O₂',x,y); } }
  label(c,tx('c.rbc'),788,94,ink,12); label(c,(inLungs?tx('c.lungs'):tx('c.tissue'))+': '+nb+' / 4 O₂',788,256,inLungs?THEME.good:THEME.gold,13);
  label(c,'P₅₀ = '+fmt(r.P,2)+' kPa',788,300,THEME.vel,13); label(c,'↓ '+fmt(r.un*100,1)+' %  ·  '+fmt(r.o2U,2)+' mL',788,340,THEME.force,13);
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'),480,486,900);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{cv:tx('cv.'+r.k),pL:fmt(r.pL),pT:fmt(r.pT),pc:fmt(r.pc)}),steps:[tx('s.read'),fmt(r.sL*100,1)+' % − '+fmt(r.sT*100,1)+' %',tx('s.diff')],ans:fmt(r.un*100,1)+' %'};
  const s2=pick([98,95,75,60,40]);
  const q2={q:tx('q2',{s:s2}),steps:['15 × 1.34 = 20.1 mL','20.1 × '+s2+' ÷ 100'],ans:fmt(20.1*s2/100,2)+' mL'};
  const k3=pick(['up','down']);
  const q3={q:tx('q3.'+k3),steps:[tx('s.bohr'),k3==='up'?'P₅₀ ↑':'P₅₀ ↓'],ans:tx(k3==='up'?'a.right':'a.left')};
  const p4=pick([3,3.5,4,4.5]), f4=sat(p4,P50.fetal,2.7)*100, a4=sat(p4,P50.adult,2.7)*100;
  const q4={q:tx('q4',{p:p4,f:fmt(f4,0),a:fmt(a4,0)}),steps:[tx('s.fet'),fmt(f4,0)+' % > '+fmt(a4,0)+' %'],ans:tx('a.fet')};
  const [a5,b5]=pick([[98,75],[97,40],[95,60],[98,25]]);
  const q5={q:tx('q5',{a:a5,b:b5}),steps:[tx('s.diff'),'('+a5+' − '+b5+') ÷ '+a5+' × 100'],ans:fmt((a5-b5)/a5*100,1)+' %'};
  const p6=pick([0.5,1,2,4]), s6=sat(p6,0.37,1)*100;
  const q6={q:tx('q6',{p:p6}),steps:['S = '+p6+' ÷ ('+p6+' + 0.37)','= '+fmt(s6,1)+' %'],ans:fmt(s6,1)+' % · '+tx('a.more')};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const ci=CK.findIndex(k=>has(q,KW['c'+k])); if(ci>=0) setP('cv',CV[ci],tx('p.cv')+' = '+tx('cv.'+CK[ci]));
  const ps=x.byKind('pressure'), near=(n,l)=>{ let d=1e9; (l||[]).forEach(w=>{ let i=q.indexOf(w); while(i>=0){ d=Math.min(d,Math.abs(i-n.at)); i=q.indexOf(w,i+1); } }); return d; };
  ps.forEach(n=>{ const v=n.v*n.f, ds=[['pc',near(n,KW.co2)],['pL',near(n,KW.lung)],['pT',near(n,KW.tis)]].sort((a,b)=>a[1]-b[1]); if(ds[0][1]>40) return; setP(ds[0][0],v); n.kind='used'; }); },
tests:[
  ["en","resting body: haemoglobin oxygen saturation in the lungs at 13 kPa and in tissue at 5.3 kPa","rest",{"cv":"Hb A","pL":13,"pT":5.3}],
  ["en","bohr shift in exercising muscle: haemoglobin with tissue pCO2 8 kPa","exercise",{"cv":"Hb A","pc":8}],
  ["en","fetal haemoglobin at the placenta takes oxygen from the mother","fetus",{"cv":"Hb F"}],
  ["en","high-altitude haemoglobin of the llama: oxygen loading at 7 kPa in the lungs","altitude",{"cv":"🦙 Hb","pL":7}],
  ["en","myoglobin in a diving seal releases oxygen at very low pO2","seal",{"cv":"Mb"}],
  ["es","efecto Bohr en el músculo en ejercicio: hemoglobina con pCO2 de 8 kPa","exercise",{"pc":8}],
  ["es","hemoglobina fetal en la placenta","fetus",{"cv":"Hb F"}],
  ["hi","भ्रूणीय हीमोग्लोबिन अपरा पर माँ से ऑक्सीजन लेता है","fetus",{"cv":"Hb F"}],
  ["hi","मायोग्लोबिन: सील का ऑक्सीजन भंडार","seal",{"cv":"Mb"}],
  ["te","వ్యాయామ కండరంలో బోర్ విస్థాపనం, హిమోగ్లోబిన్","exercise",{"cv":"Hb A"}],
  ["te","లామా హిమోగ్లోబిన్: ఎత్తైన ప్రాంతం","altitude",{"cv":"🦙 Hb"}],
  ["ta","ஓய்வில் உடல்: ஹீமோகுளோபின் செறிவுறல், நுரையீரல் 13 kPa","rest",{"pL":13}],
  ["ta","சூல்கொடியில் கரு ஹீமோகுளோபின்","fetus",{"cv":"Hb F"}],
  ["kn","ಮುಳುಗುವ ಸೀಲ್‌ನಲ್ಲಿ ಮಯೋಗ್ಲೋಬಿನ್","seal",{"cv":"Mb"}],
  ["kn","ವ್ಯಾಯಾಮದ ಸ್ನಾಯುವಿನಲ್ಲಿ ಬೋರ್ ಸ್ಥಾನಾಂತರ, ಹಿಮೋಗ್ಲೋಬಿನ್","exercise",{"cv":"Hb A"}]
],
i18n:I18N,
kw:{
  en:{law:["haemoglobin","hemoglobin","myoglobin","bohr shift","bohr effect","oxygen saturation","fetal haemoglobin","p50","oxygen transport"],
    ex:{rest:["resting body","at rest","in the lungs"],exercise:["exercising muscle","exercise","bohr shift"],fetus:["fetal","foetal","placenta"],altitude:["llama","high-altitude haemoglobin","bar-headed"],seal:["seal","diving","whale"]},
    hbx:["myoglobin","of the llama","llama haemoglobin","high-altitude haemoglobin","bohr shift","fetal haemoglobin","foetal haemoglobin","oxygen saturation"],
    cadult:["adult haemoglobin","resting body","exercising"],cfetal:["fetal","foetal","placenta"],cmyo:["myoglobin"],cllama:["llama","bar-headed"],co2:["co2","co₂","carbon dioxide"],lung:["lung"],tis:["tissue","muscle"]},
  es:{law:["hemoglobina","mioglobina","efecto bohr","saturación de oxígeno","hemoglobina fetal","transporte de oxígeno"],
    ex:{rest:["en reposo","cuerpo en reposo"],exercise:["ejercicio","efecto bohr"],fetus:["fetal","placenta"],altitude:["llama andina","gran altura"],seal:["foca","buceador","ballena"]},
    hbx:["mioglobina","curva de disociación","efecto bohr","hemoglobina fetal"],
    cadult:["hemoglobina adulta","en reposo","ejercicio"],cfetal:["fetal","placenta"],cmyo:["mioglobina"],cllama:["llama"],co2:["co2","co₂"],lung:["pulmón","pulmones"],tis:["tejido","músculo"]},
  hi:{law:["हीमोग्लोबिन","मायोग्लोबिन","बोर विस्थापन","बोर प्रभाव","ऑक्सीजन संतृप्ति","भ्रूणीय हीमोग्लोबिन"],
    ex:{rest:["विश्राम में"],exercise:["व्यायाम","बोर विस्थापन"],fetus:["भ्रूणीय","अपरा"],altitude:["लामा","ऊँचाई"],seal:["सील","व्हेल","ऑक्सीजन भंडार"]},
    hbx:["मायोग्लोबिन","भ्रूणीय हीमोग्लोबिन","बोर विस्थापन","बोर प्रभाव"],
    cadult:["वयस्क हीमोग्लोबिन","विश्राम","व्यायाम"],cfetal:["भ्रूणीय","अपरा"],cmyo:["मायोग्लोबिन"],cllama:["लामा"],co2:["co2","co₂"],lung:["फेफड़"],tis:["ऊतक","पेशी"]},
  te:{law:["హిమోగ్లోబిన్","మయోగ్లోబిన్","బోర్ విస్థాపన","బోర్ ప్రభావ","ఆక్సిజన్ సంతృప్తత","పిండ హిమోగ్లోబిన్"],
    ex:{rest:["విశ్రాంతి"],exercise:["వ్యాయామ","బోర్ విస్థాపన"],fetus:["పిండ","జరాయువు"],altitude:["లామా","ఎత్తైన ప్రాంత"],seal:["సీల్","మునిగే","తిమింగల"]},
    hbx:["మయోగ్లోబిన్","లామా హిమోగ్లోబిన్","పిండ హిమోగ్లోబిన్","బోర్ విస్థాపన","బోర్ ప్రభావ"],
    cadult:["వయోజన హిమోగ్లోబిన్","విశ్రాంతి","వ్యాయామ"],cfetal:["పిండ","జరాయువు"],cmyo:["మయోగ్లోబిన్"],cllama:["లామా"],co2:["co2","co₂"],lung:["ఊపిరితిత్తు"],tis:["కణజాల","కండర"]},
  ta:{law:["ஹீமோகுளோபின்","மையோகுளோபின்","போர் பெயர்ச்சி","போர் விளைவு","ஆக்சிஜன் செறிவுறல்","கரு ஹீமோகுளோபின்"],
    ex:{rest:["ஓய்வில் உடல்","ஓய்வில்"],exercise:["உடற்பயிற்சி","போர் பெயர்ச்சி"],fetus:["கரு","சூல்கொடி"],altitude:["லாமா","உயரமான"],seal:["சீல்","மூழ்கும்","திமிங்கில"]},
    hbx:["மையோகுளோபின்","ஹீமோகுளோபின் செறிவுறல்","கரு ஹீமோகுளோபின்","போர் பெயர்ச்சி","போர் விளைவு"],
    cadult:["முதிர்ந்தோர் ஹீமோகுளோபின்","ஓய்வில்","உடற்பயிற்சி"],cfetal:["கரு ஹீமோ","சூல்கொடி"],cmyo:["மையோகுளோபின்"],cllama:["லாமா"],co2:["co2","co₂"],lung:["நுரையீரல்"],tis:["திசு","தசை"]},
  kn:{law:["ಹಿಮೋಗ್ಲೋಬಿನ್","ಮಯೋಗ್ಲೋಬಿನ್","ಬೋರ್ ಸ್ಥಾನಾಂತರ","ಬೋರ್ ಪರಿಣಾಮ","ಆಕ್ಸಿಜನ್ ಸಂತೃಪ್ತತೆ","ಭ್ರೂಣ ಹಿಮೋಗ್ಲೋಬಿನ್"],
    ex:{rest:["ವಿಶ್ರಾಂತಿ"],exercise:["ವ್ಯಾಯಾಮ","ಬೋರ್ ಸ್ಥಾನಾಂತರ"],fetus:["ಭ್ರೂಣ","ಜರಾಯು"],altitude:["ಲಾಮಾ","ಎತ್ತರ ಪ್ರದೇಶ"],seal:["ಸೀಲ್","ಮುಳುಗುವ","ತಿಮಿಂಗಿಲ"]},
    hbx:["ಮಯೋಗ್ಲೋಬಿನ್","ಭ್ರೂಣ ಹಿಮೋಗ್ಲೋಬಿನ್","ಬೋರ್ ಸ್ಥಾನಾಂತರ","ಬೋರ್ ಪರಿಣಾಮ"],
    cadult:["ವಯಸ್ಕ ಹಿಮೋಗ್ಲೋಬಿನ್","ವಿಶ್ರಾಂತಿ","ವ್ಯಾಯಾಮ"],cfetal:["ಭ್ರೂಣ","ಜರಾಯು"],cmyo:["ಮಯೋಗ್ಲೋಬಿನ್"],cllama:["ಲಾಮಾ"],co2:["co2","co₂"],lung:["ಶ್ವಾಸಕೋಶ"],tis:["ಅಂಗಾಂಶ","ಸ್ನಾಯು"]}
}
});
})(window.TB);
