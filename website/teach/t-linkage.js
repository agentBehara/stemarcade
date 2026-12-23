// Linkage & Recombination (map distance) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,exT}=TB;
const ID='linkage', tx=TB.tr(ID);
const HS=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };   // fixed pseudo-random sequence (no Math.random)
const fix=p=>{ let d=+p.d; if(!isFinite(d)) d=10; p.d=clamp(d,0,50); let n=+p.n; if(!isFinite(n)) n=1000; p.n=clamp(Math.round(n/100)*100,100,2000); return p; };
function counts(n,d){ const rec=Math.round(n*d/100), par=n-rec, r1=Math.floor(rec/2), p1=Math.ceil(par/2); return {rec,par,p1,p2:par-p1,r1,r2:rec-r1}; }
TB.topic({
id:ID, subj:'bio', ord:64, short:'1 % = 1 cM',
hint:[],
// linkage / recombination / map-distance words: beat Mendel's crosses, the dihybrid cross (maize kernels) and meiosis (crossing over)
route:[{kw:'lk',s:16}],
formula:'RF = R ÷ N × 100 %,  1 % = 1 cM',
params:{ d:{l:'p.d',u:'cM',min:0,max:50,step:0.1}, n:{l:'p.n',min:100,max:2000,step:100} },
examples:[
  {id:'fly',set:{d:12.5,n:1000}},
  {id:'maize',set:{d:3.6,n:1000}},
  {id:'pea',set:{d:11,n:400}},
  {id:'map',set:{d:20,n:500}}
],
calc(p){ fix(p); const c=counts(p.n,p.d); return Object.assign({d:p.d,n:p.n,rf:p.d,obs:p.n?c.rec/p.n*100:0},c); },
vals(p,r,ex){ return [[tx('p.d'),fmt(r.d)+' cM'],[tx('p.n'),fmt(r.n)],[tx('v.rf'),fmt(r.d)+' %'],
  [exT(this,ex,'p1'),fmt(r.p1)],[exT(this,ex,'p2'),fmt(r.p2)],[exT(this,ex,'r1'),fmt(r.r1)],[exT(this,ex,'r2'),fmt(r.r2)],[tx('v.free'),fmt(r.n/4)+' '+tx('v.each')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const out=[], d=fmt(r.d), n=fmt(r.n), T=k=>exT(this,ex,k), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and gene names are filled in with {placeholders}.
  out.push((['fly','maize','pea','map'].includes(ex.id)?S('ex.'+ex.id,{n}):'')+' '+S('genes',{g:T('g'),d}));
  out.push(S('idea'));
  out.push(r.d===0?S('zero'):S('rec',{d,n,eq:Math.abs(r.n*r.d/100-r.rec)<1e-9?'=':'≈',rec:fmt(r.rec),par:fmt(r.par)}));
  out.push(S('kinds',{p1:fmt(r.p1),t1:T('p1'),p2:fmt(r.p2),t2:T('p2'),r1:fmt(r.r1),u1:T('r1'),r2:fmt(r.r2),u2:T('r2')}));
  out.push(S(r.d>=50?'free50':'free',{q:fmt(r.n/4)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{d:fmt(r.d),n:fmt(r.n),rec:fmt(r.rec),par:fmt(r.par)}),r.d<1?tx('t2.tight'):r.d>=45?tx('t2.far'):tx('t2',{d:fmt(r.d)}),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, fin=t>=999, tt=fin?0:t;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='fly'){ c.fillStyle='#ede7f6'; c.fillRect(10,64,320,466); c.fillStyle='#bcaaa4'; c.fillRect(10,460,320,70);
    [[90,'#c62828',1],[230,'#6a1b9a',0]].forEach(([x,eye,full],i)=>{ const y=250+8*Math.sin(tt*3+i), w=full?1:0.4;
      c.fillStyle='#a1887f'; c.beginPath(); c.ellipse(x,y,22,40,0,0,7); c.fill(); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(x,y-48,16,0,7); c.fill();
      c.fillStyle=eye; c.beginPath(); c.arc(x-11,y-52,7,0,7); c.arc(x+11,y-52,7,0,7); c.fill();
      c.fillStyle='rgba(200,230,255,0.75)'; c.beginPath(); c.ellipse(x-30,y-6,14*w+4,38*w+6,0.5+0.15*Math.sin(tt*20),0,7); c.ellipse(x+30,y-6,14*w+4,38*w+6,-0.5-0.15*Math.sin(tt*20),0,7); c.fill(); });
    c.fillStyle='#ffffff'; rr(c,60,380,220,60,10); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke(); c.fillStyle='#ffcc80'; c.fillRect(70,410,200,22); }
  else if(id==='maize'){ c.fillStyle='#fffde7'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,470,320,60);
    for(let k=0;k<2;k++){ const cx=105+k*130; c.fillStyle='#c5e1a5'; c.beginPath(); c.ellipse(cx,290,50,150,0,0,7); c.fill();
      for(let row=0;row<12;row++) for(let j=0;j<5;j++){ const i=row*5+j+k*60, x=cx-32+j*16, y=170+row*20, rec=HS(i)<r.d/100;
        const col=k?(HS(i+7)<0.5?'#4a148c':'#fff59d'):(rec?'#ff8f00':HS(i+3)<0.5?'#4a148c':'#fff59d');
        c.fillStyle=col; c.beginPath(); c.ellipse(x,y,7,8,0,0,7); c.fill(); if((k===0&&HS(i+3)>=0.5&&!rec)||(k===1&&HS(i+5)<0.5)){ c.strokeStyle='#5d4037'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x-4,y); c.lineTo(x+4,y); c.stroke(); } } }
    c.fillStyle='rgba(255,255,255,'+(0.4+0.3*Math.sin(tt*2))+')'; c.fillRect(10,64,320,40); }
  else if(id==='pea'){ c.fillStyle='#f1f8e9'; c.fillRect(10,64,320,466); c.fillStyle='#a1887f'; c.fillRect(10,470,320,60);
    c.strokeStyle='#8d6e63'; c.lineWidth=3; for(let x=40;x<320;x+=60){ c.beginPath(); c.moveTo(x,470); c.lineTo(x+20,120); c.stroke(); }
    for(let i=0;i<9;i++){ const x=50+(i%3)*95, y=170+Math.floor(i/3)*100, sw=4*Math.sin(tt*1.5+i), col=HS(i+11)<0.5?'#8e24aa':'#e53935';
      c.fillStyle=col; c.beginPath(); c.ellipse(x+sw,y,16,22,0.3,0,7); c.fill(); c.beginPath(); c.ellipse(x+14+sw,y+10,10,14,-0.6,0,7); c.fill(); c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(x-14,y+24,12,5,0.5,0,7); c.fill(); }
    c.strokeStyle='#558b2f'; c.lineWidth=2; for(let i=0;i<6;i++){ c.beginPath(); c.arc(60+i*45,140,8,0,Math.PI*1.6+0.5*Math.sin(tt+i)); c.stroke(); } }
  else { c.fillStyle='#e3f2fd'; c.fillRect(10,64,320,466); c.fillStyle='#90a4ae'; c.fillRect(10,450,320,80);
    c.fillStyle='#263238'; rr(c,40,120,250,180,12); c.fill(); c.fillStyle='#455a64'; c.fillRect(150,300,30,60); c.fillRect(110,360,110,12);
    c.strokeStyle='#4fc3f7'; c.lineWidth=6; c.beginPath(); c.moveTo(70,210); c.lineTo(260,210); c.stroke();
    const G=[['A',0],['B',r.d],['C',r.d+12],['D',r.d+30]]; G.forEach(([g,v],i)=>{ const x=70+190*clamp(v/(r.d+30||1),0,1); c.fillStyle=['#ffca28','#66bb6a','#ef5350','#ab47bc'][i]; c.fillRect(x-4,196,8,28);
      c.font='800 14px '+CF; c.textAlign='center'; c.fillText(g,x,188); });
    c.fillStyle='#4fc3f7'; c.font='700 12px '+CF; c.textAlign='center'; c.fillText(fmt(r.d)+' cM',70+95*r.d/(r.d+30||1),250,120);
    const k=fin?1:(t%3)/3; c.fillStyle='rgba(79,195,247,0.5)'; c.fillRect(48,128+150*k,234,4); }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- middle: a homologous pair; crossovers fall at random points, only those between A and B make recombinants
  c.fillStyle=THEME.panel; rr(c,340,76,300,454,14); c.fill();
  const top=130, L=300, yA=top+20, yB=yA+L*r.d/100, x1=445, x2=535;
  const g=exT(this,ex,'g').split(' '), gu=g[0]||'A', gl=g[1]||'B';
  [[x1,'#ef5350',true],[x2,'#42a5f5',false]].forEach(([x,col,dom])=>{ c.fillStyle=col; rr(c,x-9,top,18,L+40,9); c.fill();
    [[yA,dom?gu:gu.toLowerCase(),yA-(yB-yA<24?10:0)],[yB,dom?gl:gl.toLowerCase(),Math.max(yB,yA+14)]].forEach(([y,s,ly])=>{ c.fillStyle='#ffffff'; c.fillRect(x-12,y-3,24,6); label(c,s,x+(dom?-34:34),ly,THEME.ink,14); }); });
  const ev=fin?0:Math.floor(t/1.2), u=HS(ev+1), yx=top+20+L*u, between=yx>yA&&yx<yB&&r.d>0;
  if(!fin){ const a=clamp((t%1.2)/0.5,0,1); c.strokeStyle=between?THEME.gold:THEME.muted; c.lineWidth=4; c.globalAlpha=a;
    c.beginPath(); c.moveTo(x1+9,yx-14); c.lineTo(x2-9,yx+14); c.moveTo(x1+9,yx+14); c.lineTo(x2-9,yx-14); c.stroke(); c.globalAlpha=1;
    label(c,between?tx('c.rec'):tx('c.par'),490,top-30,between?THEME.gold:THEME.muted,13); }
  else label(c,tx('c.par'),490,top-30,THEME.muted,13);
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([4,4]); c.beginPath(); c.moveTo(490,yA); c.lineTo(490,Math.max(yA+1,yB)); c.stroke(); c.setLineDash([]);
  label(c,fmt(r.d)+' cM',490,r.d<8?yA-24:(yA+yB)/2,THEME.gold,13);
  label(c,tx('c.chance',{d:fmt(r.d)}),490,505,THEME.ink,12);
  // ---- right: the offspring of the test cross
  c.fillStyle=THEME.panel; rr(c,650,76,300,454,14); c.fill();
  label(c,tx('c.off',{n:fmt(r.n)}),800,100,THEME.ink,13);
  const fill=fin?1:clamp((t%8)/5,0,1), cls=[['p1',r.p1,THEME.good],['p2',r.p2,THEME.good],['r1',r.r1,THEME.gold],['r2',r.r2,THEME.gold]], bh=300, by=440;
  cls.forEach(([k,v,col],i)=>{ const x=672+i*68, h=bh*v/r.n*fill; c.fillStyle=col; c.fillRect(x,by-h,48,h);
    label(c,fmt(Math.round(v*fill)),x+24,by-h-14,THEME.ink,12); label(c,exT(this,ex,'s'+k),x+24,by+16+(i%2)*20,col,11); });
  const yq=by-bh*0.25; c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.lineWidth=2; c.beginPath(); c.moveTo(664,yq); c.lineTo(940,yq); c.stroke(); c.setLineDash([]);
  label(c,tx('c.free'),800,yq-14,THEME.muted,11);
  label(c,'■ '+tx('c.parl'),720,506,THEME.good,12); label(c,'■ '+tx('c.recl'),870,506,THEME.gold,12);
  readout(c,[tx('c.rf',{r:fmt(r.rec),n:fmt(r.n),d:fmt(r.obs)}),tx('c.cm',{d:fmt(r.d)})],560,8);
},
problems(p,r,ex){ fix(p);
  const cur={from:true,q:tx('q1',{n:fmt(r.n),a:fmt(r.p1),b:fmt(r.p2),c:fmt(r.r1),e:fmt(r.r2),p1:exT(this,ex,'p1'),p2:exT(this,ex,'p2'),r1:exT(this,ex,'r1'),r2:exT(this,ex,'r2')}),
    steps:[tx('s1a',{c:fmt(r.r1),e:fmt(r.r2),rec:fmt(r.rec)}),`RF = ${fmt(r.rec)} ÷ ${fmt(r.n)} × 100 = ${fmt(r.obs)} %`],ans:tx('a1',{d:fmt(r.obs)})};
  const x=pick([4,6,8,10,15]), y=pick([5,7,12,20]);
  const q2={q:tx('q2',{x,y}),steps:[tx('s2a'),`${x} + ${y} = ${x+y}`],ans:tx('a2',{z:x+y})};
  const d2=pick([5,10,20,25,30]), N=pick([200,400,1000]), R=N*d2/100;
  const q3={q:tx('q3',{d:d2,n:N}),steps:[`${N} × ${d2} ÷ 100 = ${R}`,tx('s3b',{r:R,h:R/2})],ans:tx('a3',{r:R,h:R/2})};
  const a=pick([3,5,8]), b=pick([6,10,12]), cs=pick(['B','A','C']);
  const D=cs==='B'?{ab:a,bc:b,ac:a+b,o:'A – B – C'}:cs==='A'?{ab:a,ac:b,bc:a+b,o:'B – A – C'}:{ac:a,bc:b,ab:a+b,o:'A – C – B'};
  const q4={q:tx('q4',{ab:D.ab,bc:D.bc,ac:D.ac}),steps:[tx('s4a'),tx('s4b',{m:cs})],ans:tx('a4',{o:D.o})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  nums.forEach(n=>{ if(n.kind) return; const s=String(n.v), after=raw.slice(n.at+s.length,n.at+s.length+30).replace(/^\s+/,'');
    if(/^(cm\b|cm$|%|centimorgan|map unit)/.test(after)||x.has(' '+after.slice(0,16)+' ',K.cmw||[])){ setP('d',n.v); n.kind='used'; return; }
    if(n.v>=100&&x.has(' '+after+' ',K.off||[])){ setP('n',n.v); n.kind='used'; } }); },
tests:[
  ["en","fruit fly linkage: purple eyes and vestigial wings, 12.5 cM apart, 1000 offspring from a test cross","fly",{"d":12.5,"n":1000}],
  ["en","maize kernel colour and shrunken kernels: linked genes 3.6 map units apart, 1000 offspring","maize",{"d":3.6,"n":1000}],
  ["en","sweet pea flower colour and pollen shape: 11 % recombination, 400 offspring","pea",{"d":11,"n":400}],
  ["en","gene mapping: two genes 20 cM apart on the chromosome map, 500 offspring","map",{"d":20,"n":500}],
  ["es","ligamiento en la mosca de la fruta: ojos púrpura y alas vestigiales a 12.5 cM, 1000 descendientes","fly",{"d":12.5,"n":1000}],
  ["es","guisante de olor: 11 % de recombinación, 400 descendientes","pea",{"d":11,"n":400}],
  ["hi","फल मक्खी में सहलग्नता: बैंगनी आँखें और अवशेषी पंख, 12.5 cM, 1000 संतानें","fly",{"d":12.5,"n":1000}],
  ["hi","जीन मानचित्रण: दो जीन 20 cM दूर, 500 संतानें","map",{"d":20,"n":500}],
  ["te","మొక్కజొన్న గింజల సహలగ్నత: 3.6 cM, 1000 సంతతి","maize",{"d":3.6,"n":1000}],
  ["te","తీపి బఠానీ: 11 % పునఃసంయోజనం, 400 సంతతి","pea",{"d":11,"n":400}],
  ["ta","பழ ஈயில் மரபணுப் பிணைப்பு: 12.5 cM, 1000 சந்ததிகள்","fly",{"d":12.5,"n":1000}],
  ["ta","மரபணு வரைபடம்: இரண்டு மரபணுக்கள் 20 cM, 500 சந்ததிகள்","map",{"d":20,"n":500}],
  ["kn","ಸಿಹಿ ಬಟಾಣಿಯಲ್ಲಿ ಸಹಲಗ್ನತೆ: 11 % ಪುನರ್ಸಂಯೋಜನೆ, 400 ಸಂತತಿ","pea",{"d":11,"n":400}],
  ["kn","ಮೆಕ್ಕೆಜೋಳದ ಕಾಳುಗಳ ಸಹಲಗ್ನತೆ: 3.6 cM, 1000 ಸಂತತಿ","maize",{"d":3.6,"n":1000}]
],
i18n:{
 en:{
   "sw.ex.fly":"A lab crosses fruit flies and counts {n} young flies.","sw.ex.maize":"A maize test cross gives {n} kernels to count.","sw.ex.pea":"A sweet pea test cross gives {n} plants to count.","sw.ex.map":"A lab maps two genes using {n} offspring.","sw.genes":"The two genes ({g}) sit on the same chromosome, {d} cM (map units) apart.","sw.idea":"Genes on the same chromosome are <b>linked</b>: they usually travel together. But paired chromosomes can swap pieces (<b>crossing over</b>). The farther apart two genes are, the more often a swap falls between them.","sw.zero":"At 0 cM the genes never get separated: <b>0</b> recombinants, so all offspring look like the parents.","sw.rec":"{d} cM means {d} % of offspring are <b>recombinants</b> (new mixes): {n} × {d} % {eq} <b>{rec}</b>. The other {par} are <b>parental</b> types.","sw.kinds":"Parental: {p1} ({t1}) and {p2} ({t2}). Recombinant: {r1} ({u1}) and {r2} ({u2}).","sw.free50":"At 50 cM the genes act as if not linked at all: about {q} of each kind (25 %).","sw.free":"If the genes were not linked, each kind would be about {q} (25 %).","sw.try":"Try it: drag the map distance slider and watch the gold recombinant bars grow and the green parental bars shrink.",
  "name":"Linkage & Recombination (map distance)",
  "fsub":"genes close together on one chromosome are inherited together; the percentage of recombinant offspring in a test cross is the map distance (1 % = 1 centimorgan)",
  "idea":"Genes on the same chromosome are linked: they tend to stay together instead of assorting independently. Crossing over between homologous chromosomes in meiosis can separate them, making recombinant offspring. The farther apart two genes are, the more often a crossover falls between them, so the recombination frequency measures distance on a gene map.",
  "p.d":"map distance between the genes","p.n":"offspring counted",
  "ex.fly":"🪰 Fruit flies: eye colour and wings","ex.maize":"🌽 Maize kernels: colour and shape","ex.pea":"🌸 Sweet pea: flower colour and pollen","ex.map":"🧬 Mapping genes in a lab",
  "fly.g":"Pr Vg","maize.g":"C Sh","pea.g":"P L","map.g":"A B",
  "fly.p1":"red eyes, normal wings","fly.p2":"purple eyes, vestigial wings","fly.r1":"red eyes, vestigial wings","fly.r2":"purple eyes, normal wings",
  "fly.sp1":"red, long","fly.sp2":"purple, short","fly.sr1":"red, short","fly.sr2":"purple, long",
  "maize.p1":"coloured, full kernels","maize.p2":"colourless, shrunken","maize.r1":"coloured, shrunken","maize.r2":"colourless, full",
  "maize.sp1":"col., full","maize.sp2":"pale, shr.","maize.sr1":"col., shr.","maize.sr2":"pale, full",
  "pea.p1":"purple flowers, long pollen","pea.p2":"red flowers, round pollen","pea.r1":"purple flowers, round pollen","pea.r2":"red flowers, long pollen",
  "pea.sp1":"purple, long","pea.sp2":"red, round","pea.sr1":"purple, round","pea.sr2":"red, long",
  "map.p1":"AB (parental)","map.p2":"ab (parental)","map.r1":"Ab (recombinant)","map.r2":"aB (recombinant)",
  "map.sp1":"AB","map.sp2":"ab","map.sr1":"Ab","map.sr2":"aB",
  "v.rf":"recombination frequency","v.free":"if not linked","v.each":"each",
  "t1":"The genes are {d} cM apart, so about {d} % of offspring are recombinant: {rec} of {n}; the other {par} look like the parents.",
  "t2":"Crossovers happen at random points along the chromosome. Only those falling in the {d} cM gap between the genes swap them, so close genes are rarely separated.",
  "t2.tight":"The genes are so close that crossing over almost never separates them: they behave like one unit (complete linkage).",
  "t2.far":"At about 50 cM the genes recombine as often as genes on different chromosomes: 25 % of each type, as if not linked at all.",
  "t3.fly":"Thomas Hunt Morgan's team found linkage in fruit flies a century ago; students still use flies because they breed in two weeks and show clear traits.",
  "t3.maize":"In maize, kernel colour and kernel shape genes lie close together on the same chromosome, so recombinant kernels are rare on a cob.",
  "t3.pea":"Bateson and Punnett noticed in sweet peas that flower colour and pollen shape did not give the expected 9 : 3 : 3 : 1: they were among the first to see linkage.",
  "t3.map":"Recombination frequencies are added up to place genes in order on a chromosome map; this helped locate genes for crop traits and for inherited conditions.",
  "t4":"Ask: why can the recombination frequency between two genes never be more than about 50 %? Why does a gene map use 1 % recombination = 1 map unit?",
  "c.set.fly":"School lab: fruit flies","c.set.maize":"Farm: maize cobs","c.set.pea":"Garden: sweet peas","c.set.map":"Research lab: gene map",
  "c.rec":"crossover between: recombinant","c.par":"crossover outside: parental","c.chance":"chance of recombinant: {d} %",
  "c.off":"{n} offspring of a test cross","c.free":"25 % each if not linked","c.parl":"parental","c.recl":"recombinant",
  "c.rf":"RF = {r} ÷ {n} = {d} %","c.cm":"map distance = {d} cM",
  "q1":"On the board: a test cross gave {n} offspring: {a} {p1}, {b} {p2}, {c} {r1} and {e} {r2}. What is the map distance between the genes?",
  "s1a":"recombinants = {c} + {e} = {rec}",
  "a1":"{d} cM",
  "q2":"Gene B lies between genes A and C. A–B is {x} cM and B–C is {y} cM. How far apart are A and C (ignoring double crossovers)?",
  "s2a":"distances along a chromosome add up",
  "a2":"{z} cM",
  "q3":"Two genes are {d} cM apart. In a test cross with {n} offspring, how many recombinants are expected, and how many of each recombinant type?",
  "s3b":"the two recombinant types share them equally: {r} ÷ 2 = {h}",
  "a3":"{r} recombinants; {h} of each type",
  "q4":"Recombination frequencies: A–B = {ab} %, B–C = {bc} %, A–C = {ac} %. Which gene is in the middle, and what is the gene order?",
  "s4a":"the largest distance is between the two outer genes; the two smaller ones add up to it",
  "s4b":"so the middle gene is {m}",
  "a4":"order {o}"
 },
 es:{
   "sw.ex.fly":"Un laboratorio cruza moscas de la fruta y cuenta {n} moscas hijas.","sw.ex.maize":"Un cruce de prueba de maíz da {n} granos para contar.","sw.ex.pea":"Un cruce de prueba de guisante de olor da {n} plantas para contar.","sw.ex.map":"Un laboratorio sitúa dos genes en el mapa usando {n} descendientes.","sw.genes":"Los dos genes ({g}) están en el mismo cromosoma, a {d} cM (unidades de mapa) de distancia.","sw.idea":"Los genes del mismo cromosoma están <b>ligados</b>: suelen viajar juntos. Pero los cromosomas emparejados pueden intercambiar trozos (<b>entrecruzamiento</b>). Cuanto más separados están dos genes, más a menudo cae un intercambio entre ellos.","sw.zero":"A 0 cM los genes nunca se separan: <b>0</b> recombinantes, así que todos los descendientes se parecen a los padres.","sw.rec":"{d} cM significa que el {d} % de los descendientes son <b>recombinantes</b> (mezclas nuevas): {n} × {d} % {eq} <b>{rec}</b>. Los otros {par} son de tipo <b>parental</b>.","sw.kinds":"Parentales: {p1} ({t1}) y {p2} ({t2}). Recombinantes: {r1} ({u1}) y {r2} ({u2}).","sw.free50":"A 50 cM los genes actúan como si no estuvieran ligados: unos {q} de cada tipo (25 %).","sw.free":"Si los genes no estuvieran ligados, cada tipo sería de unos {q} (25 %).","sw.try":"Pruébalo: mueve el control de distancia en el mapa y mira cómo crecen las barras doradas de recombinantes y se encogen las verdes de parentales.",
  "name":"Ligamiento y recombinación (distancia en el mapa)",
  "fsub":"los genes cercanos en un mismo cromosoma se heredan juntos; el porcentaje de descendientes recombinantes en un cruce de prueba es la distancia en el mapa (1 % = 1 centimorgan)",
  "idea":"Los genes de un mismo cromosoma están ligados: tienden a heredarse juntos en lugar de repartirse de forma independiente. El entrecruzamiento entre cromosomas homólogos en la meiosis puede separarlos y da descendientes recombinantes. Cuanto más lejos están dos genes, más a menudo cae un entrecruzamiento entre ellos, así que la frecuencia de recombinación mide la distancia en un mapa genético.",
  "p.d":"distancia entre los genes en el mapa","p.n":"descendientes contados",
  "ex.fly":"🪰 Moscas de la fruta: color de ojos y alas","ex.maize":"🌽 Granos de maíz: color y forma","ex.pea":"🌸 Guisante de olor: color de flor y polen","ex.map":"🧬 Cartografía de genes en un laboratorio",
  "fly.g":"Pr Vg","maize.g":"C Sh","pea.g":"P L","map.g":"A B",
  "fly.p1":"ojos rojos, alas normales","fly.p2":"ojos púrpura, alas vestigiales","fly.r1":"ojos rojos, alas vestigiales","fly.r2":"ojos púrpura, alas normales",
  "fly.sp1":"rojo, larga","fly.sp2":"púrpura, corta","fly.sr1":"rojo, corta","fly.sr2":"púrpura, larga",
  "maize.p1":"granos coloreados y llenos","maize.p2":"incoloros y arrugados","maize.r1":"coloreados y arrugados","maize.r2":"incoloros y llenos",
  "maize.sp1":"color, lleno","maize.sp2":"pálido, arrug.","maize.sr1":"color, arrug.","maize.sr2":"pálido, lleno",
  "pea.p1":"flores púrpura, polen largo","pea.p2":"flores rojas, polen redondo","pea.r1":"flores púrpura, polen redondo","pea.r2":"flores rojas, polen largo",
  "pea.sp1":"púrpura, largo","pea.sp2":"rojo, redondo","pea.sr1":"púrpura, redondo","pea.sr2":"rojo, largo",
  "map.p1":"AB (parental)","map.p2":"ab (parental)","map.r1":"Ab (recombinante)","map.r2":"aB (recombinante)",
  "map.sp1":"AB","map.sp2":"ab","map.sr1":"Ab","map.sr2":"aB",
  "v.rf":"frecuencia de recombinación","v.free":"si no estuvieran ligados","v.each":"cada uno",
  "t1":"Los genes están a {d} cM, así que cerca del {d} % de los descendientes son recombinantes: {rec} de {n}; los otros {par} se parecen a los padres.",
  "t2":"Los entrecruzamientos ocurren en puntos al azar del cromosoma. Solo los que caen en el tramo de {d} cM entre los genes los intercambian, así que los genes cercanos rara vez se separan.",
  "t2.tight":"Los genes están tan cerca que el entrecruzamiento casi nunca los separa: se comportan como una sola unidad (ligamiento completo).",
  "t2.far":"A unos 50 cM los genes se recombinan tanto como genes de cromosomas distintos: 25 % de cada tipo, como si no estuvieran ligados.",
  "t3.fly":"El equipo de Thomas Hunt Morgan descubrió el ligamiento en moscas de la fruta hace un siglo; se siguen usando porque se reproducen en dos semanas y tienen rasgos claros.",
  "t3.maize":"En el maíz, los genes del color y de la forma del grano están muy cerca en el mismo cromosoma, así que en una mazorca hay pocos granos recombinantes.",
  "t3.pea":"Bateson y Punnett vieron en el guisante de olor que el color de la flor y la forma del polen no daban el 9 : 3 : 3 : 1 esperado: fueron de los primeros en ver el ligamiento.",
  "t3.map":"Las frecuencias de recombinación se suman para ordenar los genes en un mapa del cromosoma; así se localizaron genes de rasgos de cultivos y de condiciones heredadas.",
  "t4":"Pregunta: ¿por qué la frecuencia de recombinación entre dos genes nunca pasa de un 50 %? ¿Por qué un mapa genético usa 1 % de recombinación = 1 unidad de mapa?",
  "c.set.fly":"Laboratorio escolar: moscas","c.set.maize":"Granja: mazorcas","c.set.pea":"Jardín: guisantes de olor","c.set.map":"Laboratorio: mapa genético",
  "c.rec":"cruce entre ellos: recombinante","c.par":"cruce fuera: parental","c.chance":"probabilidad de recombinante: {d} %",
  "c.off":"{n} descendientes de un cruce de prueba","c.free":"25 % cada uno si no hay ligamiento","c.parl":"parental","c.recl":"recombinante",
  "c.rf":"FR = {r} ÷ {n} = {d} %","c.cm":"distancia en el mapa = {d} cM",
  "q1":"En la pizarra: un cruce de prueba dio {n} descendientes: {a} {p1}, {b} {p2}, {c} {r1} y {e} {r2}. ¿Cuál es la distancia en el mapa entre los genes?",
  "s1a":"recombinantes = {c} + {e} = {rec}",
  "a1":"{d} cM",
  "q2":"El gen B está entre los genes A y C. A–B mide {x} cM y B–C {y} cM. ¿A qué distancia están A y C (sin contar dobles entrecruzamientos)?",
  "s2a":"las distancias a lo largo de un cromosoma se suman",
  "a2":"{z} cM",
  "q3":"Dos genes están a {d} cM. En un cruce de prueba con {n} descendientes, ¿cuántos recombinantes se esperan y cuántos de cada tipo?",
  "s3b":"los dos tipos recombinantes se reparten por igual: {r} ÷ 2 = {h}",
  "a3":"{r} recombinantes; {h} de cada tipo",
  "q4":"Frecuencias de recombinación: A–B = {ab} %, B–C = {bc} %, A–C = {ac} %. ¿Qué gen está en medio y cuál es el orden?",
  "s4a":"la mayor distancia está entre los dos genes de los extremos; las dos menores suman esa distancia",
  "s4b":"así que el gen del medio es {m}",
  "a4":"orden {o}"
 },
 hi:{
   "sw.ex.fly":"एक प्रयोगशाला फल मक्खियों का संकरण करती है और {n} संतान मक्खियाँ गिनती है।","sw.ex.maize":"मक्का के परीक्षण संकरण से गिनने के लिए {n} दाने मिलते हैं।","sw.ex.pea":"मीठी मटर के परीक्षण संकरण से गिनने के लिए {n} पौधे मिलते हैं।","sw.ex.map":"एक प्रयोगशाला {n} संतानों से दो जीनों का मानचित्र बनाती है।","sw.genes":"दोनों जीन ({g}) एक ही गुणसूत्र पर हैं, {d} cM (मानचित्र इकाई) दूर।","sw.idea":"एक ही गुणसूत्र पर स्थित जीन <b>सहलग्न</b> होते हैं: वे आमतौर पर साथ चलते हैं। पर जोड़ीदार गुणसूत्र टुकड़ों की अदला-बदली कर सकते हैं (<b>जीन-विनिमय</b>)। दो जीन जितने दूर, उनके बीच अदला-बदली उतनी ज़्यादा बार होती है।","sw.zero":"0 cM पर जीन कभी अलग नहीं होते: <b>0</b> पुनर्योजी, इसलिए सभी संतानें जनकों जैसी दिखती हैं।","sw.rec":"{d} cM का अर्थ है कि {d} % संतानें <b>पुनर्योजी</b> (नए मेल) हैं: {n} × {d} % {eq} <b>{rec}</b>। बाकी {par} <b>जनकीय</b> प्रकार हैं।","sw.kinds":"जनकीय: {p1} ({t1}) और {p2} ({t2})। पुनर्योजी: {r1} ({u1}) और {r2} ({u2})।","sw.free50":"50 cM पर जीन ऐसे व्यवहार करते हैं जैसे बिल्कुल सहलग्न न हों: हर प्रकार के लगभग {q} (25 %)।","sw.free":"यदि जीन सहलग्न न होते, तो हर प्रकार लगभग {q} (25 %) होता।","sw.try":"करके देखो: मानचित्र दूरी स्लाइडर खिसकाओ और देखो सुनहरी पुनर्योजी छड़ें बढ़ती हैं और हरी जनकीय छड़ें घटती हैं।",
  "name":"सहलग्नता और पुनर्योजन (मानचित्र दूरी)",
  "fsub":"एक ही गुणसूत्र पर पास-पास के जीन साथ-साथ वंशागत होते हैं; परीक्षार्थ संकरण में पुनर्योजी संतति का प्रतिशत ही मानचित्र दूरी है (1 % = 1 सेंटीमॉर्गन)",
  "idea":"एक ही गुणसूत्र पर स्थित जीन सहलग्न होते हैं: वे स्वतंत्र रूप से बँटने के बजाय साथ रहते हैं। अर्धसूत्री विभाजन में समजात गुणसूत्रों के बीच जीन विनिमय उन्हें अलग कर सकता है, जिससे पुनर्योजी संतति बनती है। दो जीन जितने दूर हों, उनके बीच विनिमय उतनी ही बार होता है, इसलिए पुनर्योजन आवृत्ति जीन मानचित्र पर दूरी मापती है।",
  "p.d":"जीनों के बीच मानचित्र दूरी","p.n":"गिनी गई संतति",
  "ex.fly":"🪰 फल मक्खियाँ: आँखों का रंग और पंख","ex.maize":"🌽 मक्का के दाने: रंग और आकार","ex.pea":"🌸 मीठी मटर: फूल का रंग और पराग","ex.map":"🧬 प्रयोगशाला में जीन मानचित्रण",
  "fly.g":"Pr Vg","maize.g":"C Sh","pea.g":"P L","map.g":"A B",
  "fly.p1":"लाल आँखें, सामान्य पंख","fly.p2":"बैंगनी आँखें, अवशेषी पंख","fly.r1":"लाल आँखें, अवशेषी पंख","fly.r2":"बैंगनी आँखें, सामान्य पंख",
  "fly.sp1":"लाल, लंबे","fly.sp2":"बैंगनी, छोटे","fly.sr1":"लाल, छोटे","fly.sr2":"बैंगनी, लंबे",
  "maize.p1":"रंगीन, भरे दाने","maize.p2":"रंगहीन, सिकुड़े","maize.r1":"रंगीन, सिकुड़े","maize.r2":"रंगहीन, भरे",
  "maize.sp1":"रंगीन, भरे","maize.sp2":"हल्के, सिकुड़े","maize.sr1":"रंगीन, सिकुड़े","maize.sr2":"हल्के, भरे",
  "pea.p1":"बैंगनी फूल, लंबे परागकण","pea.p2":"लाल फूल, गोल परागकण","pea.r1":"बैंगनी फूल, गोल परागकण","pea.r2":"लाल फूल, लंबे परागकण",
  "pea.sp1":"बैंगनी, लंबे","pea.sp2":"लाल, गोल","pea.sr1":"बैंगनी, गोल","pea.sr2":"लाल, लंबे",
  "map.p1":"AB (जनकीय)","map.p2":"ab (जनकीय)","map.r1":"Ab (पुनर्योजी)","map.r2":"aB (पुनर्योजी)",
  "map.sp1":"AB","map.sp2":"ab","map.sr1":"Ab","map.sr2":"aB",
  "v.rf":"पुनर्योजन आवृत्ति","v.free":"यदि सहलग्न न हों","v.each":"हर एक",
  "t1":"जीन {d} cM दूर हैं, इसलिए लगभग {d} % संतति पुनर्योजी है: {n} में से {rec}; बाकी {par} जनकों जैसी दिखती है।",
  "t2":"विनिमय गुणसूत्र पर यादृच्छिक बिंदुओं पर होता है। केवल जीनों के बीच के {d} cM भाग में होने वाला विनिमय ही उन्हें अदल-बदल करता है, इसलिए पास के जीन कम ही अलग होते हैं।",
  "t2.tight":"जीन इतने पास हैं कि विनिमय उन्हें लगभग कभी अलग नहीं करता: वे एक इकाई की तरह व्यवहार करते हैं (पूर्ण सहलग्नता)।",
  "t2.far":"लगभग 50 cM पर जीन उतनी ही बार पुनर्योजित होते हैं जितने अलग गुणसूत्रों के जीन: हर प्रकार 25 %, मानो सहलग्न हों ही नहीं।",
  "t3.fly":"थॉमस हंट मॉर्गन की टीम ने सौ साल पहले फल मक्खियों में सहलग्नता खोजी; विद्यार्थी आज भी मक्खियाँ इस्तेमाल करते हैं क्योंकि वे दो सप्ताह में प्रजनन करती हैं और लक्षण साफ़ दिखते हैं।",
  "t3.maize":"मक्का में दाने के रंग और आकार के जीन एक ही गुणसूत्र पर बहुत पास हैं, इसलिए भुट्टे पर पुनर्योजी दाने कम होते हैं।",
  "t3.pea":"बेटसन और पनेट ने मीठी मटर में देखा कि फूल का रंग और पराग का आकार अपेक्षित 9 : 3 : 3 : 1 नहीं देते: वे सहलग्नता देखने वाले पहले लोगों में थे।",
  "t3.map":"पुनर्योजन आवृत्तियाँ जोड़कर जीनों को गुणसूत्र मानचित्र पर क्रम से रखा जाता है; इससे फसलों के लक्षणों और वंशागत स्थितियों के जीन ढूँढने में मदद मिली।",
  "t4":"पूछिए: दो जीनों के बीच पुनर्योजन आवृत्ति लगभग 50 % से अधिक क्यों नहीं हो सकती? जीन मानचित्र में 1 % पुनर्योजन = 1 मानचित्र इकाई क्यों लेते हैं?",
  "c.set.fly":"विद्यालय प्रयोगशाला: फल मक्खियाँ","c.set.maize":"खेत: मक्का के भुट्टे","c.set.pea":"बगीचा: मीठी मटर","c.set.map":"शोध प्रयोगशाला: जीन मानचित्र",
  "c.rec":"बीच में विनिमय: पुनर्योजी","c.par":"बाहर विनिमय: जनकीय","c.chance":"पुनर्योजी की संभावना: {d} %",
  "c.off":"परीक्षार्थ संकरण की {n} संतति","c.free":"सहलग्न न हों तो हर एक 25 %","c.parl":"जनकीय","c.recl":"पुनर्योजी",
  "c.rf":"आवृत्ति = {r} ÷ {n} = {d} %","c.cm":"मानचित्र दूरी = {d} cM",
  "q1":"बोर्ड पर: एक परीक्षार्थ संकरण से {n} संतति मिली: {a} {p1}, {b} {p2}, {c} {r1} और {e} {r2}। जीनों के बीच मानचित्र दूरी क्या है?",
  "s1a":"पुनर्योजी = {c} + {e} = {rec}",
  "a1":"{d} cM",
  "q2":"जीन B, जीन A और C के बीच है। A–B {x} cM और B–C {y} cM है। A और C कितने दूर हैं (दोहरे विनिमय छोड़कर)?",
  "s2a":"गुणसूत्र पर दूरियाँ जुड़ती हैं",
  "a2":"{z} cM",
  "q3":"दो जीन {d} cM दूर हैं। {n} संतति वाले परीक्षार्थ संकरण में कितनी पुनर्योजी संतति अपेक्षित है, और हर पुनर्योजी प्रकार की कितनी?",
  "s3b":"दोनों पुनर्योजी प्रकार बराबर बँटते हैं: {r} ÷ 2 = {h}",
  "a3":"{r} पुनर्योजी; हर प्रकार {h}",
  "q4":"पुनर्योजन आवृत्तियाँ: A–B = {ab} %, B–C = {bc} %, A–C = {ac} %। बीच में कौन सा जीन है, और जीनों का क्रम क्या है?",
  "s4a":"सबसे बड़ी दूरी दोनों बाहरी जीनों के बीच होती है; दोनों छोटी दूरियाँ जुड़कर उसके बराबर होती हैं",
  "s4b":"इसलिए बीच का जीन {m} है",
  "a4":"क्रम {o}"
 },
 te:{
   "sw.ex.fly":"ఒక ప్రయోగశాల పండు ఈగలను సంకరణం చేసి {n} పిల్ల ఈగలను లెక్కిస్తుంది.","sw.ex.maize":"మొక్కజొన్న పరీక్షా సంకరణం లెక్కించడానికి {n} గింజలు ఇస్తుంది.","sw.ex.pea":"తీపి బఠానీ పరీక్షా సంకరణం లెక్కించడానికి {n} మొక్కలు ఇస్తుంది.","sw.ex.map":"ఒక ప్రయోగశాల {n} సంతతిని ఉపయోగించి రెండు జన్యువుల పటం తయారు చేస్తుంది.","sw.genes":"రెండు జన్యువులు ({g}) ఒకే క్రోమోజోమ్‌పై, {d} cM (పట ప్రమాణాలు) దూరంలో ఉన్నాయి.","sw.idea":"ఒకే క్రోమోజోమ్‌పై ఉన్న జన్యువులు <b>సహలగ్నం</b>: అవి సాధారణంగా కలిసి ప్రయాణిస్తాయి. కానీ జత క్రోమోజోమ్‌లు ముక్కలు మార్చుకోగలవు (<b>వినిమయం</b>). రెండు జన్యువులు ఎంత దూరంగా ఉంటే, వాటి మధ్య మార్పిడి అంత తరచుగా జరుగుతుంది.","sw.zero":"0 cM వద్ద జన్యువులు ఎప్పుడూ విడిపోవు: <b>0</b> పునఃసంయోజకాలు, కాబట్టి సంతతి అంతా తల్లిదండ్రుల లాగే ఉంటుంది.","sw.rec":"{d} cM అంటే {d} % సంతతి <b>పునఃసంయోజకాలు</b> (కొత్త కలయికలు): {n} × {d} % {eq} <b>{rec}</b>. మిగిలిన {par} <b>జనక రకాలు</b>.","sw.kinds":"జనక రకం: {p1} ({t1}), {p2} ({t2}). పునఃసంయోజకం: {r1} ({u1}), {r2} ({u2}).","sw.free50":"50 cM వద్ద జన్యువులు అసలు సహలగ్నం కానట్లు ప్రవర్తిస్తాయి: ప్రతి రకం సుమారు {q} (25 %).","sw.free":"జన్యువులు సహలగ్నం కాకపోతే, ప్రతి రకం సుమారు {q} (25 %) ఉంటుంది.","sw.try":"ప్రయత్నించు: పట దూరం స్లైడర్‌ను కదిలించి, బంగారు పునఃసంయోజక కడ్డీలు పెరగడం, ఆకుపచ్చ జనక కడ్డీలు తగ్గడం చూడు.",
  "name":"సహలగ్నత, పునఃసంయోజనం (పటం దూరం)",
  "fsub":"ఒకే క్రోమోజోముపై దగ్గరగా ఉన్న జన్యువులు కలిసి అనువంశికమవుతాయి; పరీక్షా సంకరణంలో పునఃసంయోజక సంతతి శాతమే పటం దూరం (1 % = 1 సెంటీమోర్గాన్)",
  "idea":"ఒకే క్రోమోజోముపై ఉన్న జన్యువులు సహలగ్నమై ఉంటాయి: స్వతంత్రంగా విడిపోకుండా కలిసే ఉంటాయి. క్షయకరణ విభజనలో సమజాత క్రోమోజోముల మధ్య వినిమయం వాటిని వేరుచేసి పునఃసంయోజక సంతతిని ఇవ్వగలదు. రెండు జన్యువులు ఎంత దూరంగా ఉంటే వాటి మధ్య వినిమయం అంత తరచుగా జరుగుతుంది; కాబట్టి పునఃసంయోజన పౌనఃపున్యం జన్యు పటంపై దూరాన్ని కొలుస్తుంది.",
  "p.d":"జన్యువుల మధ్య పటం దూరం","p.n":"లెక్కించిన సంతతి",
  "ex.fly":"🪰 పండు ఈగలు: కంటి రంగు, రెక్కలు","ex.maize":"🌽 మొక్కజొన్న గింజలు: రంగు, ఆకారం","ex.pea":"🌸 తీపి బఠానీ: పువ్వు రంగు, పుప్పొడి","ex.map":"🧬 ప్రయోగశాలలో జన్యు పటం",
  "fly.g":"Pr Vg","maize.g":"C Sh","pea.g":"P L","map.g":"A B",
  "fly.p1":"ఎరుపు కళ్ళు, సాధారణ రెక్కలు","fly.p2":"ఊదా కళ్ళు, అవశేష రెక్కలు","fly.r1":"ఎరుపు కళ్ళు, అవశేష రెక్కలు","fly.r2":"ఊదా కళ్ళు, సాధారణ రెక్కలు",
  "fly.sp1":"ఎరుపు, పొడవు","fly.sp2":"ఊదా, పొట్టి","fly.sr1":"ఎరుపు, పొట్టి","fly.sr2":"ఊదా, పొడవు",
  "maize.p1":"రంగు, నిండు గింజలు","maize.p2":"రంగులేని, ముడుచుకున్న","maize.r1":"రంగు, ముడుచుకున్న","maize.r2":"రంగులేని, నిండు",
  "maize.sp1":"రంగు, నిండు","maize.sp2":"లేత, ముడుత","maize.sr1":"రంగు, ముడుత","maize.sr2":"లేత, నిండు",
  "pea.p1":"ఊదా పువ్వులు, పొడవు పుప్పొడి","pea.p2":"ఎరుపు పువ్వులు, గుండ్రని పుప్పొడి","pea.r1":"ఊదా పువ్వులు, గుండ్రని పుప్పొడి","pea.r2":"ఎరుపు పువ్వులు, పొడవు పుప్పొడి",
  "pea.sp1":"ఊదా, పొడవు","pea.sp2":"ఎరుపు, గుండ్రం","pea.sr1":"ఊదా, గుండ్రం","pea.sr2":"ఎరుపు, పొడవు",
  "map.p1":"AB (జనక)","map.p2":"ab (జనక)","map.r1":"Ab (పునఃసంయోజక)","map.r2":"aB (పునఃసంయోజక)",
  "map.sp1":"AB","map.sp2":"ab","map.sr1":"Ab","map.sr2":"aB",
  "v.rf":"పునఃసంయోజన పౌనఃపున్యం","v.free":"సహలగ్నం కాకపోతే","v.each":"ఒక్కొక్కటి",
  "t1":"జన్యువులు {d} cM దూరంలో ఉన్నాయి, కాబట్టి సుమారు {d} % సంతతి పునఃసంయోజకం: {n} లో {rec}; మిగతా {par} తల్లిదండ్రుల్లా ఉంటాయి.",
  "t2":"వినిమయం క్రోమోజోముపై యాదృచ్ఛిక బిందువుల వద్ద జరుగుతుంది. జన్యువుల మధ్య ఉన్న {d} cM భాగంలో జరిగేవి మాత్రమే వాటిని మారుస్తాయి; కాబట్టి దగ్గరి జన్యువులు అరుదుగా విడిపోతాయి.",
  "t2.tight":"జన్యువులు ఎంత దగ్గరగా ఉన్నాయంటే వినిమయం వాటిని దాదాపు ఎప్పుడూ వేరుచేయదు: అవి ఒకే యూనిట్‌లా ప్రవర్తిస్తాయి (సంపూర్ణ సహలగ్నత).",
  "t2.far":"సుమారు 50 cM వద్ద జన్యువులు వేర్వేరు క్రోమోజోముల జన్యువులంత తరచుగా పునఃసంయోజనం చెందుతాయి: ప్రతి రకం 25 %, సహలగ్నత లేనట్లే.",
  "t3.fly":"థామస్ హంట్ మోర్గాన్ బృందం వందేళ్ల క్రితం పండు ఈగల్లో సహలగ్నతను కనుగొంది; రెండు వారాల్లో సంతానోత్పత్తి, స్పష్టమైన లక్షణాల వల్ల విద్యార్థులు ఇప్పటికీ ఈగలను వాడతారు.",
  "t3.maize":"మొక్కజొన్నలో గింజ రంగు, గింజ ఆకార జన్యువులు ఒకే క్రోమోజోముపై చాలా దగ్గరగా ఉంటాయి; కాబట్టి కంకిపై పునఃసంయోజక గింజలు అరుదు.",
  "t3.pea":"బేట్సన్, పనెట్ తీపి బఠానీలో పువ్వు రంగు, పుప్పొడి ఆకారం ఆశించిన 9 : 3 : 3 : 1 ఇవ్వలేదని గమనించారు: సహలగ్నతను మొదట చూసినవారిలో వారు ఉన్నారు.",
  "t3.map":"పునఃసంయోజన పౌనఃపున్యాలను కలిపి జన్యువులను క్రోమోజోము పటంపై క్రమంగా ఉంచుతారు; దీనివల్ల పంట లక్షణాల, అనువంశిక స్థితుల జన్యువులను గుర్తించగలిగారు.",
  "t4":"అడగండి: రెండు జన్యువుల మధ్య పునఃసంయోజన పౌనఃపున్యం సుమారు 50 % కంటే ఎందుకు ఎక్కువ కాదు? జన్యు పటంలో 1 % పునఃసంయోజనం = 1 పటం యూనిట్ ఎందుకు?",
  "c.set.fly":"పాఠశాల ప్రయోగశాల: పండు ఈగలు","c.set.maize":"పొలం: మొక్కజొన్న కంకులు","c.set.pea":"తోట: తీపి బఠానీ","c.set.map":"పరిశోధన ప్రయోగశాల: జన్యు పటం",
  "c.rec":"మధ్యలో వినిమయం: పునఃసంయోజకం","c.par":"బయట వినిమయం: జనక రకం","c.chance":"పునఃసంయోజక అవకాశం: {d} %",
  "c.off":"పరీక్షా సంకరణంలో {n} సంతతి","c.free":"సహలగ్నం కాకుంటే ఒక్కొక్కటి 25 %","c.parl":"జనక రకం","c.recl":"పునఃసంయోజకం",
  "c.rf":"పౌనఃపున్యం = {r} ÷ {n} = {d} %","c.cm":"పటం దూరం = {d} cM",
  "q1":"బోర్డుపై: ఒక పరీక్షా సంకరణం {n} సంతతిని ఇచ్చింది: {a} {p1}, {b} {p2}, {c} {r1}, {e} {r2}. జన్యువుల మధ్య పటం దూరం ఎంత?",
  "s1a":"పునఃసంయోజకాలు = {c} + {e} = {rec}",
  "a1":"{d} cM",
  "q2":"జన్యువు B, A మరియు C మధ్య ఉంది. A–B {x} cM, B–C {y} cM. A, C ఎంత దూరంలో ఉన్నాయి (ద్వివినిమయాలను వదిలి)?",
  "s2a":"క్రోమోజోము వెంట దూరాలు కూడుకుంటాయి",
  "a2":"{z} cM",
  "q3":"రెండు జన్యువులు {d} cM దూరంలో ఉన్నాయి. {n} సంతతి ఉన్న పరీక్షా సంకరణంలో ఎన్ని పునఃసంయోజకాలు, ఒక్కో రకం ఎన్ని ఆశించవచ్చు?",
  "s3b":"రెండు పునఃసంయోజక రకాలు సమానంగా పంచుకుంటాయి: {r} ÷ 2 = {h}",
  "a3":"{r} పునఃసంయోజకాలు; ఒక్కో రకం {h}",
  "q4":"పునఃసంయోజన పౌనఃపున్యాలు: A–B = {ab} %, B–C = {bc} %, A–C = {ac} %. మధ్యలో ఏ జన్యువు, జన్యువుల క్రమం ఏమిటి?",
  "s4a":"అత్యధిక దూరం రెండు చివరి జన్యువుల మధ్య; రెండు చిన్న దూరాల మొత్తం దానికి సమానం",
  "s4b":"కాబట్టి మధ్య జన్యువు {m}",
  "a4":"క్రమం {o}"
 },
 ta:{
   "sw.ex.fly":"ஒரு ஆய்வகம் பழ ஈக்களைக் கலப்பு செய்து {n} இளம் ஈக்களை எண்ணுகிறது.","sw.ex.maize":"மக்காச்சோளச் சோதனைக் கலப்பு எண்ணுவதற்கு {n} மணிகளைத் தருகிறது.","sw.ex.pea":"இனிப்புப் பட்டாணிச் சோதனைக் கலப்பு எண்ணுவதற்கு {n} செடிகளைத் தருகிறது.","sw.ex.map":"ஒரு ஆய்வகம் {n} சந்ததிகளைக் கொண்டு இரண்டு மரபணுக்களின் வரைபடம் தயாரிக்கிறது.","sw.genes":"இரண்டு மரபணுக்களும் ({g}) ஒரே குரோமோசோமில், {d} cM (வரைபட அலகுகள்) இடைவெளியில் உள்ளன.","sw.idea":"ஒரே குரோமோசோமிலுள்ள மரபணுக்கள் <b>பிணைக்கப்பட்டவை</b>: அவை வழக்கமாக ஒன்றாகப் பயணிக்கின்றன. ஆனால் இணை குரோமோசோம்கள் துண்டுகளை மாற்றிக்கொள்ளலாம் (<b>குறுக்கே கலத்தல்</b>). இரண்டு மரபணுக்கள் எவ்வளவு தொலைவோ, அவற்றுக்கு இடையே மாற்றம் அவ்வளவு அடிக்கடி நிகழும்.","sw.zero":"0 cM இல் மரபணுக்கள் ஒருபோதும் பிரிவதில்லை: <b>0</b> மறுசேர்க்கைகள், எனவே எல்லாச் சந்ததிகளும் பெற்றோர் போலவே இருக்கும்.","sw.rec":"{d} cM என்றால் {d} % சந்ததிகள் <b>மறுசேர்க்கைகள்</b> (புதிய கலவைகள்): {n} × {d} % {eq} <b>{rec}</b>. மீதமுள்ள {par} <b>பெற்றோர் வகை</b>.","sw.kinds":"பெற்றோர் வகை: {p1} ({t1}), {p2} ({t2}). மறுசேர்க்கை: {r1} ({u1}), {r2} ({u2}).","sw.free50":"50 cM இல் மரபணுக்கள் பிணைப்பே இல்லாதது போல நடந்துகொள்கின்றன: ஒவ்வொரு வகையும் சுமார் {q} (25 %).","sw.free":"மரபணுக்கள் பிணைக்கப்படாவிட்டால், ஒவ்வொரு வகையும் சுமார் {q} (25 %) இருக்கும்.","sw.try":"முயன்று பார்: வரைபடத் தொலைவு நகர்த்தியை நகர்த்தி, தங்க மறுசேர்க்கைக் கம்பிகள் வளர்வதையும் பச்சைப் பெற்றோர் கம்பிகள் சுருங்குவதையும் பார்.",
  "name":"பிணைப்பும் மறுசேர்க்கையும் (வரைபடத் தொலைவு)",
  "fsub":"ஒரே குரோமோசோமில் அருகருகே உள்ள மரபணுக்கள் சேர்ந்தே கடத்தப்படுகின்றன; சோதனைக் கலப்பில் மறுசேர்க்கைச் சந்ததியின் சதவீதமே வரைபடத் தொலைவு (1 % = 1 சென்டிமார்கன்)",
  "idea":"ஒரே குரோமோசோமில் உள்ள மரபணுக்கள் பிணைந்துள்ளன: தனித்தனியே பிரியாமல் சேர்ந்தே இருக்கின்றன. குன்றல் பகுப்பில் ஒத்த குரோமோசோம்களிடையே குறுக்கே கலத்தல் அவற்றைப் பிரித்து மறுசேர்க்கைச் சந்ததியைத் தரலாம். இரண்டு மரபணுக்கள் எவ்வளவு தொலைவில் உள்ளனவோ அவ்வளவு அடிக்கடி அவற்றிடையே கலத்தல் நிகழும்; எனவே மறுசேர்க்கை அதிர்வெண் மரபணு வரைபடத்தில் தொலைவை அளக்கிறது.",
  "p.d":"மரபணுக்களிடையே வரைபடத் தொலைவு","p.n":"எண்ணிய சந்ததிகள்",
  "ex.fly":"🪰 பழ ஈக்கள்: கண் நிறம், இறக்கைகள்","ex.maize":"🌽 மக்காச்சோள மணிகள்: நிறம், வடிவம்","ex.pea":"🌸 இனிப்புப் பட்டாணி: மலர் நிறம், மகரந்தம்","ex.map":"🧬 ஆய்வகத்தில் மரபணு வரைபடம்",
  "fly.g":"Pr Vg","maize.g":"C Sh","pea.g":"P L","map.g":"A B",
  "fly.p1":"சிவப்புக் கண், இயல்பு இறக்கை","fly.p2":"ஊதாக் கண், குறை இறக்கை","fly.r1":"சிவப்புக் கண், குறை இறக்கை","fly.r2":"ஊதாக் கண், இயல்பு இறக்கை",
  "fly.sp1":"சிவப்பு, நீளம்","fly.sp2":"ஊதா, குட்டை","fly.sr1":"சிவப்பு, குட்டை","fly.sr2":"ஊதா, நீளம்",
  "maize.p1":"நிறமுள்ள, நிறைந்த மணிகள்","maize.p2":"நிறமற்ற, சுருங்கிய","maize.r1":"நிறமுள்ள, சுருங்கிய","maize.r2":"நிறமற்ற, நிறைந்த",
  "maize.sp1":"நிறம், நிறைவு","maize.sp2":"வெளிர், சுருக்கம்","maize.sr1":"நிறம், சுருக்கம்","maize.sr2":"வெளிர், நிறைவு",
  "pea.p1":"ஊதா மலர், நீள மகரந்தம்","pea.p2":"சிவப்பு மலர், உருண்டை மகரந்தம்","pea.r1":"ஊதா மலர், உருண்டை மகரந்தம்","pea.r2":"சிவப்பு மலர், நீள மகரந்தம்",
  "pea.sp1":"ஊதா, நீளம்","pea.sp2":"சிவப்பு, உருண்டை","pea.sr1":"ஊதா, உருண்டை","pea.sr2":"சிவப்பு, நீளம்",
  "map.p1":"AB (பெற்றோர் வகை)","map.p2":"ab (பெற்றோர் வகை)","map.r1":"Ab (மறுசேர்க்கை)","map.r2":"aB (மறுசேர்க்கை)",
  "map.sp1":"AB","map.sp2":"ab","map.sr1":"Ab","map.sr2":"aB",
  "v.rf":"மறுசேர்க்கை அதிர்வெண்","v.free":"பிணைப்பு இல்லையெனில்","v.each":"ஒவ்வொன்றும்",
  "t1":"மரபணுக்கள் {d} cM தொலைவில் உள்ளன; எனவே சுமார் {d} % சந்ததி மறுசேர்க்கை வகை: {n} இல் {rec}; மீதி {par} பெற்றோரைப் போல் உள்ளன.",
  "t2":"குறுக்கே கலத்தல் குரோமோசோமில் தற்செயலான புள்ளிகளில் நிகழ்கிறது. மரபணுக்களுக்கு இடையிலான {d} cM பகுதியில் நிகழ்பவை மட்டுமே அவற்றை மாற்றுகின்றன; எனவே அருகிலுள்ள மரபணுக்கள் அரிதாகவே பிரிகின்றன.",
  "t2.tight":"மரபணுக்கள் மிக அருகில் இருப்பதால் கலத்தல் அவற்றை ஏறக்குறைய பிரிப்பதே இல்லை: அவை ஒரே அலகாக நடந்துகொள்கின்றன (முழுப் பிணைப்பு).",
  "t2.far":"சுமார் 50 cM இல் மரபணுக்கள் வெவ்வேறு குரோமோசோம் மரபணுக்களைப் போலவே மறுசேர்க்கை அடைகின்றன: ஒவ்வொரு வகையும் 25 %, பிணைப்பே இல்லாதது போல.",
  "t3.fly":"தாமஸ் ஹன்ட் மார்கனின் குழு நூறு ஆண்டுகளுக்கு முன் பழ ஈக்களில் பிணைப்பைக் கண்டது; இரண்டு வாரத்தில் இனப்பெருக்கம், தெளிவான பண்புகள் காரணமாக மாணவர்கள் இன்றும் ஈக்களைப் பயன்படுத்துகின்றனர்.",
  "t3.maize":"மக்காச்சோளத்தில் மணி நிறமும் மணி வடிவமும் ஒரே குரோமோசோமில் மிக அருகில் உள்ள மரபணுக்கள்; எனவே கதிரில் மறுசேர்க்கை மணிகள் அரிது.",
  "t3.pea":"பேட்சனும் பன்னெட்டும் இனிப்புப் பட்டாணியில் மலர் நிறமும் மகரந்த வடிவமும் எதிர்பார்த்த 9 : 3 : 3 : 1 தரவில்லை என்று கண்டனர்: பிணைப்பை முதலில் கண்டவர்களில் அவர்களும் உண்டு.",
  "t3.map":"மறுசேர்க்கை அதிர்வெண்களைக் கூட்டி மரபணுக்கள் குரோமோசோம் வரைபடத்தில் வரிசைப்படுத்தப்படுகின்றன; இது பயிர்ப் பண்புகள், மரபு நிலைகளுக்கான மரபணுக்களைக் கண்டறிய உதவியது.",
  "t4":"கேளுங்கள்: இரண்டு மரபணுக்களிடையே மறுசேர்க்கை அதிர்வெண் ஏன் சுமார் 50 % ஐத் தாண்டாது? மரபணு வரைபடத்தில் ஏன் 1 % மறுசேர்க்கை = 1 வரைபட அலகு?",
  "c.set.fly":"பள்ளி ஆய்வகம்: பழ ஈக்கள்","c.set.maize":"வயல்: மக்காச்சோளக் கதிர்கள்","c.set.pea":"தோட்டம்: இனிப்புப் பட்டாணி","c.set.map":"ஆய்வகம்: மரபணு வரைபடம்",
  "c.rec":"இடையில் கலத்தல்: மறுசேர்க்கை","c.par":"வெளியே கலத்தல்: பெற்றோர் வகை","c.chance":"மறுசேர்க்கை வாய்ப்பு: {d} %",
  "c.off":"சோதனைக் கலப்பின் {n} சந்ததிகள்","c.free":"பிணைப்பு இல்லையெனில் தலா 25 %","c.parl":"பெற்றோர் வகை","c.recl":"மறுசேர்க்கை",
  "c.rf":"அதிர்வெண் = {r} ÷ {n} = {d} %","c.cm":"வரைபடத் தொலைவு = {d} cM",
  "q1":"பலகையில்: ஒரு சோதனைக் கலப்பு {n} சந்ததிகளைத் தந்தது: {a} {p1}, {b} {p2}, {c} {r1}, {e} {r2}. மரபணுக்களிடையே வரைபடத் தொலைவு என்ன?",
  "s1a":"மறுசேர்க்கைகள் = {c} + {e} = {rec}",
  "a1":"{d} cM",
  "q2":"மரபணு B, A க்கும் C க்கும் இடையில் உள்ளது. A–B = {x} cM, B–C = {y} cM. A யும் C யும் எவ்வளவு தொலைவில் (இரட்டைக் கலத்தலைத் தவிர்த்து)?",
  "s2a":"குரோமோசோம் வழியே தொலைவுகள் கூடுகின்றன",
  "a2":"{z} cM",
  "q3":"இரண்டு மரபணுக்கள் {d} cM தொலைவில் உள்ளன. {n} சந்ததிகள் கொண்ட சோதனைக் கலப்பில் எத்தனை மறுசேர்க்கைகள், ஒவ்வொரு வகையும் எத்தனை எதிர்பார்க்கலாம்?",
  "s3b":"இரண்டு மறுசேர்க்கை வகைகளும் சமமாகப் பகிர்கின்றன: {r} ÷ 2 = {h}",
  "a3":"{r} மறுசேர்க்கைகள்; ஒவ்வொரு வகையும் {h}",
  "q4":"மறுசேர்க்கை அதிர்வெண்கள்: A–B = {ab} %, B–C = {bc} %, A–C = {ac} %. நடுவில் எந்த மரபணு, மரபணு வரிசை என்ன?",
  "s4a":"மிகப்பெரிய தொலைவு இரு வெளி மரபணுக்களிடையே; இரண்டு சிறிய தொலைவுகளின் கூட்டுத்தொகை அதற்குச் சமம்",
  "s4b":"எனவே நடு மரபணு {m}",
  "a4":"வரிசை {o}"
 },
 kn:{
   "sw.ex.fly":"ಒಂದು ಪ್ರಯೋಗಾಲಯ ಹಣ್ಣಿನ ನೊಣಗಳನ್ನು ಸಂಕರಿಸಿ {n} ಮರಿ ನೊಣಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.ex.maize":"ಮೆಕ್ಕೆಜೋಳದ ಪರೀಕ್ಷಾ ಸಂಕರಣ ಎಣಿಸಲು {n} ಕಾಳುಗಳನ್ನು ಕೊಡುತ್ತದೆ.","sw.ex.pea":"ಸಿಹಿ ಬಟಾಣಿಯ ಪರೀಕ್ಷಾ ಸಂಕರಣ ಎಣಿಸಲು {n} ಗಿಡಗಳನ್ನು ಕೊಡುತ್ತದೆ.","sw.ex.map":"ಒಂದು ಪ್ರಯೋಗಾಲಯ {n} ಸಂತತಿಗಳನ್ನು ಬಳಸಿ ಎರಡು ಜೀನ್‌ಗಳ ನಕ್ಷೆ ಮಾಡುತ್ತದೆ.","sw.genes":"ಎರಡು ಜೀನ್‌ಗಳು ({g}) ಒಂದೇ ವರ್ಣತಂತುವಿನ ಮೇಲೆ, {d} cM (ನಕ್ಷೆ ಏಕಮಾನ) ದೂರದಲ್ಲಿವೆ.","sw.idea":"ಒಂದೇ ವರ್ಣತಂತುವಿನ ಮೇಲಿನ ಜೀನ್‌ಗಳು <b>ಸಹಲಗ್ನ</b>: ಅವು ಸಾಮಾನ್ಯವಾಗಿ ಒಟ್ಟಿಗೆ ಸಾಗುತ್ತವೆ. ಆದರೆ ಜೋಡಿ ವರ್ಣತಂತುಗಳು ತುಂಡುಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡಿಕೊಳ್ಳಬಹುದು (<b>ಅಡ್ಡ ಹಾಯುವಿಕೆ</b>). ಎರಡು ಜೀನ್‌ಗಳು ಎಷ್ಟು ದೂರವೋ, ಅವುಗಳ ನಡುವೆ ಅದಲುಬದಲು ಅಷ್ಟು ಹೆಚ್ಚು ಬಾರಿ ಆಗುತ್ತದೆ.","sw.zero":"0 cM ನಲ್ಲಿ ಜೀನ್‌ಗಳು ಎಂದಿಗೂ ಬೇರ್ಪಡುವುದಿಲ್ಲ: <b>0</b> ಪುನರ್ಸಂಯೋಜಿತಗಳು, ಆದ್ದರಿಂದ ಎಲ್ಲಾ ಸಂತತಿಗಳು ಪೋಷಕರಂತೆಯೇ ಕಾಣುತ್ತವೆ.","sw.rec":"{d} cM ಎಂದರೆ {d} % ಸಂತತಿಗಳು <b>ಪುನರ್ಸಂಯೋಜಿತ</b> (ಹೊಸ ಮಿಶ್ರಣಗಳು): {n} × {d} % {eq} <b>{rec}</b>. ಉಳಿದ {par} <b>ಪೋಷಕ ಬಗೆ</b>.","sw.kinds":"ಪೋಷಕ ಬಗೆ: {p1} ({t1}) ಮತ್ತು {p2} ({t2}). ಪುನರ್ಸಂಯೋಜಿತ: {r1} ({u1}) ಮತ್ತು {r2} ({u2}).","sw.free50":"50 cM ನಲ್ಲಿ ಜೀನ್‌ಗಳು ಸಹಲಗ್ನವೇ ಅಲ್ಲದಂತೆ ವರ್ತಿಸುತ್ತವೆ: ಪ್ರತಿ ಬಗೆ ಸುಮಾರು {q} (25 %).","sw.free":"ಜೀನ್‌ಗಳು ಸಹಲಗ್ನವಲ್ಲದಿದ್ದರೆ, ಪ್ರತಿ ಬಗೆ ಸುಮಾರು {q} (25 %) ಇರುತ್ತಿತ್ತು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ನಕ್ಷೆ ದೂರದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚಿನ್ನದ ಪುನರ್ಸಂಯೋಜಿತ ಕಂಬಿಗಳು ಬೆಳೆಯುವುದನ್ನು ಮತ್ತು ಹಸಿರು ಪೋಷಕ ಕಂಬಿಗಳು ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಹಲಗ್ನತೆ ಮತ್ತು ಪುನರ್ಸಂಯೋಜನೆ (ನಕ್ಷೆ ದೂರ)",
  "fsub":"ಒಂದೇ ವರ್ಣತಂತುವಿನ ಮೇಲೆ ಹತ್ತಿರವಿರುವ ವಂಶವಾಹಿಗಳು ಒಟ್ಟಿಗೆ ಅನುವಂಶೀಯವಾಗುತ್ತವೆ; ಪರೀಕ್ಷಾ ಸಂಕರಣದಲ್ಲಿ ಪುನರ್ಸಂಯೋಜಿತ ಸಂತತಿಯ ಶೇಕಡವೇ ನಕ್ಷೆ ದೂರ (1 % = 1 ಸೆಂಟಿಮಾರ್ಗನ್)",
  "idea":"ಒಂದೇ ವರ್ಣತಂತುವಿನ ವಂಶವಾಹಿಗಳು ಸಹಲಗ್ನವಾಗಿವೆ: ಸ್ವತಂತ್ರವಾಗಿ ಬೇರ್ಪಡದೆ ಒಟ್ಟಿಗೆ ಇರುತ್ತವೆ. ಊನ ವಿಭಜನೆಯಲ್ಲಿ ಸಮರೂಪ ವರ್ಣತಂತುಗಳ ನಡುವೆ ಅಡ್ಡ ಹಾಯುವಿಕೆ ಅವನ್ನು ಬೇರ್ಪಡಿಸಿ ಪುನರ್ಸಂಯೋಜಿತ ಸಂತತಿ ಕೊಡಬಹುದು. ಎರಡು ವಂಶವಾಹಿಗಳು ಎಷ್ಟು ದೂರವೋ ಅಷ್ಟು ಆಗಾಗ ಅವುಗಳ ನಡುವೆ ಅಡ್ಡ ಹಾಯುವಿಕೆ ಆಗುತ್ತದೆ; ಹಾಗಾಗಿ ಪುನರ್ಸಂಯೋಜನೆ ಆವರ್ತನ ವಂಶವಾಹಿ ನಕ್ಷೆಯಲ್ಲಿ ದೂರವನ್ನು ಅಳೆಯುತ್ತದೆ.",
  "p.d":"ವಂಶವಾಹಿಗಳ ನಡುವಿನ ನಕ್ಷೆ ದೂರ","p.n":"ಎಣಿಸಿದ ಸಂತತಿ",
  "ex.fly":"🪰 ಹಣ್ಣಿನ ನೊಣಗಳು: ಕಣ್ಣಿನ ಬಣ್ಣ, ರೆಕ್ಕೆ","ex.maize":"🌽 ಮೆಕ್ಕೆಜೋಳದ ಕಾಳುಗಳು: ಬಣ್ಣ, ಆಕಾರ","ex.pea":"🌸 ಸಿಹಿ ಬಟಾಣಿ: ಹೂವಿನ ಬಣ್ಣ, ಪರಾಗ","ex.map":"🧬 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ವಂಶವಾಹಿ ನಕ್ಷೆ",
  "fly.g":"Pr Vg","maize.g":"C Sh","pea.g":"P L","map.g":"A B",
  "fly.p1":"ಕೆಂಪು ಕಣ್ಣು, ಸಾಮಾನ್ಯ ರೆಕ್ಕೆ","fly.p2":"ನೇರಳೆ ಕಣ್ಣು, ಅವಶೇಷ ರೆಕ್ಕೆ","fly.r1":"ಕೆಂಪು ಕಣ್ಣು, ಅವಶೇಷ ರೆಕ್ಕೆ","fly.r2":"ನೇರಳೆ ಕಣ್ಣು, ಸಾಮಾನ್ಯ ರೆಕ್ಕೆ",
  "fly.sp1":"ಕೆಂಪು, ಉದ್ದ","fly.sp2":"ನೇರಳೆ, ಗಿಡ್ಡ","fly.sr1":"ಕೆಂಪು, ಗಿಡ್ಡ","fly.sr2":"ನೇರಳೆ, ಉದ್ದ",
  "maize.p1":"ಬಣ್ಣದ, ತುಂಬಿದ ಕಾಳು","maize.p2":"ಬಣ್ಣರಹಿತ, ಸುಕ್ಕಾದ","maize.r1":"ಬಣ್ಣದ, ಸುಕ್ಕಾದ","maize.r2":"ಬಣ್ಣರಹಿತ, ತುಂಬಿದ",
  "maize.sp1":"ಬಣ್ಣ, ತುಂಬು","maize.sp2":"ಮಸುಕು, ಸುಕ್ಕು","maize.sr1":"ಬಣ್ಣ, ಸುಕ್ಕು","maize.sr2":"ಮಸುಕು, ತುಂಬು",
  "pea.p1":"ನೇರಳೆ ಹೂ, ಉದ್ದ ಪರಾಗ","pea.p2":"ಕೆಂಪು ಹೂ, ದುಂಡು ಪರಾಗ","pea.r1":"ನೇರಳೆ ಹೂ, ದುಂಡು ಪರಾಗ","pea.r2":"ಕೆಂಪು ಹೂ, ಉದ್ದ ಪರಾಗ",
  "pea.sp1":"ನೇರಳೆ, ಉದ್ದ","pea.sp2":"ಕೆಂಪು, ದುಂಡು","pea.sr1":"ನೇರಳೆ, ದುಂಡು","pea.sr2":"ಕೆಂಪು, ಉದ್ದ",
  "map.p1":"AB (ಪೋಷಕ ಬಗೆ)","map.p2":"ab (ಪೋಷಕ ಬಗೆ)","map.r1":"Ab (ಪುನರ್ಸಂಯೋಜಿತ)","map.r2":"aB (ಪುನರ್ಸಂಯೋಜಿತ)",
  "map.sp1":"AB","map.sp2":"ab","map.sr1":"Ab","map.sr2":"aB",
  "v.rf":"ಪುನರ್ಸಂಯೋಜನೆ ಆವರ್ತನ","v.free":"ಸಹಲಗ್ನವಲ್ಲದಿದ್ದರೆ","v.each":"ಪ್ರತಿಯೊಂದು",
  "t1":"ವಂಶವಾಹಿಗಳು {d} cM ದೂರದಲ್ಲಿವೆ, ಹಾಗಾಗಿ ಸುಮಾರು {d} % ಸಂತತಿ ಪುನರ್ಸಂಯೋಜಿತ: {n} ರಲ್ಲಿ {rec}; ಉಳಿದ {par} ಪೋಷಕರಂತೆ ಕಾಣುತ್ತವೆ.",
  "t2":"ಅಡ್ಡ ಹಾಯುವಿಕೆ ವರ್ಣತಂತುವಿನ ಯಾದೃಚ್ಛಿಕ ಬಿಂದುಗಳಲ್ಲಿ ಆಗುತ್ತದೆ. ವಂಶವಾಹಿಗಳ ನಡುವಿನ {d} cM ಭಾಗದಲ್ಲಿ ಆಗುವವು ಮಾತ್ರ ಅವನ್ನು ಬದಲಿಸುತ್ತವೆ; ಹಾಗಾಗಿ ಹತ್ತಿರದ ವಂಶವಾಹಿಗಳು ವಿರಳವಾಗಿ ಬೇರ್ಪಡುತ್ತವೆ.",
  "t2.tight":"ವಂಶವಾಹಿಗಳು ಎಷ್ಟು ಹತ್ತಿರವಿವೆ ಎಂದರೆ ಅಡ್ಡ ಹಾಯುವಿಕೆ ಅವನ್ನು ಬಹುತೇಕ ಬೇರ್ಪಡಿಸುವುದೇ ಇಲ್ಲ: ಅವು ಒಂದೇ ಘಟಕದಂತೆ ವರ್ತಿಸುತ್ತವೆ (ಪೂರ್ಣ ಸಹಲಗ್ನತೆ).",
  "t2.far":"ಸುಮಾರು 50 cM ನಲ್ಲಿ ವಂಶವಾಹಿಗಳು ಬೇರೆ ವರ್ಣತಂತುಗಳ ವಂಶವಾಹಿಗಳಷ್ಟೇ ಪುನರ್ಸಂಯೋಜಿಸುತ್ತವೆ: ಪ್ರತಿ ಬಗೆ 25 %, ಸಹಲಗ್ನತೆಯೇ ಇಲ್ಲದಂತೆ.",
  "t3.fly":"ಥಾಮಸ್ ಹಂಟ್ ಮಾರ್ಗನ್ ತಂಡ ನೂರು ವರ್ಷಗಳ ಹಿಂದೆ ಹಣ್ಣಿನ ನೊಣಗಳಲ್ಲಿ ಸಹಲಗ್ನತೆ ಕಂಡಿತು; ಎರಡು ವಾರದಲ್ಲಿ ಸಂತಾನೋತ್ಪತ್ತಿ, ಸ್ಪಷ್ಟ ಲಕ್ಷಣಗಳಿಂದ ವಿದ್ಯಾರ್ಥಿಗಳು ಇಂದಿಗೂ ನೊಣಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.",
  "t3.maize":"ಮೆಕ್ಕೆಜೋಳದಲ್ಲಿ ಕಾಳಿನ ಬಣ್ಣ ಮತ್ತು ಆಕಾರದ ವಂಶವಾಹಿಗಳು ಒಂದೇ ವರ್ಣತಂತುವಿನಲ್ಲಿ ತುಂಬಾ ಹತ್ತಿರವಿವೆ; ಹಾಗಾಗಿ ತೆನೆಯಲ್ಲಿ ಪುನರ್ಸಂಯೋಜಿತ ಕಾಳುಗಳು ವಿರಳ.",
  "t3.pea":"ಬೇಟ್ಸನ್ ಮತ್ತು ಪನೆಟ್ ಸಿಹಿ ಬಟಾಣಿಯಲ್ಲಿ ಹೂವಿನ ಬಣ್ಣ ಮತ್ತು ಪರಾಗದ ಆಕಾರ ನಿರೀಕ್ಷಿತ 9 : 3 : 3 : 1 ಕೊಡಲಿಲ್ಲ ಎಂದು ಗಮನಿಸಿದರು: ಸಹಲಗ್ನತೆ ಮೊದಲು ಕಂಡವರಲ್ಲಿ ಅವರೂ ಇದ್ದಾರೆ.",
  "t3.map":"ಪುನರ್ಸಂಯೋಜನೆ ಆವರ್ತನಗಳನ್ನು ಕೂಡಿಸಿ ವಂಶವಾಹಿಗಳನ್ನು ವರ್ಣತಂತು ನಕ್ಷೆಯಲ್ಲಿ ಕ್ರಮವಾಗಿ ಇಡುತ್ತಾರೆ; ಇದರಿಂದ ಬೆಳೆ ಲಕ್ಷಣಗಳ ಮತ್ತು ಅನುವಂಶೀಯ ಸ್ಥಿತಿಗಳ ವಂಶವಾಹಿಗಳನ್ನು ಗುರುತಿಸಲು ನೆರವಾಯಿತು.",
  "t4":"ಕೇಳಿ: ಎರಡು ವಂಶವಾಹಿಗಳ ನಡುವೆ ಪುನರ್ಸಂಯೋಜನೆ ಆವರ್ತನ ಸುಮಾರು 50 % ಮೀರುವುದಿಲ್ಲ ಏಕೆ? ವಂಶವಾಹಿ ನಕ್ಷೆಯಲ್ಲಿ 1 % ಪುನರ್ಸಂಯೋಜನೆ = 1 ನಕ್ಷೆ ಘಟಕ ಏಕೆ?",
  "c.set.fly":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ: ಹಣ್ಣಿನ ನೊಣ","c.set.maize":"ಹೊಲ: ಮೆಕ್ಕೆಜೋಳದ ತೆನೆ","c.set.pea":"ತೋಟ: ಸಿಹಿ ಬಟಾಣಿ","c.set.map":"ಸಂಶೋಧನಾ ಪ್ರಯೋಗಾಲಯ: ನಕ್ಷೆ",
  "c.rec":"ನಡುವೆ ಅಡ್ಡ ಹಾಯುವಿಕೆ: ಪುನರ್ಸಂಯೋಜಿತ","c.par":"ಹೊರಗೆ ಅಡ್ಡ ಹಾಯುವಿಕೆ: ಪೋಷಕ ಬಗೆ","c.chance":"ಪುನರ್ಸಂಯೋಜಿತ ಸಾಧ್ಯತೆ: {d} %",
  "c.off":"ಪರೀಕ್ಷಾ ಸಂಕರಣದ {n} ಸಂತತಿ","c.free":"ಸಹಲಗ್ನವಲ್ಲದಿದ್ದರೆ ತಲಾ 25 %","c.parl":"ಪೋಷಕ ಬಗೆ","c.recl":"ಪುನರ್ಸಂಯೋಜಿತ",
  "c.rf":"ಆವರ್ತನ = {r} ÷ {n} = {d} %","c.cm":"ನಕ್ಷೆ ದೂರ = {d} cM",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಪರೀಕ್ಷಾ ಸಂಕರಣ {n} ಸಂತತಿ ಕೊಟ್ಟಿತು: {a} {p1}, {b} {p2}, {c} {r1}, {e} {r2}. ವಂಶವಾಹಿಗಳ ನಡುವಿನ ನಕ್ಷೆ ದೂರ ಎಷ್ಟು?",
  "s1a":"ಪುನರ್ಸಂಯೋಜಿತ = {c} + {e} = {rec}",
  "a1":"{d} cM",
  "q2":"ವಂಶವಾಹಿ B, A ಮತ್ತು C ನಡುವೆ ಇದೆ. A–B = {x} cM, B–C = {y} cM. A ಮತ್ತು C ಎಷ್ಟು ದೂರ (ಎರಡು ಅಡ್ಡ ಹಾಯುವಿಕೆ ಬಿಟ್ಟು)?",
  "s2a":"ವರ್ಣತಂತುವಿನ ಉದ್ದಕ್ಕೂ ದೂರಗಳು ಕೂಡುತ್ತವೆ",
  "a2":"{z} cM",
  "q3":"ಎರಡು ವಂಶವಾಹಿಗಳು {d} cM ದೂರದಲ್ಲಿವೆ. {n} ಸಂತತಿಯ ಪರೀಕ್ಷಾ ಸಂಕರಣದಲ್ಲಿ ಎಷ್ಟು ಪುನರ್ಸಂಯೋಜಿತ, ಪ್ರತಿ ಬಗೆ ಎಷ್ಟು ನಿರೀಕ್ಷಿಸಬಹುದು?",
  "s3b":"ಎರಡು ಪುನರ್ಸಂಯೋಜಿತ ಬಗೆಗಳು ಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ: {r} ÷ 2 = {h}",
  "a3":"{r} ಪುನರ್ಸಂಯೋಜಿತ; ಪ್ರತಿ ಬಗೆ {h}",
  "q4":"ಪುನರ್ಸಂಯೋಜನೆ ಆವರ್ತನಗಳು: A–B = {ab} %, B–C = {bc} %, A–C = {ac} %. ಮಧ್ಯದಲ್ಲಿ ಯಾವ ವಂಶವಾಹಿ, ಕ್ರಮ ಯಾವುದು?",
  "s4a":"ಅತಿ ದೊಡ್ಡ ದೂರ ಎರಡು ಹೊರಗಿನ ವಂಶವಾಹಿಗಳ ನಡುವೆ; ಎರಡು ಸಣ್ಣ ದೂರಗಳ ಮೊತ್ತ ಅದಕ್ಕೆ ಸಮ",
  "s4b":"ಹಾಗಾಗಿ ಮಧ್ಯದ ವಂಶವಾಹಿ {m}",
  "a4":"ಕ್ರಮ {o}"
 }
},
kw:{
  en:{law:["linkage","linked gene","recombination","map distance","map unit","centimorgan","gene map","chromosome map","test cross"],
    ex:{fly:["fruit fly","drosophila","vestigial","eye colour","eye color"],maize:["maize kernel","kernel","shrunken","cob"],pea:["sweet pea","pollen shape","long pollen"],map:["gene mapping","mapping","chromosome map","gene map"]},
    param:{d:["distance"],n:["offspring"]},
    lk:["linkage","linked gene","recombination","map distance","map unit","centimorgan","gene map","chromosome map","gene mapping"],
    cmw:["cm ","map unit","centimorgan"],off:["offspring","progeny","flies","plants","kernels","descendientes"]},
  es:{law:["ligamiento","genes ligados","recombinación","recombinante","distancia en el mapa","unidad de mapa","centimorgan","mapa genético","cruce de prueba"],
    ex:{fly:["mosca de la fruta","drosophila","vestigial","color de ojos"],maize:["granos de maíz","mazorca","arrugad"],pea:["guisante de olor","polen"],map:["cartografía","mapa genético","mapa del cromosoma"]},
    param:{d:["distancia"],n:["descendientes"]},
    lk:["ligamiento","genes ligados","recombinación","distancia en el mapa","unidad de mapa","centimorgan","mapa genético","cartografía genética"],
    cmw:["cm ","unidad de mapa","centimorgan"],off:["descendientes","progenie","moscas","plantas"]},
  hi:{law:["सहलग्नता","सहलग्न जीन","पुनर्योजन","पुनर्योजी","मानचित्र दूरी","मानचित्र इकाई","सेंटीमॉर्गन","जीन मानचित्र","परीक्षार्थ संकरण"],
    ex:{fly:["फल मक्खी","ड्रोसोफिला","अवशेषी पंख"],maize:["मक्का के दाने","भुट्टे","सिकुड़े"],pea:["मीठी मटर","पराग"],map:["जीन मानचित्रण","मानचित्रण","गुणसूत्र मानचित्र"]},
    param:{d:["दूरी"],n:["संतति","संतान"]},
    lk:["सहलग्नता","सहलग्न","पुनर्योजन","मानचित्र दूरी","मानचित्र इकाई","सेंटीमॉर्गन","जीन मानचित्र"],
    cmw:["cm ","सेंटीमॉर्गन","मानचित्र इकाई"],off:["संतति","संतान","मक्खियाँ","पौधे"]},
  te:{law:["సహలగ్నత","సహలగ్న జన్యు","పునఃసంయోజన","పటం దూరం","సెంటీమోర్గాన్","జన్యు పటం","పరీక్షా సంకరణ"],
    ex:{fly:["పండు ఈగ","డ్రోసోఫిలా","అవశేష రెక్క"],maize:["మొక్కజొన్న గింజ","కంకి"],pea:["తీపి బఠానీ","పుప్పొడి"],map:["జన్యు పటం","పటం తయారీ"]},
    param:{d:["దూరం"],n:["సంతతి"]},
    lk:["సహలగ్నత","సహలగ్న","పునఃసంయోజన","పటం దూరం","సెంటీమోర్గాన్","జన్యు పటం"],
    cmw:["cm ","సెంటీమోర్గాన్"],off:["సంతతి","ఈగలు","మొక్కలు"]},
  ta:{law:["மரபணுப் பிணைப்பு","பிணைந்த மரபணு","வரைபடத் தொலைவு","சென்டிமார்கன்","மரபணு வரைபடம்","சோதனைக் கலப்பு"],
    ex:{fly:["பழ ஈ","டுரோசோஃபிலா","குறை இறக்கை"],maize:["மக்காச்சோள மணி","கதிர்"],pea:["இனிப்புப் பட்டாணி","மகரந்த வடிவ"],map:["மரபணு வரைபடம்","வரைபடமாக்கல்"]},
    param:{d:["தொலைவு"],n:["சந்ததி"]},
    lk:["மரபணுப் பிணைப்பு","பிணைந்த மரபணு","வரைபடத் தொலைவு","சென்டிமார்கன்","மரபணு வரைபட"],
    cmw:["cm ","சென்டிமார்கன்"],off:["சந்ததி","ஈக்கள்","செடிகள்"]},
  kn:{law:["ಸಹಲಗ್ನತೆ","ಸಹಲಗ್ನ ವಂಶವಾಹಿ","ಪುನರ್ಸಂಯೋಜನೆ","ಪುನರ್ಸಂಯೋಜಿತ","ನಕ್ಷೆ ದೂರ","ಸೆಂಟಿಮಾರ್ಗನ್","ವಂಶವಾಹಿ ನಕ್ಷೆ","ಪರೀಕ್ಷಾ ಸಂಕರಣ"],
    ex:{fly:["ಹಣ್ಣಿನ ನೊಣ","ಡ್ರೊಸೊಫಿಲಾ","ಅವಶೇಷ ರೆಕ್ಕೆ"],maize:["ಮೆಕ್ಕೆಜೋಳದ ಕಾಳು","ತೆನೆ"],pea:["ಸಿಹಿ ಬಟಾಣಿ","ಪರಾಗ"],map:["ವಂಶವಾಹಿ ನಕ್ಷೆ","ನಕ್ಷೀಕರಣ"]},
    param:{d:["ದೂರ"],n:["ಸಂತತಿ"]},
    lk:["ಸಹಲಗ್ನತೆ","ಸಹಲಗ್ನ","ಪುನರ್ಸಂಯೋಜನೆ","ನಕ್ಷೆ ದೂರ","ಸೆಂಟಿಮಾರ್ಗನ್","ವಂಶವಾಹಿ ನಕ್ಷೆ"],
    cmw:["cm ","ಸೆಂಟಿಮಾರ್ಗನ್"],off:["ಸಂತತಿ","ನೊಣಗಳು","ಸಸ್ಯಗಳು"]}
}
});
})(window.TB);
