// Chi-Square Test (goodness of fit for genetic crosses; 2 × 2 independence) — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='chisquare', tx=TB.tr(ID);
const MODES=['3 : 1','9 : 3 : 3 : 1','1 : 1','2 × 2'], W=[[3,1],[9,3,3,1],[1,1],null], LAB=[['A_','aa'],['A_ B_','A_ bb','aa B_','aa bb'],['Aa','aa'],['1·1','1·2','2·1','2·2']], CRIT=[3.841,5.991,7.815];
// p-value of a chi-square statistic for 1, 2 or 3 degrees of freedom (closed forms)
const erfc=x=>{ const t=1/(1+0.3275911*x), y=t*(0.254829592+t*(-0.284496736+t*(1.421413741+t*(-1.453152027+t*1.061405429)))); return y*Math.exp(-x*x); };
const pval=(x,df)=>x<=0?1:df===1?erfc(Math.sqrt(x/2)):df===2?Math.exp(-x/2):erfc(Math.sqrt(x/2))+Math.sqrt(2*x/Math.PI)*Math.exp(-x/2);
const dens=(x,df)=>x<=0?0:df===1?Math.exp(-x/2)/Math.sqrt(2*Math.PI*x):df===2?0.5*Math.exp(-x/2):Math.sqrt(x)*Math.exp(-x/2)/Math.sqrt(2*Math.PI);
function chi(m,o){ let E, O, df;
  if(m===3){ O=o.slice(0,4); const N=O[0]+O[1]+O[2]+O[3], R=[O[0]+O[1],O[2]+O[3]], C=[O[0]+O[2],O[1]+O[3]]; E=[R[0]*C[0],R[0]*C[1],R[1]*C[0],R[1]*C[1]].map(v=>N>0?v/N:0); df=1; }
  else { const w=W[m], sw=w.reduce((a,b)=>a+b,0); O=o.slice(0,w.length); const N=O.reduce((a,b)=>a+b,0); E=w.map(v=>N*v/sw); df=w.length-1; }
  const parts=O.map((v,i)=>E[i]>0?(v-E[i])*(v-E[i])/E[i]:0), X=parts.reduce((a,b)=>a+b,0);
  return {O,E,parts,X,df,crit:CRIT[df-1],p:pval(X,df),N:O.reduce((a,b)=>a+b,0)}; }
function calc(p){ const m=Math.max(0,MODES.indexOf(p.m)), o=[p.o1,p.o2,p.o3,p.o4].map(v=>Math.max(0,Math.round(+v||0)));
  return Object.assign({m,o,lab:LAB[m]},chi(m,o)); }
const pTxt=p=>p<0.001?'< 0.001':fmt(p,3);
TB.topic({
id:ID, subj:'bio', ord:73, short:"χ² = Σ (O − E)² ÷ E",
hint:[],
route:[{re:'chi[- ]?squared?|χ²|χ2|goodness of fit|chi[- ]?cuadrado|bondad de ajuste', s:14},{kw:'chx', s:12}],
formula:'χ² = Σ (O − E)² ÷ E &nbsp;·&nbsp; df = categories − 1 (2 × 2 table: df = 1) &nbsp;·&nbsp; reject the model if χ² &gt; critical value (p &lt; 0.05)',
params:{ m:{l:'p.m',choice:MODES}, o1:{l:'p.o1',u:'',min:0,max:10000,step:1}, o2:{l:'p.o2',u:'',min:0,max:10000,step:1}, o3:{l:'p.o3',u:'',min:0,max:10000,step:1}, o4:{l:'p.o4',u:'',min:0,max:10000,step:1} },
examples:[
  {id:'pea',set:{m:'3 : 1',o1:5474,o2:1850,o3:0,o4:0}},
  {id:'dihybrid',set:{m:'9 : 3 : 3 : 1',o1:315,o2:108,o3:101,o4:32}},
  {id:'corn',set:{m:'1 : 1',o1:260,o2:240,o3:0,o4:0}},
  {id:'flies',set:{m:'3 : 1',o1:690,o2:310,o3:0,o4:0}},
  {id:'survey',set:{m:'2 × 2',o1:30,o2:20,o3:15,o4:35}}
],
calc,
vals(p,r,ex){ const v=r.O.map((o,i)=>[r.lab[i],tx('v.oe',{o:o,e:fmt(r.E[i],1)})]); v.push(['χ²',fmt(r.X,2)],[tx('v.df'),String(r.df)],[tx('v.crit'),fmt(r.crit,2)],['p',pTxt(r.p)],[tx('v.dec'),tx(r.X>r.crit?'rej':'fit')]); return v; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], f2=v=>fmt(v,2), cnt=r.O.map((o,i)=>`${r.lab[i]}: ${fmt(o)}`).join(', '), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and labels are filled in with {placeholders}.
  const lab=r.m===3?' '+S('labRC'):ex.id==='pea'?' '+S('labPea'):'';
  out.push((['pea','dihybrid','corn','flies','survey'].includes(ex.id)?S(ex.id):'')+' '+S('counts',{lab,cnt,N:fmt(r.N)})+' '+(r.m===3?S('model3'):S('model',{mode:MODES[r.m]})));
  out.push(S('chi'));
  if(r.N===0){ out.push(S('zero')); out.push(S('tryZero')); return out; }
  out.push(S('exp',{list:r.E.map((e,i)=>`${r.lab[i]} ${fmt(e,1)}`).join(', ')}));
  const sum=r.parts.reduce((a,v)=>a+(+v.toFixed(2)),0);
  out.push(S('sum',{parts:r.parts.map(f2).join(' + '),eq:Math.abs(sum-(+r.X.toFixed(2)))<0.005?'=':'≈',X:f2(r.X)}));
  out.push(S((r.X>r.crit?'rej':'fit')+(r.df>1?'N':'1'),{df:r.df,crit:f2(r.crit),X:f2(r.X)}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx(r.m===3?'t1t':'t1',{n:r.N,list:r.E.map((e,i)=>r.lab[i]+' '+fmt(e,1)).join(', ')}),tx('t2',{x:fmt(r.X,2),df:r.df,c:fmt(r.crit,2),p:pTxt(r.p)}),tx(r.X>r.crit?(r.m===3?'t3rt':'t3r'):(r.m===3?'t3ft':'t3f')),tx('t4'),tx('x.'+ex.id)]; },
draw(c,W0,H,p,r,t,ex){
  sky(c,W0,H); const g=t>=999?1:clamp((t%6)/2.5,0,1);
  c.fillStyle=THEME.panel; rr(c,16,16,452,420,14); c.fill(); rr(c,484,16,460,420,14); c.fill();
  // observed (filled) vs expected (outline) bars
  const k=r.O.length, mx=Math.max(1,...r.O,...r.E), bw=Math.min(70,300/k), y0=370;
  label(c,tx('c.oe'),242,36,THEME.ink,14);
  r.O.forEach((o,i)=>{ const x=60+i*(380/k), ho=o/mx*290*g, he=r.E[i]/mx*290; c.fillStyle=THEME.vel; c.fillRect(x,y0-ho,bw*0.5,ho); c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([6,4]); c.strokeRect(x+bw*0.5,y0-he,bw*0.5,he); c.setLineDash([]);
    label(c,r.lab[i],x+bw/2,y0+18,THEME.ink,13); label(c,String(o),x+bw*0.25,Math.max(60,y0-ho-14),THEME.vel,12); label(c,fmt(r.E[i],0),x+bw*0.75,Math.max(84,y0-he-14),THEME.gold,12); });
  c.fillStyle=THEME.vel; c.fillRect(40,404,14,14); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx('c.obs'),58,411,150);
  c.strokeStyle=THEME.gold; c.strokeRect(220,404,14,14); c.fillText(tx('c.exp'),238,411,200);
  // chi-square curve, critical region, statistic
  const X0=520, X1=920, Y0=370, xmax=Math.max(r.crit*2.2,r.X*1.15,4), X=x=>X0+x/xmax*(X1-X0), dm=r.df===1?1.2:0.55, Y=d=>Y0-clamp(d/dm,0,1)*260;
  c.fillStyle='rgba(255,95,168,0.25)'; c.beginPath(); c.moveTo(X(r.crit),Y0); for(let x=r.crit;x<=xmax;x+=xmax/120) c.lineTo(X(x),Y(dens(x,r.df))); c.lineTo(X1,Y0); c.closePath(); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); for(let i=1;i<=200;i++){ const x=i/200*xmax*g; const yy=Y(dens(x,r.df)); if(i===1) c.moveTo(X(x),yy); else c.lineTo(X(x),yy); } c.stroke();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y0); c.lineTo(X1,Y0); c.stroke();
  c.strokeStyle=THEME.force; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(r.crit),110); c.lineTo(X(r.crit),Y0); c.stroke(); c.setLineDash([]);
  label(c,tx('c.crit')+' '+fmt(r.crit,2),X(r.crit),96,THEME.force,13);
  const xs=X(Math.min(r.X,xmax)); c.fillStyle=r.X>r.crit?THEME.force:THEME.good; c.beginPath(); c.moveTo(xs,Y0); c.lineTo(xs-10,Y0+18); c.lineTo(xs+10,Y0+18); c.closePath(); c.fill();
  label(c,'χ² = '+fmt(r.X,2),xs,Y0+34,r.X>r.crit?THEME.force:THEME.good,14); label(c,'df = '+r.df,714,36,THEME.ink,14);
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=THEME.ink; c.font='900 22px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText('χ² = '+fmt(r.X,2)+' · df = '+r.df+' · p = '+pTxt(r.p)+' → '+tx(r.X>r.crit?'rej':'fit'),480,486,900);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:MODES[r.m],list:r.O.map((o,i)=>r.lab[i]+' '+o).join(', ')}),steps:[tx('s1a',{list:r.E.map((e,i)=>r.lab[i]+' '+fmt(e,1)).join(', ')}),'χ² = '+r.parts.map(v=>fmt(v,2)).join(' + ')+' = '+fmt(r.X,2),tx('s1c',{df:r.df,c:fmt(r.crit,2)})],ans:'χ² = '+fmt(r.X,2)+'; '+tx(r.X>r.crit?'rej':'fit')};
  const N2=pick([400,800,1200]), d2=pick([-30,-12,10,24,40]), a2=N2*0.75+d2, b2=N2-a2, X2=d2*d2/(N2*0.75)+d2*d2/(N2*0.25);
  const q2={q:tx('q2',{a:a2,b:b2}),steps:['E = '+fmt(N2*0.75,0)+', '+fmt(N2*0.25,0),'χ² = '+d2+'² ÷ '+fmt(N2*0.75,0)+' + '+d2+'² ÷ '+fmt(N2*0.25,0)+' = '+fmt(X2,2),tx('s1c',{df:1,c:'3.84'})],ans:'χ² = '+fmt(X2,2)+'; '+tx(X2>3.841?'rej':'fit')};
  const k3=rint(2,4); const q3={q:tx('q3',{k:k3}),steps:['df = '+k3+' − 1 = '+(k3-1),tx('s3b')],ans:'df = '+(k3-1)+', '+fmt(CRIT[k3-2],2)};
  const R4=pick([40,50,60]), C4=pick([30,45,70]), N4=100;
  const q4={q:tx('q4',{r:R4,c:C4,n:N4}),steps:['E = '+tx('row')+' × '+tx('col')+' ÷ N','E = '+R4+' × '+C4+' ÷ '+N4],ans:'E = '+fmt(R4*C4/N4,1)};
  const p5=pick([0.01,0.03,0.2,0.6]);
  const q5={q:tx('q5',{p:p5}),steps:[tx('s5a'),p5<0.05?'p < 0.05':'p ≥ 0.05'],ans:tx(p5<0.05?'rej':'fit')};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  if(/9\s*:\s*3\s*:\s*3\s*:\s*1/.test(q)) setP('m',MODES[1]); else if(/3\s*:\s*1/.test(q)) setP('m',MODES[0]); else if(/1\s*:\s*1/.test(q)) setP('m',MODES[2]); else if(/2\s*[x×]\s*2/.test(q)||has(q,KW.indep)) setP('m',MODES[3]);
  const ratio=new Set(); (q.match(/\d+(\s*:\s*\d+)+|2\s*[x×]\s*2/g)||[]).forEach(s=>s.match(/\d+/g).forEach(d=>ratio.add(+d)));
  const free=nums.filter(n=>!n.kind&&!(ratio.has(n.v)&&n.v<=9)); free.slice(0,4).forEach((n,i)=>{ n.kind='used'; setP('o'+(i+1),n.v); });
  nums.forEach(n=>{ if(!n.kind) n.kind='used'; }); },
tests:[
  ["en","chi-square test on Mendel's peas: 5474 round and 1850 wrinkled, 3:1","pea",{"m":"3 : 1","o1":5474,"o2":1850}],
  ["en","dihybrid cross 9:3:3:1 chi-square: 315, 108, 101, 32","dihybrid",{"m":"9 : 3 : 3 : 1","o1":315,"o2":108,"o3":101,"o4":32}],
  ["en","test cross of corn kernels 1:1, goodness of fit: 260 purple 240 yellow","corn",{"m":"1 : 1","o1":260,"o2":240}],
  ["en","fruit flies in the lab: 690 red eyes and 310 white eyes, chi-square for 3:1","flies",{"m":"3 : 1","o1":690,"o2":310}],
  ["en","chi-square test of independence for a school survey, 2x2 table: 30, 20, 15, 35","survey",{"m":"2 × 2","o1":30,"o2":20,"o3":15,"o4":35}],
  ["es","prueba de chi cuadrado con guisantes de Mendel: 5474 y 1850, 3:1","pea",{"m":"3 : 1","o1":5474,"o2":1850}],
  ["es","chi cuadrado de independencia en una encuesta escolar 2x2","survey",{"m":"2 × 2"}],
  ["hi","काई वर्ग परीक्षण: मटर 5474 गोल, 1850 झुर्रीदार, 3:1","pea",{"m":"3 : 1","o1":5474,"o2":1850}],
  ["hi","द्विसंकर संकरण 9:3:3:1 का काई वर्ग परीक्षण","dihybrid",{"m":"9 : 3 : 3 : 1"}],
  ["te","కై వర్గ పరీక్ష: బఠానీలు 5474 గుండ్రని, 1850 ముడతలు, 3:1","pea",{"m":"3 : 1","o1":5474,"o2":1850}],
  ["te","మొక్కజొన్న పరీక్షా సంకరణం 1:1 కై వర్గ పరీక్ష","corn",{"m":"1 : 1"}],
  ["ta","கை வர்க்கச் சோதனை: பட்டாணி 5474 உருண்டை, 1850 சுருங்கிய, 3:1","pea",{"m":"3 : 1","o1":5474,"o2":1850}],
  ["ta","பழ ஈக்கள் 690 சிவப்புக் கண், 310 வெள்ளைக் கண்: கை வர்க்கச் சோதனை 3:1","flies",{"m":"3 : 1","o1":690,"o2":310}],
  ["kn","ಕೈ ವರ್ಗ ಪರೀಕ್ಷೆ: ಬಟಾಣಿ 5474 ದುಂಡು, 1850 ಸುಕ್ಕು, 3:1","pea",{"m":"3 : 1","o1":5474,"o2":1850}],
  ["kn","ಶಾಲಾ ಸಮೀಕ್ಷೆಯ 2x2 ಕೋಷ್ಟಕ: ಕೈ ವರ್ಗ ಸ್ವಾತಂತ್ರ್ಯ ಪರೀಕ್ಷೆ","survey",{"m":"2 × 2"}]
],
i18n:{
 en:{
  "sw.labRC":"(1·2 means row 1, column 2)","sw.labPea":"(A_ = round, aa = wrinkled)","sw.pea":"Mendel counted pea seeds.","sw.dihybrid":"Mendel counted peas of 4 kinds.","sw.corn":"A farmer counts corn kernels from a test cross.","sw.flies":"A school lab counts fruit flies.","sw.survey":"A school survey asks students about sport (rows) and sleep (columns).","sw.counts":"Counts{lab}: {cnt}. Total: {N}.","sw.model3":"The model says sport and sleep are not linked.","sw.model":"The model says the ratio should be {mode}.","sw.chi":"Real counts never match a model exactly. The <b>chi-square test</b> (χ²) measures the gap between the counts and the model, and asks: could luck explain it?","sw.zero":"All counts are 0, so there is nothing to test yet.","sw.tryZero":"Try it: drag the count sliders up and watch the blue bars (observed) and gold bars (expected) appear.","sw.exp":"Expected if the model is right: {list}.","sw.sum":"For each group: (observed − expected)² ÷ expected. Add them up: {parts} {eq} <b>{X}</b>. This total is χ².","sw.rej1":"The cut-off for {df} degree of freedom is {crit}. {X} is bigger, so the gap is too big to be luck: <b>reject the model</b>.","sw.rejN":"The cut-off for {df} degrees of freedom is {crit}. {X} is bigger, so the gap is too big to be luck: <b>reject the model</b>.","sw.fit1":"The cut-off for {df} degree of freedom is {crit}. {X} is smaller, so the gap is just chance: the model <b>fits</b>.","sw.fitN":"The cut-off for {df} degrees of freedom is {crit}. {X} is smaller, so the gap is just chance: the model <b>fits</b>.","sw.try":"Try it: make one count much bigger and watch χ² pass the red \"critical\" line on the graph.",
  "name":"Chi-Square Test: Genetic Crosses & 2 × 2 Tables",
  "fsub":"compare observed counts O with the counts E expected from a model (3 : 1, 9 : 3 : 3 : 1, 1 : 1, or no link in a 2 × 2 table)",
  "idea":"Real counts never match a ratio exactly. The chi-square statistic adds up (O − E)² ÷ E over all categories to measure how far the data are from the model. Compare it with the critical value for the degrees of freedom (df = categories − 1; a 2 × 2 table has df = 1): if χ² is smaller (p ≥ 0.05) the differences can be put down to chance and the model fits; if it is larger (p < 0.05), reject the model.",
  "p.m":"model","p.o1":"count 1","p.o2":"count 2","p.o3":"count 3","p.o4":"count 4",
  "ex.pea":"🌱 Mendel's peas: round and wrinkled","ex.dihybrid":"🟡 Dihybrid peas: 9 : 3 : 3 : 1","ex.corn":"🌽 Corn test cross (farm)","ex.flies":"🪰 Fruit flies in a school lab","ex.survey":"📋 School survey: sport and sleep (2 × 2)",
  "v.oe":"O = {o}, E = {e}","v.df":"degrees of freedom","v.crit":"critical value (p = 0.05)","v.dec":"decision",
  "fit":"fits the model (p ≥ 0.05)","rej":"reject the model (p < 0.05)",
  "t1":"{n} counted, so the model expects {list}.","t1t":"{n} counted; if the two variables are not linked, the table expects {list}.",
  "t2":"χ² = Σ (O − E)² ÷ E = {x} with df = {df}; the critical value is {c} and p = {p}.",
  "t3f":"χ² is below the critical value: the differences are small enough to be chance, so the data fit the model.",
  "t3r":"χ² is above the critical value: differences this big would happen by chance less than 5 % of the time, so reject the model.",
  "t3ft":"χ² is below the critical value: no evidence that the two variables are linked.",
  "t3rt":"χ² is above the critical value: the two variables appear to be linked (not independent).",
  "t4":"Ask: if the data 'fit', have we proved the model is true? (No: we only failed to find evidence against it.)",
  "x.pea":"Mendel counted 5474 round and 1850 wrinkled seeds: 2.96 : 1, very close to 3 : 1.",
  "x.dihybrid":"Mendel's two-trait cross gave 315 : 108 : 101 : 32, close to 9 : 3 : 3 : 1: the two genes sort independently.",
  "x.corn":"Crossing a heterozygous purple corn plant with a yellow (recessive) one should give purple and yellow kernels 1 : 1.",
  "x.flies":"Fruit-fly crosses are a classic school genetics lab: a large deviation from 3 : 1 can hint at sex linkage.",
  "x.survey":"Rows: in a sport club or not; columns: sleeps 8 h or more, or not. A link does not prove that one causes the other.",
  "c.oe":"observed and expected","c.obs":"observed O","c.exp":"expected E","c.crit":"critical",
  "q1":"On the board: model {m}, counts {list}. Calculate χ² and decide whether the data fit.",
  "s1a":"Expected: {list}",
  "s1c":"df = {df}, critical value = {c}",
  "q2":"A 3 : 1 cross gives {a} dominant and {b} recessive offspring. Calculate χ² and decide.",
  "q3":"A goodness-of-fit test has {k} categories. What are df and the critical value at p = 0.05?",
  "s3b":"Read the table: df 1 → 3.84, df 2 → 5.99, df 3 → 7.81",
  "q4":"In a 2 × 2 table with N = {n}, a row total is {r} and a column total is {c}. What is the expected count in that cell?",
  "row":"row total","col":"column total",
  "q5":"A chi-square test gives p = {p}. Should the model be rejected at the 5 % level?",
  "s5a":"Compare p with 0.05"
 },
 es:{
  "sw.labRC":"(1·2 significa fila 1, columna 2)","sw.labPea":"(A_ = lisa, aa = rugosa)","sw.pea":"Mendel contó semillas de guisante.","sw.dihybrid":"Mendel contó guisantes de 4 tipos.","sw.corn":"Un agricultor cuenta granos de maíz de un cruce de prueba.","sw.flies":"Un laboratorio escolar cuenta moscas de la fruta.","sw.survey":"Una encuesta escolar pregunta a los alumnos por el deporte (filas) y el sueño (columnas).","sw.counts":"Conteos{lab}: {cnt}. Total: {N}.","sw.model3":"El modelo dice que deporte y sueño no están relacionados.","sw.model":"El modelo dice que la proporción debería ser {mode}.","sw.chi":"Los conteos reales nunca coinciden exactamente con un modelo. La <b>prueba de chi cuadrado</b> (χ²) mide la distancia entre los conteos y el modelo, y pregunta: ¿podría explicarlo la suerte?","sw.zero":"Todos los conteos son 0, así que todavía no hay nada que probar.","sw.tryZero":"Pruébalo: sube los controles de conteo y mira cómo aparecen las barras azules (observado) y doradas (esperado).","sw.exp":"Esperado si el modelo es correcto: {list}.","sw.sum":"Para cada grupo: (observado − esperado)² ÷ esperado. Súmalos: {parts} {eq} <b>{X}</b>. Este total es χ².","sw.rej1":"El valor límite para {df} grado de libertad es {crit}. {X} es mayor, así que la diferencia es demasiado grande para ser suerte: <b>se rechaza el modelo</b>.","sw.rejN":"El valor límite para {df} grados de libertad es {crit}. {X} es mayor, así que la diferencia es demasiado grande para ser suerte: <b>se rechaza el modelo</b>.","sw.fit1":"El valor límite para {df} grado de libertad es {crit}. {X} es menor, así que la diferencia es solo azar: el modelo <b>se ajusta</b>.","sw.fitN":"El valor límite para {df} grados de libertad es {crit}. {X} es menor, así que la diferencia es solo azar: el modelo <b>se ajusta</b>.","sw.try":"Pruébalo: haz un conteo mucho mayor y mira cómo χ² pasa la línea roja \"crítica\" del gráfico.",
  "name":"Prueba de chi cuadrado: cruces genéticos y tablas 2 × 2",
  "fsub":"compara los conteos observados O con los esperados E según un modelo (3 : 1, 9 : 3 : 3 : 1, 1 : 1, o sin relación en una tabla 2 × 2)",
  "idea":"Los conteos reales nunca coinciden exactamente con una proporción. El estadístico chi cuadrado suma (O − E)² ÷ E en todas las categorías para medir cuánto se alejan los datos del modelo. Se compara con el valor crítico para los grados de libertad (gl = categorías − 1; una tabla 2 × 2 tiene gl = 1): si χ² es menor (p ≥ 0.05), las diferencias se deben al azar y el modelo se ajusta; si es mayor (p < 0.05), se rechaza el modelo.",
  "p.m":"modelo","p.o1":"conteo 1","p.o2":"conteo 2","p.o3":"conteo 3","p.o4":"conteo 4",
  "ex.pea":"🌱 Guisantes de Mendel: lisos y rugosos","ex.dihybrid":"🟡 Guisantes dihíbridos: 9 : 3 : 3 : 1","ex.corn":"🌽 Cruce de prueba del maíz (granja)","ex.flies":"🪰 Moscas de la fruta en el laboratorio escolar","ex.survey":"📋 Encuesta escolar: deporte y sueño (2 × 2)",
  "v.oe":"O = {o}, E = {e}","v.df":"grados de libertad","v.crit":"valor crítico (p = 0.05)","v.dec":"decisión",
  "fit":"se ajusta al modelo (p ≥ 0.05)","rej":"se rechaza el modelo (p < 0.05)",
  "t1":"Se contaron {n}, así que el modelo espera {list}.","t1t":"Se contaron {n}; si las dos variables no están relacionadas, la tabla espera {list}.",
  "t2":"χ² = Σ (O − E)² ÷ E = {x} con gl = {df}; el valor crítico es {c} y p = {p}.",
  "t3f":"χ² es menor que el valor crítico: las diferencias son lo bastante pequeñas para ser azar, así que los datos se ajustan al modelo.",
  "t3r":"χ² supera el valor crítico: diferencias así de grandes ocurrirían por azar menos del 5 % de las veces, así que se rechaza el modelo.",
  "t3ft":"χ² es menor que el valor crítico: no hay pruebas de que las dos variables estén relacionadas.",
  "t3rt":"χ² supera el valor crítico: las dos variables parecen estar relacionadas (no son independientes).",
  "t4":"Pregunta: si los datos «se ajustan», ¿hemos demostrado que el modelo es cierto? (No: solo no encontramos pruebas en contra.)",
  "x.pea":"Mendel contó 5474 semillas lisas y 1850 rugosas: 2.96 : 1, muy cerca de 3 : 1.",
  "x.dihybrid":"El cruce de dos rasgos de Mendel dio 315 : 108 : 101 : 32, cerca de 9 : 3 : 3 : 1: los dos genes se separan de forma independiente.",
  "x.corn":"Cruzar una planta de maíz morada heterocigota con una amarilla (recesiva) debería dar granos morados y amarillos 1 : 1.",
  "x.flies":"Los cruces de moscas de la fruta son una práctica clásica de genética escolar: una gran desviación de 3 : 1 puede indicar herencia ligada al sexo.",
  "x.survey":"Filas: en un club deportivo o no; columnas: duerme 8 h o más, o no. Una relación no demuestra que una cosa cause la otra.",
  "c.oe":"observado y esperado","c.obs":"observado O","c.exp":"esperado E","c.crit":"crítico",
  "q1":"En la pizarra: modelo {m}, conteos {list}. Calcula χ² y decide si los datos se ajustan.",
  "s1a":"Esperados: {list}",
  "s1c":"gl = {df}, valor crítico = {c}",
  "q2":"Un cruce 3 : 1 da {a} descendientes dominantes y {b} recesivos. Calcula χ² y decide.",
  "q3":"Una prueba de bondad de ajuste tiene {k} categorías. ¿Cuáles son los gl y el valor crítico con p = 0.05?",
  "s3b":"Lee la tabla: gl 1 → 3.84, gl 2 → 5.99, gl 3 → 7.81",
  "q4":"En una tabla 2 × 2 con N = {n}, el total de una fila es {r} y el de una columna {c}. ¿Cuál es el conteo esperado en esa celda?",
  "row":"total de fila","col":"total de columna",
  "q5":"Una prueba de chi cuadrado da p = {p}. ¿Se debe rechazar el modelo al nivel del 5 %?",
  "s5a":"Compara p con 0.05"
 },
 hi:{
  "sw.labRC":"(1·2 का अर्थ है पंक्ति 1, स्तंभ 2)","sw.labPea":"(A_ = गोल, aa = झुर्रीदार)","sw.pea":"मेंडल ने मटर के बीज गिने।","sw.dihybrid":"मेंडल ने 4 तरह के मटर गिने।","sw.corn":"एक किसान परीक्षण संकरण से मक्के के दाने गिनता है।","sw.flies":"स्कूल की एक प्रयोगशाला फल मक्खियाँ गिनती है।","sw.survey":"स्कूल का एक सर्वेक्षण विद्यार्थियों से खेल (पंक्तियाँ) और नींद (स्तंभ) के बारे में पूछता है।","sw.counts":"गणनाएँ{lab}: {cnt}। कुल: {N}।","sw.model3":"मॉडल कहता है कि खेल और नींद में कोई संबंध नहीं है।","sw.model":"मॉडल कहता है कि अनुपात यह होना चाहिए: {mode}।","sw.chi":"असली गणनाएँ कभी किसी मॉडल से ठीक-ठीक नहीं मिलतीं। <b>काई वर्ग परीक्षण</b> (χ²) गणनाओं और मॉडल के बीच का अंतर नापता है, और पूछता है: क्या यह संयोग से हो सकता है?","sw.zero":"सभी गणनाएँ 0 हैं, इसलिए अभी परखने को कुछ नहीं है।","sw.tryZero":"करके देखें: गणना के स्लाइडर ऊपर खिसकाएँ और नीली (प्रेक्षित) और सुनहरी (अपेक्षित) पट्टियाँ आते देखें।","sw.exp":"मॉडल सही हो तो अपेक्षित: {list}।","sw.sum":"हर समूह के लिए: (प्रेक्षित − अपेक्षित)² ÷ अपेक्षित। इन्हें जोड़ें: {parts} {eq} <b>{X}</b>। यही कुल χ² है।","sw.rej1":"स्वातंत्र्य कोटि {df} के लिए सीमा मान {crit} है। {X} बड़ा है, इसलिए अंतर संयोग होने के लिए बहुत बड़ा है: <b>मॉडल अस्वीकार करें</b>।","sw.rejN":"स्वातंत्र्य कोटि {df} के लिए सीमा मान {crit} है। {X} बड़ा है, इसलिए अंतर संयोग होने के लिए बहुत बड़ा है: <b>मॉडल अस्वीकार करें</b>।","sw.fit1":"स्वातंत्र्य कोटि {df} के लिए सीमा मान {crit} है। {X} छोटा है, इसलिए अंतर केवल संयोग है: मॉडल <b>ठीक बैठता है</b>।","sw.fitN":"स्वातंत्र्य कोटि {df} के लिए सीमा मान {crit} है। {X} छोटा है, इसलिए अंतर केवल संयोग है: मॉडल <b>ठीक बैठता है</b>।","sw.try":"करके देखें: एक गणना बहुत बड़ी करें और χ² को ग्राफ़ पर लाल \"क्रांतिक\" रेखा पार करते देखें।",
  "name":"काई वर्ग परीक्षण: आनुवंशिक संकरण और 2 × 2 सारणियाँ",
  "fsub":"प्रेक्षित गणनाओं O की तुलना किसी मॉडल से अपेक्षित गणनाओं E से (3 : 1, 9 : 3 : 3 : 1, 1 : 1, या 2 × 2 सारणी में कोई संबंध नहीं)",
  "idea":"वास्तविक गणनाएँ कभी किसी अनुपात से ठीक-ठीक नहीं मिलतीं। काई वर्ग सांख्यिकी सभी वर्गों पर (O − E)² ÷ E जोड़कर बताती है कि आँकड़े मॉडल से कितने दूर हैं। इसकी तुलना स्वातंत्र्य कोटि (df = वर्ग − 1; 2 × 2 सारणी में df = 1) के क्रांतिक मान से कीजिए: यदि χ² छोटा है (p ≥ 0.05) तो अंतर संयोग से हैं और मॉडल ठीक बैठता है; यदि बड़ा है (p < 0.05) तो मॉडल अस्वीकार कीजिए।",
  "p.m":"मॉडल","p.o1":"गणना 1","p.o2":"गणना 2","p.o3":"गणना 3","p.o4":"गणना 4",
  "ex.pea":"🌱 मेंडल के मटर: गोल और झुर्रीदार","ex.dihybrid":"🟡 द्विसंकर मटर: 9 : 3 : 3 : 1","ex.corn":"🌽 मक्के का परीक्षार्थ संकरण (खेत)","ex.flies":"🪰 स्कूल प्रयोगशाला में फल मक्खियाँ","ex.survey":"📋 स्कूल सर्वेक्षण: खेल और नींद (2 × 2)",
  "v.oe":"O = {o}, E = {e}","v.df":"स्वातंत्र्य कोटि","v.crit":"क्रांतिक मान (p = 0.05)","v.dec":"निर्णय",
  "fit":"मॉडल ठीक बैठता है (p ≥ 0.05)","rej":"मॉडल अस्वीकार (p < 0.05)",
  "t1":"{n} गिने गए, इसलिए मॉडल अपेक्षा करता है: {list}।","t1t":"{n} गिने गए; यदि दोनों चर असंबंधित हैं तो सारणी की अपेक्षा: {list}।",
  "t2":"χ² = Σ (O − E)² ÷ E = {x}, df = {df}; क्रांतिक मान {c} और p = {p}।",
  "t3f":"χ² क्रांतिक मान से कम है: अंतर इतने छोटे हैं कि संयोग हो सकते हैं, इसलिए आँकड़े मॉडल पर ठीक बैठते हैं।",
  "t3r":"χ² क्रांतिक मान से अधिक है: इतने बड़े अंतर संयोग से 5 % से कम बार होते हैं, इसलिए मॉडल अस्वीकार कीजिए।",
  "t3ft":"χ² क्रांतिक मान से कम है: दोनों चरों के संबंधित होने का कोई प्रमाण नहीं।",
  "t3rt":"χ² क्रांतिक मान से अधिक है: दोनों चर संबंधित लगते हैं (स्वतंत्र नहीं)।",
  "t4":"पूछिए: यदि आँकड़े 'ठीक बैठते' हैं, तो क्या हमने मॉडल को सत्य सिद्ध कर दिया? (नहीं: हमें केवल उसके विरुद्ध प्रमाण नहीं मिला।)",
  "x.pea":"मेंडल ने 5474 गोल और 1850 झुर्रीदार बीज गिने: 2.96 : 1, जो 3 : 1 के बहुत पास है।",
  "x.dihybrid":"मेंडल के दो लक्षणों वाले संकरण में 315 : 108 : 101 : 32 मिला, 9 : 3 : 3 : 1 के पास: दोनों जीन स्वतंत्र रूप से अपव्यूहित होते हैं।",
  "x.corn":"विषमयुग्मजी बैंगनी मक्के को पीले (अप्रभावी) से संकरित करने पर बैंगनी और पीले दाने 1 : 1 होने चाहिए।",
  "x.flies":"फल मक्खी संकरण स्कूल का एक प्रसिद्ध आनुवंशिकी प्रयोग है: 3 : 1 से बड़ा विचलन लिंग-सहलग्नता का संकेत दे सकता है।",
  "x.survey":"पंक्तियाँ: खेल क्लब में या नहीं; स्तंभ: 8 घंटे या अधिक सोता है या नहीं। संबंध होना यह सिद्ध नहीं करता कि एक दूसरे का कारण है।",
  "c.oe":"प्रेक्षित और अपेक्षित","c.obs":"प्रेक्षित O","c.exp":"अपेक्षित E","c.crit":"क्रांतिक",
  "q1":"बोर्ड पर: मॉडल {m}, गणनाएँ {list}। χ² निकालिए और तय कीजिए कि आँकड़े ठीक बैठते हैं या नहीं।",
  "s1a":"अपेक्षित: {list}",
  "s1c":"df = {df}, क्रांतिक मान = {c}",
  "q2":"3 : 1 संकरण से {a} प्रभावी और {b} अप्रभावी संतानें मिलती हैं। χ² निकालकर निर्णय कीजिए।",
  "q3":"एक अनुरूपता परीक्षण में {k} वर्ग हैं। df और p = 0.05 पर क्रांतिक मान क्या हैं?",
  "s3b":"सारणी पढ़िए: df 1 → 3.84, df 2 → 5.99, df 3 → 7.81",
  "q4":"N = {n} वाली 2 × 2 सारणी में एक पंक्ति का योग {r} और एक स्तंभ का योग {c} है। उस खाने में अपेक्षित गणना क्या है?",
  "row":"पंक्ति योग","col":"स्तंभ योग",
  "q5":"एक काई वर्ग परीक्षण से p = {p} मिलता है। क्या 5 % स्तर पर मॉडल अस्वीकार करना चाहिए?",
  "s5a":"p की तुलना 0.05 से कीजिए"
 },
 te:{
  "sw.labRC":"(1·2 అంటే వరుస 1, నిలువు వరుస 2)","sw.labPea":"(A_ = గుండ్రని, aa = ముడతలు)","sw.pea":"మెండెల్ బఠాణీ విత్తనాలను లెక్కించాడు.","sw.dihybrid":"మెండెల్ 4 రకాల బఠాణీలను లెక్కించాడు.","sw.corn":"ఒక రైతు పరీక్షా సంకరణం నుంచి మొక్కజొన్న గింజలను లెక్కిస్తాడు.","sw.flies":"బడి ప్రయోగశాల ఒకటి పండ్ల ఈగలను లెక్కిస్తుంది.","sw.survey":"బడి సర్వే ఒకటి విద్యార్థులను ఆటలు (వరుసలు), నిద్ర (నిలువు వరుసలు) గురించి అడుగుతుంది.","sw.counts":"లెక్కలు{lab}: {cnt}. మొత్తం: {N}.","sw.model3":"ఆటలకు, నిద్రకు సంబంధం లేదని నమూనా చెబుతుంది.","sw.model":"నిష్పత్తి ఇలా ఉండాలని నమూనా చెబుతుంది: {mode}.","sw.chi":"నిజమైన లెక్కలు ఏ నమూనాతోనూ సరిగ్గా సరిపోవు. <b>కై వర్గ పరీక్ష</b> (χ²) లెక్కలకు, నమూనాకు మధ్య తేడాను కొలిచి అడుగుతుంది: ఇది అదృష్టం వల్ల కావచ్చా?","sw.zero":"అన్ని లెక్కలూ 0, కాబట్టి ఇంకా పరీక్షించడానికి ఏమీ లేదు.","sw.tryZero":"ప్రయత్నించండి: లెక్కల స్లైడర్లను పైకి జరిపి, నీలి (గమనించిన), బంగారు (ఆశించిన) పట్టీలు కనిపించడం చూడండి.","sw.exp":"నమూనా సరైనదైతే ఆశించినవి: {list}.","sw.sum":"ప్రతి సమూహానికి: (గమనించినది − ఆశించినది)² ÷ ఆశించినది. వాటిని కూడండి: {parts} {eq} <b>{X}</b>. ఈ మొత్తమే χ².","sw.rej1":"స్వేచ్ఛా పరిమాణం {df} కి హద్దు విలువ {crit}. {X} పెద్దది, కాబట్టి తేడా అదృష్టం అనడానికి మరీ పెద్దది: <b>నమూనాను తిరస్కరించండి</b>.","sw.rejN":"స్వేచ్ఛా పరిమాణాలు {df} కి హద్దు విలువ {crit}. {X} పెద్దది, కాబట్టి తేడా అదృష్టం అనడానికి మరీ పెద్దది: <b>నమూనాను తిరస్కరించండి</b>.","sw.fit1":"స్వేచ్ఛా పరిమాణం {df} కి హద్దు విలువ {crit}. {X} చిన్నది, కాబట్టి తేడా కేవలం యాదృచ్ఛికం: నమూనా <b>సరిపోతుంది</b>.","sw.fitN":"స్వేచ్ఛా పరిమాణాలు {df} కి హద్దు విలువ {crit}. {X} చిన్నది, కాబట్టి తేడా కేవలం యాదృచ్ఛికం: నమూనా <b>సరిపోతుంది</b>.","sw.try":"ప్రయత్నించండి: ఒక లెక్కను బాగా పెద్దది చేసి, గ్రాఫ్‌పై χ² ఎరుపు \"సంక్లిష్ట\" గీతను దాటడం చూడండి.",
  "name":"కై వర్గ పరీక్ష: జన్యు సంకరణాలు, 2 × 2 పట్టికలు",
  "fsub":"పరిశీలించిన లెక్కలు O ను ఒక నమూనా ఆశించే లెక్కలు E తో పోల్చండి (3 : 1, 9 : 3 : 3 : 1, 1 : 1, లేదా 2 × 2 పట్టికలో సంబంధం లేదు)",
  "idea":"నిజమైన లెక్కలు ఏ నిష్పత్తితోనూ సరిగ్గా సరిపోవు. కై వర్గ సాంఖ్యకం అన్ని వర్గాలపై (O − E)² ÷ E కూడి దత్తాంశం నమూనా నుండి ఎంత దూరంలో ఉందో కొలుస్తుంది. దాన్ని స్వేచ్ఛా పరిమాణాల (df = వర్గాలు − 1; 2 × 2 పట్టికకు df = 1) సంక్లిష్ట విలువతో పోల్చండి: χ² చిన్నదైతే (p ≥ 0.05) తేడాలు యాదృచ్ఛికం, నమూనా సరిపోతుంది; పెద్దదైతే (p < 0.05) నమూనాను తిరస్కరించండి.",
  "p.m":"నమూనా","p.o1":"లెక్క 1","p.o2":"లెక్క 2","p.o3":"లెక్క 3","p.o4":"లెక్క 4",
  "ex.pea":"🌱 మెండల్ బఠానీలు: గుండ్రని, ముడతలు","ex.dihybrid":"🟡 ద్విసంకర బఠానీలు: 9 : 3 : 3 : 1","ex.corn":"🌽 మొక్కజొన్న పరీక్షా సంకరణం (పొలం)","ex.flies":"🪰 పాఠశాల ప్రయోగశాలలో పండు ఈగలు","ex.survey":"📋 పాఠశాల సర్వే: క్రీడ, నిద్ర (2 × 2)",
  "v.oe":"O = {o}, E = {e}","v.df":"స్వేచ్ఛా పరిమాణాలు","v.crit":"సంక్లిష్ట విలువ (p = 0.05)","v.dec":"నిర్ణయం",
  "fit":"నమూనాకు సరిపోతుంది (p ≥ 0.05)","rej":"నమూనా తిరస్కరణ (p < 0.05)",
  "t1":"{n} లెక్కించారు, కాబట్టి నమూనా ఆశించేవి: {list}.","t1t":"{n} లెక్కించారు; రెండు చరరాశులకు సంబంధం లేకపోతే పట్టిక ఆశించేవి: {list}.",
  "t2":"χ² = Σ (O − E)² ÷ E = {x}, df = {df}; సంక్లిష్ట విలువ {c}, p = {p}.",
  "t3f":"χ² సంక్లిష్ట విలువ కంటే తక్కువ: తేడాలు యాదృచ్ఛికమయ్యేంత చిన్నవి, కాబట్టి దత్తాంశం నమూనాకు సరిపోతుంది.",
  "t3r":"χ² సంక్లిష్ట విలువ కంటే ఎక్కువ: ఇంత పెద్ద తేడాలు యాదృచ్ఛికంగా 5 % కంటే తక్కువసార్లు వస్తాయి, కాబట్టి నమూనాను తిరస్కరించండి.",
  "t3ft":"χ² సంక్లిష్ట విలువ కంటే తక్కువ: రెండు చరరాశులకు సంబంధం ఉందనడానికి ఆధారం లేదు.",
  "t3rt":"χ² సంక్లిష్ట విలువ కంటే ఎక్కువ: రెండు చరరాశులకు సంబంధం ఉన్నట్లు ఉంది (స్వతంత్రం కాదు).",
  "t4":"అడగండి: దత్తాంశం 'సరిపోతే' నమూనా నిజమని నిరూపించామా? (లేదు: దానికి వ్యతిరేక ఆధారం దొరకలేదంతే.)",
  "x.pea":"మెండల్ 5474 గుండ్రని, 1850 ముడతల విత్తనాలు లెక్కించాడు: 2.96 : 1, 3 : 1 కు చాలా దగ్గర.",
  "x.dihybrid":"మెండల్ రెండు లక్షణాల సంకరణం 315 : 108 : 101 : 32 ఇచ్చింది, 9 : 3 : 3 : 1 కు దగ్గర: రెండు జన్యువులు స్వతంత్రంగా వేరుపడతాయి.",
  "x.corn":"విషమయుగ్మజ ఊదా మొక్కజొన్నను పసుపు (అంతర్గత) దానితో సంకరణం చేస్తే ఊదా, పసుపు గింజలు 1 : 1 రావాలి.",
  "x.flies":"పండు ఈగల సంకరణం పాఠశాల జన్యుశాస్త్రంలో ప్రసిద్ధ ప్రయోగం: 3 : 1 నుండి పెద్ద విచలనం లింగ సహలగ్నతను సూచించవచ్చు.",
  "x.survey":"వరుసలు: క్రీడా క్లబ్‌లో ఉన్నారా లేదా; నిలువు వరుసలు: 8 గంటలు లేదా ఎక్కువ నిద్రపోతారా లేదా. సంబంధం ఉన్నంత మాత్రాన ఒకటి మరొకదానికి కారణం కాదు.",
  "c.oe":"పరిశీలించినవి, ఆశించినవి","c.obs":"పరిశీలించిన O","c.exp":"ఆశించిన E","c.crit":"సంక్లిష్ట",
  "q1":"బోర్డుపై: నమూనా {m}, లెక్కలు {list}. χ² లెక్కించి దత్తాంశం సరిపోతుందో నిర్ణయించండి.",
  "s1a":"ఆశించినవి: {list}",
  "s1c":"df = {df}, సంక్లిష్ట విలువ = {c}",
  "q2":"3 : 1 సంకరణంలో {a} బహిర్గత, {b} అంతర్గత సంతతి వచ్చాయి. χ² లెక్కించి నిర్ణయించండి.",
  "q3":"ఒక అనుకూలత పరీక్షలో {k} వర్గాలు ఉన్నాయి. df, p = 0.05 వద్ద సంక్లిష్ట విలువ ఎంత?",
  "s3b":"పట్టిక చదవండి: df 1 → 3.84, df 2 → 5.99, df 3 → 7.81",
  "q4":"N = {n} గల 2 × 2 పట్టికలో ఒక వరుస మొత్తం {r}, ఒక నిలువు వరుస మొత్తం {c}. ఆ గడిలో ఆశించిన లెక్క ఎంత?",
  "row":"వరుస మొత్తం","col":"నిలువు వరుస మొత్తం",
  "q5":"ఒక కై వర్గ పరీక్ష p = {p} ఇచ్చింది. 5 % స్థాయిలో నమూనాను తిరస్కరించాలా?",
  "s5a":"p ను 0.05 తో పోల్చండి"
 },
 ta:{
  "sw.labRC":"(1·2 என்றால் வரிசை 1, நெடுவரிசை 2)","sw.labPea":"(A_ = உருண்டை, aa = சுருக்கம்)","sw.pea":"மெண்டல் பட்டாணி விதைகளை எண்ணினார்.","sw.dihybrid":"மெண்டல் 4 வகைப் பட்டாணிகளை எண்ணினார்.","sw.corn":"ஒரு விவசாயி சோதனைக் கலப்பிலிருந்து மக்காச்சோள மணிகளை எண்ணுகிறார்.","sw.flies":"ஒரு பள்ளி ஆய்வகம் பழ ஈக்களை எண்ணுகிறது.","sw.survey":"ஒரு பள்ளிக் கணக்கெடுப்பு மாணவர்களிடம் விளையாட்டு (வரிசைகள்), தூக்கம் (நெடுவரிசைகள்) பற்றிக் கேட்கிறது.","sw.counts":"எண்ணிக்கைகள்{lab}: {cnt}. மொத்தம்: {N}.","sw.model3":"விளையாட்டுக்கும் தூக்கத்துக்கும் தொடர்பு இல்லை என்று மாதிரி சொல்கிறது.","sw.model":"விகிதம் இப்படி இருக்க வேண்டும் என்று மாதிரி சொல்கிறது: {mode}.","sw.chi":"உண்மையான எண்ணிக்கைகள் எந்த மாதிரியுடனும் சரியாகப் பொருந்துவதில்லை. <b>கை வர்க்கச் சோதனை</b> (χ²) எண்ணிக்கைகளுக்கும் மாதிரிக்கும் இடையிலான இடைவெளியை அளந்து கேட்கிறது: இது தற்செயலாக இருக்குமா?","sw.zero":"எல்லா எண்ணிக்கைகளும் 0, எனவே இன்னும் சோதிக்க எதுவும் இல்லை.","sw.tryZero":"முயன்று பாருங்கள்: எண்ணிக்கை நகர்த்திகளை உயர்த்தி, நீல (கண்டறிந்த), தங்க (எதிர்பார்த்த) பட்டைகள் தோன்றுவதைப் பாருங்கள்.","sw.exp":"மாதிரி சரியென்றால் எதிர்பார்ப்பவை: {list}.","sw.sum":"ஒவ்வொரு குழுவுக்கும்: (கண்டறிந்தது − எதிர்பார்த்தது)² ÷ எதிர்பார்த்தது. அவற்றைக் கூட்டுங்கள்: {parts} {eq} <b>{X}</b>. இந்த மொத்தமே χ².","sw.rej1":"சுதந்திரப் படி {df} க்கான வரம்பு மதிப்பு {crit}. {X} பெரியது, எனவே இடைவெளி தற்செயல் என்பதற்கு மிகப் பெரியது: <b>மாதிரியை நிராகரியுங்கள்</b>.","sw.rejN":"சுதந்திரப் படிகள் {df} க்கான வரம்பு மதிப்பு {crit}. {X} பெரியது, எனவே இடைவெளி தற்செயல் என்பதற்கு மிகப் பெரியது: <b>மாதிரியை நிராகரியுங்கள்</b>.","sw.fit1":"சுதந்திரப் படி {df} க்கான வரம்பு மதிப்பு {crit}. {X} சிறியது, எனவே இடைவெளி வெறும் தற்செயல்: மாதிரி <b>பொருந்துகிறது</b>.","sw.fitN":"சுதந்திரப் படிகள் {df} க்கான வரம்பு மதிப்பு {crit}. {X} சிறியது, எனவே இடைவெளி வெறும் தற்செயல்: மாதிரி <b>பொருந்துகிறது</b>.","sw.try":"முயன்று பாருங்கள்: ஓர் எண்ணிக்கையை மிகப் பெரிதாக்கி, வரைபடத்தில் χ² சிவப்பு \"மாறுநிலை\" கோட்டைத் தாண்டுவதைப் பாருங்கள்.",
  "name":"கை வர்க்கச் சோதனை: மரபியல் கலப்புகளும் 2 × 2 அட்டவணைகளும்",
  "fsub":"கவனித்த எண்ணிக்கைகள் O ஐ ஒரு மாதிரி எதிர்பார்க்கும் எண்ணிக்கைகள் E உடன் ஒப்பிடுக (3 : 1, 9 : 3 : 3 : 1, 1 : 1, அல்லது 2 × 2 அட்டவணையில் தொடர்பு இல்லை)",
  "idea":"உண்மையான எண்ணிக்கைகள் எந்த விகிதத்துடனும் சரியாகப் பொருந்துவதில்லை. கை வர்க்கப் புள்ளியியல் எல்லா வகைகளிலும் (O − E)² ÷ E ஐக் கூட்டித் தரவு மாதிரியிலிருந்து எவ்வளவு விலகியுள்ளது என அளக்கிறது. அதைச் சுதந்திரப் படிகளுக்கான (df = வகைகள் − 1; 2 × 2 அட்டவணைக்கு df = 1) மாறுநிலை மதிப்புடன் ஒப்பிடுக: χ² சிறியதெனில் (p ≥ 0.05) வேறுபாடுகள் தற்செயலானவை, மாதிரி பொருந்துகிறது; பெரியதெனில் (p < 0.05) மாதிரியை நிராகரிக்கவும்.",
  "p.m":"மாதிரி","p.o1":"எண்ணிக்கை 1","p.o2":"எண்ணிக்கை 2","p.o3":"எண்ணிக்கை 3","p.o4":"எண்ணிக்கை 4",
  "ex.pea":"🌱 மெண்டலின் பட்டாணி: உருண்டை, சுருங்கிய","ex.dihybrid":"🟡 இருபண்புக் கலப்புப் பட்டாணி: 9 : 3 : 3 : 1","ex.corn":"🌽 மக்காச்சோளச் சோதனைக் கலப்பு (பண்ணை)","ex.flies":"🪰 பள்ளி ஆய்வகத்தில் பழ ஈக்கள்","ex.survey":"📋 பள்ளிக் கணக்கெடுப்பு: விளையாட்டும் உறக்கமும் (2 × 2)",
  "v.oe":"O = {o}, E = {e}","v.df":"சுதந்திரப் படிகள்","v.crit":"மாறுநிலை மதிப்பு (p = 0.05)","v.dec":"முடிவு",
  "fit":"மாதிரியுடன் பொருந்துகிறது (p ≥ 0.05)","rej":"மாதிரி நிராகரிப்பு (p < 0.05)",
  "t1":"{n} எண்ணப்பட்டன, எனவே மாதிரி எதிர்பார்ப்பது: {list}.","t1t":"{n} எண்ணப்பட்டன; இரண்டு மாறிகளும் தொடர்பற்றவை எனில் அட்டவணை எதிர்பார்ப்பது: {list}.",
  "t2":"χ² = Σ (O − E)² ÷ E = {x}, df = {df}; மாறுநிலை மதிப்பு {c}, p = {p}.",
  "t3f":"χ² மாறுநிலை மதிப்பை விடக் குறைவு: வேறுபாடுகள் தற்செயலாக இருக்கும் அளவு சிறியவை, எனவே தரவு மாதிரியுடன் பொருந்துகிறது.",
  "t3r":"χ² மாறுநிலை மதிப்பை விட அதிகம்: இவ்வளவு பெரிய வேறுபாடுகள் தற்செயலாக 5 % க்கும் குறைவாகவே நிகழும், எனவே மாதிரியை நிராகரிக்கவும்.",
  "t3ft":"χ² மாறுநிலை மதிப்பை விடக் குறைவு: இரண்டு மாறிகளும் தொடர்புள்ளவை என்பதற்குச் சான்று இல்லை.",
  "t3rt":"χ² மாறுநிலை மதிப்பை விட அதிகம்: இரண்டு மாறிகளும் தொடர்புள்ளவை போல் தெரிகிறது (சார்பற்றவை அல்ல).",
  "t4":"கேளுங்கள்: தரவு 'பொருந்தினால்' மாதிரி உண்மை என நிரூபித்தோமா? (இல்லை: அதற்கு எதிரான சான்று கிடைக்கவில்லை, அவ்வளவே.)",
  "x.pea":"மெண்டல் 5474 உருண்டை, 1850 சுருங்கிய விதைகளை எண்ணினார்: 2.96 : 1, 3 : 1 க்கு மிக அருகில்.",
  "x.dihybrid":"மெண்டலின் இருபண்புக் கலப்பு 315 : 108 : 101 : 32 தந்தது, 9 : 3 : 3 : 1 க்கு அருகில்: இரண்டு மரபணுக்களும் தனித்தனியே பிரிகின்றன.",
  "x.corn":"இருவேறு அல்லீல் கொண்ட ஊதா மக்காச்சோளத்தை மஞ்சள் (ஒடுங்கு) செடியுடன் கலப்பு செய்தால் ஊதா, மஞ்சள் மணிகள் 1 : 1 வர வேண்டும்.",
  "x.flies":"பழ ஈக் கலப்புகள் பள்ளி மரபியலின் புகழ்பெற்ற ஆய்வு: 3 : 1 இலிருந்து பெரிய விலகல் பால் சார்ந்த பாரம்பரியத்தைக் குறிக்கலாம்.",
  "x.survey":"வரிசைகள்: விளையாட்டுக் கழகத்தில் உள்ளாரா இல்லையா; நெடுவரிசைகள்: 8 மணி நேரமோ அதற்கு மேலோ உறங்குகிறாரா இல்லையா. தொடர்பு இருப்பது ஒன்று மற்றொன்றுக்குக் காரணம் என நிரூபிக்காது.",
  "c.oe":"கவனித்தது, எதிர்பார்த்தது","c.obs":"கவனித்த O","c.exp":"எதிர்பார்த்த E","c.crit":"மாறுநிலை",
  "q1":"பலகையில்: மாதிரி {m}, எண்ணிக்கைகள் {list}. χ² கணக்கிட்டுத் தரவு பொருந்துகிறதா என முடிவு செய்க.",
  "s1a":"எதிர்பார்ப்பு: {list}",
  "s1c":"df = {df}, மாறுநிலை மதிப்பு = {c}",
  "q2":"ஒரு 3 : 1 கலப்பில் {a} ஓங்கு, {b} ஒடுங்கு சந்ததிகள் கிடைக்கின்றன. χ² கணக்கிட்டு முடிவு செய்க.",
  "q3":"ஒரு பொருத்தச் சோதனையில் {k} வகைகள் உள்ளன. df, p = 0.05 இல் மாறுநிலை மதிப்பு என்ன?",
  "s3b":"அட்டவணையைப் படிக்க: df 1 → 3.84, df 2 → 5.99, df 3 → 7.81",
  "q4":"N = {n} கொண்ட 2 × 2 அட்டவணையில் ஒரு வரிசைக் கூட்டல் {r}, ஒரு நெடுவரிசைக் கூட்டல் {c}. அந்தக் கட்டத்தில் எதிர்பார்க்கும் எண்ணிக்கை என்ன?",
  "row":"வரிசைக் கூட்டல்","col":"நெடுவரிசைக் கூட்டல்",
  "q5":"ஒரு கை வர்க்கச் சோதனை p = {p} தருகிறது. 5 % மட்டத்தில் மாதிரியை நிராகரிக்க வேண்டுமா?",
  "s5a":"p ஐ 0.05 உடன் ஒப்பிடுக"
 },
 kn:{
  "sw.labRC":"(1·2 ಎಂದರೆ ಸಾಲು 1, ಕಾಲಂ 2)","sw.labPea":"(A_ = ದುಂಡು, aa = ಸುಕ್ಕು)","sw.pea":"ಮೆಂಡೆಲ್ ಬಟಾಣಿ ಬೀಜಗಳನ್ನು ಎಣಿಸಿದರು.","sw.dihybrid":"ಮೆಂಡೆಲ್ 4 ಬಗೆಯ ಬಟಾಣಿಗಳನ್ನು ಎಣಿಸಿದರು.","sw.corn":"ಒಬ್ಬ ರೈತ ಪರೀಕ್ಷಾ ಸಂಕರಣದಿಂದ ಮೆಕ್ಕೆಜೋಳದ ಕಾಳುಗಳನ್ನು ಎಣಿಸುತ್ತಾನೆ.","sw.flies":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯ ಒಂದು ಹಣ್ಣು ನೊಣಗಳನ್ನು ಎಣಿಸುತ್ತದೆ.","sw.survey":"ಶಾಲೆಯ ಸಮೀಕ್ಷೆ ಒಂದು ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಕ್ರೀಡೆ (ಸಾಲುಗಳು) ಮತ್ತು ನಿದ್ರೆ (ಕಾಲಂಗಳು) ಬಗ್ಗೆ ಕೇಳುತ್ತದೆ.","sw.counts":"ಎಣಿಕೆಗಳು{lab}: {cnt}. ಒಟ್ಟು: {N}.","sw.model3":"ಕ್ರೀಡೆ ಮತ್ತು ನಿದ್ರೆಗೆ ಸಂಬಂಧವಿಲ್ಲ ಎಂದು ಮಾದರಿ ಹೇಳುತ್ತದೆ.","sw.model":"ಅನುಪಾತ ಹೀಗಿರಬೇಕು ಎಂದು ಮಾದರಿ ಹೇಳುತ್ತದೆ: {mode}.","sw.chi":"ನಿಜವಾದ ಎಣಿಕೆಗಳು ಯಾವ ಮಾದರಿಗೂ ನಿಖರವಾಗಿ ಹೊಂದುವುದಿಲ್ಲ. <b>ಕೈ ವರ್ಗ ಪರೀಕ್ಷೆ</b> (χ²) ಎಣಿಕೆಗಳು ಮತ್ತು ಮಾದರಿಯ ನಡುವಿನ ಅಂತರವನ್ನು ಅಳೆದು ಕೇಳುತ್ತದೆ: ಇದು ಅದೃಷ್ಟದಿಂದ ಆಗಿರಬಹುದೇ?","sw.zero":"ಎಲ್ಲಾ ಎಣಿಕೆಗಳು 0, ಆದ್ದರಿಂದ ಇನ್ನೂ ಪರೀಕ್ಷಿಸಲು ಏನೂ ಇಲ್ಲ.","sw.tryZero":"ಪ್ರಯತ್ನಿಸಿ: ಎಣಿಕೆಯ ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಮೇಲೆ ಸರಿಸಿ, ನೀಲಿ (ಗಮನಿಸಿದ) ಮತ್ತು ಚಿನ್ನದ (ನಿರೀಕ್ಷಿತ) ಪಟ್ಟಿಗಳು ಕಾಣುವುದನ್ನು ನೋಡಿ.","sw.exp":"ಮಾದರಿ ಸರಿಯಾಗಿದ್ದರೆ ನಿರೀಕ್ಷಿತ: {list}.","sw.sum":"ಪ್ರತಿ ಗುಂಪಿಗೆ: (ಗಮನಿಸಿದ − ನಿರೀಕ್ಷಿತ)² ÷ ನಿರೀಕ್ಷಿತ. ಅವನ್ನು ಕೂಡಿಸಿ: {parts} {eq} <b>{X}</b>. ಈ ಒಟ್ಟೇ χ².","sw.rej1":"ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ {df} ಕ್ಕೆ ಮಿತಿ ಮೌಲ್ಯ {crit}. {X} ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಅಂತರ ಅದೃಷ್ಟ ಎನ್ನಲು ತುಂಬಾ ದೊಡ್ಡದು: <b>ಮಾದರಿಯನ್ನು ತಿರಸ್ಕರಿಸಿ</b>.","sw.rejN":"ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳು {df} ಕ್ಕೆ ಮಿತಿ ಮೌಲ್ಯ {crit}. {X} ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಅಂತರ ಅದೃಷ್ಟ ಎನ್ನಲು ತುಂಬಾ ದೊಡ್ಡದು: <b>ಮಾದರಿಯನ್ನು ತಿರಸ್ಕರಿಸಿ</b>.","sw.fit1":"ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ {df} ಕ್ಕೆ ಮಿತಿ ಮೌಲ್ಯ {crit}. {X} ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಅಂತರ ಕೇವಲ ಆಕಸ್ಮಿಕ: ಮಾದರಿ <b>ಹೊಂದುತ್ತದೆ</b>.","sw.fitN":"ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳು {df} ಕ್ಕೆ ಮಿತಿ ಮೌಲ್ಯ {crit}. {X} ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಅಂತರ ಕೇವಲ ಆಕಸ್ಮಿಕ: ಮಾದರಿ <b>ಹೊಂದುತ್ತದೆ</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಎಣಿಕೆಯನ್ನು ತುಂಬಾ ದೊಡ್ಡದು ಮಾಡಿ, ಗ್ರಾಫ್‌ನಲ್ಲಿ χ² ಕೆಂಪು \"ನಿರ್ಣಾಯಕ\" ರೇಖೆ ದಾಟುವುದನ್ನು ನೋಡಿ.",
  "name":"ಕೈ ವರ್ಗ ಪರೀಕ್ಷೆ: ಆನುವಂಶಿಕ ಸಂಕರಣ ಮತ್ತು 2 × 2 ಕೋಷ್ಟಕಗಳು",
  "fsub":"ವೀಕ್ಷಿಸಿದ ಎಣಿಕೆಗಳು O ಅನ್ನು ಮಾದರಿ ನಿರೀಕ್ಷಿಸುವ ಎಣಿಕೆಗಳು E ಯೊಂದಿಗೆ ಹೋಲಿಸಿ (3 : 1, 9 : 3 : 3 : 1, 1 : 1, ಅಥವಾ 2 × 2 ಕೋಷ್ಟಕದಲ್ಲಿ ಸಂಬಂಧವಿಲ್ಲ)",
  "idea":"ನಿಜವಾದ ಎಣಿಕೆಗಳು ಯಾವ ಅನುಪಾತಕ್ಕೂ ನಿಖರವಾಗಿ ಹೊಂದುವುದಿಲ್ಲ. ಕೈ ವರ್ಗ ಅಂಕಿಅಂಶ ಎಲ್ಲಾ ವರ್ಗಗಳ ಮೇಲೆ (O − E)² ÷ E ಕೂಡಿಸಿ ದತ್ತಾಂಶ ಮಾದರಿಯಿಂದ ಎಷ್ಟು ದೂರ ಎಂದು ಅಳೆಯುತ್ತದೆ. ಅದನ್ನು ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳ (df = ವರ್ಗಗಳು − 1; 2 × 2 ಕೋಷ್ಟಕಕ್ಕೆ df = 1) ನಿರ್ಣಾಯಕ ಮೌಲ್ಯದೊಂದಿಗೆ ಹೋಲಿಸಿ: χ² ಚಿಕ್ಕದಾದರೆ (p ≥ 0.05) ವ್ಯತ್ಯಾಸಗಳು ಆಕಸ್ಮಿಕ, ಮಾದರಿ ಹೊಂದುತ್ತದೆ; ದೊಡ್ಡದಾದರೆ (p < 0.05) ಮಾದರಿಯನ್ನು ತಿರಸ್ಕರಿಸಿ.",
  "p.m":"ಮಾದರಿ","p.o1":"ಎಣಿಕೆ 1","p.o2":"ಎಣಿಕೆ 2","p.o3":"ಎಣಿಕೆ 3","p.o4":"ಎಣಿಕೆ 4",
  "ex.pea":"🌱 ಮೆಂಡೆಲ್‌ನ ಬಟಾಣಿ: ದುಂಡು ಮತ್ತು ಸುಕ್ಕು","ex.dihybrid":"🟡 ದ್ವಿಸಂಕರ ಬಟಾಣಿ: 9 : 3 : 3 : 1","ex.corn":"🌽 ಮೆಕ್ಕೆಜೋಳ ಪರೀಕ್ಷಾ ಸಂಕರಣ (ಹೊಲ)","ex.flies":"🪰 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಹಣ್ಣಿನ ನೊಣಗಳು","ex.survey":"📋 ಶಾಲಾ ಸಮೀಕ್ಷೆ: ಕ್ರೀಡೆ ಮತ್ತು ನಿದ್ರೆ (2 × 2)",
  "v.oe":"O = {o}, E = {e}","v.df":"ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳು","v.crit":"ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ (p = 0.05)","v.dec":"ನಿರ್ಧಾರ",
  "fit":"ಮಾದರಿಗೆ ಹೊಂದುತ್ತದೆ (p ≥ 0.05)","rej":"ಮಾದರಿ ತಿರಸ್ಕಾರ (p < 0.05)",
  "t1":"{n} ಎಣಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಮಾದರಿ ನಿರೀಕ್ಷಿಸುವುದು: {list}.","t1t":"{n} ಎಣಿಸಲಾಗಿದೆ; ಎರಡು ಚರಗಳಿಗೆ ಸಂಬಂಧವಿಲ್ಲದಿದ್ದರೆ ಕೋಷ್ಟಕ ನಿರೀಕ್ಷಿಸುವುದು: {list}.",
  "t2":"χ² = Σ (O − E)² ÷ E = {x}, df = {df}; ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ {c}, p = {p}.",
  "t3f":"χ² ನಿರ್ಣಾಯಕ ಮೌಲ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ: ವ್ಯತ್ಯಾಸಗಳು ಆಕಸ್ಮಿಕವಾಗುವಷ್ಟು ಚಿಕ್ಕವು, ಆದ್ದರಿಂದ ದತ್ತಾಂಶ ಮಾದರಿಗೆ ಹೊಂದುತ್ತದೆ.",
  "t3r":"χ² ನಿರ್ಣಾಯಕ ಮೌಲ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು: ಇಷ್ಟು ದೊಡ್ಡ ವ್ಯತ್ಯಾಸಗಳು ಆಕಸ್ಮಿಕವಾಗಿ 5 % ಕ್ಕಿಂತ ಕಡಿಮೆ ಬಾರಿ ಆಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಮಾದರಿ ತಿರಸ್ಕರಿಸಿ.",
  "t3ft":"χ² ನಿರ್ಣಾಯಕ ಮೌಲ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ: ಎರಡು ಚರಗಳು ಸಂಬಂಧಿತ ಎನ್ನಲು ಪುರಾವೆ ಇಲ್ಲ.",
  "t3rt":"χ² ನಿರ್ಣಾಯಕ ಮೌಲ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು: ಎರಡು ಚರಗಳು ಸಂಬಂಧಿತವಾಗಿ ಕಾಣುತ್ತವೆ (ಸ್ವತಂತ್ರವಲ್ಲ).",
  "t4":"ಕೇಳಿ: ದತ್ತಾಂಶ 'ಹೊಂದಿದರೆ' ಮಾದರಿ ಸತ್ಯವೆಂದು ಸಾಬೀತಾಯಿತೇ? (ಇಲ್ಲ: ಅದರ ವಿರುದ್ಧ ಪುರಾವೆ ಸಿಗಲಿಲ್ಲ ಅಷ್ಟೇ.)",
  "x.pea":"ಮೆಂಡೆಲ್ 5474 ದುಂಡು ಮತ್ತು 1850 ಸುಕ್ಕು ಬೀಜಗಳನ್ನು ಎಣಿಸಿದ: 2.96 : 1, 3 : 1 ಕ್ಕೆ ಬಹಳ ಹತ್ತಿರ.",
  "x.dihybrid":"ಮೆಂಡೆಲ್‌ನ ಎರಡು ಲಕ್ಷಣದ ಸಂಕರಣ 315 : 108 : 101 : 32 ನೀಡಿತು, 9 : 3 : 3 : 1 ಕ್ಕೆ ಹತ್ತಿರ: ಎರಡು ಜೀನ್‌ಗಳು ಸ್ವತಂತ್ರವಾಗಿ ವಿಂಗಡಣೆಯಾಗುತ್ತವೆ.",
  "x.corn":"ಭಿನ್ನಯುಗ್ಮಜ ನೇರಳೆ ಮೆಕ್ಕೆಜೋಳವನ್ನು ಹಳದಿ (ಅಪ್ರಬಲ) ಸಸ್ಯದೊಂದಿಗೆ ಸಂಕರಿಸಿದರೆ ನೇರಳೆ ಮತ್ತು ಹಳದಿ ಕಾಳುಗಳು 1 : 1 ಬರಬೇಕು.",
  "x.flies":"ಹಣ್ಣಿನ ನೊಣ ಸಂಕರಣ ಶಾಲಾ ಆನುವಂಶಿಕತೆಯ ಪ್ರಸಿದ್ಧ ಪ್ರಯೋಗ: 3 : 1 ರಿಂದ ದೊಡ್ಡ ವಿಚಲನ ಲಿಂಗ ಸಹಲಗ್ನತೆಯ ಸೂಚನೆ ನೀಡಬಹುದು.",
  "x.survey":"ಸಾಲುಗಳು: ಕ್ರೀಡಾ ಕ್ಲಬ್‌ನಲ್ಲಿ ಇದ್ದಾರೋ ಇಲ್ಲವೋ; ಕಾಲಮ್‌ಗಳು: 8 ಗಂಟೆ ಅಥವಾ ಹೆಚ್ಚು ನಿದ್ರಿಸುತ್ತಾರೋ ಇಲ್ಲವೋ. ಸಂಬಂಧ ಇದ್ದ ಮಾತ್ರಕ್ಕೆ ಒಂದು ಇನ್ನೊಂದಕ್ಕೆ ಕಾರಣವಲ್ಲ.",
  "c.oe":"ವೀಕ್ಷಿಸಿದ್ದು ಮತ್ತು ನಿರೀಕ್ಷಿತ","c.obs":"ವೀಕ್ಷಿಸಿದ O","c.exp":"ನಿರೀಕ್ಷಿತ E","c.crit":"ನಿರ್ಣಾಯಕ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಮಾದರಿ {m}, ಎಣಿಕೆಗಳು {list}. χ² ಲೆಕ್ಕಿಸಿ ದತ್ತಾಂಶ ಹೊಂದುತ್ತದೆಯೇ ಎಂದು ನಿರ್ಧರಿಸಿ.",
  "s1a":"ನಿರೀಕ್ಷಿತ: {list}",
  "s1c":"df = {df}, ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ = {c}",
  "q2":"ಒಂದು 3 : 1 ಸಂಕರಣದಲ್ಲಿ {a} ಪ್ರಬಲ ಮತ್ತು {b} ಅಪ್ರಬಲ ಸಂತತಿ ಬಂದಿವೆ. χ² ಲೆಕ್ಕಿಸಿ ನಿರ್ಧರಿಸಿ.",
  "q3":"ಒಂದು ಹೊಂದಾಣಿಕೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ {k} ವರ್ಗಗಳಿವೆ. df ಮತ್ತು p = 0.05 ನಲ್ಲಿ ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ ಎಷ್ಟು?",
  "s3b":"ಕೋಷ್ಟಕ ಓದಿ: df 1 → 3.84, df 2 → 5.99, df 3 → 7.81",
  "q4":"N = {n} ಇರುವ 2 × 2 ಕೋಷ್ಟಕದಲ್ಲಿ ಒಂದು ಸಾಲಿನ ಮೊತ್ತ {r}, ಒಂದು ಕಾಲಮ್ ಮೊತ್ತ {c}. ಆ ಚೌಕದ ನಿರೀಕ್ಷಿತ ಎಣಿಕೆ ಎಷ್ಟು?",
  "row":"ಸಾಲು ಮೊತ್ತ","col":"ಕಾಲಮ್ ಮೊತ್ತ",
  "q5":"ಒಂದು ಕೈ ವರ್ಗ ಪರೀಕ್ಷೆ p = {p} ನೀಡುತ್ತದೆ. 5 % ಮಟ್ಟದಲ್ಲಿ ಮಾದರಿ ತಿರಸ್ಕರಿಸಬೇಕೇ?",
  "s5a":"p ಅನ್ನು 0.05 ರೊಂದಿಗೆ ಹೋಲಿಸಿ"
 }
},
kw:{
  en:{law:["chi-square","chi square","chi-squared","goodness of fit","observed and expected","critical value","test of independence"],
    ex:{pea:["mendel's peas","round and","wrinkled"],dihybrid:["dihybrid","9:3:3:1"],corn:["corn","kernel","test cross"],flies:["fruit fl","drosophila","red eyes"],survey:["survey","2x2","independence","two-way table"]},
    chx:["chi-square","chi square","chi-squared","goodness of fit"],indep:["independence","2x2","two-way"]},
  es:{law:["chi cuadrado","ji cuadrado","bondad de ajuste","valor crítico"],
    ex:{pea:["guisantes de mendel","lisos","rugosos"],dihybrid:["dihíbrido"],corn:["maíz","granos"],flies:["moscas de la fruta"],survey:["encuesta","independencia","2x2"]},
    chx:["chi cuadrado","ji cuadrado","bondad de ajuste"],indep:["independencia"]},
  hi:{law:["काई वर्ग","काई-वर्ग","अनुरूपता परीक्षण","क्रांतिक मान"],
    ex:{pea:["मटर","झुर्रीदार"],dihybrid:["द्विसंकर"],corn:["मक्क"],flies:["फल मक्खी"],survey:["सर्वेक्षण","स्वतंत्रता"]},
    chx:["काई वर्ग","काई-वर्ग"],indep:["स्वतंत्रता"]},
  te:{law:["కై వర్గ","అనుకూలత పరీక్ష","సంక్లిష్ట విలువ"],
    ex:{pea:["బఠానీ","ముడత"],dihybrid:["ద్విసంకర"],corn:["మొక్కజొన్న"],flies:["పండు ఈగ"],survey:["సర్వే","స్వాతంత్ర్య"]},
    chx:["కై వర్గ"],indep:["స్వాతంత్ర్య"]},
  ta:{law:["கை வர்க்க","பொருத்தச் சோதனை","மாறுநிலை மதிப்பு"],
    ex:{pea:["பட்டாணி","சுருங்கிய"],dihybrid:["இருபண்பு"],corn:["மக்காச்சோள"],flies:["பழ ஈ"],survey:["கணக்கெடுப்பு","சார்பின்மை"]},
    chx:["கை வர்க்க"],indep:["சார்பின்மை"]},
  kn:{law:["ಕೈ ವರ್ಗ","ಹೊಂದಾಣಿಕೆ ಪರೀಕ್ಷೆ","ನಿರ್ಣಾಯಕ ಮೌಲ್ಯ"],
    ex:{pea:["ಬಟಾಣಿ","ಸುಕ್ಕು"],dihybrid:["ದ್ವಿಸಂಕರ"],corn:["ಮೆಕ್ಕೆಜೋಳ"],flies:["ಹಣ್ಣಿನ ನೊಣ"],survey:["ಸಮೀಕ್ಷೆ","ಸ್ವಾತಂತ್ರ್ಯ ಪರೀಕ್ಷೆ"]},
    chx:["ಕೈ ವರ್ಗ"],indep:["ಸ್ವಾತಂತ್ರ್ಯ ಪರೀಕ್ಷೆ"]}
}
});
})(window.TB);
