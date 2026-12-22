// Decomposers & Composting — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='decomposition', tx=TB.tr(ID);
// Waste left after d days: M = 100 % × ½^(d ÷ h). The half-life h is h₂₀ (at 20 °C, good moisture) divided by two factors:
// warmth f = 2^((T − 20) ÷ 10) (microbes work about twice as fast for every 10 °C, up to about 50 °C) and moisture m (best near 55 %, slow when dry or soggy).
const mFac=w=>clamp(1-Math.pow((w-55)/50,2),0.05,1);
TB.topic({
id:ID, subj:'bio', ord:49, short:'M = M₀ × ½^(d ÷ h)',
hint:[],
route:[{kw:'dc',s:14}],
formula:'M = M₀ × ½<sup>d ÷ h</sup>',
params:{ T:{l:'p.T',u:'°C',min:0,max:50,step:1}, w:{l:'p.w',u:'%',min:10,max:90,step:5}, h:{l:'p.h',u:'',min:2,max:600,step:1}, d:{l:'p.d',u:'',min:1,max:365,step:1} },
examples:[
  {id:'pit',set:{T:30,w:55,h:20,d:40}},
  {id:'leaves',set:{T:15,w:60,h:60,d:180}},
  {id:'landfill',set:{T:20,w:20,h:300,d:365}},
  {id:'worms',set:{T:25,w:60,h:8,d:30}}
],
calc(p){ const T=clamp(+p.T||0,-10,80), w=clamp(+p.w||0,0,100), h0=Math.max(1,+p.h||1), d=Math.max(0,+p.d||0);
  const f=Math.pow(2,(T-20)/10), m=mFac(w), h=h0/(f*m), M=100*Math.pow(0.5,d/h);
  return {T,w,h0,d,f,m,h,M,gone:100-M,n:d/h}; },
vals(p,r,ex){ const D=tx('u.d');
  return [[tx('p.T'),fmt(r.T)+' °C'],[tx('v.f'),'× '+fmt(r.f,2)],[tx('p.w'),fmt(r.w)+' %'],[tx('v.m'),'× '+fmt(r.m,2)],[tx('p.h'),fmt(r.h0)+' '+D],[tx('v.h'),fmt(r.h,1)+' '+D],[tx('p.d'),fmt(r.d)+' '+D],[tx('v.M'),fmt(r.M,1)+' %']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), D=v=>S(v===1?'day1':'days',{n:fmt(v)});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={T:fmt(r.T),w:fmt(r.w),D:D(r.d),H0:D(r.h0),h0:fmt(r.h0),f:fmt(r.f,2),m:fmt(r.m,2),h:fmt(r.h,1),M:fmt(r.M,1),n:fmt(r.n,1)};
  out.push(S(['pit','leaves','landfill','worms'].includes(ex.id)?'s.'+ex.id:'s.other',v));
  out.push(S('idea'));
  out.push(S('half',v));
  out.push(r.n<1?S('less',v):S(r.M<0.05?'halvesZero':'halves',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{T:fmt(r.T),f:fmt(r.f,2),w:fmt(r.w),m:fmt(r.m,2),h:fmt(r.h,1),d:fmt(r.d),M:fmt(r.M,1)}),tx('t2'),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, k=fin?1:clamp((t%7)/5,0,1), dNow=r.d*k, mNow=100*Math.pow(0.5,dNow/r.h), s=Math.sqrt(mNow/100);
  sky(c,W,H,id==='leaves'?'#1b3a26':THEME.sky2,id==='leaves'?'#0d1f14':THEME.sky);
  const gy=330;
  c.fillStyle='#6d4c41'; c.fillRect(0,gy,560,H-gy); c.fillStyle='#5d4037'; for(let i=0;i<14;i++){ c.beginPath(); c.arc((i*83)%560,gy+30+(i*47)%180,6,0,7); c.fill(); }
  c.fillStyle=id==='landfill'?'#8d8d6e':'#7cb342'; c.fillRect(0,gy-10,560,12);
  // the waste: pieces that shrink as days pass (dark compost appears in their place)
  const piece=(x,y,sz,col,i)=>{ c.fillStyle=col; c.beginPath(); c.ellipse(x,y,sz,sz*0.6,i,0,7); c.fill(); };
  if(id==='pit'||id==='worms'){ const bx=id==='pit'?120:110, bw=id==='pit'?320:340, top=id==='pit'?gy+10:gy-110, bh=id==='pit'?170:230;
    if(id==='worms'){ c.fillStyle='#455a64'; rr(c,bx-10,top-10,bw+20,bh+20,12); c.fill(); }
    c.fillStyle='#3e2723'; rr(c,bx,top,bw,bh,8); c.fill();
    c.fillStyle='#212121'; c.fillRect(bx,top+bh-bh*(1-s)*0.7,bw,bh*(1-s)*0.7);
    const cols=['#ff9800','#8bc34a','#ffeb3b','#e53935','#a1887f','#cddc39'];
    for(let i=0;i<22;i++) piece(bx+20+(i*61)%(bw-40),top+20+(i*37)%(bh*0.55),16*s+2,cols[i%6],i);
    if(id==='worms'){ for(let j=0;j<6;j++){ c.strokeStyle='#e57373'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); for(let q=0;q<8;q++){ const x=bx+30+((j*53+t*20*(j%2?1:-1))%(bw-60)+(bw-60))%(bw-60)+q*6, y=top+bh*0.6+j*12+Math.sin(q*0.9+t*4+j)*6; q?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); } c.lineCap='butt'; }
    label(c,tx('c.ex.'+id),280,id==='pit'?gy-40:top-30,THEME.ink,15); }
  else if(id==='leaves'){ c.fillStyle='#4e342e'; [60,250,470].forEach(x=>{ c.fillRect(x-14,40,28,gy-40); }); c.fillStyle='#2e7d32'; [60,250,470].forEach((x,i)=>{ c.beginPath(); c.arc(x,60,80,0,7); c.fill(); });
    const cols=['#e65100','#ffb300','#8d6e63','#c62828'];
    for(let i=0;i<40;i++) piece(30+(i*53)%500,gy-6-(i%4)*8*s,14*s+2,cols[i%4],i*0.8);
    if(!fin){ const f=(t*0.25)%1; piece(300+Math.sin(t*2)*40,40+f*(gy-60),12,'#ffb300',t); }
    c.fillStyle='#d7ccc8'; [[150,gy-4],[380,gy-4]].forEach(([x,y])=>{ c.fillRect(x-3,y-14,6,14); c.beginPath(); c.arc(x,y-14,12*(1.2-s*0.6),Math.PI,0); c.fill(); });
    label(c,tx('c.ex.leaves'),280,gy+60,THEME.ink,15); }
  else { // landfill: a packed, dry pile under a cover
    c.fillStyle='#5d5d4a'; c.beginPath(); c.moveTo(40,gy); c.lineTo(160,gy-150); c.lineTo(400,gy-150); c.lineTo(520,gy); c.fill();
    const cols=['#90a4ae','#ff9800','#1e88e5','#8bc34a','#eceff1'];
    for(let i=0;i<30;i++) piece(120+(i*67)%320,gy-20-(i*29)%120,10*(i%5===0?1:s)+3,cols[i%5],i);
    c.fillStyle='rgba(30,30,30,0.55)'; c.fillRect(40,gy-170,480,18);
    for(let i=0;i<3;i++){ const yy=gy-180-((t*25+i*40)%110); c.fillStyle='rgba(180,180,180,'+(fin?0.3:0.5)+')'; c.beginPath(); c.arc(220+i*60,yy,10,0,7); c.fill(); }
    label(c,tx('c.gas'),300,gy-280,THEME.muted,12); label(c,tx('c.ex.landfill'),280,gy+60,THEME.ink,15); }
  // microbes (decomposers): more and faster when warm and moist
  const nb=clamp(Math.round(4+10*Math.min(2,r.f)*r.m),2,24);
  for(let i=0;i<nb;i++){ const a=t*(0.6+r.f*0.4)+i*1.7, x=60+((i*97)%440)+Math.cos(a)*10, y=gy+40+((i*31)%120)+Math.sin(a)*8; c.fillStyle=i%3?'#aed581':'#fff176'; c.beginPath(); c.ellipse(x,y,5,3,a,0,7); c.fill(); }
  label(c,tx('c.day',{d:fmt(dNow,0),M:fmt(mNow,0)}),280,H-24,THEME.gold,15);
  readout(c,['h = '+fmt(r.h0)+' ÷ ('+fmt(r.f,2)+' × '+fmt(r.m,2)+') = '+fmt(r.h,1),'M = 100 % × ½^('+fmt(r.d)+' ÷ '+fmt(r.h,1)+') = '+fmt(r.M,1)+' %'],580,12);
  // right: % left against days
  const gx=610, gyy=120, gw=320, gh=250, maxD=Math.max(r.d,Math.min(4*r.h,1000),1), X=d=>gx+d/maxD*gw, Y=m=>gyy+gh-m/100*gh;
  c.fillStyle=THEME.panel; rr(c,580,100,370,330,12); c.fill();
  c.strokeStyle=THEME.grid; c.lineWidth=1; [0,25,50,75,100].forEach(v=>{ c.beginPath(); c.moveTo(gx,Y(v)); c.lineTo(gx+gw,Y(v)); c.stroke(); c.fillStyle=THEME.muted; c.font='700 10px '+CF; c.textAlign='right'; c.fillText(v+' %',gx-4,Y(v)+3); });
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let i=0;i<=60;i++){ const d=maxD*i/60, m=100*Math.pow(0.5,d/r.h); i?c.lineTo(X(d),Y(m)):c.moveTo(X(d),Y(m)); } c.stroke();
  c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(Math.min(r.h,maxD)),Y(50)); c.lineTo(X(Math.min(r.h,maxD)),Y(0)); c.moveTo(gx,Y(50)); c.lineTo(X(Math.min(r.h,maxD)),Y(50)); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.force; c.beginPath(); c.arc(X(dNow),Y(mNow),7,0,7); c.fill();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='center'; c.fillText('0',gx,gyy+gh+14); c.fillText(fmt(maxD,0),gx+gw-8,gyy+gh+14); c.fillText(tx('c.xax'),gx+gw/2,gyy+gh+30,280);
  c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tx('c.yax'),gx,gyy-6,300);
  c.fillStyle=THEME.panel; rr(c,580,440,370,90,12); c.fill();
  [[tx('c.warm'),r.f,THEME.fric],[tx('c.wet'),r.m,THEME.vel]].forEach(([l,v,col],i)=>{ const y=458+i*36; c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(l,594,y+10,120);
    c.fillStyle=col; rr(c,720,y,Math.max(4,clamp(v/3,0,1)*150),18,5); c.fill(); c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText('× '+fmt(v,2),878,y+12,66); });
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const K=pick(['peel','plas','paper','can','glass','leaf','cot']); return [{q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)}]; })()); },
_probG1(p,r,ex){
  const D=tx('u.d');
  const cur={from:true,q:tx('q1',{h:fmt(r.h0),T:fmt(r.T),w:fmt(r.w),d:fmt(r.d)}),steps:[`f = 2^((${fmt(r.T)} − 20) ÷ 10) = ${fmt(r.f,2)}; m = ${fmt(r.m,2)}`,`h = ${fmt(r.h0)} ÷ (${fmt(r.f,2)} × ${fmt(r.m,2)}) = ${fmt(r.h,1)} ${D}`,`M = 100 % × ½^(${fmt(r.d)} ÷ ${fmt(r.h,1)}) = ${fmt(r.M,1)} %`],ans:tx('a1',{h:fmt(r.h,1),M:fmt(r.M,1)})};
  const h2=pick([20,40,60,90]);
  const q2={q:tx('q2',{h:h2}),steps:[tx('s2a',{h:h2,a:h2/2}),tx('s2b',{h:h2,b:h2*2})],ans:tx('a2',{a:h2/2,b:h2*2})};
  const h3=pick([10,14,20,30]), n3=pick([2,3,4]), M3=100/Math.pow(2,n3);
  const q3={q:tx('q3',{h:h3,d:h3*n3}),steps:[`${h3*n3} ÷ ${h3} = ${n3}`,`100 % × ½^${n3} = ${fmt(M3,2)} %`],ans:fmt(M3,2)+' %'};
  const h4=pick([15,20,30]), m4=pick([50,25]);
  const q4={q:tx('q4',{h:h4,m:m4}),steps:[`h = ${h4} ÷ ${fmt(m4/100,2)}`,`= ${h4*100/m4} ${D}`],ans:tx('a4',{h:h4*100/m4})};
  return [cur,q2,q3,q4];
},
// "30 °C" → T; "60 % moisture" → w; "half-life 20 days" → h; "after 40 days" → d
parse(q,nums,setP,x){
  const raw=(x.raw||'').toLowerCase(), K=x.KW, aft=n=>raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), bef=n=>{ const prev=nums.filter(m=>m.at<n.at).pop(), st=prev?prev.at+(raw.slice(prev.at).match(/^-?\d+(?:\.\d+)?/)||[''])[0].length:0; return raw.slice(Math.max(st,n.at-30),n.at); };
  nums.forEach(n=>{ if(n.kind==='used') return; const a=aft(n);
    if(n.kind==='angle'||(!n.kind&&/^(°|℃|c\b|celsius|grad)/.test(a))){ setP('T',n.v); n.kind='used'; return; }
    if(a[0]==='%'){ setP('w',n.v); n.kind='used'; return; }
    if((K.dayw||[]).some(w=>a.startsWith(w))){ if(x.has(bef(n),K.hl)) setP('h',n.v); else setP('d',n.v); n.kind='used'; } }); },
tests:[
  ["en","kitchen compost pit at 30 °C, 55 % moisture: scraps have a half-life of 20 days. how much is left after 40 days?","pit",{"T":30,"w":55,"h":20,"d":40}],
  ["en","fallen leaves decomposing on the forest floor at 15 °C, 60 % moisture, half-life 60 days, after 180 days","leaves",{"T":15,"w":60,"h":60,"d":180}],
  ["en","food waste in a landfill vs compost: 20 °C, only 20 % moisture, half-life 300 days, after 365 days","landfill",{"T":20,"w":20,"h":300,"d":365}],
  ["en","earthworms in a vermicompost bin at 25 °C, 60 % moisture, half-life 8 days, after 30 days","worms",{"T":25,"w":60,"h":8,"d":30}],
  ["es","lombrices en un vermicompost a 25 °C, 60 % de humedad, vida media de 8 días, después de 30 días","worms",{"T":25,"w":60,"h":8,"d":30}],
  ["hi","रसोई का कम्पोस्ट गड्ढा 30 °C पर, 55 % नमी, अर्ध-आयु 20 दिन, 40 दिन बाद","pit",{"T":30,"w":55,"h":20,"d":40}],
  ["te","అడవిలో రాలిన ఆకులు కుళ్ళిపోవడం: 15 °C, 60 % తేమ, అర్ధ జీవిత కాలం 60 రోజులు, 180 రోజుల తర్వాత","leaves",{"T":15,"w":60,"h":60,"d":180}],
  ["ta","குப்பைக் கிடங்கு, மட்கு உரம் ஒப்பீடு: 20 °C, 20 % ஈரம், அரை ஆயுள் 300 நாட்கள், 365 நாட்களுக்குப் பின்","landfill",{"T":20,"w":20,"h":300,"d":365}],
  ["kn","ಎರೆಹುಳು ಗೊಬ್ಬರದ ಪೆಟ್ಟಿಗೆ 25 °C, 60 % ತೇವಾಂಶ, ಅರ್ಧಾಯುಷ್ಯ 8 ದಿನ, 30 ದಿನಗಳ ನಂತರ","worms",{"T":25,"w":60,"h":8,"d":30}]
],
i18n:{
 en:{
  "sw.day1":"{n} day","sw.days":"{n} days","sw.s.pit":"Kitchen peels go into a compost pit at {T} °C (how warm) and {w} % moisture (how wet). We check after {D}.","sw.s.leaves":"Fallen leaves lie on the forest floor at {T} °C (how warm) and {w} % moisture (how wet). We check after {D}.","sw.s.landfill":"Food waste is buried in a landfill at {T} °C (how warm) and {w} % moisture (how wet). We check after {D}.","sw.s.worms":"Food scraps go into a bin full of earthworms at {T} °C (how warm) and {w} % moisture (how wet). We check after {D}.","sw.s.other":"Waste is left to rot at {T} °C (how warm) and {w} % moisture (how wet). We check after {D}.","sw.idea":"<b>Decomposers</b> (tiny bacteria and fungi, helped by earthworms) eat dead plants and food waste and turn it into soil food. They work fastest when warm and damp.","sw.half":"The <b>half-life</b> is how long it takes to rot half the waste: {H0} at 20 °C and just-right moisture. Warmth multiplies their speed by {f}, moisture by {m}, so now: {h0} ÷ ({f} × {m}) ≈ <b>{h} days</b>.","sw.less":"{D} is less than one half-life, so less than half has rotted: <b>{M} %</b> is left.","sw.halves":"{D} ÷ {h} = {n}: the waste is cut in half about {n} times, so <b>{M} %</b> is left.","sw.halvesZero":"{D} ÷ {h} = {n}: the waste is cut in half about {n} times, so <b>almost 0 %</b> is left: it has all turned to compost.","sw.try":"Try it: raise the temperature by 10 °C: the microbes work about twice as fast and the gold \"% left\" drops.",
  "g1t1":"Biodegradable waste (peels, leaves, paper, cotton) is broken down by bacteria and fungi; non-biodegradable waste (plastic, glass, metal cans) is not, and can stay for hundreds of years. Separate wet and dry waste: compost the wet, recycle the dry.","g1q":"Biodegradable or non-biodegradable? {x}","g1i.peel":"banana peel","g1i.plas":"plastic bag","g1i.paper":"newspaper","g1i.can":"aluminium can","g1i.glass":"glass bottle","g1i.leaf":"fallen leaves","g1i.cot":"old cotton cloth","g1s1":"Ask: can bacteria and fungi break it down?","g1s2":"Things made by living things usually can; plastic, glass and metal cannot","g1a.peel":"biodegradable: compost it","g1a.plas":"non-biodegradable: reuse or recycle","g1a.paper":"biodegradable: recycle or compost","g1a.can":"non-biodegradable: recycle","g1a.glass":"non-biodegradable: reuse or recycle","g1a.leaf":"biodegradable: compost it","g1a.cot":"biodegradable: reuse, then compost",
  "name":"Decomposers & Composting",
  "fsub":"M = % of the waste left, d = days, h = half-life (days to lose half) = h₂₀ ÷ (2^((T − 20) ÷ 10) × m), m = moisture factor (best near 55 %)",
  "idea":"Decomposers (bacteria, fungi) and helpers such as earthworms break dead plants and food waste into simple substances, returning nutrients to the soil. They work faster when warm and moist and need air; a compost heap gives them all three.",
  "p.T":"temperature T","p.w":"moisture w","p.h":"half-life at 20 °C, h₂₀ (days)","p.d":"days passed d",
  "ex.pit":"🥕 Kitchen compost pit at home","ex.leaves":"🍂 Fallen leaves in a forest","ex.landfill":"🗑️ Landfill or compost?","ex.worms":"🪱 Earthworms in a compost bin",
  "u.d":"days","v.f":"warmth factor","v.m":"moisture factor","v.h":"half-life now h","v.M":"waste left M",
  "t1":"At {T} °C the microbes work × {f}, and at {w} % moisture × {m}, so the half-life is {h} days. After {d} days, {M} % of the waste is left.",
  "t2":"Why: decomposers are living things. Warmth speeds up their enzymes (about × 2 for every 10 °C, up to about 50 °C), water lets them move and feed, and air lets them respire. Too dry or waterlogged, and they slow down.",
  "t3.pit":"Peels, leftover vegetables and tea leaves rot into dark compost in a few weeks. Turning the heap adds air, and mixing green waste with dry leaves keeps the moisture right. Meat and oily food are best kept out.",
  "t3.leaves":"Leaf litter feeds fungi, bacteria and small animals on the forest floor. Their work returns nitrogen and other nutrients to the soil for the trees: without decomposers, dead leaves would pile up for years.",
  "t3.landfill":"In a landfill, waste is packed tight and kept dry, so it rots very slowly, and without air it gives off methane, a greenhouse gas. Composting the same food waste turns it into useful manure in weeks.",
  "t3.worms":"Earthworms eat and mix the waste and their gut breaks it down further; their castings (vermicompost) are a rich manure. Keep the bin moist and shaded, as worms need damp, cool conditions.",
  "t4":"Ask: what happens to the half-life if you raise the temperature by 10 °C? Try it. Then make the heap dry: which change matters more?",
  "q1":"On the board: half-life h₂₀ = {h} days at 20 °C, temperature {T} °C, moisture {w} %. Find the half-life now and the % of waste left after {d} days.",
  "a1":"h ≈ {h} days; ≈ {M} % left",
  "q2":"At 20 °C fallen leaves lose half their mass in {h} days. Using the rule \"twice as fast for every 10 °C\", find the half-life at 30 °C and at 10 °C.",
  "s2a":"30 °C: twice as fast → {h} ÷ 2 = {a} days",
  "s2b":"10 °C: half as fast → {h} × 2 = {b} days",
  "a2":"{a} days at 30 °C; {b} days at 10 °C",
  "q3":"Kitchen scraps in a compost pit have a half-life of {h} days. What % of the scraps is left after {d} days?",
  "q4":"A compost heap has a half-life of {h} days when kept moist. It dries out and the microbes work at only {m} % of their speed. Find the new half-life.",
  "a4":"{h} days",
  "c.ex.pit":"compost pit: food scraps","c.ex.leaves":"forest floor: leaf litter","c.ex.landfill":"landfill: packed, dry, no air","c.ex.worms":"worm bin: earthworms at work",
  "c.gas":"methane escapes","c.day":"day {d}: {M} % left","c.xax":"days","c.yax":"% of the waste left","c.warm":"warmth","c.wet":"moisture"
 },
 es:{
  "sw.day1":"{n} día","sw.days":"{n} días","sw.s.pit":"Las peladuras de la cocina van a un pozo de compost a {T} °C (cuánto calor hace) y con {w} % de humedad (cuánta agua hay). Lo revisamos después de {D}.","sw.s.leaves":"Las hojas caídas están en el suelo del bosque a {T} °C (cuánto calor hace) y con {w} % de humedad (cuánta agua hay). Lo revisamos después de {D}.","sw.s.landfill":"Los restos de comida se entierran en un vertedero a {T} °C (cuánto calor hace) y con {w} % de humedad (cuánta agua hay). Lo revisamos después de {D}.","sw.s.worms":"Los restos de comida van a una compostera llena de lombrices a {T} °C (cuánto calor hace) y con {w} % de humedad (cuánta agua hay). Lo revisamos después de {D}.","sw.s.other":"Se deja pudrir un residuo a {T} °C (cuánto calor hace) y con {w} % de humedad (cuánta agua hay). Lo revisamos después de {D}.","sw.idea":"Los <b>descomponedores</b> (bacterias y hongos diminutos, ayudados por las lombrices) se comen las plantas muertas y los restos de comida y los convierten en alimento para el suelo. Trabajan más rápido con calor y humedad.","sw.half":"La <b>vida media</b> es el tiempo que tarda en pudrirse la mitad del residuo: {H0} a 20 °C y con la humedad justa. El calor multiplica su velocidad por {f} y la humedad por {m}, así que ahora: {h0} ÷ ({f} × {m}) ≈ <b>{h} días</b>.","sw.less":"{D} es menos que una vida media, así que se ha podrido menos de la mitad: queda <b>{M} %</b>.","sw.halves":"{D} ÷ {h} = {n}: el residuo se reduce a la mitad unas {n} veces, así que queda <b>{M} %</b>.","sw.halvesZero":"{D} ÷ {h} = {n}: el residuo se reduce a la mitad unas {n} veces, así que queda <b>casi 0 %</b>: todo se ha convertido en compost.","sw.try":"Pruébalo: sube la temperatura 10 °C: los microbios trabajan casi el doble de rápido y el \"queda %\" dorado baja.",
  "g1t1":"Los residuos biodegradables (cáscaras, hojas, papel, algodón) los descomponen bacterias y hongos; los no biodegradables (plástico, vidrio, latas) no, y pueden durar cientos de años. Separa residuos húmedos y secos: composta los húmedos, recicla los secos.","g1q":"¿Biodegradable o no biodegradable? {x}","g1i.peel":"cáscara de plátano","g1i.plas":"bolsa de plástico","g1i.paper":"periódico","g1i.can":"lata de aluminio","g1i.glass":"botella de vidrio","g1i.leaf":"hojas caídas","g1i.cot":"tela vieja de algodón","g1s1":"Pregunta: ¿pueden descomponerlo bacterias y hongos?","g1s2":"Lo que viene de seres vivos suele poder; plástico, vidrio y metal no","g1a.peel":"biodegradable: compóstala","g1a.plas":"no biodegradable: reutiliza o recicla","g1a.paper":"biodegradable: recicla o composta","g1a.can":"no biodegradable: recicla","g1a.glass":"no biodegradable: reutiliza o recicla","g1a.leaf":"biodegradable: compóstalas","g1a.cot":"biodegradable: reutiliza y luego composta",
  "name":"Descomponedores y compostaje",
  "fsub":"M = % de residuos que queda, d = días, h = vida media (días para perder la mitad) = h₂₀ ÷ (2^((T − 20) ÷ 10) × m), m = factor de humedad (mejor cerca del 55 %)",
  "idea":"Los descomponedores (bacterias, hongos) y ayudantes como las lombrices convierten las plantas muertas y los restos de comida en sustancias simples y devuelven los nutrientes al suelo. Trabajan más rápido con calor y humedad y necesitan aire; un montón de compost les da las tres cosas.",
  "p.T":"temperatura T","p.w":"humedad w","p.h":"vida media a 20 °C, h₂₀ (días)","p.d":"días transcurridos d",
  "ex.pit":"🥕 Pozo de compost en casa","ex.leaves":"🍂 Hojas caídas en un bosque","ex.landfill":"🗑️ ¿Vertedero o compost?","ex.worms":"🪱 Lombrices en una compostera",
  "u.d":"días","v.f":"factor de calor","v.m":"factor de humedad","v.h":"vida media ahora h","v.M":"residuo que queda M",
  "t1":"A {T} °C los microbios trabajan × {f}, y con {w} % de humedad × {m}, así que la vida media es de {h} días. Tras {d} días queda el {M} % de los residuos.",
  "t2":"Por qué: los descomponedores son seres vivos. El calor acelera sus enzimas (unas 2 veces por cada 10 °C, hasta unos 50 °C), el agua les permite moverse y alimentarse, y el aire les permite respirar. Si está demasiado seco o encharcado, van más lentos.",
  "t3.pit":"Las cáscaras, las verduras sobrantes y las hojas de té se pudren y forman compost oscuro en pocas semanas. Voltear el montón añade aire, y mezclar restos verdes con hojas secas mantiene la humedad justa. Es mejor no echar carne ni comida grasienta.",
  "t3.leaves":"La hojarasca alimenta a hongos, bacterias y pequeños animales del suelo del bosque. Su trabajo devuelve nitrógeno y otros nutrientes al suelo para los árboles: sin descomponedores, las hojas muertas se acumularían durante años.",
  "t3.landfill":"En un vertedero los residuos están muy apretados y secos, así que se pudren muy despacio, y sin aire desprenden metano, un gas de efecto invernadero. Compostar esos mismos restos los convierte en abono útil en semanas.",
  "t3.worms":"Las lombrices comen y mezclan los residuos, y su intestino los descompone aún más; sus excrementos (humus de lombriz) son un abono muy rico. Mantén la compostera húmeda y a la sombra, porque las lombrices necesitan un lugar húmedo y fresco.",
  "t4":"Pregunta: ¿qué le pasa a la vida media si subes la temperatura 10 °C? Pruébalo. Luego seca el montón: ¿qué cambio importa más?",
  "q1":"En la pizarra: vida media h₂₀ = {h} días a 20 °C, temperatura {T} °C, humedad {w} %. Halla la vida media ahora y el % de residuos que queda tras {d} días.",
  "a1":"h ≈ {h} días; queda ≈ {M} %",
  "q2":"A 20 °C las hojas caídas pierden la mitad de su masa en {h} días. Con la regla \"el doble de rápido por cada 10 °C\", halla la vida media a 30 °C y a 10 °C.",
  "s2a":"30 °C: el doble de rápido → {h} ÷ 2 = {a} días",
  "s2b":"10 °C: la mitad de rápido → {h} × 2 = {b} días",
  "a2":"{a} días a 30 °C; {b} días a 10 °C",
  "q3":"Los restos de cocina de un pozo de compost tienen una vida media de {h} días. ¿Qué % de los restos queda tras {d} días?",
  "q4":"Un montón de compost tiene una vida media de {h} días si se mantiene húmedo. Se seca y los microbios trabajan solo al {m} % de su velocidad. Halla la nueva vida media.",
  "a4":"{h} días",
  "c.ex.pit":"pozo de compost: restos de comida","c.ex.leaves":"suelo del bosque: hojarasca","c.ex.landfill":"vertedero: apretado, seco, sin aire","c.ex.worms":"compostera: lombrices trabajando",
  "c.gas":"sale metano","c.day":"día {d}: queda {M} %","c.xax":"días","c.yax":"% de residuo que queda","c.warm":"calor","c.wet":"humedad"
 },
 hi:{
  "sw.day1":"{n} दिन","sw.days":"{n} दिन","sw.s.pit":"रसोई के छिलके {T} °C (कितनी गरमी) और {w} % नमी (कितना गीलापन) पर एक खाद गड्ढे में डाले जाते हैं। हम {D} बाद देखते हैं।","sw.s.leaves":"गिरी हुई पत्तियाँ {T} °C (कितनी गरमी) और {w} % नमी (कितना गीलापन) पर जंगल की ज़मीन पर पड़ी हैं। हम {D} बाद देखते हैं।","sw.s.landfill":"भोजन का कचरा {T} °C (कितनी गरमी) और {w} % नमी (कितना गीलापन) पर एक कचरा भराव स्थल में दबा दिया जाता है। हम {D} बाद देखते हैं।","sw.s.worms":"भोजन के टुकड़े {T} °C (कितनी गरमी) और {w} % नमी (कितना गीलापन) पर केंचुओं से भरे एक डिब्बे में डाले जाते हैं। हम {D} बाद देखते हैं।","sw.s.other":"कचरे को {T} °C (कितनी गरमी) और {w} % नमी (कितना गीलापन) पर सड़ने के लिए छोड़ा जाता है। हम {D} बाद देखते हैं।","sw.idea":"<b>अपघटक</b> (नन्हे जीवाणु और कवक, जिनकी मदद केंचुए करते हैं) मृत पौधों और भोजन के कचरे को खाकर उसे मिट्टी का भोजन बना देते हैं। वे गरम और नम जगह में सबसे तेज़ काम करते हैं।","sw.half":"<b>अर्ध-आयु</b> वह समय है जिसमें आधा कचरा सड़ जाता है: 20 °C और ठीक-ठीक नमी पर {H0}। गरमी उनकी रफ़्तार को {f} से गुणा करती है, नमी {m} से, इसलिए अब: {h0} ÷ ({f} × {m}) ≈ <b>{h} दिन</b>।","sw.less":"{D} एक अर्ध-आयु से कम है, इसलिए आधे से कम कचरा सड़ा है: <b>{M} %</b> बचा है।","sw.halves":"{D} ÷ {h} = {n}: कचरा लगभग {n} बार आधा होता है, इसलिए <b>{M} %</b> बचा है।","sw.halvesZero":"{D} ÷ {h} = {n}: कचरा लगभग {n} बार आधा होता है, इसलिए <b>लगभग 0 %</b> बचा है: सारा कचरा खाद बन गया है।","sw.try":"करके देखिए: ताप 10 °C बढ़ाइए: सूक्ष्मजीव लगभग दोगुनी तेज़ी से काम करते हैं और सुनहरा \"% बचा\" घट जाता है।",
  "g1t1":"जैवनिम्नीकरणीय कचरा (छिलके, पत्तियाँ, कागज़, सूती कपड़ा) जीवाणु और कवक तोड़ देते हैं; अजैवनिम्नीकरणीय कचरा (प्लास्टिक, काँच, धातु के डिब्बे) नहीं टूटता और सैकड़ों वर्ष रह सकता है। गीला और सूखा कचरा अलग करो: गीले से खाद बनाओ, सूखे का पुनर्चक्रण करो।","g1q":"जैवनिम्नीकरणीय या अजैवनिम्नीकरणीय? {x}","g1i.peel":"केले का छिलका","g1i.plas":"प्लास्टिक की थैली","g1i.paper":"अख़बार","g1i.can":"एल्युमिनियम का डिब्बा","g1i.glass":"काँच की बोतल","g1i.leaf":"गिरी हुई पत्तियाँ","g1i.cot":"पुराना सूती कपड़ा","g1s1":"पूछो: क्या जीवाणु और कवक इसे तोड़ सकते हैं?","g1s2":"सजीवों से बनी चीज़ें प्रायः टूट जाती हैं; प्लास्टिक, काँच और धातु नहीं","g1a.peel":"जैवनिम्नीकरणीय: खाद बनाओ","g1a.plas":"अजैवनिम्नीकरणीय: दोबारा उपयोग या पुनर्चक्रण","g1a.paper":"जैवनिम्नीकरणीय: पुनर्चक्रण या खाद","g1a.can":"अजैवनिम्नीकरणीय: पुनर्चक्रण","g1a.glass":"अजैवनिम्नीकरणीय: दोबारा उपयोग या पुनर्चक्रण","g1a.leaf":"जैवनिम्नीकरणीय: खाद बनाओ","g1a.cot":"जैवनिम्नीकरणीय: दोबारा उपयोग, फिर खाद",
  "name":"अपघटक और खाद बनाना",
  "fsub":"M = बचा कचरा (%), d = दिन, h = अर्ध-आयु (आधा घटने में दिन) = h₂₀ ÷ (2^((T − 20) ÷ 10) × m), m = नमी गुणांक (55 % के पास सबसे अच्छा)",
  "idea":"अपघटक (जीवाणु, कवक) और केंचुए जैसे सहायक मृत पौधों और भोजन के कचरे को सरल पदार्थों में तोड़कर पोषक तत्व मिट्टी में लौटाते हैं। गर्मी और नमी में वे तेज़ काम करते हैं और उन्हें हवा चाहिए; खाद का ढेर उन्हें ये तीनों देता है।",
  "p.T":"ताप T","p.w":"नमी w","p.h":"20 °C पर अर्ध-आयु h₂₀ (दिन)","p.d":"बीते दिन d",
  "ex.pit":"🥕 घर में रसोई कचरे का खाद गड्ढा","ex.leaves":"🍂 जंगल में गिरी पत्तियाँ","ex.landfill":"🗑️ कचरा भराव स्थल या खाद?","ex.worms":"🪱 खाद के डिब्बे में केंचुए",
  "u.d":"दिन","v.f":"ताप गुणांक","v.m":"नमी गुणांक","v.h":"अभी की अर्ध-आयु h","v.M":"बचा कचरा M",
  "t1":"{T} °C पर सूक्ष्मजीव × {f} और {w} % नमी पर × {m} काम करते हैं, इसलिए अर्ध-आयु {h} दिन है। {d} दिन बाद {M} % कचरा बचता है।",
  "t2":"क्यों: अपघटक सजीव हैं। गर्मी उनके एंज़ाइम तेज़ करती है (हर 10 °C पर लगभग 2 गुना, लगभग 50 °C तक), पानी उन्हें चलने और खाने देता है, और हवा उन्हें श्वसन करने देती है। बहुत सूखा या पानी भरा हो तो वे धीमे पड़ जाते हैं।",
  "t3.pit":"छिलके, बची सब्ज़ियाँ और चाय की पत्ती कुछ हफ़्तों में सड़कर गहरे रंग की खाद बन जाती हैं। ढेर पलटने से हवा मिलती है, और हरे कचरे में सूखी पत्तियाँ मिलाने से नमी ठीक रहती है। मांस और तैलीय भोजन न डालना बेहतर है।",
  "t3.leaves":"गिरी पत्तियाँ जंगल की ज़मीन पर कवक, जीवाणु और छोटे जीवों का भोजन हैं। उनका काम नाइट्रोजन और दूसरे पोषक तत्व पेड़ों के लिए मिट्टी में लौटाता है: अपघटकों के बिना मृत पत्तियाँ वर्षों तक जमा रहतीं।",
  "t3.landfill":"कचरा भराव स्थल पर कचरा कसकर दबा और सूखा रहता है, इसलिए वह बहुत धीरे सड़ता है, और हवा के बिना मीथेन छोड़ता है, जो एक हरितगृह गैस है। वही भोजन-कचरा खाद बनाने पर कुछ हफ़्तों में उपयोगी खाद बन जाता है।",
  "t3.worms":"केंचुए कचरा खाते और मिलाते हैं और उनकी आँत उसे और तोड़ती है; उनका मल (वर्मीकम्पोस्ट) समृद्ध खाद है। डिब्बे को नम और छाया में रखें, क्योंकि केंचुओं को नम, ठंडी जगह चाहिए।",
  "t4":"पूछिए: ताप 10 °C बढ़ाने पर अर्ध-आयु का क्या होता है? करके देखिए। फिर ढेर को सूखा कीजिए: कौन-सा बदलाव अधिक मायने रखता है?",
  "q1":"बोर्ड पर: 20 °C पर अर्ध-आयु h₂₀ = {h} दिन, ताप {T} °C, नमी {w} %। अभी की अर्ध-आयु और {d} दिन बाद बचा कचरा (%) ज्ञात कीजिए।",
  "a1":"h ≈ {h} दिन; ≈ {M} % बचा",
  "q2":"20 °C पर गिरी पत्तियाँ {h} दिनों में आधा द्रव्यमान खोती हैं। \"हर 10 °C पर दोगुना तेज़\" नियम से 30 °C और 10 °C पर अर्ध-आयु ज्ञात कीजिए।",
  "s2a":"30 °C: दोगुना तेज़ → {h} ÷ 2 = {a} दिन",
  "s2b":"10 °C: आधा तेज़ → {h} × 2 = {b} दिन",
  "a2":"30 °C पर {a} दिन; 10 °C पर {b} दिन",
  "q3":"खाद गड्ढे में रसोई कचरे की अर्ध-आयु {h} दिन है। {d} दिन बाद कितना % कचरा बचेगा?",
  "q4":"नम रखने पर एक खाद ढेर की अर्ध-आयु {h} दिन है। वह सूख जाता है और सूक्ष्मजीव अपनी गति के केवल {m} % पर काम करते हैं। नई अर्ध-आयु ज्ञात कीजिए।",
  "a4":"{h} दिन",
  "c.ex.pit":"खाद गड्ढा: भोजन का कचरा","c.ex.leaves":"जंगल की ज़मीन: गिरी पत्तियाँ","c.ex.landfill":"भराव स्थल: दबा, सूखा, बिना हवा","c.ex.worms":"केंचुआ डिब्बा: केंचुए काम पर",
  "c.gas":"मीथेन निकलती है","c.day":"दिन {d}: {M} % बचा","c.xax":"दिन","c.yax":"बचा कचरा (%)","c.warm":"गर्मी","c.wet":"नमी"
 },
 te:{
  "sw.day1":"{n} రోజు","sw.days":"{n} రోజులు","sw.s.pit":"వంటింటి తొక్కలు {T} °C (ఎంత వెచ్చగా), {w} % తేమ (ఎంత తడిగా) ఉన్న కంపోస్ట్ గుంతలోకి వెళ్తాయి. {D} గడిచాక చూస్తాం.","sw.s.leaves":"రాలిన ఆకులు {T} °C (ఎంత వెచ్చగా), {w} % తేమ (ఎంత తడిగా) ఉన్న అడవి నేలపై పడి ఉన్నాయి. {D} గడిచాక చూస్తాం.","sw.s.landfill":"ఆహార వ్యర్థాన్ని {T} °C (ఎంత వెచ్చగా), {w} % తేమ (ఎంత తడిగా) ఉన్న చెత్త డంప్‌లో పాతిపెడతారు. {D} గడిచాక చూస్తాం.","sw.s.worms":"మిగిలిన ఆహారం {T} °C (ఎంత వెచ్చగా), {w} % తేమ (ఎంత తడిగా) ఉన్న వానపాములతో నిండిన డబ్బాలోకి వెళ్తుంది. {D} గడిచాక చూస్తాం.","sw.s.other":"వ్యర్థాన్ని {T} °C (ఎంత వెచ్చగా), {w} % తేమ (ఎంత తడిగా) ఉన్న చోట కుళ్లిపోవడానికి వదిలేస్తారు. {D} గడిచాక చూస్తాం.","sw.idea":"<b>విచ్ఛిన్నకారులు</b> (చిన్న బ్యాక్టీరియా, శిలీంధ్రాలు, వానపాముల సహాయంతో) చనిపోయిన మొక్కలను, ఆహార వ్యర్థాన్ని తిని మట్టికి ఆహారంగా మారుస్తాయి. వెచ్చగా, తడిగా ఉన్నప్పుడు అవి అన్నిటికంటే వేగంగా పనిచేస్తాయి.","sw.half":"సగం వ్యర్థం కుళ్లిపోవడానికి పట్టే సమయమే <b>అర్ధ జీవిత కాలం</b>: 20 °C వద్ద, సరైన తేమలో {H0}. వెచ్చదనం వాటి వేగాన్ని {f} రెట్లు, తేమ {m} రెట్లు చేస్తుంది, కాబట్టి ఇప్పుడు: {h0} ÷ ({f} × {m}) ≈ <b>{h} రోజులు</b>.","sw.less":"{D} అనేది ఒక అర్ధ జీవిత కాలం కంటే తక్కువ, కాబట్టి సగం కంటే తక్కువ కుళ్లింది: <b>{M} %</b> మిగిలింది.","sw.halves":"{D} ÷ {h} = {n}: వ్యర్థం సుమారు {n} సార్లు సగం అవుతుంది, కాబట్టి <b>{M} %</b> మిగిలింది.","sw.halvesZero":"{D} ÷ {h} = {n}: వ్యర్థం సుమారు {n} సార్లు సగం అవుతుంది, కాబట్టి <b>దాదాపు 0 %</b> మిగిలింది: అంతా కంపోస్ట్‌గా మారిపోయింది.","sw.try":"ప్రయత్నించండి: ఉష్ణోగ్రతను 10 °C పెంచండి: సూక్ష్మజీవులు దాదాపు రెట్టింపు వేగంతో పనిచేస్తాయి, బంగారు రంగు \"% మిగిలింది\" తగ్గుతుంది.",
  "g1t1":"జీవక్షయమయ్యే చెత్త (తొక్కలు, ఆకులు, కాగితం, నూలు బట్ట) బ్యాక్టీరియా, శిలీంధ్రాల వల్ల విచ్ఛిన్నమవుతుంది; జీవక్షయం కాని చెత్త (ప్లాస్టిక్, గాజు, లోహపు డబ్బాలు) కాదు, వందల ఏళ్లు ఉండిపోవచ్చు. తడి, పొడి చెత్తను వేరు చేయండి: తడిదాన్ని ఎరువు చేయండి, పొడిదాన్ని పునర్వినియోగించండి.","g1q":"జీవక్షయమయ్యేదా కానిదా? {x}","g1i.peel":"అరటి తొక్క","g1i.plas":"ప్లాస్టిక్ సంచి","g1i.paper":"వార్తాపత్రిక","g1i.can":"అల్యూమినియం డబ్బా","g1i.glass":"గాజు సీసా","g1i.leaf":"రాలిన ఆకులు","g1i.cot":"పాత నూలు బట్ట","g1s1":"అడగండి: బ్యాక్టీరియా, శిలీంధ్రాలు దీన్ని విచ్ఛిన్నం చేయగలవా?","g1s2":"జీవుల నుంచి వచ్చినవి సాధారణంగా అవుతాయి; ప్లాస్టిక్, గాజు, లోహం కావు","g1a.peel":"జీవక్షయమయ్యేది: ఎరువు చేయండి","g1a.plas":"జీవక్షయం కానిది: మళ్లీ వాడండి లేదా పునర్వినియోగించండి","g1a.paper":"జీవక్షయమయ్యేది: పునర్వినియోగం లేదా ఎరువు","g1a.can":"జీవక్షయం కానిది: పునర్వినియోగించండి","g1a.glass":"జీవక్షయం కానిది: మళ్లీ వాడండి లేదా పునర్వినియోగించండి","g1a.leaf":"జీవక్షయమయ్యేది: ఎరువు చేయండి","g1a.cot":"జీవక్షయమయ్యేది: మళ్లీ వాడి, తర్వాత ఎరువు",
  "name":"విచ్ఛిన్నకారులు, కంపోస్ట్ తయారీ",
  "fsub":"M = మిగిలిన వ్యర్థం (%), d = రోజులు, h = అర్ధ జీవిత కాలం (సగం తగ్గడానికి రోజులు) = h₂₀ ÷ (2^((T − 20) ÷ 10) × m), m = తేమ కారకం (55 % దగ్గర ఉత్తమం)",
  "idea":"విచ్ఛిన్నకారులు (బ్యాక్టీరియా, శిలీంధ్రాలు), వానపాముల వంటి సహాయకులు చనిపోయిన మొక్కలను, ఆహార వ్యర్థాలను సరళ పదార్థాలుగా విడగొట్టి పోషకాలను మట్టికి తిరిగి ఇస్తాయి. వెచ్చదనం, తేమ ఉంటే వేగంగా పనిచేస్తాయి, వాటికి గాలి కావాలి; కంపోస్ట్ కుప్ప ఈ మూడూ ఇస్తుంది.",
  "p.T":"ఉష్ణోగ్రత T","p.w":"తేమ w","p.h":"20 °C వద్ద అర్ధ జీవిత కాలం h₂₀ (రోజులు)","p.d":"గడిచిన రోజులు d",
  "ex.pit":"🥕 ఇంట్లో వంటింటి కంపోస్ట్ గుంత","ex.leaves":"🍂 అడవిలో రాలిన ఆకులు","ex.landfill":"🗑️ చెత్త డంప్ లేదా కంపోస్ట్?","ex.worms":"🪱 కంపోస్ట్ డబ్బాలో వానపాములు",
  "u.d":"రోజులు","v.f":"వెచ్చదనం కారకం","v.m":"తేమ కారకం","v.h":"ఇప్పటి అర్ధ జీవిత కాలం h","v.M":"మిగిలిన వ్యర్థం M",
  "t1":"{T} °C వద్ద సూక్ష్మజీవులు × {f}, {w} % తేమ వద్ద × {m} పనిచేస్తాయి, కాబట్టి అర్ధ జీవిత కాలం {h} రోజులు. {d} రోజుల తర్వాత {M} % వ్యర్థం మిగులుతుంది.",
  "t2":"ఎందుకు: విచ్ఛిన్నకారులు జీవులు. వెచ్చదనం వాటి ఎంజైములను వేగవంతం చేస్తుంది (ప్రతి 10 °C కి దాదాపు 2 రెట్లు, దాదాపు 50 °C వరకు), నీరు అవి కదలడానికి, తినడానికి సహాయపడుతుంది, గాలి శ్వాసక్రియకు అవసరం. మరీ పొడిగా లేదా నీరు నిలిచి ఉంటే అవి నెమ్మదిస్తాయి.",
  "t3.pit":"తొక్కలు, మిగిలిన కూరగాయలు, టీ ఆకులు కొన్ని వారాల్లో కుళ్ళి నల్లని కంపోస్ట్ అవుతాయి. కుప్పను తిప్పడం గాలిని ఇస్తుంది, పచ్చి వ్యర్థంతో ఎండు ఆకులు కలపడం తేమను సరిగా ఉంచుతుంది. మాంసం, నూనె పదార్థాలు వేయకపోవడం మంచిది.",
  "t3.leaves":"రాలిన ఆకులు అడవి నేలపై శిలీంధ్రాలకు, బ్యాక్టీరియాకు, చిన్న జీవులకు ఆహారం. వాటి పని నత్రజని, ఇతర పోషకాలను చెట్ల కోసం మట్టికి తిరిగి ఇస్తుంది: విచ్ఛిన్నకారులు లేకపోతే చనిపోయిన ఆకులు ఏళ్ల తరబడి పేరుకుపోతాయి.",
  "t3.landfill":"చెత్త డంప్‌లో వ్యర్థం గట్టిగా నొక్కి, పొడిగా ఉంటుంది, కాబట్టి చాలా నెమ్మదిగా కుళ్ళుతుంది, గాలి లేకుండా హరితగృహ వాయువైన మీథేన్ విడుదల చేస్తుంది. అదే ఆహార వ్యర్థాన్ని కంపోస్ట్ చేస్తే కొన్ని వారాల్లో ఉపయోగకరమైన ఎరువు అవుతుంది.",
  "t3.worms":"వానపాములు వ్యర్థాన్ని తిని కలుపుతాయి, వాటి ప్రేగు దానిని ఇంకా విడగొడుతుంది; వాటి విసర్జనలు (వర్మీకంపోస్ట్) సమృద్ధమైన ఎరువు. వానపాములకు తడి, చల్లని చోటు కావాలి కాబట్టి డబ్బాను తేమగా, నీడలో ఉంచండి.",
  "t4":"అడగండి: ఉష్ణోగ్రతను 10 °C పెంచితే అర్ధ జీవిత కాలం ఏమవుతుంది? ప్రయత్నించండి. తర్వాత కుప్పను పొడిగా చేయండి: ఏ మార్పు ఎక్కువ ముఖ్యం?",
  "q1":"బోర్డుపై: 20 °C వద్ద అర్ధ జీవిత కాలం h₂₀ = {h} రోజులు, ఉష్ణోగ్రత {T} °C, తేమ {w} %. ఇప్పటి అర్ధ జీవిత కాలం, {d} రోజుల తర్వాత మిగిలిన వ్యర్థం (%) కనుగొనండి.",
  "a1":"h ≈ {h} రోజులు; ≈ {M} % మిగిలింది",
  "q2":"20 °C వద్ద రాలిన ఆకులు {h} రోజుల్లో సగం ద్రవ్యరాశి కోల్పోతాయి. \"ప్రతి 10 °C కి రెట్టింపు వేగం\" నియమంతో 30 °C, 10 °C వద్ద అర్ధ జీవిత కాలం కనుగొనండి.",
  "s2a":"30 °C: రెట్టింపు వేగం → {h} ÷ 2 = {a} రోజులు",
  "s2b":"10 °C: సగం వేగం → {h} × 2 = {b} రోజులు",
  "a2":"30 °C వద్ద {a} రోజులు; 10 °C వద్ద {b} రోజులు",
  "q3":"కంపోస్ట్ గుంతలో వంటింటి వ్యర్థాల అర్ధ జీవిత కాలం {h} రోజులు. {d} రోజుల తర్వాత ఎంత % మిగులుతుంది?",
  "q4":"తేమగా ఉంచితే ఒక కంపోస్ట్ కుప్ప అర్ధ జీవిత కాలం {h} రోజులు. అది ఎండిపోయి సూక్ష్మజీవులు తమ వేగంలో {m} % మాత్రమే పనిచేస్తాయి. కొత్త అర్ధ జీవిత కాలం కనుగొనండి.",
  "a4":"{h} రోజులు",
  "c.ex.pit":"కంపోస్ట్ గుంత: ఆహార వ్యర్థం","c.ex.leaves":"అడవి నేల: రాలిన ఆకులు","c.ex.landfill":"చెత్త డంప్: గట్టిగా, పొడిగా, గాలి లేదు","c.ex.worms":"వానపాముల డబ్బా: పనిలో వానపాములు",
  "c.gas":"మీథేన్ బయటికి","c.day":"రోజు {d}: {M} % మిగిలింది","c.xax":"రోజులు","c.yax":"మిగిలిన వ్యర్థం (%)","c.warm":"వెచ్చదనం","c.wet":"తేమ"
 },
 ta:{
  "sw.day1":"{n} நாள்","sw.days":"{n} நாட்கள்","sw.s.pit":"சமையலறைத் தோல்கள் {T} °C (எவ்வளவு சூடு), {w} % ஈரம் (எவ்வளவு நனைவு) உள்ள ஓர் உரக்குழியில் போடப்படுகின்றன. {D} கழித்துப் பார்க்கிறோம்.","sw.s.leaves":"உதிர்ந்த இலைகள் {T} °C (எவ்வளவு சூடு), {w} % ஈரம் (எவ்வளவு நனைவு) உள்ள காட்டுத் தரையில் கிடக்கின்றன. {D} கழித்துப் பார்க்கிறோம்.","sw.s.landfill":"உணவுக் கழிவு {T} °C (எவ்வளவு சூடு), {w} % ஈரம் (எவ்வளவு நனைவு) உள்ள ஒரு குப்பைக் கிடங்கில் புதைக்கப்படுகிறது. {D} கழித்துப் பார்க்கிறோம்.","sw.s.worms":"உணவுத் துண்டுகள் {T} °C (எவ்வளவு சூடு), {w} % ஈரம் (எவ்வளவு நனைவு) உள்ள, மண்புழுக்கள் நிறைந்த ஒரு பெட்டியில் போடப்படுகின்றன. {D} கழித்துப் பார்க்கிறோம்.","sw.s.other":"கழிவு {T} °C (எவ்வளவு சூடு), {w} % ஈரம் (எவ்வளவு நனைவு) உள்ள இடத்தில் அழுக விடப்படுகிறது. {D} கழித்துப் பார்க்கிறோம்.","sw.idea":"<b>சிதைப்பவைகள்</b> (சிறிய பாக்டீரியாவும் பூஞ்சைகளும், மண்புழுக்களின் உதவியுடன்) இறந்த தாவரங்களையும் உணவுக் கழிவையும் உண்டு அவற்றை மண்ணுக்கான உணவாக மாற்றுகின்றன. சூடாகவும் ஈரமாகவும் இருக்கும்போது அவை மிக வேகமாக வேலை செய்கின்றன.","sw.half":"பாதிக் கழிவு அழுக ஆகும் நேரமே <b>அரை ஆயுள்</b>: 20 °C வெப்பத்திலும் சரியான ஈரத்திலும் {H0}. வெப்பம் அவற்றின் வேகத்தை {f} மடங்காகவும், ஈரம் {m} மடங்காகவும் ஆக்குகிறது, எனவே இப்போது: {h0} ÷ ({f} × {m}) ≈ <b>{h} நாட்கள்</b>.","sw.less":"{D} என்பது ஓர் அரை ஆயுளை விடக் குறைவு, எனவே பாதிக்கும் குறைவாகவே அழுகியுள்ளது: <b>{M} %</b> மீதம் உள்ளது.","sw.halves":"{D} ÷ {h} = {n}: கழிவு ஏறக்குறைய {n} முறை பாதியாகிறது, எனவே <b>{M} %</b> மீதம் உள்ளது.","sw.halvesZero":"{D} ÷ {h} = {n}: கழிவு ஏறக்குறைய {n} முறை பாதியாகிறது, எனவே <b>ஏறக்குறைய 0 %</b> மீதம் உள்ளது: முழுவதும் மட்கு உரமாகிவிட்டது.","sw.try":"முயன்று பாருங்கள்: வெப்பநிலையை 10 °C உயர்த்துங்கள்: நுண்ணுயிரிகள் ஏறக்குறைய இரண்டு மடங்கு வேகமாக வேலை செய்கின்றன, தங்க நிற \"% மீதம்\" குறைகிறது.",
  "g1t1":"மக்கும் குப்பை (தோல்கள், இலைகள், காகிதம், பருத்தி) பாக்டீரியா, பூஞ்சைகளால் சிதைகிறது; மக்காத குப்பை (பிளாஸ்டிக், கண்ணாடி, உலோக டப்பா) சிதைவதில்லை, நூற்றுக்கணக்கான ஆண்டுகள் இருக்கும். ஈர, உலர் குப்பையைப் பிரியுங்கள்: ஈரத்தை உரமாக்குங்கள், உலர்ந்ததை மறுசுழற்சி செய்யுங்கள்.","g1q":"மக்கும் குப்பையா மக்காததா? {x}","g1i.peel":"வாழைப்பழத் தோல்","g1i.plas":"பிளாஸ்டிக் பை","g1i.paper":"செய்தித்தாள்","g1i.can":"அலுமினிய டப்பா","g1i.glass":"கண்ணாடிப் புட்டி","g1i.leaf":"உதிர்ந்த இலைகள்","g1i.cot":"பழைய பருத்தித் துணி","g1s1":"கேளுங்கள்: பாக்டீரியாவும் பூஞ்சையும் இதைச் சிதைக்குமா?","g1s2":"உயிரினங்களிலிருந்து வந்தவை பொதுவாகச் சிதையும்; பிளாஸ்டிக், கண்ணாடி, உலோகம் சிதையாது","g1a.peel":"மக்கும்: உரமாக்குங்கள்","g1a.plas":"மக்காதது: மீண்டும் பயன்படுத்துங்கள் அல்லது மறுசுழற்சி","g1a.paper":"மக்கும்: மறுசுழற்சி அல்லது உரம்","g1a.can":"மக்காதது: மறுசுழற்சி","g1a.glass":"மக்காதது: மீண்டும் பயன்படுத்துங்கள் அல்லது மறுசுழற்சி","g1a.leaf":"மக்கும்: உரமாக்குங்கள்","g1a.cot":"மக்கும்: மீண்டும் பயன்படுத்தி பின் உரம்",
  "name":"சிதைப்பவைகளும் மட்கு உரம் தயாரித்தலும்",
  "fsub":"M = மீதமுள்ள கழிவு (%), d = நாட்கள், h = அரை ஆயுள் (பாதி குறைய நாட்கள்) = h₂₀ ÷ (2^((T − 20) ÷ 10) × m), m = ஈரக் காரணி (55 % அருகே சிறந்தது)",
  "idea":"சிதைப்பவைகள் (பாக்டீரியா, பூஞ்சைகள்) மற்றும் மண்புழு போன்ற உதவியாளர்கள் இறந்த தாவரங்களையும் உணவுக் கழிவையும் எளிய பொருட்களாக உடைத்து, ஊட்டச்சத்துகளை மண்ணுக்குத் திருப்புகின்றன. வெப்பமும் ஈரமும் இருந்தால் வேகமாக வேலை செய்கின்றன, அவற்றுக்குக் காற்று தேவை; உரக் குவியல் இந்த மூன்றையும் தருகிறது.",
  "p.T":"வெப்பநிலை T","p.w":"ஈரம் w","p.h":"20 °C இல் அரை ஆயுள் h₂₀ (நாட்கள்)","p.d":"கடந்த நாட்கள் d",
  "ex.pit":"🥕 வீட்டில் சமையலறைக் கழிவு உரக்குழி","ex.leaves":"🍂 காட்டில் உதிர்ந்த இலைகள்","ex.landfill":"🗑️ குப்பைக் கிடங்கா, மட்கு உரமா?","ex.worms":"🪱 உரப் பெட்டியில் மண்புழுக்கள்",
  "u.d":"நாட்கள்","v.f":"வெப்பக் காரணி","v.m":"ஈரக் காரணி","v.h":"இப்போதைய அரை ஆயுள் h","v.M":"மீதமுள்ள கழிவு M",
  "t1":"{T} °C இல் நுண்ணுயிரிகள் × {f}, {w} % ஈரத்தில் × {m} வேலை செய்கின்றன, எனவே அரை ஆயுள் {h} நாட்கள். {d} நாட்களுக்குப் பின் {M} % கழிவு மீதமிருக்கும்.",
  "t2":"ஏன்: சிதைப்பவைகள் உயிரினங்கள். வெப்பம் அவற்றின் நொதிகளை வேகப்படுத்துகிறது (ஒவ்வொரு 10 °C க்கும் சுமார் 2 மடங்கு, சுமார் 50 °C வரை), நீர் அவை நகரவும் உண்ணவும் உதவுகிறது, காற்று சுவாசிக்கத் தேவை. மிக உலர்ந்தோ நீர் தேங்கியோ இருந்தால் அவை மெதுவாகின்றன.",
  "t3.pit":"தோல்கள், மீந்த காய்கறிகள், தேயிலைத் தூள் சில வாரங்களில் மட்கி கருப்பு உரமாகின்றன. குவியலைப் புரட்டுவது காற்றைச் சேர்க்கிறது; பச்சைக் கழிவுடன் காய்ந்த இலைகளைக் கலப்பது ஈரத்தைச் சரியாக வைக்கிறது. இறைச்சி, எண்ணெய் உணவுகளைச் சேர்க்காமல் இருப்பது நல்லது.",
  "t3.leaves":"உதிர்ந்த சருகுகள் காட்டுத் தரையில் பூஞ்சை, பாக்டீரியா, சிறு உயிர்களுக்கு உணவு. அவற்றின் வேலை நைட்ரஜனையும் பிற ஊட்டச்சத்துகளையும் மரங்களுக்காக மண்ணுக்குத் திருப்புகிறது: சிதைப்பவைகள் இல்லாவிட்டால் இறந்த இலைகள் ஆண்டுக்கணக்கில் குவிந்திருக்கும்.",
  "t3.landfill":"குப்பைக் கிடங்கில் கழிவு இறுக்கமாக அழுத்தப்பட்டு உலர்ந்து இருப்பதால் மிக மெதுவாக மட்குகிறது; காற்று இல்லாமல் பசுமை இல்ல வாயுவான மீத்தேனை வெளியிடுகிறது. அதே உணவுக் கழிவை மட்கு உரமாக்கினால் சில வாரங்களில் பயனுள்ள எருவாகிறது.",
  "t3.worms":"மண்புழுக்கள் கழிவை உண்டு கலக்கின்றன, அவற்றின் குடல் அதை மேலும் உடைக்கிறது; அவற்றின் கழிவு (மண்புழு உரம்) வளமான எரு. மண்புழுக்களுக்கு ஈரமான குளிர்ந்த இடம் தேவை, எனவே பெட்டியை ஈரமாகவும் நிழலிலும் வையுங்கள்.",
  "t4":"கேளுங்கள்: வெப்பநிலையை 10 °C உயர்த்தினால் அரை ஆயுளுக்கு என்ன ஆகிறது? முயன்று பாருங்கள். பிறகு குவியலை உலர வையுங்கள்: எந்த மாற்றம் அதிக முக்கியம்?",
  "q1":"பலகையில்: 20 °C இல் அரை ஆயுள் h₂₀ = {h} நாட்கள், வெப்பநிலை {T} °C, ஈரம் {w} %. இப்போதைய அரை ஆயுளையும் {d} நாட்களுக்குப் பின் மீதமுள்ள கழிவையும் (%) கண்டுபிடி.",
  "a1":"h ≈ {h} நாட்கள்; ≈ {M} % மீதம்",
  "q2":"20 °C இல் உதிர்ந்த இலைகள் {h} நாட்களில் பாதி நிறையை இழக்கின்றன. \"ஒவ்வொரு 10 °C க்கும் இரு மடங்கு வேகம்\" விதிப்படி 30 °C, 10 °C இல் அரை ஆயுளைக் கண்டுபிடி.",
  "s2a":"30 °C: இரு மடங்கு வேகம் → {h} ÷ 2 = {a} நாட்கள்",
  "s2b":"10 °C: பாதி வேகம் → {h} × 2 = {b} நாட்கள்",
  "a2":"30 °C இல் {a} நாட்கள்; 10 °C இல் {b} நாட்கள்",
  "q3":"உரக்குழியில் சமையலறைக் கழிவின் அரை ஆயுள் {h} நாட்கள். {d} நாட்களுக்குப் பின் எத்தனை % மீதமிருக்கும்?",
  "q4":"ஈரமாக வைத்தால் ஒரு உரக் குவியலின் அரை ஆயுள் {h} நாட்கள். அது உலர்ந்து நுண்ணுயிரிகள் தம் வேகத்தில் {m} % மட்டுமே வேலை செய்கின்றன. புதிய அரை ஆயுளைக் கண்டுபிடி.",
  "a4":"{h} நாட்கள்",
  "c.ex.pit":"உரக்குழி: உணவுக் கழிவு","c.ex.leaves":"காட்டுத் தரை: சருகுகள்","c.ex.landfill":"குப்பைக் கிடங்கு: இறுக்கம், உலர்வு, காற்றில்லை","c.ex.worms":"புழுப் பெட்டி: வேலை செய்யும் மண்புழுக்கள்",
  "c.gas":"மீத்தேன் வெளியேறுகிறது","c.day":"நாள் {d}: {M} % மீதம்","c.xax":"நாட்கள்","c.yax":"மீதமுள்ள கழிவு (%)","c.warm":"வெப்பம்","c.wet":"ஈரம்"
 },
 kn:{
  "sw.day1":"{n} ದಿನ","sw.days":"{n} ದಿನಗಳು","sw.s.pit":"ಅಡುಗೆಮನೆಯ ಸಿಪ್ಪೆಗಳು {T} °C (ಎಷ್ಟು ಬೆಚ್ಚಗೆ) ಮತ್ತು {w} % ತೇವಾಂಶ (ಎಷ್ಟು ಒದ್ದೆ) ಇರುವ ಗೊಬ್ಬರದ ಗುಂಡಿಗೆ ಹೋಗುತ್ತವೆ. {D} ಕಳೆದ ನಂತರ ನೋಡುತ್ತೇವೆ.","sw.s.leaves":"ಉದುರಿದ ಎಲೆಗಳು {T} °C (ಎಷ್ಟು ಬೆಚ್ಚಗೆ) ಮತ್ತು {w} % ತೇವಾಂಶ (ಎಷ್ಟು ಒದ್ದೆ) ಇರುವ ಕಾಡಿನ ನೆಲದ ಮೇಲೆ ಬಿದ್ದಿವೆ. {D} ಕಳೆದ ನಂತರ ನೋಡುತ್ತೇವೆ.","sw.s.landfill":"ಆಹಾರ ತ್ಯಾಜ್ಯವನ್ನು {T} °C (ಎಷ್ಟು ಬೆಚ್ಚಗೆ) ಮತ್ತು {w} % ತೇವಾಂಶ (ಎಷ್ಟು ಒದ್ದೆ) ಇರುವ ಕಸದ ಗುಡ್ಡೆಯಲ್ಲಿ ಹೂಳಲಾಗುತ್ತದೆ. {D} ಕಳೆದ ನಂತರ ನೋಡುತ್ತೇವೆ.","sw.s.worms":"ಉಳಿದ ಆಹಾರದ ತುಂಡುಗಳು {T} °C (ಎಷ್ಟು ಬೆಚ್ಚಗೆ) ಮತ್ತು {w} % ತೇವಾಂಶ (ಎಷ್ಟು ಒದ್ದೆ) ಇರುವ, ಎರೆಹುಳುಗಳಿಂದ ತುಂಬಿದ ಪೆಟ್ಟಿಗೆಗೆ ಹೋಗುತ್ತವೆ. {D} ಕಳೆದ ನಂತರ ನೋಡುತ್ತೇವೆ.","sw.s.other":"ತ್ಯಾಜ್ಯವನ್ನು {T} °C (ಎಷ್ಟು ಬೆಚ್ಚಗೆ) ಮತ್ತು {w} % ತೇವಾಂಶ (ಎಷ್ಟು ಒದ್ದೆ) ಇರುವಲ್ಲಿ ಕೊಳೆಯಲು ಬಿಡಲಾಗುತ್ತದೆ. {D} ಕಳೆದ ನಂತರ ನೋಡುತ್ತೇವೆ.","sw.idea":"<b>ವಿಘಟಕಗಳು</b> (ಸಣ್ಣ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಶಿಲೀಂಧ್ರಗಳು, ಎರೆಹುಳುಗಳ ಸಹಾಯದಿಂದ) ಸತ್ತ ಸಸ್ಯಗಳು ಮತ್ತು ಆಹಾರ ತ್ಯಾಜ್ಯವನ್ನು ತಿಂದು ಅದನ್ನು ಮಣ್ಣಿನ ಆಹಾರವಾಗಿ ಬದಲಿಸುತ್ತವೆ. ಬೆಚ್ಚಗೆ ಮತ್ತು ತೇವವಾಗಿರುವಾಗ ಅವು ಅತಿ ವೇಗವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.","sw.half":"ಅರ್ಧ ತ್ಯಾಜ್ಯ ಕೊಳೆಯಲು ಬೇಕಾದ ಸಮಯವೇ <b>ಅರ್ಧಾಯುಷ್ಯ</b>: 20 °C ತಾಪದಲ್ಲಿ ಮತ್ತು ಸರಿಯಾದ ತೇವಾಂಶದಲ್ಲಿ {H0}. ಬೆಚ್ಚಗೆ ಅವುಗಳ ವೇಗವನ್ನು {f} ಪಟ್ಟು, ತೇವಾಂಶ {m} ಪಟ್ಟು ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಈಗ: {h0} ÷ ({f} × {m}) ≈ <b>{h} ದಿನಗಳು</b>.","sw.less":"{D} ಎಂಬುದು ಒಂದು ಅರ್ಧಾಯುಷ್ಯಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಅರ್ಧಕ್ಕಿಂತ ಕಡಿಮೆ ಕೊಳೆತಿದೆ: <b>{M} %</b> ಉಳಿದಿದೆ.","sw.halves":"{D} ÷ {h} = {n}: ತ್ಯಾಜ್ಯ ಸುಮಾರು {n} ಬಾರಿ ಅರ್ಧವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ <b>{M} %</b> ಉಳಿದಿದೆ.","sw.halvesZero":"{D} ÷ {h} = {n}: ತ್ಯಾಜ್ಯ ಸುಮಾರು {n} ಬಾರಿ ಅರ್ಧವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ <b>ಸುಮಾರು 0 %</b> ಉಳಿದಿದೆ: ಎಲ್ಲವೂ ಕಾಂಪೋಸ್ಟ್ ಆಗಿಬಿಟ್ಟಿದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ತಾಪವನ್ನು 10 °C ಏರಿಸಿ: ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ಸುಮಾರು ಎರಡು ಪಟ್ಟು ವೇಗವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ ಮತ್ತು ಚಿನ್ನದ ಬಣ್ಣದ \"% ಉಳಿದಿದೆ\" ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "g1t1":"ಜೈವಿಕವಾಗಿ ಕೊಳೆಯುವ ತ್ಯಾಜ್ಯ (ಸಿಪ್ಪೆ, ಎಲೆ, ಕಾಗದ, ಹತ್ತಿ ಬಟ್ಟೆ) ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಶಿಲೀಂಧ್ರಗಳಿಂದ ಒಡೆಯುತ್ತದೆ; ಕೊಳೆಯದ ತ್ಯಾಜ್ಯ (ಪ್ಲಾಸ್ಟಿಕ್, ಗಾಜು, ಲೋಹದ ಡಬ್ಬ) ಒಡೆಯುವುದಿಲ್ಲ, ನೂರಾರು ವರ್ಷ ಉಳಿಯಬಹುದು. ಹಸಿ ಮತ್ತು ಒಣ ತ್ಯಾಜ್ಯ ಬೇರ್ಪಡಿಸಿ: ಹಸಿಯದನ್ನು ಗೊಬ್ಬರ ಮಾಡಿ, ಒಣದನ್ನು ಮರುಬಳಕೆ ಮಾಡಿ.","g1q":"ಕೊಳೆಯುವುದೇ ಕೊಳೆಯದ್ದೇ? {x}","g1i.peel":"ಬಾಳೆಹಣ್ಣಿನ ಸಿಪ್ಪೆ","g1i.plas":"ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲ","g1i.paper":"ದಿನಪತ್ರಿಕೆ","g1i.can":"ಅಲ್ಯೂಮಿನಿಯಂ ಡಬ್ಬ","g1i.glass":"ಗಾಜಿನ ಬಾಟಲಿ","g1i.leaf":"ಉದುರಿದ ಎಲೆಗಳು","g1i.cot":"ಹಳೆಯ ಹತ್ತಿ ಬಟ್ಟೆ","g1s1":"ಕೇಳಿ: ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಶಿಲೀಂಧ್ರ ಇದನ್ನು ಒಡೆಯಬಲ್ಲವೇ?","g1s2":"ಜೀವಿಗಳಿಂದ ಬಂದವು ಸಾಮಾನ್ಯವಾಗಿ ಒಡೆಯುತ್ತವೆ; ಪ್ಲಾಸ್ಟಿಕ್, ಗಾಜು, ಲೋಹ ಒಡೆಯುವುದಿಲ್ಲ","g1a.peel":"ಕೊಳೆಯುವುದು: ಗೊಬ್ಬರ ಮಾಡಿ","g1a.plas":"ಕೊಳೆಯದ್ದು: ಮರುಬಳಕೆ ಅಥವಾ ಪುನರ್ಚಕ್ರೀಕರಣ","g1a.paper":"ಕೊಳೆಯುವುದು: ಪುನರ್ಚಕ್ರೀಕರಣ ಅಥವಾ ಗೊಬ್ಬರ","g1a.can":"ಕೊಳೆಯದ್ದು: ಪುನರ್ಚಕ್ರೀಕರಣ","g1a.glass":"ಕೊಳೆಯದ್ದು: ಮರುಬಳಕೆ ಅಥವಾ ಪುನರ್ಚಕ್ರೀಕರಣ","g1a.leaf":"ಕೊಳೆಯುವುದು: ಗೊಬ್ಬರ ಮಾಡಿ","g1a.cot":"ಕೊಳೆಯುವುದು: ಮರುಬಳಸಿ, ನಂತರ ಗೊಬ್ಬರ",
  "name":"ವಿಘಟಕಗಳು ಮತ್ತು ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಕೆ",
  "fsub":"M = ಉಳಿದ ತ್ಯಾಜ್ಯ (%), d = ದಿನಗಳು, h = ಅರ್ಧಾಯುಷ್ಯ (ಅರ್ಧ ಕಡಿಮೆಯಾಗಲು ದಿನಗಳು) = h₂₀ ÷ (2^((T − 20) ÷ 10) × m), m = ತೇವಾಂಶ ಅಂಶ (55 % ಬಳಿ ಉತ್ತಮ)",
  "idea":"ವಿಘಟಕಗಳು (ಬ್ಯಾಕ್ಟೀರಿಯಾ, ಶಿಲೀಂಧ್ರಗಳು) ಮತ್ತು ಎರೆಹುಳುಗಳಂತಹ ಸಹಾಯಕರು ಸತ್ತ ಸಸ್ಯಗಳನ್ನು ಮತ್ತು ಆಹಾರ ತ್ಯಾಜ್ಯವನ್ನು ಸರಳ ವಸ್ತುಗಳಾಗಿ ಒಡೆದು ಪೋಷಕಾಂಶಗಳನ್ನು ಮಣ್ಣಿಗೆ ಮರಳಿಸುತ್ತವೆ. ಬೆಚ್ಚಗೆ ಮತ್ತು ತೇವವಿದ್ದಾಗ ವೇಗವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಅವಕ್ಕೆ ಗಾಳಿ ಬೇಕು; ಕಾಂಪೋಸ್ಟ್ ರಾಶಿ ಈ ಮೂರನ್ನೂ ನೀಡುತ್ತದೆ.",
  "p.T":"ತಾಪ T","p.w":"ತೇವಾಂಶ w","p.h":"20 °C ನಲ್ಲಿ ಅರ್ಧಾಯುಷ್ಯ h₂₀ (ದಿನ)","p.d":"ಕಳೆದ ದಿನಗಳು d",
  "ex.pit":"🥕 ಮನೆಯಲ್ಲಿ ಅಡುಗೆಮನೆ ಗೊಬ್ಬರದ ಗುಂಡಿ","ex.leaves":"🍂 ಕಾಡಿನಲ್ಲಿ ಉದುರಿದ ಎಲೆಗಳು","ex.landfill":"🗑️ ಕಸದ ಗುಡ್ಡೆಯೇ ಅಥವಾ ಕಾಂಪೋಸ್ಟೇ?","ex.worms":"🪱 ಗೊಬ್ಬರದ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಎರೆಹುಳುಗಳು",
  "u.d":"ದಿನ","v.f":"ಬೆಚ್ಚಗಿನ ಅಂಶ","v.m":"ತೇವಾಂಶ ಅಂಶ","v.h":"ಈಗಿನ ಅರ್ಧಾಯುಷ್ಯ h","v.M":"ಉಳಿದ ತ್ಯಾಜ್ಯ M",
  "t1":"{T} °C ನಲ್ಲಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು × {f}, {w} % ತೇವಾಂಶದಲ್ಲಿ × {m} ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಅರ್ಧಾಯುಷ್ಯ {h} ದಿನ. {d} ದಿನಗಳ ನಂತರ {M} % ತ್ಯಾಜ್ಯ ಉಳಿಯುತ್ತದೆ.",
  "t2":"ಏಕೆ: ವಿಘಟಕಗಳು ಜೀವಿಗಳು. ಬಿಸಿ ಅವುಗಳ ಕಿಣ್ವಗಳನ್ನು ವೇಗಗೊಳಿಸುತ್ತದೆ (ಪ್ರತಿ 10 °C ಗೆ ಸುಮಾರು 2 ಪಟ್ಟು, ಸುಮಾರು 50 °C ವರೆಗೆ), ನೀರು ಅವು ಚಲಿಸಲು ಮತ್ತು ತಿನ್ನಲು ನೆರವಾಗುತ್ತದೆ, ಗಾಳಿ ಉಸಿರಾಟಕ್ಕೆ ಬೇಕು. ತುಂಬಾ ಒಣಗಿದ್ದರೆ ಅಥವಾ ನೀರು ನಿಂತಿದ್ದರೆ ಅವು ನಿಧಾನವಾಗುತ್ತವೆ.",
  "t3.pit":"ಸಿಪ್ಪೆಗಳು, ಉಳಿದ ತರಕಾರಿ, ಚಹಾ ಎಲೆಗಳು ಕೆಲವು ವಾರಗಳಲ್ಲಿ ಕೊಳೆತು ಕಪ್ಪು ಕಾಂಪೋಸ್ಟ್ ಆಗುತ್ತವೆ. ರಾಶಿಯನ್ನು ತಿರುವಿ ಹಾಕುವುದು ಗಾಳಿ ನೀಡುತ್ತದೆ; ಹಸಿ ತ್ಯಾಜ್ಯಕ್ಕೆ ಒಣ ಎಲೆ ಬೆರೆಸುವುದು ತೇವಾಂಶವನ್ನು ಸರಿಯಾಗಿಡುತ್ತದೆ. ಮಾಂಸ ಮತ್ತು ಎಣ್ಣೆಯ ಆಹಾರ ಹಾಕದಿರುವುದು ಉತ್ತಮ.",
  "t3.leaves":"ತರಗೆಲೆಗಳು ಕಾಡಿನ ನೆಲದಲ್ಲಿ ಶಿಲೀಂಧ್ರ, ಬ್ಯಾಕ್ಟೀರಿಯಾ ಮತ್ತು ಸಣ್ಣ ಜೀವಿಗಳಿಗೆ ಆಹಾರ. ಅವುಗಳ ಕೆಲಸ ಸಾರಜನಕ ಮತ್ತು ಇತರ ಪೋಷಕಾಂಶಗಳನ್ನು ಮರಗಳಿಗಾಗಿ ಮಣ್ಣಿಗೆ ಮರಳಿಸುತ್ತದೆ: ವಿಘಟಕಗಳಿಲ್ಲದಿದ್ದರೆ ಸತ್ತ ಎಲೆಗಳು ವರ್ಷಗಟ್ಟಲೆ ರಾಶಿಯಾಗುತ್ತಿದ್ದವು.",
  "t3.landfill":"ಕಸದ ಗುಡ್ಡೆಯಲ್ಲಿ ತ್ಯಾಜ್ಯ ಬಿಗಿಯಾಗಿ ಒತ್ತಿ ಒಣಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ತುಂಬಾ ನಿಧಾನವಾಗಿ ಕೊಳೆಯುತ್ತದೆ; ಗಾಳಿಯಿಲ್ಲದೆ ಹಸಿರುಮನೆ ಅನಿಲವಾದ ಮೀಥೇನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಅದೇ ಆಹಾರ ತ್ಯಾಜ್ಯವನ್ನು ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿದರೆ ಕೆಲವು ವಾರಗಳಲ್ಲಿ ಉಪಯುಕ್ತ ಗೊಬ್ಬರವಾಗುತ್ತದೆ.",
  "t3.worms":"ಎರೆಹುಳುಗಳು ತ್ಯಾಜ್ಯವನ್ನು ತಿಂದು ಬೆರೆಸುತ್ತವೆ, ಅವುಗಳ ಕರುಳು ಅದನ್ನು ಇನ್ನಷ್ಟು ಒಡೆಯುತ್ತದೆ; ಅವುಗಳ ಹಿಕ್ಕೆ (ಎರೆಗೊಬ್ಬರ) ಸಮೃದ್ಧ ಗೊಬ್ಬರ. ಎರೆಹುಳುಗಳಿಗೆ ತೇವದ ತಂಪಾದ ಜಾಗ ಬೇಕು, ಆದ್ದರಿಂದ ಪೆಟ್ಟಿಗೆಯನ್ನು ತೇವವಾಗಿ ನೆರಳಿನಲ್ಲಿಡಿ.",
  "t4":"ಕೇಳಿ: ತಾಪವನ್ನು 10 °C ಹೆಚ್ಚಿಸಿದರೆ ಅರ್ಧಾಯುಷ್ಯಕ್ಕೆ ಏನಾಗುತ್ತದೆ? ಪ್ರಯತ್ನಿಸಿ. ನಂತರ ರಾಶಿಯನ್ನು ಒಣಗಿಸಿ: ಯಾವ ಬದಲಾವಣೆ ಹೆಚ್ಚು ಮುಖ್ಯ?",
  "q1":"ಫಲಕದಲ್ಲಿ: 20 °C ನಲ್ಲಿ ಅರ್ಧಾಯುಷ್ಯ h₂₀ = {h} ದಿನ, ತಾಪ {T} °C, ತೇವಾಂಶ {w} %. ಈಗಿನ ಅರ್ಧಾಯುಷ್ಯ ಮತ್ತು {d} ದಿನಗಳ ನಂತರ ಉಳಿದ ತ್ಯಾಜ್ಯ (%) ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"h ≈ {h} ದಿನ; ≈ {M} % ಉಳಿದಿದೆ",
  "q2":"20 °C ನಲ್ಲಿ ಉದುರಿದ ಎಲೆಗಳು {h} ದಿನಗಳಲ್ಲಿ ಅರ್ಧ ರಾಶಿ ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ. \"ಪ್ರತಿ 10 °C ಗೆ ಎರಡು ಪಟ್ಟು ವೇಗ\" ನಿಯಮದಿಂದ 30 °C ಮತ್ತು 10 °C ನಲ್ಲಿ ಅರ್ಧಾಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2a":"30 °C: ಎರಡು ಪಟ್ಟು ವೇಗ → {h} ÷ 2 = {a} ದಿನ",
  "s2b":"10 °C: ಅರ್ಧ ವೇಗ → {h} × 2 = {b} ದಿನ",
  "a2":"30 °C ನಲ್ಲಿ {a} ದಿನ; 10 °C ನಲ್ಲಿ {b} ದಿನ",
  "q3":"ಗೊಬ್ಬರದ ಗುಂಡಿಯಲ್ಲಿ ಅಡುಗೆಮನೆ ತ್ಯಾಜ್ಯದ ಅರ್ಧಾಯುಷ್ಯ {h} ದಿನ. {d} ದಿನಗಳ ನಂತರ ಎಷ್ಟು % ಉಳಿಯುತ್ತದೆ?",
  "q4":"ತೇವವಾಗಿಟ್ಟರೆ ಒಂದು ಕಾಂಪೋಸ್ಟ್ ರಾಶಿಯ ಅರ್ಧಾಯುಷ್ಯ {h} ದಿನ. ಅದು ಒಣಗಿ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ತಮ್ಮ ವೇಗದ {m} % ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತವೆ. ಹೊಸ ಅರ್ಧಾಯುಷ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a4":"{h} ದಿನ",
  "c.ex.pit":"ಗೊಬ್ಬರದ ಗುಂಡಿ: ಆಹಾರ ತ್ಯಾಜ್ಯ","c.ex.leaves":"ಕಾಡಿನ ನೆಲ: ತರಗೆಲೆ","c.ex.landfill":"ಕಸದ ಗುಡ್ಡೆ: ಬಿಗಿ, ಒಣ, ಗಾಳಿಯಿಲ್ಲ","c.ex.worms":"ಹುಳುವಿನ ಪೆಟ್ಟಿಗೆ: ಕೆಲಸದಲ್ಲಿ ಎರೆಹುಳುಗಳು",
  "c.gas":"ಮೀಥೇನ್ ಹೊರಬರುತ್ತದೆ","c.day":"ದಿನ {d}: {M} % ಉಳಿದಿದೆ","c.xax":"ದಿನಗಳು","c.yax":"ಉಳಿದ ತ್ಯಾಜ್ಯ (%)","c.warm":"ಬೆಚ್ಚಗೆ","c.wet":"ತೇವಾಂಶ"
 }
},
kw:{
  en:{law:["decomposer","decomposition","decompose","composting","compost heap","rotting"],
    ex:{pit:["compost pit","kitchen compost","kitchen scraps","vegetable peels","food scraps"],leaves:["fallen leaves","leaf litter","forest floor","dead leaves"],landfill:["landfill","garbage dump","rubbish dump","waste dump"],worms:["earthworm","vermicompost","worm bin","compost bin"]},
    param:{T:["temperature"],w:["moisture"],h:["half-life"],d:["days"]},
    dc:["decomposer","decomposition","decomposing","decompose","compost","rotting","leaf litter","vermicompost","earthworm","landfill"],
    dayw:["day","días","dia","दिन","రోజు","நாள","நாட்கள","ದಿನ"],
    hl:["half-life","half life","vida media","अर्ध-आयु","अर्धआयु","अर्ध आयु","అర్ధ జీవిత","అర్ధ జీవ","அரை ஆயுள","அரைஆயுள","ಅರ್ಧಾಯುಷ್ಯ","ಅರ್ಧ ಆಯುಷ್ಯ"]},
  es:{law:["descomponedor","descomposición","compostaje","descomponer","pudrir"],
    ex:{pit:["pozo de compost","restos de cocina","cáscaras"],leaves:["hojas caídas","hojarasca","suelo del bosque"],landfill:["vertedero","basurero"],worms:["lombriz","lombrices","vermicompost","compostera"]},
    param:{T:["temperatura"],w:["humedad"],h:["vida media"],d:["días"]},
    dc:["descomponedor","descomposición","compost","hojarasca","lombric","vertedero"]},
  hi:{law:["अपघटक","कम्पोस्ट","कंपोस्ट","सड़न"],
    ex:{pit:["कम्पोस्ट गड्ढा","खाद गड्ढा","खाद का गड्ढा","रसोई कचरा","छिलके"],leaves:["गिरी पत्तियाँ","सूखी पत्तियाँ","जंगल की ज़मीन"],landfill:["कचरा भराव","लैंडफ़िल","कूड़े का ढेर"],worms:["केंचुआ","केंचुए","वर्मीकम्पोस्ट"]},
    param:{T:["ताप"],w:["नमी"],h:["अर्ध-आयु"],d:["दिन"]},
    dc:["अपघटक","कम्पोस्ट","कंपोस्ट","खाद गड्ढा","केंचुआ","केंचुए","कचरा भराव"]},
  te:{law:["విచ్ఛిన్నకారు","కుళ్ళిపోవ","కంపోస్ట్","ఎరువు గుంత"],
    ex:{pit:["కంపోస్ట్ గుంత","వంటింటి వ్యర్థ","తొక్కలు"],leaves:["రాలిన ఆకులు","ఎండు ఆకులు","అడవి నేల"],landfill:["చెత్త డంప్","చెత్త కుప్ప","డంపింగ్ యార్డ్"],worms:["వానపాము","వర్మీకంపోస్ట్"]},
    param:{T:["ఉష్ణోగ్రత"],w:["తేమ"],h:["అర్ధ జీవిత"],d:["రోజులు"]},
    dc:["విచ్ఛిన్నకారు","కంపోస్ట్","వానపాము","చెత్త డంప్","రాలిన ఆకులు"]},
  ta:{law:["சிதைப்பவை","சிதைவு","மட்கு உரம","மட்குதல","உரக்குழி"],
    ex:{pit:["உரக்குழி","சமையலறைக் கழிவு","காய்கறித் தோல"],leaves:["உதிர்ந்த இலை","சருகு","காட்டுத் தரை"],landfill:["குப்பைக் கிடங்கு","குப்பை மேடு"],worms:["மண்புழு","மண்புழு உரம"]},
    param:{T:["வெப்பநிலை"],w:["ஈரம்"],h:["அரை ஆயுள்"],d:["நாட்கள்"]},
    dc:["சிதைப்பவை","மட்கு உரம","உரக்குழி","மண்புழு","குப்பைக் கிடங்கு","உதிர்ந்த இலை"]},
  kn:{law:["ವಿಘಟಕ","ವಿಘಟನೆ","ಕೊಳೆಯುವಿಕೆ","ಕಾಂಪೋಸ್ಟ್","ಗೊಬ್ಬರದ ಗುಂಡಿ"],
    ex:{pit:["ಗೊಬ್ಬರದ ಗುಂಡಿ","ಅಡುಗೆಮನೆ ತ್ಯಾಜ್ಯ","ಸಿಪ್ಪೆ"],leaves:["ಉದುರಿದ ಎಲೆ","ತರಗೆಲೆ","ಕಾಡಿನ ನೆಲ"],landfill:["ಕಸದ ಗುಡ್ಡೆ","ಭೂಭರ್ತಿ","ಕಸದ ರಾಶಿ"],worms:["ಎರೆಹುಳು","ಎರೆಗೊಬ್ಬರ"]},
    param:{}, // none: the shared "half" word ಅರ್ಧ is inside ಅರ್ಧಾಯುಷ್ಯ (half-life) and would halve a slider
    dc:["ವಿಘಟಕ","ವಿಘಟನೆ","ಕಾಂಪೋಸ್ಟ್","ಗೊಬ್ಬರದ ಗುಂಡಿ","ಎರೆಹುಳು","ಕಸದ ಗುಡ್ಡೆ"]}
}
});
})(window.TB);
