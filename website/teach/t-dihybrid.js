// Dihybrid Cross (9 : 3 : 3 : 1) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,exT}=TB;
const ID='dihybrid', tx=TB.tr(ID);
// genotypes are written with a space ("Aa Bb") so every gene is a 2-letter pair; gene A and gene B are generic, the legend says what they mean
const G9=['AA BB','AA Bb','AA bb','Aa BB','Aa Bb','Aa bb','aa BB','aa Bb','aa bb'];
const ok=g=>G9.includes(g)?g:'Aa Bb';                                   // any unknown choice falls back to the double hybrid
const fix=p=>{ p.p1=ok(p.p1); p.p2=ok(p.p2); return p; };
const gam=g=>[g[0]+g[3],g[0]+g[4],g[1]+g[3],g[1]+g[4]];                // the 4 equally likely gametes
const srt=(x,y)=>x<y?x+y:y+x;                                          // capital first ('A' < 'a')
const kid=(m,f)=>srt(m[0],f[0])+' '+srt(m[1],f[1]);
const cls=g=>(g.includes('A')?0:2)+(g.includes('B')?0:1);               // 0 A_B_, 1 A_bb, 2 aaB_, 3 aabb
const uniq=a=>[...new Set(a)];
function cross(p1,p2){ const G1=gam(p1), G2=gam(p2), cells=[]; G1.forEach(a=>G2.forEach(b=>cells.push(kid(a,b))));
  const n=[0,0,0,0]; cells.forEach(g=>n[cls(g)]++);
  const one=(x,y)=>{ let k=0; [x[0],x[1]].forEach(a=>[y[0],y[1]].forEach(b=>{ if(a===a.toUpperCase()||b===b.toUpperCase()) k++; })); return k; };
  return {G1,G2,cells,n,da:one(p1.slice(0,2),p2.slice(0,2)),db:one(p1.slice(3),p2.slice(3))}; }
const COL=()=>[THEME.good,THEME.vel,THEME.gold,THEME.fric];
const cname=(M,ex,k)=>exT(M,ex,k<2?'A':'a')+', '+exT(M,ex,k%2?'b':'B');
function icon(c,id,x,y,s,dA,dB,t){ c.save(); c.translate(x,y); c.scale(s,s); c.lineWidth=1.6; c.strokeStyle='rgba(0,0,0,0.45)';
  if(id==='pea'){ c.fillStyle=dB?'#f6d23a':'#7cb342'; c.beginPath();
    if(dA) c.arc(0,0,16,0,7); else for(let k=0;k<=28;k++){ const a=k/28*6.283, q=15.5+Math.sin(k*1.9)*2.2; c.lineTo(Math.cos(a)*q,Math.sin(a)*q); }
    c.closePath(); c.fill(); c.stroke(); }
  else if(id==='guinea'){ const col=dA?'#3a2c28':'#f4efe6';
    if(dB){ c.strokeStyle=col; c.lineWidth=3; for(let k=0;k<9;k++){ const a=-2.8+k*0.33; c.beginPath(); c.moveTo(Math.cos(a)*20,Math.sin(a)*12); c.lineTo(Math.cos(a)*28,Math.sin(a)*19); c.stroke(); } c.strokeStyle='rgba(0,0,0,0.45)'; c.lineWidth=1.6; }
    c.fillStyle=col; c.beginPath(); c.ellipse(4,2,22,13,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.arc(-17,-2,9,0,7); c.fill(); c.stroke();
    c.fillStyle=dA?'#f4efe6':'#222'; c.beginPath(); c.arc(-20,-4,1.8,0,7); c.fill(); c.fillStyle='#d98c8c'; c.beginPath(); c.ellipse(-12,-11,4,3,0,0,7); c.fill(); }
  else if(id==='tomato'){ const h=dB?30:12, sw=Math.sin(t*2)*2; c.strokeStyle='#2e7d32'; c.lineWidth=3; c.beginPath(); c.moveTo(0,18); c.lineTo(sw,18-h-6); c.stroke();
    c.fillStyle='#43a047'; c.beginPath(); c.ellipse(-7+sw/2,18-h*0.6,7,3.5,0.5,0,7); c.fill(); c.beginPath(); c.ellipse(7+sw/2,18-h*0.4,7,3.5,-0.5,0,7); c.fill();
    c.fillStyle=dA?'#e53935':'#fbc02d'; c.beginPath(); c.arc(sw+6,18-h+2,8,0,7); c.fill(); c.stroke(); c.fillStyle='#795548'; c.fillRect(-9,16,18,5); }
  else { c.fillStyle=dA?'#6a1b9a':'#f2c230'; c.beginPath(); c.moveTo(0,-17); c.quadraticCurveTo(15,-12,13,6); c.quadraticCurveTo(10,17,0,17); c.quadraticCurveTo(-10,17,-13,6); c.quadraticCurveTo(-15,-12,0,-17); c.fill(); c.stroke();
    if(!dB){ c.strokeStyle='rgba(0,0,0,0.5)'; c.lineWidth=1.8; c.beginPath(); for(let k=0;k<5;k++){ c.moveTo(-8+k*4,-6); c.lineTo(-6+k*4,8); } c.stroke(); }
    else { c.fillStyle='rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(-4,-6,3,6,0.3,0,7); c.fill(); } }
  c.restore(); }
TB.topic({
id:ID, subj:'bio', ord:37, short:'9 : 3 : 3 : 1',
hint:[],
// 4-letter genotypes (RrYy, BbRr, Rr Yy), "dihybrid" and 9:3:3:1 beat Mendel's one-gene crosses
route:[{re:'(^|[^a-z])([a-z])\\2\\s?([a-z])\\3(?![a-z])|dihybrid|dih[ií]brid|9\\s*:\\s*3\\s*:\\s*3\\s*:\\s*1|independent assortment|distribuci[oó]n independiente', kw:'dh', s:10}],
formula:'Aa Bb × Aa Bb → 9 : 3 : 3 : 1',
params:{ p1:{l:'p.p1',choice:G9}, p2:{l:'p.p2',choice:G9} },
examples:[
  {id:'pea',set:{p1:'Aa Bb',p2:'Aa Bb'},G:['R','Y']},
  {id:'guinea',set:{p1:'Aa Bb',p2:'aa bb'},G:['B','R']},
  {id:'tomato',set:{p1:'Aa Bb',p2:'Aa bb'},G:['R','T']},
  {id:'maize',set:{p1:'AA BB',p2:'aa bb'},G:['P','S']}
],
calc(p){ fix(p); return cross(p.p1,p.p2); },
vals(p,r,ex){ fix(p); const M=this; return [[tx('p.p1'),p.p1],[tx('p.p2'),p.p2],[tx('v.r'),r.n.join(' : ')],...[0,1,2,3].map(k=>[cname(M,ex,k),r.n[k]+'/16'])]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const M=this, out=[], N=k=>exT(M,ex,k), U=a=>uniq(a).join(', '), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); trait names and genotypes are filled in with {placeholders}.
  const C=k=>N(k<2?'A':'a')+' + '+N(k%2?'b':'B');
  out.push(S(['pea','guinea','tomato','maize'].includes(ex.id)?'ex_'+ex.id:'cross',{p1:p.p1,p2:p.p2})+' '+S('key',{A:N('A'),a:N('a'),B:N('B'),b:N('b')}));
  out.push(S('idea'));
  out.push(S('gam',{g1:U(r.G1),g2:U(r.G2)}));
  out.push(S('out16',{n0:r.n[0],c0:C(0),n1:r.n[1],c1:C(1),n2:r.n[2],c2:C(2),n3:r.n[3],c3:C(3)})+(r.n.join()==='9,3,3,1'?' '+S('famous'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ fix(p); const M=this, c0=cname(M,ex,0);
  const k3=p.p1==='Aa Bb'&&p.p2==='Aa Bb'?'t3.9331':(p.p1==='Aa Bb'&&p.p2==='aa bb')||(p.p2==='Aa Bb'&&p.p1==='aa bb')?'t3.test':'t3.ind';
  return [tx('t1',{g1:p.p1,m1:uniq(r.G1).join(', '),g2:p.p2,m2:uniq(r.G2).join(', ')}),
    tx('t2',{n0:r.n[0],c0,n1:r.n[1],c1:cname(M,ex,1),n2:r.n[2],c2:cname(M,ex,2),n3:r.n[3],c3:cname(M,ex,3)}),
    tx(k3,{c:c0,pa:r.da+'/4',pb:r.db+'/4',pab:r.n[0]+'/16'}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  sky(c,W,H,THEME.sky2,THEME.sky); const id=ex.id, M=this, done=t>=999, ph=done?1:(t%8)/8, fill=done?16:Math.floor(clamp((ph-0.08)/0.7,0,1)*16.999), col=COL();
  // left: parents, legend and a small setting
  c.fillStyle=THEME.panel; rr(c,12,14,306,512,14); c.fill();
  const d=g=>[g.includes('A'),g.includes('B')];
  icon(c,id,82,92,1.5,...d(p.p1),t); icon(c,id,246,92,1.5,...d(p.p2),t); label(c,'×',164,92,THEME.ink,24);
  label(c,p.p1,82,152,THEME.gold,18); label(c,p.p2,246,152,THEME.gold,18);
  [['A',exT(M,ex,'A')],['a',exT(M,ex,'a')],['B',exT(M,ex,'B')],['b',exT(M,ex,'b')]].forEach(([k,w],i)=>label(c,k+' = '+w,26,198+i*34,i<2?THEME.ink:THEME.muted,15,'left'));
  c.save(); c.beginPath(); c.rect(12,340,306,186); c.clip();
  const gy=500; c.fillStyle=id==='guinea'?'#c9a55a':id==='maize'?'#8d6e63':'#6d4c41'; c.fillRect(12,gy,306,30);
  if(id==='guinea'){ c.strokeStyle='#e0c070'; c.lineWidth=2; for(let k=0;k<26;k++){ const x=20+k*11.5; c.beginPath(); c.moveTo(x,gy+2); c.lineTo(x+6+Math.sin(t+k)*3,gy-12); c.stroke(); }
    icon(c,id,110+Math.sin(t*1.3)*16,gy-24,1.3,true,true,t); icon(c,id,220,gy-22,1.1,false,false,t); }
  else if(id==='maize'){ for(let k=0;k<3;k++){ const x=70+k*90, sw=Math.sin(t*1.5+k)*5; c.strokeStyle='#558b2f'; c.lineWidth=6; c.beginPath(); c.moveTo(x,gy); c.lineTo(x+sw,gy-140); c.stroke();
      c.fillStyle='#f2c230'; c.beginPath(); c.ellipse(x+sw*0.6+12,gy-80,9,26,0.2,0,7); c.fill(); for(let j=0;j<6;j++){ c.fillStyle=(j+k)%4?'#f2c230':'#6a1b9a'; c.beginPath(); c.arc(x+sw*0.6+9+(j%2)*6,gy-98+j*7,3,0,7); c.fill(); } } }
  else if(id==='tomato'){ for(let k=0;k<3;k++) icon(c,id,70+k*90,gy-24,1.8,k!==1,k!==2,t+k); }
  else { for(let k=0;k<3;k++){ const x=70+k*90, sw=Math.sin(t*1.4+k)*4; c.strokeStyle='#43a047'; c.lineWidth=4; c.beginPath(); c.moveTo(x,gy); c.lineTo(x+sw,gy-110); c.stroke();
      c.fillStyle='#7cb342'; c.beginPath(); c.ellipse(x+sw+16,gy-70,22,9,-0.3,0,7); c.fill(); for(let j=0;j<3;j++){ c.fillStyle=(j+k)%3?'#f6d23a':'#9ccc65'; c.beginPath(); c.arc(x+sw+4+j*12,gy-70,5,0,7); c.fill(); } } }
  c.restore();
  // Punnett square 4 × 4
  const sx=372, sy=118, cs=82;
  c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText(tx('c.g2'),sx+cs*2,74,cs*4);
  c.save(); c.translate(334,sy+cs*2); c.rotate(-Math.PI/2); c.fillText(tx('c.g1'),0,0,cs*4); c.restore();
  r.G2.forEach((g,j)=>label(c,g,sx+cs*j+cs/2,98,THEME.gold,17)); r.G1.forEach((g,i)=>label(c,g,354,sy+cs*i+cs/2,THEME.gold,17));
  const cur=done?-1:fill;
  for(let i=0;i<4;i++) for(let j=0;j<4;j++){ const k=i*4+j, x=sx+cs*j, y=sy+cs*i, g=r.cells[k], q=cls(g);
    if(k<fill){ c.globalAlpha=0.22; c.fillStyle=col[q]; c.fillRect(x+2,y+2,cs-4,cs-4); c.globalAlpha=1;
      icon(c,id,x+cs/2,y+32,0.8,q<2,q%2===0,t); c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(g,x+cs/2,y+72); }
    c.strokeStyle=k===cur?THEME.gold:THEME.ink; c.lineWidth=k===cur?4:2; c.strokeRect(x,y,cs,cs); }
  // right: the four kinds of offspring, out of 16
  const bx=718; c.fillStyle=THEME.panel; rr(c,bx-8,84,238,380,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='left'; c.fillText(tx('c.off'),bx+4,110,222);
  const seen=[0,0,0,0]; for(let k=0;k<Math.min(fill,16);k++) seen[cls(r.cells[k])]++;
  [0,1,2,3].forEach(k=>{ const y=128+k*82; icon(c,id,bx+20,y+28,0.85,k<2,k%2===0,t);
    c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='left'; c.fillText(cname(M,ex,k),bx+44,y+16,180);
    c.fillStyle=THEME.grid; c.fillRect(bx+44,y+28,150,18); c.fillStyle=col[k]; c.fillRect(bx+44,y+28,150*seen[k]/16,18);
    c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.fillText(r.n[k]+'/16',bx+44,y+66,180); });
  label(c,r.n.join(' : '),bx+111,496,THEME.gold,22);
},
problems(p,r,ex){ fix(p); const M=this, c0=cname(M,ex,0);
  const cur={from:true,q:tx('q1',{g1:p.p1,g2:p.p2,trait:exT(M,ex,'trait'),c:c0}),
    steps:[tx('s1a',{a:uniq(r.G1).join(', '),b:uniq(r.G2).join(', ')}),tx('s1b',{n:r.n[0]})],ans:tx('a1',{n:r.n[0],p:fmt(r.n[0]/16*100,1),c:c0})};
  const n=pick([160,320,480,800,1600]), u=n/16;
  const q2={q:tx('q2',{n}),steps:[tx('s2a'),tx('s2b',{n,u})],ans:tx('a2',{a:9*u,b:u})};
  const m=pick([80,120,200,400]);
  const q3={q:tx('q3',{n:m}),steps:[tx('s3a'),tx('s3b',{n:m})],ans:tx('a3',{k:m/4})};
  const g=pick(['Aa Bb','AA Bb','Aa BB','aa Bb','Aa bb','AA BB','aa bb']), pea=s=>s.replace(/A/g,'R').replace(/a/g,'r').replace(/B/g,'Y').replace(/b/g,'y');
  const h=(g[0]!==g[1]?1:0)+(g[3]!==g[4]?1:0), kinds=uniq(gam(g)).map(pea);
  const q4={q:tx('q4',{g:pea(g)}),steps:[tx('s4a',{h}),tx('s4b',{pw:'2'+['⁰','¹','²'][h],k:kinds.length})],ans:tx('a4',{k:kinds.length,list:kinds.join(', ')})};
  return [cur,q2,q3,q4];
},
// letters in the prompt's genotype (RrYy, BbRr, RrTt, PpSs) choose the example
pickEx(x){ const m=(x.raw||'').match(/(?:^|[^A-Za-z])([A-Za-z])([A-Za-z])\s?([A-Za-z])([A-Za-z])(?![A-Za-z])/); if(!m) return null;
  const L=[m[1].toUpperCase(),m[3].toUpperCase()].sort().join(''); return this.examples.find(e=>e.G.slice().sort().join('')===L)||null; },
parse(q,nums,setP,x){ const raw=x.raw||'', ex=x.ex||this.examples[0], re=/(?:^|[^A-Za-z])([A-Za-z])([A-Za-z])\s?([A-Za-z])([A-Za-z])(?![A-Za-z])/g, found=[]; let m;
  while((m=re.exec(raw))&&found.length<2){ const a=m[1]+m[2], b=m[3]+m[4];
    if(a[0].toLowerCase()!==a[1].toLowerCase()||b[0].toLowerCase()!==b[1].toLowerCase()||a[0].toLowerCase()===b[0].toLowerCase()) { re.lastIndex=m.index+1; continue; }
    let A=a, B=b; if(ex.G&&a[0].toUpperCase()===ex.G[1]&&b[0].toUpperCase()===ex.G[0]){ A=b; B=a; }
    const nm=(s,L,l)=>s[0]===s[0].toUpperCase()?(s[1]===s[1].toUpperCase()?L+L:L+l):l+l;
    found.push({g:nm(A,'A','a')+' '+nm(B,'B','b'),s:m[1]+m[2]+' '+m[3]+m[4]}); re.lastIndex=m.index+1; }
  if(found[0]) setP('p1',found[0].g,tx('p.p1')+' = '+found[0].s+' → '+found[0].g);
  if(found[1]) setP('p2',found[1].g,tx('p.p2')+' = '+found[1].s+' → '+found[1].g);
  if(found[0]&&!found[1]&&(/self|selfed|itself/.test(q)||x.has(q,x.KW.self))) setP('p2',found[0].g,tx('p.p2')+' = '+found[0].g);
  if(!found.length){
    if(x.has(q,x.KW.testcross)||/test cross/.test(q)){ setP('p1','Aa Bb',tx('p.p1')+' = Aa Bb'); setP('p2','aa bb',tx('und.testcross',{g:'aa bb'})); }
    else if(x.has(q,x.KW.pure)){ setP('p1','AA BB',tx('und.pure',{g1:'AA BB',g2:'aa bb'})); setP('p2','aa bb',tx('p.p2')+' = aa bb'); }
    else if(/\bf2\b|f₂/.test(q)||/9\s*:\s*3\s*:\s*3\s*:\s*1/.test(q)){ setP('p1','Aa Bb',tx('und.f2',{g:'Aa Bb'})); setP('p2','Aa Bb',tx('p.p2')+' = Aa Bb'); } } },
tests:[
  ["en","dihybrid cross RrYy x RrYy pea seeds","pea",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["en","guinea pig test cross BbRr x bbrr","guinea",{"p1":"Aa Bb","p2":"aa bb"}],
  ["en","tomato plants RrTt x Rrtt, red fruit and tall","tomato",{"p1":"Aa Bb","p2":"Aa bb"}],
  ["en","maize grains PPSS x ppss dihybrid","maize",{"p1":"AA BB","p2":"aa bb"}],
  ["en","9:3:3:1 ratio for round yellow peas","pea",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["en","Rr Yy x rr yy","pea",{"p1":"Aa Bb","p2":"aa bb"}],
  ["es","cruce dihíbrido RrYy x RrYy en semillas de guisante","pea",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["es","cobayas negras y rugosas BbRr x bbrr","guinea",{"p1":"Aa Bb","p2":"aa bb"}],
  ["hi","मटर के बीजों में द्विसंकर संकरण RrYy x RrYy","pea",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["hi","मक्का के दाने PpSs x PpSs द्विसंकर","maize",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["te","బఠానీ విత్తనాల ద్విసంకరణం RrYy x RrYy","pea",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["te","టమాటా మొక్కలు RrTt x Rrtt ద్విసంకరణం","tomato",{"p1":"Aa Bb","p2":"Aa bb"}],
  ["ta","பட்டாணி விதைகளில் இருபண்புக் கலப்பு RrYy x RrYy","pea",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["ta","கினிப் பன்றி BbRr x bbrr சோதனைக் கலப்பு","guinea",{"p1":"Aa Bb","p2":"aa bb"}],
  ["kn","ಬಟಾಣಿ ಬೀಜಗಳ ದ್ವಿಸಂಕರಣ RrYy x RrYy","pea",{"p1":"Aa Bb","p2":"Aa Bb"}],
  ["kn","ಮೆಕ್ಕೆಜೋಳದ ಕಾಳುಗಳು PPSS x ppss","maize",{"p1":"AA BB","p2":"aa bb"}]
],
i18n:{
 en:{
   "sw.ex_pea":"Mendel crosses two pea plants: {p1} × {p2}.","sw.ex_guinea":"A breeder crosses two guinea pigs: {p1} × {p2}.","sw.ex_tomato":"A farmer crosses two tomato plants: {p1} × {p2}.","sw.ex_maize":"A maize (corn) breeder crosses two plants: {p1} × {p2}.","sw.cross":"Cross {p1} × {p2}.","sw.key":"A = {A} (a = {a}), B = {B} (b = {b}).","sw.idea":"Each <b>gene</b> (an instruction for one trait) has 2 copies, one from each parent; a capital letter wins over a small one. The two genes are passed on <b>independently</b>, like two coin tosses.","sw.gam":"Each sex cell gets one letter of each gene. Parent 1's carry {g1}; parent 2's carry {g2}. Mixing them gives 16 equally likely boxes.","sw.out16":"Out of 16: <b>{n0}</b> {c0}; {n1} {c1}; {n2} {c2}; {n3} {c3}.","sw.famous":"This is the famous <b>9 : 3 : 3 : 1</b>.","sw.try":"Try it: change parent 2 (for example to aa bb) and watch the 16 coloured boxes and the gold ratio at the bottom change.",
  "name":"Dihybrid Cross (9 : 3 : 3 : 1)",
  "fsub":"two genes on different chromosomes sort into gametes independently",
  "idea":"Each parent makes 4 kinds of gametes (AB, Ab, aB, ab). A 4 × 4 Punnett square shows all 16 equally likely offspring.",
  "p.p1":"parent 1","p.p2":"parent 2",
  "ex.pea":"🟡 Pea seed shape & colour","ex.guinea":"🐹 Guinea-pig coat","ex.tomato":"🍅 Tomato plants","ex.maize":"🌽 Maize grains",
  "pea.A":"round","pea.a":"wrinkled","pea.B":"yellow","pea.b":"green","pea.trait":"seed shape and colour",
  "guinea.A":"black","guinea.a":"white","guinea.B":"rough","guinea.b":"smooth","guinea.trait":"coat colour and texture",
  "tomato.A":"red fruit","tomato.a":"yellow fruit","tomato.B":"tall","tomato.b":"dwarf","tomato.trait":"fruit colour and plant height",
  "maize.A":"purple","maize.a":"yellow","maize.B":"smooth","maize.b":"shrunken","maize.trait":"grain colour and shape",
  "v.r":"ratio (of 16)",
  "t1":"Parent 1 ({g1}) makes gametes {m1}; parent 2 ({g2}) makes {m2}.",
  "t2":"Out of 16 boxes: {n0} {c0}, {n1} {c1}, {n2} {c2}, {n3} {c3}.",
  "t3.9331":"Both parents are Aa Bb, so we get Mendel's 9 : 3 : 3 : 1. Each gene sorts on its own: this is independent assortment.",
  "t3.test":"Crossing with aa bb is a test cross: the 4 offspring types show the 4 gametes of the other parent, 1 : 1 : 1 : 1.",
  "t3.ind":"The genes sort independently, so multiply the chances: {c} = {pa} × {pb} = {pab}.",
  "t4.pea":"Mendel crossed round yellow with wrinkled green peas and counted 315 : 108 : 101 : 32, very close to 9 : 3 : 3 : 1.",
  "t4.guinea":"Breeders use a test cross to find out whether a black, rough animal hides white or smooth alleles.",
  "t4.tomato":"Plant breeders join two good traits, such as red fruit and a tall plant, into one new variety this way.",
  "t4.maize":"If the hybrid plants are self-pollinated, one cob shows about 9 : 3 : 3 : 1 grains that students can count.",
  "c.g2":"parent 2 gametes →","c.g1":"parent 1 gametes →","c.off":"Offspring (of 16)",
  "q1":"On the board: {g1} × {g2} ({trait}). What fraction of the offspring will be {c}?",
  "s1a":"Gametes: {a} and {b}",
  "s1b":"Boxes with at least one A and at least one B: {n} of 16",
  "a1":"{n}/16 = {p} % {c}",
  "q2":"Two pea plants Rr Yy × Rr Yy give {n} seeds. About how many will be round and yellow, and how many wrinkled and green?",
  "s2a":"Ratio 9 : 3 : 3 : 1 makes 16 equal parts",
  "s2b":"One part = {n} ÷ 16 = {u}",
  "a2":"About {a} round yellow and {b} wrinkled green",
  "q3":"A black, rough guinea pig (Bb Rr) is crossed with a white, smooth one (bb rr). Over the years they have {n} young. How many of each type do you expect?",
  "s3a":"Bb Rr makes 4 gametes: BR, Br, bR, br; bb rr makes only br",
  "s3b":"So the 4 types come 1 : 1 : 1 : 1 → {n} ÷ 4",
  "a3":"About {k} each: black rough, black smooth, white rough, white smooth",
  "q4":"How many different kinds of gametes does a pea plant {g} make?",
  "s4a":"Genes with two different alleles (heterozygous): {h}",
  "s4b":"Kinds of gametes = {pw} = {k}",
  "a4":"{k}: {list}",
  "und.testcross":"test cross with {g}","und.pure":"pure lines {g1} × {g2}","und.f2":"hybrids {g} × {g}"
 },
 es:{
   "sw.ex_pea":"Mendel cruza dos plantas de guisante: {p1} × {p2}.","sw.ex_guinea":"Un criador cruza dos cobayas: {p1} × {p2}.","sw.ex_tomato":"Un agricultor cruza dos tomateras: {p1} × {p2}.","sw.ex_maize":"Un criador de maíz cruza dos plantas: {p1} × {p2}.","sw.cross":"Cruce {p1} × {p2}.","sw.key":"A = {A} (a = {a}), B = {B} (b = {b}).","sw.idea":"Cada <b>gen</b> (una instrucción para un rasgo) tiene 2 copias, una de cada progenitor; la letra mayúscula gana a la minúscula. Los dos genes se heredan de forma <b>independiente</b>, como dos lanzamientos de moneda.","sw.gam":"Cada célula sexual recibe una letra de cada gen. Las del progenitor 1 llevan {g1}; las del progenitor 2 llevan {g2}. Al mezclarlas salen 16 casillas igual de probables.","sw.out16":"De 16: <b>{n0}</b> {c0}; {n1} {c1}; {n2} {c2}; {n3} {c3}.","sw.famous":"Es el famoso <b>9 : 3 : 3 : 1</b>.","sw.try":"Pruébalo: cambia el progenitor 2 (por ejemplo a aa bb) y mira cómo cambian las 16 casillas de colores y la proporción dorada de abajo.",
  "name":"Cruce dihíbrido (9 : 3 : 3 : 1)",
  "fsub":"dos genes en cromosomas distintos se reparten en los gametos de forma independiente",
  "idea":"Cada progenitor forma 4 tipos de gametos (AB, Ab, aB, ab). Un cuadro de Punnett de 4 × 4 muestra los 16 descendientes igual de probables.",
  "p.p1":"progenitor 1","p.p2":"progenitor 2",
  "ex.pea":"🟡 Forma y color del guisante","ex.guinea":"🐹 Pelaje de la cobaya","ex.tomato":"🍅 Plantas de tomate","ex.maize":"🌽 Granos de maíz",
  "pea.A":"liso","pea.a":"rugoso","pea.B":"amarillo","pea.b":"verde","pea.trait":"forma y color de la semilla",
  "guinea.A":"negro","guinea.a":"blanco","guinea.B":"áspero","guinea.b":"liso","guinea.trait":"color y textura del pelaje",
  "tomato.A":"fruto rojo","tomato.a":"fruto amarillo","tomato.B":"alta","tomato.b":"enana","tomato.trait":"color del fruto y altura de la planta",
  "maize.A":"morado","maize.a":"amarillo","maize.B":"liso","maize.b":"arrugado","maize.trait":"color y forma del grano",
  "v.r":"proporción (de 16)",
  "t1":"El progenitor 1 ({g1}) forma los gametos {m1}; el progenitor 2 ({g2}) forma {m2}.",
  "t2":"De 16 casillas: {n0} {c0}, {n1} {c1}, {n2} {c2}, {n3} {c3}.",
  "t3.9331":"Ambos progenitores son Aa Bb, así que sale el 9 : 3 : 3 : 1 de Mendel. Cada gen se reparte por su cuenta: es la distribución independiente.",
  "t3.test":"Cruzar con aa bb es una cruza de prueba: los 4 tipos de hijos muestran los 4 gametos del otro progenitor, 1 : 1 : 1 : 1.",
  "t3.ind":"Los genes se reparten de forma independiente, así que se multiplican las probabilidades: {c} = {pa} × {pb} = {pab}.",
  "t4.pea":"Mendel cruzó guisantes lisos amarillos con rugosos verdes y contó 315 : 108 : 101 : 32, muy cerca de 9 : 3 : 3 : 1.",
  "t4.guinea":"Los criadores usan una cruza de prueba para saber si un animal negro y áspero esconde alelos de blanco o de liso.",
  "t4.tomato":"Así los mejoradores juntan dos rasgos buenos, como fruto rojo y planta alta, en una nueva variedad.",
  "t4.maize":"Si las plantas híbridas se autopolinizan, una mazorca muestra granos en proporción 9 : 3 : 3 : 1 que se pueden contar en clase.",
  "c.g2":"gametos del progenitor 2 →","c.g1":"gametos del progenitor 1 →","c.off":"Descendencia (de 16)",
  "q1":"En la pizarra: {g1} × {g2} ({trait}). ¿Qué fracción de la descendencia será {c}?",
  "s1a":"Gametos: {a} y {b}",
  "s1b":"Casillas con al menos una A y al menos una B: {n} de 16",
  "a1":"{n}/16 = {p} % {c}",
  "q2":"Dos plantas de guisante Rr Yy × Rr Yy dan {n} semillas. ¿Cuántas serán lisas y amarillas, y cuántas rugosas y verdes, aproximadamente?",
  "s2a":"La proporción 9 : 3 : 3 : 1 forma 16 partes iguales",
  "s2b":"Una parte = {n} ÷ 16 = {u}",
  "a2":"Unas {a} lisas amarillas y {b} rugosas verdes",
  "q3":"Una cobaya negra y áspera (Bb Rr) se cruza con una blanca y lisa (bb rr). Con los años tienen {n} crías. ¿Cuántas de cada tipo se esperan?",
  "s3a":"Bb Rr forma 4 gametos: BR, Br, bR, br; bb rr solo forma br",
  "s3b":"Así que los 4 tipos salen 1 : 1 : 1 : 1 → {n} ÷ 4",
  "a3":"Unas {k} de cada tipo: negra áspera, negra lisa, blanca áspera, blanca lisa",
  "q4":"¿Cuántos tipos distintos de gametos forma una planta de guisante {g}?",
  "s4a":"Genes con dos alelos distintos (heterocigotos): {h}",
  "s4b":"Tipos de gametos = {pw} = {k}",
  "a4":"{k}: {list}",
  "und.testcross":"cruza de prueba con {g}","und.pure":"líneas puras {g1} × {g2}","und.f2":"híbridos {g} × {g}"
 },
 hi:{
   "sw.ex_pea":"मेंडल मटर के दो पौधों का संकरण करते हैं: {p1} × {p2}।","sw.ex_guinea":"एक प्रजनक दो गिनी पिग का संकरण करता है: {p1} × {p2}।","sw.ex_tomato":"एक किसान टमाटर के दो पौधों का संकरण करता है: {p1} × {p2}।","sw.ex_maize":"मक्का का एक प्रजनक दो पौधों का संकरण करता है: {p1} × {p2}।","sw.cross":"संकरण {p1} × {p2}।","sw.key":"A = {A} (a = {a}), B = {B} (b = {b})।","sw.idea":"हर <b>जीन</b> (एक लक्षण का निर्देश) की 2 प्रतियाँ होती हैं, हर माता-पिता से एक; बड़ा अक्षर छोटे अक्षर पर भारी पड़ता है। दोनों जीन <b>स्वतंत्र रूप से</b> आगे जाते हैं, जैसे दो बार सिक्का उछालना।","sw.gam":"हर युग्मक को हर जीन का एक अक्षर मिलता है। माता-पिता 1 के युग्मक {g1} ले जाते हैं; माता-पिता 2 के {g2}। इन्हें मिलाने से 16 बराबर संभावना वाले खाने बनते हैं।","sw.out16":"16 में से: <b>{n0}</b> {c0}; {n1} {c1}; {n2} {c2}; {n3} {c3}।","sw.famous":"यही प्रसिद्ध <b>9 : 3 : 3 : 1</b> है।","sw.try":"करके देखो: माता-पिता 2 को बदलो (जैसे aa bb) और 16 रंगीन खानों और नीचे के सुनहरे अनुपात को बदलते देखो।",
  "name":"द्विसंकर संकरण (9 : 3 : 3 : 1)",
  "fsub":"अलग-अलग गुणसूत्रों पर स्थित दो जीन युग्मकों में स्वतंत्र रूप से बँटते हैं",
  "idea":"हर जनक 4 प्रकार के युग्मक बनाता है (AB, Ab, aB, ab)। 4 × 4 पनेट वर्ग सभी 16 समान रूप से संभव संततियाँ दिखाता है।",
  "p.p1":"जनक 1","p.p2":"जनक 2",
  "ex.pea":"🟡 मटर के बीज का आकार और रंग","ex.guinea":"🐹 गिनी पिग का फर","ex.tomato":"🍅 टमाटर के पौधे","ex.maize":"🌽 मक्का के दाने",
  "pea.A":"गोल","pea.a":"झुर्रीदार","pea.B":"पीला","pea.b":"हरा","pea.trait":"बीज का आकार और रंग",
  "guinea.A":"काला","guinea.a":"सफ़ेद","guinea.B":"खुरदरा","guinea.b":"चिकना","guinea.trait":"फर का रंग और बनावट",
  "tomato.A":"लाल फल","tomato.a":"पीला फल","tomato.B":"लंबा","tomato.b":"बौना","tomato.trait":"फल का रंग और पौधे की ऊँचाई",
  "maize.A":"बैंगनी","maize.a":"पीला","maize.B":"चिकना","maize.b":"सिकुड़ा","maize.trait":"दाने का रंग और आकार",
  "v.r":"अनुपात (16 में से)",
  "t1":"जनक 1 ({g1}) के युग्मक {m1} हैं; जनक 2 ({g2}) के {m2}।",
  "t2":"16 खानों में से: {n0} {c0}, {n1} {c1}, {n2} {c2}, {n3} {c3}।",
  "t3.9331":"दोनों जनक Aa Bb हैं, इसलिए मेंडल का 9 : 3 : 3 : 1 मिलता है। हर जीन अपने आप बँटता है: यही स्वतंत्र अपव्यूहन है।",
  "t3.test":"aa bb से संकरण परीक्षार्थ संकरण है: संतति के 4 प्रकार दूसरे जनक के 4 युग्मक सीधे दिखाते हैं, 1 : 1 : 1 : 1।",
  "t3.ind":"जीन स्वतंत्र रूप से बँटते हैं, इसलिए संभावनाओं को गुणा करें: {c} = {pa} × {pb} = {pab}।",
  "t4.pea":"मेंडल ने गोल पीले और झुर्रीदार हरे मटर का संकरण कराया और 315 : 108 : 101 : 32 गिने, जो 9 : 3 : 3 : 1 के बहुत करीब है।",
  "t4.guinea":"पशुपालक परीक्षार्थ संकरण से पता लगाते हैं कि काले, खुरदरे जानवर में सफ़ेद या चिकने के युग्मविकल्पी छिपे हैं या नहीं।",
  "t4.tomato":"पादप प्रजनक इसी तरह दो अच्छे लक्षण, जैसे लाल फल और लंबा पौधा, एक नई किस्म में जोड़ते हैं।",
  "t4.maize":"संकर पौधों में स्वपरागण हो तो एक भुट्टे पर लगभग 9 : 3 : 3 : 1 के दाने दिखते हैं, जिन्हें छात्र गिन सकते हैं।",
  "c.g2":"जनक 2 के युग्मक →","c.g1":"जनक 1 के युग्मक →","c.off":"संतति (16 में से)",
  "q1":"बोर्ड पर: {g1} × {g2} ({trait})। संतति का कितना भाग {c} होगा?",
  "s1a":"युग्मक: {a} और {b}",
  "s1b":"कम से कम एक A और कम से कम एक B वाले खाने: 16 में से {n}",
  "a1":"{n}/16 = {p} % {c}",
  "q2":"मटर के दो पौधों Rr Yy × Rr Yy से {n} बीज मिलते हैं। लगभग कितने गोल पीले और कितने झुर्रीदार हरे होंगे?",
  "s2a":"अनुपात 9 : 3 : 3 : 1 में 16 बराबर भाग हैं",
  "s2b":"एक भाग = {n} ÷ 16 = {u}",
  "a2":"लगभग {a} गोल पीले और {b} झुर्रीदार हरे",
  "q3":"एक काले, खुरदरे गिनी पिग (Bb Rr) का संकरण सफ़ेद, चिकने (bb rr) से कराया जाता है। कुछ वर्षों में उनके {n} बच्चे होते हैं। हर प्रकार के कितने होने की आशा है?",
  "s3a":"Bb Rr के 4 युग्मक बनते हैं: BR, Br, bR, br; bb rr से केवल br",
  "s3b":"इसलिए 4 प्रकार 1 : 1 : 1 : 1 में आते हैं → {n} ÷ 4",
  "a3":"हर प्रकार के लगभग {k}: काला खुरदरा, काला चिकना, सफ़ेद खुरदरा, सफ़ेद चिकना",
  "q4":"मटर का पौधा {g} कितने अलग प्रकार के युग्मक बनाता है?",
  "s4a":"दो अलग युग्मविकल्पी वाले (विषमयुग्मजी) जीन: {h}",
  "s4b":"युग्मकों के प्रकार = {pw} = {k}",
  "a4":"{k}: {list}",
  "und.testcross":"{g} के साथ परीक्षार्थ संकरण","und.pure":"शुद्ध वंशक्रम {g1} × {g2}","und.f2":"संकर {g} × {g}"
 },
 te:{
   "sw.ex_pea":"మెండెల్ రెండు బఠానీ మొక్కలను సంకరణం చేస్తాడు: {p1} × {p2}.","sw.ex_guinea":"ఒక పెంపకందారుడు రెండు గినియా పందులను సంకరణం చేస్తాడు: {p1} × {p2}.","sw.ex_tomato":"ఒక రైతు రెండు టమాటా మొక్కలను సంకరణం చేస్తాడు: {p1} × {p2}.","sw.ex_maize":"మొక్కజొన్న పెంపకందారుడు రెండు మొక్కలను సంకరణం చేస్తాడు: {p1} × {p2}.","sw.cross":"సంకరణం {p1} × {p2}.","sw.key":"A = {A} (a = {a}), B = {B} (b = {b}).","sw.idea":"ప్రతి <b>జన్యువుకు</b> (ఒక లక్షణానికి సూచన) 2 ప్రతులు ఉంటాయి, ఒక్కో తల్లిదండ్రి నుంచి ఒకటి; పెద్ద అక్షరం చిన్న అక్షరంపై గెలుస్తుంది. రెండు జన్యువులు <b>స్వతంత్రంగా</b> అందుతాయి, రెండు నాణేల ఎగరవేతల్లా.","sw.gam":"ప్రతి సంయోగబీజానికి ప్రతి జన్యువు నుంచి ఒక అక్షరం వస్తుంది. తల్లిదండ్రి 1 వాటిలో {g1}; తల్లిదండ్రి 2 వాటిలో {g2}. వీటిని కలిపితే సమాన అవకాశం ఉన్న 16 గదులు వస్తాయి.","sw.out16":"16 లో: <b>{n0}</b> {c0}; {n1} {c1}; {n2} {c2}; {n3} {c3}.","sw.famous":"ఇదే ప్రసిద్ధ <b>9 : 3 : 3 : 1</b>.","sw.try":"ప్రయత్నించు: తల్లిదండ్రి 2 ను మార్చు (ఉదాహరణకు aa bb) మరియు 16 రంగుల గదులు, కింద ఉన్న బంగారు నిష్పత్తి మారడం చూడు.",
  "name":"ద్విసంకరణం (9 : 3 : 3 : 1)",
  "fsub":"వేర్వేరు క్రోమోజోములపై ఉన్న రెండు జన్యువులు సంయోగబీజాలలోకి స్వతంత్రంగా చేరతాయి",
  "idea":"ప్రతి జనకం 4 రకాల సంయోగబీజాలను (AB, Ab, aB, ab) ఏర్పరుస్తుంది. 4 × 4 పన్నెట్ చతురస్రం సమాన సంభావ్యత గల 16 సంతతులను చూపిస్తుంది.",
  "p.p1":"జనకం 1","p.p2":"జనకం 2",
  "ex.pea":"🟡 బఠానీ విత్తనం ఆకారం, రంగు","ex.guinea":"🐹 గినియా పంది బొచ్చు","ex.tomato":"🍅 టమాటా మొక్కలు","ex.maize":"🌽 మొక్కజొన్న గింజలు",
  "pea.A":"గుండ్రని","pea.a":"ముడతలు","pea.B":"పసుపు","pea.b":"ఆకుపచ్చ","pea.trait":"విత్తనం ఆకారం, రంగు",
  "guinea.A":"నలుపు","guinea.a":"తెలుపు","guinea.B":"గరుకు","guinea.b":"నునుపు","guinea.trait":"బొచ్చు రంగు, తీరు",
  "tomato.A":"ఎరుపు పండు","tomato.a":"పసుపు పండు","tomato.B":"పొడవు","tomato.b":"పొట్టి","tomato.trait":"పండు రంగు, మొక్క ఎత్తు",
  "maize.A":"ఊదా","maize.a":"పసుపు","maize.B":"నునుపు","maize.b":"ముడుచుకున్న","maize.trait":"గింజ రంగు, ఆకారం",
  "v.r":"నిష్పత్తి (16 లో)",
  "t1":"జనకం 1 ({g1}) సంయోగబీజాలు {m1}; జనకం 2 ({g2}) సంయోగబీజాలు {m2}.",
  "t2":"16 గడులలో: {n0} {c0}, {n1} {c1}, {n2} {c2}, {n3} {c3}.",
  "t3.9331":"రెండు జనకాలూ Aa Bb, కాబట్టి మెండల్ 9 : 3 : 3 : 1 వస్తుంది. ప్రతి జన్యువు తనంతట తానే విడిపోతుంది: ఇదే స్వతంత్ర వ్యూహన సూత్రం.",
  "t3.test":"aa bb తో సంకరణం పరీక్షా సంకరణం: సంతతిలోని 4 రకాలు మరో జనకం 4 సంయోగబీజాలను నేరుగా చూపిస్తాయి, 1 : 1 : 1 : 1.",
  "t3.ind":"జన్యువులు స్వతంత్రంగా విడిపోతాయి, కాబట్టి సంభావ్యతలను గుణించండి: {c} = {pa} × {pb} = {pab}.",
  "t4.pea":"మెండల్ గుండ్రని పసుపు, ముడతల ఆకుపచ్చ బఠానీలను సంకరణం చేసి 315 : 108 : 101 : 32 లెక్కించాడు, ఇది 9 : 3 : 3 : 1 కు చాలా దగ్గర.",
  "t4.guinea":"నలుపు, గరుకు జంతువులో తెలుపు లేదా నునుపు యుగ్మ వికల్పాలు దాగి ఉన్నాయో లేదో తెలుసుకోవడానికి పెంపకందారులు పరీక్షా సంకరణం చేస్తారు.",
  "t4.tomato":"మొక్కల ప్రజననకారులు ఎరుపు పండు, పొడవైన మొక్క వంటి రెండు మంచి లక్షణాలను ఇలాగే ఒక కొత్త రకంలో కలుపుతారు.",
  "t4.maize":"సంకర మొక్కలలో ఆత్మపరాగసంపర్కం జరిగితే ఒక కంకిపై సుమారు 9 : 3 : 3 : 1 గింజలు కనిపిస్తాయి, విద్యార్థులు లెక్కించవచ్చు.",
  "c.g2":"జనకం 2 సంయోగబీజాలు →","c.g1":"జనకం 1 సంయోగబీజాలు →","c.off":"సంతతి (16 లో)",
  "q1":"బోర్డుపై: {g1} × {g2} ({trait}). సంతతిలో ఎంత భాగం {c} గా ఉంటుంది?",
  "s1a":"సంయోగబీజాలు: {a}, {b}",
  "s1b":"కనీసం ఒక A, కనీసం ఒక B ఉన్న గడులు: 16 లో {n}",
  "a1":"{n}/16 = {p} % {c}",
  "q2":"రెండు బఠానీ మొక్కలు Rr Yy × Rr Yy నుండి {n} విత్తనాలు వచ్చాయి. సుమారు ఎన్ని గుండ్రని పసుపు, ఎన్ని ముడతల ఆకుపచ్చ?",
  "s2a":"9 : 3 : 3 : 1 నిష్పత్తిలో 16 సమాన భాగాలు",
  "s2b":"ఒక భాగం = {n} ÷ 16 = {u}",
  "a2":"సుమారు {a} గుండ్రని పసుపు, {b} ముడతల ఆకుపచ్చ",
  "q3":"నలుపు, గరుకు గినియా పంది (Bb Rr) ని తెలుపు, నునుపు (bb rr) దానితో సంకరణం చేశారు. కొన్నేళ్లలో {n} పిల్లలు పుట్టాయి. ప్రతి రకం ఎన్ని ఉంటాయని ఆశిస్తాం?",
  "s3a":"Bb Rr 4 సంయోగబీజాలను ఇస్తుంది: BR, Br, bR, br; bb rr కేవలం br",
  "s3b":"కాబట్టి 4 రకాలు 1 : 1 : 1 : 1 లో వస్తాయి → {n} ÷ 4",
  "a3":"ప్రతి రకం సుమారు {k}: నలుపు గరుకు, నలుపు నునుపు, తెలుపు గరుకు, తెలుపు నునుపు",
  "q4":"బఠానీ మొక్క {g} ఎన్ని వేర్వేరు రకాల సంయోగబీజాలను ఏర్పరుస్తుంది?",
  "s4a":"రెండు వేర్వేరు యుగ్మ వికల్పాలు ఉన్న (విషమయుగ్మజ) జన్యువులు: {h}",
  "s4b":"సంయోగబీజ రకాలు = {pw} = {k}",
  "a4":"{k}: {list}",
  "und.testcross":"{g} తో పరీక్షా సంకరణం","und.pure":"శుద్ధ వంశాలు {g1} × {g2}","und.f2":"సంకరాలు {g} × {g}"
 },
 ta:{
   "sw.ex_pea":"மெண்டல் இரண்டு பட்டாணிச் செடிகளைக் கலப்பு செய்கிறார்: {p1} × {p2}.","sw.ex_guinea":"ஒரு வளர்ப்பாளர் இரண்டு கினிப் பன்றிகளைக் கலப்பு செய்கிறார்: {p1} × {p2}.","sw.ex_tomato":"ஒரு விவசாயி இரண்டு தக்காளிச் செடிகளைக் கலப்பு செய்கிறார்: {p1} × {p2}.","sw.ex_maize":"ஒரு மக்காச்சோள வளர்ப்பாளர் இரண்டு செடிகளைக் கலப்பு செய்கிறார்: {p1} × {p2}.","sw.cross":"கலப்பு {p1} × {p2}.","sw.key":"A = {A} (a = {a}), B = {B} (b = {b}).","sw.idea":"ஒவ்வொரு <b>மரபணுவுக்கும்</b> (ஒரு பண்புக்கான அறிவுறுத்தல்) 2 படிகள் உண்டு, ஒவ்வொரு பெற்றோரிடமிருந்தும் ஒன்று; பெரிய எழுத்து சிறிய எழுத்தை வெல்லும். இரண்டு மரபணுக்களும் இரண்டு நாணயச் சுண்டல்கள் போல <b>சார்பின்றி</b> கடத்தப்படுகின்றன.","sw.gam":"ஒவ்வொரு இனச்செல்லும் ஒவ்வொரு மரபணுவின் ஒரு எழுத்தைப் பெறுகிறது. பெற்றோர் 1 இன் இனச்செல்கள் {g1}; பெற்றோர் 2 இனவை {g2}. இவற்றைக் கலந்தால் சம வாய்ப்புள்ள 16 கட்டங்கள் கிடைக்கின்றன.","sw.out16":"16 இல்: <b>{n0}</b> {c0}; {n1} {c1}; {n2} {c2}; {n3} {c3}.","sw.famous":"இதுவே புகழ்பெற்ற <b>9 : 3 : 3 : 1</b>.","sw.try":"செய்து பார்: பெற்றோர் 2 ஐ மாற்று (எடுத்துக்காட்டாக aa bb), 16 வண்ணக் கட்டங்களும் கீழே உள்ள தங்க விகிதமும் மாறுவதைப் பார்.",
  "name":"இருபண்புக் கலப்பு (9 : 3 : 3 : 1)",
  "fsub":"வெவ்வேறு குரோமோசோம்களில் உள்ள இரண்டு மரபணுக்கள் இனச்செல்களுக்குள் சார்பின்றிப் பிரிகின்றன",
  "idea":"ஒவ்வொரு பெற்றோரும் 4 வகை இனச்செல்களை (AB, Ab, aB, ab) உருவாக்குகிறது. 4 × 4 பன்னெட் கட்டம் சம வாய்ப்புள்ள 16 சந்ததிகளையும் காட்டுகிறது.",
  "p.p1":"பெற்றோர் 1","p.p2":"பெற்றோர் 2",
  "ex.pea":"🟡 பட்டாணி விதை வடிவம், நிறம்","ex.guinea":"🐹 கினிப் பன்றி உரோமம்","ex.tomato":"🍅 தக்காளிச் செடிகள்","ex.maize":"🌽 மக்காச்சோள மணிகள்",
  "pea.A":"உருண்டை","pea.a":"சுருங்கிய","pea.B":"மஞ்சள்","pea.b":"பச்சை","pea.trait":"விதை வடிவம், நிறம்",
  "guinea.A":"கருப்பு","guinea.a":"வெள்ளை","guinea.B":"சொரசொரப்பு","guinea.b":"மென்மை","guinea.trait":"உரோம நிறம், தன்மை",
  "tomato.A":"சிவப்புப் பழம்","tomato.a":"மஞ்சள் பழம்","tomato.B":"நெட்டை","tomato.b":"குட்டை","tomato.trait":"பழ நிறம், செடி உயரம்",
  "maize.A":"ஊதா","maize.a":"மஞ்சள்","maize.B":"வழுவழுப்பு","maize.b":"சுருங்கிய","maize.trait":"மணி நிறம், வடிவம்",
  "v.r":"விகிதம் (16 இல்)",
  "t1":"பெற்றோர் 1 ({g1}) இனச்செல்கள் {m1}; பெற்றோர் 2 ({g2}) இனச்செல்கள் {m2}.",
  "t2":"16 கட்டங்களில்: {n0} {c0}, {n1} {c1}, {n2} {c2}, {n3} {c3}.",
  "t3.9331":"இரண்டு பெற்றோரும் Aa Bb, எனவே மெண்டலின் 9 : 3 : 3 : 1 கிடைக்கிறது. ஒவ்வொரு மரபணுவும் தனியே பிரிகிறது: இதுவே சார்பின்றி ஒதுங்குதல்.",
  "t3.test":"aa bb உடன் கலப்பது சோதனைக் கலப்பு: சந்ததியின் 4 வகைகள் மற்ற பெற்றோரின் 4 இனச்செல்களை நேரடியாகக் காட்டுகின்றன, 1 : 1 : 1 : 1.",
  "t3.ind":"மரபணுக்கள் சார்பின்றிப் பிரிவதால் வாய்ப்புகளைப் பெருக்கவும்: {c} = {pa} × {pb} = {pab}.",
  "t4.pea":"மெண்டல் உருண்டை மஞ்சள், சுருங்கிய பச்சைப் பட்டாணிகளைக் கலப்பு செய்து 315 : 108 : 101 : 32 என எண்ணினார், இது 9 : 3 : 3 : 1 க்கு மிக அருகில்.",
  "t4.guinea":"கருப்பு, சொரசொரப்பான விலங்கில் வெள்ளை அல்லது மென்மை அல்லீல்கள் மறைந்துள்ளனவா என அறிய வளர்ப்போர் சோதனைக் கலப்பு செய்கின்றனர்.",
  "t4.tomato":"சிவப்புப் பழம், நெட்டைச் செடி போன்ற இரண்டு நல்ல பண்புகளை ஒரே புதிய ரகத்தில் சேர்க்க பயிர் இனப்பெருக்குநர் இப்படிச் செய்கின்றனர்.",
  "t4.maize":"கலப்பினச் செடிகள் தன்மகரந்தச் சேர்க்கை செய்தால், ஒரு கதிரில் ஏறக்குறைய 9 : 3 : 3 : 1 மணிகள் தெரியும்; மாணவர்கள் எண்ணலாம்.",
  "c.g2":"பெற்றோர் 2 இனச்செல்கள் →","c.g1":"பெற்றோர் 1 இனச்செல்கள் →","c.off":"சந்ததி (16 இல்)",
  "q1":"பலகையில்: {g1} × {g2} ({trait}). சந்ததியில் எந்தப் பகுதி {c} ஆக இருக்கும்?",
  "s1a":"இனச்செல்கள்: {a} மற்றும் {b}",
  "s1b":"குறைந்தது ஒரு A உம் ஒரு B உம் உள்ள கட்டங்கள்: 16 இல் {n}",
  "a1":"{n}/16 = {p} % {c}",
  "q2":"இரண்டு பட்டாணிச் செடிகள் Rr Yy × Rr Yy மூலம் {n} விதைகள் கிடைக்கின்றன. ஏறக்குறைய எத்தனை உருண்டை மஞ்சள், எத்தனை சுருங்கிய பச்சை?",
  "s2a":"9 : 3 : 3 : 1 விகிதத்தில் 16 சம பங்குகள்",
  "s2b":"ஒரு பங்கு = {n} ÷ 16 = {u}",
  "a2":"சுமார் {a} உருண்டை மஞ்சள், {b} சுருங்கிய பச்சை",
  "q3":"கருப்பு, சொரசொரப்பான கினிப் பன்றி (Bb Rr) வெள்ளை, மென்மையான ஒன்றுடன் (bb rr) கலப்பு செய்யப்படுகிறது. சில ஆண்டுகளில் {n} குட்டிகள் பிறக்கின்றன. ஒவ்வொரு வகையிலும் எத்தனை எதிர்பார்க்கலாம்?",
  "s3a":"Bb Rr 4 இனச்செல்களைத் தருகிறது: BR, Br, bR, br; bb rr தருவது br மட்டும்",
  "s3b":"எனவே 4 வகைகளும் 1 : 1 : 1 : 1 இல் வரும் → {n} ÷ 4",
  "a3":"ஒவ்வொன்றிலும் சுமார் {k}: கருப்பு சொரசொரப்பு, கருப்பு மென்மை, வெள்ளை சொரசொரப்பு, வெள்ளை மென்மை",
  "q4":"பட்டாணிச் செடி {g} எத்தனை வெவ்வேறு வகை இனச்செல்களை உருவாக்கும்?",
  "s4a":"இரண்டு வேறு அல்லீல்கள் கொண்ட மரபணுக்கள்: {h}",
  "s4b":"இனச்செல் வகைகள் = {pw} = {k}",
  "a4":"{k}: {list}",
  "und.testcross":"{g} உடன் சோதனைக் கலப்பு","und.pure":"தூய வழிகள் {g1} × {g2}","und.f2":"கலப்பினங்கள் {g} × {g}"
 },
 kn:{
   "sw.ex_pea":"ಮೆಂಡೆಲ್ ಎರಡು ಬಟಾಣಿ ಸಸ್ಯಗಳನ್ನು ಸಂಕರಿಸುತ್ತಾನೆ: {p1} × {p2}.","sw.ex_guinea":"ಒಬ್ಬ ತಳಿಗಾರ ಎರಡು ಗಿನಿ ಹಂದಿಗಳನ್ನು ಸಂಕರಿಸುತ್ತಾನೆ: {p1} × {p2}.","sw.ex_tomato":"ಒಬ್ಬ ರೈತ ಎರಡು ಟೊಮೆಟೊ ಸಸ್ಯಗಳನ್ನು ಸಂಕರಿಸುತ್ತಾನೆ: {p1} × {p2}.","sw.ex_maize":"ಒಬ್ಬ ಮೆಕ್ಕೆಜೋಳ ತಳಿಗಾರ ಎರಡು ಸಸ್ಯಗಳನ್ನು ಸಂಕರಿಸುತ್ತಾನೆ: {p1} × {p2}.","sw.cross":"ಸಂಕರ {p1} × {p2}.","sw.key":"A = {A} (a = {a}), B = {B} (b = {b}).","sw.idea":"ಪ್ರತಿ <b>ಜೀನ್</b> (ಒಂದು ಲಕ್ಷಣದ ಸೂಚನೆ) 2 ಪ್ರತಿಗಳನ್ನು ಹೊಂದಿದೆ, ಪ್ರತಿ ಪೋಷಕರಿಂದ ಒಂದು; ದೊಡ್ಡ ಅಕ್ಷರ ಸಣ್ಣ ಅಕ್ಷರದ ಮೇಲೆ ಗೆಲ್ಲುತ್ತದೆ. ಎರಡು ಜೀನ್‌ಗಳು ಎರಡು ನಾಣ್ಯ ಚಿಮ್ಮುವಿಕೆಗಳಂತೆ <b>ಸ್ವತಂತ್ರವಾಗಿ</b> ಸಾಗುತ್ತವೆ.","sw.gam":"ಪ್ರತಿ ಲಿಂಗಾಣುವಿಗೆ ಪ್ರತಿ ಜೀನ್‌ನ ಒಂದು ಅಕ್ಷರ ಸಿಗುತ್ತದೆ. ಪೋಷಕ 1 ರವು {g1}; ಪೋಷಕ 2 ರವು {g2}. ಇವನ್ನು ಬೆರೆಸಿದರೆ ಸಮಾನ ಸಾಧ್ಯತೆಯ 16 ಚೌಕಗಳು ಸಿಗುತ್ತವೆ.","sw.out16":"16 ರಲ್ಲಿ: <b>{n0}</b> {c0}; {n1} {c1}; {n2} {c2}; {n3} {c3}.","sw.famous":"ಇದೇ ಪ್ರಸಿದ್ಧ <b>9 : 3 : 3 : 1</b>.","sw.try":"ಮಾಡಿ ನೋಡು: ಪೋಷಕ 2 ಅನ್ನು ಬದಲಿಸು (ಉದಾಹರಣೆಗೆ aa bb), 16 ಬಣ್ಣದ ಚೌಕಗಳು ಮತ್ತು ಕೆಳಗಿನ ಚಿನ್ನದ ಅನುಪಾತ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ದ್ವಿಸಂಕರಣ (9 : 3 : 3 : 1)",
  "fsub":"ಬೇರೆ ಬೇರೆ ವರ್ಣತಂತುಗಳ ಮೇಲಿನ ಎರಡು ಜೀನ್‌ಗಳು ಲಿಂಗಾಣುಗಳಲ್ಲಿ ಸ್ವತಂತ್ರವಾಗಿ ವಿಂಗಡಣೆಯಾಗುತ್ತವೆ",
  "idea":"ಪ್ರತಿ ಪೋಷಕವೂ 4 ಬಗೆಯ ಲಿಂಗಾಣುಗಳನ್ನು (AB, Ab, aB, ab) ರೂಪಿಸುತ್ತದೆ. 4 × 4 ಪನೆಟ್ ಚೌಕವು ಸಮಾನ ಸಂಭವನೀಯತೆಯ 16 ಸಂತತಿಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.",
  "p.p1":"ಪೋಷಕ 1","p.p2":"ಪೋಷಕ 2",
  "ex.pea":"🟡 ಬಟಾಣಿ ಬೀಜದ ಆಕಾರ, ಬಣ್ಣ","ex.guinea":"🐹 ಗಿನಿ ಹಂದಿಯ ತುಪ್ಪಳ","ex.tomato":"🍅 ಟೊಮೆಟೊ ಸಸ್ಯಗಳು","ex.maize":"🌽 ಮೆಕ್ಕೆಜೋಳದ ಕಾಳುಗಳು",
  "pea.A":"ದುಂಡು","pea.a":"ಸುಕ್ಕು","pea.B":"ಹಳದಿ","pea.b":"ಹಸಿರು","pea.trait":"ಬೀಜದ ಆಕಾರ, ಬಣ್ಣ",
  "guinea.A":"ಕಪ್ಪು","guinea.a":"ಬಿಳಿ","guinea.B":"ಒರಟು","guinea.b":"ನುಣುಪು","guinea.trait":"ತುಪ್ಪಳದ ಬಣ್ಣ, ಸ್ವರೂಪ",
  "tomato.A":"ಕೆಂಪು ಹಣ್ಣು","tomato.a":"ಹಳದಿ ಹಣ್ಣು","tomato.B":"ಎತ್ತರ","tomato.b":"ಗಿಡ್ಡ","tomato.trait":"ಹಣ್ಣಿನ ಬಣ್ಣ, ಸಸ್ಯದ ಎತ್ತರ",
  "maize.A":"ನೇರಳೆ","maize.a":"ಹಳದಿ","maize.B":"ನಯ","maize.b":"ಸುಕ್ಕು","maize.trait":"ಕಾಳಿನ ಬಣ್ಣ, ಆಕಾರ",
  "v.r":"ಅನುಪಾತ (16 ರಲ್ಲಿ)",
  "t1":"ಪೋಷಕ 1 ({g1}) ಲಿಂಗಾಣುಗಳು {m1}; ಪೋಷಕ 2 ({g2}) ಲಿಂಗಾಣುಗಳು {m2}.",
  "t2":"16 ಚೌಕಗಳಲ್ಲಿ: {n0} {c0}, {n1} {c1}, {n2} {c2}, {n3} {c3}.",
  "t3.9331":"ಎರಡೂ ಪೋಷಕಗಳು Aa Bb, ಆದ್ದರಿಂದ ಮೆಂಡೆಲ್‌ನ 9 : 3 : 3 : 1 ಸಿಗುತ್ತದೆ. ಪ್ರತಿ ಜೀನ್ ತನ್ನಷ್ಟಕ್ಕೆ ವಿಂಗಡಣೆಯಾಗುತ್ತದೆ: ಇದೇ ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆ.",
  "t3.test":"aa bb ಜೊತೆ ಸಂಕರಣ ಪರೀಕ್ಷಾ ಸಂಕರಣ: ಸಂತತಿಯ 4 ಬಗೆಗಳು ಇನ್ನೊಂದು ಪೋಷಕದ 4 ಲಿಂಗಾಣುಗಳನ್ನು ನೇರವಾಗಿ ತೋರಿಸುತ್ತವೆ, 1 : 1 : 1 : 1.",
  "t3.ind":"ಜೀನ್‌ಗಳು ಸ್ವತಂತ್ರವಾಗಿ ವಿಂಗಡಣೆಯಾಗುವುದರಿಂದ ಸಂಭವನೀಯತೆಗಳನ್ನು ಗುಣಿಸಿ: {c} = {pa} × {pb} = {pab}.",
  "t4.pea":"ಮೆಂಡೆಲ್ ದುಂಡು ಹಳದಿ ಮತ್ತು ಸುಕ್ಕು ಹಸಿರು ಬಟಾಣಿಗಳನ್ನು ಸಂಕರಿಸಿ 315 : 108 : 101 : 32 ಎಣಿಸಿದ, ಇದು 9 : 3 : 3 : 1 ಕ್ಕೆ ತುಂಬಾ ಹತ್ತಿರ.",
  "t4.guinea":"ಕಪ್ಪು, ಒರಟು ಪ್ರಾಣಿಯಲ್ಲಿ ಬಿಳಿ ಅಥವಾ ನುಣುಪಿನ ಆಲೀಲ್‌ಗಳು ಅಡಗಿವೆಯೇ ಎಂದು ತಿಳಿಯಲು ಸಾಕಣೆದಾರರು ಪರೀಕ್ಷಾ ಸಂಕರಣ ಮಾಡುತ್ತಾರೆ.",
  "t4.tomato":"ಕೆಂಪು ಹಣ್ಣು, ಎತ್ತರದ ಸಸ್ಯದಂತಹ ಎರಡು ಒಳ್ಳೆಯ ಲಕ್ಷಣಗಳನ್ನು ಒಂದು ಹೊಸ ತಳಿಯಲ್ಲಿ ಸೇರಿಸಲು ತಳಿಗಾರರು ಹೀಗೆ ಮಾಡುತ್ತಾರೆ.",
  "t4.maize":"ಸಂಕರ ಸಸ್ಯಗಳಲ್ಲಿ ಸ್ವಪರಾಗಸ್ಪರ್ಶವಾದರೆ ಒಂದು ತೆನೆಯ ಮೇಲೆ ಸುಮಾರು 9 : 3 : 3 : 1 ಕಾಳುಗಳು ಕಾಣುತ್ತವೆ; ವಿದ್ಯಾರ್ಥಿಗಳು ಎಣಿಸಬಹುದು.",
  "c.g2":"ಪೋಷಕ 2 ಲಿಂಗಾಣುಗಳು →","c.g1":"ಪೋಷಕ 1 ಲಿಂಗಾಣುಗಳು →","c.off":"ಸಂತತಿ (16 ರಲ್ಲಿ)",
  "q1":"ಫಲಕದಲ್ಲಿ: {g1} × {g2} ({trait}). ಸಂತತಿಯ ಎಷ್ಟು ಭಾಗ {c} ಆಗಿರುತ್ತದೆ?",
  "s1a":"ಲಿಂಗಾಣುಗಳು: {a} ಮತ್ತು {b}",
  "s1b":"ಕನಿಷ್ಠ ಒಂದು A ಮತ್ತು ಕನಿಷ್ಠ ಒಂದು B ಇರುವ ಚೌಕಗಳು: 16 ರಲ್ಲಿ {n}",
  "a1":"{n}/16 = {p} % {c}",
  "q2":"ಎರಡು ಬಟಾಣಿ ಸಸ್ಯಗಳು Rr Yy × Rr Yy ಇಂದ {n} ಬೀಜಗಳು ಸಿಗುತ್ತವೆ. ಸುಮಾರು ಎಷ್ಟು ದುಂಡು ಹಳದಿ, ಎಷ್ಟು ಸುಕ್ಕು ಹಸಿರು?",
  "s2a":"9 : 3 : 3 : 1 ಅನುಪಾತದಲ್ಲಿ 16 ಸಮ ಭಾಗಗಳು",
  "s2b":"ಒಂದು ಭಾಗ = {n} ÷ 16 = {u}",
  "a2":"ಸುಮಾರು {a} ದುಂಡು ಹಳದಿ, {b} ಸುಕ್ಕು ಹಸಿರು",
  "q3":"ಕಪ್ಪು, ಒರಟು ಗಿನಿ ಹಂದಿಯನ್ನು (Bb Rr) ಬಿಳಿ, ನುಣುಪಿನ (bb rr) ಹಂದಿಯೊಂದಿಗೆ ಸಂಕರಿಸಲಾಗಿದೆ. ಕೆಲವು ವರ್ಷಗಳಲ್ಲಿ {n} ಮರಿಗಳು ಹುಟ್ಟುತ್ತವೆ. ಪ್ರತಿ ಬಗೆಯ ಎಷ್ಟು ನಿರೀಕ್ಷಿಸಬಹುದು?",
  "s3a":"Bb Rr 4 ಲಿಂಗಾಣುಗಳನ್ನು ನೀಡುತ್ತದೆ: BR, Br, bR, br; bb rr ಕೇವಲ br",
  "s3b":"ಆದ್ದರಿಂದ 4 ಬಗೆಗಳು 1 : 1 : 1 : 1 ರಲ್ಲಿ ಬರುತ್ತವೆ → {n} ÷ 4",
  "a3":"ಪ್ರತಿ ಬಗೆಯೂ ಸುಮಾರು {k}: ಕಪ್ಪು ಒರಟು, ಕಪ್ಪು ನುಣುಪು, ಬಿಳಿ ಒರಟು, ಬಿಳಿ ನುಣುಪು",
  "q4":"ಬಟಾಣಿ ಸಸ್ಯ {g} ಎಷ್ಟು ಬೇರೆ ಬೇರೆ ಬಗೆಯ ಲಿಂಗಾಣುಗಳನ್ನು ರೂಪಿಸುತ್ತದೆ?",
  "s4a":"ಎರಡು ಬೇರೆ ಆಲೀಲ್‌ಗಳಿರುವ (ಭಿನ್ನಯುಗ್ಮಜ) ಜೀನ್‌ಗಳು: {h}",
  "s4b":"ಲಿಂಗಾಣುಗಳ ಬಗೆಗಳು = {pw} = {k}",
  "a4":"{k}: {list}",
  "und.testcross":"{g} ಜೊತೆ ಪರೀಕ್ಷಾ ಸಂಕರಣ","und.pure":"ಶುದ್ಧ ತಳಿಗಳು {g1} × {g2}","und.f2":"ಸಂಕರಗಳು {g} × {g}"
 }
},
kw:{
  en:{law:["dihybrid","di-hybrid","two traits","two genes","two characters","9:3:3:1","9 : 3 : 3 : 1","independent assortment","4x4 punnett","16 boxes"],
    ex:{pea:["round yellow","round and yellow","wrinkled green","seed shape and colour","seed shape and color","pea seeds"],guinea:["guinea pig","guinea-pig","guinea","rough coat","smooth coat","black and rough"],tomato:["tomato","red fruit"],maize:["maize grain","maize kernel","grains","kernel","shrunken"]},
    dh:["dihybrid","two traits","two genes","independent assortment","9:3:3:1"],
    testcross:["test cross","testcross","back cross"],pure:["pure line","pure-breeding","true-breeding","pure breeding","true breeding"],self:["selfed","self-pollinat"]},
  es:{law:["dihíbrido","dihibrido","dos rasgos","dos genes","dos caracteres","distribución independiente","segunda ley de mendel"],
    ex:{pea:["lisos y amarillos","liso y amarillo","rugosos y verdes","semillas de guisante"],guinea:["cobaya","cuy","conejillo de indias","rugos","áspero"],tomato:["tomate","fruto rojo","enana"],maize:["granos de maíz","grano","arrugad"]},
    dh:["dihíbrido","dihibrido","dos rasgos","distribución independiente","segunda ley de mendel"],
    testcross:["cruza de prueba","cruce de prueba","retrocruza"],pure:["línea pura","líneas puras","raza pura"],self:["autopolinizad","autofecund"]},
  hi:{law:["द्विसंकर","द्वि-संकर","दो लक्षण","स्वतंत्र अपव्यूहन","स्वतंत्र विन्यास"],
    ex:{pea:["गोल पीले","झुर्रीदार हरे","मटर के बीज"],guinea:["गिनी पिग","खुरदरा फर","काले फर"],tomato:["टमाटर","लाल फल"],maize:["मक्का के दाने","दाने"]},
    dh:["द्विसंकर","द्वि-संकर","स्वतंत्र अपव्यूहन"],
    testcross:["परीक्षार्थ संकरण","परीक्षण संकरण"],pure:["शुद्ध वंश","शुद्ध नस्ल"],self:["स्वपरागण"]},
  te:{law:["ద్విసంకర","రెండు లక్షణాల","స్వతంత్ర వ్యూహన"],
    ex:{pea:["గుండ్రని పసుపు","ముడతల ఆకుపచ్చ","బఠానీ విత్తనాల"],guinea:["గినియా పంది","గినియా","బొచ్చు"],tomato:["టమాటా","టమోటా","ఎరుపు పండు"],maize:["మొక్కజొన్న గింజ","గింజలు"]},
    dh:["ద్విసంకర","స్వతంత్ర వ్యూహన"],
    testcross:["పరీక్షా సంకరణ","పరీక్ష సంకరణ"],pure:["శుద్ధ వంశ"],self:["ఆత్మపరాగ"]},
  ta:{law:["இருபண்புக் கலப்பு","இரு பண்புக் கலப்பு","இருபண்பு","சார்பின்றி ஒதுங்கு"],
    ex:{pea:["உருண்டை மஞ்சள்","சுருங்கிய பச்சை","பட்டாணி விதை"],guinea:["கினிப் பன்றி","கினி பன்றி","உரோம"],tomato:["தக்காளி","சிவப்புப் பழ"],maize:["மக்காச்சோள மணி","மணிகள்"]},
    dh:["இருபண்பு","இரு பண்புக் கலப்பு","சார்பின்றி ஒதுங்கு"],
    testcross:["சோதனைக் கலப்பு","சோதனை கலப்பு"],pure:["தூய வழி","தூய இன"],self:["தன்மகரந்த"]},
  kn:{law:["ದ್ವಿಸಂಕರ","ಎರಡು ಲಕ್ಷಣ","ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆ"],
    ex:{pea:["ದುಂಡು ಹಳದಿ","ಸುಕ್ಕು ಹಸಿರು","ಬಟಾಣಿ ಬೀಜ"],guinea:["ಗಿನಿ ಹಂದಿ","ತುಪ್ಪಳ"],tomato:["ಟೊಮೆಟೊ","ಟೊಮ್ಯಾಟೊ","ಕೆಂಪು ಹಣ್ಣು"],maize:["ಮೆಕ್ಕೆಜೋಳದ ಕಾಳು","ಕಾಳುಗಳು"]},
    dh:["ದ್ವಿಸಂಕರ","ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆ"],
    testcross:["ಪರೀಕ್ಷಾ ಸಂಕರಣ"],pure:["ಶುದ್ಧ ತಳಿ"],self:["ಸ್ವಪರಾಗ"]}
}
});
})(window.TB);
