// Teeth & Dental Health — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick}=TB;
const ID='teeth', tx=TB.tr(ID);
const CRIT=5.5; // enamel starts to dissolve below about pH 5.5
// mouth pH after one sugary snack (Stephan curve): falls to pmin in 3 min, then saliva brings it back to 7 by R minutes
const phAt=(p,m)=>{ const f=m<3?m/3:Math.max(0,1-(m-3)/(p.R-3)); return 7-(7-p.pm)*f; };
const below=p=>{ const d=7-p.pm; return d>1.5?p.R*(1-1.5/d):0; };   // minutes below pH 5.5 for one snack
TB.topic({
id:ID, subj:'bio', ord:45, short:'T = n × a',
hint:[],
// tooth / enamel / dentist words: beat the pH topic (acids) and digestion
route:[{kw:'th',s:9}],
formula:'T = n × a',
params:{ n:{l:'p.n',u:'',min:0,max:10,step:1}, pm:{l:'p.pm',u:'',min:4,max:6.8,step:0.1}, R:{l:'p.R',u:'',min:10,max:60,step:1} },
examples:[
  {id:'brush',set:{n:3,pm:5,R:30}},
  {id:'soda',set:{n:6,pm:4.2,R:40}},
  {id:'milk',set:{n:5,pm:4.8,R:35}},
  {id:'dentist',set:{n:2,pm:5.3,R:20}}
],
calc(p){ const a=below(p), T=p.n*a; return {a,T,w:7*T}; },
vals(p,r){ const m=' '+tx('u.min'); return [[tx('p.n'),fmt(p.n)],[tx('p.pm'),'pH '+fmt(p.pm,1)],[tx('p.R'),fmt(p.R)+m],[tx('v.a'),fmt(r.a,1)+m],[tx('v.T'),fmt(r.T,0)+m],[tx('v.w'),fmt(r.w,0)+m],[tx('v.st'),tx(r.T>60?'s.high':r.T>20?'s.mid':'s.low')]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), risk=tx(r.T>60?'s.high':r.T>20?'s.mid':'s.low');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const who=['brush','soda','milk','dentist'].includes(ex.id)?ex.id:'brush';
  const v={n:fmt(p.n),pm:fmt(p.pm,1),R:fmt(p.R),a:fmt(r.a,1),T:fmt(r.T,1),w:fmt(r.w,0),risk,eq:fmt(p.n*Math.round(r.a*10)/10,1)===fmt(r.T,1)?'=':'≈'};
  out.push(S((p.n===0?'n0.':p.n===1?'n1.':'n.')+who,v));
  out.push(S('idea'));
  out.push(r.a>0?S('fall',v):S('safe',v));
  if(r.a>0) out.push(p.n===0?S('zero'):S('day',v));
  if(ex.id==='dentist') out.push(S('dentist'));
  out.push(S(p.n===0?'try0':'try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{n:fmt(p.n),p:fmt(p.pm,1)}),r.a>0?tx('t2',{a:fmt(r.a,1),T:fmt(r.T,0),w:fmt(r.w,0)}):tx('t2.safe'),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, tm=fin?3:(t*8)%60, ph=phAt(p,tm), acid=ph<CRIT&&p.n>0;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='brush'){ c.fillStyle='#e0f7fa'; c.fillRect(10,64,320,466); c.fillStyle='#b2ebf2'; for(let k=0;k<6;k++) c.fillRect(10+k*56,64,2,466);
    c.fillStyle='#fff'; rr(c,60,330,210,70,20); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(150,300,10,40);
    const a=Math.sin((fin?0:t)*10)*14; c.save(); c.translate(160+a,200); c.rotate(-0.5); c.fillStyle='#42a5f5'; rr(c,-80,-7,130,14,7); c.fill(); c.fillStyle='#fff'; c.fillRect(50,-14,40,10); c.restore();
    c.fillStyle='#fff'; c.font='800 26px '+CF; c.textAlign='center'; c.fillText('🫧',230+a,160); c.fillText('🪥',90,140); }
  else if(id==='soda'){ c.fillStyle='#fff3e0'; c.fillRect(10,64,320,466); c.fillStyle='#a1887f'; c.fillRect(10,400,320,130);
    [[70,'#e53935'],[150,'#43a047'],[230,'#fb8c00']].forEach(([x,col])=>{ c.fillStyle=col; rr(c,x-26,270,52,130,12); c.fill(); c.fillStyle='#cfd8dc'; c.fillRect(x-22,262,44,10); });
    c.fillStyle='rgba(255,255,255,0.85)'; for(let k=0;k<9;k++){ const y=380-((fin?0:t)*50+k*26)%120; c.beginPath(); c.arc(64+(k%3)*80+(k*7)%14,y,3,0,7); c.fill(); }
    c.fillStyle='#fff'; c.font='800 30px '+CF; c.textAlign='center'; c.fillText('🍬',90,180); c.fillText('🍫',220,170); }
  else if(id==='milk'){ c.fillStyle='#f3e5f5'; c.fillRect(10,64,320,466); person(c,90,470,1.0,'#8e24aa');
    const lose=fin?1:clamp(((t%6)-1)/3,0,1);
    for(let k=0;k<10;k++){ const x=150+k*16, up=(k===4); c.fillStyle='#fff'; rr(c,x,up?200-30*lose:200,13,18,4); c.fill(); }
    for(let k=0;k<16;k++){ const x=145+(k%8)*20, y=280+Math.floor(k/8)*30; c.fillStyle='#fffde7'; rr(c,x,y,16,22,4); c.fill(); }
    label(c,tx('c.20'),230,250,'#ab47bc',13); label(c,tx('c.32'),230,350,THEME.ink,13); }
  else { c.fillStyle='#e8f5e9'; c.fillRect(10,64,320,466); c.fillStyle='#4db6ac'; c.beginPath(); c.moveTo(40,420); c.lineTo(260,330); c.lineTo(290,360); c.lineTo(70,450); c.fill();
    c.fillStyle='#ffcc80'; c.beginPath(); c.arc(70,400,18,0,7); c.fill(); c.fillStyle='#fffde7'; c.beginPath(); c.arc(200,170,40,0,7); c.fill();
    const a=(fin?0:Math.sin(t*2))*10; c.strokeStyle='#78909c'; c.lineWidth=4; c.beginPath(); c.moveTo(220,260+a); c.lineTo(110,380+a); c.stroke(); c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(106,384+a,9,0,7); c.fill();
    person(c,250,470,1.1,'#00897b'); }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- middle: a tooth in section; acid attacks the enamel while the pH is below 5.5
  const cx=490; c.fillStyle=THEME.panel; rr(c,340,64,300,466,14); c.fill();
  c.fillStyle='#f48fb1'; c.fillRect(350,300,280,120); c.fillStyle='#d7ccc8'; c.fillRect(350,420,280,100);
  const tooth=(s)=>{ c.beginPath(); c.moveTo(cx-80*s,120+(1-s)*30); c.quadraticCurveTo(cx,96+(1-s)*30,cx+80*s,120+(1-s)*30); c.lineTo(cx+70*s,290); c.lineTo(cx+44*s,470-(1-s)*40); c.lineTo(cx+12*s,470-(1-s)*40); c.lineTo(cx,330); c.lineTo(cx-12*s,470-(1-s)*40); c.lineTo(cx-44*s,470-(1-s)*40); c.lineTo(cx-70*s,290); c.closePath(); };
  c.fillStyle='#fafafa'; tooth(1); c.fill(); c.fillStyle='#ffe0b2'; tooth(0.8); c.fill(); c.fillStyle='#ef9a9a'; tooth(0.3); c.fill(); c.fillStyle='rgba(244,143,177,0.6)'; c.fillRect(350,300,280,120); c.fillStyle='rgba(215,204,200,0.6)'; c.fillRect(350,420,280,100);
  const spots=clamp(Math.round(r.T/15),0,8);
  for(let k=0;k<spots;k++){ const x=cx-60+k*17, y=114+Math.abs(k-3.5)*3; c.fillStyle='#795548'; c.beginPath(); c.arc(x,y+4,4+(k%3),0,7); c.fill(); }
  if(acid){ c.fillStyle='#ff7043'; for(let k=0;k<12;k++){ const f=((fin?0.5:t*1.3)+k/12)%1, x=cx-90+k*16; c.beginPath(); c.arc(x,74+40*f,3.5,0,7); c.fill(); } }
  label(c,tx('c.enamel'),cx-112,150,THEME.ink,12); label(c,tx('c.dentine'),cx+112,200,THEME.ink,12); label(c,tx('c.pulp'),cx,250,'#ffcdd2',12); label(c,tx('c.gum'),cx-108,330,THEME.ink,12);
  label(c,acid?tx('c.attack'):tx('c.safe'),cx,500,acid?THEME.force:THEME.good,14);
  // ---- right: the pH after one sugary snack (Stephan curve)
  readout(c,[`T = n × a = ${fmt(p.n)} × ${fmt(r.a,1)}`,tx('c.T',{T:fmt(r.T,0)})],652,10);
  const X0=690, X1=935, Y0=140, Y1=430, X=m=>X0+(X1-X0)*m/60, Y=v=>Y1-(Y1-Y0)*clamp((v-4)/3.5,0,1);
  c.fillStyle=THEME.panel; rr(c,652,108,300,420,12); c.fill();
  c.fillStyle='rgba(255,95,168,0.18)'; c.fillRect(X0,Y(CRIT),X1-X0,Y1-Y(CRIT));
  c.strokeStyle=THEME.force; c.setLineDash([6,4]); c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y(CRIT)); c.lineTo(X1,Y(CRIT)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(X0,Y0); c.lineTo(X0,Y1); c.lineTo(X1,Y1); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=120;i++){ const m=i/2, y=Y(phAt(p,m)); i?c.lineTo(X(m),y):c.moveTo(X(m),y); } c.stroke();
  c.fillStyle=acid?THEME.force:THEME.good; c.beginPath(); c.arc(X(tm),Y(ph),7,0,7); c.fill();
  c.fillStyle=THEME.muted; c.font='600 12px '+CF; c.textAlign='right'; [4,5,5.5,6,7].forEach(v=>c.fillText(String(v),X0-6,Y(v)+4));
  c.textAlign='center'; [0,20,40,60].forEach(m=>c.fillText(String(m),X(m),Y1+16));
  label(c,'pH '+fmt(ph,1),X(tm)+(tm>45?-40:40),Y(ph)-18,acid?THEME.force:THEME.good,13);
  label(c,tx('c.line'),812,Y(CRIT)+16,THEME.force,12); label(c,tx('c.time'),812,470,THEME.muted,13);
  label(c,tx('c.a',{a:fmt(r.a,1)}),812,500,THEME.gold,13);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{n:fmt(p.n),a:fmt(r.a,1)}),steps:[tx('s1a',{n:fmt(p.n),a:fmt(r.a,1),T:fmt(r.T,1)}),tx('s1b',{T:fmt(r.T,1),w:fmt(r.w,0)})],ans:tx('a1',{T:fmt(r.T,1),w:fmt(r.w,0)})};
  const n2=pick([6,7,8]), m2=pick([2,3]), a2=pick([15,20,25]), d2=(n2-m2)*a2;
  const q2={q:tx('q2',{n:n2,m:m2,a:a2}),steps:[tx('s2a',{n:n2,m:m2,a:a2,d:d2}),tx('s2b',{d:d2,w:d2*7})],ans:tx('a2',{w:d2*7})};
  const pr=pick([[5,7],[4,6],[5,6],[4,7],[4.5,6.5]]), d3=Math.round(pr[1]-pr[0]), x3=Math.pow(10,d3);
  const q3={q:tx('q3',{a:pr[0],b:pr[1]}),steps:[tx('s3a',{a:pr[0],b:pr[1],d:d3}),`10^${d3} = ${fmt(x3)}`],ans:tx('a3',{x:fmt(x3)})};
  const k4=pick([6,8,10,12,14]);
  const q4={q:tx('q4',{k:k4}),steps:[tx('s4a'),`32 − ${k4} = ${32-k4}`],ans:tx('a4',{x:32-k4})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{}; let prev=0;
  nums.forEach(n=>{ const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), b=raw.slice(prev,n.at), st=l=>(l||[]).some(w=>a.startsWith(w)); prev=n.at+String(n.v).length;
    if(n.kind&&n.kind!=='length'&&n.kind!=='mass') return;
    if(/\bph\b[^\d]{0,14}$/.test(b)){ setP('pm',n.v,'pH '+fmt(n.v,1)); n.kind='used'; return; }
    if(st(K.minw)){ setP('R',n.v); n.kind='used'; return; }
    if(!n.kind&&(st(K.snackw)||x.has(a.slice(0,14),K.snackw))&&n.v<=10&&Number.isInteger(n.v)){ setP('n',n.v); n.kind='used'; } }); },
tests:[
  ["en","brushing teeth twice a day: 3 sugary snacks a day, plaque pH falls to 5, back in 30 minutes","brush",{"n":3,"pm":5,"R":30}],
  ["en","sugary drinks and acid on teeth: 6 sodas a day, pH 4.2, enamel attacked for 40 minutes","soda",{"n":6,"pm":4.2,"R":40}],
  ["en","milk teeth vs permanent teeth: a child eats 5 sweets a day, pH 4.8","milk",{"n":5,"pm":4.8}],
  ["en","dentist check-up for tooth decay: 2 snacks a day, pH 5.3, 20 min","dentist",{"n":2,"pm":5.3,"R":20}],
  ["es","bebidas azucaradas y los dientes: 6 refrescos al día, pH 4.2","soda",{"n":6,"pm":4.2}],
  ["es","dientes de leche y dientes permanentes: 5 dulces al día","milk",{"n":5}],
  ["hi","दिन में दो बार दाँत ब्रश करना: दिन में 3 बार मीठा, pH 5","brush",{"n":3,"pm":5}],
  ["hi","दंत चिकित्सक से जाँच: दाँतों में सड़न, 2 बार मीठा, pH 5.3","dentist",{"n":2,"pm":5.3}],
  ["te","తీపి పానీయాలు, దంతాలపై ఆమ్లం: రోజుకు 6 సోడాలు, pH 4.2","soda",{"n":6,"pm":4.2}],
  ["te","పాల పళ్ళు, శాశ్వత దంతాలు: రోజుకు 5 సార్లు తీపి","milk",{"n":5}],
  ["ta","பல் மருத்துவர் பரிசோதனை: பல் சொத்தை, pH 5.3, 20 நிமிடம்","dentist",{"pm":5.3,"R":20}],
  ["ta","தினமும் இருமுறை பற்களைத் துலக்குதல்: 3 முறை இனிப்பு, pH 5","brush",{"n":3,"pm":5}],
  ["kn","ಹಾಲು ಹಲ್ಲು ಮತ್ತು ಶಾಶ್ವತ ಹಲ್ಲು: ದಿನಕ್ಕೆ 5 ಬಾರಿ ಸಿಹಿ, pH 4.8","milk",{"n":5,"pm":4.8}],
  ["kn","ಸಿಹಿ ಪಾನೀಯಗಳು ಮತ್ತು ಹಲ್ಲುಗಳು: ದಿನಕ್ಕೆ 6 ಸೋಡಾ, pH 4.2","soda",{"n":6,"pm":4.2}]
],
i18n:{
 en:{
  "sw.n0.brush":"You have no sugary snacks or drinks at all.","sw.n1.brush":"You have {n} sugary snack or drink a day.","sw.n.brush":"You have {n} sugary snacks or drinks a day.","sw.n0.soda":"You sip no sugary snacks or drinks at all.","sw.n1.soda":"You sip {n} sugary snack or drink a day.","sw.n.soda":"You sip {n} sugary snacks or drinks a day.","sw.n0.milk":"A young child with milk teeth has no sugary snacks or drinks at all.","sw.n1.milk":"A young child with milk teeth has {n} sugary snack or drink a day.","sw.n.milk":"A young child with milk teeth has {n} sugary snacks or drinks a day.","sw.n0.dentist":"A patient at the dentist says they have no sugary snacks or drinks at all.","sw.n1.dentist":"A patient at the dentist says they have {n} sugary snack or drink a day.","sw.n.dentist":"A patient at the dentist says they have {n} sugary snacks or drinks a day.","sw.idea":"Germs in the sticky film on teeth (<b>plaque</b>) turn sugar into acid. <b>pH</b> measures acid: 7 is neutral, lower means more acid. Below pH 5.5 the acid dissolves <b>enamel</b>, the hard white coat of a tooth.","sw.fall":"After each sugary time the pH falls to {pm}, and saliva (spit) takes {R} minutes to bring it back to 7. So the mouth stays below 5.5 for about <b>{a} minutes</b> each time.","sw.safe":"After each sugary time the pH falls only to {pm}, which is not below 5.5, so the enamel is safe and saliva repairs any tiny damage.","sw.zero":"With no sugary snacks, there is no acid attack at all: 0 minutes a day.","sw.day":"Acid attack a day: {n} × {a} {eq} <b>{T} minutes</b>. A week: {T} × 7 ≈ {w} minutes. Risk of decay: <b>{risk}</b>.","sw.dentist":"Brush twice a day, and see a dentist if a tooth aches.","sw.try0":"Try it: raise the \"sugary snacks or drinks a day\" slider and watch the acid minutes grow.","sw.try":"Try it: lower the \"sugary snacks or drinks a day\" slider and watch the acid minutes and the risk go down.",
  "name":"Teeth & Dental Health",
  "fsub":"acid attack a day = sugary snacks or drinks a day × minutes the mouth stays below pH 5.5 after each one",
  "idea":"Bacteria in plaque turn sugar into acid. Below about pH 5.5 the acid dissolves enamel, the hardest part of the body; saliva then brings the pH back up and repairs early damage. Fewer sugar times and twice-daily brushing protect teeth.",
  "p.n":"sugary snacks or drinks a day","p.pm":"lowest pH after sugar","p.R":"minutes for saliva to recover","u.min":"min",
  "ex.brush":"🪥 Brushing twice a day","ex.soda":"🥤 Sugary drinks and acid","ex.milk":"🦷 Milk teeth and permanent teeth","ex.dentist":"🩺 Dentist check-up",
  "v.a":"below pH 5.5 each time","v.T":"acid attack a day","v.w":"acid attack a week","v.st":"risk of decay",
  "s.low":"low","s.mid":"medium","s.high":"high",
  "t1":"{n} sugary snacks or drinks a day: after each one, plaque bacteria make acid and the pH falls to {p}.",
  "t2":"Below pH 5.5 enamel dissolves: about {a} min each time, so {T} min of acid attack a day ({w} min a week).",
  "t2.safe":"The pH stays at or above 5.5, so the enamel is not dissolved, and saliva repairs any early damage.",
  "t3.brush":"Brush twice a day for two minutes with fluoride toothpaste: it removes plaque, and fluoride makes enamel harder to dissolve.",
  "t3.soda":"Sugary and fizzy drinks bring sugar and acid together. Sipping one slowly keeps the pH low for a long time; water or plain milk is kinder to teeth.",
  "t3.milk":"Children have 20 milk teeth; from about age 6 they are replaced by 32 permanent teeth. Milk teeth have thinner enamel and decay faster, so they need care too.",
  "t3.dentist":"A dentist can find small cavities before they hurt. Have a check-up as your dentist advises, often every six months, and see a dentist if a tooth aches.",
  "t4":"Ask: which is worse, one sweet after lunch or the same sweet nibbled all afternoon? (Nibbling: many acid attacks instead of one.)",
  "c.set.brush":"Bathroom: brushing","c.set.soda":"Canteen: sugary drinks","c.set.milk":"Growing up","c.set.dentist":"Dentist's clinic",
  "c.20":"20 milk teeth","c.32":"32 permanent teeth","c.enamel":"enamel","c.dentine":"dentine","c.pulp":"pulp","c.gum":"gum",
  "c.attack":"acid is dissolving enamel","c.safe":"safe: saliva repairs","c.T":"= {T} min a day","c.line":"pH 5.5: enamel dissolves below","c.time":"minutes after sugar","c.a":"below 5.5 for {a} min",
  "q1":"On the board: {n} sugary snacks a day, each keeping the mouth below pH 5.5 for {a} min. How many minutes of acid attack is that a day and a week?",
  "s1a":"{n} × {a} min = {T} min a day",
  "s1b":"{T} min × 7 = {w} min a week",
  "a1":"{T} min a day; {w} min a week",
  "q2":"A student eats sweets {n} times a day; each time causes {a} min of acid attack. If they cut down to {m} times, how many minutes of acid attack are saved each week?",
  "s2a":"({n} − {m}) × {a} = {d} min a day",
  "s2b":"{d} × 7 = {w} min a week",
  "a2":"{w} min a week",
  "q3":"How many times more acidic is pH {a} than pH {b}?",
  "s3a":"Each step of 1 in pH is 10 times: {b} − {a} = {d} steps",
  "a3":"{x} times more acidic",
  "q4":"A child already has {k} permanent teeth. How many more will come before all the permanent teeth are there?",
  "s4a":"An adult has 32 permanent teeth (a child has 20 milk teeth)",
  "a4":"{x} more teeth"
 },
 es:{
  "sw.n0.brush":"No tomas nada azucarado en todo el día.","sw.n1.brush":"Tomas algo azucarado (comida o bebida) {n} vez al día.","sw.n.brush":"Tomas algo azucarado (comida o bebida) {n} veces al día.","sw.n0.soda":"No bebes ni comes nada azucarado en todo el día.","sw.n1.soda":"Bebes a sorbos algo azucarado {n} vez al día.","sw.n.soda":"Bebes a sorbos algo azucarado {n} veces al día.","sw.n0.milk":"Un niño pequeño con dientes de leche no toma nada azucarado en todo el día.","sw.n1.milk":"Un niño pequeño con dientes de leche toma algo azucarado {n} vez al día.","sw.n.milk":"Un niño pequeño con dientes de leche toma algo azucarado {n} veces al día.","sw.n0.dentist":"Un paciente en el dentista dice que no toma nada azucarado en todo el día.","sw.n1.dentist":"Un paciente en el dentista dice que toma algo azucarado {n} vez al día.","sw.n.dentist":"Un paciente en el dentista dice que toma algo azucarado {n} veces al día.","sw.idea":"Los gérmenes de la capa pegajosa de los dientes (<b>placa</b>) convierten el azúcar en ácido. El <b>pH</b> mide el ácido: 7 es neutro y más bajo significa más ácido. Por debajo de pH 5.5 el ácido disuelve el <b>esmalte</b>, la capa blanca y dura del diente.","sw.fall":"Después de cada toma azucarada el pH baja a {pm}, y la saliva tarda {R} minutos en devolverlo a 7. Así que la boca se queda por debajo de 5.5 unos <b>{a} minutos</b> cada vez.","sw.safe":"Después de cada toma azucarada el pH solo baja a {pm}, que no está por debajo de 5.5, así que el esmalte está a salvo y la saliva repara cualquier daño pequeño.","sw.zero":"Sin nada azucarado no hay ningún ataque ácido: 0 minutos al día.","sw.day":"Ataque ácido al día: {n} × {a} {eq} <b>{T} minutos</b>. A la semana: {T} × 7 ≈ {w} minutos. Riesgo de caries: <b>{risk}</b>.","sw.dentist":"Cepíllate dos veces al día y ve al dentista si te duele un diente.","sw.try0":"Pruébalo: sube el control \"tomas azucaradas al día\" y mira cómo crecen los minutos de ácido.","sw.try":"Pruébalo: baja el control \"tomas azucaradas al día\" y mira cómo bajan los minutos de ácido y el riesgo.",
  "name":"Los dientes y la salud dental",
  "fsub":"ataque ácido al día = tomas azucaradas al día × minutos que la boca queda por debajo de pH 5.5 tras cada una",
  "idea":"Las bacterias de la placa convierten el azúcar en ácido. Por debajo de pH 5.5, más o menos, el ácido disuelve el esmalte, la parte más dura del cuerpo; luego la saliva sube el pH y repara el daño inicial. Menos tomas de azúcar y cepillarse dos veces al día protegen los dientes.",
  "p.n":"tomas azucaradas al día","p.pm":"pH más bajo tras el azúcar","p.R":"minutos para que la saliva lo recupere","u.min":"min",
  "ex.brush":"🪥 Cepillarse dos veces al día","ex.soda":"🥤 Bebidas azucaradas y ácido","ex.milk":"🦷 Dientes de leche y permanentes","ex.dentist":"🩺 Revisión con el dentista",
  "v.a":"bajo pH 5.5 cada vez","v.T":"ataque ácido al día","v.w":"ataque ácido a la semana","v.st":"riesgo de caries",
  "s.low":"bajo","s.mid":"medio","s.high":"alto",
  "t1":"{n} tomas azucaradas al día: tras cada una, las bacterias de la placa producen ácido y el pH baja a {p}.",
  "t2":"Por debajo de pH 5.5 el esmalte se disuelve: unos {a} min cada vez, es decir {T} min de ataque ácido al día ({w} min a la semana).",
  "t2.safe":"El pH no baja de 5.5, así que el esmalte no se disuelve y la saliva repara cualquier daño inicial.",
  "t3.brush":"Cepíllate dos veces al día durante dos minutos con pasta con flúor: quita la placa, y el flúor hace que el esmalte se disuelva con más dificultad.",
  "t3.soda":"Las bebidas azucaradas y con gas traen azúcar y ácido juntos. Beber una a sorbos lentos mantiene el pH bajo mucho tiempo; el agua o la leche sola cuidan más los dientes.",
  "t3.milk":"Los niños tienen 20 dientes de leche; desde los 6 años, más o menos, los sustituyen 32 dientes permanentes. Los de leche tienen el esmalte más fino y se cariean antes, así que también hay que cuidarlos.",
  "t3.dentist":"El dentista puede encontrar caries pequeñas antes de que duelan. Hazte revisiones cuando te indique tu dentista, a menudo cada seis meses, y ve al dentista si te duele un diente.",
  "t4":"Pregunta: ¿qué es peor, un dulce después de comer o el mismo dulce mordisqueado toda la tarde? (Mordisquear: muchos ataques ácidos en vez de uno).",
  "c.set.brush":"Baño: cepillado","c.set.soda":"Cafetería: bebidas azucaradas","c.set.milk":"Al crecer","c.set.dentist":"Consulta del dentista",
  "c.20":"20 dientes de leche","c.32":"32 dientes permanentes","c.enamel":"esmalte","c.dentine":"dentina","c.pulp":"pulpa","c.gum":"encía",
  "c.attack":"el ácido disuelve el esmalte","c.safe":"a salvo: la saliva repara","c.T":"= {T} min al día","c.line":"pH 5.5: por debajo se disuelve","c.time":"minutos tras el azúcar","c.a":"bajo 5.5 durante {a} min",
  "q1":"En la pizarra: {n} tomas azucaradas al día, cada una deja la boca bajo pH 5.5 durante {a} min. ¿Cuántos minutos de ataque ácido son al día y a la semana?",
  "s1a":"{n} × {a} min = {T} min al día",
  "s1b":"{T} min × 7 = {w} min a la semana",
  "a1":"{T} min al día; {w} min a la semana",
  "q2":"Un alumno come dulces {n} veces al día; cada vez causa {a} min de ataque ácido. Si baja a {m} veces, ¿cuántos minutos de ataque ácido se ahorra cada semana?",
  "s2a":"({n} − {m}) × {a} = {d} min al día",
  "s2b":"{d} × 7 = {w} min a la semana",
  "a2":"{w} min a la semana",
  "q3":"¿Cuántas veces más ácido es un pH {a} que un pH {b}?",
  "s3a":"Cada paso de 1 en el pH es 10 veces: {b} − {a} = {d} pasos",
  "a3":"{x} veces más ácido",
  "q4":"Un niño ya tiene {k} dientes permanentes. ¿Cuántos le faltan por salir hasta tenerlos todos?",
  "s4a":"Un adulto tiene 32 dientes permanentes (un niño tiene 20 de leche)",
  "a4":"faltan {x} dientes"
 },
 hi:{
  "sw.n0.brush":"आप दिन भर में कुछ भी मीठा नहीं खाते-पीते।","sw.n1.brush":"आप दिन में {n} बार कुछ मीठा खाते या पीते हैं।","sw.n.brush":"आप दिन में {n} बार कुछ मीठा खाते या पीते हैं।","sw.n0.soda":"आप दिन भर में कोई मीठा पेय नहीं पीते, न कुछ मीठा खाते।","sw.n1.soda":"आप दिन में {n} बार मीठे पेय की चुस्कियाँ लेते हैं।","sw.n.soda":"आप दिन में {n} बार मीठे पेय की चुस्कियाँ लेते हैं।","sw.n0.milk":"दूध के दाँतों वाला एक छोटा बच्चा दिन भर में कुछ भी मीठा नहीं खाता-पीता।","sw.n1.milk":"दूध के दाँतों वाला एक छोटा बच्चा दिन में {n} बार कुछ मीठा खाता या पीता है।","sw.n.milk":"दूध के दाँतों वाला एक छोटा बच्चा दिन में {n} बार कुछ मीठा खाता या पीता है।","sw.n0.dentist":"दंत चिकित्सक के पास आया एक मरीज़ बताता है कि वह दिन भर में कुछ भी मीठा नहीं खाता-पीता।","sw.n1.dentist":"दंत चिकित्सक के पास आया एक मरीज़ बताता है कि वह दिन में {n} बार कुछ मीठा खाता या पीता है।","sw.n.dentist":"दंत चिकित्सक के पास आया एक मरीज़ बताता है कि वह दिन में {n} बार कुछ मीठा खाता या पीता है।","sw.idea":"दाँतों पर जमी चिपचिपी परत (<b>दंत-मैल</b>) के रोगाणु शर्करा को अम्ल में बदलते हैं। <b>pH</b> अम्ल को मापता है: 7 उदासीन है, उससे कम यानी ज़्यादा अम्ल। pH 5.5 से नीचे अम्ल <b>दंतवल्क</b> को घोलता है, जो दाँत की कठोर सफ़ेद परत है।","sw.fall":"हर बार मीठा लेने के बाद pH गिरकर {pm} हो जाता है, और लार (थूक) को इसे वापस 7 तक लाने में {R} मिनट लगते हैं। इसलिए हर बार मुँह लगभग <b>{a} मिनट</b> तक 5.5 से नीचे रहता है।","sw.safe":"हर बार मीठा लेने के बाद pH केवल {pm} तक गिरता है, जो 5.5 से नीचे नहीं है, इसलिए दंतवल्क सुरक्षित है और लार हर छोटी क्षति ठीक कर देती है।","sw.zero":"कुछ भी मीठा न लें तो अम्ल का हमला होता ही नहीं: दिन में 0 मिनट।","sw.day":"दिन में अम्ल का हमला: {n} × {a} {eq} <b>{T} मिनट</b>। एक हफ़्ते में: {T} × 7 ≈ {w} मिनट। दाँत सड़ने का ख़तरा: <b>{risk}</b>।","sw.dentist":"दिन में दो बार ब्रश करें, और दाँत में दर्द हो तो दंत चिकित्सक को दिखाएँ।","sw.try0":"करके देखिए: \"दिन में मीठा खाने-पीने की बार\" वाला स्लाइडर बढ़ाइए और अम्ल के मिनट बढ़ते देखिए।","sw.try":"करके देखिए: \"दिन में मीठा खाने-पीने की बार\" वाला स्लाइडर घटाइए और अम्ल के मिनट और ख़तरा घटते देखिए।",
  "name":"दाँत और दंत स्वास्थ्य",
  "fsub":"दिन भर का अम्ल हमला = दिन में मीठा खाने-पीने की बार × हर बार के बाद मुँह के pH 5.5 से नीचे रहने के मिनट",
  "idea":"दंत-मैल (प्लाक) के जीवाणु शर्करा को अम्ल में बदलते हैं। लगभग pH 5.5 से नीचे यह अम्ल दंतवल्क (इनेमल) को घोलता है, जो शरीर का सबसे कठोर भाग है; फिर लार pH को ऊपर लाती है और शुरुआती क्षति ठीक करती है। मीठा कम बार खाना और दिन में दो बार ब्रश करना दाँतों को बचाता है।",
  "p.n":"दिन में मीठा खाने-पीने की बार","p.pm":"मीठे के बाद सबसे कम pH","p.R":"लार से सुधरने के मिनट","u.min":"मिनट",
  "ex.brush":"🪥 दिन में दो बार ब्रश","ex.soda":"🥤 मीठे पेय और अम्ल","ex.milk":"🦷 दूध के दाँत और स्थायी दाँत","ex.dentist":"🩺 दंत चिकित्सक से जाँच",
  "v.a":"हर बार pH 5.5 से नीचे","v.T":"दिन भर का अम्ल हमला","v.w":"हफ़्ते भर का अम्ल हमला","v.st":"दंत क्षरण का ख़तरा",
  "s.low":"कम","s.mid":"मध्यम","s.high":"अधिक",
  "t1":"दिन में {n} बार मीठा खाना-पीना: हर बार दंत-मैल के जीवाणु अम्ल बनाते हैं और pH {p} तक गिर जाता है।",
  "t2":"pH 5.5 से नीचे दंतवल्क घुलता है: हर बार लगभग {a} मिनट, यानी दिन में {T} मिनट का अम्ल हमला (हफ़्ते में {w} मिनट)।",
  "t2.safe":"pH 5.5 या उससे ऊपर रहता है, इसलिए दंतवल्क नहीं घुलता और लार शुरुआती क्षति ठीक कर देती है।",
  "t3.brush":"दिन में दो बार, दो मिनट तक फ्लोराइड वाले टूथपेस्ट से ब्रश करें: इससे दंत-मैल हटता है, और फ्लोराइड दंतवल्क को घुलने से बचाता है।",
  "t3.soda":"मीठे और गैस वाले पेय शर्करा और अम्ल दोनों साथ लाते हैं। धीरे-धीरे चुस्की लेने से pH देर तक कम रहता है; पानी या सादा दूध दाँतों के लिए बेहतर है।",
  "t3.milk":"बच्चों के 20 दूध के दाँत होते हैं; लगभग 6 साल की उम्र से उनकी जगह 32 स्थायी दाँत आते हैं। दूध के दाँतों का दंतवल्क पतला होता है और वे जल्दी सड़ते हैं, इसलिए उनकी भी देखभाल ज़रूरी है।",
  "t3.dentist":"दंत चिकित्सक छोटे छेद दर्द होने से पहले ही पकड़ सकते हैं। दंत चिकित्सक की सलाह के अनुसार जाँच कराएँ, अक्सर हर छह महीने, और दाँत में दर्द हो तो दंत चिकित्सक को दिखाएँ।",
  "t4":"पूछिए: क्या ज़्यादा बुरा है, दोपहर के खाने के बाद एक मिठाई या वही मिठाई पूरी दोपहर थोड़ी-थोड़ी खाना? (थोड़ा-थोड़ा खाना: एक की जगह कई अम्ल हमले।)",
  "c.set.brush":"स्नानघर: ब्रश करना","c.set.soda":"कैंटीन: मीठे पेय","c.set.milk":"बढ़ती उम्र","c.set.dentist":"दंत चिकित्सक का क्लिनिक",
  "c.20":"20 दूध के दाँत","c.32":"32 स्थायी दाँत","c.enamel":"दंतवल्क","c.dentine":"दंतधातु","c.pulp":"मज्जा","c.gum":"मसूड़ा",
  "c.attack":"अम्ल दंतवल्क घोल रहा है","c.safe":"सुरक्षित: लार ठीक करती है","c.T":"= दिन में {T} मिनट","c.line":"pH 5.5: इससे नीचे दंतवल्क घुलता है","c.time":"मीठे के बाद के मिनट","c.a":"{a} मिनट तक 5.5 से नीचे",
  "q1":"बोर्ड पर: दिन में {n} बार मीठा, और हर बार मुँह {a} मिनट तक pH 5.5 से नीचे रहता है। दिन में और हफ़्ते में कितने मिनट का अम्ल हमला होता है?",
  "s1a":"{n} × {a} मिनट = दिन में {T} मिनट",
  "s1b":"{T} मिनट × 7 = हफ़्ते में {w} मिनट",
  "a1":"दिन में {T} मिनट; हफ़्ते में {w} मिनट",
  "q2":"एक विद्यार्थी दिन में {n} बार मिठाई खाता है; हर बार {a} मिनट का अम्ल हमला होता है। अगर वह इसे {m} बार कर दे, तो हर हफ़्ते कितने मिनट का अम्ल हमला बचेगा?",
  "s2a":"({n} − {m}) × {a} = दिन में {d} मिनट",
  "s2b":"{d} × 7 = हफ़्ते में {w} मिनट",
  "a2":"हफ़्ते में {w} मिनट",
  "q3":"pH {a}, pH {b} से कितने गुना अधिक अम्लीय है?",
  "s3a":"pH में 1 का हर कदम 10 गुना है: {b} − {a} = {d} कदम",
  "a3":"{x} गुना अधिक अम्लीय",
  "q4":"एक बच्चे के {k} स्थायी दाँत आ चुके हैं। सारे स्थायी दाँत आने तक और कितने आएँगे?",
  "s4a":"वयस्क के 32 स्थायी दाँत होते हैं (बच्चे के 20 दूध के दाँत)",
  "a4":"{x} दाँत और"
 },
 te:{
  "sw.n0.brush":"మీరు రోజంతా తీపి పదార్థాలు గానీ తీపి పానీయాలు గానీ అసలు తీసుకోరు.","sw.n1.brush":"మీరు రోజుకు {n} సారి తీపి పదార్థం లేదా తీపి పానీయం తీసుకుంటారు.","sw.n.brush":"మీరు రోజుకు {n} సార్లు తీపి పదార్థాలు లేదా తీపి పానీయాలు తీసుకుంటారు.","sw.n0.soda":"మీరు రోజంతా తీపి పానీయాలు గానీ తీపి పదార్థాలు గానీ అసలు తీసుకోరు.","sw.n1.soda":"మీరు రోజుకు {n} సారి తీపి పానీయాన్ని కొంచెం కొంచెంగా తాగుతారు.","sw.n.soda":"మీరు రోజుకు {n} సార్లు తీపి పానీయాలను కొంచెం కొంచెంగా తాగుతారు.","sw.n0.milk":"పాల పళ్ళు ఉన్న ఒక చిన్న పిల్లవాడు రోజంతా తీపి పదార్థాలు గానీ తీపి పానీయాలు గానీ అసలు తీసుకోడు.","sw.n1.milk":"పాల పళ్ళు ఉన్న ఒక చిన్న పిల్లవాడు రోజుకు {n} సారి తీపి పదార్థం లేదా తీపి పానీయం తీసుకుంటాడు.","sw.n.milk":"పాల పళ్ళు ఉన్న ఒక చిన్న పిల్లవాడు రోజుకు {n} సార్లు తీపి పదార్థాలు లేదా తీపి పానీయాలు తీసుకుంటాడు.","sw.n0.dentist":"దంత వైద్యుడి దగ్గరకు వచ్చిన ఒక రోగి తాను రోజంతా తీపి పదార్థాలు గానీ తీపి పానీయాలు గానీ అసలు తీసుకోనని చెబుతారు.","sw.n1.dentist":"దంత వైద్యుడి దగ్గరకు వచ్చిన ఒక రోగి తాను రోజుకు {n} సారి తీపి పదార్థం లేదా తీపి పానీయం తీసుకుంటానని చెబుతారు.","sw.n.dentist":"దంత వైద్యుడి దగ్గరకు వచ్చిన ఒక రోగి తాను రోజుకు {n} సార్లు తీపి పదార్థాలు లేదా తీపి పానీయాలు తీసుకుంటానని చెబుతారు.","sw.idea":"పళ్లపై ఉండే జిగట పొరలోని (<b>పాచి</b>) సూక్ష్మజీవులు చక్కెరను ఆమ్లంగా మారుస్తాయి. <b>pH</b> ఆమ్లాన్ని కొలుస్తుంది: 7 తటస్థం, అంతకంటే తక్కువ అంటే ఎక్కువ ఆమ్లం. pH 5.5 కంటే తక్కువైతే ఆమ్లం పంటి గట్టి తెల్లని పై పొర అయిన <b>ఎనామిల్</b>‌ను కరిగిస్తుంది.","sw.fall":"ప్రతిసారి తీపి తీసుకున్న తర్వాత pH పడిపోయి {pm} అవుతుంది, లాలాజలం (ఉమ్మి) దాన్ని మళ్లీ 7 కి తీసుకురావడానికి {R} నిమిషాలు పడుతుంది. కాబట్టి ప్రతిసారి నోరు సుమారు <b>{a} నిమిషాలు</b> 5.5 కంటే తక్కువలో ఉంటుంది.","sw.safe":"ప్రతిసారి తీపి తీసుకున్న తర్వాత pH కేవలం {pm} వరకే పడిపోతుంది, అది 5.5 కంటే తక్కువ కాదు, కాబట్టి ఎనామిల్ సురక్షితం, లాలాజలం చిన్న చిన్న నష్టాలను బాగుచేస్తుంది.","sw.zero":"తీపి ఏమీ తీసుకోకపోతే ఆమ్ల దాడి అసలు ఉండదు: రోజుకు 0 నిమిషాలు.","sw.day":"రోజుకు ఆమ్ల దాడి: {n} × {a} {eq} <b>{T} నిమిషాలు</b>. వారానికి: {T} × 7 ≈ {w} నిమిషాలు. పళ్లు పుచ్చిపోయే ప్రమాదం: <b>{risk}</b>.","sw.dentist":"రోజుకు రెండుసార్లు బ్రష్ చేయండి, పన్ను నొప్పిగా ఉంటే దంత వైద్యుడిని సంప్రదించండి.","sw.try0":"ప్రయత్నించండి: \"రోజుకు తీపి తినే/తాగే సార్లు\" స్లైడర్‌ను పెంచి, ఆమ్ల నిమిషాలు పెరగడం చూడండి.","sw.try":"ప్రయత్నించండి: \"రోజుకు తీపి తినే/తాగే సార్లు\" స్లైడర్‌ను తగ్గించి, ఆమ్ల నిమిషాలు, ప్రమాదం తగ్గడం చూడండి.",
  "name":"దంతాలు, దంత ఆరోగ్యం",
  "fsub":"రోజులో ఆమ్ల దాడి = రోజుకు తీపి తినే/తాగే సార్లు × ప్రతిసారి తర్వాత నోరు pH 5.5 కంటే తక్కువలో ఉండే నిమిషాలు",
  "idea":"పాచి (ప్లేక్) లోని బ్యాక్టీరియా చక్కెరను ఆమ్లంగా మారుస్తాయి. సుమారు pH 5.5 కంటే తగ్గితే ఆ ఆమ్లం శరీరంలోనే అత్యంత గట్టి భాగమైన ఎనామిల్‌ను కరిగిస్తుంది; తర్వాత లాలాజలం pH ను పెంచి మొదటి దశ నష్టాన్ని సరిచేస్తుంది. తక్కువ సార్లు తీపి, రోజుకు రెండుసార్లు బ్రష్ దంతాలను కాపాడతాయి.",
  "p.n":"రోజుకు తీపి తినే/తాగే సార్లు","p.pm":"తీపి తర్వాత అత్యల్ప pH","p.R":"లాలాజలం సరిచేసే నిమిషాలు","u.min":"నిమి",
  "ex.brush":"🪥 రోజుకు రెండుసార్లు బ్రష్","ex.soda":"🥤 తీపి పానీయాలు, ఆమ్లం","ex.milk":"🦷 పాల పళ్ళు, శాశ్వత దంతాలు","ex.dentist":"🩺 దంత వైద్యుడి పరీక్ష",
  "v.a":"ప్రతిసారి pH 5.5 కంటే తక్కువ","v.T":"రోజులో ఆమ్ల దాడి","v.w":"వారంలో ఆమ్ల దాడి","v.st":"దంతక్షయం ప్రమాదం",
  "s.low":"తక్కువ","s.mid":"మధ్యస్థం","s.high":"ఎక్కువ",
  "t1":"రోజుకు {n} సార్లు తీపి: ప్రతిసారి పాచిలోని బ్యాక్టీరియా ఆమ్లం తయారు చేస్తాయి, pH {p} కు పడిపోతుంది.",
  "t2":"pH 5.5 కంటే తక్కువలో ఎనామిల్ కరుగుతుంది: ప్రతిసారి సుమారు {a} నిమిషాలు, అంటే రోజుకు {T} నిమిషాల ఆమ్ల దాడి (వారానికి {w} నిమిషాలు).",
  "t2.safe":"pH 5.5 లేదా అంతకంటే పైనే ఉంటుంది, కాబట్టి ఎనామిల్ కరగదు, లాలాజలం మొదటి దశ నష్టాన్ని సరిచేస్తుంది.",
  "t3.brush":"రోజుకు రెండుసార్లు, రెండు నిమిషాల పాటు ఫ్లోరైడ్ టూత్‌పేస్ట్‌తో బ్రష్ చేయండి: పాచి తొలగుతుంది, ఫ్లోరైడ్ ఎనామిల్ కరగడాన్ని కష్టతరం చేస్తుంది.",
  "t3.soda":"తీపి, గ్యాస్ పానీయాలు చక్కెరను, ఆమ్లాన్ని కలిపి తెస్తాయి. నెమ్మదిగా చప్పరిస్తూ తాగితే pH చాలాసేపు తక్కువగా ఉంటుంది; నీరు లేదా సాధారణ పాలు దంతాలకు మేలు.",
  "t3.milk":"పిల్లలకు 20 పాల పళ్ళు ఉంటాయి; సుమారు 6 ఏళ్ల నుండి వాటి స్థానంలో 32 శాశ్వత దంతాలు వస్తాయి. పాల పళ్ళ ఎనామిల్ పలుచగా ఉండి త్వరగా పుచ్చిపోతాయి, కాబట్టి వాటినీ జాగ్రత్తగా చూసుకోవాలి.",
  "t3.dentist":"నొప్పి రాకముందే చిన్న పుచ్చులను దంత వైద్యుడు కనుగొనగలరు. దంత వైద్యుడు సూచించినట్లు, తరచుగా ఆరు నెలలకు ఒకసారి, పరీక్ష చేయించుకోండి; పన్ను నొప్పి ఉంటే దంత వైద్యుడిని చూడండి.",
  "t4":"అడగండి: ఏది ఎక్కువ హానికరం, భోజనం తర్వాత ఒక స్వీటా లేక అదే స్వీటును మధ్యాహ్నమంతా కొద్దికొద్దిగా తినడమా? (కొద్దికొద్దిగా: ఒక దాడికి బదులు ఎన్నో ఆమ్ల దాడులు.)",
  "c.set.brush":"స్నానాల గది: బ్రష్","c.set.soda":"క్యాంటీన్: తీపి పానీయాలు","c.set.milk":"పెరిగే వయసు","c.set.dentist":"దంత వైద్యశాల",
  "c.20":"20 పాల పళ్ళు","c.32":"32 శాశ్వత దంతాలు","c.enamel":"ఎనామిల్","c.dentine":"డెంటిన్","c.pulp":"మజ్జ","c.gum":"చిగురు",
  "c.attack":"ఆమ్లం ఎనామిల్‌ను కరిగిస్తోంది","c.safe":"సురక్షితం: లాలాజలం సరిచేస్తుంది","c.T":"= రోజుకు {T} నిమి","c.line":"pH 5.5: దీని కింద ఎనామిల్ కరుగుతుంది","c.time":"తీపి తర్వాత నిమిషాలు","c.a":"{a} నిమి పాటు 5.5 కంటే తక్కువ",
  "q1":"బోర్డుపై: రోజుకు {n} సార్లు తీపి, ప్రతిసారి నోరు {a} నిమిషాలు pH 5.5 కంటే తక్కువలో ఉంటుంది. రోజుకు, వారానికి ఎన్ని నిమిషాల ఆమ్ల దాడి?",
  "s1a":"{n} × {a} నిమి = రోజుకు {T} నిమి",
  "s1b":"{T} నిమి × 7 = వారానికి {w} నిమి",
  "a1":"రోజుకు {T} నిమి; వారానికి {w} నిమి",
  "q2":"ఒక విద్యార్థి రోజుకు {n} సార్లు స్వీట్లు తింటాడు; ప్రతిసారి {a} నిమిషాల ఆమ్ల దాడి. దాన్ని {m} సార్లకు తగ్గిస్తే వారానికి ఎన్ని నిమిషాల ఆమ్ల దాడి తప్పుతుంది?",
  "s2a":"({n} − {m}) × {a} = రోజుకు {d} నిమి",
  "s2b":"{d} × 7 = వారానికి {w} నిమి",
  "a2":"వారానికి {w} నిమి",
  "q3":"pH {a}, pH {b} కంటే ఎన్ని రెట్లు ఎక్కువ ఆమ్లత్వం కలది?",
  "s3a":"pH లో 1 తేడా అంటే 10 రెట్లు: {b} − {a} = {d} మెట్లు",
  "a3":"{x} రెట్లు ఎక్కువ ఆమ్లత్వం",
  "q4":"ఒక పిల్లవాడికి ఇప్పటికే {k} శాశ్వత దంతాలు వచ్చాయి. అన్ని శాశ్వత దంతాలు రావడానికి ఇంకా ఎన్ని రావాలి?",
  "s4a":"పెద్దవారికి 32 శాశ్వత దంతాలు (పిల్లలకు 20 పాల పళ్ళు)",
  "a4":"ఇంకా {x} దంతాలు"
 },
 ta:{
  "sw.n0.brush":"நீங்கள் நாள் முழுவதும் இனிப்புத் தின்பண்டமோ இனிப்பு பானமோ எதுவும் உட்கொள்வதில்லை.","sw.n1.brush":"நீங்கள் நாளுக்கு {n} முறை இனிப்புத் தின்பண்டம் அல்லது இனிப்பு பானம் உட்கொள்கிறீர்கள்.","sw.n.brush":"நீங்கள் நாளுக்கு {n} முறை இனிப்புத் தின்பண்டங்கள் அல்லது இனிப்பு பானங்கள் உட்கொள்கிறீர்கள்.","sw.n0.soda":"நீங்கள் நாள் முழுவதும் இனிப்பு பானமோ இனிப்புத் தின்பண்டமோ எதுவும் உட்கொள்வதில்லை.","sw.n1.soda":"நீங்கள் நாளுக்கு {n} முறை இனிப்பு பானத்தைச் சிறிது சிறிதாக உறிஞ்சிக் குடிக்கிறீர்கள்.","sw.n.soda":"நீங்கள் நாளுக்கு {n} முறை இனிப்பு பானங்களைச் சிறிது சிறிதாக உறிஞ்சிக் குடிக்கிறீர்கள்.","sw.n0.milk":"பால் பற்கள் உள்ள ஒரு சிறு குழந்தை நாள் முழுவதும் இனிப்புத் தின்பண்டமோ இனிப்பு பானமோ எதுவும் உட்கொள்வதில்லை.","sw.n1.milk":"பால் பற்கள் உள்ள ஒரு சிறு குழந்தை நாளுக்கு {n} முறை இனிப்புத் தின்பண்டம் அல்லது இனிப்பு பானம் உட்கொள்கிறது.","sw.n.milk":"பால் பற்கள் உள்ள ஒரு சிறு குழந்தை நாளுக்கு {n} முறை இனிப்புத் தின்பண்டங்கள் அல்லது இனிப்பு பானங்கள் உட்கொள்கிறது.","sw.n0.dentist":"பல் மருத்துவரிடம் வந்த ஒரு நோயாளி, தான் நாள் முழுவதும் இனிப்பு எதுவும் உட்கொள்வதில்லை என்கிறார்.","sw.n1.dentist":"பல் மருத்துவரிடம் வந்த ஒரு நோயாளி, தான் நாளுக்கு {n} முறை இனிப்புத் தின்பண்டம் அல்லது இனிப்பு பானம் உட்கொள்வதாகச் சொல்கிறார்.","sw.n.dentist":"பல் மருத்துவரிடம் வந்த ஒரு நோயாளி, தான் நாளுக்கு {n} முறை இனிப்புத் தின்பண்டங்கள் அல்லது இனிப்பு பானங்கள் உட்கொள்வதாகச் சொல்கிறார்.","sw.idea":"பற்களின் மேல் உள்ள ஒட்டும் படலத்தில் (<b>பற்காரை</b>) உள்ள கிருமிகள் சர்க்கரையை அமிலமாக மாற்றுகின்றன. <b>pH</b> அமிலத்தை அளக்கிறது: 7 நடுநிலை, அதைவிடக் குறைவு என்றால் அதிக அமிலம். pH 5.5 க்குக் கீழே அமிலம் பல்லின் கடினமான வெள்ளை மேல்பூச்சான <b>எனாமலைக்</b> கரைக்கிறது.","sw.fall":"ஒவ்வொரு முறை இனிப்பு உட்கொண்ட பிறகும் pH குறைந்து {pm} ஆகிறது, உமிழ்நீர் (எச்சில்) அதை மீண்டும் 7 ஆக்க {R} நிமிடங்கள் ஆகின்றன. எனவே ஒவ்வொரு முறையும் வாய் ஏறக்குறைய <b>{a} நிமிடங்கள்</b> 5.5 க்குக் கீழே இருக்கிறது.","sw.safe":"ஒவ்வொரு முறை இனிப்பு உட்கொண்ட பிறகும் pH குறைந்து {pm} மட்டுமே ஆகிறது; அது 5.5 க்குக் கீழே இல்லை, எனவே எனாமல் பாதுகாப்பாக உள்ளது, உமிழ்நீர் சிறு சேதங்களைச் சரிசெய்கிறது.","sw.zero":"இனிப்பு எதுவும் இல்லாவிட்டால் அமிலத் தாக்குதலே இல்லை: நாளுக்கு 0 நிமிடங்கள்.","sw.day":"நாளுக்கு அமிலத் தாக்குதல்: {n} × {a} {eq} <b>{T} நிமிடங்கள்</b>. வாரத்துக்கு: {T} × 7 ≈ {w} நிமிடங்கள். பல் சொத்தை ஆபத்து: <b>{risk}</b>.","sw.dentist":"நாளுக்கு இருமுறை பல் துலக்குங்கள், பல் வலித்தால் பல் மருத்துவரை அணுகுங்கள்.","sw.try0":"முயன்று பாருங்கள்: \"நாளில் இனிப்பு உண்ணும் முறைகள்\" நகர்த்தியை உயர்த்தி, அமில நிமிடங்கள் கூடுவதைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: \"நாளில் இனிப்பு உண்ணும் முறைகள்\" நகர்த்தியைக் குறைத்து, அமில நிமிடங்களும் ஆபத்தும் குறைவதைப் பாருங்கள்.",
  "name":"பற்களும் பல் நலமும்",
  "fsub":"ஒரு நாள் அமிலத் தாக்குதல் = நாளில் இனிப்பு உண்ணும்/பருகும் முறைகள் × ஒவ்வொரு முறைக்குப் பின் வாய் pH 5.5 க்குக் கீழே இருக்கும் நிமிடங்கள்",
  "idea":"பற்காரையில் உள்ள பாக்டீரியா சர்க்கரையை அமிலமாக மாற்றுகின்றன. சுமார் pH 5.5 க்குக் கீழே அந்த அமிலம் உடலின் மிகக் கடினமான பகுதியான எனாமலைக் கரைக்கிறது; பிறகு உமிழ்நீர் pH ஐ உயர்த்தி தொடக்கச் சேதத்தைச் சரிசெய்கிறது. குறைவான முறை இனிப்பும் தினமும் இருமுறை பல் துலக்குவதும் பற்களைக் காக்கின்றன.",
  "p.n":"நாளில் இனிப்பு உண்ணும் முறைகள்","p.pm":"இனிப்புக்குப் பின் குறைந்த pH","p.R":"உமிழ்நீர் சரிசெய்யும் நிமிடங்கள்","u.min":"நிமி",
  "ex.brush":"🪥 தினமும் இருமுறை பல் துலக்குதல்","ex.soda":"🥤 இனிப்பு பானங்களும் அமிலமும்","ex.milk":"🦷 பால் பற்களும் நிலையான பற்களும்","ex.dentist":"🩺 பல் மருத்துவர் பரிசோதனை",
  "v.a":"ஒவ்வொரு முறையும் pH 5.5 க்குக் கீழ்","v.T":"ஒரு நாள் அமிலத் தாக்குதல்","v.w":"ஒரு வார அமிலத் தாக்குதல்","v.st":"பல் சொத்தை அபாயம்",
  "s.low":"குறைவு","s.mid":"நடுத்தரம்","s.high":"அதிகம்",
  "t1":"நாளில் {n} முறை இனிப்பு: ஒவ்வொரு முறையும் பற்காரை பாக்டீரியா அமிலம் உருவாக்குகின்றன, pH {p} க்கு இறங்குகிறது.",
  "t2":"pH 5.5 க்குக் கீழே எனாமல் கரைகிறது: ஒவ்வொரு முறையும் சுமார் {a} நிமிடங்கள், எனவே நாளில் {T} நிமிட அமிலத் தாக்குதல் (வாரத்தில் {w} நிமிடங்கள்).",
  "t2.safe":"pH 5.5 அல்லது அதற்கு மேலேயே இருக்கிறது, எனவே எனாமல் கரைவதில்லை, உமிழ்நீர் தொடக்கச் சேதத்தைச் சரிசெய்கிறது.",
  "t3.brush":"தினமும் இருமுறை, இரண்டு நிமிடங்கள் ஃபுளூரைடு பற்பசையால் பல் துலக்குங்கள்: பற்காரை நீங்குகிறது, ஃபுளூரைடு எனாமல் கரைவதைக் கடினமாக்குகிறது.",
  "t3.soda":"இனிப்பு, வாயு கலந்த பானங்கள் சர்க்கரையையும் அமிலத்தையும் சேர்த்தே கொண்டுவருகின்றன. மெதுவாக உறிஞ்சிக் குடித்தால் pH நீண்ட நேரம் குறைவாக இருக்கும்; தண்ணீர் அல்லது வெறும் பால் பற்களுக்கு நல்லது.",
  "t3.milk":"குழந்தைகளுக்கு 20 பால் பற்கள் உள்ளன; சுமார் 6 வயதிலிருந்து அவற்றுக்குப் பதிலாக 32 நிலையான பற்கள் வருகின்றன. பால் பற்களின் எனாமல் மெல்லியது, அவை விரைவில் சொத்தையாகும்; அதனால் அவற்றையும் பராமரிக்க வேண்டும்.",
  "t3.dentist":"வலி வருவதற்கு முன்பே சிறிய சொத்தைகளைப் பல் மருத்துவர் கண்டுபிடிக்க முடியும். பல் மருத்துவர் சொல்வது போல், பெரும்பாலும் ஆறு மாதங்களுக்கு ஒருமுறை, பரிசோதனை செய்யுங்கள்; பல் வலித்தால் பல் மருத்துவரைப் பாருங்கள்.",
  "t4":"கேளுங்கள்: எது மோசம், மதிய உணவுக்குப் பின் ஒரு இனிப்பா அல்லது அதே இனிப்பை மதியம் முழுவதும் கொஞ்சம் கொஞ்சமாகத் தின்பதா? (கொஞ்சம் கொஞ்சமாக: ஒன்றுக்குப் பதில் பல அமிலத் தாக்குதல்கள்.)",
  "c.set.brush":"குளியலறை: பல் துலக்குதல்","c.set.soda":"சிற்றுண்டிச்சாலை: இனிப்பு பானம்","c.set.milk":"வளரும் வயது","c.set.dentist":"பல் மருத்துவமனை",
  "c.20":"20 பால் பற்கள்","c.32":"32 நிலையான பற்கள்","c.enamel":"எனாமல்","c.dentine":"டென்டின்","c.pulp":"கூழ்","c.gum":"ஈறு",
  "c.attack":"அமிலம் எனாமலைக் கரைக்கிறது","c.safe":"பாதுகாப்பு: உமிழ்நீர் சரிசெய்கிறது","c.T":"= நாளில் {T} நிமி","c.line":"pH 5.5: இதற்குக் கீழே எனாமல் கரையும்","c.time":"இனிப்புக்குப் பின் நிமிடங்கள்","c.a":"{a} நிமி 5.5 க்குக் கீழ்",
  "q1":"பலகையில்: நாளில் {n} முறை இனிப்பு, ஒவ்வொரு முறையும் வாய் {a} நிமிடங்கள் pH 5.5 க்குக் கீழே. நாளிலும் வாரத்திலும் எத்தனை நிமிட அமிலத் தாக்குதல்?",
  "s1a":"{n} × {a} நிமி = நாளில் {T} நிமி",
  "s1b":"{T} நிமி × 7 = வாரத்தில் {w} நிமி",
  "a1":"நாளில் {T} நிமி; வாரத்தில் {w} நிமி",
  "q2":"ஒரு மாணவர் நாளில் {n} முறை இனிப்பு உண்கிறார்; ஒவ்வொரு முறையும் {a} நிமிட அமிலத் தாக்குதல். அதை {m} முறையாகக் குறைத்தால் வாரத்தில் எத்தனை நிமிடத் தாக்குதல் தவிர்க்கப்படும்?",
  "s2a":"({n} − {m}) × {a} = நாளில் {d} நிமி",
  "s2b":"{d} × 7 = வாரத்தில் {w} நிமி",
  "a2":"வாரத்தில் {w} நிமி",
  "q3":"pH {a}, pH {b} ஐ விட எத்தனை மடங்கு அதிக அமிலத்தன்மை கொண்டது?",
  "s3a":"pH இல் 1 வேறுபாடு என்பது 10 மடங்கு: {b} − {a} = {d} படிகள்",
  "a3":"{x} மடங்கு அதிக அமிலத்தன்மை",
  "q4":"ஒரு குழந்தைக்கு ஏற்கெனவே {k} நிலையான பற்கள் வந்துவிட்டன. எல்லா நிலையான பற்களும் வர இன்னும் எத்தனை வர வேண்டும்?",
  "s4a":"பெரியவருக்கு 32 நிலையான பற்கள் (குழந்தைக்கு 20 பால் பற்கள்)",
  "a4":"இன்னும் {x} பற்கள்"
 },
 kn:{
  "sw.n0.brush":"ನೀವು ದಿನವಿಡೀ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ಏನನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.","sw.n1.brush":"ನೀವು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತೀರಿ.","sw.n.brush":"ನೀವು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತೀರಿ.","sw.n0.soda":"ನೀವು ದಿನವಿಡೀ ಸಿಹಿ ಪಾನೀಯ ಅಥವಾ ಸಿಹಿ ತಿಂಡಿ ಏನನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.","sw.n1.soda":"ನೀವು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ಪಾನೀಯವನ್ನು ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ ಹೀರುತ್ತೀರಿ.","sw.n.soda":"ನೀವು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ಪಾನೀಯವನ್ನು ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ ಹೀರುತ್ತೀರಿ.","sw.n0.milk":"ಹಾಲು ಹಲ್ಲುಗಳಿರುವ ಒಂದು ಚಿಕ್ಕ ಮಗು ದಿನವಿಡೀ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ಏನನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.","sw.n1.milk":"ಹಾಲು ಹಲ್ಲುಗಳಿರುವ ಒಂದು ಚಿಕ್ಕ ಮಗು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.n.milk":"ಹಾಲು ಹಲ್ಲುಗಳಿರುವ ಒಂದು ಚಿಕ್ಕ ಮಗು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ.","sw.n0.dentist":"ದಂತ ವೈದ್ಯರ ಬಳಿ ಬಂದ ಒಬ್ಬ ರೋಗಿ ತಾನು ದಿನವಿಡೀ ಸಿಹಿ ಏನನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ ಎಂದು ಹೇಳುತ್ತಾರೆ.","sw.n1.dentist":"ದಂತ ವೈದ್ಯರ ಬಳಿ ಬಂದ ಒಬ್ಬ ರೋಗಿ ತಾನು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇನೆ ಎಂದು ಹೇಳುತ್ತಾರೆ.","sw.n.dentist":"ದಂತ ವೈದ್ಯರ ಬಳಿ ಬಂದ ಒಬ್ಬ ರೋಗಿ ತಾನು ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ತಿಂಡಿ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇನೆ ಎಂದು ಹೇಳುತ್ತಾರೆ.","sw.idea":"ಹಲ್ಲುಗಳ ಮೇಲಿನ ಅಂಟು ಪದರದಲ್ಲಿರುವ (<b>ಕೊಳೆ ಪದರ</b>) ರೋಗಾಣುಗಳು ಸಕ್ಕರೆಯನ್ನು ಆಮ್ಲವಾಗಿ ಬದಲಿಸುತ್ತವೆ. <b>pH</b> ಆಮ್ಲವನ್ನು ಅಳೆಯುತ್ತದೆ: 7 ತಟಸ್ಥ, ಅದಕ್ಕಿಂತ ಕಡಿಮೆ ಎಂದರೆ ಹೆಚ್ಚು ಆಮ್ಲ. pH 5.5 ಕ್ಕಿಂತ ಕೆಳಗೆ ಆಮ್ಲ ಹಲ್ಲಿನ ಗಟ್ಟಿಯಾದ ಬಿಳಿ ಹೊರಪದರವಾದ <b>ಎನಾಮಲ್</b> ಅನ್ನು ಕರಗಿಸುತ್ತದೆ.","sw.fall":"ಪ್ರತಿ ಬಾರಿ ಸಿಹಿ ತೆಗೆದುಕೊಂಡ ನಂತರ pH ಇಳಿದು {pm} ಆಗುತ್ತದೆ, ಜೊಲ್ಲು (ಉಗುಳು) ಅದನ್ನು ಮತ್ತೆ 7 ಕ್ಕೆ ತರಲು {R} ನಿಮಿಷ ಬೇಕು. ಆದ್ದರಿಂದ ಪ್ರತಿ ಬಾರಿ ಬಾಯಿ ಸುಮಾರು <b>{a} ನಿಮಿಷ</b> 5.5 ಕ್ಕಿಂತ ಕೆಳಗೆ ಇರುತ್ತದೆ.","sw.safe":"ಪ್ರತಿ ಬಾರಿ ಸಿಹಿ ತೆಗೆದುಕೊಂಡ ನಂತರ pH ಇಳಿದು {pm} ಮಾತ್ರ ಆಗುತ್ತದೆ; ಅದು 5.5 ಕ್ಕಿಂತ ಕೆಳಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಎನಾಮಲ್ ಸುರಕ್ಷಿತ, ಜೊಲ್ಲು ಸಣ್ಣಪುಟ್ಟ ಹಾನಿಯನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ.","sw.zero":"ಸಿಹಿ ಏನೂ ಇಲ್ಲದಿದ್ದರೆ ಆಮ್ಲ ದಾಳಿಯೇ ಇಲ್ಲ: ದಿನಕ್ಕೆ 0 ನಿಮಿಷ.","sw.day":"ದಿನಕ್ಕೆ ಆಮ್ಲ ದಾಳಿ: {n} × {a} {eq} <b>{T} ನಿಮಿಷ</b>. ವಾರಕ್ಕೆ: {T} × 7 ≈ {w} ನಿಮಿಷ. ಹಲ್ಲು ಹುಳುಕಾಗುವ ಅಪಾಯ: <b>{risk}</b>.","sw.dentist":"ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಹಲ್ಲುಜ್ಜಿ, ಹಲ್ಲು ನೋವಾದರೆ ದಂತ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.try0":"ಪ್ರಯತ್ನಿಸಿ: \"ದಿನಕ್ಕೆ ಸಿಹಿ ತಿನ್ನುವ/ಕುಡಿಯುವ ಬಾರಿ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಏರಿಸಿ, ಆಮ್ಲದ ನಿಮಿಷಗಳು ಹೆಚ್ಚುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ದಿನಕ್ಕೆ ಸಿಹಿ ತಿನ್ನುವ/ಕುಡಿಯುವ ಬಾರಿ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಇಳಿಸಿ, ಆಮ್ಲದ ನಿಮಿಷಗಳು ಮತ್ತು ಅಪಾಯ ಕಡಿಮೆಯಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಹಲ್ಲುಗಳು ಮತ್ತು ದಂತ ಆರೋಗ್ಯ",
  "fsub":"ದಿನದ ಆಮ್ಲ ದಾಳಿ = ದಿನಕ್ಕೆ ಸಿಹಿ ತಿನ್ನುವ/ಕುಡಿಯುವ ಬಾರಿಗಳು × ಪ್ರತಿ ಬಾರಿಯ ನಂತರ ಬಾಯಿ pH 5.5 ಕ್ಕಿಂತ ಕೆಳಗಿರುವ ನಿಮಿಷಗಳು",
  "idea":"ಕೊಳೆ ಪದರದ (ಪ್ಲೇಕ್) ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸಕ್ಕರೆಯನ್ನು ಆಮ್ಲವಾಗಿ ಬದಲಿಸುತ್ತವೆ. ಸುಮಾರು pH 5.5 ಕ್ಕಿಂತ ಕೆಳಗೆ ಆ ಆಮ್ಲ ದೇಹದ ಅತಿ ಗಟ್ಟಿಯಾದ ಭಾಗವಾದ ಎನಾಮಲ್ ಅನ್ನು ಕರಗಿಸುತ್ತದೆ; ನಂತರ ಜೊಲ್ಲು pH ಅನ್ನು ಏರಿಸಿ ಆರಂಭಿಕ ಹಾನಿಯನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ. ಕಡಿಮೆ ಬಾರಿ ಸಿಹಿ ಮತ್ತು ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಬ್ರಷ್ ಹಲ್ಲುಗಳನ್ನು ಕಾಪಾಡುತ್ತವೆ.",
  "p.n":"ದಿನಕ್ಕೆ ಸಿಹಿ ತಿನ್ನುವ/ಕುಡಿಯುವ ಬಾರಿ","p.pm":"ಸಿಹಿಯ ನಂತರ ಕನಿಷ್ಠ pH","p.R":"ಜೊಲ್ಲು ಸರಿಪಡಿಸುವ ನಿಮಿಷಗಳು","u.min":"ನಿಮಿ",
  "ex.brush":"🪥 ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಬ್ರಷ್","ex.soda":"🥤 ಸಿಹಿ ಪಾನೀಯಗಳು ಮತ್ತು ಆಮ್ಲ","ex.milk":"🦷 ಹಾಲು ಹಲ್ಲು ಮತ್ತು ಶಾಶ್ವತ ಹಲ್ಲು","ex.dentist":"🩺 ದಂತ ವೈದ್ಯರ ತಪಾಸಣೆ",
  "v.a":"ಪ್ರತಿ ಬಾರಿ pH 5.5 ಕ್ಕಿಂತ ಕೆಳಗೆ","v.T":"ದಿನದ ಆಮ್ಲ ದಾಳಿ","v.w":"ವಾರದ ಆಮ್ಲ ದಾಳಿ","v.st":"ಹಲ್ಲು ಹುಳುಕಿನ ಅಪಾಯ",
  "s.low":"ಕಡಿಮೆ","s.mid":"ಮಧ್ಯಮ","s.high":"ಹೆಚ್ಚು",
  "t1":"ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ: ಪ್ರತಿ ಬಾರಿ ಕೊಳೆ ಪದರದ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಆಮ್ಲ ತಯಾರಿಸುತ್ತವೆ, pH {p} ಕ್ಕೆ ಇಳಿಯುತ್ತದೆ.",
  "t2":"pH 5.5 ಕ್ಕಿಂತ ಕೆಳಗೆ ಎನಾಮಲ್ ಕರಗುತ್ತದೆ: ಪ್ರತಿ ಬಾರಿ ಸುಮಾರು {a} ನಿಮಿಷ, ಅಂದರೆ ದಿನಕ್ಕೆ {T} ನಿಮಿಷ ಆಮ್ಲ ದಾಳಿ (ವಾರಕ್ಕೆ {w} ನಿಮಿಷ).",
  "t2.safe":"pH 5.5 ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲೆಯೇ ಇರುತ್ತದೆ, ಹಾಗಾಗಿ ಎನಾಮಲ್ ಕರಗುವುದಿಲ್ಲ, ಜೊಲ್ಲು ಆರಂಭಿಕ ಹಾನಿಯನ್ನು ಸರಿಪಡಿಸುತ್ತದೆ.",
  "t3.brush":"ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ, ಎರಡು ನಿಮಿಷ ಫ್ಲೋರೈಡ್ ಟೂತ್‌ಪೇಸ್ಟ್‌ನಿಂದ ಬ್ರಷ್ ಮಾಡಿ: ಕೊಳೆ ಪದರ ತೆಗೆಯುತ್ತದೆ, ಫ್ಲೋರೈಡ್ ಎನಾಮಲ್ ಕರಗುವುದನ್ನು ಕಷ್ಟಗೊಳಿಸುತ್ತದೆ.",
  "t3.soda":"ಸಿಹಿ ಮತ್ತು ಅನಿಲಯುಕ್ತ ಪಾನೀಯಗಳು ಸಕ್ಕರೆ ಮತ್ತು ಆಮ್ಲವನ್ನು ಒಟ್ಟಿಗೆ ತರುತ್ತವೆ. ನಿಧಾನವಾಗಿ ಹೀರುತ್ತ ಕುಡಿದರೆ pH ಬಹಳ ಹೊತ್ತು ಕಡಿಮೆ ಇರುತ್ತದೆ; ನೀರು ಅಥವಾ ಸಾದಾ ಹಾಲು ಹಲ್ಲುಗಳಿಗೆ ಒಳ್ಳೆಯದು.",
  "t3.milk":"ಮಕ್ಕಳಿಗೆ 20 ಹಾಲು ಹಲ್ಲುಗಳಿರುತ್ತವೆ; ಸುಮಾರು 6 ವರ್ಷದಿಂದ ಅವುಗಳ ಬದಲಿಗೆ 32 ಶಾಶ್ವತ ಹಲ್ಲುಗಳು ಬರುತ್ತವೆ. ಹಾಲು ಹಲ್ಲುಗಳ ಎನಾಮಲ್ ತೆಳು, ಅವು ಬೇಗ ಹುಳುಕಾಗುತ್ತವೆ; ಹಾಗಾಗಿ ಅವುಗಳನ್ನೂ ಕಾಳಜಿಯಿಂದ ನೋಡಿಕೊಳ್ಳಬೇಕು.",
  "t3.dentist":"ನೋವು ಬರುವ ಮೊದಲೇ ಸಣ್ಣ ಹುಳುಕುಗಳನ್ನು ದಂತ ವೈದ್ಯರು ಕಂಡುಹಿಡಿಯಬಲ್ಲರು. ದಂತ ವೈದ್ಯರು ಹೇಳಿದಂತೆ, ಹೆಚ್ಚಾಗಿ ಆರು ತಿಂಗಳಿಗೊಮ್ಮೆ, ತಪಾಸಣೆ ಮಾಡಿಸಿ; ಹಲ್ಲು ನೋವಿದ್ದರೆ ದಂತ ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.",
  "t4":"ಕೇಳಿ: ಯಾವುದು ಹೆಚ್ಚು ಕೆಟ್ಟದು, ಊಟದ ನಂತರ ಒಂದು ಸಿಹಿಯೋ ಅಥವಾ ಅದೇ ಸಿಹಿಯನ್ನು ಮಧ್ಯಾಹ್ನವಿಡೀ ಸ್ವಲ್ಪ ಸ್ವಲ್ಪವಾಗಿ ತಿನ್ನುವುದೋ? (ಸ್ವಲ್ಪ ಸ್ವಲ್ಪ: ಒಂದರ ಬದಲು ಹಲವು ಆಮ್ಲ ದಾಳಿಗಳು.)",
  "c.set.brush":"ಸ್ನಾನಗೃಹ: ಬ್ರಷ್","c.set.soda":"ಕ್ಯಾಂಟೀನ್: ಸಿಹಿ ಪಾನೀಯ","c.set.milk":"ಬೆಳೆಯುವ ವಯಸ್ಸು","c.set.dentist":"ದಂತ ಚಿಕಿತ್ಸಾಲಯ",
  "c.20":"20 ಹಾಲು ಹಲ್ಲುಗಳು","c.32":"32 ಶಾಶ್ವತ ಹಲ್ಲುಗಳು","c.enamel":"ಎನಾಮಲ್","c.dentine":"ಡೆಂಟಿನ್","c.pulp":"ತಿರುಳು","c.gum":"ವಸಡು",
  "c.attack":"ಆಮ್ಲ ಎನಾಮಲ್ ಕರಗಿಸುತ್ತಿದೆ","c.safe":"ಸುರಕ್ಷಿತ: ಜೊಲ್ಲು ಸರಿಪಡಿಸುತ್ತದೆ","c.T":"= ದಿನಕ್ಕೆ {T} ನಿಮಿ","c.line":"pH 5.5: ಇದರ ಕೆಳಗೆ ಎನಾಮಲ್ ಕರಗುತ್ತದೆ","c.time":"ಸಿಹಿಯ ನಂತರ ನಿಮಿಷಗಳು","c.a":"{a} ನಿಮಿ 5.5 ಕ್ಕಿಂತ ಕೆಳಗೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ, ಪ್ರತಿ ಬಾರಿ ಬಾಯಿ {a} ನಿಮಿಷ pH 5.5 ಕ್ಕಿಂತ ಕೆಳಗೆ. ದಿನಕ್ಕೆ ಮತ್ತು ವಾರಕ್ಕೆ ಎಷ್ಟು ನಿಮಿಷ ಆಮ್ಲ ದಾಳಿ?",
  "s1a":"{n} × {a} ನಿಮಿ = ದಿನಕ್ಕೆ {T} ನಿಮಿ",
  "s1b":"{T} ನಿಮಿ × 7 = ವಾರಕ್ಕೆ {w} ನಿಮಿ",
  "a1":"ದಿನಕ್ಕೆ {T} ನಿಮಿ; ವಾರಕ್ಕೆ {w} ನಿಮಿ",
  "q2":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ದಿನಕ್ಕೆ {n} ಬಾರಿ ಸಿಹಿ ತಿನ್ನುತ್ತಾನೆ; ಪ್ರತಿ ಬಾರಿ {a} ನಿಮಿಷ ಆಮ್ಲ ದಾಳಿ. ಅದನ್ನು {m} ಬಾರಿಗೆ ಇಳಿಸಿದರೆ ವಾರಕ್ಕೆ ಎಷ್ಟು ನಿಮಿಷದ ದಾಳಿ ತಪ್ಪುತ್ತದೆ?",
  "s2a":"({n} − {m}) × {a} = ದಿನಕ್ಕೆ {d} ನಿಮಿ",
  "s2b":"{d} × 7 = ವಾರಕ್ಕೆ {w} ನಿಮಿ",
  "a2":"ವಾರಕ್ಕೆ {w} ನಿಮಿ",
  "q3":"pH {a}, pH {b} ಗಿಂತ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು ಆಮ್ಲೀಯ?",
  "s3a":"pH ನಲ್ಲಿ 1 ವ್ಯತ್ಯಾಸ ಎಂದರೆ 10 ಪಟ್ಟು: {b} − {a} = {d} ಹಂತಗಳು",
  "a3":"{x} ಪಟ್ಟು ಹೆಚ್ಚು ಆಮ್ಲೀಯ",
  "q4":"ಒಂದು ಮಗುವಿಗೆ ಈಗಾಗಲೇ {k} ಶಾಶ್ವತ ಹಲ್ಲುಗಳು ಬಂದಿವೆ. ಎಲ್ಲ ಶಾಶ್ವತ ಹಲ್ಲುಗಳು ಬರಲು ಇನ್ನೂ ಎಷ್ಟು ಬರಬೇಕು?",
  "s4a":"ವಯಸ್ಕರಿಗೆ 32 ಶಾಶ್ವತ ಹಲ್ಲುಗಳು (ಮಗುವಿಗೆ 20 ಹಾಲು ಹಲ್ಲುಗಳು)",
  "a4":"ಇನ್ನೂ {x} ಹಲ್ಲುಗಳು"
 }
},
kw:{
  en:{law:["teeth","tooth","enamel","dentist","dental","cavity","cavities","tooth decay","toothpaste","toothbrush","plaque","fluoride","milk teeth","stephan curve"],
    ex:{brush:["brushing","toothbrush","toothpaste","twice a day","fluoride"],soda:["soda","cola","fizzy","soft drink","sugary drink","canteen"],milk:["milk teeth","baby teeth","permanent teeth","milk tooth"],dentist:["dentist","check-up","checkup","filling"]},
    param:{n:["snacks"],pm:["ph"]},
    th:["teeth","tooth","enamel","dentist","dental","cavity","cavities","toothpaste","toothbrush","plaque","fluoride","stephan curve"],
    snackw:["sugary","snack","drink","sweet","time","soda","fizzy","candy","chocolate"],minw:["min"]},
  es:{law:["dientes","diente","esmalte","dentista","dental","caries","pasta de dientes","cepillo de dientes","placa","flúor","dientes de leche"],
    ex:{brush:["cepill","pasta de dientes","dos veces al día","flúor"],soda:["refresco","bebidas azucaradas","bebida azucarada","gaseosa","cafetería"],milk:["dientes de leche","diente de leche","dientes permanentes"],dentist:["dentista","revisión","empaste"]},
    param:{},
    th:["dientes","diente","esmalte","dentista","dental","caries","pasta de dientes","cepillo de dientes","placa dental","flúor"],
    snackw:["bebida","dulce","refresco","merienda","vez","veces","golosina","toma"],minw:["min"]},
  hi:{law:["दाँत","दांत","दंतवल्क","इनेमल","दंत","दाँतों","दांतों","टूथपेस्ट","दंत-मैल","प्लाक","फ्लोराइड","दूध के दाँत","दूध के दांत"],
    ex:{brush:["ब्रश","टूथपेस्ट","दो बार"],soda:["मीठे पेय","सोडा","कोल्ड ड्रिंक","कैंटीन"],milk:["दूध के दाँत","दूध के दांत","स्थायी दाँत","स्थायी दांत"],dentist:["दंत चिकित्सक","डेंटिस्ट","जाँच","जांच"]},
    param:{n:["मीठा"]},
    th:["दाँत","दांत","दंतवल्क","इनेमल","दंत","टूथपेस्ट","दंत-मैल","प्लाक","फ्लोराइड"],
    snackw:["मीठ","बार","पेय","नाश्त","सोडा"],minw:["मिनट"]},
  te:{law:["దంతాల","దంతం","దంతాలు","పళ్ళు","ఎనామిల్","దంత వైద్య","దంతక్షయ","పుచ్చు","టూత్‌పేస్ట్","పాచి","ఫ్లోరైడ్","పాల పళ్ళు"],
    ex:{brush:["బ్రష్","టూత్‌పేస్ట్","రెండుసార్లు"],soda:["తీపి పానీయ","సోడా","కూల్ డ్రింక్","క్యాంటీన్"],milk:["పాల పళ్ళు","శాశ్వత దంత"],dentist:["దంత వైద్య","డెంటిస్ట్","పరీక్ష"]},
    param:{n:["తీపి"]},
    th:["దంతాల","దంతం","దంతాలు","పళ్ళు","ఎనామిల్","దంత వైద్య","దంతక్షయ","పుచ్చు పళ్ళ","టూత్‌పేస్ట్","ఫ్లోరైడ్"],
    snackw:["తీపి","సార్లు","పానీయ","చిరుతిండ","సోడా"],minw:["నిమిష","నిమి"]},
  ta:{law:["பற்கள்","பற்களை","பற்களின்","பல் மருத்துவ","பல் சொத்தை","பல் துலக்கு","பல் நல","எனாமல்","சொத்தை","பற்பசை","பற்காரை","ஃபுளூரைடு","பால் பற்"],
    ex:{brush:["துலக்கு","பற்பசை","இருமுறை"],soda:["இனிப்பு பான","சோடா","குளிர்பான","சிற்றுண்டிச்சாலை"],milk:["பால் பற்","நிலையான பற்"],dentist:["பல் மருத்துவர்","பரிசோதனை"]},
    param:{n:["இனிப்பு"]},
    th:["பற்கள்","பற்களை","பற்களின்","பல் மருத்துவ","பல் சொத்தை","பல் துலக்கு","எனாமல்","பற்பசை","பற்காரை","ஃபுளூரைடு"],
    snackw:["இனிப்பு","முறை","பானம்","சிற்றுண்டி","சோடா"],minw:["நிமிட","நிமி"]},
  kn:{law:["ಹಲ್ಲು","ಹಲ್ಲುಗಳು","ಎನಾಮಲ್","ದಂತ ವೈದ್ಯ","ದಂತ","ಹುಳುಕು","ಟೂತ್‌ಪೇಸ್ಟ್","ಕೊಳೆ ಪದರ","ಫ್ಲೋರೈಡ್","ಹಾಲು ಹಲ್ಲು"],
    ex:{brush:["ಬ್ರಷ್","ಟೂತ್‌ಪೇಸ್ಟ್","ಎರಡು ಬಾರಿ"],soda:["ಸಿಹಿ ಪಾನೀಯ","ಸೋಡಾ","ತಂಪು ಪಾನೀಯ","ಕ್ಯಾಂಟೀನ್"],milk:["ಹಾಲು ಹಲ್ಲು","ಶಾಶ್ವತ ಹಲ್ಲು"],dentist:["ದಂತ ವೈದ್ಯ","ತಪಾಸಣೆ"]},
    param:{n:["ಸಿಹಿ"]},
    th:["ಹಲ್ಲು","ಹಲ್ಲುಗಳು","ಎನಾಮಲ್","ದಂತ ವೈದ್ಯ","ಹುಳುಕು","ಟೂತ್‌ಪೇಸ್ಟ್","ಕೊಳೆ ಪದರ","ಫ್ಲೋರೈಡ್"],
    snackw:["ಸಿಹಿ","ಬಾರಿ","ಪಾನೀಯ","ತಿಂಡಿ","ಸೋಡಾ"],minw:["ನಿಮಿಷ","ನಿಮಿ"]}
}
});
})(window.TB);
