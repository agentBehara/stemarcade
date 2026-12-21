// Prism, Dispersion & Total Internal Reflection — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='prism', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const D2R=Math.PI/180, R2D=180/Math.PI;
const IDS=['glass','rainbow','fibre','diamond','sky'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'glass';
const COLS=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#3949ab','#8e24aa'];   // red → violet
// minimum deviation (degrees) of a prism of angle A for index n; null if the ray cannot leave the second face
const dmin=(n,A)=>{ const x=n*Math.sin(A*D2R/2); return x>=1?null:2*Math.asin(x)*R2D-A; };
// primary-rainbow angle (degrees from the antisolar point) for a drop of index n
const bow=n=>{ const c2=(n*n-1)/3; if(c2>=1||c2<=0) return null; const i=Math.acos(Math.sqrt(c2)), r=Math.asin(Math.sin(i)/n); return 180-(180+2*i*R2D-4*r*R2D); };
// sky example: the slider i is the angle from overhead, so the height above the horizon is h = 90° − i; air refraction (Bennett) in arc-minutes
const alt=r=>Math.max(0.5,90-r.i), refr=h=>1/Math.tan((h+7.31/(h+4.4))*D2R);
const A_RE=/(\d+(?:\.\d+)?)\s*(?:°|deg|degrees?|grados?|डिग्री|డిగ్రీ|டிகிரி|பாகை|ಡಿಗ್ರಿ)/g;
TB.topic({
id:ID, subj:'phy', ord:6.5, short:"n = sin((A + Dm)/2) ÷ sin(A/2)",
hint:[],
route:[{re:'(?<!rectangular |triangular |square |hexagonal |pentagonal )prism(?!at|át)|dispersion of (white |sun)?light|disperse|white light (splits|into)|minimum deviation|angle of (minimum )?deviation|(?<!un )prisma(?!t| rectangular| triangular| recto| hexagonal| de base)|descomposici[oó]n de la luz|dispersi[oó]n crom[aá]tica|desviaci[oó]n m[ií]nima', kw:'pb', s:22}],   // prism / dispersion words beat Snell (fibre, diamond, critical angle), Diffraction (rainbow) and Telescope (prismáticos)
formula:'n = sin((A + Dm)/2) ÷ sin(A/2) · sin C = 1/n',
params:{ n:{l:'p.n',u:'',min:1.3,max:2.5,step:0.01}, A:{l:'p.A',u:'°',min:10,max:80,step:1}, i:{l:'p.i',u:'°',min:0,max:89,step:1} },
examples:[
  {id:'glass',set:{n:1.52,A:60,i:45}},
  {id:'rainbow',set:{n:1.33,A:60,i:40}},
  {id:'fibre',set:{n:1.5,A:60,i:80}},
  {id:'diamond',set:{n:2.42,A:40,i:35}},
  {id:'sky',set:{n:1.52,A:60,i:89}}
],
calc(p){ const n=clamp(+p.n||1.5,1.01,3), A=clamp(+p.A||60,1,89), i=clamp(+p.i||0,0,89.9), C=Math.asin(1/n)*R2D, tir=i>=C;
  const rf=tir?null:Math.asin(clamp(n*Math.sin(i*D2R),0,1))*R2D, dn=0.035*(n-1), nr=n-dn/2, nv=n+dn/2;
  const Dm=dmin(n,A), Dr=dmin(nr,A), Dv=dmin(nv,A), br=bow(nr), bv=bow(nv);
  return {n,A,i,C,tir,rf,dn,nr,nv,Dm,Dr,Dv,sp:(Dr!=null&&Dv!=null)?Dv-Dr:null,thin:(n-1)*A,br,bv}; },
vals(p,r,ex){ if(idOf(ex)==='sky'){ const h=alt(r), R=refr(h); return [[tx('v.h'),fmt(h,1)+'°'],[tx('v.R'),fmt(R,1)+'′ = '+fmt(R/60,2)+'°'],[tx('v.min'),fmt(R/15,1)+' '+tx('u.min')]]; }
  return [[tx('v.C'),fmt(r.C,1)+'°'],[tx('v.i'),fmt(r.i,1)+'° → '+tx(r.tir?'c.tir':'c.out')],[tx('v.rf'),r.rf==null?'—':fmt(r.rf,1)+'°'],
  [tx('v.Dm'),r.Dm==null?tx('c.none'):fmt(r.Dm,1)+'°'],[tx('v.thin'),fmt(r.thin,1)+'°'],[tx('v.nrv'),fmt(r.nr,3)+' · '+fmt(r.nv,3)],[tx('v.sp'),r.sp==null?'—':fmt(r.sp,2)+'°'],
  [tx('v.bow'),r.br==null?'—':fmt(r.bv,1)+'° – '+fmt(r.br,1)+'°']]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), n=fmt(r.n,2), C=fmt(r.C,1), i=fmt(r.i,1), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(id==='sky'){ const h=alt(r), R=refr(h), v={h:fmt(h,1),R:fmt(R,1),Rd:fmt(R/60,2),min:fmt(R/15,1)};
    out.push(S('sky1',v)); out.push(S('sky2')); out.push(S('sky3',v)); out.push(S('sky4')); out.push(S('skyTry')); return out; }
  const g=(x,d)=>x==null?'':fmt(x,d), v={n,C,i,A:g(r.A),Dm:g(r.Dm,1),sp:g(r.sp,2),br:g(r.br,1),bv:g(r.bv,1)};
  out.push(S(id,v)+' '+S('index',v));
  if(id==='glass'||id==='rainbow'){
    out.push(S('bend'));
    if(id==='glass') out.push(r.Dm==null?S('trapped'):S('turn',v));
    else out.push(r.br==null?S('noBow'):S('bow',v));
    out.push(S('tryN')); return out; }
  out.push(S(id==='fibre'?'tirFibre':'tirDiamond'));
  out.push(S(r.tir?'crit':'critOut',v));
  out.push(S(id==='fibre'?'fibre2':'diamond2'));
  out.push(S(id==='fibre'?'tryFibre':'tryDiamond',v));
  return out; },
talk(p,r,ex){ const id=idOf(ex), a={n:fmt(r.n,2),C:fmt(r.C,1),i:fmt(r.i,1),rf:r.rf==null?'—':fmt(r.rf,1),A:fmt(r.A),Dm:r.Dm==null?'—':fmt(r.Dm,1),nr:fmt(r.nr,3),nv:fmt(r.nv,3),sp:r.sp==null?'—':fmt(r.sp,2),br:r.br==null?'—':fmt(r.br,1),bv:r.bv==null?'—':fmt(r.bv,1)};
  if(id==='sky'){ const h=alt(r), R=refr(h); return [tx('k1',{h:fmt(h,1),R:fmt(R,1),m:fmt(R/15,1)}),tx('k2'),tx('k3'),tx('k4'),tx('k5')]; }
  return [tx(r.tir?'t1t':'t1r',a),tx(r.Dm==null?'t2x':'t2',a),tx('t3'),tx(id==='rainbow'&&r.br==null?'t4.rainbowx':'t4.'+id,a)]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, grow=done?1:clamp((t%6)/2,0,1);
  sky(c,W,H);
  const ray=(pts,col,w)=>{ c.strokeStyle=col; c.lineWidth=w||3; c.beginPath(); pts.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke(); };
  const part=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  if(id==='sky'){   // sunrise: blue sky above, reddish near the horizon; the Sun is seen higher than it really is; stars twinkle
    const h=alt(r), R=refr(h), hy=420, ys=v=>hy-clamp(v,0,90)*3, low=clamp(1-h/30,0,1);
    const g=c.createLinearGradient(0,0,0,hy); g.addColorStop(0,'#0d47a1'); g.addColorStop(0.55,low>0.3?'#42a5f5':'#64b5f6'); g.addColorStop(1,`rgb(255,${Math.round(220-110*low)},${Math.round(160-110*low)})`);
    c.fillStyle=g; c.fillRect(0,0,W,hy);
    for(let k=0;k<14;k++){ const tw=done?0.8:0.45+0.55*Math.abs(Math.sin(t*(3+k%5)+k*1.3)); c.fillStyle='rgba(255,255,255,'+(tw*(0.35+0.65*(1-k/14)))+')'; const sx=40+((k*173)%880), sy=24+((k*59)%120), sz=1.5+tw*2; c.beginPath(); c.moveTo(sx,sy-sz*2); c.lineTo(sx+sz*0.6,sy); c.lineTo(sx,sy+sz*2); c.lineTo(sx-sz*0.6,sy); c.closePath(); c.fill(); }
    for(let k=1;k<=4;k++){ c.strokeStyle='rgba(255,255,255,'+(0.10+0.04*k)+')'; c.lineWidth=2; c.beginPath(); c.ellipse(480,hy+900,1100-k*0,900-k*55,0,Math.PI*1.08,Math.PI*1.92); c.stroke(); }
    c.fillStyle='#5d4037'; c.fillRect(0,hy,W,H-hy); c.fillStyle='#6d8f3f'; c.fillRect(0,hy,W,16);
    const sx=760, ya=ys(h), yr=Math.min(ys(h)+R/60*3*8,hy+40), ox=170, oy=hy-6;
    c.save(); c.beginPath(); c.rect(0,0,W,hy); c.clip(); c.strokeStyle='rgba(255,213,79,0.55)'; c.setLineDash([6,6]); c.lineWidth=2; c.beginPath(); c.arc(sx,yr,26,0,7); c.stroke(); c.setLineDash([]); c.restore();
    const gl=c.createRadialGradient(sx,ya,4,sx,ya,40); gl.addColorStop(0,low>0.3?'#ffcc80':'#fff59d'); gl.addColorStop(1,'rgba(255,152,0,0)'); c.fillStyle=gl; c.beginPath(); c.arc(sx,ya,40,0,7); c.fill();
    c.fillStyle=low>0.3?'#ff7043':'#ffd54f'; c.beginPath(); c.arc(sx,ya,22,0,7); c.fill();
    const f=done?1:clamp((t%6)/3,0,1), P=(u)=>{ const x=sx+(ox-sx)*u, y=yr+(oy-yr)*u-(yr-ya)*0.9*Math.sin(Math.PI*u*0.5)*(1-u)*2; return [x,y]; };
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let k=0;k<=30*f;k++){ const q=P(k/30); k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]); } c.stroke();
    c.strokeStyle='rgba(255,255,255,0.75)'; c.setLineDash([5,7]); c.lineWidth=2; c.beginPath(); c.moveTo(ox,oy); c.lineTo(sx,ya); c.stroke(); c.setLineDash([]);
    TB.person(c,ox,hy+2,0.7,'#263238');
    label(c,tx('c.app'),sx,clamp(ya-48,22,hy-20),THEME.ink,14); label(c,tx('c.real'),sx+120,clamp(yr,30,hy+26),THEME.muted,13); label(c,tx('c.x8'),sx-10,hy+60,THEME.muted,12);
    for(let k=0;k<5;k++){ const ph=((done?0.5:t*0.7)+k/5)%1, bx=330+k*70, by=hy-70-k*18; c.strokeStyle='rgba(144,202,249,'+(0.9*(1-ph))+')'; c.lineWidth=3; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+(k%2?-1:1)*30*ph,by-36*ph); c.stroke(); }
    label(c,tx('c.blue'),430,hy-150,'#bbdefb',13);
    readout(c,['h = '+fmt(h,1)+'°','R ≈ '+fmt(R,1)+'′ = '+fmt(R/60,2)+'°','t ≈ R ÷ 0.25° = '+fmt(R/15,1)+' '+tx('u.min')],14,12);
    return;
  }
  if(id==='glass'||id==='diamond'){
    // a prism of angle A (for the diamond: a gem facet of angle A), ray at minimum deviation, spectrum out
    const cx=290, base=400, h=250, hw=h*Math.tan(r.A*D2R/2), top=[cx,base-h], L=[cx-hw,base], Rr=[cx+hw,base];
    if(id==='diamond'){ c.fillStyle='rgba(178,235,242,0.55)'; c.beginPath(); c.moveTo(top[0],top[1]); c.lineTo(L[0],L[1]); c.lineTo(Rr[0],Rr[1]); c.closePath(); c.fill(); c.strokeStyle='#e0f7fa'; c.lineWidth=2; c.stroke();
      for(let k=0;k<6;k++){ const a=done?k:t*2+k; c.fillStyle='rgba(255,255,255,'+(0.4+0.5*Math.abs(Math.sin(a)))+')'; const sx=cx-60+k*24, sy=base-h*0.5+((k*37)%60); c.beginPath(); c.moveTo(sx,sy-8); c.lineTo(sx+3,sy); c.lineTo(sx,sy+8); c.lineTo(sx-3,sy); c.closePath(); c.fill(); } }
    else { c.fillStyle='rgba(144,202,249,0.35)'; c.beginPath(); c.moveTo(top[0],top[1]); c.lineTo(L[0],L[1]); c.lineTo(Rr[0],Rr[1]); c.closePath(); c.fill(); c.strokeStyle=THEME.vel; c.lineWidth=2; c.stroke(); c.fillStyle='#8d6e63'; c.fillRect(60,base,460,10); }
    // entry halfway up the left face; at minimum deviation the ray inside runs parallel to the base
    const P=part(top,L,0.5), Q=part(top,Rr,0.5), e=(r.Dm==null?r.A/2+25:(r.A+r.Dm)/2)*D2R, inDir=r.A*D2R/2-e;
    const S=[P[0]-260*Math.cos(inDir),P[1]-260*Math.sin(inDir)];
    ray([S,part(S,P,clamp(grow*2,0,1))],'#fafafa',4);
    if(grow>0.5){ const g2=clamp((grow-0.5)*4,0,1);
      ray([P,part(P,Q,g2)],'#fafafa',3);
      if(g2>=1){ if(r.Dm!=null){ const spv=Math.max(r.sp||0,6);   // red (k = 0) deviates least, violet most; small spreads drawn at 6° so they can be seen
          COLS.forEach((cc,k)=>{ const d=inDir+(r.Dm+(k/6-0.5)*spv)*D2R; const len=Math.min(320,(585-Q[0])/Math.max(Math.cos(d),0.1)); ray([Q,[Q[0]+len*Math.cos(d),Q[1]+len*Math.sin(d)]],cc,3); }); }
        else { const B2=[cx+hw*0.3,base]; ray([Q,B2],'#fafafa',3); ray([B2,[B2[0]+30,base+110]],'#fafafa',3); label(c,tx('c.tir'),Q[0]+70,Q[1]-24,THEME.force,13); } } }
    label(c,'A = '+fmt(r.A)+'°',cx,top[1]-18,THEME.gold,14);
    label(c,r.Dm==null?tx('c.none'):'Dm = '+fmt(r.Dm,1)+'°',cx,base+38,THEME.vel,15);
  }
  else if(id==='rainbow'){
    // sun behind the viewer, a raindrop splitting light; a rainbow arc at the bow angle
    const ox=300, oy=520; if(r.br!=null){ COLS.forEach((cc,k)=>{ const ang=r.br+(r.bv-r.br)*k/6, R=clamp(ang*7.2,120,420); c.strokeStyle=cc; c.globalAlpha=0.55; c.lineWidth=7; c.beginPath(); c.arc(ox,oy,R,Math.PI,2*Math.PI); c.stroke(); }); c.globalAlpha=1; }
    c.fillStyle='#ffca28'; c.beginPath(); c.arc(60,70,30,0,7); c.fill();
    const dx=560-160, dy=260, R=70; c.fillStyle='rgba(144,202,249,0.45)'; c.beginPath(); c.arc(dx,dy,R,0,7); c.fill(); c.strokeStyle=THEME.vel; c.lineWidth=2; c.stroke();
    const e=[dx-R*0.6,dy-R*0.8], b=[dx+R*0.95,dy+R*0.3], x2=[dx-R*0.5,dy+R*0.86];
    ray([[60,dy-R*0.8-70],part([60,dy-R*0.8-70],e,clamp(grow*2,0,1))],'#fafafa',4);
    if(grow>0.5){ const g2=clamp((grow-0.5)*3,0,1); COLS.forEach((cc,k)=>{ const bb=[b[0],b[1]+k*3], xx=[x2[0]+k*4,x2[1]]; ray([e,part(e,bb,g2)],cc,2); if(g2>=1){ ray([bb,xx],cc,2); ray([xx,[xx[0]-200,xx[1]+60-k*10]],cc,2.5); } }); }
    label(c,r.br==null?tx('c.nobow'):tx('c.bow')+' ≈ '+fmt(r.br,1)+'°',300,470,THEME.gold,14);
  }
  else {
    // optical fibre: a ray bouncing along the core at angle i to the wall's normal; it escapes if i < C
    const y1=260, y2=300, x0=70, x1=520; c.fillStyle='rgba(255,183,77,0.25)'; c.fillRect(x0,y1-16,x1-x0,y2-y1+32); c.fillStyle='rgba(144,202,249,0.45)'; c.fillRect(x0,y1,x1-x0,y2-y1);
    c.fillStyle='#455a64'; rr(c,20,y1-10,44,120,8); c.fill(); rr(c,x1,y1-10,60,120,8); c.fill(); label(c,'📶',x1+30,y1-34,ink,18);
    const g=Math.max(1,90-r.i)*D2R; let x=x0, y=(y1+y2)/2, down=true, leak=null; const pts=[[x,y]];
    for(let k=0;k<80;k++){ const ty=down?y2:y1, dx=Math.abs(ty-y)/Math.tan(g); if(x+dx>=x1){ pts.push([x1,y+(ty-y)*(x1-x)/dx]); break; } x+=dx; y=ty; pts.push([x,y]); if(!r.tir){ leak=[x,y]; break; } down=!down; }
    const nseg=Math.max(2,Math.round(pts.length*grow)); ray(pts.slice(0,nseg),THEME.gold,3);
    if(leak&&grow>0.6){ const ra=(r.rf==null?60:r.rf)*D2R, sy=leak[1]>=y2?1:-1; ray([leak,[leak[0]+90*Math.sin(ra),leak[1]+sy*90*Math.cos(ra)]],THEME.force,3); label(c,tx('c.leak'),leak[0]+40,leak[1]+sy*120,THEME.force,13); }
    if(!done){ const s=(t*0.5)%1, k=Math.floor(s*(pts.length-1)), f=s*(pts.length-1)-k, a=pts[k], b=pts[Math.min(k+1,pts.length-1)]; c.fillStyle='#fff'; c.beginPath(); c.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,5,0,7); c.fill(); }
    label(c,'i = '+fmt(r.i)+'°',200,y2+80,THEME.gold,14); label(c,tx('c.core')+' n = '+fmt(r.n,2),300,y1-50,THEME.vel,14);
  }
  label(c,tx('c.ex.'+id),290,40,ink,15);
  // right panel: a ray inside the denser medium meeting the surface at angle i; critical angle C marked
  const px=760, py=330, L=140; c.fillStyle=THEME.panel; rr(c,600,108,340,420,12); c.fill();
  c.fillStyle='rgba(144,202,249,0.25)'; c.fillRect(612,py,316,186);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(612,py); c.lineTo(928,py); c.stroke();
  c.save(); c.setLineDash([5,5]); c.beginPath(); c.moveTo(px,py-150); c.lineTo(px,py+170); c.stroke();
  c.strokeStyle=THEME.fric; [-1,1].forEach(s=>{ c.beginPath(); c.moveTo(px,py); c.lineTo(px+s*L*Math.sin(r.C*D2R),py+L*Math.cos(r.C*D2R)); c.stroke(); }); c.restore();
  const ia=r.i*D2R, S=[px-L*Math.sin(ia),py+L*Math.cos(ia)]; ray([S,[px,py]],THEME.gold,3);
  const pulse=done?1:0.55+0.45*Math.sin(t*3);
  if(r.tir){ c.globalAlpha=pulse; ray([[px,py],[px+L*Math.sin(ia),py+L*Math.cos(ia)]],THEME.gold,3); c.globalAlpha=1; label(c,tx('c.tir'),px,py-60,THEME.force,14); }
  else { const ra=r.rf*D2R; c.globalAlpha=pulse; ray([[px,py],[px+L*Math.sin(ra),py-L*Math.cos(ra)]],THEME.gold,3); c.globalAlpha=0.35; ray([[px,py],[px+L*Math.sin(ia),py+L*Math.cos(ia)]],THEME.gold,2); c.globalAlpha=1;
    label(c,'r = '+fmt(r.rf,1)+'°',px+70,py-110,THEME.gold,13); }
  label(c,tx('c.air'),640,py-24,THEME.muted,12,'left'); label(c,tx('c.inside')+' (n = '+fmt(r.n,2)+')',640,py+24,THEME.muted,12,'left');
  label(c,'i = '+fmt(r.i,1)+'°',px-80,py+120,THEME.gold,13); label(c,'C = '+fmt(r.C,1)+'°',px+86,py+150,THEME.fric,13);
  readout(c,['sin C = 1 ÷ n → C = '+fmt(r.C,1)+'°',r.Dm==null?'Dm: —':'Dm = 2 sin⁻¹(n sin(A/2)) − A = '+fmt(r.Dm,1)+'°'],600,12);
},
problems(p,r,ex){
  const sh=alt(r), sR=refr(sh);
  const cur=idOf(ex)==='sky'?{from:true,q:tx('q1s',{h:fmt(sh,1),R:fmt(sR,1)}),steps:[tx('s1s',{R:fmt(sR,1),d:fmt(sR/60,3)}),`t = ${fmt(sR/60,3)}° ÷ 0.25° = ${fmt(sR/15,1)}`],ans:'t ≈ '+fmt(sR/15,1)+' '+tx('u.min')}:{from:true,q:tx('q1',{n:fmt(r.n,2),A:fmt(r.A)}),steps:['sin C = 1 ÷ n = 1 ÷ '+fmt(r.n,2)+' → C = '+fmt(r.C,1)+'°',
    r.Dm==null?tx('s1x',{x:fmt(r.n*Math.sin(r.A*D2R/2),3)}):`Dm = 2 sin⁻¹(${fmt(r.n,2)} × sin ${fmt(r.A/2,1)}°) − ${fmt(r.A)}°`],ans:'C = '+fmt(r.C,1)+'° · Dm = '+(r.Dm==null?'—':fmt(r.Dm,1)+'°')};
  const D2=pick([30,38,40,46]), n2=Math.sin((60+D2)/2*D2R)/Math.sin(30*D2R);
  const q2={q:tx('q2',{D:D2}),steps:['n = sin((A + Dm)/2) ÷ sin(A/2)',`n = sin(${(60+D2)/2}°) ÷ sin 30°`],ans:'n = '+fmt(n2,3)};
  const n3=pick([1.33,1.5,1.6,2.42]), q3={q:tx('q3',{n:n3}),steps:['sin C = 1 ÷ n',`C = sin⁻¹(1 ÷ ${n3})`],ans:'C = '+fmt(Math.asin(1/n3)*R2D,1)+'°'};
  const A4=pick([4,5,6]), n4=pick([1.5,1.6]), q4={q:tx('q4',{A:A4,n:n4}),steps:['δ = (n − 1) A',`δ = (${n4} − 1) × ${A4}°`],ans:'δ = '+fmt((n4-1)*A4,2)+'°'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW||{}, near=(list,at,span)=>(list||[]).some(w=>{ const j=q.lastIndexOf(w,at); return j>=0&&at-j<=span; });
  // refractive index: "n = 1.5", "index 1.5", a bare 1.0–3.0 number, or a material word
  let nv=null; const nm=q.match(/(?:^|[^a-z])n\s*=\s*(\d(?:\.\d+)?)/)||q.match(/(?:index|índice|अपवर्तनांक|గుణకం|எண்|ಸೂಚ್ಯಂಕ)\D{0,12}?(\d\.\d+)/);
  if(nm) nv=+nm[1]; else { const b=nums.find(n=>!n.kind&&n.v>1&&n.v<3&&String(n.v).includes('.')); if(b) nv=b.v; }
  if(nv){ nums.forEach(n=>{ if(n.v===nv) n.kind='used'; }); setP('n',nv,'n = '+fmt(nv,2)); }
  else { const m=[['dia',2.42],['wat',1.33],['gla',1.52]].find(([g])=>x.has(q,K[g]||[])); if(m) setP('n',m[1],'n = '+m[1]); }
  // angles: prism angle (after a prism-angle word), minimum deviation (after a deviation word), otherwise the angle of incidence
  let A=null, D=null; for(const m of q.matchAll(A_RE)){ const v=+m[1], at=m.index; nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
    if(near(K.dm,at,30)) D=v; else if(near(K.pa,at,30)||(id0(x)==='glass'&&A==null&&!near(K.inc,at,30))) { A=v; setP('A',v,'A = '+fmt(v)+'°'); } else setP('i',v,'i = '+fmt(v)+'°'); }
  if(D!=null){ const AA=A!=null?A:(+x.p.A||60), n=Math.sin((AA+D)/2*D2R)/Math.sin(AA/2*D2R); if(isFinite(n)&&n>1) setP('n',n,'Dm = '+fmt(D)+'° → n = '+fmt(n,3)); }
  if(id0(x)==='sky'){ const m=q.match(/(\d+(?:\.\d+)?)\s*(?:°|deg|degrees?|grados?|डिग्री|డిగ్రీ|டிகிரி|பாகை|ಡಿಗ್ರಿ)/); if(m){ const v=clamp(+m[1],1,90); setP('i',90-v,tx('und.alt',{h:fmt(v)})); } }
  function id0(x){ return x.ex&&x.ex.id; }
},
tests:[
  ["en","why do stars twinkle and why do we see the sun 2 minutes before sunrise? sun 1° above the horizon","sky",{"i":89}],
  ["es","¿por qué titilan las estrellas y por qué el cielo es azul? Sol a 10° sobre el horizonte","sky",{"i":80}],
  ["hi","तारे क्यों टिमटिमाते हैं, सूर्योदय से पहले सूर्य, क्षितिज से 5 डिग्री ऊपर","sky",{"i":85}],
  ["te","నక్షత్రాలు ఎందుకు మిణుకుమంటాయి, సూర్యోదయానికి ముందే సూర్యుడు, క్షితిజం నుండి 5 డిగ్రీలు","sky",{"i":85}],
  ["ta","விண்மீன்கள் ஏன் மின்னுகின்றன, சூரிய உதயத்திற்கு முன்பே சூரியன், அடிவானத்திலிருந்து 5 டிகிரி","sky",{"i":85}],
  ["kn","ನಕ್ಷತ್ರಗಳು ಏಕೆ ಮಿನುಗುತ್ತವೆ, ಸೂರ್ಯೋದಯಕ್ಕೆ ಮೊದಲೇ ಸೂರ್ಯ, ದಿಗಂತದಿಂದ 5 ಡಿಗ್ರಿ","sky",{"i":85}],
  ["en","glass prism in the school lab: prism angle 60°, n = 1.52, white light splits into a spectrum","glass",{"A":60,"n":1.52}],
  ["en","rainbow after rain: dispersion of sunlight in a raindrop, n = 1.33","rainbow",{"n":1.33}],
  ["en","optical fibre internet: total internal reflection as in a prism, core n = 1.5, ray at 80°","fibre",{"n":1.5,"i":80}],
  ["en","why does a diamond ring sparkle? dispersion of light and total internal reflection, n = 2.42, light inside at 35°","diamond",{"n":2.42,"i":35}],
  ["en","glass prism of angle 60° gives minimum deviation 30°: find the refractive index","glass",{"A":60,"n":1.4142}],
  ["es","prisma de vidrio en el laboratorio escolar: ángulo del prisma 60°, n = 1.52","glass",{"A":60,"n":1.52}],
  ["es","arcoíris: descomposición de la luz en una gota de lluvia","rainbow",{}],
  ["hi","प्रिज्म से वर्ण विक्षेपण: हीरे के फलक, n = 2.42","diamond",{"n":2.42}],
  ["te","పట్టకం: ఆప్టికల్ ఫైబర్ ఇంటర్నెట్‌లో సంపూర్ణ అంతర పరావర్తనం, 80 డిగ్రీ","fibre",{"i":80}],
  ["ta","முப்பட்டகத்தில் நிறப்பிரிகை: வானவில், மழைத்துளி","rainbow",{}],
  ["kn","ಪಟ್ಟಕ: ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಗಾಜಿನ ಪಟ್ಟಕ, ಪಟ್ಟಕದ ಕೋನ 60 ಡಿಗ್ರಿ","glass",{"A":60}]
],
i18n:{
 en:{
  "sw.sky1":"The Sun is {h}° above the horizon (the line where land meets sky).","sw.sky2":"Light <b>bends</b> when it passes from thin air into thicker air lower down. So we see the Sun a little higher than it really is.","sw.sky3":"Here it looks {R}′ higher (′ means minutes of angle; 60′ = 1°), which is {Rd}°. The sky turns 0.25° each minute, so near the horizon we see the Sun about <b>{min} min</b> before it really rises.","sw.sky4":"Air also scatters blue light more than red: that is why the sky is blue and sunsets are red.","sw.skyTry":"Try it: move the angle slider down (Sun higher in the sky) and watch the lift \"R\" shrink.","sw.glass":"White light shines into a glass prism (a triangle of glass with a {A}° corner).","sw.rainbow":"Sunlight shines into raindrops after rain.","sw.fibre":"Light travels along a thin glass optical fibre that carries internet data.","sw.diamond":"Light enters a cut diamond.","sw.index":"The material's <b>refractive index</b> is {n}: it says how much it slows and bends light (air is 1).","sw.bend":"Light <b>bends</b> when it enters or leaves the material. Violet bends a little more than red, so white light <b>spreads into colours</b>.","sw.trapped":"With these numbers the light cannot get out of the second face: it is trapped and reflected inside.","sw.turn":"The light turns by about <b>{Dm}°</b>, and the colours fan out by {sp}°, red to violet.","sw.noBow":"With this index a drop cannot make a rainbow. Water's 1.33 gives a bow at about 42°.","sw.bow":"Each drop bends the light, bounces it off its back, and bends it again. Red comes out at about <b>{br}°</b> and violet at {bv}°, so red is on the outside of the bow.","sw.tryN":"Try it: raise the refractive index slider and watch the coloured fan get wider.","sw.tirFibre":"Going from the glass back into air, light that hits the surface too slantwise cannot get out: it bounces back inside. This is <b>total internal reflection</b>. The limit is the <b>critical angle</b>.","sw.tirDiamond":"Going from the diamond back into air, light that hits the surface too slantwise cannot get out: it bounces back inside. This is <b>total internal reflection</b>. The limit is the <b>critical angle</b>.","sw.crit":"For index {n} the critical angle is <b>{C}°</b>. Light inside meets the surface at {i}°, more than {C}°, so it is <b>totally reflected</b>: none escapes.","sw.critOut":"For index {n} the critical angle is <b>{C}°</b>. Light inside meets the surface at {i}°, less than {C}°, so <b>part of it escapes</b> into the air.","sw.fibre2":"Bouncing again and again, the light carries data for kilometres along the fibre.","sw.diamond2":"A diamond's index is high, so its critical angle is small. Light bounces around inside and comes out of the top: the sparkle.","sw.tryFibre":"Try it: lower the angle slider below {C}° and watch the \"light escapes\" label appear.","sw.tryDiamond":"Try it: lower the angle slider below {C}° and watch the light get out instead of being reflected.",
  "name":"Prism, Dispersion & Total Internal Reflection",
  "ex.sky":"🌅 Sunrise, twinkling stars and blue sky","u.min":"min","v.h":"height above the horizon h","v.R":"lift by air refraction","v.min":"Sun seen earlier by","k1":"Light from the Sun at {h}° above the horizon bends as it enters denser air lower down, so the Sun looks {R}′ higher than it is. The sky turns 0.25° a minute, so near the horizon we see the Sun about {m} min early (and after sunset), about 2 minutes in all at each end.","k2":"Stars twinkle: their light passes through moving layers of air of different temperature and density, so it bends a little this way and that, and the brightness flickers. Planets are closer and look like small discs, so they hardly twinkle.","k3":"Scattering: tiny air molecules scatter blue light much more than red, so the sky looks blue. At sunrise and sunset sunlight crosses much more air, the blue is scattered away and the Sun looks red. A beam in a dusty or smoky room shows the Tyndall effect. Without air the sky would look black, as astronauts see it.","k4":"Colours of objects: a green leaf reflects green and absorbs the other colours; a red filter lets red pass and absorbs the rest. Under red light only, a green leaf looks almost black.","k5":"Ask: why are danger signals and brake lights red? (Red light is scattered least, so it is seen from far through fog and smoke.)","q1s":"On the board: the Sun is {h}° above the horizon and air refraction lifts it by about {R}′. The sky turns 0.25° each minute. About how many minutes earlier do we see the Sun because of refraction?","s1s":"1′ = 1/60°, so {R}′ = {d}°","und.alt":"height above the horizon {h}°","c.app":"Sun we see","c.real":"real Sun","c.x8":"shift drawn 8× larger","c.blue":"blue scattered most",
  "fsub":"a prism of angle A gives minimum deviation Dm with n = sin((A + Dm)/2)/sin(A/2); violet has a slightly larger n than red, so white light spreads (dispersion); inside glass, light meeting the surface beyond the critical angle C (sin C = 1/n) is totally reflected",
  "idea":"Light slows down in glass, and violet slows a little more than red. So a prism bends each colour by a different amount and white light fans out into a spectrum. Going from glass to air, a ray that hits the surface too steeply cannot get out at all: it is totally reflected. Fibres and diamonds use this trick.",
  "p.n":"refractive index n","p.A":"prism angle A","p.i":"angle at which light inside meets the surface i",
  "ex.glass":"🔺 Glass prism spectrum (school lab)","ex.rainbow":"🌈 Rainbow after rain","ex.fibre":"🌐 Optical fibre internet","ex.diamond":"💎 Diamond sparkle",
  "v.C":"critical angle C","v.i":"light inside meets the surface at","v.rf":"angle of the ray that leaves","v.Dm":"minimum deviation Dm","v.thin":"thin-prism deviation (n − 1)A","v.nrv":"n for red · violet","v.sp":"angle between red and violet","v.bow":"rainbow angle for violet – red (water drop)",
  "c.tir":"totally reflected","c.out":"partly leaves","c.none":"no ray leaves (n sin(A/2) > 1)",
  "t1t":"sin C = 1/n = 1/{n}, so C = {C}°. Light inside meeting the surface at {i}° is beyond C: it is totally reflected and none escapes.",
  "t1r":"sin C = 1/n = 1/{n}, so C = {C}°. At {i}°, less than C, part of the light leaves the surface, bent to {rf}°.",
  "t2":"A prism of angle {A}° with n = {n} deviates light by Dm = {Dm}° at minimum. Violet (n ≈ {nv}) bends more than red (n ≈ {nr}), so the colours fan out by {sp}°.",
  "t2x":"With A = {A}° and n = {n}, n sin(A/2) > 1: light cannot leave the second face and is totally reflected inside.",
  "t3":"Ask: why does a diamond sparkle with colours more than glass cut in the same shape? (Bigger n: smaller critical angle and more dispersion.)",
  "t4.glass":"Newton passed sunlight through a glass prism and saw red to violet; a second prism turned the colours back into white. A 45° glass prism is also used to reflect light totally in binoculars and periscopes.",
  "t4.rainbow":"Each raindrop refracts sunlight, reflects it off its back and refracts it again. Violet comes out near {bv}° and red near {br}° from the point opposite the Sun, so the bow is red outside. Stand with the Sun behind you to see it.",
  "t4.rainbowx":"With n = {n} a drop cannot make a primary rainbow. Water's n = 1.33 gives the bow at about 42°.",
  "t4.fibre":"In an optical fibre the light hits the wall at more than C ({C}° here), so it is reflected again and again and travels kilometres with little loss, carrying internet data as pulses of light.",
  "t4.diamond":"Diamond's large n = 2.42 gives a critical angle of only about 24°, so light entering the top is totally reflected inside several times and comes back out the top, split into colours: the sparkle.",
  "q1":"On the board: a prism of angle {A}° is made of material with n = {n}. Find the critical angle and the angle of minimum deviation.",
  "q2":"A prism of angle 60° gives a minimum deviation of {D}°. Find the refractive index of the glass.",
  "q3":"Find the critical angle for light going from a material of n = {n} into air.",
  "q4":"A thin prism of angle {A}° is made of glass with n = {n}. Find the deviation it produces.",
  "s1x":"n sin(A/2) = {x} > 1: no ray leaves the second face",
  "c.bow":"rainbow","c.nobow":"no rainbow for this n","c.leak":"light escapes","c.core":"core","c.air":"air","c.inside":"inside",
  "c.ex.glass":"glass prism","c.ex.rainbow":"raindrop and rainbow","c.ex.fibre":"optical fibre","c.ex.diamond":"diamond"
 },
 es:{
  "sw.sky1":"El Sol está a {h}° sobre el horizonte (la línea donde la tierra se junta con el cielo).","sw.sky2":"La luz <b>se desvía</b> al pasar del aire fino de arriba al aire más denso de abajo. Por eso vemos el Sol un poco más alto de lo que realmente está.","sw.sky3":"Aquí se ve {R}′ más alto (′ son minutos de ángulo; 60′ = 1°), es decir, {Rd}°. El cielo gira 0,25° cada minuto, así que cerca del horizonte vemos el Sol unos <b>{min} min</b> antes de que salga de verdad.","sw.sky4":"El aire también dispersa la luz azul más que la roja: por eso el cielo es azul y los atardeceres son rojos.","sw.skyTry":"Pruébalo: baja el control del ángulo (el Sol más alto en el cielo) y mira cómo se encoge la elevación \"R\".","sw.glass":"Una luz blanca entra en un prisma de vidrio (un triángulo de vidrio con una esquina de {A}°).","sw.rainbow":"La luz del Sol entra en las gotas de lluvia después de llover.","sw.fibre":"La luz viaja por una fibra óptica de vidrio fina que lleva datos de internet.","sw.diamond":"La luz entra en un diamante tallado.","sw.index":"El <b>índice de refracción</b> del material es {n}: dice cuánto frena y desvía la luz (el aire tiene 1).","sw.bend":"La luz <b>se desvía</b> al entrar en el material o al salir de él. El violeta se desvía un poco más que el rojo, así que la luz blanca <b>se separa en colores</b>.","sw.trapped":"Con estos números la luz no puede salir por la segunda cara: queda atrapada y se refleja dentro.","sw.turn":"La luz gira unos <b>{Dm}°</b> y los colores se abren en abanico {sp}°, del rojo al violeta.","sw.noBow":"Con este índice una gota no puede formar un arcoíris. El 1,33 del agua da un arco a unos 42°.","sw.bow":"Cada gota desvía la luz, la refleja en su parte de atrás y la vuelve a desviar. El rojo sale a unos <b>{br}°</b> y el violeta a {bv}°, así que el rojo queda por fuera del arco.","sw.tryN":"Pruébalo: sube el control del índice de refracción y mira cómo se ensancha el abanico de colores.","sw.tirFibre":"Al pasar del vidrio otra vez al aire, la luz que llega a la superficie demasiado inclinada no puede salir: rebota hacia dentro. Esto es la <b>reflexión total interna</b>. El límite es el <b>ángulo crítico</b>.","sw.tirDiamond":"Al pasar del diamante otra vez al aire, la luz que llega a la superficie demasiado inclinada no puede salir: rebota hacia dentro. Esto es la <b>reflexión total interna</b>. El límite es el <b>ángulo crítico</b>.","sw.crit":"Para un índice de {n} el ángulo crítico es <b>{C}°</b>. La luz de dentro llega a la superficie a {i}°, más que {C}°, así que se <b>refleja totalmente</b>: no escapa nada.","sw.critOut":"Para un índice de {n} el ángulo crítico es <b>{C}°</b>. La luz de dentro llega a la superficie a {i}°, menos que {C}°, así que <b>parte de ella escapa</b> al aire.","sw.fibre2":"Rebotando una y otra vez, la luz lleva datos a lo largo de kilómetros de fibra.","sw.diamond2":"El índice del diamante es alto, así que su ángulo crítico es pequeño. La luz rebota por dentro y sale por arriba: ese es el brillo.","sw.tryFibre":"Pruébalo: baja el control del ángulo por debajo de {C}° y mira cómo aparece la etiqueta \"la luz se escapa\".","sw.tryDiamond":"Pruébalo: baja el control del ángulo por debajo de {C}° y mira cómo la luz sale en vez de reflejarse.",
  "name":"Prisma, dispersión y reflexión total interna",
  "ex.sky":"🌅 Amanecer, estrellas que titilan y cielo azul","u.min":"minutos","v.h":"altura sobre el horizonte h","v.R":"elevación por refracción del aire","v.min":"el Sol se ve antes por","k1":"La luz del Sol a {h}° sobre el horizonte se desvía al entrar en el aire más denso de abajo, así que el Sol parece {R}′ más alto de lo que está. El cielo gira 0,25° por minuto, así que cerca del horizonte vemos el Sol unos {m} min antes (y después del ocaso), unos 2 minutos en cada extremo.","k2":"Las estrellas titilan: su luz cruza capas de aire en movimiento, de distinta temperatura y densidad, se desvía un poco hacia un lado y otro y el brillo parpadea. Los planetas están más cerca y se ven como discos pequeños, por eso casi no titilan.","k3":"Dispersión: las moléculas de aire dispersan mucho más la luz azul que la roja, por eso el cielo es azul. Al amanecer y al atardecer la luz cruza mucho más aire, el azul se pierde y el Sol se ve rojo. Un haz de luz en un cuarto con polvo o humo muestra el efecto Tyndall. Sin aire el cielo se vería negro, como lo ven los astronautas.","k4":"Colores de los objetos: una hoja verde refleja el verde y absorbe los demás colores; un filtro rojo deja pasar el rojo y absorbe el resto. Bajo luz solo roja, una hoja verde se ve casi negra.","k5":"Pregunta: ¿por qué las señales de peligro y las luces de freno son rojas? (La luz roja es la que menos se dispersa, así que se ve de lejos con niebla y humo.)","q1s":"En la pizarra: el Sol está a {h}° sobre el horizonte y la refracción del aire lo eleva unos {R}′. El cielo gira 0,25° cada minuto. ¿Unos cuántos minutos antes vemos el Sol por la refracción?","s1s":"1′ = 1/60°, así que {R}′ = {d}°","und.alt":"altura sobre el horizonte {h}°","c.app":"Sol que vemos","c.real":"Sol real","c.x8":"desvío dibujado 8 veces mayor","c.blue":"el azul se dispersa más",
  "fsub":"un prisma de ángulo A da una desviación mínima Dm con n = sen((A + Dm)/2)/sen(A/2); el violeta tiene un n algo mayor que el rojo, así que la luz blanca se abre (dispersión); dentro del vidrio, la luz que llega a la superficie con más del ángulo crítico C (sen C = 1/n) se refleja totalmente",
  "idea":"La luz va más lenta en el vidrio, y el violeta un poco más lento que el rojo. Por eso un prisma desvía cada color de forma distinta y la luz blanca se abre en un espectro. Al pasar del vidrio al aire, un rayo que llega muy inclinado no puede salir: se refleja totalmente. Las fibras y los diamantes usan este truco.",
  "p.n":"índice de refracción n","p.A":"ángulo del prisma A","p.i":"ángulo con que la luz interior llega a la superficie i",
  "ex.glass":"🔺 Espectro con un prisma de vidrio (laboratorio escolar)","ex.rainbow":"🌈 Arcoíris tras la lluvia","ex.fibre":"🌐 Internet por fibra óptica","ex.diamond":"💎 Brillo del diamante",
  "v.C":"ángulo crítico C","v.i":"la luz interior llega a la superficie con","v.rf":"ángulo del rayo que sale","v.Dm":"desviación mínima Dm","v.thin":"desviación de prisma delgado (n − 1)A","v.nrv":"n del rojo · violeta","v.sp":"ángulo entre rojo y violeta","v.bow":"ángulo del arcoíris violeta – rojo (gota de agua)",
  "c.tir":"reflexión total","c.out":"sale en parte","c.none":"no sale ningún rayo (n sen(A/2) > 1)",
  "t1t":"sen C = 1/n = 1/{n}, así que C = {C}°. La luz interior que llega a la superficie con {i}° supera C: se refleja totalmente y nada sale.",
  "t1r":"sen C = 1/n = 1/{n}, así que C = {C}°. Con {i}°, menos que C, parte de la luz sale por la superficie, desviada a {rf}°.",
  "t2":"Un prisma de {A}° con n = {n} desvía la luz Dm = {Dm}° como mínimo. El violeta (n ≈ {nv}) se desvía más que el rojo (n ≈ {nr}), así que los colores se abren {sp}°.",
  "t2x":"Con A = {A}° y n = {n}, n sen(A/2) > 1: la luz no puede salir por la segunda cara y se refleja totalmente dentro.",
  "t3":"Pregunta: ¿por qué un diamante brilla con más colores que un vidrio tallado igual? (Mayor n: ángulo crítico menor y más dispersión.)",
  "t4.glass":"Newton hizo pasar luz solar por un prisma de vidrio y vio del rojo al violeta; un segundo prisma volvió a juntar los colores en blanco. Un prisma de vidrio de 45° también refleja la luz totalmente en prismáticos y periscopios.",
  "t4.rainbow":"Cada gota refracta la luz del Sol, la refleja en su parte trasera y la refracta otra vez. El violeta sale cerca de {bv}° y el rojo cerca de {br}° del punto opuesto al Sol, por eso el arco es rojo por fuera. Ponte de espaldas al Sol para verlo.",
  "t4.rainbowx":"Con n = {n} una gota no puede formar un arcoíris primario. El agua, con n = 1,33, lo forma a unos 42°.",
  "t4.fibre":"En una fibra óptica la luz llega a la pared con más de C (aquí {C}°), así que se refleja una y otra vez y recorre kilómetros con poca pérdida, llevando los datos de internet como pulsos de luz.",
  "t4.diamond":"El gran n = 2,42 del diamante da un ángulo crítico de solo unos 24°, así que la luz que entra por arriba se refleja totalmente varias veces y vuelve a salir por arriba separada en colores: el brillo.",
  "q1":"En la pizarra: un prisma de {A}° es de un material con n = {n}. Halla el ángulo crítico y el ángulo de desviación mínima.",
  "q2":"Un prisma de 60° da una desviación mínima de {D}°. Halla el índice de refracción del vidrio.",
  "q3":"Halla el ángulo crítico para la luz que pasa de un material de n = {n} al aire.",
  "q4":"Un prisma delgado de {A}° es de vidrio con n = {n}. Halla la desviación que produce.",
  "s1x":"n sen(A/2) = {x} > 1: ningún rayo sale por la segunda cara",
  "c.bow":"arcoíris","c.nobow":"sin arcoíris para este n","c.leak":"la luz se escapa","c.core":"núcleo","c.air":"aire","c.inside":"dentro",
  "c.ex.glass":"prisma de vidrio","c.ex.rainbow":"gota de lluvia y arcoíris","c.ex.fibre":"fibra óptica","c.ex.diamond":"diamante"
 },
 hi:{
  "sw.sky1":"सूर्य क्षितिज (जहाँ ज़मीन और आसमान मिलते दिखते हैं) से {h}° ऊपर है।","sw.sky2":"पतली हवा से नीचे की घनी हवा में जाते समय प्रकाश <b>मुड़ता है</b>। इसलिए हमें सूर्य असल से थोड़ा ऊँचा दिखता है।","sw.sky3":"यहाँ यह {R}′ ऊँचा दिखता है (′ का मतलब कोण के मिनट; 60′ = 1°), यानी {Rd}°। आसमान हर मिनट 0.25° घूमता है, इसलिए क्षितिज के पास हमें सूर्य असल में उगने से लगभग <b>{min} मिनट</b> पहले दिख जाता है।","sw.sky4":"हवा नीले प्रकाश को लाल से ज़्यादा बिखेरती है: इसीलिए आसमान नीला और सूर्यास्त लाल होता है।","sw.skyTry":"करके देखिए: कोण का स्लाइडर नीचे कीजिए (सूर्य आसमान में ऊँचा) और उठान \"R\" को घटते देखिए।","sw.glass":"सफ़ेद प्रकाश काँच के प्रिज्म (काँच का त्रिभुज, जिसका एक कोना {A}° का है) में जाता है।","sw.rainbow":"बारिश के बाद धूप बारिश की बूँदों में जाती है।","sw.fibre":"प्रकाश काँच के पतले प्रकाशीय तंतु में चलता है, जो इंटरनेट का डेटा ले जाता है।","sw.diamond":"प्रकाश तराशे हुए हीरे में जाता है।","sw.index":"पदार्थ का <b>अपवर्तनांक</b> {n} है: यह बताता है कि वह प्रकाश को कितना धीमा करता और मोड़ता है (हवा का 1 है)।","sw.bend":"पदार्थ में जाते या निकलते समय प्रकाश <b>मुड़ता है</b>। बैंगनी लाल से थोड़ा ज़्यादा मुड़ता है, इसलिए सफ़ेद प्रकाश <b>रंगों में बँट जाता है</b>।","sw.trapped":"इन संख्याओं से प्रकाश दूसरी सतह से बाहर नहीं निकल पाता: वह अंदर फँसकर परावर्तित होता है।","sw.turn":"प्रकाश लगभग <b>{Dm}°</b> मुड़ता है, और रंग लाल से बैंगनी तक {sp}° में फैल जाते हैं।","sw.noBow":"इस अपवर्तनांक से बूँद इंद्रधनुष नहीं बना सकती। पानी का 1.33 लगभग 42° पर इंद्रधनुष देता है।","sw.bow":"हर बूँद प्रकाश को मोड़ती है, अपनी पिछली सतह से लौटाती है, और फिर मोड़ती है। लाल लगभग <b>{br}°</b> पर और बैंगनी {bv}° पर निकलता है, इसलिए लाल इंद्रधनुष के बाहरी किनारे पर होता है।","sw.tryN":"करके देखिए: अपवर्तनांक का स्लाइडर बढ़ाइए और रंगीन पंखे को चौड़ा होते देखिए।","sw.tirFibre":"काँच से वापस हवा में जाते समय, जो प्रकाश सतह पर बहुत तिरछा पड़ता है वह बाहर नहीं निकल पाता: वह वापस अंदर लौट आता है। इसे <b>पूर्ण आंतरिक परावर्तन</b> कहते हैं। इसकी सीमा <b>क्रांतिक कोण</b> है।","sw.tirDiamond":"हीरे से वापस हवा में जाते समय, जो प्रकाश सतह पर बहुत तिरछा पड़ता है वह बाहर नहीं निकल पाता: वह वापस अंदर लौट आता है। इसे <b>पूर्ण आंतरिक परावर्तन</b> कहते हैं। इसकी सीमा <b>क्रांतिक कोण</b> है।","sw.crit":"अपवर्तनांक {n} के लिए क्रांतिक कोण <b>{C}°</b> है। अंदर का प्रकाश सतह से {i}° पर मिलता है, जो {C}° से ज़्यादा है, इसलिए वह <b>पूरी तरह परावर्तित</b> होता है: कुछ भी बाहर नहीं निकलता।","sw.critOut":"अपवर्तनांक {n} के लिए क्रांतिक कोण <b>{C}°</b> है। अंदर का प्रकाश सतह से {i}° पर मिलता है, जो {C}° से कम है, इसलिए <b>उसका कुछ भाग हवा में निकल जाता है</b>।","sw.fibre2":"बार-बार लौटते हुए प्रकाश तंतु में किलोमीटरों तक डेटा ले जाता है।","sw.diamond2":"हीरे का अपवर्तनांक ऊँचा है, इसलिए उसका क्रांतिक कोण छोटा है। प्रकाश अंदर घूम-घूमकर ऊपर से निकलता है: यही चमक है।","sw.tryFibre":"करके देखिए: कोण का स्लाइडर {C}° से नीचे कीजिए और \"प्रकाश बाहर निकलता है\" लेबल को आते देखिए।","sw.tryDiamond":"करके देखिए: कोण का स्लाइडर {C}° से नीचे कीजिए और प्रकाश को परावर्तित होने के बजाय बाहर निकलते देखिए।",
  "name":"प्रिज्म, वर्ण विक्षेपण और पूर्ण आंतरिक परावर्तन",
  "ex.sky":"🌅 सूर्योदय, टिमटिमाते तारे और नीला आकाश","u.min":"मिनट","v.h":"क्षितिज से ऊँचाई h","v.R":"वायुमंडलीय अपवर्तन से उठान","v.min":"सूर्य इतने पहले दिखता है","k1":"क्षितिज से {h}° ऊपर सूर्य का प्रकाश नीचे की सघन हवा में आते समय मुड़ता है, इसलिए सूर्य असल से {R}′ ऊँचा दिखता है। आकाश हर मिनट 0.25° घूमता है, इसलिए क्षितिज के पास सूर्य लगभग {m} मिनट पहले दिखता है (और अस्त के बाद भी), यानी हर सिरे पर लगभग 2 मिनट।","k2":"तारे टिमटिमाते हैं: उनका प्रकाश अलग-अलग ताप और घनत्व वाली चलती हवा की परतों से गुज़रता है, थोड़ा इधर-उधर मुड़ता है और चमक घटती-बढ़ती है। ग्रह पास हैं और छोटी चकती जैसे दिखते हैं, इसलिए वे लगभग नहीं टिमटिमाते।","k3":"प्रकीर्णन: हवा के छोटे अणु नीले प्रकाश को लाल से बहुत अधिक बिखेरते हैं, इसलिए आकाश नीला दिखता है। सूर्योदय और सूर्यास्त पर प्रकाश बहुत अधिक हवा पार करता है, नीला बिखरकर निकल जाता है और सूर्य लाल दिखता है। धूल या धुएँ वाले कमरे में प्रकाश की किरण टिंडल प्रभाव दिखाती है। हवा न हो तो आकाश काला दिखेगा, जैसा अंतरिक्ष यात्री देखते हैं।","k4":"वस्तुओं के रंग: हरी पत्ती हरा रंग परावर्तित करती है और बाकी रंग सोख लेती है; लाल फ़िल्टर केवल लाल को जाने देता है और बाकी को सोख लेता है। केवल लाल प्रकाश में हरी पत्ती लगभग काली दिखती है।","k5":"पूछिए: खतरे के संकेत और ब्रेक की बत्तियाँ लाल क्यों होती हैं? (लाल प्रकाश सबसे कम बिखरता है, इसलिए कोहरे और धुएँ में भी दूर से दिखता है।)","q1s":"बोर्ड पर: सूर्य क्षितिज से {h}° ऊपर है और वायुमंडलीय अपवर्तन उसे लगभग {R}′ ऊपर उठा देता है। आकाश हर मिनट 0.25° घूमता है। अपवर्तन के कारण सूर्य लगभग कितने मिनट पहले दिखता है?","s1s":"1′ = 1/60°, इसलिए {R}′ = {d}°","und.alt":"क्षितिज से ऊँचाई {h}°","c.app":"दिखता सूर्य","c.real":"असली सूर्य","c.x8":"खिसकाव 8 गुना बड़ा","c.blue":"नीला सबसे अधिक बिखरता",
  "fsub":"कोण A का प्रिज्म न्यूनतम विचलन Dm देता है, n = sin((A + Dm)/2)/sin(A/2); बैंगनी का n लाल से थोड़ा अधिक है, इसलिए श्वेत प्रकाश फैल जाता है (वर्ण विक्षेपण); काँच के भीतर क्रांतिक कोण C (sin C = 1/n) से अधिक कोण पर सतह से टकराने वाला प्रकाश पूर्णतः परावर्तित होता है",
  "idea":"काँच में प्रकाश धीमा हो जाता है, और बैंगनी लाल से थोड़ा अधिक धीमा होता है। इसलिए प्रिज्म हर रंग को अलग मात्रा में मोड़ता है और श्वेत प्रकाश स्पेक्ट्रम में फैल जाता है। काँच से हवा में जाते समय बहुत तिरछी किरण बाहर निकल ही नहीं पाती: वह पूर्णतः परावर्तित हो जाती है। तंतु और हीरे यही उपयोग करते हैं।",
  "p.n":"अपवर्तनांक n","p.A":"प्रिज्म कोण A","p.i":"भीतर का प्रकाश सतह से जिस कोण पर मिलता है i",
  "ex.glass":"🔺 काँच के प्रिज्म का स्पेक्ट्रम (विद्यालय प्रयोगशाला)","ex.rainbow":"🌈 बारिश के बाद इंद्रधनुष","ex.fibre":"🌐 प्रकाशिक तंतु से इंटरनेट","ex.diamond":"💎 हीरे की चमक",
  "v.C":"क्रांतिक कोण C","v.i":"भीतर का प्रकाश सतह से मिलता है","v.rf":"बाहर निकलती किरण का कोण","v.Dm":"न्यूनतम विचलन Dm","v.thin":"पतले प्रिज्म का विचलन (n − 1)A","v.nrv":"लाल · बैंगनी के लिए n","v.sp":"लाल और बैंगनी के बीच कोण","v.bow":"बैंगनी – लाल के लिए इंद्रधनुष कोण (पानी की बूँद)",
  "c.tir":"पूर्ण परावर्तन","c.out":"कुछ बाहर निकलता है","c.none":"कोई किरण नहीं निकलती (n sin(A/2) > 1)",
  "t1t":"sin C = 1/n = 1/{n}, इसलिए C = {C}°। भीतर का प्रकाश {i}° पर सतह से मिलता है, जो C से अधिक है: वह पूर्णतः परावर्तित होता है और कुछ भी बाहर नहीं निकलता।",
  "t1r":"sin C = 1/n = 1/{n}, इसलिए C = {C}°। {i}° पर, जो C से कम है, प्रकाश का कुछ भाग सतह से बाहर निकलता है, {rf}° पर मुड़कर।",
  "t2":"{A}° कोण और n = {n} वाला प्रिज्म प्रकाश को न्यूनतम Dm = {Dm}° मोड़ता है। बैंगनी (n ≈ {nv}) लाल (n ≈ {nr}) से अधिक मुड़ता है, इसलिए रंग {sp}° में फैल जाते हैं।",
  "t2x":"A = {A}° और n = {n} पर n sin(A/2) > 1: प्रकाश दूसरे फलक से बाहर नहीं निकल सकता और भीतर पूर्णतः परावर्तित हो जाता है।",
  "t3":"पूछिए: एक ही आकार में कटे काँच की तुलना में हीरा अधिक रंगों से क्यों चमकता है? (बड़ा n: छोटा क्रांतिक कोण और अधिक वर्ण विक्षेपण।)",
  "t4.glass":"न्यूटन ने सूर्य का प्रकाश काँच के प्रिज्म से गुज़ारा और लाल से बैंगनी तक रंग देखे; दूसरे प्रिज्म ने रंगों को फिर श्वेत बना दिया। 45° का काँच प्रिज्म दूरबीन और परिदर्शी में प्रकाश को पूर्णतः परावर्तित करने के लिए भी लगता है।",
  "t4.rainbow":"हर बूँद सूर्य के प्रकाश को अपवर्तित करती है, पीछे की सतह से परावर्तित करती है और फिर अपवर्तित करती है। सूर्य के ठीक सामने वाले बिंदु से बैंगनी लगभग {bv}° और लाल लगभग {br}° पर निकलता है, इसलिए धनुष बाहर से लाल होता है। देखने के लिए सूर्य को पीठ की ओर रखें।",
  "t4.rainbowx":"n = {n} पर बूँद प्राथमिक इंद्रधनुष नहीं बना सकती। पानी का n = 1.33 लगभग 42° पर धनुष देता है।",
  "t4.fibre":"प्रकाशिक तंतु में प्रकाश दीवार से C (यहाँ {C}°) से अधिक कोण पर मिलता है, इसलिए वह बार-बार परावर्तित होकर कम हानि के साथ किलोमीटरों तक जाता है और इंटरनेट डेटा को प्रकाश स्पंदों के रूप में ले जाता है।",
  "t4.diamond":"हीरे का बड़ा n = 2.42 क्रांतिक कोण को केवल लगभग 24° कर देता है, इसलिए ऊपर से आया प्रकाश भीतर कई बार पूर्णतः परावर्तित होकर ऊपर से ही रंगों में बँटकर निकलता है: यही चमक है।",
  "q1":"बोर्ड पर: {A}° कोण का प्रिज्म n = {n} वाले पदार्थ का बना है। क्रांतिक कोण और न्यूनतम विचलन कोण ज्ञात करें।",
  "q2":"60° कोण का प्रिज्म {D}° का न्यूनतम विचलन देता है। काँच का अपवर्तनांक ज्ञात करें।",
  "q3":"n = {n} वाले पदार्थ से हवा में जाते प्रकाश के लिए क्रांतिक कोण ज्ञात करें।",
  "q4":"{A}° कोण का पतला प्रिज्म n = {n} वाले काँच का बना है। उससे होने वाला विचलन ज्ञात करें।",
  "s1x":"n sin(A/2) = {x} > 1: दूसरे फलक से कोई किरण नहीं निकलती",
  "c.bow":"इंद्रधनुष","c.nobow":"इस n के लिए इंद्रधनुष नहीं","c.leak":"प्रकाश बाहर निकलता है","c.core":"क्रोड","c.air":"हवा","c.inside":"भीतर",
  "c.ex.glass":"काँच का प्रिज्म","c.ex.rainbow":"बूँद और इंद्रधनुष","c.ex.fibre":"प्रकाशिक तंतु","c.ex.diamond":"हीरा"
 },
 te:{
  "sw.sky1":"సూర్యుడు క్షితిజం (నేల, ఆకాశం కలిసినట్టు కనిపించే రేఖ) నుంచి {h}° పైన ఉన్నాడు.","sw.sky2":"పలుచని గాలి నుంచి కింది దట్టమైన గాలిలోకి వెళ్ళేటప్పుడు కాంతి <b>వంగుతుంది</b>. కాబట్టి సూర్యుడు నిజంగా ఉన్నదానికంటే కొంచెం పైన కనిపిస్తాడు.","sw.sky3":"ఇక్కడ అతను {R}′ పైన కనిపిస్తాడు (′ అంటే కోణం నిమిషాలు; 60′ = 1°), అంటే {Rd}°. ఆకాశం ప్రతి నిమిషం 0.25° తిరుగుతుంది, కాబట్టి క్షితిజం దగ్గర సూర్యుడు నిజంగా ఉదయించడానికి సుమారు <b>{min} నిమిషాలు</b> ముందే కనిపిస్తాడు.","sw.sky4":"గాలి నీలి కాంతిని ఎరుపు కంటే ఎక్కువగా చెదరగొడుతుంది: అందుకే ఆకాశం నీలంగా, సూర్యాస్తమయాలు ఎర్రగా ఉంటాయి.","sw.skyTry":"ప్రయత్నించండి: కోణం స్లైడర్‌ను తగ్గించి (సూర్యుడు ఆకాశంలో ఎత్తుగా) పెరుగుదల \"R\" తగ్గడం చూడండి.","sw.glass":"తెల్లని కాంతి గాజు పట్టకంలోకి (ఒక మూల {A}° ఉన్న గాజు త్రిభుజం) ప్రవేశిస్తుంది.","sw.rainbow":"వర్షం తర్వాత సూర్యకాంతి వాన చినుకుల్లోకి ప్రవేశిస్తుంది.","sw.fibre":"ఇంటర్నెట్ డేటాను మోసే సన్నని గాజు ఆప్టికల్ ఫైబర్ వెంట కాంతి ప్రయాణిస్తుంది.","sw.diamond":"కాంతి సానబెట్టిన వజ్రంలోకి ప్రవేశిస్తుంది.","sw.index":"పదార్థం <b>వక్రీభవన గుణకం</b> {n}: అది కాంతిని ఎంత నెమ్మది చేసి వంచుతుందో చెబుతుంది (గాలికి 1).","sw.bend":"పదార్థంలోకి ప్రవేశించేటప్పుడు లేదా బయటికి వచ్చేటప్పుడు కాంతి <b>వంగుతుంది</b>. ఊదా రంగు ఎరుపు కంటే కొంచెం ఎక్కువ వంగుతుంది, కాబట్టి తెల్లని కాంతి <b>రంగులుగా విడిపోతుంది</b>.","sw.trapped":"ఈ సంఖ్యలతో కాంతి రెండవ ముఖం నుంచి బయటికి రాలేదు: అది లోపలే చిక్కుకుని పరావర్తనం చెందుతుంది.","sw.turn":"కాంతి సుమారు <b>{Dm}°</b> తిరుగుతుంది, రంగులు ఎరుపు నుంచి ఊదా వరకు {sp}° విస్తరిస్తాయి.","sw.noBow":"ఈ గుణకంతో చినుకు ఇంద్రధనుస్సును ఏర్పరచలేదు. నీటి 1.33 సుమారు 42° వద్ద ఇంద్రధనుస్సు ఇస్తుంది.","sw.bow":"ప్రతి చినుకు కాంతిని వంచి, తన వెనుక భాగం నుంచి పరావర్తనం చేసి, మళ్ళీ వంచుతుంది. ఎరుపు సుమారు <b>{br}°</b> వద్ద, ఊదా {bv}° వద్ద వస్తాయి, కాబట్టి ఎరుపు ఇంద్రధనుస్సు బయటి అంచున ఉంటుంది.","sw.tryN":"ప్రయత్నించండి: వక్రీభవన గుణకం స్లైడర్‌ను పెంచి రంగుల విసనకర్ర వెడల్పు కావడం చూడండి.","sw.tirFibre":"గాజు నుంచి తిరిగి గాలిలోకి వెళ్ళేటప్పుడు, ఉపరితలాన్ని మరీ ఏటవాలుగా తాకే కాంతి బయటికి రాలేదు: అది లోపలికే తిరిగి వస్తుంది. దీన్ని <b>సంపూర్ణ అంతర పరావర్తనం</b> అంటారు. దీని హద్దు <b>సందిగ్ధ కోణం</b>.","sw.tirDiamond":"వజ్రం నుంచి తిరిగి గాలిలోకి వెళ్ళేటప్పుడు, ఉపరితలాన్ని మరీ ఏటవాలుగా తాకే కాంతి బయటికి రాలేదు: అది లోపలికే తిరిగి వస్తుంది. దీన్ని <b>సంపూర్ణ అంతర పరావర్తనం</b> అంటారు. దీని హద్దు <b>సందిగ్ధ కోణం</b>.","sw.crit":"గుణకం {n} కు సందిగ్ధ కోణం <b>{C}°</b>. లోపలి కాంతి ఉపరితలాన్ని {i}° వద్ద తాకుతుంది, ఇది {C}° కంటే ఎక్కువ, కాబట్టి అది <b>సంపూర్ణంగా పరావర్తనం</b> చెందుతుంది: ఏదీ బయటికి పోదు.","sw.critOut":"గుణకం {n} కు సందిగ్ధ కోణం <b>{C}°</b>. లోపలి కాంతి ఉపరితలాన్ని {i}° వద్ద తాకుతుంది, ఇది {C}° కంటే తక్కువ, కాబట్టి <b>దానిలో కొంత భాగం గాలిలోకి బయటికి పోతుంది</b>.","sw.fibre2":"మళ్ళీ మళ్ళీ పరావర్తనం చెందుతూ కాంతి ఫైబర్ వెంట కిలోమీటర్ల దూరం డేటాను మోస్తుంది.","sw.diamond2":"వజ్రం గుణకం ఎక్కువ, కాబట్టి దాని సందిగ్ధ కోణం చిన్నది. కాంతి లోపల తిరిగి తిరిగి పై నుంచి బయటికి వస్తుంది: అదే మెరుపు.","sw.tryFibre":"ప్రయత్నించండి: కోణం స్లైడర్‌ను {C}° కంటే తగ్గించి \"కాంతి బయటికి పోతుంది\" లేబుల్ కనిపించడం చూడండి.","sw.tryDiamond":"ప్రయత్నించండి: కోణం స్లైడర్‌ను {C}° కంటే తగ్గించి కాంతి పరావర్తనం చెందకుండా బయటికి రావడం చూడండి.",
  "name":"పట్టకం, విక్షేపణం, సంపూర్ణ అంతర పరావర్తనం",
  "ex.sky":"🌅 సూర్యోదయం, మిణుకుమనే నక్షత్రాలు, నీలి ఆకాశం","u.min":"నిమి","v.h":"క్షితిజం నుండి ఎత్తు h","v.R":"వాతావరణ వక్రీభవనం వల్ల పెరుగుదల","v.min":"సూర్యుడు ఇంత ముందుగా కనిపిస్తాడు","k1":"క్షితిజం నుండి {h}° ఎత్తులో సూర్యుని కాంతి కింద ఉన్న సాంద్రమైన గాలిలోకి వచ్చేటప్పుడు వంగుతుంది, కాబట్టి సూర్యుడు అసలు కంటే {R}′ ఎత్తులో కనిపిస్తాడు. ఆకాశం నిమిషానికి 0.25° తిరుగుతుంది, కాబట్టి క్షితిజం దగ్గర సూర్యుడు సుమారు {m} నిమిషాలు ముందుగా కనిపిస్తాడు (అస్తమయం తర్వాత కూడా), ప్రతి వైపు సుమారు 2 నిమిషాలు.","k2":"నక్షత్రాలు మిణుకుమంటాయి: వాటి కాంతి వేర్వేరు ఉష్ణోగ్రత, సాంద్రత ఉన్న కదిలే గాలి పొరల గుండా వెళ్ళి కొద్దిగా అటూ ఇటూ వంగుతుంది, ప్రకాశం మారుతూ ఉంటుంది. గ్రహాలు దగ్గరగా ఉండి చిన్న బిళ్ళల్లా కనిపిస్తాయి, అందుకే అవి దాదాపు మిణుకుమనవు.","k3":"కాంతి పరిక్షేపణం: గాలిలోని చిన్న అణువులు ఎరుపు కంటే నీలి కాంతిని చాలా ఎక్కువగా చెదరగొడతాయి, అందుకే ఆకాశం నీలంగా కనిపిస్తుంది. సూర్యోదయం, సూర్యాస్తమయం వేళల్లో కాంతి చాలా ఎక్కువ గాలిని దాటుతుంది, నీలం చెదిరిపోయి సూర్యుడు ఎర్రగా కనిపిస్తాడు. దుమ్ము లేదా పొగ ఉన్న గదిలో కాంతి పుంజం టిండాల్ ప్రభావాన్ని చూపిస్తుంది. గాలి లేకపోతే ఆకాశం నల్లగా కనిపిస్తుంది, వ్యోమగాములు చూసినట్లు.","k4":"వస్తువుల రంగులు: పచ్చని ఆకు ఆకుపచ్చని పరావర్తనం చేసి మిగతా రంగులను శోషిస్తుంది; ఎర్ర వడపోత ఎరుపును మాత్రమే పోనిస్తుంది, మిగతావి శోషిస్తుంది. కేవలం ఎర్ర కాంతిలో పచ్చని ఆకు దాదాపు నల్లగా కనిపిస్తుంది.","k5":"అడగండి: ప్రమాద సంకేతాలు, బ్రేక్ దీపాలు ఎరుపు రంగులో ఎందుకు ఉంటాయి? (ఎర్ర కాంతి అతి తక్కువగా చెదురుతుంది, కాబట్టి పొగమంచు, పొగలో కూడా దూరం నుండి కనిపిస్తుంది.)","q1s":"బోర్డుపై: సూర్యుడు క్షితిజం నుండి {h}° ఎత్తులో ఉన్నాడు, వాతావరణ వక్రీభవనం అతన్ని సుమారు {R}′ పైకి చూపిస్తుంది. ఆకాశం ప్రతి నిమిషం 0.25° తిరుగుతుంది. వక్రీభవనం వల్ల సూర్యుడు సుమారు ఎన్ని నిమిషాలు ముందుగా కనిపిస్తాడు?","s1s":"1′ = 1/60°, కాబట్టి {R}′ = {d}°","und.alt":"క్షితిజం నుండి ఎత్తు {h}°","c.app":"కనిపించే సూర్యుడు","c.real":"అసలు సూర్యుడు","c.x8":"జరుగుదల 8 రెట్లు పెద్దగా","c.blue":"నీలం ఎక్కువగా చెదురుతుంది",
  "fsub":"కోణం A గల పట్టకం కనిష్ఠ విచలనం Dm ఇస్తుంది, n = sin((A + Dm)/2)/sin(A/2); ఊదా రంగుకు n ఎరుపు కంటే కొంచెం ఎక్కువ, కాబట్టి తెల్లని కాంతి విస్తరిస్తుంది (విక్షేపణం); గాజు లోపల సందిగ్ధ కోణం C (sin C = 1/n) కంటే ఎక్కువ కోణంలో ఉపరితలాన్ని తాకే కాంతి సంపూర్ణంగా పరావర్తనం చెందుతుంది",
  "idea":"గాజులో కాంతి నెమ్మదిస్తుంది, ఊదా ఎరుపు కంటే కొంచెం ఎక్కువ నెమ్మదిస్తుంది. అందుకే పట్టకం ప్రతి రంగును వేర్వేరుగా వంచుతుంది, తెల్లని కాంతి వర్ణపటంగా విస్తరిస్తుంది. గాజు నుండి గాలికి వెళ్ళేటప్పుడు బాగా వాలుగా తాకే కిరణం బయటికి రాలేదు: సంపూర్ణంగా పరావర్తనం చెందుతుంది. తంతువులు, వజ్రాలు ఈ ఉపాయాన్నే వాడతాయి.",
  "p.n":"వక్రీభవన గుణకం n","p.A":"పట్టక కోణం A","p.i":"లోపలి కాంతి ఉపరితలాన్ని తాకే కోణం i",
  "ex.glass":"🔺 గాజు పట్టక వర్ణపటం (పాఠశాల ప్రయోగశాల)","ex.rainbow":"🌈 వాన తర్వాత ఇంద్రధనుస్సు","ex.fibre":"🌐 దృశా తంతువు ఇంటర్నెట్","ex.diamond":"💎 వజ్రం మెరుపు",
  "v.C":"సందిగ్ధ కోణం C","v.i":"లోపలి కాంతి ఉపరితలాన్ని తాకే కోణం","v.rf":"బయటికి వచ్చే కిరణ కోణం","v.Dm":"కనిష్ఠ విచలనం Dm","v.thin":"పలుచని పట్టక విచలనం (n − 1)A","v.nrv":"ఎరుపు · ఊదాకు n","v.sp":"ఎరుపు, ఊదా మధ్య కోణం","v.bow":"ఊదా – ఎరుపు ఇంద్రధనుస్సు కోణం (నీటి బిందువు)",
  "c.tir":"సంపూర్ణ పరావర్తనం","c.out":"కొంత బయటికి వస్తుంది","c.none":"ఏ కిరణం బయటికి రాదు (n sin(A/2) > 1)",
  "t1t":"sin C = 1/n = 1/{n}, కాబట్టి C = {C}°. లోపలి కాంతి {i}° వద్ద ఉపరితలాన్ని తాకుతుంది, ఇది C కంటే ఎక్కువ: సంపూర్ణంగా పరావర్తనం చెంది ఏదీ బయటికి రాదు.",
  "t1r":"sin C = 1/n = 1/{n}, కాబట్టి C = {C}°. {i}° వద్ద, C కంటే తక్కువ, కాంతిలో కొంత భాగం {rf}° కి వంగి బయటికి వస్తుంది.",
  "t2":"{A}° కోణం, n = {n} గల పట్టకం కాంతిని కనిష్ఠంగా Dm = {Dm}° విచలనం చేస్తుంది. ఊదా (n ≈ {nv}) ఎరుపు (n ≈ {nr}) కంటే ఎక్కువ వంగుతుంది, కాబట్టి రంగులు {sp}° విస్తరిస్తాయి.",
  "t2x":"A = {A}°, n = {n} వద్ద n sin(A/2) > 1: కాంతి రెండో ముఖం నుండి బయటికి రాలేదు, లోపలే సంపూర్ణంగా పరావర్తనం చెందుతుంది.",
  "t3":"అడగండి: అదే ఆకారంలో కోసిన గాజు కంటే వజ్రం ఎక్కువ రంగులతో ఎందుకు మెరుస్తుంది? (పెద్ద n: చిన్న సందిగ్ధ కోణం, ఎక్కువ విక్షేపణం.)",
  "t4.glass":"న్యూటన్ సూర్యకాంతిని గాజు పట్టకం గుండా పంపి ఎరుపు నుండి ఊదా వరకు చూశాడు; రెండో పట్టకం రంగులను మళ్ళీ తెలుపుగా మార్చింది. 45° గాజు పట్టకాన్ని బైనాక్యులర్లు, పెరిస్కోప్‌లలో కాంతిని సంపూర్ణంగా పరావర్తనం చేయడానికి కూడా వాడతారు.",
  "t4.rainbow":"ప్రతి వాన బిందువు సూర్యకాంతిని వక్రీభవనం చేసి, వెనుక వైపు పరావర్తనం చేసి, మళ్ళీ వక్రీభవనం చేస్తుంది. సూర్యునికి ఎదురుగా ఉన్న బిందువు నుండి ఊదా సుమారు {bv}°, ఎరుపు సుమారు {br}° వద్ద వస్తాయి, కాబట్టి ధనుస్సు బయట ఎరుపు. చూడటానికి సూర్యుడిని వెనుక ఉంచుకోండి.",
  "t4.rainbowx":"n = {n} తో బిందువు ప్రాథమిక ఇంద్రధనుస్సు ఏర్పరచలేదు. నీటి n = 1.33 సుమారు 42° వద్ద ధనుస్సు ఇస్తుంది.",
  "t4.fibre":"దృశా తంతువులో కాంతి గోడను C (ఇక్కడ {C}°) కంటే ఎక్కువ కోణంలో తాకుతుంది, కాబట్టి మళ్ళీ మళ్ళీ పరావర్తనం చెంది తక్కువ నష్టంతో కిలోమీటర్ల దూరం ప్రయాణిస్తుంది, ఇంటర్నెట్ సమాచారాన్ని కాంతి స్పందనలుగా మోస్తుంది.",
  "t4.diamond":"వజ్రం పెద్ద n = 2.42 వల్ల సందిగ్ధ కోణం సుమారు 24° మాత్రమే, కాబట్టి పై నుండి ప్రవేశించిన కాంతి లోపల చాలాసార్లు సంపూర్ణంగా పరావర్తనం చెంది, రంగులుగా విడిపోయి పై నుండే బయటికి వస్తుంది: అదే మెరుపు.",
  "q1":"బోర్డుపై: {A}° కోణం గల పట్టకం n = {n} గల పదార్థంతో చేసింది. సందిగ్ధ కోణం, కనిష్ఠ విచలన కోణం కనుగొనండి.",
  "q2":"60° కోణం గల పట్టకం {D}° కనిష్ఠ విచలనం ఇస్తుంది. గాజు వక్రీభవన గుణకం కనుగొనండి.",
  "q3":"n = {n} గల పదార్థం నుండి గాలిలోకి వెళ్ళే కాంతికి సందిగ్ధ కోణం కనుగొనండి.",
  "q4":"{A}° కోణం గల పలుచని పట్టకం n = {n} గల గాజుతో చేసింది. అది కలిగించే విచలనం కనుగొనండి.",
  "s1x":"n sin(A/2) = {x} > 1: రెండో ముఖం నుండి ఏ కిరణమూ బయటికి రాదు",
  "c.bow":"ఇంద్రధనుస్సు","c.nobow":"ఈ n కి ఇంద్రధనుస్సు లేదు","c.leak":"కాంతి బయటికి పోతుంది","c.core":"కోర్","c.air":"గాలి","c.inside":"లోపల",
  "c.ex.glass":"గాజు పట్టకం","c.ex.rainbow":"వాన బిందువు, ఇంద్రధనుస్సు","c.ex.fibre":"దృశా తంతువు","c.ex.diamond":"వజ్రం"
 },
 ta:{
  "sw.sky1":"சூரியன் அடிவானத்திலிருந்து (நிலமும் வானமும் சந்திக்கும் கோடு) {h}° மேலே உள்ளது.","sw.sky2":"மெல்லிய காற்றிலிருந்து கீழே உள்ள அடர்த்தியான காற்றுக்குச் செல்லும்போது ஒளி <b>வளைகிறது</b>. எனவே சூரியன் உண்மையில் இருப்பதை விடச் சற்று உயரமாகத் தெரிகிறது.","sw.sky3":"இங்கே அது {R}′ உயரமாகத் தெரிகிறது (′ என்பது கோணத்தின் நிமிடங்கள்; 60′ = 1°), அதாவது {Rd}°. வானம் ஒவ்வொரு நிமிடமும் 0.25° சுழல்கிறது, எனவே அடிவானத்துக்கு அருகில் சூரியன் உண்மையில் உதிப்பதற்குச் சுமார் <b>{min} நிமிடம்</b> முன்பே தெரிகிறது.","sw.sky4":"காற்று நீல ஒளியைச் சிவப்பை விட அதிகம் சிதறடிக்கிறது: அதனால்தான் வானம் நீலமாகவும் சூரிய மறைவு சிவப்பாகவும் இருக்கிறது.","sw.skyTry":"முயன்று பாருங்கள்: கோண நகர்த்தியைக் குறைத்து (சூரியன் வானில் உயரத்தில்), உயர்வு \"R\" சுருங்குவதைப் பாருங்கள்.","sw.glass":"வெள்ளை ஒளி ஒரு கண்ணாடி முப்பட்டகத்துக்குள் (ஒரு மூலை {A}° உள்ள கண்ணாடி முக்கோணம்) நுழைகிறது.","sw.rainbow":"மழைக்குப் பின் சூரிய ஒளி மழைத்துளிகளுக்குள் நுழைகிறது.","sw.fibre":"இணைய தரவைக் கொண்டு செல்லும் மெல்லிய கண்ணாடி ஒளி இழை வழியே ஒளி பயணிக்கிறது.","sw.diamond":"ஒளி பட்டை தீட்டிய வைரத்துக்குள் நுழைகிறது.","sw.index":"பொருளின் <b>ஒளிவிலகல் எண்</b> {n}: அது ஒளியை எவ்வளவு மெதுவாக்கி வளைக்கிறது என்று சொல்கிறது (காற்றுக்கு 1).","sw.bend":"பொருளுக்குள் நுழையும்போது அல்லது வெளியேறும்போது ஒளி <b>வளைகிறது</b>. ஊதா சிவப்பை விடச் சற்று அதிகம் வளைகிறது, எனவே வெள்ளை ஒளி <b>நிறங்களாகப் பிரிகிறது</b>.","sw.trapped":"இந்த எண்களுடன் ஒளி இரண்டாவது முகம் வழியே வெளியேற முடியாது: அது உள்ளேயே சிக்கி எதிரொளிக்கிறது.","sw.turn":"ஒளி சுமார் <b>{Dm}°</b> திரும்புகிறது, நிறங்கள் சிவப்பிலிருந்து ஊதா வரை {sp}° விரிகின்றன.","sw.noBow":"இந்த எண்ணுடன் ஒரு துளி வானவில்லை உருவாக்க முடியாது. நீரின் 1.33 சுமார் 42° இல் வானவில் தருகிறது.","sw.bow":"ஒவ்வொரு துளியும் ஒளியை வளைத்து, அதன் பின்பக்கத்தில் எதிரொளித்து, மீண்டும் வளைக்கிறது. சிவப்பு சுமார் <b>{br}°</b> இலும் ஊதா {bv}° இலும் வெளிவருகின்றன, எனவே சிவப்பு வானவில்லின் வெளிப்புறத்தில் இருக்கிறது.","sw.tryN":"முயன்று பாருங்கள்: ஒளிவிலகல் எண் நகர்த்தியை உயர்த்தி, வண்ண விசிறி அகலமாவதைப் பாருங்கள்.","sw.tirFibre":"கண்ணாடியிலிருந்து மீண்டும் காற்றுக்குச் செல்லும்போது, பரப்பை மிகச் சாய்வாகத் தாக்கும் ஒளி வெளியேற முடியாது: அது உள்ளேயே திரும்புகிறது. இதுவே <b>முழு அக எதிரொளிப்பு</b>. இதன் எல்லை <b>மாறுநிலைக் கோணம்</b>.","sw.tirDiamond":"வைரத்திலிருந்து மீண்டும் காற்றுக்குச் செல்லும்போது, பரப்பை மிகச் சாய்வாகத் தாக்கும் ஒளி வெளியேற முடியாது: அது உள்ளேயே திரும்புகிறது. இதுவே <b>முழு அக எதிரொளிப்பு</b>. இதன் எல்லை <b>மாறுநிலைக் கோணம்</b>.","sw.crit":"எண் {n} க்கு மாறுநிலைக் கோணம் <b>{C}°</b>. உள்ளே உள்ள ஒளி பரப்பை {i}° இல் சந்திக்கிறது, இது {C}° ஐ விட அதிகம், எனவே அது <b>முழுமையாக எதிரொளிக்கிறது</b>: எதுவும் வெளியேறாது.","sw.critOut":"எண் {n} க்கு மாறுநிலைக் கோணம் <b>{C}°</b>. உள்ளே உள்ள ஒளி பரப்பை {i}° இல் சந்திக்கிறது, இது {C}° ஐ விடக் குறைவு, எனவே <b>அதில் ஒரு பகுதி காற்றுக்குள் வெளியேறுகிறது</b>.","sw.fibre2":"மீண்டும் மீண்டும் எதிரொளித்து, ஒளி இழை வழியே கிலோமீட்டர் கணக்கில் தரவைக் கொண்டு செல்கிறது.","sw.diamond2":"வைரத்தின் எண் அதிகம், எனவே அதன் மாறுநிலைக் கோணம் சிறியது. ஒளி உள்ளே சுற்றிச் சுற்றி மேலே வெளிவருகிறது: அதுவே மினுமினுப்பு.","sw.tryFibre":"முயன்று பாருங்கள்: கோண நகர்த்தியை {C}° க்குக் கீழே குறைத்து, \"ஒளி வெளியேறுகிறது\" குறிப்பு தோன்றுவதைப் பாருங்கள்.","sw.tryDiamond":"முயன்று பாருங்கள்: கோண நகர்த்தியை {C}° க்குக் கீழே குறைத்து, ஒளி எதிரொளிக்காமல் வெளியேறுவதைப் பாருங்கள்.",
  "name":"முப்பட்டகம், நிறப்பிரிகை, முழு அக எதிரொளிப்பு",
  "ex.sky":"🌅 சூரிய உதயம், மின்னும் விண்மீன்கள், நீல வானம்","u.min":"நிமி","v.h":"அடிவானத்திலிருந்து உயரம் h","v.R":"வளிமண்டல ஒளிவிலகலால் உயர்வு","v.min":"சூரியன் இவ்வளவு முன்பே தெரிகிறது","k1":"அடிவானத்திலிருந்து {h}° உயரத்தில் உள்ள சூரியனின் ஒளி கீழே உள்ள அடர்த்தியான காற்றில் நுழையும்போது வளைகிறது, எனவே சூரியன் உண்மையை விட {R}′ உயரமாகத் தெரிகிறது. வானம் நிமிடத்திற்கு 0.25° சுழல்கிறது, எனவே அடிவானத்தருகே சூரியன் சுமார் {m} நிமிடம் முன்பே தெரிகிறது (மறைந்த பின்னும்), ஒவ்வொரு முனையிலும் சுமார் 2 நிமிடம்.","k2":"விண்மீன்கள் மின்னுகின்றன: அவற்றின் ஒளி வெவ்வேறு வெப்பநிலை, அடர்த்தி கொண்ட நகரும் காற்று அடுக்குகள் வழியே சென்று சற்று இங்கும் அங்கும் வளைகிறது, ஒளிர்வு மாறுகிறது. கோள்கள் அருகில் இருப்பதால் சிறிய வட்டுகளாகத் தெரிகின்றன, அதனால் அவை அரிதாகவே மின்னுகின்றன.","k3":"ஒளிச் சிதறல்: காற்றின் சிறிய மூலக்கூறுகள் சிவப்பை விட நீல ஒளியை மிக அதிகமாகச் சிதறடிக்கின்றன, எனவே வானம் நீலமாகத் தெரிகிறது. சூரிய உதயம், மறைவின்போது ஒளி மிக அதிகக் காற்றைக் கடக்கிறது, நீலம் சிதறிப் போய் சூரியன் சிவப்பாகத் தெரிகிறது. தூசு அல்லது புகை உள்ள அறையில் ஒளிக்கற்றை டிண்டால் விளைவைக் காட்டுகிறது. காற்று இல்லையெனில் வானம் கருப்பாகத் தெரியும், விண்வெளி வீரர்கள் பார்ப்பது போல.","k4":"பொருள்களின் நிறங்கள்: பச்சை இலை பச்சையை எதிரொளித்து மற்ற நிறங்களை உறிஞ்சுகிறது; சிவப்பு வடிகட்டி சிவப்பை மட்டும் விடுகிறது, மற்றவற்றை உறிஞ்சுகிறது. சிவப்பு ஒளியில் மட்டும் பச்சை இலை கிட்டத்தட்டக் கருப்பாகத் தெரியும்.","k5":"கேளுங்கள்: அபாய அறிகுறிகளும் பிரேக் விளக்குகளும் ஏன் சிவப்பு? (சிவப்பு ஒளி மிகக் குறைவாகச் சிதறுகிறது, எனவே மூடுபனி, புகையிலும் தொலைவிலிருந்து தெரியும்.)","q1s":"பலகையில்: சூரியன் அடிவானத்திலிருந்து {h}° உயரத்தில் உள்ளது, வளிமண்டல ஒளிவிலகல் அதைச் சுமார் {R}′ உயர்த்திக் காட்டுகிறது. வானம் ஒவ்வொரு நிமிடமும் 0.25° சுழல்கிறது. ஒளிவிலகலால் சூரியன் சுமார் எத்தனை நிமிடம் முன்பே தெரிகிறது?","s1s":"1′ = 1/60°, எனவே {R}′ = {d}°","und.alt":"அடிவானத்திலிருந்து உயரம் {h}°","c.app":"தெரியும் சூரியன்","c.real":"உண்மைச் சூரியன்","c.x8":"நகர்வு 8 மடங்கு பெரிதாக","c.blue":"நீலம் அதிகம் சிதறும்",
  "fsub":"A கோண முப்பட்டகம் சிறும விலகல் Dm தருகிறது, n = sin((A + Dm)/2)/sin(A/2); ஊதாவுக்கு n சிவப்பை விடச் சற்று அதிகம், எனவே வெள்ளை ஒளி விரிகிறது (நிறப்பிரிகை); கண்ணாடிக்குள் மாறுநிலைக் கோணம் C (sin C = 1/n) ஐ விட அதிகக் கோணத்தில் பரப்பைச் சந்திக்கும் ஒளி முழுமையாக எதிரொளிக்கும்",
  "idea":"கண்ணாடியில் ஒளி மெதுவாகிறது; ஊதா சிவப்பை விடச் சற்று அதிகம் மெதுவாகிறது. எனவே முப்பட்டகம் ஒவ்வொரு நிறத்தையும் வெவ்வேறு அளவு வளைக்கிறது, வெள்ளை ஒளி நிறமாலையாக விரிகிறது. கண்ணாடியிலிருந்து காற்றுக்குச் செல்லும்போது மிகச் சாய்வாக வரும் கதிர் வெளியேற முடியாது: முழுமையாக எதிரொளிக்கும். இழைகளும் வைரங்களும் இந்த உத்தியைப் பயன்படுத்துகின்றன.",
  "p.n":"ஒளிவிலகல் எண் n","p.A":"முப்பட்டகக் கோணம் A","p.i":"உள்ளே உள்ள ஒளி பரப்பைச் சந்திக்கும் கோணம் i",
  "ex.glass":"🔺 கண்ணாடி முப்பட்டக நிறமாலை (பள்ளி ஆய்வகம்)","ex.rainbow":"🌈 மழைக்குப் பின் வானவில்","ex.fibre":"🌐 ஒளி இழை இணையம்","ex.diamond":"💎 வைர மின்னல்",
  "v.C":"மாறுநிலைக் கோணம் C","v.i":"உள்ளே உள்ள ஒளி பரப்பைச் சந்திக்கும் கோணம்","v.rf":"வெளியேறும் கதிரின் கோணம்","v.Dm":"சிறும விலகல் Dm","v.thin":"மெல்லிய முப்பட்டக விலகல் (n − 1)A","v.nrv":"சிவப்பு · ஊதாவுக்கு n","v.sp":"சிவப்பு, ஊதா இடையே கோணம்","v.bow":"ஊதா – சிவப்பு வானவில் கோணம் (நீர்த்துளி)",
  "c.tir":"முழு எதிரொளிப்பு","c.out":"சிறிது வெளியேறும்","c.none":"எந்தக் கதிரும் வெளியேறாது (n sin(A/2) > 1)",
  "t1t":"sin C = 1/n = 1/{n}, எனவே C = {C}°. உள்ளே உள்ள ஒளி {i}° இல் பரப்பைச் சந்திக்கிறது, இது C ஐ விட அதிகம்: முழுமையாக எதிரொளித்து எதுவும் வெளியேறாது.",
  "t1r":"sin C = 1/n = 1/{n}, எனவே C = {C}°. {i}° இல், C ஐ விடக் குறைவு, ஒளியின் ஒரு பகுதி {rf}° க்கு வளைந்து வெளியேறுகிறது.",
  "t2":"{A}° கோணமும் n = {n} உம் உள்ள முப்பட்டகம் ஒளியைச் சிறுமமாக Dm = {Dm}° விலக்குகிறது. ஊதா (n ≈ {nv}) சிவப்பை (n ≈ {nr}) விட அதிகம் வளைகிறது, எனவே நிறங்கள் {sp}° விரிகின்றன.",
  "t2x":"A = {A}°, n = {n} இல் n sin(A/2) > 1: ஒளி இரண்டாம் முகத்திலிருந்து வெளியேற முடியாது, உள்ளேயே முழுமையாக எதிரொளிக்கும்.",
  "t3":"கேளுங்கள்: அதே வடிவில் வெட்டிய கண்ணாடியை விட வைரம் அதிக நிறங்களுடன் மின்னுவது ஏன்? (பெரிய n: சிறிய மாறுநிலைக் கோணம், அதிக நிறப்பிரிகை.)",
  "t4.glass":"நியூட்டன் சூரிய ஒளியைக் கண்ணாடி முப்பட்டகம் வழியே செலுத்தி சிவப்பு முதல் ஊதா வரை கண்டார்; இரண்டாம் முப்பட்டகம் நிறங்களை மீண்டும் வெள்ளையாக்கியது. 45° கண்ணாடி முப்பட்டகம் இருவிழி நோக்கி, பெரிஸ்கோப்பில் ஒளியை முழுமையாக எதிரொளிக்கவும் பயன்படுகிறது.",
  "t4.rainbow":"ஒவ்வொரு மழைத்துளியும் சூரிய ஒளியை விலக்கி, பின்புறத்தில் எதிரொளித்து, மீண்டும் விலக்குகிறது. சூரியனுக்கு நேர் எதிர்ப் புள்ளியிலிருந்து ஊதா சுமார் {bv}° இலும் சிவப்பு சுமார் {br}° இலும் வருகின்றன, எனவே வில் வெளியே சிவப்பு. காண சூரியனை முதுகுப் பக்கம் வைத்து நில்லுங்கள்.",
  "t4.rainbowx":"n = {n} இல் துளி முதன்மை வானவில்லை உருவாக்க முடியாது. நீரின் n = 1.33 சுமார் 42° இல் வில்லைத் தருகிறது.",
  "t4.fibre":"ஒளி இழையில் ஒளி சுவரை C (இங்கு {C}°) ஐ விட அதிகக் கோணத்தில் சந்திப்பதால் மீண்டும் மீண்டும் எதிரொளித்து, குறைந்த இழப்புடன் கிலோமீட்டர்கள் பயணித்து, இணையத் தரவை ஒளித் துடிப்புகளாகக் கொண்டு செல்கிறது.",
  "t4.diamond":"வைரத்தின் பெரிய n = 2.42 மாறுநிலைக் கோணத்தைச் சுமார் 24° ஆக்குகிறது, எனவே மேலிருந்து நுழையும் ஒளி உள்ளே பலமுறை முழுமையாக எதிரொளித்து, நிறங்களாகப் பிரிந்து மேலேயே வெளிவருகிறது: அதுவே மின்னல்.",
  "q1":"பலகையில்: {A}° கோண முப்பட்டகம் n = {n} உள்ள பொருளால் ஆனது. மாறுநிலைக் கோணத்தையும் சிறும விலகு கோணத்தையும் காண்க.",
  "q2":"60° கோண முப்பட்டகம் {D}° சிறும விலகல் தருகிறது. கண்ணாடியின் ஒளிவிலகல் எண்ணைக் காண்க.",
  "q3":"n = {n} உள்ள பொருளிலிருந்து காற்றுக்குச் செல்லும் ஒளிக்கு மாறுநிலைக் கோணத்தைக் காண்க.",
  "q4":"{A}° கோண மெல்லிய முப்பட்டகம் n = {n} உள்ள கண்ணாடியால் ஆனது. அது உண்டாக்கும் விலகலைக் காண்க.",
  "s1x":"n sin(A/2) = {x} > 1: இரண்டாம் முகத்திலிருந்து எந்தக் கதிரும் வெளியேறாது",
  "c.bow":"வானவில்","c.nobow":"இந்த n க்கு வானவில் இல்லை","c.leak":"ஒளி வெளியேறுகிறது","c.core":"உள்ளகம்","c.air":"காற்று","c.inside":"உள்ளே",
  "c.ex.glass":"கண்ணாடி முப்பட்டகம்","c.ex.rainbow":"மழைத்துளி, வானவில்","c.ex.fibre":"ஒளி இழை","c.ex.diamond":"வைரம்"
 },
 kn:{
  "sw.sky1":"ಸೂರ್ಯ ದಿಗಂತದಿಂದ (ನೆಲ ಮತ್ತು ಆಕಾಶ ಸೇರುವಂತೆ ಕಾಣುವ ರೇಖೆ) {h}° ಮೇಲಿದ್ದಾನೆ.","sw.sky2":"ತೆಳು ಗಾಳಿಯಿಂದ ಕೆಳಗಿನ ದಟ್ಟ ಗಾಳಿಗೆ ಹೋಗುವಾಗ ಬೆಳಕು <b>ಬಾಗುತ್ತದೆ</b>. ಆದ್ದರಿಂದ ಸೂರ್ಯ ನಿಜವಾಗಿ ಇರುವುದಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಮೇಲೆ ಕಾಣುತ್ತಾನೆ.","sw.sky3":"ಇಲ್ಲಿ ಅವನು {R}′ ಮೇಲೆ ಕಾಣುತ್ತಾನೆ (′ ಎಂದರೆ ಕೋನದ ನಿಮಿಷಗಳು; 60′ = 1°), ಅಂದರೆ {Rd}°. ಆಕಾಶ ಪ್ರತಿ ನಿಮಿಷ 0.25° ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ದಿಗಂತದ ಬಳಿ ಸೂರ್ಯ ನಿಜವಾಗಿ ಉದಯಿಸುವ ಸುಮಾರು <b>{min} ನಿಮಿಷ</b> ಮೊದಲೇ ಕಾಣುತ್ತಾನೆ.","sw.sky4":"ಗಾಳಿ ನೀಲಿ ಬೆಳಕನ್ನು ಕೆಂಪಿಗಿಂತ ಹೆಚ್ಚು ಚದುರಿಸುತ್ತದೆ: ಅದಕ್ಕೇ ಆಕಾಶ ನೀಲಿ, ಸೂರ್ಯಾಸ್ತ ಕೆಂಪು.","sw.skyTry":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನದ ಸ್ಲೈಡರ್ ಅನ್ನು ಕಡಿಮೆ ಮಾಡಿ (ಸೂರ್ಯ ಆಕಾಶದಲ್ಲಿ ಎತ್ತರ) ಏರಿಕೆ \"R\" ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.","sw.glass":"ಬಿಳಿ ಬೆಳಕು ಗಾಜಿನ ಪಟ್ಟಕದೊಳಗೆ (ಒಂದು ಮೂಲೆ {A}° ಇರುವ ಗಾಜಿನ ತ್ರಿಭುಜ) ಪ್ರವೇಶಿಸುತ್ತದೆ.","sw.rainbow":"ಮಳೆಯ ನಂತರ ಸೂರ್ಯನ ಬೆಳಕು ಮಳೆಹನಿಗಳೊಳಗೆ ಪ್ರವೇಶಿಸುತ್ತದೆ.","sw.fibre":"ಇಂಟರ್ನೆಟ್ ದತ್ತಾಂಶ ಒಯ್ಯುವ ತೆಳು ಗಾಜಿನ ಆಪ್ಟಿಕಲ್ ಫೈಬರ್ ಉದ್ದಕ್ಕೂ ಬೆಳಕು ಸಾಗುತ್ತದೆ.","sw.diamond":"ಬೆಳಕು ಕತ್ತರಿಸಿದ ವಜ್ರದೊಳಗೆ ಪ್ರವೇಶಿಸುತ್ತದೆ.","sw.index":"ವಸ್ತುವಿನ <b>ವಕ್ರೀಕಾರಕ ಸೂಚ್ಯಂಕ</b> {n}: ಅದು ಬೆಳಕನ್ನು ಎಷ್ಟು ನಿಧಾನಗೊಳಿಸಿ ಬಾಗಿಸುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ (ಗಾಳಿಗೆ 1).","sw.bend":"ವಸ್ತುವಿನೊಳಗೆ ಹೋಗುವಾಗ ಅಥವಾ ಹೊರಬರುವಾಗ ಬೆಳಕು <b>ಬಾಗುತ್ತದೆ</b>. ನೇರಳೆ ಕೆಂಪಿಗಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಬಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಿಳಿ ಬೆಳಕು <b>ಬಣ್ಣಗಳಾಗಿ ಹರಡುತ್ತದೆ</b>.","sw.trapped":"ಈ ಸಂಖ್ಯೆಗಳೊಂದಿಗೆ ಬೆಳಕು ಎರಡನೇ ಮುಖದಿಂದ ಹೊರಬರಲಾರದು: ಅದು ಒಳಗೇ ಸಿಕ್ಕಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ.","sw.turn":"ಬೆಳಕು ಸುಮಾರು <b>{Dm}°</b> ತಿರುಗುತ್ತದೆ, ಬಣ್ಣಗಳು ಕೆಂಪಿನಿಂದ ನೇರಳೆವರೆಗೆ {sp}° ಹರಡುತ್ತವೆ.","sw.noBow":"ಈ ಸೂಚ್ಯಂಕದಿಂದ ಹನಿ ಕಾಮನಬಿಲ್ಲು ಮಾಡಲಾರದು. ನೀರಿನ 1.33 ಸುಮಾರು 42° ನಲ್ಲಿ ಕಾಮನಬಿಲ್ಲು ನೀಡುತ್ತದೆ.","sw.bow":"ಪ್ರತಿ ಹನಿ ಬೆಳಕನ್ನು ಬಾಗಿಸಿ, ತನ್ನ ಹಿಂಭಾಗದಿಂದ ಪ್ರತಿಫಲಿಸಿ, ಮತ್ತೆ ಬಾಗಿಸುತ್ತದೆ. ಕೆಂಪು ಸುಮಾರು <b>{br}°</b> ನಲ್ಲಿ, ನೇರಳೆ {bv}° ನಲ್ಲಿ ಹೊರಬರುತ್ತವೆ, ಆದ್ದರಿಂದ ಕೆಂಪು ಕಾಮನಬಿಲ್ಲಿನ ಹೊರ ಅಂಚಿನಲ್ಲಿರುತ್ತದೆ.","sw.tryN":"ಪ್ರಯತ್ನಿಸಿ: ವಕ್ರೀಕಾರಕ ಸೂಚ್ಯಂಕದ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ ಬಣ್ಣದ ಬೀಸಣಿಗೆ ಅಗಲವಾಗುವುದನ್ನು ನೋಡಿ.","sw.tirFibre":"ಗಾಜಿನಿಂದ ಮತ್ತೆ ಗಾಳಿಗೆ ಹೋಗುವಾಗ, ಮೇಲ್ಮೈಯನ್ನು ತುಂಬಾ ಓರೆಯಾಗಿ ತಲುಪುವ ಬೆಳಕು ಹೊರಬರಲಾರದು: ಅದು ಒಳಗೇ ಹಿಂದಿರುಗುತ್ತದೆ. ಇದೇ <b>ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ</b>. ಇದರ ಮಿತಿ <b>ಕ್ರಾಂತಿಕೋನ</b>.","sw.tirDiamond":"ವಜ್ರದಿಂದ ಮತ್ತೆ ಗಾಳಿಗೆ ಹೋಗುವಾಗ, ಮೇಲ್ಮೈಯನ್ನು ತುಂಬಾ ಓರೆಯಾಗಿ ತಲುಪುವ ಬೆಳಕು ಹೊರಬರಲಾರದು: ಅದು ಒಳಗೇ ಹಿಂದಿರುಗುತ್ತದೆ. ಇದೇ <b>ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ</b>. ಇದರ ಮಿತಿ <b>ಕ್ರಾಂತಿಕೋನ</b>.","sw.crit":"ಸೂಚ್ಯಂಕ {n} ಗೆ ಕ್ರಾಂತಿಕೋನ <b>{C}°</b>. ಒಳಗಿನ ಬೆಳಕು ಮೇಲ್ಮೈಯನ್ನು {i}° ನಲ್ಲಿ ತಲುಪುತ್ತದೆ, ಇದು {C}° ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದು <b>ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ</b>: ಯಾವುದೂ ಹೊರಹೋಗುವುದಿಲ್ಲ.","sw.critOut":"ಸೂಚ್ಯಂಕ {n} ಗೆ ಕ್ರಾಂತಿಕೋನ <b>{C}°</b>. ಒಳಗಿನ ಬೆಳಕು ಮೇಲ್ಮೈಯನ್ನು {i}° ನಲ್ಲಿ ತಲುಪುತ್ತದೆ, ಇದು {C}° ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ <b>ಅದರ ಸ್ವಲ್ಪ ಭಾಗ ಗಾಳಿಗೆ ಹೊರಹೋಗುತ್ತದೆ</b>.","sw.fibre2":"ಮತ್ತೆ ಮತ್ತೆ ಪ್ರತಿಫಲಿಸುತ್ತಾ ಬೆಳಕು ಫೈಬರ್ ಉದ್ದಕ್ಕೂ ಕಿಲೋಮೀಟರ್‌ಗಟ್ಟಲೆ ದತ್ತಾಂಶ ಒಯ್ಯುತ್ತದೆ.","sw.diamond2":"ವಜ್ರದ ಸೂಚ್ಯಂಕ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದರ ಕ್ರಾಂತಿಕೋನ ಚಿಕ್ಕದು. ಬೆಳಕು ಒಳಗೆ ಸುತ್ತಿ ಸುತ್ತಿ ಮೇಲಿನಿಂದ ಹೊರಬರುತ್ತದೆ: ಅದೇ ಹೊಳಪು.","sw.tryFibre":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನದ ಸ್ಲೈಡರ್ ಅನ್ನು {C}° ಗಿಂತ ಕೆಳಗೆ ಇಳಿಸಿ \"ಬೆಳಕು ಹೊರಹೋಗುತ್ತದೆ\" ಗುರುತು ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.tryDiamond":"ಪ್ರಯತ್ನಿಸಿ: ಕೋನದ ಸ್ಲೈಡರ್ ಅನ್ನು {C}° ಗಿಂತ ಕೆಳಗೆ ಇಳಿಸಿ ಬೆಳಕು ಪ್ರತಿಫಲಿಸುವ ಬದಲು ಹೊರಬರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪಟ್ಟಕ, ವರ್ಣ ವಿಭಜನೆ, ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ",
  "ex.sky":"🌅 ಸೂರ್ಯೋದಯ, ಮಿನುಗುವ ನಕ್ಷತ್ರಗಳು, ನೀಲಿ ಆಕಾಶ","u.min":"ನಿಮಿ","v.h":"ದಿಗಂತದಿಂದ ಎತ್ತರ h","v.R":"ವಾತಾವರಣದ ವಕ್ರೀಭವನದಿಂದ ಏರಿಕೆ","v.min":"ಸೂರ್ಯ ಇಷ್ಟು ಮೊದಲೇ ಕಾಣುತ್ತಾನೆ","k1":"ದಿಗಂತದಿಂದ {h}° ಎತ್ತರದಲ್ಲಿರುವ ಸೂರ್ಯನ ಬೆಳಕು ಕೆಳಗಿನ ಸಾಂದ್ರ ಗಾಳಿಯನ್ನು ಪ್ರವೇಶಿಸುವಾಗ ಬಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸೂರ್ಯ ನಿಜಕ್ಕಿಂತ {R}′ ಎತ್ತರದಲ್ಲಿ ಕಾಣುತ್ತಾನೆ. ಆಕಾಶ ನಿಮಿಷಕ್ಕೆ 0.25° ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ದಿಗಂತದ ಬಳಿ ಸೂರ್ಯ ಸುಮಾರು {m} ನಿಮಿಷ ಮೊದಲೇ ಕಾಣುತ್ತಾನೆ (ಮುಳುಗಿದ ನಂತರವೂ), ಪ್ರತಿ ತುದಿಯಲ್ಲಿ ಸುಮಾರು 2 ನಿಮಿಷ.","k2":"ನಕ್ಷತ್ರಗಳು ಮಿನುಗುತ್ತವೆ: ಅವುಗಳ ಬೆಳಕು ಬೇರೆ ಬೇರೆ ತಾಪ ಮತ್ತು ಸಾಂದ್ರತೆಯ ಚಲಿಸುವ ಗಾಳಿಯ ಪದರಗಳ ಮೂಲಕ ಹಾದು ಸ್ವಲ್ಪ ಅತ್ತಿತ್ತ ಬಾಗುತ್ತದೆ, ಹೊಳಪು ಏರಿಳಿಯುತ್ತದೆ. ಗ್ರಹಗಳು ಹತ್ತಿರವಿದ್ದು ಸಣ್ಣ ತಟ್ಟೆಗಳಂತೆ ಕಾಣುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವು ಬಹುತೇಕ ಮಿನುಗುವುದಿಲ್ಲ.","k3":"ಬೆಳಕಿನ ಚದುರುವಿಕೆ: ಗಾಳಿಯ ಸಣ್ಣ ಅಣುಗಳು ಕೆಂಪಿಗಿಂತ ನೀಲಿ ಬೆಳಕನ್ನು ಬಹಳ ಹೆಚ್ಚು ಚದುರಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಆಕಾಶ ನೀಲಿಯಾಗಿ ಕಾಣುತ್ತದೆ. ಸೂರ್ಯೋದಯ ಮತ್ತು ಸೂರ್ಯಾಸ್ತದಲ್ಲಿ ಬೆಳಕು ಬಹಳ ಹೆಚ್ಚು ಗಾಳಿಯನ್ನು ದಾಟುತ್ತದೆ, ನೀಲಿ ಚದುರಿಹೋಗಿ ಸೂರ್ಯ ಕೆಂಪಾಗಿ ಕಾಣುತ್ತಾನೆ. ಧೂಳು ಅಥವಾ ಹೊಗೆಯ ಕೋಣೆಯಲ್ಲಿ ಬೆಳಕಿನ ಕಿರಣ ಟಿಂಡಾಲ್ ಪರಿಣಾಮ ತೋರಿಸುತ್ತದೆ. ಗಾಳಿ ಇಲ್ಲದಿದ್ದರೆ ಆಕಾಶ ಕಪ್ಪಾಗಿ ಕಾಣುತ್ತದೆ, ಗಗನಯಾತ್ರಿಗಳು ನೋಡುವಂತೆ.","k4":"ವಸ್ತುಗಳ ಬಣ್ಣಗಳು: ಹಸಿರು ಎಲೆ ಹಸಿರನ್ನು ಪ್ರತಿಫಲಿಸಿ ಉಳಿದ ಬಣ್ಣಗಳನ್ನು ಹೀರುತ್ತದೆ; ಕೆಂಪು ಸೋಸುಕ ಕೆಂಪನ್ನು ಮಾತ್ರ ಬಿಡುತ್ತದೆ, ಉಳಿದವನ್ನು ಹೀರುತ್ತದೆ. ಕೇವಲ ಕೆಂಪು ಬೆಳಕಿನಲ್ಲಿ ಹಸಿರು ಎಲೆ ಬಹುತೇಕ ಕಪ್ಪಾಗಿ ಕಾಣುತ್ತದೆ.","k5":"ಕೇಳಿ: ಅಪಾಯದ ಸಂಕೇತಗಳು ಮತ್ತು ಬ್ರೇಕ್ ದೀಪಗಳು ಏಕೆ ಕೆಂಪು? (ಕೆಂಪು ಬೆಳಕು ಅತಿ ಕಡಿಮೆ ಚದುರುತ್ತದೆ, ಆದ್ದರಿಂದ ಮಂಜು, ಹೊಗೆಯಲ್ಲೂ ದೂರದಿಂದ ಕಾಣುತ್ತದೆ.)","q1s":"ಫಲಕದಲ್ಲಿ: ಸೂರ್ಯ ದಿಗಂತದಿಂದ {h}° ಎತ್ತರದಲ್ಲಿದ್ದಾನೆ ಮತ್ತು ವಾತಾವರಣದ ವಕ್ರೀಭವನ ಅವನನ್ನು ಸುಮಾರು {R}′ ಮೇಲೆ ತೋರಿಸುತ್ತದೆ. ಆಕಾಶ ಪ್ರತಿ ನಿಮಿಷ 0.25° ತಿರುಗುತ್ತದೆ. ವಕ್ರೀಭವನದಿಂದ ಸೂರ್ಯ ಸುಮಾರು ಎಷ್ಟು ನಿಮಿಷ ಮೊದಲೇ ಕಾಣುತ್ತಾನೆ?","s1s":"1′ = 1/60°, ಆದ್ದರಿಂದ {R}′ = {d}°","und.alt":"ದಿಗಂತದಿಂದ ಎತ್ತರ {h}°","c.app":"ಕಾಣುವ ಸೂರ್ಯ","c.real":"ನಿಜವಾದ ಸೂರ್ಯ","c.x8":"ಸರಿತ 8 ಪಟ್ಟು ದೊಡ್ಡದಾಗಿ","c.blue":"ನೀಲಿ ಹೆಚ್ಚು ಚದುರುತ್ತದೆ",
  "fsub":"ಕೋನ A ಇರುವ ಪಟ್ಟಕ ಕನಿಷ್ಠ ವಿಚಲನ Dm ನೀಡುತ್ತದೆ, n = sin((A + Dm)/2)/sin(A/2); ನೇರಳೆಗೆ n ಕೆಂಪಿಗಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಬಿಳಿ ಬೆಳಕು ಹರಡುತ್ತದೆ (ವರ್ಣ ವಿಭಜನೆ); ಗಾಜಿನೊಳಗೆ ಕ್ರಾಂತಿಕೋನ C (sin C = 1/n) ಗಿಂತ ಹೆಚ್ಚು ಕೋನದಲ್ಲಿ ಮೇಲ್ಮೈ ತಲುಪುವ ಬೆಳಕು ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ",
  "idea":"ಗಾಜಿನಲ್ಲಿ ಬೆಳಕು ನಿಧಾನವಾಗುತ್ತದೆ, ನೇರಳೆ ಕೆಂಪಿಗಿಂತ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ನಿಧಾನವಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ ಪಟ್ಟಕ ಪ್ರತಿ ಬಣ್ಣವನ್ನು ಬೇರೆ ಬೇರೆ ಪ್ರಮಾಣದಲ್ಲಿ ಬಾಗಿಸುತ್ತದೆ, ಬಿಳಿ ಬೆಳಕು ರೋಹಿತವಾಗಿ ಹರಡುತ್ತದೆ. ಗಾಜಿನಿಂದ ಗಾಳಿಗೆ ಹೋಗುವಾಗ ತುಂಬಾ ಓರೆಯಾಗಿ ತಾಕುವ ಕಿರಣ ಹೊರಬರಲೇ ಸಾಧ್ಯವಿಲ್ಲ: ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ. ತಂತುಗಳು, ವಜ್ರಗಳು ಇದೇ ತಂತ್ರ ಬಳಸುತ್ತವೆ.",
  "p.n":"ವಕ್ರೀಕಾರಕ ಸೂಚ್ಯಂಕ n","p.A":"ಪಟ್ಟಕದ ಕೋನ A","p.i":"ಒಳಗಿನ ಬೆಳಕು ಮೇಲ್ಮೈ ತಲುಪುವ ಕೋನ i",
  "ex.glass":"🔺 ಗಾಜಿನ ಪಟ್ಟಕದ ರೋಹಿತ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.rainbow":"🌈 ಮಳೆಯ ನಂತರ ಕಾಮನಬಿಲ್ಲು","ex.fibre":"🌐 ದೃಕ್ ತಂತು ಅಂತರ್ಜಾಲ","ex.diamond":"💎 ವಜ್ರದ ಹೊಳಪು",
  "v.C":"ಕ್ರಾಂತಿಕೋನ C","v.i":"ಒಳಗಿನ ಬೆಳಕು ಮೇಲ್ಮೈ ತಲುಪುವ ಕೋನ","v.rf":"ಹೊರಬರುವ ಕಿರಣದ ಕೋನ","v.Dm":"ಕನಿಷ್ಠ ವಿಚಲನ Dm","v.thin":"ತೆಳು ಪಟ್ಟಕದ ವಿಚಲನ (n − 1)A","v.nrv":"ಕೆಂಪು · ನೇರಳೆಗೆ n","v.sp":"ಕೆಂಪು, ನೇರಳೆ ನಡುವಿನ ಕೋನ","v.bow":"ನೇರಳೆ – ಕೆಂಪು ಕಾಮನಬಿಲ್ಲು ಕೋನ (ನೀರಿನ ಹನಿ)",
  "c.tir":"ಪೂರ್ಣ ಪ್ರತಿಫಲನ","c.out":"ಸ್ವಲ್ಪ ಹೊರಬರುತ್ತದೆ","c.none":"ಯಾವ ಕಿರಣವೂ ಹೊರಬರುವುದಿಲ್ಲ (n sin(A/2) > 1)",
  "t1t":"sin C = 1/n = 1/{n}, ಆದ್ದರಿಂದ C = {C}°. ಒಳಗಿನ ಬೆಳಕು {i}° ನಲ್ಲಿ ಮೇಲ್ಮೈ ತಲುಪುತ್ತದೆ, ಇದು C ಗಿಂತ ಹೆಚ್ಚು: ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸಿ ಏನೂ ಹೊರಬರುವುದಿಲ್ಲ.",
  "t1r":"sin C = 1/n = 1/{n}, ಆದ್ದರಿಂದ C = {C}°. {i}° ನಲ್ಲಿ, C ಗಿಂತ ಕಡಿಮೆ, ಬೆಳಕಿನ ಒಂದು ಭಾಗ {rf}° ಗೆ ಬಾಗಿ ಹೊರಬರುತ್ತದೆ.",
  "t2":"{A}° ಕೋನ, n = {n} ಇರುವ ಪಟ್ಟಕ ಬೆಳಕನ್ನು ಕನಿಷ್ಠ Dm = {Dm}° ವಿಚಲಿಸುತ್ತದೆ. ನೇರಳೆ (n ≈ {nv}) ಕೆಂಪಿಗಿಂತ (n ≈ {nr}) ಹೆಚ್ಚು ಬಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಣ್ಣಗಳು {sp}° ಹರಡುತ್ತವೆ.",
  "t2x":"A = {A}°, n = {n} ಆದಾಗ n sin(A/2) > 1: ಬೆಳಕು ಎರಡನೇ ಮುಖದಿಂದ ಹೊರಬರಲಾರದು, ಒಳಗೇ ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಅದೇ ಆಕಾರದಲ್ಲಿ ಕತ್ತರಿಸಿದ ಗಾಜಿಗಿಂತ ವಜ್ರ ಹೆಚ್ಚು ಬಣ್ಣಗಳಿಂದ ಏಕೆ ಹೊಳೆಯುತ್ತದೆ? (ದೊಡ್ಡ n: ಚಿಕ್ಕ ಕ್ರಾಂತಿಕೋನ, ಹೆಚ್ಚು ವರ್ಣ ವಿಭಜನೆ.)",
  "t4.glass":"ನ್ಯೂಟನ್ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಗಾಜಿನ ಪಟ್ಟಕದ ಮೂಲಕ ಹಾಯಿಸಿ ಕೆಂಪಿನಿಂದ ನೇರಳೆಯವರೆಗೆ ಕಂಡರು; ಎರಡನೇ ಪಟ್ಟಕ ಬಣ್ಣಗಳನ್ನು ಮತ್ತೆ ಬಿಳಿಯಾಗಿಸಿತು. 45° ಗಾಜಿನ ಪಟ್ಟಕವನ್ನು ದುರ್ಬೀನು, ಪೆರಿಸ್ಕೋಪ್‌ಗಳಲ್ಲಿ ಬೆಳಕನ್ನು ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸಲು ಸಹ ಬಳಸುತ್ತಾರೆ.",
  "t4.rainbow":"ಪ್ರತಿ ಮಳೆಹನಿ ಸೂರ್ಯನ ಬೆಳಕನ್ನು ವಕ್ರೀಕರಿಸಿ, ಹಿಂಭಾಗದಲ್ಲಿ ಪ್ರತಿಫಲಿಸಿ, ಮತ್ತೆ ವಕ್ರೀಕರಿಸುತ್ತದೆ. ಸೂರ್ಯನ ಎದುರಿನ ಬಿಂದುವಿನಿಂದ ನೇರಳೆ ಸುಮಾರು {bv}° ನಲ್ಲಿ, ಕೆಂಪು ಸುಮಾರು {br}° ನಲ್ಲಿ ಬರುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಿಲ್ಲು ಹೊರಗೆ ಕೆಂಪು. ನೋಡಲು ಸೂರ್ಯನನ್ನು ಬೆನ್ನ ಹಿಂದೆ ಇಟ್ಟು ನಿಲ್ಲಿ.",
  "t4.rainbowx":"n = {n} ಆದಾಗ ಹನಿ ಪ್ರಾಥಮಿಕ ಕಾಮನಬಿಲ್ಲು ರೂಪಿಸಲಾರದು. ನೀರಿನ n = 1.33 ಸುಮಾರು 42° ನಲ್ಲಿ ಬಿಲ್ಲು ನೀಡುತ್ತದೆ.",
  "t4.fibre":"ದೃಕ್ ತಂತುವಿನಲ್ಲಿ ಬೆಳಕು ಗೋಡೆಯನ್ನು C (ಇಲ್ಲಿ {C}°) ಗಿಂತ ಹೆಚ್ಚು ಕೋನದಲ್ಲಿ ತಾಕುವುದರಿಂದ ಮತ್ತೆ ಮತ್ತೆ ಪ್ರತಿಫಲಿಸಿ ಕಡಿಮೆ ನಷ್ಟದೊಂದಿಗೆ ಕಿಲೋಮೀಟರ್‌ಗಳಷ್ಟು ಸಾಗಿ, ಅಂತರ್ಜಾಲ ಮಾಹಿತಿಯನ್ನು ಬೆಳಕಿನ ಮಿಡಿತಗಳಾಗಿ ಒಯ್ಯುತ್ತದೆ.",
  "t4.diamond":"ವಜ್ರದ ದೊಡ್ಡ n = 2.42 ಕ್ರಾಂತಿಕೋನವನ್ನು ಸುಮಾರು 24° ಮಾತ್ರ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೇಲಿನಿಂದ ಬಂದ ಬೆಳಕು ಒಳಗೆ ಹಲವು ಬಾರಿ ಪೂರ್ಣವಾಗಿ ಪ್ರತಿಫಲಿಸಿ, ಬಣ್ಣಗಳಾಗಿ ಒಡೆದು ಮೇಲಿನಿಂದಲೇ ಹೊರಬರುತ್ತದೆ: ಅದೇ ಹೊಳಪು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {A}° ಕೋನದ ಪಟ್ಟಕ n = {n} ಇರುವ ವಸ್ತುವಿನಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ. ಕ್ರಾಂತಿಕೋನ ಮತ್ತು ಕನಿಷ್ಠ ವಿಚಲನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"60° ಕೋನದ ಪಟ್ಟಕ {D}° ಕನಿಷ್ಠ ವಿಚಲನ ನೀಡುತ್ತದೆ. ಗಾಜಿನ ವಕ್ರೀಕಾರಕ ಸೂಚ್ಯಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"n = {n} ಇರುವ ವಸ್ತುವಿನಿಂದ ಗಾಳಿಗೆ ಹೋಗುವ ಬೆಳಕಿಗೆ ಕ್ರಾಂತಿಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{A}° ಕೋನದ ತೆಳು ಪಟ್ಟಕ n = {n} ಇರುವ ಗಾಜಿನಿಂದ ಮಾಡಲ್ಪಟ್ಟಿದೆ. ಅದು ಉಂಟುಮಾಡುವ ವಿಚಲನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1x":"n sin(A/2) = {x} > 1: ಎರಡನೇ ಮುಖದಿಂದ ಯಾವ ಕಿರಣವೂ ಹೊರಬರುವುದಿಲ್ಲ",
  "c.bow":"ಕಾಮನಬಿಲ್ಲು","c.nobow":"ಈ n ಗೆ ಕಾಮನಬಿಲ್ಲು ಇಲ್ಲ","c.leak":"ಬೆಳಕು ಹೊರಹೋಗುತ್ತದೆ","c.core":"ತಿರುಳು","c.air":"ಗಾಳಿ","c.inside":"ಒಳಗೆ",
  "c.ex.glass":"ಗಾಜಿನ ಪಟ್ಟಕ","c.ex.rainbow":"ಮಳೆಹನಿ, ಕಾಮನಬಿಲ್ಲು","c.ex.fibre":"ದೃಕ್ ತಂತು","c.ex.diamond":"ವಜ್ರ"
 }
},
kw:{
  en:{law:["twinkl","atmospheric refraction","blue sky","sky blue","sky is blue","red sunset","scattering of light","before sunrise","prism","dispersion of light","minimum deviation","angle of deviation","total internal reflection","critical angle"],
    ex:{sky:["twinkl","sunrise","sunset","blue sky","horizon"],glass:["glass prism","newton's prism","white light"],rainbow:["rainbow","after rain"],fibre:["fibre internet","fiber internet","fibre optic cable","broadband"],diamond:["diamond ring sparkle","diamond cut","brilliant cut","facets"]},
    param:{n:["index"],A:["angle"]},
    pb:["twinkl","atmospheric refraction","blue sky","sky blue","sky is blue","red sunset","scattering of light","before sunrise","dispersion of light","minimum deviation","glass prism"],
    pa:["prism angle","angle of the prism","angle of prism","prism of angle","refracting angle","apex"],dm:["minimum deviation","deviation"],inc:["hits","meets","at ","ray at","light inside"],
    dia:["diamond"],wat:["water","raindrop","rain drop"],gla:["glass"]},
  es:{law:["titila","refracción atmosférica","cielo azul","cielo es azul","dispersión de la luz solar","prisma","descomposición de la luz","dispersión cromática","desviación mínima","reflexión total","ángulo crítico"],
    ex:{sky:["titila","amanecer","atardecer","cielo azul","horizonte"],glass:["prisma de vidrio","luz blanca"],rainbow:["arcoíris","arco iris"],fibre:["internet por fibra","fibra óptica","cable de fibra"],diamond:["talla del diamante","facetas"]},
    param:{n:["índice"],A:["ángulo"]},
    pb:["titila","refracción atmosférica","cielo azul","cielo es azul","dispersión de la luz solar","descomposición de la luz","dispersión cromática","desviación mínima","prisma de vidrio"],
    pa:["ángulo del prisma","prisma de"],dm:["desviación mínima","desviación"],inc:["incide","llega"],
    dia:["diamante"],wat:["agua","gota de lluvia"],gla:["vidrio"]},
  hi:{law:["टिमटिमा","वायुमंडलीय अपवर्तन","नीला आकाश","आकाश नीला","प्रकाश का प्रकीर्णन","सूर्योदय से पहले","प्रिज्म","वर्ण विक्षेपण","न्यूनतम विचलन","पूर्ण आंतरिक परावर्तन","क्रांतिक कोण"],
    ex:{sky:["टिमटिमा","सूर्योदय","सूर्यास्त","क्षितिज"],glass:["काँच का प्रिज्म","कांच का प्रिज्म","श्वेत प्रकाश"],rainbow:["इंद्रधनुष"],fibre:["प्रकाशिक तंतु","ऑप्टिकल फाइबर","फाइबर इंटरनेट"],diamond:["हीरे के फलक","हीरे की कटाई"]},
    param:{n:["अपवर्तनांक"],A:["प्रिज्म कोण"]},
    pb:["टिमटिमा","वायुमंडलीय अपवर्तन","नीला आकाश","आकाश नीला","प्रकाश का प्रकीर्णन","सूर्योदय से पहले","प्रिज्म","वर्ण विक्षेपण","न्यूनतम विचलन"],
    pa:["प्रिज्म कोण","प्रिज्म का कोण"],dm:["न्यूनतम विचलन","विचलन"],inc:["टकरा","मिलता"],
    dia:["हीरा","हीरे"],wat:["पानी","बूँद"],gla:["काँच","कांच"]},
  te:{law:["మిణుకుమ","వాతావరణ వక్రీభవన","నీలి ఆకాశ","కాంతి పరిక్షేపణ","సూర్యోదయానికి ముందే","పట్టకం","పట్టకము","విక్షేపణ","కనిష్ఠ విచలన","సంపూర్ణ అంతర పరావర్తన","సందిగ్ధ కోణ"],
    ex:{sky:["మిణుకుమ","సూర్యోదయ","సూర్యాస్తమయ","క్షితిజ"],glass:["గాజు పట్టక","తెల్లని కాంతి"],rainbow:["ఇంద్రధనుస్సు"],fibre:["దృశా తంతు","ఆప్టికల్ ఫైబర్","ఫైబర్ ఇంటర్నెట్"],diamond:["వజ్రపు ముఖాలు","వజ్రపు కోత"]},
    param:{n:["వక్రీభవన గుణకం"],A:["పట్టక కోణం"]},
    pb:["మిణుకుమ","వాతావరణ వక్రీభవన","నీలి ఆకాశ","కాంతి పరిక్షేపణ","సూర్యోదయానికి ముందే","పట్టకం","పట్టకము","పట్టకంలో","విక్షేపణ","కనిష్ఠ విచలన"],
    pa:["పట్టక కోణం","పట్టకపు కోణం"],dm:["కనిష్ఠ విచలన","విచలన"],inc:["తాకు"],
    dia:["వజ్ర"],wat:["నీటి","వాన బిందు"],gla:["గాజు"]},
  ta:{law:["மின்னுகின்ற","வளிமண்டல ஒளிவிலகல்","நீல வான","ஒளிச் சிதறல்","சூரிய உதயத்திற்கு முன்","முப்பட்டக","நிறப்பிரிகை","சிறும விலகு","முழு அக எதிரொளிப்பு","மாறுநிலைக் கோண"],
    ex:{sky:["மின்னு","சூரிய உதய","அடிவான"],glass:["கண்ணாடி முப்பட்டக","வெள்ளை ஒளி"],rainbow:["வானவில்"],fibre:["ஒளி இழை","ஆப்டிகல் ஃபைபர்","ஃபைபர் இணைய"],diamond:["வைரத்தின் பட்டைகள்","வைர வெட்டு"]},
    param:{n:["ஒளிவிலகல் எண்"],A:["முப்பட்டகக் கோணம்"]},
    pb:["மின்னுகின்ற","வளிமண்டல ஒளிவிலகல்","நீல வான","ஒளிச் சிதறல்","சூரிய உதயத்திற்கு முன்","முப்பட்டக","நிறப்பிரிகை","சிறும விலகு"],
    pa:["முப்பட்டகக் கோணம்","முப்பட்டகத்தின் கோணம்"],dm:["சிறும விலகு","விலகு"],inc:["சந்திக்"],
    dia:["வைர"],wat:["நீர்","மழைத்துளி"],gla:["கண்ணாடி"]},
  kn:{law:["ಮಿನುಗು","ವಾತಾವರಣದ ವಕ್ರೀಭವನ","ನೀಲಿ ಆಕಾಶ","ಬೆಳಕಿನ ಚದುರುವಿಕೆ","ಸೂರ್ಯೋದಯಕ್ಕೆ ಮೊದಲೇ","ಪಟ್ಟಕ","ವರ್ಣ ವಿಭಜನೆ","ಕನಿಷ್ಠ ವಿಚಲನ","ಪೂರ್ಣ ಆಂತರಿಕ ಪ್ರತಿಫಲನ","ಕ್ರಾಂತಿಕೋನ"],
    ex:{sky:["ಮಿನುಗು","ಸೂರ್ಯೋದಯ","ಸೂರ್ಯಾಸ್ತ","ದಿಗಂತ"],glass:["ಗಾಜಿನ ಪಟ್ಟಕ","ಬಿಳಿ ಬೆಳಕು"],rainbow:["ಕಾಮನಬಿಲ್ಲು"],fibre:["ದೃಕ್ ತಂತು","ಆಪ್ಟಿಕಲ್ ಫೈಬರ್","ಫೈಬರ್ ಅಂತರ್ಜಾಲ"],diamond:["ವಜ್ರದ ಮುಖಗಳು","ವಜ್ರದ ಕತ್ತರಿಸುವಿಕೆ"]},
    param:{n:["ವಕ್ರೀಕಾರಕ ಸೂಚ್ಯಂಕ"],A:["ಪಟ್ಟಕದ ಕೋನ"]},
    pb:["ಮಿನುಗು","ವಾತಾವರಣದ ವಕ್ರೀಭವನ","ನೀಲಿ ಆಕಾಶ","ಬೆಳಕಿನ ಚದುರುವಿಕೆ","ಸೂರ್ಯೋದಯಕ್ಕೆ ಮೊದಲೇ","ಪಟ್ಟಕ","ವರ್ಣ ವಿಭಜನೆ","ಕನಿಷ್ಠ ವಿಚಲನ"],
    pa:["ಪಟ್ಟಕದ ಕೋನ"],dm:["ಕನಿಷ್ಠ ವಿಚಲನ","ವಿಚಲನ"],inc:["ತಾಕು"],
    dia:["ವಜ್ರ"],wat:["ನೀರು","ಮಳೆಹನಿ"],gla:["ಗಾಜು","ಗಾಜಿನ"]}
}
});
})(window.TB);
