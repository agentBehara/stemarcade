// Bacterial Growth (N = N₀·2ⁿ) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='bacgrowth', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// Each bacterium splits in two every generation time g (binary fission): after time t there are n = t ÷ g generations and N = N₀ × 2ⁿ.
// The "cold" line assumes each generation takes 5 times longer (an example: cold slows most food bacteria at least this much).
const COLD=5, SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup=e=>String(e).split('').map(d=>SUP[+d]).join('');
const big=x=>{ if(!isFinite(x)) return '—'; if(x<1e6) return fmt(Math.round(x),0); const e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+sup(e); };
const H=i=>{ const s=Math.sin(i*91.7+17.3)*43758.5453; return s-Math.floor(s); };
TB.topic({
id:ID, subj:'bio', ord:25, short:'N = N₀ · 2^(t/g)',
hint:[],
route:[{kw:'bac',s:12}],   // generation time / binary fission words: bacteria doubling, not population curves or powers of ten
formula:'N = N₀ × 2ⁿ, n = t ÷ g',
params:{ N0:{l:'p.N0',u:'',min:1,max:10000,step:1}, g:{l:'p.g',u:'',min:10,max:120,step:5}, t:{l:'p.t',u:'h',min:0.5,max:24,step:0.5} },
examples:[
  {id:'milk',set:{N0:1000,g:30,t:6}},
  {id:'curd',set:{N0:10000,g:60,t:8}},
  {id:'leftover',set:{N0:100,g:20,t:4}},
  {id:'wound',set:{N0:10,g:30,t:6}}
],
calc(p){ const n=p.t*60/p.g, N=p.N0*Math.pow(2,n), nc=n/COLD, Nc=p.N0*Math.pow(2,nc); return {n,N,x:Math.pow(2,n),nc,Nc}; },
vals(p,r,ex){ return [[tx('p.N0'),fmt(p.N0)],[tx('p.g'),fmt(p.g)+' '+tx('u.min')],[tx('p.t'),fmt(p.t)+' h'],[tx('v.n'),'n = '+fmt(r.n,2)],
  [tx('v.N'),big(r.N)],[tx('v.x'),'× '+big(r.x)],[tx('v.Nc'),big(r.Nc)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], N0=fmt(p.N0), g=fmt(p.g), mins=p.t*60, xs=r.x<1000?fmt(r.x,2):big(r.x), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const one=fmt(r.n,2)==='1', v={N0,g,t:fmt(p.t),m:fmt(mins),n:fmt(r.n,2),x:xs,N:big(r.N),c:COLD,Nc:big(r.Nc)};
  out.push(S('i.'+ex.id,v)+' '+S('split',v));
  out.push(S('idea'));
  out.push(S(one?'h1':'h',v));
  out.push(S(one?'x1':'x',v)+(r.N>1e12?' '+S('real'):''));
  out.push(S('cold',v)+' '+S('e.'+ex.id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{g:fmt(p.g),t:fmt(p.t),n:fmt(r.n,2)}),tx('t2',{N0:fmt(p.N0),n:fmt(r.n,2),N:big(r.N),x:big(r.x)}),tx('t3.'+ex.id),tx('t4',{t:fmt(p.t),Nc:big(r.Nc),c:COLD})]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, ph=fin?1:clamp((t%9)/6.5,0,1);
  sky(c,W,H0);
  // the setting: home table (milk), kitchen (curd), school lunch box (leftover), sports field (wound)
  const bg={milk:'#d7ccc8',curd:'#ffe0b2',leftover:'#c5cae9',wound:'#a5d6a7'}[id];
  c.fillStyle=bg; rr(c,10,60,450,470,14); c.fill();
  if(id==='milk'){ c.fillStyle='#8d6e63'; c.fillRect(10,140,450,14); c.fillStyle='#fafafa'; c.beginPath(); c.moveTo(40,70); c.lineTo(80,70); c.lineTo(76,138); c.lineTo(44,138); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke(); }
  else if(id==='curd'){ c.fillStyle='#a1887f'; c.beginPath(); c.ellipse(64,120,42,14,0,0,7); c.fill(); c.fillStyle='#fffde7'; c.beginPath(); c.ellipse(64,104,40,10,0,0,7); c.fill(); c.fillStyle='#a1887f'; c.fillRect(24,104,80,16); }
  else if(id==='leftover'){ c.fillStyle='#42a5f5'; rr(c,24,80,90,56,8); c.fill(); c.fillStyle='#fff8e1'; rr(c,32,88,74,40,6); c.fill(); c.fillStyle='#ffb300'; c.fillRect(54,100,12,10); }
  else { c.fillStyle='#ffccbc'; c.beginPath(); c.ellipse(70,108,44,30,0,0,7); c.fill(); c.fillStyle='#ffe082'; rr(c,48,98,44,20,5); c.fill(); c.fillStyle='#e57373'; c.fillRect(66,104,12,8); }
  // microscope view: rods split each generation (shown up to 2⁸ = 256 rods)
  const nShow=r.n*ph, k=Math.min(Math.floor(nShow),8), f=nShow>=8?1:nShow-Math.floor(nShow), cnt=Math.pow(2,k), cx=240, cy=330, R=165;
  c.fillStyle='rgba(255,255,255,0.88)'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.strokeStyle='#546e7a'; c.lineWidth=6; c.stroke();
  const L=clamp(34/Math.sqrt(cnt/2),7,34), col={milk:'#7e57c2',curd:'#43a047',leftover:'#ef6c00',wound:'#c62828'}[id];
  c.save(); c.beginPath(); c.arc(cx,cy,R-4,0,7); c.clip(); c.strokeStyle=col; c.lineCap='round'; c.lineWidth=clamp(L*0.4,3,10);
  for(let i=0;i<cnt;i++){ const rad=Math.sqrt((i+0.5)/cnt)*(R-22), a=i*2.39996, x=cx+Math.cos(a)*rad, y=cy+Math.sin(a)*rad, an=H(i)*3.14, s=nShow<8?1+f*0.8:1;
    const dx=Math.cos(an)*L*s/2, dy=Math.sin(an)*L*s/2;
    if(nShow<8&&f>0.75){ c.beginPath(); c.moveTo(x-dx,y-dy); c.lineTo(x-dx*0.15,y-dy*0.15); c.moveTo(x+dx*0.15,y+dy*0.15); c.lineTo(x+dx,y+dy); c.stroke(); }
    else { c.beginPath(); c.moveTo(x-dx,y-dy); c.lineTo(x+dx,y+dy); c.stroke(); } }
  c.restore(); c.lineCap='butt';
  label(c,tx('c.ex.'+id),300,90,THEME.ink,15);
  label(c,tx('c.gen',{k:Math.floor(nShow),N:big(p.N0*Math.pow(2,nShow))}),cx,515,THEME.ink,15);
  if(r.n>8) label(c,tx('c.more'),cx,cy-R+18,THEME.muted,12);
  // right: readout and the growth line (log scale) at room temperature vs cold
  readout(c,['N = N₀ × 2ⁿ',tx('c.n',{n:fmt(r.n,2)}),tx('c.N',{N:big(r.N)})],490,12);
  const gx=540, gw=390, gt=170, gh=300, gb=gt+gh, l0=Math.floor(Math.log10(p.N0)), l1=Math.max(l0+1,Math.ceil(Math.log10(r.N))), Y=v=>gb-gh*(Math.log10(Math.max(v,1))-l0)/(l1-l0), X=v=>gx+gw*v/p.t;
  c.fillStyle=THEME.panel; rr(c,475,gt-30,475,gh+92,12); c.fill();
  const st=Math.max(1,Math.ceil((l1-l0)/6)); c.font='700 11px '+CF; c.textAlign='right';
  for(let e=l0;e<=l1;e+=st){ const y=Y(Math.pow(10,e)); c.strokeStyle=THEME.grid; c.lineWidth=1; c.beginPath(); c.moveTo(gx,y); c.lineTo(gx+gw,y); c.stroke(); c.fillStyle=THEME.muted; c.fillText('10'+sup(e),gx-6,y+4); }
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.setLineDash([7,5]); c.beginPath(); c.moveTo(X(0),Y(p.N0)); c.lineTo(X(p.t),Y(r.Nc)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.force; c.lineWidth=3.5; c.beginPath(); c.moveTo(X(0),Y(p.N0)); c.lineTo(X(p.t*ph),Y(p.N0*Math.pow(2,r.n*ph))); c.stroke();
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(p.t*ph),Y(p.N0*Math.pow(2,r.n*ph)),7,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt-8); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText('0',gx,gb+15); c.fillText(fmt(p.t),gx+gw,gb+15);
  c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tx('c.time'),gx+gw/2,gb+32,gw);
  label(c,tx('c.room'),gx+gw*0.3,clamp(Y(p.N0*Math.pow(2,r.n*0.55))-22,gt,gb-40),THEME.force,13);
  label(c,tx('c.cold',{c:COLD}),gx+gw*0.72,clamp(Y(r.Nc)+20,gt+30,gb-14),THEME.vel,13);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const g=pick([20,30,40,60]), gf=pick([120,180,360]), a=1000*Math.pow(2,360/g), b=1000*Math.pow(2,360/gf); return [{q:tx('g1q',{g,gf}),steps:[`1000 × 2^(360 ÷ ${g}) = ${fmt(a)}`,`1000 × 2^(360 ÷ ${gf}) = ${fmt(b)}`],ans:tx('g1a',{a:fmt(a),b:fmt(b)})}]; })()); },
_probG1(p,r,ex){
  const cur={from:true,q:tx('q1',{N0:fmt(p.N0),g:fmt(p.g),t:fmt(p.t)}),steps:[`n = ${fmt(p.t)} × 60 ÷ ${fmt(p.g)} = ${fmt(r.n,2)}`,`N = ${fmt(p.N0)} × 2^${fmt(r.n,2)} = ${big(r.N)}`],ans:tx('a1',{N:big(r.N)})};
  const n2=pick([10,50,100,200]), h2=pick([1,2,3]), k2=3*h2, N2=n2*Math.pow(2,k2);
  const q2={q:tx('q2',{N0:n2,h:h2}),steps:[tx('s2a',{h:h2,k:k2}),`N = ${n2} × 2^${k2} = ${n2} × ${fmt(Math.pow(2,k2))} = ${fmt(N2)}`],ans:tx('a1',{N:fmt(N2)})};
  const a3=pick([100,500]), k3=pick([3,4,5,6]), g3=pick([15,20,30]), T3=k3*g3, b3=a3*Math.pow(2,k3);
  const q3={q:tx('q3',{a:a3,b:fmt(b3),T:T3}),steps:[`${fmt(b3)} ÷ ${a3} = ${fmt(Math.pow(2,k3))} = 2^${k3}`,`g = ${T3} ÷ ${k3} = ${g3} ${tx('u.min')}`],ans:tx('a3',{g:g3})};
  const n4=pick([10,100,1000]), h4=pick([5,10]), r4=h4*2, c4=h4/5;
  const q4={q:tx('q4',{N0:n4,h:h4}),steps:[`${tx('s4r')} n = ${h4} × 60 ÷ 30 = ${r4} → N = ${n4} × 2^${r4} = ${big(n4*Math.pow(2,r4))}`,`${tx('s4f')} n = ${h4} × 60 ÷ 300 = ${c4} → N = ${n4} × 2^${c4} = ${fmt(n4*Math.pow(2,c4))}`],
    ans:tx('a4',{R:big(n4*Math.pow(2,r4)),F:fmt(n4*Math.pow(2,c4))})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,14);
  const gen=n=>{ const b=low.slice(Math.max(0,n.at-24),n.at).split(/[,;:]|\d/).pop(); return x.has(b,K.genw); };
  const st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(st(a,K.minw)){ if(gen(n)) setP('g',n.v); else setP('t',n.v/60); n.kind='used'; return; }
    if(st(a,K.hourw)||/^h\b/.test(a)||/^hrs?\b/.test(a)){ if(gen(n)) setP('g',n.v*60); else setP('t',n.v); n.kind='used'; } });
  const rest=nums.filter(n=>!n.kind); if(rest.length){ setP('N0',rest[0].v); rest[0].kind='used'; } },
tests:[
  ["en","milk left on the table: 1000 bacteria, generation time 30 min, after 6 hours","milk",{"N0":1000,"g":30,"t":6}],
  ["en","curd setting in warm milk: 10000 bacteria, generation time 60 min, 8 hours","curd",{"N0":10000,"g":60,"t":8}],
  ["en","leftover cooked rice in a lunch box: 100 bacteria, doubling time 20 min, 4 hours","leftover",{"N0":100,"g":20,"t":4}],
  ["en","germs in a cut on the knee: 10 bacteria, generation time 30 min, after 6 h","wound",{"N0":10,"g":30,"t":6}],
  ["en","bacterial growth: 100 bacteria divide every 20 minutes, how many after 4 hours in leftover food","leftover",{"N0":100,"g":20,"t":4}],
  ["es","sobras de arroz cocido: 100 bacterias, tiempo de generación 20 minutos, 4 horas","leftover",{"N0":100,"g":20,"t":4}],
  ["hi","मेज़ पर रखा दूध: 1000 जीवाणु, पीढ़ी समय 30 मिनट, 6 घंटे बाद","milk",{"N0":1000,"g":30,"t":6}],
  ["te","గాయంలో క్రిములు: 10 బ్యాక్టీరియా, తరం కాలం 30 నిమిషాలు, 6 గంటల తర్వాత","wound",{"N0":10,"g":30,"t":6}],
  ["ta","தயிர் உறைதல்: 10000 பாக்டீரியா, தலைமுறை நேரம் 60 நிமிடம், 8 மணி நேரம்","curd",{"N0":10000,"g":60,"t":8}],
  ["kn","ಉಳಿದ ಆಹಾರ: 100 ಬ್ಯಾಕ್ಟೀರಿಯಾ, ಪೀಳಿಗೆ ಸಮಯ 20 ನಿಮಿಷ, 4 ಗಂಟೆ","leftover",{"N0":100,"g":20,"t":4}]
],
i18n:{
 en:{
  "sw.i.milk":"A glass of milk is left on the table with {N0} bacteria (tiny living cells) in it.","sw.i.curd":"To set curd, a spoon of old curd puts {N0} helpful bacteria (tiny living cells) into warm milk.","sw.i.leftover":"A lunch box is left out with {N0} bacteria (tiny living cells) on the food.","sw.i.wound":"A small cut on the knee lets in {N0} germs (bacteria: tiny living cells).","sw.split":"Each one splits in two every {g} min (minutes).","sw.idea":"A bacterium grows and then splits into 2. So every split time the number <b>doubles</b>: 1 → 2 → 4 → 8 → 16…","sw.h1":"{t} h (hours) = {m} min. {m} ÷ {g} = <b>{n}</b> doubling.","sw.h":"{t} h (hours) = {m} min. {m} ÷ {g} = <b>{n}</b> doublings.","sw.x1":"Doubling once multiplies by {x}: {N0} × {x} = <b>{N} bacteria</b>.","sw.x":"Doubling {n} times multiplies by {x}: {N0} × {x} = <b>{N} bacteria</b>.","sw.real":"(Real bacteria run out of food and space long before this.)","sw.cold":"In the cold (a fridge) each split takes about {c} times longer: only about {Nc}.","sw.e.milk":"That is why milk is boiled and kept in the fridge.","sw.e.curd":"That is why curd sets in a warm kitchen but hardly changes in the fridge.","sw.e.leftover":"So cover leftovers, put them in the fridge soon and heat them well.","sw.e.wound":"Wash a cut with clean water and keep it covered; see a doctor if it gets red, swollen or painful.","sw.try":"Try it: drag the time slider and watch the \"warm\" line climb on the graph while the blue \"cold\" line stays low.",
  "g1t1":"Food preservation slows or stops microbes: a fridge (cold) slows their growth, boiling and pasteurising kill most of them, salt and sugar draw water out of them (pickles, jams), drying removes the water they need, and sealed cans keep them out.","g1q":"Milk starts with 1000 bacteria. At room temperature they double every {g} minutes; in the fridge every {gf} minutes. How many after 6 hours in each place?","g1a":"room: {a}; fridge: {b}",
  "name":"Bacterial Growth",
  "fsub":"N₀ = bacteria at the start, g = generation time (one split), t = time; n = number of generations",
  "idea":"A bacterium grows and splits into two (binary fission). Every generation time the number doubles: 1 → 2 → 4 → 8 … Warmth, food and water make the generation time short; cold makes it long.",
  "p.N0":"bacteria at the start N₀","p.g":"generation time g (min)","u.min":"min","p.t":"time t",
  "ex.milk":"🥛 Milk left on the table","ex.curd":"🥣 Setting curd (yogurt)","ex.leftover":"🍱 Leftover food at room temperature","ex.wound":"🩹 Germs in a small cut",
  "v.n":"generations","v.N":"bacteria now N","v.x":"times more","v.Nc":"if 5 × slower (cold)",
  "c.ex.milk":"milk on the table","c.ex.curd":"curd in a warm kitchen","c.ex.leftover":"lunch box left out","c.ex.wound":"cut on the knee",
  "c.gen":"generation {k}: N = {N}","c.more":"(only 256 drawn)","c.n":"n = t ÷ g = {n}","c.N":"N = {N}",
  "c.time":"time (h) · number on a log scale","c.room":"warm","c.cold":"cold: {c} × slower",
  "t1":"Every {g} min each bacterium splits in two. In {t} h that is n = {n} generations.",
  "t2":"So N = {N0} × 2^{n} = {N}: about {x} times as many as at the start.",
  "t3.milk":"Milk left on the table turns sour as bacteria multiply and make acid. Boiling milk and then keeping it in the fridge slows this down.",
  "t3.curd":"Curd sets because helpful lactic acid bacteria multiply in warm milk. A spoon of old curd gives a big starting number, so it sets in a few hours; in the fridge it hardly changes.",
  "t3.leftover":"Cooked food left out for hours lets bacteria multiply. Food-safety advice: cover leftovers, put them in the fridge soon, and heat them well before eating.",
  "t3.wound":"A small cut can let germs in. Wash it with clean water and keep it covered; see a doctor if it becomes red, swollen or painful.",
  "t4":"Cold slows bacteria a lot. If each generation took {c} times longer, after {t} h there would be only about {Nc}.",
  "q1":"On the board: {N0} bacteria, generation time {g} min. How many bacteria are there after {t} h?",
  "a1":"about {N} bacteria",
  "q2":"{N0} bacteria double every 20 minutes. How many are there after {h} hours?",
  "s2a":"{h} hours = {k} generations",
  "q3":"A culture grows from {a} to {b} bacteria in {T} minutes. What is the generation time?",
  "a3":"g = {g} min",
  "q4":"Milk has {N0} bacteria per mL. Warm, they double every 30 min; in the fridge, every 300 min. How many per mL after {h} hours in each place?",
  "s4r":"warm:","s4f":"fridge:",
  "a4":"warm: about {R}; fridge: about {F}"
 },
 es:{
  "sw.i.milk":"Un vaso de leche se queda en la mesa con {N0} bacterias (células vivas diminutas) dentro.","sw.i.curd":"Para hacer yogur, una cucharada de yogur viejo pone {N0} bacterias buenas (células vivas diminutas) en leche tibia.","sw.i.leftover":"Una fiambrera se queda fuera con {N0} bacterias (células vivas diminutas) en la comida.","sw.i.wound":"Un pequeño corte en la rodilla deja entrar {N0} gérmenes (bacterias: células vivas diminutas).","sw.split":"Cada una se divide en dos cada {g} min (minutos).","sw.idea":"Una bacteria crece y luego se divide en 2. Así que en cada tiempo de división el número se <b>duplica</b>: 1 → 2 → 4 → 8 → 16…","sw.h1":"{t} h (horas) = {m} min. {m} ÷ {g} = <b>{n}</b> duplicación.","sw.h":"{t} h (horas) = {m} min. {m} ÷ {g} = <b>{n}</b> duplicaciones.","sw.x1":"Duplicar una vez multiplica por {x}: {N0} × {x} = <b>{N} bacterias</b>.","sw.x":"Duplicar {n} veces multiplica por {x}: {N0} × {x} = <b>{N} bacterias</b>.","sw.real":"(Las bacterias reales se quedan sin comida y sin espacio mucho antes).","sw.cold":"En el frío (un refrigerador) cada división tarda unas {c} veces más: solo unas {Nc}.","sw.e.milk":"Por eso la leche se hierve y se guarda en el refrigerador.","sw.e.curd":"Por eso el yogur cuaja en una cocina cálida, pero casi no cambia en el refrigerador.","sw.e.leftover":"Así que tapa las sobras, guárdalas pronto en el refrigerador y caliéntalas bien.","sw.e.wound":"Lava el corte con agua limpia y mantenlo tapado; ve al médico si se pone rojo, hinchado o duele.","sw.try":"Pruébalo: arrastra el control de tiempo y mira cómo sube en la gráfica la línea \"cálido\" mientras la línea azul \"frío\" se queda abajo.",
  "g1t1":"La conservación de alimentos frena o detiene a los microbios: el refrigerador (frío) frena su crecimiento, hervir y pasteurizar matan a la mayoría, la sal y el azúcar les quitan agua (encurtidos, mermeladas), el secado quita el agua que necesitan y las latas cerradas los mantienen fuera.","g1q":"Una leche empieza con 1000 bacterias. A temperatura ambiente se duplican cada {g} minutos; en el refrigerador, cada {gf} minutos. ¿Cuántas hay tras 6 horas en cada lugar?","g1a":"ambiente: {a}; refrigerador: {b}",
  "name":"Crecimiento bacteriano",
  "fsub":"N₀ = bacterias al inicio, g = tiempo de generación (una división), t = tiempo; n = número de generaciones",
  "idea":"Una bacteria crece y se divide en dos (fisión binaria). En cada tiempo de generación el número se duplica: 1 → 2 → 4 → 8 … El calor, el alimento y el agua acortan el tiempo de generación; el frío lo alarga.",
  "p.N0":"bacterias al inicio N₀","p.g":"tiempo de generación g (min)","u.min":"min","p.t":"tiempo t",
  "ex.milk":"🥛 Leche olvidada en la mesa","ex.curd":"🥣 Cuajar yogur","ex.leftover":"🍱 Sobras a temperatura ambiente","ex.wound":"🩹 Gérmenes en un corte",
  "v.n":"generaciones","v.N":"bacterias ahora N","v.x":"veces más","v.Nc":"si fuera 5 × más lento (frío)",
  "c.ex.milk":"leche en la mesa","c.ex.curd":"yogur en cocina cálida","c.ex.leftover":"fiambrera fuera","c.ex.wound":"corte en la rodilla",
  "c.gen":"generación {k}: N = {N}","c.more":"(solo se dibujan 256)","c.n":"n = t ÷ g = {n}","c.N":"N = {N}",
  "c.time":"tiempo (h) · número en escala logarítmica","c.room":"cálido","c.cold":"frío: {c} × más lento",
  "t1":"Cada {g} min cada bacteria se divide en dos. En {t} h son n = {n} generaciones.",
  "t2":"Así que N = {N0} × 2^{n} = {N}: unas {x} veces más que al principio.",
  "t3.milk":"La leche olvidada en la mesa se agria porque las bacterias se multiplican y producen ácido. Hervir la leche y guardarla en la nevera lo frena.",
  "t3.curd":"El yogur cuaja porque bacterias lácticas útiles se multiplican en la leche tibia. Una cucharada de yogur da un número inicial grande, así que cuaja en pocas horas; en la nevera casi no cambia.",
  "t3.leftover":"La comida cocinada que pasa horas fuera deja que las bacterias se multipliquen. Consejo de seguridad alimentaria: tapa las sobras, guárdalas pronto en la nevera y caliéntalas bien antes de comer.",
  "t3.wound":"Un corte pequeño puede dejar entrar gérmenes. Lávalo con agua limpia y mantenlo cubierto; ve al médico si se pone rojo, hinchado o duele.",
  "t4":"El frío frena mucho a las bacterias. Si cada generación tardara {c} veces más, tras {t} h habría solo unas {Nc}.",
  "q1":"En la pizarra: {N0} bacterias, tiempo de generación {g} min. ¿Cuántas bacterias hay después de {t} h?",
  "a1":"unas {N} bacterias",
  "q2":"{N0} bacterias se duplican cada 20 minutos. ¿Cuántas hay después de {h} horas?",
  "s2a":"{h} horas = {k} generaciones",
  "q3":"Un cultivo pasa de {a} a {b} bacterias en {T} minutos. ¿Cuál es el tiempo de generación?",
  "a3":"g = {g} minutos",
  "q4":"La leche tiene {N0} bacterias por mL. Con calor se duplican cada 30 min; en la nevera, cada 300 min. ¿Cuántas habrá por mL tras {h} horas en cada sitio?",
  "s4r":"con calor:","s4f":"nevera:",
  "a4":"con calor: unas {R}; nevera: unas {F}"
 },
 hi:{
  "sw.i.milk":"मेज़ पर दूध का एक गिलास छूट गया है, जिसमें {N0} जीवाणु (नन्ही जीवित कोशिकाएँ) हैं।","sw.i.curd":"दही जमाने के लिए पुराने दही का एक चम्मच गुनगुने दूध में {N0} लाभदायक जीवाणु (नन्ही जीवित कोशिकाएँ) डालता है।","sw.i.leftover":"एक टिफ़िन बाहर छूट गया है, जिसके खाने पर {N0} जीवाणु (नन्ही जीवित कोशिकाएँ) हैं।","sw.i.wound":"घुटने पर एक छोटे घाव से {N0} कीटाणु (जीवाणु: नन्ही जीवित कोशिकाएँ) अंदर आ जाते हैं।","sw.split":"हर जीवाणु हर {g} min (मिनट) में दो में बँट जाता है।","sw.idea":"एक जीवाणु बढ़ता है और फिर 2 में बँट जाता है। इसलिए हर बँटवारे के समय पर संख्या <b>दोगुनी</b> होती है: 1 → 2 → 4 → 8 → 16…","sw.h1":"{t} h (घंटे) = {m} min। {m} ÷ {g} = <b>{n}</b> बार दोगुना।","sw.h":"{t} h (घंटे) = {m} min। {m} ÷ {g} = <b>{n}</b> बार दोगुना।","sw.x1":"एक बार दोगुना होने से संख्या {x} से गुणा होती है: {N0} × {x} = <b>{N} जीवाणु</b>।","sw.x":"{n} बार दोगुना होने से संख्या {x} से गुणा होती है: {N0} × {x} = <b>{N} जीवाणु</b>।","sw.real":"(असली जीवाणुओं का भोजन और जगह इससे बहुत पहले खत्म हो जाती है।)","sw.cold":"ठंड में (फ्रिज में) हर बँटवारे में लगभग {c} गुना ज़्यादा समय लगता है: केवल लगभग {Nc}।","sw.e.milk":"इसीलिए दूध को उबालकर फ्रिज में रखा जाता है।","sw.e.curd":"इसीलिए दही गर्म रसोई में जम जाता है, पर फ्रिज में मुश्किल से बदलता है।","sw.e.leftover":"इसलिए बचा खाना ढककर जल्दी फ्रिज में रखिए और अच्छी तरह गर्म करके खाइए।","sw.e.wound":"घाव को साफ़ पानी से धोइए और ढककर रखिए; अगर वह लाल हो, सूजे या दर्द करे तो डॉक्टर को दिखाइए।","sw.try":"करके देखिए: समय का स्लाइडर खिसकाइए और ग्राफ़ पर \"गर्म\" रेखा को ऊपर चढ़ते देखिए, जबकि नीली \"ठंड\" रेखा नीचे ही रहती है।",
  "g1t1":"भोजन परिरक्षण सूक्ष्मजीवों को धीमा या बंद करता है: फ्रिज (ठंडक) उनकी वृद्धि धीमी करता है, उबालना और पाश्चुरीकरण अधिकतर को मारते हैं, नमक और चीनी उनका पानी खींच लेते हैं (अचार, जैम), सुखाने से उनका ज़रूरी पानी हटता है, और बंद डिब्बे उन्हें बाहर रखते हैं।","g1q":"दूध में शुरू में 1000 जीवाणु हैं। कमरे के ताप पर वे हर {g} मिनट में, फ्रिज में हर {gf} मिनट में दोगुने होते हैं। 6 घंटे बाद दोनों जगह कितने होंगे?","g1a":"कमरे में: {a}; फ्रिज में: {b}",
  "name":"जीवाणुओं की वृद्धि",
  "fsub":"N₀ = शुरू में जीवाणु, g = पीढ़ी समय (एक विभाजन), t = समय; n = पीढ़ियों की संख्या",
  "idea":"एक जीवाणु बढ़कर दो में बँट जाता है (द्विविभाजन)। हर पीढ़ी समय में संख्या दोगुनी होती है: 1 → 2 → 4 → 8 … गर्मी, भोजन और पानी से पीढ़ी समय छोटा होता है; ठंड से लंबा।",
  "p.N0":"शुरू में जीवाणु N₀","p.g":"पीढ़ी समय g (मिनट)","u.min":"मिनट","p.t":"समय t",
  "ex.milk":"🥛 मेज़ पर छूटा दूध","ex.curd":"🥣 दही जमाना","ex.leftover":"🍱 कमरे के तापमान पर बचा खाना","ex.wound":"🩹 छोटे घाव में कीटाणु",
  "v.n":"पीढ़ियाँ","v.N":"अभी जीवाणु N","v.x":"गुना अधिक","v.Nc":"5 गुना धीमा हो तो (ठंड)",
  "c.ex.milk":"मेज़ पर दूध","c.ex.curd":"गर्म रसोई में दही","c.ex.leftover":"बाहर छूटा टिफ़िन","c.ex.wound":"घुटने पर घाव",
  "c.gen":"पीढ़ी {k}: N = {N}","c.more":"(केवल 256 दिखाए)","c.n":"n = t ÷ g = {n}","c.N":"N = {N}",
  "c.time":"समय (घंटे) · संख्या लघुगणकीय पैमाने पर","c.room":"गर्म","c.cold":"ठंड: {c} गुना धीमा",
  "t1":"हर {g} मिनट में हर जीवाणु दो में बँटता है। {t} घंटे में n = {n} पीढ़ियाँ होती हैं।",
  "t2":"इसलिए N = {N0} × 2^{n} = {N}: शुरुआत से लगभग {x} गुना।",
  "t3.milk":"मेज़ पर छूटा दूध खट्टा हो जाता है क्योंकि जीवाणु बढ़कर अम्ल बनाते हैं। दूध उबालकर फ्रिज में रखने से यह धीमा होता है।",
  "t3.curd":"दही इसलिए जमता है कि उपयोगी लैक्टिक अम्ल जीवाणु गुनगुने दूध में बढ़ते हैं। एक चम्मच पुराना दही बड़ी शुरुआती संख्या देता है, इसलिए कुछ घंटों में जम जाता है; फ्रिज में लगभग नहीं बदलता।",
  "t3.leftover":"पका खाना घंटों बाहर रहे तो जीवाणु बढ़ते हैं। खाद्य सुरक्षा सलाह: बचा खाना ढककर जल्दी फ्रिज में रखें, और खाने से पहले अच्छी तरह गर्म करें।",
  "t3.wound":"छोटे घाव से कीटाणु अंदर जा सकते हैं। उसे साफ़ पानी से धोकर ढककर रखें; लाल हो, सूजे या दर्द करे तो डॉक्टर को दिखाएँ।",
  "t4":"ठंड जीवाणुओं को बहुत धीमा करती है। अगर हर पीढ़ी {c} गुना अधिक समय ले, तो {t} घंटे बाद केवल लगभग {Nc} होंगे।",
  "q1":"बोर्ड पर: {N0} जीवाणु, पीढ़ी समय {g} मिनट। {t} घंटे बाद कितने जीवाणु होंगे?",
  "a1":"लगभग {N} जीवाणु",
  "q2":"{N0} जीवाणु हर 20 मिनट में दोगुने होते हैं। {h} घंटे बाद कितने होंगे?",
  "s2a":"{h} घंटे = {k} पीढ़ियाँ",
  "q3":"एक संवर्धन {T} मिनट में {a} से {b} जीवाणु हो जाता है। पीढ़ी समय क्या है?",
  "a3":"g = {g} मिनट",
  "q4":"दूध में प्रति mL {N0} जीवाणु हैं। गर्मी में वे हर 30 मिनट में दोगुने होते हैं; फ्रिज में हर 300 मिनट में। {h} घंटे बाद दोनों जगह प्रति mL कितने होंगे?",
  "s4r":"गर्मी में:","s4f":"फ्रिज में:",
  "a4":"गर्मी में: लगभग {R}; फ्रिज में: लगभग {F}"
 },
 te:{
  "sw.i.milk":"బల్లపై ఒక గ్లాసు పాలు వదిలేశారు, అందులో {N0} బ్యాక్టీరియా (చిన్న జీవకణాలు) ఉన్నాయి.","sw.i.curd":"పెరుగు తోడు వేయడానికి, ఒక చెంచా పాత పెరుగు గోరువెచ్చని పాలలోకి {N0} మేలు చేసే బ్యాక్టీరియాను (చిన్న జీవకణాలు) చేరుస్తుంది.","sw.i.leftover":"ఒక టిఫిన్ డబ్బా బయట వదిలేశారు, ఆహారంపై {N0} బ్యాక్టీరియా (చిన్న జీవకణాలు) ఉన్నాయి.","sw.i.wound":"మోకాలిపై చిన్న గాయం ద్వారా {N0} క్రిములు (బ్యాక్టీరియా: చిన్న జీవకణాలు) లోపలికి వస్తాయి.","sw.split":"ప్రతి ఒక్కటీ ప్రతి {g} min (నిమిషాలు) కు ఒకసారి రెండుగా విడిపోతుంది.","sw.idea":"ఒక బ్యాక్టీరియం పెరిగి తర్వాత 2 గా విడిపోతుంది. కాబట్టి ప్రతి విభజన సమయానికి సంఖ్య <b>రెట్టింపు</b> అవుతుంది: 1 → 2 → 4 → 8 → 16…","sw.h1":"{t} h (గంటలు) = {m} min. {m} ÷ {g} = <b>{n}</b> సార్లు రెట్టింపు.","sw.h":"{t} h (గంటలు) = {m} min. {m} ÷ {g} = <b>{n}</b> సార్లు రెట్టింపు.","sw.x1":"ఒకసారి రెట్టింపు అయితే సంఖ్య {x} రెట్లు అవుతుంది: {N0} × {x} = <b>{N} బ్యాక్టీరియా</b>.","sw.x":"{n} సార్లు రెట్టింపు అయితే సంఖ్య {x} రెట్లు అవుతుంది: {N0} × {x} = <b>{N} బ్యాక్టీరియా</b>.","sw.real":"(నిజమైన బ్యాక్టీరియాకు దీనికి చాలా ముందే ఆహారం, చోటు అయిపోతాయి.)","sw.cold":"చలిలో (ఫ్రిజ్‌లో) ప్రతి విభజనకు దాదాపు {c} రెట్లు ఎక్కువ సమయం పడుతుంది: దాదాపు {Nc} మాత్రమే.","sw.e.milk":"అందుకే పాలను మరిగించి ఫ్రిజ్‌లో ఉంచుతారు.","sw.e.curd":"అందుకే వెచ్చని వంటగదిలో పెరుగు తోడుకుంటుంది, కానీ ఫ్రిజ్‌లో దాదాపు మారదు.","sw.e.leftover":"కాబట్టి మిగిలిన ఆహారాన్ని మూతపెట్టి, త్వరగా ఫ్రిజ్‌లో పెట్టి, బాగా వేడి చేసి తినండి.","sw.e.wound":"గాయాన్ని శుభ్రమైన నీటితో కడిగి కప్పి ఉంచండి; ఎర్రగా మారినా, వాచినా, నొప్పిగా ఉన్నా వైద్యుడిని కలవండి.","sw.try":"ప్రయత్నించండి: సమయం స్లైడర్‌ను లాగి, గ్రాఫ్‌లో \"వెచ్చగా\" గీత పైకి ఎక్కడం, నీలి \"చలి\" గీత కిందే ఉండడం చూడండి.",
  "g1t1":"ఆహార నిల్వ సూక్ష్మజీవులను నెమ్మదింపజేస్తుంది లేదా ఆపుతుంది: ఫ్రిజ్ (చల్లదనం) వాటి పెరుగుదలను తగ్గిస్తుంది, మరిగించడం, పాశ్చరైజేషన్ చాలావాటిని చంపుతాయి, ఉప్పు, చక్కెర వాటి నీటిని లాగుతాయి (ఊరగాయలు, జామ్‌లు), ఎండబెట్టడం అవసరమైన నీటిని తొలగిస్తుంది, మూసిన డబ్బాలు వాటిని బయటే ఉంచుతాయి.","g1q":"పాలలో మొదట 1000 బ్యాక్టీరియాలు ఉన్నాయి. గది ఉష్ణోగ్రతలో అవి ప్రతి {g} నిమిషాలకు, ఫ్రిజ్‌లో ప్రతి {gf} నిమిషాలకు రెట్టింపవుతాయి. 6 గంటల తర్వాత రెండు చోట్ల ఎన్ని?","g1a":"గదిలో: {a}; ఫ్రిజ్‌లో: {b}",
  "name":"బ్యాక్టీరియా పెరుగుదల",
  "fsub":"N₀ = మొదట బ్యాక్టీరియా, g = తరం కాలం (ఒక విభజన), t = కాలం; n = తరాల సంఖ్య",
  "idea":"ఒక బ్యాక్టీరియం పెరిగి రెండుగా విడిపోతుంది (ద్విధావిచ్ఛిత్తి). ప్రతి తరం కాలంలో సంఖ్య రెట్టింపవుతుంది: 1 → 2 → 4 → 8 … వెచ్చదనం, ఆహారం, నీరు తరం కాలాన్ని తగ్గిస్తాయి; చలి పెంచుతుంది.",
  "p.N0":"మొదట బ్యాక్టీరియా N₀","p.g":"తరం కాలం g (నిమిషాలు)","u.min":"నిమిషాలు","p.t":"కాలం t",
  "ex.milk":"🥛 బల్లపై వదిలిన పాలు","ex.curd":"🥣 పెరుగు తోడు పెట్టడం","ex.leftover":"🍱 గది ఉష్ణోగ్రతలో మిగిలిన ఆహారం","ex.wound":"🩹 చిన్న గాయంలో క్రిములు",
  "v.n":"తరాలు","v.N":"ఇప్పటి బ్యాక్టీరియా N","v.x":"రెట్లు ఎక్కువ","v.Nc":"5 రెట్లు నెమ్మదైతే (చలి)",
  "c.ex.milk":"బల్లపై పాలు","c.ex.curd":"వెచ్చని వంటింట్లో పెరుగు","c.ex.leftover":"బయట వదిలిన టిఫిన్","c.ex.wound":"మోకాలిపై గాయం",
  "c.gen":"తరం {k}: N = {N}","c.more":"(256 మాత్రమే చూపాం)","c.n":"n = t ÷ g = {n}","c.N":"N = {N}",
  "c.time":"కాలం (గంటలు) · సంఖ్య సంవర్గమాన స్కేలుపై","c.room":"వెచ్చగా","c.cold":"చలి: {c} రెట్లు నెమ్మది",
  "t1":"ప్రతి {g} నిమిషాలకు ప్రతి బ్యాక్టీరియం రెండుగా విడిపోతుంది. {t} గంటల్లో n = {n} తరాలు.",
  "t2":"కాబట్టి N = {N0} × 2^{n} = {N}: మొదటికంటే సుమారు {x} రెట్లు.",
  "t3.milk":"బల్లపై వదిలిన పాలు పుల్లబడతాయి, ఎందుకంటే బ్యాక్టీరియా పెరిగి ఆమ్లం తయారు చేస్తాయి. పాలను కాచి ఫ్రిజ్‌లో ఉంచితే ఇది నెమ్మదిస్తుంది.",
  "t3.curd":"ఉపయోగకరమైన లాక్టిక్ ఆమ్ల బ్యాక్టీరియా గోరువెచ్చని పాలలో పెరగడం వల్ల పెరుగు తోడుకుంటుంది. ఒక చెంచా పాత పెరుగు పెద్ద ప్రారంభ సంఖ్య ఇస్తుంది, కాబట్టి కొన్ని గంటల్లో తోడుకుంటుంది; ఫ్రిజ్‌లో దాదాపు మారదు.",
  "t3.leftover":"వండిన ఆహారం గంటల తరబడి బయట ఉంటే బ్యాక్టీరియా పెరుగుతాయి. ఆహార భద్రత సలహా: మిగిలిన ఆహారాన్ని మూసి త్వరగా ఫ్రిజ్‌లో పెట్టండి, తినే ముందు బాగా వేడి చేయండి.",
  "t3.wound":"చిన్న గాయం ద్వారా క్రిములు లోపలికి వెళ్ళవచ్చు. దాన్ని శుభ్రమైన నీటితో కడిగి కప్పి ఉంచండి; ఎర్రబడినా, వాచినా, నొప్పిగా ఉన్నా వైద్యుడిని కలవండి.",
  "t4":"చలి బ్యాక్టీరియాను చాలా నెమ్మదిస్తుంది. ప్రతి తరానికి {c} రెట్లు ఎక్కువ సమయం పడితే, {t} గంటల తర్వాత సుమారు {Nc} మాత్రమే ఉంటాయి.",
  "q1":"బోర్డుపై: {N0} బ్యాక్టీరియా, తరం కాలం {g} నిమిషాలు. {t} గంటల తర్వాత ఎన్ని బ్యాక్టీరియా ఉంటాయి?",
  "a1":"సుమారు {N} బ్యాక్టీరియా",
  "q2":"{N0} బ్యాక్టీరియా ప్రతి 20 నిమిషాలకు రెట్టింపవుతాయి. {h} గంటల తర్వాత ఎన్ని ఉంటాయి?",
  "s2a":"{h} గంటలు = {k} తరాలు",
  "q3":"ఒక సంవర్ధనం {T} నిమిషాల్లో {a} నుండి {b} బ్యాక్టీరియాకు పెరుగుతుంది. తరం కాలం ఎంత?",
  "a3":"g = {g} నిమిషాలు",
  "q4":"పాలలో ప్రతి mL కి {N0} బ్యాక్టీరియా ఉన్నాయి. వెచ్చగా ఉంటే అవి ప్రతి 30 నిమిషాలకు, ఫ్రిజ్‌లో ప్రతి 300 నిమిషాలకు రెట్టింపవుతాయి. {h} గంటల తర్వాత రెండు చోట్లా ప్రతి mL కి ఎన్ని?",
  "s4r":"వెచ్చగా:","s4f":"ఫ్రిజ్‌లో:",
  "a4":"వెచ్చగా: సుమారు {R}; ఫ్రిజ్‌లో: సుమారు {F}"
 },
 ta:{
  "sw.i.milk":"மேசையில் ஒரு குவளைப் பால் விடப்பட்டுள்ளது; அதில் {N0} பாக்டீரியா (சிறிய உயிருள்ள செல்கள்) உள்ளன.","sw.i.curd":"தயிர் உறைய வைக்க, ஒரு கரண்டி பழைய தயிர் வெதுவெதுப்பான பாலில் {N0} நன்மை செய்யும் பாக்டீரியாவை (சிறிய உயிருள்ள செல்கள்) சேர்க்கிறது.","sw.i.leftover":"ஒரு உணவுப் பெட்டி வெளியே விடப்பட்டுள்ளது; உணவின் மேல் {N0} பாக்டீரியா (சிறிய உயிருள்ள செல்கள்) உள்ளன.","sw.i.wound":"முழங்காலில் உள்ள சிறு காயம் வழியாக {N0} கிருமிகள் (பாக்டீரியா: சிறிய உயிருள்ள செல்கள்) உள்ளே நுழைகின்றன.","sw.split":"ஒவ்வொன்றும் {g} min (நிமிடம்) நேரத்துக்கு ஒருமுறை இரண்டாகப் பிளக்கிறது.","sw.idea":"ஒரு பாக்டீரியம் வளர்ந்து பிறகு 2 ஆகப் பிளக்கிறது. எனவே ஒவ்வொரு பிளவு நேரத்திலும் எண்ணிக்கை <b>இரட்டிப்பாகிறது</b>: 1 → 2 → 4 → 8 → 16…","sw.h1":"{t} h (மணி) = {m} min. {m} ÷ {g} = <b>{n}</b> முறை இரட்டிப்பு.","sw.h":"{t} h (மணி) = {m} min. {m} ÷ {g} = <b>{n}</b> முறை இரட்டிப்பு.","sw.x1":"ஒருமுறை இரட்டிப்பானால் எண்ணிக்கை {x} மடங்கு ஆகிறது: {N0} × {x} = <b>{N} பாக்டீரியா</b>.","sw.x":"{n} முறை இரட்டிப்பானால் எண்ணிக்கை {x} மடங்கு ஆகிறது: {N0} × {x} = <b>{N} பாக்டீரியா</b>.","sw.real":"(உண்மையான பாக்டீரியாவுக்கு இதற்கு வெகு முன்பே உணவும் இடமும் தீர்ந்துவிடும்.)","sw.cold":"குளிரில் (குளிர்சாதனப் பெட்டியில்) ஒவ்வொரு பிளவுக்கும் சுமார் {c} மடங்கு அதிக நேரம் ஆகிறது: சுமார் {Nc} மட்டுமே.","sw.e.milk":"அதனால்தான் பாலைக் காய்ச்சிக் குளிர்சாதனப் பெட்டியில் வைக்கிறோம்.","sw.e.curd":"அதனால்தான் சூடான சமையலறையில் தயிர் உறைகிறது, ஆனால் குளிர்சாதனப் பெட்டியில் அரிதாகவே மாறுகிறது.","sw.e.leftover":"எனவே மீந்த உணவை மூடி, விரைவில் குளிர்சாதனப் பெட்டியில் வைத்து, நன்றாகச் சூடாக்குங்கள்.","sw.e.wound":"காயத்தைச் சுத்தமான நீரால் கழுவி மூடி வையுங்கள்; சிவந்தாலோ, வீங்கினாலோ, வலித்தாலோ மருத்துவரைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: நேர நகர்த்தியை இழுத்து, வரைபடத்தில் \"சூடாக\" கோடு ஏறுவதையும் நீல \"குளிர்\" கோடு கீழேயே இருப்பதையும் பாருங்கள்.",
  "g1t1":"உணவுப் பாதுகாப்பு நுண்ணுயிரிகளை மெதுவாக்குகிறது அல்லது நிறுத்துகிறது: குளிர்சாதனப் பெட்டி வளர்ச்சியைக் குறைக்கிறது, கொதிக்கவைத்தலும் பாஸ்சுரைசேஷனும் பெரும்பாலானவற்றைக் கொல்கின்றன, உப்பும் சர்க்கரையும் அவற்றின் நீரை உறிஞ்சுகின்றன (ஊறுகாய், ஜாம்), உலர்த்துதல் தேவையான நீரை நீக்குகிறது, மூடிய டப்பாக்கள் அவற்றை உள்ளே விடுவதில்லை.","g1q":"பாலில் தொடக்கத்தில் 1000 பாக்டீரியாக்கள். அறை வெப்பநிலையில் {g} நிமிடத்துக்கு ஒருமுறை, குளிர்சாதனப் பெட்டியில் {gf} நிமிடத்துக்கு ஒருமுறை இருமடங்காகின்றன. 6 மணிநேரத்துக்குப் பின் இரண்டு இடங்களிலும் எத்தனை?","g1a":"அறையில்: {a}; குளிர்சாதனப் பெட்டியில்: {b}",
  "name":"பாக்டீரியா வளர்ச்சி",
  "fsub":"N₀ = தொடக்கத்தில் பாக்டீரியா, g = தலைமுறை நேரம் (ஒரு பிளவு), t = நேரம்; n = தலைமுறைகளின் எண்ணிக்கை",
  "idea":"ஒரு பாக்டீரியம் வளர்ந்து இரண்டாகப் பிரிகிறது (இருசமப் பிளவு). ஒவ்வொரு தலைமுறை நேரத்திலும் எண்ணிக்கை இரட்டிப்பாகிறது: 1 → 2 → 4 → 8 … வெப்பம், உணவு, நீர் தலைமுறை நேரத்தைக் குறைக்கின்றன; குளிர் அதை நீட்டிக்கிறது.",
  "p.N0":"தொடக்கப் பாக்டீரியா N₀","p.g":"தலைமுறை நேரம் g (நிமிடம்)","u.min":"நிமிடம்","p.t":"நேரம் t",
  "ex.milk":"🥛 மேசையில் விட்ட பால்","ex.curd":"🥣 தயிர் உறைய வைத்தல்","ex.leftover":"🍱 அறை வெப்பநிலையில் மீந்த உணவு","ex.wound":"🩹 சிறு காயத்தில் கிருமிகள்",
  "v.n":"தலைமுறைகள்","v.N":"இப்போதைய பாக்டீரியா N","v.x":"மடங்கு அதிகம்","v.Nc":"5 மடங்கு மெதுவானால் (குளிர்)",
  "c.ex.milk":"மேசையில் பால்","c.ex.curd":"சூடான சமையலறையில் தயிர்","c.ex.leftover":"வெளியே விட்ட டிபன்","c.ex.wound":"முழங்கால் காயம்",
  "c.gen":"தலைமுறை {k}: N = {N}","c.more":"(256 மட்டுமே வரைந்துள்ளோம்)","c.n":"n = t ÷ g = {n}","c.N":"N = {N}",
  "c.time":"நேரம் (மணி) · எண்ணிக்கை மடக்கை அளவுகோலில்","c.room":"சூடாக","c.cold":"குளிர்: {c} மடங்கு மெதுவாக",
  "t1":"ஒவ்வொரு {g} நிமிடமும் ஒவ்வொரு பாக்டீரியமும் இரண்டாகப் பிரிகிறது. {t} மணி நேரத்தில் n = {n} தலைமுறைகள்.",
  "t2":"எனவே N = {N0} × 2^{n} = {N}: தொடக்கத்தை விடச் சுமார் {x} மடங்கு.",
  "t3.milk":"மேசையில் விட்ட பால் புளிக்கிறது, ஏனெனில் பாக்டீரியா பெருகி அமிலம் உருவாக்குகின்றன. பாலைக் காய்ச்சிக் குளிர்சாதனப் பெட்டியில் வைத்தால் இது மெதுவாகிறது.",
  "t3.curd":"பயனுள்ள லாக்டிக் அமில பாக்டீரியா வெதுவெதுப்பான பாலில் பெருகுவதால் தயிர் உறைகிறது. ஒரு கரண்டி பழைய தயிர் பெரிய தொடக்க எண்ணிக்கையைத் தருகிறது, எனவே சில மணி நேரத்தில் உறைகிறது; குளிர்சாதனப் பெட்டியில் அரிதாகவே மாறுகிறது.",
  "t3.leftover":"சமைத்த உணவு மணிக்கணக்கில் வெளியே இருந்தால் பாக்டீரியா பெருகுகின்றன. உணவுப் பாதுகாப்பு அறிவுரை: மீந்த உணவை மூடி விரைவில் குளிர்சாதனப் பெட்டியில் வையுங்கள், உண்ணும் முன் நன்கு சூடாக்குங்கள்.",
  "t3.wound":"சிறு காயம் வழியே கிருமிகள் உள்ளே செல்லலாம். அதைச் சுத்தமான நீரில் கழுவி மூடி வையுங்கள்; சிவந்தாலோ, வீங்கினாலோ, வலித்தாலோ மருத்துவரைப் பாருங்கள்.",
  "t4":"குளிர் பாக்டீரியாவை மிகவும் மெதுவாக்குகிறது. ஒவ்வொரு தலைமுறைக்கும் {c} மடங்கு அதிக நேரம் ஆனால், {t} மணி நேரத்துக்குப் பின் சுமார் {Nc} மட்டுமே இருக்கும்.",
  "q1":"பலகையில்: {N0} பாக்டீரியா, தலைமுறை நேரம் {g} நிமிடம். {t} மணி நேரத்துக்குப் பின் எத்தனை பாக்டீரியா இருக்கும்?",
  "a1":"சுமார் {N} பாக்டீரியா",
  "q2":"{N0} பாக்டீரியா ஒவ்வொரு 20 நிமிடமும் இரட்டிப்பாகின்றன. {h} மணி நேரத்துக்குப் பின் எத்தனை இருக்கும்?",
  "s2a":"{h} மணி நேரம் = {k} தலைமுறைகள்",
  "q3":"ஒரு வளர்ப்பு {T} நிமிடத்தில் {a} இலிருந்து {b} பாக்டீரியா ஆகிறது. தலைமுறை நேரம் என்ன?",
  "a3":"g = {g} நிமிடம்",
  "q4":"பாலில் ஒரு mL க்கு {N0} பாக்டீரியா உள்ளன. சூடாக இருந்தால் அவை ஒவ்வொரு 30 நிமிடமும், குளிர்சாதனப் பெட்டியில் ஒவ்வொரு 300 நிமிடமும் இரட்டிப்பாகின்றன. {h} மணி நேரத்துக்குப் பின் இரு இடங்களிலும் ஒரு mL க்கு எத்தனை?",
  "s4r":"சூடாக:","s4f":"குளிர்சாதனப் பெட்டியில்:",
  "a4":"சூடாக: சுமார் {R}; குளிர்சாதனப் பெட்டியில்: சுமார் {F}"
 },
 kn:{
  "sw.i.milk":"ಮೇಜಿನ ಮೇಲೆ ಒಂದು ಲೋಟ ಹಾಲು ಬಿಡಲಾಗಿದೆ; ಅದರಲ್ಲಿ {N0} ಬ್ಯಾಕ್ಟೀರಿಯಾ (ಪುಟ್ಟ ಜೀವಂತ ಕೋಶಗಳು) ಇವೆ.","sw.i.curd":"ಮೊಸರು ಹೆಪ್ಪು ಹಾಕಲು, ಒಂದು ಚಮಚ ಹಳೆಯ ಮೊಸರು ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿಗೆ {N0} ಉಪಯುಕ್ತ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು (ಪುಟ್ಟ ಜೀವಂತ ಕೋಶಗಳು) ಸೇರಿಸುತ್ತದೆ.","sw.i.leftover":"ಒಂದು ಊಟದ ಡಬ್ಬಿಯನ್ನು ಹೊರಗೆ ಬಿಡಲಾಗಿದೆ; ಆಹಾರದ ಮೇಲೆ {N0} ಬ್ಯಾಕ್ಟೀರಿಯಾ (ಪುಟ್ಟ ಜೀವಂತ ಕೋಶಗಳು) ಇವೆ.","sw.i.wound":"ಮೊಣಕಾಲಿನ ಮೇಲಿನ ಸಣ್ಣ ಗಾಯದ ಮೂಲಕ {N0} ರೋಗಾಣುಗಳು (ಬ್ಯಾಕ್ಟೀರಿಯಾ: ಪುಟ್ಟ ಜೀವಂತ ಕೋಶಗಳು) ಒಳಗೆ ಬರುತ್ತವೆ.","sw.split":"ಪ್ರತಿಯೊಂದೂ {g} min (ನಿಮಿಷ) ಕಾಲಕ್ಕೆ ಒಮ್ಮೆ ಎರಡಾಗಿ ಒಡೆಯುತ್ತದೆ.","sw.idea":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಬೆಳೆದು ನಂತರ 2 ಆಗಿ ಒಡೆಯುತ್ತದೆ. ಆದ್ದರಿಂದ ಪ್ರತಿ ವಿಭಜನೆಯ ಸಮಯದಲ್ಲಿ ಸಂಖ್ಯೆ <b>ದ್ವಿಗುಣ</b>ವಾಗುತ್ತದೆ: 1 → 2 → 4 → 8 → 16…","sw.h1":"{t} h (ಗಂಟೆ) = {m} min. {m} ÷ {g} = <b>{n}</b> ಬಾರಿ ದ್ವಿಗುಣ.","sw.h":"{t} h (ಗಂಟೆ) = {m} min. {m} ÷ {g} = <b>{n}</b> ಬಾರಿ ದ್ವಿಗುಣ.","sw.x1":"ಒಮ್ಮೆ ದ್ವಿಗುಣವಾದರೆ ಸಂಖ್ಯೆ {x} ಪಟ್ಟು ಆಗುತ್ತದೆ: {N0} × {x} = <b>{N} ಬ್ಯಾಕ್ಟೀರಿಯಾ</b>.","sw.x":"{n} ಬಾರಿ ದ್ವಿಗುಣವಾದರೆ ಸಂಖ್ಯೆ {x} ಪಟ್ಟು ಆಗುತ್ತದೆ: {N0} × {x} = <b>{N} ಬ್ಯಾಕ್ಟೀರಿಯಾ</b>.","sw.real":"(ನಿಜವಾದ ಬ್ಯಾಕ್ಟೀರಿಯಾಗೆ ಇದಕ್ಕಿಂತ ಬಹಳ ಮೊದಲೇ ಆಹಾರ ಮತ್ತು ಜಾಗ ಮುಗಿಯುತ್ತದೆ.)","sw.cold":"ಚಳಿಯಲ್ಲಿ (ಫ್ರಿಜ್‌ನಲ್ಲಿ) ಪ್ರತಿ ವಿಭಜನೆಗೆ ಸುಮಾರು {c} ಪಟ್ಟು ಹೆಚ್ಚು ಸಮಯ ಬೇಕು: ಸುಮಾರು {Nc} ಮಾತ್ರ.","sw.e.milk":"ಅದಕ್ಕೇ ಹಾಲನ್ನು ಕುದಿಸಿ ಫ್ರಿಜ್‌ನಲ್ಲಿ ಇಡುತ್ತಾರೆ.","sw.e.curd":"ಅದಕ್ಕೇ ಬೆಚ್ಚಗಿನ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಮೊಸರು ಹೆಪ್ಪಾಗುತ್ತದೆ, ಆದರೆ ಫ್ರಿಜ್‌ನಲ್ಲಿ ಅಷ್ಟೇನೂ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.e.leftover":"ಆದ್ದರಿಂದ ಉಳಿದ ಆಹಾರವನ್ನು ಮುಚ್ಚಿ, ಬೇಗ ಫ್ರಿಜ್‌ನಲ್ಲಿಟ್ಟು, ಚೆನ್ನಾಗಿ ಬಿಸಿ ಮಾಡಿ ತಿನ್ನಿ.","sw.e.wound":"ಗಾಯವನ್ನು ಶುದ್ಧ ನೀರಿನಿಂದ ತೊಳೆದು ಮುಚ್ಚಿಡಿ; ಕೆಂಪಾದರೆ, ಊದಿಕೊಂಡರೆ ಅಥವಾ ನೋವಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿರಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸಮಯದ ಸ್ಲೈಡರ್ ಎಳೆದು, ಗ್ರಾಫ್‌ನಲ್ಲಿ \"ಬೆಚ್ಚಗೆ\" ರೇಖೆ ಏರುವುದನ್ನು ಮತ್ತು ನೀಲಿ \"ಚಳಿ\" ರೇಖೆ ಕೆಳಗೇ ಇರುವುದನ್ನು ನೋಡಿ.",
  "g1t1":"ಆಹಾರ ಸಂರಕ್ಷಣೆ ಸೂಕ್ಷ್ಮಜೀವಿಗಳನ್ನು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ ಅಥವಾ ನಿಲ್ಲಿಸುತ್ತದೆ: ಫ್ರಿಜ್ (ಚಳಿ) ಬೆಳವಣಿಗೆ ತಗ್ಗಿಸುತ್ತದೆ, ಕುದಿಸುವುದು ಮತ್ತು ಪಾಶ್ಚರೀಕರಣ ಹೆಚ್ಚಿನವನ್ನು ಕೊಲ್ಲುತ್ತವೆ, ಉಪ್ಪು ಮತ್ತು ಸಕ್ಕರೆ ಅವುಗಳ ನೀರನ್ನು ಹೀರುತ್ತವೆ (ಉಪ್ಪಿನಕಾಯಿ, ಜಾಮ್), ಒಣಗಿಸುವುದು ಬೇಕಾದ ನೀರನ್ನು ತೆಗೆಯುತ್ತದೆ, ಮುಚ್ಚಿದ ಡಬ್ಬಗಳು ಅವನ್ನು ಹೊರಗಿಡುತ್ತವೆ.","g1q":"ಹಾಲಿನಲ್ಲಿ ಆರಂಭದಲ್ಲಿ 1000 ಬ್ಯಾಕ್ಟೀರಿಯಾ ಇವೆ. ಕೊಠಡಿ ತಾಪದಲ್ಲಿ ಪ್ರತಿ {g} ನಿಮಿಷಕ್ಕೆ, ಫ್ರಿಜ್‌ನಲ್ಲಿ ಪ್ರತಿ {gf} ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ. 6 ಗಂಟೆ ನಂತರ ಎರಡೂ ಕಡೆ ಎಷ್ಟು?","g1a":"ಕೊಠಡಿಯಲ್ಲಿ: {a}; ಫ್ರಿಜ್‌ನಲ್ಲಿ: {b}",
  "name":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಬೆಳವಣಿಗೆ",
  "fsub":"N₀ = ಆರಂಭದ ಬ್ಯಾಕ್ಟೀರಿಯಾ, g = ಪೀಳಿಗೆ ಸಮಯ (ಒಂದು ವಿಭಜನೆ), t = ಸಮಯ; n = ಪೀಳಿಗೆಗಳ ಸಂಖ್ಯೆ",
  "idea":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಬೆಳೆದು ಎರಡಾಗಿ ಒಡೆಯುತ್ತದೆ (ದ್ವಿವಿದಳನ). ಪ್ರತಿ ಪೀಳಿಗೆ ಸಮಯದಲ್ಲಿ ಸಂಖ್ಯೆ ದ್ವಿಗುಣವಾಗುತ್ತದೆ: 1 → 2 → 4 → 8 … ಬೆಚ್ಚನೆ, ಆಹಾರ, ನೀರು ಪೀಳಿಗೆ ಸಮಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ; ಚಳಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.",
  "p.N0":"ಆರಂಭದ ಬ್ಯಾಕ್ಟೀರಿಯಾ N₀","p.g":"ಪೀಳಿಗೆ ಸಮಯ g (ನಿಮಿಷ)","u.min":"ನಿಮಿಷ","p.t":"ಸಮಯ t",
  "ex.milk":"🥛 ಮೇಜಿನ ಮೇಲೆ ಬಿಟ್ಟ ಹಾಲು","ex.curd":"🥣 ಮೊಸರು ಹೆಪ್ಪು ಹಾಕುವುದು","ex.leftover":"🍱 ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಉಳಿದ ಆಹಾರ","ex.wound":"🩹 ಸಣ್ಣ ಗಾಯದಲ್ಲಿ ರೋಗಾಣುಗಳು",
  "v.n":"ಪೀಳಿಗೆಗಳು","v.N":"ಈಗಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾ N","v.x":"ಪಟ್ಟು ಹೆಚ್ಚು","v.Nc":"5 ಪಟ್ಟು ನಿಧಾನವಾದರೆ (ಚಳಿ)",
  "c.ex.milk":"ಮೇಜಿನ ಮೇಲೆ ಹಾಲು","c.ex.curd":"ಬೆಚ್ಚಗಿನ ಅಡುಗೆಮನೆಯಲ್ಲಿ ಮೊಸರು","c.ex.leftover":"ಹೊರಗೆ ಬಿಟ್ಟ ಡಬ್ಬಿ","c.ex.wound":"ಮೊಣಕಾಲಿನ ಗಾಯ",
  "c.gen":"ಪೀಳಿಗೆ {k}: N = {N}","c.more":"(256 ಮಾತ್ರ ಚಿತ್ರಿಸಲಾಗಿದೆ)","c.n":"n = t ÷ g = {n}","c.N":"N = {N}",
  "c.time":"ಸಮಯ (ಗಂಟೆ) · ಸಂಖ್ಯೆ ಲಘುಗಣಕ ಮಾಪನದಲ್ಲಿ","c.room":"ಬೆಚ್ಚಗೆ","c.cold":"ಚಳಿ: {c} ಪಟ್ಟು ನಿಧಾನ",
  "t1":"ಪ್ರತಿ {g} ನಿಮಿಷಕ್ಕೆ ಪ್ರತಿ ಬ್ಯಾಕ್ಟೀರಿಯಂ ಎರಡಾಗಿ ಒಡೆಯುತ್ತದೆ. {t} ಗಂಟೆಗಳಲ್ಲಿ n = {n} ಪೀಳಿಗೆಗಳು.",
  "t2":"ಆದ್ದರಿಂದ N = {N0} × 2^{n} = {N}: ಆರಂಭಕ್ಕಿಂತ ಸುಮಾರು {x} ಪಟ್ಟು.",
  "t3.milk":"ಮೇಜಿನ ಮೇಲೆ ಬಿಟ್ಟ ಹಾಲು ಹುಳಿಯಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹೆಚ್ಚಿ ಆಮ್ಲ ತಯಾರಿಸುತ್ತವೆ. ಹಾಲನ್ನು ಕುದಿಸಿ ಫ್ರಿಜ್‌ನಲ್ಲಿ ಇಟ್ಟರೆ ಇದು ನಿಧಾನವಾಗುತ್ತದೆ.",
  "t3.curd":"ಉಪಯುಕ್ತ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿನಲ್ಲಿ ಹೆಚ್ಚುವುದರಿಂದ ಮೊಸರು ಹೆಪ್ಪುಗಟ್ಟುತ್ತದೆ. ಒಂದು ಚಮಚ ಹಳೆಯ ಮೊಸರು ದೊಡ್ಡ ಆರಂಭಿಕ ಸಂಖ್ಯೆ ನೀಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಕೆಲವು ಗಂಟೆಗಳಲ್ಲಿ ಹೆಪ್ಪಾಗುತ್ತದೆ; ಫ್ರಿಜ್‌ನಲ್ಲಿ ಬಹುತೇಕ ಬದಲಾಗದು.",
  "t3.leftover":"ಬೇಯಿಸಿದ ಆಹಾರ ಗಂಟೆಗಟ್ಟಲೆ ಹೊರಗಿದ್ದರೆ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹೆಚ್ಚುತ್ತವೆ. ಆಹಾರ ಸುರಕ್ಷತೆ ಸಲಹೆ: ಉಳಿದ ಆಹಾರವನ್ನು ಮುಚ್ಚಿ ಬೇಗ ಫ್ರಿಜ್‌ನಲ್ಲಿಡಿ, ತಿನ್ನುವ ಮೊದಲು ಚೆನ್ನಾಗಿ ಬಿಸಿಮಾಡಿ.",
  "t3.wound":"ಸಣ್ಣ ಗಾಯದ ಮೂಲಕ ರೋಗಾಣುಗಳು ಒಳಸೇರಬಹುದು. ಅದನ್ನು ಶುದ್ಧ ನೀರಿನಿಂದ ತೊಳೆದು ಮುಚ್ಚಿಡಿ; ಕೆಂಪಾದರೆ, ಊದಿಕೊಂಡರೆ ಅಥವಾ ನೋವಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t4":"ಚಳಿ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ತುಂಬಾ ನಿಧಾನಿಸುತ್ತದೆ. ಪ್ರತಿ ಪೀಳಿಗೆಗೆ {c} ಪಟ್ಟು ಹೆಚ್ಚು ಸಮಯ ಹಿಡಿದರೆ, {t} ಗಂಟೆಗಳ ನಂತರ ಸುಮಾರು {Nc} ಮಾತ್ರ ಇರುತ್ತವೆ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: {N0} ಬ್ಯಾಕ್ಟೀರಿಯಾ, ಪೀಳಿಗೆ ಸಮಯ {g} ನಿಮಿಷ. {t} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಇರುತ್ತವೆ?",
  "a1":"ಸುಮಾರು {N} ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "q2":"{N0} ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ. {h} ಗಂಟೆಗಳ ನಂತರ ಎಷ್ಟು ಇರುತ್ತವೆ?",
  "s2a":"{h} ಗಂಟೆ = {k} ಪೀಳಿಗೆಗಳು",
  "q3":"ಒಂದು ಕೃಷಿ {T} ನಿಮಿಷಗಳಲ್ಲಿ {a} ಇಂದ {b} ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ಬೆಳೆಯುತ್ತದೆ. ಪೀಳಿಗೆ ಸಮಯ ಎಷ್ಟು?",
  "a3":"g = {g} ನಿಮಿಷ",
  "q4":"ಹಾಲಿನಲ್ಲಿ ಪ್ರತಿ mL ಗೆ {N0} ಬ್ಯಾಕ್ಟೀರಿಯಾ ಇವೆ. ಬೆಚ್ಚಗಿದ್ದರೆ ಅವು ಪ್ರತಿ 30 ನಿಮಿಷಕ್ಕೆ, ಫ್ರಿಜ್‌ನಲ್ಲಿ ಪ್ರತಿ 300 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ. {h} ಗಂಟೆಗಳ ನಂತರ ಎರಡೂ ಕಡೆ ಪ್ರತಿ mL ಗೆ ಎಷ್ಟು?",
  "s4r":"ಬೆಚ್ಚಗೆ:","s4f":"ಫ್ರಿಜ್‌ನಲ್ಲಿ:",
  "a4":"ಬೆಚ್ಚಗೆ: ಸುಮಾರು {R}; ಫ್ರಿಜ್‌ನಲ್ಲಿ: ಸುಮಾರು {F}"
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, bac = route-boost words;
// minw / hourw = time words after a number; genw = words just before a time that make it the generation time ("every 20 min")
kw:{
  en:{law:["bacteria","bacterial","binary fission","generation time","doubling time","microbe"],
    ex:{milk:["milk","sour milk"],curd:["curd","yogurt","yoghurt","dahi","curd setting","set curd"],leftover:["leftover","left out","cooked rice","lunch box","lunchbox","cooked food"],wound:["wound","cut on the knee","dirty cut","germs in a cut"]},
    param:{N0:["bacteria"],g:["generation"],t:["time"]},
    bac:["bacterial growth","bacteria grow","bacteria multiply","generation time","doubling time","binary fission","germs multiply"],
    minw:["min"],hourw:["hour","hr"],genw:["every","generation","doubling","double","divide","split"]},
  es:{law:["bacterias","bacteriano","fisión binaria","tiempo de generación","microbio"],
    ex:{milk:["leche","se agria"],curd:["yogur","cuajada","cuajar"],leftover:["sobras","arroz cocido","fiambrera","comida cocinada"],wound:["herida","corte en la rodilla"]},
    param:{N0:["bacterias"],g:["generación"],t:["tiempo"]},
    bac:["crecimiento bacteriano","tiempo de generación","fisión binaria","bacterias se multiplican"],
    minw:["minuto","min"],hourw:["hora"],genw:["cada","generación","duplica"]},
  hi:{law:["जीवाणु","द्विविभाजन","पीढ़ी समय","द्विगुणन समय","कीटाणु"],
    ex:{milk:["दूध","खट्टा"],curd:["दही","जमाना"],leftover:["बचा खाना","बचा हुआ","टिफ़िन","पका खाना"],wound:["घाव"]},
    param:{N0:["जीवाणु"],g:["पीढ़ी समय"]},
    bac:["जीवाणुओं की वृद्धि","जीवाणु वृद्धि","पीढ़ी समय","द्विगुणन समय","द्विविभाजन"],
    minw:["मिनट"],hourw:["घंट"],genw:["हर","पीढ़ी","द्विगुणन"]},
  te:{law:["బ్యాక్టీరియా","ద్విధావిచ్ఛిత్తి","తరం కాలం","క్రిము"],
    ex:{milk:["పాలు","పుల్ల"],curd:["పెరుగు తోడు","తోడు పెట్ట"],leftover:["మిగిలిన ఆహార","టిఫిన్","వండిన"],wound:["గాయ"]},
    param:{N0:["బ్యాక్టీరియా"],g:["తరం కాలం"]},
    bac:["బ్యాక్టీరియా పెరుగుదల","తరం కాలం","ద్విధావిచ్ఛిత్తి"],
    minw:["నిమిష"],hourw:["గంట"],genw:["ప్రతి","తరం"]},
  ta:{law:["பாக்டீரியா","இருசமப் பிளவு","தலைமுறை நேரம்","கிருமி"],
    ex:{milk:["பால்","புளி"],curd:["தயிர்"],leftover:["மீந்த உணவு","மீதமான உணவு","டிபன்","சமைத்த"],wound:["காயம்","காயத்"]},
    param:{N0:["பாக்டீரியா"],g:["தலைமுறை நேரம்"]},
    bac:["பாக்டீரியா வளர்ச்சி","தலைமுறை நேரம்","இருசமப் பிளவு"],
    minw:["நிமிட"],hourw:["மணி"],genw:["ஒவ்வொரு","தலைமுறை"]},
  kn:{law:["ಬ್ಯಾಕ್ಟೀರಿಯಾ","ದ್ವಿವಿದಳನ","ಪೀಳಿಗೆ ಸಮಯ","ರೋಗಾಣು"],
    ex:{milk:["ಹಾಲು","ಹುಳಿ"],curd:["ಮೊಸರು","ಹೆಪ್ಪು"],leftover:["ಉಳಿದ ಆಹಾರ","ಡಬ್ಬಿ","ಬೇಯಿಸಿದ"],wound:["ಗಾಯ"]},
    param:{N0:["ಬ್ಯಾಕ್ಟೀರಿಯಾ"],g:["ಪೀಳಿಗೆ ಸಮಯ"]},
    bac:["ಬ್ಯಾಕ್ಟೀರಿಯಾ ಬೆಳವಣಿಗೆ","ಪೀಳಿಗೆ ಸಮಯ","ದ್ವಿವಿದಳನ"],
    minw:["ನಿಮಿಷ"],hourw:["ಗಂಟೆ"],genw:["ಪ್ರತಿ","ಪೀಳಿಗೆ"]}
}
});
})(window.TB);
