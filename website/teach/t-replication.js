// DNA Replication & Transcription — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='replication', tx=TB.tr(ID);
// Replication: every origin opens a bubble with 2 forks, each fork copies v base pairs a second, so a genome of L base pairs takes
// t = L ÷ (2 × n × v) when the n origins work together. Transcription: RNA polymerase reads a gene of g bases at about 40 bases a second.
const RNAV=40;
const tf=s=>!isFinite(s)?'—':s<120?fmt(s,s<10?1:0)+' '+tx('u.s'):s<7200?fmt(s/60,1)+' '+tx('u.min'):fmt(s/3600,1)+' '+tx('u.h');
TB.topic({
id:ID, subj:'bio', ord:57, short:'t = L ÷ (2nv)',
hint:[],
route:[{kw:'rp',s:12}],
formula:'t = L ÷ (2 × n × v)',
params:{ L:{l:'p.L',u:'Mb',min:0.5,max:6400,step:0.1}, n:{l:'p.n',u:'',min:1,max:50000,step:1}, v:{l:'p.v',u:'bp/s',min:10,max:1000,step:10}, g:{l:'p.g',u:'kb',min:0.5,max:50,step:0.1} },
examples:[
  {id:'cell',set:{L:6400,n:2000,v:50,g:6}},
  {id:'bac',set:{L:4.6,n:1,v:1000,g:1}},
  {id:'insulin',set:{L:6400,n:2500,v:40,g:1.4}},
  {id:'anti',set:{L:2.8,n:1,v:800,g:4},block:true}
],
calc(p){ const L=Math.max(0.01,+p.L||4.6), n=Math.max(1,Math.round(+p.n||1)), v=Math.max(1,+p.v||1000), g=Math.max(0.1,+p.g||1);
  const bp=L*1e6, F=2*n, t=bp/(F*v), tt=g*1000/RNAV;
  return {L,n,v,g,bp,F,t,tt,rate:F*v,per:bp/F}; },
vals(p,r,ex){ return [[tx('p.L'),fmt(r.L)+' Mb'],[tx('p.n'),fmt(r.n)],[tx('v.F'),fmt(r.F)],[tx('p.v'),fmt(r.v)+' bp/s'],[tx('v.t'),tf(r.t)],[tx('p.g'),fmt(r.g)+' kb'],[tx('v.tt'),ex.block?tx('v.blocked'):tf(r.tt)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], L=fmt(r.L), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={L,n:fmt(r.n),F:fmt(r.F),v:fmt(r.v),rate:fmt(r.rate),bp:fmt(r.bp),t:tf(r.t),g:fmt(r.g),g1000:fmt(r.g*1000),tt:tf(r.tt)};
  out.push(S({cell:'cell',bac:'bac',insulin:'insulin',anti:'anti'}[ex.id],v));
  out.push(S('idea'));
  out.push(S(r.n>1?'forksN':'forks1',v));
  out.push(S('time',v));
  out.push(S(ex.block?'block':'tx',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{n:fmt(r.n),F:fmt(r.F),v:fmt(r.v),L:fmt(r.L),t:tf(r.t)}),tx('t2'),tx('t3.'+ex.id,{g:fmt(r.g),tt:tf(r.tt)}),tx('t4'),tx('t5'),tx('t6'),tx('t7',{L:fmt(r.L),nu:fmt(r.bp/200,0)}),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, k=fin?1:clamp((t%7)/5,0,1), circ=r.L<=20, block=!!ex.block;
  sky(c,W,H,circ?'#0d3b3a':'#2a1446',circ?'#06201f':'#140a26');
  const OLD=THEME.vel, NEW=THEME.gold;
  // --- the chromosome being copied (top) ---
  c.fillStyle=THEME.panel; rr(c,12,12,556,300,14); c.fill();
  if(circ){ // bacteria: one circular chromosome, forks run both ways from the origin to the far side
    const cx=290, cy=170, R=105, a0=-Math.PI/2, a=k*Math.PI;
    c.lineWidth=7; c.strokeStyle=OLD; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    c.lineWidth=4; c.strokeStyle=NEW; c.beginPath(); c.arc(cx,cy,R-11,a0-a,a0+a); c.stroke(); c.beginPath(); c.arc(cx,cy,R+11,a0-a,a0+a); c.stroke();
    [a0-a,a0+a].forEach(q=>{ c.fillStyle=THEME.force; c.beginPath(); c.arc(cx+Math.cos(q)*R,cy+Math.sin(q)*R,8,0,7); c.fill(); });
    c.fillStyle=THEME.good; c.beginPath(); c.arc(cx,cy-R,6,0,7); c.fill();
    label(c,tx('c.ori'),cx,cy-R-24,THEME.good,13); label(c,tx('c.circ'),cx,cy,THEME.ink,14); label(c,tx('c.fork'),cx+R+40,cy-50,THEME.force,13);
  } else { // a linear chromosome: up to 8 bubbles stand for the n origins
    const m=Math.min(8,r.n), x0=40, x1=540, seg=(x1-x0)/m, y=150;
    c.lineWidth=5; c.strokeStyle=OLD; c.beginPath(); c.moveTo(x0,y-5); c.lineTo(x1,y-5); c.moveTo(x0,y+5); c.lineTo(x1,y+5); c.stroke();
    for(let i=0;i<m;i++){ const ox=x0+seg*(i+0.5), hw=seg/2*k*0.98, gap=18*Math.min(1,k*4+0.3);
      c.fillStyle=THEME.panel; c.fillRect(ox-hw,y-8,hw*2,16);
      c.strokeStyle=OLD; c.lineWidth=5; c.beginPath(); c.moveTo(ox-hw,y-5); c.quadraticCurveTo(ox,y-5-gap*2,ox+hw,y-5); c.moveTo(ox-hw,y+5); c.quadraticCurveTo(ox,y+5+gap*2,ox+hw,y+5); c.stroke();
      c.strokeStyle=NEW; c.lineWidth=3; c.beginPath(); c.moveTo(ox-hw,y-1); c.quadraticCurveTo(ox,y-5-gap*2+8,ox+hw,y-1); c.moveTo(ox-hw,y+1); c.quadraticCurveTo(ox,y+5+gap*2-8,ox+hw,y+1); c.stroke();
      c.fillStyle=THEME.good; c.beginPath(); c.arc(ox,y,4,0,7); c.fill();
      if(hw>6){ c.fillStyle=THEME.force; [ox-hw,ox+hw].forEach(fx=>{ c.beginPath(); c.arc(fx,y,6,0,7); c.fill(); }); } }
    label(c,tx('c.ori')+' × '+fmt(r.n),290,y-75,THEME.good,14); label(c,tx('c.fork'),290,y+50,THEME.force,13);
    // base pairs close up: A–T and G–C rungs
    const bases=['A','T','G','C','C','G','T','A','G','C'], pair={A:'T',T:'A',G:'C',C:'G'};
    c.font='800 13px '+CF; c.textAlign='center';
    for(let i=0;i<10;i++){ const bx=70+i*48, b=bases[(i+Math.floor(t*2*(fin?0:1)))%10]; c.fillStyle=OLD; c.fillText(b,bx,244); c.fillStyle=NEW; c.fillText(pair[b],bx,268); c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(bx,248); c.lineTo(bx,256); c.stroke(); }
  }
  label(c,tx('c.copy',{p:fmt(k*100,0)}),290,296,THEME.gold,14);
  // --- transcription of one gene (bottom) ---
  c.fillStyle=THEME.panel; rr(c,12,324,556,204,14); c.fill();
  const gx0=50, gx1=530, gy=410, kt=fin?1:clamp(((t*1.3)%6)/5,0,1), px=block?gx0+40:gx0+(gx1-gx0)*kt;
  c.fillStyle='#5c6bc0'; c.fillRect(gx0,gy-6,gx1-gx0,12); c.fillStyle=THEME.good; c.fillRect(gx0,gy-6,24,12);
  label(c,tx('c.gene',{g:fmt(r.g)}),290,gy+66,THEME.ink,13);
  if(!block){ c.strokeStyle='#ef5350'; c.lineWidth=3; c.beginPath(); for(let x=gx0+24;x<=px;x+=6){ const yy=gy-30-(px-x)*0.12+Math.sin(x*0.15+t*3)*4; x===gx0+24?c.moveTo(x,yy):c.lineTo(x,yy); } c.stroke(); label(c,tx('c.mrna'),gx0+60,gy-50,'#ef5350',13); }
  c.fillStyle='#ab47bc'; c.beginPath(); c.ellipse(px,gy,26,20,0,0,7); c.fill(); label(c,tx('c.pol'),px,gy+34,THEME.ink,12);
  if(block){ const pulse=fin?1:0.8+0.2*Math.sin(t*5); c.fillStyle='#e53935'; c.beginPath(); c.arc(px+34,gy-4,14*pulse,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.moveTo(px+27,gy-11); c.lineTo(px+41,gy+3); c.moveTo(px+41,gy-11); c.lineTo(px+27,gy+3); c.stroke(); label(c,tx('c.block'),400,gy-40,'#e53935',14); }
  label(c,tx('c.tx'),290,342,THEME.muted,13);
  // --- right: readout and the time bar ---
  readout(c,['t = L ÷ (2 × n × v)','= '+fmt(r.bp,0)+' ÷ (2 × '+fmt(r.n)+' × '+fmt(r.v)+')','= '+tf(r.t),tx('c.ttx')+' = '+fmt(r.g*1000,0)+' ÷ '+RNAV+' = '+tf(r.tt)],586,14);
  c.fillStyle=THEME.panel; rr(c,586,150,364,180,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx('c.bars'),600,174,330);
  const rows=[[tx('c.now'),r.t,THEME.gold],[tx('c.one'),r.bp/(2*r.v),THEME.muted]], mx=Math.log10(Math.max(rows[1][1],r.t,10));
  rows.forEach(([l,s,col],i)=>{ const y=196+i*58; c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.fillText(l,600,y,330); const w=clamp(Math.log10(Math.max(1,s))/mx,0.02,1)*320*(fin?1:clamp(k*1.4,0.05,1));
    c.fillStyle=col; rr(c,600,y+8,Math.max(4,w),16,5); c.fill(); c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tf(s),604,y+42,330); });
  c.fillStyle=THEME.panel; rr(c,586,342,364,186,12); c.fill();
  c.font='800 13px '+CF; c.fillStyle=THEME.ink; c.fillText(tx('c.rule'),600,366,330);
  [['A','T',OLD],['G','C',NEW]].forEach(([a,b,col],i)=>{ const y=396+i*40; c.fillStyle=col; c.font='800 22px '+CF; c.fillText(a+' ═ '+b,620,y+8); });
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.semi'),600,490,336); c.fillText(tx('c.u'),600,512,336);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{L:fmt(r.L),n:fmt(r.n),v:fmt(r.v),g:fmt(r.g)}),steps:[`2 × ${fmt(r.n)} = ${fmt(r.F)}`,`t = ${fmt(r.bp,0)} ÷ (${fmt(r.F)} × ${fmt(r.v)}) = ${fmt(r.t,0)} s = ${tf(r.t)}`,`${fmt(r.g*1000,0)} ÷ ${RNAV} = ${fmt(r.tt,0)} s`],ans:tx('a1',{t:tf(r.t),x:tf(r.tt)})};
  const L2=pick([2,3,4,5,6]), v2=pick([500,1000]), t2=L2*1e6/(2*v2);
  const q2={q:tx('q2',{L:L2,v:v2}),steps:[`t = ${fmt(L2*1e6,0)} ÷ (2 × 1 × ${v2})`,`= ${fmt(t2,0)} s = ${fmt(t2/60,1)} ${tx('u.min')}`],ans:fmt(t2/60,1)+' '+tx('u.min')};
  const g3=pick([1.2,2.4,3.6,4.8]), s3=pick([20,40,60]), t3=g3*1000/s3;
  const q3={q:tx('q3',{g:g3,s:s3}),steps:[`${g3} kb = ${fmt(g3*1000,0)}`,`t = ${fmt(g3*1000,0)} ÷ ${s3} = ${fmt(t3,0)} s`],ans:fmt(t3,0)+' '+tx('u.s')};
  const n4=pick([2,3,4,5]), N4=Math.pow(2,n4);
  const q4={q:tx('q4',{n:n4}),steps:[tx('s4a',{n:n4,N:N4}),tx('s4b',{N:N4,f:fmt(200/N4,1)})],ans:tx('a4',{N:N4,f:fmt(200/N4,1)})};
  const b5=pick([2000,10000,40000,1e5,1e6]);
  const q5={q:tx('q5',{bp:fmt(b5,0)}),steps:[tx('s5a'),`${fmt(b5,0)} ÷ 200 = ${fmt(b5/200,0)}`],ans:tx('a5',{n:fmt(b5/200,0)})};
  const i6=pick(['P','S']);
  const q6={q:tx('q6',{iso:i6==='P'?'³²P':'³⁵S'}),steps:[tx('s6.'+i6),tx('s6b')],ans:tx('a6.'+i6)};
  const j7=pick(['s','r','h','m']);
  const q7={q:tx('q7',{inj:tx('inj.'+j7)}),steps:[tx('s7.'+j7),tx('s7b',{res:tx(j7==='r'||j7==='h'?'res.live':'res.die')})],ans:tx('a7.'+j7)};
  return [cur,q2,q3,q4,q5,q6,q7];
},
// "4.6 Mb" → L; "2000 origins" → n; "1000 bp/s" → v; "1.4 kb gene" → g
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase(), K=x.KW, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
  nums.forEach(n=>{ if(n.kind==='used'||n.kind) return; const a=aft(n);
    if(/^(mb|mbp|million)/.test(a)||(K.mil||[]).some(w=>a.startsWith(w))){ setP('L',n.v); n.kind='used'; }
    else if(/^(gb\b|gbp|billion)/.test(a)||(K.bil||[]).some(w=>a.startsWith(w))){ setP('L',n.v*1000); n.kind='used'; }
    else if(/^(bp\s*\/\s*s|bp per s|bases? per s|bases?\s*\/\s*s|nt\s*\/\s*s)/.test(a)){ setP('v',n.v); n.kind='used'; }
    else if(/^kb/.test(a)){ setP('g',n.v); n.kind='used'; }
    else if((K.ori||[]).some(w=>a.startsWith(w))){ setP('n',n.v); n.kind='used'; } }); },
tests:[
  ["en","dna replication in a skin cell before it divides: 6400 Mb genome, 2000 origins, replication fork speed 50 bp/s, a 6 kb gene","cell",{"L":6400,"n":2000,"v":50,"g":6}],
  ["en","e. coli bacterium doubling: circular chromosome of 4.6 Mb, 1 origin of replication, forks at 1000 bp/s, 1 kb gene","bac",{"L":4.6,"n":1,"v":1000,"g":1}],
  ["en","insulin gene of 1.4 kb transcribed by rna polymerase in a pancreas beta cell; dna replication with 2500 origins at 40 bp/s","insulin",{"L":6400,"n":2500,"v":40,"g":1.4}],
  ["en","antibiotic that blocks rna polymerase in bacteria: 2.8 Mb genome, 1 origin, 800 bp/s, 4 kb gene","anti",{"L":2.8,"n":1,"v":800,"g":4}],
  ["es","replicación del adn en una bacteria e. coli: cromosoma circular de 4.6 Mb, 1 origen, horquillas a 1000 bp/s","bac",{"L":4.6,"n":1,"v":1000}],
  ["hi","कोशिका विभाजन से पहले डीएनए प्रतिकृतीयन: 6400 Mb, 2000 उद्भव स्थल, 50 bp/s","cell",{"L":6400,"n":2000,"v":50}],
  ["te","ప్యాంక్రియాస్‌లో ఇన్సులిన్ జన్యువు అనులేఖనం: 1.4 kb, డీఎన్ఏ ప్రతికృతి 2500 ఆరంభ స్థానాలు, 40 bp/s","insulin",{"g":1.4,"n":2500,"v":40}],
  ["ta","நுண்ணுயிர் எதிர்ப்பி ஆர்என்ஏ பாலிமரேஸைத் தடுக்கிறது: 2.8 Mb, 1 தொடக்கப் புள்ளி, 800 bp/s, 4 kb","anti",{"L":2.8,"n":1,"v":800,"g":4}],
  ["kn","ಬ್ಯಾಕ್ಟೀರಿಯಾ ದ್ವಿಗುಣಗೊಳ್ಳುವಾಗ ಡಿಎನ್ಎ ಪ್ರತಿಕೃತಿ: ವೃತ್ತಾಕಾರದ ಕ್ರೋಮೋಸೋಮ್ 4.6 Mb, 1000 bp/s","bac",{"L":4.6,"v":1000}]
],
i18n:{
 en:{
   "sw.cell":"A skin cell gets ready to divide. First it must copy all its DNA: {L} Mb (million base pairs, the \"letters\" of DNA).","sw.bac":"A bacterium copies its ring of DNA, {L} Mb (million base pairs, the \"letters\" of DNA), before it splits in two.","sw.insulin":"A pancreas cell copies its DNA, {L} Mb (million base pairs, the \"letters\" of DNA), and reads its insulin gene.","sw.anti":"A bacterium with {L} Mb of DNA (million base pairs, the \"letters\" of DNA) meets an antibiotic.","sw.idea":"In <b>replication</b> DNA unzips and each side gets a new partner strand (A with T, G with C). Copying starts at <b>origins</b>; each opens a bubble with 2 forks moving apart.","sw.forksN":"{n} origins × 2 = <b>{F} forks</b>. Each fork copies {v} letters a second, so together: {F} × {v} = {rate} a second.","sw.forks1":"{n} origin × 2 = <b>{F} forks</b>. Each fork copies {v} letters a second, so together: {F} × {v} = {rate} a second.","sw.time":"{L} Mb = {bp} letters. {bp} ÷ {rate} ≈ <b>{t}</b> to copy everything.","sw.block":"To use a gene, the cell first copies it into mRNA (transcription). But the antibiotic jams the copying machine (RNA polymerase): <b>no mRNA</b>, so no proteins. Doctors decide which antibiotic to use.","sw.tx":"To use a gene, the cell copies it into mRNA (transcription) at about 40 letters a second: a {g} kb gene takes {g1000} ÷ 40 ≈ <b>{tt}</b>.","sw.try":"Try it: drag the \"origins of replication\" slider and watch the copy-time bar shrink.",
  "t5":"How we know DNA is the genetic material: Griffith (1928) found that heat-killed smooth (S) pneumonia bacteria could 'transform' live harmless rough (R) bacteria; Avery, MacLeod and McCarty (1944) showed that only DNase (not protease or RNase) stopped it; Hershey and Chase (1952) labelled phages with ³²P (DNA) and ³⁵S (protein) — only the ³²P entered the bacteria.",
  "t6":"Meselson and Stahl (1958) proved copying is semi-conservative: E. coli grown in heavy ¹⁵N were moved to ¹⁴N and their DNA spun in a caesium chloride density gradient. After 1 generation all DNA was hybrid (¹⁵N/¹⁴N); after 2 generations half was hybrid and half light.",
  "t7":"Packaging: in eukaryotes DNA wraps around histone octamers as nucleosomes, about 200 bp each ('beads on a string'), which coil into chromatin — loose, active euchromatin and dense, inactive heterochromatin. A genome of {L} million bp would need about {nu} nucleosomes; bacteria have no histones and keep DNA in a nucleoid.",
  "t8":"Enzymes of replication: helicase unwinds the helix at the origin; DNA polymerase adds nucleotides only in the 5′ → 3′ direction using deoxynucleoside triphosphates (which also give the energy), so the leading strand is continuous and the lagging strand is made in short Okazaki fragments joined by DNA ligase. Replication happens in the S phase.",
  "q5":"A stretch of eukaryotic DNA has {bp} base pairs. If each nucleosome packs about 200 bp (DNA around the histone octamer plus linker), how many nucleosomes does it form?",
  "s5a":"One nucleosome ≈ 200 bp",
  "a5":"about {n} nucleosomes",
  "q6":"Hershey and Chase grow phages with {iso} and let them infect bacteria. After blending and spinning, is the radioactivity mostly in the bacterial pellet or in the liquid?",
  "s6.P":"³²P labels DNA (DNA has phosphorus, proteins almost none).",
  "s6.S":"³⁵S labels protein (proteins have sulphur, DNA has none).",
  "s6b":"Only the phage DNA enters the bacteria; the protein coats stay outside and go into the liquid. So DNA is the genetic material.",
  "a6.P":"in the bacterial pellet (DNA went inside)",
  "a6.S":"in the liquid (protein coats stayed outside)",
  "q7":"In Griffith's experiment, mice are injected with {inj}. Do the mice live or die?",
  "inj.s":"live S (smooth) bacteria",
  "inj.r":"live R (rough) bacteria",
  "inj.h":"heat-killed S bacteria",
  "inj.m":"heat-killed S bacteria mixed with live R bacteria",
  "s7.s":"S bacteria have a protective coat and cause pneumonia.",
  "s7.r":"R bacteria have no coat and are harmless.",
  "s7.h":"Heat kills the S bacteria, so they cannot cause disease.",
  "s7.m":"Something from the dead S cells (later shown to be DNA) transforms R into S.",
  "s7b":"Result: {res}",
  "res.die":"the mice die",
  "res.live":"the mice live",
  "a7.s":"die",
  "a7.r":"live",
  "a7.h":"live",
  "a7.m":"die (transformation)",
  "name":"DNA Replication & Transcription",
  "fsub":"t = time to copy the genome, L = genome size (base pairs), n = origins of replication (each opens 2 forks), v = fork speed (bp/s)",
  "idea":"Before a cell divides it copies all its DNA. The double helix unzips at origins, and at each replication fork DNA polymerase builds a new partner strand by base pairing (A–T, G–C): every new DNA keeps one old strand (semi-conservative). In transcription, RNA polymerase copies one gene into mRNA.",
  "p.L":"genome size L","p.n":"origins of replication n","p.v":"fork speed v","p.g":"gene length g",
  "ex.cell":"🧫 A skin cell copies its DNA","ex.bac":"🦠 Bacteria doubling","ex.insulin":"💉 Insulin gene switched on","ex.anti":"💊 Antibiotic blocks transcription",
  "u.s":"s","u.min":"min","u.h":"h",
  "v.F":"replication forks 2n","v.t":"time to copy the genome t","v.tt":"time to make one mRNA","v.blocked":"blocked: no mRNA",
  "t1":"{n} origins open {F} forks, each copying {v} base pairs a second, so the {L} Mb genome is copied in about {t}.",
  "t2":"Why it is exact: the two strands unzip and each one is a template. A always pairs with T and G with C, so each new DNA molecule is one old strand plus one new strand. Polymerases also proofread, making about one mistake in a billion bases.",
  "t3.cell":"A human cell has about 6.4 billion base pairs in 46 chromosomes. With one origin it would take weeks, so thousands of origins fire at once and the S phase lasts about 8 hours. A {g} kb gene is read into mRNA in about {tt}.",
  "t3.bac":"A bacterium such as E. coli has one circular chromosome and one origin. Its two forks race around the circle and meet on the far side. Under good conditions it can start new rounds before one finishes, so it can divide every 20 minutes.",
  "t3.insulin":"In pancreas beta cells the insulin gene is switched on: RNA polymerase reads the {g} kb gene into mRNA in about {tt}, and the mRNA goes to ribosomes to make insulin. Other cells carry the same gene but keep it switched off.",
  "t3.anti":"Some antibiotics stick to the bacterial RNA polymerase, so no mRNA is made and the bacteria cannot make proteins. Human RNA polymerase has a different shape, so it keeps working. Antibiotics act on bacteria, not viruses; take them only as a doctor prescribes.",
  "t4":"Ask: what happens to the time if you double the origins? Why does a human cell need thousands of origins when a bacterium needs only one?",
  "q1":"On the board: a genome of {L} Mb, {n} origins of replication, forks at {v} bp/s. How long does replication take? How long does RNA polymerase (40 bases/s) take for a {g} kb gene?",
  "a1":"replication ≈ {t}; one mRNA ≈ {x}",
  "q2":"A bacterium has a circular chromosome of {L} Mb and one origin. Each fork copies {v} bp/s. How many minutes does it take to copy the chromosome?",
  "q3":"RNA polymerase reads a {g} kb gene at {s} bases per second. How long does it take to make one mRNA?",
  "q4":"Bacteria with only heavy (¹⁵N) DNA are moved to normal (¹⁴N) food and the DNA copies {n} times. How many DNA molecules come from one, and what % still carry one heavy strand?",
  "s4a":"each copy doubles: 2^{n} = {N} molecules",
  "s4b":"semi-conservative: the 2 old strands stay in 2 molecules → 2 ÷ {N} = {f} %",
  "a4":"{N} molecules; {f} % hybrid",
  "c.ori":"origin","c.circ":"circular chromosome","c.fork":"replication fork","c.copy":"copied: {p} %","c.gene":"gene: {g} kb","c.mrna":"mRNA","c.pol":"RNA polymerase","c.block":"antibiotic: blocked",
  "c.tx":"transcription: gene → mRNA","c.ttx":"one mRNA","c.bars":"time to copy the genome","c.now":"with these origins","c.one":"with only one origin","c.rule":"base pairing","c.semi":"each new DNA: 1 old + 1 new strand","c.u":"in mRNA, U pairs with A"
 },
 es:{
   "sw.cell":"Una célula de la piel se prepara para dividirse. Primero debe copiar todo su ADN: {L} Mb (millones de pares de bases, las \"letras\" del ADN).","sw.bac":"Una bacteria copia su anillo de ADN, {L} Mb (millones de pares de bases, las \"letras\" del ADN), antes de partirse en dos.","sw.insulin":"Una célula del páncreas copia su ADN, {L} Mb (millones de pares de bases, las \"letras\" del ADN), y lee su gen de la insulina.","sw.anti":"Una bacteria con {L} Mb de ADN (millones de pares de bases, las \"letras\" del ADN) se encuentra con un antibiótico.","sw.idea":"En la <b>replicación</b> el ADN se abre como una cremallera y cada lado recibe una nueva hebra compañera (A con T, G con C). La copia empieza en los <b>orígenes</b>; cada uno abre una burbuja con 2 horquillas que se separan.","sw.forksN":"{n} orígenes × 2 = <b>{F} horquillas</b>. Cada horquilla copia {v} letras por segundo, así que juntas: {F} × {v} = {rate} por segundo.","sw.forks1":"{n} origen × 2 = <b>{F} horquillas</b>. Cada horquilla copia {v} letras por segundo, así que juntas: {F} × {v} = {rate} por segundo.","sw.time":"{L} Mb = {bp} letras. {bp} ÷ {rate} ≈ <b>{t}</b> para copiarlo todo.","sw.block":"Para usar un gen, la célula primero lo copia en ARNm (transcripción). Pero el antibiótico atasca la máquina copiadora (ARN polimerasa): <b>no hay ARNm</b>, así que no hay proteínas. Los médicos deciden qué antibiótico usar.","sw.tx":"Para usar un gen, la célula lo copia en ARNm (transcripción) a unas 40 letras por segundo: un gen de {g} kb tarda {g1000} ÷ 40 ≈ <b>{tt}</b>.","sw.try":"Pruébalo: arrastra el control \"orígenes de replicación\" y mira cómo se encoge la barra del tiempo de copia.",
  "t5":"Cómo sabemos que el ADN es el material genético: Griffith (1928) vio que bacterias lisas (S) de la neumonía muertas por calor podían 'transformar' a bacterias rugosas (R) vivas e inofensivas; Avery, MacLeod y McCarty (1944) mostraron que solo la DNasa (no la proteasa ni la RNasa) lo impedía; Hershey y Chase (1952) marcaron fagos con ³²P (ADN) y ³⁵S (proteína): solo el ³²P entró en las bacterias.",
  "t6":"Meselson y Stahl (1958) probaron que la copia es semiconservativa: E. coli cultivadas en ¹⁵N pesado se pasaron a ¹⁴N y su ADN se centrifugó en un gradiente de densidad de cloruro de cesio. Tras 1 generación todo el ADN era híbrido (¹⁵N/¹⁴N); tras 2 generaciones, la mitad híbrido y la mitad ligero.",
  "t7":"Empaquetamiento: en los eucariotas el ADN se enrolla en octámeros de histonas formando nucleosomas de unos 200 pb ('cuentas en un hilo'), que se pliegan en cromatina: eucromatina laxa y activa, y heterocromatina densa e inactiva. Un genoma de {L} millones de pb necesitaría unos {nu} nucleosomas; las bacterias no tienen histonas y guardan el ADN en un nucleoide.",
  "t8":"Enzimas de la replicación: la helicasa abre la hélice en el origen; la ADN polimerasa añade nucleótidos solo en sentido 5′ → 3′ usando desoxinucleósidos trifosfato (que también aportan la energía), así que la hebra adelantada es continua y la retrasada se hace en fragmentos de Okazaki que une la ADN ligasa. La replicación ocurre en la fase S.",
  "q5":"Un tramo de ADN eucariota tiene {bp} pares de bases. Si cada nucleosoma empaqueta unos 200 pb (ADN alrededor del octámero de histonas más el enlace), ¿cuántos nucleosomas forma?",
  "s5a":"Un nucleosoma ≈ 200 pb",
  "a5":"unos {n} nucleosomas",
  "q6":"Hershey y Chase cultivan fagos con {iso} y les dejan infectar bacterias. Tras agitar y centrifugar, ¿la radiactividad está sobre todo en el sedimento bacteriano o en el líquido?",
  "s6.P":"El ³²P marca el ADN (el ADN tiene fósforo; las proteínas, casi nada).",
  "s6.S":"El ³⁵S marca la proteína (las proteínas tienen azufre; el ADN, nada).",
  "s6b":"Solo el ADN del fago entra en las bacterias; las cubiertas de proteína quedan fuera y pasan al líquido. Por tanto, el ADN es el material genético.",
  "a6.P":"en el sedimento bacteriano (el ADN entró)",
  "a6.S":"en el líquido (las cubiertas de proteína quedaron fuera)",
  "q7":"En el experimento de Griffith se inyectan a ratones {inj}. ¿Los ratones viven o mueren?",
  "inj.s":"bacterias S (lisas) vivas",
  "inj.r":"bacterias R (rugosas) vivas",
  "inj.h":"bacterias S muertas por calor",
  "inj.m":"bacterias S muertas por calor mezcladas con bacterias R vivas",
  "s7.s":"Las bacterias S tienen una cápsula protectora y causan neumonía.",
  "s7.r":"Las bacterias R no tienen cápsula y son inofensivas.",
  "s7.h":"El calor mata a las bacterias S, así que no causan enfermedad.",
  "s7.m":"Algo de las células S muertas (luego se vio que era ADN) transforma a las R en S.",
  "s7b":"Resultado: {res}",
  "res.die":"los ratones mueren",
  "res.live":"los ratones viven",
  "a7.s":"mueren",
  "a7.r":"viven",
  "a7.h":"viven",
  "a7.m":"mueren (transformación)",
  "name":"Replicación y transcripción del ADN",
  "fsub":"t = tiempo para copiar el genoma, L = tamaño del genoma (pares de bases), n = orígenes de replicación (cada uno abre 2 horquillas), v = velocidad de la horquilla (bp/s)",
  "idea":"Antes de dividirse, la célula copia todo su ADN. La doble hélice se abre en los orígenes y en cada horquilla de replicación la ADN polimerasa construye una cadena nueva por complementariedad (A–T, G–C): cada ADN nuevo conserva una cadena vieja (semiconservativa). En la transcripción, la ARN polimerasa copia un gen en ARNm.",
  "p.L":"tamaño del genoma L","p.n":"orígenes de replicación n","p.v":"velocidad de la horquilla v","p.g":"longitud del gen g",
  "ex.cell":"🧫 Una célula de la piel copia su ADN","ex.bac":"🦠 Bacterias que se duplican","ex.insulin":"💉 Gen de la insulina activado","ex.anti":"💊 Un antibiótico bloquea la transcripción",
  "u.s":"s","u.min":"minutos","u.h":"horas",
  "v.F":"horquillas de replicación 2n","v.t":"tiempo para copiar el genoma t","v.tt":"tiempo para hacer un ARNm","v.blocked":"bloqueada: no hay ARNm",
  "t1":"{n} orígenes abren {F} horquillas, cada una copia {v} pares de bases por segundo, así que el genoma de {L} Mb se copia en unos {t}.",
  "t2":"Por qué es tan exacta: las dos cadenas se separan y cada una sirve de molde. La A siempre se une a la T y la G a la C, así que cada ADN nuevo tiene una cadena vieja y una nueva. Las polimerasas además corrigen errores: fallan una vez cada mil millones de bases.",
  "t3.cell":"Una célula humana tiene unos 6400 millones de pares de bases en 46 cromosomas. Con un solo origen tardaría semanas, por eso se activan miles de orígenes a la vez y la fase S dura unas 8 horas. Un gen de {g} kb se lee en ARNm en unos {tt}.",
  "t3.bac":"Una bacteria como E. coli tiene un cromosoma circular y un solo origen. Sus dos horquillas recorren el círculo y se encuentran en el lado opuesto. En buenas condiciones empieza nuevas rondas antes de terminar la anterior, y puede dividirse cada 20 minutos.",
  "t3.insulin":"En las células beta del páncreas el gen de la insulina está activado: la ARN polimerasa lee el gen de {g} kb en unos {tt}, y el ARNm va a los ribosomas para fabricar insulina. Las demás células tienen el mismo gen, pero apagado.",
  "t3.anti":"Algunos antibióticos se pegan a la ARN polimerasa bacteriana, no se forma ARNm y la bacteria no puede fabricar proteínas. La ARN polimerasa humana tiene otra forma y sigue funcionando. Los antibióticos actúan sobre bacterias, no sobre virus; tómalos solo si un médico los receta.",
  "t4":"Pregunta: ¿qué pasa con el tiempo si duplicas los orígenes? ¿Por qué una célula humana necesita miles de orígenes y una bacteria solo uno?",
  "q1":"En la pizarra: un genoma de {L} Mb, {n} orígenes de replicación, horquillas a {v} bp/s. ¿Cuánto tarda la replicación? ¿Cuánto tarda la ARN polimerasa (40 bases/s) con un gen de {g} kb?",
  "a1":"replicación ≈ {t}; un ARNm ≈ {x}",
  "q2":"Una bacteria tiene un cromosoma circular de {L} Mb y un solo origen. Cada horquilla copia {v} bp/s. ¿Cuántos minutos tarda en copiar el cromosoma?",
  "q3":"La ARN polimerasa lee un gen de {g} kb a {s} bases por segundo. ¿Cuánto tarda en hacer un ARNm?",
  "q4":"Bacterias con ADN solo pesado (¹⁵N) pasan a un medio normal (¹⁴N) y el ADN se copia {n} veces. ¿Cuántas moléculas de ADN salen de una, y qué % conserva una cadena pesada?",
  "s4a":"cada copia duplica: 2^{n} = {N} moléculas",
  "s4b":"semiconservativa: las 2 cadenas viejas quedan en 2 moléculas → 2 ÷ {N} = {f} %",
  "a4":"{N} moléculas; {f} % híbridas",
  "c.ori":"origen","c.circ":"cromosoma circular","c.fork":"horquilla de replicación","c.copy":"copiado: {p} %","c.gene":"gen: {g} kb","c.mrna":"ARNm","c.pol":"ARN polimerasa","c.block":"antibiótico: bloqueada",
  "c.tx":"transcripción: gen → ARNm","c.ttx":"un ARNm","c.bars":"tiempo para copiar el genoma","c.now":"con estos orígenes","c.one":"con un solo origen","c.rule":"complementariedad de bases","c.semi":"cada ADN nuevo: 1 cadena vieja + 1 nueva","c.u":"en el ARNm, U se une a A"
 },
 hi:{
   "sw.cell":"त्वचा की एक कोशिका विभाजन की तैयारी करती है। पहले उसे अपना पूरा डीएनए कॉपी करना होता है: {L} Mb (दस लाख क्षार युग्म, डीएनए के \"अक्षर\")।","sw.bac":"एक जीवाणु दो में बँटने से पहले अपने डीएनए के छल्ले, {L} Mb (दस लाख क्षार युग्म, डीएनए के \"अक्षर\"), की कॉपी बनाता है।","sw.insulin":"अग्न्याशय की एक कोशिका अपने डीएनए, {L} Mb (दस लाख क्षार युग्म, डीएनए के \"अक्षर\"), की कॉपी बनाती है और अपना इंसुलिन जीन पढ़ती है।","sw.anti":"{L} Mb डीएनए (दस लाख क्षार युग्म, डीएनए के \"अक्षर\") वाला एक जीवाणु एक एंटीबायोटिक से मिलता है।","sw.idea":"<b>प्रतिकृतीयन</b> में डीएनए की ज़िप खुलती है और हर तरफ़ को एक नया साथी सूत्र मिलता है (A के साथ T, G के साथ C)। कॉपी करना <b>उद्भव स्थलों</b> से शुरू होता है; हर एक 2 फ़ोर्क वाला बुलबुला खोलता है जो दूर-दूर जाते हैं।","sw.forksN":"{n} उद्भव स्थल × 2 = <b>{F} फ़ोर्क</b>। हर फ़ोर्क एक सेकंड में {v} अक्षर कॉपी करता है, तो मिलकर: {F} × {v} = {rate} प्रति सेकंड।","sw.forks1":"{n} उद्भव स्थल × 2 = <b>{F} फ़ोर्क</b>। हर फ़ोर्क एक सेकंड में {v} अक्षर कॉपी करता है, तो मिलकर: {F} × {v} = {rate} प्रति सेकंड।","sw.time":"{L} Mb = {bp} अक्षर। सब कुछ कॉपी करने में {bp} ÷ {rate} ≈ <b>{t}</b>।","sw.block":"जीन इस्तेमाल करने के लिए कोशिका पहले उसे एमआरएनए में कॉपी करती है (अनुलेखन)। पर एंटीबायोटिक कॉपी करने वाली मशीन (आरएनए पॉलिमरेज़) को जाम कर देता है: <b>कोई एमआरएनए नहीं</b>, तो कोई प्रोटीन नहीं। कौन सा एंटीबायोटिक लेना है, यह डॉक्टर तय करते हैं।","sw.tx":"जीन इस्तेमाल करने के लिए कोशिका उसे लगभग 40 अक्षर प्रति सेकंड से एमआरएनए में कॉपी करती है (अनुलेखन): {g} kb के जीन में {g1000} ÷ 40 ≈ <b>{tt}</b> लगते हैं।","sw.try":"करके देखो: \"उद्भव स्थल\" स्लाइडर खींचो और कॉपी-समय की पट्टी छोटी होती देखो।",
  "t5":"हम कैसे जानते हैं कि डीएनए आनुवंशिक पदार्थ है: ग्रिफ़िथ (1928) ने पाया कि ताप से मारे गए चिकने (S) निमोनिया जीवाणु जीवित हानिरहित खुरदुरे (R) जीवाणुओं का 'रूपांतरण' कर सकते हैं; एवरी, मैकलॉयड और मैककार्टी (1944) ने दिखाया कि केवल डीएनेज़ (प्रोटिएज़ या आरएनेज़ नहीं) इसे रोकता है; हर्शे और चेज़ (1952) ने फ़ेज को ³²P (डीएनए) और ³⁵S (प्रोटीन) से चिह्नित किया — केवल ³²P जीवाणुओं के अंदर गया।",
  "t6":"मेसेल्सन और स्टाल (1958) ने सिद्ध किया कि प्रतिकृति अर्धसंरक्षी है: भारी ¹⁵N में उगाए गए ई. कोलाई को ¹⁴N में रखा गया और उनके डीएनए को सीज़ियम क्लोराइड घनत्व प्रवणता में घुमाया गया। 1 पीढ़ी बाद सारा डीएनए संकर (¹⁵N/¹⁴N) था; 2 पीढ़ी बाद आधा संकर और आधा हल्का।",
  "t7":"संवेष्टन: यूकैरियोट में डीएनए हिस्टोन अष्टक पर लिपटकर न्यूक्लियोसोम बनाता है, हर एक लगभग 200 bp ('धागे में मोती'), जो कुंडलित होकर क्रोमैटिन बनाते हैं — ढीला सक्रिय सुक्रोमैटिन और घना निष्क्रिय विषमक्रोमैटिन। {L} मिलियन bp के जीनोम को लगभग {nu} न्यूक्लियोसोम चाहिए; जीवाणुओं में हिस्टोन नहीं होते, उनका डीएनए केंद्रकाभ में रहता है।",
  "t8":"प्रतिकृति के एंज़ाइम: हेलिकेज़ उद्भव स्थल पर कुंडली खोलता है; डीएनए पॉलीमरेज़ केवल 5′ → 3′ दिशा में डीऑक्सीन्यूक्लियोसाइड ट्राइफ़ॉस्फ़ेट (जो ऊर्जा भी देते हैं) से न्यूक्लियोटाइड जोड़ता है, इसलिए अग्रग रज्जुक लगातार बनता है और पश्चग रज्जुक छोटे ओकाज़ाकी खंडों में, जिन्हें डीएनए लाइगेज़ जोड़ता है। प्रतिकृति S प्रावस्था में होती है।",
  "q5":"यूकैरियोटी डीएनए के एक भाग में {bp} क्षारक युग्म हैं। यदि हर न्यूक्लियोसोम लगभग 200 bp समेटता है (हिस्टोन अष्टक पर डीएनए और संयोजक), तो कितने न्यूक्लियोसोम बनेंगे?",
  "s5a":"एक न्यूक्लियोसोम ≈ 200 bp",
  "a5":"लगभग {n} न्यूक्लियोसोम",
  "q6":"हर्शे और चेज़ {iso} के साथ फ़ेज उगाते हैं और उनसे जीवाणुओं को संक्रमित कराते हैं। मथने और घुमाने के बाद रेडियोसक्रियता मुख्यतः जीवाणुओं के अवसाद में है या द्रव में?",
  "s6.P":"³²P डीएनए को चिह्नित करता है (डीएनए में फ़ॉस्फ़ोरस है, प्रोटीन में लगभग नहीं)।",
  "s6.S":"³⁵S प्रोटीन को चिह्नित करता है (प्रोटीन में सल्फ़र है, डीएनए में नहीं)।",
  "s6b":"केवल फ़ेज का डीएनए जीवाणुओं में जाता है; प्रोटीन आवरण बाहर रहकर द्रव में चले जाते हैं। अतः डीएनए आनुवंशिक पदार्थ है।",
  "a6.P":"जीवाणुओं के अवसाद में (डीएनए अंदर गया)",
  "a6.S":"द्रव में (प्रोटीन आवरण बाहर रहे)",
  "q7":"ग्रिफ़िथ के प्रयोग में चूहों को {inj} का इंजेक्शन दिया जाता है। चूहे जीवित रहते हैं या मरते हैं?",
  "inj.s":"जीवित S (चिकने) जीवाणु",
  "inj.r":"जीवित R (खुरदुरे) जीवाणु",
  "inj.h":"ताप से मारे गए S जीवाणु",
  "inj.m":"ताप से मारे गए S जीवाणु और जीवित R जीवाणुओं के मिश्रण",
  "s7.s":"S जीवाणुओं पर सुरक्षा आवरण होता है और वे निमोनिया करते हैं।",
  "s7.r":"R जीवाणुओं पर आवरण नहीं होता और वे हानिरहित हैं।",
  "s7.h":"ताप S जीवाणुओं को मार देता है, इसलिए वे रोग नहीं कर सकते।",
  "s7.m":"मृत S कोशिकाओं का कोई पदार्थ (बाद में पता चला डीएनए) R को S में रूपांतरित करता है।",
  "s7b":"परिणाम: {res}",
  "res.die":"चूहे मर जाते हैं",
  "res.live":"चूहे जीवित रहते हैं",
  "a7.s":"मरते हैं",
  "a7.r":"जीवित रहते हैं",
  "a7.h":"जीवित रहते हैं",
  "a7.m":"मरते हैं (रूपांतरण)",
  "name":"डीएनए प्रतिकृतीयन और अनुलेखन",
  "fsub":"t = जीनोम की प्रतिलिपि का समय, L = जीनोम का आकार (क्षार युग्म), n = प्रतिकृतीयन के उद्भव स्थल (हर एक 2 द्विशाख खोलता है), v = द्विशाख की गति (bp/s)",
  "idea":"विभाजन से पहले कोशिका अपना पूरा डीएनए कॉपी करती है। उद्भव स्थलों पर द्विकुंडली खुलती है और हर प्रतिकृति द्विशाख पर डीएनए पॉलीमरेज़ क्षार युग्मन (A–T, G–C) से नया रज्जुक बनाता है: हर नए डीएनए में एक पुराना रज्जुक रहता है (अर्धसंरक्षी)। अनुलेखन में आरएनए पॉलीमरेज़ एक जीन को एमआरएनए में बदलता है।",
  "p.L":"जीनोम का आकार L","p.n":"उद्भव स्थल n","p.v":"द्विशाख की गति v","p.g":"जीन की लंबाई g",
  "ex.cell":"🧫 त्वचा कोशिका डीएनए कॉपी करती है","ex.bac":"🦠 जीवाणु दोगुने होते हैं","ex.insulin":"💉 इंसुलिन जीन चालू","ex.anti":"💊 प्रतिजैविक अनुलेखन रोकता है",
  "u.s":"सेकंड","u.min":"मिनट","u.h":"घंटे",
  "v.F":"प्रतिकृति द्विशाख 2n","v.t":"जीनोम कॉपी होने का समय t","v.tt":"एक एमआरएनए बनने का समय","v.blocked":"रुका हुआ: एमआरएनए नहीं",
  "t1":"{n} उद्भव स्थल {F} द्विशाख खोलते हैं, हर एक {v} क्षार युग्म प्रति सेकंड जोड़ता है, इसलिए {L} Mb का जीनोम लगभग {t} में कॉपी होता है।",
  "t2":"यह इतना सटीक क्यों है: दोनों रज्जुक अलग होकर साँचा बनते हैं। A हमेशा T से और G हमेशा C से जुड़ता है, इसलिए हर नए डीएनए में एक पुराना और एक नया रज्जुक होता है। पॉलीमरेज़ अपनी गलती भी सुधारते हैं: लगभग एक अरब क्षारों में एक भूल।",
  "t3.cell":"मानव कोशिका में 46 गुणसूत्रों में लगभग 6.4 अरब क्षार युग्म हैं। एक ही उद्भव स्थल से हफ़्ते लगते, इसलिए हज़ारों स्थल एक साथ काम करते हैं और S अवस्था लगभग 8 घंटे चलती है। {g} kb का जीन लगभग {tt} में एमआरएनए बनता है।",
  "t3.bac":"ई. कोलाई जैसे जीवाणु में एक वृत्ताकार गुणसूत्र और एक उद्भव स्थल होता है। दोनों द्विशाख वृत्त के चारों ओर चलकर दूसरी ओर मिलते हैं। अच्छी परिस्थिति में यह हर 20 मिनट में विभाजित हो सकता है।",
  "t3.insulin":"अग्न्याशय की बीटा कोशिकाओं में इंसुलिन जीन चालू रहता है: आरएनए पॉलीमरेज़ {g} kb के जीन को लगभग {tt} में एमआरएनए में बदलता है, और एमआरएनए राइबोसोम पर इंसुलिन बनवाता है। दूसरी कोशिकाओं में वही जीन बंद रहता है।",
  "t3.anti":"कुछ प्रतिजैविक जीवाणु के आरएनए पॉलीमरेज़ से चिपक जाते हैं, एमआरएनए नहीं बनता और जीवाणु प्रोटीन नहीं बना पाता। मानव आरएनए पॉलीमरेज़ का आकार अलग है, इसलिए वह काम करता रहता है। प्रतिजैविक जीवाणुओं पर काम करते हैं, विषाणुओं पर नहीं; इन्हें केवल डॉक्टर की सलाह से लें।",
  "t4":"पूछिए: उद्भव स्थल दोगुने करने पर समय का क्या होता है? मानव कोशिका को हज़ारों उद्भव स्थल क्यों चाहिए, जबकि जीवाणु को एक ही?",
  "q1":"बोर्ड पर: {L} Mb का जीनोम, {n} उद्भव स्थल, द्विशाख की गति {v} bp/s। प्रतिकृतीयन में कितना समय लगेगा? आरएनए पॉलीमरेज़ (40 क्षार/सेकंड) को {g} kb के जीन के लिए कितना समय लगेगा?",
  "a1":"प्रतिकृतीयन ≈ {t}; एक एमआरएनए ≈ {x}",
  "q2":"एक जीवाणु में {L} Mb का वृत्ताकार गुणसूत्र और एक उद्भव स्थल है। हर द्विशाख {v} bp/s कॉपी करता है। गुणसूत्र कॉपी होने में कितने मिनट लगेंगे?",
  "q3":"आरएनए पॉलीमरेज़ {g} kb के जीन को {s} क्षार प्रति सेकंड की गति से पढ़ता है। एक एमआरएनए बनने में कितना समय लगेगा?",
  "q4":"केवल भारी (¹⁵N) डीएनए वाले जीवाणु सामान्य (¹⁴N) भोजन में रखे जाते हैं और डीएनए {n} बार कॉपी होता है। एक अणु से कितने अणु बनते हैं, और कितने % में एक भारी रज्जुक बचा रहता है?",
  "s4a":"हर बार दोगुना: 2^{n} = {N} अणु",
  "s4b":"अर्धसंरक्षी: 2 पुराने रज्जुक 2 अणुओं में रहते हैं → 2 ÷ {N} = {f} %",
  "a4":"{N} अणु; {f} % संकर",
  "c.ori":"उद्भव स्थल","c.circ":"वृत्ताकार गुणसूत्र","c.fork":"प्रतिकृति द्विशाख","c.copy":"कॉपी हुआ: {p} %","c.gene":"जीन: {g} kb","c.mrna":"एमआरएनए","c.pol":"आरएनए पॉलीमरेज़","c.block":"प्रतिजैविक: रुका",
  "c.tx":"अनुलेखन: जीन → एमआरएनए","c.ttx":"एक एमआरएनए","c.bars":"जीनोम कॉपी होने का समय","c.now":"इन उद्भव स्थलों से","c.one":"केवल एक उद्भव स्थल से","c.rule":"क्षार युग्मन","c.semi":"हर नया डीएनए: 1 पुराना + 1 नया रज्जुक","c.u":"एमआरएनए में U, A से जुड़ता है"
 },
 te:{
   "sw.cell":"ఒక చర్మ కణం విభజనకు సిద్ధమవుతుంది. ముందుగా అది తన డీఎన్ఏ మొత్తాన్ని నకలు చేయాలి: {L} Mb (పది లక్షల క్షార జతలు, డీఎన్ఏ \"అక్షరాలు\").","sw.bac":"ఒక బ్యాక్టీరియం రెండుగా చీలే ముందు తన డీఎన్ఏ ఉంగరాన్ని, {L} Mb (పది లక్షల క్షార జతలు, డీఎన్ఏ \"అక్షరాలు\"), నకలు చేస్తుంది.","sw.insulin":"ఒక క్లోమ కణం తన డీఎన్ఏను, {L} Mb (పది లక్షల క్షార జతలు, డీఎన్ఏ \"అక్షరాలు\"), నకలు చేసి తన ఇన్సులిన్ జన్యువును చదువుతుంది.","sw.anti":"{L} Mb డీఎన్ఏ (పది లక్షల క్షార జతలు, డీఎన్ఏ \"అక్షరాలు\") ఉన్న బ్యాక్టీరియం ఒక యాంటీబయాటిక్‌ను ఎదుర్కొంటుంది.","sw.idea":"<b>ప్రతికృతి</b> లో డీఎన్ఏ జిప్ లాగా విడిపోతుంది, ప్రతి వైపుకు కొత్త జత పోగు వస్తుంది (A తో T, G తో C). నకలు <b>ఆరంభ స్థానాల</b> వద్ద మొదలవుతుంది; ప్రతిదీ దూరంగా జరిగే 2 ఫోర్క్‌లతో ఒక బుడగను తెరుస్తుంది.","sw.forksN":"{n} ఆరంభ స్థానాలు × 2 = <b>{F} ఫోర్క్‌లు</b>. ప్రతి ఫోర్క్ సెకనుకు {v} అక్షరాలు నకలు చేస్తుంది, కాబట్టి కలిపి: {F} × {v} = సెకనుకు {rate}.","sw.forks1":"{n} ఆరంభ స్థానం × 2 = <b>{F} ఫోర్క్‌లు</b>. ప్రతి ఫోర్క్ సెకనుకు {v} అక్షరాలు నకలు చేస్తుంది, కాబట్టి కలిపి: {F} × {v} = సెకనుకు {rate}.","sw.time":"{L} Mb = {bp} అక్షరాలు. అంతా నకలు చేయడానికి {bp} ÷ {rate} ≈ <b>{t}</b>.","sw.block":"జన్యువును వాడడానికి కణం ముందుగా దాన్ని ఎంఆర్ఎన్ఏ లోకి నకలు చేస్తుంది (అనులేఖనం). కానీ యాంటీబయాటిక్ నకలు యంత్రాన్ని (ఆర్ఎన్ఏ పాలిమరేజ్) అడ్డుకుంటుంది: <b>ఎంఆర్ఎన్ఏ లేదు</b>, కాబట్టి ప్రోటీన్లు లేవు. ఏ యాంటీబయాటిక్ వాడాలో వైద్యులే నిర్ణయిస్తారు.","sw.tx":"జన్యువును వాడడానికి కణం దాన్ని సెకనుకు సుమారు 40 అక్షరాల వేగంతో ఎంఆర్ఎన్ఏ లోకి నకలు చేస్తుంది (అనులేఖనం): {g} kb జన్యువుకు {g1000} ÷ 40 ≈ <b>{tt}</b> పడుతుంది.","sw.try":"ప్రయత్నించు: \"ఆరంభ స్థానాలు\" స్లైడర్‌ను లాగు, నకలు సమయం పట్టీ కుంచించుకుపోవడం చూడు.",
  "t5":"డీఎన్‌ఏ జన్యు పదార్థమని ఎలా తెలుసు: గ్రిఫిత్ (1928) వేడితో చంపిన నునుపు (S) న్యుమోనియా బ్యాక్టీరియా బతికి ఉన్న హానిలేని గరుకు (R) బ్యాక్టీరియాను 'రూపాంతరం' చేయగలవని కనుగొన్నాడు; ఏవరీ, మెక్‌లియోడ్, మెక్‌కార్టీ (1944) డీఎన్‌ఏజ్ మాత్రమే (ప్రోటియేజ్, ఆర్‌ఎన్‌ఏజ్ కాదు) దాన్ని ఆపిందని చూపారు; హెర్షే, చేజ్ (1952) ఫేజ్‌లను ³²P (డీఎన్‌ఏ), ³⁵S (ప్రోటీన్)తో గుర్తించారు — ³²P మాత్రమే బ్యాక్టీరియా లోపలికి వెళ్ళింది.",
  "t6":"మెసెల్సన్, స్టాల్ (1958) ప్రతికృతి అర్ధసంరక్షకమని నిరూపించారు: బరువైన ¹⁵N లో పెరిగిన ఇ. కోలైని ¹⁴N కు మార్చి, వాటి డీఎన్‌ఏను సీజియం క్లోరైడ్ సాంద్రతా ప్రవణతలో తిప్పారు. 1 తరం తర్వాత డీఎన్‌ఏ అంతా సంకరం (¹⁵N/¹⁴N); 2 తరాల తర్వాత సగం సంకరం, సగం తేలిక.",
  "t7":"ప్యాకేజింగ్: యూకేరియోట్లలో డీఎన్‌ఏ హిస్టోన్ అష్టకాలపై చుట్టుకుని న్యూక్లియోసోములుగా, ఒక్కొక్కటి సుమారు 200 bp ('దారంలో పూసలు'), తర్వాత క్రొమాటిన్‌గా చుట్టుకుంటుంది — వదులైన క్రియాశీల యూక్రొమాటిన్, దట్టమైన నిష్క్రియ హెటిరోక్రొమాటిన్. {L} మిలియన్ bp జీనోమ్‌కు సుమారు {nu} న్యూక్లియోసోములు కావాలి; బ్యాక్టీరియాలో హిస్టోన్లు ఉండవు, డీఎన్‌ఏ న్యూక్లియాయిడ్‌లో ఉంటుంది.",
  "t8":"ప్రతికృతి ఎంజైములు: హెలికేజ్ మూలస్థానం వద్ద సర్పిలాన్ని విప్పుతుంది; డీఎన్‌ఏ పాలిమరేజ్ 5′ → 3′ దిశలో మాత్రమే డీఆక్సీన్యూక్లియోసైడ్ ట్రైఫాస్ఫేట్లతో (శక్తి కూడా ఇవే ఇస్తాయి) న్యూక్లియోటైడ్లను కలుపుతుంది, కాబట్టి ముందంజ పోగు నిరంతరం, వెనుకంజ పోగు చిన్న ఒకజాకి ఖండాలుగా తయారై డీఎన్‌ఏ లైగేజ్‌తో కలుస్తుంది. ప్రతికృతి S దశలో జరుగుతుంది.",
  "q5":"యూకేరియోటిక్ డీఎన్‌ఏ ఒక భాగంలో {bp} క్షార జతలు ఉన్నాయి. ఒక్కో న్యూక్లియోసోమ్ సుమారు 200 bp ని ప్యాక్ చేస్తే (హిస్టోన్ అష్టకం చుట్టూ డీఎన్‌ఏ, లింకర్), ఎన్ని న్యూక్లియోసోములు ఏర్పడతాయి?",
  "s5a":"ఒక న్యూక్లియోసోమ్ ≈ 200 bp",
  "a5":"సుమారు {n} న్యూక్లియోసోములు",
  "q6":"హెర్షే, చేజ్ {iso} తో ఫేజ్‌లను పెంచి బ్యాక్టీరియాకు సోకనిస్తారు. కలియబెట్టి తిప్పిన తర్వాత రేడియోధార్మికత ఎక్కువగా బ్యాక్టీరియా అవక్షేపంలోనా, ద్రవంలోనా?",
  "s6.P":"³²P డీఎన్‌ఏను గుర్తిస్తుంది (డీఎన్‌ఏలో భాస్వరం ఉంటుంది, ప్రోటీన్లలో దాదాపు ఉండదు).",
  "s6.S":"³⁵S ప్రోటీన్‌ను గుర్తిస్తుంది (ప్రోటీన్లలో గంధకం ఉంటుంది, డీఎన్‌ఏలో ఉండదు).",
  "s6b":"ఫేజ్ డీఎన్‌ఏ మాత్రమే బ్యాక్టీరియాలోకి వెళ్తుంది; ప్రోటీన్ తొడుగులు బయటే ఉండి ద్రవంలోకి వెళ్తాయి. కాబట్టి డీఎన్‌ఏనే జన్యు పదార్థం.",
  "a6.P":"బ్యాక్టీరియా అవక్షేపంలో (డీఎన్‌ఏ లోపలికి వెళ్ళింది)",
  "a6.S":"ద్రవంలో (ప్రోటీన్ తొడుగులు బయటే ఉన్నాయి)",
  "q7":"గ్రిఫిత్ ప్రయోగంలో ఎలుకలకు {inj} ఎక్కిస్తారు. ఎలుకలు బతుకుతాయా, చనిపోతాయా?",
  "inj.s":"బతికున్న S (నునుపు) బ్యాక్టీరియా",
  "inj.r":"బతికున్న R (గరుకు) బ్యాక్టీరియా",
  "inj.h":"వేడితో చంపిన S బ్యాక్టీరియా",
  "inj.m":"వేడితో చంపిన S బ్యాక్టీరియా, బతికున్న R బ్యాక్టీరియా మిశ్రమం",
  "s7.s":"S బ్యాక్టీరియాకు రక్షణ తొడుగు ఉంటుంది, అవి న్యుమోనియా కలిగిస్తాయి.",
  "s7.r":"R బ్యాక్టీరియాకు తొడుగు ఉండదు, అవి హానిలేనివి.",
  "s7.h":"వేడి S బ్యాక్టీరియాను చంపుతుంది, కాబట్టి అవి వ్యాధి కలిగించలేవు.",
  "s7.m":"చనిపోయిన S కణాల నుండి ఏదో పదార్థం (తర్వాత డీఎన్‌ఏ అని తేలింది) R ను S గా రూపాంతరం చేస్తుంది.",
  "s7b":"ఫలితం: {res}",
  "res.die":"ఎలుకలు చనిపోతాయి",
  "res.live":"ఎలుకలు బతుకుతాయి",
  "a7.s":"చనిపోతాయి",
  "a7.r":"బతుకుతాయి",
  "a7.h":"బతుకుతాయి",
  "a7.m":"చనిపోతాయి (రూపాంతరం)",
  "name":"డీఎన్ఏ ప్రతికృతి, అనులేఖనం",
  "fsub":"t = జీనోమ్ ప్రతి తయారయ్యే సమయం, L = జీనోమ్ పరిమాణం (క్షార జతలు), n = ప్రతికృతి ఆరంభ స్థానాలు (ఒక్కొక్కటి 2 చీలికలు తెరుస్తుంది), v = చీలిక వేగం (bp/s)",
  "idea":"కణం విభజన చెందే ముందు తన డీఎన్ఏ మొత్తాన్ని ప్రతి చేస్తుంది. ఆరంభ స్థానాల వద్ద ద్వికుండలి విడిపోతుంది, ప్రతి ప్రతికృతి చీలిక వద్ద డీఎన్ఏ పాలిమరేజ్ క్షార జతల నియమంతో (A–T, G–C) కొత్త పోగును నిర్మిస్తుంది: ప్రతి కొత్త డీఎన్ఏలో ఒక పాత పోగు ఉంటుంది (అర్ధ సంరక్షక). అనులేఖనంలో ఆర్ఎన్ఏ పాలిమరేజ్ ఒక జన్యువును ఎంఆర్ఎన్ఏగా ప్రతి చేస్తుంది.",
  "p.L":"జీనోమ్ పరిమాణం L","p.n":"ఆరంభ స్థానాలు n","p.v":"చీలిక వేగం v","p.g":"జన్యువు పొడవు g",
  "ex.cell":"🧫 చర్మ కణం డీఎన్ఏ ప్రతి చేస్తుంది","ex.bac":"🦠 బ్యాక్టీరియా రెట్టింపు","ex.insulin":"💉 ఇన్సులిన్ జన్యువు పనిలో","ex.anti":"💊 యాంటీబయాటిక్ అనులేఖనాన్ని ఆపుతుంది",
  "u.s":"సెకన్లు","u.min":"నిమిషాలు","u.h":"గంటలు",
  "v.F":"ప్రతికృతి చీలికలు 2n","v.t":"జీనోమ్ ప్రతి సమయం t","v.tt":"ఒక ఎంఆర్ఎన్ఏ తయారీ సమయం","v.blocked":"ఆగిపోయింది: ఎంఆర్ఎన్ఏ లేదు",
  "t1":"{n} ఆరంభ స్థానాలు {F} చీలికలను తెరుస్తాయి, ఒక్కొక్కటి సెకనుకు {v} క్షార జతలను ప్రతి చేస్తుంది, కాబట్టి {L} Mb జీనోమ్ దాదాపు {t}లో ప్రతి అవుతుంది.",
  "t2":"ఇంత కచ్చితంగా ఎందుకు: రెండు పోగులు విడిపోయి ఒక్కొక్కటి మూసగా పనిచేస్తుంది. A ఎప్పుడూ T తో, G ఎప్పుడూ C తో జతకడుతుంది, కాబట్టి ప్రతి కొత్త డీఎన్ఏలో ఒక పాత పోగు, ఒక కొత్త పోగు ఉంటాయి. పాలిమరేజ్‌లు తప్పులను సరిచేస్తాయి: వంద కోట్ల క్షారాలకు దాదాపు ఒక తప్పు.",
  "t3.cell":"మానవ కణంలో 46 క్రోమోజోముల్లో దాదాపు 640 కోట్ల క్షార జతలు ఉంటాయి. ఒకే ఆరంభ స్థానంతో వారాలు పడుతుంది, అందుకే వేలాది స్థానాలు ఒకేసారి పనిచేస్తాయి, S దశ దాదాపు 8 గంటలు ఉంటుంది. {g} kb జన్యువు దాదాపు {tt}లో ఎంఆర్ఎన్ఏ అవుతుంది.",
  "t3.bac":"ఈ. కోలై వంటి బ్యాక్టీరియాలో ఒక వృత్తాకార క్రోమోజోమ్, ఒకే ఆరంభ స్థానం ఉంటాయి. రెండు చీలికలు వృత్తం చుట్టూ వెళ్ళి అవతలి వైపు కలుస్తాయి. అనుకూల పరిస్థితుల్లో ఇది ప్రతి 20 నిమిషాలకు విభజన చెందగలదు.",
  "t3.insulin":"క్లోమంలోని బీటా కణాల్లో ఇన్సులిన్ జన్యువు పనిచేస్తుంది: ఆర్ఎన్ఏ పాలిమరేజ్ {g} kb జన్యువును దాదాపు {tt}లో ఎంఆర్ఎన్ఏగా మారుస్తుంది, ఆ ఎంఆర్ఎన్ఏ రైబోజోముల వద్ద ఇన్సులిన్ తయారీకి సహాయపడుతుంది. ఇతర కణాల్లో అదే జన్యువు ఆపి ఉంటుంది.",
  "t3.anti":"కొన్ని యాంటీబయాటిక్‌లు బ్యాక్టీరియా ఆర్ఎన్ఏ పాలిమరేజ్‌కు అంటుకుంటాయి, ఎంఆర్ఎన్ఏ తయారుకాదు, బ్యాక్టీరియా ప్రోటీన్లు తయారు చేయలేదు. మానవ ఆర్ఎన్ఏ పాలిమరేజ్ ఆకారం వేరు, అది పనిచేస్తూనే ఉంటుంది. యాంటీబయాటిక్‌లు బ్యాక్టీరియాపై పనిచేస్తాయి, వైరస్‌లపై కాదు; వైద్యుడు సూచించినప్పుడే వాడాలి.",
  "t4":"అడగండి: ఆరంభ స్థానాలను రెట్టింపు చేస్తే సమయం ఏమవుతుంది? బ్యాక్టీరియాకు ఒకటే చాలినప్పుడు మానవ కణానికి వేలాది ఆరంభ స్థానాలు ఎందుకు కావాలి?",
  "q1":"బోర్డుపై: {L} Mb జీనోమ్, {n} ఆరంభ స్థానాలు, చీలిక వేగం {v} bp/s. ప్రతికృతికి ఎంత సమయం పడుతుంది? {g} kb జన్యువుకు ఆర్ఎన్ఏ పాలిమరేజ్ (సెకనుకు 40 క్షారాలు) ఎంత సమయం తీసుకుంటుంది?",
  "a1":"ప్రతికృతి ≈ {t}; ఒక ఎంఆర్ఎన్ఏ ≈ {x}",
  "q2":"ఒక బ్యాక్టీరియాలో {L} Mb వృత్తాకార క్రోమోజోమ్, ఒకే ఆరంభ స్థానం ఉన్నాయి. ప్రతి చీలిక {v} bp/s ప్రతి చేస్తుంది. క్రోమోజోమ్ ప్రతికి ఎన్ని నిమిషాలు పడుతుంది?",
  "q3":"ఆర్ఎన్ఏ పాలిమరేజ్ {g} kb జన్యువును సెకనుకు {s} క్షారాల వేగంతో చదువుతుంది. ఒక ఎంఆర్ఎన్ఏ తయారీకి ఎంత సమయం?",
  "q4":"బరువైన (¹⁵N) డీఎన్ఏ మాత్రమే ఉన్న బ్యాక్టీరియాను సాధారణ (¹⁴N) ఆహారంలోకి మార్చారు, డీఎన్ఏ {n} సార్లు ప్రతి అయింది. ఒక అణువు నుండి ఎన్ని అణువులు వస్తాయి, ఎంత % లో ఒక బరువైన పోగు ఉంటుంది?",
  "s4a":"ప్రతిసారి రెట్టింపు: 2^{n} = {N} అణువులు",
  "s4b":"అర్ధ సంరక్షక: 2 పాత పోగులు 2 అణువుల్లో ఉంటాయి → 2 ÷ {N} = {f} %",
  "a4":"{N} అణువులు; {f} % సంకర",
  "c.ori":"ఆరంభ స్థానం","c.circ":"వృత్తాకార క్రోమోజోమ్","c.fork":"ప్రతికృతి చీలిక","c.copy":"ప్రతి అయింది: {p} %","c.gene":"జన్యువు: {g} kb","c.mrna":"ఎంఆర్ఎన్ఏ","c.pol":"ఆర్ఎన్ఏ పాలిమరేజ్","c.block":"యాంటీబయాటిక్: ఆగింది",
  "c.tx":"అనులేఖనం: జన్యువు → ఎంఆర్ఎన్ఏ","c.ttx":"ఒక ఎంఆర్ఎన్ఏ","c.bars":"జీనోమ్ ప్రతి సమయం","c.now":"ఈ ఆరంభ స్థానాలతో","c.one":"ఒకే ఆరంభ స్థానంతో","c.rule":"క్షార జతలు","c.semi":"కొత్త డీఎన్ఏ: 1 పాత + 1 కొత్త పోగు","c.u":"ఎంఆర్ఎన్ఏలో U, A తో జతకడుతుంది"
 },
 ta:{
   "sw.cell":"ஒரு தோல் செல் பிரியத் தயாராகிறது. முதலில் அது தன் டிஎன்ஏ முழுவதையும் நகலெடுக்க வேண்டும்: {L} Mb (பத்து லட்சம் கார இணைகள், டிஎன்ஏவின் \"எழுத்துகள்\").","sw.bac":"ஒரு பாக்டீரியம் இரண்டாகப் பிரியும் முன் தன் டிஎன்ஏ வளையத்தை, {L} Mb (பத்து லட்சம் கார இணைகள், டிஎன்ஏவின் \"எழுத்துகள்\"), நகலெடுக்கிறது.","sw.insulin":"ஒரு கணையச் செல் தன் டிஎன்ஏவை, {L} Mb (பத்து லட்சம் கார இணைகள், டிஎன்ஏவின் \"எழுத்துகள்\"), நகலெடுத்துத் தன் இன்சுலின் மரபணுவைப் படிக்கிறது.","sw.anti":"{L} Mb டிஎன்ஏ (பத்து லட்சம் கார இணைகள், டிஎன்ஏவின் \"எழுத்துகள்\") கொண்ட ஒரு பாக்டீரியம் ஓர் எதிர்உயிரியைச் சந்திக்கிறது.","sw.idea":"<b>இரட்டிப்பாதலில்</b> டிஎன்ஏ ஜிப் போலத் திறக்கிறது, ஒவ்வொரு பக்கத்துக்கும் ஒரு புதிய இணை இழை கிடைக்கிறது (A உடன் T, G உடன் C). நகலெடுப்பு <b>தொடக்கப் புள்ளிகளில்</b> தொடங்குகிறது; ஒவ்வொன்றும் விலகிச் செல்லும் 2 கவைகளுடன் ஒரு குமிழியைத் திறக்கிறது.","sw.forksN":"{n} தொடக்கப் புள்ளிகள் × 2 = <b>{F} கவைகள்</b>. ஒவ்வொரு கவையும் வினாடிக்கு {v} எழுத்துகளை நகலெடுக்கிறது, எனவே சேர்ந்து: {F} × {v} = வினாடிக்கு {rate}.","sw.forks1":"{n} தொடக்கப் புள்ளி × 2 = <b>{F} கவைகள்</b>. ஒவ்வொரு கவையும் வினாடிக்கு {v} எழுத்துகளை நகலெடுக்கிறது, எனவே சேர்ந்து: {F} × {v} = வினாடிக்கு {rate}.","sw.time":"{L} Mb = {bp} எழுத்துகள். எல்லாவற்றையும் நகலெடுக்க {bp} ÷ {rate} ≈ <b>{t}</b>.","sw.block":"ஒரு மரபணுவைப் பயன்படுத்த, செல் முதலில் அதை எம்ஆர்என்ஏ ஆக நகலெடுக்கிறது (படியெடுத்தல்). ஆனால் எதிர்உயிரி நகலெடுக்கும் இயந்திரத்தை (ஆர்என்ஏ பாலிமரேஸ்) அடைத்துவிடுகிறது: <b>எம்ஆர்என்ஏ இல்லை</b>, எனவே புரதங்கள் இல்லை. எந்த எதிர்உயிரியைப் பயன்படுத்துவது என்பதை மருத்துவர்களே முடிவு செய்கின்றனர்.","sw.tx":"ஒரு மரபணுவைப் பயன்படுத்த, செல் அதை வினாடிக்குச் சுமார் 40 எழுத்துகள் வேகத்தில் எம்ஆர்என்ஏ ஆக நகலெடுக்கிறது (படியெடுத்தல்): {g} kb மரபணுவுக்கு {g1000} ÷ 40 ≈ <b>{tt}</b> ஆகிறது.","sw.try":"செய்து பார்: \"தொடக்கப் புள்ளிகள்\" நகர்த்தியை இழுத்து, நகல் நேரப் பட்டை சுருங்குவதைப் பார்.",
  "t5":"டிஎன்ஏ மரபுப் பொருள் என்று எப்படித் தெரியும்: கிரிஃபித் (1928) வெப்பத்தால் கொல்லப்பட்ட வழுவழுப்பான (S) நிமோனியா பாக்டீரியா உயிருள்ள தீங்கற்ற சொரசொரப்பான (R) பாக்டீரியாவை 'உருமாற்ற' முடியும் எனக் கண்டார்; ஏவரி, மேக்லியாட், மெக்கார்ட்டி (1944) டிஎன்ஏஸ் மட்டுமே (புரோட்டியேஸ், ஆர்என்ஏஸ் அல்ல) அதைத் தடுத்தது எனக் காட்டினர்; ஹெர்ஷே, சேஸ் (1952) ஃபேஜ்களை ³²P (டிஎன்ஏ), ³⁵S (புரதம்) கொண்டு குறியிட்டனர் — ³²P மட்டுமே பாக்டீரியாவுக்குள் சென்றது.",
  "t6":"மெசல்சன், ஸ்டால் (1958) இரட்டிப்பு அரைப்பாதுகாப்பு முறை என்று நிரூபித்தனர்: கனமான ¹⁵N இல் வளர்ந்த ஈ. கோலையை ¹⁴N க்கு மாற்றி, அவற்றின் டிஎன்ஏவை சீசியம் குளோரைடு அடர்த்திச் சரிவில் சுழற்றினர். 1 தலைமுறைக்குப் பின் எல்லா டிஎன்ஏவும் கலப்பு (¹⁵N/¹⁴N); 2 தலைமுறைகளுக்குப் பின் பாதி கலப்பு, பாதி லேசானது.",
  "t7":"பொதிதல்: யூகேரியோட்டுகளில் டிஎன்ஏ ஹிஸ்டோன் எண்மங்களைச் சுற்றி நியூக்ளியோசோம்களாக, ஒவ்வொன்றும் சுமார் 200 bp ('நூலில் மணிகள்'), பின் குரோமாட்டினாகச் சுருள்கிறது — தளர்வான செயல்படும் யூகுரோமாட்டின், அடர்த்தியான செயலற்ற ஹெட்டிரோகுரோமாட்டின். {L} மில்லியன் bp மரபணுத்தொகைக்குச் சுமார் {nu} நியூக்ளியோசோம்கள் தேவை; பாக்டீரியாவில் ஹிஸ்டோன்கள் இல்லை, டிஎன்ஏ நியூக்ளியாய்டில் இருக்கும்.",
  "t8":"இரட்டிப்பு நொதிகள்: ஹெலிகேஸ் தொடக்க இடத்தில் சுருளைப் பிரிக்கிறது; டிஎன்ஏ பாலிமரேஸ் 5′ → 3′ திசையில் மட்டும் டிஆக்ஸிநியூக்ளியோசைடு டிரைஃபாஸ்பேட்டுகளால் (ஆற்றலையும் அவையே தருகின்றன) நியூக்ளியோடைடுகளைச் சேர்க்கிறது, எனவே முன்னோடி இழை தொடர்ச்சியாகவும் பின்தங்கிய இழை சிறிய ஒகசாகி துண்டுகளாகவும் உருவாகி டிஎன்ஏ லைகேஸால் இணைக்கப்படுகின்றன. இரட்டிப்பு S நிலையில் நடக்கிறது.",
  "q5":"யூகேரியோட் டிஎன்ஏவின் ஒரு பகுதியில் {bp} கார இணைகள் உள்ளன. ஒவ்வொரு நியூக்ளியோசோமும் சுமார் 200 bp பொதிந்தால் (ஹிஸ்டோன் எண்மத்தைச் சுற்றிய டிஎன்ஏ, இணைப்பி), எத்தனை நியூக்ளியோசோம்கள் உருவாகும்?",
  "s5a":"ஒரு நியூக்ளியோசோம் ≈ 200 bp",
  "a5":"சுமார் {n} நியூக்ளியோசோம்கள்",
  "q6":"ஹெர்ஷே, சேஸ் {iso} உடன் ஃபேஜ்களை வளர்த்து பாக்டீரியாவைத் தொற்றச் செய்கிறார்கள். கலக்கிச் சுழற்றிய பின் கதிரியக்கம் பெரும்பாலும் பாக்டீரியா படிவிலா, திரவத்திலா?",
  "s6.P":"³²P டிஎன்ஏவைக் குறிக்கிறது (டிஎன்ஏவில் பாஸ்பரஸ் உண்டு, புரதங்களில் ஏறக்குறைய இல்லை).",
  "s6.S":"³⁵S புரதத்தைக் குறிக்கிறது (புரதங்களில் கந்தகம் உண்டு, டிஎன்ஏவில் இல்லை).",
  "s6b":"ஃபேஜின் டிஎன்ஏ மட்டுமே பாக்டீரியாவுக்குள் செல்கிறது; புரத உறைகள் வெளியே இருந்து திரவத்துக்குச் செல்கின்றன. எனவே டிஎன்ஏவே மரபுப் பொருள்.",
  "a6.P":"பாக்டீரியா படிவில் (டிஎன்ஏ உள்ளே சென்றது)",
  "a6.S":"திரவத்தில் (புரத உறைகள் வெளியே இருந்தன)",
  "q7":"கிரிஃபித் சோதனையில் எலிகளுக்கு {inj} செலுத்தப்படுகிறது. எலிகள் உயிர் வாழுமா, இறக்குமா?",
  "inj.s":"உயிருள்ள S (வழுவழுப்பான) பாக்டீரியா",
  "inj.r":"உயிருள்ள R (சொரசொரப்பான) பாக்டீரியா",
  "inj.h":"வெப்பத்தால் கொல்லப்பட்ட S பாக்டீரியா",
  "inj.m":"வெப்பத்தால் கொல்லப்பட்ட S பாக்டீரியாவும் உயிருள்ள R பாக்டீரியாவும் கலந்த கலவை",
  "s7.s":"S பாக்டீரியாவுக்குப் பாதுகாப்பு உறை உண்டு, அவை நிமோனியாவை ஏற்படுத்துகின்றன.",
  "s7.r":"R பாக்டீரியாவுக்கு உறை இல்லை, அவை தீங்கற்றவை.",
  "s7.h":"வெப்பம் S பாக்டீரியாவைக் கொல்கிறது, எனவே அவை நோய் உண்டாக்க முடியாது.",
  "s7.m":"இறந்த S செல்களிலிருந்து ஏதோ ஒன்று (பின்னர் டிஎன்ஏ எனத் தெரிந்தது) R ஐ S ஆக உருமாற்றுகிறது.",
  "s7b":"முடிவு: {res}",
  "res.die":"எலிகள் இறக்கின்றன",
  "res.live":"எலிகள் உயிர் வாழ்கின்றன",
  "a7.s":"இறக்கின்றன",
  "a7.r":"உயிர் வாழ்கின்றன",
  "a7.h":"உயிர் வாழ்கின்றன",
  "a7.m":"இறக்கின்றன (உருமாற்றம்)",
  "name":"டிஎன்ஏ இரட்டிப்பாதல், படியெடுத்தல்",
  "fsub":"t = மரபணுத் தொகுதியை நகலெடுக்கும் நேரம், L = மரபணுத் தொகுதியின் அளவு (கார இணைகள்), n = இரட்டிப்புத் தொடக்கப் புள்ளிகள் (ஒவ்வொன்றும் 2 கவைகளைத் திறக்கும்), v = கவையின் வேகம் (bp/s)",
  "idea":"செல் பிரியும் முன் தன் டிஎன்ஏ முழுவதையும் நகலெடுக்கிறது. தொடக்கப் புள்ளிகளில் இரட்டைச் சுருள் பிரிகிறது; ஒவ்வொரு இரட்டிப்புக் கவையிலும் டிஎன்ஏ பாலிமரேஸ் கார இணைவு (A–T, G–C) மூலம் புதிய இழையை உருவாக்குகிறது: ஒவ்வொரு புதிய டிஎன்ஏவிலும் ஒரு பழைய இழை இருக்கும் (பாதி பாதுகாக்கும் முறை). படியெடுத்தலில் ஆர்என்ஏ பாலிமரேஸ் ஒரு மரபணுவை எம்ஆர்என்ஏவாக நகலெடுக்கிறது.",
  "p.L":"மரபணுத் தொகுதி அளவு L","p.n":"தொடக்கப் புள்ளிகள் n","p.v":"கவையின் வேகம் v","p.g":"மரபணுவின் நீளம் g",
  "ex.cell":"🧫 தோல் செல் டிஎன்ஏவை நகலெடுக்கிறது","ex.bac":"🦠 பாக்டீரியா இரட்டிப்பாதல்","ex.insulin":"💉 இன்சுலின் மரபணு இயக்கத்தில்","ex.anti":"💊 நுண்ணுயிர் எதிர்ப்பி படியெடுத்தலைத் தடுக்கிறது",
  "u.s":"வினாடி","u.min":"நிமிடம்","u.h":"மணி",
  "v.F":"இரட்டிப்புக் கவைகள் 2n","v.t":"நகலெடுக்கும் நேரம் t","v.tt":"ஒரு எம்ஆர்என்ஏ உருவாகும் நேரம்","v.blocked":"தடுக்கப்பட்டது: எம்ஆர்என்ஏ இல்லை",
  "t1":"{n} தொடக்கப் புள்ளிகள் {F} கவைகளைத் திறக்கின்றன, ஒவ்வொன்றும் வினாடிக்கு {v} கார இணைகளை நகலெடுக்கிறது, எனவே {L} Mb மரபணுத் தொகுதி சுமார் {t} இல் நகலாகிறது.",
  "t2":"ஏன் இவ்வளவு துல்லியம்: இரு இழைகளும் பிரிந்து ஒவ்வொன்றும் வார்ப்புருவாகிறது. A எப்போதும் T உடனும் G எப்போதும் C உடனும் இணைகிறது, எனவே ஒவ்வொரு புதிய டிஎன்ஏவிலும் ஒரு பழைய இழையும் ஒரு புதிய இழையும் இருக்கும். பாலிமரேஸ்கள் பிழைகளைத் திருத்துகின்றன: நூறு கோடி காரங்களுக்கு சுமார் ஒரு பிழை.",
  "t3.cell":"மனித செல்லில் 46 குரோமோசோம்களில் சுமார் 640 கோடி கார இணைகள் உள்ளன. ஒரே தொடக்கப் புள்ளியில் வாரங்கள் ஆகும், எனவே ஆயிரக்கணக்கான புள்ளிகள் ஒன்றாகச் செயல்படுகின்றன, S நிலை சுமார் 8 மணி நேரம் நீடிக்கிறது. {g} kb மரபணு சுமார் {tt} இல் எம்ஆர்என்ஏ ஆகிறது.",
  "t3.bac":"ஈ. கோலை போன்ற பாக்டீரியாவில் ஒரு வட்ட வடிவ குரோமோசோமும் ஒரே தொடக்கப் புள்ளியும் உள்ளன. இரு கவைகளும் வட்டத்தைச் சுற்றிச் சென்று மறுபக்கம் சந்திக்கின்றன. நல்ல சூழலில் இது 20 நிமிடத்திற்கு ஒருமுறை பிரியும்.",
  "t3.insulin":"கணையத்தின் பீட்டா செல்களில் இன்சுலின் மரபணு இயங்குகிறது: ஆர்என்ஏ பாலிமரேஸ் {g} kb மரபணுவை சுமார் {tt} இல் எம்ஆர்என்ஏவாக மாற்றுகிறது, அது ரைபோசோம்களில் இன்சுலின் உருவாக உதவுகிறது. மற்ற செல்களில் அதே மரபணு அணைந்திருக்கும்.",
  "t3.anti":"சில நுண்ணுயிர் எதிர்ப்பிகள் பாக்டீரியாவின் ஆர்என்ஏ பாலிமரேஸில் ஒட்டிக்கொள்கின்றன; எம்ஆர்என்ஏ உருவாகாது, பாக்டீரியா புரதம் தயாரிக்க முடியாது. மனித ஆர்என்ஏ பாலிமரேஸின் வடிவம் வேறு, அது தொடர்ந்து வேலை செய்கிறது. இவை பாக்டீரியாவுக்கு எதிராகவே செயல்படும், வைரஸுக்கு அல்ல; மருத்துவர் பரிந்துரைத்தால் மட்டுமே பயன்படுத்தவும்.",
  "t4":"கேளுங்கள்: தொடக்கப் புள்ளிகளை இரட்டிப்பாக்கினால் நேரம் என்னவாகும்? பாக்டீரியாவுக்கு ஒன்று போதும் என்றால் மனித செல்லுக்கு ஏன் ஆயிரக்கணக்கில் வேண்டும்?",
  "q1":"பலகையில்: {L} Mb மரபணுத் தொகுதி, {n} தொடக்கப் புள்ளிகள், கவை வேகம் {v} bp/s. இரட்டிப்பாக எவ்வளவு நேரம் ஆகும்? {g} kb மரபணுவுக்கு ஆர்என்ஏ பாலிமரேஸ் (வினாடிக்கு 40 காரங்கள்) எவ்வளவு நேரம் எடுக்கும்?",
  "a1":"இரட்டிப்பு ≈ {t}; ஒரு எம்ஆர்என்ஏ ≈ {x}",
  "q2":"ஒரு பாக்டீரியாவில் {L} Mb வட்ட வடிவ குரோமோசோமும் ஒரே தொடக்கப் புள்ளியும் உள்ளன. ஒவ்வொரு கவையும் {v} bp/s நகலெடுக்கிறது. குரோமோசோமை நகலெடுக்க எத்தனை நிமிடங்கள் ஆகும்?",
  "q3":"ஆர்என்ஏ பாலிமரேஸ் {g} kb மரபணுவை வினாடிக்கு {s} காரங்கள் வேகத்தில் படிக்கிறது. ஒரு எம்ஆர்என்ஏ உருவாக எவ்வளவு நேரம்?",
  "q4":"கனமான (¹⁵N) டிஎன்ஏ மட்டும் கொண்ட பாக்டீரியாக்கள் சாதாரண (¹⁴N) உணவுக்கு மாற்றப்பட்டு, டிஎன்ஏ {n} முறை நகலெடுக்கப்படுகிறது. ஒரு மூலக்கூறிலிருந்து எத்தனை மூலக்கூறுகள், எத்தனை % இல் ஒரு கனமான இழை இருக்கும்?",
  "s4a":"ஒவ்வொரு முறையும் இரட்டிப்பு: 2^{n} = {N} மூலக்கூறுகள்",
  "s4b":"பாதி பாதுகாக்கும் முறை: 2 பழைய இழைகள் 2 மூலக்கூறுகளில் → 2 ÷ {N} = {f} %",
  "a4":"{N} மூலக்கூறுகள்; {f} % கலப்பு",
  "c.ori":"தொடக்கப் புள்ளி","c.circ":"வட்ட குரோமோசோம்","c.fork":"இரட்டிப்புக் கவை","c.copy":"நகலானது: {p} %","c.gene":"மரபணு: {g} kb","c.mrna":"எம்ஆர்என்ஏ","c.pol":"ஆர்என்ஏ பாலிமரேஸ்","c.block":"எதிர்ப்பி: தடுப்பு",
  "c.tx":"படியெடுத்தல்: மரபணு → எம்ஆர்என்ஏ","c.ttx":"ஒரு எம்ஆர்என்ஏ","c.bars":"நகலெடுக்கும் நேரம்","c.now":"இந்தப் புள்ளிகளுடன்","c.one":"ஒரே புள்ளியுடன்","c.rule":"கார இணைவு","c.semi":"புதிய டிஎன்ஏ: 1 பழைய + 1 புதிய இழை","c.u":"எம்ஆர்என்ஏவில் U, A உடன் இணையும்"
 },
 kn:{
   "sw.cell":"ಒಂದು ಚರ್ಮದ ಕೋಶ ವಿಭಜನೆಗೆ ಸಿದ್ಧವಾಗುತ್ತದೆ. ಮೊದಲು ಅದು ತನ್ನ ಎಲ್ಲ ಡಿಎನ್ಎ ಪ್ರತಿ ಮಾಡಬೇಕು: {L} Mb (ಹತ್ತು ಲಕ್ಷ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು, ಡಿಎನ್ಎಯ \"ಅಕ್ಷರಗಳು\").","sw.bac":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಂ ಎರಡಾಗಿ ಒಡೆಯುವ ಮೊದಲು ತನ್ನ ಡಿಎನ್ಎ ಉಂಗುರವನ್ನು, {L} Mb (ಹತ್ತು ಲಕ್ಷ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು, ಡಿಎನ್ಎಯ \"ಅಕ್ಷರಗಳು\"), ಪ್ರತಿ ಮಾಡುತ್ತದೆ.","sw.insulin":"ಒಂದು ಮೇದೋಜೀರಕ ಕೋಶ ತನ್ನ ಡಿಎನ್ಎಯನ್ನು, {L} Mb (ಹತ್ತು ಲಕ್ಷ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು, ಡಿಎನ್ಎಯ \"ಅಕ್ಷರಗಳು\"), ಪ್ರತಿ ಮಾಡಿ ತನ್ನ ಇನ್ಸುಲಿನ್ ಜೀನ್ ಓದುತ್ತದೆ.","sw.anti":"{L} Mb ಡಿಎನ್ಎ (ಹತ್ತು ಲಕ್ಷ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು, ಡಿಎನ್ಎಯ \"ಅಕ್ಷರಗಳು\") ಇರುವ ಬ್ಯಾಕ್ಟೀರಿಯಂ ಒಂದು ಪ್ರತಿಜೀವಕವನ್ನು ಎದುರಿಸುತ್ತದೆ.","sw.idea":"<b>ಪ್ರತಿಕೃತಿ</b> ಯಲ್ಲಿ ಡಿಎನ್ಎ ಜಿಪ್‌ನಂತೆ ತೆರೆಯುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಬದಿಗೆ ಹೊಸ ಜೊತೆ ಎಳೆ ಸಿಗುತ್ತದೆ (A ಜೊತೆ T, G ಜೊತೆ C). ಪ್ರತಿ ಮಾಡುವಿಕೆ <b>ಆರಂಭ ಬಿಂದುಗಳಲ್ಲಿ</b> ಶುರುವಾಗುತ್ತದೆ; ಪ್ರತಿಯೊಂದೂ ದೂರ ಸರಿಯುವ 2 ಕವಲುಗಳಿರುವ ಗುಳ್ಳೆಯನ್ನು ತೆರೆಯುತ್ತದೆ.","sw.forksN":"{n} ಆರಂಭ ಬಿಂದುಗಳು × 2 = <b>{F} ಕವಲುಗಳು</b>. ಪ್ರತಿ ಕವಲು ಸೆಕೆಂಡಿಗೆ {v} ಅಕ್ಷರಗಳನ್ನು ಪ್ರತಿ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಟ್ಟಾಗಿ: {F} × {v} = ಸೆಕೆಂಡಿಗೆ {rate}.","sw.forks1":"{n} ಆರಂಭ ಬಿಂದು × 2 = <b>{F} ಕವಲುಗಳು</b>. ಪ್ರತಿ ಕವಲು ಸೆಕೆಂಡಿಗೆ {v} ಅಕ್ಷರಗಳನ್ನು ಪ್ರತಿ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಟ್ಟಾಗಿ: {F} × {v} = ಸೆಕೆಂಡಿಗೆ {rate}.","sw.time":"{L} Mb = {bp} ಅಕ್ಷರಗಳು. ಎಲ್ಲವನ್ನೂ ಪ್ರತಿ ಮಾಡಲು {bp} ÷ {rate} ≈ <b>{t}</b>.","sw.block":"ಜೀನ್ ಬಳಸಲು ಕೋಶ ಮೊದಲು ಅದನ್ನು ಎಂಆರ್ಎನ್ಎ ಆಗಿ ಪ್ರತಿ ಮಾಡುತ್ತದೆ (ಪ್ರತಿಲೇಖನ). ಆದರೆ ಪ್ರತಿಜೀವಕ ಪ್ರತಿ ಮಾಡುವ ಯಂತ್ರವನ್ನು (ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್) ಸಿಕ್ಕಿಸುತ್ತದೆ: <b>ಎಂಆರ್ಎನ್ಎ ಇಲ್ಲ</b>, ಆದ್ದರಿಂದ ಪ್ರೋಟೀನುಗಳಿಲ್ಲ. ಯಾವ ಪ್ರತಿಜೀವಕ ಬಳಸಬೇಕು ಎಂದು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.","sw.tx":"ಜೀನ್ ಬಳಸಲು ಕೋಶ ಅದನ್ನು ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 40 ಅಕ್ಷರಗಳ ವೇಗದಲ್ಲಿ ಎಂಆರ್ಎನ್ಎ ಆಗಿ ಪ್ರತಿ ಮಾಡುತ್ತದೆ (ಪ್ರತಿಲೇಖನ): {g} kb ಜೀನ್‌ಗೆ {g1000} ÷ 40 ≈ <b>{tt}</b> ಬೇಕು.","sw.try":"ಮಾಡಿ ನೋಡು: \"ಆರಂಭ ಬಿಂದುಗಳು\" ಸ್ಲೈಡರ್ ಎಳೆ, ಪ್ರತಿ-ಸಮಯದ ಪಟ್ಟಿ ಕುಗ್ಗುವುದನ್ನು ನೋಡು.",
  "t5":"ಡಿಎನ್‌ಎ ಆನುವಂಶಿಕ ವಸ್ತು ಎಂದು ಹೇಗೆ ಗೊತ್ತು: ಗ್ರಿಫಿತ್ (1928) ಶಾಖದಿಂದ ಕೊಂದ ನಯವಾದ (S) ನ್ಯುಮೋನಿಯಾ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಜೀವಂತ ನಿರುಪದ್ರವಿ ಒರಟು (R) ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು 'ರೂಪಾಂತರಿಸಬಲ್ಲವು' ಎಂದು ಕಂಡ; ಏವರಿ, ಮ್ಯಾಕ್‌ಲಿಯೋಡ್, ಮ್ಯಾಕ್‌ಕಾರ್ಟಿ (1944) ಡಿಎನ್‌ಏಸ್ ಮಾತ್ರ (ಪ್ರೋಟಿಯೇಸ್, ಆರ್‌ಎನ್‌ಏಸ್ ಅಲ್ಲ) ಅದನ್ನು ತಡೆಯಿತು ಎಂದು ತೋರಿಸಿದರು; ಹರ್ಷೆ ಮತ್ತು ಚೇಸ್ (1952) ಫೇಜ್‌ಗಳನ್ನು ³²P (ಡಿಎನ್‌ಎ), ³⁵S (ಪ್ರೋಟೀನ್) ನಿಂದ ಗುರುತಿಸಿದರು — ³²P ಮಾತ್ರ ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಒಳಗೆ ಹೋಯಿತು.",
  "t6":"ಮೆಸೆಲ್ಸನ್ ಮತ್ತು ಸ್ಟಾಲ್ (1958) ಪ್ರತಿಕೃತಿ ಅರೆಸಂರಕ್ಷಕ ಎಂದು ಸಾಬೀತುಪಡಿಸಿದರು: ಭಾರದ ¹⁵N ನಲ್ಲಿ ಬೆಳೆದ ಇ. ಕೋಲೈಯನ್ನು ¹⁴N ಗೆ ಬದಲಿಸಿ, ಅವುಗಳ ಡಿಎನ್‌ಎಯನ್ನು ಸೀಸಿಯಂ ಕ್ಲೋರೈಡ್ ಸಾಂದ್ರತಾ ಇಳಿಜಾರಿನಲ್ಲಿ ತಿರುಗಿಸಿದರು. 1 ಪೀಳಿಗೆಯ ನಂತರ ಎಲ್ಲಾ ಡಿಎನ್‌ಎ ಸಂಕರ (¹⁵N/¹⁴N); 2 ಪೀಳಿಗೆಗಳ ನಂತರ ಅರ್ಧ ಸಂಕರ, ಅರ್ಧ ಹಗುರ.",
  "t7":"ಪ್ಯಾಕೇಜಿಂಗ್: ಯೂಕ್ಯಾರಿಯೋಟ್‌ಗಳಲ್ಲಿ ಡಿಎನ್‌ಎ ಹಿಸ್ಟೋನ್ ಅಷ್ಟಕಗಳ ಸುತ್ತ ಸುತ್ತಿ ನ್ಯೂಕ್ಲಿಯೋಸೋಮ್‌ಗಳಾಗಿ, ಪ್ರತಿಯೊಂದೂ ಸುಮಾರು 200 bp ('ದಾರದಲ್ಲಿ ಮಣಿಗಳು'), ನಂತರ ಕ್ರೊಮ್ಯಾಟಿನ್ ಆಗಿ ಸುರುಳಿಯಾಗುತ್ತದೆ — ಸಡಿಲ ಸಕ್ರಿಯ ಯೂಕ್ರೊಮ್ಯಾಟಿನ್, ದಟ್ಟ ನಿಷ್ಕ್ರಿಯ ಹೆಟೆರೋಕ್ರೊಮ್ಯಾಟಿನ್. {L} ಮಿಲಿಯನ್ bp ಜೀನೋಮ್‌ಗೆ ಸುಮಾರು {nu} ನ್ಯೂಕ್ಲಿಯೋಸೋಮ್‌ಗಳು ಬೇಕು; ಬ್ಯಾಕ್ಟೀರಿಯಾದಲ್ಲಿ ಹಿಸ್ಟೋನ್‌ಗಳಿಲ್ಲ, ಡಿಎನ್‌ಎ ನ್ಯೂಕ್ಲಿಯಾಯ್ಡ್‌ನಲ್ಲಿರುತ್ತದೆ.",
  "t8":"ಪ್ರತಿಕೃತಿಯ ಕಿಣ್ವಗಳು: ಹೆಲಿಕೇಸ್ ಮೂಲಸ್ಥಾನದಲ್ಲಿ ಸುರುಳಿ ಬಿಚ್ಚುತ್ತದೆ; ಡಿಎನ್‌ಎ ಪಾಲಿಮರೇಸ್ 5′ → 3′ ದಿಕ್ಕಿನಲ್ಲಿ ಮಾತ್ರ ಡಿಆಕ್ಸಿನ್ಯೂಕ್ಲಿಯೋಸೈಡ್ ಟ್ರೈಫಾಸ್ಫೇಟ್‌ಗಳಿಂದ (ಶಕ್ತಿಯನ್ನೂ ಅವೇ ಕೊಡುತ್ತವೆ) ನ್ಯೂಕ್ಲಿಯೋಟೈಡ್ ಸೇರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಮುನ್ನಡೆ ಎಳೆ ನಿರಂತರ, ಹಿಂಬಾಲಕ ಎಳೆ ಸಣ್ಣ ಒಕಜಾಕಿ ತುಂಡುಗಳಾಗಿ ತಯಾರಾಗಿ ಡಿಎನ್‌ಎ ಲೈಗೇಸ್‌ನಿಂದ ಜೋಡಣೆಯಾಗುತ್ತದೆ. ಪ್ರತಿಕೃತಿ S ಹಂತದಲ್ಲಿ ನಡೆಯುತ್ತದೆ.",
  "q5":"ಯೂಕ್ಯಾರಿಯೋಟಿಕ್ ಡಿಎನ್‌ಎಯ ಒಂದು ಭಾಗದಲ್ಲಿ {bp} ಕ್ಷಾರ ಜೋಡಿಗಳಿವೆ. ಪ್ರತಿ ನ್ಯೂಕ್ಲಿಯೋಸೋಮ್ ಸುಮಾರು 200 bp ಪ್ಯಾಕ್ ಮಾಡಿದರೆ (ಹಿಸ್ಟೋನ್ ಅಷ್ಟಕದ ಸುತ್ತಲಿನ ಡಿಎನ್‌ಎ ಮತ್ತು ಜೋಡಕ), ಎಷ್ಟು ನ್ಯೂಕ್ಲಿಯೋಸೋಮ್‌ಗಳು ಆಗುತ್ತವೆ?",
  "s5a":"ಒಂದು ನ್ಯೂಕ್ಲಿಯೋಸೋಮ್ ≈ 200 bp",
  "a5":"ಸುಮಾರು {n} ನ್ಯೂಕ್ಲಿಯೋಸೋಮ್‌ಗಳು",
  "q6":"ಹರ್ಷೆ ಮತ್ತು ಚೇಸ್ {iso} ಜೊತೆ ಫೇಜ್‌ಗಳನ್ನು ಬೆಳೆಸಿ ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ಸೋಂಕು ತಗುಲಿಸುತ್ತಾರೆ. ಕಲಕಿ ತಿರುಗಿಸಿದ ನಂತರ ವಿಕಿರಣಶೀಲತೆ ಹೆಚ್ಚಾಗಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಗಸಿಯಲ್ಲೋ ದ್ರವದಲ್ಲೋ?",
  "s6.P":"³²P ಡಿಎನ್‌ಎಯನ್ನು ಗುರುತಿಸುತ್ತದೆ (ಡಿಎನ್‌ಎಯಲ್ಲಿ ರಂಜಕವಿದೆ, ಪ್ರೋಟೀನ್‌ಗಳಲ್ಲಿ ಬಹುತೇಕ ಇಲ್ಲ).",
  "s6.S":"³⁵S ಪ್ರೋಟೀನನ್ನು ಗುರುತಿಸುತ್ತದೆ (ಪ್ರೋಟೀನ್‌ಗಳಲ್ಲಿ ಗಂಧಕವಿದೆ, ಡಿಎನ್‌ಎಯಲ್ಲಿ ಇಲ್ಲ).",
  "s6b":"ಫೇಜ್‌ನ ಡಿಎನ್‌ಎ ಮಾತ್ರ ಬ್ಯಾಕ್ಟೀರಿಯಾದೊಳಗೆ ಹೋಗುತ್ತದೆ; ಪ್ರೋಟೀನ್ ಕವಚಗಳು ಹೊರಗೇ ಉಳಿದು ದ್ರವಕ್ಕೆ ಹೋಗುತ್ತವೆ. ಆದ್ದರಿಂದ ಡಿಎನ್‌ಎಯೇ ಆನುವಂಶಿಕ ವಸ್ತು.",
  "a6.P":"ಬ್ಯಾಕ್ಟೀರಿಯಾ ಗಸಿಯಲ್ಲಿ (ಡಿಎನ್‌ಎ ಒಳಗೆ ಹೋಯಿತು)",
  "a6.S":"ದ್ರವದಲ್ಲಿ (ಪ್ರೋಟೀನ್ ಕವಚಗಳು ಹೊರಗೇ ಉಳಿದವು)",
  "q7":"ಗ್ರಿಫಿತ್‌ನ ಪ್ರಯೋಗದಲ್ಲಿ ಇಲಿಗಳಿಗೆ {inj} ಚುಚ್ಚಲಾಗುತ್ತದೆ. ಇಲಿಗಳು ಬದುಕುತ್ತವೆಯೋ ಸಾಯುತ್ತವೆಯೋ?",
  "inj.s":"ಜೀವಂತ S (ನಯ) ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "inj.r":"ಜೀವಂತ R (ಒರಟು) ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "inj.h":"ಶಾಖದಿಂದ ಕೊಂದ S ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "inj.m":"ಶಾಖದಿಂದ ಕೊಂದ S ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಜೀವಂತ R ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಮಿಶ್ರಣ",
  "s7.s":"S ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ರಕ್ಷಣಾ ಕವಚವಿದೆ, ಅವು ನ್ಯುಮೋನಿಯಾ ಉಂಟುಮಾಡುತ್ತವೆ.",
  "s7.r":"R ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ಕವಚವಿಲ್ಲ, ಅವು ನಿರುಪದ್ರವಿ.",
  "s7.h":"ಶಾಖ S ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಕೊಲ್ಲುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವು ರೋಗ ತರಲಾರವು.",
  "s7.m":"ಸತ್ತ S ಕೋಶಗಳಿಂದ ಯಾವುದೋ ವಸ್ತು (ನಂತರ ಡಿಎನ್‌ಎ ಎಂದು ತಿಳಿಯಿತು) R ಅನ್ನು S ಆಗಿ ರೂಪಾಂತರಿಸುತ್ತದೆ.",
  "s7b":"ಫಲಿತಾಂಶ: {res}",
  "res.die":"ಇಲಿಗಳು ಸಾಯುತ್ತವೆ",
  "res.live":"ಇಲಿಗಳು ಬದುಕುತ್ತವೆ",
  "a7.s":"ಸಾಯುತ್ತವೆ",
  "a7.r":"ಬದುಕುತ್ತವೆ",
  "a7.h":"ಬದುಕುತ್ತವೆ",
  "a7.m":"ಸಾಯುತ್ತವೆ (ರೂಪಾಂತರ)",
  "name":"ಡಿಎನ್ಎ ಪ್ರತಿಕೃತಿ ಮತ್ತು ಪ್ರತಿಲೇಖನ",
  "fsub":"t = ಜೀನೋಮ್ ನಕಲಾಗುವ ಸಮಯ, L = ಜೀನೋಮ್ ಗಾತ್ರ (ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು), n = ಪ್ರತಿಕೃತಿ ಆರಂಭ ಬಿಂದುಗಳು (ಪ್ರತಿಯೊಂದೂ 2 ಕವಲುಗಳನ್ನು ತೆರೆಯುತ್ತದೆ), v = ಕವಲಿನ ವೇಗ (bp/s)",
  "idea":"ಜೀವಕೋಶ ವಿಭಜನೆಯ ಮೊದಲು ತನ್ನ ಎಲ್ಲಾ ಡಿಎನ್ಎ ನಕಲು ಮಾಡುತ್ತದೆ. ಆರಂಭ ಬಿಂದುಗಳಲ್ಲಿ ದ್ವಿಸುರುಳಿ ಬಿಚ್ಚುತ್ತದೆ; ಪ್ರತಿ ಪ್ರತಿಕೃತಿ ಕವಲಿನಲ್ಲಿ ಡಿಎನ್ಎ ಪಾಲಿಮರೇಸ್ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಣೆಯಿಂದ (A–T, G–C) ಹೊಸ ಎಳೆಯನ್ನು ಕಟ್ಟುತ್ತದೆ: ಪ್ರತಿ ಹೊಸ ಡಿಎನ್ಎಯಲ್ಲಿ ಒಂದು ಹಳೆಯ ಎಳೆ ಇರುತ್ತದೆ (ಅರೆ ಸಂರಕ್ಷಕ). ಪ್ರತಿಲೇಖನದಲ್ಲಿ ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ ಒಂದು ಜೀನನ್ನು ಎಂಆರ್ಎನ್ಎ ಆಗಿ ನಕಲಿಸುತ್ತದೆ.",
  "p.L":"ಜೀನೋಮ್ ಗಾತ್ರ L","p.n":"ಆರಂಭ ಬಿಂದುಗಳು n","p.v":"ಕವಲಿನ ವೇಗ v","p.g":"ಜೀನಿನ ಉದ್ದ g",
  "ex.cell":"🧫 ಚರ್ಮದ ಕೋಶ ಡಿಎನ್ಎ ನಕಲಿಸುತ್ತದೆ","ex.bac":"🦠 ಬ್ಯಾಕ್ಟೀರಿಯಾ ದ್ವಿಗುಣ","ex.insulin":"💉 ಇನ್ಸುಲಿನ್ ಜೀನ್ ಚಾಲೂ","ex.anti":"💊 ಪ್ರತಿಜೀವಕ ಪ್ರತಿಲೇಖನ ತಡೆಯುತ್ತದೆ",
  "u.s":"ಸೆಕೆಂಡು","u.min":"ನಿಮಿಷ","u.h":"ಗಂಟೆ",
  "v.F":"ಪ್ರತಿಕೃತಿ ಕವಲುಗಳು 2n","v.t":"ಜೀನೋಮ್ ನಕಲಿನ ಸಮಯ t","v.tt":"ಒಂದು ಎಂಆರ್ಎನ್ಎ ತಯಾರಿಕೆಯ ಸಮಯ","v.blocked":"ತಡೆಯಲಾಗಿದೆ: ಎಂಆರ್ಎನ್ಎ ಇಲ್ಲ",
  "t1":"{n} ಆರಂಭ ಬಿಂದುಗಳು {F} ಕವಲುಗಳನ್ನು ತೆರೆಯುತ್ತವೆ, ಪ್ರತಿಯೊಂದೂ ಸೆಕೆಂಡಿಗೆ {v} ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳನ್ನು ನಕಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ {L} Mb ಜೀನೋಮ್ ಸುಮಾರು {t} ಅಲ್ಲಿ ನಕಲಾಗುತ್ತದೆ.",
  "t2":"ಏಕೆ ಇಷ್ಟು ನಿಖರ: ಎರಡು ಎಳೆಗಳು ಬೇರ್ಪಟ್ಟು ಪ್ರತಿಯೊಂದೂ ಅಚ್ಚಾಗುತ್ತದೆ. A ಯಾವಾಗಲೂ T ಜೊತೆ, G ಯಾವಾಗಲೂ C ಜೊತೆ ಜೋಡಿಯಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಹೊಸ ಡಿಎನ್ಎಯಲ್ಲಿ ಒಂದು ಹಳೆಯ ಮತ್ತು ಒಂದು ಹೊಸ ಎಳೆ ಇರುತ್ತದೆ. ಪಾಲಿಮರೇಸ್‌ಗಳು ತಪ್ಪುಗಳನ್ನು ತಿದ್ದುತ್ತವೆ: ನೂರು ಕೋಟಿ ಪ್ರತ್ಯಾಮ್ಲಗಳಿಗೆ ಸುಮಾರು ಒಂದು ತಪ್ಪು.",
  "t3.cell":"ಮಾನವ ಕೋಶದ 46 ವರ್ಣತಂತುಗಳಲ್ಲಿ ಸುಮಾರು 640 ಕೋಟಿ ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳಿವೆ. ಒಂದೇ ಆರಂಭ ಬಿಂದುವಿನಿಂದ ವಾರಗಳು ಬೇಕಾಗುತ್ತಿದ್ದವು, ಆದ್ದರಿಂದ ಸಾವಿರಾರು ಬಿಂದುಗಳು ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ, S ಹಂತ ಸುಮಾರು 8 ಗಂಟೆ ಇರುತ್ತದೆ. {g} kb ಜೀನ್ ಸುಮಾರು {tt} ಅಲ್ಲಿ ಎಂಆರ್ಎನ್ಎ ಆಗುತ್ತದೆ.",
  "t3.bac":"ಈ. ಕೋಲೈ ಮುಂತಾದ ಬ್ಯಾಕ್ಟೀರಿಯಾದಲ್ಲಿ ಒಂದು ವೃತ್ತಾಕಾರದ ವರ್ಣತಂತು ಮತ್ತು ಒಂದೇ ಆರಂಭ ಬಿಂದು ಇರುತ್ತದೆ. ಎರಡು ಕವಲುಗಳು ವೃತ್ತದ ಸುತ್ತ ಸಾಗಿ ಇನ್ನೊಂದು ಬದಿಯಲ್ಲಿ ಸೇರುತ್ತವೆ. ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿ ಇದು ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೆ ವಿಭಜನೆಯಾಗಬಲ್ಲದು.",
  "t3.insulin":"ಮೇದೋಜೀರಕ ಗ್ರಂಥಿಯ ಬೀಟಾ ಕೋಶಗಳಲ್ಲಿ ಇನ್ಸುಲಿನ್ ಜೀನ್ ಚಾಲೂ ಇರುತ್ತದೆ: ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ {g} kb ಜೀನನ್ನು ಸುಮಾರು {tt} ಅಲ್ಲಿ ಎಂಆರ್ಎನ್ಎ ಆಗಿ ಮಾಡುತ್ತದೆ, ಅದು ರೈಬೋಸೋಮ್‌ಗಳಲ್ಲಿ ಇನ್ಸುಲಿನ್ ತಯಾರಿಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಇತರ ಕೋಶಗಳಲ್ಲಿ ಅದೇ ಜೀನ್ ಬಂದ್ ಇರುತ್ತದೆ.",
  "t3.anti":"ಕೆಲವು ಪ್ರತಿಜೀವಕಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್‌ಗೆ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ; ಎಂಆರ್ಎನ್ಎ ಆಗುವುದಿಲ್ಲ, ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪ್ರೋಟೀನ್ ಮಾಡಲಾರದು. ಮಾನವ ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್‌ನ ಆಕಾರ ಬೇರೆ, ಅದು ಕೆಲಸ ಮುಂದುವರಿಸುತ್ತದೆ. ಪ್ರತಿಜೀವಕಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ವೈರಸ್ ಮೇಲೆ ಅಲ್ಲ; ವೈದ್ಯರು ಸೂಚಿಸಿದಾಗ ಮಾತ್ರ ಬಳಸಿ.",
  "t4":"ಕೇಳಿ: ಆರಂಭ ಬಿಂದುಗಳನ್ನು ದ್ವಿಗುಣಗೊಳಿಸಿದರೆ ಸಮಯ ಏನಾಗುತ್ತದೆ? ಬ್ಯಾಕ್ಟೀರಿಯಾಕ್ಕೆ ಒಂದೇ ಸಾಕು, ಮಾನವ ಕೋಶಕ್ಕೆ ಸಾವಿರಾರು ಏಕೆ ಬೇಕು?",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} Mb ಜೀನೋಮ್, {n} ಆರಂಭ ಬಿಂದುಗಳು, ಕವಲಿನ ವೇಗ {v} bp/s. ಪ್ರತಿಕೃತಿಗೆ ಎಷ್ಟು ಸಮಯ? {g} kb ಜೀನಿಗೆ ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ (ಸೆಕೆಂಡಿಗೆ 40 ಪ್ರತ್ಯಾಮ್ಲ) ಎಷ್ಟು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "a1":"ಪ್ರತಿಕೃತಿ ≈ {t}; ಒಂದು ಎಂಆರ್ಎನ್ಎ ≈ {x}",
  "q2":"ಒಂದು ಬ್ಯಾಕ್ಟೀರಿಯಾದಲ್ಲಿ {L} Mb ವೃತ್ತಾಕಾರದ ವರ್ಣತಂತು ಮತ್ತು ಒಂದೇ ಆರಂಭ ಬಿಂದು ಇದೆ. ಪ್ರತಿ ಕವಲು {v} bp/s ನಕಲಿಸುತ್ತದೆ. ವರ್ಣತಂತು ನಕಲಾಗಲು ಎಷ್ಟು ನಿಮಿಷ?",
  "q3":"ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್ {g} kb ಜೀನನ್ನು ಸೆಕೆಂಡಿಗೆ {s} ಪ್ರತ್ಯಾಮ್ಲಗಳ ವೇಗದಲ್ಲಿ ಓದುತ್ತದೆ. ಒಂದು ಎಂಆರ್ಎನ್ಎ ಮಾಡಲು ಎಷ್ಟು ಸಮಯ?",
  "q4":"ಭಾರ (¹⁵N) ಡಿಎನ್ಎ ಮಾತ್ರ ಇರುವ ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಸಾಮಾನ್ಯ (¹⁴N) ಆಹಾರಕ್ಕೆ ಬದಲಿಸಿ ಡಿಎನ್ಎ {n} ಬಾರಿ ನಕಲಾಗುತ್ತದೆ. ಒಂದು ಅಣುವಿನಿಂದ ಎಷ್ಟು ಅಣುಗಳು, ಎಷ್ಟು % ಅಲ್ಲಿ ಒಂದು ಭಾರ ಎಳೆ ಉಳಿಯುತ್ತದೆ?",
  "s4a":"ಪ್ರತಿ ಬಾರಿ ದ್ವಿಗುಣ: 2^{n} = {N} ಅಣುಗಳು",
  "s4b":"ಅರೆ ಸಂರಕ್ಷಕ: 2 ಹಳೆಯ ಎಳೆಗಳು 2 ಅಣುಗಳಲ್ಲಿ → 2 ÷ {N} = {f} %",
  "a4":"{N} ಅಣುಗಳು; {f} % ಸಂಕರ",
  "c.ori":"ಆರಂಭ ಬಿಂದು","c.circ":"ವೃತ್ತಾಕಾರದ ವರ್ಣತಂತು","c.fork":"ಪ್ರತಿಕೃತಿ ಕವಲು","c.copy":"ನಕಲಾಗಿದೆ: {p} %","c.gene":"ಜೀನ್: {g} kb","c.mrna":"ಎಂಆರ್ಎನ್ಎ","c.pol":"ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್","c.block":"ಪ್ರತಿಜೀವಕ: ತಡೆ",
  "c.tx":"ಪ್ರತಿಲೇಖನ: ಜೀನ್ → ಎಂಆರ್ಎನ್ಎ","c.ttx":"ಒಂದು ಎಂಆರ್ಎನ್ಎ","c.bars":"ಜೀನೋಮ್ ನಕಲಿನ ಸಮಯ","c.now":"ಈ ಆರಂಭ ಬಿಂದುಗಳಿಂದ","c.one":"ಒಂದೇ ಆರಂಭ ಬಿಂದುವಿನಿಂದ","c.rule":"ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಣೆ","c.semi":"ಹೊಸ ಡಿಎನ್ಎ: 1 ಹಳೆಯ + 1 ಹೊಸ ಎಳೆ","c.u":"ಎಂಆರ್ಎನ್ಎಯಲ್ಲಿ U, A ಜೊತೆ ಜೋಡಿ"
 }
},
kw:{
  en:{law:["dna replication","replication fork","replicat","semi-conservative","semiconservative","okazaki","dna polymerase","helicase","rna polymerase","transcription"],
    ex:{cell:["skin cell","before it divides","before division","s phase","copies its dna","copy its dna"],bac:["e. coli","e.coli","circular chromosome","bacterium doubling","bacteria doubling","bacteria double"],insulin:["insulin gene","beta cell","pancreas","gene expression","gene expressed","switched on"],anti:["blocks rna polymerase","blocks transcription","blocking transcription","rifampicin","antibiotic that blocks"]},
    param:{L:["genome"],n:["origins"],v:["fork"],g:["gene"]},
    rp:["dna replication","replication fork","replicat","semi-conservative","semiconservative","okazaki","dna polymerase","helicase","rna polymerase","origin of replication","blocks transcription","meselson"],
    mil:["million","millones","मिलियन","दस लाख","మిలియన్","மில்லியன்","ಮಿಲಿಯನ್"],bil:["billion","mil millones","अरब","బిలియన్","பில்லியன்","ಬಿಲಿಯನ್"],
    ori:["origin","orígen","origen","उद्भव","ఆరంభ స్థాన","தொடக்கப் புள்ளி","தொடக்கப்புள்ளி","ಆರಂಭ ಬಿಂದು"]},
  es:{law:["replicación del adn","horquilla de replicación","replicaci","semiconservativa","okazaki","adn polimerasa","helicasa","arn polimerasa","transcripción"],
    ex:{cell:["célula de la piel","antes de dividirse","fase s","copia su adn"],bac:["e. coli","cromosoma circular","bacteria que se duplica","bacterias que se duplican"],insulin:["gen de la insulina","células beta","páncreas","expresión génica"],anti:["bloquea la arn polimerasa","bloquea la transcripción","rifampicina"]},
    param:{L:["genoma"],n:["orígenes"],v:["horquilla"],g:["gen"]},
    rp:["replicación","horquilla de replicación","semiconservativa","okazaki","polimerasa","helicasa","bloquea la transcripción"]},
  hi:{law:["प्रतिकृतीयन","प्रतिकृति","अनुलेखन","डीएनए पॉलीमरेज़","आरएनए पॉलीमरेज़","अर्धसंरक्षी","हेलिकेज़"],
    ex:{cell:["त्वचा कोशिका","विभाजन से पहले","एस अवस्था"],bac:["ई. कोलाई","वृत्ताकार गुणसूत्र","जीवाणु दोगुने"],insulin:["इंसुलिन जीन","अग्न्याशय","बीटा कोशिका"],anti:["प्रतिजैविक","एंटीबायोटिक","अनुलेखन रोक"]},
    param:{L:["जीनोम"],n:["उद्भव"],v:["द्विशाख"],g:["जीन"]},
    rp:["प्रतिकृतीयन","प्रतिकृति","अनुलेखन","पॉलीमरेज़","अर्धसंरक्षी"]},
  te:{law:["ప్రతికృతి","అనులేఖనం","అనులేఖన","డీఎన్ఏ పాలిమరేజ్","ఆర్ఎన్ఏ పాలిమరేజ్","అర్ధ సంరక్షక"],
    ex:{cell:["చర్మ కణం","విభజనకు ముందు","విభజన ముందు"],bac:["ఈ. కోలై","వృత్తాకార క్రోమోజోమ్","బ్యాక్టీరియా రెట్టింపు"],insulin:["ఇన్సులిన్ జన్యువు","క్లోమం","ప్యాంక్రియాస్","బీటా కణ"],anti:["యాంటీబయాటిక్","అనులేఖనాన్ని ఆపు"]},
    param:{L:["జీనోమ్"],n:["ఆరంభ స్థాన"],v:["చీలిక"],g:["జన్యువు"]},
    rp:["ప్రతికృతి","అనులేఖన","పాలిమరేజ్","అర్ధ సంరక్షక"]},
  ta:{law:["இரட்டிப்பாதல்","டிஎன்ஏ இரட்டிப்பு","படியெடுத்தல்","டிஎன்ஏ பாலிமரேஸ்","ஆர்என்ஏ பாலிமரேஸ","பாதி பாதுகாக்கும்"],
    ex:{cell:["தோல் செல்","பிரியும் முன்"],bac:["ஈ. கோலை","வட்ட வடிவ குரோமோசோம்","பாக்டீரியா இரட்டிப்பு"],insulin:["இன்சுலின் மரபணு","கணையம்","பீட்டா செல்"],anti:["நுண்ணுயிர் எதிர்ப்பி","ஆண்டிபயாட்டிக்","பாலிமரேஸைத் தடு"]},
    param:{L:["மரபணுத் தொகுதி"],n:["தொடக்கப் புள்ளி"],v:["கவை"],g:["மரபணு"]},
    rp:["இரட்டிப்பாதல்","டிஎன்ஏ இரட்டிப்பு","படியெடுத்தல்","பாலிமரேஸ","இரட்டிப்புக் கவை"]},
  kn:{law:["ಡಿಎನ್ಎ ಪ್ರತಿಕೃತಿ","ಪ್ರತಿಕೃತಿ","ಪ್ರತಿಲೇಖನ","ಡಿಎನ್ಎ ಪಾಲಿಮರೇಸ್","ಆರ್ಎನ್ಎ ಪಾಲಿಮರೇಸ್","ಅರೆ ಸಂರಕ್ಷಕ"],
    ex:{cell:["ಚರ್ಮದ ಕೋಶ","ವಿಭಜನೆಯ ಮೊದಲು"],bac:["ಈ. ಕೋಲೈ","ವೃತ್ತಾಕಾರದ","ಬ್ಯಾಕ್ಟೀರಿಯಾ ದ್ವಿಗುಣ"],insulin:["ಇನ್ಸುಲಿನ್ ಜೀನ್","ಮೇದೋಜೀರಕ","ಬೀಟಾ ಕೋಶ"],anti:["ಪ್ರತಿಜೀವಕ","ಆಂಟಿಬಯೋಟಿಕ್","ಪ್ರತಿಲೇಖನ ತಡೆ"]},
    param:{L:["ಜೀನೋಮ್"],n:["ಆರಂಭ ಬಿಂದು"],v:["ಕವಲು"],g:["ಜೀನ್"]},
    rp:["ಪ್ರತಿಕೃತಿ","ಪ್ರತಿಲೇಖನ","ಪಾಲಿಮರೇಸ್","ಅರೆ ಸಂರಕ್ಷಕ"]}
}
});
})(window.TB);
