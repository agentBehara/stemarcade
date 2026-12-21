// Ohm's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='ohm', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
TB.topic({
id:ID, subj:'phy', ord:3, short:"V = IR",
hint:["volt","ohm","amp"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
formula:'I = V ÷ R',
params:{ V:{l:'p.V',u:'V',min:0.5,max:240,step:0.5,kind:'volt'}, R:{l:'p.R',u:'Ω',min:1,max:2000,step:1,kind:'ohm'} },
examples:[
  {id:'torch',set:{V:3,R:6},obj:'bulb'},
  {id:'led',set:{V:9,R:450},obj:'resistor'},
  {id:'kettle',set:{V:230,R:26},obj:'kettle'},
  {id:'charger',set:{V:5,R:2.5},obj:'phone'}
],
calc(p){ const I=p.V/p.R; return {I,P:p.V*I}; },
vals(p,r){ return [[tx('v.V'),fmt(p.V)+' V'],[tx('v.R'),fmt(p.R)+' Ω'],[tx('v.I'),r.I<0.1?fmt(r.I*1000)+' mA':fmt(r.I)+' A'],[tx('v.P'),r.P<1?fmt(r.P*1000)+' mW':fmt(r.P)+' W'],[tx('v.Q'),fmt(r.I*60)+' C']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const V=fmt(p.V), R=fmt(p.R), I=r.I<0.1?fmt(r.I*1000)+' mA':fmt(r.I)+' A', P=r.P<1?fmt(r.P*1000)+' mW':fmt(r.P)+' W', out=[], S=(k,v)=>tx('sw.'+k,v), v={V,R,I,P};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(['torch','led','kettle','charger'].includes(ex.id)) out.push(S(ex.id,v));
  out.push(S('idea'));
  out.push(S(r.I<0.1?'curmA':'curA',v));
  out.push(S(r.P<1?'powmW':'powW',v)+(ex.id==='led'||ex.id==='kettle'?' '+S(ex.id+'2'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [`I = V ÷ R = ${fmt(p.V)} ÷ ${fmt(p.R)} = ${r.I<0.1?fmt(r.I*1000)+' mA':fmt(r.I)+' A'}.`,tx('t2'),tx('t3',{P:r.P<1?fmt(r.P*1000)+' mW':fmt(r.P)+' W'}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky,THEME.sky);
  const L=150,T0=110,Rr=W-150,B=H-110;
  c.strokeStyle=THEME.ink; c.lineWidth=6; c.lineJoin='round'; rr(c,L,T0,Rr-L,B-T0,24); c.stroke();
  // battery on left
  c.fillStyle=THEME.sky; c.fillRect(L-30,H/2-50,60,100); c.fillStyle=THEME.ink; c.fillRect(L-34,H/2-14,68,6); c.fillRect(L-20,H/2+8,40,6);
  label(c,fmt(p.V)+' V',L-80,H/2,THEME.gold,20);
  // component on right
  const cx=Rr, cy=H/2; c.fillStyle=THEME.sky; c.fillRect(cx-30,cy-70,60,140);
  const glow=clamp(Math.log10(r.P+1)/3.4,0.05,1);
  if(ex.obj==='bulb'||ex.obj==='kettle'){ const g=c.createRadialGradient(cx,cy,4,cx,cy,90*glow+20); g.addColorStop(0,ex.obj==='kettle'?'rgba(255,120,60,0.95)':'rgba(255,230,120,0.95)'); g.addColorStop(1,'rgba(255,200,80,0)'); c.fillStyle=g; c.beginPath(); c.arc(cx,cy,90*glow+20,0,7); c.fill(); }
  if(ex.obj==='bulb'){ c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.arc(cx,cy-8,30,0,7); c.stroke(); c.fillRect(cx-14,cy+20,28,18); }
  else if(ex.obj==='kettle'){ c.fillStyle='#d9dde6'; rr(c,cx-36,cy-34,72,72,14); c.fill(); c.strokeStyle='#ff7a3c'; c.lineWidth=4; c.beginPath(); for(let i=0;i<5;i++){ c.lineTo(cx-24+i*12,cy+(i%2?16:24)); } c.stroke(); }
  else if(ex.obj==='phone'){ c.fillStyle='#222'; rr(c,cx-24,cy-44,48,88,8); c.fill(); c.fillStyle='#3ddc97'; c.fillRect(cx-14,cy-30,28*clamp(((t*0.2)%1),0.1,1),10); }
  else { c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); c.moveTo(cx,cy-60); for(let i=0;i<7;i++) c.lineTo(cx+(i%2?14:-14),cy-45+i*12); c.lineTo(cx,cy+40); c.stroke(); c.fillStyle='rgba(255,60,60,'+(0.4+0.6*glow)+')'; c.beginPath(); c.arc(cx,cy+56,10,0,7); c.fill(); }
  label(c,fmt(p.R)+' Ω',cx+82,cy,THEME.ink,20);
  // moving charges (conventional current clockwise from + terminal at top)
  const per=2*((Rr-L)+(B-T0)), speed=clamp(30+60*Math.log10(1+r.I*100),20,420), n=26;
  c.fillStyle=THEME.vel;
  for(let k=0;k<n;k++){ let s=((t*speed)+k*per/n)%per, x,y; const w=Rr-L,h=B-T0;
    if(s<w){x=L+s;y=T0;} else if(s<w+h){x=Rr;y=T0+s-w;} else if(s<2*w+h){x=Rr-(s-w-h);y=B;} else {x=L;y=B-(s-2*w-h);}
    if(Math.abs(x-cx)<32&&Math.abs(y-cy)<72) continue; if(Math.abs(x-L)<34&&Math.abs(y-H/2)<52) continue;
    c.beginPath(); c.arc(x,y,6,0,7); c.fill(); }
  arrow(c,W/2-60,T0-34,W/2+60,T0-34,THEME.vel,tx('c.cur',{I:r.I<0.1?fmt(r.I*1000)+' mA':fmt(r.I)+' A'}),4);
  readout(c,[`V = ${fmt(p.V)} V`,`R = ${fmt(p.R)} Ω`,`I = ${r.I<0.1?fmt(r.I*1000)+' mA':fmt(r.I)+' A'}`,`P = ${r.P<1?fmt(r.P*1000)+' mW':fmt(r.P)+' W'}`],W/2-80,H/2-56);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{V:fmt(p.V),R:fmt(p.R)}),steps:['I = V ÷ R',`I = ${fmt(p.V)} ÷ ${fmt(p.R)} = ${fmt(r.I,3)} A`,`P = V × I = ${fmt(p.V)} × ${fmt(r.I,3)}`],ans:`I = ${fmt(r.I,3)} A, P = ${fmt(r.P)} W`};
  const V2=pick([6,9,12]), I2=pick([0.5,1,1.5,2]);
  const q2={q:tx('q2',{V:V2,I:I2}),steps:['R = V ÷ I',`R = ${V2} ÷ ${I2}`],ans:`R = ${fmt(V2/I2)} Ω`};
  const R3=pick([100,220,330,470]), I3=pick([0.01,0.02,0.03]);
  const q3={q:tx('q3',{mA:I3*1000,R:R3}),steps:[`${I3*1000} mA = ${I3} A`,'V = I × R',`V = ${I3} × ${R3}`],ans:`V = ${fmt(I3*R3)} V`};
  const V4=pick([3,9,12]), Vled=2, I4=0.02;
  const q4={q:tx('q4',{V:V4}),steps:[tx('s4a',{V:V4,d:V4-2}),'R = V ÷ I',`R = ${V4-2} ÷ 0.02`],ans:`R = ${fmt((V4-Vled)/I4)} Ω`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const p=x.p, Vs=x.byKind('volt'), Rs=x.byKind('ohm'), Is=x.byKind('amp'); if(Vs[0]) setP('V',Vs[0].v*Vs[0].f);
  if(Rs[0]) setP('R',Rs[0].v*Rs[0].f); else if(Is[0]&&p.V) setP('R',p.V/(Is[0].v*Is[0].f),'R = V ÷ I = '+fmt(p.V/(Is[0].v*Is[0].f))+' Ω'); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","9 V battery with a 450 Ω resistor","led",{"V":9,"R":450}],
  ["en","kettle on 230 V with 26 ohms","kettle",{"V":230,"R":26}],
  ["en","torch with 3 V and a 6 ohm bulb","torch",{"V":3,"R":6}],
  ["en","phone charger 5 V with 2.5 ohm","charger",{"V":5,"R":2.5}],
  ["es","batería de 9 V con una resistencia de 450 Ω","led",{"V":9,"R":450}],
  ["hi","9 V बैटरी के साथ 450 Ω प्रतिरोधक","led",{"V":9,"R":450}],
  ["hi","२३० V पर केतली, 26 ओम","kettle",{"V":230,"R":26}],
  ["te","450 Ω నిరోధకంతో 9 V బ్యాటరీ","led",{"V":9,"R":450}],
  ["ta","9 V மின்கலத்துடன் 450 Ω மின்தடையாக்கி","led",{"V":9,"R":450}],
  ["kn","9 V ಬ್ಯಾಟರಿಗೆ 450 Ω ರೋಧಕ","led",{"V":9,"R":450}]
],
// every string, by language; keys are written without the "ohm." prefix
i18n:{
 en:{
  "sw.torch":"A torch uses {V} V (volts: how hard the cells push the electricity) on a bulb with {R} Ω of resistance (ohms: how much it holds the flow back).","sw.led":"A {V} V battery (volts: how hard it pushes the electricity) lights an LED through a {R} Ω resistor (ohms: how much it holds the flow back).","sw.kettle":"A kettle on {V} V mains (volts: how hard the electricity is pushed) has a heater of {R} Ω (ohms: how much it holds the flow back).","sw.charger":"A charger gives {V} V (volts: how hard it pushes the electricity) to a phone that acts like {R} Ω (ohms: how much it holds the flow back).","sw.idea":"<b>Current</b> is how much electricity flows. A bigger push (voltage) gives more current; more <b>resistance</b> gives less. Current = voltage ÷ resistance.","sw.curmA":"{V} ÷ {R} = <b>{I}</b> (mA, milliamperes: thousandths of an ampere).","sw.curA":"{V} ÷ {R} = <b>{I}</b> (A, amperes).","sw.powmW":"Power, how fast energy turns into light or heat, is voltage × current = <b>{P}</b> (mW, milliwatts: thousandths of a watt).","sw.powW":"Power, how fast energy turns into light or heat, is voltage × current = <b>{P}</b> (W, watts).","sw.led2":"The resistor keeps the current small so the LED is not damaged.","sw.kettle2":"Mains electricity is dangerous: never open a kettle or touch its wires.","sw.try":"Try it: double the voltage slider and watch the current \"I =\" double.",
  "name":"Ohm's Law",
  "fsub":"V = I·R;   power P = V·I",
  "idea":"The current through a resistor is proportional to the voltage across it, if its temperature stays the same.",
  "p.V":"voltage V","p.R":"resistance R",
  "ex.torch":"🔦 Torch","ex.led":"💡 LED with resistor","ex.kettle":"🫖 Electric kettle","ex.charger":"🔌 Phone charging",
  "v.V":"voltage V","v.R":"resistance R","v.I":"current I","v.P":"power P = V·I","v.Q":"charge per minute",
  "t2":"Double the voltage and the current doubles; double the resistance and it halves.",
  "t3":"Power = V × I = {P}: that is how fast electrical energy turns into light or heat.",
  "t4.led":"The resistor limits the current to about 20 mA so the LED is not damaged.","t4.kettle":"A low resistance on 230 V draws a big current: about 2 kW of heating.",
  "t4.charger":"USB gives 5 V; the charger and phone decide how much current flows.","t4.torch":"Two 1.5 V cells in series give 3 V for the torch bulb.",
  "c.cur":"current {I}",
  "q1":"On the board: {V} V across {R} Ω. Find the current and the power.",
  "q2":"A {V} V battery drives {I} A through a heater coil. What is its resistance?",
  "q3":"{mA} mA flows through a {R} Ω resistor. What is the voltage across it?",
  "q4":"An LED needs 2 V and 20 mA. What resistor do you put in series with it on a {V} V supply?",
  "s4a":"The resistor takes the rest: {V} − 2 = {d} V"
 },
 es:{
  "sw.torch":"Una linterna usa {V} V (voltios: cuánto empujan las pilas la electricidad) en una bombilla con {R} Ω de resistencia (ohmios: cuánto frena el paso).","sw.led":"Una batería de {V} V (voltios: cuánto empuja la electricidad) enciende un LED a través de un resistor de {R} Ω (ohmios: cuánto frena el paso).","sw.kettle":"Un hervidor conectado a la red de {V} V (voltios: cuánto se empuja la electricidad) tiene un calentador de {R} Ω (ohmios: cuánto frena el paso).","sw.charger":"Un cargador da {V} V (voltios: cuánto empuja la electricidad) a un celular que se comporta como {R} Ω (ohmios: cuánto frena el paso).","sw.idea":"La <b>corriente</b> es cuánta electricidad pasa. Un empuje mayor (voltaje) da más corriente; más <b>resistencia</b> da menos. Corriente = voltaje ÷ resistencia.","sw.curmA":"{V} ÷ {R} = <b>{I}</b> (mA, miliamperios: milésimas de amperio).","sw.curA":"{V} ÷ {R} = <b>{I}</b> (A, amperios).","sw.powmW":"La potencia, lo rápido que la energía se convierte en luz o calor, es voltaje × corriente = <b>{P}</b> (mW, milivatios: milésimas de vatio).","sw.powW":"La potencia, lo rápido que la energía se convierte en luz o calor, es voltaje × corriente = <b>{P}</b> (W, vatios).","sw.led2":"El resistor mantiene pequeña la corriente para que el LED no se dañe.","sw.kettle2":"La electricidad de la red es peligrosa: nunca abras un hervidor ni toques sus cables.","sw.try":"Pruébalo: duplica el control del voltaje y mira cómo la corriente \"I =\" se duplica.",
  "name":"Ley de Ohm",
  "fsub":"V = I·R;   potencia P = V·I",
  "idea":"La corriente en un resistor es proporcional al voltaje entre sus extremos, si su temperatura no cambia.",
  "p.V":"voltaje V","p.R":"resistencia R",
  "ex.torch":"🔦 Linterna","ex.led":"💡 LED con resistor","ex.kettle":"🫖 Hervidor eléctrico","ex.charger":"🔌 Carga del celular",
  "v.V":"voltaje V","v.R":"resistencia R","v.I":"corriente I","v.P":"potencia P = V·I","v.Q":"carga por minuto",
  "t2":"Si duplicas el voltaje, la corriente se duplica; si duplicas la resistencia, se reduce a la mitad.",
  "t3":"Potencia = V × I = {P}: así de rápido la energía eléctrica se convierte en luz o calor.",
  "t4.led":"El resistor limita la corriente a unos 20 mA para que el LED no se dañe.","t4.kettle":"Una resistencia baja con 230 V hace pasar una corriente grande: unos 2 kW de calor.",
  "t4.charger":"El USB da 5 V; el cargador y el celular deciden cuánta corriente pasa.","t4.torch":"Dos pilas de 1.5 V en serie dan 3 V al foco de la linterna.",
  "c.cur":"corriente {I}",
  "q1":"En la pizarra: {V} V aplicados a {R} Ω. Halla la corriente y la potencia.",
  "q2":"Una batería de {V} V hace pasar {I} A por la resistencia de un calentador. ¿Cuál es su resistencia?",
  "q3":"Por un resistor de {R} Ω pasan {mA} mA. ¿Cuál es el voltaje entre sus extremos?",
  "q4":"Un LED necesita 2 V y 20 mA. ¿Qué resistor pones en serie con él en una fuente de {V} V?",
  "s4a":"El resistor toma el resto: {V} − 2 = {d} V"
 },
 hi:{
  "sw.torch":"एक टॉर्च {R} Ω प्रतिरोध (ओम: वह बहाव को कितना रोकता है) वाले बल्ब पर {V} V (वोल्ट: सेल बिजली को कितनी ज़ोर से धकेलते हैं) लगाती है।","sw.led":"{V} V की बैटरी (वोल्ट: वह बिजली को कितनी ज़ोर से धकेलती है) {R} Ω के प्रतिरोधक (ओम: वह बहाव को कितना रोकता है) से होकर एक LED जलाती है।","sw.kettle":"{V} V मेन बिजली (वोल्ट: बिजली को कितनी ज़ोर से धकेला जाता है) पर चलने वाली केतली का हीटर {R} Ω (ओम: वह बहाव को कितना रोकता है) का है।","sw.charger":"एक चार्जर फ़ोन को {V} V (वोल्ट: वह बिजली को कितनी ज़ोर से धकेलता है) देता है, और फ़ोन {R} Ω (ओम: वह बहाव को कितना रोकता है) जैसा काम करता है।","sw.idea":"<b>धारा</b> बताती है कि कितनी बिजली बहती है। बड़ा धक्का (विभवांतर) ज़्यादा धारा देता है; ज़्यादा <b>प्रतिरोध</b> कम धारा देता है। धारा = विभवांतर ÷ प्रतिरोध।","sw.curmA":"{V} ÷ {R} = <b>{I}</b> (mA, मिलीएम्पियर: एम्पियर का हज़ारवाँ भाग)।","sw.curA":"{V} ÷ {R} = <b>{I}</b> (A, एम्पियर)।","sw.powmW":"शक्ति, यानी ऊर्जा कितनी तेज़ी से प्रकाश या ऊष्मा में बदलती है, = विभवांतर × धारा = <b>{P}</b> (mW, मिलीवाट: वाट का हज़ारवाँ भाग)।","sw.powW":"शक्ति, यानी ऊर्जा कितनी तेज़ी से प्रकाश या ऊष्मा में बदलती है, = विभवांतर × धारा = <b>{P}</b> (W, वाट)।","sw.led2":"प्रतिरोधक धारा को छोटा रखता है ताकि LED खराब न हो।","sw.kettle2":"मेन बिजली खतरनाक है: केतली को कभी मत खोलिए और उसके तारों को मत छुइए।","sw.try":"करके देखिए: विभवांतर का स्लाइडर दोगुना कीजिए और धारा \"I =\" को दोगुना होते देखिए।",
  "name":"ओम का नियम",
  "fsub":"V = I·R;   शक्ति P = V·I",
  "idea":"यदि ताप समान रहे, तो किसी प्रतिरोधक में विद्युत धारा उसके सिरों के विभवांतर के समानुपाती होती है।",
  "p.V":"विभवांतर V","p.R":"प्रतिरोध R",
  "ex.torch":"🔦 टॉर्च","ex.led":"💡 प्रतिरोधक के साथ LED","ex.kettle":"🫖 बिजली की केतली","ex.charger":"🔌 फ़ोन चार्जिंग",
  "v.V":"विभवांतर V","v.R":"प्रतिरोध R","v.I":"विद्युत धारा I","v.P":"शक्ति P = V·I","v.Q":"प्रति मिनट आवेश",
  "t2":"विभवांतर दोगुना करने पर धारा दोगुनी होती है; प्रतिरोध दोगुना करने पर धारा आधी हो जाती है।",
  "t3":"शक्ति = V × I = {P}: इसी दर से विद्युत ऊर्जा प्रकाश या ऊष्मा में बदलती है।",
  "t4.led":"प्रतिरोधक धारा को लगभग 20 mA तक सीमित रखता है ताकि LED खराब न हो।","t4.kettle":"230 V पर कम प्रतिरोध बड़ी धारा खींचता है: लगभग 2 kW ऊष्मा।","t4.charger":"USB 5 V देता है; चार्जर और फ़ोन तय करते हैं कि कितनी धारा बहेगी।",
  "t4.torch":"श्रेणी में जुड़े 1.5 V के दो सेल टॉर्च के बल्ब को 3 V देते हैं।",
  "c.cur":"धारा {I}",
  "q1":"बोर्ड पर: {R} Ω के सिरों पर {V} V। धारा और शक्ति ज्ञात कीजिए।",
  "q2":"{V} V की बैटरी हीटर की कुंडली में {I} A धारा भेजती है। इसका प्रतिरोध कितना है?",
  "q3":"{R} Ω के प्रतिरोधक से {mA} mA धारा बहती है। इसके सिरों पर विभवांतर कितना है?",
  "q4":"एक LED को 2 V और 20 mA चाहिए। {V} V की आपूर्ति पर इसके साथ श्रेणी में कौन-सा प्रतिरोधक लगाएँगे?",
  "s4a":"बाकी विभवांतर प्रतिरोधक लेता है: {V} − 2 = {d} V"
 },
 te:{
  "sw.torch":"ఒక టార్చి {R} Ω నిరోధం (ఓమ్‌లు: అది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది) ఉన్న బల్బుపై {V} V (వోల్టులు: సెల్స్ విద్యుత్తును ఎంత గట్టిగా నెడతాయి) వాడుతుంది.","sw.led":"{V} V బ్యాటరీ (వోల్టులు: అది విద్యుత్తును ఎంత గట్టిగా నెడుతుంది) {R} Ω నిరోధకం (ఓమ్‌లు: అది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది) ద్వారా ఒక LED ని వెలిగిస్తుంది.","sw.kettle":"{V} V మెయిన్ విద్యుత్ (వోల్టులు: విద్యుత్తును ఎంత గట్టిగా నెడతారు) పై పనిచేసే కెటిల్ హీటర్ {R} Ω (ఓమ్‌లు: అది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది).","sw.charger":"ఒక ఛార్జర్ ఫోన్‌కు {V} V (వోల్టులు: అది విద్యుత్తును ఎంత గట్టిగా నెడుతుంది) ఇస్తుంది, ఫోన్ {R} Ω (ఓమ్‌లు: అది ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది) లాగా పనిచేస్తుంది.","sw.idea":"<b>విద్యుత్ ప్రవాహం</b> అంటే ఎంత విద్యుత్ ప్రవహిస్తుంది. పెద్ద తోపు (పొటెన్షియల్ భేదం) ఎక్కువ ప్రవాహం ఇస్తుంది; ఎక్కువ <b>నిరోధం</b> తక్కువ ఇస్తుంది. ప్రవాహం = పొటెన్షియల్ భేదం ÷ నిరోధం.","sw.curmA":"{V} ÷ {R} = <b>{I}</b> (mA, మిల్లీఆంపియర్లు: ఆంపియర్‌లో వెయ్యో వంతు).","sw.curA":"{V} ÷ {R} = <b>{I}</b> (A, ఆంపియర్లు).","sw.powmW":"సామర్థ్యం, అంటే శక్తి ఎంత వేగంగా కాంతిగా లేదా వేడిగా మారుతుంది, = పొటెన్షియల్ భేదం × ప్రవాహం = <b>{P}</b> (mW, మిల్లీవాట్లు: వాట్‌లో వెయ్యో వంతు).","sw.powW":"సామర్థ్యం, అంటే శక్తి ఎంత వేగంగా కాంతిగా లేదా వేడిగా మారుతుంది, = పొటెన్షియల్ భేదం × ప్రవాహం = <b>{P}</b> (W, వాట్లు).","sw.led2":"నిరోధకం ప్రవాహాన్ని చిన్నగా ఉంచుతుంది, కాబట్టి LED పాడవదు.","sw.kettle2":"మెయిన్ విద్యుత్ ప్రమాదకరం: కెటిల్‌ను ఎప్పుడూ తెరవకండి, దాని తీగలను తాకకండి.","sw.try":"ప్రయత్నించండి: పొటెన్షియల్ భేదం స్లైడర్‌ను రెట్టింపు చేసి ప్రవాహం \"I =\" రెట్టింపు కావడం చూడండి.",
  "name":"ఓమ్ నియమం",
  "fsub":"V = I·R;   సామర్థ్యం P = V·I",
  "idea":"ఉష్ణోగ్రత మారకపోతే, నిరోధకం గుండా వెళ్ళే విద్యుత్ ప్రవాహం దాని చివరల మధ్య పొటెన్షియల్ భేదానికి అనులోమానుపాతంలో ఉంటుంది.",
  "p.V":"పొటెన్షియల్ భేదం V","p.R":"నిరోధం R",
  "ex.torch":"🔦 టార్చి","ex.led":"💡 నిరోధకంతో LED","ex.kettle":"🫖 విద్యుత్ కెటిల్","ex.charger":"🔌 ఫోన్ ఛార్జింగ్",
  "v.V":"పొటెన్షియల్ భేదం V","v.R":"నిరోధం R","v.I":"విద్యుత్ ప్రవాహం I","v.P":"సామర్థ్యం P = V·I","v.Q":"నిమిషానికి ఆవేశం",
  "t2":"పొటెన్షియల్ భేదాన్ని రెట్టింపు చేస్తే ప్రవాహం రెట్టింపవుతుంది; నిరోధాన్ని రెట్టింపు చేస్తే ప్రవాహం సగమవుతుంది.",
  "t3":"సామర్థ్యం = V × I = {P}: విద్యుత్ శక్తి కాంతిగా లేదా ఉష్ణంగా మారే రేటు ఇదే.",
  "t4.led":"LED పాడవకుండా నిరోధకం ప్రవాహాన్ని దాదాపు 20 mA కు పరిమితం చేస్తుంది.","t4.kettle":"230 V పై తక్కువ నిరోధం ఎక్కువ ప్రవాహాన్ని తీసుకుంటుంది: దాదాపు 2 kW ఉష్ణం.",
  "t4.charger":"USB 5 V ఇస్తుంది; ఎంత ప్రవాహం వెళ్ళాలో ఛార్జర్, ఫోన్ నిర్ణయిస్తాయి.","t4.torch":"శ్రేణిలో కలిపిన రెండు 1.5 V ఘటాలు టార్చి బల్బుకు 3 V ఇస్తాయి.",
  "c.cur":"ప్రవాహం {I}",
  "q1":"బోర్డుపై: {R} Ω చివరల మధ్య {V} V. ప్రవాహం, సామర్థ్యం కనుగొనండి.",
  "q2":"{V} V బ్యాటరీ హీటర్ తీగచుట్ట గుండా {I} A ప్రవాహాన్ని పంపుతుంది. దాని నిరోధం ఎంత?",
  "q3":"{R} Ω నిరోధకం గుండా {mA} mA ప్రవహిస్తోంది. దాని చివరల మధ్య పొటెన్షియల్ భేదం ఎంత?",
  "q4":"ఒక LED కి 2 V, 20 mA కావాలి. {V} V సరఫరాపై దానితో శ్రేణిలో ఏ నిరోధకాన్ని కలపాలి?",
  "s4a":"మిగిలినది నిరోధకం తీసుకుంటుంది: {V} − 2 = {d} V"
 },
 ta:{
  "sw.torch":"ஒரு டார்ச் {R} Ω மின்தடை (ஓம்: அது ஓட்டத்தை எவ்வளவு தடுக்கிறது) உள்ள விளக்கில் {V} V (வோல்ட்: மின்கலங்கள் மின்சாரத்தை எவ்வளவு வலுவாகத் தள்ளுகின்றன) பயன்படுத்துகிறது.","sw.led":"{V} V மின்கலம் (வோல்ட்: அது மின்சாரத்தை எவ்வளவு வலுவாகத் தள்ளுகிறது) {R} Ω மின்தடையாக்கி (ஓம்: அது ஓட்டத்தை எவ்வளவு தடுக்கிறது) வழியாக ஒரு LED ஐ எரிய வைக்கிறது.","sw.kettle":"{V} V வீட்டு மின்சாரத்தில் (வோல்ட்: மின்சாரம் எவ்வளவு வலுவாகத் தள்ளப்படுகிறது) இயங்கும் கெட்டிலின் வெப்பமூட்டி {R} Ω (ஓம்: அது ஓட்டத்தை எவ்வளவு தடுக்கிறது).","sw.charger":"ஒரு மின்னேற்றி கைப்பேசிக்கு {V} V (வோல்ட்: அது மின்சாரத்தை எவ்வளவு வலுவாகத் தள்ளுகிறது) தருகிறது, கைப்பேசி {R} Ω (ஓம்: அது ஓட்டத்தை எவ்வளவு தடுக்கிறது) போலச் செயல்படுகிறது.","sw.idea":"<b>மின்னோட்டம்</b> என்பது எவ்வளவு மின்சாரம் பாய்கிறது என்பது. பெரிய தள்ளல் (மின்னழுத்தம்) அதிக மின்னோட்டம் தருகிறது; அதிக <b>மின்தடை</b> குறைவாகத் தருகிறது. மின்னோட்டம் = மின்னழுத்தம் ÷ மின்தடை.","sw.curmA":"{V} ÷ {R} = <b>{I}</b> (mA, மில்லிஆம்பியர்: ஆம்பியரில் ஆயிரத்தில் ஒரு பங்கு).","sw.curA":"{V} ÷ {R} = <b>{I}</b> (A, ஆம்பியர்).","sw.powmW":"திறன், அதாவது ஆற்றல் எவ்வளவு வேகமாக ஒளியாக அல்லது வெப்பமாக மாறுகிறது, = மின்னழுத்தம் × மின்னோட்டம் = <b>{P}</b> (mW, மில்லிவாட்: வாட்டில் ஆயிரத்தில் ஒரு பங்கு).","sw.powW":"திறன், அதாவது ஆற்றல் எவ்வளவு வேகமாக ஒளியாக அல்லது வெப்பமாக மாறுகிறது, = மின்னழுத்தம் × மின்னோட்டம் = <b>{P}</b> (W, வாட்).","sw.led2":"மின்தடையாக்கி மின்னோட்டத்தைச் சிறியதாக வைக்கிறது, எனவே LED சேதமடையாது.","sw.kettle2":"வீட்டு மின்சாரம் ஆபத்தானது: கெட்டிலை ஒருபோதும் திறக்காதீர்கள், அதன் கம்பிகளைத் தொடாதீர்கள்.","sw.try":"முயன்று பாருங்கள்: மின்னழுத்த நகர்த்தியை இரு மடங்காக்கி, மின்னோட்டம் \"I =\" இரு மடங்காவதைப் பாருங்கள்.",
  "name":"ஓம் விதி",
  "fsub":"V = I·R;   திறன் P = V·I",
  "idea":"வெப்பநிலை மாறாதிருந்தால், மின்தடையாக்கி வழியே பாயும் மின்னோட்டம் அதன் முனைகளுக்கு இடையிலான மின்னழுத்தத்துக்கு நேர்விகிதத்தில் இருக்கும்.",
  "p.V":"மின்னழுத்தம் V","p.R":"மின்தடை R",
  "ex.torch":"🔦 டார்ச்","ex.led":"💡 மின்தடையாக்கியுடன் LED","ex.kettle":"🫖 மின் கெட்டில்","ex.charger":"🔌 கைப்பேசி மின்னேற்றம்",
  "v.V":"மின்னழுத்தம் V","v.R":"மின்தடை R","v.I":"மின்னோட்டம் I","v.P":"திறன் P = V·I","v.Q":"நிமிடத்துக்கு மின்னூட்டம்",
  "t2":"மின்னழுத்தத்தை இரு மடங்காக்கினால் மின்னோட்டம் இரு மடங்காகும்; மின்தடையை இரு மடங்காக்கினால் அது பாதியாகும்.",
  "t3":"திறன் = V × I = {P}: மின் ஆற்றல் ஒளியாகவோ வெப்பமாகவோ மாறும் வீதம் இதுதான்.",
  "t4.led":"LED சேதமடையாமல் இருக்க, மின்தடையாக்கி மின்னோட்டத்தைச் சுமார் 20 mA ஆகக் கட்டுப்படுத்துகிறது.","t4.kettle":"230 V இல் குறைந்த மின்தடை பெரிய மின்னோட்டத்தை எடுக்கிறது: சுமார் 2 kW வெப்பம்.",
  "t4.charger":"USB 5 V தருகிறது; எவ்வளவு மின்னோட்டம் பாயும் என்பதை மின்னேற்றியும் கைப்பேசியும் முடிவு செய்கின்றன.","t4.torch":"தொடராக இணைத்த இரண்டு 1.5 V மின்கலங்கள் டார்ச் விளக்குக்கு 3 V தருகின்றன.",
  "c.cur":"மின்னோட்டம் {I}",
  "q1":"பலகையில்: {R} Ω முனைகளுக்கு இடையே {V} V. மின்னோட்டத்தையும் திறனையும் காண்க.",
  "q2":"{V} V மின்கலம் ஒரு வெப்பச் சுருள் வழியே {I} A மின்னோட்டத்தைச் செலுத்துகிறது. அதன் மின்தடை என்ன?",
  "q3":"{R} Ω மின்தடையாக்கி வழியே {mA} mA பாய்கிறது. அதன் முனைகளுக்கு இடையிலான மின்னழுத்தம் என்ன?",
  "q4":"ஒரு LED க்கு 2 V, 20 mA தேவை. {V} V மின்வழங்கலில் அதனுடன் தொடராக எந்த மின்தடையாக்கியை இணைப்பீர்கள்?",
  "s4a":"மீதியை மின்தடையாக்கி எடுத்துக்கொள்கிறது: {V} − 2 = {d} V"
 },
 kn:{
  "sw.torch":"ಒಂದು ಟಾರ್ಚ್ {R} Ω ರೋಧ (ಓಮ್: ಅದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ಇರುವ ಬಲ್ಬಿನ ಮೇಲೆ {V} V (ವೋಲ್ಟ್: ಸೆಲ್‌ಗಳು ವಿದ್ಯುತ್ತನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತವೆ) ಬಳಸುತ್ತದೆ.","sw.led":"{V} V ಬ್ಯಾಟರಿ (ವೋಲ್ಟ್: ಅದು ವಿದ್ಯುತ್ತನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ) {R} Ω ರೋಧಕದ (ಓಮ್: ಅದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ಮೂಲಕ ಒಂದು LED ಉರಿಸುತ್ತದೆ.","sw.kettle":"{V} V ಮುಖ್ಯ ವಿದ್ಯುತ್ (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ತನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳಲಾಗುತ್ತದೆ) ಮೇಲೆ ಕೆಲಸ ಮಾಡುವ ಕೆಟಲ್‌ನ ಹೀಟರ್ {R} Ω (ಓಮ್: ಅದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ).","sw.charger":"ಒಂದು ಚಾರ್ಜರ್ ಫೋನಿಗೆ {V} V (ವೋಲ್ಟ್: ಅದು ವಿದ್ಯುತ್ತನ್ನು ಎಷ್ಟು ಬಲವಾಗಿ ತಳ್ಳುತ್ತದೆ) ನೀಡುತ್ತದೆ, ಫೋನ್ {R} Ω (ಓಮ್: ಅದು ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ರೀತಿ ವರ್ತಿಸುತ್ತದೆ.","sw.idea":"<b>ವಿದ್ಯುತ್ ಪ್ರವಾಹ</b> ಎಂದರೆ ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ. ದೊಡ್ಡ ತಳ್ಳುವಿಕೆ (ವಿಭವಾಂತರ) ಹೆಚ್ಚು ಪ್ರವಾಹ ನೀಡುತ್ತದೆ; ಹೆಚ್ಚು <b>ರೋಧ</b> ಕಡಿಮೆ ನೀಡುತ್ತದೆ. ಪ್ರವಾಹ = ವಿಭವಾಂತರ ÷ ರೋಧ.","sw.curmA":"{V} ÷ {R} = <b>{I}</b> (mA, ಮಿಲಿಆಂಪಿಯರ್: ಆಂಪಿಯರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.curA":"{V} ÷ {R} = <b>{I}</b> (A, ಆಂಪಿಯರ್).","sw.powmW":"ಸಾಮರ್ಥ್ಯ, ಅಂದರೆ ಶಕ್ತಿ ಎಷ್ಟು ವೇಗವಾಗಿ ಬೆಳಕು ಅಥವಾ ಶಾಖವಾಗಿ ಬದಲಾಗುತ್ತದೆ, = ವಿಭವಾಂತರ × ಪ್ರವಾಹ = <b>{P}</b> (mW, ಮಿಲಿವ್ಯಾಟ್: ವ್ಯಾಟ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ).","sw.powW":"ಸಾಮರ್ಥ್ಯ, ಅಂದರೆ ಶಕ್ತಿ ಎಷ್ಟು ವೇಗವಾಗಿ ಬೆಳಕು ಅಥವಾ ಶಾಖವಾಗಿ ಬದಲಾಗುತ್ತದೆ, = ವಿಭವಾಂತರ × ಪ್ರವಾಹ = <b>{P}</b> (W, ವ್ಯಾಟ್).","sw.led2":"ರೋಧಕ ಪ್ರವಾಹವನ್ನು ಚಿಕ್ಕದಾಗಿ ಇಡುತ್ತದೆ, ಆದ್ದರಿಂದ LED ಹಾಳಾಗುವುದಿಲ್ಲ.","sw.kettle2":"ಮುಖ್ಯ ವಿದ್ಯುತ್ ಅಪಾಯಕಾರಿ: ಕೆಟಲ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ, ಅದರ ತಂತಿಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ವಿಭವಾಂತರ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ ಪ್ರವಾಹ \"I =\" ಎರಡರಷ್ಟಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಓಮ್‌ನ ನಿಯಮ",
  "fsub":"V = I·R;   ಸಾಮರ್ಥ್ಯ P = V·I",
  "idea":"ತಾಪ ಬದಲಾಗದಿದ್ದರೆ, ರೋಧಕದ ಮೂಲಕ ಹರಿಯುವ ವಿದ್ಯುತ್ ಪ್ರವಾಹವು ಅದರ ತುದಿಗಳ ನಡುವಿನ ವಿಭವಾಂತರಕ್ಕೆ ನೇರ ಅನುಪಾತದಲ್ಲಿರುತ್ತದೆ.",
  "p.V":"ವಿಭವಾಂತರ V","p.R":"ರೋಧ R",
  "ex.torch":"🔦 ಟಾರ್ಚ್","ex.led":"💡 ರೋಧಕದೊಂದಿಗೆ LED","ex.kettle":"🫖 ವಿದ್ಯುತ್ ಕೆಟಲ್","ex.charger":"🔌 ಫೋನ್ ಚಾರ್ಜಿಂಗ್",
  "v.V":"ವಿಭವಾಂತರ V","v.R":"ರೋಧ R","v.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ I","v.P":"ಸಾಮರ್ಥ್ಯ P = V·I","v.Q":"ಪ್ರತಿ ನಿಮಿಷದ ಆವೇಶ",
  "t2":"ವಿಭವಾಂತರವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ಪ್ರವಾಹ ಎರಡರಷ್ಟಾಗುತ್ತದೆ; ರೋಧವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ಪ್ರವಾಹ ಅರ್ಧವಾಗುತ್ತದೆ.",
  "t3":"ಸಾಮರ್ಥ್ಯ = V × I = {P}: ವಿದ್ಯುತ್ ಶಕ್ತಿ ಬೆಳಕು ಅಥವಾ ಉಷ್ಣವಾಗಿ ಬದಲಾಗುವ ದರ ಇದೇ.",
  "t4.led":"LED ಹಾಳಾಗದಂತೆ ರೋಧಕವು ಪ್ರವಾಹವನ್ನು ಸುಮಾರು 20 mA ಗೆ ಮಿತಿಗೊಳಿಸುತ್ತದೆ.","t4.kettle":"230 V ನಲ್ಲಿ ಕಡಿಮೆ ರೋಧವು ದೊಡ್ಡ ಪ್ರವಾಹವನ್ನು ಸೆಳೆಯುತ್ತದೆ: ಸುಮಾರು 2 kW ಉಷ್ಣ.",
  "t4.charger":"USB 5 V ನೀಡುತ್ತದೆ; ಎಷ್ಟು ಪ್ರವಾಹ ಹರಿಯಬೇಕೆಂದು ಚಾರ್ಜರ್ ಮತ್ತು ಫೋನ್ ನಿರ್ಧರಿಸುತ್ತವೆ.","t4.torch":"ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಿದ ಎರಡು 1.5 V ಕೋಶಗಳು ಟಾರ್ಚ್ ಬಲ್ಬಿಗೆ 3 V ನೀಡುತ್ತವೆ.",
  "c.cur":"ಪ್ರವಾಹ {I}",
  "q1":"ಫಲಕದಲ್ಲಿ: {R} Ω ತುದಿಗಳ ನಡುವೆ {V} V. ಪ್ರವಾಹ ಮತ್ತು ಸಾಮರ್ಥ್ಯವನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{V} V ಬ್ಯಾಟರಿಯು ಹೀಟರ್ ಸುರುಳಿಯ ಮೂಲಕ {I} A ಪ್ರವಾಹ ಹರಿಸುತ್ತದೆ. ಅದರ ರೋಧ ಎಷ್ಟು?",
  "q3":"{R} Ω ರೋಧಕದ ಮೂಲಕ {mA} mA ಹರಿಯುತ್ತದೆ. ಅದರ ತುದಿಗಳ ನಡುವಿನ ವಿಭವಾಂತರ ಎಷ್ಟು?",
  "q4":"ಒಂದು LED ಗೆ 2 V ಮತ್ತು 20 mA ಬೇಕು. {V} V ಪೂರೈಕೆಯಲ್ಲಿ ಅದರೊಂದಿಗೆ ಸರಣಿಯಲ್ಲಿ ಯಾವ ರೋಧಕವನ್ನು ಜೋಡಿಸುವಿರಿ?",
  "s4a":"ಉಳಿದುದನ್ನು ರೋಧಕ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: {V} − 2 = {d} V"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["ohm","current","voltage","volt","resist","circuit","battery","bulb","torch","flashlight","led","kettle","charger","ampere","amp","electric"],
    ex:{torch:["torch","flashlight","bulb","lamp"],led:["led","resistor","breadboard","9 v","9v"],kettle:["kettle","heater","heating","mains","230"],charger:["phone","charger","charging","usb"]},
    param:{V:["voltage"],R:["resistance"]}},
  es:{law:["ley de ohm","corriente","voltaje","resistencia","circuito","batería","pila","foco","bombilla","linterna","hervidor","cargador","eléctric"],
    ex:{torch:["linterna","foco","bombilla","lámpara"],led:["resistor","9 v"],kettle:["hervidor","calentador","tetera"],charger:["cargador","teléfono","cargar el"]},
    param:{V:["voltaje"],R:["resistencia"]}},
  hi:{law:["ओम का","विद्युत धारा","धारा","विभवांतर","वोल्टेज","प्रतिरोध","परिपथ","बैटरी","बल्ब","टॉर्च","केतली","चार्जर","विद्युत","बिजली"],
    ex:{torch:["टॉर्च","बल्ब","लैंप"],led:["प्रतिरोधक","9 v"],kettle:["केतली","हीटर","230"],charger:["चार्जर","चार्जिंग"]},
    param:{V:["विभवांतर","वोल्टेज"],R:["प्रतिरोध"]}},
  te:{law:["ఓమ్","విద్యుత్ ప్రవాహం","ప్రవాహం","పొటెన్షియల్","వోల్టేజి","వోల్టేజ్","నిరోధ","వలయం","బ్యాటరీ","బల్బు","బల్బ్","టార్చి","టార్చ్","కెటిల్","ఛార్జర్","విద్యుత్"],
    ex:{torch:["టార్చి","టార్చ్","బల్బు","బల్బ్","దీపం"],led:["నిరోధకం","నిరోధకంతో","9 v"],kettle:["కెటిల్","హీటర్","230"],charger:["ఛార్జర్","ఛార్జింగ్"]},
    param:{V:["పొటెన్షియల్","వోల్టేజ"],R:["నిరోధం","నిరోధాన్ని"]}},
  ta:{law:["ஓம் விதி","மின்னோட்ட","மின்னழுத்த","மின்தடை","மின்சுற்று","மின்கல","பேட்டரி","பல்பு","மின்விளக்கு","டார்ச்","கெட்டில்","மின்னேற்ற","சார்ஜர்"],
    ex:{torch:["டார்ச்","பல்பு","மின்விளக்கு"],led:["மின்தடையாக்கி","9 v"],kettle:["கெட்டில்","கெண்டி","ஹீட்டர்","230"],charger:["மின்னேற்ற","சார்ஜர்","கைப்பேசி"]},
    param:{V:["மின்னழுத்த"],R:["மின்தடை"]}},
  kn:{law:["ಓಮ್","ವಿದ್ಯುತ್ ಪ್ರವಾಹ","ಪ್ರವಾಹ","ವಿಭವಾಂತರ","ವೋಲ್ಟೇಜ್","ರೋಧ","ಮಂಡಲ","ಬ್ಯಾಟರಿ","ಬಲ್ಬ್","ಟಾರ್ಚ್","ಕೆಟಲ್","ಚಾರ್ಜರ್","ವಿದ್ಯುತ್"],
    ex:{torch:["ಟಾರ್ಚ್","ಬಲ್ಬ್","ದೀಪ"],led:["ರೋಧಕ","9 v"],kettle:["ಕೆಟಲ್","ಹೀಟರ್","230"],charger:["ಚಾರ್ಜರ್","ಚಾರ್ಜಿಂಗ್"]},
    param:{V:["ವಿಭವಾಂತರ","ವೋಲ್ಟೇಜ್"],R:["ರೋಧ"]}}
}
});
})(window.TB);
