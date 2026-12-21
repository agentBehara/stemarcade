// Boyle's Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='boyle', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
TB.topic({
id:ID, subj:'chem', ord:1, short:"P₁V₁ = P₂V₂",
hint:["pressure","volume"],   // unit kinds in a prompt that point here (shared number parser: mass, force, speed, angle, volt, ohm, amp, pressure, volume, length)
route:[{re:'\\b(deep|depth|underwater)\\b', kw:'depth', s:2}],   // extra score: these English words or any kw.<lang>.depth word
formula:'P₁V₁ = P₂V₂',
params:{ P1:{l:'p.P1',u:'kPa',min:20,max:1000,step:1,kind:'pressure'}, V1:{l:'p.V1',u:'mL',min:1,max:2000,step:1,kind:'volume'}, P2:{l:'p.P2',u:'kPa',min:20,max:1000,step:1,kind:'pressure'} },
examples:[
  {id:'syringe',set:{P1:100,V1:50,P2:200},obj:'syringe'},
  {id:'diver',set:{P1:300,V1:2,P2:100},obj:'diver'},
  {id:'pump',set:{P1:100,V1:400,P2:400},obj:'pump'},
  {id:'balloon',set:{P1:100,V1:1000,P2:25},obj:'balloon'}
],
calc(p){ const V2=p.P1*p.V1/p.P2; return {V2,k:p.P1*p.V1}; },
vals(p,r){ return [['P₁',fmt(p.P1)+' kPa'],['V₁',fmt(p.V1)+' mL'],['P₂',fmt(p.P2)+' kPa'],['V₂ = P₁V₁ ÷ P₂',fmt(r.V2)+' mL'],[tx('v.k'),fmt(r.k)],[tx('v.f'),'× '+fmt(r.V2/p.V1,2)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const P1=fmt(p.P1), V1=fmt(p.V1), P2=fmt(p.P2), f=r.V2/p.V1, out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const o={P1,V1,P2,k:fmt(r.k),V2:fmt(r.V2),f:fmt(f,2)};
  out.push(S('ex.'+ex.id,o));
  out.push(S('law'));
  out.push(S('start',o));
  out.push(S('newV',o)+' '+S(f>1.0005?'grow':f<0.9995?'squeeze':'same',o));
  if(ex.id==='diver'&&f>1.0005) out.push(S('diver'));
  if(ex.id==='balloon'&&f>1.0005) out.push(S('balloon'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const f=r.V2/p.V1; return [tx('t1',{P1:fmt(p.P1),V1:fmt(p.V1),k:fmt(r.k)}),tx(f<1?'t2s':'t2e',{k:fmt(r.k),P2:fmt(p.P2),V2:fmt(r.V2),f:fmt(f,2)}),tx('t3'),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H, ex.obj==='diver'?'#0d3a66':null, ex.obj==='diver'?'#06213f':null);
  const cyc=6, ph=(t%cyc)/cyc, s=ph<0.4?ph/0.4:ph<0.6?1:ph<0.9?1-(ph-0.6)/0.3:0, e=s*s*(3-2*s);
  const V=p.V1+(r.V2-p.V1)*e, P=r.k/V;
  const vmax=Math.max(p.V1,r.V2);
  if(ex.obj==='diver'||ex.obj==='balloon'){
    const x=W*0.32, yTop=70, yBot=H-70, yy=yBot-(yBot-yTop)*e;
    if(ex.obj==='diver'){ c.fillStyle='rgba(255,255,255,0.15)'; c.fillRect(0,40,W*0.62,3); label(c,tx('c.surface'),16,24,THEME.ink,14,'left'); person(c,x-40,yBot+50,0.9,'#ffd166'); }
    else { c.fillStyle='#4a6'; c.fillRect(0,H-40,W*0.62,40); }
    const rad=14+60*Math.cbrt(V/vmax); c.fillStyle=ex.obj==='diver'?'rgba(170,230,255,0.35)':'rgba(255,95,120,0.85)'; c.strokeStyle='#cfefff'; c.lineWidth=3;
    c.beginPath(); c.arc(x,yy,rad,0,7); c.fill(); c.stroke();
    for(let k=0;k<18;k++){ const a=k*2.4+t*2.3, rr2=rad*0.8*((k*37%10)/10); c.fillStyle=THEME.vel; c.beginPath(); c.arc(x+Math.cos(a)*rr2,yy+Math.sin(a*1.3)*rr2,3,0,7); c.fill(); }
    label(c,fmt(V)+' mL',x+rad+50,yy,THEME.ink);
    label(c,(ex.obj==='diver'?tx('c.depth',{d:fmt(Math.max(0,(P-100)/10))}):'')+fmt(P)+' kPa',x,yy-rad-24,THEME.gold);
  } else {
    // cylinder + piston
    const x0=70,y0=H/2-80,len=400,hh=160, Lp=len*V/vmax;
    c.fillStyle='rgba(57,208,255,0.12)'; c.fillRect(x0,y0,Lp,hh);
    c.strokeStyle=THEME.ink; c.lineWidth=5; c.beginPath(); c.moveTo(x0+len+40,y0); c.lineTo(x0,y0); c.lineTo(x0,y0+hh); c.lineTo(x0+len+40,y0+hh); c.stroke();
    c.fillStyle='#b8c2dc'; c.fillRect(x0+Lp,y0+4,18,hh-8); c.fillRect(x0+Lp+18,y0+hh/2-8,Math.max(0,len+60-Lp),16);
    if(ex.obj==='syringe'){ c.fillStyle=THEME.ink; c.fillRect(x0-40,y0+hh/2-6,40,12); }
    else { c.fillStyle='#333'; c.fillRect(x0-30,y0+hh/2-5,30,10); label(c,tx('c.tyre'),12,y0+hh/2+30,THEME.muted,13,'left'); }
    // particles bounce in the gas space
    const n=40; c.fillStyle=THEME.vel;
    for(let k=0;k<n;k++){ const sx=(k*0.6180339%1), sy=(k*0.4142%1), vx=0.7+((k*13)%7)/7, vy=0.6+((k*29)%5)/5;
      const fx=Math.abs(((sx+t*vx*0.35)%2+2)%2-1), fy=Math.abs(((sy+t*vy*0.35)%2+2)%2-1);
      c.beginPath(); c.arc(x0+8+fx*(Lp-16),y0+8+fy*(hh-16),5,0,7); c.fill(); }
    label(c,'V = '+fmt(V)+' mL',x0+Lp/2,y0-26,THEME.ink);
    // gauge
    const gx=x0+180, gy2=y0+hh+80, ang=-Math.PI*0.75+Math.PI*1.5*clamp(P/Math.max(p.P1,p.P2)/1.1,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=6; c.beginPath(); c.arc(gx,gy2,46,Math.PI*0.75,Math.PI*2.25); c.stroke();
    arrow(c,gx,gy2,gx+Math.cos(ang-Math.PI/2)*40,gy2+Math.sin(ang-Math.PI/2)*40,THEME.force,null,4);
    label(c,fmt(P)+' kPa',gx+110,gy2,THEME.gold,18);
  }
  // P–V graph on right
  const gx0=W-330, gy0=70, gw=280, gh=300; c.fillStyle=THEME.panel; rr(c,gx0-16,gy0-30,gw+40,gh+76,12); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy0+gh); c.lineTo(gx0+gw,gy0+gh); c.stroke();
  const Vm=vmax*1.2, Pm=Math.max(p.P1,p.P2)*1.2; c.strokeStyle=THEME.path; c.lineWidth=3; c.beginPath(); let st=0;
  for(let k=1;k<=80;k++){ const v=Vm*k/80, pp=r.k/v; if(pp>Pm) continue; const X=gx0+gw*v/Vm, Y=gy0+gh-gh*pp/Pm; st++?c.lineTo(X,Y):c.moveTo(X,Y); } c.stroke();
  c.fillStyle=THEME.force; c.beginPath(); c.arc(gx0+gw*V/Vm,gy0+gh-gh*P/Pm,8,0,7); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.vol'),gx0+gw/2,gy0+gh+24,gw); c.save(); c.translate(gx0-24,gy0+gh/2); c.rotate(-Math.PI/2); c.fillText(tx('c.pres'),0,0,gh); c.restore();
  c.fillText(tx('c.const',{k:fmt(r.k)}),gx0+gw/2,gy0-12,gw+30);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{P1:fmt(p.P1),V1:fmt(p.V1),P2:fmt(p.P2)}),steps:[tx('s1a'),`V₂ = ${fmt(p.P1)} × ${fmt(p.V1)} ÷ ${fmt(p.P2)}`],ans:`V₂ = ${fmt(r.V2)} mL`};
  const V2a=pick([60,80,120]), f=pick([2,3,4]);
  const q2={q:tx('q2',{V:V2a,V2:V2a/f}),steps:['P₂ = P₁V₁ ÷ V₂',`P₂ = 100 × ${V2a} ÷ ${V2a/f}`],ans:`P₂ = ${100*f} kPa`};
  const d=pick([10,20,30]), Vb=pick([1,2,3]), Pd=100+10*d;
  const q3={q:tx('q3',{V:Vb,d,P:Pd}),steps:[tx('s3a',{d,P:Pd}),'V₂ = P₁V₁ ÷ P₂',`V₂ = ${Pd} × ${Vb} ÷ 100`],ans:`V₂ = ${fmt(Pd*Vb/100)} mL`};
  const q4={q:tx('q4'),steps:[tx('s4a'),tx('s4b'),tx('s4c')],ans:tx('a4')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const p=x.p, Ps=x.byKind('pressure'), Vs=x.byKind('volume'), Ls=x.byKind('length');
  if(Ls[0]&&(/deep|depth|down|under/.test(q)||x.has(q,x.KW.depth))){ setP('P1',100+10*Ls[0].v*Ls[0].f,tx('und.depth',{d:fmt(Ls[0].v),p:fmt(100+10*Ls[0].v)})); if(!Ps[0]) setP('P2',100,tx('und.rises')); }
  if(Ps[0]) setP('P1',Ps[0].v*Ps[0].f); if(Ps[1]) setP('P2',Ps[1].v*Ps[1].f);
  if(Vs[0]) setP('V1',Vs[0].v*Vs[0].f); if(Vs[1]&&!Ps[1]) setP('P2',p.P1*p.V1/(Vs[1].v*Vs[1].f),tx('und.squeezed',{v:fmt(Vs[1].v*Vs[1].f),p:fmt(p.P1*p.V1/(Vs[1].v*Vs[1].f))}));
  if(/\b(double|twice)\b.*pressure/.test(q)) setP('P2',p.P1*2); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","bubble 20 m deep, 2 mL","diver",{"P1":300,"V1":2,"P2":100}],
  ["en","syringe 50 mL at 100 kPa squeezed to 25 mL","syringe",{"V1":50,"P1":100,"P2":200}],
  ["en","bicycle pump: 400 mL at 100 kPa pushed to 400 kPa","pump",{"P1":100,"V1":400,"P2":400}],
  ["en","weather balloon 1000 mL at 100 kPa rises to 25 kPa","balloon",{"P1":100,"V1":1000,"P2":25}],
  ["es","burbuja a 20 m de profundidad, 2 mL","diver",{"P1":300,"V1":2,"P2":100}],
  ["hi","20 m गहराई पर 2 mL का बुलबुला","diver",{"P1":300,"V1":2,"P2":100}],
  ["te","20 m లోతులో 2 mL బుడగ","diver",{"P1":300,"V1":2,"P2":100}],
  ["ta","20 m ஆழத்தில் 2 mL குமிழ்","diver",{"P1":300,"V1":2,"P2":100}],
  ["kn","20 m ಆಳದಲ್ಲಿ 2 mL ಗುಳ್ಳೆ","diver",{"P1":300,"V1":2,"P2":100}]
],
// every string, by language; keys are written without the "boyle." prefix
i18n:{
 en:{
  "sw.ex.syringe":"A sealed syringe holds {V1} mL (millilitres) of air at {P1} kPa (kilopascals: how hard the gas presses). You move the plunger until the pressure is {P2} kPa.","sw.ex.diver":"Deep underwater, a diver breathes out a {V1} mL (millilitre) bubble where the pressure is {P1} kPa (kilopascals: how hard it presses). The bubble floats to where the pressure is {P2} kPa.","sw.ex.pump":"A bicycle pump holds {V1} mL (millilitres) of air at {P1} kPa (kilopascals: how hard the gas presses). Moving the handle changes the pressure to {P2} kPa.","sw.ex.balloon":"A weather balloon holds {V1} mL (millilitres) of gas at {P1} kPa (kilopascals: how hard the gas presses). High in the sky the pressure is {P2} kPa.","sw.law":"<b>Boyle's law</b>: for the same gas at the same temperature, pressure × volume stays the same. Squeeze a gas into half the space and it presses twice as hard.","sw.start":"Start: pressure × volume = {P1} × {V1} = <b>{k}</b>. This number does not change.","sw.newV":"New volume = {k} ÷ {P2} = <b>{V2} mL</b>.","sw.grow":"The gas spreads out to {f} times its start, because the pressure on it fell.","sw.squeeze":"The gas is squeezed to {f} × its start size, because the pressure on it rose.","sw.same":"The pressure did not change, so neither does the volume.","sw.diver":"That is why divers must breathe out as they rise: air in the lungs grows too.","sw.balloon":"That is why weather balloons keep swelling as they rise, until they burst.","sw.try":"Try it: raise the new pressure and watch the gas squeeze smaller; lower it and watch it grow.",
  "name":"Boyle's Law",
  "fsub":"same gas, same temperature:  V₂ = P₁V₁ ÷ P₂",
  "idea":"For a fixed amount of gas at constant temperature, pressure and volume are inversely proportional.",
  "p.P1":"start pressure P₁","p.V1":"start volume V₁","p.P2":"new pressure P₂",
  "ex.syringe":"💉 Sealed syringe","ex.diver":"🤿 Diver's bubble","ex.pump":"🚲 Bicycle pump","ex.balloon":"🎈 Weather balloon",
  "v.k":"P × V (stays the same)","v.f":"volume change",
  "t1":"P₁V₁ = {P1} × {V1} = {k}, and this product stays the same.",
  "t2s":"So V₂ = {k} ÷ {P2} = {V2} mL: the volume is squeezed to {f} of its start.",
  "t2e":"So V₂ = {k} ÷ {P2} = {V2} mL: the volume is expanded to {f} times its start.",
  "t3":"Particle picture: a smaller space means more hits on each square centimetre of wall every second, so more pressure.",
  "t4.diver":"Every 10 m of sea water adds about 100 kPa. Divers must breathe out as they rise, or air in the lungs expands.","t4.balloon":"High up the air pressure is low, so weather balloons swell until they burst.",
  "t4.pump":"Pushing the handle squeezes the air until its pressure beats the tyre's and the valve opens.","t4.syringe":"Block the tip and push the plunger: it gets harder the further you push.",
  "c.surface":"surface","c.depth":"depth ≈ {d} m · ","c.tyre":"to tyre","c.vol":"volume V →","c.pres":"pressure P →","c.const":"P × V = {k} (constant)",
  "q1":"On the board: a gas at {P1} kPa takes up {V1} mL. At the same temperature the pressure changes to {P2} kPa. What is its new volume?",
  "s1a":"P₁V₁ = P₂V₂, so V₂ = P₁V₁ ÷ P₂",
  "q2":"{V} mL of air at 100 kPa is squeezed to {V2} mL. What is its pressure now?",
  "q3":"A diver breathes out a {V} mL bubble {d} m down, where the pressure is about {P} kPa. What is its volume at the surface (100 kPa)?",
  "s3a":"Each 10 m of water adds about 100 kPa: {d} m → {P} kPa",
  "q4":"If the pressure on a gas is doubled at constant temperature, what happens to its volume, and why?",
  "s4a":"P × V stays constant",
  "s4b":"Doubling P means V must halve to keep the product the same",
  "s4c":"Particles hit the walls twice as often in half the space",
  "a4":"The volume halves",
  "und.depth":"depth {d} m → P₁ ≈ {p} kPa","und.rises":"rises to the surface (100 kPa)","und.squeezed":"squeezed to {v} mL → P₂ = {p} kPa"
 },
 es:{
  "sw.ex.syringe":"Una jeringa cerrada contiene {V1} mL (mililitros) de aire a {P1} kPa (kilopascales: cuánto empuja el gas). Mueves el émbolo hasta que la presión es {P2} kPa.","sw.ex.diver":"Bajo el agua, un buzo suelta una burbuja de {V1} mL (mililitros) donde la presión es {P1} kPa (kilopascales: cuánto empuja). La burbuja sube hasta donde la presión es {P2} kPa.","sw.ex.pump":"Un inflador de bicicleta contiene {V1} mL (mililitros) de aire a {P1} kPa (kilopascales: cuánto empuja el gas). Al mover el mango, la presión cambia a {P2} kPa.","sw.ex.balloon":"Un globo meteorológico contiene {V1} mL (mililitros) de gas a {P1} kPa (kilopascales: cuánto empuja el gas). En lo alto del cielo la presión es {P2} kPa.","sw.law":"<b>Ley de Boyle</b>: para el mismo gas a la misma temperatura, presión × volumen se mantiene igual. Si aprietas un gas en la mitad de espacio, empuja el doble.","sw.start":"Inicio: presión × volumen = {P1} × {V1} = <b>{k}</b>. Este número no cambia.","sw.newV":"Volumen nuevo = {k} ÷ {P2} = <b>{V2} mL</b>.","sw.grow":"El gas se expande a {f} veces su tamaño inicial, porque bajó la presión sobre él.","sw.squeeze":"El gas se comprime a {f} × su tamaño inicial, porque subió la presión sobre él.","sw.same":"La presión no cambió, así que el volumen tampoco.","sw.diver":"Por eso los buzos deben soltar aire al subir: el aire de los pulmones también crece.","sw.balloon":"Por eso los globos meteorológicos se hinchan más y más al subir, hasta que revientan.","sw.try":"Pruébalo: sube la presión nueva y mira cómo el gas se comprime; bájala y mira cómo crece.",
  "name":"Ley de Boyle",
  "fsub":"mismo gas, misma temperatura:  V₂ = P₁V₁ ÷ P₂",
  "idea":"Para una cantidad fija de gas a temperatura constante, la presión y el volumen son inversamente proporcionales.",
  "p.P1":"presión inicial P₁","p.V1":"volumen inicial V₁","p.P2":"presión nueva P₂",
  "ex.syringe":"💉 Jeringa sellada","ex.diver":"🤿 Burbuja de un buzo","ex.pump":"🚲 Bomba de bicicleta","ex.balloon":"🎈 Globo meteorológico",
  "v.k":"P × V (no cambia)","v.f":"cambio de volumen",
  "t1":"P₁V₁ = {P1} × {V1} = {k}, y este producto no cambia.",
  "t2s":"Entonces V₂ = {k} ÷ {P2} = {V2} mL: el volumen se comprime a {f} de su valor inicial.",
  "t2e":"Entonces V₂ = {k} ÷ {P2} = {V2} mL: el volumen se expande a {f} veces su valor inicial.",
  "t3":"Modelo de partículas: menos espacio significa más choques en cada centímetro cuadrado de pared cada segundo, así que más presión.",
  "t4.diver":"Cada 10 m de agua de mar suman unos 100 kPa. Los buzos deben exhalar al subir, o el aire de los pulmones se expande.","t4.balloon":"Arriba la presión del aire es baja, así que los globos meteorológicos se inflan hasta reventar.",
  "t4.pump":"Al empujar el mango, el aire se comprime hasta que su presión supera la de la llanta y la válvula se abre.","t4.syringe":"Tapa la punta y empuja el émbolo: cuesta más cuanto más empujas.",
  "c.surface":"superficie","c.depth":"profundidad ≈ {d} m · ","c.tyre":"a la llanta","c.vol":"volumen V →","c.pres":"presión P →","c.const":"P × V = {k} (constante)",
  "q1":"En la pizarra: un gas a {P1} kPa ocupa {V1} mL. A la misma temperatura, la presión cambia a {P2} kPa. ¿Cuál es su nuevo volumen?",
  "s1a":"P₁V₁ = P₂V₂, entonces V₂ = P₁V₁ ÷ P₂",
  "q2":"{V} mL de aire a 100 kPa se comprimen a {V2} mL. ¿Cuál es ahora su presión?",
  "q3":"Un buzo exhala una burbuja de {V} mL a {d} m de profundidad, donde la presión es de unos {P} kPa. ¿Qué volumen tiene en la superficie (100 kPa)?",
  "s3a":"Cada 10 m de agua suman unos 100 kPa: {d} m → {P} kPa",
  "q4":"Si la presión sobre un gas se duplica a temperatura constante, ¿qué le pasa a su volumen y por qué?",
  "s4a":"P × V se mantiene constante",
  "s4b":"Si P se duplica, V debe reducirse a la mitad para que el producto no cambie",
  "s4c":"Las partículas chocan con las paredes el doble de veces en la mitad del espacio",
  "a4":"El volumen se reduce a la mitad",
  "und.depth":"profundidad {d} m → P₁ ≈ {p} kPa","und.rises":"sube a la superficie (100 kPa)","und.squeezed":"comprimido a {v} mL → P₂ = {p} kPa"
 },
 hi:{
  "sw.ex.syringe":"एक बंद सिरिंज में {P1} kPa (किलोपास्कल: गैस कितनी ज़ोर से दबाती है) पर {V1} mL (मिलीलीटर) हवा है। आप पिस्टन को तब तक खिसकाते हैं जब तक दाब {P2} kPa न हो जाए।","sw.ex.diver":"पानी में गहरे, एक गोताखोर {V1} mL (मिलीलीटर) का बुलबुला छोड़ता है जहाँ दाब {P1} kPa (किलोपास्कल: कितनी ज़ोर से दबाता है) है। बुलबुला ऊपर वहाँ तक आता है जहाँ दाब {P2} kPa है।","sw.ex.pump":"साइकिल के पंप में {P1} kPa (किलोपास्कल: गैस कितनी ज़ोर से दबाती है) पर {V1} mL (मिलीलीटर) हवा है। हैंडल चलाने से दाब {P2} kPa हो जाता है।","sw.ex.balloon":"मौसम गुब्बारे में {P1} kPa (किलोपास्कल: गैस कितनी ज़ोर से दबाती है) पर {V1} mL (मिलीलीटर) गैस है। आसमान में ऊपर दाब {P2} kPa है।","sw.law":"<b>बॉयल का नियम</b>: एक ही गैस और एक ही ताप पर दाब × आयतन वही रहता है। गैस को आधी जगह में दबाइए तो वह दोगुनी ज़ोर से दबाती है।","sw.start":"शुरू में: दाब × आयतन = {P1} × {V1} = <b>{k}</b>। यह संख्या नहीं बदलती।","sw.newV":"नया आयतन = {k} ÷ {P2} = <b>{V2} mL</b>।","sw.grow":"गैस फैलकर शुरुआत की {f} गुना हो जाती है, क्योंकि उस पर दाब घट गया।","sw.squeeze":"गैस दबकर शुरुआती आकार की {f} × रह जाती है, क्योंकि उस पर दाब बढ़ गया।","sw.same":"दाब नहीं बदला, इसलिए आयतन भी नहीं बदलता।","sw.diver":"इसीलिए गोताखोरों को ऊपर आते समय साँस छोड़नी चाहिए: फेफड़ों की हवा भी फैलती है।","sw.balloon":"इसीलिए मौसम गुब्बारे ऊपर जाते-जाते फूलते रहते हैं, जब तक फट न जाएँ।","sw.try":"करके देखिए: नया दाब बढ़ाइए और गैस को छोटा होते देखिए; घटाइए और उसे बढ़ते देखिए।",
  "name":"बॉयल का नियम",
  "fsub":"वही गैस, वही ताप:  V₂ = P₁V₁ ÷ P₂",
  "idea":"स्थिर ताप पर गैस की निश्चित मात्रा का दाब और आयतन एक-दूसरे के व्युत्क्रमानुपाती होते हैं।",
  "p.P1":"प्रारंभिक दाब P₁","p.V1":"प्रारंभिक आयतन V₁","p.P2":"नया दाब P₂",
  "ex.syringe":"💉 बंद सिरिंज","ex.diver":"🤿 गोताखोर का बुलबुला","ex.pump":"🚲 साइकिल पंप","ex.balloon":"🎈 मौसम गुब्बारा",
  "v.k":"P × V (वही रहता है)","v.f":"आयतन में बदलाव",
  "t1":"P₁V₁ = {P1} × {V1} = {k}, और यह गुणनफल वही रहता है।",
  "t2s":"इसलिए V₂ = {k} ÷ {P2} = {V2} mL: आयतन घटकर शुरू का {f} गुना रह जाता है।",
  "t2e":"इसलिए V₂ = {k} ÷ {P2} = {V2} mL: आयतन बढ़कर शुरू का {f} गुना हो जाता है।",
  "t3":"कणों की दृष्टि से: कम जगह का अर्थ है दीवार के हर वर्ग सेंटीमीटर पर हर सेकंड अधिक टक्करें, यानी अधिक दाब।",
  "t4.diver":"समुद्र के पानी का हर 10 m लगभग 100 kPa दाब बढ़ाता है। ऊपर आते समय गोताखोर को साँस छोड़नी चाहिए, नहीं तो फेफड़ों की हवा फैल जाती है।","t4.balloon":"ऊँचाई पर वायु दाब कम होता है, इसलिए मौसम गुब्बारे फूलते जाते हैं और अंत में फट जाते हैं।",
  "t4.pump":"हैंडल दबाने से हवा तब तक दबती है जब तक उसका दाब टायर के दाब से अधिक न हो जाए और वाल्व खुल जाए।","t4.syringe":"सिरा बंद करके पिस्टन दबाइए: जितना आगे दबाएँगे, उतना कठिन होगा।",
  "c.surface":"सतह","c.depth":"गहराई ≈ {d} m · ","c.tyre":"टायर की ओर","c.vol":"आयतन V →","c.pres":"दाब P →","c.const":"P × V = {k} (स्थिर)",
  "q1":"बोर्ड पर: {P1} kPa दाब पर एक गैस {V1} mL जगह घेरती है। ताप वही रहते हुए दाब {P2} kPa हो जाता है। इसका नया आयतन क्या है?",
  "s1a":"P₁V₁ = P₂V₂, इसलिए V₂ = P₁V₁ ÷ P₂",
  "q2":"100 kPa पर {V} mL हवा को दबाकर {V2} mL कर दिया जाता है। अब इसका दाब कितना है?",
  "q3":"एक गोताखोर {d} m गहराई पर, जहाँ दाब लगभग {P} kPa है, {V} mL का बुलबुला छोड़ता है। सतह पर (100 kPa) इसका आयतन कितना होगा?",
  "s3a":"पानी का हर 10 m लगभग 100 kPa जोड़ता है: {d} m → {P} kPa",
  "q4":"स्थिर ताप पर किसी गैस पर दाब दोगुना कर दिया जाए, तो उसके आयतन का क्या होगा, और क्यों?",
  "s4a":"P × V स्थिर रहता है",
  "s4b":"P दोगुना होने पर गुणनफल वही रखने के लिए V को आधा होना पड़ेगा",
  "s4c":"आधी जगह में कण दीवारों से दोगुनी बार टकराते हैं",
  "a4":"आयतन आधा हो जाता है",
  "und.depth":"गहराई {d} m → P₁ ≈ {p} kPa","und.rises":"सतह तक ऊपर आता है (100 kPa)","und.squeezed":"{v} mL तक दबाया → P₂ = {p} kPa"
 },
 te:{
  "sw.ex.syringe":"మూసిన సిరంజిలో {P1} kPa (కిలోపాస్కల్: వాయువు ఎంత గట్టిగా నొక్కుతుంది) వద్ద {V1} mL (మిల్లీలీటర్లు) గాలి ఉంది. పీడనం {P2} kPa అయ్యే వరకు మీరు పిస్టన్‌ను కదిలిస్తారు.","sw.ex.diver":"నీటి లోతులో ఒక గజ ఈతగాడు పీడనం {P1} kPa (కిలోపాస్కల్: ఎంత గట్టిగా నొక్కుతుంది) ఉన్న చోట {V1} mL (మిల్లీలీటర్) బుడగను వదులుతాడు. బుడగ పీడనం {P2} kPa ఉన్న చోటికి పైకి తేలుతుంది.","sw.ex.pump":"సైకిల్ పంపులో {P1} kPa (కిలోపాస్కల్: వాయువు ఎంత గట్టిగా నొక్కుతుంది) వద్ద {V1} mL (మిల్లీలీటర్లు) గాలి ఉంది. హ్యాండిల్ కదిలిస్తే పీడనం {P2} kPa కి మారుతుంది.","sw.ex.balloon":"వాతావరణ బెలూన్‌లో {P1} kPa (కిలోపాస్కల్: వాయువు ఎంత గట్టిగా నొక్కుతుంది) వద్ద {V1} mL (మిల్లీలీటర్లు) వాయువు ఉంది. ఆకాశంలో పైన పీడనం {P2} kPa.","sw.law":"<b>బాయిల్ నియమం</b>: ఒకే వాయువుకు ఒకే ఉష్ణోగ్రత వద్ద పీడనం × ఘనపరిమాణం మారదు. వాయువును సగం చోటులోకి నొక్కితే అది రెట్టింపు గట్టిగా నొక్కుతుంది.","sw.start":"మొదట: పీడనం × ఘనపరిమాణం = {P1} × {V1} = <b>{k}</b>. ఈ సంఖ్య మారదు.","sw.newV":"కొత్త ఘనపరిమాణం = {k} ÷ {P2} = <b>{V2} mL</b>.","sw.grow":"వాయువు మొదటిదానికి {f} రెట్లు విస్తరిస్తుంది, ఎందుకంటే దానిపై పీడనం తగ్గింది.","sw.squeeze":"వాయువు మొదటి పరిమాణంలో {f} × కి కుంచించుకుపోతుంది, ఎందుకంటే దానిపై పీడనం పెరిగింది.","sw.same":"పీడనం మారలేదు, కాబట్టి ఘనపరిమాణమూ మారదు.","sw.diver":"అందుకే గజ ఈతగాళ్లు పైకి వస్తూ గాలి వదలాలి: ఊపిరితిత్తుల్లోని గాలి కూడా పెరుగుతుంది.","sw.balloon":"అందుకే వాతావరణ బెలూన్లు పైకి వెళ్తూ పగిలే వరకు ఉబ్బుతూనే ఉంటాయి.","sw.try":"ప్రయత్నించండి: కొత్త పీడనం పెంచి వాయువు చిన్నదవడం చూడండి; తగ్గించి అది పెరగడం చూడండి.",
  "name":"బాయిల్ నియమం",
  "fsub":"అదే వాయువు, అదే ఉష్ణోగ్రత:  V₂ = P₁V₁ ÷ P₂",
  "idea":"స్థిర ఉష్ణోగ్రత వద్ద నిర్దిష్ట పరిమాణంలోని వాయువు పీడనం, ఘనపరిమాణం విలోమానుపాతంలో ఉంటాయి.",
  "p.P1":"ప్రారంభ పీడనం P₁","p.V1":"ప్రారంభ ఘనపరిమాణం V₁","p.P2":"కొత్త పీడనం P₂",
  "ex.syringe":"💉 మూసిన సిరంజి","ex.diver":"🤿 డైవర్ బుడగ","ex.pump":"🚲 సైకిల్ పంపు","ex.balloon":"🎈 వాతావరణ బెలూన్",
  "v.k":"P × V (మారదు)","v.f":"ఘనపరిమాణంలో మార్పు",
  "t1":"P₁V₁ = {P1} × {V1} = {k}, ఈ లబ్ధం మారదు.",
  "t2s":"కాబట్టి V₂ = {k} ÷ {P2} = {V2} mL: ఘనపరిమాణం ప్రారంభ విలువలో {f} రెట్లకు తగ్గుతుంది.",
  "t2e":"కాబట్టి V₂ = {k} ÷ {P2} = {V2} mL: ఘనపరిమాణం ప్రారంభ విలువకు {f} రెట్లు పెరుగుతుంది.",
  "t3":"కణాల దృష్టితో: తక్కువ స్థలం అంటే గోడపై ప్రతి చదరపు సెంటీమీటరుకు ప్రతి సెకనుకు ఎక్కువ తాకిడులు, అంటే ఎక్కువ పీడనం.",
  "t4.diver":"సముద్రపు నీటిలో ప్రతి 10 m కు దాదాపు 100 kPa పీడనం పెరుగుతుంది. పైకి వచ్చేటప్పుడు డైవర్లు శ్వాస వదలాలి, లేకపోతే ఊపిరితిత్తుల్లోని గాలి వ్యాకోచిస్తుంది.",
  "t4.balloon":"ఎత్తులో గాలి పీడనం తక్కువ, కాబట్టి వాతావరణ బెలూన్లు పగిలే వరకు ఉబ్బుతాయి.","t4.pump":"హ్యాండిల్ నొక్కితే గాలి కుదించబడుతుంది; దాని పీడనం టైరు పీడనాన్ని మించగానే వాల్వు తెరుచుకుంటుంది.",
  "t4.syringe":"కొనను మూసి పిస్టన్‌ను నొక్కండి: ఎంత ముందుకు నొక్కితే అంత కష్టమవుతుంది.",
  "c.surface":"ఉపరితలం","c.depth":"లోతు ≈ {d} m · ","c.tyre":"టైరుకు","c.vol":"ఘనపరిమాణం V →","c.pres":"పీడనం P →","c.const":"P × V = {k} (స్థిరం)",
  "q1":"బోర్డుపై: {P1} kPa పీడనం వద్ద ఒక వాయువు {V1} mL ఆక్రమిస్తుంది. అదే ఉష్ణోగ్రత వద్ద పీడనం {P2} kPa కు మారుతుంది. దాని కొత్త ఘనపరిమాణం ఎంత?",
  "s1a":"P₁V₁ = P₂V₂, కాబట్టి V₂ = P₁V₁ ÷ P₂",
  "q2":"100 kPa వద్ద {V} mL గాలిని {V2} mL కు కుదించారు. ఇప్పుడు దాని పీడనం ఎంత?",
  "q3":"ఒక డైవర్ {d} m లోతులో, పీడనం దాదాపు {P} kPa ఉన్నచోట, {V} mL బుడగను వదిలాడు. ఉపరితలం వద్ద (100 kPa) దాని ఘనపరిమాణం ఎంత?",
  "s3a":"నీటిలో ప్రతి 10 m కు దాదాపు 100 kPa పెరుగుతుంది: {d} m → {P} kPa",
  "q4":"స్థిర ఉష్ణోగ్రత వద్ద వాయువుపై పీడనాన్ని రెట్టింపు చేస్తే దాని ఘనపరిమాణానికి ఏమవుతుంది, ఎందుకు?",
  "s4a":"P × V స్థిరంగా ఉంటుంది",
  "s4b":"P రెట్టింపైతే లబ్ధం మారకుండా ఉండాలంటే V సగం కావాలి",
  "s4c":"సగం స్థలంలో కణాలు గోడలను రెండు రెట్లు ఎక్కువగా తాకుతాయి",
  "a4":"ఘనపరిమాణం సగమవుతుంది",
  "und.depth":"లోతు {d} m → P₁ ≈ {p} kPa","und.rises":"ఉపరితలానికి వస్తుంది (100 kPa)","und.squeezed":"{v} mL కు కుదించారు → P₂ = {p} kPa"
 },
 ta:{
  "sw.ex.syringe":"மூடிய ஊசிக்குழலில் {P1} kPa (கிலோபாஸ்கல்: வாயு எவ்வளவு வலுவாக அழுத்துகிறது) அழுத்தத்தில் {V1} mL (மில்லிலிட்டர்) காற்று உள்ளது. அழுத்தம் {P2} kPa ஆகும் வரை நீங்கள் உந்தியை நகர்த்துகிறீர்கள்.","sw.ex.diver":"நீருக்கடியில் ஆழத்தில், அழுத்தம் {P1} kPa (கிலோபாஸ்கல்: எவ்வளவு வலுவாக அழுத்துகிறது) உள்ள இடத்தில் ஒரு முக்குளிப்பவர் {V1} mL (மில்லிலிட்டர்) குமிழியை வெளியிடுகிறார். குமிழி அழுத்தம் {P2} kPa உள்ள இடத்துக்கு மிதந்து வருகிறது.","sw.ex.pump":"மிதிவண்டிப் பம்பில் {P1} kPa (கிலோபாஸ்கல்: வாயு எவ்வளவு வலுவாக அழுத்துகிறது) அழுத்தத்தில் {V1} mL (மில்லிலிட்டர்) காற்று உள்ளது. கைப்பிடியை நகர்த்தினால் அழுத்தம் {P2} kPa ஆக மாறுகிறது.","sw.ex.balloon":"வானிலை பலூனில் {P1} kPa (கிலோபாஸ்கல்: வாயு எவ்வளவு வலுவாக அழுத்துகிறது) அழுத்தத்தில் {V1} mL (மில்லிலிட்டர்) வாயு உள்ளது. வானில் உயரே அழுத்தம் {P2} kPa.","sw.law":"<b>பாயில் விதி</b>: அதே வாயுவுக்கு அதே வெப்பநிலையில் அழுத்தம் × கனஅளவு மாறாது. வாயுவைப் பாதி இடத்தில் அழுத்தினால் அது இரு மடங்கு வலுவாக அழுத்தும்.","sw.start":"தொடக்கம்: அழுத்தம் × கனஅளவு = {P1} × {V1} = <b>{k}</b>. இந்த எண் மாறாது.","sw.newV":"புதிய கனஅளவு = {k} ÷ {P2} = <b>{V2} mL</b>.","sw.grow":"வாயு தொடக்கத்தின் {f} மடங்காக விரிகிறது, ஏனெனில் அதன் மீதான அழுத்தம் குறைந்தது.","sw.squeeze":"வாயு தொடக்க அளவின் {f} × ஆகச் சுருங்குகிறது, ஏனெனில் அதன் மீதான அழுத்தம் உயர்ந்தது.","sw.same":"அழுத்தம் மாறவில்லை, எனவே கனஅளவும் மாறாது.","sw.diver":"அதனால்தான் முக்குளிப்பவர்கள் மேலே வரும்போது மூச்சை வெளியிட வேண்டும்: நுரையீரலில் உள்ள காற்றும் விரிகிறது.","sw.balloon":"அதனால்தான் வானிலை பலூன்கள் உயரச் செல்லச் செல்ல வெடிக்கும் வரை உப்பிக்கொண்டே இருக்கின்றன.","sw.try":"முயன்று பாருங்கள்: புதிய அழுத்தத்தை உயர்த்தி வாயு சுருங்குவதைப் பாருங்கள்; குறைத்து அது விரிவதைப் பாருங்கள்.",
  "name":"பாயில் விதி",
  "fsub":"அதே வாயு, அதே வெப்பநிலை:  V₂ = P₁V₁ ÷ P₂",
  "idea":"மாறா வெப்பநிலையில், குறிப்பிட்ட அளவு வாயுவின் அழுத்தமும் கனஅளவும் எதிர்விகிதத்தில் இருக்கும்.",
  "p.P1":"தொடக்க அழுத்தம் P₁","p.V1":"தொடக்கக் கனஅளவு V₁","p.P2":"புதிய அழுத்தம் P₂",
  "ex.syringe":"💉 மூடிய ஊசிக்குழல்","ex.diver":"🤿 முக்குளிப்பவரின் குமிழ்","ex.pump":"🚲 மிதிவண்டிப் பம்ப்","ex.balloon":"🎈 வானிலை பலூன்",
  "v.k":"P × V (மாறாது)","v.f":"கனஅளவு மாற்றம்",
  "t1":"P₁V₁ = {P1} × {V1} = {k}, இந்தப் பெருக்கற்பலன் மாறாது.",
  "t2s":"எனவே V₂ = {k} ÷ {P2} = {V2} mL: கனஅளவு தொடக்க அளவின் {f} மடங்காகச் சுருங்குகிறது.",
  "t2e":"எனவே V₂ = {k} ÷ {P2} = {V2} mL: கனஅளவு தொடக்க அளவின் {f} மடங்காக விரிவடைகிறது.",
  "t3":"துகள் கண்ணோட்டம்: இடம் குறைந்தால் சுவரின் ஒவ்வொரு சதுர சென்டிமீட்டரிலும் ஒவ்வொரு வினாடியும் அதிக மோதல்கள், எனவே அதிக அழுத்தம்.",
  "t4.diver":"கடல் நீரில் ஒவ்வொரு 10 m க்கும் சுமார் 100 kPa அழுத்தம் கூடுகிறது. மேலே வரும்போது முக்குளிப்பவர்கள் மூச்சை வெளியேற்ற வேண்டும், இல்லையெனில் நுரையீரல் காற்று விரிவடையும்.",
  "t4.balloon":"உயரத்தில் காற்றழுத்தம் குறைவு, எனவே வானிலை பலூன்கள் வெடிக்கும்வரை பெருகுகின்றன.","t4.pump":"கைப்பிடியை அழுத்தும்போது காற்று சுருங்கி, அதன் அழுத்தம் டயரின் அழுத்தத்தை மிஞ்சியதும் வால்வு திறக்கிறது.",
  "t4.syringe":"முனையை மூடி உந்துதண்டை அழுத்துங்கள்: மேலும் மேலும் அழுத்த அழுத்தக் கடினமாகும்.",
  "c.surface":"மேற்பரப்பு","c.depth":"ஆழம் ≈ {d} m · ","c.tyre":"டயருக்கு","c.vol":"கனஅளவு V →","c.pres":"அழுத்தம் P →","c.const":"P × V = {k} (மாறிலி)",
  "q1":"பலகையில்: {P1} kPa அழுத்தத்தில் ஒரு வாயு {V1} mL இடத்தை அடைக்கிறது. அதே வெப்பநிலையில் அழுத்தம் {P2} kPa ஆக மாறுகிறது. அதன் புதிய கனஅளவு என்ன?",
  "s1a":"P₁V₁ = P₂V₂, எனவே V₂ = P₁V₁ ÷ P₂",
  "q2":"100 kPa இல் உள்ள {V} mL காற்று {V2} mL ஆக அழுத்தப்படுகிறது. இப்போது அதன் அழுத்தம் என்ன?",
  "q3":"ஒரு முக்குளிப்பவர் {d} m ஆழத்தில், அழுத்தம் சுமார் {P} kPa உள்ள இடத்தில், {V} mL குமிழை வெளியிடுகிறார். மேற்பரப்பில் (100 kPa) அதன் கனஅளவு என்ன?",
  "s3a":"நீரில் ஒவ்வொரு 10 m க்கும் சுமார் 100 kPa கூடுகிறது: {d} m → {P} kPa",
  "q4":"மாறா வெப்பநிலையில் ஒரு வாயுவின் அழுத்தம் இரு மடங்கானால் அதன் கனஅளவு என்ன ஆகும், ஏன்?",
  "s4a":"P × V மாறாது",
  "s4b":"P இரு மடங்கானால், பெருக்கற்பலன் மாறாமல் இருக்க V பாதியாக வேண்டும்",
  "s4c":"பாதி இடத்தில் துகள்கள் சுவர்களை இரு மடங்கு அடிக்கடி மோதுகின்றன",
  "a4":"கனஅளவு பாதியாகிறது",
  "und.depth":"ஆழம் {d} m → P₁ ≈ {p} kPa","und.rises":"மேற்பரப்புக்கு வருகிறது (100 kPa)","und.squeezed":"{v} mL ஆக அழுத்தப்பட்டது → P₂ = {p} kPa"
 },
 kn:{
  "sw.ex.syringe":"ಮುಚ್ಚಿದ ಸಿರಿಂಜ್‌ನಲ್ಲಿ {P1} kPa (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್: ಅನಿಲ ಎಷ್ಟು ಬಲವಾಗಿ ಒತ್ತುತ್ತದೆ) ಒತ್ತಡದಲ್ಲಿ {V1} mL (ಮಿಲಿಲೀಟರ್) ಗಾಳಿ ಇದೆ. ಒತ್ತಡ {P2} kPa ಆಗುವವರೆಗೆ ನೀವು ಪಿಸ್ಟನ್ ಸರಿಸುತ್ತೀರಿ.","sw.ex.diver":"ನೀರಿನ ಆಳದಲ್ಲಿ, ಒತ್ತಡ {P1} kPa (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್: ಎಷ್ಟು ಬಲವಾಗಿ ಒತ್ತುತ್ತದೆ) ಇರುವಲ್ಲಿ ಒಬ್ಬ ಮುಳುಗುಗಾರ {V1} mL (ಮಿಲಿಲೀಟರ್) ಗುಳ್ಳೆ ಬಿಡುತ್ತಾನೆ. ಗುಳ್ಳೆ ಒತ್ತಡ {P2} kPa ಇರುವಲ್ಲಿಗೆ ತೇಲಿ ಬರುತ್ತದೆ.","sw.ex.pump":"ಸೈಕಲ್ ಪಂಪ್‌ನಲ್ಲಿ {P1} kPa (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್: ಅನಿಲ ಎಷ್ಟು ಬಲವಾಗಿ ಒತ್ತುತ್ತದೆ) ಒತ್ತಡದಲ್ಲಿ {V1} mL (ಮಿಲಿಲೀಟರ್) ಗಾಳಿ ಇದೆ. ಹಿಡಿಯನ್ನು ಸರಿಸಿದರೆ ಒತ್ತಡ {P2} kPa ಗೆ ಬದಲಾಗುತ್ತದೆ.","sw.ex.balloon":"ಹವಾಮಾನ ಬಲೂನ್‌ನಲ್ಲಿ {P1} kPa (ಕಿಲೋಪ್ಯಾಸ್ಕಲ್: ಅನಿಲ ಎಷ್ಟು ಬಲವಾಗಿ ಒತ್ತುತ್ತದೆ) ಒತ್ತಡದಲ್ಲಿ {V1} mL (ಮಿಲಿಲೀಟರ್) ಅನಿಲ ಇದೆ. ಆಕಾಶದಲ್ಲಿ ಎತ್ತರದಲ್ಲಿ ಒತ್ತಡ {P2} kPa.","sw.law":"<b>ಬಾಯ್ಲ್‌ನ ನಿಯಮ</b>: ಅದೇ ಅನಿಲಕ್ಕೆ ಅದೇ ತಾಪದಲ್ಲಿ ಒತ್ತಡ × ಗಾತ್ರ ಬದಲಾಗುವುದಿಲ್ಲ. ಅನಿಲವನ್ನು ಅರ್ಧ ಜಾಗದಲ್ಲಿ ಒತ್ತಿದರೆ ಅದು ಎರಡರಷ್ಟು ಬಲವಾಗಿ ಒತ್ತುತ್ತದೆ.","sw.start":"ಆರಂಭ: ಒತ್ತಡ × ಗಾತ್ರ = {P1} × {V1} = <b>{k}</b>. ಈ ಸಂಖ್ಯೆ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.newV":"ಹೊಸ ಗಾತ್ರ = {k} ÷ {P2} = <b>{V2} mL</b>.","sw.grow":"ಅನಿಲ ಆರಂಭದ {f} ಪಟ್ಟು ಹರಡುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಮೇಲಿನ ಒತ್ತಡ ಇಳಿಯಿತು.","sw.squeeze":"ಅನಿಲ ಆರಂಭಿಕ ಗಾತ್ರದ {f} × ಗೆ ಕುಗ್ಗುತ್ತದೆ, ಏಕೆಂದರೆ ಅದರ ಮೇಲಿನ ಒತ್ತಡ ಏರಿತು.","sw.same":"ಒತ್ತಡ ಬದಲಾಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಗಾತ್ರವೂ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.diver":"ಅದಕ್ಕೇ ಮುಳುಗುಗಾರರು ಮೇಲೆ ಬರುವಾಗ ಉಸಿರು ಬಿಡಬೇಕು: ಶ್ವಾಸಕೋಶದ ಗಾಳಿಯೂ ಹಿಗ್ಗುತ್ತದೆ.","sw.balloon":"ಅದಕ್ಕೇ ಹವಾಮಾನ ಬಲೂನ್‌ಗಳು ಮೇಲೆ ಹೋಗುತ್ತಾ ಒಡೆಯುವವರೆಗೂ ಉಬ್ಬುತ್ತಲೇ ಇರುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಹೊಸ ಒತ್ತಡ ಏರಿಸಿ ಅನಿಲ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ; ಇಳಿಸಿ ಅದು ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಬಾಯ್ಲ್‌ನ ನಿಯಮ",
  "fsub":"ಅದೇ ಅನಿಲ, ಅದೇ ತಾಪ:  V₂ = P₁V₁ ÷ P₂",
  "idea":"ಸ್ಥಿರ ತಾಪದಲ್ಲಿ ನಿರ್ದಿಷ್ಟ ಪ್ರಮಾಣದ ಅನಿಲದ ಒತ್ತಡ ಮತ್ತು ಗಾತ್ರ ವಿಲೋಮ ಅನುಪಾತದಲ್ಲಿರುತ್ತವೆ.",
  "p.P1":"ಆರಂಭಿಕ ಒತ್ತಡ P₁","p.V1":"ಆರಂಭಿಕ ಗಾತ್ರ V₁","p.P2":"ಹೊಸ ಒತ್ತಡ P₂",
  "ex.syringe":"💉 ಮುಚ್ಚಿದ ಸಿರಿಂಜ್","ex.diver":"🤿 ಮುಳುಗುಗಾರನ ಗುಳ್ಳೆ","ex.pump":"🚲 ಸೈಕಲ್ ಪಂಪ್","ex.balloon":"🎈 ಹವಾಮಾನ ಬಲೂನ್",
  "v.k":"P × V (ಬದಲಾಗುವುದಿಲ್ಲ)","v.f":"ಗಾತ್ರದ ಬದಲಾವಣೆ",
  "t1":"P₁V₁ = {P1} × {V1} = {k}, ಮತ್ತು ಈ ಗುಣಲಬ್ಧ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t2s":"ಆದ್ದರಿಂದ V₂ = {k} ÷ {P2} = {V2} mL: ಗಾತ್ರವು ಆರಂಭದ {f} ಪಟ್ಟಿಗೆ ಕುಗ್ಗುತ್ತದೆ.",
  "t2e":"ಆದ್ದರಿಂದ V₂ = {k} ÷ {P2} = {V2} mL: ಗಾತ್ರವು ಆರಂಭದ {f} ಪಟ್ಟು ಹಿಗ್ಗುತ್ತದೆ.",
  "t3":"ಕಣಗಳ ದೃಷ್ಟಿಯಿಂದ: ಕಡಿಮೆ ಜಾಗ ಎಂದರೆ ಗೋಡೆಯ ಪ್ರತಿ ಚದರ ಸೆಂಟಿಮೀಟರ್ ಮೇಲೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಹೆಚ್ಚು ಡಿಕ್ಕಿಗಳು, ಅಂದರೆ ಹೆಚ್ಚು ಒತ್ತಡ.",
  "t4.diver":"ಸಮುದ್ರದ ನೀರಿನಲ್ಲಿ ಪ್ರತಿ 10 m ಗೆ ಸುಮಾರು 100 kPa ಒತ್ತಡ ಹೆಚ್ಚುತ್ತದೆ. ಮೇಲೆ ಬರುವಾಗ ಮುಳುಗುಗಾರರು ಉಸಿರು ಹೊರಬಿಡಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ ಶ್ವಾಸಕೋಶದ ಗಾಳಿ ಹಿಗ್ಗುತ್ತದೆ.",
  "t4.balloon":"ಎತ್ತರದಲ್ಲಿ ವಾಯು ಒತ್ತಡ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಹವಾಮಾನ ಬಲೂನುಗಳು ಒಡೆಯುವವರೆಗೂ ಉಬ್ಬುತ್ತವೆ.","t4.pump":"ಹಿಡಿಕೆಯನ್ನು ಒತ್ತಿದಾಗ ಗಾಳಿ ಸಂಕುಚಿಸುತ್ತದೆ; ಅದರ ಒತ್ತಡ ಟೈರಿನ ಒತ್ತಡವನ್ನು ಮೀರಿದಾಗ ಕವಾಟ ತೆರೆಯುತ್ತದೆ.",
  "t4.syringe":"ತುದಿಯನ್ನು ಮುಚ್ಚಿ ಪಿಸ್ಟನ್ ಒತ್ತಿ: ಮುಂದೆ ಒತ್ತಿದಷ್ಟೂ ಕಷ್ಟವಾಗುತ್ತದೆ.",
  "c.surface":"ಮೇಲ್ಮೈ","c.depth":"ಆಳ ≈ {d} m · ","c.tyre":"ಟೈರಿಗೆ","c.vol":"ಗಾತ್ರ V →","c.pres":"ಒತ್ತಡ P →","c.const":"P × V = {k} (ಸ್ಥಿರ)",
  "q1":"ಫಲಕದಲ್ಲಿ: {P1} kPa ಒತ್ತಡದಲ್ಲಿ ಒಂದು ಅನಿಲ {V1} mL ಜಾಗ ಆಕ್ರಮಿಸುತ್ತದೆ. ಅದೇ ತಾಪದಲ್ಲಿ ಒತ್ತಡ {P2} kPa ಗೆ ಬದಲಾಗುತ್ತದೆ. ಅದರ ಹೊಸ ಗಾತ್ರ ಎಷ್ಟು?",
  "s1a":"P₁V₁ = P₂V₂, ಆದ್ದರಿಂದ V₂ = P₁V₁ ÷ P₂",
  "q2":"100 kPa ನಲ್ಲಿರುವ {V} mL ಗಾಳಿಯನ್ನು {V2} mL ಗೆ ಒತ್ತಲಾಗಿದೆ. ಈಗ ಅದರ ಒತ್ತಡ ಎಷ್ಟು?",
  "q3":"ಒಬ್ಬ ಮುಳುಗುಗಾರ {d} m ಆಳದಲ್ಲಿ, ಒತ್ತಡ ಸುಮಾರು {P} kPa ಇರುವಲ್ಲಿ, {V} mL ಗುಳ್ಳೆಯನ್ನು ಹೊರಬಿಡುತ್ತಾನೆ. ಮೇಲ್ಮೈಯಲ್ಲಿ (100 kPa) ಅದರ ಗಾತ್ರ ಎಷ್ಟು?",
  "s3a":"ನೀರಿನಲ್ಲಿ ಪ್ರತಿ 10 m ಗೆ ಸುಮಾರು 100 kPa ಹೆಚ್ಚುತ್ತದೆ: {d} m → {P} kPa",
  "q4":"ಸ್ಥಿರ ತಾಪದಲ್ಲಿ ಅನಿಲದ ಮೇಲಿನ ಒತ್ತಡವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ಅದರ ಗಾತ್ರಕ್ಕೆ ಏನಾಗುತ್ತದೆ, ಮತ್ತು ಏಕೆ?",
  "s4a":"P × V ಸ್ಥಿರವಾಗಿರುತ್ತದೆ",
  "s4b":"P ಎರಡರಷ್ಟಾದರೆ ಗುಣಲಬ್ಧ ಬದಲಾಗದಿರಲು V ಅರ್ಧವಾಗಬೇಕು",
  "s4c":"ಅರ್ಧ ಜಾಗದಲ್ಲಿ ಕಣಗಳು ಗೋಡೆಗಳಿಗೆ ಎರಡರಷ್ಟು ಬಾರಿ ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತವೆ",
  "a4":"ಗಾತ್ರ ಅರ್ಧವಾಗುತ್ತದೆ",
  "und.depth":"ಆಳ {d} m → P₁ ≈ {p} kPa","und.rises":"ಮೇಲ್ಮೈಗೆ ಬರುತ್ತದೆ (100 kPa)","und.squeezed":"{v} mL ಗೆ ಒತ್ತಲಾಗಿದೆ → P₂ = {p} kPa"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, other groups are read by parse()
kw:{
  en:{law:["boyle","gas","pressure","volume","syringe","piston","pump","balloon","bubble","diver","scuba","compress","squeeze","kpa","atm"],
    ex:{syringe:["syringe","plunger","squeeze","sealed"],diver:["diver","scuba","bubble","underwater","deep","depth","sea"],pump:["pump","bicycle","bike","tyre","tire","inflate"],balloon:["balloon","weather","altitude","high up","sky"]},
    param:{P2:["pressure"],V1:["volume"]}},
  es:{law:["ley de boyle","presión","volumen","jeringa","pistón","bomba","globo","burbuja","buzo","comprim"],
    ex:{syringe:["jeringa","émbolo","sellada"],diver:["buzo","burbuja","submarin","profund","el mar","del mar"],pump:["bomba","bicicleta","llanta","neumático","inflar"],balloon:["globo","meteorológico","altitud","cielo"]},
    param:{P2:["presión"],V1:["volumen"]},
    depth:["profund","bajo el agua"]},
  hi:{law:["बॉयल","गैस","दाब","आयतन","सिरिंज","पिस्टन","पंप","गुब्बारा","बुलबुला","गोताखोर","संपीड"],
    ex:{syringe:["सिरिंज","पिचकारी"],diver:["गोताखोर","बुलबुला","पानी के नीचे","गहराई","समुद्र"],pump:["पंप","साइकिल","टायर","हवा भर"],balloon:["गुब्बारा","मौसम","आकाश"]},
    param:{P2:["दाब"],V1:["आयतन"]},
    depth:["गहर","पानी के नीचे"]},
  te:{law:["బాయిల్","వాయువు","పీడన","ఘనపరిమాణ","సిరంజి","పిస్టన్","పంపు","పంప్","బెలూన్","బుడగ","డైవర్","కుదించ"],
    ex:{syringe:["సిరంజి","మూసిన"],diver:["డైవర్","గజ ఈతగా","బుడగ","నీటి అడుగున","లోతు","సముద్ర"],pump:["పంపు","పంప్","సైకిల్","టైరు","టైర్","గాలి కొట్ట"],balloon:["బెలూన్","వాతావరణ","ఆకాశ"]},
    param:{P2:["పీడన"],V1:["ఘనపరిమాణ"]},
    depth:["లోతు","లోతులో","నీటి అడుగున"]},
  ta:{law:["பாயில்","வாயு","அழுத்த","கனஅளவ","கன அளவ","ஊசிக்குழல்","சிரிஞ்ச்","உந்துதண்டு","பம்ப்","பலூன்","குமிழ்","முக்குளி","சுருக்க"],
    ex:{syringe:["ஊசிக்குழல்","சிரிஞ்ச்","உந்துதண்டு","மூடிய"],diver:["முக்குளி","குமிழ்","நீருக்கடியில்","ஆழ","கடல்"],pump:["பம்ப்","மிதிவண்டி","சைக்கிள்","டயர்","காற்றடி"],balloon:["பலூன்","வானிலை","வானம்"]},
    param:{P2:["அழுத்த"],V1:["கனஅளவ","கன அளவ"]},
    depth:["ஆழ","நீருக்கடியில்"]},
  kn:{law:["ಬಾಯ್ಲ್","ಅನಿಲ","ಒತ್ತಡ","ಗಾತ್ರ","ಸಿರಿಂಜ್","ಪಿಸ್ಟನ್","ಪಂಪ್","ಬಲೂನ್","ಗುಳ್ಳೆ","ಮುಳುಗುಗಾರ","ಸಂಕುಚಿಸ"],
    ex:{syringe:["ಸಿರಿಂಜ್","ಮುಚ್ಚಿದ"],diver:["ಮುಳುಗುಗಾರ","ಗುಳ್ಳೆ","ನೀರಿನೊಳಗೆ","ಆಳ","ಸಮುದ್ರ"],pump:["ಪಂಪ್","ಸೈಕಲ್","ಟೈರ್","ಗಾಳಿ ತುಂಬ"],balloon:["ಬಲೂನ್","ಹವಾಮಾನ","ಆಕಾಶ"]},
    param:{P2:["ಒತ್ತಡ"],V1:["ಗಾತ್ರ"]},
    depth:["ಆಳ","ನೀರಿನೊಳಗೆ"]}
}
});
})(window.TB);
