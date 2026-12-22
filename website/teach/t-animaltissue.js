// Animal Tissues & Body Organisation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages (NCERT class 11). How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='animaltissue', tx=TB.tr(ID);
// four basic tissues; each example shows one of them: [type, its kinds]
const EXS={skin:[0,['e0','e1','e2','e3']],bone:[1,['c0','c1','c2','c3']],muscle:[2,['m0','m1','m2']],neuron:[3,['n0','n1']]};
const TYP=[['c.t.muscle',40],['c.t.bone',15],['c.t.skin',15],['c.t.blood',7],['c.t.brain',2]], HI={skin:2,bone:1,muscle:0,neuron:4};
// q3: a body part → [tissue type, kind key]
const ST=[[1,'sa.0'],[1,'sb.c1'],[0,'sb.e0'],[0,'sb.e1'],[0,'sb.e2'],[0,'sb.e3'],[2,'sb.m2'],[2,'sb.m1']];
const N=(v,d,a,b)=>{ v=+v; return isFinite(v)?clamp(v,a,b):d; };
const h=i=>{ const s=Math.sin(i*12.9898)*43758.5453; return s-Math.floor(s); };
const exId=ex=>EXS[ex&&ex.id]?ex.id:'skin';
// one kind of tissue drawn schematically inside a box
function kind(c,k,x,y,w,hh,t,fin){
  c.save(); rr(c,x,y,w,hh,10); c.clip(); c.fillStyle='#fff3e0'; c.fillRect(x,y,w,hh);
  const tt=fin?0:t, nuc=(a,b,r)=>{ c.fillStyle='#6a1b9a'; c.beginPath(); c.arc(a,b,r,0,7); c.fill(); };
  const base=y+hh-30;
  if(k[0]==='e'){ c.fillStyle='#bcaaa4'; c.fillRect(x,base,w,5);
    if(k==='e0'){ for(let r=0;r<3;r++) for(let i=-1;i<w/58+1;i++){ const cx=x+i*58+(r%2)*29, cy=base-14-r*16; c.fillStyle='#f8bbd0'; c.strokeStyle='#ad1457'; c.lineWidth=1.5;
        c.beginPath(); c.ellipse(cx,cy,28,7,0,0,7); c.fill(); c.stroke(); c.fillStyle='#6a1b9a'; c.beginPath(); c.ellipse(cx,cy,7,3,0,0,7); c.fill(); } }
    else { const tall=k==='e1'?34:76, cw=k==='e1'?34:24;
      for(let i=0;i*cw<w;i++){ const cx=x+i*cw; c.fillStyle='#f8bbd0'; c.strokeStyle='#ad1457'; c.lineWidth=1.5; c.fillRect(cx+1,base-tall,cw-2,tall); c.strokeRect(cx+1,base-tall,cw-2,tall);
        nuc(cx+cw/2,k==='e1'?base-tall/2:base-14,k==='e1'?6:5);
        if(k==='e3'){ c.strokeStyle='#00897b'; c.lineWidth=1.5; for(let j=0;j<4;j++){ const sx=cx+4+j*5; c.beginPath(); c.moveTo(sx,base-tall); c.lineTo(sx+5*Math.sin(tt*6+i*0.6),base-tall-14); c.stroke(); } } } } }
  else if(k==='c0'){ for(let i=0;i<14;i++){ c.strokeStyle=i%3?'#ef9a9a':'#90caf9'; c.lineWidth=i%3?2:1.2; c.beginPath(); c.moveTo(x+h(i)*w,y+h(i+20)*hh); c.quadraticCurveTo(x+h(i+40)*w,y+h(i+60)*hh,x+h(i+80)*w,y+h(i+90)*hh); c.stroke(); }
    for(let i=0;i<7;i++){ const a=x+20+h(i+5)*(w-40), b=y+16+h(i+9)*(hh-60); c.fillStyle='#ce93d8'; c.beginPath(); c.ellipse(a,b,12,5,h(i)*3,0,7); c.fill(); nuc(a,b,3); } }
  else if(k==='c1'){ c.fillStyle='#e1f5fe'; c.fillRect(x,y,w,hh); for(let i=0;i<10;i++){ const a=x+22+h(i+3)*(w-44), b=y+18+h(i+7)*(hh-66);
      c.fillStyle='#b3e5fc'; c.beginPath(); c.ellipse(a,b,16,10,0,0,7); c.fill(); c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(a-5,b,4.5,0,7); c.arc(a+5,b,4.5,0,7); c.fill(); } }
  else if(k==='c2'){ const cx=x+w/2, cy=y+(hh-26)/2; c.fillStyle='#efebe9'; c.fillRect(x,y,w,hh);
    for(let r=1;r<=5;r++){ c.strokeStyle='#a1887f'; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,r*13,0,7); c.stroke(); for(let j=0;j<r*3;j++){ const a=j/(r*3)*6.283+r; c.fillStyle='#5d4037'; c.beginPath(); c.ellipse(cx+Math.cos(a)*r*13,cy+Math.sin(a)*r*13,3,1.6,a,0,7); c.fill(); } }
    c.fillStyle='#e57373'; c.beginPath(); c.arc(cx,cy,6,0,7); c.fill(); }
  else if(k==='c3'){ c.fillStyle='#fff8e1'; c.fillRect(x,y,w,hh); for(let i=0;i<16;i++){ const a=x+((h(i)*w+tt*40)%w), b=y+10+h(i+30)*(hh-50);
      c.fillStyle='#e53935'; c.beginPath(); c.ellipse(a,b,9,9,0,0,7); c.fill(); c.fillStyle='#ef9a9a'; c.beginPath(); c.arc(a,b,3.5,0,7); c.fill(); }
    for(let i=0;i<2;i++){ const a=x+((h(i+50)*w+tt*25)%w), b=y+20+h(i+51)*(hh-70); c.fillStyle='#e1bee7'; c.beginPath(); c.arc(a,b,12,0,7); c.fill(); nuc(a,b,6); } }
  else if(k==='m0'){ const sq=fin?1:1-0.12*(0.5+0.5*Math.sin(tt*3)); for(let r=0;r<3;r++){ const yy=y+10+r*((hh-40)/3), fh=(hh-40)/3-6; c.fillStyle='#ef9a9a'; c.fillRect(x,yy,w,fh);
      c.strokeStyle='#c62828'; c.lineWidth=1.5; for(let s=0;s<w/(9*sq);s++){ c.beginPath(); c.moveTo(x+s*9*sq,yy); c.lineTo(x+s*9*sq,yy+fh); c.stroke(); }
      for(let j=0;j<4;j++){ c.fillStyle='#6a1b9a'; c.beginPath(); c.ellipse(x+30+j*w/4,yy+4,8,3,0,0,7); c.fill(); } } }
  else if(k==='m1'){ const sq=fin?1:1-0.1*(0.5+0.5*Math.sin(tt*2)); for(let i=0;i<9;i++){ const a=x+30+(i%3)*w/3+(Math.floor(i/3)%2)*24, b=y+22+Math.floor(i/3)*((hh-60)/3);
      c.fillStyle='#f48fb1'; c.beginPath(); c.ellipse(a+30,b+8,50*sq,9,0.08,0,7); c.fill(); nuc(a+30,b+8,3.5); } }
  else if(k==='m2'){ const sq=fin?1:1+0.06*Math.max(0,Math.sin(tt*7)); c.save(); c.translate(x+w/2,y+(hh-26)/2); c.scale(sq,1/sq);
    for(let r=-1;r<=1;r++){ c.fillStyle='#e57373'; c.fillRect(-w/2,r*36-12,w,24); c.strokeStyle='#b71c1c'; c.lineWidth=1;
      for(let s=-w/2;s<w/2;s+=7){ c.beginPath(); c.moveTo(s,r*36-12); c.lineTo(s,r*36+12); c.stroke(); }
      c.lineWidth=4; c.strokeStyle='#4a148c'; for(let s=-w/2+40+r*20;s<w/2;s+=90){ c.beginPath(); c.moveTo(s,r*36-12); c.lineTo(s,r*36+12); c.stroke(); } nuc(-20+r*30,r*36,4); }
    c.fillStyle='#e57373'; c.save(); c.rotate(0.55); c.fillRect(-30,-12,70,24); c.restore(); c.restore(); }
  else if(k==='n0'){ const cx=x+60, cy=y+(hh-26)/2; c.strokeStyle='#7e57c2'; c.lineWidth=3;
    for(let i=0;i<6;i++){ const a=1.6+i*0.55; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*44,cy+Math.sin(a)*40); c.lineTo(cx+Math.cos(a+0.3)*58,cy+Math.sin(a+0.3)*52); c.stroke(); }
    c.beginPath(); c.moveTo(cx,cy); c.lineTo(x+w-30,cy); c.stroke(); c.fillStyle='#fff59d'; for(let s=cx+40;s<x+w-50;s+=46){ rr(c,s,cy-8,36,16,8); c.fill(); }
    c.fillStyle='#b39ddb'; c.beginPath(); c.arc(cx,cy,22,0,7); c.fill(); nuc(cx,cy,8);
    const f=fin?1:(tt*0.6)%1; c.fillStyle=THEME.force; c.beginPath(); c.arc(cx+(x+w-30-cx)*f,cy,7,0,7); c.fill(); }
  else { for(let i=0;i<6;i++){ const a=x+40+h(i+2)*(w-80), b=y+20+h(i+4)*(hh-70); c.strokeStyle='#26a69a'; c.lineWidth=2;
      for(let j=0;j<6;j++){ const an=j*1.05+i+(fin?0:Math.sin(tt+i)*0.1); c.beginPath(); c.moveTo(a,b); c.lineTo(a+Math.cos(an)*20,b+Math.sin(an)*20); c.stroke(); }
      c.fillStyle='#80cbc4'; c.beginPath(); c.arc(a,b,8,0,7); c.fill(); }
    c.strokeStyle='#7e57c2'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y+(hh-26)/2+30); c.lineTo(x+w,y+(hh-26)/2-20); c.stroke(); }
  c.restore();
  c.fillStyle='rgba(20,20,40,0.78)'; rr(c,x,y+hh-24,w,24,0); c.fill(); c.fillStyle='#fff'; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('sb.'+k),x+w/2,y+hh-12,w-10);
}
TB.topic({
id:ID, subj:'bio', ord:71, short:'x = m × s',
hint:['mass'],
// tissue words beat skin/bone/muscle/neuron words of other topics (stemcell, muscles, nerves, blood)
route:[{kw:'at',s:16}],
formula:'x = m × s ÷ 100',
params:{ m:{l:'p.m',u:'kg',min:20,max:100,step:1,kind:'mass'}, s:{l:'p.s',u:'%',min:1,max:60,step:1} },
examples:[
  {id:'skin',set:{m:50,s:15}},
  {id:'bone',set:{m:60,s:15}},
  {id:'muscle',set:{m:70,s:40}},
  {id:'neuron',set:{m:45,s:2}}
],
calc(p){ const m=N(p.m,50,0,1000), s=N(p.s,15,0,100); return {m,s,x:m*s/100}; },
vals(p,r,ex){ const id=exId(ex), ty=EXS[id][0];
  return [[tx('v.ty'),tx('ty.'+ty)],[tx('v.pt'),tx('pt.'+id)],[tx('p.m'),fmt(r.m)+' kg'],[tx('p.s'),fmt(r.s)+' %'],[tx('v.x'),fmt(r.x,1)+' kg'],[tx('v.kinds'),EXS[id][1].map(k=>tx('sb.'+k)).join(', ')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=exId(ex), ty=EXS[id][0], out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and names are filled in with {placeholders}.
  const v={m:fmt(r.m),s:fmt(r.s),x:fmt(r.x,1),ty:tx('ty.'+ty),kinds:EXS[id][1].map(k=>tx('sb.'+k)).join(', '),pt:tx('pt.'+id).replace(/^the/,'The')};
  out.push(S('s.'+id)+' '+S('mass',v));
  out.push(S('idea'));
  out.push(S('shows',v)+' '+S('ty'+ty)+' '+S('kinds',v));
  out.push(S('share',v)+' '+S('f.'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2')]); },
_talkG1(p,r,ex){ const id=exId(ex), ty=EXS[id][0];
  return [tx('t1',{pt:tx('pt.'+id),ty:tx('ty.'+ty),m:fmt(r.m),s:fmt(r.s),x:fmt(r.x,1)}),tx('fn.'+ty),tx('t3.'+id),tx('t4'),tx('dt1'),tx('dt2')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=exId(ex), ty=EXS[id][0], ks=EXS[id][1];
  const BG={skin:['#fff3e0','#ffcc80'],bone:['#c8e6c9','#66bb6a'],muscle:['#cfd8dc','#78909c'],neuron:['#e3f2fd','#90caf9']}[id];
  sky(c,W,H,BG[0],BG[1]);
  label(c,tx('c.set.'+id),290,26,'#1e2240',15);
  // ---- left: the kinds of this tissue under the microscope
  c.fillStyle=THEME.panel; rr(c,12,48,556,484,14); c.fill();
  label(c,tx('ty.'+ty)+' · '+tx('c.micro'),290,70,THEME.gold,14);
  const n=ks.length, cols=n===4?2:1, rows=Math.ceil(n/cols), bw=(532-(cols-1)*12)/cols, bh=(430-(rows-1)*12)/rows;
  ks.forEach((k,i)=>kind(c,k,24+(i%cols)*(bw+12),92+Math.floor(i/cols)*(bh+12),bw,bh,t,fin));
  // ---- right: share of body mass
  c.fillStyle=THEME.panel; rr(c,580,48,368,484,14); c.fill();
  label(c,tx('c.share'),764,70,THEME.ink,13);
  const bx=604, by=100, bH=300, f=fin?1:clamp((t%6)/2.5,0,1), sh=bH*clamp(r.s/100,0,1);
  c.fillStyle='rgba(144,164,174,0.45)'; rr(c,bx,by,70,bH,10); c.fill();
  c.fillStyle=THEME.gold; rr(c,bx,by+bH-sh*f,70,Math.max(2,sh*f),Math.min(8,sh*f/2)); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; rr(c,bx,by,70,bH,10); c.stroke();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(r.m)+' kg',bx+35,by-14);
  label(c,fmt(r.x,1)+' kg',bx+35,by+bH+20,THEME.gold,14);
  c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left'; c.fillText(tx('c.typ'),700,112,236);
  const mx=Math.min(936,700+230*clamp(r.s,0,60)/45); c.strokeStyle=THEME.force; c.lineWidth=3; c.globalAlpha=0.6; c.beginPath(); c.moveTo(mx,134); c.lineTo(mx,392); c.stroke(); c.globalAlpha=1;
  TYP.forEach(([k,v],i)=>{ const y=144+i*50, on=HI[id]===i; c.fillStyle=on?THEME.gold:THEME.ink; c.font=(on?'800':'600')+' 12px '+CF; c.textAlign='left'; c.fillText(tx(k)+' ≈ '+v+' %',700,y,236);
    c.fillStyle=on?THEME.gold:THEME.muted; rr(c,700,y+10,Math.max(4,230*v/45),10,4); c.fill(); });
  const mk=clamp(r.s,0,60);
  label(c,tx('c.now',{s:fmt(r.s)}),Math.min(700+230*mk/45,900),404,THEME.force,12);
  readout(c,[tx('c.calc',{m:fmt(r.m),s:fmt(r.s),x:fmt(r.x,1)})],600,448);
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='left'; c.fillText(tx('c.note'),598,512,340);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const P=[]; {const K=pick(['skin','blood','bone','bic','heart','stom','neu']); P.push({q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)});} P.push({q:tx('g2q'),steps:[tx('g2s1'),tx('g2s2')],ans:tx('g2a')}); return P; })()); },
_probG1(p,r,ex){ const id=exId(ex), ty=EXS[id][0];
  const cur={from:true,q:tx('q1',{m:fmt(r.m),s:fmt(r.s),pt:tx('pt.'+id),ty:tx('ty.'+ty)}),steps:['m × s = '+fmt(r.m)+' kg × '+fmt(r.s/100,2),'= '+fmt(r.x,2)+' kg'],ans:fmt(r.x,1)+' kg'};
  const m2=pick([40,50,60,70,80]), b2=m2*0.07, v2=b2/1.06;
  const q2={q:tx('q2',{m:m2}),steps:[m2+' kg × 0.07 = '+fmt(b2,1)+' kg',tx('s2b',{b:fmt(b2,1),v:fmt(v2,1)})],ans:tx('a2',{b:fmt(b2,1),v:fmt(v2,1)})};
  const k3=pick([0,1,2,3,4,5,6,7]), s3=ST[k3];
  const q3={q:tx('q3',{st:tx('st.'+k3)}),steps:[tx('s3a',{ty:tx('ty.'+s3[0])}),tx('s3b',{k:tx(s3[1])})],ans:tx('ty.'+s3[0])+' · '+tx(s3[1])};
  const v4=pick([50,60,80,100]), L4=pick([0.8,1,1.2]), t4=L4/v4*1000;
  const q4={q:tx('q4',{v:v4,L:fmt(L4)}),steps:['t = L ÷ v = '+fmt(L4)+' ÷ '+v4,'= '+fmt(L4/v4,4)+' s = '+fmt(t4,1)+' ms'],ans:fmt(t4,1)+' ms'};
  const QZ=(n,c)=>{ const i=pick(Array.from({length:c},(_,j)=>j)); return {q:tx('qz'+n,{x:tx('qz'+n+'.k'+i)}),steps:[tx('sz'+n),tx('qz'+n+'.a'+i)],ans:tx('qz'+n+'.a'+i)}; };
  return [cur,q2,q3,q4,QZ(1,5),QZ(2,4)];
},
// "60 kg" → body mass; "15 %" → share
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  x.byKind('mass').forEach(n=>{ setP('m',n.v*n.f); });
  nums.forEach(n=>{ if(n.kind) return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(/^(%|percent|per cent|por ciento|प्रतिशत|శాతం|சதவீ|ಶೇಕಡ)/.test(a)){ setP('s',n.v); n.kind='used'; } }); },
tests:[
  ["en","skin epithelium: a cut finger in the kitchen heals; skin is 15 % of a 50 kg body","skin",{"m":50,"s":15}],
  ["en","bone and cartilage on the sports ground: connective tissue, 15 % of a 60 kg body","bone",{"m":60,"s":15}],
  ["en","muscle tissue in the gym: skeletal, smooth and cardiac muscle, 40 % of a 70 kg body","muscle",{"m":70,"s":40}],
  ["en","neural tissue: neurons and neuroglia in the brain, 2 % of a 45 kg student","neuron",{"m":45,"s":2}],
  ["es","tejido epitelial de la piel, 15 % de un cuerpo de 50 kg","skin",{"m":50,"s":15}],
  ["es","tejido conectivo: hueso y cartílago, 15 % de 60 kg","bone",{"m":60,"s":15}],
  ["hi","पेशी ऊतक: 70 किलो शरीर का 40 %","muscle",{"m":70,"s":40}],
  ["te","నాడీ కణజాలం: మెదడులో నాడీకణాలు, 45 కిలోల శరీరంలో 2 %","neuron",{"m":45,"s":2}],
  ["ta","இணைப்புத் திசு: எலும்பு, குருத்தெலும்பு, 60 கிலோ உடலில் 15 %","bone",{"m":60,"s":15}],
  ["kn","ಚರ್ಮದ ಅನುಲೇಪಕ ಅಂಗಾಂಶ, 50 ಕಿಲೋ ದೇಹದ 15 %","skin",{"m":50,"s":15}]
],
i18n:{
 en:{
  "sw.s.skin":"In the kitchen, you get a small cut on your finger, and in a few days it heals.","sw.s.bone":"On the sports ground, you bend your knee to kick a ball.","sw.s.muscle":"At the gym, you lift a weight.","sw.s.neuron":"At school, you read a book.","sw.mass":"The body here has a mass of {m} kg (kilograms).","sw.idea":"A <b>tissue</b> is a group of similar cells doing one job. Animals have four kinds: one that <b>covers</b> (epithelial), one that <b>links and supports</b> (connective), one that <b>moves</b> (muscular) and one that <b>carries messages</b> (neural).","sw.shows":"This example shows <b>{ty}</b>.","sw.ty0":"It covers and lines the body.","sw.ty1":"It links and supports the body.","sw.ty2":"It shortens (contracts) to move the body.","sw.ty3":"It carries messages around the body.","sw.kinds":"Kinds you can see: {kinds}.","sw.share":"{pt} is about {s} % of the body mass: {m} × {s} ÷ 100 = <b>{x} kg</b>.","sw.f.skin":"Skin keeps renewing from below, so a cut heals. Keep it clean and covered; for a deep cut, see a doctor.","sw.f.bone":"Smooth cartilage covers the joint, and ligaments tie bone to bone.","sw.f.muscle":"Exercise makes muscle fibres thicker. The heart and gut muscles work without you choosing.","sw.f.neuron":"The brain is only about 2 % of your mass but uses about 20 % of your energy at rest.","sw.try":"Try it: move the \"share of body mass\" slider and watch the gold bar and its kg label change. (Real shares vary from person to person.)",
  "g1t1":"Class 9 view, four animal tissues: epithelial covers and lines (skin, inside of the mouth); connective joins and supports (bone, cartilage, tendons, ligaments, and blood, a fluid connective tissue); muscular moves (striated in limbs, smooth in the gut, cardiac in the heart); nervous carries messages (neurons).","g1t2":"Levels of organisation: cell → tissue → organ → organ system → organism. For example, muscle cells form cardiac muscle tissue, which with other tissues makes the heart, part of the circulatory system of a human.","g1q":"Which animal tissue? {x}","g1i.skin":"the outer layer of the skin","g1i.blood":"blood","g1i.bone":"bone","g1i.bic":"the biceps muscle that bends the arm","g1i.heart":"the wall of the heart","g1i.stom":"the wall of the stomach that churns food","g1i.neu":"a long cell carrying a message to the brain","g1s1":"Ask: does it cover, join, move or carry messages?","g1s2":"For muscle, ask: is it under our control, and where is it?","g1a.skin":"epithelial tissue","g1a.blood":"connective tissue (fluid)","g1a.bone":"connective tissue","g1a.bic":"striated (voluntary) muscle","g1a.heart":"cardiac muscle","g1a.stom":"smooth (involuntary) muscle","g1a.neu":"nervous tissue (neuron)","g2q":"Put in order from smallest to biggest: organ system, cell, organism, tissue, organ.","g2s1":"Start with the smallest living unit, the cell","g2s2":"Similar cells make a tissue; tissues make an organ; organs work together in a system","g2a":"cell → tissue → organ → organ system → organism",
  "dt1":"Epithelial tissue types: simple (one layer) — squamous (air sacs, blood vessel walls), cuboidal (kidney tubules, gland ducts), columnar (stomach and intestine lining, often with microvilli), ciliated (windpipe, oviduct); compound (many layers) — skin, mouth, protects against wear. Glands are epithelial: exocrine (with ducts) and endocrine (ductless). Cells are joined by tight, adhering and gap junctions.","dt2":"Neural tissue has neurons, which carry impulses, and neuroglia, which support, nourish and protect the neurons. Neuroglia make up more than half of the volume of neural tissue in our body.","qz1":"Which epithelium lines {x}?","sz1":"Think of the job: thin for diffusion, cube-shaped for secretion and absorption, tall for absorption, cilia for moving mucus, many layers for protection.","qz1.k0":"the air sacs of the lungs","qz1.a0":"simple squamous epithelium","qz1.k1":"the kidney tubules","qz1.a1":"simple cuboidal epithelium","qz1.k2":"the small intestine","qz1.a2":"simple columnar epithelium with microvilli","qz1.k3":"the windpipe","qz1.a3":"ciliated columnar epithelium","qz1.k4":"the outside of the skin","qz1.a4":"compound (stratified squamous) epithelium","qz2":"Neuron or neuroglia? {x}","sz2":"Neurons carry messages; neuroglia look after the neurons.","qz2.k0":"carries nerve impulses","qz2.a0":"neuron","qz2.k1":"supports and protects nerve cells","qz2.a1":"neuroglia","qz2.k2":"makes up more than half of the volume of neural tissue","qz2.a2":"neuroglia","qz2.k3":"has dendrites and an axon","qz2.a3":"neuron",
  "name":"Animal Tissues & Body Organisation",
  "fsub":"x = tissue mass, m = body mass, s = share (%). four basic tissues (epithelial, connective, muscular, neural) build every organ; share = part of the body mass",
  "idea":"A tissue is a group of similar cells with a common function. Animals have four basic tissues: epithelial tissue covers and lines, connective tissue links and supports (bone, cartilage, blood), muscular tissue contracts, and neural tissue carries messages. Organs are made of several tissues working together, and organs form organ systems, as seen in the earthworm, cockroach and frog.",
  "p.m":"body mass","p.s":"share of body mass",
  "ex.skin":"🩹 Skin: a cut that heals","ex.bone":"🦴 Bone and cartilage at the knee","ex.muscle":"💪 Muscle types at the gym","ex.neuron":"🧠 Neurons while reading",
  "ty.0":"epithelial tissue","ty.1":"connective tissue","ty.2":"muscular tissue","ty.3":"neural tissue",
  "sb.e0":"squamous","sb.e1":"cuboidal","sb.e2":"columnar","sb.e3":"ciliated","sb.c0":"loose (areolar)","sb.c1":"cartilage","sb.c2":"bone","sb.c3":"blood",
  "sb.m0":"skeletal (striated)","sb.m1":"smooth","sb.m2":"cardiac","sb.n0":"neuron","sb.n1":"neuroglia","sa.0":"dense regular",
  "pt.skin":"the skin","pt.bone":"the skeleton (bone and cartilage)","pt.muscle":"the skeletal muscles","pt.neuron":"the brain",
  "v.ty":"tissue type","v.pt":"body part","v.x":"tissue mass","v.kinds":"kinds",
  "t1":"{pt} ({ty}) is about {s} % of the body mass: {m} kg × {s} % = {x} kg.",
  "fn.0":"Epithelium covers and lines: flat squamous cells line blood vessels and air sacs, cuboidal cells line kidney tubules, columnar cells line the stomach and intestine, and ciliated cells sweep mucus in the windpipe. The cells sit close together on a basement membrane.",
  "fn.1":"Connective tissue links and supports: loose (areolar) tissue under the skin, dense tendons and ligaments, cartilage in the ear and joints, bone with its hard calcium matrix, and blood, a fluid connective tissue. Its cells are spread out in a matrix they secrete.",
  "fn.2":"Muscle fibres contract: skeletal (striated) muscles move bones when we choose to, smooth muscle in the gut wall works on its own, and cardiac muscle in the heart is striated, branched and works all our life.",
  "fn.3":"Neural tissue carries messages: neurons are excitable cells that send impulses, and neuroglia, which make up more than half the volume of neural tissue, support and protect them.",
  "t3.skin":"A small cut heals because the outer skin (stratified squamous epithelium) keeps renewing from below. Keep a cut clean and covered; for a deep cut, see a doctor.",
  "t3.bone":"On the sports ground the knee depends on connective tissue: bone gives strength, smooth cartilage covers the joint surfaces, and ligaments tie bone to bone. Cartilage has no blood vessels, so it heals slowly.",
  "t3.muscle":"At the gym, skeletal muscle fibres shorten and pull on bones; regular exercise makes the fibres thicker. The heart (cardiac muscle) and gut (smooth muscle) keep working without our control.",
  "t3.neuron":"While you read, neurons in the brain pass impulses. The brain is only about 2 % of body mass but uses about 20 % of the body's energy at rest.",
  "t4":"Ask: why can the skin repair a cut in days while most neurons are never replaced? Which tissue type would you find in the wall of the stomach?",
  "c.set.skin":"Kitchen: a small cut heals","c.set.bone":"Sports ground: the knee","c.set.muscle":"Gym: muscles at work","c.set.neuron":"School: reading a book",
  "c.micro":"under the microscope","c.share":"share of body mass","c.typ":"typical share (adult)","c.t.muscle":"skeletal muscles","c.t.bone":"skeleton","c.t.skin":"skin","c.t.blood":"blood","c.t.brain":"brain",
  "c.now":"now {s} %","c.calc":"{m} kg × {s} % = {x} kg","c.note":"approximate values; they vary from person to person",
  "q1":"On the board: a {m} kg person. About {s} % of the body mass is {pt} ({ty}). What is its mass?",
  "q2":"Blood, a fluid connective tissue, is about 7 % of body mass. For a {m} kg person, find the mass of blood and its volume (density ≈ 1.06 kg/L).",
  "s2b":"volume = {b} ÷ 1.06 ≈ {v} L","a2":"{b} kg ≈ {v} L",
  "q3":"Which tissue lines or forms this part: {st}?",
  "s3a":"Which of the four basic tissues? {ty}","s3b":"Which kind? {k}",
  "st.0":"a tendon joining muscle to bone","st.1":"the outer ear (pinna)","st.2":"the lining of blood vessels and air sacs","st.3":"the lining of kidney tubules","st.4":"the inner lining of the stomach and intestine","st.5":"the inner lining of the windpipe","st.6":"the wall of the heart","st.7":"the wall of the intestine (it pushes food along)",
  "q4":"A nerve impulse travels {L} m along neurons from the toe to the spinal cord at {v} m/s. How long does it take, in milliseconds?"
 },
 es:{
  "sw.s.skin":"En la cocina te haces un pequeño corte en el dedo, y en unos días se cura.","sw.s.bone":"En el campo de deporte doblas la rodilla para dar una patada al balón.","sw.s.muscle":"En el gimnasio levantas una pesa.","sw.s.neuron":"En el colegio lees un libro.","sw.mass":"Aquí el cuerpo tiene una masa de {m} kg (kilogramos).","sw.idea":"Un <b>tejido</b> es un grupo de células parecidas que hacen un mismo trabajo. Los animales tienen cuatro tipos: uno que <b>cubre</b> (epitelial), uno que <b>une y sostiene</b> (conectivo), uno que <b>mueve</b> (muscular) y uno que <b>lleva mensajes</b> (nervioso).","sw.shows":"Este ejemplo muestra <b>{ty}</b>.","sw.ty0":"Cubre y reviste el cuerpo.","sw.ty1":"Une y sostiene el cuerpo.","sw.ty2":"Se acorta (se contrae) para mover el cuerpo.","sw.ty3":"Lleva mensajes por todo el cuerpo.","sw.kinds":"Tipos que puedes ver: {kinds}.","sw.share":"Parte del cuerpo: {pt}. Es cerca del {s} % de la masa corporal: {m} × {s} ÷ 100 = <b>{x} kg</b>.","sw.f.skin":"La piel se renueva sin parar desde abajo, por eso un corte se cura. Mantenlo limpio y tapado; si el corte es profundo, consulta a un médico.","sw.f.bone":"Un cartílago liso cubre la articulación, y los ligamentos unen un hueso con otro.","sw.f.muscle":"El ejercicio hace más gruesas las fibras musculares. Los músculos del corazón y del intestino trabajan sin que tú lo decidas.","sw.f.neuron":"El encéfalo es solo un 2 % de tu masa, pero en reposo usa un 20 % de tu energía.","sw.try":"Pruébalo: mueve el control \"proporción de la masa corporal\" y mira cómo cambian la barra dorada y su etiqueta en kg. (Las proporciones reales cambian de una persona a otra.)",
  "g1t1":"Visión de 9.º, cuatro tejidos animales: el epitelial cubre y tapiza (piel, interior de la boca); el conectivo une y sostiene (hueso, cartílago, tendones, ligamentos y la sangre, un tejido conectivo líquido); el muscular mueve (estriado en las extremidades, liso en el intestino, cardiaco en el corazón); el nervioso lleva mensajes (neuronas).","g1t2":"Niveles de organización: célula → tejido → órgano → sistema de órganos → organismo. Por ejemplo, las células musculares forman tejido muscular cardiaco, que con otros tejidos forma el corazón, parte del sistema circulatorio de una persona.","g1q":"¿Qué tejido animal? {x}","g1i.skin":"la capa externa de la piel","g1i.blood":"la sangre","g1i.bone":"el hueso","g1i.bic":"el bíceps que dobla el brazo","g1i.heart":"la pared del corazón","g1i.stom":"la pared del estómago que mezcla el alimento","g1i.neu":"una célula larga que lleva un mensaje al cerebro","g1s1":"Pregunta: ¿cubre, une, mueve o lleva mensajes?","g1s2":"Si es músculo: ¿lo controlamos y dónde está?","g1a.skin":"tejido epitelial","g1a.blood":"tejido conectivo (líquido)","g1a.bone":"tejido conectivo","g1a.bic":"músculo estriado (voluntario)","g1a.heart":"músculo cardiaco","g1a.stom":"músculo liso (involuntario)","g1a.neu":"tejido nervioso (neurona)","g2q":"Ordena del más pequeño al más grande: sistema de órganos, célula, organismo, tejido, órgano.","g2s1":"Empieza por la unidad viva más pequeña, la célula","g2s2":"Células parecidas forman un tejido; los tejidos, un órgano; los órganos trabajan juntos en un sistema","g2a":"célula → tejido → órgano → sistema de órganos → organismo",
  "dt1":"Tipos de epitelio: simple (una capa) — plano (alvéolos, paredes de los vasos), cúbico (túbulos renales, conductos de glándulas), cilíndrico (revestimiento del estómago y el intestino, a menudo con microvellosidades), ciliado (tráquea, oviducto); compuesto (varias capas) — piel, boca, protege del desgaste. Las glándulas son epiteliales: exocrinas (con conductos) y endocrinas (sin conductos). Las células se unen por uniones estrechas, adherentes y comunicantes.","dt2":"El tejido nervioso tiene neuronas, que llevan impulsos, y neuroglía, que sostiene, alimenta y protege a las neuronas. La neuroglía forma más de la mitad del volumen del tejido nervioso del cuerpo.","qz1":"¿Qué epitelio reviste {x}?","sz1":"Piensa en la función: fino para difusión, cúbico para secretar y absorber, alto para absorber, cilios para mover moco, varias capas para proteger.","qz1.k0":"los alvéolos de los pulmones","qz1.a0":"epitelio plano simple","qz1.k1":"los túbulos del riñón","qz1.a1":"epitelio cúbico simple","qz1.k2":"el intestino delgado","qz1.a2":"epitelio cilíndrico simple con microvellosidades","qz1.k3":"la tráquea","qz1.a3":"epitelio cilíndrico ciliado","qz1.k4":"el exterior de la piel","qz1.a4":"epitelio compuesto (plano estratificado)","qz2":"¿Neurona o neuroglía? {x}","sz2":"Las neuronas llevan mensajes; la neuroglía cuida de las neuronas.","qz2.k0":"conduce impulsos nerviosos","qz2.a0":"neurona","qz2.k1":"sostiene y protege a las células nerviosas","qz2.a1":"neuroglía","qz2.k2":"forma más de la mitad del volumen del tejido nervioso","qz2.a2":"neuroglía","qz2.k3":"tiene dendritas y un axón","qz2.a3":"neurona",
  "name":"Tejidos animales y organización del cuerpo",
  "fsub":"x = masa del tejido, m = masa corporal, s = proporción (%). cuatro tejidos básicos (epitelial, conectivo, muscular, nervioso) forman todos los órganos; proporción = parte de la masa corporal",
  "idea":"Un tejido es un grupo de células parecidas con una función común. Los animales tienen cuatro tejidos básicos: el epitelial cubre y reviste, el conectivo une y sostiene (hueso, cartílago, sangre), el muscular se contrae y el nervioso transmite mensajes. Los órganos están formados por varios tejidos que trabajan juntos, y los órganos forman aparatos y sistemas, como se ve en la lombriz, la cucaracha y la rana.",
  "p.m":"masa corporal","p.s":"proporción de la masa corporal",
  "ex.skin":"🩹 La piel: un corte que cicatriza","ex.bone":"🦴 Hueso y cartílago en la rodilla","ex.muscle":"💪 Tipos de músculo en el gimnasio","ex.neuron":"🧠 Neuronas mientras lees",
  "ty.0":"tejido epitelial","ty.1":"tejido conectivo","ty.2":"tejido muscular","ty.3":"tejido nervioso",
  "sb.e0":"plano (escamoso)","sb.e1":"cúbico","sb.e2":"cilíndrico","sb.e3":"ciliado","sb.c0":"laxo (areolar)","sb.c1":"cartílago","sb.c2":"hueso","sb.c3":"sangre",
  "sb.m0":"esquelético (estriado)","sb.m1":"liso","sb.m2":"cardíaco","sb.n0":"neurona","sb.n1":"neuroglía","sa.0":"denso regular",
  "pt.skin":"la piel","pt.bone":"el esqueleto (hueso y cartílago)","pt.muscle":"los músculos esqueléticos","pt.neuron":"el encéfalo",
  "v.ty":"tipo de tejido","v.pt":"parte del cuerpo","v.x":"masa del tejido","v.kinds":"clases",
  "t1":"{pt} ({ty}) es cerca del {s} % de la masa corporal: {m} kg × {s} % = {x} kg.",
  "fn.0":"El epitelio cubre y reviste: las células planas revisten los vasos sanguíneos y los alvéolos, las cúbicas los túbulos del riñón, las cilíndricas el estómago y el intestino, y las ciliadas barren el moco de la tráquea. Las células están muy juntas sobre una membrana basal.",
  "fn.1":"El tejido conectivo une y sostiene: tejido laxo (areolar) bajo la piel, tendones y ligamentos densos, cartílago en la oreja y las articulaciones, hueso con su matriz dura de calcio, y la sangre, un tejido conectivo líquido. Sus células están separadas en una matriz que ellas mismas segregan.",
  "fn.2":"Las fibras musculares se contraen: los músculos esqueléticos (estriados) mueven los huesos cuando queremos, el músculo liso de la pared del intestino trabaja solo, y el músculo cardíaco del corazón es estriado, ramificado y trabaja toda la vida.",
  "fn.3":"El tejido nervioso transmite mensajes: las neuronas son células excitables que envían impulsos, y la neuroglía, que ocupa más de la mitad del volumen del tejido nervioso, las sostiene y protege.",
  "t3.skin":"Un corte pequeño cicatriza porque la capa externa de la piel (epitelio plano estratificado) se renueva desde abajo. Mantén el corte limpio y tapado; si es profundo, consulta a un médico.",
  "t3.bone":"En la cancha, la rodilla depende del tejido conectivo: el hueso da fuerza, un cartílago liso cubre las superficies de la articulación y los ligamentos unen hueso con hueso. El cartílago no tiene vasos sanguíneos, por eso sana despacio.",
  "t3.muscle":"En el gimnasio, las fibras del músculo esquelético se acortan y tiran de los huesos; el ejercicio regular las engrosa. El corazón (músculo cardíaco) y el intestino (músculo liso) siguen trabajando sin que lo controlemos.",
  "t3.neuron":"Mientras lees, las neuronas del encéfalo transmiten impulsos. El encéfalo es solo cerca del 2 % de la masa corporal, pero en reposo usa cerca del 20 % de la energía del cuerpo.",
  "t4":"Pregunta: ¿por qué la piel repara un corte en días, mientras que la mayoría de las neuronas nunca se reemplazan? ¿Qué tipo de tejido encontrarías en la pared del estómago?",
  "c.set.skin":"Cocina: un corte pequeño sana","c.set.bone":"Cancha: la rodilla","c.set.muscle":"Gimnasio: músculos en acción","c.set.neuron":"Escuela: leyendo un libro",
  "c.micro":"al microscopio","c.share":"parte de la masa corporal","c.typ":"proporción típica (adulto)","c.t.muscle":"músculos esqueléticos","c.t.bone":"esqueleto","c.t.skin":"piel","c.t.blood":"sangre","c.t.brain":"encéfalo",
  "c.now":"ahora {s} %","c.calc":"{m} kg × {s} % = {x} kg","c.note":"valores aproximados; cambian de una persona a otra",
  "q1":"En la pizarra: una persona de {m} kg. Cerca del {s} % de su masa corporal es {pt} ({ty}). ¿Cuál es su masa?",
  "q2":"La sangre, un tejido conectivo líquido, es cerca del 7 % de la masa corporal. Para una persona de {m} kg, halla la masa de sangre y su volumen (densidad ≈ 1.06 kg/L).",
  "s2b":"volumen = {b} ÷ 1.06 ≈ {v} L","a2":"{b} kg ≈ {v} L",
  "q3":"¿Qué tejido reviste o forma esta parte: {st}?",
  "s3a":"¿Cuál de los cuatro tejidos básicos? {ty}","s3b":"¿Qué clase? {k}",
  "st.0":"un tendón que une músculo y hueso","st.1":"la oreja (pabellón auricular)","st.2":"el revestimiento de los vasos sanguíneos y los alvéolos","st.3":"el revestimiento de los túbulos del riñón","st.4":"el revestimiento interno del estómago y el intestino","st.5":"el revestimiento interno de la tráquea","st.6":"la pared del corazón","st.7":"la pared del intestino (empuja el alimento)",
  "q4":"Un impulso nervioso recorre {L} m de neuronas desde el dedo del pie hasta la médula espinal a {v} m/s. ¿Cuánto tarda, en milisegundos?"
 },
 hi:{
  "sw.s.skin":"रसोई में आपकी उँगली पर छोटा-सा कट लग जाता है, और कुछ दिनों में वह भर जाता है।","sw.s.bone":"खेल के मैदान में आप गेंद को किक मारने के लिए घुटना मोड़ते हैं।","sw.s.muscle":"व्यायामशाला में आप एक वज़न उठाते हैं।","sw.s.neuron":"स्कूल में आप एक किताब पढ़ते हैं।","sw.mass":"यहाँ शरीर का द्रव्यमान {m} kg (किलोग्राम) है।","sw.idea":"<b>ऊतक</b> एक जैसी कोशिकाओं का समूह है जो एक ही काम करती हैं। जानवरों में चार तरह के ऊतक होते हैं: एक जो <b>ढकता है</b> (उपकला), एक जो <b>जोड़ता और सहारा देता है</b> (संयोजी), एक जो <b>हिलाता-डुलाता है</b> (पेशी) और एक जो <b>संदेश ले जाता है</b> (तंत्रिका)।","sw.shows":"यह उदाहरण <b>{ty}</b> दिखाता है।","sw.ty0":"यह शरीर को ढकता है और अंदर से अस्तर बनाता है।","sw.ty1":"यह शरीर को जोड़ता है और सहारा देता है।","sw.ty2":"यह छोटा होकर (सिकुड़कर) शरीर को हिलाता है।","sw.ty3":"यह पूरे शरीर में संदेश ले जाता है।","sw.kinds":"दिखने वाले प्रकार: {kinds}।","sw.share":"{pt} शरीर के द्रव्यमान का लगभग {s} % है: {m} × {s} ÷ 100 = <b>{x} kg</b>।","sw.f.skin":"त्वचा नीचे से लगातार नई बनती रहती है, इसलिए कट भर जाता है। उसे साफ़ और ढककर रखें; गहरा कट हो तो डॉक्टर को दिखाएँ।","sw.f.bone":"जोड़ पर चिकनी उपास्थि होती है, और स्नायुबंधन एक हड्डी को दूसरी हड्डी से बाँधते हैं।","sw.f.muscle":"व्यायाम से पेशी के तंतु मोटे होते हैं। हृदय और आँत की पेशियाँ आपकी मर्ज़ी के बिना काम करती हैं।","sw.f.neuron":"मस्तिष्क आपके द्रव्यमान का केवल लगभग 2 % है, पर आराम के समय आपकी लगभग 20 % ऊर्जा लेता है।","sw.try":"करके देखिए: \"शरीर के द्रव्यमान में अंश\" स्लाइडर खिसकाइए और सुनहरी पट्टी और उसका kg लेबल बदलते देखिए। (असली अंश हर व्यक्ति में अलग होते हैं।)",
  "g1t1":"कक्षा 9 की दृष्टि, चार जंतु ऊतक: उपकला ढकती और अस्तर बनाती है (त्वचा, मुँह का भीतरी भाग); संयोजी जोड़ता और सहारा देता है (अस्थि, उपास्थि, कंडरा, स्नायु, और रुधिर, एक तरल संयोजी ऊतक); पेशी गति देती है (अंगों में रेखित, आहारनाल में अरेखित, हृदय में हृदयक); तंत्रिका संदेश ले जाती है (न्यूरॉन)।","g1t2":"संगठन के स्तर: कोशिका → ऊतक → अंग → अंग तंत्र → जीव। जैसे पेशी कोशिकाएँ हृदय पेशी ऊतक बनाती हैं, जो अन्य ऊतकों के साथ हृदय बनाता है, जो मनुष्य के परिसंचरण तंत्र का भाग है।","g1q":"कौन-सा जंतु ऊतक? {x}","g1i.skin":"त्वचा की बाहरी परत","g1i.blood":"रुधिर","g1i.bone":"अस्थि","g1i.bic":"बाँह मोड़ने वाली द्विशिर पेशी","g1i.heart":"हृदय की भित्ति","g1i.stom":"भोजन मथने वाली आमाशय की भित्ति","g1i.neu":"मस्तिष्क तक संदेश ले जाने वाली लंबी कोशिका","g1s1":"पूछो: यह ढकता है, जोड़ता है, गति देता है या संदेश ले जाता है?","g1s2":"पेशी हो तो पूछो: क्या यह हमारे नियंत्रण में है, और कहाँ है?","g1a.skin":"उपकला ऊतक","g1a.blood":"संयोजी ऊतक (तरल)","g1a.bone":"संयोजी ऊतक","g1a.bic":"रेखित (ऐच्छिक) पेशी","g1a.heart":"हृदयक पेशी","g1a.stom":"अरेखित (अनैच्छिक) पेशी","g1a.neu":"तंत्रिका ऊतक (न्यूरॉन)","g2q":"सबसे छोटे से सबसे बड़े के क्रम में लगाओ: अंग तंत्र, कोशिका, जीव, ऊतक, अंग।","g2s1":"सबसे छोटी जीवित इकाई, कोशिका, से शुरू करो","g2s2":"समान कोशिकाएँ ऊतक बनाती हैं; ऊतक अंग; अंग मिलकर तंत्र में काम करते हैं","g2a":"कोशिका → ऊतक → अंग → अंग तंत्र → जीव",
  "dt1":"उपकला ऊतक के प्रकार: सरल (एक परत) — शल्की (वायु कूपिकाएँ, रक्त वाहिकाओं की भित्ति), घनाकार (वृक्क नलिकाएँ, ग्रंथि वाहिनियाँ), स्तंभाकार (आमाशय और आंत का अस्तर, प्रायः सूक्ष्मांकुरों सहित), पक्ष्माभी (श्वासनली, अंडवाहिनी); संयुक्त (कई परतें) — त्वचा, मुख, घिसाव से रक्षा। ग्रंथियाँ उपकला हैं: बहिःस्रावी (वाहिनी सहित) और अंतःस्रावी (वाहिनीहीन)। कोशिकाएँ दृढ़, आसंजी और अंतराली संधियों से जुड़ी होती हैं।","dt2":"तंत्रिका ऊतक में तंत्रिका कोशिकाएँ होती हैं जो आवेग ले जाती हैं, और तंत्रिकाबंध (न्यूरोग्लिया) जो तंत्रिका कोशिकाओं को सहारा, पोषण और सुरक्षा देते हैं। हमारे शरीर में तंत्रिका ऊतक के आधे से अधिक आयतन में तंत्रिकाबंध होते हैं।","qz1":"{x} किस उपकला से आस्तरित है?","sz1":"कार्य सोचिए: विसरण के लिए पतली, स्राव और अवशोषण के लिए घनाकार, अवशोषण के लिए ऊँची, श्लेष्मा खिसकाने के लिए पक्ष्माभ, रक्षा के लिए कई परतें।","qz1.k0":"फेफड़ों की वायु कूपिकाएँ","qz1.a0":"सरल शल्की उपकला","qz1.k1":"वृक्क की नलिकाएँ","qz1.a1":"सरल घनाकार उपकला","qz1.k2":"छोटी आंत","qz1.a2":"सूक्ष्मांकुरों वाली सरल स्तंभाकार उपकला","qz1.k3":"श्वासनली","qz1.a3":"पक्ष्माभी स्तंभाकार उपकला","qz1.k4":"त्वचा की बाहरी सतह","qz1.a4":"संयुक्त (स्तरित शल्की) उपकला","qz2":"तंत्रिका कोशिका या तंत्रिकाबंध? {x}","sz2":"तंत्रिका कोशिकाएँ संदेश ले जाती हैं; तंत्रिकाबंध उनकी देखभाल करते हैं।","qz2.k0":"तंत्रिका आवेग ले जाती है","qz2.a0":"तंत्रिका कोशिका","qz2.k1":"तंत्रिका कोशिकाओं को सहारा और सुरक्षा देता है","qz2.a1":"तंत्रिकाबंध","qz2.k2":"तंत्रिका ऊतक के आधे से अधिक आयतन में है","qz2.a2":"तंत्रिकाबंध","qz2.k3":"इसमें द्रुमिकाएँ और तंत्रिकाक्ष होते हैं","qz2.a3":"तंत्रिका कोशिका",
  "name":"जंतु ऊतक और शरीर का संगठन",
  "fsub":"x = ऊतक का द्रव्यमान, m = शरीर का द्रव्यमान, s = अंश (%)। चार मूल ऊतक (उपकला, संयोजी, पेशी, तंत्रिका) हर अंग बनाते हैं; अंश = शरीर के द्रव्यमान का भाग",
  "idea":"ऊतक समान कोशिकाओं का समूह है जिनका कार्य एक जैसा होता है। जंतुओं में चार मूल ऊतक होते हैं: उपकला ऊतक ढकता और आस्तर बनाता है, संयोजी ऊतक जोड़ता और सहारा देता है (अस्थि, उपास्थि, रक्त), पेशी ऊतक संकुचन करता है और तंत्रिका ऊतक संदेश ले जाता है। अंग कई ऊतकों से मिलकर बनते हैं और अंग मिलकर अंग-तंत्र बनाते हैं, जैसा केंचुए, तिलचट्टे और मेंढक में दिखता है।",
  "p.m":"शरीर का द्रव्यमान","p.s":"शरीर के द्रव्यमान में अंश",
  "ex.skin":"🩹 त्वचा: घाव का भरना","ex.bone":"🦴 घुटने में अस्थि और उपास्थि","ex.muscle":"💪 व्यायामशाला में पेशियों के प्रकार","ex.neuron":"🧠 पढ़ते समय तंत्रिका कोशिकाएँ",
  "ty.0":"उपकला ऊतक","ty.1":"संयोजी ऊतक","ty.2":"पेशी ऊतक","ty.3":"तंत्रिका ऊतक",
  "sb.e0":"शल्की","sb.e1":"घनाकार","sb.e2":"स्तंभाकार","sb.e3":"पक्ष्माभी","sb.c0":"ढीला (एरिओलर)","sb.c1":"उपास्थि","sb.c2":"अस्थि","sb.c3":"रक्त",
  "sb.m0":"कंकाल (रेखित)","sb.m1":"चिकनी","sb.m2":"हृद","sb.n0":"तंत्रिका कोशिका","sb.n1":"तंत्रिकाबंध","sa.0":"सघन नियमित",
  "pt.skin":"त्वचा","pt.bone":"कंकाल (अस्थि और उपास्थि)","pt.muscle":"कंकाल पेशियाँ","pt.neuron":"मस्तिष्क",
  "v.ty":"ऊतक का प्रकार","v.pt":"शरीर का भाग","v.x":"ऊतक का द्रव्यमान","v.kinds":"प्रकार",
  "t1":"{pt} ({ty}) शरीर के द्रव्यमान का लगभग {s} % है: {m} kg × {s} % = {x} kg।",
  "fn.0":"उपकला ढकती और आस्तर बनाती है: चपटी शल्की कोशिकाएँ रक्त वाहिकाओं और वायु कोषों का, घनाकार कोशिकाएँ वृक्क नलिकाओं का, स्तंभाकार कोशिकाएँ आमाशय और आँत का आस्तर बनाती हैं, और पक्ष्माभी कोशिकाएँ श्वासनली में श्लेष्मा को आगे धकेलती हैं। कोशिकाएँ आधार झिल्ली पर पास-पास सटी रहती हैं।",
  "fn.1":"संयोजी ऊतक जोड़ता और सहारा देता है: त्वचा के नीचे ढीला (एरिओलर) ऊतक, सघन कंडराएँ और स्नायु, कान और जोड़ों में उपास्थि, कैल्सियम के कठोर आधात्री वाली अस्थि, और रक्त, जो तरल संयोजी ऊतक है। इसकी कोशिकाएँ अपने ही स्रावित आधात्री में दूर-दूर फैली रहती हैं।",
  "fn.2":"पेशी तंतु संकुचन करते हैं: कंकाल (रेखित) पेशियाँ हमारी इच्छा से अस्थियों को हिलाती हैं, आँत की दीवार की चिकनी पेशी अपने-आप काम करती है, और हृदय की हृद पेशी रेखित, शाखित होती है और जीवन भर काम करती है।",
  "fn.3":"तंत्रिका ऊतक संदेश ले जाता है: तंत्रिका कोशिकाएँ उत्तेजनशील कोशिकाएँ हैं जो आवेग भेजती हैं, और तंत्रिकाबंध कोशिकाएँ, जो तंत्रिका ऊतक के आधे से अधिक आयतन में होती हैं, उन्हें सहारा और सुरक्षा देती हैं।",
  "t3.skin":"छोटा घाव इसलिए भरता है क्योंकि त्वचा की बाहरी परत (स्तरित शल्की उपकला) नीचे से लगातार नई बनती रहती है। घाव को साफ़ और ढका रखिए; गहरे घाव के लिए डॉक्टर से मिलिए।",
  "t3.bone":"खेल के मैदान में घुटना संयोजी ऊतक पर निर्भर है: अस्थि मज़बूती देती है, चिकनी उपास्थि जोड़ की सतहों को ढकती है और स्नायु अस्थि को अस्थि से बाँधते हैं। उपास्थि में रक्त वाहिकाएँ नहीं होतीं, इसलिए वह धीरे भरती है।",
  "t3.muscle":"व्यायामशाला में कंकाल पेशी तंतु छोटे होकर अस्थियों को खींचते हैं; नियमित व्यायाम से तंतु मोटे होते हैं। हृदय (हृद पेशी) और आँत (चिकनी पेशी) हमारे नियंत्रण के बिना काम करते रहते हैं।",
  "t3.neuron":"जब आप पढ़ते हैं, मस्तिष्क की तंत्रिका कोशिकाएँ आवेग आगे भेजती हैं। मस्तिष्क शरीर के द्रव्यमान का केवल लगभग 2 % है, पर विश्राम में शरीर की लगभग 20 % ऊर्जा लेता है।",
  "t4":"पूछिए: त्वचा कुछ ही दिनों में घाव क्यों भर देती है, जबकि अधिकांश तंत्रिका कोशिकाएँ कभी नई नहीं बनतीं? आमाशय की दीवार में कौन-सा ऊतक मिलेगा?",
  "c.set.skin":"रसोई: छोटा घाव भरना","c.set.bone":"खेल का मैदान: घुटना","c.set.muscle":"व्यायामशाला: काम करती पेशियाँ","c.set.neuron":"विद्यालय: किताब पढ़ना",
  "c.micro":"सूक्ष्मदर्शी में","c.share":"शरीर के द्रव्यमान में अंश","c.typ":"सामान्य अंश (वयस्क)","c.t.muscle":"कंकाल पेशियाँ","c.t.bone":"कंकाल","c.t.skin":"त्वचा","c.t.blood":"रक्त","c.t.brain":"मस्तिष्क",
  "c.now":"अभी {s} %","c.calc":"{m} kg × {s} % = {x} kg","c.note":"अनुमानित मान; व्यक्ति-व्यक्ति में अलग",
  "q1":"बोर्ड पर: {m} kg का एक व्यक्ति। शरीर के द्रव्यमान का लगभग {s} % {pt} ({ty}) है। इसका द्रव्यमान कितना है?",
  "q2":"रक्त, एक तरल संयोजी ऊतक, शरीर के द्रव्यमान का लगभग 7 % है। {m} kg के व्यक्ति में रक्त का द्रव्यमान और आयतन ज्ञात कीजिए (घनत्व ≈ 1.06 kg/L)।",
  "s2b":"आयतन = {b} ÷ 1.06 ≈ {v} L","a2":"{b} kg ≈ {v} L",
  "q3":"यह भाग किस ऊतक से बना या आस्तरित है: {st}?",
  "s3a":"चार मूल ऊतकों में से कौन-सा? {ty}","s3b":"कौन-सा प्रकार? {k}",
  "st.0":"पेशी को अस्थि से जोड़ने वाली कंडरा","st.1":"बाहरी कान (कर्णपल्लव)","st.2":"रक्त वाहिकाओं और वायु कोषों का आस्तर","st.3":"वृक्क नलिकाओं का आस्तर","st.4":"आमाशय और आँत का भीतरी आस्तर","st.5":"श्वासनली का भीतरी आस्तर","st.6":"हृदय की दीवार","st.7":"आँत की दीवार (भोजन को आगे धकेलती है)",
  "q4":"एक तंत्रिका आवेग पैर के अंगूठे से मेरुरज्जु तक {L} m की दूरी {v} m/s से तय करता है। इसमें कितने मिलीसेकंड लगेंगे?"
 },
 te:{
  "sw.s.skin":"వంటగదిలో మీ వేలికి చిన్న గాయం అవుతుంది, కొన్ని రోజుల్లో అది మానిపోతుంది.","sw.s.bone":"ఆటస్థలంలో బంతిని తన్నడానికి మీరు మోకాలు వంచుతారు.","sw.s.muscle":"వ్యాయామశాలలో మీరు ఒక బరువు ఎత్తుతారు.","sw.s.neuron":"బడిలో మీరు ఒక పుస్తకం చదువుతారు.","sw.mass":"ఇక్కడ శరీర ద్రవ్యరాశి {m} kg (కిలోగ్రాములు).","sw.idea":"ఒకే పని చేసే ఒకేలాంటి కణాల సమూహమే <b>కణజాలం</b>. జంతువుల్లో నాలుగు రకాలు ఉంటాయి: <b>కప్పేది</b> (ఉపకళా), <b>కలిపి ఆధారం ఇచ్చేది</b> (సంయోజక), <b>కదిలించేది</b> (కండర), <b>సందేశాలు తీసుకెళ్లేది</b> (నాడీ).","sw.shows":"ఈ ఉదాహరణలో కనిపించేది: <b>{ty}</b>.","sw.ty0":"ఇది శరీరాన్ని కప్పుతుంది, లోపలి పొరగా ఉంటుంది.","sw.ty1":"ఇది శరీర భాగాలను కలుపుతుంది, ఆధారం ఇస్తుంది.","sw.ty2":"ఇది పొట్టిగా అయి (సంకోచించి) శరీరాన్ని కదిలిస్తుంది.","sw.ty3":"ఇది శరీరమంతా సందేశాలను తీసుకెళ్తుంది.","sw.kinds":"కనిపించే రకాలు: {kinds}.","sw.share":"{pt} శరీర ద్రవ్యరాశిలో సుమారు {s} %: {m} × {s} ÷ 100 = <b>{x} kg</b>.","sw.f.skin":"చర్మం కింది నుంచి ఎప్పుడూ కొత్తగా తయారవుతూ ఉంటుంది, అందుకే గాయం మానుతుంది. దాన్ని శుభ్రంగా, కప్పి ఉంచండి; లోతైన గాయమైతే వైద్యుడిని సంప్రదించండి.","sw.f.bone":"కీలును నునుపైన మృదులాస్థి కప్పుతుంది, స్నాయుబంధనాలు ఒక ఎముకను మరో ఎముకతో కడతాయి.","sw.f.muscle":"వ్యాయామం కండర తంతువులను లావుగా చేస్తుంది. గుండె, ప్రేగుల కండరాలు మీరు అనుకోకుండానే పనిచేస్తాయి.","sw.f.neuron":"మెదడు మీ ద్రవ్యరాశిలో సుమారు 2 % మాత్రమే, కానీ విశ్రాంతిలో మీ శక్తిలో సుమారు 20 % వాడుతుంది.","sw.try":"ప్రయత్నించండి: \"శరీర ద్రవ్యరాశిలో వాటా\" స్లైడర్‌ను కదిలించి, బంగారు పట్టీ, దాని kg గుర్తు మారడం చూడండి. (నిజమైన వాటాలు మనిషి మనిషికీ మారుతాయి.)",
  "g1t1":"9వ తరగతి దృష్టి, నాలుగు జంతు కణజాలాలు: ఉపకళ కప్పుతుంది, లోపలి పొరగా ఉంటుంది (చర్మం, నోటి లోపలి భాగం); సంయోజక కణజాలం కలుపుతుంది, ఆధారమిస్తుంది (ఎముక, మృదులాస్థి, స్నాయుబంధనాలు, రక్తం ఒక ద్రవ సంయోజక కణజాలం); కండర కణజాలం కదలిక ఇస్తుంది (అవయవాల్లో రేఖిత, జీర్ణనాళంలో అరేఖిత, గుండెలో హృదయ కండరం); నాడీ కణజాలం సందేశాలు తీసుకెళుతుంది (న్యూరాన్లు).","g1t2":"వ్యవస్థీకరణ స్థాయిలు: కణం → కణజాలం → అవయవం → అవయవ వ్యవస్థ → జీవి. ఉదాహరణకు కండర కణాలు హృదయ కండర కణజాలం చేస్తాయి, అది ఇతర కణజాలాలతో గుండెను చేస్తుంది, ఇది మనిషి రక్తప్రసరణ వ్యవస్థలో భాగం.","g1q":"ఏ జంతు కణజాలం? {x}","g1i.skin":"చర్మం బయటి పొర","g1i.blood":"రక్తం","g1i.bone":"ఎముక","g1i.bic":"చేతిని మడిచే ద్విశిరస్క కండరం","g1i.heart":"గుండె గోడ","g1i.stom":"ఆహారాన్ని చిలికే జీర్ణాశయ గోడ","g1i.neu":"మెదడుకు సందేశం తీసుకెళ్లే పొడవైన కణం","g1s1":"అడగండి: ఇది కప్పుతుందా, కలుపుతుందా, కదిలిస్తుందా, సందేశం తీసుకెళుతుందా?","g1s2":"కండరమైతే: మన నియంత్రణలో ఉందా, ఎక్కడ ఉంది?","g1a.skin":"ఉపకళా కణజాలం","g1a.blood":"సంయోజక కణజాలం (ద్రవ)","g1a.bone":"సంయోజక కణజాలం","g1a.bic":"రేఖిత (స్వచ్ఛంద) కండరం","g1a.heart":"హృదయ కండరం","g1a.stom":"అరేఖిత (అస్వచ్ఛంద) కండరం","g1a.neu":"నాడీ కణజాలం (న్యూరాన్)","g2q":"చిన్నదాని నుంచి పెద్దదానికి క్రమంలో అమర్చండి: అవయవ వ్యవస్థ, కణం, జీవి, కణజాలం, అవయవం.","g2s1":"అతిచిన్న జీవ ప్రమాణం, కణంతో మొదలుపెట్టండి","g2s2":"ఒకే రకం కణాలు కణజాలం; కణజాలాలు అవయవం; అవయవాలు కలిసి వ్యవస్థగా పనిచేస్తాయి","g2a":"కణం → కణజాలం → అవయవం → అవయవ వ్యవస్థ → జీవి",
  "dt1":"ఉపకల కణజాల రకాలు: సరళ (ఒకే పొర) — పొలుసుల (వాయుగోణులు, రక్తనాళాల గోడలు), ఘనాకార (మూత్రపిండ నాళికలు, గ్రంథి నాళాలు), స్తంభాకార (జఠరం, ప్రేగుల లోపలి పొర, తరచూ సూక్ష్మచూషకాలతో), శైలికామయ (వాయునాళం, అండవాహిక); సంయుక్త (చాలా పొరలు) — చర్మం, నోరు, అరుగుదల నుండి రక్షణ. గ్రంథులు ఉపకలమే: బహిఃస్రావి (నాళాలతో), అంతఃస్రావి (నాళరహిత). కణాలు బిగుతు, అంటుకునే, అంతర సంధుల ద్వారా కలిసి ఉంటాయి.","dt2":"నాడీ కణజాలంలో ప్రచోదనాలను తీసుకెళ్లే నాడీకణాలు, వాటికి ఆధారం, పోషణ, రక్షణ ఇచ్చే న్యూరోగ్లియా ఉంటాయి. మన శరీరంలో నాడీ కణజాల ఘనపరిమాణంలో సగానికి పైగా న్యూరోగ్లియాయే.","qz1":"{x} ను ఏ ఉపకలం కప్పి ఉంటుంది?","sz1":"పని ఆలోచించండి: విసరణకు పలుచని, స్రావం, శోషణకు ఘనాకార, శోషణకు పొడవైన, శ్లేష్మం కదిలించడానికి శైలికలు, రక్షణకు చాలా పొరలు.","qz1.k0":"ఊపిరితిత్తుల వాయుగోణులు","qz1.a0":"సరళ పొలుసుల ఉపకలం","qz1.k1":"మూత్రపిండ నాళికలు","qz1.a1":"సరళ ఘనాకార ఉపకలం","qz1.k2":"చిన్న ప్రేగు","qz1.a2":"సూక్ష్మచూషకాలున్న సరళ స్తంభాకార ఉపకలం","qz1.k3":"వాయునాళం","qz1.a3":"శైలికామయ స్తంభాకార ఉపకలం","qz1.k4":"చర్మం బయటి ఉపరితలం","qz1.a4":"సంయుక్త (స్తరిత పొలుసుల) ఉపకలం","qz2":"నాడీకణమా, న్యూరోగ్లియానా? {x}","sz2":"నాడీకణాలు సందేశాలు తీసుకెళ్తాయి; న్యూరోగ్లియా వాటిని చూసుకుంటుంది.","qz2.k0":"నాడీ ప్రచోదనాలను తీసుకెళ్తుంది","qz2.a0":"నాడీకణం","qz2.k1":"నాడీకణాలకు ఆధారం, రక్షణ ఇస్తుంది","qz2.a1":"న్యూరోగ్లియా","qz2.k2":"నాడీ కణజాల ఘనపరిమాణంలో సగానికి పైగా ఉంటుంది","qz2.a2":"న్యూరోగ్లియా","qz2.k3":"డెండ్రైట్లు, తంత్రికాక్షం ఉంటాయి","qz2.a3":"నాడీకణం",
  "name":"జంతు కణజాలాలు, శరీర వ్యవస్థీకరణ",
  "fsub":"x = కణజాల ద్రవ్యరాశి, m = శరీర ద్రవ్యరాశి, s = వాటా (%). నాలుగు ప్రాథమిక కణజాలాలు (ఉపకళా, సంయోజక, కండర, నాడీ) ప్రతి అవయవాన్ని నిర్మిస్తాయి; వాటా = శరీర ద్రవ్యరాశిలో భాగం",
  "idea":"ఒకే విధమైన పని చేసే సారూప్య కణాల సమూహమే కణజాలం. జంతువుల్లో నాలుగు ప్రాథమిక కణజాలాలు ఉంటాయి: ఉపకళా కణజాలం కప్పుతుంది, లోపలి పొరగా ఉంటుంది; సంయోజక కణజాలం కలుపుతుంది, ఆధారం ఇస్తుంది (ఎముక, మృదులాస్థి, రక్తం); కండర కణజాలం సంకోచిస్తుంది; నాడీ కణజాలం సందేశాలను చేరవేస్తుంది. అవయవాలు చాలా కణజాలాలతో ఏర్పడతాయి, అవయవాలు కలిసి అవయవ వ్యవస్థలు అవుతాయి; వానపాము, బొద్దింక, కప్పలో ఇది కనిపిస్తుంది.",
  "p.m":"శరీర ద్రవ్యరాశి","p.s":"శరీర ద్రవ్యరాశిలో వాటా",
  "ex.skin":"🩹 చర్మం: మానే గాయం","ex.bone":"🦴 మోకాలిలో ఎముక, మృదులాస్థి","ex.muscle":"💪 వ్యాయామశాలలో కండరాల రకాలు","ex.neuron":"🧠 చదువుతున్నప్పుడు నాడీకణాలు",
  "ty.0":"ఉపకళా కణజాలం","ty.1":"సంయోజక కణజాలం","ty.2":"కండర కణజాలం","ty.3":"నాడీ కణజాలం",
  "sb.e0":"పొలుసుల","sb.e1":"ఘనాకార","sb.e2":"స్తంభాకార","sb.e3":"శైలికామయ","sb.c0":"వదులు (ఏరియోలార్)","sb.c1":"మృదులాస్థి","sb.c2":"ఎముక","sb.c3":"రక్తం",
  "sb.m0":"అస్థి కండరం (రేఖిత)","sb.m1":"నునుపు కండరం","sb.m2":"హృదయ కండరం","sb.n0":"నాడీకణం","sb.n1":"నాడీబంధ కణాలు","sa.0":"సాంద్ర క్రమ",
  "pt.skin":"చర్మం","pt.bone":"అస్థిపంజరం (ఎముక, మృదులాస్థి)","pt.muscle":"అస్థి కండరాలు","pt.neuron":"మెదడు",
  "v.ty":"కణజాల రకం","v.pt":"శరీర భాగం","v.x":"కణజాల ద్రవ్యరాశి","v.kinds":"రకాలు",
  "t1":"{pt} ({ty}) శరీర ద్రవ్యరాశిలో సుమారు {s} %: {m} kg × {s} % = {x} kg.",
  "fn.0":"ఉపకళ కప్పుతుంది, లోపలి పొరగా ఉంటుంది: పొలుసుల కణాలు రక్తనాళాలు, వాయుగోణులలో; ఘనాకార కణాలు మూత్రపిండ నాళికల్లో; స్తంభాకార కణాలు జీర్ణాశయం, ప్రేగుల్లో ఉంటాయి; శైలికామయ కణాలు శ్వాసనాళంలో శ్లేష్మాన్ని ముందుకు తోస్తాయి. కణాలు ఆధార త్వచంపై దగ్గరగా అమరి ఉంటాయి.",
  "fn.1":"సంయోజక కణజాలం కలుపుతుంది, ఆధారం ఇస్తుంది: చర్మం కింద వదులు (ఏరియోలార్) కణజాలం, సాంద్ర స్నాయుబంధనాలు, చెవి, కీళ్ళలో మృదులాస్థి, కాల్షియం గట్టి మాత్రికతో ఎముక, ద్రవ సంయోజక కణజాలమైన రక్తం. దీని కణాలు అవి స్రవించిన మాత్రికలో దూరంగా విస్తరించి ఉంటాయి.",
  "fn.2":"కండర తంతువులు సంకోచిస్తాయి: అస్థి (రేఖిత) కండరాలు మన ఇష్టంతో ఎముకలను కదిలిస్తాయి, ప్రేగు గోడలోని నునుపు కండరం తనంతట తానే పనిచేస్తుంది, గుండెలోని హృదయ కండరం రేఖితం, శాఖాయుతం, జీవితాంతం పనిచేస్తుంది.",
  "fn.3":"నాడీ కణజాలం సందేశాలను చేరవేస్తుంది: నాడీకణాలు ప్రచోదనాలను పంపే ఉత్తేజిత కణాలు; నాడీ కణజాల ఘనపరిమాణంలో సగానికి పైగా ఉండే నాడీబంధ కణాలు వాటికి ఆధారం, రక్షణ ఇస్తాయి.",
  "t3.skin":"చిన్న గాయం మానుతుంది, ఎందుకంటే చర్మం బయటి పొర (బహుస్తరిత పొలుసుల ఉపకళ) కింది నుండి నిరంతరం కొత్తగా ఏర్పడుతుంది. గాయాన్ని శుభ్రంగా, కప్పి ఉంచండి; లోతైన గాయానికి వైద్యుడిని సంప్రదించండి.",
  "t3.bone":"ఆటస్థలంలో మోకాలు సంయోజక కణజాలంపై ఆధారపడుతుంది: ఎముక బలం ఇస్తుంది, నునుపైన మృదులాస్థి కీలు ఉపరితలాలను కప్పుతుంది, స్నాయుబంధనాలు ఎముకను ఎముకతో కలుపుతాయి. మృదులాస్థిలో రక్తనాళాలు లేవు, అందుకే అది నెమ్మదిగా మానుతుంది.",
  "t3.muscle":"వ్యాయామశాలలో అస్థి కండర తంతువులు పొట్టిగా మారి ఎముకలను లాగుతాయి; క్రమమైన వ్యాయామంతో తంతువులు లావవుతాయి. గుండె (హృదయ కండరం), ప్రేగులు (నునుపు కండరం) మన నియంత్రణ లేకుండానే పనిచేస్తాయి.",
  "t3.neuron":"మీరు చదువుతున్నప్పుడు మెదడులోని నాడీకణాలు ప్రచోదనాలను అందిస్తాయి. మెదడు శరీర ద్రవ్యరాశిలో కేవలం సుమారు 2 %, కానీ విశ్రాంతిలో శరీర శక్తిలో సుమారు 20 % వాడుకుంటుంది.",
  "t4":"అడగండి: చర్మం కొన్ని రోజుల్లోనే గాయాన్ని ఎందుకు మాన్చగలదు, కానీ చాలా నాడీకణాలు ఎందుకు మళ్ళీ ఏర్పడవు? జీర్ణాశయ గోడలో ఏ కణజాలం ఉంటుంది?",
  "c.set.skin":"వంటగది: చిన్న గాయం మానుతోంది","c.set.bone":"ఆటస్థలం: మోకాలు","c.set.muscle":"వ్యాయామశాల: పనిచేస్తున్న కండరాలు","c.set.neuron":"పాఠశాల: పుస్తకం చదవడం",
  "c.micro":"సూక్ష్మదర్శినిలో","c.share":"శరీర ద్రవ్యరాశిలో వాటా","c.typ":"సాధారణ వాటా (పెద్దవారు)","c.t.muscle":"అస్థి కండరాలు","c.t.bone":"అస్థిపంజరం","c.t.skin":"చర్మం","c.t.blood":"రక్తం","c.t.brain":"మెదడు",
  "c.now":"ఇప్పుడు {s} %","c.calc":"{m} kg × {s} % = {x} kg","c.note":"సుమారు విలువలు; వ్యక్తిని బట్టి మారుతాయి",
  "q1":"బోర్డుపై: {m} kg వ్యక్తి. శరీర ద్రవ్యరాశిలో సుమారు {s} % {pt} ({ty}). దాని ద్రవ్యరాశి ఎంత?",
  "q2":"ద్రవ సంయోజక కణజాలమైన రక్తం శరీర ద్రవ్యరాశిలో సుమారు 7 %. {m} kg వ్యక్తిలో రక్తం ద్రవ్యరాశి, ఘనపరిమాణం కనుక్కోండి (సాంద్రత ≈ 1.06 kg/L).",
  "s2b":"ఘనపరిమాణం = {b} ÷ 1.06 ≈ {v} L","a2":"{b} kg ≈ {v} L",
  "q3":"ఈ భాగాన్ని ఏ కణజాలం ఏర్పరుస్తుంది లేదా కప్పుతుంది: {st}?",
  "s3a":"నాలుగు ప్రాథమిక కణజాలాల్లో ఏది? {ty}","s3b":"ఏ రకం? {k}",
  "st.0":"కండరాన్ని ఎముకకు కలిపే స్నాయుబంధనం","st.1":"బాహ్య చెవి (చెవి డొప్ప)","st.2":"రక్తనాళాలు, వాయుగోణుల లోపలి పొర","st.3":"మూత్రపిండ నాళికల లోపలి పొర","st.4":"జీర్ణాశయం, ప్రేగుల లోపలి పొర","st.5":"శ్వాసనాళం లోపలి పొర","st.6":"గుండె గోడ","st.7":"ప్రేగు గోడ (ఆహారాన్ని ముందుకు తోస్తుంది)",
  "q4":"ఒక నాడీ ప్రచోదనం కాలి వేలు నుండి వెన్నుపాము వరకు {L} m దూరాన్ని {v} m/s వేగంతో ప్రయాణిస్తుంది. ఎన్ని మిల్లీసెకన్లు పడుతుంది?"
 },
 ta:{
  "sw.s.skin":"சமையலறையில் உங்கள் விரலில் சிறிய வெட்டுக்காயம் ஏற்படுகிறது, சில நாட்களில் அது ஆறிவிடுகிறது.","sw.s.bone":"விளையாட்டு மைதானத்தில் பந்தை உதைக்க நீங்கள் முழங்காலை மடக்குகிறீர்கள்.","sw.s.muscle":"உடற்பயிற்சிக் கூடத்தில் நீங்கள் ஓர் எடையைத் தூக்குகிறீர்கள்.","sw.s.neuron":"பள்ளியில் நீங்கள் ஒரு புத்தகம் படிக்கிறீர்கள்.","sw.mass":"இங்கே உடலின் நிறை {m} kg (கிலோகிராம்).","sw.idea":"ஒரே வேலையைச் செய்யும் ஒத்த செல்களின் தொகுப்பே <b>திசு</b>. விலங்குகளில் நான்கு வகைகள் உள்ளன: <b>மூடுவது</b> (எபிதீலியம்), <b>இணைத்துத் தாங்குவது</b> (இணைப்பு), <b>அசைப்பது</b> (தசை), <b>செய்திகளைக் கொண்டு செல்வது</b> (நரம்பு).","sw.shows":"இந்த எடுத்துக்காட்டில் உள்ள திசு: <b>{ty}</b>.","sw.ty0":"இது உடலை மூடுகிறது, உள்ளே உறையாகவும் அமைகிறது.","sw.ty1":"இது உடல் பாகங்களை இணைத்துத் தாங்குகிறது.","sw.ty2":"இது சுருங்கி உடலை அசைக்கிறது.","sw.ty3":"இது உடல் முழுவதும் செய்திகளைக் கொண்டு செல்கிறது.","sw.kinds":"காணக்கூடிய வகைகள்: {kinds}.","sw.share":"{pt}: உடல் நிறையில் ஏறக்குறைய {s} %. {m} × {s} ÷ 100 = <b>{x} kg</b>.","sw.f.skin":"தோல் கீழிருந்து தொடர்ந்து புதுப்பிக்கப்படுகிறது, அதனால் வெட்டுக்காயம் ஆறுகிறது. அதைச் சுத்தமாகவும் மூடியும் வையுங்கள்; ஆழமான வெட்டு என்றால் மருத்துவரை அணுகுங்கள்.","sw.f.bone":"மூட்டை வழுவழுப்பான குருத்தெலும்பு மூடுகிறது, தசைநார்கள் ஓர் எலும்பை மற்றோர் எலும்புடன் கட்டுகின்றன.","sw.f.muscle":"உடற்பயிற்சி தசை நார்களைத் தடிமனாக்குகிறது. இதயம், குடல் தசைகள் நீங்கள் நினைக்காமலேயே வேலை செய்கின்றன.","sw.f.neuron":"மூளை உங்கள் நிறையில் ஏறக்குறைய 2 % மட்டுமே, ஆனால் ஓய்வில் உங்கள் ஆற்றலில் ஏறக்குறைய 20 % பயன்படுத்துகிறது.","sw.try":"முயன்று பாருங்கள்: \"உடல் நிறையில் பங்கு\" நகர்த்தியை நகர்த்தி, தங்க நிறப் பட்டையும் அதன் kg குறிப்பும் மாறுவதைப் பாருங்கள். (உண்மையான பங்குகள் ஆளுக்கு ஆள் மாறுபடும்.)",
  "g1t1":"9ஆம் வகுப்புப் பார்வை, நான்கு விலங்குத் திசுக்கள்: எபிதீலியம் மூடுகிறது, உள்வரிசையாக அமைகிறது (தோல், வாயின் உட்பகுதி); இணைப்புத்திசு இணைக்கிறது, தாங்குகிறது (எலும்பு, குருத்தெலும்பு, தசைநாண், தசைநார், இரத்தம் ஒரு திரவ இணைப்புத்திசு); தசைத்திசு இயக்குகிறது (கை கால்களில் வரித்தசை, உணவுப்பாதையில் வரியற்ற தசை, இதயத்தில் இதயத்தசை); நரம்புத்திசு செய்திகளைக் கடத்துகிறது (நியூரான்கள்).","g1t2":"ஒருங்கமைவு நிலைகள்: செல் → திசு → உறுப்பு → உறுப்பு மண்டலம் → உயிரினம். எடுத்துக்காட்டாகத் தசை செல்கள் இதயத்தசைத் திசுவை உருவாக்குகின்றன, அது பிற திசுக்களுடன் இதயமாகிறது, இது மனிதரின் இரத்த ஓட்ட மண்டலத்தின் பகுதி.","g1q":"எந்த விலங்குத் திசு? {x}","g1i.skin":"தோலின் வெளிப்படலம்","g1i.blood":"இரத்தம்","g1i.bone":"எலும்பு","g1i.bic":"கையை மடக்கும் இருதலைத் தசை","g1i.heart":"இதயச் சுவர்","g1i.stom":"உணவைக் கலக்கும் இரைப்பைச் சுவர்","g1i.neu":"மூளைக்குச் செய்தி கொண்டுசெல்லும் நீண்ட செல்","g1s1":"கேளுங்கள்: இது மூடுகிறதா, இணைக்கிறதா, இயக்குகிறதா, செய்தி கடத்துகிறதா?","g1s2":"தசையானால்: நம் கட்டுப்பாட்டில் உள்ளதா, எங்கே உள்ளது?","g1a.skin":"எபிதீலியத் திசு","g1a.blood":"இணைப்புத்திசு (திரவம்)","g1a.bone":"இணைப்புத்திசு","g1a.bic":"வரித்தசை (இயக்குத்தசை)","g1a.heart":"இதயத்தசை","g1a.stom":"வரியற்ற தசை (இயங்குதசை)","g1a.neu":"நரம்புத்திசு (நியூரான்)","g2q":"சிறியதிலிருந்து பெரியதுக்கு வரிசைப்படுத்துங்கள்: உறுப்பு மண்டலம், செல், உயிரினம், திசு, உறுப்பு.","g2s1":"மிகச் சிறிய உயிர் அலகான செல்லிலிருந்து தொடங்குங்கள்","g2s2":"ஒத்த செல்கள் திசு; திசுக்கள் உறுப்பு; உறுப்புகள் சேர்ந்து மண்டலமாக இயங்கும்","g2a":"செல் → திசு → உறுப்பு → உறுப்பு மண்டலம் → உயிரினம்",
  "dt1":"எபிதீலியத் திசு வகைகள்: எளிய (ஒரே அடுக்கு) — தட்டை (காற்று நுண்ணறைகள், இரத்தக்குழாய்ச் சுவர்கள்), கனசதுர (சிறுநீரக நுண்குழல்கள், சுரப்பி நாளங்கள்), தூண் (இரைப்பை, குடல் உட்சுவர், பெரும்பாலும் நுண்ணுறிஞ்சிகளுடன்), குறு இழை (மூச்சுக்குழல், அண்டநாளம்); கூட்டு (பல அடுக்குகள்) — தோல், வாய், தேய்மானத்திலிருந்து காப்பு. சுரப்பிகள் எபிதீலியமே: புறச்சுரப்பி (நாளத்துடன்), அகச்சுரப்பி (நாளமற்றவை). செல்கள் இறுக்கமான, ஒட்டும், இடைவெளி இணைப்புகளால் இணைக்கப்பட்டுள்ளன.","dt2":"நரம்புத் திசுவில் தூண்டல்களைக் கடத்தும் நியூரான்களும், அவற்றைத் தாங்கி, ஊட்டி, காக்கும் நியூரோகிளியாவும் உள்ளன. நம் உடலில் நரம்புத் திசுவின் கனஅளவில் பாதிக்கு மேல் நியூரோகிளியாவே.","qz1":"{x} எந்த எபிதீலியத்தால் உள்வரிசையிடப்பட்டுள்ளது?","sz1":"வேலையை யோசியுங்கள்: பரவலுக்கு மெல்லிய, சுரப்பு, உறிஞ்சலுக்குக் கனசதுர, உறிஞ்சலுக்கு உயரமான, சளியை நகர்த்தக் குறு இழைகள், காப்புக்குப் பல அடுக்குகள்.","qz1.k0":"நுரையீரலின் காற்று நுண்ணறைகள்","qz1.a0":"எளிய தட்டை எபிதீலியம்","qz1.k1":"சிறுநீரக நுண்குழல்கள்","qz1.a1":"எளிய கனசதுர எபிதீலியம்","qz1.k2":"சிறுகுடல்","qz1.a2":"நுண்ணுறிஞ்சிகளுடன் எளிய தூண் எபிதீலியம்","qz1.k3":"மூச்சுக்குழல்","qz1.a3":"குறு இழை தூண் எபிதீலியம்","qz1.k4":"தோலின் வெளிப்புறம்","qz1.a4":"கூட்டு (அடுக்குத் தட்டை) எபிதீலியம்","qz2":"நியூரானா, நியூரோகிளியாவா? {x}","sz2":"நியூரான்கள் செய்திகளைக் கடத்துகின்றன; நியூரோகிளியா அவற்றைப் பராமரிக்கிறது.","qz2.k0":"நரம்புத் தூண்டல்களைக் கடத்துகிறது","qz2.a0":"நியூரான்","qz2.k1":"நரம்புச் செல்களைத் தாங்கிக் காக்கிறது","qz2.a1":"நியூரோகிளியா","qz2.k2":"நரம்புத் திசுவின் கனஅளவில் பாதிக்கு மேல் உள்ளது","qz2.a2":"நியூரோகிளியா","qz2.k3":"டென்ட்ரைட்டுகளும் ஆக்சானும் உண்டு","qz2.a3":"நியூரான்",
  "name":"விலங்குத் திசுக்கள் மற்றும் உடல் ஒருங்கமைப்பு",
  "fsub":"x = திசுவின் நிறை, m = உடல் நிறை, s = பங்கு (%). நான்கு அடிப்படைத் திசுக்கள் (எபிதீலியம், இணைப்பு, தசை, நரம்பு) ஒவ்வொரு உறுப்பையும் உருவாக்குகின்றன; பங்கு = உடல் நிறையின் பகுதி",
  "idea":"ஒரே பணியைச் செய்யும் ஒத்த செல்களின் தொகுப்பே திசு. விலங்குகளில் நான்கு அடிப்படைத் திசுக்கள் உள்ளன: எபிதீலியத் திசு மூடுகிறது, உட்புறப் படலமாக அமைகிறது; இணைப்புத் திசு இணைக்கிறது, தாங்குகிறது (எலும்பு, குருத்தெலும்பு, இரத்தம்); தசைத் திசு சுருங்குகிறது; நரம்புத் திசு செய்திகளைக் கடத்துகிறது. பல திசுக்கள் சேர்ந்து உறுப்புகள், உறுப்புகள் சேர்ந்து உறுப்பு மண்டலங்கள் உருவாகின்றன; மண்புழு, கரப்பான், தவளையில் இதைக் காணலாம்.",
  "p.m":"உடல் நிறை","p.s":"உடல் நிறையில் பங்கு",
  "ex.skin":"🩹 தோல்: குணமாகும் வெட்டுக்காயம்","ex.bone":"🦴 முழங்காலில் எலும்பு, குருத்தெலும்பு","ex.muscle":"💪 உடற்பயிற்சிக் கூடத்தில் தசை வகைகள்","ex.neuron":"🧠 படிக்கும்போது நியூரான்கள்",
  "ty.0":"எபிதீலியத் திசு","ty.1":"இணைப்புத் திசு","ty.2":"தசைத் திசு","ty.3":"நரம்புத் திசு",
  "sb.e0":"தட்டை","sb.e1":"கனசதுர","sb.e2":"தூண் வடிவ","sb.e3":"குறுயிழை","sb.c0":"தளர்வான (ஏரியோலார்)","sb.c1":"குருத்தெலும்பு","sb.c2":"எலும்பு","sb.c3":"இரத்தம்",
  "sb.m0":"எலும்புத் தசை (வரித்தசை)","sb.m1":"மென்தசை","sb.m2":"இதயத் தசை","sb.n0":"நியூரான்","sb.n1":"நரம்புப் பசை செல்கள்","sa.0":"அடர்த்தியான ஒழுங்கான",
  "pt.skin":"தோல்","pt.bone":"எலும்புக்கூடு (எலும்பு, குருத்தெலும்பு)","pt.muscle":"எலும்புத் தசைகள்","pt.neuron":"மூளை",
  "v.ty":"திசு வகை","v.pt":"உடல் பகுதி","v.x":"திசுவின் நிறை","v.kinds":"வகைகள்",
  "t1":"{pt} ({ty}) உடல் நிறையில் சுமார் {s} %: {m} kg × {s} % = {x} kg.",
  "fn.0":"எபிதீலியம் மூடுகிறது, உட்புறப் படலமாக அமைகிறது: தட்டை செல்கள் இரத்தக் குழாய்கள், காற்றுப் பைகளிலும், கனசதுர செல்கள் சிறுநீரக நுண்குழல்களிலும், தூண் வடிவ செல்கள் இரைப்பை, குடலிலும் உள்ளன; குறுயிழை செல்கள் மூச்சுக்குழலில் சளியைத் தள்ளுகின்றன. செல்கள் அடிச்சவ்வின் மேல் நெருக்கமாக அமைந்துள்ளன.",
  "fn.1":"இணைப்புத் திசு இணைக்கிறது, தாங்குகிறது: தோலின் கீழ் தளர்வான (ஏரியோலார்) திசு, அடர்த்தியான தசைநாண்கள், தசைநார்கள், காது மற்றும் மூட்டுகளில் குருத்தெலும்பு, கால்சியம் கடின அணியுடன் எலும்பு, திரவ இணைப்புத் திசுவான இரத்தம். அதன் செல்கள் அவை சுரக்கும் அணியில் பரவி இருக்கும்.",
  "fn.2":"தசை இழைகள் சுருங்குகின்றன: எலும்புத் தசைகள் (வரித்தசை) நம் விருப்பப்படி எலும்புகளை நகர்த்துகின்றன, குடல் சுவரின் மென்தசை தானாகவே இயங்குகிறது, இதயத் தசை வரித்தசை, கிளைத்தது, வாழ்நாள் முழுதும் இயங்குகிறது.",
  "fn.3":"நரம்புத் திசு செய்திகளைக் கடத்துகிறது: நியூரான்கள் தூண்டல்களை அனுப்பும் கிளர்வுறும் செல்கள்; நரம்புத் திசுவின் கனஅளவில் பாதிக்கு மேல் உள்ள நரம்புப் பசை செல்கள் அவற்றைத் தாங்கிப் பாதுகாக்கின்றன.",
  "t3.skin":"சிறிய வெட்டுக்காயம் குணமாகிறது, ஏனெனில் தோலின் வெளிப்படலம் (அடுக்கு தட்டை எபிதீலியம்) கீழிருந்து தொடர்ந்து புதுப்பிக்கப்படுகிறது. காயத்தைச் சுத்தமாக, மூடி வையுங்கள்; ஆழமான காயத்துக்கு மருத்துவரைப் பாருங்கள்.",
  "t3.bone":"விளையாட்டுத் திடலில் முழங்கால் இணைப்புத் திசுவைச் சார்ந்துள்ளது: எலும்பு வலிமை தருகிறது, வழுவழுப்பான குருத்தெலும்பு மூட்டுப் பரப்புகளை மூடுகிறது, தசைநார்கள் எலும்பை எலும்புடன் இணைக்கின்றன. குருத்தெலும்பில் இரத்தக் குழாய்கள் இல்லை, எனவே அது மெதுவாகக் குணமாகிறது.",
  "t3.muscle":"உடற்பயிற்சிக் கூடத்தில் எலும்புத் தசை இழைகள் சுருங்கி எலும்புகளை இழுக்கின்றன; தொடர்ந்த பயிற்சியால் இழைகள் தடிக்கின்றன. இதயம் (இதயத் தசை), குடல் (மென்தசை) நம் கட்டுப்பாடின்றி இயங்குகின்றன.",
  "t3.neuron":"நீங்கள் படிக்கும்போது மூளையின் நியூரான்கள் தூண்டல்களைக் கடத்துகின்றன. மூளை உடல் நிறையில் சுமார் 2 % மட்டுமே, ஆனால் ஓய்வில் உடலின் ஆற்றலில் சுமார் 20 % பயன்படுத்துகிறது.",
  "t4":"கேளுங்கள்: தோல் சில நாட்களில் காயத்தைக் குணப்படுத்துவது ஏன், ஆனால் பெரும்பாலான நியூரான்கள் மீண்டும் உருவாவதில்லை ஏன்? இரைப்பைச் சுவரில் எந்தத் திசு இருக்கும்?",
  "c.set.skin":"சமையலறை: சிறு காயம் ஆறுகிறது","c.set.bone":"விளையாட்டுத் திடல்: முழங்கால்","c.set.muscle":"உடற்பயிற்சிக் கூடம்: இயங்கும் தசைகள்","c.set.neuron":"பள்ளி: புத்தகம் படித்தல்",
  "c.micro":"நுண்ணோக்கியில்","c.share":"உடல் நிறையில் பங்கு","c.typ":"வழக்கமான பங்கு (பெரியவர்)","c.t.muscle":"எலும்புத் தசைகள்","c.t.bone":"எலும்புக்கூடு","c.t.skin":"தோல்","c.t.blood":"இரத்தம்","c.t.brain":"மூளை",
  "c.now":"இப்போது {s} %","c.calc":"{m} kg × {s} % = {x} kg","c.note":"தோராய மதிப்புகள்; ஆளுக்கு ஆள் மாறும்",
  "q1":"பலகையில்: {m} kg நபர். உடல் நிறையில் சுமார் {s} % {pt} ({ty}). அதன் நிறை என்ன?",
  "q2":"திரவ இணைப்புத் திசுவான இரத்தம் உடல் நிறையில் சுமார் 7 %. {m} kg நபரின் இரத்த நிறையையும் கனஅளவையும் காண்க (அடர்த்தி ≈ 1.06 kg/L).",
  "s2b":"கனஅளவு = {b} ÷ 1.06 ≈ {v} L","a2":"{b} kg ≈ {v} L",
  "q3":"இந்தப் பகுதியை எந்தத் திசு உருவாக்குகிறது அல்லது மூடுகிறது: {st}?",
  "s3a":"நான்கு அடிப்படைத் திசுக்களில் எது? {ty}","s3b":"எந்த வகை? {k}",
  "st.0":"தசையை எலும்புடன் இணைக்கும் தசைநாண்","st.1":"வெளிக்காது (செவிமடல்)","st.2":"இரத்தக் குழாய்கள், காற்றுப் பைகளின் உட்படலம்","st.3":"சிறுநீரக நுண்குழல்களின் உட்படலம்","st.4":"இரைப்பை, குடலின் உட்படலம்","st.5":"மூச்சுக்குழலின் உட்படலம்","st.6":"இதயச் சுவர்","st.7":"குடல் சுவர் (உணவை முன்னே தள்ளுகிறது)",
  "q4":"ஒரு நரம்புத் தூண்டல் கால் விரலிலிருந்து தண்டுவடம் வரை {L} m தொலைவை {v} m/s வேகத்தில் கடக்கிறது. எத்தனை மில்லிவினாடிகள் ஆகும்?"
 },
 kn:{
  "sw.s.skin":"ಅಡುಗೆಮನೆಯಲ್ಲಿ ನಿಮ್ಮ ಬೆರಳಿಗೆ ಸಣ್ಣ ಗಾಯವಾಗುತ್ತದೆ, ಕೆಲವು ದಿನಗಳಲ್ಲಿ ಅದು ವಾಸಿಯಾಗುತ್ತದೆ.","sw.s.bone":"ಆಟದ ಮೈದಾನದಲ್ಲಿ ಚೆಂಡನ್ನು ಒದೆಯಲು ನೀವು ಮೊಣಕಾಲು ಬಗ್ಗಿಸುತ್ತೀರಿ.","sw.s.muscle":"ವ್ಯಾಯಾಮಶಾಲೆಯಲ್ಲಿ ನೀವು ಒಂದು ತೂಕ ಎತ್ತುತ್ತೀರಿ.","sw.s.neuron":"ಶಾಲೆಯಲ್ಲಿ ನೀವು ಒಂದು ಪುಸ್ತಕ ಓದುತ್ತೀರಿ.","sw.mass":"ಇಲ್ಲಿ ದೇಹದ ರಾಶಿ {m} kg (ಕಿಲೋಗ್ರಾಂ).","sw.idea":"ಒಂದೇ ಕೆಲಸ ಮಾಡುವ ಒಂದೇ ರೀತಿಯ ಕೋಶಗಳ ಗುಂಪೇ <b>ಅಂಗಾಂಶ</b>. ಪ್ರಾಣಿಗಳಲ್ಲಿ ನಾಲ್ಕು ಬಗೆಗಳಿವೆ: <b>ಮುಚ್ಚುವುದು</b> (ಅನುಲೇಪಕ), <b>ಜೋಡಿಸಿ ಆಧಾರ ಕೊಡುವುದು</b> (ಸಂಯೋಜಕ), <b>ಚಲಿಸುವಂತೆ ಮಾಡುವುದು</b> (ಸ್ನಾಯು) ಮತ್ತು <b>ಸಂದೇಶ ಒಯ್ಯುವುದು</b> (ನರ).","sw.shows":"ಈ ಉದಾಹರಣೆಯಲ್ಲಿ ಕಾಣುವುದು: <b>{ty}</b>.","sw.ty0":"ಇದು ದೇಹವನ್ನು ಮುಚ್ಚುತ್ತದೆ ಮತ್ತು ಒಳಪದರವಾಗಿಯೂ ಇರುತ್ತದೆ.","sw.ty1":"ಇದು ದೇಹದ ಭಾಗಗಳನ್ನು ಜೋಡಿಸಿ ಆಧಾರ ಕೊಡುತ್ತದೆ.","sw.ty2":"ಇದು ಗಿಡ್ಡವಾಗಿ (ಸಂಕುಚಿಸಿ) ದೇಹವನ್ನು ಚಲಿಸುತ್ತದೆ.","sw.ty3":"ಇದು ದೇಹದ ತುಂಬಾ ಸಂದೇಶಗಳನ್ನು ಒಯ್ಯುತ್ತದೆ.","sw.kinds":"ಕಾಣುವ ಬಗೆಗಳು: {kinds}.","sw.share":"{pt}: ದೇಹದ ರಾಶಿಯ ಸುಮಾರು {s} %. {m} × {s} ÷ 100 = <b>{x} kg</b>.","sw.f.skin":"ಚರ್ಮ ಕೆಳಗಿನಿಂದ ಸದಾ ಹೊಸದಾಗುತ್ತಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ಗಾಯ ವಾಸಿಯಾಗುತ್ತದೆ. ಅದನ್ನು ಸ್ವಚ್ಛವಾಗಿ, ಮುಚ್ಚಿ ಇಡಿ; ಆಳವಾದ ಗಾಯವಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.f.bone":"ಕೀಲನ್ನು ನಯವಾದ ಮೃದ್ವಸ್ಥಿ ಮುಚ್ಚುತ್ತದೆ, ಅಸ್ಥಿರಜ್ಜುಗಳು ಒಂದು ಮೂಳೆಯನ್ನು ಇನ್ನೊಂದಕ್ಕೆ ಕಟ್ಟುತ್ತವೆ.","sw.f.muscle":"ವ್ಯಾಯಾಮ ಸ್ನಾಯು ತಂತುಗಳನ್ನು ದಪ್ಪವಾಗಿಸುತ್ತದೆ. ಹೃದಯ ಮತ್ತು ಕರುಳಿನ ಸ್ನಾಯುಗಳು ನೀವು ಬಯಸದೆಯೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ.","sw.f.neuron":"ಮಿದುಳು ನಿಮ್ಮ ರಾಶಿಯ ಸುಮಾರು 2 % ಮಾತ್ರ, ಆದರೆ ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ನಿಮ್ಮ ಶಕ್ತಿಯ ಸುಮಾರು 20 % ಬಳಸುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ದೇಹದ ರಾಶಿಯಲ್ಲಿ ಪಾಲು\" ಸ್ಲೈಡರ್ ಅನ್ನು ಸರಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಪಟ್ಟಿ ಮತ್ತು ಅದರ kg ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ. (ನಿಜವಾದ ಪಾಲುಗಳು ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬದಲಾಗುತ್ತವೆ.)",
  "g1t1":"9ನೇ ತರಗತಿ ನೋಟ, ನಾಲ್ಕು ಪ್ರಾಣಿ ಅಂಗಾಂಶಗಳು: ಹೊದಿಕೆ ಅಂಗಾಂಶ ಮುಚ್ಚುತ್ತದೆ, ಒಳಪದರವಾಗುತ್ತದೆ (ಚರ್ಮ, ಬಾಯಿಯ ಒಳಭಾಗ); ಸಂಯೋಜಕ ಅಂಗಾಂಶ ಜೋಡಿಸಿ ಆಧಾರ ಕೊಡುತ್ತದೆ (ಮೂಳೆ, ಮೃದ್ವಸ್ಥಿ, ಸ್ನಾಯುರಜ್ಜು, ಅಸ್ಥಿರಜ್ಜು, ರಕ್ತ ಒಂದು ದ್ರವ ಸಂಯೋಜಕ ಅಂಗಾಂಶ); ಸ್ನಾಯು ಅಂಗಾಂಶ ಚಲನೆ ಕೊಡುತ್ತದೆ (ಕೈಕಾಲಿನಲ್ಲಿ ರೇಖಿತ, ಅನ್ನನಾಳದಲ್ಲಿ ನಯ, ಹೃದಯದಲ್ಲಿ ಹೃದಯ ಸ್ನಾಯು); ನರ ಅಂಗಾಂಶ ಸಂದೇಶ ಒಯ್ಯುತ್ತದೆ (ನರಕೋಶಗಳು).","g1t2":"ಸಂಘಟನೆಯ ಮಟ್ಟಗಳು: ಜೀವಕೋಶ → ಅಂಗಾಂಶ → ಅಂಗ → ಅಂಗವ್ಯೂಹ → ಜೀವಿ. ಉದಾಹರಣೆಗೆ ಸ್ನಾಯು ಜೀವಕೋಶಗಳು ಹೃದಯ ಸ್ನಾಯು ಅಂಗಾಂಶ ರಚಿಸುತ್ತವೆ, ಅದು ಇತರ ಅಂಗಾಂಶಗಳೊಂದಿಗೆ ಹೃದಯವಾಗುತ್ತದೆ, ಇದು ಮನುಷ್ಯನ ರಕ್ತಪರಿಚಲನಾ ವ್ಯೂಹದ ಭಾಗ.","g1q":"ಯಾವ ಪ್ರಾಣಿ ಅಂಗಾಂಶ? {x}","g1i.skin":"ಚರ್ಮದ ಹೊರಪದರ","g1i.blood":"ರಕ್ತ","g1i.bone":"ಮೂಳೆ","g1i.bic":"ತೋಳು ಮಡಿಸುವ ದ್ವಿಶಿರ ಸ್ನಾಯು","g1i.heart":"ಹೃದಯದ ಗೋಡೆ","g1i.stom":"ಆಹಾರ ಕಲಕುವ ಜಠರದ ಗೋಡೆ","g1i.neu":"ಮಿದುಳಿಗೆ ಸಂದೇಶ ಒಯ್ಯುವ ಉದ್ದ ಜೀವಕೋಶ","g1s1":"ಕೇಳಿ: ಇದು ಮುಚ್ಚುತ್ತದೆಯೇ, ಜೋಡಿಸುತ್ತದೆಯೇ, ಚಲಿಸುತ್ತದೆಯೇ, ಸಂದೇಶ ಒಯ್ಯುತ್ತದೆಯೇ?","g1s2":"ಸ್ನಾಯುವಾದರೆ: ನಮ್ಮ ನಿಯಂತ್ರಣದಲ್ಲಿದೆಯೇ, ಎಲ್ಲಿದೆ?","g1a.skin":"ಹೊದಿಕೆ ಅಂಗಾಂಶ","g1a.blood":"ಸಂಯೋಜಕ ಅಂಗಾಂಶ (ದ್ರವ)","g1a.bone":"ಸಂಯೋಜಕ ಅಂಗಾಂಶ","g1a.bic":"ರೇಖಿತ (ಐಚ್ಛಿಕ) ಸ್ನಾಯು","g1a.heart":"ಹೃದಯ ಸ್ನಾಯು","g1a.stom":"ನಯ (ಅನೈಚ್ಛಿಕ) ಸ್ನಾಯು","g1a.neu":"ನರ ಅಂಗಾಂಶ (ನರಕೋಶ)","g2q":"ಚಿಕ್ಕದರಿಂದ ದೊಡ್ಡದಕ್ಕೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: ಅಂಗವ್ಯೂಹ, ಜೀವಕೋಶ, ಜೀವಿ, ಅಂಗಾಂಶ, ಅಂಗ.","g2s1":"ಅತಿ ಚಿಕ್ಕ ಜೀವ ಘಟಕ ಜೀವಕೋಶದಿಂದ ಆರಂಭಿಸಿ","g2s2":"ಒಂದೇ ರೀತಿಯ ಜೀವಕೋಶಗಳು ಅಂಗಾಂಶ; ಅಂಗಾಂಶಗಳು ಅಂಗ; ಅಂಗಗಳು ಒಟ್ಟಾಗಿ ವ್ಯೂಹವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ","g2a":"ಜೀವಕೋಶ → ಅಂಗಾಂಶ → ಅಂಗ → ಅಂಗವ್ಯೂಹ → ಜೀವಿ",
  "dt1":"ಉಪಕಲಾ ಅಂಗಾಂಶದ ಬಗೆಗಳು: ಸರಳ (ಒಂದೇ ಪದರ) — ಚಪ್ಪಟೆ (ವಾಯುಕೋಶಗಳು, ರಕ್ತನಾಳದ ಗೋಡೆಗಳು), ಘನಾಕಾರ (ಮೂತ್ರಪಿಂಡ ನಳಿಕೆಗಳು, ಗ್ರಂಥಿ ನಾಳಗಳು), ಸ್ತಂಭಾಕಾರ (ಜಠರ, ಕರುಳಿನ ಒಳಪದರ, ಹೆಚ್ಚಾಗಿ ಸೂಕ್ಷ್ಮಾಂಕುರಗಳೊಂದಿಗೆ), ಸೀಲಿಯಾಯುಕ್ತ (ಶ್ವಾಸನಾಳ, ಅಂಡನಾಳ); ಸಂಯುಕ್ತ (ಹಲವು ಪದರಗಳು) — ಚರ್ಮ, ಬಾಯಿ, ಸವೆತದಿಂದ ರಕ್ಷಣೆ. ಗ್ರಂಥಿಗಳು ಉಪಕಲೆಯೇ: ಬಹಿಃಸ್ರಾವಿ (ನಾಳಗಳೊಂದಿಗೆ), ಅಂತಃಸ್ರಾವಿ (ನಾಳರಹಿತ). ಕೋಶಗಳು ಬಿಗಿ, ಅಂಟುವ, ಅಂತರ ಸಂಧಿಗಳಿಂದ ಜೋಡಣೆಯಾಗಿವೆ.","dt2":"ನರ ಅಂಗಾಂಶದಲ್ಲಿ ಪ್ರಚೋದನೆ ಸಾಗಿಸುವ ನರಕೋಶಗಳು ಮತ್ತು ಅವುಗಳಿಗೆ ಆಧಾರ, ಪೋಷಣೆ, ರಕ್ಷಣೆ ಕೊಡುವ ನ್ಯೂರೋಗ್ಲಿಯಾ ಇವೆ. ನಮ್ಮ ದೇಹದ ನರ ಅಂಗಾಂಶದ ಗಾತ್ರದ ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ನ್ಯೂರೋಗ್ಲಿಯಾ.","qz1":"{x} ಯಾವ ಉಪಕಲೆಯಿಂದ ಆವರಿಸಿದೆ?","sz1":"ಕೆಲಸ ಯೋಚಿಸಿ: ಪಸರಣಕ್ಕೆ ತೆಳು, ಸ್ರಾವ ಮತ್ತು ಹೀರಿಕೆಗೆ ಘನಾಕಾರ, ಹೀರಿಕೆಗೆ ಎತ್ತರದ, ಲೋಳೆ ಸರಿಸಲು ಸೀಲಿಯಾ, ರಕ್ಷಣೆಗೆ ಹಲವು ಪದರ.","qz1.k0":"ಶ್ವಾಸಕೋಶದ ವಾಯುಕೋಶಗಳು","qz1.a0":"ಸರಳ ಚಪ್ಪಟೆ ಉಪಕಲೆ","qz1.k1":"ಮೂತ್ರಪಿಂಡದ ನಳಿಕೆಗಳು","qz1.a1":"ಸರಳ ಘನಾಕಾರ ಉಪಕಲೆ","qz1.k2":"ಸಣ್ಣ ಕರುಳು","qz1.a2":"ಸೂಕ್ಷ್ಮಾಂಕುರಗಳಿರುವ ಸರಳ ಸ್ತಂಭಾಕಾರ ಉಪಕಲೆ","qz1.k3":"ಶ್ವಾಸನಾಳ","qz1.a3":"ಸೀಲಿಯಾಯುಕ್ತ ಸ್ತಂಭಾಕಾರ ಉಪಕಲೆ","qz1.k4":"ಚರ್ಮದ ಹೊರಮೈ","qz1.a4":"ಸಂಯುಕ್ತ (ಪದರೀಕೃತ ಚಪ್ಪಟೆ) ಉಪಕಲೆ","qz2":"ನರಕೋಶವೇ, ನ್ಯೂರೋಗ್ಲಿಯಾವೇ? {x}","sz2":"ನರಕೋಶಗಳು ಸಂದೇಶ ಸಾಗಿಸುತ್ತವೆ; ನ್ಯೂರೋಗ್ಲಿಯಾ ಅವುಗಳನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತದೆ.","qz2.k0":"ನರ ಪ್ರಚೋದನೆ ಸಾಗಿಸುತ್ತದೆ","qz2.a0":"ನರಕೋಶ","qz2.k1":"ನರಕೋಶಗಳಿಗೆ ಆಧಾರ, ರಕ್ಷಣೆ ಕೊಡುತ್ತದೆ","qz2.a1":"ನ್ಯೂರೋಗ್ಲಿಯಾ","qz2.k2":"ನರ ಅಂಗಾಂಶದ ಗಾತ್ರದ ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚು ಇದೆ","qz2.a2":"ನ್ಯೂರೋಗ್ಲಿಯಾ","qz2.k3":"ಡೆಂಡ್ರೈಟ್‌ಗಳು ಮತ್ತು ಆಕ್ಸಾನ್ ಇವೆ","qz2.a3":"ನರಕೋಶ",
  "name":"ಪ್ರಾಣಿ ಅಂಗಾಂಶಗಳು ಮತ್ತು ದೇಹದ ಸಂಘಟನೆ",
  "fsub":"x = ಅಂಗಾಂಶದ ರಾಶಿ, m = ದೇಹದ ರಾಶಿ, s = ಪಾಲು (%). ನಾಲ್ಕು ಮೂಲ ಅಂಗಾಂಶಗಳು (ಅನುಲೇಪಕ, ಸಂಯೋಜಕ, ಸ್ನಾಯು, ನರ) ಪ್ರತಿ ಅಂಗವನ್ನು ರಚಿಸುತ್ತವೆ; ಪಾಲು = ದೇಹದ ರಾಶಿಯ ಭಾಗ",
  "idea":"ಒಂದೇ ಕಾರ್ಯ ಮಾಡುವ ಸಮಾನ ಜೀವಕೋಶಗಳ ಗುಂಪೇ ಅಂಗಾಂಶ. ಪ್ರಾಣಿಗಳಲ್ಲಿ ನಾಲ್ಕು ಮೂಲ ಅಂಗಾಂಶಗಳಿವೆ: ಅನುಲೇಪಕ ಅಂಗಾಂಶ ಮುಚ್ಚುತ್ತದೆ, ಒಳಪದರವಾಗುತ್ತದೆ; ಸಂಯೋಜಕ ಅಂಗಾಂಶ ಜೋಡಿಸುತ್ತದೆ, ಆಧಾರ ನೀಡುತ್ತದೆ (ಮೂಳೆ, ಮೃದ್ವಸ್ಥಿ, ರಕ್ತ); ಸ್ನಾಯು ಅಂಗಾಂಶ ಸಂಕುಚಿಸುತ್ತದೆ; ನರ ಅಂಗಾಂಶ ಸಂದೇಶ ಸಾಗಿಸುತ್ತದೆ. ಹಲವು ಅಂಗಾಂಶಗಳಿಂದ ಅಂಗಗಳು, ಅಂಗಗಳಿಂದ ಅಂಗವ್ಯೂಹಗಳು ರೂಪುಗೊಳ್ಳುತ್ತವೆ; ಎರೆಹುಳು, ಜಿರಳೆ, ಕಪ್ಪೆಯಲ್ಲಿ ಇದನ್ನು ಕಾಣಬಹುದು.",
  "p.m":"ದೇಹದ ರಾಶಿ","p.s":"ದೇಹದ ರಾಶಿಯಲ್ಲಿ ಪಾಲು",
  "ex.skin":"🩹 ಚರ್ಮ: ಗುಣವಾಗುವ ಗಾಯ","ex.bone":"🦴 ಮೊಣಕಾಲಿನಲ್ಲಿ ಮೂಳೆ ಮತ್ತು ಮೃದ್ವಸ್ಥಿ","ex.muscle":"💪 ವ್ಯಾಯಾಮ ಶಾಲೆಯಲ್ಲಿ ಸ್ನಾಯುಗಳ ವಿಧಗಳು","ex.neuron":"🧠 ಓದುವಾಗ ನರಕೋಶಗಳು",
  "ty.0":"ಅನುಲೇಪಕ ಅಂಗಾಂಶ","ty.1":"ಸಂಯೋಜಕ ಅಂಗಾಂಶ","ty.2":"ಸ್ನಾಯು ಅಂಗಾಂಶ","ty.3":"ನರ ಅಂಗಾಂಶ",
  "sb.e0":"ಶಲ್ಕ (ಚಪ್ಪಟೆ)","sb.e1":"ಘನಾಕೃತಿ","sb.e2":"ಸ್ತಂಭಾಕೃತಿ","sb.e3":"ರೋಮಸಹಿತ","sb.c0":"ಸಡಿಲ (ಏರಿಯೋಲಾರ್)","sb.c1":"ಮೃದ್ವಸ್ಥಿ","sb.c2":"ಮೂಳೆ","sb.c3":"ರಕ್ತ",
  "sb.m0":"ಅಸ್ಥಿ ಸ್ನಾಯು (ರೇಖಿತ)","sb.m1":"ನಯ ಸ್ನಾಯು","sb.m2":"ಹೃದಯ ಸ್ನಾಯು","sb.n0":"ನರಕೋಶ","sb.n1":"ನರಬಂಧ ಕೋಶಗಳು","sa.0":"ದಟ್ಟ ನಿಯತ",
  "pt.skin":"ಚರ್ಮ","pt.bone":"ಅಸ್ಥಿಪಂಜರ (ಮೂಳೆ ಮತ್ತು ಮೃದ್ವಸ್ಥಿ)","pt.muscle":"ಅಸ್ಥಿ ಸ್ನಾಯುಗಳು","pt.neuron":"ಮಿದುಳು",
  "v.ty":"ಅಂಗಾಂಶದ ವಿಧ","v.pt":"ದೇಹದ ಭಾಗ","v.x":"ಅಂಗಾಂಶದ ರಾಶಿ","v.kinds":"ವಿಧಗಳು",
  "t1":"{pt} ({ty}) ದೇಹದ ರಾಶಿಯ ಸುಮಾರು {s} %: {m} kg × {s} % = {x} kg.",
  "fn.0":"ಅನುಲೇಪಕ ಅಂಗಾಂಶ ಮುಚ್ಚುತ್ತದೆ, ಒಳಪದರವಾಗುತ್ತದೆ: ಚಪ್ಪಟೆ ಶಲ್ಕ ಕೋಶಗಳು ರಕ್ತನಾಳ ಮತ್ತು ವಾಯುಕೋಶಗಳಲ್ಲಿ, ಘನಾಕೃತಿ ಕೋಶಗಳು ಮೂತ್ರಪಿಂಡ ನಳಿಕೆಗಳಲ್ಲಿ, ಸ್ತಂಭಾಕೃತಿ ಕೋಶಗಳು ಜಠರ ಮತ್ತು ಕರುಳಿನಲ್ಲಿ ಇರುತ್ತವೆ; ರೋಮಸಹಿತ ಕೋಶಗಳು ಶ್ವಾಸನಾಳದಲ್ಲಿ ಲೋಳೆಯನ್ನು ತಳ್ಳುತ್ತವೆ. ಕೋಶಗಳು ಆಧಾರ ಪೊರೆಯ ಮೇಲೆ ಹತ್ತಿರ ಹತ್ತಿರ ಇರುತ್ತವೆ.",
  "fn.1":"ಸಂಯೋಜಕ ಅಂಗಾಂಶ ಜೋಡಿಸುತ್ತದೆ, ಆಧಾರ ನೀಡುತ್ತದೆ: ಚರ್ಮದ ಕೆಳಗೆ ಸಡಿಲ (ಏರಿಯೋಲಾರ್) ಅಂಗಾಂಶ, ದಟ್ಟ ಸ್ನಾಯುರಜ್ಜುಗಳು ಮತ್ತು ಅಸ್ಥಿರಜ್ಜುಗಳು, ಕಿವಿ ಮತ್ತು ಕೀಲುಗಳಲ್ಲಿ ಮೃದ್ವಸ್ಥಿ, ಕ್ಯಾಲ್ಸಿಯಂನ ಗಟ್ಟಿ ಮಾತೃಕೆಯ ಮೂಳೆ, ಮತ್ತು ದ್ರವ ಸಂಯೋಜಕ ಅಂಗಾಂಶವಾದ ರಕ್ತ. ಇದರ ಕೋಶಗಳು ತಾವೇ ಸ್ರವಿಸಿದ ಮಾತೃಕೆಯಲ್ಲಿ ಹರಡಿರುತ್ತವೆ.",
  "fn.2":"ಸ್ನಾಯು ತಂತುಗಳು ಸಂಕುಚಿಸುತ್ತವೆ: ಅಸ್ಥಿ (ರೇಖಿತ) ಸ್ನಾಯುಗಳು ನಮ್ಮ ಇಚ್ಛೆಯಂತೆ ಮೂಳೆಗಳನ್ನು ಚಲಿಸುತ್ತವೆ, ಕರುಳಿನ ಗೋಡೆಯ ನಯ ಸ್ನಾಯು ತಾನೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಹೃದಯ ಸ್ನಾಯು ರೇಖಿತ, ಕವಲೊಡೆದದ್ದು ಮತ್ತು ಜೀವನವಿಡೀ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "fn.3":"ನರ ಅಂಗಾಂಶ ಸಂದೇಶ ಸಾಗಿಸುತ್ತದೆ: ನರಕೋಶಗಳು ಆವೇಗಗಳನ್ನು ಕಳುಹಿಸುವ ಉದ್ರೇಕಶೀಲ ಕೋಶಗಳು; ನರ ಅಂಗಾಂಶದ ಗಾತ್ರದ ಅರ್ಧಕ್ಕಿಂತ ಹೆಚ್ಚಿರುವ ನರಬಂಧ ಕೋಶಗಳು ಅವಕ್ಕೆ ಆಧಾರ ಮತ್ತು ರಕ್ಷಣೆ ನೀಡುತ್ತವೆ.",
  "t3.skin":"ಸಣ್ಣ ಗಾಯ ಗುಣವಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಚರ್ಮದ ಹೊರಪದರ (ಬಹುಸ್ತರ ಶಲ್ಕ ಅನುಲೇಪಕ) ಕೆಳಗಿನಿಂದ ನಿರಂತರ ಹೊಸದಾಗುತ್ತದೆ. ಗಾಯವನ್ನು ಸ್ವಚ್ಛವಾಗಿ, ಮುಚ್ಚಿ ಇಡಿ; ಆಳವಾದ ಗಾಯಕ್ಕೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "t3.bone":"ಆಟದ ಮೈದಾನದಲ್ಲಿ ಮೊಣಕಾಲು ಸಂಯೋಜಕ ಅಂಗಾಂಶವನ್ನು ಅವಲಂಬಿಸಿದೆ: ಮೂಳೆ ಬಲ ನೀಡುತ್ತದೆ, ನಯವಾದ ಮೃದ್ವಸ್ಥಿ ಕೀಲಿನ ಮೇಲ್ಮೈಗಳನ್ನು ಮುಚ್ಚುತ್ತದೆ, ಅಸ್ಥಿರಜ್ಜುಗಳು ಮೂಳೆಯನ್ನು ಮೂಳೆಗೆ ಕಟ್ಟುತ್ತವೆ. ಮೃದ್ವಸ್ಥಿಯಲ್ಲಿ ರಕ್ತನಾಳಗಳಿಲ್ಲ, ಹಾಗಾಗಿ ಅದು ನಿಧಾನವಾಗಿ ಗುಣವಾಗುತ್ತದೆ.",
  "t3.muscle":"ವ್ಯಾಯಾಮ ಶಾಲೆಯಲ್ಲಿ ಅಸ್ಥಿ ಸ್ನಾಯು ತಂತುಗಳು ಮೊಟಕಾಗಿ ಮೂಳೆಗಳನ್ನು ಎಳೆಯುತ್ತವೆ; ನಿಯಮಿತ ವ್ಯಾಯಾಮದಿಂದ ತಂತುಗಳು ದಪ್ಪವಾಗುತ್ತವೆ. ಹೃದಯ (ಹೃದಯ ಸ್ನಾಯು) ಮತ್ತು ಕರುಳು (ನಯ ಸ್ನಾಯು) ನಮ್ಮ ನಿಯಂತ್ರಣವಿಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "t3.neuron":"ನೀವು ಓದುವಾಗ ಮಿದುಳಿನ ನರಕೋಶಗಳು ಆವೇಗಗಳನ್ನು ಸಾಗಿಸುತ್ತವೆ. ಮಿದುಳು ದೇಹದ ರಾಶಿಯ ಸುಮಾರು 2 % ಮಾತ್ರ, ಆದರೆ ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ದೇಹದ ಶಕ್ತಿಯ ಸುಮಾರು 20 % ಬಳಸುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಚರ್ಮ ಕೆಲವೇ ದಿನಗಳಲ್ಲಿ ಗಾಯ ಏಕೆ ಗುಣಪಡಿಸುತ್ತದೆ, ಆದರೆ ಹೆಚ್ಚಿನ ನರಕೋಶಗಳು ಮತ್ತೆ ಏಕೆ ಹುಟ್ಟುವುದಿಲ್ಲ? ಜಠರದ ಗೋಡೆಯಲ್ಲಿ ಯಾವ ಅಂಗಾಂಶ ಇರುತ್ತದೆ?",
  "c.set.skin":"ಅಡುಗೆಮನೆ: ಸಣ್ಣ ಗಾಯ ಗುಣವಾಗುತ್ತಿದೆ","c.set.bone":"ಆಟದ ಮೈದಾನ: ಮೊಣಕಾಲು","c.set.muscle":"ವ್ಯಾಯಾಮ ಶಾಲೆ: ಕೆಲಸದಲ್ಲಿ ಸ್ನಾಯುಗಳು","c.set.neuron":"ಶಾಲೆ: ಪುಸ್ತಕ ಓದುವುದು",
  "c.micro":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ","c.share":"ದೇಹದ ರಾಶಿಯಲ್ಲಿ ಪಾಲು","c.typ":"ಸಾಮಾನ್ಯ ಪಾಲು (ವಯಸ್ಕ)","c.t.muscle":"ಅಸ್ಥಿ ಸ್ನಾಯುಗಳು","c.t.bone":"ಅಸ್ಥಿಪಂಜರ","c.t.skin":"ಚರ್ಮ","c.t.blood":"ರಕ್ತ","c.t.brain":"ಮಿದುಳು",
  "c.now":"ಈಗ {s} %","c.calc":"{m} kg × {s} % = {x} kg","c.note":"ಅಂದಾಜು ಮೌಲ್ಯಗಳು; ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬದಲಾಗುತ್ತವೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ವ್ಯಕ್ತಿ. ದೇಹದ ರಾಶಿಯ ಸುಮಾರು {s} % {pt} ({ty}). ಅದರ ರಾಶಿ ಎಷ್ಟು?",
  "q2":"ದ್ರವ ಸಂಯೋಜಕ ಅಂಗಾಂಶವಾದ ರಕ್ತ ದೇಹದ ರಾಶಿಯ ಸುಮಾರು 7 %. {m} kg ವ್ಯಕ್ತಿಯ ರಕ್ತದ ರಾಶಿ ಮತ್ತು ಗಾತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ (ಸಾಂದ್ರತೆ ≈ 1.06 kg/L).",
  "s2b":"ಗಾತ್ರ = {b} ÷ 1.06 ≈ {v} L","a2":"{b} kg ≈ {v} L",
  "q3":"ಈ ಭಾಗವನ್ನು ಯಾವ ಅಂಗಾಂಶ ರಚಿಸುತ್ತದೆ ಅಥವಾ ಮುಚ್ಚುತ್ತದೆ: {st}?",
  "s3a":"ನಾಲ್ಕು ಮೂಲ ಅಂಗಾಂಶಗಳಲ್ಲಿ ಯಾವುದು? {ty}","s3b":"ಯಾವ ವಿಧ? {k}",
  "st.0":"ಸ್ನಾಯುವನ್ನು ಮೂಳೆಗೆ ಜೋಡಿಸುವ ಸ್ನಾಯುರಜ್ಜು","st.1":"ಹೊರಕಿವಿ (ಕಿವಿಯ ಹಾಲೆ)","st.2":"ರಕ್ತನಾಳ ಮತ್ತು ವಾಯುಕೋಶಗಳ ಒಳಪದರ","st.3":"ಮೂತ್ರಪಿಂಡ ನಳಿಕೆಗಳ ಒಳಪದರ","st.4":"ಜಠರ ಮತ್ತು ಕರುಳಿನ ಒಳಪದರ","st.5":"ಶ್ವಾಸನಾಳದ ಒಳಪದರ","st.6":"ಹೃದಯದ ಗೋಡೆ","st.7":"ಕರುಳಿನ ಗೋಡೆ (ಆಹಾರವನ್ನು ಮುಂದೆ ತಳ್ಳುತ್ತದೆ)",
  "q4":"ಒಂದು ನರ ಆವೇಗ ಕಾಲ್ಬೆರಳಿನಿಂದ ಬೆನ್ನುಹುರಿಯವರೆಗೆ {L} m ದೂರವನ್ನು {v} m/s ವೇಗದಲ್ಲಿ ಸಾಗುತ್ತದೆ. ಎಷ್ಟು ಮಿಲಿಸೆಕೆಂಡ್ ಬೇಕು?"
 }
},
kw:{
  en:{law:["animal tissue","epithelium","epithelial","connective tissue","muscular tissue","neural tissue","nervous tissue","areolar","squamous","cuboidal","columnar","ciliated","neuroglia","body organisation","structural organisation"],
    ex:{skin:["skin","epidermis"],bone:["cartilage","bone tissue","ligament","osteocyte"],muscle:["muscle tissue","smooth muscle","cardiac muscle","skeletal muscle","striated"],neuron:["neuroglia","neural tissue","brain tissue","neurons in the brain"]},
    param:{m:["mass"],s:["share"]},
    at:["animal tissue","epitheli","connective tissue","muscular tissue","muscle tissue","neural tissue","nervous tissue","areolar","squamous","cuboidal","columnar","ciliated","neuroglia","cartilage","smooth muscle","cardiac muscle","striated","body organisation","structural organisation"]},
  es:{law:["tejido animal","tejidos animales","epitelio","epitelial","tejido conectivo","tejido muscular","tejido nervioso","areolar","escamoso","cúbico","cilíndrico","ciliado","neuroglía"],
    ex:{skin:["piel","epidermis","un corte"],bone:["cartílago","hueso","ligamento"],muscle:["músculo liso","músculo cardíaco","músculo esquelético","estriado"],neuron:["neuroglía","neurona","tejido nervioso","encéfalo"]},
    param:{m:["masa"],s:["proporción"]},
    at:["tejido animal","tejidos animales","epiteli","tejido conectivo","tejido muscular","tejido nervioso","areolar","neuroglía","cartílago","músculo liso","músculo cardíaco","organización del cuerpo"]},
  hi:{law:["जंतु ऊतक","उपकला","संयोजी ऊतक","पेशी ऊतक","तंत्रिका ऊतक","उपास्थि","तंत्रिकाबंध"],
    ex:{skin:["त्वचा"],bone:["अस्थि","उपास्थि","हड्डी"],muscle:["पेशी ऊतक","चिकनी पेशी","हृद पेशी"],neuron:["तंत्रिका ऊतक","तंत्रिका कोशिका","मस्तिष्क"]},
    param:{m:["द्रव्यमान"],s:["अंश"]},
    at:["जंतु ऊतक","उपकला","संयोजी ऊतक","पेशी ऊतक","तंत्रिका ऊतक","उपास्थि","तंत्रिकाबंध","शल्की","स्तंभाकार","पक्ष्माभी"]},
  te:{law:["జంతు కణజాల","ఉపకళా","సంయోజక కణజాల","కండర కణజాల","నాడీ కణజాల","మృదులాస్థి","నాడీబంధ"],
    ex:{skin:["చర్మం","చర్మ"],bone:["ఎముక","మృదులాస్థి"],muscle:["కండర కణజాల","నునుపు కండర","హృదయ కండర"],neuron:["నాడీ కణజాల","నాడీకణ","మెదడు"]},
    param:{m:["ద్రవ్యరాశి"],s:["వాటా"]},
    at:["జంతు కణజాల","ఉపకళా","సంయోజక కణజాల","కండర కణజాల","నాడీ కణజాల","మృదులాస్థి","నాడీబంధ","శైలికామయ","స్తంభాకార"]},
  ta:{law:["விலங்குத் திசு","எபிதீலிய","இணைப்புத் திசு","தசைத் திசு","நரம்புத் திசு","குருத்தெலும்பு","நரம்புப் பசை"],
    ex:{skin:["தோல்"],bone:["எலும்பு","குருத்தெலும்பு"],muscle:["தசைத் திசு","மென்தசை","இதயத் தசை"],neuron:["நரம்புத் திசு","நியூரான்","மூளை"]},
    param:{m:["நிறை"],s:["பங்கு"]},
    at:["விலங்குத் திசு","எபிதீலிய","இணைப்புத் திசு","தசைத் திசு","நரம்புத் திசு","குருத்தெலும்பு","நரம்புப் பசை","குறுயிழை"]},
  kn:{law:["ಪ್ರಾಣಿ ಅಂಗಾಂಶ","ಅನುಲೇಪಕ","ಸಂಯೋಜಕ ಅಂಗಾಂಶ","ಸ್ನಾಯು ಅಂಗಾಂಶ","ನರ ಅಂಗಾಂಶ","ಮೃದ್ವಸ್ಥಿ","ನರಬಂಧ"],
    ex:{skin:["ಚರ್ಮ"],bone:["ಮೂಳೆ","ಮೃದ್ವಸ್ಥಿ"],muscle:["ಸ್ನಾಯು ಅಂಗಾಂಶ","ನಯ ಸ್ನಾಯು","ಹೃದಯ ಸ್ನಾಯು"],neuron:["ನರ ಅಂಗಾಂಶ","ನರಕೋಶ","ಮಿದುಳು"]},
    param:{m:["ರಾಶಿ"],s:["ಪಾಲು"]},
    at:["ಪ್ರಾಣಿ ಅಂಗಾಂಶ","ಅನುಲೇಪಕ","ಸಂಯೋಜಕ ಅಂಗಾಂಶ","ಸ್ನಾಯು ಅಂಗಾಂಶ","ನರ ಅಂಗಾಂಶ","ಮೃದ್ವಸ್ಥಿ","ನರಬಂಧ","ರೋಮಸಹಿತ"]}
}
});
})(window.TB);
