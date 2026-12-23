// Carbon & its Allotropes — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='carbon', tx=TB.tr(ID);
const NA=6.022e23;
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const sci=x=>{ if(!isFinite(x)||x<=0) return fmt(x); if(x<1e4&&x>=0.01) return fmt(x); let e=Math.floor(Math.log10(x)+1e-9), m=x/10**e; if(+m.toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
// the forms (drop-down shows the emoji): k = key, b = bonds per atom, h = Mohs hardness, c = conducts (0 no, 1 poorly, 2 yes, 3 very well), d = density g/cm³
const FORMS=['💎','✏️','⬡','🪨','⚽'];
const F={'💎':{k:'dia',b:4,h:'10',c:0,d:3.51},'✏️':{k:'gra',b:3,h:'1–2',c:2,d:2.26},'⬡':{k:'gph',b:3,h:'—',c:3,d:2.27},'🪨':{k:'coal',b:0,h:'2–3',c:1,d:1.35},'⚽':{k:'ful',b:3,h:'—',c:0,d:1.65}};
// diamond: a small piece of the diamond lattice (units of a/4); bonds are √3 long
const DP=[], DE=[];
for(let x=0;x<=6;x++) for(let y=0;y<=6;y++) for(let z=0;z<=6;z++){ const ev=x%2===0&&y%2===0&&z%2===0, od=x%2&&y%2&&z%2, s=x+y+z;
  if((ev&&s%4===0)||(od&&s%4===3)) DP.push([x-3,y-3,z-3]); }
for(let i=0;i<DP.length;i++) for(let j=i+1;j<DP.length;j++){ const d=Math.hypot(DP[i][0]-DP[j][0],DP[i][1]-DP[j][1],DP[i][2]-DP[j][2]); if(Math.abs(d-Math.sqrt(3))<0.01) DE.push([i,j]); }
// C₆₀: even permutations of (0, ±1, ±3φ), (±1, ±(2+φ), ±2φ), (±φ, ±2, ±(2φ+1)); bonds are 2 long
const PHI=(1+Math.sqrt(5))/2, CP=[], CE=[];
[[0,1,3*PHI],[1,2+PHI,2*PHI],[PHI,2,2*PHI+1]].forEach(b=>{ for(let s=0;s<8;s++){ const v=b.map((x,i)=>(s>>i)&1?-x:x); if(v.some((x,i)=>b[i]===0&&(s>>i)&1)) continue;
  [[0,1,2],[1,2,0],[2,0,1]].forEach(o=>CP.push([v[o[0]],v[o[1]],v[o[2]]])); } });
for(let i=0;i<CP.length;i++) for(let j=i+1;j<CP.length;j++){ const d=Math.hypot(CP[i][0]-CP[j][0],CP[i][1]-CP[j][1],CP[i][2]-CP[j][2]); if(Math.abs(d-2)<0.01) CE.push([i,j]); }
// coal: a fixed jumble (no regular pattern)
const AP=[]; for(let k=0;k<46;k++) AP.push([((k*0.618)%1),((k*0.414+0.2*Math.sin(k))%1+1)%1]);
const fname=f=>tx('f.'+F[f].k);
function proj(P,E,cx,cy,sc,ay,ax,col,c){ const ca=Math.cos(ay), sa=Math.sin(ay), cb=Math.cos(ax), sb=Math.sin(ax);
  const Q=P.map(([x,y,z])=>{ const x1=x*ca+z*sa, z1=-x*sa+z*ca, y1=y*cb-z1*sb, z2=y*sb+z1*cb; return [cx+x1*sc,cy+y1*sc,z2]; });
  c.strokeStyle=THEME.muted; c.lineWidth=2.5; c.beginPath(); E.forEach(([i,j])=>{ c.moveTo(Q[i][0],Q[i][1]); c.lineTo(Q[j][0],Q[j][1]); }); c.stroke();
  const zs=Q.map(q=>q[2]), zmin=Math.min(...zs), zr=Math.max(...zs)-zmin||1;
  Q.slice().sort((u,v)=>u[2]-v[2]).forEach(q=>{ const f=(q[2]-zmin)/zr; c.globalAlpha=0.45+0.55*f; c.fillStyle=col; c.beginPath(); c.arc(q[0],q[1],5+4*f,0,7); c.fill(); }); c.globalAlpha=1; }
function hexSheet(c,x0,y0,cols,rows,s,col,skew){ // flat honeycomb, drawn as bonds + atoms
  c.strokeStyle=col; c.lineWidth=2.5; c.beginPath(); const pts=[];
  for(let r=0;r<rows;r++) for(let q=0;q<cols;q++){ const cx=x0+q*s*1.732+(r%2)*s*0.866, cy=y0+r*s*1.5*skew;
    for(let k=0;k<6;k++){ const a1=Math.PI/6+k*Math.PI/3, a2=a1+Math.PI/3; c.moveTo(cx+s*Math.cos(a1),cy+s*Math.sin(a1)*skew); c.lineTo(cx+s*Math.cos(a2),cy+s*Math.sin(a2)*skew); if(k<2) pts.push([cx+s*Math.cos(a1),cy+s*Math.sin(a1)*skew]); } }
  c.stroke(); c.fillStyle=col; pts.forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }); }
TB.topic({
id:ID, subj:'chem', ord:27, short:"C: 💎 ✏️ ⬡ ⚽",
hint:["mass"],
route:[{re:'allotrop|graphite|graphene|fulleren|buckyball|c60|c₆₀|alótrop|grafito|grafeno|fulereno|carat|quilate', kw:'cb', s:8}],   // allotrope words beat Atom / Cycles / Alkanes / Fuels carbon words
formula:'C + O₂ → CO₂ · n = m ÷ 12',
params:{ f:{l:'p.f',choice:FORMS}, m:{l:'p.m',u:'g',min:0.001,max:1000,step:0.001,kind:'mass'} },
examples:[
  {id:'ring',set:{f:'💎',m:0.2}},
  {id:'pencil',set:{f:'✏️',m:0.12}},
  {id:'coal',set:{f:'🪨',m:1000}},
  {id:'graphene',set:{f:'⬡',m:0.001}}
],
calc(p){ const n=p.m/12, N=n*NA, co2=p.m*44/12, P=F[p.f]; return {n,N,co2,P,bonds:P.b*N/2}; },
vals(p,r,ex){ const v=[[tx('p.f'),fname(p.f)],[tx('v.n'),sci(r.n)+' '+tx('u.mol')],[tx('v.N'),sci(r.N)],[tx('v.co2'),sci(r.co2)+' g'],
    [tx('v.b'),r.P.b?String(r.P.b):tx('c.mixed')],[tx('v.c'),tx('cd.'+r.P.c)],[tx('v.h'),r.P.h]];
  if(p.f==='💎') v.push([tx('v.ct'),fmt(p.m/0.2)]); if(p.f==='⬡') v.push([tx('v.area'),sci(p.m/0.00077)+' m²']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const k=r.P.k, ms=x=>x<1?`${fmt(x*1000)} mg`:`${fmt(x)} g`, m=ms(p.m), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={m,f:fname(p.f)};
  out.push(S('ex_'+(['ring','pencil','coal','graphene'].includes(ex.id)?ex.id:'ring'))+' '+(k==='dia'?S(Math.abs(p.m-0.2)<1e-9?'onDia1':'onDiaN',Object.assign({ct:fmt(p.m/0.2)},v))+(p.m/0.2>3106?' '+S('bigDia'):''):k==='gph'?S('onGph',Object.assign({a:sci(p.m/0.00077)},v)):S('on',v)));
  out.push(S('idea'));
  out.push(S('k_'+k));
  out.push(S('atoms',{m,N:sci(r.N)}));
  out.push(S('burn',{m2:p.m<1?fmt(p.m*1000)+' mg':fmt(p.m)+' g',co2:ms(r.co2)})+(k==='coal'?' '+S('coal'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{m:fmt(p.m,3),F:fname(p.f),n:sci(r.n),N:sci(r.N)}),tx('t2.'+r.P.k),tx('t3',{m:fmt(p.m,3),co2:sci(r.co2)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.fillStyle=THEME.panel; rr(c,16,16,320,370,14); c.fill(); rr(c,352,16,592,370,14); c.fill();
  // the everyday setting
  if(ex.id==='ring'){ c.strokeStyle='#f2c230'; c.lineWidth=12; c.beginPath(); c.ellipse(176,240,70,50,0,0,7); c.stroke();
    c.fillStyle='#e3f2fd'; c.beginPath(); c.moveTo(136,170); c.lineTo(216,170); c.lineTo(236,150); c.lineTo(196,120); c.lineTo(156,120); c.lineTo(116,150); c.closePath(); c.fill(); c.beginPath(); c.moveTo(116,150); c.lineTo(236,150); c.lineTo(176,200); c.closePath(); c.fillStyle='#b3e5fc'; c.fill();
    for(let k=0;k<4;k++){ const a=t*2+k*1.57, s=6+4*Math.sin(t*4+k); c.strokeStyle='#fff'; c.lineWidth=2; const x=176+70*Math.cos(a), y=140+40*Math.sin(a); c.beginPath(); c.moveTo(x-s,y); c.lineTo(x+s,y); c.moveTo(x,y-s); c.lineTo(x,y+s); c.stroke(); } }
  else if(ex.id==='pencil'){ c.fillStyle='#fafafa'; c.fillRect(40,200,270,110); const L=40+200*((t%4)/4); c.strokeStyle='#424242'; c.lineWidth=3; c.beginPath();
    for(let x=60;x<60+L;x+=4) c.lineTo(x,250+10*Math.sin(x/12)); c.stroke(); const px=60+L, py=250+10*Math.sin((60+L)/12);
    c.save(); c.translate(px,py); c.rotate(-0.9); c.fillStyle='#ffb300'; c.fillRect(0,-8,150,16); c.fillStyle='#f5deb3'; c.beginPath(); c.moveTo(0,-8); c.lineTo(-22,0); c.lineTo(0,8); c.fill(); c.fillStyle='#424242'; c.beginPath(); c.moveTo(-14,-3); c.lineTo(-22,0); c.lineTo(-14,3); c.fill(); c.restore(); }
  else if(ex.id==='coal'){ c.fillStyle='#5d4037'; c.fillRect(50,230,250,80); for(let k=0;k<7;k++){ const fl=18+10*Math.sin(t*7+k*2); c.fillStyle=k%2?'#ff7043':'#ffca28'; c.beginPath(); c.moveTo(66+k*34,232); c.quadraticCurveTo(80+k*34,232-fl*2,94+k*34,232); c.fill(); }
    c.fillStyle='#212121'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(80+k*38,262+(k%2)*12,15,0,7); c.fill(); }
    c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; for(let k=0;k<3;k++){ const y=200-((t*30+k*50)%150); c.fillStyle='rgba(200,200,200,'+clamp(y/200,0.2,0.9)+')'; c.beginPath(); c.arc(120+k*55,y,16,0,7); c.fill(); c.fillStyle='#222'; c.fillText('CO₂',120+k*55,y); } }
  else { c.fillStyle='#263238'; rr(c,60,60,230,300,22); c.fill(); c.save(); rr(c,74,80,202,260,10); c.clip(); c.fillStyle='#102027'; c.fillRect(74,80,202,260);
    hexSheet(c,70,90,8,12,13,'rgba(120,200,255,0.55)',1); c.fillStyle='#ffee58'; for(let k=0;k<8;k++){ const x=74+((t*120+k*41)%202); c.beginPath(); c.arc(x,100+k*30,4,0,7); c.fill(); } c.restore(); }
  label(c,fname(p.f),176,36,THEME.gold,16); label(c,tx('c.ex.'+ex.id),176,366,THEME.ink,14);
  // the lattice of the chosen form
  const cx=648, cy=200; let cap=null;
  c.save(); c.beginPath(); c.rect(356,50,584,300); c.clip();
  if(p.f==='💎') proj(DP,DE,cx,cy,30,t*0.5,0.35,'#90caf9',c);
  else if(p.f==='⚽') proj(CP,CE,cx,cy,30,t*0.5,0.3,'#a5d6a7',c);
  else if(p.f==='✏️'){ for(let L=0;L<3;L++){ const sh=L===0?30*Math.sin(t*1.2):0; c.save(); c.beginPath(); c.rect(372,40,552,320); c.clip(); hexSheet(c,420+sh+L*18,90+L*90,9,3,20,L===0?'#b0bec5':'#78909c',0.42); c.restore(); }
    c.setLineDash([4,6]); c.strokeStyle=THEME.fric; c.lineWidth=2; for(let k=0;k<6;k++){ const x=440+k*80; c.beginPath(); c.moveTo(x,128); c.lineTo(x,170); c.moveTo(x+18,218); c.lineTo(x+18,260); c.stroke(); } c.setLineDash([]);
    cap=['c.slide',THEME.fric]; }
  else if(p.f==='⬡'){ c.save(); c.beginPath(); c.rect(372,40,552,310); c.clip(); hexSheet(c,380,70,13,9,22,'#4fc3f7',1); c.fillStyle='#ffee58';
    for(let k=0;k<10;k++){ const x=380+((t*160+k*57)%490); c.beginPath(); c.arc(x,80+k*28,5,0,7); c.fill(); } c.restore(); cap=['c.one',THEME.vel]; }
  else { c.strokeStyle=THEME.muted; c.lineWidth=2.5; c.beginPath(); const Q=AP.map(([u,v],k)=>[392+u*512+6*Math.sin(t*2+k),56+v*280+6*Math.cos(t*1.7+k)]);
    for(let i=0;i<Q.length;i++) for(let j=i+1;j<Q.length;j++){ const d=Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]); if(d<70){ c.moveTo(Q[i][0],Q[i][1]); c.lineTo(Q[j][0],Q[j][1]); } } c.stroke();
    c.fillStyle='#8d6e63'; Q.forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,7,0,7); c.fill(); }); cap=['c.jumble',THEME.muted]; }
  c.restore(); label(c,tx('c.lat'),648,36,THEME.ink,16); if(cap) label(c,tx(cap[0]),648,362,cap[1],14);
  // facts strip
  const cards=[[tx('v.b'),r.P.b?String(r.P.b):tx('c.mixed')],[tx('v.h'),r.P.h],[tx('v.c'),tx('cd.'+r.P.c)],[tx('v.N'),sci(r.N)],['CO₂',sci(r.co2)+' g']];
  cards.forEach(([a,b],i)=>{ const x=16+i*186; c.fillStyle=THEME.panel; rr(c,x,400,176,124,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.fillText(a,x+88,428,164); c.fillStyle=i===2?(r.P.c>=2?THEME.good:THEME.fric):THEME.ink; c.font='900 21px '+CF; c.fillText(b,x+88,476,164); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m:fmt(p.m,3),F:fname(p.f)}),
    steps:[`n = m ÷ 12 = ${fmt(p.m,3)} ÷ 12 = ${sci(r.n)} `+tx('u.mol'),`N = n × 6.022 × 10²³ = ${sci(r.N)}`,`CO₂: ${fmt(p.m,3)} × 44 ÷ 12 = ${sci(r.co2)} g`],
    ans:tx('a1',{n:sci(r.n),N:sci(r.N),co2:sci(r.co2)})};
  const k=pick([0.5,1,2,3,5]), m=k*0.2, N=m/12*NA;
  const q2={q:tx('q2',{k}),steps:[tx('s2a',{k,m:fmt(m)}),`n = ${fmt(m)} ÷ 12 = ${sci(m/12)} `+tx('u.mol'),`N = ${sci(m/12)} × 6.022 × 10²³ = ${sci(N)}`],ans:tx('a2',{N:sci(N)})};
  const x=pick([1,10,50,100]), y=pick([60,75,80,90]), c=x*y/100, co=c*44/12;
  const q3={q:tx('q3',{x,y}),steps:[tx('s3a',{x,y,c:fmt(c)}),`CO₂ = ${fmt(c)} × 44 ÷ 12 = ${fmt(co)} kg`],ans:`CO₂ = ${fmt(co)} kg`};
  const g=pick([['dia',4],['gph',3],['gra',3]]), n=pick([60,1000,6000,12000]);
  const q4={q:tx('q4',{F:tx('f.'+g[0]),n,b:g[1]}),steps:[tx('s4a'),`${n} × ${g[1]} ÷ 2 = ${n*g[1]/2}`],ans:tx('a4',{B:n*g[1]/2})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW; let best=null;
  FORMS.forEach(f=>{ (KW['f'+F[f].k]||[]).forEach(w=>{ if(q.includes(w)&&(!best||w.length>best[1].length)) best=[f,w]; }); });
  if(best) setP('f',best[0],tx('p.f')+': '+fname(best[0]));
  nums.forEach(n=>{ const a=x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
    if(!n.kind&&(KW.ct||[]).some(w=>a.startsWith(w))){ setP('m',n.v*0.2,tx('und.ct',{k:fmt(n.v),m:fmt(n.v*0.2)})); n.kind='used'; }
    else if(n.kind==='mass') setP('m',n.v*n.f*1000);
    else if(!n.kind&&(KW.gram||[]).some(w=>a.startsWith(w))){ setP('m',n.v); n.kind='used'; } }); },
tests:[
  ["en","diamond ring of 1 carat","ring",{"f":"💎","m":0.2}],
  ["en","pencil lead is graphite: 0.12 g","pencil",{"f":"✏️","m":0.12}],
  ["en","coal is amorphous carbon: 1 kg","coal",{"f":"🪨","m":1000}],
  ["en","graphene sheet for electronics, 0.001 g","graphene",{"f":"⬡","m":0.001}],
  ["es","anillo de diamante de 1 quilate","ring",{"f":"💎","m":0.2}],
  ["es","grafeno para electrónica, 0.001 g","graphene",{"f":"⬡","m":0.001}],
  ["hi","पेंसिल की लीड ग्रेफाइट है, 0.12 g","pencil",{"f":"✏️","m":0.12}],
  ["hi","1 कैरेट की हीरे की अँगूठी","ring",{"f":"💎","m":0.2}],
  ["te","వజ్రపు ఉంగరం 1 క్యారెట్","ring",{"f":"💎","m":0.2}],
  ["te","నేలబొగ్గు అస్ఫటిక కార్బన్: 1 kg","coal",{"f":"🪨","m":1000}],
  ["ta","பென்சிலில் கிராஃபைட் 0.12 g","pencil",{"f":"✏️","m":0.12}],
  ["ta","மின்னணுவில் கிராஃபீன் 0.001 g","graphene",{"f":"⬡","m":0.001}],
  ["kn","ಕಲ್ಲಿದ್ದಲು ಅಸ್ಫಟಿಕ ಇಂಗಾಲ 1 kg","coal",{"f":"🪨","m":1000}],
  ["kn","ಪೆನ್ಸಿಲ್‌ನ ಗ್ರಾಫೈಟ್ 0.12 g","pencil",{"f":"✏️","m":0.12}]
],
i18n:{
 en:{
   "sw.ex_ring":"A diamond sparkles in a ring.","sw.ex_pencil":"A pencil writes with graphite.","sw.ex_coal":"A power plant burns coal.","sw.ex_graphene":"Engineers test graphene for phone screens and chips.","sw.on":"On the board: {m} of <b>{f}</b>.","sw.onDia1":"On the board: {m} of <b>{f}</b> ({ct} carat: 1 carat = 0.2 g).","sw.onDiaN":"On the board: {m} of <b>{f}</b> ({ct} carats: 1 carat = 0.2 g).","sw.bigDia":"No real diamond is that big: the largest ever found was about 3,100 carats.","sw.onGph":"On the board: {m} of <b>{f}</b>, enough for a sheet of about {a} m².","sw.idea":"Diamond, graphite, graphene, coal and fullerene are all made of carbon (coal with a few other elements mixed in). They look and act differently only because their atoms are joined in different patterns. These forms are called <b>allotropes</b>.","sw.k_dia":"In diamond each atom holds 4 others in a rigid 3-D net, so it is the hardest natural material and does not conduct electricity.","sw.k_gra":"In graphite each atom holds 3 others in flat layers. The layers slide, so it is soft and slippery, and a spare electron lets it conduct.","sw.k_gph":"Graphene is one single layer of graphite, one atom thick: very strong for its weight and a superb conductor.","sw.k_coal":"Coal has no regular pattern, and it also holds some hydrogen, sulfur and ash.","sw.k_ful":"In fullerene, 60 atoms form a hollow ball shaped like a football.","sw.atoms":"Every 12 g of carbon holds about 6 × 10²³ atoms (6 with 23 zeros), so {m} holds about <b>{N} atoms</b>.","sw.burn":"Burn any of them and you get only carbon dioxide: every 12 g of carbon makes 44 g of it, so {m2} × 44 ÷ 12 = <b>{co2}</b> of CO₂.","sw.coal":"That greenhouse gas is why coal power warms the planet.","sw.try":"Try it: pick another form of carbon and watch \"how the atoms are joined\" change.",
  "name":"Carbon & its Allotropes",
  "fsub":"allotropes: the same element, atoms joined in different patterns",
  "idea":"Diamond, graphite, graphene, coal and fullerene are all carbon. They look and behave differently only because their atoms are joined in different patterns. Burn any of them in plenty of air and you get only CO₂.",
  "p.f":"form of carbon","p.m":"mass",
  "ex.ring":"💍 Diamond in a ring","ex.pencil":"✏️ Graphite in a pencil","ex.coal":"🏭 Coal in a power plant","ex.graphene":"📱 Graphene in electronics",
  "f.dia":"diamond","f.gra":"graphite","f.gph":"graphene","f.coal":"coal (amorphous)","f.ful":"fullerene C₆₀",
  "cd.0":"no","cd.1":"poorly","cd.2":"yes","cd.3":"very well",
  "v.n":"moles of C","v.N":"carbon atoms","v.co2":"CO₂ if burned","v.b":"bonds per atom","v.c":"conducts?","v.h":"hardness (Mohs)","v.ct":"carats","v.area":"sheet area",
  "t1":"{m} g of {F} is {n} mol of carbon: about {N} atoms.",
  "t2.dia":"In diamond each atom bonds to 4 others in a 3-D network. No bond is easy to break, so it is the hardest natural substance. No free electrons: it does not conduct.",
  "t2.gra":"In graphite each atom bonds to 3 others in flat hexagon layers. Weak forces hold the layers, so they slide: graphite is soft and slippery. The 4th electron is free, so it conducts.",
  "t2.gph":"Graphene is one single layer of graphite, one atom thick. It is very strong for its weight and conducts electricity very well.",
  "t2.coal":"Coal is mostly carbon with no regular pattern (amorphous), mixed with some hydrogen, sulphur and ash.",
  "t2.ful":"Fullerene C₆₀ is 60 carbon atoms shaped like a hollow football: 20 hexagons and 12 pentagons.",
  "t3":"Ask: diamond and graphite are both carbon. How could a scientist prove it? (Burn them: {m} g of either gives {co2} g of CO₂ and nothing else.)",
  "t4.ring":"Jewellers weigh diamonds in carats: 1 carat = 0.2 g. Diamond-tipped tools cut glass and rock.",
  "t4.pencil":"Pencil 'lead' is graphite mixed with clay. Layers of graphite rub off onto the paper. Graphite also makes electrodes and dry lubricants.",
  "t4.coal":"Power plants burn coal: each 12 g of carbon makes 44 g of CO₂, a greenhouse gas. That is why coal power adds so much CO₂ to the air.",
  "t4.graphene":"Just 1 m² of graphene weighs about 0.77 mg. Engineers test it for flexible screens, fast chips and better batteries.",
  "c.slide":"layers slide over each other","c.one":"one layer, one atom thick","c.jumble":"no regular pattern","c.lat":"how the atoms are joined","c.mixed":"mixed",
  "c.ex.ring":"hard and sparkling","c.ex.pencil":"layers rub off on paper","c.ex.coal":"burns to CO₂","c.ex.graphene":"electrons race through",
  "q1":"On the board: {m} g of {F}. How many moles and atoms of carbon is that? What mass of CO₂ forms if it burns completely?",
  "a1":"n = {n} mol, N = {N}, CO₂ = {co2} g",
  "q2":"A diamond weighs {k} carats (1 carat = 0.2 g). How many carbon atoms does it have?",
  "s2a":"m = {k} × 0.2 = {m} g",
  "a2":"about {N} atoms",
  "q3":"A power plant burns {x} kg of coal that is {y} % carbon. What mass of CO₂ does the carbon make?",
  "s3a":"carbon = {x} × {y} ÷ 100 = {c} kg",
  "q4":"A tiny piece of {F} has {n} carbon atoms. Each atom bonds to {b} others. How many C–C bonds are there?",
  "s4a":"Each bond joins 2 atoms: bonds = atoms × bonds per atom ÷ 2",
  "a4":"{B} bonds",
  "u.mol":"mol","und.ct":"{k} carats = {m} g"
 },
 es:{
   "sw.ex_ring":"Un diamante brilla en un anillo.","sw.ex_pencil":"Un lápiz escribe con grafito.","sw.ex_coal":"Una central eléctrica quema carbón.","sw.ex_graphene":"Los ingenieros prueban el grafeno para pantallas de teléfono y chips.","sw.on":"En la pizarra: {m} de <b>{f}</b>.","sw.onDia1":"En la pizarra: {m} de <b>{f}</b> ({ct} quilate: 1 quilate = 0.2 g).","sw.onDiaN":"En la pizarra: {m} de <b>{f}</b> ({ct} quilates: 1 quilate = 0.2 g).","sw.bigDia":"Ningún diamante real es tan grande: el mayor encontrado tenía unos 3,100 quilates.","sw.onGph":"En la pizarra: {m} de <b>{f}</b>, suficiente para una lámina de unos {a} m².","sw.idea":"El diamante, el grafito, el grafeno, el carbón y el fullereno están hechos de carbono (el carbón con algunos otros elementos mezclados). Se ven y se comportan distinto solo porque sus átomos se unen en patrones diferentes. Estas formas se llaman <b>alótropos</b>.","sw.k_dia":"En el diamante cada átomo sujeta a otros 4 en una red rígida en 3-D, así que es el material natural más duro y no conduce la electricidad.","sw.k_gra":"En el grafito cada átomo sujeta a otros 3 en capas planas. Las capas se deslizan, así que es blando y resbaladizo, y un electrón libre le deja conducir.","sw.k_gph":"El grafeno es una sola capa de grafito, de un átomo de grosor: muy fuerte para lo que pesa y un conductor excelente.","sw.k_coal":"El carbón no tiene un patrón regular, y además tiene algo de hidrógeno, azufre y ceniza.","sw.k_ful":"En el fullereno, 60 átomos forman una bola hueca con forma de balón de fútbol.","sw.atoms":"Cada 12 g de carbono tienen unos 6 × 10²³ átomos (un 6 con 23 ceros), así que {m} tienen unos <b>{N} átomos</b>.","sw.burn":"Si quemas cualquiera de ellos solo obtienes dióxido de carbono: cada 12 g de carbono dan 44 g, así que {m2} × 44 ÷ 12 = <b>{co2}</b> de CO₂.","sw.coal":"Ese gas de efecto invernadero es la razón por la que la electricidad del carbón calienta el planeta.","sw.try":"Pruébalo: elige otra forma de carbono y mira cómo cambia \"cómo se unen los átomos\".",
  "name":"El carbono y sus alótropos",
  "fsub":"alótropos: el mismo elemento, átomos unidos en distintos patrones",
  "idea":"El diamante, el grafito, el grafeno, el carbón y el fulereno son todos carbono. Se ven y se comportan distinto solo porque sus átomos se unen en patrones distintos. Si quemas cualquiera con mucho aire obtienes solo CO₂.",
  "p.f":"forma del carbono","p.m":"masa",
  "ex.ring":"💍 Diamante en un anillo","ex.pencil":"✏️ Grafito en un lápiz","ex.coal":"🏭 Carbón en una central eléctrica","ex.graphene":"📱 Grafeno en electrónica",
  "f.dia":"diamante","f.gra":"grafito","f.gph":"grafeno","f.coal":"carbón (amorfo)","f.ful":"fulereno C₆₀",
  "cd.0":"no","cd.1":"poco","cd.2":"sí","cd.3":"muy bien",
  "v.n":"moles de C","v.N":"átomos de carbono","v.co2":"CO₂ al quemarse","v.b":"enlaces por átomo","v.c":"¿conduce?","v.h":"dureza (Mohs)","v.ct":"quilates","v.area":"área de la lámina",
  "t1":"{m} g de {F} son {n} moles de carbono: unos {N} átomos.",
  "t2.dia":"En el diamante cada átomo se une a otros 4 en una red 3-D. Ningún enlace se rompe fácil: es la sustancia natural más dura. Sin electrones libres, no conduce.",
  "t2.gra":"En el grafito cada átomo se une a otros 3 en capas planas de hexágonos. Fuerzas débiles unen las capas y estas se deslizan: es blando y resbaloso. El 4.º electrón queda libre, así que conduce.",
  "t2.gph":"El grafeno es una sola capa de grafito, de un átomo de grosor. Es muy fuerte para su peso y conduce muy bien la electricidad.",
  "t2.coal":"El carbón es sobre todo carbono sin patrón regular (amorfo), mezclado con algo de hidrógeno, azufre y ceniza.",
  "t2.ful":"El fulereno C₆₀ son 60 átomos de carbono con forma de balón hueco: 20 hexágonos y 12 pentágonos.",
  "t3":"Pregunta: el diamante y el grafito son carbono. ¿Cómo lo probaría un científico? (Quemándolos: {m} g de cualquiera dan {co2} g de CO₂ y nada más.)",
  "t4.ring":"Los joyeros pesan los diamantes en quilates: 1 quilate = 0.2 g. Las herramientas con punta de diamante cortan vidrio y roca.",
  "t4.pencil":"La 'mina' del lápiz es grafito con arcilla. Capas de grafito se quedan en el papel. El grafito también sirve para electrodos y lubricantes secos.",
  "t4.coal":"Las centrales queman carbón: cada 12 g de carbono forman 44 g de CO₂, un gas de efecto invernadero. Por eso la energía del carbón añade tanto CO₂ al aire.",
  "t4.graphene":"1 m² de grafeno pesa solo unos 0.77 mg. Los ingenieros lo prueban en pantallas flexibles, chips rápidos y mejores baterías.",
  "c.slide":"las capas se deslizan","c.one":"una capa, un átomo de grosor","c.jumble":"sin patrón regular","c.lat":"cómo se unen los átomos","c.mixed":"variable",
  "c.ex.ring":"duro y brillante","c.ex.pencil":"las capas quedan en el papel","c.ex.coal":"arde y da CO₂","c.ex.graphene":"los electrones corren",
  "q1":"En la pizarra: {m} g de {F}. ¿Cuántos moles y átomos de carbono son? ¿Qué masa de CO₂ se forma si arde por completo?",
  "a1":"n = {n} moles, N = {N}, CO₂ = {co2} g",
  "q2":"Un diamante pesa {k} quilates (1 quilate = 0.2 g). ¿Cuántos átomos de carbono tiene?",
  "s2a":"m = {k} × 0.2 = {m} g",
  "a2":"unos {N} átomos",
  "q3":"Una central quema {x} kg de carbón con {y} % de carbono. ¿Qué masa de CO₂ forma ese carbono?",
  "s3a":"carbono = {x} × {y} ÷ 100 = {c} kg",
  "q4":"Un trocito de {F} tiene {n} átomos de carbono. Cada átomo se une a otros {b}. ¿Cuántos enlaces C–C hay?",
  "s4a":"Cada enlace une 2 átomos: enlaces = átomos × enlaces por átomo ÷ 2",
  "a4":"{B} enlaces",
  "u.mol":"moles","und.ct":"{k} quilates = {m} g"
 },
 hi:{
   "sw.ex_ring":"एक अंगूठी में हीरा चमकता है।","sw.ex_pencil":"पेंसिल ग्रेफाइट से लिखती है।","sw.ex_coal":"एक बिजलीघर कोयला जलाता है।","sw.ex_graphene":"इंजीनियर फ़ोन की स्क्रीन और चिप के लिए ग्राफीन को परखते हैं।","sw.on":"बोर्ड पर: {m} <b>{f}</b>।","sw.onDia1":"बोर्ड पर: {m} <b>{f}</b> ({ct} कैरेट: 1 कैरेट = 0.2 g)।","sw.onDiaN":"बोर्ड पर: {m} <b>{f}</b> ({ct} कैरेट: 1 कैरेट = 0.2 g)।","sw.bigDia":"कोई असली हीरा इतना बड़ा नहीं होता: अब तक मिला सबसे बड़ा हीरा लगभग 3,100 कैरेट का था।","sw.onGph":"बोर्ड पर: {m} <b>{f}</b>, जो लगभग {a} m² की एक परत के लिए काफ़ी है।","sw.idea":"हीरा, ग्रेफाइट, ग्राफीन, कोयला और फुलरीन सभी कार्बन से बने हैं (कोयले में कुछ दूसरे तत्व भी मिले होते हैं)। वे केवल इसलिए अलग दिखते और व्यवहार करते हैं क्योंकि उनके परमाणु अलग-अलग ढंग से जुड़े हैं। इन रूपों को <b>अपररूप</b> कहते हैं।","sw.k_dia":"हीरे में हर परमाणु 4 दूसरे परमाणुओं को एक कठोर 3-D जाल में पकड़े रहता है, इसलिए यह सबसे कठोर प्राकृतिक पदार्थ है और बिजली नहीं चलाता।","sw.k_gra":"ग्रेफाइट में हर परमाणु 3 दूसरे परमाणुओं को चपटी परतों में पकड़े रहता है। परतें फिसलती हैं, इसलिए यह नरम और चिकना है, और एक बचा हुआ इलेक्ट्रॉन इसे बिजली चलाने देता है।","sw.k_gph":"ग्राफीन ग्रेफाइट की केवल एक परत है, एक परमाणु जितनी मोटी: अपने भार के हिसाब से बहुत मज़बूत और बेहतरीन चालक।","sw.k_coal":"कोयले में कोई नियमित ढाँचा नहीं होता, और उसमें कुछ हाइड्रोजन, गंधक और राख भी होती है।","sw.k_ful":"फुलरीन में 60 परमाणु फ़ुटबॉल जैसी एक खोखली गेंद बनाते हैं।","sw.atoms":"हर 12 g कार्बन में लगभग 6 × 10²³ परमाणु होते हैं (6 के बाद 23 शून्य), इसलिए {m} में लगभग <b>{N} परमाणु</b> हैं।","sw.burn":"इनमें से किसी को भी जलाओ तो केवल कार्बन डाइऑक्साइड बनती है: हर 12 g कार्बन से 44 g बनती है, इसलिए {m2} × 44 ÷ 12 = <b>{co2}</b> CO₂।","sw.coal":"यही ग्रीनहाउस गैस कारण है कि कोयले से बनी बिजली पृथ्वी को गरम करती है।","sw.try":"करके देखो: कार्बन का दूसरा रूप चुनो और देखो कि \"परमाणु कैसे जुड़े हैं\" कैसे बदलता है।",
  "name":"कार्बन और उसके अपररूप",
  "fsub":"अपररूप: एक ही तत्व, परमाणु अलग-अलग ढंग से जुड़े",
  "idea":"हीरा, ग्रेफाइट, ग्राफीन, कोयला और फुलरीन सभी कार्बन हैं। ये केवल इसलिए अलग दिखते और व्यवहार करते हैं क्योंकि इनके परमाणु अलग ढंग से जुड़े हैं। इनमें से किसी को भी पर्याप्त वायु में जलाइए, केवल CO₂ बनेगी।",
  "p.f":"कार्बन का रूप","p.m":"द्रव्यमान",
  "ex.ring":"💍 अँगूठी में हीरा","ex.pencil":"✏️ पेंसिल में ग्रेफाइट","ex.coal":"🏭 बिजलीघर में कोयला","ex.graphene":"📱 इलेक्ट्रॉनिक्स में ग्राफीन",
  "f.dia":"हीरा","f.gra":"ग्रेफाइट","f.gph":"ग्राफीन","f.coal":"कोयला (अक्रिस्टलीय)","f.ful":"फुलरीन C₆₀",
  "cd.0":"नहीं","cd.1":"थोड़ा","cd.2":"हाँ","cd.3":"बहुत अच्छा",
  "v.n":"C के मोल","v.N":"कार्बन परमाणु","v.co2":"जलने पर CO₂","v.b":"प्रति परमाणु बंध","v.c":"चालक?","v.h":"कठोरता (मोह्स)","v.ct":"कैरेट","v.area":"परत का क्षेत्रफल",
  "t1":"{m} g {F} = {n} मोल कार्बन: लगभग {N} परमाणु।",
  "t2.dia":"हीरे में हर परमाणु 4 अन्य परमाणुओं से त्रिविम जाल में जुड़ा है। कोई बंध आसानी से नहीं टूटता, इसलिए यह सबसे कठोर प्राकृतिक पदार्थ है। मुक्त इलेक्ट्रॉन नहीं: यह विद्युत का चालक नहीं है।",
  "t2.gra":"ग्रेफाइट में हर परमाणु 3 अन्य परमाणुओं से समतल षट्कोणीय परतों में जुड़ा है। परतें दुर्बल बलों से जुड़ी हैं और फिसलती हैं: यह नरम और चिकना है। चौथा इलेक्ट्रॉन मुक्त है, इसलिए यह चालक है।",
  "t2.gph":"ग्राफीन ग्रेफाइट की केवल एक परत है, एक परमाणु जितनी मोटी। अपने भार की तुलना में यह बहुत मज़बूत है और विद्युत का बहुत अच्छा चालक है।",
  "t2.coal":"कोयला मुख्यतः कार्बन है जिसमें कोई नियमित क्रम नहीं (अक्रिस्टलीय), साथ में कुछ हाइड्रोजन, गंधक और राख।",
  "t2.ful":"फुलरीन C₆₀ में 60 कार्बन परमाणु खोखली फुटबॉल जैसे हैं: 20 षट्भुज और 12 पंचभुज।",
  "t3":"पूछिए: हीरा और ग्रेफाइट दोनों कार्बन हैं। वैज्ञानिक इसे कैसे सिद्ध करेगा? (जलाकर: किसी का भी {m} g केवल {co2} g CO₂ देता है।)",
  "t4.ring":"जौहरी हीरे को कैरेट में तौलते हैं: 1 कैरेट = 0.2 g। हीरे की नोक वाले औज़ार काँच और चट्टान काटते हैं।",
  "t4.pencil":"पेंसिल की 'लीड' ग्रेफाइट और मिट्टी का मिश्रण है। ग्रेफाइट की परतें कागज़ पर छूट जाती हैं। ग्रेफाइट से इलेक्ट्रोड और शुष्क स्नेहक भी बनते हैं।",
  "t4.coal":"बिजलीघर कोयला जलाते हैं: हर 12 g कार्बन से 44 g CO₂ बनती है, जो ग्रीनहाउस गैस है। इसीलिए कोयले की बिजली वायु में बहुत CO₂ मिलाती है।",
  "t4.graphene":"1 m² ग्राफीन का भार केवल लगभग 0.77 mg है। इंजीनियर इसे मुड़ने वाली स्क्रीन, तेज़ चिप और बेहतर बैटरी के लिए परख रहे हैं।",
  "c.slide":"परतें एक-दूसरे पर फिसलती हैं","c.one":"एक परत, एक परमाणु मोटी","c.jumble":"कोई नियमित क्रम नहीं","c.lat":"परमाणु कैसे जुड़े हैं","c.mixed":"मिश्रित",
  "c.ex.ring":"कठोर और चमकीला","c.ex.pencil":"परतें कागज़ पर छूटती हैं","c.ex.coal":"जलकर CO₂ बनती है","c.ex.graphene":"इलेक्ट्रॉन तेज़ी से दौड़ते हैं",
  "q1":"बोर्ड पर: {m} g {F}। यह कार्बन के कितने मोल और परमाणु हैं? पूरा जलने पर कितनी CO₂ बनेगी?",
  "a1":"n = {n} मोल, N = {N}, CO₂ = {co2} g",
  "q2":"एक हीरे का भार {k} कैरेट है (1 कैरेट = 0.2 g)। इसमें कितने कार्बन परमाणु हैं?",
  "s2a":"m = {k} × 0.2 = {m} g",
  "a2":"लगभग {N} परमाणु",
  "q3":"एक बिजलीघर {x} kg कोयला जलाता है जिसमें {y} % कार्बन है। इस कार्बन से कितनी CO₂ बनती है?",
  "s3a":"कार्बन = {x} × {y} ÷ 100 = {c} kg",
  "q4":"{F} के एक छोटे टुकड़े में {n} कार्बन परमाणु हैं। हर परमाणु {b} अन्य से जुड़ा है। कितने C–C बंध हैं?",
  "s4a":"हर बंध 2 परमाणुओं को जोड़ता है: बंध = परमाणु × प्रति परमाणु बंध ÷ 2",
  "a4":"{B} बंध",
  "u.mol":"मोल","und.ct":"{k} कैरेट = {m} g"
 },
 te:{
   "sw.ex_ring":"ఉంగరంలో ఒక వజ్రం మెరుస్తుంది.","sw.ex_pencil":"పెన్సిల్ గ్రాఫైట్‌తో రాస్తుంది.","sw.ex_coal":"ఒక విద్యుత్ కేంద్రం బొగ్గును కాలుస్తుంది.","sw.ex_graphene":"ఇంజనీర్లు ఫోన్ తెరలు, చిప్‌ల కోసం గ్రాఫీన్‌ను పరీక్షిస్తారు.","sw.on":"బోర్డుపై: {m} <b>{f}</b>.","sw.onDia1":"బోర్డుపై: {m} <b>{f}</b> ({ct} క్యారెట్: 1 క్యారెట్ = 0.2 g).","sw.onDiaN":"బోర్డుపై: {m} <b>{f}</b> ({ct} క్యారెట్లు: 1 క్యారెట్ = 0.2 g).","sw.bigDia":"నిజమైన వజ్రం ఏదీ అంత పెద్దది కాదు: ఇప్పటివరకు దొరికిన అతి పెద్దది సుమారు 3,100 క్యారెట్లు.","sw.onGph":"బోర్డుపై: {m} <b>{f}</b>, ఇది సుమారు {a} m² పొరకు సరిపోతుంది.","sw.idea":"వజ్రం, గ్రాఫైట్, గ్రాఫీన్, బొగ్గు, ఫుల్లరీన్ అన్నీ కార్బన్‌తో తయారైనవే (బొగ్గులో కొన్ని ఇతర మూలకాలు కూడా కలిసి ఉంటాయి). వాటి పరమాణువులు వేర్వేరు అమరికల్లో కలిసి ఉండటం వల్లనే అవి వేర్వేరుగా కనిపిస్తాయి, ప్రవర్తిస్తాయి. ఈ రూపాలను <b>రూపాంతరాలు</b> అంటారు.","sw.k_dia":"వజ్రంలో ప్రతి పరమాణువు మరో 4 పరమాణువులను ఒక గట్టి 3-D వలలో పట్టుకుంటుంది, కాబట్టి ఇది అత్యంత గట్టి సహజ పదార్థం, విద్యుత్తును ప్రసరింపజేయదు.","sw.k_gra":"గ్రాఫైట్‌లో ప్రతి పరమాణువు మరో 3 పరమాణువులను చదునైన పొరల్లో పట్టుకుంటుంది. పొరలు జారుతాయి, కాబట్టి ఇది మెత్తగా, జారుడుగా ఉంటుంది; ఒక మిగులు ఎలక్ట్రాన్ దీన్ని విద్యుత్ ప్రసరింపజేసేలా చేస్తుంది.","sw.k_gph":"గ్రాఫీన్ అంటే గ్రాఫైట్ యొక్క ఒకే ఒక పొర, ఒక పరమాణువు మందం: దాని బరువుకు చాలా బలమైనది, అద్భుతమైన వాహకం.","sw.k_coal":"బొగ్గుకు క్రమమైన అమరిక ఉండదు, దానిలో కొంత హైడ్రోజన్, గంధకం, బూడిద కూడా ఉంటాయి.","sw.k_ful":"ఫుల్లరీన్‌లో 60 పరమాణువులు ఫుట్‌బాల్ ఆకారంలో ఒక బోలు బంతిని ఏర్పరుస్తాయి.","sw.atoms":"ప్రతి 12 g కార్బన్‌లో సుమారు 6 × 10²³ పరమాణువులు ఉంటాయి (6 తర్వాత 23 సున్నాలు), కాబట్టి {m} లో సుమారు <b>{N} పరమాణువులు</b> ఉంటాయి.","sw.burn":"వీటిలో దేన్ని కాల్చినా కార్బన్ డయాక్సైడ్ మాత్రమే వస్తుంది: ప్రతి 12 g కార్బన్ 44 g ఇస్తుంది, కాబట్టి {m2} × 44 ÷ 12 = <b>{co2}</b> CO₂.","sw.coal":"ఆ హరితగృహ వాయువే బొగ్గు విద్యుత్తు భూమిని వేడెక్కించడానికి కారణం.","sw.try":"ప్రయత్నించు: కార్బన్ యొక్క వేరే రూపాన్ని ఎంచుకుని \"పరమాణువులు ఎలా కలిశాయి\" ఎలా మారుతుందో చూడు.",
  "name":"కార్బన్, దాని రూపాంతరాలు",
  "fsub":"రూపాంతరాలు: ఒకే మూలకం, పరమాణువులు వేర్వేరు అమరికల్లో",
  "idea":"వజ్రం, గ్రాఫైట్, గ్రాఫీన్, బొగ్గు, ఫుల్లరీన్ అన్నీ కార్బనే. వాటి పరమాణువులు వేర్వేరు అమరికల్లో బంధించబడటం వల్లే అవి వేరుగా కనిపిస్తాయి, ప్రవర్తిస్తాయి. వీటిలో దేనినైనా తగినంత గాలిలో మండిస్తే CO₂ మాత్రమే వస్తుంది.",
  "p.f":"కార్బన్ రూపం","p.m":"ద్రవ్యరాశి",
  "ex.ring":"💍 ఉంగరంలో వజ్రం","ex.pencil":"✏️ పెన్సిల్‌లో గ్రాఫైట్","ex.coal":"🏭 విద్యుత్ కేంద్రంలో బొగ్గు","ex.graphene":"📱 ఎలక్ట్రానిక్స్‌లో గ్రాఫీన్",
  "f.dia":"వజ్రం","f.gra":"గ్రాఫైట్","f.gph":"గ్రాఫీన్","f.coal":"బొగ్గు (అస్ఫటిక)","f.ful":"ఫుల్లరీన్ C₆₀",
  "cd.0":"లేదు","cd.1":"కొంచెం","cd.2":"అవును","cd.3":"చాలా బాగా",
  "v.n":"C మోల్‌లు","v.N":"కార్బన్ పరమాణువులు","v.co2":"మండితే CO₂","v.b":"ఒక్కో పరమాణువుకు బంధాలు","v.c":"వాహకమా?","v.h":"కాఠిన్యం (మోస్)","v.ct":"క్యారెట్లు","v.area":"పొర వైశాల్యం",
  "t1":"{m} g {F} = {n} మోల్ కార్బన్: సుమారు {N} పరమాణువులు.",
  "t2.dia":"వజ్రంలో ప్రతి పరమాణువు మరో 4 పరమాణువులతో త్రిమితీయ జాలంలో బంధించబడి ఉంటుంది. ఏ బంధమూ సులభంగా తెగదు, అందుకే ఇది అత్యంత కఠినమైన సహజ పదార్థం. స్వేచ్ఛా ఎలక్ట్రాన్లు లేవు: విద్యుత్ వాహకం కాదు.",
  "t2.gra":"గ్రాఫైట్‌లో ప్రతి పరమాణువు మరో 3 పరమాణువులతో చదునైన షడ్భుజ పొరల్లో బంధించబడి ఉంటుంది. బలహీన బలాలు పొరలను కలుపుతాయి, అవి జారుతాయి: గ్రాఫైట్ మెత్తగా, జారుడుగా ఉంటుంది. 4వ ఎలక్ట్రాన్ స్వేచ్ఛగా ఉంటుంది, అందుకే వాహకం.",
  "t2.gph":"గ్రాఫీన్ గ్రాఫైట్‌లోని ఒకే ఒక పొర, ఒక పరమాణువు మందం. బరువుతో పోలిస్తే చాలా దృఢమైనది, విద్యుత్తును చాలా బాగా ప్రవహింపజేస్తుంది.",
  "t2.coal":"బొగ్గులో ఎక్కువగా క్రమమైన అమరిక లేని (అస్ఫటిక) కార్బన్ ఉంటుంది, కొంత హైడ్రోజన్, గంధకం, బూడిద కలిసి ఉంటాయి.",
  "t2.ful":"ఫుల్లరీన్ C₆₀ లో 60 కార్బన్ పరమాణువులు బోలు ఫుట్‌బాల్ ఆకారంలో ఉంటాయి: 20 షడ్భుజాలు, 12 పంచభుజాలు.",
  "t3":"అడగండి: వజ్రం, గ్రాఫైట్ రెండూ కార్బనే. శాస్త్రవేత్త దీన్ని ఎలా నిరూపిస్తారు? (మండించి: దేనిదైనా {m} g నుండి {co2} g CO₂ మాత్రమే వస్తుంది.)",
  "t4.ring":"నగల వ్యాపారులు వజ్రాలను క్యారెట్లలో తూస్తారు: 1 క్యారెట్ = 0.2 g. వజ్రపు మొన ఉన్న పనిముట్లు గాజును, రాయిని కోస్తాయి.",
  "t4.pencil":"పెన్సిల్ 'లెడ్' అంటే గ్రాఫైట్, బంకమట్టి మిశ్రమం. గ్రాఫైట్ పొరలు కాగితంపై అంటుకుంటాయి. గ్రాఫైట్‌తో ఎలక్ట్రోడ్లు, పొడి కందెనలు కూడా చేస్తారు.",
  "t4.coal":"విద్యుత్ కేంద్రాలు బొగ్గును మండిస్తాయి: ప్రతి 12 g కార్బన్ నుండి 44 g CO₂ వస్తుంది, ఇది హరితగృహ వాయువు. అందుకే బొగ్గు విద్యుత్ గాలిలో చాలా CO₂ కలుపుతుంది.",
  "t4.graphene":"1 m² గ్రాఫీన్ బరువు సుమారు 0.77 mg మాత్రమే. వంగే తెరలు, వేగవంతమైన చిప్‌లు, మెరుగైన బ్యాటరీల కోసం ఇంజనీర్లు దీన్ని పరీక్షిస్తున్నారు.",
  "c.slide":"పొరలు ఒకదానిపై ఒకటి జారుతాయి","c.one":"ఒకే పొర, ఒక పరమాణువు మందం","c.jumble":"క్రమమైన అమరిక లేదు","c.lat":"పరమాణువులు ఎలా బంధించబడ్డాయి","c.mixed":"మిశ్రమం",
  "c.ex.ring":"కఠినం, మెరుపు","c.ex.pencil":"పొరలు కాగితంపై అంటుతాయి","c.ex.coal":"మండి CO₂ ఇస్తుంది","c.ex.graphene":"ఎలక్ట్రాన్లు వేగంగా పరుగెడతాయి",
  "q1":"బోర్డుపై: {m} g {F}. ఇది ఎన్ని మోల్‌ల, ఎన్ని పరమాణువుల కార్బన్? పూర్తిగా మండితే ఎంత CO₂ ఏర్పడుతుంది?",
  "a1":"n = {n} మోల్, N = {N}, CO₂ = {co2} g",
  "q2":"ఒక వజ్రం బరువు {k} క్యారెట్లు (1 క్యారెట్ = 0.2 g). దానిలో ఎన్ని కార్బన్ పరమాణువులు ఉన్నాయి?",
  "s2a":"m = {k} × 0.2 = {m} g",
  "a2":"సుమారు {N} పరమాణువులు",
  "q3":"ఒక విద్యుత్ కేంద్రం {y} % కార్బన్ ఉన్న {x} kg బొగ్గును మండిస్తుంది. ఈ కార్బన్ నుండి ఎంత CO₂ వస్తుంది?",
  "s3a":"కార్బన్ = {x} × {y} ÷ 100 = {c} kg",
  "q4":"{F} చిన్న ముక్కలో {n} కార్బన్ పరమాణువులు ఉన్నాయి. ప్రతి పరమాణువు మరో {b} తో బంధించబడి ఉంది. ఎన్ని C–C బంధాలు ఉన్నాయి?",
  "s4a":"ప్రతి బంధం 2 పరమాణువులను కలుపుతుంది: బంధాలు = పరమాణువులు × ఒక్కోదానికి బంధాలు ÷ 2",
  "a4":"{B} బంధాలు",
  "u.mol":"మోల్","und.ct":"{k} క్యారెట్లు = {m} g"
 },
 ta:{
   "sw.ex_ring":"ஒரு மோதிரத்தில் வைரம் மின்னுகிறது.","sw.ex_pencil":"பென்சில் கிராஃபைட்டால் எழுதுகிறது.","sw.ex_coal":"ஒரு மின் நிலையம் நிலக்கரியை எரிக்கிறது.","sw.ex_graphene":"பொறியாளர்கள் கைப்பேசித் திரைகள், சில்லுகளுக்காக கிராஃபீனைச் சோதிக்கிறார்கள்.","sw.on":"பலகையில்: {m} <b>{f}</b>.","sw.onDia1":"பலகையில்: {m} <b>{f}</b> ({ct} காரட்: 1 காரட் = 0.2 g).","sw.onDiaN":"பலகையில்: {m} <b>{f}</b> ({ct} காரட்: 1 காரட் = 0.2 g).","sw.bigDia":"எந்த உண்மையான வைரமும் அவ்வளவு பெரியதல்ல: இதுவரை கிடைத்த மிகப் பெரியது சுமார் 3,100 காரட்.","sw.onGph":"பலகையில்: {m} <b>{f}</b>, இது சுமார் {a} m² தாளுக்குப் போதுமானது.","sw.idea":"வைரம், கிராஃபைட், கிராஃபீன், நிலக்கரி, ஃபுல்லரீன் எல்லாம் கார்பனால் ஆனவை (நிலக்கரியில் வேறு சில தனிமங்களும் கலந்துள்ளன). அவற்றின் அணுக்கள் வெவ்வேறு அமைப்புகளில் இணைந்திருப்பதால் மட்டுமே அவை வேறுபட்டுத் தோன்றி நடந்துகொள்கின்றன. இந்த வடிவங்கள் <b>புறவேற்றுமை வடிவங்கள்</b> எனப்படும்.","sw.k_dia":"வைரத்தில் ஒவ்வொரு அணுவும் வேறு 4 அணுக்களை ஒரு உறுதியான 3-D வலையில் பிடித்துள்ளது, எனவே இது மிகக் கடினமான இயற்கைப் பொருள், மின்சாரத்தைக் கடத்தாது.","sw.k_gra":"கிராஃபைட்டில் ஒவ்வொரு அணுவும் வேறு 3 அணுக்களைத் தட்டையான அடுக்குகளில் பிடித்துள்ளது. அடுக்குகள் வழுக்குகின்றன, எனவே இது மென்மையானது, வழுவழுப்பானது; ஒரு மிச்ச எலக்ட்ரான் இதை மின்சாரம் கடத்த வைக்கிறது.","sw.k_gph":"கிராஃபீன் என்பது கிராஃபைட்டின் ஒரே ஒரு அடுக்கு, ஒரு அணு தடிமன்: அதன் எடைக்கு மிக வலிமையானது, சிறந்த கடத்தி.","sw.k_coal":"நிலக்கரிக்கு ஒழுங்கான அமைப்பு இல்லை, அதில் சிறிது ஹைட்ரஜன், கந்தகம், சாம்பலும் உள்ளன.","sw.k_ful":"ஃபுல்லரீனில் 60 அணுக்கள் கால்பந்து வடிவில் ஒரு உள்ளீடற்ற பந்தை உருவாக்குகின்றன.","sw.atoms":"ஒவ்வொரு 12 g கார்பனிலும் சுமார் 6 × 10²³ அணுக்கள் உள்ளன (6 க்குப் பின் 23 பூஜ்யங்கள்), எனவே {m} இல் சுமார் <b>{N} அணுக்கள்</b> உள்ளன.","sw.burn":"இவற்றில் எதை எரித்தாலும் கார்பன் டைஆக்சைடு மட்டுமே கிடைக்கும்: ஒவ்வொரு 12 g கார்பனும் 44 g தரும், எனவே {m2} × 44 ÷ 12 = <b>{co2}</b> CO₂.","sw.coal":"அந்தப் பசுமைக்குடில் வாயுவே நிலக்கரி மின்சாரம் பூமியைச் சூடாக்குவதற்குக் காரணம்.","sw.try":"செய்து பார்: கார்பனின் வேறு வடிவத்தைத் தேர்ந்தெடுத்து \"அணுக்கள் எப்படி இணைந்துள்ளன\" மாறுவதைப் பார்.",
  "name":"கார்பனும் அதன் புறவேற்றுமை வடிவங்களும்",
  "fsub":"புறவேற்றுமை வடிவங்கள்: ஒரே தனிமம், அணுக்கள் வெவ்வேறு அமைப்பில்",
  "idea":"வைரம், கிராஃபைட், கிராஃபீன், நிலக்கரி, ஃபுல்லரீன் எல்லாமே கார்பன். அணுக்கள் வெவ்வேறு அமைப்பில் இணைந்திருப்பதால் மட்டுமே அவை வேறுபட்டுத் தெரிகின்றன, நடந்துகொள்கின்றன. இவற்றில் எதையும் போதுமான காற்றில் எரித்தால் CO₂ மட்டுமே கிடைக்கும்.",
  "p.f":"கார்பனின் வடிவம்","p.m":"நிறை",
  "ex.ring":"💍 மோதிரத்தில் வைரம்","ex.pencil":"✏️ பென்சிலில் கிராஃபைட்","ex.coal":"🏭 மின் நிலையத்தில் நிலக்கரி","ex.graphene":"📱 மின்னணுவில் கிராஃபீன்",
  "f.dia":"வைரம்","f.gra":"கிராஃபைட்","f.gph":"கிராஃபீன்","f.coal":"நிலக்கரி (படிகமற்றது)","f.ful":"ஃபுல்லரீன் C₆₀",
  "cd.0":"இல்லை","cd.1":"சிறிது","cd.2":"ஆம்","cd.3":"மிக நன்று",
  "v.n":"C மோல்கள்","v.N":"கார்பன் அணுக்கள்","v.co2":"எரிந்தால் CO₂","v.b":"ஓர் அணுவுக்குப் பிணைப்புகள்","v.c":"கடத்துமா?","v.h":"கடினத்தன்மை (மோஸ்)","v.ct":"கேரட்","v.area":"தாளின் பரப்பு",
  "t1":"{m} g {F} = {n} மோல் கார்பன்: சுமார் {N} அணுக்கள்.",
  "t2.dia":"வைரத்தில் ஒவ்வோர் அணுவும் வேறு 4 அணுக்களுடன் முப்பரிமாண வலையில் பிணைந்துள்ளது. எந்தப் பிணைப்பும் எளிதில் உடையாது, எனவே இது மிகக் கடினமான இயற்கைப் பொருள். கட்டற்ற எலக்ட்ரான் இல்லை: மின்சாரத்தைக் கடத்தாது.",
  "t2.gra":"கிராஃபைட்டில் ஒவ்வோர் அணுவும் வேறு 3 அணுக்களுடன் தட்டையான அறுகோண அடுக்குகளில் பிணைந்துள்ளது. வலுவற்ற விசைகள் அடுக்குகளை இணைக்கின்றன, அவை வழுக்குகின்றன: கிராஃபைட் மென்மையானது, வழுவழுப்பானது. 4ஆவது எலக்ட்ரான் கட்டற்றது, எனவே கடத்தும்.",
  "t2.gph":"கிராஃபீன் என்பது கிராஃபைட்டின் ஒரே ஓர் அடுக்கு, ஓர் அணு தடிமன். எடைக்கு ஏற்ப மிக வலிமையானது, மின்சாரத்தை மிக நன்றாகக் கடத்தும்.",
  "t2.coal":"நிலக்கரி பெரும்பாலும் ஒழுங்கான அமைப்பு இல்லாத (படிகமற்ற) கார்பன், அதனுடன் சிறிது ஹைட்ரஜன், கந்தகம், சாம்பல்.",
  "t2.ful":"ஃபுல்லரீன் C₆₀ இல் 60 கார்பன் அணுக்கள் உள்ளீடற்ற கால்பந்து வடிவில் உள்ளன: 20 அறுகோணங்கள், 12 ஐங்கோணங்கள்.",
  "t3":"கேளுங்கள்: வைரமும் கிராஃபைட்டும் கார்பன். ஓர் அறிவியலாளர் இதை எப்படி நிரூபிப்பார்? (எரித்து: எதன் {m} g உம் {co2} g CO₂ மட்டுமே தரும்.)",
  "t4.ring":"நகைக்கடைக்காரர்கள் வைரத்தைக் கேரட்டில் எடைபோடுவர்: 1 கேரட் = 0.2 g. வைர முனைக் கருவிகள் கண்ணாடியையும் பாறையையும் வெட்டும்.",
  "t4.pencil":"பென்சிலின் 'ஈயம்' உண்மையில் கிராஃபைட்டும் களிமண்ணும் கலந்தது. கிராஃபைட் அடுக்குகள் தாளில் ஒட்டிக்கொள்கின்றன. மின்முனைகள், உலர் உயவுப் பொருள்களும் கிராஃபைட்டால் ஆகின்றன.",
  "t4.coal":"மின் நிலையங்கள் நிலக்கரியை எரிக்கின்றன: ஒவ்வொரு 12 g கார்பனும் 44 g CO₂ தருகிறது, இது பசுமைக்குடில் வாயு. அதனால்தான் நிலக்கரி மின்சாரம் காற்றில் அதிக CO₂ சேர்க்கிறது.",
  "t4.graphene":"1 m² கிராஃபீனின் எடை சுமார் 0.77 mg மட்டுமே. வளையும் திரைகள், வேகமான சிப்புகள், சிறந்த மின்கலங்களுக்காகப் பொறியாளர்கள் இதைச் சோதிக்கின்றனர்.",
  "c.slide":"அடுக்குகள் வழுக்குகின்றன","c.one":"ஓர் அடுக்கு, ஓர் அணு தடிமன்","c.jumble":"ஒழுங்கான அமைப்பு இல்லை","c.lat":"அணுக்கள் எப்படி இணைந்துள்ளன","c.mixed":"கலவை",
  "c.ex.ring":"கடினம், மின்னும்","c.ex.pencil":"அடுக்குகள் தாளில் ஒட்டும்","c.ex.coal":"எரிந்து CO₂ தரும்","c.ex.graphene":"எலக்ட்ரான்கள் விரைகின்றன",
  "q1":"பலகையில்: {m} g {F}. இது எத்தனை மோல், எத்தனை அணுக்கள் கார்பன்? முழுமையாக எரிந்தால் எவ்வளவு CO₂ உருவாகும்?",
  "a1":"n = {n} மோல், N = {N}, CO₂ = {co2} g",
  "q2":"ஒரு வைரத்தின் எடை {k} கேரட் (1 கேரட் = 0.2 g). அதில் எத்தனை கார்பன் அணுக்கள் உள்ளன?",
  "s2a":"m = {k} × 0.2 = {m} g",
  "a2":"சுமார் {N} அணுக்கள்",
  "q3":"ஒரு மின் நிலையம் {y} % கார்பன் உள்ள {x} kg நிலக்கரியை எரிக்கிறது. அந்தக் கார்பனிலிருந்து எவ்வளவு CO₂ உருவாகும்?",
  "s3a":"கார்பன் = {x} × {y} ÷ 100 = {c} kg",
  "q4":"{F} இன் ஒரு சிறு துண்டில் {n} கார்பன் அணுக்கள் உள்ளன. ஒவ்வோர் அணுவும் வேறு {b} அணுக்களுடன் பிணைந்துள்ளது. எத்தனை C–C பிணைப்புகள்?",
  "s4a":"ஒவ்வொரு பிணைப்பும் 2 அணுக்களை இணைக்கிறது: பிணைப்புகள் = அணுக்கள் × ஓர் அணுவின் பிணைப்புகள் ÷ 2",
  "a4":"{B} பிணைப்புகள்",
  "u.mol":"மோல்","und.ct":"{k} கேரட் = {m} g"
 },
 kn:{
   "sw.ex_ring":"ಉಂಗುರದಲ್ಲಿ ಒಂದು ವಜ್ರ ಹೊಳೆಯುತ್ತದೆ.","sw.ex_pencil":"ಪೆನ್ಸಿಲ್ ಗ್ರ್ಯಾಫೈಟ್‌ನಿಂದ ಬರೆಯುತ್ತದೆ.","sw.ex_coal":"ಒಂದು ವಿದ್ಯುತ್ ಸ್ಥಾವರ ಕಲ್ಲಿದ್ದಲನ್ನು ಸುಡುತ್ತದೆ.","sw.ex_graphene":"ಎಂಜಿನಿಯರ್‌ಗಳು ಫೋನ್ ಪರದೆ ಮತ್ತು ಚಿಪ್‌ಗಳಿಗಾಗಿ ಗ್ರ್ಯಾಫೀನ್ ಅನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.","sw.on":"ಫಲಕದಲ್ಲಿ: {m} <b>{f}</b>.","sw.onDia1":"ಫಲಕದಲ್ಲಿ: {m} <b>{f}</b> ({ct} ಕ್ಯಾರೆಟ್: 1 ಕ್ಯಾರೆಟ್ = 0.2 g).","sw.onDiaN":"ಫಲಕದಲ್ಲಿ: {m} <b>{f}</b> ({ct} ಕ್ಯಾರೆಟ್: 1 ಕ್ಯಾರೆಟ್ = 0.2 g).","sw.bigDia":"ಯಾವ ನಿಜವಾದ ವಜ್ರವೂ ಅಷ್ಟು ದೊಡ್ಡದಲ್ಲ: ಇದುವರೆಗೆ ಸಿಕ್ಕ ಅತಿ ದೊಡ್ಡದು ಸುಮಾರು 3,100 ಕ್ಯಾರೆಟ್.","sw.onGph":"ಫಲಕದಲ್ಲಿ: {m} <b>{f}</b>, ಇದು ಸುಮಾರು {a} m² ಹಾಳೆಗೆ ಸಾಕು.","sw.idea":"ವಜ್ರ, ಗ್ರ್ಯಾಫೈಟ್, ಗ್ರ್ಯಾಫೀನ್, ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಫುಲರೀನ್ ಎಲ್ಲವೂ ಇಂಗಾಲದಿಂದ ಆಗಿವೆ (ಕಲ್ಲಿದ್ದಲಿನಲ್ಲಿ ಕೆಲವು ಬೇರೆ ಧಾತುಗಳೂ ಬೆರೆತಿವೆ). ಅವುಗಳ ಪರಮಾಣುಗಳು ಬೇರೆ ಬೇರೆ ವಿನ್ಯಾಸಗಳಲ್ಲಿ ಜೋಡಣೆಯಾಗಿರುವುದರಿಂದಲೇ ಅವು ಬೇರೆಯಾಗಿ ಕಾಣುತ್ತವೆ, ವರ್ತಿಸುತ್ತವೆ. ಈ ರೂಪಗಳನ್ನು <b>ಬಹುರೂಪಗಳು</b> ಎನ್ನುತ್ತಾರೆ.","sw.k_dia":"ವಜ್ರದಲ್ಲಿ ಪ್ರತಿ ಪರಮಾಣು ಇನ್ನೂ 4 ಪರಮಾಣುಗಳನ್ನು ಒಂದು ಗಟ್ಟಿಯಾದ 3-D ಜಾಲದಲ್ಲಿ ಹಿಡಿದಿಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಅತ್ಯಂತ ಗಟ್ಟಿಯಾದ ನೈಸರ್ಗಿಕ ವಸ್ತು, ವಿದ್ಯುತ್ ಹರಿಸುವುದಿಲ್ಲ.","sw.k_gra":"ಗ್ರ್ಯಾಫೈಟ್‌ನಲ್ಲಿ ಪ್ರತಿ ಪರಮಾಣು ಇನ್ನೂ 3 ಪರಮಾಣುಗಳನ್ನು ಚಪ್ಪಟೆ ಪದರಗಳಲ್ಲಿ ಹಿಡಿದಿಡುತ್ತದೆ. ಪದರಗಳು ಜಾರುತ್ತವೆ, ಆದ್ದರಿಂದ ಇದು ಮೃದು ಮತ್ತು ಜಾರುವಂತಹದು; ಒಂದು ಹೆಚ್ಚುವರಿ ಎಲೆಕ್ಟ್ರಾನ್ ಇದನ್ನು ವಿದ್ಯುತ್ ಹರಿಸುವಂತೆ ಮಾಡುತ್ತದೆ.","sw.k_gph":"ಗ್ರ್ಯಾಫೀನ್ ಎಂದರೆ ಗ್ರ್ಯಾಫೈಟ್‌ನ ಒಂದೇ ಒಂದು ಪದರ, ಒಂದು ಪರಮಾಣುವಿನಷ್ಟು ದಪ್ಪ: ಅದರ ತೂಕಕ್ಕೆ ತುಂಬಾ ಬಲಶಾಲಿ ಮತ್ತು ಅತ್ಯುತ್ತಮ ವಾಹಕ.","sw.k_coal":"ಕಲ್ಲಿದ್ದಲಿಗೆ ಕ್ರಮಬದ್ಧ ವಿನ್ಯಾಸವಿಲ್ಲ, ಅದರಲ್ಲಿ ಸ್ವಲ್ಪ ಹೈಡ್ರೋಜನ್, ಗಂಧಕ ಮತ್ತು ಬೂದಿಯೂ ಇರುತ್ತದೆ.","sw.k_ful":"ಫುಲರೀನ್‌ನಲ್ಲಿ 60 ಪರಮಾಣುಗಳು ಫುಟ್‌ಬಾಲ್ ಆಕಾರದ ಒಂದು ಟೊಳ್ಳು ಚೆಂಡನ್ನು ರೂಪಿಸುತ್ತವೆ.","sw.atoms":"ಪ್ರತಿ 12 g ಇಂಗಾಲದಲ್ಲಿ ಸುಮಾರು 6 × 10²³ ಪರಮಾಣುಗಳಿವೆ (6 ರ ನಂತರ 23 ಸೊನ್ನೆಗಳು), ಆದ್ದರಿಂದ {m} ನಲ್ಲಿ ಸುಮಾರು <b>{N} ಪರಮಾಣುಗಳು</b> ಇವೆ.","sw.burn":"ಇವುಗಳಲ್ಲಿ ಯಾವುದನ್ನು ಸುಟ್ಟರೂ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮಾತ್ರ ಸಿಗುತ್ತದೆ: ಪ್ರತಿ 12 g ಇಂಗಾಲ 44 g ಕೊಡುತ್ತದೆ, ಆದ್ದರಿಂದ {m2} × 44 ÷ 12 = <b>{co2}</b> CO₂.","sw.coal":"ಆ ಹಸಿರುಮನೆ ಅನಿಲವೇ ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್ ಭೂಮಿಯನ್ನು ಬಿಸಿಮಾಡಲು ಕಾರಣ.","sw.try":"ಮಾಡಿ ನೋಡು: ಇಂಗಾಲದ ಬೇರೆ ರೂಪವನ್ನು ಆರಿಸಿ \"ಪರಮಾಣುಗಳು ಹೇಗೆ ಜೋಡಣೆಯಾಗಿವೆ\" ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಇಂಗಾಲ ಮತ್ತು ಅದರ ಬಹುರೂಪಗಳು",
  "fsub":"ಬಹುರೂಪಗಳು: ಒಂದೇ ಧಾತು, ಪರಮಾಣುಗಳು ಬೇರೆ ಬೇರೆ ವಿನ್ಯಾಸದಲ್ಲಿ",
  "idea":"ವಜ್ರ, ಗ್ರಾಫೈಟ್, ಗ್ರಾಫೀನ್, ಕಲ್ಲಿದ್ದಲು ಮತ್ತು ಫುಲ್ಲರೀನ್ ಎಲ್ಲವೂ ಇಂಗಾಲ. ಪರಮಾಣುಗಳು ಬೇರೆ ವಿನ್ಯಾಸದಲ್ಲಿ ಜೋಡಣೆಯಾಗಿರುವುದರಿಂದ ಮಾತ್ರ ಅವು ಬೇರೆಯಾಗಿ ಕಾಣುತ್ತವೆ, ವರ್ತಿಸುತ್ತವೆ. ಯಾವುದನ್ನಾದರೂ ಸಾಕಷ್ಟು ಗಾಳಿಯಲ್ಲಿ ಉರಿಸಿದರೆ CO₂ ಮಾತ್ರ ಸಿಗುತ್ತದೆ.",
  "p.f":"ಇಂಗಾಲದ ರೂಪ","p.m":"ರಾಶಿ",
  "ex.ring":"💍 ಉಂಗುರದಲ್ಲಿ ವಜ್ರ","ex.pencil":"✏️ ಪೆನ್ಸಿಲ್‌ನಲ್ಲಿ ಗ್ರಾಫೈಟ್","ex.coal":"🏭 ವಿದ್ಯುತ್ ಸ್ಥಾವರದಲ್ಲಿ ಕಲ್ಲಿದ್ದಲು","ex.graphene":"📱 ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್‌ನಲ್ಲಿ ಗ್ರಾಫೀನ್",
  "f.dia":"ವಜ್ರ","f.gra":"ಗ್ರಾಫೈಟ್","f.gph":"ಗ್ರಾಫೀನ್","f.coal":"ಕಲ್ಲಿದ್ದಲು (ಅಸ್ಫಟಿಕ)","f.ful":"ಫುಲ್ಲರೀನ್ C₆₀",
  "cd.0":"ಇಲ್ಲ","cd.1":"ಸ್ವಲ್ಪ","cd.2":"ಹೌದು","cd.3":"ತುಂಬಾ ಚೆನ್ನಾಗಿ",
  "v.n":"C ಮೋಲ್‌ಗಳು","v.N":"ಇಂಗಾಲದ ಪರಮಾಣುಗಳು","v.co2":"ಉರಿದರೆ CO₂","v.b":"ಪ್ರತಿ ಪರಮಾಣುವಿನ ಬಂಧಗಳು","v.c":"ವಾಹಕವೇ?","v.h":"ಕಾಠಿಣ್ಯ (ಮೋಸ್)","v.ct":"ಕ್ಯಾರೆಟ್","v.area":"ಪದರದ ವಿಸ್ತೀರ್ಣ",
  "t1":"{m} g {F} = {n} ಮೋಲ್ ಇಂಗಾಲ: ಸುಮಾರು {N} ಪರಮಾಣುಗಳು.",
  "t2.dia":"ವಜ್ರದಲ್ಲಿ ಪ್ರತಿ ಪರಮಾಣು ಬೇರೆ 4 ಪರಮಾಣುಗಳೊಂದಿಗೆ ತ್ರಿಆಯಾಮದ ಜಾಲದಲ್ಲಿ ಬಂಧಿತ. ಯಾವ ಬಂಧವೂ ಸುಲಭವಾಗಿ ಮುರಿಯದು, ಆದ್ದರಿಂದ ಇದು ಅತ್ಯಂತ ಕಠಿಣ ನೈಸರ್ಗಿಕ ವಸ್ತು. ಮುಕ್ತ ಇಲೆಕ್ಟ್ರಾನ್ ಇಲ್ಲ: ವಿದ್ಯುತ್ ವಾಹಕವಲ್ಲ.",
  "t2.gra":"ಗ್ರಾಫೈಟ್‌ನಲ್ಲಿ ಪ್ರತಿ ಪರಮಾಣು ಬೇರೆ 3 ಪರಮಾಣುಗಳೊಂದಿಗೆ ಸಮತಟ್ಟಾದ ಷಡ್ಭುಜ ಪದರಗಳಲ್ಲಿ ಬಂಧಿತ. ದುರ್ಬಲ ಬಲಗಳು ಪದರಗಳನ್ನು ಹಿಡಿದಿವೆ, ಅವು ಜಾರುತ್ತವೆ: ಗ್ರಾಫೈಟ್ ಮೃದು, ನುಣುಪು. 4ನೇ ಇಲೆಕ್ಟ್ರಾನ್ ಮುಕ್ತ, ಆದ್ದರಿಂದ ವಾಹಕ.",
  "t2.gph":"ಗ್ರಾಫೀನ್ ಎಂದರೆ ಗ್ರಾಫೈಟ್‌ನ ಒಂದೇ ಒಂದು ಪದರ, ಒಂದು ಪರಮಾಣುವಿನಷ್ಟು ದಪ್ಪ. ತೂಕಕ್ಕೆ ಹೋಲಿಸಿದರೆ ತುಂಬಾ ಬಲಿಷ್ಠ, ವಿದ್ಯುತ್ತನ್ನು ತುಂಬಾ ಚೆನ್ನಾಗಿ ಹರಿಸುತ್ತದೆ.",
  "t2.coal":"ಕಲ್ಲಿದ್ದಲು ಮುಖ್ಯವಾಗಿ ಕ್ರಮಬದ್ಧ ವಿನ್ಯಾಸವಿಲ್ಲದ (ಅಸ್ಫಟಿಕ) ಇಂಗಾಲ, ಜೊತೆಗೆ ಸ್ವಲ್ಪ ಹೈಡ್ರೋಜನ್, ಗಂಧಕ ಮತ್ತು ಬೂದಿ.",
  "t2.ful":"ಫುಲ್ಲರೀನ್ C₆₀ ನಲ್ಲಿ 60 ಇಂಗಾಲದ ಪರಮಾಣುಗಳು ಟೊಳ್ಳಾದ ಫುಟ್‌ಬಾಲ್ ಆಕಾರದಲ್ಲಿವೆ: 20 ಷಡ್ಭುಜಗಳು, 12 ಪಂಚಭುಜಗಳು.",
  "t3":"ಕೇಳಿ: ವಜ್ರ ಮತ್ತು ಗ್ರಾಫೈಟ್ ಎರಡೂ ಇಂಗಾಲ. ವಿಜ್ಞಾನಿ ಇದನ್ನು ಹೇಗೆ ಸಾಬೀತುಪಡಿಸುತ್ತಾರೆ? (ಉರಿಸಿ: ಯಾವುದರ {m} g ಆದರೂ {co2} g CO₂ ಮಾತ್ರ ನೀಡುತ್ತದೆ.)",
  "t4.ring":"ಆಭರಣಕಾರರು ವಜ್ರವನ್ನು ಕ್ಯಾರೆಟ್‌ನಲ್ಲಿ ತೂಗುತ್ತಾರೆ: 1 ಕ್ಯಾರೆಟ್ = 0.2 g. ವಜ್ರದ ತುದಿಯ ಉಪಕರಣಗಳು ಗಾಜು ಮತ್ತು ಬಂಡೆಯನ್ನು ಕತ್ತರಿಸುತ್ತವೆ.",
  "t4.pencil":"ಪೆನ್ಸಿಲ್‌ನ 'ಸೀಸ' ನಿಜವಾಗಿ ಗ್ರಾಫೈಟ್ ಮತ್ತು ಜೇಡಿಮಣ್ಣಿನ ಮಿಶ್ರಣ. ಗ್ರಾಫೈಟ್ ಪದರಗಳು ಕಾಗದದ ಮೇಲೆ ಉಳಿಯುತ್ತವೆ. ಗ್ರಾಫೈಟ್‌ನಿಂದ ವಿದ್ಯುದ್ವಾರಗಳು ಮತ್ತು ಒಣ ಕೀಲೆಣ್ಣೆಗಳೂ ತಯಾರಾಗುತ್ತವೆ.",
  "t4.coal":"ವಿದ್ಯುತ್ ಸ್ಥಾವರಗಳು ಕಲ್ಲಿದ್ದಲು ಉರಿಸುತ್ತವೆ: ಪ್ರತಿ 12 g ಇಂಗಾಲದಿಂದ 44 g CO₂ ಆಗುತ್ತದೆ, ಇದು ಹಸಿರುಮನೆ ಅನಿಲ. ಆದ್ದರಿಂದ ಕಲ್ಲಿದ್ದಲು ವಿದ್ಯುತ್ ಗಾಳಿಗೆ ಹೆಚ್ಚು CO₂ ಸೇರಿಸುತ್ತದೆ.",
  "t4.graphene":"1 m² ಗ್ರಾಫೀನ್‌ನ ತೂಕ ಸುಮಾರು 0.77 mg ಮಾತ್ರ. ಬಾಗುವ ಪರದೆಗಳು, ವೇಗದ ಚಿಪ್‌ಗಳು, ಉತ್ತಮ ಬ್ಯಾಟರಿಗಳಿಗಾಗಿ ಎಂಜಿನಿಯರ್‌ಗಳು ಇದನ್ನು ಪರೀಕ್ಷಿಸುತ್ತಿದ್ದಾರೆ.",
  "c.slide":"ಪದರಗಳು ಜಾರುತ್ತವೆ","c.one":"ಒಂದು ಪದರ, ಒಂದು ಪರಮಾಣು ದಪ್ಪ","c.jumble":"ಕ್ರಮಬದ್ಧ ವಿನ್ಯಾಸವಿಲ್ಲ","c.lat":"ಪರಮಾಣುಗಳು ಹೇಗೆ ಜೋಡಣೆಯಾಗಿವೆ","c.mixed":"ಮಿಶ್ರ",
  "c.ex.ring":"ಕಠಿಣ, ಹೊಳೆಯುವ","c.ex.pencil":"ಪದರಗಳು ಕಾಗದದಲ್ಲಿ ಉಳಿಯುತ್ತವೆ","c.ex.coal":"ಉರಿದು CO₂ ಆಗುತ್ತದೆ","c.ex.graphene":"ಇಲೆಕ್ಟ್ರಾನ್‌ಗಳು ವೇಗವಾಗಿ ಓಡುತ್ತವೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} g {F}. ಇದು ಎಷ್ಟು ಮೋಲ್ ಮತ್ತು ಎಷ್ಟು ಪರಮಾಣು ಇಂಗಾಲ? ಸಂಪೂರ್ಣ ಉರಿದರೆ ಎಷ್ಟು CO₂ ಆಗುತ್ತದೆ?",
  "a1":"n = {n} ಮೋಲ್, N = {N}, CO₂ = {co2} g",
  "q2":"ಒಂದು ವಜ್ರದ ತೂಕ {k} ಕ್ಯಾರೆಟ್ (1 ಕ್ಯಾರೆಟ್ = 0.2 g). ಅದರಲ್ಲಿ ಎಷ್ಟು ಇಂಗಾಲದ ಪರಮಾಣುಗಳಿವೆ?",
  "s2a":"m = {k} × 0.2 = {m} g",
  "a2":"ಸುಮಾರು {N} ಪರಮಾಣುಗಳು",
  "q3":"ಒಂದು ವಿದ್ಯುತ್ ಸ್ಥಾವರ {y} % ಇಂಗಾಲವಿರುವ {x} kg ಕಲ್ಲಿದ್ದಲು ಉರಿಸುತ್ತದೆ. ಆ ಇಂಗಾಲದಿಂದ ಎಷ್ಟು CO₂ ಆಗುತ್ತದೆ?",
  "s3a":"ಇಂಗಾಲ = {x} × {y} ÷ 100 = {c} kg",
  "q4":"{F} ನ ಒಂದು ಸಣ್ಣ ತುಂಡಿನಲ್ಲಿ {n} ಇಂಗಾಲದ ಪರಮಾಣುಗಳಿವೆ. ಪ್ರತಿ ಪರಮಾಣು ಬೇರೆ {b} ರೊಂದಿಗೆ ಬಂಧಿತ. ಎಷ್ಟು C–C ಬಂಧಗಳಿವೆ?",
  "s4a":"ಪ್ರತಿ ಬಂಧ 2 ಪರಮಾಣುಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ: ಬಂಧಗಳು = ಪರಮಾಣುಗಳು × ಪ್ರತಿಯೊಂದರ ಬಂಧ ÷ 2",
  "a4":"{B} ಬಂಧಗಳು",
  "u.mol":"ಮೋಲ್","und.ct":"{k} ಕ್ಯಾರೆಟ್ = {m} g"
 }
},
kw:{
  en:{law:["allotrope","allotropy","forms of carbon","carbon allotrope","diamond","graphite","graphene","fullerene","buckyball","amorphous carbon"],
    ex:{ring:["diamond ring","engagement ring","carat"],pencil:["pencil"],coal:[" coal","coal mine","coal power","amorphous"],graphene:["graphene","transistor"]},
    param:{m:["mass"]},cb:["allotrop","graphite","graphene","fulleren","amorphous carbon"],gram:["gram"],ct:["carat","ct "],
    fdia:["diamond"],fgra:["graphite","pencil"],fgph:["graphene"],fcoal:["coal","amorphous"],fful:["fulleren","buckyball","c60","c₆₀"]},
  es:{law:["alótropo","alotropía","formas del carbono","diamante","grafito","grafeno","fulereno","carbono amorfo"],
    ex:{ring:["anillo","quilate","joya"],pencil:["lápiz"],coal:["carbón mineral","hulla","mina de carbón","amorfo"],graphene:["grafeno","transistor"]},
    param:{m:["masa"]},cb:["alótrop","grafito","grafeno","fulereno","carbono amorfo"],gram:["gramo"],ct:["quilate"],
    fdia:["diamante"],fgra:["grafito","lápiz"],fgph:["grafeno"],fcoal:["carbón","hulla","amorfo"],fful:["fulereno"]},
  hi:{law:["अपररूप","कार्बन के रूप","हीरा","हीरे","ग्रेफाइट","ग्राफीन","फुलरीन","अक्रिस्टलीय कार्बन"],
    ex:{ring:["अँगूठी","अंगूठी","कैरेट"],pencil:["पेंसिल"],coal:["पत्थर का कोयला","कोयला खदान","अक्रिस्टलीय"],graphene:["ग्राफीन","चिप"]},
    param:{m:["द्रव्यमान"]},cb:["अपररूप","कैरेट","ग्रेफाइट","ग्राफीन","फुलरीन","अक्रिस्टलीय"],gram:["ग्राम"],ct:["कैरेट"],
    fdia:["हीरा","हीरे"],fgra:["ग्रेफाइट","पेंसिल"],fgph:["ग्राफीन"],fcoal:["कोयला","कोयले","अक्रिस्टलीय"],fful:["फुलरीन"]},
  te:{law:["కార్బన్ రూపాంతర","రూపాంతరాలు","వజ్రం","వజ్రపు","గ్రాఫైట్","గ్రాఫీన్","ఫుల్లరీన్","అస్ఫటిక కార్బన్"],
    ex:{ring:["ఉంగరం","క్యారెట్"],pencil:["పెన్సిల్"],coal:["నేలబొగ్గు","బొగ్గు గని","అస్ఫటిక"],graphene:["గ్రాఫీన్","చిప్"]},
    param:{m:["ద్రవ్యరాశి"]},cb:["రూపాంతరాలు","క్యారెట్","గ్రాఫైట్","గ్రాఫీన్","ఫుల్లరీన్","అస్ఫటిక"],gram:["గ్రాము","గ్రాం"],ct:["క్యారెట్"],
    fdia:["వజ్ర"],fgra:["గ్రాఫైట్","పెన్సిల్"],fgph:["గ్రాఫీన్"],fcoal:["బొగ్గు","అస్ఫటిక"],fful:["ఫుల్లరీన్"]},
  ta:{law:["புறவேற்றுமை","கார்பனின் வடிவ","வைரம்","வைர","கிராஃபைட்","கிராஃபீன்","ஃபுல்லரீன்","படிகமற்ற கார்பன்"],
    ex:{ring:["மோதிரம்","கேரட்"],pencil:["பென்சில்"],coal:["நிலக்கரி","படிகமற்ற"],graphene:["கிராஃபீன்","சிப்"]},
    param:{m:["நிறை"]},cb:["புறவேற்றுமை","கேரட்","கிராஃபைட்","கிராஃபீன்","ஃபுல்லரீன்","படிகமற்ற"],gram:["கிராம்"],ct:["கேரட்"],
    fdia:["வைர"],fgra:["கிராஃபைட்","பென்சில்"],fgph:["கிராஃபீன்"],fcoal:["நிலக்கரி","படிகமற்ற"],fful:["ஃபுல்லரீன்"]},
  kn:{law:["ಬಹುರೂಪ","ಇಂಗಾಲದ ರೂಪ","ವಜ್ರ","ಗ್ರಾಫೈಟ್","ಗ್ರಾಫೀನ್","ಫುಲ್ಲರೀನ್","ಅಸ್ಫಟಿಕ ಇಂಗಾಲ"],
    ex:{ring:["ಉಂಗುರ","ಕ್ಯಾರೆಟ್"],pencil:["ಪೆನ್ಸಿಲ್"],coal:["ಕಲ್ಲಿದ್ದಲು","ಅಸ್ಫಟಿಕ"],graphene:["ಗ್ರಾಫೀನ್","ಚಿಪ್"]},
    param:{m:["ರಾಶಿ"]},cb:["ಬಹುರೂಪ","ಕ್ಯಾರೆಟ್","ಗ್ರಾಫೈಟ್","ಗ್ರಾಫೀನ್","ಫುಲ್ಲರೀನ್","ಅಸ್ಫಟಿಕ"],gram:["ಗ್ರಾಂ"],ct:["ಕ್ಯಾರೆಟ್"],
    fdia:["ವಜ್ರ"],fgra:["ಗ್ರಾಫೈಟ್","ಪೆನ್ಸಿಲ್"],fgph:["ಗ್ರಾಫೀನ್"],fcoal:["ಕಲ್ಲಿದ್ದಲು","ಅಸ್ಫಟಿಕ"],fful:["ಫುಲ್ಲರೀನ್"]}
}
});
})(window.TB);
