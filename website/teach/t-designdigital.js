// Digital Design: 3D Modelling (CAD) and User-Experience Design — STEM Arcade Teacher Board topic (MYP Design, grades 7–10).
// One file = one topic: scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md.
// Merges the proposed cad3d and uxdesign topics: both are the "develop ideas / create / evaluate" stages of the MYP design cycle for digital products.
// Maths of nets and views stays in t-shapes3d.js; HTML/CSS accessibility code stays in t-webdev.js; decision matrices stay in t-design.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='designdigital', tx=TB.tr(ID);
const M=['🧊 ▭ ↑ h','✂ ▭▭▭▭','👁 ⊏ ⊓ ⊐','📱 ▤ ◐','🧪 n 👤'], md=v=>Math.max(0,M.indexOf(v));
const RHO=1.24;                                     // printing plastic, g/cm³
const lin=v=>{ const c=v/255; return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4); };
const ratio=(a,b)=>{ const L1=Math.max(lin(a),lin(b)), L2=Math.min(lin(a),lin(b)); return (L1+0.05)/(L2+0.05); };
const grey=v=>'rgb('+v+','+v+','+v+')';
TB.topic({
id:ID, subj:'phy', ord:31, short:"V = A × h · (L₁ + 0.05) ÷ (L₂ + 0.05)",
hint:[],
route:[{re:"\\bcad\\b|3d model|extrud|orthographic|user persona|\\bpersona (and|for|card)\\b|usability test|user testing|paper prototype|3d print|laser[- ]cut (card|box|acrylic|wood)|laser cutter|think[- ]aloud",kw:'ddw',s:40}],
formula:'V = A × h  ·  contrast = (L₁ + 0.05) ÷ (L₂ + 0.05)  ·  found = 1 − (1 − p)ⁿ',
params:{ w:{l:'p.w',u:'mm',min:5,max:200,step:5}, d:{l:'p.d',u:'mm',min:5,max:200,step:5}, h:{l:'p.h',u:'mm',min:5,max:200,step:5},
  fg:{l:'p.fg',u:'',min:0,max:255,step:1}, bg:{l:'p.bg',u:'',min:0,max:255,step:1}, ts:{l:'p.ts',u:'px',min:10,max:32,step:1},
  n:{l:'p.n',u:'',min:1,max:15,step:1}, k:{l:'p.k',u:'%',min:5,max:60,step:1}, m:{l:'p.m',choice:M} },
examples:[
  {id:'pot',set:{w:70,d:70,h:100,fg:30,bg:250,ts:18,n:5,k:31,m:M[0]},ic:'🖊',prof:'circle'},
  {id:'box',set:{w:120,d:80,h:60,fg:30,bg:250,ts:18,n:5,k:31,m:M[1]},ic:'📦',prof:'rect'},
  {id:'bracket',set:{w:60,d:60,h:40,fg:30,bg:250,ts:18,n:5,k:31,m:M[2]},ic:'🔩',prof:'L'},
  {id:'canteen',set:{w:70,d:70,h:100,fg:30,bg:250,ts:18,n:5,k:31,m:M[3]},ic:'🍱',prof:'rect'},
  {id:'kiosk',set:{w:70,d:70,h:100,fg:150,bg:205,ts:14,n:5,k:31,m:M[3]},ic:'📚',prof:'rect'},
  {id:'busapp',set:{w:70,d:70,h:100,fg:30,bg:250,ts:18,n:5,k:31,m:M[4]},ic:'🚌',prof:'rect'}
],
calc(p){ const k=md(p.m), r={k,w:p.w,d:p.d,h:p.h,fg:Math.round(p.fg),bg:Math.round(p.bg),ts:p.ts,n:Math.round(p.n),kp:p.k};
  r.t=Math.min(p.w,p.d)/4;
  r.Arect=p.w*p.d; r.Acirc=Math.PI*p.w*p.w/4; r.AL=r.t*(p.w+p.d-r.t);
  // net of the box (w × d base, h tall): a cross of 6 faces
  r.S=2*(p.w*p.d+p.w*p.h+p.d*p.h); r.sw=2*p.w+2*p.d; r.sh=p.d+2*p.h; r.waste=(1-r.S/(r.sw*r.sh))*100;
  // accessibility
  r.cr=ratio(r.fg,r.bg); r.large=p.ts>=24; r.need=r.large?3:4.5; r.pass=r.cr>=r.need-1e-9;
  // usability testing
  const q=p.k/100; r.found=(1-Math.pow(1-q,r.n))*100; r.n90=Math.ceil(Math.log(0.1)/Math.log(1-q)-1e-9);
  return r; },
area(ex,r){ return ex.prof==='circle'?r.Acirc:ex.prof==='L'?r.AL:r.Arect; },
prof(ex,r){ const w=r.w, d=r.d, t=r.t; if(ex.prof==='circle'){ const P=[]; for(let i=0;i<32;i++){ const a=i/32*Math.PI*2; P.push([w/2+Math.cos(a)*w/2,d/2+Math.sin(a)*w/2]); } return P; }
  if(ex.prof==='L') return [[0,0],[w,0],[w,t],[t,t],[t,d],[0,d]]; return [[0,0],[w,0],[w,d],[0,d]]; },
vals(p,r,ex){ const k=r.k, A=this.area(ex,r), V=A*r.h/1000;
  if(k===0) return [[tx('v.prof'),tx('c.'+(ex.prof||'rect'))],[tx('v.A'),fmt(A,0)+' mm²'],[tx('v.V'),fmt(V,1)+' cm³'],[tx('v.mass'),fmt(V*RHO,1)+' g']];
  if(k===1) return [[tx('v.box'),r.w+' × '+r.d+' × '+r.h+' mm'],[tx('v.S'),fmt(r.S/100,1)+' cm²'],[tx('v.sheet'),r.sw+' × '+r.sh+' mm'],[tx('v.waste'),fmt(r.waste,1)+'%']];
  if(k===2) return [[tx('v.front'),r.w+' × '+r.d+' mm ('+tx('c.'+(ex.prof||'rect'))+')'],[tx('v.top'),r.w+' × '+r.h+' mm'],[tx('v.side'),r.h+' × '+r.d+' mm']];
  if(k===3) return [[tx('v.cr'),fmt(r.cr,2)+' : 1'],[tx('v.need',{ts:fmt(r.ts)}),r.need+' : 1'],[tx('v.res'),tx(r.pass?'c.pass':'c.fail')]];
  return [[tx('v.n'),String(r.n)],[tx('v.k'),fmt(r.kp)+'%'],[tx('v.found'),fmt(r.found,1)+'%'],[tx('v.n90'),String(r.n90)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const k=r.k, out=[], who=tx('pa.'+ex.id), S=(key,v)=>tx('sw.'+key,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(k===0){ const A=this.area(ex,r), V=A*r.h/1000, shp=tx('c.'+(ex.prof||'rect')), o={who,shp,A:fmt(A,0),h:r.h,V:fmt(V,1),m:fmt(V*RHO,1)};
    out.push(S(ex.id==='pot'?'cadPot':'cadPart',o));
    out.push(S('sketch'));
    out.push(S('vol',o));
    out.push(S('mass',o));
    out.push(S('cadTry')); return out; }
  if(k===1){ const o={who,w:r.w,d:r.d,h:r.h,S:fmt(r.S/100,1),sw:r.sw,sh:r.sh,waste:fmt(r.waste,1)};
    out.push(S('box1',o)); out.push(S('net')); out.push(S('box3',o)); out.push(S('boxTry')); return out; }
  if(k===2){ const o={who,w:r.w,d:r.d,h:r.h,shp:tx('c.'+(ex.prof||'rect'))};
    out.push(S('br1',o)); out.push(S('ortho')); out.push(S('br3',o)); out.push(S('brTry')); return out; }
  if(k===3){ const o={who,fg:r.fg,bg:r.bg,cr:fmt(r.cr,2),ts:fmt(r.ts),need:r.need};
    out.push(S('ui1',o)); out.push(S('contrast'));
    out.push(S(r.pass?'uiPass':'uiFail',o));
    out.push(S(r.pass?'uiTryP':'uiTryF')); return out; }
  const o={n:r.n,q:fmt(r.kp),miss:fmt(1-r.kp/100,2),all:fmt(100-r.found,1),found:fmt(r.found,1),n90:r.n90};
  out.push(S(r.n>1?'ut1':'ut1s',o));
  out.push(S('usab'));
  out.push(S(r.n>1?'ut3':'ut3s',o));
  out.push(S('utTry'));
  return out; },
talk(p,r,ex){ const k=r.k, A=this.area(ex,r), V=A*r.h/1000, o={A:fmt(A,0),h:r.h,V:fmt(V,1),m:fmt(V*RHO,1),S:fmt(r.S/100,1),a:r.sw,b:r.sh,wp:fmt(r.waste,1),w:r.w,d:r.d,
    fg:r.fg,bg:r.bg,cr:fmt(r.cr,2),ts:fmt(r.ts),th:r.need,res:tx(r.pass?'c.pass':'c.fail'),n:r.n,k:fmt(r.kp),f:fmt(r.found,1),n90:r.n90};
  return [tx('t1.'+k,o),tx('t2.'+k,o),tx('t3.'+k,o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, k=r.k, ph=fin?1:(t%7)/7;
  label(c,(ex.ic||'')+' '+tx('m'+k),24,30,THEME.gold,19,'left');
  const txt=(s,x,y,col,size,al,mw)=>{ c.font='800 '+(size||15)+'px '+CF; c.fillStyle=col||THEME.ink; c.textAlign=al||'left'; c.textBaseline='middle'; c.fillText(s,x,y,mw||400); };
  const wrap=(s,x,y,mw,size,col,lh)=>{ c.font='800 '+size+'px '+CF; const words=String(s).split(' '); let ln='', yy=y; words.forEach(wd=>{ const tst=ln?ln+' '+wd:wd; if(c.measureText(tst).width>mw&&ln){ txt(ln,x,yy,col,size,'left',mw); ln=wd; yy+=lh; } else ln=tst; }); if(ln) txt(ln,x,yy,col,size,'left',mw); return yy; };
  const P=this.prof(ex,r);
  if(k===0){ // sketch → extrude
    const gx0=40, gy0=90, gs=230, s=gs/Math.max(r.w,r.d,1);
    c.strokeStyle=THEME.grid.replace('0.06','0.18'); c.lineWidth=1; for(let i=0;i<=10;i++){ c.beginPath(); c.moveTo(gx0+i*gs/10,gy0); c.lineTo(gx0+i*gs/10,gy0+gs); c.moveTo(gx0,gy0+i*gs/10); c.lineTo(gx0+gs,gy0+i*gs/10); c.stroke(); }
    c.fillStyle='rgba(57,208,255,0.3)'; c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); P.forEach(([x,y],i)=>{ const X=gx0+x*s, Y=gy0+gs-y*s; i?c.lineTo(X,Y):c.moveTo(X,Y); }); c.closePath(); c.fill(); c.stroke();
    label(c,tx('c.sketch')+' · A = '+fmt(this.area(ex,r),0)+' mm²',gx0+gs/2,gy0+gs+26,THEME.vel,14); label(c,(ex.prof==='circle'?'⌀ ':'')+r.w+' mm',gx0+r.w*s/2,gy0+gs-r.w*0-8+(ex.prof==='circle'?-r.w*s/2:0),THEME.ink,13);
    // isometric solid
    const hh=r.h*(fin?1:clamp(ph*1.4,0.05,1)), sc=Math.min(1.25,260/Math.max(r.w+r.d,r.h*1.2,1)), cx=640, cy=330;
    const iso=(x,y,z)=>[cx+(x-y)*0.866*sc,cy+(x+y)*0.5*sc-z*sc];
    const poly=(pts,fill,stroke)=>{ c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fillStyle=fill; c.fill(); c.strokeStyle=stroke; c.lineWidth=1.5; c.stroke(); };
    const sides=[]; for(let i=0;i<P.length;i++){ const a=P[i], b=P[(i+1)%P.length], ex0=b[0]-a[0], ey0=b[1]-a[1], nx=ey0, ny=-ex0; if(nx+ny>1e-9) sides.push({a,b,dep:(a[0]+a[1]+b[0]+b[1])/2}); }
    sides.sort((u,v)=>u.dep-v.dep).forEach(f=>poly([iso(f.a[0],f.a[1],0),iso(f.b[0],f.b[1],0),iso(f.b[0],f.b[1],hh),iso(f.a[0],f.a[1],hh)],'rgba(255,179,71,0.85)',THEME.ink));
    poly(P.map(([x,y])=>iso(x,y,hh)),'rgba(255,201,77,0.95)',THEME.ink);
    const top=iso(0,0,hh); label(c,'h = '+fmt(hh,0)+' mm',cx+170,cy-hh*sc/2,THEME.fric,15);
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(330,220); c.lineTo(420,220); c.stroke(); label(c,'↑ '+tx('c.extrude'),375,196,THEME.gold,14);
    readout(c,['V = A × h = '+fmt(this.area(ex,r),0)+' × '+r.h+' mm³','= '+fmt(this.area(ex,r)*r.h/1000,1)+' cm³ ≈ '+fmt(this.area(ex,r)*r.h/1000*RHO,1)+' g'],W-340,40); }
  else if(k===1){ // net of the box
    const L=r.w, Wd=r.d, Hh=r.h, s=Math.min(560/r.sw,360/r.sh), x0=40, y0=110+(360-r.sh*s)/2;
    c.setLineDash([8,6]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.strokeRect(x0,y0,r.sw*s,r.sh*s); c.setLineDash([]);
    const faces=[[0,Wd,L,Hh],[L,Wd,Wd,Hh],[L+Wd,Wd,L,Hh],[2*L+Wd,Wd,Wd,Hh],[0,0,L,Wd],[0,Wd+Hh,L,Wd]], cols=['#ff8a65','#ffb74d','#ff8a65','#ffb74d','#4fc3f7','#4fc3f7'];
    const nShow=fin?6:Math.min(6,1+Math.floor(ph*8));
    faces.slice(0,nShow).forEach(([fx,fy,fw,fh],i)=>{ c.fillStyle=cols[i]; c.fillRect(x0+fx*s,y0+fy*s,fw*s,fh*s); c.strokeStyle='#263238'; c.lineWidth=2; c.strokeRect(x0+fx*s,y0+fy*s,fw*s,fh*s); });
    label(c,L+' mm',x0+L*s/2,y0+(Wd+Hh/2)*s,'#263238',13); label(c,Hh+' mm',x0+(L+Wd/2)*s,y0+(Wd+Hh/2)*s,'#263238',13); label(c,Wd+' mm',x0+L*s/2,y0+Wd*s/2,'#263238',13);
    label(c,tx('c.sheet')+' '+r.sw+' × '+r.sh+' mm',x0+r.sw*s/2,y0-20,THEME.muted,14);
    // the folded box (small, isometric)
    const sc=Math.min(0.9,150/Math.max(L+Wd,Hh,1)), cx=800, cy=420, iso=(x,y,z)=>[cx+(x-y)*0.866*sc,cy+(x+y)*0.5*sc-z*sc];
    const poly=(pts,fill)=>{ c.beginPath(); pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fillStyle=fill; c.fill(); c.strokeStyle='#263238'; c.lineWidth=1.5; c.stroke(); };
    poly([iso(L,0,0),iso(L,Wd,0),iso(L,Wd,Hh),iso(L,0,Hh)],'#ffb74d'); poly([iso(0,Wd,0),iso(L,Wd,0),iso(L,Wd,Hh),iso(0,Wd,Hh)],'#ff8a65'); poly([iso(0,0,Hh),iso(L,0,Hh),iso(L,Wd,Hh),iso(0,Wd,Hh)],'#4fc3f7');
    readout(c,['S = 2(LW + LH + WH) = '+fmt(r.S/100,1)+' cm²',tx('c.waste')+' = '+fmt(r.waste,1)+'%'],W-340,40); }
  else if(k===2){ // third-angle orthographic views
    const s=Math.min(2.6,170/Math.max(r.w,r.d,r.h,1)), fx=120, fy=470;          // front view: bottom-left at (fx, fy)
    const fw=r.w*s, fd=r.d*s, fh=r.h*s, tY=fy-fd-30-fh, sX=fx+fw+30;
    const view=(x,y,w,h,col)=>{ c.fillStyle='rgba(57,208,255,0.15)'; c.fillRect(x,y,w,h); c.strokeStyle=col; c.lineWidth=3; c.strokeRect(x,y,w,h); };
    // front: the true profile
    c.fillStyle='rgba(57,208,255,0.25)'; c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); P.forEach(([x,y],i)=>{ const X=fx+x*s, Y=fy-y*s; i?c.lineTo(X,Y):c.moveTo(X,Y); }); c.closePath(); c.fill(); c.stroke();
    view(fx,tY,fw,fh,THEME.good); view(sX,fy-fd,fh,fd,THEME.fric);
    if(ex.prof==='L'){ c.setLineDash([6,5]); c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(fx+r.t*s,tY); c.lineTo(fx+r.t*s,tY+fh); c.stroke(); c.strokeStyle=THEME.fric; c.beginPath(); c.moveTo(sX,fy-r.t*s); c.lineTo(sX+fh,fy-r.t*s); c.stroke(); c.setLineDash([]); }
    // projection lines (animated)
    const f=fin?1:clamp(ph*1.5,0,1); c.strokeStyle=THEME.muted; c.lineWidth=1; c.setLineDash([3,5]);
    [fx,fx+fw].forEach(x=>{ c.beginPath(); c.moveTo(x,fy-fd); c.lineTo(x,fy-fd-(fy-fd-tY-fh)*f); c.stroke(); }); [fy,fy-fd].forEach(y=>{ c.beginPath(); c.moveTo(fx+fw,y); c.lineTo(fx+fw+30*f,y); c.stroke(); }); c.setLineDash([]);
    label(c,tx('c.front'),fx+fw/2,fy+20,THEME.vel,14); label(c,tx('c.top'),fx+fw/2,tY-18,THEME.good,14); label(c,tx('c.side'),sX+fh/2,fy+20,THEME.fric,14);
    label(c,r.w+' mm',fx+fw/2,fy-fd-14,THEME.ink,12);
    readout(c,[tx('c.front')+': '+r.w+' × '+r.d,tx('c.top')+': '+r.w+' × '+r.h,tx('c.side')+': '+r.h+' × '+r.d+' (mm)'],W-300,40); }
  else if(k===3){ // wireframe on a phone + persona card
    const px=70, py=60, pw=260, phh=450; c.fillStyle='#263238'; rr(c,px-12,py-12,pw+24,phh+24,26); c.fill(); c.fillStyle=grey(r.bg); c.fillRect(px,py,pw,phh);
    const ink=grey(r.fg), boxes=[[px+12,py+12,pw-24,40],[px+12,py+66,pw-24,34],[px+12,py+112,(pw-36)/2,90],[px+pw/2+6,py+112,(pw-36)/2,90],[px+12,py+214,pw-24,30],[px+12,py+252,pw-24,30],[px+12,py+290,pw-24,30],[px+40,py+360,pw-80,56]];
    const hi=fin?7:Math.floor(t*1.2)%boxes.length;
    boxes.forEach(([x,y,w,h],i)=>{ c.strokeStyle=ink; c.lineWidth=i===hi?4:2; c.strokeRect(x,y,w,h); if(i===2||i===3){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y+h); c.moveTo(x+w,y); c.lineTo(x,y+h); c.stroke(); } });
    txt('☰  '+tx('c.w1'),px+22,py+32,ink,Math.min(r.ts,22),'left',pw-44); txt('🔍 '+tx('c.w2'),px+22,py+83,ink,Math.min(r.ts,20),'left',pw-44);
    [tx('c.w3'),tx('c.w4'),tx('c.w5')].forEach((s0,i)=>txt(s0,px+22,py+229+i*38,ink,Math.min(r.ts,20),'left',pw-44));
    c.fillStyle=ink; rr(c,px+40,py+360,pw-80,56,12); c.fill(); txt(tx('c.btn'),px+pw/2,py+388,grey(r.bg),Math.min(r.ts+2,24),'center',pw-100);
    if(!fin){ const b=boxes[hi]; label(c,'👆',b[0]+b[2]*0.7,b[1]+b[3]*0.8,THEME.ink,20); }
    // persona card
    const cx0=380, cy0=250; c.fillStyle=THEME.panel; rr(c,cx0,cy0,300,230,14); c.fill(); c.strokeStyle=THEME.gold; c.lineWidth=2; c.stroke();
    txt('👤 '+tx('c.persona'),cx0+16,cy0+24,THEME.gold,16,'left',270); wrap(tx('pa.'+ex.id),cx0+16,cy0+60,270,15,THEME.ink,24);
    // contrast check
    const bx=720, by=260; c.fillStyle=grey(r.bg); rr(c,bx,by,210,120,12); c.fill(); txt('Aa',bx+105,by+58,grey(r.fg),clamp(r.ts*2,24,60),'center',190);
    label(c,(r.pass?'✔ ':'✖ ')+fmt(r.cr,2)+' : 1',bx+105,by+150,r.pass?THEME.good:THEME.force,17);
    readout(c,['(L₁ + 0.05) ÷ (L₂ + 0.05) = '+fmt(r.cr,2),(r.pass?'≥ ':'< ')+r.need+' : 1  ('+fmt(r.ts)+' px)'],W-360,40); }
  else { // usability testing: problems found against number of testers
    const gx0=380, gx1=900, gy0=150, gy1=450, X=n=>gx0+(n-1)/14*(gx1-gx0), Y=v=>gy1-v/100*(gy1-gy0), q=r.kp/100, F=n=>(1-Math.pow(1-q,n))*100;
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx0,gy0); c.lineTo(gx0,gy1); c.lineTo(gx1,gy1); c.stroke();
    [0,50,90,100].forEach(v=>{ txt(v+'%',gx0-8,Y(v),THEME.muted,12,'right',50); }); for(let n=1;n<=15;n+=2) txt(String(n),X(n),gy1+16,THEME.muted,12,'center',30);
    c.setLineDash([6,5]); c.strokeStyle=THEME.good; c.beginPath(); c.moveTo(gx0,Y(90)); c.lineTo(gx1,Y(90)); c.stroke(); c.setLineDash([]);
    c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let n=1;n<=15;n+=0.25){ n===1?c.moveTo(X(n),Y(F(n))):c.lineTo(X(n),Y(F(n))); } c.stroke();
    const nn=fin?r.n:Math.max(1,Math.min(r.n,Math.floor(ph*1.3*r.n)+1)); c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(nn),Y(F(nn)),9,0,7); c.fill(); label(c,fmt(F(nn),0)+'%',X(nn),Y(F(nn))-26,THEME.gold,15);
    txt(tx('c.testers'),(gx0+gx1)/2,gy1+40,THEME.muted,14,'center',300);
    // the testers
    for(let i=0;i<r.n;i++){ const x=50+(i%5)*58, y=120+Math.floor(i/5)*84; label(c,i<nn?'🧑‍💻':'👤',x+20,y,THEME.ink,22); txt(String(i+1),x+20,y+30,THEME.muted,12,'center',30); }
    readout(c,['1 − (1 − '+fmt(q,2)+')^'+r.n+' = '+fmt(r.found/100,3),'90% → n = '+r.n90],W-330,40); }
  if(k!==3) label(c,'👤 '+tx('pa.'+ex.id),480,516,THEME.muted,13);
  c.restore(); },
problems(p,r,ex){ const k=r.k; let cur; const A=this.area(ex,r), V=A*r.h/1000;
  if(k===0) cur={from:true,q:tx('q1.0',{A:fmt(A,0),h:r.h}),steps:[`V = ${fmt(A,0)} × ${r.h} = ${fmt(A*r.h,0)} mm³`,`${fmt(A*r.h,0)} mm³ ÷ 1000 = ${fmt(V,1)} cm³`,`${fmt(V,1)} × ${RHO} = ${fmt(V*RHO,1)} g`],ans:fmt(V,1)+' cm³, '+fmt(V*RHO,1)+' g'};
  else if(k===1) cur={from:true,q:tx('q1.1',{w:r.w,d:r.d,h:r.h}),steps:[`S = 2(${r.w}×${r.d} + ${r.w}×${r.h} + ${r.d}×${r.h}) = ${fmt(r.S,0)} mm²`,`${r.sw} × ${r.sh} = ${r.sw*r.sh} mm²;  1 − ${fmt(r.S,0)} ÷ ${r.sw*r.sh} = ${fmt(r.waste,1)}%`],ans:fmt(r.S/100,1)+' cm², '+fmt(r.waste,1)+'%'};
  else if(k===2) cur={from:true,q:tx('q1.2',{w:r.w,d:r.d,h:r.h}),steps:[tx('s.front',{w:r.w,d:r.d}),tx('s.top',{w:r.w,h:r.h}),tx('s.side',{h:r.h,d:r.d})],ans:r.w+' × '+r.d+', '+r.w+' × '+r.h+', '+r.h+' × '+r.d+' mm'};
  else if(k===3) cur={from:true,q:tx('q1.3',{f:r.fg,b:r.bg,ts:fmt(r.ts)}),steps:[`L(${r.fg}) = ${fmt(lin(r.fg),4)},  L(${r.bg}) = ${fmt(lin(r.bg),4)}`,`(${fmt(Math.max(lin(r.fg),lin(r.bg)),4)} + 0.05) ÷ (${fmt(Math.min(lin(r.fg),lin(r.bg)),4)} + 0.05) = ${fmt(r.cr,2)}`,`${fmt(r.cr,2)} ${r.pass?'≥':'<'} ${r.need}`],ans:fmt(r.cr,2)+' : 1 — '+tx(r.pass?'c.pass':'c.fail')};
  else cur={from:true,q:tx('q1.4',{n:r.n,k:fmt(r.kp)}),steps:[`1 − (1 − ${fmt(r.kp/100,2)})^${r.n}`,`= ${fmt(r.found/100,3)} → ${fmt(r.found,1)}%`],ans:fmt(r.found,1)+'%'};
  const [w2,d2,h2]=pick([[40,20,5],[60,30,4],[50,50,3],[80,25,6],[100,40,2]]), V2=w2*d2*h2/1000;
  const q2={q:tx('q2',{w:w2,d:d2,h:h2}),steps:[`V = ${w2} × ${d2} × ${h2} = ${w2*d2*h2} mm³ = ${fmt(V2,1)} cm³`,`${fmt(V2,1)} × 1.2 = ${fmt(V2*1.2,2)} g`],ans:fmt(V2,1)+' cm³, '+fmt(V2*1.2,2)+' g'};
  const [L3,W3,H3]=pick([[10,6,4],[12,8,5],[15,10,6],[20,10,8],[9,9,9]]), S3=2*(L3*W3+L3*H3+W3*H3);
  const q3={q:tx('q3',{L:L3,W:W3,H:H3}),steps:[`S = 2(${L3}×${W3} + ${L3}×${H3} + ${W3}×${H3})`,`= 2(${L3*W3} + ${L3*H3} + ${W3*H3}) = ${S3} cm²`],ans:S3+' cm²'};
  const [f4,b4]=pick([[0,255],[85,255],[119,255],[150,255],[255,51],[102,204]]), c4=ratio(f4,b4);
  const q4={q:tx('q4',{f:f4,b:b4}),steps:[`L(${f4}) = ${fmt(lin(f4),4)},  L(${b4}) = ${fmt(lin(b4),4)}`,`(${fmt(Math.max(lin(f4),lin(b4)),4)} + 0.05) ÷ (${fmt(Math.min(lin(f4),lin(b4)),4)} + 0.05) = ${fmt(c4,2)}`],ans:fmt(c4,2)+' : 1 — '+tx(c4>=4.5?'c.pass':'c.fail')};
  const n5=pick([3,5,8]), k5=pick([20,25,31,40]), f5=(1-Math.pow(1-k5/100,n5))*100;
  const q5={q:tx('q5',{n:n5,k:k5}),steps:[`1 − (1 − ${k5/100})^${n5}`,`= ${fmt(f5/100,3)}`],ans:fmt(f5,1)+'%'};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), used=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; }), starts=(t,l)=>(l||[]).some(w=>t.startsWith(w));
  const tri=low.match(/(\d+)\s*(?:x|×|by|por)\s*(\d+)\s*(?:x|×|by|por)\s*(\d+)/);
  if(tri){ ['w','d','h'].forEach((kk,i)=>{ setP(kk,+tri[i+1],tx('p.'+kk)+' = '+tri[i+1]+' mm'); used(+tri[i+1]); }); }
  else { const two=low.match(/(\d+)\s*(?:x|×|by|por)\s*(\d+)/); if(two){ setP('w',+two[1]); setP('d',+two[2]); used(+two[1]); used(+two[2]); } }
  const grey=[];
  for(const m of low.matchAll(/(\d+(?:\.\d+)?)\s*/g)){ const v=+m[1], aft=low.slice(m.index+m[0].length), bef=low.slice(Math.max(0,m.index-24),m.index);
    if(aft.startsWith('%')){ setP('k',v,tx('p.k')+' = '+v+'%'); used(v); }
    else if(aft.startsWith('px')){ setP('ts',v,tx('p.ts')+' = '+v+' px'); used(v); }
    else if(starts(aft,K.usr)){ setP('n',v,tx('p.n')+' = '+v); used(v); }
    else if((K.grey||[]).some(w=>bef.includes(w))&&!tri) grey.push(v);
    else if(starts(aft,K.hgt)&&!tri){ setP('h',v,tx('p.h')+' = '+v+' mm'); used(v); }
    else if(starts(aft,K.wid)&&!tri){ setP('w',v,tx('p.w')+' = '+v+' mm'); used(v); } }
  if(grey.length){ setP('fg',grey[0],tx('p.fg')+' = '+grey[0]); used(grey[0]); } if(grey.length>1){ setP('bg',grey[1],tx('p.bg')+' = '+grey[1]); used(grey[1]); } },
tests:[
  ["en","3d modelling in cad: extrude a circle 70 mm wide by 100 mm tall for a pen pot","pot",{"w":70,"h":100,"m":M[0]}],
  ["en","net of a laser-cut card box 120 x 80 x 60 mm, how much card is wasted?","box",{"w":120,"d":80,"h":60,"m":M[1]}],
  ["en","orthographic drawing of an l-shaped shelf bracket 60 x 60 x 40 mm in cad","bracket",{"w":60,"d":60,"h":40,"m":M[2]}],
  ["en","persona and wireframe for a canteen app: text grey 30 on background 250 at 18 px","canteen",{"fg":30,"bg":250,"ts":18,"m":M[3]}],
  ["en","persona for a library kiosk: is grey 150 text on grey 205 at 14 px readable?","kiosk",{"fg":150,"bg":205,"ts":14,"m":M[3]}],
  ["en","usability testing of a bus app with 5 users, each finds a problem 31% of the time","busapp",{"n":5,"k":31,"m":M[4]}],
  ["es","modelado 3d en cad: extruir un portalápices de 80 x 80 x 120 mm","pot",{"w":80,"d":80,"h":120}],
  ["es","prueba de usabilidad de una app de autobuses con 8 usuarios, 25%","busapp",{"n":8,"k":25}],
  ["hi","कैड 3डी मॉडल: लेज़र-कट डिब्बे का जाल 100 x 60 x 50 mm","box",{"w":100,"d":60,"h":50}],
  ["hi","उपयोगकर्ता व्यक्तित्व और वायरफ़्रेम: कैंटीन ऐप, धूसर 40 पर धूसर 240, 20 px","canteen",{"fg":40,"bg":240,"ts":20}],
  ["te","కాడ్ లంబ ప్రక్షేప దృశ్యాలు: షెల్ఫ్ బ్రాకెట్ 80 x 50 x 30 mm","bracket",{"w":80,"d":50,"h":30}],
  ["te","వినియోగ పరీక్ష: బస్ యాప్ 6 వినియోగదారులు, 20%","busapp",{"n":6,"k":20}],
  ["ta","பயனர் ஆளுமை: நூலகத் திரை, சாம்பல் 160 மேல் சாம்பல் 210, 16 px","kiosk",{"fg":160,"bg":210,"ts":16}],
  ["ta","கணினி வடிவமைப்பு முப்பரிமாண மாதிரி: பேனா தாங்கி 60 x 60 x 90 mm","pot",{"w":60,"d":60,"h":90}],
  ["kn","ಬಳಕೆದಾರ ವ್ಯಕ್ತಿತ್ವ: ಕ್ಯಾಂಟೀನ್ ಆ್ಯಪ್ ವೈರ್‌ಫ್ರೇಮ್, ಬೂದು 20 ಮೇಲೆ ಬೂದು 255, 22 px","canteen",{"fg":20,"bg":255,"ts":22}],
  ["kn","ಕ್ಯಾಡ್ ಜಾಲ: ಲೇಸರ್ ಕತ್ತರಿಸಿದ ಪೆಟ್ಟಿಗೆ 150 x 100 x 40 mm","box",{"w":150,"d":100,"h":40}]
],
i18n:{
 en:{
  "sw.cadPot":"We design a pen pot on the computer (CAD: computer-aided design) to 3D-print it. {who}","sw.cadPart":"We design a part on the computer (CAD: computer-aided design) to 3D-print it. {who}","sw.sketch":"Draw a flat <b>sketch</b> with exact sizes, then <b>extrude</b> it: pull it straight up, like squeezing toothpaste, to make a solid.","sw.vol":"The {shp} sketch covers {A} mm² (square millimetres). Pulled up {h} mm, the volume is {A} × {h} = <b>{V} cm³</b> (1 cm³ = 1000 mm³).","sw.mass":"The printing plastic has 1.24 g in each cm³, so the part weighs {V} × 1.24 = <b>{m} g</b>.","sw.cadTry":"Try it: double the height slider and watch the volume double.","sw.box1":"We design a box {w} × {d} × {h} mm (millimetres) to laser-cut from one sheet of card. {who}","sw.net":"A <b>net</b> is the flat shape that folds up into the box: 6 rectangles joined at the edges.","sw.box3":"The 6 faces need {S} cm² of card. They fit on a sheet {sw} × {sh} mm, so <b>{waste}%</b> of the sheet is wasted.","sw.boxTry":"Try it: change the height slider and watch the net's side flaps and the waste change.","sw.br1":"A maker needs drawings of a bracket {w} × {d} mm across and {h} mm deep. {who}","sw.ortho":"<b>Orthographic views</b> are flat drawings from the front, the top and the side, lined up so a maker can read every size.","sw.br3":"Front: {w} × {d} mm, the real shape ({shp}). Top: {w} × {h} mm. Side: {h} × {d} mm. The top and side only show rectangles.","sw.brTry":"Try it: change the height slider and watch the top and side views stretch while the front view stays the same.","sw.ui1":"We plan a screen for an app. {who} The text is grey {fg} on a background of grey {bg} (0 = black, 255 = white).","sw.contrast":"<b>Contrast</b> is how much the text stands out from the background. Good contrast lets everyone read it, including people with weak eyesight.","sw.uiPass":"The contrast here is <b>{cr} : 1</b>. Text of {ts} px needs at least {need} : 1 (big text, 24 px or more, needs only 3 : 1), so it <b>passes</b>.","sw.uiFail":"The contrast here is <b>{cr} : 1</b>. Text of {ts} px needs at least {need} : 1 (big text, 24 px or more, needs only 3 : 1), so it <b>fails</b>.","sw.uiTryP":"Try it: move the text grey closer to the background grey and watch the ✔ turn into a ✖.","sw.uiTryF":"Try it: move the text grey further from the background grey and watch the ✖ turn into a ✔.","sw.ut1":"We test a bus-times app with {n} testers. Each tester has a {q}% chance of running into a given problem.","sw.ut1s":"We test a bus-times app with {n} tester. Each tester has a {q}% chance of running into a given problem.","sw.usab":"<b>Usability testing</b> means watching real people use your design to find what confuses them. More testers find more problems, but each extra one finds less that is new.","sw.ut3":"Each tester misses it with chance {miss}. Multiply that {n} times to get the chance everyone misses it: {all}%. So the chance someone finds it is <b>{found}%</b>. To reach 90% you need {n90} testers.","sw.ut3s":"Each tester misses it with chance {miss}. Multiply that {n} time to get the chance everyone misses it: {all}%. So the chance someone finds it is <b>{found}%</b>. To reach 90% you need {n90} testers.","sw.utTry":"Try it: add testers with the slider and watch the curve flatten out near the top.",
  "name":"Digital Design: 3D Modelling (CAD) and User-Experience Design",
  "fsub":"a sketch extruded through h makes a solid of volume A × h; views and nets are flat drawings of it; good apps are planned with personas, wireframes, contrast checks and user tests",
  "idea":"Designers make digital products in two ways. In 3D modelling (CAD), you draw a 2D sketch with exact sizes and extrude it into a solid, or join primitives such as boxes and cylinders; the model gives volume, nets for cutting and orthographic views for making. In user-experience (UX) design, you describe a typical user (a persona), sketch each screen as a wireframe, check accessibility (text size and colour contrast), and test with real users, fixing problems and testing again.",
  "p.w":"width w","p.d":"depth d","p.h":"height h","p.fg":"text grey","p.bg":"background grey","p.ts":"text size","p.n":"testers n","p.k":"chance per tester","p.m":"task",
  "m0":"Sketch and extrude","m1":"Net for cutting","m2":"Orthographic views","m3":"Persona, wireframe and contrast","m4":"Usability testing",
  "ex.pot":"🖊 3D-printed pen pot","ex.box":"📦 Laser-cut card box","ex.bracket":"🔩 Shelf bracket drawings","ex.canteen":"🍱 Canteen order app","ex.kiosk":"📚 Library kiosk screen","ex.busapp":"🚌 Testing a bus-times app",
  "pa.pot":"Asha, 12: wants a pot that holds all her pens and fits on a small desk.","pa.box":"Leo, 14: needs a gift box that folds from one sheet of card.","pa.bracket":"Mr Rao, technician: needs clear drawings to cut the bracket.","pa.canteen":"Priya, 13: has 10 minutes to order lunch between classes.","pa.kiosk":"Mrs Silva, 68: has weak eyesight and uses the library kiosk.","pa.busapp":"Sam, 15: checks bus times while walking to the stop.",
  "v.prof":"sketch shape","v.A":"sketch area A","v.V":"volume V","v.mass":"mass in printing plastic",
  "v.box":"box (w × d × h)","v.S":"card for the net","v.sheet":"sheet needed","v.waste":"sheet wasted",
  "v.front":"front view","v.top":"top view","v.side":"side view",
  "v.cr":"contrast ratio","v.need":"target at {ts} px","v.res":"result",
  "v.n":"testers","v.k":"chance a tester meets a problem","v.found":"problems found","v.n90":"testers for 90%",
  "c.rect":"rectangle","c.circle":"circle","c.L":"L shape","c.sketch":"sketch","c.extrude":"extrude","c.sheet":"sheet","c.waste":"waste",
  "c.front":"front","c.top":"top","c.side":"side","c.pass":"passes","c.fail":"fails","c.persona":"persona","c.testers":"number of testers",
  "c.w1":"Menu","c.w2":"Search","c.w3":"Item 1","c.w4":"Item 2","c.w5":"Item 3","c.btn":"Order",
  "t1.0":"The sketch has area {A} mm². Extruding it {h} mm makes a solid of {V} cm³ (V = A × h); printed in plastic it weighs about {m} g.",
  "t2.0":"CAD models start from primitives (box, cylinder, sphere) or from a 2D sketch that is extruded. Exact sizes make the model ready to 3D-print or cut.",
  "t3.0":"Ask: if you double the height, what happens to the volume? And if you double the width of a rectangle sketch?",
  "t1.1":"Unfolded, the box is a net of 6 rectangles: {S} cm² of card on a sheet {a} × {b} mm, so {wp}% of the sheet is wasted.",
  "t2.1":"A net is the flat shape that folds into the 3D model. Laser cutters cut nets from flat sheets; add tabs so the edges can be glued.",
  "t3.1":"Ask: how could you arrange the net (or several nets) to waste less card?",
  "t1.2":"The front view shows the true {w} × {d} mm profile; the top and side views show the {h} mm depth as rectangles.",
  "t2.2":"Orthographic drawings line up the views: the top view above the front view and the side view beside it (third-angle projection). Hidden edges are dashed lines.",
  "t3.2":"Ask: which view shows the real shape of the bracket? Which views only show rectangles?",
  "t1.3":"Text grey {fg} on background grey {bg} gives a contrast ratio of {cr} : 1. At {ts} px the target is {th} : 1, so this {res}.",
  "t2.3":"A persona describes one typical user and their need. A wireframe is a plain box sketch of a screen, made before colours or code. Check text size and contrast at this stage.",
  "t3.3":"Ask: what would you change on this screen for the persona on the board?",
  "t1.4":"With {n} testers who each meet a problem with chance {k}%, about {f}% of the problems are found; {n90} testers would find 90%.",
  "t2.4":"In a usability test real users try real tasks while you watch and note where they get stuck. A few testers find most problems; fix them and test again.",
  "t3.4":"Ask: why is it better to test with 5 users three times than with 15 users once?",
  "t4.pot":"Makers print pots, holders and spare parts after modelling them in free CAD software.",
  "t4.box":"Packaging designers model a box, unfold it into a net and nest many nets on one sheet to save card.",
  "t4.bracket":"Workshops make parts from orthographic drawings with measured views.",
  "t4.canteen":"School and food apps are planned on paper wireframes and tested with students before any code is written.",
  "t4.kiosk":"Public screens follow accessibility guidelines: at least 4.5 : 1 contrast for normal text and 3 : 1 for large text.",
  "t4.busapp":"App teams run quick tests with about five users, fix the problems, then test again.",
  "t5":"These tools belong to the design cycle: inquire, develop ideas, create the solution, then evaluate it with users.",
  "q1.0":"On the board: a sketch of area {A} mm² is extruded {h} mm. Find the volume in cm³ and the mass in plastic of density 1.24 g/cm³.",
  "q1.1":"On the board: a box {w} × {d} × {h} mm is cut as a net from a rectangle of card. How much card does the net use, and what percentage of the sheet is wasted?",
  "q1.2":"On the board: give the size of the front, top and side views of a part {w} mm wide, {d} mm high and {h} mm deep.",
  "q1.3":"On the board: text grey {f} on background grey {b}, at {ts} px. Find the contrast ratio. Does it pass?",
  "q1.4":"On the board: {n} testers each meet a given problem with chance {k}%. What percentage of problems is found?",
  "q2":"A name tag is a {w} × {d} mm rectangle extruded {h} mm. Find its volume in cm³ and its mass at 1.2 g/cm³.",
  "q3":"How much card is needed for the net of a closed box {L} × {W} × {H} cm (no tabs)?",
  "q4":"Find the contrast ratio of text grey {f} on background grey {b}. Does it pass 4.5 : 1?",
  "q5":"Each tester meets a problem with chance {k}%. What percentage of problems do {n} testers find?",
  "s.front":"front view: the profile, {w} × {d} mm","s.top":"top view: {w} × {h} mm","s.side":"side view: {h} × {d} mm"
 },
 es:{
  "sw.cadPot":"Diseñamos un portalápices en la computadora (CAD: diseño asistido por computadora) para imprimirlo en 3D. {who}","sw.cadPart":"Diseñamos una pieza en la computadora (CAD: diseño asistido por computadora) para imprimirla en 3D. {who}","sw.sketch":"Dibuja un <b>boceto</b> plano con medidas exactas y luego <b>extrúyelo</b>: estíralo hacia arriba, como al apretar la pasta de dientes, para formar un sólido.","sw.vol":"El boceto de {shp} ocupa {A} mm² (milímetros cuadrados). Estirado {h} mm, el volumen es {A} × {h} = <b>{V} cm³</b> (1 cm³ = 1000 mm³).","sw.mass":"El plástico de impresión tiene 1.24 g en cada cm³, así que la pieza pesa {V} × 1.24 = <b>{m} g</b>.","sw.cadTry":"Pruébalo: duplica el control de altura y mira cómo se duplica el volumen.","sw.box1":"Diseñamos una caja de {w} × {d} × {h} mm (milímetros) para cortarla con láser de una hoja de cartulina. {who}","sw.net":"Un <b>desarrollo</b> es la figura plana que se dobla para formar la caja: 6 rectángulos unidos por los bordes.","sw.box3":"Las 6 caras necesitan {S} cm² de cartulina. Caben en una hoja de {sw} × {sh} mm, así que se desperdicia el <b>{waste}%</b> de la hoja.","sw.boxTry":"Pruébalo: cambia el control de altura y mira cómo cambian las solapas laterales del desarrollo y el desperdicio.","sw.br1":"Un fabricante necesita planos de una escuadra de {w} × {d} mm de ancho y {h} mm de fondo. {who}","sw.ortho":"Las <b>vistas ortográficas</b> son dibujos planos desde el frente, desde arriba y desde un lado, alineados para que un fabricante lea todas las medidas.","sw.br3":"Frente: {w} × {d} mm, la forma real ({shp}). Arriba: {w} × {h} mm. Lado: {h} × {d} mm. Las vistas de arriba y de lado solo muestran rectángulos.","sw.brTry":"Pruébalo: cambia el control de altura y mira cómo se estiran las vistas de arriba y de lado mientras la vista frontal sigue igual.","sw.ui1":"Planeamos una pantalla para una app. {who} El texto es gris {fg} sobre un fondo gris {bg} (0 = negro, 255 = blanco).","sw.contrast":"El <b>contraste</b> es cuánto resalta el texto sobre el fondo. Un buen contraste permite que todos lo lean, también las personas con poca vista.","sw.uiPass":"Aquí el contraste es <b>{cr} : 1</b>. Un texto de {ts} px necesita al menos {need} : 1 (el texto grande, de 24 px o más, solo necesita 3 : 1), así que <b>cumple</b>.","sw.uiFail":"Aquí el contraste es <b>{cr} : 1</b>. Un texto de {ts} px necesita al menos {need} : 1 (el texto grande, de 24 px o más, solo necesita 3 : 1), así que <b>no cumple</b>.","sw.uiTryP":"Pruébalo: acerca el gris del texto al gris del fondo y mira cómo el ✔ se convierte en ✖.","sw.uiTryF":"Pruébalo: aleja el gris del texto del gris del fondo y mira cómo el ✖ se convierte en ✔.","sw.ut1":"Probamos una app de horarios de autobús con {n} usuarios de prueba. Cada uno tiene un {q}% de probabilidad de toparse con un problema concreto.","sw.ut1s":"Probamos una app de horarios de autobús con {n} usuario de prueba. Cada uno tiene un {q}% de probabilidad de toparse con un problema concreto.","sw.usab":"Las <b>pruebas de usabilidad</b> consisten en mirar a personas reales usar tu diseño para encontrar lo que les confunde. Más usuarios encuentran más problemas, pero cada uno extra encuentra menos cosas nuevas.","sw.ut3":"Cada uno lo pasa por alto con probabilidad {miss}. Multiplica eso {n} veces para obtener la probabilidad de que todos lo pasen por alto: {all}%. Así que la probabilidad de que alguien lo encuentre es <b>{found}%</b>. Para llegar al 90% necesitas {n90} usuarios.","sw.ut3s":"Cada uno lo pasa por alto con probabilidad {miss}. Multiplica eso {n} vez para obtener la probabilidad de que todos lo pasen por alto: {all}%. Así que la probabilidad de que alguien lo encuentre es <b>{found}%</b>. Para llegar al 90% necesitas {n90} usuarios.","sw.utTry":"Pruébalo: añade usuarios de prueba con el control y mira cómo la curva se aplana cerca de arriba.",
  "name":"Diseño digital: modelado 3D (CAD) y diseño de experiencia de usuario",
  "fsub":"un boceto extruido una altura h forma un sólido de volumen A × h; vistas y desarrollos son dibujos planos de él; las buenas apps se planifican con personas, wireframes, contraste y pruebas con usuarios",
  "idea":"Los diseñadores crean productos digitales de dos formas. En el modelado 3D (CAD) dibujas un boceto 2D con medidas exactas y lo extruyes hasta formar un sólido, o unes primitivas como cajas y cilindros; el modelo da el volumen, desarrollos para cortar y vistas ortogonales para fabricar. En el diseño de experiencia de usuario (UX) describes a un usuario típico (una persona), dibujas cada pantalla como un esquema (wireframe), compruebas la accesibilidad (tamaño de letra y contraste) y pruebas con usuarios reales, corriges y vuelves a probar.",
  "p.w":"ancho w","p.d":"fondo d","p.h":"altura h","p.fg":"gris del texto","p.bg":"gris del fondo","p.ts":"tamaño del texto","p.n":"usuarios de prueba n","p.k":"probabilidad por usuario","p.m":"tarea",
  "m0":"Boceto y extrusión","m1":"Desarrollo para cortar","m2":"Vistas ortogonales","m3":"Persona, wireframe y contraste","m4":"Prueba de usabilidad",
  "ex.pot":"🖊 Portalápices impreso en 3D","ex.box":"📦 Caja de cartulina cortada con láser","ex.bracket":"🔩 Planos de una escuadra de estante","ex.canteen":"🍱 App para pedir en el comedor","ex.kiosk":"📚 Pantalla de la biblioteca","ex.busapp":"🚌 Probar una app de horarios de autobús",
  "pa.pot":"Asha, 12 años: quiere un bote para todos sus lápices que quepa en una mesa pequeña.","pa.box":"Leo, 14 años: necesita una caja de regalo que se doble de una sola cartulina.","pa.bracket":"Sr. Rao, técnico: necesita planos claros para cortar la escuadra.","pa.canteen":"Priya, 13 años: tiene 10 minutos entre clases para pedir la comida.","pa.kiosk":"Sra. Silva, 68 años: ve poco y usa la pantalla de la biblioteca.","pa.busapp":"Sam, 15 años: mira los horarios del autobús mientras camina a la parada.",
  "v.prof":"forma del boceto","v.A":"área del boceto A","v.V":"volumen V","v.mass":"masa en plástico de impresión",
  "v.box":"caja (an × f × al)","v.S":"cartulina del desarrollo","v.sheet":"hoja necesaria","v.waste":"hoja desperdiciada",
  "v.front":"vista frontal","v.top":"vista superior","v.side":"vista lateral",
  "v.cr":"razón de contraste","v.need":"objetivo con {ts} px","v.res":"resultado",
  "v.n":"usuarios de prueba","v.k":"probabilidad de que un usuario halle un fallo","v.found":"fallos encontrados","v.n90":"usuarios para el 90%",
  "c.rect":"rectángulo","c.circle":"círculo","c.L":"forma de L","c.sketch":"boceto","c.extrude":"extruir","c.sheet":"hoja","c.waste":"desperdicio",
  "c.front":"frontal","c.top":"superior","c.side":"lateral","c.pass":"cumple","c.fail":"no cumple","c.persona":"usuario tipo","c.testers":"número de usuarios de prueba",
  "c.w1":"Menú","c.w2":"Buscar","c.w3":"Opción 1","c.w4":"Opción 2","c.w5":"Opción 3","c.btn":"Pedir",
  "t1.0":"El boceto tiene un área de {A} mm². Al extruirlo {h} mm se forma un sólido de {V} cm³ (V = A × h); impreso en plástico pesa unos {m} g.",
  "t2.0":"Los modelos CAD parten de primitivas (caja, cilindro, esfera) o de un boceto 2D que se extruye. Con medidas exactas el modelo queda listo para imprimir en 3D o cortar.",
  "t3.0":"Pregunta: si duplicas la altura, ¿qué pasa con el volumen? ¿Y si duplicas el ancho de un boceto rectangular?",
  "t1.1":"Desplegada, la caja es un desarrollo de 6 rectángulos: {S} cm² de cartulina en una hoja de {a} × {b} mm, así que se desperdicia el {wp}% de la hoja.",
  "t2.1":"Un desarrollo es la figura plana que se dobla para formar el modelo 3D. Las cortadoras láser cortan desarrollos en hojas planas; añade pestañas para pegar los bordes.",
  "t3.1":"Pregunta: ¿cómo colocarías el desarrollo (o varios) para desperdiciar menos cartulina?",
  "t1.2":"La vista frontal muestra el perfil real de {w} × {d} mm; las vistas superior y lateral muestran el fondo de {h} mm como rectángulos.",
  "t2.2":"Los dibujos ortogonales alinean las vistas: la superior encima de la frontal y la lateral a su lado (sistema americano). Las aristas ocultas van con línea discontinua.",
  "t3.2":"Pregunta: ¿qué vista muestra la forma real de la escuadra? ¿Cuáles solo muestran rectángulos?",
  "t1.3":"Texto gris {fg} sobre fondo gris {bg} da una razón de contraste de {cr} : 1. Con {ts} px el objetivo es {th} : 1, así que {res}.",
  "t2.3":"Una persona describe a un usuario típico y su necesidad. Un wireframe es un esquema de cajas de una pantalla, hecho antes de colores o código. Revisa aquí el tamaño de letra y el contraste.",
  "t3.3":"Pregunta: ¿qué cambiarías en esta pantalla para la persona de la pizarra?",
  "t1.4":"Con {n} usuarios de prueba que encuentran cada fallo con probabilidad {k}%, se hallan cerca del {f}% de los fallos; con {n90} usuarios se hallaría el 90%.",
  "t2.4":"En una prueba de usabilidad, usuarios reales hacen tareas reales mientras observas y anotas dónde se atascan. Pocos usuarios hallan la mayoría de fallos; corrige y vuelve a probar.",
  "t3.4":"Pregunta: ¿por qué es mejor probar tres veces con 5 usuarios que una vez con 15?",
  "t4.pot":"Los makers imprimen botes, soportes y repuestos tras modelarlos en programas CAD gratuitos.",
  "t4.box":"Los diseñadores de envases modelan una caja, la despliegan y colocan muchos desarrollos en una hoja para ahorrar cartón.",
  "t4.bracket":"Los talleres fabrican piezas a partir de planos con vistas acotadas.",
  "t4.canteen":"Las apps escolares y de comida se planifican con wireframes en papel y se prueban con alumnos antes de programar.",
  "t4.kiosk":"Las pantallas públicas siguen pautas de accesibilidad: contraste de al menos 4,5 : 1 para texto normal y 3 : 1 para texto grande.",
  "t4.busapp":"Los equipos de apps hacen pruebas rápidas con unos cinco usuarios, corrigen los fallos y vuelven a probar.",
  "t5":"Estas herramientas forman parte del ciclo de diseño: investigar, desarrollar ideas, crear la solución y evaluarla con usuarios.",
  "q1.0":"En la pizarra: un boceto de área {A} mm² se extruye {h} mm. Halla el volumen en cm³ y la masa en plástico de densidad 1,24 g/cm³.",
  "q1.1":"En la pizarra: una caja de {w} × {d} × {h} mm se corta como desarrollo en un rectángulo de cartulina. ¿Cuánta cartulina usa y qué porcentaje de la hoja se desperdicia?",
  "q1.2":"En la pizarra: da el tamaño de las vistas frontal, superior y lateral de una pieza de {w} mm de ancho, {d} mm de alto y {h} mm de fondo.",
  "q1.3":"En la pizarra: texto gris {f} sobre fondo gris {b}, con {ts} px. Halla la razón de contraste. ¿Cumple?",
  "q1.4":"En la pizarra: {n} usuarios de prueba encuentran un fallo dado con probabilidad {k}%. ¿Qué porcentaje de fallos se halla?",
  "q2":"Una etiqueta con nombre es un rectángulo de {w} × {d} mm extruido {h} mm. Halla su volumen en cm³ y su masa a 1,2 g/cm³.",
  "q3":"¿Cuánta cartulina hace falta para el desarrollo de una caja cerrada de {L} × {W} × {H} cm (sin pestañas)?",
  "q4":"Halla la razón de contraste de texto gris {f} sobre fondo gris {b}. ¿Cumple 4,5 : 1?",
  "q5":"Cada usuario de prueba halla un fallo con probabilidad {k}%. ¿Qué porcentaje de fallos encuentran {n} usuarios?",
  "s.front":"vista frontal: el perfil, {w} × {d} mm","s.top":"vista superior: {w} × {h} mm","s.side":"vista lateral: {h} × {d} mm"
 },
 hi:{
  "sw.cadPot":"हम 3डी प्रिंट करने के लिए कंप्यूटर पर एक कलमदान डिज़ाइन करते हैं (कैड: कंप्यूटर की मदद से डिज़ाइन)। {who}","sw.cadPart":"हम 3डी प्रिंट करने के लिए कंप्यूटर पर एक पुर्ज़ा डिज़ाइन करते हैं (कैड: कंप्यूटर की मदद से डिज़ाइन)। {who}","sw.sketch":"सटीक मापों के साथ एक सपाट <b>रेखाचित्र</b> बनाइए, फिर उसे <b>ऊपर उठाइए</b>: टूथपेस्ट दबाने की तरह सीधा ऊपर खींचिए, ताकि ठोस बने।","sw.vol":"{shp} रेखाचित्र {A} mm² (वर्ग मिलीमीटर) घेरता है। {h} mm ऊपर उठाने पर आयतन {A} × {h} = <b>{V} cm³</b> है (1 cm³ = 1000 mm³)।","sw.mass":"छपाई वाले प्लास्टिक के हर cm³ में 1.24 g होता है, इसलिए पुर्ज़े का भार {V} × 1.24 = <b>{m} g</b> है।","sw.cadTry":"करके देखिए: ऊँचाई का स्लाइडर दोगुना कीजिए और आयतन को दोगुना होते देखिए।","sw.box1":"हम कार्ड की एक शीट से लेज़र से काटने के लिए {w} × {d} × {h} mm (मिलीमीटर) का डिब्बा डिज़ाइन करते हैं। {who}","sw.net":"<b>जाल</b> वह सपाट आकार है जो मुड़कर डिब्बा बनता है: किनारों से जुड़े 6 आयत।","sw.box3":"6 फलकों के लिए {S} cm² कार्ड चाहिए। वे {sw} × {sh} mm की शीट पर आ जाते हैं, इसलिए शीट का <b>{waste}%</b> बेकार जाता है।","sw.boxTry":"करके देखिए: ऊँचाई का स्लाइडर बदलिए और जाल के बगल वाले हिस्सों और बेकार हिस्से को बदलते देखिए।","sw.br1":"एक कारीगर को {w} × {d} mm चौड़े और {h} mm गहरे ब्रैकेट के चित्र चाहिए। {who}","sw.ortho":"<b>लंबकोणीय दृश्य</b> सामने, ऊपर और बगल से बने सपाट चित्र हैं, जिन्हें ऐसे सजाया जाता है कि कारीगर हर माप पढ़ सके।","sw.br3":"सामने: {w} × {d} mm, असली आकार ({shp})। ऊपर: {w} × {h} mm। बगल: {h} × {d} mm। ऊपर और बगल के दृश्य बस आयत दिखाते हैं।","sw.brTry":"करके देखिए: ऊँचाई का स्लाइडर बदलिए और ऊपर व बगल के दृश्यों को खिंचते देखिए जबकि सामने का दृश्य वैसा ही रहता है।","sw.ui1":"हम एक ऐप की स्क्रीन की योजना बनाते हैं। {who} पाठ का धूसर रंग {fg} है और पृष्ठभूमि का धूसर {bg} (0 = काला, 255 = सफ़ेद)।","sw.contrast":"<b>कंट्रास्ट</b> बताता है कि पाठ पृष्ठभूमि से कितना अलग दिखता है। अच्छा कंट्रास्ट सबको पढ़ने देता है, कमज़ोर नज़र वालों को भी।","sw.uiPass":"यहाँ कंट्रास्ट <b>{cr} : 1</b> है। {ts} px के पाठ को कम से कम {need} : 1 चाहिए (बड़े पाठ, 24 px या ज़्यादा, को सिर्फ़ 3 : 1 चाहिए), इसलिए यह <b>सफल</b> है।","sw.uiFail":"यहाँ कंट्रास्ट <b>{cr} : 1</b> है। {ts} px के पाठ को कम से कम {need} : 1 चाहिए (बड़े पाठ, 24 px या ज़्यादा, को सिर्फ़ 3 : 1 चाहिए), इसलिए यह <b>असफल</b> है।","sw.uiTryP":"करके देखिए: पाठ के धूसर को पृष्ठभूमि के धूसर के पास लाइए और ✔ को ✖ में बदलते देखिए।","sw.uiTryF":"करके देखिए: पाठ के धूसर को पृष्ठभूमि के धूसर से दूर ले जाइए और ✖ को ✔ में बदलते देखिए।","sw.ut1":"हम बस-समय वाले ऐप को {n} परीक्षकों के साथ परखते हैं। हर परीक्षक के किसी खास समस्या से टकराने की संभावना {q}% है।","sw.ut1s":"हम बस-समय वाले ऐप को {n} परीक्षक के साथ परखते हैं। हर परीक्षक के किसी खास समस्या से टकराने की संभावना {q}% है।","sw.usab":"<b>उपयोगिता परीक्षण</b> का मतलब है असली लोगों को आपका डिज़ाइन इस्तेमाल करते देखना, ताकि पता चले उन्हें क्या उलझाता है। ज़्यादा परीक्षक ज़्यादा समस्याएँ ढूँढते हैं, पर हर अतिरिक्त परीक्षक कम नई बातें ढूँढता है।","sw.ut3":"हर परीक्षक {miss} संभावना से उसे चूक जाता है। इसे {n} बार गुणा कीजिए तो सबके चूकने की संभावना मिलती है: {all}%। इसलिए किसी के ढूँढ लेने की संभावना <b>{found}%</b> है। 90% तक पहुँचने के लिए {n90} परीक्षक चाहिए।","sw.ut3s":"हर परीक्षक {miss} संभावना से उसे चूक जाता है। इसे {n} बार गुणा कीजिए तो सबके चूकने की संभावना मिलती है: {all}%। इसलिए किसी के ढूँढ लेने की संभावना <b>{found}%</b> है। 90% तक पहुँचने के लिए {n90} परीक्षक चाहिए।","sw.utTry":"करके देखिए: स्लाइडर से परीक्षक जोड़िए और वक्र को ऊपर के पास सपाट होते देखिए।",
  "name":"डिजिटल डिज़ाइन: 3डी मॉडलिंग (कैड) और उपयोगकर्ता-अनुभव डिज़ाइन",
  "fsub":"किसी रेखाचित्र को h तक उठाने से A × h आयतन का ठोस बनता है; दृश्य और जाल उसके समतल चित्र हैं; अच्छे ऐप व्यक्तित्व, ढाँचा-चित्र, कंट्रास्ट जाँच और उपयोगकर्ता परीक्षण से बनते हैं",
  "idea":"डिज़ाइनर डिजिटल उत्पाद दो तरह से बनाते हैं। 3डी मॉडलिंग (कैड) में सटीक मापों वाला 2डी रेखाचित्र बनाकर उसे ऊपर उठाते (एक्सट्रूड करते) हैं, या डिब्बा, बेलन जैसी मूल आकृतियाँ जोड़ते हैं; मॉडल से आयतन, काटने के लिए जाल और बनाने के लिए लंबकोणीय दृश्य मिलते हैं। उपयोगकर्ता-अनुभव (यूएक्स) डिज़ाइन में एक सामान्य उपयोगकर्ता (व्यक्तित्व) का वर्णन करते हैं, हर स्क्रीन का ढाँचा-चित्र बनाते हैं, सुगम्यता (अक्षर का आकार और रंग कंट्रास्ट) जाँचते हैं, और असली उपयोगकर्ताओं से परीक्षण कराकर कमियाँ सुधारते और फिर परखते हैं।",
  "p.w":"चौड़ाई w","p.d":"गहराई d","p.h":"ऊँचाई h","p.fg":"अक्षर का धूसर","p.bg":"पृष्ठभूमि का धूसर","p.ts":"अक्षर का आकार","p.n":"परीक्षक n","p.k":"हर परीक्षक की संभावना","p.m":"कार्य",
  "m0":"रेखाचित्र और एक्सट्रूड","m1":"काटने के लिए जाल","m2":"लंबकोणीय दृश्य","m3":"व्यक्तित्व, ढाँचा-चित्र और कंट्रास्ट","m4":"उपयोगिता परीक्षण",
  "ex.pot":"🖊 3डी प्रिंट किया कलमदान","ex.box":"📦 लेज़र से कटा कार्ड का डिब्बा","ex.bracket":"🔩 शेल्फ़ ब्रैकेट के चित्र","ex.canteen":"🍱 कैंटीन ऑर्डर ऐप","ex.kiosk":"📚 पुस्तकालय की स्क्रीन","ex.busapp":"🚌 बस-समय ऐप का परीक्षण",
  "pa.pot":"आशा, 12: ऐसा कलमदान चाहती है जिसमें सारे पेन आएँ और जो छोटी मेज़ पर रखा जा सके।","pa.box":"लियो, 14: कार्ड की एक शीट से मुड़ने वाला उपहार डिब्बा चाहिए।","pa.bracket":"राव जी, तकनीशियन: ब्रैकेट काटने के लिए साफ़ चित्र चाहिए।","pa.canteen":"प्रिया, 13: कक्षाओं के बीच दोपहर का खाना मँगाने के लिए 10 मिनट हैं।","pa.kiosk":"श्रीमती सिल्वा, 68: नज़र कमज़ोर है और पुस्तकालय की स्क्रीन इस्तेमाल करती हैं।","pa.busapp":"सैम, 15: पड़ाव तक चलते हुए बस का समय देखता है।",
  "v.prof":"रेखाचित्र का आकार","v.A":"रेखाचित्र का क्षेत्रफल A","v.V":"आयतन V","v.mass":"प्रिंटिंग प्लास्टिक में द्रव्यमान",
  "v.box":"डिब्बा (w × d × h)","v.S":"जाल के लिए कार्ड","v.sheet":"आवश्यक शीट","v.waste":"बेकार गई शीट",
  "v.front":"सामने का दृश्य","v.top":"ऊपर का दृश्य","v.side":"बगल का दृश्य",
  "v.cr":"कंट्रास्ट अनुपात","v.need":"{ts} px पर लक्ष्य","v.res":"परिणाम",
  "v.n":"परीक्षक","v.k":"परीक्षक को कमी मिलने की संभावना","v.found":"मिली कमियाँ","v.n90":"90% के लिए परीक्षक",
  "c.rect":"आयत","c.circle":"वृत्त","c.L":"L आकार","c.sketch":"रेखाचित्र","c.extrude":"ऊपर उठाएँ","c.sheet":"शीट","c.waste":"बेकार",
  "c.front":"सामने","c.top":"ऊपर","c.side":"बगल","c.pass":"सफल","c.fail":"असफल","c.persona":"व्यक्तित्व","c.testers":"परीक्षकों की संख्या",
  "c.w1":"सूची","c.w2":"खोजें","c.w3":"वस्तु 1","c.w4":"वस्तु 2","c.w5":"वस्तु 3","c.btn":"ऑर्डर करें",
  "t1.0":"रेखाचित्र का क्षेत्रफल {A} mm² है। इसे {h} mm उठाने से {V} cm³ का ठोस बनता है (V = A × h); प्लास्टिक में प्रिंट करने पर इसका द्रव्यमान लगभग {m} g है।",
  "t2.0":"कैड मॉडल मूल आकृतियों (डिब्बा, बेलन, गोला) से या ऊपर उठाए गए 2डी रेखाचित्र से शुरू होते हैं। सटीक मापों से मॉडल 3डी प्रिंट या कटाई के लिए तैयार होता है।",
  "t3.0":"पूछें: ऊँचाई दोगुनी करें तो आयतन का क्या होगा? और आयताकार रेखाचित्र की चौड़ाई दोगुनी करें तो?",
  "t1.1":"खोलने पर डिब्बा 6 आयतों का जाल है: {a} × {b} mm की शीट पर {S} cm² कार्ड, इसलिए शीट का {wp}% बेकार जाता है।",
  "t2.1":"जाल वह समतल आकृति है जो मुड़कर 3डी मॉडल बनती है। लेज़र कटर समतल शीट से जाल काटते हैं; किनारे चिपकाने के लिए पट्टियाँ जोड़ें।",
  "t3.1":"पूछें: जाल (या कई जाल) को कैसे रखें कि कम कार्ड बेकार जाए?",
  "t1.2":"सामने का दृश्य असली {w} × {d} mm परिच्छेद दिखाता है; ऊपर और बगल के दृश्य {h} mm गहराई को आयतों के रूप में दिखाते हैं।",
  "t2.2":"लंबकोणीय चित्रों में दृश्य एक सीध में होते हैं: ऊपर का दृश्य सामने वाले के ऊपर और बगल का उसके पास (तृतीय-कोण प्रक्षेप)। छिपे किनारे टूटी रेखाओं से दिखाते हैं।",
  "t3.2":"पूछें: कौन-सा दृश्य ब्रैकेट का असली आकार दिखाता है? कौन-से केवल आयत दिखाते हैं?",
  "t1.3":"धूसर {bg} पृष्ठभूमि पर धूसर {fg} अक्षरों का कंट्रास्ट अनुपात {cr} : 1 है। {ts} px पर लक्ष्य {th} : 1 है, इसलिए यह {res} है।",
  "t2.3":"व्यक्तित्व एक सामान्य उपयोगकर्ता और उसकी ज़रूरत बताता है। ढाँचा-चित्र किसी स्क्रीन का सादा डिब्बों वाला रेखाचित्र है, जो रंग या कोड से पहले बनता है। अक्षर का आकार और कंट्रास्ट यहीं जाँचें।",
  "t3.3":"पूछें: बोर्ड पर दिए व्यक्तित्व के लिए आप इस स्क्रीन में क्या बदलेंगे?",
  "t1.4":"{n} परीक्षकों में हर एक को {k}% संभावना से कमी मिलती है, तो लगभग {f}% कमियाँ मिलती हैं; {n90} परीक्षक 90% ढूँढ लेंगे।",
  "t2.4":"उपयोगिता परीक्षण में असली उपयोगकर्ता असली काम करते हैं, आप देखते हैं और लिखते हैं कि वे कहाँ अटके। कुछ परीक्षक ही अधिकतर कमियाँ ढूँढ लेते हैं; सुधारें और फिर परखें।",
  "t3.4":"पूछें: 15 उपयोगकर्ताओं से एक बार की जगह 5 उपयोगकर्ताओं से तीन बार परीक्षण बेहतर क्यों है?",
  "t4.pot":"मेकर मुफ़्त कैड सॉफ़्टवेयर में मॉडल बनाकर कलमदान, होल्डर और पुर्ज़े प्रिंट करते हैं।",
  "t4.box":"पैकेजिंग डिज़ाइनर डिब्बे का मॉडल बनाते हैं, उसे जाल में खोलते हैं और कार्ड बचाने के लिए एक शीट पर कई जाल सजाते हैं।",
  "t4.bracket":"कार्यशालाएँ मापे हुए दृश्यों वाले लंबकोणीय चित्रों से पुर्ज़े बनाती हैं।",
  "t4.canteen":"स्कूल और भोजन ऐप कोड लिखने से पहले काग़ज़ी ढाँचा-चित्रों पर बनते हैं और विद्यार्थियों से परखे जाते हैं।",
  "t4.kiosk":"सार्वजनिक स्क्रीन सुगम्यता दिशानिर्देश मानती हैं: सामान्य अक्षरों के लिए कम से कम 4.5 : 1 और बड़े अक्षरों के लिए 3 : 1 कंट्रास्ट।",
  "t4.busapp":"ऐप टीमें लगभग पाँच उपयोगकर्ताओं से जल्दी परीक्षण करती हैं, कमियाँ सुधारती हैं और फिर परखती हैं।",
  "t5":"ये साधन डिज़ाइन चक्र का हिस्सा हैं: पूछताछ, विचार विकसित करना, समाधान बनाना और उपयोगकर्ताओं के साथ मूल्यांकन।",
  "q1.0":"बोर्ड पर: {A} mm² क्षेत्रफल का रेखाचित्र {h} mm उठाया गया। आयतन cm³ में और 1.24 g/cm³ घनत्व वाले प्लास्टिक में द्रव्यमान ज्ञात करें।",
  "q1.1":"बोर्ड पर: {w} × {d} × {h} mm का डिब्बा कार्ड के आयत से जाल के रूप में काटा जाता है। जाल में कितना कार्ड लगता है और शीट का कितना प्रतिशत बेकार जाता है?",
  "q1.2":"बोर्ड पर: {w} mm चौड़े, {d} mm ऊँचे और {h} mm गहरे पुर्ज़े के सामने, ऊपर और बगल के दृश्यों के माप बताएँ।",
  "q1.3":"बोर्ड पर: धूसर {b} पृष्ठभूमि पर धूसर {f} अक्षर, {ts} px पर। कंट्रास्ट अनुपात ज्ञात करें। क्या यह सफल है?",
  "q1.4":"बोर्ड पर: {n} परीक्षकों में हर एक को कोई कमी {k}% संभावना से मिलती है। कितने प्रतिशत कमियाँ मिलेंगी?",
  "q2":"एक नाम-पट्टी {w} × {d} mm का आयत है जिसे {h} mm उठाया गया। आयतन cm³ में और 1.2 g/cm³ पर द्रव्यमान ज्ञात करें।",
  "q3":"{L} × {W} × {H} cm के बंद डिब्बे के जाल (बिना पट्टियों के) के लिए कितना कार्ड चाहिए?",
  "q4":"धूसर {b} पृष्ठभूमि पर धूसर {f} अक्षरों का कंट्रास्ट अनुपात ज्ञात करें। क्या यह 4.5 : 1 पार करता है?",
  "q5":"हर परीक्षक को कमी {k}% संभावना से मिलती है। {n} परीक्षक कितने प्रतिशत कमियाँ ढूँढेंगे?",
  "s.front":"सामने का दृश्य: परिच्छेद, {w} × {d} mm","s.top":"ऊपर का दृश्य: {w} × {h} mm","s.side":"बगल का दृश्य: {h} × {d} mm"
 },
 te:{
  "sw.cadPot":"3డి ముద్రించడానికి మనం కంప్యూటర్‌లో ఒక పెన్ స్టాండ్ డిజైన్ చేస్తాం (కాడ్: కంప్యూటర్ సహాయంతో డిజైన్). {who}","sw.cadPart":"3డి ముద్రించడానికి మనం కంప్యూటర్‌లో ఒక భాగాన్ని డిజైన్ చేస్తాం (కాడ్: కంప్యూటర్ సహాయంతో డిజైన్). {who}","sw.sketch":"ఖచ్చితమైన కొలతలతో చదునైన <b>రేఖాచిత్రం</b> గీసి, దాన్ని <b>లేపండి</b>: టూత్‌పేస్ట్ పిండినట్టు నేరుగా పైకి లాగి ఘనంగా చేయండి.","sw.vol":"{shp} రేఖాచిత్రం {A} mm² (చదరపు మిల్లీమీటర్లు) ఆక్రమిస్తుంది. {h} mm పైకి లేపితే ఘనపరిమాణం {A} × {h} = <b>{V} cm³</b> (1 cm³ = 1000 mm³).","sw.mass":"ముద్రణ ప్లాస్టిక్ ప్రతి cm³ లో 1.24 g ఉంటుంది, కాబట్టి భాగం బరువు {V} × 1.24 = <b>{m} g</b>.","sw.cadTry":"ప్రయత్నించండి: ఎత్తు స్లైడర్‌ను రెట్టింపు చేసి ఘనపరిమాణం రెట్టింపవడం చూడండి.","sw.box1":"ఒక కార్డు షీట్ నుంచి లేజర్‌తో కత్తిరించడానికి {w} × {d} × {h} mm (మిల్లీమీటర్లు) పెట్టెను డిజైన్ చేస్తాం. {who}","sw.net":"<b>వల</b> అంటే మడిస్తే పెట్టెగా మారే చదునైన ఆకారం: అంచుల వద్ద కలిసిన 6 దీర్ఘచతురస్రాలు.","sw.box3":"6 ముఖాలకు {S} cm² కార్డు కావాలి. అవి {sw} × {sh} mm షీట్‌పై సరిపోతాయి, కాబట్టి షీట్‌లో <b>{waste}%</b> వృథా.","sw.boxTry":"ప్రయత్నించండి: ఎత్తు స్లైడర్ మార్చి వల పక్క మడతలు, వృథా మారడం చూడండి.","sw.br1":"ఒక తయారీదారుకు {w} × {d} mm వెడల్పు, {h} mm లోతు ఉన్న బ్రాకెట్ చిత్రాలు కావాలి. {who}","sw.ortho":"<b>లంబ దృశ్యాలు</b> అంటే ముందు, పై, పక్క నుంచి గీసిన చదునైన చిత్రాలు, తయారీదారు ప్రతి కొలతనూ చదవగలిగేలా వరుసగా అమర్చినవి.","sw.br3":"ముందు: {w} × {d} mm, అసలు ఆకారం ({shp}). పై: {w} × {h} mm. పక్క: {h} × {d} mm. పై, పక్క దృశ్యాలు దీర్ఘచతురస్రాలనే చూపిస్తాయి.","sw.brTry":"ప్రయత్నించండి: ఎత్తు స్లైడర్ మార్చి పై, పక్క దృశ్యాలు సాగడం, ముందు దృశ్యం మారకపోవడం చూడండి.","sw.ui1":"ఒక యాప్ కోసం తెరను ప్రణాళిక చేస్తాం. {who} అక్షరాలు బూడిద రంగు {fg}, నేపథ్యం బూడిద రంగు {bg} (0 = నలుపు, 255 = తెలుపు).","sw.contrast":"<b>కాంట్రాస్ట్</b> అంటే అక్షరాలు నేపథ్యం నుంచి ఎంత ప్రత్యేకంగా కనిపిస్తాయో. మంచి కాంట్రాస్ట్ అందరూ చదవగలిగేలా చేస్తుంది, బలహీన చూపు ఉన్నవారు కూడా.","sw.uiPass":"ఇక్కడ కాంట్రాస్ట్ <b>{cr} : 1</b>. {ts} px అక్షరాలకు కనీసం {need} : 1 కావాలి (24 px లేదా ఎక్కువ ఉన్న పెద్ద అక్షరాలకు 3 : 1 చాలు), కాబట్టి ఇది <b>నెగ్గింది</b>.","sw.uiFail":"ఇక్కడ కాంట్రాస్ట్ <b>{cr} : 1</b>. {ts} px అక్షరాలకు కనీసం {need} : 1 కావాలి (24 px లేదా ఎక్కువ ఉన్న పెద్ద అక్షరాలకు 3 : 1 చాలు), కాబట్టి ఇది <b>విఫలం</b>.","sw.uiTryP":"ప్రయత్నించండి: అక్షరాల బూడిద రంగును నేపథ్య బూడిద రంగుకు దగ్గరగా జరిపి ✔ ✖ గా మారడం చూడండి.","sw.uiTryF":"ప్రయత్నించండి: అక్షరాల బూడిద రంగును నేపథ్య బూడిద రంగు నుంచి దూరంగా జరిపి ✖ ✔ గా మారడం చూడండి.","sw.ut1":"బస్ సమయాల యాప్‌ను {n} మంది పరీక్షకులతో పరీక్షిస్తాం. ప్రతి పరీక్షకుడికి ఒక నిర్దిష్ట సమస్య ఎదురయ్యే అవకాశం {q}%.","sw.ut1s":"బస్ సమయాల యాప్‌ను {n} పరీక్షకుడితో పరీక్షిస్తాం. ప్రతి పరీక్షకుడికి ఒక నిర్దిష్ట సమస్య ఎదురయ్యే అవకాశం {q}%.","sw.usab":"<b>వినియోగ పరీక్ష</b> అంటే నిజమైన వ్యక్తులు మీ డిజైన్ వాడుతుంటే చూసి, వారిని ఏది గందరగోళపరుస్తుందో కనుగొనడం. ఎక్కువ పరీక్షకులు ఎక్కువ సమస్యలు కనుగొంటారు, కానీ ప్రతి అదనపు వ్యక్తి తక్కువ కొత్త విషయాలు కనుగొంటాడు.","sw.ut3":"ప్రతి పరీక్షకుడు {miss} అవకాశంతో దాన్ని గమనించడు. దాన్ని {n} సార్లు గుణిస్తే అందరూ గమనించకపోయే అవకాశం వస్తుంది: {all}%. కాబట్టి ఎవరైనా కనుగొనే అవకాశం <b>{found}%</b>. 90% చేరడానికి {n90} మంది పరీక్షకులు కావాలి.","sw.ut3s":"ప్రతి పరీక్షకుడు {miss} అవకాశంతో దాన్ని గమనించడు. దాన్ని {n} సారి గుణిస్తే అందరూ గమనించకపోయే అవకాశం వస్తుంది: {all}%. కాబట్టి ఎవరైనా కనుగొనే అవకాశం <b>{found}%</b>. 90% చేరడానికి {n90} మంది పరీక్షకులు కావాలి.","sw.utTry":"ప్రయత్నించండి: స్లైడర్‌తో పరీక్షకులను చేర్చి వక్రరేఖ పైభాగం దగ్గర చదునవడం చూడండి.",
  "name":"డిజిటల్ డిజైన్: 3డి నమూనా (కాడ్), వినియోగదారు-అనుభవ డిజైన్",
  "fsub":"రేఖాచిత్రాన్ని h ఎత్తుకు లేపితే A × h ఘనపరిమాణం గల ఘనం వస్తుంది; దృశ్యాలు, వలలు దాని సమతల చిత్రాలు; మంచి యాప్‌లు వ్యక్తిత్వాలు, చట్రపు చిత్రాలు, కాంట్రాస్ట్ పరీక్ష, వినియోగదారు పరీక్షలతో తయారవుతాయి",
  "idea":"డిజైనర్లు డిజిటల్ ఉత్పత్తులను రెండు విధాలుగా చేస్తారు. 3డి నమూనా (కాడ్) లో ఖచ్చితమైన కొలతలతో 2డి రేఖాచిత్రం గీసి దాన్ని ఘనంగా లేపుతారు, లేదా పెట్టె, స్థూపం వంటి మూల ఆకారాలను కలుపుతారు; నమూనా నుంచి ఘనపరిమాణం, కత్తిరించడానికి వల, తయారీకి లంబ దృశ్యాలు వస్తాయి. వినియోగదారు-అనుభవ (యూఎక్స్) డిజైన్‌లో ఒక సాధారణ వినియోగదారుని (వ్యక్తిత్వం) వర్ణిస్తారు, ప్రతి తెరను చట్రపు చిత్రంగా గీస్తారు, అందుబాటు (అక్షర పరిమాణం, రంగు కాంట్రాస్ట్) సరిచూస్తారు, నిజమైన వినియోగదారులతో పరీక్షించి లోపాలు సరిదిద్ది మళ్లీ పరీక్షిస్తారు.",
  "p.w":"వెడల్పు w","p.d":"లోతు d","p.h":"ఎత్తు h","p.fg":"అక్షర బూడిద రంగు","p.bg":"నేపథ్య బూడిద రంగు","p.ts":"అక్షర పరిమాణం","p.n":"పరీక్షకులు n","p.k":"ఒక్కో పరీక్షకుడి అవకాశం","p.m":"పని",
  "m0":"రేఖాచిత్రం, లేపడం","m1":"కత్తిరించడానికి వల","m2":"లంబ దృశ్యాలు","m3":"వ్యక్తిత్వం, చట్రపు చిత్రం, కాంట్రాస్ట్","m4":"వినియోగ పరీక్ష",
  "ex.pot":"🖊 3డి ముద్రిత పెన్ స్టాండ్","ex.box":"📦 లేజర్‌తో కత్తిరించిన కార్డు పెట్టె","ex.bracket":"🔩 షెల్ఫ్ బ్రాకెట్ చిత్రాలు","ex.canteen":"🍱 క్యాంటీన్ ఆర్డర్ యాప్","ex.kiosk":"📚 గ్రంథాలయ తెర","ex.busapp":"🚌 బస్ సమయాల యాప్ పరీక్ష",
  "pa.pot":"ఆశ, 12: అన్ని పెన్నులు పట్టే, చిన్న బల్లపై సరిపోయే స్టాండ్ కావాలి.","pa.box":"లియో, 14: ఒకే కార్డు షీట్ నుంచి మడిచే బహుమతి పెట్టె కావాలి.","pa.bracket":"రావు గారు, సాంకేతిక నిపుణుడు: బ్రాకెట్ కత్తిరించడానికి స్పష్టమైన చిత్రాలు కావాలి.","pa.canteen":"ప్రియ, 13: తరగతుల మధ్య భోజనం ఆర్డర్ చేయడానికి 10 నిమిషాలు ఉన్నాయి.","pa.kiosk":"శ్రీమతి సిల్వా, 68: కంటి చూపు తక్కువ, గ్రంథాలయ తెర వాడతారు.","pa.busapp":"సామ్, 15: స్టాప్‌కు నడుస్తూ బస్ సమయాలు చూస్తాడు.",
  "v.prof":"రేఖాచిత్ర ఆకారం","v.A":"రేఖాచిత్ర వైశాల్యం A","v.V":"ఘనపరిమాణం V","v.mass":"ముద్రణ ప్లాస్టిక్‌లో ద్రవ్యరాశి",
  "v.box":"పెట్టె (w × d × h)","v.S":"వలకు కార్డు","v.sheet":"కావలసిన షీట్","v.waste":"వృథా అయిన షీట్",
  "v.front":"ముందు దృశ్యం","v.top":"పై దృశ్యం","v.side":"పక్క దృశ్యం",
  "v.cr":"కాంట్రాస్ట్ నిష్పత్తి","v.need":"{ts} px వద్ద లక్ష్యం","v.res":"ఫలితం",
  "v.n":"పరీక్షకులు","v.k":"పరీక్షకుడికి లోపం దొరికే అవకాశం","v.found":"దొరికిన లోపాలు","v.n90":"90% కు పరీక్షకులు",
  "c.rect":"దీర్ఘచతురస్రం","c.circle":"వృత్తం","c.L":"L ఆకారం","c.sketch":"రేఖాచిత్రం","c.extrude":"లేపండి","c.sheet":"షీట్","c.waste":"వృథా",
  "c.front":"ముందు","c.top":"పై","c.side":"పక్క","c.pass":"నెగ్గింది","c.fail":"విఫలం","c.persona":"వ్యక్తిత్వం","c.testers":"పరీక్షకుల సంఖ్య",
  "c.w1":"జాబితా","c.w2":"వెతకండి","c.w3":"అంశం 1","c.w4":"అంశం 2","c.w5":"అంశం 3","c.btn":"ఆర్డర్",
  "t1.0":"రేఖాచిత్ర వైశాల్యం {A} mm². దాన్ని {h} mm లేపితే {V} cm³ ఘనం వస్తుంది (V = A × h); ప్లాస్టిక్‌లో ముద్రిస్తే సుమారు {m} g బరువు.",
  "t2.0":"కాడ్ నమూనాలు మూల ఆకారాలతో (పెట్టె, స్థూపం, గోళం) లేదా లేపిన 2డి రేఖాచిత్రంతో మొదలవుతాయి. ఖచ్చితమైన కొలతలతో నమూనా 3డి ముద్రణకు లేదా కత్తిరింపుకు సిద్ధం.",
  "t3.0":"అడగండి: ఎత్తును రెట్టింపు చేస్తే ఘనపరిమాణం ఏమవుతుంది? దీర్ఘచతురస్ర రేఖాచిత్రం వెడల్పు రెట్టింపు చేస్తే?",
  "t1.1":"విప్పితే పెట్టె 6 దీర్ఘచతురస్రాల వల: {a} × {b} mm షీట్‌పై {S} cm² కార్డు, కాబట్టి షీట్‌లో {wp}% వృథా.",
  "t2.1":"వల అంటే మడిస్తే 3డి నమూనా అయ్యే సమతల ఆకారం. లేజర్ కట్టర్లు సమతల షీట్ల నుంచి వలలు కత్తిరిస్తాయి; అంచులు అతికించడానికి పట్టీలు చేర్చండి.",
  "t3.1":"అడగండి: తక్కువ కార్డు వృథా అయ్యేలా వలను (లేదా చాలా వలలను) ఎలా అమర్చాలి?",
  "t1.2":"ముందు దృశ్యం నిజమైన {w} × {d} mm అడ్డుకోత చూపుతుంది; పై, పక్క దృశ్యాలు {h} mm లోతును దీర్ఘచతురస్రాలుగా చూపుతాయి.",
  "t2.2":"లంబ చిత్రాలు దృశ్యాలను వరుసలో ఉంచుతాయి: పై దృశ్యం ముందు దృశ్యం పైన, పక్క దృశ్యం దాని పక్కన (తృతీయ-కోణ ప్రక్షేపం). దాగిన అంచులు చుక్కల గీతలు.",
  "t3.2":"అడగండి: ఏ దృశ్యం బ్రాకెట్ నిజ ఆకారం చూపుతుంది? ఏవి కేవలం దీర్ఘచతురస్రాలు చూపుతాయి?",
  "t1.3":"బూడిద {bg} నేపథ్యంపై బూడిద {fg} అక్షరాల కాంట్రాస్ట్ నిష్పత్తి {cr} : 1. {ts} px వద్ద లక్ష్యం {th} : 1, కాబట్టి ఇది {res}.",
  "t2.3":"వ్యక్తిత్వం ఒక సాధారణ వినియోగదారుని, అతని అవసరాన్ని వర్ణిస్తుంది. చట్రపు చిత్రం తెర యొక్క సాదా పెట్టెల రేఖాచిత్రం, రంగులు, కోడ్ కంటే ముందు. అక్షర పరిమాణం, కాంట్రాస్ట్ ఇక్కడే సరిచూడండి.",
  "t3.3":"అడగండి: బోర్డుపై ఉన్న వ్యక్తిత్వం కోసం ఈ తెరలో ఏం మారుస్తారు?",
  "t1.4":"{n} పరీక్షకుల్లో ప్రతి ఒక్కరికి {k}% అవకాశంతో లోపం దొరికితే సుమారు {f}% లోపాలు దొరుకుతాయి; {n90} పరీక్షకులు 90% కనుగొంటారు.",
  "t2.4":"వినియోగ పరీక్షలో నిజమైన వినియోగదారులు నిజమైన పనులు చేస్తారు, మీరు గమనించి వారు ఎక్కడ ఆగిపోయారో రాస్తారు. కొద్ది మంది పరీక్షకులే ఎక్కువ లోపాలు కనుగొంటారు; సరిదిద్ది మళ్లీ పరీక్షించండి.",
  "t3.4":"అడగండి: 15 మందితో ఒకసారి కంటే 5 మందితో మూడుసార్లు పరీక్షించడం ఎందుకు మంచిది?",
  "t4.pot":"తయారీదారులు ఉచిత కాడ్ సాఫ్ట్‌వేర్‌లో నమూనా చేసి స్టాండ్లు, హోల్డర్లు, విడిభాగాలు ముద్రిస్తారు.",
  "t4.box":"ప్యాకేజింగ్ డిజైనర్లు పెట్టె నమూనా చేసి, వలగా విప్పి, కార్డు ఆదా చేయడానికి ఒకే షీట్‌పై చాలా వలలు అమర్చుతారు.",
  "t4.bracket":"కార్యశాలలు కొలతలున్న దృశ్యాలతో లంబ చిత్రాల నుంచి భాగాలు తయారుచేస్తాయి.",
  "t4.canteen":"పాఠశాల, ఆహార యాప్‌లు కోడ్ రాయడానికి ముందు కాగితపు చట్రపు చిత్రాలపై ప్రణాళిక చేసి విద్యార్థులతో పరీక్షిస్తారు.",
  "t4.kiosk":"ప్రజా తెరలు అందుబాటు మార్గదర్శకాలు పాటిస్తాయి: సాధారణ అక్షరాలకు కనీసం 4.5 : 1, పెద్ద అక్షరాలకు 3 : 1 కాంట్రాస్ట్.",
  "t4.busapp":"యాప్ బృందాలు సుమారు ఐదుగురు వినియోగదారులతో త్వరిత పరీక్షలు చేసి, లోపాలు సరిదిద్ది, మళ్లీ పరీక్షిస్తాయి.",
  "t5":"ఈ సాధనాలు డిజైన్ చక్రంలో భాగం: విచారణ, ఆలోచనల అభివృద్ధి, పరిష్కారం తయారీ, వినియోగదారులతో మూల్యాంకనం.",
  "q1.0":"బోర్డుపై: {A} mm² వైశాల్యం గల రేఖాచిత్రాన్ని {h} mm లేపారు. ఘనపరిమాణం cm³ లో, 1.24 g/cm³ సాంద్రత గల ప్లాస్టిక్‌లో ద్రవ్యరాశి కనుగొనండి.",
  "q1.1":"బోర్డుపై: {w} × {d} × {h} mm పెట్టెను కార్డు దీర్ఘచతురస్రం నుంచి వలగా కత్తిరిస్తారు. వలకు ఎంత కార్డు పడుతుంది, షీట్‌లో ఎంత శాతం వృథా?",
  "q1.2":"బోర్డుపై: {w} mm వెడల్పు, {d} mm ఎత్తు, {h} mm లోతు గల భాగం ముందు, పై, పక్క దృశ్యాల కొలతలు ఇవ్వండి.",
  "q1.3":"బోర్డుపై: బూడిద {b} నేపథ్యంపై బూడిద {f} అక్షరాలు, {ts} px. కాంట్రాస్ట్ నిష్పత్తి కనుగొనండి. నెగ్గుతుందా?",
  "q1.4":"బోర్డుపై: {n} పరీక్షకుల్లో ప్రతి ఒక్కరికి ఒక లోపం {k}% అవకాశంతో దొరుకుతుంది. ఎంత శాతం లోపాలు దొరుకుతాయి?",
  "q2":"ఒక పేరు బిళ్ల {w} × {d} mm దీర్ఘచతురస్రాన్ని {h} mm లేపినది. ఘనపరిమాణం cm³ లో, 1.2 g/cm³ వద్ద ద్రవ్యరాశి కనుగొనండి.",
  "q3":"{L} × {W} × {H} cm మూసిన పెట్టె వలకు (పట్టీలు లేకుండా) ఎంత కార్డు కావాలి?",
  "q4":"బూడిద {b} నేపథ్యంపై బూడిద {f} అక్షరాల కాంట్రాస్ట్ నిష్పత్తి కనుగొనండి. అది 4.5 : 1 దాటుతుందా?",
  "q5":"ప్రతి పరీక్షకుడికి లోపం {k}% అవకాశంతో దొరుకుతుంది. {n} పరీక్షకులు ఎంత శాతం లోపాలు కనుగొంటారు?",
  "s.front":"ముందు దృశ్యం: అడ్డుకోత, {w} × {d} mm","s.top":"పై దృశ్యం: {w} × {h} mm","s.side":"పక్క దృశ్యం: {h} × {d} mm"
 },
 ta:{
  "sw.cadPot":"முப்பரிமாணத்தில் அச்சிட நாம் கணினியில் ஒரு பேனா தாங்கியை வடிவமைக்கிறோம் (கணினி உதவி வடிவமைப்பு). {who}","sw.cadPart":"முப்பரிமாணத்தில் அச்சிட நாம் கணினியில் ஒரு பாகத்தை வடிவமைக்கிறோம் (கணினி உதவி வடிவமைப்பு). {who}","sw.sketch":"சரியான அளவுகளுடன் தட்டையான <b>வரைவு</b> வரைந்து, பிறகு அதை <b>உயர்த்துங்கள்</b>: பற்பசையைப் பிதுக்குவது போல நேராக மேலே இழுத்துத் திடப்பொருளாக்குங்கள்.","sw.vol":"{shp} வரைவு {A} mm² (சதுர மில்லிமீட்டர்) பரப்பை எடுக்கிறது. {h} mm மேலே இழுத்தால் கனஅளவு {A} × {h} = <b>{V} cm³</b> (1 cm³ = 1000 mm³).","sw.mass":"அச்சு நெகிழியின் ஒவ்வொரு cm³ இலும் 1.24 g உள்ளது, எனவே பாகத்தின் எடை {V} × 1.24 = <b>{m} g</b>.","sw.cadTry":"முயன்று பாருங்கள்: உயர நகர்த்தியை இரட்டிப்பாக்கி, கனஅளவு இரட்டிப்பாவதைப் பாருங்கள்.","sw.box1":"ஓர் அட்டைத் தாளிலிருந்து ஒளிக்கற்றையால் வெட்ட {w} × {d} × {h} mm (மில்லிமீட்டர்) பெட்டியை வடிவமைக்கிறோம். {who}","sw.net":"<b>விரிப்பு</b> என்பது மடித்தால் பெட்டியாகும் தட்டையான வடிவம்: ஓரங்களில் இணைந்த 6 செவ்வகங்கள்.","sw.box3":"6 முகங்களுக்கு {S} cm² அட்டை தேவை. அவை {sw} × {sh} mm தாளில் பொருந்துகின்றன, எனவே தாளின் <b>{waste}%</b> வீணாகிறது.","sw.boxTry":"முயன்று பாருங்கள்: உயர நகர்த்தியை மாற்றி, விரிப்பின் பக்க மடிப்புகளும் வீணும் மாறுவதைப் பாருங்கள்.","sw.br1":"ஒரு தயாரிப்பாளருக்கு {w} × {d} mm அகலமும் {h} mm ஆழமும் உள்ள தாங்கியின் வரைபடங்கள் தேவை. {who}","sw.ortho":"<b>செங்கோட்டுத் தோற்றங்கள்</b> என்பவை முன், மேல், பக்கம் ஆகியவற்றிலிருந்து வரைந்த தட்டையான வரைபடங்கள்; தயாரிப்பாளர் ஒவ்வோர் அளவையும் படிக்கும்படி வரிசைப்படுத்தப்பட்டவை.","sw.br3":"முன்: {w} × {d} mm, உண்மையான வடிவம் ({shp}). மேல்: {w} × {h} mm. பக்கம்: {h} × {d} mm. மேல், பக்கத் தோற்றங்கள் செவ்வகங்களை மட்டுமே காட்டுகின்றன.","sw.brTry":"முயன்று பாருங்கள்: உயர நகர்த்தியை மாற்றி, மேல், பக்கத் தோற்றங்கள் நீள்வதையும் முன் தோற்றம் மாறாததையும் பாருங்கள்.","sw.ui1":"ஒரு செயலிக்கான திரையைத் திட்டமிடுகிறோம். {who} எழுத்துகள் சாம்பல் {fg}, பின்னணி சாம்பல் {bg} (0 = கருப்பு, 255 = வெள்ளை).","sw.contrast":"<b>வேறுபாட்டு அளவு</b> என்பது எழுத்துகள் பின்னணியிலிருந்து எவ்வளவு தனித்துத் தெரிகின்றன என்பது. நல்ல வேறுபாடு எல்லாரையும் படிக்க விடுகிறது, பார்வை குறைந்தவர்களையும்.","sw.uiPass":"இங்கே வேறுபாட்டு அளவு <b>{cr} : 1</b>. {ts} px எழுத்துக்குக் குறைந்தது {need} : 1 தேவை (24 px அல்லது அதிகமான பெரிய எழுத்துக்கு 3 : 1 போதும்), எனவே இது <b>தேறியது</b>.","sw.uiFail":"இங்கே வேறுபாட்டு அளவு <b>{cr} : 1</b>. {ts} px எழுத்துக்குக் குறைந்தது {need} : 1 தேவை (24 px அல்லது அதிகமான பெரிய எழுத்துக்கு 3 : 1 போதும்), எனவே இது <b>தோல்வி</b>.","sw.uiTryP":"முயன்று பாருங்கள்: எழுத்துச் சாம்பலைப் பின்னணிச் சாம்பலுக்கு அருகில் நகர்த்தி, ✔ ✖ ஆக மாறுவதைப் பாருங்கள்.","sw.uiTryF":"முயன்று பாருங்கள்: எழுத்துச் சாம்பலைப் பின்னணிச் சாம்பலிலிருந்து விலக்கி, ✖ ✔ ஆக மாறுவதைப் பாருங்கள்.","sw.ut1":"பேருந்து நேரச் செயலியை {n} சோதனையாளர்களுடன் சோதிக்கிறோம். ஒவ்வொரு சோதனையாளருக்கும் ஒரு குறிப்பிட்ட சிக்கலைச் சந்திக்கும் வாய்ப்பு {q}%.","sw.ut1s":"பேருந்து நேரச் செயலியை {n} சோதனையாளருடன் சோதிக்கிறோம். ஒவ்வொரு சோதனையாளருக்கும் ஒரு குறிப்பிட்ட சிக்கலைச் சந்திக்கும் வாய்ப்பு {q}%.","sw.usab":"<b>பயன்பாட்டுச் சோதனை</b> என்பது உண்மையான மனிதர்கள் உங்கள் வடிவமைப்பைப் பயன்படுத்துவதைப் பார்த்து, அவர்களைக் குழப்புவதைக் கண்டறிவது. அதிகச் சோதனையாளர்கள் அதிகச் சிக்கல்களைக் கண்டறிவர், ஆனால் கூடுதலான ஒவ்வொருவரும் குறைவான புதியவற்றையே கண்டறிவர்.","sw.ut3":"ஒவ்வொரு சோதனையாளரும் {miss} வாய்ப்பில் அதைத் தவறவிடுகிறார். அதை {n} முறை பெருக்கினால் எல்லாரும் தவறவிடும் வாய்ப்பு: {all}%. எனவே யாராவது கண்டறியும் வாய்ப்பு <b>{found}%</b>. 90% ஐ அடைய {n90} சோதனையாளர்கள் தேவை.","sw.ut3s":"ஒவ்வொரு சோதனையாளரும் {miss} வாய்ப்பில் அதைத் தவறவிடுகிறார். அதை {n} முறை பெருக்கினால் எல்லாரும் தவறவிடும் வாய்ப்பு: {all}%. எனவே யாராவது கண்டறியும் வாய்ப்பு <b>{found}%</b>. 90% ஐ அடைய {n90} சோதனையாளர்கள் தேவை.","sw.utTry":"முயன்று பாருங்கள்: நகர்த்தியால் சோதனையாளர்களைச் சேர்த்து, வளைகோடு மேலே தட்டையாவதைப் பாருங்கள்.",
  "name":"இலக்க வடிவமைப்பு: முப்பரிமாண மாதிரி (கணினி வடிவமைப்பு) மற்றும் பயனர் அனுபவ வடிவமைப்பு",
  "fsub":"ஒரு வரைவை h உயரம் உயர்த்தினால் A × h கனஅளவுள்ள திண்மம் உருவாகும்; தோற்றங்களும் வலைகளும் அதன் தளப் படங்கள்; நல்ல செயலிகள் பயனர் ஆளுமை, சட்ட வரைவு, மாறுபாடு சோதனை, பயனர் சோதனைகளால் திட்டமிடப்படுகின்றன",
  "idea":"வடிவமைப்பாளர்கள் இலக்கப் பொருட்களை இரு வழிகளில் உருவாக்குகிறார்கள். முப்பரிமாண மாதிரியில் (கணினி வடிவமைப்பு) சரியான அளவுகளுடன் இருபரிமாண வரைவு வரைந்து அதைத் திண்மமாக உயர்த்துகிறீர்கள், அல்லது பெட்டி, உருளை போன்ற அடிப்படை வடிவங்களை இணைக்கிறீர்கள்; மாதிரியிலிருந்து கனஅளவு, வெட்டுவதற்கான வலை, உருவாக்குவதற்கான செங்குத்துத் தோற்றங்கள் கிடைக்கும். பயனர் அனுபவ வடிவமைப்பில் ஒரு வழக்கமான பயனரை (ஆளுமை) விவரித்து, ஒவ்வொரு திரையையும் சட்ட வரைவாக வரைந்து, அணுகல்தன்மையை (எழுத்து அளவு, நிற மாறுபாடு) சரிபார்த்து, உண்மையான பயனர்களுடன் சோதித்துக் குறைகளைத் திருத்தி மீண்டும் சோதிக்கிறீர்கள்.",
  "p.w":"அகலம் w","p.d":"ஆழம் d","p.h":"உயரம் h","p.fg":"எழுத்தின் சாம்பல்","p.bg":"பின்னணிச் சாம்பல்","p.ts":"எழுத்து அளவு","p.n":"சோதனையாளர்கள் n","p.k":"ஒவ்வொரு சோதனையாளரின் வாய்ப்பு","p.m":"பணி",
  "m0":"வரைவும் உயர்த்தலும்","m1":"வெட்டுவதற்கான வலை","m2":"செங்குத்துத் தோற்றங்கள்","m3":"ஆளுமை, சட்ட வரைவு, மாறுபாடு","m4":"பயன்பாட்டுச் சோதனை",
  "ex.pot":"🖊 முப்பரிமாண அச்சிட்ட பேனா தாங்கி","ex.box":"📦 ஒளிக்கற்றையால் வெட்டிய அட்டைப் பெட்டி","ex.bracket":"🔩 அலமாரித் தாங்கியின் வரைபடங்கள்","ex.canteen":"🍱 உணவக ஆர்டர் செயலி","ex.kiosk":"📚 நூலகத் திரை","ex.busapp":"🚌 பேருந்து நேரச் செயலியின் சோதனை",
  "pa.pot":"ஆஷா, 12: எல்லாப் பேனாக்களும் கொள்ளும், சிறிய மேசையில் பொருந்தும் தாங்கி வேண்டும்.","pa.box":"லியோ, 14: ஒரே அட்டைத் தாளிலிருந்து மடியும் பரிசுப் பெட்டி வேண்டும்.","pa.bracket":"ராவ், தொழில்நுட்பர்: தாங்கியை வெட்டத் தெளிவான வரைபடங்கள் வேண்டும்.","pa.canteen":"பிரியா, 13: வகுப்புகளுக்கு இடையே மதிய உணவு ஆர்டர் செய்ய 10 நிமிடங்கள் உள்ளன.","pa.kiosk":"திருமதி சில்வா, 68: பார்வை குறைவு, நூலகத் திரையைப் பயன்படுத்துகிறார்.","pa.busapp":"சாம், 15: நிறுத்தத்துக்கு நடக்கும்போது பேருந்து நேரங்களைப் பார்க்கிறான்.",
  "v.prof":"வரைவின் வடிவம்","v.A":"வரைவின் பரப்பு A","v.V":"கனஅளவு V","v.mass":"அச்சு நெகிழியில் நிறை",
  "v.box":"பெட்டி (w × d × h)","v.S":"வலைக்கான அட்டை","v.sheet":"தேவையான தாள்","v.waste":"வீணான தாள்",
  "v.front":"முன் தோற்றம்","v.top":"மேல் தோற்றம்","v.side":"பக்கத் தோற்றம்",
  "v.cr":"மாறுபாட்டு விகிதம்","v.need":"{ts} px இல் இலக்கு","v.res":"முடிவு",
  "v.n":"சோதனையாளர்கள்","v.k":"சோதனையாளருக்குக் குறை கிடைக்கும் வாய்ப்பு","v.found":"கண்ட குறைகள்","v.n90":"90% க்குச் சோதனையாளர்கள்",
  "c.rect":"செவ்வகம்","c.circle":"வட்டம்","c.L":"L வடிவம்","c.sketch":"வரைவு","c.extrude":"உயர்த்து","c.sheet":"தாள்","c.waste":"வீண்",
  "c.front":"முன்","c.top":"மேல்","c.side":"பக்கம்","c.pass":"தேறியது","c.fail":"தோல்வி","c.persona":"ஆளுமை","c.testers":"சோதனையாளர் எண்ணிக்கை",
  "c.w1":"பட்டியல்","c.w2":"தேடு","c.w3":"உருப்படி 1","c.w4":"உருப்படி 2","c.w5":"உருப்படி 3","c.btn":"ஆர்டர்",
  "t1.0":"வரைவின் பரப்பு {A} mm². அதை {h} mm உயர்த்தினால் {V} cm³ திண்மம் உருவாகும் (V = A × h); நெகிழியில் அச்சிட்டால் சுமார் {m} g.",
  "t2.0":"கணினி வடிவமைப்பு மாதிரிகள் அடிப்படை வடிவங்களிலிருந்து (பெட்டி, உருளை, கோளம்) அல்லது உயர்த்திய இருபரிமாண வரைவிலிருந்து தொடங்குகின்றன. சரியான அளவுகளால் மாதிரி அச்சிடவோ வெட்டவோ தயார்.",
  "t3.0":"கேளுங்கள்: உயரத்தை இரட்டித்தால் கனஅளவு என்னவாகும்? செவ்வக வரைவின் அகலத்தை இரட்டித்தால்?",
  "t1.1":"விரித்தால் பெட்டி 6 செவ்வகங்களின் வலை: {a} × {b} mm தாளில் {S} cm² அட்டை, எனவே தாளில் {wp}% வீண்.",
  "t2.1":"வலை என்பது மடித்தால் முப்பரிமாண மாதிரியாகும் தள வடிவம். ஒளிக்கற்றை வெட்டிகள் தட்டையான தாள்களிலிருந்து வலைகளை வெட்டுகின்றன; விளிம்புகளை ஒட்ட மடிப்புகள் சேர்க்க.",
  "t3.1":"கேளுங்கள்: குறைந்த அட்டை வீணாக வலையை (அல்லது பல வலைகளை) எப்படி அமைப்பது?",
  "t1.2":"முன் தோற்றம் உண்மையான {w} × {d} mm குறுக்குவெட்டைக் காட்டுகிறது; மேல், பக்கத் தோற்றங்கள் {h} mm ஆழத்தைச் செவ்வகங்களாகக் காட்டுகின்றன.",
  "t2.2":"செங்குத்து வரைபடங்கள் தோற்றங்களை வரிசைப்படுத்துகின்றன: மேல் தோற்றம் முன் தோற்றத்துக்கு மேலே, பக்கத் தோற்றம் அதன் அருகே (மூன்றாம்-கோண வீழல்). மறைந்த விளிம்புகள் புள்ளிக்கோடுகள்.",
  "t3.2":"கேளுங்கள்: எந்தத் தோற்றம் தாங்கியின் உண்மை வடிவத்தைக் காட்டுகிறது? எவை செவ்வகங்களை மட்டுமே காட்டுகின்றன?",
  "t1.3":"சாம்பல் {bg} பின்னணியில் சாம்பல் {fg} எழுத்தின் மாறுபாட்டு விகிதம் {cr} : 1. {ts} px இல் இலக்கு {th} : 1, எனவே இது {res}.",
  "t2.3":"ஆளுமை ஒரு வழக்கமான பயனரையும் அவர் தேவையையும் விவரிக்கிறது. சட்ட வரைவு என்பது நிறம், நிரல் வருமுன் திரையின் எளிய பெட்டி வரைவு. எழுத்து அளவையும் மாறுபாட்டையும் இங்கேயே சரிபார்க்க.",
  "t3.3":"கேளுங்கள்: பலகையில் உள்ள ஆளுமைக்காக இந்தத் திரையில் எதை மாற்றுவீர்கள்?",
  "t1.4":"{n} சோதனையாளர்களில் ஒவ்வொருவருக்கும் {k}% வாய்ப்பில் குறை கிடைத்தால் ஏறக்குறைய {f}% குறைகள் கிடைக்கும்; {n90} சோதனையாளர்கள் 90% கண்டுபிடிப்பர்.",
  "t2.4":"பயன்பாட்டுச் சோதனையில் உண்மையான பயனர்கள் உண்மையான பணிகளைச் செய்கின்றனர்; நீங்கள் கவனித்து அவர்கள் எங்கே தடுமாறுகிறார்கள் என எழுதுகிறீர்கள். சில சோதனையாளர்களே பெரும்பாலான குறைகளைக் காண்கின்றனர்; திருத்தி மீண்டும் சோதிக்க.",
  "t3.4":"கேளுங்கள்: 15 பயனர்களுடன் ஒருமுறையை விட 5 பயனர்களுடன் மூன்று முறை சோதிப்பது ஏன் சிறந்தது?",
  "t4.pot":"உருவாக்குநர்கள் இலவசக் கணினி வடிவமைப்பு மென்பொருளில் மாதிரி செய்து தாங்கிகளையும் உதிரிப் பாகங்களையும் அச்சிடுகின்றனர்.",
  "t4.box":"பொதிவு வடிவமைப்பாளர்கள் பெட்டியை மாதிரியாக்கி, வலையாக விரித்து, அட்டையைச் சேமிக்க ஒரே தாளில் பல வலைகளை அமைக்கின்றனர்.",
  "t4.bracket":"பணிமனைகள் அளவிட்ட தோற்றங்களுடைய செங்குத்து வரைபடங்களிலிருந்து பாகங்களைச் செய்கின்றன.",
  "t4.canteen":"பள்ளி, உணவுச் செயலிகள் நிரல் எழுதுமுன் காகிதச் சட்ட வரைவுகளில் திட்டமிடப்பட்டு மாணவர்களுடன் சோதிக்கப்படுகின்றன.",
  "t4.kiosk":"பொதுத் திரைகள் அணுகல்தன்மை வழிகாட்டுதல்களைப் பின்பற்றுகின்றன: சாதாரண எழுத்துக்கு குறைந்தது 4.5 : 1, பெரிய எழுத்துக்கு 3 : 1 மாறுபாடு.",
  "t4.busapp":"செயலிக் குழுக்கள் ஏறக்குறைய ஐந்து பயனர்களுடன் விரைவுச் சோதனை செய்து, குறைகளைத் திருத்தி, மீண்டும் சோதிக்கின்றன.",
  "t5":"இக்கருவிகள் வடிவமைப்புச் சுழற்சியின் பகுதி: ஆராய்தல், கருத்துகளை வளர்த்தல், தீர்வை உருவாக்குதல், பயனர்களுடன் மதிப்பிடுதல்.",
  "q1.0":"பலகையில்: {A} mm² பரப்புள்ள வரைவு {h} mm உயர்த்தப்படுகிறது. கனஅளவை cm³ இலும், 1.24 g/cm³ அடர்த்தியுள்ள நெகிழியில் நிறையையும் காண்க.",
  "q1.1":"பலகையில்: {w} × {d} × {h} mm பெட்டி அட்டைச் செவ்வகத்திலிருந்து வலையாக வெட்டப்படுகிறது. வலைக்கு எவ்வளவு அட்டை, தாளில் எத்தனை சதவீதம் வீண்?",
  "q1.2":"பலகையில்: {w} mm அகலம், {d} mm உயரம், {h} mm ஆழம் உள்ள பாகத்தின் முன், மேல், பக்கத் தோற்றங்களின் அளவுகளைத் தருக.",
  "q1.3":"பலகையில்: சாம்பல் {b} பின்னணியில் சாம்பல் {f} எழுத்து, {ts} px. மாறுபாட்டு விகிதம் காண்க. இது தேறுமா?",
  "q1.4":"பலகையில்: {n} சோதனையாளர்களில் ஒவ்வொருவருக்கும் ஒரு குறை {k}% வாய்ப்பில் கிடைக்கிறது. எத்தனை சதவீதக் குறைகள் கிடைக்கும்?",
  "q2":"ஒரு பெயர்ப் பட்டை {w} × {d} mm செவ்வகத்தை {h} mm உயர்த்தியது. கனஅளவை cm³ இலும் 1.2 g/cm³ இல் நிறையையும் காண்க.",
  "q3":"{L} × {W} × {H} cm மூடிய பெட்டியின் வலைக்கு (மடிப்புகள் இல்லாமல்) எவ்வளவு அட்டை தேவை?",
  "q4":"சாம்பல் {b} பின்னணியில் சாம்பல் {f} எழுத்தின் மாறுபாட்டு விகிதம் காண்க. அது 4.5 : 1 ஐத் தாண்டுமா?",
  "q5":"ஒவ்வொரு சோதனையாளருக்கும் குறை {k}% வாய்ப்பில் கிடைக்கிறது. {n} சோதனையாளர்கள் எத்தனை சதவீதக் குறைகளைக் காண்பர்?",
  "s.front":"முன் தோற்றம்: குறுக்குவெட்டு, {w} × {d} mm","s.top":"மேல் தோற்றம்: {w} × {h} mm","s.side":"பக்கத் தோற்றம்: {h} × {d} mm"
 },
 kn:{
  "sw.cadPot":"3ಡಿ ಮುದ್ರಿಸಲು ನಾವು ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಒಂದು ಪೆನ್ ಸ್ಟ್ಯಾಂಡ್ ವಿನ್ಯಾಸ ಮಾಡುತ್ತೇವೆ (ಕ್ಯಾಡ್: ಕಂಪ್ಯೂಟರ್ ನೆರವಿನ ವಿನ್ಯಾಸ). {who}","sw.cadPart":"3ಡಿ ಮುದ್ರಿಸಲು ನಾವು ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಒಂದು ಭಾಗವನ್ನು ವಿನ್ಯಾಸ ಮಾಡುತ್ತೇವೆ (ಕ್ಯಾಡ್: ಕಂಪ್ಯೂಟರ್ ನೆರವಿನ ವಿನ್ಯಾಸ). {who}","sw.sketch":"ನಿಖರ ಅಳತೆಗಳೊಂದಿಗೆ ಚಪ್ಪಟೆ <b>ರೇಖಾಚಿತ್ರ</b> ಬರೆದು, ನಂತರ ಅದನ್ನು <b>ಎತ್ತಿ</b>: ಟೂತ್‌ಪೇಸ್ಟ್ ಹಿಂಡಿದಂತೆ ನೇರವಾಗಿ ಮೇಲೆ ಎಳೆದು ಘನವನ್ನಾಗಿ ಮಾಡಿ.","sw.vol":"{shp} ರೇಖಾಚಿತ್ರ {A} mm² (ಚದರ ಮಿಲಿಮೀಟರ್) ಆವರಿಸುತ್ತದೆ. {h} mm ಮೇಲೆ ಎತ್ತಿದರೆ ಘನಫಲ {A} × {h} = <b>{V} cm³</b> (1 cm³ = 1000 mm³).","sw.mass":"ಮುದ್ರಣ ಪ್ಲಾಸ್ಟಿಕ್‌ನ ಪ್ರತಿ cm³ ನಲ್ಲಿ 1.24 g ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಭಾಗದ ತೂಕ {V} × 1.24 = <b>{m} g</b>.","sw.cadTry":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿ ಘನಫಲ ಎರಡರಷ್ಟಾಗುವುದನ್ನು ನೋಡಿ.","sw.box1":"ಒಂದು ಕಾರ್ಡ್ ಹಾಳೆಯಿಂದ ಲೇಸರ್‌ನಿಂದ ಕತ್ತರಿಸಲು {w} × {d} × {h} mm (ಮಿಲಿಮೀಟರ್) ಪೆಟ್ಟಿಗೆಯನ್ನು ವಿನ್ಯಾಸ ಮಾಡುತ್ತೇವೆ. {who}","sw.net":"<b>ಜಾಲರೂಪ</b> ಎಂದರೆ ಮಡಿಸಿದಾಗ ಪೆಟ್ಟಿಗೆಯಾಗುವ ಚಪ್ಪಟೆ ಆಕಾರ: ಅಂಚುಗಳಲ್ಲಿ ಜೋಡಿಸಿದ 6 ಆಯತಗಳು.","sw.box3":"6 ಮುಖಗಳಿಗೆ {S} cm² ಕಾರ್ಡ್ ಬೇಕು. ಅವು {sw} × {sh} mm ಹಾಳೆಯಲ್ಲಿ ಹಿಡಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಹಾಳೆಯ <b>{waste}%</b> ವ್ಯರ್ಥವಾಗುತ್ತದೆ.","sw.boxTry":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ ಜಾಲರೂಪದ ಪಕ್ಕದ ಮಡಿಕೆಗಳು ಮತ್ತು ವ್ಯರ್ಥ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.br1":"ಒಬ್ಬ ತಯಾರಕರಿಗೆ {w} × {d} mm ಅಗಲ ಮತ್ತು {h} mm ಆಳದ ಬ್ರಾಕೆಟ್‌ನ ಚಿತ್ರಗಳು ಬೇಕು. {who}","sw.ortho":"<b>ಲಂಬ ನೋಟಗಳು</b> ಎಂದರೆ ಮುಂಭಾಗ, ಮೇಲೆ ಮತ್ತು ಪಕ್ಕದಿಂದ ಬರೆದ ಚಪ್ಪಟೆ ಚಿತ್ರಗಳು; ತಯಾರಕರು ಪ್ರತಿ ಅಳತೆಯನ್ನೂ ಓದುವಂತೆ ಸಾಲಾಗಿ ಜೋಡಿಸಿದವು.","sw.br3":"ಮುಂಭಾಗ: {w} × {d} mm, ನಿಜವಾದ ಆಕಾರ ({shp}). ಮೇಲೆ: {w} × {h} mm. ಪಕ್ಕ: {h} × {d} mm. ಮೇಲಿನ ಮತ್ತು ಪಕ್ಕದ ನೋಟಗಳು ಆಯತಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸುತ್ತವೆ.","sw.brTry":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರದ ಸ್ಲೈಡರ್ ಬದಲಿಸಿ ಮೇಲಿನ ಮತ್ತು ಪಕ್ಕದ ನೋಟಗಳು ಹಿಗ್ಗುವುದನ್ನು, ಮುಂಭಾಗದ ನೋಟ ಬದಲಾಗದಿರುವುದನ್ನು ನೋಡಿ.","sw.ui1":"ಒಂದು ಆ್ಯಪ್‌ಗೆ ಪರದೆಯನ್ನು ಯೋಜಿಸುತ್ತೇವೆ. {who} ಅಕ್ಷರಗಳು ಬೂದು {fg}, ಹಿನ್ನೆಲೆ ಬೂದು {bg} (0 = ಕಪ್ಪು, 255 = ಬಿಳಿ).","sw.contrast":"<b>ವ್ಯತಿರಿಕ್ತತೆ</b> ಎಂದರೆ ಅಕ್ಷರಗಳು ಹಿನ್ನೆಲೆಯಿಂದ ಎಷ್ಟು ಎದ್ದು ಕಾಣುತ್ತವೆ ಎಂಬುದು. ಉತ್ತಮ ವ್ಯತಿರಿಕ್ತತೆ ಎಲ್ಲರೂ ಓದುವಂತೆ ಮಾಡುತ್ತದೆ, ದುರ್ಬಲ ದೃಷ್ಟಿಯವರೂ ಸೇರಿ.","sw.uiPass":"ಇಲ್ಲಿ ವ್ಯತಿರಿಕ್ತತೆ <b>{cr} : 1</b>. {ts} px ಅಕ್ಷರಕ್ಕೆ ಕನಿಷ್ಠ {need} : 1 ಬೇಕು (24 px ಅಥವಾ ಹೆಚ್ಚಿನ ದೊಡ್ಡ ಅಕ್ಷರಕ್ಕೆ 3 : 1 ಸಾಕು), ಆದ್ದರಿಂದ ಇದು <b>ಉತ್ತೀರ್ಣ</b>.","sw.uiFail":"ಇಲ್ಲಿ ವ್ಯತಿರಿಕ್ತತೆ <b>{cr} : 1</b>. {ts} px ಅಕ್ಷರಕ್ಕೆ ಕನಿಷ್ಠ {need} : 1 ಬೇಕು (24 px ಅಥವಾ ಹೆಚ್ಚಿನ ದೊಡ್ಡ ಅಕ್ಷರಕ್ಕೆ 3 : 1 ಸಾಕು), ಆದ್ದರಿಂದ ಇದು <b>ಅನುತ್ತೀರ್ಣ</b>.","sw.uiTryP":"ಪ್ರಯತ್ನಿಸಿ: ಅಕ್ಷರದ ಬೂದುವನ್ನು ಹಿನ್ನೆಲೆಯ ಬೂದುವಿಗೆ ಹತ್ತಿರ ತಂದು ✔ ✖ ಆಗುವುದನ್ನು ನೋಡಿ.","sw.uiTryF":"ಪ್ರಯತ್ನಿಸಿ: ಅಕ್ಷರದ ಬೂದುವನ್ನು ಹಿನ್ನೆಲೆಯ ಬೂದುವಿನಿಂದ ದೂರ ಸರಿಸಿ ✖ ✔ ಆಗುವುದನ್ನು ನೋಡಿ.","sw.ut1":"ಬಸ್ ಸಮಯ ಆ್ಯಪ್ ಅನ್ನು {n} ಪರೀಕ್ಷಕರೊಂದಿಗೆ ಪರೀಕ್ಷಿಸುತ್ತೇವೆ. ಪ್ರತಿ ಪರೀಕ್ಷಕರಿಗೆ ಒಂದು ನಿರ್ದಿಷ್ಟ ಸಮಸ್ಯೆ ಎದುರಾಗುವ ಸಾಧ್ಯತೆ {q}%.","sw.ut1s":"ಬಸ್ ಸಮಯ ಆ್ಯಪ್ ಅನ್ನು {n} ಪರೀಕ್ಷಕರೊಂದಿಗೆ ಪರೀಕ್ಷಿಸುತ್ತೇವೆ. ಪ್ರತಿ ಪರೀಕ್ಷಕರಿಗೆ ಒಂದು ನಿರ್ದಿಷ್ಟ ಸಮಸ್ಯೆ ಎದುರಾಗುವ ಸಾಧ್ಯತೆ {q}%.","sw.usab":"<b>ಬಳಕೆಯ ಪರೀಕ್ಷೆ</b> ಎಂದರೆ ನಿಜವಾದ ಜನರು ನಿಮ್ಮ ವಿನ್ಯಾಸ ಬಳಸುವುದನ್ನು ನೋಡಿ ಅವರನ್ನು ಏನು ಗೊಂದಲಕ್ಕೀಡುಮಾಡುತ್ತದೆ ಎಂದು ಕಂಡುಹಿಡಿಯುವುದು. ಹೆಚ್ಚು ಪರೀಕ್ಷಕರು ಹೆಚ್ಚು ಸಮಸ್ಯೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ, ಆದರೆ ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ವ್ಯಕ್ತಿ ಕಡಿಮೆ ಹೊಸದನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.","sw.ut3":"ಪ್ರತಿ ಪರೀಕ್ಷಕರು {miss} ಸಾಧ್ಯತೆಯಲ್ಲಿ ಅದನ್ನು ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತಾರೆ. ಅದನ್ನು {n} ಬಾರಿ ಗುಣಿಸಿದರೆ ಎಲ್ಲರೂ ತಪ್ಪಿಸಿಕೊಳ್ಳುವ ಸಾಧ್ಯತೆ ಸಿಗುತ್ತದೆ: {all}%. ಆದ್ದರಿಂದ ಯಾರಾದರೂ ಕಂಡುಹಿಡಿಯುವ ಸಾಧ್ಯತೆ <b>{found}%</b>. 90% ತಲುಪಲು {n90} ಪರೀಕ್ಷಕರು ಬೇಕು.","sw.ut3s":"ಪ್ರತಿ ಪರೀಕ್ಷಕರು {miss} ಸಾಧ್ಯತೆಯಲ್ಲಿ ಅದನ್ನು ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತಾರೆ. ಅದನ್ನು {n} ಬಾರಿ ಗುಣಿಸಿದರೆ ಎಲ್ಲರೂ ತಪ್ಪಿಸಿಕೊಳ್ಳುವ ಸಾಧ್ಯತೆ ಸಿಗುತ್ತದೆ: {all}%. ಆದ್ದರಿಂದ ಯಾರಾದರೂ ಕಂಡುಹಿಡಿಯುವ ಸಾಧ್ಯತೆ <b>{found}%</b>. 90% ತಲುಪಲು {n90} ಪರೀಕ್ಷಕರು ಬೇಕು.","sw.utTry":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್‌ನಿಂದ ಪರೀಕ್ಷಕರನ್ನು ಸೇರಿಸಿ ವಕ್ರರೇಖೆ ಮೇಲ್ಭಾಗದ ಬಳಿ ಚಪ್ಪಟೆಯಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಡಿಜಿಟಲ್ ವಿನ್ಯಾಸ: 3ಡಿ ಮಾದರಿ (ಕ್ಯಾಡ್) ಮತ್ತು ಬಳಕೆದಾರ ಅನುಭವ ವಿನ್ಯಾಸ",
  "fsub":"ರೇಖಾಚಿತ್ರವನ್ನು h ಎತ್ತರಕ್ಕೆ ಎತ್ತಿದರೆ A × h ಘನಫಲದ ಘನ ಆಗುತ್ತದೆ; ನೋಟಗಳು ಮತ್ತು ಜಾಲಗಳು ಅದರ ಸಮತಲ ಚಿತ್ರಗಳು; ಒಳ್ಳೆಯ ಆ್ಯಪ್‌ಗಳು ವ್ಯಕ್ತಿತ್ವ, ಚೌಕಟ್ಟು ಚಿತ್ರ, ಕಾಂಟ್ರಾಸ್ಟ್ ಪರೀಕ್ಷೆ ಮತ್ತು ಬಳಕೆದಾರ ಪರೀಕ್ಷೆಯಿಂದ ಯೋಜಿತವಾಗುತ್ತವೆ",
  "idea":"ವಿನ್ಯಾಸಕರು ಡಿಜಿಟಲ್ ಉತ್ಪನ್ನಗಳನ್ನು ಎರಡು ರೀತಿಯಲ್ಲಿ ಮಾಡುತ್ತಾರೆ. 3ಡಿ ಮಾದರಿಯಲ್ಲಿ (ಕ್ಯಾಡ್) ನಿಖರ ಅಳತೆಯ 2ಡಿ ರೇಖಾಚಿತ್ರ ಬರೆದು ಅದನ್ನು ಘನವಾಗಿ ಎತ್ತುತ್ತೀರಿ, ಅಥವಾ ಪೆಟ್ಟಿಗೆ, ಸಿಲಿಂಡರ್‌ನಂತಹ ಮೂಲ ಆಕಾರಗಳನ್ನು ಜೋಡಿಸುತ್ತೀರಿ; ಮಾದರಿಯಿಂದ ಘನಫಲ, ಕತ್ತರಿಸಲು ಜಾಲ, ತಯಾರಿಕೆಗೆ ಲಂಬ ನೋಟಗಳು ಸಿಗುತ್ತವೆ. ಬಳಕೆದಾರ ಅನುಭವ ವಿನ್ಯಾಸದಲ್ಲಿ ಒಬ್ಬ ಸಾಮಾನ್ಯ ಬಳಕೆದಾರನನ್ನು (ವ್ಯಕ್ತಿತ್ವ) ವರ್ಣಿಸಿ, ಪ್ರತಿ ಪರದೆಯನ್ನು ಚೌಕಟ್ಟು ಚಿತ್ರವಾಗಿ ಬರೆದು, ಪ್ರವೇಶಸಾಧ್ಯತೆ (ಅಕ್ಷರ ಗಾತ್ರ, ಬಣ್ಣದ ಕಾಂಟ್ರಾಸ್ಟ್) ಪರಿಶೀಲಿಸಿ, ನಿಜವಾದ ಬಳಕೆದಾರರೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿ ದೋಷ ಸರಿಪಡಿಸಿ ಮತ್ತೆ ಪರೀಕ್ಷಿಸುತ್ತೀರಿ.",
  "p.w":"ಅಗಲ w","p.d":"ಆಳ d","p.h":"ಎತ್ತರ h","p.fg":"ಅಕ್ಷರದ ಬೂದು","p.bg":"ಹಿನ್ನೆಲೆ ಬೂದು","p.ts":"ಅಕ್ಷರ ಗಾತ್ರ","p.n":"ಪರೀಕ್ಷಕರು n","p.k":"ಪ್ರತಿ ಪರೀಕ್ಷಕನ ಸಾಧ್ಯತೆ","p.m":"ಕಾರ್ಯ",
  "m0":"ರೇಖಾಚಿತ್ರ ಮತ್ತು ಎತ್ತುವಿಕೆ","m1":"ಕತ್ತರಿಸಲು ಜಾಲ","m2":"ಲಂಬ ನೋಟಗಳು","m3":"ವ್ಯಕ್ತಿತ್ವ, ಚೌಕಟ್ಟು ಚಿತ್ರ, ಕಾಂಟ್ರಾಸ್ಟ್","m4":"ಉಪಯುಕ್ತತೆ ಪರೀಕ್ಷೆ",
  "ex.pot":"🖊 3ಡಿ ಮುದ್ರಿತ ಪೆನ್ ಸ್ಟ್ಯಾಂಡ್","ex.box":"📦 ಲೇಸರ್ ಕತ್ತರಿಸಿದ ಕಾರ್ಡ್ ಪೆಟ್ಟಿಗೆ","ex.bracket":"🔩 ಶೆಲ್ಫ್ ಬ್ರಾಕೆಟ್ ಚಿತ್ರಗಳು","ex.canteen":"🍱 ಕ್ಯಾಂಟೀನ್ ಆರ್ಡರ್ ಆ್ಯಪ್","ex.kiosk":"📚 ಗ್ರಂಥಾಲಯದ ಪರದೆ","ex.busapp":"🚌 ಬಸ್ ಸಮಯ ಆ್ಯಪ್ ಪರೀಕ್ಷೆ",
  "pa.pot":"ಆಶಾ, 12: ಎಲ್ಲ ಪೆನ್ನುಗಳು ಹಿಡಿಸುವ, ಸಣ್ಣ ಮೇಜಿನ ಮೇಲೆ ಹೊಂದುವ ಸ್ಟ್ಯಾಂಡ್ ಬೇಕು.","pa.box":"ಲಿಯೋ, 14: ಒಂದೇ ಕಾರ್ಡ್ ಹಾಳೆಯಿಂದ ಮಡಚುವ ಉಡುಗೊರೆ ಪೆಟ್ಟಿಗೆ ಬೇಕು.","pa.bracket":"ರಾವ್, ತಂತ್ರಜ್ಞ: ಬ್ರಾಕೆಟ್ ಕತ್ತರಿಸಲು ಸ್ಪಷ್ಟ ಚಿತ್ರಗಳು ಬೇಕು.","pa.canteen":"ಪ್ರಿಯಾ, 13: ತರಗತಿಗಳ ನಡುವೆ ಊಟ ಆರ್ಡರ್ ಮಾಡಲು 10 ನಿಮಿಷ ಇದೆ.","pa.kiosk":"ಶ್ರೀಮತಿ ಸಿಲ್ವಾ, 68: ದೃಷ್ಟಿ ದುರ್ಬಲ, ಗ್ರಂಥಾಲಯದ ಪರದೆ ಬಳಸುತ್ತಾರೆ.","pa.busapp":"ಸ್ಯಾಮ್, 15: ನಿಲ್ದಾಣಕ್ಕೆ ನಡೆಯುತ್ತಾ ಬಸ್ ಸಮಯ ನೋಡುತ್ತಾನೆ.",
  "v.prof":"ರೇಖಾಚಿತ್ರದ ಆಕಾರ","v.A":"ರೇಖಾಚಿತ್ರದ ವಿಸ್ತೀರ್ಣ A","v.V":"ಘನಫಲ V","v.mass":"ಮುದ್ರಣ ಪ್ಲಾಸ್ಟಿಕ್‌ನಲ್ಲಿ ದ್ರವ್ಯರಾಶಿ",
  "v.box":"ಪೆಟ್ಟಿಗೆ (w × d × h)","v.S":"ಜಾಲಕ್ಕೆ ಕಾರ್ಡ್","v.sheet":"ಬೇಕಾದ ಹಾಳೆ","v.waste":"ವ್ಯರ್ಥ ಹಾಳೆ",
  "v.front":"ಮುಂಭಾಗದ ನೋಟ","v.top":"ಮೇಲಿನ ನೋಟ","v.side":"ಪಕ್ಕದ ನೋಟ",
  "v.cr":"ಕಾಂಟ್ರಾಸ್ಟ್ ಅನುಪಾತ","v.need":"{ts} px ನಲ್ಲಿ ಗುರಿ","v.res":"ಫಲಿತಾಂಶ",
  "v.n":"ಪರೀಕ್ಷಕರು","v.k":"ಪರೀಕ್ಷಕನಿಗೆ ದೋಷ ಸಿಗುವ ಸಾಧ್ಯತೆ","v.found":"ಸಿಕ್ಕ ದೋಷಗಳು","v.n90":"90% ಗೆ ಪರೀಕ್ಷಕರು",
  "c.rect":"ಆಯತ","c.circle":"ವೃತ್ತ","c.L":"L ಆಕಾರ","c.sketch":"ರೇಖಾಚಿತ್ರ","c.extrude":"ಎತ್ತಿ","c.sheet":"ಹಾಳೆ","c.waste":"ವ್ಯರ್ಥ",
  "c.front":"ಮುಂಭಾಗ","c.top":"ಮೇಲೆ","c.side":"ಪಕ್ಕ","c.pass":"ಉತ್ತೀರ್ಣ","c.fail":"ಅನುತ್ತೀರ್ಣ","c.persona":"ವ್ಯಕ್ತಿತ್ವ","c.testers":"ಪರೀಕ್ಷಕರ ಸಂಖ್ಯೆ",
  "c.w1":"ಪಟ್ಟಿ","c.w2":"ಹುಡುಕಿ","c.w3":"ವಸ್ತು 1","c.w4":"ವಸ್ತು 2","c.w5":"ವಸ್ತು 3","c.btn":"ಆರ್ಡರ್",
  "t1.0":"ರೇಖಾಚಿತ್ರದ ವಿಸ್ತೀರ್ಣ {A} mm². ಅದನ್ನು {h} mm ಎತ್ತಿದರೆ {V} cm³ ಘನ ಆಗುತ್ತದೆ (V = A × h); ಪ್ಲಾಸ್ಟಿಕ್‌ನಲ್ಲಿ ಮುದ್ರಿಸಿದರೆ ಸುಮಾರು {m} g.",
  "t2.0":"ಕ್ಯಾಡ್ ಮಾದರಿಗಳು ಮೂಲ ಆಕಾರಗಳಿಂದ (ಪೆಟ್ಟಿಗೆ, ಸಿಲಿಂಡರ್, ಗೋಳ) ಅಥವಾ ಎತ್ತಿದ 2ಡಿ ರೇಖಾಚಿತ್ರದಿಂದ ಶುರುವಾಗುತ್ತವೆ. ನಿಖರ ಅಳತೆಗಳಿಂದ ಮಾದರಿ 3ಡಿ ಮುದ್ರಣ ಅಥವಾ ಕತ್ತರಿಸುವಿಕೆಗೆ ಸಿದ್ಧ.",
  "t3.0":"ಕೇಳಿ: ಎತ್ತರ ದ್ವಿಗುಣ ಮಾಡಿದರೆ ಘನಫಲ ಏನಾಗುತ್ತದೆ? ಆಯತ ರೇಖಾಚಿತ್ರದ ಅಗಲ ದ್ವಿಗುಣ ಮಾಡಿದರೆ?",
  "t1.1":"ಬಿಚ್ಚಿದರೆ ಪೆಟ್ಟಿಗೆ 6 ಆಯತಗಳ ಜಾಲ: {a} × {b} mm ಹಾಳೆಯ ಮೇಲೆ {S} cm² ಕಾರ್ಡ್, ಆದ್ದರಿಂದ ಹಾಳೆಯ {wp}% ವ್ಯರ್ಥ.",
  "t2.1":"ಜಾಲ ಎಂದರೆ ಮಡಚಿದಾಗ 3ಡಿ ಮಾದರಿಯಾಗುವ ಸಮತಲ ಆಕಾರ. ಲೇಸರ್ ಕಟರ್‌ಗಳು ಸಮತಲ ಹಾಳೆಗಳಿಂದ ಜಾಲ ಕತ್ತರಿಸುತ್ತವೆ; ಅಂಚು ಅಂಟಿಸಲು ಪಟ್ಟಿಗಳನ್ನು ಸೇರಿಸಿ.",
  "t3.1":"ಕೇಳಿ: ಕಡಿಮೆ ಕಾರ್ಡ್ ವ್ಯರ್ಥವಾಗುವಂತೆ ಜಾಲವನ್ನು (ಅಥವಾ ಹಲವು ಜಾಲಗಳನ್ನು) ಹೇಗೆ ಜೋಡಿಸುವುದು?",
  "t1.2":"ಮುಂಭಾಗದ ನೋಟ ನಿಜವಾದ {w} × {d} mm ಅಡ್ಡಛೇದ ತೋರಿಸುತ್ತದೆ; ಮೇಲಿನ ಮತ್ತು ಪಕ್ಕದ ನೋಟಗಳು {h} mm ಆಳವನ್ನು ಆಯತಗಳಾಗಿ ತೋರಿಸುತ್ತವೆ.",
  "t2.2":"ಲಂಬ ಚಿತ್ರಗಳು ನೋಟಗಳನ್ನು ಸಾಲಾಗಿ ಇಡುತ್ತವೆ: ಮೇಲಿನ ನೋಟ ಮುಂಭಾಗದ ನೋಟದ ಮೇಲೆ, ಪಕ್ಕದ ನೋಟ ಅದರ ಪಕ್ಕ (ತೃತೀಯ-ಕೋನ ಪ್ರಕ್ಷೇಪ). ಮರೆಯಾದ ಅಂಚುಗಳು ಚುಕ್ಕೆ ಗೆರೆಗಳು.",
  "t3.2":"ಕೇಳಿ: ಯಾವ ನೋಟ ಬ್ರಾಕೆಟ್‌ನ ನಿಜ ಆಕಾರ ತೋರಿಸುತ್ತದೆ? ಯಾವುವು ಕೇವಲ ಆಯತಗಳನ್ನು ತೋರಿಸುತ್ತವೆ?",
  "t1.3":"ಬೂದು {bg} ಹಿನ್ನೆಲೆಯ ಮೇಲೆ ಬೂದು {fg} ಅಕ್ಷರಗಳ ಕಾಂಟ್ರಾಸ್ಟ್ ಅನುಪಾತ {cr} : 1. {ts} px ನಲ್ಲಿ ಗುರಿ {th} : 1, ಆದ್ದರಿಂದ ಇದು {res}.",
  "t2.3":"ವ್ಯಕ್ತಿತ್ವ ಒಬ್ಬ ಸಾಮಾನ್ಯ ಬಳಕೆದಾರ ಮತ್ತು ಅವರ ಅಗತ್ಯವನ್ನು ವರ್ಣಿಸುತ್ತದೆ. ಚೌಕಟ್ಟು ಚಿತ್ರ ಬಣ್ಣ ಅಥವಾ ಕೋಡ್‌ಗಿಂತ ಮೊದಲು ಮಾಡುವ ಪರದೆಯ ಸರಳ ಪೆಟ್ಟಿಗೆ ರೇಖಾಚಿತ್ರ. ಅಕ್ಷರ ಗಾತ್ರ, ಕಾಂಟ್ರಾಸ್ಟ್ ಇಲ್ಲೇ ಪರಿಶೀಲಿಸಿ.",
  "t3.3":"ಕೇಳಿ: ಫಲಕದ ಮೇಲಿನ ವ್ಯಕ್ತಿತ್ವಕ್ಕಾಗಿ ಈ ಪರದೆಯಲ್ಲಿ ಏನು ಬದಲಿಸುತ್ತೀರಿ?",
  "t1.4":"{n} ಪರೀಕ್ಷಕರಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {k}% ಸಾಧ್ಯತೆಯಲ್ಲಿ ದೋಷ ಸಿಕ್ಕರೆ ಸುಮಾರು {f}% ದೋಷಗಳು ಸಿಗುತ್ತವೆ; {n90} ಪರೀಕ್ಷಕರು 90% ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "t2.4":"ಉಪಯುಕ್ತತೆ ಪರೀಕ್ಷೆಯಲ್ಲಿ ನಿಜವಾದ ಬಳಕೆದಾರರು ನಿಜವಾದ ಕೆಲಸ ಮಾಡುತ್ತಾರೆ; ನೀವು ಗಮನಿಸಿ ಅವರು ಎಲ್ಲಿ ಸಿಲುಕುತ್ತಾರೆ ಎಂದು ಬರೆಯುತ್ತೀರಿ. ಕೆಲವೇ ಪರೀಕ್ಷಕರು ಹೆಚ್ಚಿನ ದೋಷ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ; ಸರಿಪಡಿಸಿ ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ.",
  "t3.4":"ಕೇಳಿ: 15 ಬಳಕೆದಾರರೊಂದಿಗೆ ಒಮ್ಮೆ ಎನ್ನುವುದಕ್ಕಿಂತ 5 ಬಳಕೆದಾರರೊಂದಿಗೆ ಮೂರು ಬಾರಿ ಪರೀಕ್ಷಿಸುವುದು ಏಕೆ ಉತ್ತಮ?",
  "t4.pot":"ತಯಾರಕರು ಉಚಿತ ಕ್ಯಾಡ್ ತಂತ್ರಾಂಶದಲ್ಲಿ ಮಾದರಿ ಮಾಡಿ ಸ್ಟ್ಯಾಂಡ್, ಹೋಲ್ಡರ್ ಮತ್ತು ಬಿಡಿಭಾಗಗಳನ್ನು ಮುದ್ರಿಸುತ್ತಾರೆ.",
  "t4.box":"ಪ್ಯಾಕೇಜಿಂಗ್ ವಿನ್ಯಾಸಕರು ಪೆಟ್ಟಿಗೆಯ ಮಾದರಿ ಮಾಡಿ, ಜಾಲವಾಗಿ ಬಿಚ್ಚಿ, ಕಾರ್ಡ್ ಉಳಿಸಲು ಒಂದೇ ಹಾಳೆಯಲ್ಲಿ ಹಲವು ಜಾಲ ಜೋಡಿಸುತ್ತಾರೆ.",
  "t4.bracket":"ಕಾರ್ಯಾಗಾರಗಳು ಅಳತೆ ಹಾಕಿದ ನೋಟಗಳ ಲಂಬ ಚಿತ್ರಗಳಿಂದ ಭಾಗಗಳನ್ನು ಮಾಡುತ್ತವೆ.",
  "t4.canteen":"ಶಾಲಾ ಮತ್ತು ಆಹಾರ ಆ್ಯಪ್‌ಗಳನ್ನು ಕೋಡ್ ಬರೆಯುವ ಮೊದಲು ಕಾಗದದ ಚೌಕಟ್ಟು ಚಿತ್ರಗಳಲ್ಲಿ ಯೋಜಿಸಿ ವಿದ್ಯಾರ್ಥಿಗಳೊಂದಿಗೆ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.",
  "t4.kiosk":"ಸಾರ್ವಜನಿಕ ಪರದೆಗಳು ಪ್ರವೇಶಸಾಧ್ಯತೆ ಮಾರ್ಗಸೂಚಿ ಪಾಲಿಸುತ್ತವೆ: ಸಾಮಾನ್ಯ ಅಕ್ಷರಕ್ಕೆ ಕನಿಷ್ಠ 4.5 : 1, ದೊಡ್ಡ ಅಕ್ಷರಕ್ಕೆ 3 : 1 ಕಾಂಟ್ರಾಸ್ಟ್.",
  "t4.busapp":"ಆ್ಯಪ್ ತಂಡಗಳು ಸುಮಾರು ಐದು ಬಳಕೆದಾರರೊಂದಿಗೆ ತ್ವರಿತ ಪರೀಕ್ಷೆ ಮಾಡಿ, ದೋಷ ಸರಿಪಡಿಸಿ, ಮತ್ತೆ ಪರೀಕ್ಷಿಸುತ್ತವೆ.",
  "t5":"ಈ ಸಾಧನಗಳು ವಿನ್ಯಾಸ ಚಕ್ರದ ಭಾಗ: ವಿಚಾರಣೆ, ಆಲೋಚನೆಗಳ ಅಭಿವೃದ್ಧಿ, ಪರಿಹಾರ ನಿರ್ಮಾಣ, ಬಳಕೆದಾರರೊಂದಿಗೆ ಮೌಲ್ಯಮಾಪನ.",
  "q1.0":"ಫಲಕದಲ್ಲಿ: {A} mm² ವಿಸ್ತೀರ್ಣದ ರೇಖಾಚಿತ್ರವನ್ನು {h} mm ಎತ್ತಲಾಗಿದೆ. ಘನಫಲವನ್ನು cm³ ನಲ್ಲಿ ಮತ್ತು 1.24 g/cm³ ಸಾಂದ್ರತೆಯ ಪ್ಲಾಸ್ಟಿಕ್‌ನಲ್ಲಿ ದ್ರವ್ಯರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.1":"ಫಲಕದಲ್ಲಿ: {w} × {d} × {h} mm ಪೆಟ್ಟಿಗೆಯನ್ನು ಕಾರ್ಡ್ ಆಯತದಿಂದ ಜಾಲವಾಗಿ ಕತ್ತರಿಸಲಾಗುತ್ತದೆ. ಜಾಲಕ್ಕೆ ಎಷ್ಟು ಕಾರ್ಡ್, ಹಾಳೆಯ ಎಷ್ಟು ಶೇಕಡಾ ವ್ಯರ್ಥ?",
  "q1.2":"ಫಲಕದಲ್ಲಿ: {w} mm ಅಗಲ, {d} mm ಎತ್ತರ, {h} mm ಆಳದ ಭಾಗದ ಮುಂಭಾಗ, ಮೇಲಿನ, ಪಕ್ಕದ ನೋಟಗಳ ಅಳತೆ ಕೊಡಿ.",
  "q1.3":"ಫಲಕದಲ್ಲಿ: ಬೂದು {b} ಹಿನ್ನೆಲೆಯ ಮೇಲೆ ಬೂದು {f} ಅಕ್ಷರ, {ts} px. ಕಾಂಟ್ರಾಸ್ಟ್ ಅನುಪಾತ ಕಂಡುಹಿಡಿಯಿರಿ. ಉತ್ತೀರ್ಣವೇ?",
  "q1.4":"ಫಲಕದಲ್ಲಿ: {n} ಪರೀಕ್ಷಕರಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಒಂದು ದೋಷ {k}% ಸಾಧ್ಯತೆಯಲ್ಲಿ ಸಿಗುತ್ತದೆ. ಎಷ್ಟು ಶೇಕಡಾ ದೋಷಗಳು ಸಿಗುತ್ತವೆ?",
  "q2":"ಒಂದು ಹೆಸರಿನ ಪಟ್ಟಿ {w} × {d} mm ಆಯತವನ್ನು {h} mm ಎತ್ತಿದ್ದು. ಘನಫಲವನ್ನು cm³ ನಲ್ಲಿ ಮತ್ತು 1.2 g/cm³ ನಲ್ಲಿ ದ್ರವ್ಯರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{L} × {W} × {H} cm ಮುಚ್ಚಿದ ಪೆಟ್ಟಿಗೆಯ ಜಾಲಕ್ಕೆ (ಪಟ್ಟಿಗಳಿಲ್ಲದೆ) ಎಷ್ಟು ಕಾರ್ಡ್ ಬೇಕು?",
  "q4":"ಬೂದು {b} ಹಿನ್ನೆಲೆಯ ಮೇಲೆ ಬೂದು {f} ಅಕ್ಷರದ ಕಾಂಟ್ರಾಸ್ಟ್ ಅನುಪಾತ ಕಂಡುಹಿಡಿಯಿರಿ. ಅದು 4.5 : 1 ದಾಟುತ್ತದೆಯೇ?",
  "q5":"ಪ್ರತಿ ಪರೀಕ್ಷಕನಿಗೆ ದೋಷ {k}% ಸಾಧ್ಯತೆಯಲ್ಲಿ ಸಿಗುತ್ತದೆ. {n} ಪರೀಕ್ಷಕರು ಎಷ್ಟು ಶೇಕಡಾ ದೋಷ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ?",
  "s.front":"ಮುಂಭಾಗದ ನೋಟ: ಅಡ್ಡಛೇದ, {w} × {d} mm","s.top":"ಮೇಲಿನ ನೋಟ: {w} × {h} mm","s.side":"ಪಕ್ಕದ ನೋಟ: {h} × {d} mm"
 }
},
kw:{
  en:{law:["3d modelling","3d model","cad model","extrude","orthographic","laser-cut","persona","usability testing","user testing","digital design","user experience"],
    ex:{pot:["pen pot","pen holder","3d print"],box:["laser-cut","card box","net of a laser"],bracket:["shelf bracket","bracket"],canteen:["canteen app","canteen"],kiosk:["library kiosk","kiosk"],busapp:["bus app","bus-times app"]},
    ddw:["3d modelling","digital design","user experience"],usr:["user","tester"],grey:["grey","gray"],hgt:["mm tall","mm high"],wid:["mm wide","mm across"]},
  es:{law:["modelado 3d","modelo cad","extruir","vistas ortogonales","cortada con láser","persona de usuario","prueba de usabilidad","experiencia de usuario","diseño digital"],
    ex:{pot:["portalápices","bote de lápices"],box:["caja de cartulina","cortada con láser"],bracket:["escuadra","estante"],canteen:["comedor"],kiosk:["biblioteca"],busapp:["app de autobuses","horarios de autobús"]},
    ddw:["modelado 3d","extruir","vistas ortogonales","prueba de usabilidad","experiencia de usuario","persona de usuario","diseño digital"],usr:["usuario"],grey:["gris"],hgt:["mm de alto"]},
  hi:{law:["कैड","3डी मॉडल","लंबकोणीय दृश्य","उपयोगकर्ता व्यक्तित्व","वायरफ़्रेम","ढाँचा-चित्र","उपयोगिता परीक्षण","डिजिटल डिज़ाइन"],
    ex:{pot:["कलमदान"],box:["लेज़र-कट","लेज़र से कटा"],bracket:["ब्रैकेट"],canteen:["कैंटीन"],kiosk:["पुस्तकालय"],busapp:["बस ऐप","बस-समय"]},
    ddw:["कैड","3डी मॉडल","उपयोगकर्ता व्यक्तित्व","उपयोगिता परीक्षण","डिजिटल डिज़ाइन"],usr:["उपयोगकर्ता","परीक्षक"],grey:["धूसर"],hgt:["ऊँचा"]},
  te:{law:["కాడ్","3డి నమూనా","లంబ ప్రక్షేప","వినియోగ పరీక్ష","వ్యక్తిత్వం","చట్రపు చిత్రం","డిజిటల్ డిజైన్"],
    ex:{pot:["పెన్ స్టాండ్"],box:["లేజర్"],bracket:["బ్రాకెట్"],canteen:["క్యాంటీన్"],kiosk:["గ్రంథాలయ"],busapp:["బస్ యాప్"]},
    ddw:["కాడ్","3డి నమూనా","లంబ ప్రక్షేప","వినియోగ పరీక్ష","డిజిటల్ డిజైన్"],usr:["వినియోగదారు","పరీక్షకు"],grey:["బూడిద"],hgt:["ఎత్తు"]},
  ta:{law:["கணினி வடிவமைப்பு","முப்பரிமாண மாதிரி","செங்குத்துத் தோற்ற","பயனர் ஆளுமை","சட்ட வரைவு","பயன்பாட்டுச் சோதனை","இலக்க வடிவமைப்பு"],
    ex:{pot:["பேனா தாங்கி"],box:["அட்டைப் பெட்டி","ஒளிக்கற்றை"],bracket:["அலமாரித் தாங்கி"],canteen:["உணவக"],kiosk:["நூலகத் திரை"],busapp:["பேருந்து நேரச் செயலி"]},
    ddw:["கணினி வடிவமைப்பு முப்பரிமாண","முப்பரிமாண மாதிரி","பயனர் ஆளுமை","பயன்பாட்டுச் சோதனை","இலக்க வடிவமைப்பு"],usr:["பயனர்","சோதனையாளர்"],grey:["சாம்பல்"],hgt:["உயர"]},
  kn:{law:["ಕ್ಯಾಡ್","3ಡಿ ಮಾದರಿ","ಲಂಬ ನೋಟ","ಬಳಕೆದಾರ ವ್ಯಕ್ತಿತ್ವ","ಚೌಕಟ್ಟು ಚಿತ್ರ","ವೈರ್‌ಫ್ರೇಮ್","ಉಪಯುಕ್ತತೆ ಪರೀಕ್ಷೆ","ಡಿಜಿಟಲ್ ವಿನ್ಯಾಸ"],
    ex:{pot:["ಪೆನ್ ಸ್ಟ್ಯಾಂಡ್"],box:["ಲೇಸರ್"],bracket:["ಬ್ರಾಕೆಟ್"],canteen:["ಕ್ಯಾಂಟೀನ್"],kiosk:["ಗ್ರಂಥಾಲಯ"],busapp:["ಬಸ್ ಸಮಯ ಆ್ಯಪ್","ಬಸ್ ಆ್ಯಪ್"]},
    ddw:["ಕ್ಯಾಡ್","3ಡಿ ಮಾದರಿ","ಬಳಕೆದಾರ ವ್ಯಕ್ತಿತ್ವ","ಉಪಯುಕ್ತತೆ ಪರೀಕ್ಷೆ","ಡಿಜಿಟಲ್ ವಿನ್ಯಾಸ"],usr:["ಬಳಕೆದಾರ","ಪರೀಕ್ಷಕ"],grey:["ಬೂದು"],hgt:["ಎತ್ತರ"]}
}
});
})(window.TB);
