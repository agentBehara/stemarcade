// Hardy–Weinberg Equilibrium (p² + 2pq + q² = 1) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. General education only. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,exT}=TB;
const ID='hardy', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const hs=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const ORD=[...Array(80).keys()].sort((a,b)=>hs(a)-hs(b));   // fixed shuffle: where each individual stands in the crowd
const GC={AA:()=>THEME.good,Aa:()=>THEME.gold,aa:()=>THEME.force};
const r2=x=>Math.round(x*100)/100;
// what disturbs the equilibrium (a mode; language-neutral options): none, gene flow, genetic drift, mutation, selection against aa
const F=['⚖ —','🧳 ⇄','🎲','✴ μ','☠ aa'], FK=['none','flow','drift','mut','sel'], GEN=10;
const fixF=p=>{ if(!F.includes(p.f)) p.f=F[0]; return FK[F.indexOf(p.f)]; };
// q over GEN generations: flow m = 0.1 of migrants with q = 1 − q₀; drift: random sampling of 2N alleles (fixed pseudo-random numbers);
// mutation A → a at u = 0.02 per generation (exaggerated for the board); selection: aa leaves s = 0.5 fewer offspring
function path(fk,q0,N){ const a=[q0]; let q=q0;
  for(let g=1;g<=GEN;g++){
    if(fk==='flow') q=0.9*q+0.1*(1-q0);
    else if(fk==='drift'){ const z=(hs(g*3+1)+hs(g*3+2)+hs(g*3+3)-1.5)*2; q=clamp(q+z*Math.sqrt(Math.max(0,q*(1-q))/(2*N)),0,1); }
    else if(fk==='mut') q=q+0.02*(1-q);
    else if(fk==='sel'){ const d=1-0.5*q*q; q=d>0?q*(1-0.5*q)/d:q; }
    a.push(q); }
  return a; }
TB.topic({
id:ID, subj:'bio', ord:30, short:'p² + 2pq + q² = 1',
hint:[],
route:[{re:'hardy|weinberg|2\\s*pq|p\\s*²\\s*\\+|p\\^?2\\s*\\+\\s*2\\s*pq', kw:'hw', s:9}],   // Hardy–Weinberg / allele-frequency / carrier-count words beat Mendel's crosses and DNA's sickle cell
formula:'p + q = 1 · p² + 2pq + q² = 1',
params:{ q:{l:'p.q',min:0.01,max:0.99,step:0.01}, N:{l:'p.N',min:50,max:10000,step:10}, f:{l:'p.f',choice:F} },
examples:[
  {id:'town',set:{q:0.4,N:5000,f:'⚖ —'},col:['#6d4c41','#42a5f5']},
  {id:'sickle',set:{q:0.1,N:2000,f:'⚖ —'}},
  {id:'cattle',set:{q:0.3,N:400,f:'⚖ —'},col:['#263238','#a1452e']},
  {id:'tongue',set:{q:0.55,N:600,f:'⚖ —'}},
  {id:'island',set:{q:0.3,N:60,f:'🎲'},col:['#4e342e','#e65100']},
  {id:'snail',set:{q:0.5,N:1000,f:'☠ aa'},col:['#8d6e63','#fff176']}
],
calc(p){ const fk=fixF(p), q=p.q, P=1-q, AA=P*P, Aa=2*P*q, aa=q*q, qs=path(fk,q,Math.max(1,+p.N||50));
  return {p:P,q,AA,Aa,aa,nAA:Math.round(AA*p.N),nAa:Math.round(Aa*p.N),naa:Math.round(aa*p.N),k:[Math.round(AA*80),Math.round(Aa*80)],fk,qs,q10:qs[GEN]}; },
vals(p,r,ex){ return [[tx('v.p'),fmt(r.p,2)],[tx('p.q'),fmt(r.q,2)],[tx('v.AA'),fmt(r.AA,4)],[tx('v.Aa'),fmt(r.Aa,4)],[tx('v.aa'),fmt(r.aa,4)],
  [tx('v.n',{N:fmt(p.N,0)}),`≈ ${fmt(r.nAA,0)} AA · ${fmt(r.nAa,0)} Aa · ${fmt(r.naa,0)} aa`],[exT(this,ex,'rec'),fmt(r.aa*100,1)+' %'],
  [tx('v.f'),tx('f.'+r.fk)],[tx('v.q10'),fmt(r.q10,2)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const fk=fixF(p), out=[], dom=exT(this,ex,'dom'), rec=exT(this,ex,'rec'), N=fmt(p.N,0), q=fmt(r.q,2), P=fmt(r.p,2), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and trait names are filled in with {placeholders}.
  out.push((['town','sickle','cattle','tongue','island','snail'].includes(ex.id)?S('st_'+ex.id,{N}):'')+' '+S('genes',{dom,rec,q}));
  out.push(S('bag'));
  out.push(S('calc',{q,P,AA:fmt(r.AA,4),Aa:fmt(r.Aa,4),aa:fmt(r.aa,4)}));
  out.push(S('count',{N,nAA:fmt(r.nAA,0),nAa:fmt(r.nAa,0),naa:fmt(r.naa,0),rec}));
  out.push((fk==='none'?S('none',{q}):S('dist',{f:tx('f.'+fk),q10:fmt(r.q10,2)}))+(ex.id==='sickle'?' '+S('doc'):''));
  out.push(S(fk==='none'?'tryNone':'tryF'));
  return out; },
talk(p,r,ex){ return [tx('t1',{q:fmt(r.q,2),p:fmt(r.p,2)}),tx('t2',{AA:fmt(r.AA,4),Aa:fmt(r.Aa,4),aa:fmt(r.aa,4)}),tx('t3.'+ex.id),
  tx(r.Aa>r.aa?'t4.hide':'t4.big',{nAa:fmt(r.nAa,0),naa:fmt(r.naa,0)}),tx('t5.'+r.fk,{q:fmt(r.q,2),q10:fmt(r.q10,2),N:fmt(p.N,0)}),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, done=t>=999, ph=done?1:clamp((t%6)/3.5,0,1), shown=done?80:Math.max(12,Math.floor(ph*80));
  // ---- the population (80 icons stand for N individuals)
  c.fillStyle=THEME.panel; rr(c,24,48,440,440,16); c.fill();
  label(c,tx('c.pop',{N:fmt(p.N,0)}),244,72,THEME.ink,15);
  for(let i=0;i<shown;i++){ const g=i<r.k[0]?'AA':i<r.k[0]+r.k[1]?'Aa':'aa', pos=ORD[i], x=60+(pos%10)*42, y=118+Math.floor(pos/10)*44, rec=g==='aa';
    c.strokeStyle=GC[g](); c.lineWidth=3; c.beginPath(); c.arc(x,y,17,0,7); c.stroke();
    if(id==='town'||id==='tongue'){ c.fillStyle='#ffcc9a'; c.beginPath(); c.arc(x,y,13,0,7); c.fill();
      if(id==='town'){ c.fillStyle=rec?ex.col[1]:ex.col[0]; c.beginPath(); c.arc(x-5,y-2,3,0,7); c.arc(x+5,y-2,3,0,7); c.fill(); }
      else { c.fillStyle='#333'; c.beginPath(); c.arc(x-5,y-4,2,0,7); c.arc(x+5,y-4,2,0,7); c.fill(); c.strokeStyle='#e53950'; c.lineWidth=3; c.beginPath();
        if(rec){ c.moveTo(x-5,y+5); c.lineTo(x+5,y+5); } else c.arc(x,y+3,4,0.2,Math.PI-0.2); c.stroke(); } }
    else if(id==='island'){ c.fillStyle='#ffcc9a'; c.beginPath(); c.arc(x,y,13,0,7); c.fill(); c.fillStyle=rec?ex.col[1]:ex.col[0]; c.beginPath(); c.arc(x,y-4,13,Math.PI,0); c.fill();
      c.fillStyle='#333'; c.beginPath(); c.arc(x-5,y+1,2,0,7); c.arc(x+5,y+1,2,0,7); c.fill(); }
    else if(id==='snail'){ c.fillStyle='#bcaaa4'; c.beginPath(); c.ellipse(x+2,y+10,15,4,0,0,7); c.fill(); c.fillStyle=rec?ex.col[1]:ex.col[0]; c.beginPath(); c.arc(x,y,12,0,7); c.fill();
      c.strokeStyle='#3e2723'; c.lineWidth=1.5; c.beginPath(); for(let k=0;k<=24;k++){ const a=k*0.5, rr2=11-k*0.42; k?c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2):c.moveTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2); } c.stroke();
      if(!rec){ c.strokeStyle='#3e2723'; c.lineWidth=3; c.beginPath(); c.arc(x,y,7,0,7); c.stroke(); } }
    else if(id==='sickle'){ c.fillStyle='#d32f2f'; c.beginPath(); if(rec){ c.arc(x,y,12,0.4,Math.PI*2-0.4); c.arc(x+7,y,9,Math.PI*2-0.9,0.9,true); } else c.arc(x,y,12,0,7); c.fill();
      if(!rec){ c.fillStyle='#b71c1c'; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } }
    else { c.fillStyle=rec?ex.col[1]:ex.col[0]; c.beginPath(); c.ellipse(x,y+2,12,8,0,0,7); c.fill(); c.beginPath(); c.arc(x+11,y-4,5,0,7); c.fill(); c.fillRect(x-9,y+6,3,7); c.fillRect(x+6,y+6,3,7); }
    if(g==='Aa'){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(x+13,y-13,4,0,7); c.fill(); } }
  if(id==='island'){ c.strokeStyle='#4fc3f7'; c.lineWidth=3; for(let k=0;k<2;k++){ c.beginPath(); for(let xx=40;xx<=448;xx+=8){ const yy=468+k*10+Math.sin(xx/14+(done?0:t*2))*3; xx===40?c.moveTo(xx,yy):c.lineTo(xx,yy); } c.stroke(); } }
  if(id==='snail'){ c.strokeStyle='#66bb6a'; c.lineWidth=2; for(let xx=44;xx<448;xx+=18){ c.beginPath(); c.moveTo(xx,482); c.lineTo(xx+4,466); c.moveTo(xx+6,482); c.lineTo(xx+11,470); c.stroke(); } }
  // random mating: two individuals light up and pass one allele each
  if(!done){ const a=ORD[Math.floor(t*1.3)%80], b=ORD[(Math.floor(t*1.3)*7+3)%80], ax=60+(a%10)*42, ay=118+Math.floor(a/10)*44, bx=60+(b%10)*42, by=118+Math.floor(b/10)*44, f=(t*1.3)%1;
    c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([4,5]); c.beginPath(); c.moveTo(ax,ay); c.lineTo(bx,by); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(ax+(bx-ax)*f,ay+(by-ay)*f,5,0,7); c.fill(); }
  // ---- alleles
  const bx=500, bw=400;
  label(c,tx('c.alle'),bx,60,THEME.muted,14,'left');
  [['A',r.p,THEME.good,'p'],['a',r.q,THEME.force,'q']].forEach(([a,v,col,s],i)=>{ const y=88+i*40; c.fillStyle=THEME.grid; c.fillRect(bx,y,bw,26); c.fillStyle=col; c.fillRect(bx,y,bw*v*(done?1:Math.min(1,ph*1.6)),26);
    label(c,`${a}: ${s} = ${fmt(v,2)}`,bx+10,y+13,col,15,'left'); });
  // ---- genotypes: one stacked bar, then the three rows
  label(c,tx('c.geno'),bx,190,THEME.muted,14,'left');
  let x0=bx; const gk=clamp(ph*1.3-0.3,0,1);
  [['AA',r.AA],['Aa',r.Aa],['aa',r.aa]].forEach(([g,v])=>{ const w=bw*v*(done?1:gk); c.fillStyle=GC[g](); c.fillRect(x0,210,w,30); x0+=w; });
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx,210,bw,30);
  const md=r.fk!=='none', ry=md?256:272, rs=md?22:38, fs=md?14:16;
  [['AA','p²',r.AA,r.nAA],['Aa','2pq',r.Aa,r.nAa],['aa','q²',r.aa,r.naa]].forEach(([g,f,v,n],i)=>{ const y=ry+i*rs;
    label(c,`${g}  ${f} = ${fmt(v,4)}`,bx,y,GC[g](),fs,'left'); label(c,`≈ ${fmt(n,0)}`,bx+bw,y,THEME.ink,fs,'right'); });
  if(!md) label(c,`${fmt(r.AA,4)} + ${fmt(r.Aa,4)} + ${fmt(r.aa,4)} = 1`,bx+bw/2,400,THEME.gold,15);
  else { // q over the next generations with this factor at work
    const gx0=bx+30, gx1=bx+bw-10, gy0=350, gy1=414, X=g=>gx0+(gx1-gx0)*g/GEN, Y=v=>gy1-(gy1-gy0)*v, sh=done?GEN:Math.min(GEN,Math.floor((t%6)*2.2));
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.strokeRect(gx0,gy0,gx1-gx0,gy1-gy0);
    c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.beginPath(); c.moveTo(gx0,Y(r.q)); c.lineTo(gx1,Y(r.q)); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let g=0;g<=sh;g++) g?c.lineTo(X(g),Y(r.qs[g])):c.moveTo(X(g),Y(r.qs[g])); c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(sh),Y(r.qs[sh]),5,0,7); c.fill();
    label(c,'q',bx+12,(gy0+gy1)/2,THEME.force,14); label(c,'0',gx0,gy1+10,THEME.muted,11); label(c,String(GEN),gx1,gy1+10,THEME.muted,11);
    label(c,tx('c.fac',{f:tx('f.'+r.fk),q:fmt(r.q10,2)}),bx+bw/2,gy0-14,THEME.gold,12); }
  readout(c,[tx('r.ph',{dom:exT(this,ex,'dom'),pd:fmt((r.AA+r.Aa)*100,1),rec:exT(this,ex,'rec'),pr:fmt(r.aa*100,1)})],bx-6,436);
},
problems(p,r){
  const n1=Math.round(r.Aa*p.N);
  const cur={from:true,q:tx('q1',{q:fmt(r.q,2),N:fmt(p.N,0)}),steps:[`p = 1 − ${fmt(r.q,2)} = ${fmt(r.p,2)}`,`2pq = 2 × ${fmt(r.p,2)} × ${fmt(r.q,2)} = ${fmt(r.Aa,4)}`,`${fmt(r.Aa,4)} × ${fmt(p.N,0)} ≈ ${fmt(n1,0)}`],ans:tx('a1',{n:fmt(n1,0)})};
  const pc=pick([1,4,9,16,25,36,49]), q2=Math.sqrt(pc/100), p2=r2(1-q2), h=2*p2*q2;
  const q2p={q:tx('q2',{pc}),steps:[`q² = ${fmt(pc/100,2)} → q = √${fmt(pc/100,2)} = ${fmt(q2,1)}`,`p = 1 − ${fmt(q2,1)} = ${fmt(p2,1)}`,`2pq = 2 × ${fmt(p2,1)} × ${fmt(q2,1)} = ${fmt(h,2)}`],ans:tx('a2',{h:fmt(h*100,0)})};
  const q3=pick([0.1,0.2,0.3,0.4,0.5]), N3=pick([200,400,500,1000]), n3=Math.round(q3*q3*N3);
  const q3p={q:tx('q3',{N:N3,q:fmt(q3,1)}),steps:[`q² = ${fmt(q3,1)}² = ${fmt(q3*q3,2)}`,`${fmt(q3*q3,2)} × ${N3} = ${n3}`],ans:tx('a3',{n:n3})};
  const [a,b,cc]=pick([[36,48,16],[49,42,9],[64,32,4],[25,50,25],[81,18,1],[16,48,36]]), k=pick([1,2,5]), A=a*k, B=b*k, C=cc*k, N4=A+B+C, na=2*C+B, nt=2*N4;
  const q4p={q:tx('q4',{N:N4,a:A,b:B,c:C}),steps:[tx('s4a',{c:C,b:B,na}),tx('s4b',{N:N4,nt}),`q = ${na} ÷ ${nt} = ${fmt(na/nt,2)}`],ans:`q = ${fmt(na/nt,2)}`};
  const [q5,m5,qm]=pick([[0.2,0.1,0.8],[0.3,0.2,0.8],[0.1,0.25,0.5],[0.6,0.1,0.2],[0.4,0.2,0.9]]), q5n=(1-m5)*q5+m5*qm;
  const q5p={q:tx('q5',{q:fmt(q5,1),m:fmt(m5*100,0),qm:fmt(qm,1)}),steps:[tx('s5a'),`q′ = (1 − ${fmt(m5,2)}) × ${fmt(q5,1)} + ${fmt(m5,2)} × ${fmt(qm,1)}`,`= ${fmt((1-m5)*q5,3)} + ${fmt(m5*qm,3)} = ${fmt(q5n,3)}`],ans:`q′ = ${fmt(q5n,3)}`};
  const [a6,b6]=pick([[16,25],[9,16],[36,25],[4,9],[49,36]]), qa=Math.sqrt(a6/100), qb=Math.sqrt(b6/100);
  const q6p={q:tx('q6',{a:a6,b:b6}),steps:[`q = √${fmt(a6/100,2)} = ${fmt(qa,1)}`,`q = √${fmt(b6/100,2)} = ${fmt(qb,1)}`,tx('s6c')],ans:tx('a6',{qa:fmt(qa,1),qb:fmt(qb,1)})};
  return [cur,q2p,q3p,q4p,q5p,q6p];
},
parse(q,nums,setP,x){
  const used=v=>nums.filter(n=>n.v===v&&!n.kind).forEach(n=>n.kind='used');
  let m=/(^|[^a-z])q\s*=\s*(0?\.\d+|0|1)(?![\d.])/.exec(q), done=false;
  if(m){ setP('q',+m[2]); used(+m[2]); done=true; }
  else if((m=/(^|[^a-z0-9])p\s*=\s*(0?\.\d+)(?![\d.])/.exec(q))){ setP('q',1-(+m[2]),tx('und.p',{p:fmt(+m[2],2),q:fmt(1-(+m[2]),2)})); used(+m[2]); done=true; }
  else if((m=/(\d+(?:\.\d+)?)\s*%/.exec(q))&&+m[1]>0&&+m[1]<100){ const v=+m[1], qq=Math.sqrt(v/100); setP('q',qq,tx('und.pc',{pc:fmt(v),q:fmt(qq,2)})); used(v); done=true; }
  if(!done){ const d=nums.find(n=>!n.kind&&n.v>0&&n.v<1); if(d){ setP('q',d.v); d.kind='used'; } }
  const big=nums.filter(n=>!n.kind&&n.v>=20&&Number.isInteger(n.v)).sort((a,b)=>b.v-a.v)[0]; if(big){ setP('N',big.v); big.kind='used'; }
  const K=x.KW||{}, fw=[['fdrift',2],['fflow',1],['fmut',3],['fsel',4]].find(([k])=>x.has(q,K[k]||[]));
  if(fw) setP('f',F[fw[1]],tx('und.f',{f:tx('f.'+FK[fw[1]])})); },
tests:[
  ["en","Hardy-Weinberg: 16 % of people in a town have blue eyes, population 5000","town",{"q":0.4,"N":5000}],
  ["en","sickle-cell trait region: 1 % have sickle-cell disease, how many carriers in 2000 people?","sickle",{"q":0.1,"N":2000}],
  ["en","cattle coat colour: herd of 400, red coat allele frequency q = 0.3","cattle",{"q":0.3,"N":400}],
  ["en","school survey of tongue rolling with 600 students, q = 0.55, Hardy Weinberg","tongue",{"q":0.55,"N":600}],
  ["es","Hardy-Weinberg: el 16 % de la gente de un pueblo tiene ojos azules, población 5000","town",{"q":0.4,"N":5000}],
  ["hi","हार्डी-वेनबर्ग: 400 मवेशियों का झुंड, लाल रंग के युग्मविकल्पी की आवृत्ति q = 0.3","cattle",{"q":0.3,"N":400}],
  ["te","హార్డీ-వైన్‌బర్గ్: సికిల్ సెల్ ప్రాంతంలో 2000 మందిలో 1 % మందికి వ్యాధి, వాహకులు ఎందరు?","sickle",{"q":0.1,"N":2000}],
  ["ta","ஹார்டி-வீன்பெர்க்: 600 மாணவர்களிடம் நாக்கு மடிப்பு கணக்கெடுப்பு, q = 0.55","tongue",{"q":0.55,"N":600}],
  ["kn","ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್: ಪಟ್ಟಣದಲ್ಲಿ 16 % ಜನರಿಗೆ ನೀಲಿ ಕಣ್ಣು, ಜನಸಂಖ್ಯೆ 5000","town",{"q":0.4,"N":5000}],
  ["en","Hardy-Weinberg on a small island: founder effect and genetic drift, 60 people, q = 0.3","island",{"q":0.3,"N":60,"f":"🎲"}],
  ["en","Hardy-Weinberg with natural selection against aa: banded snails eaten by thrushes, 1000 snails, q = 0.5","snail",{"q":0.5,"N":1000,"f":"☠ aa"}],
  ["en","Hardy-Weinberg and gene flow: eye colour in a town of 5000, q = 0.4, migrants arrive","town",{"q":0.4,"N":5000,"f":"🧳 ⇄"}],
  ["es","Hardy-Weinberg en una isla pequeña: efecto fundador y deriva génica, 60 personas, q = 0.3","island",{"q":0.3,"N":60,"f":"🎲"}],
  ["es","Hardy-Weinberg con selección natural contra aa: caracoles con bandas, 1000 caracoles, q = 0.5","snail",{"q":0.5,"N":1000,"f":"☠ aa"}],
  ["hi","हार्डी-वेनबर्ग, छोटे द्वीप पर संस्थापक प्रभाव और आनुवंशिक विचलन: 60 लोग, q = 0.3","island",{"q":0.3,"N":60,"f":"🎲"}],
  ["hi","हार्डी-वेनबर्ग, aa के विरुद्ध प्राकृतिक वरण: धारीदार घोंघे, 1000 घोंघे, q = 0.5","snail",{"q":0.5,"N":1000,"f":"☠ aa"}],
  ["te","హార్డీ-వైన్‌బర్గ్, చిన్న దీవిలో స్థాపక ప్రభావం, జన్యు విచలనం: 60 మంది, q = 0.3","island",{"q":0.3,"N":60,"f":"🎲"}],
  ["te","హార్డీ-వైన్‌బర్గ్, aa కి వ్యతిరేకంగా ప్రకృతి వరణం: చారల నత్తలు, 1000 నత్తలు, q = 0.5","snail",{"q":0.5,"N":1000,"f":"☠ aa"}],
  ["ta","ஹார்டி-வீன்பெர்க், சிறிய தீவில் நிறுவனர் விளைவு, மரபணு நகர்வு: 60 பேர், q = 0.3","island",{"q":0.3,"N":60,"f":"🎲"}],
  ["ta","ஹார்டி-வீன்பெர்க், aa க்கு எதிரான இயற்கைத் தேர்வு: பட்டை நத்தைகள், 1000 நத்தைகள், q = 0.5","snail",{"q":0.5,"N":1000,"f":"☠ aa"}],
  ["kn","ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್, ಸಣ್ಣ ದ್ವೀಪದಲ್ಲಿ ಸ್ಥಾಪಕ ಪರಿಣಾಮ, ಆನುವಂಶಿಕ ದಿಕ್ಚ್ಯುತಿ: 60 ಜನ, q = 0.3","island",{"q":0.3,"N":60,"f":"🎲"}],
  ["kn","ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್, aa ವಿರುದ್ಧ ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ: ಪಟ್ಟೆ ಬಸವನಹುಳುಗಳು, 1000 ಬಸವನಹುಳು, q = 0.5","snail",{"q":0.5,"N":1000,"f":"☠ aa"}]
],
i18n:{
 en:{
   "sw.st_town":"In a town of {N} people, eye colour is studied.","sw.st_sickle":"In a region of {N} people, the sickle-cell gene is studied.","sw.st_cattle":"A farm herd of {N} cattle has black or red coats.","sw.st_tongue":"A survey of {N} students asks who can roll their tongue.","sw.st_island":"A small island has only {N} people.","sw.st_snail":"A garden has {N} banded snails.","sw.genes":"A = {dom} (it wins), a = {rec}. Share of a genes: q = {q}.","sw.bag":"Everyone has 2 copies of the gene. Put all copies in one bag: a share p are A, q are a, and p + q = 1. If nothing disturbs the group, the shares stay the same each generation (<b>Hardy–Weinberg</b> balance).","sw.calc":"p = 1 − {q} = {P}. AA = {P} × {P} = {AA}; Aa = 2 × {P} × {q} = {Aa}; aa = {q} × {q} = <b>{aa}</b>.","sw.count":"In {N}: about {nAA} AA, {nAa} Aa (<b>carriers</b>, hiding one a) and {naa} aa ({rec}).","sw.none":"Nothing disturbs it here, so q stays {q}.","sw.dist":"But {f} disturbs it: after 10 generations q ≈ <b>{q10}</b>.","sw.doc":"Doctors and genetic counsellors give real advice.","sw.tryNone":"Try it: pick a disturbing factor (like 🎲 drift) and watch the red q line on the small graph.","sw.tryF":"Try it: change the population size or the factor and watch where the red q line ends after 10 generations.",
  "name":"Hardy–Weinberg Equilibrium",
  "fsub":"allele frequencies (p + q = 1) stay the same from one generation to the next when mating is random and there is no selection, migration or mutation",
  "idea":"Count the alleles in a population: p is the share that are A, q the share that are a, and p + q = 1. If parents pair up at random, each passes A with chance p and a with chance q, so AA = p², Aa = 2pq and aa = q². The three add up to 1 and stay steady.",
  "p.q":"frequency of allele a (q)","p.N":"population size",
  "ex.town":"👁️ Eye colour in a town","ex.sickle":"🩸 Sickle-cell trait region","ex.cattle":"🐄 Cattle coat colour","ex.tongue":"👅 Tongue-rolling survey",
  "town.dom":"brown eyes","town.rec":"blue eyes","sickle.dom":"no disease","sickle.rec":"sickle-cell disease","cattle.dom":"black coat","cattle.rec":"red coat","tongue.dom":"can roll","tongue.rec":"cannot roll",
  "v.p":"frequency of allele A (p)","v.AA":"AA = p²","v.Aa":"Aa = 2pq (carriers)","v.aa":"aa = q²","v.n":"in {N} individuals",
  "t1":"Allele a has frequency q = {q}, so allele A has p = 1 − q = {p}.",
  "t2":"With random mating: AA = p² = {AA}, Aa = 2pq = {Aa}, aa = q² = {aa}. Together they always add up to 1.",
  "t3.town":"A simplified model: real eye colour depends on several genes, but brown over blue is a useful practice case.",
  "t3.sickle":"Carriers (Aa) have the sickle-cell trait and are usually healthy; where malaria is common the trait gives some protection, so the allele stays common. General education only: screening is available, and anyone with symptoms should see a doctor.",
  "t3.cattle":"Ask: a farmer wants no red calves. Why does selling every red (aa) animal barely lower q when q is small?",
  "t3.tongue":"A classroom favourite, with a caution: tongue rolling is not really controlled by one gene. Use it to practise the maths, not as true genetics.",
  "t4.hide":"Here carriers ({nAa}) outnumber aa ({naa}): when an allele is rare, most of its copies hide in carriers.",
  "t4.big":"Here q is large, so aa ({naa}) is as common as or more common than carriers ({nAa}).",
  "und.p":"p = {p} → q = {q}","und.pc":"aa = {pc} % → q = {q}",
  "c.pop":"population: {N}","c.alle":"alleles","c.geno":"genotypes",
  "r.ph":"{dom} {pd} % · {rec} {pr} %",
  "q1":"On the board: q = {q} in a population of {N}. About how many individuals are expected to be carriers (Aa)?","a1":"about {n} carriers",
  "q2":"In a population {pc} % show the recessive trait (aa). What percentage are expected to be carriers (Aa)?","a2":"{h} % carriers",
  "q3":"A herd of {N} cattle has q = {q} for the red-coat allele (red = aa). About how many red cattle are expected?","a3":"about {n} red cattle",
  "q4":"A survey of {N} people finds {a} AA, {b} Aa and {c} aa. What is q, the frequency of allele a?",
  "s4a":"Copies of a: 2 × {c} + {b} = {na}","s4b":"All alleles: 2 × {N} = {nt}",
  "p.f":"what disturbs it","ex.island":"🏝️ Small island (founder effect)",
  "ex.snail":"🐌 Banded snails in a garden","island.dom":"dark hair",
  "island.rec":"red hair","snail.dom":"banded shell",
  "snail.rec":"plain yellow shell","t3.island":"Founder effect: a few settlers carry only a sample of the original gene pool, so allele frequencies can differ just by chance. In a small population genetic drift can even fix or lose an allele.",
  "t3.snail":"Ask: thrushes find plain yellow (aa) snails more easily on dark soil. Why does q fall quickly at first and then more and more slowly?","v.f":"disturbing factor",
  "v.q10":"q after 10 generations","f.none":"none (equilibrium)",
  "f.flow":"gene flow (migration)","f.drift":"genetic drift (chance)",
  "f.mut":"mutation","f.sel":"natural selection against aa",
  "t5.none":"No disturbing factor: q stays {q} generation after generation. Change the mode to see what breaks the equilibrium.","t5.flow":"Gene flow: each generation 10 % of the parents are migrants from a population with different allele frequencies, so q moves from {q} to {q10} in 10 generations.",
  "t5.drift":"Genetic drift: in a population of only {N}, chance decides which alleles are passed on, so q wanders from {q} to {q10}. The smaller the population, the bigger the jumps.","t5.mut":"Mutation: A changes into a in 2 % of copies each generation (a classroom value; real rates are far smaller), so q rises from {q} to {q10}.",
  "t5.sel":"Natural selection: aa individuals leave half as many offspring, so q falls from {q} to {q10}. A change in allele frequencies over generations is evolution.","t6":"Five factors upset the equilibrium: gene flow, genetic drift, mutation, genetic recombination and natural selection. Recombination during meiosis makes new combinations of alleles, the variation that selection acts on.",
  "c.fac":"{f} · q₁₀ = {q}","q5":"Gene flow: an island population has q = {q}. Each generation {m} % of the parents are migrants with q = {qm}. What is q in the next generation?",
  "s5a":"Mix the two groups by their shares: q′ = (1 − m) × q + m × q(migrants)","q6":"In one generation {a} % of a population are aa; a few generations later {b} % are aa. Find q each time. Is the population evolving?",
  "s6c":"q has changed, so the allele frequencies are not stable: the population is not in Hardy–Weinberg equilibrium.","a6":"q went from {qa} to {qb}: yes, it is evolving",
  "und.f":"mode: {f}"
 },
 es:{
   "sw.st_town":"En un pueblo de {N} personas se estudia el color de ojos.","sw.st_sickle":"En una región de {N} personas se estudia el gen de las células falciformes.","sw.st_cattle":"Un rebaño de {N} reses tiene el pelaje negro o rojo.","sw.st_tongue":"Una encuesta a {N} estudiantes pregunta quién puede enrollar la lengua.","sw.st_island":"Una isla pequeña tiene solo {N} personas.","sw.st_snail":"Un jardín tiene {N} caracoles con bandas.","sw.genes":"A = {dom} (gana), a = {rec}. Parte de genes a: q = {q}.","sw.bag":"Todos tenemos 2 copias del gen. Mete todas las copias en una bolsa: una parte p son A, q son a, y p + q = 1. Si nada altera el grupo, las partes siguen iguales en cada generación (equilibrio de <b>Hardy–Weinberg</b>).","sw.calc":"p = 1 − {q} = {P}. AA = {P} × {P} = {AA}; Aa = 2 × {P} × {q} = {Aa}; aa = {q} × {q} = <b>{aa}</b>.","sw.count":"En {N}: unos {nAA} AA, {nAa} Aa (<b>portadores</b>, que esconden un a) y {naa} aa ({rec}).","sw.none":"Aquí nada lo altera, así que q sigue en {q}.","sw.dist":"Pero esto lo altera: {f}. Tras 10 generaciones q ≈ <b>{q10}</b>.","sw.doc":"Los médicos y los asesores genéticos dan consejos reales.","sw.tryNone":"Pruébalo: elige un factor que altere (como la 🎲 deriva) y mira la línea roja de q en el gráfico pequeño.","sw.tryF":"Pruébalo: cambia el tamaño de la población o el factor y mira dónde acaba la línea roja de q tras 10 generaciones.",
  "name":"Equilibrio de Hardy-Weinberg",
  "fsub":"las frecuencias alélicas (p + q = 1) se mantienen de una generación a otra si el apareamiento es al azar y no hay selección, migración ni mutación",
  "idea":"Cuenta los alelos de una población: p es la fracción que son A, q la fracción que son a, y p + q = 1. Si los padres se emparejan al azar, cada uno pasa A con probabilidad p y a con probabilidad q, así que AA = p², Aa = 2pq y aa = q². Las tres suman 1 y se mantienen estables.",
  "p.q":"frecuencia del alelo a (q)","p.N":"tamaño de la población",
  "ex.town":"👁️ Color de ojos en un pueblo","ex.sickle":"🩸 Región con rasgo falciforme","ex.cattle":"🐄 Color del pelaje del ganado","ex.tongue":"👅 Encuesta de enrollar la lengua",
  "town.dom":"ojos marrones","town.rec":"ojos azules","sickle.dom":"sin enfermedad","sickle.rec":"anemia falciforme","cattle.dom":"pelaje negro","cattle.rec":"pelaje rojo","tongue.dom":"la enrolla","tongue.rec":"no la enrolla",
  "v.p":"frecuencia del alelo A (p)","v.AA":"AA = p²","v.Aa":"Aa = 2pq (portadores)","v.aa":"aa = q²","v.n":"en {N} individuos",
  "t1":"El alelo a tiene frecuencia q = {q}, así que el alelo A tiene p = 1 − q = {p}.",
  "t2":"Con apareamiento al azar: AA = p² = {AA}, Aa = 2pq = {Aa}, aa = q² = {aa}. Juntas siempre suman 1.",
  "t3.town":"Un modelo simplificado: el color real de los ojos depende de varios genes, pero marrón sobre azul es un buen caso de práctica.",
  "t3.sickle":"Los portadores (Aa) tienen el rasgo falciforme y suelen estar sanos; donde la malaria es frecuente el rasgo protege algo, por eso el alelo sigue siendo común. Solo educación general: existen pruebas de detección y quien tenga síntomas debe consultar a un médico.",
  "t3.cattle":"Pregunta: un ganadero no quiere terneros rojos. ¿Por qué vender todos los animales rojos (aa) apenas baja q cuando q es pequeña?",
  "t3.tongue":"Un clásico del aula, con una advertencia: enrollar la lengua no depende en realidad de un solo gen. Úsalo para practicar las cuentas, no como genética real.",
  "t4.hide":"Aquí los portadores ({nAa}) superan a los aa ({naa}): cuando un alelo es raro, la mayoría de sus copias se esconden en portadores.",
  "t4.big":"Aquí q es grande, así que los aa ({naa}) son tan o más comunes que los portadores ({nAa}).",
  "und.p":"p = {p} → q = {q}","und.pc":"aa = {pc} % → q = {q}",
  "c.pop":"población: {N}","c.alle":"alelos","c.geno":"genotipos",
  "r.ph":"{dom} {pd} % · {rec} {pr} %",
  "q1":"En la pizarra: q = {q} en una población de {N}. ¿Cuántos individuos se espera, más o menos, que sean portadores (Aa)?","a1":"unos {n} portadores",
  "q2":"En una población el {pc} % muestra el rasgo recesivo (aa). ¿Qué porcentaje se espera que sean portadores (Aa)?","a2":"{h} % portadores",
  "q3":"Un rebaño de {N} reses tiene q = {q} para el alelo de pelaje rojo (rojo = aa). ¿Cuántas reses rojas se esperan, más o menos?","a3":"unas {n} reses rojas",
  "q4":"Una encuesta a {N} personas encuentra {a} AA, {b} Aa y {c} aa. ¿Cuánto vale q, la frecuencia del alelo a?",
  "s4a":"Copias de a: 2 × {c} + {b} = {na}","s4b":"Todos los alelos: 2 × {N} = {nt}",
  "p.f":"qué la altera","ex.island":"🏝️ Isla pequeña (efecto fundador)",
  "ex.snail":"🐌 Caracoles con bandas en un jardín","island.dom":"pelo oscuro",
  "island.rec":"pelo rojo","snail.dom":"concha con bandas",
  "snail.rec":"concha amarilla lisa","t3.island":"Efecto fundador: unos pocos colonos llevan solo una muestra del acervo genético original, así que las frecuencias alélicas pueden diferir por puro azar. En una población pequeña la deriva génica puede incluso fijar o eliminar un alelo.",
  "t3.snail":"Pregunta: los zorzales encuentran con más facilidad los caracoles amarillos lisos (aa) sobre la tierra oscura. ¿Por qué q baja rápido al principio y luego cada vez más despacio?","v.f":"factor que la altera",
  "v.q10":"q después de 10 generaciones","f.none":"ninguno (equilibrio)",
  "f.flow":"flujo génico (migración)","f.drift":"deriva génica (azar)",
  "f.mut":"mutación","f.sel":"selección natural contra aa",
  "t5.none":"Sin factor que la altere: q se mantiene en {q} generación tras generación. Cambia el modo para ver qué rompe el equilibrio.","t5.flow":"Flujo génico: en cada generación el 10 % de los padres son migrantes de una población con otras frecuencias alélicas, así que q pasa de {q} a {q10} en 10 generaciones.",
  "t5.drift":"Deriva génica: en una población de solo {N}, el azar decide qué alelos se transmiten, así que q va de {q} a {q10}. Cuanto menor es la población, mayores son los saltos.","t5.mut":"Mutación: A se convierte en a en el 2 % de las copias en cada generación (un valor de clase; las tasas reales son mucho menores), así que q sube de {q} a {q10}.",
  "t5.sel":"Selección natural: los aa dejan la mitad de descendientes, así que q baja de {q} a {q10}. Un cambio de las frecuencias alélicas a lo largo de las generaciones es evolución.","t6":"Cinco factores alteran el equilibrio: flujo génico, deriva génica, mutación, recombinación genética y selección natural. La recombinación en la meiosis crea nuevas combinaciones de alelos, la variación sobre la que actúa la selección.",
  "c.fac":"{f} · q₁₀ = {q}","q5":"Flujo génico: una población isleña tiene q = {q}. En cada generación el {m} % de los padres son migrantes con q = {qm}. ¿Cuánto vale q en la siguiente generación?",
  "s5a":"Mezcla los dos grupos según su proporción: q′ = (1 − m) × q + m × q(migrantes)","q6":"En una generación el {a} % de una población es aa; unas generaciones después el {b} % es aa. Halla q cada vez. ¿Está evolucionando la población?",
  "s6c":"q ha cambiado, así que las frecuencias alélicas no son estables: la población no está en equilibrio de Hardy-Weinberg.","a6":"q pasó de {qa} a {qb}: sí, está evolucionando",
  "und.f":"modo: {f}"
 },
 hi:{
   "sw.st_town":"{N} लोगों के एक कस्बे में आँखों के रंग का अध्ययन होता है।","sw.st_sickle":"{N} लोगों के एक क्षेत्र में सिकल-सेल जीन का अध्ययन होता है।","sw.st_cattle":"एक खेत के {N} मवेशियों के झुंड की खाल काली या लाल है।","sw.st_tongue":"{N} छात्रों के एक सर्वे में पूछा जाता है कि कौन जीभ मोड़ सकता है।","sw.st_island":"एक छोटे द्वीप पर केवल {N} लोग हैं।","sw.st_snail":"एक बग़ीचे में {N} धारीदार घोंघे हैं।","sw.genes":"A = {dom} (यह जीतता है), a = {rec}। a जीनों का हिस्सा: q = {q}।","sw.bag":"हर किसी के पास जीन की 2 प्रतियाँ होती हैं। सारी प्रतियाँ एक थैले में डालो: हिस्सा p A है, q a है, और p + q = 1। अगर समूह को कुछ न छेड़े, तो हर पीढ़ी में हिस्से वही रहते हैं (<b>हार्डी-वेनबर्ग</b> साम्य)।","sw.calc":"p = 1 − {q} = {P}। AA = {P} × {P} = {AA}; Aa = 2 × {P} × {q} = {Aa}; aa = {q} × {q} = <b>{aa}</b>।","sw.count":"{N} में: लगभग {nAA} AA, {nAa} Aa (<b>वाहक</b>, जो एक a छिपाए हैं) और {naa} aa ({rec})।","sw.none":"यहाँ इसे कुछ नहीं छेड़ता, इसलिए q {q} ही रहता है।","sw.dist":"पर इसे यह छेड़ता है: {f}। 10 पीढ़ियों बाद q ≈ <b>{q10}</b>।","sw.doc":"असली सलाह डॉक्टर और आनुवंशिक परामर्शदाता देते हैं।","sw.tryNone":"करके देखो: कोई छेड़ने वाला कारक चुनो (जैसे 🎲 विचलन) और छोटे ग्राफ़ पर लाल q रेखा देखो।","sw.tryF":"करके देखो: जनसंख्या का आकार या कारक बदलो और देखो कि 10 पीढ़ियों बाद लाल q रेखा कहाँ ख़त्म होती है।",
  "name":"हार्डी-वेनबर्ग साम्य",
  "fsub":"यदि संगम यादृच्छिक हो और चयन, प्रवास या उत्परिवर्तन न हो, तो युग्मविकल्पी आवृत्तियाँ (p + q = 1) एक पीढ़ी से अगली पीढ़ी तक वही रहती हैं",
  "idea":"किसी समष्टि के युग्मविकल्पी गिनिए: p उनमें A का भाग है, q उनमें a का भाग है, और p + q = 1. यदि माता-पिता के जोड़े यादृच्छिक बनें, तो हर एक A को p संभावना से और a को q संभावना से आगे देता है, इसलिए AA = p², Aa = 2pq और aa = q²। तीनों का योग 1 है और ये स्थिर रहते हैं।",
  "p.q":"युग्मविकल्पी a की आवृत्ति (q)","p.N":"समष्टि का आकार",
  "ex.town":"👁️ एक कस्बे में आँखों का रंग","ex.sickle":"🩸 सिकल सेल लक्षण वाला क्षेत्र","ex.cattle":"🐄 मवेशियों की खाल का रंग","ex.tongue":"👅 जीभ मोड़ने का सर्वेक्षण",
  "town.dom":"भूरी आँखें","town.rec":"नीली आँखें","sickle.dom":"रोग नहीं","sickle.rec":"सिकल सेल रोग","cattle.dom":"काली खाल","cattle.rec":"लाल खाल","tongue.dom":"मोड़ सकते हैं","tongue.rec":"नहीं मोड़ सकते",
  "v.p":"युग्मविकल्पी A की आवृत्ति (p)","v.AA":"AA = p²","v.Aa":"Aa = 2pq (वाहक)","v.aa":"aa = q²","v.n":"{N} सदस्यों में",
  "t1":"युग्मविकल्पी a की आवृत्ति q = {q} है, इसलिए युग्मविकल्पी A की आवृत्ति p = 1 − q = {p} है।",
  "t2":"यादृच्छिक संगम में: AA = p² = {AA}, Aa = 2pq = {Aa}, aa = q² = {aa}। इनका योग हमेशा 1 होता है।",
  "t3.town":"यह सरल मॉडल है: आँखों का असली रंग कई जीनों पर निर्भर करता है, पर भूरी पर नीली का उदाहरण अभ्यास के लिए उपयोगी है।",
  "t3.sickle":"वाहक (Aa) में सिकल सेल लक्षण होता है और वे प्रायः स्वस्थ रहते हैं; जहाँ मलेरिया अधिक है, वहाँ यह लक्षण कुछ सुरक्षा देता है, इसलिए यह युग्मविकल्पी आम बना रहता है। यह केवल सामान्य शिक्षा है: जाँच उपलब्ध है, और लक्षण होने पर डॉक्टर से मिलें।",
  "t3.cattle":"पूछिए: किसान को लाल बछड़े नहीं चाहिए। q छोटा हो तो सभी लाल (aa) पशु बेचने से भी q बहुत कम क्यों नहीं होता?",
  "t3.tongue":"कक्षा का प्रिय उदाहरण, पर सावधानी: जीभ मोड़ना वास्तव में एक ही जीन से तय नहीं होता। इसे गणित के अभ्यास के लिए लें, असली आनुवंशिकी के रूप में नहीं।",
  "t4.hide":"यहाँ वाहक ({nAa}) aa ({naa}) से अधिक हैं: जब युग्मविकल्पी दुर्लभ होता है, तो उसकी अधिकतर प्रतियाँ वाहकों में छिपी रहती हैं।",
  "t4.big":"यहाँ q बड़ा है, इसलिए aa ({naa}) वाहकों ({nAa}) जितने या उनसे अधिक हैं।",
  "und.p":"p = {p} → q = {q}","und.pc":"aa = {pc} % → q = {q}",
  "c.pop":"समष्टि: {N}","c.alle":"युग्मविकल्पी","c.geno":"जीनोटाइप",
  "r.ph":"{dom} {pd} % · {rec} {pr} %",
  "q1":"बोर्ड पर: {N} की समष्टि में q = {q}। लगभग कितने सदस्यों के वाहक (Aa) होने की संभावना है?","a1":"लगभग {n} वाहक",
  "q2":"एक समष्टि में {pc} % अप्रभावी लक्षण (aa) दिखाते हैं। कितने प्रतिशत के वाहक (Aa) होने की संभावना है?","a2":"{h} % वाहक",
  "q3":"{N} मवेशियों के झुंड में लाल खाल वाले युग्मविकल्पी के लिए q = {q} है (लाल = aa)। लगभग कितने लाल पशु होने की संभावना है?","a3":"लगभग {n} लाल पशु",
  "q4":"{N} लोगों के सर्वेक्षण में {a} AA, {b} Aa और {c} aa मिलते हैं। युग्मविकल्पी a की आवृत्ति q क्या है?",
  "s4a":"a की प्रतियाँ: 2 × {c} + {b} = {na}","s4b":"सभी युग्मविकल्पी: 2 × {N} = {nt}",
  "p.f":"क्या बिगाड़ता है","ex.island":"🏝️ छोटा द्वीप (संस्थापक प्रभाव)",
  "ex.snail":"🐌 बगीचे में धारीदार घोंघे","island.dom":"काले बाल",
  "island.rec":"लाल बाल","snail.dom":"धारीदार कवच",
  "snail.rec":"सादा पीला कवच","t3.island":"संस्थापक प्रभाव: कुछ ही बसने वाले मूल जीन पूल का केवल एक नमूना साथ लाते हैं, इसलिए युग्मविकल्पी आवृत्तियाँ केवल संयोग से अलग हो सकती हैं। छोटी समष्टि में आनुवंशिक विचलन किसी युग्मविकल्पी को स्थिर भी कर सकता है या मिटा भी सकता है।",
  "t3.snail":"पूछिए: थ्रश पक्षी गहरी मिट्टी पर सादे पीले (aa) घोंघों को आसानी से ढूँढ लेते हैं। q पहले तेज़ी से और फिर धीरे-धीरे क्यों घटता है?","v.f":"बिगाड़ने वाला कारक",
  "v.q10":"10 पीढ़ियों बाद q","f.none":"कोई नहीं (साम्य)",
  "f.flow":"जीन प्रवाह (प्रवास)","f.drift":"आनुवंशिक विचलन (संयोग)",
  "f.mut":"उत्परिवर्तन","f.sel":"aa के विरुद्ध प्राकृतिक वरण",
  "t5.none":"कोई बिगाड़ने वाला कारक नहीं: q पीढ़ी दर पीढ़ी {q} ही रहता है। साम्य किससे टूटता है, यह देखने के लिए विधि बदलिए।","t5.flow":"जीन प्रवाह: हर पीढ़ी में 10 % माता-पिता दूसरी आवृत्तियों वाली समष्टि से आए प्रवासी हैं, इसलिए 10 पीढ़ियों में q {q} से {q10} हो जाता है।",
  "t5.drift":"आनुवंशिक विचलन: केवल {N} की समष्टि में संयोग तय करता है कि कौन से युग्मविकल्पी आगे जाएँगे, इसलिए q {q} से भटककर {q10} हो जाता है। समष्टि जितनी छोटी, उछाल उतने बड़े।","t5.mut":"उत्परिवर्तन: हर पीढ़ी में 2 % प्रतियों में A बदलकर a बनता है (कक्षा का मान; असली दरें बहुत छोटी हैं), इसलिए q {q} से बढ़कर {q10} हो जाता है।",
  "t5.sel":"प्राकृतिक वरण: aa सदस्य आधी संतानें छोड़ते हैं, इसलिए q {q} से घटकर {q10} हो जाता है। पीढ़ियों में युग्मविकल्पी आवृत्तियों का बदलना ही विकास है।","t6":"पाँच कारक साम्य बिगाड़ते हैं: जीन प्रवाह, आनुवंशिक विचलन, उत्परिवर्तन, आनुवंशिक पुनर्योजन और प्राकृतिक वरण। अर्धसूत्री विभाजन में पुनर्योजन युग्मविकल्पियों के नए संयोजन बनाता है, यही विविधता है जिस पर वरण काम करता है।",
  "c.fac":"{f} · q₁₀ = {q}","q5":"जीन प्रवाह: एक द्वीप की समष्टि में q = {q} है। हर पीढ़ी में {m} % माता-पिता q = {qm} वाले प्रवासी हैं। अगली पीढ़ी में q क्या होगा?",
  "s5a":"दोनों समूहों को उनके हिस्से के अनुसार मिलाइए: q′ = (1 − m) × q + m × q(प्रवासी)","q6":"एक पीढ़ी में समष्टि के {a} % सदस्य aa हैं; कुछ पीढ़ियों बाद {b} % aa हैं। दोनों बार q ज्ञात कीजिए। क्या समष्टि में विकास हो रहा है?",
  "s6c":"q बदल गया है, इसलिए युग्मविकल्पी आवृत्तियाँ स्थिर नहीं हैं: समष्टि हार्डी-वेनबर्ग साम्य में नहीं है।","a6":"q {qa} से {qb} हुआ: हाँ, विकास हो रहा है",
  "und.f":"विधि: {f}"
 },
 te:{
   "sw.st_town":"{N} మంది ఉన్న ఒక పట్టణంలో కంటి రంగును అధ్యయనం చేస్తారు.","sw.st_sickle":"{N} మంది ఉన్న ఒక ప్రాంతంలో సికిల్-సెల్ జన్యువును అధ్యయనం చేస్తారు.","sw.st_cattle":"ఒక పొలంలోని {N} పశువుల మందకు నల్లని లేదా ఎర్రని చర్మం ఉంది.","sw.st_tongue":"{N} మంది విద్యార్థుల సర్వే ఎవరు నాలుక మడవగలరో అడుగుతుంది.","sw.st_island":"ఒక చిన్న దీవిలో కేవలం {N} మంది ఉన్నారు.","sw.st_snail":"ఒక తోటలో {N} చారల నత్తలు ఉన్నాయి.","sw.genes":"A = {dom} (ఇది గెలుస్తుంది), a = {rec}. a జన్యువుల వాటా: q = {q}.","sw.bag":"ప్రతి ఒక్కరికీ జన్యువు 2 ప్రతులు ఉంటాయి. అన్ని ప్రతులనూ ఒక సంచిలో వేయి: వాటా p A, q a, p + q = 1. గుంపును ఏదీ కదిలించకపోతే, ప్రతి తరంలోనూ వాటాలు అలాగే ఉంటాయి (<b>హార్డీ-వైన్‌బర్గ్</b> సమతాస్థితి).","sw.calc":"p = 1 − {q} = {P}. AA = {P} × {P} = {AA}; Aa = 2 × {P} × {q} = {Aa}; aa = {q} × {q} = <b>{aa}</b>.","sw.count":"{N} లో: సుమారు {nAA} AA, {nAa} Aa (<b>వాహకులు</b>, ఒక a ను దాచుకున్నవారు), {naa} aa ({rec}).","sw.none":"ఇక్కడ దీన్ని ఏదీ కదిలించదు, కాబట్టి q {q} గానే ఉంటుంది.","sw.dist":"కానీ దీన్ని కదిలించేది: {f}. 10 తరాల తర్వాత q ≈ <b>{q10}</b>.","sw.doc":"నిజమైన సలహాను డాక్టర్లు, జన్యు సలహాదారులు ఇస్తారు.","sw.tryNone":"ప్రయత్నించు: కదిలించే కారకాన్ని (🎲 విచలనం లాంటిది) ఎంచుకుని, చిన్న గ్రాఫ్‌లో ఎరుపు q గీతను చూడు.","sw.tryF":"ప్రయత్నించు: జనాభా పరిమాణం లేదా కారకాన్ని మార్చి, 10 తరాల తర్వాత ఎరుపు q గీత ఎక్కడ ముగుస్తుందో చూడు.",
  "name":"హార్డీ-వైన్‌బర్గ్ సమతాస్థితి",
  "fsub":"సంగమం యాదృచ్ఛికంగా జరిగి, ఎంపిక, వలస లేదా ఉత్పరివర్తనం లేకపోతే యుగ్మ వికల్ప పౌనఃపున్యాలు (p + q = 1) ఒక తరం నుంచి మరో తరానికి మారవు",
  "idea":"ఒక జనాభాలోని యుగ్మ వికల్పాలను లెక్కించండి: p అంటే A భాగం, q అంటే a భాగం, p + q = 1. తల్లిదండ్రుల జంటలు యాదృచ్ఛికంగా ఏర్పడితే, ప్రతి ఒక్కరూ A ను p అవకాశంతో, a ను q అవకాశంతో ఇస్తారు. కాబట్టి AA = p², Aa = 2pq, aa = q². ఈ మూడింటి మొత్తం 1, అవి స్థిరంగా ఉంటాయి.",
  "p.q":"యుగ్మ వికల్పం a పౌనఃపున్యం (q)","p.N":"జనాభా పరిమాణం",
  "ex.town":"👁️ ఒక పట్టణంలో కంటి రంగు","ex.sickle":"🩸 సికిల్ సెల్ లక్షణ ప్రాంతం","ex.cattle":"🐄 పశువుల చర్మపు రంగు","ex.tongue":"👅 నాలుక మడత సర్వే",
  "town.dom":"గోధుమ కళ్లు","town.rec":"నీలి కళ్లు","sickle.dom":"వ్యాధి లేదు","sickle.rec":"సికిల్ సెల్ వ్యాధి","cattle.dom":"నల్ల చర్మం","cattle.rec":"ఎర్ర చర్మం","tongue.dom":"మడవగలరు","tongue.rec":"మడవలేరు",
  "v.p":"యుగ్మ వికల్పం A పౌనఃపున్యం (p)","v.AA":"AA = p²","v.Aa":"Aa = 2pq (వాహకులు)","v.aa":"aa = q²","v.n":"{N} మందిలో",
  "t1":"యుగ్మ వికల్పం a పౌనఃపున్యం q = {q}, కాబట్టి యుగ్మ వికల్పం A కు p = 1 − q = {p}.",
  "t2":"యాదృచ్ఛిక సంగమంలో: AA = p² = {AA}, Aa = 2pq = {Aa}, aa = q² = {aa}. వీటి మొత్తం ఎప్పుడూ 1.",
  "t3.town":"ఇది సరళ నమూనా: నిజమైన కంటి రంగు చాలా జన్యువులపై ఆధారపడుతుంది, కానీ నీలిపై గోధుమ ప్రబలత అభ్యాసానికి మంచి ఉదాహరణ.",
  "t3.sickle":"వాహకులకు (Aa) సికిల్ సెల్ లక్షణం ఉంటుంది, సాధారణంగా వారు ఆరోగ్యంగా ఉంటారు; మలేరియా ఎక్కువ ఉన్నచోట ఈ లక్షణం కొంత రక్షణ ఇస్తుంది, అందుకే ఈ యుగ్మ వికల్పం సాధారణంగా ఉంటుంది. ఇది సాధారణ విద్య మాత్రమే: పరీక్షలు అందుబాటులో ఉన్నాయి, లక్షణాలు ఉంటే వైద్యుడిని సంప్రదించండి.",
  "t3.cattle":"అడగండి: రైతుకు ఎర్ర దూడలు వద్దు. q చిన్నగా ఉన్నప్పుడు ఎర్ర (aa) పశువులన్నింటినీ అమ్మినా q ఎందుకు పెద్దగా తగ్గదు?",
  "t3.tongue":"తరగతిలో ఇష్టమైన ఉదాహరణ, కానీ జాగ్రత్త: నాలుక మడత నిజానికి ఒకే జన్యువుపై ఆధారపడదు. లెక్కల అభ్యాసానికి వాడండి, నిజమైన జన్యుశాస్త్రంగా కాదు.",
  "t4.hide":"ఇక్కడ వాహకులు ({nAa}) aa ({naa}) కంటే ఎక్కువ: యుగ్మ వికల్పం అరుదైనప్పుడు దాని ప్రతులు ఎక్కువగా వాహకులలో దాగి ఉంటాయి.",
  "t4.big":"ఇక్కడ q పెద్దది, కాబట్టి aa ({naa}) వాహకుల ({nAa}) అంత లేదా అంతకంటే ఎక్కువ.",
  "und.p":"p = {p} → q = {q}","und.pc":"aa = {pc} % → q = {q}",
  "c.pop":"జనాభా: {N}","c.alle":"యుగ్మ వికల్పాలు","c.geno":"జన్యురూపాలు",
  "r.ph":"{dom} {pd} % · {rec} {pr} %",
  "q1":"బోర్డుపై: {N} జనాభాలో q = {q}. దాదాపు ఎంతమంది వాహకులు (Aa) అయ్యే అవకాశం ఉంది?","a1":"దాదాపు {n} వాహకులు",
  "q2":"ఒక జనాభాలో {pc} % మంది అంతర్గత లక్షణం (aa) చూపుతారు. ఎంత శాతం వాహకులు (Aa) అయ్యే అవకాశం ఉంది?","a2":"{h} % వాహకులు",
  "q3":"{N} పశువుల మందలో ఎర్ర చర్మం యుగ్మ వికల్పానికి q = {q} (ఎరుపు = aa). దాదాపు ఎన్ని ఎర్ర పశువులు ఉండే అవకాశం ఉంది?","a3":"దాదాపు {n} ఎర్ర పశువులు",
  "q4":"{N} మందిపై సర్వేలో {a} AA, {b} Aa, {c} aa కనిపించారు. యుగ్మ వికల్పం a పౌనఃపున్యం q ఎంత?",
  "s4a":"a ప్రతులు: 2 × {c} + {b} = {na}","s4b":"మొత్తం యుగ్మ వికల్పాలు: 2 × {N} = {nt}",
  "p.f":"ఏది భంగపరుస్తుంది","ex.island":"🏝️ చిన్న దీవి (స్థాపక ప్రభావం)",
  "ex.snail":"🐌 తోటలో చారల నత్తలు","island.dom":"నల్ల జుట్టు",
  "island.rec":"ఎర్ర జుట్టు","snail.dom":"చారల గుల్ల",
  "snail.rec":"సాదా పసుపు గుల్ల","t3.island":"స్థాపక ప్రభావం: కొద్దిమంది వలసదారులు అసలు జన్యు నిధిలో ఒక నమూనాను మాత్రమే తెస్తారు, కాబట్టి యుగ్మ వికల్ప పౌనఃపున్యాలు కేవలం యాదృచ్ఛికంగా మారవచ్చు. చిన్న జనాభాలో జన్యు విచలనం ఒక యుగ్మ వికల్పాన్ని స్థిరపరచవచ్చు లేదా పూర్తిగా తొలగించవచ్చు.",
  "t3.snail":"అడగండి: ముదురు నేలపై సాదా పసుపు (aa) నత్తలను థ్రష్ పక్షులు సులభంగా కనుగొంటాయి. q మొదట వేగంగా, తర్వాత నెమ్మదిగా ఎందుకు తగ్గుతుంది?","v.f":"భంగపరిచే కారకం",
  "v.q10":"10 తరాల తర్వాత q","f.none":"ఏదీ లేదు (సమతాస్థితి)",
  "f.flow":"జన్యు ప్రవాహం (వలస)","f.drift":"జన్యు విచలనం (యాదృచ్ఛికం)",
  "f.mut":"ఉత్పరివర్తనం","f.sel":"aa కి వ్యతిరేకంగా ప్రకృతి వరణం",
  "t5.none":"భంగపరిచే కారకం లేదు: q తరతరాలుగా {q} గానే ఉంటుంది. సమతాస్థితి దేనివల్ల చెడుతుందో చూడటానికి విధానం మార్చండి.","t5.flow":"జన్యు ప్రవాహం: ప్రతి తరంలో 10 % తల్లిదండ్రులు వేరే పౌనఃపున్యాలు ఉన్న జనాభా నుంచి వచ్చిన వలసదారులు, కాబట్టి 10 తరాల్లో q {q} నుంచి {q10} కి మారుతుంది.",
  "t5.drift":"జన్యు విచలనం: కేవలం {N} జనాభాలో ఏ యుగ్మ వికల్పాలు తర్వాతి తరానికి వెళ్తాయో యాదృచ్ఛికం నిర్ణయిస్తుంది, కాబట్టి q {q} నుంచి {q10} కి తిరుగుతుంది. జనాభా ఎంత చిన్నదైతే మార్పులు అంత పెద్దవి.","t5.mut":"ఉత్పరివర్తనం: ప్రతి తరంలో 2 % ప్రతులలో A మారి a అవుతుంది (తరగతి విలువ; నిజమైన రేట్లు చాలా తక్కువ), కాబట్టి q {q} నుంచి {q10} కి పెరుగుతుంది.",
  "t5.sel":"ప్రకృతి వరణం: aa సభ్యులు సగం సంతతినే వదులుతారు, కాబట్టి q {q} నుంచి {q10} కి తగ్గుతుంది. తరాలలో యుగ్మ వికల్ప పౌనఃపున్యాలు మారడమే పరిణామం.","t6":"ఐదు కారకాలు సమతాస్థితిని భంగపరుస్తాయి: జన్యు ప్రవాహం, జన్యు విచలనం, ఉత్పరివర్తనం, జన్యు పునఃసంయోజనం, ప్రకృతి వరణం. క్షయకరణ విభజనలో పునఃసంయోజనం యుగ్మ వికల్పాల కొత్త కలయికలను సృష్టిస్తుంది, ఆ వైవిధ్యంపైనే వరణం పనిచేస్తుంది.",
  "c.fac":"{f} · q₁₀ = {q}","q5":"జన్యు ప్రవాహం: ఒక దీవి జనాభాలో q = {q}. ప్రతి తరంలో {m} % తల్లిదండ్రులు q = {qm} ఉన్న వలసదారులు. తర్వాతి తరంలో q ఎంత?",
  "s5a":"రెండు గుంపులను వాటి వాటాల ప్రకారం కలపండి: q′ = (1 − m) × q + m × q(వలసదారులు)","q6":"ఒక తరంలో జనాభాలో {a} % మంది aa; కొన్ని తరాల తర్వాత {b} % మంది aa. ప్రతిసారీ q కనుగొనండి. జనాభా పరిణామం చెందుతోందా?",
  "s6c":"q మారింది, కాబట్టి యుగ్మ వికల్ప పౌనఃపున్యాలు స్థిరంగా లేవు: జనాభా హార్డీ-వైన్‌బర్గ్ సమతాస్థితిలో లేదు.","a6":"q {qa} నుంచి {qb} కి మారింది: అవును, పరిణామం చెందుతోంది",
  "und.f":"విధానం: {f}"
 },
 ta:{
   "sw.st_town":"{N} பேர் உள்ள ஒரு நகரில் கண் நிறம் ஆராயப்படுகிறது.","sw.st_sickle":"{N} பேர் உள்ள ஒரு பகுதியில் அரிவாள் செல் மரபணு ஆராயப்படுகிறது.","sw.st_cattle":"ஒரு பண்ணையின் {N} கால்நடைகள் கொண்ட மந்தைக்குக் கருப்பு அல்லது சிவப்புத் தோல் உள்ளது.","sw.st_tongue":"{N} மாணவர்களிடம் நடத்திய கணக்கெடுப்பு யார் நாக்கைச் சுருட்ட முடியும் என்று கேட்கிறது.","sw.st_island":"ஒரு சிறிய தீவில் வெறும் {N} பேர் மட்டுமே உள்ளனர்.","sw.st_snail":"ஒரு தோட்டத்தில் {N} வரி நத்தைகள் உள்ளன.","sw.genes":"A = {dom} (இது வெல்லும்), a = {rec}. a மரபணுக்களின் பங்கு: q = {q}.","sw.bag":"ஒவ்வொருவருக்கும் மரபணுவின் 2 நகல்கள் உள்ளன. எல்லா நகல்களையும் ஒரு பையில் போடு: பங்கு p A, q a, p + q = 1. குழுவை எதுவும் குலைக்காவிட்டால், ஒவ்வொரு தலைமுறையிலும் பங்குகள் மாறாமல் இருக்கும் (<b>ஹார்டி-வீன்பெர்க்</b> சமநிலை).","sw.calc":"p = 1 − {q} = {P}. AA = {P} × {P} = {AA}; Aa = 2 × {P} × {q} = {Aa}; aa = {q} × {q} = <b>{aa}</b>.","sw.count":"{N}-இல்: சுமார் {nAA} AA, {nAa} Aa (<b>கடத்திகள்</b>, ஒரு a-ஐ மறைத்திருப்பவர்கள்), {naa} aa ({rec}).","sw.none":"இங்கே இதை எதுவும் குலைக்கவில்லை, எனவே q {q} ஆகவே இருக்கிறது.","sw.dist":"ஆனால் இதைக் குலைப்பது: {f}. 10 தலைமுறைகளுக்குப் பின் q ≈ <b>{q10}</b>.","sw.doc":"உண்மையான ஆலோசனையை மருத்துவர்களும் மரபியல் ஆலோசகர்களும் தருவார்கள்.","sw.tryNone":"முயன்று பார்: குலைக்கும் காரணியை (🎲 நகர்வு போல) தேர்ந்தெடுத்து, சிறிய வரைபடத்தில் சிவப்பு q கோட்டைப் பார்.","sw.tryF":"முயன்று பார்: மக்கள்தொகை அளவையோ காரணியையோ மாற்றி, 10 தலைமுறைகளுக்குப் பின் சிவப்பு q கோடு எங்கே முடிகிறது என்று பார்.",
  "name":"ஹார்டி-வீன்பெர்க் சமநிலை",
  "fsub":"இனக்கலப்பு தற்செயலாக நடந்து, தேர்வு, இடப்பெயர்வு, சடுதிமாற்றம் இல்லாவிட்டால் அல்லீல் நிகழ்வெண்கள் (p + q = 1) தலைமுறைதோறும் மாறாமல் இருக்கும்",
  "idea":"ஒரு இனத்தொகையின் அல்லீல்களை எண்ணுங்கள்: p என்பது A இன் பங்கு, q என்பது a இன் பங்கு, p + q = 1. பெற்றோர் தற்செயலாக இணைந்தால் ஒவ்வொருவரும் A ஐ p வாய்ப்புடனும் a ஐ q வாய்ப்புடனும் தருவர். எனவே AA = p², Aa = 2pq, aa = q². மூன்றின் கூட்டுத்தொகை 1, அவை நிலையாக இருக்கும்.",
  "p.q":"அல்லீல் a இன் நிகழ்வெண் (q)","p.N":"இனத்தொகை அளவு",
  "ex.town":"👁️ ஒரு நகரில் கண் நிறம்","ex.sickle":"🩸 அரிவாள் செல் பண்பு உள்ள பகுதி","ex.cattle":"🐄 கால்நடைத் தோல் நிறம்","ex.tongue":"👅 நாக்கு மடிப்புக் கணக்கெடுப்பு",
  "town.dom":"பழுப்புக் கண்கள்","town.rec":"நீலக் கண்கள்","sickle.dom":"நோய் இல்லை","sickle.rec":"அரிவாள் செல் நோய்","cattle.dom":"கருப்புத் தோல்","cattle.rec":"சிவப்புத் தோல்","tongue.dom":"மடிக்க முடியும்","tongue.rec":"மடிக்க முடியாது",
  "v.p":"அல்லீல் A இன் நிகழ்வெண் (p)","v.AA":"AA = p²","v.Aa":"Aa = 2pq (கடத்திகள்)","v.aa":"aa = q²","v.n":"{N} உயிரிகளில்",
  "t1":"அல்லீல் a இன் நிகழ்வெண் q = {q}, எனவே அல்லீல் A க்கு p = 1 − q = {p}.",
  "t2":"தற்செயல் இனக்கலப்பில்: AA = p² = {AA}, Aa = 2pq = {Aa}, aa = q² = {aa}. இவற்றின் கூட்டுத்தொகை எப்போதும் 1.",
  "t3.town":"இது எளிய மாதிரி: உண்மையான கண் நிறம் பல மரபணுக்களைச் சார்ந்தது, ஆனால் நீலத்தின் மேல் பழுப்பு ஓங்குவது பயிற்சிக்கு நல்ல எடுத்துக்காட்டு.",
  "t3.sickle":"கடத்திகளுக்கு (Aa) அரிவாள் செல் பண்பு உண்டு, பொதுவாக அவர்கள் நலமாக இருப்பர்; மலேரியா அதிகமுள்ள இடங்களில் இந்தப் பண்பு சற்றுப் பாதுகாப்பு தருகிறது, அதனால் இந்த அல்லீல் பரவலாக உள்ளது. இது பொதுக் கல்வி மட்டுமே: பரிசோதனை வசதி உண்டு, அறிகுறிகள் இருந்தால் மருத்துவரை அணுகவும்.",
  "t3.cattle":"கேளுங்கள்: விவசாயிக்குச் சிவப்புக் கன்றுகள் வேண்டாம். q சிறியதாக இருக்கும்போது சிவப்பு (aa) மாடுகள் அனைத்தையும் விற்றாலும் q ஏன் அதிகம் குறைவதில்லை?",
  "t3.tongue":"வகுப்பறைக்குப் பிடித்த எடுத்துக்காட்டு, ஆனால் கவனம்: நாக்கு மடிப்பு உண்மையில் ஒரே மரபணுவால் கட்டுப்படுவதில்லை. கணக்குப் பயிற்சிக்குப் பயன்படுத்துங்கள், உண்மையான மரபியலாக அல்ல.",
  "t4.hide":"இங்கே கடத்திகள் ({nAa}) aa ({naa}) ஐ விட அதிகம்: ஒரு அல்லீல் அரிதாக இருக்கும்போது அதன் பெரும்பாலான நகல்கள் கடத்திகளிடம் மறைந்திருக்கும்.",
  "t4.big":"இங்கே q பெரியது, எனவே aa ({naa}) கடத்திகளுக்கு ({nAa}) சமமாகவோ அதிகமாகவோ உள்ளது.",
  "und.p":"p = {p} → q = {q}","und.pc":"aa = {pc} % → q = {q}",
  "c.pop":"இனத்தொகை: {N}","c.alle":"அல்லீல்கள்","c.geno":"மரபணுவகையங்கள்",
  "r.ph":"{dom} {pd} % · {rec} {pr} %",
  "q1":"பலகையில்: {N} இனத்தொகையில் q = {q}. ஏறக்குறைய எத்தனை பேர் கடத்திகளாக (Aa) இருக்க வாய்ப்பு உண்டு?","a1":"ஏறக்குறைய {n} கடத்திகள்",
  "q2":"ஒரு இனத்தொகையில் {pc} % பேர் ஒடுங்கு பண்பைக் (aa) காட்டுகின்றனர். எத்தனை சதவீதம் கடத்திகளாக (Aa) இருக்க வாய்ப்பு உண்டு?","a2":"{h} % கடத்திகள்",
  "q3":"{N} மாடுகள் உள்ள மந்தையில் சிவப்புத் தோல் அல்லீலுக்கு q = {q} (சிவப்பு = aa). ஏறக்குறைய எத்தனை சிவப்பு மாடுகள் இருக்க வாய்ப்பு உண்டு?","a3":"ஏறக்குறைய {n} சிவப்பு மாடுகள்",
  "q4":"{N} பேரிடம் நடந்த கணக்கெடுப்பில் {a} AA, {b} Aa, {c} aa உள்ளனர். அல்லீல் a இன் நிகழ்வெண் q என்ன?",
  "s4a":"a இன் நகல்கள்: 2 × {c} + {b} = {na}","s4b":"மொத்த அல்லீல்கள்: 2 × {N} = {nt}",
  "p.f":"எது குலைக்கிறது","ex.island":"🏝️ சிறிய தீவு (நிறுவனர் விளைவு)",
  "ex.snail":"🐌 தோட்டத்தில் பட்டை நத்தைகள்","island.dom":"கருப்பு முடி",
  "island.rec":"சிவப்பு முடி","snail.dom":"பட்டை ஓடு",
  "snail.rec":"வெற்று மஞ்சள் ஓடு","t3.island":"நிறுவனர் விளைவு: சில குடியேறிகள் மூல மரபணுத் தொகுப்பின் ஒரு மாதிரியை மட்டுமே கொண்டு வருவர், எனவே அல்லீல் நிகழ்வெண்கள் தற்செயலாகவே வேறுபடலாம். சிறிய இனத்தொகையில் மரபணு நகர்வு ஒரு அல்லீலை நிலைப்படுத்தவோ முற்றிலும் நீக்கவோ செய்யலாம்.",
  "t3.snail":"கேளுங்கள்: இருண்ட மண்ணில் வெற்று மஞ்சள் (aa) நத்தைகளைத் த்ரஷ் பறவைகள் எளிதில் கண்டுபிடிக்கின்றன. q முதலில் வேகமாகவும் பின்னர் மெதுவாகவும் ஏன் குறைகிறது?","v.f":"குலைக்கும் காரணி",
  "v.q10":"10 தலைமுறைகளுக்குப் பின் q","f.none":"எதுவும் இல்லை (சமநிலை)",
  "f.flow":"மரபணு ஓட்டம் (இடப்பெயர்வு)","f.drift":"மரபணு நகர்வு (தற்செயல்)",
  "f.mut":"சடுதிமாற்றம்","f.sel":"aa க்கு எதிரான இயற்கைத் தேர்வு",
  "t5.none":"குலைக்கும் காரணி இல்லை: q தலைமுறைதோறும் {q} ஆகவே இருக்கும். சமநிலை எதனால் குலைகிறது எனப் பார்க்க முறையை மாற்றுங்கள்.","t5.flow":"மரபணு ஓட்டம்: ஒவ்வொரு தலைமுறையிலும் 10 % பெற்றோர் வேறு நிகழ்வெண்கள் கொண்ட இனத்தொகையிலிருந்து வந்தவர்கள், எனவே 10 தலைமுறைகளில் q {q} இலிருந்து {q10} ஆகிறது.",
  "t5.drift":"மரபணு நகர்வு: {N} பேர் மட்டுமே உள்ள இனத்தொகையில் எந்த அல்லீல்கள் அடுத்த தலைமுறைக்குச் செல்லும் என்பதைத் தற்செயல் தீர்மானிக்கிறது, எனவே q {q} இலிருந்து {q10} ஆக அலைகிறது. இனத்தொகை சிறியதாக இருந்தால் தாவல்கள் பெரியவை.","t5.mut":"சடுதிமாற்றம்: ஒவ்வொரு தலைமுறையிலும் 2 % நகல்களில் A மாறி a ஆகிறது (வகுப்பறை மதிப்பு; உண்மை வீதங்கள் மிகக் குறைவு), எனவே q {q} இலிருந்து {q10} ஆக உயர்கிறது.",
  "t5.sel":"இயற்கைத் தேர்வு: aa உயிரிகள் பாதி சந்ததிகளையே விட்டுச் செல்கின்றன, எனவே q {q} இலிருந்து {q10} ஆகக் குறைகிறது. தலைமுறைகளில் அல்லீல் நிகழ்வெண்கள் மாறுவதே பரிணாமம்.","t6":"ஐந்து காரணிகள் சமநிலையைக் குலைக்கின்றன: மரபணு ஓட்டம், மரபணு நகர்வு, சடுதிமாற்றம், மரபணு மறுசேர்க்கை, இயற்கைத் தேர்வு. குன்றல் பகுப்பில் மறுசேர்க்கை அல்லீல்களின் புதிய சேர்க்கைகளை உருவாக்குகிறது; அந்த வேறுபாட்டின் மீதுதான் தேர்வு செயல்படுகிறது.",
  "c.fac":"{f} · q₁₀ = {q}","q5":"மரபணு ஓட்டம்: ஒரு தீவு இனத்தொகையில் q = {q}. ஒவ்வொரு தலைமுறையிலும் {m} % பெற்றோர் q = {qm} கொண்ட குடியேறிகள். அடுத்த தலைமுறையில் q என்ன?",
  "s5a":"இரு குழுக்களையும் அவற்றின் பங்கின்படி கலக்கவும்: q′ = (1 − m) × q + m × q(குடியேறிகள்)","q6":"ஒரு தலைமுறையில் இனத்தொகையில் {a} % பேர் aa; சில தலைமுறைகளுக்குப் பின் {b} % பேர் aa. ஒவ்வொரு முறையும் q காண்க. இனத்தொகை பரிணமிக்கிறதா?",
  "s6c":"q மாறியுள்ளது, எனவே அல்லீல் நிகழ்வெண்கள் நிலையாக இல்லை: இனத்தொகை ஹார்டி-வீன்பெர்க் சமநிலையில் இல்லை.","a6":"q {qa} இலிருந்து {qb} ஆனது: ஆம், பரிணமிக்கிறது",
  "und.f":"முறை: {f}"
 },
 kn:{
   "sw.st_town":"{N} ಜನರಿರುವ ಒಂದು ಪಟ್ಟಣದಲ್ಲಿ ಕಣ್ಣಿನ ಬಣ್ಣವನ್ನು ಅಧ್ಯಯನ ಮಾಡಲಾಗುತ್ತದೆ.","sw.st_sickle":"{N} ಜನರಿರುವ ಒಂದು ಪ್ರದೇಶದಲ್ಲಿ ಕುಡುಗೋಲು ಕೋಶ ಜೀನ್ ಅನ್ನು ಅಧ್ಯಯನ ಮಾಡಲಾಗುತ್ತದೆ.","sw.st_cattle":"ಒಂದು ತೋಟದ {N} ದನಗಳ ಹಿಂಡಿಗೆ ಕಪ್ಪು ಅಥವಾ ಕೆಂಪು ಚರ್ಮವಿದೆ.","sw.st_tongue":"{N} ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮೀಕ್ಷೆ ಯಾರು ನಾಲಿಗೆ ಸುರುಳಿ ಮಾಡಬಲ್ಲರು ಎಂದು ಕೇಳುತ್ತದೆ.","sw.st_island":"ಒಂದು ಸಣ್ಣ ದ್ವೀಪದಲ್ಲಿ ಕೇವಲ {N} ಜನರಿದ್ದಾರೆ.","sw.st_snail":"ಒಂದು ತೋಟದಲ್ಲಿ {N} ಪಟ್ಟೆ ಬಸವನಹುಳುಗಳಿವೆ.","sw.genes":"A = {dom} (ಇದು ಗೆಲ್ಲುತ್ತದೆ), a = {rec}. a ಜೀನ್‌ಗಳ ಪಾಲು: q = {q}.","sw.bag":"ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಜೀನ್‌ನ 2 ಪ್ರತಿಗಳಿವೆ. ಎಲ್ಲ ಪ್ರತಿಗಳನ್ನು ಒಂದು ಚೀಲದಲ್ಲಿ ಹಾಕು: ಪಾಲು p A, q a, ಮತ್ತು p + q = 1. ಗುಂಪನ್ನು ಏನೂ ಕದಡದಿದ್ದರೆ, ಪ್ರತಿ ಪೀಳಿಗೆಯಲ್ಲೂ ಪಾಲುಗಳು ಹಾಗೆಯೇ ಇರುತ್ತವೆ (<b>ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್</b> ಸಮತೋಲನ).","sw.calc":"p = 1 − {q} = {P}. AA = {P} × {P} = {AA}; Aa = 2 × {P} × {q} = {Aa}; aa = {q} × {q} = <b>{aa}</b>.","sw.count":"{N} ರಲ್ಲಿ: ಸುಮಾರು {nAA} AA, {nAa} Aa (<b>ವಾಹಕರು</b>, ಒಂದು a ಅನ್ನು ಅಡಗಿಸಿಕೊಂಡವರು) ಮತ್ತು {naa} aa ({rec}).","sw.none":"ಇಲ್ಲಿ ಇದನ್ನು ಏನೂ ಕದಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ q {q} ಆಗಿಯೇ ಇರುತ್ತದೆ.","sw.dist":"ಆದರೆ ಇದನ್ನು ಕದಡುವುದು: {f}. 10 ಪೀಳಿಗೆಗಳ ನಂತರ q ≈ <b>{q10}</b>.","sw.doc":"ನಿಜವಾದ ಸಲಹೆಯನ್ನು ವೈದ್ಯರು ಮತ್ತು ಆನುವಂಶಿಕ ಸಲಹೆಗಾರರು ನೀಡುತ್ತಾರೆ.","sw.tryNone":"ಪ್ರಯತ್ನಿಸು: ಕದಡುವ ಅಂಶವನ್ನು (🎲 ದಿಕ್ಚ್ಯುತಿಯಂತೆ) ಆರಿಸಿ, ಸಣ್ಣ ಗ್ರಾಫ್‌ನಲ್ಲಿ ಕೆಂಪು q ರೇಖೆಯನ್ನು ನೋಡು.","sw.tryF":"ಪ್ರಯತ್ನಿಸು: ಜನಸಂಖ್ಯೆಯ ಗಾತ್ರ ಅಥವಾ ಅಂಶವನ್ನು ಬದಲಿಸಿ, 10 ಪೀಳಿಗೆಗಳ ನಂತರ ಕೆಂಪು q ರೇಖೆ ಎಲ್ಲಿ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ ನೋಡು.",
  "name":"ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್ ಸಮತೋಲನ",
  "fsub":"ಸಂಯೋಗ ಯಾದೃಚ್ಛಿಕವಾಗಿದ್ದು, ಆಯ್ಕೆ, ವಲಸೆ ಅಥವಾ ಉತ್ಪರಿವರ್ತನೆ ಇಲ್ಲದಿದ್ದರೆ ಆಲೀಲ್ ಆವರ್ತನಗಳು (p + q = 1) ಒಂದು ಪೀಳಿಗೆಯಿಂದ ಮುಂದಿನದಕ್ಕೆ ಬದಲಾಗುವುದಿಲ್ಲ",
  "idea":"ಒಂದು ಜನಸಂಖ್ಯೆಯ ಆಲೀಲ್‌ಗಳನ್ನು ಎಣಿಸಿ: p ಎಂದರೆ A ಯ ಪಾಲು, q ಎಂದರೆ a ಯ ಪಾಲು, p + q = 1. ಪೋಷಕರ ಜೋಡಿಗಳು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆದರೆ ಪ್ರತಿಯೊಬ್ಬರೂ A ಯನ್ನು p ಸಾಧ್ಯತೆಯಿಂದ, a ಯನ್ನು q ಸಾಧ್ಯತೆಯಿಂದ ಕೊಡುತ್ತಾರೆ. ಆದ್ದರಿಂದ AA = p², Aa = 2pq, aa = q². ಮೂರರ ಮೊತ್ತ 1, ಅವು ಸ್ಥಿರವಾಗಿರುತ್ತವೆ.",
  "p.q":"ಆಲೀಲ್ a ಆವರ್ತನ (q)","p.N":"ಜನಸಂಖ್ಯೆಯ ಗಾತ್ರ",
  "ex.town":"👁️ ಪಟ್ಟಣದಲ್ಲಿ ಕಣ್ಣಿನ ಬಣ್ಣ","ex.sickle":"🩸 ಕುಡುಗೋಲು ಕೋಶ ಲಕ್ಷಣದ ಪ್ರದೇಶ","ex.cattle":"🐄 ದನಗಳ ಚರ್ಮದ ಬಣ್ಣ","ex.tongue":"👅 ನಾಲಿಗೆ ಮಡಿಸುವ ಸಮೀಕ್ಷೆ",
  "town.dom":"ಕಂದು ಕಣ್ಣು","town.rec":"ನೀಲಿ ಕಣ್ಣು","sickle.dom":"ರೋಗವಿಲ್ಲ","sickle.rec":"ಕುಡುಗೋಲು ಕೋಶ ರೋಗ","cattle.dom":"ಕಪ್ಪು ಚರ್ಮ","cattle.rec":"ಕೆಂಪು ಚರ್ಮ","tongue.dom":"ಮಡಿಸಬಲ್ಲರು","tongue.rec":"ಮಡಿಸಲಾರರು",
  "v.p":"ಆಲೀಲ್ A ಆವರ್ತನ (p)","v.AA":"AA = p²","v.Aa":"Aa = 2pq (ವಾಹಕರು)","v.aa":"aa = q²","v.n":"{N} ಸದಸ್ಯರಲ್ಲಿ",
  "t1":"ಆಲೀಲ್ a ಆವರ್ತನ q = {q}, ಆದ್ದರಿಂದ ಆಲೀಲ್ A ಗೆ p = 1 − q = {p}.",
  "t2":"ಯಾದೃಚ್ಛಿಕ ಸಂಯೋಗದಲ್ಲಿ: AA = p² = {AA}, Aa = 2pq = {Aa}, aa = q² = {aa}. ಇವುಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 1.",
  "t3.town":"ಇದು ಸರಳ ಮಾದರಿ: ನಿಜವಾದ ಕಣ್ಣಿನ ಬಣ್ಣ ಹಲವು ಜೀನ್‌ಗಳನ್ನು ಅವಲಂಬಿಸಿದೆ, ಆದರೆ ನೀಲಿಯ ಮೇಲೆ ಕಂದು ಪ್ರಬಲವಾಗುವುದು ಅಭ್ಯಾಸಕ್ಕೆ ಒಳ್ಳೆಯ ಉದಾಹರಣೆ.",
  "t3.sickle":"ವಾಹಕರಿಗೆ (Aa) ಕುಡುಗೋಲು ಕೋಶ ಲಕ್ಷಣ ಇರುತ್ತದೆ, ಸಾಮಾನ್ಯವಾಗಿ ಅವರು ಆರೋಗ್ಯವಾಗಿರುತ್ತಾರೆ; ಮಲೇರಿಯಾ ಹೆಚ್ಚಿರುವಲ್ಲಿ ಈ ಲಕ್ಷಣ ಸ್ವಲ್ಪ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ಆಲೀಲ್ ಸಾಮಾನ್ಯವಾಗಿ ಉಳಿಯುತ್ತದೆ. ಇದು ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣ ಮಾತ್ರ: ತಪಾಸಣೆ ಲಭ್ಯವಿದೆ, ಲಕ್ಷಣಗಳಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿಯಾಗಿ.",
  "t3.cattle":"ಕೇಳಿ: ರೈತನಿಗೆ ಕೆಂಪು ಕರುಗಳು ಬೇಡ. q ಚಿಕ್ಕದಿದ್ದಾಗ ಎಲ್ಲಾ ಕೆಂಪು (aa) ದನಗಳನ್ನು ಮಾರಿದರೂ q ಏಕೆ ಹೆಚ್ಚು ಕಡಿಮೆಯಾಗುವುದಿಲ್ಲ?",
  "t3.tongue":"ತರಗತಿಯ ಮೆಚ್ಚಿನ ಉದಾಹರಣೆ, ಆದರೆ ಎಚ್ಚರ: ನಾಲಿಗೆ ಮಡಿಸುವುದು ನಿಜವಾಗಿ ಒಂದೇ ಜೀನ್‌ನಿಂದ ನಿಯಂತ್ರಿತವಲ್ಲ. ಗಣಿತದ ಅಭ್ಯಾಸಕ್ಕೆ ಬಳಸಿ, ನಿಜವಾದ ಅನುವಂಶೀಯತೆಯಾಗಿ ಅಲ್ಲ.",
  "t4.hide":"ಇಲ್ಲಿ ವಾಹಕರು ({nAa}) aa ({naa}) ಗಿಂತ ಹೆಚ್ಚು: ಆಲೀಲ್ ಅಪರೂಪವಾದಾಗ ಅದರ ಹೆಚ್ಚಿನ ಪ್ರತಿಗಳು ವಾಹಕರಲ್ಲಿ ಅಡಗಿರುತ್ತವೆ.",
  "t4.big":"ಇಲ್ಲಿ q ದೊಡ್ಡದು, ಆದ್ದರಿಂದ aa ({naa}) ವಾಹಕರಷ್ಟೇ ({nAa}) ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು.",
  "und.p":"p = {p} → q = {q}","und.pc":"aa = {pc} % → q = {q}",
  "c.pop":"ಜನಸಂಖ್ಯೆ: {N}","c.alle":"ಆಲೀಲ್‌ಗಳು","c.geno":"ಜೀನೋಟೈಪ್‌ಗಳು",
  "r.ph":"{dom} {pd} % · {rec} {pr} %",
  "q1":"ಫಲಕದಲ್ಲಿ: {N} ಜನಸಂಖ್ಯೆಯಲ್ಲಿ q = {q}. ಸುಮಾರು ಎಷ್ಟು ಸದಸ್ಯರು ವಾಹಕರಾಗುವ (Aa) ಸಾಧ್ಯತೆ ಇದೆ?","a1":"ಸುಮಾರು {n} ವಾಹಕರು",
  "q2":"ಒಂದು ಜನಸಂಖ್ಯೆಯಲ್ಲಿ {pc} % ಜನರು ಅಪ್ರಬಲ ಲಕ್ಷಣ (aa) ತೋರುತ್ತಾರೆ. ಎಷ್ಟು ಶೇಕಡಾ ವಾಹಕರಾಗುವ (Aa) ಸಾಧ್ಯತೆ ಇದೆ?","a2":"{h} % ವಾಹಕರು",
  "q3":"{N} ದನಗಳ ಹಿಂಡಿನಲ್ಲಿ ಕೆಂಪು ಚರ್ಮದ ಆಲೀಲ್‌ಗೆ q = {q} (ಕೆಂಪು = aa). ಸುಮಾರು ಎಷ್ಟು ಕೆಂಪು ದನಗಳು ಇರುವ ಸಾಧ್ಯತೆ ಇದೆ?","a3":"ಸುಮಾರು {n} ಕೆಂಪು ದನಗಳು",
  "q4":"{N} ಜನರ ಸಮೀಕ್ಷೆಯಲ್ಲಿ {a} AA, {b} Aa ಮತ್ತು {c} aa ಕಂಡುಬಂದರು. ಆಲೀಲ್ a ಆವರ್ತನ q ಎಷ್ಟು?",
  "s4a":"a ಪ್ರತಿಗಳು: 2 × {c} + {b} = {na}","s4b":"ಎಲ್ಲಾ ಆಲೀಲ್‌ಗಳು: 2 × {N} = {nt}",
  "p.f":"ಯಾವುದು ಕದಡುತ್ತದೆ","ex.island":"🏝️ ಸಣ್ಣ ದ್ವೀಪ (ಸ್ಥಾಪಕ ಪರಿಣಾಮ)",
  "ex.snail":"🐌 ತೋಟದಲ್ಲಿ ಪಟ್ಟೆ ಬಸವನಹುಳುಗಳು","island.dom":"ಕಪ್ಪು ಕೂದಲು",
  "island.rec":"ಕೆಂಪು ಕೂದಲು","snail.dom":"ಪಟ್ಟೆ ಚಿಪ್ಪು",
  "snail.rec":"ಸಾದಾ ಹಳದಿ ಚಿಪ್ಪು","t3.island":"ಸ್ಥಾಪಕ ಪರಿಣಾಮ: ಕೆಲವೇ ವಲಸಿಗರು ಮೂಲ ಜೀನ್ ನಿಧಿಯ ಒಂದು ಮಾದರಿಯನ್ನು ಮಾತ್ರ ತರುತ್ತಾರೆ, ಆದ್ದರಿಂದ ಆಲೀಲ್ ಆವರ್ತನಗಳು ಕೇವಲ ಆಕಸ್ಮಿಕವಾಗಿ ಬೇರೆಯಾಗಬಹುದು. ಸಣ್ಣ ಜನಸಂಖ್ಯೆಯಲ್ಲಿ ಆನುವಂಶಿಕ ದಿಕ್ಚ್ಯುತಿ ಒಂದು ಆಲೀಲ್ ಅನ್ನು ಸ್ಥಿರಗೊಳಿಸಬಹುದು ಅಥವಾ ಸಂಪೂರ್ಣ ಕಳೆದುಹಾಕಬಹುದು.",
  "t3.snail":"ಕೇಳಿ: ಕಪ್ಪು ಮಣ್ಣಿನ ಮೇಲೆ ಸಾದಾ ಹಳದಿ (aa) ಬಸವನಹುಳುಗಳನ್ನು ಥ್ರಷ್ ಹಕ್ಕಿಗಳು ಸುಲಭವಾಗಿ ಹುಡುಕುತ್ತವೆ. q ಮೊದಲು ವೇಗವಾಗಿ, ನಂತರ ನಿಧಾನವಾಗಿ ಏಕೆ ಕಡಿಮೆಯಾಗುತ್ತದೆ?","v.f":"ಕದಡುವ ಅಂಶ",
  "v.q10":"10 ಪೀಳಿಗೆಗಳ ನಂತರ q","f.none":"ಯಾವುದೂ ಇಲ್ಲ (ಸಮತೋಲನ)",
  "f.flow":"ಜೀನ್ ಹರಿವು (ವಲಸೆ)","f.drift":"ಆನುವಂಶಿಕ ದಿಕ್ಚ್ಯುತಿ (ಆಕಸ್ಮಿಕ)",
  "f.mut":"ಉತ್ಪರಿವರ್ತನೆ","f.sel":"aa ವಿರುದ್ಧ ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ",
  "t5.none":"ಕದಡುವ ಅಂಶ ಇಲ್ಲ: q ಪೀಳಿಗೆಯಿಂದ ಪೀಳಿಗೆಗೆ {q} ಆಗಿಯೇ ಇರುತ್ತದೆ. ಸಮತೋಲನ ಯಾವುದರಿಂದ ಮುರಿಯುತ್ತದೆ ಎಂದು ನೋಡಲು ವಿಧಾನ ಬದಲಿಸಿ.","t5.flow":"ಜೀನ್ ಹರಿವು: ಪ್ರತಿ ಪೀಳಿಗೆಯಲ್ಲಿ 10 % ಪೋಷಕರು ಬೇರೆ ಆವರ್ತನಗಳಿರುವ ಜನಸಂಖ್ಯೆಯಿಂದ ಬಂದ ವಲಸಿಗರು, ಆದ್ದರಿಂದ 10 ಪೀಳಿಗೆಗಳಲ್ಲಿ q {q} ಯಿಂದ {q10} ಆಗುತ್ತದೆ.",
  "t5.drift":"ಆನುವಂಶಿಕ ದಿಕ್ಚ್ಯುತಿ: ಕೇವಲ {N} ಜನಸಂಖ್ಯೆಯಲ್ಲಿ ಯಾವ ಆಲೀಲ್‌ಗಳು ಮುಂದೆ ಹೋಗುತ್ತವೆ ಎಂದು ಆಕಸ್ಮಿಕ ನಿರ್ಧರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ q {q} ಯಿಂದ {q10} ಗೆ ಅಲೆಯುತ್ತದೆ. ಜನಸಂಖ್ಯೆ ಚಿಕ್ಕದಾದಷ್ಟೂ ಜಿಗಿತಗಳು ದೊಡ್ಡವು.","t5.mut":"ಉತ್ಪರಿವರ್ತನೆ: ಪ್ರತಿ ಪೀಳಿಗೆಯಲ್ಲಿ 2 % ಪ್ರತಿಗಳಲ್ಲಿ A ಬದಲಾಗಿ a ಆಗುತ್ತದೆ (ತರಗತಿಯ ಮೌಲ್ಯ; ನಿಜವಾದ ದರಗಳು ತುಂಬಾ ಕಡಿಮೆ), ಆದ್ದರಿಂದ q {q} ಯಿಂದ {q10} ಗೆ ಏರುತ್ತದೆ.",
  "t5.sel":"ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ: aa ಸದಸ್ಯರು ಅರ್ಧದಷ್ಟು ಸಂತತಿಯನ್ನು ಮಾತ್ರ ಬಿಡುತ್ತಾರೆ, ಆದ್ದರಿಂದ q {q} ಯಿಂದ {q10} ಗೆ ಇಳಿಯುತ್ತದೆ. ಪೀಳಿಗೆಗಳಲ್ಲಿ ಆಲೀಲ್ ಆವರ್ತನಗಳು ಬದಲಾಗುವುದೇ ವಿಕಾಸ.","t6":"ಐದು ಅಂಶಗಳು ಸಮತೋಲನವನ್ನು ಕದಡುತ್ತವೆ: ಜೀನ್ ಹರಿವು, ಆನುವಂಶಿಕ ದಿಕ್ಚ್ಯುತಿ, ಉತ್ಪರಿವರ್ತನೆ, ಆನುವಂಶಿಕ ಪುನಸ್ಸಂಯೋಜನೆ ಮತ್ತು ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ. ಅರೆವಿಭಜನೆಯಲ್ಲಿ ಪುನಸ್ಸಂಯೋಜನೆ ಆಲೀಲ್‌ಗಳ ಹೊಸ ಸಂಯೋಜನೆಗಳನ್ನು ಮಾಡುತ್ತದೆ; ಆ ವ್ಯತ್ಯಾಸದ ಮೇಲೆಯೇ ಆಯ್ಕೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "c.fac":"{f} · q₁₀ = {q}","q5":"ಜೀನ್ ಹರಿವು: ಒಂದು ದ್ವೀಪದ ಜನಸಂಖ್ಯೆಯಲ್ಲಿ q = {q}. ಪ್ರತಿ ಪೀಳಿಗೆಯಲ್ಲಿ {m} % ಪೋಷಕರು q = {qm} ಇರುವ ವಲಸಿಗರು. ಮುಂದಿನ ಪೀಳಿಗೆಯಲ್ಲಿ q ಎಷ್ಟು?",
  "s5a":"ಎರಡು ಗುಂಪುಗಳನ್ನು ಅವುಗಳ ಪಾಲಿನಂತೆ ಬೆರೆಸಿ: q′ = (1 − m) × q + m × q(ವಲಸಿಗರು)","q6":"ಒಂದು ಪೀಳಿಗೆಯಲ್ಲಿ ಜನಸಂಖ್ಯೆಯ {a} % ಜನ aa; ಕೆಲವು ಪೀಳಿಗೆಗಳ ನಂತರ {b} % ಜನ aa. ಪ್ರತಿ ಬಾರಿ q ಕಂಡುಹಿಡಿಯಿರಿ. ಜನಸಂಖ್ಯೆ ವಿಕಾಸಗೊಳ್ಳುತ್ತಿದೆಯೇ?",
  "s6c":"q ಬದಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಆಲೀಲ್ ಆವರ್ತನಗಳು ಸ್ಥಿರವಾಗಿಲ್ಲ: ಜನಸಂಖ್ಯೆ ಹಾರ್ಡಿ-ವೈನ್‌ಬರ್ಗ್ ಸಮತೋಲನದಲ್ಲಿಲ್ಲ.","a6":"q {qa} ಯಿಂದ {qb} ಆಯಿತು: ಹೌದು, ವಿಕಾಸಗೊಳ್ಳುತ್ತಿದೆ",
  "und.f":"ವಿಧಾನ: {f}"
 }
},
kw:{
  en:{law:["hardy","weinberg","allele frequenc","gene frequenc","gene pool","population genetics","2pq","p²","q²","carriers in","how many carriers"],
    ex:{town:["eye colour","eye color","blue eyes","brown eyes"],sickle:["sickle","malaria"],cattle:["cattle","coat colour","coat color","red coat"],tongue:["tongue","tongue rolling"],island:["island","founder"],snail:["snail","thrush"]},
    param:{q:["frequency"],N:["population"]},
    hw:["hardy","weinberg","allele frequenc","gene frequenc","frequency of the allele","gene pool","population genetics","carriers in","how many carriers"],
    fdrift:["genetic drift","founder","drift"],fflow:["gene flow","migrant","migration"],fmut:["mutation"],fsel:["selection against","natural selection"]},
  es:{law:["hardy","weinberg","frecuencia alélica","frecuencia del alelo","frecuencias alélicas","acervo genético","genética de poblaciones","portadores"],
    ex:{town:["color de ojos","ojos azules","ojos marrones"],sickle:["falciforme","malaria"],cattle:["ganado","rebaño","pelaje","terneros"],tongue:["enrollar la lengua","enrolla la lengua"],island:["isla","fundador"],snail:["caracol"]},
    param:{q:["frecuencia"],N:["población"]},
    hw:["frecuencia alélica","frecuencia del alelo","frecuencias alélicas","acervo genético","genética de poblaciones","cuántos portadores"],
    fdrift:["deriva génica","deriva genética","fundador"],fflow:["flujo génico","migrantes","migración"],fmut:["mutación"],fsel:["selección contra","selección natural"]},
  hi:{law:["हार्डी","वेनबर्ग","वीनबर्ग","युग्मविकल्पी आवृत्ति","जीन आवृत्ति","जीन पूल","समष्टि आनुवंशिकी"],
    ex:{town:["आँखों का रंग","नीली आँख","भूरी आँख"],sickle:["सिकल","दात्र कोशिका","मलेरिया"],cattle:["मवेशि","झुंड","खाल","बछड़"],tongue:["जीभ"],island:["द्वीप","संस्थापक"],snail:["घोंघ"]},
    param:{q:["आवृत्ति"],N:["समष्टि"]},
    hw:["हार्डी","वेनबर्ग","वीनबर्ग","युग्मविकल्पी आवृत्ति","जीन आवृत्ति","जीन पूल"],
    fdrift:["आनुवंशिक विचलन","संस्थापक"],fflow:["जीन प्रवाह","प्रवास"],fmut:["उत्परिवर्तन"],fsel:["प्राकृतिक वरण","प्राकृतिक चयन"]},
  te:{law:["హార్డీ","వైన్‌బర్గ్","వైన్బర్గ్","యుగ్మ వికల్ప పౌనఃపున్య","జన్యు పౌనఃపున్య","జన్యు నిధి"],
    ex:{town:["కంటి రంగు","నీలి కళ్ల","గోధుమ కళ్ల"],sickle:["సికిల్","కొడవలి కణ","మలేరియా"],cattle:["పశువుల","దూడల"],tongue:["నాలుక"],island:["దీవి","ద్వీప","స్థాపక"],snail:["నత్త"]},
    param:{q:["పౌనఃపున్య"],N:["జనాభా"]},
    hw:["హార్డీ","వైన్‌బర్గ్","వైన్బర్గ్","యుగ్మ వికల్ప పౌనఃపున్య","జన్యు పౌనఃపున్య"],
    fdrift:["జన్యు విచలన","స్థాపక"],fflow:["జన్యు ప్రవాహ","వలస"],fmut:["ఉత్పరివర్తన"],fsel:["ప్రకృతి వరణ"]},
  ta:{law:["ஹார்டி","வீன்பெர்க்","அல்லீல் நிகழ்வெண்","மரபணு நிகழ்வெண்","மரபணுத் தொகுப்பு"],
    ex:{town:["கண் நிற","நீலக் கண்","பழுப்புக் கண்"],sickle:["அரிவாள் செல்","அரிவாள் வடிவ","மலேரியா"],cattle:["கால்நடை","மாடு","மந்தை","கன்று"],tongue:["நாக்கு"],island:["தீவ","நிறுவனர்"],snail:["நத்தை"]},
    param:{q:["நிகழ்வெண்"],N:["இனத்தொகை"]},
    hw:["ஹார்டி","வீன்பெர்க்","அல்லீல் நிகழ்வெண்","மரபணு நிகழ்வெண்"],
    fdrift:["மரபணு நகர்வு","நிறுவனர்"],fflow:["மரபணு ஓட்ட","இடப்பெயர்"],fmut:["சடுதிமாற்ற"],fsel:["இயற்கைத் தேர்வு"]},
  kn:{law:["ಹಾರ್ಡಿ","ವೈನ್‌ಬರ್ಗ್","ವೈನ್ಬರ್ಗ್","ಆಲೀಲ್ ಆವರ್ತನ","ಜೀನ್ ಆವರ್ತನ","ಜೀನ್ ನಿಧಿ"],
    ex:{town:["ಕಣ್ಣಿನ ಬಣ್ಣ","ನೀಲಿ ಕಣ್ಣು","ಕಂದು ಕಣ್ಣು"],sickle:["ಕುಡುಗೋಲು","ಸಿಕಲ್","ಮಲೇರಿಯಾ"],cattle:["ದನಗಳ","ಜಾನುವಾರು"],tongue:["ನಾಲಿಗೆ"],island:["ದ್ವೀಪ","ಸ್ಥಾಪಕ"],snail:["ಬಸವನಹುಳು"]},
    param:{q:["ಆವರ್ತನ"],N:["ಜನಸಂಖ್ಯೆ"]},
    hw:["ಹಾರ್ಡಿ","ವೈನ್‌ಬರ್ಗ್","ವೈನ್ಬರ್ಗ್","ಆಲೀಲ್ ಆವರ್ತನ","ಜೀನ್ ಆವರ್ತನ"],
    fdrift:["ದಿಕ್ಚ್ಯುತಿ","ಸ್ಥಾಪಕ"],fflow:["ಜೀನ್ ಹರಿವು","ವಲಸೆ"],fmut:["ಉತ್ಪರಿವರ್ತನೆ"],fsel:["ನೈಸರ್ಗಿಕ ಆಯ್ಕೆ"]}
}
});
})(window.TB);
