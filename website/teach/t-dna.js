// DNA & Protein Synthesis (codons) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='dna', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const BC={A:'#ef5350',T:'#42a5f5',U:'#ab47bc',G:'#66bb6a',C:'#ffca28'}, PAIR={A:'T',T:'A',G:'C',C:'G'}, RNA={A:'U',T:'A',G:'C',C:'G'}, SWAP={A:'T',T:'A',G:'C',C:'G'};
const CODS=['GCT','GAA','CTG','AAA','GGC','TTC','CAG','ACC','GTG','TCT','CGA','ATC','TAC','GAC','CCA','AAC'];
const BETA=['ATG','GTG','CAC','CTG','ACT','CCT','GAG','GAG','AAG','TCT','GCC','GTT'];   // start of the beta-globin gene (codon 7 = GAG)
const hs=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const cs=s=>s.match(/.{1,3}/g).map(x=>x.split('').join(' ')).join('   ');   // codons as spaced letters: "T A C   C G A"
const MUT={'0':'0','↔1':'sub','+1':'shift','−1':'shift'};
TB.topic({
id:ID, subj:'bio', ord:20,
hint:[],
route:[{kw:'db',s:5}],   // DNA / codon / mRNA / ribosome words
formula:'n<sub>aa</sub> = L ÷ 3 − 1 · t = n<sub>aa</sub> ÷ v',
params:{ L:{l:'p.L',u:'',min:30,max:3000,step:3}, mut:{l:'p.mut',choice:['0','↔1','+1','−1']}, k:{l:'p.k',u:'',min:1,max:3000,step:1}, v:{l:'p.v',u:'',min:1,max:20,step:1} },
examples:[
  {id:'insulin',set:{L:333,mut:'0',k:1,v:15}},
  {id:'finger',set:{L:900,mut:'0',k:1,v:5}},
  {id:'sickle',set:{L:444,mut:'↔1',k:20,v:5}},
  {id:'eye',set:{L:2517,mut:'0',k:1,v:5}}
],
calc(p){ const c=Math.floor(p.L/3), aa=c-1, k=Math.min(p.k,c*3), mc=Math.ceil(k/3), ty=MUT[p.mut];
  const n=ty==='0'?0:ty==='sub'?1:Math.max(0,aa-mc+1); return {c,aa,s:aa/p.v,k,mc,ty,n}; },
vals(p,r){ return [[tx('p.L'),fmt(p.L)],[tx('v.c'),fmt(r.c)],[tx('v.aa'),fmt(r.aa)],[tx('v.t'),fmt(r.s)+' s'],[tx('v.m'),r.ty==='0'?tx('m.0'):tx('m.'+r.ty,{c:fmt(r.mc),n:fmt(r.n)})]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], L=fmt(p.L), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={L,c:fmt(r.c),aa:fmt(r.aa),sp:fmt(p.v),s:fmt(r.s),k:fmt(r.k),mc:fmt(r.mc),n:fmt(r.n)}, sk=ex.id==='sickle';
  out.push(S('i.'+ex.id,v));
  out.push(S('gene'));
  out.push(S('cod',v));
  out.push(S(p.v===1?'speed1':'speed',v));
  out.push(r.ty==='0'?S('m0')+(sk?' '+S('m0s'):'')
    :r.ty==='sub'?S('sub',v)+(sk?' '+S(r.mc===7?'sub7':'subX'):'')
    :S(p.mut==='+1'?'add':'del',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{L:fmt(p.L),c:fmt(r.c),aa:fmt(r.aa)}),tx('t2',{v:fmt(p.v),aa:fmt(r.aa),s:fmt(r.s)}),tx('t3.'+ex.id,{c1:cs('GAG'),c2:cs('GTG')}),
  r.ty==='0'?tx('t4.0'):tx('t4.'+r.ty,{k:fmt(r.k),c:fmt(r.mc),n:fmt(r.n)}),tx('t5'),tx('t6'),tx('t7',{aa:fmt(r.aa)}),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, ph=fin?1:clamp((t%9)/7,0,1);
  // the codons in view: a window around the mutation
  const w0=r.ty==='0'?1:Math.max(1,Math.min(r.mc-4,r.c-9)), seed=id.length*13;
  const cod=i=>i===1?'ATG':i===r.c?'TAA':id==='sickle'&&i<=BETA.length?BETA[i-1]:CODS[Math.floor(hs(i*7+seed)*CODS.length)];
  let s=''; for(let i=w0;i<w0+12&&i<=r.c;i++) s+=cod(i); while(s.length<36) s+='GCT';
  const at=r.k-(w0-1)*3-1; let m=s;   // the mutated copy (base k, counted inside the window)
  if(r.ty!=='0'&&at>=0&&at<s.length){ if(p.mut==='↔1') m=s.slice(0,at)+SWAP[s[at]]+s.slice(at+1); else if(p.mut==='+1') m=s.slice(0,at)+'A'+s.slice(at); else m=s.slice(0,at)+s.slice(at+1); }
  const N=30, X=i=>62+i*28.4;
  // ---- DNA: coding strand (top) and template strand (bottom), unzipping where the mRNA is copied
  const bub=Math.floor(ph*N);
  label(c,tx('c.dna'),40,26,THEME.ink,14,'left');
  c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<N;i++){ const b=m[i], wv=6*Math.sin(i*0.5+t*2), open=Math.abs(i-bub)<3&&!fin?12:0, x=X(i), y1=62+wv-open, y2=118+wv+open;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(x,y1+10); c.lineTo(x,y2-10); c.stroke();
    [[b,y1],[PAIR[b],y2]].forEach(([q,y])=>{ c.fillStyle=BC[q]; rr(c,x-11,y-11,22,22,5); c.fill(); c.fillStyle='#1b1b1b'; c.fillText(q,x,y+1); });
    if(r.ty!=='0'&&i===at){ c.strokeStyle=THEME.force; c.lineWidth=3; c.strokeRect(x-14,y1-14,28,y2-y1+28); } }
  // ---- mRNA, built base by base
  const ms=m.split('').map(q=>q==='T'?'U':q), shown=Math.max(3,Math.round(ph*N));
  label(c,tx('c.mrna'),40,156,THEME.ink,13,'left');
  for(let j=0;j<10;j++){ c.fillStyle=j%2?'rgba(171,71,188,0.12)':'rgba(171,71,188,0.24)'; c.fillRect(X(j*3)-13,192,28.4*3-2,30); c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(String(w0+j),X(j*3+1),234); }
  c.font='800 15px '+CF; for(let i=0;i<Math.min(shown,N);i++){ c.fillStyle=BC[ms[i]]; c.fillText(ms[i],X(i),207); }
  // ---- ribosome reading codons, the chain of amino acids
  const rj=Math.min(9,Math.floor(ph*10)), rx=X(rj*3+1);
  c.fillStyle='rgba(141,110,99,0.85)'; c.beginPath(); c.ellipse(rx,262,52,22,0,0,7); c.fill(); c.beginPath(); c.ellipse(rx,300,62,28,0,0,7); c.fill();
  label(c,tx('c.ribo'),rx,300,'#ffffff',13);
  const bad=j=>{ const ci=w0+j; return r.ty==='sub'?ci===r.mc:r.ty==='shift'?ci>=r.mc:false; };
  for(let j=0;j<=rj;j++){ const ci=w0+j; if(ci>r.aa) break; const x=X(j*3+1), y=356+Math.sin(j*0.9+t*2)*5;
    if(j) { c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.moveTo(X(j*3-2),356); c.lineTo(x,y); c.stroke(); }
    c.fillStyle=bad(j)?THEME.force:THEME.good; c.beginPath(); c.arc(x,y,13,0,7); c.fill(); }
  label(c,tx('c.chain'),X(1),392,THEME.good,13,'left');
  if(w0===1) label(c,tx('c.start'),X(1),180,THEME.good,11);
  if(r.ty!=='0'&&at>=0&&at<N) label(c,tx('c.mut'),X(at),148,THEME.force,13);
  // ---- the setting (bottom left)
  c.save(); c.translate(40,420);
  if(id==='insulin'){ c.fillStyle='#8bc34a'; rr(c,0,10,170,70,35); c.fill(); c.strokeStyle='#33691e'; c.lineWidth=3; c.beginPath(); c.arc(60,45,16,0,7); c.stroke(); c.beginPath(); c.arc(110+Math.sin(t*2)*4,45,9,0,7); c.stroke();
    c.fillStyle='#e3f2fd'; rr(c,210,14,34,70,6); c.fill(); c.fillStyle='rgba(66,165,245,0.6)'; c.fillRect(212,40,30,42); }
  else if(id==='finger'){ c.fillStyle='rgba(0,0,0,0.35)'; rr(c,0,0,250,100,8); c.fill();
    for(let l=0;l<3;l++){ c.fillStyle=THEME.muted; c.fillRect(20+l*80,6,50,6); for(let b=0;b<5;b++){ const y=20+Math.floor(hs(b*3+(l===2?0:l)*17)*70); c.fillStyle=`rgba(129,212,250,${(0.5+0.5*Math.sin(t*2+b)).toFixed(2)})`; c.fillRect(20+l*80,y,50,5); } } }
  else if(id==='sickle'){ c.fillStyle='#d32f2f'; c.beginPath(); c.arc(50,50,38,0,7); c.fill(); c.fillStyle='#b71c1c'; c.beginPath(); c.arc(50,50,14,0,7); c.fill();
    const bend=r.ty==='0'?0:0.5+0.5*Math.sin(t*1.5); c.fillStyle='#c62828'; c.beginPath(); c.arc(170,50,38,0.3+bend*0.6,Math.PI*2-0.3-bend*0.6); c.arc(170+30*bend,50,30,Math.PI*2-0.6-bend*0.6,0.6+bend*0.6,true); c.closePath(); c.fill(); }
  else { const op=0.7+0.3*Math.abs(Math.sin(t*0.8)); c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(110,50,100,46*op,0,0,7); c.fill(); c.fillStyle='#6d4c41'; c.beginPath(); c.arc(110,50,36*op,0,7); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(110,50,14*op,0,7); c.fill(); }
  c.restore(); c.textBaseline='alphabetic';
  readout(c,[`${tx('v.c')}: ${fmt(r.c)}`,`${tx('v.aa')}: ${fmt(r.aa)}`,`${tx('v.t')}: ${fmt(r.s)} s`,r.ty==='0'?tx('m.0'):tx('m.'+r.ty,{c:fmt(r.mc),n:fmt(r.n)})],560,410);
},
problems(p,r){
  const cur={from:true,q:tx('q1',{L:fmt(p.L),v:fmt(p.v)}),steps:[`${fmt(p.L)} ÷ 3 = ${fmt(r.c)}`,`${fmt(r.c)} − 1 = ${fmt(r.aa)}`,`${fmt(r.aa)} ÷ ${fmt(p.v)} = ${fmt(r.s)} s`],ans:tx('a1',{c:fmt(r.c),aa:fmt(r.aa),s:fmt(r.s)})};
  const d='TAC'+pick(['CGA','GGT','TTT','CAA','GCC','AAA'])+pick(['ATT','ATC','ACT']), mr=d.split('').map(q=>RNA[q]).join('');
  const q2={q:tx('q2',{d:cs(d)}),steps:[tx('s2a'),tx('s2b',{m:cs(mr)})],ans:tx('a2',{m:cs(mr)})};
  const Nq=pick([51,100,146,300]);
  const q3={q:tx('q3',{N:Nq}),steps:[`${Nq} + 1 = ${Nq+1}`,`${Nq+1} × 3 = ${(Nq+1)*3}`],ans:tx('a3',{b:(Nq+1)*3})};
  const C=pick([100,150,200,300]), j=pick([10,25,40,60]);
  const q4={q:tx('q4',{C,j}),steps:[tx('s4a',{j}),`${C} − ${j} + 1 = ${C-j+1}`],ans:tx('a4',{n:C-j+1})};
  const c5=pick(['AUG','GCU','UUC','CAG','GGA','UAC','ACG','CCU']), a5=c5.split('').map(q=>({A:'U',U:'A',G:'C',C:'G'})[q]).join('');
  const q5={q:tx('q5',{c:cs(c5)}),steps:[tx('s5a'),`${cs(c5)}  →  ${cs(a5)}`],ans:cs(a5)};
  const e6=[pick([90,120,150]),pick([60,99,135]),pick([45,81,108])], i6=[pick([200,350,500]),pick([120,400,800])], m6=e6[0]+e6[1]+e6[2];
  const q6={q:tx('q6',{e1:e6[0],e2:e6[1],e3:e6[2],i1:i6[0],i2:i6[1]}),steps:[tx('s6a',{i1:i6[0],i2:i6[1]}),`${e6[0]} + ${e6[1]} + ${e6[2]} = ${m6}`,`${m6} ÷ 3 = ${m6/3}`],ans:tx('a6',{m:m6,c:m6/3})};
  const n7=pick([51,101,147,201,331]);
  const q7={q:tx('q7',{n:n7}),steps:[tx('s7a',{n:n7,a:n7-1}),tx('s7b',{a:n7-1,b:n7-2})],ans:tx('a7',{a:n7-1,b:n7-2})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const after=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').split(/[\d,;:]/)[0].slice(0,30).toLowerCase();
  const before=n=>{ const b=x.raw.slice(Math.max(0,n.at-24),n.at).toLowerCase(); const s=b.split(/[\d,;:]/); return s[s.length-1]; };
  nums.forEach(n=>{ if(n.kind) return; const a=after(n), b=before(n);
    if(/^\s*(aa\s*\/\s*s|\/\s*s)/.test(a)||x.has(a,x.KW.ps)){ setP('v',n.v); n.kind='used'; }
    else if(x.has(a,x.KW.aa)){ setP('L',(n.v+1)*3); n.kind='used'; }
    else if(x.has(a,x.KW.cod)){ setP('L',n.v*3); n.kind='used'; }
    else if(x.has(a,x.KW.base)||/^\s*-?\s*bp\b/.test(a)){ setP('L',n.v); n.kind='used'; }
    else if(x.has(b,x.KW.pos)){ setP('k',n.v); n.kind='used'; } });
  if(x.has(q,x.KW.del)) setP('mut','−1'); else if(x.has(q,x.KW.ins)) setP('mut','+1'); else if(x.has(q,x.KW.sub)) setP('mut','↔1'); },
tests:[
  ["en","insulin made by bacteria: a DNA gene of 333 bases, ribosome adds 15 amino acids per second","insulin",{"L":333,"mut":"0","k":1,"v":15}],
  ["en","DNA fingerprinting in a forensic lab","finger",{"L":900,"mut":"0","k":1,"v":5}],
  ["en","sickle cell anaemia: point mutation at base 20 of a 444-base DNA gene","sickle",{"L":444,"mut":"↔1","k":20,"v":5}],
  ["en","eye colour: protein synthesis from a 2517-base gene, codons and amino acids","eye",{"L":2517,"mut":"0","k":1,"v":5}],
  ["en","a deletion at base 100 of the gene: frameshift","eye",{"L":2517,"mut":"−1","k":100,"v":5}],
  ["es","anemia falciforme: mutación puntual en la base 20 de un gen de ADN de 444 bases","sickle",{"L":444,"mut":"↔1","k":20,"v":5}],
  ["hi","डीएनए फिंगरप्रिंटिंग से अपराध की जाँच","finger",{"L":900,"mut":"0","k":1,"v":5}],
  ["te","బ్యాక్టీరియా ద్వారా ఇన్సులిన్ తయారీ, డీఎన్ఏ 333 క్షారాలు","insulin",{"L":333,"mut":"0","k":1,"v":15}],
  ["ta","கண் நிறம்: டிஎன்ஏ கோடான்கள், புரதச் சேர்க்கை","eye",{"L":2517,"mut":"0","k":1,"v":5}],
  ["kn","ಕುಡುಗೋಲು ಕಣ ರಕ್ತಹೀನತೆ: ಡಿಎನ್‌ಎ ಉತ್ಪರಿವರ್ತನೆ","sickle",{"L":444,"mut":"↔1","k":20,"v":5}]
],
i18n:{
 en:{
  "sw.i.insulin":"Scientists put the human insulin gene into bacteria. The gene is {L} bases (DNA letters) long.","sw.i.finger":"Police compare DNA from a crime scene. Here we read a gene {L} bases (DNA letters) long.","sw.i.sickle":"A doctor looks at the beta-globin gene, the one for the red protein in blood. We read {L} bases (DNA letters).","sw.i.eye":"One gene helps decide eye colour. It is {L} bases (DNA letters) long.","sw.gene":"A <b>gene</b> is a piece of DNA written in 4 letters (A, T, G, C). The cell copies it into mRNA, and a <b>ribosome</b> (a tiny protein builder) reads it 3 letters at a time. Each 3 letters (a <b>codon</b>) adds one amino acid, a building block of protein.","sw.cod":"{L} ÷ 3 = {c} codons. The last one means \"stop\", so the chain gets {c} − 1 = <b>{aa} amino acids</b>.","sw.speed1":"The ribosome adds {sp} amino acid a second: {aa} ÷ {sp} = <b>{s} s</b> (seconds) for one chain.","sw.speed":"The ribosome adds {sp} amino acids a second: {aa} ÷ {sp} = <b>{s} s</b> (seconds) for one chain.","sw.m0":"No mutation (change in the DNA): the protein comes out right.","sw.m0s":"In sickle cell, one letter swaps in codon 7 (G A G becomes G T G).","sw.sub":"A <b>mutation</b> swaps letter {k}. Only codon {mc} changes, so at most 1 amino acid is wrong.","sw.sub7":"In sickle cell, that one change lets red cells bend into a sickle shape. Doctors can test for it.","sw.subX":"(The sickle cell change is in codon 7.)","sw.add":"A <b>mutation</b> adds a letter at {k}. Every codon after it is read wrongly (a frameshift), so about <b>{n}</b> amino acids come out wrong.","sw.del":"A <b>mutation</b> removes a letter at {k}. Every codon after it is read wrongly (a frameshift), so about <b>{n}</b> amino acids come out wrong.","sw.try":"Try it: change the mutation to +1 and watch the red \"mutation\" mark and the amino acid chain after it change.",
  "t5":"Mutations can also change whole chromosomes: a segment can be deleted, duplicated, inverted or moved to another chromosome (translocation), or the number can change — aneuploidy (one chromosome extra or missing, as in trisomy 21) or polyploidy (whole extra sets, common in crops such as wheat). The slider here makes gene (point) mutations: one base changed, added or removed.",
  "t6":"A transcription unit has a promoter (RNA polymerase binds), the structural gene and a terminator; only the template strand (3′ → 5′) is copied. Bacteria use one RNA polymerase; eukaryotes use three (I: rRNA, II: hnRNA, III: tRNA). The hnRNA is then spliced (introns cut out, exons joined), capped (methyl guanosine at the 5′ end) and tailed (200–300 adenines at the 3′ end) to become mRNA.",
  "t7":"Translation: tRNA is the adapter — its anticodon pairs with a codon and it carries the matching amino acid (charged using ATP). Initiation: the ribosome assembles on the start codon A U G (methionine); elongation: peptide bonds join the amino acids as the ribosome moves codon by codon; termination: at U A A, U A G or U G A a release factor frees the chain — here {aa} amino acids.",
  "t8":"Three kinds of RNA work together: mRNA carries the code, tRNA brings the amino acids and rRNA builds the ribosome (and even catalyses the peptide bond). DNA wraps around histone octamers as nucleosomes, but the code it carries is read the same way.",
  "q5":"An mRNA codon is {c}. What is the anticodon of the tRNA that reads it?",
  "s5a":"The anticodon pairs with the codon base by base: A ↔ U, G ↔ C.",
  "q6":"A gene's hnRNA has three exons of {e1}, {e2} and {e3} bases and two introns of {i1} and {i2} bases. After splicing, how long is the coding part of the mRNA, and how many codons does it hold?",
  "s6a":"Splicing removes the introns ({i1} + {i2} bases) and joins the exons.",
  "a6":"{m} bases = {c} codons",
  "q7":"A ribosome translates an mRNA of {n} codons, from the start codon A U G to the stop codon. How many amino acids are in the chain, and how many peptide bonds join them?",
  "s7a":"The stop codon codes for no amino acid: {n} − 1 = {a} amino acids.",
  "s7b":"A chain of {a} amino acids has {a} − 1 = {b} peptide bonds.",
  "a7":"{a} amino acids, {b} peptide bonds",
  "name":"DNA & Protein Synthesis",
  "short":"3 bases = 1 codon",
  "fsub":"3 DNA bases = 1 codon = 1 amino acid; DNA → mRNA (transcription) → protein (translation at the ribosome); L = bases, v = amino acids per second",
  "idea":"A gene is a stretch of DNA. Its bases are copied into mRNA (A pairs with U, T with A, G with C), and a ribosome reads the mRNA three bases (one codon) at a time, adding one amino acid per codon until it reaches a stop codon.",
  "p.L":"gene length (bases)","p.mut":"mutation (0 none, ↔1 swap, +1 add, −1 remove)","p.k":"mutation at base number","p.v":"ribosome speed (amino acids per second)",
  "ex.insulin":"🦠 Insulin made by bacteria","ex.finger":"🔎 DNA fingerprinting","ex.sickle":"🩸 Sickle cell mutation","ex.eye":"👁️ Eye colour",
  "v.c":"codons","v.aa":"amino acids","v.t":"time for one chain","v.m":"mutation effect",
  "m.0":"no mutation","m.sub":"codon {c}: 1 amino acid may change","m.shift":"frameshift from codon {c}: ~{n} amino acids wrong",
  "t1":"The gene has {L} bases = {c} codons of 3 bases: {aa} amino acids plus a stop codon.",
  "t2":"A ribosome adds about {v} amino acids a second, so one chain of {aa} takes about {s} s.",
  "t3.insulin":"The human insulin gene is put into bacteria; they read the same genetic code and make human insulin in big tanks for people who need it.",
  "t3.finger":"Fingerprinting compares stretches of DNA that differ between people (repeats that do not code for protein); matching bands link a sample to a person.",
  "t3.sickle":"In sickle cell anaemia one base changes in codon 7 of the beta-globin gene: {c1} becomes {c2}, one amino acid changes and red cells can bend into a sickle shape. Doctors can test for it.",
  "t3.eye":"Some genes control how much brown pigment (melanin) the iris makes; small DNA differences give brown, hazel or blue eyes.",
  "t4.0":"Ask: why does adding or removing one base usually do more harm than swapping one base?",
  "t4.sub":"Swapping base {k} changes only codon {c}: at most one amino acid changes (sometimes none), but even one can change the protein's shape.",
  "t4.shift":"Adding or removing base {k} shifts the reading frame from codon {c}: about {n} amino acids after it come out wrong (a frameshift).",
  "c.dna":"DNA","c.mrna":"mRNA","c.ribo":"ribosome","c.chain":"amino acid chain","c.start":"start","c.mut":"mutation",
  "q1":"On the board: a gene of {L} bases is read by a ribosome that adds {v} amino acids per second. How many codons and amino acids, and how long does one chain take?",
  "a1":"{c} codons, {aa} amino acids, about {s} s",
  "q2":"The DNA template strand reads {d}. Write the mRNA and say how many amino acids it codes for.",
  "s2a":"Pair each base: A → U, T → A, G → C, C → G","s2b":"mRNA = {m}",
  "a2":"{m}: 2 amino acids, then a stop codon",
  "q3":"A protein chain has {N} amino acids. How many DNA bases code for it, including the stop codon?",
  "a3":"{b} bases",
  "q4":"A gene has {C} codons. One base in codon {j} is deleted. About how many codons are read wrongly?",
  "s4a":"Deleting one base shifts the reading frame: every codon from {j} on is read wrongly",
  "a4":"about {n} codons (a frameshift)"
 },
 es:{
  "sw.i.insulin":"Unos científicos introducen el gen de la insulina humana en bacterias. El gen mide {L} bases (letras del ADN).","sw.i.finger":"La policía compara ADN de la escena de un crimen. Aquí leemos un gen de {L} bases (letras del ADN).","sw.i.sickle":"Una médica estudia el gen de la beta-globina, el de la proteína roja de la sangre. Leemos {L} bases (letras del ADN).","sw.i.eye":"Un gen ayuda a decidir el color de los ojos. Mide {L} bases (letras del ADN).","sw.gene":"Un <b>gen</b> es un trozo de ADN escrito con 4 letras (A, T, G, C). La célula lo copia en ARNm, y un <b>ribosoma</b> (un diminuto constructor de proteínas) lo lee de 3 en 3 letras. Cada grupo de 3 letras (un <b>codón</b>) añade un aminoácido, una pieza de las proteínas.","sw.cod":"{L} ÷ 3 = {c} codones. El último significa \"alto\", así que la cadena tiene {c} − 1 = <b>{aa} aminoácidos</b>.","sw.speed1":"El ribosoma añade {sp} aminoácido por segundo: {aa} ÷ {sp} = <b>{s} s</b> (segundos) por cadena.","sw.speed":"El ribosoma añade {sp} aminoácidos por segundo: {aa} ÷ {sp} = <b>{s} s</b> (segundos) por cadena.","sw.m0":"Sin mutación (cambio en el ADN): la proteína sale bien.","sw.m0s":"En la anemia falciforme cambia una letra en el codón 7 (G A G pasa a G T G).","sw.sub":"Una <b>mutación</b> cambia la letra {k}. Solo cambia el codón {mc}, así que como mucho 1 aminoácido está mal.","sw.sub7":"En la anemia falciforme, ese único cambio hace que los glóbulos rojos se doblen en forma de hoz. Los médicos pueden detectarlo.","sw.subX":"(El cambio de la anemia falciforme está en el codón 7).","sw.add":"Una <b>mutación</b> añade una letra en la posición {k}. Todos los codones que vienen después se leen mal (un desfase), así que unos <b>{n}</b> aminoácidos salen mal.","sw.del":"Una <b>mutación</b> quita una letra en la posición {k}. Todos los codones que vienen después se leen mal (un desfase), así que unos <b>{n}</b> aminoácidos salen mal.","sw.try":"Pruébalo: cambia la mutación a +1 y mira cómo cambian la marca roja de \"mutación\" y la cadena de aminoácidos que va detrás.",
  "t5":"Las mutaciones también pueden cambiar cromosomas enteros: un segmento puede perderse (deleción), duplicarse, invertirse o pasar a otro cromosoma (translocación), o puede cambiar el número — aneuploidía (un cromosoma de más o de menos, como en la trisomía 21) o poliploidía (juegos completos de más, frecuente en cultivos como el trigo). El deslizador de aquí hace mutaciones génicas (puntuales): una base cambiada, añadida o quitada.",
  "t6":"Una unidad de transcripción tiene un promotor (donde se une la ARN polimerasa), el gen estructural y un terminador; solo se copia la hebra molde (3′ → 5′). Las bacterias usan una ARN polimerasa; los eucariotas, tres (I: ARNr, II: ARNhn, III: ARNt). El ARNhn luego se corta y empalma (se quitan intrones y se unen exones), recibe un capuchón (metilguanosina en el extremo 5′) y una cola (200–300 adeninas en el extremo 3′) y pasa a ser ARNm.",
  "t7":"Traducción: el ARNt es el adaptador — su anticodón se aparea con un codón y lleva el aminoácido correspondiente (cargado gastando ATP). Iniciación: el ribosoma se monta sobre el codón de inicio A U G (metionina); elongación: enlaces peptídicos unen los aminoácidos mientras el ribosoma avanza codón a codón; terminación: en U A A, U A G o U G A un factor de liberación suelta la cadena — aquí {aa} aminoácidos.",
  "t8":"Tres tipos de ARN trabajan juntos: el ARNm lleva el código, el ARNt trae los aminoácidos y el ARNr forma el ribosoma (e incluso cataliza el enlace peptídico). El ADN se enrolla en octámeros de histonas formando nucleosomas, pero el código se lee igual.",
  "q5":"Un codón del ARNm es {c}. ¿Cuál es el anticodón del ARNt que lo lee?",
  "s5a":"El anticodón se aparea base a base con el codón: A ↔ U, G ↔ C.",
  "q6":"El ARNhn de un gen tiene tres exones de {e1}, {e2} y {e3} bases y dos intrones de {i1} y {i2} bases. Tras el corte y empalme, ¿cuánto mide la parte codificante del ARNm y cuántos codones tiene?",
  "s6a":"El corte y empalme quita los intrones ({i1} + {i2} bases) y une los exones.",
  "a6":"{m} bases = {c} codones",
  "q7":"Un ribosoma traduce un ARNm de {n} codones, desde el codón de inicio A U G hasta el codón de parada. ¿Cuántos aminoácidos tiene la cadena y cuántos enlaces peptídicos los unen?",
  "s7a":"El codón de parada no codifica ningún aminoácido: {n} − 1 = {a} aminoácidos.",
  "s7b":"Una cadena de {a} aminoácidos tiene {a} − 1 = {b} enlaces peptídicos.",
  "a7":"{a} aminoácidos, {b} enlaces peptídicos",
  "name":"ADN y síntesis de proteínas",
  "short":"3 bases = 1 codón",
  "fsub":"3 bases de ADN = 1 codón = 1 aminoácido; ADN → ARNm (transcripción) → proteína (traducción en el ribosoma); L = bases, v = aminoácidos por segundo",
  "idea":"Un gen es un tramo de ADN. Sus bases se copian en ARNm (A con U, T con A, G con C), y un ribosoma lee el ARNm de tres en tres bases (un codón), añadiendo un aminoácido por codón hasta llegar a un codón de parada.",
  "p.L":"longitud del gen (bases)","p.mut":"mutación (0 ninguna, ↔1 cambio, +1 añadir, −1 quitar)","p.k":"mutación en la base número","p.v":"velocidad del ribosoma (aminoácidos por segundo)",
  "ex.insulin":"🦠 Insulina hecha por bacterias","ex.finger":"🔎 Huella genética","ex.sickle":"🩸 Mutación falciforme","ex.eye":"👁️ Color de ojos",
  "v.c":"codones","v.aa":"aminoácidos","v.t":"tiempo por cadena","v.m":"efecto de la mutación",
  "m.0":"sin mutación","m.sub":"codón {c}: puede cambiar 1 aminoácido","m.shift":"desfase desde el codón {c}: ~{n} aminoácidos erróneos",
  "t1":"El gen tiene {L} bases = {c} codones de 3 bases: {aa} aminoácidos más un codón de parada.",
  "t2":"Un ribosoma añade unos {v} aminoácidos por segundo, así que una cadena de {aa} tarda unos {s} s.",
  "t3.insulin":"El gen de la insulina humana se introduce en bacterias; leen el mismo código genético y fabrican insulina humana en grandes tanques para quien la necesita.",
  "t3.finger":"La huella genética compara tramos de ADN que varían entre personas (repeticiones que no codifican proteínas); las bandas que coinciden relacionan una muestra con una persona.",
  "t3.sickle":"En la anemia falciforme cambia una base en el codón 7 del gen de la beta-globina: {c1} pasa a {c2}, cambia un aminoácido y los glóbulos rojos pueden doblarse en forma de hoz. Los médicos pueden detectarla.",
  "t3.eye":"Algunos genes controlan cuánto pigmento marrón (melanina) produce el iris; pequeñas diferencias en el ADN dan ojos marrones, avellana o azules.",
  "t4.0":"Pregunta: ¿por qué añadir o quitar una base suele hacer más daño que cambiar una base?",
  "t4.sub":"Cambiar la base {k} solo altera el codón {c}: cambia como mucho un aminoácido (a veces ninguno), pero incluso uno puede cambiar la forma de la proteína.",
  "t4.shift":"Añadir o quitar la base {k} desplaza el marco de lectura desde el codón {c}: unos {n} aminoácidos posteriores salen mal (desfase).",
  "c.dna":"ADN","c.mrna":"ARNm","c.ribo":"ribosoma","c.chain":"cadena de aminoácidos","c.start":"inicio","c.mut":"mutación",
  "q1":"En la pizarra: un gen de {L} bases lo lee un ribosoma que añade {v} aminoácidos por segundo. ¿Cuántos codones y aminoácidos hay, y cuánto tarda una cadena?",
  "a1":"{c} codones, {aa} aminoácidos, unos {s} s",
  "q2":"La hebra molde de ADN es {d}. Escribe el ARNm y di cuántos aminoácidos codifica.",
  "s2a":"Empareja cada base: A → U, T → A, G → C, C → G","s2b":"ARNm = {m}",
  "a2":"{m}: 2 aminoácidos y luego un codón de parada",
  "q3":"Una cadena de proteína tiene {N} aminoácidos. ¿Cuántas bases de ADN la codifican, contando el codón de parada?",
  "a3":"{b} bases de ADN",
  "q4":"Un gen tiene {C} codones. Se pierde una base en el codón {j}. ¿Cuántos codones se leen mal, más o menos?",
  "s4a":"Quitar una base desplaza el marco de lectura: todos los codones desde el {j} se leen mal",
  "a4":"unos {n} codones (desfase)"
 },
 hi:{
  "sw.i.insulin":"वैज्ञानिक मानव इंसुलिन का जीन जीवाणुओं में डालते हैं। जीन {L} क्षारक (डीएनए के अक्षर) लंबा है।","sw.i.finger":"पुलिस अपराध स्थल के डीएनए की तुलना करती है। यहाँ हम {L} क्षारक (डीएनए के अक्षर) लंबा एक जीन पढ़ते हैं।","sw.i.sickle":"एक डॉक्टर बीटा-ग्लोबिन जीन देखते हैं, जो रक्त के लाल प्रोटीन का जीन है। हम {L} क्षारक (डीएनए के अक्षर) पढ़ते हैं।","sw.i.eye":"एक जीन आँखों का रंग तय करने में मदद करता है। वह {L} क्षारक (डीएनए के अक्षर) लंबा है।","sw.gene":"<b>जीन</b> डीएनए का एक टुकड़ा है जो 4 अक्षरों (A, T, G, C) में लिखा है। कोशिका इसकी प्रति एम-आरएनए में बनाती है, और <b>राइबोसोम</b> (एक नन्हा प्रोटीन बनाने वाला) इसे एक बार में 3 अक्षर पढ़ता है। हर 3 अक्षर (एक <b>कोडॉन</b>) एक अमीनो अम्ल जोड़ते हैं, जो प्रोटीन की एक ईंट है।","sw.cod":"{L} ÷ 3 = {c} कोडॉन। आखिरी कोडॉन का अर्थ है \"रुको\", इसलिए शृंखला में {c} − 1 = <b>{aa} अमीनो अम्ल</b> होते हैं।","sw.speed1":"राइबोसोम हर सेकंड {sp} अमीनो अम्ल जोड़ता है: {aa} ÷ {sp} = एक शृंखला के लिए <b>{s} s</b> (सेकंड)।","sw.speed":"राइबोसोम हर सेकंड {sp} अमीनो अम्ल जोड़ता है: {aa} ÷ {sp} = एक शृंखला के लिए <b>{s} s</b> (सेकंड)।","sw.m0":"कोई उत्परिवर्तन (डीएनए में बदलाव) नहीं: प्रोटीन सही बनता है।","sw.m0s":"सिकल सेल में कोडॉन 7 का एक अक्षर बदल जाता है (G A G से G T G बनता है)।","sw.sub":"एक <b>उत्परिवर्तन</b> अक्षर {k} बदल देता है। केवल कोडॉन {mc} बदलता है, इसलिए अधिक से अधिक 1 अमीनो अम्ल गलत होता है।","sw.sub7":"सिकल सेल में यही एक बदलाव लाल रक्त कणिकाओं को हँसिए जैसा मोड़ देता है। डॉक्टर इसकी जाँच कर सकते हैं।","sw.subX":"(सिकल सेल वाला बदलाव कोडॉन 7 में होता है।)","sw.add":"एक <b>उत्परिवर्तन</b> स्थान {k} पर एक अक्षर जोड़ देता है। उसके बाद का हर कोडॉन गलत पढ़ा जाता है (पठन-ढाँचा खिसक जाता है), इसलिए लगभग <b>{n}</b> अमीनो अम्ल गलत बनते हैं।","sw.del":"एक <b>उत्परिवर्तन</b> स्थान {k} से एक अक्षर हटा देता है। उसके बाद का हर कोडॉन गलत पढ़ा जाता है (पठन-ढाँचा खिसक जाता है), इसलिए लगभग <b>{n}</b> अमीनो अम्ल गलत बनते हैं।","sw.try":"करके देखिए: उत्परिवर्तन को +1 पर बदलिए और लाल \"उत्परिवर्तन\" निशान और उसके बाद की अमीनो अम्ल शृंखला को बदलते देखिए।",
  "t5":"उत्परिवर्तन पूरे गुणसूत्र भी बदल सकते हैं: एक खंड हट सकता है (विलोपन), दोहरा हो सकता है, उलट सकता है या दूसरे गुणसूत्र पर जा सकता है (स्थानांतरण), या संख्या बदल सकती है — असुगुणिता (एक गुणसूत्र ज़्यादा या कम, जैसे 21वें की त्रिसूत्रता) या बहुगुणिता (पूरे अतिरिक्त समुच्चय, गेहूँ जैसी फ़सलों में आम)। यहाँ का स्लाइडर जीन (बिंदु) उत्परिवर्तन करता है: एक क्षारक बदलना, जोड़ना या हटाना।",
  "t6":"अनुलेखन इकाई में उन्नायक (जहाँ आरएनए पॉलीमरेज़ जुड़ता है), संरचनात्मक जीन और समापक होते हैं; केवल साँचा रज्जुक (3′ → 5′) की प्रति बनती है। जीवाणु एक आरएनए पॉलीमरेज़ इस्तेमाल करते हैं; यूकैरियोट तीन (I: आर-आरएनए, II: एचएन-आरएनए, I⁠I⁠I: टी-आरएनए)। फिर एचएन-आरएनए का समबंधन (इंट्रॉन हटते हैं, एक्सॉन जुड़ते हैं), कैपिंग (5′ सिरे पर मिथाइल ग्वानोसीन) और टेलिंग (3′ सिरे पर 200–300 एडेनीन) होकर वह एम-आरएनए बनता है।",
  "t7":"स्थानांतरण: टी-आरएनए अनुकूलक है — उसका प्रतिकोडॉन कोडॉन से जुड़ता है और वह मेल खाता अमीनो अम्ल लाता है (ATP से आवेशित)। प्रारंभन: राइबोसोम आरंभ कोडॉन A U G (मेथिओनीन) पर जुड़ता है; दीर्घीकरण: राइबोसोम कोडॉन-दर-कोडॉन आगे बढ़ता है और पेप्टाइड बंध अमीनो अम्लों को जोड़ते हैं; समापन: U A A, U A G या U G A पर मोचन कारक शृंखला छोड़ देता है — यहाँ {aa} अमीनो अम्ल।",
  "t8":"तीन प्रकार के आरएनए साथ काम करते हैं: एम-आरएनए कूट लाता है, टी-आरएनए अमीनो अम्ल लाता है और आर-आरएनए राइबोसोम बनाता है (और पेप्टाइड बंध को उत्प्रेरित भी करता है)। डीएनए हिस्टोन अष्टक पर लिपटकर न्यूक्लियोसोम बनाता है, पर उसका कूट उसी तरह पढ़ा जाता है।",
  "q5":"एम-आरएनए का एक कोडॉन {c} है। उसे पढ़ने वाले टी-आरएनए का प्रतिकोडॉन क्या है?",
  "s5a":"प्रतिकोडॉन कोडॉन से क्षारक-दर-क्षारक जुड़ता है: A ↔ U, G ↔ C।",
  "q6":"एक जीन के एचएन-आरएनए में {e1}, {e2} और {e3} क्षारकों के तीन एक्सॉन और {i1} तथा {i2} क्षारकों के दो इंट्रॉन हैं। समबंधन के बाद एम-आरएनए का कूट भाग कितना लंबा है, और उसमें कितने कोडॉन हैं?",
  "s6a":"समबंधन इंट्रॉन ({i1} + {i2} क्षारक) हटाता है और एक्सॉन जोड़ता है।",
  "a6":"{m} क्षारक = {c} कोडॉन",
  "q7":"एक राइबोसोम {n} कोडॉन वाले एम-आरएनए का स्थानांतरण करता है, आरंभ कोडॉन A U G से समापन कोडॉन तक। शृंखला में कितने अमीनो अम्ल हैं, और कितने पेप्टाइड बंध उन्हें जोड़ते हैं?",
  "s7a":"समापन कोडॉन किसी अमीनो अम्ल का कूट नहीं है: {n} − 1 = {a} अमीनो अम्ल।",
  "s7b":"{a} अमीनो अम्लों की शृंखला में {a} − 1 = {b} पेप्टाइड बंध।",
  "a7":"{a} अमीनो अम्ल, {b} पेप्टाइड बंध",
  "name":"डीएनए और प्रोटीन संश्लेषण",
  "short":"3 क्षारक = 1 कोडॉन",
  "fsub":"डीएनए के 3 क्षारक = 1 कोडॉन = 1 अमीनो अम्ल; डीएनए → एम-आरएनए (अनुलेखन) → प्रोटीन (राइबोसोम पर स्थानांतरण); L = क्षारक, v = प्रति सेकंड अमीनो अम्ल",
  "idea":"जीन डीएनए का एक भाग है। उसके क्षारक एम-आरएनए में उतारे जाते हैं (A के साथ U, T के साथ A, G के साथ C), और राइबोसोम एम-आरएनए को तीन-तीन क्षारक (एक कोडॉन) करके पढ़ता है, हर कोडॉन पर एक अमीनो अम्ल जोड़ता है, जब तक समापन कोडॉन न आ जाए।",
  "p.L":"जीन की लंबाई (क्षारक)","p.mut":"उत्परिवर्तन (0 कोई नहीं, ↔1 बदलना, +1 जोड़ना, −1 हटाना)","p.k":"उत्परिवर्तन किस क्षारक पर","p.v":"राइबोसोम की गति (प्रति सेकंड अमीनो अम्ल)",
  "ex.insulin":"🦠 जीवाणुओं द्वारा इंसुलिन","ex.finger":"🔎 डीएनए फिंगरप्रिंटिंग","ex.sickle":"🩸 सिकल सेल उत्परिवर्तन","ex.eye":"👁️ आँखों का रंग",
  "v.c":"कोडॉन","v.aa":"अमीनो अम्ल","v.t":"एक शृंखला का समय","v.m":"उत्परिवर्तन का असर",
  "m.0":"कोई उत्परिवर्तन नहीं","m.sub":"कोडॉन {c}: 1 अमीनो अम्ल बदल सकता है","m.shift":"कोडॉन {c} से ढाँचा खिसका: ~{n} अमीनो अम्ल गलत",
  "t1":"जीन में {L} क्षारक हैं = 3-3 क्षारकों के {c} कोडॉन: {aa} अमीनो अम्ल और एक समापन कोडॉन।",
  "t2":"राइबोसोम प्रति सेकंड लगभग {v} अमीनो अम्ल जोड़ता है, इसलिए {aa} की एक शृंखला में लगभग {s} s लगते हैं।",
  "t3.insulin":"मानव इंसुलिन का जीन जीवाणुओं में डाला जाता है; वे वही आनुवंशिक कूट पढ़ते हैं और बड़े टैंकों में मानव इंसुलिन बनाते हैं, उन लोगों के लिए जिन्हें इसकी ज़रूरत है।",
  "t3.finger":"फिंगरप्रिंटिंग डीएनए के उन भागों की तुलना करती है जो हर व्यक्ति में अलग होते हैं (दोहराव जो प्रोटीन नहीं बनाते); मेल खाती पट्टियाँ नमूने को व्यक्ति से जोड़ती हैं।",
  "t3.sickle":"सिकल सेल एनीमिया में बीटा-ग्लोबिन जीन के कोडॉन 7 में एक क्षारक बदलता है: {c1} से {c2} बनता है, एक अमीनो अम्ल बदल जाता है और लाल रक्त कणिकाएँ हँसिए जैसी मुड़ सकती हैं। डॉक्टर इसकी जाँच कर सकते हैं।",
  "t3.eye":"कुछ जीन तय करते हैं कि परितारिका कितना भूरा वर्णक (मेलानिन) बनाए; डीएनए के छोटे अंतर से आँखें भूरी, हल्की भूरी या नीली होती हैं।",
  "t4.0":"पूछिए: एक क्षारक जोड़ना या हटाना, एक क्षारक बदलने से अधिक हानिकारक क्यों होता है?",
  "t4.sub":"क्षारक {k} बदलने से केवल कोडॉन {c} बदलता है: अधिकतम एक अमीनो अम्ल बदलता है (कभी कोई नहीं), पर एक भी प्रोटीन का आकार बदल सकता है।",
  "t4.shift":"क्षारक {k} जोड़ने या हटाने से कोडॉन {c} से पठन-ढाँचा खिसक जाता है: उसके बाद के लगभग {n} अमीनो अम्ल गलत बनते हैं।",
  "c.dna":"डीएनए","c.mrna":"एम-आरएनए","c.ribo":"राइबोसोम","c.chain":"अमीनो अम्ल शृंखला","c.start":"आरंभ","c.mut":"उत्परिवर्तन",
  "q1":"बोर्ड पर: {L} क्षारकों वाले जीन को एक राइबोसोम पढ़ता है जो प्रति सेकंड {v} अमीनो अम्ल जोड़ता है। कितने कोडॉन और अमीनो अम्ल हैं, और एक शृंखला में कितना समय लगता है?",
  "a1":"{c} कोडॉन, {aa} अमीनो अम्ल, लगभग {s} s",
  "q2":"डीएनए का साँचा रज्जुक {d} है। एम-आरएनए लिखिए और बताइए कि वह कितने अमीनो अम्लों का कूट है।",
  "s2a":"हर क्षारक की जोड़ी बनाइए: A → U, T → A, G → C, C → G","s2b":"एम-आरएनए = {m}",
  "a2":"{m}: 2 अमीनो अम्ल, फिर समापन कोडॉन",
  "q3":"एक प्रोटीन शृंखला में {N} अमीनो अम्ल हैं। समापन कोडॉन सहित कितने डीएनए क्षारक उसका कूट बनाते हैं?",
  "a3":"{b} क्षारक",
  "q4":"एक जीन में {C} कोडॉन हैं। कोडॉन {j} का एक क्षारक हट जाता है। लगभग कितने कोडॉन गलत पढ़े जाएँगे?",
  "s4a":"एक क्षारक हटने से पठन-ढाँचा खिसक जाता है: कोडॉन {j} से आगे हर कोडॉन गलत पढ़ा जाता है",
  "a4":"लगभग {n} कोडॉन (ढाँचा खिसकना)"
 },
 te:{
  "sw.i.insulin":"శాస్త్రవేత్తలు మానవ ఇన్సులిన్ జన్యువును బ్యాక్టీరియాలోకి ప్రవేశపెడతారు. ఆ జన్యువు పొడవు {L} క్షారాలు (డీఎన్ఏ అక్షరాలు).","sw.i.finger":"పోలీసులు నేర స్థలంలోని డీఎన్ఏను పోలుస్తారు. ఇక్కడ మనం {L} క్షారాల (డీఎన్ఏ అక్షరాల) పొడవున్న ఒక జన్యువును చదువుతాం.","sw.i.sickle":"ఒక వైద్యుడు బీటా-గ్లోబిన్ జన్యువును చూస్తారు, అది రక్తంలోని ఎర్ర ప్రోటీన్ జన్యువు. మనం {L} క్షారాలు (డీఎన్ఏ అక్షరాలు) చదువుతాం.","sw.i.eye":"ఒక జన్యువు కళ్ళ రంగును నిర్ణయించడంలో సహాయపడుతుంది. దాని పొడవు {L} క్షారాలు (డీఎన్ఏ అక్షరాలు).","sw.gene":"<b>జన్యువు</b> అంటే 4 అక్షరాలతో (A, T, G, C) రాసిన డీఎన్ఏ ముక్క. కణం దాన్ని ఎం-ఆర్ఎన్ఏ లోకి నకలు చేస్తుంది, <b>రైబోజోమ్</b> (ప్రోటీన్ తయారుచేసే చిన్న యంత్రం) దాన్ని ఒక్కసారికి 3 అక్షరాల చొప్పున చదువుతుంది. ప్రతి 3 అక్షరాలు (ఒక <b>కోడాన్</b>) ఒక అమైనో ఆమ్లాన్ని చేరుస్తాయి; అది ప్రోటీన్‌కు ఒక ఇటుక.","sw.cod":"{L} ÷ 3 = {c} కోడాన్లు. చివరిది \"ఆపు\" అని అర్థం, కాబట్టి గొలుసులో {c} − 1 = <b>{aa} అమైనో ఆమ్లాలు</b> ఉంటాయి.","sw.speed1":"రైబోజోమ్ సెకనుకు {sp} అమైనో ఆమ్లం చేరుస్తుంది: {aa} ÷ {sp} = ఒక గొలుసుకు <b>{s} s</b> (సెకన్లు).","sw.speed":"రైబోజోమ్ సెకనుకు {sp} అమైనో ఆమ్లాలు చేరుస్తుంది: {aa} ÷ {sp} = ఒక గొలుసుకు <b>{s} s</b> (సెకన్లు).","sw.m0":"ఉత్పరివర్తన (డీఎన్ఏలో మార్పు) లేదు: ప్రోటీన్ సరిగ్గా తయారవుతుంది.","sw.m0s":"సికిల్ సెల్‌లో కోడాన్ 7 లో ఒక అక్షరం మారుతుంది (G A G బదులు G T G).","sw.sub":"ఒక <b>ఉత్పరివర్తన</b> అక్షరం సంఖ్య {k} ను మారుస్తుంది. కోడాన్ సంఖ్య {mc} మాత్రమే మారుతుంది, కాబట్టి గరిష్ఠంగా 1 అమైనో ఆమ్లం తప్పవుతుంది.","sw.sub7":"సికిల్ సెల్‌లో ఆ ఒక్క మార్పే ఎర్ర రక్త కణాలను కొడవలి ఆకారంలో వంచుతుంది. వైద్యులు దీన్ని పరీక్షించగలరు.","sw.subX":"(సికిల్ సెల్ మార్పు కోడాన్ 7 లో ఉంటుంది.)","sw.add":"ఒక <b>ఉత్పరివర్తన</b> స్థానం {k} వద్ద ఒక అక్షరాన్ని చేరుస్తుంది. దాని తర్వాతి ప్రతి కోడాన్ తప్పుగా చదవబడుతుంది (చదివే చట్రం జరుగుతుంది), కాబట్టి దాదాపు <b>{n}</b> అమైనో ఆమ్లాలు తప్పుగా వస్తాయి.","sw.del":"ఒక <b>ఉత్పరివర్తన</b> స్థానం {k} వద్ద ఒక అక్షరాన్ని తీసివేస్తుంది. దాని తర్వాతి ప్రతి కోడాన్ తప్పుగా చదవబడుతుంది (చదివే చట్రం జరుగుతుంది), కాబట్టి దాదాపు <b>{n}</b> అమైనో ఆమ్లాలు తప్పుగా వస్తాయి.","sw.try":"ప్రయత్నించండి: ఉత్పరివర్తనను +1 కి మార్చి, ఎరుపు \"ఉత్పరివర్తన\" గుర్తు, దాని తర్వాతి అమైనో ఆమ్ల గొలుసు మారడం చూడండి.",
  "t5":"ఉత్పరివర్తనలు మొత్తం క్రోమోజోములనూ మార్చగలవు: ఒక ఖండం తొలగవచ్చు, రెట్టింపు కావచ్చు, తలక్రిందులు కావచ్చు లేదా వేరే క్రోమోజోమ్‌కు వెళ్ళవచ్చు (స్థానాంతరణ), లేదా సంఖ్య మారవచ్చు — అసమస్థితికత (ఒక క్రోమోజోమ్ ఎక్కువ లేదా తక్కువ, 21వ త్రిసమాంగతలాగా) లేదా బహుస్థితికత (మొత్తం అదనపు సమితులు, గోధుమ వంటి పంటల్లో సాధారణం). ఇక్కడి స్లైడర్ జన్యు (బిందు) ఉత్పరివర్తనలు చేస్తుంది: ఒక క్షారం మార్పు, చేర్పు లేదా తొలగింపు.",
  "t6":"అనులేఖన ప్రమాణంలో ప్రమోటర్ (ఆర్‌ఎన్‌ఏ పాలిమరేజ్ అతుక్కునే చోటు), నిర్మాణాత్మక జన్యువు, టెర్మినేటర్ ఉంటాయి; మూస పోగు (3′ → 5′) మాత్రమే నకలు అవుతుంది. బ్యాక్టీరియా ఒకే ఆర్‌ఎన్‌ఏ పాలిమరేజ్ వాడుతాయి; యూకేరియోట్లు మూడు (I: ఆర్-ఆర్‌ఎన్‌ఏ, II: హెచ్‌ఎన్-ఆర్‌ఎన్‌ఏ, I⁠I⁠I: టి-ఆర్‌ఎన్‌ఏ). తర్వాత హెచ్‌ఎన్-ఆర్‌ఎన్‌ఏకు స్ప్లైసింగ్ (ఇంట్రాన్లు తొలగి, ఎక్సాన్లు కలుస్తాయి), కేపింగ్ (5′ చివర మిథైల్ గ్వానోసిన్), టెయిలింగ్ (3′ చివర 200–300 అడినిన్లు) జరిగి అది ఎం-ఆర్‌ఎన్‌ఏ అవుతుంది.",
  "t7":"అనువాదం: టి-ఆర్‌ఎన్‌ఏ అనుకూలకం — దాని ప్రతికోడాన్ కోడాన్‌తో జతకడుతుంది, సరిపోయే అమైనో ఆమ్లాన్ని తెస్తుంది (ATP తో ఆవేశితం). ప్రారంభం: రైబోసోమ్ ఆరంభ కోడాన్ A U G (మిథియోనిన్) వద్ద కూడుతుంది; పొడిగింపు: రైబోసోమ్ కోడాన్ తర్వాత కోడాన్ కదులుతూ పెప్టైడ్ బంధాలతో అమైనో ఆమ్లాలను కలుపుతుంది; ముగింపు: U A A, U A G లేదా U G A వద్ద విడుదల కారకం గొలుసును విడుస్తుంది — ఇక్కడ {aa} అమైనో ఆమ్లాలు.",
  "t8":"మూడు రకాల ఆర్‌ఎన్‌ఏ కలిసి పనిచేస్తాయి: ఎం-ఆర్‌ఎన్‌ఏ సంకేతాన్ని తెస్తుంది, టి-ఆర్‌ఎన్‌ఏ అమైనో ఆమ్లాలను తెస్తుంది, ఆర్-ఆర్‌ఎన్‌ఏ రైబోసోమ్‌ను నిర్మిస్తుంది (పెప్టైడ్ బంధాన్ని ఉత్ప్రేరకం కూడా చేస్తుంది). డీఎన్‌ఏ హిస్టోన్ అష్టకాలపై చుట్టుకుని న్యూక్లియోసోములుగా ఉంటుంది, కానీ సంకేతం అలాగే చదవబడుతుంది.",
  "q5":"ఒక ఎం-ఆర్‌ఎన్‌ఏ కోడాన్ {c}. దానిని చదివే టి-ఆర్‌ఎన్‌ఏ ప్రతికోడాన్ ఏమిటి?",
  "s5a":"ప్రతికోడాన్ కోడాన్‌తో క్షారం తర్వాత క్షారం జతకడుతుంది: A ↔ U, G ↔ C.",
  "q6":"ఒక జన్యువు హెచ్‌ఎన్-ఆర్‌ఎన్‌ఏలో {e1}, {e2}, {e3} క్షారాల మూడు ఎక్సాన్లు, {i1}, {i2} క్షారాల రెండు ఇంట్రాన్లు ఉన్నాయి. స్ప్లైసింగ్ తర్వాత ఎం-ఆర్‌ఎన్‌ఏ సంకేత భాగం పొడవు ఎంత, అందులో ఎన్ని కోడాన్లు?",
  "s6a":"స్ప్లైసింగ్ ఇంట్రాన్లను ({i1} + {i2} క్షారాలు) తొలగించి ఎక్సాన్లను కలుపుతుంది.",
  "a6":"{m} క్షారాలు = {c} కోడాన్లు",
  "q7":"ఒక రైబోసోమ్ {n} కోడాన్ల ఎం-ఆర్‌ఎన్‌ఏను ఆరంభ కోడాన్ A U G నుండి ముగింపు కోడాన్ వరకు అనువదిస్తుంది. గొలుసులో ఎన్ని అమైనో ఆమ్లాలు, వాటిని ఎన్ని పెప్టైడ్ బంధాలు కలుపుతాయి?",
  "s7a":"ముగింపు కోడాన్ ఏ అమైనో ఆమ్లానికీ సంకేతం కాదు: {n} − 1 = {a} అమైనో ఆమ్లాలు.",
  "s7b":"{a} అమైనో ఆమ్లాల గొలుసులో {a} − 1 = {b} పెప్టైడ్ బంధాలు.",
  "a7":"{a} అమైనో ఆమ్లాలు, {b} పెప్టైడ్ బంధాలు",
  "name":"డీఎన్ఏ, ప్రోటీన్ సంశ్లేషణ",
  "short":"3 క్షారాలు = 1 కోడాన్",
  "fsub":"డీఎన్ఏ లోని 3 క్షారాలు = 1 కోడాన్ = 1 అమైనో ఆమ్లం; డీఎన్ఏ → ఎం-ఆర్ఎన్ఏ (అనులేఖనం) → ప్రోటీన్ (రైబోజోమ్ వద్ద అనువాదం); L = క్షారాలు, v = సెకనుకు అమైనో ఆమ్లాలు",
  "idea":"జన్యువు డీఎన్ఏలోని ఒక భాగం. దాని క్షారాలు ఎం-ఆర్ఎన్ఏ లోకి నకలు అవుతాయి (A తో U, T తో A, G తో C), రైబోజోమ్ ఎం-ఆర్ఎన్ఏను మూడేసి క్షారాలుగా (ఒక కోడాన్) చదువుతూ, ఆపే కోడాన్ వచ్చే వరకు ప్రతి కోడాన్‌కు ఒక అమైనో ఆమ్లాన్ని కలుపుతుంది.",
  "p.L":"జన్యువు పొడవు (క్షారాలు)","p.mut":"ఉత్పరివర్తన (0 లేదు, ↔1 మార్పు, +1 చేర్చడం, −1 తీసివేయడం)","p.k":"ఉత్పరివర్తన ఉన్న క్షార సంఖ్య","p.v":"రైబోజోమ్ వేగం (సెకనుకు అమైనో ఆమ్లాలు)",
  "ex.insulin":"🦠 బ్యాక్టీరియా తయారుచేసే ఇన్సులిన్","ex.finger":"🔎 డీఎన్ఏ వేలిముద్రలు","ex.sickle":"🩸 సికిల్ సెల్ ఉత్పరివర్తన","ex.eye":"👁️ కళ్ళ రంగు",
  "v.c":"కోడాన్లు","v.aa":"అమైనో ఆమ్లాలు","v.t":"ఒక గొలుసుకు సమయం","v.m":"ఉత్పరివర్తన ప్రభావం",
  "m.0":"ఉత్పరివర్తన లేదు","m.sub":"కోడాన్ {c}: 1 అమైనో ఆమ్లం మారవచ్చు","m.shift":"కోడాన్ {c} నుండి చట్రం జరిగింది: ~{n} అమైనో ఆమ్లాలు తప్పు",
  "t1":"జన్యువులో {L} క్షారాలు = మూడేసి క్షారాల {c} కోడాన్లు: {aa} అమైనో ఆమ్లాలు, ఒక ఆపే కోడాన్.",
  "t2":"రైబోజోమ్ సెకనుకు సుమారు {v} అమైనో ఆమ్లాలు కలుపుతుంది, కాబట్టి {aa} గల ఒక గొలుసుకు సుమారు {s} s పడుతుంది.",
  "t3.insulin":"మానవ ఇన్సులిన్ జన్యువును బ్యాక్టీరియాలోకి ప్రవేశపెడతారు; అవి అదే జన్యు సంకేతాన్ని చదివి పెద్ద ట్యాంకుల్లో మానవ ఇన్సులిన్ తయారుచేస్తాయి, అవసరమైన వారి కోసం.",
  "t3.finger":"వేలిముద్ర పరీక్ష వ్యక్తికీ వ్యక్తికీ మారే డీఎన్ఏ భాగాలను (ప్రోటీన్ తయారుచేయని పునరావృతాలు) పోలుస్తుంది; సరిపోయే పట్టీలు నమూనాను వ్యక్తికి కలుపుతాయి.",
  "t3.sickle":"సికిల్ సెల్ రక్తహీనతలో బీటా-గ్లోబిన్ జన్యువు కోడాన్ 7 లో ఒక క్షారం మారుతుంది: {c1} బదులు {c2}, ఒక అమైనో ఆమ్లం మారి ఎర్ర రక్త కణాలు కొడవలి ఆకారంలో వంగవచ్చు. డాక్టర్లు దీన్ని పరీక్షించగలరు.",
  "t3.eye":"కొన్ని జన్యువులు కనుపాప ఎంత గోధుమ వర్ణకం (మెలనిన్) తయారుచేయాలో నిర్ణయిస్తాయి; డీఎన్ఏ లో చిన్న తేడాలు గోధుమ, లేత గోధుమ లేదా నీలి కళ్ళను ఇస్తాయి.",
  "t4.0":"అడగండి: ఒక క్షారాన్ని మార్చడం కంటే ఒక క్షారాన్ని చేర్చడం లేదా తీసివేయడం ఎందుకు ఎక్కువ హాని చేస్తుంది?",
  "t4.sub":"క్షారం {k} మార్చితే కోడాన్ {c} మాత్రమే మారుతుంది: గరిష్ఠంగా ఒక అమైనో ఆమ్లం మారుతుంది (కొన్నిసార్లు ఏదీ కాదు), కానీ ఒక్కటైనా ప్రోటీన్ ఆకారాన్ని మార్చగలదు.",
  "t4.shift":"క్షారం {k} చేర్చినా తీసినా కోడాన్ {c} నుండి చదివే చట్రం జరుగుతుంది: తర్వాతి సుమారు {n} అమైనో ఆమ్లాలు తప్పుగా వస్తాయి.",
  "c.dna":"డీఎన్ఏ","c.mrna":"ఎం-ఆర్ఎన్ఏ","c.ribo":"రైబోజోమ్","c.chain":"అమైనో ఆమ్ల గొలుసు","c.start":"ప్రారంభం","c.mut":"ఉత్పరివర్తన",
  "q1":"బోర్డుపై: {L} క్షారాల జన్యువును సెకనుకు {v} అమైనో ఆమ్లాలు కలిపే రైబోజోమ్ చదువుతుంది. ఎన్ని కోడాన్లు, అమైనో ఆమ్లాలు ఉన్నాయి, ఒక గొలుసుకు ఎంత సమయం పడుతుంది?",
  "a1":"{c} కోడాన్లు, {aa} అమైనో ఆమ్లాలు, సుమారు {s} s",
  "q2":"డీఎన్ఏ మూస పోగు {d}. ఎం-ఆర్ఎన్ఏ రాసి, అది ఎన్ని అమైనో ఆమ్లాలకు సంకేతమో చెప్పండి.",
  "s2a":"ప్రతి క్షారానికి జత: A → U, T → A, G → C, C → G","s2b":"ఎం-ఆర్ఎన్ఏ = {m}",
  "a2":"{m}: 2 అమైనో ఆమ్లాలు, తర్వాత ఆపే కోడాన్",
  "q3":"ఒక ప్రోటీన్ గొలుసులో {N} అమైనో ఆమ్లాలు ఉన్నాయి. ఆపే కోడాన్‌తో కలిపి దానికి ఎన్ని డీఎన్ఏ క్షారాలు సంకేతమిస్తాయి?",
  "a3":"{b} క్షారాలు",
  "q4":"ఒక జన్యువులో {C} కోడాన్లు ఉన్నాయి. కోడాన్ {j} లో ఒక క్షారం తొలగిపోయింది. సుమారు ఎన్ని కోడాన్లు తప్పుగా చదవబడతాయి?",
  "s4a":"ఒక క్షారం తొలగితే చదివే చట్రం జరుగుతుంది: కోడాన్ {j} నుండి ప్రతి కోడాన్ తప్పుగా చదవబడుతుంది",
  "a4":"సుమారు {n} కోడాన్లు (చట్రం జరగడం)"
 },
 ta:{
  "sw.i.insulin":"அறிவியலாளர்கள் மனித இன்சுலின் மரபணுவைப் பாக்டீரியாவுக்குள் செலுத்துகிறார்கள். அந்த மரபணுவின் நீளம் {L} காரங்கள் (டிஎன்ஏ எழுத்துகள்).","sw.i.finger":"காவல்துறை குற்றம் நடந்த இடத்தின் டிஎன்ஏவை ஒப்பிடுகிறது. இங்கே நாம் படிக்கும் மரபணுவின் நீளம் {L} காரங்கள் (டிஎன்ஏ எழுத்துகள்).","sw.i.sickle":"ஒரு மருத்துவர் பீட்டா-குளோபின் மரபணுவைப் பார்க்கிறார்; அது இரத்தத்தின் சிவப்புப் புரதத்துக்கான மரபணு. நாம் {L} காரங்களை (டிஎன்ஏ எழுத்துகள்) படிக்கிறோம்.","sw.i.eye":"ஒரு மரபணு கண்ணின் நிறத்தைத் தீர்மானிக்க உதவுகிறது. அதன் நீளம் {L} காரங்கள் (டிஎன்ஏ எழுத்துகள்).","sw.gene":"<b>மரபணு</b> என்பது 4 எழுத்துகளில் (A, T, G, C) எழுதப்பட்ட டிஎன்ஏவின் ஒரு துண்டு. செல் அதை எம்-ஆர்என்ஏவாக நகலெடுக்கிறது; <b>ரைபோசோம்</b> (புரதம் கட்டும் ஒரு சிறிய அமைப்பு) அதை ஒரு முறைக்கு 3 எழுத்துகளாகப் படிக்கிறது. ஒவ்வொரு 3 எழுத்தும் (ஒரு <b>கோடான்</b>) ஓர் அமினோ அமிலத்தைச் சேர்க்கிறது; அது புரதத்தின் ஒரு கட்டுமானக் கல்.","sw.cod":"{L} ÷ 3 = {c} கோடான்கள். கடைசி கோடான் \"நிறுத்து\" என்று பொருள், எனவே சங்கிலியில் {c} − 1 = <b>{aa} அமினோ அமிலங்கள்</b> உள்ளன.","sw.speed1":"ரைபோசோம் வினாடிக்கு {sp} அமினோ அமிலத்தைச் சேர்க்கிறது: {aa} ÷ {sp} = ஒரு சங்கிலிக்கு <b>{s} s</b> (வினாடிகள்).","sw.speed":"ரைபோசோம் வினாடிக்கு {sp} அமினோ அமிலங்களைச் சேர்க்கிறது: {aa} ÷ {sp} = ஒரு சங்கிலிக்கு <b>{s} s</b> (வினாடிகள்).","sw.m0":"சடுதி மாற்றம் (டிஎன்ஏவில் மாற்றம்) இல்லை: புரதம் சரியாக உருவாகிறது.","sw.m0s":"அரிவாள் செல் நோயில் கோடான் 7 இல் ஓர் எழுத்து மாறுகிறது (G A G என்பது G T G ஆகிறது).","sw.sub":"ஒரு <b>சடுதி மாற்றம்</b> எழுத்து எண் {k} ஐ மாற்றுகிறது. கோடான் எண் {mc} மட்டுமே மாறுகிறது, எனவே அதிகபட்சம் 1 அமினோ அமிலம் தவறாகும்.","sw.sub7":"அரிவாள் செல் நோயில் அந்த ஒரே மாற்றம் சிவப்பணுக்களை அரிவாள் வடிவில் வளைக்கிறது. மருத்துவர்கள் இதைச் சோதிக்க முடியும்.","sw.subX":"(அரிவாள் செல் மாற்றம் கோடான் 7 இல் உள்ளது.)","sw.add":"ஒரு <b>சடுதி மாற்றம்</b> இடம் {k} இல் ஓர் எழுத்தைச் சேர்க்கிறது. அதற்குப் பின் உள்ள ஒவ்வொரு கோடானும் தவறாகப் படிக்கப்படுகிறது (படிக்கும் சட்டம் நகர்கிறது), எனவே சுமார் <b>{n}</b> அமினோ அமிலங்கள் தவறாக வருகின்றன.","sw.del":"ஒரு <b>சடுதி மாற்றம்</b> இடம் {k} இல் ஓர் எழுத்தை நீக்குகிறது. அதற்குப் பின் உள்ள ஒவ்வொரு கோடானும் தவறாகப் படிக்கப்படுகிறது (படிக்கும் சட்டம் நகர்கிறது), எனவே சுமார் <b>{n}</b> அமினோ அமிலங்கள் தவறாக வருகின்றன.","sw.try":"முயன்று பாருங்கள்: சடுதி மாற்றத்தை +1 என மாற்றி, சிவப்பு \"சடுதி மாற்றம்\" குறியும் அதற்குப் பின் உள்ள அமினோ அமிலச் சங்கிலியும் மாறுவதைப் பாருங்கள்.",
  "t5":"சடுதிமாற்றங்கள் முழுக் குரோமோசோம்களையும் மாற்றலாம்: ஒரு துண்டு நீங்கலாம், இரட்டிக்கலாம், தலைகீழாகலாம் அல்லது வேறு குரோமோசோமுக்குச் செல்லலாம் (இடமாற்றம்), அல்லது எண்ணிக்கை மாறலாம் — பிறழ்மடியம் (ஒரு குரோமோசோம் கூடுதல் அல்லது குறைவு, 21இன் மும்மை போல) அல்லது பன்மடியம் (முழுக் கூடுதல் தொகுப்புகள், கோதுமை போன்ற பயிர்களில் பொதுவானது). இங்குள்ள நழுவி மரபணு (புள்ளி) சடுதிமாற்றங்களைச் செய்கிறது: ஒரு காரம் மாற்றம், சேர்ப்பு அல்லது நீக்கம்.",
  "t6":"படியெடுத்தல் அலகில் ஊக்கி (ஆர்என்ஏ பாலிமரேஸ் ஒட்டும் இடம்), அமைப்பு மரபணு, முடிவி உள்ளன; வார்ப்பு இழை (3′ → 5′) மட்டுமே நகலெடுக்கப்படுகிறது. பாக்டீரியா ஒரு ஆர்என்ஏ பாலிமரேஸைப் பயன்படுத்துகின்றன; யூகேரியோட்டுகள் மூன்று (I: ஆர்-ஆர்என்ஏ, II: ஹெச்என்-ஆர்என்ஏ, I⁠I⁠I: டி-ஆர்என்ஏ). பின் ஹெச்என்-ஆர்என்ஏ இணைப்பாக்கம் (இன்ட்ரான்கள் நீக்கம், எக்ஸான்கள் இணைப்பு), மூடியிடுதல் (5′ முனையில் மெத்தில் குவானோசின்), வாலிடுதல் (3′ முனையில் 200–300 அடினைன்கள்) பெற்று எம்-ஆர்என்ஏ ஆகிறது.",
  "t7":"மொழிபெயர்ப்பு: டி-ஆர்என்ஏ இணைப்பி — அதன் எதிர்க்கோடான் கோடானுடன் இணைகிறது, பொருந்தும் அமினோ அமிலத்தைக் கொண்டுவருகிறது (ATP மூலம் ஏற்றப்பட்டது). தொடக்கம்: ரைபோசோம் தொடக்கக் கோடான் A U G (மெத்தியோனின்) மீது கூடுகிறது; நீட்சி: ரைபோசோம் கோடான் கோடானாக நகர பெப்டைடு பிணைப்புகள் அமினோ அமிலங்களை இணைக்கின்றன; முடிவு: U A A, U A G அல்லது U G A இல் விடுவிப்புக் காரணி சங்கிலியை விடுவிக்கிறது — இங்கே {aa} அமினோ அமிலங்கள்.",
  "t8":"மூன்று வகை ஆர்என்ஏ சேர்ந்து வேலை செய்கின்றன: எம்-ஆர்என்ஏ குறியீட்டைக் கொண்டுவருகிறது, டி-ஆர்என்ஏ அமினோ அமிலங்களைக் கொண்டுவருகிறது, ஆர்-ஆர்என்ஏ ரைபோசோமை அமைக்கிறது (பெப்டைடு பிணைப்பை வினையூக்கவும் செய்கிறது). டிஎன்ஏ ஹிஸ்டோன் எண்மங்களைச் சுற்றி நியூக்ளியோசோம்களாக உள்ளது, ஆனால் குறியீடு அதே வழியில் படிக்கப்படுகிறது.",
  "q5":"ஒரு எம்-ஆர்என்ஏ கோடான் {c}. அதைப் படிக்கும் டி-ஆர்என்ஏவின் எதிர்க்கோடான் என்ன?",
  "s5a":"எதிர்க்கோடான் கோடானுடன் காரம் காரமாக இணைகிறது: A ↔ U, G ↔ C.",
  "q6":"ஒரு மரபணுவின் ஹெச்என்-ஆர்என்ஏவில் {e1}, {e2}, {e3} காரங்களின் மூன்று எக்ஸான்களும் {i1}, {i2} காரங்களின் இரண்டு இன்ட்ரான்களும் உள்ளன. இணைப்பாக்கத்துக்குப் பின் எம்-ஆர்என்ஏவின் குறியீட்டுப் பகுதி எவ்வளவு நீளம், அதில் எத்தனை கோடான்கள்?",
  "s6a":"இணைப்பாக்கம் இன்ட்ரான்களை ({i1} + {i2} காரங்கள்) நீக்கி எக்ஸான்களை இணைக்கிறது.",
  "a6":"{m} காரங்கள் = {c} கோடான்கள்",
  "q7":"ஒரு ரைபோசோம் {n} கோடான்கள் கொண்ட எம்-ஆர்என்ஏவைத் தொடக்கக் கோடான் A U G இலிருந்து முடிவுக் கோடான் வரை மொழிபெயர்க்கிறது. சங்கிலியில் எத்தனை அமினோ அமிலங்கள், எத்தனை பெப்டைடு பிணைப்புகள்?",
  "s7a":"முடிவுக் கோடான் எந்த அமினோ அமிலத்துக்கும் குறியீடு அல்ல: {n} − 1 = {a} அமினோ அமிலங்கள்.",
  "s7b":"{a} அமினோ அமிலங்களின் சங்கிலியில் {a} − 1 = {b} பெப்டைடு பிணைப்புகள்.",
  "a7":"{a} அமினோ அமிலங்கள், {b} பெப்டைடு பிணைப்புகள்",
  "name":"டிஎன்ஏ மற்றும் புரதச் சேர்க்கை",
  "short":"3 காரங்கள் = 1 கோடான்",
  "fsub":"டிஎன்ஏவின் 3 காரங்கள் = 1 கோடான் = 1 அமினோ அமிலம்; டிஎன்ஏ → எம்-ஆர்என்ஏ (படியெடுத்தல்) → புரதம் (ரைபோசோமில் மொழிபெயர்ப்பு); L = காரங்கள், v = வினாடிக்கு அமினோ அமிலங்கள்",
  "idea":"மரபணு என்பது டிஎன்ஏவின் ஒரு பகுதி. அதன் காரங்கள் எம்-ஆர்என்ஏவில் படியெடுக்கப்படுகின்றன (A உடன் U, T உடன் A, G உடன் C); ரைபோசோம் எம்-ஆர்என்ஏவை மூன்று மூன்று காரங்களாக (ஒரு கோடான்) படித்து, நிறுத்தக் கோடான் வரும்வரை ஒவ்வொரு கோடானுக்கும் ஓர் அமினோ அமிலத்தைச் சேர்க்கிறது.",
  "p.L":"மரபணு நீளம் (காரங்கள்)","p.mut":"சடுதி மாற்றம் (0 இல்லை, ↔1 மாற்றம், +1 சேர்த்தல், −1 நீக்குதல்)","p.k":"சடுதி மாற்றம் உள்ள கார எண்","p.v":"ரைபோசோம் வேகம் (வினாடிக்கு அமினோ அமிலங்கள்)",
  "ex.insulin":"🦠 பாக்டீரியா உருவாக்கும் இன்சுலின்","ex.finger":"🔎 டிஎன்ஏ விரல்ரேகை","ex.sickle":"🩸 அரிவாள் செல் சடுதி மாற்றம்","ex.eye":"👁️ கண் நிறம்",
  "v.c":"கோடான்கள்","v.aa":"அமினோ அமிலங்கள்","v.t":"ஒரு சங்கிலிக்கான நேரம்","v.m":"சடுதி மாற்ற விளைவு",
  "m.0":"சடுதி மாற்றம் இல்லை","m.sub":"கோடான் {c}: 1 அமினோ அமிலம் மாறலாம்","m.shift":"கோடான் {c} இலிருந்து சட்டம் நகர்ந்தது: ~{n} அமினோ அமிலங்கள் தவறு",
  "t1":"மரபணுவில் {L} காரங்கள் = மூன்று மூன்று காரங்களான {c} கோடான்கள்: {aa} அமினோ அமிலங்களும் ஒரு நிறுத்தக் கோடானும்.",
  "t2":"ரைபோசோம் வினாடிக்குச் சுமார் {v} அமினோ அமிலங்களைச் சேர்க்கிறது, எனவே {aa} கொண்ட ஒரு சங்கிலிக்குச் சுமார் {s} s ஆகும்.",
  "t3.insulin":"மனித இன்சுலின் மரபணு பாக்டீரியாவுக்குள் செலுத்தப்படுகிறது; அவை அதே மரபுக் குறியீட்டைப் படித்து, தேவைப்படுவோருக்காகப் பெரிய தொட்டிகளில் மனித இன்சுலினை உருவாக்குகின்றன.",
  "t3.finger":"விரல்ரேகைச் சோதனை ஆளுக்கு ஆள் மாறும் டிஎன்ஏ பகுதிகளை (புரதம் உருவாக்காத மீள்வரிசைகள்) ஒப்பிடுகிறது; பொருந்தும் பட்டைகள் மாதிரியை ஒருவருடன் இணைக்கின்றன.",
  "t3.sickle":"அரிவாள் செல் இரத்தசோகையில் பீட்டா-குளோபின் மரபணுவின் கோடான் 7 இல் ஒரு காரம் மாறுகிறது: {c1} என்பது {c2} ஆகிறது, ஓர் அமினோ அமிலம் மாறி, சிவப்பணுக்கள் அரிவாள் வடிவில் வளையலாம். மருத்துவர்கள் இதைச் சோதிக்க முடியும்.",
  "t3.eye":"சில மரபணுக்கள் கருவிழி எவ்வளவு பழுப்பு நிறமி (மெலனின்) உருவாக்கும் என்பதைக் கட்டுப்படுத்துகின்றன; டிஎன்ஏவின் சிறு வேறுபாடுகள் பழுப்பு, வெளிர் பழுப்பு அல்லது நீலக் கண்களைத் தருகின்றன.",
  "t4.0":"கேளுங்கள்: ஒரு காரத்தை மாற்றுவதைவிட ஒரு காரத்தைச் சேர்ப்பது அல்லது நீக்குவது ஏன் அதிகத் தீங்கு செய்கிறது?",
  "t4.sub":"காரம் {k} ஐ மாற்றினால் கோடான் {c} மட்டுமே மாறும்: அதிகபட்சம் ஓர் அமினோ அமிலம் மாறும் (சில நேரம் எதுவும் இல்லை), ஆனால் ஒன்றே புரதத்தின் வடிவத்தை மாற்றலாம்.",
  "t4.shift":"காரம் {k} ஐச் சேர்த்தாலோ நீக்கினாலோ கோடான் {c} இலிருந்து வாசிப்புச் சட்டம் நகர்கிறது: அதன் பின் சுமார் {n} அமினோ அமிலங்கள் தவறாக வருகின்றன.",
  "c.dna":"டிஎன்ஏ","c.mrna":"எம்-ஆர்என்ஏ","c.ribo":"ரைபோசோம்","c.chain":"அமினோ அமிலச் சங்கிலி","c.start":"தொடக்கம்","c.mut":"சடுதி மாற்றம்",
  "q1":"பலகையில்: {L} காரங்கள் கொண்ட மரபணுவை வினாடிக்கு {v} அமினோ அமிலங்களைச் சேர்க்கும் ரைபோசோம் படிக்கிறது. எத்தனை கோடான்கள், அமினோ அமிலங்கள்? ஒரு சங்கிலிக்கு எவ்வளவு நேரம்?",
  "a1":"{c} கோடான்கள், {aa} அமினோ அமிலங்கள், சுமார் {s} s",
  "q2":"டிஎன்ஏ வார்ப்பு இழை {d}. எம்-ஆர்என்ஏவை எழுதி, அது எத்தனை அமினோ அமிலங்களுக்குக் குறியீடு என்று கூறுக.",
  "s2a":"ஒவ்வொரு காரத்துக்கும் இணை: A → U, T → A, G → C, C → G","s2b":"எம்-ஆர்என்ஏ = {m}",
  "a2":"{m}: 2 அமினோ அமிலங்கள், பின் நிறுத்தக் கோடான்",
  "q3":"ஒரு புரதச் சங்கிலியில் {N} அமினோ அமிலங்கள் உள்ளன. நிறுத்தக் கோடான் உட்பட எத்தனை டிஎன்ஏ காரங்கள் அதற்குக் குறியீடு தருகின்றன?",
  "a3":"{b} காரங்கள்",
  "q4":"ஒரு மரபணுவில் {C} கோடான்கள் உள்ளன. கோடான் {j} இல் ஒரு காரம் நீக்கப்படுகிறது. சுமார் எத்தனை கோடான்கள் தவறாகப் படிக்கப்படும்?",
  "s4a":"ஒரு காரம் நீங்கினால் வாசிப்புச் சட்டம் நகர்கிறது: கோடான் {j} முதல் ஒவ்வொரு கோடானும் தவறாகப் படிக்கப்படுகிறது",
  "a4":"சுமார் {n} கோடான்கள் (சட்டம் நகர்தல்)"
 },
 kn:{
  "sw.i.insulin":"ವಿಜ್ಞಾನಿಗಳು ಮಾನವ ಇನ್ಸುಲಿನ್ ಜೀನ್ ಅನ್ನು ಬ್ಯಾಕ್ಟೀರಿಯಾಗೆ ಸೇರಿಸುತ್ತಾರೆ. ಆ ಜೀನ್‌ನ ಉದ್ದ {L} ಪ್ರತ್ಯಾಮ್ಲಗಳು (ಡಿಎನ್‌ಎ ಅಕ್ಷರಗಳು).","sw.i.finger":"ಪೊಲೀಸರು ಅಪರಾಧ ಸ್ಥಳದ ಡಿಎನ್‌ಎ ಅನ್ನು ಹೋಲಿಸುತ್ತಾರೆ. ಇಲ್ಲಿ ನಾವು ಓದುವ ಜೀನ್‌ನ ಉದ್ದ {L} ಪ್ರತ್ಯಾಮ್ಲಗಳು (ಡಿಎನ್‌ಎ ಅಕ್ಷರಗಳು).","sw.i.sickle":"ಒಬ್ಬ ವೈದ್ಯರು ಬೀಟಾ-ಗ್ಲೋಬಿನ್ ಜೀನ್ ಅನ್ನು ನೋಡುತ್ತಾರೆ; ಅದು ರಕ್ತದ ಕೆಂಪು ಪ್ರೋಟೀನ್‌ನ ಜೀನ್. ನಾವು {L} ಪ್ರತ್ಯಾಮ್ಲಗಳನ್ನು (ಡಿಎನ್‌ಎ ಅಕ್ಷರಗಳು) ಓದುತ್ತೇವೆ.","sw.i.eye":"ಒಂದು ಜೀನ್ ಕಣ್ಣಿನ ಬಣ್ಣ ನಿರ್ಧರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಅದರ ಉದ್ದ {L} ಪ್ರತ್ಯಾಮ್ಲಗಳು (ಡಿಎನ್‌ಎ ಅಕ್ಷರಗಳು).","sw.gene":"<b>ಜೀನ್</b> ಎಂದರೆ 4 ಅಕ್ಷರಗಳಲ್ಲಿ (A, T, G, C) ಬರೆದ ಡಿಎನ್‌ಎಯ ಒಂದು ತುಂಡು. ಜೀವಕೋಶ ಅದನ್ನು ಎಂ-ಆರ್‌ಎನ್‌ಎಗೆ ನಕಲು ಮಾಡುತ್ತದೆ; <b>ರೈಬೋಸೋಮ್</b> (ಪ್ರೋಟೀನ್ ಕಟ್ಟುವ ಪುಟ್ಟ ಯಂತ್ರ) ಅದನ್ನು ಒಮ್ಮೆಗೆ 3 ಅಕ್ಷರಗಳಂತೆ ಓದುತ್ತದೆ. ಪ್ರತಿ 3 ಅಕ್ಷರಗಳು (ಒಂದು <b>ಕೋಡಾನ್</b>) ಒಂದು ಅಮೈನೋ ಆಮ್ಲವನ್ನು ಸೇರಿಸುತ್ತವೆ; ಅದು ಪ್ರೋಟೀನ್‌ನ ಒಂದು ಇಟ್ಟಿಗೆ.","sw.cod":"{L} ÷ 3 = {c} ಕೋಡಾನ್‌ಗಳು. ಕೊನೆಯದರ ಅರ್ಥ \"ನಿಲ್ಲಿಸು\", ಆದ್ದರಿಂದ ಸರಪಳಿಯಲ್ಲಿ {c} − 1 = <b>{aa} ಅಮೈನೋ ಆಮ್ಲಗಳು</b> ಇರುತ್ತವೆ.","sw.speed1":"ರೈಬೋಸೋಮ್ ಸೆಕೆಂಡಿಗೆ {sp} ಅಮೈನೋ ಆಮ್ಲ ಸೇರಿಸುತ್ತದೆ: {aa} ÷ {sp} = ಒಂದು ಸರಪಳಿಗೆ <b>{s} s</b> (ಸೆಕೆಂಡುಗಳು).","sw.speed":"ರೈಬೋಸೋಮ್ ಸೆಕೆಂಡಿಗೆ {sp} ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ: {aa} ÷ {sp} = ಒಂದು ಸರಪಳಿಗೆ <b>{s} s</b> (ಸೆಕೆಂಡುಗಳು).","sw.m0":"ಉತ್ಪರಿವರ್ತನೆ (ಡಿಎನ್‌ಎಯಲ್ಲಿ ಬದಲಾವಣೆ) ಇಲ್ಲ: ಪ್ರೋಟೀನ್ ಸರಿಯಾಗಿ ತಯಾರಾಗುತ್ತದೆ.","sw.m0s":"ಕುಡುಗೋಲು ಕಣ ರೋಗದಲ್ಲಿ ಕೋಡಾನ್ 7 ರ ಒಂದು ಅಕ್ಷರ ಬದಲಾಗುತ್ತದೆ (G A G ಬದಲು G T G).","sw.sub":"ಒಂದು <b>ಉತ್ಪರಿವರ್ತನೆ</b> ಅಕ್ಷರ ಸಂಖ್ಯೆ {k} ಅನ್ನು ಬದಲಿಸುತ್ತದೆ. ಕೋಡಾನ್ ಸಂಖ್ಯೆ {mc} ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಹೆಚ್ಚೆಂದರೆ 1 ಅಮೈನೋ ಆಮ್ಲ ತಪ್ಪಾಗುತ್ತದೆ.","sw.sub7":"ಕುಡುಗೋಲು ಕಣ ರೋಗದಲ್ಲಿ ಆ ಒಂದೇ ಬದಲಾವಣೆ ಕೆಂಪು ರಕ್ತ ಕಣಗಳನ್ನು ಕುಡುಗೋಲಿನಂತೆ ಬಾಗಿಸುತ್ತದೆ. ವೈದ್ಯರು ಇದನ್ನು ಪರೀಕ್ಷಿಸಬಲ್ಲರು.","sw.subX":"(ಕುಡುಗೋಲು ಕಣದ ಬದಲಾವಣೆ ಕೋಡಾನ್ 7 ರಲ್ಲಿದೆ.)","sw.add":"ಒಂದು <b>ಉತ್ಪರಿವರ್ತನೆ</b> ಸ್ಥಾನ {k} ರಲ್ಲಿ ಒಂದು ಅಕ್ಷರ ಸೇರಿಸುತ್ತದೆ. ಅದರ ನಂತರದ ಪ್ರತಿ ಕೋಡಾನ್ ತಪ್ಪಾಗಿ ಓದಲ್ಪಡುತ್ತದೆ (ಓದುವ ಚೌಕಟ್ಟು ಸರಿಯುತ್ತದೆ), ಆದ್ದರಿಂದ ಸುಮಾರು <b>{n}</b> ಅಮೈನೋ ಆಮ್ಲಗಳು ತಪ್ಪಾಗಿ ಬರುತ್ತವೆ.","sw.del":"ಒಂದು <b>ಉತ್ಪರಿವರ್ತನೆ</b> ಸ್ಥಾನ {k} ರಿಂದ ಒಂದು ಅಕ್ಷರ ತೆಗೆಯುತ್ತದೆ. ಅದರ ನಂತರದ ಪ್ರತಿ ಕೋಡಾನ್ ತಪ್ಪಾಗಿ ಓದಲ್ಪಡುತ್ತದೆ (ಓದುವ ಚೌಕಟ್ಟು ಸರಿಯುತ್ತದೆ), ಆದ್ದರಿಂದ ಸುಮಾರು <b>{n}</b> ಅಮೈನೋ ಆಮ್ಲಗಳು ತಪ್ಪಾಗಿ ಬರುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಉತ್ಪರಿವರ್ತನೆಯನ್ನು +1 ಗೆ ಬದಲಿಸಿ, ಕೆಂಪು \"ಉತ್ಪರಿವರ್ತನೆ\" ಗುರುತು ಮತ್ತು ಅದರ ನಂತರದ ಅಮೈನೋ ಆಮ್ಲ ಸರಪಳಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"ಉತ್ಪರಿವರ್ತನೆಗಳು ಇಡೀ ವರ್ಣತಂತುಗಳನ್ನೂ ಬದಲಿಸಬಹುದು: ಒಂದು ಭಾಗ ಅಳಿಯಬಹುದು, ಇಮ್ಮಡಿಯಾಗಬಹುದು, ತಲೆಕೆಳಗಾಗಬಹುದು ಅಥವಾ ಬೇರೆ ವರ್ಣತಂತುವಿಗೆ ಹೋಗಬಹುದು (ಸ್ಥಾನಾಂತರ), ಅಥವಾ ಸಂಖ್ಯೆ ಬದಲಾಗಬಹುದು — ಅಸಮಗುಣಿತತೆ (ಒಂದು ವರ್ಣತಂತು ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ, 21ರ ತ್ರಿಸೂತ್ರತೆಯಂತೆ) ಅಥವಾ ಬಹುಗುಣಿತತೆ (ಇಡೀ ಹೆಚ್ಚುವರಿ ಗುಂಪುಗಳು, ಗೋಧಿಯಂತಹ ಬೆಳೆಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ). ಇಲ್ಲಿನ ಸ್ಲೈಡರ್ ಜೀನ್ (ಬಿಂದು) ಉತ್ಪರಿವರ್ತನೆ ಮಾಡುತ್ತದೆ: ಒಂದು ಕ್ಷಾರ ಬದಲು, ಸೇರಿಕೆ ಅಥವಾ ತೆಗೆಯುವಿಕೆ.",
  "t6":"ಪ್ರತಿಲೇಖನ ಘಟಕದಲ್ಲಿ ಪ್ರವರ್ತಕ (ಆರ್‌ಎನ್‌ಎ ಪಾಲಿಮರೇಸ್ ಅಂಟುವ ಜಾಗ), ರಚನಾತ್ಮಕ ಜೀನ್ ಮತ್ತು ಅಂತಕ ಇವೆ; ಮಾದರಿ ಎಳೆ (3′ → 5′) ಮಾತ್ರ ನಕಲಾಗುತ್ತದೆ. ಬ್ಯಾಕ್ಟೀರಿಯಾ ಒಂದೇ ಆರ್‌ಎನ್‌ಎ ಪಾಲಿಮರೇಸ್ ಬಳಸುತ್ತವೆ; ಯೂಕ್ಯಾರಿಯೋಟ್‌ಗಳು ಮೂರು (I: ಆರ್-ಆರ್‌ಎನ್‌ಎ, II: ಎಚ್‌ಎನ್-ಆರ್‌ಎನ್‌ಎ, I⁠I⁠I: ಟಿ-ಆರ್‌ಎನ್‌ಎ). ನಂತರ ಎಚ್‌ಎನ್-ಆರ್‌ಎನ್‌ಎಗೆ ಸ್ಪ್ಲೈಸಿಂಗ್ (ಇಂಟ್ರಾನ್‌ಗಳು ಹೊರಗೆ, ಎಕ್ಸಾನ್‌ಗಳು ಜೋಡಣೆ), ಕ್ಯಾಪಿಂಗ್ (5′ ತುದಿಯಲ್ಲಿ ಮಿಥೈಲ್ ಗ್ವಾನೋಸಿನ್), ಟೈಲಿಂಗ್ (3′ ತುದಿಯಲ್ಲಿ 200–300 ಅಡೆನಿನ್) ಆಗಿ ಅದು ಎಂ-ಆರ್‌ಎನ್‌ಎ ಆಗುತ್ತದೆ.",
  "t7":"ಭಾಷಾಂತರ: ಟಿ-ಆರ್‌ಎನ್‌ಎ ಹೊಂದಿಸುಗ — ಅದರ ಪ್ರತಿಕೋಡಾನ್ ಕೋಡಾನ್‌ಗೆ ಜೋಡಿಯಾಗುತ್ತದೆ ಮತ್ತು ಹೊಂದುವ ಅಮೈನೋ ಆಮ್ಲ ತರುತ್ತದೆ (ATP ಬಳಸಿ ಭರಿತ). ಆರಂಭ: ರೈಬೋಸೋಮ್ ಆರಂಭ ಕೋಡಾನ್ A U G (ಮೆಥಿಯೋನಿನ್) ಮೇಲೆ ಜೋಡಣೆಯಾಗುತ್ತದೆ; ಉದ್ದವಾಗುವಿಕೆ: ರೈಬೋಸೋಮ್ ಕೋಡಾನ್‌ನಿಂದ ಕೋಡಾನ್‌ಗೆ ಸಾಗುತ್ತಾ ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳು ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಜೋಡಿಸುತ್ತವೆ; ಮುಕ್ತಾಯ: U A A, U A G ಅಥವಾ U G A ಬಳಿ ಬಿಡುಗಡೆ ಅಂಶ ಸರಪಳಿಯನ್ನು ಬಿಡುತ್ತದೆ — ಇಲ್ಲಿ {aa} ಅಮೈನೋ ಆಮ್ಲಗಳು.",
  "t8":"ಮೂರು ಬಗೆಯ ಆರ್‌ಎನ್‌ಎ ಒಟ್ಟಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ: ಎಂ-ಆರ್‌ಎನ್‌ಎ ಸಂಕೇತ ತರುತ್ತದೆ, ಟಿ-ಆರ್‌ಎನ್‌ಎ ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ತರುತ್ತದೆ, ಆರ್-ಆರ್‌ಎನ್‌ಎ ರೈಬೋಸೋಮ್ ಕಟ್ಟುತ್ತದೆ (ಪೆಪ್ಟೈಡ್ ಬಂಧವನ್ನು ವೇಗವರ್ಧಿಸುತ್ತದೆ ಕೂಡ). ಡಿಎನ್‌ಎ ಹಿಸ್ಟೋನ್ ಅಷ್ಟಕಗಳ ಸುತ್ತ ಸುತ್ತಿ ನ್ಯೂಕ್ಲಿಯೋಸೋಮ್‌ಗಳಾಗಿರುತ್ತದೆ, ಆದರೆ ಸಂಕೇತ ಅದೇ ರೀತಿ ಓದಲ್ಪಡುತ್ತದೆ.",
  "q5":"ಒಂದು ಎಂ-ಆರ್‌ಎನ್‌ಎ ಕೋಡಾನ್ {c}. ಅದನ್ನು ಓದುವ ಟಿ-ಆರ್‌ಎನ್‌ಎಯ ಪ್ರತಿಕೋಡಾನ್ ಯಾವುದು?",
  "s5a":"ಪ್ರತಿಕೋಡಾನ್ ಕೋಡಾನ್‌ಗೆ ಕ್ಷಾರದಿಂದ ಕ್ಷಾರಕ್ಕೆ ಜೋಡಿಯಾಗುತ್ತದೆ: A ↔ U, G ↔ C.",
  "q6":"ಒಂದು ಜೀನ್‌ನ ಎಚ್‌ಎನ್-ಆರ್‌ಎನ್‌ಎಯಲ್ಲಿ {e1}, {e2}, {e3} ಕ್ಷಾರಗಳ ಮೂರು ಎಕ್ಸಾನ್‌ಗಳು ಮತ್ತು {i1}, {i2} ಕ್ಷಾರಗಳ ಎರಡು ಇಂಟ್ರಾನ್‌ಗಳಿವೆ. ಸ್ಪ್ಲೈಸಿಂಗ್ ನಂತರ ಎಂ-ಆರ್‌ಎನ್‌ಎಯ ಸಂಕೇತ ಭಾಗದ ಉದ್ದ ಎಷ್ಟು, ಅದರಲ್ಲಿ ಎಷ್ಟು ಕೋಡಾನ್‌ಗಳು?",
  "s6a":"ಸ್ಪ್ಲೈಸಿಂಗ್ ಇಂಟ್ರಾನ್‌ಗಳನ್ನು ({i1} + {i2} ಕ್ಷಾರಗಳು) ತೆಗೆದು ಎಕ್ಸಾನ್‌ಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ.",
  "a6":"{m} ಕ್ಷಾರಗಳು = {c} ಕೋಡಾನ್‌ಗಳು",
  "q7":"ಒಂದು ರೈಬೋಸೋಮ್ {n} ಕೋಡಾನ್‌ಗಳ ಎಂ-ಆರ್‌ಎನ್‌ಎಯನ್ನು ಆರಂಭ ಕೋಡಾನ್ A U G ಯಿಂದ ಮುಕ್ತಾಯ ಕೋಡಾನ್‌ವರೆಗೆ ಭಾಷಾಂತರಿಸುತ್ತದೆ. ಸರಪಳಿಯಲ್ಲಿ ಎಷ್ಟು ಅಮೈನೋ ಆಮ್ಲಗಳು, ಎಷ್ಟು ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳು?",
  "s7a":"ಮುಕ್ತಾಯ ಕೋಡಾನ್ ಯಾವ ಅಮೈನೋ ಆಮ್ಲಕ್ಕೂ ಸಂಕೇತವಲ್ಲ: {n} − 1 = {a} ಅಮೈನೋ ಆಮ್ಲಗಳು.",
  "s7b":"{a} ಅಮೈನೋ ಆಮ್ಲಗಳ ಸರಪಳಿಯಲ್ಲಿ {a} − 1 = {b} ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳು.",
  "a7":"{a} ಅಮೈನೋ ಆಮ್ಲಗಳು, {b} ಪೆಪ್ಟೈಡ್ ಬಂಧಗಳು",
  "name":"ಡಿಎನ್‌ಎ ಮತ್ತು ಪ್ರೋಟೀನ್ ಸಂಶ್ಲೇಷಣೆ",
  "short":"3 ಪ್ರತ್ಯಾಮ್ಲ = 1 ಕೋಡಾನ್",
  "fsub":"ಡಿಎನ್‌ಎಯ 3 ಪ್ರತ್ಯಾಮ್ಲಗಳು = 1 ಕೋಡಾನ್ = 1 ಅಮೈನೋ ಆಮ್ಲ; ಡಿಎನ್‌ಎ → ಎಂ-ಆರ್‌ಎನ್‌ಎ (ಪ್ರತಿಲೇಖನ) → ಪ್ರೋಟೀನ್ (ರೈಬೋಸೋಮ್‌ನಲ್ಲಿ ಭಾಷಾಂತರ); L = ಪ್ರತ್ಯಾಮ್ಲಗಳು, v = ಸೆಕೆಂಡಿಗೆ ಅಮೈನೋ ಆಮ್ಲಗಳು",
  "idea":"ಜೀನ್ ಎಂದರೆ ಡಿಎನ್‌ಎಯ ಒಂದು ಭಾಗ. ಅದರ ಪ್ರತ್ಯಾಮ್ಲಗಳು ಎಂ-ಆರ್‌ಎನ್‌ಎಗೆ ನಕಲಾಗುತ್ತವೆ (A ಜೊತೆ U, T ಜೊತೆ A, G ಜೊತೆ C); ರೈಬೋಸೋಮ್ ಎಂ-ಆರ್‌ಎನ್‌ಎಯನ್ನು ಮೂರು ಮೂರು ಪ್ರತ್ಯಾಮ್ಲಗಳಾಗಿ (ಒಂದು ಕೋಡಾನ್) ಓದುತ್ತಾ, ನಿಲುಗಡೆ ಕೋಡಾನ್ ಬರುವವರೆಗೆ ಪ್ರತಿ ಕೋಡಾನ್‌ಗೆ ಒಂದು ಅಮೈನೋ ಆಮ್ಲ ಸೇರಿಸುತ್ತದೆ.",
  "p.L":"ಜೀನ್‌ನ ಉದ್ದ (ಪ್ರತ್ಯಾಮ್ಲಗಳು)","p.mut":"ಉತ್ಪರಿವರ್ತನೆ (0 ಇಲ್ಲ, ↔1 ಬದಲಿ, +1 ಸೇರಿಸು, −1 ತೆಗೆ)","p.k":"ಉತ್ಪರಿವರ್ತನೆ ಇರುವ ಪ್ರತ್ಯಾಮ್ಲ ಸಂಖ್ಯೆ","p.v":"ರೈಬೋಸೋಮ್ ವೇಗ (ಸೆಕೆಂಡಿಗೆ ಅಮೈನೋ ಆಮ್ಲಗಳು)",
  "ex.insulin":"🦠 ಬ್ಯಾಕ್ಟೀರಿಯಾ ತಯಾರಿಸುವ ಇನ್ಸುಲಿನ್","ex.finger":"🔎 ಡಿಎನ್‌ಎ ಬೆರಳಚ್ಚು","ex.sickle":"🩸 ಕುಡುಗೋಲು ಕಣ ಉತ್ಪರಿವರ್ತನೆ","ex.eye":"👁️ ಕಣ್ಣಿನ ಬಣ್ಣ",
  "v.c":"ಕೋಡಾನ್‌ಗಳು","v.aa":"ಅಮೈನೋ ಆಮ್ಲಗಳು","v.t":"ಒಂದು ಸರಪಳಿಯ ಸಮಯ","v.m":"ಉತ್ಪರಿವರ್ತನೆಯ ಪರಿಣಾಮ",
  "m.0":"ಉತ್ಪರಿವರ್ತನೆ ಇಲ್ಲ","m.sub":"ಕೋಡಾನ್ {c}: 1 ಅಮೈನೋ ಆಮ್ಲ ಬದಲಾಗಬಹುದು","m.shift":"ಕೋಡಾನ್ {c} ರಿಂದ ಚೌಕಟ್ಟು ಸರಿದಿದೆ: ~{n} ಅಮೈನೋ ಆಮ್ಲಗಳು ತಪ್ಪು",
  "t1":"ಜೀನ್‌ನಲ್ಲಿ {L} ಪ್ರತ್ಯಾಮ್ಲಗಳು = ಮೂರು ಮೂರರ {c} ಕೋಡಾನ್‌ಗಳು: {aa} ಅಮೈನೋ ಆಮ್ಲಗಳು ಮತ್ತು ಒಂದು ನಿಲುಗಡೆ ಕೋಡಾನ್.",
  "t2":"ರೈಬೋಸೋಮ್ ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು {v} ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ {aa} ಇರುವ ಒಂದು ಸರಪಳಿಗೆ ಸುಮಾರು {s} s ಬೇಕು.",
  "t3.insulin":"ಮಾನವ ಇನ್ಸುಲಿನ್ ಜೀನ್ ಅನ್ನು ಬ್ಯಾಕ್ಟೀರಿಯಾಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ; ಅವು ಅದೇ ಆನುವಂಶಿಕ ಸಂಕೇತವನ್ನು ಓದಿ, ಅಗತ್ಯವಿರುವವರಿಗಾಗಿ ದೊಡ್ಡ ತೊಟ್ಟಿಗಳಲ್ಲಿ ಮಾನವ ಇನ್ಸುಲಿನ್ ತಯಾರಿಸುತ್ತವೆ.",
  "t3.finger":"ಬೆರಳಚ್ಚು ಪರೀಕ್ಷೆ ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬದಲಾಗುವ ಡಿಎನ್‌ಎ ಭಾಗಗಳನ್ನು (ಪ್ರೋಟೀನ್ ತಯಾರಿಸದ ಪುನರಾವರ್ತನೆಗಳು) ಹೋಲಿಸುತ್ತದೆ; ಹೊಂದುವ ಪಟ್ಟಿಗಳು ಮಾದರಿಯನ್ನು ವ್ಯಕ್ತಿಗೆ ಜೋಡಿಸುತ್ತವೆ.",
  "t3.sickle":"ಕುಡುಗೋಲು ಕಣ ರಕ್ತಹೀನತೆಯಲ್ಲಿ ಬೀಟಾ-ಗ್ಲೋಬಿನ್ ಜೀನ್‌ನ ಕೋಡಾನ್ 7 ರಲ್ಲಿ ಒಂದು ಪ್ರತ್ಯಾಮ್ಲ ಬದಲಾಗುತ್ತದೆ: {c1} ಬದಲು {c2}, ಒಂದು ಅಮೈನೋ ಆಮ್ಲ ಬದಲಾಗಿ ಕೆಂಪು ರಕ್ತ ಕಣಗಳು ಕುಡುಗೋಲಿನಂತೆ ಬಾಗಬಹುದು. ವೈದ್ಯರು ಇದನ್ನು ಪರೀಕ್ಷಿಸಬಲ್ಲರು.",
  "t3.eye":"ಕೆಲವು ಜೀನ್‌ಗಳು ಪಾಪೆ ಎಷ್ಟು ಕಂದು ವರ್ಣಕ (ಮೆಲನಿನ್) ತಯಾರಿಸಬೇಕು ಎಂದು ನಿಯಂತ್ರಿಸುತ್ತವೆ; ಡಿಎನ್‌ಎಯ ಸಣ್ಣ ವ್ಯತ್ಯಾಸಗಳು ಕಂದು, ತಿಳಿ ಕಂದು ಅಥವಾ ನೀಲಿ ಕಣ್ಣುಗಳನ್ನು ಕೊಡುತ್ತವೆ.",
  "t4.0":"ಕೇಳಿ: ಒಂದು ಪ್ರತ್ಯಾಮ್ಲವನ್ನು ಬದಲಿಸುವುದಕ್ಕಿಂತ ಒಂದನ್ನು ಸೇರಿಸುವುದು ಅಥವಾ ತೆಗೆಯುವುದು ಏಕೆ ಹೆಚ್ಚು ಹಾನಿ ಮಾಡುತ್ತದೆ?",
  "t4.sub":"ಪ್ರತ್ಯಾಮ್ಲ {k} ಬದಲಿಸಿದರೆ ಕೋಡಾನ್ {c} ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ: ಹೆಚ್ಚೆಂದರೆ ಒಂದು ಅಮೈನೋ ಆಮ್ಲ ಬದಲಾಗುತ್ತದೆ (ಕೆಲವೊಮ್ಮೆ ಯಾವುದೂ ಇಲ್ಲ), ಆದರೆ ಒಂದೇ ಪ್ರೋಟೀನ್‌ನ ಆಕಾರ ಬದಲಿಸಬಹುದು.",
  "t4.shift":"ಪ್ರತ್ಯಾಮ್ಲ {k} ಸೇರಿಸಿದರೆ ಅಥವಾ ತೆಗೆದರೆ ಕೋಡಾನ್ {c} ರಿಂದ ಓದುವ ಚೌಕಟ್ಟು ಸರಿಯುತ್ತದೆ: ನಂತರದ ಸುಮಾರು {n} ಅಮೈನೋ ಆಮ್ಲಗಳು ತಪ್ಪಾಗಿ ಬರುತ್ತವೆ.",
  "c.dna":"ಡಿಎನ್‌ಎ","c.mrna":"ಎಂ-ಆರ್‌ಎನ್‌ಎ","c.ribo":"ರೈಬೋಸೋಮ್","c.chain":"ಅಮೈನೋ ಆಮ್ಲ ಸರಪಳಿ","c.start":"ಆರಂಭ","c.mut":"ಉತ್ಪರಿವರ್ತನೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} ಪ್ರತ್ಯಾಮ್ಲಗಳ ಜೀನ್ ಅನ್ನು ಸೆಕೆಂಡಿಗೆ {v} ಅಮೈನೋ ಆಮ್ಲ ಸೇರಿಸುವ ರೈಬೋಸೋಮ್ ಓದುತ್ತದೆ. ಎಷ್ಟು ಕೋಡಾನ್‌ಗಳು, ಅಮೈನೋ ಆಮ್ಲಗಳು? ಒಂದು ಸರಪಳಿಗೆ ಎಷ್ಟು ಸಮಯ?",
  "a1":"{c} ಕೋಡಾನ್‌ಗಳು, {aa} ಅಮೈನೋ ಆಮ್ಲಗಳು, ಸುಮಾರು {s} s",
  "q2":"ಡಿಎನ್‌ಎ ಮಾದರಿ ಎಳೆ {d}. ಎಂ-ಆರ್‌ಎನ್‌ಎ ಬರೆದು, ಅದು ಎಷ್ಟು ಅಮೈನೋ ಆಮ್ಲಗಳಿಗೆ ಸಂಕೇತ ಎಂದು ಹೇಳಿ.",
  "s2a":"ಪ್ರತಿ ಪ್ರತ್ಯಾಮ್ಲಕ್ಕೆ ಜೋಡಿ: A → U, T → A, G → C, C → G","s2b":"ಎಂ-ಆರ್‌ಎನ್‌ಎ = {m}",
  "a2":"{m}: 2 ಅಮೈನೋ ಆಮ್ಲಗಳು, ನಂತರ ನಿಲುಗಡೆ ಕೋಡಾನ್",
  "q3":"ಒಂದು ಪ್ರೋಟೀನ್ ಸರಪಳಿಯಲ್ಲಿ {N} ಅಮೈನೋ ಆಮ್ಲಗಳಿವೆ. ನಿಲುಗಡೆ ಕೋಡಾನ್ ಸೇರಿ ಎಷ್ಟು ಡಿಎನ್‌ಎ ಪ್ರತ್ಯಾಮ್ಲಗಳು ಅದಕ್ಕೆ ಸಂಕೇತ ನೀಡುತ್ತವೆ?",
  "a3":"{b} ಪ್ರತ್ಯಾಮ್ಲಗಳು",
  "q4":"ಒಂದು ಜೀನ್‌ನಲ್ಲಿ {C} ಕೋಡಾನ್‌ಗಳಿವೆ. ಕೋಡಾನ್ {j} ನಲ್ಲಿ ಒಂದು ಪ್ರತ್ಯಾಮ್ಲ ಅಳಿಸಿಹೋಗುತ್ತದೆ. ಸುಮಾರು ಎಷ್ಟು ಕೋಡಾನ್‌ಗಳು ತಪ್ಪಾಗಿ ಓದಲ್ಪಡುತ್ತವೆ?",
  "s4a":"ಒಂದು ಪ್ರತ್ಯಾಮ್ಲ ಅಳಿದರೆ ಓದುವ ಚೌಕಟ್ಟು ಸರಿಯುತ್ತದೆ: ಕೋಡಾನ್ {j} ರಿಂದ ಮುಂದಿನ ಪ್ರತಿ ಕೋಡಾನ್ ತಪ್ಪಾಗಿ ಓದಲ್ಪಡುತ್ತದೆ",
  "a4":"ಸುಮಾರು {n} ಕೋಡಾನ್‌ಗಳು (ಚೌಕಟ್ಟು ಸರಿಯುವಿಕೆ)"
 }
},
kw:{
  en:{law:["dna","protein synthesis","codon","mrna","m-rna","transcription","ribosome","amino acid","genetic code"," mutation"," mutated","frameshift","base pair"],
    ex:{insulin:["insulin","bacteria","genetic engineering","recombinant"],finger:["fingerprint","forensic","crime","paternity"],sickle:["sickle","anaemia","anemia","globin gene"],eye:["eye colour","eye color","brown eyes","blue eyes","iris"]},
    param:{L:["gene"],v:["speed"]},
    db:["dna","codon","mrna","protein synthesis","ribosome","amino acid","genetic code","frameshift","genetic engineering"],
    ps:["per second","a second","/s"],aa:["amino acid"],cod:["codon"],base:["base","bp"],pos:["base","position","at "],
    sub:["substitut","point mutation","swap","base change","changed"],ins:["insertion","inserted","extra base","added base"],del:["deletion","deleted","removed base","missing base"]},
  es:{law:["adn","síntesis de proteínas","codón","codones","arnm","transcripción","ribosoma","aminoácido","código genético"," mutación"],
    ex:{insulin:["insulina","bacteria"],finger:["huella genética","forense","crimen","paternidad"],sickle:["falciforme","anemia"],eye:["color de ojos","ojos marrones","ojos azules","iris"]},
    param:{L:["gen"],v:["velocidad"]},
    db:["adn","codón","codones","arnm","síntesis de proteínas","ribosoma","aminoácido","código genético"],
    ps:["por segundo"],aa:["aminoácido"],cod:["codón","codones"],base:["base"],pos:["base","posición"],
    sub:["sustitu","puntual","cambio de una base"],ins:["inserción","insertad"],del:["deleción","eliminad","perdid"]},
  hi:{law:["डीएनए","प्रोटीन संश्लेषण","कोडॉन","कोडोन","अनुलेखन","राइबोसोम","अमीनो अम्ल","आनुवंशिक कूट","उत्परिवर्तन"],
    ex:{insulin:["इंसुलिन","जीवाणु","बैक्टीरिया"],finger:["फिंगरप्रिंटिंग","फोरेंसिक","अपराध"],sickle:["सिकल","हँसिया","हंसिया"],eye:["आँखों का रंग","आंखों का रंग","आँख का रंग"]},
    param:{L:["जीन"],v:["गति"]},
    db:["डीएनए","कोडॉन","कोडोन","प्रोटीन संश्लेषण","राइबोसोम","अमीनो अम्ल","आनुवंशिक कूट"],
    ps:["प्रति सेकंड"],aa:["अमीनो अम्ल"],cod:["कोडॉन","कोडोन"],base:["क्षारक","क्षार"],pos:["क्षारक","स्थान"],
    sub:["प्रतिस्थापन","बदल"],ins:["निवेशन","जुड़"],del:["विलोपन","हट"]},
  te:{law:["డీఎన్ఏ","ప్రోటీన్ సంశ్లేషణ","కోడాన్","అనులేఖన","రైబోజోమ్","అమైనో ఆమ్ల","జన్యు సంకేత","ఉత్పరివర్తన"],
    ex:{insulin:["ఇన్సులిన్","బ్యాక్టీరియా"],finger:["వేలిముద్ర","ఫోరెన్సిక్","నేర"],sickle:["సికిల్","కొడవలి"],eye:["కళ్ళ రంగు","కంటి రంగు"]},
    param:{L:["జన్యువు"],v:["వేగం"]},
    db:["డీఎన్ఏ","కోడాన్","ప్రోటీన్ సంశ్లేషణ","రైబోజోమ్","అమైనో ఆమ్ల","జన్యు సంకేత"],
    ps:["సెకనుకు"],aa:["అమైనో ఆమ్ల"],cod:["కోడాన్"],base:["క్షార"],pos:["క్షార","స్థానం"],
    sub:["ప్రతిక్షేపణ","మార్పు"],ins:["చేరిక","చేర్చ"],del:["తొలగింపు","తొలగి"]},
  ta:{law:["டிஎன்ஏ","புரதச் சேர்க்கை","புரத உற்பத்தி","கோடான்","படியெடுத்தல்","ரைபோசோம்","அமினோ அமில","மரபுக் குறியீடு","சடுதி மாற்ற"],
    ex:{insulin:["இன்சுலின்","பாக்டீரியா"],finger:["விரல்ரேகை","தடயவியல்","குற்ற"],sickle:["அரிவாள்","சிக்கிள்"],eye:["கண் நிறம்","கண்ணின் நிறம்"]},
    param:{L:["மரபணு"],v:["வேகம்"]},
    db:["டிஎன்ஏ","கோடான்","புரதச் சேர்க்கை","ரைபோசோம்","அமினோ அமில","மரபுக் குறியீடு"],
    ps:["வினாடிக்கு"],aa:["அமினோ அமில"],cod:["கோடான்"],base:["கார"],pos:["கார","இடம்"],
    sub:["பதிலீடு","மாற்றம்"],ins:["சேர்த்தல்","செருகல்"],del:["நீக்கம்","நீக்க"]},
  kn:{law:["ಡಿಎನ್ಎ","ಪ್ರೋಟೀನ್ ಸಂಶ್ಲೇಷಣೆ","ಕೋಡಾನ್","ಪ್ರತಿಲೇಖನ","ರೈಬೋಸೋಮ್","ಅಮೈನೋ ಆಮ್ಲ","ಆನುವಂಶಿಕ ಸಂಕೇತ","ಉತ್ಪರಿವರ್ತನೆ"],
    ex:{insulin:["ಇನ್ಸುಲಿನ್","ಬ್ಯಾಕ್ಟೀರಿಯಾ"],finger:["ಬೆರಳಚ್ಚು","ವಿಧಿವಿಜ್ಞಾನ","ಅಪರಾಧ"],sickle:["ಕುಡುಗೋಲು","ಸಿಕಲ್"],eye:["ಕಣ್ಣಿನ ಬಣ್ಣ"]},
    param:{L:["ಜೀನ್"],v:["ವೇಗ"]},
    db:["ಡಿಎನ್ಎ","ಕೋಡಾನ್","ಪ್ರೋಟೀನ್ ಸಂಶ್ಲೇಷಣೆ","ರೈಬೋಸೋಮ್","ಅಮೈನೋ ಆಮ್ಲ","ಆನುವಂಶಿಕ ಸಂಕೇತ","ಉತ್ಪರಿವರ್ತನೆ"],
    ps:["ಸೆಕೆಂಡಿಗೆ"],aa:["ಅಮೈನೋ ಆಮ್ಲ"],cod:["ಕೋಡಾನ್"],base:["ಪ್ರತ್ಯಾಮ್ಲ"],pos:["ಪ್ರತ್ಯಾಮ್ಲ","ಸ್ಥಾನ"],
    sub:["ಬದಲಿ"],ins:["ಸೇರ್ಪಡೆ","ಸೇರಿಸ"],del:["ಅಳಿಸು","ತೆಗೆ"]}
}
});
})(window.TB);
