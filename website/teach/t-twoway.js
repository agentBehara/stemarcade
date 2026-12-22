// Two-Way Tables & Relative Frequency — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='twoway', tx=TB.tr(ID);
const V=['#','→%','↓%','Σ%'];   // counts, row percents, column percents, percents of the total
const vi=v=>Math.max(0,V.indexOf(v));
const pc=v=>isFinite(v)?fmt(v*100,1)+' %':'—';
TB.topic({
id:ID, subj:'math', ord:10.6, short:"P(B | A) = n(A∩B) ÷ n(A)",
hint:[],
route:[{re:'two[- ]way (frequency )?table|contingency table|relative frequenc|joint frequenc|marginal frequenc|conditional (relative )?frequenc|tabla de doble entrada|frecuencia relativa|सापेक्ष बारंबारता|द्वि-मार्गी|ద్విమార్గ|సాపేక్ష పౌనఃపున్య|இருவழி அட்டவணை|சார்பு நிகழ்வெண்|ದ್ವಿಮುಖ ಕೋಷ್ಟಕ|ಸಾಪೇಕ್ಷ ಆವರ್ತನ',s:16}],
formula:'P(B | A) = n(A∩B) ÷ n(A)',
params:{ v:{l:'p.v',choice:V}, a:{l:'p.a',u:'',min:0,max:300,step:1}, b:{l:'p.b',u:'',min:0,max:300,step:1}, c:{l:'p.c',u:'',min:0,max:300,step:1}, d:{l:'p.d',u:'',min:0,max:300,step:1} },
examples:[
  {id:'sport',set:{v:V[1],a:42,b:18,c:24,d:36},col1:'#43a047',col2:'#90a4ae'},
  {id:'flu',set:{v:V[1],a:6,b:144,c:30,d:120},col1:'#e53935',col2:'#64b5f6'},
  {id:'pets',set:{v:V[0],a:36,b:24,c:42,d:28},col1:'#ff9800',col2:'#9575cd'},
  {id:'travel',set:{v:V[2],a:54,b:6,c:16,d:44},col1:'#26a69a',col2:'#ffb300'}
],
calc(p){ const a=Math.round(+p.a||0), b=Math.round(+p.b||0), c=Math.round(+p.c||0), d=Math.round(+p.d||0);
  const R1=a+b, R2=c+d, C1=a+c, C2=b+d, N=R1+R2, q=(x,y)=>y>0?x/y:NaN;
  const p1=q(a,R1), p2=q(c,R2), pc1=q(C1,N), diff=isFinite(p1)&&isFinite(p2)?p1-p2:NaN;
  return {a,b,c,d,R1,R2,C1,C2,N,p1,p2,pc1,diff,assoc:isFinite(diff)&&Math.abs(diff)>=0.1,view:vi(p.v),q}; },
cell(r,x,row,col){ const v=r.view; if(v===0) return String(x); if(v===1) return pc(r.q(x,row)); if(v===2) return pc(r.q(x,col)); return pc(r.q(x,r.N)); },
vals(p,r,ex){ const L=k=>exT(this,ex,k);
  return [[tx('v.n'),String(r.N)],[tx('v.joint',{r:L('r1'),c:L('c1')}),r.a+' ÷ '+r.N+' = '+pc(r.q(r.a,r.N))],[tx('v.marg',{r:L('r1')}),r.R1+' ÷ '+r.N+' = '+pc(r.q(r.R1,r.N))],
    [tx('v.cond',{c:L('c1'),r:L('r1')}),pc(r.p1)],[tx('v.cond',{c:L('c1'),r:L('r2')}),pc(r.p2)],[tx('v.all',{c:L('c1')}),pc(r.pc1)],[tx('v.assoc'),tx(r.N===0?'none':r.assoc?'yes':'no')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const Q=v=>Math.abs(v*100-+fmt(v*100,1).replace(/,/g,''))<1e-9?'=':'≈', out=[], L=k=>exT(this,ex,k), P=v=>isFinite(v)?fmt(v*100,1)+'%':'—', r1=L('r1'), r2=L('r2'), c1=L('c1'), c2=L('c2'), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('intro.'+(['sport','flu','pets','travel'].includes(ex.id)?ex.id:'other'),{N:r.N,r1,r2,c1,c2}));
  if(r.N===0){ out.push(S('empty')); return out; }
  out.push(S('idea'));
  out.push(isFinite(r.p1)?S('row1',{r1,a:r.a,R:r.R1,c1,e:Q(r.p1),p:P(r.p1)}):S('rowNone',{r:r1}));
  out.push(isFinite(r.p2)?S('row2',{r2,c:r.c,R:r.R2,c1,e:Q(r.p2),p:P(r.p2)}):S('rowNone',{r:r2}));
  out.push(!isFinite(r.diff)?S('cmpNone'):r.assoc?S('linked',{d:fmt(Math.abs(r.diff)*100,1)}):S('notLinked',{c1}));
  out.push(S('try'+r.view));
  return out; },
talk(p,r,ex){ const L=k=>exT(this,ex,k), o={a:r.a,c:r.c,N:r.N,R1:r.R1,R2:r.R2,C1:r.C1,r1:L('r1'),r2:L('r2'),c1:L('c1'),c2:L('c2'),pj:pc(r.q(r.a,r.N)),pm:pc(r.q(r.R1,r.N)),p1:pc(r.p1),p2:pc(r.p2),pa:pc(r.pc1),d:isFinite(r.diff)?fmt(Math.abs(r.diff)*100,1):'—'};
  return [tx('t1',o),tx('t2',o),tx('t3',o),tx(r.assoc?'t4.yes':'t4.no',o),tx('t5.'+r.view,o),tx('t6.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){ const L=k=>exT(this,ex,k), ph=t>=999?1:(t%8)/8;
  sky(c,W,H); c.save();
  label(c,L('what'),40,28,THEME.ink,16,'left'); label(c,tx('c.v'+r.view),40,60,THEME.gold,15,'left');
  // the table
  const x0=40, lw=190, cw=120, tw=110, y0=120, rh=62;
  const xs=[x0,x0+lw,x0+lw+cw,x0+lw+2*cw,x0+lw+2*cw+tw];
  const hi=t>=999?-1:Math.floor(t/1.2)%4;   // the cell being pointed at
  c.font='800 15px '+CF; c.textBaseline='middle';
  const box=(i,j,txt,col,bold)=>{ const x=xs[i], w=xs[i+1]-xs[i], y=y0+j*rh; c.fillStyle=col||THEME.panel; c.fillRect(x+2,y+2,w-4,rh-4);
    c.fillStyle=THEME.ink; c.textAlign='center'; c.font=(bold?'900 18px ':'700 14px ')+CF; c.fillText(txt,x+w/2,y+rh/2,w-12); };
  box(0,0,'',null); box(1,0,L('c1'),null); box(2,0,L('c2'),null); box(3,0,tx('c.total'),null);
  box(0,1,L('r1'),null); box(0,2,L('r2'),null); box(0,3,tx('c.total'),null);
  const cells=[[r.a,r.R1,r.C1],[r.b,r.R1,r.C2],[r.c,r.R2,r.C1],[r.d,r.R2,r.C2]];
  cells.forEach(([x,row,col],k)=>{ const i=1+(k%2), j=1+Math.floor(k/2), on=k===hi; box(i,j,this.cell(r,x,row,col),on?'rgba(255,201,77,0.35)':'rgba(57,208,255,0.14)',true); });
  const tot=(x,row,col)=>r.view===0?String(x):r.view===1?pc(r.q(x,row)):r.view===2?pc(r.q(x,col)):pc(r.q(x,r.N));
  box(3,1,tot(r.R1,r.R1,r.N),null,true); box(3,2,tot(r.R2,r.R2,r.N),null,true); box(1,3,tot(r.C1,r.N,r.C1),null,true); box(2,3,tot(r.C2,r.N,r.C2),null,true); box(3,3,tot(r.N,r.N,r.N),null,true);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(xs[0]+1,y0+1,xs[4]-xs[0]-2,4*rh-2);
  if(hi>=0){ const [x,row,col]=cells[hi], txt=r.view===2?`${x} ÷ ${col}`:r.view===3?`${x} ÷ ${r.N}`:`${x} ÷ ${row}`; label(c,txt+' = '+(r.view===2?pc(r.q(x,col)):r.view===3?pc(r.q(x,r.N)):pc(r.q(x,row))),x0+lw,y0+4*rh+28,THEME.gold,15,'left'); }
  // segmented bars: each row as 100 %
  const bx=650, bw=90, by0=210, bh=230;
  [[r.a,r.R1,'r1'],[r.c,r.R2,'r2']].forEach(([x,row,k],i)=>{ const X=bx+i*(bw+40), f=row>0?x/row:0, grow=clamp(ph*1.6-i*0.2,0,1), h1=bh*f*grow;
    c.fillStyle=ex.col2; c.fillRect(X,by0,bw,bh); c.fillStyle=ex.col1; c.fillRect(X,by0+bh-h1,bw,h1); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(X,by0,bw,bh);
    c.fillStyle='#ffffff'; c.font='900 16px '+CF; c.textAlign='center'; if(row>0&&f>0.08&&grow>=1) c.fillText(pc(f),X+bw/2,by0+bh-h1/2);
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(L(k),X+bw/2,by0+bh+18,bw+36); });
  c.fillStyle=ex.col1; c.fillRect(bx,by0+bh+34,16,16); c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='left'; c.fillText(L('c1'),bx+22,by0+bh+43,220);
  c.fillStyle=ex.col2; c.fillRect(bx,by0+bh+58,16,16); c.fillStyle=THEME.ink; c.fillText(L('c2'),bx+22,by0+bh+67,220);
  if(isFinite(r.diff)) label(c,tx(r.assoc?'c.assoc':'c.indep'),bx+bw+20,by0-18,r.assoc?THEME.force:THEME.good,14);
  readout(c,[`P(${L('c1')} | ${L('r1')}) = ${pc(r.p1)}`,`P(${L('c1')} | ${L('r2')}) = ${pc(r.p2)}`,`N = ${r.N}`],W-330,16);
  c.restore();
},
problems(p,r,ex){ const L=k=>exT(this,ex,k);
  const cur={from:true,q:tx('q1',{what:L('what'),a:r.a,b:r.b,c:r.c,d:r.d,r1:L('r1'),r2:L('r2'),c1:L('c1'),c2:L('c2')}),
    steps:[tx('s1a',{r1:L('r1'),c1:L('c1'),a:r.a,R1:r.R1,p:pc(r.p1)}),tx('s1a',{r1:L('r2'),c1:L('c1'),a:r.c,R1:r.R2,p:pc(r.p2)}),tx(r.assoc?'s1y':'s1n',{d:isFinite(r.diff)?fmt(Math.abs(r.diff)*100,1):'—'})],ans:tx(r.assoc?'a1y':'a1n',{p1:pc(r.p1),p2:pc(r.p2)})};
  // 2: fill a table from totals
  const N2=pick([150,160,200]), R2=rint(4,8)*10, C2=rint(3,7)*10, a2=rint(1,Math.min(R2,C2)/10-1)*10;
  const q2={q:tx('q2',{N:N2,R:R2,C:C2,a:a2}),steps:[tx('s2a',{R:R2,a:a2,b:R2-a2}),tx('s2b',{C:C2,a:a2,c:C2-a2}),tx('s2c',{N:N2,a:a2,b:R2-a2,c:C2-a2,d:N2-R2-C2+a2})],ans:`${a2} · ${R2-a2} · ${C2-a2} · ${N2-R2-C2+a2}`};
  // 3: joint and marginal relative frequency
  const t3=[rint(10,40),rint(10,40),rint(10,40),rint(10,40)], N3=t3[0]+t3[1]+t3[2]+t3[3];
  const q3={q:tx('q3',{a:t3[0],b:t3[1],c:t3[2],d:t3[3]}),steps:[tx('s3a',{N:N3}),tx('s3b',{a:t3[0],N:N3,p:pc(t3[0]/N3)}),tx('s3c',{R:t3[0]+t3[1],N:N3,p:pc((t3[0]+t3[1])/N3)})],ans:`${pc(t3[0]/N3)} · ${pc((t3[0]+t3[1])/N3)}`};
  // 4: independent or not?
  const ind=pick([true,false]), k4=pick([2,3,4]), base=rint(5,15), a4=base*k4, b4=base*(5-k4)+(ind?0:rint(3,9)), c4=base*k4*2, d4=base*(5-k4)*2;
  const pa=a4/(a4+b4), pb=c4/(c4+d4), ok=Math.abs(pa-pb)<0.005;
  const q4={q:tx('q4',{a:a4,b:b4,c:c4,d:d4}),steps:[`${a4} ÷ ${a4+b4} = ${pc(pa)}`,`${c4} ÷ ${c4+d4} = ${pc(pb)}`],ans:tx(ok?'a4i':'a4d')};
  // 5: column percent
  const a5=rint(10,40), c5=rint(10,40);
  const q5={q:tx('q5',{a:a5,c:c5}),steps:[tx('s5',{a:a5,c:c5,t:a5+c5}),`${a5} ÷ ${a5+c5} = ${pc(a5/(a5+c5))}`],ans:pc(a5/(a5+c5))};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW;
  if(x.has(q,K.vtot)) setP('v',V[3],tx('c.v3')); else if(x.has(q,K.vcol)) setP('v',V[2],tx('c.v2')); else if(x.has(q,K.vrow)) setP('v',V[1],tx('c.v1')); else if(x.has(q,K.vcnt)) setP('v',V[0],tx('c.v0'));
  const all=nums.filter(n=>!n.kind); if(all.length<4) return; const data=all.slice(-4);
  ['a','b','c','d'].forEach((k,i)=>{ data[i].kind='used'; setP(k,data[i].v); }); },
tests:[
  ["en","two-way table: plays a sport and eats breakfast: 42, 18, 24, 36 — row relative frequencies","sport",{"v":"→%","a":42,"b":18,"c":24,"d":36}],
  ["en","flu shot and flu cases two-way table 6, 144, 30, 120: is there an association?","flu",{"a":6,"b":144,"c":30,"d":120}],
  ["en","grade 7 and grade 8 pet owners two-way frequency table, counts 36, 24, 42, 28","pets",{"v":"#","a":36,"b":24,"c":42,"d":28}],
  ["en","how students travel to school, near or far, two-way table, column relative frequencies","travel",{"v":"↓%"}],
  ["en","joint relative frequency of total for the pets table","pets",{"v":"Σ%"}],
  ["es","tabla de doble entrada: hace deporte y desayuna, 42, 18, 24, 36","sport",{"a":42,"b":18,"c":24,"d":36}],
  ["es","tabla de doble entrada de vacuna de la gripe y casos de gripe","flu",{}],
  ["hi","द्वि-मार्गी सारणी: खेल और नाश्ता, सापेक्ष बारंबारता","sport",{}],
  ["hi","फ्लू का टीका और फ्लू के मामले द्वि-मार्गी सारणी","flu",{}],
  ["te","పెంపుడు జంతువులు ద్విమార్గ పట్టిక 36, 24, 42, 28","pets",{"a":36,"b":24,"c":42,"d":28}],
  ["te","బడికి ప్రయాణ విధానం ద్విమార్గ పట్టిక, సాపేక్ష పౌనఃపున్యం","travel",{}],
  ["ta","செல்லப்பிராணி இருவழி அட்டவணை","pets",{}],
  ["ta","பள்ளிக்குப் பயணம் இருவழி அட்டவணை, சார்பு நிகழ்வெண்","travel",{}],
  ["kn","ಕ್ರೀಡೆ ಮತ್ತು ಉಪಹಾರ ದ್ವಿಮುಖ ಕೋಷ್ಟಕ","sport",{}],
  ["kn","ಜ್ವರದ ಲಸಿಕೆ ದ್ವಿಮುಖ ಕೋಷ್ಟಕ, ಸಾಪೇಕ್ಷ ಆವರ್ತನ","flu",{}]
],
i18n:{
 en:{
   "sw.intro.sport":"A survey of {N} students sorts each one two ways: \"{r1}\" or \"{r2}\", and \"{c1}\" or \"{c2}\". Each of the 4 boxes counts one mix.","sw.intro.flu":"A survey of {N} clinic patients sorts each one two ways: \"{r1}\" or \"{r2}\", and \"{c1}\" or \"{c2}\". Each of the 4 boxes counts one mix.","sw.intro.pets":"A survey of {N} students sorts each one two ways: \"{r1}\" or \"{r2}\", and \"{c1}\" or \"{c2}\". Each of the 4 boxes counts one mix.","sw.intro.travel":"A survey of {N} students sorts each one two ways: \"{r1}\" or \"{r2}\", and \"{c1}\" or \"{c2}\". Each of the 4 boxes counts one mix.","sw.intro.other":"A survey of {N} people sorts each one two ways: \"{r1}\" or \"{r2}\", and \"{c1}\" or \"{c2}\". Each of the 4 boxes counts one mix.","sw.empty":"Every box is 0, so there is nobody to compare. Raise a box slider.","sw.idea":"A <b>two-way table</b> lets us compare groups fairly. Because the groups can have different sizes, we compare <b>percents</b> (out of every 100), not raw counts.","sw.row1":"Among \"{r1}\": {a} out of {R} are in \"{c1}\": {a} ÷ {R} × 100 {e} <b>{p}</b>.","sw.row2":"Among \"{r2}\": {c} out of {R} are in \"{c1}\": {e} <b>{p}</b>.","sw.rowNone":"Nobody is \"{r}\", so that row has no percent (you cannot divide by 0).","sw.cmpNone":"With one row empty, we cannot compare the groups.","sw.linked":"The two percents differ by {d} points, so the two things are <b>linked</b> (associated). That does not prove one causes the other.","sw.notLinked":"The two percents are close, so the two things look <b>not linked</b> (independent): knowing the row hardly changes the chance of \"{c1}\".","sw.try0":"Try it: pick \"→%\" (row percents) in the list to see each row as out of 100.","sw.try1":"Try it: change the top-left box and watch the row percents and the \"association?\" answer change.","sw.try2":"Try it: column percents make each column add to 100%. Change a box and watch them move.","sw.try3":"Try it: these are percents of everyone, so all four boxes add to 100%. Change a box and watch them.",
  "name":"Two-Way Tables & Relative Frequency",
  "fsub":"joint = cell ÷ grand total;  marginal = row or column total ÷ grand total;  conditional = cell ÷ its row (or column) total",
  "idea":"A two-way table counts people by two categories at once. Compare the conditional relative frequencies of the rows: if they differ, the two variables are associated; if they are equal, they look independent.",
  "p.v":"show","p.a":"top-left cell","p.b":"top-right cell","p.c":"bottom-left cell","p.d":"bottom-right cell",
  "ex.sport":"⚽ Sport and breakfast","ex.flu":"💉 Flu shot and flu","ex.pets":"🐶 Pets in grades 7 and 8","ex.travel":"🚲 How students travel to school",
  "sport.what":"⚽ students: plays a sport? eats breakfast?","flu.what":"💉 clinic patients: flu shot? got the flu?","pets.what":"🐶 students: grade? owns a pet?","travel.what":"🚲 students: lives near? walks or cycles?",
  "sport.r1":"plays a sport","sport.r2":"no sport","sport.c1":"breakfast","sport.c2":"no breakfast",
  "flu.r1":"had the shot","flu.r2":"no shot","flu.c1":"got the flu","flu.c2":"no flu",
  "pets.r1":"grade 7","pets.r2":"grade 8","pets.c1":"has a pet","pets.c2":"no pet",
  "travel.r1":"lives under 2 km","travel.r2":"lives 2 km or more","travel.c1":"walks or cycles","travel.c2":"bus or car",
  "v.n":"grand total","v.joint":"joint: {r} and {c}","v.marg":"marginal: {r}","v.cond":"{c} among {r}","v.all":"{c} among everyone","v.assoc":"association?","yes":"yes","no":"no (looks independent)","none":"—",
  "t1":"Joint relative frequency: {a} of all {N} are '{r1}' and '{c1}': {a} ÷ {N} = {pj}.",
  "t2":"Marginal relative frequency: the row total for '{r1}' is {R1}, so {R1} ÷ {N} = {pm} of everyone.",
  "t3":"Conditional relative frequency: among '{r1}', {p1} are '{c1}'; among '{r2}', only {p2}.",
  "t4.yes":"The rows differ by {d} percentage points: there is an association between the two variables (not necessarily cause and effect).",
  "t4.no":"The rows are almost the same ({p1} and {p2}): no association — knowing the row does not change the chance of '{c1}'. The variables look independent.",
  "t5.0":"Counts are hard to compare when the rows have different totals ({R1} and {R2}). Switch to row percents to compare fairly.",
  "t5.1":"Row percents: each row adds up to 100 %. Use them to ask 'among {r1}, what share is {c1}?'",
  "t5.2":"Column percents: each column adds up to 100 %. Of the {C1} who are '{c1}', what share is '{r1}'?",
  "t5.3":"Percents of the grand total: all four cells add up to 100 %. These are the joint relative frequencies.",
  "t6.sport":"Ask: does playing a sport go with eating breakfast? Survey your own class and fill the table.",
  "t6.flu":"Doctors compare flu rates with and without the shot: {p1} vs {p2}. Doctors also run randomised trials to be sure the shot is the cause.",
  "t6.pets":"Grade 7 and grade 8 own pets at about the same rate ({p1} vs {p2}): grade and pet ownership look independent.",
  "t6.travel":"Distance and travel mode are strongly associated: most near students walk or cycle ({p1}), few far ones do ({p2}).",
  "q1":"On the board ({what}): '{r1}': {a} '{c1}' and {b} '{c2}'; '{r2}': {c} '{c1}' and {d} '{c2}'. Find the share of '{c1}' in each row. Is there an association?",
  "s1a":"Among '{r1}': {a} ÷ {R1} = {p} are '{c1}'","s1y":"They differ by {d} percentage points: associated","s1n":"They differ by only {d} percentage points: no clear association",
  "a1y":"{p1} vs {p2}: associated","a1n":"{p1} vs {p2}: no clear association",
  "q2":"In a survey of {N} students, {R} have a phone and {C} have a bicycle; {a} have both. Fill the two-way table.",
  "s2a":"Phone, no bicycle = {R} − {a} = {b}","s2b":"Bicycle, no phone = {C} − {a} = {c}","s2c":"Neither = {N} − {a} − {b} − {c} = {d}",
  "q3":"A two-way table has cells {a}, {b} (top row) and {c}, {d} (bottom row). Find the joint relative frequency of the top-left cell and the marginal relative frequency of the top row.",
  "s3a":"Grand total N = {N}","s3b":"Joint: {a} ÷ {N} = {p}","s3c":"Marginal: {R} ÷ {N} = {p}",
  "q4":"Morning class: {a} like maths, {b} do not. Afternoon class: {c} like maths, {d} do not. Are 'class' and 'liking maths' independent?",
  "a4i":"Equal shares in both classes: independent","a4d":"Different shares: not independent (associated)",
  "q5":"Of the students who chose cricket, {a} are in grade 9 and {c} are in grade 10. What percent of the cricket fans are in grade 9?","s5":"Column total = {a} + {c} = {t}",
  "c.v0":"counts","c.v1":"row percents","c.v2":"column percents","c.v3":"percents of the total","c.total":"total","c.assoc":"associated","c.indep":"looks independent"
 },
 es:{
   "sw.intro.sport":"Una encuesta a {N} estudiantes clasifica a cada uno de dos maneras: \"{r1}\" o \"{r2}\", y \"{c1}\" o \"{c2}\". Cada una de las 4 casillas cuenta una combinación.","sw.intro.flu":"Una encuesta a {N} pacientes de una clínica clasifica a cada uno de dos maneras: \"{r1}\" o \"{r2}\", y \"{c1}\" o \"{c2}\". Cada una de las 4 casillas cuenta una combinación.","sw.intro.pets":"Una encuesta a {N} estudiantes clasifica a cada uno de dos maneras: \"{r1}\" o \"{r2}\", y \"{c1}\" o \"{c2}\". Cada una de las 4 casillas cuenta una combinación.","sw.intro.travel":"Una encuesta a {N} estudiantes clasifica a cada uno de dos maneras: \"{r1}\" o \"{r2}\", y \"{c1}\" o \"{c2}\". Cada una de las 4 casillas cuenta una combinación.","sw.intro.other":"Una encuesta a {N} personas clasifica a cada una de dos maneras: \"{r1}\" o \"{r2}\", y \"{c1}\" o \"{c2}\". Cada una de las 4 casillas cuenta una combinación.","sw.empty":"Todas las casillas están en 0, así que no hay nadie que comparar. Sube el control de una casilla.","sw.idea":"Una <b>tabla de doble entrada</b> nos deja comparar grupos de forma justa. Como los grupos pueden tener tamaños distintos, comparamos <b>porcentajes</b> (de cada 100), no cantidades sin más.","sw.row1":"Entre \"{r1}\": {a} de {R} están en \"{c1}\": {a} ÷ {R} × 100 {e} <b>{p}</b>.","sw.row2":"Entre \"{r2}\": {c} de {R} están en \"{c1}\": {e} <b>{p}</b>.","sw.rowNone":"Nadie está en \"{r}\", así que esa fila no tiene porcentaje (no se puede dividir entre 0).","sw.cmpNone":"Con una fila vacía, no podemos comparar los grupos.","sw.linked":"Los dos porcentajes se diferencian en {d} puntos, así que las dos cosas están <b>relacionadas</b> (asociadas). Eso no prueba que una cause la otra.","sw.notLinked":"Los dos porcentajes están cerca, así que las dos cosas parecen <b>no relacionadas</b> (independientes): saber la fila casi no cambia la probabilidad de \"{c1}\".","sw.try0":"Pruébalo: elige \"→%\" (porcentajes por fila) en la lista para ver cada fila sobre 100.","sw.try1":"Pruébalo: cambia la casilla de arriba a la izquierda y mira cómo cambian los porcentajes por fila y la respuesta a \"¿asociación?\".","sw.try2":"Pruébalo: los porcentajes por columna hacen que cada columna sume 100%. Cambia una casilla y mira cómo se mueven.","sw.try3":"Pruébalo: estos son porcentajes de todos, así que las cuatro casillas suman 100%. Cambia una casilla y míralos.",
  "name":"Tablas de doble entrada y frecuencia relativa",
  "fsub":"conjunta = celda ÷ total general;  marginal = total de fila o columna ÷ total general;  condicional = celda ÷ total de su fila (o columna)",
  "idea":"Una tabla de doble entrada cuenta personas según dos categorías a la vez. Compara las frecuencias relativas condicionales de las filas: si difieren, las variables están asociadas; si son iguales, parecen independientes.",
  "p.v":"mostrar","p.a":"celda arriba izquierda","p.b":"celda arriba derecha","p.c":"celda abajo izquierda","p.d":"celda abajo derecha",
  "ex.sport":"⚽ Deporte y desayuno","ex.flu":"💉 Vacuna y gripe","ex.pets":"🐶 Mascotas en 7.º y 8.º","ex.travel":"🚲 Cómo van a la escuela",
  "sport.what":"⚽ estudiantes: ¿hace deporte? ¿desayuna?","flu.what":"💉 pacientes: ¿se vacunó? ¿tuvo gripe?","pets.what":"🐶 estudiantes: ¿grado? ¿tiene mascota?","travel.what":"🚲 estudiantes: ¿vive cerca? ¿camina o va en bici?",
  "sport.r1":"hace deporte","sport.r2":"sin deporte","sport.c1":"desayuna","sport.c2":"no desayuna",
  "flu.r1":"vacunado","flu.r2":"sin vacuna","flu.c1":"tuvo gripe","flu.c2":"sin gripe",
  "pets.r1":"7.º grado","pets.r2":"8.º grado","pets.c1":"tiene mascota","pets.c2":"sin mascota",
  "travel.r1":"vive a menos de 2 km","travel.r2":"vive a 2 km o más","travel.c1":"a pie o en bici","travel.c2":"autobús o auto",
  "v.n":"total general","v.joint":"conjunta: {r} y {c}","v.marg":"marginal: {r}","v.cond":"{c} entre {r}","v.all":"{c} entre todos","v.assoc":"¿asociación?","yes":"sí","no":"no (parecen independientes)","none":"—",
  "t1":"Frecuencia relativa conjunta: {a} de los {N} son «{r1}» y «{c1}»: {a} ÷ {N} = {pj}.",
  "t2":"Frecuencia relativa marginal: el total de la fila «{r1}» es {R1}, así que {R1} ÷ {N} = {pm} de todos.",
  "t3":"Frecuencia relativa condicional: entre «{r1}», {p1} son «{c1}»; entre «{r2}», solo {p2}.",
  "t4.yes":"Las filas difieren en {d} puntos porcentuales: hay asociación entre las dos variables (no necesariamente causa y efecto).",
  "t4.no":"Las filas son casi iguales ({p1} y {p2}): no hay asociación; saber la fila no cambia la probabilidad de «{c1}». Las variables parecen independientes.",
  "t5.0":"Los conteos son difíciles de comparar si las filas tienen totales distintos ({R1} y {R2}). Cambia a porcentajes por fila para comparar con justicia.",
  "t5.1":"Porcentajes por fila: cada fila suma 100 %. Úsalos para preguntar «entre {r1}, ¿qué parte es {c1}?».",
  "t5.2":"Porcentajes por columna: cada columna suma 100 %. De los {C1} que son «{c1}», ¿qué parte es «{r1}»?",
  "t5.3":"Porcentajes del total general: las cuatro celdas suman 100 %. Son las frecuencias relativas conjuntas.",
  "t6.sport":"Pregunta: ¿hacer deporte va con desayunar? Encuesta a tu propia clase y completa la tabla.",
  "t6.flu":"Los médicos comparan la gripe con y sin vacuna: {p1} frente a {p2}. También hacen ensayos aleatorios para asegurar que la vacuna es la causa.",
  "t6.pets":"En 7.º y 8.º tienen mascota en proporción parecida ({p1} frente a {p2}): grado y mascota parecen independientes.",
  "t6.travel":"La distancia y el modo de viaje están muy asociados: casi todos los que viven cerca caminan o van en bici ({p1}), pocos de los lejanos ({p2}).",
  "q1":"En la pizarra ({what}): «{r1}»: {a} «{c1}» y {b} «{c2}»; «{r2}»: {c} «{c1}» y {d} «{c2}». Halla la parte de «{c1}» en cada fila. ¿Hay asociación?",
  "s1a":"Entre «{r1}»: {a} ÷ {R1} = {p} son «{c1}»","s1y":"Difieren en {d} puntos porcentuales: asociadas","s1n":"Difieren solo en {d} puntos porcentuales: sin asociación clara",
  "a1y":"{p1} frente a {p2}: asociadas","a1n":"{p1} frente a {p2}: sin asociación clara",
  "q2":"En una encuesta a {N} estudiantes, {R} tienen teléfono y {C} tienen bicicleta; {a} tienen ambos. Completa la tabla de doble entrada.",
  "s2a":"Teléfono sin bicicleta = {R} − {a} = {b}","s2b":"Bicicleta sin teléfono = {C} − {a} = {c}","s2c":"Ninguno = {N} − {a} − {b} − {c} = {d}",
  "q3":"Una tabla de doble entrada tiene las celdas {a}, {b} (fila de arriba) y {c}, {d} (fila de abajo). Halla la frecuencia relativa conjunta de la celda de arriba a la izquierda y la marginal de la fila de arriba.",
  "s3a":"Total general N = {N}","s3b":"Conjunta: {a} ÷ {N} = {p}","s3c":"Frecuencia marginal: {R} ÷ {N} = {p}",
  "q4":"Grupo de la mañana: a {a} les gustan las matemáticas y a {b} no. Grupo de la tarde: a {c} sí y a {d} no. ¿Son independientes «grupo» y «gusto por las matemáticas»?",
  "a4i":"La misma proporción en ambos grupos: independientes","a4d":"Proporciones distintas: no independientes (asociadas)",
  "q5":"De los estudiantes que eligieron críquet, {a} están en 9.º y {c} en 10.º. ¿Qué porcentaje de ellos está en 9.º?","s5":"Total de la columna = {a} + {c} = {t}",
  "c.v0":"conteos","c.v1":"porcentajes por fila","c.v2":"porcentajes por columna","c.v3":"porcentajes del total","c.total":"total","c.assoc":"asociadas","c.indep":"parecen independientes"
 },
 hi:{
   "sw.intro.sport":"{N} विद्यार्थियों का एक सर्वेक्षण हर एक को दो तरह से बाँटता है: \"{r1}\" या \"{r2}\", और \"{c1}\" या \"{c2}\"। 4 खानों में से हर खाना एक मेल गिनता है।","sw.intro.flu":"क्लिनिक के {N} मरीज़ों का एक सर्वेक्षण हर एक को दो तरह से बाँटता है: \"{r1}\" या \"{r2}\", और \"{c1}\" या \"{c2}\"। 4 खानों में से हर खाना एक मेल गिनता है।","sw.intro.pets":"{N} विद्यार्थियों का एक सर्वेक्षण हर एक को दो तरह से बाँटता है: \"{r1}\" या \"{r2}\", और \"{c1}\" या \"{c2}\"। 4 खानों में से हर खाना एक मेल गिनता है।","sw.intro.travel":"{N} विद्यार्थियों का एक सर्वेक्षण हर एक को दो तरह से बाँटता है: \"{r1}\" या \"{r2}\", और \"{c1}\" या \"{c2}\"। 4 खानों में से हर खाना एक मेल गिनता है।","sw.intro.other":"{N} लोगों का एक सर्वेक्षण हर एक को दो तरह से बाँटता है: \"{r1}\" या \"{r2}\", और \"{c1}\" या \"{c2}\"। 4 खानों में से हर खाना एक मेल गिनता है।","sw.empty":"हर खाना 0 है, इसलिए तुलना के लिए कोई नहीं है। किसी खाने का स्लाइडर बढ़ाइए।","sw.idea":"<b>द्वि-मार्गी सारणी</b> से हम समूहों की न्यायपूर्ण तुलना कर पाते हैं। समूहों का आकार अलग हो सकता है, इसलिए हम सीधी गिनती नहीं, <b>प्रतिशत</b> (हर 100 में से) की तुलना करते हैं।","sw.row1":"\"{r1}\" में से: {R} में से {a}, \"{c1}\" में हैं: {a} ÷ {R} × 100 {e} <b>{p}</b>।","sw.row2":"\"{r2}\" में से: {R} में से {c}, \"{c1}\" में हैं: {e} <b>{p}</b>।","sw.rowNone":"\"{r}\" में कोई नहीं है, इसलिए उस पंक्ति का कोई प्रतिशत नहीं (0 से भाग नहीं दे सकते)।","sw.cmpNone":"एक पंक्ति खाली है, इसलिए हम समूहों की तुलना नहीं कर सकते।","sw.linked":"दोनों प्रतिशतों में {d} अंकों का अंतर है, इसलिए दोनों बातें <b>जुड़ी हुई</b> (संबंधित) हैं। इससे यह साबित नहीं होता कि एक बात दूसरी का कारण है।","sw.notLinked":"दोनों प्रतिशत पास-पास हैं, इसलिए दोनों बातें <b>जुड़ी हुई नहीं</b> (स्वतंत्र) लगती हैं: पंक्ति जानने से \"{c1}\" की संभावना मुश्किल से बदलती है।","sw.try0":"करके देखिए: सूची में \"→%\" (पंक्ति प्रतिशत) चुनिए और हर पंक्ति को 100 में से देखिए।","sw.try1":"करके देखिए: ऊपर बाईं ओर का खाना बदलिए और पंक्ति प्रतिशत और \"संबंध?\" का उत्तर बदलते देखिए।","sw.try2":"करके देखिए: स्तंभ प्रतिशत में हर स्तंभ का योग 100% होता है। कोई खाना बदलिए और उन्हें खिसकते देखिए।","sw.try3":"करके देखिए: ये सब लोगों के प्रतिशत हैं, इसलिए चारों खानों का योग 100% है। कोई खाना बदलिए और उन्हें देखिए।",
  "name":"द्वि-मार्गी सारणी और सापेक्ष बारंबारता",
  "fsub":"संयुक्त = खाना ÷ कुल योग;  सीमांत = पंक्ति या स्तंभ का योग ÷ कुल योग;  सप्रतिबंध = खाना ÷ उसकी पंक्ति (या स्तंभ) का योग",
  "idea":"द्वि-मार्गी सारणी लोगों को एक साथ दो श्रेणियों में गिनती है। पंक्तियों की सप्रतिबंध सापेक्ष बारंबारताओं की तुलना कीजिए: अलग हों तो दोनों चर संबंधित हैं; बराबर हों तो स्वतंत्र लगते हैं।",
  "p.v":"दिखाएँ","p.a":"ऊपर-बायाँ खाना","p.b":"ऊपर-दायाँ खाना","p.c":"नीचे-बायाँ खाना","p.d":"नीचे-दायाँ खाना",
  "ex.sport":"⚽ खेल और नाश्ता","ex.flu":"💉 फ्लू का टीका और फ्लू","ex.pets":"🐶 कक्षा 7 और 8 में पालतू","ex.travel":"🚲 विद्यार्थी स्कूल कैसे आते हैं",
  "sport.what":"⚽ विद्यार्थी: खेल खेलते हैं? नाश्ता करते हैं?","flu.what":"💉 मरीज़: टीका लगा? फ्लू हुआ?","pets.what":"🐶 विद्यार्थी: कौन-सी कक्षा? पालतू है?","travel.what":"🚲 विद्यार्थी: पास रहते हैं? पैदल या साइकिल?",
  "sport.r1":"खेलते हैं","sport.r2":"नहीं खेलते","sport.c1":"नाश्ता","sport.c2":"नाश्ता नहीं",
  "flu.r1":"टीका लगा","flu.r2":"टीका नहीं","flu.c1":"फ्लू हुआ","flu.c2":"फ्लू नहीं",
  "pets.r1":"कक्षा 7","pets.r2":"कक्षा 8","pets.c1":"पालतू है","pets.c2":"पालतू नहीं",
  "travel.r1":"2 km से कम दूर","travel.r2":"2 km या अधिक दूर","travel.c1":"पैदल या साइकिल","travel.c2":"बस या कार",
  "v.n":"कुल योग","v.joint":"संयुक्त: {r} और {c}","v.marg":"सीमांत: {r}","v.cond":"{r} में {c}","v.all":"सब में {c}","v.assoc":"संबंध?","yes":"हाँ","no":"नहीं (स्वतंत्र लगते हैं)","none":"—",
  "t1":"संयुक्त सापेक्ष बारंबारता: कुल {N} में से {a} '{r1}' और '{c1}' दोनों हैं: {a} ÷ {N} = {pj}।",
  "t2":"सीमांत सापेक्ष बारंबारता: '{r1}' की पंक्ति का योग {R1} है, इसलिए {R1} ÷ {N} = {pm}।",
  "t3":"सप्रतिबंध सापेक्ष बारंबारता: '{r1}' में से {p1} '{c1}' हैं; '{r2}' में से केवल {p2}।",
  "t4.yes":"पंक्तियों में {d} प्रतिशत अंकों का अंतर है: दोनों चरों में संबंध है (ज़रूरी नहीं कि कारण और प्रभाव हो)।",
  "t4.no":"पंक्तियाँ लगभग बराबर हैं ({p1} और {p2}): कोई संबंध नहीं — पंक्ति जानने से '{c1}' की संभावना नहीं बदलती। चर स्वतंत्र लगते हैं।",
  "t5.0":"जब पंक्तियों के योग अलग हों ({R1} और {R2}), तो गिनतियों की तुलना कठिन है। उचित तुलना के लिए पंक्ति प्रतिशत देखिए।",
  "t5.1":"पंक्ति प्रतिशत: हर पंक्ति का योग 100 % है। पूछिए: '{r1}' में से कितना भाग '{c1}' है?",
  "t5.2":"स्तंभ प्रतिशत: हर स्तंभ का योग 100 % है। '{c1}' वाले {C1} में से कितना भाग '{r1}' है?",
  "t5.3":"कुल योग के प्रतिशत: चारों खानों का योग 100 % है। ये संयुक्त सापेक्ष बारंबारताएँ हैं।",
  "t6.sport":"पूछिए: क्या खेल खेलना नाश्ता करने से जुड़ा है? अपनी कक्षा का सर्वेक्षण करके सारणी भरिए।",
  "t6.flu":"डॉक्टर टीके के साथ और बिना फ्लू की दर की तुलना करते हैं: {p1} बनाम {p2}। कारण पक्का करने के लिए वे यादृच्छिक परीक्षण भी करते हैं।",
  "t6.pets":"कक्षा 7 और 8 में पालतू रखने की दर लगभग बराबर है ({p1} बनाम {p2}): कक्षा और पालतू स्वतंत्र लगते हैं।",
  "t6.travel":"दूरी और आने का तरीका गहराई से जुड़े हैं: पास रहने वाले ज़्यादातर पैदल या साइकिल से आते हैं ({p1}), दूर वाले कम ({p2})।",
  "q1":"बोर्ड पर ({what}): '{r1}': {a} '{c1}' और {b} '{c2}'; '{r2}': {c} '{c1}' और {d} '{c2}'। हर पंक्ति में '{c1}' का भाग ज्ञात कीजिए। क्या संबंध है?",
  "s1a":"'{r1}' में: {a} ÷ {R1} = {p} '{c1}' हैं","s1y":"अंतर {d} प्रतिशत अंक: संबंधित","s1n":"अंतर केवल {d} प्रतिशत अंक: कोई साफ़ संबंध नहीं",
  "a1y":"{p1} बनाम {p2}: संबंधित","a1n":"{p1} बनाम {p2}: कोई साफ़ संबंध नहीं",
  "q2":"{N} विद्यार्थियों के सर्वेक्षण में {R} के पास फ़ोन और {C} के पास साइकिल है; {a} के पास दोनों हैं। द्वि-मार्गी सारणी भरिए।",
  "s2a":"फ़ोन, साइकिल नहीं = {R} − {a} = {b}","s2b":"साइकिल, फ़ोन नहीं = {C} − {a} = {c}","s2c":"दोनों नहीं = {N} − {a} − {b} − {c} = {d}",
  "q3":"एक द्वि-मार्गी सारणी के खाने {a}, {b} (ऊपरी पंक्ति) और {c}, {d} (निचली पंक्ति) हैं। ऊपर-बाएँ खाने की संयुक्त और ऊपरी पंक्ति की सीमांत सापेक्ष बारंबारता ज्ञात कीजिए।",
  "s3a":"कुल योग N = {N}","s3b":"संयुक्त: {a} ÷ {N} = {p}","s3c":"सीमांत: {R} ÷ {N} = {p}",
  "q4":"सुबह की कक्षा: {a} को गणित पसंद, {b} को नहीं। दोपहर की कक्षा: {c} को पसंद, {d} को नहीं। क्या 'कक्षा' और 'गणित पसंद' स्वतंत्र हैं?",
  "a4i":"दोनों कक्षाओं में बराबर भाग: स्वतंत्र","a4d":"अलग भाग: स्वतंत्र नहीं (संबंधित)",
  "q5":"क्रिकेट चुनने वाले विद्यार्थियों में {a} कक्षा 9 के और {c} कक्षा 10 के हैं। क्रिकेट चुनने वालों में कितने प्रतिशत कक्षा 9 के हैं?","s5":"स्तंभ का योग = {a} + {c} = {t}",
  "c.v0":"गिनती","c.v1":"पंक्ति प्रतिशत","c.v2":"स्तंभ प्रतिशत","c.v3":"कुल का प्रतिशत","c.total":"योग","c.assoc":"संबंधित","c.indep":"स्वतंत्र लगते हैं"
 },
 te:{
   "sw.intro.sport":"{N} మంది విద్యార్థుల సర్వే ప్రతి ఒక్కరినీ రెండు విధాలుగా విభజిస్తుంది: \"{r1}\" లేదా \"{r2}\", ఇంకా \"{c1}\" లేదా \"{c2}\". 4 గడుల్లో ప్రతి గడి ఒక కలయికను లెక్కిస్తుంది.","sw.intro.flu":"క్లినిక్‌లోని {N} మంది రోగుల సర్వే ప్రతి ఒక్కరినీ రెండు విధాలుగా విభజిస్తుంది: \"{r1}\" లేదా \"{r2}\", ఇంకా \"{c1}\" లేదా \"{c2}\". 4 గడుల్లో ప్రతి గడి ఒక కలయికను లెక్కిస్తుంది.","sw.intro.pets":"{N} మంది విద్యార్థుల సర్వే ప్రతి ఒక్కరినీ రెండు విధాలుగా విభజిస్తుంది: \"{r1}\" లేదా \"{r2}\", ఇంకా \"{c1}\" లేదా \"{c2}\". 4 గడుల్లో ప్రతి గడి ఒక కలయికను లెక్కిస్తుంది.","sw.intro.travel":"{N} మంది విద్యార్థుల సర్వే ప్రతి ఒక్కరినీ రెండు విధాలుగా విభజిస్తుంది: \"{r1}\" లేదా \"{r2}\", ఇంకా \"{c1}\" లేదా \"{c2}\". 4 గడుల్లో ప్రతి గడి ఒక కలయికను లెక్కిస్తుంది.","sw.intro.other":"{N} మంది వ్యక్తుల సర్వే ప్రతి ఒక్కరినీ రెండు విధాలుగా విభజిస్తుంది: \"{r1}\" లేదా \"{r2}\", ఇంకా \"{c1}\" లేదా \"{c2}\". 4 గడుల్లో ప్రతి గడి ఒక కలయికను లెక్కిస్తుంది.","sw.empty":"ప్రతి గడీ 0, కాబట్టి పోల్చడానికి ఎవరూ లేరు. ఒక గడి స్లైడర్‌ను పెంచండి.","sw.idea":"<b>ద్విమార్గ పట్టిక</b> గుంపులను న్యాయంగా పోల్చడానికి సహాయపడుతుంది. గుంపుల పరిమాణాలు వేర్వేరుగా ఉండవచ్చు, కాబట్టి నేరుగా లెక్కలు కాకుండా <b>శాతాలను</b> (ప్రతి 100 లో) పోలుస్తాం.","sw.row1":"\"{r1}\" గుంపులో: {R} మందిలో {a} మంది \"{c1}\" లో ఉన్నారు: {a} ÷ {R} × 100 {e} <b>{p}</b>.","sw.row2":"\"{r2}\" గుంపులో: {R} మందిలో {c} మంది \"{c1}\" లో ఉన్నారు: {e} <b>{p}</b>.","sw.rowNone":"\"{r}\" గుంపులో ఎవరూ లేరు, కాబట్టి ఆ వరుసకు శాతం లేదు (0 తో భాగించలేం).","sw.cmpNone":"ఒక వరుస ఖాళీగా ఉంది, కాబట్టి గుంపులను పోల్చలేం.","sw.linked":"రెండు శాతాల మధ్య తేడా {d} పాయింట్లు, కాబట్టి రెండు విషయాలు <b>సంబంధం ఉన్నవి</b>. ఒకటి మరొకదానికి కారణం అని ఇది నిరూపించదు.","sw.notLinked":"రెండు శాతాలు దగ్గరగా ఉన్నాయి, కాబట్టి రెండు విషయాలు <b>సంబంధం లేనివిగా</b> (స్వతంత్రం) కనిపిస్తాయి: వరుస తెలిసినా \"{c1}\" అవకాశం దాదాపు మారదు.","sw.try0":"ప్రయత్నించండి: జాబితాలో \"→%\" (వరుస శాతాలు) ఎంచుకుని, ప్రతి వరుసను 100 లో చూడండి.","sw.try1":"ప్రయత్నించండి: పై ఎడమ గడిని మార్చి, వరుస శాతాలు, \"సంబంధం?\" జవాబు మారడం చూడండి.","sw.try2":"ప్రయత్నించండి: నిలువు వరుస శాతాల్లో ప్రతి నిలువు వరుస మొత్తం 100%. ఒక గడిని మార్చి అవి కదలడం చూడండి.","sw.try3":"ప్రయత్నించండి: ఇవి అందరిలోని శాతాలు, కాబట్టి నాలుగు గడుల మొత్తం 100%. ఒక గడిని మార్చి వాటిని చూడండి.",
  "name":"ద్విమార్గ పట్టికలు, సాపేక్ష పౌనఃపున్యం",
  "fsub":"ఉమ్మడి = గడి ÷ మొత్తం;  అంచు = అడ్డువరుస లేదా నిలువువరుస మొత్తం ÷ మొత్తం;  నియత = గడి ÷ దాని అడ్డువరుస (లేదా నిలువువరుస) మొత్తం",
  "idea":"ద్విమార్గ పట్టిక వ్యక్తులను ఒకేసారి రెండు వర్గాల ప్రకారం లెక్కిస్తుంది. అడ్డువరుసల నియత సాపేక్ష పౌనఃపున్యాలను పోల్చండి: తేడా ఉంటే రెండు చలరాశులకు సంబంధం ఉంది; సమానమైతే స్వతంత్రంగా కనిపిస్తాయి.",
  "p.v":"చూపించు","p.a":"పై-ఎడమ గడి","p.b":"పై-కుడి గడి","p.c":"కింది-ఎడమ గడి","p.d":"కింది-కుడి గడి",
  "ex.sport":"⚽ ఆటలు, అల్పాహారం","ex.flu":"💉 ఫ్లూ టీకా, ఫ్లూ","ex.pets":"🐶 7, 8 తరగతుల్లో పెంపుడు జంతువులు","ex.travel":"🚲 విద్యార్థులు బడికి ఎలా వస్తారు",
  "sport.what":"⚽ విద్యార్థులు: ఆటలు ఆడతారా? అల్పాహారం తింటారా?","flu.what":"💉 రోగులు: టీకా వేసుకున్నారా? ఫ్లూ వచ్చిందా?","pets.what":"🐶 విద్యార్థులు: ఏ తరగతి? పెంపుడు జంతువు ఉందా?","travel.what":"🚲 విద్యార్థులు: దగ్గర ఉంటారా? నడక లేదా సైకిల్?",
  "sport.r1":"ఆడతారు","sport.r2":"ఆడరు","sport.c1":"అల్పాహారం","sport.c2":"అల్పాహారం లేదు",
  "flu.r1":"టీకా వేసుకున్నారు","flu.r2":"టీకా లేదు","flu.c1":"ఫ్లూ వచ్చింది","flu.c2":"ఫ్లూ రాలేదు",
  "pets.r1":"7వ తరగతి","pets.r2":"8వ తరగతి","pets.c1":"పెంపుడు జంతువు ఉంది","pets.c2":"లేదు",
  "travel.r1":"2 km లోపు","travel.r2":"2 km లేదా ఎక్కువ","travel.c1":"నడక లేదా సైకిల్","travel.c2":"బస్సు లేదా కారు",
  "v.n":"మొత్తం","v.joint":"ఉమ్మడి: {r}, {c}","v.marg":"అంచు: {r}","v.cond":"{r} లో {c}","v.all":"అందరిలో {c}","v.assoc":"సంబంధం?","yes":"ఉంది","no":"లేదు (స్వతంత్రంగా కనిపిస్తాయి)","none":"—",
  "t1":"ఉమ్మడి సాపేక్ష పౌనఃపున్యం: మొత్తం {N} లో {a} మంది '{r1}', '{c1}' రెండూ: {a} ÷ {N} = {pj}.",
  "t2":"అంచు సాపేక్ష పౌనఃపున్యం: '{r1}' అడ్డువరుస మొత్తం {R1}, కాబట్టి {R1} ÷ {N} = {pm}.",
  "t3":"నియత సాపేక్ష పౌనఃపున్యం: '{r1}' లో {p1} మంది '{c1}'; '{r2}' లో కేవలం {p2}.",
  "t4.yes":"అడ్డువరుసల మధ్య {d} శాతం పాయింట్ల తేడా: రెండు చలరాశులకు సంబంధం ఉంది (కార్యకారణం కానవసరం లేదు).",
  "t4.no":"అడ్డువరుసలు దాదాపు సమానం ({p1}, {p2}): సంబంధం లేదు — అడ్డువరుస తెలిసినా '{c1}' సంభావ్యత మారదు. చలరాశులు స్వతంత్రంగా కనిపిస్తాయి.",
  "t5.0":"అడ్డువరుసల మొత్తాలు వేరైతే ({R1}, {R2}) లెక్కలను పోల్చడం కష్టం. న్యాయంగా పోల్చడానికి అడ్డువరుస శాతాలు చూడండి.",
  "t5.1":"అడ్డువరుస శాతాలు: ప్రతి అడ్డువరుస మొత్తం 100 %. అడగండి: '{r1}' లో ఎంత భాగం '{c1}'?",
  "t5.2":"నిలువువరుస శాతాలు: ప్రతి నిలువువరుస మొత్తం 100 %. '{c1}' అయిన {C1} మందిలో ఎంత భాగం '{r1}'?",
  "t5.3":"మొత్తంలో శాతాలు: నాలుగు గడుల మొత్తం 100 %. ఇవే ఉమ్మడి సాపేక్ష పౌనఃపున్యాలు.",
  "t6.sport":"అడగండి: ఆటలు ఆడటానికి అల్పాహారానికి సంబంధం ఉందా? మీ తరగతిని సర్వే చేసి పట్టిక నింపండి.",
  "t6.flu":"వైద్యులు టీకాతో, టీకా లేకుండా ఫ్లూ రేటును పోలుస్తారు: {p1}, {p2}. కారణం నిర్ధారించడానికి యాదృచ్ఛిక పరీక్షలూ చేస్తారు.",
  "t6.pets":"7, 8 తరగతుల్లో పెంపుడు జంతువుల రేటు దాదాపు సమానం ({p1}, {p2}): తరగతి, పెంపుడు జంతువు స్వతంత్రంగా కనిపిస్తాయి.",
  "t6.travel":"దూరం, ప్రయాణ విధానం బలంగా సంబంధం కలిగి ఉన్నాయి: దగ్గర ఉండేవారిలో చాలామంది నడిచి లేదా సైకిల్‌పై వస్తారు ({p1}), దూరం వారిలో కొద్దిమందే ({p2}).",
  "q1":"బోర్డుపై ({what}): '{r1}': {a} '{c1}', {b} '{c2}'; '{r2}': {c} '{c1}', {d} '{c2}'. ప్రతి అడ్డువరుసలో '{c1}' భాగం కనుగొనండి. సంబంధం ఉందా?",
  "s1a":"'{r1}' లో: {a} ÷ {R1} = {p} '{c1}'","s1y":"తేడా {d} శాతం పాయింట్లు: సంబంధం ఉంది","s1n":"తేడా కేవలం {d} శాతం పాయింట్లు: స్పష్టమైన సంబంధం లేదు",
  "a1y":"{p1}, {p2}: సంబంధం ఉంది","a1n":"{p1}, {p2}: స్పష్టమైన సంబంధం లేదు",
  "q2":"{N} మంది విద్యార్థుల సర్వేలో {R} మందికి ఫోన్, {C} మందికి సైకిల్ ఉన్నాయి; {a} మందికి రెండూ ఉన్నాయి. ద్విమార్గ పట్టిక నింపండి.",
  "s2a":"ఫోన్ ఉంది, సైకిల్ లేదు = {R} − {a} = {b}","s2b":"సైకిల్ ఉంది, ఫోన్ లేదు = {C} − {a} = {c}","s2c":"రెండూ లేవు = {N} − {a} − {b} − {c} = {d}",
  "q3":"ఒక ద్విమార్గ పట్టికలో గడులు {a}, {b} (పై అడ్డువరుస), {c}, {d} (కింది అడ్డువరుస). పై-ఎడమ గడి ఉమ్మడి, పై అడ్డువరుస అంచు సాపేక్ష పౌనఃపున్యాలు కనుగొనండి.",
  "s3a":"మొత్తం N = {N}","s3b":"ఉమ్మడి: {a} ÷ {N} = {p}","s3c":"అంచు: {R} ÷ {N} = {p}",
  "q4":"ఉదయం తరగతి: {a} మందికి గణితం ఇష్టం, {b} మందికి కాదు. మధ్యాహ్నం తరగతి: {c} మందికి ఇష్టం, {d} మందికి కాదు. 'తరగతి', 'గణితం ఇష్టం' స్వతంత్రమా?",
  "a4i":"రెండు తరగతుల్లో ఒకే భాగం: స్వతంత్రం","a4d":"భాగాలు వేరు: స్వతంత్రం కాదు (సంబంధం ఉంది)",
  "q5":"క్రికెట్ ఎంచుకున్న విద్యార్థుల్లో {a} మంది 9వ తరగతి, {c} మంది 10వ తరగతి. క్రికెట్ అభిమానుల్లో ఎంత శాతం 9వ తరగతి?","s5":"నిలువువరుస మొత్తం = {a} + {c} = {t}",
  "c.v0":"లెక్కలు","c.v1":"అడ్డువరుస శాతాలు","c.v2":"నిలువువరుస శాతాలు","c.v3":"మొత్తంలో శాతాలు","c.total":"మొత్తం","c.assoc":"సంబంధం ఉంది","c.indep":"స్వతంత్రంగా కనిపిస్తాయి"
 },
 ta:{
   "sw.intro.sport":"{N} மாணவர்களிடம் எடுத்த கணக்கெடுப்பு ஒவ்வொருவரையும் இரண்டு வழிகளில் பிரிக்கிறது: \"{r1}\" அல்லது \"{r2}\", மேலும் \"{c1}\" அல்லது \"{c2}\". 4 கட்டங்களில் ஒவ்வொன்றும் ஒரு சேர்க்கையை எண்ணுகிறது.","sw.intro.flu":"மருத்துவமனையின் {N} நோயாளிகளிடம் எடுத்த கணக்கெடுப்பு ஒவ்வொருவரையும் இரண்டு வழிகளில் பிரிக்கிறது: \"{r1}\" அல்லது \"{r2}\", மேலும் \"{c1}\" அல்லது \"{c2}\". 4 கட்டங்களில் ஒவ்வொன்றும் ஒரு சேர்க்கையை எண்ணுகிறது.","sw.intro.pets":"{N} மாணவர்களிடம் எடுத்த கணக்கெடுப்பு ஒவ்வொருவரையும் இரண்டு வழிகளில் பிரிக்கிறது: \"{r1}\" அல்லது \"{r2}\", மேலும் \"{c1}\" அல்லது \"{c2}\". 4 கட்டங்களில் ஒவ்வொன்றும் ஒரு சேர்க்கையை எண்ணுகிறது.","sw.intro.travel":"{N} மாணவர்களிடம் எடுத்த கணக்கெடுப்பு ஒவ்வொருவரையும் இரண்டு வழிகளில் பிரிக்கிறது: \"{r1}\" அல்லது \"{r2}\", மேலும் \"{c1}\" அல்லது \"{c2}\". 4 கட்டங்களில் ஒவ்வொன்றும் ஒரு சேர்க்கையை எண்ணுகிறது.","sw.intro.other":"{N} பேரிடம் எடுத்த கணக்கெடுப்பு ஒவ்வொருவரையும் இரண்டு வழிகளில் பிரிக்கிறது: \"{r1}\" அல்லது \"{r2}\", மேலும் \"{c1}\" அல்லது \"{c2}\". 4 கட்டங்களில் ஒவ்வொன்றும் ஒரு சேர்க்கையை எண்ணுகிறது.","sw.empty":"ஒவ்வொரு கட்டமும் 0, எனவே ஒப்பிட யாரும் இல்லை. ஒரு கட்ட நகர்த்தியை உயர்த்துங்கள்.","sw.idea":"<b>இருவழி அட்டவணை</b> குழுக்களை நியாயமாக ஒப்பிட உதவுகிறது. குழுக்களின் அளவுகள் வேறுபடலாம், எனவே நேரடி எண்ணிக்கைகளை அல்ல, <b>சதவீதங்களை</b> (ஒவ்வொரு 100 இலும்) ஒப்பிடுகிறோம்.","sw.row1":"\"{r1}\" குழுவில்: {R} பேரில் {a} பேர் \"{c1}\" இல் உள்ளனர்: {a} ÷ {R} × 100 {e} <b>{p}</b>.","sw.row2":"\"{r2}\" குழுவில்: {R} பேரில் {c} பேர் \"{c1}\" இல் உள்ளனர்: {e} <b>{p}</b>.","sw.rowNone":"\"{r}\" குழுவில் யாரும் இல்லை, எனவே அந்த வரிசைக்குச் சதவீதம் இல்லை (0 ஆல் வகுக்க முடியாது).","sw.cmpNone":"ஒரு வரிசை காலியாக உள்ளதால் குழுக்களை ஒப்பிட முடியாது.","sw.linked":"இரண்டு சதவீதங்களுக்கும் {d} புள்ளிகள் வேறுபாடு, எனவே இரண்டும் <b>தொடர்புடையவை</b>. ஒன்று மற்றதற்குக் காரணம் என்று இது நிரூபிக்காது.","sw.notLinked":"இரண்டு சதவீதங்களும் அருகருகே உள்ளன, எனவே இரண்டும் <b>தொடர்பற்றவை</b> (சார்பற்றவை) போலத் தெரிகின்றன: வரிசை தெரிந்தாலும் \"{c1}\" வாய்ப்பு அரிதாகவே மாறுகிறது.","sw.try0":"முயன்று பாருங்கள்: பட்டியலில் \"→%\" (வரிசைச் சதவீதம்) தேர்ந்து, ஒவ்வொரு வரிசையையும் 100 இல் பாருங்கள்.","sw.try1":"முயன்று பாருங்கள்: மேல் இடக் கட்டத்தை மாற்றி, வரிசைச் சதவீதங்களும் \"தொடர்பு?\" பதிலும் மாறுவதைப் பாருங்கள்.","sw.try2":"முயன்று பாருங்கள்: நிரல் சதவீதங்களில் ஒவ்வொரு நிரலின் கூடுதலும் 100%. ஒரு கட்டத்தை மாற்றி அவை நகர்வதைப் பாருங்கள்.","sw.try3":"முயன்று பாருங்கள்: இவை அனைவரிலுமான சதவீதங்கள், எனவே நான்கு கட்டங்களின் கூடுதல் 100%. ஒரு கட்டத்தை மாற்றி அவற்றைப் பாருங்கள்.",
  "name":"இருவழி அட்டவணையும் சார்பு நிகழ்வெண்ணும்",
  "fsub":"கூட்டு = கட்டம் ÷ மொத்தக் கூடுதல்;  விளிம்பு = நிரை அல்லது நிரல் கூடுதல் ÷ மொத்தக் கூடுதல்;  நிபந்தனை = கட்டம் ÷ அதன் நிரை (அல்லது நிரல்) கூடுதல்",
  "idea":"இருவழி அட்டவணை மக்களை ஒரே நேரத்தில் இரண்டு வகைகளின்படி எண்ணுகிறது. நிரைகளின் நிபந்தனைச் சார்பு நிகழ்வெண்களை ஒப்பிடுங்கள்: வேறுபட்டால் இரண்டு மாறிகளுக்கும் தொடர்பு உண்டு; சமமானால் சார்பற்றவை போலத் தெரியும்.",
  "p.v":"காட்டு","p.a":"மேல்-இடக் கட்டம்","p.b":"மேல்-வலக் கட்டம்","p.c":"கீழ்-இடக் கட்டம்","p.d":"கீழ்-வலக் கட்டம்",
  "ex.sport":"⚽ விளையாட்டும் காலை உணவும்","ex.flu":"💉 காய்ச்சல் தடுப்பூசியும் காய்ச்சலும்","ex.pets":"🐶 7, 8 வகுப்புகளில் செல்லப்பிராணி","ex.travel":"🚲 மாணவர்கள் பள்ளிக்கு வரும் வழி",
  "sport.what":"⚽ மாணவர்கள்: விளையாடுகிறார்களா? காலை உணவு உண்கிறார்களா?","flu.what":"💉 நோயாளிகள்: தடுப்பூசி போட்டார்களா? காய்ச்சல் வந்ததா?","pets.what":"🐶 மாணவர்கள்: எந்த வகுப்பு? செல்லப்பிராணி உண்டா?","travel.what":"🚲 மாணவர்கள்: அருகில் வசிக்கிறார்களா? நடை அல்லது மிதிவண்டி?",
  "sport.r1":"விளையாடுவோர்","sport.r2":"விளையாடாதோர்","sport.c1":"காலை உணவு","sport.c2":"காலை உணவு இல்லை",
  "flu.r1":"தடுப்பூசி போட்டோர்","flu.r2":"தடுப்பூசி இல்லை","flu.c1":"காய்ச்சல் வந்தது","flu.c2":"காய்ச்சல் இல்லை",
  "pets.r1":"7ஆம் வகுப்பு","pets.r2":"8ஆம் வகுப்பு","pets.c1":"செல்லப்பிராணி உண்டு","pets.c2":"இல்லை",
  "travel.r1":"2 km க்குள்","travel.r2":"2 km அல்லது அதிகம்","travel.c1":"நடை அல்லது மிதிவண்டி","travel.c2":"பேருந்து அல்லது கார்",
  "v.n":"மொத்தக் கூடுதல்","v.joint":"கூட்டு: {r}, {c}","v.marg":"விளிம்பு: {r}","v.cond":"{r} இல் {c}","v.all":"அனைவரிலும் {c}","v.assoc":"தொடர்பு?","yes":"உண்டு","no":"இல்லை (சார்பற்றவை போல)","none":"—",
  "t1":"கூட்டுச் சார்பு நிகழ்வெண்: மொத்தம் {N} இல் {a} பேர் '{r1}', '{c1}' இரண்டும்: {a} ÷ {N} = {pj}.",
  "t2":"விளிம்புச் சார்பு நிகழ்வெண்: '{r1}' நிரையின் கூடுதல் {R1}, எனவே {R1} ÷ {N} = {pm}.",
  "t3":"நிபந்தனைச் சார்பு நிகழ்வெண்: '{r1}' இல் {p1} பேர் '{c1}'; '{r2}' இல் {p2} மட்டுமே.",
  "t4.yes":"நிரைகள் {d} சதவீதப் புள்ளிகள் வேறுபடுகின்றன: இரண்டு மாறிகளுக்கும் தொடர்பு உண்டு (காரண உறவு என்று அவசியமில்லை).",
  "t4.no":"நிரைகள் ஏறக்குறையச் சமம் ({p1}, {p2}): தொடர்பு இல்லை — நிரையை அறிந்தாலும் '{c1}' வாய்ப்பு மாறாது. மாறிகள் சார்பற்றவை போலத் தெரிகின்றன.",
  "t5.0":"நிரைகளின் கூடுதல்கள் வேறுபட்டால் ({R1}, {R2}) எண்ணிக்கைகளை ஒப்பிடுவது கடினம். நியாயமாக ஒப்பிட நிரைச் சதவீதங்களைப் பாருங்கள்.",
  "t5.1":"நிரைச் சதவீதங்கள்: ஒவ்வொரு நிரையும் 100 %. கேளுங்கள்: '{r1}' இல் எவ்வளவு பங்கு '{c1}'?",
  "t5.2":"நிரல் சதவீதங்கள்: ஒவ்வொரு நிரலும் 100 %. '{c1}' ஆன {C1} பேரில் எவ்வளவு பங்கு '{r1}'?",
  "t5.3":"மொத்தத்தின் சதவீதங்கள்: நான்கு கட்டங்களும் சேர்ந்து 100 %. இவையே கூட்டுச் சார்பு நிகழ்வெண்கள்.",
  "t6.sport":"கேளுங்கள்: விளையாடுவதற்கும் காலை உணவுக்கும் தொடர்பு உண்டா? உங்கள் வகுப்பைக் கணக்கெடுத்து அட்டவணையை நிரப்புங்கள்.",
  "t6.flu":"மருத்துவர்கள் தடுப்பூசியுடனும் இல்லாமலும் காய்ச்சல் விகிதத்தை ஒப்பிடுகிறார்கள்: {p1}, {p2}. காரணத்தை உறுதிசெய்ய சமவாய்ப்புச் சோதனைகளும் செய்கிறார்கள்.",
  "t6.pets":"7, 8 வகுப்புகளில் செல்லப்பிராணி வைத்திருக்கும் விகிதம் ஏறக்குறையச் சமம் ({p1}, {p2}): வகுப்பும் செல்லப்பிராணியும் சார்பற்றவை போல.",
  "t6.travel":"தொலைவுக்கும் பயண வழிக்கும் வலுவான தொடர்பு: அருகில் வசிப்போரில் பெரும்பாலோர் நடந்து அல்லது மிதிவண்டியில் வருகிறார்கள் ({p1}), தொலைவில் உள்ளோரில் சிலரே ({p2}).",
  "q1":"பலகையில் ({what}): '{r1}': {a} '{c1}', {b} '{c2}'; '{r2}': {c} '{c1}', {d} '{c2}'. ஒவ்வொரு நிரையிலும் '{c1}' பங்கைக் காண்க. தொடர்பு உண்டா?",
  "s1a":"'{r1}' இல்: {a} ÷ {R1} = {p} பேர் '{c1}'","s1y":"வேறுபாடு {d} சதவீதப் புள்ளிகள்: தொடர்பு உண்டு","s1n":"வேறுபாடு {d} சதவீதப் புள்ளிகள் மட்டுமே: தெளிவான தொடர்பு இல்லை",
  "a1y":"{p1}, {p2}: தொடர்பு உண்டு","a1n":"{p1}, {p2}: தெளிவான தொடர்பு இல்லை",
  "q2":"{N} மாணவர்களின் கணக்கெடுப்பில் {R} பேரிடம் கைப்பேசி, {C} பேரிடம் மிதிவண்டி உள்ளது; {a} பேரிடம் இரண்டும். இருவழி அட்டவணையை நிரப்புக.",
  "s2a":"கைப்பேசி உண்டு, மிதிவண்டி இல்லை = {R} − {a} = {b}","s2b":"மிதிவண்டி உண்டு, கைப்பேசி இல்லை = {C} − {a} = {c}","s2c":"இரண்டும் இல்லை = {N} − {a} − {b} − {c} = {d}",
  "q3":"ஓர் இருவழி அட்டவணையின் கட்டங்கள் {a}, {b} (மேல் நிரை), {c}, {d} (கீழ் நிரை). மேல்-இடக் கட்டத்தின் கூட்டு, மேல் நிரையின் விளிம்புச் சார்பு நிகழ்வெண்களைக் காண்க.",
  "s3a":"மொத்தக் கூடுதல் N = {N}","s3b":"கூட்டு: {a} ÷ {N} = {p}","s3c":"விளிம்பு: {R} ÷ {N} = {p}",
  "q4":"காலை வகுப்பு: {a} பேருக்குக் கணிதம் பிடிக்கும், {b} பேருக்குப் பிடிக்காது. மதிய வகுப்பு: {c} பேருக்குப் பிடிக்கும், {d} பேருக்குப் பிடிக்காது. 'வகுப்பு', 'கணிதம் பிடிப்பது' சார்பற்றவையா?",
  "a4i":"இரு வகுப்பிலும் சம பங்கு: சார்பற்றவை","a4d":"பங்குகள் வேறு: சார்பற்றவை அல்ல (தொடர்பு உண்டு)",
  "q5":"கிரிக்கெட்டைத் தேர்ந்த மாணவர்களில் {a} பேர் 9ஆம் வகுப்பு, {c} பேர் 10ஆம் வகுப்பு. கிரிக்கெட் ரசிகர்களில் எத்தனை சதவீதம் 9ஆம் வகுப்பு?","s5":"நிரல் கூடுதல் = {a} + {c} = {t}",
  "c.v0":"எண்ணிக்கைகள்","c.v1":"நிரைச் சதவீதம்","c.v2":"நிரல் சதவீதம்","c.v3":"மொத்தத்தின் சதவீதம்","c.total":"கூடுதல்","c.assoc":"தொடர்பு உண்டு","c.indep":"சார்பற்றவை போல"
 },
 kn:{
   "sw.intro.sport":"{N} ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮೀಕ್ಷೆ ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಎರಡು ರೀತಿಯಲ್ಲಿ ವಿಂಗಡಿಸುತ್ತದೆ: \"{r1}\" ಅಥವಾ \"{r2}\", ಮತ್ತು \"{c1}\" ಅಥವಾ \"{c2}\". 4 ಚೌಕಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಒಂದು ಜೋಡಣೆಯನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.intro.flu":"ಚಿಕಿತ್ಸಾಲಯದ {N} ರೋಗಿಗಳ ಸಮೀಕ್ಷೆ ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಎರಡು ರೀತಿಯಲ್ಲಿ ವಿಂಗಡಿಸುತ್ತದೆ: \"{r1}\" ಅಥವಾ \"{r2}\", ಮತ್ತು \"{c1}\" ಅಥವಾ \"{c2}\". 4 ಚೌಕಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಒಂದು ಜೋಡಣೆಯನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.intro.pets":"{N} ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮೀಕ್ಷೆ ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಎರಡು ರೀತಿಯಲ್ಲಿ ವಿಂಗಡಿಸುತ್ತದೆ: \"{r1}\" ಅಥವಾ \"{r2}\", ಮತ್ತು \"{c1}\" ಅಥವಾ \"{c2}\". 4 ಚೌಕಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಒಂದು ಜೋಡಣೆಯನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.intro.travel":"{N} ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮೀಕ್ಷೆ ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಎರಡು ರೀತಿಯಲ್ಲಿ ವಿಂಗಡಿಸುತ್ತದೆ: \"{r1}\" ಅಥವಾ \"{r2}\", ಮತ್ತು \"{c1}\" ಅಥವಾ \"{c2}\". 4 ಚೌಕಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಒಂದು ಜೋಡಣೆಯನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.intro.other":"{N} ಜನರ ಸಮೀಕ್ಷೆ ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಎರಡು ರೀತಿಯಲ್ಲಿ ವಿಂಗಡಿಸುತ್ತದೆ: \"{r1}\" ಅಥವಾ \"{r2}\", ಮತ್ತು \"{c1}\" ಅಥವಾ \"{c2}\". 4 ಚೌಕಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಒಂದು ಜೋಡಣೆಯನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.empty":"ಪ್ರತಿ ಚೌಕವೂ 0, ಆದ್ದರಿಂದ ಹೋಲಿಸಲು ಯಾರೂ ಇಲ್ಲ. ಒಂದು ಚೌಕದ ಸ್ಲೈಡರ್ ಏರಿಸಿ.","sw.idea":"<b>ದ್ವಿಮುಖ ಕೋಷ್ಟಕ</b> ಗುಂಪುಗಳನ್ನು ನ್ಯಾಯವಾಗಿ ಹೋಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಗುಂಪುಗಳ ಗಾತ್ರ ಬೇರೆ ಬೇರೆ ಇರಬಹುದು, ಆದ್ದರಿಂದ ನೇರ ಎಣಿಕೆಗಳಲ್ಲ, <b>ಶೇಕಡಾಗಳನ್ನು</b> (ಪ್ರತಿ 100 ರಲ್ಲಿ) ಹೋಲಿಸುತ್ತೇವೆ.","sw.row1":"\"{r1}\" ಗುಂಪಿನಲ್ಲಿ: {R} ರಲ್ಲಿ {a} ಜನರು \"{c1}\" ನಲ್ಲಿದ್ದಾರೆ: {a} ÷ {R} × 100 {e} <b>{p}</b>.","sw.row2":"\"{r2}\" ಗುಂಪಿನಲ್ಲಿ: {R} ರಲ್ಲಿ {c} ಜನರು \"{c1}\" ನಲ್ಲಿದ್ದಾರೆ: {e} <b>{p}</b>.","sw.rowNone":"\"{r}\" ಗುಂಪಿನಲ್ಲಿ ಯಾರೂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಆ ಸಾಲಿಗೆ ಶೇಕಡಾ ಇಲ್ಲ (0 ಯಿಂದ ಭಾಗಿಸಲು ಆಗದು).","sw.cmpNone":"ಒಂದು ಸಾಲು ಖಾಲಿ ಇರುವುದರಿಂದ ಗುಂಪುಗಳನ್ನು ಹೋಲಿಸಲು ಆಗದು.","sw.linked":"ಎರಡು ಶೇಕಡಾಗಳ ನಡುವೆ {d} ಅಂಕಗಳ ವ್ಯತ್ಯಾಸ ಇದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ವಿಷಯಗಳು <b>ಸಂಬಂಧಿತ</b>. ಒಂದು ಇನ್ನೊಂದಕ್ಕೆ ಕಾರಣ ಎಂದು ಇದು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ.","sw.notLinked":"ಎರಡು ಶೇಕಡಾಗಳು ಹತ್ತಿರ ಇವೆ, ಆದ್ದರಿಂದ ಎರಡೂ ವಿಷಯಗಳು <b>ಸಂಬಂಧವಿಲ್ಲದವು</b> (ಸ್ವತಂತ್ರ) ಎಂದು ಕಾಣುತ್ತವೆ: ಸಾಲು ಗೊತ್ತಾದರೂ \"{c1}\" ಅವಕಾಶ ಅಷ್ಟೇನೂ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.try0":"ಪ್ರಯತ್ನಿಸಿ: ಪಟ್ಟಿಯಲ್ಲಿ \"→%\" (ಸಾಲಿನ ಶೇಕಡಾ) ಆರಿಸಿ, ಪ್ರತಿ ಸಾಲನ್ನು 100 ರಲ್ಲಿ ನೋಡಿ.","sw.try1":"ಪ್ರಯತ್ನಿಸಿ: ಮೇಲಿನ ಎಡ ಚೌಕವನ್ನು ಬದಲಿಸಿ, ಸಾಲಿನ ಶೇಕಡಾಗಳು ಮತ್ತು \"ಸಂಬಂಧ?\" ಉತ್ತರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.try2":"ಪ್ರಯತ್ನಿಸಿ: ಕಾಲಂ ಶೇಕಡಾಗಳಲ್ಲಿ ಪ್ರತಿ ಕಾಲಂನ ಮೊತ್ತ 100%. ಒಂದು ಚೌಕ ಬದಲಿಸಿ ಅವು ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.try3":"ಪ್ರಯತ್ನಿಸಿ: ಇವು ಎಲ್ಲರ ಶೇಕಡಾಗಳು, ಆದ್ದರಿಂದ ನಾಲ್ಕೂ ಚೌಕಗಳ ಮೊತ್ತ 100%. ಒಂದು ಚೌಕ ಬದಲಿಸಿ ಅವನ್ನು ನೋಡಿ.",
  "name":"ದ್ವಿಮುಖ ಕೋಷ್ಟಕಗಳು ಮತ್ತು ಸಾಪೇಕ್ಷ ಆವರ್ತನ",
  "fsub":"ಜಂಟಿ = ಕೋಶ ÷ ಒಟ್ಟು ಮೊತ್ತ;  ಅಂಚಿನ = ಸಾಲು ಅಥವಾ ಕಾಲಂ ಮೊತ್ತ ÷ ಒಟ್ಟು ಮೊತ್ತ;  ಷರತ್ತುಬದ್ಧ = ಕೋಶ ÷ ಅದರ ಸಾಲಿನ (ಅಥವಾ ಕಾಲಂನ) ಮೊತ್ತ",
  "idea":"ದ್ವಿಮುಖ ಕೋಷ್ಟಕ ಜನರನ್ನು ಒಂದೇ ಬಾರಿಗೆ ಎರಡು ವರ್ಗಗಳ ಪ್ರಕಾರ ಎಣಿಸುತ್ತದೆ. ಸಾಲುಗಳ ಷರತ್ತುಬದ್ಧ ಸಾಪೇಕ್ಷ ಆವರ್ತನಗಳನ್ನು ಹೋಲಿಸಿ: ಬೇರೆಯಾದರೆ ಎರಡು ಚರಗಳಿಗೆ ಸಂಬಂಧವಿದೆ; ಸಮವಾದರೆ ಸ್ವತಂತ್ರವಾಗಿ ಕಾಣುತ್ತವೆ.",
  "p.v":"ತೋರಿಸಿ","p.a":"ಮೇಲಿನ-ಎಡ ಕೋಶ","p.b":"ಮೇಲಿನ-ಬಲ ಕೋಶ","p.c":"ಕೆಳಗಿನ-ಎಡ ಕೋಶ","p.d":"ಕೆಳಗಿನ-ಬಲ ಕೋಶ",
  "ex.sport":"⚽ ಕ್ರೀಡೆ ಮತ್ತು ಉಪಹಾರ","ex.flu":"💉 ಜ್ವರದ ಲಸಿಕೆ ಮತ್ತು ಜ್ವರ","ex.pets":"🐶 7, 8ನೇ ತರಗತಿಯಲ್ಲಿ ಸಾಕುಪ್ರಾಣಿ","ex.travel":"🚲 ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲೆಗೆ ಬರುವ ಬಗೆ",
  "sport.what":"⚽ ವಿದ್ಯಾರ್ಥಿಗಳು: ಕ್ರೀಡೆ ಆಡುತ್ತಾರೆಯೇ? ಉಪಹಾರ ಮಾಡುತ್ತಾರೆಯೇ?","flu.what":"💉 ರೋಗಿಗಳು: ಲಸಿಕೆ ಪಡೆದರೇ? ಜ್ವರ ಬಂತೇ?","pets.what":"🐶 ವಿದ್ಯಾರ್ಥಿಗಳು: ಯಾವ ತರಗತಿ? ಸಾಕುಪ್ರಾಣಿ ಇದೆಯೇ?","travel.what":"🚲 ವಿದ್ಯಾರ್ಥಿಗಳು: ಹತ್ತಿರ ವಾಸವೇ? ನಡಿಗೆ ಅಥವಾ ಸೈಕಲ್?",
  "sport.r1":"ಆಡುತ್ತಾರೆ","sport.r2":"ಆಡುವುದಿಲ್ಲ","sport.c1":"ಉಪಹಾರ","sport.c2":"ಉಪಹಾರ ಇಲ್ಲ",
  "flu.r1":"ಲಸಿಕೆ ಪಡೆದವರು","flu.r2":"ಲಸಿಕೆ ಇಲ್ಲ","flu.c1":"ಜ್ವರ ಬಂತು","flu.c2":"ಜ್ವರ ಇಲ್ಲ",
  "pets.r1":"7ನೇ ತರಗತಿ","pets.r2":"8ನೇ ತರಗತಿ","pets.c1":"ಸಾಕುಪ್ರಾಣಿ ಇದೆ","pets.c2":"ಇಲ್ಲ",
  "travel.r1":"2 km ಒಳಗೆ","travel.r2":"2 km ಅಥವಾ ಹೆಚ್ಚು","travel.c1":"ನಡಿಗೆ ಅಥವಾ ಸೈಕಲ್","travel.c2":"ಬಸ್ ಅಥವಾ ಕಾರು",
  "v.n":"ಒಟ್ಟು ಮೊತ್ತ","v.joint":"ಜಂಟಿ: {r} ಮತ್ತು {c}","v.marg":"ಅಂಚಿನ: {r}","v.cond":"{r} ರಲ್ಲಿ {c}","v.all":"ಎಲ್ಲರಲ್ಲಿ {c}","v.assoc":"ಸಂಬಂಧ?","yes":"ಇದೆ","no":"ಇಲ್ಲ (ಸ್ವತಂತ್ರವಾಗಿ ಕಾಣುತ್ತವೆ)","none":"—",
  "t1":"ಜಂಟಿ ಸಾಪೇಕ್ಷ ಆವರ್ತನ: ಒಟ್ಟು {N} ರಲ್ಲಿ {a} ಜನ '{r1}' ಮತ್ತು '{c1}' ಎರಡೂ: {a} ÷ {N} = {pj}.",
  "t2":"ಅಂಚಿನ ಸಾಪೇಕ್ಷ ಆವರ್ತನ: '{r1}' ಸಾಲಿನ ಮೊತ್ತ {R1}, ಆದ್ದರಿಂದ {R1} ÷ {N} = {pm}.",
  "t3":"ಷರತ್ತುಬದ್ಧ ಸಾಪೇಕ್ಷ ಆವರ್ತನ: '{r1}' ರಲ್ಲಿ {p1} ಜನ '{c1}'; '{r2}' ರಲ್ಲಿ ಕೇವಲ {p2}.",
  "t4.yes":"ಸಾಲುಗಳು {d} ಶೇಕಡಾ ಅಂಕಗಳಷ್ಟು ಬೇರೆ: ಎರಡು ಚರಗಳಿಗೆ ಸಂಬಂಧವಿದೆ (ಕಾರಣ ಸಂಬಂಧವೇ ಆಗಬೇಕಿಲ್ಲ).",
  "t4.no":"ಸಾಲುಗಳು ಸುಮಾರು ಸಮ ({p1} ಮತ್ತು {p2}): ಸಂಬಂಧವಿಲ್ಲ — ಸಾಲು ತಿಳಿದರೂ '{c1}' ಸಂಭವನೀಯತೆ ಬದಲಾಗದು. ಚರಗಳು ಸ್ವತಂತ್ರವಾಗಿ ಕಾಣುತ್ತವೆ.",
  "t5.0":"ಸಾಲುಗಳ ಮೊತ್ತಗಳು ಬೇರೆಯಾದರೆ ({R1} ಮತ್ತು {R2}) ಎಣಿಕೆಗಳನ್ನು ಹೋಲಿಸುವುದು ಕಷ್ಟ. ನ್ಯಾಯವಾಗಿ ಹೋಲಿಸಲು ಸಾಲು ಶೇಕಡಾ ನೋಡಿ.",
  "t5.1":"ಸಾಲು ಶೇಕಡಾ: ಪ್ರತಿ ಸಾಲು 100 %. ಕೇಳಿ: '{r1}' ರಲ್ಲಿ ಎಷ್ಟು ಭಾಗ '{c1}'?",
  "t5.2":"ಕಾಲಂ ಶೇಕಡಾ: ಪ್ರತಿ ಕಾಲಂ 100 %. '{c1}' ಆದ {C1} ಜನರಲ್ಲಿ ಎಷ್ಟು ಭಾಗ '{r1}'?",
  "t5.3":"ಒಟ್ಟು ಮೊತ್ತದ ಶೇಕಡಾ: ನಾಲ್ಕು ಕೋಶಗಳು ಸೇರಿ 100 %. ಇವೇ ಜಂಟಿ ಸಾಪೇಕ್ಷ ಆವರ್ತನಗಳು.",
  "t6.sport":"ಕೇಳಿ: ಕ್ರೀಡೆ ಆಡುವುದಕ್ಕೂ ಉಪಹಾರಕ್ಕೂ ಸಂಬಂಧವಿದೆಯೇ? ನಿಮ್ಮ ತರಗತಿಯ ಸಮೀಕ್ಷೆ ಮಾಡಿ ಕೋಷ್ಟಕ ತುಂಬಿ.",
  "t6.flu":"ವೈದ್ಯರು ಲಸಿಕೆ ಇದ್ದಾಗ ಮತ್ತು ಇಲ್ಲದಾಗ ಜ್ವರದ ದರ ಹೋಲಿಸುತ್ತಾರೆ: {p1} ಮತ್ತು {p2}. ಕಾರಣ ಖಚಿತಪಡಿಸಲು ಯಾದೃಚ್ಛಿಕ ಪರೀಕ್ಷೆಗಳನ್ನೂ ಮಾಡುತ್ತಾರೆ.",
  "t6.pets":"7, 8ನೇ ತರಗತಿಗಳಲ್ಲಿ ಸಾಕುಪ್ರಾಣಿ ದರ ಸುಮಾರು ಸಮ ({p1} ಮತ್ತು {p2}): ತರಗತಿ ಮತ್ತು ಸಾಕುಪ್ರಾಣಿ ಸ್ವತಂತ್ರವಾಗಿ ಕಾಣುತ್ತವೆ.",
  "t6.travel":"ದೂರ ಮತ್ತು ಪ್ರಯಾಣದ ಬಗೆಗೆ ಬಲವಾದ ಸಂಬಂಧ: ಹತ್ತಿರದವರಲ್ಲಿ ಹೆಚ್ಚಿನವರು ನಡೆದು ಅಥವಾ ಸೈಕಲ್‌ನಲ್ಲಿ ಬರುತ್ತಾರೆ ({p1}), ದೂರದವರಲ್ಲಿ ಕೆಲವರು ಮಾತ್ರ ({p2}).",
  "q1":"ಫಲಕದಲ್ಲಿ ({what}): '{r1}': {a} '{c1}', {b} '{c2}'; '{r2}': {c} '{c1}', {d} '{c2}'. ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ '{c1}' ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ. ಸಂಬಂಧವಿದೆಯೇ?",
  "s1a":"'{r1}' ರಲ್ಲಿ: {a} ÷ {R1} = {p} ಜನ '{c1}'","s1y":"ವ್ಯತ್ಯಾಸ {d} ಶೇಕಡಾ ಅಂಕಗಳು: ಸಂಬಂಧವಿದೆ","s1n":"ವ್ಯತ್ಯಾಸ ಕೇವಲ {d} ಶೇಕಡಾ ಅಂಕಗಳು: ಸ್ಪಷ್ಟ ಸಂಬಂಧವಿಲ್ಲ",
  "a1y":"{p1} ಮತ್ತು {p2}: ಸಂಬಂಧವಿದೆ","a1n":"{p1} ಮತ್ತು {p2}: ಸ್ಪಷ್ಟ ಸಂಬಂಧವಿಲ್ಲ",
  "q2":"{N} ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮೀಕ್ಷೆಯಲ್ಲಿ {R} ಜನರಿಗೆ ಫೋನ್, {C} ಜನರಿಗೆ ಸೈಕಲ್ ಇದೆ; {a} ಜನರಿಗೆ ಎರಡೂ ಇವೆ. ದ್ವಿಮುಖ ಕೋಷ್ಟಕ ತುಂಬಿ.",
  "s2a":"ಫೋನ್ ಇದೆ, ಸೈಕಲ್ ಇಲ್ಲ = {R} − {a} = {b}","s2b":"ಸೈಕಲ್ ಇದೆ, ಫೋನ್ ಇಲ್ಲ = {C} − {a} = {c}","s2c":"ಎರಡೂ ಇಲ್ಲ = {N} − {a} − {b} − {c} = {d}",
  "q3":"ಒಂದು ದ್ವಿಮುಖ ಕೋಷ್ಟಕದ ಕೋಶಗಳು {a}, {b} (ಮೇಲಿನ ಸಾಲು) ಮತ್ತು {c}, {d} (ಕೆಳಗಿನ ಸಾಲು). ಮೇಲಿನ-ಎಡ ಕೋಶದ ಜಂಟಿ ಮತ್ತು ಮೇಲಿನ ಸಾಲಿನ ಅಂಚಿನ ಸಾಪೇಕ್ಷ ಆವರ್ತನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಒಟ್ಟು ಮೊತ್ತ N = {N}","s3b":"ಜಂಟಿ: {a} ÷ {N} = {p}","s3c":"ಅಂಚಿನ: {R} ÷ {N} = {p}",
  "q4":"ಬೆಳಗಿನ ತರಗತಿ: {a} ಜನರಿಗೆ ಗಣಿತ ಇಷ್ಟ, {b} ಜನರಿಗೆ ಇಲ್ಲ. ಮಧ್ಯಾಹ್ನದ ತರಗತಿ: {c} ಜನರಿಗೆ ಇಷ್ಟ, {d} ಜನರಿಗೆ ಇಲ್ಲ. 'ತರಗತಿ' ಮತ್ತು 'ಗಣಿತ ಇಷ್ಟ' ಸ್ವತಂತ್ರವೇ?",
  "a4i":"ಎರಡೂ ತರಗತಿಗಳಲ್ಲಿ ಸಮ ಭಾಗ: ಸ್ವತಂತ್ರ","a4d":"ಭಾಗಗಳು ಬೇರೆ: ಸ್ವತಂತ್ರವಲ್ಲ (ಸಂಬಂಧವಿದೆ)",
  "q5":"ಕ್ರಿಕೆಟ್ ಆಯ್ದ ವಿದ್ಯಾರ್ಥಿಗಳಲ್ಲಿ {a} ಜನ 9ನೇ ತರಗತಿ, {c} ಜನ 10ನೇ ತರಗತಿ. ಕ್ರಿಕೆಟ್ ಅಭಿಮಾನಿಗಳಲ್ಲಿ ಎಷ್ಟು ಶೇಕಡಾ 9ನೇ ತರಗತಿ?","s5":"ಕಾಲಂ ಮೊತ್ತ = {a} + {c} = {t}",
  "c.v0":"ಎಣಿಕೆಗಳು","c.v1":"ಸಾಲು ಶೇಕಡಾ","c.v2":"ಕಾಲಂ ಶೇಕಡಾ","c.v3":"ಒಟ್ಟಿನ ಶೇಕಡಾ","c.total":"ಮೊತ್ತ","c.assoc":"ಸಂಬಂಧವಿದೆ","c.indep":"ಸ್ವತಂತ್ರವಾಗಿ ಕಾಣುತ್ತವೆ"
 }
},
kw:{
  en:{law:["two-way table","two way table","two-way frequency","contingency table","relative frequency","joint frequency","marginal","conditional relative","association"],
    ex:{sport:["plays a sport","breakfast"],flu:["flu shot","flu cases","vaccinat"],pets:["pet owners","owns a pet","pets"],travel:["travel to school","walk or cycle","near or far"]},
    vcnt:["counts"],vrow:["row relative","row percent","row %"],vcol:["column relative","column percent","column %"],vtot:["of total","of the total","total percent"],param:{a:["top-left"]}},
  es:{law:["tabla de doble entrada","frecuencia relativa","frecuencia conjunta","frecuencia marginal","condicional","asociación"],
    ex:{sport:["deporte","desayuna"],flu:["vacuna de la gripe","gripe"],pets:["mascota","mascotas"],travel:["cómo van a la escuela","a pie o en bici"]},
    vcnt:["conteos"],vrow:["por fila"],vcol:["por columna"],vtot:["del total"],param:{a:["arriba izquierda"]}},
  hi:{law:["द्वि-मार्गी सारणी","सापेक्ष बारंबारता","संयुक्त बारंबारता","सीमांत","सप्रतिबंध"],
    ex:{sport:["खेल और नाश्ता","नाश्ता"],flu:["फ्लू"],pets:["पालतू"],travel:["स्कूल कैसे आते","पैदल या साइकिल"]},
    vcnt:["गिनती"],vrow:["पंक्ति प्रतिशत"],vcol:["स्तंभ प्रतिशत"],vtot:["कुल का प्रतिशत"],param:{a:["ऊपर-बायाँ"]}},
  te:{law:["ద్విమార్గ పట్టిక","సాపేక్ష పౌనఃపున్యం","ఉమ్మడి పౌనఃపున్యం","అంచు పౌనఃపున్యం","నియత"],
    ex:{sport:["ఆటలు","అల్పాహారం"],flu:["ఫ్లూ"],pets:["పెంపుడు జంతువు"],travel:["బడికి ప్రయాణ విధానం","నడక లేదా సైకిల్"]},
    vcnt:["లెక్కలు"],vrow:["అడ్డువరుస శాతం"],vcol:["నిలువువరుస శాతం"],vtot:["మొత్తంలో శాతం"],param:{a:["పై-ఎడమ"]}},
  ta:{law:["இருவழி அட்டவணை","சார்பு நிகழ்வெண்","கூட்டு நிகழ்வெண்","விளிம்பு நிகழ்வெண்","நிபந்தனை"],
    ex:{sport:["விளையாட்டும் காலை உணவும்","காலை உணவு"],flu:["காய்ச்சல் தடுப்பூசி"],pets:["செல்லப்பிராணி"],travel:["பள்ளிக்குப் பயணம்","நடை அல்லது மிதிவண்டி"]},
    vcnt:["எண்ணிக்கைகள்"],vrow:["நிரைச் சதவீதம்"],vcol:["நிரல் சதவீதம்"],vtot:["மொத்தத்தின் சதவீதம்"],param:{a:["மேல்-இட"]}},
  kn:{law:["ದ್ವಿಮುಖ ಕೋಷ್ಟಕ","ಸಾಪೇಕ್ಷ ಆವರ್ತನ","ಜಂಟಿ ಆವರ್ತನ","ಅಂಚಿನ ಆವರ್ತನ","ಷರತ್ತುಬದ್ಧ"],
    ex:{sport:["ಕ್ರೀಡೆ ಮತ್ತು ಉಪಹಾರ","ಉಪಹಾರ"],flu:["ಜ್ವರದ ಲಸಿಕೆ","ಲಸಿಕೆ"],pets:["ಸಾಕುಪ್ರಾಣಿ"],travel:["ಶಾಲೆಗೆ ಬರುವ ಬಗೆ","ನಡಿಗೆ ಅಥವಾ ಸೈಕಲ್"]},
    vcnt:["ಎಣಿಕೆಗಳು"],vrow:["ಸಾಲು ಶೇಕಡಾ"],vcol:["ಕಾಲಂ ಶೇಕಡಾ"],vtot:["ಒಟ್ಟಿನ ಶೇಕಡಾ"],param:{a:["ಮೇಲಿನ-ಎಡ"]}}
}
});
})(window.TB);
