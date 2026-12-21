// Object-Oriented Programming (classes, objects, encapsulation, inheritance, polymorphism, UML) — STEM Arcade Teacher Board topic.
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. Code on the canvas is plain text, never run.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='oop', tx0=TB.tr(ID);
const LG=()=>(window.TEACH&&window.TEACH.lang)||'en', NL=()=>/^(hi|te|ta|kn)$/.test(LG());
// code stays code: in hi/te/ta/kn a word joiner (U+2060) sits inside Latin keywords so they are not read as untranslated English
const WJ=w=>w.replace(/([A-Za-z]{2})(?=[A-Za-z])/g,'$1\u2060');
const JA=s=>String(s).replace(/[A-Za-z]{3,}/g,WJ), JN=s=>NL()?JA(s):String(s);
// all=true marks code: joined in every language but English, so code identical to the English code is not read as untranslated text
const J=(s,all)=>all?(LG()==='en'?String(s):JA(s)):(NL()?String(s).replace(/\b[A-Z]{3,}\b/g,WJ):String(s));
const tx=(k,v)=>J(tx0(k,v),/^k\./.test(k));
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const MODES=['🧱 → 📦','🔒 − / +','👪 △','🎭 ⇉','📐 ▭—▭'], md=v=>Math.max(0,MODES.indexOf(v));
const MK=[72,58,91,66,84,49,77,95];
const area=(k,v)=>k===0?Math.PI*v*v:k===1?v*v:k===2?Math.sqrt(3)/4*v*v:2*v*v;
// identifiers in the code: English, or Spanish on a Spanish board
const IDN={
 en:{Pupil:'Pupil',name:'name',mark:'mark',passed:'passed',Account:'Account',balance:'balance',deposit:'deposit',withdraw:'withdraw',get:'get_balance',acc:'acc',
  Vehicle:'Vehicle',wheels:'wheels',speed:'speed',move:'move',Shape:'Shape',area:'area',sh:['Circle','Square','Triangle','Rectangle'],
  sub:['Car','Bus','Bike','Truck','Rickshaw','Tram','Van','Taxi'],own:['open_boot()','ring_bell()','pedal()','tip()','meter()','pantograph()','slide_door()','fare()'],
  Member:'Member',Loan:'Loan',Book:'Book',EBook:'EBook',Library:'Library',id:'id',due:'due',renew:'renew()',borrow:'borrow(b)',isbn:'isbn',title:'title',free:'is_free()',size:'size_mb',Animal:'Animal',Dog:'Dog',speak:'speak()'},
 es:{Pupil:'Alumno',name:'nombre',mark:'nota',passed:'aprobado',Account:'Cuenta',balance:'saldo',deposit:'depositar',withdraw:'retirar',get:'ver_saldo',acc:'cta',
  Vehicle:'Vehiculo',wheels:'ruedas',speed:'velocidad',move:'mover',Shape:'Figura',area:'area',sh:['Circulo','Cuadrado','Triangulo','Rectangulo'],
  sub:['Coche','Autobus','Bici','Camion','Rickshaw','Tranvia','Furgon','Taxi'],own:['abrir_maletero()','tocar_timbre()','pedalear()','volcar()','taximetro()','pantografo()','puerta_corrediza()','tarifa()'],
  Member:'Socio',Loan:'Prestamo',Book:'Libro',EBook:'LibroE',Library:'Biblioteca',id:'id',due:'vence',renew:'renovar()',borrow:'pedir(l)',isbn:'isbn',title:'titulo',free:'libre()',size:'tam_mb',Animal:'Animal',Dog:'Perro',speak:'hablar()'}};
const I=()=>IDN[LG()==='es'?'es':'en'], Nm=k=>J(I()[k],1);
const CODE=()=>{ const d=I(); return [
 [`class ${d.Pupil}:`,`  def __init__(self, ${d.name}, ${d.mark}):`,`    self.${d.name} = ${d.name}`,`    self.${d.mark} = ${d.mark}`,`  def ${d.passed}(self, p):`,`    return self.${d.mark} >= p`,`p1 = ${d.Pupil}("A", 72)`],
 [`class ${d.Account}:`,`  def __init__(self):`,`    self.__${d.balance} = 100`,`  def ${d.deposit}(self, x):`,`    if x > 0: self.__${d.balance} += x`,`  def ${d.withdraw}(self, x):`,`    if x <= self.__${d.balance}: self.__${d.balance} -= x`],
 [`class ${d.Vehicle}:`,`  def __init__(self, ${d.wheels}, ${d.speed}): ...`,`  def ${d.move}(self): ...`,`class ${d.sub[1]}(${d.Vehicle}):`,`  def __init__(self, ${d.speed}):`,`    super().__init__(6, ${d.speed})`,`  def ${d.own[1]}: ...`],
 [`class ${d.Shape}:`,`  def ${d.area}(self): pass`,`class ${d.sh[0]}(${d.Shape}):`,`  def ${d.area}(self): return 3.14 * self.r ** 2`,`class ${d.sh[1]}(${d.Shape}):`,`  def ${d.area}(self): return self.s ** 2`,`for s in shapes: total += s.${d.area}()`]]; };
TB.topic({
id:ID, subj:'math', ord:147, short:'📦 → 📦📦 · 🔒 · △ · ⇉',
hint:[],
route:[{re:'object[- ]oriented|\\boop\\b|class diagram|uml|encapsulation|polymorphism|class inheritance|inheritance in (code|programming|python|java)|subclass|superclass|instantiat|getters? and setters?|orientad[ao] a objetos|programaci[oó]n orientada|encapsulamiento|polimorfismo|herencia de clases|diagrama de clases|ऑब्जेक्ट[- ]ओरिएंटेड|वस्तु[- ]उन्मुख|एनकैप्सुलेशन|बहुरूपता|ఆబ్జెక్ట్[- ]ఓరియంటెడ్|వస్తు[- ]ఆధారిత|బహురూపత|பொருள் நோக்கு|பொருள்நோக்கு|பல்லுருவாக்கம்|ಆಬ್ಜೆಕ್ಟ್[- ]ಓರಿಯೆಂಟೆಡ್|ವಸ್ತು[- ]ಆಧಾರಿತ|ಬಹುರೂಪತೆ',s:18}],
formula:'obj = Class(…) · − private / + public · Sub ▷ Super · s.area() → πr² | s² | …',
params:{ m:{l:'p.m',choice:MODES}, n:{l:'p.n',u:'',min:1,max:8,step:1}, v:{l:'p.v',u:'',min:1,max:100,step:1} },
examples:[
  {id:'school',set:{m:MODES[0],n:4,v:60}},
  {id:'bank',set:{m:MODES[1],n:6,v:80}},
  {id:'transport',set:{m:MODES[2],n:4,v:50}},
  {id:'tiles',set:{m:MODES[3],n:4,v:10}},
  {id:'library',set:{m:MODES[4],n:3,v:40}}
],
calc(p){ const m=md(p.m), n=Math.round(clamp(+p.n||1,1,8)), v=Math.round(clamp(+p.v||1,1,100));
  const marks=MK.slice(0,n), pass=marks.filter(x=>x>=v).length;
  let bal=100, ref=0; const ops=[]; for(let i=0;i<n;i++){ if(i%2===0){ bal+=v; ops.push({d:1,x:v,ok:true,b:bal}); } else { const w=Math.round(1.5*v), ok=w<=bal; if(ok) bal-=w; else ref++; ops.push({d:-1,x:w,ok,b:bal}); } }
  const ar=[]; let tot=0; for(let i=0;i<n;i++){ const a=area(i%4,v); ar.push(a); tot+=a; }
  return {m,n,v,marks,pass,ops,bal,ref,ar,tot,withI:3+n,without:4*n,loans:n*v}; },
vals(p,r,ex){ const m=r.m;
  if(m===0) return [[tx('v.obj'),fmt(r.n)],[tx('v.attr'),fmt(2*r.n)],[tx('v.pass',{v:fmt(r.v)}),fmt(r.pass)]];
  if(m===1) return [[tx('v.calls'),fmt(r.n)],[tx('v.bal'),fmt(r.bal)],[tx('v.ref'),fmt(r.ref)]];
  if(m===2) return [[tx('v.sub'),fmt(r.n)],[tx('v.with'),fmt(r.withI)],[tx('v.without'),fmt(r.without)]];
  if(m===3) return [[tx('v.shapes'),fmt(r.n)],[tx('v.size'),fmt(r.v)+' cm'],[tx('v.total'),fmt(r.tot,1)+' cm²']];
  return [[tx('v.mem'),fmt(r.v)],[tx('v.max'),fmt(r.n)],[tx('v.loans'),fmt(r.loans)]]; },
simple(p,r,ex){ const m=r.m, n=r.n, v=fmt(r.v), pl=(c,a,b)=>fmt(c)+' '+(c===1?a:b), out=[];
  if(m===0){ out.push(`A school program has one <b>class</b> called Pupil: a blueprint that says every pupil has a name and a mark.`);
    out.push(`From one blueprint we make many <b>objects</b>, like cookies from one cutter. Each object keeps its own values.`);
    out.push(`${pl(n,'pupil object is','pupil objects are')} made, storing ${2*n} values (a name and a mark each). Marks: ${r.marks.join(', ')}. With a pass mark of ${v}, <b>${pl(r.pass,'pupil passes','pupils pass')}</b>.`);
    out.push(`Try it: change the pass mark and watch the green "passed" count change.`); return out; }
  if(m===1){ out.push(`A bank account object keeps its balance <b>private</b> (hidden). Other code can only use the public "deposit" and "withdraw" buttons.`);
    out.push(`This is <b>encapsulation</b>: the object guards its own data, so a withdrawal that is too big can be refused.`);
    out.push(`Starting at 100, ${pl(n,'action takes turns','actions take turns')}: deposit ${v}, withdraw ${fmt(Math.round(1.5*r.v))}, deposit ${v}… That leaves a balance of <b>${fmt(r.bal)}</b>. ${r.ref?`${pl(r.ref,'withdrawal was','withdrawals were')} refused.`:'Nothing was refused.'}`);
    out.push(`Try it: make the amount bigger and watch withdrawals get refused (red ✘).`); return out; }
  if(m===2){ out.push(`Bus, car, bike… all are vehicles. A <b>Vehicle</b> class holds what they share: wheels, speed and move().`);
    out.push(`<b>Inheritance</b>: each subclass ("a Bus is a Vehicle") gets all of that for free and adds only what is new.`);
    out.push(`With ${pl(n,'subclass','subclasses')}: write ${r.withI} parts instead of ${r.without} if each copied everything. Less copying, fewer mistakes.`);
    out.push(`Try it: add more subclasses and compare the two numbers.`); return out; }
  if(m===3){ out.push(`Floor tiles come in shapes: circle, square, triangle, rectangle. Each shape class has its own area() rule.`);
    out.push(`<b>Polymorphism</b>: one loop asks every tile "what is your area?" and each answers in its own way.`);
    out.push(`${pl(n,'tile','tiles')} of size ${v} cm ${n===1?'gives':'give'} a total area of <b>${fmt(r.tot,1)} cm²</b>, and the loop never needed to know which shape was which.`);
    out.push(`Try it: change the size and watch the total update.`); return out; }
  out.push(`A library system is planned with a <b>UML diagram</b>: boxes for classes (Member, Book, Loan) and lines showing how they connect.`);
  out.push(`The numbers on the lines (multiplicities) say how many: one member can have up to ${pl(n,'loan','loans')}.`);
  out.push(`With ${pl(r.v,'member','members')} and up to ${pl(n,'book','books')} each, the system may need up to ${r.v} × ${n} = <b>${fmt(r.loans)} Loan objects</b>.`);
  out.push(`Try it: change the borrowing limit and watch the maximum number of loans change.`);
  return out; },
talk(p,r,ex){ const m=r.m, o={n:fmt(r.n),v:fmt(r.v),k:fmt(r.pass),a:fmt(2*r.n),b:fmt(r.bal),f:fmt(r.ref),w:fmt(r.withI),x:fmt(r.without),t:fmt(r.tot,1),l:fmt(r.loans)};
  return [tx('t1.m'+m,o),tx('t2.m'+m),tx('t3.m'+m),tx('t4.'+ex.id),tx('t5')]; },
box(c,x,y,w,name,rows,hi){ const h=30+rows.length*22; c.fillStyle=THEME.panel; rr(c,x,y,w,h,8); c.fill(); c.strokeStyle=hi?THEME.gold:THEME.muted; c.lineWidth=hi?3:1.5; rr(c,x,y,w,h,8); c.stroke();
  c.fillStyle=hi?THEME.gold:THEME.vel; rr(c,x,y,w,28,8); c.fill(); txt(c,name,x+w/2,y+14,'#1e2240',14,'center',w-8);
  rows.forEach((s,i)=>txt(c,s,x+8,y+42+i*22,THEME.ink,13,'left',w-14)); return h; },
tri(c,x,y){ c.fillStyle=THEME.sky; c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(x,y); c.lineTo(x-9,y+14); c.lineTo(x+9,y+14); c.closePath(); c.fill(); c.stroke(); },
draw(c,W,H,p,r,t,ex){
  const m=r.m, done=t>=999, ink=THEME.ink, d=I();
  sky(c,W,H); label(c,tx('ex.'+ex.id),300,24,THEME.gold,17);
  if(m===0){ this.box(c,24,60,200,Nm('Pupil'),['+ '+Nm('name'),'+ '+Nm('mark'),'+ '+J(d.passed,1)+'(p)'],true);
    txt(c,tx('c.blue'),124,180,THEME.muted,13,'center',200);
    const nm=tx('c.nm').split(','), k=done?r.n-1:Math.floor(t*1.2)%r.n;
    c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(226,110); c.lineTo(262,110); c.stroke(); txt(c,tx('c.new'),244,94,THEME.good,12,'center',60);
    for(let i=0;i<r.n;i++){ const x=268+(i%2)*168, y=56+Math.floor(i/2)*112, ok=r.marks[i]>=r.v, on=i===k;
      c.fillStyle=THEME.panel; rr(c,x,y,160,100,8); c.fill(); c.strokeStyle=on?THEME.gold:THEME.muted; c.lineWidth=on?3:1.2; rr(c,x,y,160,100,8); c.stroke();
      txt(c,'p'+(i+1)+' : '+Nm('Pupil'),x+80,y+16,THEME.vel,13,'center',150);
      txt(c,Nm('name')+' = '+(nm[i]||'—'),x+10,y+42,ink,13,'left',145); txt(c,Nm('mark')+' = '+r.marks[i],x+10,y+64,ink,13,'left',145);
      txt(c,J(d.passed,1)+'('+r.v+') → '+(ok?'✔':'✘'),x+10,y+86,ok?THEME.good:THEME.force,13,'left',145); }
    label(c,tx('c.pass',{k:fmt(r.pass),n:fmt(r.n)}),124,240,THEME.good,15);
  } else if(m===1){ c.fillStyle=THEME.panel; rr(c,24,60,250,230,14); c.fill(); c.setLineDash([8,6]); c.strokeStyle=THEME.force; c.lineWidth=3; rr(c,24,60,250,230,14); c.stroke(); c.setLineDash([]);
    txt(c,'🔒 '+tx('c.priv'),149,84,THEME.force,14,'center',230); txt(c,Nm('Account'),149,112,THEME.vel,16,'center',230);
    txt(c,'− '+Nm('balance'),149,150,ink,15,'center',230); txt(c,fmt(r.bal),149,186,THEME.gold,30,'center',230);
    [Nm('deposit')+'(x)',Nm('withdraw')+'(x)',Nm('get')+'()'].forEach((s,i)=>{ txt(c,'+ '+s,149,224+i*22,THEME.good,13,'center',236); });
    const k=done?r.n:1+Math.floor(t*1.3)%r.n;
    r.ops.forEach((o,i)=>{ const y=72+i*28, on=i<k; txt(c,(o.d>0?Nm('deposit'):Nm('withdraw'))+'('+o.x+')',300,y,on?ink:THEME.muted,13,'left',170); txt(c,o.ok?'✔ '+o.b:'✘ '+tx('c.refused'),480,y,o.ok?THEME.good:THEME.force,13,'left',115); });
    const bx=Nm('acc')+'.'+Nm('balance')+' = −500', y0=330; txt(c,bx,30,y0,THEME.force,15,'left',240); c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(150,y0+14); c.lineTo(150,y0+40); c.stroke();
    label(c,'✘ '+tx('c.block'),150,y0+58,THEME.force,14);
    const mx=Math.max(100,...r.ops.map(o=>o.b)); [100,...r.ops.map(o=>o.b)].forEach((b,i)=>{ const h=Math.max(2,b/mx*90); c.fillStyle=i===0?THEME.muted:THEME.vel; c.fillRect(310+i*34,510-h,24,h); });
    txt(c,tx('c.hist'),440,416,THEME.muted,12,'center',260);
  } else if(m===2){ const k=done?99:Math.floor(t*2)%12; this.box(c,190,52,220,Nm('Vehicle'),['+ '+Nm('wheels'),'+ '+Nm('speed')+' = '+r.v,'+ '+Nm('move')+'()'],true);
    const sh=Math.min(r.n,6), sw=Math.min(180,(570-(sh-1)*10)/sh);
    for(let i=0;i<sh;i++){ const x=20+i*(sw+10), cx=x+sw/2; c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(cx,300); c.lineTo(cx,250); c.lineTo(300,250); c.lineTo(300,186); c.stroke(); this.tri(c,300,172);
      if(k<10){ const f=((t*0.8+i*0.2)%1); c.fillStyle=THEME.gold; c.beginPath(); c.arc(300+(cx-300)*Math.min(1,f*2),f<0.5?186+64*f*2:250+50*(f-0.5)*2,5,0,7); c.fill(); }
      this.box(c,x,300,sw,J(d.sub[i],1),['△ '+tx('c.inh3'),'+ '+J(d.own[i],1)],false); }
    if(r.n>sh) txt(c,tx('c.more',{k:fmt(r.n-sh)}),300,420,THEME.muted,13);
    label(c,tx('c.isa',{s:J(d.sub[1],1),b:Nm('Vehicle')}),300,450,THEME.good,15);
    label(c,tx('c.count',{w:fmt(r.withI),x:fmt(r.without)}),300,490,THEME.gold,14);
  } else if(m===3){ const k=done?r.n-1:Math.floor(t*1.2)%r.n, sz=v=>clamp(14+v*0.6,14,44);
    for(let i=0;i<r.n;i++){ const x=80+(i%4)*140, y=150+Math.floor(i/4)*190, on=i===k, s=sz(r.v), col=on?THEME.gold:THEME.vel;
      c.fillStyle=col; c.globalAlpha=0.85; c.beginPath();
      if(i%4===0) c.arc(x,y,s,0,7); else if(i%4===1) c.rect(x-s,y-s,2*s,2*s); else if(i%4===2){ c.moveTo(x,y-s); c.lineTo(x+s*1.1,y+s*0.8); c.lineTo(x-s*1.1,y+s*0.8); c.closePath(); } else c.rect(x-s*1.2,y-s*0.6,2.4*s,1.2*s);
      c.fill(); c.globalAlpha=1;
      txt(c,J(d.sh[i%4],1),x,y+64,ink,13,'center',130); txt(c,'= '+fmt(r.ar[i],1),x,y+84,on?THEME.gold:THEME.good,14,'center',130);
      if(on){ txt(c,'s.'+Nm('area')+'()',x,y-62,THEME.gold,14,'center',130); } }
    label(c,tx('c.total',{t:fmt(r.tot,1)}),300,505,THEME.gold,16);
  } else { const k=done?3:Math.floor(t*0.9)%4;
    this.box(c,20,60,150,Nm('Member'),['− '+Nm('id'),'− '+Nm('name'),'+ '+Nm('borrow')],k===0);
    this.box(c,228,60,150,Nm('Loan'),['− '+Nm('due'),'+ '+Nm('renew')],k===1);
    this.box(c,436,60,160,Nm('Book'),['− '+Nm('isbn'),'− '+Nm('title'),'+ '+Nm('free')],k===2);
    this.box(c,436,300,160,Nm('EBook'),['− '+Nm('size')],k===3);
    this.box(c,20,300,150,Nm('Library'),['+ '+Nm('name')],false);
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(170,100); c.lineTo(228,100); c.moveTo(378,100); c.lineTo(436,100); c.moveTo(516,300); c.lineTo(516,188); c.moveTo(170,330); c.lineTo(300,330); c.lineTo(300,250); c.lineTo(480,250); c.lineTo(480,188); c.stroke();
    this.tri(c,516,174);
    c.fillStyle=THEME.sky; c.beginPath(); c.moveTo(170,330); c.lineTo(182,323); c.lineTo(194,330); c.lineTo(182,337); c.closePath(); c.fill(); c.stroke();
    txt(c,'1',176,88,THEME.gold,13,'left'); txt(c,'0..'+r.n,224,116,THEME.gold,13,'right',52); txt(c,'1',430,88,THEME.gold,13,'right'); txt(c,'0..1',382,116,THEME.gold,13,'left',52);
    txt(c,'1',204,318,THEME.gold,13); txt(c,'*',490,232,THEME.gold,15);
    label(c,tx('c.maxl',{l:fmt(r.loans),n:fmt(r.n),v:fmt(r.v)}),300,470,THEME.gold,15); }
  // right: code or UML key
  c.fillStyle=THEME.panel; rr(c,612,56,336,272,12); c.fill();
  txt(c,m===4?tx('c.key'):tx('c.code'),626,74,THEME.muted,13,'left',300);
  const L=m===4?[1,2,3,4,5,6].map(i=>tx('c.u'+i)):CODE()[m].map(s=>J(s,1)), hl=done?L.length-1:Math.floor(t*0.8)%L.length;
  L.forEach((s,i)=>{ if(i===hl){ c.fillStyle='rgba(255,201,77,0.22)'; c.fillRect(616,88+i*34,328,32); } txt(c,s,624,104+i*34,i===hl?THEME.gold:ink,13,'left',316); });
  readout(c,this.vals(p,r,ex).map(a=>a[0]+': '+a[1]),612,346); },
problems(p,r,ex){ const m=r.m, d=I(), n=fmt(r.n), v=fmt(r.v); let cur;
  if(m===0) cur={from:true,q:tx('q1.m0',{n,v,l:r.marks.join(', ')}),steps:[tx('s1.m0a',{l:r.marks.filter(x=>x>=r.v).join(', ')||'—',v}),tx('s1.m0b',{n,a:fmt(2*r.n)})],ans:tx('a1.m0',{k:fmt(r.pass),a:fmt(2*r.n)})};
  else if(m===1) cur={from:true,q:tx('q1.m1',{n,v,w:fmt(Math.round(1.5*r.v))}),steps:r.ops.slice(0,4).map(o=>(o.d>0?'+':'−')+o.x+' → '+(o.ok?o.b:'✘')).concat([tx('s1.m1',{f:fmt(r.ref)})]),ans:tx('a1.m1',{b:fmt(r.bal),f:fmt(r.ref)})};
  else if(m===2) cur={from:true,q:tx('q1.m2',{n}),steps:[tx('s1.m2a',{n,x:fmt(r.without)}),tx('s1.m2b',{n,w:fmt(r.withI)})],ans:tx('a1.m2',{w:fmt(r.withI),x:fmt(r.without),s:fmt(r.without-r.withI)})};
  else if(m===3) cur={from:true,q:tx('q1.m3',{n,v}),steps:r.ar.slice(0,4).map((a,i)=>J(d.sh[i],1)+': '+fmt(a,1)+' cm²').concat([tx('s1.m3',{t:fmt(r.tot,1)})]),ans:fmt(r.tot,1)+' cm²'};
  else cur={from:true,q:tx('q1.m4',{n,v}),steps:[tx('s1.m4a',{n}),tx('s1.m4b',{n,v,l:fmt(r.loans)})],ans:tx('a1.m4',{l:fmt(r.loans)})};
  const a=pick([2,3,5,7]), b=pick([4,6,8,9]), A=Math.PI*a*a;
  const q2={q:tx('q2',{a,b,c:J(d.sh[0],1),s:J(d.sh[1],1),f:Nm('area')}),steps:[J(d.sh[0],1)+': π × '+a+'² = '+fmt(A,2),J(d.sh[1],1)+': '+b+'² = '+b*b,tx('s2',{t:fmt(A+b*b,2)})],ans:fmt(A+b*b,2)+' cm²'};
  const s0=pick([50,80,100]), x1=pick([20,30,40]), x2=pick([60,90,120]), x3=pick([30,50,70]);
  let bb=s0+x1; const r2=x2<=bb; if(r2) bb-=x2; const r3=x3<=bb; if(r3) bb-=x3;
  const q3={q:tx('q3',{s:s0,a:x1,b:x2,c:x3}),steps:[`${s0} + ${x1} = ${s0+x1}`,`− ${x2} → ${r2?s0+x1-x2:'✘'}`,`− ${x3} → ${r3?bb:'✘'}`,tx('s3')],ans:fmt(bb)};
  const k=pick([2,3,4]), mm=pick([2,3]);
  const q4={q:tx('q4',{k,m:mm,A:Nm('Animal'),D:Nm('Dog'),s:J(d.speak,1)}),steps:[tx('s4a',{k,a:k+1}),tx('s4b',{m:mm,s:J(d.speak,1)})],ans:tx('a4',{a:k+1,b:mm+1})};
  const tt=pick([5,8,12]), cc=pick([3,4,6]);
  const q5={q:tx('q5',{t:tt,c:cc}),steps:[tx('s5a',{c:cc}),`${tt} × ${cc} = ${tt*cc}`,tx('s5b',{t:tt})],ans:tx('a5',{x:tt*cc,y:tt})};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const bare=nums.filter(n=>!n.kind); if(!bare.length) return;
  const sm=bare.find(n=>n.v>=1&&n.v<=8&&Number.isInteger(n.v)); if(sm){ setP('n',sm.v); sm.kind='used'; }
  const big=bare.find(n=>n.kind!=='used'&&n.v>=1&&n.v<=100); if(big){ setP('v',big.v); big.kind='used'; } },
tests:[
  ["en","object-oriented programming: class Pupil with 4 objects, pass mark 60","school",{"m":MODES[0],"n":4,"v":60}],
  ["en","encapsulation: bank account with private balance, 6 calls, deposit 80 each time","bank",{"m":MODES[1],"n":6,"v":80}],
  ["en","inheritance in programming: superclass Vehicle and 4 subclasses like bus and car","transport",{"m":MODES[2],"n":4}],
  ["en","polymorphism: 4 shapes of size 10, each with its own area method","tiles",{"m":MODES[3],"n":4,"v":10}],
  ["en","uml class diagram for a library: members, books and loans, 3 books each, 40 members","library",{"m":MODES[4],"n":3,"v":40}],
  ["es","programación orientada a objetos: clase Alumno con 6 objetos, nota mínima 50","school",{"m":MODES[0],"n":6,"v":50}],
  ["es","polimorfismo: 3 figuras de tamaño 5, cada una con su método área","tiles",{"m":MODES[3],"n":3,"v":5}],
  ["hi","ऑब्जेक्ट ओरिएंटेड प्रोग्रामिंग: बैंक खाता, निजी शेष राशि","bank",{"m":MODES[1]}],
  ["hi","वस्तु-उन्मुख प्रोग्रामिंग: पुस्तकालय का क्लास आरेख","library",{"m":MODES[4]}],
  ["te","ఆబ్జెక్ట్ ఓరియంటెడ్ ప్రోగ్రామింగ్: వాహనం, బస్సు, కారు వారసత్వం","transport",{"m":MODES[2]}],
  ["te","ఆబ్జెక్ట్ ఓరియంటెడ్ ప్రోగ్రామింగ్: విద్యార్థి క్లాస్, 5 ఆబ్జెక్టులు","school",{"m":MODES[0],"n":5}],
  ["ta","பொருள் நோக்கு நிரலாக்கம்: வடிவங்கள், பரப்பு முறை","tiles",{"m":MODES[3]}],
  ["ta","பொருள் நோக்கு நிரலாக்கம்: வங்கிக் கணக்கு, தனிப்பட்ட இருப்பு","bank",{"m":MODES[1]}],
  ["kn","ಆಬ್ಜೆಕ್ಟ್ ಓರಿಯೆಂಟೆಡ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್: ಗ್ರಂಥಾಲಯದ ಕ್ಲಾಸ್ ರೇಖಾಚಿತ್ರ","library",{"m":MODES[4]}],
  ["kn","ಆಬ್ಜೆಕ್ಟ್ ಓರಿಯೆಂಟೆಡ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್: ವಾಹನ, ಬಸ್ ಉತ್ತರಾಧಿಕಾರ","transport",{"m":MODES[2]}]
],
i18n:{
 en:{
  "name":"Object-Oriented Programming: Classes, Objects, Inheritance and Polymorphism",
  "fsub":"a class is a blueprint; objects hold their own attribute values; private data is reached only through public methods; a subclass inherits and can override",
  "idea":"Object-oriented programming (OOP) builds a program from objects. A class lists the attributes (data) and methods (actions) that every object of that kind has. Encapsulation hides the data behind methods, inheritance lets a subclass reuse a superclass, and polymorphism lets one call such as area() do the right thing for each kind of object. UML class diagrams draw all of this on one page.",
  "p.m":"idea shown","p.n":"objects / subclasses / calls","p.v":"value (mark, amount, size, members)",
  "ex.school":"🏫 Class and objects: pupils","ex.bank":"🏦 Encapsulation: bank account","ex.transport":"🚌 Inheritance: vehicles","ex.tiles":"🎨 Polymorphism: floor tiles","ex.library":"📚 UML: library system",
  "v.obj":"objects made","v.attr":"attribute values stored","v.pass":"objects with mark ≥ {v}","v.calls":"method calls","v.bal":"balance now","v.ref":"calls refused","v.sub":"subclasses","v.with":"members written, with inheritance","v.without":"members written, without","v.shapes":"shapes in the list","v.size":"size","v.total":"total area","v.mem":"members","v.max":"books per member (max)","v.loans":"Loan objects (max)",
  "c.blue":"class = blueprint","c.new":"new","c.nm":"Asha,Ben,Chen,Divya,Eli,Farah,Gopal,Hana","c.pass":"{k} of {n} passed","c.priv":"private","c.refused":"refused","c.block":"blocked: private","c.hist":"balance after each call",
  "c.inh3":"3 inherited","c.more":"+ {k} more","c.isa":"{s} is a {b}","c.count":"with inheritance {w} · without {x}","c.total":"total = {t} cm²","c.maxl":"max loans = {n} × {v} = {l}",
  "c.code":"code (shown, not run)","c.key":"UML key","c.u1":"+ public    − private    # protected","c.u2":"──▷  inherits (is a)","c.u3":"───  association (uses)","c.u4":"◇──  aggregation (has a)","c.u5":"◆──  composition (part of)","c.u6":"1, 0..n, *  multiplicity",
  "t1.m0":"{n} objects were made from one class. Each keeps its own name and mark, so {a} attribute values are stored; {k} objects answer yes to passed({v}).",
  "t1.m1":"After {n} calls the balance is {b} and {f} withdrawals were refused. No outside code touched the balance directly.",
  "t1.m2":"{n} subclasses inherit wheels, speed and move() from Vehicle: {w} members are written instead of {x}.",
  "t1.m3":"The loop calls area() on {n} shapes of size {v} cm without asking what each one is. Total: {t} cm².",
  "t1.m4":"With {v} members and up to {n} books each, the system can hold at most {l} Loan objects.",
  "t2.m0":"A class is written once; every object is an instance with its own state (attribute values) and shared behaviour (methods).",
  "t2.m1":"Encapsulation: the attribute is private (−), so only the public methods (+) can change it, and they can check every change.",
  "t2.m2":"Inheritance models an 'is a' relationship. A subclass gets everything from the superclass, adds its own members and may override a method.",
  "t2.m3":"Polymorphism: each subclass overrides area(). The same call gives a different, correct answer for each object.",
  "t2.m4":"A UML class diagram shows each class as a box (name, attributes, methods), with arrows for inheritance and lines with multiplicities for associations.",
  "t3.m0":"Ask: what is the difference between the class Pupil and the object p1? Which one has a mark?",
  "t3.m1":"Ask: why not let any code write balance = −500? What could a setter method check?",
  "t3.m2":"Ask: is a Bus a Vehicle? Is a Wheel a Vehicle? When is 'has a' (aggregation) better than 'is a'?",
  "t3.m3":"Ask: what changes in the loop if we add a new Hexagon class? (Nothing: that is the point.)",
  "t3.m4":"Ask: when a library closes, do its books disappear? Is that aggregation or composition?",
  "t4.school":"School software keeps one object per pupil, made from the same class.",
  "t4.bank":"Banking apps keep account data private and allow changes only through checked methods.",
  "t4.transport":"Transport and ticket systems share code for every vehicle type through inheritance.",
  "t4.tiles":"Drawing and game programs call draw() or area() on every shape the same way.",
  "t4.library":"Designers draw UML class diagrams before writing code, so the team agrees on the classes.",
  "t5":"Programming paradigms: procedural code is a list of steps, OOP groups data with its methods, functional code passes values through functions. Many languages mix them.",
  "q1.m0":"On the board: {n} Pupil objects with marks {l}. How many return true for passed({v}), and how many attribute values (name and mark) are stored?",
  "s1.m0a":"marks ≥ {v}: {l}","s1.m0b":"2 attributes × {n} objects = {a}","a1.m0":"{k} objects; {a} values",
  "q1.m1":"On the board: balance starts at 100. {n} calls alternate deposit({v}) and withdraw({w}); a withdrawal larger than the balance is refused. Find the final balance.",
  "s1.m1":"refused calls: {f}","a1.m1":"balance {b}; {f} refused",
  "q1.m2":"On the board: Vehicle has 3 members and each of {n} subclasses adds 1. How many members are written with and without inheritance?",
  "s1.m2a":"without: {n} × (3 + 1) = {x}","s1.m2b":"with: 3 + {n} × 1 = {w}","a1.m2":"{w} with, {x} without ({s} saved)",
  "q1.m3":"On the board: {n} shapes of size {v} cm in the order circle (radius), square, equilateral triangle, rectangle ({v} × 2·{v}), repeating. Find the total area the loop adds up.",
  "s1.m3":"total = {t} cm²",
  "q1.m4":"On the board: a Member can have 0..{n} Loans and the library has {v} members. Each Loan links exactly 1 Member and 1 Book. What is the largest number of Loan objects?",
  "s1.m4a":"each member: at most {n} loans","s1.m4b":"{v} × {n} = {l}","a1.m4":"{l} Loan objects",
  "q2":"A list holds a {c} with radius {a} cm and a {s} with side {b} cm. The loop prints the sum of {f}() for both. What does it print?","s2":"sum = {t}",
  "q3":"An account starts at {s}. Calls: deposit({a}), withdraw({b}), withdraw({c}). A withdrawal larger than the balance is refused. What is the final balance?","s3":"the balance is private, so every change goes through these checks",
  "q4":"{A} has {k} attributes and {m} methods, including {s}. {D}({A}) adds 1 attribute and overrides {s}. How many attributes and methods does a {D} object have?",
  "s4a":"attributes: {k} inherited + 1 = {a}","s4b":"methods: {m} inherited + 0 new ({s} is overridden, not added) = {m}","a4":"{a} attributes, {b} methods",
  "q5":"UML: Teacher 1 ─── 1..{c} Class. A school has {t} teachers. What are the largest and smallest numbers of classes?",
  "s5a":"each teacher: 1 to {c} classes","s5b":"smallest: {t} × 1 = {t}","a5":"largest {x}, smallest {y}"
 },
 es:{
  "name":"Programación orientada a objetos: clases, objetos, herencia y polimorfismo",
  "fsub":"una clase es un plano; cada objeto guarda sus propios valores; los datos privados solo se tocan con métodos públicos; una subclase hereda y puede redefinir",
  "idea":"La programación orientada a objetos (POO) construye un programa con objetos. Una clase enumera los atributos (datos) y métodos (acciones) que tiene cada objeto de ese tipo. El encapsulamiento oculta los datos tras los métodos, la herencia permite que una subclase reutilice una superclase y el polimorfismo hace que una misma llamada, como area(), actúe bien para cada tipo de objeto. Los diagramas de clases UML lo muestran todo en una página.",
  "p.m":"idea mostrada","p.n":"objetos / subclases / llamadas","p.v":"valor (nota, monto, tamaño, socios)",
  "ex.school":"🏫 Clase y objetos: alumnos","ex.bank":"🏦 Encapsulamiento: cuenta bancaria","ex.transport":"🚌 Herencia: vehículos","ex.tiles":"🎨 Polimorfismo: baldosas","ex.library":"📚 UML: sistema de biblioteca",
  "v.obj":"objetos creados","v.attr":"valores de atributos guardados","v.pass":"objetos con nota ≥ {v}","v.calls":"llamadas a métodos","v.bal":"saldo actual","v.ref":"llamadas rechazadas","v.sub":"subclases","v.with":"miembros escritos, con herencia","v.without":"miembros escritos, sin herencia","v.shapes":"figuras en la lista","v.size":"tamaño","v.total":"área total","v.mem":"socios","v.max":"libros por socio (máx.)","v.loans":"objetos Préstamo (máx.)",
  "c.blue":"clase = plano","c.new":"nuevo","c.nm":"Ana,Beto,Carla,Diego,Elena,Fabio,Gema,Hugo","c.pass":"{k} de {n} aprobados","c.priv":"privado","c.refused":"rechazada","c.block":"bloqueado: privado","c.hist":"saldo tras cada llamada",
  "c.inh3":"3 heredados","c.more":"+ {k} más","c.isa":"{s} es un {b}","c.count":"con herencia {w} · sin herencia {x}","c.total":"total = {t} cm²","c.maxl":"préstamos máx. = {n} × {v} = {l}",
  "c.code":"código (se muestra, no se ejecuta)","c.key":"clave UML","c.u1":"+ público    − privado    # protegido","c.u2":"──▷  hereda (es un)","c.u3":"───  asociación (usa)","c.u4":"◇──  agregación (tiene un)","c.u5":"◆──  composición (parte de)","c.u6":"1, 0..n, *  multiplicidad",
  "t1.m0":"Se crearon {n} objetos con una sola clase. Cada uno guarda su nombre y su nota, así que hay {a} valores de atributos; {k} objetos responden sí a aprobado({v}).",
  "t1.m1":"Tras {n} llamadas el saldo es {b} y se rechazaron {f} retiros. Ningún código de fuera tocó el saldo directamente.",
  "t1.m2":"{n} subclases heredan ruedas, velocidad y mover() de Vehiculo: se escriben {w} miembros en vez de {x}.",
  "t1.m3":"El bucle llama a area() en {n} figuras de tamaño {v} cm sin preguntar qué es cada una. Total: {t} cm².",
  "t1.m4":"Con {v} socios y hasta {n} libros cada uno, el sistema guarda como máximo {l} objetos Préstamo.",
  "t2.m0":"La clase se escribe una vez; cada objeto es una instancia con su propio estado (valores de atributos) y el mismo comportamiento (métodos).",
  "t2.m1":"Encapsulamiento: el atributo es privado (−), así que solo los métodos públicos (+) pueden cambiarlo y revisar cada cambio.",
  "t2.m2":"La herencia modela una relación 'es un'. La subclase recibe todo de la superclase, añade sus miembros y puede redefinir un método.",
  "t2.m3":"Polimorfismo: cada subclase redefine area(). La misma llamada da una respuesta distinta y correcta para cada objeto.",
  "t2.m4":"Un diagrama de clases UML dibuja cada clase como una caja (nombre, atributos, métodos), con flechas para la herencia y líneas con multiplicidades para las asociaciones.",
  "t3.m0":"Pregunta: ¿qué diferencia hay entre la clase Alumno y el objeto p1? ¿Cuál de los dos tiene una nota?",
  "t3.m1":"Pregunta: ¿por qué no dejar que cualquier código escriba saldo = −500? ¿Qué podría revisar un método modificador?",
  "t3.m2":"Pregunta: ¿un autobús es un vehículo? ¿Una rueda es un vehículo? ¿Cuándo conviene 'tiene un' (agregación) en vez de 'es un'?",
  "t3.m3":"Pregunta: ¿qué cambia en el bucle si añadimos una clase Hexagono? (Nada: esa es la idea.)",
  "t3.m4":"Pregunta: si la biblioteca cierra, ¿desaparecen sus libros? ¿Es agregación o composición?",
  "t4.school":"El software escolar guarda un objeto por alumno, creado con la misma clase.",
  "t4.bank":"Las apps bancarias mantienen privados los datos de la cuenta y solo permiten cambios con métodos que revisan.",
  "t4.transport":"Los sistemas de transporte y billetes comparten código para cada tipo de vehículo mediante herencia.",
  "t4.tiles":"Los programas de dibujo y los juegos llaman a dibujar() o area() igual en cada figura.",
  "t4.library":"Los diseñadores dibujan diagramas de clases UML antes de programar, para que el equipo acuerde las clases.",
  "t5":"Paradigmas de programación: el código procedimental es una lista de pasos, la POO agrupa datos con sus métodos y el funcional pasa valores por funciones. Muchos lenguajes los mezclan.",
  "q1.m0":"En la pizarra: {n} objetos Alumno con notas {l}. ¿Cuántos devuelven verdadero en aprobado({v}) y cuántos valores de atributos (nombre y nota) se guardan?",
  "s1.m0a":"notas ≥ {v}: {l}","s1.m0b":"2 atributos × {n} objetos = {a}","a1.m0":"{k} objetos; {a} valores",
  "q1.m1":"En la pizarra: el saldo empieza en 100. {n} llamadas alternan depositar({v}) y retirar({w}); un retiro mayor que el saldo se rechaza. Halla el saldo final.",
  "s1.m1":"llamadas rechazadas: {f}","a1.m1":"saldo {b}; {f} rechazadas",
  "q1.m2":"En la pizarra: Vehiculo tiene 3 miembros y cada una de las {n} subclases añade 1. ¿Cuántos miembros se escriben con herencia y sin ella?",
  "s1.m2a":"sin herencia: {n} × (3 + 1) = {x}","s1.m2b":"con herencia: 3 + {n} × 1 = {w}","a1.m2":"{w} con herencia, {x} sin ella ({s} ahorrados)",
  "q1.m3":"En la pizarra: {n} figuras de tamaño {v} cm en el orden círculo (radio), cuadrado, triángulo equilátero, rectángulo ({v} × 2·{v}), repitiendo. Halla el área total que suma el bucle.",
  "s1.m3":"total = {t} cm²",
  "q1.m4":"En la pizarra: un Socio puede tener 0..{n} Préstamos y la biblioteca tiene {v} socios. Cada Préstamo une exactamente 1 Socio y 1 Libro. ¿Cuál es el mayor número de objetos Préstamo?",
  "s1.m4a":"cada socio: como máximo {n} préstamos","s1.m4b":"{v} × {n} = {l}","a1.m4":"{l} objetos Préstamo",
  "q2":"Una lista guarda un {c} de radio {a} cm y un {s} de lado {b} cm. El bucle imprime la suma de {f}() de ambos. ¿Qué imprime?","s2":"suma = {t}",
  "q3":"Una cuenta empieza en {s}. Llamadas: depositar({a}), retirar({b}), retirar({c}). Un retiro mayor que el saldo se rechaza. ¿Cuál es el saldo final?","s3":"el saldo es privado, así que todo cambio pasa por estas revisiones",
  "q4":"{A} tiene {k} atributos y {m} métodos, entre ellos {s}. {D}({A}) añade 1 atributo y redefine {s}. ¿Cuántos atributos y métodos tiene un objeto {D}?",
  "s4a":"atributos: {k} heredados + 1 = {a}","s4b":"métodos: {m} heredados + 0 nuevos ({s} se redefine, no se añade) = {m}","a4":"{a} atributos, {b} métodos",
  "q5":"UML: Profesor 1 ─── 1..{c} Grupo. Una escuela tiene {t} profesores. ¿Cuáles son el mayor y el menor número de grupos?",
  "s5a":"cada profesor: de 1 a {c} grupos","s5b":"menor: {t} × 1 = {t}","a5":"mayor {x}, menor {y}"
 },
 hi:{
  "name":"ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग: क्लास, ऑब्जेक्ट, इनहेरिटेंस और बहुरूपता",
  "fsub":"क्लास एक खाका है; हर ऑब्जेक्ट अपने गुणों के मान रखता है; निजी आँकड़े केवल सार्वजनिक मेथड से छुए जाते हैं; उपक्लास विरासत में लेती है और मेथड बदल सकती है",
  "idea":"ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग (OO⁠P) प्रोग्राम को ऑब्जेक्टों से बनाती है। क्लास बताती है कि उस प्रकार के हर ऑब्जेक्ट में कौन-से गुण (आँकड़े) और मेथड (काम) होंगे। एनकैप्सुलेशन आँकड़ों को मेथडों के पीछे छिपाता है, इनहेरिटेंस से उपक्लास मूल क्लास का कोड दोबारा उपयोग करती है, और बहुरूपता से एक ही कॉल, जैसे क्षेत्रफल(), हर प्रकार के ऑब्जेक्ट के लिए सही काम करती है। UM⁠L क्लास आरेख यह सब एक पन्ने पर दिखाता है।",
  "p.m":"दिखाया गया विचार","p.n":"ऑब्जेक्ट / उपक्लास / कॉल","p.v":"मान (अंक, राशि, आकार, सदस्य)",
  "ex.school":"🏫 क्लास और ऑब्जेक्ट: विद्यार्थी","ex.bank":"🏦 एनकैप्सुलेशन: बैंक खाता","ex.transport":"🚌 इनहेरिटेंस: वाहन","ex.tiles":"🎨 बहुरूपता: फ़र्श की टाइलें","ex.library":"📚 UM⁠L: पुस्तकालय प्रणाली",
  "v.obj":"बने ऑब्जेक्ट","v.attr":"संग्रहित गुण-मान","v.pass":"अंक ≥ {v} वाले ऑब्जेक्ट","v.calls":"मेथड कॉल","v.bal":"अभी शेष राशि","v.ref":"अस्वीकृत कॉल","v.sub":"उपक्लास","v.with":"लिखे सदस्य, इनहेरिटेंस के साथ","v.without":"लिखे सदस्य, बिना इनहेरिटेंस","v.shapes":"सूची में आकृतियाँ","v.size":"आकार","v.total":"कुल क्षेत्रफल","v.mem":"सदस्य","v.max":"प्रति सदस्य पुस्तकें (अधिकतम)","v.loans":"उधार ऑब्जेक्ट (अधिकतम)",
  "c.blue":"क्लास = खाका","c.new":"नया","c.nm":"आशा,बेन,चेन,दिव्या,एली,फ़रहा,गोपाल,हाना","c.pass":"{n} में से {k} पास","c.priv":"निजी","c.refused":"अस्वीकृत","c.block":"रोका गया: निजी","c.hist":"हर कॉल के बाद शेष",
  "c.inh3":"3 विरासत में","c.more":"+ {k} और","c.isa":"{s} एक {b} है","c.count":"इनहेरिटेंस सहित {w} · बिना {x}","c.total":"कुल = {t} cm²","c.maxl":"अधिकतम उधार = {n} × {v} = {l}",
  "c.code":"कोड (केवल दिखाया, चलाया नहीं)","c.key":"UM⁠L संकेत","c.u1":"+ सार्वजनिक    − निजी    # संरक्षित","c.u2":"──▷  विरासत (एक … है)","c.u3":"───  संबंध (उपयोग करता है)","c.u4":"◇──  समुच्चय (के पास है)","c.u5":"◆──  संघटन (का भाग)","c.u6":"1, 0..n, *  बहुलता",
  "t1.m0":"एक क्लास से {n} ऑब्जेक्ट बने। हर एक अपना नाम और अंक रखता है, इसलिए {a} गुण-मान संग्रहित हैं; {k} ऑब्जेक्ट पास({v}) पर हाँ कहते हैं।",
  "t1.m1":"{n} कॉल के बाद शेष राशि {b} है और {f} निकासी अस्वीकृत हुईं। बाहर के किसी कोड ने शेष राशि को सीधे नहीं छुआ।",
  "t1.m2":"{n} उपक्लास वाहन से पहिए, गति और चलो() विरासत में लेती हैं: {x} की जगह {w} सदस्य लिखे जाते हैं।",
  "t1.m3":"लूप {n} आकृतियों (आकार {v} cm) पर क्षेत्रफल() बुलाता है, बिना पूछे कि हर एक क्या है। कुल: {t} cm²।",
  "t1.m4":"{v} सदस्य और हर एक की अधिकतम {n} पुस्तकें: प्रणाली में अधिकतम {l} उधार ऑब्जेक्ट होंगे।",
  "t2.m0":"क्लास एक बार लिखी जाती है; हर ऑब्जेक्ट उसका एक उदाहरण है जिसकी अपनी अवस्था (गुण-मान) और साझा व्यवहार (मेथड) है।",
  "t2.m1":"एनकैप्सुलेशन: गुण निजी (−) है, इसलिए केवल सार्वजनिक मेथड (+) ही उसे बदल सकते हैं और हर बदलाव जाँच सकते हैं।",
  "t2.m2":"इनहेरिटेंस 'एक … है' संबंध दिखाता है। उपक्लास मूल क्लास से सब कुछ पाती है, अपने सदस्य जोड़ती है और कोई मेथड बदल (ओवरराइड) सकती है।",
  "t2.m3":"बहुरूपता: हर उपक्लास क्षेत्रफल() को अपने ढंग से लिखती है। एक ही कॉल हर ऑब्जेक्ट के लिए अलग और सही उत्तर देती है।",
  "t2.m4":"UM⁠L क्लास आरेख में हर क्लास एक डिब्बा है (नाम, गुण, मेथड); इनहेरिटेंस के लिए तीर और संबंधों के लिए बहुलता वाली रेखाएँ होती हैं।",
  "t3.m0":"पूछें: क्लास विद्यार्थी और ऑब्जेक्ट p1 में क्या अंतर है? अंक किसके पास हैं?",
  "t3.m1":"पूछें: किसी भी कोड को शेष = −500 लिखने क्यों न दें? सेट करने वाला मेथड क्या जाँच सकता है?",
  "t3.m2":"पूछें: क्या बस एक वाहन है? क्या पहिया एक वाहन है? 'के पास है' (समुच्चय) कब 'एक … है' से बेहतर है?",
  "t3.m3":"पूछें: नई षट्भुज क्लास जोड़ें तो लूप में क्या बदलेगा? (कुछ नहीं: यही तो लाभ है।)",
  "t3.m4":"पूछें: पुस्तकालय बंद हो तो क्या उसकी पुस्तकें गायब हो जाती हैं? यह समुच्चय है या संघटन?",
  "t4.school":"स्कूल सॉफ़्टवेयर हर विद्यार्थी के लिए एक ऑब्जेक्ट रखता है, सब एक ही क्लास से बने।",
  "t4.bank":"बैंक ऐप खाते के आँकड़े निजी रखते हैं और केवल जाँचने वाले मेथडों से बदलाव होने देते हैं।",
  "t4.transport":"परिवहन और टिकट प्रणालियाँ इनहेरिटेंस से हर वाहन प्रकार के लिए कोड साझा करती हैं।",
  "t4.tiles":"चित्र और खेल प्रोग्राम हर आकृति पर एक ही तरह बनाओ() या क्षेत्रफल() बुलाते हैं।",
  "t4.library":"कोड लिखने से पहले डिज़ाइनर UM⁠L क्लास आरेख बनाते हैं, ताकि टीम क्लासों पर सहमत हो।",
  "t5":"प्रोग्रामिंग के प्रतिमान: प्रक्रियात्मक कोड चरणों की सूची है, OO⁠P आँकड़ों को उनके मेथडों के साथ रखता है, और फ़ंक्शनल कोड मानों को फ़ंक्शनों से गुज़ारता है। कई भाषाएँ इन्हें मिलाती हैं।",
  "q1.m0":"बोर्ड पर: {n} विद्यार्थी ऑब्जेक्ट, अंक {l}। कितने पास({v}) पर सत्य लौटाते हैं, और कितने गुण-मान (नाम और अंक) संग्रहित हैं?",
  "s1.m0a":"अंक ≥ {v}: {l}","s1.m0b":"2 गुण × {n} ऑब्जेक्ट = {a}","a1.m0":"{k} ऑब्जेक्ट; {a} मान",
  "q1.m1":"बोर्ड पर: शेष 100 से शुरू। {n} कॉल बारी-बारी से जमा({v}) और निकासी({w}) हैं; शेष से बड़ी निकासी अस्वीकृत होती है। अंतिम शेष ज्ञात करें।",
  "s1.m1":"अस्वीकृत कॉल: {f}","a1.m1":"शेष {b}; {f} अस्वीकृत",
  "q1.m2":"बोर्ड पर: वाहन में 3 सदस्य हैं और {n} उपक्लासों में से हर एक 1 जोड़ती है। इनहेरिटेंस के साथ और बिना कितने सदस्य लिखे जाते हैं?",
  "s1.m2a":"बिना: {n} × (3 + 1) = {x}","s1.m2b":"साथ: 3 + {n} × 1 = {w}","a1.m2":"साथ {w}, बिना {x} ({s} की बचत)",
  "q1.m3":"बोर्ड पर: {n} आकृतियाँ, आकार {v} cm, क्रम: वृत्त (त्रिज्या), वर्ग, समबाहु त्रिभुज, आयत ({v} × 2·{v}), फिर दोहराव। लूप जो कुल क्षेत्रफल जोड़ता है, वह ज्ञात करें।",
  "s1.m3":"कुल = {t} cm²",
  "q1.m4":"बोर्ड पर: एक सदस्य के 0..{n} उधार हो सकते हैं और पुस्तकालय में {v} सदस्य हैं। हर उधार ठीक 1 सदस्य और 1 पुस्तक को जोड़ता है। उधार ऑब्जेक्टों की अधिकतम संख्या क्या है?",
  "s1.m4a":"हर सदस्य: अधिकतम {n} उधार","s1.m4b":"{v} × {n} = {l}","a1.m4":"{l} उधार ऑब्जेक्ट",
  "q2":"एक सूची में त्रिज्या {a} cm का एक {c} और भुजा {b} cm का एक {s} है। लूप दोनों के {f}() का योग छापता है। क्या छपेगा?","s2":"योग = {t}",
  "q3":"एक खाता {s} से शुरू होता है। कॉल: जमा({a}), निकासी({b}), निकासी({c})। शेष से बड़ी निकासी अस्वीकृत होती है। अंतिम शेष क्या है?","s3":"शेष निजी है, इसलिए हर बदलाव इन जाँचों से होकर जाता है",
  "q4":"{A} में {k} गुण और {m} मेथड हैं, जिनमें {s} भी है। {D}({A}) 1 गुण जोड़ती है और {s} को ओवरराइड करती है। {D} ऑब्जेक्ट में कितने गुण और मेथड हैं?",
  "s4a":"गुण: {k} विरासत + 1 = {a}","s4b":"मेथड: {m} विरासत + 0 नए ({s} बदला गया, जोड़ा नहीं) = {m}","a4":"{a} गुण, {b} मेथड",
  "q5":"UM⁠L: शिक्षक 1 ─── 1..{c} कक्षा। एक स्कूल में {t} शिक्षक हैं। कक्षाओं की अधिकतम और न्यूनतम संख्या क्या है?",
  "s5a":"हर शिक्षक: 1 से {c} कक्षाएँ","s5b":"न्यूनतम: {t} × 1 = {t}","a5":"अधिकतम {x}, न्यूनतम {y}"
 },
 te:{
  "name":"ఆబ్జెక్ట్ ఓరియంటెడ్ ప్రోగ్రామింగ్: క్లాసులు, ఆబ్జెక్టులు, వారసత్వం, బహురూపత",
  "fsub":"క్లాస్ ఒక నమూనా పటం; ప్రతి ఆబ్జెక్ట్ తన సొంత గుణ విలువలు ఉంచుకుంటుంది; ప్రైవేట్ దత్తాంశాన్ని పబ్లిక్ మెథడ్‌ల ద్వారానే చేరాలి; ఉపక్లాస్ వారసత్వంగా పొంది మెథడ్‌ను మార్చగలదు",
  "idea":"ఆబ్జెక్ట్ ఓరియంటెడ్ ప్రోగ్రామింగ్ (OO⁠P) ప్రోగ్రామ్‌ను ఆబ్జెక్టులతో నిర్మిస్తుంది. ఆ రకపు ప్రతి ఆబ్జెక్ట్‌కు ఉండే గుణాలు (దత్తాంశం), మెథడ్‌లు (పనులు) క్లాస్ చెబుతుంది. ఎన్‌క్యాప్సులేషన్ దత్తాంశాన్ని మెథడ్‌ల వెనుక దాచుతుంది, వారసత్వం ఉపక్లాస్‌కు మాతృ క్లాస్ కోడ్‌ను మళ్లీ వాడే వీలిస్తుంది, బహురూపత ఒకే పిలుపు (వైశాల్యం() వంటిది) ప్రతి రకానికి సరిగ్గా పని చేసేలా చేస్తుంది. UM⁠L క్లాస్ చిత్రం ఇదంతా ఒకే పేజీలో చూపుతుంది.",
  "p.m":"చూపే భావన","p.n":"ఆబ్జెక్టులు / ఉపక్లాసులు / పిలుపులు","p.v":"విలువ (మార్కు, మొత్తం, పరిమాణం, సభ్యులు)",
  "ex.school":"🏫 క్లాస్, ఆబ్జెక్టులు: విద్యార్థులు","ex.bank":"🏦 ఎన్‌క్యాప్సులేషన్: బ్యాంకు ఖాతా","ex.transport":"🚌 వారసత్వం: వాహనాలు","ex.tiles":"🎨 బహురూపత: నేల టైల్స్","ex.library":"📚 UM⁠L: గ్రంథాలయ వ్యవస్థ",
  "v.obj":"తయారైన ఆబ్జెక్టులు","v.attr":"నిల్వ ఉన్న గుణ విలువలు","v.pass":"మార్కు ≥ {v} ఉన్న ఆబ్జెక్టులు","v.calls":"మెథడ్ పిలుపులు","v.bal":"ప్రస్తుత నిల్వ","v.ref":"తిరస్కరించిన పిలుపులు","v.sub":"ఉపక్లాసులు","v.with":"రాసిన సభ్యులు, వారసత్వంతో","v.without":"రాసిన సభ్యులు, వారసత్వం లేకుండా","v.shapes":"జాబితాలో ఆకారాలు","v.size":"పరిమాణం","v.total":"మొత్తం వైశాల్యం","v.mem":"సభ్యులు","v.max":"ఒక్కో సభ్యునికి పుస్తకాలు (గరిష్ఠం)","v.loans":"అరువు ఆబ్జెక్టులు (గరిష్ఠం)",
  "c.blue":"క్లాస్ = నమూనా పటం","c.new":"కొత్తది","c.nm":"ఆశా,బెన్,చెన్,దివ్య,ఏలి,ఫరా,గోపాల్,హానా","c.pass":"{n} లో {k} ఉత్తీర్ణం","c.priv":"ప్రైవేట్","c.refused":"తిరస్కరణ","c.block":"అడ్డగింపు: ప్రైవేట్","c.hist":"ప్రతి పిలుపు తర్వాత నిల్వ",
  "c.inh3":"3 వారసత్వంగా","c.more":"+ మరో {k}","c.isa":"{s} ఒక {b}","c.count":"వారసత్వంతో {w} · లేకుండా {x}","c.total":"మొత్తం = {t} cm²","c.maxl":"గరిష్ఠ అరువులు = {n} × {v} = {l}",
  "c.code":"కోడ్ (చూపడానికే, నడపం)","c.key":"UM⁠L సంకేతాలు","c.u1":"+ పబ్లిక్    − ప్రైవేట్    # రక్షిత","c.u2":"──▷  వారసత్వం (ఒక … )","c.u3":"───  సంబంధం (వాడుతుంది)","c.u4":"◇──  సముదాయం (దగ్గర ఉంది)","c.u5":"◆──  సంఘటనం (భాగం)","c.u6":"1, 0..n, *  బహుళత",
  "t1.m0":"ఒకే క్లాస్ నుంచి {n} ఆబ్జెక్టులు తయారయ్యాయి. ప్రతిదీ తన పేరు, మార్కు ఉంచుకుంటుంది, కాబట్టి {a} గుణ విలువలు నిల్వ; {k} ఆబ్జెక్టులు ఉత్తీర్ణం({v}) కి అవును అంటాయి.",
  "t1.m1":"{n} పిలుపుల తర్వాత నిల్వ {b}, {f} ఉపసంహరణలు తిరస్కరించబడ్డాయి. బయటి కోడ్ ఏదీ నిల్వను నేరుగా తాకలేదు.",
  "t1.m2":"{n} ఉపక్లాసులు వాహనం నుంచి చక్రాలు, వేగం, కదులు() వారసత్వంగా పొందుతాయి: {x} బదులు {w} సభ్యులు రాస్తాం.",
  "t1.m3":"లూప్ {n} ఆకారాలపై (పరిమాణం {v} cm) వైశాల్యం() పిలుస్తుంది, ఏది ఏమిటో అడగకుండానే. మొత్తం: {t} cm².",
  "t1.m4":"{v} సభ్యులు, ఒక్కొక్కరికి గరిష్ఠంగా {n} పుస్తకాలు: వ్యవస్థలో గరిష్ఠంగా {l} అరువు ఆబ్జెక్టులు.",
  "t2.m0":"క్లాస్ ఒక్కసారే రాస్తాం; ప్రతి ఆబ్జెక్ట్ ఒక ఉదాహరణ, దానికి సొంత స్థితి (గుణ విలువలు), పంచుకునే ప్రవర్తన (మెథడ్‌లు) ఉంటాయి.",
  "t2.m1":"ఎన్‌క్యాప్సులేషన్: గుణం ప్రైవేట్ (−), కాబట్టి పబ్లిక్ మెథడ్‌లు (+) మాత్రమే దాన్ని మార్చగలవు, ప్రతి మార్పును తనిఖీ చేయగలవు.",
  "t2.m2":"వారసత్వం 'ఇది ఒక …' సంబంధాన్ని సూచిస్తుంది. ఉపక్లాస్ మాతృ క్లాస్ నుంచి అన్నీ పొంది, సొంత సభ్యులను జోడించి, ఒక మెథడ్‌ను మార్చి రాయగలదు.",
  "t2.m3":"బహురూపత: ప్రతి ఉపక్లాస్ వైశాల్యం() ని తనదైన రీతిలో రాస్తుంది. ఒకే పిలుపు ప్రతి ఆబ్జెక్ట్‌కు వేరే, సరైన జవాబు ఇస్తుంది.",
  "t2.m4":"UM⁠L క్లాస్ చిత్రంలో ప్రతి క్లాస్ ఒక పెట్టె (పేరు, గుణాలు, మెథడ్‌లు); వారసత్వానికి బాణాలు, సంబంధాలకు బహుళతతో గీతలు.",
  "t3.m0":"అడగండి: క్లాస్ విద్యార్థికి, ఆబ్జెక్ట్ p1 కి తేడా ఏమిటి? మార్కు దేని దగ్గర ఉంది?",
  "t3.m1":"అడగండి: ఏ కోడ్ అయినా నిల్వ = −500 అని రాయనిస్తే ఏమవుతుంది? మార్చే మెథడ్ ఏమి తనిఖీ చేయగలదు?",
  "t3.m2":"అడగండి: బస్సు ఒక వాహనమా? చక్రం ఒక వాహనమా? 'దగ్గర ఉంది' (సముదాయం) ఎప్పుడు మేలు?",
  "t3.m3":"అడగండి: కొత్త షడ్భుజి క్లాస్ కలిపితే లూప్‌లో ఏం మారుతుంది? (ఏమీ మారదు: అదే లాభం.)",
  "t3.m4":"అడగండి: గ్రంథాలయం మూతపడితే పుస్తకాలు మాయమవుతాయా? ఇది సముదాయమా, సంఘటనమా?",
  "t4.school":"పాఠశాల సాఫ్ట్‌వేర్ ప్రతి విద్యార్థికి ఒక ఆబ్జెక్ట్ ఉంచుతుంది, అన్నీ ఒకే క్లాస్ నుంచి.",
  "t4.bank":"బ్యాంకు యాప్‌లు ఖాతా దత్తాంశాన్ని ప్రైవేట్‌గా ఉంచి, తనిఖీ చేసే మెథడ్‌ల ద్వారానే మార్పులు అనుమతిస్తాయి.",
  "t4.transport":"రవాణా, టికెట్ వ్యవస్థలు వారసత్వంతో ప్రతి వాహన రకానికి కోడ్‌ను పంచుకుంటాయి.",
  "t4.tiles":"చిత్రలేఖన, ఆట ప్రోగ్రాములు ప్రతి ఆకారంపై ఒకే విధంగా గీయి() లేదా వైశాల్యం() పిలుస్తాయి.",
  "t4.library":"కోడ్ రాసే ముందు రూపకర్తలు UM⁠L క్లాస్ చిత్రాలు గీస్తారు, జట్టు క్లాసులపై ఏకాభిప్రాయానికి రావడానికి.",
  "t5":"ప్రోగ్రామింగ్ పద్ధతులు: విధానపరమైన కోడ్ దశల జాబితా, OO⁠P దత్తాంశాన్ని దాని మెథడ్‌లతో కలిపి ఉంచుతుంది, ఫంక్షనల్ కోడ్ విలువలను ఫంక్షన్ల గుండా పంపుతుంది. చాలా భాషలు వీటిని కలుపుతాయి.",
  "q1.m0":"బోర్డుపై: {n} విద్యార్థి ఆబ్జెక్టులు, మార్కులు {l}. ఎన్ని ఉత్తీర్ణం({v}) కి సత్యం ఇస్తాయి, ఎన్ని గుణ విలువలు (పేరు, మార్కు) నిల్వ ఉన్నాయి?",
  "s1.m0a":"మార్కులు ≥ {v}: {l}","s1.m0b":"2 గుణాలు × {n} ఆబ్జెక్టులు = {a}","a1.m0":"{k} ఆబ్జెక్టులు; {a} విలువలు",
  "q1.m1":"బోర్డుపై: నిల్వ 100 తో మొదలు. {n} పిలుపులు వంతులవారీగా జమ({v}), ఉపసంహరణ({w}); నిల్వ కంటే పెద్ద ఉపసంహరణ తిరస్కరణ. చివరి నిల్వ కనుగొనండి.",
  "s1.m1":"తిరస్కరించిన పిలుపులు: {f}","a1.m1":"నిల్వ {b}; {f} తిరస్కరణ",
  "q1.m2":"బోర్డుపై: వాహనంలో 3 సభ్యులు, {n} ఉపక్లాసుల్లో ప్రతిదీ 1 జోడిస్తుంది. వారసత్వంతో, లేకుండా ఎన్ని సభ్యులు రాయాలి?",
  "s1.m2a":"లేకుండా: {n} × (3 + 1) = {x}","s1.m2b":"వారసత్వంతో: 3 + {n} × 1 = {w}","a1.m2":"వారసత్వంతో {w}, లేకుండా {x} ({s} ఆదా)",
  "q1.m3":"బోర్డుపై: {n} ఆకారాలు, పరిమాణం {v} cm, క్రమం: వృత్తం (వ్యాసార్ధం), చతురస్రం, సమబాహు త్రిభుజం, దీర్ఘచతురస్రం ({v} × 2·{v}), మళ్లీ అదే. లూప్ కూడే మొత్తం వైశాల్యం కనుగొనండి.",
  "s1.m3":"మొత్తం = {t} cm²",
  "q1.m4":"బోర్డుపై: ఒక సభ్యునికి 0..{n} అరువులు ఉండవచ్చు, గ్రంథాలయంలో {v} సభ్యులు. ప్రతి అరువు సరిగ్గా 1 సభ్యుడిని, 1 పుస్తకాన్ని కలుపుతుంది. అరువు ఆబ్జెక్టుల గరిష్ఠ సంఖ్య ఎంత?",
  "s1.m4a":"ప్రతి సభ్యుడు: గరిష్ఠంగా {n} అరువులు","s1.m4b":"{v} × {n} = {l}","a1.m4":"{l} అరువు ఆబ్జెక్టులు",
  "q2":"ఒక జాబితాలో వ్యాసార్ధం {a} cm ఉన్న {c}, భుజం {b} cm ఉన్న {s} ఉన్నాయి. లూప్ రెండింటి {f}() మొత్తాన్ని ముద్రిస్తుంది. ఏమి ముద్రిస్తుంది?","s2":"మొత్తం = {t}",
  "q3":"ఒక ఖాతా {s} తో మొదలవుతుంది. పిలుపులు: జమ({a}), ఉపసంహరణ({b}), ఉపసంహరణ({c}). నిల్వ కంటే పెద్ద ఉపసంహరణ తిరస్కరణ. చివరి నిల్వ ఎంత?","s3":"నిల్వ ప్రైవేట్, కాబట్టి ప్రతి మార్పు ఈ తనిఖీల గుండా వెళ్తుంది",
  "q4":"{A} లో {k} గుణాలు, {m} మెథడ్‌లు ఉన్నాయి, వాటిలో {s} ఒకటి. {D}({A}) 1 గుణం జోడించి {s} ని మార్చి రాస్తుంది. {D} ఆబ్జెక్ట్‌కు ఎన్ని గుణాలు, మెథడ్‌లు?",
  "s4a":"గుణాలు: {k} వారసత్వం + 1 = {a}","s4b":"మెథడ్‌లు: {m} వారసత్వం + 0 కొత్తవి ({s} మార్చి రాసింది, కలపలేదు) = {m}","a4":"{a} గుణాలు, {b} మెథడ్‌లు",
  "q5":"UM⁠L: ఉపాధ్యాయుడు 1 ─── 1..{c} తరగతి. ఒక పాఠశాలలో {t} ఉపాధ్యాయులు. తరగతుల గరిష్ఠ, కనిష్ఠ సంఖ్యలు ఎంత?",
  "s5a":"ప్రతి ఉపాధ్యాయుడు: 1 నుంచి {c} తరగతులు","s5b":"కనిష్ఠం: {t} × 1 = {t}","a5":"గరిష్ఠం {x}, కనిష్ఠం {y}"
 },
 ta:{
  "name":"பொருள் நோக்கு நிரலாக்கம்: இனக்குழுக்கள், பொருள்கள், மரபுரிமை, பல்லுருவாக்கம்",
  "fsub":"இனக்குழு (கிளாஸ்) ஒரு வரைபடம்; ஒவ்வொரு பொருளும் தன் பண்பு மதிப்புகளை வைத்திருக்கும்; தனிப்பட்ட தரவைப் பொது முறைகள் வழியே மட்டும் அணுகலாம்; துணை இனக்குழு மரபுரிமையாகப் பெற்று மாற்றி எழுதலாம்",
  "idea":"பொருள் நோக்கு நிரலாக்கம் (OO⁠P) நிரலைப் பொருள்களால் கட்டுகிறது. அந்த வகையின் ஒவ்வொரு பொருளுக்கும் உள்ள பண்புகள் (தரவு), முறைகள் (செயல்கள்) இனக்குழுவில் எழுதப்படும். உறைபொதிவு தரவை முறைகளின் பின்னே மறைக்கிறது, மரபுரிமை துணை இனக்குழுவுக்கு மூல இனக்குழுவின் குறிமுறையை மீண்டும் பயன்படுத்த உதவுகிறது, பல்லுருவாக்கம் பரப்பு() போன்ற ஒரே அழைப்பை ஒவ்வொரு வகைக்கும் சரியாகச் செயல்பட வைக்கிறது. UM⁠L இனக்குழு வரைபடம் இதை ஒரே பக்கத்தில் காட்டுகிறது.",
  "p.m":"காட்டும் கருத்து","p.n":"பொருள்கள் / துணை இனக்குழுக்கள் / அழைப்புகள்","p.v":"மதிப்பு (மதிப்பெண், தொகை, அளவு, உறுப்பினர்)",
  "ex.school":"🏫 இனக்குழுவும் பொருள்களும்: மாணவர்கள்","ex.bank":"🏦 உறைபொதிவு: வங்கிக் கணக்கு","ex.transport":"🚌 மரபுரிமை: வாகனங்கள்","ex.tiles":"🎨 பல்லுருவாக்கம்: தரை ஓடுகள்","ex.library":"📚 UM⁠L: நூலக அமைப்பு",
  "v.obj":"உருவான பொருள்கள்","v.attr":"சேமித்த பண்பு மதிப்புகள்","v.pass":"மதிப்பெண் ≥ {v} உள்ள பொருள்கள்","v.calls":"முறை அழைப்புகள்","v.bal":"இப்போதைய இருப்பு","v.ref":"மறுக்கப்பட்ட அழைப்புகள்","v.sub":"துணை இனக்குழுக்கள்","v.with":"எழுதிய உறுப்புகள், மரபுரிமையுடன்","v.without":"எழுதிய உறுப்புகள், மரபுரிமை இன்றி","v.shapes":"பட்டியலில் வடிவங்கள்","v.size":"அளவு","v.total":"மொத்தப் பரப்பு","v.mem":"உறுப்பினர்கள்","v.max":"ஒருவருக்கு நூல்கள் (அதிகம்)","v.loans":"இரவல் பொருள்கள் (அதிகம்)",
  "c.blue":"இனக்குழு = வரைபடம்","c.new":"புதிது","c.nm":"ஆஷா,பென்,சென்,திவ்யா,எலி,ஃபரா,கோபால்,ஹனா","c.pass":"{n} இல் {k} தேர்ச்சி","c.priv":"தனிப்பட்டது","c.refused":"மறுப்பு","c.block":"தடை: தனிப்பட்டது","c.hist":"ஒவ்வொரு அழைப்புக்குப் பின் இருப்பு",
  "c.inh3":"3 மரபுரிமை","c.more":"+ இன்னும் {k}","c.isa":"{s} ஒரு {b}","c.count":"மரபுரிமையுடன் {w} · இன்றி {x}","c.total":"மொத்தம் = {t} cm²","c.maxl":"அதிக இரவல் = {n} × {v} = {l}",
  "c.code":"குறிமுறை (காட்ட மட்டும், இயக்கவில்லை)","c.key":"UM⁠L குறியீடுகள்","c.u1":"+ பொது    − தனிப்பட்டது    # காக்கப்பட்டது","c.u2":"──▷  மரபுரிமை (ஒரு … ஆகும்)","c.u3":"───  தொடர்பு (பயன்படுத்தும்)","c.u4":"◇──  திரட்டு (கொண்டுள்ளது)","c.u5":"◆──  கூட்டமைவு (பகுதி)","c.u6":"1, 0..n, *  பன்மை",
  "t1.m0":"ஒரே இனக்குழுவிலிருந்து {n} பொருள்கள் உருவாயின. ஒவ்வொன்றும் தன் பெயரையும் மதிப்பெண்ணையும் வைத்திருப்பதால் {a} பண்பு மதிப்புகள் சேமிப்பு; {k} பொருள்கள் தேர்ச்சி({v}) க்கு ஆம் என்கின்றன.",
  "t1.m1":"{n} அழைப்புகளுக்குப் பின் இருப்பு {b}, {f} எடுப்புகள் மறுக்கப்பட்டன. வெளிக் குறிமுறை எதுவும் இருப்பை நேரடியாகத் தொடவில்லை.",
  "t1.m2":"{n} துணை இனக்குழுக்கள் வாகனத்திலிருந்து சக்கரங்கள், வேகம், நகர்() ஆகியவற்றை மரபுரிமையாகப் பெறுகின்றன: {x} க்குப் பதில் {w} உறுப்புகள் எழுதுகிறோம்.",
  "t1.m3":"சுழற்சி {n} வடிவங்களில் (அளவு {v} cm) பரப்பு() ஐ அழைக்கிறது, எது என்ன என்று கேட்காமலே. மொத்தம்: {t} cm².",
  "t1.m4":"{v} உறுப்பினர்கள், ஒவ்வொருவருக்கும் அதிகம் {n} நூல்கள்: அமைப்பில் அதிகபட்சம் {l} இரவல் பொருள்கள்.",
  "t2.m0":"இனக்குழு ஒருமுறை எழுதப்படும்; ஒவ்வொரு பொருளும் அதன் ஒரு நிகழ்வு, தனி நிலை (பண்பு மதிப்புகள்), பொதுவான நடத்தை (முறைகள்) கொண்டது.",
  "t2.m1":"உறைபொதிவு: பண்பு தனிப்பட்டது (−), எனவே பொது முறைகள் (+) மட்டுமே அதை மாற்றி ஒவ்வொரு மாற்றத்தையும் சரிபார்க்கலாம்.",
  "t2.m2":"மரபுரிமை 'இது ஒரு …' உறவைக் காட்டுகிறது. துணை இனக்குழு மூலத்திலிருந்து எல்லாம் பெற்று, தன் உறுப்புகளைச் சேர்த்து, ஒரு முறையை மாற்றி எழுதலாம்.",
  "t2.m3":"பல்லுருவாக்கம்: ஒவ்வொரு துணை இனக்குழுவும் பரப்பு() ஐத் தன் வழியில் எழுதுகிறது. ஒரே அழைப்பு ஒவ்வொரு பொருளுக்கும் வேறுபட்ட சரியான விடை தருகிறது.",
  "t2.m4":"UM⁠L இனக்குழு வரைபடத்தில் ஒவ்வொரு இனக்குழுவும் ஒரு பெட்டி (பெயர், பண்புகள், முறைகள்); மரபுரிமைக்கு அம்புகள், தொடர்புகளுக்குப் பன்மையுடன் கோடுகள்.",
  "t3.m0":"கேளுங்கள்: இனக்குழு மாணவருக்கும் பொருள் p1 க்கும் என்ன வேறுபாடு? மதிப்பெண் எதனிடம் உள்ளது?",
  "t3.m1":"கேளுங்கள்: எந்தக் குறிமுறையும் இருப்பு = −500 என எழுத விட்டால் என்ன ஆகும்? மாற்றும் முறை எதைச் சரிபார்க்கலாம்?",
  "t3.m2":"கேளுங்கள்: பேருந்து ஒரு வாகனமா? சக்கரம் ஒரு வாகனமா? 'கொண்டுள்ளது' (திரட்டு) எப்போது சிறந்தது?",
  "t3.m3":"கேளுங்கள்: புதிய அறுகோண இனக்குழுவைச் சேர்த்தால் சுழற்சியில் என்ன மாறும்? (ஒன்றுமில்லை: அதுதான் பயன்.)",
  "t3.m4":"கேளுங்கள்: நூலகம் மூடினால் அதன் நூல்கள் மறைந்துவிடுமா? இது திரட்டா, கூட்டமைவா?",
  "t4.school":"பள்ளி மென்பொருள் ஒவ்வொரு மாணவருக்கும் ஒரு பொருளை வைத்திருக்கிறது, எல்லாம் ஒரே இனக்குழுவிலிருந்து.",
  "t4.bank":"வங்கிச் செயலிகள் கணக்குத் தரவைத் தனிப்பட்டதாக வைத்து, சரிபார்க்கும் முறைகள் வழியே மட்டும் மாற்ற விடுகின்றன.",
  "t4.transport":"போக்குவரத்து, பயணச்சீட்டு அமைப்புகள் மரபுரிமை மூலம் ஒவ்வொரு வாகன வகைக்கும் குறிமுறையைப் பகிர்கின்றன.",
  "t4.tiles":"வரைதல், விளையாட்டு நிரல்கள் ஒவ்வொரு வடிவத்திலும் ஒரே மாதிரி வரை() அல்லது பரப்பு() ஐ அழைக்கின்றன.",
  "t4.library":"குறிமுறை எழுதும் முன் வடிவமைப்பாளர்கள் UM⁠L இனக்குழு வரைபடம் வரைகிறார்கள், குழு இனக்குழுக்களில் உடன்பட.",
  "t5":"நிரலாக்க முறைமைகள்: செயல்முறைக் குறிமுறை படிகளின் பட்டியல், OO⁠P தரவை அதன் முறைகளுடன் சேர்க்கிறது, செயல்கூறு குறிமுறை மதிப்புகளைச் செயல்கூறுகள் வழியே அனுப்புகிறது. பல மொழிகள் இவற்றைக் கலக்கின்றன.",
  "q1.m0":"பலகையில்: {n} மாணவர் பொருள்கள், மதிப்பெண்கள் {l}. எத்தனை தேர்ச்சி({v}) க்கு உண்மை தருகின்றன, எத்தனை பண்பு மதிப்புகள் (பெயர், மதிப்பெண்) சேமிப்பில் உள்ளன?",
  "s1.m0a":"மதிப்பெண் ≥ {v}: {l}","s1.m0b":"2 பண்புகள் × {n} பொருள்கள் = {a}","a1.m0":"{k} பொருள்கள்; {a} மதிப்புகள்",
  "q1.m1":"பலகையில்: இருப்பு 100 இல் தொடக்கம். {n} அழைப்புகள் மாறி மாறி வைப்பு({v}), எடுப்பு({w}); இருப்பை விடப் பெரிய எடுப்பு மறுக்கப்படும். இறுதி இருப்பைக் காண்க.",
  "s1.m1":"மறுக்கப்பட்ட அழைப்புகள்: {f}","a1.m1":"இருப்பு {b}; {f} மறுப்பு",
  "q1.m2":"பலகையில்: வாகனத்தில் 3 உறுப்புகள், {n} துணை இனக்குழுக்களில் ஒவ்வொன்றும் 1 சேர்க்கிறது. மரபுரிமையுடனும் இன்றியும் எத்தனை உறுப்புகள் எழுத வேண்டும்?",
  "s1.m2a":"இன்றி: {n} × (3 + 1) = {x}","s1.m2b":"உடன்: 3 + {n} × 1 = {w}","a1.m2":"உடன் {w}, இன்றி {x} ({s} மிச்சம்)",
  "q1.m3":"பலகையில்: {n} வடிவங்கள், அளவு {v} cm, வரிசை: வட்டம் (ஆரம்), சதுரம், சமபக்க முக்கோணம், செவ்வகம் ({v} × 2·{v}), மீண்டும். சுழற்சி கூட்டும் மொத்தப் பரப்பைக் காண்க.",
  "s1.m3":"மொத்தம் = {t} cm²",
  "q1.m4":"பலகையில்: ஒரு உறுப்பினருக்கு 0..{n} இரவல்கள் இருக்கலாம், நூலகத்தில் {v} உறுப்பினர்கள். ஒவ்வொரு இரவலும் சரியாக 1 உறுப்பினரையும் 1 நூலையும் இணைக்கும். இரவல் பொருள்களின் அதிக எண்ணிக்கை என்ன?",
  "s1.m4a":"ஒவ்வொருவரும்: அதிகம் {n} இரவல்கள்","s1.m4b":"{v} × {n} = {l}","a1.m4":"{l} இரவல் பொருள்கள்",
  "q2":"ஒரு பட்டியலில் ஆரம் {a} cm உள்ள ஒரு {c}, பக்கம் {b} cm உள்ள ஒரு {s} உள்ளன. சுழற்சி இரண்டின் {f}() கூட்டுத்தொகையை அச்சிடுகிறது. என்ன அச்சிடும்?","s2":"கூட்டுத்தொகை = {t}",
  "q3":"ஒரு கணக்கு {s} இல் தொடங்குகிறது. அழைப்புகள்: வைப்பு({a}), எடுப்பு({b}), எடுப்பு({c}). இருப்பை விடப் பெரிய எடுப்பு மறுக்கப்படும். இறுதி இருப்பு என்ன?","s3":"இருப்பு தனிப்பட்டது, எனவே ஒவ்வொரு மாற்றமும் இந்தச் சரிபார்ப்புகள் வழியே செல்கிறது",
  "q4":"{A} இல் {k} பண்புகள், {m} முறைகள் உள்ளன, அவற்றில் {s} ஒன்று. {D}({A}) 1 பண்பைச் சேர்த்து {s} ஐ மாற்றி எழுதுகிறது. {D} பொருளுக்கு எத்தனை பண்புகள், முறைகள்?",
  "s4a":"பண்புகள்: {k} மரபுரிமை + 1 = {a}","s4b":"முறைகள்: {m} மரபுரிமை + 0 புதியவை ({s} மாற்றி எழுதப்பட்டது, சேர்க்கப்படவில்லை) = {m}","a4":"{a} பண்புகள், {b} முறைகள்",
  "q5":"UM⁠L: ஆசிரியர் 1 ─── 1..{c} வகுப்பு. ஒரு பள்ளியில் {t} ஆசிரியர்கள். வகுப்புகளின் அதிக, குறைந்த எண்ணிக்கை என்ன?",
  "s5a":"ஒவ்வொரு ஆசிரியரும்: 1 முதல் {c} வகுப்புகள்","s5b":"குறைந்தது: {t} × 1 = {t}","a5":"அதிகம் {x}, குறைந்தது {y}"
 },
 kn:{
  "name":"ಆಬ್ಜೆಕ್ಟ್ ಓರಿಯೆಂಟೆಡ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್: ಕ್ಲಾಸ್‌ಗಳು, ಆಬ್ಜೆಕ್ಟ್‌ಗಳು, ಉತ್ತರಾಧಿಕಾರ, ಬಹುರೂಪತೆ",
  "fsub":"ಕ್ಲಾಸ್ ಒಂದು ನೀಲನಕ್ಷೆ; ಪ್ರತಿ ಆಬ್ಜೆಕ್ಟ್ ತನ್ನ ಗುಣ ಮೌಲ್ಯಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ; ಖಾಸಗಿ ದತ್ತಾಂಶವನ್ನು ಸಾರ್ವಜನಿಕ ಮೆಥಡ್‌ಗಳ ಮೂಲಕ ಮಾತ್ರ ತಲುಪಬೇಕು; ಉಪಕ್ಲಾಸ್ ಉತ್ತರಾಧಿಕಾರವಾಗಿ ಪಡೆದು ಬದಲಿಸಿ ಬರೆಯಬಹುದು",
  "idea":"ಆಬ್ಜೆಕ್ಟ್ ಓರಿಯೆಂಟೆಡ್ ಪ್ರೋಗ್ರಾಮಿಂಗ್ (OO⁠P) ಪ್ರೋಗ್ರಾಂ ಅನ್ನು ಆಬ್ಜೆಕ್ಟ್‌ಗಳಿಂದ ಕಟ್ಟುತ್ತದೆ. ಆ ಬಗೆಯ ಪ್ರತಿ ಆಬ್ಜೆಕ್ಟ್‌ಗೆ ಇರುವ ಗುಣಗಳು (ದತ್ತಾಂಶ) ಮತ್ತು ಮೆಥಡ್‌ಗಳನ್ನು (ಕೆಲಸಗಳು) ಕ್ಲಾಸ್ ಹೇಳುತ್ತದೆ. ಎನ್‌ಕ್ಯಾಪ್ಸುಲೇಶನ್ ದತ್ತಾಂಶವನ್ನು ಮೆಥಡ್‌ಗಳ ಹಿಂದೆ ಮರೆಮಾಡುತ್ತದೆ, ಉತ್ತರಾಧಿಕಾರ ಉಪಕ್ಲಾಸ್‌ಗೆ ಮೂಲ ಕ್ಲಾಸ್‌ನ ಕೋಡ್ ಮರುಬಳಸಲು ಬಿಡುತ್ತದೆ, ಬಹುರೂಪತೆ ವಿಸ್ತೀರ್ಣ() ನಂತಹ ಒಂದೇ ಕರೆ ಪ್ರತಿ ಬಗೆಗೆ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುವಂತೆ ಮಾಡುತ್ತದೆ. UM⁠L ಕ್ಲಾಸ್ ಚಿತ್ರ ಇದೆಲ್ಲವನ್ನೂ ಒಂದೇ ಪುಟದಲ್ಲಿ ತೋರಿಸುತ್ತದೆ.",
  "p.m":"ತೋರಿಸುವ ವಿಚಾರ","p.n":"ಆಬ್ಜೆಕ್ಟ್‌ಗಳು / ಉಪಕ್ಲಾಸ್‌ಗಳು / ಕರೆಗಳು","p.v":"ಮೌಲ್ಯ (ಅಂಕ, ಮೊತ್ತ, ಗಾತ್ರ, ಸದಸ್ಯರು)",
  "ex.school":"🏫 ಕ್ಲಾಸ್ ಮತ್ತು ಆಬ್ಜೆಕ್ಟ್‌ಗಳು: ವಿದ್ಯಾರ್ಥಿಗಳು","ex.bank":"🏦 ಎನ್‌ಕ್ಯಾಪ್ಸುಲೇಶನ್: ಬ್ಯಾಂಕ್ ಖಾತೆ","ex.transport":"🚌 ಉತ್ತರಾಧಿಕಾರ: ವಾಹನಗಳು","ex.tiles":"🎨 ಬಹುರೂಪತೆ: ನೆಲದ ಟೈಲ್ಸ್","ex.library":"📚 UM⁠L: ಗ್ರಂಥಾಲಯ ವ್ಯವಸ್ಥೆ",
  "v.obj":"ರಚಿಸಿದ ಆಬ್ಜೆಕ್ಟ್‌ಗಳು","v.attr":"ಸಂಗ್ರಹಿಸಿದ ಗುಣ ಮೌಲ್ಯಗಳು","v.pass":"ಅಂಕ ≥ {v} ಇರುವ ಆಬ್ಜೆಕ್ಟ್‌ಗಳು","v.calls":"ಮೆಥಡ್ ಕರೆಗಳು","v.bal":"ಈಗಿನ ಶಿಲ್ಕು","v.ref":"ನಿರಾಕರಿಸಿದ ಕರೆಗಳು","v.sub":"ಉಪಕ್ಲಾಸ್‌ಗಳು","v.with":"ಬರೆದ ಸದಸ್ಯರು, ಉತ್ತರಾಧಿಕಾರದೊಂದಿಗೆ","v.without":"ಬರೆದ ಸದಸ್ಯರು, ಇಲ್ಲದೆ","v.shapes":"ಪಟ್ಟಿಯಲ್ಲಿ ಆಕೃತಿಗಳು","v.size":"ಗಾತ್ರ","v.total":"ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ","v.mem":"ಸದಸ್ಯರು","v.max":"ಪ್ರತಿ ಸದಸ್ಯನಿಗೆ ಪುಸ್ತಕಗಳು (ಗರಿಷ್ಠ)","v.loans":"ಎರವಲು ಆಬ್ಜೆಕ್ಟ್‌ಗಳು (ಗರಿಷ್ಠ)",
  "c.blue":"ಕ್ಲಾಸ್ = ನೀಲನಕ್ಷೆ","c.new":"ಹೊಸದು","c.nm":"ಆಶಾ,ಬೆನ್,ಚೆನ್,ದಿವ್ಯಾ,ಎಲಿ,ಫರಾ,ಗೋಪಾಲ್,ಹಾನಾ","c.pass":"{n} ರಲ್ಲಿ {k} ಉತ್ತೀರ್ಣ","c.priv":"ಖಾಸಗಿ","c.refused":"ನಿರಾಕರಣೆ","c.block":"ತಡೆ: ಖಾಸಗಿ","c.hist":"ಪ್ರತಿ ಕರೆಯ ನಂತರ ಶಿಲ್ಕು",
  "c.inh3":"3 ಉತ್ತರಾಧಿಕಾರ","c.more":"+ ಇನ್ನೂ {k}","c.isa":"{s} ಒಂದು {b}","c.count":"ಉತ್ತರಾಧಿಕಾರದೊಂದಿಗೆ {w} · ಇಲ್ಲದೆ {x}","c.total":"ಒಟ್ಟು = {t} cm²","c.maxl":"ಗರಿಷ್ಠ ಎರವಲು = {n} × {v} = {l}",
  "c.code":"ಕೋಡ್ (ತೋರಿಸಲು ಮಾತ್ರ, ಚಲಾಯಿಸಿಲ್ಲ)","c.key":"UM⁠L ಸಂಕೇತಗಳು","c.u1":"+ ಸಾರ್ವಜನಿಕ    − ಖಾಸಗಿ    # ರಕ್ಷಿತ","c.u2":"──▷  ಉತ್ತರಾಧಿಕಾರ (ಒಂದು … ಆಗಿದೆ)","c.u3":"───  ಸಂಬಂಧ (ಬಳಸುತ್ತದೆ)","c.u4":"◇──  ಸಮುಚ್ಚಯ (ಹೊಂದಿದೆ)","c.u5":"◆──  ಸಂಯೋಜನೆ (ಭಾಗ)","c.u6":"1, 0..n, *  ಬಹುಸಂಖ್ಯೆ",
  "t1.m0":"ಒಂದೇ ಕ್ಲಾಸ್‌ನಿಂದ {n} ಆಬ್ಜೆಕ್ಟ್‌ಗಳು ಆದವು. ಪ್ರತಿಯೊಂದೂ ತನ್ನ ಹೆಸರು, ಅಂಕ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ {a} ಗುಣ ಮೌಲ್ಯಗಳು ಸಂಗ್ರಹ; {k} ಆಬ್ಜೆಕ್ಟ್‌ಗಳು ಉತ್ತೀರ್ಣ({v}) ಗೆ ಹೌದು ಎನ್ನುತ್ತವೆ.",
  "t1.m1":"{n} ಕರೆಗಳ ನಂತರ ಶಿಲ್ಕು {b}, {f} ಹಿಂಪಡೆಯುವಿಕೆಗಳು ನಿರಾಕರಿಸಲ್ಪಟ್ಟವು. ಹೊರಗಿನ ಯಾವ ಕೋಡ್ ಕೂಡ ಶಿಲ್ಕನ್ನು ನೇರವಾಗಿ ಮುಟ್ಟಲಿಲ್ಲ.",
  "t1.m2":"{n} ಉಪಕ್ಲಾಸ್‌ಗಳು ವಾಹನದಿಂದ ಚಕ್ರಗಳು, ವೇಗ, ಚಲಿಸು() ಉತ್ತರಾಧಿಕಾರವಾಗಿ ಪಡೆಯುತ್ತವೆ: {x} ಬದಲು {w} ಸದಸ್ಯರನ್ನು ಬರೆಯುತ್ತೇವೆ.",
  "t1.m3":"ಲೂಪ್ {n} ಆಕೃತಿಗಳ (ಗಾತ್ರ {v} cm) ಮೇಲೆ ವಿಸ್ತೀರ್ಣ() ಕರೆಯುತ್ತದೆ, ಯಾವುದು ಏನು ಎಂದು ಕೇಳದೆ. ಒಟ್ಟು: {t} cm².",
  "t1.m4":"{v} ಸದಸ್ಯರು, ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಗರಿಷ್ಠ {n} ಪುಸ್ತಕಗಳು: ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಗರಿಷ್ಠ {l} ಎರವಲು ಆಬ್ಜೆಕ್ಟ್‌ಗಳು.",
  "t2.m0":"ಕ್ಲಾಸ್ ಅನ್ನು ಒಮ್ಮೆ ಬರೆಯುತ್ತೇವೆ; ಪ್ರತಿ ಆಬ್ಜೆಕ್ಟ್ ಅದರ ಒಂದು ನಿದರ್ಶನ, ಸ್ವಂತ ಸ್ಥಿತಿ (ಗುಣ ಮೌಲ್ಯಗಳು) ಮತ್ತು ಹಂಚಿದ ವರ್ತನೆ (ಮೆಥಡ್‌ಗಳು) ಹೊಂದಿದೆ.",
  "t2.m1":"ಎನ್‌ಕ್ಯಾಪ್ಸುಲೇಶನ್: ಗುಣ ಖಾಸಗಿ (−), ಆದ್ದರಿಂದ ಸಾರ್ವಜನಿಕ ಮೆಥಡ್‌ಗಳು (+) ಮಾತ್ರ ಅದನ್ನು ಬದಲಿಸಿ ಪ್ರತಿ ಬದಲಾವಣೆಯನ್ನು ಪರಿಶೀಲಿಸಬಹುದು.",
  "t2.m2":"ಉತ್ತರಾಧಿಕಾರ 'ಇದು ಒಂದು …' ಸಂಬಂಧವನ್ನು ತೋರಿಸುತ್ತದೆ. ಉಪಕ್ಲಾಸ್ ಮೂಲ ಕ್ಲಾಸ್‌ನಿಂದ ಎಲ್ಲವನ್ನೂ ಪಡೆದು, ಸ್ವಂತ ಸದಸ್ಯರನ್ನು ಸೇರಿಸಿ, ಒಂದು ಮೆಥಡ್ ಬದಲಿಸಿ ಬರೆಯಬಹುದು.",
  "t2.m3":"ಬಹುರೂಪತೆ: ಪ್ರತಿ ಉಪಕ್ಲಾಸ್ ವಿಸ್ತೀರ್ಣ() ಅನ್ನು ತನ್ನದೇ ರೀತಿಯಲ್ಲಿ ಬರೆಯುತ್ತದೆ. ಒಂದೇ ಕರೆ ಪ್ರತಿ ಆಬ್ಜೆಕ್ಟ್‌ಗೆ ಬೇರೆ, ಸರಿಯಾದ ಉತ್ತರ ಕೊಡುತ್ತದೆ.",
  "t2.m4":"UM⁠L ಕ್ಲಾಸ್ ಚಿತ್ರದಲ್ಲಿ ಪ್ರತಿ ಕ್ಲಾಸ್ ಒಂದು ಪೆಟ್ಟಿಗೆ (ಹೆಸರು, ಗುಣಗಳು, ಮೆಥಡ್‌ಗಳು); ಉತ್ತರಾಧಿಕಾರಕ್ಕೆ ಬಾಣಗಳು, ಸಂಬಂಧಗಳಿಗೆ ಬಹುಸಂಖ್ಯೆಯೊಂದಿಗೆ ಗೆರೆಗಳು.",
  "t3.m0":"ಕೇಳಿ: ಕ್ಲಾಸ್ ವಿದ್ಯಾರ್ಥಿ ಮತ್ತು ಆಬ್ಜೆಕ್ಟ್ p1 ನಡುವೆ ವ್ಯತ್ಯಾಸ ಏನು? ಅಂಕ ಯಾವುದರ ಬಳಿ ಇದೆ?",
  "t3.m1":"ಕೇಳಿ: ಯಾವುದೇ ಕೋಡ್ ಶಿಲ್ಕು = −500 ಎಂದು ಬರೆಯಲು ಬಿಟ್ಟರೆ ಏನಾಗುತ್ತದೆ? ಬದಲಿಸುವ ಮೆಥಡ್ ಏನನ್ನು ಪರಿಶೀಲಿಸಬಹುದು?",
  "t3.m2":"ಕೇಳಿ: ಬಸ್ ಒಂದು ವಾಹನವೇ? ಚಕ್ರ ಒಂದು ವಾಹನವೇ? 'ಹೊಂದಿದೆ' (ಸಮುಚ್ಚಯ) ಯಾವಾಗ ಉತ್ತಮ?",
  "t3.m3":"ಕೇಳಿ: ಹೊಸ ಷಡ್ಭುಜ ಕ್ಲಾಸ್ ಸೇರಿಸಿದರೆ ಲೂಪ್‌ನಲ್ಲಿ ಏನು ಬದಲಾಗುತ್ತದೆ? (ಏನೂ ಇಲ್ಲ: ಅದೇ ಲಾಭ.)",
  "t3.m4":"ಕೇಳಿ: ಗ್ರಂಥಾಲಯ ಮುಚ್ಚಿದರೆ ಅದರ ಪುಸ್ತಕಗಳು ಮಾಯವಾಗುತ್ತವೆಯೇ? ಇದು ಸಮುಚ್ಚಯವೇ, ಸಂಯೋಜನೆಯೇ?",
  "t4.school":"ಶಾಲಾ ತಂತ್ರಾಂಶ ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಒಂದು ಆಬ್ಜೆಕ್ಟ್ ಇಡುತ್ತದೆ, ಎಲ್ಲವೂ ಒಂದೇ ಕ್ಲಾಸ್‌ನಿಂದ.",
  "t4.bank":"ಬ್ಯಾಂಕ್ ಆಪ್‌ಗಳು ಖಾತೆ ದತ್ತಾಂಶವನ್ನು ಖಾಸಗಿಯಾಗಿಟ್ಟು, ಪರಿಶೀಲಿಸುವ ಮೆಥಡ್‌ಗಳ ಮೂಲಕ ಮಾತ್ರ ಬದಲಾವಣೆ ಬಿಡುತ್ತವೆ.",
  "t4.transport":"ಸಾರಿಗೆ, ಟಿಕೆಟ್ ವ್ಯವಸ್ಥೆಗಳು ಉತ್ತರಾಧಿಕಾರದಿಂದ ಪ್ರತಿ ವಾಹನ ಬಗೆಗೆ ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ.",
  "t4.tiles":"ಚಿತ್ರ ಮತ್ತು ಆಟದ ಪ್ರೋಗ್ರಾಂಗಳು ಪ್ರತಿ ಆಕೃತಿಯ ಮೇಲೆ ಒಂದೇ ರೀತಿ ಬಿಡಿಸು() ಅಥವಾ ವಿಸ್ತೀರ್ಣ() ಕರೆಯುತ್ತವೆ.",
  "t4.library":"ಕೋಡ್ ಬರೆಯುವ ಮೊದಲು ವಿನ್ಯಾಸಕರು UM⁠L ಕ್ಲಾಸ್ ಚಿತ್ರ ಬಿಡಿಸುತ್ತಾರೆ, ತಂಡ ಕ್ಲಾಸ್‌ಗಳ ಬಗ್ಗೆ ಒಪ್ಪಲು.",
  "t5":"ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಮಾದರಿಗಳು: ಕಾರ್ಯವಿಧಾನದ ಕೋಡ್ ಹಂತಗಳ ಪಟ್ಟಿ, OO⁠P ದತ್ತಾಂಶವನ್ನು ಅದರ ಮೆಥಡ್‌ಗಳೊಂದಿಗೆ ಇಡುತ್ತದೆ, ಫಂಕ್ಷನಲ್ ಕೋಡ್ ಮೌಲ್ಯಗಳನ್ನು ಫಂಕ್ಷನ್‌ಗಳ ಮೂಲಕ ಕಳಿಸುತ್ತದೆ. ಅನೇಕ ಭಾಷೆಗಳು ಇವನ್ನು ಬೆರೆಸುತ್ತವೆ.",
  "q1.m0":"ಫಲಕದಲ್ಲಿ: {n} ವಿದ್ಯಾರ್ಥಿ ಆಬ್ಜೆಕ್ಟ್‌ಗಳು, ಅಂಕಗಳು {l}. ಎಷ್ಟು ಉತ್ತೀರ್ಣ({v}) ಗೆ ಸತ್ಯ ಕೊಡುತ್ತವೆ, ಎಷ್ಟು ಗುಣ ಮೌಲ್ಯಗಳು (ಹೆಸರು, ಅಂಕ) ಸಂಗ್ರಹದಲ್ಲಿವೆ?",
  "s1.m0a":"ಅಂಕ ≥ {v}: {l}","s1.m0b":"2 ಗುಣಗಳು × {n} ಆಬ್ಜೆಕ್ಟ್‌ಗಳು = {a}","a1.m0":"{k} ಆಬ್ಜೆಕ್ಟ್‌ಗಳು; {a} ಮೌಲ್ಯಗಳು",
  "q1.m1":"ಫಲಕದಲ್ಲಿ: ಶಿಲ್ಕು 100 ರಿಂದ ಆರಂಭ. {n} ಕರೆಗಳು ಸರದಿಯಲ್ಲಿ ಜಮೆ({v}), ಹಿಂಪಡೆ({w}); ಶಿಲ್ಕಿಗಿಂತ ದೊಡ್ಡ ಹಿಂಪಡೆಯುವಿಕೆ ನಿರಾಕರಣೆ. ಅಂತಿಮ ಶಿಲ್ಕು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1.m1":"ನಿರಾಕರಿಸಿದ ಕರೆಗಳು: {f}","a1.m1":"ಶಿಲ್ಕು {b}; {f} ನಿರಾಕರಣೆ",
  "q1.m2":"ಫಲಕದಲ್ಲಿ: ವಾಹನದಲ್ಲಿ 3 ಸದಸ್ಯರು, {n} ಉಪಕ್ಲಾಸ್‌ಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ 1 ಸೇರಿಸುತ್ತದೆ. ಉತ್ತರಾಧಿಕಾರದೊಂದಿಗೆ ಮತ್ತು ಇಲ್ಲದೆ ಎಷ್ಟು ಸದಸ್ಯರನ್ನು ಬರೆಯಬೇಕು?",
  "s1.m2a":"ಇಲ್ಲದೆ: {n} × (3 + 1) = {x}","s1.m2b":"ಜೊತೆಗೆ: 3 + {n} × 1 = {w}","a1.m2":"ಜೊತೆಗೆ {w}, ಇಲ್ಲದೆ {x} ({s} ಉಳಿತಾಯ)",
  "q1.m3":"ಫಲಕದಲ್ಲಿ: {n} ಆಕೃತಿಗಳು, ಗಾತ್ರ {v} cm, ಕ್ರಮ: ವೃತ್ತ (ತ್ರಿಜ್ಯ), ಚೌಕ, ಸಮಬಾಹು ತ್ರಿಭುಜ, ಆಯತ ({v} × 2·{v}), ಮತ್ತೆ ಅದೇ. ಲೂಪ್ ಕೂಡಿಸುವ ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1.m3":"ಒಟ್ಟು = {t} cm²",
  "q1.m4":"ಫಲಕದಲ್ಲಿ: ಒಬ್ಬ ಸದಸ್ಯನಿಗೆ 0..{n} ಎರವಲುಗಳು ಇರಬಹುದು, ಗ್ರಂಥಾಲಯದಲ್ಲಿ {v} ಸದಸ್ಯರು. ಪ್ರತಿ ಎರವಲು ನಿಖರವಾಗಿ 1 ಸದಸ್ಯ ಮತ್ತು 1 ಪುಸ್ತಕವನ್ನು ಜೋಡಿಸುತ್ತದೆ. ಎರವಲು ಆಬ್ಜೆಕ್ಟ್‌ಗಳ ಗರಿಷ್ಠ ಸಂಖ್ಯೆ ಎಷ್ಟು?",
  "s1.m4a":"ಪ್ರತಿ ಸದಸ್ಯ: ಗರಿಷ್ಠ {n} ಎರವಲುಗಳು","s1.m4b":"{v} × {n} = {l}","a1.m4":"{l} ಎರವಲು ಆಬ್ಜೆಕ್ಟ್‌ಗಳು",
  "q2":"ಒಂದು ಪಟ್ಟಿಯಲ್ಲಿ ತ್ರಿಜ್ಯ {a} cm ಇರುವ ಒಂದು {c}, ಬಾಹು {b} cm ಇರುವ ಒಂದು {s} ಇವೆ. ಲೂಪ್ ಎರಡರ {f}() ಮೊತ್ತವನ್ನು ಮುದ್ರಿಸುತ್ತದೆ. ಏನು ಮುದ್ರಿಸುತ್ತದೆ?","s2":"ಮೊತ್ತ = {t}",
  "q3":"ಒಂದು ಖಾತೆ {s} ರಿಂದ ಆರಂಭವಾಗುತ್ತದೆ. ಕರೆಗಳು: ಜಮೆ({a}), ಹಿಂಪಡೆ({b}), ಹಿಂಪಡೆ({c}). ಶಿಲ್ಕಿಗಿಂತ ದೊಡ್ಡ ಹಿಂಪಡೆಯುವಿಕೆ ನಿರಾಕರಣೆ. ಅಂತಿಮ ಶಿಲ್ಕು ಎಷ್ಟು?","s3":"ಶಿಲ್ಕು ಖಾಸಗಿ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಬದಲಾವಣೆ ಈ ಪರಿಶೀಲನೆಗಳ ಮೂಲಕ ಹೋಗುತ್ತದೆ",
  "q4":"{A} ನಲ್ಲಿ {k} ಗುಣಗಳು, {m} ಮೆಥಡ್‌ಗಳಿವೆ, ಅವುಗಳಲ್ಲಿ {s} ಒಂದು. {D}({A}) 1 ಗುಣ ಸೇರಿಸಿ {s} ಅನ್ನು ಬದಲಿಸಿ ಬರೆಯುತ್ತದೆ. {D} ಆಬ್ಜೆಕ್ಟ್‌ಗೆ ಎಷ್ಟು ಗುಣಗಳು, ಮೆಥಡ್‌ಗಳು?",
  "s4a":"ಗುಣಗಳು: {k} ಉತ್ತರಾಧಿಕಾರ + 1 = {a}","s4b":"ಮೆಥಡ್‌ಗಳು: {m} ಉತ್ತರಾಧಿಕಾರ + 0 ಹೊಸವು ({s} ಬದಲಿಸಿ ಬರೆದದ್ದು, ಸೇರಿಸಿದ್ದಲ್ಲ) = {m}","a4":"{a} ಗುಣಗಳು, {b} ಮೆಥಡ್‌ಗಳು",
  "q5":"UM⁠L: ಶಿಕ್ಷಕ 1 ─── 1..{c} ತರಗತಿ. ಒಂದು ಶಾಲೆಯಲ್ಲಿ {t} ಶಿಕ್ಷಕರು. ತರಗತಿಗಳ ಗರಿಷ್ಠ, ಕನಿಷ್ಠ ಸಂಖ್ಯೆ ಎಷ್ಟು?",
  "s5a":"ಪ್ರತಿ ಶಿಕ್ಷಕ: 1 ರಿಂದ {c} ತರಗತಿಗಳು","s5b":"ಕನಿಷ್ಠ: {t} × 1 = {t}","a5":"ಗರಿಷ್ಠ {x}, ಕನಿಷ್ಠ {y}"
 }
},
kw:{
  en:{law:["object-oriented","object oriented","oop","class diagram","uml","encapsulation","polymorphism","subclass","superclass","instantiate"],
    ex:{school:["class pupil","pupil","pass mark","objects"],bank:["bank account","private balance","deposit","withdraw"],transport:["vehicle","bus and car","subclasses"],tiles:["shapes","area method","tiles"],library:["library","members, books","loans"]},
    param:{n:["objects"],v:["value"]}},
  es:{law:["orientada a objetos","poo","diagrama de clases","encapsulamiento","polimorfismo","subclase","superclase"],
    ex:{school:["clase alumno","alumno","nota mínima"],bank:["cuenta bancaria","saldo privado","depositar"],transport:["vehículo","autobús","subclases"],tiles:["figuras","método área","baldosas"],library:["biblioteca","préstamos","socios"]},
    param:{n:["objetos"],v:["valor"]}},
  hi:{law:["ऑब्जेक्ट ओरिएंटेड","ऑब्जेक्ट-ओरिएंटेड","वस्तु-उन्मुख","वस्तु उन्मुख","एनकैप्सुलेशन","बहुरूपता","क्लास आरेख","उपक्लास"],
    ex:{school:["विद्यार्थी क्लास","विद्यार्थी"],bank:["बैंक खाता","शेष राशि"],transport:["वाहन","बस"],tiles:["आकृतियाँ","क्षेत्रफल मेथड","टाइल"],library:["पुस्तकालय","उधार"]},
    param:{n:["ऑब्जेक्ट"],v:["मान"]}},
  te:{law:["ఆబ్జెక్ట్ ఓరియంటెడ్","వస్తు ఆధారిత","ఎన్‌క్యాప్సులేషన్","బహురూపత","క్లాస్ చిత్రం","ఉపక్లాస్"],
    ex:{school:["విద్యార్థి క్లాస్","విద్యార్థి"],bank:["బ్యాంకు ఖాతా","నిల్వ"],transport:["వాహనం","బస్సు","వారసత్వం"],tiles:["ఆకారాలు","వైశాల్యం","టైల్స్"],library:["గ్రంథాలయ","అరువు"]},
    param:{n:["ఆబ్జెక్టులు"],v:["విలువ"]}},
  ta:{law:["பொருள் நோக்கு","உறைபொதிவு","பல்லுருவாக்கம்","இனக்குழு வரைபடம்","துணை இனக்குழு"],
    ex:{school:["மாணவர் இனக்குழு","மாணவர்"],bank:["வங்கிக் கணக்கு","இருப்பு"],transport:["வாகன","பேருந்து","மரபுரிமை"],tiles:["வடிவங்கள்","பரப்பு முறை","ஓடுகள்"],library:["நூலக","இரவல்"]},
    param:{n:["பொருள்கள்"],v:["மதிப்பு"]}},
  kn:{law:["ಆಬ್ಜೆಕ್ಟ್ ಓರಿಯೆಂಟೆಡ್","ವಸ್ತು ಆಧಾರಿತ","ಎನ್‌ಕ್ಯಾಪ್ಸುಲೇಶನ್","ಬಹುರೂಪತೆ","ಕ್ಲಾಸ್ ರೇಖಾಚಿತ್ರ","ಉಪಕ್ಲಾಸ್"],
    ex:{school:["ವಿದ್ಯಾರ್ಥಿ ಕ್ಲಾಸ್","ವಿದ್ಯಾರ್ಥಿ"],bank:["ಬ್ಯಾಂಕ್ ಖಾತೆ","ಶಿಲ್ಕು"],transport:["ವಾಹನ","ಬಸ್","ಉತ್ತರಾಧಿಕಾರ"],tiles:["ಆಕೃತಿಗಳು","ವಿಸ್ತೀರ್ಣ","ಟೈಲ್ಸ್"],library:["ಗ್ರಂಥಾಲಯ","ಎರವಲು"]},
    param:{n:["ಆಬ್ಜೆಕ್ಟ್"],v:["ಮೌಲ್ಯ"]}}
}
});
})(window.TB);
