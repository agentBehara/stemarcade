// Viruses vs Bacteria — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. General education only: no medicine doses; "see a doctor" for infections. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='virus', tx=TB.tr(ID);
const K=76;   // pixels per µm in the size drawing (5 µm = 380 px)
const V='(virus|viral|vírus|phage|fago|वायरस|विषाणु|వైరస్|வைரஸ்|ವೈರಸ್)', B='(bacteri|antibiot|vaccin|vacun|common cold|resfriado|curd|yog|जीवाणु|बैक्टीरिया|एंटीबायोटिक|प्रतिजैविक|टीका|ज़ुकाम|जुकाम|दही|బ్యాక్టీరియా|బాక్టీరియా|యాంటీబయాటిక్|టీకా|జలుబు|పెరుగు|பாக்டீரியா|நுண்ணுயிர் எதிர்ப்பி|தடுப்பூசி|சளி|ஜலதோஷ|தயிர்|ಬ್ಯಾಕ್ಟೀರಿಯಾ|ಪ್ರತಿಜೀವಕ|ಲಸಿಕೆ|ನೆಗಡಿ|ಮೊಸರು)';
const sup=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
function virusDot(c,x,y,r,col,t){ c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  if(r>=6){ c.strokeStyle=col; c.lineWidth=Math.max(1,r/8); for(let k=0;k<10;k++){ const a=k*0.628+t*0.3; c.beginPath(); c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r); c.lineTo(x+Math.cos(a)*r*1.35,y+Math.sin(a)*r*1.35); c.stroke();
    c.beginPath(); c.arc(x+Math.cos(a)*r*1.4,y+Math.sin(a)*r*1.4,r/7,0,7); c.fill(); } } }
function rod(c,x,y,L,h,col){ c.fillStyle=col; rr(c,x,y-h/2,L,h,h/2); c.fill(); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=2; c.stroke(); }
TB.topic({
id:ID, subj:'bio', ord:39, short:'100 nm ≪ 2 µm',
hint:[],
// "virus" with bacteria / antibiotic / vaccine / cold / curd words beats immunity, bacterial growth, fermentation and selection
route:[{re:V+'[\\s\\S]*'+B+'|'+B+'[\\s\\S]*'+V, s:8},{re:V, s:3}],
formula:'virus ≈ 20–300 nm  ·  bacterium ≈ 1–5 µm',
fsubRaw:'1 µm = 1000 nm',
params:{ vs:{l:'p.vs',u:'nm',min:20,max:300,step:5}, bs:{l:'p.bs',u:'µm',min:0.5,max:5,step:0.1}, burst:{l:'p.burst',u:'',min:10,max:500,step:10} },
examples:[
  {id:'cold',set:{vs:30,bs:2,burst:100},icon:'🤧'},
  {id:'flu',set:{vs:100,bs:2,burst:300},icon:'💉'},
  {id:'curd',set:{vs:60,bs:3,burst:100},icon:'🥛'},
  {id:'antibiotic',set:{vs:100,bs:1.5,burst:200},icon:'💊'}
],
calc(p){ const k=p.bs*1000/p.vs; return {k,bn:p.bs*1000,b2:p.burst*p.burst}; },
vals(p,r,ex){ return [[tx('p.vs'),fmt(p.vs)+' nm'],[tx('p.bs'),fmt(p.bs)+' µm = '+fmt(r.bn)+' nm'],[tx('v.k'),'≈ '+fmt(r.k,0)],[tx('p.burst'),fmt(p.burst)],[tx('v.b2'),fmt(r.b2)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), v={vs:fmt(p.vs),bs:fmt(p.bs),bn:fmt(r.bn),k:fmt(r.k,0),b:fmt(p.burst),b2:fmt(r.b2)}, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('s.'+ex.id)+' '+S('sizes',v));
  out.push(S('idea'));
  out.push(S('size',v));
  out.push(S('burst',v));
  out.push(S('e.'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{bs:fmt(p.bs),vs:fmt(p.vs),k:fmt(r.k,0)}),tx('t2',{b:fmt(p.burst)}),tx('t3',{b:fmt(p.burst),b2:fmt(r.b2)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky); const id=ex.id, done=t>=999, ph=done?1:(t%8)/8;
  // ---- left: true sizes, magnified
  c.fillStyle=THEME.panel; rr(c,12,14,466,512,14); c.fill(); c.save(); c.beginPath(); c.rect(12,14,466,512); c.clip();
  c.fillStyle=THEME.ink; c.font='800 17px '+CF; c.textAlign='left'; c.fillText(tx('c.size'),28,44,380); c.font='34px '+CF; c.textAlign='center'; c.fillText(ex.icon,440,52);
  const L=clamp(p.bs*K,20,400), h=clamp(L*0.45,16,60), x0=245-L/2, y0=150, bcol=id==='curd'?'#aed581':'#81c784';
  if(id!=='curd'){ c.strokeStyle=bcol; c.lineWidth=2; c.beginPath(); for(let k=0;k<=30;k++){ const xx=x0+L+k*2.4; c.lineTo(xx,y0+Math.sin(k*0.6-t*6)*6); } c.stroke(); }
  rod(c,x0,y0,L,h,bcol); c.strokeStyle='rgba(30,60,30,0.6)'; c.lineWidth=2; c.beginPath(); for(let k=0;k<=20;k++) c.lineTo(x0+L*0.2+L*0.6*k/20,y0+Math.sin(k*1.3+t)*h*0.22); c.stroke();
  if(id==='antibiotic'){ const a=done?1:clamp(ph*1.6,0,1); c.font='30px '+CF; c.fillText('💊',Math.max(36,x0-40+a*30),y0-h/2-14);
    if(a>=1){ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(x0+8,y0-h/2); c.lineTo(x0+16,y0-4); c.lineTo(x0+10,y0+6); c.stroke(); } }
  label(c,tx('c.bac',{bs:fmt(p.bs)}),245,y0+h/2+22,THEME.good,15);
  // viruses at the same scale, lined up along the bacterium
  const d=Math.max(p.vs*K/1000,1.6), n=Math.floor(L/d), vy=y0+h/2+60, vcol=THEME.force;
  if(n<=140){ for(let k=0;k<n;k++) virusDot(c,x0+d/2+k*d,vy,d/2*0.9,vcol,t); }
  else { c.fillStyle=vcol; c.fillRect(x0,vy-d/2,L*(done?1:clamp(ph*2,0.15,1)),d); }
  label(c,tx('c.row',{k:fmt(r.k,0),vs:fmt(p.vs)}),245,vy+28,THEME.ink,15);
  // scale bar and a zoomed-in virus
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(40,330); c.lineTo(40+K,330); c.moveTo(40,323); c.lineTo(40,337); c.moveTo(40+K,323); c.lineTo(40+K,337); c.stroke();
  c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='center'; c.fillText('1 µm',40+K/2,352);
  const zr=30+8*Math.sin(t*1.5); virusDot(c,140,440,zr,vcol,t); if(id==='curd'){ c.strokeStyle=vcol; c.lineWidth=3; c.beginPath(); c.moveTo(140,440+zr); c.lineTo(140,505); c.stroke(); }
  label(c,tx('c.vzoom',{vs:fmt(p.vs)}),330,440,vcol,15);
  if(id==='antibiotic') label(c,tx('c.noab'),330,480,THEME.fric,14);
  c.restore();
  // ---- right: how each multiplies
  c.fillStyle=THEME.panel; rr(c,490,14,458,512,14); c.fill();
  c.fillStyle=THEME.ink; c.font='800 17px '+CF; c.textAlign='left'; c.fillText(tx('c.mult'),506,44,420);
  const steps=done?3:Math.min(3,Math.floor(ph*4.2)), nb=1<<steps;
  for(let k=0;k<nb;k++){ const cx=530+(k%4)*104, cy=90+Math.floor(k/4)*52; rod(c,cx,cy,70,22,bcol); }
  label(c,tx('c.fission',{n:nb}),718,200,THEME.good,15);
  // virus lane: attach → copies inside → cell bursts
  const hx=718, hy=375, hr=62, host=id==='curd';
  const pa=done?1:ph;
  if(pa<0.62){ if(host){ rod(c,hx-80,hy,160,64,bcol); } else { c.fillStyle='#f8bbd0'; c.beginPath(); c.arc(hx,hy,hr,0,7); c.fill(); c.fillStyle='#ce93d8'; c.beginPath(); c.arc(hx+10,hy-6,18,0,7); c.fill(); } }
  if(pa<0.22){ virusDot(c,hx-150+pa/0.22*80,hy-60+pa/0.22*20,9,vcol,t); }
  else if(pa<0.62){ const m=Math.round(clamp((pa-0.22)/0.4,0,1)*Math.min(p.burst,40)); for(let k=0;k<m;k++){ const a=k*2.4, rr2=10+(k*7)%44; virusDot(c,hx+Math.cos(a)*rr2*(host?1.6:1),hy+Math.sin(a)*rr2*(host?0.5:1),4,vcol,t); } }
  else { const s=clamp((pa-0.62)/0.38,0,1); c.strokeStyle=host?bcol:'#f8bbd0'; c.lineWidth=5; for(let k=0;k<6;k++){ const a=k*1.05; c.beginPath(); c.arc(hx,hy,hr+s*20,a,a+0.55); c.stroke(); }
    const m=Math.min(p.burst,40); for(let k=0;k<m;k++){ const a=k*2.4, d2=30+s*(60+(k*13)%90); virusDot(c,hx+Math.cos(a)*d2*1.2,hy+Math.sin(a)*d2*0.7,4,vcol,t); } }
  label(c,tx(host?'c.host2':'c.host1'),718,268,THEME.muted,14);
  label(c,tx('c.burst',{b:fmt(p.burst)}),718,494,vcol,16);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{vs:fmt(p.vs),bs:fmt(p.bs)}),steps:[tx('s1a',{bs:fmt(p.bs),bn:fmt(r.bn)}),`${fmt(r.bn)} ÷ ${fmt(p.vs)} = ${fmt(r.k,1)}`],ans:tx('a1',{k:fmt(r.k,0)})};
  const g=pick([20,30]), h=pick([2,3,4]), nd=h*60/g, cnt=Math.pow(2,nd);
  const q2={q:tx('q2',{g,h}),steps:[tx('s2a',{h,g,n:nd}),`2${sup(nd)} = ${fmt(cnt)}`],ans:tx('a2',{c:fmt(cnt)})};
  const b=pick([50,100,200,400]);
  const q3={q:tx('q3',{b}),steps:[tx('s3a',{b}),`${b} × ${b} = ${fmt(b*b)}`],ans:tx('a3',{c:fmt(b*b)})};
  const v=pick([30,80,120,150]);
  const q4={q:tx('q4',{v}),steps:[tx('s4a'),tx('s4b',{v})],ans:tx('a4')};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), used=at=>nums.forEach(n=>{ if(n.at===at) n.kind='used'; }); let m;
  const reN=/(\d+(?:\.\d+)?)\s*(nm\b|nanom|nanóm|नैनो|నానో|நானோ|ನ್ಯಾನೋ)/g; while((m=reN.exec(raw))){ setP('vs',+m[1]); used(m.index); }
  const reU=/(\d+(?:\.\d+)?)\s*(µm|μm|um\b|micr|माइक्रो|మైక్రో|மைக்ரோ|ಮೈಕ್ರೋ)/g; while((m=reU.exec(raw))){ setP('bs',+m[1]); used(m.index); }
  if(x.has(q,x.KW.burst)){ const b=nums.find(n=>!n.kind&&n.v>=10&&n.v<=500); if(b){ setP('burst',b.v); b.kind='used'; } } },
tests:[
  ["en","virus 30 nm vs bacterium 2 µm, common cold","cold",{"vs":30,"bs":2}],
  ["en","flu virus 100 nm, each cell releases 300 new viruses; vaccine","flu",{"vs":100,"burst":300}],
  ["en","curd bacteria 3 µm and a phage virus of 60 nm","curd",{"bs":3,"vs":60}],
  ["en","antibiotic vs virus: bacterium 1.5 µm, virus 100 nm","antibiotic",{"bs":1.5,"vs":100}],
  ["es","virus del resfriado de 30 nm frente a una bacteria de 2 µm","cold",{"vs":30,"bs":2}],
  ["es","antibiótico contra virus: bacteria de 1.5 µm y virus de 100 nm","antibiotic",{"bs":1.5,"vs":100}],
  ["hi","ज़ुकाम का वायरस 30 nm और बैक्टीरिया 2 µm","cold",{"vs":30,"bs":2}],
  ["hi","एंटीबायोटिक वायरस पर काम नहीं करता: बैक्टीरिया 1.5 µm, वायरस 100 nm","antibiotic",{"bs":1.5,"vs":100}],
  ["te","ఫ్లూ వైరస్ 100 nm, టీకా, బ్యాక్టీరియా 2 µm","flu",{"vs":100,"bs":2}],
  ["te","పెరుగు బ్యాక్టీరియా 3 µm, వైరస్ 60 nm","curd",{"bs":3,"vs":60}],
  ["ta","தயிர் பாக்டீரியா 3 µm, வைரஸ் 60 nm","curd",{"bs":3,"vs":60}],
  ["ta","சளி வைரஸ் 30 nm, பாக்டீரியா 2 µm","cold",{"vs":30,"bs":2}],
  ["kn","ನೆಗಡಿ ವೈರಸ್ 30 nm, ಬ್ಯಾಕ್ಟೀರಿಯಾ 2 µm","cold",{"vs":30,"bs":2}],
  ["kn","ಫ್ಲೂ ವೈರಸ್ 100 nm, ಲಸಿಕೆ","flu",{"vs":100}]
],
i18n:{
 en:{
  "sw.s.cold":"You catch a cold. It is caused by a virus.","sw.s.flu":"At the clinic, people get a flu vaccine. Flu is caused by a virus.","sw.s.curd":"Curd is made by helpful bacteria in milk. Some viruses attack those bacteria.","sw.s.antibiotic":"Someone with a cold asks for an antibiotic (a medicine that kills bacteria).","sw.sizes":"Here the virus is {vs} nm wide and a bacterium is {bs} µm long. (µm: a millionth of a metre; nm: a thousand times smaller.)","sw.idea":"A <b>bacterium</b> is a tiny living cell that splits in two. A <b>virus</b> is much smaller and is not a cell: it can only multiply inside a living cell.","sw.size":"Size: {bs} µm = {bs} × 1000 = {bn} nm. {bn} ÷ {vs} ≈ <b>{k}</b>, so about {k} viruses in a row are as long as one bacterium.","sw.burst":"One infected cell bursts and lets out {b} new viruses. If each one infects another cell: {b} × {b} = <b>{b2}</b> viruses after 2 rounds. That is why we cover coughs and wash hands.","sw.e.cold":"Rest, drink water and wash hands; see a doctor if there is a high fever, trouble breathing, or it lasts long.","sw.e.flu":"A vaccine trains the body to spot the virus early. Ask a doctor which vaccines are right for you.","sw.e.curd":"Viruses that attack bacteria (phages) can spoil a batch of curd.","sw.e.antibiotic":"Antibiotics harm bacteria, not viruses, so they do not cure a cold. Only take antibiotics a doctor prescribes.","sw.try":"Try it: change the \"virus size\" slider and watch the row of viruses next to the green bacterium.",
  "name":"Viruses vs Bacteria",
  "idea":"Bacteria are tiny living cells that split in two. Viruses are about 10–100 times smaller and can only multiply inside a living cell.",
  "p.vs":"virus size","p.bs":"bacterium length","p.burst":"new viruses per infected cell",
  "ex.cold":"🤧 Common cold","ex.flu":"💉 Flu vaccine","ex.curd":"🥛 Curd bacteria","ex.antibiotic":"💊 Antibiotic vs virus",
  "v.k":"viruses that fit along one bacterium","v.b2":"viruses after 2 rounds",
  "t1":"A bacterium {bs} µm long is about {k} times as long as a virus of {vs} nm: about {k} viruses fit along it.",
  "t2":"A bacterium is a living cell: it splits in two (binary fission). A virus is not a cell: it must get inside a living cell, which then makes and releases about {b} new viruses.",
  "t3":"From 1 virus, 2 rounds of infection give {b} × {b} = {b2} viruses. Ask: why do we cover coughs and wash our hands?",
  "t4.cold":"A cold is caused by viruses. Rest, drink fluids and wash hands; see a doctor if there is a high fever, breathing trouble or it lasts long.",
  "t4.flu":"A flu vaccine trains the immune system to recognise the virus before it attacks. Ask a doctor or health worker which vaccines are right.",
  "t4.curd":"Curd is made by useful bacteria that turn milk sugar into lactic acid. Some viruses (bacteriophages) attack these bacteria and can spoil a batch.",
  "t4.antibiotic":"Antibiotics act on bacteria (for example on their cell wall); they do not work against viruses such as a cold. Only take antibiotics a doctor prescribes.",
  "c.size":"Real sizes, magnified","c.bac":"bacterium {bs} µm","c.row":"≈ {k} viruses of {vs} nm in a row","c.vzoom":"virus {vs} nm (zoomed in)",
  "c.noab":"antibiotics do not harm viruses","c.mult":"How they multiply","c.fission":"bacteria split: {n} cells",
  "c.host1":"a virus enters a body cell","c.host2":"a phage enters a curd bacterium","c.burst":"cell bursts: {b} new viruses",
  "q1":"On the board: a virus of {vs} nm and a bacterium {bs} µm long. How many viruses in a row are as long as the bacterium?",
  "s1a":"{bs} µm = {bs} × 1000 nm = {bn} nm",
  "a1":"About {k} viruses",
  "q2":"A bacterium divides every {g} minutes. Starting from 1, how many bacteria are there after {h} hours?",
  "s2a":"Divisions = {h} × 60 ÷ {g} = {n}",
  "a2":"{c} bacteria",
  "q3":"One infected cell releases {b} new viruses, and each infects a new cell. How many viruses after 2 rounds?",
  "s3a":"Round 1: {b} viruses; each makes {b} more",
  "a3":"{c} viruses",
  "q4":"A light microscope can show things down to about 200 nm. Can it show a virus of {v} nm? A bacterium of 2 µm?",
  "s4a":"Bacterium: 2 µm = 2000 nm, bigger than 200 nm",
  "s4b":"Virus: {v} nm is smaller than 200 nm",
  "a4":"Bacterium yes; virus no (it needs an electron microscope)"
 },
 es:{
  "sw.s.cold":"Te resfrías. El resfriado lo causa un virus.","sw.s.flu":"En el centro de salud, la gente se pone la vacuna de la gripe. La gripe la causa un virus.","sw.s.curd":"El yogur lo hacen bacterias útiles en la leche. Algunos virus atacan a esas bacterias.","sw.s.antibiotic":"Alguien con un resfriado pide un antibiótico (un medicamento que mata bacterias).","sw.sizes":"Aquí el virus mide {vs} nm de ancho y una bacteria mide {bs} µm de largo. (µm: una millonésima de metro; nm: mil veces más pequeño.)","sw.idea":"Una <b>bacteria</b> es una célula viva diminuta que se divide en dos. Un <b>virus</b> es mucho más pequeño y no es una célula: solo puede multiplicarse dentro de una célula viva.","sw.size":"Tamaño: {bs} µm = {bs} × 1000 = {bn} nm. {bn} ÷ {vs} ≈ <b>{k}</b>, así que unos {k} virus en fila son tan largos como una bacteria.","sw.burst":"Una célula infectada revienta y suelta {b} virus nuevos. Si cada uno infecta otra célula: {b} × {b} = <b>{b2}</b> virus después de 2 rondas. Por eso nos tapamos al toser y nos lavamos las manos.","sw.e.cold":"Descansa, bebe agua y lávate las manos; consulta a un médico si hay fiebre alta, dificultad para respirar o dura mucho.","sw.e.flu":"Una vacuna entrena al cuerpo para reconocer pronto el virus. Pregunta a un médico qué vacunas son las adecuadas para ti.","sw.e.curd":"Los virus que atacan a las bacterias (fagos) pueden estropear una tanda de yogur.","sw.e.antibiotic":"Los antibióticos dañan a las bacterias, no a los virus, así que no curan un resfriado. Toma antibióticos solo si te los receta un médico.","sw.try":"Pruébalo: cambia el control \"tamaño del virus\" y mira la fila de virus junto a la bacteria verde.",
  "name":"Virus frente a bacterias",
  "idea":"Las bacterias son células vivas diminutas que se dividen en dos. Los virus son unas 10–100 veces más pequeños y solo se multiplican dentro de una célula viva.",
  "p.vs":"tamaño del virus","p.bs":"longitud de la bacteria","p.burst":"virus nuevos por célula infectada",
  "ex.cold":"🤧 Resfriado común","ex.flu":"💉 Vacuna de la gripe","ex.curd":"🥛 Bacterias del yogur","ex.antibiotic":"💊 Antibiótico y virus",
  "v.k":"virus que caben a lo largo de una bacteria","v.b2":"virus tras 2 rondas",
  "t1":"Una bacteria de {bs} µm es unas {k} veces más larga que un virus de {vs} nm: caben unos {k} virus a lo largo.",
  "t2":"Una bacteria es una célula viva: se divide en dos (fisión binaria). Un virus no es una célula: debe entrar en una célula viva, que fabrica y libera unos {b} virus nuevos.",
  "t3":"De 1 virus, 2 rondas de infección dan {b} × {b} = {b2} virus. Pregunta: ¿por qué nos tapamos al toser y nos lavamos las manos?",
  "t4.cold":"El resfriado lo causan virus. Descansa, bebe líquidos y lávate las manos; consulta a un médico si hay fiebre alta, dificultad para respirar o dura mucho.",
  "t4.flu":"La vacuna de la gripe entrena al sistema inmunitario para reconocer el virus antes del ataque. Pregunta a un médico o sanitario qué vacunas corresponden.",
  "t4.curd":"El yogur lo hacen bacterias útiles que convierten el azúcar de la leche en ácido láctico. Algunos virus (bacteriófagos) atacan a esas bacterias y pueden estropear la tanda.",
  "t4.antibiotic":"Los antibióticos actúan sobre bacterias (por ejemplo, sobre su pared celular); no sirven contra virus como el resfriado. Toma antibióticos solo si los receta un médico.",
  "c.size":"Tamaños reales, ampliados","c.bac":"bacteria de {bs} µm","c.row":"≈ {k} virus de {vs} nm en fila","c.vzoom":"virus de {vs} nm (ampliado)",
  "c.noab":"los antibióticos no dañan a los virus","c.mult":"Cómo se multiplican","c.fission":"las bacterias se dividen: {n} células",
  "c.host1":"un virus entra en una célula del cuerpo","c.host2":"un fago entra en una bacteria del yogur","c.burst":"la célula estalla: {b} virus nuevos",
  "q1":"En la pizarra: un virus de {vs} nm y una bacteria de {bs} µm. ¿Cuántos virus en fila miden lo mismo que la bacteria?",
  "s1a":"{bs} µm = {bs} × 1000 nm = {bn} nm",
  "a1":"Unos {k} virus",
  "q2":"Una bacteria se divide cada {g} minutos. Empezando con 1, ¿cuántas bacterias hay después de {h} horas?",
  "s2a":"Divisiones = {h} × 60 ÷ {g} = {n}",
  "a2":"{c} bacterias",
  "q3":"Una célula infectada libera {b} virus nuevos y cada uno infecta otra célula. ¿Cuántos virus hay tras 2 rondas?",
  "s3a":"Ronda 1: {b} virus; cada uno produce {b} más",
  "a3":"{c} virus",
  "q4":"Un microscopio óptico distingue objetos de hasta unos 200 nm. ¿Puede mostrar un virus de {v} nm? ¿Y una bacteria de 2 µm?",
  "s4a":"Bacteria: 2 µm = 2000 nm, mayor que 200 nm",
  "s4b":"Virus: {v} nm es menor que 200 nm",
  "a4":"La bacteria sí; el virus no (hace falta un microscopio electrónico)"
 },
 hi:{
  "sw.s.cold":"आपको सर्दी-ज़ुकाम हो गया है। यह एक विषाणु से होता है।","sw.s.flu":"दवाखाने में लोग फ्लू का टीका लगवाते हैं। फ्लू एक विषाणु से होता है।","sw.s.curd":"दही दूध में मौजूद उपयोगी जीवाणुओं से बनता है। कुछ विषाणु उन जीवाणुओं पर हमला करते हैं।","sw.s.antibiotic":"ज़ुकाम से परेशान कोई व्यक्ति प्रतिजैविक (जीवाणुओं को मारने वाली दवा) माँगता है।","sw.sizes":"यहाँ विषाणु {vs} nm चौड़ा है और जीवाणु {bs} µm लंबा है। (µm: मीटर का दस लाखवाँ भाग; nm: उससे भी हज़ार गुना छोटा।)","sw.idea":"<b>जीवाणु</b> एक नन्ही सजीव कोशिका है जो दो में बँट जाती है। <b>विषाणु</b> उससे बहुत छोटा है और कोशिका नहीं है: वह केवल किसी सजीव कोशिका के अंदर ही बढ़ सकता है।","sw.size":"आकार: {bs} µm = {bs} × 1000 = {bn} nm। {bn} ÷ {vs} ≈ <b>{k}</b>, यानी लगभग {k} विषाणु एक कतार में रखें तो एक जीवाणु जितने लंबे होंगे।","sw.burst":"एक संक्रमित कोशिका फटती है और {b} नए विषाणु छोड़ती है। अगर हर एक विषाणु दूसरी कोशिका को संक्रमित करे: 2 दौर के बाद: {b} × {b} = <b>{b2}</b> विषाणु। इसीलिए हम खाँसते समय मुँह ढकते हैं और हाथ धोते हैं।","sw.e.cold":"आराम करें, पानी पिएँ और हाथ धोएँ; तेज़ बुखार हो, साँस लेने में तकलीफ़ हो या ज़ुकाम लंबा चले तो डॉक्टर को दिखाएँ।","sw.e.flu":"टीका शरीर को विषाणु को जल्दी पहचानना सिखाता है। डॉक्टर से पूछें कि आपके लिए कौन-से टीके सही हैं।","sw.e.curd":"जीवाणुओं पर हमला करने वाले विषाणु (फेज) दही की पूरी खेप खराब कर सकते हैं।","sw.e.antibiotic":"प्रतिजैविक जीवाणुओं को नुकसान पहुँचाते हैं, विषाणुओं को नहीं, इसलिए वे ज़ुकाम ठीक नहीं करते। प्रतिजैविक केवल तभी लें जब डॉक्टर लिखे।","sw.try":"करके देखिए: \"विषाणु का आकार\" स्लाइडर बदलिए और हरे जीवाणु के पास विषाणुओं की कतार देखिए।",
  "name":"विषाणु (वायरस) बनाम जीवाणु",
  "idea":"जीवाणु छोटी सजीव कोशिकाएँ हैं जो दो में बँटती हैं। विषाणु इनसे लगभग 10–100 गुना छोटे होते हैं और केवल किसी सजीव कोशिका के अंदर ही बढ़ते हैं।",
  "p.vs":"विषाणु का आकार","p.bs":"जीवाणु की लंबाई","p.burst":"हर संक्रमित कोशिका से नए विषाणु",
  "ex.cold":"🤧 सर्दी-ज़ुकाम","ex.flu":"💉 फ्लू का टीका","ex.curd":"🥛 दही के जीवाणु","ex.antibiotic":"💊 प्रतिजैविक बनाम विषाणु",
  "v.k":"एक जीवाणु की लंबाई में विषाणु","v.b2":"2 चक्रों के बाद विषाणु",
  "t1":"{bs} µm लंबा जीवाणु {vs} nm के विषाणु से लगभग {k} गुना लंबा है: उसकी लंबाई में लगभग {k} विषाणु समा जाते हैं।",
  "t2":"जीवाणु एक सजीव कोशिका है: वह दो में बँटता है (द्विविभाजन)। विषाणु कोशिका नहीं है: उसे किसी सजीव कोशिका में घुसना पड़ता है, जो फिर लगभग {b} नए विषाणु बनाकर छोड़ती है।",
  "t3":"1 विषाणु से संक्रमण के 2 चक्रों में {b} × {b} = {b2} विषाणु बनते हैं। पूछिए: खाँसते समय मुँह ढकना और हाथ धोना क्यों ज़रूरी है?",
  "t4.cold":"सर्दी-ज़ुकाम विषाणुओं से होता है। आराम करें, तरल पिएँ, हाथ धोएँ; तेज़ बुखार, साँस में तकलीफ़ हो या ज़ुकाम लंबा चले तो डॉक्टर को दिखाएँ।",
  "t4.flu":"फ्लू का टीका प्रतिरक्षा तंत्र को विषाणु के हमले से पहले उसे पहचानना सिखाता है। कौन-से टीके सही हैं, यह डॉक्टर या स्वास्थ्यकर्मी से पूछें।",
  "t4.curd":"दही उपयोगी जीवाणु बनाते हैं जो दूध की शर्करा को लैक्टिक अम्ल में बदलते हैं। कुछ विषाणु (जीवाणुभोजी) इन जीवाणुओं पर हमला करके दही बिगाड़ सकते हैं।",
  "t4.antibiotic":"प्रतिजैविक जीवाणुओं पर (जैसे उनकी कोशिका भित्ति पर) असर करते हैं; ये सर्दी-ज़ुकाम जैसे विषाणुओं पर काम नहीं करते। प्रतिजैविक केवल डॉक्टर के लिखने पर ही लें।",
  "c.size":"असली आकार, आवर्धित","c.bac":"जीवाणु {bs} µm","c.row":"≈ {k} विषाणु ({vs} nm) एक पंक्ति में","c.vzoom":"विषाणु {vs} nm (बड़ा करके)",
  "c.noab":"प्रतिजैविक विषाणु को नहीं मारते","c.mult":"ये कैसे बढ़ते हैं","c.fission":"जीवाणु बँटते हैं: {n} कोशिकाएँ",
  "c.host1":"विषाणु शरीर की कोशिका में घुसता है","c.host2":"जीवाणुभोजी दही के जीवाणु में घुसता है","c.burst":"कोशिका फटती है: {b} नए विषाणु",
  "q1":"बोर्ड पर: {vs} nm का विषाणु और {bs} µm लंबा जीवाणु। कितने विषाणु एक पंक्ति में जीवाणु जितने लंबे होंगे?",
  "s1a":"{bs} µm = {bs} × 1000 nm = {bn} nm",
  "a1":"लगभग {k} विषाणु",
  "q2":"एक जीवाणु हर {g} मिनट में बँटता है। 1 से शुरू करके {h} घंटे बाद कितने जीवाणु होंगे?",
  "s2a":"विभाजन = {h} × 60 ÷ {g} = {n}",
  "a2":"{c} जीवाणु",
  "q3":"एक संक्रमित कोशिका {b} नए विषाणु छोड़ती है और हर विषाणु एक नई कोशिका को संक्रमित करता है। 2 चक्रों के बाद कितने विषाणु होंगे?",
  "s3a":"चक्र 1: {b} विषाणु; हर एक से {b} और",
  "a3":"{c} विषाणु",
  "q4":"प्रकाश सूक्ष्मदर्शी लगभग 200 nm तक की चीज़ें दिखा सकता है। क्या वह {v} nm का विषाणु दिखा सकता है? और 2 µm का जीवाणु?",
  "s4a":"जीवाणु: 2 µm = 2000 nm, जो 200 nm से बड़ा है",
  "s4b":"विषाणु: {v} nm, जो 200 nm से छोटा है",
  "a4":"जीवाणु हाँ; विषाणु नहीं (उसके लिए इलेक्ट्रॉन सूक्ष्मदर्शी चाहिए)"
 },
 te:{
  "sw.s.cold":"మీకు జలుబు చేసింది. అది ఒక వైరస్ వల్ల వస్తుంది.","sw.s.flu":"ఆసుపత్రిలో ప్రజలు ఫ్లూ టీకా వేయించుకుంటారు. ఫ్లూ ఒక వైరస్ వల్ల వస్తుంది.","sw.s.curd":"పాలలోని ఉపయోగకరమైన బ్యాక్టీరియా పెరుగును తయారుచేస్తాయి. కొన్ని వైరస్‌లు ఆ బ్యాక్టీరియాపై దాడి చేస్తాయి.","sw.s.antibiotic":"జలుబుతో ఉన్న ఒకరు యాంటీబయాటిక్ (బ్యాక్టీరియాను చంపే మందు) అడుగుతారు.","sw.sizes":"ఇక్కడ వైరస్ వెడల్పు {vs} nm, బ్యాక్టీరియం పొడవు {bs} µm. (µm: మీటరులో పది లక్షలవ వంతు; nm: దానికంటే వెయ్యి రెట్లు చిన్నది.)","sw.idea":"<b>బ్యాక్టీరియం</b> రెండుగా విడిపోయే ఒక చిన్న సజీవ కణం. <b>వైరస్</b> దానికంటే చాలా చిన్నది, అది కణం కాదు: సజీవ కణం లోపల మాత్రమే అది వృద్ధి చెందగలదు.","sw.size":"పరిమాణం: {bs} µm = {bs} × 1000 = {bn} nm. {bn} ÷ {vs} ≈ <b>{k}</b>, అంటే సుమారు {k} వైరస్‌లను వరుసగా పెడితే ఒక బ్యాక్టీరియం అంత పొడవు ఉంటాయి.","sw.burst":"వ్యాధి సోకిన ఒక కణం పగిలి {b} కొత్త వైరస్‌లను విడుదల చేస్తుంది. ప్రతి వైరస్ మరో కణానికి సోకితే: 2 దశల తర్వాత: {b} × {b} = <b>{b2}</b> వైరస్‌లు. అందుకే దగ్గేటప్పుడు నోరు కప్పుకుంటాం, చేతులు కడుక్కుంటాం.","sw.e.cold":"విశ్రాంతి తీసుకోండి, నీళ్లు తాగండి, చేతులు కడుక్కోండి; తీవ్ర జ్వరం, శ్వాస ఇబ్బంది ఉన్నా లేదా ఎక్కువ రోజులు ఉన్నా వైద్యుడిని సంప్రదించండి.","sw.e.flu":"టీకా శరీరానికి వైరస్‌ను త్వరగా గుర్తించడం నేర్పుతుంది. మీకు ఏ టీకాలు సరైనవో వైద్యుడిని అడగండి.","sw.e.curd":"బ్యాక్టీరియాపై దాడి చేసే వైరస్‌లు (ఫేజ్‌లు) ఒక విడత పెరుగు మొత్తాన్ని పాడుచేయగలవు.","sw.e.antibiotic":"యాంటీబయాటిక్‌లు బ్యాక్టీరియాకు హాని చేస్తాయి, వైరస్‌లకు కాదు, కాబట్టి అవి జలుబును తగ్గించవు. వైద్యుడు రాసినప్పుడు మాత్రమే యాంటీబయాటిక్‌లు వేసుకోండి.","sw.try":"ప్రయత్నించండి: \"వైరస్ పరిమాణం\" స్లైడర్‌ను మార్చి, ఆకుపచ్చ బ్యాక్టీరియం పక్కన ఉన్న వైరస్‌ల వరుసను చూడండి.",
  "name":"వైరస్‌లు, బ్యాక్టీరియా",
  "idea":"బ్యాక్టీరియా రెండుగా విడిపోయే చిన్న సజీవ కణాలు. వైరస్‌లు వాటికంటే సుమారు 10–100 రెట్లు చిన్నవి, సజీవ కణం లోపల మాత్రమే వృద్ధి చెందుతాయి.",
  "p.vs":"వైరస్ పరిమాణం","p.bs":"బ్యాక్టీరియం పొడవు","p.burst":"ఒక్కో సోకిన కణం నుండి కొత్త వైరస్‌లు",
  "ex.cold":"🤧 జలుబు","ex.flu":"💉 ఫ్లూ టీకా","ex.curd":"🥛 పెరుగు బ్యాక్టీరియా","ex.antibiotic":"💊 యాంటీబయాటిక్, వైరస్",
  "v.k":"ఒక బ్యాక్టీరియం పొడవులో పట్టే వైరస్‌లు","v.b2":"2 దశల తర్వాత వైరస్‌లు",
  "t1":"{bs} µm పొడవైన బ్యాక్టీరియం {vs} nm వైరస్ కంటే సుమారు {k} రెట్లు పొడవు: దాని పొడవులో సుమారు {k} వైరస్‌లు పడతాయి.",
  "t2":"బ్యాక్టీరియం ఒక సజీవ కణం: అది రెండుగా విడిపోతుంది (ద్విధావిచ్ఛిత్తి). వైరస్ కణం కాదు: అది సజీవ కణంలోకి ప్రవేశించాలి, ఆ కణం సుమారు {b} కొత్త వైరస్‌లను తయారుచేసి విడుదల చేస్తుంది.",
  "t3":"1 వైరస్ నుండి 2 దశల సంక్రమణలో {b} × {b} = {b2} వైరస్‌లు. అడగండి: దగ్గేటప్పుడు నోరు మూసుకోవడం, చేతులు కడుక్కోవడం ఎందుకు?",
  "t4.cold":"జలుబు వైరస్‌ల వల్ల వస్తుంది. విశ్రాంతి తీసుకోండి, ద్రవాలు తాగండి, చేతులు కడుక్కోండి; తీవ్ర జ్వరం, శ్వాస ఇబ్బంది ఉన్నా లేదా ఎక్కువ రోజులు ఉన్నా వైద్యుడిని సంప్రదించండి.",
  "t4.flu":"ఫ్లూ టీకా దాడికి ముందే వైరస్‌ను గుర్తించేలా వ్యాధినిరోధక వ్యవస్థకు శిక్షణ ఇస్తుంది. ఏ టీకాలు సరైనవో వైద్యుడిని లేదా ఆరోగ్య కార్యకర్తను అడగండి.",
  "t4.curd":"పాలలోని చక్కెరను లాక్టిక్ ఆమ్లంగా మార్చే ఉపయోగకర బ్యాక్టీరియా పెరుగును తయారు చేస్తాయి. కొన్ని వైరస్‌లు (బ్యాక్టీరియోఫేజ్‌లు) ఈ బ్యాక్టీరియాపై దాడి చేసి పెరుగును పాడు చేయగలవు.",
  "t4.antibiotic":"యాంటీబయాటిక్‌లు బ్యాక్టీరియాపై (ఉదా. వాటి కణ కవచంపై) పనిచేస్తాయి; జలుబు వంటి వైరస్‌లపై పనిచేయవు. వైద్యుడు రాసిన యాంటీబయాటిక్‌లు మాత్రమే వాడండి.",
  "c.size":"నిజమైన పరిమాణాలు, పెద్దవిగా","c.bac":"బ్యాక్టీరియం {bs} µm","c.row":"≈ {k} వైరస్‌లు ({vs} nm) వరుసగా","c.vzoom":"వైరస్ {vs} nm (పెద్దదిగా)",
  "c.noab":"యాంటీబయాటిక్‌లు వైరస్‌లను చంపవు","c.mult":"ఇవి ఎలా వృద్ధి చెందుతాయి","c.fission":"బ్యాక్టీరియా విడిపోతాయి: {n} కణాలు",
  "c.host1":"వైరస్ శరీర కణంలోకి ప్రవేశిస్తుంది","c.host2":"ఫేజ్ పెరుగు బ్యాక్టీరియంలోకి ప్రవేశిస్తుంది","c.burst":"కణం పగులుతుంది: {b} కొత్త వైరస్‌లు",
  "q1":"బోర్డుపై: {vs} nm వైరస్, {bs} µm పొడవైన బ్యాక్టీరియం. ఎన్ని వైరస్‌లు వరుసగా పెడితే బ్యాక్టీరియం అంత పొడవు ఉంటాయి?",
  "s1a":"{bs} µm = {bs} × 1000 nm = {bn} nm",
  "a1":"సుమారు {k} వైరస్‌లు",
  "q2":"ఒక బ్యాక్టీరియం ప్రతి {g} నిమిషాలకు విడిపోతుంది. 1 నుండి మొదలుపెడితే {h} గంటల తర్వాత ఎన్ని బ్యాక్టీరియా ఉంటాయి?",
  "s2a":"విభజనలు = {h} × 60 ÷ {g} = {n}",
  "a2":"{c} బ్యాక్టీరియా",
  "q3":"ఒక సోకిన కణం {b} కొత్త వైరస్‌లను విడుదల చేస్తుంది, ఒక్కొక్కటి కొత్త కణానికి సోకుతుంది. 2 దశల తర్వాత ఎన్ని వైరస్‌లు?",
  "s3a":"దశ 1: {b} వైరస్‌లు; ఒక్కొక్కటి మరో {b}",
  "a3":"{c} వైరస్‌లు",
  "q4":"కాంతి సూక్ష్మదర్శిని సుమారు 200 nm వరకు చూపగలదు. అది {v} nm వైరస్‌ను చూపగలదా? 2 µm బ్యాక్టీరియంను?",
  "s4a":"బ్యాక్టీరియం: 2 µm = 2000 nm, 200 nm కంటే పెద్దది",
  "s4b":"వైరస్: {v} nm, 200 nm కంటే చిన్నది",
  "a4":"బ్యాక్టీరియం కనిపిస్తుంది; వైరస్ కనిపించదు (ఎలక్ట్రాన్ సూక్ష్మదర్శిని కావాలి)"
 },
 ta:{
  "sw.s.cold":"உங்களுக்கு ஜலதோஷம் பிடிக்கிறது. அது ஒரு வைரஸால் வருகிறது.","sw.s.flu":"மருத்துவமனையில் மக்கள் ஃப்ளூ தடுப்பூசி போட்டுக்கொள்கிறார்கள். ஃப்ளூ ஒரு வைரஸால் வருகிறது.","sw.s.curd":"பாலில் உள்ள நன்மை செய்யும் பாக்டீரியா தயிரை உருவாக்குகின்றன. சில வைரஸ்கள் அந்த பாக்டீரியாவைத் தாக்குகின்றன.","sw.s.antibiotic":"ஜலதோஷம் உள்ள ஒருவர் நுண்ணுயிர் எதிர்ப்பி (பாக்டீரியாவைக் கொல்லும் மருந்து) கேட்கிறார்.","sw.sizes":"இங்கே வைரஸின் அகலம் {vs} nm, பாக்டீரியத்தின் நீளம் {bs} µm. (µm: ஒரு மீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு; nm: அதைவிட ஆயிரம் மடங்கு சிறியது.)","sw.idea":"<b>பாக்டீரியம்</b> இரண்டாகப் பிளக்கும் ஒரு சிறிய உயிருள்ள செல். <b>வைரஸ்</b> அதைவிட மிகச் சிறியது, அது செல் அல்ல: உயிருள்ள செல்லுக்குள் மட்டுமே அது பெருக முடியும்.","sw.size":"அளவு: {bs} µm = {bs} × 1000 = {bn} nm. {bn} ÷ {vs} ≈ <b>{k}</b>, எனவே ஏறக்குறைய {k} வைரஸ்களை வரிசையாக வைத்தால் ஒரு பாக்டீரியம் அளவு நீளம் வரும்.","sw.burst":"நோய் தொற்றிய ஒரு செல் வெடித்து {b} புதிய வைரஸ்களை வெளியிடுகிறது. ஒவ்வொன்றும் வேறொரு செல்லைத் தொற்றினால்: 2 சுற்றுகளுக்குப் பின்: {b} × {b} = <b>{b2}</b> வைரஸ்கள். அதனால்தான் இருமும்போது வாயை மூடுகிறோம், கை கழுவுகிறோம்.","sw.e.cold":"ஓய்வெடுங்கள், தண்ணீர் குடியுங்கள், கை கழுவுங்கள்; கடும் காய்ச்சல், மூச்சுத் திணறல் இருந்தாலோ நீண்ட நாள் நீடித்தாலோ மருத்துவரை அணுகுங்கள்.","sw.e.flu":"தடுப்பூசி உடலுக்கு வைரஸை முன்கூட்டியே அடையாளம் காணக் கற்றுத் தருகிறது. உங்களுக்கு எந்தத் தடுப்பூசிகள் சரியானவை என்று மருத்துவரிடம் கேளுங்கள்.","sw.e.curd":"பாக்டீரியாவைத் தாக்கும் வைரஸ்கள் (ஃபேஜ்கள்) ஒரு தொகுதி தயிர் முழுவதையும் கெடுத்துவிடலாம்.","sw.e.antibiotic":"நுண்ணுயிர் எதிர்ப்பிகள் பாக்டீரியாவைத்தான் பாதிக்கின்றன, வைரஸ்களை அல்ல; எனவே அவை ஜலதோஷத்தைக் குணப்படுத்தாது. மருத்துவர் எழுதிக் கொடுத்தால் மட்டுமே நுண்ணுயிர் எதிர்ப்பிகளை உட்கொள்ளுங்கள்.","sw.try":"முயன்று பாருங்கள்: \"வைரஸ் அளவு\" நகர்த்தியை மாற்றி, பச்சை பாக்டீரியத்தின் அருகே உள்ள வைரஸ் வரிசையைப் பாருங்கள்.",
  "name":"வைரஸ்களும் பாக்டீரியாவும்",
  "idea":"பாக்டீரியா இரண்டாகப் பிளக்கும் சிறிய உயிருள்ள செல்கள். வைரஸ்கள் அவற்றைவிட ஏறக்குறைய 10–100 மடங்கு சிறியவை; உயிருள்ள செல்லுக்குள் மட்டுமே பெருகும்.",
  "p.vs":"வைரஸ் அளவு","p.bs":"பாக்டீரியம் நீளம்","p.burst":"தொற்றிய ஒவ்வொரு செல்லிலிருந்தும் புதிய வைரஸ்கள்",
  "ex.cold":"🤧 ஜலதோஷம்","ex.flu":"💉 ஃப்ளூ தடுப்பூசி","ex.curd":"🥛 தயிர் பாக்டீரியா","ex.antibiotic":"💊 நுண்ணுயிர் எதிர்ப்பியும் வைரஸும்",
  "v.k":"ஒரு பாக்டீரியம் நீளத்தில் அடங்கும் வைரஸ்கள்","v.b2":"2 சுற்றுகளுக்குப் பின் வைரஸ்கள்",
  "t1":"{bs} µm நீள பாக்டீரியம் {vs} nm வைரஸைவிட ஏறக்குறைய {k} மடங்கு நீளம்: அதன் நீளத்தில் சுமார் {k} வைரஸ்கள் அடங்கும்.",
  "t2":"பாக்டீரியம் ஓர் உயிருள்ள செல்: அது இரண்டாகப் பிளக்கிறது (இருசமப் பிளவு). வைரஸ் செல் அல்ல: அது உயிருள்ள செல்லுக்குள் நுழைய வேண்டும்; அந்தச் செல் சுமார் {b} புதிய வைரஸ்களை உருவாக்கி வெளியிடுகிறது.",
  "t3":"1 வைரஸிலிருந்து 2 சுற்றுத் தொற்றில் {b} × {b} = {b2} வைரஸ்கள். கேளுங்கள்: இருமும்போது வாயை மூடுவதும் கை கழுவுவதும் ஏன்?",
  "t4.cold":"ஜலதோஷம் வைரஸ்களால் வருகிறது. ஓய்வெடுங்கள், நீராகாரம் அருந்துங்கள், கை கழுவுங்கள்; கடும் காய்ச்சல், மூச்சுத் திணறல் அல்லது நீண்ட நாள் நீடித்தால் மருத்துவரை அணுகுங்கள்.",
  "t4.flu":"ஃப்ளூ தடுப்பூசி, வைரஸ் தாக்கும் முன்பே அதை அடையாளம் காண நோயெதிர்ப்பு மண்டலத்தைப் பயிற்றுவிக்கிறது. எந்தத் தடுப்பூசிகள் சரியானவை என மருத்துவர் அல்லது சுகாதாரப் பணியாளரிடம் கேளுங்கள்.",
  "t4.curd":"பாலிலுள்ள சர்க்கரையை லாக்டிக் அமிலமாக மாற்றும் பயனுள்ள பாக்டீரியா தயிரை உருவாக்குகின்றன. சில வைரஸ்கள் (பாக்டீரியோஃபேஜ்கள்) இந்த பாக்டீரியாவைத் தாக்கித் தயிரைக் கெடுக்கலாம்.",
  "t4.antibiotic":"நுண்ணுயிர் எதிர்ப்பிகள் பாக்டீரியா மீது (எ.கா. அவற்றின் செல் சுவர் மீது) செயல்படும்; ஜலதோஷம் போன்ற வைரஸ்கள் மீது செயல்படாது. மருத்துவர் பரிந்துரைத்தால் மட்டுமே உட்கொள்ளுங்கள்.",
  "c.size":"உண்மையான அளவுகள், பெரிதாக்கி","c.bac":"பாக்டீரியம் {bs} µm","c.row":"≈ {k} வைரஸ்கள் ({vs} nm) வரிசையில்","c.vzoom":"வைரஸ் {vs} nm (பெரிதாக்கியது)",
  "c.noab":"நுண்ணுயிர் எதிர்ப்பிகள் வைரஸைக் கொல்லாது","c.mult":"இவை எப்படிப் பெருகுகின்றன","c.fission":"பாக்டீரியா பிளக்கின்றன: {n} செல்கள்",
  "c.host1":"வைரஸ் உடல் செல்லுக்குள் நுழைகிறது","c.host2":"ஃபேஜ் தயிர் பாக்டீரியத்துக்குள் நுழைகிறது","c.burst":"செல் வெடிக்கிறது: {b} புதிய வைரஸ்கள்",
  "q1":"பலகையில்: {vs} nm வைரஸ், {bs} µm நீள பாக்டீரியம். எத்தனை வைரஸ்களை வரிசையாக வைத்தால் பாக்டீரியம் அளவு நீளம் வரும்?",
  "s1a":"{bs} µm = {bs} × 1000 nm = {bn} nm",
  "a1":"சுமார் {k} வைரஸ்கள்",
  "q2":"ஒரு பாக்டீரியம் ஒவ்வொரு {g} நிமிடத்திலும் பிளக்கிறது. 1 இலிருந்து தொடங்கினால் {h} மணி நேரத்தில் எத்தனை பாக்டீரியா இருக்கும்?",
  "s2a":"பிளவுகள் = {h} × 60 ÷ {g} = {n}",
  "a2":"{c} பாக்டீரியா",
  "q3":"தொற்றிய ஒரு செல் {b} புதிய வைரஸ்களை வெளியிடுகிறது; ஒவ்வொன்றும் புதிய செல்லைத் தொற்றுகிறது. 2 சுற்றுகளுக்குப் பின் எத்தனை வைரஸ்கள்?",
  "s3a":"சுற்று 1: {b} வைரஸ்கள்; ஒவ்வொன்றும் மேலும் {b}",
  "a3":"{c} வைரஸ்கள்",
  "q4":"ஒளி நுண்ணோக்கி சுமார் 200 nm வரை காட்டும். அது {v} nm வைரஸைக் காட்டுமா? 2 µm பாக்டீரியத்தை?",
  "s4a":"பாக்டீரியம்: 2 µm = 2000 nm, 200 nm ஐவிடப் பெரியது",
  "s4b":"வைரஸ்: {v} nm, 200 nm ஐவிடச் சிறியது",
  "a4":"பாக்டீரியம் தெரியும்; வைரஸ் தெரியாது (எலக்ட்ரான் நுண்ணோக்கி தேவை)"
 },
 kn:{
  "sw.s.cold":"ನಿಮಗೆ ನೆಗಡಿ ಆಗಿದೆ. ಅದು ಒಂದು ವೈರಸ್‌ನಿಂದ ಬರುತ್ತದೆ.","sw.s.flu":"ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಜನರು ಫ್ಲೂ ಲಸಿಕೆ ಹಾಕಿಸಿಕೊಳ್ಳುತ್ತಾರೆ. ಫ್ಲೂ ಒಂದು ವೈರಸ್‌ನಿಂದ ಬರುತ್ತದೆ.","sw.s.curd":"ಹಾಲಿನಲ್ಲಿರುವ ಉಪಯುಕ್ತ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮೊಸರನ್ನು ತಯಾರಿಸುತ್ತವೆ. ಕೆಲವು ವೈರಸ್‌ಗಳು ಆ ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಮೇಲೆ ದಾಳಿ ಮಾಡುತ್ತವೆ.","sw.s.antibiotic":"ನೆಗಡಿ ಇರುವ ಒಬ್ಬರು ಪ್ರತಿಜೀವಕ (ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಲ್ಲುವ ಔಷಧಿ) ಕೇಳುತ್ತಾರೆ.","sw.sizes":"ಇಲ್ಲಿ ವೈರಸ್‌ನ ಅಗಲ {vs} nm, ಬ್ಯಾಕ್ಟೀರಿಯಂನ ಉದ್ದ {bs} µm. (µm: ಒಂದು ಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದಲ್ಲಿ ಒಂದು ಭಾಗ; nm: ಅದಕ್ಕಿಂತ ಸಾವಿರ ಪಟ್ಟು ಚಿಕ್ಕದು.)","sw.idea":"<b>ಬ್ಯಾಕ್ಟೀರಿಯಂ</b> ಎರಡಾಗಿ ವಿಭಜನೆಯಾಗುವ ಒಂದು ಸಣ್ಣ ಜೀವಂತ ಕೋಶ. <b>ವೈರಸ್</b> ಅದಕ್ಕಿಂತ ತುಂಬಾ ಚಿಕ್ಕದು ಮತ್ತು ಅದು ಕೋಶವಲ್ಲ: ಜೀವಂತ ಕೋಶದೊಳಗೆ ಮಾತ್ರ ಅದು ವೃದ್ಧಿಸಬಲ್ಲದು.","sw.size":"ಗಾತ್ರ: {bs} µm = {bs} × 1000 = {bn} nm. {bn} ÷ {vs} ≈ <b>{k}</b>, ಅಂದರೆ ಸುಮಾರು {k} ವೈರಸ್‌ಗಳನ್ನು ಸಾಲಾಗಿ ಇಟ್ಟರೆ ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂನಷ್ಟು ಉದ್ದ ಆಗುತ್ತವೆ.","sw.burst":"ಸೋಂಕಿತ ಒಂದು ಕೋಶ ಒಡೆದು {b} ಹೊಸ ವೈರಸ್‌ಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಪ್ರತಿಯೊಂದೂ ಇನ್ನೊಂದು ಕೋಶಕ್ಕೆ ಸೋಂಕು ತಗುಲಿಸಿದರೆ: 2 ಸುತ್ತುಗಳ ನಂತರ: {b} × {b} = <b>{b2}</b> ವೈರಸ್‌ಗಳು. ಅದಕ್ಕಾಗಿಯೇ ಕೆಮ್ಮುವಾಗ ಬಾಯಿ ಮುಚ್ಚಿಕೊಳ್ಳುತ್ತೇವೆ ಮತ್ತು ಕೈ ತೊಳೆಯುತ್ತೇವೆ.","sw.e.cold":"ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ನೀರು ಕುಡಿಯಿರಿ, ಕೈ ತೊಳೆಯಿರಿ; ತೀವ್ರ ಜ್ವರ, ಉಸಿರಾಟದ ತೊಂದರೆ ಇದ್ದರೆ ಅಥವಾ ಬಹಳ ದಿನ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.e.flu":"ಲಸಿಕೆ ದೇಹಕ್ಕೆ ವೈರಸ್ ಅನ್ನು ಬೇಗನೆ ಗುರುತಿಸಲು ಕಲಿಸುತ್ತದೆ. ನಿಮಗೆ ಯಾವ ಲಸಿಕೆಗಳು ಸರಿ ಎಂದು ವೈದ್ಯರನ್ನು ಕೇಳಿ.","sw.e.curd":"ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಮೇಲೆ ದಾಳಿ ಮಾಡುವ ವೈರಸ್‌ಗಳು (ಫೇಜ್‌ಗಳು) ಒಂದು ಸಲದ ಮೊಸರನ್ನೆಲ್ಲ ಕೆಡಿಸಬಹುದು.","sw.e.antibiotic":"ಪ್ರತಿಜೀವಕಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ಹಾನಿ ಮಾಡುತ್ತವೆ, ವೈರಸ್‌ಗಳಿಗೆ ಅಲ್ಲ; ಆದ್ದರಿಂದ ಅವು ನೆಗಡಿಯನ್ನು ಗುಣಪಡಿಸುವುದಿಲ್ಲ. ವೈದ್ಯರು ಬರೆದುಕೊಟ್ಟಾಗ ಮಾತ್ರ ಪ್ರತಿಜೀವಕಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ವೈರಸ್ ಗಾತ್ರ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಬದಲಿಸಿ, ಹಸಿರು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಪಕ್ಕದ ವೈರಸ್‌ಗಳ ಸಾಲನ್ನು ನೋಡಿ.",
  "name":"ವೈರಸ್‌ಗಳು ಮತ್ತು ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "idea":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಎರಡಾಗಿ ವಿಭಜನೆಯಾಗುವ ಸಣ್ಣ ಜೀವಂತ ಕೋಶಗಳು. ವೈರಸ್‌ಗಳು ಅವುಗಳಿಗಿಂತ ಸುಮಾರು 10–100 ಪಟ್ಟು ಚಿಕ್ಕವು; ಜೀವಂತ ಕೋಶದೊಳಗೆ ಮಾತ್ರ ವೃದ್ಧಿಸುತ್ತವೆ.",
  "p.vs":"ವೈರಸ್ ಗಾತ್ರ","p.bs":"ಬ್ಯಾಕ್ಟೀರಿಯಂ ಉದ್ದ","p.burst":"ಪ್ರತಿ ಸೋಂಕಿತ ಕೋಶದಿಂದ ಹೊಸ ವೈರಸ್‌ಗಳು",
  "ex.cold":"🤧 ನೆಗಡಿ","ex.flu":"💉 ಫ್ಲೂ ಲಸಿಕೆ","ex.curd":"🥛 ಮೊಸರಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾ","ex.antibiotic":"💊 ಪ್ರತಿಜೀವಕ ಮತ್ತು ವೈರಸ್",
  "v.k":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಉದ್ದದಲ್ಲಿ ಹಿಡಿಯುವ ವೈರಸ್‌ಗಳು","v.b2":"2 ಸುತ್ತುಗಳ ನಂತರ ವೈರಸ್‌ಗಳು",
  "t1":"{bs} µm ಉದ್ದದ ಬ್ಯಾಕ್ಟೀರಿಯಂ {vs} nm ವೈರಸ್‌ಗಿಂತ ಸುಮಾರು {k} ಪಟ್ಟು ಉದ್ದ: ಅದರ ಉದ್ದದಲ್ಲಿ ಸುಮಾರು {k} ವೈರಸ್‌ಗಳು ಹಿಡಿಯುತ್ತವೆ.",
  "t2":"ಬ್ಯಾಕ್ಟೀರಿಯಂ ಒಂದು ಜೀವಂತ ಕೋಶ: ಅದು ಎರಡಾಗಿ ವಿಭಜನೆಯಾಗುತ್ತದೆ (ದ್ವಿವಿದಳನ). ವೈರಸ್ ಕೋಶವಲ್ಲ: ಅದು ಜೀವಂತ ಕೋಶದೊಳಗೆ ಹೋಗಬೇಕು; ಆ ಕೋಶ ಸುಮಾರು {b} ಹೊಸ ವೈರಸ್‌ಗಳನ್ನು ತಯಾರಿಸಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ.",
  "t3":"1 ವೈರಸ್‌ನಿಂದ 2 ಸುತ್ತಿನ ಸೋಂಕಿನಲ್ಲಿ {b} × {b} = {b2} ವೈರಸ್‌ಗಳು. ಕೇಳಿ: ಕೆಮ್ಮುವಾಗ ಬಾಯಿ ಮುಚ್ಚುವುದು, ಕೈ ತೊಳೆಯುವುದು ಏಕೆ?",
  "t4.cold":"ನೆಗಡಿ ವೈರಸ್‌ಗಳಿಂದ ಬರುತ್ತದೆ. ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ, ದ್ರವ ಕುಡಿಯಿರಿ, ಕೈ ತೊಳೆಯಿರಿ; ತೀವ್ರ ಜ್ವರ, ಉಸಿರಾಟದ ತೊಂದರೆ ಇದ್ದರೆ ಅಥವಾ ಬಹಳ ದಿನ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4.flu":"ಫ್ಲೂ ಲಸಿಕೆಯು ವೈರಸ್ ದಾಳಿಗೆ ಮೊದಲೇ ಅದನ್ನು ಗುರುತಿಸಲು ರೋಗನಿರೋಧಕ ವ್ಯವಸ್ಥೆಗೆ ತರಬೇತಿ ನೀಡುತ್ತದೆ. ಯಾವ ಲಸಿಕೆಗಳು ಸೂಕ್ತ ಎಂದು ವೈದ್ಯರು ಅಥವಾ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರನ್ನು ಕೇಳಿ.",
  "t4.curd":"ಹಾಲಿನ ಸಕ್ಕರೆಯನ್ನು ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲವಾಗಿ ಬದಲಿಸುವ ಉಪಯುಕ್ತ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮೊಸರು ತಯಾರಿಸುತ್ತವೆ. ಕೆಲವು ವೈರಸ್‌ಗಳು (ಬ್ಯಾಕ್ಟೀರಿಯೋಫೇಜ್‌ಗಳು) ಈ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮೇಲೆ ದಾಳಿ ಮಾಡಿ ಮೊಸರು ಕೆಡಿಸಬಹುದು.",
  "t4.antibiotic":"ಪ್ರತಿಜೀವಕಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮೇಲೆ (ಉದಾ. ಅವುಗಳ ಕೋಶಭಿತ್ತಿಯ ಮೇಲೆ) ಕೆಲಸ ಮಾಡುತ್ತವೆ; ನೆಗಡಿಯಂತಹ ವೈರಸ್‌ಗಳ ಮೇಲೆ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ. ವೈದ್ಯರು ಸೂಚಿಸಿದರೆ ಮಾತ್ರ ಪ್ರತಿಜೀವಕ ಸೇವಿಸಿ.",
  "c.size":"ನಿಜವಾದ ಗಾತ್ರಗಳು, ವರ್ಧಿಸಿ","c.bac":"ಬ್ಯಾಕ್ಟೀರಿಯಂ {bs} µm","c.row":"≈ {k} ವೈರಸ್‌ಗಳು ({vs} nm) ಸಾಲಾಗಿ","c.vzoom":"ವೈರಸ್ {vs} nm (ದೊಡ್ಡದಾಗಿ)",
  "c.noab":"ಪ್ರತಿಜೀವಕಗಳು ವೈರಸ್ ಕೊಲ್ಲುವುದಿಲ್ಲ","c.mult":"ಇವು ಹೇಗೆ ವೃದ್ಧಿಸುತ್ತವೆ","c.fission":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ವಿಭಜನೆ: {n} ಕೋಶಗಳು",
  "c.host1":"ವೈರಸ್ ದೇಹದ ಕೋಶದೊಳಗೆ ಹೋಗುತ್ತದೆ","c.host2":"ಫೇಜ್ ಮೊಸರಿನ ಬ್ಯಾಕ್ಟೀರಿಯಂ ಒಳಗೆ ಹೋಗುತ್ತದೆ","c.burst":"ಕೋಶ ಒಡೆಯುತ್ತದೆ: {b} ಹೊಸ ವೈರಸ್‌ಗಳು",
  "q1":"ಫಲಕದಲ್ಲಿ: {vs} nm ವೈರಸ್ ಮತ್ತು {bs} µm ಉದ್ದದ ಬ್ಯಾಕ್ಟೀರಿಯಂ. ಎಷ್ಟು ವೈರಸ್‌ಗಳನ್ನು ಸಾಲಾಗಿ ಇಟ್ಟರೆ ಬ್ಯಾಕ್ಟೀರಿಯಂನಷ್ಟು ಉದ್ದವಾಗುತ್ತದೆ?",
  "s1a":"{bs} µm = {bs} × 1000 nm = {bn} nm",
  "a1":"ಸುಮಾರು {k} ವೈರಸ್‌ಗಳು",
  "q2":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಪ್ರತಿ {g} ನಿಮಿಷಕ್ಕೆ ವಿಭಜನೆಯಾಗುತ್ತದೆ. 1 ರಿಂದ ಆರಂಭಿಸಿದರೆ {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಬ್ಯಾಕ್ಟೀರಿಯಾ?",
  "s2a":"ವಿಭಜನೆಗಳು = {h} × 60 ÷ {g} = {n}",
  "a2":"{c} ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "q3":"ಒಂದು ಸೋಂಕಿತ ಕೋಶ {b} ಹೊಸ ವೈರಸ್‌ಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ಪ್ರತಿಯೊಂದೂ ಹೊಸ ಕೋಶಕ್ಕೆ ಸೋಂಕು ತರುತ್ತದೆ. 2 ಸುತ್ತುಗಳ ನಂತರ ಎಷ್ಟು ವೈರಸ್‌ಗಳು?",
  "s3a":"ಸುತ್ತು 1: {b} ವೈರಸ್‌ಗಳು; ಪ್ರತಿಯೊಂದರಿಂದ ಇನ್ನೂ {b}",
  "a3":"{c} ವೈರಸ್‌ಗಳು",
  "q4":"ಬೆಳಕಿನ ಸೂಕ್ಷ್ಮದರ್ಶಕ ಸುಮಾರು 200 nm ವರೆಗೆ ತೋರಿಸಬಲ್ಲದು. ಅದು {v} nm ವೈರಸ್ ತೋರಿಸಬಹುದೇ? 2 µm ಬ್ಯಾಕ್ಟೀರಿಯಂ?",
  "s4a":"ಬ್ಯಾಕ್ಟೀರಿಯಂ: 2 µm = 2000 nm, 200 nm ಗಿಂತ ದೊಡ್ಡದು",
  "s4b":"ವೈರಸ್: {v} nm, 200 nm ಗಿಂತ ಚಿಕ್ಕದು",
  "a4":"ಬ್ಯಾಕ್ಟೀರಿಯಂ ಕಾಣುತ್ತದೆ; ವೈರಸ್ ಕಾಣುವುದಿಲ್ಲ (ಇಲೆಕ್ಟ್ರಾನ್ ಸೂಕ್ಷ್ಮದರ್ಶಕ ಬೇಕು)"
 }
},
kw:{
  en:{law:["virus","viruses","viral","bacteriophage","phage","virus vs bacteria","viruses and bacteria"],
    ex:{cold:["common cold","cold virus","runny nose","sneez"],flu:["flu","influenza","vaccine"],curd:["curd","yogurt","yoghurt","phage"],antibiotic:["antibiotic"]},
    param:{vs:["virus"],bs:["bacterium"],burst:["burst"]},
    burst:["new viruses","burst","releases","copies"]},
  es:{law:["virus","bacteriófago","fago","vírico","viral"],
    ex:{cold:["resfriado","catarro"],flu:["gripe","vacuna"],curd:["yogur","cuajada"],antibiotic:["antibiótico"]},
    param:{vs:["virus"],bs:["bacteria"]},
    burst:["virus nuevos","nuevos virus","libera","copias"]},
  hi:{law:["वायरस","विषाणु","जीवाणुभोजी"],
    ex:{cold:["ज़ुकाम","जुकाम","सर्दी"],flu:["फ्लू","टीका"],curd:["दही"],antibiotic:["एंटीबायोटिक","प्रतिजैविक"]},
    param:{vs:["विषाणु","वायरस"],bs:["जीवाणु","बैक्टीरिया"]},
    burst:["नए विषाणु","नए वायरस","छोड़ती"]},
  te:{law:["వైరస్","బ్యాక్టీరియోఫేజ్"],
    ex:{cold:["జలుబు"],flu:["ఫ్లూ","టీకా"],curd:["పెరుగు"],antibiotic:["యాంటీబయాటిక్"]},
    param:{vs:["వైరస్"],bs:["బ్యాక్టీరియ"]},
    burst:["కొత్త వైరస్"]},
  ta:{law:["வைரஸ்","நச்சுயிரி","பாக்டீரியோஃபேஜ்"],
    ex:{cold:["ஜலதோஷ","சளி"],flu:["ஃப்ளூ","தடுப்பூசி"],curd:["தயிர்"],antibiotic:["நுண்ணுயிர் எதிர்ப்பி"]},
    param:{vs:["வைரஸ்"],bs:["பாக்டீரிய"]},
    burst:["புதிய வைரஸ்"]},
  kn:{law:["ವೈರಸ್","ಬ್ಯಾಕ್ಟೀರಿಯೋಫೇಜ್"],
    ex:{cold:["ನೆಗಡಿ"],flu:["ಫ್ಲೂ","ಲಸಿಕೆ"],curd:["ಮೊಸರು"],antibiotic:["ಪ್ರತಿಜೀವಕ"]},
    param:{vs:["ವೈರಸ್"],bs:["ಬ್ಯಾಕ್ಟೀರಿಯ"]},
    burst:["ಹೊಸ ವೈರಸ್"]}
}
});
})(window.TB);
