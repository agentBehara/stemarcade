// Kidneys & Excretion — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,arrow,pick}=TB;
const ID='kidney', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const OTHER=0.8, UMIN=0.4;   // L/day lost in breath and stool; the least urine the body can make (it must still remove wastes)
// one nephron on the canvas: capsule → coiled tubule → loop of Henle → tubule → collecting duct (down to the bladder)
const TP=[[452,150],[520,150],[548,186],[500,216],[470,244],[470,420],[495,446],[520,420],[520,272],[572,252],[606,214],[606,468]];
const SEG=[]; let TOT=0; for(let i=0;i<TP.length-1;i++){ const a=TP[i], b=TP[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]); SEG.push([a,b,TOT,L]); TOT+=L; }
const at=f=>{ let s=clamp(f,0,1)*TOT; for(const [a,b,s0,L] of SEG) if(s<=s0+L){ const k=(s-s0)/L; return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]; } return TP[TP.length-1]; };
// the labelled nephron view: capsule → PCT (coiled, cortex) → loop of Henle (medulla) → DCT (cortex) → collecting duct
const VIEWS=['💧 U = F − R','🔬 ∪'];
const NP=[[462,172],[482,186],[500,162],[520,190],[540,162],[560,192],[574,232],[580,300],[580,470],[600,488],[620,470],[620,300],[626,246],[652,222],[680,244],[708,214],[738,236],[764,214],[790,222],[790,505]];
const NSEG=[]; let NTOT=0; for(let i=0;i<NP.length-1;i++){ const a=NP[i], b=NP[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]); NSEG.push([a,b,NTOT,L]); NTOT+=L; }
const nat=f=>{ let s=clamp(f,0,1)*NTOT; for(const [a,b,s0,L] of NSEG) if(s<=s0+L){ const k=(s-s0)/L; return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]; } return NP[NP.length-1]; };
const NDCT=NSEG[11][2]/NTOT;   // where the distal tubule starts (urine-to-be turns gold after it)
function nephron(c,p,r,t,fin){
  c.fillStyle=THEME.panel; rr(c,340,60,610,470,14); c.fill();
  c.fillStyle='rgba(255,204,128,0.18)'; c.fillRect(346,96,598,194); c.fillStyle='rgba(239,154,154,0.20)'; c.fillRect(346,290,598,234);
  c.strokeStyle=THEME.muted; c.lineWidth=1; c.setLineDash([5,5]); c.beginPath(); c.moveTo(346,290); c.lineTo(944,290); c.stroke(); c.setLineDash([]);
  label(c,tx('c.cor'),352,272,THEME.gold,12,'left'); label(c,tx('c.med'),352,310,'#ef9a9a',12,'left');
  // blood: afferent in, efferent out, vasa recta hairpin beside the loop
  c.lineCap='round'; c.strokeStyle='#c62828'; c.lineWidth=5; c.beginPath(); c.moveTo(352,128); c.lineTo(418,160); c.stroke();
  c.strokeStyle='#8e2424'; c.lineWidth=4; c.beginPath(); c.moveTo(440,154); c.quadraticCurveTo(470,130,520,118); c.stroke();
  c.lineWidth=3; c.strokeStyle='#e57373'; c.beginPath(); c.moveTo(560,300); c.lineTo(560,494); c.quadraticCurveTo(600,516,640,494); c.lineTo(640,300); c.stroke();
  // the tubule
  c.strokeStyle='#ffe082'; c.lineWidth=11; c.lineJoin='round'; c.beginPath(); NP.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke();
  c.strokeStyle='#ffca28'; c.lineWidth=16; c.beginPath(); c.moveTo(790,150); c.lineTo(790,505); c.stroke(); c.lineCap='butt';
  arrow(c,790,505,790,526,THEME.gold,'',3);
  // Bowman's capsule round the glomerulus
  c.strokeStyle='#90caf9'; c.lineWidth=5; c.beginPath(); c.arc(430,172,34,0.45,Math.PI*1.95); c.stroke();
  c.fillStyle='#c62828'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(428+12*Math.cos(i*0.9),172+11*Math.sin(i*1.3),8,0,7); c.fill(); }
  // flow: filtrate dots (blue) become urine (gold) after the distal tubule; some water and salts go back to the blood
  const sp=fin?0:t*0.06; for(let i=0;i<30;i++){ const f=((sp+i/30)%1+1)%1, q=nat(f); c.fillStyle=f>NDCT?'#ef6c00':'#1e88e5'; c.beginPath(); c.arc(q[0],q[1],3.6,0,7); c.fill(); }
  const pulse=fin?1:0.5+0.5*Math.sin(t*3);
  c.globalAlpha=0.4+0.6*pulse; [[520,200,520,228],[560,200,560,228],[580,380,556,380],[620,420,644,420],[790,400,766,400]].forEach(([a,b,x,y])=>arrow(c,a,b,x,y,'#4fc3f7','',2)); c.globalAlpha=1;
  label(c,tx('c.bc'),430,120,'#90caf9',12); label(c,tx('c.gl'),430,226,'#ef9a9a',12); label(c,tx('c.pct'),520,250,THEME.vel,12);
  label(c,tx('c.loop'),600,514,THEME.muted,12); label(c,tx('c.vr'),700,430,'#ef9a9a',12); label(c,tx('c.dct'),690,180,THEME.vel,12); label(c,tx('c.cd'),870,330,THEME.gold,12);
  label(c,tx('c.urine'),870,500,THEME.gold,12);
}
const H=i=>{ const s=Math.sin(i*91.7+17.3)*43758.5453; return s-Math.floor(s); };
TB.topic({
id:ID, subj:'bio', ord:16, short:'U = F − R',
hint:[],
route:[{kw:'kid',s:6}],   // kidney / nephron / urine / dialysis words
formula:'U = F − R',
params:{ gfr:{l:'p.gfr',u:'',min:5,max:180,step:1}, drink:{l:'p.drink',u:'L',min:0.5,max:8,step:0.1}, sweat:{l:'p.sweat',u:'L',min:0,max:6,step:0.1}, view:{l:'p.view',choice:VIEWS} },
examples:[
  {id:'normal',set:{gfr:125,drink:2.5,sweat:0.2,view:VIEWS[0]}},
  {id:'hot',set:{gfr:125,drink:3.5,sweat:2,view:VIEWS[0]}},
  {id:'lots',set:{gfr:125,drink:5,sweat:0.2,view:VIEWS[0]}},
  {id:'dialysis',set:{gfr:10,drink:1.5,sweat:0.2,view:VIEWS[0]}},
  {id:'nephron',set:{gfr:125,drink:2.5,sweat:0.2,view:VIEWS[1]}}
],
calc(p){ const F=p.gfr*1.44, u0=p.drink-p.sweat-OTHER, U=clamp(u0,UMIN,F), R=F-U;
  return {F,U,R,re:R/F*100,short:Math.max(0,UMIN-u0),low:p.gfr<15}; },
vals(p,r){ return [[tx('p.gfr'),fmt(p.gfr)+' '+tx('u.mlm')],[tx('v.F'),fmt(r.F,1)+' L'],[tx('v.U'),fmt(r.U,2)+' L'],[tx('v.re'),fmt(r.re,2)+' % ('+fmt(r.R,1)+' L)'],
  [tx('v.in'),fmt(p.drink,1)+' L'],[tx('v.out'),fmt(r.U,2)+' + '+fmt(p.sweat,1)+' + '+OTHER+' L'],[tx('v.state'),tx(r.low?'s.low':r.short>0?'s.dry':'s.ok')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], u0=p.drink-p.sweat-OTHER, S=(k,v)=>tx('sw.'+k,v), id=['normal','hot','lots','dialysis','nephron'].includes(ex.id)?ex.id:'normal';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages).
  out.push(S('ex_'+id)+' '+S(id==='dialysis'?'dayP':'day',{d:fmt(p.drink,1),s:fmt(p.sweat,1)}));
  out.push(S('idea'));
  out.push(S('filt',{g:fmt(p.gfr),ml:fmt(p.gfr*1440),f:fmt(r.F,1)}));
  out.push(r.short>0?S('short',{d:fmt(p.drink,1),s:fmt(p.sweat,1),um:UMIN,u:fmt(r.U,2),x:fmt(r.short,1)})
    :S('urine',{d:fmt(p.drink,1),s:fmt(p.sweat,1),u:fmt(r.U,2),f:fmt(r.F,1),r:fmt(r.R,1),re:fmt(r.re,2)}));
  out.push(r.low?S('low',{g:fmt(p.gfr)}):S('end_'+id));
  out.push(S(p.view===VIEWS[1]?'tryN':'try'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1')]); },
_talkG1(p,r,ex){ return [tx('t1',{g:fmt(p.gfr),F:fmt(r.F,1)}),r.short>0?tx('t2.dry',{d:fmt(p.drink,1),s:fmt(p.sweat,1),x:fmt(r.short,1)}):tx('t2',{d:fmt(p.drink,1),s:fmt(p.sweat,1),u:fmt(r.U,2),re:fmt(r.re,2)}),
  tx('t3.'+ex.id),tx(r.low?'t4.low':'t4',{g:fmt(p.gfr)}),tx('dt1'),tx('dt2'),tx('dt3'),tx('dt4'),tx('dt5')].concat(p.view===VIEWS[1]?[tx('dt6')]:[]); },
draw(c,W,H0,p,r,t,ex){
  sky(c,W,H0,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999;
  // ---- left: the day
  c.save(); rr(c,10,60,320,470,14); c.clip();
  if(id==='hot'){ c.fillStyle='#ffe082'; c.fillRect(10,60,320,470); c.fillStyle='#ff9800'; c.beginPath(); c.arc(260,120,34,0,7); c.fill(); c.fillStyle='#c8a165'; c.fillRect(10,440,320,90);
    person(c,140,450,1.1,'#e53935'); c.fillStyle='#29b6f6'; for(let i=0;i<5;i++){ const y=330+((t*60+i*24)%110); c.beginPath(); c.arc(120+i*11,y,4,0,7); c.fill(); } }
  else if(id==='lots'){ c.fillStyle='#e1f5fe'; c.fillRect(10,60,320,470); c.fillStyle='#8d6e63'; c.fillRect(10,400,320,130);
    const ng=clamp(Math.round(p.drink/0.5),1,16); for(let i=0;i<ng;i++){ const x=30+(i%8)*36, y=i<8?345:270; c.fillStyle='rgba(41,182,246,0.7)'; c.fillRect(x,y+18,24,36); c.strokeStyle='#0277bd'; c.lineWidth=2; c.strokeRect(x,y+8,24,46); } }
  else if(id==='dialysis'){ c.fillStyle='#eceff1'; c.fillRect(10,60,320,470); c.fillStyle='#90a4ae'; c.fillRect(30,380,200,24); c.fillRect(40,404,10,80); c.fillRect(210,404,10,80); c.fillStyle='#fff'; rr(c,30,350,80,30,10); c.fill();
    c.fillStyle='#ffcc80'; c.beginPath(); c.arc(70,338,14,0,7); c.fill(); c.fillStyle='#5c6bc0'; rr(c,90,346,130,32,10); c.fill();
    c.fillStyle='#455a64'; rr(c,240,180,80,230,10); c.fill(); c.fillStyle='#80deea'; c.fillRect(252,196,56,40); c.fillStyle='#b0bec5'; c.fillRect(262,260,36,120);
    c.strokeStyle='#c62828'; c.lineWidth=4; c.beginPath(); c.moveTo(160,352); c.quadraticCurveTo(200,250,250,300); c.stroke(); c.strokeStyle='#ef5350'; c.beginPath(); c.moveTo(150,352); c.quadraticCurveTo(190,300,250,340); c.stroke();
    c.fillStyle='#ffebee'; for(let i=0;i<3;i++){ const f=((t*0.5+i/3)%1); c.beginPath(); c.arc(160+90*f,352-80*Math.sin(f*Math.PI),4,0,7); c.fill(); } }
  else if(id==='nephron'){ c.fillStyle='#f1f8e9'; c.fillRect(10,60,320,470); c.fillStyle='#a1887f'; c.fillRect(10,450,320,80);
    c.fillStyle='#ffffff'; rr(c,30,80,280,330,12); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=2; c.stroke();
    c.fillStyle='#8d3b3b'; c.beginPath(); c.ellipse(150,245,92,128,0,0,7); c.fill(); c.fillStyle='#c76b5a'; c.beginPath(); c.ellipse(150,245,70,104,0,0,7); c.fill();
    c.fillStyle='#9c3d3d'; for(let i=0;i<5;i++){ const a=-1.1+i*0.55, bx=150+60*Math.cos(a), by=245+90*Math.sin(a); c.beginPath(); c.moveTo(bx-18*Math.sin(a),by+18*Math.cos(a)); c.lineTo(bx+18*Math.sin(a),by-18*Math.cos(a)); c.lineTo(196+10*Math.cos(a),245+20*Math.sin(a)); c.fill(); }
    c.fillStyle='#fff3e0'; c.beginPath(); c.ellipse(222,245,30,44,0,0,7); c.fill(); c.strokeStyle='#ffca28'; c.lineWidth=7; c.beginPath(); c.moveTo(230,280); c.quadraticCurveTo(250,340,240,400); c.stroke();
    const g=fin?0.6:(t*0.4)%1; c.fillStyle='#ffd54f'; c.beginPath(); c.arc(234+10*g,286+110*g,4,0,7); c.fill();
    label(c,tx('c.cor'),70,110,THEME.gold,12); label(c,tx('c.med'),150,245,'#ef9a9a',12);
    person(c,260,520,0.95,'#26a69a'); }
  else { c.fillStyle='#e8eaf6'; c.fillRect(10,60,320,470); c.fillStyle='#2e5d3a'; c.fillRect(40,100,250,100); c.fillStyle='#a1887f'; c.fillRect(60,380,200,14); c.fillRect(75,394,10,90); c.fillRect(235,394,10,90);
    person(c,160,480,1.05,'#5c6bc0'); c.fillStyle='rgba(41,182,246,0.75)'; rr(c,220,330,26,50,6); c.fill(); c.fillStyle='#0277bd'; c.fillRect(226,322,14,10); }
  c.restore();
  label(c,tx(r.low?'s.low':r.short>0?'s.dry':'s.ok'),170,40,r.low||r.short>0?THEME.force:THEME.good,15);
  if(r.short>0) label(c,tx('c.more',{x:fmt(r.short,1)}),170,508,THEME.force,14);
  if(p.view===VIEWS[1]){ nephron(c,p,r,t,fin); readout(c,[`F = ${fmt(p.gfr)} mL × 1440 = ${fmt(r.F,1)} L`,`U = F − R = ${fmt(r.U,2)} L`,tx('c.re',{p:fmt(r.re,2)})],650,10); return; }
  // ---- middle: one nephron; most of the filtrate goes back to the blood, a little goes on as urine
  c.fillStyle=THEME.panel; rr(c,340,60,300,470,14); c.fill();
  c.strokeStyle='#e57373'; c.lineWidth=6; c.beginPath(); c.moveTo(440,250); c.lineTo(440,470); c.lineTo(550,470); c.lineTo(550,262); c.stroke();
  c.strokeStyle='#ffe082'; c.lineWidth=12; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); TP.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke();
  c.strokeStyle='#90caf9'; c.lineWidth=5; c.beginPath(); c.arc(420,132,38,0.35,Math.PI*1.85); c.stroke();
  c.fillStyle='#c62828'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(420+14*Math.cos(i*0.9),132+12*Math.sin(i*1.3),9,0,7); c.fill(); }
  c.strokeStyle='#c62828'; c.lineWidth=5; c.beginPath(); c.moveTo(360,92); c.lineTo(405,120); c.stroke();
  const kS=clamp(Math.round(36*r.U/r.F*5),1,12), sp=fin?0:t*0.09;
  for(let i=0;i<36;i++){ const f=((sp+i/36)%1+1)%1, th=0.12+0.78*H(i);
    if(i<kS||f<th){ const q=at(f); c.fillStyle=i<kS?THEME.gold:'#4fc3f7'; c.beginPath(); c.arc(q[0],q[1],4,0,7); c.fill(); }
    else if(f<th+0.06){ const q=at(th), k=(f-th)/0.06, tx0=q[0]<495?440:550; c.globalAlpha=1-k; c.fillStyle='#4fc3f7'; c.beginPath(); c.arc(q[0]+(tx0-q[0])*k,q[1],4,0,7); c.fill(); c.globalAlpha=1; } }
  for(const y of [300,360,410]){ arrow(c,466,y,446,y,'#4fc3f7','',3); arrow(c,524,y,544,y,'#4fc3f7','',3); }
  const lvl=clamp(r.U/8,0.04,1)*(fin?1:0.3+0.7*((t%6)/6)); c.fillStyle='rgba(255,213,79,0.25)'; c.beginPath(); c.ellipse(606,500,26,18,0,0,7); c.fill();
  c.save(); c.beginPath(); c.ellipse(606,500,26,18,0,0,7); c.clip(); c.fillStyle='#ffd54f'; c.fillRect(578,518-36*lvl,56,36*lvl); c.restore(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.ellipse(606,500,26,18,0,0,7); c.stroke();
  label(c,tx('c.glom'),400,78,'#ef9a9a',13); label(c,tx('c.back'),495,282,'#4fc3f7',13); label(c,tx('c.loop'),495,486,THEME.muted,12); label(c,tx('c.bladder'),560,520,THEME.gold,12);
  // ---- right: the numbers and the day's water in bars
  readout(c,[`F = ${fmt(p.gfr)} mL × 1440 = ${fmt(r.F,1)} L`,`U = F − R = ${fmt(r.U,2)} L`,tx('c.re',{p:fmt(r.re,2)})],650,10);
  const bb=430, bh=270, b1=v=>bh*clamp(v/260,0,1), b2=v=>bh*clamp(v/9,0,1);
  c.fillStyle=THEME.panel; rr(c,650,bb-bh-26,300,bh+130,12); c.fill();
  c.fillStyle='#4fc3f7'; c.fillRect(672,bb-b1(r.F),56,b1(r.F)); c.fillStyle=THEME.gold; c.fillRect(672,bb-Math.max(2,b1(r.U)),56,Math.max(2,b1(r.U)));
  c.fillStyle='#29b6f6'; c.fillRect(772,bb-b2(p.drink),50,b2(p.drink));
  let y=bb; [[r.U,THEME.gold],[p.sweat,'#80deea'],[OTHER,'#b0bec5']].forEach(([v,col])=>{ const h=b2(v); c.fillStyle=col; c.fillRect(862,y-h,50,h); y-=h; });
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(660,bb); c.lineTo(940,bb); c.stroke();
  c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.textAlign='center';
  c.fillText(fmt(r.F,0)+' L',700,bb-b1(r.F)-6,90); c.fillText(fmt(p.drink,1)+' L',797,bb-b2(p.drink)-6,80); c.fillText(fmt(r.U+p.sweat+OTHER,1)+' L',887,y-6,80);
  c.fillText(tx('c.fil'),700,bb+16,90); c.fillText(tx('c.in'),797,bb+16,80); c.fillText(tx('c.out'),887,bb+16,80);
  [[THEME.gold,'c.urine'],['#80deea','c.sw'],['#b0bec5','c.oth']].forEach(([col,k],j)=>{ c.fillStyle=col; c.fillRect(668,bb+34+j*22,12,12); label(c,tx(k),690,bb+40+j*22,THEME.ink,12,'left'); });
},
// dialysis and "lots of water" words win over "sweat" when a prompt has both (sweat is also mentioned in those prompts)
pickEx(x){ const K=this.KW||{}, has=l=>(l||[]).some(w=>x.q.includes(w)); return has(K.dia)?this.examples[3]:has(K.much)?this.examples[2]:has(K.nephw)?this.examples[4]:null; },
problems(p,r){
  const cur={from:true,q:tx('q1',{g:fmt(p.gfr),u:fmt(r.U,2)}),steps:[tx('s1a',{g:fmt(p.gfr),F:fmt(r.F,1)}),tx('s1b',{F:fmt(r.F,1),u:fmt(r.U,2),R:fmt(r.R,1),re:fmt(r.re,2)})],ans:tx('a1',{F:fmt(r.F,1),re:fmt(r.re,2)})};
  const g2=pick([100,110,120,125]), F2=g2*1.44;
  const q2={q:tx('q2',{g:g2}),steps:[tx('s2a'),`${g2} mL × 1440 = ${fmt(g2*1440)} mL = ${fmt(F2,1)} L`],ans:tx('a2',{F:fmt(F2,1)})};
  const F3=pick([150,170,180]), re3=pick([98.5,99,99.5]), U3=F3*(1-re3/100);
  const q3={q:tx('q3',{F:F3,re:re3}),steps:[tx('s3a',{re:re3,k:fmt(100-re3,1)}),`${F3} L × ${fmt((100-re3)/100,3)} = ${fmt(U3,2)} L`],ans:tx('a3',{u:fmt(U3,2)})};
  const d4=pick([2.5,3,3.5]), s4=pick([0.3,0.5,1]), U4=d4-s4-OTHER;
  const q4={q:tx('q4',{d:d4,s:s4}),steps:[tx('s4a'),`${d4} − ${s4} − 0.8 = ${fmt(U4,1)} L`],ans:tx('a4',{u:fmt(U4,1)})};
  const QZ=(n,c)=>{ const i=pick(Array.from({length:c},(_,j)=>j)); return {q:tx('qz'+n,{x:tx('qz'+n+'.k'+i)}),steps:[tx('sz'+n),tx('qz'+n+'.a'+i)],ans:tx('qz'+n+'.a'+i)}; };
  return [cur,q2,q3,q4,QZ(1,6),QZ(2,6),QZ(3,3),QZ(4,3)];
},
parse(q,nums,setP,x){
  if(x.has(q,(x.KW&&x.KW.nephw)||[])) setP('view',VIEWS[1],tx('und.view'));
  const low=x.raw.toLowerCase(), K=x.KW, last=(s,l)=>Math.max(-1,...(l||[]).map(w=>s.lastIndexOf(w)));
  const aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
  const put=(n,L)=>{ const tk=aft(n).match(/^(\S*)\s*(.*)$/), a=/[,;.]$/.test(tk[1])?'':tk[2].slice(0,10), b=low.slice(Math.max(0,n.at-24),n.at);
    if(x.has(a,K.sweatw)) setP('sweat',L); else if(x.has(a,K.drinkw)) setP('drink',L);
    else { const s=last(b,K.sweatw), d=last(b,K.drinkw); if(s>d) setP('sweat',L); else if(d>s||L<20) setP('drink',L); else setP('gfr',L*1000/1440,tx('und.F',{F:fmt(L)})); }
    n.kind='used'; };
  nums.forEach(n=>{ if(n.kind==='volume'){ if(n.f===1&&n.v<=200){ setP('gfr',n.v); n.kind='used'; } else put(n,n.v*n.f/1000); }
    else if(!n.kind&&(K.litre||[]).some(w=>aft(n).startsWith(w))) put(n,n.v); });
  const b=nums.filter(n=>!n.kind&&n.v>=5&&n.v<=180); if(b.length===1){ setP('gfr',b[0].v); b[0].kind='used'; } },
tests:[
  ["en","structure of a nephron: Bowman's capsule, glomerulus, PCT, loop of Henle, DCT, collecting duct, vasa recta","nephron",{"view":"🔬 ∪"}],
  ["en","kidney model in the biology lab: label the parts of the nephron in cortex and medulla, filtration 125 mL/min","nephron",{"view":"🔬 ∪","gfr":125}],
  ["es","estructura de la nefrona: cápsula de Bowman, glomérulo, asa de Henle, túbulo colector","nephron",{"view":"🔬 ∪"}],
  ["hi","वृक्काणु की संरचना: बोमन संपुट, केशिकागुच्छ, हेनले लूप, संग्राहक नलिका","nephron",{"view":"🔬 ∪"}],
  ["te","వృక్క నాళిక నిర్మాణం: బౌమన్ గుళిక, గ్లోమరులస్, హెన్లీ శిక్యం, సంగ్రహణ నాళం","nephron",{"view":"🔬 ∪"}],
  ["ta","நெஃப்ரானின் அமைப்பு: பௌமானின் கிண்ணம், கிளாமருலஸ், ஹென்லே வளைவு, சேகரிப்பு நாளம்","nephron",{"view":"🔬 ∪"}],
  ["kn","ನೆಫ್ರಾನ್ ರಚನೆ: ಬೌಮನ್ ಸಂಪುಟ, ಗ್ಲೋಮೆರುಲಸ್, ಹೆನ್ಲೆ ಕುಣಿಕೆ, ಸಂಗ್ರಹಣಾ ನಾಳ","nephron",{"view":"🔬 ∪"}],
  ["en","a normal school day: kidneys filter 125 mL/min, drink 2.5 L of water, sweat 0.2 L","normal",{"gfr":125,"drink":2.5,"sweat":0.2}],
  ["en","hot day, lots of sweating: 2 L sweat, drank 3.5 L, kidneys 125 mL/min","hot",{"gfr":125,"drink":3.5,"sweat":2}],
  ["en","drinking lots of water: 5 L a day, sweat 0.2 L, kidney filtration 125 mL/min, how much urine?","lots",{"gfr":125,"drink":5,"sweat":0.2}],
  ["en","dialysis patient: kidney filtration only 10 mL/min, drinks 1.5 L, sweat 0.2 L","dialysis",{"gfr":10,"drink":1.5,"sweat":0.2}],
  ["es","día caluroso, mucho sudor: suda 2 L, bebe 3.5 L, riñones 125 mL/min","hot",{"gfr":125,"drink":3.5,"sweat":2}],
  ["es","diálisis: los riñones filtran solo 10 mL/min, bebe 1.5 litros, sudor 0.2 litros","dialysis",{"gfr":10,"drink":1.5,"sweat":0.2}],
  ["hi","सामान्य स्कूल का दिन: वृक्क 125 मिलीलीटर प्रति मिनट छानते हैं, 2.5 लीटर पानी पीना, पसीना 0.2 लीटर","normal",{"gfr":125,"drink":2.5,"sweat":0.2}],
  ["hi","बहुत पानी पीने वाला दिन: पीया 5 लीटर, पसीना 0.2 लीटर, गुर्दे 125 मिलीलीटर प्रति मिनट","lots",{"gfr":125,"drink":5,"sweat":0.2}],
  ["te","డయాలసిస్ రోగి: మూత్రపిండాలు నిమిషానికి 10 మి.లీ మాత్రమే, తాగేది 1.5 లీటర్లు, చెమట 0.2 లీటర్లు","dialysis",{"gfr":10,"drink":1.5,"sweat":0.2}],
  ["te","సాధారణ బడి రోజు: మూత్రపిండాలు నిమిషానికి 125 మి.లీ, తాగేది 2.5 లీటర్లు, చెమట 0.2 లీటర్లు","normal",{"gfr":125,"drink":2.5,"sweat":0.2}],
  ["ta","வெயில் நாளில் வியர்வை 2 லிட்டர், குடித்தது 3.5 லிட்டர், சிறுநீரகம் நிமிடத்துக்கு 125 மி.லி","hot",{"gfr":125,"drink":3.5,"sweat":2}],
  ["ta","டயாலிசிஸ் நோயாளி: சிறுநீரகம் நிமிடத்துக்கு 10 மி.லி, குடிப்பது 1.5 லிட்டர், வியர்வை 0.2 லிட்டர்","dialysis",{"gfr":10,"drink":1.5,"sweat":0.2}],
  ["kn","ಹೆಚ್ಚು ನೀರು ಕುಡಿದ ದಿನ: ಕುಡಿದದ್ದು 5 ಲೀಟರ್, ಬೆವರು 0.2 ಲೀಟರ್, ಮೂತ್ರಪಿಂಡ ನಿಮಿಷಕ್ಕೆ 125 ಮಿ.ಲೀ","lots",{"gfr":125,"drink":5,"sweat":0.2}],
  ["kn","ಬೇಸಿಗೆಯ ದಿನ ಬೆವರು 2 ಲೀಟರ್, ಕುಡಿದದ್ದು 3.5 ಲೀಟರ್, ಮೂತ್ರಪಿಂಡ ನಿಮಿಷಕ್ಕೆ 125 ಮಿ.ಲೀ","hot",{"gfr":125,"drink":3.5,"sweat":2}]
],
i18n:{
 en:{
   "sw.ex_normal":"It is a normal school day.","sw.ex_hot":"A hot day: you sweat a lot playing outside.","sw.ex_lots":"You drink lots of water today.","sw.ex_dialysis":"In hospital, a patient's kidneys hardly work, so a dialysis machine helps.","sw.ex_nephron":"In the biology lab, you look at a model of one kidney filter.","sw.day":"In the day, you drink {d} L (litres) and sweat {s} L.","sw.dayP":"In the day, the patient drinks {d} L (litres) and sweats {s} L.","sw.idea":"Each kidney has about a million tiny filters (<b>nephrons</b>). They filter the liquid part of the blood, send useful things and most of the water <b>back to the blood</b>, and let the wastes leave as <b>urine</b>.","sw.filt":"The kidneys filter {g} mL (millilitres) a minute. A day has 1440 minutes: {g} × 1440 = {ml} mL = <b>{f} L</b> of filtered liquid a day.","sw.short":"Water left for urine: {d} − {s} − 0.8 (breath, stool) is less than the smallest safe amount, {um} L. So the urine is just {u} L and dark yellow: <b>drink about {x} L more</b>.","sw.urine":"Urine: {d} − {s} − 0.8 (breath, stool) = <b>{u} L</b>. So {f} − {u} = {r} L goes back to the blood: <b>{re} %</b>!","sw.low":"Only {g} mL a minute is far below the healthy 90 to 125: the kidneys cannot clean the blood. This needs a doctor, and dialysis may be needed.","sw.end_normal":"Filtering so much and taking nearly all back makes sure every waste is caught.","sw.end_hot":"On a hot day the body saves water: less, darker urine. Pale yellow means you drink enough.","sw.end_lots":"Extra water simply leaves as more urine; the filtering speed stays the same.","sw.end_dialysis":"Dialysis filters the blood through a thin sheet, usually 3 times a week. Doctors decide who needs it.","sw.end_nephron":"Most water is taken back in the first coiled tube and the long loop.","sw.tryN":"Try it: follow the blue dots from the capsule; they turn orange (urine) after the second coiled tube.","sw.try":"Try it: raise the \"sweat in a day\" slider and watch the label at the top turn red when you lose too much water.",
  "g1t1":"Plants excrete too, without kidneys: they lose oxygen and water vapour through stomata, store some wastes in old leaves and bark that fall off, keep resins and gums in old xylem, and release some wastes into the soil.",
  "p.view":"view","ex.nephron":"🔬 Kidney model in the biology lab","und.view":"view: labelled nephron","t3.nephron":"Ask: follow one drop of filtrate on the diagram from Bowman's capsule to the collecting duct. Where is most water taken back, and why do the loops and collecting ducts lie in the medulla?","dt6":"On the diagram: blood enters the glomerulus by the afferent arteriole and leaves by the narrower efferent arteriole; the filtrate flows capsule → PCT → loop of Henle → DCT → collecting duct, while the vasa recta run beside the loop in the medulla.","c.cor":"cortex","c.med":"medulla","c.bc":"Bowman's capsule","c.gl":"glomerulus","c.pct":"PCT","c.dct":"DCT","c.cd":"collecting duct","c.vr":"vasa recta",
  "dt1":"Nitrogen waste: ammonotelic animals excrete ammonia (bony fish, tadpoles — needs plenty of water); ureotelic animals excrete urea (mammals, adult frogs, marine fish); uricotelic animals excrete uric acid as a paste (birds, reptiles, insects — saves water).","dt2":"Each kidney has about a million nephrons. A nephron: glomerulus inside Bowman's capsule (together the Malpighian body) → proximal convoluted tubule (PCT) → Henle's loop → distal convoluted tubule (DCT) → collecting duct. The cortex holds the capsules and convoluted tubules; the medulla holds the loops and ducts.","dt3":"The PCT takes back nearly all glucose and amino acids and 70–80% of salt and water; the descending limb of Henle's loop lets water out, the ascending limb pumps salt out; the DCT adjusts Na⁺, K⁺ and H⁺; the collecting duct removes more water. Counter-current flow in the loop and the vasa recta keeps the medulla salty (up to about 1200 mOsmol/L), so urine can be concentrated.","dt4":"Regulation: when blood is too concentrated, the hypothalamus makes the pituitary release ADH → more water is reabsorbed. Low blood pressure makes the JG apparatus release renin → angiotensin II and aldosterone raise pressure and Na⁺ reabsorption. Stretching of the heart's atria releases ANF, which widens vessels and lowers pressure.","dt5":"Disorders (see a doctor): uraemia (urea builds up — treated by haemodialysis or a kidney transplant), renal calculi (kidney stones of salts such as oxalates), glomerulonephritis (inflamed glomeruli). Drinking enough water helps the kidneys.","qz1":"How does this animal get rid of nitrogen waste: {x}?","sz1":"Plenty of water → ammonia; some water saving → urea; strong water saving → uric acid.","qz1.k0":"a rohu fish in a pond","qz1.a0":"ammonotelic: ammonia","qz1.k1":"a sparrow","qz1.a1":"uricotelic: uric acid","qz1.k2":"a human","qz1.a2":"ureotelic: urea","qz1.k3":"a cockroach","qz1.a3":"uricotelic: uric acid","qz1.k4":"an adult frog","qz1.a4":"ureotelic: urea","qz1.k5":"a tadpole","qz1.a5":"ammonotelic: ammonia","qz2":"Which part of the nephron {x}?","sz2":"Follow the filtrate: Bowman's capsule → PCT → Henle's loop → DCT → collecting duct.","qz2.k0":"filters blood under pressure","qz2.a0":"the glomerulus in Bowman's capsule","qz2.k1":"takes back almost all glucose and amino acids","qz2.a1":"the proximal convoluted tubule (PCT)","qz2.k2":"lets water out but not salt","qz2.a2":"the descending limb of Henle's loop","qz2.k3":"pumps salt out but lets no water through","qz2.a3":"the ascending limb of Henle's loop","qz2.k4":"fine-tunes Na⁺, K⁺ and H⁺","qz2.a4":"the distal convoluted tubule (DCT)","qz2.k5":"removes extra water under ADH to make concentrated urine","qz2.a5":"the collecting duct","qz3":"What does the body do: {x}?","sz3":"Name the sensor, the hormone and its effect on the kidney.","qz3.k0":"after a long hot walk the blood is too concentrated","qz3.a0":"ADH rises → more water reabsorbed → small amount of dark urine","qz3.k1":"blood pressure falls after blood loss","qz3.a1":"renin → angiotensin II and aldosterone → pressure and Na⁺ go up","qz3.k2":"blood volume is high and the atria are stretched","qz3.a2":"ANF is released → vessels widen, more Na⁺ and water leave","qz4":"{x}: what is this condition?","sz4":"Decide whether it is waste building up, a stone, or inflammation — and that a doctor must treat it.","qz4.k0":"urea builds up in the blood because the kidneys fail","qz4.a0":"uraemia: treated by haemodialysis or a kidney transplant","qz4.k1":"hard crystals of salts form inside the kidney","qz4.a1":"renal calculi (kidney stones)","qz4.k2":"the glomeruli of the kidneys become inflamed","qz4.a2":"glomerulonephritis",
  "name":"Kidneys & Excretion",
  "fsub":"urine = filtrate − water taken back; filtrate in a day = filtration rate × 1440 minutes",
  "idea":"Each kidney has about a million nephrons. In each one, blood is filtered at the glomerulus; useful things (glucose, salts and most of the water) are taken back into the blood, and the wastes leave in a small amount of urine.",
  "u.mlm":"mL/min","p.gfr":"filtration rate (mL/min)","p.drink":"water drunk in a day","p.sweat":"sweat in a day",
  "ex.normal":"🏫 A normal school day","ex.hot":"☀️ Hot day, lots of sweat","ex.lots":"🥤 Drinking lots of water","ex.dialysis":"🏥 Dialysis machine",
  "v.F":"filtrate in a day","v.U":"urine in a day","v.re":"taken back","v.in":"water in","v.out":"water out (urine + sweat + breath)","v.state":"kidneys",
  "s.ok":"water balanced","s.dry":"losing too much water","s.low":"very low filtration",
  "c.more":"drink {x} L more","c.glom":"glomerulus","c.back":"back to blood","c.loop":"loop of Henle","c.bladder":"urine","c.re":"taken back: {p} %",
  "c.fil":"filtrate","c.in":"water in","c.out":"water out","c.urine":"urine","c.sw":"sweat","c.oth":"breath, stool",
  "t1":"The kidneys filter {g} mL of blood plasma a minute: × 1440 minutes = {F} L of filtrate a day.",
  "t2":"Drink {d} L − sweat {s} L − 0.8 L (breath, stool) → {u} L of urine. So {re} % of the filtrate goes back into the blood.",
  "t2.dry":"Drink {d} L but lose {s} L in sweat: the kidneys take back almost everything and the urine turns dark yellow. Drink about {x} L more water.",
  "t3.normal":"Ask: why filter about 180 L a day only to take 99 % of it back? (So that every waste is caught, while useful things are kept.)",
  "t3.hot":"On a hot day the body saves water: less, darker urine. Pale yellow urine means you are drinking enough.",
  "t3.lots":"Extra water simply leaves as more urine: the kidneys take back a little less. The filtration rate stays the same.",
  "t3.dialysis":"When the kidneys fail, a dialysis machine filters the blood through a thin membrane, usually 3 times a week in a hospital. Doctors decide who needs it.",
  "t4":"Healthy kidneys filter about 90–125 mL a minute; now {g} mL a minute. Keep them healthy: drink water and eat less salt.",
  "t4.low":"Only {g} mL a minute: the kidneys cannot clean the blood well enough. This needs a doctor's care, and dialysis may be needed.",
  "und.F":"filtrate {F} L a day",
  "q1":"On the board: filtration rate {g} mL/min, urine {u} L a day. Find the filtrate in a day and the share of it taken back.",
  "s1a":"Filtrate = {g} mL × 1440 = {F} L a day",
  "s1b":"Taken back = {F} − {u} = {R} L, that is {R} ÷ {F} = {re} %",
  "a1":"{F} L a day; {re} % taken back",
  "q2":"The kidneys filter {g} mL of plasma each minute. How many litres of filtrate do they make in a day?",
  "s2a":"A day has 24 × 60 = 1440 minutes",
  "a2":"{F} L a day",
  "q3":"The kidneys make {F} L of filtrate a day and take back {re} % of it. How much urine is made?",
  "s3a":"Urine is the part not taken back: 100 − {re} = {k} %",
  "a3":"{u} L a day",
  "q4":"A student drinks {d} L of water in a day, loses {s} L as sweat and 0.8 L in breath and stool. How much urine do the kidneys make?",
  "s4a":"Water out = water in: urine = drink − sweat − breath and stool",
  "a4":"{u} L of urine"
 },
 es:{
   "sw.ex_normal":"Es un día normal de colegio.","sw.ex_hot":"Un día de calor: sudas mucho jugando fuera.","sw.ex_lots":"Hoy bebes mucha agua.","sw.ex_dialysis":"En el hospital, los riñones de un paciente apenas funcionan, así que le ayuda una máquina de diálisis.","sw.ex_nephron":"En el laboratorio de biología miras un modelo de un filtro del riñón.","sw.day":"En el día, bebes {d} L (litros) y sudas {s} L.","sw.dayP":"En el día, el paciente bebe {d} L (litros) y suda {s} L.","sw.idea":"Cada riñón tiene alrededor de un millón de filtros diminutos (<b>nefronas</b>). Filtran la parte líquida de la sangre, devuelven las cosas útiles y casi toda el agua <b>a la sangre</b>, y dejan salir los desechos como <b>orina</b>.","sw.filt":"Los riñones filtran {g} mL (mililitros) por minuto. Un día tiene 1440 minutos: {g} × 1440 = {ml} mL = <b>{f} L</b> de líquido filtrado al día.","sw.short":"Agua que queda para la orina: {d} − {s} − 0.8 (aliento, heces) es menos que la cantidad mínima segura, {um} L. Así que la orina es solo {u} L y de color amarillo oscuro: <b>bebe unos {x} L más</b>.","sw.urine":"Orina: {d} − {s} − 0.8 (aliento, heces) = <b>{u} L</b>. Así que {f} − {u} = {r} L vuelven a la sangre: ¡<b>{re} %</b>!","sw.low":"Solo {g} mL por minuto está muy por debajo de lo sano, 90 a 125: los riñones no pueden limpiar la sangre. Hace falta un médico, y puede necesitarse diálisis.","sw.end_normal":"Filtrar tanto y devolver casi todo asegura que se atrape cada desecho.","sw.end_hot":"En un día de calor el cuerpo ahorra agua: menos orina y más oscura. Amarillo pálido significa que bebes suficiente.","sw.end_lots":"El agua de más simplemente sale como más orina; la velocidad de filtrado sigue igual.","sw.end_dialysis":"La diálisis filtra la sangre a través de una lámina fina, normalmente 3 veces por semana. Los médicos deciden quién la necesita.","sw.end_nephron":"La mayor parte del agua se recupera en el primer tubo enrollado y en el asa larga.","sw.tryN":"Pruébalo: sigue los puntos azules desde la cápsula; se vuelven naranjas (orina) después del segundo tubo enrollado.","sw.try":"Pruébalo: sube el control \"sudor en un día\" y mira cómo la etiqueta de arriba se pone roja cuando pierdes demasiada agua.",
  "g1t1":"Las plantas también excretan, sin riñones: expulsan oxígeno y vapor de agua por los estomas, guardan algunos desechos en hojas viejas y corteza que se caen, acumulan resinas y gomas en el xilema viejo y liberan otros desechos al suelo.",
  "p.view":"vista","ex.nephron":"🔬 Modelo de riñón en el laboratorio","und.view":"vista: nefrona rotulada","t3.nephron":"Pregunta: sigue una gota de filtrado en el diagrama desde la cápsula de Bowman hasta el túbulo colector. ¿Dónde se recupera la mayor parte del agua, y por qué las asas y los túbulos colectores están en la médula?","dt6":"En el diagrama: la sangre entra al glomérulo por la arteriola aferente y sale por la eferente, más estrecha; el filtrado va cápsula → TCP → asa de Henle → TCD → túbulo colector, mientras los vasos rectos corren junto al asa en la médula.","c.cor":"corteza","c.med":"médula","c.bc":"cápsula de Bowman","c.gl":"glomérulo","c.pct":"túbulo proximal","c.dct":"túbulo distal","c.cd":"túbulo colector","c.vr":"vasos rectos",
  "dt1":"Desechos nitrogenados: los animales amoniotélicos excretan amoníaco (peces óseos, renacuajos; requiere mucha agua); los ureotélicos excretan urea (mamíferos, ranas adultas, peces marinos); los uricotélicos excretan ácido úrico en pasta (aves, reptiles, insectos; ahorra agua).","dt2":"Cada riñón tiene alrededor de un millón de nefronas. Una nefrona: glomérulo dentro de la cápsula de Bowman (juntos, el corpúsculo de Malpighi) → túbulo contorneado proximal (TCP) → asa de Henle → túbulo contorneado distal (TCD) → conducto colector. La corteza contiene las cápsulas y los túbulos contorneados; la médula, las asas y los conductos.","dt3":"El TCP recupera casi toda la glucosa y los aminoácidos y el 70–80% de sal y agua; la rama descendente del asa de Henle deja salir agua, la ascendente bombea sal hacia fuera; el TCD ajusta Na⁺, K⁺ y H⁺; el conducto colector retira más agua. El flujo a contracorriente en el asa y los vasos rectos mantiene salada la médula (hasta unos 1200 mOsmol/L), así la orina puede concentrarse.","dt4":"Regulación: si la sangre está muy concentrada, el hipotálamo hace que la hipófisis libere ADH → se reabsorbe más agua. Una presión baja hace que el aparato yuxtaglomerular libere renina → la angiotensina II y la aldosterona elevan la presión y la reabsorción de Na⁺. Al estirarse las aurículas, el corazón libera ANF, que dilata los vasos y baja la presión.","dt5":"Trastornos (consultar a un médico): uremia (se acumula urea; se trata con hemodiálisis o trasplante de riñón), cálculos renales (piedras de sales como oxalatos), glomerulonefritis (glomérulos inflamados). Beber suficiente agua ayuda a los riñones.","qz1":"¿Cómo elimina este animal sus desechos nitrogenados: {x}?","sz1":"Mucha agua → amoníaco; algo de ahorro de agua → urea; gran ahorro de agua → ácido úrico.","qz1.k0":"un pez rohu en un estanque","qz1.a0":"amoniotélico: amoníaco","qz1.k1":"un gorrión","qz1.a1":"uricotélico: ácido úrico","qz1.k2":"un ser humano","qz1.a2":"ureotélico: urea","qz1.k3":"una cucaracha","qz1.a3":"uricotélico: ácido úrico","qz1.k4":"una rana adulta","qz1.a4":"ureotélico: urea","qz1.k5":"un renacuajo","qz1.a5":"amoniotélico: amoníaco","qz2":"¿Qué parte de la nefrona {x}?","sz2":"Sigue el filtrado: cápsula de Bowman → TCP → asa de Henle → TCD → conducto colector.","qz2.k0":"filtra la sangre a presión","qz2.a0":"el glomérulo en la cápsula de Bowman","qz2.k1":"recupera casi toda la glucosa y los aminoácidos","qz2.a1":"el túbulo contorneado proximal (TCP)","qz2.k2":"deja salir agua pero no sal","qz2.a2":"la rama descendente del asa de Henle","qz2.k3":"bombea sal hacia fuera pero no deja pasar agua","qz2.a3":"la rama ascendente del asa de Henle","qz2.k4":"ajusta finamente Na⁺, K⁺ y H⁺","qz2.a4":"el túbulo contorneado distal (TCD)","qz2.k5":"retira agua extra bajo la ADH para concentrar la orina","qz2.a5":"el conducto colector","qz3":"¿Qué hace el cuerpo: {x}?","sz3":"Nombra el sensor, la hormona y su efecto en el riñón.","qz3.k0":"tras una larga caminata con calor la sangre está muy concentrada","qz3.a0":"sube la ADH → se reabsorbe más agua → poca orina oscura","qz3.k1":"la presión baja tras una pérdida de sangre","qz3.a1":"renina → angiotensina II y aldosterona → suben la presión y el Na⁺","qz3.k2":"hay mucho volumen de sangre y las aurículas se estiran","qz3.a2":"se libera ANF → los vasos se dilatan, sale más Na⁺ y agua","qz4":"{x}: ¿qué afección es?","sz4":"Decide si es acumulación de desechos, una piedra o una inflamación; siempre la trata un médico.","qz4.k0":"la urea se acumula en la sangre porque los riñones fallan","qz4.a0":"uremia: se trata con hemodiálisis o trasplante de riñón","qz4.k1":"se forman cristales duros de sales dentro del riñón","qz4.a1":"cálculos renales (piedras en el riñón)","qz4.k2":"los glomérulos de los riñones se inflaman","qz4.a2":"glomerulonefritis",
  "name":"Los riñones y la excreción",
  "fsub":"orina = filtrado − agua reabsorbida; filtrado en un día = tasa de filtración × 1440 minutos",
  "idea":"Cada riñón tiene alrededor de un millón de nefronas. En cada una, la sangre se filtra en el glomérulo; lo útil (glucosa, sales y casi toda el agua) vuelve a la sangre, y los desechos salen en una pequeña cantidad de orina.",
  "u.mlm":"mL/minuto","p.gfr":"tasa de filtración (mL/min)","p.drink":"agua bebida en un día","p.sweat":"sudor en un día",
  "ex.normal":"🏫 Un día normal de clase","ex.hot":"☀️ Día caluroso, mucho sudor","ex.lots":"🥤 Beber mucha agua","ex.dialysis":"🏥 Máquina de diálisis",
  "v.F":"filtrado en un día","v.U":"orina en un día","v.re":"reabsorbido","v.in":"agua que entra","v.out":"agua que sale (orina + sudor + aliento)","v.state":"riñones",
  "s.ok":"agua equilibrada","s.dry":"pierde demasiada agua","s.low":"filtración muy baja",
  "c.more":"bebe {x} L más","c.glom":"glomérulo","c.back":"vuelve a la sangre","c.loop":"asa de Henle","c.bladder":"orina","c.re":"reabsorbido: {p} %",
  "c.fil":"filtrado","c.in":"entra","c.out":"sale","c.urine":"orina","c.sw":"sudor","c.oth":"aliento, heces",
  "t1":"Los riñones filtran {g} mL de plasma por minuto: × 1440 minutos = {F} L de filtrado al día.",
  "t2":"Bebe {d} L − suda {s} L − 0.8 L (aliento, heces) → {u} L de orina. Así que el {re} % del filtrado vuelve a la sangre.",
  "t2.dry":"Bebe {d} L pero pierde {s} L en sudor: los riñones reabsorben casi todo y la orina se vuelve amarillo oscuro. Hay que beber unos {x} L más de agua.",
  "t3.normal":"Pregunta: ¿por qué filtrar unos 180 L al día para reabsorber el 99 %? (Para atrapar todos los desechos y guardar lo útil).",
  "t3.hot":"En un día caluroso el cuerpo ahorra agua: menos orina y más oscura. Una orina amarillo claro indica que bebes lo suficiente.",
  "t3.lots":"El agua de más sale como más orina: los riñones reabsorben un poco menos. La tasa de filtración no cambia.",
  "t3.dialysis":"Cuando los riñones fallan, una máquina de diálisis filtra la sangre a través de una membrana fina, normalmente 3 veces por semana en un hospital. Los médicos deciden quién la necesita.",
  "t4":"Unos riñones sanos filtran unos 90–125 mL por minuto; ahora {g} mL por minuto. Para cuidarlos: bebe agua y come menos sal.",
  "t4.low":"Solo {g} mL por minuto: los riñones no limpian bien la sangre. Esto necesita atención médica y puede hacer falta diálisis.",
  "und.F":"filtrado {F} L al día",
  "q1":"En la pizarra: tasa de filtración {g} mL/min, orina {u} L al día. Halla el filtrado de un día y la parte que se reabsorbe.",
  "s1a":"Filtrado = {g} mL × 1440 = {F} L al día",
  "s1b":"Reabsorbido = {F} − {u} = {R} L, es decir {R} ÷ {F} = {re} %",
  "a1":"{F} L al día; se reabsorbe el {re} %",
  "q2":"Los riñones filtran {g} mL de plasma cada minuto. ¿Cuántos litros de filtrado producen en un día?",
  "s2a":"Un día tiene 24 × 60 = 1440 minutos",
  "a2":"{F} L al día",
  "q3":"Los riñones producen {F} L de filtrado al día y reabsorben el {re} %. ¿Cuánta orina se produce?",
  "s3a":"La orina es la parte no reabsorbida: 100 − {re} = {k} %",
  "a3":"{u} L al día",
  "q4":"Un alumno bebe {d} L de agua en un día, pierde {s} L en sudor y 0.8 L en el aliento y las heces. ¿Cuánta orina producen sus riñones?",
  "s4a":"Agua que sale = agua que entra: orina = bebida − sudor − aliento y heces",
  "a4":"{u} L de orina"
 },
 hi:{
   "sw.ex_normal":"यह स्कूल का एक सामान्य दिन है।","sw.ex_hot":"गरम दिन: बाहर खेलते हुए तुम्हें बहुत पसीना आता है।","sw.ex_lots":"आज तुम बहुत पानी पीते हो।","sw.ex_dialysis":"अस्पताल में एक मरीज़ के गुर्दे मुश्किल से काम करते हैं, इसलिए डायलिसिस मशीन मदद करती है।","sw.ex_nephron":"जीव विज्ञान प्रयोगशाला में तुम गुर्दे के एक फ़िल्टर का मॉडल देखते हो।","sw.day":"दिन भर में तुम {d} L (लीटर) पीते हो और {s} L पसीना बहाते हो।","sw.dayP":"दिन भर में मरीज़ {d} L (लीटर) पीता है और {s} L पसीना बहाता है।","sw.idea":"हर गुर्दे में लगभग दस लाख छोटे फ़िल्टर (<b>वृक्काणु</b>) होते हैं। ये रक्त के द्रव भाग को छानते हैं, काम की चीज़ें और ज़्यादातर पानी <b>रक्त में वापस</b> भेजते हैं, और कचरे को <b>मूत्र</b> के रूप में निकलने देते हैं।","sw.filt":"गुर्दे हर मिनट {g} mL (मिलीलीटर) छानते हैं। एक दिन में 1440 मिनट होते हैं: {g} × 1440 = {ml} mL = दिन में <b>{f} L</b> छना हुआ द्रव।","sw.short":"मूत्र के लिए बचा पानी: {d} − {s} − 0.8 (साँस, मल) सबसे कम सुरक्षित मात्रा {um} L से भी कम है। इसलिए मूत्र सिर्फ़ {u} L और गहरा पीला है: <b>लगभग {x} L और पियो</b>।","sw.urine":"मूत्र: {d} − {s} − 0.8 (साँस, मल) = <b>{u} L</b>। तो {f} − {u} = {r} L रक्त में वापस जाता है: <b>{re} %</b>!","sw.low":"सिर्फ़ {g} mL प्रति मिनट स्वस्थ 90 से 125 से बहुत कम है: गुर्दे रक्त साफ़ नहीं कर सकते। इसके लिए डॉक्टर ज़रूरी है, और डायलिसिस की ज़रूरत पड़ सकती है।","sw.end_normal":"इतना ज़्यादा छानकर लगभग सब वापस लेने से हर कचरा पकड़ में आ जाता है।","sw.end_hot":"गरम दिन में शरीर पानी बचाता है: कम और गहरा मूत्र। हल्का पीला रंग मतलब तुम काफ़ी पानी पी रहे हो।","sw.end_lots":"ज़्यादा पानी बस ज़्यादा मूत्र बनकर निकल जाता है; छानने की गति वैसी ही रहती है।","sw.end_dialysis":"डायलिसिस एक पतली परत से रक्त छानता है, आमतौर पर हफ़्ते में 3 बार। किसे इसकी ज़रूरत है, यह डॉक्टर तय करते हैं।","sw.end_nephron":"ज़्यादातर पानी पहली कुंडलित नली और लंबे लूप में वापस लिया जाता है।","sw.tryN":"करके देखो: संपुट से नीले बिंदुओं के पीछे चलो; दूसरी कुंडलित नली के बाद वे नारंगी (मूत्र) हो जाते हैं।","sw.try":"करके देखो: \"दिन में पसीना\" स्लाइडर बढ़ाओ और देखो कि बहुत ज़्यादा पानी खोने पर ऊपर का लेबल लाल हो जाता है।",
  "g1t1":"पौधे भी उत्सर्जन करते हैं, बिना वृक्क के: वे रंध्रों से ऑक्सीजन और जलवाष्प छोड़ते हैं, कुछ अपशिष्ट पुरानी पत्तियों और छाल में जमा करते हैं जो गिर जाती हैं, रेज़िन और गोंद पुराने ज़ाइलम में रखते हैं, और कुछ अपशिष्ट मिट्टी में छोड़ते हैं।",
  "p.view":"दृश्य","ex.nephron":"🔬 जीवविज्ञान प्रयोगशाला में वृक्क का मॉडल","und.view":"दृश्य: नामांकित वृक्काणु","t3.nephron":"पूछिए: आरेख पर छनित की एक बूँद को बोमन संपुट से संग्राहक नलिका तक देखिए। सबसे ज़्यादा पानी कहाँ वापस लिया जाता है, और लूप व संग्राहक नलिकाएँ मध्यांश में क्यों हैं?","dt6":"आरेख पर: रक्त अभिवाही धमनिका से केशिकागुच्छ में आता है और संकरी अपवाही धमनिका से निकलता है; छनित संपुट → समीपस्थ नलिका → हेनले लूप → दूरस्थ नलिका → संग्राहक नलिका में बहता है, और वासा रेक्टा मध्यांश में लूप के साथ चलती हैं।","c.cor":"वल्कुट","c.med":"मध्यांश","c.bc":"बोमन संपुट","c.gl":"केशिकागुच्छ","c.pct":"समीपस्थ संवलित नलिका","c.dct":"दूरस्थ संवलित नलिका","c.cd":"संग्राहक नलिका","c.vr":"वासा रेक्टा",
  "dt1":"नाइट्रोजनी अपशिष्ट: अमोनियोत्सर्जी जंतु अमोनिया निकालते हैं (अस्थिल मछलियाँ, टैडपोल — बहुत पानी चाहिए); यूरियोत्सर्जी जंतु यूरिया निकालते हैं (स्तनधारी, वयस्क मेंढक, समुद्री मछलियाँ); यूरिकोत्सर्जी जंतु यूरिक अम्ल का गाढ़ा लेप निकालते हैं (पक्षी, सरीसृप, कीट — पानी बचता है)।","dt2":"हर वृक्क में लगभग दस लाख वृक्काणु होते हैं। एक वृक्काणु: बोमन संपुट के भीतर केशिकागुच्छ (दोनों मिलकर मैलपीगी काय) → समीपस्थ संवलित नलिका → हेनले का लूप → दूरस्थ संवलित नलिका → संग्राहक वाहिनी। वल्कुट में संपुट और संवलित नलिकाएँ, मध्यांश में लूप और वाहिनियाँ होती हैं।","dt3":"समीपस्थ नलिका लगभग सारा ग्लूकोस और अमीनो अम्ल तथा 70–80% नमक और पानी वापस लेती है; हेनले लूप की अवरोही भुजा पानी बाहर जाने देती है, आरोही भुजा नमक बाहर पंप करती है; दूरस्थ नलिका Na⁺, K⁺ और H⁺ को समायोजित करती है; संग्राहक वाहिनी और पानी निकालती है। लूप और वासा रेक्टा का प्रतिधारा प्रवाह मध्यांश को खारा रखता है (लगभग 1200 मिलिऑस्मोल/L तक), जिससे मूत्र सांद्र बन सकता है।","dt4":"नियमन: रक्त अधिक सांद्र होने पर हाइपोथैलेमस पीयूष ग्रंथि से एडीएच छुड़वाता है → अधिक पानी पुनः अवशोषित। रक्तदाब कम होने पर जक्स्टा गुच्छ उपकरण रेनिन छोड़ता है → एंजियोटेंसिन II और एल्डोस्टेरोन दाब और Na⁺ का पुनः अवशोषण बढ़ाते हैं। हृदय के अलिंद खिंचने पर एट्रियल नेट्रियूरेटिक कारक निकलता है, जो वाहिकाएँ फैलाकर दाब घटाता है।","dt5":"विकार (डॉक्टर को दिखाइए): यूरेमिया (यूरिया जमा होना — रुधिर अपोहन या वृक्क प्रत्यारोपण से उपचार), वृक्क अश्मरी (ऑक्सलेट जैसे लवणों की पथरी), ग्लोमेरुलोनेफ्राइटिस (केशिकागुच्छों में सूजन)। पर्याप्त पानी पीना वृक्कों के लिए अच्छा है।","qz1":"यह जंतु नाइट्रोजनी अपशिष्ट कैसे निकालता है: {x}?","sz1":"बहुत पानी → अमोनिया; कुछ पानी की बचत → यूरिया; अधिक बचत → यूरिक अम्ल।","qz1.k0":"तालाब की रोहू मछली","qz1.a0":"अमोनियोत्सर्जी: अमोनिया","qz1.k1":"गौरैया","qz1.a1":"यूरिकोत्सर्जी: यूरिक अम्ल","qz1.k2":"मनुष्य","qz1.a2":"यूरियोत्सर्जी: यूरिया","qz1.k3":"तिलचट्टा","qz1.a3":"यूरिकोत्सर्जी: यूरिक अम्ल","qz1.k4":"वयस्क मेंढक","qz1.a4":"यूरियोत्सर्जी: यूरिया","qz1.k5":"टैडपोल","qz1.a5":"अमोनियोत्सर्जी: अमोनिया","qz2":"वृक्काणु का कौन-सा भाग {x}?","sz2":"निस्यंद के पीछे चलिए: बोमन संपुट → समीपस्थ नलिका → हेनले लूप → दूरस्थ नलिका → संग्राहक वाहिनी।","qz2.k0":"दाब से रक्त को छानता है","qz2.a0":"बोमन संपुट में केशिकागुच्छ","qz2.k1":"लगभग सारा ग्लूकोस और अमीनो अम्ल वापस लेता है","qz2.a1":"समीपस्थ संवलित नलिका","qz2.k2":"पानी बाहर जाने देता है पर नमक नहीं","qz2.a2":"हेनले लूप की अवरोही भुजा","qz2.k3":"नमक बाहर पंप करता है पर पानी नहीं जाने देता","qz2.a3":"हेनले लूप की आरोही भुजा","qz2.k4":"Na⁺, K⁺ और H⁺ का सूक्ष्म समायोजन करता है","qz2.a4":"दूरस्थ संवलित नलिका","qz2.k5":"एडीएच के प्रभाव में अतिरिक्त पानी निकालकर मूत्र सांद्र करता है","qz2.a5":"संग्राहक वाहिनी","qz3":"शरीर क्या करता है: {x}?","sz3":"संवेदक, हॉर्मोन और वृक्क पर उसका प्रभाव बताइए।","qz3.k0":"गर्मी में लंबी सैर के बाद रक्त अधिक सांद्र है","qz3.a0":"एडीएच बढ़ता है → अधिक पानी पुनः अवशोषित → थोड़ा गहरा मूत्र","qz3.k1":"रक्त बहने के बाद रक्तदाब गिरता है","qz3.a1":"रेनिन → एंजियोटेंसिन II और एल्डोस्टेरोन → दाब और Na⁺ बढ़ते हैं","qz3.k2":"रक्त का आयतन अधिक है और अलिंद खिंचे हैं","qz3.a2":"एट्रियल नेट्रियूरेटिक कारक निकलता है → वाहिकाएँ फैलती हैं, अधिक Na⁺ और पानी बाहर","qz4":"{x}: यह कौन-सी स्थिति है?","sz4":"तय कीजिए कि यह अपशिष्ट जमा होना है, पथरी है या सूजन — और इसका उपचार डॉक्टर ही करेंगे।","qz4.k0":"वृक्क काम न करने से रक्त में यूरिया जमा होता है","qz4.a0":"यूरेमिया: रुधिर अपोहन या वृक्क प्रत्यारोपण से उपचार","qz4.k1":"वृक्क के भीतर लवणों के कठोर क्रिस्टल बनते हैं","qz4.a1":"वृक्क अश्मरी (गुर्दे की पथरी)","qz4.k2":"वृक्कों के केशिकागुच्छों में सूजन","qz4.a2":"ग्लोमेरुलोनेफ्राइटिस",
  "name":"वृक्क और उत्सर्जन",
  "fsub":"मूत्र = निस्यंद − पुनरवशोषित जल; एक दिन का निस्यंद = निस्यंदन दर × 1440 मिनट",
  "idea":"हर वृक्क में लगभग दस लाख वृक्काणु (नेफ्रॉन) होते हैं। हर वृक्काणु में केशिकागुच्छ (ग्लोमेरुलस) पर रक्त छनता है; उपयोगी पदार्थ (ग्लूकोज़, लवण और अधिकतर जल) रक्त में वापस ले लिए जाते हैं, और अपशिष्ट थोड़े से मूत्र में बाहर निकलते हैं।",
  "u.mlm":"mL/मिनट","p.gfr":"निस्यंदन दर (mL/मिनट)","p.drink":"दिन में पिया पानी","p.sweat":"दिन में पसीना",
  "ex.normal":"🏫 स्कूल का सामान्य दिन","ex.hot":"☀️ गरम दिन, बहुत पसीना","ex.lots":"🥤 बहुत पानी पीना","ex.dialysis":"🏥 अपोहन (डायलिसिस) मशीन",
  "v.F":"एक दिन का निस्यंद","v.U":"एक दिन का मूत्र","v.re":"पुनरवशोषित","v.in":"अंदर गया पानी","v.out":"बाहर गया पानी (मूत्र + पसीना + साँस)","v.state":"वृक्क",
  "s.ok":"जल संतुलित","s.dry":"बहुत पानी निकल रहा है","s.low":"निस्यंदन बहुत कम",
  "c.more":"{x} L और पानी पिएँ","c.glom":"केशिकागुच्छ","c.back":"वापस रक्त में","c.loop":"हेनले का लूप","c.bladder":"मूत्र","c.re":"पुनरवशोषित: {p} %",
  "c.fil":"निस्यंद","c.in":"अंदर","c.out":"बाहर","c.urine":"मूत्र","c.sw":"पसीना","c.oth":"साँस, मल",
  "t1":"वृक्क हर मिनट {g} mL रक्त प्लाज़्मा छानते हैं: × 1440 मिनट = हर दिन {F} L निस्यंद।",
  "t2":"पिया {d} L − पसीना {s} L − 0.8 L (साँस, मल) → {u} L मूत्र। यानी निस्यंद का {re} % वापस रक्त में जाता है।",
  "t2.dry":"पिया {d} L पर पसीने में {s} L निकल गया: वृक्क लगभग सब कुछ वापस ले लेते हैं और मूत्र गहरा पीला हो जाता है। लगभग {x} L और पानी पिएँ।",
  "t3.normal":"पूछिए: लगभग 180 L रोज़ छानकर 99 % वापस क्यों लेना? (ताकि हर अपशिष्ट पकड़ा जाए और उपयोगी पदार्थ बचे रहें।)",
  "t3.hot":"गरम दिन में शरीर पानी बचाता है: मूत्र कम और गहरा होता है। हल्का पीला मूत्र बताता है कि आप पर्याप्त पानी पी रहे हैं।",
  "t3.lots":"अतिरिक्त पानी अधिक मूत्र बनकर निकल जाता है: वृक्क थोड़ा कम वापस लेते हैं। निस्यंदन दर वही रहती है।",
  "t3.dialysis":"वृक्क काम करना बंद कर दें तो अपोहन (डायलिसिस) मशीन एक पतली झिल्ली से रक्त छानती है, आमतौर पर अस्पताल में हफ़्ते में 3 बार। किसे इसकी ज़रूरत है, यह डॉक्टर तय करते हैं।",
  "t4":"स्वस्थ वृक्क हर मिनट लगभग 90–125 mL छानते हैं; अभी {g} mL प्रति मिनट। इन्हें स्वस्थ रखें: पानी पिएँ और नमक कम खाएँ।",
  "t4.low":"केवल {g} mL प्रति मिनट: वृक्क रक्त को ठीक से साफ़ नहीं कर पाते। इसके लिए डॉक्टर की देखभाल चाहिए, और अपोहन की ज़रूरत पड़ सकती है।",
  "und.F":"हर दिन {F} L निस्यंद",
  "q1":"बोर्ड पर: निस्यंदन दर {g} mL प्रति मिनट, मूत्र हर दिन {u} L। एक दिन का निस्यंद और उसका पुनरवशोषित भाग ज्ञात कीजिए।",
  "s1a":"निस्यंद = {g} mL × 1440 = हर दिन {F} L",
  "s1b":"पुनरवशोषित = {F} − {u} = {R} L, यानी {R} ÷ {F} = {re} %",
  "a1":"हर दिन {F} L; {re} % पुनरवशोषित",
  "q2":"वृक्क हर मिनट {g} mL प्लाज़्मा छानते हैं। एक दिन में कितने लीटर निस्यंद बनता है?",
  "s2a":"एक दिन में 24 × 60 = 1440 मिनट होते हैं",
  "a2":"हर दिन {F} L",
  "q3":"वृक्क हर दिन {F} L निस्यंद बनाते हैं और उसका {re} % वापस ले लेते हैं। कितना मूत्र बनता है?",
  "s3a":"मूत्र वह भाग है जो वापस नहीं लिया गया: 100 − {re} = {k} %",
  "a3":"हर दिन {u} L",
  "q4":"एक विद्यार्थी दिन में {d} L पानी पीता है, पसीने में {s} L और साँस व मल में 0.8 L खोता है। वृक्क कितना मूत्र बनाते हैं?",
  "s4a":"बाहर गया पानी = अंदर गया पानी: मूत्र = पिया − पसीना − साँस और मल",
  "a4":"{u} L मूत्र"
 },
 te:{
   "sw.ex_normal":"ఇది మామూలు బడి రోజు.","sw.ex_hot":"ఎండ రోజు: బయట ఆడుతూ నీకు బాగా చెమట పడుతుంది.","sw.ex_lots":"ఈరోజు నువ్వు చాలా నీళ్లు తాగుతావు.","sw.ex_dialysis":"ఆసుపత్రిలో ఒక రోగి మూత్రపిండాలు దాదాపు పనిచేయవు, అందుకే డయాలసిస్ యంత్రం సహాయపడుతుంది.","sw.ex_nephron":"జీవశాస్త్ర ప్రయోగశాలలో నువ్వు మూత్రపిండపు ఒక వడపోత నమూనాను చూస్తావు.","sw.day":"రోజంతా నువ్వు {d} L (లీటర్లు) తాగుతావు, {s} L చెమట పోతుంది.","sw.dayP":"రోజంతా రోగి {d} L (లీటర్లు) తాగుతాడు, {s} L చెమట పోతుంది.","sw.idea":"ప్రతి మూత్రపిండంలో సుమారు పది లక్షల చిన్న వడపోతలు (<b>వృక్క నాళికలు</b>) ఉంటాయి. అవి రక్తంలోని ద్రవ భాగాన్ని వడపోసి, ఉపయోగపడే పదార్థాలను, ఎక్కువ నీటిని <b>తిరిగి రక్తంలోకి</b> పంపి, వ్యర్థాలను <b>మూత్రం</b>గా బయటకు పంపుతాయి.","sw.filt":"మూత్రపిండాలు నిమిషానికి {g} mL (మిల్లీలీటర్లు) వడపోస్తాయి. రోజుకు 1440 నిమిషాలు: {g} × 1440 = {ml} mL = రోజుకు <b>{f} L</b> వడపోసిన ద్రవం.","sw.short":"మూత్రానికి మిగిలిన నీరు: {d} − {s} − 0.8 (శ్వాస, మలం) కనీస సురక్షిత పరిమాణం {um} L కంటే తక్కువ. కాబట్టి మూత్రం కేవలం {u} L, ముదురు పసుపు రంగు: <b>సుమారు {x} L ఎక్కువ తాగు</b>.","sw.urine":"మూత్రం: {d} − {s} − 0.8 (శ్వాస, మలం) = <b>{u} L</b>. కాబట్టి {f} − {u} = {r} L తిరిగి రక్తంలోకి వెళ్తుంది: <b>{re} %</b>!","sw.low":"నిమిషానికి కేవలం {g} mL అనేది ఆరోగ్యకరమైన 90 నుంచి 125 కంటే చాలా తక్కువ: మూత్రపిండాలు రక్తాన్ని శుభ్రం చేయలేవు. దీనికి డాక్టర్ కావాలి, డయాలసిస్ అవసరం కావచ్చు.","sw.end_normal":"ఇంత ఎక్కువ వడపోసి దాదాపు అంతా తిరిగి తీసుకోవడం వల్ల ప్రతి వ్యర్థమూ పట్టుబడుతుంది.","sw.end_hot":"ఎండ రోజున శరీరం నీటిని ఆదా చేస్తుంది: తక్కువ, ముదురు మూత్రం. లేత పసుపు అంటే నువ్వు సరిపడా తాగుతున్నావు.","sw.end_lots":"అదనపు నీరు ఎక్కువ మూత్రంగా బయటకు వెళ్తుంది; వడపోత వేగం అలాగే ఉంటుంది.","sw.end_dialysis":"డయాలసిస్ ఒక పలుచని పొర గుండా రక్తాన్ని వడపోస్తుంది, సాధారణంగా వారానికి 3 సార్లు. ఎవరికి అవసరమో డాక్టర్లు నిర్ణయిస్తారు.","sw.end_nephron":"ఎక్కువ నీటిని మొదటి మెలికల నాళం, పొడవైన ఉచ్చులో తిరిగి తీసుకుంటారు.","sw.tryN":"ప్రయత్నించు: గుళిక నుంచి నీలి చుక్కలను అనుసరించు; రెండో మెలికల నాళం తర్వాత అవి నారింజ (మూత్రం) రంగుకు మారుతాయి.","sw.try":"ప్రయత్నించు: \"రోజులో చెమట\" స్లైడర్‌ను పెంచి, మరీ ఎక్కువ నీరు పోయినప్పుడు పైన ఉన్న గుర్తు ఎర్రగా మారడం చూడు.",
  "g1t1":"మొక్కలూ విసర్జిస్తాయి, మూత్రపిండాలు లేకుండానే: పత్రరంధ్రాల ద్వారా ఆక్సిజన్, నీటి ఆవిరి విడుస్తాయి, కొన్ని వ్యర్థాలను రాలిపోయే పాత ఆకులు, బెరడులో నిల్వ చేస్తాయి, రెసిన్లు, జిగుర్లను పాత దారువులో ఉంచుతాయి, కొన్ని వ్యర్థాలను నేలలోకి విడుస్తాయి.",
  "p.view":"దృశ్యం","ex.nephron":"🔬 జీవశాస్త్ర ప్రయోగశాలలో మూత్రపిండ నమూనా","und.view":"దృశ్యం: భాగాలు గుర్తించిన వృక్క నాళిక","t3.nephron":"అడగండి: చిత్రంలో వడపోత ద్రవపు ఒక బిందువును బౌమన్ గుళిక నుండి సంగ్రహణ నాళం వరకు అనుసరించండి. ఎక్కువ నీరు ఎక్కడ తిరిగి గ్రహించబడుతుంది, హెన్లీ శిక్యాలు, సంగ్రహణ నాళాలు దవ్వలో ఎందుకు ఉంటాయి?","dt6":"చిత్రంలో: రక్తం అభివాహి ధమనిక ద్వారా రక్తకేశనాళికాగుచ్ఛంలోకి వచ్చి, సన్నని అపవాహి ధమనిక ద్వారా బయటకు వెళ్తుంది; వడపోత ద్రవం గుళిక → సమీప నాళిక → హెన్లీ శిక్యం → దూర నాళిక → సంగ్రహణ నాళం గుండా ప్రవహిస్తుంది, వాసా రెక్టా దవ్వలో శిక్యం పక్కనే ఉంటుంది.","c.cor":"వల్కలం","c.med":"దవ్వ","c.bc":"బౌమన్ గుళిక","c.gl":"రక్తకేశనాళికాగుచ్ఛం","c.pct":"సమీప సంవళిత నాళిక","c.dct":"దూర సంవళిత నాళిక","c.cd":"సంగ్రహణ నాళం","c.vr":"వాసా రెక్టా",
  "dt1":"నత్రజని వ్యర్థాలు: అమ్మోనోటెలిక్ జంతువులు అమ్మోనియాను విసర్జిస్తాయి (అస్థి చేపలు, టాడ్‌పోల్‌లు — చాలా నీరు కావాలి); యూరియోటెలిక్ జంతువులు యూరియాను (క్షీరదాలు, ప్రౌఢ కప్పలు, సముద్ర చేపలు); యూరికోటెలిక్ జంతువులు యూరిక్ ఆమ్లాన్ని ముద్దగా (పక్షులు, సరీసృపాలు, కీటకాలు — నీరు ఆదా).","dt2":"ప్రతి మూత్రపిండంలో సుమారు పది లక్షల వృక్కనాళికలు (నెఫ్రాన్లు). ఒక నెఫ్రాన్: బౌమన్ గుళిక లోపల రక్తకేశనాళికా గుచ్ఛం (రెండూ కలిసి మాల్ఫీజియన్ దేహం) → సమీప మెలికల నాళిక → హెన్లీ శిక్యం → దూర మెలికల నాళిక → సంగ్రహణ నాళం. వల్కలంలో గుళికలు, మెలికల నాళికలు; దవ్వలో శిక్యాలు, నాళాలు ఉంటాయి.","dt3":"సమీప నాళిక దాదాపు అన్ని గ్లూకోజ్, అమైనో ఆమ్లాలను, 70–80% ఉప్పు, నీటిని తిరిగి తీసుకుంటుంది; హెన్లీ శిక్యం అవరోహణ భుజం నీటిని బయటికి పంపుతుంది, ఆరోహణ భుజం ఉప్పును బయటికి పంపుతుంది; దూర నాళిక Na⁺, K⁺, H⁺ ను సర్దుబాటు చేస్తుంది; సంగ్రహణ నాళం మరింత నీరు తీసుకుంటుంది. శిక్యం, వాసా రెక్టాలో ప్రతిప్రవాహం దవ్వను ఉప్పగా (సుమారు 1200 మిల్లీఆస్మోల్/L వరకు) ఉంచుతుంది, అందుకే మూత్రం గాఢంగా మారగలదు.","dt4":"నియంత్రణ: రక్తం ఎక్కువ గాఢమైనప్పుడు హైపోథలామస్ పీయూష గ్రంథి నుండి ఏడీహెచ్ విడుదల చేయిస్తుంది → ఎక్కువ నీరు తిరిగి శోషణ. రక్తపోటు తగ్గితే జక్స్టా గ్లోమెరులార్ ఉపకరణం రెనిన్ విడుదల చేస్తుంది → ఆంజియోటెన్సిన్ II, ఆల్డోస్టిరాన్ పీడనాన్ని, Na⁺ పునఃశోషణను పెంచుతాయి. గుండె కర్ణికలు సాగితే ఏట్రియల్ నాట్రియూరెటిక్ కారకం విడుదలై నాళాలను వెడల్పు చేసి పీడనం తగ్గిస్తుంది.","dt5":"రుగ్మతలు (వైద్యుడిని కలవండి): యురేమియా (యూరియా పేరుకోవడం — హీమోడయాలసిస్ లేదా మూత్రపిండ మార్పిడితో చికిత్స), మూత్రపిండ రాళ్లు (ఆక్సలేట్ల వంటి లవణాల రాళ్లు), గ్లోమెరులోనెఫ్రైటిస్ (గుచ్ఛాల వాపు). తగినంత నీరు తాగడం మూత్రపిండాలకు మంచిది.","qz1":"ఈ జంతువు నత్రజని వ్యర్థాన్ని ఎలా తొలగిస్తుంది: {x}?","sz1":"నీరు ఎక్కువ → అమ్మోనియా; కొంత నీటి ఆదా → యూరియా; ఎక్కువ ఆదా → యూరిక్ ఆమ్లం.","qz1.k0":"చెరువులోని రోహు చేప","qz1.a0":"అమ్మోనోటెలిక్: అమ్మోనియా","qz1.k1":"పిచ్చుక","qz1.a1":"యూరికోటెలిక్: యూరిక్ ఆమ్లం","qz1.k2":"మనిషి","qz1.a2":"యూరియోటెలిక్: యూరియా","qz1.k3":"బొద్దింక","qz1.a3":"యూరికోటెలిక్: యూరిక్ ఆమ్లం","qz1.k4":"ప్రౌఢ కప్ప","qz1.a4":"యూరియోటెలిక్: యూరియా","qz1.k5":"టాడ్‌పోల్","qz1.a5":"అమ్మోనోటెలిక్: అమ్మోనియా","qz2":"నెఫ్రాన్‌లోని ఏ భాగం {x}?","sz2":"వడపోత ద్రవాన్ని అనుసరించండి: బౌమన్ గుళిక → సమీప నాళిక → హెన్లీ శిక్యం → దూర నాళిక → సంగ్రహణ నాళం.","qz2.k0":"పీడనంతో రక్తాన్ని వడపోస్తుంది","qz2.a0":"బౌమన్ గుళికలోని రక్తకేశనాళికా గుచ్ఛం","qz2.k1":"దాదాపు అన్ని గ్లూకోజ్, అమైనో ఆమ్లాలను తిరిగి తీసుకుంటుంది","qz2.a1":"సమీప మెలికల నాళిక","qz2.k2":"నీటిని బయటికి పంపుతుంది కానీ ఉప్పును కాదు","qz2.a2":"హెన్లీ శిక్యం అవరోహణ భుజం","qz2.k3":"ఉప్పును బయటికి పంపుతుంది కానీ నీటిని పోనివ్వదు","qz2.a3":"హెన్లీ శిక్యం ఆరోహణ భుజం","qz2.k4":"Na⁺, K⁺, H⁺ ను సూక్ష్మంగా సర్దుబాటు చేస్తుంది","qz2.a4":"దూర మెలికల నాళిక","qz2.k5":"ఏడీహెచ్ ప్రభావంతో అదనపు నీటిని తీసి మూత్రాన్ని గాఢం చేస్తుంది","qz2.a5":"సంగ్రహణ నాళం","qz3":"శరీరం ఏం చేస్తుంది: {x}?","sz3":"గ్రాహకం, హార్మోన్, మూత్రపిండంపై దాని ప్రభావం చెప్పండి.","qz3.k0":"ఎండలో చాలాసేపు నడిచాక రక్తం ఎక్కువ గాఢమైంది","qz3.a0":"ఏడీహెచ్ పెరుగుతుంది → ఎక్కువ నీరు పునఃశోషణ → కొద్దిగా ముదురు మూత్రం","qz3.k1":"రక్తం కోల్పోయాక రక్తపోటు పడిపోయింది","qz3.a1":"రెనిన్ → ఆంజియోటెన్సిన్ II, ఆల్డోస్టిరాన్ → పీడనం, Na⁺ పెరుగుతాయి","qz3.k2":"రక్త పరిమాణం ఎక్కువై కర్ణికలు సాగాయి","qz3.a2":"ఏట్రియల్ నాట్రియూరెటిక్ కారకం విడుదల → నాళాలు వెడల్పు, ఎక్కువ Na⁺, నీరు బయటికి","qz4":"{x}: ఇది ఏ స్థితి?","sz4":"ఇది వ్యర్థాలు పేరుకోవడమా, రాయా, వాపా నిర్ణయించండి — చికిత్స వైద్యుడే చేయాలి.","qz4.k0":"మూత్రపిండాలు విఫలమై రక్తంలో యూరియా పేరుకుంటుంది","qz4.a0":"యురేమియా: హీమోడయాలసిస్ లేదా మూత్రపిండ మార్పిడితో చికిత్స","qz4.k1":"మూత్రపిండం లోపల లవణాల గట్టి స్ఫటికాలు ఏర్పడతాయి","qz4.a1":"మూత్రపిండ రాళ్లు","qz4.k2":"మూత్రపిండాల గుచ్ఛాల్లో వాపు","qz4.a2":"గ్లోమెరులోనెఫ్రైటిస్",
  "name":"మూత్రపిండాలు, విసర్జన",
  "fsub":"మూత్రం = వడపోసిన ద్రవం − తిరిగి పీల్చుకున్న నీరు; ఒక రోజు వడపోసిన ద్రవం = వడపోత రేటు × 1440 నిమిషాలు",
  "idea":"ప్రతి మూత్రపిండంలో సుమారు పది లక్షల నెఫ్రాన్‌లు ఉంటాయి. ప్రతి నెఫ్రాన్‌లో రక్తకేశనాళికాగుచ్ఛం (గ్లోమరులస్) వద్ద రక్తం వడపోయబడుతుంది; ఉపయోగపడే పదార్థాలు (గ్లూకోజ్, లవణాలు, ఎక్కువ భాగం నీరు) తిరిగి రక్తంలోకి పీల్చుకోబడతాయి, వ్యర్థాలు కొద్దిపాటి మూత్రంలో బయటకు వెళ్తాయి.",
  "u.mlm":"mL/నిమి","p.gfr":"వడపోత రేటు (mL/నిమి)","p.drink":"రోజులో తాగిన నీరు","p.sweat":"రోజులో చెమట",
  "ex.normal":"🏫 సాధారణ బడి రోజు","ex.hot":"☀️ ఎండ రోజు, ఎక్కువ చెమట","ex.lots":"🥤 ఎక్కువ నీరు తాగడం","ex.dialysis":"🏥 డయాలసిస్ యంత్రం",
  "v.F":"రోజులో వడపోసిన ద్రవం","v.U":"రోజులో మూత్రం","v.re":"తిరిగి పీల్చుకున్నది","v.in":"లోపలికి నీరు","v.out":"బయటకు నీరు (మూత్రం + చెమట + శ్వాస)","v.state":"మూత్రపిండాలు",
  "s.ok":"నీరు సమతుల్యంగా ఉంది","s.dry":"నీరు ఎక్కువగా పోతోంది","s.low":"వడపోత చాలా తక్కువ",
  "c.more":"ఇంకా {x} L నీరు తాగండి","c.glom":"గ్లోమరులస్","c.back":"తిరిగి రక్తంలోకి","c.loop":"హెన్లీ శిక్యం","c.bladder":"మూత్రం","c.re":"తిరిగి పీల్చుకున్నది: {p} %",
  "c.fil":"వడపోసిన ద్రవం","c.in":"లోపలికి","c.out":"బయటకు","c.urine":"మూత్రం","c.sw":"చెమట","c.oth":"శ్వాస, మలం",
  "t1":"మూత్రపిండాలు నిమిషానికి {g} mL రక్త ప్లాస్మాను వడపోస్తాయి: × 1440 నిమిషాలు = రోజుకు {F} L వడపోసిన ద్రవం.",
  "t2":"తాగింది {d} L − చెమట {s} L − 0.8 L (శ్వాస, మలం) → {u} L మూత్రం. అంటే వడపోసిన ద్రవంలో {re} % తిరిగి రక్తంలోకి వెళ్తుంది.",
  "t2.dry":"{d} L తాగినా చెమటలో {s} L పోయింది: మూత్రపిండాలు దాదాపు అంతా తిరిగి పీల్చుకుంటాయి, మూత్రం ముదురు పసుపు అవుతుంది. ఇంకా సుమారు {x} L నీరు తాగండి.",
  "t3.normal":"అడగండి: రోజుకు సుమారు 180 L వడపోసి 99 % తిరిగి ఎందుకు తీసుకోవాలి? (ప్రతి వ్యర్థాన్నీ పట్టుకుని, ఉపయోగపడేవి ఉంచుకోవడానికి.)",
  "t3.hot":"ఎండ రోజున శరీరం నీటిని దాచుకుంటుంది: తక్కువ, ముదురు మూత్రం. లేత పసుపు మూత్రం అంటే మీరు తగినంత నీరు తాగుతున్నారు.",
  "t3.lots":"అదనపు నీరు ఎక్కువ మూత్రంగా బయటకు వెళ్తుంది: మూత్రపిండాలు కొంచెం తక్కువ తిరిగి పీల్చుకుంటాయి. వడపోత రేటు మారదు.",
  "t3.dialysis":"మూత్రపిండాలు పనిచేయకపోతే, డయాలసిస్ యంత్రం పలుచని పొర ద్వారా రక్తాన్ని వడపోస్తుంది, సాధారణంగా ఆసుపత్రిలో వారానికి 3 సార్లు. ఎవరికి అవసరమో వైద్యులు నిర్ణయిస్తారు.",
  "t4":"ఆరోగ్యకరమైన మూత్రపిండాలు నిమిషానికి సుమారు 90–125 mL వడపోస్తాయి; ఇప్పుడు నిమిషానికి {g} mL. వాటిని కాపాడుకోండి: నీరు తాగండి, ఉప్పు తక్కువ తినండి.",
  "t4.low":"నిమిషానికి {g} mL మాత్రమే: మూత్రపిండాలు రక్తాన్ని సరిగా శుభ్రం చేయలేవు. దీనికి వైద్యుని పర్యవేక్షణ కావాలి, డయాలసిస్ అవసరం కావచ్చు.",
  "und.F":"రోజుకు {F} L వడపోసిన ద్రవం",
  "q1":"బోర్డుపై: వడపోత రేటు నిమిషానికి {g} mL, మూత్రం రోజుకు {u} L. రోజులో వడపోసిన ద్రవం, అందులో తిరిగి పీల్చుకున్న భాగం కనుగొనండి.",
  "s1a":"వడపోసిన ద్రవం = {g} mL × 1440 = రోజుకు {F} L",
  "s1b":"తిరిగి పీల్చుకున్నది = {F} − {u} = {R} L, అంటే {R} ÷ {F} = {re} %",
  "a1":"రోజుకు {F} L; {re} % తిరిగి పీల్చుకోబడింది",
  "q2":"మూత్రపిండాలు ప్రతి నిమిషం {g} mL ప్లాస్మాను వడపోస్తాయి. ఒక రోజులో ఎన్ని లీటర్ల వడపోసిన ద్రవం తయారవుతుంది?",
  "s2a":"ఒక రోజులో 24 × 60 = 1440 నిమిషాలు",
  "a2":"రోజుకు {F} L",
  "q3":"మూత్రపిండాలు రోజుకు {F} L వడపోసిన ద్రవం తయారుచేసి అందులో {re} % తిరిగి పీల్చుకుంటాయి. ఎంత మూత్రం తయారవుతుంది?",
  "s3a":"తిరిగి పీల్చుకోని భాగమే మూత్రం: 100 − {re} = {k} %",
  "a3":"రోజుకు {u} L",
  "q4":"ఒక విద్యార్థి రోజులో {d} L నీరు తాగుతాడు, చెమటలో {s} L, శ్వాస, మలంలో 0.8 L కోల్పోతాడు. మూత్రపిండాలు ఎంత మూత్రం తయారుచేస్తాయి?",
  "s4a":"బయటకు నీరు = లోపలికి నీరు: మూత్రం = తాగింది − చెమట − శ్వాస, మలం",
  "a4":"{u} L మూత్రం"
 },
 ta:{
   "sw.ex_normal":"இது ஒரு சாதாரணப் பள்ளி நாள்.","sw.ex_hot":"வெயில் நாள்: வெளியே விளையாடும்போது நீ நிறைய வியர்க்கிறாய்.","sw.ex_lots":"இன்று நீ நிறையத் தண்ணீர் குடிக்கிறாய்.","sw.ex_dialysis":"மருத்துவமனையில் ஒரு நோயாளியின் சிறுநீரகங்கள் அரிதாகவே வேலை செய்கின்றன, எனவே டயாலிசிஸ் இயந்திரம் உதவுகிறது.","sw.ex_nephron":"உயிரியல் ஆய்வகத்தில் நீ சிறுநீரகத்தின் ஒரு வடிகட்டியின் மாதிரியைப் பார்க்கிறாய்.","sw.day":"நாள் முழுவதும் நீ {d} L (லிட்டர்) குடிக்கிறாய், {s} L வியர்வை வெளியேறுகிறது.","sw.dayP":"நாள் முழுவதும் நோயாளி {d} L (லிட்டர்) குடிக்கிறார், {s} L வியர்வை வெளியேறுகிறது.","sw.idea":"ஒவ்வொரு சிறுநீரகத்திலும் சுமார் பத்து லட்சம் சிறு வடிகட்டிகள் (<b>நெஃப்ரான்கள்</b>) உள்ளன. அவை இரத்தத்தின் திரவப் பகுதியை வடிகட்டி, பயனுள்ளவற்றையும் பெரும்பாலான நீரையும் <b>மீண்டும் இரத்தத்துக்கு</b> அனுப்பி, கழிவுகளைச் <b>சிறுநீராக</b> வெளியேற்றுகின்றன.","sw.filt":"சிறுநீரகங்கள் நிமிடத்துக்கு {g} mL (மில்லிலிட்டர்) வடிகட்டுகின்றன. ஒரு நாளில் 1440 நிமிடங்கள்: {g} × 1440 = {ml} mL = நாளுக்கு <b>{f} L</b> வடிகட்டிய திரவம்.","sw.short":"சிறுநீருக்கு மீதமுள்ள நீர்: {d} − {s} − 0.8 (மூச்சு, மலம்) என்பது குறைந்தபட்சப் பாதுகாப்பான அளவான {um} L அளவை விடக் குறைவு. எனவே சிறுநீர் வெறும் {u} L, அடர் மஞ்சள் நிறம்: <b>சுமார் {x} L கூடுதலாகக் குடி</b>.","sw.urine":"சிறுநீர்: {d} − {s} − 0.8 (மூச்சு, மலம்) = <b>{u} L</b>. எனவே {f} − {u} = {r} L மீண்டும் இரத்தத்துக்குச் செல்கிறது: <b>{re} %</b>!","sw.low":"நிமிடத்துக்கு வெறும் {g} mL என்பது ஆரோக்கியமான 90 முதல் 125 வரையிலான அளவை விட மிகக் குறைவு: சிறுநீரகங்களால் இரத்தத்தைச் சுத்தம் செய்ய முடியாது. இதற்கு மருத்துவர் தேவை, டயாலிசிஸும் தேவைப்படலாம்.","sw.end_normal":"இவ்வளவு அதிகம் வடிகட்டி கிட்டத்தட்ட எல்லாவற்றையும் திரும்பப் பெறுவதால் ஒவ்வொரு கழிவும் பிடிபடுகிறது.","sw.end_hot":"வெயில் நாளில் உடல் நீரைச் சேமிக்கிறது: குறைவான, அடர்ந்த சிறுநீர். வெளிர் மஞ்சள் என்றால் நீ போதுமான அளவு குடிக்கிறாய்.","sw.end_lots":"கூடுதல் நீர் அதிகச் சிறுநீராக வெளியேறுகிறது; வடிகட்டும் வேகம் அப்படியே இருக்கிறது.","sw.end_dialysis":"டயாலிசிஸ் ஒரு மெல்லிய படலம் வழியே இரத்தத்தை வடிகட்டுகிறது, வழக்கமாக வாரத்துக்கு 3 முறை. யாருக்குத் தேவை என்பதை மருத்துவர்கள் தீர்மானிக்கிறார்கள்.","sw.end_nephron":"பெரும்பாலான நீர் முதல் சுருண்ட குழாயிலும் நீண்ட வளைவிலும் திரும்ப உறிஞ்சப்படுகிறது.","sw.tryN":"செய்து பார்: கிண்ணத்திலிருந்து நீலப் புள்ளிகளைப் பின்தொடர்; இரண்டாவது சுருண்ட குழாய்க்குப் பிறகு அவை ஆரஞ்சு (சிறுநீர்) ஆகின்றன.","sw.try":"செய்து பார்: \"ஒரு நாளில் வியர்வை\" நழுவியை உயர்த்தி, அதிக நீர் இழக்கும்போது மேலே உள்ள குறி சிவப்பாவதைப் பார்.",
  "g1t1":"தாவரங்களும் கழிவு நீக்குகின்றன, சிறுநீரகம் இல்லாமலே: இலைத்துளைகள் வழியாக ஆக்சிஜனையும் நீராவியையும் வெளியேற்றுகின்றன, சில கழிவுகளை உதிரும் பழைய இலைகளிலும் பட்டையிலும் சேமிக்கின்றன, பிசின்களையும் கோந்தையும் பழைய சைலத்தில் வைக்கின்றன, சில கழிவுகளை மண்ணில் விடுகின்றன.",
  "p.view":"காட்சி","ex.nephron":"🔬 உயிரியல் ஆய்வகத்தில் சிறுநீரக மாதிரி","und.view":"காட்சி: பாகங்கள் குறித்த நெஃப்ரான்","t3.nephron":"கேளுங்கள்: படத்தில் வடிநீரின் ஒரு துளியைப் பௌமானின் கிண்ணத்திலிருந்து சேகரிப்பு நாளம் வரை பின்தொடருங்கள். அதிக நீர் எங்கே மீண்டும் உறிஞ்சப்படுகிறது, ஹென்லே வளைவுகளும் சேகரிப்பு நாளங்களும் ஏன் அகணியில் உள்ளன?","dt6":"படத்தில்: இரத்தம் உட்செல் தமனிகை வழியாகக் கிளாமருலஸுக்குள் வந்து குறுகிய வெளிச்செல் தமனிகை வழியாக வெளியேறுகிறது; வடிநீர் கிண்ணம் → அண்மைச் சுருள் குழல் → ஹென்லே வளைவு → சேய்மைச் சுருள் குழல் → சேகரிப்பு நாளம் வழியாகச் செல்கிறது; வாசா ரெக்டா அகணியில் வளைவின் அருகே செல்கிறது.","c.cor":"புறணி","c.med":"அகணி","c.bc":"பௌமானின் கிண்ணம்","c.gl":"கிளாமருலஸ்","c.pct":"அண்மைச் சுருள் குழல்","c.dct":"சேய்மைச் சுருள் குழல்","c.cd":"சேகரிப்பு நாளம்","c.vr":"வாசா ரெக்டா",
  "dt1":"நைட்ரஜன் கழிவு: அம்மோனியா நீக்கிகள் அம்மோனியாவை வெளியேற்றுகின்றன (எலும்பு மீன்கள், தலைப்பிரட்டைகள் — நிறைய நீர் தேவை); யூரியா நீக்கிகள் யூரியாவை (பாலூட்டிகள், முதிர்ந்த தவளைகள், கடல் மீன்கள்); யூரிக் அமில நீக்கிகள் யூரிக் அமிலத்தைப் பசையாக (பறவைகள், ஊர்வன, பூச்சிகள் — நீர் சேமிப்பு).","dt2":"ஒவ்வொரு சிறுநீரகத்திலும் சுமார் பத்து லட்சம் நெஃப்ரான்கள். ஒரு நெஃப்ரான்: பௌமன் கிண்ணத்துக்குள் கிளாமருலஸ் (இரண்டும் சேர்ந்து மால்பீஜியன் உறுப்பு) → அண்மை சுருள் குழல் → ஹென்லே வளைவு → சேய்மை சுருள் குழல் → சேகரிப்பு நாளம். புறணியில் கிண்ணங்களும் சுருள் குழல்களும், அகணியில் வளைவுகளும் நாளங்களும் உள்ளன.","dt3":"அண்மைக் குழல் ஏறக்குறைய எல்லா குளுக்கோஸ், அமினோ அமிலங்களையும், 70–80% உப்பு, நீரையும் மீண்டும் எடுக்கிறது; ஹென்லே வளைவின் இறங்கு புயம் நீரை வெளியே விடுகிறது, ஏறு புயம் உப்பை வெளியே தள்ளுகிறது; சேய்மைக் குழல் Na⁺, K⁺, H⁺ ஐச் சீர்செய்கிறது; சேகரிப்பு நாளம் மேலும் நீரை எடுக்கிறது. வளைவிலும் வாசா ரெக்டாவிலும் எதிர்மின்னோட்டம் அகணியை உப்பாக (சுமார் 1200 மில்லிஆஸ்மோல்/L வரை) வைக்கிறது; எனவே சிறுநீர் செறிவாக முடியும்.","dt4":"கட்டுப்பாடு: இரத்தம் அதிகச் செறிவானால் ஹைப்போதலாமஸ் பிட்யூட்டரியிலிருந்து ஏடிஎச் சுரக்கச் செய்கிறது → அதிக நீர் மீள் உறிஞ்சல். இரத்த அழுத்தம் குறைந்தால் ஜக்ஸ்டா கிளாமருலார் அமைப்பு ரெனினைச் சுரக்கிறது → ஆஞ்சியோடென்சின் II, ஆல்டோஸ்டீரோன் அழுத்தத்தையும் Na⁺ மீள் உறிஞ்சலையும் உயர்த்துகின்றன. இதய ஆரிக்கிள்கள் விரியும்போது ஏட்ரியல் நேட்ரியூரெடிக் காரணி வெளியாகி குழாய்களை விரித்து அழுத்தத்தைக் குறைக்கிறது.","dt5":"கோளாறுகள் (மருத்துவரை அணுகவும்): யூரிமியா (யூரியா சேர்தல் — ஹீமோடயாலிசிஸ் அல்லது சிறுநீரக மாற்று சிகிச்சை), சிறுநீரகக் கற்கள் (ஆக்சலேட் போன்ற உப்புகளின் கற்கள்), கிளாமருலோநெஃப்ரைட்டிஸ் (கிளாமருலஸ் வீக்கம்). போதுமான நீர் குடிப்பது சிறுநீரகங்களுக்கு நல்லது.","qz1":"இந்த விலங்கு நைட்ரஜன் கழிவை எப்படி நீக்குகிறது: {x}?","sz1":"நீர் அதிகம் → அம்மோனியா; சிறிது நீர் சேமிப்பு → யூரியா; அதிக சேமிப்பு → யூரிக் அமிலம்.","qz1.k0":"குளத்திலுள்ள ரோகு மீன்","qz1.a0":"அம்மோனியா நீக்கி: அம்மோனியா","qz1.k1":"சிட்டுக்குருவி","qz1.a1":"யூரிக் அமில நீக்கி: யூரிக் அமிலம்","qz1.k2":"மனிதன்","qz1.a2":"யூரியா நீக்கி: யூரியா","qz1.k3":"கரப்பான்","qz1.a3":"யூரிக் அமில நீக்கி: யூரிக் அமிலம்","qz1.k4":"முதிர்ந்த தவளை","qz1.a4":"யூரியா நீக்கி: யூரியா","qz1.k5":"தலைப்பிரட்டை","qz1.a5":"அம்மோனியா நீக்கி: அம்மோனியா","qz2":"நெஃப்ரானின் எந்தப் பகுதி {x}?","sz2":"வடிநீரைப் பின்தொடருங்கள்: பௌமன் கிண்ணம் → அண்மைக் குழல் → ஹென்லே வளைவு → சேய்மைக் குழல் → சேகரிப்பு நாளம்.","qz2.k0":"அழுத்தத்தில் இரத்தத்தை வடிகட்டுகிறது","qz2.a0":"பௌமன் கிண்ணத்திலுள்ள கிளாமருலஸ்","qz2.k1":"ஏறக்குறைய எல்லா குளுக்கோஸ், அமினோ அமிலங்களையும் மீண்டும் எடுக்கிறது","qz2.a1":"அண்மை சுருள் குழல்","qz2.k2":"நீரை வெளியே விடுகிறது, உப்பை அல்ல","qz2.a2":"ஹென்லே வளைவின் இறங்கு புயம்","qz2.k3":"உப்பை வெளியே தள்ளுகிறது, நீரை விடுவதில்லை","qz2.a3":"ஹென்லே வளைவின் ஏறு புயம்","qz2.k4":"Na⁺, K⁺, H⁺ ஐ நுட்பமாகச் சீர்செய்கிறது","qz2.a4":"சேய்மை சுருள் குழல்","qz2.k5":"ஏடிஎச் கீழ் கூடுதல் நீரை எடுத்துச் சிறுநீரைச் செறிவாக்குகிறது","qz2.a5":"சேகரிப்பு நாளம்","qz3":"உடல் என்ன செய்கிறது: {x}?","sz3":"உணர்வி, ஹார்மோன், சிறுநீரகத்தில் அதன் விளைவைக் கூறுங்கள்.","qz3.k0":"வெயிலில் நீண்ட நடைக்குப் பின் இரத்தம் அதிகச் செறிவாக உள்ளது","qz3.a0":"ஏடிஎச் உயர்கிறது → அதிக நீர் மீள் உறிஞ்சல் → சிறிதளவு அடர் சிறுநீர்","qz3.k1":"இரத்த இழப்புக்குப் பின் அழுத்தம் குறைகிறது","qz3.a1":"ரெனின் → ஆஞ்சியோடென்சின் II, ஆல்டோஸ்டீரோன் → அழுத்தமும் Na⁺ உம் உயர்கின்றன","qz3.k2":"இரத்த அளவு அதிகம், ஆரிக்கிள்கள் விரிந்துள்ளன","qz3.a2":"ஏட்ரியல் நேட்ரியூரெடிக் காரணி வெளியாகிறது → குழாய்கள் விரிகின்றன, அதிக Na⁺, நீர் வெளியேறுகிறது","qz4":"{x}: இது என்ன நிலை?","sz4":"இது கழிவு சேர்வதா, கல்லா, வீக்கமா என்று முடிவு செய்யுங்கள் — சிகிச்சை மருத்துவரே செய்ய வேண்டும்.","qz4.k0":"சிறுநீரகம் செயலிழந்ததால் இரத்தத்தில் யூரியா சேர்கிறது","qz4.a0":"யூரிமியா: ஹீமோடயாலிசிஸ் அல்லது சிறுநீரக மாற்றால் சிகிச்சை","qz4.k1":"சிறுநீரகத்துக்குள் உப்புகளின் கடினப் படிகங்கள் உருவாகின்றன","qz4.a1":"சிறுநீரகக் கற்கள்","qz4.k2":"சிறுநீரகக் கிளாமருலஸ்கள் வீங்குகின்றன","qz4.a2":"கிளாமருலோநெஃப்ரைட்டிஸ்",
  "name":"சிறுநீரகங்கள் மற்றும் கழிவு நீக்கம்",
  "fsub":"சிறுநீர் = வடிநீர் − மீள உறிஞ்சப்பட்ட நீர்; ஒரு நாள் வடிநீர் = வடிகட்டும் வீதம் × 1440 நிமிடங்கள்",
  "idea":"ஒவ்வொரு சிறுநீரகத்திலும் சுமார் பத்து லட்சம் நெஃப்ரான்கள் உள்ளன. ஒவ்வொன்றிலும் கிளாமருலஸில் இரத்தம் வடிகட்டப்படுகிறது; பயனுள்ளவை (குளுக்கோஸ், உப்புகள், பெரும்பாலான நீர்) மீண்டும் இரத்தத்துக்குள் உறிஞ்சப்படுகின்றன, கழிவுகள் சிறிதளவு சிறுநீரில் வெளியேறுகின்றன.",
  "u.mlm":"mL/நிமி","p.gfr":"வடிகட்டும் வீதம் (mL/நிமி)","p.drink":"ஒரு நாளில் குடித்த நீர்","p.sweat":"ஒரு நாளில் வியர்வை",
  "ex.normal":"🏫 சாதாரண பள்ளி நாள்","ex.hot":"☀️ வெயில் நாள், அதிக வியர்வை","ex.lots":"🥤 நிறைய நீர் குடித்தல்","ex.dialysis":"🏥 டயாலிசிஸ் இயந்திரம்",
  "v.F":"ஒரு நாள் வடிநீர்","v.U":"ஒரு நாள் சிறுநீர்","v.re":"மீள உறிஞ்சப்பட்டது","v.in":"உள்ளே நீர்","v.out":"வெளியே நீர் (சிறுநீர் + வியர்வை + மூச்சு)","v.state":"சிறுநீரகங்கள்",
  "s.ok":"நீர் சமநிலையில்","s.dry":"அதிக நீர் இழப்பு","s.low":"மிகக் குறைந்த வடிகட்டல்",
  "c.more":"இன்னும் {x} L நீர் குடியுங்கள்","c.glom":"கிளாமருலஸ்","c.back":"மீண்டும் இரத்தத்துக்கு","c.loop":"ஹென்லே வளைவு","c.bladder":"சிறுநீர்","c.re":"மீள உறிஞ்சல்: {p} %",
  "c.fil":"வடிநீர்","c.in":"உள்ளே","c.out":"வெளியே","c.urine":"சிறுநீர்","c.sw":"வியர்வை","c.oth":"மூச்சு, மலம்",
  "t1":"சிறுநீரகங்கள் நிமிடத்துக்கு {g} mL இரத்த பிளாஸ்மாவை வடிகட்டுகின்றன: × 1440 நிமிடங்கள் = நாளுக்கு {F} L வடிநீர்.",
  "t2":"குடித்தது {d} L − வியர்வை {s} L − 0.8 L (மூச்சு, மலம்) → {u} L சிறுநீர். அதாவது வடிநீரில் {re} % மீண்டும் இரத்தத்துக்குச் செல்கிறது.",
  "t2.dry":"{d} L குடித்தாலும் வியர்வையில் {s} L போய்விட்டது: சிறுநீரகங்கள் ஏறக்குறைய அனைத்தையும் மீள உறிஞ்சுகின்றன, சிறுநீர் அடர் மஞ்சளாகிறது. இன்னும் சுமார் {x} L நீர் குடியுங்கள்.",
  "t3.normal":"கேளுங்கள்: நாளுக்கு சுமார் 180 L வடிகட்டி 99 % ஐ ஏன் மீண்டும் எடுக்க வேண்டும்? (ஒவ்வொரு கழிவையும் பிடித்து, பயனுள்ளவற்றை வைத்துக்கொள்ள.)",
  "t3.hot":"வெயில் நாளில் உடல் நீரைச் சேமிக்கிறது: குறைவான, அடர் நிறச் சிறுநீர். வெளிர் மஞ்சள் சிறுநீர் என்றால் நீங்கள் போதுமான நீர் குடிக்கிறீர்கள்.",
  "t3.lots":"கூடுதல் நீர் அதிக சிறுநீராக வெளியேறுகிறது: சிறுநீரகங்கள் சற்றுக் குறைவாக மீள உறிஞ்சுகின்றன. வடிகட்டும் வீதம் மாறுவதில்லை.",
  "t3.dialysis":"சிறுநீரகங்கள் செயலிழந்தால், டயாலிசிஸ் இயந்திரம் ஒரு மெல்லிய சவ்வின் வழியே இரத்தத்தை வடிகட்டுகிறது, பொதுவாக மருத்துவமனையில் வாரத்துக்கு 3 முறை. யாருக்குத் தேவை என்பதை மருத்துவர்கள் முடிவு செய்கிறார்கள்.",
  "t4":"ஆரோக்கியமான சிறுநீரகங்கள் நிமிடத்துக்கு சுமார் 90–125 mL வடிகட்டுகின்றன; இப்போது நிமிடத்துக்கு {g} mL. அவற்றைக் காக்க: நீர் குடியுங்கள், உப்பைக் குறையுங்கள்.",
  "t4.low":"நிமிடத்துக்கு {g} mL மட்டுமே: சிறுநீரகங்களால் இரத்தத்தைச் சரியாகச் சுத்திகரிக்க முடியாது. இதற்கு மருத்துவரின் கவனிப்பு தேவை, டயாலிசிஸ் தேவைப்படலாம்.",
  "und.F":"நாளுக்கு {F} L வடிநீர்",
  "q1":"பலகையில்: வடிகட்டும் வீதம் நிமிடத்துக்கு {g} mL, சிறுநீர் நாளுக்கு {u} L. ஒரு நாள் வடிநீரையும் அதில் மீள உறிஞ்சப்பட்ட பங்கையும் காண்க.",
  "s1a":"வடிநீர் = {g} mL × 1440 = நாளுக்கு {F} L",
  "s1b":"மீள உறிஞ்சப்பட்டது = {F} − {u} = {R} L, அதாவது {R} ÷ {F} = {re} %",
  "a1":"நாளுக்கு {F} L; {re} % மீள உறிஞ்சப்பட்டது",
  "q2":"சிறுநீரகங்கள் ஒவ்வொரு நிமிடமும் {g} mL பிளாஸ்மாவை வடிகட்டுகின்றன. ஒரு நாளில் எத்தனை லிட்டர் வடிநீர் உருவாகும்?",
  "s2a":"ஒரு நாளில் 24 × 60 = 1440 நிமிடங்கள்",
  "a2":"நாளுக்கு {F} L",
  "q3":"சிறுநீரகங்கள் நாளுக்கு {F} L வடிநீரை உருவாக்கி அதில் {re} % ஐ மீள உறிஞ்சுகின்றன. எவ்வளவு சிறுநீர் உருவாகும்?",
  "s3a":"மீள உறிஞ்சப்படாத பங்கே சிறுநீர்: 100 − {re} = {k} %",
  "a3":"நாளுக்கு {u} L",
  "q4":"ஒரு மாணவர் நாளில் {d} L நீர் குடிக்கிறார், வியர்வையில் {s} L, மூச்சு மற்றும் மலத்தில் 0.8 L இழக்கிறார். சிறுநீரகங்கள் எவ்வளவு சிறுநீர் உருவாக்கும்?",
  "s4a":"வெளியே நீர் = உள்ளே நீர்: சிறுநீர் = குடித்தது − வியர்வை − மூச்சு, மலம்",
  "a4":"{u} L சிறுநீர்"
 },
 kn:{
   "sw.ex_normal":"ಇದು ಸಾಮಾನ್ಯ ಶಾಲಾ ದಿನ.","sw.ex_hot":"ಬಿಸಿಲಿನ ದಿನ: ಹೊರಗೆ ಆಡುವಾಗ ನಿನಗೆ ತುಂಬಾ ಬೆವರುತ್ತದೆ.","sw.ex_lots":"ಇಂದು ನೀನು ತುಂಬಾ ನೀರು ಕುಡಿಯುತ್ತೀಯ.","sw.ex_dialysis":"ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಒಬ್ಬ ರೋಗಿಯ ಮೂತ್ರಪಿಂಡಗಳು ಬಹುತೇಕ ಕೆಲಸ ಮಾಡುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಡಯಾಲಿಸಿಸ್ ಯಂತ್ರ ನೆರವಾಗುತ್ತದೆ.","sw.ex_nephron":"ಜೀವಶಾಸ್ತ್ರ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನೀನು ಮೂತ್ರಪಿಂಡದ ಒಂದು ಸೋಸುಕದ ಮಾದರಿ ನೋಡುತ್ತೀಯ.","sw.day":"ದಿನವಿಡೀ ನೀನು {d} L (ಲೀಟರ್) ಕುಡಿಯುತ್ತೀಯ, {s} L ಬೆವರು ಹೋಗುತ್ತದೆ.","sw.dayP":"ದಿನವಿಡೀ ರೋಗಿ {d} L (ಲೀಟರ್) ಕುಡಿಯುತ್ತಾನೆ, {s} L ಬೆವರು ಹೋಗುತ್ತದೆ.","sw.idea":"ಪ್ರತಿ ಮೂತ್ರಪಿಂಡದಲ್ಲಿ ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ಸಣ್ಣ ಸೋಸುಕಗಳು (<b>ನೆಫ್ರಾನ್‌ಗಳು</b>) ಇವೆ. ಅವು ರಕ್ತದ ದ್ರವ ಭಾಗವನ್ನು ಸೋಸಿ, ಉಪಯುಕ್ತ ವಸ್ತುಗಳನ್ನು ಮತ್ತು ಹೆಚ್ಚಿನ ನೀರನ್ನು <b>ಮತ್ತೆ ರಕ್ತಕ್ಕೆ</b> ಕಳುಹಿಸಿ, ತ್ಯಾಜ್ಯಗಳನ್ನು <b>ಮೂತ್ರ</b>ವಾಗಿ ಹೊರಹಾಕುತ್ತವೆ.","sw.filt":"ಮೂತ್ರಪಿಂಡಗಳು ನಿಮಿಷಕ್ಕೆ {g} mL (ಮಿಲಿಲೀಟರ್) ಸೋಸುತ್ತವೆ. ಒಂದು ದಿನಕ್ಕೆ 1440 ನಿಮಿಷಗಳು: {g} × 1440 = {ml} mL = ದಿನಕ್ಕೆ <b>{f} L</b> ಸೋಸಿದ ದ್ರವ.","sw.short":"ಮೂತ್ರಕ್ಕೆ ಉಳಿದ ನೀರು: {d} − {s} − 0.8 (ಉಸಿರು, ಮಲ) ಕನಿಷ್ಠ ಸುರಕ್ಷಿತ ಪ್ರಮಾಣ {um} L ಪ್ರಮಾಣಕ್ಕಿಂತ ಕಡಿಮೆ. ಆದ್ದರಿಂದ ಮೂತ್ರ ಕೇವಲ {u} L, ಗಾಢ ಹಳದಿ: <b>ಸುಮಾರು {x} L ಹೆಚ್ಚು ಕುಡಿ</b>.","sw.urine":"ಮೂತ್ರ: {d} − {s} − 0.8 (ಉಸಿರು, ಮಲ) = <b>{u} L</b>. ಆದ್ದರಿಂದ {f} − {u} = {r} L ಮತ್ತೆ ರಕ್ತಕ್ಕೆ ಹೋಗುತ್ತದೆ: <b>{re} %</b>!","sw.low":"ನಿಮಿಷಕ್ಕೆ ಕೇವಲ {g} mL ಆರೋಗ್ಯಕರ 90 ರಿಂದ 125 ಮಟ್ಟಕ್ಕಿಂತ ತುಂಬಾ ಕಡಿಮೆ: ಮೂತ್ರಪಿಂಡಗಳು ರಕ್ತ ಶುದ್ಧ ಮಾಡಲಾರವು. ಇದಕ್ಕೆ ವೈದ್ಯರು ಬೇಕು, ಡಯಾಲಿಸಿಸ್ ಬೇಕಾಗಬಹುದು.","sw.end_normal":"ಇಷ್ಟು ಹೆಚ್ಚು ಸೋಸಿ ಬಹುತೇಕ ಎಲ್ಲವನ್ನೂ ಮರಳಿ ಪಡೆಯುವುದರಿಂದ ಪ್ರತಿ ತ್ಯಾಜ್ಯವೂ ಸಿಕ್ಕಿಬೀಳುತ್ತದೆ.","sw.end_hot":"ಬಿಸಿಲಿನ ದಿನ ದೇಹ ನೀರನ್ನು ಉಳಿಸುತ್ತದೆ: ಕಡಿಮೆ, ಗಾಢ ಮೂತ್ರ. ತಿಳಿ ಹಳದಿ ಎಂದರೆ ನೀನು ಸಾಕಷ್ಟು ಕುಡಿಯುತ್ತಿದ್ದೀಯ.","sw.end_lots":"ಹೆಚ್ಚುವರಿ ನೀರು ಹೆಚ್ಚು ಮೂತ್ರವಾಗಿ ಹೊರಹೋಗುತ್ತದೆ; ಸೋಸುವ ವೇಗ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.","sw.end_dialysis":"ಡಯಾಲಿಸಿಸ್ ತೆಳುವಾದ ಪೊರೆಯ ಮೂಲಕ ರಕ್ತ ಸೋಸುತ್ತದೆ, ಸಾಮಾನ್ಯವಾಗಿ ವಾರಕ್ಕೆ 3 ಬಾರಿ. ಯಾರಿಗೆ ಬೇಕು ಎಂದು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.","sw.end_nephron":"ಹೆಚ್ಚಿನ ನೀರನ್ನು ಮೊದಲ ಸುರುಳಿ ನಳಿಕೆ ಮತ್ತು ಉದ್ದದ ಕುಣಿಕೆಯಲ್ಲಿ ಮರಳಿ ಹೀರಲಾಗುತ್ತದೆ.","sw.tryN":"ಮಾಡಿ ನೋಡು: ಸಂಪುಟದಿಂದ ನೀಲಿ ಚುಕ್ಕೆಗಳನ್ನು ಹಿಂಬಾಲಿಸು; ಎರಡನೇ ಸುರುಳಿ ನಳಿಕೆಯ ನಂತರ ಅವು ಕಿತ್ತಳೆ (ಮೂತ್ರ) ಆಗುತ್ತವೆ.","sw.try":"ಮಾಡಿ ನೋಡು: \"ದಿನದಲ್ಲಿ ಬೆವರು\" ಸ್ಲೈಡರ್ ಏರಿಸಿ, ತುಂಬಾ ನೀರು ಕಳೆದುಕೊಂಡಾಗ ಮೇಲಿನ ಗುರುತು ಕೆಂಪಾಗುವುದನ್ನು ನೋಡು.",
  "g1t1":"ಸಸ್ಯಗಳೂ ವಿಸರ್ಜಿಸುತ್ತವೆ, ಮೂತ್ರಪಿಂಡವಿಲ್ಲದೆ: ಪತ್ರರಂಧ್ರಗಳ ಮೂಲಕ ಆಮ್ಲಜನಕ ಮತ್ತು ನೀರಾವಿ ಬಿಡುತ್ತವೆ, ಕೆಲವು ತ್ಯಾಜ್ಯವನ್ನು ಉದುರುವ ಹಳೆಯ ಎಲೆ ಮತ್ತು ತೊಗಟೆಯಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತವೆ, ರಾಳ ಮತ್ತು ಅಂಟನ್ನು ಹಳೆಯ ಕ್ಸೈಲಮ್‌ನಲ್ಲಿ ಇಡುತ್ತವೆ, ಕೆಲವನ್ನು ಮಣ್ಣಿಗೆ ಬಿಡುತ್ತವೆ.",
  "p.view":"ನೋಟ","ex.nephron":"🔬 ಜೀವಶಾಸ್ತ್ರ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮೂತ್ರಪಿಂಡ ಮಾದರಿ","und.view":"ನೋಟ: ಭಾಗ ಗುರುತಿಸಿದ ನೆಫ್ರಾನ್","t3.nephron":"ಕೇಳಿ: ಚಿತ್ರದಲ್ಲಿ ಸೋಸಿದ ದ್ರವದ ಒಂದು ಹನಿಯನ್ನು ಬೌಮನ್ ಸಂಪುಟದಿಂದ ಸಂಗ್ರಹಣಾ ನಾಳದವರೆಗೆ ಹಿಂಬಾಲಿಸಿ. ಹೆಚ್ಚು ನೀರು ಎಲ್ಲಿ ಮರುಹೀರಲ್ಪಡುತ್ತದೆ, ಹೆನ್ಲೆ ಕುಣಿಕೆಗಳು ಮತ್ತು ಸಂಗ್ರಹಣಾ ನಾಳಗಳು ಮಜ್ಜೆಯಲ್ಲಿ ಏಕಿವೆ?","dt6":"ಚಿತ್ರದಲ್ಲಿ: ರಕ್ತ ಅಭಿವಾಹಿ ಧಮನಿಕೆಯಿಂದ ಗ್ಲೋಮೆರುಲಸ್‌ಗೆ ಬಂದು ಕಿರಿದಾದ ಅಪವಾಹಿ ಧಮನಿಕೆಯಿಂದ ಹೊರಹೋಗುತ್ತದೆ; ಸೋಸಿದ ದ್ರವ ಸಂಪುಟ → ಸಮೀಪದ ಸುರುಳಿ ನಳಿಕೆ → ಹೆನ್ಲೆ ಕುಣಿಕೆ → ದೂರದ ಸುರುಳಿ ನಳಿಕೆ → ಸಂಗ್ರಹಣಾ ನಾಳದ ಮೂಲಕ ಹರಿಯುತ್ತದೆ; ವಾಸಾ ರೆಕ್ಟಾ ಮಜ್ಜೆಯಲ್ಲಿ ಕುಣಿಕೆಯ ಪಕ್ಕ ಸಾಗುತ್ತದೆ.","c.cor":"ತೊಗಟೆ","c.med":"ಮಜ್ಜೆ","c.bc":"ಬೌಮನ್ ಸಂಪುಟ","c.gl":"ಗ್ಲೋಮೆರುಲಸ್","c.pct":"ಸಮೀಪದ ಸುರುಳಿ ನಳಿಕೆ","c.dct":"ದೂರದ ಸುರುಳಿ ನಳಿಕೆ","c.cd":"ಸಂಗ್ರಹಣಾ ನಾಳ","c.vr":"ವಾಸಾ ರೆಕ್ಟಾ",
  "dt1":"ಸಾರಜನಕ ತ್ಯಾಜ್ಯ: ಅಮೋನಿಯಾ ವಿಸರ್ಜಕಗಳು ಅಮೋನಿಯಾ ಹೊರಹಾಕುತ್ತವೆ (ಮೂಳೆ ಮೀನುಗಳು, ಗೊದಮೊಟ್ಟೆಗಳು — ಹೆಚ್ಚು ನೀರು ಬೇಕು); ಯೂರಿಯಾ ವಿಸರ್ಜಕಗಳು ಯೂರಿಯಾ (ಸಸ್ತನಿಗಳು, ವಯಸ್ಕ ಕಪ್ಪೆಗಳು, ಸಮುದ್ರ ಮೀನುಗಳು); ಯೂರಿಕ್ ಆಮ್ಲ ವಿಸರ್ಜಕಗಳು ಯೂರಿಕ್ ಆಮ್ಲವನ್ನು ಪೇಸ್ಟ್‌ನಂತೆ (ಪಕ್ಷಿಗಳು, ಸರೀಸೃಪಗಳು, ಕೀಟಗಳು — ನೀರು ಉಳಿತಾಯ).","dt2":"ಪ್ರತಿ ಮೂತ್ರಪಿಂಡದಲ್ಲಿ ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ನೆಫ್ರಾನ್‌ಗಳು. ಒಂದು ನೆಫ್ರಾನ್: ಬೌಮನ್ ಸಂಪುಟದೊಳಗೆ ಗ್ಲೋಮೆರುಲಸ್ (ಎರಡೂ ಸೇರಿ ಮಾಲ್ಪಿಜಿಯನ್ ಕಾಯ) → ಸಮೀಪದ ಸುರುಳಿ ನಳಿಕೆ → ಹೆನ್ಲೆಯ ಕುಣಿಕೆ → ದೂರದ ಸುರುಳಿ ನಳಿಕೆ → ಸಂಗ್ರಾಹಕ ನಾಳ. ತೊಗಟೆಯಲ್ಲಿ ಸಂಪುಟಗಳು, ಸುರುಳಿ ನಳಿಕೆಗಳು; ಮಜ್ಜೆಯಲ್ಲಿ ಕುಣಿಕೆಗಳು, ನಾಳಗಳು.","dt3":"ಸಮೀಪದ ನಳಿಕೆ ಬಹುತೇಕ ಎಲ್ಲ ಗ್ಲೂಕೋಸ್, ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಮತ್ತು 70–80% ಉಪ್ಪು, ನೀರನ್ನು ಮರಳಿ ಪಡೆಯುತ್ತದೆ; ಹೆನ್ಲೆ ಕುಣಿಕೆಯ ಇಳಿಯುವ ತೋಳು ನೀರನ್ನು ಹೊರಬಿಡುತ್ತದೆ, ಏರುವ ತೋಳು ಉಪ್ಪನ್ನು ಹೊರಗೆ ಪಂಪ್ ಮಾಡುತ್ತದೆ; ದೂರದ ನಳಿಕೆ Na⁺, K⁺, H⁺ ಹೊಂದಿಸುತ್ತದೆ; ಸಂಗ್ರಾಹಕ ನಾಳ ಇನ್ನಷ್ಟು ನೀರು ತೆಗೆಯುತ್ತದೆ. ಕುಣಿಕೆ ಮತ್ತು ವಾಸಾ ರೆಕ್ಟಾದ ಪ್ರತಿಪ್ರವಾಹ ಮಜ್ಜೆಯನ್ನು ಉಪ್ಪಾಗಿ (ಸುಮಾರು 1200 ಮಿಲಿಆಸ್ಮೋಲ್/L ವರೆಗೆ) ಇಡುತ್ತದೆ; ಆದ್ದರಿಂದ ಮೂತ್ರ ಸಾಂದ್ರವಾಗಬಹುದು.","dt4":"ನಿಯಂತ್ರಣ: ರಕ್ತ ಹೆಚ್ಚು ಸಾಂದ್ರವಾದಾಗ ಹೈಪೋಥಲಾಮಸ್ ಪಿಟ್ಯುಟರಿಯಿಂದ ಎಡಿಎಚ್ ಬಿಡುಗಡೆ ಮಾಡಿಸುತ್ತದೆ → ಹೆಚ್ಚು ನೀರು ಮರುಹೀರಿಕೆ. ರಕ್ತದೊತ್ತಡ ಕುಸಿದರೆ ಜಕ್ಸ್ಟಾ ಗ್ಲೋಮೆರುಲಾರ್ ಉಪಕರಣ ರೆನಿನ್ ಬಿಡುತ್ತದೆ → ಆಂಜಿಯೋಟೆನ್ಸಿನ್ II, ಆಲ್ಡೋಸ್ಟೆರೋನ್ ಒತ್ತಡ ಮತ್ತು Na⁺ ಮರುಹೀರಿಕೆ ಹೆಚ್ಚಿಸುತ್ತವೆ. ಹೃದಯದ ಹೃತ್ಕರ್ಣಗಳು ಹಿಗ್ಗಿದಾಗ ಏಟ್ರಿಯಲ್ ನ್ಯಾಟ್ರಿಯೂರೆಟಿಕ್ ಅಂಶ ಬಿಡುಗಡೆಯಾಗಿ ನಾಳಗಳನ್ನು ಹಿಗ್ಗಿಸಿ ಒತ್ತಡ ಇಳಿಸುತ್ತದೆ.","dt5":"ಅಸ್ವಸ್ಥತೆಗಳು (ವೈದ್ಯರನ್ನು ಕಾಣಿ): ಯುರೀಮಿಯಾ (ಯೂರಿಯಾ ಸಂಗ್ರಹ — ಹೀಮೋಡಯಾಲಿಸಿಸ್ ಅಥವಾ ಮೂತ್ರಪಿಂಡ ಕಸಿ ಚಿಕಿತ್ಸೆ), ಮೂತ್ರಪಿಂಡದ ಕಲ್ಲುಗಳು (ಆಕ್ಸಲೇಟ್‌ನಂತಹ ಲವಣಗಳ ಕಲ್ಲು), ಗ್ಲೋಮೆರುಲೋನೆಫ್ರೈಟಿಸ್ (ಗ್ಲೋಮೆರುಲಸ್ ಉರಿಯೂತ). ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯುವುದು ಮೂತ್ರಪಿಂಡಗಳಿಗೆ ಒಳ್ಳೆಯದು.","qz1":"ಈ ಪ್ರಾಣಿ ಸಾರಜನಕ ತ್ಯಾಜ್ಯವನ್ನು ಹೇಗೆ ಹೊರಹಾಕುತ್ತದೆ: {x}?","sz1":"ನೀರು ಹೆಚ್ಚು → ಅಮೋನಿಯಾ; ಸ್ವಲ್ಪ ನೀರಿನ ಉಳಿತಾಯ → ಯೂರಿಯಾ; ಹೆಚ್ಚು ಉಳಿತಾಯ → ಯೂರಿಕ್ ಆಮ್ಲ.","qz1.k0":"ಕೊಳದ ರೋಹು ಮೀನು","qz1.a0":"ಅಮೋನಿಯಾ ವಿಸರ್ಜಕ: ಅಮೋನಿಯಾ","qz1.k1":"ಗುಬ್ಬಚ್ಚಿ","qz1.a1":"ಯೂರಿಕ್ ಆಮ್ಲ ವಿಸರ್ಜಕ: ಯೂರಿಕ್ ಆಮ್ಲ","qz1.k2":"ಮಾನವ","qz1.a2":"ಯೂರಿಯಾ ವಿಸರ್ಜಕ: ಯೂರಿಯಾ","qz1.k3":"ಜಿರಳೆ","qz1.a3":"ಯೂರಿಕ್ ಆಮ್ಲ ವಿಸರ್ಜಕ: ಯೂರಿಕ್ ಆಮ್ಲ","qz1.k4":"ವಯಸ್ಕ ಕಪ್ಪೆ","qz1.a4":"ಯೂರಿಯಾ ವಿಸರ್ಜಕ: ಯೂರಿಯಾ","qz1.k5":"ಗೊದಮೊಟ್ಟೆ","qz1.a5":"ಅಮೋನಿಯಾ ವಿಸರ್ಜಕ: ಅಮೋನಿಯಾ","qz2":"ನೆಫ್ರಾನ್‌ನ ಯಾವ ಭಾಗ {x}?","sz2":"ಸೋಸಿದ ದ್ರವವನ್ನು ಹಿಂಬಾಲಿಸಿ: ಬೌಮನ್ ಸಂಪುಟ → ಸಮೀಪದ ನಳಿಕೆ → ಹೆನ್ಲೆ ಕುಣಿಕೆ → ದೂರದ ನಳಿಕೆ → ಸಂಗ್ರಾಹಕ ನಾಳ.","qz2.k0":"ಒತ್ತಡದಿಂದ ರಕ್ತವನ್ನು ಸೋಸುತ್ತದೆ","qz2.a0":"ಬೌಮನ್ ಸಂಪುಟದ ಗ್ಲೋಮೆರುಲಸ್","qz2.k1":"ಬಹುತೇಕ ಎಲ್ಲ ಗ್ಲೂಕೋಸ್, ಅಮೈನೋ ಆಮ್ಲಗಳನ್ನು ಮರಳಿ ಪಡೆಯುತ್ತದೆ","qz2.a1":"ಸಮೀಪದ ಸುರುಳಿ ನಳಿಕೆ","qz2.k2":"ನೀರನ್ನು ಹೊರಬಿಡುತ್ತದೆ, ಉಪ್ಪನ್ನಲ್ಲ","qz2.a2":"ಹೆನ್ಲೆ ಕುಣಿಕೆಯ ಇಳಿಯುವ ತೋಳು","qz2.k3":"ಉಪ್ಪನ್ನು ಹೊರಗೆ ಪಂಪ್ ಮಾಡುತ್ತದೆ, ನೀರು ಹೋಗಲು ಬಿಡುವುದಿಲ್ಲ","qz2.a3":"ಹೆನ್ಲೆ ಕುಣಿಕೆಯ ಏರುವ ತೋಳು","qz2.k4":"Na⁺, K⁺, H⁺ ಸೂಕ್ಷ್ಮವಾಗಿ ಹೊಂದಿಸುತ್ತದೆ","qz2.a4":"ದೂರದ ಸುರುಳಿ ನಳಿಕೆ","qz2.k5":"ಎಡಿಎಚ್ ಪ್ರಭಾವದಲ್ಲಿ ಹೆಚ್ಚುವರಿ ನೀರು ತೆಗೆದು ಮೂತ್ರ ಸಾಂದ್ರಗೊಳಿಸುತ್ತದೆ","qz2.a5":"ಸಂಗ್ರಾಹಕ ನಾಳ","qz3":"ದೇಹ ಏನು ಮಾಡುತ್ತದೆ: {x}?","sz3":"ಸಂವೇದಕ, ಹಾರ್ಮೋನು ಮತ್ತು ಮೂತ್ರಪಿಂಡದ ಮೇಲೆ ಅದರ ಪರಿಣಾಮ ಹೇಳಿ.","qz3.k0":"ಬಿಸಿಲಿನಲ್ಲಿ ದೀರ್ಘ ನಡಿಗೆಯ ನಂತರ ರಕ್ತ ಹೆಚ್ಚು ಸಾಂದ್ರವಾಗಿದೆ","qz3.a0":"ಎಡಿಎಚ್ ಹೆಚ್ಚುತ್ತದೆ → ಹೆಚ್ಚು ನೀರು ಮರುಹೀರಿಕೆ → ಸ್ವಲ್ಪ ಗಾಢ ಮೂತ್ರ","qz3.k1":"ರಕ್ತಸ್ರಾವದ ನಂತರ ರಕ್ತದೊತ್ತಡ ಕುಸಿದಿದೆ","qz3.a1":"ರೆನಿನ್ → ಆಂಜಿಯೋಟೆನ್ಸಿನ್ II, ಆಲ್ಡೋಸ್ಟೆರೋನ್ → ಒತ್ತಡ, Na⁺ ಏರುತ್ತವೆ","qz3.k2":"ರಕ್ತದ ಪ್ರಮಾಣ ಹೆಚ್ಚಿ ಹೃತ್ಕರ್ಣಗಳು ಹಿಗ್ಗಿವೆ","qz3.a2":"ಏಟ್ರಿಯಲ್ ನ್ಯಾಟ್ರಿಯೂರೆಟಿಕ್ ಅಂಶ ಬಿಡುಗಡೆ → ನಾಳಗಳು ಹಿಗ್ಗುತ್ತವೆ, ಹೆಚ್ಚು Na⁺, ನೀರು ಹೊರಗೆ","qz4":"{x}: ಇದು ಯಾವ ಸ್ಥಿತಿ?","sz4":"ಇದು ತ್ಯಾಜ್ಯ ಸಂಗ್ರಹವೇ, ಕಲ್ಲೇ, ಉರಿಯೂತವೇ ನಿರ್ಧರಿಸಿ — ಚಿಕಿತ್ಸೆ ವೈದ್ಯರೇ ಮಾಡಬೇಕು.","qz4.k0":"ಮೂತ್ರಪಿಂಡ ವಿಫಲವಾಗಿ ರಕ್ತದಲ್ಲಿ ಯೂರಿಯಾ ಸಂಗ್ರಹವಾಗುತ್ತದೆ","qz4.a0":"ಯುರೀಮಿಯಾ: ಹೀಮೋಡಯಾಲಿಸಿಸ್ ಅಥವಾ ಮೂತ್ರಪಿಂಡ ಕಸಿಯಿಂದ ಚಿಕಿತ್ಸೆ","qz4.k1":"ಮೂತ್ರಪಿಂಡದೊಳಗೆ ಲವಣಗಳ ಗಟ್ಟಿ ಹರಳುಗಳು ಉಂಟಾಗುತ್ತವೆ","qz4.a1":"ಮೂತ್ರಪಿಂಡದ ಕಲ್ಲುಗಳು","qz4.k2":"ಮೂತ್ರಪಿಂಡಗಳ ಗ್ಲೋಮೆರುಲಸ್‌ಗಳಲ್ಲಿ ಉರಿಯೂತ","qz4.a2":"ಗ್ಲೋಮೆರುಲೋನೆಫ್ರೈಟಿಸ್",
  "name":"ಮೂತ್ರಪಿಂಡಗಳು ಮತ್ತು ವಿಸರ್ಜನೆ",
  "fsub":"ಮೂತ್ರ = ಸೋಸಿದ ದ್ರವ − ಪುನಃ ಹೀರಿದ ನೀರು; ಒಂದು ದಿನದ ಸೋಸಿದ ದ್ರವ = ಸೋಸುವಿಕೆಯ ದರ × 1440 ನಿಮಿಷ",
  "idea":"ಪ್ರತಿ ಮೂತ್ರಪಿಂಡದಲ್ಲಿ ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ನೆಫ್ರಾನ್‌ಗಳಿವೆ. ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಗ್ಲಾಮರುಲಸ್‌ನಲ್ಲಿ ರಕ್ತ ಸೋಸಲ್ಪಡುತ್ತದೆ; ಉಪಯುಕ್ತ ವಸ್ತುಗಳು (ಗ್ಲೂಕೋಸ್, ಲವಣಗಳು, ಹೆಚ್ಚಿನ ನೀರು) ಮತ್ತೆ ರಕ್ತಕ್ಕೆ ಹೀರಲ್ಪಡುತ್ತವೆ, ತ್ಯಾಜ್ಯಗಳು ಸ್ವಲ್ಪ ಮೂತ್ರದಲ್ಲಿ ಹೊರಹೋಗುತ್ತವೆ.",
  "u.mlm":"mL/ನಿಮಿಷ","p.gfr":"ಸೋಸುವಿಕೆಯ ದರ (mL/ನಿಮಿಷ)","p.drink":"ದಿನದಲ್ಲಿ ಕುಡಿದ ನೀರು","p.sweat":"ದಿನದಲ್ಲಿ ಬೆವರು",
  "ex.normal":"🏫 ಸಾಮಾನ್ಯ ಶಾಲಾ ದಿನ","ex.hot":"☀️ ಬಿಸಿಲಿನ ದಿನ, ಹೆಚ್ಚು ಬೆವರು","ex.lots":"🥤 ಹೆಚ್ಚು ನೀರು ಕುಡಿಯುವುದು","ex.dialysis":"🏥 ಡಯಾಲಿಸಿಸ್ ಯಂತ್ರ",
  "v.F":"ದಿನದ ಸೋಸಿದ ದ್ರವ","v.U":"ದಿನದ ಮೂತ್ರ","v.re":"ಪುನಃ ಹೀರಿದ್ದು","v.in":"ಒಳಗೆ ನೀರು","v.out":"ಹೊರಗೆ ನೀರು (ಮೂತ್ರ + ಬೆವರು + ಉಸಿರು)","v.state":"ಮೂತ್ರಪಿಂಡಗಳು",
  "s.ok":"ನೀರು ಸಮತೋಲನದಲ್ಲಿದೆ","s.dry":"ಹೆಚ್ಚು ನೀರು ಹೋಗುತ್ತಿದೆ","s.low":"ಸೋಸುವಿಕೆ ತುಂಬಾ ಕಡಿಮೆ",
  "c.more":"ಇನ್ನೂ {x} L ನೀರು ಕುಡಿಯಿರಿ","c.glom":"ಗ್ಲಾಮರುಲಸ್","c.back":"ಮತ್ತೆ ರಕ್ತಕ್ಕೆ","c.loop":"ಹೆನ್ಲೆಯ ಕುಣಿಕೆ","c.bladder":"ಮೂತ್ರ","c.re":"ಪುನಃ ಹೀರಿದ್ದು: {p} %",
  "c.fil":"ಸೋಸಿದ ದ್ರವ","c.in":"ಒಳಗೆ","c.out":"ಹೊರಗೆ","c.urine":"ಮೂತ್ರ","c.sw":"ಬೆವರು","c.oth":"ಉಸಿರು, ಮಲ",
  "t1":"ಮೂತ್ರಪಿಂಡಗಳು ನಿಮಿಷಕ್ಕೆ {g} mL ರಕ್ತ ಪ್ಲಾಸ್ಮಾವನ್ನು ಸೋಸುತ್ತವೆ: × 1440 ನಿಮಿಷ = ದಿನಕ್ಕೆ {F} L ಸೋಸಿದ ದ್ರವ.",
  "t2":"ಕುಡಿದದ್ದು {d} L − ಬೆವರು {s} L − 0.8 L (ಉಸಿರು, ಮಲ) → {u} L ಮೂತ್ರ. ಅಂದರೆ ಸೋಸಿದ ದ್ರವದ {re} % ಮತ್ತೆ ರಕ್ತಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
  "t2.dry":"{d} L ಕುಡಿದರೂ ಬೆವರಿನಲ್ಲಿ {s} L ಹೋಯಿತು: ಮೂತ್ರಪಿಂಡಗಳು ಬಹುತೇಕ ಎಲ್ಲವನ್ನೂ ಪುನಃ ಹೀರುತ್ತವೆ, ಮೂತ್ರ ಗಾಢ ಹಳದಿಯಾಗುತ್ತದೆ. ಇನ್ನೂ ಸುಮಾರು {x} L ನೀರು ಕುಡಿಯಿರಿ.",
  "t3.normal":"ಕೇಳಿ: ದಿನಕ್ಕೆ ಸುಮಾರು 180 L ಸೋಸಿ 99 % ಮತ್ತೆ ಏಕೆ ತೆಗೆದುಕೊಳ್ಳಬೇಕು? (ಪ್ರತಿ ತ್ಯಾಜ್ಯವನ್ನೂ ಹಿಡಿದು, ಉಪಯುಕ್ತವನ್ನು ಉಳಿಸಿಕೊಳ್ಳಲು.)",
  "t3.hot":"ಬಿಸಿಲಿನ ದಿನ ದೇಹ ನೀರನ್ನು ಉಳಿಸುತ್ತದೆ: ಕಡಿಮೆ, ಗಾಢ ಮೂತ್ರ. ತಿಳಿ ಹಳದಿ ಮೂತ್ರ ಎಂದರೆ ನೀವು ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯುತ್ತಿದ್ದೀರಿ.",
  "t3.lots":"ಹೆಚ್ಚುವರಿ ನೀರು ಹೆಚ್ಚು ಮೂತ್ರವಾಗಿ ಹೊರಹೋಗುತ್ತದೆ: ಮೂತ್ರಪಿಂಡಗಳು ಸ್ವಲ್ಪ ಕಡಿಮೆ ಪುನಃ ಹೀರುತ್ತವೆ. ಸೋಸುವಿಕೆಯ ದರ ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t3.dialysis":"ಮೂತ್ರಪಿಂಡಗಳು ವಿಫಲವಾದಾಗ, ಡಯಾಲಿಸಿಸ್ ಯಂತ್ರ ತೆಳುವಾದ ಪೊರೆಯ ಮೂಲಕ ರಕ್ತವನ್ನು ಸೋಸುತ್ತದೆ, ಸಾಮಾನ್ಯವಾಗಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ವಾರಕ್ಕೆ 3 ಬಾರಿ. ಯಾರಿಗೆ ಬೇಕು ಎಂಬುದನ್ನು ವೈದ್ಯರು ನಿರ್ಧರಿಸುತ್ತಾರೆ.",
  "t4":"ಆರೋಗ್ಯಕರ ಮೂತ್ರಪಿಂಡಗಳು ನಿಮಿಷಕ್ಕೆ ಸುಮಾರು 90–125 mL ಸೋಸುತ್ತವೆ; ಈಗ ನಿಮಿಷಕ್ಕೆ {g} mL. ಅವುಗಳನ್ನು ಕಾಪಾಡಿ: ನೀರು ಕುಡಿಯಿರಿ, ಉಪ್ಪು ಕಡಿಮೆ ತಿನ್ನಿರಿ.",
  "t4.low":"ನಿಮಿಷಕ್ಕೆ {g} mL ಮಾತ್ರ: ಮೂತ್ರಪಿಂಡಗಳು ರಕ್ತವನ್ನು ಸರಿಯಾಗಿ ಶುದ್ಧಗೊಳಿಸಲಾರವು. ಇದಕ್ಕೆ ವೈದ್ಯರ ಆರೈಕೆ ಬೇಕು, ಡಯಾಲಿಸಿಸ್ ಬೇಕಾಗಬಹುದು.",
  "und.F":"ದಿನಕ್ಕೆ {F} L ಸೋಸಿದ ದ್ರವ",
  "q1":"ಫಲಕದ ಮೇಲೆ: ಸೋಸುವಿಕೆಯ ದರ ನಿಮಿಷಕ್ಕೆ {g} mL, ಮೂತ್ರ ದಿನಕ್ಕೆ {u} L. ದಿನದ ಸೋಸಿದ ದ್ರವ ಮತ್ತು ಅದರಲ್ಲಿ ಪುನಃ ಹೀರಿದ ಪಾಲನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1a":"ಸೋಸಿದ ದ್ರವ = {g} mL × 1440 = ದಿನಕ್ಕೆ {F} L",
  "s1b":"ಪುನಃ ಹೀರಿದ್ದು = {F} − {u} = {R} L, ಅಂದರೆ {R} ÷ {F} = {re} %",
  "a1":"ದಿನಕ್ಕೆ {F} L; {re} % ಪುನಃ ಹೀರಲ್ಪಟ್ಟಿದೆ",
  "q2":"ಮೂತ್ರಪಿಂಡಗಳು ಪ್ರತಿ ನಿಮಿಷ {g} mL ಪ್ಲಾಸ್ಮಾವನ್ನು ಸೋಸುತ್ತವೆ. ಒಂದು ದಿನದಲ್ಲಿ ಎಷ್ಟು ಲೀಟರ್ ಸೋಸಿದ ದ್ರವ ಉಂಟಾಗುತ್ತದೆ?",
  "s2a":"ಒಂದು ದಿನದಲ್ಲಿ 24 × 60 = 1440 ನಿಮಿಷಗಳು",
  "a2":"ದಿನಕ್ಕೆ {F} L",
  "q3":"ಮೂತ್ರಪಿಂಡಗಳು ದಿನಕ್ಕೆ {F} L ಸೋಸಿದ ದ್ರವ ಉಂಟುಮಾಡಿ ಅದರ {re} % ಪುನಃ ಹೀರುತ್ತವೆ. ಎಷ್ಟು ಮೂತ್ರ ಉಂಟಾಗುತ್ತದೆ?",
  "s3a":"ಪುನಃ ಹೀರದ ಪಾಲೇ ಮೂತ್ರ: 100 − {re} = {k} %",
  "a3":"ದಿನಕ್ಕೆ {u} L",
  "q4":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ದಿನದಲ್ಲಿ {d} L ನೀರು ಕುಡಿಯುತ್ತಾನೆ, ಬೆವರಿನಲ್ಲಿ {s} L ಮತ್ತು ಉಸಿರು, ಮಲದಲ್ಲಿ 0.8 L ಕಳೆದುಕೊಳ್ಳುತ್ತಾನೆ. ಮೂತ್ರಪಿಂಡಗಳು ಎಷ್ಟು ಮೂತ್ರ ಉಂಟುಮಾಡುತ್ತವೆ?",
  "s4a":"ಹೊರಗೆ ನೀರು = ಒಳಗೆ ನೀರು: ಮೂತ್ರ = ಕುಡಿದದ್ದು − ಬೆವರು − ಉಸಿರು, ಮಲ",
  "a4":"{u} L ಮೂತ್ರ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, kid = route-boost words;
// dia / much = example words that win in pickEx; sweatw / drinkw = words near a number of litres; litre = litre words after a bare number
kw:{
  en:{law:["nephron","henle","ammonotelic","ureotelic","uricotelic","kidney stone","counter-current","kidney","nephron","urine","excretion","excretory","glomerul","reabsor","bowman","filtrate","loop of henle"],
    ex:{normal:["normal day","school day","ordinary day"],hot:["hot day","sweat","summer"],lots:["lots of water","drinking lots","glasses of water","bottles of water"],dialysis:["dialysis","kidney failure"],nephron:["structure of a nephron", "nephron structure", "parts of the nephron", "parts of a nephron", "kidney model", "bowman's capsule", "collecting duct", "vasa recta"]},
    param:{gfr:["filtration"],drink:["drink"],sweat:["sweat"]},
    nephw:["nephron diagram", "structure of a nephron", "nephron structure", "parts of the nephron", "parts of a nephron", "label the parts", "bowman's capsule", "vasa recta", "collecting duct", "kidney model", "cortex and medulla", "pct", "dct"],dia:["dialysis","kidney failure"],much:["lots of water","drinking lots","glasses of water","bottles of water"],
    kid:["kidney","nephron","urine","dialysis","glomerul"],
    sweatw:["sweat"],drinkw:["drink","drank","water"],litre:["litre","liter"]},
  es:{law:["nefrona","henle","amoniotélic","ureotélic","uricotélic","riñón","riñones","nefrona","orina","excreción","glomérulo","reabsorción","asa de henle"],
    ex:{normal:["día normal","día de clase"],hot:["sudor","suda","caluroso","verano"],lots:["mucha agua","vasos de agua","botellas de agua"],dialysis:["diálisis","insuficiencia renal"],nephron:["estructura de la nefrona", "partes de la nefrona", "cápsula de bowman", "túbulo colector", "vasos rectos"]},
    param:{gfr:["filtración"],drink:["bebida"],sweat:["sudor"]},
    nephw:["estructura de la nefrona", "partes de la nefrona", "cápsula de bowman", "túbulo colector", "vasos rectos", "corteza y médula"],dia:["diálisis","insuficiencia renal"],much:["mucha agua","vasos de agua","botellas de agua"],
    kid:["riñón","riñones","nefrona","orina","diálisis"],
    sweatw:["sud"],drinkw:["beb","agua"],litre:["litro"]},
  hi:{law:["वृक्काणु","हेनले","यूरियोत्सर्जी","वृक्क","गुर्दे","गुर्दा","वृक्काणु","नेफ्रॉन","मूत्र","उत्सर्जन","पुनरवशोषण","केशिकागुच्छ","निस्यंद"],
    ex:{normal:["सामान्य दिन","स्कूल का दिन"],hot:["पसीन","गरम दिन"],lots:["बहुत पानी","ज़्यादा पानी","गिलास"],dialysis:["अपोहन","डायलिसिस"],nephron:["वृक्काणु की संरचना", "बोमन संपुट", "संग्राहक नलिका", "वासा रेक्टा"]},
    param:{gfr:["निस्यंदन दर"],drink:["पानी"],sweat:["पसीना"]},
    nephw:["वृक्काणु की संरचना", "वृक्काणु के भाग", "बोमन संपुट", "संग्राहक नलिका", "वासा रेक्टा", "वल्कुट और मध्यांश"],dia:["अपोहन","डायलिसिस"],much:["बहुत पानी","ज़्यादा पानी","गिलास"],
    kid:["वृक्क","गुर्दे","गुर्दा","वृक्काणु","मूत्र","अपोहन","डायलिसिस"],
    sweatw:["पसीन"],drinkw:["पी","पानी"],litre:["लीटर"]},
  te:{law:["వృక్క నాళిక","నెఫ్రాన్","హెన్లీ","యూరియోటెలిక్","మూత్రపిండ","నెఫ్రాన్","మూత్రం","విసర్జన","గ్లోమరులస్","పునఃశోషణ","హెన్లీ"],
    ex:{normal:["సాధారణ రోజు","బడి రోజు"],hot:["చెమట","వేసవి"],lots:["ఎక్కువ నీరు","నీళ్ళు ఎక్కువ","గ్లాసుల"],dialysis:["డయాలసిస్"],nephron:["వృక్క నాళిక నిర్మాణం", "బౌమన్ గుళిక", "సంగ్రహణ నాళం", "వాసా రెక్టా"]},
    param:{gfr:["వడపోత రేటు"],drink:["తాగిన నీరు"],sweat:["చెమట"]},
    nephw:["వృక్క నాళిక నిర్మాణం", "వృక్క నాళిక భాగాలు", "బౌమన్ గుళిక", "సంగ్రహణ నాళం", "వాసా రెక్టా", "వల్కలం, దవ్వ"],dia:["డయాలసిస్"],much:["ఎక్కువ నీరు","నీళ్ళు ఎక్కువ","గ్లాసుల"],
    kid:["మూత్రపిండ","నెఫ్రాన్","మూత్రం","డయాలసిస్","వృక్క నాళిక","బౌమన్ గుళిక","సంగ్రహణ నాళం"],
    sweatw:["చెమట"],drinkw:["తాగ","నీరు","నీళ్ళు"],litre:["లీటర"]},
  ta:{law:["நெஃப்ரான்","ஹென்லே","யூரியா நீக்கி","சிறுநீரக","நெஃப்ரான்","சிறுநீர்","கழிவு நீக்க","கிளாமருலஸ்","மீள் உறிஞ்சு","ஹென்லே"],
    ex:{normal:["சாதாரண நாள்","பள்ளி நாள்"],hot:["வியர்வை","கோடை"],lots:["நிறைய நீர்","நிறைய தண்ணீர்","அதிக நீர்"],dialysis:["டயாலிசிஸ்"],nephron:["நெஃப்ரானின் அமைப்பு", "பௌமானின் கிண்ணம்", "சேகரிப்பு நாளம்", "வாசா ரெக்டா"]},
    param:{gfr:["வடிகட்டும் வீத"],drink:["குடித்த நீர்"],sweat:["வியர்வை"]},
    nephw:["நெஃப்ரானின் அமைப்பு", "நெஃப்ரானின் பகுதிகள்", "பௌமானின் கிண்ணம்", "சேகரிப்பு நாளம்", "வாசா ரெக்டா", "புறணி, அகணி"],dia:["டயாலிசிஸ்"],much:["நிறைய நீர்","நிறைய தண்ணீர்","அதிக நீர்"],
    kid:["சிறுநீரக","நெஃப்ரான்","சிறுநீர்","டயாலிசிஸ்"],
    sweatw:["வியர்வை"],drinkw:["குடி","தண்ணீர்","நீர்"],litre:["லிட்டர்"]},
  kn:{law:["ನೆಫ್ರಾನ್","ಹೆನ್ಲೆ","ಯೂರಿಯಾ ವಿಸರ್ಜಕ","ಮೂತ್ರಪಿಂಡ","ನೆಫ್ರಾನ್","ಮೂತ್ರ","ವಿಸರ್ಜನೆ","ಗ್ಲಾಮರುಲಸ್","ಪುನಃ ಹೀರು","ಹೆನ್ಲೆ"],
    ex:{normal:["ಸಾಮಾನ್ಯ ದಿನ","ಶಾಲಾ ದಿನ"],hot:["ಬೆವರು","ಬೇಸಿಗೆ"],lots:["ಹೆಚ್ಚು ನೀರು","ನೀರು ಕುಡಿದ"],dialysis:["ಡಯಾಲಿಸಿಸ್"],nephron:["ನೆಫ್ರಾನ್ ರಚನೆ", "ಬೌಮನ್ ಸಂಪುಟ", "ಸಂಗ್ರಹಣಾ ನಾಳ", "ವಾಸಾ ರೆಕ್ಟಾ"]},
    param:{gfr:["ಸೋಸುವಿಕೆಯ ದರ"],drink:["ಕುಡಿದ ನೀರು"],sweat:["ಬೆವರು"]},
    nephw:["ನೆಫ್ರಾನ್ ರಚನೆ", "ನೆಫ್ರಾನ್ ಭಾಗಗಳು", "ಬೌಮನ್ ಸಂಪುಟ", "ಸಂಗ್ರಹಣಾ ನಾಳ", "ವಾಸಾ ರೆಕ್ಟಾ", "ತೊಗಟೆ ಮತ್ತು ಮಜ್ಜೆ"],dia:["ಡಯಾಲಿಸಿಸ್"],much:["ಹೆಚ್ಚು ನೀರು","ನೀರು ಕುಡಿದ"],
    kid:["ಮೂತ್ರಪಿಂಡ","ನೆಫ್ರಾನ್","ಮೂತ್ರ","ಡಯಾಲಿಸಿಸ್"],
    sweatw:["ಬೆವರು"],drinkw:["ಕುಡಿ","ನೀರು"],litre:["ಲೀಟರ್"]}
}
});
})(window.TB);
