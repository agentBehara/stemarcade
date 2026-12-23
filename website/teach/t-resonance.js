// Standing Waves & Resonance (pipes and strings) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='resonance', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const STR='|—|', OPEN='○—○', CLOSED='●—○';
const sysOf=p=>p.sys===OPEN?'o':p.sys===CLOSED?'c':'s';   // any unknown choice is read as a string fixed at both ends
const N='(\\d+(?:\\.\\d+)?)';
const HZ=new RegExp(N+'\\s*(khz|hz|hertz|hercios?|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)');
const CM=new RegExp(N+'\\s*(cm(?![a-z])|centím\\S*|centim\\S*|सेंटीमीटर|सेमी|సెంటీమీటర్|సెం\\.మీ|சென்டிமீட்டர்|செ\\.மீ|ಸೆಂಟಿಮೀಟರ್|ಸೆಂ\\.ಮೀ)');
const HN=/(\d)\s*(?:st|nd|rd|th|º|ª|వ|ஆம்|ನೇ)?\s*(?:harmonic|armónico|संनादी|हार्मोनिक|అనుస్వర|హార్మోనిక్|சீரிசை|ಅನುಸ್ವರ|ಹಾರ್ಮೋನಿಕ್)|(?:harmonic|armónico|n)\s*(?:n\s*)?=\s*(\d)/;
const ORDW=[[2,/\bsecond harmonic|segundo armónico|first overtone|primer sobretono/],[3,/\bthird harmonic|tercer armónico|second overtone/],[4,/\bfourth harmonic|cuarto armónico/],[5,/\bfifth harmonic|quinto armónico/]];
function decor(c,W,H,ex,t){
  if(ex.id==='flute'){ sky(c,W,H); c.fillStyle='#a5d6a7'; c.fillRect(0,440,W,100); }
  else if(ex.id==='guitar'){ sky(c,W,H,'#2b1d14','#3d2a1c'); c.fillStyle='#5d4037'; c.fillRect(0,440,W,100); }
  else if(ex.id==='bottle'){ sky(c,W,H,'#e3f2fd','#bbdefb'); c.fillStyle='#8d6e63'; c.fillRect(0,440,W,100); }
  else { sky(c,W,H); c.fillStyle='#78909c'; c.fillRect(0,470,W,70); c.fillStyle='#4fc3f7'; c.fillRect(0,500,W,40); c.fillStyle='#90a4ae'; c.fillRect(124,330,26,140); c.fillRect(810,330,26,140); } }
TB.topic({
id:ID, subj:'phy', ord:11.6, short:"f = nv ÷ 2L",
hint:[],
route:[{re:"resonan|standing wave|stationary wave|(?<!simple )harmonics?\\b|overtone|antinode|\\bnodes?\\b|fundamental frequency|closed pipe|open pipe|organ pipe|air column|onda estacionaria|armónicos?(?! simple)|tubo (abierto|cerrado)|columna de aire", kw:'rb', s:14}],
formula:'f = n v ÷ 2L · f = (2n − 1) v ÷ 4L',
params:{ sys:{l:'p.sys',choice:[STR,OPEN,CLOSED]}, L:{l:'p.L',u:'m',min:0.05,max:200,step:0.01,kind:'length'}, v:{l:'p.v',u:'m/s',min:1,max:1000,step:0.1,kind:'speed'}, n:{l:'p.n',u:'',min:1,max:6,step:1} },
examples:[
  {id:'flute',set:{sys:OPEN,L:0.4,v:340,n:1}},
  {id:'guitar',set:{sys:STR,L:0.65,v:429,n:1}},
  {id:'bottle',set:{sys:CLOSED,L:0.2,v:340,n:1}},
  {id:'bridge',set:{sys:STR,L:100,v:200,n:1}}
],
calc(p){ const s=sysOf(p), m=s==='c'?2*p.n-1:p.n, lam=s==='c'?4*p.L/m:2*p.L/p.n, f=p.v/lam, f1=s==='c'?p.v/(4*p.L):p.v/(2*p.L);
  const nodes=s==='s'?p.n+1:p.n, anti=s==='o'?p.n+1:p.n; return {s,m,lam,f,f1,nodes,anti}; },
vals(p,r,ex){ return [[tx('v.sys'),tx('s.'+r.s)],[tx('v.L'),fmt(p.L)+' m'],[tx('v.v'),fmt(p.v)+' m/s'],[tx('v.h'),String(r.m)],['λ',fmt(r.lam)+' m'],[tx('v.f'),fmt(r.f)+' Hz'],[tx('v.f1'),fmt(r.f1)+' Hz'],[tx('v.na'),r.nodes+' / '+r.anti]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v), q=c=>c>1?'N':'1';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const L=fmt(p.L), v=fmt(p.v), lam=fmt(r.lam), f=fmt(r.f), n=p.n;
  const sw=S({s:'swS',o:'swO',c:'swC'}[r.s]), who=S({flute:'wFlute',guitar:'wGuitar',bottle:'wBottle',bridge:'wBridge'}[id]||'wSys');
  const w={who,sw,L,v,lam,f,n,m:r.m,eqc:eq(4*p.L/r.m,lam),eqo:eq(2*p.L/n,lam),eqf:eq(p.v/pr(lam),f),nodes:r.nodes,anti:r.anti,low:S(id==='bridge'?'lowSway':'lowNote'),f1:fmt(r.f1)};
  out.push(S('intro',w));
  out.push(S('idea'));
  out.push(r.s==='c'?S('closed'+q(r.m),w):S('open'+q(n),w));
  out.push(S('freq'+q(r.nodes)+q(r.anti),w));
  if(r.s!=='s'&&Math.abs(p.v-340)>40) out.push(S('gas'));
  if(id!=='bridge'&&r.f<20) out.push(S('low20'));
  if(id!=='bridge'&&r.f>20000) out.push(S('high20k'));
  if((id==='guitar'&&p.L>2)||(id==='flute'&&p.L>3)||(id==='bottle'&&p.L>1)) out.push(S({guitar:'longG',flute:'longF',bottle:'longB'}[id]));
  out.push({flute:S('endFlute'),guitar:S('endGuitar'),bottle:S('endBottle'),bridge:S('endBridge')}[id]||'');
  out.push(S('try'));
  return out.filter(Boolean); },
talk(p,r,ex){ const v={n:p.n,m:r.m,lam:fmt(r.lam),f:fmt(r.f),f1:fmt(r.f1),N:r.nodes,A:r.anti,half:fmt(r.lam/2)};
  return [tx(r.s==='c'?'t1c':'t1',v), tx('t2',v), tx('t3'+r.s), tx('t4.'+ex.id,v), tx('t5',v), tx(r.s==='s'?'t6s':r.s==='c'?'t6c':'t6o')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, s=r.s, x1=150, x2=810, len=x2-x1, cy=250, A=s==='s'?70:46, ph=done?1:Math.cos(t*Math.PI*1.6), ink=THEME.ink;
  decor(c,W,H,ex,done?0:t);
  const k=s==='c'?r.m*Math.PI/2/len:p.n*Math.PI/len;   // shape: string sin(kx); open pipe cos(kx); closed pipe (closed end at x1) sin(kx)
  const shape=x=>s==='o'?Math.cos(k*(x-x1)):Math.sin(k*(x-x1));
  if(s!=='s'){ c.fillStyle=ex.id==='flute'?'rgba(205,170,100,0.55)':ex.id==='bottle'?'rgba(129,199,132,0.35)':'rgba(176,190,197,0.4)'; c.fillRect(x1,cy-70,len,140);
    c.strokeStyle=ex.id==='flute'?'#8d6e63':'#607d8b'; c.lineWidth=6; c.beginPath(); c.moveTo(x1,cy-72); c.lineTo(x2,cy-72); c.moveTo(x1,cy+72); c.lineTo(x2,cy+72); c.stroke();
    if(s==='c'){ c.fillStyle='#455a64'; c.fillRect(x1-14,cy-78,14,156); }
    if(ex.id==='flute'){ c.fillStyle='#3e2723'; for(let i=0;i<6;i++){ c.beginPath(); c.arc(x1+len*(0.45+i*0.08),cy-72,7,0,7); c.fill(); } } }
  else { c.fillStyle=ex.id==='bridge'?'#8d6e63':'#795548'; c.fillRect(x1-16,cy-30,16,60); c.fillRect(x2,cy-30,16,60); }
  // envelope and the vibrating wave
  c.save(); c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; [1,-1].forEach(sg=>{ c.beginPath(); for(let x=x1;x<=x2;x+=4){ const y=cy-sg*A*shape(x); x===x1?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); }); c.restore();
  const wc=s==='s'?(ex.id==='bridge'?'#ffb74d':'#ffd54f'):THEME.vel;
  c.strokeStyle=wc; c.lineWidth=ex.id==='bridge'?9:4; c.beginPath(); for(let x=x1;x<=x2;x+=4){ const y=cy-A*ph*shape(x); x===x1?c.moveTo(x,y):c.lineTo(x,y); } c.stroke();
  if(ex.id==='bridge'&&!done){ for(let i=0;i<4;i++){ const x=x1+len*(0.2+0.2*i); person(c,x,cy-A*ph*shape(x)-4,0.55,'#37474f'); } }
  // nodes (N) and antinodes (A)
  for(let x=x1;x<=x2+0.5;x+=len/(s==='c'?r.m:p.n)/2){ const a=Math.abs(shape(x)); if(a<0.05){ c.fillStyle=THEME.force; c.beginPath(); c.arc(x,cy,7,0,7); c.fill(); label(c,'N',x,cy+100,THEME.force,15); }
    else if(a>0.95){ c.fillStyle=THEME.good; c.beginPath(); c.arc(x,cy,6,0,7); c.fill(); label(c,'A',x,cy-100,THEME.good,15); } }
  arrow(c,x1,410,x2,410,THEME.gold,null,3); arrow(c,x2,410,x1,410,THEME.gold,null,3); label(c,'L = '+fmt(p.L)+' m',(x1+x2)/2,410,THEME.gold,16);
  label(c,'N = '+tx('c.node')+' · A = '+tx('c.anti'),W/2,462,ink,14);
  if(s==='c') label(c,tx('c.closed'),x1,cy+140,THEME.muted,14); if(s==='o') label(c,tx('c.open'),x2,cy+140,THEME.muted,14);
  readout(c,['L = '+fmt(p.L)+' m','v = '+fmt(p.v)+' m/s','λ = '+(s==='c'?'4L ÷ '+r.m:'2L ÷ '+p.n)+' = '+fmt(r.lam)+' m','f = v ÷ λ = '+fmt(r.f)+' Hz'],14,10);
},
problems(p,r,ex){
  const s=r.s, cur={from:true,q:tx('q1'+s,{L:fmt(p.L),v:fmt(p.v),n:p.n}),steps:[s==='c'?`λ = 4L ÷ (2n − 1) = 4 × ${fmt(p.L)} ÷ ${r.m} = ${fmt(r.lam)} m`:`λ = 2L ÷ n = 2 × ${fmt(p.L)} ÷ ${p.n} = ${fmt(r.lam)} m`,`f = v ÷ λ = ${fmt(p.v)} ÷ ${fmt(r.lam)}`],ans:`f = ${fmt(r.f)} Hz`};
  const L2=pick([0.5,0.6,0.65,0.8]), v2=pick([200,260,300,400]), n2=pick([1,2,3]);
  const q2={q:tx('q2',{L:L2,v:v2,n:n2}),steps:[`f₁ = v ÷ 2L = ${v2} ÷ ${fmt(2*L2)} = ${fmt(v2/(2*L2))} Hz`,`f = ${n2} × f₁`],ans:`f = ${fmt(n2*v2/(2*L2))} Hz`};
  const L3=pick([0.1,0.17,0.2,0.25,0.34]), f3=340/(4*L3);
  const q3={q:tx('q3',{L:L3}),steps:[`f₁ = v ÷ 4L = 340 ÷ ${fmt(4*L3)} = ${fmt(f3)} Hz`,tx('s3b',{f:fmt(3*f3)})],ans:`f₁ = ${fmt(f3)} Hz, 3f₁ = ${fmt(3*f3)} Hz`};
  const f4=pick([256,320,340,425,512]);
  const q4={q:tx('q4',{f:f4}),steps:['f₁ = v ÷ 2L → L = v ÷ 2f',`L = 340 ÷ (2 × ${f4})`],ans:`L = ${fmt(340/(2*f4))} m`};
  const a5=pick([2,3,4,5]), b5=pick([1,2,3]), ph5=pick([0,1]);
  const q5={q:tx(ph5?'q5o':'q5i',{a:a5,b:b5}),steps:[tx('s5'),ph5?`A = |${a5} − ${b5}|`:`A = ${a5} + ${b5}`],ans:`A = ${ph5?Math.abs(a5-b5):a5+b5} mm`};
  const k6=pick([2,4,5,10]), A6=pick([4,6,8]);
  const q6={q:tx('q6',{k:k6,A:A6}),steps:['y = 2a sin(kx) cos(ωt) → 2a = '+A6+' cm',`λ = 2π ÷ k = 2π ÷ ${k6} = ${fmt(2*Math.PI/k6,3)} m`,tx('s6')],ans:`a = ${A6/2} cm, λ/2 = ${fmt(Math.PI/k6,3)} m`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const K=x.KW||{}; let m, sys=null;
  if(x.has(q,K.sc||[])) sys=CLOSED; else if(x.has(q,K.so||[])) sys=OPEN; else if(x.has(q,K.ss||[])) sys=STR;
  if(sys) setP('sys',sys,tx('s.'+sysOf({sys})));
  const P=Object.assign({},x.p); if(sys) P.sys=sys; const s=sysOf(P);
  let n=null; if((m=HN.exec(q))){ const h=+(m[1]||m[2]); take(h); n=s==='c'?Math.max(1,Math.round((h+1)/2)):h; }
  else { const o=ORDW.find(([,re])=>re.test(q)); if(o) n=s==='c'?Math.max(1,Math.round((o[0]+1)/2)):o[0]; else if(x.has(q,K.fund||[])) n=1; }
  if(n){ n=clamp(n,1,6); setP('n',n); P.n=n; }
  let L=null, v=null, f=null;
  const ls=x.byKind('length'); if(ls[0]){ L=ls[0].v*ls[0].f; ls[0].kind='used'; } else if((m=CM.exec(q))){ L=+m[1]/100; take(+m[1]); }
  const vs=x.byKind('speed'); if(vs[0]){ v=vs[0].v*vs[0].f; vs[0].kind='used'; }
  if((m=HZ.exec(q))){ f=+m[1]*(m[2]==='khz'?1000:1); take(+m[1]); }
  const mm=s==='c'?2*P.n-1:P.n, den=s==='c'?4:2;
  if(L!=null) setP('L',L); if(v!=null) setP('v',v);
  if(f>0){ if(L!=null&&v==null) setP('v',den*L*f/mm,'v = '+fmt(den*L*f/mm)+' m/s');
    else if(L==null){ const vv=v!=null?v:P.v; setP('L',mm*vv/(den*f),'L = '+fmt(mm*vv/(den*f))+' m'); } }
},
tests:[
  ["en","resonance in a bansuri flute: open pipe 0.4 m long, speed of sound 340 m/s, fundamental","flute",{"sys":"○—○","L":0.4,"v":340,"n":1}],
  ["en","guitar string 0.65 m long vibrating at 330 Hz: standing wave, first harmonic","guitar",{"sys":"|—|","L":0.65,"v":429,"n":1}],
  ["en","blowing over a bottle: air column 0.2 m, closed pipe resonance at 340 m/s","bottle",{"sys":"●—○","L":0.2,"v":340,"n":1}],
  ["en","footbridge 100 m span wobbling: standing wave speed 200 m/s, fundamental resonance","bridge",{"sys":"|—|","L":100,"v":200,"n":1}],
  ["es","resonancia en una flauta: tubo abierto de 0.4 m, sonido a 340 m/s","flute",{"sys":"○—○","L":0.4,"v":340,"n":1}],
  ["es","onda estacionaria en una cuerda de guitarra de 0.65 m que vibra a 660 Hz, segundo armónico","guitar",{"sys":"|—|","L":0.65,"v":429,"n":2}],
  ["hi","अनुनाद: बोतल के ऊपर फूँकना, 0.2 मीटर हवा का स्तंभ, बंद नली, 340 m/s","bottle",{"sys":"●—○","L":0.2,"v":340,"n":1}],
  ["hi","अप्रगामी तरंग: 0.65 मीटर लंबा गिटार का तार 330 Hz पर कंपन करता है","guitar",{"sys":"|—|","L":0.65,"v":429,"n":1}],
  ["te","అనునాదం: వేణువు, తెరిచిన గొట్టం 0.4 మీటర్, ధ్వని వేగం 340 m/s","flute",{"sys":"○—○","L":0.4,"v":340,"n":1}],
  ["te","స్థిర తరంగం: 100 మీటర్ల వంతెన ఊగుతోంది, తరంగ వేగం 200 m/s","bridge",{"sys":"|—|","L":100,"v":200,"n":1}],
  ["ta","ஒத்ததிர்வு: புல்லாங்குழல், திறந்த குழாய் 0.4 மீட்டர், ஒலி வேகம் 340 m/s","flute",{"sys":"○—○","L":0.4,"v":340,"n":1}],
  ["ta","நிலை அலை: பாட்டிலின் மேல் ஊதுதல், காற்றுத் தம்பம் 0.2 மீட்டர், மூடிய குழாய், 340 m/s","bottle",{"sys":"●—○","L":0.2,"v":340,"n":1}],
  ["kn","ಅನುರಣನ: 100 ಮೀಟರ್ ಉದ್ದದ ಸೇತುವೆ ತೂಗಾಡುತ್ತಿದೆ, ತರಂಗ ವೇಗ 200 m/s","bridge",{"sys":"|—|","L":100,"v":200,"n":1}],
  ["kn","ನಿಂತ ತರಂಗ: 0.65 ಮೀಟರ್ ಗಿಟಾರ್ ತಂತಿ 330 Hz ನಲ್ಲಿ ಕಂಪಿಸುತ್ತದೆ","guitar",{"sys":"|—|","L":0.65,"v":429,"n":1}]
],
i18n:{
 en:{
   "sw.wFlute":"A bansuri flute's air column","sw.wGuitar":"A guitar string","sw.wBottle":"The air inside a bottle","sw.wBridge":"A footbridge deck","sw.wSys":"A wave system","sw.swS":"fixed at both ends","sw.swO":"open at both ends","sw.swC":"closed at one end and open at the other","sw.intro":"{who} is {L} m long and {sw}. Waves travel along it at {v} m/s (metres every second).","sw.idea":"A wave bouncing between the ends meets its own reflection. Only waves that <b>fit exactly</b> make a steady pattern, a <b>standing wave</b>, with still points (nodes) and big-wobble points (antinodes). Those are the notes it can play.","sw.closed1":"A closed pipe fits only odd numbers of quarter-waves. Mode {n} fits {m} quarter-wave, so one whole wave is 4 × {L} ÷ {m} {eqc} <b>{lam} m</b> long.","sw.open1":"Mode {n} fits {n} half-wave, so one whole wave is 2 × {L} ÷ {n} {eqo} <b>{lam} m</b> long.","sw.closedN":"A closed pipe fits only odd numbers of quarter-waves. Mode {n} fits {m} quarter-waves, so one whole wave is 4 × {L} ÷ {m} {eqc} <b>{lam} m</b> long.","sw.openN":"Mode {n} fits {n} half-waves, so one whole wave is 2 × {L} ÷ {n} {eqo} <b>{lam} m</b> long.","sw.lowSway":"slowest sway","sw.lowNote":"lowest note","sw.freq11":"Frequency = speed ÷ wave length = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibrations each second). The pattern has {nodes} node and {anti} antinode; the {low} (mode 1) is {f1} Hz.","sw.freq1N":"Frequency = speed ÷ wave length = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibrations each second). The pattern has {nodes} node and {anti} antinodes; the {low} (mode 1) is {f1} Hz.","sw.freqN1":"Frequency = speed ÷ wave length = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibrations each second). The pattern has {nodes} nodes and {anti} antinode; the {low} (mode 1) is {f1} Hz.","sw.freqNN":"Frequency = speed ÷ wave length = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibrations each second). The pattern has {nodes} nodes and {anti} antinodes; the {low} (mode 1) is {f1} Hz.","sw.gas":"Sound in air travels about 340 m/s, so this speed needs a different gas: a what-if.","sw.low20":"That is too low for our ears (below about 20 Hz).","sw.high20k":"That is too high for our ears (above about 20,000 Hz).","sw.longG":"A guitar string that long is just a what-if.","sw.longF":"A flute that long is just a what-if.","sw.longB":"A bottle that long is just a what-if.","sw.endFlute":"Opening a finger hole ends the air column early, so the note goes up.","sw.endGuitar":"Pressing the string on a fret makes it shorter, so the note goes up.","sw.endBottle":"Pouring in water makes the air column shorter, so the note goes up.","sw.endBridge":"Soldiers break step on bridges so their marching never matches this rhythm.","sw.try":"Try it: raise the mode n by 1 and watch one more node appear on the wave.",
  "name":"Standing Waves & Resonance (pipes and strings)",
  "fsub":"string fixed at both ends or pipe open at both ends: f = n v ÷ 2L · pipe closed at one end: f = (2n − 1) v ÷ 4L (odd harmonics only)",
  "idea":"A wave reflected at both ends of a string or an air column overlaps itself and makes a standing wave: nodes that never move and antinodes that move most. Only wavelengths that fit the length can stand, so each string or pipe has its own natural frequencies. Pushing it at one of them makes it resonate.",
  "p.sys":"system (|—| string · ○—○ open pipe · ●—○ closed pipe)","p.L":"length L","p.v":"wave speed v","p.n":"mode n",
  "ex.flute":"🎶 Bansuri flute (open pipe)","ex.guitar":"🎸 Guitar string","ex.bottle":"🍾 Blowing over a bottle","ex.bridge":"🌉 Wobbling footbridge (general)",
  "v.sys":"system","v.L":"length","v.v":"wave speed","v.h":"harmonic number","v.f":"frequency","v.f1":"fundamental f₁","v.na":"nodes / antinodes",
  "s.s":"string, both ends fixed","s.o":"pipe open at both ends","s.c":"pipe closed at one end",
  "t1":"Mode n = {n}: λ = 2L ÷ n = {lam} m, so f = v ÷ λ = {f} Hz. The fundamental is {f1} Hz; the others are whole multiples of it.",
  "t1c":"Closed pipe, mode n = {n} (harmonic {m}): λ = 4L ÷ {m} = {lam} m, f = {f} Hz. Only odd harmonics fit; the fundamental is {f1} Hz.",
  "t2":"This pattern has {N} nodes (no motion) and {A} antinodes (most motion). Neighbouring nodes are λ ÷ 2 = {half} m apart.",
  "t3s":"Ask: why does pressing a guitar string on a fret raise the note? (The vibrating length L gets shorter, so λ is shorter and f is higher.)",
  "t3o":"Ask: why does a flute sound lower when all its holes are closed? (The vibrating air column is longest, so λ is longest and f is lowest.)",
  "t3c":"Ask: why does a bottle's note rise as you pour water in? (The air column gets shorter, so its wavelength gets shorter.)",
  "t4.flute":"Opening a finger hole ends the air column early and raises the note. A bansuri about 40 cm long plays near {f1} Hz with all holes closed.",
  "t4.guitar":"Touch the string lightly at its middle and pluck: the middle becomes a node and you hear the 2nd harmonic, one octave above {f1} Hz.",
  "t4.bottle":"Blowing across the top makes the air column resonate at {f1} Hz. Smaller bottles and fuller bottles give higher notes.",
  "t4.bridge":"Soldiers break step on bridges: marching in time with a natural frequency (here about {f1} Hz) could make the deck sway dangerously. Engineers add dampers to stop it.",
  "q1s":"On the board: a string {L} m long, wave speed {v} m/s, mode n = {n}. What frequency does it vibrate at?",
  "q1o":"On the board: a pipe open at both ends, {L} m long, speed of sound {v} m/s, mode n = {n}. What frequency does it sound?",
  "q1c":"On the board: a pipe closed at one end, {L} m long, speed of sound {v} m/s, mode n = {n}. What frequency does it sound?",
  "q2":"A string {L} m long, fixed at both ends, carries waves at {v} m/s. Find the frequency of harmonic number {n}.",
  "q3":"A bottle has an air column {L} m long (closed at the bottom). Taking v = 340 m/s, find its fundamental and the next frequency it can sound.",
  "q4":"How long must a pipe open at both ends be to sound a fundamental of {f} Hz? (v = 340 m/s)",
  "s3b":"Next possible note (odd harmonics only): 3f₁ = {f} Hz",
  "c.node":"node","c.anti":"antinode","c.closed":"closed end","c.open":"open end",
  "t5":"Superposition: where two waves meet, their displacements simply add, y = y₁ + y₂. A standing wave is a wave plus its own reflection: y = 2a sin(kx) cos(ωt), so the nodes stay put, {half} m apart.","t6s":"Reflection: at a fixed end (the clamped ends of a string) the wave comes back upside down (a phase change of π), so a fixed end is always a node.","t6o":"Reflection: at an open end of a pipe the air is free to move, so the wave comes back without turning over and the open end is an antinode.","t6c":"Reflection: at the closed end of a pipe the air cannot move, so the wave comes back turned over (a phase change of π) and that end is a node; the open end is an antinode.","q5i":"Two waves of amplitude {a} mm and {b} mm meet in phase on a string. What is the amplitude where they overlap?","q5o":"Two waves of amplitude {a} mm and {b} mm meet exactly out of phase (crest on trough). What is the amplitude where they overlap?","s5":"Superposition: the displacements add (out of phase, one is negative).","q6":"A standing wave on a string is y = {A} sin({k}x) cos(300t) cm (x in m). Find the amplitude a of each travelling wave and the distance between neighbouring nodes.","s6":"Neighbouring nodes are λ/2 apart."
 },
 es:{
   "sw.wFlute":"La columna de aire de una flauta bansuri","sw.wGuitar":"Una cuerda de guitarra","sw.wBottle":"El aire dentro de una botella","sw.wBridge":"El tablero de una pasarela","sw.wSys":"Un sistema de ondas","sw.swS":"con los dos extremos fijos","sw.swO":"con los dos extremos abiertos","sw.swC":"con un extremo cerrado y el otro abierto","sw.intro":"{who} mide {L} m, {sw}. Las ondas viajan por ahí a {v} m/s (metros cada segundo).","sw.idea":"Una onda que rebota entre los extremos se encuentra con su propio reflejo. Solo las ondas que <b>caben justo</b> forman un patrón fijo, una <b>onda estacionaria</b>, con puntos quietos (nodos) y puntos que se mueven mucho (vientres). Esas son las notas que puede dar.","sw.closed1":"Un tubo cerrado solo admite números impares de cuartos de onda. El modo {n} admite {m} cuarto de onda, así que una onda entera mide 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.open1":"El modo {n} admite {n} media onda, así que una onda entera mide 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.closedN":"Un tubo cerrado solo admite números impares de cuartos de onda. El modo {n} admite {m} cuartos de onda, así que una onda entera mide 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.openN":"El modo {n} admite {n} medias ondas, así que una onda entera mide 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.lowSway":"balanceo más lento","sw.lowNote":"nota más grave","sw.freq11":"Frecuencia = velocidad ÷ longitud de onda = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibraciones cada segundo). El patrón tiene {nodes} nodo y {anti} vientre; el {low} (modo 1) es {f1} Hz.","sw.freq1N":"Frecuencia = velocidad ÷ longitud de onda = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibraciones cada segundo). El patrón tiene {nodes} nodo y {anti} vientres; el {low} (modo 1) es {f1} Hz.","sw.freqN1":"Frecuencia = velocidad ÷ longitud de onda = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibraciones cada segundo). El patrón tiene {nodes} nodos y {anti} vientre; el {low} (modo 1) es {f1} Hz.","sw.freqNN":"Frecuencia = velocidad ÷ longitud de onda = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (vibraciones cada segundo). El patrón tiene {nodes} nodos y {anti} vientres; el {low} (modo 1) es {f1} Hz.","sw.gas":"El sonido en el aire viaja a unos 340 m/s, así que esta velocidad necesita otro gas: es solo un «¿y si...?».","sw.low20":"Eso es demasiado grave para nuestros oídos (por debajo de unos 20 Hz).","sw.high20k":"Eso es demasiado agudo para nuestros oídos (por encima de unos 20,000 Hz).","sw.longG":"Una cuerda de guitarra tan larga es solo un «¿y si...?».","sw.longF":"Una flauta tan larga es solo un «¿y si...?».","sw.longB":"Una botella tan larga es solo un «¿y si...?».","sw.endFlute":"Abrir un agujero con el dedo acorta la columna de aire, así que la nota sube.","sw.endGuitar":"Pisar la cuerda en un traste la acorta, así que la nota sube.","sw.endBottle":"Echar agua acorta la columna de aire, así que la nota sube.","sw.endBridge":"Los soldados rompen el paso en los puentes para que su marcha nunca coincida con este ritmo.","sw.try":"Pruébalo: sube el modo n en 1 y mira cómo aparece un nodo más en la onda.",
  "name":"Ondas estacionarias y resonancia (tubos y cuerdas)",
  "fsub":"cuerda fija en los dos extremos o tubo abierto en ambos: f = n v ÷ 2L · tubo cerrado en un extremo: f = (2n − 1) v ÷ 4L (solo armónicos impares)",
  "idea":"Una onda que se refleja en los dos extremos de una cuerda o de una columna de aire se superpone consigo misma y forma una onda estacionaria: nodos que no se mueven y vientres que se mueven al máximo. Solo caben ciertas longitudes de onda, así que cada cuerda o tubo tiene sus frecuencias naturales. Si se le empuja a una de ellas, resuena.",
  "p.sys":"sistema (|—| cuerda · ○—○ tubo abierto · ●—○ tubo cerrado)","p.L":"longitud L","p.v":"velocidad de la onda v","p.n":"modo n",
  "ex.flute":"🎶 Flauta bansuri (tubo abierto)","ex.guitar":"🎸 Cuerda de guitarra","ex.bottle":"🍾 Soplar sobre una botella","ex.bridge":"🌉 Pasarela que se balancea (general)",
  "v.sys":"sistema","v.L":"longitud","v.v":"velocidad de la onda","v.h":"número de armónico","v.f":"frecuencia","v.f1":"frecuencia fundamental f₁","v.na":"nodos / vientres",
  "s.s":"cuerda fija en ambos extremos","s.o":"tubo abierto en ambos extremos","s.c":"tubo cerrado en un extremo",
  "t1":"Modo n = {n}: λ = 2L ÷ n = {lam} m, así que f = v ÷ λ = {f} Hz. La fundamental es {f1} Hz; las demás son múltiplos enteros de ella.",
  "t1c":"Tubo cerrado, modo n = {n} (armónico {m}): λ = 4L ÷ {m} = {lam} m, f = {f} Hz. Solo caben armónicos impares; la fundamental es {f1} Hz.",
  "t2":"Este patrón tiene {N} nodos (sin movimiento) y {A} vientres (máximo movimiento). Los nodos vecinos están a λ ÷ 2 = {half} m.",
  "t3s":"Pregunta: ¿por qué al pisar un traste de la guitarra la nota sube? (La longitud que vibra es menor, λ es menor y f es mayor.)",
  "t3o":"Pregunta: ¿por qué una flauta suena más grave con todos los agujeros tapados? (La columna de aire es la más larga: λ máxima, f mínima.)",
  "t3c":"Pregunta: ¿por qué la nota de una botella sube al echarle agua? (La columna de aire se acorta y su longitud de onda también.)",
  "t4.flute":"Abrir un agujero termina antes la columna de aire y sube la nota. Una bansuri de unos 40 cm suena cerca de {f1} Hz con todos los agujeros tapados.",
  "t4.guitar":"Toca la cuerda suavemente en su centro y púlsala: el centro se vuelve un nodo y oyes el 2.º armónico, una octava sobre {f1} Hz.",
  "t4.bottle":"Soplar sobre la boca hace resonar la columna de aire a {f1} Hz. Botellas más pequeñas o más llenas dan notas más agudas.",
  "t4.bridge":"Los soldados rompen el paso en los puentes: marchar al ritmo de una frecuencia natural (aquí unos {f1} Hz) podría balancear peligrosamente el tablero. Los ingenieros ponen amortiguadores.",
  "q1s":"En la pizarra: una cuerda de {L} m, ondas a {v} m/s, modo n = {n}. ¿A qué frecuencia vibra?",
  "q1o":"En la pizarra: un tubo abierto en ambos extremos de {L} m, sonido a {v} m/s, modo n = {n}. ¿Qué frecuencia suena?",
  "q1c":"En la pizarra: un tubo cerrado en un extremo de {L} m, sonido a {v} m/s, modo n = {n}. ¿Qué frecuencia suena?",
  "q2":"Una cuerda de {L} m fija en ambos extremos lleva ondas a {v} m/s. Halla la frecuencia del armónico número {n}.",
  "q3":"Una botella tiene una columna de aire de {L} m (cerrada abajo). Con v = 340 m/s, halla su fundamental y la siguiente frecuencia que puede sonar.",
  "q4":"¿Qué longitud debe tener un tubo abierto en ambos extremos para dar una fundamental de {f} Hz? (v = 340 m/s)",
  "s3b":"Siguiente nota posible (solo armónicos impares): 3f₁ = {f} Hz",
  "c.node":"nodo","c.anti":"vientre","c.closed":"extremo cerrado","c.open":"extremo abierto",
  "t5":"Superposición: donde se cruzan dos ondas, sus desplazamientos se suman, y = y₁ + y₂. Una onda estacionaria es una onda más su propio reflejo: y = 2a sen(kx) cos(ωt), así que los nodos no se mueven y están a {half} m.","t6s":"Reflexión: en un extremo fijo (los extremos sujetos de una cuerda) la onda vuelve invertida (un cambio de fase de π), así que un extremo fijo siempre es un nodo.","t6o":"Reflexión: en el extremo abierto de un tubo el aire se mueve libremente, así que la onda vuelve sin invertirse y el extremo abierto es un antinodo.","t6c":"Reflexión: en el extremo cerrado de un tubo el aire no puede moverse, así que la onda vuelve invertida (cambio de fase de π) y ese extremo es un nodo; el extremo abierto es un antinodo.","q5i":"Dos ondas de amplitud {a} mm y {b} mm se encuentran en fase en una cuerda. ¿Cuál es la amplitud donde se superponen?","q5o":"Dos ondas de amplitud {a} mm y {b} mm se encuentran en oposición de fase (cresta sobre valle). ¿Cuál es la amplitud donde se superponen?","s5":"Superposición: los desplazamientos se suman (en oposición, uno es negativo).","q6":"Una onda estacionaria en una cuerda es y = {A} sen({k}x) cos(300t) cm (x en m). Halla la amplitud a de cada onda viajera y la distancia entre nodos vecinos.","s6":"Los nodos vecinos están a λ/2."
 },
 hi:{
   "sw.wFlute":"बाँसुरी का वायु स्तंभ","sw.wGuitar":"गिटार का एक तार","sw.wBottle":"बोतल के अंदर की हवा","sw.wBridge":"पैदल पुल का फ़र्श","sw.wSys":"एक तरंग तंत्र","sw.swS":"दोनों सिरों पर बँधा","sw.swO":"दोनों सिरों पर खुला","sw.swC":"एक सिरे पर बंद और दूसरे पर खुला","sw.intro":"{who} {L} m लंबा है और {sw} है। तरंगें उसमें {v} m/s (मीटर प्रति सेकंड) से चलती हैं।","sw.idea":"सिरों के बीच उछलती तरंग अपने ही परावर्तन से मिलती है। केवल वे तरंगें जो <b>ठीक-ठीक समाती</b> हैं, एक स्थिर पैटर्न बनाती हैं, <b>अप्रगामी तरंग</b>, जिसमें रुके बिंदु (निस्पंद) और ज़्यादा हिलने वाले बिंदु (प्रस्पंद) होते हैं। यही वे सुर हैं जो वह बजा सकता है।","sw.closed1":"बंद नली में केवल विषम संख्या में चौथाई-तरंगें समाती हैं। विधा {n} में {m} चौथाई-तरंग समाती हैं, इसलिए एक पूरी तरंग 4 × {L} ÷ {m} {eqc} <b>{lam} m</b> लंबी है।","sw.open1":"विधा {n} में {n} अर्ध-तरंग समाती हैं, इसलिए एक पूरी तरंग 2 × {L} ÷ {n} {eqo} <b>{lam} m</b> लंबी है।","sw.closedN":"बंद नली में केवल विषम संख्या में चौथाई-तरंगें समाती हैं। विधा {n} में {m} चौथाई-तरंगें समाती हैं, इसलिए एक पूरी तरंग 4 × {L} ÷ {m} {eqc} <b>{lam} m</b> लंबी है।","sw.openN":"विधा {n} में {n} अर्ध-तरंगें समाती हैं, इसलिए एक पूरी तरंग 2 × {L} ÷ {n} {eqo} <b>{lam} m</b> लंबी है।","sw.lowSway":"सबसे धीमा झूलना","sw.lowNote":"सबसे नीचा सुर","sw.freq11":"आवृत्ति = चाल ÷ तरंगदैर्ध्य = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (प्रति सेकंड कंपन)। पैटर्न में {nodes} निस्पंद और {anti} प्रस्पंद हैं; {low} (विधा 1) {f1} Hz है।","sw.freq1N":"आवृत्ति = चाल ÷ तरंगदैर्ध्य = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (प्रति सेकंड कंपन)। पैटर्न में {nodes} निस्पंद और {anti} प्रस्पंद हैं; {low} (विधा 1) {f1} Hz है।","sw.freqN1":"आवृत्ति = चाल ÷ तरंगदैर्ध्य = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (प्रति सेकंड कंपन)। पैटर्न में {nodes} निस्पंद और {anti} प्रस्पंद हैं; {low} (विधा 1) {f1} Hz है।","sw.freqNN":"आवृत्ति = चाल ÷ तरंगदैर्ध्य = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (प्रति सेकंड कंपन)। पैटर्न में {nodes} निस्पंद और {anti} प्रस्पंद हैं; {low} (विधा 1) {f1} Hz है।","sw.gas":"हवा में ध्वनि लगभग 340 m/s से चलती है, इसलिए इस चाल के लिए कोई दूसरी गैस चाहिए: यह बस एक कल्पना है।","sw.low20":"यह हमारे कानों के लिए बहुत नीचा है (लगभग 20 Hz से कम)।","sw.high20k":"यह हमारे कानों के लिए बहुत ऊँचा है (लगभग 20,000 Hz से ज़्यादा)।","sw.longG":"इतना लंबा गिटार का तार बस एक कल्पना है।","sw.longF":"इतनी लंबी बाँसुरी बस एक कल्पना है।","sw.longB":"इतनी लंबी बोतल बस एक कल्पना है।","sw.endFlute":"उँगली का छेद खोलने से वायु स्तंभ पहले ही खत्म हो जाता है, इसलिए सुर ऊँचा हो जाता है।","sw.endGuitar":"तार को फ़्रेट पर दबाने से वह छोटा हो जाता है, इसलिए सुर ऊँचा हो जाता है।","sw.endBottle":"पानी डालने से वायु स्तंभ छोटा हो जाता है, इसलिए सुर ऊँचा हो जाता है।","sw.endBridge":"सैनिक पुलों पर कदम मिलाकर नहीं चलते ताकि उनका मार्च कभी इस लय से न मिले।","sw.try":"करके देखो: विधा n को 1 बढ़ाओ और तरंग पर एक और निस्पंद आता देखो।",
  "name":"अप्रगामी तरंगें और अनुनाद (नलियाँ और तार)",
  "fsub":"दोनों सिरों पर बँधा तार या दोनों सिरों पर खुली नली: f = n v ÷ 2L · एक सिरे पर बंद नली: f = (2n − 1) v ÷ 4L (केवल विषम संनादी)",
  "idea":"तार या वायु स्तंभ के दोनों सिरों से परावर्तित तरंग स्वयं पर चढ़कर अप्रगामी तरंग बनाती है: निस्पंद जहाँ कोई गति नहीं और प्रस्पंद जहाँ सबसे अधिक गति। केवल वे तरंगदैर्ध्य टिकते हैं जो लंबाई में ठीक बैठें, इसलिए हर तार या नली की अपनी प्राकृतिक आवृत्तियाँ होती हैं। उनमें से किसी पर धकेलने से अनुनाद होता है।",
  "p.sys":"तंत्र (|—| तार · ○—○ खुली नली · ●—○ बंद नली)","p.L":"लंबाई L","p.v":"तरंग की चाल v","p.n":"विधा n",
  "ex.flute":"🎶 बाँसुरी (खुली नली)","ex.guitar":"🎸 गिटार का तार","ex.bottle":"🍾 बोतल के ऊपर फूँकना","ex.bridge":"🌉 हिलता पैदल पुल (सामान्य)",
  "v.sys":"तंत्र","v.L":"लंबाई","v.v":"तरंग की चाल","v.h":"संनादी क्रमांक","v.f":"आवृत्ति","v.f1":"मूल आवृत्ति f₁","v.na":"निस्पंद / प्रस्पंद",
  "s.s":"दोनों सिरों पर बँधा तार","s.o":"दोनों सिरों पर खुली नली","s.c":"एक सिरे पर बंद नली",
  "t1":"विधा n = {n}: λ = 2L ÷ n = {lam} m, इसलिए f = v ÷ λ = {f} Hz। मूल आवृत्ति {f1} Hz है; बाकी उसके पूर्ण गुणज हैं।",
  "t1c":"बंद नली, विधा n = {n} (संनादी {m}): λ = 4L ÷ {m} = {lam} m, f = {f} Hz। केवल विषम संनादी बनते हैं; मूल आवृत्ति {f1} Hz है।",
  "t2":"इस प्रतिरूप में {N} निस्पंद (कोई गति नहीं) और {A} प्रस्पंद (सबसे अधिक गति) हैं। पास-पास के निस्पंदों की दूरी λ ÷ 2 = {half} m है।",
  "t3s":"पूछिए: गिटार के तार को फ़्रेट पर दबाने से स्वर ऊँचा क्यों होता है? (कंपन करने वाली लंबाई L घटती है, λ छोटा होता है और f बढ़ती है।)",
  "t3o":"पूछिए: सारे छेद बंद करने पर बाँसुरी का स्वर सबसे नीचा क्यों होता है? (कंपन करता वायु स्तंभ सबसे लंबा होता है, इसलिए λ सबसे बड़ा और f सबसे कम।)",
  "t3c":"पूछिए: बोतल में पानी डालते जाने पर स्वर ऊँचा क्यों होता है? (वायु स्तंभ छोटा होता जाता है, इसलिए तरंगदैर्ध्य घटता है।)",
  "t4.flute":"उँगली का छेद खोलने से वायु स्तंभ जल्दी खत्म होता है और स्वर ऊँचा होता है। लगभग 40 cm लंबी बाँसुरी सारे छेद बंद होने पर लगभग {f1} Hz बजाती है।",
  "t4.guitar":"तार को बीच में हल्का छूकर छेड़िए: बीच का बिंदु निस्पंद बनता है और दूसरा संनादी सुनाई देता है, {f1} Hz से एक सप्तक ऊपर।",
  "t4.bottle":"बोतल के मुँह पर फूँकने से वायु स्तंभ {f1} Hz पर अनुनाद करता है। छोटी या ज़्यादा भरी बोतलें ऊँचे स्वर देती हैं।",
  "t4.bridge":"सैनिक पुल पर कदम मिलाकर नहीं चलते: प्राकृतिक आवृत्ति (यहाँ लगभग {f1} Hz) के साथ ताल मिलाकर चलने से पुल ख़तरनाक रूप से झूल सकता है। अभियंता इसे रोकने के लिए अवमंदक लगाते हैं।",
  "q1s":"बोर्ड पर: {L} m लंबा तार, तरंग की चाल {v} m/s, विधा n = {n}। तार किस आवृत्ति पर कंपन करेगा?",
  "q1o":"बोर्ड पर: दोनों सिरों पर खुली {L} m लंबी नली, ध्वनि की चाल {v} m/s, विधा n = {n}। नली कौन-सी आवृत्ति देगी?",
  "q1c":"बोर्ड पर: एक सिरे पर बंद {L} m लंबी नली, ध्वनि की चाल {v} m/s, विधा n = {n}। नली कौन-सी आवृत्ति देगी?",
  "q2":"दोनों सिरों पर बँधे {L} m लंबे तार में तरंगें {v} m/s से चलती हैं। संनादी क्रमांक {n} की आवृत्ति ज्ञात कीजिए।",
  "q3":"एक बोतल में {L} m लंबा वायु स्तंभ है (नीचे से बंद)। v = 340 m/s लेकर उसकी मूल आवृत्ति और अगली संभव आवृत्ति ज्ञात कीजिए।",
  "q4":"दोनों सिरों पर खुली नली कितनी लंबी हो कि उसकी मूल आवृत्ति {f} Hz हो? (v = 340 m/s)",
  "s3b":"अगला संभव स्वर (केवल विषम संनादी): 3f₁ = {f} Hz",
  "c.node":"निस्पंद","c.anti":"प्रस्पंद","c.closed":"बंद सिरा","c.open":"खुला सिरा",
  "t5":"अध्यारोपण: जहाँ दो तरंगें मिलती हैं, उनके विस्थापन जुड़ जाते हैं, y = y₁ + y₂। अप्रगामी तरंग एक तरंग और उसका अपना परावर्तन है: y = 2a sin(kx) cos(ωt), इसलिए निस्पंद अपनी जगह रहते हैं, {half} m की दूरी पर।","t6s":"परावर्तन: बँधे सिरे पर (डोरी के कसे सिरे) तरंग उल्टी होकर लौटती है (π का कलांतर), इसलिए बँधा सिरा सदा निस्पंद होता है।","t6o":"परावर्तन: नली के खुले सिरे पर वायु हिल सकती है, इसलिए तरंग बिना उल्टी हुए लौटती है और खुला सिरा प्रस्पंद होता है।","t6c":"परावर्तन: नली के बंद सिरे पर वायु हिल नहीं सकती, इसलिए तरंग उल्टी होकर लौटती है (π का कलांतर) और वह सिरा निस्पंद होता है; खुला सिरा प्रस्पंद होता है।","q5i":"{a} mm और {b} mm आयाम की दो तरंगें डोरी पर समान कला में मिलती हैं। जहाँ वे मिलती हैं वहाँ आयाम कितना है?","q5o":"{a} mm और {b} mm आयाम की दो तरंगें ठीक विपरीत कला में मिलती हैं (शृंग पर गर्त)। जहाँ वे मिलती हैं वहाँ आयाम कितना है?","s5":"अध्यारोपण: विस्थापन जुड़ते हैं (विपरीत कला में एक ऋणात्मक है)।","q6":"डोरी पर अप्रगामी तरंग y = {A} sin({k}x) cos(300t) cm है (x मीटर में)। हर प्रगामी तरंग का आयाम a और पास-पास के निस्पंदों के बीच दूरी ज्ञात कीजिए।","s6":"पास-पास के निस्पंद λ/2 दूर होते हैं।"
 },
 te:{
   "sw.wFlute":"వేణువు గాలి స్తంభం","sw.wGuitar":"గిటార్ తీగ","sw.wBottle":"సీసా లోపలి గాలి","sw.wBridge":"కాలిబాట వంతెన అడుగు భాగం","sw.wSys":"ఒక తరంగ వ్యవస్థ","sw.swS":"రెండు చివరలా బిగించినది","sw.swO":"రెండు చివరలా తెరిచినది","sw.swC":"ఒక చివర మూసి, మరో చివర తెరిచినది","sw.intro":"{who} పొడవు {L} m, అది {sw}. తరంగాలు దాని వెంబడి {v} m/s (సెకనుకు మీటర్లు) వేగంతో ప్రయాణిస్తాయి.","sw.idea":"చివరల మధ్య ఎగిరే తరంగం తన సొంత పరావర్తనాన్ని కలుస్తుంది. <b>సరిగ్గా సరిపోయే</b> తరంగాలు మాత్రమే స్థిరమైన నమూనా, <b>స్థిర తరంగం</b>, ఏర్పరుస్తాయి; దానిలో కదలని బిందువులు (అస్పందన స్థానాలు), బాగా ఊగే బిందువులు (ప్రస్పందన స్థానాలు) ఉంటాయి. అవే అది పలికించగల స్వరాలు.","sw.closed1":"మూసిన గొట్టంలో బేసి సంఖ్యలో పావు-తరంగాలు మాత్రమే పడతాయి. విధానం {n} లో {m} పావు-తరంగాలు పడతాయి, కాబట్టి ఒక పూర్తి తరంగం పొడవు 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.open1":"విధానం {n} లో {n} అర-తరంగాలు పడతాయి, కాబట్టి ఒక పూర్తి తరంగం పొడవు 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.closedN":"మూసిన గొట్టంలో బేసి సంఖ్యలో పావు-తరంగాలు మాత్రమే పడతాయి. విధానం {n} లో {m} పావు-తరంగాలు పడతాయి, కాబట్టి ఒక పూర్తి తరంగం పొడవు 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.openN":"విధానం {n} లో {n} అర-తరంగాలు పడతాయి, కాబట్టి ఒక పూర్తి తరంగం పొడవు 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.lowSway":"అతి నెమ్మది ఊగిసలాట","sw.lowNote":"అతి తక్కువ స్వరం","sw.freq11":"పౌనఃపున్యం = వేగం ÷ తరంగదైర్ఘ్యం = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (సెకనుకు కంపనాలు). నమూనాలో {nodes} అస్పందన స్థానాలు, {anti} ప్రస్పందన స్థానాలు ఉన్నాయి; {low} (విధానం 1) {f1} Hz.","sw.freq1N":"పౌనఃపున్యం = వేగం ÷ తరంగదైర్ఘ్యం = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (సెకనుకు కంపనాలు). నమూనాలో {nodes} అస్పందన స్థానాలు, {anti} ప్రస్పందన స్థానాలు ఉన్నాయి; {low} (విధానం 1) {f1} Hz.","sw.freqN1":"పౌనఃపున్యం = వేగం ÷ తరంగదైర్ఘ్యం = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (సెకనుకు కంపనాలు). నమూనాలో {nodes} అస్పందన స్థానాలు, {anti} ప్రస్పందన స్థానాలు ఉన్నాయి; {low} (విధానం 1) {f1} Hz.","sw.freqNN":"పౌనఃపున్యం = వేగం ÷ తరంగదైర్ఘ్యం = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (సెకనుకు కంపనాలు). నమూనాలో {nodes} అస్పందన స్థానాలు, {anti} ప్రస్పందన స్థానాలు ఉన్నాయి; {low} (విధానం 1) {f1} Hz.","sw.gas":"గాలిలో ధ్వని సుమారు 340 m/s వేగంతో వెళ్తుంది, కాబట్టి ఈ వేగానికి వేరే వాయువు కావాలి: ఇది కేవలం ఊహ.","sw.low20":"ఇది మన చెవులకు చాలా తక్కువ (సుమారు 20 Hz కంటే తక్కువ).","sw.high20k":"ఇది మన చెవులకు చాలా ఎక్కువ (సుమారు 20,000 Hz కంటే ఎక్కువ).","sw.longG":"అంత పొడవైన గిటార్ తీగ కేవలం ఊహ.","sw.longF":"అంత పొడవైన వేణువు కేవలం ఊహ.","sw.longB":"అంత పొడవైన సీసా కేవలం ఊహ.","sw.endFlute":"వేలి రంధ్రాన్ని తెరిస్తే గాలి స్తంభం ముందే ముగుస్తుంది, కాబట్టి స్వరం పెరుగుతుంది.","sw.endGuitar":"తీగను ఫ్రెట్‌పై నొక్కితే అది పొట్టిదవుతుంది, కాబట్టి స్వరం పెరుగుతుంది.","sw.endBottle":"నీరు పోస్తే గాలి స్తంభం పొట్టిదవుతుంది, కాబట్టి స్వరం పెరుగుతుంది.","sw.endBridge":"సైనికులు వంతెనలపై అడుగులు కలపకుండా నడుస్తారు, వారి కవాతు ఈ లయతో ఎప్పుడూ కలవకుండా.","sw.try":"ప్రయత్నించు: విధానం n ను 1 పెంచు, తరంగంపై మరో అస్పందన స్థానం కనిపించడం చూడు.",
  "name":"స్థిర తరంగాలు, అనునాదం (గొట్టాలు, తీగలు)",
  "fsub":"రెండు చివరలా బిగించిన తీగ లేదా రెండు చివరలా తెరిచిన గొట్టం: f = n v ÷ 2L · ఒక చివర మూసిన గొట్టం: f = (2n − 1) v ÷ 4L (బేసి అనుస్వరాలు మాత్రమే)",
  "idea":"తీగ లేదా గాలి స్తంభం రెండు చివరల నుంచి పరావర్తనం చెందిన తరంగం తనపైనే అధ్యారోపణం చెంది స్థిర తరంగాన్ని ఏర్పరుస్తుంది: కదలని అస్పందన స్థానాలు, అత్యధికంగా కదిలే ప్రస్పందన స్థానాలు. పొడవులో సరిగ్గా సరిపోయే తరంగదైర్ఘ్యాలే నిలుస్తాయి, కాబట్టి ప్రతి తీగకు, గొట్టానికి సొంత సహజ పౌనఃపున్యాలు ఉంటాయి. వాటిలో ఒకదానితో నెడితే అనునాదం జరుగుతుంది.",
  "p.sys":"వ్యవస్థ (|—| తీగ · ○—○ తెరిచిన గొట్టం · ●—○ మూసిన గొట్టం)","p.L":"పొడవు L","p.v":"తరంగ వేగం v","p.n":"విధానం n",
  "ex.flute":"🎶 వేణువు (తెరిచిన గొట్టం)","ex.guitar":"🎸 గిటార్ తీగ","ex.bottle":"🍾 సీసా మీద ఊదడం","ex.bridge":"🌉 ఊగే కాలిబాట వంతెన (సాధారణ)",
  "v.sys":"వ్యవస్థ","v.L":"పొడవు","v.v":"తరంగ వేగం","v.h":"అనుస్వర సంఖ్య","v.f":"పౌనఃపున్యం","v.f1":"ప్రాథమిక పౌనఃపున్యం f₁","v.na":"అస్పందన / ప్రస్పందన స్థానాలు",
  "s.s":"రెండు చివరలా బిగించిన తీగ","s.o":"రెండు చివరలా తెరిచిన గొట్టం","s.c":"ఒక చివర మూసిన గొట్టం",
  "t1":"విధానం n = {n}: λ = 2L ÷ n = {lam} m, కాబట్టి f = v ÷ λ = {f} Hz. ప్రాథమిక పౌనఃపున్యం {f1} Hz; మిగతావి దాని పూర్ణ గుణిజాలు.",
  "t1c":"మూసిన గొట్టం, విధానం n = {n} (అనుస్వరం {m}): λ = 4L ÷ {m} = {lam} m, f = {f} Hz. బేసి అనుస్వరాలే సరిపోతాయి; ప్రాథమిక పౌనఃపున్యం {f1} Hz.",
  "t2":"ఈ అమరికలో {N} అస్పందన స్థానాలు (కదలిక లేదు), {A} ప్రస్పందన స్థానాలు (అత్యధిక కదలిక) ఉన్నాయి. పక్కపక్క అస్పందన స్థానాల మధ్య దూరం λ ÷ 2 = {half} m.",
  "t3s":"అడగండి: గిటార్ తీగను ఫ్రెట్‌పై నొక్కితే స్వరం ఎందుకు పెరుగుతుంది? (కంపించే పొడవు L తగ్గుతుంది, λ తగ్గి f పెరుగుతుంది.)",
  "t3o":"అడగండి: అన్ని రంధ్రాలు మూస్తే వేణువు స్వరం ఎందుకు అతి తక్కువ? (కంపించే గాలి స్తంభం అతి పొడవు, కాబట్టి λ అతి పెద్దది, f అతి తక్కువ.)",
  "t3c":"అడగండి: సీసాలో నీరు పోస్తుంటే స్వరం ఎందుకు పెరుగుతుంది? (గాలి స్తంభం పొట్టిదవుతుంది, కాబట్టి తరంగదైర్ఘ్యం తగ్గుతుంది.)",
  "t4.flute":"వేలి రంధ్రం తెరిస్తే గాలి స్తంభం ముందే ముగుస్తుంది, స్వరం పెరుగుతుంది. సుమారు 40 cm పొడవు గల వేణువు అన్ని రంధ్రాలు మూసినప్పుడు సుమారు {f1} Hz పలుకుతుంది.",
  "t4.guitar":"తీగను మధ్యలో తేలికగా తాకి మీటండి: మధ్య బిందువు అస్పందన స్థానం అవుతుంది, రెండో అనుస్వరం వినిపిస్తుంది, {f1} Hz కంటే ఒక సప్తకం పైన.",
  "t4.bottle":"సీసా మూతి మీదుగా ఊదితే గాలి స్తంభం {f1} Hz వద్ద అనునాదం చెందుతుంది. చిన్న సీసాలు, ఎక్కువ నిండిన సీసాలు ఎక్కువ స్వరాన్ని ఇస్తాయి.",
  "t4.bridge":"సైనికులు వంతెనపై అడుగులు కలిపి నడవరు: సహజ పౌనఃపున్యంతో (ఇక్కడ సుమారు {f1} Hz) లయగా నడిస్తే వంతెన ప్రమాదకరంగా ఊగవచ్చు. ఇంజనీర్లు దీన్ని ఆపడానికి అవమందకాలు అమరుస్తారు.",
  "q1s":"బోర్డుపై: {L} m పొడవు తీగ, తరంగ వేగం {v} m/s, విధానం n = {n}. తీగ ఏ పౌనఃపున్యంతో కంపిస్తుంది?",
  "q1o":"బోర్డుపై: రెండు చివరలా తెరిచిన {L} m గొట్టం, ధ్వని వేగం {v} m/s, విధానం n = {n}. గొట్టం ఏ పౌనఃపున్యం పలుకుతుంది?",
  "q1c":"బోర్డుపై: ఒక చివర మూసిన {L} m గొట్టం, ధ్వని వేగం {v} m/s, విధానం n = {n}. గొట్టం ఏ పౌనఃపున్యం పలుకుతుంది?",
  "q2":"రెండు చివరలా బిగించిన {L} m తీగలో తరంగాలు {v} m/s వేగంతో వెళ్తాయి. అనుస్వర సంఖ్య {n} పౌనఃపున్యం కనుగొనండి.",
  "q3":"ఒక సీసాలో {L} m పొడవు గాలి స్తంభం ఉంది (కింద మూసి ఉంది). v = 340 m/s తీసుకుని దాని ప్రాథమిక పౌనఃపున్యం, తర్వాతి సాధ్యమైన పౌనఃపున్యం కనుగొనండి.",
  "q4":"రెండు చివరలా తెరిచిన గొట్టం ప్రాథమిక పౌనఃపున్యం {f} Hz కావాలంటే దాని పొడవు ఎంత ఉండాలి? (v = 340 m/s)",
  "s3b":"తర్వాతి సాధ్యమైన స్వరం (బేసి అనుస్వరాలే): 3f₁ = {f} Hz",
  "c.node":"అస్పందన","c.anti":"ప్రస్పందన","c.closed":"మూసిన చివర","c.open":"తెరిచిన చివర",
  "t5":"అధ్యారోపణం: రెండు తరంగాలు కలిసే చోట వాటి స్థానభ్రంశాలు కలుస్తాయి, y = y₁ + y₂. స్థిర తరంగం అంటే ఒక తరంగం, దాని పరావర్తనం కలిపినది: y = 2a sin(kx) cos(ωt), కాబట్టి అస్పందనాలు కదలవు, {half} m దూరంలో ఉంటాయి.","t6s":"పరావర్తనం: బిగించిన చివర (తీగ కట్టిన చివర్లు) తరంగం తలకిందులై తిరిగి వస్తుంది (π దశా మార్పు), కాబట్టి బిగించిన చివర ఎప్పుడూ అస్పందనం.","t6o":"పరావర్తనం: గొట్టం తెరిచిన చివర గాలి స్వేచ్ఛగా కదులుతుంది, కాబట్టి తరంగం తలకిందులు కాకుండా తిరిగి వస్తుంది, తెరిచిన చివర ప్రస్పందనం.","t6c":"పరావర్తనం: గొట్టం మూసిన చివర గాలి కదలలేదు, కాబట్టి తరంగం తలకిందులై తిరిగి వస్తుంది (π దశా మార్పు), ఆ చివర అస్పందనం; తెరిచిన చివర ప్రస్పందనం.","q5i":"{a} mm, {b} mm కంపన పరిమితులు గల రెండు తరంగాలు తీగపై ఒకే దశలో కలుస్తాయి. అవి కలిసేచోట కంపన పరిమితి ఎంత?","q5o":"{a} mm, {b} mm కంపన పరిమితులు గల రెండు తరంగాలు సరిగ్గా వ్యతిరేక దశలో కలుస్తాయి (శృంగంపై ద్రోణి). అవి కలిసేచోట కంపన పరిమితి ఎంత?","s5":"అధ్యారోపణం: స్థానభ్రంశాలు కలుస్తాయి (వ్యతిరేక దశలో ఒకటి రుణాత్మకం).","q6":"తీగపై స్థిర తరంగం y = {A} sin({k}x) cos(300t) cm (x మీటర్లలో). ప్రతి ప్రగామి తరంగం కంపన పరిమితి a, పక్కపక్క అస్పందనాల మధ్య దూరం కనుగొనండి.","s6":"పక్కపక్క అస్పందనాలు λ/2 దూరంలో ఉంటాయి."
 },
 ta:{
   "sw.wFlute":"புல்லாங்குழலின் காற்றுத் தம்பம்","sw.wGuitar":"ஒரு கிட்டார் கம்பி","sw.wBottle":"புட்டிக்குள் உள்ள காற்று","sw.wBridge":"ஒரு நடைபாலத்தின் தளம்","sw.wSys":"ஓர் அலை அமைப்பு","sw.swS":"இரு முனைகளிலும் கட்டப்பட்டது","sw.swO":"இரு முனைகளிலும் திறந்தது","sw.swC":"ஒரு முனையில் மூடி, மறு முனையில் திறந்தது","sw.intro":"{who}: நீளம் {L} m, அது {sw}. அலைகள் அதன் வழியே {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் செல்கின்றன.","sw.idea":"முனைகளுக்கு இடையே தெறிக்கும் அலை தன் சொந்த எதிரொளிப்பைச் சந்திக்கிறது. <b>சரியாகப் பொருந்தும்</b> அலைகள் மட்டுமே நிலையான வடிவத்தை, <b>நிலை அலையை</b>, உருவாக்குகின்றன; அதில் அசையாத புள்ளிகள் (கணுக்கள்), பெரிதாக அசையும் புள்ளிகள் (எதிர்க்கணுக்கள்) உள்ளன. அவையே அது இசைக்கக்கூடிய சுரங்கள்.","sw.closed1":"மூடிய குழாயில் ஒற்றை எண்ணிக்கையிலான கால்-அலைகள் மட்டுமே பொருந்தும். அதிர்வு முறை {n} இல் {m} கால்-அலைகள் பொருந்துகின்றன, எனவே ஒரு முழு அலையின் நீளம் 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.open1":"அதிர்வு முறை {n} இல் {n} அரை-அலைகள் பொருந்துகின்றன, எனவே ஒரு முழு அலையின் நீளம் 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.closedN":"மூடிய குழாயில் ஒற்றை எண்ணிக்கையிலான கால்-அலைகள் மட்டுமே பொருந்தும். அதிர்வு முறை {n} இல் {m} கால்-அலைகள் பொருந்துகின்றன, எனவே ஒரு முழு அலையின் நீளம் 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.openN":"அதிர்வு முறை {n} இல் {n} அரை-அலைகள் பொருந்துகின்றன, எனவே ஒரு முழு அலையின் நீளம் 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.lowSway":"மிக மெதுவான ஆட்டம்","sw.lowNote":"மிகத் தாழ்ந்த சுரம்","sw.freq11":"அதிர்வெண் = வேகம் ÷ அலைநீளம் = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (வினாடிக்கு அதிர்வுகள்). வடிவத்தில் {nodes} கணுக்களும் {anti} எதிர்க்கணுக்களும் உள்ளன; {low} (அதிர்வு முறை 1) {f1} Hz.","sw.freq1N":"அதிர்வெண் = வேகம் ÷ அலைநீளம் = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (வினாடிக்கு அதிர்வுகள்). வடிவத்தில் {nodes} கணுக்களும் {anti} எதிர்க்கணுக்களும் உள்ளன; {low} (அதிர்வு முறை 1) {f1} Hz.","sw.freqN1":"அதிர்வெண் = வேகம் ÷ அலைநீளம் = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (வினாடிக்கு அதிர்வுகள்). வடிவத்தில் {nodes} கணுக்களும் {anti} எதிர்க்கணுக்களும் உள்ளன; {low} (அதிர்வு முறை 1) {f1} Hz.","sw.freqNN":"அதிர்வெண் = வேகம் ÷ அலைநீளம் = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (வினாடிக்கு அதிர்வுகள்). வடிவத்தில் {nodes} கணுக்களும் {anti} எதிர்க்கணுக்களும் உள்ளன; {low} (அதிர்வு முறை 1) {f1} Hz.","sw.gas":"காற்றில் ஒலி சுமார் 340 m/s வேகத்தில் செல்கிறது, எனவே இந்த வேகத்துக்கு வேறு வாயு தேவை: இது வெறும் கற்பனை.","sw.low20":"இது நம் காதுகளுக்கு மிகத் தாழ்வு (சுமார் 20 Hz க்குக் கீழ்).","sw.high20k":"இது நம் காதுகளுக்கு மிக உயர்வு (சுமார் 20,000 Hz க்கு மேல்).","sw.longG":"அவ்வளவு நீளமான கிட்டார் கம்பி வெறும் கற்பனை.","sw.longF":"அவ்வளவு நீளமான புல்லாங்குழல் வெறும் கற்பனை.","sw.longB":"அவ்வளவு நீளமான புட்டி வெறும் கற்பனை.","sw.endFlute":"விரல் துளையைத் திறந்தால் காற்றுத் தம்பம் முன்பே முடிகிறது, எனவே சுரம் உயர்கிறது.","sw.endGuitar":"கம்பியை ஒரு மெட்டில் அழுத்தினால் அது குட்டையாகிறது, எனவே சுரம் உயர்கிறது.","sw.endBottle":"நீர் ஊற்றினால் காற்றுத் தம்பம் குட்டையாகிறது, எனவே சுரம் உயர்கிறது.","sw.endBridge":"படைவீரர்கள் பாலங்களில் அடி சேர்த்து நடப்பதில்லை, அவர்களின் அணிவகுப்பு இந்தத் தாளத்துடன் ஒருபோதும் பொருந்தக்கூடாது என்பதற்காக.","sw.try":"செய்து பார்: அதிர்வு முறை n ஐ 1 உயர்த்தி, அலையில் இன்னொரு கணு தோன்றுவதைப் பார்.",
  "name":"நிலை அலைகள், ஒத்ததிர்வு (குழாய்கள், கம்பிகள்)",
  "fsub":"இரு முனைகளும் கட்டிய கம்பி அல்லது இரு முனைகளும் திறந்த குழாய்: f = n v ÷ 2L · ஒரு முனை மூடிய குழாய்: f = (2n − 1) v ÷ 4L (ஒற்றைச் சீரிசைகள் மட்டும்)",
  "idea":"கம்பி அல்லது காற்றுத் தம்பத்தின் இரு முனைகளிலும் எதிரொளிக்கும் அலை தன்மீதே மேற்பொருந்தி நிலை அலையை உருவாக்குகிறது: அசையாத கணுக்கள், மிக அதிகம் அசையும் எதிர்க்கணுக்கள். நீளத்தில் சரியாகப் பொருந்தும் அலைநீளங்கள் மட்டுமே நிலைக்கின்றன; எனவே ஒவ்வொரு கம்பிக்கும் குழாய்க்கும் தனி இயல்பு அதிர்வெண்கள் உண்டு. அவற்றில் ஒன்றில் தூண்டினால் ஒத்ததிர்வு ஏற்படுகிறது.",
  "p.sys":"அமைப்பு (|—| கம்பி · ○—○ திறந்த குழாய் · ●—○ மூடிய குழாய்)","p.L":"நீளம் L","p.v":"அலை வேகம் v","p.n":"அதிர்வு முறை n",
  "ex.flute":"🎶 புல்லாங்குழல் (திறந்த குழாய்)","ex.guitar":"🎸 கிட்டார் கம்பி","ex.bottle":"🍾 பாட்டிலின் மேல் ஊதுதல்","ex.bridge":"🌉 அசையும் நடைபாலம் (பொது)",
  "v.sys":"அமைப்பு","v.L":"நீளம்","v.v":"அலை வேகம்","v.h":"சீரிசை எண்","v.f":"அதிர்வெண்","v.f1":"அடிப்படை அதிர்வெண் f₁","v.na":"கணுக்கள் / எதிர்க்கணுக்கள்",
  "s.s":"இரு முனைகளும் கட்டிய கம்பி","s.o":"இரு முனைகளும் திறந்த குழாய்","s.c":"ஒரு முனை மூடிய குழாய்",
  "t1":"முறை n = {n}: λ = 2L ÷ n = {lam} m, எனவே f = v ÷ λ = {f} Hz. அடிப்படை அதிர்வெண் {f1} Hz; மற்றவை அதன் முழு மடங்குகள்.",
  "t1c":"மூடிய குழாய், முறை n = {n} (சீரிசை {m}): λ = 4L ÷ {m} = {lam} m, f = {f} Hz. ஒற்றைச் சீரிசைகள் மட்டுமே பொருந்தும்; அடிப்படை அதிர்வெண் {f1} Hz.",
  "t2":"இந்த அமைப்பில் {N} கணுக்கள் (அசைவில்லை), {A} எதிர்க்கணுக்கள் (அதிக அசைவு) உள்ளன. அடுத்தடுத்த கணுக்களுக்கு இடையே λ ÷ 2 = {half} m.",
  "t3s":"கேளுங்கள்: கிட்டார் கம்பியை ஃப்ரெட்டில் அழுத்தினால் சுருதி ஏன் உயர்கிறது? (அதிரும் நீளம் L குறைகிறது, λ குறைந்து f அதிகரிக்கிறது.)",
  "t3o":"கேளுங்கள்: எல்லாத் துளைகளையும் மூடினால் புல்லாங்குழல் ஏன் மிகத் தாழ்ந்து ஒலிக்கிறது? (அதிரும் காற்றுத் தம்பம் மிக நீளம்; λ மிகப் பெரிது, f மிகக் குறைவு.)",
  "t3c":"கேளுங்கள்: பாட்டிலில் நீர் ஊற்றும்போது சுருதி ஏன் உயர்கிறது? (காற்றுத் தம்பம் குறுகுகிறது, எனவே அலைநீளம் குறைகிறது.)",
  "t4.flute":"விரல் துளையைத் திறந்தால் காற்றுத் தம்பம் முன்னரே முடிந்து சுருதி உயர்கிறது. சுமார் 40 cm நீளப் புல்லாங்குழல் எல்லாத் துளைகளும் மூடியபோது சுமார் {f1} Hz ஒலிக்கிறது.",
  "t4.guitar":"கம்பியை நடுவில் மெதுவாகத் தொட்டு மீட்டுங்கள்: நடுப்புள்ளி கணுவாகி இரண்டாம் சீரிசை கேட்கிறது, {f1} Hz ஐ விட ஒரு எண்மம் மேலே.",
  "t4.bottle":"பாட்டில் வாயின் மேல் ஊதினால் காற்றுத் தம்பம் {f1} Hz இல் ஒத்ததிர்கிறது. சிறிய அல்லது அதிகம் நிரம்பிய பாட்டில்கள் உயர்ந்த சுருதி தருகின்றன.",
  "t4.bridge":"படைவீரர்கள் பாலத்தில் ஒரே தாளத்தில் நடப்பதில்லை: இயல்பு அதிர்வெண்ணுடன் (இங்கே சுமார் {f1} Hz) இணைந்து நடந்தால் பாலம் ஆபத்தாக அசையலாம். பொறியாளர்கள் அதைத் தடுக்கத் தணிப்பான்களைப் பொருத்துகின்றனர்.",
  "q1s":"பலகையில்: {L} m நீளக் கம்பி, அலை வேகம் {v} m/s, முறை n = {n}. அது எந்த அதிர்வெண்ணில் அதிரும்?",
  "q1o":"பலகையில்: இரு முனைகளும் திறந்த {L} m குழாய், ஒலி வேகம் {v} m/s, முறை n = {n}. அது எந்த அதிர்வெண்ணை ஒலிக்கும்?",
  "q1c":"பலகையில்: ஒரு முனை மூடிய {L} m குழாய், ஒலி வேகம் {v} m/s, முறை n = {n}. அது எந்த அதிர்வெண்ணை ஒலிக்கும்?",
  "q2":"இரு முனைகளும் கட்டிய {L} m கம்பியில் அலைகள் {v} m/s வேகத்தில் செல்கின்றன. சீரிசை எண் {n} இன் அதிர்வெண்ணைக் காண்க.",
  "q3":"ஒரு பாட்டிலில் {L} m நீளக் காற்றுத் தம்பம் உள்ளது (அடியில் மூடியது). v = 340 m/s எனில் அதன் அடிப்படை அதிர்வெண்ணையும் அடுத்த சாத்தியமான அதிர்வெண்ணையும் காண்க.",
  "q4":"இரு முனைகளும் திறந்த குழாய் {f} Hz அடிப்படை அதிர்வெண் தர அதன் நீளம் என்ன? (v = 340 m/s)",
  "s3b":"அடுத்த சாத்தியமான சுருதி (ஒற்றைச் சீரிசைகள் மட்டும்): 3f₁ = {f} Hz",
  "c.node":"கணு","c.anti":"எதிர்க்கணு","c.closed":"மூடிய முனை","c.open":"திறந்த முனை",
  "t5":"மேற்பொருந்துதல்: இரு அலைகள் சந்திக்கும் இடத்தில் அவற்றின் இடப்பெயர்ச்சிகள் கூடுகின்றன, y = y₁ + y₂. நிலையான அலை என்பது ஓர் அலையும் அதன் எதிரொளிப்பும் சேர்ந்தது: y = 2a sin(kx) cos(ωt), எனவே கணுக்கள் நகராமல் {half} m இடைவெளியில் உள்ளன.","t6s":"எதிரொளிப்பு: கட்டிய முனையில் (கம்பியின் இறுக்கிய முனைகள்) அலை தலைகீழாகத் திரும்புகிறது (π கட்ட மாற்றம்), எனவே கட்டிய முனை எப்போதும் கணு.","t6o":"எதிரொளிப்பு: குழாயின் திறந்த முனையில் காற்று தாராளமாக நகரும், எனவே அலை தலைகீழாகாமல் திரும்புகிறது, திறந்த முனை எதிர்க்கணு.","t6c":"எதிரொளிப்பு: குழாயின் மூடிய முனையில் காற்று நகர முடியாது, எனவே அலை தலைகீழாகத் திரும்புகிறது (π கட்ட மாற்றம்), அந்த முனை கணு; திறந்த முனை எதிர்க்கணு.","q5i":"{a} mm, {b} mm வீச்சுள்ள இரு அலைகள் கம்பியில் ஒரே கட்டத்தில் சந்திக்கின்றன. அவை மேற்பொருந்தும் இடத்தில் வீச்சு என்ன?","q5o":"{a} mm, {b} mm வீச்சுள்ள இரு அலைகள் சரியாக எதிர்க் கட்டத்தில் சந்திக்கின்றன (முகட்டின் மீது அகடு). அவை மேற்பொருந்தும் இடத்தில் வீச்சு என்ன?","s5":"மேற்பொருந்துதல்: இடப்பெயர்ச்சிகள் கூடுகின்றன (எதிர்க் கட்டத்தில் ஒன்று எதிர்க்குறி).","q6":"கம்பியில் நிலையான அலை y = {A} sin({k}x) cos(300t) cm (x மீட்டரில்). ஒவ்வொரு முன்னேறும் அலையின் வீச்சு a, அடுத்தடுத்த கணுக்களுக்கு இடையிலான தொலைவு ஆகியவற்றைக் காண்க.","s6":"அடுத்தடுத்த கணுக்கள் λ/2 இடைவெளியில் உள்ளன."
 },
 kn:{
   "sw.wFlute":"ಕೊಳಲಿನ ಗಾಳಿ ಸ್ತಂಭ","sw.wGuitar":"ಗಿಟಾರ್‌ನ ಒಂದು ತಂತಿ","sw.wBottle":"ಬಾಟಲಿಯೊಳಗಿನ ಗಾಳಿ","sw.wBridge":"ಪಾದಚಾರಿ ಸೇತುವೆಯ ಹಾಸು","sw.wSys":"ಒಂದು ತರಂಗ ವ್ಯವಸ್ಥೆ","sw.swS":"ಎರಡೂ ತುದಿಗಳಲ್ಲಿ ಬಿಗಿದದ್ದು","sw.swO":"ಎರಡೂ ತುದಿಗಳಲ್ಲಿ ತೆರೆದದ್ದು","sw.swC":"ಒಂದು ತುದಿಯಲ್ಲಿ ಮುಚ್ಚಿ ಇನ್ನೊಂದರಲ್ಲಿ ತೆರೆದದ್ದು","sw.intro":"{who}: ಉದ್ದ {L} m, ಅದು {sw}. ತರಂಗಗಳು ಅದರ ಉದ್ದಕ್ಕೂ {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ.","sw.idea":"ತುದಿಗಳ ನಡುವೆ ಪುಟಿಯುವ ತರಂಗ ತನ್ನದೇ ಪ್ರತಿಫಲನವನ್ನು ಸಂಧಿಸುತ್ತದೆ. <b>ಸರಿಯಾಗಿ ಹೊಂದುವ</b> ತರಂಗಗಳು ಮಾತ್ರ ಸ್ಥಿರ ಮಾದರಿ, <b>ನಿಂತ ತರಂಗ</b>, ಮಾಡುತ್ತವೆ; ಅದರಲ್ಲಿ ಚಲಿಸದ ಬಿಂದುಗಳು (ನಿಸ್ಪಂದಗಳು) ಮತ್ತು ತುಂಬಾ ಅಲುಗಾಡುವ ಬಿಂದುಗಳು (ಪ್ರಸ್ಪಂದಗಳು) ಇರುತ್ತವೆ. ಅವೇ ಅದು ನುಡಿಸಬಲ್ಲ ಸ್ವರಗಳು.","sw.closed1":"ಮುಚ್ಚಿದ ಕೊಳವೆಯಲ್ಲಿ ಬೆಸ ಸಂಖ್ಯೆಯ ಕಾಲು-ತರಂಗಗಳು ಮಾತ್ರ ಹೊಂದುತ್ತವೆ. ಕಂಪನ ವಿಧ {n} ರಲ್ಲಿ {m} ಕಾಲು-ತರಂಗಗಳು ಹೊಂದುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದು ಪೂರ್ಣ ತರಂಗದ ಉದ್ದ 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.open1":"ಕಂಪನ ವಿಧ {n} ರಲ್ಲಿ {n} ಅರ್ಧ-ತರಂಗಗಳು ಹೊಂದುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದು ಪೂರ್ಣ ತರಂಗದ ಉದ್ದ 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.closedN":"ಮುಚ್ಚಿದ ಕೊಳವೆಯಲ್ಲಿ ಬೆಸ ಸಂಖ್ಯೆಯ ಕಾಲು-ತರಂಗಗಳು ಮಾತ್ರ ಹೊಂದುತ್ತವೆ. ಕಂಪನ ವಿಧ {n} ರಲ್ಲಿ {m} ಕಾಲು-ತರಂಗಗಳು ಹೊಂದುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದು ಪೂರ್ಣ ತರಂಗದ ಉದ್ದ 4 × {L} ÷ {m} {eqc} <b>{lam} m</b>.","sw.openN":"ಕಂಪನ ವಿಧ {n} ರಲ್ಲಿ {n} ಅರ್ಧ-ತರಂಗಗಳು ಹೊಂದುತ್ತವೆ, ಆದ್ದರಿಂದ ಒಂದು ಪೂರ್ಣ ತರಂಗದ ಉದ್ದ 2 × {L} ÷ {n} {eqo} <b>{lam} m</b>.","sw.lowSway":"ಅತಿ ನಿಧಾನದ ತೂಗಾಟ","sw.lowNote":"ಅತಿ ತಗ್ಗಿನ ಸ್ವರ","sw.freq11":"ಆವರ್ತನ = ವೇಗ ÷ ತರಂಗದೂರ = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (ಸೆಕೆಂಡಿಗೆ ಕಂಪನಗಳು). ಮಾದರಿಯಲ್ಲಿ {nodes} ನಿಸ್ಪಂದಗಳು ಮತ್ತು {anti} ಪ್ರಸ್ಪಂದಗಳು ಇವೆ; {low} (ಕಂಪನ ವಿಧ 1) {f1} Hz.","sw.freq1N":"ಆವರ್ತನ = ವೇಗ ÷ ತರಂಗದೂರ = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (ಸೆಕೆಂಡಿಗೆ ಕಂಪನಗಳು). ಮಾದರಿಯಲ್ಲಿ {nodes} ನಿಸ್ಪಂದಗಳು ಮತ್ತು {anti} ಪ್ರಸ್ಪಂದಗಳು ಇವೆ; {low} (ಕಂಪನ ವಿಧ 1) {f1} Hz.","sw.freqN1":"ಆವರ್ತನ = ವೇಗ ÷ ತರಂಗದೂರ = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (ಸೆಕೆಂಡಿಗೆ ಕಂಪನಗಳು). ಮಾದರಿಯಲ್ಲಿ {nodes} ನಿಸ್ಪಂದಗಳು ಮತ್ತು {anti} ಪ್ರಸ್ಪಂದಗಳು ಇವೆ; {low} (ಕಂಪನ ವಿಧ 1) {f1} Hz.","sw.freqNN":"ಆವರ್ತನ = ವೇಗ ÷ ತರಂಗದೂರ = {v} ÷ {lam} {eqf} <b>{f} Hz</b> (ಸೆಕೆಂಡಿಗೆ ಕಂಪನಗಳು). ಮಾದರಿಯಲ್ಲಿ {nodes} ನಿಸ್ಪಂದಗಳು ಮತ್ತು {anti} ಪ್ರಸ್ಪಂದಗಳು ಇವೆ; {low} (ಕಂಪನ ವಿಧ 1) {f1} Hz.","sw.gas":"ಗಾಳಿಯಲ್ಲಿ ಶಬ್ದ ಸುಮಾರು 340 m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ವೇಗಕ್ಕೆ ಬೇರೆ ಅನಿಲ ಬೇಕು: ಇದು ಕೇವಲ ಕಲ್ಪನೆ.","sw.low20":"ಇದು ನಮ್ಮ ಕಿವಿಗಳಿಗೆ ತುಂಬಾ ತಗ್ಗು (ಸುಮಾರು 20 Hz ಗಿಂತ ಕಡಿಮೆ).","sw.high20k":"ಇದು ನಮ್ಮ ಕಿವಿಗಳಿಗೆ ತುಂಬಾ ಎತ್ತರ (ಸುಮಾರು 20,000 Hz ಗಿಂತ ಹೆಚ್ಚು).","sw.longG":"ಅಷ್ಟು ಉದ್ದದ ಗಿಟಾರ್ ತಂತಿ ಕೇವಲ ಕಲ್ಪನೆ.","sw.longF":"ಅಷ್ಟು ಉದ್ದದ ಕೊಳಲು ಕೇವಲ ಕಲ್ಪನೆ.","sw.longB":"ಅಷ್ಟು ಉದ್ದದ ಬಾಟಲಿ ಕೇವಲ ಕಲ್ಪನೆ.","sw.endFlute":"ಬೆರಳಿನ ರಂಧ್ರ ತೆರೆದರೆ ಗಾಳಿ ಸ್ತಂಭ ಬೇಗ ಮುಗಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ವರ ಏರುತ್ತದೆ.","sw.endGuitar":"ತಂತಿಯನ್ನು ಫ್ರೆಟ್ ಮೇಲೆ ಒತ್ತಿದರೆ ಅದು ಗಿಡ್ಡವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ವರ ಏರುತ್ತದೆ.","sw.endBottle":"ನೀರು ಸುರಿದರೆ ಗಾಳಿ ಸ್ತಂಭ ಗಿಡ್ಡವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸ್ವರ ಏರುತ್ತದೆ.","sw.endBridge":"ಸೈನಿಕರು ಸೇತುವೆಗಳ ಮೇಲೆ ಹೆಜ್ಜೆ ಮುರಿದು ನಡೆಯುತ್ತಾರೆ, ಅವರ ಕವಾಯತು ಈ ಲಯಕ್ಕೆ ಎಂದಿಗೂ ಹೊಂದದಂತೆ.","sw.try":"ಮಾಡಿ ನೋಡು: ಕಂಪನ ವಿಧ n ಅನ್ನು 1 ಹೆಚ್ಚಿಸು, ತರಂಗದ ಮೇಲೆ ಇನ್ನೊಂದು ನಿಸ್ಪಂದ ಕಾಣಿಸುವುದನ್ನು ನೋಡು.",
  "name":"ನಿಂತ ತರಂಗಗಳು ಮತ್ತು ಅನುರಣನ (ಕೊಳವೆಗಳು, ತಂತಿಗಳು)",
  "fsub":"ಎರಡೂ ತುದಿ ಬಿಗಿದ ತಂತಿ ಅಥವಾ ಎರಡೂ ತುದಿ ತೆರೆದ ಕೊಳವೆ: f = n v ÷ 2L · ಒಂದು ತುದಿ ಮುಚ್ಚಿದ ಕೊಳವೆ: f = (2n − 1) v ÷ 4L (ಬೆಸ ಅನುಸ್ವರಗಳು ಮಾತ್ರ)",
  "idea":"ತಂತಿ ಅಥವಾ ಗಾಳಿ ಸ್ತಂಭದ ಎರಡೂ ತುದಿಗಳಿಂದ ಪ್ರತಿಫಲಿಸಿದ ತರಂಗ ತನ್ನ ಮೇಲೆಯೇ ಅಧ್ಯಾರೋಪಿಸಿ ನಿಂತ ತರಂಗವನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ: ಚಲಿಸದ ನಿಸ್ಪಂದಗಳು ಮತ್ತು ಅತಿ ಹೆಚ್ಚು ಚಲಿಸುವ ಪ್ರಸ್ಪಂದಗಳು. ಉದ್ದಕ್ಕೆ ಸರಿಯಾಗಿ ಹೊಂದುವ ತರಂಗದೂರಗಳು ಮಾತ್ರ ನಿಲ್ಲುತ್ತವೆ; ಆದ್ದರಿಂದ ಪ್ರತಿ ತಂತಿ, ಕೊಳವೆಗೆ ತನ್ನದೇ ಸ್ವಾಭಾವಿಕ ಆವೃತ್ತಿಗಳಿವೆ. ಅವುಗಳಲ್ಲಿ ಒಂದರಲ್ಲಿ ತಳ್ಳಿದರೆ ಅನುರಣನ ಉಂಟಾಗುತ್ತದೆ.",
  "p.sys":"ವ್ಯವಸ್ಥೆ (|—| ತಂತಿ · ○—○ ತೆರೆದ ಕೊಳವೆ · ●—○ ಮುಚ್ಚಿದ ಕೊಳವೆ)","p.L":"ಉದ್ದ L","p.v":"ತರಂಗ ವೇಗ v","p.n":"ಕಂಪನ ವಿಧ n",
  "ex.flute":"🎶 ಕೊಳಲು (ತೆರೆದ ಕೊಳವೆ)","ex.guitar":"🎸 ಗಿಟಾರ್ ತಂತಿ","ex.bottle":"🍾 ಬಾಟಲಿಯ ಮೇಲೆ ಊದುವುದು","ex.bridge":"🌉 ತೂಗಾಡುವ ಕಾಲುಸೇತುವೆ (ಸಾಮಾನ್ಯ)",
  "v.sys":"ವ್ಯವಸ್ಥೆ","v.L":"ಉದ್ದ","v.v":"ತರಂಗ ವೇಗ","v.h":"ಅನುಸ್ವರ ಸಂಖ್ಯೆ","v.f":"ಆವೃತ್ತಿ","v.f1":"ಮೂಲ ಆವೃತ್ತಿ f₁","v.na":"ನಿಸ್ಪಂದ / ಪ್ರಸ್ಪಂದ",
  "s.s":"ಎರಡೂ ತುದಿ ಬಿಗಿದ ತಂತಿ","s.o":"ಎರಡೂ ತುದಿ ತೆರೆದ ಕೊಳವೆ","s.c":"ಒಂದು ತುದಿ ಮುಚ್ಚಿದ ಕೊಳವೆ",
  "t1":"ವಿಧ n = {n}: λ = 2L ÷ n = {lam} m, ಆದ್ದರಿಂದ f = v ÷ λ = {f} Hz. ಮೂಲ ಆವೃತ್ತಿ {f1} Hz; ಉಳಿದವು ಅದರ ಪೂರ್ಣ ಗುಣಕಗಳು.",
  "t1c":"ಮುಚ್ಚಿದ ಕೊಳವೆ, ವಿಧ n = {n} (ಅನುಸ್ವರ {m}): λ = 4L ÷ {m} = {lam} m, f = {f} Hz. ಬೆಸ ಅನುಸ್ವರಗಳು ಮಾತ್ರ ಹೊಂದುತ್ತವೆ; ಮೂಲ ಆವೃತ್ತಿ {f1} Hz.",
  "t2":"ಈ ಮಾದರಿಯಲ್ಲಿ {N} ನಿಸ್ಪಂದಗಳು (ಚಲನೆ ಇಲ್ಲ) ಮತ್ತು {A} ಪ್ರಸ್ಪಂದಗಳು (ಅತಿ ಹೆಚ್ಚು ಚಲನೆ) ಇವೆ. ಪಕ್ಕದ ನಿಸ್ಪಂದಗಳ ನಡುವಿನ ದೂರ λ ÷ 2 = {half} m.",
  "t3s":"ಕೇಳಿ: ಗಿಟಾರ್ ತಂತಿಯನ್ನು ಫ್ರೆಟ್ ಮೇಲೆ ಒತ್ತಿದರೆ ಸ್ವರ ಏಕೆ ಏರುತ್ತದೆ? (ಕಂಪಿಸುವ ಉದ್ದ L ಕಡಿಮೆಯಾಗುತ್ತದೆ, λ ಚಿಕ್ಕದಾಗಿ f ಹೆಚ್ಚುತ್ತದೆ.)",
  "t3o":"ಕೇಳಿ: ಎಲ್ಲ ರಂಧ್ರ ಮುಚ್ಚಿದಾಗ ಕೊಳಲಿನ ಸ್ವರ ಏಕೆ ಅತಿ ತಗ್ಗು? (ಕಂಪಿಸುವ ಗಾಳಿ ಸ್ತಂಭ ಅತಿ ಉದ್ದ; λ ಅತಿ ದೊಡ್ಡದು, f ಅತಿ ಕಡಿಮೆ.)",
  "t3c":"ಕೇಳಿ: ಬಾಟಲಿಗೆ ನೀರು ತುಂಬುತ್ತಾ ಹೋದಂತೆ ಸ್ವರ ಏಕೆ ಏರುತ್ತದೆ? (ಗಾಳಿ ಸ್ತಂಭ ಗಿಡ್ಡವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ತರಂಗದೂರ ಕಡಿಮೆಯಾಗುತ್ತದೆ.)",
  "t4.flute":"ಬೆರಳ ರಂಧ್ರ ತೆರೆದರೆ ಗಾಳಿ ಸ್ತಂಭ ಬೇಗ ಮುಗಿದು ಸ್ವರ ಏರುತ್ತದೆ. ಸುಮಾರು 40 cm ಉದ್ದದ ಕೊಳಲು ಎಲ್ಲ ರಂಧ್ರ ಮುಚ್ಚಿದಾಗ ಸುಮಾರು {f1} Hz ನುಡಿಸುತ್ತದೆ.",
  "t4.guitar":"ತಂತಿಯನ್ನು ಮಧ್ಯದಲ್ಲಿ ಹಗುರವಾಗಿ ಮುಟ್ಟಿ ಮೀಟಿ: ಮಧ್ಯಬಿಂದು ನಿಸ್ಪಂದವಾಗಿ ಎರಡನೇ ಅನುಸ್ವರ ಕೇಳುತ್ತದೆ, {f1} Hz ಗಿಂತ ಒಂದು ಸಪ್ತಕ ಮೇಲೆ.",
  "t4.bottle":"ಬಾಟಲಿಯ ಬಾಯಿಯ ಮೇಲೆ ಊದಿದರೆ ಗಾಳಿ ಸ್ತಂಭ {f1} Hz ನಲ್ಲಿ ಅನುರಣಿಸುತ್ತದೆ. ಚಿಕ್ಕ ಅಥವಾ ಹೆಚ್ಚು ತುಂಬಿದ ಬಾಟಲಿಗಳು ಎತ್ತರದ ಸ್ವರ ನೀಡುತ್ತವೆ.",
  "t4.bridge":"ಸೈನಿಕರು ಸೇತುವೆಯ ಮೇಲೆ ಹೆಜ್ಜೆ ಸೇರಿಸಿ ನಡೆಯುವುದಿಲ್ಲ: ಸ್ವಾಭಾವಿಕ ಆವೃತ್ತಿಯ (ಇಲ್ಲಿ ಸುಮಾರು {f1} Hz) ತಾಳದಲ್ಲಿ ನಡೆದರೆ ಸೇತುವೆ ಅಪಾಯಕಾರಿಯಾಗಿ ತೂಗಾಡಬಹುದು. ಎಂಜಿನಿಯರ್‌ಗಳು ಅದನ್ನು ತಡೆಯಲು ಅವಮಂದಕಗಳನ್ನು ಅಳವಡಿಸುತ್ತಾರೆ.",
  "q1s":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {L} m ಉದ್ದದ ತಂತಿ, ತರಂಗ ವೇಗ {v} m/s, ವಿಧ n = {n}. ಅದು ಯಾವ ಆವೃತ್ತಿಯಲ್ಲಿ ಕಂಪಿಸುತ್ತದೆ?",
  "q1o":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಎರಡೂ ತುದಿ ತೆರೆದ {L} m ಕೊಳವೆ, ಧ್ವನಿ ವೇಗ {v} m/s, ವಿಧ n = {n}. ಅದು ಯಾವ ಆವೃತ್ತಿ ನುಡಿಸುತ್ತದೆ?",
  "q1c":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಒಂದು ತುದಿ ಮುಚ್ಚಿದ {L} m ಕೊಳವೆ, ಧ್ವನಿ ವೇಗ {v} m/s, ವಿಧ n = {n}. ಅದು ಯಾವ ಆವೃತ್ತಿ ನುಡಿಸುತ್ತದೆ?",
  "q2":"ಎರಡೂ ತುದಿ ಬಿಗಿದ {L} m ತಂತಿಯಲ್ಲಿ ತರಂಗಗಳು {v} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ. ಅನುಸ್ವರ ಸಂಖ್ಯೆ {n} ರ ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಬಾಟಲಿಯಲ್ಲಿ {L} m ಉದ್ದದ ಗಾಳಿ ಸ್ತಂಭವಿದೆ (ಕೆಳಗೆ ಮುಚ್ಚಿದೆ). v = 340 m/s ಆದರೆ ಅದರ ಮೂಲ ಆವೃತ್ತಿ ಮತ್ತು ಮುಂದಿನ ಸಾಧ್ಯ ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಎರಡೂ ತುದಿ ತೆರೆದ ಕೊಳವೆಯ ಮೂಲ ಆವೃತ್ತಿ {f} Hz ಆಗಲು ಅದರ ಉದ್ದ ಎಷ್ಟಿರಬೇಕು? (v = 340 m/s)",
  "s3b":"ಮುಂದಿನ ಸಾಧ್ಯ ಸ್ವರ (ಬೆಸ ಅನುಸ್ವರಗಳು ಮಾತ್ರ): 3f₁ = {f} Hz",
  "c.node":"ನಿಸ್ಪಂದ","c.anti":"ಪ್ರಸ್ಪಂದ","c.closed":"ಮುಚ್ಚಿದ ತುದಿ","c.open":"ತೆರೆದ ತುದಿ",
  "t5":"ಅಧ್ಯಾರೋಪಣ: ಎರಡು ತರಂಗಗಳು ಸೇರುವಲ್ಲಿ ಅವುಗಳ ಸ್ಥಾನಪಲ್ಲಟಗಳು ಕೂಡುತ್ತವೆ, y = y₁ + y₂. ನಿಂತ ತರಂಗ ಎಂದರೆ ಒಂದು ತರಂಗ ಮತ್ತು ಅದರ ಪ್ರತಿಫಲನ ಸೇರಿದ್ದು: y = 2a sin(kx) cos(ωt), ಆದ್ದರಿಂದ ನಿಸ್ಪಂದಗಳು ಚಲಿಸದೆ {half} m ಅಂತರದಲ್ಲಿರುತ್ತವೆ.","t6s":"ಪ್ರತಿಫಲನ: ಬಿಗಿದ ತುದಿಯಲ್ಲಿ (ತಂತಿಯ ಕಟ್ಟಿದ ತುದಿಗಳು) ತರಂಗ ತಲೆಕೆಳಗಾಗಿ ಮರಳುತ್ತದೆ (π ಹಂತ ಬದಲಾವಣೆ), ಆದ್ದರಿಂದ ಬಿಗಿದ ತುದಿ ಯಾವಾಗಲೂ ನಿಸ್ಪಂದ.","t6o":"ಪ್ರತಿಫಲನ: ಕೊಳವೆಯ ತೆರೆದ ತುದಿಯಲ್ಲಿ ಗಾಳಿ ಸ್ವತಂತ್ರವಾಗಿ ಚಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ತರಂಗ ತಲೆಕೆಳಗಾಗದೆ ಮರಳುತ್ತದೆ, ತೆರೆದ ತುದಿ ಪ್ರಸ್ಪಂದ.","t6c":"ಪ್ರತಿಫಲನ: ಕೊಳವೆಯ ಮುಚ್ಚಿದ ತುದಿಯಲ್ಲಿ ಗಾಳಿ ಚಲಿಸಲಾರದು, ಆದ್ದರಿಂದ ತರಂಗ ತಲೆಕೆಳಗಾಗಿ ಮರಳುತ್ತದೆ (π ಹಂತ ಬದಲಾವಣೆ), ಆ ತುದಿ ನಿಸ್ಪಂದ; ತೆರೆದ ತುದಿ ಪ್ರಸ್ಪಂದ.","q5i":"{a} mm ಮತ್ತು {b} mm ಕಂಪನ ವಿಸ್ತಾರದ ಎರಡು ತರಂಗಗಳು ತಂತಿಯ ಮೇಲೆ ಒಂದೇ ಹಂತದಲ್ಲಿ ಸೇರುತ್ತವೆ. ಅವು ಸೇರುವಲ್ಲಿ ಕಂಪನ ವಿಸ್ತಾರ ಎಷ್ಟು?","q5o":"{a} mm ಮತ್ತು {b} mm ಕಂಪನ ವಿಸ್ತಾರದ ಎರಡು ತರಂಗಗಳು ಸರಿಯಾಗಿ ವಿರುದ್ಧ ಹಂತದಲ್ಲಿ ಸೇರುತ್ತವೆ (ಶೃಂಗದ ಮೇಲೆ ತಗ್ಗು). ಅವು ಸೇರುವಲ್ಲಿ ಕಂಪನ ವಿಸ್ತಾರ ಎಷ್ಟು?","s5":"ಅಧ್ಯಾರೋಪಣ: ಸ್ಥಾನಪಲ್ಲಟಗಳು ಕೂಡುತ್ತವೆ (ವಿರುದ್ಧ ಹಂತದಲ್ಲಿ ಒಂದು ಋಣಾತ್ಮಕ).","q6":"ತಂತಿಯ ಮೇಲಿನ ನಿಂತ ತರಂಗ y = {A} sin({k}x) cos(300t) cm (x ಮೀಟರ್‌ನಲ್ಲಿ). ಪ್ರತಿ ಪ್ರಗಾಮಿ ತರಂಗದ ಕಂಪನ ವಿಸ್ತಾರ a ಮತ್ತು ಅಕ್ಕಪಕ್ಕದ ನಿಸ್ಪಂದಗಳ ನಡುವಿನ ದೂರ ಕಂಡುಹಿಡಿಯಿರಿ.","s6":"ಅಕ್ಕಪಕ್ಕದ ನಿಸ್ಪಂದಗಳು λ/2 ಅಂತರದಲ್ಲಿವೆ."
 }
},
kw:{
  en:{law:["resonance","resonate","standing wave","stationary wave","harmonics","overtone","antinode","fundamental frequency","closed pipe","open pipe","air column","organ pipe"],
    ex:{flute:["flute","bansuri","open pipe","organ pipe"],guitar:["guitar","sitar","veena","violin string"],bottle:["bottle","closed pipe","air column"],bridge:["footbridge","wobbling bridge","bridge wobbl","bridge sway","marching","soldiers"]},
    param:{L:["length"],v:["speed"]},rb:["resonance","standing wave","stationary wave","overtone","antinode"],
    sc:["closed pipe","closed at one end","bottle"],so:["open pipe","open at both ends","flute","bansuri"],ss:["string","guitar","sitar","veena","bridge"],fund:["fundamental"]},
  es:{law:["resonancia","resuena","onda estacionaria","armónicos","sobretono","vientre","frecuencia fundamental","tubo cerrado","tubo abierto","columna de aire"],
    ex:{flute:["flauta","bansuri","tubo abierto"],guitar:["guitarra","sitar","cuerda de"],bottle:["botella","tubo cerrado","columna de aire"],bridge:["pasarela","puente que se balancea","soldados"]},
    param:{L:["longitud"],v:["velocidad"]},rb:["resonancia","onda estacionaria","sobretono"],
    sc:["tubo cerrado","cerrado en un extremo","botella"],so:["tubo abierto","flauta"],ss:["cuerda","guitarra","puente","pasarela"],fund:["fundamental"]},
  hi:{law:["अनुनाद","अप्रगामी तरंग","संनादी","निस्पंद","प्रस्पंद","मूल आवृत्ति","बंद नली","खुली नली","वायु स्तंभ","हवा का स्तंभ"],
    ex:{flute:["बाँसुरी","बांसुरी","खुली नली"],guitar:["गिटार","सितार","वीणा"],bottle:["बोतल","बंद नली"],bridge:["हिलता पुल","पैदल पुल","पुल हिल","सैनिक"]},
    param:{L:["लंबाई"],v:["चाल"]},rb:["अनुनाद","अप्रगामी तरंग","संनादी","निस्पंद","प्रस्पंद"],
    sc:["बंद नली","बोतल"],so:["खुली नली","बाँसुरी","बांसुरी"],ss:["तार","गिटार","सितार","वीणा","पुल"],fund:["मूल आवृत्ति"]},
  te:{law:["అనునాద","స్థిర తరంగ","అనుస్వర","అస్పందన","ప్రస్పందన","ప్రాథమిక పౌనఃపున్య","మూసిన గొట్టం","తెరిచిన గొట్టం","గాలి స్తంభ"],
    ex:{flute:["వేణువు","పిల్లనగ్రోవి","తెరిచిన గొట్టం"],guitar:["గిటార్","సితార్","వీణ"],bottle:["సీసా","మూసిన గొట్టం"],bridge:["వంతెన ఊగ","ఊగే వంతెన","సైనికు"]},
    param:{L:["పొడవు"],v:["వేగం"]},rb:["అనునాద","స్థిర తరంగ","అనుస్వర","అస్పందన","ప్రస్పందన"],
    sc:["మూసిన గొట్టం","సీసా"],so:["తెరిచిన గొట్టం","వేణువు","పిల్లనగ్రోవి"],ss:["తీగ","గిటార్","వీణ","వంతెన"],fund:["ప్రాథమిక"]},
  ta:{law:["ஒத்ததிர்வு","நிலை அலை","சீரிசை","எதிர்க்கணு","அடிப்படை அதிர்வெண்","மூடிய குழாய்","திறந்த குழாய்","காற்றுத் தம்ப"],
    ex:{flute:["புல்லாங்குழல்","குழலிசை","திறந்த குழாய்"],guitar:["கிட்டார்","சிதார்","வீணை"],bottle:["பாட்டில்","மூடிய குழாய்"],bridge:["நடைபால","பாலம் அசை","அசையும் பால","படைவீரர்"]},
    param:{L:["நீளம்"],v:["வேகம்"]},rb:["ஒத்ததிர்வு","நிலை அலை","சீரிசை","எதிர்க்கணு"],
    sc:["மூடிய குழாய்","பாட்டில்"],so:["திறந்த குழாய்","புல்லாங்குழல்"],ss:["கம்பி","கிட்டார்","வீணை","பால"],fund:["அடிப்படை"]},
  kn:{law:["ಅನುರಣನ","ನಿಂತ ತರಂಗ","ಸ್ಥಾಯಿ ತರಂಗ","ಅನುಸ್ವರ","ನಿಸ್ಪಂದ","ಪ್ರಸ್ಪಂದ","ಮೂಲ ಆವೃತ್ತಿ","ಮುಚ್ಚಿದ ಕೊಳವೆ","ತೆರೆದ ಕೊಳವೆ","ಗಾಳಿ ಸ್ತಂಭ"],
    ex:{flute:["ಕೊಳಲು","ಕೊಳಲಿನ","ತೆರೆದ ಕೊಳವೆ"],guitar:["ಗಿಟಾರ್","ಸಿತಾರ್","ವೀಣೆ"],bottle:["ಬಾಟಲಿ","ಮುಚ್ಚಿದ ಕೊಳವೆ"],bridge:["ಸೇತುವೆ ತೂಗಾಡ","ಕಾಲುಸೇತುವೆ","ಸೈನಿಕ"]},
    param:{L:["ಉದ್ದ"],v:["ವೇಗ"]},rb:["ಅನುರಣನ","ನಿಂತ ತರಂಗ","ಸ್ಥಾಯಿ ತರಂಗ","ಅನುಸ್ವರ","ನಿಸ್ಪಂದ","ಪ್ರಸ್ಪಂದ"],
    sc:["ಮುಚ್ಚಿದ ಕೊಳವೆ","ಬಾಟಲಿ"],so:["ತೆರೆದ ಕೊಳವೆ","ಕೊಳಲು"],ss:["ತಂತಿ","ಗಿಟಾರ್","ವೀಣೆ","ಸೇತುವೆ"],fund:["ಮೂಲ ಆವೃತ್ತಿ"]}
}
});
})(window.TB);
