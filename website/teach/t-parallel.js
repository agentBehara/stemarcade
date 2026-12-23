// Parallel and Distributed Computing (sequential vs parallel time, speedup and its limit) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='parallel', tx=TB.tr(ID);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const COL=['#ff8a65','#4fc3f7','#aed581','#ffd54f','#ba68c8','#4db6ac','#f06292','#90a4ae'];
const UNIT={grading:'min',render:'s',weather:'s',kitchen:'min'};
TB.topic({
id:ID, subj:'math', ord:130, short:'S = T₁ ÷ Tₚ',
hint:[],
route:[{re:'parallel (computing|processing)|distributed (computing|system)|speed ?up|amdahl|multi-?core|sequential (vs|or|and) parallel|computaci[oó]n (paralela|distribuida)|समानांतर (संगणन|कंप्यूटिंग)|वितरित संगणन|సమాంతర (గణన|కంప్యూటింగ్)|విస్తరిత గణన|இணை (கணிப்பு|கணினி)|பரவல் கணிப்பு|ಸಮಾಂತರ (ಗಣನೆ|ಕಂಪ್ಯೂಟಿಂಗ್)|ವಿತರಿತ ಗಣನೆ',s:16}],
formula:'Tₚ = T × s + T × (1 − s) ÷ p + overhead · S = T ÷ Tₚ ≤ 1 ÷ s',
params:{ p:{l:'p.p',u:'',min:1,max:64,step:1}, s:{l:'p.s',u:'%',min:0,max:100,step:1}, T:{l:'p.T',u:'',min:1,max:1000,step:1}, o:{l:'p.o',u:'',min:0,max:20,step:0.5} },
examples:[
  {id:'grading',set:{p:4,s:10,T:60,o:0}},
  {id:'render',set:{p:8,s:5,T:240,o:2}},
  {id:'weather',set:{p:32,s:2,T:1000,o:20}},
  {id:'kitchen',set:{p:3,s:40,T:90,o:0}}
],
calc(p){ const P=Math.round(clamp(+p.p||1,1,64)), s=clamp(+p.s||0,0,100)/100, T=clamp(+p.T||1,1,1000), o=clamp(+p.o||0,0,20);
  const seq=T*s, par=T*(1-s)/P, ov=o*Math.log2(P), Tp=seq+par+ov, S=T/Tp, lim=s>0?1/s:Infinity;
  return {P,s,T,o,seq,par,ov,Tp,S,lim,eff:S/P}; },
vals(p,r,ex){ const u=' '+tx('u.'+UNIT[ex.id]);
  return [[tx('v.t1'),fmt(r.T,1)+u],[tx('v.tp',{p:fmt(r.P)}),fmt(r.Tp,1)+u],[tx('v.S'),fmt(r.S,2)+' ×'],[tx('v.lim'),isFinite(r.lim)?fmt(r.lim,1)+' ×':'∞']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, u=' '+tx('u.'+UNIT[id]), P=r.P, f=v=>fmt(v,1), out=[], S=(k,v)=>tx('sw.'+k,v);
  out.push(S('q.'+id,{t:f(r.T),u})+' '+S((P===1?'one.':'many.')+id,{P}));
  out.push(S('idea',{s:fmt(r.s*100)}));
  out.push(S('seq',{a:f(r.seq),u,b:f(r.T*(1-r.s)),P,c:f(r.par)})+(r.ov>0?' '+S('talk',{o:f(r.ov),u}):'')+' '+S('total',{t:f(r.Tp),u}));
  out.push(S(r.S<0.995?'sp.slow':'sp.fast',{a:f(r.T),b:f(r.Tp),s:fmt(r.S,2)})+' '+(r.s>0?S('lim',{l:fmt(r.lim,1)}):S('nolim')));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=ex.id, u=' '+tx('u.'+UNIT[id]), v={p:fmt(r.P),T:fmt(r.T,1)+u,tp:fmt(r.Tp,1)+u,S:fmt(r.S,2),s:fmt(r.s*100),l:isFinite(r.lim)?fmt(r.lim,1):'∞',ov:fmt(r.ov,1)+u,e:fmt(r.eff*100)};
  return [tx('t1.'+id,v),tx(r.s>0?'t2':'t2z',v),tx('t3',v),tx('t4.'+id),tx('t5'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, u=tx('u.'+UNIT[id]);
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  const x0=150, w=420, sc=w/r.T, prog=done?1:Math.min(1,(t%7)/5);
  // sequential: one worker does everything
  txt(c,tx('c.one'),x0-10,80,THEME.muted,13,'right',130);
  c.fillStyle=THEME.panel; c.fillRect(x0,66,w,28); c.fillStyle=THEME.fric; c.fillRect(x0,66,w*prog,28);
  txt(c,fmt(r.T,1)+' '+u,x0+w+6,80,ink,13,'left',90);
  // parallel: serial part then p lanes, then overhead
  const lanes=Math.min(r.P,8), y0=130, lh=Math.min(36,260/lanes), xs=x0+r.seq*sc, xp=xs+r.par*sc, xo=xp+r.ov*sc;
  const tnow=prog*r.T;
  txt(c,tx('c.many',{p:fmt(r.P)}),x0-10,y0+lh/2,THEME.muted,13,'right',130);
  c.fillStyle=THEME.gold; c.fillRect(x0,y0,Math.min(r.seq,tnow)*sc,lh-6);
  for(let i=0;i<lanes;i++){ const y=y0+i*lh; c.fillStyle=THEME.panel; c.fillRect(xs,y,r.par*sc,lh-6);
    const d=clamp(tnow-r.seq,0,r.par); c.fillStyle=COL[i%8]; c.fillRect(xs,y,d*sc,lh-6); txt(c,['👩‍🏫','💻','🖥️','🧑‍🍳'][['grading','render','weather','kitchen'].indexOf(id)],x0-26+0*i,y+lh/2-3,ink,lh>24?16:11,'center'); }
  if(r.P>8) txt(c,'… '+fmt(r.P),xs+4,y0+lanes*lh+8,THEME.muted,12,'left');
  if(r.ov>0){ c.fillStyle='rgba(255,95,168,0.5)'; c.fillRect(xp,y0,Math.min(r.ov,Math.max(0,tnow-r.seq-r.par))*sc,lanes*lh-6); }
  c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(Math.min(xo,x0+w),y0-8); c.lineTo(Math.min(xo,x0+w),y0+lanes*lh); c.stroke();
  label(c,fmt(r.Tp,1)+' '+u,Math.min(xo,x0+w),y0+lanes*lh+22,THEME.good,14);
  // legend
  const ly=y0+lanes*lh+56; c.fillStyle=THEME.gold; c.fillRect(40,ly,16,12); txt(c,tx('c.seqpart'),62,ly+6,ink,12,'left',150);
  c.fillStyle=COL[1]; c.fillRect(220,ly,16,12); txt(c,tx('c.parpart'),242,ly+6,ink,12,'left',150);
  c.fillStyle='rgba(255,95,168,0.7)'; c.fillRect(400,ly,16,12); txt(c,tx('c.over'),422,ly+6,ink,12,'left',160);
  // speedup curve
  const gx=620, gy=110, gw=300, gh=170, maxS=Math.min(64,isFinite(r.lim)?Math.max(4,r.lim*1.15):64);
  c.fillStyle=THEME.panel; rr(c,gx-14,gy-30,gw+30,gh+60,10); c.fill();
  txt(c,tx('c.curve'),gx,gy-14,THEME.muted,13,'left',gw);
  c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath();
  for(let q=1;q<=64;q++){ const Tq=r.T*r.s+r.T*(1-r.s)/q+r.o*Math.log2(q), Sq=r.T/Tq, X=gx+(q-1)/63*gw, Y=gy+gh-Math.min(1,Sq/maxS)*gh; if(q>1) c.lineTo(X,Y); else c.moveTo(X,Y); } c.stroke();
  if(isFinite(r.lim)&&r.lim<=maxS){ const Y=gy+gh-r.lim/maxS*gh; c.strokeStyle=THEME.force; c.setLineDash([5,4]); c.beginPath(); c.moveTo(gx,Y); c.lineTo(gx+gw,Y); c.stroke(); c.setLineDash([]); txt(c,tx('c.limit',{l:fmt(r.lim,1)}),gx+gw,Y-10,THEME.force,12,'right',gw); }
  const cx=gx+(r.P-1)/63*gw, cy=gy+gh-Math.min(1,r.S/maxS)*gh; c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx,cy,7,0,7); c.fill();
  txt(c,'p →',gx+gw,gy+gh+14,THEME.muted,12,'right'); txt(c,'1',gx,gy+gh+14,THEME.muted,12); txt(c,'64',gx+gw-30,gy+gh+14,THEME.muted,12);
  readout(c,['S = '+fmt(r.T,1)+' ÷ '+fmt(r.Tp,1)+' = '+fmt(r.S,2)+' ×',tx('c.eff',{e:fmt(r.eff*100)})],606,330);
  txt(c,tx('c.tip.'+id),770,450,THEME.good,14,'center',330);
},
problems(p,r,ex){
  const id=ex.id, u=' '+tx('u.'+UNIT[id]);
  const cur={from:true,q:tx('q1.'+id,{p:fmt(r.P),T:fmt(r.T,1)+u,s:fmt(r.s*100),o:fmt(r.o,1)}),
    steps:[`Tₚ = ${fmt(r.T,1)} × ${fmt(r.s,2)} + ${fmt(r.T,1)} × ${fmt(1-r.s,2)} ÷ ${fmt(r.P)}${r.o>0?' + '+fmt(r.o,1)+' × log₂ '+fmt(r.P):''} = ${fmt(r.Tp,1)}`,`S = ${fmt(r.T,1)} ÷ ${fmt(r.Tp,1)} = ${fmt(r.S,2)}`],ans:tx('a.S',{t:fmt(r.Tp,1)+u,S:fmt(r.S,2)})};
  const T2=pick([60,120,240]), s2=pick([0,10,20,25]), p2=pick([2,4,5,10]), Tp2=T2*s2/100+T2*(1-s2/100)/p2;
  const q2={q:tx('q2',{T:T2,s:s2,p:p2}),steps:[`${T2} × ${s2/100} + ${T2} × ${fmt(1-s2/100,2)} ÷ ${p2} = ${fmt(Tp2,1)}`,`S = ${T2} ÷ ${fmt(Tp2,1)} = ${fmt(T2/Tp2,2)}`],ans:tx('a.S',{t:fmt(Tp2,1)+' '+tx('u.min'),S:fmt(T2/Tp2,2)})};
  const s3=pick([5,10,20,25,50]);
  const q3={q:tx('q3',{s:s3}),steps:[tx('s3'),`1 ÷ ${s3/100} = ${fmt(100/s3,1)}`],ans:tx('a3',{l:fmt(100/s3,1)})};
  const a4=pick([30,40,50]), b4=pick([20,30]), c4=pick([10,15]);
  const q4={q:tx('q4',{a:a4,b:b4,c:c4}),steps:[`${tx('c.seqw')}: ${a4} + ${b4} + ${c4} = ${a4+b4+c4}`,`${tx('c.parw')}: ${a4}, ${b4}, ${c4} → ${Math.max(a4,b4,c4)}`],ans:tx('a4',{x:a4+b4+c4-Math.max(a4,b4,c4)})};
  const S5=pick([3,6,8]), p5=pick([4,8,16]);
  const q5={q:tx('q5',{S:S5,p:p5}),steps:['E = S ÷ p',`${S5} ÷ ${p5} = ${fmt(S5/p5,3)}`],ans:fmt(S5/p5*100,1)+' %'};
  const w6=pick([0,1,2]);
  const q6={q:tx('q6.'+w6),steps:[tx('s6a'),tx('s6b')],ans:tx('a6.'+w6)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), hs=(s,l)=>(l||[]).some(w=>s.includes(w));
  nums.filter(n=>!n.kind).forEach(n=>{ const aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,18); n.kind='used';
    if(/^\s*%/.test(aft)) setP('s',n.v); else if(hs(aft,K.pw)) setP('p',n.v); else setP('T',n.v); }); },
tests:[
  ["en","parallel computing: grade exam papers with 4 helpers, 60 minutes of work, 10% sequential","grading",{"p":4,"T":60,"s":10}],
  ["en","render video frames on 8 cores: speedup, 5% sequential","render",{"p":8,"s":5}],
  ["en","distributed computing: weather simulation on 32 computers","weather",{"p":32}],
  ["en","sequential vs parallel cooking: 3 cooks make a 90 minute meal","kitchen",{"p":3,"T":90}],
  ["es","computación paralela: corregir exámenes con 4 ayudantes","grading",{"p":4}],
  ["es","computación distribuida: simulación del clima en 32 ordenadores","weather",{"p":32}],
  ["hi","समानांतर संगणन: 8 कोर पर वीडियो फ़्रेम","render",{"p":8}],
  ["hi","वितरित संगणन: 32 कंप्यूटरों पर मौसम अनुकरण","weather",{"p":32}],
  ["te","సమాంతర గణన: 4 సహాయకులతో జవాబు పత్రాలు దిద్దడం","grading",{"p":4}],
  ["te","సమాంతర గణన: 3 వంటవాళ్లు, 90 నిమిషాల వంట","kitchen",{"p":3,"T":90}],
  ["ta","இணை கணிப்பு: 8 உள்ளகங்களில் காணொளிச் சட்டங்கள்","render",{"p":8}],
  ["ta","இணை கணிப்பு: 3 சமையலர்கள் சமையல்","kitchen",{"p":3}],
  ["kn","ಸಮಾಂತರ ಗಣನೆ: 4 ಸಹಾಯಕರೊಂದಿಗೆ ಉತ್ತರಪತ್ರ ತಿದ್ದುವುದು","grading",{"p":4}],
  ["kn","ವಿತರಿತ ಗಣನೆ: 32 ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲಿ ಹವಾಮಾನ ಅನುಕರಣೆ","weather",{"p":32}]
],
i18n:{
 en:{
   "sw.q.grading":"Grading a pile of exam papers takes one teacher {t}{u}.","sw.q.render":"Rendering a video takes one computer core {t}{u}.","sw.q.weather":"A weather forecast takes one computer {t}{u}.","sw.q.kitchen":"Cooking a meal takes one cook {t}{u}.","sw.one.grading":"With just 1 teacher, nothing is shared yet.","sw.many.grading":"Now {P} teachers share the job.","sw.one.render":"With just 1 core, nothing is shared yet.","sw.many.render":"Now {P} cores share the job.","sw.one.weather":"With just 1 computer, nothing is shared yet.","sw.many.weather":"Now {P} computers share the job.","sw.one.kitchen":"With just 1 cook, nothing is shared yet.","sw.many.kitchen":"Now {P} cooks share the job.","sw.idea":"<b>Parallel</b> work splits a job so many workers go at once. But some steps must happen <b>in order</b> ({s} % here), and sharing results takes extra time.","sw.seq":"In-order part: {a}{u}. Shared part: {b} ÷ {P} = {c}{u}.","sw.talk":"Talking time: {o}{u}.","sw.total":"Total: <b>{t}{u}</b>.","sw.sp.slow":"Speed-up = {a} ÷ {b} = <b>{s}</b> (slower: the talking time costs more than sharing saves!).","sw.sp.fast":"Speed-up = {a} ÷ {b} = <b>{s}</b> times as fast.","sw.lim":"Even with endless workers it can never beat {l} times, because of the in-order part.","sw.nolim":"With no in-order part, more workers keep helping (apart from talking time).","sw.try":"Try it: double the number of workers and see the speed-up grow by less than double.",
  "name":"Parallel and Distributed Computing: Speedup and Its Limits",
  "fsub":"sequential: one processor does every step; parallel: p processors share the work; the part that must run in order (s) limits the speedup to 1 ÷ s, and communication adds overhead",
  "idea":"Splitting a job among many processors makes it faster, but only the parts that can run at the same time speed up. Steps that must happen in order, and the time spent sharing results, set a limit. Distributed computing joins many separate computers over a network.",
  "p.p":"processors (people, cores, computers) p","p.s":"part that must run in order s","p.T":"time for one processor T","p.o":"communication overhead",
  "ex.grading":"📝 Grading exam papers together","ex.render":"🎬 Rendering video frames on cores","ex.weather":"🌦️ Weather model on many computers","ex.kitchen":"🍳 Cooking a meal with helpers",
  "u.min":"min","u.s":"s",
  "v.t1":"time with 1","v.tp":"time with {p}","v.S":"speedup S","v.lim":"speedup limit 1 ÷ s",
  "c.one":"1 processor","c.many":"{p} processors","c.seqpart":"must run in order","c.parpart":"shared work","c.over":"communication","c.curve":"speedup as p grows","c.limit":"limit {l} ×","c.eff":"efficiency {e} %",
  "c.seqw":"one after another","c.parw":"at the same time",
  "c.tip.grading":"adding up the totals is the serial part","c.tip.render":"each frame is independent: easy to share","c.tip.weather":"computers must swap edge data each step","c.tip.kitchen":"you cannot fry before chopping",
  "t1.grading":"One teacher takes {T}. With {p} helpers the papers are shared, but {s} % (collecting and adding totals) still happens in order: {tp}, a speedup of {S} ×.",
  "t1.render":"One core renders the film in {T}. {p} cores render frames at the same time: {tp} (including {ov} of coordination), speedup {S} ×.",
  "t1.weather":"A weather model takes {T} on one computer. Spread over {p} computers it takes {tp}; {ov} goes on sending data between them. Speedup {S} ×.",
  "t1.kitchen":"The meal takes {T} for one cook. With {p} cooks it takes {tp}: {s} % of the steps depend on earlier ones (chop, then fry, then serve).",
  "t2":"Limit: if {s} % must run in order, no number of processors can beat 1 ÷ s = {l} × speedup. Efficiency now: {e} % of the ideal.",
  "t2z":"With no sequential part the speedup could keep growing with p, but overhead and real tasks almost always have some order.",
  "t3":"More processors are not free: dividing the work, sending messages and combining results ({ov} here) can eat the gain.",
  "t4.grading":"Parallel thinking at school: split a project so each member works at once, then merge the parts.","t4.render":"Phones and laptops have several cores; graphics chips have thousands for images and games.",
  "t4.weather":"Distributed systems also add fault tolerance: if one computer fails, its share can move to another.","t4.kitchen":"The longest chain of dependent steps (the critical path) sets the fastest finish time.",
  "t5":"Ask: which jobs at home or school split well among people, and which must be done in order?",
  "t6":"Where it is used: search engines, video streaming, scientific simulations, and volunteer projects where home computers share science work.",
  "q1.grading":"On the board: one teacher needs {T}; {s} % must be done in order; {p} helpers share the rest. Find the time and the speedup.",
  "q1.render":"On the board: one core needs {T}; {s} % is sequential; {p} cores; overhead {o} × log₂ p. Find the parallel time and the speedup.",
  "q1.weather":"On the board: one computer needs {T}; {s} % sequential; {p} computers; communication {o} × log₂ p. Find the time and the speedup.",
  "q1.kitchen":"On the board: one cook needs {T}; {s} % of the steps depend on earlier ones; {p} cooks. Find the time and the speedup.",
  "a.S":"Tₚ = {t}, S = {S} ×",
  "q2":"A job takes {T} min on one processor; {s} % must run in order. How long with {p} processors, and what is the speedup?",
  "q3":"{s} % of a program must run in order. What is the largest speedup any number of processors can give?","s3":"as p grows, the shared part shrinks to 0","a3":"{l} ×",
  "q4":"Three independent tasks take {a}, {b} and {c} min. How much time does running them in parallel on 3 processors save?","a4":"{x} min saved",
  "q5":"A program runs {S} times faster on {p} processors. What is its efficiency?",
  "q6.0":"Why can't 100 cooks make a cup of tea 100 times faster?","q6.1":"Why do weather centres use distributed computing?","q6.2":"What happens to a distributed system if one computer fails?",
  "s6a":"Look for steps that must happen in order and for communication costs.","s6b":"Shared work speeds up; ordered work does not.",
  "a6.0":"boiling and steeping must happen in order","a6.1":"the model is too big for one computer; many share it","a6.2":"its work moves to others: fault tolerance"
 },
 es:{
   "sw.q.grading":"Corregir un montón de exámenes le lleva a un docente {t}{u}.","sw.q.render":"Renderizar un vídeo le lleva a un núcleo de ordenador {t}{u}.","sw.q.weather":"Un pronóstico del tiempo le lleva a un ordenador {t}{u}.","sw.q.kitchen":"Preparar una comida le lleva a un cocinero {t}{u}.","sw.one.grading":"Con solo 1 docente, todavía no se reparte nada.","sw.many.grading":"Ahora {P} docentes se reparten el trabajo.","sw.one.render":"Con solo 1 núcleo, todavía no se reparte nada.","sw.many.render":"Ahora {P} núcleos se reparten el trabajo.","sw.one.weather":"Con solo 1 ordenador, todavía no se reparte nada.","sw.many.weather":"Ahora {P} ordenadores se reparten el trabajo.","sw.one.kitchen":"Con solo 1 cocinero, todavía no se reparte nada.","sw.many.kitchen":"Ahora {P} cocineros se reparten el trabajo.","sw.idea":"El trabajo en <b>paralelo</b> divide una tarea para que muchos trabajen a la vez. Pero algunos pasos deben ir <b>en orden</b> (aquí el {s} %), y compartir resultados lleva tiempo extra.","sw.seq":"Parte en orden: {a}{u}. Parte repartida: {b} ÷ {P} = {c}{u}.","sw.talk":"Tiempo de comunicación: {o}{u}.","sw.total":"Total: <b>{t}{u}</b>.","sw.sp.slow":"Aceleración = {a} ÷ {b} = <b>{s}</b> (más lento: ¡la comunicación cuesta más de lo que ahorra repartir!).","sw.sp.fast":"Aceleración = {a} ÷ {b} = <b>{s}</b> veces más rápido.","sw.lim":"Ni con infinitos trabajadores puede pasar de {l} veces, por la parte en orden.","sw.nolim":"Sin parte en orden, más trabajadores siguen ayudando (salvo el tiempo de comunicación).","sw.try":"Pruébalo: duplica el número de trabajadores y mira cómo la aceleración crece menos del doble.",
  "name":"Computación paralela y distribuida: aceleración y sus límites",
  "fsub":"secuencial: un procesador hace cada paso; paralela: p procesadores reparten el trabajo; la parte que debe ir en orden (s) limita la aceleración a 1 ÷ s, y la comunicación añade un coste",
  "idea":"Repartir un trabajo entre muchos procesadores lo acelera, pero solo se aceleran las partes que pueden hacerse a la vez. Los pasos que deben ir en orden y el tiempo para compartir resultados ponen un límite. La computación distribuida une muchos ordenadores separados por una red.",
  "p.p":"procesadores (personas, núcleos, ordenadores) p","p.s":"parte que debe ir en orden s","p.T":"tiempo con un procesador T","p.o":"coste de comunicación",
  "ex.grading":"📝 Corregir exámenes entre varios","ex.render":"🎬 Renderizar fotogramas en núcleos","ex.weather":"🌦️ Modelo del clima en muchos ordenadores","ex.kitchen":"🍳 Cocinar con ayudantes",
  "u.min":"min","u.s":"s",
  "v.t1":"tiempo con 1","v.tp":"tiempo con {p}","v.S":"aceleración S","v.lim":"límite 1 ÷ s",
  "c.one":"1 procesador","c.many":"{p} procesadores","c.seqpart":"debe ir en orden","c.parpart":"trabajo repartido","c.over":"comunicación","c.curve":"aceleración al crecer p","c.limit":"límite {l} ×","c.eff":"eficiencia {e} %",
  "c.seqw":"uno tras otro","c.parw":"a la vez",
  "c.tip.grading":"sumar los totales es la parte en serie","c.tip.render":"cada fotograma es independiente: fácil de repartir","c.tip.weather":"los ordenadores intercambian bordes en cada paso","c.tip.kitchen":"no se puede freír antes de picar",
  "t1.grading":"Una profesora tarda {T}. Con {p} ayudantes se reparten los exámenes, pero el {s} % (recoger y sumar notas) sigue en orden: {tp}, una aceleración de {S} ×.",
  "t1.render":"Un núcleo renderiza la película en {T}. {p} núcleos renderizan fotogramas a la vez: {tp} (con {ov} de coordinación), aceleración {S} ×.",
  "t1.weather":"Un modelo del clima tarda {T} en un ordenador. Repartido en {p} tarda {tp}; {ov} se va en enviar datos entre ellos. Aceleración {S} ×.",
  "t1.kitchen":"La comida tarda {T} con un cocinero. Con {p} tarda {tp}: el {s} % de los pasos depende de otros anteriores (picar, freír, servir).",
  "t2":"Límite: si el {s} % debe ir en orden, ningún número de procesadores supera una aceleración de 1 ÷ s = {l} ×. Eficiencia ahora: {e} % de lo ideal.",
  "t2z":"Sin parte secuencial la aceleración podría seguir creciendo con p, pero el coste de comunicación y las tareas reales casi siempre tienen algún orden.",
  "t3":"Más procesadores no salen gratis: repartir el trabajo, enviar mensajes y juntar resultados ({ov} aquí) puede comerse la ganancia.",
  "t4.grading":"Pensar en paralelo en clase: divide un proyecto para que todos trabajen a la vez y luego une las partes.","t4.render":"Teléfonos y portátiles tienen varios núcleos; las tarjetas gráficas tienen miles para imágenes y juegos.",
  "t4.weather":"Los sistemas distribuidos también toleran fallos: si un ordenador falla, su parte pasa a otro.","t4.kitchen":"La cadena más larga de pasos dependientes (ruta crítica) fija el final más rápido.",
  "t5":"Pregunta: ¿qué tareas de casa o del colegio se reparten bien entre personas y cuáles deben ir en orden?",
  "t6":"Dónde se usa: buscadores, vídeo en línea, simulaciones científicas y proyectos voluntarios donde ordenadores de casa comparten trabajo científico.",
  "q1.grading":"En la pizarra: una profesora tarda {T}; el {s} % debe ir en orden; {p} ayudantes reparten el resto. Halla el tiempo y la aceleración.",
  "q1.render":"En la pizarra: un núcleo tarda {T}; el {s} % es secuencial; {p} núcleos; coste {o} × log₂ p. Halla el tiempo en paralelo y la aceleración.",
  "q1.weather":"En la pizarra: un ordenador tarda {T}; {s} % secuencial; {p} ordenadores; comunicación {o} × log₂ p. Halla el tiempo y la aceleración.",
  "q1.kitchen":"En la pizarra: un cocinero tarda {T}; el {s} % de los pasos depende de otros; {p} cocineros. Halla el tiempo y la aceleración.",
  "a.S":"Tₚ = {t}; aceleración S = {S} ×",
  "q2":"Un trabajo tarda {T} min con un procesador; el {s} % debe ir en orden. ¿Cuánto tarda con {p} procesadores y cuál es la aceleración?",
  "q3":"El {s} % de un programa debe ir en orden. ¿Cuál es la mayor aceleración posible con cualquier número de procesadores?","s3":"al crecer p, la parte repartida tiende a 0","a3":"{l} ×",
  "q4":"Tres tareas independientes tardan {a}, {b} y {c} min. ¿Cuánto tiempo se ahorra haciéndolas en paralelo con 3 procesadores?","a4":"{x} min ahorrados",
  "q5":"Un programa va {S} veces más rápido con {p} procesadores. ¿Cuál es su eficiencia?",
  "q6.0":"¿Por qué 100 cocineros no hacen un té 100 veces más rápido?","q6.1":"¿Por qué los centros meteorológicos usan computación distribuida?","q6.2":"¿Qué pasa en un sistema distribuido si falla un ordenador?",
  "s6a":"Busca pasos que deban ir en orden y costes de comunicación.","s6b":"El trabajo repartido se acelera; el ordenado no.",
  "a6.0":"hervir y reposar deben ir en orden","a6.1":"el modelo es demasiado grande para un ordenador; muchos lo reparten","a6.2":"su trabajo pasa a otros: tolerancia a fallos"
 },
 hi:{
   "sw.q.grading":"परीक्षा कॉपियों का एक ढेर जाँचने में एक शिक्षक को {t}{u} लगते हैं।","sw.q.render":"एक वीडियो रेंडर करने में कंप्यूटर के एक कोर को {t}{u} लगते हैं।","sw.q.weather":"मौसम का एक पूर्वानुमान बनाने में एक कंप्यूटर को {t}{u} लगते हैं।","sw.q.kitchen":"एक भोजन पकाने में एक रसोइए को {t}{u} लगते हैं।","sw.one.grading":"केवल 1 शिक्षक के साथ, अभी कुछ नहीं बँटा।","sw.many.grading":"अब {P} शिक्षक काम बाँटते हैं।","sw.one.render":"केवल 1 कोर के साथ, अभी कुछ नहीं बँटा।","sw.many.render":"अब {P} कोर काम बाँटते हैं।","sw.one.weather":"केवल 1 कंप्यूटर के साथ, अभी कुछ नहीं बँटा।","sw.many.weather":"अब {P} कंप्यूटर काम बाँटते हैं।","sw.one.kitchen":"केवल 1 रसोइए के साथ, अभी कुछ नहीं बँटा।","sw.many.kitchen":"अब {P} रसोइए काम बाँटते हैं।","sw.idea":"<b>समांतर</b> काम एक काम को बाँटता है ताकि कई कामगार एक साथ चलें। पर कुछ क़दम <b>क्रम से</b> ही होने चाहिए (यहाँ {s} %), और नतीजे साझा करने में अतिरिक्त समय लगता है।","sw.seq":"क्रम वाला भाग: {a}{u}। बँटा भाग: {b} ÷ {P} = {c}{u}।","sw.talk":"बातचीत का समय: {o}{u}।","sw.total":"कुल: <b>{t}{u}</b>।","sw.sp.slow":"गति-वृद्धि = {a} ÷ {b} = <b>{s}</b> (धीमा: बातचीत का समय बाँटने की बचत से अधिक पड़ता है!)।","sw.sp.fast":"गति-वृद्धि = {a} ÷ {b} = <b>{s}</b> गुना तेज़।","sw.lim":"अनगिनत कामगारों के साथ भी यह {l} गुना से आगे नहीं जा सकता, क्रम वाले भाग के कारण।","sw.nolim":"क्रम वाला भाग न हो तो और कामगार मदद करते रहते हैं (बातचीत के समय को छोड़कर)।","sw.try":"करके देखिए: कामगारों की संख्या दुगुनी कीजिए और देखिए कि गति-वृद्धि दुगुने से कम बढ़ती है।",
  "name":"समानांतर और वितरित संगणन: गति-वृद्धि और उसकी सीमा",
  "fsub":"क्रमिक: एक प्रोसेसर हर चरण करता है; समानांतर: p प्रोसेसर काम बाँटते हैं; जो भाग क्रम से चलना ही है (s) वह गति-वृद्धि को 1 ÷ s तक सीमित करता है, और संचार अतिरिक्त समय जोड़ता है",
  "idea":"काम को कई प्रोसेसरों में बाँटने से वह तेज़ होता है, पर केवल वही भाग तेज़ होते हैं जो एक साथ चल सकें। क्रम से होने वाले चरण और परिणाम साझा करने का समय एक सीमा बनाते हैं। वितरित संगणन नेटवर्क से कई अलग कंप्यूटरों को जोड़ता है।",
  "p.p":"प्रोसेसर (लोग, कोर, कंप्यूटर) p","p.s":"क्रम से चलने वाला भाग s","p.T":"एक प्रोसेसर का समय T","p.o":"संचार का अतिरिक्त समय",
  "ex.grading":"📝 मिलकर उत्तर पुस्तिकाएँ जाँचना","ex.render":"🎬 कोर पर वीडियो फ़्रेम बनाना","ex.weather":"🌦️ कई कंप्यूटरों पर मौसम मॉडल","ex.kitchen":"🍳 सहायकों के साथ खाना पकाना",
  "u.min":"मिनट","u.s":"सेकंड",
  "v.t1":"1 के साथ समय","v.tp":"{p} के साथ समय","v.S":"गति-वृद्धि S","v.lim":"सीमा 1 ÷ s",
  "c.one":"1 प्रोसेसर","c.many":"{p} प्रोसेसर","c.seqpart":"क्रम से चलना ज़रूरी","c.parpart":"बँटा हुआ काम","c.over":"संचार","c.curve":"p बढ़ने पर गति-वृद्धि","c.limit":"सीमा {l} ×","c.eff":"दक्षता {e} %",
  "c.seqw":"एक के बाद एक","c.parw":"एक साथ",
  "c.tip.grading":"कुल अंक जोड़ना क्रमिक भाग है","c.tip.render":"हर फ़्रेम स्वतंत्र: बाँटना आसान","c.tip.weather":"हर चरण में कंप्यूटर किनारे के आँकड़े बदलते हैं","c.tip.kitchen":"काटने से पहले तला नहीं जा सकता",
  "t1.grading":"एक शिक्षिका को {T} लगते हैं। {p} सहायकों से पुस्तिकाएँ बँटती हैं, पर {s} % (इकट्ठा करना और कुल जोड़ना) क्रम से ही होता है: {tp}, गति-वृद्धि {S} ×।",
  "t1.render":"एक कोर फ़िल्म {T} में बनाता है। {p} कोर एक साथ फ़्रेम बनाते हैं: {tp} ({ov} तालमेल सहित), गति-वृद्धि {S} ×।",
  "t1.weather":"मौसम मॉडल एक कंप्यूटर पर {T} लेता है। {p} कंप्यूटरों में बाँटने पर {tp}; {ov} उनके बीच आँकड़े भेजने में जाता है। गति-वृद्धि {S} ×।",
  "t1.kitchen":"एक रसोइये को {T} लगते हैं। {p} रसोइयों से {tp}: {s} % चरण पिछले चरणों पर निर्भर हैं (काटो, फिर तलो, फिर परोसो)।",
  "t2":"सीमा: यदि {s} % क्रम से चलना है, तो कितने भी प्रोसेसर 1 ÷ s = {l} × से अधिक गति-वृद्धि नहीं दे सकते। अभी दक्षता: आदर्श का {e} %।",
  "t2z":"क्रमिक भाग न हो तो गति-वृद्धि p के साथ बढ़ती रह सकती है, पर संचार का समय और असली काम में लगभग हमेशा कुछ क्रम होता है।",
  "t3":"अधिक प्रोसेसर मुफ़्त नहीं: काम बाँटना, संदेश भेजना और परिणाम जोड़ना (यहाँ {ov}) लाभ खा सकता है।",
  "t4.grading":"स्कूल में समानांतर सोच: प्रोजेक्ट ऐसे बाँटो कि सब एक साथ काम करें, फिर भाग जोड़ो।","t4.render":"फ़ोन और लैपटॉप में कई कोर होते हैं; ग्राफ़िक्स चिप में चित्रों और खेलों के लिए हज़ारों।",
  "t4.weather":"वितरित प्रणालियाँ दोष सहिष्णुता भी देती हैं: एक कंप्यूटर बिगड़े तो उसका काम दूसरे पर चला जाता है।","t4.kitchen":"निर्भर चरणों की सबसे लंबी श्रृंखला (क्रांतिक पथ) सबसे जल्दी पूरा होने का समय तय करती है।",
  "t5":"पूछो: घर या स्कूल के कौन-से काम लोगों में अच्छे से बँटते हैं, और कौन-से क्रम से ही होने चाहिए?",
  "t6":"कहाँ उपयोग: सर्च इंजन, वीडियो प्रसारण, वैज्ञानिक अनुकरण, और स्वयंसेवी परियोजनाएँ जहाँ घर के कंप्यूटर विज्ञान का काम बाँटते हैं।",
  "q1.grading":"बोर्ड पर: एक शिक्षिका को {T} चाहिए; {s} % क्रम से होना है; {p} सहायक बाक़ी बाँटते हैं। समय और गति-वृद्धि ज्ञात करो।",
  "q1.render":"बोर्ड पर: एक कोर को {T}; {s} % क्रमिक; {p} कोर; अतिरिक्त समय {o} × log₂ p। समानांतर समय और गति-वृद्धि ज्ञात करो।",
  "q1.weather":"बोर्ड पर: एक कंप्यूटर को {T}; {s} % क्रमिक; {p} कंप्यूटर; संचार {o} × log₂ p। समय और गति-वृद्धि ज्ञात करो।",
  "q1.kitchen":"बोर्ड पर: एक रसोइये को {T}; {s} % चरण पिछले पर निर्भर; {p} रसोइये। समय और गति-वृद्धि ज्ञात करो।",
  "a.S":"Tₚ = {t}, S = {S} ×",
  "q2":"एक काम एक प्रोसेसर पर {T} मिनट लेता है; {s} % क्रम से चलना है। {p} प्रोसेसरों से कितना समय, और गति-वृद्धि क्या?",
  "q3":"किसी प्रोग्राम का {s} % क्रम से चलना है। कितने भी प्रोसेसरों से अधिकतम गति-वृद्धि कितनी?","s3":"p बढ़ने पर बँटा भाग 0 की ओर जाता है","a3":"{l} ×",
  "q4":"तीन स्वतंत्र काम {a}, {b} और {c} मिनट लेते हैं। 3 प्रोसेसरों पर समानांतर चलाने से कितना समय बचेगा?","a4":"{x} मिनट बचे",
  "q5":"एक प्रोग्राम {p} प्रोसेसरों पर {S} गुना तेज़ चलता है। उसकी दक्षता क्या है?",
  "q6.0":"100 रसोइये एक कप चाय 100 गुना तेज़ क्यों नहीं बना सकते?","q6.1":"मौसम केंद्र वितरित संगणन क्यों उपयोग करते हैं?","q6.2":"वितरित प्रणाली में एक कंप्यूटर बिगड़े तो क्या होता है?",
  "s6a":"क्रम से होने वाले चरण और संचार की लागत खोजो।","s6b":"बँटा काम तेज़ होता है; क्रमिक काम नहीं।",
  "a6.0":"उबालना और पकना क्रम से ही होता है","a6.1":"मॉडल एक कंप्यूटर के लिए बहुत बड़ा है; कई उसे बाँटते हैं","a6.2":"उसका काम दूसरों पर जाता है: दोष सहिष्णुता"
 },
 te:{
   "sw.q.grading":"పరీక్ష పేపర్ల కుప్పను దిద్దడానికి ఒక ఉపాధ్యాయుడికి {t}{u} పడుతుంది.","sw.q.render":"ఒక వీడియోను రెండర్ చేయడానికి ఒక కంప్యూటర్ కోర్‌కు {t}{u} పడుతుంది.","sw.q.weather":"ఒక వాతావరణ సూచనకు ఒక కంప్యూటర్‌కు {t}{u} పడుతుంది.","sw.q.kitchen":"ఒక భోజనం వండడానికి ఒక వంటవాడికి {t}{u} పడుతుంది.","sw.one.grading":"కేవలం 1 ఉపాధ్యాయుడితో, ఇంకా ఏమీ పంచుకోలేదు.","sw.many.grading":"ఇప్పుడు ఉపాధ్యాయులు {P} మంది పనిని పంచుకుంటారు.","sw.one.render":"కేవలం 1 కోర్‌తో, ఇంకా ఏమీ పంచుకోలేదు.","sw.many.render":"ఇప్పుడు కోర్లు {P} పనిని పంచుకుంటాయి.","sw.one.weather":"కేవలం 1 కంప్యూటర్‌తో, ఇంకా ఏమీ పంచుకోలేదు.","sw.many.weather":"ఇప్పుడు కంప్యూటర్లు {P} పనిని పంచుకుంటాయి.","sw.one.kitchen":"కేవలం 1 వంటవాడితో, ఇంకా ఏమీ పంచుకోలేదు.","sw.many.kitchen":"ఇప్పుడు వంటవాళ్ళు {P} మంది పనిని పంచుకుంటారు.","sw.idea":"<b>సమాంతర</b> పని ఒక పనిని విభజించి చాలా మంది ఒకేసారి చేసేలా చేస్తుంది. కానీ కొన్ని దశలు <b>క్రమంలోనే</b> జరగాలి (ఇక్కడ {s} %), ఫలితాలు పంచుకోవడానికి అదనపు సమయం పడుతుంది.","sw.seq":"క్రమ భాగం: {a}{u}. పంచిన భాగం: {b} ÷ {P} = {c}{u}.","sw.talk":"సంభాషణ సమయం: {o}{u}.","sw.total":"మొత్తం: <b>{t}{u}</b>.","sw.sp.slow":"వేగవృద్ధి = {a} ÷ {b} = <b>{s}</b> (నెమ్మది: పంచుకోవడం ఆదా చేసిన దానికన్నా సంభాషణ సమయం ఎక్కువ!).","sw.sp.fast":"వేగవృద్ధి = {a} ÷ {b} = <b>{s}</b> రెట్లు వేగం.","sw.lim":"అంతులేని మంది పనివాళ్ళున్నా ఇది {l} రెట్లను దాటలేదు, క్రమ భాగం వల్ల.","sw.nolim":"క్రమ భాగం లేకపోతే, ఎక్కువ మంది పనివాళ్ళు సహాయపడుతూనే ఉంటారు (సంభాషణ సమయం తప్ప).","sw.try":"ప్రయత్నించండి: పనివాళ్ళ సంఖ్యను రెట్టింపు చేసి, వేగవృద్ధి రెట్టింపు కన్నా తక్కువగా పెరగడం చూడండి.",
  "name":"సమాంతర, విస్తరిత గణన: వేగవృద్ధి, దాని పరిమితి",
  "fsub":"క్రమిక: ఒక ప్రాసెసర్ ప్రతి దశ చేస్తుంది; సమాంతర: p ప్రాసెసర్లు పని పంచుకుంటాయి; క్రమంలోనే జరగాల్సిన భాగం (s) వేగవృద్ధిని 1 ÷ s కి పరిమితం చేస్తుంది, సంభాషణ అదనపు సమయం జోడిస్తుంది",
  "idea":"పనిని చాలా ప్రాసెసర్లకు పంచితే వేగమవుతుంది, కానీ ఒకేసారి జరగగల భాగాలే వేగమవుతాయి. క్రమంలో జరగాల్సిన దశలు, ఫలితాలు పంచుకునే సమయం పరిమితి పెడతాయి. విస్తరిత గణన నెట్‌వర్క్ ద్వారా చాలా వేర్వేరు కంప్యూటర్లను కలుపుతుంది.",
  "p.p":"ప్రాసెసర్లు (మనుషులు, కోర్లు, కంప్యూటర్లు) p","p.s":"క్రమంలో జరగాల్సిన భాగం s","p.T":"ఒక ప్రాసెసర్ సమయం T","p.o":"సంభాషణ అదనపు సమయం",
  "ex.grading":"📝 కలిసి జవాబు పత్రాలు దిద్దడం","ex.render":"🎬 కోర్లపై వీడియో ఫ్రేమ్‌లు","ex.weather":"🌦️ చాలా కంప్యూటర్లపై వాతావరణ నమూనా","ex.kitchen":"🍳 సహాయకులతో వంట",
  "u.min":"నిమి","u.s":"సె",
  "v.t1":"1 తో సమయం","v.tp":"{p} తో సమయం","v.S":"వేగవృద్ధి S","v.lim":"పరిమితి 1 ÷ s",
  "c.one":"1 ప్రాసెసర్","c.many":"{p} ప్రాసెసర్లు","c.seqpart":"క్రమంలోనే జరగాలి","c.parpart":"పంచిన పని","c.over":"సంభాషణ","c.curve":"p పెరిగితే వేగవృద్ధి","c.limit":"పరిమితి {l} ×","c.eff":"సామర్థ్యం {e} %",
  "c.seqw":"ఒకదాని తర్వాత ఒకటి","c.parw":"ఒకేసారి",
  "c.tip.grading":"మొత్తాలు కూడటం క్రమిక భాగం","c.tip.render":"ప్రతి ఫ్రేమ్ స్వతంత్రం: పంచడం సులభం","c.tip.weather":"ప్రతి దశలో కంప్యూటర్లు అంచు దత్తాంశం మార్చుకుంటాయి","c.tip.kitchen":"కోయకముందే వేయించలేం",
  "t1.grading":"ఒక ఉపాధ్యాయురాలికి {T} పడుతుంది. {p} సహాయకులతో పత్రాలు పంచుకుంటారు, కానీ {s} % (సేకరించడం, మొత్తాలు కూడటం) క్రమంలోనే: {tp}, వేగవృద్ధి {S} ×.",
  "t1.render":"ఒక కోర్ సినిమాను {T} లో తయారు చేస్తుంది. {p} కోర్లు ఒకేసారి ఫ్రేమ్‌లు చేస్తాయి: {tp} ({ov} సమన్వయంతో), వేగవృద్ధి {S} ×.",
  "t1.weather":"వాతావరణ నమూనాకు ఒక కంప్యూటర్‌పై {T}. {p} కంప్యూటర్లకు పంచితే {tp}; {ov} వాటి మధ్య దత్తాంశం పంపడానికి పోతుంది. వేగవృద్ధి {S} ×.",
  "t1.kitchen":"ఒక వంటవాడికి {T}. {p} మందితో {tp}: {s} % దశలు ముందు దశలపై ఆధారపడతాయి (కోయి, వేయించు, వడ్డించు).",
  "t2":"పరిమితి: {s} % క్రమంలో జరగాలంటే, ఎన్ని ప్రాసెసర్లున్నా 1 ÷ s = {l} × కంటే వేగవృద్ధి రాదు. ఇప్పుడు సామర్థ్యం: ఆదర్శంలో {e} %.",
  "t2z":"క్రమిక భాగం లేకపోతే వేగవృద్ధి p తో పెరుగుతూనే ఉండొచ్చు, కానీ సంభాషణ సమయం, నిజ పనుల్లో దాదాపు ఎప్పుడూ కొంత క్రమం ఉంటుంది.",
  "t3":"ఎక్కువ ప్రాసెసర్లు ఉచితం కాదు: పని పంచడం, సందేశాలు పంపడం, ఫలితాలు కలపడం (ఇక్కడ {ov}) లాభాన్ని తినేయవచ్చు.",
  "t4.grading":"పాఠశాలలో సమాంతర ఆలోచన: ప్రాజెక్ట్‌ను అందరూ ఒకేసారి పనిచేసేలా పంచి, తర్వాత భాగాలు కలపండి.","t4.render":"ఫోన్లు, ల్యాప్‌టాప్‌లకు చాలా కోర్లు; గ్రాఫిక్స్ చిప్‌లకు చిత్రాలు, ఆటల కోసం వేలాది.",
  "t4.weather":"విస్తరిత వ్యవస్థలు దోష సహనం కూడా ఇస్తాయి: ఒక కంప్యూటర్ పాడైతే దాని పని మరొకదానికి వెళ్తుంది.","t4.kitchen":"ఆధారిత దశల పొడవైన గొలుసు (క్లిష్ట మార్గం) వేగవంతమైన ముగింపు సమయాన్ని నిర్ణయిస్తుంది.",
  "t5":"అడుగు: ఇంట్లో లేదా పాఠశాలలో ఏ పనులు మనుషుల్లో బాగా పంచుకోవచ్చు, ఏవి క్రమంలోనే చేయాలి?",
  "t6":"ఎక్కడ వాడతారు: శోధన యంత్రాలు, వీడియో ప్రసారం, శాస్త్రీయ అనుకరణలు, ఇంటి కంప్యూటర్లు సైన్స్ పని పంచుకునే స్వచ్ఛంద ప్రాజెక్టులు.",
  "q1.grading":"బోర్డుపై: ఒక ఉపాధ్యాయురాలికి {T}; {s} % క్రమంలో జరగాలి; {p} సహాయకులు మిగతాది పంచుకుంటారు. సమయం, వేగవృద్ధి కనుగొను.",
  "q1.render":"బోర్డుపై: ఒక కోర్‌కు {T}; {s} % క్రమిక; {p} కోర్లు; అదనపు సమయం {o} × log₂ p. సమాంతర సమయం, వేగవృద్ధి కనుగొను.",
  "q1.weather":"బోర్డుపై: ఒక కంప్యూటర్‌కు {T}; {s} % క్రమిక; {p} కంప్యూటర్లు; సంభాషణ {o} × log₂ p. సమయం, వేగవృద్ధి కనుగొను.",
  "q1.kitchen":"బోర్డుపై: ఒక వంటవాడికి {T}; {s} % దశలు ముందువాటిపై ఆధారం; {p} వంటవాళ్లు. సమయం, వేగవృద్ధి కనుగొను.",
  "a.S":"Tₚ = {t}, S = {S} ×",
  "q2":"ఒక పని ఒక ప్రాసెసర్‌పై {T} నిమి; {s} % క్రమంలో జరగాలి. {p} ప్రాసెసర్లతో ఎంత సమయం, వేగవృద్ధి ఎంత?",
  "q3":"ఒక ప్రోగ్రామ్‌లో {s} % క్రమంలో జరగాలి. ఎన్ని ప్రాసెసర్లున్నా గరిష్ఠ వేగవృద్ధి ఎంత?","s3":"p పెరిగితే పంచిన భాగం 0 వైపు వెళ్తుంది","a3":"{l} ×",
  "q4":"మూడు స్వతంత్ర పనులకు {a}, {b}, {c} నిమి. 3 ప్రాసెసర్లపై సమాంతరంగా నడిపితే ఎంత సమయం ఆదా?","a4":"{x} నిమి ఆదా",
  "q5":"ఒక ప్రోగ్రామ్ {p} ప్రాసెసర్లపై {S} రెట్లు వేగంగా నడుస్తుంది. దాని సామర్థ్యం ఎంత?",
  "q6.0":"100 వంటవాళ్లు ఒక కప్పు టీని 100 రెట్లు వేగంగా ఎందుకు చేయలేరు?","q6.1":"వాతావరణ కేంద్రాలు విస్తరిత గణన ఎందుకు వాడతాయి?","q6.2":"విస్తరిత వ్యవస్థలో ఒక కంప్యూటర్ పాడైతే ఏమవుతుంది?",
  "s6a":"క్రమంలో జరగాల్సిన దశలు, సంభాషణ ఖర్చులు వెతుకు.","s6b":"పంచిన పని వేగమవుతుంది; క్రమిక పని కాదు.",
  "a6.0":"మరిగించడం, నానడం క్రమంలోనే జరగాలి","a6.1":"నమూనా ఒక కంప్యూటర్‌కు చాలా పెద్దది; చాలావి పంచుకుంటాయి","a6.2":"దాని పని ఇతరులకు వెళ్తుంది: దోష సహనం"
 },
 ta:{
   "sw.q.grading":"தேர்வுத்தாள் குவியலைத் திருத்த ஒரு ஆசிரியருக்கு {t}{u} ஆகிறது.","sw.q.render":"ஒரு காணொளியை உருவாக்க ஒரு கணினி உள்ளகத்துக்கு {t}{u} ஆகிறது.","sw.q.weather":"ஒரு வானிலை முன்னறிவிப்புக்கு ஒரு கணினிக்கு {t}{u} ஆகிறது.","sw.q.kitchen":"ஒரு உணவைச் சமைக்க ஒரு சமையல்காரருக்கு {t}{u} ஆகிறது.","sw.one.grading":"ஒரே 1 ஆசிரியருடன், இன்னும் எதுவும் பகிரப்படவில்லை.","sw.many.grading":"இப்போது ஆசிரியர்கள் {P} பேர் வேலையைப் பகிர்கிறார்கள்.","sw.one.render":"ஒரே 1 உள்ளகத்துடன், இன்னும் எதுவும் பகிரப்படவில்லை.","sw.many.render":"இப்போது உள்ளகங்கள் {P} வேலையைப் பகிர்கின்றன.","sw.one.weather":"ஒரே 1 கணினியுடன், இன்னும் எதுவும் பகிரப்படவில்லை.","sw.many.weather":"இப்போது கணினிகள் {P} வேலையைப் பகிர்கின்றன.","sw.one.kitchen":"ஒரே 1 சமையல்காரருடன், இன்னும் எதுவும் பகிரப்படவில்லை.","sw.many.kitchen":"இப்போது சமையல்காரர்கள் {P} பேர் வேலையைப் பகிர்கிறார்கள்.","sw.idea":"<b>இணை</b> வேலை ஒரு வேலையைப் பிரித்துப் பலர் ஒரே நேரத்தில் செய்ய வைக்கிறது. ஆனால் சில படிகள் <b>வரிசையாகவே</b> நடக்க வேண்டும் (இங்கே {s} %), முடிவுகளைப் பகிரக் கூடுதல் நேரம் ஆகிறது.","sw.seq":"வரிசைப் பகுதி: {a}{u}. பகிர்ந்த பகுதி: {b} ÷ {P} = {c}{u}.","sw.talk":"தொடர்பு நேரம்: {o}{u}.","sw.total":"மொத்தம்: <b>{t}{u}</b>.","sw.sp.slow":"வேகப்பெருக்கம் = {a} ÷ {b} = <b>{s}</b> (மெதுவானது: பகிர்வு சேமிப்பதைவிடத் தொடர்பு நேரம் அதிகம்!).","sw.sp.fast":"வேகப்பெருக்கம் = {a} ÷ {b} = <b>{s}</b> மடங்கு வேகம்.","sw.lim":"எண்ணற்ற பணியாளர்கள் இருந்தாலும் இது {l} மடங்கைத் தாண்ட முடியாது, வரிசைப் பகுதியால்.","sw.nolim":"வரிசைப் பகுதி இல்லையென்றால், கூடுதல் பணியாளர்கள் உதவிக்கொண்டே இருப்பார்கள் (தொடர்பு நேரம் தவிர).","sw.try":"செய்து பாருங்கள்: பணியாளர் எண்ணிக்கையை இரட்டிப்பாக்கி, வேகப்பெருக்கம் இரட்டிப்பைவிடக் குறைவாக வளர்வதைப் பாருங்கள்.",
  "name":"இணை மற்றும் பரவல் கணிப்பு: வேகப்பெருக்கமும் அதன் வரம்பும்",
  "fsub":"வரிசைமுறை: ஒரு செயலி ஒவ்வொரு படியையும் செய்யும்; இணை: p செயலிகள் வேலையைப் பகிரும்; வரிசையாகவே நடக்க வேண்டிய பகுதி (s) வேகப்பெருக்கத்தை 1 ÷ s க்குள் கட்டுப்படுத்தும், தொடர்பு கூடுதல் நேரம் சேர்க்கும்",
  "idea":"வேலையைப் பல செயலிகளுக்குப் பகிர்ந்தால் அது வேகமாகும், ஆனால் ஒரே நேரத்தில் நடக்கக்கூடிய பகுதிகள் மட்டுமே வேகமாகும். வரிசையாக நடக்க வேண்டிய படிகளும் விளைவுகளைப் பகிரும் நேரமும் வரம்பை அமைக்கும். பரவல் கணிப்பு வலையமைப்பின் வழியே பல தனிக் கணினிகளை இணைக்கும்.",
  "p.p":"செயலிகள் (மனிதர், உள்ளகம், கணினி) p","p.s":"வரிசையாக நடக்க வேண்டிய பகுதி s","p.T":"ஒரு செயலிக்கான நேரம் T","p.o":"தொடர்புக் கூடுதல் நேரம்",
  "ex.grading":"📝 சேர்ந்து விடைத்தாள் திருத்துதல்","ex.render":"🎬 உள்ளகங்களில் காணொளிச் சட்டங்கள்","ex.weather":"🌦️ பல கணினிகளில் வானிலை மாதிரி","ex.kitchen":"🍳 உதவியாளர்களுடன் சமையல்",
  "u.min":"நிமி","u.s":"வி",
  "v.t1":"1 உடன் நேரம்","v.tp":"{p} உடன் நேரம்","v.S":"வேகப்பெருக்கம் S","v.lim":"வரம்பு 1 ÷ s",
  "c.one":"1 செயலி","c.many":"{p} செயலிகள்","c.seqpart":"வரிசையாகவே நடக்க வேண்டும்","c.parpart":"பகிர்ந்த வேலை","c.over":"தொடர்பு","c.curve":"p கூடும்போது வேகப்பெருக்கம்","c.limit":"வரம்பு {l} ×","c.eff":"திறன் {e} %",
  "c.seqw":"ஒன்றன் பின் ஒன்றாக","c.parw":"ஒரே நேரத்தில்",
  "c.tip.grading":"மொத்த மதிப்பெண் கூட்டுவது வரிசைப் பகுதி","c.tip.render":"ஒவ்வொரு சட்டமும் தனித்தது: பகிர எளிது","c.tip.weather":"ஒவ்வொரு படியிலும் கணினிகள் விளிம்புத் தரவைப் பரிமாறும்","c.tip.kitchen":"நறுக்கும் முன் வறுக்க முடியாது",
  "t1.grading":"ஓர் ஆசிரியைக்கு {T} ஆகும். {p} உதவியாளர்களுடன் தாள்கள் பகிரப்படும், ஆனால் {s} % (சேகரித்தல், மொத்தம் கூட்டுதல்) வரிசையாகவே: {tp}, வேகப்பெருக்கம் {S} ×.",
  "t1.render":"ஓர் உள்ளகம் படத்தை {T} இல் உருவாக்கும். {p} உள்ளகங்கள் ஒரே நேரத்தில் சட்டங்களை உருவாக்கும்: {tp} ({ov} ஒருங்கிணைப்புடன்), வேகப்பெருக்கம் {S} ×.",
  "t1.weather":"வானிலை மாதிரிக்கு ஒரு கணினியில் {T}. {p} கணினிகளில் பகிர்ந்தால் {tp}; {ov} அவற்றுக்கிடையே தரவு அனுப்பச் செல்லும். வேகப்பெருக்கம் {S} ×.",
  "t1.kitchen":"ஒரு சமையலருக்கு {T}. {p} பேருடன் {tp}: {s} % படிகள் முந்தையவற்றைச் சார்ந்தவை (நறுக்கு, வறு, பரிமாறு).",
  "t2":"வரம்பு: {s} % வரிசையாக நடக்க வேண்டுமெனில், எத்தனை செயலிகள் இருந்தாலும் 1 ÷ s = {l} × ஐ மிஞ்ச முடியாது. இப்போது திறன்: இலட்சியத்தின் {e} %.",
  "t2z":"வரிசைப் பகுதி இல்லையெனில் வேகப்பெருக்கம் p உடன் கூடிக்கொண்டே போகலாம், ஆனால் தொடர்பு நேரமும் உண்மை வேலைகளும் எப்போதும் ஏதாவது வரிசை கொண்டவை.",
  "t3":"அதிக செயலிகள் இலவசம் அல்ல: வேலையைப் பிரிப்பது, செய்தி அனுப்புவது, விளைவுகளை இணைப்பது (இங்கே {ov}) இலாபத்தைத் தின்றுவிடலாம்.",
  "t4.grading":"பள்ளியில் இணைச் சிந்தனை: எல்லோரும் ஒரே நேரத்தில் வேலை செய்யத் திட்டத்தைப் பிரித்து, பின் பகுதிகளை இணையுங்கள்.","t4.render":"கைப்பேசி, மடிக்கணினிகளில் பல உள்ளகங்கள்; வரைகலைச் சில்லுகளில் படங்கள், விளையாட்டுகளுக்கு ஆயிரக்கணக்கில்.",
  "t4.weather":"பரவல் அமைப்புகள் பிழைதாங்கலும் தரும்: ஒரு கணினி பழுதானால் அதன் பங்கு இன்னொன்றுக்குச் செல்லும்.","t4.kitchen":"சார்ந்த படிகளின் நீண்ட சங்கிலி (முக்கியப் பாதை) மிக விரைவான முடிவு நேரத்தை அமைக்கும்.",
  "t5":"கேள்: வீட்டில் அல்லது பள்ளியில் எந்த வேலைகள் மனிதர்களிடையே நன்கு பகிரப்படும், எவை வரிசையாகவே செய்யப்பட வேண்டும்?",
  "t6":"எங்கே பயன்படுகிறது: தேடுபொறிகள், காணொளி ஒளிபரப்பு, அறிவியல் உருவகப்படுத்தல்கள், வீட்டுக் கணினிகள் அறிவியல் வேலையைப் பகிரும் தன்னார்வத் திட்டங்கள்.",
  "q1.grading":"பலகையில்: ஓர் ஆசிரியைக்கு {T}; {s} % வரிசையாக நடக்க வேண்டும்; {p} உதவியாளர்கள் மீதியைப் பகிர்வர். நேரம், வேகப்பெருக்கம் காண்க.",
  "q1.render":"பலகையில்: ஓர் உள்ளகத்துக்கு {T}; {s} % வரிசைமுறை; {p} உள்ளகங்கள்; கூடுதல் நேரம் {o} × log₂ p. இணை நேரம், வேகப்பெருக்கம் காண்க.",
  "q1.weather":"பலகையில்: ஒரு கணினிக்கு {T}; {s} % வரிசைமுறை; {p} கணினிகள்; தொடர்பு {o} × log₂ p. நேரம், வேகப்பெருக்கம் காண்க.",
  "q1.kitchen":"பலகையில்: ஒரு சமையலருக்கு {T}; {s} % படிகள் முந்தையவற்றைச் சார்ந்தவை; {p} சமையலர்கள். நேரம், வேகப்பெருக்கம் காண்க.",
  "a.S":"Tₚ = {t}, S = {S} ×",
  "q2":"ஒரு வேலைக்கு ஒரு செயலியில் {T} நிமி; {s} % வரிசையாக நடக்க வேண்டும். {p} செயலிகளுடன் எவ்வளவு நேரம், வேகப்பெருக்கம் என்ன?",
  "q3":"ஒரு நிரலின் {s} % வரிசையாக நடக்க வேண்டும். எத்தனை செயலிகளாலும் கிடைக்கும் மிகப்பெரிய வேகப்பெருக்கம் என்ன?","s3":"p கூடும்போது பகிர்ந்த பகுதி 0 ஐ நோக்கிச் செல்லும்","a3":"{l} ×",
  "q4":"மூன்று தனித்த வேலைகளுக்கு {a}, {b}, {c} நிமி. 3 செயலிகளில் இணையாக இயக்கினால் எவ்வளவு நேரம் மிச்சம்?","a4":"{x} நிமி மிச்சம்",
  "q5":"ஒரு நிரல் {p} செயலிகளில் {S} மடங்கு வேகமாக இயங்குகிறது. அதன் திறன் என்ன?",
  "q6.0":"100 சமையலர்கள் ஒரு குவளைத் தேநீரை ஏன் 100 மடங்கு வேகமாகச் செய்ய முடியாது?","q6.1":"வானிலை மையங்கள் ஏன் பரவல் கணிப்பைப் பயன்படுத்துகின்றன?","q6.2":"பரவல் அமைப்பில் ஒரு கணினி பழுதானால் என்ன ஆகும்?",
  "s6a":"வரிசையாக நடக்க வேண்டிய படிகளையும் தொடர்புச் செலவையும் தேடு.","s6b":"பகிர்ந்த வேலை வேகமாகும்; வரிசை வேலை ஆகாது.",
  "a6.0":"கொதிக்கவைத்தலும் ஊறவைத்தலும் வரிசையாகவே நடக்கும்","a6.1":"மாதிரி ஒரு கணினிக்கு மிகப் பெரியது; பல பகிர்கின்றன","a6.2":"அதன் வேலை மற்றவற்றுக்குச் செல்லும்: பிழைதாங்கல்"
 },
 kn:{
   "sw.q.grading":"ಪರೀಕ್ಷಾ ಪತ್ರಿಕೆಗಳ ರಾಶಿಯನ್ನು ತಿದ್ದಲು ಒಬ್ಬ ಶಿಕ್ಷಕರಿಗೆ {t}{u} ಬೇಕು.","sw.q.render":"ಒಂದು ವೀಡಿಯೊ ರೆಂಡರ್ ಮಾಡಲು ಒಂದು ಕಂಪ್ಯೂಟರ್ ಕೋರ್‌ಗೆ {t}{u} ಬೇಕು.","sw.q.weather":"ಒಂದು ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಗೆ ಒಂದು ಕಂಪ್ಯೂಟರ್‌ಗೆ {t}{u} ಬೇಕು.","sw.q.kitchen":"ಒಂದು ಊಟ ಅಡುಗೆ ಮಾಡಲು ಒಬ್ಬ ಅಡುಗೆಯವರಿಗೆ {t}{u} ಬೇಕು.","sw.one.grading":"ಕೇವಲ 1 ಶಿಕ್ಷಕರೊಂದಿಗೆ, ಇನ್ನೂ ಏನೂ ಹಂಚಿಕೆಯಾಗಿಲ್ಲ.","sw.many.grading":"ಈಗ ಶಿಕ್ಷಕರು {P} ಜನ ಕೆಲಸ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.","sw.one.render":"ಕೇವಲ 1 ಕೋರ್‌ನೊಂದಿಗೆ, ಇನ್ನೂ ಏನೂ ಹಂಚಿಕೆಯಾಗಿಲ್ಲ.","sw.many.render":"ಈಗ ಕೋರ್‌ಗಳು {P} ಕೆಲಸ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.","sw.one.weather":"ಕೇವಲ 1 ಕಂಪ್ಯೂಟರ್‌ನೊಂದಿಗೆ, ಇನ್ನೂ ಏನೂ ಹಂಚಿಕೆಯಾಗಿಲ್ಲ.","sw.many.weather":"ಈಗ ಕಂಪ್ಯೂಟರ್‌ಗಳು {P} ಕೆಲಸ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.","sw.one.kitchen":"ಕೇವಲ 1 ಅಡುಗೆಯವರೊಂದಿಗೆ, ಇನ್ನೂ ಏನೂ ಹಂಚಿಕೆಯಾಗಿಲ್ಲ.","sw.many.kitchen":"ಈಗ ಅಡುಗೆಯವರು {P} ಜನ ಕೆಲಸ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.","sw.idea":"<b>ಸಮಾಂತರ</b> ಕೆಲಸ ಒಂದು ಕೆಲಸವನ್ನು ವಿಭಜಿಸಿ ಅನೇಕರು ಒಮ್ಮೆಲೇ ಮಾಡುವಂತೆ ಮಾಡುತ್ತದೆ. ಆದರೆ ಕೆಲವು ಹಂತಗಳು <b>ಕ್ರಮದಲ್ಲೇ</b> ನಡೆಯಬೇಕು (ಇಲ್ಲಿ {s} %), ಮತ್ತು ಫಲಿತಾಂಶ ಹಂಚಿಕೊಳ್ಳಲು ಹೆಚ್ಚುವರಿ ಸಮಯ ಬೇಕು.","sw.seq":"ಕ್ರಮದ ಭಾಗ: {a}{u}. ಹಂಚಿದ ಭಾಗ: {b} ÷ {P} = {c}{u}.","sw.talk":"ಸಂವಹನ ಸಮಯ: {o}{u}.","sw.total":"ಒಟ್ಟು: <b>{t}{u}</b>.","sw.sp.slow":"ವೇಗವೃದ್ಧಿ = {a} ÷ {b} = <b>{s}</b> (ನಿಧಾನ: ಹಂಚಿಕೆ ಉಳಿಸುವುದಕ್ಕಿಂತ ಸಂವಹನ ಸಮಯ ಹೆಚ್ಚು!).","sw.sp.fast":"ವೇಗವೃದ್ಧಿ = {a} ÷ {b} = <b>{s}</b> ಪಟ್ಟು ವೇಗ.","sw.lim":"ಅಸಂಖ್ಯ ಕೆಲಸಗಾರರಿದ್ದರೂ ಇದು {l} ಪಟ್ಟನ್ನು ದಾಟಲಾರದು, ಕ್ರಮದ ಭಾಗದಿಂದಾಗಿ.","sw.nolim":"ಕ್ರಮದ ಭಾಗ ಇಲ್ಲದಿದ್ದರೆ, ಹೆಚ್ಚು ಕೆಲಸಗಾರರು ಸಹಾಯ ಮಾಡುತ್ತಲೇ ಇರುತ್ತಾರೆ (ಸಂವಹನ ಸಮಯ ಬಿಟ್ಟು).","sw.try":"ಮಾಡಿ ನೋಡಿ: ಕೆಲಸಗಾರರ ಸಂಖ್ಯೆಯನ್ನು ಇಮ್ಮಡಿ ಮಾಡಿ, ವೇಗವೃದ್ಧಿ ಇಮ್ಮಡಿಗಿಂತ ಕಡಿಮೆ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಮಾಂತರ ಮತ್ತು ವಿತರಿತ ಗಣನೆ: ವೇಗವೃದ್ಧಿ ಮತ್ತು ಅದರ ಮಿತಿ",
  "fsub":"ಅನುಕ್ರಮ: ಒಂದು ಸಂಸ್ಕಾರಕ ಪ್ರತಿ ಹಂತ ಮಾಡುತ್ತದೆ; ಸಮಾಂತರ: p ಸಂಸ್ಕಾರಕಗಳು ಕೆಲಸ ಹಂಚುತ್ತವೆ; ಕ್ರಮದಲ್ಲೇ ನಡೆಯಬೇಕಾದ ಭಾಗ (s) ವೇಗವೃದ್ಧಿಯನ್ನು 1 ÷ s ಗೆ ಮಿತಿಗೊಳಿಸುತ್ತದೆ, ಸಂವಹನ ಹೆಚ್ಚುವರಿ ಸಮಯ ಸೇರಿಸುತ್ತದೆ",
  "idea":"ಕೆಲಸವನ್ನು ಅನೇಕ ಸಂಸ್ಕಾರಕಗಳಿಗೆ ಹಂಚಿದರೆ ವೇಗವಾಗುತ್ತದೆ, ಆದರೆ ಒಂದೇ ಸಮಯದಲ್ಲಿ ನಡೆಯಬಲ್ಲ ಭಾಗಗಳು ಮಾತ್ರ ವೇಗವಾಗುತ್ತವೆ. ಕ್ರಮದಲ್ಲಿ ನಡೆಯಬೇಕಾದ ಹಂತಗಳು ಮತ್ತು ಫಲಿತಾಂಶ ಹಂಚುವ ಸಮಯ ಮಿತಿ ಹಾಕುತ್ತವೆ. ವಿತರಿತ ಗಣನೆ ಜಾಲದ ಮೂಲಕ ಅನೇಕ ಬೇರೆ ಕಂಪ್ಯೂಟರ್‌ಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ.",
  "p.p":"ಸಂಸ್ಕಾರಕಗಳು (ಜನ, ಕೋರ್, ಕಂಪ್ಯೂಟರ್) p","p.s":"ಕ್ರಮದಲ್ಲೇ ನಡೆಯಬೇಕಾದ ಭಾಗ s","p.T":"ಒಂದು ಸಂಸ್ಕಾರಕದ ಸಮಯ T","p.o":"ಸಂವಹನದ ಹೆಚ್ಚುವರಿ ಸಮಯ",
  "ex.grading":"📝 ಒಟ್ಟಾಗಿ ಉತ್ತರಪತ್ರ ತಿದ್ದುವುದು","ex.render":"🎬 ಕೋರ್‌ಗಳಲ್ಲಿ ವೀಡಿಯೊ ಚೌಕಟ್ಟು","ex.weather":"🌦️ ಅನೇಕ ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲಿ ಹವಾಮಾನ ಮಾದರಿ","ex.kitchen":"🍳 ಸಹಾಯಕರೊಂದಿಗೆ ಅಡುಗೆ",
  "u.min":"ನಿಮಿ","u.s":"ಸೆ",
  "v.t1":"1 ರೊಂದಿಗೆ ಸಮಯ","v.tp":"{p} ರೊಂದಿಗೆ ಸಮಯ","v.S":"ವೇಗವೃದ್ಧಿ S","v.lim":"ಮಿತಿ 1 ÷ s",
  "c.one":"1 ಸಂಸ್ಕಾರಕ","c.many":"{p} ಸಂಸ್ಕಾರಕಗಳು","c.seqpart":"ಕ್ರಮದಲ್ಲೇ ನಡೆಯಬೇಕು","c.parpart":"ಹಂಚಿದ ಕೆಲಸ","c.over":"ಸಂವಹನ","c.curve":"p ಹೆಚ್ಚಿದಂತೆ ವೇಗವೃದ್ಧಿ","c.limit":"ಮಿತಿ {l} ×","c.eff":"ದಕ್ಷತೆ {e} %",
  "c.seqw":"ಒಂದರ ನಂತರ ಒಂದು","c.parw":"ಒಂದೇ ಸಮಯದಲ್ಲಿ",
  "c.tip.grading":"ಒಟ್ಟು ಅಂಕ ಕೂಡುವುದು ಅನುಕ್ರಮ ಭಾಗ","c.tip.render":"ಪ್ರತಿ ಚೌಕಟ್ಟು ಸ್ವತಂತ್ರ: ಹಂಚುವುದು ಸುಲಭ","c.tip.weather":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಕಂಪ್ಯೂಟರ್‌ಗಳು ಅಂಚಿನ ದತ್ತಾಂಶ ವಿನಿಮಯ ಮಾಡುತ್ತವೆ","c.tip.kitchen":"ಹೆಚ್ಚುವ ಮುನ್ನ ಹುರಿಯಲಾಗದು",
  "t1.grading":"ಒಬ್ಬ ಶಿಕ್ಷಕಿಗೆ {T} ಬೇಕು. {p} ಸಹಾಯಕರೊಂದಿಗೆ ಪತ್ರಗಳು ಹಂಚಿಕೆ, ಆದರೆ {s} % (ಸಂಗ್ರಹ, ಒಟ್ಟು ಕೂಡುವುದು) ಕ್ರಮದಲ್ಲೇ: {tp}, ವೇಗವೃದ್ಧಿ {S} ×.",
  "t1.render":"ಒಂದು ಕೋರ್ ಚಿತ್ರವನ್ನು {T} ನಲ್ಲಿ ಮಾಡುತ್ತದೆ. {p} ಕೋರ್‌ಗಳು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಚೌಕಟ್ಟು ಮಾಡುತ್ತವೆ: {tp} ({ov} ಸಮನ್ವಯ ಸಹಿತ), ವೇಗವೃದ್ಧಿ {S} ×.",
  "t1.weather":"ಹವಾಮಾನ ಮಾದರಿಗೆ ಒಂದು ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ {T}. {p} ಕಂಪ್ಯೂಟರ್‌ಗಳಿಗೆ ಹಂಚಿದರೆ {tp}; {ov} ಅವುಗಳ ನಡುವೆ ದತ್ತಾಂಶ ಕಳುಹಿಸಲು ಹೋಗುತ್ತದೆ. ವೇಗವೃದ್ಧಿ {S} ×.",
  "t1.kitchen":"ಒಬ್ಬ ಅಡುಗೆಯವರಿಗೆ {T}. {p} ಜನರೊಂದಿಗೆ {tp}: {s} % ಹಂತಗಳು ಹಿಂದಿನ ಹಂತಗಳನ್ನು ಅವಲಂಬಿಸಿವೆ (ಹೆಚ್ಚು, ಹುರಿ, ಬಡಿಸು).",
  "t2":"ಮಿತಿ: {s} % ಕ್ರಮದಲ್ಲಿ ನಡೆಯಬೇಕಾದರೆ, ಎಷ್ಟೇ ಸಂಸ್ಕಾರಕಗಳಿದ್ದರೂ 1 ÷ s = {l} × ಮೀರುವುದಿಲ್ಲ. ಈಗ ದಕ್ಷತೆ: ಆದರ್ಶದ {e} %.",
  "t2z":"ಅನುಕ್ರಮ ಭಾಗ ಇಲ್ಲದಿದ್ದರೆ ವೇಗವೃದ್ಧಿ p ಜೊತೆ ಹೆಚ್ಚುತ್ತಲೇ ಹೋಗಬಹುದು, ಆದರೆ ಸಂವಹನ ಸಮಯ ಮತ್ತು ನಿಜ ಕೆಲಸಗಳಲ್ಲಿ ಬಹುತೇಕ ಯಾವಾಗಲೂ ಸ್ವಲ್ಪ ಕ್ರಮ ಇರುತ್ತದೆ.",
  "t3":"ಹೆಚ್ಚು ಸಂಸ್ಕಾರಕಗಳು ಉಚಿತವಲ್ಲ: ಕೆಲಸ ಹಂಚುವುದು, ಸಂದೇಶ ಕಳುಹಿಸುವುದು, ಫಲಿತಾಂಶ ಜೋಡಿಸುವುದು (ಇಲ್ಲಿ {ov}) ಲಾಭವನ್ನು ತಿನ್ನಬಹುದು.",
  "t4.grading":"ಶಾಲೆಯಲ್ಲಿ ಸಮಾಂತರ ಚಿಂತನೆ: ಎಲ್ಲರೂ ಒಂದೇ ಸಮಯದಲ್ಲಿ ಕೆಲಸ ಮಾಡುವಂತೆ ಯೋಜನೆ ಹಂಚಿ, ನಂತರ ಭಾಗಗಳನ್ನು ಜೋಡಿಸಿ.","t4.render":"ಫೋನ್, ಲ್ಯಾಪ್‌ಟಾಪ್‌ಗಳಲ್ಲಿ ಅನೇಕ ಕೋರ್; ಗ್ರಾಫಿಕ್ಸ್ ಚಿಪ್‌ಗಳಲ್ಲಿ ಚಿತ್ರ, ಆಟಗಳಿಗೆ ಸಾವಿರಾರು.",
  "t4.weather":"ವಿತರಿತ ವ್ಯವಸ್ಥೆಗಳು ದೋಷ ಸಹಿಷ್ಣುತೆಯನ್ನೂ ಕೊಡುತ್ತವೆ: ಒಂದು ಕಂಪ್ಯೂಟರ್ ಕೆಟ್ಟರೆ ಅದರ ಕೆಲಸ ಇನ್ನೊಂದಕ್ಕೆ ಹೋಗುತ್ತದೆ.","t4.kitchen":"ಅವಲಂಬಿತ ಹಂತಗಳ ಉದ್ದದ ಸರಪಳಿ (ನಿರ್ಣಾಯಕ ದಾರಿ) ಅತಿ ಬೇಗ ಮುಗಿಯುವ ಸಮಯ ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "t5":"ಕೇಳು: ಮನೆ ಅಥವಾ ಶಾಲೆಯ ಯಾವ ಕೆಲಸಗಳು ಜನರಲ್ಲಿ ಚೆನ್ನಾಗಿ ಹಂಚುತ್ತವೆ, ಯಾವವು ಕ್ರಮದಲ್ಲೇ ಆಗಬೇಕು?",
  "t6":"ಎಲ್ಲಿ ಬಳಕೆ: ಹುಡುಕು ಯಂತ್ರಗಳು, ವೀಡಿಯೊ ಪ್ರಸಾರ, ವೈಜ್ಞಾನಿಕ ಅನುಕರಣೆ, ಮನೆಯ ಕಂಪ್ಯೂಟರ್‌ಗಳು ವಿಜ್ಞಾನ ಕೆಲಸ ಹಂಚುವ ಸ್ವಯಂಸೇವಾ ಯೋಜನೆಗಳು.",
  "q1.grading":"ಫಲಕದಲ್ಲಿ: ಒಬ್ಬ ಶಿಕ್ಷಕಿಗೆ {T}; {s} % ಕ್ರಮದಲ್ಲಿ ನಡೆಯಬೇಕು; {p} ಸಹಾಯಕರು ಉಳಿದದ್ದು ಹಂಚುತ್ತಾರೆ. ಸಮಯ, ವೇಗವೃದ್ಧಿ ಕಂಡುಹಿಡಿ.",
  "q1.render":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಕೋರ್‌ಗೆ {T}; {s} % ಅನುಕ್ರಮ; {p} ಕೋರ್; ಹೆಚ್ಚುವರಿ ಸಮಯ {o} × log₂ p. ಸಮಾಂತರ ಸಮಯ, ವೇಗವೃದ್ಧಿ ಕಂಡುಹಿಡಿ.",
  "q1.weather":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಕಂಪ್ಯೂಟರ್‌ಗೆ {T}; {s} % ಅನುಕ್ರಮ; {p} ಕಂಪ್ಯೂಟರ್; ಸಂವಹನ {o} × log₂ p. ಸಮಯ, ವೇಗವೃದ್ಧಿ ಕಂಡುಹಿಡಿ.",
  "q1.kitchen":"ಫಲಕದಲ್ಲಿ: ಒಬ್ಬ ಅಡುಗೆಯವರಿಗೆ {T}; {s} % ಹಂತ ಹಿಂದಿನವುಗಳನ್ನು ಅವಲಂಬಿಸಿವೆ; {p} ಅಡುಗೆಯವರು. ಸಮಯ, ವೇಗವೃದ್ಧಿ ಕಂಡುಹಿಡಿ.",
  "a.S":"Tₚ = {t}, S = {S} ×",
  "q2":"ಒಂದು ಕೆಲಸ ಒಂದು ಸಂಸ್ಕಾರಕದಲ್ಲಿ {T} ನಿಮಿ; {s} % ಕ್ರಮದಲ್ಲಿ ನಡೆಯಬೇಕು. {p} ಸಂಸ್ಕಾರಕಗಳೊಂದಿಗೆ ಎಷ್ಟು ಸಮಯ, ವೇಗವೃದ್ಧಿ ಎಷ್ಟು?",
  "q3":"ಒಂದು ಪ್ರೋಗ್ರಾಂನ {s} % ಕ್ರಮದಲ್ಲಿ ನಡೆಯಬೇಕು. ಎಷ್ಟೇ ಸಂಸ್ಕಾರಕಗಳಿಂದ ಗರಿಷ್ಠ ವೇಗವೃದ್ಧಿ ಎಷ್ಟು?","s3":"p ಹೆಚ್ಚಿದಂತೆ ಹಂಚಿದ ಭಾಗ 0 ಕಡೆಗೆ","a3":"{l} ×",
  "q4":"ಮೂರು ಸ್ವತಂತ್ರ ಕೆಲಸಗಳಿಗೆ {a}, {b}, {c} ನಿಮಿ. 3 ಸಂಸ್ಕಾರಕಗಳಲ್ಲಿ ಸಮಾಂತರವಾಗಿ ನಡೆಸಿದರೆ ಎಷ್ಟು ಸಮಯ ಉಳಿತಾಯ?","a4":"{x} ನಿಮಿ ಉಳಿತಾಯ",
  "q5":"ಒಂದು ಪ್ರೋಗ್ರಾಂ {p} ಸಂಸ್ಕಾರಕಗಳಲ್ಲಿ {S} ಪಟ್ಟು ವೇಗವಾಗಿ ನಡೆಯುತ್ತದೆ. ಅದರ ದಕ್ಷತೆ ಎಷ್ಟು?",
  "q6.0":"100 ಅಡುಗೆಯವರು ಒಂದು ಲೋಟ ಚಹಾವನ್ನು 100 ಪಟ್ಟು ವೇಗವಾಗಿ ಏಕೆ ಮಾಡಲಾರರು?","q6.1":"ಹವಾಮಾನ ಕೇಂದ್ರಗಳು ವಿತರಿತ ಗಣನೆ ಏಕೆ ಬಳಸುತ್ತವೆ?","q6.2":"ವಿತರಿತ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಒಂದು ಕಂಪ್ಯೂಟರ್ ಕೆಟ್ಟರೆ ಏನಾಗುತ್ತದೆ?",
  "s6a":"ಕ್ರಮದಲ್ಲಿ ನಡೆಯಬೇಕಾದ ಹಂತ ಮತ್ತು ಸಂವಹನ ವೆಚ್ಚ ಹುಡುಕು.","s6b":"ಹಂಚಿದ ಕೆಲಸ ವೇಗವಾಗುತ್ತದೆ; ಕ್ರಮದ ಕೆಲಸವಲ್ಲ.",
  "a6.0":"ಕುದಿಸುವುದು, ನೆನೆಸುವುದು ಕ್ರಮದಲ್ಲೇ ಆಗಬೇಕು","a6.1":"ಮಾದರಿ ಒಂದು ಕಂಪ್ಯೂಟರ್‌ಗೆ ತುಂಬಾ ದೊಡ್ಡದು; ಅನೇಕವು ಹಂಚುತ್ತವೆ","a6.2":"ಅದರ ಕೆಲಸ ಇತರರಿಗೆ ಹೋಗುತ್ತದೆ: ದೋಷ ಸಹಿಷ್ಣುತೆ"
 }
},
kw:{
  en:{law:["parallel computing","parallel processing","distributed computing","distributed system","speedup","speed up","amdahl","multi-core","multicore","sequential vs parallel"],
    ex:{grading:["exam papers","grade exam"],render:["render video","video frames"],weather:["weather simulation","weather model"],kitchen:["cooks","cooking a meal","parallel cooking"]},
    param:{p:["processors"]},pw:["helpers","cores","computers","cooks","processors","ayudantes","núcleos","ordenadores","cocineros","सहायक","कोर","कंप्यूटर","रसोइ","సహాయకు","కోర్","కంప్యూటర్","వంటవాళ్లు","உதவியாளர்","உள்ளக","கணினி","சமையலர்","ಸಹಾಯಕ","ಕೋರ್","ಕಂಪ್ಯೂಟರ್","ಅಡುಗೆಯವರು"]},
  es:{law:["computación paralela","computación distribuida"],ex:{grading:["corregir exámenes","ayudantes"],render:["fotogramas","núcleos"],weather:["simulación del clima","ordenadores"],kitchen:["cocinar","cocineros"]},param:{p:["procesadores"]}},
  hi:{law:["समानांतर संगणन","वितरित संगणन","गति-वृद्धि"],ex:{grading:["उत्तर पुस्तिका","सहायक"],render:["वीडियो फ़्रेम","कोर"],weather:["मौसम अनुकरण","कंप्यूटरों"],kitchen:["रसोइये","खाना पकाना"]},param:{p:["प्रोसेसर"]}},
  te:{law:["సమాంతర గణన","విస్తరిత గణన","వేగవృద్ధి"],ex:{grading:["జవాబు పత్రాలు","సహాయకులు"],render:["వీడియో ఫ్రేమ్","కోర్లు"],weather:["వాతావరణ అనుకరణ","కంప్యూటర్లు"],kitchen:["వంటవాళ్లు","వంట"]},param:{p:["ప్రాసెసర్లు"]}},
  ta:{law:["இணை கணிப்பு","பரவல் கணிப்பு","வேகப்பெருக்கம்"],ex:{grading:["விடைத்தாள்","உதவியாளர்கள்"],render:["காணொளிச் சட்ட","உள்ளகங்கள்"],weather:["வானிலை மாதிரி","கணினிகள்"],kitchen:["சமையலர்கள்","சமையல்"]},param:{p:["செயலிகள்"]}},
  kn:{law:["ಸಮಾಂತರ ಗಣನೆ","ವಿತರಿತ ಗಣನೆ","ವೇಗವೃದ್ಧಿ"],ex:{grading:["ಉತ್ತರಪತ್ರ","ಸಹಾಯಕರು"],render:["ವೀಡಿಯೊ ಚೌಕಟ್ಟು","ಕೋರ್"],weather:["ಹವಾಮಾನ ಅನುಕರಣೆ","ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲಿ"],kitchen:["ಅಡುಗೆಯವರು","ಅಡುಗೆ"]},param:{p:["ಸಂಸ್ಕಾರಕ"]}}
}
});
})(window.TB);
