// Normal Distribution — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='normal', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const Phi=z=>{ const s=z<0?-1:1, x=Math.abs(z)/Math.SQRT2, t=1/(1+0.3275911*x), y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x); return 0.5*(1+s*y); };
const pc=v=>fmt(v*100,v>0.9999||v<0.0001?3:2)+' %';
const JIT=[-0.4,1.1,-1.6,0.3,0.8,-0.9,2.0,-0.1,1.4,-1.2,0.5,-2.1,0.9,-0.6];   // fixed sample offsets (in σ) for the pictures
TB.topic({
id:ID, subj:'math', ord:37, short:"z = (x − μ) ÷ σ",
hint:[],
// "normal distribution / bell curve / standard deviation / z-score": spread around the mean (the averages themselves are the stats topic)
route:[{re:'\\bsd\\b|σ|\\bz[- ]?scores?\\b',kw:'normw',s:12}],
formula:'z = (x − μ) ÷ σ',
params:{ mu:{l:'p.mu',u:'',min:1,max:1000,step:0.5}, sd:{l:'p.sd',u:'',min:0.1,max:100,step:0.1}, x:{l:'p.x',u:'',min:0,max:1100,step:0.5} },
examples:[
  {id:'heights',set:{mu:150,sd:8,x:165}},
  {id:'marks',set:{mu:60,sd:12,x:84}},
  {id:'bottles',set:{mu:500,sd:4,x:492}},
  {id:'balls',set:{mu:160,sd:1.5,x:163}}
],
calc(p){ const z=(p.x-p.mu)/p.sd, b=Phi(z); return {z,b,a:1-b}; },
vals(p,r,ex){ const u=exT(this,ex,'u'), w=v=>fmt(v,2)+(u?' '+u:'');
  return [[exT(this,ex,'what')+': '+tx('p.mu'),w(p.mu)],[tx('p.sd'),w(p.sd)],[tx('p.x'),w(p.x)],['z = (x − μ) ÷ σ',fmt(r.z,2)],[tx('v.below'),pc(r.b)],[tx('v.above'),pc(r.a)],['μ ± σ (68 %)',w(p.mu-p.sd)+' – '+w(p.mu+p.sd)],['μ ± 2σ (95 %)',w(p.mu-2*p.sd)+' – '+w(p.mu+2*p.sd)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const u=exT(this,ex,'u'), w=v=>fmt(v,2)+(u?' '+u:''), S=(k,v)=>tx('sw.'+k,v), P=v=>v<0.00001?S('p.lt'):v>0.99999?S('p.gt'):S('p.ab',{v:pc(v)}), m=v=>fmt(v,2).replace(/^-/,'−'), id=ex.id, out=[];
  out.push(S('q.'+id)+' '+S('q',{mu:w(p.mu),sd:w(p.sd),x:w(p.x)}));
  out.push(S('bell')+' '+(p.mu-p.sd>=0?S('r68',{a:w(p.mu-p.sd),b:w(p.mu+p.sd)}):S('r68s')));
  out.push(Math.abs(r.z)<0.005?S('z0',{x:w(p.x)}):S(r.z>0?'z.up':'z.dn',{xv:fmt(p.x,2),mv:fmt(p.mu,2),d:m(p.x-p.mu),sv:fmt(p.sd,2),z:m(r.z),x:w(p.x),az:fmt(Math.abs(r.z),2)}));
  out.push(Math.abs(r.z)<0.005?S('half'):S('frac',{b:P(r.b),x:w(p.x),a:P(r.a)})+(Math.abs(r.z)>3?' '+S('rare'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const u=exT(this,ex,'u'), w=v=>fmt(v,2)+(u?' '+u:''), o={mu:w(p.mu),sd:w(p.sd),x:w(p.x),z:fmt(r.z,2),b:pc(r.b),a:pc(r.a),lo:w(p.mu-p.sd),hi:w(p.mu+p.sd),lo2:w(p.mu-2*p.sd),hi2:w(p.mu+2*p.sd)};
  return [tx('t1',o),tx(r.z>=0?'t2a':'t2b',o),tx('t3',o),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const mu=p.mu, sd=p.sd, X0=60, X1=900, base=470, top=165, u=exT(this,ex,'u'), ph=t>=999?1:(t%7)/7;
  const zx=z=>X0+(z+4)/8*(X1-X0), f=z=>Math.exp(-z*z/2), Y=z=>base-f(z)*(base-top);
  c.save();
  // ---- picture of the example (top left) ----
  const sh=t>=999?0:Math.floor(t*1.2)%JIT.length;
  for(let i=0;i<6;i++){ const j=JIT[(i+sh)%JIT.length], px=40+i*62;
    if(ex.id==='heights'){ const s=clamp(0.75+j*0.12,0.45,1.1); person(c,px+20,140,s,j>1?THEME.force:j<-1?THEME.vel:THEME.muted); }
    else if(ex.id==='marks'){ c.fillStyle='#fafafa'; c.fillRect(px,40,46,62); c.strokeStyle='#90a4ae'; c.lineWidth=1; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(px+6,56+k*11); c.lineTo(px+40,56+k*11); c.stroke(); }
      c.fillStyle='#d32f2f'; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(fmt(clamp(Math.round(mu+j*sd),0,1e4)),px+23,118); }
    else if(ex.id==='bottles'){ const lv=clamp(0.6+j*0.12,0.25,0.95); c.fillStyle='rgba(144,202,249,0.35)'; c.fillRect(px+8,50,30,80); c.fillStyle='#42a5f5'; c.fillRect(px+8,50+80*(1-lv),30,80*lv); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(px+8,50,30,80); c.fillStyle='#e53935'; c.fillRect(px+16,38,14,12); }
    else { const rad=clamp(14+j*1.6,9,20); c.fillStyle='#b71c1c'; c.beginPath(); c.arc(px+23,95,rad,0,7); c.fill(); c.strokeStyle='#ffecb3'; c.lineWidth=1.5; c.beginPath(); c.arc(px+23,95,rad*0.7,-0.6,0.6); c.stroke(); c.beginPath(); c.arc(px+23,95,rad*0.7,Math.PI-0.6,Math.PI+0.6); c.stroke(); } }
  // ---- σ bands under the curve ----
  const band=(z1,z2,col)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(zx(z1),base); for(let z=z1;z<=z2+1e-9;z+=0.05) c.lineTo(zx(z),Y(z)); c.lineTo(zx(z2),base); c.closePath(); c.fill(); };
  band(-3,3,'rgba(57,208,255,0.10)'); band(-2,2,'rgba(57,208,255,0.16)'); band(-1,1,'rgba(57,208,255,0.24)');
  // area below x, filling in
  const zc=clamp(r.z,-4,4), zf=t>=999?zc:-4+(zc+4)*clamp(ph*1.4,0,1);
  if(zf>-4) band(-4,zf,'rgba(255,95,168,0.40)');
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); for(let z=-4;z<=4.001;z+=0.05) z>-4?c.lineTo(zx(z),Y(z)):c.moveTo(zx(z),Y(z)); c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X0,base); c.lineTo(X1,base); c.stroke();
  c.font='700 13px '+CF; c.textAlign='center'; c.fillStyle=THEME.muted;
  for(let k=-3;k<=3;k++){ c.beginPath(); c.moveTo(zx(k),base); c.lineTo(zx(k),base+6); c.stroke(); c.fillText(fmt(mu+k*sd,2),zx(k),base+20); c.fillText(k===0?'μ':(k>0?'+':'−')+(Math.abs(k)>1?Math.abs(k):'')+'σ',zx(k),base+36); }
  c.fillStyle=THEME.ink; [['34 %',-0.5],['34 %',0.5],['13.5 %',-1.5],['13.5 %',1.5],['2.35 %',-2.5],['2.35 %',2.5]].forEach(([s,z])=>c.fillText(s,zx(z),base-12));
  c.strokeStyle=THEME.good; c.lineWidth=2; c.setLineDash([7,6]); c.beginPath(); c.moveTo(zx(0),base); c.lineTo(zx(0),top-6); c.stroke(); c.setLineDash([]);
  const xx=zx(zc); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(xx,base); c.lineTo(xx,Math.min(Y(zc)-20,262)); c.stroke();
  label(c,'μ = '+fmt(mu,2)+(u?' '+u:''),zx(0),top-22,THEME.good,15);
  label(c,'x = '+fmt(p.x,2)+(u?' '+u:'')+' (z = '+fmt(r.z,2)+')',zc>=0?xx+10:xx-10,250,THEME.force,15,zc>=0?'left':'right');
  label(c,tx('c.below')+' '+pc(r.b),zx(-3.2),top+40,THEME.force,14);
  // ---- readout ----
  readout(c,[`z = (${fmt(p.x,2)} − ${fmt(mu,2)}) ÷ ${fmt(sd,2)} = ${fmt(r.z,2)}`,`P(X < x) = ${pc(r.b)}`,`P(X > x) = ${pc(r.a)}`,'68 % · 95 % · 99.7 %'],W-370,16);
  c.restore();
},
problems(p,r,ex){
  const u=exT(this,ex,'u'), w=v=>fmt(v,2)+(u?' '+u:'');
  const cur={from:true,q:tx('q1',{what:exT(this,ex,'what'),mu:w(p.mu),sd:w(p.sd),x:w(p.x)}),steps:[`z = (${fmt(p.x,2)} − ${fmt(p.mu,2)}) ÷ ${fmt(p.sd,2)} = ${fmt(r.z,2)}`,`P(z < ${fmt(r.z,2)}) ≈ ${fmt(r.b,4)}`,`P(z > ${fmt(r.z,2)}) = 1 − ${fmt(r.b,4)} = ${fmt(r.a,4)}`],ans:`${pc(r.b)} · ${pc(r.a)}`};
  const m2=pick([50,60,70]), s2=pick([5,8,10]), k2=pick([-2,-1.5,-1,0.5,1,1.5,2,2.5]), x2=m2+s2*k2;
  const q2={q:tx('q2',{m:m2,s:s2,x:fmt(x2)}),steps:['z = (x − μ) ÷ σ',`z = (${fmt(x2)} − ${m2}) ÷ ${s2} = ${fmt(k2,2)}`],ans:`z = ${fmt(k2,2)}`};
  const m3=pick([140,150,160]), s3=pick([5,6,8]), k3=pick([1,2,3]), p3=[68,95,99.7][k3-1];
  const q3={q:tx('q3',{m:m3,s:s3,p:p3}),steps:[tx('s3a',{k:k3,p:p3}),`${m3} − ${k3} × ${s3} = ${m3-k3*s3}, ${m3} + ${k3} × ${s3} = ${m3+k3*s3}`],ans:`${m3-k3*s3} cm – ${m3+k3*s3} cm`};
  const m4=pick([250,500,1000]), s4=pick([2,4,5]), k4=pick([1,2]), x4=m4+s4*k4, a4=k4===1?16:2.5;
  const q4={q:tx('q4',{m:m4,s:s4,x:x4}),steps:[`z = (${x4} − ${m4}) ÷ ${s4} = ${k4}`,k4===1?'(100 % − 68 %) ÷ 2 = 16 %':'(100 % − 95 %) ÷ 2 = 2.5 %'],ans:`≈ ${a4} %`};
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(); const got={}; const order=['mu','sd','x'];
  const last=(s,list)=>Math.max(-1,...(list||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ if(n.kind==='used') return; const bef=low.slice(Math.max(0,n.at-26),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trimStart().slice(0,22);
    const sc={mu:last(bef,K.mw),sd:Math.max(last(bef,K.sw),/σ\s*=?\s*$/.test(bef)?99:-1),x:Math.max(last(bef,K.xw),x.has(aft,K.xa)?0:-1)};
    let k=Object.keys(sc).filter(k=>!got[k]&&sc[k]>=0).sort((a,b)=>sc[b]-sc[a])[0];
    if(!k){ if(n.kind&&n.kind!=='volume'&&n.kind!=='mass'&&n.kind!=='length') return; k=order.find(o=>!got[o]); } if(!k) return;
    n.kind='used'; got[k]=1; setP(k,n.v); }); },
tests:[
  ["en","normal distribution: heights of students, mean 150 cm, standard deviation 8 cm, taller than 165 cm","heights",{"mu":150,"sd":8,"x":165}],
  ["en","bell curve of exam marks: mean 60, SD 12, how many score above 84?","marks",{"mu":60,"sd":12,"x":84}],
  ["en","factory bottles normally distributed: mean 500 ml, sd 4 ml, less than 492 ml","bottles",{"mu":500,"sd":4,"x":492}],
  ["en","cricket ball weights: normal distribution with mean 160 g and SD 1.5 g, heavier than 163 g","balls",{"mu":160,"sd":1.5,"x":163}],
  ["es","distribución normal: estaturas de alumnos, media 150 cm, desviación típica 8 cm, más de 165 cm","heights",{"mu":150,"sd":8,"x":165}],
  ["hi","प्रसामान्य बंटन: परीक्षा के अंक, माध्य 60, मानक विचलन 12, 84 से अधिक","marks",{"mu":60,"sd":12,"x":84}],
  ["te","సాధారణ విభాజనం: సీసాలు, సగటు 500 మి.లీ, ప్రామాణిక విచలనం 4 మి.లీ, 492 మి.లీ కంటే తక్కువ","bottles",{"mu":500,"sd":4,"x":492}],
  ["ta","இயல்நிலைப் பரவல்: கிரிக்கெட் பந்தின் எடை, சராசரி 160 கிராம், திட்ட விலக்கம் 1.5 கிராம், 163 கிராமுக்கு மேல்","balls",{"mu":160,"sd":1.5,"x":163}],
  ["kn","ಸಾಮಾನ್ಯ ವಿತರಣೆ: ವಿದ್ಯಾರ್ಥಿಗಳ ಎತ್ತರ, ಸರಾಸರಿ 150 ಸೆಂ.ಮೀ, ಪ್ರಮಾಣಿತ ವಿಚಲನ 8, 165 ಕ್ಕಿಂತ ಹೆಚ್ಚು","heights",{"mu":150,"sd":8,"x":165}]
],
i18n:{
 en:{
   "sw.p.lt":"less than 0.001 %","sw.p.gt":"more than 99.999 %","sw.p.ab":"about {v}","sw.q.heights":"We measure the heights of many students.","sw.q.marks":"A whole class takes an exam.","sw.q.bottles":"A factory machine fills many bottles.","sw.q.balls":"A factory makes many cricket balls.","sw.q":"The <b>mean</b> (average) is {mu}, and the <b>standard deviation</b> (how far values usually are from the average) is {sd}. We ask about the value {x}.","sw.bell":"Most values sit close to the average and fewer lie far away, so the picture looks like a <b>bell</b>.","sw.r68":"About 68 % of values lie between {a} and {b}.","sw.r68s":"About 68 % of values lie within one standard deviation of the average.","sw.z0":"{x} is exactly the average, so it is 0 standard deviations away.","sw.z.up":"Distance from the average: {xv} − {mv} = {d}. Divide by the spread: {d} ÷ {sv} = <b>{z}</b>. This \"z-score\" says {x} is {az} standard deviations above the average.","sw.z.dn":"Distance from the average: {xv} − {mv} = {d}. Divide by the spread: {d} ÷ {sv} = <b>{z}</b>. This \"z-score\" says {x} is {az} standard deviations below the average.","sw.half":"So exactly <b>half</b> (50 %) of values are below it and half are above it.","sw.frac":"So <b>{b}</b> of values are below {x} and {a} are above it.","sw.rare":"That is very rare: it is more than 3 spreads away.","sw.try":"Try it: make the standard deviation smaller and watch the pink area under the bell change as the z-score grows.",
  "name":"Normal Distribution",
  "fsub":"μ = mean, σ = standard deviation; about 68 % of values lie within μ ± σ, 95 % within μ ± 2σ and 99.7 % within μ ± 3σ",
  "idea":"Many measurements cluster round the mean and thin out evenly on both sides, making a bell-shaped curve. The z-score counts how many standard deviations a value is from the mean.",
  "p.mu":"μ: mean","p.sd":"σ: standard deviation","p.x":"x: a value",
  "ex.heights":"🧍 Heights of students","ex.marks":"📝 Exam marks","ex.bottles":"🏭 Bottle volumes in a factory","ex.balls":"🏏 Cricket ball weights",
  "heights.what":"heights of students","heights.u":"cm","marks.what":"exam marks","marks.u":"","bottles.what":"bottle volumes","bottles.u":"mL","balls.what":"cricket ball weights","balls.u":"g",
  "v.below":"fraction below x","v.above":"fraction above x",
  "t1":"Mean {mu}, standard deviation {sd}: about 68 % of values lie between {lo} and {hi}, and 95 % between {lo2} and {hi2}.",
  "t2a":"x = {x} is z = {z} standard deviations above the mean: about {b} lie below it and {a} above it.",
  "t2b":"x = {x} is z = {z}, below the mean: only about {b} lie below it and {a} above it.",
  "t3":"Ask: what happens to the bell if σ gets smaller? It becomes taller and narrower: the values are more alike.",
  "t4.heights":"Most students are near {mu}; very tall or very short students are rare. Doctors use growth charts built on this curve.",
  "t4.marks":"Ask: is a mark of {x} good? It depends on the spread: z = {z} says how it compares with the class.",
  "t4.bottles":"The machine aims at {mu}. Factories check that almost every bottle stays within μ ± 3σ, so customers are not short-changed.",
  "t4.balls":"Match balls must weigh about 156 g to 163 g. With σ = {sd}, about {a} of balls are heavier than {x}.",
  "q1":"On the board: {what} have mean {mu} and standard deviation {sd}. What fraction is below {x}, and what fraction is above it?",
  "q2":"A test has mean {m} and standard deviation {s}. A student scores {x}. Find the z-score.",
  "q3":"Heights of students have mean {m} cm and standard deviation {s} cm. Between which two heights do about {p} % of students lie?",
  "q4":"A machine fills bottles with mean {m} mL and standard deviation {s} mL. About what percent of bottles hold more than {x} mL?",
  "s3a":"About {p} % lie within μ ± {k}σ",
  "c.below":"below x:"
 },
 es:{
   "sw.p.lt":"menos del 0.001 %","sw.p.gt":"más del 99.999 %","sw.p.ab":"cerca del {v}","sw.q.heights":"Medimos la estatura de muchos estudiantes.","sw.q.marks":"Toda una clase hace un examen.","sw.q.bottles":"Una máquina de una fábrica llena muchas botellas.","sw.q.balls":"Una fábrica hace muchas pelotas de críquet.","sw.q":"La <b>media</b> (promedio) es {mu}, y la <b>desviación típica</b> (cuánto se alejan los valores del promedio, normalmente) es {sd}. Preguntamos por el valor {x}.","sw.bell":"La mayoría de los valores están cerca del promedio y pocos quedan lejos, así que el dibujo parece una <b>campana</b>.","sw.r68":"Cerca del 68 % de los valores están entre {a} y {b}.","sw.r68s":"Cerca del 68 % de los valores están a menos de una desviación típica del promedio.","sw.z0":"{x} es exactamente el promedio, así que está a 0 desviaciones típicas.","sw.z.up":"Distancia al promedio: {xv} − {mv} = {d}. Divide entre la dispersión: {d} ÷ {sv} = <b>{z}</b>. Esta \"puntuación z\" dice que {x} está {az} desviaciones típicas por encima del promedio.","sw.z.dn":"Distancia al promedio: {xv} − {mv} = {d}. Divide entre la dispersión: {d} ÷ {sv} = <b>{z}</b>. Esta \"puntuación z\" dice que {x} está {az} desviaciones típicas por debajo del promedio.","sw.half":"Así que exactamente la <b>mitad</b> (50 %) de los valores está por debajo y la mitad por encima.","sw.frac":"Así que <b>{b}</b> de los valores está por debajo de {x} y {a} por encima.","sw.rare":"Eso es muy raro: está a más de 3 desviaciones.","sw.try":"Pruébalo: haz más pequeña la desviación típica y mira cómo cambia el área rosa bajo la campana mientras crece la puntuación z.",
  "name":"Distribución normal",
  "fsub":"μ = media, σ = desviación típica; cerca del 68 % de los valores está en μ ± σ, el 95 % en μ ± 2σ y el 99,7 % en μ ± 3σ",
  "idea":"Muchas medidas se agrupan alrededor de la media y disminuyen por igual a ambos lados, formando una curva en forma de campana. La puntuación z cuenta cuántas desviaciones típicas se aleja un valor de la media.",
  "p.mu":"μ: media","p.sd":"σ: desviación típica","p.x":"x: un valor",
  "ex.heights":"🧍 Estaturas de alumnos","ex.marks":"📝 Notas de un examen","ex.bottles":"🏭 Volumen de botellas en una fábrica","ex.balls":"🏏 Peso de pelotas de críquet",
  "heights.what":"las estaturas de los alumnos","heights.u":"cm","marks.what":"las notas del examen","marks.u":"","bottles.what":"los volúmenes de las botellas","bottles.u":"mL","balls.what":"los pesos de las pelotas","balls.u":"g",
  "v.below":"fracción por debajo de x","v.above":"fracción por encima de x",
  "t1":"Media {mu}, desviación típica {sd}: cerca del 68 % de los valores está entre {lo} y {hi}, y el 95 % entre {lo2} y {hi2}.",
  "t2a":"x = {x} está z = {z} desviaciones típicas por encima de la media: cerca del {b} queda por debajo y el {a} por encima.",
  "t2b":"x = {x} da z = {z}, por debajo de la media: solo cerca del {b} queda por debajo y el {a} por encima.",
  "t3":"Pregunta: ¿qué le pasa a la campana si σ disminuye? Se hace más alta y estrecha: los valores se parecen más.",
  "t4.heights":"La mayoría de los alumnos mide cerca de {mu}; los muy altos o muy bajos son pocos. Los médicos usan tablas de crecimiento basadas en esta curva.",
  "t4.marks":"Pregunta: ¿es buena una nota de {x}? Depende de la dispersión: z = {z} dice cómo se compara con la clase.",
  "t4.bottles":"La máquina apunta a {mu}. Las fábricas comprueban que casi todas las botellas queden dentro de μ ± 3σ para no engañar al cliente.",
  "t4.balls":"Las pelotas de partido deben pesar entre unos 156 g y 163 g. Con σ = {sd}, cerca del {a} pesa más de {x}.",
  "q1":"En la pizarra: {what} tienen media {mu} y desviación típica {sd}. ¿Qué fracción queda por debajo de {x} y qué fracción por encima?",
  "q2":"Un examen tiene media {m} y desviación típica {s}. Un alumno saca {x}. Halla su puntuación z.",
  "q3":"Las estaturas de los alumnos tienen media {m} cm y desviación típica {s} cm. ¿Entre qué dos estaturas está cerca del {p} % de los alumnos?",
  "q4":"Una máquina llena botellas con media {m} mL y desviación típica {s} mL. ¿Qué porcentaje aproximado de botellas tiene más de {x} mL?",
  "s3a":"Cerca del {p} % está en μ ± {k}σ",
  "c.below":"bajo x:"
 },
 hi:{
   "sw.p.lt":"0.001 % से कम","sw.p.gt":"99.999 % से अधिक","sw.p.ab":"लगभग {v}","sw.q.heights":"हम बहुत से विद्यार्थियों की ऊँचाई नापते हैं।","sw.q.marks":"पूरी कक्षा एक परीक्षा देती है।","sw.q.bottles":"कारखाने की एक मशीन बहुत सी बोतलें भरती है।","sw.q.balls":"एक कारखाना बहुत सी क्रिकेट गेंदें बनाता है।","sw.q":"<b>माध्य</b> (औसत) {mu} है, और <b>मानक विचलन</b> (मान आमतौर पर औसत से कितनी दूर होते हैं) {sd} है। हम मान {x} के बारे में पूछते हैं।","sw.bell":"ज़्यादातर मान औसत के पास होते हैं और कम मान दूर, इसलिए चित्र <b>घंटी</b> जैसा दिखता है।","sw.r68":"लगभग 68 % मान {a} और {b} के बीच हैं।","sw.r68s":"लगभग 68 % मान औसत से एक मानक विचलन के भीतर हैं।","sw.z0":"{x} ठीक औसत है, इसलिए यह 0 मानक विचलन दूर है।","sw.z.up":"औसत से दूरी: {xv} − {mv} = {d}। फैलाव से भाग दीजिए: {d} ÷ {sv} = <b>{z}</b>। यह \"z-अंक\" बताता है कि {x} औसत से {az} मानक विचलन ऊपर है।","sw.z.dn":"औसत से दूरी: {xv} − {mv} = {d}। फैलाव से भाग दीजिए: {d} ÷ {sv} = <b>{z}</b>। यह \"z-अंक\" बताता है कि {x} औसत से {az} मानक विचलन नीचे है।","sw.half":"इसलिए ठीक <b>आधे</b> (50 %) मान इससे नीचे और आधे ऊपर हैं।","sw.frac":"इसलिए <b>{b}</b> मान {x} से नीचे हैं और {a} ऊपर हैं।","sw.rare":"यह बहुत दुर्लभ है: यह 3 से अधिक फैलाव दूर है।","sw.try":"करके देखिए: मानक विचलन छोटा कीजिए और z-अंक बढ़ने के साथ घंटी के नीचे गुलाबी क्षेत्र बदलते देखिए।",
  "name":"प्रसामान्य बंटन",
  "fsub":"μ = माध्य, σ = मानक विचलन; लगभग 68 % मान μ ± σ के भीतर, 95 % μ ± 2σ के भीतर और 99.7 % μ ± 3σ के भीतर होते हैं",
  "idea":"कई माप माध्य के आसपास इकट्ठा होते हैं और दोनों ओर बराबर घटते हैं, जिससे घंटी के आकार का वक्र बनता है। z-मान बताता है कि कोई मान माध्य से कितने मानक विचलन दूर है।",
  "p.mu":"μ: माध्य","p.sd":"σ: मानक विचलन","p.x":"x: एक मान",
  "ex.heights":"🧍 विद्यार्थियों की ऊँचाई","ex.marks":"📝 परीक्षा के अंक","ex.bottles":"🏭 कारखाने में बोतलों का आयतन","ex.balls":"🏏 क्रिकेट गेंदों का भार",
  "heights.what":"विद्यार्थियों की ऊँचाई","heights.u":"cm","marks.what":"परीक्षा के अंक","marks.u":"","bottles.what":"बोतलों का आयतन","bottles.u":"mL","balls.what":"क्रिकेट गेंदों का भार","balls.u":"g",
  "v.below":"x से कम का भाग","v.above":"x से अधिक का भाग",
  "t1":"माध्य {mu}, मानक विचलन {sd}: लगभग 68 % मान {lo} और {hi} के बीच, और 95 % मान {lo2} और {hi2} के बीच हैं।",
  "t2a":"x = {x} माध्य से z = {z} मानक विचलन ऊपर है: लगभग {b} मान इससे कम और {a} इससे अधिक हैं।",
  "t2b":"x = {x} पर z = {z}, माध्य से नीचे: केवल लगभग {b} मान इससे कम और {a} इससे अधिक हैं।",
  "t3":"पूछिए: σ छोटा होने पर घंटी का क्या होता है? वह ऊँची और पतली हो जाती है: मान एक-दूसरे के अधिक समान होते हैं।",
  "t4.heights":"अधिकतर विद्यार्थी {mu} के आसपास हैं; बहुत लंबे या बहुत छोटे कम ही होते हैं। डॉक्टर इसी वक्र पर बने वृद्धि चार्ट उपयोग करते हैं।",
  "t4.marks":"पूछिए: क्या {x} अंक अच्छे हैं? यह फैलाव पर निर्भर है: z = {z} बताता है कि कक्षा की तुलना में यह कैसा है।",
  "t4.bottles":"मशीन {mu} का लक्ष्य रखती है। कारखाने जाँचते हैं कि लगभग हर बोतल μ ± 3σ के भीतर रहे, ताकि ग्राहक को कम न मिले।",
  "t4.balls":"मैच की गेंदों का भार लगभग 156 g से 163 g होना चाहिए। σ = {sd} पर लगभग {a} गेंदें {x} से भारी हैं।",
  "q1":"बोर्ड पर: {what} का माध्य {mu} और मानक विचलन {sd} है। {x} से कम कितना भाग है, और इससे अधिक कितना?",
  "q2":"एक परीक्षा का माध्य {m} और मानक विचलन {s} है। एक विद्यार्थी को {x} अंक मिले। z-मान ज्ञात कीजिए।",
  "q3":"विद्यार्थियों की ऊँचाई का माध्य {m} cm और मानक विचलन {s} cm है। लगभग {p} % विद्यार्थी किन दो ऊँचाइयों के बीच हैं?",
  "q4":"एक मशीन बोतलें भरती है: माध्य {m} mL, मानक विचलन {s} mL। लगभग कितने प्रतिशत बोतलों में {x} mL से अधिक है?",
  "s3a":"लगभग {p} % मान μ ± {k}σ के भीतर होते हैं",
  "c.below":"x से कम:"
 },
 te:{
   "sw.p.lt":"0.001 % కన్నా తక్కువ","sw.p.gt":"99.999 % కన్నా ఎక్కువ","sw.p.ab":"సుమారు {v}","sw.q.heights":"చాలా మంది విద్యార్థుల ఎత్తులు కొలుస్తాం.","sw.q.marks":"ఒక తరగతి మొత్తం పరీక్ష రాస్తుంది.","sw.q.bottles":"ఒక కర్మాగార యంత్రం చాలా సీసాలు నింపుతుంది.","sw.q.balls":"ఒక కర్మాగారం చాలా క్రికెట్ బంతులు తయారు చేస్తుంది.","sw.q":"<b>సగటు</b> {mu}, <b>ప్రామాణిక విచలనం</b> (విలువలు సాధారణంగా సగటు నుండి ఎంత దూరంలో ఉంటాయి) {sd}. విలువ {x} గురించి అడుగుతున్నాం.","sw.bell":"చాలా విలువలు సగటుకు దగ్గరగా, కొన్ని మాత్రమే దూరంగా ఉంటాయి, కాబట్టి చిత్రం <b>గంట</b>లా కనిపిస్తుంది.","sw.r68":"సుమారు 68 % విలువలు {a}, {b} మధ్య ఉంటాయి.","sw.r68s":"సుమారు 68 % విలువలు సగటు నుండి ఒక ప్రామాణిక విచలనం లోపల ఉంటాయి.","sw.z0":"{x} సరిగ్గా సగటు, కాబట్టి ఇది 0 ప్రామాణిక విచలనాల దూరం.","sw.z.up":"సగటు నుండి దూరం: {xv} − {mv} = {d}. విస్తరణతో భాగించండి: {d} ÷ {sv} = <b>{z}</b>. ఈ \"z-స్కోరు\" ప్రకారం {x} సగటు కన్నా {az} ప్రామాణిక విచలనాలు పైన ఉంది.","sw.z.dn":"సగటు నుండి దూరం: {xv} − {mv} = {d}. విస్తరణతో భాగించండి: {d} ÷ {sv} = <b>{z}</b>. ఈ \"z-స్కోరు\" ప్రకారం {x} సగటు కన్నా {az} ప్రామాణిక విచలనాలు కింద ఉంది.","sw.half":"కాబట్టి సరిగ్గా <b>సగం</b> (50 %) విలువలు దీని కింద, సగం పైన ఉన్నాయి.","sw.frac":"కాబట్టి <b>{b}</b> విలువలు {x} కన్నా తక్కువ, {a} ఎక్కువ.","sw.rare":"ఇది చాలా అరుదు: ఇది 3 విస్తరణల కన్నా ఎక్కువ దూరంలో ఉంది.","sw.try":"ప్రయత్నించండి: ప్రామాణిక విచలనాన్ని చిన్నది చేసి, z-స్కోరు పెరుగుతుంటే గంట కింద గులాబీ వైశాల్యం మారడం చూడండి.",
  "name":"సాధారణ విభాజనం",
  "fsub":"μ = సగటు, σ = ప్రామాణిక విచలనం; దాదాపు 68 % విలువలు μ ± σ లో, 95 % μ ± 2σ లో, 99.7 % μ ± 3σ లో ఉంటాయి",
  "idea":"చాలా కొలతలు సగటు చుట్టూ గుమిగూడి రెండు వైపులా సమంగా తగ్గుతాయి; దాంతో గంట ఆకార వక్రం ఏర్పడుతుంది. ఒక విలువ సగటు నుంచి ఎన్ని ప్రామాణిక విచలనాల దూరంలో ఉందో z-విలువ చెబుతుంది.",
  "p.mu":"μ: సగటు","p.sd":"σ: ప్రామాణిక విచలనం","p.x":"x: ఒక విలువ",
  "ex.heights":"🧍 విద్యార్థుల ఎత్తులు","ex.marks":"📝 పరీక్ష మార్కులు","ex.bottles":"🏭 కర్మాగారంలో సీసాల ఘనపరిమాణం","ex.balls":"🏏 క్రికెట్ బంతుల బరువు",
  "heights.what":"విద్యార్థుల ఎత్తులు","heights.u":"cm","marks.what":"పరీక్ష మార్కులు","marks.u":"","bottles.what":"సీసాల ఘనపరిమాణాలు","bottles.u":"mL","balls.what":"క్రికెట్ బంతుల బరువులు","balls.u":"g",
  "v.below":"x కంటే తక్కువ భాగం","v.above":"x కంటే ఎక్కువ భాగం",
  "t1":"సగటు {mu}, ప్రామాణిక విచలనం {sd}: దాదాపు 68 % విలువలు {lo}, {hi} మధ్య, 95 % విలువలు {lo2}, {hi2} మధ్య ఉంటాయి.",
  "t2a":"x = {x} సగటు కంటే z = {z} ప్రామాణిక విచలనాలు పైన ఉంది: దాదాపు {b} దాని కంటే తక్కువ, {a} ఎక్కువ.",
  "t2b":"x = {x} వద్ద z = {z}, సగటు కంటే కింద: దాదాపు {b} మాత్రమే దాని కంటే తక్కువ, {a} ఎక్కువ.",
  "t3":"అడగండి: σ తగ్గితే గంటకు ఏమవుతుంది? అది ఎత్తుగా, సన్నగా అవుతుంది: విలువలు ఒకదానికొకటి దగ్గరగా ఉంటాయి.",
  "t4.heights":"చాలామంది విద్యార్థులు {mu} దగ్గర ఉంటారు; చాలా పొడవైనవారు, చాలా పొట్టివారు అరుదు. వైద్యులు ఈ వక్రంపై ఆధారపడిన పెరుగుదల పట్టికలు వాడతారు.",
  "t4.marks":"అడగండి: {x} మార్కులు మంచివేనా? అది వ్యాప్తిపై ఆధారపడుతుంది: తరగతితో పోలిస్తే ఎలా ఉందో z = {z} చెబుతుంది.",
  "t4.bottles":"యంత్రం {mu} లక్ష్యంగా నింపుతుంది. దాదాపు ప్రతి సీసా μ ± 3σ లోపల ఉండేలా కర్మాగారాలు తనిఖీ చేస్తాయి, వినియోగదారుకు తక్కువ రాకుండా.",
  "t4.balls":"మ్యాచ్ బంతుల బరువు దాదాపు 156 g నుంచి 163 g ఉండాలి. σ = {sd} అయితే దాదాపు {a} బంతులు {x} కంటే బరువు.",
  "q1":"బోర్డుపై: {what} సగటు {mu}, ప్రామాణిక విచలనం {sd}. {x} కంటే తక్కువ ఎంత భాగం, ఎక్కువ ఎంత భాగం?",
  "q2":"ఒక పరీక్షలో సగటు {m}, ప్రామాణిక విచలనం {s}. ఒక విద్యార్థికి {x} మార్కులు వచ్చాయి. z-విలువ కనుగొనండి.",
  "q3":"విద్యార్థుల ఎత్తుల సగటు {m} cm, ప్రామాణిక విచలనం {s} cm. దాదాపు {p} % విద్యార్థులు ఏ రెండు ఎత్తుల మధ్య ఉంటారు?",
  "q4":"ఒక యంత్రం సీసాలను సగటు {m} mL, ప్రామాణిక విచలనం {s} mL తో నింపుతుంది. దాదాపు ఎంత శాతం సీసాల్లో {x} mL కంటే ఎక్కువ ఉంటుంది?",
  "s3a":"దాదాపు {p} % విలువలు μ ± {k}σ లోపల ఉంటాయి",
  "c.below":"x కంటే తక్కువ:"
 },
 ta:{
   "sw.p.lt":"0.001 % என்பதைவிடக் குறைவு","sw.p.gt":"99.999 % என்பதைவிட அதிகம்","sw.p.ab":"சுமார் {v}","sw.q.heights":"பல மாணவர்களின் உயரங்களை அளக்கிறோம்.","sw.q.marks":"ஒரு வகுப்பு முழுவதும் தேர்வு எழுதுகிறது.","sw.q.bottles":"ஒரு தொழிற்சாலை இயந்திரம் பல பாட்டில்களை நிரப்புகிறது.","sw.q.balls":"ஒரு தொழிற்சாலை பல கிரிக்கெட் பந்துகளைச் செய்கிறது.","sw.q":"<b>சராசரி</b> {mu}, <b>திட்ட விலக்கம்</b> (மதிப்புகள் பொதுவாகச் சராசரியிலிருந்து எவ்வளவு தொலைவில் உள்ளன) {sd}. மதிப்பு {x} பற்றிக் கேட்கிறோம்.","sw.bell":"பெரும்பாலான மதிப்புகள் சராசரிக்கு அருகிலும் சில மட்டுமே தொலைவிலும் இருப்பதால், படம் ஒரு <b>மணி</b> போலத் தெரிகிறது.","sw.r68":"சுமார் 68 % மதிப்புகள் {a}, {b} இடையே உள்ளன.","sw.r68s":"சுமார் 68 % மதிப்புகள் சராசரியிலிருந்து ஒரு திட்ட விலக்கத்திற்குள் உள்ளன.","sw.z0":"{x} சரியாகச் சராசரி, எனவே அது 0 திட்ட விலக்கத் தொலைவு.","sw.z.up":"சராசரியிலிருந்து தொலைவு: {xv} − {mv} = {d}. பரவலால் வகுக்கவும்: {d} ÷ {sv} = <b>{z}</b>. இந்த \"z-மதிப்பெண்\" படி {x} சராசரியைவிட {az} திட்ட விலக்கங்கள் மேலே உள்ளது.","sw.z.dn":"சராசரியிலிருந்து தொலைவு: {xv} − {mv} = {d}. பரவலால் வகுக்கவும்: {d} ÷ {sv} = <b>{z}</b>. இந்த \"z-மதிப்பெண்\" படி {x} சராசரியைவிட {az} திட்ட விலக்கங்கள் கீழே உள்ளது.","sw.half":"எனவே சரியாகப் <b>பாதி</b> (50 %) மதிப்புகள் இதற்குக் கீழும் பாதி மேலும் உள்ளன.","sw.frac":"எனவே <b>{b}</b> மதிப்புகள் {x} என்பதற்குக் கீழும், {a} மேலும் உள்ளன.","sw.rare":"இது மிக அரிது: இது 3 பரவல்களுக்கு மேல் தொலைவில் உள்ளது.","sw.try":"செய்து பாருங்கள்: திட்ட விலக்கத்தைச் சிறியதாக்கி, z-மதிப்பெண் வளரும்போது மணியின் கீழுள்ள இளஞ்சிவப்புப் பரப்பு மாறுவதைப் பாருங்கள்.",
  "name":"இயல்நிலைப் பரவல்",
  "fsub":"μ = சராசரி, σ = திட்ட விலக்கம்; ஏறக்குறைய 68 % மதிப்புகள் μ ± σ-க்குள், 95 % μ ± 2σ-க்குள், 99.7 % μ ± 3σ-க்குள் இருக்கும்",
  "idea":"பல அளவீடுகள் சராசரியைச் சுற்றிக் குவிந்து இருபுறமும் சமமாகக் குறைகின்றன; இதனால் மணி வடிவ வளைவரை உருவாகிறது. ஒரு மதிப்பு சராசரியிலிருந்து எத்தனை திட்ட விலக்கங்கள் தொலைவில் உள்ளது என்பதை z-மதிப்பு கூறும்.",
  "p.mu":"μ: சராசரி","p.sd":"σ: திட்ட விலக்கம்","p.x":"x: ஒரு மதிப்பு",
  "ex.heights":"🧍 மாணவர்களின் உயரம்","ex.marks":"📝 தேர்வு மதிப்பெண்கள்","ex.bottles":"🏭 தொழிற்சாலையில் புட்டிகளின் கனஅளவு","ex.balls":"🏏 கிரிக்கெட் பந்துகளின் எடை",
  "heights.what":"மாணவர்களின் உயரங்கள்","heights.u":"cm","marks.what":"தேர்வு மதிப்பெண்கள்","marks.u":"","bottles.what":"புட்டிகளின் கனஅளவுகள்","bottles.u":"mL","balls.what":"கிரிக்கெட் பந்துகளின் எடைகள்","balls.u":"g",
  "v.below":"x-க்குக் கீழ் உள்ள பங்கு","v.above":"x-க்கு மேல் உள்ள பங்கு",
  "t1":"சராசரி {mu}, திட்ட விலக்கம் {sd}: ஏறக்குறைய 68 % மதிப்புகள் {lo}-க்கும் {hi}-க்கும் இடையில், 95 % மதிப்புகள் {lo2}-க்கும் {hi2}-க்கும் இடையில்.",
  "t2a":"x = {x} சராசரியை விட z = {z} திட்ட விலக்கங்கள் மேலே: ஏறக்குறைய {b} அதற்குக் கீழ், {a} மேல்.",
  "t2b":"x = {x}-இல் z = {z}, சராசரிக்குக் கீழே: ஏறக்குறைய {b} மட்டுமே அதற்குக் கீழ், {a} மேல்.",
  "t3":"கேளுங்கள்: σ குறைந்தால் மணிக்கு என்ன ஆகும்? அது உயரமாகவும் ஒடுக்கமாகவும் ஆகும்: மதிப்புகள் ஒன்றுக்கொன்று நெருக்கமாக இருக்கும்.",
  "t4.heights":"பெரும்பாலான மாணவர்கள் {mu} அருகில் உள்ளனர்; மிக உயரமானவர்களும் மிகக் குட்டையானவர்களும் அரிது. மருத்துவர்கள் இந்த வளைவரையை அடிப்படையாகக் கொண்ட வளர்ச்சி அட்டவணைகளைப் பயன்படுத்துகின்றனர்.",
  "t4.marks":"கேளுங்கள்: {x} மதிப்பெண் நல்லதா? அது பரவலைப் பொறுத்தது: வகுப்போடு ஒப்பிட்டால் எப்படி என்பதை z = {z} கூறும்.",
  "t4.bottles":"இயந்திரம் {mu}-ஐ இலக்காகக் கொள்கிறது. ஏறக்குறைய ஒவ்வொரு புட்டியும் μ ± 3σ-க்குள் இருப்பதைத் தொழிற்சாலைகள் சரிபார்க்கின்றன; வாடிக்கையாளருக்குக் குறையாமல் இருக்க.",
  "t4.balls":"போட்டிப் பந்துகள் ஏறக்குறைய 156 g முதல் 163 g எடை இருக்க வேண்டும். σ = {sd} எனில் ஏறக்குறைய {a} பந்துகள் {x}-ஐ விட எடை அதிகம்.",
  "q1":"பலகையில்: {what} சராசரி {mu}, திட்ட விலக்கம் {sd}. {x}-க்குக் கீழ் எவ்வளவு பங்கு, மேல் எவ்வளவு பங்கு?",
  "q2":"ஒரு தேர்வின் சராசரி {m}, திட்ட விலக்கம் {s}. ஒரு மாணவர் {x} பெறுகிறார். z-மதிப்பைக் காண்க.",
  "q3":"மாணவர்களின் உயரச் சராசரி {m} cm, திட்ட விலக்கம் {s} cm. ஏறக்குறைய {p} % மாணவர்கள் எந்த இரண்டு உயரங்களுக்கு இடையில் இருப்பர்?",
  "q4":"ஓர் இயந்திரம் புட்டிகளைச் சராசரி {m} mL, திட்ட விலக்கம் {s} mL உடன் நிரப்புகிறது. ஏறக்குறைய எத்தனை சதவீதப் புட்டிகளில் {x} mL-க்கு மேல் இருக்கும்?",
  "s3a":"ஏறக்குறைய {p} % மதிப்புகள் μ ± {k}σ-க்குள் இருக்கும்",
  "c.below":"x-க்குக் கீழ்:"
 },
 kn:{
   "sw.p.lt":"0.001 % ಕ್ಕಿಂತ ಕಡಿಮೆ","sw.p.gt":"99.999 % ಕ್ಕಿಂತ ಹೆಚ್ಚು","sw.p.ab":"ಸುಮಾರು {v}","sw.q.heights":"ಅನೇಕ ವಿದ್ಯಾರ್ಥಿಗಳ ಎತ್ತರಗಳನ್ನು ಅಳೆಯುತ್ತೇವೆ.","sw.q.marks":"ಇಡೀ ತರಗತಿ ಒಂದು ಪರೀಕ್ಷೆ ಬರೆಯುತ್ತದೆ.","sw.q.bottles":"ಕಾರ್ಖಾನೆಯ ಒಂದು ಯಂತ್ರ ಅನೇಕ ಬಾಟಲಿಗಳನ್ನು ತುಂಬುತ್ತದೆ.","sw.q.balls":"ಒಂದು ಕಾರ್ಖಾನೆ ಅನೇಕ ಕ್ರಿಕೆಟ್ ಚೆಂಡುಗಳನ್ನು ತಯಾರಿಸುತ್ತದೆ.","sw.q":"<b>ಸರಾಸರಿ</b> {mu}, <b>ಪ್ರಮಾಣಿತ ವಿಚಲನ</b> (ಮೌಲ್ಯಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಸರಾಸರಿಯಿಂದ ಎಷ್ಟು ದೂರ ಇರುತ್ತವೆ) {sd}. ಮೌಲ್ಯ {x} ಬಗ್ಗೆ ಕೇಳುತ್ತೇವೆ.","sw.bell":"ಹೆಚ್ಚಿನ ಮೌಲ್ಯಗಳು ಸರಾಸರಿಯ ಹತ್ತಿರ ಮತ್ತು ಕೆಲವೇ ದೂರದಲ್ಲಿ ಇರುವುದರಿಂದ, ಚಿತ್ರ ಒಂದು <b>ಗಂಟೆ</b>ಯಂತೆ ಕಾಣುತ್ತದೆ.","sw.r68":"ಸುಮಾರು 68 % ಮೌಲ್ಯಗಳು {a} ಮತ್ತು {b} ನಡುವೆ ಇವೆ.","sw.r68s":"ಸುಮಾರು 68 % ಮೌಲ್ಯಗಳು ಸರಾಸರಿಯಿಂದ ಒಂದು ಪ್ರಮಾಣಿತ ವಿಚಲನದ ಒಳಗೆ ಇವೆ.","sw.z0":"{x} ಸರಿಯಾಗಿ ಸರಾಸರಿ, ಆದ್ದರಿಂದ ಅದು 0 ಪ್ರಮಾಣಿತ ವಿಚಲನಗಳಷ್ಟು ದೂರ.","sw.z.up":"ಸರಾಸರಿಯಿಂದ ದೂರ: {xv} − {mv} = {d}. ಹರಡುವಿಕೆಯಿಂದ ಭಾಗಿಸಿ: {d} ÷ {sv} = <b>{z}</b>. ಈ \"z-ಅಂಕ\" ಪ್ರಕಾರ {x} ಸರಾಸರಿಗಿಂತ {az} ಪ್ರಮಾಣಿತ ವಿಚಲನಗಳಷ್ಟು ಮೇಲಿದೆ.","sw.z.dn":"ಸರಾಸರಿಯಿಂದ ದೂರ: {xv} − {mv} = {d}. ಹರಡುವಿಕೆಯಿಂದ ಭಾಗಿಸಿ: {d} ÷ {sv} = <b>{z}</b>. ಈ \"z-ಅಂಕ\" ಪ್ರಕಾರ {x} ಸರಾಸರಿಗಿಂತ {az} ಪ್ರಮಾಣಿತ ವಿಚಲನಗಳಷ್ಟು ಕೆಳಗಿದೆ.","sw.half":"ಆದ್ದರಿಂದ ಸರಿಯಾಗಿ <b>ಅರ್ಧ</b> (50 %) ಮೌಲ್ಯಗಳು ಇದರ ಕೆಳಗೆ ಮತ್ತು ಅರ್ಧ ಮೇಲೆ ಇವೆ.","sw.frac":"ಆದ್ದರಿಂದ <b>{b}</b> ಮೌಲ್ಯಗಳು {x} ಗಿಂತ ಕೆಳಗೆ ಮತ್ತು {a} ಮೇಲೆ ಇವೆ.","sw.rare":"ಇದು ಬಹಳ ಅಪರೂಪ: ಇದು 3 ಹರಡುವಿಕೆಗಳಿಗಿಂತ ಹೆಚ್ಚು ದೂರದಲ್ಲಿದೆ.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಪ್ರಮಾಣಿತ ವಿಚಲನವನ್ನು ಚಿಕ್ಕದಾಗಿಸಿ, z-ಅಂಕ ಬೆಳೆದಂತೆ ಗಂಟೆಯ ಕೆಳಗಿನ ಗುಲಾಬಿ ಪ್ರದೇಶ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಾಮಾನ್ಯ ವಿತರಣೆ",
  "fsub":"μ = ಸರಾಸರಿ, σ = ಪ್ರಮಾಣಿತ ವಿಚಲನ; ಸುಮಾರು 68 % ಮೌಲ್ಯಗಳು μ ± σ ಒಳಗೆ, 95 % μ ± 2σ ಒಳಗೆ, 99.7 % μ ± 3σ ಒಳಗೆ ಇರುತ್ತವೆ",
  "idea":"ಅನೇಕ ಅಳತೆಗಳು ಸರಾಸರಿಯ ಸುತ್ತ ಗುಂಪಾಗಿ ಎರಡೂ ಕಡೆ ಸಮವಾಗಿ ಕಡಿಮೆಯಾಗುತ್ತವೆ; ಇದರಿಂದ ಗಂಟೆಯಾಕಾರದ ವಕ್ರ ಮೂಡುತ್ತದೆ. ಒಂದು ಮೌಲ್ಯ ಸರಾಸರಿಯಿಂದ ಎಷ್ಟು ಪ್ರಮಾಣಿತ ವಿಚಲನ ದೂರ ಇದೆ ಎಂದು z-ಮೌಲ್ಯ ಹೇಳುತ್ತದೆ.",
  "p.mu":"μ: ಸರಾಸರಿ","p.sd":"σ: ಪ್ರಮಾಣಿತ ವಿಚಲನ","p.x":"x: ಒಂದು ಮೌಲ್ಯ",
  "ex.heights":"🧍 ವಿದ್ಯಾರ್ಥಿಗಳ ಎತ್ತರ","ex.marks":"📝 ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು","ex.bottles":"🏭 ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಬಾಟಲಿಗಳ ಘನಫಲ","ex.balls":"🏏 ಕ್ರಿಕೆಟ್ ಚೆಂಡುಗಳ ತೂಕ",
  "heights.what":"ವಿದ್ಯಾರ್ಥಿಗಳ ಎತ್ತರಗಳು","heights.u":"cm","marks.what":"ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು","marks.u":"","bottles.what":"ಬಾಟಲಿಗಳ ಘನಫಲಗಳು","bottles.u":"mL","balls.what":"ಕ್ರಿಕೆಟ್ ಚೆಂಡುಗಳ ತೂಕಗಳು","balls.u":"g",
  "v.below":"x ಗಿಂತ ಕಡಿಮೆ ಭಾಗ","v.above":"x ಗಿಂತ ಹೆಚ್ಚು ಭಾಗ",
  "t1":"ಸರಾಸರಿ {mu}, ಪ್ರಮಾಣಿತ ವಿಚಲನ {sd}: ಸುಮಾರು 68 % ಮೌಲ್ಯಗಳು {lo} ಮತ್ತು {hi} ನಡುವೆ, 95 % ಮೌಲ್ಯಗಳು {lo2} ಮತ್ತು {hi2} ನಡುವೆ.",
  "t2a":"x = {x} ಸರಾಸರಿಗಿಂತ z = {z} ಪ್ರಮಾಣಿತ ವಿಚಲನ ಮೇಲಿದೆ: ಸುಮಾರು {b} ಅದಕ್ಕಿಂತ ಕಡಿಮೆ, {a} ಹೆಚ್ಚು.",
  "t2b":"x = {x} ನಲ್ಲಿ z = {z}, ಸರಾಸರಿಗಿಂತ ಕೆಳಗೆ: ಸುಮಾರು {b} ಮಾತ್ರ ಅದಕ್ಕಿಂತ ಕಡಿಮೆ, {a} ಹೆಚ್ಚು.",
  "t3":"ಕೇಳಿ: σ ಚಿಕ್ಕದಾದರೆ ಗಂಟೆಗೆ ಏನಾಗುತ್ತದೆ? ಅದು ಎತ್ತರ ಮತ್ತು ಕಿರಿದಾಗುತ್ತದೆ: ಮೌಲ್ಯಗಳು ಒಂದಕ್ಕೊಂದು ಹತ್ತಿರವಾಗುತ್ತವೆ.",
  "t4.heights":"ಹೆಚ್ಚಿನ ವಿದ್ಯಾರ್ಥಿಗಳು {mu} ಹತ್ತಿರ ಇರುತ್ತಾರೆ; ತುಂಬಾ ಎತ್ತರದವರು ಅಥವಾ ತುಂಬಾ ಕುಳ್ಳರು ಅಪರೂಪ. ವೈದ್ಯರು ಈ ವಕ್ರವನ್ನು ಆಧರಿಸಿದ ಬೆಳವಣಿಗೆ ಪಟ್ಟಿಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.",
  "t4.marks":"ಕೇಳಿ: {x} ಅಂಕ ಒಳ್ಳೆಯದೇ? ಅದು ಹರಡುವಿಕೆಯನ್ನು ಅವಲಂಬಿಸಿದೆ: ತರಗತಿಗೆ ಹೋಲಿಸಿದರೆ ಹೇಗಿದೆ ಎಂದು z = {z} ಹೇಳುತ್ತದೆ.",
  "t4.bottles":"ಯಂತ್ರ {mu} ಗುರಿಯಾಗಿ ತುಂಬುತ್ತದೆ. ಬಹುತೇಕ ಪ್ರತಿ ಬಾಟಲಿಯೂ μ ± 3σ ಒಳಗಿರುವಂತೆ ಕಾರ್ಖಾನೆಗಳು ಪರೀಕ್ಷಿಸುತ್ತವೆ, ಗ್ರಾಹಕರಿಗೆ ಕಡಿಮೆ ಸಿಗದಂತೆ.",
  "t4.balls":"ಪಂದ್ಯದ ಚೆಂಡುಗಳು ಸುಮಾರು 156 g ರಿಂದ 163 g ತೂಕವಿರಬೇಕು. σ = {sd} ಆದರೆ ಸುಮಾರು {a} ಚೆಂಡುಗಳು {x} ಗಿಂತ ಭಾರ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {what} ಸರಾಸರಿ {mu}, ಪ್ರಮಾಣಿತ ವಿಚಲನ {sd}. {x} ಗಿಂತ ಕಡಿಮೆ ಎಷ್ಟು ಭಾಗ, ಹೆಚ್ಚು ಎಷ್ಟು ಭಾಗ?",
  "q2":"ಒಂದು ಪರೀಕ್ಷೆಯ ಸರಾಸರಿ {m}, ಪ್ರಮಾಣಿತ ವಿಚಲನ {s}. ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ {x} ಅಂಕ ಪಡೆದನು. z-ಮೌಲ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ವಿದ್ಯಾರ್ಥಿಗಳ ಎತ್ತರದ ಸರಾಸರಿ {m} cm, ಪ್ರಮಾಣಿತ ವಿಚಲನ {s} cm. ಸುಮಾರು {p} % ವಿದ್ಯಾರ್ಥಿಗಳು ಯಾವ ಎರಡು ಎತ್ತರಗಳ ನಡುವೆ ಇರುತ್ತಾರೆ?",
  "q4":"ಒಂದು ಯಂತ್ರ ಬಾಟಲಿಗಳನ್ನು ಸರಾಸರಿ {m} mL, ಪ್ರಮಾಣಿತ ವಿಚಲನ {s} mL ನೊಂದಿಗೆ ತುಂಬುತ್ತದೆ. ಸುಮಾರು ಎಷ್ಟು ಶೇಕಡಾ ಬಾಟಲಿಗಳಲ್ಲಿ {x} mL ಗಿಂತ ಹೆಚ್ಚು ಇರುತ್ತದೆ?",
  "s3a":"ಸುಮಾರು {p} % ಮೌಲ್ಯಗಳು μ ± {k}σ ಒಳಗೆ ಇರುತ್ತವೆ",
  "c.below":"x ಗಿಂತ ಕಡಿಮೆ:"
 }
},
// words a teacher may type: law = the topic, ex.<id> = each example; normw = route boost; the other groups are read by parse()
kw:{
  en:{law:["normal distribution","bell curve","standard deviation","normally distributed","z-score"],
    ex:{heights:["heights of students","taller","height"],marks:["exam marks","score above","scores"],bottles:["bottle","factory","filling machine"],balls:["cricket ball","ball weight","heavier"]},
    param:{sd:["deviation"]},
    normw:["normal distribution","bell curve","bell-shaped","standard deviation","normally distributed","z-score","z score"],
    mw:["mean","average","μ"],sw:["sd","standard deviation","σ","spread"],xw:["above","below","taller","shorter","heavier","lighter","more than","less than","over","under","score","x ="],xa:["or more","or less","or above","and above"]},
  es:{law:["distribución normal","campana de gauss","desviación típica","desviación estándar"],
    ex:{heights:["estatura","altura de alumnos"],marks:["notas","examen"],bottles:["botella","fábrica"],balls:["pelota de críquet","pelotas de críquet"]},
    normw:["distribución normal","campana de gauss","desviación típica","desviación estándar"],
    mw:["media","promedio"],sw:["desviación"],xw:["más de","menos de","por encima","por debajo","mayor que","menor que"],xa:["o más","o menos"]},
  hi:{law:["प्रसामान्य बंटन","सामान्य बंटन","मानक विचलन","घंटी वक्र"],
    ex:{heights:["ऊँचाई","लंबाई"],marks:["परीक्षा के अंक","अंक"],bottles:["बोतल","कारखान"],balls:["क्रिकेट गेंद","गेंदों का भार"]},
    normw:["प्रसामान्य बंटन","सामान्य बंटन","मानक विचलन","घंटी वक्र"],
    mw:["माध्य","औसत"],sw:["मानक विचलन","विचलन"],xw:["से अधिक","से कम","से ऊपर","से नीचे"],xa:["से अधिक","से कम","से ऊपर","से नीचे"]},
  te:{law:["సాధారణ విభాజన","ప్రామాణిక విచలన","గంట వక్ర"],
    ex:{heights:["ఎత్తులు","విద్యార్థుల ఎత్తు"],marks:["పరీక్ష మార్కులు","మార్కులు"],bottles:["సీసా","కర్మాగార"],balls:["క్రికెట్ బంతు"]},
    normw:["సాధారణ విభాజన","ప్రామాణిక విచలన","గంట వక్ర"],
    mw:["సగటు"],sw:["ప్రామాణిక విచలనం","విచలనం"],xw:["కంటే ఎక్కువ","కంటే తక్కువ"],xa:["కంటే ఎక్కువ","కంటే తక్కువ"]},
  ta:{law:["இயல்நிலைப் பரவல்","இயல்நிலை பரவல்","திட்ட விலக்க","மணி வடிவ"],
    ex:{heights:["உயரம்","உயரங்கள்"],marks:["தேர்வு மதிப்பெண்","மதிப்பெண்கள்"],bottles:["புட்டி","தொழிற்சாலை"],balls:["கிரிக்கெட் பந்"]},
    normw:["இயல்நிலைப் பரவல்","இயல்நிலை பரவல்","திட்ட விலக்க","மணி வடிவ"],
    mw:["சராசரி"],sw:["திட்ட விலக்கம்","விலக்கம்"],xw:["க்கு மேல்","க்குக் கீழ்","விட அதிகம்","விடக் குறைவு"],xa:["க்கு மேல்","கிராமுக்கு மேல்","க்குக் கீழ்","விட அதிகம்","விடக் குறைவு"]},
  kn:{law:["ಸಾಮಾನ್ಯ ವಿತರಣೆ","ಪ್ರಮಾಣಿತ ವಿಚಲನ","ಗಂಟೆಯಾಕಾರ"],
    ex:{heights:["ಎತ್ತರ"],marks:["ಪರೀಕ್ಷೆಯ ಅಂಕ","ಅಂಕಗಳು"],bottles:["ಬಾಟಲಿ","ಕಾರ್ಖಾನೆ"],balls:["ಕ್ರಿಕೆಟ್ ಚೆಂಡು"]},
    normw:["ಸಾಮಾನ್ಯ ವಿತರಣೆ","ಪ್ರಮಾಣಿತ ವಿಚಲನ","ಗಂಟೆಯಾಕಾರ"],
    mw:["ಸರಾಸರಿ"],sw:["ಪ್ರಮಾಣಿತ ವಿಚಲನ","ವಿಚಲನ"],xw:["ಕ್ಕಿಂತ ಹೆಚ್ಚು","ಕ್ಕಿಂತ ಕಡಿಮೆ","ಗಿಂತ ಹೆಚ್ಚು","ಗಿಂತ ಕಡಿಮೆ"],xa:["ಕ್ಕಿಂತ ಹೆಚ್ಚು","ಕ್ಕಿಂತ ಕಡಿಮೆ","ಗಿಂತ ಹೆಚ್ಚು","ಗಿಂತ ಕಡಿಮೆ"]}
}
});
})(window.TB);
