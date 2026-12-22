// Biotechnology Tools: Restriction Enzymes, Vectors & Gel Electrophoresis — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages (NCERT class 12). How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='biotechtools', tx=TB.tr(ID);
const SH=['━','◯'];                         // linear or circular DNA (symbols: no words to translate)
const F=[0.18,0.43,0.55,0.79,0.9];          // where the EcoRI sites sit (share of the length)
const LAD=[0.5,1,2,3,5,10,20];              // ladder bands, kb
const EXS=['ecori','plasmid','gel','insulin'];
const N=(v,d,a,b)=>{ v=+v; return isFinite(v)?clamp(v,a,b):d; };
const exId=ex=>EXS.includes(ex&&ex.id)?ex.id:'ecori';
// distance a band runs down the gel (0…1): the log of its size, small pieces farthest
const run=s=>clamp((Math.log10(30)-Math.log10(Math.max(0.05,s)))/(Math.log10(30)-Math.log10(0.3)),0,1);
TB.topic({
id:ID, subj:'bio', ord:73, short:'n → n + 1',
hint:[],
// EcoRI / sticky end / gel words beat genetic engineering (gmo) and DNA fingerprinting (genome)
route:[{kw:'bt',s:18}],
formula:'━ : n + 1,  ◯ : n,  d ∝ −log L',
params:{ L:{l:'p.L',u:'kb',min:1,max:20,step:0.1}, n:{l:'p.n',min:0,max:5,step:1}, sh:{l:'p.sh',choice:SH} },
examples:[
  {id:'ecori',set:{L:10,n:2,sh:'━'}},
  {id:'plasmid',set:{L:4.4,n:1,sh:'◯'}},
  {id:'gel',set:{L:15,n:4,sh:'━'}},
  {id:'insulin',set:{L:5,n:2,sh:'◯'}}
],
calc(p){ if(!SH.includes(p.sh)) p.sh=SH[0];
  const L=N(p.L,10,0.1,1000), n=Math.round(N(p.n,2,0,5)), circ=p.sh===SH[1], pos=F.slice(0,n);
  let fr=[];
  if(!circ){ const e=[0,...pos,1]; for(let i=0;i<e.length-1;i++) fr.push((e[i+1]-e[i])*L); }
  else if(n===0) fr=[L];
  else { for(let i=0;i<n;i++) fr.push(((i<n-1?pos[i+1]:pos[0]+1)-pos[i])*L); }
  const sorted=fr.slice().sort((a,b)=>b-a);
  return {L,n,circ,pos,fr,sorted,c:fr.length,small:sorted[sorted.length-1],exp:L*1000/4096}; },
vals(p,r,ex){ return [[tx('p.L'),fmt(r.L,1)+' kb'],[tx('p.sh'),tx(r.circ?'sh.c':'sh.l')],[tx('p.n'),String(r.n)],[tx('v.c'),String(r.c)],
  [tx('v.fr'),r.sorted.map(x=>fmt(x,2)).join(', ')+' kb'],[tx('v.far'),fmt(r.small,2)+' kb'],[tx('v.exp'),fmt(r.exp,1)]]; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const id=exId(ex), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={L:fmt(r.L,1),list:r.sorted.map(x=>fmt(x,2)).join(', '),n:r.n,c:r.c,small:fmt(r.small,2)};
  out.push(S(['ecori','plasmid','gel','insulin'].includes(id)?id:'ecori')+' '+S('dna'+(r.circ?'R':'L')+(r.n===1?'1':'N'),v));
  out.push(S('gaattc'));
  out.push(r.n===0?S(r.circ?'noneR':'noneL',v):r.circ&&r.n===1?S('ring1',v):r.circ?S('ringN',v):S(r.n===1?'line1':'lineN',v));
  out.push(S(r.c===1?'band1':'gelN',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=exId(ex);
  return [tx(r.circ&&r.n===0?'t1.0':'t1',{L:fmt(r.L,1),sh:tx(r.circ?'sh.c':'sh.l'),n:r.n,c:r.c,list:r.sorted.map(x=>fmt(x,2)).join(', '),s:fmt(r.small,2)}),tx('t2'),tx('t3.'+id),tx('t4',{s:fmt(r.small,2)})]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=exId(ex), T=fin?99:t%8, cut=fin?r.n:Math.min(r.n,Math.floor(T/0.9));
  const BG={ecori:['#e8eaf6','#c5cae9'],plasmid:['#e0f2f1','#b2dfdb'],gel:['#fce4ec','#f8bbd0'],insulin:['#fff8e1','#ffe082']}[id];
  sky(c,W,H,BG[0],BG[1]);
  label(c,tx('c.set.'+id),290,26,'#1e2240',15);
  // ---- left: the DNA map with its EcoRI sites
  c.fillStyle=THEME.panel; rr(c,12,48,556,484,14); c.fill();
  label(c,tx('c.map'),290,70,THEME.gold,13);
  const COL=['#42a5f5','#66bb6a','#ffa726','#ab47bc','#26c6da','#ef5350'];
  if(!r.circ){ const x0=44, x1=536, y=168, e=[0,...r.pos,1];
    for(let i=0;i<e.length-1;i++){ const gap=i>0&&i<=cut?6:0, gap2=i<cut?6:0, a=x0+(x1-x0)*e[i]+gap, b=x0+(x1-x0)*e[i+1]-gap2;
      c.strokeStyle=COL[i%6]; c.lineWidth=5; c.beginPath(); c.moveTo(a,y-6); c.lineTo(b,y-6); c.moveTo(a,y+6); c.lineTo(b,y+6); c.stroke();
      c.strokeStyle='rgba(150,150,150,0.6)'; c.lineWidth=1.5; for(let xx=a+6;xx<b-3;xx+=10){ c.beginPath(); c.moveTo(xx,y-6); c.lineTo(xx,y+6); c.stroke(); }
      label(c,fmt(r.fr[i],2)+' kb',(a+b)/2,y-34+(i%2)*68,COL[i%6],12); } }
  else { const cx=290, cy=176, R=74, A=f=>f*6.283-1.571;
    if(r.n===0){ c.strokeStyle=COL[0]; c.lineWidth=5; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.beginPath(); c.arc(cx,cy,R-12,0,7); c.stroke(); label(c,fmt(r.L,2)+' kb',cx,cy,COL[0],13); }
    else for(let i=0;i<r.n;i++){ const a0=A(r.pos[i])+(cut>0?0.06:0), a1=A(i<r.n-1?r.pos[i+1]:r.pos[0]+1)-(cut>0?0.06:0), op=cut>=r.n?10:0;
      c.strokeStyle=COL[i%6]; c.lineWidth=5; c.beginPath(); c.arc(cx,cy,R+op*(i%2),a0,a1); c.stroke(); c.beginPath(); c.arc(cx,cy,R-12+op*(i%2),a0,a1); c.stroke();
      const am=(a0+a1)/2; label(c,fmt(r.fr[i],2)+' kb',cx+Math.cos(am)*(R+44),cy+Math.sin(am)*(R+34),COL[i%6],12); } }
  // the sites and the scissors
  r.pos.forEach((f,i)=>{ let x,y; if(!r.circ){ x=44+492*f; y=168; } else { const a=f*6.283-1.571; x=290+Math.cos(a)*68; y=176+Math.sin(a)*68; }
    c.fillStyle=i<cut?THEME.force:THEME.gold; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); });
  if(!fin&&r.n>0&&cut<r.n){ const f=r.pos[cut], k=(T/0.9)%1; let x,y; if(!r.circ){ x=44+492*f*(cut?1:k)+(cut?492*(f-r.pos[cut-1])*(k-1):0); y=150; } else { const a=f*6.283-1.571; x=290+Math.cos(a)*(68+30*(1-k)); y=176+Math.sin(a)*(68+30*(1-k)); }
    c.font='24px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✂',x,y); }
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(tx('c.count',{n:r.n,c:r.c}),290,282,520);
  // zoom: the EcoRI site G^AATTC and its sticky ends
  c.fillStyle='rgba(128,128,128,0.15)'; rr(c,28,300,524,214,12); c.fill();
  label(c,tx('c.site'),290,318,THEME.ink,12);
  const top=['G','A','A','T','T','C'], bot=['C','T','T','A','A','G'], sp=fin?1:clamp((T-1)/2,0,1)*(r.n>0?1:0), bx=200, wdt=32;
  const BC={A:'#ef5350',T:'#42a5f5',G:'#66bb6a',C:'#ffa726'};
  for(let i=0;i<6;i++){ const lt=i<1, lb=i<5, dx=(lt?-1:1)*22*sp, db=(lb?-1:1)*22*sp, x=bx+i*wdt;
    c.fillStyle=BC[top[i]]; rr(c,x+dx,358,28,28,6); c.fill(); c.fillStyle=BC[bot[i]]; rr(c,x+db,412,28,28,6); c.fill();
    c.fillStyle='#10233f'; c.font='900 16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(top[i],x+14+dx,372); c.fillText(bot[i],x+14+db,426); }
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='right'; c.fillText('5′',bx-30,372); c.fillText('3′',bx-30,426); c.textAlign='left'; c.fillText('3′',bx+6*wdt+28,372); c.fillText('5′',bx+6*wdt+28,426);
  c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([4,3]); c.beginPath(); c.moveTo(bx+wdt-2,350); c.lineTo(bx+wdt-2,394); c.lineTo(bx+5*wdt-2,402); c.lineTo(bx+5*wdt-2,448); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.gold; c.font='800 12px '+CF; c.textAlign='center'; c.fillText(tx('c.sticky'),290,470,500); c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.fillText(tx('c.pal'),290,494,500);
  // ---- right: agarose gel, ladder and sample lanes
  c.fillStyle=THEME.panel; rr(c,580,48,368,484,14); c.fill();
  label(c,tx('c.gel'),764,70,THEME.gold,13);
  const gx=640, gy=96, gw=250, gh=360, mv=fin?1:clamp((T-0.5)/4,0,1);
  c.fillStyle='rgba(144,202,249,0.35)'; rr(c,gx,gy,gw,gh,8); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1.5; rr(c,gx,gy,gw,gh,8); c.stroke();
  const lx=gx+62, sx=gx+170; [lx,sx].forEach(x=>{ c.fillStyle='#37474f'; c.fillRect(x-30,gy+8,60,8); });
  c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign='center'; c.fillText(tx('c.lad'),lx,gy+gh+16,110); c.fillText(tx('c.smp'),sx,gy+gh+16,110);
  c.font='900 20px '+CF; c.fillStyle=THEME.force; c.fillText('−',gx-20,gy+16); c.fillText('+',gx-20,gy+gh-10);
  const yb=s=>gy+22+(gh-40)*run(s)*mv;
  LAD.forEach(s=>{ const y=yb(s); c.fillStyle='rgba(255,138,101,0.85)'; c.fillRect(lx-28,y-2,56,4); if(mv>0.95){ c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='right'; c.fillText(String(s),lx-32,y+1); } });
  r.fr.forEach(s=>{ const y=yb(s); c.fillStyle='rgba(255,112,67,'+(0.55+0.4*Math.min(1,s/r.L*2))+')'; c.fillRect(sx-30,y-3,60,6); });
  if(mv>0.95){ let ly=-99; r.sorted.forEach(s=>{ const y=Math.max(yb(s),ly+13); ly=y; c.fillStyle=THEME.ink; c.font='800 11px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(fmt(s,2),sx+34,y,50); }); }
  c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(gx+gw+16,gy+20); c.lineTo(gx+gw+16,gy+gh-30); c.stroke(); c.beginPath(); c.moveTo(gx+gw+10,gy+gh-40); c.lineTo(gx+gw+16,gy+gh-28); c.lineTo(gx+gw+22,gy+gh-40); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText(tx('c.small'),764,500,350); c.fillText(tx('c.kb'),764,520,350);
},
problems(p,r,ex){
  const list=r.sorted.map(x=>fmt(x,2)).join(', ');
  const cur={from:true,q:tx('q1',{L:fmt(r.L,1),sh:tx(r.circ?'sh.c':'sh.l'),n:r.n}),steps:[tx(r.circ?'s1c':'s1l',{n:r.n,c:r.c}),tx('s1b',{list,s:fmt(r.small,2)})],ans:tx('a1',{c:r.c,list,s:fmt(r.small,2)})};
  const k=pick([2,3,5,10]), L2=4096*k;
  const q2={q:tx('q2',{L:fmt(L2)}),steps:['(1/4)⁶ = 1/4096',fmt(L2)+' ÷ 4096 = '+k],ans:tx('a2',{k})};
  const Nc=pick([100,200,250,400]), w=Math.round(Nc*pick([0.2,0.25,0.3,0.4,0.6])), b=Nc-w;
  const q3={q:tx('q3',{N:Nc,b,w}),steps:[tx('s3a'),w+' ÷ '+Nc+' × 100 = '+fmt(w/Nc*100)+' %'],ans:tx('a3',{w,pc:fmt(w/Nc*100)})};
  const a=pick([21,30,51,110,146]);
  const q4={q:tx('q4',{a}),steps:[tx('s4a'),'3 × '+a+' + 3 = '+(3*a+3)],ans:tx('a4',{bp:3*a+3})};
  return [cur,q2,q3,q4];
},
// "10 kb" / "4400 bp" → length; "2 sites" → n; "plasmid / circular" → ◯, "linear" → ━
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  nums.forEach(n=>{ if(n.kind) return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(/^kb(?![a-z])/.test(a)){ setP('L',n.v); n.kind='used'; }
    else if(/^bp(?![a-z])/.test(a)&&n.v>=100){ setP('L',n.v/1000,tx('p.L')+' = '+fmt(n.v/1000,2)+' kb'); n.kind='used'; }
    else if(Number.isInteger(n.v)&&n.v<=5&&x.has(' '+a.slice(0,24),K.sitew||[])){ setP('n',n.v); n.kind='used'; } });
  if(x.has(q,K.linw||[])) setP('sh',SH[0],tx('sh.l')); else if(x.has(q,K.circw||[])) setP('sh',SH[1],tx('sh.c')); },
tests:[
  ["en","restriction enzyme EcoRI cuts a 10 kb linear DNA at GAATTC: 2 sites","ecori",{"L":10,"n":2,"sh":"━"}],
  ["en","cloning vector: a 4.4 kb plasmid with 1 EcoRI site, a selectable marker and ori","plasmid",{"L":4.4,"n":1,"sh":"◯"}],
  ["en","gel electrophoresis of DNA fragments: 15 kb linear DNA cut at 4 sites, bands on an agarose gel","gel",{"L":15,"n":4,"sh":"━"}],
  ["en","insulin production: a 5 kb recombinant plasmid cut at 2 EcoRI sites releases the insert","insulin",{"L":5,"n":2,"sh":"◯"}],
  ["es","electroforesis en gel: ADN lineal de 15 kb cortado en 4 sitios, bandas en agarosa","gel",{"L":15,"n":4,"sh":"━"}],
  ["es","vector de clonación: plásmido de 4.4 kb con 1 sitio para EcoRI","plasmid",{"L":4.4,"n":1,"sh":"◯"}],
  ["hi","प्रतिबंधन एंजाइम इकोआर-I: 10 kb रैखिक डीएनए, 2 स्थल","ecori",{"L":10,"n":2,"sh":"━"}],
  ["te","క్లోనింగ్ వాహకం: 4.4 kb ప్లాస్మిడ్, 1 స్థానం","plasmid",{"L":4.4,"n":1,"sh":"◯"}],
  ["ta","கூழ்ம மின்னாற்பிரிப்பு: 15 kb நேரியல் டிஎன்ஏ, 4 இடங்கள்","gel",{"L":15,"n":4,"sh":"━"}],
  ["kn","ಇನ್ಸುಲಿನ್ ಉತ್ಪಾದನೆ: 5 kb ಪುನಃಸಂಯೋಜಿತ ಪ್ಲಾಸ್ಮಿಡ್, 2 ಸ್ಥಳಗಳು","insulin",{"L":5,"n":2,"sh":"◯"}]
],
i18n:{
 en:{
  "sw.ecori":"We cut a piece of DNA with a \"cutting enzyme\" called EcoRI, like scissors for DNA.","sw.plasmid":"A plasmid is a small ring of DNA from bacteria. Scientists open it to carry a new gene.","sw.gel":"A lab cuts DNA and then sorts the pieces by size on a jelly slab called a gel.","sw.insulin":"To make human insulin (a medicine for diabetes), the insulin gene is put into a bacteria plasmid.","sw.dnaR1":"Our DNA is {L} kb long (kb: a thousand DNA letters), it is a ring, and it has {n} EcoRI site (places it can be cut).","sw.dnaRN":"Our DNA is {L} kb long (kb: a thousand DNA letters), it is a ring, and it has {n} EcoRI sites (places it can be cut).","sw.dnaL1":"Our DNA is {L} kb long (kb: a thousand DNA letters), it is a straight piece, and it has {n} EcoRI site (places it can be cut).","sw.dnaLN":"Our DNA is {L} kb long (kb: a thousand DNA letters), it is a straight piece, and it has {n} EcoRI sites (places it can be cut).","sw.gaattc":"EcoRI only cuts where it finds the letters <b>GAATTC</b>. Each cut leaves short \"sticky ends\" that can join to other DNA cut the same way.","sw.noneR":"With no sites there is no cut, so the DNA stays <b>one ring</b> of {L} kb.","sw.noneL":"With no sites there is no cut, so the DNA stays <b>one piece</b> of {L} kb.","sw.ring1":"Cutting a ring once is like snipping a rubber band: it opens into <b>1 straight piece</b> of {L} kb.","sw.ringN":"Cutting a ring is like cutting a rubber band: {n} cuts give <b>{c} pieces</b> (the same number as cuts). Sizes: {list} kb.","sw.line1":"Cutting a straight stick: {n} cut gives {n} + 1 = <b>{c} pieces</b>. Sizes: {list} kb.","sw.lineN":"Cutting a straight stick: {n} cuts give {n} + 1 = <b>{c} pieces</b>. Sizes: {list} kb.","sw.band1":"On the gel there is just one band of {small} kb.","sw.gelN":"DNA is pulled through the gel toward the + end. Small pieces slip through faster, so the <b>{small} kb</b> piece travels farthest.","sw.try":"Try it: switch between straight and ring shape with the same number of sites, and count the coloured bands in the \"sample\" lane of the gel.",
  "name":"Biotechnology Tools: Restriction Enzymes, Vectors & Gel Electrophoresis",
  "fsub":"n = number of EcoRI sites; a linear DNA gives n + 1 fragments, a circular plasmid gives n; on a gel, smaller fragments run farther (d = distance a band runs, L = its length)",
  "idea":"Recombinant DNA technology uses a few tools. Restriction enzymes such as EcoRI read a palindrome (GAATTC) and cut both strands, leaving sticky ends. DNA ligase joins pieces cut by the same enzyme. A vector (plasmid) with an origin of replication, a selectable marker and a cloning site carries the new gene into a host such as E. coli. Gel electrophoresis separates DNA fragments by size: DNA is negative and moves to the + electrode, smallest pieces farthest.",
  "p.L":"DNA length","p.n":"EcoRI sites n","p.sh":"DNA shape (━ linear, ◯ circular)",
  "ex.ecori":"✂️ Cutting DNA at GAATTC","ex.plasmid":"⭕ A plasmid cloning vector","ex.gel":"🧪 DNA bands on a gel","ex.insulin":"💉 Making human insulin",
  "sh.l":"linear","sh.c":"circular (plasmid)",
  "v.c":"fragments","v.fr":"fragment sizes","v.far":"runs farthest","v.exp":"sites expected by chance (1 per 4096 bp)",
  "t1":"A {L} kb {sh} DNA with {n} EcoRI sites gives {c} fragments: {list} kb. The {s} kb piece runs farthest on the gel.",
  "t1.0":"A {L} kb {sh} DNA with no EcoRI site is not cut: it stays one circle of {L} kb.",
  "t2":"EcoRI reads the palindrome 5′ GAATTC 3′ (the same on both strands read 5′→3′) and cuts between G and A, leaving single-stranded AATT sticky ends. Any two pieces cut by the same enzyme can pair up and be sealed by DNA ligase.",
  "t3.ecori":"Restriction enzymes come from bacteria, which use them to cut up the DNA of attacking viruses. Each enzyme has its own recognition site; EcoRI comes from E. coli strain RY 13.",
  "t3.plasmid":"A good cloning vector has an origin of replication (ori) to make copies, a selectable marker such as an antibiotic-resistance gene to pick out transformed cells, and one site for each enzyme used. Cutting at one site opens the circle for the new gene.",
  "t3.gel":"In gel electrophoresis, DNA is pushed into wells of an agarose gel; it is negative, so it moves towards the + electrode, and small pieces slip through the pores faster. The bands are stained, seen under UV light, cut out and purified (elution).",
  "t3.insulin":"Human insulin has two short chains, A and B. In 1983 DNA for each chain was put into plasmids of E. coli; the bacteria made the chains, which were joined by disulphide bonds into insulin for people with diabetes.",
  "t4":"Ask: why must the vector and the foreign DNA be cut with the same enzyme? Which band would you cut out to get the {s} kb fragment, and why is it nearest the + end?",
  "c.set.ecori":"School lab: a model of EcoRI","c.set.plasmid":"Research lab: cloning","c.set.gel":"Diagnostic lab: running a gel","c.set.insulin":"Factory: insulin from bacteria",
  "c.map":"DNA map: EcoRI sites","c.count":"{n} sites → {c} fragments","c.site":"EcoRI site: 5′ GAATTC 3′","c.sticky":"cut between G and A: sticky ends","c.pal":"palindrome: same sequence on both strands, read 5′→3′",
  "c.gel":"agarose gel","c.lad":"ladder","c.smp":"sample","c.small":"DNA is negative: it runs to +; small pieces run farther","c.kb":"band sizes in kb",
  "q1":"On the board: a {L} kb {sh} DNA with {n} EcoRI sites. How many fragments are formed, and which one runs farthest on the gel?",
  "s1l":"Linear DNA: n sites give n + 1 = {c} fragments","s1c":"Circular DNA: n sites give n = {c} fragments (an uncut circle stays 1)","s1b":"Sizes: {list} kb; the smallest, {s} kb, runs farthest","a1":"{c} fragments ({list} kb); {s} kb runs farthest",
  "q2":"EcoRI recognises a 6-base site. In a random DNA of {L} bp, how many EcoRI sites would you expect by chance?",
  "a2":"about {k} sites",
  "q3":"A plasmid with its cloning site inside the lacZ gene is used. On an X-gal plate, {N} colonies grow: {b} blue and {w} white. Which colonies carry the recombinant plasmid, and what percentage is that?",
  "s3a":"The insert breaks the lacZ gene (insertional inactivation): no β-galactosidase, no blue colour, so recombinants are white","a3":"the {w} white colonies ({pc} %)",
  "q4":"A gene for a protein chain of {a} amino acids is made and put into a plasmid, as was done for the two insulin chains. How many base pairs are needed, including one stop codon?",
  "s4a":"Each amino acid needs one codon of 3 bases; add 3 for the stop codon","a4":"{bp} bp"
 },
 es:{
  "sw.ecori":"Cortamos un trozo de ADN con una \"enzima cortadora\" llamada EcoRI, como unas tijeras para ADN.","sw.plasmid":"Un plásmido es un pequeño anillo de ADN de bacterias. Los científicos lo abren para llevar un gen nuevo.","sw.gel":"Un laboratorio corta ADN y luego ordena los trozos por tamaño en una placa de gelatina llamada gel.","sw.insulin":"Para fabricar insulina humana (un medicamento para la diabetes), el gen de la insulina se mete en un plásmido de bacteria.","sw.dnaR1":"Nuestro ADN mide {L} kb (kb: mil letras de ADN), es un anillo y tiene {n} sitio EcoRI (lugares donde se puede cortar).","sw.dnaRN":"Nuestro ADN mide {L} kb (kb: mil letras de ADN), es un anillo y tiene {n} sitios EcoRI (lugares donde se puede cortar).","sw.dnaL1":"Nuestro ADN mide {L} kb (kb: mil letras de ADN), es un trozo recto y tiene {n} sitio EcoRI (lugares donde se puede cortar).","sw.dnaLN":"Nuestro ADN mide {L} kb (kb: mil letras de ADN), es un trozo recto y tiene {n} sitios EcoRI (lugares donde se puede cortar).","sw.gaattc":"EcoRI solo corta donde encuentra las letras <b>GAATTC</b>. Cada corte deja unos \"extremos pegajosos\" cortos que pueden unirse a otro ADN cortado igual.","sw.noneR":"Sin sitios no hay corte, así que el ADN sigue siendo <b>un anillo</b> de {L} kb.","sw.noneL":"Sin sitios no hay corte, así que el ADN sigue siendo <b>un trozo</b> de {L} kb.","sw.ring1":"Cortar un anillo una vez es como cortar una goma elástica: se abre en <b>1 trozo recto</b> de {L} kb.","sw.ringN":"Cortar un anillo es como cortar una goma elástica: {n} cortes dan <b>{c} trozos</b> (tantos como cortes). Tamaños: {list} kb.","sw.line1":"Cortar un palo recto: {n} corte da {n} + 1 = <b>{c} trozos</b>. Tamaños: {list} kb.","sw.lineN":"Cortar un palo recto: {n} cortes dan {n} + 1 = <b>{c} trozos</b>. Tamaños: {list} kb.","sw.band1":"En el gel hay solo una banda de {small} kb.","sw.gelN":"El ADN es arrastrado por el gel hacia el polo +. Los trozos pequeños pasan más rápido, así que el trozo de <b>{small} kb</b> llega más lejos.","sw.try":"Pruébalo: cambia entre forma recta y de anillo con el mismo número de sitios y cuenta las bandas de color en el carril \"muestra\" del gel.",
  "name":"Herramientas de la biotecnología: enzimas de restricción, vectores y electroforesis en gel",
  "fsub":"n = número de sitios EcoRI; un ADN lineal da n + 1 fragmentos y un plásmido circular da n; en el gel, los fragmentos pequeños avanzan más (d = distancia que recorre una banda, L = su longitud)",
  "idea":"La tecnología del ADN recombinante usa pocas herramientas. Las enzimas de restricción como EcoRI leen un palíndromo (GAATTC) y cortan las dos hebras dejando extremos cohesivos. La ADN ligasa une trozos cortados por la misma enzima. Un vector (plásmido) con origen de replicación, marcador de selección y sitio de clonación lleva el gen nuevo a un huésped como E. coli. La electroforesis en gel separa los fragmentos por tamaño: el ADN es negativo, va hacia el polo + y los trozos más pequeños llegan más lejos.",
  "p.L":"longitud del ADN","p.n":"sitios EcoRI n","p.sh":"forma del ADN (━ lineal, ◯ circular)",
  "ex.ecori":"✂️ Cortar el ADN en GAATTC","ex.plasmid":"⭕ Un plásmido como vector de clonación","ex.gel":"🧪 Bandas de ADN en un gel","ex.insulin":"💉 Fabricar insulina humana",
  "sh.l":"lineal","sh.c":"circular (plásmido)",
  "v.c":"fragmentos","v.fr":"tamaños de los fragmentos","v.far":"llega más lejos","v.exp":"sitios esperados al azar (1 cada 4096 pb)",
  "t1":"Un ADN {sh} de {L} kb con {n} sitios EcoRI da {c} fragmentos: {list} kb. El trozo de {s} kb llega más lejos en el gel.",
  "t1.0":"Un ADN {sh} de {L} kb sin sitio EcoRI no se corta: sigue siendo un círculo de {L} kb.",
  "t2":"EcoRI lee el palíndromo 5′ GAATTC 3′ (igual en las dos hebras leídas 5′→3′) y corta entre G y A, dejando extremos cohesivos AATT de una sola hebra. Dos trozos cortados por la misma enzima pueden aparearse y la ADN ligasa los une.",
  "t3.ecori":"Las enzimas de restricción vienen de bacterias, que las usan para cortar el ADN de los virus que las atacan. Cada enzima tiene su propio sitio de reconocimiento; EcoRI viene de la cepa RY 13 de E. coli.",
  "t3.plasmid":"Un buen vector de clonación tiene un origen de replicación (ori) para hacer copias, un marcador de selección como un gen de resistencia a un antibiótico para elegir las células transformadas y un solo sitio para cada enzima. Cortar en un sitio abre el círculo para el gen nuevo.",
  "t3.gel":"En la electroforesis en gel, el ADN se coloca en pocillos de un gel de agarosa; es negativo, así que avanza hacia el polo +, y los trozos pequeños pasan más rápido por los poros. Las bandas se tiñen, se ven con luz ultravioleta, se recortan y se purifican (elución).",
  "t3.insulin":"La insulina humana tiene dos cadenas cortas, A y B. En 1983 se colocó ADN de cada cadena en plásmidos de E. coli; las bacterias fabricaron las cadenas, que se unieron con puentes disulfuro para formar insulina para las personas con diabetes.",
  "t4":"Pregunta: ¿por qué el vector y el ADN extraño deben cortarse con la misma enzima? ¿Qué banda recortarías para obtener el fragmento de {s} kb y por qué está más cerca del polo +?",
  "c.set.ecori":"Laboratorio escolar: modelo de EcoRI","c.set.plasmid":"Laboratorio de investigación: clonación","c.set.gel":"Laboratorio de análisis: un gel","c.set.insulin":"Fábrica: insulina de bacterias",
  "c.map":"mapa del ADN: sitios EcoRI","c.count":"{n} sitios → {c} fragmentos","c.site":"sitio EcoRI: 5′ GAATTC 3′","c.sticky":"corte entre G y A: extremos cohesivos","c.pal":"palíndromo: la misma secuencia en ambas hebras, leída 5′→3′",
  "c.gel":"gel de agarosa","c.lad":"marcador","c.smp":"muestra","c.small":"el ADN es negativo: va al polo +; los trozos pequeños avanzan más","c.kb":"tamaño de las bandas en kb",
  "q1":"En la pizarra: un ADN {sh} de {L} kb con {n} sitios EcoRI. ¿Cuántos fragmentos se forman y cuál llega más lejos en el gel?",
  "s1l":"ADN lineal: n sitios dan n + 1 = {c} fragmentos","s1c":"ADN circular: n sitios dan n = {c} fragmentos (un círculo sin cortar sigue siendo 1)","s1b":"Tamaños: {list} kb; el más pequeño, {s} kb, llega más lejos","a1":"{c} fragmentos ({list} kb); el de {s} kb llega más lejos",
  "q2":"EcoRI reconoce un sitio de 6 bases. En un ADN al azar de {L} pb, ¿cuántos sitios EcoRI esperarías encontrar por azar?",
  "a2":"unos {k} sitios",
  "q3":"Se usa un plásmido con el sitio de clonación dentro del gen lacZ. En una placa con X-gal crecen {N} colonias: {b} azules y {w} blancas. ¿Qué colonias llevan el plásmido recombinante y qué porcentaje es?",
  "s3a":"El inserto rompe el gen lacZ (inactivación insercional): sin β-galactosidasa no hay color azul, así que las recombinantes son blancas","a3":"las {w} colonias blancas ({pc} %)",
  "q4":"Se fabrica un gen para una cadena de proteína de {a} aminoácidos y se pone en un plásmido, como se hizo con las dos cadenas de la insulina. ¿Cuántos pares de bases hacen falta, con un codón de parada?",
  "s4a":"Cada aminoácido necesita un codón de 3 bases; suma 3 por el codón de parada","a4":"{bp} pb"
 },
 hi:{
  "sw.ecori":"हम डीएनए के एक टुकड़े को इकोआर-I नाम के \"काटने वाले एंजाइम\" से काटते हैं, जो डीएनए के लिए कैंची जैसा है।","sw.plasmid":"प्लाज़्मिड जीवाणुओं का डीएनए का एक छोटा छल्ला है। वैज्ञानिक नया जीन ले जाने के लिए इसे खोलते हैं।","sw.gel":"एक प्रयोगशाला डीएनए काटती है और फिर टुकड़ों को जेल नाम की जेली जैसी परत पर आकार के अनुसार छाँटती है।","sw.insulin":"मानव इंसुलिन (मधुमेह की दवा) बनाने के लिए इंसुलिन जीन को जीवाणु के प्लाज़्मिड में डाला जाता है।","sw.dnaR1":"हमारा डीएनए {L} kb लंबा है (kb: डीएनए के हज़ार अक्षर), यह एक छल्ला है, और इसमें इकोआर-I के {n} स्थल हैं (जहाँ इसे काटा जा सकता है)।","sw.dnaRN":"हमारा डीएनए {L} kb लंबा है (kb: डीएनए के हज़ार अक्षर), यह एक छल्ला है, और इसमें इकोआर-I के {n} स्थल हैं (जहाँ इसे काटा जा सकता है)।","sw.dnaL1":"हमारा डीएनए {L} kb लंबा है (kb: डीएनए के हज़ार अक्षर), यह एक सीधा टुकड़ा है, और इसमें इकोआर-I के {n} स्थल हैं (जहाँ इसे काटा जा सकता है)।","sw.dnaLN":"हमारा डीएनए {L} kb लंबा है (kb: डीएनए के हज़ार अक्षर), यह एक सीधा टुकड़ा है, और इसमें इकोआर-I के {n} स्थल हैं (जहाँ इसे काटा जा सकता है)।","sw.gaattc":"इकोआर-I केवल वहीं काटता है जहाँ उसे अक्षर <b>G-A-A-T-T-C</b> मिलते हैं। हर कट छोटे \"चिपचिपे सिरे\" छोड़ता है जो इसी तरह कटे दूसरे डीएनए से जुड़ सकते हैं।","sw.noneR":"कोई स्थल न हो तो कोई कट नहीं, इसलिए डीएनए {L} kb का <b>एक छल्ला</b> ही रहता है।","sw.noneL":"कोई स्थल न हो तो कोई कट नहीं, इसलिए डीएनए {L} kb का <b>एक टुकड़ा</b> ही रहता है।","sw.ring1":"छल्ले को एक बार काटना रबर बैंड काटने जैसा है: यह {L} kb के <b>1 सीधे टुकड़े</b> में खुल जाता है।","sw.ringN":"छल्ले को काटना रबर बैंड काटने जैसा है: {n} कट से <b>{c} टुकड़े</b> मिलते हैं (कटों जितने ही)। आकार: {list} kb।","sw.line1":"सीधी छड़ काटना: {n} कट से {n} + 1 = <b>{c} टुकड़े</b> मिलते हैं। आकार: {list} kb।","sw.lineN":"सीधी छड़ काटना: {n} कट से {n} + 1 = <b>{c} टुकड़े</b> मिलते हैं। आकार: {list} kb।","sw.band1":"जेल पर {small} kb की बस एक पट्टी है।","sw.gelN":"डीएनए जेल में + सिरे की ओर खिंचता है। छोटे टुकड़े तेज़ी से निकलते हैं, इसलिए <b>{small} kb</b> का टुकड़ा सबसे दूर जाता है।","sw.try":"करके देखें: स्थलों की संख्या वही रखकर सीधे और छल्ले के आकार के बीच बदलें, और जेल की \"नमूना\" पंक्ति में रंगीन पट्टियाँ गिनें।",
  "name":"जैव प्रौद्योगिकी के साधन: प्रतिबंधन एंजाइम, संवाहक और जेल वैद्युतकण संचलन",
  "fsub":"n = इकोआर-I स्थलों की संख्या; रैखिक डीएनए से n + 1 खंड, वृत्ताकार प्लाज़्मिड से n खंड; जेल में छोटे खंड अधिक दूर जाते हैं (d = पट्टी द्वारा तय दूरी, L = उसकी लंबाई)",
  "idea":"पुनर्योगज डीएनए तकनीक कुछ साधनों का उपयोग करती है। इकोआर-I जैसे प्रतिबंधन एंजाइम एक पैलिंड्रोम (5′ G-A-A-T-T-C 3′) पढ़कर दोनों रज्जुक काटते हैं और चिपचिपे सिरे छोड़ते हैं। डीएनए लाइगेज एक ही एंजाइम से कटे टुकड़ों को जोड़ता है। प्रतिकृतियन उद्भव, वरण योग्य चिह्नक और क्लोनिंग स्थल वाला संवाहक (प्लाज़्मिड) नया जीन ई. कोलाई जैसे परपोषी में ले जाता है। जेल वैद्युतकण संचलन डीएनए खंडों को आकार से अलग करता है: डीएनए ऋणात्मक है, + इलेक्ट्रोड की ओर जाता है, और सबसे छोटे खंड सबसे दूर।",
  "p.L":"डीएनए की लंबाई","p.n":"इकोआर-I स्थल n","p.sh":"डीएनए का आकार (━ रैखिक, ◯ वृत्ताकार)",
  "ex.ecori":"✂️ डीएनए को पैलिंड्रोम स्थल पर काटना","ex.plasmid":"⭕ प्लाज़्मिड क्लोनिंग संवाहक","ex.gel":"🧪 जेल पर डीएनए की पट्टियाँ","ex.insulin":"💉 मानव इंसुलिन बनाना",
  "sh.l":"रैखिक","sh.c":"वृत्ताकार (प्लाज़्मिड)",
  "v.c":"खंड","v.fr":"खंडों के आकार","v.far":"सबसे दूर जाता है","v.exp":"संयोग से अपेक्षित स्थल (हर 4096 क्षारक युग्म में 1)",
  "t1":"{L} kb का {sh} डीएनए, {n} इकोआर-I स्थलों के साथ, {c} खंड देता है: {list} kb। {s} kb का टुकड़ा जेल में सबसे दूर जाता है।",
  "t1.0":"बिना इकोआर-I स्थल वाला {L} kb का {sh} डीएनए नहीं कटता: वह {L} kb का एक ही वृत्त रहता है।",
  "t2":"इकोआर-I पैलिंड्रोम 5′ G-A-A-T-T-C 3′ पढ़ता है (दोनों रज्जुकों पर 5′→3′ पढ़ने पर एक जैसा) और G तथा A के बीच काटता है, जिससे एकल रज्जुक वाले चिपचिपे सिरे बचते हैं। एक ही एंजाइम से कटे कोई भी दो टुकड़े जुड़ सकते हैं और डीएनए लाइगेज उन्हें पक्का कर देता है।",
  "t3.ecori":"प्रतिबंधन एंजाइम जीवाणुओं से मिलते हैं, जो इनसे हमला करने वाले विषाणुओं का डीएनए काटते हैं। हर एंजाइम का अपना पहचान स्थल होता है; इकोआर-I ई. कोलाई के आरवाई 13 प्रभेद से मिलता है।",
  "t3.plasmid":"अच्छे क्लोनिंग संवाहक में प्रतियाँ बनाने के लिए प्रतिकृतियन उद्भव, रूपांतरित कोशिकाएँ चुनने के लिए वरण योग्य चिह्नक (जैसे प्रतिजैविक-प्रतिरोधी जीन) और हर एंजाइम का एक ही स्थल होता है। एक स्थल पर काटने से वृत्त नए जीन के लिए खुल जाता है।",
  "t3.gel":"जेल वैद्युतकण संचलन में डीएनए अगारोज़ जेल के कूपों में डाला जाता है; वह ऋणात्मक है, इसलिए + इलेक्ट्रोड की ओर चलता है, और छोटे टुकड़े छिद्रों से तेज़ निकलते हैं। पट्टियों को अभिरंजित कर पराबैंगनी प्रकाश में देखा जाता है, काटकर निकाला और शुद्ध किया जाता है (निक्षालन)।",
  "t3.insulin":"मानव इंसुलिन में दो छोटी शृंखलाएँ, A और B होती हैं। 1983 में हर शृंखला का डीएनए ई. कोलाई के प्लाज़्मिड में डाला गया; जीवाणुओं ने शृंखलाएँ बनाईं, जिन्हें डाइसल्फ़ाइड बंधों से जोड़कर मधुमेह रोगियों के लिए इंसुलिन बना।",
  "t4":"पूछिए: संवाहक और बाहरी डीएनए को एक ही एंजाइम से क्यों काटना चाहिए? {s} kb का खंड पाने के लिए कौन-सी पट्टी काटेंगे, और वह + सिरे के सबसे पास क्यों है?",
  "c.set.ecori":"विद्यालय प्रयोगशाला: इकोआर-I का मॉडल","c.set.plasmid":"शोध प्रयोगशाला: क्लोनिंग","c.set.gel":"जाँच प्रयोगशाला: जेल चलाना","c.set.insulin":"कारखाना: जीवाणुओं से इंसुलिन",
  "c.map":"डीएनए मानचित्र: इकोआर-I स्थल","c.count":"{n} स्थल → {c} खंड","c.site":"इकोआर-I स्थल: पैलिंड्रोम","c.sticky":"G और A के बीच कटाव: चिपचिपे सिरे","c.pal":"पैलिंड्रोम: दोनों रज्जुकों पर 5′→3′ एक ही अनुक्रम",
  "c.gel":"अगारोज़ जेल","c.lad":"मानक","c.smp":"नमूना","c.small":"डीएनए ऋणात्मक है: + की ओर जाता है; छोटे टुकड़े अधिक दूर","c.kb":"पट्टियों का आकार kb में",
  "q1":"बोर्ड पर: {L} kb का {sh} डीएनए, {n} इकोआर-I स्थल। कितने खंड बनेंगे, और जेल में कौन-सा सबसे दूर जाएगा?",
  "s1l":"रैखिक डीएनए: n स्थल → n + 1 = {c} खंड","s1c":"वृत्ताकार डीएनए: n स्थल → n = {c} खंड (बिना कटा वृत्त 1 ही रहता है)","s1b":"आकार: {list} kb; सबसे छोटा, {s} kb, सबसे दूर जाता है","a1":"{c} खंड ({list} kb); {s} kb सबसे दूर",
  "q2":"इकोआर-I 6 क्षारकों का स्थल पहचानता है। {L} क्षारक युग्म के यादृच्छिक डीएनए में संयोग से कितने इकोआर-I स्थल अपेक्षित हैं?",
  "a2":"लगभग {k} स्थल",
  "q3":"ऐसा प्लाज़्मिड लिया गया जिसका क्लोनिंग स्थल लैक-Z जीन के भीतर है। क्रोमोजेनिक पदार्थ वाली प्लेट पर {N} निवह उगते हैं: {b} नीले और {w} सफ़ेद। पुनर्योगज प्लाज़्मिड किन निवहों में है, और यह कितना प्रतिशत है?",
  "s3a":"निवेशित डीएनए लैक-Z जीन को तोड़ देता है (निवेशी निष्क्रियता): β-गैलेक्टोसिडेज़ नहीं, नीला रंग नहीं, इसलिए पुनर्योगज सफ़ेद होते हैं","a3":"{w} सफ़ेद निवह ({pc} %)",
  "q4":"{a} अमीनो अम्लों वाली प्रोटीन शृंखला का जीन बनाकर प्लाज़्मिड में डाला जाता है, जैसा इंसुलिन की दोनों शृंखलाओं के लिए किया गया। एक समापन कोडॉन सहित कितने क्षारक युग्म चाहिए?",
  "s4a":"हर अमीनो अम्ल के लिए 3 क्षारकों का एक कोडॉन; समापन कोडॉन के 3 जोड़िए","a4":"{bp} क्षारक युग्म"
 },
 te:{
  "sw.ecori":"మనం డీఎన్ఏ ముక్కను ఇకోఆర్-I అనే \"కత్తిరించే ఎంజైమ్\" తో కత్తిరిస్తాం, అది డీఎన్ఏకు కత్తెర లాంటిది.","sw.plasmid":"ప్లాస్మిడ్ అంటే బ్యాక్టీరియా డీఎన్ఏ చిన్న ఉంగరం. కొత్త జన్యువును మోయడానికి శాస్త్రవేత్తలు దాన్ని తెరుస్తారు.","sw.gel":"ఒక ప్రయోగశాల డీఎన్ఏను కత్తిరించి, ముక్కలను జెల్ అనే జెల్లీ పలకపై పరిమాణం ప్రకారం వేరు చేస్తుంది.","sw.insulin":"మానవ ఇన్సులిన్ (మధుమేహానికి మందు) తయారీకి ఇన్సులిన్ జన్యువును బ్యాక్టీరియా ప్లాస్మిడ్‌లో పెడతారు.","sw.dnaR1":"మన డీఎన్ఏ పొడవు {L} kb (kb: వెయ్యి డీఎన్ఏ అక్షరాలు), ఇది ఉంగరం ఆకారం, దీనిలోని ఇకోఆర్-I స్థానాలు (కత్తిరించగల చోట్లు): {n}.","sw.dnaRN":"మన డీఎన్ఏ పొడవు {L} kb (kb: వెయ్యి డీఎన్ఏ అక్షరాలు), ఇది ఉంగరం ఆకారం, దీనిలోని ఇకోఆర్-I స్థానాలు (కత్తిరించగల చోట్లు): {n}.","sw.dnaL1":"మన డీఎన్ఏ పొడవు {L} kb (kb: వెయ్యి డీఎన్ఏ అక్షరాలు), ఇది తిన్నని ముక్క, దీనిలోని ఇకోఆర్-I స్థానాలు (కత్తిరించగల చోట్లు): {n}.","sw.dnaLN":"మన డీఎన్ఏ పొడవు {L} kb (kb: వెయ్యి డీఎన్ఏ అక్షరాలు), ఇది తిన్నని ముక్క, దీనిలోని ఇకోఆర్-I స్థానాలు (కత్తిరించగల చోట్లు): {n}.","sw.gaattc":"ఇకోఆర్-I <b>G-A-A-T-T-C</b> అక్షరాలు కనిపించిన చోట మాత్రమే కత్తిరిస్తుంది. ప్రతి కోత చిన్న \"జిగట కొనలను\" వదులుతుంది, అవి అలాగే కత్తిరించిన వేరే డీఎన్ఏతో కలవగలవు.","sw.noneR":"స్థానాలు లేకపోతే కోత లేదు, కాబట్టి డీఎన్ఏ {L} kb <b>ఒకే ఉంగరంగా</b> ఉంటుంది.","sw.noneL":"స్థానాలు లేకపోతే కోత లేదు, కాబట్టి డీఎన్ఏ {L} kb <b>ఒకే ముక్కగా</b> ఉంటుంది.","sw.ring1":"ఉంగరాన్ని ఒకసారి కత్తిరించడం రబ్బరు బ్యాండును కత్తిరించినట్లు: అది {L} kb <b>1 తిన్నని ముక్కగా</b> తెరుచుకుంటుంది.","sw.ringN":"ఉంగరాన్ని కత్తిరించడం రబ్బరు బ్యాండును కత్తిరించినట్లు: కోతలు {n} అయితే <b>ముక్కలు {c}</b> (కోతలన్నే). పరిమాణాలు: {list} kb.","sw.line1":"తిన్నని కర్రను కత్తిరించడం: కోతలు {n} అయితే ముక్కలు {n} + 1 = <b>{c}</b>. పరిమాణాలు: {list} kb.","sw.lineN":"తిన్నని కర్రను కత్తిరించడం: కోతలు {n} అయితే ముక్కలు {n} + 1 = <b>{c}</b>. పరిమాణాలు: {list} kb.","sw.band1":"జెల్‌పై {small} kb ఉన్న ఒకే పట్టీ ఉంటుంది.","sw.gelN":"డీఎన్ఏ జెల్ గుండా + కొన వైపు లాగబడుతుంది. చిన్న ముక్కలు వేగంగా జారతాయి, కాబట్టి <b>{small} kb</b> ముక్క అందరికంటే దూరం వెళ్తుంది.","sw.try":"ప్రయత్నించండి: స్థానాల సంఖ్య అదే ఉంచి తిన్నని, ఉంగరం ఆకారాల మధ్య మార్చి, జెల్ \"నమూనా\" వరుసలో రంగు పట్టీలను లెక్కించండి.",
  "name":"జీవసాంకేతిక పరికరాలు: నిరోధక ఎంజైమ్‌లు, వాహకాలు, జెల్ ఎలక్ట్రోఫోరెసిస్",
  "fsub":"n = ఇకోఆర్-I స్థానాల సంఖ్య; రేఖీయ డీఎన్ఏ n + 1 ముక్కలు, వృత్తాకార ప్లాస్మిడ్ n ముక్కలు ఇస్తాయి; జెల్‌లో చిన్న ముక్కలు ఎక్కువ దూరం పోతాయి (d = పట్టీ ప్రయాణించే దూరం, L = దాని పొడవు)",
  "idea":"పునఃసంయోజక డీఎన్ఏ సాంకేతికత కొన్ని పరికరాలను వాడుతుంది. ఇకోఆర్-I వంటి నిరోధక ఎంజైమ్‌లు పాలిండ్రోమ్‌ను (5′ G-A-A-T-T-C 3′) చదివి రెండు పోగులనూ కత్తిరించి జిగట కొనలను వదులుతాయి. ఒకే ఎంజైమ్‌తో కత్తిరించిన ముక్కలను డీఎన్ఏ లైగేజ్ కలుపుతుంది. ప్రతికృతి మూలం, ఎంపిక చిహ్నం, క్లోనింగ్ స్థానం ఉన్న వాహకం (ప్లాస్మిడ్) కొత్త జన్యువును ఇ. కోలై వంటి అతిథేయిలోకి తీసుకువెళ్తుంది. జెల్ ఎలక్ట్రోఫోరెసిస్ డీఎన్ఏ ముక్కలను పరిమాణం ప్రకారం వేరు చేస్తుంది: డీఎన్ఏ రుణావేశం గలది, + ఎలక్ట్రోడ్ వైపు కదులుతుంది; అతి చిన్న ముక్కలు అతి దూరం.",
  "p.L":"డీఎన్ఏ పొడవు","p.n":"ఇకోఆర్-I స్థానాలు n","p.sh":"డీఎన్ఏ ఆకారం (━ రేఖీయ, ◯ వృత్తాకార)",
  "ex.ecori":"✂️ పాలిండ్రోమ్ స్థానం వద్ద డీఎన్ఏ కత్తిరింపు","ex.plasmid":"⭕ ప్లాస్మిడ్ క్లోనింగ్ వాహకం","ex.gel":"🧪 జెల్‌పై డీఎన్ఏ పట్టీలు","ex.insulin":"💉 మానవ ఇన్సులిన్ తయారీ",
  "sh.l":"రేఖీయ","sh.c":"వృత్తాకార (ప్లాస్మిడ్)",
  "v.c":"ముక్కలు","v.fr":"ముక్కల పరిమాణాలు","v.far":"అతి దూరం పోయేది","v.exp":"యాదృచ్ఛికంగా ఆశించే స్థానాలు (ప్రతి 4096 క్షార జతలకు 1)",
  "t1":"{L} kb {sh} డీఎన్ఏ, {n} ఇకోఆర్-I స్థానాలతో, {c} ముక్కలు ఇస్తుంది: {list} kb. {s} kb ముక్క జెల్‌లో అతి దూరం పోతుంది.",
  "t1.0":"ఇకోఆర్-I స్థానం లేని {L} kb {sh} డీఎన్ఏ కత్తిరించబడదు: అది {L} kb ఒకే వృత్తంగా ఉంటుంది.",
  "t2":"ఇకోఆర్-I పాలిండ్రోమ్ 5′ G-A-A-T-T-C 3′ ను చదువుతుంది (రెండు పోగులపై 5′→3′ చదివితే ఒకటే) మరియు G, A మధ్య కత్తిరించి ఏక పోగు జిగట కొనలను వదులుతుంది. ఒకే ఎంజైమ్‌తో కత్తిరించిన ఏ రెండు ముక్కలైనా జతకట్టగలవు; డీఎన్ఏ లైగేజ్ వాటిని అతుకుతుంది.",
  "t3.ecori":"నిరోధక ఎంజైమ్‌లు బ్యాక్టీరియా నుండి వస్తాయి; దాడి చేసే వైరస్‌ల డీఎన్ఏను కత్తిరించడానికి అవి వీటిని వాడతాయి. ప్రతి ఎంజైమ్‌కు సొంత గుర్తింపు స్థానం ఉంటుంది; ఇకోఆర్-I ఇ. కోలై ఆర్‌వై 13 జాతి నుండి వస్తుంది.",
  "t3.plasmid":"మంచి క్లోనింగ్ వాహకానికి నకళ్ళు చేయడానికి ప్రతికృతి మూలం, రూపాంతరిత కణాలను ఎంచుకోవడానికి ఎంపిక చిహ్నం (ఉదా. ప్రతిజైవిక నిరోధక జన్యువు), ప్రతి ఎంజైమ్‌కు ఒకే స్థానం ఉండాలి. ఒక స్థానం వద్ద కత్తిరిస్తే వృత్తం కొత్త జన్యువు కోసం తెరుచుకుంటుంది.",
  "t3.gel":"జెల్ ఎలక్ట్రోఫోరెసిస్‌లో డీఎన్ఏను అగరోజ్ జెల్ గుంటల్లో వేస్తారు; అది రుణావేశం గలది కాబట్టి + ఎలక్ట్రోడ్ వైపు కదులుతుంది, చిన్న ముక్కలు రంధ్రాల గుండా వేగంగా జారుతాయి. పట్టీలను రంజనం చేసి అతినీలలోహిత కాంతిలో చూసి, కత్తిరించి శుద్ధి చేస్తారు (ఇల్యూషన్).",
  "t3.insulin":"మానవ ఇన్సులిన్‌లో A, B అనే రెండు చిన్న గొలుసులు ఉంటాయి. 1983లో ప్రతి గొలుసు డీఎన్ఏను ఇ. కోలై ప్లాస్మిడ్‌లలో చేర్చారు; బ్యాక్టీరియా గొలుసులను తయారు చేసింది, వాటిని డైసల్ఫైడ్ బంధాలతో కలిపి మధుమేహ రోగులకు ఇన్సులిన్ తయారైంది.",
  "t4":"అడగండి: వాహకాన్ని, బయటి డీఎన్ఏను ఒకే ఎంజైమ్‌తో ఎందుకు కత్తిరించాలి? {s} kb ముక్క కోసం ఏ పట్టీని కత్తిరిస్తారు, అది + కొనకు ఎందుకు దగ్గరగా ఉంది?",
  "c.set.ecori":"పాఠశాల ప్రయోగశాల: ఇకోఆర్-I నమూనా","c.set.plasmid":"పరిశోధన ప్రయోగశాల: క్లోనింగ్","c.set.gel":"పరీక్ష ప్రయోగశాల: జెల్ నడపడం","c.set.insulin":"కర్మాగారం: బ్యాక్టీరియా నుండి ఇన్సులిన్",
  "c.map":"డీఎన్ఏ పటం: ఇకోఆర్-I స్థానాలు","c.count":"{n} స్థానాలు → {c} ముక్కలు","c.site":"ఇకోఆర్-I స్థానం: పాలిండ్రోమ్","c.sticky":"G, A మధ్య కోత: జిగట కొనలు","c.pal":"పాలిండ్రోమ్: రెండు పోగులపై 5′→3′ ఒకే క్రమం",
  "c.gel":"అగరోజ్ జెల్","c.lad":"ప్రమాణం","c.smp":"నమూనా","c.small":"డీఎన్ఏ రుణావేశం: + వైపు కదులుతుంది; చిన్న ముక్కలు ఎక్కువ దూరం","c.kb":"పట్టీల పరిమాణం kb లో",
  "q1":"బోర్డుపై: {L} kb {sh} డీఎన్ఏ, {n} ఇకోఆర్-I స్థానాలు. ఎన్ని ముక్కలు ఏర్పడతాయి, జెల్‌లో ఏది అతి దూరం పోతుంది?",
  "s1l":"రేఖీయ డీఎన్ఏ: n స్థానాలు → n + 1 = {c} ముక్కలు","s1c":"వృత్తాకార డీఎన్ఏ: n స్థానాలు → n = {c} ముక్కలు (కత్తిరించని వృత్తం 1 గానే)","s1b":"పరిమాణాలు: {list} kb; అతి చిన్నది, {s} kb, అతి దూరం","a1":"{c} ముక్కలు ({list} kb); {s} kb అతి దూరం",
  "q2":"ఇకోఆర్-I 6 క్షారాల స్థానాన్ని గుర్తిస్తుంది. {L} క్షార జతల యాదృచ్ఛిక డీఎన్ఏలో యాదృచ్ఛికంగా ఎన్ని ఇకోఆర్-I స్థానాలు ఆశించవచ్చు?",
  "a2":"సుమారు {k} స్థానాలు",
  "q3":"క్లోనింగ్ స్థానం లాక్-Z జన్యువు లోపల ఉన్న ప్లాస్మిడ్‌ను వాడారు. వర్ణజనక పదార్థం ఉన్న పలకపై {N} కాలనీలు పెరిగాయి: {b} నీలం, {w} తెలుపు. పునఃసంయోజక ప్లాస్మిడ్ ఏ కాలనీల్లో ఉంది, అది ఎంత శాతం?",
  "s3a":"చేర్చిన డీఎన్ఏ లాక్-Z జన్యువును భగ్నం చేస్తుంది (చొప్పింపు నిష్క్రియత): β-గెలాక్టోసిడేజ్ లేదు, నీలి రంగు లేదు, కాబట్టి పునఃసంయోజకాలు తెలుపు","a3":"{w} తెల్ల కాలనీలు ({pc} %)",
  "q4":"{a} అమైనో ఆమ్లాల ప్రోటీన్ గొలుసు కోసం జన్యువును తయారు చేసి ప్లాస్మిడ్‌లో చేర్చారు, ఇన్సులిన్ రెండు గొలుసులకు చేసినట్లు. ఒక ముగింపు కోడాన్‌తో కలిపి ఎన్ని క్షార జతలు కావాలి?",
  "s4a":"ప్రతి అమైనో ఆమ్లానికి 3 క్షారాల ఒక కోడాన్; ముగింపు కోడాన్‌కు 3 కలపండి","a4":"{bp} క్షార జతలు"
 },
 ta:{
  "sw.ecori":"டிஎன்ஏ துண்டை இகோஆர்-I என்ற \"வெட்டும் நொதியால்\" வெட்டுகிறோம்; அது டிஎன்ஏ வுக்குக் கத்தரிக்கோல் போன்றது.","sw.plasmid":"பிளாஸ்மிட் என்பது பாக்டீரியாவின் சிறிய டிஎன்ஏ வளையம். புதிய மரபணுவைச் சுமக்க அறிவியலாளர்கள் அதைத் திறக்கிறார்கள்.","sw.gel":"ஓர் ஆய்வகம் டிஎன்ஏ வை வெட்டி, துண்டுகளைக் கூழ்மம் எனப்படும் ஜெல்லி பலகையில் அளவுப்படி பிரிக்கிறது.","sw.insulin":"மனித இன்சுலின் (நீரிழிவுக்கான மருந்து) தயாரிக்க, இன்சுலின் மரபணு பாக்டீரியா பிளாஸ்மிட்டில் வைக்கப்படுகிறது.","sw.dnaR1":"நம் டிஎன்ஏ வின் நீளம் {L} kb (kb: ஆயிரம் டிஎன்ஏ எழுத்துகள்), இது ஒரு வளையம்; இதிலுள்ள இகோஆர்-I இடங்கள் (வெட்டக்கூடிய இடங்கள்): {n}.","sw.dnaRN":"நம் டிஎன்ஏ வின் நீளம் {L} kb (kb: ஆயிரம் டிஎன்ஏ எழுத்துகள்), இது ஒரு வளையம்; இதிலுள்ள இகோஆர்-I இடங்கள் (வெட்டக்கூடிய இடங்கள்): {n}.","sw.dnaL1":"நம் டிஎன்ஏ வின் நீளம் {L} kb (kb: ஆயிரம் டிஎன்ஏ எழுத்துகள்), இது ஒரு நேரான துண்டு; இதிலுள்ள இகோஆர்-I இடங்கள் (வெட்டக்கூடிய இடங்கள்): {n}.","sw.dnaLN":"நம் டிஎன்ஏ வின் நீளம் {L} kb (kb: ஆயிரம் டிஎன்ஏ எழுத்துகள்), இது ஒரு நேரான துண்டு; இதிலுள்ள இகோஆர்-I இடங்கள் (வெட்டக்கூடிய இடங்கள்): {n}.","sw.gaattc":"இகோஆர்-I <b>G-A-A-T-T-C</b> எழுத்துகளைக் காணும் இடத்தில் மட்டுமே வெட்டுகிறது. ஒவ்வொரு வெட்டும் குட்டையான \"ஒட்டும் முனைகளை\" விடுகிறது; அவை அதே போல் வெட்டப்பட்ட வேறு டிஎன்ஏ உடன் இணையலாம்.","sw.noneR":"இடங்கள் இல்லையென்றால் வெட்டு இல்லை, எனவே டிஎன்ஏ {L} kb <b>ஒரே வளையமாக</b> இருக்கிறது.","sw.noneL":"இடங்கள் இல்லையென்றால் வெட்டு இல்லை, எனவே டிஎன்ஏ {L} kb <b>ஒரே துண்டாக</b> இருக்கிறது.","sw.ring1":"வளையத்தை ஒருமுறை வெட்டுவது ரப்பர் பட்டையை வெட்டுவது போல: அது {L} kb <b>1 நேரான துண்டாகத்</b> திறக்கிறது.","sw.ringN":"வளையத்தை வெட்டுவது ரப்பர் பட்டையை வெட்டுவது போல: வெட்டுகள் {n} என்றால் <b>துண்டுகள் {c}</b> (வெட்டுகளின் அதே எண்ணிக்கை). அளவுகள்: {list} kb.","sw.line1":"நேரான குச்சியை வெட்டுதல்: வெட்டுகள் {n} என்றால் துண்டுகள் {n} + 1 = <b>{c}</b>. அளவுகள்: {list} kb.","sw.lineN":"நேரான குச்சியை வெட்டுதல்: வெட்டுகள் {n} என்றால் துண்டுகள் {n} + 1 = <b>{c}</b>. அளவுகள்: {list} kb.","sw.band1":"கூழ்மத்தில் {small} kb உள்ள ஒரே பட்டை உள்ளது.","sw.gelN":"டிஎன்ஏ கூழ்மத்தின் வழியே + முனையை நோக்கி இழுக்கப்படுகிறது. சிறிய துண்டுகள் வேகமாக நழுவுகின்றன, எனவே <b>{small} kb</b> துண்டு மிகத் தொலைவு செல்கிறது.","sw.try":"முயன்று பாருங்கள்: இடங்களின் எண்ணிக்கையை அப்படியே வைத்து நேரான, வளைய வடிவங்களுக்கு இடையே மாற்றி, கூழ்மத்தின் \"மாதிரி\" பாதையில் வண்ணப் பட்டைகளை எண்ணுங்கள்.",
  "name":"உயிரித் தொழில்நுட்பக் கருவிகள்: கட்டுப்படுத்தும் நொதிகள், கடத்திகள், கூழ்ம மின்னாற்பிரிப்பு",
  "fsub":"n = இகோஆர்-I இடங்களின் எண்ணிக்கை; நேரியல் டிஎன்ஏ n + 1 துண்டுகள், வட்டப் பிளாஸ்மிட் n துண்டுகள் தரும்; கூழ்மத்தில் சிறிய துண்டுகள் அதிக தூரம் செல்லும் (d = பட்டை செல்லும் தூரம், L = அதன் நீளம்)",
  "idea":"மறுசேர்க்கை டிஎன்ஏ தொழில்நுட்பம் சில கருவிகளைப் பயன்படுத்துகிறது. இகோஆர்-I போன்ற கட்டுப்படுத்தும் நொதிகள் ஒரு பாலின்ட்ரோமைப் (5′ G-A-A-T-T-C 3′) படித்து இரு இழைகளையும் வெட்டி ஒட்டும் முனைகளை விடுகின்றன. ஒரே நொதியால் வெட்டப்பட்ட துண்டுகளை டிஎன்ஏ லைகேஸ் இணைக்கிறது. இரட்டிப்பாதல் தொடக்கம், தேர்ந்தெடுக்கும் குறிப்பான், நகலாக்க இடம் கொண்ட கடத்தி (பிளாஸ்மிட்) புதிய மரபணுவை இ. கோலை போன்ற விருந்தோம்பியில் சேர்க்கிறது. கூழ்ம மின்னாற்பிரிப்பு டிஎன்ஏ துண்டுகளை அளவால் பிரிக்கிறது: டிஎன்ஏ எதிர்மின்னூட்டம் கொண்டது, + மின்முனை நோக்கிச் செல்கிறது; மிகச் சிறியவை மிக தூரம்.",
  "p.L":"டிஎன்ஏ நீளம்","p.n":"இகோஆர்-I இடங்கள் n","p.sh":"டிஎன்ஏ வடிவம் (━ நேரியல், ◯ வட்டம்)",
  "ex.ecori":"✂️ பாலின்ட்ரோம் இடத்தில் டிஎன்ஏ வெட்டுதல்","ex.plasmid":"⭕ பிளாஸ்மிட் நகலாக்கக் கடத்தி","ex.gel":"🧪 கூழ்மத்தில் டிஎன்ஏ பட்டைகள்","ex.insulin":"💉 மனித இன்சுலின் தயாரிப்பு",
  "sh.l":"நேரியல்","sh.c":"வட்டம் (பிளாஸ்மிட்)",
  "v.c":"துண்டுகள்","v.fr":"துண்டுகளின் அளவுகள்","v.far":"மிக தூரம் செல்வது","v.exp":"தற்செயலாக எதிர்பார்க்கும் இடங்கள் (ஒவ்வொரு 4096 கார இணைகளுக்கு 1)",
  "t1":"{L} kb {sh} டிஎன்ஏ, {n} இகோஆர்-I இடங்களுடன், {c} துண்டுகள் தருகிறது: {list} kb. {s} kb துண்டு கூழ்மத்தில் மிக தூரம் செல்கிறது.",
  "t1.0":"இகோஆர்-I இடம் இல்லாத {L} kb {sh} டிஎன்ஏ வெட்டப்படுவதில்லை: அது {L} kb ஒரே வட்டமாக இருக்கும்.",
  "t2":"இகோஆர்-I பாலின்ட்ரோம் 5′ G-A-A-T-T-C 3′ ஐப் படிக்கிறது (இரு இழைகளிலும் 5′→3′ படித்தால் ஒன்றே) மற்றும் G, A இடையே வெட்டி ஒற்றை இழை ஒட்டும் முனைகளை விடுகிறது. ஒரே நொதியால் வெட்டப்பட்ட எந்த இரு துண்டுகளும் இணையலாம்; டிஎன்ஏ லைகேஸ் அவற்றை ஒட்டுகிறது.",
  "t3.ecori":"கட்டுப்படுத்தும் நொதிகள் பாக்டீரியாவிலிருந்து கிடைக்கின்றன; தாக்கும் வைரஸ்களின் டிஎன்ஏவை வெட்ட அவை இவற்றைப் பயன்படுத்துகின்றன. ஒவ்வொரு நொதிக்கும் தனி அடையாள இடம் உண்டு; இகோஆர்-I இ. கோலை ஆர்ஒய் 13 வகையிலிருந்து வருகிறது.",
  "t3.plasmid":"நல்ல நகலாக்கக் கடத்தியில் நகல்களை உருவாக்க இரட்டிப்பாதல் தொடக்கம், மாற்றமடைந்த செல்களைத் தேர்ந்தெடுக்க தேர்ந்தெடுக்கும் குறிப்பான் (எ.கா. நுண்ணுயிர் எதிர்ப்பி எதிர்ப்பு மரபணு), ஒவ்வொரு நொதிக்கும் ஒரே இடம் இருக்க வேண்டும். ஒரு இடத்தில் வெட்டினால் வட்டம் புதிய மரபணுவுக்குத் திறக்கிறது.",
  "t3.gel":"கூழ்ம மின்னாற்பிரிப்பில் டிஎன்ஏ அகரோஸ் கூழ்மத்தின் குழிகளில் இடப்படுகிறது; அது எதிர்மின்னூட்டம் கொண்டதால் + மின்முனை நோக்கி நகர்கிறது, சிறிய துண்டுகள் துளைகள் வழியே வேகமாகச் செல்கின்றன. பட்டைகள் சாயமிடப்பட்டு புற ஊதா ஒளியில் பார்க்கப்பட்டு, வெட்டி எடுத்துத் தூய்மையாக்கப்படுகின்றன.",
  "t3.insulin":"மனித இன்சுலினில் A, B என இரண்டு சிறிய சங்கிலிகள் உள்ளன. 1983-இல் ஒவ்வொரு சங்கிலியின் டிஎன்ஏவும் இ. கோலை பிளாஸ்மிட்களில் சேர்க்கப்பட்டது; பாக்டீரியா சங்கிலிகளை உருவாக்கின, அவை டைசல்பைடு பிணைப்புகளால் இணைந்து நீரிழிவு நோயாளிகளுக்கான இன்சுலின் ஆனது.",
  "t4":"கேளுங்கள்: கடத்தியையும் அயல் டிஎன்ஏவையும் ஏன் ஒரே நொதியால் வெட்ட வேண்டும்? {s} kb துண்டைப் பெற எந்தப் பட்டையை வெட்டுவீர்கள், அது + முனைக்கு ஏன் மிக அருகில் உள்ளது?",
  "c.set.ecori":"பள்ளி ஆய்வகம்: இகோஆர்-I மாதிரி","c.set.plasmid":"ஆராய்ச்சி ஆய்வகம்: நகலாக்கம்","c.set.gel":"பரிசோதனை ஆய்வகம்: கூழ்ம ஓட்டம்","c.set.insulin":"தொழிற்சாலை: பாக்டீரியாவிலிருந்து இன்சுலின்",
  "c.map":"டிஎன்ஏ வரைபடம்: இகோஆர்-I இடங்கள்","c.count":"{n} இடங்கள் → {c} துண்டுகள்","c.site":"இகோஆர்-I இடம்: பாலின்ட்ரோம்","c.sticky":"G, A இடையே வெட்டு: ஒட்டும் முனைகள்","c.pal":"பாலின்ட்ரோம்: இரு இழைகளிலும் 5′→3′ ஒரே வரிசை",
  "c.gel":"அகரோஸ் கூழ்மம்","c.lad":"அளவுகோல்","c.smp":"மாதிரி","c.small":"டிஎன்ஏ எதிர்மின்னூட்டம்: + நோக்கிச் செல்லும்; சிறிய துண்டுகள் அதிக தூரம்","c.kb":"பட்டைகளின் அளவு kb-இல்",
  "q1":"பலகையில்: {L} kb {sh} டிஎன்ஏ, {n} இகோஆர்-I இடங்கள். எத்தனை துண்டுகள் உருவாகும், கூழ்மத்தில் எது மிக தூரம் செல்லும்?",
  "s1l":"நேரியல் டிஎன்ஏ: n இடங்கள் → n + 1 = {c} துண்டுகள்","s1c":"வட்ட டிஎன்ஏ: n இடங்கள் → n = {c} துண்டுகள் (வெட்டப்படாத வட்டம் 1 ஆகவே)","s1b":"அளவுகள்: {list} kb; மிகச் சிறியது, {s} kb, மிக தூரம்","a1":"{c} துண்டுகள் ({list} kb); {s} kb மிக தூரம்",
  "q2":"இகோஆர்-I 6 காரங்களின் இடத்தை அடையாளம் காண்கிறது. {L} கார இணைகள் கொண்ட தற்செயல் டிஎன்ஏவில் எத்தனை இகோஆர்-I இடங்கள் எதிர்பார்க்கலாம்?",
  "a2":"சுமார் {k} இடங்கள்",
  "q3":"நகலாக்க இடம் லாக்-Z மரபணுவுக்குள் உள்ள பிளாஸ்மிட் பயன்படுத்தப்படுகிறது. நிறமூட்டும் பொருள் உள்ள தட்டில் {N} குடியிருப்புகள் வளர்கின்றன: {b} நீலம், {w} வெள்ளை. மறுசேர்க்கை பிளாஸ்மிட் எந்தக் குடியிருப்புகளில் உள்ளது, அது எத்தனை சதவீதம்?",
  "s3a":"செருகப்பட்ட டிஎன்ஏ லாக்-Z மரபணுவை உடைக்கிறது (செருகல் செயலிழப்பு): β-கேலக்டோசிடேஸ் இல்லை, நீல நிறம் இல்லை, எனவே மறுசேர்க்கைகள் வெள்ளை","a3":"{w} வெள்ளைக் குடியிருப்புகள் ({pc} %)",
  "q4":"{a} அமினோ அமிலங்கள் கொண்ட புரதச் சங்கிலிக்கான மரபணு உருவாக்கப்பட்டு பிளாஸ்மிட்டில் சேர்க்கப்படுகிறது, இன்சுலினின் இரு சங்கிலிகளுக்குச் செய்ததுபோல. ஒரு நிறுத்தக் கோடானுடன் எத்தனை கார இணைகள் தேவை?",
  "s4a":"ஒவ்வொரு அமினோ அமிலத்துக்கும் 3 காரங்கள் கொண்ட ஒரு கோடான்; நிறுத்தக் கோடானுக்கு 3 சேர்க்கவும்","a4":"{bp} கார இணைகள்"
 },
 kn:{
  "sw.ecori":"ನಾವು ಡಿಎನ್ಎ ತುಂಡನ್ನು ಇಕೋಆರ್-I ಎಂಬ \"ಕತ್ತರಿಸುವ ಕಿಣ್ವ\"ದಿಂದ ಕತ್ತರಿಸುತ್ತೇವೆ; ಅದು ಡಿಎನ್ಎಗೆ ಕತ್ತರಿಯಂತೆ.","sw.plasmid":"ಪ್ಲಾಸ್ಮಿಡ್ ಎಂದರೆ ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಸಣ್ಣ ಡಿಎನ್ಎ ಉಂಗುರ. ಹೊಸ ಜೀನ್ ಒಯ್ಯಲು ವಿಜ್ಞಾನಿಗಳು ಅದನ್ನು ತೆರೆಯುತ್ತಾರೆ.","sw.gel":"ಒಂದು ಪ್ರಯೋಗಾಲಯ ಡಿಎನ್ಎ ಕತ್ತರಿಸಿ, ತುಂಡುಗಳನ್ನು ಜೆಲ್ ಎಂಬ ಜೆಲ್ಲಿ ಹಲಗೆಯ ಮೇಲೆ ಗಾತ್ರದ ಪ್ರಕಾರ ವಿಂಗಡಿಸುತ್ತದೆ.","sw.insulin":"ಮಾನವ ಇನ್ಸುಲಿನ್ (ಮಧುಮೇಹದ ಔಷಧ) ತಯಾರಿಸಲು, ಇನ್ಸುಲಿನ್ ಜೀನ್ ಅನ್ನು ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಪ್ಲಾಸ್ಮಿಡ್‌ಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ.","sw.dnaR1":"ನಮ್ಮ ಡಿಎನ್ಎ ಉದ್ದ {L} kb (kb: ಸಾವಿರ ಡಿಎನ್ಎ ಅಕ್ಷರಗಳು), ಇದು ಉಂಗುರ; ಇದರಲ್ಲಿನ ಇಕೋಆರ್-I ಸ್ಥಳಗಳು (ಕತ್ತರಿಸಬಹುದಾದ ಜಾಗಗಳು): {n}.","sw.dnaRN":"ನಮ್ಮ ಡಿಎನ್ಎ ಉದ್ದ {L} kb (kb: ಸಾವಿರ ಡಿಎನ್ಎ ಅಕ್ಷರಗಳು), ಇದು ಉಂಗುರ; ಇದರಲ್ಲಿನ ಇಕೋಆರ್-I ಸ್ಥಳಗಳು (ಕತ್ತರಿಸಬಹುದಾದ ಜಾಗಗಳು): {n}.","sw.dnaL1":"ನಮ್ಮ ಡಿಎನ್ಎ ಉದ್ದ {L} kb (kb: ಸಾವಿರ ಡಿಎನ್ಎ ಅಕ್ಷರಗಳು), ಇದು ನೇರ ತುಂಡು; ಇದರಲ್ಲಿನ ಇಕೋಆರ್-I ಸ್ಥಳಗಳು (ಕತ್ತರಿಸಬಹುದಾದ ಜಾಗಗಳು): {n}.","sw.dnaLN":"ನಮ್ಮ ಡಿಎನ್ಎ ಉದ್ದ {L} kb (kb: ಸಾವಿರ ಡಿಎನ್ಎ ಅಕ್ಷರಗಳು), ಇದು ನೇರ ತುಂಡು; ಇದರಲ್ಲಿನ ಇಕೋಆರ್-I ಸ್ಥಳಗಳು (ಕತ್ತರಿಸಬಹುದಾದ ಜಾಗಗಳು): {n}.","sw.gaattc":"ಇಕೋಆರ್-I <b>G-A-A-T-T-C</b> ಅಕ್ಷರಗಳು ಸಿಕ್ಕಲ್ಲಿ ಮಾತ್ರ ಕತ್ತರಿಸುತ್ತದೆ. ಪ್ರತಿ ಕತ್ತರಿಸುವಿಕೆ ಸಣ್ಣ \"ಅಂಟು ತುದಿಗಳನ್ನು\" ಬಿಡುತ್ತದೆ; ಅವು ಹಾಗೆಯೇ ಕತ್ತರಿಸಿದ ಬೇರೆ ಡಿಎನ್ಎ ಜೊತೆ ಸೇರಬಲ್ಲವು.","sw.noneR":"ಸ್ಥಳಗಳಿಲ್ಲದಿದ್ದರೆ ಕತ್ತರಿಸುವಿಕೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಡಿಎನ್ಎ {L} kb <b>ಒಂದೇ ಉಂಗುರವಾಗಿ</b> ಉಳಿಯುತ್ತದೆ.","sw.noneL":"ಸ್ಥಳಗಳಿಲ್ಲದಿದ್ದರೆ ಕತ್ತರಿಸುವಿಕೆ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಡಿಎನ್ಎ {L} kb <b>ಒಂದೇ ತುಂಡಾಗಿ</b> ಉಳಿಯುತ್ತದೆ.","sw.ring1":"ಉಂಗುರವನ್ನು ಒಮ್ಮೆ ಕತ್ತರಿಸುವುದು ರಬ್ಬರ್ ಬ್ಯಾಂಡ್ ಕತ್ತರಿಸಿದಂತೆ: ಅದು {L} kb <b>1 ನೇರ ತುಂಡಾಗಿ</b> ತೆರೆಯುತ್ತದೆ.","sw.ringN":"ಉಂಗುರ ಕತ್ತರಿಸುವುದು ರಬ್ಬರ್ ಬ್ಯಾಂಡ್ ಕತ್ತರಿಸಿದಂತೆ: ಕತ್ತರಿಸುವಿಕೆಗಳು {n} ಆದರೆ <b>ತುಂಡುಗಳು {c}</b> (ಕತ್ತರಿಸುವಿಕೆಗಳಷ್ಟೇ). ಗಾತ್ರಗಳು: {list} kb.","sw.line1":"ನೇರ ಕೋಲು ಕತ್ತರಿಸುವುದು: ಕತ್ತರಿಸುವಿಕೆಗಳು {n} ಆದರೆ ತುಂಡುಗಳು {n} + 1 = <b>{c}</b>. ಗಾತ್ರಗಳು: {list} kb.","sw.lineN":"ನೇರ ಕೋಲು ಕತ್ತರಿಸುವುದು: ಕತ್ತರಿಸುವಿಕೆಗಳು {n} ಆದರೆ ತುಂಡುಗಳು {n} + 1 = <b>{c}</b>. ಗಾತ್ರಗಳು: {list} kb.","sw.band1":"ಜೆಲ್ ಮೇಲೆ {small} kb ಯ ಒಂದೇ ಪಟ್ಟಿ ಇದೆ.","sw.gelN":"ಡಿಎನ್ಎ ಜೆಲ್ ಮೂಲಕ + ತುದಿಯ ಕಡೆ ಎಳೆಯಲ್ಪಡುತ್ತದೆ. ಸಣ್ಣ ತುಂಡುಗಳು ವೇಗವಾಗಿ ಜಾರುತ್ತವೆ, ಆದ್ದರಿಂದ <b>{small} kb</b> ತುಂಡು ಅತಿ ದೂರ ಹೋಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಥಳಗಳ ಸಂಖ್ಯೆ ಅದೇ ಇಟ್ಟು ನೇರ ಮತ್ತು ಉಂಗುರ ಆಕಾರಗಳ ನಡುವೆ ಬದಲಿಸಿ, ಜೆಲ್‌ನ \"ಮಾದರಿ\" ಸಾಲಿನಲ್ಲಿ ಬಣ್ಣದ ಪಟ್ಟಿಗಳನ್ನು ಎಣಿಸಿ.",
  "name":"ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನದ ಸಾಧನಗಳು: ನಿರ್ಬಂಧಕ ಕಿಣ್ವಗಳು, ವಾಹಕಗಳು, ಜೆಲ್ ಎಲೆಕ್ಟ್ರೋಫೊರೆಸಿಸ್",
  "fsub":"n = ಇಕೋಆರ್-I ಸ್ಥಳಗಳ ಸಂಖ್ಯೆ; ರೇಖೀಯ ಡಿಎನ್ಎ n + 1 ತುಂಡುಗಳು, ವೃತ್ತಾಕಾರ ಪ್ಲಾಸ್ಮಿಡ್ n ತುಂಡುಗಳು ಕೊಡುತ್ತದೆ; ಜೆಲ್‌ನಲ್ಲಿ ಚಿಕ್ಕ ತುಂಡುಗಳು ಹೆಚ್ಚು ದೂರ ಹೋಗುತ್ತವೆ (d = ಪಟ್ಟಿ ಸಾಗುವ ದೂರ, L = ಅದರ ಉದ್ದ)",
  "idea":"ಪುನಃಸಂಯೋಜಿತ ಡಿಎನ್ಎ ತಂತ್ರಜ್ಞಾನ ಕೆಲವು ಸಾಧನಗಳನ್ನು ಬಳಸುತ್ತದೆ. ಇಕೋಆರ್-I ನಂತಹ ನಿರ್ಬಂಧಕ ಕಿಣ್ವಗಳು ಪ್ಯಾಲಿಂಡ್ರೋಮ್ (5′ G-A-A-T-T-C 3′) ಓದಿ ಎರಡೂ ಎಳೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಅಂಟು ತುದಿಗಳನ್ನು ಬಿಡುತ್ತವೆ. ಒಂದೇ ಕಿಣ್ವದಿಂದ ಕತ್ತರಿಸಿದ ತುಂಡುಗಳನ್ನು ಡಿಎನ್ಎ ಲೈಗೇಸ್ ಜೋಡಿಸುತ್ತದೆ. ಪ್ರತಿಕೃತಿಯ ಮೂಲ, ಆಯ್ಕೆ ಗುರುತು ಮತ್ತು ತದ್ರೂಪೀಕರಣ ಸ್ಥಳವಿರುವ ವಾಹಕ (ಪ್ಲಾಸ್ಮಿಡ್) ಹೊಸ ಜೀನ್ ಅನ್ನು ಇ. ಕೋಲೈ ನಂತಹ ಆತಿಥೇಯಕ್ಕೆ ಒಯ್ಯುತ್ತದೆ. ಜೆಲ್ ಎಲೆಕ್ಟ್ರೋಫೊರೆಸಿಸ್ ಡಿಎನ್ಎ ತುಂಡುಗಳನ್ನು ಗಾತ್ರದಿಂದ ಬೇರ್ಪಡಿಸುತ್ತದೆ: ಡಿಎನ್ಎ ಋಣಾವೇಶಿತ, + ವಿದ್ಯುದ್ವಾರದತ್ತ ಸಾಗುತ್ತದೆ; ಅತಿ ಚಿಕ್ಕವು ಅತಿ ದೂರ.",
  "p.L":"ಡಿಎನ್ಎ ಉದ್ದ","p.n":"ಇಕೋಆರ್-I ಸ್ಥಳಗಳು n","p.sh":"ಡಿಎನ್ಎ ಆಕಾರ (━ ರೇಖೀಯ, ◯ ವೃತ್ತಾಕಾರ)",
  "ex.ecori":"✂️ ಪ್ಯಾಲಿಂಡ್ರೋಮ್ ಸ್ಥಳದಲ್ಲಿ ಡಿಎನ್ಎ ಕತ್ತರಿಸುವುದು","ex.plasmid":"⭕ ಪ್ಲಾಸ್ಮಿಡ್ ತದ್ರೂಪೀಕರಣ ವಾಹಕ","ex.gel":"🧪 ಜೆಲ್ ಮೇಲೆ ಡಿಎನ್ಎ ಪಟ್ಟಿಗಳು","ex.insulin":"💉 ಮಾನವ ಇನ್ಸುಲಿನ್ ತಯಾರಿಕೆ",
  "sh.l":"ರೇಖೀಯ","sh.c":"ವೃತ್ತಾಕಾರ (ಪ್ಲಾಸ್ಮಿಡ್)",
  "v.c":"ತುಂಡುಗಳು","v.fr":"ತುಂಡುಗಳ ಗಾತ್ರ","v.far":"ಅತಿ ದೂರ ಹೋಗುವುದು","v.exp":"ಆಕಸ್ಮಿಕವಾಗಿ ನಿರೀಕ್ಷಿತ ಸ್ಥಳಗಳು (ಪ್ರತಿ 4096 ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗೆ 1)",
  "t1":"{L} kb {sh} ಡಿಎನ್ಎ, {n} ಇಕೋಆರ್-I ಸ್ಥಳಗಳೊಂದಿಗೆ, {c} ತುಂಡುಗಳನ್ನು ಕೊಡುತ್ತದೆ: {list} kb. {s} kb ತುಂಡು ಜೆಲ್‌ನಲ್ಲಿ ಅತಿ ದೂರ ಹೋಗುತ್ತದೆ.",
  "t1.0":"ಇಕೋಆರ್-I ಸ್ಥಳವಿಲ್ಲದ {L} kb {sh} ಡಿಎನ್ಎ ಕತ್ತರಿಸಲ್ಪಡುವುದಿಲ್ಲ: ಅದು {L} kb ಒಂದೇ ವೃತ್ತವಾಗಿ ಉಳಿಯುತ್ತದೆ.",
  "t2":"ಇಕೋಆರ್-I ಪ್ಯಾಲಿಂಡ್ರೋಮ್ 5′ G-A-A-T-T-C 3′ ಅನ್ನು ಓದುತ್ತದೆ (ಎರಡೂ ಎಳೆಗಳಲ್ಲಿ 5′→3′ ಓದಿದರೆ ಒಂದೇ) ಮತ್ತು G, A ನಡುವೆ ಕತ್ತರಿಸಿ ಏಕ ಎಳೆಯ ಅಂಟು ತುದಿಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಒಂದೇ ಕಿಣ್ವದಿಂದ ಕತ್ತರಿಸಿದ ಯಾವ ಎರಡು ತುಂಡುಗಳೂ ಜೊತೆಯಾಗಬಹುದು; ಡಿಎನ್ಎ ಲೈಗೇಸ್ ಅವನ್ನು ಬೆಸೆಯುತ್ತದೆ.",
  "t3.ecori":"ನಿರ್ಬಂಧಕ ಕಿಣ್ವಗಳು ಬ್ಯಾಕ್ಟೀರಿಯಾಗಳಿಂದ ಬರುತ್ತವೆ; ದಾಳಿ ಮಾಡುವ ವೈರಸ್‌ಗಳ ಡಿಎನ್ಎ ಕತ್ತರಿಸಲು ಅವು ಇವನ್ನು ಬಳಸುತ್ತವೆ. ಪ್ರತಿ ಕಿಣ್ವಕ್ಕೆ ತನ್ನದೇ ಗುರುತಿಸುವ ಸ್ಥಳವಿದೆ; ಇಕೋಆರ್-I ಇ. ಕೋಲೈ ಆರ್‌ವೈ 13 ತಳಿಯಿಂದ ಬರುತ್ತದೆ.",
  "t3.plasmid":"ಉತ್ತಮ ತದ್ರೂಪೀಕರಣ ವಾಹಕದಲ್ಲಿ ಪ್ರತಿಗಳನ್ನು ಮಾಡಲು ಪ್ರತಿಕೃತಿಯ ಮೂಲ, ರೂಪಾಂತರಿತ ಕೋಶಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಆಯ್ಕೆ ಗುರುತು (ಉದಾ. ಪ್ರತಿಜೀವಕ ನಿರೋಧಕ ಜೀನ್), ಪ್ರತಿ ಕಿಣ್ವಕ್ಕೆ ಒಂದೇ ಸ್ಥಳ ಇರಬೇಕು. ಒಂದು ಸ್ಥಳದಲ್ಲಿ ಕತ್ತರಿಸಿದರೆ ವೃತ್ತ ಹೊಸ ಜೀನ್‌ಗಾಗಿ ತೆರೆಯುತ್ತದೆ.",
  "t3.gel":"ಜೆಲ್ ಎಲೆಕ್ಟ್ರೋಫೊರೆಸಿಸ್‌ನಲ್ಲಿ ಡಿಎನ್ಎ ಅನ್ನು ಅಗರೋಸ್ ಜೆಲ್‌ನ ಕುಳಿಗಳಿಗೆ ಹಾಕುತ್ತಾರೆ; ಅದು ಋಣಾವೇಶಿತವಾದ್ದರಿಂದ + ವಿದ್ಯುದ್ವಾರದತ್ತ ಸಾಗುತ್ತದೆ, ಚಿಕ್ಕ ತುಂಡುಗಳು ರಂಧ್ರಗಳ ಮೂಲಕ ವೇಗವಾಗಿ ಜಾರುತ್ತವೆ. ಪಟ್ಟಿಗಳಿಗೆ ಬಣ್ಣ ಹಾಕಿ ನೇರಳಾತೀತ ಬೆಳಕಿನಲ್ಲಿ ನೋಡಿ, ಕತ್ತರಿಸಿ ಶುದ್ಧೀಕರಿಸುತ್ತಾರೆ.",
  "t3.insulin":"ಮಾನವ ಇನ್ಸುಲಿನ್‌ನಲ್ಲಿ A ಮತ್ತು B ಎಂಬ ಎರಡು ಸಣ್ಣ ಸರಪಳಿಗಳಿವೆ. 1983 ರಲ್ಲಿ ಪ್ರತಿ ಸರಪಳಿಯ ಡಿಎನ್ಎ ಅನ್ನು ಇ. ಕೋಲೈ ಪ್ಲಾಸ್ಮಿಡ್‌ಗಳಿಗೆ ಸೇರಿಸಲಾಯಿತು; ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸರಪಳಿಗಳನ್ನು ತಯಾರಿಸಿತು, ಅವನ್ನು ಡೈಸಲ್ಫೈಡ್ ಬಂಧಗಳಿಂದ ಜೋಡಿಸಿ ಮಧುಮೇಹಿಗಳಿಗೆ ಇನ್ಸುಲಿನ್ ಆಯಿತು.",
  "t4":"ಕೇಳಿ: ವಾಹಕ ಮತ್ತು ಹೊರಗಿನ ಡಿಎನ್ಎ ಅನ್ನು ಒಂದೇ ಕಿಣ್ವದಿಂದ ಏಕೆ ಕತ್ತರಿಸಬೇಕು? {s} kb ತುಂಡು ಪಡೆಯಲು ಯಾವ ಪಟ್ಟಿಯನ್ನು ಕತ್ತರಿಸುವಿರಿ, ಅದು + ತುದಿಗೆ ಏಕೆ ಹತ್ತಿರ?",
  "c.set.ecori":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ: ಇಕೋಆರ್-I ಮಾದರಿ","c.set.plasmid":"ಸಂಶೋಧನಾ ಪ್ರಯೋಗಾಲಯ: ತದ್ರೂಪೀಕರಣ","c.set.gel":"ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯ: ಜೆಲ್ ಓಡಿಸುವುದು","c.set.insulin":"ಕಾರ್ಖಾನೆ: ಬ್ಯಾಕ್ಟೀರಿಯಾದಿಂದ ಇನ್ಸುಲಿನ್",
  "c.map":"ಡಿಎನ್ಎ ನಕ್ಷೆ: ಇಕೋಆರ್-I ಸ್ಥಳಗಳು","c.count":"{n} ಸ್ಥಳಗಳು → {c} ತುಂಡುಗಳು","c.site":"ಇಕೋಆರ್-I ಸ್ಥಳ: ಪ್ಯಾಲಿಂಡ್ರೋಮ್","c.sticky":"G, A ನಡುವೆ ಕತ್ತರಿಸು: ಅಂಟು ತುದಿಗಳು","c.pal":"ಪ್ಯಾಲಿಂಡ್ರೋಮ್: ಎರಡೂ ಎಳೆಗಳಲ್ಲಿ 5′→3′ ಒಂದೇ ಅನುಕ್ರಮ",
  "c.gel":"ಅಗರೋಸ್ ಜೆಲ್","c.lad":"ಮಾನಕ","c.smp":"ಮಾದರಿ","c.small":"ಡಿಎನ್ಎ ಋಣಾವೇಶಿತ: + ಕಡೆಗೆ ಹೋಗುತ್ತದೆ; ಚಿಕ್ಕ ತುಂಡುಗಳು ಹೆಚ್ಚು ದೂರ","c.kb":"ಪಟ್ಟಿಗಳ ಗಾತ್ರ kb ಯಲ್ಲಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} kb {sh} ಡಿಎನ್ಎ, {n} ಇಕೋಆರ್-I ಸ್ಥಳಗಳು. ಎಷ್ಟು ತುಂಡುಗಳಾಗುತ್ತವೆ, ಜೆಲ್‌ನಲ್ಲಿ ಯಾವುದು ಅತಿ ದೂರ ಹೋಗುತ್ತದೆ?",
  "s1l":"ರೇಖೀಯ ಡಿಎನ್ಎ: n ಸ್ಥಳಗಳು → n + 1 = {c} ತುಂಡುಗಳು","s1c":"ವೃತ್ತಾಕಾರ ಡಿಎನ್ಎ: n ಸ್ಥಳಗಳು → n = {c} ತುಂಡುಗಳು (ಕತ್ತರಿಸದ ವೃತ್ತ 1 ಆಗಿಯೇ)","s1b":"ಗಾತ್ರಗಳು: {list} kb; ಅತಿ ಚಿಕ್ಕದು, {s} kb, ಅತಿ ದೂರ","a1":"{c} ತುಂಡುಗಳು ({list} kb); {s} kb ಅತಿ ದೂರ",
  "q2":"ಇಕೋಆರ್-I 6 ಪ್ರತ್ಯಾಮ್ಲಗಳ ಸ್ಥಳವನ್ನು ಗುರುತಿಸುತ್ತದೆ. {L} ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳ ಯಾದೃಚ್ಛಿಕ ಡಿಎನ್ಎಯಲ್ಲಿ ಆಕಸ್ಮಿಕವಾಗಿ ಎಷ್ಟು ಇಕೋಆರ್-I ಸ್ಥಳಗಳನ್ನು ನಿರೀಕ್ಷಿಸಬಹುದು?",
  "a2":"ಸುಮಾರು {k} ಸ್ಥಳಗಳು",
  "q3":"ತದ್ರೂಪೀಕರಣ ಸ್ಥಳ ಲ್ಯಾಕ್-Z ಜೀನ್‌ನೊಳಗಿರುವ ಪ್ಲಾಸ್ಮಿಡ್ ಬಳಸಲಾಗಿದೆ. ಬಣ್ಣಕಾರಕ ವಸ್ತುವಿರುವ ತಟ್ಟೆಯಲ್ಲಿ {N} ವಸಾಹತುಗಳು ಬೆಳೆಯುತ್ತವೆ: {b} ನೀಲಿ, {w} ಬಿಳಿ. ಪುನಃಸಂಯೋಜಿತ ಪ್ಲಾಸ್ಮಿಡ್ ಯಾವ ವಸಾಹತುಗಳಲ್ಲಿದೆ, ಅದು ಎಷ್ಟು ಶೇಕಡಾ?",
  "s3a":"ಸೇರಿಸಿದ ಡಿಎನ್ಎ ಲ್ಯಾಕ್-Z ಜೀನ್ ಅನ್ನು ಮುರಿಯುತ್ತದೆ (ಸೇರ್ಪಡೆ ನಿಷ್ಕ್ರಿಯತೆ): β-ಗ್ಯಾಲಕ್ಟೋಸಿಡೇಸ್ ಇಲ್ಲ, ನೀಲಿ ಬಣ್ಣ ಇಲ್ಲ, ಹಾಗಾಗಿ ಪುನಃಸಂಯೋಜಿತವು ಬಿಳಿ","a3":"{w} ಬಿಳಿ ವಸಾಹತುಗಳು ({pc} %)",
  "q4":"{a} ಅಮೈನೋ ಆಮ್ಲಗಳ ಪ್ರೋಟೀನ್ ಸರಪಳಿಗಾಗಿ ಜೀನ್ ತಯಾರಿಸಿ ಪ್ಲಾಸ್ಮಿಡ್‌ಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ, ಇನ್ಸುಲಿನ್‌ನ ಎರಡು ಸರಪಳಿಗಳಿಗೆ ಮಾಡಿದಂತೆ. ಒಂದು ನಿಲುಗಡೆ ಕೋಡಾನ್ ಸೇರಿ ಎಷ್ಟು ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು ಬೇಕು?",
  "s4a":"ಪ್ರತಿ ಅಮೈನೋ ಆಮ್ಲಕ್ಕೆ 3 ಪ್ರತ್ಯಾಮ್ಲಗಳ ಒಂದು ಕೋಡಾನ್; ನಿಲುಗಡೆ ಕೋಡಾನ್‌ಗೆ 3 ಸೇರಿಸಿ","a4":"{bp} ಪ್ರತ್ಯಾಮ್ಲ ಜೋಡಿಗಳು"
 }
},
kw:{
  en:{law:["biotechnology tools","restriction enzyme","ecori","eco ri","gaattc","sticky end","palindrom","gel electrophoresis","agarose","dna ligase","cloning vector","selectable marker"],
    ex:{ecori:["ecori","eco ri","gaattc","cutting dna"],plasmid:["cloning vector","plasmid vector","selectable marker","pbr322","blue-white","insertional inactivation"],gel:["gel electrophoresis","agarose","dna bands","bands on","elution"],insulin:["insulin","recombinant plasmid","insert"]},
    param:{L:["length"],n:["sites"]},
    bt:["biotechnology tools","tools of recombinant","ecori","eco ri","gaattc","sticky end","palindrom","gel electrophoresis","agarose","dna ligase","cloning vector","selectable marker","blue-white","blue and white colonies","insertional inactivation","restriction site","dna fragments","elution","pbr322"],
    sitew:["site","cut","ecori"],circw:["plasmid","circular","circle"],linw:["linear"]},
  es:{law:["herramientas de la biotecnología","enzima de restricción","ecori","extremos cohesivos","palíndrom","electroforesis","agarosa","ligasa","vector de clonación","marcador de selección"],
    ex:{ecori:["ecori","gaattc","cortar el adn"],plasmid:["vector de clonación","plásmido","marcador de selección","colonias azules"],gel:["electroforesis en gel","agarosa","bandas de adn","bandas en"],insulin:["insulina","plásmido recombinante","inserto"]},
    param:{L:["longitud"],n:["sitios"]},
    bt:["herramientas de la biotecnología","ecori","gaattc","extremos cohesivos","palíndrom","electroforesis en gel","agarosa","ligasa","vector de clonación","marcador de selección","inactivación insercional","colonias azules"],
    sitew:["sitio","corte","cortes"],circw:["plásmido","circular"],linw:["lineal"]},
  hi:{law:["जैव प्रौद्योगिकी के साधन","प्रतिबंधन एंजाइम","इकोआर","चिपचिपे सिरे","पैलिंड्रोम","वैद्युतकण संचलन","अगारोज़","लाइगेज","क्लोनिंग संवाहक"],
    ex:{ecori:["इकोआर","पैलिंड्रोम"],plasmid:["क्लोनिंग संवाहक","प्लाज़्मिड","प्लाज्मिड","वरण योग्य चिह्नक"],gel:["वैद्युतकण संचलन","अगारोज़","पट्टियाँ"],insulin:["इंसुलिन","पुनर्योगज प्लाज़्मिड"]},
    param:{L:["लंबाई"],n:["स्थल"]},
    bt:["जैव प्रौद्योगिकी के साधन","प्रतिबंधन एंजाइम","इकोआर","चिपचिपे सिरे","पैलिंड्रोम","वैद्युतकण संचलन","अगारोज़","लाइगेज","क्लोनिंग संवाहक","वरण योग्य चिह्नक","निवेशी निष्क्रियता"],
    sitew:["स्थल"],circw:["प्लाज़्मिड","प्लाज्मिड","वृत्ताकार"],linw:["रैखिक"]},
  te:{law:["జీవసాంకేతిక పరికరాలు","నిరోధక ఎంజైమ్","ఇకోఆర్","జిగట కొనలు","పాలిండ్రోమ్","ఎలక్ట్రోఫోరెసిస్","అగరోజ్","లైగేజ్","క్లోనింగ్ వాహకం"],
    ex:{ecori:["ఇకోఆర్","పాలిండ్రోమ్"],plasmid:["క్లోనింగ్ వాహకం","ప్లాస్మిడ్","ఎంపిక చిహ్నం"],gel:["జెల్ ఎలక్ట్రోఫోరెసిస్","అగరోజ్","పట్టీలు"],insulin:["ఇన్సులిన్","పునఃసంయోజక ప్లాస్మిడ్"]},
    param:{L:["పొడవు"],n:["స్థానాలు"]},
    bt:["జీవసాంకేతిక పరికరాలు","నిరోధక ఎంజైమ్","ఇకోఆర్","జిగట కొనలు","పాలిండ్రోమ్","ఎలక్ట్రోఫోరెసిస్","అగరోజ్","లైగేజ్","క్లోనింగ్ వాహకం","ఎంపిక చిహ్నం","చొప్పింపు నిష్క్రియత"],
    sitew:["స్థాన"],circw:["ప్లాస్మిడ్","వృత్తాకార"],linw:["రేఖీయ"]},
  ta:{law:["உயிரித் தொழில்நுட்பக் கருவிகள்","கட்டுப்படுத்தும் நொதி","இகோஆர்","ஒட்டும் முனை","பாலின்ட்ரோம்","மின்னாற்பிரிப்பு","அகரோஸ்","லைகேஸ்","நகலாக்கக் கடத்தி"],
    ex:{ecori:["இகோஆர்","பாலின்ட்ரோம்"],plasmid:["நகலாக்கக் கடத்தி","பிளாஸ்மிட்","தேர்ந்தெடுக்கும் குறிப்பான்"],gel:["கூழ்ம மின்னாற்பிரிப்பு","அகரோஸ்","பட்டைகள்"],insulin:["இன்சுலின்","மறுசேர்க்கை பிளாஸ்மிட்"]},
    param:{L:["நீளம்"],n:["இடங்கள்"]},
    bt:["உயிரித் தொழில்நுட்பக் கருவிகள்","கட்டுப்படுத்தும் நொதி","இகோஆர்","ஒட்டும் முனை","பாலின்ட்ரோம்","கூழ்ம மின்னாற்பிரிப்பு","அகரோஸ்","லைகேஸ்","நகலாக்கக் கடத்தி","தேர்ந்தெடுக்கும் குறிப்பான்","செருகல் செயலிழப்பு"],
    sitew:["இடங்க","இடம்"],circw:["பிளாஸ்மிட்","வட்ட"],linw:["நேரியல்"]},
  kn:{law:["ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನದ ಸಾಧನ","ನಿರ್ಬಂಧಕ ಕಿಣ್ವ","ಇಕೋಆರ್","ಅಂಟು ತುದಿ","ಪ್ಯಾಲಿಂಡ್ರೋಮ್","ಎಲೆಕ್ಟ್ರೋಫೊರೆಸಿಸ್","ಅಗರೋಸ್","ಲೈಗೇಸ್","ತದ್ರೂಪೀಕರಣ ವಾಹಕ"],
    ex:{ecori:["ಇಕೋಆರ್","ಪ್ಯಾಲಿಂಡ್ರೋಮ್"],plasmid:["ತದ್ರೂಪೀಕರಣ ವಾಹಕ","ಆಯ್ಕೆ ಗುರುತು"],gel:["ಜೆಲ್ ಎಲೆಕ್ಟ್ರೋಫೊರೆಸಿಸ್","ಅಗರೋಸ್","ಪಟ್ಟಿಗಳು"],insulin:["ಇನ್ಸುಲಿನ್","ಪುನಃಸಂಯೋಜಿತ ಪ್ಲಾಸ್ಮಿಡ್"]},
    param:{L:["ಉದ್ದ"],n:["ಸ್ಥಳ"]},
    bt:["ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನದ ಸಾಧನ","ನಿರ್ಬಂಧಕ ಕಿಣ್ವ","ಇಕೋಆರ್","ಅಂಟು ತುದಿ","ಪ್ಯಾಲಿಂಡ್ರೋಮ್","ಎಲೆಕ್ಟ್ರೋಫೊರೆಸಿಸ್","ಅಗರೋಸ್","ಲೈಗೇಸ್","ತದ್ರೂಪೀಕರಣ ವಾಹಕ","ಆಯ್ಕೆ ಗುರುತು","ಪುನಃಸಂಯೋಜಿತ ಪ್ಲಾಸ್ಮಿಡ್"],
    sitew:["ಸ್ಥಳ"],circw:["ಪ್ಲಾಸ್ಮಿಡ್","ವೃತ್ತಾಕಾರ"],linw:["ರೇಖೀಯ"]}
}
});
})(window.TB);
