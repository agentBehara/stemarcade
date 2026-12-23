// Anatomy of Flowering Plants: Tissues & Secondary Growth — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick,rint}=TB;
const ID='planttissue', tx=TB.tr(ID);
const COT=['1','2'];
// unknown values fall back to the default (dicot tree, 25 rings of 4 mm)
const fix=p=>{ if(!COT.includes(String(p.cot))) p.cot='2'; p.cot=String(p.cot); let y=+p.yrs; if(!isFinite(y)) y=25; p.yrs=clamp(Math.round(y),0,60);
  let w=+p.w; if(!isFinite(w)) w=4; p.w=clamp(Math.round(w*2)/2,0.5,10); return p; };
const R0=4; // radius of the young (primary) stem in mm
// root and leaf cross-sections (primary structure): dicot root 2-4 xylem arms, monocot root many; dicot leaf dorsiventral, monocot leaf isobilateral
function drawOrgan(c,p,r,id,fin,grow){ const {THEME,label,readout,rr}=TB, cx=620, cy=290;
  if(id==='root'){ const R=200, n=r.mono?10:4, sh=fin?n:Math.max(1,Math.round(grow*n));
    c.fillStyle='#fff8e1'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=3; c.stroke();
    c.fillStyle='#dcedc8'; c.beginPath(); c.arc(cx,cy,R-8,0,7); c.fill();   // cortex
    for(let i=0;i<34;i++){ const a=i*0.1848; c.strokeStyle='#e0e0e0'; c.lineWidth=1.5; c.beginPath(); c.moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R); c.lineTo(cx+Math.cos(a)*(R+14),cy+Math.sin(a)*(R+14)); c.stroke(); }   // root hairs
    const S=r.mono?120:90; c.strokeStyle='#6d4c41'; c.lineWidth=5; c.beginPath(); c.arc(cx,cy,S+6,0,7); c.stroke();   // endodermis
    c.strokeStyle='#ffb300'; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,S,0,7); c.stroke();   // pericycle
    if(r.mono){ c.fillStyle='#f3e5f5'; c.beginPath(); c.arc(cx,cy,S*0.45,0,7); c.fill(); }   // large pith
    for(let i=0;i<sh;i++){ const a=i*2*Math.PI/n-Math.PI/2, b=a+Math.PI/n;
      c.fillStyle='#e53935'; c.beginPath(); c.arc(cx+Math.cos(a)*(S-16),cy+Math.sin(a)*(S-16),r.mono?11:14,0,7); c.fill();   // xylem (exarch: protoxylem outside)
      if(!r.mono){ c.strokeStyle='#e53935'; c.lineWidth=10; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a)*(S-16),cy+Math.sin(a)*(S-16)); c.stroke(); }
      c.fillStyle='#42a5f5'; c.beginPath(); c.arc(cx+Math.cos(b)*(S-20),cy+Math.sin(b)*(S-20),r.mono?9:12,0,7); c.fill(); }   // phloem between xylem arms
    label(c,TB.tr('planttissue')('c.xyl'),cx,cy-S+2,THEME.ink,12); label(c,TB.tr('planttissue')('c.endo'),cx+S*0.75,cy+S*0.75+18,'#8d6e63',12);
    label(c,TB.tr('planttissue')('c.cortex'),cx-R*0.62,cy-R*0.62,THEME.ink,12); label(c,TB.tr('planttissue')('c.hairs'),cx+R*0.72,cy-R*0.78,THEME.muted,12);
    readout(c,[TB.tr('planttissue')(r.mono?'c.root.mono':'c.root.dico',{n})],600,8); return; }
  // leaf: a strip of the blade in section
  const x0=360, x1=900, top=180, bot=400, tx=TB.tr('planttissue'), iso=r.mono;
  c.fillStyle='#f1f8e9'; c.fillRect(x0,top,x1-x0,bot-top); c.strokeStyle='#9e9d24'; c.lineWidth=4; c.strokeRect(x0,top,x1-x0,bot-top);
  for(let x=x0+6;x<x1-6;x+=22){ c.fillStyle='#fffde7'; c.fillRect(x,top+2,20,14); c.fillRect(x,bot-16,20,14); }   // epidermis
  if(!iso){ c.fillStyle='#43a047'; for(let x=x0+8;x<x1-8;x+=18){ rr(c,x,top+20,14,62,6); c.fill(); }   // palisade
    c.fillStyle='#81c784'; for(let i=0;i<60;i++){ c.beginPath(); c.arc(x0+20+(i*53)%(x1-x0-40),top+104+(i*29)%70,9,0,7); c.fill(); } }   // spongy
  else { c.fillStyle='#66bb6a'; for(let i=0;i<70;i++){ c.beginPath(); c.arc(x0+20+(i*47)%(x1-x0-40),top+30+(i*31)%150,10,0,7); c.fill(); }
    c.fillStyle='#e1f5fe'; for(let x=x0+90;x<x1-40;x+=140){ c.beginPath(); c.moveTo(x,top+2); c.lineTo(x+30,top+2); c.lineTo(x+22,top+26); c.lineTo(x+8,top+26); c.fill(); } }   // bulliform cells
  for(let i=0;i<3;i++){ const bx=x0+110+i*170, by=iso?(top+bot)/2:top+130, big=i===1; c.fillStyle='#fff59d'; c.beginPath(); c.arc(bx,by,big?30:22,0,7); c.fill();   // bundle sheath
    c.fillStyle='#e53935'; c.beginPath(); c.arc(bx,by-6,big?13:9,0,7); c.fill(); c.fillStyle='#42a5f5'; c.beginPath(); c.arc(bx,by+10,big?9:6,0,7); c.fill(); }
  const nU=iso?4:1, nL=4, op=fin?1:0.5+0.5*Math.sin(grow*12);
  const st=(x,y)=>{ c.fillStyle='#2e7d32'; c.beginPath(); c.ellipse(x-5,y,5,8,0,0,7); c.ellipse(x+5,y,5,8,0,0,7); c.fill(); c.fillStyle='#f1f8e9'; c.globalAlpha=op; c.fillRect(x-1.5,y-6,3,12); c.globalAlpha=1; };
  for(let i=0;i<nU;i++) st(x0+70+i*130,top-12); for(let i=0;i<nL;i++) st(x0+70+i*130,bot+12);
  label(c,tx('c.upper'),x0+40,top-34,THEME.ink,12,'left'); label(c,tx('c.lower'),x0+40,bot+40,THEME.ink,12,'left');
  if(!iso){ label(c,tx('c.pal'),x1+0,top+50,'#43a047',12,'right'); label(c,tx('c.spongy'),x1,top+140,'#66bb6a',12,'right'); } else label(c,tx('c.bulli'),x1,top-34,THEME.muted,12,'right');
  readout(c,[tx(iso?'c.leaf.mono':'c.leaf.dico',{u:nU,l:nL})],600,470);
}
TB.topic({
id:ID, subj:'bio', ord:66, short:'D ≈ 2 × rings × ring width',
hint:[],
// annual ring / secondary growth / cambium / cork / monocot-dicot stem words beat Transpiration (xylem) and Plant Responses
route:[{kw:'pt',s:12}],
formula:'wood radius ≈ number of rings × ring width;  D ≈ 2 × n × w',
params:{ yrs:{l:'p.yrs',min:0,max:60,step:1}, w:{l:'p.w',u:'mm',min:0.5,max:10,step:0.5}, cot:{l:'p.cot',choice:COT} },
examples:[
  {id:'rings',set:{yrs:25,w:4,cot:'2'}},
  {id:'stems',set:{yrs:0,w:4,cot:'1'}},
  {id:'celery',set:{yrs:0,w:2,cot:'2'}},
  {id:'cork',set:{yrs:30,w:3,cot:'2'}},
  {id:'root',set:{yrs:0,w:2,cot:'2'}},
  {id:'leaf',set:{yrs:0,w:1,cot:'2'}}
],
calc(p){ fix(p); const mono=p.cot==='1', sec=!mono&&p.yrs>0, n=sec?p.yrs:0, wood=n*p.w, D=2*(R0+wood);
  return {mono,sec,n,wood,D,C:Math.PI*D,bark:sec?Math.min(1+0.12*n,12):0}; },
vals(p,r){ return [[tx('p.cot'),p.cot+' · '+tx(r.mono?'mono':'dico')],[tx('v.n'),String(r.n)],[tx('v.age'),r.sec?tx('yrs',{n:r.n}):'—'],
  [tx('v.wood'),fmt(r.wood/10)+' cm'],[tx('v.D'),fmt(r.D/10)+' cm'],[tx('v.C'),fmt(r.C/10)+' cm'],[tx('v.vb'),tx(r.mono?'vb.mono':'vb.dico')],[tx('v.camb'),tx(r.mono?'camb.no':'camb.yes')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ fix(p); const out=[], id=ex.id, S=(k,v)=>tx('sw.'+k,v), idea=S('idea');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(id==='root'||id==='leaf'){ const rt=id==='root';
    out.push(S(rt?'ex_root':'ex_leaf'));
    out.push(idea);
    out.push(S(rt?(r.mono?'rootMono':'rootDico'):(r.mono?'leafMono':'leafDico')));
    out.push(S(rt?'rootWater':'leafPores'));
    out.push(S('tryRL')); return out; }
  out.push(S('ex_'+(['rings','stems','celery','cork'].includes(id)?id:'rings'))+(r.sec?' '+S('here',{n:r.n,w:fmt(p.w)}):''));
  out.push(idea+' '+S('camb'));
  if(r.mono) out.push(S('monoStem'));
  else if(!r.sec) out.push(S('young'));
  else { out.push(S('wood',{n:r.n,w:fmt(p.w),wood:fmt(r.wood),r0:2*R0,D:fmt(r.D),cm:fmt(r.D/10)}));
    out.push(S('age',{n:r.n})); }
  out.push(['stems','celery','cork'].includes(id)?S('x_'+id):'');
  out.push(S(r.mono?'tryMono':'tryDico'));
  return out.filter(s=>s); },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2')]); },
_talkG1(p,r,ex){ const org=ex.id==='root'||ex.id==='leaf', tail=[tx('t5'),tx('t6'),tx('t7')];
  if(org) return [tx('t1.'+ex.id+'.'+(r.mono?'mono':'dico')),tx('t3.'+ex.id),tx('t4')].concat(tail);
  return [r.mono?tx('t1.mono'):r.sec?tx('t1.sec',{n:r.n,w:fmt(p.w),wood:fmt(r.wood/10),D:fmt(r.D/10)}):tx('t1.pri'),
    r.mono?tx('t2.mono'):tx('t2.dico'),tx('t3.'+ex.id),tx('t4')].concat(tail); },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, fin=t>=999, tt=fin?0:t, grow=fin?1:clamp((t%9)/6,0,1);
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,300,466,14); c.clip();
  if(id==='rings'){ c.fillStyle='#c8e6c9'; c.fillRect(10,64,300,466); c.fillStyle='#7cb342'; c.fillRect(10,380,300,150);
    c.fillStyle='#6d4c41'; c.fillRect(90,330,140,70); c.fillStyle='#d7a86e'; c.beginPath(); c.ellipse(160,330,70,22,0,0,7); c.fill();
    c.strokeStyle='#8d6e63'; c.lineWidth=1; for(let i=1;i<9;i++){ c.beginPath(); c.ellipse(160,330,70*i/9,22*i/9,0,0,7); c.stroke(); }
    c.font='40px '+CF; c.textAlign='center'; c.fillText('🌳',260,370); c.fillText('🪓',60,380); person(c,40,470,1,'#5e35b1'); }
  else if(id==='stems'){ c.fillStyle='#e3f2fd'; c.fillRect(10,64,300,466); c.fillStyle='#8d6e63'; c.fillRect(10,470,300,60);
    c.strokeStyle='#7cb342'; c.lineWidth=12; c.beginPath(); c.moveTo(90,470); c.lineTo(90,130); c.stroke(); c.fillStyle='#9ccc65';
    for(let i=0;i<4;i++){ c.beginPath(); c.ellipse(90+(i%2?40:-40),400-i*70,45,8,(i%2?-0.4:0.4)+Math.sin(tt+i)*0.05,0,7); c.fill(); }
    c.strokeStyle='#558b2f'; c.lineWidth=9; c.beginPath(); c.moveTo(220,470); c.lineTo(220,170); c.stroke(); c.font='44px '+CF; c.textAlign='center'; c.fillText('🌻',220,170);
    c.fillStyle='#689f38'; for(let i=0;i<3;i++){ c.beginPath(); c.ellipse(220+(i%2?34:-34),420-i*80,30,16,0,0,7); c.fill(); }
    label(c,'1',90,100,THEME.ink,14); label(c,'2',220,100,THEME.ink,14); }
  else if(id==='celery'){ c.fillStyle='#fff3e0'; c.fillRect(10,64,300,466); c.fillStyle='#a1887f'; c.fillRect(10,470,300,60);
    c.fillStyle='rgba(144,202,249,0.5)'; c.fillRect(110,320,100,150); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.strokeRect(110,250,100,220);
    c.fillStyle='rgba(229,57,53,0.55)'; c.fillRect(112,360,96,108);
    c.fillStyle='#aed581'; c.fillRect(140,130,40,330); const h=fin?1:((t%9)/7);
    for(let i=0;i<5;i++){ const x=146+i*7; c.strokeStyle='#c62828'; c.lineWidth=2.5; c.beginPath(); c.moveTo(x,460); c.lineTo(x,460-clamp(h,0,1)*320*(0.9+0.1*Math.sin(i))); c.stroke(); }
    c.fillStyle='#7cb342'; for(let i=0;i<4;i++){ c.beginPath(); c.ellipse(140+i*14,120,18,12,i,0,7); c.fill(); } }
  else if(id==='root'){ c.fillStyle='#f1f8e9'; c.fillRect(10,64,300,466); c.fillStyle='#8d6e63'; c.fillRect(10,400,300,130);
    // gram (tap root) and maize (fibrous roots) seedlings pulled out of the soil
    const sw=fin?0:Math.sin(tt)*3; c.strokeStyle='#7cb342'; c.lineWidth=5; c.beginPath(); c.moveTo(90,300); c.lineTo(90+sw,170); c.stroke(); c.fillStyle='#9ccc65'; c.beginPath(); c.ellipse(70+sw,175,22,10,0.4,0,7); c.ellipse(110+sw,170,22,10,-0.4,0,7); c.fill();
    c.strokeStyle='#efebe9'; c.lineWidth=4; c.beginPath(); c.moveTo(90,300); c.lineTo(92,385); c.stroke(); c.lineWidth=1.5; for(let i=0;i<6;i++){ const y=315+i*12; c.beginPath(); c.moveTo(91,y); c.lineTo(91+(i%2?1:-1)*(22-i*2),y+8); c.stroke(); }
    c.strokeStyle='#8bc34a'; c.lineWidth=4; c.beginPath(); c.moveTo(225,300); c.lineTo(225-sw,140); c.stroke(); c.strokeStyle='#9ccc65'; c.lineWidth=3; [[-1,170],[1,200],[-1,235]].forEach(([d,y])=>{ c.beginPath(); c.moveTo(225,y); c.quadraticCurveTo(225+d*30,y-30,225+d*50-sw,y-10); c.stroke(); });
    c.strokeStyle='#efebe9'; c.lineWidth=1.8; for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(225,300); c.quadraticCurveTo(225+(i-3)*10,330,225+(i-3)*16,370+(i%2)*10); c.stroke(); }
    label(c,'1',225,110,THEME.ink,14); label(c,'2',90,140,THEME.ink,14); }
  else if(id==='leaf'){ c.fillStyle='#e8f5e9'; c.fillRect(10,64,300,466); c.fillStyle='#7cb342'; c.fillRect(10,440,300,90);
    c.save(); c.translate(105,260); c.rotate(-0.5+(fin?0:Math.sin(tt*1.3)*0.04)); c.fillStyle='#2e7d32'; c.beginPath(); c.ellipse(0,0,80,30,0,0,7); c.fill(); c.strokeStyle='#a5d6a7'; c.lineWidth=2; c.beginPath(); c.moveTo(-80,0); c.lineTo(80,0); c.stroke();
    for(let i=-3;i<=3;i++){ c.beginPath(); c.moveTo(i*20,0); c.lineTo(i*20+14,-22); c.moveTo(i*20,0); c.lineTo(i*20+14,22); c.stroke(); } c.restore();
    c.strokeStyle='#558b2f'; c.lineWidth=7; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(210+i*16,440); c.quadraticCurveTo(205+i*16,300,225+i*18+(fin?0:Math.sin(tt*1.5+i)*5),200); c.stroke(); }
    c.strokeStyle='#aed581'; c.lineWidth=1; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(210+i*16,440); c.quadraticCurveTo(205+i*16,300,225+i*18,200); c.stroke(); }
    label(c,'2',105,180,THEME.ink,14); label(c,'1',240,170,THEME.ink,14); }
  else { c.fillStyle='#efebe9'; c.fillRect(10,64,300,466); c.fillStyle='#8d6e63'; c.fillRect(10,450,300,80);
    c.fillStyle='#bcaaa4'; rr(c,40,110,240,150,8); c.fill(); c.fillStyle='#a1887f'; for(let i=0;i<60;i++){ c.beginPath(); c.arc(50+(i*37)%220,120+(i*53)%130,2,0,7); c.fill(); }
    c.font='24px '+CF; c.textAlign='center'; c.fillText('📌',90,150); c.fillText('📌',230,200);
    [[90,380],[150,395],[210,375]].forEach(([x,y],i)=>{ c.fillStyle='#c8a165'; rr(c,x-18,y-30,36,60,8); c.fill(); c.fillStyle='#a67c43'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(x-10+(k%3)*10,y-15+Math.floor(k/3)*20,2,0,7); c.fill(); } });
    c.font='34px '+CF; c.fillText('🍾',260,330+Math.sin(tt*2)*3); }
  c.restore();
  label(c,tx('c.set.'+id),160,36,THEME.gold,15);
  if(id==='root'||id==='leaf'){ drawOrgan(c,p,r,id,fin,grow); label(c,'1 = '+tx('mono')+' · 2 = '+tx('dico'),870,520,THEME.muted,12); return; }
  // ---- right: the stem cross-section, rings added year by year
  const cx=620, cy=300, Rmax=205, mm=r.D/2+r.bark, s=Rmax/Math.max(mm,R0*2.2), show=fin?r.n:Math.floor(grow*r.n), rw=R0+show*p.w, rb=r.bark*(r.n?show/r.n:0);
  const Rw=rw*s, Rb=(rw+rb)*s;
  if(r.mono){ const R=R0*s*2; c.fillStyle='#dcedc8'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.strokeStyle='#558b2f'; c.lineWidth=4; c.stroke();
    for(let i=0;i<46;i++){ const a=i*2.399, d=R*0.9*Math.sqrt((i+0.5)/46), x=cx+Math.cos(a)*d, y=cy+Math.sin(a)*d, z=fin?1:clamp(grow*3-i/46*2,0,1), b=(5+6*(d/R<0.6?1:0.6))*z;
      if(b<=0) continue; c.fillStyle='#8d6e63'; c.beginPath(); c.arc(x,y,b,0,7); c.fill(); c.fillStyle='#e57373'; c.beginPath(); c.arc(x,y-b*0.35,b*0.45,0,7); c.fill(); }
    label(c,tx('c.scat'),cx,cy+R+22,THEME.ink,14); }
  else { if(rb>0){ c.fillStyle='#795548'; c.beginPath(); c.arc(cx,cy,Rb,0,7); c.fill(); c.strokeStyle='#4e342e'; c.lineWidth=1; for(let i=0;i<24;i++){ const a=i*0.2618; c.beginPath(); c.moveTo(cx+Math.cos(a)*Rw,cy+Math.sin(a)*Rw); c.lineTo(cx+Math.cos(a)*Rb,cy+Math.sin(a)*Rb); c.stroke(); } }
    c.fillStyle='#a5d6a7'; c.beginPath(); c.arc(cx,cy,Rw+Math.max(3,0.6*s),0,7); c.fill();
    c.fillStyle='#f3d9a4'; c.beginPath(); c.arc(cx,cy,Rw,0,7); c.fill();
    // each ring: pale early wood, then a dark band of late wood
    for(let i=show;i>=1;i--){ const ro=(R0+i*p.w)*s; c.strokeStyle='#a1743f'; c.lineWidth=Math.max(1,p.w*s*0.3); c.beginPath(); c.arc(cx,cy,ro-c.lineWidth/2,0,7); c.stroke(); }
    if(show===0){ const R=R0*s; for(let i=0;i<10;i++){ const a=i*0.6283, x=cx+Math.cos(a)*R*0.7, y=cy+Math.sin(a)*R*0.7, b=R*0.13*(fin?1:clamp(grow*2,0.3,1));
        c.fillStyle='#8d6e63'; c.beginPath(); c.ellipse(x,y,b,b*1.4,a+Math.PI/2,0,7); c.fill(); c.fillStyle=id==='celery'?'#e53935':'#81c784'; c.beginPath(); c.arc(x+Math.cos(a)*b*0.7,y+Math.sin(a)*b*0.7,b*0.5,0,7); c.fill(); }
      c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.arc(cx,cy,R*0.7,0,7); c.stroke(); c.setLineDash([]); label(c,tx('c.ringvb'),cx,cy+R+22,THEME.ink,14); }
    c.fillStyle='#fff8e1'; c.beginPath(); c.arc(cx,cy,Math.max(4,R0*s*0.35),0,7); c.fill();
    if(show>0){ c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.arc(cx,cy,Rw+1,0,7); c.stroke(); c.setLineDash([]);
      label(c,tx('c.camb'),cx+Rw*0.7+30,cy-Rw*0.7-12,THEME.gold,12); if(rb>0) label(c,tx('c.cork'),cx-Rb*0.7-20,cy+Rb*0.7+14,'#bcaaa4',12);
      label(c,tx('c.wood'),cx,cy+Rw*0.45,'#a1743f',12); } }
  // ruler for the diameter
  const Dpx=r.mono?R0*s*4:2*(Rb||Rw); c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(cx-Dpx/2,cy+222); c.lineTo(cx+Dpx/2,cy+222); c.moveTo(cx-Dpx/2,cy+214); c.lineTo(cx-Dpx/2,cy+230); c.moveTo(cx+Dpx/2,cy+214); c.lineTo(cx+Dpx/2,cy+230); c.stroke();
  readout(c,[r.mono?tx('c.monor'):tx('c.yr',{n:show,D:fmt(2*rw/10)}),tx('c.form',{n:r.n,w:fmt(p.w),D:fmt(r.D/10)})],600,8);
  label(c,'1 = '+tx('mono')+' · 2 = '+tx('dico'),870,520,THEME.muted,12);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const P=[]; {const K=pick(['tip','husk','stalk','wat','food','cork']); P.push({q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)});} return P; })()); },
_probG1(p,r,ex){ fix(p);
  const cur={from:true,q:tx('q1',{n:r.n,w:fmt(p.w),c:p.cot}),steps:r.sec?[tx('s1a',{n:r.n}),`D ≈ 2 × (${R0} + ${r.n} × ${fmt(p.w)}) = ${fmt(r.D)} mm`]:[tx(r.mono?'s1.mono':'s1.pri'),`D ≈ 2 × ${R0} = ${fmt(r.D)} mm`],
    ans:tx('a1',{a:r.sec?r.n:0,D:fmt(r.D/10)})};
  const a=pick([20,30,40,50,60]), w=pick([2,2.5,4,5]), D2=2*a*w/10;
  const q2={q:tx('q2',{D:fmt(D2),w:fmt(w)}),steps:[tx('s2a',{D:fmt(D2),r:fmt(a*w)}),`${fmt(a*w)} ÷ ${fmt(w)} = ${a}`],ans:tx('yrs',{n:a})};
  const e=pick([1,1.5,2,3]), l=pick([0.5,1]), n=rint(10,40,5);
  const q3={q:tx('q3',{e:fmt(e),l:fmt(l),n}),steps:[tx('s3a',{e:fmt(e),l:fmt(l),w:fmt(e+l)}),`${n} × ${fmt(e+l)} = ${fmt(n*(e+l))} mm`],ans:fmt(n*(e+l)/10)+' cm'};
  const v=pick([2,3,4,5]), h=v*pick([2,3,4,5]);
  const q4={q:tx('q4',{v,h}),steps:[tx('s4a'),`${h} ÷ ${v} = ${h/v}`],ans:tx('a4',{x:h/v})};
  const k5=pick(['coll','fibre','sieve','vessel','comp','inter']);
  const q5={q:tx('q5.'+k5),steps:[tx('s5a'),tx('s5.'+k5)],ans:tx('a5.'+k5)};
  const n6=pick([2,3,4,6,8,10,12]);
  const q6={q:tx('q6',{n:n6}),steps:[tx('s6a'),tx(n6<=4?'s6.d':'s6.m',{n:n6})],ans:tx(n6<=4?'a6.d':'a6.m')};
  const u7=rint(0,40,5), l7=pick([u7+150,u7+250,u7+10,u7]);
  const q7={q:tx('q7',{u:u7,l:l7}),steps:[tx('s7a'),l7>u7*2+50?tx('s7.dv'):tx('s7.iso')],ans:tx(l7>u7*2+50?'a7.dv':'a7.iso')};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const K=x.KW||{}, raw=(x.raw||'').toLowerCase();
  if(x.has(q,K.mono||[])) setP('cot','1','1 · '+tx('mono')); else if(x.has(q,K.dico||[])) setP('cot','2','2 · '+tx('dico'));
  nums.forEach(n=>{ if(n.kind==='length'){ const mmv=n.v*n.f*1000; if(mmv>=0.5&&mmv<=10){ setP('w',mmv); n.kind='used'; } } });
  nums.forEach(n=>{ if(n.kind) return; const after=raw.slice(n.at,n.at+26); if(n.v>=0&&n.v<=60&&Number.isInteger(n.v)&&(x.has(after,K.ring||[])||x.has(after,K.year||[]))){ setP('yrs',n.v); n.kind='used'; } }); },
tests:[
  ["en","dicot root anatomy: gram root section with endodermis, pericycle and 4 xylem arms","root",{"cot":"2"}],
  ["en","monocot root section of maize: many xylem bundles and a big pith, root anatomy","root",{"cot":"1"}],
  ["en","dorsiventral dicot leaf of mango: palisade and spongy mesophyll, leaf anatomy","leaf",{"cot":"2"}],
  ["en","isobilateral monocot leaf of grass with bulliform cells, leaf section","leaf",{"cot":"1"}],
  ["es","anatomía de la raíz de dicotiledónea: endodermis y periciclo del garbanzo","root",{"cot":"2"}],
  ["es","corte de hoja de monocotiledónea isobilateral con células buliformes, maíz","leaf",{"cot":"1"}],
  ["hi","द्विबीजपत्री जड़ की काट: चना, अंतस्त्वचा और परिरंभ","root",{"cot":"2"}],
  ["hi","आम की पृष्ठाधारी पत्ती की काट, द्विबीजपत्री, खंभ ऊतक","leaf",{"cot":"2"}],
  ["te","ఏకదళ వేరు అడ్డుకోత: మొక్కజొన్న, అంతశ్చర్మం, పరిచక్రం","root",{"cot":"1"}],
  ["te","ద్విదళ పృష్ఠోదర ఆకు అడ్డుకోత: మామిడి, స్తంభ కణజాలం","leaf",{"cot":"2"}],
  ["ta","இருவித்திலை வேர் குறுக்குவெட்டு: அகத்தோல், பெரிசைக்கிள்","root",{"cot":"2"}],
  ["ta","ஒருவித்திலை புல் இலை குறுக்குவெட்டு, புல்லிஃபார்ம் செல்கள்","leaf",{"cot":"1"}],
  ["kn","ದ್ವಿದಳ ಬೇರಿನ ಅಡ್ಡಛೇದ: ಕಡಲೆ, ಅಂತಶ್ಚರ್ಮ, ಪರಿಚಕ್ರ","root",{"cot":"2"}],
  ["kn","ಏಕದಳ ಹುಲ್ಲಿನ ಸಮದ್ವಿಪಾರ್ಶ್ವ ಎಲೆಯ ಅಡ್ಡಛೇದ, ಬುಲ್ಲಿಫಾರ್ಮ್","leaf",{"cot":"1"}],
  ["en","annual rings in a tree stump: 25 rings, each 4 mm wide, secondary growth","rings",{"yrs":25,"w":4,"cot":"2"}],
  ["en","monocot vs dicot stem anatomy: maize stem with scattered vascular bundles","stems",{"cot":"1"}],
  ["en","celery in red water: xylem strands in a dicot stem, no secondary growth","celery",{"cot":"2"}],
  ["en","cork from bark: cork cambium of a 30 year old cork oak, rings 3 mm","cork",{"yrs":30,"w":3}],
  ["es","anillos anuales de un tocón: 25 anillos de 4 mm, crecimiento secundario","rings",{"yrs":25,"w":4}],
  ["es","tallo de monocotiledónea: maíz con haces vasculares dispersos","stems",{"cot":"1"}],
  ["hi","पेड़ के तने में वार्षिक वलय: 25 वलय, हर एक 4 mm","rings",{"yrs":25,"w":4}],
  ["hi","कॉर्क एधा और काग: 30 वर्ष का पेड़","cork",{"yrs":30}],
  ["te","ఏకదళబీజ కాండం: మొక్కజొన్న, చెదిరిన నాళికా పుంజాలు","stems",{"cot":"1"}],
  ["te","వార్షిక వలయాలు: 25 వలయాలు, 4 mm","rings",{"yrs":25,"w":4}],
  ["ta","செலரி தண்டில் சைலம், சிவப்பு நீர், இருவித்திலை","celery",{"cot":"2"}],
  ["ta","மரத்தின் ஆண்டு வளையங்கள்: 25 வளையங்கள், 4 mm","rings",{"yrs":25,"w":4}],
  ["kn","ವಾರ್ಷಿಕ ಉಂಗುರಗಳು: 25 ಉಂಗುರಗಳು, 4 mm","rings",{"yrs":25,"w":4}],
  ["kn","ಬೆಂಡು ಕೇಂಬಿಯಂ: 30 ವರ್ಷದ ಮರದ ತೊಗಟೆ","cork",{"yrs":30}]
],
i18n:{
 en:{
   "sw.idea":"A plant <b>tissue</b> is a group of cells doing one job. <b>Xylem</b> tubes carry water up; <b>phloem</b> tubes carry food. Plants are <b>dicots</b> (two seed leaves, like mango) or <b>monocots</b> (one seed leaf, like maize and grass).","sw.ex_root":"On a farm, you pull up a gram seedling (a dicot) and a maize seedling (a monocot) and look at a thin slice of root.","sw.ex_leaf":"In the school garden, you compare a mango leaf (a dicot) and a grass blade (a monocot) and look at a thin slice.","sw.rootMono":"This <b>monocot root</b> (maize) has about 10 xylem bundles (red) in a ring, with phloem (blue) between them and a big soft middle (pith).","sw.rootDico":"This <b>dicot root</b> (gram) has 4 xylem arms (red) in a star, with phloem (blue) between them. A ring of cells (endodermis) guards the middle.","sw.leafMono":"This <b>monocot leaf</b> (grass) looks the same on both sides. It has pores (<b>stomata</b>) on both: 4 above and 4 below.","sw.leafDico":"This <b>dicot leaf</b> (mango) has tall packed cells on top (palisade) to catch light and loose cells below (spongy). Most pores (<b>stomata</b>) are underneath: 1 above, 4 below.","sw.rootWater":"Root hairs on the skin take in water. It crosses the root to the xylem and goes up the plant.","sw.leafPores":"The pores open to let in air for making food and let out water vapour.","sw.tryRL":"Try it: switch the \"1 / 2\" choice (monocot / dicot) and compare the two slices.","sw.ex_rings":"In the park, you count the rings on a tree stump.","sw.ex_stems":"In the school lab, you compare a maize stem and a sunflower stem under a microscope.","sw.ex_celery":"In the kitchen, a celery stalk stands in red water.","sw.ex_cork":"Cork boards and bottle corks are made from tree bark.","sw.here":"Here: {n} rings, each {w} mm (millimetres) wide.","sw.camb":"In dicots a thin growing layer, the <b>cambium</b>, adds a new ring of wood every year.","sw.monoStem":"This is a <b>monocot</b> stem: its water tubes are scattered all over and there is no cambium, so it makes <b>no rings</b> and hardly gets thicker.","sw.young":"No rings yet (0 years): a young dicot stem has one ring of water tubes, with cambium between xylem and phloem.","sw.wood":"Wood added on each side: {n} × {w} = {wood} mm. Across the stem: 2 × {wood} + {r0} (the young stem) = {D} mm = <b>{cm} cm</b>.","sw.age":"Each ring is one year, so the wood is about <b>{n} years</b> old. Wide rings mean rainy years; narrow rings mean dry years.","sw.x_stems":"Sunflower bundles sit in a ring; maize bundles are scattered.","sw.x_celery":"The red dots in a cut stalk are the xylem tubes that carried the coloured water up.","sw.x_cork":"A second growing layer in the bark makes cork: dead, light, waterproof cells.","sw.tryMono":"Try it: switch the choice to 2 (dicot) and move the years slider to grow rings.","sw.tryDico":"Try it: drag the years slider and watch the rings and the diameter label grow.",
  "g1t1":"Class 9 view: meristematic tissue keeps dividing and makes the plant grow: apical meristem at root and shoot tips (length), lateral meristem or cambium (girth), intercalary meristem at the base of leaves and nodes. Its cells later become permanent tissues.","g1t2":"Permanent tissues: parenchyma stores food, collenchyma gives flexible support (leaf stalks), sclerenchyma is hard and dead (coconut husk); epidermis and cork protect; xylem carries water and minerals up, phloem carries food.","g1q":"Which plant tissue? {x}","g1i.tip":"cells at a root tip that keep dividing","g1i.husk":"hard fibres of a coconut husk","g1i.stalk":"bendable support in a leaf stalk","g1i.wat":"tubes that carry water up the stem","g1i.food":"tubes that carry sugar to the fruits","g1i.cork":"dead outer layer of bark","g1s1":"Growing and dividing → meristem; already specialised → permanent tissue","g1s2":"Match the job: store, support, protect or transport","g1a.tip":"apical meristem","g1a.husk":"sclerenchyma","g1a.stalk":"collenchyma","g1a.wat":"xylem","g1a.food":"phloem","g1a.cork":"cork (protective tissue)",
  "ex.root":"🌱 Gram and maize roots on the farm",
  "ex.leaf":"🍃 Mango leaf and grass blade in the school garden",
  "c.set.root":"Farm: two seedlings",
  "c.set.leaf":"School garden: two leaves",
  "t1.root.dico":"Dicot root (gram, bean): 2 to 4 xylem arms alternate with phloem (radial bundles), protoxylem towards the outside (exarch); endodermis with Casparian strips, pericycle inside it, little or no pith. Cambium forms later, so dicot roots can show secondary growth.",
  "t1.root.mono":"Monocot root (maize, onion): more than six xylem bundles (polyarch) alternate with phloem, a large pith in the centre, and no secondary growth. The endodermis and pericycle are like those of the dicot root.",
  "t1.leaf.dico":"Dicot leaf (mango, sunflower) is dorsiventral: elongated palisade cells under the upper epidermis and loose spongy cells with air spaces above the lower one; most stomata are on the lower surface. Veins are vascular bundles with a bundle sheath.",
  "t1.leaf.mono":"Monocot leaf (grass, maize) is isobilateral: the mesophyll is not split into palisade and spongy, stomata are on both surfaces, and large bulliform cells in the upper epidermis let the leaf roll up when it loses water.",
  "t3.root":"Pull out a gram seedling and a maize seedling: gram has one main tap root, maize a bunch of fibrous roots. In section, root hairs on the epidermis take in water, which crosses the cortex and endodermis to the xylem.",
  "t3.leaf":"Hold a mango leaf and a grass blade to the light: the mango leaf has a darker upper side (palisade), the grass looks the same on both sides. Peel the lower skin of a leaf to see many stomata under a microscope.",
  "t5":"Tissues: meristems divide (apical at root and shoot tips, intercalary at grass nodes, lateral: vascular and cork cambium). Permanent tissues are simple (parenchyma; collenchyma with corner thickenings; sclerenchyma: fibres and sclereids) or complex: xylem (tracheids, vessels, xylem fibres and parenchyma) and phloem (sieve tubes, companion cells, phloem parenchyma and fibres).",
  "t6":"Three tissue systems: epidermal (epidermis, cuticle, stomata with bean-shaped guard cells or dumb-bell shaped ones in grasses, hairs), ground (cortex, pericycle, pith, mesophyll) and vascular (xylem + phloem; open bundles with cambium in dicot stems, closed in monocots; radial in roots, conjoint in stems and leaves).",
  "t7":"Anomalous secondary growth: in some plants thickening is unusual. Monocots like Dracaena and some palms lack normal cambium but form a secondary cambium outside the bundles and thicken; beetroot forms extra rings of cambium, seen as rings when it is cut.",
  "c.xyl":"xylem",
  "c.endo":"endodermis",
  "c.cortex":"cortex",
  "c.hairs":"root hairs",
  "c.root.mono":"monocot root: {n} xylem bundles, big pith",
  "c.root.dico":"dicot root: {n} xylem arms, radial",
  "c.upper":"upper epidermis",
  "c.lower":"lower epidermis",
  "c.pal":"palisade",
  "c.spongy":"spongy",
  "c.bulli":"bulliform cells",
  "c.leaf.mono":"isobilateral: stomata {u} above, {l} below",
  "c.leaf.dico":"dorsiventral: stomata {u} above, {l} below",
  "q5.coll":"Living cells with walls thickened at the corners support young stems and leaf stalks. Which tissue?",
  "q5.fibre":"Long, dead, narrow cells with thick lignified walls give strength (jute, coir). Which tissue?",
  "q5.sieve":"Living tubes with perforated end walls carry food; they have no nucleus when mature. Which element?",
  "q5.vessel":"Long dead tubes made of cells joined end to end carry water in angiosperms. Which element?",
  "q5.comp":"A small living cell next to a sieve tube controls it through pits and plasmodesmata. Which cell?",
  "q5.inter":"In grasses the stem grows at the bases of the internodes, even after mowing. Which meristem?",
  "s5a":"Living or dead? walls thin or thick? job: support, water, food or growth?",
  "s5.coll":"living, corner thickenings of pectin → collenchyma",
  "s5.fibre":"dead, lignified, long → sclerenchyma fibres",
  "s5.sieve":"food conduction, sieve plates → sieve tube element (phloem)",
  "s5.vessel":"water conduction, end walls lost → vessel (xylem)",
  "s5.comp":"keeps the sieve tube alive → companion cell (phloem)",
  "s5.inter":"meristem between mature tissues → intercalary meristem",
  "a5.coll":"collenchyma",
  "a5.fibre":"sclerenchyma (fibres)",
  "a5.sieve":"sieve tube element",
  "a5.vessel":"xylem vessel",
  "a5.comp":"companion cell",
  "a5.inter":"intercalary meristem",
  "q6":"A root cross-section shows {n} xylem bundles alternating with {n} phloem bundles. Dicot or monocot root?",
  "s6a":"Dicot roots have 2 to 4 xylem bundles; monocot roots have more than 6 (polyarch)",
  "s6.d":"{n} xylem bundles: few, arranged as arms",
  "s6.m":"{n} xylem bundles: many (polyarch), with a large pith",
  "a6.d":"dicot root",
  "a6.m":"monocot root",
  "q7":"A leaf has {u} stomata per mm² on its upper surface and {l} on its lower surface. Is it dorsiventral (dicot) or isobilateral (monocot)?",
  "s7a":"Dorsiventral leaves have far more stomata below; isobilateral leaves have about as many on both sides",
  "s7.dv":"many more below than above",
  "s7.iso":"about the same on both surfaces",
  "a7.dv":"dorsiventral (dicot)",
  "a7.iso":"isobilateral (monocot)",
  "name":"Anatomy of Flowering Plants: Tissues & Secondary Growth","short":"D ≈ 2 × rings × ring width",
  "fsub":"in dicot stems the vascular cambium adds one ring of wood each year; monocot stems have scattered bundles and no cambium",
  "idea":"Plant organs are built from meristems (dividing cells) and permanent tissues: parenchyma, collenchyma, sclerenchyma, and the conducting tissues xylem and phloem, arranged as epidermal, ground and vascular tissue systems. A dicot stem has a ring of open vascular bundles with cambium; a monocot stem has many scattered, closed bundles. In dicot trees the vascular cambium makes new xylem every year: a pale early (spring) wood and a dark late (autumn) wood form one annual ring. The cork cambium makes cork on the outside, forming the bark.",
  "p.yrs":"years of secondary growth (rings)","p.w":"ring width","p.cot":"cotyledons (1 = monocot, 2 = dicot)",
  "ex.rings":"🌳 Annual rings in a tree stump in the park","ex.stems":"🌽 Monocot vs dicot stem in the school lab","ex.celery":"🥬 Celery in coloured water in the kitchen","ex.cork":"🍾 Cork boards and bottle corks from bark",
  "mono":"monocot","dico":"dicot","yrs":"{n} years",
  "v.n":"annual rings","v.age":"age of the wood","v.wood":"wood added (radius)","v.D":"stem diameter","v.C":"circumference","v.vb":"vascular bundles","v.camb":"vascular cambium",
  "vb.mono":"many, scattered, closed","vb.dico":"in a ring, open","camb.no":"absent: no secondary growth","camb.yes":"present",
  "t1.sec":"{n} rings × {w} mm = {wood} cm of wood on each side, so the stem is about {D} cm across. Count the rings to get the age: about {n} years.",
  "t1.pri":"No secondary growth yet: the young dicot stem has one ring of vascular bundles with cambium between xylem and phloem. Move the years slider to grow wood.",
  "t1.mono":"A monocot stem (maize, grass, bamboo) has many scattered, closed vascular bundles and no cambium, so it makes no annual rings and does not get much thicker.",
  "t2.dico":"Each year the cambium makes wide, light early wood in spring (big vessels) and narrow, dark late wood in autumn (small vessels): together one annual ring. Old inner wood becomes dark heartwood; the outer sapwood still carries water.",
  "t2.mono":"Each bundle has xylem and phloem but no cambium between them (closed), and the bundles are surrounded by ground tissue with no clear cortex and pith.",
  "t3.rings":"Wide rings mean good years with plenty of rain; narrow rings mean drought. Reading tree rings (dendrochronology) tells the age of a tree and the climate of past years.",
  "t3.stems":"Under the microscope a sunflower (dicot) stem shows bundles in a ring with pith in the centre; a maize (monocot) stem shows bundles scattered all over, each looking like a small skull.",
  "t3.celery":"Put a celery stalk in red ink: after a few hours its xylem strands turn red. The red dots in the cross-section are vascular bundles that carry water up the stem.",
  "t3.cork":"Cork comes from the bark of the cork oak. The cork cambium (phellogen) makes layers of dead cork cells filled with suberin: light, waterproof and springy. Lenticels let air in.",
  "t4":"Ask: why does a coconut palm stay about the same thickness for years while a mango tree gets thicker? What does a narrow ring tell us about that year?",
  "c.set.rings":"Park: a tree stump","c.set.stems":"School lab: two stems","c.set.celery":"Kitchen: celery in red water","c.set.cork":"Factory: cork from bark",
  "c.scat":"scattered bundles, no cambium","c.ringvb":"bundles in a ring","c.camb":"cambium","c.cork":"cork (bark)","c.wood":"wood (xylem)",
  "c.yr":"year {n}: diameter {D} cm","c.monor":"monocot: no annual rings","c.form":"D ≈ 2 × ({n} × {w} mm) + young stem = {D} cm",
  "q1":"On the board: a stem with {n} annual rings of about {w} mm (cotyledons: {c}). How old is the wood, and about how wide is the stem?",
  "s1a":"one ring per year: about {n} years","s1.mono":"monocot: no cambium, no rings","s1.pri":"no rings yet: only primary growth",
  "a1":"about {a} years; about {D} cm across",
  "q2":"A tree trunk's wood is {D} cm across and the rings average {w} mm. About how old is the tree?",
  "s2a":"radius = {D} cm ÷ 2 = {r} mm","q3":"Each annual ring has {e} mm of early wood and {l} mm of late wood. How much wood (radius) do {n} years add?",
  "s3a":"one ring = {e} + {l} = {w} mm",
  "q4":"Red dye rises {v} cm per hour in the xylem of a celery stalk. How long does it take to rise {h} cm?",
  "s4a":"time = height ÷ speed","a4":"{x} hours"
 },
 es:{
   "sw.idea":"Un <b>tejido</b> vegetal es un grupo de células que hacen un mismo trabajo. Los tubos de <b>xilema</b> suben el agua; los de <b>floema</b> llevan el alimento. Las plantas son <b>dicotiledóneas</b> (dos hojas en la semilla, como el mango) o <b>monocotiledóneas</b> (una hoja en la semilla, como el maíz y la hierba).","sw.ex_root":"En una granja arrancas una plántula de garbanzo (una dicotiledónea) y una de maíz (una monocotiledónea) y miras un corte fino de la raíz.","sw.ex_leaf":"En el huerto de la escuela comparas una hoja de mango (una dicotiledónea) y una hoja de hierba (una monocotiledónea) y miras un corte fino.","sw.rootMono":"Esta <b>raíz de monocotiledónea</b> (maíz) tiene unos 10 haces de xilema (rojo) en un anillo, con floema (azul) entre ellos y un centro grande y blando (médula).","sw.rootDico":"Esta <b>raíz de dicotiledónea</b> (garbanzo) tiene 4 brazos de xilema (rojo) en forma de estrella, con floema (azul) entre ellos. Un anillo de células (endodermis) protege el centro.","sw.leafMono":"Esta <b>hoja de monocotiledónea</b> (hierba) se ve igual por los dos lados. Tiene poros (<b>estomas</b>) en ambos: 4 arriba y 4 abajo.","sw.leafDico":"Esta <b>hoja de dicotiledónea</b> (mango) tiene arriba células altas y apretadas (empalizada) para captar la luz, y abajo células sueltas (esponjoso). La mayoría de los poros (<b>estomas</b>) están debajo: 1 arriba, 4 abajo.","sw.rootWater":"Los pelos de la raíz, en la piel, absorben agua. El agua cruza la raíz hasta el xilema y sube por la planta.","sw.leafPores":"Los poros se abren para dejar entrar aire para fabricar alimento y dejar salir vapor de agua.","sw.tryRL":"Pruébalo: cambia la opción \"1 / 2\" (monocotiledónea / dicotiledónea) y compara los dos cortes.","sw.ex_rings":"En el parque cuentas los anillos de un tocón.","sw.ex_stems":"En el laboratorio de la escuela comparas al microscopio un tallo de maíz y uno de girasol.","sw.ex_celery":"En la cocina, un tallo de apio está metido en agua roja.","sw.ex_cork":"Los tablones de corcho y los tapones de botella se hacen con corteza de árbol.","sw.here":"Aquí: {n} anillos, cada uno de {w} mm (milímetros) de ancho.","sw.camb":"En las dicotiledóneas, una capa fina que crece, el <b>cámbium</b>, añade un anillo nuevo de madera cada año.","sw.monoStem":"Este es un tallo de <b>monocotiledónea</b>: sus tubos de agua están repartidos por todas partes y no hay cámbium, así que <b>no forma anillos</b> y casi no engorda.","sw.young":"Aún no hay anillos (0 años): un tallo joven de dicotiledónea tiene un anillo de tubos de agua, con cámbium entre el xilema y el floema.","sw.wood":"Madera añadida a cada lado: {n} × {w} = {wood} mm. De lado a lado del tallo: 2 × {wood} + {r0} (el tallo joven) = {D} mm = <b>{cm} cm</b>.","sw.age":"Cada anillo es un año, así que la madera tiene unos <b>{n} años</b>. Anillos anchos indican años lluviosos; anillos estrechos, años secos.","sw.x_stems":"Los haces del girasol están en un anillo; los del maíz están dispersos.","sw.x_celery":"Los puntos rojos de un tallo cortado son los tubos de xilema que subieron el agua de color.","sw.x_cork":"Una segunda capa que crece en la corteza fabrica el corcho: células muertas, ligeras e impermeables.","sw.tryMono":"Pruébalo: cambia la opción a 2 (dicotiledónea) y mueve el control de años para que crezcan anillos.","sw.tryDico":"Pruébalo: arrastra el control de años y mira cómo crecen los anillos y la etiqueta del diámetro.",
  "g1t1":"Visión de 9.º: el tejido meristemático se divide sin parar y hace crecer la planta: meristemo apical en las puntas de raíz y tallo (longitud), meristemo lateral o cámbium (grosor), meristemo intercalar en la base de hojas y nudos. Sus células luego forman tejidos permanentes.","g1t2":"Tejidos permanentes: el parénquima almacena alimento, el colénquima da soporte flexible (pecíolos), el esclerénquima es duro y muerto (fibra del coco); la epidermis y el corcho protegen; el xilema sube agua y minerales, el floema lleva alimento.","g1q":"¿Qué tejido vegetal? {x}","g1i.tip":"células de la punta de la raíz que se dividen sin parar","g1i.husk":"fibras duras de la cáscara del coco","g1i.stalk":"soporte flexible de un pecíolo","g1i.wat":"tubos que suben agua por el tallo","g1i.food":"tubos que llevan azúcar a los frutos","g1i.cork":"capa externa muerta de la corteza","g1s1":"Crece y se divide → meristemo; ya especializado → tejido permanente","g1s2":"Relaciona la función: almacenar, sostener, proteger o transportar","g1a.tip":"meristemo apical","g1a.husk":"esclerénquima","g1a.stalk":"colénquima","g1a.wat":"xilema","g1a.food":"floema","g1a.cork":"corcho (tejido protector)",
  "ex.root":"🌱 Raíces de garbanzo y maíz en la granja",
  "ex.leaf":"🍃 Hoja de mango y hoja de pasto en el huerto escolar",
  "c.set.root":"Granja: dos plántulas",
  "c.set.leaf":"Huerto escolar: dos hojas",
  "t1.root.dico":"Raíz de dicotiledónea (garbanzo, frijol): de 2 a 4 brazos de xilema alternan con el floema (haces radiales), protoxilema hacia fuera (exarco); endodermis con bandas de Caspary, periciclo por dentro, poca o ninguna médula. Más tarde se forma cámbium, así que estas raíces pueden tener crecimiento secundario.",
  "t1.root.mono":"Raíz de monocotiledónea (maíz, cebolla): más de seis haces de xilema (poliarca) alternan con el floema, una médula grande en el centro y sin crecimiento secundario. La endodermis y el periciclo son como en la raíz de dicotiledónea.",
  "t1.leaf.dico":"La hoja de dicotiledónea (mango, girasol) es dorsiventral: células en empalizada alargadas bajo la epidermis superior y células esponjosas sueltas con espacios de aire sobre la inferior; la mayoría de estomas están en el envés. Los nervios son haces vasculares con vaina.",
  "t1.leaf.mono":"La hoja de monocotiledónea (pasto, maíz) es isobilateral: el mesófilo no se divide en empalizada y esponjoso, hay estomas en ambas caras, y grandes células buliformes en la epidermis superior permiten que la hoja se enrolle al perder agua.",
  "t3.root":"Arranca una plántula de garbanzo y una de maíz: el garbanzo tiene una raíz pivotante principal, el maíz un manojo de raíces fasciculadas. En corte, los pelos radicales de la epidermis absorben agua, que cruza la corteza y la endodermis hasta el xilema.",
  "t3.leaf":"Mira una hoja de mango y una de pasto a contraluz: el mango tiene el haz más oscuro (empalizada), el pasto se ve igual por ambas caras. Despega la piel del envés de una hoja para ver muchos estomas al microscopio.",
  "t5":"Tejidos: los meristemos se dividen (apicales en las puntas de raíz y tallo, intercalares en los nudos de los pastos, laterales: cámbium vascular y felógeno). Los tejidos permanentes son simples (parénquima; colénquima con engrosamientos en las esquinas; esclerénquima: fibras y esclereidas) o complejos: xilema (traqueidas, vasos, fibras y parénquima del xilema) y floema (tubos cribosos, células acompañantes, parénquima y fibras del floema).",
  "t6":"Tres sistemas de tejidos: epidérmico (epidermis, cutícula, estomas con células oclusivas arriñonadas o en forma de pesa en los pastos, pelos), fundamental (corteza, periciclo, médula, mesófilo) y vascular (xilema + floema; haces abiertos con cámbium en tallos de dicotiledóneas, cerrados en monocotiledóneas; radiales en raíces, colaterales en tallos y hojas).",
  "t7":"Crecimiento secundario anómalo: en algunas plantas el engrosamiento es inusual. Monocotiledóneas como Dracaena y algunas palmeras no tienen cámbium normal pero forman un cámbium secundario fuera de los haces y engrosan; la remolacha forma anillos extra de cámbium, que se ven como anillos al cortarla.",
  "c.xyl":"xilema",
  "c.endo":"endodermis",
  "c.cortex":"corteza",
  "c.hairs":"pelos radicales",
  "c.root.mono":"raíz de monocotiledónea: {n} haces de xilema, médula grande",
  "c.root.dico":"raíz de dicotiledónea: {n} brazos de xilema, radial",
  "c.upper":"epidermis superior",
  "c.lower":"epidermis inferior",
  "c.pal":"empalizada",
  "c.spongy":"esponjoso",
  "c.bulli":"células buliformes",
  "c.leaf.mono":"isobilateral: estomas {u} arriba, {l} abajo",
  "c.leaf.dico":"dorsiventral: estomas {u} arriba, {l} abajo",
  "q5.coll":"Células vivas con paredes engrosadas en las esquinas sostienen tallos jóvenes y pecíolos. ¿Qué tejido?",
  "q5.fibre":"Células largas, muertas y estrechas con paredes gruesas lignificadas dan resistencia (yute, fibra de coco). ¿Qué tejido?",
  "q5.sieve":"Tubos vivos con paredes terminales perforadas transportan alimento; maduros no tienen núcleo. ¿Qué elemento?",
  "q5.vessel":"Tubos largos y muertos de células unidas por los extremos llevan agua en las angiospermas. ¿Qué elemento?",
  "q5.comp":"Una pequeña célula viva junto a un tubo criboso lo controla por punteaduras y plasmodesmos. ¿Qué célula?",
  "q5.inter":"En los pastos el tallo crece en la base de los entrenudos, incluso después de segarlo. ¿Qué meristemo?",
  "s5a":"¿Vivo o muerto? ¿paredes finas o gruesas? ¿función: sostén, agua, alimento o crecimiento?",
  "s5.coll":"vivo, engrosamientos de pectina en las esquinas → colénquima",
  "s5.fibre":"muerto, lignificado, largo → fibras de esclerénquima",
  "s5.sieve":"conduce alimento, placas cribosas → elemento de tubo criboso (floema)",
  "s5.vessel":"conduce agua, sin paredes terminales → vaso (xilema)",
  "s5.comp":"mantiene vivo el tubo criboso → célula acompañante (floema)",
  "s5.inter":"meristemo entre tejidos maduros → meristemo intercalar",
  "a5.coll":"colénquima",
  "a5.fibre":"esclerénquima (fibras)",
  "a5.sieve":"elemento de tubo criboso",
  "a5.vessel":"vaso del xilema",
  "a5.comp":"célula acompañante",
  "a5.inter":"meristemo intercalar",
  "q6":"Un corte de raíz muestra {n} haces de xilema que alternan con {n} de floema. ¿Raíz de dicotiledónea o de monocotiledónea?",
  "s6a":"Las raíces de dicotiledóneas tienen de 2 a 4 haces de xilema; las de monocotiledóneas, más de 6 (poliarcas)",
  "s6.d":"{n} haces de xilema: pocos, en brazos",
  "s6.m":"{n} haces de xilema: muchos (poliarca), con médula grande",
  "a6.d":"raíz de dicotiledónea",
  "a6.m":"raíz de monocotiledónea",
  "q7":"Una hoja tiene {u} estomas por mm² en el haz y {l} en el envés. ¿Es dorsiventral (dicotiledónea) o isobilateral (monocotiledónea)?",
  "s7a":"Las hojas dorsiventrales tienen muchos más estomas abajo; las isobilaterales, casi los mismos en ambas caras",
  "s7.dv":"muchos más abajo que arriba",
  "s7.iso":"casi igual en ambas caras",
  "a7.dv":"dorsiventral (dicotiledónea)",
  "a7.iso":"isobilateral (monocotiledónea)",
  "name":"Anatomía de las plantas con flor: tejidos y crecimiento secundario","short":"D ≈ 2 × anillos × ancho de anillo",
  "fsub":"en tallos de dicotiledónea el cámbium vascular añade un anillo de madera cada año; las monocotiledóneas tienen haces dispersos y no tienen cámbium",
  "idea":"Los órganos de la planta se forman a partir de meristemos (células que se dividen) y tejidos permanentes: parénquima, colénquima, esclerénquima y los tejidos conductores xilema y floema, ordenados en sistemas dérmico, fundamental y vascular. Un tallo de dicotiledónea tiene un anillo de haces vasculares abiertos con cámbium; uno de monocotiledónea tiene muchos haces cerrados y dispersos. En los árboles el cámbium vascular forma xilema nuevo cada año: madera temprana clara (primavera) y madera tardía oscura (otoño) forman un anillo anual. El felógeno forma corcho por fuera: la corteza.",
  "p.yrs":"años de crecimiento secundario (anillos)","p.w":"ancho de anillo","p.cot":"cotiledones (1 = monocotiledónea, 2 = dicotiledónea)",
  "ex.rings":"🌳 Anillos anuales en un tocón del parque","ex.stems":"🌽 Tallo de monocotiledónea y de dicotiledónea en el laboratorio","ex.celery":"🥬 Apio en agua coloreada en la cocina","ex.cork":"🍾 Tableros y tapones de corcho de la corteza",
  "mono":"monocotiledónea","dico":"dicotiledónea","yrs":"{n} años",
  "v.n":"anillos anuales","v.age":"edad de la madera","v.wood":"madera añadida (radio)","v.D":"diámetro del tallo","v.C":"circunferencia","v.vb":"haces vasculares","v.camb":"cámbium vascular",
  "vb.mono":"muchos, dispersos, cerrados","vb.dico":"en anillo, abiertos","camb.no":"no hay: sin crecimiento secundario","camb.yes":"presente",
  "t1.sec":"{n} anillos × {w} mm = {wood} cm de madera a cada lado, así que el tallo mide unos {D} cm. Cuenta los anillos para saber la edad: unos {n} años.",
  "t1.pri":"Aún no hay crecimiento secundario: el tallo joven tiene un anillo de haces vasculares con cámbium entre xilema y floema. Mueve los años para que crezca la madera.",
  "t1.mono":"Un tallo de monocotiledónea (maíz, pasto, bambú) tiene muchos haces cerrados y dispersos y no tiene cámbium: no forma anillos anuales y casi no engorda.",
  "t2.dico":"Cada año el cámbium forma en primavera madera temprana ancha y clara (vasos grandes) y en otoño madera tardía estrecha y oscura (vasos pequeños): juntas, un anillo. La madera vieja del centro se vuelve duramen oscuro; la albura externa aún lleva agua.",
  "t2.mono":"Cada haz tiene xilema y floema pero no cámbium entre ellos (cerrado), y los haces están rodeados de tejido fundamental sin corteza ni médula claras.",
  "t3.rings":"Anillos anchos indican años buenos con mucha lluvia; estrechos, sequía. Leer los anillos (dendrocronología) da la edad del árbol y el clima de años pasados.",
  "t3.stems":"Al microscopio, el tallo del girasol (dicotiledónea) muestra haces en anillo y médula en el centro; el del maíz (monocotiledónea) muestra haces dispersos, cada uno como una pequeña calavera.",
  "t3.celery":"Pon un tallo de apio en tinta roja: en unas horas sus hebras de xilema se vuelven rojas. Los puntos rojos del corte son haces vasculares que suben el agua.",
  "t3.cork":"El corcho viene de la corteza del alcornoque. El felógeno forma capas de células muertas con suberina: ligeras, impermeables y elásticas. Las lenticelas dejan pasar el aire.",
  "t4":"Pregunta: ¿por qué un cocotero mantiene casi el mismo grosor durante años y un mango engorda? ¿Qué nos dice un anillo estrecho sobre ese año?",
  "c.set.rings":"Parque: un tocón","c.set.stems":"Laboratorio: dos tallos","c.set.celery":"Cocina: apio en agua roja","c.set.cork":"Fábrica: corcho de corteza",
  "c.scat":"haces dispersos, sin cámbium","c.ringvb":"haces en anillo","c.camb":"cámbium","c.cork":"corcho (corteza)","c.wood":"madera (xilema)",
  "c.yr":"año {n}: diámetro {D} cm","c.monor":"monocotiledónea: sin anillos","c.form":"D ≈ 2 × ({n} × {w} mm) + tallo joven = {D} cm",
  "q1":"En la pizarra: un tallo con {n} anillos anuales de unos {w} mm (cotiledones: {c}). ¿Qué edad tiene la madera y qué ancho tiene el tallo?",
  "s1a":"un anillo por año: unos {n} años","s1.mono":"monocotiledónea: sin cámbium, sin anillos","s1.pri":"aún sin anillos: solo crecimiento primario",
  "a1":"unos {a} años; unos {D} cm de ancho",
  "q2":"La madera de un tronco mide {D} cm de ancho y los anillos miden en promedio {w} mm. ¿Qué edad tiene el árbol?",
  "s2a":"radio = {D} cm ÷ 2 = {r} mm","q3":"Cada anillo tiene {e} mm de madera temprana y {l} mm de madera tardía. ¿Cuánta madera (radio) añaden {n} años?",
  "s3a":"un anillo = {e} + {l} = {w} mm",
  "q4":"La tinta roja sube {v} cm por hora por el xilema del apio. ¿Cuánto tarda en subir {h} cm?",
  "s4a":"tiempo = altura ÷ velocidad","a4":"{x} horas"
 },
 hi:{
   "sw.idea":"पादप <b>ऊतक</b> कोशिकाओं का ऐसा समूह है जो एक ही काम करता है। <b>ज़ाइलम</b> नलियाँ पानी ऊपर ले जाती हैं; <b>फ्लोएम</b> नलियाँ भोजन ले जाती हैं। पौधे <b>द्विबीजपत्री</b> (दो बीजपत्र, जैसे आम) या <b>एकबीजपत्री</b> (एक बीजपत्र, जैसे मक्का और घास) होते हैं।","sw.ex_root":"खेत पर तुम चने का एक पौधा (द्विबीजपत्री) और मक्के का एक पौधा (एकबीजपत्री) उखाड़ते हो और जड़ की एक पतली काट देखते हो।","sw.ex_leaf":"स्कूल के बगीचे में तुम आम की पत्ती (द्विबीजपत्री) और घास की पत्ती (एकबीजपत्री) की तुलना करते हो और एक पतली काट देखते हो।","sw.rootMono":"इस <b>एकबीजपत्री जड़</b> (मक्का) में लगभग 10 ज़ाइलम बंडल (लाल) एक घेरे में हैं, उनके बीच फ्लोएम (नीला) और बीच में बड़ा मुलायम भाग (मज्जा) है।","sw.rootDico":"इस <b>द्विबीजपत्री जड़</b> (चना) में ज़ाइलम की 4 भुजाएँ (लाल) तारे जैसी हैं, उनके बीच फ्लोएम (नीला) है। कोशिकाओं का एक घेरा (अंतस्त्वचा) बीच के भाग की रक्षा करता है।","sw.leafMono":"यह <b>एकबीजपत्री पत्ती</b> (घास) दोनों ओर एक-सी दिखती है। इसके दोनों ओर छिद्र (<b>रंध्र</b>) हैं: 4 ऊपर और 4 नीचे।","sw.leafDico":"इस <b>द्विबीजपत्री पत्ती</b> (आम) में ऊपर प्रकाश पकड़ने के लिए लंबी, सटी कोशिकाएँ (खंभ ऊतक) और नीचे ढीली कोशिकाएँ (स्पंजी) हैं। ज़्यादातर छिद्र (<b>रंध्र</b>) नीचे हैं: 1 ऊपर, 4 नीचे।","sw.rootWater":"त्वचा पर मूलरोम पानी सोखते हैं। पानी जड़ को पार करके ज़ाइलम तक पहुँचता है और पौधे में ऊपर जाता है।","sw.leafPores":"छिद्र खुलकर भोजन बनाने के लिए हवा अंदर आने देते हैं और जलवाष्प बाहर जाने देते हैं।","sw.tryRL":"करके देखो: \"1 / 2\" विकल्प (एकबीजपत्री / द्विबीजपत्री) बदलो और दोनों काटों की तुलना करो।","sw.ex_rings":"पार्क में तुम एक पेड़ के ठूँठ पर वलय गिनते हो।","sw.ex_stems":"स्कूल की प्रयोगशाला में तुम सूक्ष्मदर्शी से मक्के और सूरजमुखी के तने की तुलना करते हो।","sw.ex_celery":"रसोई में अजवाइन (सेलरी) का एक डंठल लाल पानी में खड़ा है।","sw.ex_cork":"कॉर्क बोर्ड और बोतल के कॉर्क पेड़ की छाल से बनते हैं।","sw.here":"यहाँ: {n} वलय, हर एक {w} mm (मिलीमीटर) चौड़ा।","sw.camb":"द्विबीजपत्रियों में एक पतली बढ़ने वाली परत, <b>एधा</b>, हर साल लकड़ी का एक नया वलय जोड़ती है।","sw.monoStem":"यह <b>एकबीजपत्री</b> तना है: इसकी पानी की नलियाँ हर जगह बिखरी हैं और एधा नहीं है, इसलिए इसमें <b>कोई वलय नहीं</b> बनता और यह मुश्किल से मोटा होता है।","sw.young":"अभी कोई वलय नहीं (0 वर्ष): द्विबीजपत्री के नए तने में पानी की नलियों का एक घेरा होता है, जिसमें ज़ाइलम और फ्लोएम के बीच एधा होती है।","sw.wood":"हर ओर जुड़ी लकड़ी: {n} × {w} = {wood} mm। तने के आर-पार: 2 × {wood} + {r0} (नया तना) = {D} mm = <b>{cm} cm</b>।","sw.age":"हर वलय एक वर्ष है, इसलिए लकड़ी लगभग <b>{n} वर्ष</b> पुरानी है। चौड़े वलय मतलब बरसात वाले वर्ष; पतले वलय मतलब सूखे वर्ष।","sw.x_stems":"सूरजमुखी के बंडल एक घेरे में होते हैं; मक्के के बंडल बिखरे होते हैं।","sw.x_celery":"कटे डंठल में लाल बिंदु वे ज़ाइलम नलियाँ हैं जो रंगीन पानी ऊपर ले गईं।","sw.x_cork":"छाल में एक दूसरी बढ़ने वाली परत कॉर्क बनाती है: मृत, हल्की, जलरोधी कोशिकाएँ।","sw.tryMono":"करके देखो: विकल्प 2 (द्विबीजपत्री) पर बदलो और वलय उगाने के लिए वर्षों का स्लाइडर खिसकाओ।","sw.tryDico":"करके देखो: वर्षों का स्लाइडर खींचो और वलयों तथा व्यास के लेबल को बढ़ते देखो।",
  "g1t1":"कक्षा 9 की दृष्टि: विभज्योतक ऊतक लगातार विभाजित होकर पौधे को बढ़ाता है: जड़ और तने के सिरों पर शीर्षस्थ विभज्योतक (लंबाई), पार्श्व विभज्योतक या एधा (मोटाई), पत्तियों के आधार और पर्वसंधियों पर अंतर्वेशी विभज्योतक। इसकी कोशिकाएँ बाद में स्थायी ऊतक बनती हैं।","g1t2":"स्थायी ऊतक: मृदूतक भोजन जमा करता है, स्थूलकोण ऊतक लचीला सहारा देता है (पर्णवृंत), दृढ़ोतक कठोर और मृत होता है (नारियल का रेशा); बाह्यत्वचा और कॉर्क रक्षा करते हैं; ज़ाइलम पानी और खनिज ऊपर ले जाता है, फ्लोएम भोजन।","g1q":"कौन-सा पादप ऊतक? {x}","g1i.tip":"जड़ के सिरे की लगातार विभाजित होती कोशिकाएँ","g1i.husk":"नारियल के छिलके के कठोर रेशे","g1i.stalk":"पर्णवृंत का लचीला सहारा","g1i.wat":"तने में पानी ऊपर ले जाने वाली नलियाँ","g1i.food":"फलों तक शर्करा ले जाने वाली नलियाँ","g1i.cork":"छाल की मृत बाहरी परत","g1s1":"बढ़ता और विभाजित होता → विभज्योतक; विशेषीकृत → स्थायी ऊतक","g1s2":"काम मिलाओ: भंडारण, सहारा, रक्षा या परिवहन","g1a.tip":"शीर्षस्थ विभज्योतक","g1a.husk":"दृढ़ोतक","g1a.stalk":"स्थूलकोण ऊतक","g1a.wat":"ज़ाइलम","g1a.food":"फ्लोएम","g1a.cork":"कॉर्क (रक्षी ऊतक)",
  "ex.root":"🌱 खेत में चने और मक्का की जड़ें",
  "ex.leaf":"🍃 विद्यालय बगीचे में आम की पत्ती और घास",
  "c.set.root":"खेत: दो नवोद्भिद",
  "c.set.leaf":"विद्यालय बगीचा: दो पत्तियाँ",
  "t1.root.dico":"द्विबीजपत्री जड़ (चना, सेम): 2 से 4 जाइलम भुजाएँ फ्लोएम के साथ एकांतर में (अरीय बंडल), आदिदारु बाहर की ओर (बाह्यादिदारुक); कैस्पेरी पट्टियों वाली अंतस्त्वचा, उसके भीतर परिरंभ, मज्जा कम या नहीं। बाद में एधा बनती है, इसलिए द्विबीजपत्री जड़ों में द्वितीयक वृद्धि हो सकती है।",
  "t1.root.mono":"एकबीजपत्री जड़ (मक्का, प्याज़): छह से अधिक जाइलम बंडल (बहुआदिदारुक) फ्लोएम के साथ एकांतर में, बीच में बड़ी मज्जा, और द्वितीयक वृद्धि नहीं। अंतस्त्वचा और परिरंभ द्विबीजपत्री जड़ जैसे ही हैं।",
  "t1.leaf.dico":"द्विबीजपत्री पत्ती (आम, सूरजमुखी) पृष्ठाधारी है: ऊपरी बाह्यत्वचा के नीचे लंबी खंभ ऊतक कोशिकाएँ और निचली के ऊपर वायु-अवकाश वाली ढीली स्पंजी कोशिकाएँ; अधिकतर रंध्र निचली सतह पर। शिराएँ पूलाच्छद वाले संवहन बंडल हैं।",
  "t1.leaf.mono":"एकबीजपत्री पत्ती (घास, मक्का) समद्विपार्श्विक है: पर्णमध्योतक खंभ और स्पंजी में बँटा नहीं, रंध्र दोनों सतहों पर, और ऊपरी बाह्यत्वचा की बड़ी आवर्ध त्वक् कोशिकाएँ जल घटने पर पत्ती को मोड़ देती हैं।",
  "t3.root":"चने और मक्का का एक-एक नवोद्भिद उखाड़िए: चने में एक मुख्य मूसला जड़, मक्का में झकड़ा जड़ों का गुच्छा। काट में बाह्यत्वचा के मूलरोम जल सोखते हैं, जो वल्कुट और अंतस्त्वचा पार कर जाइलम तक जाता है।",
  "t3.leaf":"आम की पत्ती और घास को प्रकाश की ओर रखिए: आम की ऊपरी सतह गहरी (खंभ ऊतक), घास दोनों ओर एक जैसी। पत्ती की निचली झिल्ली उतारकर सूक्ष्मदर्शी में बहुत से रंध्र देखिए।",
  "t5":"ऊतक: विभज्योतक विभाजित होते हैं (जड़ और प्ररोह के सिरों पर शीर्षस्थ, घास की पर्वसंधियों पर अंतर्विष्ट, पार्श्व: संवहन एधा और कॉर्क एधा)। स्थायी ऊतक सरल (मृदूतक; कोनों पर मोटे स्थूलकोण ऊतक; दृढ़ोतक: रेशे और दृढ़कोशिकाएँ) या जटिल हैं: जाइलम (वाहिनिकाएँ, वाहिकाएँ, जाइलम रेशे और मृदूतक) और फ्लोएम (चालनी नलिकाएँ, सहकोशिकाएँ, फ्लोएम मृदूतक और रेशे)।",
  "t6":"तीन ऊतक तंत्र: बाह्यत्वचीय (बाह्यत्वचा, उपत्वचा, सेम जैसी या घास में डंबल जैसी द्वार कोशिकाओं वाले रंध्र, रोम), भरण (वल्कुट, परिरंभ, मज्जा, पर्णमध्योतक) और संवहन (जाइलम + फ्लोएम; द्विबीजपत्री तनों में एधा वाले खुले बंडल, एकबीजपत्री में बंद; जड़ों में अरीय, तनों और पत्तियों में संयुक्त)।",
  "t7":"असंगत द्वितीयक वृद्धि: कुछ पौधों में मोटाई असामान्य ढंग से बढ़ती है। ड्रेसीना और कुछ ताड़ जैसे एकबीजपत्री में सामान्य एधा नहीं होती पर बंडलों के बाहर द्वितीयक एधा बनकर तना मोटा होता है; चुकंदर में अतिरिक्त एधा वलय बनते हैं, जो काटने पर छल्लों जैसे दिखते हैं।",
  "c.xyl":"जाइलम",
  "c.endo":"अंतस्त्वचा",
  "c.cortex":"वल्कुट",
  "c.hairs":"मूलरोम",
  "c.root.mono":"एकबीजपत्री जड़: {n} जाइलम बंडल, बड़ी मज्जा",
  "c.root.dico":"द्विबीजपत्री जड़: {n} जाइलम भुजाएँ, अरीय",
  "c.upper":"ऊपरी बाह्यत्वचा",
  "c.lower":"निचली बाह्यत्वचा",
  "c.pal":"खंभ ऊतक",
  "c.spongy":"स्पंजी",
  "c.bulli":"आवर्ध त्वक् कोशिकाएँ",
  "c.leaf.mono":"समद्विपार्श्विक: रंध्र ऊपर {u}, नीचे {l}",
  "c.leaf.dico":"पृष्ठाधारी: रंध्र ऊपर {u}, नीचे {l}",
  "q5.coll":"कोनों पर मोटी भित्ति वाली जीवित कोशिकाएँ नए तनों और पर्णवृंतों को सहारा देती हैं। कौन-सा ऊतक?",
  "q5.fibre":"मोटी लिग्निनयुक्त भित्ति वाली लंबी, मृत, पतली कोशिकाएँ मज़बूती देती हैं (जूट, नारियल रेशा)। कौन-सा ऊतक?",
  "q5.sieve":"छिद्रित अंत-भित्ति वाली जीवित नलिकाएँ भोजन ले जाती हैं; परिपक्व होने पर केंद्रक नहीं। कौन-सा तत्व?",
  "q5.vessel":"सिरों से जुड़ी कोशिकाओं की लंबी मृत नलिकाएँ आवृतबीजियों में जल ले जाती हैं। कौन-सा तत्व?",
  "q5.comp":"चालनी नलिका के पास की छोटी जीवित कोशिका गर्तों और जीवद्रव्य तंतुओं से उसे नियंत्रित करती है। कौन-सी कोशिका?",
  "q5.inter":"घास का तना पर्वों के आधार पर बढ़ता है, कटाई के बाद भी। कौन-सा विभज्योतक?",
  "s5a":"जीवित या मृत? भित्ति पतली या मोटी? काम: सहारा, जल, भोजन या वृद्धि?",
  "s5.coll":"जीवित, कोनों पर पेक्टिन से मोटाई → स्थूलकोण ऊतक",
  "s5.fibre":"मृत, लिग्निनयुक्त, लंबी → दृढ़ोतक रेशे",
  "s5.sieve":"भोजन संवहन, चालनी पट्टिका → चालनी नलिका तत्व (फ्लोएम)",
  "s5.vessel":"जल संवहन, अंत-भित्ति नहीं → वाहिका (जाइलम)",
  "s5.comp":"चालनी नलिका को जीवित रखती है → सहकोशिका (फ्लोएम)",
  "s5.inter":"परिपक्व ऊतकों के बीच विभज्योतक → अंतर्विष्ट विभज्योतक",
  "a5.coll":"स्थूलकोण ऊतक",
  "a5.fibre":"दृढ़ोतक (रेशे)",
  "a5.sieve":"चालनी नलिका तत्व",
  "a5.vessel":"जाइलम वाहिका",
  "a5.comp":"सहकोशिका",
  "a5.inter":"अंतर्विष्ट विभज्योतक",
  "q6":"जड़ की अनुप्रस्थ काट में {n} जाइलम बंडल {n} फ्लोएम बंडलों के साथ एकांतर में हैं। द्विबीजपत्री या एकबीजपत्री जड़?",
  "s6a":"द्विबीजपत्री जड़ों में 2 से 4 जाइलम बंडल; एकबीजपत्री में 6 से अधिक (बहुआदिदारुक)",
  "s6.d":"{n} जाइलम बंडल: कम, भुजाओं जैसे",
  "s6.m":"{n} जाइलम बंडल: अनेक (बहुआदिदारुक), बड़ी मज्जा के साथ",
  "a6.d":"द्विबीजपत्री जड़",
  "a6.m":"एकबीजपत्री जड़",
  "q7":"एक पत्ती की ऊपरी सतह पर प्रति mm² {u} रंध्र और निचली पर {l} हैं। यह पृष्ठाधारी (द्विबीजपत्री) है या समद्विपार्श्विक (एकबीजपत्री)?",
  "s7a":"पृष्ठाधारी पत्तियों में नीचे बहुत अधिक रंध्र; समद्विपार्श्विक में दोनों ओर लगभग बराबर",
  "s7.dv":"ऊपर से नीचे बहुत अधिक",
  "s7.iso":"दोनों सतहों पर लगभग बराबर",
  "a7.dv":"पृष्ठाधारी (द्विबीजपत्री)",
  "a7.iso":"समद्विपार्श्विक (एकबीजपत्री)",
  "name":"पुष्पी पादपों का शारीर: ऊतक और द्वितीयक वृद्धि","short":"D ≈ 2 × वलय × वलय की चौड़ाई",
  "fsub":"द्विबीजपत्री तने में संवहन एधा हर वर्ष काष्ठ का एक वलय जोड़ती है; एकबीजपत्री तने में बिखरे बंडल होते हैं और एधा नहीं होती",
  "idea":"पादप अंग विभज्योतक (विभाजित होती कोशिकाएँ) और स्थायी ऊतकों से बनते हैं: मृदूतक, स्थूलकोण ऊतक, दृढ़ ऊतक, और संवहन ऊतक जाइलम व फ्लोएम, जो बाह्यत्वचीय, भरण और संवहन ऊतक तंत्र में व्यवस्थित हैं। द्विबीजपत्री तने में एधा वाले खुले संवहन बंडल वलय में होते हैं; एकबीजपत्री तने में अनेक बिखरे, बंद बंडल। द्विबीजपत्री पेड़ों में संवहन एधा हर वर्ष नया जाइलम बनाती है: हल्का बसंत काष्ठ और गहरा शरद काष्ठ मिलकर एक वार्षिक वलय बनाते हैं। कॉर्क एधा बाहर कॉर्क बनाती है, जिससे छाल बनती है।",
  "p.yrs":"द्वितीयक वृद्धि के वर्ष (वलय)","p.w":"वलय की चौड़ाई","p.cot":"बीजपत्र (1 = एकबीजपत्री, 2 = द्विबीजपत्री)",
  "ex.rings":"🌳 पार्क में कटे पेड़ के ठूँठ में वार्षिक वलय","ex.stems":"🌽 प्रयोगशाला में एकबीजपत्री और द्विबीजपत्री तना","ex.celery":"🥬 रसोई में रंगीन पानी में सेलरी","ex.cork":"🍾 छाल से बने कॉर्क बोर्ड और ढक्कन",
  "mono":"एकबीजपत्री","dico":"द्विबीजपत्री","yrs":"{n} वर्ष",
  "v.n":"वार्षिक वलय","v.age":"काष्ठ की आयु","v.wood":"जुड़ा काष्ठ (त्रिज्या)","v.D":"तने का व्यास","v.C":"परिधि","v.vb":"संवहन बंडल","v.camb":"संवहन एधा",
  "vb.mono":"अनेक, बिखरे, बंद","vb.dico":"वलय में, खुले","camb.no":"नहीं: द्वितीयक वृद्धि नहीं","camb.yes":"उपस्थित",
  "t1.sec":"{n} वलय × {w} mm = हर ओर {wood} cm काष्ठ, इसलिए तना लगभग {D} cm चौड़ा है। वलय गिनकर आयु मिलती है: लगभग {n} वर्ष।",
  "t1.pri":"अभी द्वितीयक वृद्धि नहीं: नए द्विबीजपत्री तने में संवहन बंडलों का एक वलय है, जाइलम और फ्लोएम के बीच एधा। काष्ठ बढ़ाने के लिए वर्ष का स्लाइडर बढ़ाइए।",
  "t1.mono":"एकबीजपत्री तने (मक्का, घास, बाँस) में अनेक बिखरे, बंद संवहन बंडल होते हैं और एधा नहीं होती, इसलिए वार्षिक वलय नहीं बनते और तना बहुत मोटा नहीं होता।",
  "t2.dico":"हर वर्ष एधा बसंत में चौड़ा, हल्का बसंत काष्ठ (बड़ी वाहिकाएँ) और शरद में पतला, गहरा शरद काष्ठ (छोटी वाहिकाएँ) बनाती है: दोनों मिलकर एक वार्षिक वलय। पुराना भीतरी काष्ठ गहरा अंतःकाष्ठ बनता है; बाहरी रसकाष्ठ अभी भी पानी ले जाता है।",
  "t2.mono":"हर बंडल में जाइलम और फ्लोएम है पर बीच में एधा नहीं (बंद), और बंडल भरण ऊतक से घिरे हैं, जिसमें वल्कुट और मज्जा साफ़ अलग नहीं।",
  "t3.rings":"चौड़े वलय अच्छी वर्षा वाले वर्ष बताते हैं; पतले वलय सूखा। वृक्ष वलयों को पढ़ना (वृक्षकालानुक्रमण) पेड़ की आयु और बीते वर्षों की जलवायु बताता है।",
  "t3.stems":"सूक्ष्मदर्शी में सूरजमुखी (द्विबीजपत्री) के तने में बंडल वलय में और बीच में मज्जा दिखती है; मक्का (एकबीजपत्री) के तने में बंडल हर जगह बिखरे, हर एक छोटी खोपड़ी जैसा।",
  "t3.celery":"सेलरी के डंठल को लाल स्याही में रखिए: कुछ घंटों में उसके जाइलम के धागे लाल हो जाते हैं। अनुप्रस्थ काट के लाल बिंदु संवहन बंडल हैं जो पानी ऊपर ले जाते हैं।",
  "t3.cork":"कॉर्क ओक की छाल से कॉर्क मिलता है। कॉर्क एधा (कागजन) सुबेरिन से भरी मृत कोशिकाओं की परतें बनाती है: हल्की, जलरोधी और लचीली। वातरंध्र हवा अंदर आने देते हैं।",
  "t4":"पूछिए: नारियल का पेड़ वर्षों तक लगभग उतना ही मोटा क्यों रहता है, जबकि आम का पेड़ मोटा होता जाता है? पतला वलय उस वर्ष के बारे में क्या बताता है?",
  "c.set.rings":"पार्क: पेड़ का ठूँठ","c.set.stems":"प्रयोगशाला: दो तने","c.set.celery":"रसोई: लाल पानी में सेलरी","c.set.cork":"कारख़ाना: छाल से कॉर्क",
  "c.scat":"बिखरे बंडल, एधा नहीं","c.ringvb":"वलय में बंडल","c.camb":"एधा","c.cork":"कॉर्क (छाल)","c.wood":"काष्ठ (जाइलम)",
  "c.yr":"वर्ष {n}: व्यास {D} cm","c.monor":"एकबीजपत्री: वार्षिक वलय नहीं","c.form":"D ≈ 2 × ({n} × {w} mm) + नया तना = {D} cm",
  "q1":"बोर्ड पर: एक तना जिसमें लगभग {w} mm के {n} वार्षिक वलय हैं (बीजपत्र: {c})। काष्ठ की आयु कितनी है, और तना लगभग कितना चौड़ा है?",
  "s1a":"हर वर्ष एक वलय: लगभग {n} वर्ष","s1.mono":"एकबीजपत्री: एधा नहीं, वलय नहीं","s1.pri":"अभी वलय नहीं: केवल प्राथमिक वृद्धि",
  "a1":"लगभग {a} वर्ष; लगभग {D} cm चौड़ा",
  "q2":"एक पेड़ के तने का काष्ठ {D} cm चौड़ा है और वलय औसतन {w} mm के हैं। पेड़ लगभग कितने वर्ष का है?",
  "s2a":"त्रिज्या = {D} cm ÷ 2 = {r} mm","q3":"हर वार्षिक वलय में {e} mm बसंत काष्ठ और {l} mm शरद काष्ठ है। {n} वर्ष कितना काष्ठ (त्रिज्या) जोड़ेंगे?",
  "s3a":"एक वलय = {e} + {l} = {w} mm",
  "q4":"सेलरी के जाइलम में लाल रंग {v} cm प्रति घंटा चढ़ता है। {h} cm चढ़ने में कितना समय लगेगा?",
  "s4a":"समय = ऊँचाई ÷ चाल","a4":"{x} घंटे"
 },
 te:{
   "sw.idea":"మొక్క <b>కణజాలం</b> అంటే ఒకే పని చేసే కణాల గుంపు. <b>దారువు</b> నాళాలు నీటిని పైకి తీసుకెళ్తాయి; <b>పోషకకణజాలం</b> నాళాలు ఆహారాన్ని తీసుకెళ్తాయి. మొక్కలు <b>ద్విదళబీజాలు</b> (రెండు బీజదళాలు, మామిడిలా) లేదా <b>ఏకదళబీజాలు</b> (ఒక బీజదళం, మొక్కజొన్న, గడ్డిలా).","sw.ex_root":"పొలంలో నువ్వు ఒక శనగ మొలక (ద్విదళబీజం), ఒక మొక్కజొన్న మొలక (ఏకదళబీజం) పీకి, వేరు పలుచని ముక్కను చూస్తావు.","sw.ex_leaf":"బడి తోటలో నువ్వు మామిడి ఆకు (ద్విదళబీజం), గడ్డి పరక (ఏకదళబీజం) పోల్చి, ఒక పలుచని ముక్కను చూస్తావు.","sw.rootMono":"ఈ <b>ఏకదళ వేరు</b> (మొక్కజొన్న)లో సుమారు 10 దారువు పుంజాలు (ఎరుపు) వలయంలో ఉంటాయి, వాటి మధ్య పోషకకణజాలం (నీలం), నడుమ పెద్ద మెత్తని భాగం (దవ్వ) ఉంటాయి.","sw.rootDico":"ఈ <b>ద్విదళ వేరు</b> (శనగ)లో దారువు 4 చేతులు (ఎరుపు) నక్షత్రంలా ఉంటాయి, వాటి మధ్య పోషకకణజాలం (నీలం) ఉంటుంది. కణాల వలయం (అంతశ్చర్మం) మధ్య భాగాన్ని కాపాడుతుంది.","sw.leafMono":"ఈ <b>ఏకదళ ఆకు</b> (గడ్డి) రెండు వైపులా ఒకేలా కనిపిస్తుంది. రెండు వైపులా రంధ్రాలు (<b>పత్రరంధ్రాలు</b>) ఉంటాయి: పైన 4, కింద 4.","sw.leafDico":"ఈ <b>ద్విదళ ఆకు</b> (మామిడి)లో పైన వెలుతురు పట్టుకోవడానికి పొడవైన, దగ్గరగా ఉన్న కణాలు (స్తంభ కణజాలం), కింద వదులుగా ఉన్న కణాలు (స్పంజి కణజాలం) ఉంటాయి. చాలా రంధ్రాలు (<b>పత్రరంధ్రాలు</b>) కింద ఉంటాయి: పైన 1, కింద 4.","sw.rootWater":"పైపొరపై ఉండే మూలకేశాలు నీటిని పీల్చుకుంటాయి. నీరు వేరును దాటి దారువును చేరి మొక్కలో పైకి వెళ్తుంది.","sw.leafPores":"ఆహారం తయారీకి గాలి లోపలికి రావడానికి, నీటి ఆవిరి బయటకు పోవడానికి రంధ్రాలు తెరుచుకుంటాయి.","sw.tryRL":"ప్రయత్నించు: \"1 / 2\" ఎంపిక (ఏకదళబీజం / ద్విదళబీజం) మార్చి రెండు ముక్కలను పోల్చు.","sw.ex_rings":"పార్కులో నువ్వు ఒక చెట్టు మొద్దుపై వలయాలను లెక్కిస్తావు.","sw.ex_stems":"బడి ప్రయోగశాలలో నువ్వు సూక్ష్మదర్శినితో మొక్కజొన్న కాండాన్ని, పొద్దుతిరుగుడు కాండాన్ని పోల్చుతావు.","sw.ex_celery":"వంటగదిలో ఒక సెలరీ కాడ ఎర్రని నీటిలో నిలబడి ఉంది.","sw.ex_cork":"బెండు బోర్డులు, సీసా బెండు మూతలు చెట్టు బెరడుతో తయారవుతాయి.","sw.here":"ఇక్కడ: {n} వలయాలు, ఒక్కొక్కటి {w} mm (మిల్లీమీటర్లు) వెడల్పు.","sw.camb":"ద్విదళబీజాల్లో పెరిగే ఒక పలుచని పొర, <b>కేంబియం</b>, ప్రతి సంవత్సరం కలప కొత్త వలయాన్ని జోడిస్తుంది.","sw.monoStem":"ఇది <b>ఏకదళబీజ</b> కాండం: దీని నీటి నాళాలు అంతటా చెల్లాచెదురుగా ఉంటాయి, కేంబియం ఉండదు, కాబట్టి ఇది <b>వలయాలు ఏర్పరచదు</b>, దాదాపు లావెక్కదు.","sw.young":"ఇంకా వలయాలు లేవు (0 సంవత్సరాలు): లేత ద్విదళబీజ కాండంలో నీటి నాళాల ఒక వలయం ఉంటుంది, దారువు, పోషకకణజాలం మధ్య కేంబియం ఉంటుంది.","sw.wood":"ప్రతి వైపు చేరిన కలప: {n} × {w} = {wood} mm. కాండం అడ్డంగా: 2 × {wood} + {r0} (లేత కాండం) = {D} mm = <b>{cm} cm</b>.","sw.age":"ప్రతి వలయం ఒక సంవత్సరం, కాబట్టి కలప వయసు సుమారు <b>{n} సంవత్సరాలు</b>. వెడల్పైన వలయాలు వర్షాల సంవత్సరాలను, సన్నని వలయాలు పొడి సంవత్సరాలను సూచిస్తాయి.","sw.x_stems":"పొద్దుతిరుగుడు పుంజాలు వలయంలో ఉంటాయి; మొక్కజొన్న పుంజాలు చెల్లాచెదురుగా ఉంటాయి.","sw.x_celery":"కోసిన కాడలోని ఎర్రని చుక్కలు రంగు నీటిని పైకి తీసుకెళ్లిన దారువు నాళాలు.","sw.x_cork":"బెరడులో పెరిగే రెండో పొర బెండును తయారుచేస్తుంది: చనిపోయిన, తేలికైన, నీరు చొరని కణాలు.","sw.tryMono":"ప్రయత్నించు: ఎంపికను 2 (ద్విదళబీజం) కి మార్చి, వలయాలు పెరగడానికి సంవత్సరాల స్లైడర్‌ను కదిలించు.","sw.tryDico":"ప్రయత్నించు: సంవత్సరాల స్లైడర్‌ను లాగి, వలయాలు, వ్యాసం లేబుల్ పెరగడం చూడు.",
  "g1t1":"9వ తరగతి దృష్టి: విభాజ్య కణజాలం నిరంతరం విభజన చెంది మొక్కను పెంచుతుంది: వేరు, కాండం కొనల్లో అగ్ర విభాజ్య కణజాలం (పొడవు), పార్శ్వ విభాజ్య కణజాలం లేదా కేంబియం (లావు), ఆకుల మొదలు, కణుపుల వద్ద మధ్యస్థ విభాజ్య కణజాలం. దీని కణాలు తర్వాత శాశ్వత కణజాలాలవుతాయి.","g1t2":"శాశ్వత కణజాలాలు: మృదుకణజాలం ఆహారం నిల్వ చేస్తుంది, స్థూలకోణ కణజాలం వంగే ఆధారం ఇస్తుంది (పత్రవృంతం), దృఢ కణజాలం గట్టిది, మృతమైనది (కొబ్బరి పీచు); బాహ్యచర్మం, బెండు రక్షిస్తాయి; దారువు నీరు, ఖనిజాలను పైకి, పోషకకణజాలం ఆహారాన్ని తీసుకెళతాయి.","g1q":"ఏ మొక్క కణజాలం? {x}","g1i.tip":"వేరు కొనలో నిరంతరం విభజన చెందే కణాలు","g1i.husk":"కొబ్బరి పీచులోని గట్టి నారలు","g1i.stalk":"పత్రవృంతంలో వంగే ఆధారం","g1i.wat":"కాండంలో నీటిని పైకి తీసుకెళ్లే నాళాలు","g1i.food":"పండ్లకు చక్కెర తీసుకెళ్లే నాళాలు","g1i.cork":"బెరడు మృత బయటి పొర","g1s1":"పెరుగుతూ విభజన చెందేది → విభాజ్య కణజాలం; ప్రత్యేకత పొందినది → శాశ్వత కణజాలం","g1s2":"పనిని జతచేయండి: నిల్వ, ఆధారం, రక్షణ లేదా రవాణా","g1a.tip":"అగ్ర విభాజ్య కణజాలం","g1a.husk":"దృఢ కణజాలం","g1a.stalk":"స్థూలకోణ కణజాలం","g1a.wat":"దారువు","g1a.food":"పోషకకణజాలం","g1a.cork":"బెండు (రక్షణ కణజాలం)",
  "ex.root":"🌱 పొలంలో శనగ, మొక్కజొన్న వేర్లు",
  "ex.leaf":"🍃 పాఠశాల తోటలో మామిడి ఆకు, గడ్డి పరక",
  "c.set.root":"పొలం: రెండు మొలకలు",
  "c.set.leaf":"పాఠశాల తోట: రెండు ఆకులు",
  "t1.root.dico":"ద్విదళ వేరు (శనగ, చిక్కుడు): 2 నుండి 4 దారువు భుజాలు పోషకకణజాలంతో ఏకాంతరంగా (వికిరణ పుంజాలు), ప్రథమ దారువు బయటి వైపు (బహిరాదిదారుకం); కాస్పేరియన్ పట్టీలున్న అంతశ్చర్మం, దాని లోపల పరిచక్రం, దవ్వ తక్కువ లేదా లేదు. తర్వాత విభాజ్య కణజాలం ఏర్పడుతుంది, కాబట్టి ద్విదళ వేర్లలో ద్వితీయ వృద్ధి జరగవచ్చు.",
  "t1.root.mono":"ఏకదళ వేరు (మొక్కజొన్న, ఉల్లి): ఆరు కంటే ఎక్కువ దారువు పుంజాలు (బహుఆదిదారుకం) పోషకకణజాలంతో ఏకాంతరంగా, మధ్యలో పెద్ద దవ్వ, ద్వితీయ వృద్ధి లేదు. అంతశ్చర్మం, పరిచక్రం ద్విదళ వేరులాగే ఉంటాయి.",
  "t1.leaf.dico":"ద్విదళ ఆకు (మామిడి, పొద్దుతిరుగుడు) పృష్ఠోదరం: పై బాహ్యచర్మం కింద పొడవైన స్తంభ కణాలు, కింది దాని పైన గాలి ఖాళీలున్న వదులైన స్పంజి కణాలు; ఎక్కువ పత్రరంధ్రాలు కింది ఉపరితలంపై. ఈనెలు పుంజ తొడుగు ఉన్న నాళికా పుంజాలు.",
  "t1.leaf.mono":"ఏకదళ ఆకు (గడ్డి, మొక్కజొన్న) సమద్విపార్శ్వం: పత్రాంతరం స్తంభ, స్పంజిగా విడిపోదు, పత్రరంధ్రాలు రెండు ఉపరితలాలపై, పై బాహ్యచర్మంలోని పెద్ద బుల్లిఫామ్ కణాలు నీరు తగ్గినప్పుడు ఆకును చుట్టుకునేలా చేస్తాయి.",
  "t3.root":"ఒక శనగ మొలకను, ఒక మొక్కజొన్న మొలకను పీకి చూడండి: శనగకు ఒక ముఖ్య తల్లివేరు, మొక్కజొన్నకు గుబురు వేర్ల గుత్తి. అడ్డుకోతలో బాహ్యచర్మపు మూలకేశాలు నీటిని పీలుస్తాయి, అది వల్కలం, అంతశ్చర్మం దాటి దారువుకు చేరుతుంది.",
  "t3.leaf":"మామిడి ఆకును, గడ్డి పరకను వెలుగుకు ఎదురుగా పట్టుకోండి: మామిడి పై వైపు ముదురుగా (స్తంభ కణజాలం), గడ్డి రెండు వైపులా ఒకేలా. ఆకు కింది పొరను తీసి సూక్ష్మదర్శినిలో చాలా పత్రరంధ్రాలు చూడండి.",
  "t5":"కణజాలాలు: విభాజ్య కణజాలాలు విభజన చెందుతాయి (వేరు, కాండం కొనల్లో అగ్ర, గడ్డి కణుపుల వద్ద మధ్యస్థ, పార్శ్వ: నాళికా విభాజ్య కణజాలం, బెండు విభాజ్య కణజాలం). శాశ్వత కణజాలాలు సరళమైనవి (మృదుకణజాలం; మూలల్లో మందమైన స్థూలకోణకణజాలం; దృఢకణజాలం: నారలు, దృఢకణాలు) లేదా సంక్లిష్టమైనవి: దారువు (దారుకణాలు, దారునాళాలు, దారు నారలు, దారు మృదుకణజాలం), పోషకకణజాలం (చాలనీ నాళాలు, సహకణాలు, పోషక మృదుకణజాలం, పోషక నారలు).",
  "t6":"మూడు కణజాల వ్యవస్థలు: బాహ్యచర్మ (బాహ్యచర్మం, అవభాసిని, చిక్కుడు ఆకారపు లేదా గడ్డిలో డంబెల్ ఆకారపు రక్షక కణాల పత్రరంధ్రాలు, రోమాలు), సంధాయక (వల్కలం, పరిచక్రం, దవ్వ, పత్రాంతరం), నాళికా (దారువు + పోషకకణజాలం; ద్విదళ కాండాల్లో విభాజ్య కణజాలంతో వివృత పుంజాలు, ఏకదళాల్లో సంవృత; వేర్లలో వికిరణ, కాండం, ఆకుల్లో సంయుక్త).",
  "t7":"అసంగత ద్వితీయ వృద్ధి: కొన్ని మొక్కల్లో లావు పెరగడం అసాధారణంగా ఉంటుంది. డ్రసీనా, కొన్ని తాటి వంటి ఏకదళాల్లో సాధారణ విభాజ్య కణజాలం ఉండదు, కానీ పుంజాల బయట ద్వితీయ విభాజ్య కణజాలం ఏర్పడి లావవుతాయి; బీట్‌రూట్‌లో అదనపు విభాజ్య కణజాల వలయాలు ఏర్పడతాయి, కోసినప్పుడు అవి ఉంగరాల్లా కనిపిస్తాయి.",
  "c.xyl":"దారువు",
  "c.endo":"అంతశ్చర్మం",
  "c.cortex":"వల్కలం",
  "c.hairs":"మూలకేశాలు",
  "c.root.mono":"ఏకదళ వేరు: {n} దారువు పుంజాలు, పెద్ద దవ్వ",
  "c.root.dico":"ద్విదళ వేరు: {n} దారువు భుజాలు, వికిరణ",
  "c.upper":"పై బాహ్యచర్మం",
  "c.lower":"కింది బాహ్యచర్మం",
  "c.pal":"స్తంభ కణజాలం",
  "c.spongy":"స్పంజి కణజాలం",
  "c.bulli":"బుల్లిఫామ్ కణాలు",
  "c.leaf.mono":"సమద్విపార్శ్వం: పత్రరంధ్రాలు పైన {u}, కింద {l}",
  "c.leaf.dico":"పృష్ఠోదరం: పత్రరంధ్రాలు పైన {u}, కింద {l}",
  "q5.coll":"మూలల్లో మందమైన గోడలున్న సజీవ కణాలు లేత కాండాలకు, పత్రవృంతాలకు ఆధారం ఇస్తాయి. ఏ కణజాలం?",
  "q5.fibre":"మందమైన లిగ్నిన్ గోడలున్న పొడవైన, నిర్జీవ, సన్నని కణాలు బలం ఇస్తాయి (జనుము, కొబ్బరి పీచు). ఏ కణజాలం?",
  "q5.sieve":"రంధ్రాలున్న చివరి గోడల సజీవ నాళాలు ఆహారాన్ని తీసుకెళ్తాయి; పరిపక్వమైనప్పుడు కేంద్రకం ఉండదు. ఏ మూలకం?",
  "q5.vessel":"చివర్లలో కలిసిన కణాల పొడవైన నిర్జీవ నాళాలు ఆవృతబీజాల్లో నీటిని తీసుకెళ్తాయి. ఏ మూలకం?",
  "q5.comp":"చాలనీ నాళం పక్కనున్న చిన్న సజీవ కణం గుంటలు, ప్లాస్మోడెస్మాటా ద్వారా దాన్ని నియంత్రిస్తుంది. ఏ కణం?",
  "q5.inter":"గడ్డిలో కోసిన తర్వాత కూడా కాండం కణుపు మధ్యమాల అడుగున పెరుగుతుంది. ఏ విభాజ్య కణజాలం?",
  "s5a":"సజీవమా, నిర్జీవమా? గోడలు పలుచనా, మందమా? పని: ఆధారం, నీరు, ఆహారం లేదా పెరుగుదల?",
  "s5.coll":"సజీవం, మూలల్లో పెక్టిన్ మందం → స్థూలకోణకణజాలం",
  "s5.fibre":"నిర్జీవం, లిగ్నిన్, పొడవు → దృఢకణజాల నారలు",
  "s5.sieve":"ఆహార రవాణా, చాలనీ పలకలు → చాలనీ నాళ మూలకం (పోషకకణజాలం)",
  "s5.vessel":"నీటి రవాణా, చివరి గోడలు లేవు → దారునాళం (దారువు)",
  "s5.comp":"చాలనీ నాళాన్ని బతికిస్తుంది → సహకణం (పోషకకణజాలం)",
  "s5.inter":"పరిపక్వ కణజాలాల మధ్య విభాజ్య కణజాలం → మధ్యస్థ విభాజ్య కణజాలం",
  "a5.coll":"స్థూలకోణకణజాలం",
  "a5.fibre":"దృఢకణజాలం (నారలు)",
  "a5.sieve":"చాలనీ నాళ మూలకం",
  "a5.vessel":"దారునాళం",
  "a5.comp":"సహకణం",
  "a5.inter":"మధ్యస్థ విభాజ్య కణజాలం",
  "q6":"వేరు అడ్డుకోతలో {n} దారువు పుంజాలు {n} పోషకకణజాల పుంజాలతో ఏకాంతరంగా ఉన్నాయి. ద్విదళ వేరా, ఏకదళ వేరా?",
  "s6a":"ద్విదళ వేర్లలో 2 నుండి 4 దారువు పుంజాలు; ఏకదళ వేర్లలో 6 కంటే ఎక్కువ (బహుఆదిదారుకం)",
  "s6.d":"{n} దారువు పుంజాలు: తక్కువ, భుజాల్లా",
  "s6.m":"{n} దారువు పుంజాలు: ఎక్కువ (బహుఆదిదారుకం), పెద్ద దవ్వతో",
  "a6.d":"ద్విదళ వేరు",
  "a6.m":"ఏకదళ వేరు",
  "q7":"ఒక ఆకు పై ఉపరితలంపై mm²కి {u} పత్రరంధ్రాలు, కింద {l} ఉన్నాయి. ఇది పృష్ఠోదరమా (ద్విదళం) సమద్విపార్శ్వమా (ఏకదళం)?",
  "s7a":"పృష్ఠోదర ఆకుల్లో కింద చాలా ఎక్కువ పత్రరంధ్రాలు; సమద్విపార్శ్వ ఆకుల్లో రెండు వైపులా దాదాపు సమానం",
  "s7.dv":"పైన కంటే కింద చాలా ఎక్కువ",
  "s7.iso":"రెండు ఉపరితలాలపై దాదాపు సమానం",
  "a7.dv":"పృష్ఠోదరం (ద్విదళం)",
  "a7.iso":"సమద్విపార్శ్వం (ఏకదళం)",
  "name":"పుష్పించే మొక్కల అంతర్నిర్మాణం: కణజాలాలు, ద్వితీయ వృద్ధి","short":"D ≈ 2 × వలయాలు × వలయ వెడల్పు",
  "fsub":"ద్విదళబీజ కాండంలో నాళికా కేంబియం ప్రతి ఏడాది ఒక దారువు వలయాన్ని జోడిస్తుంది; ఏకదళబీజ కాండంలో చెదిరిన పుంజాలు, కేంబియం ఉండదు",
  "idea":"మొక్కల అవయవాలు విభాజ్య కణజాలాలు (విభజన చెందే కణాలు), శాశ్వత కణజాలాలతో ఏర్పడతాయి: మృదుకణజాలం, స్థూలకోణ కణజాలం, దృఢకణజాలం, ప్రసరణ కణజాలాలు దారువు, పోషక కణజాలం; ఇవి బాహ్యచర్మ, సంధాయక, నాళికా కణజాల వ్యవస్థలుగా అమరి ఉంటాయి. ద్విదళబీజ కాండంలో కేంబియం ఉన్న వివృత నాళికా పుంజాలు వలయంగా ఉంటాయి; ఏకదళబీజ కాండంలో అనేక చెదిరిన సంవృత పుంజాలు. ద్విదళ చెట్లలో నాళికా కేంబియం ప్రతి ఏడాది కొత్త దారువును చేస్తుంది: లేత వసంత దారువు, ముదురు శరద్ దారువు కలిసి ఒక వార్షిక వలయం. బెండు కేంబియం బయట బెండును చేస్తుంది, అదే బెరడు.",
  "p.yrs":"ద్వితీయ వృద్ధి సంవత్సరాలు (వలయాలు)","p.w":"వలయ వెడల్పు","p.cot":"బీజదళాలు (1 = ఏకదళబీజం, 2 = ద్విదళబీజం)",
  "ex.rings":"🌳 పార్కులో చెట్టు మొద్దులో వార్షిక వలయాలు","ex.stems":"🌽 ప్రయోగశాలలో ఏకదళ, ద్విదళ కాండాలు","ex.celery":"🥬 వంటగదిలో రంగు నీటిలో సెలెరీ","ex.cork":"🍾 బెరడు నుండి బెండు బోర్డులు, బిరడాలు",
  "mono":"ఏకదళబీజం","dico":"ద్విదళబీజం","yrs":"{n} సంవత్సరాలు",
  "v.n":"వార్షిక వలయాలు","v.age":"దారువు వయస్సు","v.wood":"చేరిన దారువు (వ్యాసార్ధం)","v.D":"కాండం వ్యాసం","v.C":"చుట్టుకొలత","v.vb":"నాళికా పుంజాలు","v.camb":"నాళికా కేంబియం",
  "vb.mono":"అనేకం, చెదిరినవి, సంవృతం","vb.dico":"వలయంగా, వివృతం","camb.no":"లేదు: ద్వితీయ వృద్ధి లేదు","camb.yes":"ఉంది",
  "t1.sec":"{n} వలయాలు × {w} mm = ప్రతి వైపు {wood} cm దారువు, కాబట్టి కాండం సుమారు {D} cm వెడల్పు. వలయాలు లెక్కిస్తే వయస్సు: సుమారు {n} సంవత్సరాలు.",
  "t1.pri":"ఇంకా ద్వితీయ వృద్ధి లేదు: లేత ద్విదళ కాండంలో నాళికా పుంజాల ఒక వలయం, దారువు, పోషక కణజాలం మధ్య కేంబియం. దారువు పెరగడానికి సంవత్సరాల స్లైడర్ జరపండి.",
  "t1.mono":"ఏకదళబీజ కాండంలో (మొక్కజొన్న, గడ్డి, వెదురు) అనేక చెదిరిన సంవృత పుంజాలు ఉంటాయి, కేంబియం ఉండదు; కాబట్టి వార్షిక వలయాలు ఏర్పడవు, కాండం పెద్దగా లావెక్కదు.",
  "t2.dico":"ప్రతి ఏడాది కేంబియం వసంతంలో వెడల్పైన లేత వసంత దారువు (పెద్ద నాళాలు), శరత్తులో సన్నని ముదురు శరద్ దారువు (చిన్న నాళాలు) చేస్తుంది: రెండూ కలిసి ఒక వార్షిక వలయం. పాత లోపలి దారువు ముదురు అంతర్దారువు అవుతుంది; బయటి రసదారువు ఇంకా నీటిని తీసుకెళ్తుంది.",
  "t2.mono":"ప్రతి పుంజంలో దారువు, పోషక కణజాలం ఉన్నా మధ్యలో కేంబియం లేదు (సంవృతం); పుంజాలను సంధాయక కణజాలం చుట్టి ఉంటుంది, వల్కలం, దవ్వ స్పష్టంగా వేరుగా ఉండవు.",
  "t3.rings":"వెడల్పైన వలయాలు మంచి వర్షాల సంవత్సరాలను, సన్నని వలయాలు కరువును సూచిస్తాయి. చెట్టు వలయాలు చదవడం (వృక్ష కాలక్రమ శాస్త్రం) చెట్టు వయస్సును, గత సంవత్సరాల వాతావరణాన్ని చెబుతుంది.",
  "t3.stems":"సూక్ష్మదర్శినిలో పొద్దుతిరుగుడు (ద్విదళ) కాండంలో పుంజాలు వలయంగా, మధ్యలో దవ్వ; మొక్కజొన్న (ఏకదళ) కాండంలో పుంజాలు అంతటా చెదిరి, ప్రతిదీ చిన్న పుర్రెలా కనిపిస్తుంది.",
  "t3.celery":"సెలెరీ కాడను ఎర్ర సిరాలో ఉంచండి: కొన్ని గంటల్లో దాని దారువు పోగులు ఎర్రగా మారతాయి. అడ్డుకోతలోని ఎర్ర చుక్కలు నీటిని పైకి తీసుకెళ్లే నాళికా పుంజాలు.",
  "t3.cork":"బెండు కార్క్ ఓక్ చెట్టు బెరడు నుండి వస్తుంది. బెండు కేంబియం సుబెరిన్‌తో నిండిన మృత కణాల పొరలను చేస్తుంది: తేలిక, నీరు చొరనివి, స్ప్రింగులా. వాయురంధ్రాలు గాలిని లోపలికి పంపుతాయి.",
  "t4":"అడగండి: కొబ్బరి చెట్టు ఏళ్ల తరబడి దాదాపు అదే లావుగా ఎందుకు ఉంటుంది, మామిడి చెట్టు ఎందుకు లావెక్కుతుంది? సన్నని వలయం ఆ ఏడాది గురించి ఏం చెబుతుంది?",
  "c.set.rings":"పార్కు: చెట్టు మొద్దు","c.set.stems":"ప్రయోగశాల: రెండు కాండాలు","c.set.celery":"వంటగది: ఎర్ర నీటిలో సెలెరీ","c.set.cork":"కర్మాగారం: బెరడు నుండి బెండు",
  "c.scat":"చెదిరిన పుంజాలు, కేంబియం లేదు","c.ringvb":"వలయంలో పుంజాలు","c.camb":"కేంబియం","c.cork":"బెండు (బెరడు)","c.wood":"దారువు",
  "c.yr":"సంవత్సరం {n}: వ్యాసం {D} cm","c.monor":"ఏకదళబీజం: వార్షిక వలయాలు లేవు","c.form":"D ≈ 2 × ({n} × {w} mm) + లేత కాండం = {D} cm",
  "q1":"బోర్డుపై: సుమారు {w} mm ఉన్న {n} వార్షిక వలయాల కాండం (బీజదళాలు: {c}). దారువు వయస్సు ఎంత, కాండం సుమారు ఎంత వెడల్పు?",
  "s1a":"ఏడాదికి ఒక వలయం: సుమారు {n} సంవత్సరాలు","s1.mono":"ఏకదళబీజం: కేంబియం లేదు, వలయాలు లేవు","s1.pri":"ఇంకా వలయాలు లేవు: ప్రాథమిక వృద్ధి మాత్రమే",
  "a1":"సుమారు {a} సంవత్సరాలు; సుమారు {D} cm వెడల్పు",
  "q2":"ఒక చెట్టు మాను దారువు {D} cm వెడల్పు, వలయాలు సగటున {w} mm. చెట్టు వయస్సు సుమారు ఎంత?",
  "s2a":"వ్యాసార్ధం = {D} cm ÷ 2 = {r} mm","q3":"ప్రతి వార్షిక వలయంలో {e} mm వసంత దారువు, {l} mm శరద్ దారువు. {n} సంవత్సరాలు ఎంత దారువు (వ్యాసార్ధం) జోడిస్తాయి?",
  "s3a":"ఒక వలయం = {e} + {l} = {w} mm",
  "q4":"సెలెరీ దారువులో ఎర్ర రంగు గంటకు {v} cm ఎక్కుతుంది. {h} cm ఎక్కడానికి ఎంత సమయం?",
  "s4a":"సమయం = ఎత్తు ÷ వేగం","a4":"{x} గంటలు"
 },
 ta:{
   "sw.idea":"தாவரத் <b>திசு</b> என்பது ஒரே வேலை செய்யும் செல்களின் கூட்டம். <b>சைலம்</b> குழாய்கள் நீரை மேலே கொண்டு செல்கின்றன; <b>புளோயம்</b> குழாய்கள் உணவைக் கொண்டு செல்கின்றன. தாவரங்கள் <b>இருவித்திலை</b> (இரண்டு வித்திலைகள், மா போல) அல்லது <b>ஒருவித்திலை</b> (ஒரு வித்திலை, மக்காச்சோளம், புல் போல) வகையைச் சேர்ந்தவை.","sw.ex_root":"ஒரு பண்ணையில் நீ ஒரு கொண்டைக்கடலை நாற்றையும் (இருவித்திலை) ஒரு மக்காச்சோள நாற்றையும் (ஒருவித்திலை) பிடுங்கி, வேரின் மெல்லிய துண்டைப் பார்க்கிறாய்.","sw.ex_leaf":"பள்ளித் தோட்டத்தில் நீ மா இலையையும் (இருவித்திலை) புல் இலையையும் (ஒருவித்திலை) ஒப்பிட்டு, ஒரு மெல்லிய துண்டைப் பார்க்கிறாய்.","sw.rootMono":"இந்த <b>ஒருவித்திலை வேரில்</b> (மக்காச்சோளம்) சுமார் 10 சைலக் கற்றைகள் (சிவப்பு) வளையமாக உள்ளன, அவற்றுக்கு இடையே புளோயம் (நீலம்), நடுவில் பெரிய மென்மையான பகுதி (மையத்திசு) உள்ளது.","sw.rootDico":"இந்த <b>இருவித்திலை வேரில்</b> (கொண்டைக்கடலை) சைலத்தின் 4 கைகள் (சிவப்பு) நட்சத்திரம் போல உள்ளன, அவற்றுக்கு இடையே புளோயம் (நீலம்) உள்ளது. செல்களின் ஒரு வளையம் (அகத்தோல்) நடுப்பகுதியைக் காக்கிறது.","sw.leafMono":"இந்த <b>ஒருவித்திலை இலை</b> (புல்) இரு பக்கமும் ஒரே மாதிரி தெரிகிறது. இரு பக்கமும் துளைகள் (<b>இலைத்துளைகள்</b>) உள்ளன: மேலே 4, கீழே 4.","sw.leafDico":"இந்த <b>இருவித்திலை இலையில்</b> (மா) மேலே ஒளியைப் பிடிக்க நீண்ட, நெருக்கமான செல்களும் (பாலிசேடு), கீழே தளர்வான செல்களும் (பஞ்சுத்திசு) உள்ளன. பெரும்பாலான துளைகள் (<b>இலைத்துளைகள்</b>) கீழே உள்ளன: மேலே 1, கீழே 4.","sw.rootWater":"மேல்தோலில் உள்ள வேர்த்தூவிகள் நீரை உறிஞ்சுகின்றன. நீர் வேரைக் கடந்து சைலத்தை அடைந்து தாவரத்தில் மேலே செல்கிறது.","sw.leafPores":"உணவு தயாரிக்கக் காற்று உள்ளே வரவும், நீராவி வெளியே போகவும் துளைகள் திறக்கின்றன.","sw.tryRL":"செய்து பார்: \"1 / 2\" தேர்வை (ஒருவித்திலை / இருவித்திலை) மாற்றி இரண்டு துண்டுகளையும் ஒப்பிடு.","sw.ex_rings":"பூங்காவில் நீ ஒரு மரக்கட்டையின் வளையங்களை எண்ணுகிறாய்.","sw.ex_stems":"பள்ளி ஆய்வகத்தில் நீ நுண்ணோக்கியில் மக்காச்சோளத் தண்டையும் சூரியகாந்தித் தண்டையும் ஒப்பிடுகிறாய்.","sw.ex_celery":"சமையலறையில் ஒரு செலரித் தண்டு சிவப்பு நீரில் நிற்கிறது.","sw.ex_cork":"தக்கைப் பலகைகளும் புட்டித் தக்கைகளும் மரப்பட்டையிலிருந்து செய்யப்படுகின்றன.","sw.here":"இங்கே: {n} வளையங்கள், ஒவ்வொன்றும் {w} mm (மில்லிமீட்டர்) அகலம்.","sw.camb":"இருவித்திலைகளில் வளரும் ஒரு மெல்லிய அடுக்கு, <b>கேம்பியம்</b>, ஒவ்வோர் ஆண்டும் புதிய மர வளையத்தைச் சேர்க்கிறது.","sw.monoStem":"இது ஒரு <b>ஒருவித்திலைத்</b> தண்டு: இதன் நீர்க் குழாய்கள் எங்கும் சிதறி உள்ளன, கேம்பியம் இல்லை, எனவே இது <b>வளையங்களை உருவாக்காது</b>, அரிதாகவே தடிக்கிறது.","sw.young":"இன்னும் வளையங்கள் இல்லை (0 ஆண்டுகள்): இளம் இருவித்திலைத் தண்டில் நீர்க் குழாய்களின் ஒரு வளையம் உள்ளது, சைலத்துக்கும் புளோயத்துக்கும் இடையே கேம்பியம் உள்ளது.","sw.wood":"ஒவ்வொரு பக்கமும் சேர்ந்த மரம்: {n} × {w} = {wood} mm. தண்டின் குறுக்கே: 2 × {wood} + {r0} (இளம் தண்டு) = {D} mm = <b>{cm} cm</b>.","sw.age":"ஒவ்வொரு வளையமும் ஓர் ஆண்டு, எனவே மரத்தின் வயது சுமார் <b>{n} ஆண்டுகள்</b>. அகலமான வளையங்கள் மழை ஆண்டுகளையும், குறுகிய வளையங்கள் வறண்ட ஆண்டுகளையும் குறிக்கின்றன.","sw.x_stems":"சூரியகாந்திக் கற்றைகள் வளையமாக அமைந்துள்ளன; மக்காச்சோளக் கற்றைகள் சிதறியுள்ளன.","sw.x_celery":"வெட்டிய தண்டில் உள்ள சிவப்புப் புள்ளிகள், நிற நீரை மேலே கொண்டு சென்ற சைலக் குழாய்கள்.","sw.x_cork":"பட்டையில் வளரும் இரண்டாவது அடுக்கு தக்கையை உருவாக்குகிறது: இறந்த, லேசான, நீர் புகாத செல்கள்.","sw.tryMono":"செய்து பார்: தேர்வை 2 (இருவித்திலை) ஆக மாற்றி, வளையங்கள் வளர ஆண்டுகள் நகர்த்தியை நகர்த்து.","sw.tryDico":"செய்து பார்: ஆண்டுகள் நகர்த்தியை இழுத்து, வளையங்களும் விட்டக் குறியும் வளர்வதைப் பார்.",
  "g1t1":"9ஆம் வகுப்புப் பார்வை: ஆக்குத்திசு தொடர்ந்து பிரிந்து தாவரத்தை வளர்க்கிறது: வேர், தண்டு நுனிகளில் நுனி ஆக்குத்திசு (நீளம்), பக்க ஆக்குத்திசு அல்லது கேம்பியம் (பருமன்), இலை அடி, கணுக்களில் இடை ஆக்குத்திசு. அதன் செல்கள் பின்னர் நிலைத்திசுக்களாகின்றன.","g1t2":"நிலைத்திசுக்கள்: பாரங்கைமா உணவைச் சேமிக்கிறது, கோலங்கைமா வளையும் தாங்குதல் தருகிறது (இலைக்காம்பு), ஸ்கிளீரங்கைமா கடினமானது, உயிரற்றது (தேங்காய் நார்); புறத்தோலும் கார்க்கும் காக்கின்றன; சைலம் நீரையும் தாதுக்களையும் மேலே, புளோயம் உணவைக் கொண்டுசெல்கின்றன.","g1q":"எந்தத் தாவரத் திசு? {x}","g1i.tip":"வேர் நுனியில் தொடர்ந்து பிரியும் செல்கள்","g1i.husk":"தேங்காய் மட்டையின் கடின நார்கள்","g1i.stalk":"இலைக்காம்பில் வளையும் தாங்குதல்","g1i.wat":"தண்டில் நீரை மேலே கொண்டுசெல்லும் குழாய்கள்","g1i.food":"பழங்களுக்குச் சர்க்கரை கொண்டுசெல்லும் குழாய்கள்","g1i.cork":"பட்டையின் உயிரற்ற வெளிப்படலம்","g1s1":"வளர்ந்து பிரிவது → ஆக்குத்திசு; சிறப்புப் பணி பெற்றது → நிலைத்திசு","g1s2":"பணியைப் பொருத்துங்கள்: சேமிப்பு, தாங்குதல், பாதுகாப்பு, கடத்தல்","g1a.tip":"நுனி ஆக்குத்திசு","g1a.husk":"ஸ்கிளீரங்கைமா","g1a.stalk":"கோலங்கைமா","g1a.wat":"சைலம்","g1a.food":"புளோயம்","g1a.cork":"கார்க் (பாதுகாப்புத் திசு)",
  "ex.root":"🌱 வயலில் கொண்டைக்கடலை, மக்காச்சோள வேர்கள்",
  "ex.leaf":"🍃 பள்ளித் தோட்டத்தில் மா இலை, புல் இலை",
  "c.set.root":"வயல்: இரண்டு நாற்றுகள்",
  "c.set.leaf":"பள்ளித் தோட்டம்: இரண்டு இலைகள்",
  "t1.root.dico":"இருவிதையிலை வேர் (கொண்டைக்கடலை, அவரை): 2 முதல் 4 சைலக் கைகள் புளோயத்துடன் மாறி மாறி (ஆரக் கற்றைகள்), முதல் சைலம் வெளிப்புறம் (வெளிநோக்கு சைலம்); காஸ்பேரியன் பட்டைகளுடன் அகத்தோல், அதன் உள்ளே பெரிசைக்கிள், மையத்திசு குறைவு அல்லது இல்லை. பின்னர் கேம்பியம் தோன்றுவதால் இருவிதையிலை வேர்களில் இரண்டாம் நிலை வளர்ச்சி நிகழலாம்.",
  "t1.root.mono":"ஒருவிதையிலை வேர் (மக்காச்சோளம், வெங்காயம்): ஆறுக்கு மேற்பட்ட சைலக் கற்றைகள் (பல்முனை) புளோயத்துடன் மாறி மாறி, நடுவில் பெரிய மையத்திசு, இரண்டாம் நிலை வளர்ச்சி இல்லை. அகத்தோலும் பெரிசைக்கிளும் இருவிதையிலை வேர் போன்றவை.",
  "t1.leaf.dico":"இருவிதையிலை இலை (மா, சூரியகாந்தி) இருபக்க வேறுபாடு உடையது: மேல் புறத்தோலின் கீழ் நீண்ட பாலிசேடு செல்கள், கீழ்ப் புறத்தோலின் மேல் காற்றிடைவெளிகளுடன் தளர்ந்த பஞ்சு செல்கள்; பெரும்பாலான இலைத்துளைகள் கீழ்ப்பரப்பில். நரம்புகள் கற்றை உறையுடைய வாஸ்குலக் கற்றைகள்.",
  "t1.leaf.mono":"ஒருவிதையிலை இலை (புல், மக்காச்சோளம்) இருபக்கச் சமமானது: இலையிடைத்திசு பாலிசேடு, பஞ்சு எனப் பிரியவில்லை, இலைத்துளைகள் இரு பரப்புகளிலும், மேல் புறத்தோலில் உள்ள பெரிய புல்லிஃபார்ம் செல்கள் நீர் குறையும்போது இலையைச் சுருட்டுகின்றன.",
  "t3.root":"ஒரு கொண்டைக்கடலை நாற்றையும் ஒரு மக்காச்சோள நாற்றையும் பிடுங்கிப் பாருங்கள்: கொண்டைக்கடலைக்கு ஒரு முதன்மை ஆணிவேர், மக்காச்சோளத்துக்குச் சல்லிவேர்க் கொத்து. குறுக்குவெட்டில் புறத்தோலின் வேர்த்தூவிகள் நீரை உறிஞ்சுகின்றன, அது புறணி, அகத்தோல் கடந்து சைலத்தை அடைகிறது.",
  "t3.leaf":"மா இலையையும் புல் இலையையும் ஒளிக்கு எதிரே பிடியுங்கள்: மா இலையின் மேல்பக்கம் அடர்ந்தது (பாலிசேடு), புல் இருபக்கமும் ஒன்றுபோல். இலையின் கீழ்த் தோலை உரித்து நுண்ணோக்கியில் பல இலைத்துளைகளைப் பாருங்கள்.",
  "t5":"திசுக்கள்: ஆக்குத்திசுக்கள் பகுப்படைகின்றன (வேர், தண்டு நுனிகளில் நுனி, புல் கணுக்களில் இடைப்பட்ட, பக்க: வாஸ்குலக் கேம்பியம், தக்கைக் கேம்பியம்). நிலைத்திசுக்கள் எளியவை (பாரன்கைமா; மூலைகளில் தடித்த கோலன்கைமா; ஸ்கிளீரன்கைமா: நார்கள், கல் செல்கள்) அல்லது கூட்டுத்திசுக்கள்: சைலம் (டிரக்கீடுகள், நாளங்கள், சைல நார்கள், சைல பாரன்கைமா), புளோயம் (சல்லடைக் குழாய்கள், துணை செல்கள், புளோய பாரன்கைமா, புளோய நார்கள்).",
  "t6":"மூன்று திசு அமைப்புகள்: புறத்தோல் (புறத்தோல், கியூட்டிக்கிள், அவரை வடிவ அல்லது புல்லில் டம்பெல் வடிவக் காப்பு செல்களுடன் இலைத்துளைகள், தூவிகள்), அடிப்படை (புறணி, பெரிசைக்கிள், மையத்திசு, இலையிடைத்திசு), வாஸ்குலம் (சைலம் + புளோயம்; இருவிதையிலைத் தண்டுகளில் கேம்பியத்துடன் திறந்த கற்றைகள், ஒருவிதையிலையில் மூடியவை; வேர்களில் ஆரக் கற்றைகள், தண்டு, இலைகளில் ஒருங்கமைந்தவை).",
  "t7":"இயல்புக்கு மாறான இரண்டாம் நிலை வளர்ச்சி: சில தாவரங்களில் பருமன் வழக்கத்துக்கு மாறாக அதிகரிக்கிறது. டிரசீனா, சில பனைகள் போன்ற ஒருவிதையிலைகளில் இயல்பான கேம்பியம் இல்லை, ஆனால் கற்றைகளுக்கு வெளியே இரண்டாம் நிலைக் கேம்பியம் தோன்றிப் பருக்கின்றன; பீட்ரூட்டில் கூடுதல் கேம்பிய வளையங்கள் தோன்றுகின்றன, வெட்டும்போது அவை வளையங்களாகத் தெரியும்.",
  "c.xyl":"சைலம்",
  "c.endo":"அகத்தோல்",
  "c.cortex":"புறணி",
  "c.hairs":"வேர்த்தூவிகள்",
  "c.root.mono":"ஒருவிதையிலை வேர்: {n} சைலக் கற்றைகள், பெரிய மையத்திசு",
  "c.root.dico":"இருவிதையிலை வேர்: {n} சைலக் கைகள், ஆர அமைப்பு",
  "c.upper":"மேல் புறத்தோல்",
  "c.lower":"கீழ்ப் புறத்தோல்",
  "c.pal":"பாலிசேடு",
  "c.spongy":"பஞ்சுத்திசு",
  "c.bulli":"புல்லிஃபார்ம் செல்கள்",
  "c.leaf.mono":"இருபக்கச் சமம்: இலைத்துளைகள் மேலே {u}, கீழே {l}",
  "c.leaf.dico":"இருபக்க வேறுபாடு: இலைத்துளைகள் மேலே {u}, கீழே {l}",
  "q5.coll":"மூலைகளில் தடித்த சுவருடைய உயிருள்ள செல்கள் இளம் தண்டுகளையும் இலைக்காம்புகளையும் தாங்குகின்றன. எந்தத் திசு?",
  "q5.fibre":"தடித்த லிக்னின் சுவருடைய நீண்ட, இறந்த, குறுகிய செல்கள் உறுதி தருகின்றன (சணல், தேங்காய் நார்). எந்தத் திசு?",
  "q5.sieve":"துளையுள்ள முனைச் சுவர்களுடைய உயிருள்ள குழாய்கள் உணவைக் கடத்துகின்றன; முதிர்ந்தபின் உட்கரு இல்லை. எந்தக் கூறு?",
  "q5.vessel":"முனைகளில் இணைந்த செல்களாலான நீண்ட இறந்த குழாய்கள் மூடிய விதைத் தாவரங்களில் நீரைக் கடத்துகின்றன. எந்தக் கூறு?",
  "q5.comp":"சல்லடைக் குழாயின் அருகிலுள்ள சிறிய உயிருள்ள செல் குழிகள், பிளாஸ்மோடெஸ்மாட்டா வழியாக அதைக் கட்டுப்படுத்துகிறது. எந்த செல்?",
  "q5.inter":"புல்லில் வெட்டிய பின்னும் தண்டு கணுவிடைகளின் அடியில் வளர்கிறது. எந்த ஆக்குத்திசு?",
  "s5a":"உயிருள்ளதா, இறந்ததா? சுவர் மெல்லியதா, தடித்ததா? பணி: தாங்குதல், நீர், உணவு அல்லது வளர்ச்சி?",
  "s5.coll":"உயிருள்ளது, மூலைகளில் பெக்டின் தடிப்பு → கோலன்கைமா",
  "s5.fibre":"இறந்தது, லிக்னின், நீளம் → ஸ்கிளீரன்கைமா நார்கள்",
  "s5.sieve":"உணவுக் கடத்தல், சல்லடைத் தட்டுகள் → சல்லடைக் குழாய்க் கூறு (புளோயம்)",
  "s5.vessel":"நீர்க் கடத்தல், முனைச் சுவர் இல்லை → நாளம் (சைலம்)",
  "s5.comp":"சல்லடைக் குழாயை உயிருடன் வைக்கிறது → துணை செல் (புளோயம்)",
  "s5.inter":"முதிர்ந்த திசுக்களுக்கு இடையே ஆக்குத்திசு → இடைப்பட்ட ஆக்குத்திசு",
  "a5.coll":"கோலன்கைமா",
  "a5.fibre":"ஸ்கிளீரன்கைமா (நார்கள்)",
  "a5.sieve":"சல்லடைக் குழாய்க் கூறு",
  "a5.vessel":"சைல நாளம்",
  "a5.comp":"துணை செல்",
  "a5.inter":"இடைப்பட்ட ஆக்குத்திசு",
  "q6":"வேரின் குறுக்குவெட்டில் {n} சைலக் கற்றைகள் {n} புளோயக் கற்றைகளுடன் மாறி மாறி உள்ளன. இருவிதையிலை வேரா, ஒருவிதையிலை வேரா?",
  "s6a":"இருவிதையிலை வேர்களில் 2 முதல் 4 சைலக் கற்றைகள்; ஒருவிதையிலை வேர்களில் 6க்கு மேல் (பல்முனை)",
  "s6.d":"{n} சைலக் கற்றைகள்: குறைவு, கைகள் போல",
  "s6.m":"{n} சைலக் கற்றைகள்: பல (பல்முனை), பெரிய மையத்திசுவுடன்",
  "a6.d":"இருவிதையிலை வேர்",
  "a6.m":"ஒருவிதையிலை வேர்",
  "q7":"ஓர் இலையின் மேல்பரப்பில் mm²க்கு {u} இலைத்துளைகள், கீழ்ப்பரப்பில் {l} உள்ளன. இது இருபக்க வேறுபாடு உடையதா (இருவிதையிலை) இருபக்கச் சமமானதா (ஒருவிதையிலை)?",
  "s7a":"இருபக்க வேறுபாடு இலைகளில் கீழே மிக அதிக இலைத்துளைகள்; இருபக்கச் சம இலைகளில் இருபுறமும் ஏறக்குறைய சமம்",
  "s7.dv":"மேலைவிடக் கீழே மிக அதிகம்",
  "s7.iso":"இரு பரப்புகளிலும் ஏறக்குறைய சமம்",
  "a7.dv":"இருபக்க வேறுபாடு (இருவிதையிலை)",
  "a7.iso":"இருபக்கச் சமம் (ஒருவிதையிலை)",
  "name":"பூக்கும் தாவரங்களின் உள்ளமைப்பியல்: திசுக்கள், இரண்டாம் நிலை வளர்ச்சி","short":"D ≈ 2 × வளையங்கள் × வளைய அகலம்",
  "fsub":"இருவித்திலைத் தண்டில் வாஸ்குலார் கேம்பியம் ஆண்டுக்கு ஒரு கட்டை வளையத்தைச் சேர்க்கிறது; ஒருவித்திலைத் தண்டில் சிதறிய கற்றைகள், கேம்பியம் இல்லை",
  "idea":"தாவர உறுப்புகள் ஆக்குத்திசுக்கள் (பகுப்படையும் செல்கள்), நிலைத்த திசுக்களால் ஆனவை: பாரன்கைமா, கோலன்கைமா, ஸ்கிளீரன்கைமா, கடத்தும் திசுக்கள் சைலம், புளோயம்; இவை புறத்தோல், அடிப்படை, வாஸ்குலார் திசு அமைப்புகளாக அமைந்துள்ளன. இருவித்திலைத் தண்டில் கேம்பியம் உள்ள திறந்த வாஸ்குலார் கற்றைகள் வளையமாக இருக்கும்; ஒருவித்திலைத் தண்டில் பல சிதறிய மூடிய கற்றைகள். இருவித்திலை மரங்களில் வாஸ்குலார் கேம்பியம் ஆண்டுதோறும் புதிய சைலத்தை உருவாக்கும்: வெளிர் வசந்தகாலக் கட்டையும் அடர் இலையுதிர்காலக் கட்டையும் சேர்ந்து ஒரு ஆண்டு வளையம். தக்கை கேம்பியம் வெளியே தக்கையை உருவாக்குகிறது, அதுவே பட்டை.",
  "p.yrs":"இரண்டாம் நிலை வளர்ச்சி ஆண்டுகள் (வளையங்கள்)","p.w":"வளைய அகலம்","p.cot":"வித்திலைகள் (1 = ஒருவித்திலை, 2 = இருவித்திலை)",
  "ex.rings":"🌳 பூங்காவில் மரக்கட்டையில் ஆண்டு வளையங்கள்","ex.stems":"🌽 ஆய்வகத்தில் ஒருவித்திலை, இருவித்திலைத் தண்டுகள்","ex.celery":"🥬 சமையலறையில் வண்ண நீரில் செலரி","ex.cork":"🍾 பட்டையிலிருந்து தக்கைப் பலகை, மூடிகள்",
  "mono":"ஒருவித்திலை","dico":"இருவித்திலை","yrs":"{n} ஆண்டுகள்",
  "v.n":"ஆண்டு வளையங்கள்","v.age":"கட்டையின் வயது","v.wood":"சேர்ந்த கட்டை (ஆரம்)","v.D":"தண்டின் விட்டம்","v.C":"சுற்றளவு","v.vb":"வாஸ்குலார் கற்றைகள்","v.camb":"வாஸ்குலார் கேம்பியம்",
  "vb.mono":"பல, சிதறியவை, மூடியவை","vb.dico":"வளையமாக, திறந்தவை","camb.no":"இல்லை: இரண்டாம் நிலை வளர்ச்சி இல்லை","camb.yes":"உள்ளது",
  "t1.sec":"{n} வளையங்கள் × {w} mm = ஒவ்வொரு பக்கமும் {wood} cm கட்டை, எனவே தண்டு சுமார் {D} cm அகலம். வளையங்களை எண்ணினால் வயது: சுமார் {n} ஆண்டுகள்.",
  "t1.pri":"இன்னும் இரண்டாம் நிலை வளர்ச்சி இல்லை: இளம் இருவித்திலைத் தண்டில் வாஸ்குலார் கற்றைகளின் ஒரு வளையம், சைலம் புளோயம் இடையே கேம்பியம். கட்டை வளர ஆண்டு நகர்த்தியை நகர்த்துங்கள்.",
  "t1.mono":"ஒருவித்திலைத் தண்டில் (மக்காச்சோளம், புல், மூங்கில்) பல சிதறிய மூடிய கற்றைகள், கேம்பியம் இல்லை; எனவே ஆண்டு வளையங்கள் உருவாகாது, தண்டு அதிகம் பருக்காது.",
  "t2.dico":"ஒவ்வொரு ஆண்டும் கேம்பியம் வசந்தத்தில் அகன்ற வெளிர் வசந்தகாலக் கட்டை (பெரிய குழாய்கள்), இலையுதிர்காலத்தில் குறுகிய அடர் கட்டை (சிறிய குழாய்கள்) உருவாக்கும்: இரண்டும் சேர்ந்து ஒரு ஆண்டு வளையம். பழைய உள் கட்டை அடர் வைரக்கட்டை ஆகிறது; வெளி மென்கட்டை இன்னும் நீரைக் கடத்துகிறது.",
  "t2.mono":"ஒவ்வொரு கற்றையிலும் சைலம், புளோயம் உண்டு, ஆனால் இடையே கேம்பியம் இல்லை (மூடியது); கற்றைகளைச் சுற்றி அடிப்படைத் திசு, புறணியும் மையத்திசுவும் தெளிவாகப் பிரிவதில்லை.",
  "t3.rings":"அகன்ற வளையங்கள் நல்ல மழை ஆண்டுகளையும், குறுகிய வளையங்கள் வறட்சியையும் காட்டும். மர வளையங்களைப் படிப்பது (மரக்கால அறிவியல்) மரத்தின் வயதையும் கடந்த ஆண்டுகளின் காலநிலையையும் சொல்லும்.",
  "t3.stems":"நுண்ணோக்கியில் சூரியகாந்தி (இருவித்திலை) தண்டில் கற்றைகள் வளையமாக, மையத்தில் பித்; மக்காச்சோள (ஒருவித்திலை) தண்டில் கற்றைகள் எங்கும் சிதறி, ஒவ்வொன்றும் சிறு மண்டையோடு போலத் தெரியும்.",
  "t3.celery":"செலரித் தண்டைச் சிவப்பு மையில் வையுங்கள்: சில மணி நேரத்தில் அதன் சைல இழைகள் சிவக்கும். குறுக்குவெட்டில் உள்ள சிவப்புப் புள்ளிகள் நீரை மேலே கொண்டுசெல்லும் வாஸ்குலார் கற்றைகள்.",
  "t3.cork":"தக்கை கார்க் ஓக் மரத்தின் பட்டையிலிருந்து கிடைக்கிறது. தக்கை கேம்பியம் சூபரின் நிறைந்த இறந்த செல்களின் அடுக்குகளை உருவாக்குகிறது: லேசானது, நீர் புகாதது, மீள்தன்மை உள்ளது. பட்டைத்துளைகள் காற்றை உள்ளே விடுகின்றன.",
  "t4":"கேளுங்கள்: தென்னை மரம் ஆண்டுக்கணக்கில் ஏறக்குறைய அதே தடிமனில் ஏன் இருக்கிறது, மாமரம் ஏன் பருக்கிறது? குறுகிய வளையம் அந்த ஆண்டைப் பற்றி என்ன சொல்கிறது?",
  "c.set.rings":"பூங்கா: மரக்கட்டை","c.set.stems":"ஆய்வகம்: இரண்டு தண்டுகள்","c.set.celery":"சமையலறை: சிவப்பு நீரில் செலரி","c.set.cork":"தொழிற்சாலை: பட்டையிலிருந்து தக்கை",
  "c.scat":"சிதறிய கற்றைகள், கேம்பியம் இல்லை","c.ringvb":"வளையத்தில் கற்றைகள்","c.camb":"கேம்பியம்","c.cork":"தக்கை (பட்டை)","c.wood":"கட்டை (சைலம்)",
  "c.yr":"ஆண்டு {n}: விட்டம் {D} cm","c.monor":"ஒருவித்திலை: ஆண்டு வளையம் இல்லை","c.form":"D ≈ 2 × ({n} × {w} mm) + இளம் தண்டு = {D} cm",
  "q1":"பலகையில்: சுமார் {w} mm அகலமுள்ள {n} ஆண்டு வளையங்கள் கொண்ட தண்டு (வித்திலைகள்: {c}). கட்டையின் வயது என்ன, தண்டு சுமார் எவ்வளவு அகலம்?",
  "s1a":"ஆண்டுக்கு ஒரு வளையம்: சுமார் {n} ஆண்டுகள்","s1.mono":"ஒருவித்திலை: கேம்பியம் இல்லை, வளையம் இல்லை","s1.pri":"இன்னும் வளையம் இல்லை: முதல் நிலை வளர்ச்சி மட்டும்",
  "a1":"சுமார் {a} ஆண்டுகள்; சுமார் {D} cm அகலம்",
  "q2":"ஒரு மரத்தண்டின் கட்டை {D} cm அகலம், வளையங்கள் சராசரி {w} mm. மரத்தின் வயது சுமார் என்ன?",
  "s2a":"ஆரம் = {D} cm ÷ 2 = {r} mm","q3":"ஒவ்வொரு ஆண்டு வளையத்திலும் {e} mm வசந்தகாலக் கட்டை, {l} mm இலையுதிர்காலக் கட்டை. {n} ஆண்டுகள் எவ்வளவு கட்டையை (ஆரம்) சேர்க்கும்?",
  "s3a":"ஒரு வளையம் = {e} + {l} = {w} mm",
  "q4":"செலரி சைலத்தில் சிவப்புச் சாயம் மணிக்கு {v} cm ஏறுகிறது. {h} cm ஏற எவ்வளவு நேரம்?",
  "s4a":"நேரம் = உயரம் ÷ வேகம்","a4":"{x} மணி நேரம்"
 },
 kn:{
   "sw.idea":"ಸಸ್ಯ <b>ಅಂಗಾಂಶ</b> ಎಂದರೆ ಒಂದೇ ಕೆಲಸ ಮಾಡುವ ಜೀವಕೋಶಗಳ ಗುಂಪು. <b>ಕ್ಸೈಲಮ್</b> ನಳಿಕೆಗಳು ನೀರನ್ನು ಮೇಲಕ್ಕೆ ಒಯ್ಯುತ್ತವೆ; <b>ಫ್ಲೋಯಮ್</b> ನಳಿಕೆಗಳು ಆಹಾರವನ್ನು ಒಯ್ಯುತ್ತವೆ. ಸಸ್ಯಗಳು <b>ದ್ವಿದಳ</b> (ಎರಡು ಬೀಜದಳ, ಮಾವಿನಂತೆ) ಅಥವಾ <b>ಏಕದಳ</b> (ಒಂದು ಬೀಜದಳ, ಮೆಕ್ಕೆಜೋಳ ಮತ್ತು ಹುಲ್ಲಿನಂತೆ).","sw.ex_root":"ಹೊಲದಲ್ಲಿ ನೀನು ಒಂದು ಕಡಲೆ ಸಸಿ (ದ್ವಿದಳ) ಮತ್ತು ಒಂದು ಮೆಕ್ಕೆಜೋಳ ಸಸಿ (ಏಕದಳ) ಕಿತ್ತು, ಬೇರಿನ ತೆಳು ಹೋಳನ್ನು ನೋಡುತ್ತೀಯ.","sw.ex_leaf":"ಶಾಲೆಯ ತೋಟದಲ್ಲಿ ನೀನು ಮಾವಿನ ಎಲೆ (ದ್ವಿದಳ) ಮತ್ತು ಹುಲ್ಲಿನ ಎಲೆ (ಏಕದಳ) ಹೋಲಿಸಿ, ಒಂದು ತೆಳು ಹೋಳನ್ನು ನೋಡುತ್ತೀಯ.","sw.rootMono":"ಈ <b>ಏಕದಳ ಬೇರಿನಲ್ಲಿ</b> (ಮೆಕ್ಕೆಜೋಳ) ಸುಮಾರು 10 ಕ್ಸೈಲಮ್ ಕಟ್ಟುಗಳು (ಕೆಂಪು) ಉಂಗುರದಲ್ಲಿವೆ, ಅವುಗಳ ನಡುವೆ ಫ್ಲೋಯಮ್ (ನೀಲಿ) ಮತ್ತು ಮಧ್ಯದಲ್ಲಿ ದೊಡ್ಡ ಮೃದು ಭಾಗ (ತಿರುಳು) ಇದೆ.","sw.rootDico":"ಈ <b>ದ್ವಿದಳ ಬೇರಿನಲ್ಲಿ</b> (ಕಡಲೆ) ಕ್ಸೈಲಮ್‌ನ 4 ತೋಳುಗಳು (ಕೆಂಪು) ನಕ್ಷತ್ರದಂತಿವೆ, ಅವುಗಳ ನಡುವೆ ಫ್ಲೋಯಮ್ (ನೀಲಿ) ಇದೆ. ಜೀವಕೋಶಗಳ ಒಂದು ಉಂಗುರ (ಅಂತಶ್ಚರ್ಮ) ಮಧ್ಯಭಾಗವನ್ನು ಕಾಯುತ್ತದೆ.","sw.leafMono":"ಈ <b>ಏಕದಳ ಎಲೆ</b> (ಹುಲ್ಲು) ಎರಡೂ ಬದಿ ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತದೆ. ಎರಡೂ ಕಡೆ ರಂಧ್ರಗಳು (<b>ಪತ್ರರಂಧ್ರಗಳು</b>) ಇವೆ: ಮೇಲೆ 4, ಕೆಳಗೆ 4.","sw.leafDico":"ಈ <b>ದ್ವಿದಳ ಎಲೆಯಲ್ಲಿ</b> (ಮಾವು) ಮೇಲೆ ಬೆಳಕು ಹಿಡಿಯಲು ಉದ್ದ, ಒತ್ತಾದ ಜೀವಕೋಶಗಳು (ಸ್ತಂಭ ಅಂಗಾಂಶ), ಕೆಳಗೆ ಸಡಿಲ ಜೀವಕೋಶಗಳು (ಸ್ಪಂಜು ಅಂಗಾಂಶ) ಇವೆ. ಹೆಚ್ಚಿನ ರಂಧ್ರಗಳು (<b>ಪತ್ರರಂಧ್ರಗಳು</b>) ಕೆಳಗಿವೆ: ಮೇಲೆ 1, ಕೆಳಗೆ 4.","sw.rootWater":"ಹೊರಚರ್ಮದ ಮೇಲಿನ ಬೇರುಕೂದಲುಗಳು ನೀರನ್ನು ಹೀರುತ್ತವೆ. ನೀರು ಬೇರನ್ನು ದಾಟಿ ಕ್ಸೈಲಮ್ ತಲುಪಿ ಸಸ್ಯದಲ್ಲಿ ಮೇಲಕ್ಕೆ ಹೋಗುತ್ತದೆ.","sw.leafPores":"ಆಹಾರ ತಯಾರಿಸಲು ಗಾಳಿ ಒಳಬರಲು ಮತ್ತು ನೀರಾವಿ ಹೊರಹೋಗಲು ರಂಧ್ರಗಳು ತೆರೆಯುತ್ತವೆ.","sw.tryRL":"ಮಾಡಿ ನೋಡು: \"1 / 2\" ಆಯ್ಕೆ (ಏಕದಳ / ದ್ವಿದಳ) ಬದಲಿಸಿ ಎರಡು ಹೋಳುಗಳನ್ನು ಹೋಲಿಸು.","sw.ex_rings":"ಉದ್ಯಾನದಲ್ಲಿ ನೀನು ಒಂದು ಮರದ ಬುಡದ ಮೇಲಿನ ಉಂಗುರಗಳನ್ನು ಎಣಿಸುತ್ತೀಯ.","sw.ex_stems":"ಶಾಲೆಯ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ನೀನು ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಮೆಕ್ಕೆಜೋಳದ ಕಾಂಡ ಮತ್ತು ಸೂರ್ಯಕಾಂತಿ ಕಾಂಡವನ್ನು ಹೋಲಿಸುತ್ತೀಯ.","sw.ex_celery":"ಅಡುಗೆಮನೆಯಲ್ಲಿ ಒಂದು ಸೆಲರಿ ದಂಟು ಕೆಂಪು ನೀರಿನಲ್ಲಿ ನಿಂತಿದೆ.","sw.ex_cork":"ಬೆಂಡಿನ ಹಲಗೆಗಳು ಮತ್ತು ಬಾಟಲಿ ಬೆಂಡುಗಳನ್ನು ಮರದ ತೊಗಟೆಯಿಂದ ಮಾಡುತ್ತಾರೆ.","sw.here":"ಇಲ್ಲಿ: {n} ಉಂಗುರಗಳು, ಪ್ರತಿಯೊಂದೂ {w} mm (ಮಿಲಿಮೀಟರ್) ಅಗಲ.","sw.camb":"ದ್ವಿದಳ ಸಸ್ಯಗಳಲ್ಲಿ ಬೆಳೆಯುವ ಒಂದು ತೆಳು ಪದರ, <b>ಕೇಂಬಿಯಂ</b>, ಪ್ರತಿ ವರ್ಷ ಮರದ ಹೊಸ ಉಂಗುರವನ್ನು ಸೇರಿಸುತ್ತದೆ.","sw.monoStem":"ಇದು <b>ಏಕದಳ</b> ಕಾಂಡ: ಇದರ ನೀರಿನ ನಳಿಕೆಗಳು ಎಲ್ಲೆಡೆ ಚದುರಿವೆ ಮತ್ತು ಕೇಂಬಿಯಂ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಇದು <b>ಉಂಗುರಗಳನ್ನು ಮಾಡುವುದಿಲ್ಲ</b>, ಅಷ್ಟೇನೂ ದಪ್ಪವಾಗುವುದಿಲ್ಲ.","sw.young":"ಇನ್ನೂ ಉಂಗುರಗಳಿಲ್ಲ (0 ವರ್ಷ): ಎಳೆಯ ದ್ವಿದಳ ಕಾಂಡದಲ್ಲಿ ನೀರಿನ ನಳಿಕೆಗಳ ಒಂದು ಉಂಗುರವಿದೆ, ಕ್ಸೈಲಮ್ ಮತ್ತು ಫ್ಲೋಯಮ್ ನಡುವೆ ಕೇಂಬಿಯಂ ಇದೆ.","sw.wood":"ಪ್ರತಿ ಬದಿಗೆ ಸೇರಿದ ಮರ: {n} × {w} = {wood} mm. ಕಾಂಡದ ಅಡ್ಡಲಾಗಿ: 2 × {wood} + {r0} (ಎಳೆಯ ಕಾಂಡ) = {D} mm = <b>{cm} cm</b>.","sw.age":"ಪ್ರತಿ ಉಂಗುರ ಒಂದು ವರ್ಷ, ಆದ್ದರಿಂದ ಮರದ ವಯಸ್ಸು ಸುಮಾರು <b>{n} ವರ್ಷಗಳು</b>. ಅಗಲ ಉಂಗುರಗಳು ಮಳೆಯ ವರ್ಷಗಳನ್ನು, ಕಿರಿದಾದ ಉಂಗುರಗಳು ಒಣ ವರ್ಷಗಳನ್ನು ಸೂಚಿಸುತ್ತವೆ.","sw.x_stems":"ಸೂರ್ಯಕಾಂತಿಯ ಕಟ್ಟುಗಳು ಉಂಗುರದಲ್ಲಿವೆ; ಮೆಕ್ಕೆಜೋಳದ ಕಟ್ಟುಗಳು ಚದುರಿವೆ.","sw.x_celery":"ಕತ್ತರಿಸಿದ ದಂಟಿನ ಕೆಂಪು ಚುಕ್ಕಿಗಳು ಬಣ್ಣದ ನೀರನ್ನು ಮೇಲಕ್ಕೆ ಒಯ್ದ ಕ್ಸೈಲಮ್ ನಳಿಕೆಗಳು.","sw.x_cork":"ತೊಗಟೆಯಲ್ಲಿ ಬೆಳೆಯುವ ಎರಡನೇ ಪದರ ಬೆಂಡನ್ನು ಮಾಡುತ್ತದೆ: ಸತ್ತ, ಹಗುರ, ನೀರು ನುಗ್ಗದ ಜೀವಕೋಶಗಳು.","sw.tryMono":"ಮಾಡಿ ನೋಡು: ಆಯ್ಕೆಯನ್ನು 2 (ದ್ವಿದಳ) ಕ್ಕೆ ಬದಲಿಸಿ, ಉಂಗುರಗಳು ಬೆಳೆಯಲು ವರ್ಷಗಳ ಸ್ಲೈಡರ್ ಸರಿಸು.","sw.tryDico":"ಮಾಡಿ ನೋಡು: ವರ್ಷಗಳ ಸ್ಲೈಡರ್ ಎಳೆದು, ಉಂಗುರಗಳು ಮತ್ತು ವ್ಯಾಸದ ಗುರುತು ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "g1t1":"9ನೇ ತರಗತಿ ನೋಟ: ವರ್ಧನ ಅಂಗಾಂಶ ನಿರಂತರ ವಿಭಜನೆಯಾಗಿ ಸಸ್ಯವನ್ನು ಬೆಳೆಸುತ್ತದೆ: ಬೇರು ಮತ್ತು ಕಾಂಡದ ತುದಿಗಳಲ್ಲಿ ತುದಿ ವರ್ಧನ ಅಂಗಾಂಶ (ಉದ್ದ), ಪಾರ್ಶ್ವ ವರ್ಧನ ಅಂಗಾಂಶ ಅಥವಾ ಕೇಂಬಿಯಂ (ದಪ್ಪ), ಎಲೆಯ ಬುಡ ಮತ್ತು ಗೆಣ್ಣುಗಳಲ್ಲಿ ಅಂತರ್ವೇಶಿ ವರ್ಧನ ಅಂಗಾಂಶ. ಇದರ ಜೀವಕೋಶಗಳು ನಂತರ ಶಾಶ್ವತ ಅಂಗಾಂಶಗಳಾಗುತ್ತವೆ.","g1t2":"ಶಾಶ್ವತ ಅಂಗಾಂಶಗಳು: ಪ್ಯಾರೆಂಕೈಮಾ ಆಹಾರ ಸಂಗ್ರಹಿಸುತ್ತದೆ, ಕೊಲೆಂಕೈಮಾ ಬಾಗುವ ಆಧಾರ ಕೊಡುತ್ತದೆ (ತೊಟ್ಟು), ಸ್ಕ್ಲೆರೆಂಕೈಮಾ ಗಟ್ಟಿ, ನಿರ್ಜೀವ (ತೆಂಗಿನ ನಾರು); ಹೊರಚರ್ಮ ಮತ್ತು ಕಾರ್ಕ್ ರಕ್ಷಿಸುತ್ತವೆ; ಕ್ಸೈಲಮ್ ನೀರು, ಖನಿಜ ಮೇಲಕ್ಕೆ, ಫ್ಲೋಯಮ್ ಆಹಾರ ಒಯ್ಯುತ್ತವೆ.","g1q":"ಯಾವ ಸಸ್ಯ ಅಂಗಾಂಶ? {x}","g1i.tip":"ಬೇರಿನ ತುದಿಯಲ್ಲಿ ನಿರಂತರ ವಿಭಜನೆಯಾಗುವ ಜೀವಕೋಶಗಳು","g1i.husk":"ತೆಂಗಿನ ಸಿಪ್ಪೆಯ ಗಟ್ಟಿ ನಾರುಗಳು","g1i.stalk":"ಎಲೆ ತೊಟ್ಟಿನ ಬಾಗುವ ಆಧಾರ","g1i.wat":"ಕಾಂಡದಲ್ಲಿ ನೀರನ್ನು ಮೇಲಕ್ಕೆ ಒಯ್ಯುವ ನಳಿಕೆಗಳು","g1i.food":"ಹಣ್ಣುಗಳಿಗೆ ಸಕ್ಕರೆ ಒಯ್ಯುವ ನಳಿಕೆಗಳು","g1i.cork":"ತೊಗಟೆಯ ನಿರ್ಜೀವ ಹೊರಪದರ","g1s1":"ಬೆಳೆದು ವಿಭಜಿಸುವುದು → ವರ್ಧನ ಅಂಗಾಂಶ; ವಿಶಿಷ್ಟಗೊಂಡದ್ದು → ಶಾಶ್ವತ ಅಂಗಾಂಶ","g1s2":"ಕೆಲಸ ಹೊಂದಿಸಿ: ಸಂಗ್ರಹ, ಆಧಾರ, ರಕ್ಷಣೆ ಅಥವಾ ಸಾಗಣೆ","g1a.tip":"ತುದಿ ವರ್ಧನ ಅಂಗಾಂಶ","g1a.husk":"ಸ್ಕ್ಲೆರೆಂಕೈಮಾ","g1a.stalk":"ಕೊಲೆಂಕೈಮಾ","g1a.wat":"ಕ್ಸೈಲಮ್","g1a.food":"ಫ್ಲೋಯಮ್","g1a.cork":"ಕಾರ್ಕ್ (ರಕ್ಷಣಾ ಅಂಗಾಂಶ)",
  "ex.root":"🌱 ಹೊಲದಲ್ಲಿ ಕಡಲೆ, ಮೆಕ್ಕೆಜೋಳದ ಬೇರುಗಳು",
  "ex.leaf":"🍃 ಶಾಲಾ ತೋಟದಲ್ಲಿ ಮಾವಿನ ಎಲೆ, ಹುಲ್ಲಿನ ಎಲೆ",
  "c.set.root":"ಹೊಲ: ಎರಡು ಸಸಿಗಳು",
  "c.set.leaf":"ಶಾಲಾ ತೋಟ: ಎರಡು ಎಲೆಗಳು",
  "t1.root.dico":"ದ್ವಿದಳ ಬೇರು (ಕಡಲೆ, ಹುರುಳಿ): 2 ರಿಂದ 4 ಕ್ಸೈಲಂ ತೋಳುಗಳು ಫ್ಲೋಯಂನೊಂದಿಗೆ ಪರ್ಯಾಯವಾಗಿ (ತ್ರಿಜ್ಯೀಯ ಕಟ್ಟುಗಳು), ಮೊದಲ ಕ್ಸೈಲಂ ಹೊರಗಿನ ಕಡೆ; ಕ್ಯಾಸ್ಪೇರಿಯನ್ ಪಟ್ಟಿಗಳಿರುವ ಅಂತಶ್ಚರ್ಮ, ಅದರ ಒಳಗೆ ಪರಿಚಕ್ರ, ತಿರುಳು ಕಡಿಮೆ ಅಥವಾ ಇಲ್ಲ. ನಂತರ ಕ್ಯಾಂಬಿಯಂ ರೂಪುಗೊಳ್ಳುವುದರಿಂದ ದ್ವಿದಳ ಬೇರುಗಳಲ್ಲಿ ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ ಆಗಬಹುದು.",
  "t1.root.mono":"ಏಕದಳ ಬೇರು (ಮೆಕ್ಕೆಜೋಳ, ಈರುಳ್ಳಿ): ಆರಕ್ಕಿಂತ ಹೆಚ್ಚು ಕ್ಸೈಲಂ ಕಟ್ಟುಗಳು (ಬಹುಮೂಲ) ಫ್ಲೋಯಂನೊಂದಿಗೆ ಪರ್ಯಾಯವಾಗಿ, ನಡುವೆ ದೊಡ್ಡ ತಿರುಳು, ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ ಇಲ್ಲ. ಅಂತಶ್ಚರ್ಮ ಮತ್ತು ಪರಿಚಕ್ರ ದ್ವಿದಳ ಬೇರಿನಂತೆಯೇ.",
  "t1.leaf.dico":"ದ್ವಿದಳ ಎಲೆ (ಮಾವು, ಸೂರ್ಯಕಾಂತಿ) ಪೃಷ್ಠೋದರ: ಮೇಲಿನ ಹೊರಚರ್ಮದ ಕೆಳಗೆ ಉದ್ದದ ಸ್ತಂಭ ಕೋಶಗಳು, ಕೆಳಗಿನದರ ಮೇಲೆ ಗಾಳಿ ಅವಕಾಶಗಳಿರುವ ಸಡಿಲ ಸ್ಪಂಜು ಕೋಶಗಳು; ಹೆಚ್ಚಿನ ಪತ್ರರಂಧ್ರಗಳು ಕೆಳಮೇಲ್ಮೈಯಲ್ಲಿ. ನರಗಳು ಕಟ್ಟು ಕವಚವಿರುವ ನಾಳ ಕಟ್ಟುಗಳು.",
  "t1.leaf.mono":"ಏಕದಳ ಎಲೆ (ಹುಲ್ಲು, ಮೆಕ್ಕೆಜೋಳ) ಸಮದ್ವಿಪಾರ್ಶ್ವ: ಪತ್ರಮಧ್ಯಕ ಸ್ತಂಭ, ಸ್ಪಂಜು ಎಂದು ಬೇರ್ಪಟ್ಟಿಲ್ಲ, ಪತ್ರರಂಧ್ರಗಳು ಎರಡೂ ಮೇಲ್ಮೈಗಳಲ್ಲಿ, ಮೇಲಿನ ಹೊರಚರ್ಮದ ದೊಡ್ಡ ಬುಲ್ಲಿಫಾರ್ಮ್ ಕೋಶಗಳು ನೀರು ಕಡಿಮೆಯಾದಾಗ ಎಲೆಯನ್ನು ಸುರುಳಿ ಮಾಡುತ್ತವೆ.",
  "t3.root":"ಒಂದು ಕಡಲೆ ಸಸಿ ಮತ್ತು ಒಂದು ಮೆಕ್ಕೆಜೋಳ ಸಸಿಯನ್ನು ಕಿತ್ತು ನೋಡಿ: ಕಡಲೆಗೆ ಒಂದು ಮುಖ್ಯ ತಾಯಿಬೇರು, ಮೆಕ್ಕೆಜೋಳಕ್ಕೆ ತಂತುಬೇರುಗಳ ಗೊಂಚಲು. ಅಡ್ಡಛೇದದಲ್ಲಿ ಹೊರಚರ್ಮದ ಬೇರುಕೂದಲುಗಳು ನೀರು ಹೀರುತ್ತವೆ, ಅದು ವಲ್ಕ, ಅಂತಶ್ಚರ್ಮ ದಾಟಿ ಕ್ಸೈಲಂ ತಲುಪುತ್ತದೆ.",
  "t3.leaf":"ಮಾವಿನ ಎಲೆ ಮತ್ತು ಹುಲ್ಲಿನ ಎಲೆಯನ್ನು ಬೆಳಕಿಗೆ ಹಿಡಿಯಿರಿ: ಮಾವಿನ ಮೇಲ್ಭಾಗ ಗಾಢ (ಸ್ತಂಭ ಅಂಗಾಂಶ), ಹುಲ್ಲು ಎರಡೂ ಕಡೆ ಒಂದೇ. ಎಲೆಯ ಕೆಳಚರ್ಮ ಸುಲಿದು ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಹಲವು ಪತ್ರರಂಧ್ರಗಳನ್ನು ನೋಡಿ.",
  "t5":"ಅಂಗಾಂಶಗಳು: ವಿಭಜಕ ಅಂಗಾಂಶಗಳು ವಿಭಜನೆಯಾಗುತ್ತವೆ (ಬೇರು, ಕಾಂಡದ ತುದಿಗಳಲ್ಲಿ ಅಗ್ರ, ಹುಲ್ಲಿನ ಗಿಣ್ಣುಗಳಲ್ಲಿ ಅಂತರ್ವೇಶಿ, ಪಾರ್ಶ್ವ: ನಾಳ ಕ್ಯಾಂಬಿಯಂ, ಕಾರ್ಕ್ ಕ್ಯಾಂಬಿಯಂ). ಶಾಶ್ವತ ಅಂಗಾಂಶಗಳು ಸರಳ (ಪ್ಯಾರೆಂಕೈಮಾ; ಮೂಲೆಗಳಲ್ಲಿ ದಪ್ಪವಾದ ಕೊಲೆಂಕೈಮಾ; ಸ್ಕ್ಲೆರೆಂಕೈಮಾ: ನಾರುಗಳು, ಕಲ್ಲುಕೋಶಗಳು) ಅಥವಾ ಸಂಕೀರ್ಣ: ಕ್ಸೈಲಂ (ಟ್ರೇಕಿಡ್‌ಗಳು, ನಾಳಗಳು, ಕ್ಸೈಲಂ ನಾರು, ಕ್ಸೈಲಂ ಪ್ಯಾರೆಂಕೈಮಾ), ಫ್ಲೋಯಂ (ಜರಡಿ ನಳಿಕೆಗಳು, ಸಹಕೋಶಗಳು, ಫ್ಲೋಯಂ ಪ್ಯಾರೆಂಕೈಮಾ, ಫ್ಲೋಯಂ ನಾರು).",
  "t6":"ಮೂರು ಅಂಗಾಂಶ ವ್ಯವಸ್ಥೆಗಳು: ಹೊರಚರ್ಮೀಯ (ಹೊರಚರ್ಮ, ಹೊರಪೊರೆ, ಹುರುಳಿ ಆಕಾರದ ಅಥವಾ ಹುಲ್ಲಿನಲ್ಲಿ ಡಂಬೆಲ್ ಆಕಾರದ ಕಾವಲು ಕೋಶಗಳಿರುವ ಪತ್ರರಂಧ್ರಗಳು, ರೋಮಗಳು), ನೆಲ (ವಲ್ಕ, ಪರಿಚಕ್ರ, ತಿರುಳು, ಪತ್ರಮಧ್ಯಕ) ಮತ್ತು ನಾಳ (ಕ್ಸೈಲಂ + ಫ್ಲೋಯಂ; ದ್ವಿದಳ ಕಾಂಡಗಳಲ್ಲಿ ಕ್ಯಾಂಬಿಯಂ ಇರುವ ತೆರೆದ ಕಟ್ಟುಗಳು, ಏಕದಳಗಳಲ್ಲಿ ಮುಚ್ಚಿದವು; ಬೇರುಗಳಲ್ಲಿ ತ್ರಿಜ್ಯೀಯ, ಕಾಂಡ, ಎಲೆಗಳಲ್ಲಿ ಸಂಯುಕ್ತ).",
  "t7":"ಅಸಹಜ ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ: ಕೆಲವು ಸಸ್ಯಗಳಲ್ಲಿ ದಪ್ಪವಾಗುವಿಕೆ ಅಸಾಮಾನ್ಯ. ಡ್ರಸೀನಾ ಮತ್ತು ಕೆಲವು ತಾಳೆಗಳಂತಹ ಏಕದಳಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ ಕ್ಯಾಂಬಿಯಂ ಇಲ್ಲ, ಆದರೆ ಕಟ್ಟುಗಳ ಹೊರಗೆ ದ್ವಿತೀಯ ಕ್ಯಾಂಬಿಯಂ ರೂಪುಗೊಂಡು ದಪ್ಪವಾಗುತ್ತವೆ; ಬೀಟ್‌ರೂಟ್‌ನಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಕ್ಯಾಂಬಿಯಂ ಉಂಗುರಗಳು ರೂಪುಗೊಳ್ಳುತ್ತವೆ, ಕತ್ತರಿಸಿದಾಗ ಅವು ಉಂಗುರಗಳಂತೆ ಕಾಣುತ್ತವೆ.",
  "c.xyl":"ಕ್ಸೈಲಂ",
  "c.endo":"ಅಂತಶ್ಚರ್ಮ",
  "c.cortex":"ವಲ್ಕ",
  "c.hairs":"ಬೇರುಕೂದಲುಗಳು",
  "c.root.mono":"ಏಕದಳ ಬೇರು: {n} ಕ್ಸೈಲಂ ಕಟ್ಟುಗಳು, ದೊಡ್ಡ ತಿರುಳು",
  "c.root.dico":"ದ್ವಿದಳ ಬೇರು: {n} ಕ್ಸೈಲಂ ತೋಳುಗಳು, ತ್ರಿಜ್ಯೀಯ",
  "c.upper":"ಮೇಲಿನ ಹೊರಚರ್ಮ",
  "c.lower":"ಕೆಳಗಿನ ಹೊರಚರ್ಮ",
  "c.pal":"ಸ್ತಂಭ ಅಂಗಾಂಶ",
  "c.spongy":"ಸ್ಪಂಜು ಅಂಗಾಂಶ",
  "c.bulli":"ಬುಲ್ಲಿಫಾರ್ಮ್ ಕೋಶಗಳು",
  "c.leaf.mono":"ಸಮದ್ವಿಪಾರ್ಶ್ವ: ಪತ್ರರಂಧ್ರ ಮೇಲೆ {u}, ಕೆಳಗೆ {l}",
  "c.leaf.dico":"ಪೃಷ್ಠೋದರ: ಪತ್ರರಂಧ್ರ ಮೇಲೆ {u}, ಕೆಳಗೆ {l}",
  "q5.coll":"ಮೂಲೆಗಳಲ್ಲಿ ದಪ್ಪ ಗೋಡೆಯ ಜೀವಂತ ಕೋಶಗಳು ಎಳೆಯ ಕಾಂಡಗಳಿಗೆ ಮತ್ತು ತೊಟ್ಟುಗಳಿಗೆ ಆಧಾರ ನೀಡುತ್ತವೆ. ಯಾವ ಅಂಗಾಂಶ?",
  "q5.fibre":"ದಪ್ಪ ಲಿಗ್ನಿನ್ ಗೋಡೆಯ ಉದ್ದ, ಸತ್ತ, ಕಿರಿದಾದ ಕೋಶಗಳು ಬಲ ನೀಡುತ್ತವೆ (ಸೆಣಬು, ತೆಂಗಿನ ನಾರು). ಯಾವ ಅಂಗಾಂಶ?",
  "q5.sieve":"ರಂಧ್ರಗಳಿರುವ ತುದಿಗೋಡೆಗಳ ಜೀವಂತ ನಳಿಕೆಗಳು ಆಹಾರ ಸಾಗಿಸುತ್ತವೆ; ಪಕ್ವವಾದಾಗ ಕೋಶಕೇಂದ್ರ ಇಲ್ಲ. ಯಾವ ಘಟಕ?",
  "q5.vessel":"ತುದಿಗಳಲ್ಲಿ ಜೋಡಿಸಿದ ಕೋಶಗಳ ಉದ್ದ ಸತ್ತ ನಳಿಕೆಗಳು ಆವೃತಬೀಜಿಗಳಲ್ಲಿ ನೀರು ಸಾಗಿಸುತ್ತವೆ. ಯಾವ ಘಟಕ?",
  "q5.comp":"ಜರಡಿ ನಳಿಕೆಯ ಪಕ್ಕದ ಸಣ್ಣ ಜೀವಂತ ಕೋಶ ಹೊಂಡಗಳು, ಪ್ಲಾಸ್ಮೋಡೆಸ್ಮಾಟಾ ಮೂಲಕ ಅದನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಯಾವ ಕೋಶ?",
  "q5.inter":"ಹುಲ್ಲಿನಲ್ಲಿ ಕತ್ತರಿಸಿದ ನಂತರವೂ ಕಾಂಡ ಗಿಣ್ಣಂತರಗಳ ಬುಡದಲ್ಲಿ ಬೆಳೆಯುತ್ತದೆ. ಯಾವ ವಿಭಜಕ ಅಂಗಾಂಶ?",
  "s5a":"ಜೀವಂತವೇ, ಸತ್ತದ್ದೇ? ಗೋಡೆ ತೆಳುವೇ, ದಪ್ಪವೇ? ಕೆಲಸ: ಆಧಾರ, ನೀರು, ಆಹಾರ ಅಥವಾ ಬೆಳವಣಿಗೆ?",
  "s5.coll":"ಜೀವಂತ, ಮೂಲೆಗಳಲ್ಲಿ ಪೆಕ್ಟಿನ್ ದಪ್ಪ → ಕೊಲೆಂಕೈಮಾ",
  "s5.fibre":"ಸತ್ತ, ಲಿಗ್ನಿನ್, ಉದ್ದ → ಸ್ಕ್ಲೆರೆಂಕೈಮಾ ನಾರುಗಳು",
  "s5.sieve":"ಆಹಾರ ಸಾಗಣೆ, ಜರಡಿ ಫಲಕಗಳು → ಜರಡಿ ನಳಿಕೆ ಘಟಕ (ಫ್ಲೋಯಂ)",
  "s5.vessel":"ನೀರಿನ ಸಾಗಣೆ, ತುದಿಗೋಡೆ ಇಲ್ಲ → ನಾಳ (ಕ್ಸೈಲಂ)",
  "s5.comp":"ಜರಡಿ ನಳಿಕೆಯನ್ನು ಜೀವಂತವಾಗಿಡುತ್ತದೆ → ಸಹಕೋಶ (ಫ್ಲೋಯಂ)",
  "s5.inter":"ಪಕ್ವ ಅಂಗಾಂಶಗಳ ನಡುವಿನ ವಿಭಜಕ → ಅಂತರ್ವೇಶಿ ವಿಭಜಕ ಅಂಗಾಂಶ",
  "a5.coll":"ಕೊಲೆಂಕೈಮಾ",
  "a5.fibre":"ಸ್ಕ್ಲೆರೆಂಕೈಮಾ (ನಾರುಗಳು)",
  "a5.sieve":"ಜರಡಿ ನಳಿಕೆ ಘಟಕ",
  "a5.vessel":"ಕ್ಸೈಲಂ ನಾಳ",
  "a5.comp":"ಸಹಕೋಶ",
  "a5.inter":"ಅಂತರ್ವೇಶಿ ವಿಭಜಕ ಅಂಗಾಂಶ",
  "q6":"ಬೇರಿನ ಅಡ್ಡಛೇದದಲ್ಲಿ {n} ಕ್ಸೈಲಂ ಕಟ್ಟುಗಳು {n} ಫ್ಲೋಯಂ ಕಟ್ಟುಗಳೊಂದಿಗೆ ಪರ್ಯಾಯವಾಗಿವೆ. ದ್ವಿದಳ ಬೇರೇ, ಏಕದಳ ಬೇರೇ?",
  "s6a":"ದ್ವಿದಳ ಬೇರುಗಳಲ್ಲಿ 2 ರಿಂದ 4 ಕ್ಸೈಲಂ ಕಟ್ಟುಗಳು; ಏಕದಳ ಬೇರುಗಳಲ್ಲಿ 6 ಕ್ಕಿಂತ ಹೆಚ್ಚು (ಬಹುಮೂಲ)",
  "s6.d":"{n} ಕ್ಸೈಲಂ ಕಟ್ಟುಗಳು: ಕಡಿಮೆ, ತೋಳುಗಳಂತೆ",
  "s6.m":"{n} ಕ್ಸೈಲಂ ಕಟ್ಟುಗಳು: ಅನೇಕ (ಬಹುಮೂಲ), ದೊಡ್ಡ ತಿರುಳಿನೊಂದಿಗೆ",
  "a6.d":"ದ್ವಿದಳ ಬೇರು",
  "a6.m":"ಏಕದಳ ಬೇರು",
  "q7":"ಒಂದು ಎಲೆಯ ಮೇಲ್ಮೈಯಲ್ಲಿ ಪ್ರತಿ mm² ಗೆ {u} ಪತ್ರರಂಧ್ರಗಳು, ಕೆಳಮೈಯಲ್ಲಿ {l} ಇವೆ. ಇದು ಪೃಷ್ಠೋದರವೇ (ದ್ವಿದಳ) ಸಮದ್ವಿಪಾರ್ಶ್ವವೇ (ಏಕದಳ)?",
  "s7a":"ಪೃಷ್ಠೋದರ ಎಲೆಗಳಲ್ಲಿ ಕೆಳಗೆ ಬಹಳ ಹೆಚ್ಚು ಪತ್ರರಂಧ್ರಗಳು; ಸಮದ್ವಿಪಾರ್ಶ್ವ ಎಲೆಗಳಲ್ಲಿ ಎರಡೂ ಕಡೆ ಸುಮಾರು ಸಮ",
  "s7.dv":"ಮೇಲಿಗಿಂತ ಕೆಳಗೆ ಬಹಳ ಹೆಚ್ಚು",
  "s7.iso":"ಎರಡೂ ಮೇಲ್ಮೈಗಳಲ್ಲಿ ಸುಮಾರು ಸಮ",
  "a7.dv":"ಪೃಷ್ಠೋದರ (ದ್ವಿದಳ)",
  "a7.iso":"ಸಮದ್ವಿಪಾರ್ಶ್ವ (ಏಕದಳ)",
  "name":"ಹೂಬಿಡುವ ಸಸ್ಯಗಳ ಅಂಗರಚನೆ: ಅಂಗಾಂಶಗಳು ಮತ್ತು ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ","short":"D ≈ 2 × ಉಂಗುರಗಳು × ಉಂಗುರದ ಅಗಲ",
  "fsub":"ದ್ವಿದಳ ಕಾಂಡದಲ್ಲಿ ನಾಳ ಕೇಂಬಿಯಂ ಪ್ರತಿ ವರ್ಷ ಒಂದು ದಾರು ಉಂಗುರ ಸೇರಿಸುತ್ತದೆ; ಏಕದಳ ಕಾಂಡದಲ್ಲಿ ಚದುರಿದ ಕಟ್ಟುಗಳು, ಕೇಂಬಿಯಂ ಇಲ್ಲ",
  "idea":"ಸಸ್ಯದ ಅಂಗಗಳು ವರ್ಧನ ಅಂಗಾಂಶಗಳು (ವಿಭಜಿಸುವ ಕೋಶಗಳು) ಮತ್ತು ಶಾಶ್ವತ ಅಂಗಾಂಶಗಳಿಂದ ಆಗಿವೆ: ಮೃದ್ವಂಗಾಂಶ, ಸ್ಥೂಲಕೋನಾಂಗಾಂಶ, ದೃಢಾಂಗಾಂಶ, ಮತ್ತು ಸಾಗಣೆ ಅಂಗಾಂಶಗಳು ಕ್ಸೈಲಂ, ಫ್ಲೋಯಂ; ಇವು ಹೊರಚರ್ಮ, ಮೂಲ, ನಾಳ ಅಂಗಾಂಶ ವ್ಯವಸ್ಥೆಗಳಾಗಿ ಜೋಡಣೆಯಾಗಿವೆ. ದ್ವಿದಳ ಕಾಂಡದಲ್ಲಿ ಕೇಂಬಿಯಂ ಇರುವ ತೆರೆದ ನಾಳ ಕಟ್ಟುಗಳು ಉಂಗುರದಲ್ಲಿವೆ; ಏಕದಳ ಕಾಂಡದಲ್ಲಿ ಅನೇಕ ಚದುರಿದ ಮುಚ್ಚಿದ ಕಟ್ಟುಗಳು. ದ್ವಿದಳ ಮರಗಳಲ್ಲಿ ನಾಳ ಕೇಂಬಿಯಂ ಪ್ರತಿ ವರ್ಷ ಹೊಸ ಕ್ಸೈಲಂ ಮಾಡುತ್ತದೆ: ತಿಳಿ ವಸಂತ ದಾರು ಮತ್ತು ಗಾಢ ಶರತ್ ದಾರು ಸೇರಿ ಒಂದು ವಾರ್ಷಿಕ ಉಂಗುರ. ಬೆಂಡು ಕೇಂಬಿಯಂ ಹೊರಗೆ ಬೆಂಡು ಮಾಡುತ್ತದೆ, ಅದೇ ತೊಗಟೆ.",
  "p.yrs":"ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆಯ ವರ್ಷಗಳು (ಉಂಗುರಗಳು)","p.w":"ಉಂಗುರದ ಅಗಲ","p.cot":"ಬೀಜದಳಗಳು (1 = ಏಕದಳ, 2 = ದ್ವಿದಳ)",
  "ex.rings":"🌳 ಉದ್ಯಾನದಲ್ಲಿ ಮರದ ಬುಡದ ವಾರ್ಷಿಕ ಉಂಗುರಗಳು","ex.stems":"🌽 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಏಕದಳ, ದ್ವಿದಳ ಕಾಂಡ","ex.celery":"🥬 ಅಡುಗೆಮನೆಯಲ್ಲಿ ಬಣ್ಣದ ನೀರಿನಲ್ಲಿ ಸೆಲರಿ","ex.cork":"🍾 ತೊಗಟೆಯಿಂದ ಬೆಂಡು ಹಲಗೆ, ಬಿರಡೆಗಳು",
  "mono":"ಏಕದಳ","dico":"ದ್ವಿದಳ","yrs":"{n} ವರ್ಷಗಳು",
  "v.n":"ವಾರ್ಷಿಕ ಉಂಗುರಗಳು","v.age":"ದಾರುವಿನ ವಯಸ್ಸು","v.wood":"ಸೇರಿದ ದಾರು (ತ್ರಿಜ್ಯ)","v.D":"ಕಾಂಡದ ವ್ಯಾಸ","v.C":"ಸುತ್ತಳತೆ","v.vb":"ನಾಳ ಕಟ್ಟುಗಳು","v.camb":"ನಾಳ ಕೇಂಬಿಯಂ",
  "vb.mono":"ಅನೇಕ, ಚದುರಿದ, ಮುಚ್ಚಿದ","vb.dico":"ಉಂಗುರದಲ್ಲಿ, ತೆರೆದ","camb.no":"ಇಲ್ಲ: ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ ಇಲ್ಲ","camb.yes":"ಇದೆ",
  "t1.sec":"{n} ಉಂಗುರಗಳು × {w} mm = ಪ್ರತಿ ಬದಿ {wood} cm ದಾರು, ಆದ್ದರಿಂದ ಕಾಂಡ ಸುಮಾರು {D} cm ಅಗಲ. ಉಂಗುರ ಎಣಿಸಿದರೆ ವಯಸ್ಸು: ಸುಮಾರು {n} ವರ್ಷಗಳು.",
  "t1.pri":"ಇನ್ನೂ ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ ಇಲ್ಲ: ಎಳೆಯ ದ್ವಿದಳ ಕಾಂಡದಲ್ಲಿ ನಾಳ ಕಟ್ಟುಗಳ ಒಂದು ಉಂಗುರ, ಕ್ಸೈಲಂ ಫ್ಲೋಯಂ ನಡುವೆ ಕೇಂಬಿಯಂ. ದಾರು ಬೆಳೆಯಲು ವರ್ಷಗಳ ಸ್ಲೈಡರ್ ಸರಿಸಿ.",
  "t1.mono":"ಏಕದಳ ಕಾಂಡದಲ್ಲಿ (ಮೆಕ್ಕೆಜೋಳ, ಹುಲ್ಲು, ಬಿದಿರು) ಅನೇಕ ಚದುರಿದ ಮುಚ್ಚಿದ ಕಟ್ಟುಗಳಿವೆ, ಕೇಂಬಿಯಂ ಇಲ್ಲ; ಆದ್ದರಿಂದ ವಾರ್ಷಿಕ ಉಂಗುರಗಳಿಲ್ಲ, ಕಾಂಡ ಹೆಚ್ಚು ದಪ್ಪವಾಗುವುದಿಲ್ಲ.",
  "t2.dico":"ಪ್ರತಿ ವರ್ಷ ಕೇಂಬಿಯಂ ವಸಂತದಲ್ಲಿ ಅಗಲವಾದ ತಿಳಿ ವಸಂತ ದಾರು (ದೊಡ್ಡ ನಾಳಗಳು), ಶರತ್ತಿನಲ್ಲಿ ಕಿರಿದಾದ ಗಾಢ ಶರತ್ ದಾರು (ಸಣ್ಣ ನಾಳಗಳು) ಮಾಡುತ್ತದೆ: ಎರಡೂ ಸೇರಿ ಒಂದು ಉಂಗುರ. ಹಳೆಯ ಒಳ ದಾರು ಗಾಢ ಅಂತರ್ದಾರು ಆಗುತ್ತದೆ; ಹೊರಗಿನ ರಸದಾರು ಇನ್ನೂ ನೀರು ಸಾಗಿಸುತ್ತದೆ.",
  "t2.mono":"ಪ್ರತಿ ಕಟ್ಟಿನಲ್ಲಿ ಕ್ಸೈಲಂ, ಫ್ಲೋಯಂ ಇವೆ ಆದರೆ ನಡುವೆ ಕೇಂಬಿಯಂ ಇಲ್ಲ (ಮುಚ್ಚಿದ); ಕಟ್ಟುಗಳ ಸುತ್ತ ಮೂಲ ಅಂಗಾಂಶ, ತೊಗಟೆ ಪದರ ಮತ್ತು ಮಜ್ಜೆ ಸ್ಪಷ್ಟವಾಗಿ ಬೇರೆಯಾಗಿಲ್ಲ.",
  "t3.rings":"ಅಗಲ ಉಂಗುರಗಳು ಒಳ್ಳೆಯ ಮಳೆಯ ವರ್ಷಗಳನ್ನು, ಕಿರಿದಾದ ಉಂಗುರಗಳು ಬರವನ್ನು ತೋರಿಸುತ್ತವೆ. ಮರದ ಉಂಗುರ ಓದುವುದು (ವೃಕ್ಷ ಕಾಲಗಣನೆ) ಮರದ ವಯಸ್ಸು ಮತ್ತು ಹಿಂದಿನ ವರ್ಷಗಳ ಹವಾಮಾನ ಹೇಳುತ್ತದೆ.",
  "t3.stems":"ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಸೂರ್ಯಕಾಂತಿ (ದ್ವಿದಳ) ಕಾಂಡದಲ್ಲಿ ಕಟ್ಟುಗಳು ಉಂಗುರದಲ್ಲಿ, ಮಧ್ಯೆ ಮಜ್ಜೆ; ಮೆಕ್ಕೆಜೋಳ (ಏಕದಳ) ಕಾಂಡದಲ್ಲಿ ಕಟ್ಟುಗಳು ಎಲ್ಲೆಡೆ ಚದುರಿ, ಪ್ರತಿಯೊಂದೂ ಚಿಕ್ಕ ತಲೆಬುರುಡೆಯಂತೆ.",
  "t3.celery":"ಸೆಲರಿ ದಂಟನ್ನು ಕೆಂಪು ಶಾಯಿಯಲ್ಲಿ ಇಡಿ: ಕೆಲವು ಗಂಟೆಗಳಲ್ಲಿ ಅದರ ಕ್ಸೈಲಂ ಎಳೆಗಳು ಕೆಂಪಾಗುತ್ತವೆ. ಅಡ್ಡಛೇದದ ಕೆಂಪು ಚುಕ್ಕೆಗಳು ನೀರನ್ನು ಮೇಲೆ ಒಯ್ಯುವ ನಾಳ ಕಟ್ಟುಗಳು.",
  "t3.cork":"ಬೆಂಡು ಕಾರ್ಕ್ ಓಕ್ ಮರದ ತೊಗಟೆಯಿಂದ ಬರುತ್ತದೆ. ಬೆಂಡು ಕೇಂಬಿಯಂ ಸೂಬರಿನ್ ತುಂಬಿದ ಸತ್ತ ಕೋಶಗಳ ಪದರಗಳನ್ನು ಮಾಡುತ್ತದೆ: ಹಗುರ, ನೀರು ನುಗ್ಗದ, ಸ್ಥಿತಿಸ್ಥಾಪಕ. ವಾತರಂಧ್ರಗಳು ಗಾಳಿಯನ್ನು ಒಳಗೆ ಬಿಡುತ್ತವೆ.",
  "t4":"ಕೇಳಿ: ತೆಂಗಿನ ಮರ ವರ್ಷಗಟ್ಟಲೆ ಸುಮಾರು ಅದೇ ದಪ್ಪದಲ್ಲಿ ಏಕಿರುತ್ತದೆ, ಮಾವಿನ ಮರ ಏಕೆ ದಪ್ಪವಾಗುತ್ತದೆ? ಕಿರಿದಾದ ಉಂಗುರ ಆ ವರ್ಷದ ಬಗ್ಗೆ ಏನು ಹೇಳುತ್ತದೆ?",
  "c.set.rings":"ಉದ್ಯಾನ: ಮರದ ಬುಡ","c.set.stems":"ಪ್ರಯೋಗಾಲಯ: ಎರಡು ಕಾಂಡ","c.set.celery":"ಅಡುಗೆಮನೆ: ಕೆಂಪು ನೀರಿನಲ್ಲಿ ಸೆಲರಿ","c.set.cork":"ಕಾರ್ಖಾನೆ: ತೊಗಟೆಯಿಂದ ಬೆಂಡು",
  "c.scat":"ಚದುರಿದ ಕಟ್ಟುಗಳು, ಕೇಂಬಿಯಂ ಇಲ್ಲ","c.ringvb":"ಉಂಗುರದಲ್ಲಿ ಕಟ್ಟುಗಳು","c.camb":"ಕೇಂಬಿಯಂ","c.cork":"ಬೆಂಡು (ತೊಗಟೆ)","c.wood":"ದಾರು (ಕ್ಸೈಲಂ)",
  "c.yr":"ವರ್ಷ {n}: ವ್ಯಾಸ {D} cm","c.monor":"ಏಕದಳ: ವಾರ್ಷಿಕ ಉಂಗುರ ಇಲ್ಲ","c.form":"D ≈ 2 × ({n} × {w} mm) + ಎಳೆಯ ಕಾಂಡ = {D} cm",
  "q1":"ಫಲಕದಲ್ಲಿ: ಸುಮಾರು {w} mm ಅಗಲದ {n} ವಾರ್ಷಿಕ ಉಂಗುರಗಳಿರುವ ಕಾಂಡ (ಬೀಜದಳಗಳು: {c}). ದಾರುವಿನ ವಯಸ್ಸೆಷ್ಟು, ಕಾಂಡ ಸುಮಾರು ಎಷ್ಟು ಅಗಲ?",
  "s1a":"ವರ್ಷಕ್ಕೆ ಒಂದು ಉಂಗುರ: ಸುಮಾರು {n} ವರ್ಷಗಳು","s1.mono":"ಏಕದಳ: ಕೇಂಬಿಯಂ ಇಲ್ಲ, ಉಂಗುರ ಇಲ್ಲ","s1.pri":"ಇನ್ನೂ ಉಂಗುರ ಇಲ್ಲ: ಪ್ರಾಥಮಿಕ ಬೆಳವಣಿಗೆ ಮಾತ್ರ",
  "a1":"ಸುಮಾರು {a} ವರ್ಷಗಳು; ಸುಮಾರು {D} cm ಅಗಲ",
  "q2":"ಒಂದು ಮರದ ದಾರು {D} cm ಅಗಲ, ಉಂಗುರಗಳು ಸರಾಸರಿ {w} mm. ಮರದ ವಯಸ್ಸು ಸುಮಾರು ಎಷ್ಟು?",
  "s2a":"ತ್ರಿಜ್ಯ = {D} cm ÷ 2 = {r} mm","q3":"ಪ್ರತಿ ವಾರ್ಷಿಕ ಉಂಗುರದಲ್ಲಿ {e} mm ವಸಂತ ದಾರು, {l} mm ಶರತ್ ದಾರು. {n} ವರ್ಷಗಳು ಎಷ್ಟು ದಾರು (ತ್ರಿಜ್ಯ) ಸೇರಿಸುತ್ತವೆ?",
  "s3a":"ಒಂದು ಉಂಗುರ = {e} + {l} = {w} mm",
  "q4":"ಸೆಲರಿಯ ಕ್ಸೈಲಂನಲ್ಲಿ ಕೆಂಪು ಬಣ್ಣ ಗಂಟೆಗೆ {v} cm ಏರುತ್ತದೆ. {h} cm ಏರಲು ಎಷ್ಟು ಸಮಯ?",
  "s4a":"ಸಮಯ = ಎತ್ತರ ÷ ವೇಗ","a4":"{x} ಗಂಟೆಗಳು"
 }
},
kw:{
  en:{law:["dorsiventral","isobilateral","bulliform","root anatomy","leaf anatomy","anatomy","annual ring","growth ring","secondary growth","vascular cambium","cork cambium","phellogen","vascular bundle","monocot stem","dicot stem","heartwood","sapwood","sclerenchyma","collenchyma","parenchyma","meristem","tissue system","periderm"],
    ex:{root:["root anatomy", "root section", "dicot root", "monocot root", "xylem bundles", "root hair", "endodermis", "pericycle"],leaf:["leaf anatomy", "leaf section", "dorsiventral", "isobilateral", "palisade", "spongy", "bulliform", "mesophyll"],rings:["annual ring","tree ring","stump","rings"],stems:["monocot","maize stem","sunflower stem","scattered"],celery:["celery","red water","coloured water","dye"],cork:["cork","bark"]},
    param:{w:["width"],yrs:["years"]},
    pt:["dorsiventral","isobilateral","bulliform","root anatomy","leaf anatomy","anatomy","annual ring","growth ring","tree ring","secondary growth","vascular cambium","cork cambium","phellogen","vascular bundle","monocot stem","dicot stem","heartwood","sapwood","sclerenchyma","collenchyma","parenchyma","tissue system","periderm","celery","cork","dendrochronolog"],
    mono:["monocot","maize stem","scattered"],dico:["dicot"],ring:["ring"],year:["year"]},
  es:{law:["dorsiventral","isobilateral","buliforme","anatomía de la hoja","anatomía de la raíz","anatomía","anillo anual","anillos anuales","crecimiento secundario","cámbium","felógeno","haz vascular","haces vasculares","duramen","albura","esclerénquima","parénquima","meristemo"],
    ex:{root:["anatomía de la raíz", "corte de raíz", "raíz de dicotiled", "raíz de monocotiled", "endodermis", "periciclo", "pelos radicales"],leaf:["anatomía de la hoja", "corte de hoja", "dorsiventral", "isobilateral", "empalizada", "buliforme", "mesófilo"],rings:["anillos","tocón"],stems:["monocotiledónea","tallo de maíz","dispersos"],celery:["apio","agua roja","agua coloreada"],cork:["corcho","corteza"]},
    param:{w:["ancho"],yrs:["años"]},
    pt:["dorsiventral","isobilateral","buliforme","anatomía de la hoja","anatomía de la raíz","anatomía","anillo anual","anillos anuales","crecimiento secundario","cámbium","felógeno","haces vasculares","duramen","albura","esclerénquima","apio","corcho"],
    mono:["monocotiled","maíz"],dico:["dicotiled"],ring:["anillo"],year:["año"]},
  hi:{law:["पृष्ठाधारी","समद्विपार्श्विक","आवर्ध त्वक्","शारीर","वार्षिक वलय","द्वितीयक वृद्धि","संवहन एधा","कॉर्क एधा","संवहन बंडल","अंतःकाष्ठ","रसकाष्ठ","दृढ़ ऊतक","मृदूतक","विभज्योतक"],
    ex:{root:["जड़ की काट", "जड़ की आंतरिक", "अंतस्त्वचा", "परिरंभ", "मूलरोम", "जड़ की शारीर"],leaf:["पत्ती की काट", "पृष्ठाधारी", "समद्विपार्श्विक", "खंभ ऊतक", "पर्णमध्योतक", "आवर्ध त्वक्"],rings:["वार्षिक वलय","ठूँठ","वलय"],stems:["एकबीजपत्री","मक्का का तना","बिखरे"],celery:["सेलरी","लाल पानी"],cork:["कॉर्क","काग","छाल"]},
    param:{w:["चौड़ाई"],yrs:["वर्ष"]},
    pt:["पृष्ठाधारी","समद्विपार्श्विक","आवर्ध त्वक्","शारीर","वार्षिक वलय","द्वितीयक वृद्धि","संवहन एधा","कॉर्क एधा","संवहन बंडल","अंतःकाष्ठ","रसकाष्ठ","सेलरी","कॉर्क"],
    mono:["एकबीजपत्री","मक्का"],dico:["द्विबीजपत्री"],ring:["वलय"],year:["वर्ष"]},
  te:{law:["పృష్ఠోదర","సమద్విపార్శ్వ","బుల్లిఫామ్","అంతర్నిర్మాణ","వార్షిక వలయ","ద్వితీయ వృద్ధి","నాళికా కేంబియం","బెండు కేంబియం","నాళికా పుంజ","అంతర్దారువు","రసదారువు","దృఢకణజాల","మృదుకణజాల","విభాజ్య కణజాల"],
    ex:{root:["వేరు అడ్డుకోత", "వేరు అంతర్నిర్మాణ", "అంతశ్చర్మ", "పరిచక్ర", "మూలకేశ"],leaf:["ఆకు అడ్డుకోత", "పృష్ఠోదర", "సమద్విపార్శ్వ", "స్తంభ కణజాల", "పత్రాంతర", "బుల్లిఫామ్"],rings:["వార్షిక వలయ","మొద్దు","వలయాలు"],stems:["ఏకదళబీజ","మొక్కజొన్న","చెదిరిన"],celery:["సెలెరీ","ఎర్ర నీటి"],cork:["బెండు","బెరడు","బిరడా"]},
    param:{w:["వెడల్పు"],yrs:["సంవత్సరాలు"]},
    pt:["పృష్ఠోదర","సమద్విపార్శ్వ","బుల్లిఫామ్","అంతర్నిర్మాణ","వార్షిక వలయ","ద్వితీయ వృద్ధి","కేంబియం","నాళికా పుంజ","అంతర్దారువు","రసదారువు","సెలెరీ","బెండు"],
    mono:["ఏకదళ","మొక్కజొన్న"],dico:["ద్విదళ"],ring:["వలయ"],year:["సంవత్సర","ఏళ్ల"]},
  ta:{law:["இருபக்க வேறுபாடு","இருபக்கச் சம","புல்லிஃபார்ம்","உள்ளமைப்பியல்","ஆண்டு வளைய","இரண்டாம் நிலை வளர்ச்சி","வாஸ்குலார் கேம்பியம்","தக்கை கேம்பியம்","வாஸ்குலார் கற்றை","வைரக்கட்டை","மென்கட்டை","ஸ்கிளீரன்கைமா","பாரன்கைமா","ஆக்குத்திசு"],
    ex:{root:["வேர் குறுக்குவெட்டு", "வேரின் உள்ளமைப்பு", "அகத்தோல்", "பெரிசைக்கிள்", "வேர்த்தூவி"],leaf:["இலை குறுக்குவெட்டு", "இருபக்க வேறுபாடு", "இருபக்கச் சம", "பாலிசேடு", "இலையிடைத்திசு", "புல்லிஃபார்ம்"],rings:["ஆண்டு வளைய","மரக்கட்டை","வளையங்கள்"],stems:["ஒருவித்திலை","மக்காச்சோள","சிதறிய"],celery:["செலரி","சிவப்பு நீர்"],cork:["தக்கை","பட்டை"]},
    param:{w:["அகலம்"],yrs:["ஆண்டுகள்"]},
    pt:["இருபக்க வேறுபாடு","இருபக்கச் சம","புல்லிஃபார்ம்","உள்ளமைப்பியல்","ஆண்டு வளைய","இரண்டாம் நிலை வளர்ச்சி","கேம்பியம்","வாஸ்குலார் கற்றை","வைரக்கட்டை","செலரி","தக்கை"],
    mono:["ஒருவித்திலை","மக்காச்சோள"],dico:["இருவித்திலை"],ring:["வளைய"],year:["ஆண்டு","வயது"]},
  kn:{law:["ಪೃಷ್ಠೋದರ","ಸಮದ್ವಿಪಾರ್ಶ್ವ","ಬುಲ್ಲಿಫಾರ್ಮ್","ಅಂಗರಚನೆ","ವಾರ್ಷಿಕ ಉಂಗುರ","ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ","ನಾಳ ಕೇಂಬಿಯಂ","ಬೆಂಡು ಕೇಂಬಿಯಂ","ನಾಳ ಕಟ್ಟು","ಅಂತರ್ದಾರು","ರಸದಾರು","ದೃಢಾಂಗಾಂಶ","ಮೃದ್ವಂಗಾಂಶ","ವರ್ಧನ ಅಂಗಾಂಶ"],
    ex:{root:["ಬೇರಿನ ಅಡ್ಡಛೇದ", "ಬೇರಿನ ಅಂತರರಚನೆ", "ಅಂತಶ್ಚರ್ಮ", "ಪರಿಚಕ್ರ", "ಬೇರುಕೂದಲು"],leaf:["ಎಲೆಯ ಅಡ್ಡಛೇದ", "ಪೃಷ್ಠೋದರ", "ಸಮದ್ವಿಪಾರ್ಶ್ವ", "ಸ್ತಂಭ ಅಂಗಾಂಶ", "ಪತ್ರಮಧ್ಯಕ", "ಬುಲ್ಲಿಫಾರ್ಮ್"],rings:["ವಾರ್ಷಿಕ ಉಂಗುರ","ಮರದ ಬುಡ","ಉಂಗುರಗಳು"],stems:["ಏಕದಳ","ಮೆಕ್ಕೆಜೋಳ","ಚದುರಿದ"],celery:["ಸೆಲರಿ","ಕೆಂಪು ನೀರು"],cork:["ಬೆಂಡು","ತೊಗಟೆ","ಬಿರಡೆ"]},
    param:{w:["ಅಗಲ"],yrs:["ವರ್ಷಗಳು"]},
    pt:["ಪೃಷ್ಠೋದರ","ಸಮದ್ವಿಪಾರ್ಶ್ವ","ಬುಲ್ಲಿಫಾರ್ಮ್","ಅಂಗರಚನೆ","ವಾರ್ಷಿಕ ಉಂಗುರ","ದ್ವಿತೀಯ ಬೆಳವಣಿಗೆ","ಕೇಂಬಿಯಂ","ನಾಳ ಕಟ್ಟು","ಅಂತರ್ದಾರು","ಸೆಲರಿ","ಬೆಂಡು"],
    mono:["ಏಕದಳ","ಮೆಕ್ಕೆಜೋಳ"],dico:["ದ್ವಿದಳ"],ring:["ಉಂಗುರ"],year:["ವರ್ಷ"]}
}
});
})(window.TB);
