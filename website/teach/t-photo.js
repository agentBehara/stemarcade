// Photosynthesis & Limiting Factors — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='photo', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// Blackman's law of limiting factors: each factor allows a rate (% of the maximum); the plant runs at the smallest one.
const fL=L=>clamp(L*2,0,100);                                   // light saturates at 50 % of full sunlight
const fC=C=>clamp((C-0.01)/0.07*100,0,100);                      // CO₂ saturates at 0.08 % (800 ppm)
const fT=T=>T<=25?clamp(T*4,0,100):T<=32?100:clamp((45-T)/13*100,0,100); // best 25–32 °C, enzymes stop near 45 °C
// Latin chemical names (NADPH, ADP) keep a word joiner between letters in hi/te/ta/kn so they read as symbols
const LJ=s=>/^(hi|te|ta|kn)$/.test(document.documentElement.lang)?String(s).replace(/([A-Z])(?=[A-Z])/g,'$1\u2060'):String(s);
// light reactions (thylakoid membrane: non-cyclic Z-scheme or cyclic around PS I) and leaf-pigment chromatography
function drawLR(c,W,H,p,r,t,id){ const {THEME,label,readout,rr,arrow,CF}=TB, fin=t>=999, tt=fin?0:t, lt=p.L/100, sp=0.15+r.rate/120;
  if(id==='pigment'){ // paper chromatogram of a spinach-leaf extract + absorption spectrum
    c.fillStyle='#fffdf5'; rr(c,60,80,150,400,6); c.fill(); c.strokeStyle='#bcaaa4'; c.lineWidth=2; rr(c,60,80,150,400,6); c.stroke();
    c.fillStyle='rgba(144,202,249,0.35)'; c.fillRect(40,440,190,60); c.strokeStyle=THEME.muted; c.strokeRect(40,400,190,100);
    const run=fin?1:Math.min(1,(tt%9)/6), front=440-run*330; c.strokeStyle='rgba(100,160,220,0.7)'; c.setLineDash([5,4]); c.beginPath(); c.moveTo(60,front); c.lineTo(210,front); c.stroke(); c.setLineDash([]);
    const B=[['carot','#ff9800',0.95],['xanth','#fdd835',0.71],['chla','#2e7d32',0.53],['chlb','#9ccc65',0.42]];
    B.forEach(([k,col,rf],i)=>{ const y=440-run*330*rf; c.fillStyle=col; rr(c,80,y-8,110,16,8); c.fill(); label(c,tx('c.'+k),300,440-330*rf,col==='#fdd835'?'#c0a000':col,13); });
    c.fillStyle='#33691e'; c.beginPath(); c.arc(135,440,6,0,7); c.fill(); label(c,tx('c.front'),300,front-18,THEME.muted,12); label(c,tx('c.origin'),300,452,THEME.muted,12);
    // absorption / action spectrum
    const gx=470, g0=440, gw=440, gh=260; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,g0-gh); c.lineTo(gx,g0); c.lineTo(gx+gw,g0); c.stroke();
    const grd=c.createLinearGradient(gx,0,gx+gw,0); ['#7b1fa2','#1e88e5','#43a047','#fdd835','#fb8c00','#e53935'].forEach((cl,i)=>grd.addColorStop(i/5,cl)); c.fillStyle=grd; c.fillRect(gx,g0+4,gw,10);
    const nm=x=>400+300*x, ab=(l,a,b,w)=>Math.exp(-Math.pow((l-a)/w,2))+0.8*Math.exp(-Math.pow((l-b)/w,2));
    const curve=(f,col,wd)=>{ c.strokeStyle=col; c.lineWidth=wd; c.beginPath(); const k=fin?1:Math.min(1,(tt%9)/5); for(let i=0;i<=100*k;i++){ const l=nm(i/100), y=g0-gh*0.9*f(l); i?c.lineTo(gx+gw*i/100,y):c.moveTo(gx,y); } c.stroke(); };
    curve(l=>ab(l,430,662,22),'#2e7d32',3); curve(l=>ab(l,455,642,22)*0.9,'#9ccc65',3); curve(l=>Math.exp(-Math.pow((l-470)/35,2))*0.7,'#ff9800',3);
    curve(l=>Math.min(1,0.15+0.85*Math.max(ab(l,435,670,30),0.8*Math.exp(-Math.pow((l-480)/40,2)))),THEME.gold,2);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; ['400','500','600','700 nm'].forEach((v,i)=>c.fillText(v,gx+gw*i/3,g0+30));
    label(c,tx('c.abs'),gx+gw/2,g0-gh-20,THEME.ink,14); label(c,tx('c.action'),gx+gw-70,g0-gh*0.95,THEME.gold,12);
    readout(c,[tx('c.rf')],470,60); return; }
  // thylakoid membrane: stroma above, lumen below
  const cyc=id==='cyclic', my=280, mh=50;
  c.fillStyle='rgba(129,199,132,0.18)'; c.fillRect(20,60,920,my-60); c.fillStyle='rgba(255,224,178,0.25)'; c.fillRect(20,my+mh,920,470-my-mh);
  c.fillStyle='#a5d6a7'; c.fillRect(20,my,920,mh); c.strokeStyle='#66bb6a'; c.lineWidth=2; c.strokeRect(20,my,920,mh);
  label(c,tx('c.stroma'),90,80,THEME.ink,13); label(c,tx('c.lumen'),90,460,THEME.ink,13);
  const X={ps2:170,pq:270,cyt:380,pc:470,ps1:580,fd:680,red:770,atp:880};
  const box=(x,w,col,t1)=>{ c.fillStyle=col; rr(c,x-w/2,my-22,w,mh+44,12); c.fill(); label(c,t1,x,my+mh/2,'#1b1b1b',13); };
  if(!cyc){ box(X.ps2,80,'#4caf50','PS II'); box(X.red,64,'#ce93d8',tx('c.red')); }
  box(X.cyt,70,'#ffb74d',tx('c.cyt')); box(X.ps1,80,'#26a69a','PS I'); box(X.atp,60,'#90a4ae',tx('c.atps'));
  // photons
  const ph=(x)=>{ c.globalAlpha=0.2+0.8*lt; c.strokeStyle='#ffd54f'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=20;i++){ const yy=70+i*8; c.lineTo(x-60+i*3+Math.sin(i*1.4+tt*6)*5,yy); } c.stroke(); c.globalAlpha=1; };
  if(!cyc) ph(X.ps2); ph(X.ps1); label(c,cyc?'P700':'P680 · P700',cyc?X.ps1:375,60,'#f9a825',12);
  // electron path
  const path=cyc?[[X.ps1,my-30],[X.fd,my-60],[X.cyt,my-40],[X.pc,my+mh+30],[X.ps1,my+mh+20],[X.ps1,my-30]]:[[X.ps2,my+mh+30],[X.ps2,my-30],[X.pq,my+mh/2],[X.cyt,my-30],[X.pc,my+mh+30],[X.ps1,my+mh+20],[X.ps1,my-30],[X.fd,my-60],[X.red,my-40]];
  c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([4,5]); c.beginPath(); path.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.stroke(); c.setLineDash([]);
  const segs=[]; let tot=0; for(let i=1;i<path.length;i++){ const d=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]); segs.push(d); tot+=d; }
  const ne=Math.max(1,Math.round(r.rate/15)); c.fillStyle='#1e88e5';
  for(let e=0;e<ne;e++){ let u=((fin?0.5:tt*sp)+e/ne)%1*tot, i=0; while(i<segs.length-1&&u>segs[i]){ u-=segs[i]; i++; } const f=segs[i]?u/segs[i]:0, a=path[i], b=path[i+1];
    const x=a[0]+(b[0]-a[0])*f, y=a[1]+(b[1]-a[1])*f; c.beginPath(); c.arc(x,y,6,0,7); c.fill(); c.fillStyle='#fff'; c.font='800 9px '+CF; c.textAlign='center'; c.fillText('e',x,y+3); c.fillStyle='#1e88e5'; }
  // protons pile up in the lumen and flow out through ATP synthase
  const nh=Math.round(4+r.rate/8); c.fillStyle='#ef5350'; c.font='800 11px '+CF; c.textAlign='center';
  for(let i=0;i<nh;i++){ const x=230+(i*67)%600, y=my+mh+40+(i*29)%90+(fin?0:Math.sin(tt*2+i)*4); c.fillText('H⁺',x,y); }
  for(let i=0;i<3;i++){ const f=((fin?0.4:tt*sp)+i/3)%1, y=my+mh+40-f*(mh+90); c.fillText('H⁺',X.atp+(fin?0:Math.sin(f*8)*4),y); }
  if(!cyc){ label(c,'2H₂O → 4H⁺ + O₂',X.ps2,430,THEME.good,13); label(c,LJ('NADP⁺ + H⁺ → NADPH'),X.red-40,my-90,'#8e24aa',13); }
  label(c,LJ('ADP')+' + Pi → ATP',X.atp-40,110,THEME.ink,13);
  readout(c,[tx(cyc?'c.cycl':'c.noncyc'),tx('c.lrate',{r:fmt(r.rate,0)})],20,480);
}
const leaf=(c,x,y,s,a,col)=>{ c.save(); c.translate(x,y); c.rotate(a); c.fillStyle=col; c.beginPath(); c.ellipse(s,0,s,s*0.42,0,0,7); c.fill(); c.restore(); };
TB.topic({
id:ID, subj:'bio', ord:2, short:'6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
hint:[],
formula:'6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
params:{ L:{l:'p.L',u:'%',min:0,max:100,step:5}, C:{l:'p.C',u:'%',min:0.01,max:0.15,step:0.005}, T:{l:'p.T',u:'°C',min:0,max:45,step:1} },
examples:[
  {id:'tomato',set:{L:80,C:0.04,T:26}},
  {id:'pond',set:{L:20,C:0.12,T:22}},
  {id:'rice',set:{L:15,C:0.04,T:30}},
  {id:'house',set:{L:40,C:0.06,T:8}},
  {id:'thylakoid',set:{L:80,C:0.04,T:25}},
  {id:'cyclic',set:{L:60,C:0.04,T:25}},
  {id:'pigment',set:{L:50,C:0.04,T:25}}
],
calc(p){ const a=fL(p.L), b=fC(p.C), c=fT(p.T), rate=Math.min(a,b,c), k=['L','C','T'][[a,b,c].indexOf(rate)];
  return {a,b,c,rate,k,plat:Math.min(b,c),bub:rate*0.4}; },
vals(p,r){ return [[tx('p.L'),fmt(p.L)+' %'],[tx('p.C'),fmt(p.C)+' %'],[tx('p.T'),fmt(p.T)+' °C'],[tx('v.rate'),fmt(r.rate,0)+' %'],[tx('v.lim'),r.rate>=99.5?'—':tx('f.'+r.k)],[tx('v.bub'),fmt(r.bub,0)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], pc=v=>fmt(v,0)+' %', set=S('set',{L:fmt(p.L),C:fmt(p.C),T:fmt(p.T)}), lim=tx('c.lim');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const idea=S('idea');
  if(ex.id==='pigment'){ out.push(S('pig1'));
    out.push(idea+' '+S('pig2'));
    out.push(S('pig3'));
    out.push(S('pig4'));
    out.push(S('pigTry')); return out; }
  if(ex.id==='thylakoid'||ex.id==='cyclic'){ out.push(S('zoom',{L:fmt(p.L)}));
    out.push(idea);
    out.push(ex.id==='cyclic'?S('cyc'):S('noncyc'));
    out.push(S(ex.id==='cyclic'?'storeC':'storeN',{r:pc(r.rate)}));
    out.push(S('tryZ')); return out; }
  out.push(S('s.'+(['tomato','pond','rice','house'].includes(ex.id)?ex.id:'other'),{set}));
  out.push(idea+' '+S('weak'));
  out.push(S('allow',{a:pc(r.a),b:pc(r.b),c:pc(r.c)}));
  const F=tx('f.'+r.k);
  out.push(r.rate>=99.5?S('full'):S('lim',{r:pc(r.rate),F:F[0].toUpperCase()+F.slice(1)})+(ex.id==='pond'?' '+S('bub',{b:fmt(r.bub,0)}):''));
  out.push(r.rate>=99.5?S('tryFull',{lim}):S(r.k==='T'&&p.T>32?'tryLower':'tryRaise',{f:F,lim}));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{a:fmt(r.a,0),b:fmt(r.b,0),c:fmt(r.c,0),r:fmt(r.rate,0)}),r.rate>=99.5?tx('t2max'):tx('t2',{f:tx('f.'+r.k)}),tx('t3.'+ex.id),tx('t4'),tx('t5'),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H,THEME.sky2,THEME.sky);
  if(ex.id==='thylakoid'||ex.id==='cyclic'||ex.id==='pigment'){ drawLR(c,W,H,p,r,t,ex.id); return; }
  const id=ex.id, k=clamp(t/1.2,0,1), gy=480, lt=p.L/100;
  // ---- left: the setting
  const sun=(x,y)=>{ c.save(); c.globalAlpha=0.25+0.75*lt; c.fillStyle='#ffd54f'; c.beginPath(); c.arc(x,y,26,0,7); c.fill(); c.strokeStyle='#ffd54f'; c.lineWidth=3;
    const n=Math.round(4+8*lt); for(let i=0;i<n;i++){ const a=i/n*6.283+t*0.3, l1=34, l2=40+22*lt; c.beginPath(); c.moveTo(x+Math.cos(a)*l1,y+Math.sin(a)*l1); c.lineTo(x+Math.cos(a)*l2,y+Math.sin(a)*l2); c.stroke(); } c.restore(); };
  const plant=(x,y,h,s)=>{ c.strokeStyle='#2e7d32'; c.lineWidth=4*s; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h); c.stroke(); const g=r.rate>5?'#43a047':'#7a9a50';
    for(let i=1;i<=4;i++){ const yy=y-h*i/4.4, sw=Math.sin(t*1.5+i)*0.08; leaf(c,x,yy,16*s,(i%2?-0.5:-2.6)+sw,g); } };
  const srcs=[];   // leaves where O₂ leaves and CO₂ goes in
  if(id==='tomato'){ c.fillStyle='#6d4c2f'; c.fillRect(0,gy,450,H-gy); sun(80,140);
    c.fillStyle='rgba(170,225,255,0.16)'; c.strokeStyle='#9fd3ff'; c.lineWidth=3; c.beginPath(); c.moveTo(150,gy); c.lineTo(150,250); c.lineTo(290,175); c.lineTo(430,250); c.lineTo(430,gy); c.closePath(); c.fill(); c.stroke();
    for(let x=220;x<430;x+=70){ c.beginPath(); c.moveTo(x,gy); c.lineTo(x,x<290?250-(x-150)*75/140:250-(430-x)*75/140); c.stroke(); }
    [200,290,380].forEach((x,i)=>{ plant(x,gy,150,1); c.fillStyle='#e53935'; [[-14,-60],[12,-95],[-10,-125]].forEach(([dx,dy],j)=>{ c.beginPath(); c.arc(x+dx,gy+dy,7+((i+j)%2)*2,0,7); c.fill(); }); srcs.push([x,gy-150]); }); }
  else if(id==='pond'){ c.fillStyle='#8d6e63'; c.fillRect(0,gy,450,H-gy);
    const bx=250, lx=bx-clamp(26/Math.sqrt(Math.max(lt,0.01)),40,215);   // lamp: intensity ∝ 1/d²
    c.fillStyle='rgba(100,180,255,0.30)'; c.fillRect(bx,280,170,gy-280); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(bx,250); c.lineTo(bx,gy); c.lineTo(bx+170,gy); c.lineTo(bx+170,250); c.stroke();
    c.strokeStyle='#2e7d32'; c.lineWidth=3; for(let i=0;i<5;i++){ const x=bx+55+i*14; c.beginPath(); c.moveTo(x,gy); c.bezierCurveTo(x-20,gy-60,x+20,gy-110,x+Math.sin(t+i)*6,gy-150); c.stroke(); leaf(c,x,gy-70-i*12,9,-0.6+i*0.3,'#43a047'); }
    srcs.push([bx+70,gy-140],[bx+100,gy-120]);
    c.fillStyle='#555'; c.fillRect(lx-8,gy-150,8,150); c.fillStyle='#ffca28'; c.globalAlpha=0.3+0.7*lt; c.beginPath(); c.arc(lx+14,gy-170,16,0,7); c.fill(); c.globalAlpha=1;
    c.fillStyle='#455a64'; c.beginPath(); c.moveTo(lx-14,gy-196); c.lineTo(lx+22,gy-196); c.lineTo(lx+34,gy-160); c.lineTo(lx-6,gy-160); c.closePath(); c.fill();
    if(lt>0){ c.strokeStyle='rgba(255,213,79,'+(0.25+0.5*lt)+')'; c.lineWidth=2; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(lx+30,gy-172+i*10); c.lineTo(bx-4,gy-200+i*25); c.stroke(); } } }
  else if(id==='rice'){ c.fillStyle='#5d8f3a'; c.fillRect(0,gy-30,450,H-gy+30); c.fillStyle='rgba(90,160,220,0.55)'; c.fillRect(0,gy-22,450,22); sun(90,140);
    c.fillStyle='rgba(120,130,150,'+(0.95-0.75*lt)+')'; [[70,135,70],[140,120,60],[230,150,80],[330,125,70]].forEach(([x,y,s])=>{ c.beginPath(); c.ellipse(x+Math.sin(t*0.4)*10,y,s,s*0.45,0,0,7); c.fill(); });
    c.strokeStyle='rgba(120,190,255,'+(0.7-0.6*lt)+')'; c.lineWidth=2; for(let i=0;i<24;i++){ const x=(i*41)%430+10, y=200+((t*220+i*53)%250); c.beginPath(); c.moveTo(x,y); c.lineTo(x-4,y+12); c.stroke(); }
    for(let x=40;x<440;x+=56){ c.strokeStyle='#2e7d32'; c.lineWidth=3; for(let j=-2;j<=2;j++){ c.beginPath(); c.moveTo(x,gy-20); c.quadraticCurveTo(x+j*6,gy-60,x+j*14+Math.sin(t*1.3+x)*3,gy-95); c.stroke(); } }
    srcs.push([150,gy-95],[318,gy-95]); }
  else { c.fillStyle='#b0a089'; c.fillRect(0,gy,450,H-gy); // cold window in winter
    c.fillStyle='rgba(190,225,255,0.35)'; c.fillRect(70,120,330,260); c.strokeStyle='#eceff1'; c.lineWidth=8; c.strokeRect(70,120,330,260); c.beginPath(); c.moveTo(235,120); c.lineTo(235,380); c.moveTo(70,250); c.lineTo(400,250); c.stroke();
    c.fillStyle='#ffffff'; for(let i=0;i<14;i++){ const x=80+(i*61)%310, y=130+((t*30+i*47)%240); c.beginPath(); c.arc(x,y,2.5,0,7); c.fill(); }
    sun(330,180); c.fillStyle='#d7ccc8'; c.fillRect(50,380,370,16);
    c.fillStyle='#c0623b'; c.beginPath(); c.moveTo(195,gy); c.lineTo(185,425); c.lineTo(285,425); c.lineTo(275,gy); c.closePath(); c.fill(); plant(235,425,120,1); srcs.push([235,305]);
    const tx0=110, th=clamp(p.T/45,0,1)*70; c.fillStyle='#eceff1'; rr(c,tx0-8,395,16,82,8); c.fill(); c.fillStyle='#e53935'; c.fillRect(tx0-3,470-th,6,th); c.beginPath(); c.arc(tx0,472,7,0,7); c.fill(); }
  // O₂ out, CO₂ in (speed and number follow the rate)
  c.font='800 14px '+CF; c.textAlign='center'; const nB=Math.round(r.rate/12);
  srcs.forEach(([sx,sy],si)=>{ for(let i=0;i<nB;i++){ const f=((t*(0.25+r.rate/180))+i/nB+si*0.37)%1, y=sy-f*(id==='pond'?(sy-284):110), x=sx+Math.sin(f*9+i)*(id==='pond'?5:10);
      if(id==='pond'){ c.strokeStyle='#e0f7ff'; c.lineWidth=2; c.beginPath(); c.arc(x,y,4,0,7); c.stroke(); }
      else { c.globalAlpha=1-f; c.fillStyle=THEME.good; c.fillText('O₂',x+18,y); c.globalAlpha=1; } } });
  if(id!=='pond'){ const [sx,sy]=srcs[0], w=2+fC(p.C)/20; arrow(c,sx-110,sy+70,sx-24,sy+20,THEME.muted,null,w); label(c,'CO₂',sx-120,sy+86,THEME.ink,14); }
  readout(c,[tx('c.rate',{r:fmt(r.rate,0)}),tx('c.bub',{b:fmt(r.bub,0)})],20,20);
  // ---- right top: what each factor allows; the smallest one is the limiting factor
  const x0=470, bw=280; c.font='800 15px '+CF; c.textBaseline='middle';
  [['L',r.a],['C',r.b],['T',r.c]].forEach(([f,v],i)=>{ const y=50+i*58, lim=r.rate<99.5&&f===r.k;
    c.textAlign='left'; c.fillStyle=lim?THEME.gold:THEME.ink; c.fillText(f==='C'?'CO₂':tx('f.'+f),x0,y,130);
    c.fillStyle=THEME.grid; c.fillRect(x0+135,y-11,bw,22); c.fillStyle=lim?THEME.gold:(f==='L'?'#ffd54f':f==='C'?THEME.vel:THEME.fric); c.fillRect(x0+135,y-11,bw*v/100*Math.min(1,0.4+k),22);
    c.fillStyle=THEME.ink; c.fillText(fmt(v,0)+' %',x0+bw+142,y,60);
    if(lim){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.strokeRect(x0+133,y-13,bw+4,26); label(c,'▲ '+tx('c.lim'),x0+135+Math.max(40,bw*v/100),y+27,THEME.gold,13); } });
  c.textBaseline='alphabetic';
  // ---- right bottom: rate against light, with the plateau set by CO₂ / temperature
  const gx=520, g0=478, gw=400, gh=190;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,g0-gh-6); c.lineTo(gx,g0); c.lineTo(gx+gw+6,g0); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; [0,50,100].forEach(v=>{ c.fillText(v,gx+gw*v/100,g0+15); c.fillText(v,gx-14,g0-gh*v/100+4); });
  c.font='800 13px '+CF; c.fillText(tx('c.xl'),gx+gw/2,g0+32,gw); c.save(); c.translate(gx-30,g0-gh/2); c.rotate(-Math.PI/2); c.fillText(tx('c.yl'),0,0,gh); c.restore();
  c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(gx,g0-gh*r.plat/100); c.lineTo(gx+gw,g0-gh*r.plat/100); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.good; c.lineWidth=4; c.beginPath(); for(let i=0;i<=100*k;i+=2){ const y=g0-gh*Math.min(fL(i),r.plat)/100; i?c.lineTo(gx+gw*i/100,y):c.moveTo(gx,y); } c.stroke();
  const px=gx+gw*p.L/100, py=g0-gh*r.rate/100; c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,7+2*Math.sin(t*4),0,7); c.fill();
  label(c,fmt(r.rate,0)+' %',clamp(px,gx+30,gx+gw-30),py-22,THEME.gold,14);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const h=pick([4,5,6]); return [{q:tx('g1q',{h}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a')}]; })()); },
_probG1(p,r){
  const cur={from:true,q:tx('q1',{L:fmt(p.L),C:fmt(p.C),T:fmt(p.T)}),steps:[tx('s1a',{a:fmt(r.a,0),b:fmt(r.b,0),c:fmt(r.c,0)}),tx('s1b',{r:fmt(r.rate,0)})],ans:r.rate>=99.5?tx('a1max'):tx('a1',{r:fmt(r.rate,0),f:tx('f.'+r.k)})};
  const d=pick([10,15,20]), b=pick([24,32,48]);
  const q2={q:tx('q2',{d,b,d2:2*d}),steps:[tx('s2a'),tx('s2b',{b,n:b/4})],ans:tx('a2',{n:b/4})};
  const C0=pick([0.03,0.04,0.05]), r0=fC(C0);
  const q3={q:tx('q3',{c:C0,r:fmt(r0,1)}),steps:[tx('s3a'),tx('s3b'),`100 ÷ ${fmt(r0,1)} = ${fmt(100/r0,2)}`],ans:tx('a3',{x:fmt(100/r0,2)})};
  const n=pick([12,18,24,36]);
  const q4={q:tx('q4',{n}),steps:['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',tx('s4b',{n,g:n/6})],ans:tx('a4',{n,g:n/6})};
  const e5=pick([8,12,20,40]);
  const q5={q:tx('q5',{e:e5}),steps:['2H₂O → 4H⁺ + O₂ + 4e⁻',`${e5} ÷ 4 = ${e5/4}`],ans:tx('a5',{x:e5/4,h:e5})};
  const k6=pick(['pri','ing','eng','van','rub']);
  const q6={q:tx('q6.'+k6),steps:[tx('s6a'),tx('s6.'+k6)],ans:tx('a6.'+k6)};
  const sf=pick([8,10,12]), pd=pick([[0.95,'carot'],[0.71,'xanth'],[0.53,'chla'],[0.42,'chlb']]), dd=Math.round(sf*pd[0]*10)/10;
  const q7={q:tx('q7',{d:fmt(dd),s:sf}),steps:[tx('s7a'),`${fmt(dd)} ÷ ${sf} = ${fmt(dd/sf,2)}`],ans:tx('a7',{x:fmt(dd/sf,2),p:tx('c.'+pd[1])})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const aft=n=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().toLowerCase();
  nums.forEach(n=>{ if(/co\s*$/i.test(x.raw.slice(0,n.at))){ n.kind='used'; return; }   // the 2 of "CO2"
    if(n.kind==='angle'){ setP('T',n.v); n.kind='used'; return; } if(n.kind) return;
    const a=aft(n);
    if(/^ppm/.test(a)){ setP('C',n.v/10000,'CO₂ = '+fmt(n.v/10000)+' %'); n.kind='used'; }
    else if(/^(°|℃|c\b|celsius|degree)/.test(a)||x.has(a.slice(0,14),x.KW.cel)){ setP('T',n.v); n.kind='used'; }
    else if(/^%/.test(a)||x.has(a.slice(0,12),x.KW.pct)){ setP(n.v<=0.5?'C':'L',n.v); n.kind='used'; } }); },
tests:[
  ["en","light reactions of photosynthesis: Z-scheme, photosystem II and I, photolysis of water, 80 % light","thylakoid",{"L":80}],
  ["en","cyclic photophosphorylation in the stroma lamellae with PS I only, 60 % light","cyclic",{"L":60}],
  ["en","leaf pigments: carotenoids, xanthophyll and chlorophyll a, b; action spectrum of photosynthesis","pigment",{"L":50}],
  ["es","reacciones luminosas de la fotosíntesis: esquema Z, fotosistemas y fotólisis del agua, 80 % de luz","thylakoid",{"L":80}],
  ["es","fotofosforilación cíclica en las lamelas del estroma, 60 % de luz","cyclic",{"L":60}],
  ["es","pigmentos de la hoja: carotenoides, xantofila y espectro de acción de la fotosíntesis","pigment",{"L":50}],
  ["hi","प्रकाशसंश्लेषण की प्रकाश अभिक्रियाएँ: Z-योजना, जल का प्रकाश-अपघटन, 80 % प्रकाश","thylakoid",{"L":80}],
  ["hi","पीठिका पटलिकाओं में चक्रीय प्रकाश फ़ॉस्फ़ोरिलीकरण, 60 % प्रकाश","cyclic",{"L":60}],
  ["hi","पत्ती के वर्णक: कैरोटिनॉइड, ज़ैंथोफ़िल, प्रकाशसंश्लेषण का क्रिया स्पेक्ट्रम","pigment",{"L":50}],
  ["te","కిరణజన్య సంయోగక్రియ కాంతి చర్యలు: Z-పథకం, నీటి కాంతి విశ్లేషణ, 80 % కాంతి","thylakoid",{"L":80}],
  ["te","అవర్ణిక పటలికల్లో చక్రీయ కాంతి ఫాస్ఫారిలేషన్, 60 % కాంతి","cyclic",{"L":60}],
  ["te","ఆకు వర్ణద్రవ్యాలు: కెరోటినాయిడ్‌లు, జాంథోఫిల్, క్రియా వర్ణపటం","pigment",{"L":50}],
  ["ta","ஒளிச்சேர்க்கையின் ஒளி வினைகள்: Z-திட்டம், நீரின் ஒளிப்பகுப்பு, 80 % ஒளி","thylakoid",{"L":80}],
  ["ta","ஸ்ட்ரோமா தட்டுகளில் சுழல் ஒளி பாஸ்பரிகரணம், 60 % ஒளி","cyclic",{"L":60}],
  ["ta","இலை நிறமிகள்: கரோட்டினாய்டுகள், சாந்தோஃபில், ஒளிச்சேர்க்கையின் செயல் நிறமாலை","pigment",{"L":50}],
  ["kn","ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಬೆಳಕಿನ ಕ್ರಿಯೆಗಳು: Z-ಯೋಜನೆ, ನೀರಿನ ಬೆಳಕು-ವಿಭಜನೆ, 80 % ಬೆಳಕು","thylakoid",{"L":80}],
  ["kn","ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ: ಸ್ಟ್ರೋಮಾ ಪದರಗಳಲ್ಲಿ ಚಕ್ರೀಯ ಬೆಳಕಿನ ಫಾಸ್ಫೊರಿಲೀಕರಣ, 60 % ಬೆಳಕು","cyclic",{"L":60}],
  ["kn","ಎಲೆಯ ವರ್ಣದ್ರವ್ಯಗಳು: ಕ್ಯಾರೊಟಿನಾಯ್ಡ್, ಜ಼ಾಂಥೋಫಿಲ್, ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ಕ್ರಿಯಾ ರೋಹಿತ","pigment",{"L":50}],
  ["en","greenhouse tomatoes: 80 % light, 0.04 % CO2, 26 °C","tomato",{"L":80,"C":0.04,"T":26}],
  ["en","pondweed and a lamp at 20 % light, 22 °C: photosynthesis limiting factor","pond",{"L":20,"C":0.12,"T":22}],
  ["en","rice paddy on a cloudy monsoon day, 15 % light, photosynthesis","rice",{"L":15,"C":0.04,"T":30}],
  ["en","houseplant on a cold windowsill at 8 °C, which limiting factor?","house",{"L":40,"C":0.06,"T":8}],
  ["en","greenhouse with 1000 ppm co2","tomato",{"L":80,"C":0.1,"T":26}],
  ["es","tomates de invernadero con 80 % de luz y 0.04 % de CO2 a 26 grados","tomato",{"L":80,"C":0.04,"T":26}],
  ["es","arrozal en el monzón nublado, 15 % de luz, fotosíntesis","rice",{"L":15,"C":0.04,"T":30}],
  ["hi","ग्रीनहाउस में टमाटर, 80 % प्रकाश, 26 डिग्री, प्रकाश संश्लेषण","tomato",{"L":80,"C":0.04,"T":26}],
  ["hi","ठंडी खिड़की पर गमले का पौधा, 8 डिग्री, प्रकाश संश्लेषण","house",{"L":40,"C":0.06,"T":8}],
  ["te","నీటి మొక్క హైడ్రిల్లా, దీపం 20 % కాంతి, కిరణజన్య సంయోగక్రియ","pond",{"L":20,"C":0.12,"T":22}],
  ["te","మేఘావృత వర్షాకాలంలో వరి పొలం, 15 % కాంతి, కిరణజన్య సంయోగక్రియ","rice",{"L":15,"C":0.04,"T":30}],
  ["ta","பசுமைக் குடிலில் தக்காளி, 80 % ஒளி, 26 டிகிரி, ஒளிச்சேர்க்கை","tomato",{"L":80,"C":0.04,"T":26}],
  ["ta","குளிர்ந்த சன்னலில் தொட்டிச் செடி 8 டிகிரி, ஒளிச்சேர்க்கை","house",{"L":40,"C":0.06,"T":8}],
  ["kn","ಜಲಸಸ್ಯ ಹೈಡ್ರಿಲ್ಲಾ ಮತ್ತು ದೀಪ, 20 % ಬೆಳಕು, ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ","pond",{"L":20,"C":0.12,"T":22}],
  ["kn","ಮೋಡ ಕವಿದ ಮಳೆಗಾಲದಲ್ಲಿ ಭತ್ತದ ಗದ್ದೆ, 15 % ಬೆಳಕು, ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ","rice",{"L":15,"C":0.04,"T":30}]
],
i18n:{
 en:{
  "sw.set":"light {L} % of full sunshine, carbon dioxide (a gas leaves take in) {C} % of the air, temperature {T} °C","sw.idea":"<b>Photosynthesis</b> is how a plant makes its own food: its leaves use <b>light</b> to turn carbon dioxide and water into sugar, and give out oxygen.","sw.pig1":"In the lab, crushed spinach leaves are dotted on paper, and a liquid slowly climbs up the paper.","sw.pig2":"The coloured chemicals that catch the light are called <b>pigments</b>.","sw.pig3":"The liquid carries each pigment a different distance, so they separate into bands: orange carotene goes highest, then yellow xanthophyll, then blue-green chlorophyll a and yellow-green chlorophyll b.","sw.pig4":"The graph shows leaves soak up mostly <b>blue and red</b> light. Green light bounces off, which is why leaves look green.","sw.pigTry":"Try it: watch the dashed line climb the paper and the colour bands spread apart.","sw.zoom":"We zoom inside a chloroplast, the tiny green part of a leaf cell where photosynthesis happens. Light is at {L} %.","sw.cyc":"Light gives energy to tiny charged particles (<b>electrons</b>, the blue dots). Here they go round in a <b>loop</b> through one light catcher (PS I) and back, like a water wheel. This makes only ATP (an energy carrier): no oxygen and no NADPH.","sw.noncyc":"Light gives energy to tiny charged particles (<b>electrons</b>, the blue dots), which are passed along a chain like buckets in a fire line, through two light catchers (PS II, then PS I). Water is split to replace them, and that releases the <b>oxygen</b> we breathe.","sw.storeC":"The energy is stored in an energy \"battery\" called ATP, used later to build sugar. With these settings photosynthesis runs at <b>{r}</b> of its top speed.","sw.storeN":"The energy is stored in two energy \"batteries\", ATP and NADPH, used later to build sugar. With these settings photosynthesis runs at <b>{r}</b> of its top speed.","sw.tryZ":"Try it: lower the light slider and watch fewer blue electrons move and the rate drop.","sw.s.tomato":"Tomatoes grow in a greenhouse: {set}.","sw.s.pond":"A pondweed sits in water near a lamp: {set}.","sw.s.rice":"Rice grows in a field on a cloudy monsoon day: {set}.","sw.s.house":"A houseplant sits on a cold window: {set}.","sw.s.other":"A plant grows: {set}.","sw.weak":"It can only go as fast as the <b>weakest</b> of light, carbon dioxide and warmth allows.","sw.allow":"Each one allows: light {a}, carbon dioxide {b}, temperature {c} of the top speed.","sw.full":"All three are at 100 %, so the plant works at full speed: <b>nothing is limiting</b>.","sw.lim":"The smallest is <b>{r}</b>, so that is the speed. {F} is the <b>limiting factor</b>: raising the other two will not help.","sw.bub":"The pondweed gives about {b} oxygen bubbles a minute.","sw.tryFull":"Try it: lower any slider and watch a gold \"▲ {lim}\" mark appear on its bar.","sw.tryLower":"Try it: lower the {f} slider and watch the gold \"▲ {lim}\" mark move to another bar.","sw.tryRaise":"Try it: raise the {f} slider and watch the gold \"▲ {lim}\" mark move to another bar.",
  "g1t1":"Starch test on a leaf (teacher demo): keep the plant in the dark for two days to use up its starch, cover part of a leaf with black paper, put it in sunlight, then boil the leaf in water and in alcohol (in a water bath) to remove the chlorophyll and add iodine. Only the part that got light turns blue-black: light is needed to make starch.","g1q":"A plant is kept in the dark for 2 days, then one leaf is half covered with black paper and left in sunlight for {h} hours. After the teacher removes the chlorophyll and adds iodine, which part turns blue-black, and why?","g1s1":"In the dark the plant used up its stored starch","g1s2":"Only the uncovered half got light, so only it made new starch","g1a":"the uncovered part: light is needed for photosynthesis",
  "ex.thylakoid":"⚡ Light reactions in a chloroplast (Z-scheme)",
  "ex.cyclic":"🔁 Cyclic photophosphorylation in the stroma lamellae",
  "ex.pigment":"🌈 Leaf pigments by paper chromatography in the lab",
  "t3.thylakoid":"Non-cyclic photophosphorylation: light excites PS II (P680); its electrons pass down the transport chain to PS I (P700), are excited again and finally reduce NADP⁺ to NADPH. Water split by PS II replaces the lost electrons and releases O₂. ATP and NADPH go to the Calvin cycle in the stroma.",
  "t3.cyclic":"Cyclic photophosphorylation uses only PS I (light above 680 nm, in the stroma lamellae): excited electrons return to PS I through the cytochrome complex. Protons are still pumped, so ATP is made, but no NADPH and no O₂.",
  "t3.pigment":"Ask: why do leaves look green? (Chlorophylls absorb blue and red light and reflect green.) Grind spinach in acetone, spot it on paper and let the solvent rise: the pigments separate by how far they travel.",
  "t5":"Light reactions (in the thylakoids): light is trapped by light-harvesting complexes of PS I and PS II; water is split (photolysis: 2H₂O → 4H⁺ + O₂ + 4e⁻) on the lumen side of PS II; electrons flow PS II → plastoquinone → cytochrome b₆f → plastocyanin → PS I → ferredoxin → NADP reductase (the Z-scheme); ATP and NADPH are the products.",
  "t6":"Chemiosmotic hypothesis: splitting water and pumping by the cytochrome complex fill the lumen with H⁺ while NADP reduction uses H⁺ in the stroma. This proton gradient drives H⁺ back through the CF₀ channel of ATP synthase, and its CF₁ part makes ATP from ADP + Pi.",
  "t7":"Early experiments: Priestley (1770) saw a mint plant restore air for a candle and a mouse; Ingenhousz showed it needs sunlight and green parts; Engelmann's bacteria gathered at blue and red light on Cladophora (first action spectrum); van Niel proposed that the O₂ comes from water (H₂S in purple bacteria gives sulphur); Ruben and Kamen proved it with heavy oxygen ¹⁸O.",
  "t8":"Pigments: chlorophyll a (blue-green, the chief pigment, reaction centre), chlorophyll b (yellow-green), xanthophylls (yellow) and carotenoids (yellow-orange) as accessory pigments that widen the range of light used and protect chlorophyll. Most photosynthesis happens in blue and red light.",
  "c.carot":"carotene",
  "c.xanth":"xanthophyll",
  "c.chla":"chlorophyll a",
  "c.chlb":"chlorophyll b",
  "c.front":"solvent front",
  "c.origin":"leaf extract spot",
  "c.abs":"absorption and action spectrum",
  "c.action":"action spectrum",
  "c.rf":"Rf = pigment distance ÷ solvent distance",
  "c.stroma":"stroma",
  "c.lumen":"lumen (inside thylakoid)",
  "c.red":"reductase",
  "c.cyt":"cyt b₆f",
  "c.atps":"ATP synthase",
  "c.cycl":"cyclic: PS I only → ATP",
  "c.noncyc":"non-cyclic: PS II → PS I → ATP + NADPH",
  "c.lrate":"rate {r} %",
  "q5":"In the light reactions, {e} electrons reach PS II from the splitting of water. How many O₂ molecules are released?",
  "a5":"{x} O₂ (from water; {h} H⁺ go into the lumen)",
  "q6.pri":"A scientist kept a candle and a mouse under a bell jar with a mint plant, and they survived. Who was it and what did it show?",
  "q6.ing":"A scientist showed small bubbles form on green parts only in sunlight, not in the dark. Who?",
  "q6.eng":"A scientist lit a green alga with a spectrum and saw aerobic bacteria gather in blue and red light. Who?",
  "q6.van":"A scientist studying purple and green bacteria said the O₂ given off by plants comes from water, not CO₂. Who?",
  "q6.rub":"Scientists used the heavy isotope ¹⁸O to prove that released O₂ comes from water. Who?",
  "s6a":"Match the experiment to its date and finding",
  "s6.pri":"1770: plants restore air spoiled by burning or breathing",
  "s6.ing":"1779: sunlight and green parts are needed",
  "s6.eng":"1882: first action spectrum",
  "s6.van":"1931: H₂O is the hydrogen donor",
  "s6.rub":"1941: ¹⁸O in water appears in the O₂",
  "a6.pri":"Joseph Priestley",
  "a6.ing":"Jan Ingenhousz",
  "a6.eng":"T. W. Engelmann",
  "a6.van":"Cornelius van Niel",
  "a6.rub":"Ruben and Kamen",
  "q7":"On a chromatogram a pigment moved {d} cm while the solvent moved {s} cm. Find its Rf and name the pigment (carotene 0.95, xanthophyll 0.71, chlorophyll a 0.53, chlorophyll b 0.42).",
  "s7a":"Rf = distance moved by the pigment ÷ distance moved by the solvent",
  "a7":"Rf = {x}: {p}",
  "name":"Photosynthesis & Limiting Factors",
  "fsub":"the rate is set by the factor in shortest supply: light, CO₂ or temperature",
  "idea":"Green leaves use light energy to turn carbon dioxide and water into glucose and oxygen; the scarcest factor limits how fast.",
  "p.L":"light intensity","p.C":"CO₂ in the air","p.T":"temperature",
  "ex.tomato":"🍅 Greenhouse tomatoes","ex.pond":"🧪 Pondweed and a lamp","ex.rice":"🌾 Rice field, cloudy monsoon","ex.house":"🪴 Houseplant on a cold window",
  "f.L":"light","f.C":"carbon dioxide","f.T":"temperature",
  "v.rate":"rate (% of maximum)","v.lim":"limiting factor","v.bub":"O₂ bubbles per minute",
  "t1":"Light allows {a} %, CO₂ {b} % and temperature {c} %: the plant works at the smallest, {r} %.",
  "t2":"{f} is the limiting factor: raising the others will not speed photosynthesis up.",
  "t2max":"Nothing is limiting now: all three factors are at their best.",
  "t3.tomato":"Ask: why do some greenhouse farmers pump in extra CO₂? (Here CO₂ is the limiting factor.)",
  "t3.pond":"Move the lamp twice as far: the light falls to a quarter, so the bubbles fall too while light is limiting.",
  "t3.rice":"Cloudy monsoon weeks give less light: rice grows slower then, even with plenty of water.",
  "t3.house":"On a cold windowsill temperature limits the plant: a warm room helps more than extra light.",
  "t4":"The glucose made in the leaf is stored as starch; the O₂ given off is the oxygen we breathe.",
  "c.rate":"rate = {r} %","c.bub":"O₂: {b} bubbles/min","c.lim":"limiting","c.xl":"light intensity %","c.yl":"rate %",
  "q1":"On the board: light {L} %, CO₂ {C} %, temperature {T} °C. What is the rate, and which factor limits it?",
  "s1a":"Light → {a} %, CO₂ → {b} %, temperature → {c} %",
  "s1b":"Rate = the smallest = {r} %",
  "a1":"{r} %, limited by {f}","a1max":"100 %: no factor is limiting",
  "q2":"A lamp {d} cm from some pondweed gives {b} bubbles per minute (light is limiting). The lamp is moved to {d2} cm. About how many bubbles now?",
  "s2a":"Distance × 2 → light intensity ÷ 4 (it goes as 1/d²)",
  "s2b":"{b} ÷ 4 = {n}",
  "a2":"about {n} bubbles per minute",
  "q3":"In a greenhouse, light and temperature are ideal and CO₂ is {c} %, so the rate is {r} % of the maximum. The farmer raises CO₂ to 0.08 %. How many times faster will it be?",
  "s3a":"CO₂ is the limiting factor, so the rate follows CO₂",
  "s3b":"At 0.08 %, CO₂ allows 100 %",
  "a3":"about {x} times faster",
  "q4":"A leaf takes in {n} molecules of CO₂. How many glucose molecules and how many O₂ molecules can it make?",
  "s4b":"Glucose = {n} ÷ 6 = {g}; O₂ = {n}",
  "a4":"{g} glucose, {n} O₂"
 },
 es:{
  "sw.set":"luz al {L} % del sol pleno, dióxido de carbono (un gas que toman las hojas) al {C} % del aire, temperatura {T} °C","sw.idea":"La <b>fotosíntesis</b> es cómo una planta fabrica su propio alimento: sus hojas usan la <b>luz</b> para convertir dióxido de carbono y agua en azúcar, y desprenden oxígeno.","sw.pig1":"En el laboratorio se ponen gotas de hojas de espinaca machacadas sobre un papel, y un líquido sube poco a poco por el papel.","sw.pig2":"Las sustancias de colores que atrapan la luz se llaman <b>pigmentos</b>.","sw.pig3":"El líquido lleva cada pigmento a una distancia distinta, así que se separan en bandas: el caroteno naranja sube más, luego la xantofila amarilla, luego la clorofila a verde azulada y la clorofila b verde amarillenta.","sw.pig4":"La gráfica muestra que las hojas absorben sobre todo luz <b>azul y roja</b>. La luz verde rebota, por eso las hojas se ven verdes.","sw.pigTry":"Pruébalo: mira cómo la línea discontinua sube por el papel y las bandas de color se separan.","sw.zoom":"Nos acercamos al interior de un cloroplasto, la diminuta parte verde de una célula de la hoja donde ocurre la fotosíntesis. La luz está al {L} %.","sw.cyc":"La luz da energía a partículas diminutas con carga (<b>electrones</b>, los puntos azules). Aquí dan vueltas en un <b>circuito</b> por un solo captador de luz (PS I) y vuelven, como una rueda de agua. Así solo se forma ATP (un portador de energía): ni oxígeno ni NADPH.","sw.noncyc":"La luz da energía a partículas diminutas con carga (<b>electrones</b>, los puntos azules), que se pasan por una cadena como cubos en una fila de bomberos, a través de dos captadores de luz (PS II y luego PS I). El agua se rompe para reponerlos, y eso libera el <b>oxígeno</b> que respiramos.","sw.storeC":"La energía se guarda en una \"batería\" de energía llamada ATP, que luego se usa para fabricar azúcar. Con estos ajustes la fotosíntesis va al <b>{r}</b> de su velocidad máxima.","sw.storeN":"La energía se guarda en dos \"baterías\" de energía, ATP y NADPH, que luego se usan para fabricar azúcar. Con estos ajustes la fotosíntesis va al <b>{r}</b> de su velocidad máxima.","sw.tryZ":"Pruébalo: baja el control de la luz y mira cómo se mueven menos electrones azules y baja la velocidad.","sw.s.tomato":"Unos tomates crecen en un invernadero: {set}.","sw.s.pond":"Una planta acuática está en agua cerca de una lámpara: {set}.","sw.s.rice":"El arroz crece en un campo en un día nublado del monzón: {set}.","sw.s.house":"Una planta de interior está junto a una ventana fría: {set}.","sw.s.other":"Una planta crece: {set}.","sw.weak":"Solo puede ir tan rápido como le deje el factor <b>más débil</b> de los tres: luz, dióxido de carbono y calor.","sw.allow":"Cada uno permite: luz {a}, dióxido de carbono {b}, temperatura {c} de la velocidad máxima.","sw.full":"Los tres están al 100 %, así que la planta trabaja a toda velocidad: <b>nada limita</b>.","sw.lim":"El más pequeño es <b>{r}</b>, así que esa es la velocidad. {F} es el <b>factor limitante</b>: subir los otros dos no ayuda.","sw.bub":"La planta acuática da unas {b} burbujas de oxígeno por minuto.","sw.tryFull":"Pruébalo: baja cualquier control y mira cómo aparece una marca dorada \"▲ {lim}\" en su barra.","sw.tryLower":"Pruébalo: baja el control de {f} y mira cómo la marca dorada \"▲ {lim}\" pasa a otra barra.","sw.tryRaise":"Pruébalo: sube el control de {f} y mira cómo la marca dorada \"▲ {lim}\" pasa a otra barra.",
  "g1t1":"Prueba del almidón en una hoja (demostración del docente): deja la planta a oscuras dos días para que gaste su almidón, cubre parte de una hoja con papel negro, ponla al sol, luego hierve la hoja en agua y en alcohol (al baño maría) para quitar la clorofila y añade yodo. Solo la parte que recibió luz se vuelve azul oscuro: hace falta luz para fabricar almidón.","g1q":"Una planta pasa 2 días a oscuras; luego se cubre la mitad de una hoja con papel negro y se deja al sol {h} horas. Tras quitar la clorofila y añadir yodo, ¿qué parte se vuelve azul oscuro y por qué?","g1s1":"A oscuras la planta gastó el almidón guardado","g1s2":"Solo la mitad descubierta recibió luz, así que solo ella fabricó almidón nuevo","g1a":"la parte descubierta: la fotosíntesis necesita luz",
  "ex.thylakoid":"⚡ Reacciones luminosas en un cloroplasto (esquema Z)",
  "ex.cyclic":"🔁 Fotofosforilación cíclica en las lamelas del estroma",
  "ex.pigment":"🌈 Pigmentos de la hoja por cromatografía en papel",
  "t3.thylakoid":"Fotofosforilación no cíclica: la luz excita el PS II (P680); sus electrones bajan por la cadena de transporte hasta el PS I (P700), se excitan de nuevo y al final reducen NADP⁺ a NADPH. El agua que rompe el PS II repone los electrones y libera O₂. El ATP y el NADPH van al ciclo de Calvin en el estroma.",
  "t3.cyclic":"La fotofosforilación cíclica usa solo el PS I (luz de más de 680 nm, en las lamelas del estroma): los electrones excitados vuelven al PS I por el complejo del citocromo. Se siguen bombeando protones, así que se forma ATP, pero no NADPH ni O₂.",
  "t3.pigment":"Pregunta: ¿por qué las hojas se ven verdes? (Las clorofilas absorben la luz azul y roja y reflejan la verde.) Muele espinaca en acetona, pon una gota en papel y deja subir el disolvente: los pigmentos se separan según lo que avanzan.",
  "t5":"Reacciones luminosas (en los tilacoides): la luz es captada por los complejos antena del PS I y PS II; el agua se rompe (fotólisis: 2H₂O → 4H⁺ + O₂ + 4e⁻) en el lado del lumen del PS II; los electrones van PS II → plastoquinona → citocromo b₆f → plastocianina → PS I → ferredoxina → NADP reductasa (esquema Z); los productos son ATP y NADPH.",
  "t6":"Hipótesis quimiosmótica: la rotura del agua y el bombeo del complejo del citocromo llenan el lumen de H⁺, mientras la reducción del NADP gasta H⁺ en el estroma. Este gradiente de protones hace volver los H⁺ por el canal CF₀ de la ATP sintasa, y su parte CF₁ fabrica ATP a partir de ADP + Pi.",
  "t7":"Primeros experimentos: Priestley (1770) vio que una planta de menta renovaba el aire para una vela y un ratón; Ingenhousz mostró que hacen falta luz solar y partes verdes; las bacterias de Engelmann se juntaban en la luz azul y roja sobre Cladophora (primer espectro de acción); van Niel propuso que el O₂ viene del agua (el H₂S de las bacterias púrpuras da azufre); Ruben y Kamen lo probaron con oxígeno pesado ¹⁸O.",
  "t8":"Pigmentos: clorofila a (verde azulado, el principal, centro de reacción), clorofila b (verde amarillento), xantofilas (amarillas) y carotenoides (amarillo anaranjado), pigmentos accesorios que amplían la luz usada y protegen la clorofila. Casi toda la fotosíntesis ocurre con luz azul y roja.",
  "c.carot":"caroteno",
  "c.xanth":"xantofila",
  "c.chla":"clorofila a",
  "c.chlb":"clorofila b",
  "c.front":"frente del disolvente",
  "c.origin":"gota de extracto",
  "c.abs":"espectro de absorción y de acción",
  "c.action":"espectro de acción",
  "c.rf":"Rf = distancia del pigmento ÷ distancia del disolvente",
  "c.stroma":"estroma",
  "c.lumen":"lumen (dentro del tilacoide)",
  "c.red":"reductasa",
  "c.cyt":"cit b₆f",
  "c.atps":"ATP sintasa",
  "c.cycl":"cíclica: solo PS I → ATP",
  "c.noncyc":"no cíclica: PS II → PS I → ATP + NADPH",
  "c.lrate":"tasa {r} %",
  "q5":"En las reacciones luminosas, {e} electrones llegan al PS II por la rotura del agua. ¿Cuántas moléculas de O₂ se liberan?",
  "a5":"{x} O₂ (del agua; {h} H⁺ van al lumen)",
  "q6.pri":"Un científico dejó una vela y un ratón bajo una campana con una planta de menta, y sobrevivieron. ¿Quién fue y qué mostró?",
  "q6.ing":"Un científico mostró que en las partes verdes se forman burbujitas solo con luz solar, no a oscuras. ¿Quién?",
  "q6.eng":"Un científico iluminó un alga verde con un espectro y vio que las bacterias aerobias se juntaban en la luz azul y roja. ¿Quién?",
  "q6.van":"Un científico que estudiaba bacterias púrpuras y verdes dijo que el O₂ de las plantas viene del agua, no del CO₂. ¿Quién?",
  "q6.rub":"Unos científicos usaron el isótopo pesado ¹⁸O para probar que el O₂ liberado viene del agua. ¿Quiénes?",
  "s6a":"Relaciona el experimento con su fecha y su hallazgo",
  "s6.pri":"1770: las plantas renuevan el aire viciado por la llama o la respiración",
  "s6.ing":"1779: hacen falta luz solar y partes verdes",
  "s6.eng":"1882: primer espectro de acción",
  "s6.van":"1931: el H₂O es el donador de hidrógeno",
  "s6.rub":"1941: el ¹⁸O del agua aparece en el O₂",
  "a6.pri":"Joseph Priestley, químico inglés",
  "a6.ing":"Jan Ingenhousz, médico holandés",
  "a6.eng":"T. W. Engelmann, botánico alemán",
  "a6.van":"Cornelius van Niel, microbiólogo",
  "a6.rub":"Ruben y Kamen",
  "q7":"En un cromatograma un pigmento avanzó {d} cm y el disolvente {s} cm. Halla su Rf y nombra el pigmento (caroteno 0.95, xantofila 0.71, clorofila a 0.53, clorofila b 0.42).",
  "s7a":"Rf = distancia del pigmento ÷ distancia del disolvente",
  "a7":"Rf = {x}: {p}",
  "name":"Fotosíntesis y factores limitantes",
  "fsub":"la velocidad la fija el factor más escaso: luz, CO₂ o temperatura",
  "idea":"Las hojas verdes usan la energía de la luz para convertir dióxido de carbono y agua en glucosa y oxígeno; el factor más escaso limita la velocidad.",
  "p.L":"intensidad de luz","p.C":"CO₂ en el aire","p.T":"temperatura",
  "ex.tomato":"🍅 Tomates de invernadero","ex.pond":"🧪 Planta acuática y lámpara","ex.rice":"🌾 Arrozal en monzón nublado","ex.house":"🪴 Planta junto a una ventana fría",
  "f.L":"luz","f.C":"dióxido de carbono","f.T":"temperatura",
  "v.rate":"velocidad (% del máximo)","v.lim":"factor limitante","v.bub":"burbujas de O₂ por minuto",
  "t1":"La luz permite {a} %, el CO₂ {b} % y la temperatura {c} %: la planta trabaja al menor valor, {r} %.",
  "t2":"{f} es el factor limitante: aumentar los otros no acelera la fotosíntesis.",
  "t2max":"Ahora ningún factor limita: los tres están en su mejor nivel.",
  "t3.tomato":"Pregunta: ¿por qué algunos agricultores añaden CO₂ extra al invernadero? (Aquí el CO₂ es el factor limitante.)",
  "t3.pond":"Aleja la lámpara al doble de distancia: la luz baja a la cuarta parte y, mientras la luz limite, también bajan las burbujas.",
  "t3.rice":"En las semanas nubladas del monzón hay menos luz: el arroz crece más lento aunque tenga mucha agua.",
  "t3.house":"Junto a una ventana fría, la temperatura limita a la planta: un cuarto templado ayuda más que más luz.",
  "t4":"La glucosa hecha en la hoja se guarda como almidón; el O₂ liberado es el oxígeno que respiramos.",
  "c.rate":"velocidad = {r} %","c.bub":"O₂: {b} burbujas/min","c.lim":"limita","c.xl":"intensidad de luz %","c.yl":"velocidad %",
  "q1":"En la pizarra: luz {L} %, CO₂ {C} %, temperatura {T} °C. ¿Cuál es la velocidad y qué factor la limita?",
  "s1a":"Luz → {a} %, CO₂ → {b} %, temperatura → {c} %",
  "s1b":"Velocidad = el menor valor = {r} %",
  "a1":"{r} %, limitada por: {f}","a1max":"100 %: ningún factor limita",
  "q2":"Una lámpara a {d} cm de una planta acuática produce {b} burbujas por minuto (la luz es limitante). Se aleja la lámpara a {d2} cm. ¿Cuántas burbujas habrá aproximadamente?",
  "s2a":"Distancia × 2 → intensidad de luz ÷ 4 (varía como 1/d²)",
  "s2b":"{b} ÷ 4 = {n}",
  "a2":"unas {n} burbujas por minuto",
  "q3":"En un invernadero, la luz y la temperatura son ideales y el CO₂ es {c} %, así que la velocidad es {r} % del máximo. El agricultor sube el CO₂ a 0.08 %. ¿Cuántas veces más rápido será?",
  "s3a":"El CO₂ es el factor limitante, así que la velocidad sigue al CO₂",
  "s3b":"Con 0.08 %, el CO₂ permite 100 %",
  "a3":"unas {x} veces más rápido",
  "q4":"Una hoja absorbe {n} moléculas de CO₂. ¿Cuántas moléculas de glucosa y cuántas de O₂ puede formar?",
  "s4b":"Glucosa = {n} ÷ 6 = {g}; O₂ = {n}",
  "a4":"{g} de glucosa, {n} de O₂"
 },
 hi:{
  "sw.set":"प्रकाश पूरी धूप का {L} %, कार्बन डाइऑक्साइड (एक गैस जिसे पत्तियाँ लेती हैं) हवा का {C} %, तापमान {T} °C","sw.idea":"<b>प्रकाश संश्लेषण</b> वह तरीक़ा है जिससे पौधा अपना भोजन बनाता है: उसकी पत्तियाँ <b>प्रकाश</b> की मदद से कार्बन डाइऑक्साइड और पानी को शर्करा में बदलती हैं, और ऑक्सीजन छोड़ती हैं।","sw.pig1":"प्रयोगशाला में कुचली हुई पालक की पत्तियों की बूँदें कागज़ पर लगाई जाती हैं, और एक द्रव धीरे-धीरे कागज़ पर ऊपर चढ़ता है।","sw.pig2":"प्रकाश को पकड़ने वाले रंगीन रसायनों को <b>वर्णक</b> कहते हैं।","sw.pig3":"द्रव हर वर्णक को अलग दूरी तक ले जाता है, इसलिए वे पट्टियों में बँट जाते हैं: नारंगी कैरोटीन सबसे ऊपर, फिर पीला ज़ैंथोफ़िल, फिर नीला-हरा क्लोरोफ़िल a और पीला-हरा क्लोरोफ़िल b।","sw.pig4":"ग्राफ़ दिखाता है कि पत्तियाँ ज़्यादातर <b>नीला और लाल</b> प्रकाश सोखती हैं। हरा प्रकाश लौट जाता है, इसीलिए पत्तियाँ हरी दिखती हैं।","sw.pigTry":"करके देखिए: टूटी रेखा को कागज़ पर चढ़ते और रंगीन पट्टियों को अलग होते देखिए।","sw.zoom":"हम हरितलवक के अंदर झाँकते हैं, पत्ती की कोशिका का वह नन्हा हरा भाग जहाँ प्रकाश संश्लेषण होता है। प्रकाश {L} % है।","sw.cyc":"प्रकाश नन्हे आवेशित कणों (<b>इलेक्ट्रॉन</b>, नीले बिंदु) को ऊर्जा देता है। यहाँ वे एक ही प्रकाश-ग्राही (PS I) से होकर <b>चक्कर</b> में घूमकर लौट आते हैं, जैसे पनचक्की। इससे सिर्फ़ ATP (ऊर्जा वाहक) बनता है: न ऑक्सीजन, न NADPH।","sw.noncyc":"प्रकाश नन्हे आवेशित कणों (<b>इलेक्ट्रॉन</b>, नीले बिंदु) को ऊर्जा देता है, जिन्हें आग बुझाने की कतार में बाल्टियों की तरह एक शृंखला में आगे बढ़ाया जाता है, दो प्रकाश-ग्राहियों (पहले PS II, फिर PS I) से होकर। उनकी जगह भरने के लिए पानी टूटता है, और इससे वह <b>ऑक्सीजन</b> निकलती है जिसमें हम साँस लेते हैं।","sw.storeC":"ऊर्जा ATP नाम की एक ऊर्जा \"बैटरी\" में जमा होती है, जो बाद में शर्करा बनाने में लगती है। इन सेटिंग्स पर प्रकाश संश्लेषण अपनी सबसे तेज़ चाल के <b>{r}</b> पर चलता है।","sw.storeN":"ऊर्जा दो ऊर्जा \"बैटरियों\", ATP और NADPH, में जमा होती है, जो बाद में शर्करा बनाने में लगती हैं। इन सेटिंग्स पर प्रकाश संश्लेषण अपनी सबसे तेज़ चाल के <b>{r}</b> पर चलता है।","sw.tryZ":"करके देखिए: प्रकाश का स्लाइडर घटाइए और कम नीले इलेक्ट्रॉनों को चलते और दर को गिरते देखिए।","sw.s.tomato":"ग्रीनहाउस में टमाटर उग रहे हैं: {set}।","sw.s.pond":"एक जलीय पौधा लैंप के पास पानी में है: {set}।","sw.s.rice":"मानसून के बादल वाले दिन खेत में धान उग रहा है: {set}।","sw.s.house":"एक घरेलू पौधा ठंडी खिड़की पर रखा है: {set}।","sw.s.other":"एक पौधा उग रहा है: {set}।","sw.weak":"यह उतना ही तेज़ चल सकता है जितना प्रकाश, कार्बन डाइऑक्साइड और गरमी में से <b>सबसे कमज़ोर</b> कारक अनुमति दे।","sw.allow":"हर एक की अनुमति: प्रकाश {a}, कार्बन डाइऑक्साइड {b}, तापमान {c}, सबसे तेज़ चाल का।","sw.full":"तीनों 100 % पर हैं, इसलिए पौधा पूरी रफ़्तार से काम करता है: <b>कोई सीमाकारी नहीं</b>।","sw.lim":"सबसे छोटा <b>{r}</b> है, इसलिए यही चाल है। {F} <b>सीमाकारी कारक</b> है: बाक़ी दो बढ़ाने से कुछ नहीं होगा।","sw.bub":"जलीय पौधा हर मिनट लगभग {b} ऑक्सीजन के बुलबुले देता है।","sw.tryFull":"करके देखिए: कोई भी स्लाइडर घटाइए और उसकी पट्टी पर सुनहरा \"▲ {lim}\" निशान आते देखिए।","sw.tryLower":"करके देखिए: {f} का स्लाइडर घटाइए और सुनहरे \"▲ {lim}\" निशान को दूसरी पट्टी पर जाते देखिए।","sw.tryRaise":"करके देखिए: {f} का स्लाइडर बढ़ाइए और सुनहरे \"▲ {lim}\" निशान को दूसरी पट्टी पर जाते देखिए।",
  "g1t1":"पत्ती में मंड की जाँच (शिक्षक प्रदर्शन): पौधे को दो दिन अंधेरे में रखो ताकि मंड खत्म हो जाए, एक पत्ती का कुछ भाग काले कागज़ से ढको, धूप में रखो, फिर पत्ती को पानी में और जल-ऊष्मक में ऐल्कोहॉल में उबालकर पर्णहरित हटाओ और आयोडीन डालो। केवल प्रकाश पाने वाला भाग नीला-काला होता है: मंड बनाने के लिए प्रकाश ज़रूरी है।","g1q":"एक पौधे को 2 दिन अंधेरे में रखा गया, फिर एक पत्ती का आधा भाग काले कागज़ से ढककर {h} घंटे धूप में रखा। शिक्षक के पर्णहरित हटाकर आयोडीन डालने पर कौन-सा भाग नीला-काला होगा, और क्यों?","g1s1":"अंधेरे में पौधे ने अपना जमा मंड खर्च कर दिया","g1s2":"केवल खुले आधे भाग को प्रकाश मिला, इसलिए उसी ने नया मंड बनाया","g1a":"खुला भाग: प्रकाश-संश्लेषण के लिए प्रकाश ज़रूरी है",
  "ex.thylakoid":"⚡ हरितलवक में प्रकाश अभिक्रियाएँ (Z-योजना)",
  "ex.cyclic":"🔁 पीठिका पटलिकाओं में चक्रीय प्रकाश फ़ॉस्फ़ोरिलीकरण",
  "ex.pigment":"🌈 कागज़ वर्णलेखन से पत्ती के वर्णक",
  "t3.thylakoid":"अचक्रीय प्रकाश फ़ॉस्फ़ोरिलीकरण: प्रकाश PS II (P680) को उत्तेजित करता है; उसके इलेक्ट्रॉन परिवहन तंत्र से PS I (P700) तक जाते हैं, फिर उत्तेजित होकर अंत में N⁠A⁠D⁠P⁺ को N⁠A⁠D⁠P⁠H में अपचयित करते हैं। PS II पर जल का विघटन खोए इलेक्ट्रॉन लौटाता है और O₂ छोड़ता है। ए.टी.पी. और N⁠A⁠D⁠P⁠H पीठिका में कैल्विन चक्र को जाते हैं।",
  "t3.cyclic":"चक्रीय प्रकाश फ़ॉस्फ़ोरिलीकरण में केवल PS I काम करता है (680 nm से अधिक का प्रकाश, पीठिका पटलिकाओं में): उत्तेजित इलेक्ट्रॉन साइटोक्रोम सम्मिश्र से होकर PS I पर लौटते हैं। प्रोटॉन फिर भी पंप होते हैं, इसलिए ए.टी.पी. बनता है, पर N⁠A⁠D⁠P⁠H और O₂ नहीं।",
  "t3.pigment":"पूछिए: पत्तियाँ हरी क्यों दिखती हैं? (पर्णहरित नीला और लाल प्रकाश सोखते हैं और हरा परावर्तित करते हैं।) पालक को ऐसीटोन में पीसकर कागज़ पर बूँद रखिए और विलायक चढ़ने दीजिए: वर्णक कितनी दूर जाते हैं, उसके अनुसार अलग होते हैं।",
  "t5":"प्रकाश अभिक्रियाएँ (थाइलेकॉइड में): PS I और PS II के प्रकाश-संग्राही सम्मिश्र प्रकाश पकड़ते हैं; PS II की ल्यूमेन ओर जल का प्रकाश-अपघटन होता है (2H₂O → 4H⁺ + O₂ + 4e⁻); इलेक्ट्रॉन PS II → प्लास्टोक्विनोन → साइटोक्रोम b₆f → प्लास्टोसायनिन → PS I → फ़ेरेडॉक्सिन → N⁠A⁠D⁠P रिडक्टेज़ तक बहते हैं (Z-योजना); उत्पाद ए.टी.पी. और N⁠A⁠D⁠P⁠H हैं।",
  "t6":"रसोपरासरणी परिकल्पना: जल-विघटन और साइटोक्रोम सम्मिश्र का पंपन ल्यूमेन में H⁺ भरते हैं, जबकि N⁠A⁠D⁠P अपचयन पीठिका के H⁺ लेता है। यह प्रोटॉन प्रवणता H⁺ को ए.टी.पी. सिंथेज़ के CF₀ चैनल से वापस बहाती है, और उसका CF₁ भाग ए.डी.पी. + Pi से ए.टी.पी. बनाता है।",
  "t7":"आरंभिक प्रयोग: प्रीस्टले (1770) ने देखा कि पुदीने का पौधा मोमबत्ती और चूहे के लिए हवा शुद्ध करता है; इंगेनहाउज़ ने दिखाया कि सूर्यप्रकाश और हरे भाग ज़रूरी हैं; एंगेलमान के जीवाणु क्लेडोफोरा पर नीले और लाल प्रकाश में जमा हुए (पहला क्रिया स्पेक्ट्रम); वान नील ने कहा कि O₂ जल से आती है (बैंगनी जीवाणुओं में H₂S से गंधक बनता है); रूबेन और कामेन ने भारी ऑक्सीजन ¹⁸O से इसे सिद्ध किया।",
  "t8":"वर्णक: पर्णहरित a (नीला-हरा, मुख्य वर्णक, अभिक्रिया केंद्र), पर्णहरित b (पीला-हरा), ज़ैंथोफ़िल (पीला) और कैरोटिनॉइड (पीला-नारंगी) सहायक वर्णक हैं जो प्रयुक्त प्रकाश का दायरा बढ़ाते हैं और पर्णहरित की रक्षा करते हैं। अधिकतर प्रकाशसंश्लेषण नीले और लाल प्रकाश में होता है।",
  "c.carot":"कैरोटीन",
  "c.xanth":"ज़ैंथोफ़िल",
  "c.chla":"पर्णहरित a",
  "c.chlb":"पर्णहरित b",
  "c.front":"विलायक अग्र",
  "c.origin":"सत की बूँद",
  "c.abs":"अवशोषण और क्रिया स्पेक्ट्रम",
  "c.action":"क्रिया स्पेक्ट्रम",
  "c.rf":"Rf = वर्णक की दूरी ÷ विलायक की दूरी",
  "c.stroma":"पीठिका",
  "c.lumen":"ल्यूमेन (थाइलेकॉइड के भीतर)",
  "c.red":"रिडक्टेज़",
  "c.cyt":"साइटोक्रोम b₆f",
  "c.atps":"ए.टी.पी. सिंथेज़",
  "c.cycl":"चक्रीय: केवल PS I → ए.टी.पी.",
  "c.noncyc":"अचक्रीय: PS II → PS I → ए.टी.पी. + N⁠A⁠D⁠P⁠H",
  "c.lrate":"दर {r} %",
  "q5":"प्रकाश अभिक्रियाओं में जल-विघटन से {e} इलेक्ट्रॉन PS II तक पहुँचते हैं। कितने O₂ अणु निकलते हैं?",
  "a5":"{x} O₂ (जल से; {h} H⁺ ल्यूमेन में)",
  "q6.pri":"एक वैज्ञानिक ने बेल जार में पुदीने के पौधे के साथ मोमबत्ती और चूहा रखा, और वे बचे रहे। वह कौन था और इससे क्या पता चला?",
  "q6.ing":"एक वैज्ञानिक ने दिखाया कि हरे भागों पर छोटे बुलबुले केवल धूप में बनते हैं, अँधेरे में नहीं। कौन?",
  "q6.eng":"एक वैज्ञानिक ने हरे शैवाल पर स्पेक्ट्रम डाला और देखा कि वायवीय जीवाणु नीले और लाल प्रकाश में जमा हुए। कौन?",
  "q6.van":"बैंगनी और हरे जीवाणुओं का अध्ययन करते हुए एक वैज्ञानिक ने कहा कि पौधों की O₂ जल से आती है, CO₂ से नहीं। कौन?",
  "q6.rub":"वैज्ञानिकों ने भारी समस्थानिक ¹⁸O से सिद्ध किया कि निकलने वाली O₂ जल से आती है। कौन?",
  "s6a":"प्रयोग को उसकी तिथि और खोज से मिलाइए",
  "s6.pri":"1770: पौधे जलने या साँस से दूषित हवा को शुद्ध करते हैं",
  "s6.ing":"1779: सूर्यप्रकाश और हरे भाग ज़रूरी",
  "s6.eng":"1882: पहला क्रिया स्पेक्ट्रम",
  "s6.van":"1931: H₂O हाइड्रोजन दाता है",
  "s6.rub":"1941: जल का ¹⁸O, O₂ में मिलता है",
  "a6.pri":"जोसेफ़ प्रीस्टले",
  "a6.ing":"जान इंगेनहाउज़",
  "a6.eng":"टी. डब्ल्यू. एंगेलमान",
  "a6.van":"कॉर्नेलियस वान नील",
  "a6.rub":"रूबेन और कामेन",
  "q7":"वर्णलेख पर एक वर्णक {d} cm चला जबकि विलायक {s} cm चला। उसका Rf ज्ञात कीजिए और वर्णक का नाम बताइए (कैरोटीन 0.95, ज़ैंथोफ़िल 0.71, पर्णहरित a 0.53, पर्णहरित b 0.42)।",
  "s7a":"Rf = वर्णक की चली दूरी ÷ विलायक की चली दूरी",
  "a7":"Rf = {x}: {p}",
  "name":"प्रकाश संश्लेषण और सीमाकारी कारक",
  "fsub":"दर उस कारक से तय होती है जो सबसे कम है: प्रकाश, CO₂ या तापमान",
  "idea":"हरी पत्तियाँ प्रकाश ऊर्जा से कार्बन डाइऑक्साइड और जल को ग्लूकोज़ और ऑक्सीजन में बदलती हैं; सबसे कम उपलब्ध कारक गति को सीमित करता है।",
  "p.L":"प्रकाश की तीव्रता","p.C":"हवा में CO₂","p.T":"तापमान",
  "ex.tomato":"🍅 ग्रीनहाउस में टमाटर","ex.pond":"🧪 जलीय पौधा और लैंप","ex.rice":"🌾 बादल वाले मानसून में धान का खेत","ex.house":"🪴 ठंडी खिड़की पर गमले का पौधा",
  "f.L":"प्रकाश","f.C":"कार्बन डाइऑक्साइड","f.T":"तापमान",
  "v.rate":"दर (अधिकतम का %)","v.lim":"सीमाकारी कारक","v.bub":"प्रति मिनट O₂ के बुलबुले",
  "t1":"प्रकाश {a} %, CO₂ {b} % और तापमान {c} % की अनुमति देते हैं: पौधा सबसे छोटे मान, {r} % पर काम करता है।",
  "t2":"{f} सीमाकारी कारक है: बाकी कारक बढ़ाने से प्रकाश संश्लेषण तेज़ नहीं होगा।",
  "t2max":"अभी कोई कारक सीमित नहीं कर रहा: तीनों अपने सर्वोत्तम स्तर पर हैं।",
  "t3.tomato":"पूछिए: कुछ ग्रीनहाउस किसान अंदर अतिरिक्त CO₂ क्यों छोड़ते हैं? (यहाँ CO₂ ही सीमाकारी कारक है।)",
  "t3.pond":"लैंप को दोगुनी दूरी पर ले जाइए: प्रकाश एक-चौथाई रह जाता है, इसलिए बुलबुले भी घट जाते हैं।",
  "t3.rice":"मानसून के बादल वाले हफ़्तों में प्रकाश कम मिलता है: पानी भरपूर होने पर भी धान धीरे बढ़ता है।",
  "t3.house":"ठंडी खिड़की पर तापमान पौधे को सीमित करता है: गर्म कमरा अधिक प्रकाश से ज़्यादा मदद करता है।",
  "t4":"पत्ती में बना ग्लूकोज़ मंड (स्टार्च) के रूप में जमा होता है; निकली O₂ वही ऑक्सीजन है जिसमें हम साँस लेते हैं।",
  "c.rate":"दर = {r} %","c.bub":"O₂: {b} बुलबुले/मिनट","c.lim":"सीमाकारी","c.xl":"प्रकाश की तीव्रता %","c.yl":"दर %",
  "q1":"बोर्ड पर: प्रकाश {L} %, CO₂ {C} %, तापमान {T} °C। दर क्या है, और कौन-सा कारक इसे सीमित करता है?",
  "s1a":"प्रकाश → {a} %, CO₂ → {b} %, तापमान → {c} %",
  "s1b":"दर = सबसे छोटा मान = {r} %",
  "a1":"{r} %, सीमाकारी कारक: {f}","a1max":"100 %: कोई कारक सीमित नहीं कर रहा",
  "q2":"जलीय पौधे से {d} cm दूर रखा लैंप प्रति मिनट {b} बुलबुले देता है (प्रकाश सीमाकारी है)। लैंप को {d2} cm पर ले जाया जाता है। अब लगभग कितने बुलबुले निकलेंगे?",
  "s2a":"दूरी × 2 → प्रकाश की तीव्रता ÷ 4 (यह 1/d² के अनुसार बदलती है)",
  "s2b":"{b} ÷ 4 = {n}",
  "a2":"प्रति मिनट लगभग {n} बुलबुले",
  "q3":"एक ग्रीनहाउस में प्रकाश और तापमान आदर्श हैं और CO₂ {c} % है, इसलिए दर अधिकतम की {r} % है। किसान CO₂ को 0.08 % कर देता है। दर कितने गुना तेज़ होगी?",
  "s3a":"CO₂ सीमाकारी कारक है, इसलिए दर CO₂ के साथ बदलती है",
  "s3b":"0.08 % पर CO₂ 100 % की अनुमति देती है",
  "a3":"लगभग {x} गुना तेज़",
  "q4":"एक पत्ती CO₂ के {n} अणु लेती है। वह ग्लूकोज़ के कितने और O₂ के कितने अणु बना सकती है?",
  "s4b":"ग्लूकोज़ = {n} ÷ 6 = {g}; O₂ = {n}",
  "a4":"{g} ग्लूकोज़, {n} O₂"
 },
 te:{
  "sw.set":"కాంతి పూర్తి ఎండలో {L} %, కార్బన్ డై ఆక్సైడ్ (ఆకులు తీసుకునే వాయువు) గాలిలో {C} %, ఉష్ణోగ్రత {T} °C","sw.idea":"<b>కిరణజన్య సంయోగక్రియ</b> అంటే మొక్క తన ఆహారాన్ని తానే తయారుచేసుకునే పద్ధతి: దాని ఆకులు <b>కాంతిని</b> వాడి కార్బన్ డై ఆక్సైడ్, నీటిని చక్కెరగా మారుస్తాయి, ఆక్సిజన్‌ను విడుదల చేస్తాయి.","sw.pig1":"ప్రయోగశాలలో నలిపిన పాలకూర ఆకుల చుక్కలను కాగితంపై పెడతారు, ఒక ద్రవం నెమ్మదిగా కాగితం పైకి ఎక్కుతుంది.","sw.pig2":"కాంతిని పట్టుకునే రంగు రసాయనాలను <b>వర్ణద్రవ్యాలు</b> అంటారు.","sw.pig3":"ద్రవం ఒక్కో వర్ణద్రవ్యాన్ని వేర్వేరు దూరం తీసుకెళ్తుంది, కాబట్టి అవి పట్టీలుగా విడిపోతాయి: నారింజ కెరోటిన్ అన్నిటికంటే పైకి, తర్వాత పసుపు జాంథోఫిల్, తర్వాత నీలి-ఆకుపచ్చ క్లోరోఫిల్ a, పసుపు-ఆకుపచ్చ క్లోరోఫిల్ b.","sw.pig4":"ఆకులు ఎక్కువగా <b>నీలి, ఎరుపు</b> కాంతిని పీల్చుకుంటాయని గ్రాఫ్ చూపిస్తుంది. ఆకుపచ్చ కాంతి తిరిగి వెళ్తుంది, అందుకే ఆకులు ఆకుపచ్చగా కనిపిస్తాయి.","sw.pigTry":"ప్రయత్నించండి: గీతల రేఖ కాగితం పైకి ఎక్కడం, రంగు పట్టీలు విడిపోవడం చూడండి.","sw.zoom":"మనం హరితరేణువు లోపలికి చూస్తాం, ఆకు కణంలో కిరణజన్య సంయోగక్రియ జరిగే చిన్న ఆకుపచ్చ భాగం. కాంతి {L} % వద్ద ఉంది.","sw.cyc":"కాంతి చిన్న ఆవేశ కణాలకు (<b>ఎలక్ట్రాన్లు</b>, నీలి చుక్కలు) శక్తి ఇస్తుంది. ఇక్కడ అవి ఒకే కాంతి గ్రాహకం (PS I) గుండా <b>చక్రంలా</b> తిరిగి వస్తాయి, నీటి చక్రంలా. దీనితో ATP (శక్తి వాహకం) మాత్రమే తయారవుతుంది: ఆక్సిజన్ రాదు, NADPH రాదు.","sw.noncyc":"కాంతి చిన్న ఆవేశ కణాలకు (<b>ఎలక్ట్రాన్లు</b>, నీలి చుక్కలు) శక్తి ఇస్తుంది, అవి మంటలార్పే వరుసలో బకెట్లలా ఒక గొలుసు వెంట అందించబడతాయి, రెండు కాంతి గ్రాహకాల (ముందు PS II, తర్వాత PS I) గుండా. వాటి స్థానం నింపడానికి నీరు విడిపోతుంది, దానితో మనం పీల్చే <b>ఆక్సిజన్</b> విడుదలవుతుంది.","sw.storeC":"శక్తి ATP అనే శక్తి \"బ్యాటరీ\" లో నిల్వ అవుతుంది, తర్వాత చక్కెర తయారీకి వాడతారు. ఈ అమరికలతో కిరణజన్య సంయోగక్రియ తన గరిష్ఠ వేగంలో <b>{r}</b> వద్ద జరుగుతుంది.","sw.storeN":"శక్తి ATP, NADPH అనే రెండు శక్తి \"బ్యాటరీల\" లో నిల్వ అవుతుంది, తర్వాత చక్కెర తయారీకి వాడతారు. ఈ అమరికలతో కిరణజన్య సంయోగక్రియ తన గరిష్ఠ వేగంలో <b>{r}</b> వద్ద జరుగుతుంది.","sw.tryZ":"ప్రయత్నించండి: కాంతి స్లైడర్‌ను తగ్గించి తక్కువ నీలి ఎలక్ట్రాన్లు కదలడం, రేటు పడిపోవడం చూడండి.","sw.s.tomato":"గ్రీన్‌హౌస్‌లో టమాటాలు పెరుగుతున్నాయి: {set}.","sw.s.pond":"ఒక నీటి మొక్క దీపం దగ్గర నీటిలో ఉంది: {set}.","sw.s.rice":"మబ్బులు కమ్మిన వర్షాకాలపు రోజున పొలంలో వరి పెరుగుతోంది: {set}.","sw.s.house":"ఒక ఇంటి మొక్క చల్లని కిటికీ దగ్గర ఉంది: {set}.","sw.s.other":"ఒక మొక్క పెరుగుతోంది: {set}.","sw.weak":"కాంతి, కార్బన్ డై ఆక్సైడ్, వెచ్చదనంలో <b>అన్నిటికంటే బలహీనమైనది</b> అనుమతించినంత వేగంగానే ఇది జరగగలదు.","sw.allow":"ఒక్కోటి అనుమతించేది: కాంతి {a}, కార్బన్ డై ఆక్సైడ్ {b}, ఉష్ణోగ్రత {c}, గరిష్ఠ వేగంలో.","sw.full":"మూడూ 100 % వద్ద ఉన్నాయి, కాబట్టి మొక్క పూర్తి వేగంతో పనిచేస్తుంది: <b>ఏదీ పరిమితం చేయడం లేదు</b>.","sw.lim":"అతి చిన్నది <b>{r}</b>, కాబట్టి అదే వేగం. {F} <b>పరిమితి కారకం</b>: మిగతా రెండింటిని పెంచినా లాభం లేదు.","sw.bub":"నీటి మొక్క నిమిషానికి సుమారు {b} ఆక్సిజన్ బుడగలు ఇస్తుంది.","sw.tryFull":"ప్రయత్నించండి: ఏదైనా స్లైడర్‌ను తగ్గించి దాని పట్టీపై బంగారు \"▲ {lim}\" గుర్తు రావడం చూడండి.","sw.tryLower":"ప్రయత్నించండి: {f} స్లైడర్‌ను తగ్గించి బంగారు \"▲ {lim}\" గుర్తు మరో పట్టీకి వెళ్లడం చూడండి.","sw.tryRaise":"ప్రయత్నించండి: {f} స్లైడర్‌ను పెంచి బంగారు \"▲ {lim}\" గుర్తు మరో పట్టీకి వెళ్లడం చూడండి.",
  "g1t1":"ఆకులో పిండిపదార్థ పరీక్ష (ఉపాధ్యాయుల ప్రదర్శన): పిండిపదార్థం ఖర్చయ్యేలా మొక్కను రెండు రోజులు చీకటిలో ఉంచండి, ఒక ఆకులో కొంత భాగాన్ని నల్ల కాగితంతో కప్పి ఎండలో ఉంచండి, తర్వాత ఆకును నీటిలో, నీటి తొట్టిలో ఆల్కహాల్‌లో మరిగించి పత్రహరితాన్ని తొలగించి అయోడిన్ వేయండి. వెలుతురు పొందిన భాగం మాత్రమే నీలి-నలుపు అవుతుంది: పిండిపదార్థం తయారీకి కాంతి అవసరం.","g1q":"ఒక మొక్కను 2 రోజులు చీకటిలో ఉంచి, తర్వాత ఒక ఆకులో సగాన్ని నల్ల కాగితంతో కప్పి {h} గంటలు ఎండలో ఉంచారు. ఉపాధ్యాయులు పత్రహరితం తొలగించి అయోడిన్ వేస్తే ఏ భాగం నీలి-నలుపు అవుతుంది, ఎందుకు?","g1s1":"చీకటిలో మొక్క నిల్వ ఉన్న పిండిపదార్థాన్ని వాడేసింది","g1s2":"కప్పని సగానికి మాత్రమే కాంతి అందింది, కాబట్టి అదే కొత్త పిండిపదార్థం తయారుచేసింది","g1a":"కప్పని భాగం: కిరణజన్య సంయోగక్రియకు కాంతి అవసరం",
  "ex.thylakoid":"⚡ హరితరేణువులో కాంతి చర్యలు (Z-పథకం)",
  "ex.cyclic":"🔁 అవర్ణిక పటలికల్లో చక్రీయ కాంతి ఫాస్ఫారిలేషన్",
  "ex.pigment":"🌈 కాగితపు క్రొమటోగ్రఫీతో ఆకు వర్ణద్రవ్యాలు",
  "t3.thylakoid":"అచక్రీయ కాంతి ఫాస్ఫారిలేషన్: కాంతి PS II (P680)ని ఉత్తేజపరుస్తుంది; దాని ఎలక్ట్రాన్లు రవాణా వ్యవస్థ ద్వారా PS I (P700)కి వెళ్ళి, మళ్ళీ ఉత్తేజితమై చివరికి N⁠A⁠D⁠P⁺ను N⁠A⁠D⁠P⁠Hగా క్షయకరణం చేస్తాయి. PS II వద్ద నీటి విచ్ఛిత్తి కోల్పోయిన ఎలక్ట్రాన్లను భర్తీ చేసి O₂ విడుదల చేస్తుంది. ఏ.టి.పి., N⁠A⁠D⁠P⁠H అవర్ణికలోని కాల్విన్ వలయానికి వెళ్తాయి.",
  "t3.cyclic":"చక్రీయ కాంతి ఫాస్ఫారిలేషన్‌లో PS I మాత్రమే పని చేస్తుంది (680 nm కంటే ఎక్కువ కాంతి, అవర్ణిక పటలికల్లో): ఉత్తేజిత ఎలక్ట్రాన్లు సైటోక్రోమ్ సంక్లిష్టం ద్వారా PS Iకి తిరిగి వస్తాయి. ప్రోటాన్లు ఇంకా పంపు అవుతాయి కాబట్టి ఏ.టి.పి. ఏర్పడుతుంది, కానీ N⁠A⁠D⁠P⁠H, O₂ రావు.",
  "t3.pigment":"అడగండి: ఆకులు ఆకుపచ్చగా ఎందుకు కనిపిస్తాయి? (పత్రహరితాలు నీలి, ఎరుపు కాంతిని శోషించి ఆకుపచ్చను పరావర్తనం చేస్తాయి.) పాలకూరను ఎసిటోన్‌లో నూరి కాగితంపై చుక్క పెట్టి ద్రావణి పైకి ఎక్కనివ్వండి: వర్ణద్రవ్యాలు ఎంత దూరం వెళ్తాయో దాన్ని బట్టి విడిపోతాయి.",
  "t5":"కాంతి చర్యలు (థైలకాయిడ్‌లలో): PS I, PS II కాంతి గ్రాహక సంక్లిష్టాలు కాంతిని పట్టుకుంటాయి; PS II ల్యూమెన్ వైపు నీటి కాంతి విశ్లేషణ జరుగుతుంది (2H₂O → 4H⁺ + O₂ + 4e⁻); ఎలక్ట్రాన్లు PS II → ప్లాస్టోక్వినోన్ → సైటోక్రోమ్ b₆f → ప్లాస్టోసయనిన్ → PS I → ఫెర్రిడాక్సిన్ → N⁠A⁠D⁠P రిడక్టేజ్ వరకు ప్రవహిస్తాయి (Z-పథకం); ఉత్పన్నాలు ఏ.టి.పి., N⁠A⁠D⁠P⁠H.",
  "t6":"రసాయన ద్రవాభిసరణ పరికల్పన: నీటి విచ్ఛిత్తి, సైటోక్రోమ్ సంక్లిష్టపు పంపింగ్ ల్యూమెన్‌ను H⁺తో నింపుతాయి; N⁠A⁠D⁠P క్షయకరణం అవర్ణికలోని H⁺ను వాడుతుంది. ఈ ప్రోటాన్ ప్రవణత H⁺ను ఏ.టి.పి. సింథేజ్ CF₀ మార్గం ద్వారా వెనక్కి పంపుతుంది, దాని CF₁ భాగం ఏ.డి.పి. + Pi నుండి ఏ.టి.పి. తయారు చేస్తుంది.",
  "t7":"తొలి ప్రయోగాలు: పుదీనా మొక్క కొవ్వొత్తికి, ఎలుకకు గాలిని శుద్ధి చేస్తుందని ప్రీస్ట్లీ (1770) చూశాడు; సూర్యకాంతి, ఆకుపచ్చ భాగాలు అవసరమని ఇంజెన్‌హౌజ్ చూపాడు; ఎంగెల్‌మన్ బాక్టీరియా క్లాడోఫోరాపై నీలి, ఎరుపు కాంతిలో గుమిగూడాయి (మొదటి క్రియా వర్ణపటం); O₂ నీటి నుండి వస్తుందని వాన్ నీల్ ప్రతిపాదించాడు (ఊదా బాక్టీరియాలో H₂S నుండి గంధకం వస్తుంది); రూబెన్, కామెన్ బరువైన ఆక్సిజన్ ¹⁸Oతో దాన్ని నిరూపించారు.",
  "t8":"వర్ణద్రవ్యాలు: పత్రహరితం a (నీలి-ఆకుపచ్చ, ముఖ్య వర్ణద్రవ్యం, చర్యా కేంద్రం), పత్రహరితం b (పసుపు-ఆకుపచ్చ), జాంథోఫిల్‌లు (పసుపు), కెరోటినాయిడ్‌లు (పసుపు-నారింజ) వాడే కాంతి పరిధిని పెంచి పత్రహరితాన్ని రక్షించే సహాయక వర్ణద్రవ్యాలు. ఎక్కువ కిరణజన్య సంయోగక్రియ నీలి, ఎరుపు కాంతిలో జరుగుతుంది.",
  "c.carot":"కెరోటిన్",
  "c.xanth":"జాంథోఫిల్",
  "c.chla":"పత్రహరితం a",
  "c.chlb":"పత్రహరితం b",
  "c.front":"ద్రావణి ముందుభాగం",
  "c.origin":"సారపు చుక్క",
  "c.abs":"శోషణ, క్రియా వర్ణపటాలు",
  "c.action":"క్రియా వర్ణపటం",
  "c.rf":"Rf = వర్ణద్రవ్యం దూరం ÷ ద్రావణి దూరం",
  "c.stroma":"అవర్ణిక",
  "c.lumen":"ల్యూమెన్ (థైలకాయిడ్ లోపల)",
  "c.red":"రిడక్టేజ్",
  "c.cyt":"సైటోక్రోమ్ b₆f",
  "c.atps":"ఏ.టి.పి. సింథేజ్",
  "c.cycl":"చక్రీయ: PS I మాత్రమే → ఏ.టి.పి.",
  "c.noncyc":"అచక్రీయ: PS II → PS I → ఏ.టి.పి. + N⁠A⁠D⁠P⁠H",
  "c.lrate":"రేటు {r} %",
  "q5":"కాంతి చర్యల్లో నీటి విచ్ఛిత్తి నుండి {e} ఎలక్ట్రాన్లు PS IIకి చేరుతాయి. ఎన్ని O₂ అణువులు విడుదలవుతాయి?",
  "a5":"{x} O₂ (నీటి నుండి; {h} H⁺ ల్యూమెన్‌లోకి)",
  "q6.pri":"ఒక శాస్త్రవేత్త గంట జాడీలో పుదీనా మొక్కతో పాటు కొవ్వొత్తి, ఎలుకను ఉంచాడు, అవి బతికాయి. అతనెవరు, ఏమి చూపాడు?",
  "q6.ing":"ఆకుపచ్చ భాగాలపై చిన్న బుడగలు ఎండలోనే ఏర్పడతాయి, చీకటిలో కాదని ఒక శాస్త్రవేత్త చూపాడు. ఎవరు?",
  "q6.eng":"ఒక శాస్త్రవేత్త ఆకుపచ్చ శైవలంపై వర్ణపటాన్ని పడేసి, వాయుసహిత బాక్టీరియా నీలి, ఎరుపు కాంతిలో గుమిగూడటం చూశాడు. ఎవరు?",
  "q6.van":"ఊదా, ఆకుపచ్చ బాక్టీరియాను అధ్యయనం చేసిన ఒక శాస్త్రవేత్త మొక్కల O₂ నీటి నుండి వస్తుంది, CO₂ నుండి కాదు అన్నాడు. ఎవరు?",
  "q6.rub":"విడుదలయ్యే O₂ నీటి నుండి వస్తుందని శాస్త్రవేత్తలు బరువైన ఐసోటోప్ ¹⁸Oతో నిరూపించారు. ఎవరు?",
  "s6a":"ప్రయోగాన్ని దాని సంవత్సరం, ఫలితంతో జతపరచండి",
  "s6.pri":"1770: మంట లేదా శ్వాసతో చెడిన గాలిని మొక్కలు శుద్ధి చేస్తాయి",
  "s6.ing":"1779: సూర్యకాంతి, ఆకుపచ్చ భాగాలు అవసరం",
  "s6.eng":"1882: మొదటి క్రియా వర్ణపటం",
  "s6.van":"1931: H₂O హైడ్రోజన్ దాత",
  "s6.rub":"1941: నీటిలోని ¹⁸O, O₂లో కనిపిస్తుంది",
  "a6.pri":"జోసెఫ్ ప్రీస్ట్లీ",
  "a6.ing":"జాన్ ఇంజెన్‌హౌజ్",
  "a6.eng":"టి. డబ్ల్యు. ఎంగెల్‌మన్",
  "a6.van":"కార్నీలియస్ వాన్ నీల్",
  "a6.rub":"రూబెన్, కామెన్",
  "q7":"క్రొమటోగ్రామ్‌పై ఒక వర్ణద్రవ్యం {d} cm, ద్రావణి {s} cm కదిలాయి. దాని Rf కనుక్కొని వర్ణద్రవ్యం పేరు చెప్పండి (కెరోటిన్ 0.95, జాంథోఫిల్ 0.71, పత్రహరితం a 0.53, పత్రహరితం b 0.42).",
  "s7a":"Rf = వర్ణద్రవ్యం కదిలిన దూరం ÷ ద్రావణి కదిలిన దూరం",
  "a7":"Rf = {x}: {p}",
  "name":"కిరణజన్య సంయోగక్రియ, పరిమితి కారకాలు",
  "fsub":"అతి తక్కువగా ఉన్న కారకమే రేటును నిర్ణయిస్తుంది: కాంతి, CO₂ లేదా ఉష్ణోగ్రత",
  "idea":"ఆకుపచ్చ ఆకులు కాంతి శక్తితో కార్బన్ డై ఆక్సైడ్, నీటిని గ్లూకోజ్, ఆక్సిజన్‌గా మారుస్తాయి; అతి తక్కువగా ఉన్న కారకం వేగాన్ని పరిమితం చేస్తుంది.",
  "p.L":"కాంతి తీవ్రత","p.C":"గాలిలో CO₂","p.T":"ఉష్ణోగ్రత",
  "ex.tomato":"🍅 గ్రీన్‌హౌస్ టమాటాలు","ex.pond":"🧪 నీటి మొక్క, దీపం","ex.rice":"🌾 మేఘావృత వర్షాకాలంలో వరి పొలం","ex.house":"🪴 చల్లని కిటికీ వద్ద కుండీ మొక్క",
  "f.L":"కాంతి","f.C":"కార్బన్ డై ఆక్సైడ్","f.T":"ఉష్ణోగ్రత",
  "v.rate":"రేటు (గరిష్ఠంలో %)","v.lim":"పరిమితి కారకం","v.bub":"నిమిషానికి O₂ బుడగలు",
  "t1":"కాంతి {a} %, CO₂ {b} %, ఉష్ణోగ్రత {c} % వరకు అనుమతిస్తాయి: మొక్క అతి చిన్న విలువ {r} % వద్ద పని చేస్తుంది.",
  "t2":"{f} పరిమితి కారకం: మిగతావాటిని పెంచినా కిరణజన్య సంయోగక్రియ వేగం పెరగదు.",
  "t2max":"ఇప్పుడు ఏ కారకమూ పరిమితం చేయడం లేదు: మూడూ ఉత్తమ స్థాయిలో ఉన్నాయి.",
  "t3.tomato":"అడగండి: కొందరు గ్రీన్‌హౌస్ రైతులు లోపల అదనపు CO₂ ఎందుకు వదులుతారు? (ఇక్కడ CO₂ యే పరిమితి కారకం.)",
  "t3.pond":"దీపాన్ని రెట్టింపు దూరం జరపండి: కాంతి నాలుగో వంతు అవుతుంది, కాబట్టి బుడగలు కూడా తగ్గుతాయి.",
  "t3.rice":"వర్షాకాలంలో మేఘావృత వారాల్లో కాంతి తక్కువ: నీరు పుష్కలంగా ఉన్నా వరి నెమ్మదిగా పెరుగుతుంది.",
  "t3.house":"చల్లని కిటికీ వద్ద ఉష్ణోగ్రత మొక్కను పరిమితం చేస్తుంది: అదనపు కాంతి కంటే వెచ్చని గది ఎక్కువ మేలు చేస్తుంది.",
  "t4":"ఆకులో తయారైన గ్లూకోజ్ పిండిపదార్థంగా నిల్వ ఉంటుంది; విడుదలైన O₂ నే మనం పీలుస్తాం.",
  "c.rate":"రేటు = {r} %","c.bub":"O₂: {b} బుడగలు/నిమి","c.lim":"పరిమితి","c.xl":"కాంతి తీవ్రత %","c.yl":"రేటు %",
  "q1":"బోర్డుపై: కాంతి {L} %, CO₂ {C} %, ఉష్ణోగ్రత {T} °C. రేటు ఎంత, దాన్ని పరిమితం చేసే కారకం ఏది?",
  "s1a":"కాంతి → {a} %, CO₂ → {b} %, ఉష్ణోగ్రత → {c} %",
  "s1b":"రేటు = అతి చిన్న విలువ = {r} %",
  "a1":"{r} %, పరిమితి కారకం: {f}","a1max":"100 %: ఏ కారకమూ పరిమితం చేయడం లేదు",
  "q2":"నీటి మొక్కకు {d} cm దూరంలో ఉన్న దీపం వల్ల నిమిషానికి {b} బుడగలు వస్తాయి (కాంతి పరిమితి కారకం). దీపాన్ని {d2} cm కు జరిపారు. ఇప్పుడు సుమారు ఎన్ని బుడగలు?",
  "s2a":"దూరం × 2 → కాంతి తీవ్రత ÷ 4 (ఇది 1/d² ప్రకారం మారుతుంది)",
  "s2b":"{b} ÷ 4 = {n}",
  "a2":"నిమిషానికి సుమారు {n} బుడగలు",
  "q3":"ఒక గ్రీన్‌హౌస్‌లో కాంతి, ఉష్ణోగ్రత అనుకూలంగా ఉన్నాయి, CO₂ {c} %, కాబట్టి రేటు గరిష్ఠంలో {r} %. రైతు CO₂ ను 0.08 % కు పెంచాడు. రేటు ఎన్ని రెట్లు పెరుగుతుంది?",
  "s3a":"CO₂ పరిమితి కారకం, కాబట్టి రేటు CO₂ తో పాటు మారుతుంది",
  "s3b":"0.08 % వద్ద CO₂ 100 % వరకు అనుమతిస్తుంది",
  "a3":"సుమారు {x} రెట్లు వేగంగా",
  "q4":"ఒక ఆకు CO₂ యొక్క {n} అణువులను తీసుకుంటుంది. అది ఎన్ని గ్లూకోజ్ అణువులు, ఎన్ని O₂ అణువులు తయారు చేయగలదు?",
  "s4b":"గ్లూకోజ్ = {n} ÷ 6 = {g}; O₂ = {n}",
  "a4":"{g} గ్లూకోజ్, {n} O₂"
 },
 ta:{
  "sw.set":"ஒளி முழு வெயிலில் {L} %, கார்பன் டைஆக்சைடு (இலைகள் எடுக்கும் வாயு) காற்றில் {C} %, வெப்பநிலை {T} °C","sw.idea":"<b>ஒளிச்சேர்க்கை</b> என்பது தாவரம் தன் உணவைத் தானே தயாரிக்கும் முறை: அதன் இலைகள் <b>ஒளியைப்</b> பயன்படுத்தி கார்பன் டைஆக்சைடையும் நீரையும் சர்க்கரையாக மாற்றி, ஆக்சிஜனை வெளியிடுகின்றன.","sw.pig1":"ஆய்வகத்தில் நசுக்கிய பசலைக் கீரை இலைகளின் துளிகள் தாளில் வைக்கப்படுகின்றன, ஒரு திரவம் மெதுவாகத் தாளில் மேலேறுகிறது.","sw.pig2":"ஒளியைப் பிடிக்கும் வண்ண வேதிப்பொருள்கள் <b>நிறமிகள்</b> எனப்படுகின்றன.","sw.pig3":"திரவம் ஒவ்வொரு நிறமியையும் வெவ்வேறு தூரம் கொண்டு செல்கிறது, எனவே அவை பட்டைகளாகப் பிரிகின்றன: ஆரஞ்சு கரோட்டின் மிக உயரே, பிறகு மஞ்சள் சாந்தோஃபில், பிறகு நீலப்பச்சை குளோரோஃபில் a, மஞ்சள்பச்சை குளோரோஃபில் b.","sw.pig4":"இலைகள் பெரும்பாலும் <b>நீல, சிவப்பு</b> ஒளியை உறிஞ்சுகின்றன என்று வரைபடம் காட்டுகிறது. பச்சை ஒளி திரும்பி விடுகிறது, அதனால்தான் இலைகள் பச்சையாகத் தெரிகின்றன.","sw.pigTry":"முயன்று பாருங்கள்: புள்ளிக்கோடு தாளில் மேலேறுவதையும் வண்ணப் பட்டைகள் பிரிவதையும் பாருங்கள்.","sw.zoom":"நாம் பசுங்கணிகத்தின் உள்ளே பார்க்கிறோம், இலைச் செல்லில் ஒளிச்சேர்க்கை நடக்கும் சிறு பச்சைப் பகுதி. ஒளி {L} % இல் உள்ளது.","sw.cyc":"ஒளி சிறு மின்சுமைத் துகள்களுக்கு (<b>எலக்ட்ரான்கள்</b>, நீலப் புள்ளிகள்) ஆற்றல் தருகிறது. இங்கே அவை ஒரே ஒளிப் பிடிப்பான் (PS I) வழியாகச் <b>சுற்றி</b> மீண்டும் வருகின்றன, நீர்ச்சக்கரம் போல. இது ATP (ஆற்றல் கடத்தி) மட்டுமே தருகிறது: ஆக்சிஜனும் இல்லை, NADPH உம் இல்லை.","sw.noncyc":"ஒளி சிறு மின்சுமைத் துகள்களுக்கு (<b>எலக்ட்ரான்கள்</b>, நீலப் புள்ளிகள்) ஆற்றல் தருகிறது, அவை தீயணைக்கும் வரிசையில் வாளிகள் போல ஒரு சங்கிலி வழியே கடத்தப்படுகின்றன, இரண்டு ஒளிப் பிடிப்பான்கள் (முதலில் PS II, பிறகு PS I) வழியாக. அவற்றின் இடத்தை நிரப்ப நீர் பிளக்கப்படுகிறது, அது நாம் சுவாசிக்கும் <b>ஆக்சிஜனை</b> வெளியிடுகிறது.","sw.storeC":"ஆற்றல் ATP என்ற ஆற்றல் \"மின்கலத்தில்\" சேமிக்கப்படுகிறது, பின்னர் சர்க்கரை உருவாக்கப் பயன்படுகிறது. இந்த அமைப்புகளில் ஒளிச்சேர்க்கை தன் உச்ச வேகத்தில் <b>{r}</b> இல் நடக்கிறது.","sw.storeN":"ஆற்றல் ATP, NADPH என்ற இரண்டு ஆற்றல் \"மின்கலங்களில்\" சேமிக்கப்படுகிறது, பின்னர் சர்க்கரை உருவாக்கப் பயன்படுகிறது. இந்த அமைப்புகளில் ஒளிச்சேர்க்கை தன் உச்ச வேகத்தில் <b>{r}</b> இல் நடக்கிறது.","sw.tryZ":"முயன்று பாருங்கள்: ஒளி நகர்த்தியைக் குறைத்து, குறைவான நீல எலக்ட்ரான்கள் நகர்வதையும் வீதம் குறைவதையும் பாருங்கள்.","sw.s.tomato":"பசுமைக்குடிலில் தக்காளி வளர்கிறது: {set}.","sw.s.pond":"ஒரு நீர்த்தாவரம் விளக்கின் அருகே நீரில் உள்ளது: {set}.","sw.s.rice":"மேகமூட்டமான பருவமழை நாளில் வயலில் நெல் வளர்கிறது: {set}.","sw.s.house":"ஒரு வீட்டுச் செடி குளிர்ந்த சன்னலில் உள்ளது: {set}.","sw.s.other":"ஒரு தாவரம் வளர்கிறது: {set}.","sw.weak":"ஒளி, கார்பன் டைஆக்சைடு, வெப்பம் ஆகியவற்றில் <b>மிகப் பலவீனமானது</b> அனுமதிக்கும் வேகத்தில் மட்டுமே இது நடக்க முடியும்.","sw.allow":"ஒவ்வொன்றும் அனுமதிப்பது: ஒளி {a}, கார்பன் டைஆக்சைடு {b}, வெப்பநிலை {c}, உச்ச வேகத்தில்.","sw.full":"மூன்றும் 100 % இல் உள்ளன, எனவே தாவரம் முழு வேகத்தில் வேலை செய்கிறது: <b>எதுவும் கட்டுப்படுத்தவில்லை</b>.","sw.lim":"மிகச் சிறியது <b>{r}</b>, எனவே அதுவே வேகம். {F} தான் <b>கட்டுப்படுத்தும் காரணி</b>: மற்ற இரண்டையும் உயர்த்தினால் பயனில்லை.","sw.bub":"நீர்த்தாவரம் நிமிடத்துக்குச் சுமார் {b} ஆக்சிஜன் குமிழ்களைத் தருகிறது.","sw.tryFull":"முயன்று பாருங்கள்: எந்த நகர்த்தியையாவது குறைத்து, அதன் பட்டையில் தங்க \"▲ {lim}\" குறி தோன்றுவதைப் பாருங்கள்.","sw.tryLower":"முயன்று பாருங்கள்: {f} நகர்த்தியைக் குறைத்து, தங்க \"▲ {lim}\" குறி வேறொரு பட்டைக்கு நகர்வதைப் பாருங்கள்.","sw.tryRaise":"முயன்று பாருங்கள்: {f} நகர்த்தியை உயர்த்தி, தங்க \"▲ {lim}\" குறி வேறொரு பட்டைக்கு நகர்வதைப் பாருங்கள்.",
  "g1t1":"இலையில் ஸ்டார்ச் சோதனை (ஆசிரியர் செய்துகாட்டல்): ஸ்டார்ச் தீர்ந்துபோகத் தாவரத்தை இரண்டு நாள் இருட்டில் வையுங்கள், ஒரு இலையின் ஒரு பகுதியைக் கருப்புக் காகிதத்தால் மூடி வெயிலில் வையுங்கள், பின் இலையை நீரிலும் நீர்த்தொட்டியில் ஆல்கஹாலிலும் கொதிக்கவைத்து பச்சையத்தை நீக்கி அயோடின் சேருங்கள். ஒளி பெற்ற பகுதி மட்டும் நீல-கருப்பாகும்: ஸ்டார்ச் உருவாக ஒளி தேவை.","g1q":"ஒரு தாவரம் 2 நாள் இருட்டில் வைக்கப்பட்டு, பின் ஒரு இலையின் பாதி கருப்புக் காகிதத்தால் மூடப்பட்டு {h} மணிநேரம் வெயிலில் வைக்கப்படுகிறது. ஆசிரியர் பச்சையத்தை நீக்கி அயோடின் சேர்த்தால் எந்தப் பகுதி நீல-கருப்பாகும், ஏன்?","g1s1":"இருட்டில் தாவரம் சேமித்த ஸ்டார்ச்சைப் பயன்படுத்திவிட்டது","g1s2":"மூடாத பாதிக்கு மட்டுமே ஒளி கிடைத்தது, அதுவே புதிய ஸ்டார்ச் உருவாக்கியது","g1a":"மூடாத பகுதி: ஒளிச்சேர்க்கைக்கு ஒளி தேவை",
  "ex.thylakoid":"⚡ பசுங்கணிகத்தில் ஒளி வினைகள் (Z-திட்டம்)",
  "ex.cyclic":"🔁 ஸ்ட்ரோமா தட்டுகளில் சுழல் ஒளி பாஸ்பரிகரணம்",
  "ex.pigment":"🌈 தாள் வண்ணப்பிரிகையால் இலை நிறமிகள்",
  "t3.thylakoid":"சுழலா ஒளி பாஸ்பரிகரணம்: ஒளி PS II (P680) ஐத் தூண்டுகிறது; அதன் எலக்ட்ரான்கள் கடத்து சங்கிலி வழியாக PS I (P700) ஐ அடைந்து, மீண்டும் தூண்டப்பட்டு இறுதியில் N⁠A⁠D⁠P⁺ ஐ N⁠A⁠D⁠P⁠H ஆக ஒடுக்குகின்றன. PS II இல் நீர்ப் பிளவு இழந்த எலக்ட்ரான்களை ஈடுசெய்து O₂ ஐ வெளியிடுகிறது. ஏ.டி.பி.யும் N⁠A⁠D⁠P⁠H உம் ஸ்ட்ரோமாவில் கால்வின் சுழற்சிக்குச் செல்கின்றன.",
  "t3.cyclic":"சுழல் ஒளி பாஸ்பரிகரணத்தில் PS I மட்டும் செயல்படுகிறது (680 nm க்கு மேற்பட்ட ஒளி, ஸ்ட்ரோமா தட்டுகளில்): தூண்டப்பட்ட எலக்ட்ரான்கள் சைட்டோகுரோம் கூட்டமைப்பு வழியாக PS I க்குத் திரும்புகின்றன. புரோட்டான்கள் இன்னும் இறைக்கப்படுவதால் ஏ.டி.பி. உருவாகிறது, ஆனால் N⁠A⁠D⁠P⁠H, O₂ இல்லை.",
  "t3.pigment":"கேளுங்கள்: இலைகள் ஏன் பச்சையாகத் தெரிகின்றன? (பச்சையங்கள் நீல, சிவப்பு ஒளியை உறிஞ்சி பச்சையைப் பிரதிபலிக்கின்றன.) பசலைக்கீரையை அசிட்டோனில் அரைத்துத் தாளில் புள்ளி வைத்து கரைப்பானை ஏற விடுங்கள்: நிறமிகள் எவ்வளவு தூரம் செல்கின்றன என்பதைப் பொறுத்துப் பிரிகின்றன.",
  "t5":"ஒளி வினைகள் (தைலக்காய்டுகளில்): PS I, PS II இன் ஒளி அறுவடைக் கூட்டமைப்புகள் ஒளியைப் பிடிக்கின்றன; PS II இன் லூமென் பக்கம் நீர் ஒளிப்பகுப்பு அடைகிறது (2H₂O → 4H⁺ + O₂ + 4e⁻); எலக்ட்ரான்கள் PS II → பிளாஸ்டோகுயினோன் → சைட்டோகுரோம் b₆f → பிளாஸ்டோசயனின் → PS I → ஃபெரிடாக்சின் → N⁠A⁠D⁠P ரிடக்டேஸ் வழியே பாய்கின்றன (Z-திட்டம்); விளைபொருள்கள் ஏ.டி.பி., N⁠A⁠D⁠P⁠H.",
  "t6":"வேதிச் சவ்வூடுபரவல் கோட்பாடு: நீர்ப் பிளவும் சைட்டோகுரோம் கூட்டமைப்பின் இறைப்பும் லூமெனை H⁺ ஆல் நிரப்புகின்றன; N⁠A⁠D⁠P ஒடுக்கம் ஸ்ட்ரோமாவின் H⁺ ஐப் பயன்படுத்துகிறது. இந்தப் புரோட்டான் சரிவு H⁺ ஐ ஏ.டி.பி. சின்தேஸின் CF₀ வாயில் வழியே திருப்பி அனுப்புகிறது, அதன் CF₁ பகுதி ஏ.டி.பி. + Pi இலிருந்து ஏ.டி.பி. தயாரிக்கிறது.",
  "t7":"தொடக்க ஆய்வுகள்: புதினாச் செடி மெழுகுவர்த்திக்கும் எலிக்கும் காற்றைத் தூய்மையாக்குவதை பிரீஸ்ட்லி (1770) கண்டார்; சூரிய ஒளியும் பச்சைப் பகுதிகளும் தேவை என இன்ஜென்ஹவுஸ் காட்டினார்; எங்கல்மானின் பாக்டீரியா கிளாடோஃபோராவின் மேல் நீல, சிவப்பு ஒளியில் கூடின (முதல் செயல் நிறமாலை); O₂ நீரிலிருந்து வருகிறது என வான் நீல் முன்மொழிந்தார் (ஊதா பாக்டீரியாவில் H₂S இலிருந்து கந்தகம்); ரூபென், காமென் கன ஆக்சிஜன் ¹⁸O மூலம் அதை நிரூபித்தனர்.",
  "t8":"நிறமிகள்: பச்சையம் a (நீலப்பச்சை, முதன்மை நிறமி, வினை மையம்), பச்சையம் b (மஞ்சள்-பச்சை), சாந்தோஃபில்கள் (மஞ்சள்), கரோட்டினாய்டுகள் (மஞ்சள்-ஆரஞ்சு) பயன்படும் ஒளி வரம்பை விரித்துப் பச்சையத்தைக் காக்கும் துணை நிறமிகள். பெரும்பாலான ஒளிச்சேர்க்கை நீல, சிவப்பு ஒளியில் நடக்கிறது.",
  "c.carot":"கரோட்டின்",
  "c.xanth":"சாந்தோஃபில்",
  "c.chla":"பச்சையம் a",
  "c.chlb":"பச்சையம் b",
  "c.front":"கரைப்பான் முன்முனை",
  "c.origin":"சாற்றுப் புள்ளி",
  "c.abs":"உறிஞ்சல், செயல் நிறமாலை",
  "c.action":"செயல் நிறமாலை",
  "c.rf":"Rf = நிறமி தூரம் ÷ கரைப்பான் தூரம்",
  "c.stroma":"ஸ்ட்ரோமா",
  "c.lumen":"லூமென் (தைலக்காய்டின் உள்ளே)",
  "c.red":"ரிடக்டேஸ்",
  "c.cyt":"சைட்டோகுரோம் b₆f",
  "c.atps":"ஏ.டி.பி. சின்தேஸ்",
  "c.cycl":"சுழல்: PS I மட்டும் → ஏ.டி.பி.",
  "c.noncyc":"சுழலா: PS II → PS I → ஏ.டி.பி. + N⁠A⁠D⁠P⁠H",
  "c.lrate":"வேகம் {r} %",
  "q5":"ஒளி வினைகளில் நீர்ப் பிளவிலிருந்து {e} எலக்ட்ரான்கள் PS II ஐ அடைகின்றன. எத்தனை O₂ மூலக்கூறுகள் வெளியாகின்றன?",
  "a5":"{x} O₂ (நீரிலிருந்து; {h} H⁺ லூமெனுக்குள்)",
  "q6.pri":"ஒரு அறிவியலாளர் மணி ஜாடியில் புதினாச் செடியுடன் மெழுகுவர்த்தியையும் எலியையும் வைத்தார், அவை உயிர் பிழைத்தன. அவர் யார், அது எதைக் காட்டியது?",
  "q6.ing":"பச்சைப் பகுதிகளில் சிறு குமிழ்கள் வெயிலில் மட்டுமே தோன்றுகின்றன, இருட்டில் இல்லை என ஒரு அறிவியலாளர் காட்டினார். யார்?",
  "q6.eng":"ஒரு அறிவியலாளர் பச்சைப் பாசியின் மேல் நிறமாலையை விழச் செய்து, காற்றுவாழ் பாக்டீரியா நீல, சிவப்பு ஒளியில் கூடுவதைக் கண்டார். யார்?",
  "q6.van":"ஊதா, பச்சை பாக்டீரியாவை ஆய்ந்த ஒரு அறிவியலாளர் தாவரங்களின் O₂ நீரிலிருந்து வருகிறது, CO₂ இலிருந்து அல்ல என்றார். யார்?",
  "q6.rub":"வெளியாகும் O₂ நீரிலிருந்து வருகிறது என அறிவியலாளர்கள் கன ஐசோடோப்பு ¹⁸O மூலம் நிரூபித்தனர். யார்?",
  "s6a":"ஆய்வை அதன் ஆண்டு, கண்டுபிடிப்புடன் பொருத்துக",
  "s6.pri":"1770: எரிதல் அல்லது சுவாசத்தால் கெட்ட காற்றைத் தாவரங்கள் தூய்மையாக்குகின்றன",
  "s6.ing":"1779: சூரிய ஒளியும் பச்சைப் பகுதிகளும் தேவை",
  "s6.eng":"1882: முதல் செயல் நிறமாலை",
  "s6.van":"1931: H₂O ஹைட்ரஜன் வழங்கி",
  "s6.rub":"1941: நீரின் ¹⁸O, O₂ இல் தோன்றுகிறது",
  "a6.pri":"ஜோசப் பிரீஸ்ட்லி",
  "a6.ing":"ஜான் இன்ஜென்ஹவுஸ்",
  "a6.eng":"டி. டபிள்யூ. எங்கல்மான்",
  "a6.van":"கார்னீலியஸ் வான் நீல்",
  "a6.rub":"ரூபென், காமென்",
  "q7":"ஒரு வண்ணப்பிரிகைத் தாளில் ஒரு நிறமி {d} cm, கரைப்பான் {s} cm நகர்ந்தன. அதன் Rf ஐக் கண்டு நிறமியின் பெயரைக் கூறுக (கரோட்டின் 0.95, சாந்தோஃபில் 0.71, பச்சையம் a 0.53, பச்சையம் b 0.42).",
  "s7a":"Rf = நிறமி நகர்ந்த தூரம் ÷ கரைப்பான் நகர்ந்த தூரம்",
  "a7":"Rf = {x}: {p}",
  "name":"ஒளிச்சேர்க்கை மற்றும் கட்டுப்படுத்தும் காரணிகள்",
  "fsub":"மிகக் குறைவாக உள்ள காரணியே வீதத்தைத் தீர்மானிக்கிறது: ஒளி, CO₂ அல்லது வெப்பநிலை",
  "idea":"பச்சை இலைகள் ஒளி ஆற்றலைக் கொண்டு கார்பன் டைஆக்சைடையும் நீரையும் குளுக்கோஸ், ஆக்சிஜனாக மாற்றுகின்றன; மிகக் குறைவான காரணி வேகத்தைக் கட்டுப்படுத்துகிறது.",
  "p.L":"ஒளிச் செறிவு","p.C":"காற்றில் CO₂","p.T":"வெப்பநிலை",
  "ex.tomato":"🍅 பசுமைக் குடில் தக்காளி","ex.pond":"🧪 நீர்த்தாவரமும் விளக்கும்","ex.rice":"🌾 மேகமூட்டப் பருவமழையில் நெல் வயல்","ex.house":"🪴 குளிர்ந்த சன்னலில் தொட்டிச் செடி",
  "f.L":"ஒளி","f.C":"கார்பன் டைஆக்சைடு","f.T":"வெப்பநிலை",
  "v.rate":"வீதம் (அதிகபட்சத்தின் %)","v.lim":"கட்டுப்படுத்தும் காரணி","v.bub":"நிமிடத்துக்கு O₂ குமிழ்கள்",
  "t1":"ஒளி {a} %, CO₂ {b} %, வெப்பநிலை {c} % வரை அனுமதிக்கின்றன: தாவரம் மிகச் சிறிய மதிப்பான {r} % இல் இயங்குகிறது.",
  "t2":"{f} கட்டுப்படுத்தும் காரணி: மற்றவற்றை அதிகரித்தாலும் ஒளிச்சேர்க்கை வேகம் கூடாது.",
  "t2max":"இப்போது எந்தக் காரணியும் கட்டுப்படுத்தவில்லை: மூன்றும் சிறந்த நிலையில் உள்ளன.",
  "t3.tomato":"கேளுங்கள்: சில பசுமைக் குடில் விவசாயிகள் உள்ளே கூடுதல் CO₂ ஏன் செலுத்துகிறார்கள்? (இங்கே CO₂ தான் கட்டுப்படுத்தும் காரணி.)",
  "t3.pond":"விளக்கை இரு மடங்கு தொலைவுக்கு நகர்த்துங்கள்: ஒளி நான்கில் ஒரு பங்காகிறது, எனவே குமிழ்களும் குறைகின்றன.",
  "t3.rice":"பருவமழையின் மேகமூட்ட வாரங்களில் ஒளி குறைவு: நீர் நிறைய இருந்தாலும் நெல் மெதுவாக வளர்கிறது.",
  "t3.house":"குளிர்ந்த சன்னலில் வெப்பநிலை செடியைக் கட்டுப்படுத்துகிறது: கூடுதல் ஒளியைவிட வெதுவெதுப்பான அறை அதிகம் உதவும்.",
  "t4":"இலையில் உருவான குளுக்கோஸ் ஸ்டார்ச்சாகச் சேமிக்கப்படுகிறது; வெளிவரும் O₂ தான் நாம் சுவாசிக்கும் ஆக்சிஜன்.",
  "c.rate":"வீதம் = {r} %","c.bub":"O₂: {b} குமிழ்/நிமி","c.lim":"கட்டுப்படுத்துவது","c.xl":"ஒளிச் செறிவு %","c.yl":"வீதம் %",
  "q1":"பலகையில்: ஒளி {L} %, CO₂ {C} %, வெப்பநிலை {T} °C. வீதம் என்ன, எந்தக் காரணி அதைக் கட்டுப்படுத்துகிறது?",
  "s1a":"ஒளி → {a} %, CO₂ → {b} %, வெப்பநிலை → {c} %",
  "s1b":"வீதம் = மிகச் சிறிய மதிப்பு = {r} %",
  "a1":"{r} %, கட்டுப்படுத்தும் காரணி: {f}","a1max":"100 %: எந்தக் காரணியும் கட்டுப்படுத்தவில்லை",
  "q2":"நீர்த்தாவரத்திலிருந்து {d} cm தொலைவில் உள்ள விளக்கால் நிமிடத்துக்கு {b} குமிழ்கள் வருகின்றன (ஒளி கட்டுப்படுத்துகிறது). விளக்கு {d2} cm க்கு நகர்த்தப்படுகிறது. இப்போது ஏறக்குறைய எத்தனை குமிழ்கள்?",
  "s2a":"தொலைவு × 2 → ஒளிச் செறிவு ÷ 4 (இது 1/d² படி மாறுகிறது)",
  "s2b":"{b} ÷ 4 = {n}",
  "a2":"நிமிடத்துக்கு சுமார் {n} குமிழ்கள்",
  "q3":"ஒரு பசுமைக் குடிலில் ஒளியும் வெப்பநிலையும் சிறப்பாக உள்ளன, CO₂ {c} %, எனவே வீதம் அதிகபட்சத்தின் {r} %. விவசாயி CO₂ ஐ 0.08 % ஆக உயர்த்துகிறார். வீதம் எத்தனை மடங்கு கூடும்?",
  "s3a":"CO₂ கட்டுப்படுத்தும் காரணி, எனவே வீதம் CO₂ உடன் மாறுகிறது",
  "s3b":"0.08 % இல் CO₂ 100 % வரை அனுமதிக்கிறது",
  "a3":"சுமார் {x} மடங்கு வேகமாக",
  "q4":"ஓர் இலை CO₂ இன் {n} மூலக்கூறுகளை எடுத்துக்கொள்கிறது. அது எத்தனை குளுக்கோஸ் மூலக்கூறுகளையும் எத்தனை O₂ மூலக்கூறுகளையும் உருவாக்கும்?",
  "s4b":"குளுக்கோஸ் = {n} ÷ 6 = {g}; O₂ = {n}",
  "a4":"{g} குளுக்கோஸ், {n} O₂"
 },
 kn:{
  "sw.set":"ಬೆಳಕು ಪೂರ್ಣ ಬಿಸಿಲಿನ {L} %, ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ (ಎಲೆಗಳು ತೆಗೆದುಕೊಳ್ಳುವ ಅನಿಲ) ಗಾಳಿಯ {C} %, ತಾಪಮಾನ {T} °C","sw.idea":"<b>ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ</b> ಎಂದರೆ ಸಸ್ಯ ತನ್ನ ಆಹಾರವನ್ನು ತಾನೇ ತಯಾರಿಸುವ ವಿಧಾನ: ಅದರ ಎಲೆಗಳು <b>ಬೆಳಕನ್ನು</b> ಬಳಸಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರನ್ನು ಸಕ್ಕರೆಯಾಗಿಸಿ, ಆಕ್ಸಿಜನ್ ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ.","sw.pig1":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಜಜ್ಜಿದ ಪಾಲಕ್ ಎಲೆಗಳ ಹನಿಗಳನ್ನು ಕಾಗದದ ಮೇಲೆ ಇಡಲಾಗುತ್ತದೆ, ಒಂದು ದ್ರವ ನಿಧಾನವಾಗಿ ಕಾಗದದ ಮೇಲೆ ಏರುತ್ತದೆ.","sw.pig2":"ಬೆಳಕನ್ನು ಹಿಡಿಯುವ ಬಣ್ಣದ ರಾಸಾಯನಿಕಗಳನ್ನು <b>ವರ್ಣದ್ರವ್ಯಗಳು</b> ಎನ್ನುತ್ತಾರೆ.","sw.pig3":"ದ್ರವ ಪ್ರತಿ ವರ್ಣದ್ರವ್ಯವನ್ನು ಬೇರೆ ಬೇರೆ ದೂರ ಒಯ್ಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವು ಪಟ್ಟಿಗಳಾಗಿ ಬೇರ್ಪಡುತ್ತವೆ: ಕಿತ್ತಳೆ ಕ್ಯಾರೊಟಿನ್ ಅತಿ ಎತ್ತರಕ್ಕೆ, ನಂತರ ಹಳದಿ ಜ್ಯಾಂಥೋಫಿಲ್, ನಂತರ ನೀಲಿ-ಹಸಿರು ಕ್ಲೋರೋಫಿಲ್ a ಮತ್ತು ಹಳದಿ-ಹಸಿರು ಕ್ಲೋರೋಫಿಲ್ b.","sw.pig4":"ಎಲೆಗಳು ಹೆಚ್ಚಾಗಿ <b>ನೀಲಿ ಮತ್ತು ಕೆಂಪು</b> ಬೆಳಕನ್ನು ಹೀರುತ್ತವೆ ಎಂದು ಗ್ರಾಫ್ ತೋರಿಸುತ್ತದೆ. ಹಸಿರು ಬೆಳಕು ಹಿಂದಿರುಗುತ್ತದೆ, ಅದಕ್ಕೇ ಎಲೆಗಳು ಹಸಿರಾಗಿ ಕಾಣುತ್ತವೆ.","sw.pigTry":"ಪ್ರಯತ್ನಿಸಿ: ಚುಕ್ಕೆ ರೇಖೆ ಕಾಗದದ ಮೇಲೆ ಏರುವುದನ್ನು ಮತ್ತು ಬಣ್ಣದ ಪಟ್ಟಿಗಳು ದೂರವಾಗುವುದನ್ನು ನೋಡಿ.","sw.zoom":"ನಾವು ಹರಿತ್ತಿನ ಒಳಗೆ ನೋಡುತ್ತೇವೆ, ಎಲೆಯ ಕೋಶದಲ್ಲಿ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ನಡೆಯುವ ಪುಟ್ಟ ಹಸಿರು ಭಾಗ. ಬೆಳಕು {L} % ನಲ್ಲಿದೆ.","sw.cyc":"ಬೆಳಕು ಪುಟ್ಟ ಆವೇಶ ಕಣಗಳಿಗೆ (<b>ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b>, ನೀಲಿ ಚುಕ್ಕೆಗಳು) ಶಕ್ತಿ ಕೊಡುತ್ತದೆ. ಇಲ್ಲಿ ಅವು ಒಂದೇ ಬೆಳಕು ಹಿಡಿಯುವ ಘಟಕದ (PS I) ಮೂಲಕ <b>ಸುತ್ತು</b> ಹಾಕಿ ಹಿಂದಿರುಗುತ್ತವೆ, ನೀರಿನ ಚಕ್ರದಂತೆ. ಇದರಿಂದ ATP (ಶಕ್ತಿ ವಾಹಕ) ಮಾತ್ರ ಉಂಟಾಗುತ್ತದೆ: ಆಕ್ಸಿಜನ್ ಇಲ್ಲ, NADPH ಇಲ್ಲ.","sw.noncyc":"ಬೆಳಕು ಪುಟ್ಟ ಆವೇಶ ಕಣಗಳಿಗೆ (<b>ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b>, ನೀಲಿ ಚುಕ್ಕೆಗಳು) ಶಕ್ತಿ ಕೊಡುತ್ತದೆ, ಅವುಗಳನ್ನು ಬೆಂಕಿ ನಂದಿಸುವ ಸಾಲಿನಲ್ಲಿ ಬಕೆಟ್‌ಗಳಂತೆ ಒಂದು ಸರಪಳಿಯಲ್ಲಿ ಸಾಗಿಸಲಾಗುತ್ತದೆ, ಎರಡು ಬೆಳಕು ಹಿಡಿಯುವ ಘಟಕಗಳ (ಮೊದಲು PS II, ನಂತರ PS I) ಮೂಲಕ. ಅವುಗಳ ಜಾಗ ತುಂಬಲು ನೀರು ಒಡೆಯುತ್ತದೆ, ಅದು ನಾವು ಉಸಿರಾಡುವ <b>ಆಕ್ಸಿಜನ್</b> ಅನ್ನು ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ.","sw.storeC":"ಶಕ್ತಿ ATP ಎಂಬ ಶಕ್ತಿ \"ಬ್ಯಾಟರಿ\" ಯಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ, ನಂತರ ಸಕ್ಕರೆ ಮಾಡಲು ಬಳಸಲಾಗುತ್ತದೆ. ಈ ಹೊಂದಿಕೆಗಳಲ್ಲಿ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ತನ್ನ ಗರಿಷ್ಠ ವೇಗದ <b>{r}</b> ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ.","sw.storeN":"ಶಕ್ತಿ ATP ಮತ್ತು NADPH ಎಂಬ ಎರಡು ಶಕ್ತಿ \"ಬ್ಯಾಟರಿ\" ಗಳಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ, ನಂತರ ಸಕ್ಕರೆ ಮಾಡಲು ಬಳಸಲಾಗುತ್ತದೆ. ಈ ಹೊಂದಿಕೆಗಳಲ್ಲಿ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ತನ್ನ ಗರಿಷ್ಠ ವೇಗದ <b>{r}</b> ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ.","sw.tryZ":"ಪ್ರಯತ್ನಿಸಿ: ಬೆಳಕಿನ ಸ್ಲೈಡರ್ ಇಳಿಸಿ, ಕಡಿಮೆ ನೀಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಚಲಿಸುವುದನ್ನು ಮತ್ತು ದರ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.","sw.s.tomato":"ಹಸಿರುಮನೆಯಲ್ಲಿ ಟೊಮೆಟೊ ಬೆಳೆಯುತ್ತಿದೆ: {set}.","sw.s.pond":"ಒಂದು ಜಲಸಸ್ಯ ದೀಪದ ಬಳಿ ನೀರಿನಲ್ಲಿದೆ: {set}.","sw.s.rice":"ಮೋಡ ಕವಿದ ಮುಂಗಾರಿನ ದಿನ ಹೊಲದಲ್ಲಿ ಭತ್ತ ಬೆಳೆಯುತ್ತಿದೆ: {set}.","sw.s.house":"ಒಂದು ಮನೆಗಿಡ ತಣ್ಣನೆಯ ಕಿಟಕಿಯ ಬಳಿ ಇದೆ: {set}.","sw.s.other":"ಒಂದು ಸಸ್ಯ ಬೆಳೆಯುತ್ತಿದೆ: {set}.","sw.weak":"ಬೆಳಕು, ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ಬಿಸಿಯಲ್ಲಿ <b>ಅತ್ಯಂತ ದುರ್ಬಲವಾದುದು</b> ಅನುಮತಿಸುವಷ್ಟು ವೇಗದಲ್ಲಿ ಮಾತ್ರ ಇದು ನಡೆಯಬಲ್ಲದು.","sw.allow":"ಪ್ರತಿಯೊಂದೂ ಅನುಮತಿಸುವುದು: ಬೆಳಕು {a}, ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ {b}, ತಾಪಮಾನ {c}, ಗರಿಷ್ಠ ವೇಗದಲ್ಲಿ.","sw.full":"ಮೂರೂ 100 % ನಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಸಸ್ಯ ಪೂರ್ಣ ವೇಗದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ: <b>ಯಾವುದೂ ಮಿತಿಗೊಳಿಸುತ್ತಿಲ್ಲ</b>.","sw.lim":"ಅತಿ ಚಿಕ್ಕದು <b>{r}</b>, ಆದ್ದರಿಂದ ಅದೇ ವೇಗ. {F} <b>ಮಿತಿಗೊಳಿಸುವ ಅಂಶ</b>: ಉಳಿದ ಎರಡನ್ನು ಹೆಚ್ಚಿಸಿದರೂ ಪ್ರಯೋಜನವಿಲ್ಲ.","sw.bub":"ಜಲಸಸ್ಯ ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು {b} ಆಕ್ಸಿಜನ್ ಗುಳ್ಳೆಗಳನ್ನು ಕೊಡುತ್ತದೆ.","sw.tryFull":"ಪ್ರಯತ್ನಿಸಿ: ಯಾವುದಾದರೂ ಸ್ಲೈಡರ್ ಇಳಿಸಿ, ಅದರ ಪಟ್ಟಿಯ ಮೇಲೆ ಚಿನ್ನದ \"▲ {lim}\" ಗುರುತು ಬರುವುದನ್ನು ನೋಡಿ.","sw.tryLower":"ಪ್ರಯತ್ನಿಸಿ: {f} ಸ್ಲೈಡರ್ ಇಳಿಸಿ, ಚಿನ್ನದ \"▲ {lim}\" ಗುರುತು ಬೇರೆ ಪಟ್ಟಿಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.tryRaise":"ಪ್ರಯತ್ನಿಸಿ: {f} ಸ್ಲೈಡರ್ ಏರಿಸಿ, ಚಿನ್ನದ \"▲ {lim}\" ಗುರುತು ಬೇರೆ ಪಟ್ಟಿಗೆ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "g1t1":"ಎಲೆಯಲ್ಲಿ ಪಿಷ್ಟ ಪರೀಕ್ಷೆ (ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ): ಪಿಷ್ಟ ಮುಗಿಯಲು ಸಸ್ಯವನ್ನು ಎರಡು ದಿನ ಕತ್ತಲಲ್ಲಿಡಿ, ಒಂದು ಎಲೆಯ ಭಾಗವನ್ನು ಕಪ್ಪು ಕಾಗದದಿಂದ ಮುಚ್ಚಿ ಬಿಸಿಲಿಗಿಡಿ, ನಂತರ ಎಲೆಯನ್ನು ನೀರಿನಲ್ಲಿ ಮತ್ತು ನೀರಿನ ತೊಟ್ಟಿಯಲ್ಲಿ ಆಲ್ಕೋಹಾಲ್‌ನಲ್ಲಿ ಕುದಿಸಿ ಪತ್ರಹರಿತ್ತು ತೆಗೆದು ಅಯೋಡಿನ್ ಹಾಕಿ. ಬೆಳಕು ಪಡೆದ ಭಾಗ ಮಾತ್ರ ನೀಲಿ-ಕಪ್ಪಾಗುತ್ತದೆ: ಪಿಷ್ಟ ತಯಾರಿಕೆಗೆ ಬೆಳಕು ಬೇಕು.","g1q":"ಒಂದು ಸಸ್ಯವನ್ನು 2 ದಿನ ಕತ್ತಲಲ್ಲಿಟ್ಟು, ನಂತರ ಒಂದು ಎಲೆಯ ಅರ್ಧವನ್ನು ಕಪ್ಪು ಕಾಗದದಿಂದ ಮುಚ್ಚಿ {h} ಗಂಟೆ ಬಿಸಿಲಿಗಿಡಲಾಯಿತು. ಶಿಕ್ಷಕರು ಪತ್ರಹರಿತ್ತು ತೆಗೆದು ಅಯೋಡಿನ್ ಹಾಕಿದರೆ ಯಾವ ಭಾಗ ನೀಲಿ-ಕಪ್ಪಾಗುತ್ತದೆ, ಏಕೆ?","g1s1":"ಕತ್ತಲಲ್ಲಿ ಸಸ್ಯ ಸಂಗ್ರಹಿಸಿದ ಪಿಷ್ಟ ಬಳಸಿತು","g1s2":"ಮುಚ್ಚದ ಅರ್ಧಕ್ಕೆ ಮಾತ್ರ ಬೆಳಕು ಸಿಕ್ಕಿತು, ಅದೇ ಹೊಸ ಪಿಷ್ಟ ಮಾಡಿತು","g1a":"ಮುಚ್ಚದ ಭಾಗ: ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಗೆ ಬೆಳಕು ಬೇಕು",
  "ex.thylakoid":"⚡ ಹರಿತ್ತಿಲೇಖದಲ್ಲಿ ಬೆಳಕಿನ ಕ್ರಿಯೆಗಳು (Z-ಯೋಜನೆ)",
  "ex.cyclic":"🔁 ಸ್ಟ್ರೋಮಾ ಪದರಗಳಲ್ಲಿ ಚಕ್ರೀಯ ಬೆಳಕಿನ ಫಾಸ್ಫೊರಿಲೀಕರಣ",
  "ex.pigment":"🌈 ಕಾಗದ ವರ್ಣಲೇಖನದಿಂದ ಎಲೆಯ ವರ್ಣದ್ರವ್ಯಗಳು",
  "t3.thylakoid":"ಅಚಕ್ರೀಯ ಬೆಳಕಿನ ಫಾಸ್ಫೊರಿಲೀಕರಣ: ಬೆಳಕು PS II (P680) ಅನ್ನು ಉದ್ರೇಕಿಸುತ್ತದೆ; ಅದರ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಸಾಗಣೆ ಸರಪಳಿಯ ಮೂಲಕ PS I (P700) ತಲುಪಿ, ಮತ್ತೆ ಉದ್ರೇಕಗೊಂಡು ಕೊನೆಗೆ N⁠A⁠D⁠P⁺ ಅನ್ನು N⁠A⁠D⁠P⁠H ಆಗಿ ಅಪಕರ್ಷಿಸುತ್ತವೆ. PS II ನಲ್ಲಿ ನೀರಿನ ವಿಭಜನೆ ಕಳೆದುಕೊಂಡ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ತುಂಬಿ O₂ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಎ.ಟಿ.ಪಿ. ಮತ್ತು N⁠A⁠D⁠P⁠H ಸ್ಟ್ರೋಮಾದಲ್ಲಿ ಕ್ಯಾಲ್ವಿನ್ ಚಕ್ರಕ್ಕೆ ಹೋಗುತ್ತವೆ.",
  "t3.cyclic":"ಚಕ್ರೀಯ ಬೆಳಕಿನ ಫಾಸ್ಫೊರಿಲೀಕರಣದಲ್ಲಿ PS I ಮಾತ್ರ ಕೆಲಸ ಮಾಡುತ್ತದೆ (680 nm ಗಿಂತ ಹೆಚ್ಚಿನ ಬೆಳಕು, ಸ್ಟ್ರೋಮಾ ಪದರಗಳಲ್ಲಿ): ಉದ್ರೇಕಿತ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಸೈಟೋಕ್ರೋಮ್ ಸಂಕೀರ್ಣದ ಮೂಲಕ PS I ಗೆ ಹಿಂದಿರುಗುತ್ತವೆ. ಪ್ರೋಟಾನ್‌ಗಳು ಇನ್ನೂ ಪಂಪ್ ಆಗುವುದರಿಂದ ಎ.ಟಿ.ಪಿ. ಉಂಟಾಗುತ್ತದೆ, ಆದರೆ N⁠A⁠D⁠P⁠H, O₂ ಇಲ್ಲ.",
  "t3.pigment":"ಕೇಳಿ: ಎಲೆಗಳು ಹಸಿರಾಗಿ ಕಾಣುವುದೇಕೆ? (ಪತ್ರಹರಿತ್ತುಗಳು ನೀಲಿ, ಕೆಂಪು ಬೆಳಕನ್ನು ಹೀರಿ ಹಸಿರನ್ನು ಪ್ರತಿಫಲಿಸುತ್ತವೆ.) ಪಾಲಕ್ ಅನ್ನು ಅಸಿಟೋನ್‌ನಲ್ಲಿ ಅರೆದು ಕಾಗದದ ಮೇಲೆ ಹನಿ ಇಟ್ಟು ದ್ರಾವಕ ಏರಲು ಬಿಡಿ: ವರ್ಣದ್ರವ್ಯಗಳು ಎಷ್ಟು ದೂರ ಸಾಗುತ್ತವೆ ಎಂಬುದರ ಮೇಲೆ ಬೇರ್ಪಡುತ್ತವೆ.",
  "t5":"ಬೆಳಕಿನ ಕ್ರಿಯೆಗಳು (ಥೈಲಕಾಯ್ಡ್‌ಗಳಲ್ಲಿ): PS I, PS II ಬೆಳಕು ಸಂಗ್ರಾಹಕ ಸಂಕೀರ್ಣಗಳು ಬೆಳಕನ್ನು ಹಿಡಿಯುತ್ತವೆ; PS II ನ ಲ್ಯೂಮೆನ್ ಕಡೆ ನೀರಿನ ಬೆಳಕು-ವಿಭಜನೆ ಆಗುತ್ತದೆ (2H₂O → 4H⁺ + O₂ + 4e⁻); ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು PS II → ಪ್ಲಾಸ್ಟೋಕ್ವಿನೋನ್ → ಸೈಟೋಕ್ರೋಮ್ b₆f → ಪ್ಲಾಸ್ಟೋಸಯನಿನ್ → PS I → ಫೆರಿಡಾಕ್ಸಿನ್ → N⁠A⁠D⁠P ರಿಡಕ್ಟೇಸ್ ಮೂಲಕ ಹರಿಯುತ್ತವೆ (Z-ಯೋಜನೆ); ಉತ್ಪನ್ನಗಳು ಎ.ಟಿ.ಪಿ., N⁠A⁠D⁠P⁠H.",
  "t6":"ರಾಸಾಯನಿಕ ಪರಾಸರಣ ಊಹೆ: ನೀರಿನ ವಿಭಜನೆ ಮತ್ತು ಸೈಟೋಕ್ರೋಮ್ ಸಂಕೀರ್ಣದ ಪಂಪಿಂಗ್ ಲ್ಯೂಮೆನ್ ಅನ್ನು H⁺ ನಿಂದ ತುಂಬುತ್ತವೆ; N⁠A⁠D⁠P ಅಪಕರ್ಷಣೆ ಸ್ಟ್ರೋಮಾದ H⁺ ಬಳಸುತ್ತದೆ. ಈ ಪ್ರೋಟಾನ್ ಇಳಿಜಾರು H⁺ ಅನ್ನು ಎ.ಟಿ.ಪಿ. ಸಿಂಥೇಸ್‌ನ CF₀ ನಾಳದ ಮೂಲಕ ಹಿಂದಕ್ಕೆ ಹರಿಸುತ್ತದೆ, ಅದರ CF₁ ಭಾಗ ಎ.ಡಿ.ಪಿ. + Pi ಯಿಂದ ಎ.ಟಿ.ಪಿ. ತಯಾರಿಸುತ್ತದೆ.",
  "t7":"ಆರಂಭಿಕ ಪ್ರಯೋಗಗಳು: ಪುದೀನ ಗಿಡ ಮೇಣದಬತ್ತಿ ಮತ್ತು ಇಲಿಗಾಗಿ ಗಾಳಿಯನ್ನು ಶುದ್ಧಗೊಳಿಸುವುದನ್ನು ಪ್ರೀಸ್ಟ್ಲಿ (1770) ಕಂಡರು; ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ಹಸಿರು ಭಾಗಗಳು ಬೇಕೆಂದು ಇಂಜೆನ್‌ಹೌಸ್ ತೋರಿಸಿದರು; ಎಂಗೆಲ್‌ಮನ್‌ರ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಕ್ಲಾಡೋಫೋರಾದ ಮೇಲೆ ನೀಲಿ, ಕೆಂಪು ಬೆಳಕಿನಲ್ಲಿ ಗುಂಪುಗೂಡಿದವು (ಮೊದಲ ಕ್ರಿಯಾ ರೋಹಿತ); O₂ ನೀರಿನಿಂದ ಬರುತ್ತದೆ ಎಂದು ವಾನ್ ನೀಲ್ ಸೂಚಿಸಿದರು (ನೇರಳೆ ಬ್ಯಾಕ್ಟೀರಿಯಾದಲ್ಲಿ H₂S ನಿಂದ ಗಂಧಕ); ರೂಬೆನ್ ಮತ್ತು ಕಾಮೆನ್ ಭಾರ ಆಮ್ಲಜನಕ ¹⁸O ಯಿಂದ ಅದನ್ನು ಸಾಬೀತುಪಡಿಸಿದರು.",
  "t8":"ವರ್ಣದ್ರವ್ಯಗಳು: ಪತ್ರಹರಿತ್ತು a (ನೀಲಿ-ಹಸಿರು, ಮುಖ್ಯ ವರ್ಣದ್ರವ್ಯ, ಕ್ರಿಯಾ ಕೇಂದ್ರ), ಪತ್ರಹರಿತ್ತು b (ಹಳದಿ-ಹಸಿರು), ಜ಼ಾಂಥೋಫಿಲ್‌ಗಳು (ಹಳದಿ) ಮತ್ತು ಕ್ಯಾರೊಟಿನಾಯ್ಡ್‌ಗಳು (ಹಳದಿ-ಕಿತ್ತಳೆ) ಬಳಸುವ ಬೆಳಕಿನ ವ್ಯಾಪ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ ಪತ್ರಹರಿತ್ತನ್ನು ರಕ್ಷಿಸುವ ಸಹಾಯಕ ವರ್ಣದ್ರವ್ಯಗಳು. ಹೆಚ್ಚಿನ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ನೀಲಿ, ಕೆಂಪು ಬೆಳಕಿನಲ್ಲಿ ನಡೆಯುತ್ತದೆ.",
  "c.carot":"ಕ್ಯಾರೊಟೀನ್",
  "c.xanth":"ಜ಼ಾಂಥೋಫಿಲ್",
  "c.chla":"ಪತ್ರಹರಿತ್ತು a",
  "c.chlb":"ಪತ್ರಹರಿತ್ತು b",
  "c.front":"ದ್ರಾವಕದ ಮುಂಚೂಣಿ",
  "c.origin":"ಸಾರದ ಹನಿ",
  "c.abs":"ಹೀರಿಕೆ ಮತ್ತು ಕ್ರಿಯಾ ರೋಹಿತ",
  "c.action":"ಕ್ರಿಯಾ ರೋಹಿತ",
  "c.rf":"Rf = ವರ್ಣದ್ರವ್ಯದ ದೂರ ÷ ದ್ರಾವಕದ ದೂರ",
  "c.stroma":"ಸ್ಟ್ರೋಮಾ",
  "c.lumen":"ಲ್ಯೂಮೆನ್ (ಥೈಲಕಾಯ್ಡ್ ಒಳಗೆ)",
  "c.red":"ರಿಡಕ್ಟೇಸ್",
  "c.cyt":"ಸೈಟೋಕ್ರೋಮ್ b₆f",
  "c.atps":"ಎ.ಟಿ.ಪಿ. ಸಿಂಥೇಸ್",
  "c.cycl":"ಚಕ್ರೀಯ: PS I ಮಾತ್ರ → ಎ.ಟಿ.ಪಿ.",
  "c.noncyc":"ಅಚಕ್ರೀಯ: PS II → PS I → ಎ.ಟಿ.ಪಿ. + N⁠A⁠D⁠P⁠H",
  "c.lrate":"ದರ {r} %",
  "q5":"ಬೆಳಕಿನ ಕ್ರಿಯೆಗಳಲ್ಲಿ ನೀರಿನ ವಿಭಜನೆಯಿಂದ {e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು PS II ತಲುಪುತ್ತವೆ. ಎಷ್ಟು O₂ ಅಣುಗಳು ಬಿಡುಗಡೆಯಾಗುತ್ತವೆ?",
  "a5":"{x} O₂ (ನೀರಿನಿಂದ; {h} H⁺ ಲ್ಯೂಮೆನ್‌ಗೆ)",
  "q6.pri":"ಒಬ್ಬ ವಿಜ್ಞಾನಿ ಗಂಟೆ ಜಾಡಿಯಲ್ಲಿ ಪುದೀನ ಗಿಡದೊಂದಿಗೆ ಮೇಣದಬತ್ತಿ ಮತ್ತು ಇಲಿಯನ್ನು ಇಟ್ಟರು, ಅವು ಬದುಕುಳಿದವು. ಅವರು ಯಾರು, ಇದು ಏನನ್ನು ತೋರಿಸಿತು?",
  "q6.ing":"ಹಸಿರು ಭಾಗಗಳ ಮೇಲೆ ಸಣ್ಣ ಗುಳ್ಳೆಗಳು ಬಿಸಿಲಿನಲ್ಲಿ ಮಾತ್ರ ಉಂಟಾಗುತ್ತವೆ, ಕತ್ತಲಲ್ಲಿ ಅಲ್ಲ ಎಂದು ಒಬ್ಬ ವಿಜ್ಞಾನಿ ತೋರಿಸಿದರು. ಯಾರು?",
  "q6.eng":"ಒಬ್ಬ ವಿಜ್ಞಾನಿ ಹಸಿರು ಶೈವಲದ ಮೇಲೆ ರೋಹಿತ ಬೀಳಿಸಿ ವಾಯುವಿಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ನೀಲಿ, ಕೆಂಪು ಬೆಳಕಿನಲ್ಲಿ ಗುಂಪುಗೂಡುವುದನ್ನು ಕಂಡರು. ಯಾರು?",
  "q6.van":"ನೇರಳೆ, ಹಸಿರು ಬ್ಯಾಕ್ಟೀರಿಯಾವನ್ನು ಅಧ್ಯಯನ ಮಾಡಿದ ಒಬ್ಬ ವಿಜ್ಞಾನಿ ಸಸ್ಯಗಳ O₂ ನೀರಿನಿಂದ ಬರುತ್ತದೆ, CO₂ ನಿಂದ ಅಲ್ಲ ಎಂದರು. ಯಾರು?",
  "q6.rub":"ಬಿಡುಗಡೆಯಾಗುವ O₂ ನೀರಿನಿಂದ ಬರುತ್ತದೆ ಎಂದು ವಿಜ್ಞಾನಿಗಳು ಭಾರ ಸಮಸ್ಥಾನಿ ¹⁸O ಯಿಂದ ಸಾಬೀತುಪಡಿಸಿದರು. ಯಾರು?",
  "s6a":"ಪ್ರಯೋಗವನ್ನು ಅದರ ವರ್ಷ ಮತ್ತು ಶೋಧದೊಂದಿಗೆ ಹೊಂದಿಸಿ",
  "s6.pri":"1770: ಉರಿಯುವಿಕೆ ಅಥವಾ ಉಸಿರಾಟದಿಂದ ಕೆಟ್ಟ ಗಾಳಿಯನ್ನು ಸಸ್ಯಗಳು ಶುದ್ಧಗೊಳಿಸುತ್ತವೆ",
  "s6.ing":"1779: ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ಹಸಿರು ಭಾಗ ಬೇಕು",
  "s6.eng":"1882: ಮೊದಲ ಕ್ರಿಯಾ ರೋಹಿತ",
  "s6.van":"1931: H₂O ಹೈಡ್ರೋಜನ್ ದಾನಿ",
  "s6.rub":"1941: ನೀರಿನ ¹⁸O, O₂ ನಲ್ಲಿ ಕಾಣುತ್ತದೆ",
  "a6.pri":"ಜೋಸೆಫ್ ಪ್ರೀಸ್ಟ್ಲಿ",
  "a6.ing":"ಜಾನ್ ಇಂಜೆನ್‌ಹೌಸ್",
  "a6.eng":"ಟಿ. ಡಬ್ಲ್ಯು. ಎಂಗೆಲ್‌ಮನ್",
  "a6.van":"ಕಾರ್ನೀಲಿಯಸ್ ವಾನ್ ನೀಲ್",
  "a6.rub":"ರೂಬೆನ್ ಮತ್ತು ಕಾಮೆನ್",
  "q7":"ವರ್ಣಲೇಖದಲ್ಲಿ ಒಂದು ವರ್ಣದ್ರವ್ಯ {d} cm, ದ್ರಾವಕ {s} cm ಸಾಗಿದವು. ಅದರ Rf ಕಂಡುಹಿಡಿದು ವರ್ಣದ್ರವ್ಯವನ್ನು ಹೆಸರಿಸಿ (ಕ್ಯಾರೊಟೀನ್ 0.95, ಜ಼ಾಂಥೋಫಿಲ್ 0.71, ಪತ್ರಹರಿತ್ತು a 0.53, ಪತ್ರಹರಿತ್ತು b 0.42).",
  "s7a":"Rf = ವರ್ಣದ್ರವ್ಯ ಸಾಗಿದ ದೂರ ÷ ದ್ರಾವಕ ಸಾಗಿದ ದೂರ",
  "a7":"Rf = {x}: {p}",
  "name":"ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ ಮತ್ತು ಮಿತಿಗೊಳಿಸುವ ಅಂಶಗಳು",
  "fsub":"ಅತಿ ಕಡಿಮೆ ಇರುವ ಅಂಶವೇ ದರವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ: ಬೆಳಕು, CO₂ ಅಥವಾ ತಾಪಮಾನ",
  "idea":"ಹಸಿರು ಎಲೆಗಳು ಬೆಳಕಿನ ಶಕ್ತಿಯಿಂದ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ನೀರನ್ನು ಗ್ಲುಕೋಸ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಆಗಿ ಬದಲಿಸುತ್ತವೆ; ಅತಿ ಕಡಿಮೆ ಇರುವ ಅಂಶ ವೇಗವನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ.",
  "p.L":"ಬೆಳಕಿನ ತೀವ್ರತೆ","p.C":"ಗಾಳಿಯಲ್ಲಿ CO₂","p.T":"ತಾಪಮಾನ",
  "ex.tomato":"🍅 ಹಸಿರುಮನೆಯ ಟೊಮೆಟೊ","ex.pond":"🧪 ಜಲಸಸ್ಯ ಮತ್ತು ದೀಪ","ex.rice":"🌾 ಮೋಡ ಕವಿದ ಮಳೆಗಾಲದಲ್ಲಿ ಭತ್ತದ ಗದ್ದೆ","ex.house":"🪴 ತಣ್ಣನೆಯ ಕಿಟಕಿಯ ಬಳಿ ಕುಂಡದ ಗಿಡ",
  "f.L":"ಬೆಳಕು","f.C":"ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್","f.T":"ತಾಪಮಾನ",
  "v.rate":"ದರ (ಗರಿಷ್ಠದ %)","v.lim":"ಮಿತಿಗೊಳಿಸುವ ಅಂಶ","v.bub":"ನಿಮಿಷಕ್ಕೆ O₂ ಗುಳ್ಳೆಗಳು",
  "t1":"ಬೆಳಕು {a} %, CO₂ {b} %, ತಾಪಮಾನ {c} % ವರೆಗೆ ಅನುಮತಿಸುತ್ತವೆ: ಸಸ್ಯ ಅತಿ ಚಿಕ್ಕ ಮೌಲ್ಯ {r} % ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.",
  "t2":"{f} ಮಿತಿಗೊಳಿಸುವ ಅಂಶ: ಉಳಿದವನ್ನು ಹೆಚ್ಚಿಸಿದರೂ ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆಯ ವೇಗ ಹೆಚ್ಚುವುದಿಲ್ಲ.",
  "t2max":"ಈಗ ಯಾವ ಅಂಶವೂ ಮಿತಿಗೊಳಿಸುತ್ತಿಲ್ಲ: ಮೂರೂ ಅತ್ಯುತ್ತಮ ಮಟ್ಟದಲ್ಲಿವೆ.",
  "t3.tomato":"ಕೇಳಿ: ಕೆಲವು ಹಸಿರುಮನೆ ರೈತರು ಒಳಗೆ ಹೆಚ್ಚುವರಿ CO₂ ಏಕೆ ಬಿಡುತ್ತಾರೆ? (ಇಲ್ಲಿ CO₂ ಮಿತಿಗೊಳಿಸುವ ಅಂಶ.)",
  "t3.pond":"ದೀಪವನ್ನು ಎರಡು ಪಟ್ಟು ದೂರಕ್ಕೆ ಸರಿಸಿ: ಬೆಳಕು ನಾಲ್ಕನೇ ಒಂದು ಭಾಗವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಗುಳ್ಳೆಗಳೂ ಕಡಿಮೆಯಾಗುತ್ತವೆ.",
  "t3.rice":"ಮಳೆಗಾಲದ ಮೋಡ ಕವಿದ ವಾರಗಳಲ್ಲಿ ಬೆಳಕು ಕಡಿಮೆ: ನೀರು ಸಾಕಷ್ಟಿದ್ದರೂ ಭತ್ತ ನಿಧಾನವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.",
  "t3.house":"ತಣ್ಣನೆಯ ಕಿಟಕಿಯ ಬಳಿ ತಾಪಮಾನ ಗಿಡವನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತದೆ: ಹೆಚ್ಚು ಬೆಳಕಿಗಿಂತ ಬೆಚ್ಚನೆಯ ಕೋಣೆ ಹೆಚ್ಚು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "t4":"ಎಲೆಯಲ್ಲಿ ತಯಾರಾದ ಗ್ಲುಕೋಸ್ ಪಿಷ್ಟವಾಗಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ; ಬಿಡುಗಡೆಯಾದ O₂ ಅನ್ನೇ ನಾವು ಉಸಿರಾಡುತ್ತೇವೆ.",
  "c.rate":"ದರ = {r} %","c.bub":"O₂: {b} ಗುಳ್ಳೆ/ನಿಮಿ","c.lim":"ಮಿತಿ","c.xl":"ಬೆಳಕಿನ ತೀವ್ರತೆ %","c.yl":"ದರ %",
  "q1":"ಫಲಕದಲ್ಲಿ: ಬೆಳಕು {L} %, CO₂ {C} %, ತಾಪಮಾನ {T} °C. ದರ ಎಷ್ಟು, ಅದನ್ನು ಮಿತಿಗೊಳಿಸುವ ಅಂಶ ಯಾವುದು?",
  "s1a":"ಬೆಳಕು → {a} %, CO₂ → {b} %, ತಾಪಮಾನ → {c} %",
  "s1b":"ದರ = ಅತಿ ಚಿಕ್ಕ ಮೌಲ್ಯ = {r} %",
  "a1":"{r} %, ಮಿತಿಗೊಳಿಸುವ ಅಂಶ: {f}","a1max":"100 %: ಯಾವ ಅಂಶವೂ ಮಿತಿಗೊಳಿಸುತ್ತಿಲ್ಲ",
  "q2":"ಜಲಸಸ್ಯದಿಂದ {d} cm ದೂರದ ದೀಪದಿಂದ ನಿಮಿಷಕ್ಕೆ {b} ಗುಳ್ಳೆಗಳು ಬರುತ್ತವೆ (ಬೆಳಕು ಮಿತಿಗೊಳಿಸುತ್ತಿದೆ). ದೀಪವನ್ನು {d2} cm ಗೆ ಸರಿಸಲಾಗಿದೆ. ಈಗ ಸುಮಾರು ಎಷ್ಟು ಗುಳ್ಳೆಗಳು?",
  "s2a":"ದೂರ × 2 → ಬೆಳಕಿನ ತೀವ್ರತೆ ÷ 4 (ಇದು 1/d² ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ)",
  "s2b":"{b} ÷ 4 = {n}",
  "a2":"ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು {n} ಗುಳ್ಳೆಗಳು",
  "q3":"ಒಂದು ಹಸಿರುಮನೆಯಲ್ಲಿ ಬೆಳಕು ಮತ್ತು ತಾಪಮಾನ ಸೂಕ್ತವಾಗಿವೆ, CO₂ {c} %, ಆದ್ದರಿಂದ ದರ ಗರಿಷ್ಠದ {r} %. ರೈತ CO₂ ಅನ್ನು 0.08 % ಗೆ ಹೆಚ್ಚಿಸುತ್ತಾನೆ. ದರ ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ?",
  "s3a":"CO₂ ಮಿತಿಗೊಳಿಸುವ ಅಂಶ, ಆದ್ದರಿಂದ ದರ CO₂ ಜೊತೆ ಬದಲಾಗುತ್ತದೆ",
  "s3b":"0.08 % ನಲ್ಲಿ CO₂ 100 % ವರೆಗೆ ಅನುಮತಿಸುತ್ತದೆ",
  "a3":"ಸುಮಾರು {x} ಪಟ್ಟು ವೇಗವಾಗಿ",
  "q4":"ಒಂದು ಎಲೆ CO₂ ನ {n} ಅಣುಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದು ಎಷ್ಟು ಗ್ಲುಕೋಸ್ ಅಣುಗಳನ್ನು ಮತ್ತು ಎಷ್ಟು O₂ ಅಣುಗಳನ್ನು ತಯಾರಿಸಬಹುದು?",
  "s4b":"ಗ್ಲುಕೋಸ್ = {n} ÷ 6 = {g}; O₂ = {n}",
  "a4":"{g} ಗ್ಲುಕೋಸ್, {n} O₂"
 }
},
kw:{
  en:{law:["light reaction","photosystem","chemiosmo","photophosph","photosynthes","limiting factor","co2","ppm","chlorophyll","chloroplast","carbon dioxide","glucose"],
    ex:{thylakoid:["light reaction", "z-scheme", "z scheme", "photosystem", "photolysis", "non-cyclic", "noncyclic", "chemiosmo", "thylakoid"],cyclic:["cyclic photophosph", "stroma lamella", "cyclic electron"],pigment:["leaf pigment", "carotenoid", "xanthophyll", "engelmann", "action spectrum", "absorption spectrum"],tomato:["greenhouse","tomato","polyhouse"],pond:["pondweed","pond weed","hydrilla","elodea","water plant","aquatic plant"],rice:["rice","paddy","monsoon","cloudy"],house:["houseplant","house plant","pot plant","potted plant","windowsill","cold window"]},
    param:{L:["light"],C:["co2"],T:["temperature"]},
    cel:["celsius","degree"],pct:["percent","per cent"]},
  es:{law:["reacciones luminosas","fotosistema","quimiosm","fotofosforil","fotosíntesis","fotosintesis","factor limitante","clorofila","cloroplasto","dióxido de carbono"],
    ex:{thylakoid:["reacciones luminosas", "reacción luminosa", "esquema z", "fotosistema", "fotólisis", "no cíclica", "quimiosm", "tilacoide"],cyclic:["fotofosforilación cíclica", "lamelas del estroma"],pigment:["pigmentos de la hoja", "carotenoide", "xantofila", "engelmann", "espectro de acción", "espectro de absorción"],tomato:["invernadero","tomate"],pond:["planta acuática","elodea","hydrilla"],rice:["arroz","arrozal","monzón","nublado"],house:["planta de interior","maceta","ventana fría","alféizar"]},
    param:{L:["luz"],C:["co2"],T:["temperatura"]},
    cel:["grados","centígrados"],pct:["por ciento"]},
  hi:{law:["प्रकाश अभिक्रिया","प्रकाश फ़ॉस्फ़ोरिलीकरण","रसोपरासरण","प्रकाश संश्लेषण","प्रकाश-संश्लेषण","प्रकाशसंश्लेषण","सीमाकारी","पर्णहरित","हरितलवक","कार्बन डाइऑक्साइड"],
    ex:{thylakoid:["प्रकाश अभिक्रिया", "z-योजना", "प्रकाश-अपघटन", "प्रकाश अपघटन", "अचक्रीय", "रसोपरासरण", "थाइलेकॉइड", "प्रकाश तंत्र"],cyclic:["चक्रीय प्रकाश", "पीठिका पटलिका"],pigment:["पत्ती के वर्णक", "कैरोटिनॉइड", "ज़ैंथोफ़िल", "एंगेलमान", "क्रिया स्पेक्ट्रम", "अवशोषण स्पेक्ट्रम"],tomato:["ग्रीनहाउस","टमाटर","पॉलीहाउस"],pond:["जलीय पौध","हाइड्रिला","तालाब"],rice:["धान","मानसून","बादल"],house:["गमले","गमला","ठंडी खिड़की","घर का पौधा"]},
    param:{L:["प्रकाश"],T:["तापमान"]},
    cel:["सेल्सियस","डिग्री"],pct:["प्रतिशत"]},
  te:{law:["కాంతి చర్య","కాంతి ఫాస్ఫారిలేషన్","రసాయన ద్రవాభిసరణ","కిరణజన్య","సంయోగక్రియ","పరిమితి కారక","పత్రహరిత","హరితరేణు","కార్బన్ డై ఆక్సైడ్"],
    ex:{thylakoid:["కాంతి చర్య", "z-పథక", "కాంతి విశ్లేషణ", "అచక్రీయ", "రసాయన ద్రవాభిసరణ", "థైలకాయిడ్", "కాంతి వ్యవస్థ"],cyclic:["చక్రీయ కాంతి", "అవర్ణిక పటలిక"],pigment:["ఆకు వర్ణద్రవ్య", "కెరోటినాయిడ్", "జాంథోఫిల్", "ఎంగెల్‌మన్", "క్రియా వర్ణపట", "శోషణ వర్ణపట"],tomato:["గ్రీన్‌హౌస్","టమాట","పాలీహౌస్"],pond:["నీటి మొక్క","హైడ్రిల్లా","చెరువు"],rice:["వరి","మేఘావృత","వర్షాకాల"],house:["కుండీ","చల్లని కిటికీ","ఇంటి మొక్క"]},
    param:{L:["కాంతి"],T:["ఉష్ణోగ్రత"]},
    cel:["సెల్సియస్","డిగ్రీ"],pct:["శాతం"]},
  ta:{law:["ஒளி வினை","ஒளி பாஸ்பரிகரண","வேதிச் சவ்வூடுபரவல்","ஒளிச்சேர்க்கை","கட்டுப்படுத்தும் காரணி","பச்சையம்","பசுங்கணிகம்","கார்பன் டைஆக்சைடு"],
    ex:{thylakoid:["ஒளி வினை", "z-திட்ட", "ஒளிப்பகுப்பு", "சுழலா", "வேதிச் சவ்வூடுபரவல்", "தைலக்காய்டு", "ஒளி அமைப்பு"],cyclic:["சுழல் ஒளி", "ஸ்ட்ரோமா தட்டு"],pigment:["இலை நிறமி", "கரோட்டினாய்டு", "சாந்தோஃபில்", "எங்கல்மான்", "செயல் நிறமாலை", "உறிஞ்சல் நிறமாலை"],tomato:["பசுமைக் குடில்","பசுமைக்குடில்","தக்காளி"],pond:["நீர்த்தாவர","ஹைட்ரில்லா","குளம்"],rice:["நெல்","பருவமழை","மேகமூட்ட"],house:["தொட்டிச் செடி","குளிர்ந்த சன்னல்","வீட்டுச் செடி"]},
    param:{L:["ஒளி"],T:["வெப்பநிலை"]},
    cel:["செல்சியஸ்","டிகிரி"],pct:["சதவீத","விழுக்காடு"]},
  kn:{law:["ಬೆಳಕಿನ ಕ್ರಿಯೆ","ಬೆಳಕಿನ ಫಾಸ್ಫೊರಿಲೀಕರಣ","ರಾಸಾಯನಿಕ ಪರಾಸರಣ","ದ್ಯುತಿಸಂಶ್ಲೇಷಣೆ","ಮಿತಿಗೊಳಿಸುವ ಅಂಶ","ಪತ್ರಹರಿತ್ತು","ಹರಿತಕಣ","ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್"],
    ex:{thylakoid:["ಬೆಳಕಿನ ಕ್ರಿಯೆ", "z-ಯೋಜನೆ", "ಬೆಳಕು-ವಿಭಜನೆ", "ಅಚಕ್ರೀಯ", "ರಾಸಾಯನಿಕ ಪರಾಸರಣ", "ಥೈಲಕಾಯ್ಡ್", "ಬೆಳಕಿನ ವ್ಯವಸ್ಥೆ"],cyclic:["ಚಕ್ರೀಯ ಬೆಳಕಿನ", "ಸ್ಟ್ರೋಮಾ ಪದರ"],pigment:["ಎಲೆಯ ವರ್ಣದ್ರವ್ಯ", "ಕ್ಯಾರೊಟಿನಾಯ್ಡ್", "ಜ಼ಾಂಥೋಫಿಲ್", "ಎಂಗೆಲ್‌ಮನ್", "ಕ್ರಿಯಾ ರೋಹಿತ", "ಹೀರಿಕೆ ರೋಹಿತ"],tomato:["ಹಸಿರುಮನೆ","ಟೊಮೆಟೊ"],pond:["ಜಲಸಸ್ಯ","ಹೈಡ್ರಿಲ್ಲಾ","ಕೊಳ"],rice:["ಭತ್ತ","ಮಳೆಗಾಲ","ಮೋಡ"],house:["ಕುಂಡ","ತಣ್ಣನೆಯ ಕಿಟಕಿ","ಮನೆ ಗಿಡ"]},
    param:{L:["ಬೆಳಕು"],T:["ತಾಪಮಾನ"]},
    cel:["ಸೆಲ್ಸಿಯಸ್","ಡಿಗ್ರಿ"],pct:["ಶೇಕಡ"]}
}
});
})(window.TB);
