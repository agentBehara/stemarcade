// Gene Regulation: the lac Operon — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='operon', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.o1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const k=pick(['meth','act','acet','rep']); return {q:tx('gb.oq.'+k),steps:[tx('gb.os1'),tx('gb.os.'+k)],ans:tx('gb.oa.'+k)}; })()]; }
// A simple model of the lac operon. Lactose (the inducer, as allolactose) pulls the repressor off the operator: share of time the genes are
// free fL = L ÷ (L + K). Glucose keeps cAMP low, so the CAP helper leaves the promoter: fC = K ÷ (K + G). K = 0.5 mM for both.
// Expression E = 100 % × fL × fC; enzyme (β-galactosidase) per cell ≈ 5 + 30 × E (about 3000 when fully on, a few when off).
const K=0.5, enz=E=>Math.round(5+30*E);
TB.topic({
id:ID, subj:'bio', ord:58, short:'E = fL × fC',
hint:[],
route:[{kw:'op',s:12}],
formula:'E = 100 % × L ÷ (L + K) × K ÷ (K + G)',
params:{ L:{l:'p.L',u:'mM',min:0,max:10,step:0.1}, G:{l:'p.G',u:'mM',min:0,max:10,step:0.1} },
examples:[
  {id:'flask',set:{L:5,G:0}},
  {id:'milk',set:{L:8,G:0.2}},
  {id:'factory',set:{L:2,G:0}},
  {id:'gut',set:{L:5,G:5}}
],
calc(p){ const L=clamp(isFinite(+p.L)?+p.L:5,0,100), G=clamp(isFinite(+p.G)?+p.G:0,0,100), fL=L/(L+K), fC=K/(K+G), E=100*fL*fC;
  return {L,G,fL,fC,E,n:enz(E),on:fL>=0.5}; },
vals(p,r,ex){ return [[tx('p.L'),fmt(r.L)+' mM'],[tx('v.fL'),fmt(r.fL*100,0)+' %'],[tx('p.G'),fmt(r.G)+' mM'],[tx('v.fC'),fmt(r.fC*100,0)+' %'],[tx('v.E'),fmt(r.E,1)+' %'],[tx('v.n'),fmt(r.n)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], L=fmt(r.L), G=fmt(r.G), S=(k,v)=>tx('sw.'+k,v);
  out.push((['flask','milk','factory','gut'].includes(ex.id)?S('st.'+ex.id):'')+' '+S('q',{L,G}));
  out.push(S('idea'));
  out.push(r.L===0?S('l0'):S('l',{L,f:fmt(r.fL*100,0)}));
  out.push(r.G===0?S('g0'):S('g',{G,f:fmt(r.fC*100,0)}));
  out.push(S(r.E>=50?'e.on':r.E>=10?'e.low':'e.off',{a:fmt(r.fL*100,0),b:fmt(r.fC*100,0),E:fmt(r.E,1),n:fmt(r.n)}));
  out.push(S(r.G>=1?'try.down':'try.up'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ return [tx('t1',{L:fmt(r.L),fL:fmt(r.fL*100,0),G:fmt(r.G),fC:fmt(r.fC*100,0),E:fmt(r.E,1),n:fmt(r.n)}),tx(r.L<0.05?'t2off':r.G>=1?'t2glu':'t2on'),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=ex.id;
  const bg={flask:['#16324f','#0a1a2c'],milk:['#3b3020','#1d170d'],factory:['#263238','#11181c'],gut:['#4a1f2a','#240e14']}[id]||['#16324f','#0a1a2c'];
  sky(c,W,H,bg[0],bg[1]);
  // the cell: a rounded rod (E. coli)
  c.fillStyle='rgba(255,255,255,0.06)'; rr(c,14,14,556,330,120); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; rr(c,14,14,556,330,120); c.stroke();
  // repressor on/off: in each 4 s cycle the repressor is off for the share fL of the time
  const ph=fin?0.5:((t%4)/4), off=fin?r.fL>=0.5:ph<r.fL, y=200, xs={P:60,O:150,z:210,y:360,a:450,end:530};
  // sugars floating: lactose (gold hexagons) and glucose (white hexagons), number grows with the level
  const hex=(x,yy,s,col)=>{ c.fillStyle=col; c.beginPath(); for(let i=0;i<6;i++){ const a=i*Math.PI/3; i?c.lineTo(x+Math.cos(a)*s,yy+Math.sin(a)*s):c.moveTo(x+Math.cos(a)*s,yy+Math.sin(a)*s); } c.closePath(); c.fill(); };
  const nL=Math.round(clamp(r.L*2,0,18)), nG=Math.round(clamp(r.G*2,0,18));
  for(let i=0;i<nL;i++) hex(60+((i*67+t*14)%460),60+((i*41)%90)+Math.sin(t*1.3+i)*6,7,'#ffca28');
  for(let i=0;i<nG;i++) hex(70+((i*89+t*10)%450),270+((i*29)%50)+Math.cos(t+i)*5,7,'#eceff1');
  // DNA with promoter, operator and the three genes
  c.fillStyle='#455a64'; c.fillRect(30,y-5,520,10);
  [['P',xs.P,xs.O-6,'#43a047'],['O',xs.O,xs.z-6,'#fb8c00'],['z',xs.z,xs.y-4,'#1e88e5'],['y',xs.y,xs.a-4,'#3949ab'],['a',xs.a,xs.end,'#5e35b1']].forEach(([s,a,b,col])=>{ c.fillStyle=col; rr(c,a,y-11,b-a,22,5); c.fill(); c.fillStyle='#fff'; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(s,(a+b)/2,y+5); });
  // CAP helper on the promoter: present when glucose is low
  c.globalAlpha=clamp(r.fC,0.08,1); c.fillStyle='#66bb6a'; c.beginPath(); c.arc(xs.P+12,y-26,13,0,7); c.fill(); c.globalAlpha=1;
  // the repressor: on the operator, or lifted off holding a lactose
  const ry=off?y-80-Math.sin(t*2)*6:y-24;
  c.fillStyle='#e53935'; c.beginPath(); c.arc(xs.O+30,ry,20,0.35,Math.PI*2-0.35); c.lineTo(xs.O+30,ry); c.closePath(); c.fill();
  if(off) hex(xs.O+52,ry,7,'#ffca28');
  label(c,tx(off?'c.roff':'c.ron'),xs.O+40,off?ry-34:y-62,off?THEME.good:'#ef5350',13);
  // RNA polymerase: runs along the genes only when the operator is free; mRNA and enzymes follow
  const k=fin?0.8:((t*0.9)%3)/3, rate=r.fC;
  if(off&&r.E>0.5){ const px=xs.z+(xs.end-xs.z)*k; c.fillStyle='#ab47bc'; c.beginPath(); c.ellipse(px,y,22,17,0,0,7); c.fill();
    c.strokeStyle='#ef5350'; c.lineWidth=3; c.beginPath(); for(let x=xs.z;x<=px;x+=6){ const yy=y+34+(px-x)*0.1+Math.sin(x*0.14+t*3)*4; x===xs.z?c.moveTo(x,yy):c.lineTo(x,yy); } c.stroke(); }
  else { c.fillStyle='#ab47bc'; c.globalAlpha=0.7; c.beginPath(); c.ellipse(xs.P+30,y+22,20,15,0,0,7); c.fill(); c.globalAlpha=1; }
  // enzymes made (dots), more when E is high
  const nE=Math.round(clamp(r.E/4,0,25)*(fin?1:clamp((t%6)/4,0.2,1)));
  for(let i=0;i<nE;i++){ c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(80+(i*53)%440,300+((i*19)%30),5,0,7); c.fill(); }
  label(c,tx('c.ex.'+id),292,38,THEME.ink,14);
  label(c,tx('c.lac'),470,150,'#ffca28',12); label(c,tx('c.glu'),420,330,THEME.muted,12); label(c,tx('c.cap'),xs.P+20,y-56,'#66bb6a',12);
  label(c,tx(r.E>=50?'c.on':r.E>=10?'c.low':'c.offg'),292,380,r.E>=50?THEME.good:r.E>=10?THEME.gold:'#ef5350',17);
  // the operon map (key)
  c.fillStyle=THEME.panel; rr(c,14,410,556,118,12); c.fill();
  c.textAlign='left'; c.font='700 12px '+CF;
  [['P',tx('c.P'),'#43a047'],['O',tx('c.O'),'#fb8c00'],['z y a',tx('c.zya'),'#1e88e5']].forEach(([s,l,col],i)=>{ const yy=434+i*32; c.fillStyle=col; rr(c,28,yy-10,46,20,5); c.fill(); c.fillStyle='#fff'; c.font='800 12px '+CF; c.textAlign='center'; c.fillText(s,51,yy+4); c.textAlign='left'; c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.fillText(l,84,yy+4,470); });
  // right: formula and bars
  readout(c,['E = 100 % × fL × fC','fL = '+fmt(r.L)+' ÷ ('+fmt(r.L)+' + 0.5) = '+fmt(r.fL,2),'fC = 0.5 ÷ (0.5 + '+fmt(r.G)+') = '+fmt(r.fC,2),'E = '+fmt(r.E,1)+' %'],586,14);
  c.fillStyle=THEME.panel; rr(c,586,140,364,388,12); c.fill();
  const bars=[[tx('c.fL'),r.fL,'#ffca28'],[tx('c.fC'),r.fC,'#66bb6a'],[tx('c.E'),r.E/100,THEME.good]], grow=fin?1:clamp((t%6)/2,0.1,1);
  bars.forEach(([l,v,col],i)=>{ const yy=170+i*80; c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(l,602,yy,330);
    c.fillStyle=THEME.grid; rr(c,602,yy+10,320,22,6); c.fill(); c.fillStyle=col; rr(c,602,yy+10,Math.max(4,320*clamp(v,0,1)*grow),22,6); c.fill();
    c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(fmt(v*100,0)+' %',604,yy+52,200); });
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(tx('c.n',{n:fmt(r.n)}),602,430,330);
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.rule1'),602,466,336); c.fillText(tx('c.rule2'),602,490,336);
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const cur={from:true,q:tx('q1',{L:fmt(r.L),G:fmt(r.G)}),steps:[`fL = ${fmt(r.L)} ÷ (${fmt(r.L)} + 0.5) = ${fmt(r.fL,3)}`,`fC = 0.5 ÷ (0.5 + ${fmt(r.G)}) = ${fmt(r.fC,3)}`,`E = 100 % × ${fmt(r.fL,3)} × ${fmt(r.fC,3)} = ${fmt(r.E,1)} %`],ans:fmt(r.E,1)+' %'};
  const L2=pick([0.5,1.5,2,4.5]), f2=L2/(L2+K);
  const q2={q:tx('q2',{L:L2}),steps:[`fL = ${L2} ÷ (${L2} + 0.5) = ${fmt(f2,2)}`,`fC = 1 → E = ${fmt(f2*100,0)} %`],ans:fmt(f2*100,0)+' %'};
  const G3=pick([0.5,1.5,2,4.5]), f3=K/(K+G3), E3=90*f3;
  const q3={q:tx('q3',{G:G3}),steps:[`fC = 0.5 ÷ (0.5 + ${G3}) = ${fmt(f3,2)}`,`E = 90 % × ${fmt(f3,2)} = ${fmt(E3,1)} %`],ans:fmt(E3,1)+' %'};
  const E4=pick([10,20,50,80,100]), n4=enz(E4);
  const q4={q:tx('q4',{E:E4}),steps:[tx('s4a',{E:E4,x:30*E4}),`5 + ${30*E4} = ${fmt(n4)}`],ans:tx('a4',{n:fmt(n4)})};
  return [cur,q2,q3,q4];
},
// "5 mM lactose" → L; "glucose 2 mM" → G; "no glucose" → G = 0; "no lactose" → L = 0
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase(), KW=x.KW, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(),
    bef=n=>{ const prev=nums.filter(m=>m.at<n.at).pop(), st=prev?prev.at+String(prev.v).length:0; return raw.slice(Math.max(st,n.at-30),n.at); },
    first=(s,l)=>Math.min(...(l||[]).map(w=>{ const i=s.indexOf(w); return i<0?1e9:i; }),1e9), last=(s,l)=>Math.min(...(l||[]).map(w=>{ const i=s.lastIndexOf(w); return i<0?1e9:s.length-i; }),1e9);
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n); if(!/^(mm|mmol|millimol)/.test(a)) return;
    const s=a.slice(0,30), b=bef(n), dL=Math.min(first(s,KW.lac),last(b,KW.lac)), dG=Math.min(first(s,KW.glu),last(b,KW.glu));
    if(dL<1e9&&dL<=dG){ setP('L',n.v); n.kind='used'; } else if(dG<1e9){ setP('G',n.v); n.kind='used'; } });
  if(x.has(q,KW.noglu)) setP('G',0); if(x.has(q,KW.nolac)) setP('L',0); },
tests:[
  ["en","lac operon: E. coli in a lab flask with 5 mM lactose and no glucose","flask",{"L":5,"G":0}],
  ["en","bacteria digesting milk sugar: 8 mM lactose, glucose 0.2 mM, lac operon","milk",{"L":8,"G":0.2}],
  ["en","switching genes on in a factory bioreactor: inducer 2 mM, lac promoter, no glucose","factory",{"L":2,"G":0}],
  ["en","glucose preference: gut bacteria with 5 mM lactose and 5 mM glucose, lac operon","gut",{"L":5,"G":5}],
  ["es","operón lac: e. coli en un matraz con 5 mM de lactosa y sin glucosa","flask",{"L":5,"G":0}],
  ["hi","लैक ओपेरॉन: आँत के जीवाणु, 5 mM लैक्टोज़ और 5 mM ग्लूकोज़","gut",{"L":5,"G":5}],
  ["te","లాక్ ఒపెరాన్: పాల చక్కెర జీర్ణం చేసే బ్యాక్టీరియా, లాక్టోజ్ 8 mM, గ్లూకోజ్ 0.2 mM","milk",{"L":8,"G":0.2}],
  ["ta","லாக் ஓபரான்: தொழிற்சாலை உயிர் உலையில் மரபணுக்களை இயக்குதல், தூண்டி 2 mM","factory",{"L":2}],
  ["kn","ಲ್ಯಾಕ್ ಒಪೆರಾನ್: ಪ್ರಯೋಗಾಲಯದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಈ. ಕೋಲೈ, ಲ್ಯಾಕ್ಟೋಸ್ 5 mM","flask",{"L":5}]
],
i18n:{
 en:{
   "sw.st.flask":"E. coli bacteria grow in a lab flask.","sw.st.milk":"Bacteria are digesting milk sugar.","sw.st.factory":"In a factory tank, bacteria are told to switch genes on.","sw.st.gut":"Bacteria live in the gut after a sweet meal.","sw.q":"They have lactose (milk sugar) {L} mM and glucose {G} mM (mM: millimolar, how much is dissolved).","sw.idea":"Bacteria switch genes on only when needed. A <b>repressor</b> sits on the lactose genes like a lock; lactose pulls it off. Glucose is their favourite food, so while glucose is around, the helper protein CAP leaves and the genes stay low.","sw.l0":"No lactose: the lock stays on, so the repressor is off only <b>0 %</b> of the time.","sw.l":"Lock off: {L} ÷ ({L} + 0.5) ≈ <b>{f} %</b> of the time.","sw.g0":"No glucose, so the helper CAP is on <b>100 %</b> of the time.","sw.g":"Helper on: 0.5 ÷ (0.5 + {G}) ≈ <b>{f} %</b> of the time.","sw.e.on":"Genes on = {a} % × {b} % ≈ <b>{E} %</b>, about {n} enzyme molecules per cell: genes ON.","sw.e.low":"Genes on = {a} % × {b} % ≈ <b>{E} %</b>, about {n} enzyme molecules per cell: genes LOW.","sw.e.off":"Genes on = {a} % × {b} % ≈ <b>{E} %</b>, about {n} enzyme molecules per cell: genes OFF.","sw.try.down":"Try it: drag glucose down to 0 and watch the big label change to \"genes ON\".","sw.try.up":"Try it: raise the glucose slider and watch the big label drop from \"genes ON\" to LOW or OFF.",
  "gb.o1":"Eukaryotes have no operons: each gene has its own promoter, and transcription factors (activators and repressors) bound to enhancers and silencers turn it up or down. Methylated DNA and tightly packed histones silence genes; acetylated histones loosen the DNA so it can be read. These epigenetic marks can pass to daughter cells.",
  "gb.oq.meth":"The promoter of a gene becomes heavily methylated. What happens to its transcription?",
  "gb.oq.act":"A liver cell lacks the activator protein for a gene that skin cells express. Is the gene read in the liver cell?",
  "gb.oq.acet":"A drug increases histone acetylation near a gene. Does the gene become more or less active?",
  "gb.oq.rep":"A repressor binds the silencer of a gene. What happens to the amount of its mRNA?",
  "gb.os1":"Eukaryotic genes are switched by transcription factors and by how tightly the DNA is packed",
  "gb.os.meth":"Methyl groups attract proteins that pack the DNA tightly",
  "gb.os.act":"Different cell types make different activators, so they read different genes",
  "gb.os.acet":"Acetyl groups loosen histones, opening the DNA to RNA polymerase",
  "gb.os.rep":"A repressor blocks the start of transcription",
  "gb.oa.meth":"silenced (little or no transcription)",
  "gb.oa.act":"no: without its activator the gene stays off",
  "gb.oa.acet":"more active",
  "gb.oa.rep":"less mRNA (gene turned down)",
  "name":"Gene Regulation: the lac Operon",
  "fsub":"E = how strongly the lactose genes are switched on, L = lactose (inducer), G = glucose, K = 0.5 mM; fL = share of time the repressor is off, fC = share of time the CAP helper is on",
  "idea":"Bacteria do not make every protein all the time. In E. coli the genes for using lactose (z, y, a) sit together in the lac operon. A repressor protein sits on the operator and blocks RNA polymerase. Lactose pulls the repressor off (it is the inducer), and when glucose is scarce a helper (CAP) boosts the promoter.",
  "p.L":"lactose L","p.G":"glucose G",
  "ex.flask":"🧪 E. coli with lactose","ex.milk":"🥛 Bacteria digesting milk sugar","ex.factory":"🏭 Switching genes on in a factory","ex.gut":"🍬 Glucose first: bacteria in the gut",
  "v.fL":"repressor off fL","v.fC":"CAP helper on fC","v.E":"genes switched on E","v.n":"enzyme molecules per cell",
  "t1":"With {L} mM lactose the repressor is off {fL} % of the time, and with {G} mM glucose the CAP helper is on {fC} % of the time, so the genes run at {E} %: about {n} enzyme molecules per cell.",
  "t2off":"Why: with no lactose the repressor sits on the operator, so RNA polymerase cannot pass and the genes stay off. Making enzymes that are not needed would waste energy.",
  "t2on":"Why: lactose (as allolactose) binds the repressor and changes its shape, so it falls off the operator. RNA polymerase can now copy z, y and a into one mRNA, and the cell makes the enzymes to take in and split lactose.",
  "t2glu":"Why: glucose is the easier food. With glucose around, cAMP stays low, CAP leaves the promoter and RNA polymerase rarely starts, so the lactose genes stay low even though lactose is present. The cell uses glucose first.",
  "t3.flask":"In a school lab flask with lactose as the only sugar, E. coli switches the lac genes on within minutes. Take the lactose away and the genes switch off again as the enzymes are diluted out.",
  "t3.milk":"Milk sugar is lactose. Gut and dairy bacteria switch on genes to take it in and split it into glucose and galactose. People who lose the lactase enzyme as adults may feel unwell after milk; a doctor can advise.",
  "t3.factory":"Biotech factories use the lac switch on purpose: they put a useful gene (such as human insulin) after the lac promoter and add an inducer only when the bacteria have grown, so the protein is made at the right time.",
  "t3.gut":"When both sugars are present, bacteria eat glucose first and switch the lactose genes on only when glucose runs out. Growth pauses briefly in between: two growth spurts, called diauxic growth.",
  "t4":"Ask: set lactose to 0 — what does the repressor do? Now add lots of lactose and lots of glucose: why is the operon still mostly off?",
  "q1":"On the board: lactose {L} mM and glucose {G} mM (K = 0.5 mM). How strongly are the lac genes switched on?",
  "q2":"E. coli is grown with {L} mM lactose and no glucose (fC = 1). Find how strongly the lac genes are switched on (K = 0.5 mM).",
  "q3":"With plenty of lactose the repressor is off 90 % of the time. Glucose {G} mM is added (K = 0.5 mM). Find the new level E.",
  "q4":"A cell has its lac genes switched on at {E} %. Using enzymes ≈ 5 + 30 × E, how many β-galactosidase molecules does it have?",
  "s4a":"30 × {E} = {x}",
  "a4":"about {n} molecules",
  "c.ex.flask":"lab flask: lactose only","c.ex.milk":"milk sugar (lactose)","c.ex.factory":"bioreactor: inducer added","c.ex.gut":"gut: glucose + lactose",
  "c.ron":"repressor on the operator","c.roff":"repressor lifted off","c.lac":"lactose","c.glu":"glucose","c.cap":"CAP",
  "c.on":"genes ON","c.low":"genes LOW","c.offg":"genes OFF",
  "c.P":"promoter: RNA polymerase starts here","c.O":"operator: the repressor's seat","c.zya":"genes to take in and split lactose",
  "c.fL":"repressor off (fL)","c.fC":"CAP helper on (fC)","c.E":"genes switched on (E)","c.n":"enzymes per cell ≈ {n}","c.rule1":"lactose → repressor off → genes on","c.rule2":"glucose → CAP off → genes low"
 },
 es:{
   "sw.st.flask":"Bacterias E. coli crecen en un matraz de laboratorio.","sw.st.milk":"Unas bacterias están digiriendo el azúcar de la leche.","sw.st.factory":"En un tanque de fábrica se ordena a las bacterias que enciendan genes.","sw.st.gut":"Unas bacterias viven en el intestino después de una comida dulce.","sw.q":"Tienen lactosa (azúcar de la leche) {L} mM y glucosa {G} mM (mM: milimolar, cuánto hay disuelto).","sw.idea":"Las bacterias encienden genes solo cuando hace falta. Un <b>represor</b> se sienta sobre los genes de la lactosa como un candado; la lactosa lo quita. La glucosa es su comida favorita, así que mientras hay glucosa, la proteína ayudante CAP se va y los genes siguen bajos.","sw.l0":"Sin lactosa: el candado sigue puesto, así que el represor está fuera solo el <b>0 %</b> del tiempo.","sw.l":"Candado fuera: {L} ÷ ({L} + 0.5) ≈ <b>{f} %</b> del tiempo.","sw.g0":"Sin glucosa, así que la ayudante CAP está puesta el <b>100 %</b> del tiempo.","sw.g":"Ayudante puesta: 0.5 ÷ (0.5 + {G}) ≈ <b>{f} %</b> del tiempo.","sw.e.on":"Genes activados = {a} % × {b} % ≈ <b>{E} %</b>, unas {n} moléculas de enzima por célula: genes ENCENDIDOS.","sw.e.low":"Genes activados = {a} % × {b} % ≈ <b>{E} %</b>, unas {n} moléculas de enzima por célula: genes BAJOS.","sw.e.off":"Genes activados = {a} % × {b} % ≈ <b>{E} %</b>, unas {n} moléculas de enzima por célula: genes APAGADOS.","sw.try.down":"Pruébalo: baja la glucosa a 0 y mira cómo la etiqueta grande cambia a \"genes ENCENDIDOS\".","sw.try.up":"Pruébalo: sube el control de glucosa y mira cómo la etiqueta grande pasa de \"genes ENCENDIDOS\" a BAJOS o APAGADOS.",
  "gb.o1":"Los eucariotas no tienen operones: cada gen tiene su propio promotor, y los factores de transcripción (activadores y represores) unidos a potenciadores y silenciadores lo suben o lo bajan. El ADN metilado y las histonas muy compactas silencian genes; las histonas acetiladas aflojan el ADN para que pueda leerse. Estas marcas epigenéticas pueden pasar a las células hijas.",
  "gb.oq.meth":"El promotor de un gen queda muy metilado. ¿Qué le pasa a su transcripción?",
  "gb.oq.act":"Una célula del hígado no tiene la proteína activadora de un gen que expresan las células de la piel. ¿Se lee ese gen en el hígado?",
  "gb.oq.acet":"Un fármaco aumenta la acetilación de histonas cerca de un gen. ¿El gen se vuelve más o menos activo?",
  "gb.oq.rep":"Un represor se une al silenciador de un gen. ¿Qué pasa con la cantidad de su ARNm?",
  "gb.os1":"Los genes eucariotas se regulan con factores de transcripción y con lo compacto que está el ADN",
  "gb.os.meth":"Los grupos metilo atraen proteínas que compactan el ADN",
  "gb.os.act":"Cada tipo de célula fabrica activadores distintos, por eso lee genes distintos",
  "gb.os.acet":"Los grupos acetilo aflojan las histonas y abren el ADN a la ARN polimerasa",
  "gb.os.rep":"Un represor bloquea el inicio de la transcripción",
  "gb.oa.meth":"silenciado (poca o ninguna transcripción)",
  "gb.oa.act":"no: sin su activador el gen sigue apagado",
  "gb.oa.acet":"más activo",
  "gb.oa.rep":"menos ARNm (gen reducido)",
  "name":"Regulación génica: el operón lac",
  "fsub":"E = cuánto se activan los genes de la lactosa, L = lactosa (inductor), G = glucosa, K = 0.5 mM; fL = fracción del tiempo sin represor, fC = fracción del tiempo con el activador CAP",
  "idea":"Las bacterias no fabrican todas sus proteínas todo el tiempo. En E. coli los genes para usar la lactosa (z, y, a) están juntos en el operón lac. Una proteína represora se sienta en el operador y bloquea a la ARN polimerasa. La lactosa retira el represor (es el inductor) y, cuando falta glucosa, un activador (CAP) refuerza el promotor.",
  "p.L":"lactosa L","p.G":"glucosa G",
  "ex.flask":"🧪 E. coli con lactosa","ex.milk":"🥛 Bacterias que digieren el azúcar de la leche","ex.factory":"🏭 Encender genes en una fábrica","ex.gut":"🍬 Primero la glucosa: bacterias del intestino",
  "v.fL":"represor fuera fL","v.fC":"activador CAP puesto fC","v.E":"genes activados E","v.n":"moléculas de enzima por célula",
  "t1":"Con {L} mM de lactosa el represor está fuera el {fL} % del tiempo, y con {G} mM de glucosa el activador CAP está puesto el {fC} % del tiempo, así que los genes funcionan al {E} %: unas {n} moléculas de enzima por célula.",
  "t2off":"Por qué: sin lactosa el represor ocupa el operador, la ARN polimerasa no puede pasar y los genes siguen apagados. Fabricar enzimas que no hacen falta gastaría energía.",
  "t2on":"Por qué: la lactosa (como alolactosa) se une al represor y cambia su forma, así que se suelta del operador. La ARN polimerasa ya puede copiar z, y y a en un solo ARNm, y la célula fabrica las enzimas para absorber y romper la lactosa.",
  "t2glu":"Por qué: la glucosa es el alimento más fácil. Con glucosa, el AMPc se mantiene bajo, el CAP deja el promotor y la ARN polimerasa casi no arranca, así que los genes de la lactosa siguen bajos aunque haya lactosa. La célula usa primero la glucosa.",
  "t3.flask":"En un matraz del laboratorio escolar con lactosa como único azúcar, E. coli activa los genes lac en minutos. Si se quita la lactosa, los genes se apagan otra vez y las enzimas se van diluyendo.",
  "t3.milk":"El azúcar de la leche es la lactosa. Las bacterias del intestino y de los lácteos activan genes para absorberla y romperla en glucosa y galactosa. Las personas que pierden la enzima lactasa de adultas pueden sentirse mal tras tomar leche; un médico puede aconsejar.",
  "t3.factory":"Las fábricas de biotecnología usan el interruptor lac a propósito: colocan un gen útil (como la insulina humana) tras el promotor lac y añaden el inductor solo cuando las bacterias ya han crecido, para fabricar la proteína en el momento justo.",
  "t3.gut":"Cuando hay los dos azúcares, las bacterias comen primero la glucosa y activan los genes de la lactosa solo cuando se acaba. El crecimiento se detiene un poco entre medias: dos fases de crecimiento, el llamado crecimiento diáuxico.",
  "t4":"Pregunta: pon la lactosa en 0, ¿qué hace el represor? Ahora pon mucha lactosa y mucha glucosa: ¿por qué el operón sigue casi apagado?",
  "q1":"En la pizarra: lactosa {L} mM y glucosa {G} mM (K = 0.5 mM). ¿Cuánto se activan los genes lac?",
  "q2":"Se cultiva E. coli con {L} mM de lactosa y sin glucosa (fC = 1). Halla cuánto se activan los genes lac (K = 0.5 mM).",
  "q3":"Con mucha lactosa el represor está fuera el 90 % del tiempo. Se añade glucosa {G} mM (K = 0.5 mM). Halla el nuevo nivel E.",
  "q4":"Una célula tiene los genes lac activados al {E} %. Con enzimas ≈ 5 + 30 × E, ¿cuántas moléculas de β-galactosidasa tiene?",
  "s4a":"30 × {E} = {x}",
  "a4":"unas {n} moléculas",
  "c.ex.flask":"matraz: solo lactosa","c.ex.milk":"azúcar de la leche (lactosa)","c.ex.factory":"biorreactor: se añade inductor","c.ex.gut":"intestino: glucosa + lactosa",
  "c.ron":"represor en el operador","c.roff":"represor retirado","c.lac":"lactosa","c.glu":"glucosa","c.cap":"CAP",
  "c.on":"genes ENCENDIDOS","c.low":"genes BAJOS","c.offg":"genes APAGADOS",
  "c.P":"promotor: aquí arranca la ARN polimerasa","c.O":"operador: el sitio del represor","c.zya":"genes para absorber y romper la lactosa",
  "c.fL":"represor fuera (fL)","c.fC":"activador CAP (fC)","c.E":"genes activados (E)","c.n":"enzimas por célula ≈ {n}","c.rule1":"lactosa → represor fuera → genes encendidos","c.rule2":"glucosa → sin CAP → genes bajos"
 },
 hi:{
   "sw.st.flask":"प्रयोगशाला के फ़्लास्क में ई. कोलाई जीवाणु उग रहे हैं।","sw.st.milk":"जीवाणु दूध की शर्करा पचा रहे हैं।","sw.st.factory":"कारखाने की टंकी में जीवाणुओं को जीन चालू करने को कहा जाता है।","sw.st.gut":"मीठे भोजन के बाद आँत में जीवाणु रहते हैं।","sw.q":"उनके पास लैक्टोज़ (दूध की शर्करा) {L} mM और ग्लूकोज़ {G} mM है (mM: मिलीमोलर, कितना घुला है)।","sw.idea":"जीवाणु जीन तभी चालू करते हैं जब ज़रूरत हो। एक <b>निरोधक</b> लैक्टोज़ जीनों पर ताले की तरह बैठता है; लैक्टोज़ उसे हटा देता है। ग्लूकोज़ उनका पसंदीदा भोजन है, इसलिए जब तक ग्लूकोज़ है, सहायक प्रोटीन चला जाता है और जीन धीमे रहते हैं।","sw.l0":"लैक्टोज़ नहीं: ताला लगा रहता है, इसलिए निरोधक केवल <b>0 %</b> समय हटा रहता है।","sw.l":"ताला हटा: {L} ÷ ({L} + 0.5) ≈ <b>{f} %</b> समय।","sw.g0":"ग्लूकोज़ नहीं, इसलिए सहायक प्रोटीन <b>100 %</b> समय जुड़ा रहता है।","sw.g":"सहायक जुड़ा: 0.5 ÷ (0.5 + {G}) ≈ <b>{f} %</b> समय।","sw.e.on":"जीन चालू = {a} % × {b} % ≈ <b>{E} %</b>, प्रति कोशिका लगभग {n} एंज़ाइम अणु: जीन चालू।","sw.e.low":"जीन चालू = {a} % × {b} % ≈ <b>{E} %</b>, प्रति कोशिका लगभग {n} एंज़ाइम अणु: जीन धीमे।","sw.e.off":"जीन चालू = {a} % × {b} % ≈ <b>{E} %</b>, प्रति कोशिका लगभग {n} एंज़ाइम अणु: जीन बंद।","sw.try.down":"करके देखिए: ग्लूकोज़ को 0 तक घटाइए और बड़े लेबल को \"जीन चालू\" में बदलते देखिए।","sw.try.up":"करके देखिए: ग्लूकोज़ स्लाइडर बढ़ाइए और बड़े लेबल को \"जीन चालू\" से धीमे या बंद में गिरते देखिए।",
  "gb.o1":"यूकैरियोट में ओपेरॉन नहीं होते: हर जीन का अपना उन्नायक होता है, और वर्धकों व शांतकों से जुड़े अनुलेखन कारक (सक्रियक और दमनक) उसे बढ़ाते या घटाते हैं। मेथिलित डीएनए और कसकर लिपटे हिस्टोन जीन को शांत करते हैं; ऐसीटिलित हिस्टोन डीएनए को ढीला करते हैं ताकि वह पढ़ा जा सके। ये एपिजेनेटिक चिह्न संतति कोशिकाओं में जा सकते हैं।",
  "gb.oq.meth":"किसी जीन का उन्नायक बहुत अधिक मेथिलित हो जाता है। उसके अनुलेखन का क्या होगा?",
  "gb.oq.act":"यकृत कोशिका में उस जीन का सक्रियक प्रोटीन नहीं है जिसे त्वचा कोशिकाएँ व्यक्त करती हैं। क्या यकृत कोशिका में वह जीन पढ़ा जाएगा?",
  "gb.oq.acet":"एक दवा किसी जीन के पास हिस्टोन ऐसीटिलीकरण बढ़ाती है। जीन अधिक सक्रिय होगा या कम?",
  "gb.oq.rep":"एक दमनक किसी जीन के शांतक से जुड़ता है। उसके संदेशवाहक आरएनए की मात्रा का क्या होगा?",
  "gb.os1":"यूकैरियोटी जीन अनुलेखन कारकों और डीएनए के कसाव से नियंत्रित होते हैं",
  "gb.os.meth":"मेथिल समूह ऐसे प्रोटीन बुलाते हैं जो डीएनए को कसकर लपेटते हैं",
  "gb.os.act":"हर प्रकार की कोशिका अलग सक्रियक बनाती है, इसलिए अलग जीन पढ़ती है",
  "gb.os.acet":"ऐसीटिल समूह हिस्टोन ढीले कर डीएनए को आरएनए पॉलिमरेज़ के लिए खोलते हैं",
  "gb.os.rep":"दमनक अनुलेखन की शुरुआत रोकता है",
  "gb.oa.meth":"शांत (बहुत कम या कोई अनुलेखन नहीं)",
  "gb.oa.act":"नहीं: सक्रियक के बिना जीन बंद रहता है",
  "gb.oa.acet":"अधिक सक्रिय",
  "gb.oa.rep":"कम संदेशवाहक आरएनए (जीन मंद)",
  "name":"जीन नियमन: लैक ओपेरॉन",
  "fsub":"E = लैक्टोज़ वाले जीन कितने चालू हैं, L = लैक्टोज़ (प्रेरक), G = ग्लूकोज़, K = 0.5 mM; fL = निरोधक के हटे रहने का अंश, fC = सहायक प्रोटीन के जुड़े रहने का अंश",
  "idea":"जीवाणु हर प्रोटीन हर समय नहीं बनाते। ई. कोलाई में लैक्टोज़ के उपयोग वाले जीन (z, y, a) लैक ओपेरॉन में साथ-साथ होते हैं। एक निरोधक प्रोटीन प्रचालक पर बैठकर आरएनए पॉलीमरेज़ को रोकता है। लैक्टोज़ निरोधक को हटा देता है (यह प्रेरक है), और ग्लूकोज़ कम होने पर एक सहायक प्रोटीन उन्नायक को बढ़ावा देता है।",
  "p.L":"लैक्टोज़ L","p.G":"ग्लूकोज़ G",
  "ex.flask":"🧪 लैक्टोज़ के साथ ई. कोलाई","ex.milk":"🥛 दूध की शर्करा पचाते जीवाणु","ex.factory":"🏭 कारखाने में जीन चालू करना","ex.gut":"🍬 पहले ग्लूकोज़: आँत के जीवाणु",
  "v.fL":"निरोधक हटा fL","v.fC":"सहायक प्रोटीन जुड़ा fC","v.E":"जीन चालू E","v.n":"प्रति कोशिका एंज़ाइम अणु",
  "t1":"{L} mM लैक्टोज़ पर निरोधक {fL} % समय हटा रहता है, और {G} mM ग्लूकोज़ पर सहायक प्रोटीन {fC} % समय जुड़ा रहता है, इसलिए जीन {E} % चालू हैं: प्रति कोशिका लगभग {n} एंज़ाइम अणु।",
  "t2off":"क्यों: लैक्टोज़ न हो तो निरोधक प्रचालक पर बैठा रहता है, आरएनए पॉलीमरेज़ आगे नहीं बढ़ पाता और जीन बंद रहते हैं। बेकार के एंज़ाइम बनाना ऊर्जा की बर्बादी होगी।",
  "t2on":"क्यों: लैक्टोज़ (एलोलैक्टोज़ के रूप में) निरोधक से जुड़कर उसका आकार बदल देता है, और वह प्रचालक से हट जाता है। अब आरएनए पॉलीमरेज़ z, y, a को एक एमआरएनए में बदल सकता है, और कोशिका लैक्टोज़ लेने व तोड़ने के एंज़ाइम बनाती है।",
  "t2glu":"क्यों: ग्लूकोज़ आसान भोजन है। ग्लूकोज़ होने पर चक्रीय एएमपी कम रहता है, सहायक प्रोटीन उन्नायक छोड़ देता है और आरएनए पॉलीमरेज़ मुश्किल से शुरू होता है, इसलिए लैक्टोज़ होने पर भी जीन कम चालू रहते हैं। कोशिका पहले ग्लूकोज़ खाती है।",
  "t3.flask":"विद्यालय प्रयोगशाला के फ़्लास्क में केवल लैक्टोज़ हो तो ई. कोलाई कुछ ही मिनटों में लैक जीन चालू कर देता है। लैक्टोज़ हटाने पर जीन फिर बंद हो जाते हैं।",
  "t3.milk":"दूध की शर्करा लैक्टोज़ है। आँत और दही के जीवाणु इसे लेने और ग्लूकोज़ व गैलेक्टोज़ में तोड़ने वाले जीन चालू करते हैं। जिन वयस्कों में लैक्टेज़ एंज़ाइम कम हो जाता है, उन्हें दूध से परेशानी हो सकती है; डॉक्टर से सलाह लें।",
  "t3.factory":"जैव प्रौद्योगिकी कारखाने लैक स्विच का जानबूझकर उपयोग करते हैं: वे उपयोगी जीन (जैसे मानव इंसुलिन) को लैक उन्नायक के बाद लगाते हैं और जीवाणु बढ़ जाने पर ही प्रेरक डालते हैं, ताकि प्रोटीन सही समय पर बने।",
  "t3.gut":"दोनों शर्कराएँ हों तो जीवाणु पहले ग्लूकोज़ खाते हैं और ग्लूकोज़ खत्म होने पर ही लैक्टोज़ जीन चालू करते हैं। बीच में वृद्धि थोड़ी रुकती है: वृद्धि के दो दौर, जिसे द्विचरणी वृद्धि कहते हैं।",
  "t4":"पूछिए: लैक्टोज़ 0 कीजिए — निरोधक क्या करता है? अब बहुत लैक्टोज़ और बहुत ग्लूकोज़ डालिए: ओपेरॉन फिर भी लगभग बंद क्यों है?",
  "q1":"बोर्ड पर: लैक्टोज़ {L} mM और ग्लूकोज़ {G} mM (K = 0.5 mM)। लैक जीन कितने चालू हैं?",
  "q2":"ई. कोलाई को {L} mM लैक्टोज़ में बिना ग्लूकोज़ के उगाया जाता है (fC = 1)। लैक जीन कितने चालू होंगे? (K = 0.5 mM)",
  "q3":"बहुत लैक्टोज़ होने पर निरोधक 90 % समय हटा रहता है। अब {G} mM ग्लूकोज़ डाला जाता है (K = 0.5 mM)। नया स्तर E ज्ञात कीजिए।",
  "q4":"एक कोशिका में लैक जीन {E} % चालू हैं। एंज़ाइम ≈ 5 + 30 × E से, उसमें बीटा-गैलेक्टोसिडेज़ के कितने अणु होंगे?",
  "s4a":"30 × {E} = {x}",
  "a4":"लगभग {n} अणु",
  "c.ex.flask":"फ़्लास्क: केवल लैक्टोज़","c.ex.milk":"दूध की शर्करा (लैक्टोज़)","c.ex.factory":"जैव रिएक्टर: प्रेरक डाला","c.ex.gut":"आँत: ग्लूकोज़ + लैक्टोज़",
  "c.ron":"निरोधक प्रचालक पर","c.roff":"निरोधक हट गया","c.lac":"लैक्टोज़","c.glu":"ग्लूकोज़","c.cap":"सहायक",
  "c.on":"जीन चालू","c.low":"जीन धीमे","c.offg":"जीन बंद",
  "c.P":"उन्नायक: यहाँ से आरएनए पॉलीमरेज़ शुरू","c.O":"प्रचालक: निरोधक की जगह","c.zya":"लैक्टोज़ लेने और तोड़ने वाले जीन",
  "c.fL":"निरोधक हटा (fL)","c.fC":"सहायक जुड़ा (fC)","c.E":"जीन चालू (E)","c.n":"प्रति कोशिका एंज़ाइम ≈ {n}","c.rule1":"लैक्टोज़ → निरोधक हटा → जीन चालू","c.rule2":"ग्लूकोज़ → सहायक हटा → जीन धीमे"
 },
 te:{
   "sw.st.flask":"ప్రయోగశాల ఫ్లాస్క్‌లో ఈ. కోలై బ్యాక్టీరియా పెరుగుతోంది.","sw.st.milk":"బ్యాక్టీరియా పాల చక్కెరను జీర్ణం చేస్తోంది.","sw.st.factory":"ఒక కర్మాగార ట్యాంకులో బ్యాక్టీరియాకు జన్యువులను ఆన్ చేయమని చెబుతారు.","sw.st.gut":"తీపి భోజనం తర్వాత పేగులో బ్యాక్టీరియా ఉంటుంది.","sw.q":"వాటి దగ్గర లాక్టోజ్ (పాల చక్కెర) {L} mM, గ్లూకోజ్ {G} mM ఉన్నాయి (mM: మిల్లీమోలార్, ఎంత కరిగి ఉంది).","sw.idea":"బ్యాక్టీరియా అవసరమైనప్పుడే జన్యువులను ఆన్ చేస్తుంది. ఒక <b>నిరోధకం</b> లాక్టోజ్ జన్యువులపై తాళంలా కూర్చుంటుంది; లాక్టోజ్ దాన్ని తీసేస్తుంది. గ్లూకోజ్ వాటికి ఇష్టమైన ఆహారం, కాబట్టి గ్లూకోజ్ ఉన్నంత వరకు సహాయక ప్రోటీన్ వెళ్ళిపోతుంది, జన్యువులు తక్కువగా ఉంటాయి.","sw.l0":"లాక్టోజ్ లేదు: తాళం అలాగే ఉంటుంది, కాబట్టి నిరోధకం <b>0 %</b> సమయం మాత్రమే తొలగి ఉంటుంది.","sw.l":"తాళం తొలగింది: {L} ÷ ({L} + 0.5) ≈ <b>{f} %</b> సమయం.","sw.g0":"గ్లూకోజ్ లేదు, కాబట్టి సహాయక ప్రోటీన్ <b>100 %</b> సమయం అంటి ఉంటుంది.","sw.g":"సహాయకం అంటింది: 0.5 ÷ (0.5 + {G}) ≈ <b>{f} %</b> సమయం.","sw.e.on":"జన్యువులు పనిలో = {a} % × {b} % ≈ <b>{E} %</b>, ప్రతి కణంలో సుమారు {n} ఎంజైమ్ అణువులు: జన్యువులు ఆన్.","sw.e.low":"జన్యువులు పనిలో = {a} % × {b} % ≈ <b>{E} %</b>, ప్రతి కణంలో సుమారు {n} ఎంజైమ్ అణువులు: జన్యువులు తక్కువ.","sw.e.off":"జన్యువులు పనిలో = {a} % × {b} % ≈ <b>{E} %</b>, ప్రతి కణంలో సుమారు {n} ఎంజైమ్ అణువులు: జన్యువులు ఆఫ్.","sw.try.down":"ప్రయత్నించండి: గ్లూకోజ్‌ను 0 కి తగ్గించి, పెద్ద లేబుల్ \"జన్యువులు ఆన్\" గా మారడం చూడండి.","sw.try.up":"ప్రయత్నించండి: గ్లూకోజ్ స్లైడర్ పెంచి, పెద్ద లేబుల్ \"జన్యువులు ఆన్\" నుండి తక్కువ లేదా ఆఫ్‌కు పడిపోవడం చూడండి.",
  "gb.o1":"యూకారియోట్లలో ఒపెరాన్లు ఉండవు: ప్రతి జన్యువుకు సొంత ప్రమోటర్, వర్ధకాలు, నిశ్శబ్దకాలకు అతుక్కున్న లిప్యంతరీకరణ కారకాలు (క్రియాశీలకాలు, నిరోధకాలు) దాన్ని పెంచుతాయి లేదా తగ్గిస్తాయి. మిథైలేటెడ్ డీఎన్ఏ, గట్టిగా చుట్టిన హిస్టోన్లు జన్యువులను నిశ్శబ్దం చేస్తాయి; ఎసిటైలేటెడ్ హిస్టోన్లు డీఎన్ఏ ను వదులు చేసి చదవనిస్తాయి. ఈ ఎపిజెనెటిక్ గుర్తులు పిల్ల కణాలకు వెళ్ళవచ్చు.",
  "gb.oq.meth":"ఒక జన్యువు ప్రమోటర్ బాగా మిథైలేట్ అయింది. దాని లిప్యంతరీకరణకు ఏమవుతుంది?",
  "gb.oq.act":"చర్మ కణాలు వ్యక్తపరిచే జన్యువుకు క్రియాశీలక ప్రోటీన్ కాలేయ కణంలో లేదు. కాలేయ కణంలో ఆ జన్యువు చదవబడుతుందా?",
  "gb.oq.acet":"ఒక మందు జన్యువు దగ్గర హిస్టోన్ ఎసిటైలేషన్ పెంచుతుంది. జన్యువు ఎక్కువ చురుకా, తక్కువా?",
  "gb.oq.rep":"ఒక నిరోధకం జన్యువు నిశ్శబ్దకానికి అతుక్కుంది. దాని సందేశ ఆర్ఎన్ఏ పరిమాణానికి ఏమవుతుంది?",
  "gb.os1":"యూకారియోటిక్ జన్యువులు లిప్యంతరీకరణ కారకాలతో, డీఎన్ఏ ఎంత గట్టిగా చుట్టి ఉందో దానితో నియంత్రించబడతాయి",
  "gb.os.meth":"మిథైల్ సమూహాలు డీఎన్ఏ ను గట్టిగా చుట్టే ప్రోటీన్లను ఆకర్షిస్తాయి",
  "gb.os.act":"ప్రతి కణ రకం వేర్వేరు క్రియాశీలకాలు తయారుచేస్తుంది, కాబట్టి వేర్వేరు జన్యువులు చదువుతుంది",
  "gb.os.acet":"ఎసిటైల్ సమూహాలు హిస్టోన్లను వదులు చేసి డీఎన్ఏ ను ఆర్ఎన్ఏ పాలిమరేజ్‌కు తెరుస్తాయి",
  "gb.os.rep":"నిరోధకం లిప్యంతరీకరణ ప్రారంభాన్ని అడ్డుకుంటుంది",
  "gb.oa.meth":"నిశ్శబ్దం (అతి తక్కువ లేదా లిప్యంతరీకరణ లేదు)",
  "gb.oa.act":"లేదు: క్రియాశీలకం లేకుండా జన్యువు ఆఫ్‌లోనే",
  "gb.oa.acet":"ఎక్కువ చురుకు",
  "gb.oa.rep":"తక్కువ సందేశ ఆర్ఎన్ఏ (జన్యువు తగ్గింది)",
  "name":"జన్యు నియంత్రణ: లాక్ ఒపెరాన్",
  "fsub":"E = లాక్టోజ్ జన్యువులు ఎంత పనిచేస్తున్నాయి, L = లాక్టోజ్ (ప్రేరకం), G = గ్లూకోజ్, K = 0.5 mM; fL = నిరోధకం తొలగి ఉండే భాగం, fC = సహాయక ప్రోటీన్ అంటి ఉండే భాగం",
  "idea":"బ్యాక్టీరియా ప్రతి ప్రోటీన్‌ను ఎప్పుడూ తయారు చేయవు. ఈ. కోలైలో లాక్టోజ్ వాడుకునే జన్యువులు (z, y, a) లాక్ ఒపెరాన్‌లో కలిసి ఉంటాయి. ఒక నిరోధక ప్రోటీన్ ఆపరేటర్‌పై కూర్చుని ఆర్ఎన్ఏ పాలిమరేజ్‌ను అడ్డుకుంటుంది. లాక్టోజ్ నిరోధకాన్ని తొలగిస్తుంది (ఇది ప్రేరకం), గ్లూకోజ్ తక్కువగా ఉన్నప్పుడు ఒక సహాయక ప్రోటీన్ ప్రమోటర్‌ను బలపరుస్తుంది.",
  "p.L":"లాక్టోజ్ L","p.G":"గ్లూకోజ్ G",
  "ex.flask":"🧪 లాక్టోజ్‌తో ఈ. కోలై","ex.milk":"🥛 పాల చక్కెరను జీర్ణం చేసే బ్యాక్టీరియా","ex.factory":"🏭 కర్మాగారంలో జన్యువులను ఆన్ చేయడం","ex.gut":"🍬 ముందు గ్లూకోజ్: ప్రేగులోని బ్యాక్టీరియా",
  "v.fL":"నిరోధకం తొలగింది fL","v.fC":"సహాయక ప్రోటీన్ అంటింది fC","v.E":"జన్యువులు పనిలో E","v.n":"ప్రతి కణంలో ఎంజైమ్ అణువులు",
  "t1":"{L} mM లాక్టోజ్ వద్ద నిరోధకం {fL} % సమయం తొలగి ఉంటుంది, {G} mM గ్లూకోజ్ వద్ద సహాయక ప్రోటీన్ {fC} % సమయం అంటి ఉంటుంది, కాబట్టి జన్యువులు {E} % పనిచేస్తాయి: ప్రతి కణంలో దాదాపు {n} ఎంజైమ్ అణువులు.",
  "t2off":"ఎందుకు: లాక్టోజ్ లేకపోతే నిరోధకం ఆపరేటర్‌పై కూర్చుంటుంది, ఆర్ఎన్ఏ పాలిమరేజ్ ముందుకు వెళ్ళలేదు, జన్యువులు ఆగి ఉంటాయి. అవసరం లేని ఎంజైములు తయారు చేస్తే శక్తి వృథా అవుతుంది.",
  "t2on":"ఎందుకు: లాక్టోజ్ (అల్లోలాక్టోజ్ రూపంలో) నిరోధకానికి అంటుకుని దాని ఆకారం మారుస్తుంది, అది ఆపరేటర్ నుండి విడిపోతుంది. ఇప్పుడు ఆర్ఎన్ఏ పాలిమరేజ్ z, y, a లను ఒకే ఎంఆర్ఎన్ఏగా ప్రతి చేస్తుంది, కణం లాక్టోజ్‌ను తీసుకుని విడగొట్టే ఎంజైములను తయారు చేస్తుంది.",
  "t2glu":"ఎందుకు: గ్లూకోజ్ సులభమైన ఆహారం. గ్లూకోజ్ ఉన్నప్పుడు చక్రీయ ఏఎంపీ తక్కువగా ఉంటుంది, సహాయక ప్రోటీన్ ప్రమోటర్‌ను వదిలేస్తుంది, ఆర్ఎన్ఏ పాలిమరేజ్ అరుదుగా మొదలవుతుంది; కాబట్టి లాక్టోజ్ ఉన్నా జన్యువులు తక్కువగా పనిచేస్తాయి. కణం ముందు గ్లూకోజ్ వాడుకుంటుంది.",
  "t3.flask":"పాఠశాల ప్రయోగశాల ఫ్లాస్క్‌లో లాక్టోజ్ ఒక్కటే చక్కెరగా ఉంటే, ఈ. కోలై కొన్ని నిమిషాల్లో లాక్ జన్యువులను ఆన్ చేస్తుంది. లాక్టోజ్ తీసేస్తే జన్యువులు మళ్ళీ ఆగిపోతాయి.",
  "t3.milk":"పాల చక్కెర లాక్టోజ్. ప్రేగు, పెరుగు బ్యాక్టీరియా దానిని తీసుకుని గ్లూకోజ్, గెలాక్టోజ్‌గా విడగొట్టే జన్యువులను ఆన్ చేస్తాయి. పెద్దయ్యాక లాక్టేజ్ ఎంజైమ్ తగ్గినవారికి పాలు తాగితే ఇబ్బంది కలగవచ్చు; వైద్యుని సలహా తీసుకోండి.",
  "t3.factory":"బయోటెక్ కర్మాగారాలు లాక్ స్విచ్‌ను కావాలనే వాడతాయి: ఉపయోగకరమైన జన్యువును (మానవ ఇన్సులిన్ వంటిది) లాక్ ప్రమోటర్ తర్వాత పెట్టి, బ్యాక్టీరియా పెరిగాకే ప్రేరకం కలుపుతాయి, అప్పుడు ప్రోటీన్ సరైన సమయంలో తయారవుతుంది.",
  "t3.gut":"రెండు చక్కెరలు ఉన్నప్పుడు బ్యాక్టీరియా ముందు గ్లూకోజ్ తింటాయి, అది అయిపోయాకే లాక్టోజ్ జన్యువులను ఆన్ చేస్తాయి. మధ్యలో పెరుగుదల కొంచెం ఆగుతుంది: రెండు దశల పెరుగుదల, దీనిని ద్విదశ పెరుగుదల అంటారు.",
  "t4":"అడగండి: లాక్టోజ్‌ను 0 చేయండి — నిరోధకం ఏం చేస్తుంది? ఇప్పుడు చాలా లాక్టోజ్, చాలా గ్లూకోజ్ కలపండి: ఒపెరాన్ ఇంకా దాదాపు ఆగి ఎందుకు ఉంది?",
  "q1":"బోర్డుపై: లాక్టోజ్ {L} mM, గ్లూకోజ్ {G} mM (K = 0.5 mM). లాక్ జన్యువులు ఎంత పనిచేస్తున్నాయి?",
  "q2":"ఈ. కోలైని {L} mM లాక్టోజ్‌తో, గ్లూకోజ్ లేకుండా పెంచారు (fC = 1). లాక్ జన్యువులు ఎంత పనిచేస్తాయి? (K = 0.5 mM)",
  "q3":"చాలా లాక్టోజ్ ఉన్నప్పుడు నిరోధకం 90 % సమయం తొలగి ఉంటుంది. ఇప్పుడు {G} mM గ్లూకోజ్ కలిపారు (K = 0.5 mM). కొత్త స్థాయి E కనుగొనండి.",
  "q4":"ఒక కణంలో లాక్ జన్యువులు {E} % పనిచేస్తున్నాయి. ఎంజైములు ≈ 5 + 30 × E అయితే, అందులో బీటా-గెలాక్టోసిడేజ్ అణువులు ఎన్ని?",
  "s4a":"30 × {E} = {x}",
  "a4":"దాదాపు {n} అణువులు",
  "c.ex.flask":"ఫ్లాస్క్: లాక్టోజ్ మాత్రమే","c.ex.milk":"పాల చక్కెర (లాక్టోజ్)","c.ex.factory":"బయోరియాక్టర్: ప్రేరకం కలిపారు","c.ex.gut":"ప్రేగు: గ్లూకోజ్ + లాక్టోజ్",
  "c.ron":"నిరోధకం ఆపరేటర్‌పై","c.roff":"నిరోధకం తొలగింది","c.lac":"లాక్టోజ్","c.glu":"గ్లూకోజ్","c.cap":"సహాయకం",
  "c.on":"జన్యువులు ఆన్","c.low":"జన్యువులు తక్కువ","c.offg":"జన్యువులు ఆఫ్",
  "c.P":"ప్రమోటర్: ఆర్ఎన్ఏ పాలిమరేజ్ ఇక్కడ మొదలు","c.O":"ఆపరేటర్: నిరోధకం స్థానం","c.zya":"లాక్టోజ్‌ను తీసుకుని విడగొట్టే జన్యువులు",
  "c.fL":"నిరోధకం తొలగింది (fL)","c.fC":"సహాయకం అంటింది (fC)","c.E":"జన్యువులు పనిలో (E)","c.n":"ప్రతి కణంలో ఎంజైములు ≈ {n}","c.rule1":"లాక్టోజ్ → నిరోధకం తొలగు → జన్యువులు ఆన్","c.rule2":"గ్లూకోజ్ → సహాయకం లేదు → జన్యువులు తక్కువ"
 },
 ta:{
   "sw.st.flask":"ஆய்வகக் குடுவையில் ஈ. கோலை பாக்டீரியா வளர்கிறது.","sw.st.milk":"பாக்டீரியா பால் சர்க்கரையைச் செரிக்கிறது.","sw.st.factory":"ஒரு தொழிற்சாலைத் தொட்டியில் பாக்டீரியாவை மரபணுக்களை இயக்கச் சொல்கிறார்கள்.","sw.st.gut":"இனிப்பு உணவுக்குப் பின் குடலில் பாக்டீரியா வாழ்கிறது.","sw.q":"அவற்றிடம் லாக்டோஸ் (பால் சர்க்கரை) {L} mM, குளுக்கோஸ் {G} mM உள்ளன (mM: மில்லிமோலார், எவ்வளவு கரைந்துள்ளது).","sw.idea":"பாக்டீரியா தேவைப்படும்போது மட்டுமே மரபணுக்களை இயக்குகிறது. ஒரு <b>அடக்கி</b> லாக்டோஸ் மரபணுக்கள் மீது பூட்டு போல அமர்கிறது; லாக்டோஸ் அதை இழுத்து நீக்குகிறது. குளுக்கோஸ் அவற்றின் விருப்ப உணவு, எனவே குளுக்கோஸ் இருக்கும்வரை உதவிப் புரதம் விலகிவிடுகிறது, மரபணுக்கள் குறைவாகவே இருக்கின்றன.","sw.l0":"லாக்டோஸ் இல்லை: பூட்டு அப்படியே இருக்கிறது, எனவே அடக்கி <b>0 %</b> நேரம் மட்டுமே விலகியுள்ளது.","sw.l":"பூட்டு விலகியது: {L} ÷ ({L} + 0.5) ≈ <b>{f} %</b> நேரம்.","sw.g0":"குளுக்கோஸ் இல்லை, எனவே உதவிப் புரதம் <b>100 %</b> நேரம் ஒட்டியுள்ளது.","sw.g":"உதவி ஒட்டியது: 0.5 ÷ (0.5 + {G}) ≈ <b>{f} %</b> நேரம்.","sw.e.on":"மரபணுக்கள் இயக்கம் = {a} % × {b} % ≈ <b>{E} %</b>, ஒரு செல்லில் சுமார் {n} நொதி மூலக்கூறுகள்: மரபணுக்கள் இயக்கம்.","sw.e.low":"மரபணுக்கள் இயக்கம் = {a} % × {b} % ≈ <b>{E} %</b>, ஒரு செல்லில் சுமார் {n} நொதி மூலக்கூறுகள்: மரபணுக்கள் குறைவு.","sw.e.off":"மரபணுக்கள் இயக்கம் = {a} % × {b} % ≈ <b>{E} %</b>, ஒரு செல்லில் சுமார் {n} நொதி மூலக்கூறுகள்: மரபணுக்கள் அணைவு.","sw.try.down":"செய்து பாருங்கள்: குளுக்கோஸை 0 வரை குறைத்து, பெரிய குறிப்பு \"மரபணுக்கள் இயக்கம்\" என மாறுவதைப் பாருங்கள்.","sw.try.up":"செய்து பாருங்கள்: குளுக்கோஸ் நழுவியை உயர்த்தி, பெரிய குறிப்பு \"மரபணுக்கள் இயக்கம்\" என்பதிலிருந்து குறைவு அல்லது அணைவு என இறங்குவதைப் பாருங்கள்.",
  "gb.o1":"மெய்க்கருவுயிரிகளில் ஓபரான்கள் இல்லை: ஒவ்வொரு மரபணுவுக்கும் தனி ஊக்குவிப்பான்; மேம்படுத்திகள், அமைதிப்படுத்திகளுடன் இணைந்த படியெடுத்தல் காரணிகள் (செயலூக்கிகள், அடக்கிகள்) அதைக் கூட்டுகின்றன அல்லது குறைக்கின்றன. மெத்தில் ஏற்றப்பட்ட டிஎன்ஏ வும் இறுக்கமான ஹிஸ்டோன்களும் மரபணுக்களை அமைதியாக்குகின்றன; அசிட்டைல் ஏற்றப்பட்ட ஹிஸ்டோன்கள் டிஎன்ஏ வைத் தளர்த்திப் படிக்க விடுகின்றன. இந்த மரபுசார் குறிகள் மகள் செல்களுக்குச் செல்லலாம்.",
  "gb.oq.meth":"ஒரு மரபணுவின் ஊக்குவிப்பான் அதிகமாக மெத்தில் ஏற்றப்படுகிறது. அதன் படியெடுத்தலுக்கு என்ன ஆகும்?",
  "gb.oq.act":"தோல் செல்கள் வெளிப்படுத்தும் மரபணுவின் செயலூக்கிப் புரதம் கல்லீரல் செல்லில் இல்லை. கல்லீரல் செல்லில் அந்த மரபணு படிக்கப்படுமா?",
  "gb.oq.acet":"ஒரு மருந்து ஒரு மரபணுவின் அருகே ஹிஸ்டோன் அசிட்டைலேற்றத்தைக் கூட்டுகிறது. மரபணு அதிகம் இயங்குமா, குறைவாகவா?",
  "gb.oq.rep":"ஒரு அடக்கி ஒரு மரபணுவின் அமைதிப்படுத்தியுடன் இணைகிறது. அதன் தூது ஆர்என்ஏ அளவுக்கு என்ன ஆகும்?",
  "gb.os1":"மெய்க்கருவுயிரி மரபணுக்கள் படியெடுத்தல் காரணிகளாலும் டிஎன்ஏ எவ்வளவு இறுக்கமாக உள்ளது என்பதாலும் கட்டுப்படுகின்றன",
  "gb.os.meth":"மெத்தில் தொகுதிகள் டிஎன்ஏ வை இறுக்கும் புரதங்களை ஈர்க்கின்றன",
  "gb.os.act":"ஒவ்வொரு செல் வகையும் வேறு செயலூக்கிகளை உருவாக்குவதால் வேறு மரபணுக்களைப் படிக்கிறது",
  "gb.os.acet":"அசிட்டைல் தொகுதிகள் ஹிஸ்டோன்களைத் தளர்த்தி டிஎன்ஏ வை ஆர்என்ஏ பாலிமரேஸுக்குத் திறக்கின்றன",
  "gb.os.rep":"அடக்கி படியெடுத்தலின் தொடக்கத்தைத் தடுக்கிறது",
  "gb.oa.meth":"அமைதியாக்கப்பட்டது (மிகக் குறைவு அல்லது படியெடுத்தல் இல்லை)",
  "gb.oa.act":"இல்லை: செயலூக்கி இல்லாமல் மரபணு அணைந்தே இருக்கும்",
  "gb.oa.acet":"அதிகம் இயங்கும்",
  "gb.oa.rep":"குறைந்த தூது ஆர்என்ஏ (மரபணு குறைக்கப்பட்டது)",
  "name":"மரபணு ஒழுங்குபடுத்தல்: லாக் ஓபரான்",
  "fsub":"E = லாக்டோஸ் மரபணுக்கள் எவ்வளவு இயங்குகின்றன, L = லாக்டோஸ் (தூண்டி), G = குளுக்கோஸ், K = 0.5 mM; fL = அடக்கி விலகியிருக்கும் பங்கு, fC = உதவிப் புரதம் ஒட்டியிருக்கும் பங்கு",
  "idea":"பாக்டீரியா எல்லாப் புரதங்களையும் எப்போதும் தயாரிப்பதில்லை. ஈ. கோலையில் லாக்டோஸைப் பயன்படுத்தும் மரபணுக்கள் (z, y, a) லாக் ஓபரானில் ஒன்றாக உள்ளன. ஒரு அடக்கி புரதம் இயக்கியின் மீது அமர்ந்து ஆர்என்ஏ பாலிமரேஸைத் தடுக்கிறது. லாக்டோஸ் அடக்கியை விலக்குகிறது (இது தூண்டி); குளுக்கோஸ் குறைவாக இருக்கும்போது ஒரு உதவிப் புரதம் தொடக்கியை வலுப்படுத்துகிறது.",
  "p.L":"லாக்டோஸ் L","p.G":"குளுக்கோஸ் G",
  "ex.flask":"🧪 லாக்டோஸுடன் ஈ. கோலை","ex.milk":"🥛 பால் சர்க்கரையைச் செரிக்கும் பாக்டீரியா","ex.factory":"🏭 தொழிற்சாலையில் மரபணுக்களை இயக்குதல்","ex.gut":"🍬 முதலில் குளுக்கோஸ்: குடல் பாக்டீரியா",
  "v.fL":"அடக்கி விலகியது fL","v.fC":"உதவிப் புரதம் ஒட்டியது fC","v.E":"மரபணுக்கள் இயக்கம் E","v.n":"ஒரு செல்லில் நொதி மூலக்கூறுகள்",
  "t1":"{L} mM லாக்டோஸில் அடக்கி {fL} % நேரம் விலகியிருக்கிறது, {G} mM குளுக்கோஸில் உதவிப் புரதம் {fC} % நேரம் ஒட்டியிருக்கிறது, எனவே மரபணுக்கள் {E} % இயங்குகின்றன: ஒரு செல்லில் சுமார் {n} நொதி மூலக்கூறுகள்.",
  "t2off":"ஏன்: லாக்டோஸ் இல்லையென்றால் அடக்கி இயக்கியின் மீது அமர்கிறது, ஆர்என்ஏ பாலிமரேஸ் முன்னேற முடியாது, மரபணுக்கள் அணைந்திருக்கும். தேவையற்ற நொதிகளைத் தயாரிப்பது ஆற்றல் வீண்.",
  "t2on":"ஏன்: லாக்டோஸ் (அல்லோலாக்டோஸாக) அடக்கியுடன் இணைந்து அதன் வடிவத்தை மாற்றுகிறது, அது இயக்கியிலிருந்து விலகுகிறது. இப்போது ஆர்என்ஏ பாலிமரேஸ் z, y, a ஐ ஒரே எம்ஆர்என்ஏவாக நகலெடுக்கிறது; செல் லாக்டோஸை உள்ளெடுத்து உடைக்கும் நொதிகளைத் தயாரிக்கிறது.",
  "t2glu":"ஏன்: குளுக்கோஸ் எளிதான உணவு. குளுக்கோஸ் இருக்கும்போது வளைய ஏஎம்பி குறைவாக இருக்கும், உதவிப் புரதம் தொடக்கியை விட்டு விலகும், ஆர்என்ஏ பாலிமரேஸ் அரிதாகவே தொடங்கும்; எனவே லாக்டோஸ் இருந்தாலும் மரபணுக்கள் குறைவாக இயங்கும். செல் முதலில் குளுக்கோஸைப் பயன்படுத்துகிறது.",
  "t3.flask":"பள்ளி ஆய்வகக் குடுவையில் லாக்டோஸ் மட்டுமே சர்க்கரையாக இருந்தால், ஈ. கோலை சில நிமிடங்களில் லாக் மரபணுக்களை இயக்குகிறது. லாக்டோஸை நீக்கினால் மரபணுக்கள் மீண்டும் அணைகின்றன.",
  "t3.milk":"பால் சர்க்கரை என்பது லாக்டோஸ். குடல், தயிர் பாக்டீரியாக்கள் அதை உள்ளெடுத்து குளுக்கோஸ், காலக்டோஸாக உடைக்கும் மரபணுக்களை இயக்குகின்றன. பெரியவர்களில் லாக்டேஸ் நொதி குறைந்தால் பால் குடித்ததும் தொல்லை ஏற்படலாம்; மருத்துவரிடம் ஆலோசனை பெறவும்.",
  "t3.factory":"உயிரித் தொழில்நுட்ப ஆலைகள் லாக் சுவிட்சை வேண்டுமென்றே பயன்படுத்துகின்றன: பயனுள்ள மரபணுவை (மனித இன்சுலின் போன்றது) லாக் தொடக்கிக்குப் பின் வைத்து, பாக்டீரியா வளர்ந்த பின்பே தூண்டியைச் சேர்க்கின்றன; புரதம் சரியான நேரத்தில் உருவாகிறது.",
  "t3.gut":"இரு சர்க்கரைகளும் இருந்தால் பாக்டீரியா முதலில் குளுக்கோஸை உண்கின்றன, அது தீர்ந்த பின்பே லாக்டோஸ் மரபணுக்களை இயக்குகின்றன. இடையில் வளர்ச்சி சற்று நிற்கிறது: இரு கட்ட வளர்ச்சி எனப்படும்.",
  "t4":"கேளுங்கள்: லாக்டோஸை 0 ஆக்குங்கள் — அடக்கி என்ன செய்கிறது? இப்போது நிறைய லாக்டோஸும் நிறைய குளுக்கோஸும் சேர்த்தால் ஓபரான் ஏன் பெரும்பாலும் அணைந்திருக்கிறது?",
  "q1":"பலகையில்: லாக்டோஸ் {L} mM, குளுக்கோஸ் {G} mM (K = 0.5 mM). லாக் மரபணுக்கள் எவ்வளவு இயங்குகின்றன?",
  "q2":"ஈ. கோலை {L} mM லாக்டோஸுடன், குளுக்கோஸ் இல்லாமல் வளர்க்கப்படுகிறது (fC = 1). லாக் மரபணுக்கள் எவ்வளவு இயங்கும்? (K = 0.5 mM)",
  "q3":"நிறைய லாக்டோஸ் இருக்கும்போது அடக்கி 90 % நேரம் விலகியிருக்கிறது. {G} mM குளுக்கோஸ் சேர்க்கப்படுகிறது (K = 0.5 mM). புதிய நிலை E ஐக் காண்க.",
  "q4":"ஒரு செல்லில் லாக் மரபணுக்கள் {E} % இயங்குகின்றன. நொதிகள் ≈ 5 + 30 × E எனில், பீட்டா-கேலக்டோசிடேஸ் மூலக்கூறுகள் எத்தனை?",
  "s4a":"30 × {E} = {x}",
  "a4":"சுமார் {n} மூலக்கூறுகள்",
  "c.ex.flask":"குடுவை: லாக்டோஸ் மட்டும்","c.ex.milk":"பால் சர்க்கரை (லாக்டோஸ்)","c.ex.factory":"உயிர் உலை: தூண்டி சேர்ப்பு","c.ex.gut":"குடல்: குளுக்கோஸ் + லாக்டோஸ்",
  "c.ron":"அடக்கி இயக்கியின் மீது","c.roff":"அடக்கி விலகியது","c.lac":"லாக்டோஸ்","c.glu":"குளுக்கோஸ்","c.cap":"உதவி",
  "c.on":"மரபணுக்கள் இயக்கம்","c.low":"மரபணுக்கள் குறைவு","c.offg":"மரபணுக்கள் அணைவு",
  "c.P":"தொடக்கி: ஆர்என்ஏ பாலிமரேஸ் இங்கு தொடங்கும்","c.O":"இயக்கி: அடக்கியின் இடம்","c.zya":"லாக்டோஸை உள்ளெடுத்து உடைக்கும் மரபணுக்கள்",
  "c.fL":"அடக்கி விலகியது (fL)","c.fC":"உதவி ஒட்டியது (fC)","c.E":"மரபணு இயக்கம் (E)","c.n":"ஒரு செல்லில் நொதிகள் ≈ {n}","c.rule1":"லாக்டோஸ் → அடக்கி விலகல் → இயக்கம்","c.rule2":"குளுக்கோஸ் → உதவி இல்லை → குறைவு"
 },
 kn:{
   "sw.st.flask":"ಪ್ರಯೋಗಾಲಯದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಇ. ಕೋಲೈ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಬೆಳೆಯುತ್ತಿದೆ.","sw.st.milk":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಹಾಲಿನ ಸಕ್ಕರೆಯನ್ನು ಜೀರ್ಣಿಸುತ್ತಿದೆ.","sw.st.factory":"ಕಾರ್ಖಾನೆಯ ತೊಟ್ಟಿಯಲ್ಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾಗೆ ಜೀನ್‌ಗಳನ್ನು ಚಾಲೂ ಮಾಡಲು ಹೇಳಲಾಗುತ್ತದೆ.","sw.st.gut":"ಸಿಹಿ ಊಟದ ನಂತರ ಕರುಳಿನಲ್ಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ ವಾಸಿಸುತ್ತದೆ.","sw.q":"ಅವುಗಳ ಬಳಿ ಲ್ಯಾಕ್ಟೋಸ್ (ಹಾಲಿನ ಸಕ್ಕರೆ) {L} mM ಮತ್ತು ಗ್ಲೂಕೋಸ್ {G} mM ಇವೆ (mM: ಮಿಲಿಮೋಲಾರ್, ಎಷ್ಟು ಕರಗಿದೆ).","sw.idea":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಜೀನ್‌ಗಳನ್ನು ಚಾಲೂ ಮಾಡುತ್ತದೆ. ಒಂದು <b>ದಮನಕಾರಿ</b> ಲ್ಯಾಕ್ಟೋಸ್ ಜೀನ್‌ಗಳ ಮೇಲೆ ಬೀಗದಂತೆ ಕೂರುತ್ತದೆ; ಲ್ಯಾಕ್ಟೋಸ್ ಅದನ್ನು ಎಳೆದು ತೆಗೆಯುತ್ತದೆ. ಗ್ಲೂಕೋಸ್ ಅವುಗಳ ಇಷ್ಟದ ಆಹಾರ, ಆದ್ದರಿಂದ ಗ್ಲೂಕೋಸ್ ಇರುವವರೆಗೆ ಸಹಾಯಕ ಪ್ರೋಟೀನ್ ಹೊರಟುಹೋಗುತ್ತದೆ ಮತ್ತು ಜೀನ್‌ಗಳು ಕಡಿಮೆಯಾಗಿರುತ್ತವೆ.","sw.l0":"ಲ್ಯಾಕ್ಟೋಸ್ ಇಲ್ಲ: ಬೀಗ ಹಾಗೆಯೇ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ದಮನಕಾರಿ <b>0 %</b> ಸಮಯ ಮಾತ್ರ ದೂರವಿರುತ್ತದೆ.","sw.l":"ಬೀಗ ತೆರೆದಿದೆ: {L} ÷ ({L} + 0.5) ≈ <b>{f} %</b> ಸಮಯ.","sw.g0":"ಗ್ಲೂಕೋಸ್ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸಹಾಯಕ ಪ್ರೋಟೀನ್ <b>100 %</b> ಸಮಯ ಅಂಟಿರುತ್ತದೆ.","sw.g":"ಸಹಾಯಕ ಅಂಟಿದೆ: 0.5 ÷ (0.5 + {G}) ≈ <b>{f} %</b> ಸಮಯ.","sw.e.on":"ಜೀನ್ ಚಾಲೂ = {a} % × {b} % ≈ <b>{E} %</b>, ಪ್ರತಿ ಕೋಶದಲ್ಲಿ ಸುಮಾರು {n} ಕಿಣ್ವ ಅಣುಗಳು: ಜೀನ್ ಚಾಲೂ.","sw.e.low":"ಜೀನ್ ಚಾಲೂ = {a} % × {b} % ≈ <b>{E} %</b>, ಪ್ರತಿ ಕೋಶದಲ್ಲಿ ಸುಮಾರು {n} ಕಿಣ್ವ ಅಣುಗಳು: ಜೀನ್ ಕಡಿಮೆ.","sw.e.off":"ಜೀನ್ ಚಾಲೂ = {a} % × {b} % ≈ <b>{E} %</b>, ಪ್ರತಿ ಕೋಶದಲ್ಲಿ ಸುಮಾರು {n} ಕಿಣ್ವ ಅಣುಗಳು: ಜೀನ್ ಬಂದ್.","sw.try.down":"ಮಾಡಿ ನೋಡಿ: ಗ್ಲೂಕೋಸ್ ಅನ್ನು 0 ಗೆ ಇಳಿಸಿ, ದೊಡ್ಡ ಲೇಬಲ್ \"ಜೀನ್ ಚಾಲೂ\" ಆಗಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.try.up":"ಮಾಡಿ ನೋಡಿ: ಗ್ಲೂಕೋಸ್ ಸ್ಲೈಡರ್ ಏರಿಸಿ, ದೊಡ್ಡ ಲೇಬಲ್ \"ಜೀನ್ ಚಾಲೂ\" ಯಿಂದ ಕಡಿಮೆ ಅಥವಾ ಬಂದ್ ಗೆ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "gb.o1":"ಯೂಕ್ಯಾರಿಯೋಟ್‌ಗಳಲ್ಲಿ ಒಪೆರಾನ್‌ಗಳಿಲ್ಲ: ಪ್ರತಿ ಜೀನ್‌ಗೆ ತನ್ನದೇ ಪ್ರವರ್ತಕ; ವರ್ಧಕ ಮತ್ತು ನಿಶ್ಶಬ್ದಕಗಳಿಗೆ ಅಂಟಿದ ಲಿಪ್ಯಂತರ ಅಂಶಗಳು (ಸಕ್ರಿಯಕಗಳು, ನಿಗ್ರಾಹಕಗಳು) ಅದನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ ಅಥವಾ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ. ಮೀಥೈಲ್ ಸೇರಿದ ಡಿಎನ್ಎ ಮತ್ತು ಬಿಗಿಯಾಗಿ ಸುತ್ತಿದ ಹಿಸ್ಟೋನ್‌ಗಳು ಜೀನ್‌ಗಳನ್ನು ಮೌನಗೊಳಿಸುತ್ತವೆ; ಅಸಿಟೈಲ್ ಸೇರಿದ ಹಿಸ್ಟೋನ್‌ಗಳು ಡಿಎನ್ಎ ಸಡಿಲಿಸಿ ಓದಲು ಬಿಡುತ್ತವೆ. ಈ ಎಪಿಜೆನೆಟಿಕ್ ಗುರುತುಗಳು ಮರಿ ಕೋಶಗಳಿಗೆ ಹೋಗಬಹುದು.",
  "gb.oq.meth":"ಒಂದು ಜೀನ್‌ನ ಪ್ರವರ್ತಕ ಹೆಚ್ಚು ಮೀಥೈಲ್ ಸೇರಿದೆ. ಅದರ ಲಿಪ್ಯಂತರಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "gb.oq.act":"ಚರ್ಮದ ಕೋಶಗಳು ವ್ಯಕ್ತಪಡಿಸುವ ಜೀನ್‌ನ ಸಕ್ರಿಯಕ ಪ್ರೋಟೀನ್ ಯಕೃತ್ ಕೋಶದಲ್ಲಿಲ್ಲ. ಯಕೃತ್ ಕೋಶದಲ್ಲಿ ಆ ಜೀನ್ ಓದಲ್ಪಡುತ್ತದೆಯೇ?",
  "gb.oq.acet":"ಒಂದು ಔಷಧಿ ಜೀನ್ ಬಳಿ ಹಿಸ್ಟೋನ್ ಅಸಿಟೈಲೀಕರಣ ಹೆಚ್ಚಿಸುತ್ತದೆ. ಜೀನ್ ಹೆಚ್ಚು ಸಕ್ರಿಯವೇ, ಕಡಿಮೆಯೇ?",
  "gb.oq.rep":"ಒಂದು ನಿಗ್ರಾಹಕ ಜೀನ್‌ನ ನಿಶ್ಶಬ್ದಕಕ್ಕೆ ಅಂಟುತ್ತದೆ. ಅದರ ಸಂದೇಶವಾಹಕ ಆರ್‌ಎನ್‌ಎ ಪ್ರಮಾಣಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
  "gb.os1":"ಯೂಕ್ಯಾರಿಯೋಟಿಕ್ ಜೀನ್‌ಗಳು ಲಿಪ್ಯಂತರ ಅಂಶಗಳಿಂದ ಮತ್ತು ಡಿಎನ್ಎ ಎಷ್ಟು ಬಿಗಿಯಾಗಿದೆ ಎಂಬುದರಿಂದ ನಿಯಂತ್ರಿತ",
  "gb.os.meth":"ಮೀಥೈಲ್ ಗುಂಪುಗಳು ಡಿಎನ್ಎ ಬಿಗಿಗೊಳಿಸುವ ಪ್ರೋಟೀನ್‌ಗಳನ್ನು ಆಕರ್ಷಿಸುತ್ತವೆ",
  "gb.os.act":"ಪ್ರತಿ ಕೋಶ ವಿಧ ಬೇರೆ ಸಕ್ರಿಯಕಗಳನ್ನು ತಯಾರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಬೇರೆ ಜೀನ್‌ಗಳನ್ನು ಓದುತ್ತದೆ",
  "gb.os.acet":"ಅಸಿಟೈಲ್ ಗುಂಪುಗಳು ಹಿಸ್ಟೋನ್ ಸಡಿಲಿಸಿ ಡಿಎನ್ಎ ಯನ್ನು ಆರ್‌ಎನ್‌ಎ ಪಾಲಿಮರೇಸ್‌ಗೆ ತೆರೆಯುತ್ತವೆ",
  "gb.os.rep":"ನಿಗ್ರಾಹಕ ಲಿಪ್ಯಂತರದ ಆರಂಭವನ್ನು ತಡೆಯುತ್ತದೆ",
  "gb.oa.meth":"ಮೌನ (ಬಹಳ ಕಡಿಮೆ ಅಥವಾ ಲಿಪ್ಯಂತರ ಇಲ್ಲ)",
  "gb.oa.act":"ಇಲ್ಲ: ಸಕ್ರಿಯಕವಿಲ್ಲದೆ ಜೀನ್ ಆರಿದೇ ಇರುತ್ತದೆ",
  "gb.oa.acet":"ಹೆಚ್ಚು ಸಕ್ರಿಯ",
  "gb.oa.rep":"ಕಡಿಮೆ ಸಂದೇಶವಾಹಕ ಆರ್‌ಎನ್‌ಎ (ಜೀನ್ ಕುಗ್ಗಿದೆ)",
  "name":"ಜೀನ್ ನಿಯಂತ್ರಣ: ಲ್ಯಾಕ್ ಒಪೆರಾನ್",
  "fsub":"E = ಲ್ಯಾಕ್ಟೋಸ್ ಜೀನ್‌ಗಳು ಎಷ್ಟು ಚಾಲೂ, L = ಲ್ಯಾಕ್ಟೋಸ್ (ಪ್ರೇರಕ), G = ಗ್ಲೂಕೋಸ್, K = 0.5 mM; fL = ದಮನಕಾರಿ ದೂರವಿರುವ ಪಾಲು, fC = ಸಹಾಯಕ ಪ್ರೋಟೀನ್ ಅಂಟಿರುವ ಪಾಲು",
  "idea":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪ್ರತಿ ಪ್ರೋಟೀನನ್ನು ಸದಾ ತಯಾರಿಸುವುದಿಲ್ಲ. ಈ. ಕೋಲೈಯಲ್ಲಿ ಲ್ಯಾಕ್ಟೋಸ್ ಬಳಸುವ ಜೀನ್‌ಗಳು (z, y, a) ಲ್ಯಾಕ್ ಒಪೆರಾನ್‌ನಲ್ಲಿ ಒಟ್ಟಿಗೆ ಇವೆ. ಒಂದು ದಮನಕಾರಿ ಪ್ರೋಟೀನ್ ನಿರ್ವಾಹಕದ ಮೇಲೆ ಕುಳಿತು ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸನ್ನು ತಡೆಯುತ್ತದೆ. ಲ್ಯಾಕ್ಟೋಸ್ ದಮನಕಾರಿಯನ್ನು ತೆಗೆಯುತ್ತದೆ (ಇದು ಪ್ರೇರಕ); ಗ್ಲೂಕೋಸ್ ಕಡಿಮೆಯಾದಾಗ ಸಹಾಯಕ ಪ್ರೋಟೀನ್ ಪ್ರವರ್ತಕವನ್ನು ಬಲಪಡಿಸುತ್ತದೆ.",
  "p.L":"ಲ್ಯಾಕ್ಟೋಸ್ L","p.G":"ಗ್ಲೂಕೋಸ್ G",
  "ex.flask":"🧪 ಲ್ಯಾಕ್ಟೋಸ್ ಜೊತೆ ಈ. ಕೋಲೈ","ex.milk":"🥛 ಹಾಲಿನ ಸಕ್ಕರೆ ಜೀರ್ಣಿಸುವ ಬ್ಯಾಕ್ಟೀರಿಯಾ","ex.factory":"🏭 ಕಾರ್ಖಾನೆಯಲ್ಲಿ ಜೀನ್ ಚಾಲೂ","ex.gut":"🍬 ಮೊದಲು ಗ್ಲೂಕೋಸ್: ಕರುಳಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "v.fL":"ದಮನಕಾರಿ ದೂರ fL","v.fC":"ಸಹಾಯಕ ಪ್ರೋಟೀನ್ ಅಂಟಿದೆ fC","v.E":"ಜೀನ್ ಚಾಲೂ E","v.n":"ಪ್ರತಿ ಕೋಶದಲ್ಲಿ ಕಿಣ್ವ ಅಣುಗಳು",
  "t1":"{L} mM ಲ್ಯಾಕ್ಟೋಸ್‌ನಲ್ಲಿ ದಮನಕಾರಿ {fL} % ಸಮಯ ದೂರವಿರುತ್ತದೆ, {G} mM ಗ್ಲೂಕೋಸ್‌ನಲ್ಲಿ ಸಹಾಯಕ ಪ್ರೋಟೀನ್ {fC} % ಸಮಯ ಅಂಟಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಜೀನ್‌ಗಳು {E} % ಚಾಲೂ: ಪ್ರತಿ ಕೋಶದಲ್ಲಿ ಸುಮಾರು {n} ಕಿಣ್ವ ಅಣುಗಳು.",
  "t2off":"ಏಕೆ: ಲ್ಯಾಕ್ಟೋಸ್ ಇಲ್ಲದಿದ್ದರೆ ದಮನಕಾರಿ ನಿರ್ವಾಹಕದ ಮೇಲೆ ಕುಳಿತಿರುತ್ತದೆ, ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ ಮುಂದೆ ಸಾಗದು, ಜೀನ್‌ಗಳು ಬಂದ್. ಬೇಡದ ಕಿಣ್ವಗಳನ್ನು ಮಾಡುವುದು ಶಕ್ತಿಯ ವ್ಯರ್ಥ.",
  "t2on":"ಏಕೆ: ಲ್ಯಾಕ್ಟೋಸ್ (ಅಲೋಲ್ಯಾಕ್ಟೋಸ್ ರೂಪದಲ್ಲಿ) ದಮನಕಾರಿಗೆ ಅಂಟಿ ಅದರ ಆಕಾರ ಬದಲಿಸುತ್ತದೆ, ಅದು ನಿರ್ವಾಹಕದಿಂದ ಬಿಡುತ್ತದೆ. ಈಗ ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ z, y, a ಗಳನ್ನು ಒಂದೇ ಎಂಆರ್ಎನ್ಎ ಆಗಿ ನಕಲಿಸುತ್ತದೆ; ಕೋಶ ಲ್ಯಾಕ್ಟೋಸ್ ಒಳಗೆಳೆದು ಒಡೆಯುವ ಕಿಣ್ವಗಳನ್ನು ಮಾಡುತ್ತದೆ.",
  "t2glu":"ಏಕೆ: ಗ್ಲೂಕೋಸ್ ಸುಲಭದ ಆಹಾರ. ಗ್ಲೂಕೋಸ್ ಇದ್ದಾಗ ಚಕ್ರೀಯ ಎಎಂಪಿ ಕಡಿಮೆ ಇರುತ್ತದೆ, ಸಹಾಯಕ ಪ್ರೋಟೀನ್ ಪ್ರವರ್ತಕ ಬಿಡುತ್ತದೆ, ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ ಅಪರೂಪಕ್ಕೆ ಶುರುವಾಗುತ್ತದೆ; ಹೀಗಾಗಿ ಲ್ಯಾಕ್ಟೋಸ್ ಇದ್ದರೂ ಜೀನ್‌ಗಳು ಕಡಿಮೆ ಚಾಲೂ. ಕೋಶ ಮೊದಲು ಗ್ಲೂಕೋಸ್ ಬಳಸುತ್ತದೆ.",
  "t3.flask":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಲ್ಯಾಕ್ಟೋಸ್ ಒಂದೇ ಸಕ್ಕರೆಯಾಗಿದ್ದರೆ ಈ. ಕೋಲೈ ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಲ್ಯಾಕ್ ಜೀನ್‌ಗಳನ್ನು ಚಾಲೂ ಮಾಡುತ್ತದೆ. ಲ್ಯಾಕ್ಟೋಸ್ ತೆಗೆದರೆ ಜೀನ್‌ಗಳು ಮತ್ತೆ ಬಂದ್ ಆಗುತ್ತವೆ.",
  "t3.milk":"ಹಾಲಿನ ಸಕ್ಕರೆ ಎಂದರೆ ಲ್ಯಾಕ್ಟೋಸ್. ಕರುಳು ಮತ್ತು ಮೊಸರಿನ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅದನ್ನು ಒಳಗೆಳೆದು ಗ್ಲೂಕೋಸ್, ಗ್ಯಾಲಕ್ಟೋಸ್ ಆಗಿ ಒಡೆಯುವ ಜೀನ್‌ಗಳನ್ನು ಚಾಲೂ ಮಾಡುತ್ತವೆ. ವಯಸ್ಕರಲ್ಲಿ ಲ್ಯಾಕ್ಟೇಸ್ ಕಿಣ್ವ ಕಡಿಮೆಯಾದರೆ ಹಾಲಿನಿಂದ ತೊಂದರೆ ಆಗಬಹುದು; ವೈದ್ಯರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
  "t3.factory":"ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ ಕಾರ್ಖಾನೆಗಳು ಲ್ಯಾಕ್ ಸ್ವಿಚ್ ಅನ್ನು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಬಳಸುತ್ತವೆ: ಉಪಯುಕ್ತ ಜೀನನ್ನು (ಮಾನವ ಇನ್ಸುಲಿನ್ ಮುಂತಾದ) ಲ್ಯಾಕ್ ಪ್ರವರ್ತಕದ ನಂತರ ಇಟ್ಟು, ಬ್ಯಾಕ್ಟೀರಿಯಾ ಬೆಳೆದ ಮೇಲೆಯೇ ಪ್ರೇರಕ ಸೇರಿಸುತ್ತವೆ; ಪ್ರೋಟೀನ್ ಸರಿಯಾದ ಸಮಯದಲ್ಲಿ ತಯಾರಾಗುತ್ತದೆ.",
  "t3.gut":"ಎರಡೂ ಸಕ್ಕರೆಗಳಿದ್ದರೆ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮೊದಲು ಗ್ಲೂಕೋಸ್ ತಿನ್ನುತ್ತವೆ, ಅದು ಮುಗಿದ ಮೇಲೆಯೇ ಲ್ಯಾಕ್ಟೋಸ್ ಜೀನ್‌ಗಳನ್ನು ಚಾಲೂ ಮಾಡುತ್ತವೆ. ನಡುವೆ ಬೆಳವಣಿಗೆ ಸ್ವಲ್ಪ ನಿಲ್ಲುತ್ತದೆ: ಎರಡು ಹಂತದ ಬೆಳವಣಿಗೆ ಎನ್ನುತ್ತಾರೆ.",
  "t4":"ಕೇಳಿ: ಲ್ಯಾಕ್ಟೋಸ್ 0 ಮಾಡಿ — ದಮನಕಾರಿ ಏನು ಮಾಡುತ್ತದೆ? ಈಗ ಹೆಚ್ಚು ಲ್ಯಾಕ್ಟೋಸ್ ಮತ್ತು ಹೆಚ್ಚು ಗ್ಲೂಕೋಸ್ ಸೇರಿಸಿ: ಒಪೆರಾನ್ ಇನ್ನೂ ಹೆಚ್ಚಾಗಿ ಬಂದ್ ಏಕೆ?",
  "q1":"ಫಲಕದಲ್ಲಿ: ಲ್ಯಾಕ್ಟೋಸ್ {L} mM, ಗ್ಲೂಕೋಸ್ {G} mM (K = 0.5 mM). ಲ್ಯಾಕ್ ಜೀನ್‌ಗಳು ಎಷ್ಟು ಚಾಲೂ?",
  "q2":"ಈ. ಕೋಲೈಯನ್ನು {L} mM ಲ್ಯಾಕ್ಟೋಸ್‌ನಲ್ಲಿ, ಗ್ಲೂಕೋಸ್ ಇಲ್ಲದೆ ಬೆಳೆಸಲಾಗಿದೆ (fC = 1). ಲ್ಯಾಕ್ ಜೀನ್‌ಗಳು ಎಷ್ಟು ಚಾಲೂ? (K = 0.5 mM)",
  "q3":"ಹೆಚ್ಚು ಲ್ಯಾಕ್ಟೋಸ್ ಇದ್ದಾಗ ದಮನಕಾರಿ 90 % ಸಮಯ ದೂರವಿರುತ್ತದೆ. {G} mM ಗ್ಲೂಕೋಸ್ ಸೇರಿಸಲಾಗಿದೆ (K = 0.5 mM). ಹೊಸ ಮಟ್ಟ E ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಕೋಶದಲ್ಲಿ ಲ್ಯಾಕ್ ಜೀನ್‌ಗಳು {E} % ಚಾಲೂ. ಕಿಣ್ವಗಳು ≈ 5 + 30 × E ಆದರೆ, ಬೀಟಾ-ಗ್ಯಾಲಕ್ಟೋಸಿಡೇಸ್ ಅಣುಗಳು ಎಷ್ಟು?",
  "s4a":"30 × {E} = {x}",
  "a4":"ಸುಮಾರು {n} ಅಣುಗಳು",
  "c.ex.flask":"ಫ್ಲಾಸ್ಕ್: ಲ್ಯಾಕ್ಟೋಸ್ ಮಾತ್ರ","c.ex.milk":"ಹಾಲಿನ ಸಕ್ಕರೆ (ಲ್ಯಾಕ್ಟೋಸ್)","c.ex.factory":"ಜೈವಿಕ ರಿಯಾಕ್ಟರ್: ಪ್ರೇರಕ ಸೇರಿಸಿದೆ","c.ex.gut":"ಕರುಳು: ಗ್ಲೂಕೋಸ್ + ಲ್ಯಾಕ್ಟೋಸ್",
  "c.ron":"ದಮನಕಾರಿ ನಿರ್ವಾಹಕದ ಮೇಲೆ","c.roff":"ದಮನಕಾರಿ ದೂರವಾಯಿತು","c.lac":"ಲ್ಯಾಕ್ಟೋಸ್","c.glu":"ಗ್ಲೂಕೋಸ್","c.cap":"ಸಹಾಯಕ",
  "c.on":"ಜೀನ್ ಚಾಲೂ","c.low":"ಜೀನ್ ಕಡಿಮೆ","c.offg":"ಜೀನ್ ಬಂದ್",
  "c.P":"ಪ್ರವರ್ತಕ: ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ ಇಲ್ಲಿ ಶುರು","c.O":"ನಿರ್ವಾಹಕ: ದಮನಕಾರಿಯ ಸ್ಥಾನ","c.zya":"ಲ್ಯಾಕ್ಟೋಸ್ ಒಳಗೆಳೆದು ಒಡೆಯುವ ಜೀನ್‌ಗಳು",
  "c.fL":"ದಮನಕಾರಿ ದೂರ (fL)","c.fC":"ಸಹಾಯಕ ಅಂಟಿದೆ (fC)","c.E":"ಜೀನ್ ಚಾಲೂ (E)","c.n":"ಪ್ರತಿ ಕೋಶದಲ್ಲಿ ಕಿಣ್ವ ≈ {n}","c.rule1":"ಲ್ಯಾಕ್ಟೋಸ್ → ದಮನಕಾರಿ ದೂರ → ಚಾಲೂ","c.rule2":"ಗ್ಲೂಕೋಸ್ → ಸಹಾಯಕ ಇಲ್ಲ → ಕಡಿಮೆ"
 }
},
kw:{
  en:{law:["lac operon","operon","repressor","inducer","lactose","gene regulation","switching genes","jacob","monod"],
    ex:{flask:["e. coli","e.coli","lab flask","flask"],milk:["milk sugar","digest milk","digesting milk","lactase","lactose in milk"],factory:["factory","bioreactor","iptg","lac promoter","switching genes on"],gut:["gut bacteria","glucose preference","glucose first","diauxic","both sugars"]},
    param:{L:["lactose"],G:["glucose"]},
    op:["lac operon","operon","repressor","inducer","iptg","gene regulation","diauxic","glucose preference","operón","represor","inductor","regulación génica"],
    lac:["lactose","inducer","iptg","lactosa","inductor","लैक्टोज़","लैक्टोज","प्रेरक","లాక్టోజ్","ప్రేరక","லாக்டோஸ","தூண்டி","ಲ್ಯಾಕ್ಟೋಸ್","ಪ್ರೇರಕ"],
    glu:["glucose","glucosa","ग्लूकोज़","ग्लूकोज","గ్లూకోజ్","குளுக்கோஸ","ಗ್ಲೂಕೋಸ್"],
    noglu:["no glucose","without glucose","sin glucosa","ग्लूकोज़ नहीं","ग्लूकोज़ के बिना","గ్లూకోజ్ లేకుండా","குளுக்கோஸ் இல்லாமல","ಗ್ಲೂಕೋಸ್ ಇಲ್ಲದೆ"],
    nolac:["no lactose","without lactose","sin lactosa","लैक्टोज़ नहीं","లాక్టోజ్ లేకుండా","லாக்டோஸ் இல்லாமல","ಲ್ಯಾಕ್ಟೋಸ್ ಇಲ್ಲದೆ"]},
  es:{law:["operón lac","operón","represor","inductor","lactosa","regulación génica"],
    ex:{flask:["e. coli","matraz"],milk:["azúcar de la leche","digieren la leche","lactasa"],factory:["fábrica","biorreactor","promotor lac"],gut:["intestino","primero la glucosa","diáuxico","los dos azúcares"]},
    param:{L:["lactosa"],G:["glucosa"]}},
  hi:{law:["लैक ओपेरॉन","ओपेरॉन","निरोधक","प्रेरक","लैक्टोज़","जीन नियमन"],
    ex:{flask:["ई. कोलाई","फ़्लास्क","फ्लास्क"],milk:["दूध की शर्करा","दूध पचा","लैक्टेज़"],factory:["कारखान","जैव रिएक्टर","बायोरिएक्टर"],gut:["आँत","पहले ग्लूकोज़","दोनों शर्करा"]},
    param:{L:["लैक्टोज़"],G:["ग्लूकोज़"]},
    op:["लैक ओपेरॉन","ओपेरॉन","निरोधक","जीन नियमन"]},
  te:{law:["లాక్ ఒపెరాన్","ఒపెరాన్","నిరోధక ప్రోటీన్","ప్రేరకం","లాక్టోజ్","జన్యు నియంత్రణ"],
    ex:{flask:["ఈ. కోలై","ఫ్లాస్క్"],milk:["పాల చక్కెర","లాక్టేజ్"],factory:["కర్మాగార","బయోరియాక్టర్"],gut:["ప్రేగు","ముందు గ్లూకోజ్","రెండు చక్కెరలు"]},
    param:{L:["లాక్టోజ్"],G:["గ్లూకోజ్"]},
    op:["లాక్ ఒపెరాన్","ఒపెరాన్","జన్యు నియంత్రణ"]},
  ta:{law:["லாக் ஓபரான்","ஓபரான்","அடக்கி புரத","தூண்டி","லாக்டோஸ்","மரபணு ஒழுங்கு"],
    ex:{flask:["ஈ. கோலை","குடுவை"],milk:["பால் சர்க்கரை","லாக்டேஸ்"],factory:["தொழிற்சாலை","உயிர் உலை"],gut:["குடல்","முதலில் குளுக்கோஸ்","இரு சர்க்கரை"]},
    param:{L:["லாக்டோஸ்"],G:["குளுக்கோஸ்"]},
    op:["லாக் ஓபரான்","ஓபரான்","மரபணு ஒழுங்கு"]},
  kn:{law:["ಲ್ಯಾಕ್ ಒಪೆರಾನ್","ಒಪೆರಾನ್","ದಮನಕಾರಿ","ಪ್ರೇರಕ","ಲ್ಯಾಕ್ಟೋಸ್","ಜೀನ್ ನಿಯಂತ್ರಣ"],
    ex:{flask:["ಈ. ಕೋಲೈ","ಫ್ಲಾಸ್ಕ್","ಪ್ರಯೋಗಾಲಯ"],milk:["ಹಾಲಿನ ಸಕ್ಕರೆ","ಲ್ಯಾಕ್ಟೇಸ್"],factory:["ಕಾರ್ಖಾನೆ","ಜೈವಿಕ ರಿಯಾಕ್ಟರ್"],gut:["ಕರುಳು","ಮೊದಲು ಗ್ಲೂಕೋಸ್","ಎರಡೂ ಸಕ್ಕರೆ"]},
    param:{L:["ಲ್ಯಾಕ್ಟೋಸ್"],G:["ಗ್ಲೂಕೋಸ್"]},
    op:["ಲ್ಯಾಕ್ ಒಪೆರಾನ್","ಒಪೆರಾನ್","ಜೀನ್ ನಿಯಂತ್ರಣ"]}
}
});
})(window.TB);
