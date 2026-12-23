// PCR & DNA Amplification (copies = 2ⁿ) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='pcr', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
// Each PCR cycle (95 °C: strands separate · 55–60 °C: primers attach · 72 °C: new strands are built) multiplies the DNA by (1 + E);
// E = 100 % means perfect doubling: N = N₀ × 2ⁿ. The machine "sees" the glow at about 10¹⁰ copies: the cycle where that happens is Ct.
// One cycle takes about 2 minutes.
const TH=1e10, CYC=2;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const big=x=>{ if(!isFinite(x)) return '—'; if(x<1e6) return fmt(Math.round(x),0); const e=Math.floor(Math.log10(x)+1e-9), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(d=>SUP[d]).join(''); };
TB.topic({
id:ID, subj:'bio', ord:36,
hint:[],
route:[{re:'\\bpcr\\b|polymerase|amplif|thermocycl|\\bct value|पीसीआर|पॉलिमरेज़|पॉलीमरेज|పీసీఆర్|పాలిమరేజ్|பிசிஆர்|பாலிமரேஸ்|ಪಿಸಿಆರ್|ಪಾಲಿಮರೇಸ್',s:10}],   // PCR words: beat डीएनए's forensic/paternity words and bacteria doubling
formula:'N = N₀ × (1 + E)ⁿ',
params:{ N0:{l:'p.N0',u:'',min:1,max:10000,step:1}, n:{l:'p.n',u:'',min:0,max:40,step:1}, E:{l:'p.E',u:'%',min:50,max:100,step:1} },
examples:[
  {id:'covid',set:{N0:1000,n:35,E:95}},
  {id:'forensic',set:{N0:50,n:30,E:90}},
  {id:'paternity',set:{N0:2000,n:28,E:95}},
  {id:'crop',set:{N0:200,n:35,E:90}}
],
calc(p){ const g=1+p.E/100, N=p.N0*Math.pow(g,p.n), Ct=p.N0>=TH?0:Math.log(TH/p.N0)/Math.log(g), pos=p.n>=Ct; return {g,N,Ct,pos,min:p.n*CYC}; },
vals(p,r,ex){ return [[tx('p.N0'),fmt(p.N0)],[tx('p.n'),fmt(p.n)],[tx('p.E'),fmt(p.E)+' %'],[tx('v.g'),'× '+fmt(r.g,2)],[tx('v.N'),big(r.N)],[tx('v.Ct'),fmt(r.Ct,1)],
  [tx('v.res'),tx(r.pos?'pos':'neg')],[tx('v.time'),fmt(r.min)+' '+tx('u.min')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], N0=fmt(p.N0), n=fmt(p.n), g=fmt(r.g,2), S=(k,v)=>tx('sw.'+k,v);
  out.push(S('q.'+ex.id,{N0})+' '+S('few'));
  out.push(S('idea'));
  out.push(S(p.E===100?'eff100':'eff',{E:fmt(p.E),e:fmt(p.E/100,2),g}));
  out.push(p.n===0?S('n0',{N0}):S(p.n>1?'after':'after1',{n,N0,g,N:big(r.N),m:fmt(r.min)}));
  out.push(S('glow')+' '+S(r.pos?'pos':'neg',{c:fmt(r.Ct,1)})+(ex.id==='covid'?' '+S('doc'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{E:fmt(p.E),g:fmt(r.g,2),n:fmt(p.n),N0:fmt(p.N0),N:big(r.N)}),tx(r.pos?'t2':'t2n',{N0:fmt(p.N0),Ct:fmt(r.Ct,1),n:fmt(p.n)}),tx('t3.'+ex.id),tx('t4.'+ex.id),tx('t5'),tx('t6')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, tt=fin?0:t, ph=fin?1:clamp((t%9)/6.5,0,1);
  sky(c,W,H0);
  c.fillStyle=THEME.panel; rr(c,10,60,460,470,14); c.fill();
  // thermocycler with tubes; the lid light follows the step colour
  const step=fin?2:Math.floor((tt*1.5)%3), sc=['#e53935','#1e88e5','#fb8c00'][step];
  c.fillStyle='#cfd8dc'; rr(c,30,90,200,110,12); c.fill(); c.fillStyle='#90a4ae'; rr(c,30,90,200,30,12); c.fill();
  c.fillStyle=sc; c.beginPath(); c.arc(210,105,7,0,7); c.fill();
  for(let i=0;i<6;i++){ c.fillStyle='#fff8e1'; c.beginPath(); c.moveTo(50+i*28,135); c.lineTo(66+i*28,135); c.lineTo(58+i*28,170); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=1.5; c.stroke(); }
  label(c,tx('c.step'+step),130,215,sc,13);
  // the sample, drawn small beside the machine
  if(id==='covid'){ c.strokeStyle='#90a4ae'; c.lineWidth=4; c.beginPath(); c.moveTo(280,170); c.lineTo(360,100); c.stroke(); c.fillStyle='#fffde7'; c.beginPath(); c.ellipse(362,98,10,6,-0.7,0,7); c.fill(); c.fillStyle='#ef9a9a'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(300+i*16,190+Math.sin(tt*2+i)*3,5,0,7); c.fill(); } }
  else if(id==='forensic'){ c.fillStyle='#b71c1c'; c.beginPath(); c.moveTo(330,100); c.quadraticCurveTo(352,140,330,150); c.quadraticCurveTo(308,140,330,100); c.fill(); c.strokeStyle='#455a64'; c.lineWidth=5; c.beginPath(); c.arc(380,150,24,0,7); c.stroke(); c.beginPath(); c.moveTo(397,167); c.lineTo(425,195); c.stroke(); }
  else if(id==='paternity'){ for(let i=0;i<2;i++){ c.strokeStyle='#90a4ae'; c.lineWidth=4; c.beginPath(); c.moveTo(290+i*60,190); c.lineTo(310+i*60,100); c.stroke(); c.fillStyle='#e1f5fe'; c.beginPath(); c.ellipse(311+i*60,96,7,11,0.2,0,7); c.fill(); } }
  else { c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(350,140,60,30,-0.4,0,7); c.fill(); c.strokeStyle='#2e7d32'; c.lineWidth=3; c.beginPath(); c.moveTo(300,165); c.lineTo(400,115); c.stroke(); c.fillStyle='#795548'; for(let i=0;i<5;i++){ c.beginPath(); c.arc(320+i*16,135+((i*7)%11)-4,4,0,7); c.fill(); } }
  // doubling tree: cycle k has 2^k pieces of DNA (old strand blue, new strand orange); shown up to 5 cycles
  const kMax=Math.min(5,p.n), kNow=kMax*ph;
  for(let k=0;k<=kMax;k++){ if(k>kNow+0.001&&k>0) break; const cnt=Math.pow(2,k), y=250+k*48, w=Math.min(60,400/cnt-4);
    for(let i=0;i<cnt;i++){ const x=30+(i+0.5)*(420/cnt)-w/2; c.fillStyle='#1e88e5'; c.fillRect(x,y,w,5); c.fillStyle=k===0?'#1e88e5':'#fb8c00'; c.fillRect(x,y+8,w,5); }
    c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; c.fillText(String(Math.round(cnt)),445,y+12); }
  label(c,tx('c.tree'),240,530-12,THEME.ink,13);
  // right: readout, temperature steps, copies vs cycle on a log scale with the detection line
  readout(c,['N = N₀ × (1 + E)ⁿ',tx('c.N',{N:big(r.N)}),tx('c.Ct',{Ct:fmt(r.Ct,1)}),tx(r.pos?'c.pos':'c.neg')],490,12);
  const tx0=500, tw=440, ty=180; c.fillStyle=THEME.panel; rr(c,480,150,470,60,10); c.fill();
  const Tc=[95,55,72], Yt=T=>ty+20-(T-50)*0.6; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath();
  for(let k=0;k<4;k++) for(let s=0;s<3;s++){ const x=tx0+(k*3+s)*tw/12; if(k||s) c.lineTo(x,Yt(Tc[s])); else c.moveTo(x,Yt(Tc[s])); c.lineTo(x+tw/12,Yt(Tc[s])); } c.stroke();
  const pos=fin?11:Math.floor((tt*1.5)%12)+((tt*1.5)%1); c.fillStyle=sc; c.beginPath(); c.arc(tx0+pos*tw/12,Yt(Tc[Math.floor(pos)%3]),6,0,7); c.fill();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; c.fillText('95 °C',tx0,ty-17); c.fillText('55 °C',tx0+tw/12+4,ty+30); c.fillText('72 °C',tx0+2*tw/12+4,ty+16);
  const gx=540, gw=390, gt=250, gh=230, gb=gt+gh, Lmax=16, X=v=>gx+gw*v/40, Y=v=>gb-gh*clamp(v,0,Lmax)/Lmax;
  c.fillStyle=THEME.panel; rr(c,480,gt-18,470,gh+62,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.textAlign='right';
  for(let e=0;e<=Lmax;e+=4){ c.beginPath(); c.moveTo(gx,Y(e)); c.lineTo(gx+gw,Y(e)); c.stroke(); c.fillText('10'+String(e).split('').map(d=>SUP[d]).join(''),gx-6,Y(e)+4); }
  c.strokeStyle=THEME.force; c.setLineDash([6,5]); c.lineWidth=2; c.beginPath(); c.moveTo(gx,Y(10)); c.lineTo(gx+gw,Y(10)); c.stroke(); c.setLineDash([]);
  const nn=p.n*ph; c.strokeStyle=THEME.good; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=60;i++){ const k=nn*i/60, L=Math.log10(p.N0)+k*Math.log10(r.g); i?c.lineTo(X(k),Y(L)):c.moveTo(X(k),Y(L)); } c.stroke();
  const Lnow=Math.log10(p.N0)+nn*Math.log10(r.g); c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(nn),Y(Lnow),7,0,7); c.fill();
  if(r.Ct<=40){ c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.moveTo(X(r.Ct),Y(10)); c.lineTo(X(r.Ct),gb); c.stroke(); label(c,'Ct ≈ '+fmt(r.Ct,1),clamp(X(r.Ct),560,900),gb-14,THEME.vel,12); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
  c.fillStyle=THEME.muted; c.textAlign='center'; for(const k of [0,10,20,30,40]) c.fillText(String(k),X(k),gb+14);
  c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tx('c.axis'),gx+gw/2,gb+30,gw);
  label(c,tx('c.th'),gx+gw-80,Y(10)-14,THEME.force,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{N0:fmt(p.N0),n:fmt(p.n),E:fmt(p.E)}),
    steps:[`1 + E = 1 + ${fmt(p.E)} % = ${fmt(r.g,2)}`,`N = ${fmt(p.N0)} × ${fmt(r.g,2)}^${fmt(p.n)} = ${big(r.N)}`,`Ct = log(10¹⁰ ÷ ${fmt(p.N0)}) ÷ log(${fmt(r.g,2)}) ≈ ${fmt(r.Ct,1)}`,tx('s1t',{n:fmt(p.n),m:fmt(r.min)})],
    ans:tx('a1',{N:big(r.N),Ct:fmt(r.Ct,1),m:fmt(r.min)})};
  const N2=pick([1,10,100]), n2=pick([10,20,30]), V2=N2*Math.pow(2,n2);
  const q2={q:tx('q2',{N0:N2,n:n2}),steps:[`2^${n2} = ${fmt(Math.pow(2,n2))}`,`N = ${N2} × ${fmt(Math.pow(2,n2))} = ${fmt(V2)}`],ans:tx('a2',{N:fmt(V2)})};
  const N3=pick([1,10,100,1000]), T3=pick([1e9,1e10]), x3=Math.log2(T3/N3), n3=Math.ceil(x3);
  const q3={q:tx('q3',{N0:fmt(N3),T:big(T3)}),steps:[`2ⁿ ≥ ${big(T3)} ÷ ${fmt(N3)} = ${big(T3/N3)}`,`n = log₂(${big(T3/N3)}) ≈ ${fmt(x3,1)} → ${n3}`],ans:tx('a3',{n:n3})};
  const n4=pick([25,30,35,40]), c4=pick([2,3]), s4=pick([5,10]);
  const q4={q:tx('q4',{n:n4,c:c4,s:s4}),steps:[`${n4} × ${c4} = ${n4*c4} ${tx('u.min')}`,`${n4*c4} + ${s4} = ${n4*c4+s4} ${tx('u.min')}`],ans:tx('a4',{m:n4*c4+s4})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,16), st=(a,l)=>(l||[]).some(w=>a.startsWith(w));
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(a.startsWith('%')||st(a,K.pctw)){ setP('E',n.v); n.kind='used'; return; }
    if(st(a,K.cycw)){ setP('n',n.v); n.kind='used'; return; }
    if(st(a,K.copyw)){ setP('N0',n.v); n.kind='used'; } }); },
tests:[
  ["en","PCR for a COVID-style swab test: 1000 copies, 35 cycles, 95 % efficiency","covid",{"N0":1000,"n":35,"E":95}],
  ["en","forensic PCR from a tiny blood stain: 50 copies of DNA, 30 cycles","forensic",{"N0":50,"n":30}],
  ["en","paternity test by PCR: cheek swab with 2000 copies, 28 cycles","paternity",{"N0":2000,"n":28}],
  ["en","detecting crop disease: PCR on a leaf sample with 200 copies of the virus, 35 cycles, 90 % efficiency","crop",{"N0":200,"n":35,"E":90}],
  ["en","DNA amplification: 10 copies doubled for 20 cycles at 100 % efficiency, forensic sample","forensic",{"N0":10,"n":20,"E":100}],
  ["es","PCR de una muestra forense: 50 copias, 30 ciclos","forensic",{"N0":50,"n":30}],
  ["hi","पीसीआर कोविड जाँच: 1000 प्रतियाँ, 35 चक्र","covid",{"N0":1000,"n":35}],
  ["te","పీసీఆర్ పితృత్వ పరీక్ష: 2000 ప్రతులు, 28 చక్రాలు","paternity",{"N0":2000,"n":28}],
  ["ta","பயிர் நோய் கண்டறிய பிசிஆர்: 200 நகல்கள், 35 சுழற்சிகள்","crop",{"N0":200,"n":35}],
  ["kn","ಪಿಸಿಆರ್ ವಿಧಿವಿಜ್ಞಾನ ಮಾದರಿ: 50 ಪ್ರತಿಗಳು, 30 ಚಕ್ರ","forensic",{"N0":50,"n":30}]
],
i18n:{
 en:{
   "sw.q.covid":"A swab test for a virus starts with {N0} copies of the virus's genes.","sw.q.forensic":"A tiny forensic sample (a drop of blood or a hair) holds {N0} copies of DNA.","sw.q.paternity":"A cheek swab for a family DNA test gives {N0} copies of DNA.","sw.q.crop":"A leaf sample may hold {N0} copies of a crop disease germ's DNA.","sw.few":"Far too few to see.","sw.idea":"<b>PCR</b> is a DNA photocopier. Each cycle: 95 °C splits the two strands, 55 °C lets short starters (primers) stick, 72 °C builds new strands. A perfect cycle <b>doubles</b> the DNA.","sw.eff":"Efficiency {E} %: each cycle multiplies the copies by 1 + {e} = <b>{g}</b>.","sw.eff100":"Efficiency {E} %: each cycle multiplies the copies by 1 + {e} = <b>{g}</b> (perfect doubling).","sw.n0":"With 0 cycles nothing is copied: still {N0} copies.","sw.after":"After {n} cycles: {N0} × {g} × {g} × … ({n} times) ≈ <b>{N}</b> copies. That takes {n} × 2 = {m} minutes.","sw.after1":"After {n} cycle: {N0} × {g} × {g} × … ({n} times) ≈ <b>{N}</b> copies. That takes {n} × 2 = {m} minutes.","sw.glow":"The machine sees a glow at about 10¹⁰ (ten billion) copies.","sw.pos":"That was reached at cycle {c}, so the DNA is <b>detected</b>.","sw.neg":"That needs cycle {c}, so it is <b>not detected</b> yet.","sw.doc":"Doctors read real test results.","sw.try":"Try it: drag the cycles slider and watch the curve climb across the red detection line.",
  "name":"PCR & DNA Amplification (copies = 2ⁿ)","short":"N = N₀ × 2ⁿ",
  "fsub":"N₀ = DNA copies at the start, n = number of cycles, E = efficiency (100 % = perfect doubling, so N = N₀ × 2ⁿ). The machine detects the glow at about 10¹⁰ copies; that cycle is called Ct.",
  "idea":"PCR (polymerase chain reaction) makes billions of copies of one piece of DNA so that it can be detected or studied. Each cycle has three temperatures: 95 °C separates the two strands, about 55–60 °C lets short primers stick to the piece, and 72 °C lets the polymerase enzyme build new strands. Every cycle can double the number of copies.",
  "p.N0":"copies at the start N₀","p.n":"cycles n","p.E":"efficiency E",
  "ex.covid":"🦠 Virus swab test (general)","ex.forensic":"🔍 Forensic sample","ex.paternity":"👨‍👧 Paternity test (general)","ex.crop":"🌿 Detecting crop disease",
  "v.g":"growth per cycle","v.N":"copies now N","v.Ct":"cycle that reaches 10¹⁰ (Ct)","v.res":"result","v.time":"time in the machine",
  "pos":"detected","neg":"not detected yet","u.min":"min",
  "c.step0":"95 °C: strands separate","c.step1":"55 °C: primers attach","c.step2":"72 °C: new strands built",
  "c.tree":"each cycle doubles the DNA","c.N":"copies: {N}","c.Ct":"Ct ≈ {Ct}","c.pos":"detected ✔","c.neg":"not detected yet",
  "c.axis":"cycle number · copies on a log scale","c.th":"detection line",
  "t1":"With {E} % efficiency the copies grow {g} times per cycle. After {n} cycles: {N0} × {g}^{n} ≈ {N} copies.",
  "t2":"The machine sees the glow at about 10¹⁰ copies. Starting from {N0} copies that happens at cycle Ct ≈ {Ct}: fewer starting copies give a later Ct.",
  "t2n":"Starting from {N0} copies the glow needs about {Ct} cycles, but only {n} have run, so the DNA is not detected yet.",
  "t3.covid":"Ask: why does a sample with more virus give a smaller Ct? (It needs fewer doublings to reach the detection line.) For any illness, follow a doctor's or health worker's advice.",
  "t3.forensic":"Ask: a crime-scene drop of blood holds very little DNA; why can PCR still help? (A few copies become billions in about an hour.)",
  "t3.paternity":"Ask: why do both the child's and the adult's samples go through PCR? Half of a child's DNA comes from each parent, so the labs compare matching DNA markers.",
  "t3.crop":"Ask: why is it useful to find a plant virus in leaves before the farmer can see spots? Early testing can stop the disease spreading to the whole field.",
  "t4.covid":"In a virus test the RNA is first copied into DNA, then PCR multiplies it. Trained lab staff read the result; it is one part of a doctor's diagnosis.",
  "t4.forensic":"Forensic labs use PCR on blood, hair roots or skin cells and compare DNA patterns. Keeping samples clean matters: one stray cell could be copied too.",
  "t4.paternity":"Paternity and family tests look at places where DNA differs between people. Every person except identical twins has a different pattern.",
  "t4.crop":"Plant scientists use PCR to check seeds and seedlings for viruses and bacteria, so only healthy plants are sold to farmers.",
  "q1":"On the board: {N0} copies of DNA, {n} cycles, {E} % efficiency. How many copies are made, at which cycle (Ct) are 10¹⁰ copies reached, and how long does the run take at 2 minutes per cycle?",
  "s1t":"time = {n} × 2 = {m} min",
  "a1":"about {N} copies; Ct ≈ {Ct}; {m} min",
  "q2":"A PCR starts with {N0} copies and doubles perfectly every cycle. How many copies are there after {n} cycles?",
  "a2":"{N} copies",
  "q3":"Starting from {N0} copies with perfect doubling, how many cycles are needed to reach at least {T} copies?",
  "a3":"{n} cycles",
  "q4":"A PCR machine runs {n} cycles of {c} minutes each, plus {s} minutes of warming up at the start. How long does the run take?",
  "a4":"{m} min",
  "t5":"Molecular diagnosis: by the time symptoms appear, a pathogen may already be numerous. PCR amplifies even a few copies of a pathogen's nucleic acid, so it is used to detect HIV in suspected AIDS patients, to find mutations in genes of suspected cancer patients, and to check other genetic disorders. ELISA is another test: it detects a pathogen's antigens, or the antibodies made against it.","t6":"Before amplification the DNA is isolated: cells are broken open with enzymes (lysozyme for bacteria, cellulase for plants, chitinase for fungi), RNA is removed with ribonuclease and proteins with protease, and chilled ethanol makes the purified DNA come out as fine threads."
 },
 es:{
   "sw.q.covid":"Una prueba de hisopo para un virus empieza con {N0} copias de los genes del virus.","sw.q.forensic":"Una diminuta muestra forense (una gota de sangre o un pelo) contiene {N0} copias de ADN.","sw.q.paternity":"Un hisopo de mejilla para una prueba de ADN familiar da {N0} copias de ADN.","sw.q.crop":"Una muestra de hoja puede contener {N0} copias del ADN de un microbio que enferma cultivos.","sw.few":"Demasiado pocas para verlas.","sw.idea":"La <b>PCR</b> es una fotocopiadora de ADN. En cada ciclo: a 95 °C se separan las dos hebras, a 55 °C se pegan unos iniciadores cortos (cebadores) y a 72 °C se construyen hebras nuevas. Un ciclo perfecto <b>duplica</b> el ADN.","sw.eff":"Eficiencia {E} %: cada ciclo multiplica las copias por 1 + {e} = <b>{g}</b>.","sw.eff100":"Eficiencia {E} %: cada ciclo multiplica las copias por 1 + {e} = <b>{g}</b> (duplicación perfecta).","sw.n0":"Con 0 ciclos no se copia nada: siguen siendo {N0} copias.","sw.after":"Después de {n} ciclos: {N0} × {g} × {g} × … ({n} veces) ≈ <b>{N}</b> copias. Eso lleva {n} × 2 = {m} minutos.","sw.after1":"Después de {n} ciclo: {N0} × {g} × {g} × … ({n} veces) ≈ <b>{N}</b> copias. Eso lleva {n} × 2 = {m} minutos.","sw.glow":"La máquina ve un brillo hacia las 10¹⁰ (diez mil millones) copias.","sw.pos":"Eso se alcanzó en el ciclo {c}, así que el ADN está <b>detectado</b>.","sw.neg":"Eso necesita el ciclo {c}, así que todavía <b>no está detectado</b>.","sw.doc":"Los resultados de las pruebas reales los interpretan los médicos.","sw.try":"Pruébalo: mueve el control de ciclos y mira cómo la curva sube y cruza la línea roja de detección.",
  "name":"PCR y amplificación del ADN (copias = 2ⁿ)","short":"N = N₀ × 2ⁿ",
  "fsub":"N₀ = copias de ADN al inicio, n = número de ciclos, E = eficiencia (100 % = duplicación perfecta, así N = N₀ × 2ⁿ). La máquina detecta el brillo hacia 10¹⁰ copias; ese ciclo se llama Ct.",
  "idea":"La PCR (reacción en cadena de la polimerasa) hace miles de millones de copias de un trozo de ADN para poder detectarlo o estudiarlo. Cada ciclo tiene tres temperaturas: a 95 °C se separan las dos hebras, a unos 55–60 °C se pegan unos cebadores cortos y a 72 °C la enzima polimerasa construye hebras nuevas. Cada ciclo puede duplicar el número de copias.",
  "p.N0":"copias al inicio N₀","p.n":"ciclos n","p.E":"eficiencia E",
  "ex.covid":"🦠 Prueba de virus con hisopo (general)","ex.forensic":"🔍 Muestra forense","ex.paternity":"👨‍👧 Prueba de paternidad (general)","ex.crop":"🌿 Detectar enfermedades de cultivos",
  "v.g":"crecimiento por ciclo","v.N":"copias ahora N","v.Ct":"ciclo que llega a 10¹⁰ (Ct)","v.res":"resultado","v.time":"tiempo en la máquina",
  "pos":"detectado","neg":"aún no detectado","u.min":"min",
  "c.step0":"95 °C: se separan las hebras","c.step1":"55 °C: se unen los cebadores","c.step2":"72 °C: hebras nuevas",
  "c.tree":"cada ciclo duplica el ADN","c.N":"copias: {N}","c.Ct":"Ct ≈ {Ct}","c.pos":"detectado ✔","c.neg":"aún no detectado",
  "c.axis":"número de ciclo · copias en escala logarítmica","c.th":"línea de detección",
  "t1":"Con un {E} % de eficiencia las copias crecen {g} veces por ciclo. Tras {n} ciclos: {N0} × {g}^{n} ≈ {N} copias.",
  "t2":"La máquina ve el brillo hacia 10¹⁰ copias. Partiendo de {N0} copias eso ocurre en el ciclo Ct ≈ {Ct}: menos copias al inicio dan un Ct más tardío.",
  "t2n":"Partiendo de {N0} copias el brillo necesita unos {Ct} ciclos, pero solo se han hecho {n}, así que el ADN aún no se detecta.",
  "t3.covid":"Pregunta: ¿por qué una muestra con más virus da un Ct menor? (Necesita menos duplicaciones para llegar a la línea de detección.) Ante cualquier enfermedad, sigue el consejo de un médico o sanitario.",
  "t3.forensic":"Pregunta: una gota de sangre en la escena de un crimen tiene muy poco ADN; ¿por qué ayuda la PCR? (Unas pocas copias se convierten en miles de millones en una hora.)",
  "t3.paternity":"Pregunta: ¿por qué pasan por la PCR las muestras del niño y del adulto? La mitad del ADN de un hijo viene de cada progenitor, así que el laboratorio compara marcadores de ADN.",
  "t3.crop":"Pregunta: ¿por qué es útil encontrar un virus en las hojas antes de que el agricultor vea manchas? Detectarlo pronto puede impedir que la enfermedad se extienda por todo el campo.",
  "t4.covid":"En una prueba de virus el ARN se copia primero a ADN y luego la PCR lo multiplica. Personal de laboratorio formado lee el resultado; es una parte del diagnóstico del médico.",
  "t4.forensic":"Los laboratorios forenses usan la PCR con sangre, raíces de pelo o células de piel y comparan patrones de ADN. Mantener limpias las muestras importa: una célula ajena también se copiaría.",
  "t4.paternity":"Las pruebas de paternidad y de familia miran lugares donde el ADN cambia de una persona a otra. Cada persona, salvo los gemelos idénticos, tiene un patrón distinto.",
  "t4.crop":"Los científicos de plantas usan la PCR para revisar semillas y plántulas en busca de virus y bacterias, y así vender a los agricultores solo plantas sanas.",
  "q1":"En la pizarra: {N0} copias de ADN, {n} ciclos, {E} % de eficiencia. ¿Cuántas copias se obtienen, en qué ciclo (Ct) se llega a 10¹⁰ copias y cuánto dura a 2 minutos por ciclo?",
  "s1t":"tiempo = {n} × 2 = {m} min",
  "a1":"unas {N} copias; Ct ≈ {Ct}; {m} min",
  "q2":"Una PCR empieza con {N0} copias y se duplica perfectamente en cada ciclo. ¿Cuántas copias hay después de {n} ciclos?",
  "a2":"{N} copias",
  "q3":"Partiendo de {N0} copias con duplicación perfecta, ¿cuántos ciclos hacen falta para llegar al menos a {T} copias?",
  "a3":"{n} ciclos",
  "q4":"Una máquina de PCR hace {n} ciclos de {c} minutos cada uno, más {s} minutos de calentamiento al inicio. ¿Cuánto dura?",
  "a4":"{m} minutos",
  "t5":"Diagnóstico molecular: cuando aparecen los síntomas, el patógeno puede ser ya muy abundante. La PCR amplifica incluso unas pocas copias del ácido nucleico de un patógeno, por eso se usa para detectar el VIH en posibles pacientes de sida, buscar mutaciones en genes de posibles pacientes de cáncer y estudiar otros trastornos genéticos. ELISA es otra prueba: detecta los antígenos del patógeno o los anticuerpos fabricados contra él.","t6":"Antes de amplificar se aísla el DNA: las células se rompen con enzimas (lisozima para bacterias, celulasa para plantas, quitinasa para hongos), el RNA se elimina con ribonucleasa y las proteínas con proteasa, y el etanol frío hace que el DNA purificado salga en forma de hilos finos."
 },
 hi:{
   "sw.q.covid":"वायरस की एक स्वाब जाँच वायरस के जीनों की {N0} प्रतियों से शुरू होती है।","sw.q.forensic":"एक नन्हे फ़ोरेंसिक नमूने (ख़ून की एक बूँद या एक बाल) में डीएनए की {N0} प्रतियाँ हैं।","sw.q.paternity":"पारिवारिक डीएनए जाँच के लिए गाल का स्वाब डीएनए की {N0} प्रतियाँ देता है।","sw.q.crop":"एक पत्ती के नमूने में फ़सल-रोग के रोगाणु के डीएनए की {N0} प्रतियाँ हो सकती हैं।","sw.few":"देखने के लिए बहुत ही कम।","sw.idea":"<b>पीसीआर</b> डीएनए की फ़ोटोकॉपी मशीन है। हर चक्र: 95 °C पर दोनों लड़ियाँ अलग होती हैं, 55 °C पर छोटे आरंभक (प्राइमर) चिपकते हैं, 72 °C पर नई लड़ियाँ बनती हैं। एक सही चक्र डीएनए को <b>दुगुना</b> करता है।","sw.eff":"दक्षता {E} %: हर चक्र प्रतियों को 1 + {e} = <b>{g}</b> से गुणा करता है।","sw.eff100":"दक्षता {E} %: हर चक्र प्रतियों को 1 + {e} = <b>{g}</b> से गुणा करता है (पूरा दुगुना)।","sw.n0":"0 चक्रों में कुछ नक़ल नहीं होता: अब भी {N0} प्रतियाँ।","sw.after":"{n} चक्रों के बाद: {N0} × {g} × {g} × … ({n} बार) ≈ <b>{N}</b> प्रतियाँ। इसमें {n} × 2 = {m} मिनट लगते हैं।","sw.after1":"{n} चक्र के बाद: {N0} × {g} × {g} × … ({n} बार) ≈ <b>{N}</b> प्रतियाँ। इसमें {n} × 2 = {m} मिनट लगते हैं।","sw.glow":"मशीन लगभग 10¹⁰ (दस अरब) प्रतियों पर चमक देखती है।","sw.pos":"यह चक्र {c} पर पहुँच गया, इसलिए डीएनए <b>पहचाना गया</b>।","sw.neg":"इसके लिए चक्र {c} चाहिए, इसलिए अभी <b>नहीं पहचाना</b> गया।","sw.doc":"असली जाँच के नतीजे डॉक्टर पढ़ते हैं।","sw.try":"करके देखिए: चक्र स्लाइडर खिसकाइए और वक्र को लाल पहचान रेखा पार करते देखिए।",
  "name":"पीसीआर और डीएनए प्रवर्धन (प्रतियाँ = 2ⁿ)","short":"N = N₀ × 2ⁿ",
  "fsub":"N₀ = शुरू में डीएनए की प्रतियाँ, n = चक्रों की संख्या, E = दक्षता (100 % = पूरा दोगुना, तब N = N₀ × 2ⁿ)। मशीन लगभग 10¹⁰ प्रतियों पर चमक पहचानती है; उस चक्र को Ct कहते हैं।",
  "idea":"पीसीआर (पॉलिमरेज़ शृंखला अभिक्रिया) डीएनए के एक टुकड़े की अरबों प्रतियाँ बनाता है ताकि उसे पहचाना या पढ़ा जा सके। हर चक्र में तीन तापमान होते हैं: 95 °C पर दोनों रज्जुक अलग होते हैं, लगभग 55–60 °C पर छोटे प्राइमर चिपकते हैं, और 72 °C पर पॉलिमरेज़ एंजाइम नए रज्जुक बनाता है। हर चक्र प्रतियों की संख्या दोगुनी कर सकता है।",
  "p.N0":"शुरू में प्रतियाँ N₀","p.n":"चक्र n","p.E":"दक्षता E",
  "ex.covid":"🦠 वायरस स्वैब जाँच (सामान्य)","ex.forensic":"🔍 फोरेंसिक नमूना","ex.paternity":"👨‍👧 पितृत्व जाँच (सामान्य)","ex.crop":"🌿 फसल रोग की पहचान",
  "v.g":"प्रति चक्र वृद्धि","v.N":"अभी प्रतियाँ N","v.Ct":"10¹⁰ तक पहुँचने का चक्र (Ct)","v.res":"परिणाम","v.time":"मशीन में समय",
  "pos":"पहचाना गया","neg":"अभी नहीं पहचाना","u.min":"मिनट",
  "c.step0":"95 °C: रज्जुक अलग","c.step1":"55 °C: प्राइमर जुड़ते हैं","c.step2":"72 °C: नए रज्जुक बनते हैं",
  "c.tree":"हर चक्र डीएनए को दोगुना करता है","c.N":"प्रतियाँ: {N}","c.Ct":"Ct ≈ {Ct}","c.pos":"पहचाना गया ✔","c.neg":"अभी नहीं पहचाना",
  "c.axis":"चक्र संख्या · प्रतियाँ लघुगणकीय पैमाने पर","c.th":"पहचान रेखा",
  "t1":"{E} % दक्षता पर प्रतियाँ हर चक्र में {g} गुना बढ़ती हैं। {n} चक्रों के बाद: {N0} × {g}^{n} ≈ {N} प्रतियाँ।",
  "t2":"मशीन लगभग 10¹⁰ प्रतियों पर चमक देखती है। {N0} प्रतियों से शुरू करने पर यह चक्र Ct ≈ {Ct} पर होता है: शुरुआती प्रतियाँ कम हों तो Ct देर से आता है।",
  "t2n":"{N0} प्रतियों से शुरू करने पर चमक के लिए लगभग {Ct} चक्र चाहिए, पर अभी केवल {n} चक्र हुए हैं, इसलिए डीएनए अभी नहीं पहचाना गया।",
  "t3.covid":"पूछिए: अधिक वायरस वाला नमूना छोटा Ct क्यों देता है? (पहचान रेखा तक पहुँचने के लिए कम बार दोगुना होना पड़ता है।) किसी भी बीमारी में डॉक्टर या स्वास्थ्य कर्मी की सलाह मानें।",
  "t3.forensic":"पूछिए: अपराध स्थल पर खून की एक बूँद में बहुत कम डीएनए होता है; फिर भी पीसीआर कैसे मदद करता है? (कुछ प्रतियाँ लगभग एक घंटे में अरबों बन जाती हैं।)",
  "t3.paternity":"पूछिए: बच्चे और वयस्क दोनों के नमूने पीसीआर से क्यों गुज़रते हैं? बच्चे का आधा डीएनए हर माता-पिता से आता है, इसलिए प्रयोगशाला मिलते-जुलते डीएनए चिह्नकों की तुलना करती है।",
  "t3.crop":"पूछिए: किसान को धब्बे दिखने से पहले ही पत्तियों में पौधे का वायरस खोजना क्यों उपयोगी है? जल्दी जाँच से रोग पूरे खेत में फैलने से रुक सकता है।",
  "t4.covid":"वायरस जाँच में पहले आरएनए की डीएनए प्रति बनती है, फिर पीसीआर उसे बढ़ाता है। प्रशिक्षित प्रयोगशाला कर्मी परिणाम पढ़ते हैं; यह डॉक्टर के निदान का एक हिस्सा है।",
  "t4.forensic":"फोरेंसिक प्रयोगशालाएँ खून, बालों की जड़ों या त्वचा कोशिकाओं पर पीसीआर करके डीएनए पैटर्न मिलाती हैं। नमूने साफ़ रखना ज़रूरी है: एक बाहरी कोशिका की भी प्रति बन सकती है।",
  "t4.paternity":"पितृत्व और पारिवारिक जाँच उन जगहों को देखती है जहाँ लोगों का डीएनए अलग होता है। समरूप जुड़वाँ को छोड़कर हर व्यक्ति का पैटर्न अलग होता है।",
  "t4.crop":"पौध वैज्ञानिक बीजों और पौधों में वायरस और जीवाणु जाँचने के लिए पीसीआर का उपयोग करते हैं, ताकि किसानों को केवल स्वस्थ पौधे बेचे जाएँ।",
  "q1":"बोर्ड पर: डीएनए की {N0} प्रतियाँ, {n} चक्र, {E} % दक्षता। कितनी प्रतियाँ बनेंगी, किस चक्र (Ct) पर 10¹⁰ प्रतियाँ होंगी, और 2 मिनट प्रति चक्र से कितना समय लगेगा?",
  "s1t":"समय = {n} × 2 = {m} मिनट",
  "a1":"लगभग {N} प्रतियाँ; Ct ≈ {Ct}; {m} मिनट",
  "q2":"एक पीसीआर {N0} प्रतियों से शुरू होता है और हर चक्र में पूरा दोगुना होता है। {n} चक्रों के बाद कितनी प्रतियाँ होंगी?",
  "a2":"{N} प्रतियाँ",
  "q3":"{N0} प्रतियों से पूरा दोगुना होते हुए कम से कम {T} प्रतियों तक पहुँचने के लिए कितने चक्र चाहिए?",
  "a3":"{n} चक्र",
  "q4":"एक पीसीआर मशीन {c} मिनट के {n} चक्र चलाती है, और शुरू में {s} मिनट गरम होने में लगते हैं। कुल कितना समय लगेगा?",
  "a4":"{m} मिनट",
  "t5":"आण्विक निदान: लक्षण दिखने तक रोगजनक बहुत बढ़ चुका हो सकता है। पीसीआर किसी रोगजनक के न्यूक्लिक अम्ल की कुछ ही प्रतियों को भी प्रवर्धित कर देता है, इसलिए इससे संदिग्ध एड्स रोगियों में एचआईवी, संदिग्ध कैंसर रोगियों के जीनों में उत्परिवर्तन और दूसरे आनुवंशिक विकार पहचाने जाते हैं। एलाइज़ा दूसरा परीक्षण है: यह रोगजनक के प्रतिजन या उसके विरुद्ध बने प्रतिरक्षी पहचानता है।","t6":"प्रवर्धन से पहले डीएनए पृथक किया जाता है: कोशिकाएँ एंज़ाइमों से तोड़ी जाती हैं (जीवाणुओं के लिए लाइसोज़ाइम, पौधों के लिए सेलुलेज़, कवकों के लिए काइटिनेज़), आरएनए राइबोन्यूक्लिएज़ से और प्रोटीन प्रोटिएज़ से हटाए जाते हैं, और ठंडा एथेनॉल डालने पर शुद्ध डीएनए महीन धागों के रूप में अवक्षेपित होता है।"
 },
 te:{
   "sw.q.covid":"వైరస్ కోసం స్వాబ్ పరీక్ష వైరస్ జన్యువుల {N0} ప్రతులతో మొదలవుతుంది.","sw.q.forensic":"ఒక చిన్న ఫోరెన్సిక్ నమూనా (ఒక రక్తపు చుక్క లేదా ఒక వెంట్రుక) లో డీఎన్ఏ ప్రతులు {N0} ఉన్నాయి.","sw.q.paternity":"కుటుంబ డీఎన్ఏ పరీక్ష కోసం చెంప స్వాబ్ డీఎన్ఏ ప్రతులు {N0} ఇస్తుంది.","sw.q.crop":"ఒక ఆకు నమూనాలో పంట రోగకారక సూక్ష్మజీవి డీఎన్ఏ ప్రతులు {N0} ఉండవచ్చు.","sw.few":"చూడటానికి చాలా తక్కువ.","sw.idea":"<b>పీసీఆర్</b> డీఎన్ఏ ఫోటోకాపీ యంత్రం. ప్రతి చక్రం: 95 °C వద్ద రెండు పోగులు విడిపోతాయి, 55 °C వద్ద చిన్న ప్రారంభకాలు (ప్రైమర్లు) అంటుకుంటాయి, 72 °C వద్ద కొత్త పోగులు తయారవుతాయి. సరైన చక్రం డీఎన్ఏను <b>రెట్టింపు</b> చేస్తుంది.","sw.eff":"సామర్థ్యం {E} %: ప్రతి చక్రం ప్రతులను 1 + {e} = <b>{g}</b> తో గుణిస్తుంది.","sw.eff100":"సామర్థ్యం {E} %: ప్రతి చక్రం ప్రతులను 1 + {e} = <b>{g}</b> తో గుణిస్తుంది (పూర్తి రెట్టింపు).","sw.n0":"0 చక్రాలతో ఏమీ నకలు కాదు: ఇంకా {N0} ప్రతులే.","sw.after":"చక్రాలు {n} తర్వాత: {N0} × {g} × {g} × … ({n} సార్లు) ≈ <b>{N}</b> ప్రతులు. దీనికి {n} × 2 = {m} నిమిషాలు పడుతుంది.","sw.after1":"చక్రం {n} తర్వాత: {N0} × {g} × {g} × … ({n} సార్లు) ≈ <b>{N}</b> ప్రతులు. దీనికి {n} × 2 = {m} నిమిషాలు పడుతుంది.","sw.glow":"యంత్రం సుమారు 10¹⁰ (వెయ్యి కోట్లు) ప్రతుల వద్ద మెరుపును చూస్తుంది.","sw.pos":"అది చక్రం {c} వద్ద చేరింది, కాబట్టి డీఎన్ఏ <b>గుర్తించబడింది</b>.","sw.neg":"దానికి చక్రం {c} కావాలి, కాబట్టి ఇంకా <b>గుర్తించలేదు</b>.","sw.doc":"నిజమైన పరీక్ష ఫలితాలను వైద్యులు చదువుతారు.","sw.try":"ప్రయత్నించండి: చక్రాల స్లైడర్ జరిపి, వక్రం ఎర్ర గుర్తింపు రేఖను దాటి ఎక్కడం చూడండి.",
  "name":"పీసీఆర్, డీఎన్ఏ వృద్ధీకరణ (ప్రతులు = 2ⁿ)","short":"N = N₀ × 2ⁿ",
  "fsub":"N₀ = మొదట డీఎన్ఏ ప్రతులు, n = చక్రాల సంఖ్య, E = సామర్థ్యం (100 % = పూర్తి రెట్టింపు, అప్పుడు N = N₀ × 2ⁿ). యంత్రం సుమారు 10¹⁰ ప్రతుల వద్ద మెరుపును గుర్తిస్తుంది; ఆ చక్రాన్ని Ct అంటారు.",
  "idea":"పీసీఆర్ (పాలిమరేజ్ శృంఖల చర్య) ఒక డీఎన్ఏ ముక్కకు వందల కోట్ల ప్రతులు తయారుచేస్తుంది, దాన్ని గుర్తించడానికి లేదా అధ్యయనం చేయడానికి. ప్రతి చక్రంలో మూడు ఉష్ణోగ్రతలు: 95 °C వద్ద రెండు పోగులు విడిపోతాయి, సుమారు 55–60 °C వద్ద చిన్న ప్రైమర్లు అతుక్కుంటాయి, 72 °C వద్ద పాలిమరేజ్ ఎంజైమ్ కొత్త పోగులు నిర్మిస్తుంది. ప్రతి చక్రం ప్రతుల సంఖ్యను రెట్టింపు చేయగలదు.",
  "p.N0":"మొదటి ప్రతులు N₀","p.n":"చక్రాలు n","p.E":"సామర్థ్యం E",
  "ex.covid":"🦠 వైరస్ స్వాబ్ పరీక్ష (సాధారణ)","ex.forensic":"🔍 ఫోరెన్సిక్ నమూనా","ex.paternity":"👨‍👧 పితృత్వ పరీక్ష (సాధారణ)","ex.crop":"🌿 పంట వ్యాధి గుర్తింపు",
  "v.g":"చక్రానికి పెరుగుదల","v.N":"ఇప్పటి ప్రతులు N","v.Ct":"10¹⁰ చేరే చక్రం (Ct)","v.res":"ఫలితం","v.time":"యంత్రంలో సమయం",
  "pos":"గుర్తించబడింది","neg":"ఇంకా గుర్తించలేదు","u.min":"నిమిషాలు",
  "c.step0":"95 °C: పోగులు విడిపోతాయి","c.step1":"55 °C: ప్రైమర్లు అతుకుతాయి","c.step2":"72 °C: కొత్త పోగులు",
  "c.tree":"ప్రతి చక్రం డీఎన్ఏను రెట్టింపు చేస్తుంది","c.N":"ప్రతులు: {N}","c.Ct":"Ct ≈ {Ct}","c.pos":"గుర్తించబడింది ✔","c.neg":"ఇంకా గుర్తించలేదు",
  "c.axis":"చక్ర సంఖ్య · ప్రతులు సంవర్గమాన స్కేలుపై","c.th":"గుర్తింపు రేఖ",
  "t1":"{E} % సామర్థ్యంతో ప్రతులు ప్రతి చక్రానికి {g} రెట్లు పెరుగుతాయి. {n} చక్రాల తర్వాత: {N0} × {g}^{n} ≈ {N} ప్రతులు.",
  "t2":"యంత్రం సుమారు 10¹⁰ ప్రతుల వద్ద మెరుపు చూస్తుంది. {N0} ప్రతులతో మొదలుపెడితే అది చక్రం Ct ≈ {Ct} వద్ద జరుగుతుంది: మొదటి ప్రతులు తక్కువైతే Ct ఆలస్యం.",
  "t2n":"{N0} ప్రతులతో మొదలుపెడితే మెరుపుకు సుమారు {Ct} చక్రాలు కావాలి, కానీ {n} మాత్రమే జరిగాయి, కాబట్టి డీఎన్ఏ ఇంకా గుర్తించబడలేదు.",
  "t3.covid":"అడగండి: ఎక్కువ వైరస్ ఉన్న నమూనా ఎందుకు చిన్న Ct ఇస్తుంది? (గుర్తింపు రేఖ చేరడానికి తక్కువ రెట్టింపులు చాలు.) ఏ అనారోగ్యమైనా వైద్యుడు లేదా ఆరోగ్య కార్యకర్త సలహా పాటించండి.",
  "t3.forensic":"అడగండి: నేర స్థలంలోని ఒక రక్తపు చుక్కలో చాలా తక్కువ డీఎన్ఏ ఉంటుంది; అయినా పీసీఆర్ ఎలా సహాయపడుతుంది? (కొన్ని ప్రతులు సుమారు గంటలో వందల కోట్లు అవుతాయి.)",
  "t3.paternity":"అడగండి: పిల్లవాడి, పెద్దవారి నమూనాలు రెండూ పీసీఆర్ ద్వారా ఎందుకు వెళ్తాయి? బిడ్డ డీఎన్ఏలో సగం ప్రతి తల్లిదండ్రి నుండి వస్తుంది, కాబట్టి ప్రయోగశాల సరిపోలే డీఎన్ఏ గుర్తులను పోలుస్తుంది.",
  "t3.crop":"అడగండి: రైతుకు మచ్చలు కనిపించకముందే ఆకుల్లో మొక్క వైరస్‌ను కనుగొనడం ఎందుకు ఉపయోగకరం? ముందస్తు పరీక్ష వ్యాధి పొలమంతా వ్యాపించకుండా ఆపగలదు.",
  "t4.covid":"వైరస్ పరీక్షలో ముందుగా ఆర్ఎన్ఏ నుండి డీఎన్ఏ ప్రతి తయారవుతుంది, తర్వాత పీసీఆర్ దాన్ని పెంచుతుంది. శిక్షణ పొందిన ప్రయోగశాల సిబ్బంది ఫలితాన్ని చదువుతారు; ఇది వైద్యుడి నిర్ధారణలో ఒక భాగం.",
  "t4.forensic":"ఫోరెన్సిక్ ప్రయోగశాలలు రక్తం, వెంట్రుకల మూలాలు, చర్మ కణాలపై పీసీఆర్ చేసి డీఎన్ఏ నమూనాలను పోలుస్తాయి. నమూనాలను శుభ్రంగా ఉంచడం ముఖ్యం: ఒక బయటి కణం కూడా ప్రతి అవ్వవచ్చు.",
  "t4.paternity":"పితృత్వ, కుటుంబ పరీక్షలు మనుషుల మధ్య డీఎన్ఏ భిన్నంగా ఉండే చోట్లను చూస్తాయి. ఒకేలాంటి కవలలు తప్ప ప్రతి వ్యక్తికీ వేరే నమూనా ఉంటుంది.",
  "t4.crop":"వృక్ష శాస్త్రవేత్తలు విత్తనాలు, మొలకల్లో వైరస్, బ్యాక్టీరియా కోసం పీసీఆర్ వాడతారు, రైతులకు ఆరోగ్యకరమైన మొక్కలు మాత్రమే అమ్మడానికి.",
  "q1":"బోర్డుపై: డీఎన్ఏ {N0} ప్రతులు, {n} చక్రాలు, {E} % సామర్థ్యం. ఎన్ని ప్రతులు తయారవుతాయి, ఏ చక్రం (Ct) వద్ద 10¹⁰ ప్రతులు చేరతాయి, చక్రానికి 2 నిమిషాల చొప్పున ఎంత సమయం పడుతుంది?",
  "s1t":"సమయం = {n} × 2 = {m} నిమిషాలు",
  "a1":"సుమారు {N} ప్రతులు; Ct ≈ {Ct}; {m} నిమిషాలు",
  "q2":"ఒక పీసీఆర్ {N0} ప్రతులతో మొదలై ప్రతి చక్రంలో పూర్తిగా రెట్టింపవుతుంది. {n} చక్రాల తర్వాత ఎన్ని ప్రతులు?",
  "a2":"{N} ప్రతులు",
  "q3":"{N0} ప్రతుల నుండి పూర్తి రెట్టింపుతో కనీసం {T} ప్రతులు చేరడానికి ఎన్ని చక్రాలు కావాలి?",
  "a3":"{n} చక్రాలు",
  "q4":"ఒక పీసీఆర్ యంత్రం {c} నిమిషాల చొప్పున {n} చక్రాలు, మొదట్లో {s} నిమిషాలు వేడెక్కడానికి తీసుకుంటుంది. మొత్తం ఎంత సమయం?",
  "a4":"{m} నిమిషాలు",
  "t5":"అణు నిర్ధారణ: లక్షణాలు కనిపించే సరికి వ్యాధికారకం ఇప్పటికే చాలా పెరిగి ఉండవచ్చు. పీసీఆర్ వ్యాధికారక కేంద్రకామ్ల కొద్ది ప్రతులను కూడా వృద్ధి చేస్తుంది, అందుకే అనుమానిత ఎయిడ్స్ రోగుల్లో హెచ్‌ఐవీని, అనుమానిత క్యాన్సర్ రోగుల జన్యువుల్లో ఉత్పరివర్తనాలను, ఇతర జన్యు రుగ్మతలను గుర్తించడానికి వాడతారు. ఎలీసా మరో పరీక్ష: ఇది వ్యాధికారక ప్రతిజనకాలను లేదా దానికి వ్యతిరేకంగా తయారైన ప్రతిరక్షకాలను గుర్తిస్తుంది.","t6":"వృద్ధికి ముందు డీఎన్ఏ ను వేరుచేస్తారు: కణాలను ఎంజైమ్‌లతో పగలగొడతారు (బ్యాక్టీరియాకు లైసోజైమ్, మొక్కలకు సెల్యులేజ్, శిలీంధ్రాలకు కైటినేజ్), ఆర్‌ఎన్‌ఏను రైబోన్యూక్లియేజ్‌తో, ప్రోటీన్లను ప్రోటియేజ్‌తో తొలగిస్తారు, చల్లని ఇథనాల్ కలిపితే శుద్ధ డీఎన్ఏ సన్నని దారాలుగా బయటికి వస్తుంది."
 },
 ta:{
   "sw.q.covid":"ஒரு வைரஸுக்கான துடைப்புச் சோதனை வைரஸ் மரபணுக்களின் {N0} நகல்களுடன் தொடங்குகிறது.","sw.q.forensic":"ஒரு சிறிய தடயவியல் மாதிரியில் (ஒரு துளி இரத்தம் அல்லது ஒரு முடி) டிஎன்ஏ நகல்கள் {N0} உள்ளன.","sw.q.paternity":"குடும்ப டிஎன்ஏ சோதனைக்கான கன்னத் துடைப்பு டிஎன்ஏ நகல்கள் {N0} தருகிறது.","sw.q.crop":"ஒரு இலை மாதிரியில் பயிர் நோய்க் கிருமியின் டிஎன்ஏ நகல்கள் {N0} இருக்கலாம்.","sw.few":"பார்க்க மிக மிகக் குறைவு.","sw.idea":"<b>பிசிஆர்</b> ஒரு டிஎன்ஏ நகலெடுப்பான். ஒவ்வொரு சுழற்சியும்: 95 °C இல் இரண்டு இழைகள் பிரிகின்றன, 55 °C இல் சிறு தொடக்கிகள் (பிரைமர்கள்) ஒட்டுகின்றன, 72 °C இல் புதிய இழைகள் உருவாகின்றன. ஒரு சரியான சுழற்சி டிஎன்ஏவை <b>இரட்டிப்பாக்குகிறது</b>.","sw.eff":"திறன் {E} %: ஒவ்வொரு சுழற்சியும் நகல்களை 1 + {e} = <b>{g}</b> ஆல் பெருக்குகிறது.","sw.eff100":"திறன் {E} %: ஒவ்வொரு சுழற்சியும் நகல்களை 1 + {e} = <b>{g}</b> ஆல் பெருக்குகிறது (முழு இரட்டிப்பு).","sw.n0":"0 சுழற்சிகளில் எதுவும் நகலாகாது: இன்னும் {N0} நகல்களே.","sw.after":"சுழற்சிகள் {n} பிறகு: {N0} × {g} × {g} × … ({n} முறை) ≈ <b>{N}</b> நகல்கள். இதற்கு {n} × 2 = {m} நிமிடங்கள் ஆகும்.","sw.after1":"சுழற்சி {n} பிறகு: {N0} × {g} × {g} × … ({n} முறை) ≈ <b>{N}</b> நகல்கள். இதற்கு {n} × 2 = {m} நிமிடங்கள் ஆகும்.","sw.glow":"இயந்திரம் சுமார் 10¹⁰ (ஆயிரம் கோடி) நகல்களில் ஒளிர்வைக் காண்கிறது.","sw.pos":"அது சுழற்சி {c} இல் எட்டப்பட்டது, எனவே டிஎன்ஏ <b>கண்டறியப்பட்டது</b>.","sw.neg":"அதற்குச் சுழற்சி {c} தேவை, எனவே இன்னும் <b>கண்டறியவில்லை</b>.","sw.doc":"உண்மையான சோதனை முடிவுகளை மருத்துவர்கள் படிக்கிறார்கள்.","sw.try":"செய்து பாருங்கள்: சுழற்சி நழுவியை இழுத்து, வளைவரை சிவப்புக் கண்டறிதல் கோட்டைத் தாண்டி ஏறுவதைப் பாருங்கள்.",
  "name":"பிசிஆர், டிஎன்ஏ பெருக்கம் (நகல்கள் = 2ⁿ)","short":"N = N₀ × 2ⁿ",
  "fsub":"N₀ = தொடக்கத்தில் டிஎன்ஏ நகல்கள், n = சுழற்சிகளின் எண்ணிக்கை, E = திறன் (100 % = முழு இரட்டிப்பு, அப்போது N = N₀ × 2ⁿ). இயந்திரம் சுமார் 10¹⁰ நகல்களில் ஒளிர்வைக் கண்டறிகிறது; அந்தச் சுழற்சி Ct எனப்படும்.",
  "idea":"பிசிஆர் (பாலிமரேஸ் சங்கிலி வினை) ஒரு டிஎன்ஏ துண்டின் பல நூறு கோடி நகல்களை உருவாக்குகிறது, அதைக் கண்டறியவோ ஆராயவோ. ஒவ்வொரு சுழற்சியிலும் மூன்று வெப்பநிலைகள்: 95 °C இல் இரு இழைகள் பிரிகின்றன, சுமார் 55–60 °C இல் சிறு ப்ரைமர்கள் ஒட்டுகின்றன, 72 °C இல் பாலிமரேஸ் நொதி புதிய இழைகளைக் கட்டுகிறது. ஒவ்வொரு சுழற்சியும் நகல்களை இருமடங்காக்கலாம்.",
  "p.N0":"தொடக்க நகல்கள் N₀","p.n":"சுழற்சிகள் n","p.E":"திறன் E",
  "ex.covid":"🦠 வைரஸ் ஸ்வாப் சோதனை (பொது)","ex.forensic":"🔍 தடயவியல் மாதிரி","ex.paternity":"👨‍👧 தந்தைமை சோதனை (பொது)","ex.crop":"🌿 பயிர் நோய் கண்டறிதல்",
  "v.g":"சுழற்சிக்கு வளர்ச்சி","v.N":"இப்போதைய நகல்கள் N","v.Ct":"10¹⁰ ஐ அடையும் சுழற்சி (Ct)","v.res":"முடிவு","v.time":"இயந்திரத்தில் நேரம்",
  "pos":"கண்டறியப்பட்டது","neg":"இன்னும் கண்டறியவில்லை","u.min":"நிமிடம்",
  "c.step0":"95 °C: இழைகள் பிரிதல்","c.step1":"55 °C: ப்ரைமர்கள் ஒட்டுதல்","c.step2":"72 °C: புதிய இழைகள்",
  "c.tree":"ஒவ்வொரு சுழற்சியும் டிஎன்ஏவை இருமடங்காக்குகிறது","c.N":"நகல்கள்: {N}","c.Ct":"Ct ≈ {Ct}","c.pos":"கண்டறியப்பட்டது ✔","c.neg":"இன்னும் கண்டறியவில்லை",
  "c.axis":"சுழற்சி எண் · நகல்கள் மடக்கை அளவில்","c.th":"கண்டறிதல் கோடு",
  "t1":"{E} % திறனில் நகல்கள் ஒவ்வொரு சுழற்சியிலும் {g} மடங்கு பெருகுகின்றன. {n} சுழற்சிகளுக்குப் பின்: {N0} × {g}^{n} ≈ {N} நகல்கள்.",
  "t2":"இயந்திரம் சுமார் 10¹⁰ நகல்களில் ஒளிர்வைக் காண்கிறது. {N0} நகல்களில் தொடங்கினால் அது Ct ≈ {Ct} சுழற்சியில் நிகழ்கிறது: தொடக்க நகல்கள் குறைவானால் Ct தாமதமாகும்.",
  "t2n":"{N0} நகல்களில் தொடங்கினால் ஒளிர்வுக்குச் சுமார் {Ct} சுழற்சிகள் தேவை, ஆனால் {n} மட்டுமே நடந்துள்ளன, எனவே டிஎன்ஏ இன்னும் கண்டறியப்படவில்லை.",
  "t3.covid":"கேளுங்கள்: அதிக வைரஸ் உள்ள மாதிரி ஏன் சிறிய Ct தருகிறது? (கண்டறிதல் கோட்டை அடையக் குறைவான இரட்டிப்புகளே போதும்.) எந்த நோயானாலும் மருத்துவர் அல்லது சுகாதாரப் பணியாளரின் ஆலோசனையைப் பின்பற்றுங்கள்.",
  "t3.forensic":"கேளுங்கள்: குற்ற இடத்தில் உள்ள ஒரு துளி இரத்தத்தில் மிகக் குறைந்த டிஎன்ஏ இருக்கும்; ஆனாலும் பிசிஆர் எப்படி உதவுகிறது? (சில நகல்கள் சுமார் ஒரு மணி நேரத்தில் பல நூறு கோடி ஆகின்றன.)",
  "t3.paternity":"கேளுங்கள்: குழந்தை, பெரியவர் இருவரின் மாதிரிகளும் ஏன் பிசிஆர் செய்யப்படுகின்றன? குழந்தையின் டிஎன்ஏவில் பாதி ஒவ்வொரு பெற்றோரிடமிருந்தும் வருகிறது, எனவே ஆய்வகம் பொருந்தும் டிஎன்ஏ குறிப்பான்களை ஒப்பிடுகிறது.",
  "t3.crop":"கேளுங்கள்: விவசாயிக்குப் புள்ளிகள் தெரியும் முன்பே இலைகளில் தாவர வைரஸைக் கண்டறிவது ஏன் பயனுள்ளது? விரைவான சோதனை நோய் வயல் முழுவதும் பரவாமல் தடுக்கும்.",
  "t4.covid":"வைரஸ் சோதனையில் முதலில் ஆர்என்ஏ டிஎன்ஏவாக நகலெடுக்கப்படுகிறது, பின் பிசிஆர் அதைப் பெருக்குகிறது. பயிற்சி பெற்ற ஆய்வகப் பணியாளர்கள் முடிவைப் படிக்கிறார்கள்; இது மருத்துவரின் நோயறிதலின் ஒரு பகுதி.",
  "t4.forensic":"தடயவியல் ஆய்வகங்கள் இரத்தம், முடி வேர்கள், தோல் செல்களில் பிசிஆர் செய்து டிஎன்ஏ அமைப்புகளை ஒப்பிடுகின்றன. மாதிரிகளைச் சுத்தமாக வைப்பது முக்கியம்: வெளியிலிருந்து வந்த ஒரு செல்லும் நகலாகலாம்.",
  "t4.paternity":"தந்தைமை, குடும்பச் சோதனைகள் மனிதர்களிடையே டிஎன்ஏ வேறுபடும் இடங்களைப் பார்க்கின்றன. ஒத்த இரட்டையர் தவிர ஒவ்வொருவருக்கும் வேறுபட்ட அமைப்பு உண்டு.",
  "t4.crop":"தாவர விஞ்ஞானிகள் விதைகள், நாற்றுகளில் வைரஸ், பாக்டீரியாவைச் சோதிக்க பிசிஆர் பயன்படுத்துகிறார்கள், விவசாயிகளுக்கு ஆரோக்கியமான செடிகள் மட்டும் விற்கப்பட.",
  "q1":"பலகையில்: டிஎன்ஏவின் {N0} நகல்கள், {n} சுழற்சிகள், {E} % திறன். எத்தனை நகல்கள் உருவாகும், எந்தச் சுழற்சியில் (Ct) 10¹⁰ நகல்கள் அடையும், சுழற்சிக்கு 2 நிமிடம் எனில் எவ்வளவு நேரம் ஆகும்?",
  "s1t":"நேரம் = {n} × 2 = {m} நிமிடம்",
  "a1":"சுமார் {N} நகல்கள்; Ct ≈ {Ct}; {m} நிமிடம்",
  "q2":"ஒரு பிசிஆர் {N0} நகல்களுடன் தொடங்கி ஒவ்வொரு சுழற்சியிலும் முழுமையாக இருமடங்காகிறது. {n} சுழற்சிகளுக்குப் பின் எத்தனை நகல்கள்?",
  "a2":"{N} நகல்கள்",
  "q3":"{N0} நகல்களிலிருந்து முழு இரட்டிப்புடன் குறைந்தது {T} நகல்களை அடைய எத்தனை சுழற்சிகள் தேவை?",
  "a3":"{n} சுழற்சிகள்",
  "q4":"ஒரு பிசிஆர் இயந்திரம் {c} நிமிடம் கொண்ட {n} சுழற்சிகளையும், தொடக்கத்தில் {s} நிமிடம் சூடாக்கலையும் செய்கிறது. மொத்தம் எவ்வளவு நேரம்?",
  "a4":"{m} நிமிடம்",
  "t5":"மூலக்கூறு நோயறிதல்: அறிகுறிகள் தோன்றும் நேரத்தில் நோய்க்கிருமி ஏற்கெனவே பெருகியிருக்கலாம். பிசிஆர் ஒரு நோய்க்கிருமியின் உட்கரு அமிலத்தின் சில நகல்களைக் கூடப் பெருக்குகிறது; எனவே சந்தேகத்துக்குரிய எய்ட்ஸ் நோயாளிகளில் எச்ஐவியையும், சந்தேகத்துக்குரிய புற்றுநோயாளிகளின் மரபணுக்களில் சடுதிமாற்றங்களையும், பிற மரபியல் கோளாறுகளையும் கண்டறியப் பயன்படுகிறது. எலைசா மற்றொரு சோதனை: இது நோய்க்கிருமியின் எதிர்ப்பொருள் தூண்டிகளையோ அதற்கு எதிராக உருவான எதிர்ப்பொருள்களையோ கண்டறிகிறது.","t6":"பெருக்கத்துக்கு முன் டிஎன்ஏ பிரித்தெடுக்கப்படுகிறது: செல்கள் நொதிகளால் உடைக்கப்படுகின்றன (பாக்டீரியாவுக்கு லைசோசைம், தாவரங்களுக்கு செல்லுலேஸ், பூஞ்சைகளுக்கு கைட்டினேஸ்), ஆர்என்ஏ ரைபோநியூக்ளியேஸாலும் புரதங்கள் புரோட்டியேஸாலும் நீக்கப்படுகின்றன; குளிர்ந்த எத்தனால் சேர்த்தால் தூய டிஎன்ஏ மெல்லிய இழைகளாக வெளிப்படுகிறது."
 },
 kn:{
   "sw.q.covid":"ವೈರಸ್‌ಗಾಗಿ ಸ್ವಾಬ್ ಪರೀಕ್ಷೆ ವೈರಸ್ ಜೀನ್‌ಗಳ {N0} ಪ್ರತಿಗಳಿಂದ ಆರಂಭವಾಗುತ್ತದೆ.","sw.q.forensic":"ಒಂದು ಸಣ್ಣ ವಿಧಿವಿಜ್ಞಾನ ಮಾದರಿಯಲ್ಲಿ (ಒಂದು ಹನಿ ರಕ್ತ ಅಥವಾ ಒಂದು ಕೂದಲು) ಡಿಎನ್ಎ ಪ್ರತಿಗಳು {N0} ಇವೆ.","sw.q.paternity":"ಕುಟುಂಬ ಡಿಎನ್ಎ ಪರೀಕ್ಷೆಗಾಗಿ ಕೆನ್ನೆಯ ಸ್ವಾಬ್ ಡಿಎನ್ಎ ಪ್ರತಿಗಳು {N0} ಕೊಡುತ್ತದೆ.","sw.q.crop":"ಒಂದು ಎಲೆಯ ಮಾದರಿಯಲ್ಲಿ ಬೆಳೆ ರೋಗಾಣುವಿನ ಡಿಎನ್ಎ ಪ್ರತಿಗಳು {N0} ಇರಬಹುದು.","sw.few":"ನೋಡಲು ತುಂಬಾ ಕಡಿಮೆ.","sw.idea":"<b>ಪಿಸಿಆರ್</b> ಒಂದು ಡಿಎನ್ಎ ಫೋಟೋಕಾಪಿ ಯಂತ್ರ. ಪ್ರತಿ ಚಕ್ರ: 95 °C ನಲ್ಲಿ ಎರಡು ಎಳೆಗಳು ಬೇರಾಗುತ್ತವೆ, 55 °C ನಲ್ಲಿ ಸಣ್ಣ ಆರಂಭಕಗಳು (ಪ್ರೈಮರ್‌ಗಳು) ಅಂಟುತ್ತವೆ, 72 °C ನಲ್ಲಿ ಹೊಸ ಎಳೆಗಳು ತಯಾರಾಗುತ್ತವೆ. ಸರಿಯಾದ ಚಕ್ರ ಡಿಎನ್ಎಯನ್ನು <b>ಇಮ್ಮಡಿ</b> ಮಾಡುತ್ತದೆ.","sw.eff":"ದಕ್ಷತೆ {E} %: ಪ್ರತಿ ಚಕ್ರ ಪ್ರತಿಗಳನ್ನು 1 + {e} = <b>{g}</b> ರಿಂದ ಗುಣಿಸುತ್ತದೆ.","sw.eff100":"ದಕ್ಷತೆ {E} %: ಪ್ರತಿ ಚಕ್ರ ಪ್ರತಿಗಳನ್ನು 1 + {e} = <b>{g}</b> ರಿಂದ ಗುಣಿಸುತ್ತದೆ (ಪೂರ್ಣ ಇಮ್ಮಡಿ).","sw.n0":"0 ಚಕ್ರಗಳಲ್ಲಿ ಏನೂ ನಕಲಾಗುವುದಿಲ್ಲ: ಇನ್ನೂ {N0} ಪ್ರತಿಗಳೇ.","sw.after":"ಚಕ್ರಗಳು {n} ನಂತರ: {N0} × {g} × {g} × … ({n} ಬಾರಿ) ≈ <b>{N}</b> ಪ್ರತಿಗಳು. ಇದಕ್ಕೆ {n} × 2 = {m} ನಿಮಿಷಗಳು ಬೇಕು.","sw.after1":"ಚಕ್ರ {n} ನಂತರ: {N0} × {g} × {g} × … ({n} ಬಾರಿ) ≈ <b>{N}</b> ಪ್ರತಿಗಳು. ಇದಕ್ಕೆ {n} × 2 = {m} ನಿಮಿಷಗಳು ಬೇಕು.","sw.glow":"ಯಂತ್ರ ಸುಮಾರು 10¹⁰ (ಸಾವಿರ ಕೋಟಿ) ಪ್ರತಿಗಳಲ್ಲಿ ಹೊಳಪನ್ನು ಕಾಣುತ್ತದೆ.","sw.pos":"ಅದು ಚಕ್ರ {c} ರಲ್ಲಿ ತಲುಪಿತು, ಆದ್ದರಿಂದ ಡಿಎನ್ಎ <b>ಪತ್ತೆಯಾಗಿದೆ</b>.","sw.neg":"ಅದಕ್ಕೆ ಚಕ್ರ {c} ಬೇಕು, ಆದ್ದರಿಂದ ಇನ್ನೂ <b>ಪತ್ತೆಯಾಗಿಲ್ಲ</b>.","sw.doc":"ನಿಜವಾದ ಪರೀಕ್ಷಾ ಫಲಿತಾಂಶಗಳನ್ನು ವೈದ್ಯರು ಓದುತ್ತಾರೆ.","sw.try":"ಮಾಡಿ ನೋಡಿ: ಚಕ್ರಗಳ ಸ್ಲೈಡರ್ ಎಳೆದು, ವಕ್ರ ಕೆಂಪು ಪತ್ತೆ ರೇಖೆಯನ್ನು ದಾಟಿ ಏರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪಿಸಿಆರ್ ಮತ್ತು ಡಿಎನ್ಎ ವರ್ಧನೆ (ಪ್ರತಿಗಳು = 2ⁿ)","short":"N = N₀ × 2ⁿ",
  "fsub":"N₀ = ಆರಂಭದಲ್ಲಿ ಡಿಎನ್ಎ ಪ್ರತಿಗಳು, n = ಚಕ್ರಗಳ ಸಂಖ್ಯೆ, E = ದಕ್ಷತೆ (100 % = ಪೂರ್ಣ ದ್ವಿಗುಣ, ಆಗ N = N₀ × 2ⁿ). ಯಂತ್ರ ಸುಮಾರು 10¹⁰ ಪ್ರತಿಗಳಲ್ಲಿ ಹೊಳಪನ್ನು ಗುರುತಿಸುತ್ತದೆ; ಆ ಚಕ್ರವನ್ನು Ct ಎನ್ನುತ್ತಾರೆ.",
  "idea":"ಪಿಸಿಆರ್ (ಪಾಲಿಮರೇಸ್ ಸರಪಳಿ ಕ್ರಿಯೆ) ಡಿಎನ್ಎಯ ಒಂದು ತುಂಡಿನ ನೂರಾರು ಕೋಟಿ ಪ್ರತಿಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಅದನ್ನು ಗುರುತಿಸಲು ಅಥವಾ ಅಧ್ಯಯನ ಮಾಡಲು. ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಮೂರು ತಾಪಮಾನಗಳು: 95 °C ನಲ್ಲಿ ಎರಡು ಎಳೆಗಳು ಬೇರ್ಪಡುತ್ತವೆ, ಸುಮಾರು 55–60 °C ನಲ್ಲಿ ಸಣ್ಣ ಪ್ರೈಮರ್‌ಗಳು ಅಂಟುತ್ತವೆ, 72 °C ನಲ್ಲಿ ಪಾಲಿಮರೇಸ್ ಕಿಣ್ವ ಹೊಸ ಎಳೆಗಳನ್ನು ಕಟ್ಟುತ್ತದೆ. ಪ್ರತಿ ಚಕ್ರ ಪ್ರತಿಗಳ ಸಂಖ್ಯೆಯನ್ನು ದ್ವಿಗುಣಗೊಳಿಸಬಹುದು.",
  "p.N0":"ಆರಂಭದ ಪ್ರತಿಗಳು N₀","p.n":"ಚಕ್ರಗಳು n","p.E":"ದಕ್ಷತೆ E",
  "ex.covid":"🦠 ವೈರಸ್ ಸ್ವ್ಯಾಬ್ ಪರೀಕ್ಷೆ (ಸಾಮಾನ್ಯ)","ex.forensic":"🔍 ವಿಧಿವಿಜ್ಞಾನ ಮಾದರಿ","ex.paternity":"👨‍👧 ಪಿತೃತ್ವ ಪರೀಕ್ಷೆ (ಸಾಮಾನ್ಯ)","ex.crop":"🌿 ಬೆಳೆ ರೋಗ ಪತ್ತೆ",
  "v.g":"ಪ್ರತಿ ಚಕ್ರಕ್ಕೆ ಬೆಳವಣಿಗೆ","v.N":"ಈಗಿನ ಪ್ರತಿಗಳು N","v.Ct":"10¹⁰ ತಲುಪುವ ಚಕ್ರ (Ct)","v.res":"ಫಲಿತಾಂಶ","v.time":"ಯಂತ್ರದಲ್ಲಿ ಸಮಯ",
  "pos":"ಪತ್ತೆಯಾಗಿದೆ","neg":"ಇನ್ನೂ ಪತ್ತೆಯಾಗಿಲ್ಲ","u.min":"ನಿಮಿಷ",
  "c.step0":"95 °C: ಎಳೆಗಳು ಬೇರ್ಪಡುತ್ತವೆ","c.step1":"55 °C: ಪ್ರೈಮರ್ ಅಂಟುತ್ತವೆ","c.step2":"72 °C: ಹೊಸ ಎಳೆಗಳು",
  "c.tree":"ಪ್ರತಿ ಚಕ್ರ ಡಿಎನ್ಎ ದ್ವಿಗುಣಗೊಳಿಸುತ್ತದೆ","c.N":"ಪ್ರತಿಗಳು: {N}","c.Ct":"Ct ≈ {Ct}","c.pos":"ಪತ್ತೆಯಾಗಿದೆ ✔","c.neg":"ಇನ್ನೂ ಪತ್ತೆಯಾಗಿಲ್ಲ",
  "c.axis":"ಚಕ್ರ ಸಂಖ್ಯೆ · ಪ್ರತಿಗಳು ಲಘುಗಣಕ ಮಾಪನದಲ್ಲಿ","c.th":"ಪತ್ತೆ ರೇಖೆ",
  "t1":"{E} % ದಕ್ಷತೆಯಲ್ಲಿ ಪ್ರತಿಗಳು ಪ್ರತಿ ಚಕ್ರಕ್ಕೆ {g} ಪಟ್ಟು ಬೆಳೆಯುತ್ತವೆ. {n} ಚಕ್ರಗಳ ನಂತರ: {N0} × {g}^{n} ≈ {N} ಪ್ರತಿಗಳು.",
  "t2":"ಯಂತ್ರ ಸುಮಾರು 10¹⁰ ಪ್ರತಿಗಳಲ್ಲಿ ಹೊಳಪು ಕಾಣುತ್ತದೆ. {N0} ಪ್ರತಿಗಳಿಂದ ಆರಂಭಿಸಿದರೆ ಅದು ಚಕ್ರ Ct ≈ {Ct} ನಲ್ಲಿ ಆಗುತ್ತದೆ: ಆರಂಭದ ಪ್ರತಿಗಳು ಕಡಿಮೆಯಾದರೆ Ct ತಡವಾಗುತ್ತದೆ.",
  "t2n":"{N0} ಪ್ರತಿಗಳಿಂದ ಆರಂಭಿಸಿದರೆ ಹೊಳಪಿಗೆ ಸುಮಾರು {Ct} ಚಕ್ರಗಳು ಬೇಕು, ಆದರೆ {n} ಮಾತ್ರ ಆಗಿವೆ, ಆದ್ದರಿಂದ ಡಿಎನ್ಎ ಇನ್ನೂ ಪತ್ತೆಯಾಗಿಲ್ಲ.",
  "t3.covid":"ಕೇಳಿ: ಹೆಚ್ಚು ವೈರಸ್ ಇರುವ ಮಾದರಿ ಏಕೆ ಸಣ್ಣ Ct ಕೊಡುತ್ತದೆ? (ಪತ್ತೆ ರೇಖೆ ತಲುಪಲು ಕಡಿಮೆ ದ್ವಿಗುಣಗಳು ಸಾಕು.) ಯಾವುದೇ ಕಾಯಿಲೆಯಲ್ಲಿ ವೈದ್ಯರು ಅಥವಾ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರ ಸಲಹೆ ಪಾಲಿಸಿ.",
  "t3.forensic":"ಕೇಳಿ: ಅಪರಾಧ ಸ್ಥಳದ ಒಂದು ಹನಿ ರಕ್ತದಲ್ಲಿ ತುಂಬಾ ಕಡಿಮೆ ಡಿಎನ್ಎ ಇರುತ್ತದೆ; ಆದರೂ ಪಿಸಿಆರ್ ಹೇಗೆ ನೆರವಾಗುತ್ತದೆ? (ಕೆಲವು ಪ್ರತಿಗಳು ಸುಮಾರು ಒಂದು ಗಂಟೆಯಲ್ಲಿ ನೂರಾರು ಕೋಟಿ ಆಗುತ್ತವೆ.)",
  "t3.paternity":"ಕೇಳಿ: ಮಗು ಮತ್ತು ವಯಸ್ಕರ ಎರಡೂ ಮಾದರಿಗಳು ಏಕೆ ಪಿಸಿಆರ್‌ಗೆ ಹೋಗುತ್ತವೆ? ಮಗುವಿನ ಡಿಎನ್ಎಯ ಅರ್ಧ ಪ್ರತಿ ಪೋಷಕರಿಂದ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರಯೋಗಾಲಯ ಹೊಂದುವ ಡಿಎನ್ಎ ಗುರುತುಗಳನ್ನು ಹೋಲಿಸುತ್ತದೆ.",
  "t3.crop":"ಕೇಳಿ: ರೈತರಿಗೆ ಕಲೆಗಳು ಕಾಣುವ ಮೊದಲೇ ಎಲೆಗಳಲ್ಲಿ ಸಸ್ಯ ವೈರಸ್ ಪತ್ತೆ ಮಾಡುವುದು ಏಕೆ ಉಪಯುಕ್ತ? ಬೇಗನೆ ಪರೀಕ್ಷೆ ರೋಗ ಇಡೀ ಹೊಲಕ್ಕೆ ಹರಡುವುದನ್ನು ತಡೆಯಬಹುದು.",
  "t4.covid":"ವೈರಸ್ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಮೊದಲು ಆರ್‌ಎನ್‌ಎಯಿಂದ ಡಿಎನ್ಎ ಪ್ರತಿ ಮಾಡಲಾಗುತ್ತದೆ, ನಂತರ ಪಿಸಿಆರ್ ಅದನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ. ತರಬೇತಿ ಪಡೆದ ಪ್ರಯೋಗಾಲಯ ಸಿಬ್ಬಂದಿ ಫಲಿತಾಂಶ ಓದುತ್ತಾರೆ; ಇದು ವೈದ್ಯರ ರೋಗನಿರ್ಣಯದ ಒಂದು ಭಾಗ.",
  "t4.forensic":"ವಿಧಿವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯಗಳು ರಕ್ತ, ಕೂದಲಿನ ಬೇರು, ಚರ್ಮದ ಕೋಶಗಳ ಮೇಲೆ ಪಿಸಿಆರ್ ಮಾಡಿ ಡಿಎನ್ಎ ಮಾದರಿಗಳನ್ನು ಹೋಲಿಸುತ್ತವೆ. ಮಾದರಿಗಳನ್ನು ಶುದ್ಧವಾಗಿಡುವುದು ಮುಖ್ಯ: ಹೊರಗಿನ ಒಂದು ಕೋಶವೂ ಪ್ರತಿಯಾಗಬಹುದು.",
  "t4.paternity":"ಪಿತೃತ್ವ ಮತ್ತು ಕುಟುಂಬ ಪರೀಕ್ಷೆಗಳು ಜನರ ನಡುವೆ ಡಿಎನ್ಎ ಬೇರೆಯಾಗುವ ಜಾಗಗಳನ್ನು ನೋಡುತ್ತವೆ. ಏಕರೂಪ ಅವಳಿಗಳನ್ನು ಬಿಟ್ಟು ಪ್ರತಿ ವ್ಯಕ್ತಿಗೂ ಬೇರೆ ಮಾದರಿ ಇರುತ್ತದೆ.",
  "t4.crop":"ಸಸ್ಯ ವಿಜ್ಞಾನಿಗಳು ಬೀಜ ಮತ್ತು ಸಸಿಗಳಲ್ಲಿ ವೈರಸ್, ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪರೀಕ್ಷಿಸಲು ಪಿಸಿಆರ್ ಬಳಸುತ್ತಾರೆ, ರೈತರಿಗೆ ಆರೋಗ್ಯಕರ ಸಸಿಗಳನ್ನು ಮಾತ್ರ ಮಾರಲು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಡಿಎನ್ಎಯ {N0} ಪ್ರತಿಗಳು, {n} ಚಕ್ರಗಳು, {E} % ದಕ್ಷತೆ. ಎಷ್ಟು ಪ್ರತಿಗಳು ಆಗುತ್ತವೆ, ಯಾವ ಚಕ್ರದಲ್ಲಿ (Ct) 10¹⁰ ಪ್ರತಿಗಳು ತಲುಪುತ್ತವೆ, ಚಕ್ರಕ್ಕೆ 2 ನಿಮಿಷದಂತೆ ಎಷ್ಟು ಸಮಯ ಬೇಕು?",
  "s1t":"ಸಮಯ = {n} × 2 = {m} ನಿಮಿಷ",
  "a1":"ಸುಮಾರು {N} ಪ್ರತಿಗಳು; Ct ≈ {Ct}; {m} ನಿಮಿಷ",
  "q2":"ಒಂದು ಪಿಸಿಆರ್ {N0} ಪ್ರತಿಗಳಿಂದ ಆರಂಭವಾಗಿ ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಪೂರ್ಣವಾಗಿ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತದೆ. {n} ಚಕ್ರಗಳ ನಂತರ ಎಷ್ಟು ಪ್ರತಿಗಳು?",
  "a2":"{N} ಪ್ರತಿಗಳು",
  "q3":"{N0} ಪ್ರತಿಗಳಿಂದ ಪೂರ್ಣ ದ್ವಿಗುಣದೊಂದಿಗೆ ಕನಿಷ್ಠ {T} ಪ್ರತಿಗಳನ್ನು ತಲುಪಲು ಎಷ್ಟು ಚಕ್ರಗಳು ಬೇಕು?",
  "a3":"{n} ಚಕ್ರಗಳು",
  "q4":"ಒಂದು ಪಿಸಿಆರ್ ಯಂತ್ರ {c} ನಿಮಿಷದ {n} ಚಕ್ರಗಳನ್ನು, ಆರಂಭದಲ್ಲಿ {s} ನಿಮಿಷ ಬಿಸಿಯಾಗುವುದನ್ನು ಮಾಡುತ್ತದೆ. ಒಟ್ಟು ಎಷ್ಟು ಸಮಯ?",
  "a4":"{m} ನಿಮಿಷ",
  "t5":"ಆಣ್ವಿಕ ರೋಗನಿರ್ಣಯ: ಲಕ್ಷಣಗಳು ಕಾಣಿಸುವ ಹೊತ್ತಿಗೆ ರೋಗಕಾರಕ ಈಗಾಗಲೇ ತುಂಬಾ ಹೆಚ್ಚಿರಬಹುದು. ಪಿಸಿಆರ್ ರೋಗಕಾರಕದ ನ್ಯೂಕ್ಲಿಯಿಕ್ ಆಮ್ಲದ ಕೆಲವೇ ಪ್ರತಿಗಳನ್ನೂ ವರ್ಧಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಶಂಕಿತ ಏಡ್ಸ್ ರೋಗಿಗಳಲ್ಲಿ ಎಚ್‌ಐವಿ, ಶಂಕಿತ ಕ್ಯಾನ್ಸರ್ ರೋಗಿಗಳ ಜೀನ್‌ಗಳಲ್ಲಿ ಉತ್ಪರಿವರ್ತನೆ ಮತ್ತು ಇತರ ಆನುವಂಶಿಕ ಅಸ್ವಸ್ಥತೆಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಬಳಸಲಾಗುತ್ತದೆ. ಎಲೈಸಾ ಇನ್ನೊಂದು ಪರೀಕ್ಷೆ: ಇದು ರೋಗಕಾರಕದ ಪ್ರತಿಜನಕಗಳನ್ನು ಅಥವಾ ಅದರ ವಿರುದ್ಧ ತಯಾರಾದ ಪ್ರತಿಕಾಯಗಳನ್ನು ಪತ್ತೆಹಚ್ಚುತ್ತದೆ.","t6":"ವರ್ಧನೆಗೆ ಮೊದಲು ಡಿಎನ್ಎ ಬೇರ್ಪಡಿಸಲಾಗುತ್ತದೆ: ಕೋಶಗಳನ್ನು ಕಿಣ್ವಗಳಿಂದ ಒಡೆಯಲಾಗುತ್ತದೆ (ಬ್ಯಾಕ್ಟೀರಿಯಾಗೆ ಲೈಸೋಜೈಮ್, ಸಸ್ಯಗಳಿಗೆ ಸೆಲ್ಯುಲೇಸ್, ಶಿಲೀಂಧ್ರಗಳಿಗೆ ಕೈಟಿನೇಸ್), ಆರ್‌ಎನ್‌ಎಯನ್ನು ರೈಬೋನ್ಯೂಕ್ಲಿಯೇಸ್‌ನಿಂದ ಮತ್ತು ಪ್ರೋಟೀನ್‌ಗಳನ್ನು ಪ್ರೋಟಿಯೇಸ್‌ನಿಂದ ತೆಗೆಯಲಾಗುತ್ತದೆ; ತಣ್ಣನೆಯ ಎಥೆನಾಲ್ ಸೇರಿಸಿದಾಗ ಶುದ್ಧ ಡಿಎನ್ಎ ಸೂಕ್ಷ್ಮ ದಾರಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ."
 }
},
kw:{
  en:{law:["pcr","polymerase","amplification","amplify","thermocycler","primer","ct value","cycle threshold"],
    ex:{covid:["covid","swab","virus test","nose swab","corona"],forensic:["forensic","crime scene","blood stain","hair sample"],paternity:["paternity","father","cheek swab","family test"],crop:["crop disease","plant virus","leaf sample","infected plant","crop"]},
    param:{N0:["copies"],n:["cycles"],E:["efficiency"]},
    copyw:["cop","molecule","strand","piece"],cycw:["cycle"],pctw:["percent","per cent"]},
  es:{law:["pcr","polimerasa","amplificación","amplificar","termociclador","cebador"],
    ex:{covid:["covid","hisopo","prueba de virus","coronavirus"],forensic:["forense","escena del crimen","mancha de sangre","pelo"],paternity:["paternidad","padre","hisopo bucal"],crop:["enfermedad de cultivos","virus de plantas","muestra de hoja","cultivo"]},
    param:{N0:["copias"],n:["ciclos"],E:["eficiencia"]},
    copyw:["copia","molécula"],cycw:["ciclo"],pctw:["por ciento"]},
  hi:{law:["पीसीआर","पॉलिमरेज़","पॉलीमरेज","प्रवर्धन","प्राइमर"],
    ex:{covid:["कोविड","कोरोना","स्वैब","वायरस जाँच"],forensic:["फोरेंसिक","अपराध स्थल","खून का धब्बा","विधि विज्ञान"],paternity:["पितृत्व","पिता"],crop:["फसल रोग","फसल","पौधे का वायरस","पत्ती का नमूना"]},
    param:{N0:["प्रतियाँ"],n:["चक्र"],E:["दक्षता"]},
    copyw:["प्रतियाँ","प्रतियां","प्रतिलिपि","कॉपी","अणु"],cycw:["चक्र"],pctw:["प्रतिशत"]},
  te:{law:["పీసీఆర్","పాలిమరేజ్","వృద్ధీకరణ","ప్రైమర్"],
    ex:{covid:["కోవిడ్","కరోనా","స్వాబ్","వైరస్ పరీక్ష"],forensic:["ఫోరెన్సిక్","నేర స్థల","రక్తపు మరక"],paternity:["పితృత్వ","తండ్రి"],crop:["పంట వ్యాధి","పంట","మొక్క వైరస్","ఆకు నమూనా"]},
    param:{N0:["ప్రతులు"],n:["చక్రాలు"],E:["సామర్థ్యం"]},
    copyw:["ప్రతులు","నకళ్ళు","కాపీ","అణువు"],cycw:["చక్ర"],pctw:["శాతం"]},
  ta:{law:["பிசிஆர்","பாலிமரேஸ்","பெருக்கம்","ப்ரைமர்"],
    ex:{covid:["கோவிட்","கொரோனா","ஸ்வாப்","வைரஸ் சோதனை"],forensic:["தடயவியல்","குற்ற இட","இரத்தக் கறை"],paternity:["தந்தைமை","தந்தை"],crop:["பயிர் நோய்","பயிர்","தாவர வைரஸ்","இலை மாதிரி"]},
    param:{N0:["நகல்கள்"],n:["சுழற்சிகள்"],E:["திறன்"]},
    copyw:["நகல்","பிரதி","மூலக்கூறு"],cycw:["சுழற்சி"],pctw:["சதவீத"]},
  kn:{law:["ಪಿಸಿಆರ್","ಪಾಲಿಮರೇಸ್","ಡಿಎನ್ಎ ವರ್ಧನೆ","ಪ್ರೈಮರ್"],
    ex:{covid:["ಕೋವಿಡ್","ಕೊರೊನಾ","ಸ್ವ್ಯಾಬ್","ವೈರಸ್ ಪರೀಕ್ಷೆ"],forensic:["ವಿಧಿವಿಜ್ಞಾನ","ಅಪರಾಧ ಸ್ಥಳ","ರಕ್ತದ ಕಲೆ","ಫೊರೆನ್ಸಿಕ್"],paternity:["ಪಿತೃತ್ವ","ತಂದೆ"],crop:["ಬೆಳೆ ರೋಗ","ಬೆಳೆ","ಸಸ್ಯ ವೈರಸ್","ಎಲೆ ಮಾದರಿ"]},
    param:{N0:["ಪ್ರತಿಗಳು"],n:["ಚಕ್ರಗಳು"],E:["ದಕ್ಷತೆ"]},
    copyw:["ಪ್ರತಿಗಳು","ಪ್ರತಿ","ನಕಲು","ಅಣು"],cycw:["ಚಕ್ರ","ಆವರ್ತ"],pctw:["ಶೇಕಡ"]}
}
});
})(window.TB);
