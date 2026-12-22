// Human Reproduction (gametogenesis, menstrual cycle, fertilisation, early development) — STEM Arcade Teacher Board topic. NCERT class 12 level,
// general science education only: schematic shapes, hormone graph, cell counts. One file = one topic, every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint}=TB;
const ID='reproduction', tx=TB.tr(ID);
const EXS=['sperm','egg','cycle','embryo','preg'];
// pregnancy (textbook milestones, weeks from the start of pregnancy): heart, limbs and digits, organ systems, first movements and hair, eyelids and body hair, ready for birth
const MS=[4,8,12,20,24,38], msK=w=>{ let k=-1; MS.forEach((m,i)=>{ if(w>=m) k=i; }); return k; };
// relative hormone levels in pregnancy (shapes only): hCG peaks near week 10; progesterone, oestrogen and hPL rise steadily
const PH=[['h.hcg','#26a69a',w=>0.1+0.85*Math.exp(-Math.pow((w-10)/4,2))+0.12/(1+Math.exp(-(w-16)))],['h.pro','#ffa726',w=>0.1+0.85*w/40],['h.est','#ab47bc',w=>0.06+0.8*Math.pow(w/40,1.6)],['h.hpl','#8d6e63',w=>0.04+0.75*Math.pow(w/40,1.3)]];
const N=(v,d,a,b)=>{ v=+v; return isFinite(v)?clamp(v,a,b):d; };
const exId=ex=>EXS.includes(ex&&ex.id)?ex.id:'cycle';
const G=(x,m,s)=>Math.exp(-((x-m)/s)*((x-m)/s));
// relative hormone levels (0…1) on day x of a cycle with ovulation on day ov (textbook curve shapes)
const HM=[['h.fsh','#42a5f5',(x,ov)=>0.22+0.18*G(x,3,3)+0.38*G(x,ov-0.5,1.3)],['h.lh','#ef5350',(x,ov)=>0.12+0.85*G(x,ov-0.5,1.1)],
  ['h.est','#ab47bc',(x,ov)=>0.15+0.72*G(x,ov-1.5,2.6)+0.3*G(x,ov+7,3)],['h.pro','#ffa726',(x,ov)=>0.05+0.85*G(x,ov+7,3.3)]];
const phase=(d,ov)=>d<=5?0:d<ov-1?1:d<=ov?2:3;
const devK=e=>e<0?0:e===0?1:e<=2?2:e<=4?3:e===5?4:e<=7?5:6;
TB.topic({
id:ID, subj:'bio', ord:74, short:'2n = 46 → n = 23',
hint:[],
// gametogenesis / cycle / early-development words beat meiosis, endocrine and plant fertilisation
route:[{kw:'hr',s:18}],
formula:'ovulation ≈ L − 14;  1 → 4 sperm,  1 → 1 ovum',
params:{ d:{l:'p.d',min:1,max:35,step:1}, L:{l:'p.L',min:21,max:35,step:1}, n:{l:'p.n',min:1,max:100,step:1}, w:{l:'p.w',min:1,max:40,step:1} },
examples:[
  {id:'sperm',set:{d:14,L:28,n:10,w:20}},
  {id:'egg',set:{d:12,L:28,n:5,w:20}},
  {id:'cycle',set:{d:14,L:28,n:10,w:20}},
  {id:'embryo',set:{d:20,L:28,n:1,w:20}},
  {id:'preg',set:{d:14,L:28,n:1,w:20}}
],
calc(p){ const L=Math.round(N(p.L,28,21,35)), d=Math.round(clamp(N(p.d,14,1,35),1,L)), n=Math.round(N(p.n,10,1,1e4)), ov=L-14, e=d-ov;
  const lv=HM.map(h=>h[2](d,ov)); let hi=0; lv.forEach((v,i)=>{ if(v>lv[hi]) hi=i; });
  const w=Math.round(N(p.w,20,1,40)), mk=msK(w), tri=w<=12?1:w<=24?2:3;
  return {L,d,n,ov,e,ph:phase(d,ov),hi,sp:4*n,k:devK(e),w,mk,tri}; },
vals(p,r,ex){ return [[tx('v.day'),tx('c.now',{d:r.d})+' / '+r.L],[tx('v.ph'),tx('ph.'+r.ph)],[tx('v.ov'),tx('c.now',{d:r.ov})],[tx('v.hi'),tx(HM[r.hi][0])],
  [tx('v.sp'),fmt(r.n)+' → '+fmt(r.sp)],[tx('v.ova'),fmt(r.n)+' → '+fmt(r.n)],[tx('v.chr'),'46 → 23'],[tx('v.dev'),tx('dv.'+r.k)],[tx('p.w'),String(r.w)+' · '+tx('tri.'+r.tri)],[tx('v.ms'),r.mk<0?tx('ms.n'):tx('ms.'+r.mk)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=exId(ex), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and names are filled in with {placeholders}.
  const v={n:fmt(r.n),sp:fmt(r.sp),w:r.w,tri:tx('tri.'+r.tri),ms:r.mk<0?tx('ms.n'):tx('ms.'+r.mk),d:r.d,L:r.L,ov:r.ov,ph:tx('ph.'+r.ph),hi:tx(HM[r.hi][0]),e:r.e};
  if(id==='sperm'||id==='egg'){ const sp=id==='sperm';
    out.push(S(sp?'spIntro':'egIntro',v));
    out.push(S('meio'));
    out.push(sp?S('spMake',v):S(r.n===1?'egMake1':'egMake',v));
    out.push(sp?S(r.n===1?'spCmp1':'spCmp',v):S('egCmp',v));
    out.push(S('tryN')); return out; }
  if(id==='preg'){ out.push(S('preg',v));
    out.push(S('pregIdea'));
    out.push(S('mile',v));
    out.push(S('pregDoc'));
    out.push(S('tryW')); return out; }
  out.push(S('cyc',v));
  out.push(S('horm'));
  out.push(S('ovu',v));
  if(id==='embryo') out.push(r.e<0?S('before',v):r.e===0?S('ovuDay'):S(r.e===1?'after1':'after',Object.assign({dev:S('dev'+r.k)},v)));
  else out.push(S('cycDoc'));
  out.push(S('tryD'));
  return out; },
talk(p,r,ex){ return this._talkG1(p,r,ex).concat([tx('g1t1'),tx('g1t2'),tx('g1t3')]); },
_talkG1(p,r,ex){ const id=exId(ex);
  return [tx('t1',{d:r.d,L:r.L,ph:tx('ph.'+r.ph),ov:r.ov,h:tx(HM[r.hi][0])}),tx('t2',{n:fmt(r.n),s:fmt(r.sp)}),tx('t3.'+id),tx('t4'),tx('t5',{w:r.w,t:tx('tri.'+r.tri),m:r.mk<0?tx('ms.n'):tx('ms.'+r.mk)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, id=exId(ex), T=fin?99:t%8, sweep=fin?r.d:1+(r.d-1)*clamp(T/3,0,1);
  const BG={sperm:['#e8eaf6','#c5cae9'],egg:['#fce4ec','#f8bbd0'],cycle:['#e0f7fa','#b2ebf2'],embryo:['#f3e5f5','#e1bee7'],preg:['#fff3e0','#ffe0b2']}[id];
  sky(c,W,H,BG[0],BG[1]);
  label(c,tx('c.set.'+id),290,26,'#1e2240',15);
  c.fillStyle=THEME.panel; rr(c,12,48,556,484,14); c.fill();
  const txt=(s,x,y,col,f,al,mw)=>{ c.fillStyle=col; c.font=f+' '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw||520); };
  if(id==='sperm'){ // schematic cross-section of a seminiferous tubule: cells move from the wall to the centre as they mature
    const cx=170, cy=220, R=140; c.fillStyle='#ffe0b2'; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill(); c.strokeStyle='#8d6e63'; c.lineWidth=4; c.stroke();
    c.fillStyle='#fff8e1'; c.beginPath(); c.arc(cx,cy,34,0,7); c.fill();
    const L5=[[124,6,'#8d6e63',22],[100,9,'#7e57c2',18],[78,6,'#42a5f5',16],[60,4,'#26a69a',20]];
    L5.forEach(([rad,sz,col,cnt])=>{ for(let i=0;i<cnt;i++){ const a=i/cnt*6.283+rad*0.01; c.fillStyle=col; c.beginPath(); c.arc(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad,sz,0,7); c.fill(); } });
    for(let i=0;i<16;i++){ const a=i/16*6.283, hx=cx+Math.cos(a)*46, hy=cy+Math.sin(a)*46; c.strokeStyle='#ef5350'; c.lineWidth=1.5; c.beginPath(); c.moveTo(hx,hy);
      for(let k=1;k<=6;k++){ const rr2=46-k*4, w=fin?0:Math.sin(t*8+k+i)*3; c.lineTo(cx+Math.cos(a)*rr2-Math.sin(a)*w,cy+Math.sin(a)*rr2+Math.cos(a)*w); } c.stroke();
      c.fillStyle='#c62828'; c.beginPath(); c.ellipse(hx,hy,4,2.5,a,0,7); c.fill(); }
    const cols=['#8d6e63','#7e57c2','#42a5f5','#26a69a','#c62828'];
    for(let i=0;i<5;i++){ const y=110+i*44; c.fillStyle=cols[i]; c.beginPath(); c.arc(340,y,8,0,7); c.fill(); txt(tx('sl.'+i),356,y,THEME.ink,'700 12px','left',200); }
    c.fillStyle='rgba(128,128,128,0.15)'; rr(c,28,384,524,132,12); c.fill();
    const fl=[['1','2n'],['1','2n'],['2','n'],['4','n'],['4','n']];
    fl.forEach(([k,pl],i)=>{ const x=70+i*104; c.fillStyle=cols[i]; c.beginPath(); c.arc(x,420,13,0,7); c.fill(); txt(k+' × '+fmt(r.n),x,446,THEME.ink,'800 13px'); txt(pl,x,466,THEME.muted,'700 11px'); if(i<4) txt('→',x+52,420,THEME.gold,'900 16px'); });
    txt(tx('c.sflow',{n:fmt(r.n),s:fmt(r.sp)}),290,498,THEME.gold,'800 13px'); }
  else if(id==='egg'){ // schematic ovary: follicle stages around the edge; the one matching this day glows
    const cx=180, cy=214, st=r.d<r.ov-7?1:r.d<r.ov-3?2:r.d<r.ov?3:r.d===r.ov?4:5, glow=fin?1:0.6+0.4*Math.sin(t*4);
    c.fillStyle='#f8bbd0'; c.beginPath(); c.ellipse(cx,cy,158,118,0,0,7); c.fill(); c.strokeStyle='#ad1457'; c.lineWidth=3; c.stroke();
    const pos=[[-110,-40,10],[-60,-80,15],[20,-86,22],[100,-36,34],[104,52,30],[10,78,26]];
    pos.forEach(([dx,dy,s],i)=>{ const x=cx+dx, y=cy+dy;
      if(i===st){ c.strokeStyle=THEME.gold; c.lineWidth=4; c.globalAlpha=glow; c.beginPath(); c.arc(x,y,s+8,0,7); c.stroke(); c.globalAlpha=1; }
      if(i<5){ c.fillStyle='#fff3e0'; c.beginPath(); c.arc(x,y,s,0,7); c.fill(); c.strokeStyle='#ef6c00'; c.lineWidth=2; c.stroke();
        if(i>=2){ c.fillStyle='#b3e5fc'; c.beginPath(); c.arc(x+s*0.15,y,s*0.55,0,7); c.fill(); }
        const ox=i>=2?x-s*0.55:x, oy=y; c.fillStyle='#e91e63'; c.beginPath(); c.arc(ox,oy,Math.min(7,3+s*0.15),0,7); c.fill();
        if(i===4){ const k=fin?1:(t*0.5)%1; c.fillStyle='#e91e63'; c.beginPath(); c.arc(x+s+18*k,y-6-14*k,6,0,7); c.fill(); } }
      else { c.fillStyle='#fdd835'; c.beginPath(); c.arc(x,y,s,0,7); c.fill(); c.strokeStyle='#f9a825'; c.lineWidth=2; c.stroke(); }
      txt(String(i+1),x,y-s-10,THEME.ink,'800 11px'); });
    for(let i=0;i<6;i++){ const y=96+i*42; c.fillStyle=i===st?THEME.gold:THEME.muted; c.beginPath(); c.arc(366,y,9,0,7); c.fill(); txt(String(i+1),366,y,'#1e2240','800 10px'); txt(tx('fl.'+i),382,y,i===st?THEME.gold:THEME.ink,(i===st?'800':'600')+' 12px','left',176); }
    c.fillStyle='rgba(128,128,128,0.15)'; rr(c,28,370,524,146,12); c.fill();
    txt(tx('c.of1',{n:fmt(r.n)}),290,396,THEME.ink,'800 13px'); txt('↓ '+tx('c.mei1'),290,420,THEME.muted,'700 12px');
    txt(tx('c.of2',{n:fmt(r.n)}),290,444,THEME.ink,'800 13px'); txt('↓ '+tx('c.mei2'),290,468,THEME.muted,'700 12px');
    txt(tx('c.of3',{n:fmt(r.n)}),290,494,THEME.gold,'800 13px'); }
  else if(id==='cycle'){ // ovary events and the thickness of the uterine lining through the cycle
    const x0=50, x1=540, X=dd=>x0+(dd-1)/(r.L-1)*(x1-x0), th=dd=>dd<=5?0.95-0.7*(dd-1)/4:dd<=r.ov?0.25+0.45*(dd-5)/Math.max(1,r.ov-5):0.7+0.3*Math.min(1,(dd-r.ov)/6);
    txt(tx('c.fol'),290,84,THEME.ink,'800 13px');
    for(let dd=1;dd<=r.L;dd+=Math.max(1,Math.round(r.L/9))){ const x=X(dd); if(dd<r.ov){ const s=4+16*(dd/r.ov); c.fillStyle='#fff3e0'; c.beginPath(); c.arc(x,130,s,0,7); c.fill(); c.strokeStyle='#ef6c00'; c.lineWidth=2; c.stroke(); }
      else { const s=8+14*G(dd,r.ov+7,4); c.fillStyle='#fdd835'; c.beginPath(); c.arc(x,130,s,0,7); c.fill(); } }
    c.strokeStyle=THEME.force; c.lineWidth=2; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(r.ov),100); c.lineTo(X(r.ov),380); c.stroke(); c.setLineDash([]);
    label(c,tx('c.ov'),X(r.ov),168,THEME.force,12);
    txt(tx('c.endo'),290,196,THEME.ink,'800 13px');
    c.fillStyle='#f48fb1'; c.beginPath(); c.moveTo(x0,380); for(let dd=1;dd<=r.L;dd+=0.5) c.lineTo(X(dd),380-140*th(dd)); c.lineTo(x1,380); c.closePath(); c.fill();
    c.fillStyle='#c2185b'; c.fillRect(x0,380,x1-x0,8);
    const pc=['#e57373','#64b5f6','#ffd54f','#81c784'], seg=[[1,5],[6,r.ov-2],[r.ov-1,r.ov],[r.ov+1,r.L]];
    seg.forEach(([a,b],i)=>{ c.fillStyle=pc[i]; c.fillRect(X(a)-4,398,Math.max(6,X(b)-X(a)+8),14); });
    for(let i=0;i<4;i++){ const y=432+i*22; c.fillStyle=pc[i]; c.fillRect(60,y-6,14,12); txt(tx('ph.'+i),82,y,i===r.ph?THEME.gold:THEME.ink,(i===r.ph?'800':'600')+' 12px','left',300); }
    const xs=X(sweep); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(xs,100); c.lineTo(xs,414); c.stroke();
    label(c,tx('c.now',{d:r.d}),Math.min(500,Math.max(80,X(r.d))),60,THEME.gold,12); }
  else if(id==='preg'){ // pregnancy as a timeline (weeks), the placenta's hormones, and the feedback loop of parturition: text and simple shapes only
    const x0=50, x1=530, X=w=>x0+(x1-x0)*(w-1)/39, wn=fin?r.w:Math.max(1,Math.round(1+(r.w-1)*clamp(T/3,0,1)));
    txt(tx('c.ptl'),290,80,THEME.ink,'800 13px');
    [[1,12,'rgba(129,199,132,0.35)'],[13,24,'rgba(100,181,246,0.35)'],[25,40,'rgba(255,183,77,0.35)']].forEach(([a,b,col],i)=>{ c.fillStyle=col; c.fillRect(X(a),100,X(b)-X(a),26); txt(tx('tri.'+(i+1)),(X(a)+X(b))/2,113,THEME.ink,'700 11px','center',X(b)-X(a)-4); });
    MS.forEach((m,i)=>{ const x=X(m), on=r.mk===i; c.fillStyle=on?THEME.gold:(r.w>=m?THEME.good:THEME.muted); c.beginPath(); c.arc(x,140,on?8:6,0,7); c.fill(); txt(String(m),x,156,THEME.muted,'700 10px'); });
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(X(wn),94); c.lineTo(X(wn),132); c.stroke();
    label(c,tx('c.wk',{w:r.w}),clamp(X(r.w),80,500),182,THEME.force,13);
    txt(r.mk<0?tx('ms.n'):tx('ms.'+r.mk),290,210,THEME.gold,'800 13px','center',520);
    c.fillStyle='rgba(128,128,128,0.15)'; rr(c,28,232,250,150,10); c.fill();
    txt(tx('c.plac'),40,250,THEME.gold,'800 12px','left',230); ['c.pl4','c.pl5','c.pl6','c.pl7'].forEach((k,i)=>txt(tx(k),40,274+i*24,THEME.ink,'600 11px','left',230));
    c.fillStyle='rgba(128,128,128,0.15)'; rr(c,290,232,262,150,10); c.fill();
    txt(tx('c.part'),302,250,THEME.gold,'800 12px','left',240);
    const nd=[[421,282],[500,350],[342,350]], k3=fin?-1:Math.floor(T*1.2)%3;
    nd.forEach(([x,y],i)=>{ c.fillStyle=i===k3?THEME.gold:THEME.vel; c.beginPath(); c.arc(x,y,9,0,7); c.fill(); txt(tx('pt.'+i),x,y+(i===0?-0:18)+(i===0?16:0),THEME.ink,'700 10px','center',120); });
    c.strokeStyle=THEME.muted; c.lineWidth=2; [[0,1],[1,2],[2,0]].forEach(([a,b])=>{ const [ax,ay]=nd[a],[bx,by]=nd[b]; c.beginPath(); c.moveTo(ax+(bx-ax)*0.2,ay+(by-ay)*0.2); c.lineTo(ax+(bx-ax)*0.75,ay+(by-ay)*0.75); c.stroke(); });
    c.fillStyle='rgba(128,128,128,0.15)'; rr(c,28,396,524,118,10); c.fill();
    txt(tx('c.lact'),40,414,THEME.gold,'800 12px','left',500); txt(tx('c.lac1'),40,440,THEME.ink,'600 11px','left',500); txt(tx('c.lac2'),40,464,THEME.ink,'600 11px','left',500);
    // right: relative hormone levels through pregnancy, this week marked
    c.fillStyle=THEME.panel; rr(c,580,48,368,484,14); c.fill(); label(c,tx('c.pgraph'),764,70,THEME.gold,13);
    const gx0=604, gx1=932, gy0=100, gy1=330, GX=w=>gx0+(w-1)/39*(gx1-gx0), GY=v=>gy1-(gy1-gy0)*v;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy1); c.lineTo(gx1,gy1); c.stroke();
    PH.forEach(([k,col,f])=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let w=1;w<=40;w+=0.5){ const x=GX(w), y=GY(f(w)); w===1?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); c.fillStyle=col; c.beginPath(); c.arc(GX(wn),GY(f(wn)),5,0,7); c.fill(); });
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(GX(wn),gy0-6); c.lineTo(GX(wn),gy1+6); c.stroke();
    [1,12,24,40].forEach(w=>txt(String(w),GX(w),gy1+18,THEME.muted,'700 11px')); txt(tx('c.wkx'),764,gy1+36,THEME.muted,'700 11px','center',300);
    PH.forEach(([k,col],i)=>{ const x=604+(i%2)*170, y=396+Math.floor(i/2)*26; c.fillStyle=col; c.fillRect(x,y-4,18,8); txt(tx(k),x+24,y,THEME.ink,'600 12px','left',140); });
    txt(tx('c.wk',{w:r.w})+' · '+tx('tri.'+r.tri),764,470,THEME.gold,'800 13px','center',350);
    txt(tx('c.note2'),764,500,THEME.muted,'700 11px','center',350);
    return; }
  else { // fertilisation and the first week of development, as cell biology
    const e=r.e, k=r.k, xs=[60,140,220,300,380,470], y=200;
    txt(tx('c.tube'),290,84,THEME.ink,'800 13px');
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(40,y); c.lineTo(530,y); c.stroke(); c.setLineDash([]);
    c.fillStyle='#f48fb1'; c.fillRect(430,y+40,110,16);
    const ic=e<=0?0:e===1?1:e===2?2:e<=4?3:e===5?4:5;
    xs.forEach((x,i)=>{ const on=i===ic, R=24;
      if(on){ c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); c.arc(x,i===5?y+18:y,R+9+(fin?0:2*Math.sin(t*4)),0,7); c.stroke(); }
      c.fillStyle='#fce4ec'; c.strokeStyle='#ad1457'; c.lineWidth=2;
      if(i===0){ c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.fillStyle='#e91e63'; c.beginPath(); c.arc(x,y,6,0,7); c.fill();
        for(let j=0;j<3;j++){ const a=2.4+j*0.5, dd=fin?34:34+8*Math.sin(t*3+j); c.strokeStyle='#5c6bc0'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x+Math.cos(a)*dd,y+Math.sin(a)*dd); c.lineTo(x+Math.cos(a)*(dd+16),y+Math.sin(a)*(dd+16)); c.stroke(); c.fillStyle='#3949ab'; c.beginPath(); c.arc(x+Math.cos(a)*dd,y+Math.sin(a)*dd,3,0,7); c.fill(); } }
      else if(i===1){ c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); c.fillStyle='#8e24aa'; c.beginPath(); c.arc(x-6,y,5,0,7); c.arc(x+6,y,5,0,7); c.fill(); }
      else if(i===2){ [[-10,-10],[10,-10],[-10,10],[10,10]].forEach(([a,b])=>{ c.fillStyle='#fce4ec'; c.beginPath(); c.arc(x+a,y+b,11,0,7); c.fill(); c.stroke(); }); }
      else if(i===3){ for(let j=0;j<12;j++){ const a=j*2.4, rd=6+(j%3)*6; c.fillStyle='#f8bbd0'; c.beginPath(); c.arc(x+Math.cos(a)*rd,y+Math.sin(a)*rd,7,0,7); c.fill(); c.stroke(); } }
      else { const yy=i===5?y+18:y; c.fillStyle='#e1f5fe'; c.beginPath(); c.arc(x,yy,R,0,7); c.fill(); c.strokeStyle='#ad1457'; c.lineWidth=5; c.stroke(); c.fillStyle='#ce93d8'; c.beginPath(); c.arc(x-8,yy-6,10,0,7); c.fill(); }
      txt(tx('em.'+i),x,y+(i===5?78:i%2?58:-46),on?THEME.gold:THEME.ink,(on?'800':'600')+' 11px','center',100);
      if(i<5) txt('→',x+40,y,THEME.muted,'900 14px'); });
    c.fillStyle='rgba(128,128,128,0.15)'; rr(c,28,300,524,214,12); c.fill();
    txt(e<0?tx('c.before',{d:r.d,ov:r.ov}):tx('c.e',{d:r.d,e}),290,330,THEME.ink,'800 14px');
    txt(tx('dv.'+k),290,360,THEME.gold,'800 13px');
    txt(tx('c.zyg'),290,398,THEME.ink,'700 12px'); txt(tx('c.pl1'),290,428,THEME.muted,'700 12px'); txt(tx('c.pl2'),290,456,THEME.muted,'700 12px'); txt(tx('c.pl3'),290,484,THEME.muted,'700 12px'); }
  // ---- right: relative hormone levels through the cycle, with this day marked
  c.fillStyle=THEME.panel; rr(c,580,48,368,484,14); c.fill();
  label(c,tx('c.graph'),764,70,THEME.gold,13);
  const gx0=604, gx1=932, gy0=100, gy1=330, X=dd=>gx0+(dd-1)/(r.L-1)*(gx1-gx0), Y=v=>gy1-(gy1-gy0)*v;
  c.strokeStyle=THEME.grid; c.lineWidth=1; for(let i=0;i<=4;i++){ c.beginPath(); c.moveTo(gx0,Y(i/4)); c.lineTo(gx1,Y(i/4)); c.stroke(); }
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy1); c.lineTo(gx1,gy1); c.stroke();
  const pc=['#e57373','#64b5f6','#ffd54f','#81c784'];
  [[1,5],[6,r.ov-2],[r.ov-1,r.ov],[r.ov+1,r.L]].forEach(([a,b],i)=>{ c.fillStyle=pc[i]; c.fillRect(X(a),gy1+6,Math.max(3,X(b)-X(a)),10); });
  HM.forEach(([k,col,f])=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let dd=1;dd<=r.L;dd+=0.25){ const x=X(dd), y=Y(f(dd,r.ov)); dd===1?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); });
  c.strokeStyle=THEME.force; c.lineWidth=1.5; c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(r.ov),gy0); c.lineTo(X(r.ov),gy1); c.stroke(); c.setLineDash([]);
  const xs=X(sweep); c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(xs,gy0-6); c.lineTo(xs,gy1+18); c.stroke();
  HM.forEach(([k,col,f])=>{ c.fillStyle=col; c.beginPath(); c.arc(xs,Y(f(sweep,r.ov)),5,0,7); c.fill(); });
  [1,Math.round(r.L/2),r.L].forEach(dd=>txt(String(dd),X(dd),gy1+28,THEME.muted,'700 11px'));
  txt(tx('c.dayx'),764,gy1+44,THEME.muted,'700 11px','center',300);
  HM.forEach(([k,col],i)=>{ const x=604+(i%2)*170, y=404+Math.floor(i/2)*24; c.fillStyle=col; c.fillRect(x,y-4,18,8); txt(tx(k),x+24,y,i===r.hi?THEME.gold:THEME.ink,(i===r.hi?'800':'600')+' 12px','left',140); });
  txt(tx('c.now',{d:r.d})+' · '+tx('ph.'+r.ph),764,458,THEME.gold,'800 13px','center',350);
  txt(tx('c.ovd',{ov:r.ov}),764,480,THEME.force,'700 12px','center',350);
  txt(tx('c.note'),764,510,THEME.muted,'700 11px','center',350);
},
problems(p,r,ex){ const {pick,rint,fmt}=TB; return this._probG1(p,r,ex).concat((()=>{ const P=[]; {const K=pick(['tes','ova','ovi','ute','pla']); P.push({q:tx('g1q',{x:tx('g1i.'+K)}),steps:[tx('g1s1'),tx('g1s2')],ans:tx('g1a.'+K)});} return P; })()); },
_probG1(p,r,ex){
  const cur={from:true,q:tx('q1',{d:r.d,L:r.L}),steps:[tx('s1a',{L:r.L,ov:r.ov}),tx('s1b',{d:r.d,ph:tx('ph.'+r.ph),h:tx(HM[r.hi][0])})],ans:tx('a1',{ph:tx('ph.'+r.ph),ov:r.ov,h:tx(HM[r.hi][0])})};
  const n2=pick([5,8,12,20,25,50]);
  const q2={q:tx('q2',{n:n2}),steps:[tx('s2a'),n2+' × 4 = '+(4*n2)],ans:tx('a2',{s:4*n2})};
  const n3=pick([3,4,6,10,15]);
  const q3={q:tx('q3',{n:n3}),steps:[tx('s3a'),n3+' × 1 = '+n3+' · '+n3+' × 2 = '+(2*n3)],ans:tx('a3',{o:n3,b:2*n3})};
  const L4=pick([26,28,30,32,35]);
  const q4={q:tx('q4',{L:L4}),steps:[L4+' − 14 = '+(L4-14),(L4-14)+' + 7 = '+(L4-7)],ans:tx('a4',{ov:L4-14,im:L4-7})};
  const w5=pick([8,12,16,20,26,30,34]), left=40-w5, t5=w5<=12?1:w5<=24?2:3;
  const q5={q:tx('q5',{w:w5}),steps:[`40 − ${w5} = ${left}`,`${left} × 7 = ${left*7}`,tx('s5c',{t:tx('tri.'+t5)})],ans:tx('a5',{n:left,d:left*7,t:tx('tri.'+t5)})};
  const k6=pick([0,1,2,3,4,5]);
  const q6={q:tx('q6.'+k6),steps:[tx('s6a'),tx('s6.'+k6)],ans:tx('a6.'+k6)};
  return [cur,q2,q3,q4,q5,q6];
},
// "day 14 of a 28-day cycle" → d and L; "10 primary spermatocytes / oocytes" → n
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  nums.forEach(n=>{ if(n.kind) return; const a=raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').replace(/^[\s-]+/,''), b=raw.slice(Math.max(0,n.at-12),n.at);
    if(x.has(' '+a.slice(0,10),K.wkw||[])||x.has(b,K.wkb||[])){ setP('w',n.v); n.kind='used'; }
    else if(x.has(' '+a.slice(0,10),K.dayw||[])&&x.has(a.slice(0,30),K.cyc||[])&&!x.has(' '+a.slice(0,6),K.ordw||[])){ setP('L',n.v); n.kind='used'; }
    else if(x.has(b,K.dayw||[])||x.has(' '+a.slice(0,8),K.ordw||[])){ setP('d',n.v); n.kind='used'; }
    else if(x.has(' '+a.slice(0,34),K.cellw||[])){ setP('n',n.v); n.kind='used'; } }); },
tests:[
  ["en","spermatogenesis: 10 primary spermatocytes in a seminiferous tubule, how many sperm?","sperm",{"n":10}],
  ["en","oogenesis and follicles: 5 primary oocytes, day 12 of a 28-day cycle","egg",{"n":5,"d":12,"L":28}],
  ["en","menstrual cycle hormone graph: day 14 of a 28-day cycle, LH surge and ovulation","cycle",{"d":14,"L":28}],
  ["en","zygote to blastocyst and implantation: day 20 of a 28-day cycle","embryo",{"d":20,"L":28}],
  ["es","ciclo menstrual: día 14 de un ciclo de 28 días, ovulación","cycle",{"d":14,"L":28}],
  ["es","espermatogénesis: 10 espermatocitos primarios","sperm",{"n":10}],
  ["hi","आर्तव चक्र: 28 दिन के चक्र का 14वाँ दिन, अंडोत्सर्ग","cycle",{"d":14,"L":28}],
  ["te","అండోత్పత్తి: 5 ప్రాథమిక అండకణాలు, గ్రాఫియన్ పుటిక","egg",{"n":5}],
  ["ta","கருமுட்டை முதல் பிளாஸ்டோசிஸ்ட் வரை: 28 நாள் சுழற்சியில் 20-ஆம் நாள்","embryo",{"d":20,"L":28}],
  ["kn","ವೀರ್ಯಾಣು ಉತ್ಪತ್ತಿ: 10 ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳು","sperm",{"n":10}],
  ["en","pregnancy and embryonic development: week 20, placenta hormones, parturition and lactation","preg",{"w":20}],
  ["es","embarazo y desarrollo embrionario: semana 20, hormonas de la placenta, parto y lactancia","preg",{"w":20}],
  ["hi","गर्भावस्था और भ्रूणीय परिवर्धन: 20 सप्ताह, अपरा के हार्मोन, प्रसव और दुग्धस्रवण","preg",{"w":20}],
  ["te","గర్భధారణ, పిండాభివృద్ధి: 20 వారాలు, జరాయువు హార్మోన్లు, ప్రసవం, స్తన్యోత్పత్తి","preg",{"w":20}],
  ["ta","கர்ப்பம், கரு வளர்ச்சி: 20 வாரம், நஞ்சுக்கொடி ஹார்மோன்கள், மகப்பேறு, பாலூட்டல்","preg",{"w":20}],
  ["kn","ಗರ್ಭಧಾರಣೆ ಮತ್ತು ಭ್ರೂಣದ ಬೆಳವಣಿಗೆ: 20 ವಾರ, ಜರಾಯು ಹಾರ್ಮೋನುಗಳು, ಪ್ರಸವ ಮತ್ತು ಹಾಲುಣಿಸುವಿಕೆ","preg",{"w":20}]
],
i18n:{
 en:{
  "sw.spIntro":"On a microscope slide of the testes we see {n} starting cells (primary spermatocytes) about to make sperm.","sw.egIntro":"In the ovary, {n} starting cells (primary oocytes) are on their way to becoming eggs.","sw.meio":"Sex cells are made by a special cell division called <b>meiosis</b>. It halves the chromosomes (the packages of DNA, the body's instructions) from 46 to 23, so that egg + sperm make 46 again.","sw.spMake":"Each starting cell splits twice and makes <b>4 sperm</b>: {n} × 4 = <b>{sp} sperm</b>, each with 23 chromosomes.","sw.egMake1":"Each starting cell also splits twice, but the food-rich inside goes to just one cell: it makes only <b>1 egg</b> (plus tiny leftover cells that die). So {n} → <b>{n} egg</b>.","sw.egMake":"Each starting cell also splits twice, but the food-rich inside goes to just one cell: it makes only <b>1 egg</b> (plus tiny leftover cells that die). So {n} → <b>{n} eggs</b>.","sw.spCmp1":"Compare: the same {n} cells in the ovary would give only {n} egg. Eggs are few and big; sperm are many and tiny.","sw.spCmp":"Compare: the same {n} cells in the ovary would give only {n} eggs. Eggs are few and big; sperm are many and tiny.","sw.egCmp":"Compare: {n} starting cells in the testes would give {sp} sperm. One big egg keeps enough food for an early embryo.","sw.tryN":"Try it: change the \"primary cells n\" slider and watch the counts change.","sw.preg":"Week {w} of a pregnancy, which lasts about 40 weeks (9 months). This is the {tri} (each trimester is about 3 months).","sw.pregIdea":"After an egg and a sperm join, the new cell divides again and again into a baby. It grows in the <b>uterus</b> (womb), and the <b>placenta</b> passes it food and oxygen from the mother's blood.","sw.mile":"Milestone reached: {ms}.","sw.pregDoc":"This is general science only; for health questions, ask a doctor.","sw.tryW":"Try it: drag the \"week of pregnancy\" slider and watch the milestones on the timeline light up.","sw.cyc":"Day {d} of a {L}-day menstrual cycle (the body's monthly cycle, which gets an egg and the womb ready).","sw.horm":"The cycle is run by <b>hormones</b>: chemical messengers carried in the blood. Their rise and fall decides when an egg is released.","sw.ovu":"The egg is released (<b>ovulation</b>) about 14 days before the next cycle starts: {L} − 14 = <b>day {ov}</b>. Today is the {ph}; the highest hormone now is {hi}.","sw.before":"Day {d} is before ovulation, so there is no egg yet to meet a sperm.","sw.ovuDay":"Today is ovulation day: the egg has just been released. If a sperm meets it, they join into one cell with 23 + 23 = 46 chromosomes.","sw.after1":"If a sperm met the egg on day {ov}, they joined into one cell with 23 + 23 = 46 chromosomes. {e} day later: {dev}.","sw.after":"If a sperm met the egg on day {ov}, they joined into one cell with 23 + 23 = 46 chromosomes. {e} days later: {dev}.","sw.dev2":"it has divided into 2 to 4 cells","sw.dev3":"it is a tiny ball of 8 to 16 cells (a morula)","sw.dev4":"it is a hollow ball of cells (a blastocyst)","sw.dev5":"the ball sinks into the soft lining of the womb (implantation)","sw.dev6":"it is settled in the womb, and the placenta begins to form","sw.cycDoc":"Cycle lengths differ from person to person; for health questions, ask a doctor.","sw.tryD":"Try it: drag the \"day of the cycle\" slider and watch which hormone line on the graph is highest.",
  "g1t1":"Class 9–10 overview: in humans the testes make sperm and the ovaries release usually one egg about once a month. These gametes each carry half of the DNA.","g1t2":"Fertilisation happens inside the mother's body, in the oviduct: a sperm and an egg join to form a zygote, which divides into an embryo, settles in the uterus and gets food and oxygen through the placenta. A baby is born after about nine months.","g1t3":"Menstrual cycle (about 28 days): each month the lining of the uterus thickens to receive an embryo; if no fertilisation happens, the lining breaks down and leaves the body as menstruation. Questions? Talk to a parent, teacher or doctor.","g1q":"What is the job of this part? {x}","g1i.tes":"testes","g1i.ova":"ovaries","g1i.ovi":"oviduct (fallopian tube)","g1i.ute":"uterus","g1i.pla":"placenta","g1s1":"Think of the path: gametes made → they meet → the embryo grows","g1s2":"Match the part to its step in that path","g1a.tes":"make sperm and the hormone testosterone","g1a.ova":"release eggs and make hormones","g1a.ovi":"carries the egg; fertilisation happens here","g1a.ute":"the embryo grows here into a baby","g1a.pla":"passes food and oxygen from mother to embryo and removes wastes",
  "name":"Human Reproduction: Gametogenesis, Menstrual Cycle & Early Development",
  "fsub":"d = day of the cycle, L = cycle length, n = number of primary cells; ovulation is about 14 days before the next cycle; meiosis makes haploid gametes (23 chromosomes)",
  "idea":"Gametes are made by meiosis: in the testes one primary spermatocyte gives four sperm (spermatogenesis); in the ovaries one primary oocyte gives one ovum and small polar bodies (oogenesis). Hormones from the pituitary (FSH, LH) and ovaries (estrogen, progesterone) control the menstrual cycle; ovulation happens near the middle. Fertilisation in the fallopian tube forms a diploid zygote, which divides into a morula and a blastocyst and implants in the uterus, where the placenta forms.",
  "p.d":"day of the cycle d","p.L":"cycle length L (days)","p.n":"primary cells n",
  "ex.sperm":"🔬 Spermatogenesis on a slide","ex.egg":"🥚 Oogenesis and follicles","ex.cycle":"📈 The menstrual cycle graph","ex.embryo":"🧫 Zygote to blastocyst",
  "ph.0":"menstrual phase","ph.1":"follicular (proliferative) phase","ph.2":"ovulatory phase","ph.3":"luteal (secretory) phase",
  "h.fsh":"FSH","h.lh":"LH","h.est":"estrogen","h.pro":"progesterone",
  "dv.0":"no ovum released yet (before ovulation)","dv.1":"ovulation: a secondary oocyte is released; fertilisation can occur in the ampulla","dv.2":"zygote dividing: 2 to 4 cells (cleavage)","dv.3":"morula: 8 to 16 cells","dv.4":"blastocyst: trophoblast and inner cell mass","dv.5":"implantation in the uterine lining","dv.6":"implanted: the placenta begins to form",
  "v.day":"day","v.ph":"phase","v.ov":"ovulation","v.hi":"highest hormone now","v.sp":"primary spermatocytes → sperm","v.ova":"primary oocytes → ova","v.chr":"chromosomes (body cell → gamete)","v.dev":"if fertilisation occurs",
  "t1":"Day {d} of a {L}-day cycle: {ph}. Ovulation is around day {ov}, about 14 days before the next cycle starts. Highest hormone now: {h}.",
  "t2":"Meiosis halves the chromosomes from 46 to 23. {n} primary spermatocytes give {s} sperm (four each), but {n} primary oocytes give only {n} ova (one each) and small polar bodies.",
  "t3.sperm":"Spermatogenesis starts at puberty in the seminiferous tubules: spermatogonia (2n) grow into primary spermatocytes; meiosis I gives two secondary spermatocytes, meiosis II gives four spermatids, which change into sperm. Sertoli cells nourish them; GnRH, LH and FSH control the process.",
  "t3.egg":"Oogenesis begins before birth: primary oocytes wait in prophase I until puberty. Each cycle one follicle grows (primary → secondary → tertiary → Graafian); meiosis I gives a large secondary oocyte and a tiny first polar body. Meiosis II is completed only when a sperm enters.",
  "t3.cycle":"Estrogen from the growing follicle rebuilds the uterine lining (proliferative phase); the LH surge causes ovulation; progesterone from the corpus luteum keeps the lining ready (secretory phase). Without fertilisation the corpus luteum breaks down and menstruation begins. Cycle lengths differ from person to person; for health questions, consult a doctor.",
  "t3.embryo":"Fertilisation happens in the ampulla of the fallopian tube. The zygote divides by cleavage into a morula and then a blastocyst, whose inner cell mass forms the embryo. It implants in the uterine lining about a week after fertilisation; the placenta then supplies food and oxygen and makes hormones. The heart forms after about one month, and a baby is born after about nine months.",
  "t4":"Ask: why does one primary oocyte give only one ovum, while one primary spermatocyte gives four sperm? On the graph, which hormone peaks just before ovulation, and which stays high after it?",
  "c.set.sperm":"College lab: a tubule section (schematic)","c.set.egg":"Biology class: follicle stages (schematic)","c.set.cycle":"Health class: the cycle chart","c.set.embryo":"Research lab: early cell divisions",
  "sl.0":"spermatogonia (2n)","sl.1":"primary spermatocytes (2n)","sl.2":"secondary spermatocytes (n)","sl.3":"spermatids (n)","sl.4":"sperm (n)",
  "c.sflow":"{n} primary spermatocytes → {s} sperm",
  "fl.0":"primary follicle","fl.1":"secondary follicle","fl.2":"tertiary follicle","fl.3":"Graafian follicle","fl.4":"ovulation","fl.5":"corpus luteum",
  "c.of1":"{n} primary oocytes (2n)","c.mei1":"meiosis I: unequal division","c.of2":"{n} secondary oocytes (n) + {n} first polar bodies","c.mei2":"meiosis II: completed only after a sperm enters","c.of3":"{n} ova (n) + polar bodies",
  "c.fol":"in the ovary: follicle grows → corpus luteum","c.ov":"ovulation","c.endo":"uterine lining (endometrium) thickness",
  "c.tube":"fallopian tube (ampulla) → uterus","em.0":"oocyte and sperm","em.1":"zygote (2n)","em.2":"2 to 4 cells","em.3":"morula","em.4":"blastocyst","em.5":"implanted",
  "c.e":"day {d}: {e} days after ovulation","c.before":"day {d}: ovulation is not until day {ov}","c.zyg":"zygote: 23 + 23 = 46 chromosomes","c.pl1":"placenta: food and oxygen in, wastes out","c.pl2":"about 1 month: the heart forms; about 2 months: limbs and digits","c.pl3":"about 9 months: birth",
  "c.graph":"hormone levels (relative)","c.dayx":"day of the cycle","c.now":"day {d}","c.ovd":"ovulation ≈ day {ov}","c.note":"general science only; for health questions, consult a doctor",
  "q1":"On the board: day {d} of a {L}-day cycle. Which phase is it, on about which day does ovulation happen, and which hormone is highest now?",
  "s1a":"ovulation ≈ L − 14 = {L} − 14 = day {ov}","s1b":"day {d} → {ph}; highest on the graph: {h}","a1":"{ph}; ovulation ≈ day {ov}; {h} highest",
  "q2":"A section shows {n} primary spermatocytes completing meiosis. How many sperm will they form, and how many chromosomes will each have?",
  "s2a":"Each primary spermatocyte → 2 secondary spermatocytes → 4 spermatids → 4 sperm","a2":"{s} sperm, 23 chromosomes each",
  "q3":"{n} primary oocytes complete both meiotic divisions. How many ova and how many polar bodies (first and second) are formed?",
  "s3a":"Each primary oocyte → 1 ovum + 1 first polar body + 1 second polar body","a3":"{o} ova and {b} polar bodies",
  "q4":"In a regular {L}-day cycle, on about which day is ovulation, and if fertilisation occurs, on about which cycle day does implantation begin (about 7 days later)?",
  "a4":"ovulation ≈ day {ov}; implantation ≈ day {im}",
  "p.w":"week of pregnancy","v.ms":"development by this week",
  "tri.1":"1st trimester","tri.2":"2nd trimester",
  "tri.3":"3rd trimester","ms.n":"first weeks: implantation; the placenta begins to form",
  "ms.0":"after 1 month: the heart forms","ms.1":"end of month 2: limbs and digits",
  "ms.2":"end of 12 weeks: most major organ systems formed","ms.3":"month 5: first movements, hair on the head",
  "ms.4":"end of 24 weeks: fine body hair, eyelids separate, eyelashes","ms.5":"about 9 months: fully developed, ready for birth",
  "ex.preg":"🤰 Pregnancy, birth and lactation","t3.preg":"A classroom timeline of pregnancy: each mark is a textbook milestone. Ask: in which trimester are most organ systems formed?",
  "t5":"Week {w} ({t}): {m}. In humans pregnancy (the gestation period) lasts about 9 months.","t6":"The placenta links the embryo to the mother through the umbilical cord: it supplies oxygen and nutrients and removes carbon dioxide and wastes. It is also an endocrine tissue making hCG, hPL, oestrogens and progestogens; late in pregnancy the ovary also secretes relaxin.",
  "t7":"Parturition: signals from the fully developed foetus and the placenta cause mild uterine contractions (the foetal ejection reflex). This triggers oxytocin release from the mother's pituitary; oxytocin causes stronger contractions, which cause more oxytocin, until the baby is delivered. Lactation: the mammary glands make milk; the first milk, colostrum, carries IgA antibodies that protect the newborn.","c.ptl":"pregnancy timeline (weeks)",
  "c.wk":"week {w}","c.plac":"placenta: hormones and exchange",
  "c.pl4":"hCG, hPL, oestrogens, progestogens","c.pl5":"O₂ and nutrients → embryo",
  "c.pl6":"CO₂ and wastes → mother","c.pl7":"through the umbilical cord",
  "c.part":"parturition: positive feedback","pt.0":"foetal ejection reflex",
  "pt.1":"oxytocin released","pt.2":"stronger contractions",
  "c.lact":"lactation","c.lac1":"mammary glands make milk near the end of pregnancy",
  "c.lac2":"colostrum (first milk) carries IgA antibodies","c.pgraph":"hormone levels in pregnancy (relative)",
  "h.hcg":"hCG","h.hpl":"hPL",
  "c.wkx":"week of pregnancy","c.note2":"general science only; consult a doctor for health questions",
  "q5":"A pregnancy lasts about 40 weeks. At week {w}, about how many weeks and days remain, and which trimester is it?","s5c":"That is the {t}.",
  "a5":"{n} weeks ≈ {d} days; {t}","s6a":"Use the textbook sequence: placenta, development, parturition, lactation.",
  "q6.0":"Which hormone made by the placenta is detected in pregnancy tests?","s6.0":"It is the placenta's first hormone and keeps the corpus luteum working early in pregnancy.",
  "a6.0":"hCG (human chorionic gonadotropin)","q6.1":"Which hormone from the mother's pituitary causes strong uterine contractions during parturition?",
  "s6.1":"The foetal ejection reflex triggers its release; it works by positive feedback.","a6.1":"oxytocin",
  "q6.2":"Name the hormones made by the placenta.","s6.2":"Besides exchange, the placenta is also an endocrine tissue.",
  "a6.2":"hCG, hPL, oestrogens and progestogens","q6.3":"By the end of which period are most major organ systems of the foetus formed?",
  "s6.3":"Heart after 1 month, limbs by month 2, organ systems by the end of the first trimester.","a6.3":"the end of 12 weeks (first trimester)",
  "q6.4":"When does the foetus first move and hair appear on its head?","s6.4":"This happens in the second trimester.",
  "a6.4":"during the fifth month","q6.5":"Why is colostrum important for a newborn baby?",
  "s6.5":"The first milk carries ready-made antibodies: passive immunity.","a6.5":"it contains IgA antibodies that protect the baby",
  "c.set.preg":"classroom timeline: pregnancy"
 },
 es:{
  "sw.spIntro":"En una preparación de testículo al microscopio vemos {n} células iniciales (espermatocitos primarios) a punto de formar espermatozoides.","sw.egIntro":"En el ovario, {n} células iniciales (ovocitos primarios) van camino de convertirse en óvulos.","sw.meio":"Las células sexuales se forman con una división celular especial llamada <b>meiosis</b>. Reduce a la mitad los cromosomas (los paquetes de ADN, las instrucciones del cuerpo), de 46 a 23, para que óvulo + espermatozoide vuelvan a sumar 46.","sw.spMake":"Cada célula inicial se divide dos veces y forma <b>4 espermatozoides</b>: {n} × 4 = <b>{sp} espermatozoides</b>, cada uno con 23 cromosomas.","sw.egMake1":"Cada célula inicial también se divide dos veces, pero el interior rico en alimento va a una sola célula: forma solo <b>1 óvulo</b> (más unas células sobrantes diminutas que mueren). Así que {n} → <b>{n} óvulo</b>.","sw.egMake":"Cada célula inicial también se divide dos veces, pero el interior rico en alimento va a una sola célula: forma solo <b>1 óvulo</b> (más unas células sobrantes diminutas que mueren). Así que {n} → <b>{n} óvulos</b>.","sw.spCmp1":"Compara: las mismas {n} células en el ovario darían solo {n} óvulo. Los óvulos son pocos y grandes; los espermatozoides, muchos y diminutos.","sw.spCmp":"Compara: las mismas {n} células en el ovario darían solo {n} óvulos. Los óvulos son pocos y grandes; los espermatozoides, muchos y diminutos.","sw.egCmp":"Compara: {n} células iniciales en el testículo darían {sp} espermatozoides. Un óvulo grande guarda alimento suficiente para un embrión al principio.","sw.tryN":"Pruébalo: cambia el control \"células primarias n\" y mira cómo cambian los números.","sw.preg":"Semana {w} de un embarazo, que dura unas 40 semanas (9 meses). Es el {tri} (cada trimestre dura unos 3 meses).","sw.pregIdea":"Cuando se unen un óvulo y un espermatozoide, la nueva célula se divide una y otra vez hasta formar un bebé. Crece en el <b>útero</b> (matriz), y la <b>placenta</b> le pasa alimento y oxígeno de la sangre de la madre.","sw.mile":"Etapa alcanzada: {ms}.","sw.pregDoc":"Esto es solo ciencia general; para preguntas de salud, consulta a un médico.","sw.tryW":"Pruébalo: mueve el control \"semana de embarazo\" y mira cómo se encienden las etapas en la línea del tiempo.","sw.cyc":"Día {d} de un ciclo menstrual de {L} días (el ciclo mensual del cuerpo, que prepara un óvulo y el útero).","sw.horm":"El ciclo lo dirigen las <b>hormonas</b>: mensajeros químicos que viajan por la sangre. Su subida y bajada decide cuándo se libera un óvulo.","sw.ovu":"El óvulo se libera (<b>ovulación</b>) unos 14 días antes de que empiece el siguiente ciclo: {L} − 14 = <b>día {ov}</b>. Hoy estamos en la {ph}; la hormona más alta ahora es: {hi}.","sw.before":"El día {d} es antes de la ovulación, así que todavía no hay óvulo que pueda encontrarse con un espermatozoide.","sw.ovuDay":"Hoy es el día de la ovulación: el óvulo acaba de liberarse. Si un espermatozoide lo encuentra, se unen en una sola célula con 23 + 23 = 46 cromosomas.","sw.after1":"Si un espermatozoide encontró el óvulo el día {ov}, se unieron en una sola célula con 23 + 23 = 46 cromosomas. {e} día después: {dev}.","sw.after":"Si un espermatozoide encontró el óvulo el día {ov}, se unieron en una sola célula con 23 + 23 = 46 cromosomas. {e} días después: {dev}.","sw.dev2":"se ha dividido en 2 a 4 células","sw.dev3":"es una bolita de 8 a 16 células (una mórula)","sw.dev4":"es una bola hueca de células (un blastocisto)","sw.dev5":"la bola se hunde en el revestimiento blando del útero (implantación)","sw.dev6":"está asentado en el útero y empieza a formarse la placenta","sw.cycDoc":"La duración del ciclo cambia de una persona a otra; para preguntas de salud, consulta a un médico.","sw.tryD":"Pruébalo: mueve el control \"día del ciclo\" y mira qué línea de hormona de la gráfica está más alta.",
  "g1t1":"Resumen de 9.º y 10.º: en los humanos los testículos producen espermatozoides y los ovarios liberan normalmente un óvulo al mes. Cada uno de estos gametos lleva la mitad del ADN.","g1t2":"La fecundación ocurre dentro del cuerpo de la madre, en el oviducto: un espermatozoide y un óvulo se unen y forman un cigoto, que se divide en un embrión, se implanta en el útero y recibe alimento y oxígeno por la placenta. El bebé nace tras unos nueve meses.","g1t3":"Ciclo menstrual (unos 28 días): cada mes el revestimiento del útero se engrosa para recibir un embrión; si no hay fecundación, se desprende y sale del cuerpo como menstruación. ¿Dudas? Habla con tu familia, un docente o un médico.","g1q":"¿Cuál es la función de esta parte? {x}","g1i.tes":"testículos","g1i.ova":"ovarios","g1i.ovi":"oviducto (trompa de Falopio)","g1i.ute":"útero","g1i.pla":"placenta","g1s1":"Piensa en el camino: se forman gametos → se unen → crece el embrión","g1s2":"Relaciona la parte con su paso en ese camino","g1a.tes":"producir espermatozoides y la hormona testosterona","g1a.ova":"liberar óvulos y producir hormonas","g1a.ovi":"lleva el óvulo; aquí ocurre la fecundación","g1a.ute":"aquí el embrión crece hasta ser un bebé","g1a.pla":"pasa alimento y oxígeno de la madre al embrión y retira desechos",
  "name":"Reproducción humana: gametogénesis, ciclo menstrual y desarrollo temprano",
  "fsub":"d = día del ciclo, L = duración del ciclo, n = número de células primarias; la ovulación ocurre unos 14 días antes del siguiente ciclo; la meiosis forma gametos haploides (23 cromosomas)",
  "idea":"Los gametos se forman por meiosis: en los testículos, un espermatocito primario da cuatro espermatozoides (espermatogénesis); en los ovarios, un ovocito primario da un óvulo y pequeños cuerpos polares (ovogénesis). Las hormonas de la hipófisis (FSH, LH) y de los ovarios (estrógeno, progesterona) controlan el ciclo menstrual; la ovulación ocurre cerca de la mitad. La fecundación en la trompa de Falopio forma un cigoto diploide, que se divide en mórula y blastocisto y se implanta en el útero, donde se forma la placenta.",
  "p.d":"día del ciclo d","p.L":"duración del ciclo L (días)","p.n":"células primarias n",
  "ex.sperm":"🔬 Espermatogénesis en una preparación","ex.egg":"🥚 Ovogénesis y folículos","ex.cycle":"📈 La gráfica del ciclo menstrual","ex.embryo":"🧫 Del cigoto al blastocisto",
  "ph.0":"fase menstrual","ph.1":"fase folicular (proliferativa)","ph.2":"fase ovulatoria","ph.3":"fase lútea (secretora)",
  "h.fsh":"FSH","h.lh":"LH","h.est":"estrógeno","h.pro":"progesterona",
  "dv.0":"aún no se libera ningún óvulo (antes de la ovulación)","dv.1":"ovulación: se libera un ovocito secundario; la fecundación puede ocurrir en la ampolla","dv.2":"cigoto en división: de 2 a 4 células (segmentación)","dv.3":"mórula: de 8 a 16 células","dv.4":"blastocisto: trofoblasto y masa celular interna","dv.5":"implantación en el revestimiento del útero","dv.6":"implantado: empieza a formarse la placenta",
  "v.day":"día","v.ph":"fase","v.ov":"ovulación","v.hi":"hormona más alta ahora","v.sp":"espermatocitos primarios → espermatozoides","v.ova":"ovocitos primarios → óvulos","v.chr":"cromosomas (célula del cuerpo → gameto)","v.dev":"si hay fecundación",
  "t1":"Día {d} de un ciclo de {L} días: {ph}. La ovulación ocurre hacia el día {ov}, unos 14 días antes de que empiece el siguiente ciclo. Hormona más alta ahora: {h}.",
  "t2":"La meiosis reduce los cromosomas de 46 a 23. {n} espermatocitos primarios dan {s} espermatozoides (cuatro cada uno), pero {n} ovocitos primarios dan solo {n} óvulos (uno cada uno) y pequeños cuerpos polares.",
  "t3.sperm":"La espermatogénesis empieza en la pubertad en los túbulos seminíferos: las espermatogonias (2n) crecen como espermatocitos primarios; la meiosis I da dos espermatocitos secundarios y la meiosis II cuatro espermátidas, que se transforman en espermatozoides. Las células de Sertoli los nutren; GnRH, LH y FSH controlan el proceso.",
  "t3.egg":"La ovogénesis empieza antes del nacimiento: los ovocitos primarios esperan en la profase I hasta la pubertad. En cada ciclo crece un folículo (primario → secundario → terciario → de Graaf); la meiosis I da un ovocito secundario grande y un primer cuerpo polar diminuto. La meiosis II solo termina cuando entra un espermatozoide.",
  "t3.cycle":"El estrógeno del folículo en crecimiento reconstruye el revestimiento del útero (fase proliferativa); el pico de LH provoca la ovulación; la progesterona del cuerpo lúteo mantiene el revestimiento preparado (fase secretora). Si no hay fecundación, el cuerpo lúteo se degrada y empieza la menstruación. La duración del ciclo varía entre personas; para preguntas de salud, consulta a un médico.",
  "t3.embryo":"La fecundación ocurre en la ampolla de la trompa de Falopio. El cigoto se divide por segmentación en una mórula y después en un blastocisto, cuya masa celular interna forma el embrión. Se implanta en el revestimiento del útero cerca de una semana después; luego la placenta aporta alimento y oxígeno y fabrica hormonas. El corazón se forma hacia el primer mes y el bebé nace a los nueve meses, aproximadamente.",
  "t4":"Pregunta: ¿por qué un ovocito primario da un solo óvulo, mientras que un espermatocito primario da cuatro espermatozoides? En la gráfica, ¿qué hormona tiene un pico justo antes de la ovulación y cuál sigue alta después?",
  "c.set.sperm":"Laboratorio: corte de un túbulo (esquema)","c.set.egg":"Clase de biología: etapas del folículo (esquema)","c.set.cycle":"Clase de salud: la gráfica del ciclo","c.set.embryo":"Laboratorio de investigación: primeras divisiones",
  "sl.0":"espermatogonias (2n)","sl.1":"espermatocitos primarios (2n)","sl.2":"espermatocitos secundarios (n)","sl.3":"espermátidas (n)","sl.4":"espermatozoides (n)",
  "c.sflow":"{n} espermatocitos primarios → {s} espermatozoides",
  "fl.0":"folículo primario","fl.1":"folículo secundario","fl.2":"folículo terciario","fl.3":"folículo de Graaf","fl.4":"ovulación","fl.5":"cuerpo lúteo",
  "c.of1":"{n} ovocitos primarios (2n)","c.mei1":"meiosis I: división desigual","c.of2":"{n} ovocitos secundarios (n) + {n} primeros cuerpos polares","c.mei2":"meiosis II: termina solo cuando entra un espermatozoide","c.of3":"{n} óvulos (n) + cuerpos polares",
  "c.fol":"en el ovario: crece el folículo → cuerpo lúteo","c.ov":"ovulación","c.endo":"grosor del revestimiento del útero (endometrio)",
  "c.tube":"trompa de Falopio (ampolla) → útero","em.0":"ovocito y espermatozoide","em.1":"cigoto (2n)","em.2":"de 2 a 4 células","em.3":"mórula","em.4":"blastocisto","em.5":"implantado",
  "c.e":"día {d}: {e} días después de la ovulación","c.before":"día {d}: la ovulación será el día {ov}","c.zyg":"cigoto: 23 + 23 = 46 cromosomas","c.pl1":"placenta: entran alimento y oxígeno, salen desechos","c.pl2":"hacia 1 mes: se forma el corazón; hacia 2 meses: extremidades y dedos","c.pl3":"hacia 9 meses: nacimiento",
  "c.graph":"niveles de hormonas (relativos)","c.dayx":"día del ciclo","c.now":"día {d}","c.ovd":"ovulación ≈ día {ov}","c.note":"solo ciencia general; para preguntas de salud, consulta a un médico",
  "q1":"En la pizarra: día {d} de un ciclo de {L} días. ¿Qué fase es, hacia qué día ocurre la ovulación y qué hormona está más alta ahora?",
  "s1a":"ovulación ≈ L − 14 = {L} − 14 = día {ov}","s1b":"día {d} → {ph}; la más alta en la gráfica: {h}","a1":"{ph}; ovulación ≈ día {ov}; la más alta: {h}",
  "q2":"Un corte muestra {n} espermatocitos primarios que completan la meiosis. ¿Cuántos espermatozoides formarán y cuántos cromosomas tendrá cada uno?",
  "s2a":"Cada espermatocito primario → 2 espermatocitos secundarios → 4 espermátidas → 4 espermatozoides","a2":"{s} espermatozoides, con 23 cromosomas cada uno",
  "q3":"{n} ovocitos primarios completan las dos divisiones meióticas. ¿Cuántos óvulos y cuántos cuerpos polares (primeros y segundos) se forman?",
  "s3a":"Cada ovocito primario → 1 óvulo + 1 primer cuerpo polar + 1 segundo cuerpo polar","a3":"{o} óvulos y {b} cuerpos polares",
  "q4":"En un ciclo regular de {L} días, ¿hacia qué día ocurre la ovulación y, si hay fecundación, hacia qué día del ciclo empieza la implantación (unos 7 días después)?",
  "a4":"ovulación ≈ día {ov}; implantación ≈ día {im}",
  "p.w":"semana de embarazo","v.ms":"desarrollo en esta semana",
  "tri.1":"1.er trimestre","tri.2":"2.º trimestre",
  "tri.3":"3.er trimestre","ms.n":"primeras semanas: implantación; empieza a formarse la placenta",
  "ms.0":"tras 1 mes: se forma el corazón","ms.1":"final del mes 2: extremidades y dedos",
  "ms.2":"final de las 12 semanas: la mayoría de los sistemas de órganos formados","ms.3":"mes 5: primeros movimientos, pelo en la cabeza",
  "ms.4":"final de las 24 semanas: vello fino, se separan los párpados, pestañas","ms.5":"unos 9 meses: totalmente desarrollado, listo para nacer",
  "ex.preg":"🤰 Embarazo, parto y lactancia","t3.preg":"Una línea de tiempo del embarazo para la clase: cada marca es un hito del libro de texto. Pregunta: ¿en qué trimestre se forman la mayoría de los sistemas de órganos?",
  "t5":"Semana {w} ({t}): {m}. En los humanos el embarazo (periodo de gestación) dura unos 9 meses.","t6":"La placenta une el embrión a la madre mediante el cordón umbilical: aporta oxígeno y nutrientes y retira dióxido de carbono y desechos. También es un tejido endocrino que produce hCG, hPL, estrógenos y progestágenos; al final del embarazo el ovario también secreta relaxina.",
  "t7":"Parto: señales del feto ya desarrollado y de la placenta causan contracciones uterinas suaves (reflejo de expulsión fetal). Esto provoca la liberación de oxitocina desde la hipófisis de la madre; la oxitocina causa contracciones más fuertes, que liberan más oxitocina, hasta que nace el bebé. Lactancia: las glándulas mamarias producen leche; la primera leche, el calostro, lleva anticuerpos IgA que protegen al recién nacido.","c.ptl":"línea de tiempo del embarazo (semanas)",
  "c.wk":"semana {w}","c.plac":"placenta: hormonas e intercambio",
  "c.pl4":"hCG, hPL, estrógenos, progestágenos","c.pl5":"O₂ y nutrientes → embrión",
  "c.pl6":"CO₂ y desechos → madre","c.pl7":"por el cordón umbilical",
  "c.part":"parto: retroalimentación positiva","pt.0":"reflejo de expulsión fetal",
  "pt.1":"se libera oxitocina","pt.2":"contracciones más fuertes",
  "c.lact":"lactancia","c.lac1":"las glándulas mamarias producen leche al final del embarazo",
  "c.lac2":"el calostro (primera leche) lleva anticuerpos IgA","c.pgraph":"niveles hormonales en el embarazo (relativos)",
  "h.hcg":"hCG","h.hpl":"hPL",
  "c.wkx":"semana de embarazo","c.note2":"solo ciencia general; para dudas de salud, consulta a un médico",
  "q5":"Un embarazo dura unas 40 semanas. En la semana {w}, ¿cuántas semanas y días faltan, más o menos, y en qué trimestre está?","s5c":"Es el {t}.",
  "a5":"{n} semanas ≈ {d} días; {t}","s6a":"Usa la secuencia del libro: placenta, desarrollo, parto, lactancia.",
  "q6.0":"¿Qué hormona producida por la placenta detectan las pruebas de embarazo?","s6.0":"Es la primera hormona de la placenta y mantiene activo el cuerpo lúteo al inicio del embarazo.",
  "a6.0":"hCG (gonadotropina coriónica humana)","q6.1":"¿Qué hormona de la hipófisis de la madre causa fuertes contracciones uterinas en el parto?",
  "s6.1":"El reflejo de expulsión fetal provoca su liberación; actúa por retroalimentación positiva.","a6.1":"la oxitocina",
  "q6.2":"Nombra las hormonas que produce la placenta.","s6.2":"Además del intercambio, la placenta es también un tejido endocrino.",
  "a6.2":"hCG, hPL, estrógenos y progestágenos","q6.3":"¿Al final de qué periodo están formados la mayoría de los sistemas de órganos del feto?",
  "s6.3":"Corazón tras 1 mes, extremidades hacia el mes 2, sistemas de órganos al final del primer trimestre.","a6.3":"al final de las 12 semanas (primer trimestre)",
  "q6.4":"¿Cuándo se mueve el feto por primera vez y aparece pelo en su cabeza?","s6.4":"Ocurre en el segundo trimestre.",
  "a6.4":"durante el quinto mes","q6.5":"¿Por qué es importante el calostro para un recién nacido?",
  "s6.5":"La primera leche lleva anticuerpos ya hechos: inmunidad pasiva.","a6.5":"contiene anticuerpos IgA que protegen al bebé",
  "c.set.preg":"línea de tiempo de clase: embarazo"
 },
 hi:{
  "sw.spIntro":"वृषण की सूक्ष्मदर्शी स्लाइड पर हमें {n} शुरुआती कोशिकाएँ (प्राथमिक शुक्राणुकोशिकाएँ) दिखती हैं जो शुक्राणु बनाने वाली हैं।","sw.egIntro":"अंडाशय में {n} शुरुआती कोशिकाएँ (प्राथमिक अंडक) अंडाणु बनने की राह पर हैं।","sw.meio":"लिंग कोशिकाएँ एक खास कोशिका विभाजन से बनती हैं जिसे <b>अर्धसूत्री विभाजन</b> कहते हैं। यह गुणसूत्रों (DNA के पैकेट, शरीर के निर्देश) को 46 से आधा करके 23 कर देता है, ताकि अंडाणु + शुक्राणु मिलकर फिर 46 बनें।","sw.spMake":"हर शुरुआती कोशिका दो बार बँटती है और <b>4 शुक्राणु</b> बनाती है: {n} × 4 = <b>{sp} शुक्राणु</b>, हर एक में 23 गुणसूत्र।","sw.egMake1":"हर शुरुआती कोशिका भी दो बार बँटती है, पर भोजन से भरा भीतरी भाग केवल एक कोशिका को मिलता है: वह केवल <b>1 अंडाणु</b> बनाती है (साथ में छोटी बची कोशिकाएँ जो नष्ट हो जाती हैं)। तो {n} → <b>{n} अंडाणु</b>।","sw.egMake":"हर शुरुआती कोशिका भी दो बार बँटती है, पर भोजन से भरा भीतरी भाग केवल एक कोशिका को मिलता है: वह केवल <b>1 अंडाणु</b> बनाती है (साथ में छोटी बची कोशिकाएँ जो नष्ट हो जाती हैं)। तो {n} → <b>{n} अंडाणु</b>।","sw.spCmp1":"तुलना कीजिए: अंडाशय में यही {n} कोशिकाएँ केवल {n} अंडाणु देतीं। अंडाणु कम और बड़े होते हैं; शुक्राणु बहुत और नन्हे।","sw.spCmp":"तुलना कीजिए: अंडाशय में यही {n} कोशिकाएँ केवल {n} अंडाणु देतीं। अंडाणु कम और बड़े होते हैं; शुक्राणु बहुत और नन्हे।","sw.egCmp":"तुलना कीजिए: वृषण में {n} शुरुआती कोशिकाएँ {sp} शुक्राणु देतीं। एक बड़ा अंडाणु शुरुआती भ्रूण के लिए काफ़ी भोजन रखता है।","sw.tryN":"करके देखिए: \"प्राथमिक कोशिकाएँ n\" स्लाइडर बदलिए और गिनतियाँ बदलते देखिए।","sw.preg":"गर्भावस्था का सप्ताह {w}; गर्भावस्था लगभग 40 सप्ताह (9 महीने) चलती है। यह {tri} है (हर तिमाही लगभग 3 महीने की होती है)।","sw.pregIdea":"अंडाणु और शुक्राणु के मिलने के बाद नई कोशिका बार-बार बँटकर शिशु बनती है। वह <b>गर्भाशय</b> (कोख) में बढ़ता है, और <b>अपरा</b> उसे माँ के रक्त से भोजन और ऑक्सीजन पहुँचाती है।","sw.mile":"पहुँचा हुआ पड़ाव: {ms}।","sw.pregDoc":"यह केवल सामान्य विज्ञान है; स्वास्थ्य से जुड़े सवालों के लिए डॉक्टर से पूछें।","sw.tryW":"करके देखिए: \"गर्भावस्था का सप्ताह\" स्लाइडर खिसकाइए और समय-रेखा पर पड़ावों को जगमगाते देखिए।","sw.cyc":"{L} दिन के आर्तव चक्र का दिन {d} (शरीर का मासिक चक्र, जो एक अंडाणु और गर्भाशय को तैयार करता है)।","sw.horm":"यह चक्र <b>हॉर्मोन</b> चलाते हैं: रक्त में बहने वाले रासायनिक संदेशवाहक। उनका बढ़ना-घटना तय करता है कि अंडाणु कब छूटेगा।","sw.ovu":"अंडाणु अगला चक्र शुरू होने से लगभग 14 दिन पहले छूटता है (<b>अंडोत्सर्ग</b>): {L} − 14 = <b>दिन {ov}</b>। आज {ph} है; अभी सबसे ऊँचा हॉर्मोन {hi} है।","sw.before":"दिन {d} अंडोत्सर्ग से पहले है, इसलिए अभी शुक्राणु से मिलने के लिए कोई अंडाणु नहीं है।","sw.ovuDay":"आज अंडोत्सर्ग का दिन है: अंडाणु अभी-अभी छूटा है। अगर शुक्राणु उससे मिले, तो दोनों मिलकर 23 + 23 = 46 गुणसूत्रों वाली एक कोशिका बनाते हैं।","sw.after1":"अगर दिन {ov} को शुक्राणु अंडाणु से मिला, तो दोनों मिलकर 23 + 23 = 46 गुणसूत्रों वाली एक कोशिका बन गए। {e} दिन बाद: {dev}।","sw.after":"अगर दिन {ov} को शुक्राणु अंडाणु से मिला, तो दोनों मिलकर 23 + 23 = 46 गुणसूत्रों वाली एक कोशिका बन गए। {e} दिन बाद: {dev}।","sw.dev2":"यह बँटकर 2 से 4 कोशिकाएँ बन गई है","sw.dev3":"यह 8 से 16 कोशिकाओं की एक नन्ही गेंद है (तूतक)","sw.dev4":"यह कोशिकाओं की एक खोखली गेंद है (कोरकपुटी)","sw.dev5":"यह गेंद गर्भाशय की मुलायम परत में धँस जाती है (अंतर्रोपण)","sw.dev6":"यह गर्भाशय में जम गया है, और अपरा बनना शुरू होती है","sw.cycDoc":"चक्र की अवधि हर व्यक्ति में अलग होती है; स्वास्थ्य से जुड़े सवालों के लिए डॉक्टर से पूछें।","sw.tryD":"करके देखिए: \"चक्र का दिन\" स्लाइडर खिसकाइए और देखिए कि ग्राफ़ पर किस हॉर्मोन की रेखा सबसे ऊँची है।",
  "g1t1":"कक्षा 9–10 का सार: मनुष्य में वृषण शुक्राणु बनाते हैं और अंडाशय प्रायः हर महीने एक अंडाणु छोड़ते हैं। इन युग्मकों में से हर एक में आधा डीएनए होता है।","g1t2":"निषेचन माँ के शरीर के अंदर, अंडवाहिनी में होता है: शुक्राणु और अंडाणु मिलकर युग्मनज बनाते हैं, जो विभाजित होकर भ्रूण बनता है, गर्भाशय में स्थापित होता है और अपरा (प्लेसेंटा) से भोजन और ऑक्सीजन पाता है। लगभग नौ महीने बाद शिशु का जन्म होता है।","g1t3":"ऋतुचक्र (लगभग 28 दिन): हर महीने गर्भाशय का अस्तर भ्रूण ग्रहण करने के लिए मोटा होता है; निषेचन न हो तो यह अस्तर टूटकर ऋतुस्राव के रूप में बाहर निकलता है। कोई प्रश्न हो तो माता-पिता, शिक्षक या डॉक्टर से बात करो।","g1q":"इस भाग का काम क्या है? {x}","g1i.tes":"वृषण","g1i.ova":"अंडाशय","g1i.ovi":"अंडवाहिनी","g1i.ute":"गर्भाशय","g1i.pla":"अपरा","g1s1":"क्रम सोचो: युग्मक बनते हैं → मिलते हैं → भ्रूण बढ़ता है","g1s2":"भाग को उस क्रम के चरण से मिलाओ","g1a.tes":"शुक्राणु और टेस्टोस्टेरॉन हॉर्मोन बनाना","g1a.ova":"अंडाणु छोड़ना और हॉर्मोन बनाना","g1a.ovi":"अंडाणु को ले जाती है; यहीं निषेचन होता है","g1a.ute":"यहाँ भ्रूण बढ़कर शिशु बनता है","g1a.pla":"माँ से भ्रूण तक भोजन और ऑक्सीजन पहुँचाती है और अपशिष्ट हटाती है",
  "name":"मानव जनन: युग्मकजनन, आर्तव चक्र और प्रारंभिक परिवर्धन",
  "fsub":"d = चक्र का दिन, L = चक्र की अवधि, n = प्राथमिक कोशिकाओं की संख्या; अंडोत्सर्ग अगले चक्र से लगभग 14 दिन पहले होता है; अर्धसूत्री विभाजन अगुणित युग्मक (23 गुणसूत्र) बनाता है",
  "idea":"युग्मक अर्धसूत्री विभाजन से बनते हैं: वृषणों में एक प्राथमिक शुक्राणुकोशिका से चार शुक्राणु बनते हैं (शुक्राणुजनन); अंडाशयों में एक प्राथमिक अंडक से एक अंडाणु और छोटे ध्रुवीय पिंड बनते हैं (अंडजनन)। पीयूष ग्रंथि (एफएसएच, एलएच) और अंडाशय (एस्ट्रोजन, प्रोजेस्टेरोन) के हॉर्मोन आर्तव चक्र का नियंत्रण करते हैं; अंडोत्सर्ग लगभग बीच में होता है। अंडवाहिनी में निषेचन से द्विगुणित युग्मनज बनता है, जो विभाजित होकर तूतक और कोरकपुटी बनता है और गर्भाशय में अंतर्रोपित होता है, जहाँ अपरा बनती है।",
  "p.d":"चक्र का दिन d","p.L":"चक्र की अवधि L (दिन)","p.n":"प्राथमिक कोशिकाएँ n",
  "ex.sperm":"🔬 स्लाइड पर शुक्राणुजनन","ex.egg":"🥚 अंडजनन और पुटक","ex.cycle":"📈 आर्तव चक्र का आलेख","ex.embryo":"🧫 युग्मनज से कोरकपुटी तक",
  "ph.0":"आर्तव प्रावस्था","ph.1":"पुटकीय (प्रचुरोद्भवन) प्रावस्था","ph.2":"अंडोत्सर्ग प्रावस्था","ph.3":"पीत (स्रावी) प्रावस्था",
  "h.fsh":"एफएसएच","h.lh":"एलएच","h.est":"एस्ट्रोजन","h.pro":"प्रोजेस्टेरोन",
  "dv.0":"अभी कोई अंडाणु मुक्त नहीं (अंडोत्सर्ग से पहले)","dv.1":"अंडोत्सर्ग: द्वितीयक अंडक मुक्त; तुंबिका में निषेचन संभव","dv.2":"विभाजित होता युग्मनज: 2 से 4 कोशिकाएँ (विदलन)","dv.3":"तूतक: 8 से 16 कोशिकाएँ","dv.4":"कोरकपुटी: पोषकोरक और आंतरिक कोशिका समूह","dv.5":"गर्भाशय के अंतःस्तर में अंतर्रोपण","dv.6":"अंतर्रोपित: अपरा बनने लगती है",
  "v.day":"दिन","v.ph":"प्रावस्था","v.ov":"अंडोत्सर्ग","v.hi":"अभी सबसे अधिक हॉर्मोन","v.sp":"प्राथमिक शुक्राणुकोशिकाएँ → शुक्राणु","v.ova":"प्राथमिक अंडक → अंडाणु","v.chr":"गुणसूत्र (शरीर कोशिका → युग्मक)","v.dev":"यदि निषेचन हो",
  "t1":"{L} दिन के चक्र का दिन {d}: {ph}। अंडोत्सर्ग लगभग दिन {ov} पर होता है, अगला चक्र शुरू होने से लगभग 14 दिन पहले। अभी सबसे अधिक हॉर्मोन: {h}।",
  "t2":"अर्धसूत्री विभाजन गुणसूत्रों को 46 से 23 कर देता है। {n} प्राथमिक शुक्राणुकोशिकाओं से {s} शुक्राणु बनते हैं (हर एक से चार), पर {n} प्राथमिक अंडकों से केवल {n} अंडाणु (हर एक से एक) और छोटे ध्रुवीय पिंड बनते हैं।",
  "t3.sperm":"शुक्राणुजनन यौवनारंभ पर शुक्रजनक नलिकाओं में शुरू होता है: शुक्राणुजन (2n) बढ़कर प्राथमिक शुक्राणुकोशिकाएँ बनते हैं; अर्धसूत्री I से दो द्वितीयक शुक्राणुकोशिकाएँ, अर्धसूत्री II से चार शुक्राणुप्रसू बनते हैं, जो शुक्राणु में बदलते हैं। सर्टोली कोशिकाएँ उन्हें पोषण देती हैं; जीएनआरएच, एलएच और एफएसएच इस क्रिया का नियंत्रण करते हैं।",
  "t3.egg":"अंडजनन जन्म से पहले शुरू होता है: प्राथमिक अंडक यौवनारंभ तक पूर्वावस्था I में रुके रहते हैं। हर चक्र में एक पुटक बढ़ता है (प्राथमिक → द्वितीयक → तृतीयक → ग्राफी पुटक); अर्धसूत्री I से एक बड़ा द्वितीयक अंडक और एक छोटा प्रथम ध्रुवीय पिंड बनता है। अर्धसूत्री II तभी पूरा होता है जब शुक्राणु प्रवेश करता है।",
  "t3.cycle":"बढ़ते पुटक का एस्ट्रोजन गर्भाशय के अंतःस्तर को फिर से बनाता है (प्रचुरोद्भवन प्रावस्था); एलएच का उछाल अंडोत्सर्ग कराता है; पीत पिंड का प्रोजेस्टेरोन अंतःस्तर को तैयार रखता है (स्रावी प्रावस्था)। निषेचन न होने पर पीत पिंड नष्ट होता है और आर्तव शुरू होता है। चक्र की अवधि हर व्यक्ति में अलग होती है; स्वास्थ्य संबंधी प्रश्नों के लिए डॉक्टर से परामर्श लीजिए।",
  "t3.embryo":"निषेचन अंडवाहिनी की तुंबिका में होता है। युग्मनज विदलन से विभाजित होकर तूतक और फिर कोरकपुटी बनता है, जिसका आंतरिक कोशिका समूह भ्रूण बनाता है। निषेचन के लगभग एक सप्ताह बाद यह गर्भाशय के अंतःस्तर में अंतर्रोपित होता है; फिर अपरा भोजन और ऑक्सीजन पहुँचाती है और हॉर्मोन बनाती है। लगभग एक महीने में हृदय बनता है और लगभग नौ महीने बाद शिशु का जन्म होता है।",
  "t4":"पूछिए: एक प्राथमिक अंडक से केवल एक अंडाणु क्यों बनता है, जबकि एक प्राथमिक शुक्राणुकोशिका से चार शुक्राणु? आलेख में अंडोत्सर्ग से ठीक पहले कौन-सा हॉर्मोन चरम पर है, और कौन-सा उसके बाद ऊँचा रहता है?",
  "c.set.sperm":"महाविद्यालय प्रयोगशाला: नलिका का काट (योजनाबद्ध)","c.set.egg":"जीव विज्ञान कक्षा: पुटक की अवस्थाएँ (योजनाबद्ध)","c.set.cycle":"स्वास्थ्य कक्षा: चक्र का चार्ट","c.set.embryo":"शोध प्रयोगशाला: प्रारंभिक कोशिका विभाजन",
  "sl.0":"शुक्राणुजन (2n)","sl.1":"प्राथमिक शुक्राणुकोशिकाएँ (2n)","sl.2":"द्वितीयक शुक्राणुकोशिकाएँ (n)","sl.3":"शुक्राणुप्रसू (n)","sl.4":"शुक्राणु (n)",
  "c.sflow":"{n} प्राथमिक शुक्राणुकोशिकाएँ → {s} शुक्राणु",
  "fl.0":"प्राथमिक पुटक","fl.1":"द्वितीयक पुटक","fl.2":"तृतीयक पुटक","fl.3":"ग्राफी पुटक","fl.4":"अंडोत्सर्ग","fl.5":"पीत पिंड",
  "c.of1":"{n} प्राथमिक अंडक (2n)","c.mei1":"अर्धसूत्री I: असमान विभाजन","c.of2":"{n} द्वितीयक अंडक (n) + {n} प्रथम ध्रुवीय पिंड","c.mei2":"अर्धसूत्री II: शुक्राणु के प्रवेश के बाद ही पूरा","c.of3":"{n} अंडाणु (n) + ध्रुवीय पिंड",
  "c.fol":"अंडाशय में: पुटक बढ़ता है → पीत पिंड","c.ov":"अंडोत्सर्ग","c.endo":"गर्भाशय अंतःस्तर की मोटाई",
  "c.tube":"अंडवाहिनी (तुंबिका) → गर्भाशय","em.0":"अंडक और शुक्राणु","em.1":"युग्मनज (2n)","em.2":"2 से 4 कोशिकाएँ","em.3":"तूतक","em.4":"कोरकपुटी","em.5":"अंतर्रोपित",
  "c.e":"दिन {d}: अंडोत्सर्ग के {e} दिन बाद","c.before":"दिन {d}: अंडोत्सर्ग दिन {ov} पर होगा","c.zyg":"युग्मनज: 23 + 23 = 46 गुणसूत्र","c.pl1":"अपरा: भोजन और ऑक्सीजन अंदर, अपशिष्ट बाहर","c.pl2":"लगभग 1 महीना: हृदय बनता है; लगभग 2 महीने: हाथ-पैर और अंगुलियाँ","c.pl3":"लगभग 9 महीने: जन्म",
  "c.graph":"हॉर्मोन स्तर (सापेक्ष)","c.dayx":"चक्र का दिन","c.now":"दिन {d}","c.ovd":"अंडोत्सर्ग ≈ दिन {ov}","c.note":"केवल सामान्य विज्ञान; स्वास्थ्य प्रश्नों के लिए डॉक्टर से परामर्श लीजिए",
  "q1":"बोर्ड पर: {L} दिन के चक्र का दिन {d}। यह कौन-सी प्रावस्था है, अंडोत्सर्ग लगभग किस दिन होगा, और अभी कौन-सा हॉर्मोन सबसे अधिक है?",
  "s1a":"अंडोत्सर्ग ≈ L − 14 = {L} − 14 = दिन {ov}","s1b":"दिन {d} → {ph}; आलेख में सबसे अधिक: {h}","a1":"{ph}; अंडोत्सर्ग ≈ दिन {ov}; सबसे अधिक {h}",
  "q2":"एक काट में {n} प्राथमिक शुक्राणुकोशिकाएँ अर्धसूत्री विभाजन पूरा करती हैं। कितने शुक्राणु बनेंगे, और हर एक में कितने गुणसूत्र होंगे?",
  "s2a":"हर प्राथमिक शुक्राणुकोशिका → 2 द्वितीयक शुक्राणुकोशिकाएँ → 4 शुक्राणुप्रसू → 4 शुक्राणु","a2":"{s} शुक्राणु, हर एक में 23 गुणसूत्र",
  "q3":"{n} प्राथमिक अंडक दोनों अर्धसूत्री विभाजन पूरे करते हैं। कितने अंडाणु और कितने ध्रुवीय पिंड (प्रथम और द्वितीय) बनेंगे?",
  "s3a":"हर प्राथमिक अंडक → 1 अंडाणु + 1 प्रथम ध्रुवीय पिंड + 1 द्वितीय ध्रुवीय पिंड","a3":"{o} अंडाणु और {b} ध्रुवीय पिंड",
  "q4":"{L} दिन के नियमित चक्र में अंडोत्सर्ग लगभग किस दिन होगा, और यदि निषेचन हो तो चक्र के लगभग किस दिन अंतर्रोपण शुरू होगा (लगभग 7 दिन बाद)?",
  "a4":"अंडोत्सर्ग ≈ दिन {ov}; अंतर्रोपण ≈ दिन {im}",
  "p.w":"गर्भावस्था का सप्ताह","v.ms":"इस सप्ताह तक विकास",
  "tri.1":"पहली तिमाही","tri.2":"दूसरी तिमाही",
  "tri.3":"तीसरी तिमाही","ms.n":"पहले सप्ताह: अंतर्रोपण; अपरा बनना शुरू",
  "ms.0":"1 माह बाद: हृदय बनता है","ms.1":"दूसरे माह के अंत तक: पाद और अँगुलियाँ",
  "ms.2":"12 सप्ताह के अंत तक: अधिकतर प्रमुख अंग तंत्र बन चुके","ms.3":"पाँचवाँ माह: पहली गतियाँ, सिर पर बाल",
  "ms.4":"24 सप्ताह के अंत तक: शरीर पर महीन बाल, पलकें अलग, बरौनियाँ","ms.5":"लगभग 9 माह: पूर्ण विकसित, जन्म के लिए तैयार",
  "ex.preg":"🤰 गर्भावस्था, प्रसव और दुग्धस्रवण","t3.preg":"कक्षा के लिए गर्भावस्था की समयरेखा: हर निशान पाठ्यपुस्तक का एक पड़ाव है। पूछिए: अधिकतर अंग तंत्र किस तिमाही में बनते हैं?",
  "t5":"सप्ताह {w} ({t}): {m}। मनुष्य में गर्भावस्था (गर्भकाल) लगभग 9 माह की होती है।","t6":"अपरा नाभि रज्जु द्वारा भ्रूण को माँ से जोड़ती है: यह ऑक्सीजन और पोषक देती है और कार्बन डाइऑक्साइड व अपशिष्ट हटाती है। यह एक अंतःस्रावी ऊतक भी है जो h⁠CG, h⁠PL, एस्ट्रोजन और प्रोजेस्टोजन बनाती है; गर्भावस्था के अंत में अंडाशय रिलैक्सिन भी स्रावित करता है।",
  "t7":"प्रसव: पूर्ण विकसित भ्रूण और अपरा के संकेत गर्भाशय में हल्के संकुचन कराते हैं (गर्भ उत्क्षेपण प्रतिवर्त)। इससे माँ की पीयूष ग्रंथि से ऑक्सीटोसिन निकलता है; ऑक्सीटोसिन प्रबल संकुचन कराता है, जो और ऑक्सीटोसिन निकलवाते हैं, जब तक शिशु का जन्म न हो जाए। दुग्धस्रवण: स्तन ग्रंथियाँ दूध बनाती हैं; पहला दूध, खीस, I⁠gA प्रतिरक्षी देता है जो नवजात की रक्षा करते हैं।","c.ptl":"गर्भावस्था की समयरेखा (सप्ताह)",
  "c.wk":"सप्ताह {w}","c.plac":"अपरा: हार्मोन और विनिमय",
  "c.pl4":"h⁠CG, h⁠PL, एस्ट्रोजन, प्रोजेस्टोजन","c.pl5":"O₂ और पोषक → भ्रूण",
  "c.pl6":"CO₂ और अपशिष्ट → माँ","c.pl7":"नाभि रज्जु द्वारा",
  "c.part":"प्रसव: धनात्मक पुनर्भरण","pt.0":"गर्भ उत्क्षेपण प्रतिवर्त",
  "pt.1":"ऑक्सीटोसिन स्रावित","pt.2":"प्रबल संकुचन",
  "c.lact":"दुग्धस्रवण","c.lac1":"गर्भावस्था के अंत में स्तन ग्रंथियाँ दूध बनाती हैं",
  "c.lac2":"खीस (पहला दूध) में I⁠gA प्रतिरक्षी","c.pgraph":"गर्भावस्था में हार्मोन स्तर (सापेक्ष)",
  "h.hcg":"h⁠CG","h.hpl":"h⁠PL",
  "c.wkx":"गर्भावस्था का सप्ताह","c.note2":"केवल सामान्य विज्ञान; स्वास्थ्य प्रश्नों के लिए डॉक्टर से मिलें",
  "q5":"गर्भावस्था लगभग 40 सप्ताह की होती है। सप्ताह {w} पर लगभग कितने सप्ताह और दिन बचे हैं, और यह कौन सी तिमाही है?","s5c":"यह {t} है।",
  "a5":"{n} सप्ताह ≈ {d} दिन; {t}","s6a":"पाठ्यपुस्तक का क्रम लीजिए: अपरा, विकास, प्रसव, दुग्धस्रवण।",
  "q6.0":"अपरा द्वारा बना कौन सा हार्मोन गर्भावस्था परीक्षण में पहचाना जाता है?","s6.0":"यह अपरा का पहला हार्मोन है और गर्भावस्था के आरंभ में पीत पिंड को सक्रिय रखता है।",
  "a6.0":"h⁠CG (मानव जरायु गोनैडोट्रोपिन)","q6.1":"माँ की पीयूष ग्रंथि का कौन सा हार्मोन प्रसव के समय गर्भाशय में प्रबल संकुचन कराता है?",
  "s6.1":"गर्भ उत्क्षेपण प्रतिवर्त इसका स्राव कराता है; यह धनात्मक पुनर्भरण से काम करता है।","a6.1":"ऑक्सीटोसिन",
  "q6.2":"अपरा द्वारा बनाए जाने वाले हार्मोनों के नाम लिखिए।","s6.2":"विनिमय के अलावा अपरा एक अंतःस्रावी ऊतक भी है।",
  "a6.2":"h⁠CG, h⁠PL, एस्ट्रोजन और प्रोजेस्टोजन","q6.3":"किस अवधि के अंत तक भ्रूण के अधिकतर प्रमुख अंग तंत्र बन जाते हैं?",
  "s6.3":"1 माह बाद हृदय, दूसरे माह तक पाद, पहली तिमाही के अंत तक अंग तंत्र।","a6.3":"12 सप्ताह के अंत तक (पहली तिमाही)",
  "q6.4":"भ्रूण पहली बार कब हिलता है और उसके सिर पर बाल कब आते हैं?","s6.4":"यह दूसरी तिमाही में होता है।",
  "a6.4":"पाँचवें माह में","q6.5":"नवजात शिशु के लिए खीस क्यों महत्त्वपूर्ण है?",
  "s6.5":"पहला दूध बने-बनाए प्रतिरक्षी देता है: निष्क्रिय प्रतिरक्षा।","a6.5":"इसमें I⁠gA प्रतिरक्षी होते हैं जो शिशु की रक्षा करते हैं",
  "c.set.preg":"कक्षा की समयरेखा: गर्भावस्था"
 },
 te:{
  "sw.spIntro":"ముష్కం సూక్ష్మదర్శిని స్లైడ్‌పై శుక్రకణాలను తయారుచేయబోతున్న {n} మొదటి కణాలు (ప్రాథమిక శుక్రకణ మాతృకణాలు) కనిపిస్తాయి.","sw.egIntro":"అండాశయంలో {n} మొదటి కణాలు (ప్రాథమిక అండకణాలు) అండాలుగా మారే దారిలో ఉన్నాయి.","sw.meio":"లైంగిక కణాలు <b>క్షయకరణ విభజన</b> అనే ప్రత్యేక కణ విభజనతో ఏర్పడతాయి. అది క్రోమోజోములను (DNA పొట్లాలు, శరీరానికి సూచనలు) 46 నుంచి సగానికి, 23 కి తగ్గిస్తుంది, తద్వారా అండం + శుక్రకణం కలిస్తే మళ్లీ 46 అవుతాయి.","sw.spMake":"ప్రతి మొదటి కణం రెండుసార్లు విభజన చెంది <b>4 శుక్రకణాలను</b> తయారుచేస్తుంది: {n} × 4 = <b>{sp} శుక్రకణాలు</b>, ఒక్కొక్కదానిలో 23 క్రోమోజోములు.","sw.egMake1":"ప్రతి మొదటి కణం కూడా రెండుసార్లు విభజన చెందుతుంది, కానీ ఆహారంతో నిండిన లోపలి భాగం ఒకే కణానికి వెళ్తుంది: అది <b>1 అండాన్ని</b> మాత్రమే తయారుచేస్తుంది (దానితో పాటు నశించిపోయే చిన్న మిగులు కణాలు). కాబట్టి {n} → <b>{n} అండం</b>.","sw.egMake":"ప్రతి మొదటి కణం కూడా రెండుసార్లు విభజన చెందుతుంది, కానీ ఆహారంతో నిండిన లోపలి భాగం ఒకే కణానికి వెళ్తుంది: అది <b>1 అండాన్ని</b> మాత్రమే తయారుచేస్తుంది (దానితో పాటు నశించిపోయే చిన్న మిగులు కణాలు). కాబట్టి {n} → <b>{n} అండాలు</b>.","sw.spCmp1":"పోల్చండి: అవే {n} కణాలు అండాశయంలో ఉంటే {n} అండం మాత్రమే వస్తుంది. అండాలు తక్కువ, పెద్దవి; శుక్రకణాలు చాలా, చిన్నవి.","sw.spCmp":"పోల్చండి: అవే {n} కణాలు అండాశయంలో ఉంటే {n} అండాలు మాత్రమే వస్తాయి. అండాలు తక్కువ, పెద్దవి; శుక్రకణాలు చాలా, చిన్నవి.","sw.egCmp":"పోల్చండి: ముష్కంలో {n} మొదటి కణాలు ఉంటే {sp} శుక్రకణాలు వస్తాయి. ఒక పెద్ద అండం తొలి పిండానికి సరిపడా ఆహారాన్ని నిల్వ ఉంచుతుంది.","sw.tryN":"ప్రయత్నించండి: \"ప్రాథమిక కణాలు n\" స్లైడర్‌ను మార్చి, సంఖ్యలు మారడం చూడండి.","sw.preg":"గర్భధారణ వారం: {w}. గర్భధారణ సుమారు 40 వారాలు (9 నెలలు) ఉంటుంది. ఇది {tri} (ప్రతి త్రైమాసికం సుమారు 3 నెలలు).","sw.pregIdea":"అండం, శుక్రకణం కలిశాక కొత్త కణం మళ్లీ మళ్లీ విభజన చెంది శిశువుగా మారుతుంది. అది <b>గర్భాశయంలో</b> పెరుగుతుంది, <b>జరాయువు</b> తల్లి రక్తం నుంచి ఆహారం, ఆక్సిజన్‌ను దానికి అందిస్తుంది.","sw.mile":"చేరిన మైలురాయి: {ms}.","sw.pregDoc":"ఇది సాధారణ శాస్త్ర సమాచారం మాత్రమే; ఆరోగ్య సందేహాలకు వైద్యుడిని అడగండి.","sw.tryW":"ప్రయత్నించండి: \"గర్భధారణ వారం\" స్లైడర్‌ను లాగి, కాలరేఖపై మైలురాళ్లు వెలగడం చూడండి.","sw.cyc":"ఋతుచక్రంలో రోజు: {d} (చక్రం పొడవు: {L} రోజులు). ఇది శరీరంలో నెలనెలా జరిగే చక్రం, ఒక అండాన్ని, గర్భాశయాన్ని సిద్ధం చేస్తుంది.","sw.horm":"ఈ చక్రాన్ని <b>హార్మోన్లు</b> నడిపిస్తాయి: రక్తంలో ప్రయాణించే రసాయన సందేశవాహకాలు. అవి పెరగడం, తగ్గడం అండం ఎప్పుడు విడుదలవుతుందో నిర్ణయిస్తాయి.","sw.ovu":"తదుపరి చక్రం మొదలవడానికి సుమారు 14 రోజుల ముందు అండం విడుదలవుతుంది (<b>అండోత్సర్గం</b>): {L} − 14 = <b>రోజు {ov}</b>. ఈరోజు దశ: {ph}; ఇప్పుడు అన్నిటికంటే ఎక్కువగా ఉన్న హార్మోన్: {hi}.","sw.before":"రోజు {d} అండోత్సర్గానికి ముందు, కాబట్టి శుక్రకణాన్ని కలవడానికి ఇంకా అండం లేదు.","sw.ovuDay":"ఈరోజు అండోత్సర్గ దినం: అండం ఇప్పుడే విడుదలైంది. ఒక శుక్రకణం దాన్ని కలిస్తే, రెండూ కలిసి 23 + 23 = 46 క్రోమోజోములు ఉన్న ఒకే కణం అవుతాయి.","sw.after1":"అండోత్సర్గ దినాన (రోజు {ov}) ఒక శుక్రకణం అండాన్ని కలిస్తే, రెండూ కలిసి 23 + 23 = 46 క్రోమోజోములు ఉన్న ఒకే కణం అయ్యాయి. {e} రోజు తర్వాత: {dev}.","sw.after":"అండోత్సర్గ దినాన (రోజు {ov}) ఒక శుక్రకణం అండాన్ని కలిస్తే, రెండూ కలిసి 23 + 23 = 46 క్రోమోజోములు ఉన్న ఒకే కణం అయ్యాయి. {e} రోజుల తర్వాత: {dev}.","sw.dev2":"అది 2 నుంచి 4 కణాలుగా విభజన చెందింది","sw.dev3":"అది 8 నుంచి 16 కణాల చిన్న బంతి (మోరులా)","sw.dev4":"అది కణాలతో చేసిన బోలు బంతి (బ్లాస్టోసిస్ట్)","sw.dev5":"ఆ బంతి గర్భాశయపు మెత్తని లోపలి పొరలోకి దిగుతుంది (అంతఃస్థాపన)","sw.dev6":"అది గర్భాశయంలో స్థిరపడింది, జరాయువు ఏర్పడటం మొదలవుతుంది","sw.cycDoc":"చక్రం పొడవు మనిషి మనిషికీ మారుతుంది; ఆరోగ్య సందేహాలకు వైద్యుడిని అడగండి.","sw.tryD":"ప్రయత్నించండి: \"చక్రంలో రోజు\" స్లైడర్‌ను లాగి, గ్రాఫ్‌లో ఏ హార్మోన్ గీత అన్నిటికంటే ఎత్తుగా ఉందో చూడండి.",
  "g1t1":"9–10 తరగతుల సారాంశం: మనుషుల్లో ముష్కాలు శుక్రకణాలను తయారుచేస్తాయి, అండాశయాలు సాధారణంగా నెలకు ఒక అండాన్ని విడుదల చేస్తాయి. ఈ సంయోగబీజాల్లో ప్రతి ఒక్కదానిలో సగం డీఎన్ఏ ఉంటుంది.","g1t2":"ఫలదీకరణం తల్లి శరీరం లోపల, అండవాహికలో జరుగుతుంది: శుక్రకణం, అండం కలిసి సంయుక్తబీజం ఏర్పడుతుంది, అది విభజన చెంది పిండంగా మారి గర్భాశయంలో స్థిరపడి జరాయువు (ప్లాసెంటా) ద్వారా ఆహారం, ఆక్సిజన్ పొందుతుంది. సుమారు తొమ్మిది నెలల తర్వాత శిశువు పుడుతుంది.","g1t3":"ఋతుచక్రం (సుమారు 28 రోజులు): ప్రతి నెలా పిండాన్ని స్వీకరించడానికి గర్భాశయ లోపలి పొర మందమవుతుంది; ఫలదీకరణం జరగకపోతే ఆ పొర విచ్ఛిన్నమై ఋతుస్రావంగా బయటకు వస్తుంది. సందేహాలుంటే తల్లిదండ్రులు, ఉపాధ్యాయులు లేదా వైద్యుడితో మాట్లాడండి.","g1q":"ఈ భాగం పని ఏమిటి? {x}","g1i.tes":"ముష్కాలు","g1i.ova":"అండాశయాలు","g1i.ovi":"అండవాహిక","g1i.ute":"గర్భాశయం","g1i.pla":"జరాయువు","g1s1":"క్రమం ఆలోచించండి: సంయోగబీజాలు ఏర్పడతాయి → కలుస్తాయి → పిండం పెరుగుతుంది","g1s2":"భాగాన్ని ఆ క్రమంలోని దశతో జతచేయండి","g1a.tes":"శుక్రకణాలు, టెస్టోస్టిరాన్ హార్మోన్ తయారీ","g1a.ova":"అండాలను విడుదల చేయడం, హార్మోన్ల తయారీ","g1a.ovi":"అండాన్ని తీసుకెళుతుంది; ఫలదీకరణం ఇక్కడే","g1a.ute":"ఇక్కడ పిండం పెరిగి శిశువవుతుంది","g1a.pla":"తల్లి నుంచి పిండానికి ఆహారం, ఆక్సిజన్ అందించి వ్యర్థాలను తొలగిస్తుంది",
  "name":"మానవ ప్రత్యుత్పత్తి: సంయోగబీజోత్పత్తి, ఋతుచక్రం, తొలి అభివృద్ధి",
  "fsub":"d = చక్రంలో రోజు, L = చక్రం పొడవు, n = ప్రాథమిక కణాల సంఖ్య; తదుపరి చక్రానికి సుమారు 14 రోజుల ముందు అండోత్సర్గం; క్షయకరణ విభజన ఏకస్థితిక సంయోగబీజాలను (23 క్రోమోజోములు) ఏర్పరుస్తుంది",
  "idea":"సంయోగబీజాలు క్షయకరణ విభజనతో ఏర్పడతాయి: ముష్కాలలో ఒక ప్రాథమిక శుక్రకణ మాతృకణం నాలుగు శుక్రకణాలను ఇస్తుంది (శుక్రకణోత్పత్తి); అండాశయాలలో ఒక ప్రాథమిక అండకణం ఒక అండాన్ని, చిన్న ధ్రువ దేహాలను ఇస్తుంది (అండోత్పత్తి). పీయూష గ్రంథి (ఎఫ్‌ఎస్‌హెచ్, ఎల్‌హెచ్), అండాశయాల (ఈస్ట్రోజెన్, ప్రొజెస్టిరాన్) హార్మోన్లు ఋతుచక్రాన్ని నియంత్రిస్తాయి; అండోత్సర్గం సుమారు మధ్యలో జరుగుతుంది. ఫాలోపియన్ నాళంలో ఫలదీకరణంతో ద్వయస్థితిక సంయుక్తబీజం ఏర్పడి, విభజన చెంది మోరులా, బ్లాస్టోసిస్ట్‌గా మారి గర్భాశయంలో అంతఃస్థాపితమవుతుంది; అక్కడ జరాయువు ఏర్పడుతుంది.",
  "p.d":"చక్రంలో రోజు d","p.L":"చక్రం పొడవు L (రోజులు)","p.n":"ప్రాథమిక కణాలు n",
  "ex.sperm":"🔬 స్లైడ్‌పై శుక్రకణోత్పత్తి","ex.egg":"🥚 అండోత్పత్తి, పుటికలు","ex.cycle":"📈 ఋతుచక్ర రేఖాచిత్రం","ex.embryo":"🧫 సంయుక్తబీజం నుండి బ్లాస్టోసిస్ట్ వరకు",
  "ph.0":"ఋతుస్రావ దశ","ph.1":"పుటిక (వృద్ధి) దశ","ph.2":"అండోత్సర్గ దశ","ph.3":"ల్యూటియల్ (స్రావక) దశ",
  "h.fsh":"ఎఫ్‌ఎస్‌హెచ్","h.lh":"ఎల్‌హెచ్","h.est":"ఈస్ట్రోజెన్","h.pro":"ప్రొజెస్టిరాన్",
  "dv.0":"ఇంకా అండం విడుదల కాలేదు (అండోత్సర్గానికి ముందు)","dv.1":"అండోత్సర్గం: ద్వితీయ అండకణం విడుదల; ఆంపుల్లాలో ఫలదీకరణం సాధ్యం","dv.2":"విభజన చెందుతున్న సంయుక్తబీజం: 2 నుండి 4 కణాలు (విదళనం)","dv.3":"మోరులా: 8 నుండి 16 కణాలు","dv.4":"బ్లాస్టోసిస్ట్: ట్రోఫోబ్లాస్ట్, లోపలి కణ సమూహం","dv.5":"గర్భాశయ అంతఃస్తరంలో అంతఃస్థాపన","dv.6":"అంతఃస్థాపితం: జరాయువు ఏర్పడటం మొదలు",
  "v.day":"రోజు","v.ph":"దశ","v.ov":"అండోత్సర్గం","v.hi":"ఇప్పుడు అత్యధిక హార్మోన్","v.sp":"ప్రాథమిక శుక్రకణ మాతృకణాలు → శుక్రకణాలు","v.ova":"ప్రాథమిక అండకణాలు → అండాలు","v.chr":"క్రోమోజోములు (దేహకణం → సంయోగబీజం)","v.dev":"ఫలదీకరణం జరిగితే",
  "t1":"{L} రోజుల చక్రంలో {d}వ రోజు: {ph}. అండోత్సర్గం సుమారు {ov}వ రోజున, తదుపరి చక్రం మొదలయ్యే సుమారు 14 రోజుల ముందు జరుగుతుంది. ఇప్పుడు అత్యధిక హార్మోన్: {h}.",
  "t2":"క్షయకరణ విభజన క్రోమోజోములను 46 నుండి 23 కి తగ్గిస్తుంది. {n} ప్రాథమిక శుక్రకణ మాతృకణాలు {s} శుక్రకణాలను ఇస్తాయి (ఒక్కొక్కటి నాలుగు), కానీ {n} ప్రాథమిక అండకణాలు {n} అండాలను మాత్రమే (ఒక్కొక్కటి ఒకటి), చిన్న ధ్రువ దేహాలను ఇస్తాయి.",
  "t3.sperm":"శుక్రకణోత్పత్తి యౌవనారంభంలో శుక్రోత్పాదక నాళికల్లో మొదలవుతుంది: శుక్రకణజనకాలు (2n) పెరిగి ప్రాథమిక శుక్రకణ మాతృకణాలవుతాయి; క్షయకరణ I రెండు ద్వితీయ మాతృకణాలను, క్షయకరణ II నాలుగు శుక్రకణ పూర్వకాలను ఇస్తుంది; అవి శుక్రకణాలుగా మారుతాయి. సెర్టోలి కణాలు పోషణ ఇస్తాయి; జీఎన్‌ఆర్‌హెచ్, ఎల్‌హెచ్, ఎఫ్‌ఎస్‌హెచ్ ఈ ప్రక్రియను నియంత్రిస్తాయి.",
  "t3.egg":"అండోత్పత్తి పుట్టుకకు ముందే మొదలవుతుంది: ప్రాథమిక అండకణాలు యౌవనారంభం వరకు ప్రథమ దశ I లో ఆగి ఉంటాయి. ప్రతి చక్రంలో ఒక పుటిక పెరుగుతుంది (ప్రాథమిక → ద్వితీయ → తృతీయ → గ్రాఫియన్); క్షయకరణ I ఒక పెద్ద ద్వితీయ అండకణాన్ని, ఒక చిన్న మొదటి ధ్రువ దేహాన్ని ఇస్తుంది. శుక్రకణం ప్రవేశించినప్పుడే క్షయకరణ II పూర్తవుతుంది.",
  "t3.cycle":"పెరుగుతున్న పుటిక నుండి వచ్చే ఈస్ట్రోజెన్ గర్భాశయ అంతఃస్తరాన్ని మళ్ళీ నిర్మిస్తుంది (వృద్ధి దశ); ఎల్‌హెచ్ ఉప్పెన అండోత్సర్గానికి కారణం; కార్పస్ లూటియం నుండి ప్రొజెస్టిరాన్ అంతఃస్తరాన్ని సిద్ధంగా ఉంచుతుంది (స్రావక దశ). ఫలదీకరణం జరగకపోతే కార్పస్ లూటియం క్షీణించి ఋతుస్రావం మొదలవుతుంది. చక్రం పొడవు వ్యక్తిని బట్టి మారుతుంది; ఆరోగ్య ప్రశ్నలకు వైద్యుడిని సంప్రదించండి.",
  "t3.embryo":"ఫలదీకరణం ఫాలోపియన్ నాళం ఆంపుల్లాలో జరుగుతుంది. సంయుక్తబీజం విదళనంతో మోరులాగా, తర్వాత బ్లాస్టోసిస్ట్‌గా మారుతుంది; దాని లోపలి కణ సమూహం పిండంగా అవుతుంది. ఫలదీకరణం జరిగిన సుమారు ఒక వారానికి అది గర్భాశయ అంతఃస్తరంలో అంతఃస్థాపితమవుతుంది; తర్వాత జరాయువు ఆహారం, ఆక్సిజన్ అందిస్తూ హార్మోన్లను తయారుచేస్తుంది. సుమారు ఒక నెలకు గుండె ఏర్పడుతుంది, సుమారు తొమ్మిది నెలలకు శిశువు జన్మిస్తుంది.",
  "t4":"అడగండి: ఒక ప్రాథమిక అండకణం ఒకే అండాన్ని ఎందుకు ఇస్తుంది, ఒక ప్రాథమిక శుక్రకణ మాతృకణం నాలుగు శుక్రకణాలను ఇస్తుంది? రేఖాచిత్రంలో అండోత్సర్గానికి కొంచెం ముందు ఏ హార్మోన్ శిఖరానికి చేరుతుంది, తర్వాత ఏది ఎక్కువగా ఉంటుంది?",
  "c.set.sperm":"కళాశాల ప్రయోగశాల: నాళిక కోత (రేఖాచిత్రం)","c.set.egg":"జీవశాస్త్ర తరగతి: పుటిక దశలు (రేఖాచిత్రం)","c.set.cycle":"ఆరోగ్య తరగతి: చక్ర పటం","c.set.embryo":"పరిశోధన ప్రయోగశాల: తొలి కణ విభజనలు",
  "sl.0":"శుక్రకణజనకాలు (2n)","sl.1":"ప్రాథమిక శుక్రకణ మాతృకణాలు (2n)","sl.2":"ద్వితీయ శుక్రకణ మాతృకణాలు (n)","sl.3":"శుక్రకణ పూర్వకాలు (n)","sl.4":"శుక్రకణాలు (n)",
  "c.sflow":"{n} ప్రాథమిక శుక్రకణ మాతృకణాలు → {s} శుక్రకణాలు",
  "fl.0":"ప్రాథమిక పుటిక","fl.1":"ద్వితీయ పుటిక","fl.2":"తృతీయ పుటిక","fl.3":"గ్రాఫియన్ పుటిక","fl.4":"అండోత్సర్గం","fl.5":"కార్పస్ లూటియం",
  "c.of1":"{n} ప్రాథమిక అండకణాలు (2n)","c.mei1":"క్షయకరణ I: అసమాన విభజన","c.of2":"{n} ద్వితీయ అండకణాలు (n) + {n} మొదటి ధ్రువ దేహాలు","c.mei2":"క్షయకరణ II: శుక్రకణం ప్రవేశించాకే పూర్తి","c.of3":"{n} అండాలు (n) + ధ్రువ దేహాలు",
  "c.fol":"అండాశయంలో: పుటిక పెరుగుతుంది → కార్పస్ లూటియం","c.ov":"అండోత్సర్గం","c.endo":"గర్భాశయ అంతఃస్తరం మందం",
  "c.tube":"ఫాలోపియన్ నాళం (ఆంపుల్లా) → గర్భాశయం","em.0":"అండకణం, శుక్రకణం","em.1":"సంయుక్తబీజం (2n)","em.2":"2 నుండి 4 కణాలు","em.3":"మోరులా","em.4":"బ్లాస్టోసిస్ట్","em.5":"అంతఃస్థాపితం",
  "c.e":"{d}వ రోజు: అండోత్సర్గం తర్వాత {e} రోజులు","c.before":"{d}వ రోజు: అండోత్సర్గం {ov}వ రోజున","c.zyg":"సంయుక్తబీజం: 23 + 23 = 46 క్రోమోజోములు","c.pl1":"జరాయువు: ఆహారం, ఆక్సిజన్ లోపలికి, వ్యర్థాలు బయటకు","c.pl2":"సుమారు 1 నెల: గుండె ఏర్పడుతుంది; సుమారు 2 నెలలు: కాళ్ళు చేతులు, వేళ్ళు","c.pl3":"సుమారు 9 నెలలు: జననం",
  "c.graph":"హార్మోన్ స్థాయిలు (సాపేక్ష)","c.dayx":"చక్రంలో రోజు","c.now":"{d}వ రోజు","c.ovd":"అండోత్సర్గం ≈ {ov}వ రోజు","c.note":"సాధారణ శాస్త్రం మాత్రమే; ఆరోగ్య ప్రశ్నలకు వైద్యుడిని సంప్రదించండి",
  "q1":"బోర్డుపై: {L} రోజుల చక్రంలో {d}వ రోజు. ఇది ఏ దశ, అండోత్సర్గం సుమారు ఏ రోజు, ఇప్పుడు ఏ హార్మోన్ అత్యధికం?",
  "s1a":"అండోత్సర్గం ≈ L − 14 = {L} − 14 = {ov}వ రోజు","s1b":"{d}వ రోజు → {ph}; రేఖాచిత్రంలో అత్యధికం: {h}","a1":"{ph}; అండోత్సర్గం ≈ {ov}వ రోజు; అత్యధికం {h}",
  "q2":"ఒక కోతలో {n} ప్రాథమిక శుక్రకణ మాతృకణాలు క్షయకరణ విభజన పూర్తి చేస్తాయి. ఎన్ని శుక్రకణాలు ఏర్పడతాయి, ఒక్కోదానిలో ఎన్ని క్రోమోజోములు?",
  "s2a":"ప్రతి ప్రాథమిక మాతృకణం → 2 ద్వితీయ మాతృకణాలు → 4 శుక్రకణ పూర్వకాలు → 4 శుక్రకణాలు","a2":"{s} శుక్రకణాలు, ఒక్కోదానిలో 23 క్రోమోజోములు",
  "q3":"{n} ప్రాథమిక అండకణాలు రెండు క్షయకరణ విభజనలనూ పూర్తి చేస్తాయి. ఎన్ని అండాలు, ఎన్ని ధ్రువ దేహాలు (మొదటి, రెండవ) ఏర్పడతాయి?",
  "s3a":"ప్రతి ప్రాథమిక అండకణం → 1 అండం + 1 మొదటి ధ్రువ దేహం + 1 రెండవ ధ్రువ దేహం","a3":"{o} అండాలు, {b} ధ్రువ దేహాలు",
  "q4":"{L} రోజుల క్రమమైన చక్రంలో అండోత్సర్గం సుమారు ఏ రోజు? ఫలదీకరణం జరిగితే చక్రంలో సుమారు ఏ రోజు అంతఃస్థాపన మొదలవుతుంది (సుమారు 7 రోజుల తర్వాత)?",
  "a4":"అండోత్సర్గం ≈ {ov}వ రోజు; అంతఃస్థాపన ≈ {im}వ రోజు",
  "p.w":"గర్భధారణ వారం","v.ms":"ఈ వారానికి అభివృద్ధి",
  "tri.1":"1వ త్రైమాసికం","tri.2":"2వ త్రైమాసికం",
  "tri.3":"3వ త్రైమాసికం","ms.n":"మొదటి వారాలు: అంటిపెట్టుకోవడం; జరాయువు ఏర్పడటం మొదలు",
  "ms.0":"1 నెల తర్వాత: గుండె ఏర్పడుతుంది","ms.1":"2వ నెల చివరికి: అవయవాలు, వేళ్లు",
  "ms.2":"12 వారాల చివరికి: చాలా ప్రధాన అవయవ వ్యవస్థలు ఏర్పడతాయి","ms.3":"5వ నెల: మొదటి కదలికలు, తలపై వెంట్రుకలు",
  "ms.4":"24 వారాల చివరికి: శరీరంపై సన్నని రోమాలు, కనురెప్పలు విడిపోతాయి, కనుబొమ్మ రోమాలు","ms.5":"సుమారు 9 నెలలు: పూర్తిగా అభివృద్ధి, పుట్టుకకు సిద్ధం",
  "ex.preg":"🤰 గర్భధారణ, ప్రసవం, స్తన్యోత్పత్తి","t3.preg":"తరగతి కోసం గర్భధారణ కాలరేఖ: ప్రతి గుర్తు పాఠ్యపుస్తకంలోని ఒక మైలురాయి. అడగండి: చాలా అవయవ వ్యవస్థలు ఏ త్రైమాసికంలో ఏర్పడతాయి?",
  "t5":"వారం {w} ({t}): {m}. మానవులలో గర్భధారణ (గర్భావధి) సుమారు 9 నెలలు.","t6":"జరాయువు బొడ్డుతాడు ద్వారా పిండాన్ని తల్లితో కలుపుతుంది: ఆక్సిజన్, పోషకాలు అందించి కార్బన్ డయాక్సైడ్, వ్యర్థాలను తొలగిస్తుంది. ఇది h⁠CG, h⁠PL, ఈస్ట్రోజన్లు, ప్రొజెస్టోజన్లు తయారుచేసే అంతఃస్రావ కణజాలం కూడా; గర్భధారణ చివర్లో అండాశయం రిలాక్సిన్‌ను కూడా స్రవిస్తుంది.",
  "t7":"ప్రసవం: పూర్తిగా అభివృద్ధి చెందిన పిండం, జరాయువు నుంచి సంకేతాలు గర్భాశయంలో తేలికపాటి సంకోచాలు కలిగిస్తాయి (పిండ బహిష్కరణ ప్రతీకార చర్య). దీనివల్ల తల్లి పీయూష గ్రంథి నుంచి ఆక్సిటోసిన్ విడుదలవుతుంది; ఆక్సిటోసిన్ బలమైన సంకోచాలు కలిగిస్తుంది, అవి మరింత ఆక్సిటోసిన్ విడుదల చేయిస్తాయి, శిశువు జన్మించే వరకు. స్తన్యోత్పత్తి: క్షీర గ్రంథులు పాలు తయారుచేస్తాయి; మొదటి పాలు, ముర్రుపాలు, నవజాత శిశువును రక్షించే I⁠gA ప్రతిరక్షకాలను అందిస్తాయి.","c.ptl":"గర్భధారణ కాలరేఖ (వారాలు)",
  "c.wk":"వారం {w}","c.plac":"జరాయువు: హార్మోన్లు, మార్పిడి",
  "c.pl4":"h⁠CG, h⁠PL, ఈస్ట్రోజన్లు, ప్రొజెస్టోజన్లు","c.pl5":"O₂, పోషకాలు → పిండం",
  "c.pl6":"CO₂, వ్యర్థాలు → తల్లి","c.pl7":"బొడ్డుతాడు ద్వారా",
  "c.part":"ప్రసవం: ధనాత్మక పునఃప్రదానం","pt.0":"పిండ బహిష్కరణ ప్రతీకారం",
  "pt.1":"ఆక్సిటోసిన్ విడుదల","pt.2":"బలమైన సంకోచాలు",
  "c.lact":"స్తన్యోత్పత్తి","c.lac1":"గర్భధారణ చివర్లో క్షీర గ్రంథులు పాలు తయారుచేస్తాయి",
  "c.lac2":"ముర్రుపాలలో I⁠gA ప్రతిరక్షకాలు","c.pgraph":"గర్భధారణలో హార్మోన్ల స్థాయిలు (సాపేక్ష)",
  "h.hcg":"h⁠CG","h.hpl":"h⁠PL",
  "c.wkx":"గర్భధారణ వారం","c.note2":"సాధారణ విజ్ఞానం మాత్రమే; ఆరోగ్య ప్రశ్నలకు వైద్యుడిని సంప్రదించండి",
  "q5":"గర్భధారణ సుమారు 40 వారాలు. వారం {w} వద్ద సుమారు ఎన్ని వారాలు, రోజులు మిగిలాయి, ఇది ఏ త్రైమాసికం?","s5c":"ఇది {t}.",
  "a5":"{n} వారాలు ≈ {d} రోజులు; {t}","s6a":"పాఠ్యపుస్తక క్రమం వాడండి: జరాయువు, అభివృద్ధి, ప్రసవం, స్తన్యోత్పత్తి.",
  "q6.0":"జరాయువు తయారుచేసే ఏ హార్మోన్‌ను గర్భ నిర్ధారణ పరీక్షల్లో గుర్తిస్తారు?","s6.0":"ఇది జరాయువు మొదటి హార్మోన్, గర్భధారణ ప్రారంభంలో పసుపు దేహాన్ని పనిచేయిస్తుంది.",
  "a6.0":"h⁠CG (మానవ కోరియానిక్ గోనాడోట్రోపిన్)","q6.1":"తల్లి పీయూష గ్రంథి నుంచి వచ్చే ఏ హార్మోన్ ప్రసవ సమయంలో గర్భాశయంలో బలమైన సంకోచాలు కలిగిస్తుంది?",
  "s6.1":"పిండ బహిష్కరణ ప్రతీకారం దాని విడుదలను ప్రేరేపిస్తుంది; ఇది ధనాత్మక పునఃప్రదానంతో పనిచేస్తుంది.","a6.1":"ఆక్సిటోసిన్",
  "q6.2":"జరాయువు తయారుచేసే హార్మోన్ల పేర్లు రాయండి.","s6.2":"మార్పిడితో పాటు జరాయువు అంతఃస్రావ కణజాలం కూడా.",
  "a6.2":"h⁠CG, h⁠PL, ఈస్ట్రోజన్లు, ప్రొజెస్టోజన్లు","q6.3":"ఏ కాలం చివరికి పిండంలో చాలా ప్రధాన అవయవ వ్యవస్థలు ఏర్పడతాయి?",
  "s6.3":"1 నెల తర్వాత గుండె, 2వ నెలకు అవయవాలు, మొదటి త్రైమాసికం చివరికి అవయవ వ్యవస్థలు.","a6.3":"12 వారాల చివరికి (మొదటి త్రైమాసికం)",
  "q6.4":"పిండం మొదటిసారి ఎప్పుడు కదులుతుంది, తలపై వెంట్రుకలు ఎప్పుడు వస్తాయి?","s6.4":"ఇది రెండో త్రైమాసికంలో జరుగుతుంది.",
  "a6.4":"ఐదో నెలలో","q6.5":"నవజాత శిశువుకు ముర్రుపాలు ఎందుకు ముఖ్యం?",
  "s6.5":"మొదటి పాలు తయారైన ప్రతిరక్షకాలను అందిస్తాయి: నిష్క్రియాత్మక వ్యాధినిరోధకత.","a6.5":"అందులో శిశువును రక్షించే I⁠gA ప్రతిరక్షకాలు ఉంటాయి",
  "c.set.preg":"తరగతి కాలరేఖ: గర్భధారణ"
 },
 ta:{
  "sw.spIntro":"விந்தகத்தின் நுண்ணோக்கி வில்லையில், விந்தணுக்களை உருவாக்கப்போகும் {n} தொடக்க செல்கள் (முதல்நிலை விந்து செல்கள்) தெரிகின்றன.","sw.egIntro":"அண்டகத்தில் {n} தொடக்க செல்கள் (முதல்நிலை அண்ட செல்கள்) அண்டங்களாக மாறும் வழியில் உள்ளன.","sw.meio":"இனச்செல்கள் <b>குன்றல் பகுப்பு</b> எனப்படும் ஒரு சிறப்பு செல் பகுப்பால் உருவாகின்றன. அது குரோமோசோம்களை (DNA பொட்டலங்கள், உடலின் அறிவுறுத்தல்கள்) 46 இலிருந்து பாதியாக்கி 23 ஆக்குகிறது; அதனால் அண்டம் + விந்தணு சேர்ந்தால் மீண்டும் 46 ஆகிறது.","sw.spMake":"ஒவ்வொரு தொடக்க செல்லும் இருமுறை பிரிந்து <b>4 விந்தணுக்களை</b> உருவாக்குகிறது: {n} × 4 = <b>{sp} விந்தணுக்கள்</b>, ஒவ்வொன்றிலும் 23 குரோமோசோம்கள்.","sw.egMake1":"ஒவ்வொரு தொடக்க செல்லும் இருமுறை பிரிகிறது, ஆனால் உணவு நிறைந்த உட்பகுதி ஒரே ஒரு செல்லுக்குச் செல்கிறது: அது <b>1 அண்டத்தை</b> மட்டுமே உருவாக்குகிறது (அழிந்துபோகும் சிறு மீதி செல்களுடன்). எனவே {n} → <b>{n} அண்டம்</b>.","sw.egMake":"ஒவ்வொரு தொடக்க செல்லும் இருமுறை பிரிகிறது, ஆனால் உணவு நிறைந்த உட்பகுதி ஒரே ஒரு செல்லுக்குச் செல்கிறது: அது <b>1 அண்டத்தை</b> மட்டுமே உருவாக்குகிறது (அழிந்துபோகும் சிறு மீதி செல்களுடன்). எனவே {n} → <b>{n} அண்டங்கள்</b>.","sw.spCmp1":"ஒப்பிடுங்கள்: அதே {n} செல்கள் அண்டகத்தில் இருந்தால் {n} அண்டம் மட்டுமே கிடைக்கும். அண்டங்கள் குறைவு, பெரியவை; விந்தணுக்கள் நிறைய, சிறியவை.","sw.spCmp":"ஒப்பிடுங்கள்: அதே {n} செல்கள் அண்டகத்தில் இருந்தால் {n} அண்டங்கள் மட்டுமே கிடைக்கும். அண்டங்கள் குறைவு, பெரியவை; விந்தணுக்கள் நிறைய, சிறியவை.","sw.egCmp":"ஒப்பிடுங்கள்: விந்தகத்தில் {n} தொடக்க செல்கள் இருந்தால் {sp} விந்தணுக்கள் கிடைக்கும். ஒரு பெரிய அண்டம் தொடக்கக் கருவுக்குப் போதுமான உணவைச் சேமித்து வைக்கிறது.","sw.tryN":"முயன்று பாருங்கள்: \"முதல்நிலை செல்கள் n\" நகர்த்தியை மாற்றி, எண்ணிக்கைகள் மாறுவதைப் பாருங்கள்.","sw.preg":"கர்ப்ப வாரம்: {w}. கர்ப்பம் ஏறக்குறைய 40 வாரங்கள் (9 மாதங்கள்) நீடிக்கும். இது {tri} (ஒவ்வொரு மூன்று மாதப் பகுதியும் ஏறக்குறைய 3 மாதம்).","sw.pregIdea":"அண்டமும் விந்தணுவும் சேர்ந்த பிறகு, புதிய செல் மீண்டும் மீண்டும் பிரிந்து குழந்தையாக வளர்கிறது. அது <b>கருப்பையில்</b> வளர்கிறது, <b>நஞ்சுக்கொடி</b> தாயின் இரத்தத்திலிருந்து உணவையும் ஆக்சிஜனையும் அதற்குக் கொடுக்கிறது.","sw.mile":"எட்டிய மைல்கல்: {ms}.","sw.pregDoc":"இது பொது அறிவியல் மட்டுமே; உடல்நலக் கேள்விகளுக்கு மருத்துவரைக் கேளுங்கள்.","sw.tryW":"முயன்று பாருங்கள்: \"கர்ப்ப வாரம்\" நகர்த்தியை இழுத்து, காலக்கோட்டில் மைல்கற்கள் ஒளிர்வதைப் பாருங்கள்.","sw.cyc":"மாதவிடாய் சுழற்சியின் நாள்: {d} (சுழற்சி நீளம்: {L} நாட்கள்). இது உடலின் மாதாந்திரச் சுழற்சி; ஓர் அண்டத்தையும் கருப்பையையும் தயார் செய்கிறது.","sw.horm":"இந்தச் சுழற்சியை <b>ஹார்மோன்கள்</b> இயக்குகின்றன: இரத்தத்தில் பயணிக்கும் வேதியியல் தூதுவர்கள். அவற்றின் ஏற்ற இறக்கமே அண்டம் எப்போது விடுபடும் என்பதைத் தீர்மானிக்கிறது.","sw.ovu":"அடுத்த சுழற்சி தொடங்குவதற்கு ஏறக்குறைய 14 நாள் முன் அண்டம் விடுபடுகிறது (<b>அண்டம் விடுபடுதல்</b>): {L} − 14 = <b>நாள் {ov}</b>. இன்றைய நிலை: {ph}; இப்போது மிக அதிகமாக உள்ள ஹார்மோன்: {hi}.","sw.before":"நாள் {d} அண்டம் விடுபடுவதற்கு முன்பு, எனவே விந்தணுவைச் சந்திக்க இன்னும் அண்டம் இல்லை.","sw.ovuDay":"இன்று அண்டம் விடுபடும் நாள்: அண்டம் இப்போதுதான் வெளியானது. ஒரு விந்தணு அதைச் சந்தித்தால், இரண்டும் சேர்ந்து 23 + 23 = 46 குரோமோசோம்கள் கொண்ட ஒரே செல் ஆகின்றன.","sw.after1":"அண்டம் விடுபட்ட நாளில் (நாள் {ov}) ஒரு விந்தணு அண்டத்தைச் சந்தித்திருந்தால், இரண்டும் சேர்ந்து 23 + 23 = 46 குரோமோசோம்கள் கொண்ட ஒரே செல் ஆகியிருக்கும். {e} நாள் கழித்து: {dev}.","sw.after":"அண்டம் விடுபட்ட நாளில் (நாள் {ov}) ஒரு விந்தணு அண்டத்தைச் சந்தித்திருந்தால், இரண்டும் சேர்ந்து 23 + 23 = 46 குரோமோசோம்கள் கொண்ட ஒரே செல் ஆகியிருக்கும். {e} நாட்கள் கழித்து: {dev}.","sw.dev2":"அது 2 முதல் 4 செல்களாகப் பிரிந்துள்ளது","sw.dev3":"அது 8 முதல் 16 செல்கள் கொண்ட ஒரு சிறு பந்து (மொருலா)","sw.dev4":"அது செல்களால் ஆன ஒரு உள்ளீடற்ற பந்து (பிளாஸ்டோசிஸ்ட்)","sw.dev5":"அந்தப் பந்து கருப்பையின் மென்மையான உட்சுவரில் பதிகிறது (கருப்பதிவு)","sw.dev6":"அது கருப்பையில் நிலைத்துவிட்டது, நஞ்சுக்கொடி உருவாகத் தொடங்குகிறது","sw.cycDoc":"சுழற்சியின் நீளம் ஆளுக்கு ஆள் மாறுபடும்; உடல்நலக் கேள்விகளுக்கு மருத்துவரைக் கேளுங்கள்.","sw.tryD":"முயன்று பாருங்கள்: \"சுழற்சியின் நாள்\" நகர்த்தியை இழுத்து, வரைபடத்தில் எந்த ஹார்மோன் கோடு மிக உயரமாக உள்ளது என்று பாருங்கள்.",
  "g1t1":"9–10 வகுப்புச் சுருக்கம்: மனிதரில் விந்தகங்கள் விந்தணுக்களை உருவாக்குகின்றன, அண்டகங்கள் பொதுவாக மாதம் ஒரு அண்டத்தை வெளியிடுகின்றன. இந்த இனச்செல்கள் ஒவ்வொன்றும் பாதி டிஎன்ஏவைக் கொண்டுள்ளன.","g1t2":"கருவுறுதல் தாயின் உடலுக்குள், அண்டநாளத்தில் நடக்கிறது: விந்தணுவும் அண்டமும் இணைந்து கருமுட்டை உருவாகிறது, அது பிரிந்து கருவாகி கருப்பையில் பதிந்து தொப்புள்கொடி இணைப்பு (நஞ்சுக்கொடி) வழியாக உணவும் ஆக்சிஜனும் பெறுகிறது. சுமார் ஒன்பது மாதங்களில் குழந்தை பிறக்கிறது.","g1t3":"மாதவிடாய் சுழற்சி (சுமார் 28 நாட்கள்): ஒவ்வொரு மாதமும் கருவை ஏற்கக் கருப்பையின் உட்சுவர் தடிக்கிறது; கருவுறுதல் நடக்கவில்லையெனில் அந்தச் சுவர் சிதைந்து மாதவிடாயாக வெளியேறுகிறது. சந்தேகம் இருந்தால் பெற்றோர், ஆசிரியர் அல்லது மருத்துவரிடம் பேசுங்கள்.","g1q":"இந்தப் பகுதியின் பணி என்ன? {x}","g1i.tes":"விந்தகங்கள்","g1i.ova":"அண்டகங்கள்","g1i.ovi":"அண்டநாளம்","g1i.ute":"கருப்பை","g1i.pla":"நஞ்சுக்கொடி","g1s1":"வரிசையை நினையுங்கள்: இனச்செல்கள் உருவாகின்றன → இணைகின்றன → கரு வளர்கிறது","g1s2":"பகுதியை அந்த வரிசையின் படியுடன் பொருத்துங்கள்","g1a.tes":"விந்தணுக்களையும் டெஸ்டோஸ்டிரோன் ஹார்மோனையும் உருவாக்குதல்","g1a.ova":"அண்டங்களை வெளியிடுதல், ஹார்மோன்களை உருவாக்குதல்","g1a.ovi":"அண்டத்தைக் கொண்டுசெல்கிறது; கருவுறுதல் இங்கே நடக்கிறது","g1a.ute":"இங்கே கரு வளர்ந்து குழந்தையாகிறது","g1a.pla":"தாயிடமிருந்து கருவுக்கு உணவும் ஆக்சிஜனும் தந்து கழிவை நீக்குகிறது",
  "name":"மனித இனப்பெருக்கம்: இனச்செல் உருவாக்கம், மாதவிடாய் சுழற்சி, தொடக்க வளர்ச்சி",
  "fsub":"d = சுழற்சியின் நாள், L = சுழற்சியின் நீளம், n = முதல்நிலை செல்களின் எண்ணிக்கை; அடுத்த சுழற்சிக்கு சுமார் 14 நாள் முன் அண்டம் விடுபடுகிறது; குன்றல் பகுப்பு ஒருமடிய இனச்செல்களை (23 குரோமோசோம்கள்) உருவாக்குகிறது",
  "idea":"இனச்செல்கள் குன்றல் பகுப்பால் உருவாகின்றன: விந்தகங்களில் ஒரு முதல்நிலை விந்து செல் நான்கு விந்தணுக்களைத் தருகிறது (விந்தணு உருவாக்கம்); அண்டகங்களில் ஒரு முதல்நிலை அண்ட செல் ஒரு அண்டத்தையும் சிறிய துருவ உடலங்களையும் தருகிறது (அண்ட உருவாக்கம்). பிட்யூட்டரி (எஃப்எஸ்ஹெச், எல்ஹெச்), அண்டகங்கள் (ஈஸ்ட்ரோஜன், புரோஜெஸ்டிரான்) ஆகியவற்றின் ஹார்மோன்கள் மாதவிடாய் சுழற்சியைக் கட்டுப்படுத்துகின்றன; அண்டம் விடுபடுதல் ஏறக்குறைய நடுவில் நிகழ்கிறது. அண்ட நாளத்தில் கருவுறுதலால் இருமடிய கருமுட்டை உருவாகி, பகுப்படைந்து மொருலா, பிளாஸ்டோசிஸ்ட் ஆகி கருப்பையில் பதிகிறது; அங்கே நஞ்சுக்கொடி உருவாகிறது.",
  "p.d":"சுழற்சியின் நாள் d","p.L":"சுழற்சி நீளம் L (நாட்கள்)","p.n":"முதல்நிலை செல்கள் n",
  "ex.sperm":"🔬 கண்ணாடித் தகட்டில் விந்தணு உருவாக்கம்","ex.egg":"🥚 அண்ட உருவாக்கம், நுண்ணறைகள்","ex.cycle":"📈 மாதவிடாய் சுழற்சி வரைபடம்","ex.embryo":"🧫 கருமுட்டையிலிருந்து பிளாஸ்டோசிஸ்ட் வரை",
  "ph.0":"மாதவிடாய் நிலை","ph.1":"நுண்ணறை (பெருக்க) நிலை","ph.2":"அண்டம் விடுபடும் நிலை","ph.3":"லூட்டியல் (சுரப்பு) நிலை",
  "h.fsh":"எஃப்எஸ்ஹெச்","h.lh":"எல்ஹெச்","h.est":"ஈஸ்ட்ரோஜன்","h.pro":"புரோஜெஸ்டிரான்",
  "dv.0":"இன்னும் அண்டம் விடுபடவில்லை (அண்டம் விடுபடுவதற்கு முன்)","dv.1":"அண்டம் விடுபடுதல்: இரண்டாம்நிலை அண்ட செல் வெளியேறுகிறது; ஆம்புல்லாவில் கருவுறுதல் நிகழலாம்","dv.2":"பகுப்படையும் கருமுட்டை: 2 முதல் 4 செல்கள் (பிளவுறுதல்)","dv.3":"மொருலா: 8 முதல் 16 செல்கள்","dv.4":"பிளாஸ்டோசிஸ்ட்: டிரோபோபிளாஸ்ட், உள் செல் திரள்","dv.5":"கருப்பை உட்படலத்தில் கருப்பதிவு","dv.6":"பதிந்தது: நஞ்சுக்கொடி உருவாகத் தொடங்குகிறது",
  "v.day":"நாள்","v.ph":"நிலை","v.ov":"அண்டம் விடுபடுதல்","v.hi":"இப்போது அதிக ஹார்மோன்","v.sp":"முதல்நிலை விந்து செல்கள் → விந்தணுக்கள்","v.ova":"முதல்நிலை அண்ட செல்கள் → அண்டங்கள்","v.chr":"குரோமோசோம்கள் (உடல் செல் → இனச்செல்)","v.dev":"கருவுறுதல் நிகழ்ந்தால்",
  "t1":"{L} நாள் சுழற்சியின் {d}-ஆம் நாள்: {ph}. அண்டம் சுமார் {ov}-ஆம் நாளில், அடுத்த சுழற்சி தொடங்குவதற்கு சுமார் 14 நாள் முன் விடுபடுகிறது. இப்போது அதிக ஹார்மோன்: {h}.",
  "t2":"குன்றல் பகுப்பு குரோமோசோம்களை 46-இலிருந்து 23 ஆகக் குறைக்கிறது. {n} முதல்நிலை விந்து செல்கள் {s} விந்தணுக்களைத் தருகின்றன (ஒவ்வொன்றும் நான்கு), ஆனால் {n} முதல்நிலை அண்ட செல்கள் {n} அண்டங்களை மட்டுமே (ஒவ்வொன்றும் ஒன்று) சிறிய துருவ உடலங்களுடன் தருகின்றன.",
  "t3.sperm":"விந்தணு உருவாக்கம் பருவமடைதலில் விந்து நுண்குழல்களில் தொடங்குகிறது: விந்துத் தாய் செல்கள் (2n) வளர்ந்து முதல்நிலை விந்து செல்களாகின்றன; குன்றல் பகுப்பு I இரண்டு இரண்டாம்நிலை செல்களையும், குன்றல் பகுப்பு II நான்கு விந்து முன்செல்களையும் தருகிறது; அவை விந்தணுக்களாக மாறுகின்றன. செர்டோலி செல்கள் ஊட்டமளிக்கின்றன; ஜிஎன்ஆர்ஹெச், எல்ஹெச், எஃப்எஸ்ஹெச் இதைக் கட்டுப்படுத்துகின்றன.",
  "t3.egg":"அண்ட உருவாக்கம் பிறப்பதற்கு முன்பே தொடங்குகிறது: முதல்நிலை அண்ட செல்கள் பருவமடையும் வரை முதல்நிலை I-இல் காத்திருக்கின்றன. ஒவ்வொரு சுழற்சியிலும் ஒரு நுண்ணறை வளர்கிறது (முதல்நிலை → இரண்டாம்நிலை → மூன்றாம்நிலை → கிராஃபியன்); குன்றல் பகுப்பு I ஒரு பெரிய இரண்டாம்நிலை அண்ட செல்லையும் ஒரு சிறிய முதல் துருவ உடலத்தையும் தருகிறது. விந்தணு நுழைந்தால் மட்டுமே குன்றல் பகுப்பு II முடிகிறது.",
  "t3.cycle":"வளரும் நுண்ணறையின் ஈஸ்ட்ரோஜன் கருப்பை உட்படலத்தை மீண்டும் உருவாக்குகிறது (பெருக்க நிலை); எல்ஹெச் எழுச்சி அண்டத்தை விடுவிக்கிறது; கார்பஸ் லூட்டியத்தின் புரோஜெஸ்டிரான் உட்படலத்தைத் தயாராக வைக்கிறது (சுரப்பு நிலை). கருவுறுதல் இல்லையெனில் கார்பஸ் லூட்டியம் சிதைந்து மாதவிடாய் தொடங்குகிறது. சுழற்சியின் நீளம் ஆளுக்கு ஆள் மாறும்; உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகுங்கள்.",
  "t3.embryo":"கருவுறுதல் அண்ட நாளத்தின் ஆம்புல்லாவில் நிகழ்கிறது. கருமுட்டை பிளவுறுதலால் மொருலாவாகவும் பின் பிளாஸ்டோசிஸ்டாகவும் மாறுகிறது; அதன் உள் செல் திரள் கருவாகிறது. கருவுற்று சுமார் ஒரு வாரத்தில் அது கருப்பை உட்படலத்தில் பதிகிறது; பின் நஞ்சுக்கொடி உணவும் ஆக்சிஜனும் அளித்து ஹார்மோன்களை உருவாக்குகிறது. சுமார் ஒரு மாதத்தில் இதயம் உருவாகிறது; சுமார் ஒன்பது மாதங்களில் குழந்தை பிறக்கிறது.",
  "t4":"கேளுங்கள்: ஒரு முதல்நிலை அண்ட செல் ஏன் ஒரே அண்டத்தைத் தருகிறது, ஆனால் ஒரு முதல்நிலை விந்து செல் நான்கு விந்தணுக்களைத் தருகிறது? வரைபடத்தில் அண்டம் விடுபடுவதற்குச் சற்று முன் எந்த ஹார்மோன் உச்சம் அடைகிறது, பின் எது அதிகமாக இருக்கிறது?",
  "c.set.sperm":"கல்லூரி ஆய்வகம்: நுண்குழல் வெட்டு (திட்டப்படம்)","c.set.egg":"உயிரியல் வகுப்பு: நுண்ணறை நிலைகள் (திட்டப்படம்)","c.set.cycle":"உடல்நல வகுப்பு: சுழற்சி அட்டவணை","c.set.embryo":"ஆராய்ச்சி ஆய்வகம்: தொடக்க செல் பகுப்புகள்",
  "sl.0":"விந்துத் தாய் செல்கள் (2n)","sl.1":"முதல்நிலை விந்து செல்கள் (2n)","sl.2":"இரண்டாம்நிலை விந்து செல்கள் (n)","sl.3":"விந்து முன்செல்கள் (n)","sl.4":"விந்தணுக்கள் (n)",
  "c.sflow":"{n} முதல்நிலை விந்து செல்கள் → {s} விந்தணுக்கள்",
  "fl.0":"முதல்நிலை நுண்ணறை","fl.1":"இரண்டாம்நிலை நுண்ணறை","fl.2":"மூன்றாம்நிலை நுண்ணறை","fl.3":"கிராஃபியன் நுண்ணறை","fl.4":"அண்டம் விடுபடுதல்","fl.5":"கார்பஸ் லூட்டியம்",
  "c.of1":"{n} முதல்நிலை அண்ட செல்கள் (2n)","c.mei1":"குன்றல் பகுப்பு I: சமமற்ற பகுப்பு","c.of2":"{n} இரண்டாம்நிலை அண்ட செல்கள் (n) + {n} முதல் துருவ உடலங்கள்","c.mei2":"குன்றல் பகுப்பு II: விந்தணு நுழைந்த பின்பே முடிவு","c.of3":"{n} அண்டங்கள் (n) + துருவ உடலங்கள்",
  "c.fol":"அண்டகத்தில்: நுண்ணறை வளர்கிறது → கார்பஸ் லூட்டியம்","c.ov":"அண்டம் விடுபடுதல்","c.endo":"கருப்பை உட்படலத்தின் தடிமன்",
  "c.tube":"அண்ட நாளம் (ஆம்புல்லா) → கருப்பை","em.0":"அண்ட செல், விந்தணு","em.1":"கருமுட்டை (2n)","em.2":"2 முதல் 4 செல்கள்","em.3":"மொருலா","em.4":"பிளாஸ்டோசிஸ்ட்","em.5":"பதிந்தது",
  "c.e":"{d}-ஆம் நாள்: அண்டம் விடுபட்டு {e} நாட்கள்","c.before":"{d}-ஆம் நாள்: அண்டம் {ov}-ஆம் நாளில் விடுபடும்","c.zyg":"கருமுட்டை: 23 + 23 = 46 குரோமோசோம்கள்","c.pl1":"நஞ்சுக்கொடி: உணவும் ஆக்சிஜனும் உள்ளே, கழிவுகள் வெளியே","c.pl2":"சுமார் 1 மாதம்: இதயம் உருவாகிறது; சுமார் 2 மாதம்: கை கால்கள், விரல்கள்","c.pl3":"சுமார் 9 மாதம்: பிறப்பு",
  "c.graph":"ஹார்மோன் அளவுகள் (ஒப்பீட்டு)","c.dayx":"சுழற்சியின் நாள்","c.now":"{d}-ஆம் நாள்","c.ovd":"அண்டம் விடுபடுதல் ≈ {ov}-ஆம் நாள்","c.note":"பொது அறிவியல் மட்டும்; உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகுங்கள்",
  "q1":"பலகையில்: {L} நாள் சுழற்சியின் {d}-ஆம் நாள். இது எந்த நிலை, அண்டம் சுமார் எந்த நாளில் விடுபடும், இப்போது எந்த ஹார்மோன் அதிகம்?",
  "s1a":"அண்டம் விடுபடுதல் ≈ L − 14 = {L} − 14 = {ov}-ஆம் நாள்","s1b":"{d}-ஆம் நாள் → {ph}; வரைபடத்தில் அதிகம்: {h}","a1":"{ph}; அண்டம் விடுபடுதல் ≈ {ov}-ஆம் நாள்; அதிகம் {h}",
  "q2":"ஒரு வெட்டில் {n} முதல்நிலை விந்து செல்கள் குன்றல் பகுப்பை முடிக்கின்றன. எத்தனை விந்தணுக்கள் உருவாகும், ஒவ்வொன்றிலும் எத்தனை குரோமோசோம்கள்?",
  "s2a":"ஒவ்வொரு முதல்நிலை விந்து செல் → 2 இரண்டாம்நிலை செல்கள் → 4 விந்து முன்செல்கள் → 4 விந்தணுக்கள்","a2":"{s} விந்தணுக்கள், ஒவ்வொன்றிலும் 23 குரோமோசோம்கள்",
  "q3":"{n} முதல்நிலை அண்ட செல்கள் இரண்டு குன்றல் பகுப்புகளையும் முடிக்கின்றன. எத்தனை அண்டங்களும் எத்தனை துருவ உடலங்களும் (முதல், இரண்டாம்) உருவாகும்?",
  "s3a":"ஒவ்வொரு முதல்நிலை அண்ட செல் → 1 அண்டம் + 1 முதல் துருவ உடலம் + 1 இரண்டாம் துருவ உடலம்","a3":"{o} அண்டங்கள், {b} துருவ உடலங்கள்",
  "q4":"{L} நாள் சீரான சுழற்சியில் அண்டம் சுமார் எந்த நாளில் விடுபடும்? கருவுறுதல் நிகழ்ந்தால் சுழற்சியின் சுமார் எந்த நாளில் கருப்பதிவு தொடங்கும் (சுமார் 7 நாள் பின்)?",
  "a4":"அண்டம் விடுபடுதல் ≈ {ov}-ஆம் நாள்; கருப்பதிவு ≈ {im}-ஆம் நாள்",
  "p.w":"கர்ப்ப வாரம்","v.ms":"இந்த வாரம் வரை வளர்ச்சி",
  "tri.1":"1-ஆம் மூன்று மாதம்","tri.2":"2-ஆம் மூன்று மாதம்",
  "tri.3":"3-ஆம் மூன்று மாதம்","ms.n":"முதல் வாரங்கள்: கருப்பதிவு; நஞ்சுக்கொடி உருவாகத் தொடங்குகிறது",
  "ms.0":"1 மாதத்துக்குப் பின்: இதயம் உருவாகிறது","ms.1":"2-ஆம் மாத இறுதி: கை கால்கள், விரல்கள்",
  "ms.2":"12 வார இறுதி: பெரும்பாலான முக்கிய உறுப்பு மண்டலங்கள் உருவாகின்றன","ms.3":"5-ஆம் மாதம்: முதல் அசைவுகள், தலையில் முடி",
  "ms.4":"24 வார இறுதி: உடலில் மெல்லிய முடி, இமைகள் பிரிகின்றன, கண்ணிமை முடிகள்","ms.5":"சுமார் 9 மாதம்: முழு வளர்ச்சி, பிறப்புக்குத் தயார்",
  "ex.preg":"🤰 கர்ப்பம், மகப்பேறு, பாலூட்டல்","t3.preg":"வகுப்புக்கான கர்ப்பக் காலக்கோடு: ஒவ்வொரு குறியும் பாடநூலின் ஒரு மைல்கல். கேளுங்கள்: பெரும்பாலான உறுப்பு மண்டலங்கள் எந்த மூன்று மாதப் பகுதியில் உருவாகின்றன?",
  "t5":"வாரம் {w} ({t}): {m}. மனிதர்களில் கர்ப்பம் (கருவளர் காலம்) சுமார் 9 மாதங்கள்.","t6":"நஞ்சுக்கொடி தொப்புள்கொடி வழியாகக் கருவைத் தாயுடன் இணைக்கிறது: ஆக்ஸிஜனும் ஊட்டப்பொருள்களும் தருகிறது, கார்பன் டைஆக்சைடையும் கழிவுகளையும் நீக்குகிறது. இது h⁠CG, h⁠PL, ஈஸ்ட்ரோஜன்கள், புரோஜெஸ்டோஜன்கள் உருவாக்கும் நாளமில்லாத் திசுவும் ஆகும்; கர்ப்பத்தின் இறுதியில் அண்டகம் ரிலாக்சினையும் சுரக்கிறது.",
  "t7":"மகப்பேறு: முழு வளர்ச்சியடைந்த சிசுவிடமிருந்தும் நஞ்சுக்கொடியிடமிருந்தும் வரும் சைகைகள் கருப்பையில் லேசான சுருக்கங்களை உண்டாக்குகின்றன (சிசு வெளியேற்ற அனிச்சை). இதனால் தாயின் பிட்யூட்டரியிலிருந்து ஆக்ஸிடோசின் வெளியாகிறது; ஆக்ஸிடோசின் வலுவான சுருக்கங்களை உண்டாக்க, அவை மேலும் ஆக்ஸிடோசினை வெளியிடுகின்றன, குழந்தை பிறக்கும் வரை. பாலூட்டல்: பால் சுரப்பிகள் பாலை உருவாக்குகின்றன; முதல் பாலான சீம்பால் புதிதாகப் பிறந்த குழந்தையைக் காக்கும் I⁠gA எதிர்ப்பொருள்களைத் தருகிறது.","c.ptl":"கர்ப்பக் காலக்கோடு (வாரங்கள்)",
  "c.wk":"வாரம் {w}","c.plac":"நஞ்சுக்கொடி: ஹார்மோன்கள், பரிமாற்றம்",
  "c.pl4":"h⁠CG, h⁠PL, ஈஸ்ட்ரோஜன்கள், புரோஜெஸ்டோஜன்கள்","c.pl5":"O₂, ஊட்டப்பொருள் → கரு",
  "c.pl6":"CO₂, கழிவுகள் → தாய்","c.pl7":"தொப்புள்கொடி வழியாக",
  "c.part":"மகப்பேறு: நேர் பின்னூட்டம்","pt.0":"சிசு வெளியேற்ற அனிச்சை",
  "pt.1":"ஆக்ஸிடோசின் வெளியீடு","pt.2":"வலுவான சுருக்கங்கள்",
  "c.lact":"பாலூட்டல்","c.lac1":"கர்ப்ப இறுதியில் பால் சுரப்பிகள் பால் உருவாக்குகின்றன",
  "c.lac2":"சீம்பாலில் I⁠gA எதிர்ப்பொருள்கள்","c.pgraph":"கர்ப்பத்தில் ஹார்மோன் அளவுகள் (ஒப்பீட்டு)",
  "h.hcg":"h⁠CG","h.hpl":"h⁠PL",
  "c.wkx":"கர்ப்ப வாரம்","c.note2":"பொது அறிவியல் மட்டுமே; உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகவும்",
  "q5":"கர்ப்பம் சுமார் 40 வாரங்கள். வாரம் {w} இல் ஏறக்குறைய எத்தனை வாரங்களும் நாட்களும் மீதம், இது எந்த மூன்று மாதப் பகுதி?","s5c":"இது {t}.",
  "a5":"{n} வாரங்கள் ≈ {d} நாட்கள்; {t}","s6a":"பாடநூல் வரிசையைப் பயன்படுத்துங்கள்: நஞ்சுக்கொடி, வளர்ச்சி, மகப்பேறு, பாலூட்டல்.",
  "q6.0":"நஞ்சுக்கொடி உருவாக்கும் எந்த ஹார்மோன் கர்ப்பப் பரிசோதனையில் கண்டறியப்படுகிறது?","s6.0":"இது நஞ்சுக்கொடியின் முதல் ஹார்மோன்; கர்ப்பத் தொடக்கத்தில் கார்பஸ் லூட்டியத்தைச் செயல்பட வைக்கிறது.",
  "a6.0":"h⁠CG (மனித கோரியானிக் கொனடோட்ரோபின்)","q6.1":"தாயின் பிட்யூட்டரியிலிருந்து வரும் எந்த ஹார்மோன் மகப்பேற்றின்போது கருப்பையில் வலுவான சுருக்கங்களை உண்டாக்குகிறது?",
  "s6.1":"சிசு வெளியேற்ற அனிச்சை அதன் வெளியீட்டைத் தூண்டுகிறது; இது நேர் பின்னூட்டத்தால் செயல்படுகிறது.","a6.1":"ஆக்ஸிடோசின்",
  "q6.2":"நஞ்சுக்கொடி உருவாக்கும் ஹார்மோன்களைப் பெயரிடுக.","s6.2":"பரிமாற்றம் தவிர, நஞ்சுக்கொடி நாளமில்லாத் திசுவும் ஆகும்.",
  "a6.2":"h⁠CG, h⁠PL, ஈஸ்ட்ரோஜன்கள், புரோஜெஸ்டோஜன்கள்","q6.3":"எந்தக் காலத்தின் இறுதியில் சிசுவின் பெரும்பாலான முக்கிய உறுப்பு மண்டலங்கள் உருவாகிவிடுகின்றன?",
  "s6.3":"1 மாதத்தில் இதயம், 2-ஆம் மாதத்தில் கை கால்கள், முதல் மூன்று மாத இறுதியில் உறுப்பு மண்டலங்கள்.","a6.3":"12 வார இறுதியில் (முதல் மூன்று மாதம்)",
  "q6.4":"சிசு முதன்முதலில் எப்போது அசைகிறது, தலையில் முடி எப்போது தோன்றுகிறது?","s6.4":"இது இரண்டாம் மூன்று மாதப் பகுதியில் நடக்கிறது.",
  "a6.4":"ஐந்தாம் மாதத்தில்","q6.5":"புதிதாகப் பிறந்த குழந்தைக்குச் சீம்பால் ஏன் முக்கியம்?",
  "s6.5":"முதல் பால் தயாரான எதிர்ப்பொருள்களைத் தருகிறது: மந்தமான நோய்த்தடைக்காப்பு.","a6.5":"குழந்தையைக் காக்கும் I⁠gA எதிர்ப்பொருள்கள் அதில் உள்ளன",
  "c.set.preg":"வகுப்புக் காலக்கோடு: கர்ப்பம்"
 },
 kn:{
  "sw.spIntro":"ವೃಷಣದ ಸೂಕ್ಷ್ಮದರ್ಶಕ ಸ್ಲೈಡ್ ಮೇಲೆ ವೀರ್ಯಾಣುಗಳನ್ನು ಮಾಡಲಿರುವ {n} ಆರಂಭಿಕ ಕೋಶಗಳು (ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳು) ಕಾಣುತ್ತವೆ.","sw.egIntro":"ಅಂಡಾಶಯದಲ್ಲಿ {n} ಆರಂಭಿಕ ಕೋಶಗಳು (ಪ್ರಾಥಮಿಕ ಅಂಡಕಗಳು) ಅಂಡಾಣುಗಳಾಗುವ ದಾರಿಯಲ್ಲಿವೆ.","sw.meio":"ಲಿಂಗ ಕೋಶಗಳು <b>ಊನ ವಿಭಜನೆ</b> ಎಂಬ ವಿಶೇಷ ಕೋಶ ವಿಭಜನೆಯಿಂದ ಆಗುತ್ತವೆ. ಅದು ವರ್ಣತಂತುಗಳನ್ನು (DNA ಪೊಟ್ಟಣಗಳು, ದೇಹದ ಸೂಚನೆಗಳು) 46 ರಿಂದ ಅರ್ಧಕ್ಕೆ, ಅಂದರೆ 23 ಕ್ಕೆ ಇಳಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ ಅಂಡಾಣು + ವೀರ್ಯಾಣು ಸೇರಿದಾಗ ಮತ್ತೆ 46 ಆಗುತ್ತವೆ.","sw.spMake":"ಪ್ರತಿ ಆರಂಭಿಕ ಕೋಶ ಎರಡು ಬಾರಿ ವಿಭಜಿಸಿ <b>4 ವೀರ್ಯಾಣುಗಳನ್ನು</b> ಮಾಡುತ್ತದೆ: {n} × 4 = <b>{sp} ವೀರ್ಯಾಣುಗಳು</b>, ಪ್ರತಿಯೊಂದರಲ್ಲೂ 23 ವರ್ಣತಂತುಗಳು.","sw.egMake1":"ಪ್ರತಿ ಆರಂಭಿಕ ಕೋಶವೂ ಎರಡು ಬಾರಿ ವಿಭಜಿಸುತ್ತದೆ, ಆದರೆ ಆಹಾರ ತುಂಬಿದ ಒಳಭಾಗ ಒಂದೇ ಕೋಶಕ್ಕೆ ಹೋಗುತ್ತದೆ: ಅದು <b>1 ಅಂಡಾಣು</b> ಮಾತ್ರ ಮಾಡುತ್ತದೆ (ಜೊತೆಗೆ ನಾಶವಾಗುವ ಸಣ್ಣ ಉಳಿಕೆ ಕೋಶಗಳು). ಆದ್ದರಿಂದ {n} → <b>{n} ಅಂಡಾಣು</b>.","sw.egMake":"ಪ್ರತಿ ಆರಂಭಿಕ ಕೋಶವೂ ಎರಡು ಬಾರಿ ವಿಭಜಿಸುತ್ತದೆ, ಆದರೆ ಆಹಾರ ತುಂಬಿದ ಒಳಭಾಗ ಒಂದೇ ಕೋಶಕ್ಕೆ ಹೋಗುತ್ತದೆ: ಅದು <b>1 ಅಂಡಾಣು</b> ಮಾತ್ರ ಮಾಡುತ್ತದೆ (ಜೊತೆಗೆ ನಾಶವಾಗುವ ಸಣ್ಣ ಉಳಿಕೆ ಕೋಶಗಳು). ಆದ್ದರಿಂದ {n} → <b>{n} ಅಂಡಾಣುಗಳು</b>.","sw.spCmp1":"ಹೋಲಿಸಿ: ಅದೇ {n} ಕೋಶಗಳು ಅಂಡಾಶಯದಲ್ಲಿದ್ದರೆ {n} ಅಂಡಾಣು ಮಾತ್ರ ಸಿಗುತ್ತಿತ್ತು. ಅಂಡಾಣುಗಳು ಕಡಿಮೆ ಮತ್ತು ದೊಡ್ಡವು; ವೀರ್ಯಾಣುಗಳು ಹಲವು ಮತ್ತು ಸಣ್ಣವು.","sw.spCmp":"ಹೋಲಿಸಿ: ಅದೇ {n} ಕೋಶಗಳು ಅಂಡಾಶಯದಲ್ಲಿದ್ದರೆ {n} ಅಂಡಾಣುಗಳು ಮಾತ್ರ ಸಿಗುತ್ತಿದ್ದವು. ಅಂಡಾಣುಗಳು ಕಡಿಮೆ ಮತ್ತು ದೊಡ್ಡವು; ವೀರ್ಯಾಣುಗಳು ಹಲವು ಮತ್ತು ಸಣ್ಣವು.","sw.egCmp":"ಹೋಲಿಸಿ: ವೃಷಣದಲ್ಲಿ {n} ಆರಂಭಿಕ ಕೋಶಗಳಿದ್ದರೆ {sp} ವೀರ್ಯಾಣುಗಳು ಸಿಗುತ್ತಿದ್ದವು. ಒಂದು ದೊಡ್ಡ ಅಂಡಾಣು ಆರಂಭಿಕ ಭ್ರೂಣಕ್ಕೆ ಸಾಕಷ್ಟು ಆಹಾರ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ.","sw.tryN":"ಪ್ರಯತ್ನಿಸಿ: \"ಪ್ರಾಥಮಿಕ ಕೋಶಗಳು n\" ಸ್ಲೈಡರ್ ಅನ್ನು ಬದಲಿಸಿ, ಎಣಿಕೆಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.preg":"ಗರ್ಭಧಾರಣೆಯ ವಾರ: {w}. ಗರ್ಭಧಾರಣೆ ಸುಮಾರು 40 ವಾರ (9 ತಿಂಗಳು) ಇರುತ್ತದೆ. ಇದು {tri} (ಪ್ರತಿ ತ್ರೈಮಾಸಿಕ ಸುಮಾರು 3 ತಿಂಗಳು).","sw.pregIdea":"ಅಂಡಾಣು ಮತ್ತು ವೀರ್ಯಾಣು ಸೇರಿದ ನಂತರ ಹೊಸ ಕೋಶ ಮತ್ತೆ ಮತ್ತೆ ವಿಭಜಿಸಿ ಮಗುವಾಗುತ್ತದೆ. ಅದು <b>ಗರ್ಭಾಶಯದಲ್ಲಿ</b> ಬೆಳೆಯುತ್ತದೆ, <b>ಜರಾಯು</b> ತಾಯಿಯ ರಕ್ತದಿಂದ ಆಹಾರ ಮತ್ತು ಆಮ್ಲಜನಕವನ್ನು ಅದಕ್ಕೆ ತಲುಪಿಸುತ್ತದೆ.","sw.mile":"ತಲುಪಿದ ಮೈಲಿಗಲ್ಲು: {ms}.","sw.pregDoc":"ಇದು ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ; ಆರೋಗ್ಯದ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಕೇಳಿ.","sw.tryW":"ಪ್ರಯತ್ನಿಸಿ: \"ಗರ್ಭಧಾರಣೆಯ ವಾರ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಎಳೆದು, ಕಾಲರೇಖೆಯ ಮೇಲಿನ ಮೈಲಿಗಲ್ಲುಗಳು ಬೆಳಗುವುದನ್ನು ನೋಡಿ.","sw.cyc":"ಋತುಚಕ್ರದ ದಿನ: {d} (ಚಕ್ರದ ಅವಧಿ: {L} ದಿನಗಳು). ಇದು ದೇಹದ ತಿಂಗಳ ಚಕ್ರ; ಒಂದು ಅಂಡಾಣು ಮತ್ತು ಗರ್ಭಾಶಯವನ್ನು ಸಿದ್ಧಗೊಳಿಸುತ್ತದೆ.","sw.horm":"ಈ ಚಕ್ರವನ್ನು <b>ಹಾರ್ಮೋನುಗಳು</b> ನಡೆಸುತ್ತವೆ: ರಕ್ತದಲ್ಲಿ ಸಾಗುವ ರಾಸಾಯನಿಕ ಸಂದೇಶವಾಹಕಗಳು. ಅವುಗಳ ಏರಿಳಿತ ಅಂಡಾಣು ಯಾವಾಗ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.ovu":"ಮುಂದಿನ ಚಕ್ರ ಶುರುವಾಗುವ ಸುಮಾರು 14 ದಿನ ಮೊದಲು ಅಂಡಾಣು ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ (<b>ಅಂಡೋತ್ಸರ್ಜನೆ</b>): {L} − 14 = <b>ದಿನ {ov}</b>. ಇಂದಿನ ಹಂತ: {ph}; ಈಗ ಅತಿ ಹೆಚ್ಚಿರುವ ಹಾರ್ಮೋನು: {hi}.","sw.before":"ದಿನ {d} ಅಂಡೋತ್ಸರ್ಜನೆಗಿಂತ ಮೊದಲು, ಆದ್ದರಿಂದ ವೀರ್ಯಾಣುವನ್ನು ಸೇರಲು ಇನ್ನೂ ಅಂಡಾಣು ಇಲ್ಲ.","sw.ovuDay":"ಇಂದು ಅಂಡೋತ್ಸರ್ಜನೆಯ ದಿನ: ಅಂಡಾಣು ಈಗಷ್ಟೇ ಬಿಡುಗಡೆಯಾಗಿದೆ. ಒಂದು ವೀರ್ಯಾಣು ಅದನ್ನು ಸೇರಿದರೆ, ಎರಡೂ ಸೇರಿ 23 + 23 = 46 ವರ್ಣತಂತುಗಳಿರುವ ಒಂದೇ ಕೋಶವಾಗುತ್ತವೆ.","sw.after1":"ಅಂಡೋತ್ಸರ್ಜನೆಯ ದಿನ (ದಿನ {ov}) ಒಂದು ವೀರ್ಯಾಣು ಅಂಡಾಣುವನ್ನು ಸೇರಿದ್ದರೆ, ಎರಡೂ ಸೇರಿ 23 + 23 = 46 ವರ್ಣತಂತುಗಳಿರುವ ಒಂದೇ ಕೋಶವಾದವು. {e} ದಿನದ ನಂತರ: {dev}.","sw.after":"ಅಂಡೋತ್ಸರ್ಜನೆಯ ದಿನ (ದಿನ {ov}) ಒಂದು ವೀರ್ಯಾಣು ಅಂಡಾಣುವನ್ನು ಸೇರಿದ್ದರೆ, ಎರಡೂ ಸೇರಿ 23 + 23 = 46 ವರ್ಣತಂತುಗಳಿರುವ ಒಂದೇ ಕೋಶವಾದವು. {e} ದಿನಗಳ ನಂತರ: {dev}.","sw.dev2":"ಅದು 2 ರಿಂದ 4 ಕೋಶಗಳಾಗಿ ವಿಭಜಿಸಿದೆ","sw.dev3":"ಅದು 8 ರಿಂದ 16 ಕೋಶಗಳ ಒಂದು ಸಣ್ಣ ಚೆಂಡು (ಮೊರುಲಾ)","sw.dev4":"ಅದು ಕೋಶಗಳಿಂದಾದ ಒಂದು ಟೊಳ್ಳು ಚೆಂಡು (ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್)","sw.dev5":"ಆ ಚೆಂಡು ಗರ್ಭಾಶಯದ ಮೃದುವಾದ ಒಳಪದರದೊಳಗೆ ಇಳಿಯುತ್ತದೆ (ಅಂತಃಸ್ಥಾಪನೆ)","sw.dev6":"ಅದು ಗರ್ಭಾಶಯದಲ್ಲಿ ನೆಲೆಯೂರಿದೆ, ಜರಾಯು ರೂಪುಗೊಳ್ಳಲು ಆರಂಭವಾಗುತ್ತದೆ","sw.cycDoc":"ಚಕ್ರದ ಅವಧಿ ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬೇರೆ; ಆರೋಗ್ಯದ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಕೇಳಿ.","sw.tryD":"ಪ್ರಯತ್ನಿಸಿ: \"ಚಕ್ರದ ದಿನ\" ಸ್ಲೈಡರ್ ಅನ್ನು ಎಳೆದು, ಗ್ರಾಫ್‌ನಲ್ಲಿ ಯಾವ ಹಾರ್ಮೋನಿನ ಗೆರೆ ಅತಿ ಎತ್ತರದಲ್ಲಿದೆ ಎಂದು ನೋಡಿ.",
  "g1t1":"9–10ನೇ ತರಗತಿ ಸಾರಾಂಶ: ಮನುಷ್ಯರಲ್ಲಿ ವೃಷಣಗಳು ವೀರ್ಯಾಣುಗಳನ್ನು ತಯಾರಿಸುತ್ತವೆ, ಅಂಡಾಶಯಗಳು ಸಾಮಾನ್ಯವಾಗಿ ತಿಂಗಳಿಗೆ ಒಂದು ಅಂಡಾಣು ಬಿಡುಗಡೆ ಮಾಡುತ್ತವೆ. ಈ ಲಿಂಗಾಣುಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಅರ್ಧ ಡಿಎನ್ಎ ಹೊಂದಿರುತ್ತದೆ.","g1t2":"ನಿಷೇಚನ ತಾಯಿಯ ದೇಹದೊಳಗೆ, ಅಂಡನಾಳದಲ್ಲಿ ನಡೆಯುತ್ತದೆ: ವೀರ್ಯಾಣು ಮತ್ತು ಅಂಡಾಣು ಸೇರಿ ಯುಗ್ಮಜ ಉಂಟಾಗುತ್ತದೆ, ಅದು ವಿಭಜನೆಯಾಗಿ ಭ್ರೂಣವಾಗಿ ಗರ್ಭಕೋಶದಲ್ಲಿ ನೆಲೆಸಿ ಜರಾಯುವಿನ ಮೂಲಕ ಆಹಾರ, ಆಮ್ಲಜನಕ ಪಡೆಯುತ್ತದೆ. ಸುಮಾರು ಒಂಬತ್ತು ತಿಂಗಳ ನಂತರ ಮಗು ಜನಿಸುತ್ತದೆ.","g1t3":"ಋತುಚಕ್ರ (ಸುಮಾರು 28 ದಿನ): ಪ್ರತಿ ತಿಂಗಳು ಭ್ರೂಣವನ್ನು ಸ್ವೀಕರಿಸಲು ಗರ್ಭಕೋಶದ ಒಳಪದರ ದಪ್ಪವಾಗುತ್ತದೆ; ನಿಷೇಚನ ಆಗದಿದ್ದರೆ ಆ ಪದರ ಒಡೆದು ಋತುಸ್ರಾವವಾಗಿ ಹೊರಬರುತ್ತದೆ. ಸಂದೇಹವಿದ್ದರೆ ಪೋಷಕರು, ಶಿಕ್ಷಕರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.","g1q":"ಈ ಭಾಗದ ಕೆಲಸ ಏನು? {x}","g1i.tes":"ವೃಷಣಗಳು","g1i.ova":"ಅಂಡಾಶಯಗಳು","g1i.ovi":"ಅಂಡನಾಳ","g1i.ute":"ಗರ್ಭಕೋಶ","g1i.pla":"ಜರಾಯು","g1s1":"ಕ್ರಮ ಯೋಚಿಸಿ: ಲಿಂಗಾಣುಗಳು ಉಂಟಾಗುತ್ತವೆ → ಸೇರುತ್ತವೆ → ಭ್ರೂಣ ಬೆಳೆಯುತ್ತದೆ","g1s2":"ಭಾಗವನ್ನು ಆ ಕ್ರಮದ ಹಂತಕ್ಕೆ ಹೊಂದಿಸಿ","g1a.tes":"ವೀರ್ಯಾಣು ಮತ್ತು ಟೆಸ್ಟೋಸ್ಟಿರಾನ್ ಹಾರ್ಮೋನು ತಯಾರಿಕೆ","g1a.ova":"ಅಂಡಾಣು ಬಿಡುಗಡೆ ಮತ್ತು ಹಾರ್ಮೋನು ತಯಾರಿಕೆ","g1a.ovi":"ಅಂಡಾಣುವನ್ನು ಒಯ್ಯುತ್ತದೆ; ನಿಷೇಚನ ಇಲ್ಲೇ","g1a.ute":"ಇಲ್ಲಿ ಭ್ರೂಣ ಬೆಳೆದು ಮಗುವಾಗುತ್ತದೆ","g1a.pla":"ತಾಯಿಯಿಂದ ಭ್ರೂಣಕ್ಕೆ ಆಹಾರ, ಆಮ್ಲಜನಕ ತಲುಪಿಸಿ ತ್ಯಾಜ್ಯ ತೆಗೆಯುತ್ತದೆ",
  "name":"ಮಾನವ ಸಂತಾನೋತ್ಪತ್ತಿ: ಲಿಂಗಾಣು ಉತ್ಪತ್ತಿ, ಋತುಚಕ್ರ, ಆರಂಭಿಕ ಬೆಳವಣಿಗೆ",
  "fsub":"d = ಚಕ್ರದ ದಿನ, L = ಚಕ್ರದ ಅವಧಿ, n = ಪ್ರಾಥಮಿಕ ಕೋಶಗಳ ಸಂಖ್ಯೆ; ಮುಂದಿನ ಚಕ್ರಕ್ಕೆ ಸುಮಾರು 14 ದಿನ ಮೊದಲು ಅಂಡೋತ್ಸರ್ಜನೆ; ಊನ ವಿಭಜನೆ ಏಕಗುಣಿತ ಲಿಂಗಾಣುಗಳನ್ನು (23 ವರ್ಣತಂತುಗಳು) ಮಾಡುತ್ತದೆ",
  "idea":"ಲಿಂಗಾಣುಗಳು ಊನ ವಿಭಜನೆಯಿಂದ ಆಗುತ್ತವೆ: ವೃಷಣಗಳಲ್ಲಿ ಒಂದು ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶ ನಾಲ್ಕು ವೀರ್ಯಾಣುಗಳನ್ನು ಕೊಡುತ್ತದೆ (ವೀರ್ಯಾಣು ಉತ್ಪತ್ತಿ); ಅಂಡಾಶಯಗಳಲ್ಲಿ ಒಂದು ಪ್ರಾಥಮಿಕ ಅಂಡಕ ಒಂದು ಅಂಡಾಣು ಮತ್ತು ಸಣ್ಣ ಧ್ರುವಕಾಯಗಳನ್ನು ಕೊಡುತ್ತದೆ (ಅಂಡಾಣು ಉತ್ಪತ್ತಿ). ಪಿಟ್ಯುಟರಿ (ಎಫ್‌ಎಸ್‌ಎಚ್, ಎಲ್‌ಎಚ್) ಮತ್ತು ಅಂಡಾಶಯಗಳ (ಈಸ್ಟ್ರೋಜೆನ್, ಪ್ರೊಜೆಸ್ಟರಾನ್) ಹಾರ್ಮೋನುಗಳು ಋತುಚಕ್ರವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ; ಅಂಡೋತ್ಸರ್ಜನೆ ಸುಮಾರು ಮಧ್ಯದಲ್ಲಿ ನಡೆಯುತ್ತದೆ. ಅಂಡನಾಳದಲ್ಲಿ ನಿಷೇಚನದಿಂದ ದ್ವಿಗುಣಿತ ಯುಗ್ಮಜ ಆಗಿ, ವಿಭಜಿಸಿ ಮೊರುಲಾ, ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್ ಆಗಿ ಗರ್ಭಾಶಯದಲ್ಲಿ ಅಂತರ್ಸ್ಥಾಪನೆಯಾಗುತ್ತದೆ; ಅಲ್ಲಿ ಜರಾಯು ರೂಪುಗೊಳ್ಳುತ್ತದೆ.",
  "p.d":"ಚಕ್ರದ ದಿನ d","p.L":"ಚಕ್ರದ ಅವಧಿ L (ದಿನಗಳು)","p.n":"ಪ್ರಾಥಮಿಕ ಕೋಶಗಳು n",
  "ex.sperm":"🔬 ಸ್ಲೈಡ್‌ನಲ್ಲಿ ವೀರ್ಯಾಣು ಉತ್ಪತ್ತಿ","ex.egg":"🥚 ಅಂಡಾಣು ಉತ್ಪತ್ತಿ ಮತ್ತು ಕೋಶಕಗಳು","ex.cycle":"📈 ಋತುಚಕ್ರದ ನಕ್ಷೆ","ex.embryo":"🧫 ಯುಗ್ಮಜದಿಂದ ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್‌ವರೆಗೆ",
  "ph.0":"ಋತುಸ್ರಾವ ಹಂತ","ph.1":"ಕೋಶಕ (ವೃದ್ಧಿ) ಹಂತ","ph.2":"ಅಂಡೋತ್ಸರ್ಜನೆ ಹಂತ","ph.3":"ಲೂಟಿಯಲ್ (ಸ್ರಾವಕ) ಹಂತ",
  "h.fsh":"ಎಫ್‌ಎಸ್‌ಎಚ್","h.lh":"ಎಲ್‌ಎಚ್","h.est":"ಈಸ್ಟ್ರೋಜೆನ್","h.pro":"ಪ್ರೊಜೆಸ್ಟರಾನ್",
  "dv.0":"ಇನ್ನೂ ಅಂಡಾಣು ಬಿಡುಗಡೆ ಆಗಿಲ್ಲ (ಅಂಡೋತ್ಸರ್ಜನೆಗೆ ಮೊದಲು)","dv.1":"ಅಂಡೋತ್ಸರ್ಜನೆ: ದ್ವಿತೀಯ ಅಂಡಕ ಬಿಡುಗಡೆ; ಆಂಪುಲ್ಲಾದಲ್ಲಿ ನಿಷೇಚನ ಸಾಧ್ಯ","dv.2":"ವಿಭಜಿಸುತ್ತಿರುವ ಯುಗ್ಮಜ: 2 ರಿಂದ 4 ಕೋಶಗಳು (ಸೀಳುವಿಕೆ)","dv.3":"ಮೊರುಲಾ: 8 ರಿಂದ 16 ಕೋಶಗಳು","dv.4":"ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್: ಟ್ರೋಫೋಬ್ಲಾಸ್ಟ್ ಮತ್ತು ಒಳ ಕೋಶ ಸಮೂಹ","dv.5":"ಗರ್ಭಾಶಯದ ಒಳಪದರದಲ್ಲಿ ಅಂತರ್ಸ್ಥಾಪನೆ","dv.6":"ಅಂತರ್ಸ್ಥಾಪಿತ: ಜರಾಯು ರೂಪುಗೊಳ್ಳಲು ಆರಂಭ",
  "v.day":"ದಿನ","v.ph":"ಹಂತ","v.ov":"ಅಂಡೋತ್ಸರ್ಜನೆ","v.hi":"ಈಗ ಅತಿ ಹೆಚ್ಚಿನ ಹಾರ್ಮೋನು","v.sp":"ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳು → ವೀರ್ಯಾಣುಗಳು","v.ova":"ಪ್ರಾಥಮಿಕ ಅಂಡಕಗಳು → ಅಂಡಾಣುಗಳು","v.chr":"ವರ್ಣತಂತುಗಳು (ದೇಹ ಕೋಶ → ಲಿಂಗಾಣು)","v.dev":"ನಿಷೇಚನವಾದರೆ",
  "t1":"{L} ದಿನಗಳ ಚಕ್ರದ {d}ನೇ ದಿನ: {ph}. ಅಂಡೋತ್ಸರ್ಜನೆ ಸುಮಾರು {ov}ನೇ ದಿನ, ಮುಂದಿನ ಚಕ್ರ ಆರಂಭಕ್ಕೆ ಸುಮಾರು 14 ದಿನ ಮೊದಲು. ಈಗ ಅತಿ ಹೆಚ್ಚಿನ ಹಾರ್ಮೋನು: {h}.",
  "t2":"ಊನ ವಿಭಜನೆ ವರ್ಣತಂತುಗಳನ್ನು 46 ರಿಂದ 23 ಕ್ಕೆ ಇಳಿಸುತ್ತದೆ. {n} ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳು {s} ವೀರ್ಯಾಣುಗಳನ್ನು ಕೊಡುತ್ತವೆ (ಪ್ರತಿಯೊಂದೂ ನಾಲ್ಕು), ಆದರೆ {n} ಪ್ರಾಥಮಿಕ ಅಂಡಕಗಳು {n} ಅಂಡಾಣುಗಳನ್ನು ಮಾತ್ರ (ಪ್ರತಿಯೊಂದೂ ಒಂದು) ಮತ್ತು ಸಣ್ಣ ಧ್ರುವಕಾಯಗಳನ್ನು ಕೊಡುತ್ತವೆ.",
  "t3.sperm":"ವೀರ್ಯಾಣು ಉತ್ಪತ್ತಿ ಪ್ರೌಢಾವಸ್ಥೆಯಲ್ಲಿ ವೀರ್ಯೋತ್ಪಾದಕ ನಳಿಕೆಗಳಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ: ವೀರ್ಯಾಣು ಜನಕಗಳು (2n) ಬೆಳೆದು ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳಾಗುತ್ತವೆ; ಊನ ವಿಭಜನೆ I ಎರಡು ದ್ವಿತೀಯ ಕೋಶಗಳನ್ನು, ಊನ ವಿಭಜನೆ II ನಾಲ್ಕು ವೀರ್ಯಪೂರ್ವಕಗಳನ್ನು ಕೊಡುತ್ತದೆ; ಅವು ವೀರ್ಯಾಣುಗಳಾಗಿ ಬದಲಾಗುತ್ತವೆ. ಸರ್ಟೋಲಿ ಕೋಶಗಳು ಪೋಷಣೆ ನೀಡುತ್ತವೆ; ಜಿಎನ್‌ಆರ್‌ಎಚ್, ಎಲ್‌ಎಚ್, ಎಫ್‌ಎಸ್‌ಎಚ್ ಇದನ್ನು ನಿಯಂತ್ರಿಸುತ್ತವೆ.",
  "t3.egg":"ಅಂಡಾಣು ಉತ್ಪತ್ತಿ ಹುಟ್ಟುವ ಮೊದಲೇ ಆರಂಭವಾಗುತ್ತದೆ: ಪ್ರಾಥಮಿಕ ಅಂಡಕಗಳು ಪ್ರೌಢಾವಸ್ಥೆಯವರೆಗೆ ಪೂರ್ವಾವಸ್ಥೆ I ರಲ್ಲಿ ಕಾಯುತ್ತವೆ. ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಒಂದು ಕೋಶಕ ಬೆಳೆಯುತ್ತದೆ (ಪ್ರಾಥಮಿಕ → ದ್ವಿತೀಯ → ತೃತೀಯ → ಗ್ರಾಫಿಯನ್); ಊನ ವಿಭಜನೆ I ಒಂದು ದೊಡ್ಡ ದ್ವಿತೀಯ ಅಂಡಕ ಮತ್ತು ಒಂದು ಸಣ್ಣ ಮೊದಲ ಧ್ರುವಕಾಯ ಕೊಡುತ್ತದೆ. ವೀರ್ಯಾಣು ಪ್ರವೇಶಿಸಿದಾಗ ಮಾತ್ರ ಊನ ವಿಭಜನೆ II ಮುಗಿಯುತ್ತದೆ.",
  "t3.cycle":"ಬೆಳೆಯುವ ಕೋಶಕದ ಈಸ್ಟ್ರೋಜೆನ್ ಗರ್ಭಾಶಯದ ಒಳಪದರವನ್ನು ಮತ್ತೆ ಕಟ್ಟುತ್ತದೆ (ವೃದ್ಧಿ ಹಂತ); ಎಲ್‌ಎಚ್ ಏರಿಕೆ ಅಂಡೋತ್ಸರ್ಜನೆಗೆ ಕಾರಣ; ಕಾರ್ಪಸ್ ಲೂಟಿಯಂನ ಪ್ರೊಜೆಸ್ಟರಾನ್ ಒಳಪದರವನ್ನು ಸಿದ್ಧವಾಗಿಡುತ್ತದೆ (ಸ್ರಾವಕ ಹಂತ). ನಿಷೇಚನವಾಗದಿದ್ದರೆ ಕಾರ್ಪಸ್ ಲೂಟಿಯಂ ಕ್ಷೀಣಿಸಿ ಋತುಸ್ರಾವ ಆರಂಭವಾಗುತ್ತದೆ. ಚಕ್ರದ ಅವಧಿ ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬೇರೆ; ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  "t3.embryo":"ನಿಷೇಚನ ಅಂಡನಾಳದ ಆಂಪುಲ್ಲಾದಲ್ಲಿ ನಡೆಯುತ್ತದೆ. ಯುಗ್ಮಜ ಸೀಳುವಿಕೆಯಿಂದ ಮೊರುಲಾ, ನಂತರ ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್ ಆಗುತ್ತದೆ; ಅದರ ಒಳ ಕೋಶ ಸಮೂಹ ಭ್ರೂಣವಾಗುತ್ತದೆ. ನಿಷೇಚನದ ಸುಮಾರು ಒಂದು ವಾರದ ನಂತರ ಅದು ಗರ್ಭಾಶಯದ ಒಳಪದರದಲ್ಲಿ ಅಂತರ್ಸ್ಥಾಪನೆಯಾಗುತ್ತದೆ; ನಂತರ ಜರಾಯು ಆಹಾರ ಮತ್ತು ಆಮ್ಲಜನಕ ಒದಗಿಸಿ ಹಾರ್ಮೋನುಗಳನ್ನು ಮಾಡುತ್ತದೆ. ಸುಮಾರು ಒಂದು ತಿಂಗಳಲ್ಲಿ ಹೃದಯ ರೂಪುಗೊಳ್ಳುತ್ತದೆ; ಸುಮಾರು ಒಂಬತ್ತು ತಿಂಗಳಲ್ಲಿ ಮಗು ಜನಿಸುತ್ತದೆ.",
  "t4":"ಕೇಳಿ: ಒಂದು ಪ್ರಾಥಮಿಕ ಅಂಡಕ ಒಂದೇ ಅಂಡಾಣು ಏಕೆ ಕೊಡುತ್ತದೆ, ಆದರೆ ಒಂದು ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶ ನಾಲ್ಕು ವೀರ್ಯಾಣುಗಳನ್ನು? ನಕ್ಷೆಯಲ್ಲಿ ಅಂಡೋತ್ಸರ್ಜನೆಗೆ ಸ್ವಲ್ಪ ಮೊದಲು ಯಾವ ಹಾರ್ಮೋನು ಶಿಖರ ತಲುಪುತ್ತದೆ, ನಂತರ ಯಾವುದು ಹೆಚ್ಚಾಗಿರುತ್ತದೆ?",
  "c.set.sperm":"ಕಾಲೇಜು ಪ್ರಯೋಗಾಲಯ: ನಳಿಕೆಯ ಛೇದ (ರೇಖಾಚಿತ್ರ)","c.set.egg":"ಜೀವಶಾಸ್ತ್ರ ತರಗತಿ: ಕೋಶಕದ ಹಂತಗಳು (ರೇಖಾಚಿತ್ರ)","c.set.cycle":"ಆರೋಗ್ಯ ತರಗತಿ: ಚಕ್ರದ ಚಾರ್ಟ್","c.set.embryo":"ಸಂಶೋಧನಾ ಪ್ರಯೋಗಾಲಯ: ಆರಂಭಿಕ ಕೋಶ ವಿಭಜನೆ",
  "sl.0":"ವೀರ್ಯಾಣು ಜನಕಗಳು (2n)","sl.1":"ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳು (2n)","sl.2":"ದ್ವಿತೀಯ ವೀರ್ಯಕೋಶಗಳು (n)","sl.3":"ವೀರ್ಯಪೂರ್ವಕಗಳು (n)","sl.4":"ವೀರ್ಯಾಣುಗಳು (n)",
  "c.sflow":"{n} ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳು → {s} ವೀರ್ಯಾಣುಗಳು",
  "fl.0":"ಪ್ರಾಥಮಿಕ ಕೋಶಕ","fl.1":"ದ್ವಿತೀಯ ಕೋಶಕ","fl.2":"ತೃತೀಯ ಕೋಶಕ","fl.3":"ಗ್ರಾಫಿಯನ್ ಕೋಶಕ","fl.4":"ಅಂಡೋತ್ಸರ್ಜನೆ","fl.5":"ಕಾರ್ಪಸ್ ಲೂಟಿಯಂ",
  "c.of1":"{n} ಪ್ರಾಥಮಿಕ ಅಂಡಕಗಳು (2n)","c.mei1":"ಊನ ವಿಭಜನೆ I: ಅಸಮಾನ ವಿಭಜನೆ","c.of2":"{n} ದ್ವಿತೀಯ ಅಂಡಕಗಳು (n) + {n} ಮೊದಲ ಧ್ರುವಕಾಯಗಳು","c.mei2":"ಊನ ವಿಭಜನೆ II: ವೀರ್ಯಾಣು ಪ್ರವೇಶಿಸಿದ ನಂತರವೇ ಪೂರ್ಣ","c.of3":"{n} ಅಂಡಾಣುಗಳು (n) + ಧ್ರುವಕಾಯಗಳು",
  "c.fol":"ಅಂಡಾಶಯದಲ್ಲಿ: ಕೋಶಕ ಬೆಳೆಯುತ್ತದೆ → ಕಾರ್ಪಸ್ ಲೂಟಿಯಂ","c.ov":"ಅಂಡೋತ್ಸರ್ಜನೆ","c.endo":"ಗರ್ಭಾಶಯದ ಒಳಪದರದ ದಪ್ಪ",
  "c.tube":"ಅಂಡನಾಳ (ಆಂಪುಲ್ಲಾ) → ಗರ್ಭಾಶಯ","em.0":"ಅಂಡಕ ಮತ್ತು ವೀರ್ಯಾಣು","em.1":"ಯುಗ್ಮಜ (2n)","em.2":"2 ರಿಂದ 4 ಕೋಶಗಳು","em.3":"ಮೊರುಲಾ","em.4":"ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್","em.5":"ಅಂತರ್ಸ್ಥಾಪಿತ",
  "c.e":"{d}ನೇ ದಿನ: ಅಂಡೋತ್ಸರ್ಜನೆಯ {e} ದಿನಗಳ ನಂತರ","c.before":"{d}ನೇ ದಿನ: ಅಂಡೋತ್ಸರ್ಜನೆ {ov}ನೇ ದಿನ","c.zyg":"ಯುಗ್ಮಜ: 23 + 23 = 46 ವರ್ಣತಂತುಗಳು","c.pl1":"ಜರಾಯು: ಆಹಾರ, ಆಮ್ಲಜನಕ ಒಳಗೆ; ತ್ಯಾಜ್ಯ ಹೊರಗೆ","c.pl2":"ಸುಮಾರು 1 ತಿಂಗಳು: ಹೃದಯ ರೂಪುಗೊಳ್ಳುತ್ತದೆ; ಸುಮಾರು 2 ತಿಂಗಳು: ಕೈಕಾಲುಗಳು, ಬೆರಳುಗಳು","c.pl3":"ಸುಮಾರು 9 ತಿಂಗಳು: ಜನನ",
  "c.graph":"ಹಾರ್ಮೋನು ಮಟ್ಟಗಳು (ಸಾಪೇಕ್ಷ)","c.dayx":"ಚಕ್ರದ ದಿನ","c.now":"{d}ನೇ ದಿನ","c.ovd":"ಅಂಡೋತ್ಸರ್ಜನೆ ≈ {ov}ನೇ ದಿನ","c.note":"ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ; ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} ದಿನಗಳ ಚಕ್ರದ {d}ನೇ ದಿನ. ಇದು ಯಾವ ಹಂತ, ಅಂಡೋತ್ಸರ್ಜನೆ ಸುಮಾರು ಯಾವ ದಿನ, ಈಗ ಯಾವ ಹಾರ್ಮೋನು ಅತಿ ಹೆಚ್ಚು?",
  "s1a":"ಅಂಡೋತ್ಸರ್ಜನೆ ≈ L − 14 = {L} − 14 = {ov}ನೇ ದಿನ","s1b":"{d}ನೇ ದಿನ → {ph}; ನಕ್ಷೆಯಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು: {h}","a1":"{ph}; ಅಂಡೋತ್ಸರ್ಜನೆ ≈ {ov}ನೇ ದಿನ; ಅತಿ ಹೆಚ್ಚು {h}",
  "q2":"ಒಂದು ಛೇದದಲ್ಲಿ {n} ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶಗಳು ಊನ ವಿಭಜನೆ ಮುಗಿಸುತ್ತವೆ. ಎಷ್ಟು ವೀರ್ಯಾಣುಗಳು ಆಗುತ್ತವೆ, ಪ್ರತಿಯೊಂದರಲ್ಲಿ ಎಷ್ಟು ವರ್ಣತಂತುಗಳು?",
  "s2a":"ಪ್ರತಿ ಪ್ರಾಥಮಿಕ ವೀರ್ಯಕೋಶ → 2 ದ್ವಿತೀಯ ಕೋಶಗಳು → 4 ವೀರ್ಯಪೂರ್ವಕಗಳು → 4 ವೀರ್ಯಾಣುಗಳು","a2":"{s} ವೀರ್ಯಾಣುಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ 23 ವರ್ಣತಂತುಗಳು",
  "q3":"{n} ಪ್ರಾಥಮಿಕ ಅಂಡಕಗಳು ಎರಡೂ ಊನ ವಿಭಜನೆಗಳನ್ನು ಮುಗಿಸುತ್ತವೆ. ಎಷ್ಟು ಅಂಡಾಣುಗಳು ಮತ್ತು ಎಷ್ಟು ಧ್ರುವಕಾಯಗಳು (ಮೊದಲ, ಎರಡನೇ) ಆಗುತ್ತವೆ?",
  "s3a":"ಪ್ರತಿ ಪ್ರಾಥಮಿಕ ಅಂಡಕ → 1 ಅಂಡಾಣು + 1 ಮೊದಲ ಧ್ರುವಕಾಯ + 1 ಎರಡನೇ ಧ್ರುವಕಾಯ","a3":"{o} ಅಂಡಾಣುಗಳು, {b} ಧ್ರುವಕಾಯಗಳು",
  "q4":"{L} ದಿನಗಳ ನಿಯಮಿತ ಚಕ್ರದಲ್ಲಿ ಅಂಡೋತ್ಸರ್ಜನೆ ಸುಮಾರು ಯಾವ ದಿನ? ನಿಷೇಚನವಾದರೆ ಚಕ್ರದ ಸುಮಾರು ಯಾವ ದಿನ ಅಂತರ್ಸ್ಥಾಪನೆ ಆರಂಭವಾಗುತ್ತದೆ (ಸುಮಾರು 7 ದಿನಗಳ ನಂತರ)?",
  "a4":"ಅಂಡೋತ್ಸರ್ಜನೆ ≈ {ov}ನೇ ದಿನ; ಅಂತರ್ಸ್ಥಾಪನೆ ≈ {im}ನೇ ದಿನ",
  "p.w":"ಗರ್ಭಧಾರಣೆಯ ವಾರ","v.ms":"ಈ ವಾರದವರೆಗಿನ ಬೆಳವಣಿಗೆ",
  "tri.1":"1ನೇ ತ್ರೈಮಾಸಿಕ","tri.2":"2ನೇ ತ್ರೈಮಾಸಿಕ",
  "tri.3":"3ನೇ ತ್ರೈಮಾಸಿಕ","ms.n":"ಮೊದಲ ವಾರಗಳು: ಅಂತಃಸ್ಥಾಪನೆ; ಜರಾಯು ರೂಪುಗೊಳ್ಳಲು ಆರಂಭ",
  "ms.0":"1 ತಿಂಗಳ ನಂತರ: ಹೃದಯ ರೂಪುಗೊಳ್ಳುತ್ತದೆ","ms.1":"2ನೇ ತಿಂಗಳ ಕೊನೆಗೆ: ಕೈಕಾಲುಗಳು ಮತ್ತು ಬೆರಳುಗಳು",
  "ms.2":"12 ವಾರಗಳ ಕೊನೆಗೆ: ಹೆಚ್ಚಿನ ಪ್ರಮುಖ ಅಂಗ ವ್ಯವಸ್ಥೆಗಳು ರೂಪುಗೊಂಡಿವೆ","ms.3":"5ನೇ ತಿಂಗಳು: ಮೊದಲ ಚಲನೆಗಳು, ತಲೆಯ ಮೇಲೆ ಕೂದಲು",
  "ms.4":"24 ವಾರಗಳ ಕೊನೆಗೆ: ದೇಹದ ಮೇಲೆ ಸೂಕ್ಷ್ಮ ಕೂದಲು, ಕಣ್ಣುರೆಪ್ಪೆಗಳು ಬೇರ್ಪಡುತ್ತವೆ, ರೆಪ್ಪೆಗೂದಲು","ms.5":"ಸುಮಾರು 9 ತಿಂಗಳು: ಸಂಪೂರ್ಣ ಬೆಳವಣಿಗೆ, ಜನನಕ್ಕೆ ಸಿದ್ಧ",
  "ex.preg":"🤰 ಗರ್ಭಧಾರಣೆ, ಪ್ರಸವ ಮತ್ತು ಹಾಲುಣಿಸುವಿಕೆ","t3.preg":"ತರಗತಿಗಾಗಿ ಗರ್ಭಧಾರಣೆಯ ಕಾಲರೇಖೆ: ಪ್ರತಿ ಗುರುತು ಪಠ್ಯಪುಸ್ತಕದ ಒಂದು ಮೈಲಿಗಲ್ಲು. ಕೇಳಿ: ಹೆಚ್ಚಿನ ಅಂಗ ವ್ಯವಸ್ಥೆಗಳು ಯಾವ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ರೂಪುಗೊಳ್ಳುತ್ತವೆ?",
  "t5":"ವಾರ {w} ({t}): {m}. ಮನುಷ್ಯರಲ್ಲಿ ಗರ್ಭಧಾರಣೆ (ಗರ್ಭಾವಧಿ) ಸುಮಾರು 9 ತಿಂಗಳು.","t6":"ಜರಾಯು ಹೊಕ್ಕುಳಬಳ್ಳಿಯ ಮೂಲಕ ಭ್ರೂಣವನ್ನು ತಾಯಿಗೆ ಜೋಡಿಸುತ್ತದೆ: ಆಮ್ಲಜನಕ ಮತ್ತು ಪೋಷಕಾಂಶ ಒದಗಿಸಿ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮತ್ತು ತ್ಯಾಜ್ಯಗಳನ್ನು ತೆಗೆಯುತ್ತದೆ. ಇದು h⁠CG, h⁠PL, ಈಸ್ಟ್ರೋಜನ್ ಮತ್ತು ಪ್ರೊಜೆಸ್ಟೋಜನ್ ಮಾಡುವ ಅಂತಃಸ್ರಾವಕ ಅಂಗಾಂಶವೂ ಹೌದು; ಗರ್ಭಧಾರಣೆಯ ಕೊನೆಯಲ್ಲಿ ಅಂಡಾಶಯ ರಿಲ್ಯಾಕ್ಸಿನ್ ಅನ್ನೂ ಸ್ರವಿಸುತ್ತದೆ.",
  "t7":"ಪ್ರಸವ: ಸಂಪೂರ್ಣ ಬೆಳೆದ ಭ್ರೂಣ ಮತ್ತು ಜರಾಯುವಿನ ಸಂಕೇತಗಳು ಗರ್ಭಾಶಯದಲ್ಲಿ ಸೌಮ್ಯ ಸಂಕೋಚನ ಉಂಟುಮಾಡುತ್ತವೆ (ಭ್ರೂಣ ಹೊರಹಾಕುವ ಪ್ರತಿವರ್ತನೆ). ಇದರಿಂದ ತಾಯಿಯ ಪಿಟ್ಯುಟರಿಯಿಂದ ಆಕ್ಸಿಟೋಸಿನ್ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ; ಆಕ್ಸಿಟೋಸಿನ್ ಬಲವಾದ ಸಂಕೋಚನ ಉಂಟುಮಾಡುತ್ತದೆ, ಅವು ಇನ್ನಷ್ಟು ಆಕ್ಸಿಟೋಸಿನ್ ಬಿಡುಗಡೆ ಮಾಡಿಸುತ್ತವೆ, ಮಗು ಹುಟ್ಟುವವರೆಗೆ. ಹಾಲುಣಿಸುವಿಕೆ: ಸ್ತನ ಗ್ರಂಥಿಗಳು ಹಾಲು ಮಾಡುತ್ತವೆ; ಮೊದಲ ಹಾಲು, ಗಿಣ್ಣುಹಾಲು, ನವಜಾತ ಶಿಶುವನ್ನು ರಕ್ಷಿಸುವ I⁠gA ಪ್ರತಿಕಾಯಗಳನ್ನು ನೀಡುತ್ತದೆ.","c.ptl":"ಗರ್ಭಧಾರಣೆಯ ಕಾಲರೇಖೆ (ವಾರಗಳು)",
  "c.wk":"ವಾರ {w}","c.plac":"ಜರಾಯು: ಹಾರ್ಮೋನುಗಳು ಮತ್ತು ವಿನಿಮಯ",
  "c.pl4":"h⁠CG, h⁠PL, ಈಸ್ಟ್ರೋಜನ್, ಪ್ರೊಜೆಸ್ಟೋಜನ್","c.pl5":"O₂ ಮತ್ತು ಪೋಷಕಾಂಶ → ಭ್ರೂಣ",
  "c.pl6":"CO₂ ಮತ್ತು ತ್ಯಾಜ್ಯ → ತಾಯಿ","c.pl7":"ಹೊಕ್ಕುಳಬಳ್ಳಿಯ ಮೂಲಕ",
  "c.part":"ಪ್ರಸವ: ಧನಾತ್ಮಕ ಹಿಮ್ಮಾಹಿತಿ","pt.0":"ಭ್ರೂಣ ಹೊರಹಾಕುವ ಪ್ರತಿವರ್ತನೆ",
  "pt.1":"ಆಕ್ಸಿಟೋಸಿನ್ ಬಿಡುಗಡೆ","pt.2":"ಬಲವಾದ ಸಂಕೋಚನ",
  "c.lact":"ಹಾಲುಣಿಸುವಿಕೆ","c.lac1":"ಗರ್ಭಧಾರಣೆಯ ಕೊನೆಯಲ್ಲಿ ಸ್ತನ ಗ್ರಂಥಿಗಳು ಹಾಲು ಮಾಡುತ್ತವೆ",
  "c.lac2":"ಗಿಣ್ಣುಹಾಲಿನಲ್ಲಿ I⁠gA ಪ್ರತಿಕಾಯಗಳು","c.pgraph":"ಗರ್ಭಧಾರಣೆಯಲ್ಲಿ ಹಾರ್ಮೋನ್ ಮಟ್ಟಗಳು (ಸಾಪೇಕ್ಷ)",
  "h.hcg":"h⁠CG","h.hpl":"h⁠PL",
  "c.wkx":"ಗರ್ಭಧಾರಣೆಯ ವಾರ","c.note2":"ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ ಮಾತ್ರ; ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ",
  "q5":"ಗರ್ಭಧಾರಣೆ ಸುಮಾರು 40 ವಾರಗಳು. ವಾರ {w} ರಲ್ಲಿ ಸುಮಾರು ಎಷ್ಟು ವಾರಗಳು ಮತ್ತು ದಿನಗಳು ಉಳಿದಿವೆ, ಇದು ಯಾವ ತ್ರೈಮಾಸಿಕ?","s5c":"ಇದು {t}.",
  "a5":"{n} ವಾರ ≈ {d} ದಿನ; {t}","s6a":"ಪಠ್ಯಪುಸ್ತಕದ ಕ್ರಮ ಬಳಸಿ: ಜರಾಯು, ಬೆಳವಣಿಗೆ, ಪ್ರಸವ, ಹಾಲುಣಿಸುವಿಕೆ.",
  "q6.0":"ಜರಾಯು ಮಾಡುವ ಯಾವ ಹಾರ್ಮೋನ್ ಅನ್ನು ಗರ್ಭ ಪರೀಕ್ಷೆಗಳಲ್ಲಿ ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತದೆ?","s6.0":"ಇದು ಜರಾಯುವಿನ ಮೊದಲ ಹಾರ್ಮೋನ್; ಗರ್ಭಧಾರಣೆಯ ಆರಂಭದಲ್ಲಿ ಪೀತಕಾಯವನ್ನು ಕಾರ್ಯನಿರತವಾಗಿಡುತ್ತದೆ.",
  "a6.0":"h⁠CG (ಮಾನವ ಕೋರಿಯಾನಿಕ್ ಗೊನಡೋಟ್ರೋಪಿನ್)","q6.1":"ತಾಯಿಯ ಪಿಟ್ಯುಟರಿಯ ಯಾವ ಹಾರ್ಮೋನ್ ಪ್ರಸವದ ಸಮಯದಲ್ಲಿ ಗರ್ಭಾಶಯದಲ್ಲಿ ಬಲವಾದ ಸಂಕೋಚನ ಉಂಟುಮಾಡುತ್ತದೆ?",
  "s6.1":"ಭ್ರೂಣ ಹೊರಹಾಕುವ ಪ್ರತಿವರ್ತನೆ ಅದರ ಬಿಡುಗಡೆ ಪ್ರಚೋದಿಸುತ್ತದೆ; ಇದು ಧನಾತ್ಮಕ ಹಿಮ್ಮಾಹಿತಿಯಿಂದ ಕೆಲಸಮಾಡುತ್ತದೆ.","a6.1":"ಆಕ್ಸಿಟೋಸಿನ್",
  "q6.2":"ಜರಾಯು ಮಾಡುವ ಹಾರ್ಮೋನುಗಳನ್ನು ಹೆಸರಿಸಿ.","s6.2":"ವಿನಿಮಯದ ಜೊತೆಗೆ ಜರಾಯು ಅಂತಃಸ್ರಾವಕ ಅಂಗಾಂಶವೂ ಹೌದು.",
  "a6.2":"h⁠CG, h⁠PL, ಈಸ್ಟ್ರೋಜನ್ ಮತ್ತು ಪ್ರೊಜೆಸ್ಟೋಜನ್","q6.3":"ಯಾವ ಅವಧಿಯ ಕೊನೆಗೆ ಭ್ರೂಣದ ಹೆಚ್ಚಿನ ಪ್ರಮುಖ ಅಂಗ ವ್ಯವಸ್ಥೆಗಳು ರೂಪುಗೊಂಡಿರುತ್ತವೆ?",
  "s6.3":"1 ತಿಂಗಳ ನಂತರ ಹೃದಯ, 2ನೇ ತಿಂಗಳಿಗೆ ಕೈಕಾಲು, ಮೊದಲ ತ್ರೈಮಾಸಿಕದ ಕೊನೆಗೆ ಅಂಗ ವ್ಯವಸ್ಥೆಗಳು.","a6.3":"12 ವಾರಗಳ ಕೊನೆಗೆ (ಮೊದಲ ತ್ರೈಮಾಸಿಕ)",
  "q6.4":"ಭ್ರೂಣ ಮೊದಲು ಯಾವಾಗ ಚಲಿಸುತ್ತದೆ ಮತ್ತು ತಲೆಯ ಮೇಲೆ ಕೂದಲು ಯಾವಾಗ ಬರುತ್ತದೆ?","s6.4":"ಇದು ಎರಡನೇ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ಆಗುತ್ತದೆ.",
  "a6.4":"ಐದನೇ ತಿಂಗಳಲ್ಲಿ","q6.5":"ನವಜಾತ ಶಿಶುವಿಗೆ ಗಿಣ್ಣುಹಾಲು ಏಕೆ ಮುಖ್ಯ?",
  "s6.5":"ಮೊದಲ ಹಾಲು ಸಿದ್ಧ ಪ್ರತಿಕಾಯಗಳನ್ನು ನೀಡುತ್ತದೆ: ನಿಷ್ಕ್ರಿಯ ರೋಗನಿರೋಧಕತೆ.","a6.5":"ಅದರಲ್ಲಿ ಶಿಶುವನ್ನು ರಕ್ಷಿಸುವ I⁠gA ಪ್ರತಿಕಾಯಗಳಿವೆ",
  "c.set.preg":"ತರಗತಿ ಕಾಲರೇಖೆ: ಗರ್ಭಧಾರಣೆ"
 }
},
kw:{
  en:{law:["human reproduction","gametogenesis","spermatogenesis","oogenesis","menstrual cycle","ovulation","corpus luteum","blastocyst","morula","implantation"],
    ex:{sperm:["spermatogenesis","spermatocyte","seminiferous","spermatid","sperm formation"],egg:["oogenesis","oocyte","follicle","graafian","polar bod"],cycle:["menstrual cycle","lh surge","fsh","progesterone","oestrogen","estrogen","hormone graph"],embryo:["zygote","morula","blastocyst","implantation","cleavage","placenta"],preg:["pregnan","embryonic development","parturition","lactation","colostrum","placenta hormone"]},
    param:{d:["day"],L:["cycle"]},
    hr:["human reproduction","gametogenesis","spermatogenesis","oogenesis","spermatocyte","oocyte","seminiferous","graafian","polar bod","menstrual","ovulation","corpus luteum","lh surge","blastocyst","morula","implantation","placenta","pregnan","embryonic development","parturition","lactation","colostrum"],
    dayw:["day"],cyc:["cycle"],ordw:["th ","st ","nd ","rd "],cellw:["primary","spermatocyte","oocyte"],wkw:["week"],wkb:["week "]},
  es:{law:["reproducción humana","gametogénesis","espermatogénesis","ovogénesis","ciclo menstrual","ovulación","cuerpo lúteo","blastocisto","mórula","implantación"],
    ex:{sperm:["espermatogénesis","espermatocito","túbulo seminífero","espermátida"],egg:["ovogénesis","ovocito","folículo","de graaf","cuerpo polar","cuerpos polares"],cycle:["ciclo menstrual","pico de lh","progesterona","estrógeno"],embryo:["cigoto","mórula","blastocisto","implantación","segmentación","placenta"],preg:["embarazo","desarrollo embrionario","parto","lactancia","calostro"]},
    param:{d:["día"],L:["ciclo"]},
    hr:["reproducción humana","gametogénesis","espermatogénesis","ovogénesis","espermatocito","ovocito","folículo de graaf","cuerpo polar","menstrual","ovulación","cuerpo lúteo","blastocisto","mórula","implantación","placenta","embarazo","desarrollo embrionario","parto","lactancia","calostro"],
    dayw:["día","dia"],cyc:["ciclo"],ordw:["º"],cellw:["primario","espermatocito","ovocito"],wkw:["semana"],wkb:["semana "]},
  hi:{law:["मानव जनन","युग्मकजनन","शुक्राणुजनन","अंडजनन","आर्तव चक्र","अंडोत्सर्ग","पीत पिंड","कोरकपुटी","तूतक","अंतर्रोपण"],
    ex:{sperm:["शुक्राणुजनन","शुक्राणुकोशिका","शुक्रजनक नलिका"],egg:["अंडजनन","अंडक","पुटक","ध्रुवीय पिंड"],cycle:["आर्तव चक्र","ऋतुस्राव","प्रोजेस्टेरोन","एस्ट्रोजन"],embryo:["युग्मनज","तूतक","कोरकपुटी","अंतर्रोपण"," अपरा "],preg:["गर्भावस्था","भ्रूणीय परिवर्धन","प्रसव","दुग्धस्रवण","खीस"]},
    param:{d:["दिन"],L:["चक्र"]},
    hr:["मानव जनन","युग्मकजनन","शुक्राणुजनन","अंडजनन","शुक्राणुकोशिका","अंडक","ग्राफी पुटक","ध्रुवीय पिंड","आर्तव","ऋतुस्राव","अंडोत्सर्ग","पीत पिंड","कोरकपुटी","तूतक","अंतर्रोपण"," अपरा ","गर्भावस्था","भ्रूणीय परिवर्धन","प्रसव","दुग्धस्रवण"],
    dayw:["दिन"],cyc:["चक्र"],ordw:["वाँ","वां","वें","वीं"],cellw:["प्राथमिक","शुक्राणुकोशिका","अंडक"],wkw:["सप्ताह","हफ़्त"],wkb:["सप्ताह "]},
  te:{law:["మానవ ప్రత్యుత్పత్తి","సంయోగబీజోత్పత్తి","శుక్రకణోత్పత్తి","అండోత్పత్తి","ఋతుచక్ర","అండోత్సర్గ","కార్పస్ లూటియం","బ్లాస్టోసిస్ట్","మోరులా","అంతఃస్థాపన"],
    ex:{sperm:["శుక్రకణోత్పత్తి","శుక్రకణ మాతృకణ","శుక్రోత్పాదక నాళిక"],egg:["అండోత్పత్తి","అండకణ","పుటిక","ధ్రువ దేహ"],cycle:["ఋతుచక్ర","ఋతుస్రావ","ప్రొజెస్టిరాన్","ఈస్ట్రోజెన్"],embryo:["సంయుక్తబీజ","మోరులా","బ్లాస్టోసిస్ట్","అంతఃస్థాపన","జరాయువు"],preg:["గర్భధారణ","పిండాభివృద్ధి","ప్రసవ","స్తన్యోత్పత్తి","ముర్రుపాల"]},
    param:{d:["రోజు"],L:["చక్రం"]},
    hr:["మానవ ప్రత్యుత్పత్తి","సంయోగబీజోత్పత్తి","శుక్రకణోత్పత్తి","అండోత్పత్తి","శుక్రకణ మాతృకణ","అండకణ","గ్రాఫియన్ పుటిక","ధ్రువ దేహ","ఋతుచక్ర","ఋతుస్రావ","అండోత్సర్గ","కార్పస్ లూటియం","బ్లాస్టోసిస్ట్","మోరులా","అంతఃస్థాపన","జరాయువు","గర్భధారణ","పిండాభివృద్ధి","ప్రసవ","స్తన్యోత్పత్తి"],
    dayw:["రోజు"],cyc:["చక్ర"],ordw:["వ "],cellw:["ప్రాథమిక","శుక్రకణ మాతృకణ","అండకణ"],wkw:["వారం","వారాల"],wkb:["వారం "]},
  ta:{law:["மனித இனப்பெருக்கம்","இனச்செல் உருவாக்கம்","விந்தணு உருவாக்கம்","அண்ட உருவாக்கம்","மாதவிடாய் சுழற்சி","அண்டம் விடுபடு","கார்பஸ் லூட்டியம்","பிளாஸ்டோசிஸ்ட்","மொருலா","கருப்பதிவு"],
    ex:{sperm:["விந்தணு உருவாக்கம்","விந்து செல்","விந்து நுண்குழல்"],egg:["அண்ட உருவாக்கம்","அண்ட செல்","நுண்ணறை","துருவ உடல"],cycle:["மாதவிடாய் சுழற்சி","புரோஜெஸ்டிரான்","ஈஸ்ட்ரோஜன்"],embryo:["கருமுட்டை","மொருலா","பிளாஸ்டோசிஸ்ட்","கருப்பதிவு","நஞ்சுக்கொடி"],preg:["கர்ப்ப","கரு வளர்ச்சி","மகப்பேறு","பாலூட்டல்","சீம்பால்"]},
    param:{d:["நாள்"],L:["சுழற்சி"]},
    hr:["மனித இனப்பெருக்கம்","இனச்செல் உருவாக்கம்","விந்தணு உருவாக்கம்","அண்ட உருவாக்கம்","முதல்நிலை விந்து","அண்ட செல்","கிராஃபியன்","துருவ உடல","மாதவிடாய்","அண்டம் விடுபடு","கார்பஸ் லூட்டியம்","பிளாஸ்டோசிஸ்ட்","மொருலா","கருப்பதிவு","நஞ்சுக்கொடி","கர்ப்ப","கரு வளர்ச்சி","மகப்பேறு","பாலூட்டல்"],
    dayw:["நாள்"],cyc:["சுழற்சி"],ordw:["ஆம்"],cellw:["முதல்நிலை","விந்து செல்","அண்ட செல்"],wkw:["வார"],wkb:["வாரம் "]},
  kn:{law:["ಮಾನವ ಸಂತಾನೋತ್ಪತ್ತಿ","ಲಿಂಗಾಣು ಉತ್ಪತ್ತಿ","ವೀರ್ಯಾಣು ಉತ್ಪತ್ತಿ","ಅಂಡಾಣು ಉತ್ಪತ್ತಿ","ಋತುಚಕ್ರ","ಅಂಡೋತ್ಸರ್ಜನೆ","ಕಾರ್ಪಸ್ ಲೂಟಿಯಂ","ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್","ಮೊರುಲಾ","ಅಂತರ್ಸ್ಥಾಪನೆ"],
    ex:{sperm:["ವೀರ್ಯಾಣು ಉತ್ಪತ್ತಿ","ವೀರ್ಯಕೋಶ","ವೀರ್ಯೋತ್ಪಾದಕ ನಳಿಕೆ"],egg:["ಅಂಡಾಣು ಉತ್ಪತ್ತಿ","ಅಂಡಕ","ಕೋಶಕ","ಧ್ರುವಕಾಯ"],cycle:["ಋತುಚಕ್ರ","ಋತುಸ್ರಾವ","ಪ್ರೊಜೆಸ್ಟರಾನ್","ಈಸ್ಟ್ರೋಜೆನ್"],embryo:["ಯುಗ್ಮಜ","ಮೊರುಲಾ","ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್","ಅಂತರ್ಸ್ಥಾಪನೆ","ಜರಾಯು"],preg:["ಗರ್ಭಧಾರಣೆ","ಭ್ರೂಣದ ಬೆಳವಣಿಗೆ","ಪ್ರಸವ","ಹಾಲುಣಿಸುವಿಕೆ","ಗಿಣ್ಣುಹಾಲು"]},
    param:{d:["ದಿನ"],L:["ಚಕ್ರ"]},
    hr:["ಮಾನವ ಸಂತಾನೋತ್ಪತ್ತಿ","ಲಿಂಗಾಣು ಉತ್ಪತ್ತಿ","ವೀರ್ಯಾಣು ಉತ್ಪತ್ತಿ","ಅಂಡಾಣು ಉತ್ಪತ್ತಿ","ವೀರ್ಯಕೋಶ","ಅಂಡಕ","ಗ್ರಾಫಿಯನ್ ಕೋಶಕ","ಧ್ರುವಕಾಯ","ಋತುಚಕ್ರ","ಋತುಸ್ರಾವ","ಅಂಡೋತ್ಸರ್ಜನೆ","ಕಾರ್ಪಸ್ ಲೂಟಿಯಂ","ಬ್ಲಾಸ್ಟೋಸಿಸ್ಟ್","ಮೊರುಲಾ","ಅಂತರ್ಸ್ಥಾಪನೆ","ಜರಾಯು","ಗರ್ಭಧಾರಣೆ","ಭ್ರೂಣದ ಬೆಳವಣಿಗೆ","ಪ್ರಸವ","ಹಾಲುಣಿಸುವಿಕೆ"],
    dayw:["ದಿನ"],cyc:["ಚಕ್ರ"],ordw:["ನೇ"],cellw:["ಪ್ರಾಥಮಿಕ","ವೀರ್ಯಕೋಶ","ಅಂಡಕ"],wkw:["ವಾರ"],wkb:["ವಾರ "]}
}
});
})(window.TB);
