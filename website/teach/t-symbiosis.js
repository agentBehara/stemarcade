// Symbiosis: Mutualism, Commensalism, Parasitism — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='symbiosis', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.y1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const k=pick(['otter','wolf','star']); return {q:tx('gb.yq.'+k),steps:[tx('gb.ys1'),tx('gb.ys.'+k)],ans:tx('gb.ya')}; })()]; }
// Measure each partner alone (X₀) and together (X₁): Δ = (X₁ − X₀) ÷ alone × 100 %. A change above +5 % is "+", below −5 % is "−", else "0".
// The two signs give the relationship (3 × 3 grid): +/+ mutualism, +/0 commensalism, +/− parasitism, −/− competition, 0/0 neutral, −/0 amensalism.
const SG=d=>d>5?1:d<-5?-1:0, SYM={'1':'+','0':'0','-1':'−'};
const KIND=(a,b)=>{ const s=[a,b].sort().join(''); return {'11':'mut','01':'com','-11':'par','-1-1':'cmp','00':'neu','-10':'amn'}[s]||'neu'; };
const pc=d=>(d>0?'+':d<0?'−':'')+fmt(Math.abs(d),Math.abs(d)<10?1:0)+' %';
TB.topic({
id:ID, subj:'bio', ord:47, short:'+/+ · +/0 · +/−',
hint:[],
route:[{kw:'sy',s:12}],
formula:'Δ = (X₁ − X₀) ÷ X₀ × 100 %',
params:{ a0:{l:'p.a0',u:'',min:1,max:200,step:1}, a1:{l:'p.a1',u:'',min:0,max:200,step:1}, b0:{l:'p.b0',u:'',min:1,max:200,step:1}, b1:{l:'p.b1',u:'',min:0,max:200,step:1} },
examples:[
  {id:'bees',set:{a0:8,a1:40,b0:2,b1:20}},
  {id:'lichen',set:{a0:5,a1:90,b0:20,b1:80}},
  {id:'worm',set:{a0:1,a1:95,b0:100,b1:80}},
  {id:'clown',set:{a0:10,a1:60,b0:20,b1:30}}
],
calc(p){ const a0=Math.max(1,+p.a0||1), b0=Math.max(1,+p.b0||1), a1=Math.max(0,+p.a1||0), b1=Math.max(0,+p.b1||0);
  const dA=(a1-a0)/a0*100, dB=(b1-b0)/b0*100, sA=SG(dA), sB=SG(dB);
  return {a0,a1,b0,b1,dA,dB,sA,sB,k:KIND(sA,sB)}; },
vals(p,r,ex){ const A=tx(ex.id+'.A'), B=tx(ex.id+'.B');
  return [[tx('v.alone',{x:A}),fmt(r.a0)],[tx('v.with',{x:A}),fmt(r.a1)],[tx('v.ch',{x:A}),pc(r.dA)+' ('+SYM[r.sA]+')'],
    [tx('v.alone',{x:B}),fmt(r.b0)],[tx('v.with',{x:B}),fmt(r.b1)],[tx('v.ch',{x:B}),pc(r.dB)+' ('+SYM[r.sB]+')'],[tx('v.kind'),tx('k.'+r.k)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), id=['bees','lichen','worm','clown'].includes(ex.id)?ex.id:'other';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and partner names are filled in with {placeholders}.
  out.push((id==='other'?'':S('s.'+id))+' '+S('alone',{A:S('nA.'+id),B:S('nB.'+id),a0:fmt(r.a0),a1:fmt(r.a1),b0:fmt(r.b0),b1:fmt(r.b1)}));
  out.push(S('idea'));
  const pl=id==='bees'?'P':'', ch=(nm,x0,x1,d,s)=>S((s>0?'gain':s<0?'harm':'same')+pl,{nm,x0:fmt(x0),x1:fmt(x1),pc:pc(d)});
  out.push(ch(S('cA.'+id),r.a0,r.a1,r.dA,r.sA)); out.push(ch(S('cB.'+id),r.b0,r.b1,r.dB,r.sB));
  out.push(S('so',{k:tx('k.'+r.k)})+' '+tx('w.'+r.k)+(ex.id==='worm'&&r.k==='par'?' '+S('doc'):''));
  out.push(S(r.sB<0?'tryUp':'tryDown'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const A=tx(ex.id+'.A'), B=tx(ex.id+'.B');
  return [tx('t1',{A,B,a0:fmt(r.a0),a1:fmt(r.a1),dA:pc(r.dA),b0:fmt(r.b0),b1:fmt(r.b1),dB:pc(r.dB),s:SYM[r.sA]+' / '+SYM[r.sB],k:tx('k.'+r.k)}),tx('w.'+r.k),tx('t3.'+ex.id),tx('t4')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0.5:t;
  const sea=id==='clown', gut=id==='worm';
  sky(c,W,H,sea?'#0d47a1':gut?'#3e2723':THEME.sky2,sea?'#062a5c':gut?'#1b0f0c':THEME.sky);
  // ---- left: the partners together (sizes and counts follow the "with" numbers)
  const ka=clamp(r.a1/Math.max(r.a0,r.a1,1),0.15,1), kb=clamp(r.b1/Math.max(r.b0,r.b1,1),0.15,1);
  if(id==='bees'){ c.fillStyle='#7cb342'; c.fillRect(0,440,570,100);
    const nF=clamp(Math.round(2+ka*4),2,6);
    for(let i=0;i<nF;i++){ const x=60+i*90, y=370+(i%2)*30; c.strokeStyle='#33691e'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y); c.lineTo(x,450); c.stroke();
      for(let k=0;k<6;k++){ c.fillStyle=i%2?'#f48fb1':'#ffd54f'; c.beginPath(); c.arc(x+Math.cos(k)*14,y+Math.sin(k)*14,10,0,7); c.fill(); }
      c.fillStyle='#795548'; c.beginPath(); c.arc(x,y,8,0,7); c.fill(); }
    const nb=clamp(Math.round(1+kb*3),1,4);
    for(let j=0;j<nb;j++){ const f=(T*0.18+j/nb)%1, x=60+f*(nF-1)*90, y=330+Math.sin(f*Math.PI*(nF-1))*-40+(j%2)*20;
      c.fillStyle='#fdd835'; c.beginPath(); c.ellipse(x,y,14,9,0,0,7); c.fill(); c.fillStyle='#212121'; c.fillRect(x-4,y-9,3,18); c.fillRect(x+3,y-9,3,18);
      c.fillStyle='rgba(255,255,255,0.75)'; c.beginPath(); c.ellipse(x-2,y-12,7,5+Math.sin(T*40)*2,0,0,7); c.fill();
      c.fillStyle='#ffb300'; for(let d=0;d<3;d++){ c.beginPath(); c.arc(x-16-d*9,y+6,2.2,0,7); c.fill(); } } }
  else if(id==='lichen'){ c.fillStyle='#78909c'; c.beginPath(); c.moveTo(0,470); c.quadraticCurveTo(180,300,420,330); c.quadraticCurveTo(520,340,570,420); c.lineTo(570,540); c.lineTo(0,540); c.fill();
    const g=fin?1:clamp((t%8)/5,0.3,1);
    [[120,420],[230,370],[340,365],[460,385],[300,450]].forEach(([x,y],i)=>{ c.fillStyle=i%2?'#c0ca33':'#ff8f00'; c.globalAlpha=0.85; c.beginPath(); c.arc(x,y,(14+ka*26)*g,0,7); c.fill(); c.globalAlpha=1; });
    // zoom circle: fungus threads wrapped round green algal cells
    const zx=420, zy=200; c.fillStyle=THEME.panel; c.beginPath(); c.arc(zx,zy,92,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
    c.strokeStyle='#bcaaa4'; c.lineWidth=3; for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(zx-80,zy-60+i*20); c.bezierCurveTo(zx-30,zy-80+i*22+Math.sin(T+i)*6,zx+30,zy-40+i*18,zx+80,zy-60+i*20); c.stroke(); }
    const na=clamp(Math.round(4+kb*8),4,12); for(let i=0;i<na;i++){ c.fillStyle='#43a047'; c.beginPath(); c.arc(zx+Math.cos(i*2.4)*55*((i%3+1)/3),zy+Math.sin(i*2.4)*55*((i%3+1)/3),8,0,7); c.fill(); }
    label(c,tx('c.zoom'),zx,zy+106,THEME.ink,13); }
  else if(gut){ c.strokeStyle='#f8bbd0'; c.lineWidth=70; c.lineCap='round'; c.beginPath(); c.moveTo(40,250); c.bezierCurveTo(200,140,300,380,520,260); c.stroke(); c.strokeStyle='#f48fb1'; c.lineWidth=60; c.stroke(); c.lineCap='butt';
    c.lineWidth=6; c.strokeStyle='#fffde7'; c.beginPath(); const L=clamp(60+ka*120,60,180);
    for(let i=0;i<=24;i++){ const f=i/24, x=110+f*L*1.8, y=205+f*40+Math.sin(f*9+T*3)*8; if(i) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke();
    c.fillStyle='#ffb74d'; for(let i=0;i<8;i++){ const f=((T*0.15+i/8)%1); c.beginPath(); c.arc(40+f*480,250+Math.sin(f*6)*30,4,0,7); c.fill(); }
    label(c,tx('c.gut'),280,380,THEME.ink,14); label(c,tx('c.food'),280,410,'#ffb74d',12);
    const hb=clamp(kb,0.15,1); c.fillStyle=THEME.panel; rr(c,40,450,500,30,8); c.fill(); c.fillStyle=hb<0.9?THEME.fric:THEME.good; rr(c,44,454,492*hb,22,6); c.fill(); label(c,tx('c.health'),290,465,THEME.ink,12); }
  else { // clownfish among anemone tentacles
    c.fillStyle='#5d4037'; c.fillRect(0,470,570,70); c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(280,470,150,30,0,0,7); c.fill();
    const nt=clamp(Math.round(10+kb*12),10,22);
    for(let i=0;i<nt;i++){ const x=150+i*(260/nt), sw=Math.sin(T*2+i*0.6)*14; c.strokeStyle=i%2?'#ce93d8':'#f48fb1'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x,465); c.quadraticCurveTo(x+sw,400,x+sw*1.6,340-(i%3)*12); c.stroke(); } c.lineCap='butt';
    const nf=clamp(Math.round(1+ka*3),1,4);
    for(let j=0;j<nf;j++){ const a=T*0.9+j*2.1, x=280+Math.cos(a)*(110+j*12), y=330+Math.sin(a*1.3)*50-j*16, dir=Math.sin(a)>0?-1:1;
      c.save(); c.translate(x,y); c.scale(dir,1); c.fillStyle='#ff6d00'; c.beginPath(); c.ellipse(0,0,24,13,0,0,7); c.fill(); c.beginPath(); c.moveTo(-20,0); c.lineTo(-34,-10); c.lineTo(-34,10); c.fill();
      c.fillStyle='#fff'; c.fillRect(-6,-12,6,24); c.fillRect(10,-10,5,20); c.fillStyle='#000'; c.beginPath(); c.arc(16,-3,2.5,0,7); c.fill(); c.restore(); }
    c.fillStyle='rgba(255,255,255,0.3)'; for(let i=0;i<6;i++){ const y=460-((T*40+i*70)%420); c.beginPath(); c.arc(80+i*80,y,4,0,7); c.fill(); } }
  label(c,tx('c.ex.'+id),285,128,THEME.ink,15);
  readout(c,['Δ = (X₁ − X₀) ÷ X₀ × 100 %','ΔA = '+pc(r.dA)+'   ΔB = '+pc(r.dB)],16,12);
  // ---- right: the 3 × 3 grid (rows = sign for A, columns = sign for B) and before/after bars
  const gx=640, gy=70, cw=104, ch=62, sg=[1,0,-1];
  c.fillStyle=THEME.panel; rr(c,584,12,368,262,12); c.fill();
  c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=THEME.muted;
  c.fillText(tx('c.colB',{x:tx(id+'.B')}),gx+cw*1.5,26,320);
  c.save(); c.translate(600,gy+ch*1.5); c.rotate(-Math.PI/2); c.fillText(tx('c.rowA',{x:tx(id+'.A')}),0,0,180); c.restore();
  sg.forEach((s,i)=>{ c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.fillText(SYM[s],gx+cw*i+cw/2,gy-14); c.fillText(SYM[s],gx-14,gy+ch*i+ch/2); });
  const pulse=fin?1:0.75+0.25*Math.sin(t*4);
  sg.forEach((sa,i)=>sg.forEach((sb,j)=>{ const k=KIND(sa,sb), on=sa===r.sA&&sb===r.sB, x=gx+cw*j, y=gy+ch*i;
    const base=k==='mut'?'rgba(61,220,151,':k==='par'||k==='cmp'?'rgba(255,95,95,':k==='com'?'rgba(57,208,255,':'rgba(160,160,180,'; c.fillStyle=base+(on?0.55*pulse:0.18)+')'; rr(c,x+3,y+3,cw-6,ch-6,8); c.fill();
    if(on){ c.strokeStyle=THEME.gold; c.lineWidth=3; rr(c,x+3,y+3,cw-6,ch-6,8); c.stroke(); }
    c.fillStyle=on?THEME.ink:THEME.muted; c.font=(on?'800 ':'700 ')+'12px '+CF; c.fillText(tx('k.'+k),x+cw/2,y+ch/2-8,cw-12); c.font='700 11px '+CF; c.fillText(SYM[sa]+' / '+SYM[sb],x+cw/2,y+ch/2+12,cw-12); }));
  // bars: alone vs with, for A and B
  c.fillStyle=THEME.panel; rr(c,584,284,368,244,12); c.fill();
  const mx=Math.max(1,r.a0,r.a1,r.b0,r.b1), grow=fin?1:clamp((t%6)/2,0,1);
  [[tx(id+'.A'),r.a0,r.a1,r.dA],[tx(id+'.B'),r.b0,r.b1,r.dB]].forEach(([nm,v0,v1,d],i)=>{ const y=300+i*112;
    c.textAlign='left'; c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.fillText(nm+'  '+pc(d),600,y+8,336);
    [[tx('c.alone'),v0,THEME.muted],[tx('c.with'),v1,d>5?THEME.good:d<-5?THEME.fric:THEME.vel]].forEach(([l,v,col],k)=>{ const yy=y+28+k*34, w=Math.max(2,210*v/mx*grow);
      c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='left'; c.fillText(l,600,yy+9,88); c.fillStyle=col; rr(c,694,yy,w,18,Math.min(5,w/2)); c.fill();
      c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(fmt(v),Math.min(700+w,906),yy+9,44); }); });
  c.textBaseline='alphabetic';
  label(c,tx('c.kind',{k:tx('k.'+r.k)}),285,512,r.k==='mut'?THEME.good:r.k==='par'||r.k==='cmp'?THEME.fric:THEME.vel,16);
},
problems(p,r,ex){ return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_gbp0(p,r,ex){
  const A=tx(ex.id+'.A'), B=tx(ex.id+'.B');
  const cur={from:true,q:tx('q1',{A,B,a0:fmt(r.a0),a1:fmt(r.a1),b0:fmt(r.b0),b1:fmt(r.b1)}),
    steps:[`ΔA = (${fmt(r.a1)} − ${fmt(r.a0)}) ÷ ${fmt(r.a0)} × 100 % = ${pc(r.dA)}`,`ΔB = (${fmt(r.b1)} − ${fmt(r.b0)}) ÷ ${fmt(r.b0)} × 100 % = ${pc(r.dB)}`,tx('s1c',{s:SYM[r.sA]+' / '+SYM[r.sB],k:tx('k.'+r.k)})],ans:tx('a1',{dA:pc(r.dA),dB:pc(r.dB),k:tx('k.'+r.k)})};
  const s2=pick([10,20,25,40]), f2=pick([2,3,4]), w2=s2*f2;
  const q2={q:tx('q2',{a:s2,b:w2}),steps:[`(${w2} − ${s2}) ÷ ${s2} × 100 % = ${(f2-1)*100} %`,tx('s2b')],ans:tx('a2',{d:(f2-1)*100})};
  const e3=pick([10,20,40]), m3=pick([1.5,2]), g3=pick([5,8,12]);
  const q3={q:tx('q3',{a:e3,b:fmt(e3*m3),g:g3}),steps:[`(${fmt(e3*m3)} − ${e3}) ÷ ${e3} × 100 % = ${fmt((m3-1)*100)} %`,`(${g3} − ${g3}) ÷ ${g3} × 100 % = 0 %`,tx('s3c')],ans:tx('a3',{d:fmt((m3-1)*100)})};
  const h4=pick([20,40,50]), l4=pick([10,20,25]), w4=h4*(100-l4)/100;
  const q4={q:tx('q4',{a:h4,b:fmt(w4)}),steps:[`(${fmt(w4)} − ${h4}) ÷ ${h4} × 100 % = −${l4} %`,tx('s4b')],ans:tx('a4',{d:l4})};
  return [cur,q2,q3,q4];
},
// numbers in the order said: A alone, A with, B alone, B with ("8 seeds alone, 40 with bees; 2 kg honey without flowers, 20 kg with")
parse(q,nums,setP,x){
  const keys=['a0','a1','b0','b1']; let i=0;
  nums.forEach(n=>{ if(n.kind==='used'||i>=4) return; setP(keys[i],n.v); i++; n.kind='used'; }); },
tests:[
  ["en","bees and flowers symbiosis: a flower sets 8 seeds alone, 40 with bees; bees store 2 kg honey without flowers, 20 kg with","bees",{"a0":8,"a1":40,"b0":2,"b1":20}],
  ["en","lichen on a rock: the fungus survives 5 alone, 90 with the alga; the alga 20 alone, 80 together. mutualism?","lichen",{"a0":5,"a1":90,"b0":20,"b1":80}],
  ["en","tapeworm parasite in a host: worm 1 alone, 95 inside the host; host health 100 without the worm, 80 with it","worm",{"a0":1,"a1":95,"b0":100,"b1":80}],
  ["en","clownfish and sea anemone: clownfish 10 alone, 60 with the anemone; anemone 20 alone, 30 with clownfish","clown",{"a0":10,"a1":60,"b0":20,"b1":30}],
  ["es","simbiosis de abejas y flores: la flor da 8 semillas sola, 40 con abejas; las abejas guardan 2 kg de miel sin flores, 20 kg con flores","bees",{"a0":8,"a1":40,"b0":2,"b1":20}],
  ["hi","लाइकेन में कवक और शैवाल: कवक अकेले 5, साथ में 90; शैवाल अकेले 20, साथ में 80","lichen",{"a0":5,"a1":90,"b0":20,"b1":80}],
  ["te","ఫీతపురుగు పరాన్నజీవి: పురుగు ఒంటరిగా 1, అతిథేయిలో 95; అతిథేయి ఆరోగ్యం పురుగు లేకుండా 100, ఉంటే 80","worm",{"a0":1,"a1":95,"b0":100,"b1":80}],
  ["ta","கோமாளி மீனும் கடல் சாமந்தியும்: மீன் தனியாக 10, சேர்ந்து 60; சாமந்தி தனியாக 20, சேர்ந்து 30","clown",{"a0":10,"a1":60,"b0":20,"b1":30}],
  ["kn","ಜೇನುನೊಣ ಮತ್ತು ಹೂವು ಸಹಜೀವನ: ಹೂವು ಒಂಟಿಯಾಗಿ 8 ಬೀಜ, ಜೇನುನೊಣಗಳೊಂದಿಗೆ 40; ಜೇನುನೊಣ 2, ಹೂವುಗಳೊಂದಿಗೆ 20","bees",{"a0":8,"a1":40,"b0":2,"b1":20}]
],
i18n:{
 en:{
  "sw.s.bees":"Bees visit flowers in a garden.","sw.s.lichen":"A lichen grows on a bare rock: it is a fungus and a tiny green alga living as one.","sw.s.worm":"A tapeworm lives inside an animal's gut.","sw.s.clown":"A clownfish lives among the stinging arms of a sea anemone.","sw.alone":"Alone vs together: {A} {a0} → {a1}; {B} {b0} → {b1}.","sw.nA.bees":"the flowers (seeds made)","sw.nB.bees":"the bees (kg of honey)","sw.nA.lichen":"the fungus (survival score)","sw.nB.lichen":"the alga (survival score)","sw.nA.worm":"the tapeworm (survival score)","sw.nB.worm":"the host animal (health score)","sw.nA.clown":"the clownfish (young that survive)","sw.nB.clown":"the sea anemone (growth score)","sw.nA.other":"partner A","sw.nB.other":"partner B","sw.cA.bees":"The flowers","sw.cB.bees":"The bees","sw.cA.lichen":"The fungus","sw.cB.lichen":"The alga","sw.cA.worm":"The tapeworm","sw.cB.worm":"The host animal","sw.cA.clown":"The clownfish","sw.cB.clown":"The sea anemone","sw.cA.other":"Partner A","sw.cB.other":"Partner B","sw.idea":"<b>Symbiosis</b> means two different kinds of living things living closely together. To see who gains, compare how each one does alone and together.","sw.gain":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, so it <b>gains</b>.","sw.harm":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, so it is <b>harmed</b>.","sw.same":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, so it stays about the <b>same</b>.","sw.gainP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, so they <b>gain</b>.","sw.harmP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, so they are <b>harmed</b>.","sw.sameP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, so they stay about the <b>same</b>.","sw.so":"So this is <b>{k}</b>.","sw.doc":"(For any illness, see a doctor.)","sw.tryUp":"Try it: drag \"partner B together\" above \"partner B alone\" and watch the relationship label change.","sw.tryDown":"Try it: drag \"partner B together\" below \"partner B alone\" and watch the relationship label change.",
  "gb.y1":"Niche and keystone species: a niche is a species' whole role, its food, place and time of activity; two species can't share exactly the same niche for long (competitive exclusion). A keystone species has an effect far bigger than its numbers: remove it and the community changes sharply.",
  "gb.yq.otter":"Sea otters eat sea urchins, and urchins graze kelp forests. What happens to the urchins and the kelp if the otters disappear?",
  "gb.yq.wolf":"In Yellowstone, wolves hunt elk, and elk browse young willow trees along rivers. What happened when wolves were brought back?",
  "gb.yq.star":"On a rocky shore, a sea star eats mussels. When the sea stars are removed, mussels cover the rocks. What happens to the number of species there?",
  "gb.ys1":"Follow the food chain one step at a time",
  "gb.ys.otter":"Fewer otters → more urchins → kelp eaten away",
  "gb.ys.wolf":"More wolves → fewer elk browsing → willows and the animals that use them recover",
  "gb.ys.star":"No sea stars → mussels crowd out other species → fewer species",
  "gb.ya":"it is a keystone species: its effect is much bigger than its numbers",
  "name":"Symbiosis: Mutualism, Commensalism, Parasitism",
  "fsub":"X₀ = a partner alone, X₁ = together; + means it does better, − worse, 0 about the same (within 5 %)",
  "idea":"Symbiosis is two different species living closely together. Compare how each one does alone and together: if both gain it is mutualism (+/+), if one gains and the other is unaffected it is commensalism (+/0), and if one gains at the other's cost it is parasitism (+/−).",
  "p.a0":"partner A alone","p.a1":"partner A together","p.b0":"partner B alone","p.b1":"partner B together",
  "ex.bees":"🐝 Bees and flowers in a garden","ex.lichen":"🪨 Lichen on a rock","ex.worm":"🪱 Tapeworm in the gut (general)","ex.clown":"🐠 Clownfish and sea anemone",
  "bees.A":"flower (seeds)","bees.B":"bees (kg honey)","lichen.A":"fungus (survival)","lichen.B":"alga (survival)","worm.A":"tapeworm (survival)","worm.B":"host (health)","clown.A":"clownfish (young surviving)","clown.B":"anemone (growth)",
  "v.alone":"{x} alone","v.with":"{x} together","v.ch":"change for {x}","v.kind":"relationship",
  "k.mut":"mutualism","k.com":"commensalism","k.par":"parasitism","k.cmp":"competition","k.neu":"neutral","k.amn":"amensalism",
  "t1":"{A}: {a0} alone → {a1} together ({dA}). {B}: {b0} → {b1} ({dB}). Signs {s}: {k}.",
  "w.mut":"Both partners gain: each gives the other something it cannot easily get alone, such as food, shelter or help to reproduce.",
  "w.com":"One partner gains and the other is hardly affected: it neither helps nor is harmed.",
  "w.par":"One partner gains at the cost of the other: the parasite takes food or shelter and the host is weakened, though usually not killed quickly.",
  "w.cmp":"Both do worse together: they compete for the same food, light or space.",
  "w.neu":"Neither changes much: the two species live side by side without a real effect on each other.",
  "w.amn":"One is harmed and the other is not affected, like small plants shaded out under a big tree.",
  "t3.bees":"Bees get nectar and pollen as food; flowers get their pollen carried to other flowers, so they set seed. Many fruit and vegetable crops depend on such pollinators.",
  "t3.lichen":"A lichen is a fungus and an alga (or a blue-green bacterium) living as one. The alga makes food by photosynthesis; the fungus holds water and grips the rock. Together they grow where neither can alone.",
  "t3.worm":"A tapeworm lives in the gut of an animal or a person and absorbs digested food. It spreads through undercooked meat and dirty water or hands. Cooking meat well, clean water and hand-washing prevent it; a doctor can treat it.",
  "t3.clown":"The clownfish is protected by a mucus coat and hides among stinging tentacles; it chases away fish that eat anemones and its waste feeds the anemone.",
  "t4":"Ask: cattle egrets catch insects stirred up by grazing cows, and the cows are not affected. Which cell of the grid is that? Set the sliders to show it.",
  "q1":"On the board: {A} scores {a0} alone and {a1} together; {B} scores {b0} alone and {b1} together. Find each change and name the relationship.",
  "s1c":"signs {s} → {k}",
  "a1":"ΔA = {dA}, ΔB = {dB}: {k}",
  "q2":"A plant sets {a} seeds per flower when bees are kept out, and {b} when bees visit. Find the percentage change for the plant.",
  "s2b":"positive change: the plant gains (+)",
  "a2":"+{d} %: the plant gains",
  "q3":"Cattle egrets catch {a} insects an hour alone and {b} an hour near grazing cows. The cows gain {g} kg a month with or without egrets. Find both changes and name the relationship.",
  "s3c":"egret +, cow 0 → commensalism",
  "a3":"egret +{d} %, cow 0 %: commensalism",
  "q4":"A farm animal gains {a} kg a month when free of worms and {b} kg with a worm infection. Find the percentage change for the animal.",
  "s4b":"negative change: the host is harmed (−); the worm gains (+) → parasitism",
  "a4":"−{d} %: parasitism",
  "c.ex.bees":"bees carry pollen; flowers give nectar","c.ex.lichen":"fungus + alga = lichen","c.ex.worm":"worm absorbs the host's food","c.ex.clown":"fish and anemone protect each other",
  "c.zoom":"magnified: threads and green cells","c.gut":"gut of the host","c.food":"digested food","c.health":"host health",
  "c.colB":"effect on {x}","c.rowA":"effect on {x}","c.alone":"alone","c.with":"together","c.kind":"→ {k}"
 },
 es:{
  "sw.s.bees":"Unas abejas visitan las flores de un jardín.","sw.s.lichen":"Un liquen crece sobre una roca desnuda: es un hongo y una diminuta alga verde que viven como uno solo.","sw.s.worm":"Una tenia vive dentro del intestino de un animal.","sw.s.clown":"Un pez payaso vive entre los brazos urticantes de una anémona de mar.","sw.alone":"Solos o juntos: {A} {a0} → {a1}; {B} {b0} → {b1}.","sw.nA.bees":"las flores (semillas producidas)","sw.nB.bees":"las abejas (kg de miel)","sw.nA.lichen":"el hongo (puntos de supervivencia)","sw.nB.lichen":"el alga (puntos de supervivencia)","sw.nA.worm":"la tenia (puntos de supervivencia)","sw.nB.worm":"el animal hospedador (puntos de salud)","sw.nA.clown":"el pez payaso (crías que sobreviven)","sw.nB.clown":"la anémona de mar (puntos de crecimiento)","sw.nA.other":"socio A","sw.nB.other":"socio B","sw.cA.bees":"Las flores","sw.cB.bees":"Las abejas","sw.cA.lichen":"El hongo","sw.cB.lichen":"El alga","sw.cA.worm":"La tenia","sw.cB.worm":"El animal hospedador","sw.cA.clown":"El pez payaso","sw.cB.clown":"La anémona de mar","sw.cA.other":"Socio A","sw.cB.other":"Socio B","sw.idea":"<b>Simbiosis</b> significa que dos tipos distintos de seres vivos viven muy juntos. Para ver quién gana, compara cómo le va a cada uno solo y acompañado.","sw.gain":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, así que <b>gana</b>.","sw.harm":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, así que <b>sufre daño</b>.","sw.same":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, así que se queda más o menos <b>igual</b>.","sw.gainP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, así que <b>ganan</b>.","sw.harmP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, así que <b>sufren daño</b>.","sw.sameP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, así que se quedan más o menos <b>igual</b>.","sw.so":"Así que esto es <b>{k}</b>.","sw.doc":"(Ante cualquier enfermedad, consulta a un médico.)","sw.tryUp":"Pruébalo: lleva \"socio B acompañado\" por encima de \"socio B solo\" y mira cómo cambia la etiqueta de la relación.","sw.tryDown":"Pruébalo: lleva \"socio B acompañado\" por debajo de \"socio B solo\" y mira cómo cambia la etiqueta de la relación.",
  "gb.y1":"Nicho y especie clave: el nicho es todo el papel de una especie, su alimento, su lugar y su hora de actividad; dos especies no pueden compartir exactamente el mismo nicho mucho tiempo (exclusión competitiva). Una especie clave tiene un efecto mucho mayor que su número: si se retira, la comunidad cambia bruscamente.",
  "gb.yq.otter":"Las nutrias marinas comen erizos, y los erizos devoran los bosques de algas. ¿Qué pasa con los erizos y las algas si desaparecen las nutrias?",
  "gb.yq.wolf":"En Yellowstone, los lobos cazan alces y los alces ramonean sauces jóvenes junto a los ríos. ¿Qué ocurrió al reintroducir los lobos?",
  "gb.yq.star":"En una costa rocosa, una estrella de mar come mejillones. Al retirar las estrellas, los mejillones cubren las rocas. ¿Qué pasa con el número de especies?",
  "gb.ys1":"Sigue la cadena alimentaria paso a paso",
  "gb.ys.otter":"Menos nutrias → más erizos → las algas desaparecen",
  "gb.ys.wolf":"Más lobos → menos alces ramoneando → se recuperan los sauces y los animales que los usan",
  "gb.ys.star":"Sin estrellas → los mejillones desplazan a otras especies → menos especies",
  "gb.ya":"es una especie clave: su efecto es mucho mayor que su número",
  "name":"Simbiosis: mutualismo, comensalismo, parasitismo",
  "fsub":"X₀ = un socio solo, X₁ = acompañado; + significa que le va mejor, − peor, 0 casi igual (dentro del 5 %)",
  "idea":"La simbiosis es la vida en estrecha relación de dos especies distintas. Compara cómo le va a cada una sola y juntas: si ganan las dos es mutualismo (+/+), si una gana y a la otra no le afecta es comensalismo (+/0), y si una gana a costa de la otra es parasitismo (+/−).",
  "p.a0":"socio A solo","p.a1":"socio A acompañado","p.b0":"socio B solo","p.b1":"socio B acompañado",
  "ex.bees":"🐝 Abejas y flores en un jardín","ex.lichen":"🪨 Liquen sobre una roca","ex.worm":"🪱 Tenia en el intestino (general)","ex.clown":"🐠 Pez payaso y anémona",
  "bees.A":"flor (semillas)","bees.B":"abejas (kg de miel)","lichen.A":"hongo (supervivencia)","lichen.B":"alga (supervivencia)","worm.A":"tenia (supervivencia)","worm.B":"hospedador (salud)","clown.A":"pez payaso (crías vivas)","clown.B":"anémona (crecimiento)",
  "v.alone":"{x} solo","v.with":"{x} acompañado","v.ch":"cambio para {x}","v.kind":"relación",
  "k.mut":"mutualismo","k.com":"comensalismo","k.par":"parasitismo","k.cmp":"competencia","k.neu":"neutralismo","k.amn":"amensalismo",
  "t1":"{A}: {a0} solo → {a1} acompañado ({dA}). {B}: {b0} → {b1} ({dB}). Signos {s}: {k}.",
  "w.mut":"Ganan los dos socios: cada uno da al otro algo que no consigue fácilmente solo, como comida, refugio o ayuda para reproducirse.",
  "w.com":"Un socio gana y al otro casi no le afecta: ni le ayuda ni le perjudica.",
  "w.par":"Un socio gana a costa del otro: el parásito toma comida o refugio y el hospedador se debilita, aunque normalmente no muere pronto.",
  "w.cmp":"A los dos les va peor juntos: compiten por la misma comida, luz o espacio.",
  "w.neu":"Ninguno cambia mucho: las dos especies viven cerca sin un efecto real entre ellas.",
  "w.amn":"Uno sale perjudicado y al otro no le afecta, como las plantas pequeñas a la sombra de un gran árbol.",
  "t3.bees":"Las abejas obtienen néctar y polen como alimento; las flores consiguen que su polen llegue a otras flores y forman semillas. Muchos cultivos de frutas y verduras dependen de estos polinizadores.",
  "t3.lichen":"Un liquen es un hongo y un alga (o una bacteria verdeazulada) que viven como uno solo. El alga fabrica alimento por fotosíntesis; el hongo retiene agua y se agarra a la roca. Juntos crecen donde ninguno podría solo.",
  "t3.worm":"La tenia vive en el intestino de un animal o de una persona y absorbe la comida digerida. Se contagia por carne poco cocinada y agua o manos sucias. Cocinar bien la carne, el agua limpia y lavarse las manos la previenen; un médico puede tratarla.",
  "t3.clown":"El pez payaso está protegido por una capa de moco y se esconde entre los tentáculos urticantes; ahuyenta a los peces que comen anémonas y sus desechos alimentan a la anémona.",
  "t4":"Pregunta: las garcillas bueyeras atrapan insectos que levantan las vacas al pastar, y a las vacas no les afecta. ¿Qué casilla de la tabla es? Mueve los controles para mostrarlo.",
  "q1":"En la pizarra: {A} marca {a0} solo y {a1} acompañado; {B} marca {b0} solo y {b1} acompañado. Halla cada cambio y nombra la relación.",
  "s1c":"signos {s} → {k}",
  "a1":"ΔA = {dA}, ΔB = {dB}: {k}",
  "q2":"Una planta forma {a} semillas por flor cuando no llegan abejas, y {b} cuando las abejas la visitan. Halla el cambio porcentual para la planta.",
  "s2b":"cambio positivo: la planta gana (+)",
  "a2":"+{d} %: la planta gana",
  "q3":"Las garcillas atrapan {a} insectos por hora solas y {b} por hora cerca de vacas que pastan. Las vacas ganan {g} kg al mes con o sin garcillas. Halla los dos cambios y nombra la relación.",
  "s3c":"garcilla +, vaca 0 → comensalismo",
  "a3":"garcilla +{d} %, vaca 0 %: comensalismo",
  "q4":"Un animal de granja gana {a} kg al mes sin gusanos y {b} kg con una infección de gusanos. Halla el cambio porcentual para el animal.",
  "s4b":"cambio negativo: el hospedador sale perjudicado (−); el gusano gana (+) → parasitismo",
  "a4":"−{d} %: parasitismo",
  "c.ex.bees":"las abejas llevan polen; las flores dan néctar","c.ex.lichen":"hongo + alga = liquen","c.ex.worm":"el gusano absorbe la comida","c.ex.clown":"pez y anémona se protegen",
  "c.zoom":"aumentado: hilos y células verdes","c.gut":"intestino del hospedador","c.food":"comida digerida","c.health":"salud del hospedador",
  "c.colB":"efecto en {x}","c.rowA":"efecto en {x}","c.alone":"solo","c.with":"acompañado","c.kind":"→ {k}"
 },
 hi:{
  "sw.s.bees":"बगीचे में मधुमक्खियाँ फूलों पर आती हैं।","sw.s.lichen":"एक नंगी चट्टान पर लाइकेन उगता है: यह एक कवक और एक नन्हा हरा शैवाल है जो एक होकर रहते हैं।","sw.s.worm":"एक फीताकृमि किसी जानवर की आँत के अंदर रहता है।","sw.s.clown":"एक क्लाउन मछली समुद्री एनीमोन की डंक मारने वाली भुजाओं के बीच रहती है।","sw.alone":"अकेले बनाम साथ में: {A} {a0} → {a1}; {B} {b0} → {b1}।","sw.nA.bees":"फूल (बने बीज)","sw.nB.bees":"मधुमक्खियाँ (kg शहद)","sw.nA.lichen":"कवक (जीवित रहने के अंक)","sw.nB.lichen":"शैवाल (जीवित रहने के अंक)","sw.nA.worm":"फीताकृमि (जीवित रहने के अंक)","sw.nB.worm":"परपोषी जानवर (स्वास्थ्य के अंक)","sw.nA.clown":"क्लाउन मछली (बचे हुए बच्चे)","sw.nB.clown":"समुद्री एनीमोन (वृद्धि के अंक)","sw.nA.other":"साथी A","sw.nB.other":"साथी B","sw.cA.bees":"फूल","sw.cB.bees":"मधुमक्खियाँ","sw.cA.lichen":"कवक","sw.cB.lichen":"शैवाल","sw.cA.worm":"फीताकृमि","sw.cB.worm":"परपोषी जानवर","sw.cA.clown":"क्लाउन मछली","sw.cB.clown":"समुद्री एनीमोन","sw.cA.other":"साथी A","sw.cB.other":"साथी B","sw.idea":"<b>सहजीविता</b> का मतलब है दो अलग तरह के जीवों का एक-दूसरे के बहुत पास साथ रहना। किसे लाभ होता है, यह जानने के लिए देखिए कि हर एक अकेले और साथ में कैसा करता है।","sw.gain":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, इसलिए इसे <b>लाभ</b> होता है।","sw.harm":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, इसलिए इसे <b>हानि</b> होती है।","sw.same":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, इसलिए यह लगभग <b>पहले जैसा</b> रहता है।","sw.gainP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, इसलिए इन्हें <b>लाभ</b> होता है।","sw.harmP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, इसलिए इन्हें <b>हानि</b> होती है।","sw.sameP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, इसलिए ये लगभग <b>पहले जैसे</b> रहते हैं।","sw.so":"तो यह <b>{k}</b> है।","sw.doc":"(किसी भी बीमारी में डॉक्टर को दिखाएँ।)","sw.tryUp":"करके देखिए: \"साथी B साथ में\" को \"साथी B अकेले\" से ऊपर खिसकाइए और संबंध वाला लेबल बदलते देखिए।","sw.tryDown":"करके देखिए: \"साथी B साथ में\" को \"साथी B अकेले\" से नीचे खिसकाइए और संबंध वाला लेबल बदलते देखिए।",
  "gb.y1":"निकेत और कीस्टोन जाति: निकेत किसी जाति की पूरी भूमिका है, उसका भोजन, स्थान और सक्रियता का समय; दो जातियाँ लंबे समय तक बिल्कुल एक निकेत साझा नहीं कर सकतीं (स्पर्धी अपवर्जन)। कीस्टोन जाति का प्रभाव उसकी संख्या से बहुत बड़ा होता है: उसे हटाइए तो समुदाय तेज़ी से बदल जाता है।",
  "gb.yq.otter":"समुद्री ऊदबिलाव समुद्री अर्चिन खाते हैं, और अर्चिन केल्प वन चरते हैं। ऊदबिलाव गायब हो जाएँ तो अर्चिन और केल्प का क्या होगा?",
  "gb.yq.wolf":"येलोस्टोन में भेड़िये एल्क का शिकार करते हैं, और एल्क नदियों के किनारे युवा विलो चरते हैं। भेड़िये वापस लाने पर क्या हुआ?",
  "gb.yq.star":"चट्टानी तट पर एक तारा मछली सीपियाँ खाती है। तारा मछलियाँ हटाने पर सीपियाँ चट्टानें ढक लेती हैं। वहाँ जातियों की संख्या का क्या होता है?",
  "gb.ys1":"खाद्य शृंखला को एक-एक कदम देखिए",
  "gb.ys.otter":"कम ऊदबिलाव → अधिक अर्चिन → केल्प खत्म",
  "gb.ys.wolf":"अधिक भेड़िये → कम एल्क चराई → विलो और उन पर निर्भर जीव लौटते हैं",
  "gb.ys.star":"तारा मछली नहीं → सीपियाँ दूसरी जातियों को हटाती हैं → कम जातियाँ",
  "gb.ya":"यह कीस्टोन जाति है: इसका प्रभाव इसकी संख्या से बहुत बड़ा है",
  "name":"सहजीविता: सहोपकारिता, सहभोजिता, परजीविता",
  "fsub":"X₀ = साथी अकेले, X₁ = साथ में; + यानी बेहतर, − यानी बदतर, 0 यानी लगभग वैसा ही (5 % के भीतर)",
  "idea":"दो अलग जातियों का एक-दूसरे के साथ निकट रहना सहजीविता है। देखें कि हर एक अकेले और साथ में कैसा करता है: दोनों को लाभ हो तो सहोपकारिता (+/+), एक को लाभ और दूसरे पर कोई असर नहीं तो सहभोजिता (+/0), और एक का लाभ दूसरे की हानि पर हो तो परजीविता (+/−)।",
  "p.a0":"साथी A अकेले","p.a1":"साथी A साथ में","p.b0":"साथी B अकेले","p.b1":"साथी B साथ में",
  "ex.bees":"🐝 बगीचे में मधुमक्खियाँ और फूल","ex.lichen":"🪨 चट्टान पर लाइकेन","ex.worm":"🪱 आँत में फीताकृमि (सामान्य)","ex.clown":"🐠 क्लाउन मछली और समुद्री एनीमोन",
  "bees.A":"फूल (बीज)","bees.B":"मधुमक्खियाँ (kg शहद)","lichen.A":"कवक (जीवित रहना)","lichen.B":"शैवाल (जीवित रहना)","worm.A":"फीताकृमि (जीवित रहना)","worm.B":"परपोषी (स्वास्थ्य)","clown.A":"क्लाउन मछली (बचे बच्चे)","clown.B":"एनीमोन (वृद्धि)",
  "v.alone":"{x} अकेले","v.with":"{x} साथ में","v.ch":"{x} में परिवर्तन","v.kind":"संबंध",
  "k.mut":"सहोपकारिता","k.com":"सहभोजिता","k.par":"परजीविता","k.cmp":"प्रतिस्पर्धा","k.neu":"उदासीन","k.amn":"अंतरजातीय हानि",
  "t1":"{A}: अकेले {a0} → साथ में {a1} ({dA})। {B}: {b0} → {b1} ({dB})। चिह्न {s}: {k}।",
  "w.mut":"दोनों साथियों को लाभ: हर एक दूसरे को वह देता है जो उसे अकेले आसानी से नहीं मिलता, जैसे भोजन, आश्रय या प्रजनन में मदद।",
  "w.com":"एक साथी को लाभ होता है और दूसरे पर लगभग कोई असर नहीं: न मदद, न हानि।",
  "w.par":"एक साथी दूसरे की कीमत पर लाभ लेता है: परजीवी भोजन या आश्रय लेता है और परपोषी कमज़ोर होता है, पर आमतौर पर जल्दी नहीं मरता।",
  "w.cmp":"साथ रहने पर दोनों का बुरा होता है: वे एक ही भोजन, प्रकाश या जगह के लिए प्रतिस्पर्धा करते हैं।",
  "w.neu":"किसी में खास बदलाव नहीं: दोनों जातियाँ पास-पास रहती हैं पर एक-दूसरे पर असली असर नहीं डालतीं।",
  "w.amn":"एक को हानि होती है और दूसरे पर असर नहीं, जैसे बड़े पेड़ की छाया में छोटे पौधे।",
  "t3.bees":"मधुमक्खियों को भोजन के रूप में मकरंद और पराग मिलते हैं; फूलों का पराग दूसरे फूलों तक पहुँचता है और बीज बनते हैं। कई फल और सब्ज़ी की फसलें ऐसे परागणकर्ताओं पर निर्भर हैं।",
  "t3.lichen":"लाइकेन एक कवक और एक शैवाल (या नील-हरित जीवाणु) का एक साथ जीवन है। शैवाल प्रकाश संश्लेषण से भोजन बनाता है; कवक पानी रोकता है और चट्टान को पकड़ता है। साथ में वे वहाँ उगते हैं जहाँ अकेले कोई नहीं उग सकता।",
  "t3.worm":"फीताकृमि किसी जानवर या व्यक्ति की आँत में रहता है और पचा हुआ भोजन सोखता है। यह अधपके मांस और गंदे पानी या हाथों से फैलता है। मांस अच्छी तरह पकाना, साफ़ पानी और हाथ धोना इससे बचाते हैं; डॉक्टर इसका इलाज कर सकते हैं।",
  "t3.clown":"क्लाउन मछली श्लेष्मा की परत से सुरक्षित रहती है और डंक वाले स्पर्शकों में छिपती है; वह एनीमोन खाने वाली मछलियों को भगाती है और उसका मल एनीमोन को पोषण देता है।",
  "t4":"पूछिए: बगुले चरती गायों से उड़े कीड़े पकड़ते हैं और गायों पर कोई असर नहीं होता। यह तालिका का कौन-सा खाना है? स्लाइडर से दिखाइए।",
  "q1":"बोर्ड पर: {A} अकेले {a0} और साथ में {a1}; {B} अकेले {b0} और साथ में {b1}। हर परिवर्तन ज्ञात कीजिए और संबंध का नाम बताइए।",
  "s1c":"चिह्न {s} → {k}",
  "a1":"ΔA = {dA}, ΔB = {dB}: {k}",
  "q2":"मधुमक्खियों को रोकने पर एक पौधा प्रति फूल {a} बीज बनाता है, और मधुमक्खियाँ आने पर {b}। पौधे के लिए प्रतिशत परिवर्तन ज्ञात कीजिए।",
  "s2b":"धनात्मक परिवर्तन: पौधे को लाभ (+)",
  "a2":"+{d} %: पौधे को लाभ",
  "q3":"बगुले अकेले घंटे में {a} कीड़े और चरती गायों के पास घंटे में {b} कीड़े पकड़ते हैं। गायें बगुलों के साथ या बिना महीने में {g} kg बढ़ती हैं। दोनों परिवर्तन ज्ञात कीजिए और संबंध बताइए।",
  "s3c":"बगुला +, गाय 0 → सहभोजिता",
  "a3":"बगुला +{d} %, गाय 0 %: सहभोजिता",
  "q4":"एक पालतू पशु कृमि-मुक्त रहने पर महीने में {a} kg और कृमि संक्रमण में {b} kg बढ़ता है। पशु के लिए प्रतिशत परिवर्तन ज्ञात कीजिए।",
  "s4b":"ऋणात्मक परिवर्तन: परपोषी को हानि (−); कृमि को लाभ (+) → परजीविता",
  "a4":"−{d} %: परजीविता",
  "c.ex.bees":"मधुमक्खी पराग ले जाती है; फूल मकरंद देता है","c.ex.lichen":"कवक + शैवाल = लाइकेन","c.ex.worm":"कृमि परपोषी का भोजन सोखता है","c.ex.clown":"मछली और एनीमोन एक-दूसरे की रक्षा",
  "c.zoom":"आवर्धित: तंतु और हरी कोशिकाएँ","c.gut":"परपोषी की आँत","c.food":"पचा भोजन","c.health":"परपोषी का स्वास्थ्य",
  "c.colB":"{x} पर असर","c.rowA":"{x} पर असर","c.alone":"अकेले","c.with":"साथ में","c.kind":"→ {k}"
 },
 te:{
  "sw.s.bees":"తోటలో తేనెటీగలు పువ్వుల దగ్గరకు వస్తాయి.","sw.s.lichen":"ఒక బోడి రాతిపై లైకెన్ పెరుగుతుంది: అది ఒక శిలీంధ్రం, ఒక చిన్న ఆకుపచ్చ శైవలం కలిసి ఒకటిగా జీవించడం.","sw.s.worm":"ఒక ఫీతపురుగు ఒక జంతువు ప్రేగు లోపల జీవిస్తుంది.","sw.s.clown":"ఒక క్లౌన్ చేప సముద్ర ఎనిమోన్ కుట్టే చేతుల మధ్య జీవిస్తుంది.","sw.alone":"ఒంటరిగా, కలిసి: {A} {a0} → {a1}; {B} {b0} → {b1}.","sw.nA.bees":"పువ్వులు (తయారైన విత్తనాలు)","sw.nB.bees":"తేనెటీగలు (kg తేనె)","sw.nA.lichen":"శిలీంధ్రం (మనుగడ పాయింట్లు)","sw.nB.lichen":"శైవలం (మనుగడ పాయింట్లు)","sw.nA.worm":"ఫీతపురుగు (మనుగడ పాయింట్లు)","sw.nB.worm":"అతిథేయి జంతువు (ఆరోగ్య పాయింట్లు)","sw.nA.clown":"క్లౌన్ చేప (బతికిన పిల్లలు)","sw.nB.clown":"సముద్ర ఎనిమోన్ (పెరుగుదల పాయింట్లు)","sw.nA.other":"భాగస్వామి A","sw.nB.other":"భాగస్వామి B","sw.cA.bees":"పువ్వులు","sw.cB.bees":"తేనెటీగలు","sw.cA.lichen":"శిలీంధ్రం","sw.cB.lichen":"శైవలం","sw.cA.worm":"ఫీతపురుగు","sw.cB.worm":"అతిథేయి జంతువు","sw.cA.clown":"క్లౌన్ చేప","sw.cB.clown":"సముద్ర ఎనిమోన్","sw.cA.other":"భాగస్వామి A","sw.cB.other":"భాగస్వామి B","sw.idea":"<b>సహజీవనం</b> అంటే రెండు వేర్వేరు రకాల జీవులు చాలా దగ్గరగా కలిసి జీవించడం. ఎవరు లాభపడతారో తెలుసుకోవడానికి, ఒక్కొక్కటి ఒంటరిగా, కలిసి ఎలా ఉందో పోల్చండి.","sw.gain":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, కాబట్టి ఇది <b>లాభపడుతుంది</b>.","sw.harm":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, కాబట్టి ఇది <b>నష్టపోతుంది</b>.","sw.same":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, కాబట్టి ఇది దాదాపు <b>అలాగే</b> ఉంటుంది.","sw.gainP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, కాబట్టి ఇవి <b>లాభపడతాయి</b>.","sw.harmP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, కాబట్టి ఇవి <b>నష్టపోతాయి</b>.","sw.sameP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, కాబట్టి ఇవి దాదాపు <b>అలాగే</b> ఉంటాయి.","sw.so":"కాబట్టి ఇది <b>{k}</b>.","sw.doc":"(ఏ అనారోగ్యమైనా వైద్యుడిని సంప్రదించండి.)","sw.tryUp":"ప్రయత్నించండి: \"భాగస్వామి B కలిసి\" ను \"భాగస్వామి B ఒంటరిగా\" కంటే పైకి లాగి, సంబంధం గుర్తు మారడం చూడండి.","sw.tryDown":"ప్రయత్నించండి: \"భాగస్వామి B కలిసి\" ను \"భాగస్వామి B ఒంటరిగా\" కంటే కిందికి లాగి, సంబంధం గుర్తు మారడం చూడండి.",
  "gb.y1":"నిచ్, కీస్టోన్ జాతి: నిచ్ అంటే జాతి పూర్తి పాత్ర, దాని ఆహారం, స్థలం, చురుకు సమయం; రెండు జాతులు ఒకే నిచ్‌ను ఎక్కువ కాలం పంచుకోలేవు (పోటీ బహిష్కరణ). కీస్టోన్ జాతి ప్రభావం దాని సంఖ్య కంటే చాలా పెద్దది: దాన్ని తొలగిస్తే సమాజం ఒక్కసారిగా మారుతుంది.",
  "gb.yq.otter":"సముద్ర నీటికుక్కలు సముద్ర అర్చిన్లను తింటాయి, అర్చిన్లు కెల్ప్ అడవులను మేస్తాయి. నీటికుక్కలు కనుమరుగైతే అర్చిన్లు, కెల్ప్‌కు ఏమవుతుంది?",
  "gb.yq.wolf":"యెల్లోస్టోన్‌లో తోడేళ్ళు ఎల్క్‌లను వేటాడతాయి, ఎల్క్‌లు నదుల వెంట లేత విల్లో చెట్లను మేస్తాయి. తోడేళ్ళను తిరిగి తెచ్చినప్పుడు ఏమైంది?",
  "gb.yq.star":"రాతి తీరంలో ఒక సముద్ర నక్షత్రం ముస్సెల్స్‌ను తింటుంది. నక్షత్రాలను తొలగిస్తే ముస్సెల్స్ రాళ్ళను కప్పేస్తాయి. అక్కడ జాతుల సంఖ్యకు ఏమవుతుంది?",
  "gb.ys1":"ఆహార గొలుసును ఒక్కో అడుగు అనుసరించండి",
  "gb.ys.otter":"తక్కువ నీటికుక్కలు → ఎక్కువ అర్చిన్లు → కెల్ప్ నశిస్తుంది",
  "gb.ys.wolf":"ఎక్కువ తోడేళ్ళు → తక్కువ ఎల్క్ మేత → విల్లోలు, వాటిపై ఆధారపడే జీవులు కోలుకుంటాయి",
  "gb.ys.star":"నక్షత్రాలు లేవు → ముస్సెల్స్ ఇతర జాతులను తోసివేస్తాయి → తక్కువ జాతులు",
  "gb.ya":"ఇది కీస్టోన్ జాతి: దాని ప్రభావం దాని సంఖ్య కంటే చాలా పెద్దది",
  "name":"సహజీవనం: పరస్పరోపకారం, సహభోజనం, పరాన్నజీవనం",
  "fsub":"X₀ = భాగస్వామి ఒంటరిగా, X₁ = కలిసి; + అంటే మెరుగు, − అంటే తగ్గుదల, 0 అంటే దాదాపు అంతే (5 % లోపు)",
  "idea":"రెండు వేర్వేరు జాతులు దగ్గరగా కలిసి జీవించడం సహజీవనం. ఒక్కొక్కటి ఒంటరిగా, కలిసి ఎలా ఉందో పోల్చండి: రెండూ లాభపడితే పరస్పరోపకారం (+/+), ఒకటి లాభపడి మరొకదానిపై ప్రభావం లేకపోతే సహభోజనం (+/0), ఒకటి మరొకదాని నష్టంతో లాభపడితే పరాన్నజీవనం (+/−).",
  "p.a0":"భాగస్వామి A ఒంటరిగా","p.a1":"భాగస్వామి A కలిసి","p.b0":"భాగస్వామి B ఒంటరిగా","p.b1":"భాగస్వామి B కలిసి",
  "ex.bees":"🐝 తోటలో తేనెటీగలు, పువ్వులు","ex.lichen":"🪨 రాతిపై లైకెన్","ex.worm":"🪱 ప్రేగులో ఫీతపురుగు (సాధారణ)","ex.clown":"🐠 క్లౌన్ చేప, సముద్ర ఎనిమోన్",
  "bees.A":"పువ్వు (విత్తనాలు)","bees.B":"తేనెటీగలు (kg తేనె)","lichen.A":"శిలీంధ్రం (మనుగడ)","lichen.B":"శైవలం (మనుగడ)","worm.A":"ఫీతపురుగు (మనుగడ)","worm.B":"అతిథేయి (ఆరోగ్యం)","clown.A":"క్లౌన్ చేప (బతికిన పిల్లలు)","clown.B":"ఎనిమోన్ (పెరుగుదల)",
  "v.alone":"{x} ఒంటరిగా","v.with":"{x} కలిసి","v.ch":"{x} లో మార్పు","v.kind":"సంబంధం",
  "k.mut":"పరస్పరోపకారం","k.com":"సహభోజనం","k.par":"పరాన్నజీవనం","k.cmp":"పోటీ","k.neu":"తటస్థం","k.amn":"ఏకపక్ష హాని",
  "t1":"{A}: ఒంటరిగా {a0} → కలిసి {a1} ({dA}). {B}: {b0} → {b1} ({dB}). గుర్తులు {s}: {k}.",
  "w.mut":"రెండు భాగస్వాములూ లాభపడతాయి: ఒంటరిగా సులభంగా దొరకనిది, అంటే ఆహారం, ఆశ్రయం లేదా ప్రత్యుత్పత్తికి సహాయం, ఒకదానికొకటి ఇస్తాయి.",
  "w.com":"ఒక భాగస్వామి లాభపడుతుంది, మరొకదానిపై దాదాపు ప్రభావం ఉండదు: సహాయమూ లేదు, హానీ లేదు.",
  "w.par":"ఒక భాగస్వామి మరొకదాని నష్టంతో లాభపడుతుంది: పరాన్నజీవి ఆహారం లేదా ఆశ్రయం తీసుకుంటుంది, అతిథేయి బలహీనపడుతుంది, కానీ సాధారణంగా త్వరగా చనిపోదు.",
  "w.cmp":"కలిసి ఉంటే రెండింటికీ నష్టం: ఒకే ఆహారం, వెలుతురు లేదా స్థలం కోసం పోటీ పడతాయి.",
  "w.neu":"దేనిలోనూ పెద్ద మార్పు లేదు: రెండు జాతులూ పక్కపక్కనే జీవిస్తాయి కానీ ఒకదానిపై ఒకటి నిజమైన ప్రభావం చూపవు.",
  "w.amn":"ఒకదానికి హాని, మరొకదానిపై ప్రభావం లేదు, పెద్ద చెట్టు నీడలో చిన్న మొక్కల్లా.",
  "t3.bees":"తేనెటీగలకు మకరందం, పుప్పొడి ఆహారంగా దొరుకుతాయి; పువ్వుల పుప్పొడి ఇతర పువ్వులకు చేరి విత్తనాలు ఏర్పడతాయి. చాలా పండ్లు, కూరగాయల పంటలు ఇలాంటి పరాగ సంపర్క జీవులపై ఆధారపడతాయి.",
  "t3.lichen":"లైకెన్ అంటే ఒక శిలీంధ్రం, ఒక శైవలం (లేదా నీలి ఆకుపచ్చ బ్యాక్టీరియం) ఒకటిగా జీవించడం. శైవలం కిరణజన్య సంయోగక్రియతో ఆహారం తయారుచేస్తుంది; శిలీంధ్రం నీటిని నిలిపి రాతిని పట్టుకుంటుంది. ఒంటరిగా ఏదీ పెరగలేని చోట కలిసి పెరుగుతాయి.",
  "t3.worm":"ఫీతపురుగు జంతువు లేదా మనిషి ప్రేగులో జీవించి జీర్ణమైన ఆహారాన్ని పీల్చుకుంటుంది. సరిగా ఉడకని మాంసం, మురికి నీరు లేదా చేతుల ద్వారా వ్యాపిస్తుంది. మాంసం బాగా ఉడికించడం, శుభ్రమైన నీరు, చేతులు కడుక్కోవడం దీనిని నివారిస్తాయి; వైద్యులు చికిత్స చేయగలరు.",
  "t3.clown":"క్లౌన్ చేపకు శ్లేష్మ పొర రక్షణ ఇస్తుంది, కుట్టే స్పర్శకాల మధ్య దాక్కుంటుంది; ఎనిమోన్‌ను తినే చేపలను తరిమివేస్తుంది, దాని వ్యర్థాలు ఎనిమోన్‌కు పోషణ ఇస్తాయి.",
  "t4":"అడగండి: మేసే ఆవుల వల్ల ఎగిరే పురుగులను కొంగలు పట్టుకుంటాయి, ఆవులపై ప్రభావం లేదు. ఇది పట్టికలో ఏ గడి? స్లైడర్లతో చూపండి.",
  "q1":"బోర్డుపై: {A} ఒంటరిగా {a0}, కలిసి {a1}; {B} ఒంటరిగా {b0}, కలిసి {b1}. ప్రతి మార్పు కనుగొని సంబంధం పేరు చెప్పండి.",
  "s1c":"గుర్తులు {s} → {k}",
  "a1":"ΔA = {dA}, ΔB = {dB}: {k}",
  "q2":"తేనెటీగలు రాకుండా చేస్తే ఒక మొక్క ఒక పువ్వుకు {a} విత్తనాలు, తేనెటీగలు వస్తే {b} విత్తనాలు ఇస్తుంది. మొక్కకు శాతం మార్పు కనుగొనండి.",
  "s2b":"ధన మార్పు: మొక్క లాభపడుతుంది (+)",
  "a2":"+{d} %: మొక్కకు లాభం",
  "q3":"కొంగలు ఒంటరిగా గంటకు {a} పురుగులు, మేసే ఆవుల దగ్గర గంటకు {b} పురుగులు పట్టుకుంటాయి. కొంగలు ఉన్నా లేకున్నా ఆవులు నెలకు {g} kg పెరుగుతాయి. రెండు మార్పులు కనుగొని సంబంధం చెప్పండి.",
  "s3c":"కొంగ +, ఆవు 0 → సహభోజనం",
  "a3":"కొంగ +{d} %, ఆవు 0 %: సహభోజనం",
  "q4":"ఒక పశువు నులిపురుగులు లేనప్పుడు నెలకు {a} kg, నులిపురుగుల సంక్రమణతో {b} kg పెరుగుతుంది. పశువుకు శాతం మార్పు కనుగొనండి.",
  "s4b":"ఋణ మార్పు: అతిథేయికి హాని (−); పురుగుకు లాభం (+) → పరాన్నజీవనం",
  "a4":"−{d} %: పరాన్నజీవనం",
  "c.ex.bees":"తేనెటీగ పుప్పొడి మోస్తుంది; పువ్వు మకరందం ఇస్తుంది","c.ex.lichen":"శిలీంధ్రం + శైవలం = లైకెన్","c.ex.worm":"పురుగు అతిథేయి ఆహారం పీలుస్తుంది","c.ex.clown":"చేప, ఎనిమోన్ ఒకదానికొకటి రక్షణ",
  "c.zoom":"పెద్దదిగా: దారాలు, ఆకుపచ్చ కణాలు","c.gut":"అతిథేయి ప్రేగు","c.food":"జీర్ణమైన ఆహారం","c.health":"అతిథేయి ఆరోగ్యం",
  "c.colB":"{x} పై ప్రభావం","c.rowA":"{x} పై ప్రభావం","c.alone":"ఒంటరిగా","c.with":"కలిసి","c.kind":"→ {k}"
 },
 ta:{
  "sw.s.bees":"தோட்டத்தில் தேனீக்கள் பூக்களை நாடி வருகின்றன.","sw.s.lichen":"வெறும் பாறையில் ஒரு லைக்கன் வளர்கிறது: அது ஒரு பூஞ்சையும் ஒரு சிறிய பச்சைப் பாசியும் ஒன்றாக வாழ்வது.","sw.s.worm":"ஒரு நாடாப்புழு ஒரு விலங்கின் குடலுக்குள் வாழ்கிறது.","sw.s.clown":"ஒரு கோமாளி மீன் கடல் சாமந்தியின் கொட்டும் கைகளுக்கு இடையே வாழ்கிறது.","sw.alone":"தனியாக, சேர்ந்து: {A} {a0} → {a1}; {B} {b0} → {b1}.","sw.nA.bees":"பூக்கள் (உருவான விதைகள்)","sw.nB.bees":"தேனீக்கள் (kg தேன்)","sw.nA.lichen":"பூஞ்சை (பிழைப்புப் புள்ளிகள்)","sw.nB.lichen":"பாசி (பிழைப்புப் புள்ளிகள்)","sw.nA.worm":"நாடாப்புழு (பிழைப்புப் புள்ளிகள்)","sw.nB.worm":"ஓம்புயிரி விலங்கு (உடல்நலப் புள்ளிகள்)","sw.nA.clown":"கோமாளி மீன் (பிழைத்த குஞ்சுகள்)","sw.nB.clown":"கடல் சாமந்தி (வளர்ச்சிப் புள்ளிகள்)","sw.nA.other":"கூட்டாளி A","sw.nB.other":"கூட்டாளி B","sw.cA.bees":"பூக்கள்","sw.cB.bees":"தேனீக்கள்","sw.cA.lichen":"பூஞ்சை","sw.cB.lichen":"பாசி","sw.cA.worm":"நாடாப்புழு","sw.cB.worm":"ஓம்புயிரி விலங்கு","sw.cA.clown":"கோமாளி மீன்","sw.cB.clown":"கடல் சாமந்தி","sw.cA.other":"கூட்டாளி A","sw.cB.other":"கூட்டாளி B","sw.idea":"<b>கூட்டுயிர் வாழ்க்கை</b> என்பது இரண்டு வெவ்வேறு வகை உயிரினங்கள் மிக நெருக்கமாகச் சேர்ந்து வாழ்வது. யார் பயன் பெறுகிறார்கள் என்று அறிய, ஒவ்வொன்றும் தனியாகவும் சேர்ந்தும் எப்படி இருக்கிறது என்று ஒப்பிடுங்கள்.","sw.gain":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, எனவே இது <b>பயன் பெறுகிறது</b>.","sw.harm":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, எனவே இது <b>பாதிக்கப்படுகிறது</b>.","sw.same":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, எனவே இது ஏறக்குறைய <b>அப்படியே</b> இருக்கிறது.","sw.gainP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, எனவே இவை <b>பயன் பெறுகின்றன</b>.","sw.harmP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, எனவே இவை <b>பாதிக்கப்படுகின்றன</b>.","sw.sameP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, எனவே இவை ஏறக்குறைய <b>அப்படியே</b> இருக்கின்றன.","sw.so":"எனவே இது <b>{k}</b>.","sw.doc":"(எந்த நோயாக இருந்தாலும் மருத்துவரை அணுகுங்கள்.)","sw.tryUp":"முயன்று பாருங்கள்: \"கூட்டாளி B சேர்ந்து\" நகர்த்தியை \"கூட்டாளி B தனியாக\" அளவுக்கு மேலே இழுத்து, உறவுக் குறிப்பு மாறுவதைப் பாருங்கள்.","sw.tryDown":"முயன்று பாருங்கள்: \"கூட்டாளி B சேர்ந்து\" நகர்த்தியை \"கூட்டாளி B தனியாக\" அளவுக்குக் கீழே இழுத்து, உறவுக் குறிப்பு மாறுவதைப் பாருங்கள்.",
  "gb.y1":"வாழ்விடப் பங்கும் முதன்மைச் சிற்றினமும்: வாழ்விடப் பங்கு என்பது ஒரு சிற்றினத்தின் முழுப் பணி, அதன் உணவு, இடம், இயங்கும் நேரம்; இரண்டு சிற்றினங்கள் ஒரே பங்கை நீண்ட காலம் பகிர முடியாது (போட்டி விலக்கம்). முதன்மைச் சிற்றினத்தின் விளைவு அதன் எண்ணிக்கையை விட மிகப் பெரியது: அதை நீக்கினால் சமுதாயம் கூர்மையாக மாறுகிறது.",
  "gb.yq.otter":"கடல் நீர்நாய்கள் கடல் முள்ளெலிகளை உண்கின்றன, முள்ளெலிகள் கெல்ப் காடுகளை மேய்கின்றன. நீர்நாய்கள் மறைந்தால் முள்ளெலிகளுக்கும் கெல்புக்கும் என்ன ஆகும்?",
  "gb.yq.wolf":"யெல்லோஸ்டோனில் ஓநாய்கள் எல்க்குகளை வேட்டையாடுகின்றன, எல்க்குகள் ஆற்றோர இளம் வில்லோ மரங்களை மேய்கின்றன. ஓநாய்களைத் திரும்பக் கொண்டுவந்தபோது என்ன நடந்தது?",
  "gb.yq.star":"பாறைக் கடற்கரையில் ஒரு நட்சத்திர மீன் கிளிஞ்சல்களை உண்கிறது. நட்சத்திர மீன்களை நீக்கினால் கிளிஞ்சல்கள் பாறைகளை மூடுகின்றன. அங்கு சிற்றினங்களின் எண்ணிக்கைக்கு என்ன ஆகும்?",
  "gb.ys1":"உணவுச் சங்கிலியை ஒவ்வொரு படியாகப் பின்தொடர்க",
  "gb.ys.otter":"குறைந்த நீர்நாய்கள் → அதிக முள்ளெலிகள் → கெல்ப் அழிகிறது",
  "gb.ys.wolf":"அதிக ஓநாய்கள் → குறைந்த எல்க் மேய்ச்சல் → வில்லோக்களும் அவற்றைச் சார்ந்த உயிரிகளும் மீள்கின்றன",
  "gb.ys.star":"நட்சத்திர மீன் இல்லை → கிளிஞ்சல்கள் மற்ற சிற்றினங்களை வெளியேற்றுகின்றன → குறைந்த சிற்றினங்கள்",
  "gb.ya":"இது முதன்மைச் சிற்றினம்: அதன் விளைவு அதன் எண்ணிக்கையை விட மிகப் பெரியது",
  "name":"கூட்டுயிர் வாழ்க்கை: இருவழி நன்மை, உடனுண்ணல், ஒட்டுண்ணி வாழ்க்கை",
  "fsub":"X₀ = கூட்டாளி தனியாக, X₁ = சேர்ந்து; + நன்மை, − தீமை, 0 ஏறக்குறைய அதே (5 % க்குள்)",
  "idea":"இரண்டு வேறு இனங்கள் நெருக்கமாக சேர்ந்து வாழ்வது கூட்டுயிர் வாழ்க்கை. ஒவ்வொன்றும் தனியாகவும் சேர்ந்தும் எப்படி உள்ளது என ஒப்பிடுக: இரண்டும் பயன் பெற்றால் இருவழி நன்மை (+/+), ஒன்று பயன் பெற்று மற்றொன்று பாதிக்கப்படாவிட்டால் உடனுண்ணல் (+/0), ஒன்று மற்றொன்றின் இழப்பில் பயன் பெற்றால் ஒட்டுண்ணி வாழ்க்கை (+/−).",
  "p.a0":"கூட்டாளி A தனியாக","p.a1":"கூட்டாளி A சேர்ந்து","p.b0":"கூட்டாளி B தனியாக","p.b1":"கூட்டாளி B சேர்ந்து",
  "ex.bees":"🐝 தோட்டத்தில் தேனீக்களும் பூக்களும்","ex.lichen":"🪨 பாறையில் லைக்கன்","ex.worm":"🪱 குடலில் நாடாப்புழு (பொது)","ex.clown":"🐠 கோமாளி மீனும் கடல் சாமந்தியும்",
  "bees.A":"பூ (விதைகள்)","bees.B":"தேனீக்கள் (kg தேன்)","lichen.A":"பூஞ்சை (பிழைப்பு)","lichen.B":"பாசி (பிழைப்பு)","worm.A":"நாடாப்புழு (பிழைப்பு)","worm.B":"ஓம்புயிரி (உடல்நலம்)","clown.A":"கோமாளி மீன் (பிழைத்த குஞ்சுகள்)","clown.B":"சாமந்தி (வளர்ச்சி)",
  "v.alone":"{x} தனியாக","v.with":"{x} சேர்ந்து","v.ch":"{x} மாற்றம்","v.kind":"உறவு",
  "k.mut":"இருவழி நன்மை","k.com":"உடனுண்ணல்","k.par":"ஒட்டுண்ணி வாழ்க்கை","k.cmp":"போட்டி","k.neu":"நடுநிலை","k.amn":"ஒருவழித் தீமை",
  "t1":"{A}: தனியாக {a0} → சேர்ந்து {a1} ({dA}). {B}: {b0} → {b1} ({dB}). குறிகள் {s}: {k}.",
  "w.mut":"இரு கூட்டாளிகளும் பயன் பெறுகின்றன: தனியாக எளிதில் கிடைக்காத உணவு, தங்குமிடம் அல்லது இனப்பெருக்க உதவியை ஒன்றுக்கொன்று தருகின்றன.",
  "w.com":"ஒரு கூட்டாளி பயன் பெறுகிறது, மற்றொன்று ஏறக்குறைய பாதிக்கப்படுவதில்லை: உதவியும் இல்லை, தீமையும் இல்லை.",
  "w.par":"ஒரு கூட்டாளி மற்றொன்றின் இழப்பில் பயன் பெறுகிறது: ஒட்டுண்ணி உணவு அல்லது தங்குமிடம் எடுக்கிறது, ஓம்புயிரி வலுவிழக்கிறது, ஆனால் பொதுவாக விரைவில் இறப்பதில்லை.",
  "w.cmp":"சேர்ந்து இருந்தால் இரண்டுக்கும் இழப்பு: ஒரே உணவு, ஒளி அல்லது இடத்துக்காகப் போட்டியிடுகின்றன.",
  "w.neu":"எதிலும் பெரிய மாற்றம் இல்லை: இரு இனங்களும் அருகருகே வாழ்கின்றன, ஒன்றின் மீது ஒன்று உண்மையான விளைவு இல்லை.",
  "w.amn":"ஒன்றுக்குத் தீமை, மற்றொன்றுக்கு விளைவு இல்லை, பெரிய மரத்தின் நிழலில் சிறு செடிகள் போல.",
  "t3.bees":"தேனீக்களுக்குத் தேனும் மகரந்தமும் உணவாகக் கிடைக்கின்றன; பூக்களின் மகரந்தம் மற்ற பூக்களுக்குச் சென்று விதைகள் உருவாகின்றன. பல பழம், காய்கறிப் பயிர்கள் இத்தகைய மகரந்தச் சேர்க்கையாளர்களைச் சார்ந்துள்ளன.",
  "t3.lichen":"லைக்கன் என்பது ஒரு பூஞ்சையும் ஒரு பாசியும் (அல்லது நீலப்பச்சை பாக்டீரியம்) ஒன்றாக வாழ்வது. பாசி ஒளிச்சேர்க்கையால் உணவு தயாரிக்கிறது; பூஞ்சை நீரைத் தேக்கிப் பாறையைப் பற்றிக்கொள்கிறது. தனியாக எதுவும் வளர முடியாத இடத்தில் சேர்ந்து வளர்கின்றன.",
  "t3.worm":"நாடாப்புழு விலங்கு அல்லது மனிதரின் குடலில் வாழ்ந்து செரித்த உணவை உறிஞ்சுகிறது. சரியாக வேகாத இறைச்சி, அழுக்கு நீர் அல்லது கைகள் மூலம் பரவுகிறது. இறைச்சியை நன்கு சமைத்தல், சுத்தமான நீர், கை கழுவுதல் இதைத் தடுக்கும்; மருத்துவர் சிகிச்சை அளிக்க முடியும்.",
  "t3.clown":"கோமாளி மீனை ஒரு சளிப் படலம் காக்கிறது; கொட்டும் உணர்கொம்புகளிடையே ஒளிந்து கொள்கிறது; சாமந்தியை உண்ணும் மீன்களை விரட்டுகிறது, அதன் கழிவு சாமந்திக்கு உணவாகிறது.",
  "t4":"கேளுங்கள்: மேயும் பசுக்களால் எழும் பூச்சிகளை உண்ணிக் கொக்குகள் பிடிக்கின்றன, பசுக்கள் பாதிக்கப்படுவதில்லை. இது அட்டவணையில் எந்தக் கட்டம்? நழுவிகளால் காட்டுங்கள்.",
  "q1":"பலகையில்: {A} தனியாக {a0}, சேர்ந்து {a1}; {B} தனியாக {b0}, சேர்ந்து {b1}. ஒவ்வொரு மாற்றத்தையும் கண்டுபிடித்து உறவின் பெயரைக் கூறுக.",
  "s1c":"குறிகள் {s} → {k}",
  "a1":"ΔA = {dA}, ΔB = {dB}: {k}",
  "q2":"தேனீக்கள் வராமல் தடுத்தால் ஒரு செடி ஒரு பூவுக்கு {a} விதைகள், தேனீக்கள் வந்தால் {b} விதைகள் தருகிறது. செடிக்கான சதவீத மாற்றத்தைக் கண்டுபிடி.",
  "s2b":"நேர் மாற்றம்: செடிக்கு நன்மை (+)",
  "a2":"+{d} %: செடிக்கு நன்மை",
  "q3":"உண்ணிக் கொக்குகள் தனியாக மணிக்கு {a} பூச்சிகளும், மேயும் பசுக்கள் அருகே மணிக்கு {b} பூச்சிகளும் பிடிக்கின்றன. கொக்குகள் இருந்தாலும் இல்லாவிட்டாலும் பசுக்கள் மாதம் {g} kg வளர்கின்றன. இரு மாற்றங்களையும் கண்டுபிடித்து உறவைக் கூறுக.",
  "s3c":"கொக்கு +, பசு 0 → உடனுண்ணல்",
  "a3":"கொக்கு +{d} %, பசு 0 %: உடனுண்ணல்",
  "q4":"ஒரு கால்நடை புழு இல்லாதபோது மாதம் {a} kg, புழுத் தொற்றுடன் {b} kg வளர்கிறது. கால்நடைக்கான சதவீத மாற்றத்தைக் கண்டுபிடி.",
  "s4b":"எதிர் மாற்றம்: ஓம்புயிரிக்குத் தீமை (−); புழுவுக்கு நன்மை (+) → ஒட்டுண்ணி வாழ்க்கை",
  "a4":"−{d} %: ஒட்டுண்ணி வாழ்க்கை",
  "c.ex.bees":"தேனீ மகரந்தம் சுமக்கிறது; பூ தேன் தருகிறது","c.ex.lichen":"பூஞ்சை + பாசி = லைக்கன்","c.ex.worm":"புழு ஓம்புயிரியின் உணவை உறிஞ்சுகிறது","c.ex.clown":"மீனும் சாமந்தியும் ஒன்றையொன்று காக்கின்றன",
  "c.zoom":"பெரிதாக்கியது: இழைகள், பச்சை செல்கள்","c.gut":"ஓம்புயிரியின் குடல்","c.food":"செரித்த உணவு","c.health":"ஓம்புயிரி உடல்நலம்",
  "c.colB":"{x} மீது விளைவு","c.rowA":"{x} மீது விளைவு","c.alone":"தனியாக","c.with":"சேர்ந்து","c.kind":"→ {k}"
 },
 kn:{
  "sw.s.bees":"ತೋಟದಲ್ಲಿ ಜೇನುನೊಣಗಳು ಹೂವುಗಳ ಬಳಿ ಬರುತ್ತವೆ.","sw.s.lichen":"ಬರಿಯ ಬಂಡೆಯ ಮೇಲೆ ಕಲ್ಲುಹೂವು ಬೆಳೆಯುತ್ತದೆ: ಅದು ಒಂದು ಶಿಲೀಂಧ್ರ ಮತ್ತು ಒಂದು ಸಣ್ಣ ಹಸಿರು ಪಾಚಿ ಒಂದಾಗಿ ಬದುಕುವುದು.","sw.s.worm":"ಒಂದು ಲಾಡಿಹುಳು ಒಂದು ಪ್ರಾಣಿಯ ಕರುಳಿನೊಳಗೆ ಬದುಕುತ್ತದೆ.","sw.s.clown":"ಒಂದು ಕೋಡಂಗಿ ಮೀನು ಸಮುದ್ರ ಎನಿಮೋನ್‌ನ ಕುಟುಕುವ ತೋಳುಗಳ ನಡುವೆ ಬದುಕುತ್ತದೆ.","sw.alone":"ಒಂಟಿಯಾಗಿ, ಜೊತೆಯಾಗಿ: {A} {a0} → {a1}; {B} {b0} → {b1}.","sw.nA.bees":"ಹೂವುಗಳು (ಆದ ಬೀಜಗಳು)","sw.nB.bees":"ಜೇನುನೊಣಗಳು (kg ಜೇನು)","sw.nA.lichen":"ಶಿಲೀಂಧ್ರ (ಬದುಕುಳಿಯುವಿಕೆಯ ಅಂಕ)","sw.nB.lichen":"ಪಾಚಿ (ಬದುಕುಳಿಯುವಿಕೆಯ ಅಂಕ)","sw.nA.worm":"ಲಾಡಿಹುಳು (ಬದುಕುಳಿಯುವಿಕೆಯ ಅಂಕ)","sw.nB.worm":"ಆತಿಥೇಯ ಪ್ರಾಣಿ (ಆರೋಗ್ಯದ ಅಂಕ)","sw.nA.clown":"ಕೋಡಂಗಿ ಮೀನು (ಉಳಿದ ಮರಿಗಳು)","sw.nB.clown":"ಸಮುದ್ರ ಎನಿಮೋನ್ (ಬೆಳವಣಿಗೆಯ ಅಂಕ)","sw.nA.other":"ಪಾಲುದಾರ A","sw.nB.other":"ಪಾಲುದಾರ B","sw.cA.bees":"ಹೂವುಗಳು","sw.cB.bees":"ಜೇನುನೊಣಗಳು","sw.cA.lichen":"ಶಿಲೀಂಧ್ರ","sw.cB.lichen":"ಪಾಚಿ","sw.cA.worm":"ಲಾಡಿಹುಳು","sw.cB.worm":"ಆತಿಥೇಯ ಪ್ರಾಣಿ","sw.cA.clown":"ಕೋಡಂಗಿ ಮೀನು","sw.cB.clown":"ಸಮುದ್ರ ಎನಿಮೋನ್","sw.cA.other":"ಪಾಲುದಾರ A","sw.cB.other":"ಪಾಲುದಾರ B","sw.idea":"<b>ಸಹಜೀವನ</b> ಎಂದರೆ ಎರಡು ಬೇರೆ ಬೇರೆ ಬಗೆಯ ಜೀವಿಗಳು ತುಂಬಾ ಹತ್ತಿರದಲ್ಲಿ ಜೊತೆಯಾಗಿ ಬದುಕುವುದು. ಯಾರಿಗೆ ಲಾಭ ಎಂದು ತಿಳಿಯಲು, ಪ್ರತಿಯೊಂದೂ ಒಂಟಿಯಾಗಿ ಮತ್ತು ಜೊತೆಯಾಗಿ ಹೇಗಿದೆ ಎಂದು ಹೋಲಿಸಿ.","sw.gain":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, ಆದ್ದರಿಂದ ಇದಕ್ಕೆ <b>ಲಾಭ</b>.","sw.harm":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, ಆದ್ದರಿಂದ ಇದಕ್ಕೆ <b>ಹಾನಿ</b>.","sw.same":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, ಆದ್ದರಿಂದ ಇದು ಸುಮಾರು <b>ಹಾಗೆಯೇ</b> ಇರುತ್ತದೆ.","sw.gainP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, ಆದ್ದರಿಂದ ಇವಕ್ಕೆ <b>ಲಾಭ</b>.","sw.harmP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, ಆದ್ದರಿಂದ ಇವಕ್ಕೆ <b>ಹಾನಿ</b>.","sw.sameP":"{nm}: ({x1} − {x0}) ÷ {x0} × 100 = {pc}, ಆದ್ದರಿಂದ ಇವು ಸುಮಾರು <b>ಹಾಗೆಯೇ</b> ಇರುತ್ತವೆ.","sw.so":"ಆದ್ದರಿಂದ ಇದು <b>{k}</b>.","sw.doc":"(ಯಾವುದೇ ಕಾಯಿಲೆಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.)","sw.tryUp":"ಪ್ರಯತ್ನಿಸಿ: \"ಪಾಲುದಾರ B ಜೊತೆಯಾಗಿ\" ಅನ್ನು \"ಪಾಲುದಾರ B ಒಂಟಿಯಾಗಿ\" ಗಿಂತ ಮೇಲೆ ಎಳೆದು, ಸಂಬಂಧದ ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryDown":"ಪ್ರಯತ್ನಿಸಿ: \"ಪಾಲುದಾರ B ಜೊತೆಯಾಗಿ\" ಅನ್ನು \"ಪಾಲುದಾರ B ಒಂಟಿಯಾಗಿ\" ಗಿಂತ ಕೆಳಗೆ ಎಳೆದು, ಸಂಬಂಧದ ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "gb.y1":"ನೆಲೆ ಮತ್ತು ಕೀಸ್ಟೋನ್ ಪ್ರಭೇದ: ನೆಲೆ ಎಂದರೆ ಪ್ರಭೇದದ ಸಂಪೂರ್ಣ ಪಾತ್ರ, ಅದರ ಆಹಾರ, ಸ್ಥಳ, ಚಟುವಟಿಕೆಯ ಸಮಯ; ಎರಡು ಪ್ರಭೇದಗಳು ಒಂದೇ ನೆಲೆಯನ್ನು ಬಹಳ ಕಾಲ ಹಂಚಿಕೊಳ್ಳಲಾರವು (ಸ್ಪರ್ಧಾತ್ಮಕ ಹೊರಗಿಡುವಿಕೆ). ಕೀಸ್ಟೋನ್ ಪ್ರಭೇದದ ಪರಿಣಾಮ ಅದರ ಸಂಖ್ಯೆಗಿಂತ ಬಹಳ ದೊಡ್ಡದು: ಅದನ್ನು ತೆಗೆದರೆ ಸಮುದಾಯ ತೀವ್ರವಾಗಿ ಬದಲಾಗುತ್ತದೆ.",
  "gb.yq.otter":"ಸಮುದ್ರ ನೀರುನಾಯಿಗಳು ಸಮುದ್ರ ಮುಳ್ಳುಹಂದಿಗಳನ್ನು ತಿನ್ನುತ್ತವೆ, ಮುಳ್ಳುಹಂದಿಗಳು ಕೆಲ್ಪ್ ಕಾಡುಗಳನ್ನು ಮೇಯುತ್ತವೆ. ನೀರುನಾಯಿಗಳು ಕಣ್ಮರೆಯಾದರೆ ಮುಳ್ಳುಹಂದಿಗಳು ಮತ್ತು ಕೆಲ್ಪ್‌ಗೆ ಏನಾಗುತ್ತದೆ?",
  "gb.yq.wolf":"ಯೆಲ್ಲೋಸ್ಟೋನ್‌ನಲ್ಲಿ ತೋಳಗಳು ಎಲ್ಕ್‌ಗಳನ್ನು ಬೇಟೆಯಾಡುತ್ತವೆ, ಎಲ್ಕ್‌ಗಳು ನದಿ ದಡದ ಎಳೆಯ ವಿಲೋ ಮರಗಳನ್ನು ಮೇಯುತ್ತವೆ. ತೋಳಗಳನ್ನು ಮರಳಿ ತಂದಾಗ ಏನಾಯಿತು?",
  "gb.yq.star":"ಕಲ್ಲಿನ ತೀರದಲ್ಲಿ ಒಂದು ನಕ್ಷತ್ರ ಮೀನು ಕಪ್ಪೆಚಿಪ್ಪುಗಳನ್ನು ತಿನ್ನುತ್ತದೆ. ನಕ್ಷತ್ರ ಮೀನುಗಳನ್ನು ತೆಗೆದರೆ ಕಪ್ಪೆಚಿಪ್ಪುಗಳು ಕಲ್ಲುಗಳನ್ನು ಮುಚ್ಚುತ್ತವೆ. ಅಲ್ಲಿನ ಪ್ರಭೇದಗಳ ಸಂಖ್ಯೆಗೆ ಏನಾಗುತ್ತದೆ?",
  "gb.ys1":"ಆಹಾರ ಸರಪಳಿಯನ್ನು ಒಂದೊಂದೇ ಹೆಜ್ಜೆ ಅನುಸರಿಸಿ",
  "gb.ys.otter":"ಕಡಿಮೆ ನೀರುನಾಯಿ → ಹೆಚ್ಚು ಮುಳ್ಳುಹಂದಿ → ಕೆಲ್ಪ್ ನಾಶ",
  "gb.ys.wolf":"ಹೆಚ್ಚು ತೋಳ → ಕಡಿಮೆ ಎಲ್ಕ್ ಮೇಯುವಿಕೆ → ವಿಲೋಗಳು ಮತ್ತು ಅವನ್ನು ಅವಲಂಬಿಸಿದ ಜೀವಿಗಳು ಚೇತರಿಸಿಕೊಳ್ಳುತ್ತವೆ",
  "gb.ys.star":"ನಕ್ಷತ್ರ ಮೀನಿಲ್ಲ → ಕಪ್ಪೆಚಿಪ್ಪುಗಳು ಇತರ ಪ್ರಭೇದಗಳನ್ನು ಹೊರದಬ್ಬುತ್ತವೆ → ಕಡಿಮೆ ಪ್ರಭೇದಗಳು",
  "gb.ya":"ಇದು ಕೀಸ್ಟೋನ್ ಪ್ರಭೇದ: ಅದರ ಪರಿಣಾಮ ಅದರ ಸಂಖ್ಯೆಗಿಂತ ಬಹಳ ದೊಡ್ಡದು",
  "name":"ಸಹಜೀವನ: ಪರಸ್ಪರೋಪಕಾರ, ಸಹಭೋಜನ, ಪರಾವಲಂಬನೆ",
  "fsub":"X₀ = ಪಾಲುದಾರ ಒಂಟಿಯಾಗಿ, X₁ = ಜೊತೆಯಾಗಿ; + ಎಂದರೆ ಉತ್ತಮ, − ಕೆಟ್ಟದು, 0 ಸುಮಾರು ಅದೇ (5 % ಒಳಗೆ)",
  "idea":"ಎರಡು ಬೇರೆ ಪ್ರಭೇದಗಳು ಹತ್ತಿರದಲ್ಲಿ ಜೊತೆಯಾಗಿ ಬದುಕುವುದು ಸಹಜೀವನ. ಪ್ರತಿಯೊಂದು ಒಂಟಿಯಾಗಿ ಮತ್ತು ಜೊತೆಯಾಗಿ ಹೇಗಿದೆ ಎಂದು ಹೋಲಿಸಿ: ಎರಡೂ ಲಾಭ ಪಡೆದರೆ ಪರಸ್ಪರೋಪಕಾರ (+/+), ಒಂದು ಲಾಭ ಪಡೆದು ಇನ್ನೊಂದರ ಮೇಲೆ ಪರಿಣಾಮವಿಲ್ಲದಿದ್ದರೆ ಸಹಭೋಜನ (+/0), ಒಂದು ಇನ್ನೊಂದರ ನಷ್ಟದಲ್ಲಿ ಲಾಭ ಪಡೆದರೆ ಪರಾವಲಂಬನೆ (+/−).",
  "p.a0":"ಪಾಲುದಾರ A ಒಂಟಿಯಾಗಿ","p.a1":"ಪಾಲುದಾರ A ಜೊತೆಯಾಗಿ","p.b0":"ಪಾಲುದಾರ B ಒಂಟಿಯಾಗಿ","p.b1":"ಪಾಲುದಾರ B ಜೊತೆಯಾಗಿ",
  "ex.bees":"🐝 ತೋಟದಲ್ಲಿ ಜೇನುನೊಣಗಳು ಮತ್ತು ಹೂವುಗಳು","ex.lichen":"🪨 ಬಂಡೆಯ ಮೇಲೆ ಕಲ್ಲುಹೂವು","ex.worm":"🪱 ಕರುಳಿನಲ್ಲಿ ಲಾಡಿಹುಳು (ಸಾಮಾನ್ಯ)","ex.clown":"🐠 ಕೋಡಂಗಿ ಮೀನು ಮತ್ತು ಸಮುದ್ರ ಎನಿಮೋನ್",
  "bees.A":"ಹೂವು (ಬೀಜಗಳು)","bees.B":"ಜೇನುನೊಣಗಳು (kg ಜೇನು)","lichen.A":"ಶಿಲೀಂಧ್ರ (ಬದುಕುಳಿಯುವಿಕೆ)","lichen.B":"ಪಾಚಿ (ಬದುಕುಳಿಯುವಿಕೆ)","worm.A":"ಲಾಡಿಹುಳು (ಬದುಕುಳಿಯುವಿಕೆ)","worm.B":"ಆತಿಥೇಯ (ಆರೋಗ್ಯ)","clown.A":"ಕೋಡಂಗಿ ಮೀನು (ಉಳಿದ ಮರಿಗಳು)","clown.B":"ಎನಿಮೋನ್ (ಬೆಳವಣಿಗೆ)",
  "v.alone":"{x} ಒಂಟಿಯಾಗಿ","v.with":"{x} ಜೊತೆಯಾಗಿ","v.ch":"{x} ಬದಲಾವಣೆ","v.kind":"ಸಂಬಂಧ",
  "k.mut":"ಪರಸ್ಪರೋಪಕಾರ","k.com":"ಸಹಭೋಜನ","k.par":"ಪರಾವಲಂಬನೆ","k.cmp":"ಸ್ಪರ್ಧೆ","k.neu":"ತಟಸ್ಥ","k.amn":"ಏಕಮುಖ ಹಾನಿ",
  "t1":"{A}: ಒಂಟಿಯಾಗಿ {a0} → ಜೊತೆಯಾಗಿ {a1} ({dA}). {B}: {b0} → {b1} ({dB}). ಚಿಹ್ನೆಗಳು {s}: {k}.",
  "w.mut":"ಎರಡೂ ಪಾಲುದಾರರಿಗೆ ಲಾಭ: ಒಂಟಿಯಾಗಿ ಸುಲಭವಾಗಿ ಸಿಗದ ಆಹಾರ, ಆಶ್ರಯ ಅಥವಾ ಸಂತಾನೋತ್ಪತ್ತಿಗೆ ನೆರವನ್ನು ಪರಸ್ಪರ ನೀಡುತ್ತವೆ.",
  "w.com":"ಒಬ್ಬ ಪಾಲುದಾರನಿಗೆ ಲಾಭ, ಇನ್ನೊಬ್ಬನ ಮೇಲೆ ಬಹುತೇಕ ಪರಿಣಾಮವಿಲ್ಲ: ನೆರವೂ ಇಲ್ಲ, ಹಾನಿಯೂ ಇಲ್ಲ.",
  "w.par":"ಒಬ್ಬ ಪಾಲುದಾರ ಇನ್ನೊಬ್ಬನ ನಷ್ಟದಲ್ಲಿ ಲಾಭ ಪಡೆಯುತ್ತಾನೆ: ಪರಾವಲಂಬಿ ಆಹಾರ ಅಥವಾ ಆಶ್ರಯ ಪಡೆಯುತ್ತದೆ, ಆತಿಥೇಯ ದುರ್ಬಲವಾಗುತ್ತದೆ, ಆದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಬೇಗ ಸಾಯುವುದಿಲ್ಲ.",
  "w.cmp":"ಜೊತೆಯಾಗಿದ್ದರೆ ಎರಡಕ್ಕೂ ನಷ್ಟ: ಒಂದೇ ಆಹಾರ, ಬೆಳಕು ಅಥವಾ ಜಾಗಕ್ಕಾಗಿ ಸ್ಪರ್ಧಿಸುತ್ತವೆ.",
  "w.neu":"ಯಾವುದರಲ್ಲೂ ದೊಡ್ಡ ಬದಲಾವಣೆ ಇಲ್ಲ: ಎರಡು ಪ್ರಭೇದಗಳು ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ ಬದುಕುತ್ತವೆ, ಪರಸ್ಪರ ನಿಜವಾದ ಪರಿಣಾಮವಿಲ್ಲ.",
  "w.amn":"ಒಂದಕ್ಕೆ ಹಾನಿ, ಇನ್ನೊಂದರ ಮೇಲೆ ಪರಿಣಾಮವಿಲ್ಲ, ದೊಡ್ಡ ಮರದ ನೆರಳಿನಲ್ಲಿ ಸಣ್ಣ ಗಿಡಗಳಂತೆ.",
  "t3.bees":"ಜೇನುನೊಣಗಳಿಗೆ ಮಕರಂದ ಮತ್ತು ಪರಾಗ ಆಹಾರವಾಗಿ ಸಿಗುತ್ತದೆ; ಹೂವುಗಳ ಪರಾಗ ಬೇರೆ ಹೂವುಗಳಿಗೆ ತಲುಪಿ ಬೀಜಗಳಾಗುತ್ತವೆ. ಅನೇಕ ಹಣ್ಣು ಮತ್ತು ತರಕಾರಿ ಬೆಳೆಗಳು ಇಂತಹ ಪರಾಗಸ್ಪರ್ಶಕಗಳನ್ನು ಅವಲಂಬಿಸಿವೆ.",
  "t3.lichen":"ಕಲ್ಲುಹೂವು ಎಂದರೆ ಒಂದು ಶಿಲೀಂಧ್ರ ಮತ್ತು ಒಂದು ಪಾಚಿ (ಅಥವಾ ನೀಲಿ ಹಸಿರು ಬ್ಯಾಕ್ಟೀರಿಯಂ) ಒಂದಾಗಿ ಬದುಕುವುದು. ಪಾಚಿ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯಿಂದ ಆಹಾರ ತಯಾರಿಸುತ್ತದೆ; ಶಿಲೀಂಧ್ರ ನೀರನ್ನು ಹಿಡಿದು ಬಂಡೆಗೆ ಅಂಟಿಕೊಳ್ಳುತ್ತದೆ. ಒಂಟಿಯಾಗಿ ಯಾವುದೂ ಬೆಳೆಯಲಾಗದಲ್ಲಿ ಜೊತೆಯಾಗಿ ಬೆಳೆಯುತ್ತವೆ.",
  "t3.worm":"ಲಾಡಿಹುಳು ಪ್ರಾಣಿ ಅಥವಾ ಮನುಷ್ಯನ ಕರುಳಿನಲ್ಲಿ ಬದುಕಿ ಜೀರ್ಣವಾದ ಆಹಾರವನ್ನು ಹೀರುತ್ತದೆ. ಸರಿಯಾಗಿ ಬೇಯದ ಮಾಂಸ, ಕೊಳಕು ನೀರು ಅಥವಾ ಕೈಗಳ ಮೂಲಕ ಹರಡುತ್ತದೆ. ಮಾಂಸವನ್ನು ಚೆನ್ನಾಗಿ ಬೇಯಿಸುವುದು, ಶುದ್ಧ ನೀರು, ಕೈ ತೊಳೆಯುವುದು ಇದನ್ನು ತಡೆಯುತ್ತವೆ; ವೈದ್ಯರು ಚಿಕಿತ್ಸೆ ನೀಡಬಲ್ಲರು.",
  "t3.clown":"ಕೋಡಂಗಿ ಮೀನನ್ನು ಲೋಳೆಯ ಪದರ ರಕ್ಷಿಸುತ್ತದೆ; ಕುಟುಕುವ ಸ್ಪರ್ಶಾಂಗಗಳ ನಡುವೆ ಅಡಗುತ್ತದೆ; ಎನಿಮೋನ್ ತಿನ್ನುವ ಮೀನುಗಳನ್ನು ಓಡಿಸುತ್ತದೆ, ಅದರ ತ್ಯಾಜ್ಯ ಎನಿಮೋನ್‌ಗೆ ಪೋಷಣೆ ನೀಡುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಮೇಯುವ ಹಸುಗಳಿಂದ ಹಾರುವ ಕೀಟಗಳನ್ನು ಬೆಳ್ಳಕ್ಕಿಗಳು ಹಿಡಿಯುತ್ತವೆ, ಹಸುಗಳ ಮೇಲೆ ಪರಿಣಾಮವಿಲ್ಲ. ಇದು ಕೋಷ್ಟಕದ ಯಾವ ಚೌಕ? ಜಾರುಕಗಳಿಂದ ತೋರಿಸಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {A} ಒಂಟಿಯಾಗಿ {a0}, ಜೊತೆಯಾಗಿ {a1}; {B} ಒಂಟಿಯಾಗಿ {b0}, ಜೊತೆಯಾಗಿ {b1}. ಪ್ರತಿ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿದು ಸಂಬಂಧದ ಹೆಸರು ಹೇಳಿ.",
  "s1c":"ಚಿಹ್ನೆಗಳು {s} → {k}",
  "a1":"ΔA = {dA}, ΔB = {dB}: {k}",
  "q2":"ಜೇನುನೊಣಗಳನ್ನು ತಡೆದಾಗ ಒಂದು ಗಿಡ ಪ್ರತಿ ಹೂವಿಗೆ {a} ಬೀಜ, ಜೇನುನೊಣಗಳು ಬಂದಾಗ {b} ಬೀಜ ನೀಡುತ್ತದೆ. ಗಿಡಕ್ಕೆ ಶೇಕಡಾ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2b":"ಧನ ಬದಲಾವಣೆ: ಗಿಡಕ್ಕೆ ಲಾಭ (+)",
  "a2":"+{d} %: ಗಿಡಕ್ಕೆ ಲಾಭ",
  "q3":"ಬೆಳ್ಳಕ್ಕಿಗಳು ಒಂಟಿಯಾಗಿ ಗಂಟೆಗೆ {a} ಕೀಟಗಳು, ಮೇಯುವ ಹಸುಗಳ ಬಳಿ ಗಂಟೆಗೆ {b} ಕೀಟಗಳನ್ನು ಹಿಡಿಯುತ್ತವೆ. ಬೆಳ್ಳಕ್ಕಿಗಳು ಇದ್ದರೂ ಇಲ್ಲದಿದ್ದರೂ ಹಸುಗಳು ತಿಂಗಳಿಗೆ {g} kg ಬೆಳೆಯುತ್ತವೆ. ಎರಡೂ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿದು ಸಂಬಂಧ ಹೇಳಿ.",
  "s3c":"ಬೆಳ್ಳಕ್ಕಿ +, ಹಸು 0 → ಸಹಭೋಜನ",
  "a3":"ಬೆಳ್ಳಕ್ಕಿ +{d} %, ಹಸು 0 %: ಸಹಭೋಜನ",
  "q4":"ಒಂದು ಸಾಕುಪ್ರಾಣಿ ಹುಳು ಇಲ್ಲದಾಗ ತಿಂಗಳಿಗೆ {a} kg, ಹುಳುವಿನ ಸೋಂಕಿನೊಂದಿಗೆ {b} kg ಬೆಳೆಯುತ್ತದೆ. ಪ್ರಾಣಿಗೆ ಶೇಕಡಾ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4b":"ಋಣ ಬದಲಾವಣೆ: ಆತಿಥೇಯಕ್ಕೆ ಹಾನಿ (−); ಹುಳುವಿಗೆ ಲಾಭ (+) → ಪರಾವಲಂಬನೆ",
  "a4":"−{d} %: ಪರಾವಲಂಬನೆ",
  "c.ex.bees":"ಜೇನುನೊಣ ಪರಾಗ ಹೊರುತ್ತದೆ; ಹೂವು ಮಕರಂದ ನೀಡುತ್ತದೆ","c.ex.lichen":"ಶಿಲೀಂಧ್ರ + ಪಾಚಿ = ಕಲ್ಲುಹೂವು","c.ex.worm":"ಹುಳು ಆತಿಥೇಯದ ಆಹಾರ ಹೀರುತ್ತದೆ","c.ex.clown":"ಮೀನು, ಎನಿಮೋನ್ ಪರಸ್ಪರ ರಕ್ಷಣೆ",
  "c.zoom":"ದೊಡ್ಡದಾಗಿ: ತಂತುಗಳು, ಹಸಿರು ಕೋಶಗಳು","c.gut":"ಆತಿಥೇಯದ ಕರುಳು","c.food":"ಜೀರ್ಣವಾದ ಆಹಾರ","c.health":"ಆತಿಥೇಯದ ಆರೋಗ್ಯ",
  "c.colB":"{x} ಮೇಲೆ ಪರಿಣಾಮ","c.rowA":"{x} ಮೇಲೆ ಪರಿಣಾಮ","c.alone":"ಒಂಟಿಯಾಗಿ","c.with":"ಜೊತೆಯಾಗಿ","c.kind":"→ {k}"
 }
},
kw:{
  en:{law:["symbiosis","symbiotic","mutualism","commensalism","parasitism","parasite","host and parasite","amensalism"],
    ex:{bees:["bees and flowers","bee and flower","honey bee and flower","bees visit"],lichen:["lichen","fungus and alga","fungus and algae"],worm:["tapeworm","tape worm","worm infection","gut worm"],clown:["clownfish","clown fish","anemone"]},
    param:{a0:["partner"]},
    sy:["symbiosis","symbiotic","mutualism","commensalism","parasitism","amensalism","lichen","tapeworm","clownfish","clown fish","sea anemone"]},
  es:{law:["simbiosis","simbiótic","mutualismo","comensalismo","parasitismo","parásito","hospedador"],
    ex:{bees:["abejas y flores","abeja y flor"],lichen:["liquen","hongo y alga"],worm:["tenia","solitaria","lombriz intestinal"],clown:["pez payaso","anémona"]},
    param:{a0:["socio"]},
    sy:["simbiosis","mutualismo","comensalismo","parasitismo","liquen","tenia","pez payaso","anémona"]},
  hi:{law:["सहजीविता","सहजीवन","सहोपकारिता","सहभोजिता","परजीविता","परजीवी","परपोषी"],
    ex:{bees:["मधुमक्खी और फूल","मधुमक्खियाँ और फूल","मधुमक्खियों और फूलों"],lichen:["लाइकेन","कवक और शैवाल"],worm:["फीताकृमि","फीता कृमि","आँत के कृमि"],clown:["क्लाउन मछली","एनीमोन"]},
    param:{a0:["साथी"]},
    sy:["सहजीविता","सहोपकारिता","सहभोजिता","परजीविता","लाइकेन","फीताकृमि","क्लाउन मछली","एनीमोन"]},
  te:{law:["సహజీవనం","పరస్పరోపకార","సహభోజన","పరాన్నజీవ","అతిథేయి"],
    ex:{bees:["తేనెటీగలు, పువ్వు","తేనెటీగలు మరియు పువ్వు","తేనెటీగ, పువ్వు"],lichen:["లైకెన్","శిలీంధ్రం, శైవలం"],worm:["ఫీతపురుగు","ఫీత పురుగు","నులిపురుగు"],clown:["క్లౌన్ చేప","ఎనిమోన్"]},
    param:{a0:["భాగస్వామి"]},
    sy:["సహజీవనం","పరస్పరోపకార","సహభోజన","పరాన్నజీవ","లైకెన్","ఫీతపురుగు","క్లౌన్ చేప","ఎనిమోన్"]},
  ta:{law:["கூட்டுயிர்","இருவழி நன்மை","உடனுண்ணல்","ஒட்டுண்ணி","ஓம்புயிரி"],
    ex:{bees:["தேனீக்களும் பூக்களும்","தேனீ மற்றும் பூ","தேனீயும் பூவும்"],lichen:["லைக்கன்","பூஞ்சையும் பாசியும்"],worm:["நாடாப்புழு","நாடா புழு","குடல் புழு"],clown:["கோமாளி மீன","கடல் சாமந்தி"]},
    param:{a0:["கூட்டாளி"]},
    sy:["கூட்டுயிர்","இருவழி நன்மை","உடனுண்ணல்","ஒட்டுண்ணி","லைக்கன்","நாடாப்புழு","கோமாளி மீன","கடல் சாமந்தி"]},
  kn:{law:["ಸಹಜೀವನ","ಪರಸ್ಪರೋಪಕಾರ","ಸಹಭೋಜನ","ಪರಾವಲಂಬ","ಆತಿಥೇಯ"],
    ex:{bees:["ಜೇನುನೊಣ ಮತ್ತು ಹೂವು","ಜೇನುನೊಣಗಳು ಮತ್ತು ಹೂವು"],lichen:["ಕಲ್ಲುಹೂವು","ಶಿಲೀಂಧ್ರ ಮತ್ತು ಪಾಚಿ"],worm:["ಲಾಡಿಹುಳು","ಲಾಡಿ ಹುಳು","ಕರುಳಿನ ಹುಳು"],clown:["ಕೋಡಂಗಿ ಮೀನು","ಎನಿಮೋನ್"]},
    param:{a0:["ಪಾಲುದಾರ"]},
    sy:["ಸಹಜೀವನ","ಪರಸ್ಪರೋಪಕಾರ","ಸಹಭೋಜನ","ಪರಾವಲಂಬ","ಕಲ್ಲುಹೂವು","ಲಾಡಿಹುಳು","ಕೋಡಂಗಿ ಮೀನು","ಎನಿಮೋನ್"]}
}
});
})(window.TB);
