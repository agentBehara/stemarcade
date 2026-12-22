// 3D Shapes: Nets, Views, Surface Area & Shortest Paths — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='shapes3d', tx=TB.tr(ID);
const C30=Math.cos(30*RAD), S30=0.5;
const poly=(c,P,fill,stroke)=>{ c.beginPath(); P.forEach((Q,i)=>i?c.lineTo(Q[0],Q[1]):c.moveTo(Q[0],Q[1])); c.closePath(); if(fill){ c.fillStyle=fill; c.fill(); } if(stroke){ c.strokeStyle=stroke; c.lineWidth=2; c.stroke(); } };
const FACES=['#ef9a9a','#90caf9','#a5d6a7','#ffe082','#ce93d8','#80cbc4'];
TB.topic({
id:ID, subj:'math', ord:135, short:"SA = 2(lb + bh + hl)",
hint:["length"],
formula:'SA = 2(lb + bh + hl)',
route:[{kw:'sb',s:8}],   // net / unfold / isometric / ant-on-a-box words beat triangle (Heron) and optics-prism prompts
params:{ l:{l:'p.l',u:'cm',min:0.5,max:300,step:0.5,kind:'length'}, w:{l:'p.w',u:'cm',min:0.5,max:300,step:0.5,kind:'length'}, h:{l:'p.h',u:'cm',min:0.5,max:300,step:0.5,kind:'length'} },
examples:[
  {id:'gift',set:{l:30,w:20,h:10}},
  {id:'tent',set:{l:200,w:100,h:80}},
  {id:'pyramid',set:{l:10,w:10,h:12}},
  {id:'blocks',set:{l:4,w:3,h:3}},
  {id:'ant',set:{l:12,w:4,h:5}}
],
calc(p){ const l=Math.max(+p.l||1,0.01), w=Math.max(+p.w||1,0.01), h=Math.max(+p.h||1,0.01);
  const box=2*(l*w+w*h+h*l), s=Math.hypot(w/2,h), tent=w*h+l*w+2*l*s, sl=Math.hypot(w/2,h), pyr=w*w+2*w*sl;
  const P=[[Math.hypot(l,w+h),'l','w + h'],[Math.hypot(w,l+h),'w','l + h'],[Math.hypot(h,l+w),'h','l + w']].sort((a,b)=>a[0]-b[0]);
  const nx=clamp(Math.round(l),1,6), ny=clamp(Math.round(w),1,5), H=clamp(Math.round(h),1,5); let cubes=0; const hm=[];
  for(let i=0;i<nx;i++){ hm.push([]); for(let j=0;j<ny;j++){ const v=Math.max(1,H-Math.floor((i+j)/2)); hm[i].push(v); cubes+=v; } }
  return {l,w,h,box,s,tent,sl,pyr,P,nx,ny,H,hm,cubes,V:l*w*h}; },
vals(p,r,ex){ const C=v=>fmt(v)+' cm', A=v=>fmt(v)+' cm²';
  if(ex.id==='tent') return [[tx('v.slant'),C(r.s)],[tx('v.tri'),'2 × ½ × '+fmt(r.w)+' × '+fmt(r.h)+' = '+A(r.w*r.h)],[tx('v.rects'),A(r.l*r.w+2*r.l*r.s)],[tx('v.sa'),A(r.tent)],['F, V, E','5, 6, 9']];
  if(ex.id==='pyramid') return [[tx('v.slant'),C(r.sl)],[tx('v.base'),A(r.w*r.w)],[tx('v.tris'),'4 × ½ × '+fmt(r.w)+' × '+fmt(r.sl)+' = '+A(2*r.w*r.sl)],[tx('v.sa'),A(r.pyr)],['F, V, E','5, 5, 8']];
  if(ex.id==='blocks') return [[tx('v.cubes'),String(r.cubes)],[tx('v.foot'),r.nx+' × '+r.ny],[tx('v.tall'),String(r.H)]];
  if(ex.id==='ant') return [[tx('v.path')+' 1',C(r.P[0][0])],[tx('v.path')+' 2',C(r.P[1][0])],[tx('v.path')+' 3',C(r.P[2][0])],[tx('v.short'),C(r.P[0][0])]];
  return [[tx('v.faces'),'2 × ('+fmt(r.l*r.w)+' + '+fmt(r.w*r.h)+' + '+fmt(r.h*r.l)+')'],[tx('v.sa'),A(r.box)],[tx('v.vol'),fmt(r.V)+' cm³'],['F, V, E','6, 8, 12']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f=fmt, l=f(r.l), w=f(r.w), h=f(r.h), id=ex.id, N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  const net=S('net'), v={l,w,h,lw:f(r.l*r.w),wh:f(r.w*r.h),hl:f(r.h*r.l),w2:f(r.w/2)};
  if(id==='gift'){ v.e=eq(2*(N(r.l*r.w)+N(r.w*r.h)+N(r.h*r.l)),r.box); v.box=f(r.box);
    out.push(S('giftQ',v)); out.push(net);
    out.push(S('giftNet',v));
    out.push(S('giftSum',v));
    out.push(S('giftTry')); return out; }
  if(id==='tent'){ Object.assign(v,{s:f(r.s),e1:eq(2*N(r.l)*N(r.s),2*r.l*r.s),ls2:f(2*r.l*r.s),e2:eq(N(r.w*r.h)+N(r.l*r.w)+N(2*r.l*r.s),r.tent),T:f(r.tent)});
    out.push(S('tentQ',v)); out.push(net);
    out.push(S(Math.abs(r.s-N(r.s))<1e-9?'tentNet':'tentNetA',v));
    out.push(S('tentSum',v));
    out.push(S('tentTry')); return out; }
  if(id==='pyramid'){ Object.assign(v,{sl:f(r.sl),ww:f(r.w*r.w),e1:eq(2*N(r.w)*N(r.sl),2*r.w*r.sl),t4:f(2*r.w*r.sl),e2:eq(N(r.w*r.w)+N(2*r.w*r.sl),r.pyr),P:f(r.pyr)});
    out.push(S('pyrQ',v)+(Math.abs(r.l-r.w)>1e-9?' '+S('pyrNote'):'')); out.push(net);
    out.push(S(Math.abs(r.sl-N(r.sl))<1e-9?'pyrNet':'pyrNetA',v));
    out.push(S('pyrSum',v));
    out.push(S('pyrTry')); return out; }
  if(id==='blocks'){ const o={nx:r.nx,ny:r.ny,H:r.H,n:r.cubes};
    out.push(S('blocksQ',o));
    out.push(S('iso'));
    out.push(S('count',o));
    out.push(S('plan'));
    out.push(S('blocksTry')); return out; }
  const P=r.P;
  Object.assign(v,{p0:f(P[0][0]),p1:f(P[1][0]),p2:f(P[2][0]),x:f(r[P[0][1]]),y:f(P[0][2]==='w + h'?r.w+r.h:P[0][2]==='l + h'?r.l+r.h:r.l+r.w)});
  out.push(S('antQ',v));
  out.push(S('antTrick'));
  out.push(S('ways',v));
  out.push(S('short',v));
  out.push(S('antTry')); return out; },
talk(p,r,ex){ const o={l:fmt(r.l),w:fmt(r.w),h:fmt(r.h),S:fmt(r.box),s:fmt(r.s),T:fmt(r.tent),sl:fmt(r.sl),P:fmt(r.pyr),n:r.cubes,d:fmt(r.P[0][0]),a:r.P[0][1],b:r.P[0][2]};
  if(ex.id==='tent') return [tx('t1.tent',o),tx('t2.euler'),tx('t3.tent'),tx('t4.net')];
  if(ex.id==='pyramid') return [tx('t1.pyr',o),tx('t2.euler'),tx('t3.pyr'),tx('t4.net')];
  if(ex.id==='blocks') return [tx('t1.blocks',o),tx('t2.blocks'),tx('t3.blocks'),tx('t4.blocks')];
  if(ex.id==='ant') return [tx('t1.ant',o),tx('t2.ant'),tx('t3.ant'),tx('t4.net')];
  return [tx('t1.gift',o),tx('t2.euler'),tx('t3.gift'),tx('t4.net')]; },
draw(c,W,H,p,r,t,ex){
  const fin=t>=999, ph=fin?1:(t%8)/8, k=fin?1:clamp(ph/0.6,0,1); sky(c,W,H);
  const iso=(ox,oy,s)=>(x,y,z)=>[ox+(x-y)*C30*s,oy+(x+y)*S30*s-z*s];
  const cuboid=(I,l,w,h,cols)=>{ const P=(x,y,z)=>I(x,y,z); poly(c,[P(0,0,h),P(l,0,h),P(l,w,h),P(0,w,h)],cols[0],THEME.ink); poly(c,[P(0,w,0),P(l,w,0),P(l,w,h),P(0,w,h)],cols[1],THEME.ink); poly(c,[P(l,0,0),P(l,w,0),P(l,w,h),P(l,0,h)],cols[2],THEME.ink); };
  c.save();
  if(ex.id==='gift'||ex.id==='ant'){ const l=r.l,w=r.w,h=r.h;
    // small 3D box (top right)
    const s3=130/Math.max(l,w,h), I=iso(760,250,s3); cuboid(I,l,w,h,['#ffe082','#ef9a9a','#90caf9']);
    if(ex.id==='gift'){ // net: front l×h; left/right w×h; top/bottom l×w; back l×h under bottom
      const sc=Math.min(500/(l+2*w),450/(2*h+2*w)), x0=40+(500-(l+2*w)*sc)/2+w*sc, y0=60+(450-(2*h+2*w)*sc)/2;
      const F=[[x0,y0,l,w,'top'],[x0,y0+w*sc,l,h,'front'],[x0-w*sc,y0+w*sc,w,h,'left'],[x0+l*sc,y0+w*sc,w,h,'right'],[x0,y0+(w+h)*sc,l,w,'bottom'],[x0,y0+(2*w+h)*sc,l,h,'back']];
      const nshow=fin?6:Math.min(6,Math.floor(k*6.99));
      F.forEach(([x,y,a,b,nm],i)=>{ c.fillStyle=FACES[i]; c.globalAlpha=i<nshow?0.9:0.15; c.fillRect(x,y,a*sc,b*sc); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x,y,a*sc,b*sc);
        if(i<nshow&&a*sc>40&&b*sc>18){ c.fillStyle='#263238'; c.font='700 13px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(a*b)+' cm²',x+a*sc/2,y+b*sc/2,a*sc-6); } });
      label(c,'l = '+fmt(l)+' cm',x0+l*sc/2,y0+w*sc-12,THEME.vel,13); label(c,'b = '+fmt(w)+' cm',x0-w*sc/2,y0+w*sc-12,THEME.force,13); label(c,'h = '+fmt(h)+' cm',x0+l*sc+w*sc+8,y0+(w+h/2)*sc,THEME.gold,13,'left');
      readout(c,['SA = 2(lb + bh + hl)',`= 2(${fmt(l*w)} + ${fmt(w*h)} + ${fmt(h*l)})`,`= ${fmt(r.box)} cm²`],W-330,330);
    } else { const [d,a,bb]=r.P[0], A=a==='l'?l:a==='w'?w:h, parts=a==='l'?[w,h]:a==='w'?[l,h]:[l,w], B=parts[0]+parts[1];
      const sc=Math.min(480/A,420/B), x0=60, y0=70, Wd=A*sc, Hd=B*sc;
      c.fillStyle=FACES[1]; c.fillRect(x0,y0,Wd,parts[1]*sc); c.fillStyle=FACES[0]; c.fillRect(x0,y0+parts[1]*sc,Wd,parts[0]*sc); c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x0,y0,Wd,Hd);
      c.setLineDash([6,5]); c.beginPath(); c.moveTo(x0,y0+parts[1]*sc); c.lineTo(x0+Wd,y0+parts[1]*sc); c.stroke(); c.setLineDash([]);
      const S0=[x0,y0+Hd], E=[x0+Wd,y0], f=k; c.strokeStyle=THEME.force; c.lineWidth=4; c.beginPath(); c.moveTo(...S0); c.lineTo(S0[0]+(E[0]-S0[0])*f,S0[1]+(E[1]-S0[1])*f); c.stroke();
      c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🐜',S0[0]+(E[0]-S0[0])*f,S0[1]+(E[1]-S0[1])*f); c.fillText('🍬',E[0]+14,E[1]-14);
      label(c,a+' = '+fmt(A)+' cm',x0+Wd/2,y0+Hd+22,THEME.vel,14); label(c,bb+' = '+fmt(B)+' cm',x0+Wd+10,y0+Hd/2,THEME.gold,14,'left');
      readout(c,[`√(${fmt(A)}² + ${fmt(B)}²) = ${fmt(d)} cm`,tx('c.unfold')],W-330,400);
    }
  } else if(ex.id==='tent'){ const l=r.l,w=r.w,h=r.h,s=r.s;
    const sc=Math.min(520/(2*s+w),440/(l+2*h)), x0=40+(520-(2*s+w)*sc)/2, y0=50+(440-(l+2*h)*sc)/2+h*sc, nshow=fin?5:Math.min(5,Math.floor(k*5.99));
    [[x0,s,FACES[0]],[x0+s*sc,w,FACES[1]],[x0+(s+w)*sc,s,FACES[0]]].forEach(([x,a,cl],i)=>{ c.fillStyle=cl; c.globalAlpha=i<nshow?0.9:0.15; c.fillRect(x,y0,a*sc,l*sc); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(x,y0,a*sc,l*sc); });
    const xm=x0+s*sc; c.globalAlpha=nshow>3?0.9:0.15; poly(c,[[xm,y0],[xm+w*sc,y0],[xm+w*sc/2,y0-h*sc]],FACES[2],THEME.ink); c.globalAlpha=nshow>4?0.9:0.15; poly(c,[[xm,y0+l*sc],[xm+w*sc,y0+l*sc],[xm+w*sc/2,y0+l*sc+h*sc]],FACES[2],THEME.ink); c.globalAlpha=1;
    label(c,'l = '+fmt(l)+' cm',x0-6,y0+l*sc/2,THEME.vel,13,'right'); label(c,'s = '+fmt(s)+' cm',x0+s*sc/2,y0+14,THEME.force,13);
    const I=iso(770,300,110/Math.max(l,w,h)); const P=(x,y,z)=>I(x,y,z); poly(c,[P(0,0,0),P(0,l,0),P(0,l,0)],null,null);
    poly(c,[P(w,0,0),P(w,l,0),P(w/2,l,h),P(w/2,0,h)],'#ffcc80',THEME.ink); poly(c,[P(0,l,0),P(w,l,0),P(w/2,l,h)],'#a5d6a7',THEME.ink);
    readout(c,['SA = bh + lb + 2ls',`= ${fmt(w*h)} + ${fmt(l*w)} + ${fmt(2*l*s)}`,`= ${fmt(r.tent)} cm²`],W-330,400);
  } else if(ex.id==='pyramid'){ const w=r.w, sl=r.sl, sc=Math.min(460/(w+2*sl),460/(w+2*sl)), cx=300, cy=280, hw=w*sc/2, nshow=fin?5:Math.min(5,Math.floor(k*5.99));
    c.globalAlpha=nshow>0?0.9:0.15; poly(c,[[cx-hw,cy-hw],[cx+hw,cy-hw],[cx+hw,cy+hw],[cx-hw,cy+hw]],FACES[3],THEME.ink);
    [[0,-1],[1,0],[0,1],[-1,0]].forEach(([dx,dy],i)=>{ c.globalAlpha=nshow>i+1?0.9:0.15; const ax=-dy, ay=dx; const m=[cx+dx*hw,cy+dy*hw];
      poly(c,[[m[0]+ax*hw,m[1]+ay*hw],[m[0]-ax*hw,m[1]-ay*hw],[m[0]+dx*sl*sc,m[1]+dy*sl*sc]],FACES[i%3],THEME.ink); }); c.globalAlpha=1;
    label(c,'b = '+fmt(w)+' cm',cx,cy+12,THEME.vel,13); label(c,'s = '+fmt(sl)+' cm',cx+hw+sl*sc/2,cy-18,THEME.force,13);
    const I=iso(780,330,120/Math.max(w,r.h)); const P=(x,y,z)=>I(x,y,z), T=P(w/2,w/2,r.h);
    poly(c,[P(0,w,0),P(w,w,0),T],'#ffe082',THEME.ink); poly(c,[P(w,0,0),P(w,w,0),T],'#ffcc80',THEME.ink);
    readout(c,['SA = b² + 2bs',`s = √(h² + (b ÷ 2)²) = ${fmt(sl)} cm`,`= ${fmt(w*w)} + ${fmt(2*w*sl)} = ${fmt(r.pyr)} cm²`],W-380,24);
  } else { // blocks: isometric drawing + three views
    const s=Math.min(40,260/(r.nx+r.ny+r.H)), I=iso(250,170,s);
    // isometric dot grid
    c.fillStyle=THEME.muted; for(let i=-6;i<=12;i++) for(let j=-2;j<=14;j++){ const x=250+(i-j)*C30*s, y=170+(i+j)*S30*s-0; if(x>20&&x<480&&y>40&&y<520){ c.fillRect(x-1,y-1,2,2); c.fillRect(x-1,y-1-s,2,2); } }
    const built=fin?1e9:Math.floor(k*r.cubes*1.05); let n=0;
    for(let sum=0;sum<=r.nx+r.ny-2;sum++) for(let i=0;i<r.nx;i++){ const j=sum-i; if(j<0||j>=r.ny) continue; for(let z=0;z<r.hm[i][j];z++){ if(n++>=built) continue; const P=(x,y,zz)=>I(i+x,j+y,z+zz);
      poly(c,[P(0,0,1),P(1,0,1),P(1,1,1),P(0,1,1)],'#ffe082',THEME.ink); poly(c,[P(0,1,0),P(1,1,0),P(1,1,1),P(0,1,1)],'#ef9a9a',THEME.ink); poly(c,[P(1,0,0),P(1,1,0),P(1,1,1),P(1,0,1)],'#90caf9',THEME.ink); } }
    // views
    const vs=Math.min(22,120/Math.max(r.nx,r.ny,r.H)), views=[[tx('c.front'),r.nx,(i)=>Math.max(...r.hm[i])],[tx('c.side'),r.ny,(j)=>Math.max(...r.hm.map(row=>row[j]))],[tx('c.top'),r.nx,null]];
    views.forEach(([nm,cols,hf],vi)=>{ const bx=560+(vi%2)*200, by=vi<2?90:320; label(c,nm,bx+60,by-30,THEME.gold,14);
      if(hf){ for(let i=0;i<cols;i++){ const hh=hf(i); for(let z=0;z<hh;z++){ c.fillStyle=vi?'#90caf9':'#ef9a9a'; c.fillRect(bx+i*vs,by+150-(z+1)*vs,vs-2,vs-2); } } }
      else { for(let i=0;i<r.nx;i++) for(let j=0;j<r.ny;j++){ c.fillStyle='#ffe082'; c.fillRect(bx+i*vs,by+j*vs,vs-2,vs-2); c.fillStyle='#263238'; c.font='700 11px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(r.hm[i][j]),bx+i*vs+vs/2-1,by+j*vs+vs/2-1); } } });
    label(c,tx('c.cubes',{n:Math.min(built,r.cubes)}),250,500,THEME.ink,16);
  }
  c.restore(); },
problems(p,r,ex){ const F=v=>fmt(v); let cur;
  if(ex.id==='tent') cur={from:true,q:tx('q1.tent',{l:F(r.l),w:F(r.w),h:F(r.h)}),steps:[`s = √((${F(r.w)} ÷ 2)² + ${F(r.h)}²) = ${F(r.s)} cm`,`SA = ${F(r.w)} × ${F(r.h)} + ${F(r.l)} × ${F(r.w)} + 2 × ${F(r.l)} × ${F(r.s)}`],ans:F(r.tent)+' cm²'};
  else if(ex.id==='pyramid') cur={from:true,q:tx('q1.pyr',{w:F(r.w),h:F(r.h)}),steps:[`s = √(${F(r.h)}² + ${F(r.w/2)}²) = ${F(r.sl)} cm`,`SA = ${F(r.w)}² + 2 × ${F(r.w)} × ${F(r.sl)}`],ans:F(r.pyr)+' cm²'};
  else if(ex.id==='blocks') cur={from:true,q:tx('q1.blocks',{a:r.nx,b:r.ny}),steps:[tx('s1.blocks'),r.hm.map(row=>row.join('+')).join(' + ')],ans:tx('c.cubes',{n:r.cubes})};
  else if(ex.id==='ant') cur={from:true,q:tx('q1.ant',{l:F(r.l),w:F(r.w),h:F(r.h)}),steps:[tx('s1.ant'),r.P.map(x=>F(x[0])).join(', ')+' cm'],ans:F(r.P[0][0])+' cm'};
  else cur={from:true,q:tx('q1.gift',{l:F(r.l),w:F(r.w),h:F(r.h)}),steps:['SA = 2(lb + bh + hl)',`= 2(${F(r.l*r.w)} + ${F(r.w*r.h)} + ${F(r.h*r.l)})`],ans:F(r.box)+' cm²'};
  const l2=pick([10,12,15,20]), w2=pick([5,6,8]), h2=pick([3,4,5]);
  const q2={q:tx('q2',{l:l2,w:w2,h:h2}),steps:['SA = 2(lb + bh + hl)',`= 2(${l2*w2} + ${w2*h2} + ${h2*l2})`],ans:`${2*(l2*w2+w2*h2+h2*l2)} cm²`};
  const S=pick([[1,5,6,9],[2,5,5,8],[3,7,10,15],[4,6,8,12],[5,8,12,18]]);
  const q3={q:tx('q3',{s:tx('sh'+S[0])}),steps:[`F = ${S[1]}, V = ${S[2]}, E = ${S[3]}`,`F + V − E = ${S[1]} + ${S[2]} − ${S[3]} = 2`],ans:`F = ${S[1]}, V = ${S[2]}, E = ${S[3]}`};
  const a4=pick([3,4,5,7,9]);
  const q4={q:tx('q4',{a:a4}),steps:[tx('s4'),`SA = 6 × ${a4}² = ${6*a4*a4} cm²`],ans:`${6*a4*a4} cm²`};
  const T5=pick([[6,3,5,10],[4,4,6,10],[8,3,3,10],[12,2,3,13]]);
  const q5={q:tx('q5',{l:T5[0],w:T5[1],h:T5[2]}),steps:[tx('s1.ant'),`√(${T5[0]}² + (${T5[1]} + ${T5[2]})²) = √${T5[0]*T5[0]+(T5[1]+T5[2])**2}`],ans:`${fmt(Math.min(Math.hypot(T5[0],T5[1]+T5[2]),Math.hypot(T5[1],T5[0]+T5[2]),Math.hypot(T5[2],T5[0]+T5[1])))} cm`};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const L=nums.filter(n=>n.kind==='length'); if(!L.length){ nums.filter(n=>!n.kind).forEach(n=>{ n.kind='used'; L.push(n); }); }
  const v=n=>n.kind==='length'?n.v*(n.f||1)*100:n.v; if(x.ex.id==='pyramid'){ if(L[0]){ setP('l',v(L[0])); setP('w',v(L[0])); } if(L[1]) setP('h',v(L[1])); return; }
  ['l','w','h'].forEach((k,i)=>{ if(L[i]) setP(k,v(L[i])); }); },
tests:[
  ["en","net of a gift box 30 cm by 20 cm by 10 cm, surface area","gift",{"l":30,"w":20,"h":10}],
  ["en","camping tent triangular prism: length 200 cm, base 100 cm, height 80 cm","tent",{"l":200,"w":100,"h":80}],
  ["en","square pyramid net: base 10 cm, height 12 cm","pyramid",{"l":10,"w":10,"h":12}],
  ["en","front, top and side views of a stack of cubes, isometric drawing","blocks",{}],
  ["en","shortest path for an ant on a box 12 cm by 4 cm by 5 cm","ant",{"l":12,"w":4,"h":5}],
  ["es","red de una caja de regalo de 30 cm por 20 cm por 10 cm","gift",{"l":30,"w":20,"h":10}],
  ["es","vistas de frente, de arriba y de lado de una pila de cubos","blocks",{}],
  ["hi","उपहार के डिब्बे का जाल 30 सेमी × 20 सेमी × 10 सेमी, पृष्ठीय क्षेत्रफल","gift",{"l":30,"w":20,"h":10}],
  ["te","చతురస్ర పిరమిడ్ వల: భూమి 10 సెం.మీ, ఎత్తు 12 సెం.మీ","pyramid",{"l":10,"w":10,"h":12}],
  ["ta","பெட்டியின் மேல் எறும்பின் குறுகிய பாதை 12 செ.மீ, 4 செ.மீ, 5 செ.மீ","ant",{"l":12,"w":4,"h":5}],
  ["kn","ಕ್ಯಾಂಪಿಂಗ್ ಡೇರೆಯ ಜಾಲ ಮತ್ತು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ","tent",{}]
],
i18n:{
 en:{
  "sw.net":"A <b>net</b> is the flat shape you get when you unfold a box along its edges. The <b>surface area</b> (the outside covering) is the total area of the net.","sw.giftQ":"A gift box is {l} cm long, {w} cm wide and {h} cm tall. How much wrapping paper covers it?","sw.giftNet":"It unfolds into 6 rectangles in 3 matching pairs: {l} × {w} = {lw}, {w} × {h} = {wh}, {h} × {l} = {hl} cm².","sw.giftSum":"Add them and double: 2 × ({lw} + {wh} + {hl}) {e} <b>{box} cm²</b> (square cm), plus a little overlap.","sw.giftTry":"Try it: make all three sides equal. You get a cube: 6 equal squares.","sw.tentQ":"A tent is a triangular prism: {l} cm long, {w} cm wide at the floor, {h} cm tall.","sw.tentNet":"Its net: 2 triangle ends and 3 rectangles. The sloping side is {s} cm (the long side of a right triangle with {w2} and {h}).","sw.tentNetA":"Its net: 2 triangle ends and 3 rectangles. The sloping side is about {s} cm (the long side of a right triangle with {w2} and {h}).","sw.tentSum":"Ends: 2 × half × {w} × {h} = {wh}. Floor: {l} × {w} = {lw}. Two roof sides: 2 × {l} × {s} {e1} {ls2}. Total {e2} <b>{T} cm²</b> of canvas.","sw.tentTry":"Try it: make the tent taller. The roof sides grow.","sw.pyrQ":"A paper pyramid has a square base {w} cm on each side and is {h} cm tall.","sw.pyrNote":"(Only the breadth slider sets the base.)","sw.pyrNet":"Its net: 1 square and 4 triangles. Each triangle's height up the face (slant) is {sl} cm: the long side of a right triangle with {w2} and {h}.","sw.pyrNetA":"Its net: 1 square and 4 triangles. Each triangle's height up the face (slant) is about {sl} cm: the long side of a right triangle with {w2} and {h}.","sw.pyrSum":"Base: {w} × {w} = {ww}. Triangles: 4 × half × {w} × {sl} {e1} {t4}. Total {e2} <b>{P} cm²</b>.","sw.pyrTry":"Try it: make it taller. The triangles get longer, the base stays the same.","sw.blocksQ":"Cubes are stacked on a {nx} by {ny} grid, up to {H} high. How many cubes?","sw.iso":"An <b>isometric drawing</b> on a dot grid shows three faces at once. The <b>front</b>, <b>side</b> and <b>top views</b> each show only one face, like photos from straight on.","sw.count":"Count each column and add: <b>{n} cubes</b>.","sw.plan":"The top view with a height written in each square (a \"plan\") is enough to rebuild the stack.","sw.blocksTry":"Try it: raise the height. Columns grow, and so do the front and side views.","sw.antQ":"An ant on a box {l} × {w} × {h} cm walks from one corner to the opposite corner, staying on the surface.","sw.antTrick":"It cannot go through the box. Trick: <b>unfold</b> two faces flat, then the shortest way is a <b>straight line</b> on the net.","sw.ways":"There are 3 ways to unfold: about {p0}, {p1} and {p2} cm.","sw.short":"The shortest is <b>{p0} cm</b>: across {x} and {y} on the flat net (the long side of that right triangle).","sw.antTry":"Try it: change the height. A different unfolding may become the shortest.",
  "name":"3D Shapes: Nets, Views & Surface Area",
  "fsub":"a net unfolds a solid into flat faces · surface area = sum of the face areas · front, top and side views · Euler: F + V − E = 2",
  "idea":"Unfold a solid along its edges and you get a flat net: its surface area is just the total area of the net's faces.",
  "p.l":"length l","p.w":"breadth b","p.h":"height h",
  "ex.gift":"🎁 Gift box: net of a cuboid","ex.tent":"⛺ Tent: triangular prism","ex.pyramid":"🔺 Paper pyramid: square pyramid","ex.blocks":"🧱 Stacked cubes: views and isometric drawing","ex.ant":"🐜 Ant on a box: shortest path",
  "v.faces":"faces","v.sa":"surface area","v.vol":"volume","v.slant":"slant height s","v.tri":"2 triangles","v.rects":"3 rectangles","v.base":"square base","v.tris":"4 triangles","v.cubes":"cubes","v.foot":"base grid","v.tall":"tallest column","v.path":"unfolded path","v.short":"shortest",
  "t1.gift":"The box {l} × {w} × {h} cm unfolds into 6 rectangles in 3 equal pairs: wrapping paper needed = 2(lb + bh + hl) = {S} cm² (plus overlap).",
  "t2.euler":"Count faces F, vertices V and edges E of any polyhedron: F + V − E = 2 (Euler's formula). Cuboid: 6 + 8 − 12 = 2.",
  "t3.gift":"Ask: a cube has 11 different nets. Can you draw three? Which 6-square shapes do not fold into a cube?",
  "t4.net":"A net must fold without overlaps and with every edge meeting exactly one other edge.",
  "t1.tent":"The tent is a triangular prism: 2 triangles and 3 rectangles. Slant side s = {s} cm, total canvas = {T} cm².",
  "t3.tent":"Ask: the floor is open. How much canvas is saved if the floor rectangle is left out?",
  "t1.pyr":"A square pyramid unfolds into a square and 4 triangles. The slant height s = {sl} cm (Pythagoras with the height and half the base); surface area = {P} cm².",
  "t3.pyr":"Pyramids, prisms, cylinders and cones are named by their base: a triangular prism has triangle ends; a square pyramid has a square base.",
  "t1.blocks":"{n} unit cubes. An isometric drawing on a dot grid shows three faces at once; the front, side and top views show one face each.",
  "t2.blocks":"The top view with the height written on each square is enough to rebuild the stack: a 'plan'.",
  "t3.blocks":"Ask: can two different stacks have the same front and side views? (Yes: only the top plan with heights fixes the stack.)",
  "t4.blocks":"Architects and engineers draw these views (elevation and plan) before anything is built.",
  "t1.ant":"To find the shortest path on the surface, unfold two faces flat: the straight line across the net is √({a}² + ({b})²) = {d} cm.",
  "t2.ant":"There are three ways to unfold the box; compare all three and take the smallest.",
  "t3.ant":"Ask: why can't the ant go straight through the box? (It walks on the surface, not through it.)",
  "q1.gift":"On the board: a box is {l} cm × {w} cm × {h} cm. How much paper covers it exactly?",
  "q1.tent":"On the board: a tent prism is {l} cm long with a triangle of base {w} cm and height {h} cm. Find the total surface area.",
  "q1.pyr":"On the board: a square pyramid has base {w} cm and height {h} cm. Find its surface area.",
  "q1.blocks":"On the board: the top plan of a stack is {a} × {b} squares with the heights shown. How many cubes are there?","s1.blocks":"Add the heights written on the top plan",
  "q1.ant":"On the board: an ant walks on the surface of a {l} × {w} × {h} cm box from one corner to the opposite corner. How short can its path be?","s1.ant":"Unfold two faces into one rectangle and use Pythagoras; try all three ways",
  "q2":"A box is {l} cm × {w} cm × {h} cm. Find its surface area.",
  "q3":"Count the faces, vertices and edges of {s} and check Euler's formula.",
  "sh1":"a triangular prism","sh2":"a square pyramid","sh3":"a pentagonal prism","sh4":"a cube","sh5":"a hexagonal prism",
  "q4":"A cube has edge {a} cm. What is its surface area?","s4":"A cube's net is 6 equal squares",
  "q5":"An ant crawls on the surface of a {l} × {w} × {h} cm box between opposite corners. Find the shortest path.",
  "c.unfold":"unfold, then a straight line","c.front":"front view","c.side":"side view","c.top":"top view","c.cubes":"{n} cubes"
 },
 es:{
  "sw.net":"Un <b>desarrollo</b> es la figura plana que sale al desplegar una caja por sus aristas. El <b>área superficial</b> (lo que cubre el exterior) es el área total del desarrollo.","sw.giftQ":"Una caja de regalo mide {l} cm de largo, {w} cm de ancho y {h} cm de alto. ¿Cuánto papel de regalo la cubre?","sw.giftNet":"Se despliega en 6 rectángulos, en 3 pares iguales: {l} × {w} = {lw}, {w} × {h} = {wh}, {h} × {l} = {hl} cm².","sw.giftSum":"Súmalos y multiplica por dos: 2 × ({lw} + {wh} + {hl}) {e} <b>{box} cm²</b> (centímetros cuadrados), más un poco para solapar.","sw.giftTry":"Pruébalo: haz los tres lados iguales. Obtienes un cubo: 6 cuadrados iguales.","sw.tentQ":"Una carpa es un prisma triangular: {l} cm de largo, {w} cm de ancho en el suelo y {h} cm de alto.","sw.tentNet":"Su desarrollo: 2 triángulos en los extremos y 3 rectángulos. El lado inclinado mide {s} cm (el lado largo de un triángulo rectángulo con {w2} y {h}).","sw.tentNetA":"Su desarrollo: 2 triángulos en los extremos y 3 rectángulos. El lado inclinado mide unos {s} cm (el lado largo de un triángulo rectángulo con {w2} y {h}).","sw.tentSum":"Extremos: 2 × la mitad de {w} × {h} = {wh}. Suelo: {l} × {w} = {lw}. Dos lados del techo: 2 × {l} × {s} {e1} {ls2}. Total {e2} <b>{T} cm²</b> de lona.","sw.tentTry":"Pruébalo: haz la carpa más alta. Los lados del techo crecen.","sw.pyrQ":"Una pirámide de papel tiene una base cuadrada de {w} cm de lado y mide {h} cm de alto.","sw.pyrNote":"(Solo el control del ancho fija la base.)","sw.pyrNet":"Su desarrollo: 1 cuadrado y 4 triángulos. La altura de cada triángulo subiendo por la cara (apotema) es {sl} cm: el lado largo de un triángulo rectángulo con {w2} y {h}.","sw.pyrNetA":"Su desarrollo: 1 cuadrado y 4 triángulos. La altura de cada triángulo subiendo por la cara (apotema) es de unos {sl} cm: el lado largo de un triángulo rectángulo con {w2} y {h}.","sw.pyrSum":"Base: {w} × {w} = {ww}. Triángulos: 4 × la mitad de {w} × {sl} {e1} {t4}. Total {e2} <b>{P} cm²</b>.","sw.pyrTry":"Pruébalo: hazla más alta. Los triángulos se alargan y la base no cambia.","sw.blocksQ":"Hay cubos apilados sobre una cuadrícula de {nx} por {ny}, hasta {H} de alto. ¿Cuántos cubos hay?","sw.iso":"Un <b>dibujo isométrico</b> en una trama de puntos muestra tres caras a la vez. Las <b>vistas de frente</b>, <b>de lado</b> y <b>desde arriba</b> muestran solo una cara cada una, como fotos tomadas de frente.","sw.count":"Cuenta cada columna y suma: <b>{n} cubos</b>.","sw.plan":"La vista desde arriba con la altura escrita en cada cuadro (un \"plano\") basta para volver a construir la pila.","sw.blocksTry":"Pruébalo: sube la altura. Las columnas crecen, y también las vistas de frente y de lado.","sw.antQ":"Una hormiga sobre una caja de {l} × {w} × {h} cm camina de una esquina a la esquina opuesta, sin salirse de la superficie.","sw.antTrick":"No puede atravesar la caja. Truco: <b>despliega</b> dos caras en plano; entonces el camino más corto es una <b>línea recta</b> en el desarrollo.","sw.ways":"Hay 3 maneras de desplegar: unos {p0}, {p1} y {p2} cm.","sw.short":"El más corto es de <b>{p0} cm</b>: atraviesa {x} y {y} en el desarrollo plano (el lado largo de ese triángulo rectángulo).","sw.antTry":"Pruébalo: cambia la altura. Otro despliegue puede pasar a ser el más corto.",
  "name":"Cuerpos 3D: desarrollos, vistas y área superficial",
  "fsub":"un desarrollo despliega un cuerpo en caras planas · área superficial = suma de las áreas de las caras · vistas de frente, de arriba y de lado · Euler: C + V − A = 2",
  "idea":"Despliega un cuerpo por sus aristas y obtienes un desarrollo plano: su área superficial es el área total de las caras del desarrollo.",
  "p.l":"largo l","p.w":"ancho b","p.h":"alto h",
  "ex.gift":"🎁 Caja de regalo: desarrollo de un prisma rectangular","ex.tent":"⛺ Carpa: prisma triangular","ex.pyramid":"🔺 Pirámide de papel: base cuadrada","ex.blocks":"🧱 Cubos apilados: vistas y dibujo isométrico","ex.ant":"🐜 Hormiga en una caja: camino más corto",
  "v.faces":"caras","v.sa":"área superficial","v.vol":"volumen","v.slant":"apotema s","v.tri":"2 triángulos","v.rects":"3 rectángulos","v.base":"base cuadrada","v.tris":"4 triángulos","v.cubes":"cubos","v.foot":"cuadrícula de la base","v.tall":"columna más alta","v.path":"camino desplegado","v.short":"más corto",
  "t1.gift":"La caja de {l} × {w} × {h} cm se despliega en 6 rectángulos en 3 pares iguales: papel necesario = 2(lb + bh + hl) = {S} cm² (más el solapado).",
  "t2.euler":"Cuenta caras C, vértices V y aristas A de un poliedro: C + V − A = 2 (fórmula de Euler). Prisma rectangular: 6 + 8 − 12 = 2.",
  "t3.gift":"Pregunta: un cubo tiene 11 desarrollos distintos. ¿Puedes dibujar tres? ¿Qué figuras de 6 cuadrados no se pliegan en cubo?",
  "t4.net":"Un desarrollo debe plegarse sin solaparse y con cada arista unida exactamente a otra.",
  "t1.tent":"La carpa es un prisma triangular: 2 triángulos y 3 rectángulos. Lado inclinado s = {s} cm, lona total = {T} cm².",
  "t3.tent":"Pregunta: el suelo está abierto. ¿Cuánta lona se ahorra si se quita el rectángulo del suelo?",
  "t1.pyr":"Una pirámide de base cuadrada se despliega en un cuadrado y 4 triángulos. La apotema s = {sl} cm (Pitágoras con la altura y media base); área superficial = {P} cm².",
  "t3.pyr":"Pirámides, prismas, cilindros y conos se nombran por su base: un prisma triangular tiene extremos triangulares; una pirámide cuadrada, base cuadrada.",
  "t1.blocks":"{n} cubos unidad. Un dibujo isométrico en una trama de puntos muestra tres caras a la vez; las vistas de frente, lado y arriba muestran una cara cada una.",
  "t2.blocks":"La vista de arriba con la altura escrita en cada cuadro basta para reconstruir la pila: un «plano».",
  "t3.blocks":"Pregunta: ¿pueden dos pilas distintas tener las mismas vistas de frente y de lado? (Sí: solo el plano con alturas fija la pila.)",
  "t4.blocks":"Arquitectos e ingenieros dibujan estas vistas (alzado y planta) antes de construir.",
  "t1.ant":"Para hallar el camino más corto por la superficie, despliega dos caras: la recta en el desarrollo mide √({a}² + ({b})²) = {d} cm.",
  "t2.ant":"Hay tres formas de desplegar la caja; compáralas y toma la menor.",
  "t3.ant":"Pregunta: ¿por qué la hormiga no puede atravesar la caja? (Camina por la superficie, no por dentro.)",
  "q1.gift":"En la pizarra: una caja mide {l} cm × {w} cm × {h} cm. ¿Cuánto papel la cubre exactamente?",
  "q1.tent":"En la pizarra: una carpa prismática mide {l} cm de largo con un triángulo de base {w} cm y altura {h} cm. Halla el área total.",
  "q1.pyr":"En la pizarra: una pirámide cuadrada tiene base {w} cm y altura {h} cm. Halla su área superficial.",
  "q1.blocks":"En la pizarra: el plano de una pila es de {a} × {b} cuadros con las alturas indicadas. ¿Cuántos cubos hay?","s1.blocks":"Suma las alturas escritas en el plano",
  "q1.ant":"En la pizarra: una hormiga camina por la superficie de una caja de {l} × {w} × {h} cm de una esquina a la opuesta. ¿Cuál es el camino más corto?","s1.ant":"Despliega dos caras en un rectángulo y usa Pitágoras; prueba las tres formas",
  "q2":"Una caja mide {l} cm × {w} cm × {h} cm. Halla su área superficial.",
  "q3":"Cuenta caras, vértices y aristas de {s} y comprueba la fórmula de Euler.",
  "sh1":"un prisma triangular","sh2":"una pirámide cuadrada","sh3":"un prisma pentagonal","sh4":"un cubo","sh5":"un prisma hexagonal",
  "q4":"Un cubo tiene arista {a} cm. ¿Cuál es su área superficial?","s4":"El desarrollo de un cubo son 6 cuadrados iguales",
  "q5":"Una hormiga camina por la superficie de una caja de {l} × {w} × {h} cm entre esquinas opuestas. Halla el camino más corto.",
  "c.unfold":"desplegar y trazar recta","c.front":"vista de frente","c.side":"vista de lado","c.top":"vista de arriba","c.cubes":"{n} cubos"
 },
 hi:{
  "sw.net":"<b>जाल</b> वह समतल आकृति है जो किसी डिब्बे को उसके किनारों से खोलने पर मिलती है। <b>पृष्ठीय क्षेत्रफल</b> (बाहर का पूरा ढकाव) जाल का कुल क्षेत्रफल है।","sw.giftQ":"एक उपहार का डिब्बा {l} cm लंबा, {w} cm चौड़ा और {h} cm ऊँचा है। उसे ढकने में कितना रैपिंग कागज़ लगेगा?","sw.giftNet":"यह खुलकर 6 आयत बनता है, 3 एक-जैसी जोड़ियों में: {l} × {w} = {lw}, {w} × {h} = {wh}, {h} × {l} = {hl} cm²।","sw.giftSum":"इन्हें जोड़कर दुगुना कीजिए: 2 × ({lw} + {wh} + {hl}) {e} <b>{box} cm²</b> (वर्ग सेंटीमीटर), साथ में थोड़ा जोड़ के लिए।","sw.giftTry":"करके देखिए: तीनों भुजाएँ बराबर कीजिए। आपको घन मिलता है: 6 बराबर वर्ग।","sw.tentQ":"एक तंबू त्रिभुजाकार प्रिज़्म है: {l} cm लंबा, फ़र्श पर {w} cm चौड़ा, {h} cm ऊँचा।","sw.tentNet":"इसका जाल: सिरों पर 2 त्रिभुज और 3 आयत। ढलान वाली भुजा {s} cm है ({w2} और {h} वाले समकोण त्रिभुज की सबसे लंबी भुजा)।","sw.tentNetA":"इसका जाल: सिरों पर 2 त्रिभुज और 3 आयत। ढलान वाली भुजा लगभग {s} cm है ({w2} और {h} वाले समकोण त्रिभुज की सबसे लंबी भुजा)।","sw.tentSum":"सिरे: 2 × आधा × {w} × {h} = {wh}। फ़र्श: {l} × {w} = {lw}। छत के दो हिस्से: 2 × {l} × {s} {e1} {ls2}। कुल {e2} <b>{T} cm²</b> कैनवस।","sw.tentTry":"करके देखिए: तंबू को ऊँचा कीजिए। छत के हिस्से बड़े होते हैं।","sw.pyrQ":"कागज़ के एक पिरामिड का आधार {w} cm भुजा वाला वर्ग है और वह {h} cm ऊँचा है।","sw.pyrNote":"(आधार केवल चौड़ाई वाला स्लाइडर तय करता है।)","sw.pyrNet":"इसका जाल: 1 वर्ग और 4 त्रिभुज। हर त्रिभुज की फलक पर ऊँचाई (तिर्यक ऊँचाई) {sl} cm है: {w2} और {h} वाले समकोण त्रिभुज की सबसे लंबी भुजा।","sw.pyrNetA":"इसका जाल: 1 वर्ग और 4 त्रिभुज। हर त्रिभुज की फलक पर ऊँचाई (तिर्यक ऊँचाई) लगभग {sl} cm है: {w2} और {h} वाले समकोण त्रिभुज की सबसे लंबी भुजा।","sw.pyrSum":"आधार: {w} × {w} = {ww}। त्रिभुज: 4 × आधा × {w} × {sl} {e1} {t4}। कुल {e2} <b>{P} cm²</b>।","sw.pyrTry":"करके देखिए: इसे ऊँचा कीजिए। त्रिभुज लंबे होते हैं, आधार वही रहता है।","sw.blocksQ":"घन {nx} × {ny} की जाली पर, {H} ऊँचाई तक रखे हैं। कितने घन हैं?","sw.iso":"बिंदु-जाली पर बना <b>सममितीय चित्र</b> एक साथ तीन फलक दिखाता है। <b>सामने का</b>, <b>बगल का</b> और <b>ऊपर का दृश्य</b> हर एक केवल एक फलक दिखाता है, जैसे सीधे सामने से ली गई फ़ोटो।","sw.count":"हर स्तंभ गिनिए और जोड़िए: <b>{n} घन</b>।","sw.plan":"ऊपर का दृश्य, जिसके हर खाने में ऊँचाई लिखी हो (एक \"नक्शा\"), ढेर को फिर से बनाने के लिए काफ़ी है।","sw.blocksTry":"करके देखिए: ऊँचाई बढ़ाइए। स्तंभ बढ़ते हैं, और सामने व बगल के दृश्य भी।","sw.antQ":"{l} × {w} × {h} cm के डिब्बे पर एक चींटी एक कोने से सामने वाले उलटे कोने तक सतह पर ही चलती है।","sw.antTrick":"वह डिब्बे के आर-पार नहीं जा सकती। तरकीब: दो फलकों को समतल <b>खोलिए</b>, तब सबसे छोटा रास्ता जाल पर एक <b>सीधी रेखा</b> है।","sw.ways":"खोलने के 3 तरीके हैं: लगभग {p0}, {p1} और {p2} cm।","sw.short":"सबसे छोटा <b>{p0} cm</b> है: समतल जाल पर {x} और {y} के आर-पार (उस समकोण त्रिभुज की सबसे लंबी भुजा)।","sw.antTry":"करके देखिए: ऊँचाई बदलिए। कोई दूसरा तरीका सबसे छोटा बन सकता है।",
  "name":"त्रिविमीय आकृतियाँ: जाल, दृश्य और पृष्ठीय क्षेत्रफल",
  "fsub":"जाल किसी ठोस को समतल फलकों में खोलता है · पृष्ठीय क्षेत्रफल = फलकों के क्षेत्रफलों का योग · सामने, ऊपर और बगल के दृश्य · ऑयलर: F + V − E = 2",
  "idea":"किसी ठोस को उसके किनारों से खोलिए तो समतल जाल मिलता है: उसका पृष्ठीय क्षेत्रफल जाल के फलकों का कुल क्षेत्रफल है।",
  "p.l":"लंबाई l","p.w":"चौड़ाई b","p.h":"ऊँचाई h",
  "ex.gift":"🎁 उपहार का डिब्बा: घनाभ का जाल","ex.tent":"⛺ तंबू: त्रिभुजाकार प्रिज़्म","ex.pyramid":"🔺 कागज़ का पिरामिड: वर्ग आधार","ex.blocks":"🧱 घनों का ढेर: दृश्य और सममितीय चित्र","ex.ant":"🐜 डिब्बे पर चींटी: सबसे छोटा रास्ता",
  "v.faces":"फलक","v.sa":"पृष्ठीय क्षेत्रफल","v.vol":"आयतन","v.slant":"तिर्यक ऊँचाई s","v.tri":"2 त्रिभुज","v.rects":"3 आयत","v.base":"वर्ग आधार","v.tris":"4 त्रिभुज","v.cubes":"घन","v.foot":"आधार जाली","v.tall":"सबसे ऊँचा स्तंभ","v.path":"खुला रास्ता","v.short":"सबसे छोटा",
  "t1.gift":"{l} × {w} × {h} cm का डिब्बा 6 आयतों में खुलता है, 3 बराबर जोड़ों में: लपेटने का कागज़ = 2(lb + bh + hl) = {S} cm² (और ओवरलैप)।",
  "t2.euler":"किसी बहुफलक के फलक F, शीर्ष V और किनारे E गिनिए: F + V − E = 2 (ऑयलर सूत्र)। घनाभ: 6 + 8 − 12 = 2।",
  "t3.gift":"पूछिए: घन के 11 अलग-अलग जाल होते हैं। क्या आप तीन बना सकते हैं? 6 वर्गों की कौन-सी आकृतियाँ घन नहीं बनतीं?",
  "t4.net":"जाल बिना एक-दूसरे पर चढ़े मुड़ना चाहिए, और हर किनारा ठीक एक दूसरे किनारे से मिलना चाहिए।",
  "t1.tent":"तंबू एक त्रिभुजाकार प्रिज़्म है: 2 त्रिभुज और 3 आयत। तिरछी भुजा s = {s} cm, कुल कपड़ा = {T} cm²।",
  "t3.tent":"पूछिए: फ़र्श खुला है। फ़र्श का आयत छोड़ने पर कितना कपड़ा बचता है?",
  "t1.pyr":"वर्ग पिरामिड एक वर्ग और 4 त्रिभुजों में खुलता है। तिर्यक ऊँचाई s = {sl} cm (ऊँचाई और आधे आधार पर पाइथागोरस); पृष्ठीय क्षेत्रफल = {P} cm²।",
  "t3.pyr":"पिरामिड, प्रिज़्म, बेलन और शंकु का नाम उनके आधार से होता है: त्रिभुजाकार प्रिज़्म के सिरे त्रिभुज हैं; वर्ग पिरामिड का आधार वर्ग है।",
  "t1.blocks":"{n} इकाई घन। बिंदु जाली पर सममितीय चित्र एक साथ तीन फलक दिखाता है; सामने, बगल और ऊपर के दृश्य एक-एक फलक दिखाते हैं।",
  "t2.blocks":"हर वर्ग पर ऊँचाई लिखा ऊपरी दृश्य ढेर दोबारा बनाने के लिए काफ़ी है: एक 'योजना'।",
  "t3.blocks":"पूछिए: क्या दो अलग ढेरों के सामने और बगल के दृश्य एक जैसे हो सकते हैं? (हाँ: केवल ऊँचाइयों वाली योजना ढेर तय करती है।)",
  "t4.blocks":"वास्तुकार और इंजीनियर कुछ भी बनाने से पहले ये दृश्य (उन्नयन और योजना) बनाते हैं।",
  "t1.ant":"सतह पर सबसे छोटा रास्ता खोजने के लिए दो फलक समतल खोलिए: जाल पर सीधी रेखा √({a}² + ({b})²) = {d} cm है।",
  "t2.ant":"डिब्बे को खोलने के तीन तरीके हैं; तीनों की तुलना कीजिए और सबसे छोटा लीजिए।",
  "t3.ant":"पूछिए: चींटी डिब्बे के आर-पार सीधी क्यों नहीं जा सकती? (वह सतह पर चलती है, अंदर से नहीं।)",
  "q1.gift":"बोर्ड पर: एक डिब्बा {l} cm × {w} cm × {h} cm है। उसे ठीक-ठीक ढकने के लिए कितना कागज़ चाहिए?",
  "q1.tent":"बोर्ड पर: तंबू प्रिज़्म {l} cm लंबा है, उसके त्रिभुज का आधार {w} cm और ऊँचाई {h} cm है। कुल पृष्ठीय क्षेत्रफल ज्ञात कीजिए।",
  "q1.pyr":"बोर्ड पर: वर्ग पिरामिड का आधार {w} cm और ऊँचाई {h} cm है। पृष्ठीय क्षेत्रफल ज्ञात कीजिए।",
  "q1.blocks":"बोर्ड पर: ढेर की योजना {a} × {b} वर्गों की है जिन पर ऊँचाइयाँ लिखी हैं। कितने घन हैं?","s1.blocks":"योजना पर लिखी ऊँचाइयाँ जोड़िए",
  "q1.ant":"बोर्ड पर: एक चींटी {l} × {w} × {h} cm डिब्बे की सतह पर एक कोने से सामने वाले कोने तक चलती है। रास्ता कितना छोटा हो सकता है?","s1.ant":"दो फलकों को एक आयत में खोलिए और पाइथागोरस लगाइए; तीनों तरीके आज़माइए",
  "q2":"एक डिब्बा {l} cm × {w} cm × {h} cm है। उसका पृष्ठीय क्षेत्रफल ज्ञात कीजिए।",
  "q3":"{s} के फलक, शीर्ष और किनारे गिनिए और ऑयलर सूत्र जाँचिए।",
  "sh1":"त्रिभुजाकार प्रिज़्म","sh2":"वर्ग पिरामिड","sh3":"पंचभुजाकार प्रिज़्म","sh4":"घन","sh5":"षट्भुजाकार प्रिज़्म",
  "q4":"एक घन का किनारा {a} cm है। उसका पृष्ठीय क्षेत्रफल कितना है?","s4":"घन का जाल 6 बराबर वर्ग है",
  "q5":"एक चींटी {l} × {w} × {h} cm डिब्बे की सतह पर आमने-सामने के कोनों के बीच चलती है। सबसे छोटा रास्ता ज्ञात कीजिए।",
  "c.unfold":"खोलिए, फिर सीधी रेखा","c.front":"सामने का दृश्य","c.side":"बगल का दृश्य","c.top":"ऊपर का दृश्य","c.cubes":"{n} घन"
 },
 te:{
  "sw.net":"<b>వల</b> అంటే ఒక పెట్టెను దాని అంచుల వెంట విప్పితే వచ్చే సమతల ఆకారం. <b>ఉపరితల వైశాల్యం</b> (బయటి కవచం మొత్తం) అంటే వల మొత్తం వైశాల్యం.","sw.giftQ":"ఒక బహుమతి పెట్టె పొడవు {l} cm, వెడల్పు {w} cm, ఎత్తు {h} cm. దాన్ని కప్పడానికి ఎంత చుట్టే కాగితం కావాలి?","sw.giftNet":"ఇది విప్పితే 6 దీర్ఘచతురస్రాలు, 3 సమాన జతలుగా: {l} × {w} = {lw}, {w} × {h} = {wh}, {h} × {l} = {hl} cm².","sw.giftSum":"వాటిని కలిపి రెట్టింపు చేయండి: 2 × ({lw} + {wh} + {hl}) {e} <b>{box} cm²</b> (చదరపు సెంటీమీటర్లు), అతుకు కోసం కొంచెం అదనంగా.","sw.giftTry":"ప్రయత్నించండి: మూడు భుజాలను సమానం చేయండి. ఘనం వస్తుంది: 6 సమాన చతురస్రాలు.","sw.tentQ":"గుడారం ఒక త్రిభుజాకార పట్టకం: పొడవు {l} cm, నేల వద్ద వెడల్పు {w} cm, ఎత్తు {h} cm.","sw.tentNet":"దాని వల: చివర్లలో 2 త్రిభుజాలు, 3 దీర్ఘచతురస్రాలు. వాలు భుజం {s} cm ({w2}, {h} భుజాలున్న లంబకోణ త్రిభుజంలో పొడవైన భుజం).","sw.tentNetA":"దాని వల: చివర్లలో 2 త్రిభుజాలు, 3 దీర్ఘచతురస్రాలు. వాలు భుజం సుమారు {s} cm ({w2}, {h} భుజాలున్న లంబకోణ త్రిభుజంలో పొడవైన భుజం).","sw.tentSum":"చివర్లు: 2 × సగం × {w} × {h} = {wh}. నేల: {l} × {w} = {lw}. పైకప్పు రెండు వైపులు: 2 × {l} × {s} {e1} {ls2}. మొత్తం {e2} <b>{T} cm²</b> గుడారపు గుడ్డ.","sw.tentTry":"ప్రయత్నించండి: గుడారాన్ని ఎత్తుగా చేయండి. పైకప్పు వైపులు పెరుగుతాయి.","sw.pyrQ":"ఒక కాగితపు పిరమిడ్ భూమి ప్రతి వైపు {w} cm ఉన్న చతురస్రం, దాని ఎత్తు {h} cm.","sw.pyrNote":"(భూమిని వెడల్పు స్లైడర్ మాత్రమే నిర్ణయిస్తుంది.)","sw.pyrNet":"దాని వల: 1 చతురస్రం, 4 త్రిభుజాలు. ప్రతి త్రిభుజం ముఖం మీద ఎత్తు (ఏటవాలు ఎత్తు) {sl} cm: {w2}, {h} భుజాలున్న లంబకోణ త్రిభుజంలో పొడవైన భుజం.","sw.pyrNetA":"దాని వల: 1 చతురస్రం, 4 త్రిభుజాలు. ప్రతి త్రిభుజం ముఖం మీద ఎత్తు (ఏటవాలు ఎత్తు) సుమారు {sl} cm: {w2}, {h} భుజాలున్న లంబకోణ త్రిభుజంలో పొడవైన భుజం.","sw.pyrSum":"భూమి: {w} × {w} = {ww}. త్రిభుజాలు: 4 × సగం × {w} × {sl} {e1} {t4}. మొత్తం {e2} <b>{P} cm²</b>.","sw.pyrTry":"ప్రయత్నించండి: దాన్ని ఎత్తుగా చేయండి. త్రిభుజాలు పొడవవుతాయి, భూమి మారదు.","sw.blocksQ":"ఘనాలను {nx} × {ny} గడుల మీద, గరిష్ఠంగా {H} ఎత్తు వరకు పేర్చారు. ఎన్ని ఘనాలు ఉన్నాయి?","sw.iso":"చుక్కల గడులపై గీసిన <b>సమమితీయ చిత్రం</b> ఒకేసారి మూడు ముఖాలను చూపిస్తుంది. <b>ముందు</b>, <b>పక్క</b>, <b>పై దృశ్యాలు</b> ఒక్కొక్కటి ఒకే ముఖాన్ని చూపిస్తాయి, నేరుగా ఎదురుగా తీసిన ఫోటోల్లా.","sw.count":"ప్రతి నిలువు వరుసను లెక్కించి కలపండి: <b>{n} ఘనాలు</b>.","sw.plan":"ప్రతి గడిలో ఎత్తు రాసిన పై దృశ్యం (ఒక \"ప్లాన్\") ఆ దొంతరను మళ్లీ కట్టడానికి చాలు.","sw.blocksTry":"ప్రయత్నించండి: ఎత్తు పెంచండి. నిలువు వరుసలు పెరుగుతాయి, ముందు, పక్క దృశ్యాలు కూడా పెరుగుతాయి.","sw.antQ":"{l} × {w} × {h} cm పెట్టెపై ఒక చీమ ఒక మూల నుంచి ఎదురు మూలకు ఉపరితలం మీదే నడుస్తుంది.","sw.antTrick":"అది పెట్టె లోపలి నుంచి వెళ్లలేదు. ఉపాయం: రెండు ముఖాలను చదునుగా <b>విప్పండి</b>, అప్పుడు అతి చిన్న దారి వలపై ఒక <b>సరళ రేఖ</b>.","sw.ways":"విప్పడానికి 3 మార్గాలు ఉన్నాయి: సుమారు {p0}, {p1}, {p2} cm.","sw.short":"అతి చిన్నది <b>{p0} cm</b>: చదును వలపై {x}, {y} మీదుగా అడ్డంగా (ఆ లంబకోణ త్రిభుజంలో పొడవైన భుజం).","sw.antTry":"ప్రయత్నించండి: ఎత్తు మార్చండి. వేరే విప్పు మార్గం అతి చిన్నది కావచ్చు.",
  "name":"త్రిమితీయ ఆకారాలు: వలలు, దృశ్యాలు, ఉపరితల వైశాల్యం",
  "fsub":"వల ఒక ఘనాన్ని సమతల ముఖాలుగా విప్పుతుంది · ఉపరితల వైశాల్యం = ముఖాల వైశాల్యాల మొత్తం · ముందు, పై, పక్క దృశ్యాలు · ఆయిలర్: F + V − E = 2",
  "idea":"ఒక ఘనాన్ని దాని అంచుల వెంట విప్పితే సమతల వల వస్తుంది: దాని ఉపరితల వైశాల్యం వల ముఖాల మొత్తం వైశాల్యమే.",
  "p.l":"పొడవు l","p.w":"వెడల్పు b","p.h":"ఎత్తు h",
  "ex.gift":"🎁 బహుమతి పెట్టె: దీర్ఘఘనం వల","ex.tent":"⛺ గుడారం: త్రిభుజాకార పట్టకం","ex.pyramid":"🔺 కాగితపు పిరమిడ్: చతురస్ర భూమి","ex.blocks":"🧱 పేర్చిన ఘనాలు: దృశ్యాలు, సమమితీయ చిత్రం","ex.ant":"🐜 పెట్టెపై చీమ: అతి చిన్న దారి",
  "v.faces":"ముఖాలు","v.sa":"ఉపరితల వైశాల్యం","v.vol":"ఘనపరిమాణం","v.slant":"ఏటవాలు ఎత్తు s","v.tri":"2 త్రిభుజాలు","v.rects":"3 దీర్ఘచతురస్రాలు","v.base":"చతురస్ర భూమి","v.tris":"4 త్రిభుజాలు","v.cubes":"ఘనాలు","v.foot":"భూమి జాలం","v.tall":"ఎత్తైన స్తంభం","v.path":"విప్పిన దారి","v.short":"అతి చిన్నది",
  "t1.gift":"{l} × {w} × {h} cm పెట్టె 6 దీర్ఘచతురస్రాలుగా, 3 సమాన జతలుగా విప్పుతుంది: చుట్టే కాగితం = 2(lb + bh + hl) = {S} cm² (అతివ్యాప్తి అదనం).",
  "t2.euler":"ఏ బహుముఖికైనా ముఖాలు F, శీర్షాలు V, అంచులు E లెక్కించండి: F + V − E = 2 (ఆయిలర్ సూత్రం). దీర్ఘఘనం: 6 + 8 − 12 = 2.",
  "t3.gift":"అడగండి: ఘనానికి 11 వేర్వేరు వలలు ఉన్నాయి. మీరు మూడు గీయగలరా? 6 చతురస్రాల ఏ ఆకారాలు ఘనంగా మడవవు?",
  "t4.net":"వల ఒకదానిపై ఒకటి పడకుండా మడవాలి, ప్రతి అంచు సరిగ్గా మరో అంచుతో కలవాలి.",
  "t1.tent":"గుడారం త్రిభుజాకార పట్టకం: 2 త్రిభుజాలు, 3 దీర్ఘచతురస్రాలు. ఏటవాలు భుజం s = {s} cm, మొత్తం గుడ్డ = {T} cm².",
  "t3.tent":"అడగండి: నేల తెరిచి ఉంది. నేల దీర్ఘచతురస్రాన్ని వదిలేస్తే ఎంత గుడ్డ మిగులుతుంది?",
  "t1.pyr":"చతురస్ర పిరమిడ్ ఒక చతురస్రం, 4 త్రిభుజాలుగా విప్పుతుంది. ఏటవాలు ఎత్తు s = {sl} cm (ఎత్తు, సగం భూమిపై పైథాగరస్); ఉపరితల వైశాల్యం = {P} cm².",
  "t3.pyr":"పిరమిడ్‌లు, పట్టకాలు, స్థూపాలు, శంకువులకు వాటి భూమిని బట్టి పేరు: త్రిభుజాకార పట్టకం చివరలు త్రిభుజాలు; చతురస్ర పిరమిడ్ భూమి చతురస్రం.",
  "t1.blocks":"{n} ఏకాంక ఘనాలు. చుక్కల జాలంపై సమమితీయ చిత్రం ఒకేసారి మూడు ముఖాలు చూపుతుంది; ముందు, పక్క, పై దృశ్యాలు ఒక్కో ముఖం చూపుతాయి.",
  "t2.blocks":"ప్రతి చతురస్రంపై ఎత్తు రాసిన పై దృశ్యం దొంతరను మళ్లీ కట్టడానికి చాలు: ఒక 'ప్లాన్'.",
  "t3.blocks":"అడగండి: రెండు వేర్వేరు దొంతరలకు ఒకే ముందు, పక్క దృశ్యాలు ఉండవచ్చా? (అవును: ఎత్తులున్న ప్లాన్ మాత్రమే దొంతరను నిర్ణయిస్తుంది.)",
  "t4.blocks":"వాస్తుశిల్పులు, ఇంజినీర్లు ఏదైనా కట్టే ముందు ఈ దృశ్యాలు (ఎలివేషన్, ప్లాన్) గీస్తారు.",
  "t1.ant":"ఉపరితలంపై అతి చిన్న దారి కోసం రెండు ముఖాలను సమతలంగా విప్పండి: వలపై సరళరేఖ √({a}² + ({b})²) = {d} cm.",
  "t2.ant":"పెట్టెను విప్పడానికి మూడు మార్గాలు; మూడింటినీ పోల్చి చిన్నది తీసుకోండి.",
  "t3.ant":"అడగండి: చీమ పెట్టె గుండా నేరుగా ఎందుకు వెళ్లలేదు? (అది ఉపరితలంపై నడుస్తుంది, లోపల కాదు.)",
  "q1.gift":"బోర్డుపై: ఒక పెట్టె {l} cm × {w} cm × {h} cm. దానిని సరిగ్గా కప్పడానికి ఎంత కాగితం కావాలి?",
  "q1.tent":"బోర్డుపై: గుడార పట్టకం పొడవు {l} cm, దాని త్రిభుజ భూమి {w} cm, ఎత్తు {h} cm. మొత్తం ఉపరితల వైశాల్యం కనుక్కోండి.",
  "q1.pyr":"బోర్డుపై: చతురస్ర పిరమిడ్ భూమి {w} cm, ఎత్తు {h} cm. ఉపరితల వైశాల్యం కనుక్కోండి.",
  "q1.blocks":"బోర్డుపై: దొంతర ప్లాన్ {a} × {b} చతురస్రాలు, వాటిపై ఎత్తులు రాసి ఉన్నాయి. ఎన్ని ఘనాలు ఉన్నాయి?","s1.blocks":"ప్లాన్‌పై రాసిన ఎత్తులను కూడండి",
  "q1.ant":"బోర్డుపై: ఒక చీమ {l} × {w} × {h} cm పెట్టె ఉపరితలంపై ఒక మూల నుండి ఎదుటి మూలకు నడుస్తుంది. దారి ఎంత చిన్నది కాగలదు?","s1.ant":"రెండు ముఖాలను ఒక దీర్ఘచతురస్రంగా విప్పి పైథాగరస్ వాడండి; మూడు మార్గాలూ ప్రయత్నించండి",
  "q2":"ఒక పెట్టె {l} cm × {w} cm × {h} cm. దాని ఉపరితల వైశాల్యం కనుక్కోండి.",
  "q3":"{s} యొక్క ముఖాలు, శీర్షాలు, అంచులు లెక్కించి ఆయిలర్ సూత్రాన్ని సరిచూడండి.",
  "sh1":"త్రిభుజాకార పట్టకం","sh2":"చతురస్ర పిరమిడ్","sh3":"పంచభుజి పట్టకం","sh4":"ఘనం","sh5":"షడ్భుజి పట్టకం",
  "q4":"ఒక ఘనం అంచు {a} cm. దాని ఉపరితల వైశాల్యం ఎంత?","s4":"ఘనం వల 6 సమాన చతురస్రాలు",
  "q5":"ఒక చీమ {l} × {w} × {h} cm పెట్టె ఉపరితలంపై ఎదురెదురు మూలల మధ్య నడుస్తుంది. అతి చిన్న దారి కనుక్కోండి.",
  "c.unfold":"విప్పి, సరళరేఖ గీయండి","c.front":"ముందు దృశ్యం","c.side":"పక్క దృశ్యం","c.top":"పై దృశ్యం","c.cubes":"{n} ఘనాలు"
 },
 ta:{
  "sw.net":"<b>வலை</b> என்பது ஒரு பெட்டியை அதன் விளிம்புகள் வழியே விரித்தால் கிடைக்கும் தட்டையான வடிவம். <b>புறப்பரப்பு</b> (வெளிப்புற உறை முழுவதும்) என்பது வலையின் மொத்தப் பரப்பு.","sw.giftQ":"ஒரு பரிசுப் பெட்டியின் நீளம் {l} cm, அகலம் {w} cm, உயரம் {h} cm. அதை மூட எவ்வளவு சுற்றுத்தாள் தேவை?","sw.giftNet":"இது விரிந்தால் 6 செவ்வகங்கள், 3 சம ஜோடிகளாக: {l} × {w} = {lw}, {w} × {h} = {wh}, {h} × {l} = {hl} cm².","sw.giftSum":"அவற்றைக் கூட்டி இருமடங்காக்குங்கள்: 2 × ({lw} + {wh} + {hl}) {e} <b>{box} cm²</b> (சதுர சென்டிமீட்டர்), ஒட்டுவதற்குச் சற்றுக் கூடுதலாக.","sw.giftTry":"முயன்று பாருங்கள்: மூன்று பக்கங்களையும் சமமாக்குங்கள். கனசதுரம் கிடைக்கும்: 6 சம சதுரங்கள்.","sw.tentQ":"கூடாரம் ஒரு முக்கோணப் பட்டகம்: நீளம் {l} cm, தரையில் அகலம் {w} cm, உயரம் {h} cm.","sw.tentNet":"அதன் வலை: முனைகளில் 2 முக்கோணங்கள், 3 செவ்வகங்கள். சாய்வான பக்கம் {s} cm ({w2}, {h} பக்கங்கள் கொண்ட செங்கோண முக்கோணத்தின் நீளமான பக்கம்).","sw.tentNetA":"அதன் வலை: முனைகளில் 2 முக்கோணங்கள், 3 செவ்வகங்கள். சாய்வான பக்கம் சுமார் {s} cm ({w2}, {h} பக்கங்கள் கொண்ட செங்கோண முக்கோணத்தின் நீளமான பக்கம்).","sw.tentSum":"முனைகள்: 2 × பாதி × {w} × {h} = {wh}. தரை: {l} × {w} = {lw}. கூரையின் இரண்டு பக்கங்கள்: 2 × {l} × {s} {e1} {ls2}. மொத்தம் {e2} <b>{T} cm²</b> கித்தான் துணி.","sw.tentTry":"முயன்று பாருங்கள்: கூடாரத்தை உயரமாக்குங்கள். கூரைப் பக்கங்கள் பெரிதாகும்.","sw.pyrQ":"ஒரு காகிதப் பிரமிடின் அடிப்பக்கம் ஒவ்வொரு பக்கமும் {w} cm உள்ள சதுரம், அதன் உயரம் {h} cm.","sw.pyrNote":"(அடிப்பக்கத்தை அகல நகர்த்தி மட்டுமே தீர்மானிக்கிறது.)","sw.pyrNet":"அதன் வலை: 1 சதுரம், 4 முக்கோணங்கள். ஒவ்வொரு முக்கோணத்தின் முகத்தின் மேலான உயரம் (சாய்வுயரம்) {sl} cm: {w2}, {h} பக்கங்கள் கொண்ட செங்கோண முக்கோணத்தின் நீளமான பக்கம்.","sw.pyrNetA":"அதன் வலை: 1 சதுரம், 4 முக்கோணங்கள். ஒவ்வொரு முக்கோணத்தின் முகத்தின் மேலான உயரம் (சாய்வுயரம்) சுமார் {sl} cm: {w2}, {h} பக்கங்கள் கொண்ட செங்கோண முக்கோணத்தின் நீளமான பக்கம்.","sw.pyrSum":"அடிப்பக்கம்: {w} × {w} = {ww}. முக்கோணங்கள்: 4 × பாதி × {w} × {sl} {e1} {t4}. மொத்தம் {e2} <b>{P} cm²</b>.","sw.pyrTry":"முயன்று பாருங்கள்: அதை உயரமாக்குங்கள். முக்கோணங்கள் நீளும், அடிப்பக்கம் மாறாது.","sw.blocksQ":"கனசதுரங்கள் {nx} × {ny} கட்டங்களின் மேல், அதிகபட்சம் {H} உயரம் வரை அடுக்கப்பட்டுள்ளன. எத்தனை கனசதுரங்கள்?","sw.iso":"புள்ளிக் கட்டத்தில் வரைந்த <b>சமஅளவு வரைபடம்</b> ஒரே நேரத்தில் மூன்று முகங்களைக் காட்டும். <b>முன்</b>, <b>பக்க</b>, <b>மேல் தோற்றங்கள்</b> ஒவ்வொன்றும் ஒரே ஒரு முகத்தைக் காட்டும், நேர் எதிரிலிருந்து எடுத்த புகைப்படங்கள் போல.","sw.count":"ஒவ்வொரு நிரலையும் எண்ணிக் கூட்டுங்கள்: <b>{n} கனசதுரங்கள்</b>.","sw.plan":"ஒவ்வொரு கட்டத்திலும் உயரம் எழுதிய மேல் தோற்றம் (ஒரு \"திட்டப் படம்\") அந்த அடுக்கை மீண்டும் கட்டப் போதுமானது.","sw.blocksTry":"முயன்று பாருங்கள்: உயரத்தைக் கூட்டுங்கள். நிரல்கள் வளரும், முன் மற்றும் பக்கத் தோற்றங்களும் வளரும்.","sw.antQ":"{l} × {w} × {h} cm பெட்டியின் மேல் ஓர் எறும்பு ஒரு மூலையிலிருந்து எதிர் மூலைக்குப் பரப்பின் மேலேயே நடக்கிறது.","sw.antTrick":"அது பெட்டியை ஊடுருவிச் செல்ல முடியாது. உத்தி: இரண்டு முகங்களைத் தட்டையாக <b>விரியுங்கள்</b>; அப்போது குறுகிய பாதை வலையின் மேல் ஒரு <b>நேர்கோடு</b>.","sw.ways":"விரிக்க 3 வழிகள் உள்ளன: சுமார் {p0}, {p1}, {p2} cm.","sw.short":"குறுகியது <b>{p0} cm</b>: தட்டையான வலையில் {x}, {y} குறுக்கே (அந்தச் செங்கோண முக்கோணத்தின் நீளமான பக்கம்).","sw.antTry":"முயன்று பாருங்கள்: உயரத்தை மாற்றுங்கள். வேறொரு விரிப்பு குறுகியதாக மாறலாம்.",
  "name":"முப்பரிமாண வடிவங்கள்: வலைகள், தோற்றங்கள், புறப்பரப்பு",
  "fsub":"வலை ஒரு திண்மத்தைத் தட்டையான முகங்களாக விரிக்கும் · புறப்பரப்பு = முகங்களின் பரப்புகளின் கூடுதல் · முன், மேல், பக்கத் தோற்றங்கள் · ஆய்லர்: F + V − E = 2",
  "idea":"ஒரு திண்மத்தை அதன் விளிம்புகள் வழியே விரித்தால் தட்டையான வலை கிடைக்கும்: அதன் புறப்பரப்பு வலையின் முகங்களின் மொத்தப் பரப்பே.",
  "p.l":"நீளம் l","p.w":"அகலம் b","p.h":"உயரம் h",
  "ex.gift":"🎁 பரிசுப் பெட்டி: கனச்செவ்வக வலை","ex.tent":"⛺ கூடாரம்: முக்கோணப் பட்டகம்","ex.pyramid":"🔺 காகிதப் பிரமிடு: சதுர அடிப்பக்கம்","ex.blocks":"🧱 அடுக்கிய கனசதுரங்கள்: தோற்றங்களும் சமஅளவு வரைபடமும்","ex.ant":"🐜 பெட்டியின் மேல் எறும்பு: குறுகிய பாதை",
  "v.faces":"முகங்கள்","v.sa":"புறப்பரப்பு","v.vol":"கனஅளவு","v.slant":"சாய்வுயரம் s","v.tri":"2 முக்கோணங்கள்","v.rects":"3 செவ்வகங்கள்","v.base":"சதுர அடிப்பக்கம்","v.tris":"4 முக்கோணங்கள்","v.cubes":"கனசதுரங்கள்","v.foot":"அடிக் கட்டம்","v.tall":"உயரமான நிரல்","v.path":"விரித்த பாதை","v.short":"குறுகியது",
  "t1.gift":"{l} × {w} × {h} cm பெட்டி 6 செவ்வகங்களாக, 3 சம சோடிகளாக விரியும்: சுற்றும் காகிதம் = 2(lb + bh + hl) = {S} cm² (மேற்பொருந்தல் கூடுதல்).",
  "t2.euler":"எந்தப் பன்முகியின் முகங்கள் F, உச்சிகள் V, விளிம்புகள் E ஐ எண்ணுங்கள்: F + V − E = 2 (ஆய்லர் சூத்திரம்). கனச்செவ்வகம்: 6 + 8 − 12 = 2.",
  "t3.gift":"கேளுங்கள்: கனசதுரத்துக்கு 11 வெவ்வேறு வலைகள் உண்டு. மூன்றை வரைய முடியுமா? 6 சதுரங்களின் எந்த வடிவங்கள் கனசதுரமாக மடியாது?",
  "t4.net":"வலை ஒன்றின் மேல் ஒன்று படாமல் மடிய வேண்டும், ஒவ்வொரு விளிம்பும் சரியாக வேறொரு விளிம்புடன் சேர வேண்டும்.",
  "t1.tent":"கூடாரம் ஒரு முக்கோணப் பட்டகம்: 2 முக்கோணங்கள், 3 செவ்வகங்கள். சாய்ந்த பக்கம் s = {s} cm, மொத்தத் துணி = {T} cm².",
  "t3.tent":"கேளுங்கள்: தரை திறந்துள்ளது. தரைச் செவ்வகத்தை விட்டால் எவ்வளவு துணி மிச்சம்?",
  "t1.pyr":"சதுரப் பிரமிடு ஒரு சதுரமாகவும் 4 முக்கோணங்களாகவும் விரியும். சாய்வுயரம் s = {sl} cm (உயரம், பாதி அடிப்பக்கம் மீது பித்தாகரஸ்); புறப்பரப்பு = {P} cm².",
  "t3.pyr":"பிரமிடுகள், பட்டகங்கள், உருளைகள், கூம்புகள் அடிப்பக்கத்தால் பெயர் பெறும்: முக்கோணப் பட்டகத்தின் முனைகள் முக்கோணங்கள்; சதுரப் பிரமிடின் அடிப்பக்கம் சதுரம்.",
  "t1.blocks":"{n} அலகுக் கனசதுரங்கள். புள்ளிக் கட்டத்தில் சமஅளவு வரைபடம் ஒரே நேரத்தில் மூன்று முகங்களைக் காட்டும்; முன், பக்க, மேல் தோற்றங்கள் ஒவ்வொன்றும் ஒரு முகம்.",
  "t2.blocks":"ஒவ்வொரு சதுரத்திலும் உயரம் எழுதிய மேல் தோற்றம் அடுக்கை மீண்டும் கட்டப் போதும்: ஒரு 'திட்டம்'.",
  "t3.blocks":"கேளுங்கள்: இரண்டு வேறு அடுக்குகளுக்கு ஒரே முன், பக்கத் தோற்றங்கள் இருக்குமா? (ஆம்: உயரங்களுடன் கூடிய திட்டம் மட்டுமே அடுக்கை உறுதிசெய்யும்.)",
  "t4.blocks":"கட்டடக் கலைஞர்களும் பொறியாளர்களும் எதையும் கட்டும் முன் இந்தத் தோற்றங்களை (முகப்பு, திட்டம்) வரைவர்.",
  "t1.ant":"புறப்பரப்பில் குறுகிய பாதை காண இரண்டு முகங்களைத் தட்டையாக விரியுங்கள்: வலையில் நேர்கோடு √({a}² + ({b})²) = {d} cm.",
  "t2.ant":"பெட்டியை விரிக்க மூன்று வழிகள்; மூன்றையும் ஒப்பிட்டுச் சிறியதை எடுங்கள்.",
  "t3.ant":"கேளுங்கள்: எறும்பு ஏன் பெட்டியின் ஊடே நேராகச் செல்ல முடியாது? (அது புறப்பரப்பில் நடக்கிறது, உள்ளே அல்ல.)",
  "q1.gift":"பலகையில்: ஒரு பெட்டி {l} cm × {w} cm × {h} cm. அதைச் சரியாக மூட எவ்வளவு காகிதம் வேண்டும்?",
  "q1.tent":"பலகையில்: கூடாரப் பட்டகம் {l} cm நீளம், அதன் முக்கோண அடிப்பக்கம் {w} cm, உயரம் {h} cm. மொத்தப் புறப்பரப்பு காண்க.",
  "q1.pyr":"பலகையில்: சதுரப் பிரமிடின் அடிப்பக்கம் {w} cm, உயரம் {h} cm. புறப்பரப்பு காண்க.",
  "q1.blocks":"பலகையில்: அடுக்கின் திட்டம் {a} × {b} சதுரங்கள், அவற்றில் உயரங்கள் எழுதியுள்ளன. எத்தனை கனசதுரங்கள்?","s1.blocks":"திட்டத்தில் எழுதிய உயரங்களைக் கூட்டுக",
  "q1.ant":"பலகையில்: ஓர் எறும்பு {l} × {w} × {h} cm பெட்டியின் புறப்பரப்பில் ஒரு மூலையிலிருந்து எதிர் மூலைக்கு நடக்கிறது. பாதை எவ்வளவு குறுகியதாக இருக்கலாம்?","s1.ant":"இரண்டு முகங்களை ஒரு செவ்வகமாக விரித்து பித்தாகரஸ் பயன்படுத்துக; மூன்று வழிகளையும் முயல்க",
  "q2":"ஒரு பெட்டி {l} cm × {w} cm × {h} cm. அதன் புறப்பரப்பு காண்க.",
  "q3":"{s} இன் முகங்கள், உச்சிகள், விளிம்புகளை எண்ணி ஆய்லர் சூத்திரத்தைச் சரிபார்க்க.",
  "sh1":"முக்கோணப் பட்டகம்","sh2":"சதுரப் பிரமிடு","sh3":"ஐங்கோணப் பட்டகம்","sh4":"கனசதுரம்","sh5":"அறுகோணப் பட்டகம்",
  "q4":"ஒரு கனசதுரத்தின் விளிம்பு {a} cm. அதன் புறப்பரப்பு என்ன?","s4":"கனசதுர வலை 6 சம சதுரங்கள்",
  "q5":"ஓர் எறும்பு {l} × {w} × {h} cm பெட்டியின் புறப்பரப்பில் எதிர் மூலைகளுக்கு இடையே நடக்கிறது. குறுகிய பாதை காண்க.",
  "c.unfold":"விரித்து, நேர்கோடு","c.front":"முன் தோற்றம்","c.side":"பக்கத் தோற்றம்","c.top":"மேல் தோற்றம்","c.cubes":"{n} கனசதுரங்கள்"
 },
 kn:{
  "sw.net":"<b>ಜಾಲ</b> ಎಂದರೆ ಒಂದು ಪೆಟ್ಟಿಗೆಯನ್ನು ಅದರ ಅಂಚುಗಳ ಉದ್ದಕ್ಕೂ ಬಿಚ್ಚಿದಾಗ ಸಿಗುವ ಚಪ್ಪಟೆ ಆಕೃತಿ. <b>ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ</b> (ಹೊರಗಿನ ಸಂಪೂರ್ಣ ಹೊದಿಕೆ) ಎಂದರೆ ಜಾಲದ ಒಟ್ಟು ವಿಸ್ತೀರ್ಣ.","sw.giftQ":"ಒಂದು ಉಡುಗೊರೆ ಪೆಟ್ಟಿಗೆಯ ಉದ್ದ {l} cm, ಅಗಲ {w} cm, ಎತ್ತರ {h} cm. ಅದನ್ನು ಮುಚ್ಚಲು ಎಷ್ಟು ಸುತ್ತುವ ಕಾಗದ ಬೇಕು?","sw.giftNet":"ಇದು ಬಿಚ್ಚಿದರೆ 6 ಆಯತಗಳು, 3 ಸಮ ಜೋಡಿಗಳಾಗಿ: {l} × {w} = {lw}, {w} × {h} = {wh}, {h} × {l} = {hl} cm².","sw.giftSum":"ಅವುಗಳನ್ನು ಕೂಡಿಸಿ ಎರಡು ಪಟ್ಟು ಮಾಡಿ: 2 × ({lw} + {wh} + {hl}) {e} <b>{box} cm²</b> (ಚದರ ಸೆಂಟಿಮೀಟರ್), ಅಂಟಿಸಲು ಸ್ವಲ್ಪ ಹೆಚ್ಚು.","sw.giftTry":"ಪ್ರಯತ್ನಿಸಿ: ಮೂರೂ ಬಾಹುಗಳನ್ನು ಸಮ ಮಾಡಿ. ಘನ ಸಿಗುತ್ತದೆ: 6 ಸಮ ಚೌಕಗಳು.","sw.tentQ":"ಡೇರೆ ಒಂದು ತ್ರಿಕೋನ ಪಟ್ಟಕ: ಉದ್ದ {l} cm, ನೆಲದಲ್ಲಿ ಅಗಲ {w} cm, ಎತ್ತರ {h} cm.","sw.tentNet":"ಅದರ ಜಾಲ: ತುದಿಗಳಲ್ಲಿ 2 ತ್ರಿಭುಜಗಳು ಮತ್ತು 3 ಆಯತಗಳು. ಇಳಿಜಾರಿನ ಬಾಹು {s} cm ({w2} ಮತ್ತು {h} ಬಾಹುಗಳ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು).","sw.tentNetA":"ಅದರ ಜಾಲ: ತುದಿಗಳಲ್ಲಿ 2 ತ್ರಿಭುಜಗಳು ಮತ್ತು 3 ಆಯತಗಳು. ಇಳಿಜಾರಿನ ಬಾಹು ಸುಮಾರು {s} cm ({w2} ಮತ್ತು {h} ಬಾಹುಗಳ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು).","sw.tentSum":"ತುದಿಗಳು: 2 × ಅರ್ಧ × {w} × {h} = {wh}. ನೆಲ: {l} × {w} = {lw}. ಛಾವಣಿಯ ಎರಡು ಬದಿಗಳು: 2 × {l} × {s} {e1} {ls2}. ಒಟ್ಟು {e2} <b>{T} cm²</b> ಕ್ಯಾನ್ವಾಸ್ ಬಟ್ಟೆ.","sw.tentTry":"ಪ್ರಯತ್ನಿಸಿ: ಡೇರೆಯನ್ನು ಎತ್ತರ ಮಾಡಿ. ಛಾವಣಿಯ ಬದಿಗಳು ದೊಡ್ಡದಾಗುತ್ತವೆ.","sw.pyrQ":"ಒಂದು ಕಾಗದದ ಪಿರಮಿಡ್‌ನ ಪಾದ ಪ್ರತಿ ಬದಿ {w} cm ಇರುವ ಚೌಕ, ಅದರ ಎತ್ತರ {h} cm.","sw.pyrNote":"(ಪಾದವನ್ನು ಅಗಲದ ಸ್ಲೈಡರ್ ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತದೆ.)","sw.pyrNet":"ಅದರ ಜಾಲ: 1 ಚೌಕ ಮತ್ತು 4 ತ್ರಿಭುಜಗಳು. ಪ್ರತಿ ತ್ರಿಭುಜದ ಮುಖದ ಮೇಲಿನ ಎತ್ತರ (ಓರೆ ಎತ್ತರ) {sl} cm: {w2} ಮತ್ತು {h} ಬಾಹುಗಳ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು.","sw.pyrNetA":"ಅದರ ಜಾಲ: 1 ಚೌಕ ಮತ್ತು 4 ತ್ರಿಭುಜಗಳು. ಪ್ರತಿ ತ್ರಿಭುಜದ ಮುಖದ ಮೇಲಿನ ಎತ್ತರ (ಓರೆ ಎತ್ತರ) ಸುಮಾರು {sl} cm: {w2} ಮತ್ತು {h} ಬಾಹುಗಳ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು.","sw.pyrSum":"ಪಾದ: {w} × {w} = {ww}. ತ್ರಿಭುಜಗಳು: 4 × ಅರ್ಧ × {w} × {sl} {e1} {t4}. ಒಟ್ಟು {e2} <b>{P} cm²</b>.","sw.pyrTry":"ಪ್ರಯತ್ನಿಸಿ: ಅದನ್ನು ಎತ್ತರ ಮಾಡಿ. ತ್ರಿಭುಜಗಳು ಉದ್ದವಾಗುತ್ತವೆ, ಪಾದ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.blocksQ":"ಘನಗಳನ್ನು {nx} × {ny} ಜಾಲರಿಯ ಮೇಲೆ, ಗರಿಷ್ಠ {H} ಎತ್ತರದವರೆಗೆ ಪೇರಿಸಲಾಗಿದೆ. ಎಷ್ಟು ಘನಗಳಿವೆ?","sw.iso":"ಚುಕ್ಕೆಗಳ ಜಾಲರಿಯ ಮೇಲಿನ <b>ಸಮಮಿತೀಯ ಚಿತ್ರ</b> ಒಮ್ಮೆಗೆ ಮೂರು ಮುಖಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. <b>ಮುಂದಿನ</b>, <b>ಪಕ್ಕದ</b> ಮತ್ತು <b>ಮೇಲಿನ ನೋಟಗಳು</b> ಪ್ರತಿಯೊಂದೂ ಒಂದೇ ಮುಖವನ್ನು ತೋರಿಸುತ್ತವೆ, ನೇರವಾಗಿ ಎದುರಿನಿಂದ ತೆಗೆದ ಫೋಟೋಗಳಂತೆ.","sw.count":"ಪ್ರತಿ ಕಂಬವನ್ನು ಎಣಿಸಿ ಕೂಡಿಸಿ: <b>{n} ಘನಗಳು</b>.","sw.plan":"ಪ್ರತಿ ಚೌಕದಲ್ಲಿ ಎತ್ತರ ಬರೆದ ಮೇಲಿನ ನೋಟ (ಒಂದು \"ನಕ್ಷೆ\") ಆ ರಾಶಿಯನ್ನು ಮತ್ತೆ ಕಟ್ಟಲು ಸಾಕು.","sw.blocksTry":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರ ಹೆಚ್ಚಿಸಿ. ಕಂಬಗಳು ಬೆಳೆಯುತ್ತವೆ, ಮುಂದಿನ ಮತ್ತು ಪಕ್ಕದ ನೋಟಗಳೂ ಬೆಳೆಯುತ್ತವೆ.","sw.antQ":"{l} × {w} × {h} cm ಪೆಟ್ಟಿಗೆಯ ಮೇಲೆ ಒಂದು ಇರುವೆ ಒಂದು ಮೂಲೆಯಿಂದ ಎದುರಿನ ಮೂಲೆಗೆ ಮೇಲ್ಮೈ ಮೇಲೆಯೇ ನಡೆಯುತ್ತದೆ.","sw.antTrick":"ಅದು ಪೆಟ್ಟಿಗೆಯ ಒಳಗಿನಿಂದ ಹೋಗಲಾರದು. ಉಪಾಯ: ಎರಡು ಮುಖಗಳನ್ನು ಚಪ್ಪಟೆಯಾಗಿ <b>ಬಿಚ್ಚಿ</b>; ಆಗ ಅತಿ ಕಡಿಮೆ ದಾರಿ ಜಾಲದ ಮೇಲೆ ಒಂದು <b>ಸರಳ ರೇಖೆ</b>.","sw.ways":"ಬಿಚ್ಚಲು 3 ರೀತಿಗಳಿವೆ: ಸುಮಾರು {p0}, {p1} ಮತ್ತು {p2} cm.","sw.short":"ಅತಿ ಕಡಿಮೆಯದು <b>{p0} cm</b>: ಚಪ್ಪಟೆ ಜಾಲದ ಮೇಲೆ {x} ಮತ್ತು {y} ಅಡ್ಡಲಾಗಿ (ಆ ಲಂಬಕೋನ ತ್ರಿಭುಜದ ಉದ್ದದ ಬಾಹು).","sw.antTry":"ಪ್ರಯತ್ನಿಸಿ: ಎತ್ತರ ಬದಲಿಸಿ. ಬೇರೆ ಬಿಚ್ಚುವ ರೀತಿ ಅತಿ ಕಡಿಮೆಯದಾಗಬಹುದು.",
  "name":"ಮೂರು ಆಯಾಮದ ಆಕೃತಿಗಳು: ಜಾಲಗಳು, ನೋಟಗಳು, ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ",
  "fsub":"ಜಾಲವು ಘನವನ್ನು ಚಪ್ಪಟೆ ಮುಖಗಳಾಗಿ ಬಿಚ್ಚುತ್ತದೆ · ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ = ಮುಖಗಳ ವಿಸ್ತೀರ್ಣಗಳ ಮೊತ್ತ · ಮುಂದಿನ, ಮೇಲಿನ, ಪಕ್ಕದ ನೋಟಗಳು · ಆಯ್ಲರ್: F + V − E = 2",
  "idea":"ಒಂದು ಘನವನ್ನು ಅದರ ಅಂಚುಗಳ ಉದ್ದಕ್ಕೂ ಬಿಚ್ಚಿದರೆ ಚಪ್ಪಟೆ ಜಾಲ ಸಿಗುತ್ತದೆ: ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಜಾಲದ ಮುಖಗಳ ಒಟ್ಟು ವಿಸ್ತೀರ್ಣವೇ.",
  "p.l":"ಉದ್ದ l","p.w":"ಅಗಲ b","p.h":"ಎತ್ತರ h",
  "ex.gift":"🎁 ಉಡುಗೊರೆ ಪೆಟ್ಟಿಗೆ: ಆಯತಘನದ ಜಾಲ","ex.tent":"⛺ ಡೇರೆ: ತ್ರಿಕೋನ ಪಟ್ಟಕ","ex.pyramid":"🔺 ಕಾಗದದ ಪಿರಮಿಡ್: ಚೌಕ ಪಾದ","ex.blocks":"🧱 ಪೇರಿಸಿದ ಘನಗಳು: ನೋಟಗಳು ಮತ್ತು ಸಮಮಿತೀಯ ಚಿತ್ರ","ex.ant":"🐜 ಪೆಟ್ಟಿಗೆಯ ಮೇಲೆ ಇರುವೆ: ಅತಿ ಕಡಿಮೆ ದಾರಿ",
  "v.faces":"ಮುಖಗಳು","v.sa":"ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ","v.vol":"ಘನಫಲ","v.slant":"ಓರೆ ಎತ್ತರ s","v.tri":"2 ತ್ರಿಭುಜಗಳು","v.rects":"3 ಆಯತಗಳು","v.base":"ಚೌಕ ಪಾದ","v.tris":"4 ತ್ರಿಭುಜಗಳು","v.cubes":"ಘನಗಳು","v.foot":"ಪಾದದ ಜಾಲರಿ","v.tall":"ಎತ್ತರದ ಸ್ತಂಭ","v.path":"ಬಿಚ್ಚಿದ ದಾರಿ","v.short":"ಅತಿ ಕಡಿಮೆ",
  "t1.gift":"{l} × {w} × {h} cm ಪೆಟ್ಟಿಗೆ 6 ಆಯತಗಳಾಗಿ, 3 ಸಮ ಜೊತೆಗಳಲ್ಲಿ ಬಿಚ್ಚುತ್ತದೆ: ಸುತ್ತುವ ಕಾಗದ = 2(lb + bh + hl) = {S} cm² (ಅತಿಕ್ರಮಣ ಹೆಚ್ಚುವರಿ).",
  "t2.euler":"ಯಾವುದೇ ಬಹುಮುಖಿಯ ಮುಖಗಳು F, ಶೃಂಗಗಳು V, ಅಂಚುಗಳು E ಎಣಿಸಿ: F + V − E = 2 (ಆಯ್ಲರ್ ಸೂತ್ರ). ಆಯತಘನ: 6 + 8 − 12 = 2.",
  "t3.gift":"ಕೇಳಿ: ಘನಕ್ಕೆ 11 ಬೇರೆ ಜಾಲಗಳಿವೆ. ಮೂರನ್ನು ಬರೆಯಬಲ್ಲಿರಾ? 6 ಚೌಕಗಳ ಯಾವ ಆಕೃತಿಗಳು ಘನವಾಗಿ ಮಡಚುವುದಿಲ್ಲ?",
  "t4.net":"ಜಾಲವು ಒಂದರ ಮೇಲೊಂದು ಬೀಳದೆ ಮಡಚಬೇಕು, ಪ್ರತಿ ಅಂಚು ನಿಖರವಾಗಿ ಇನ್ನೊಂದು ಅಂಚಿನೊಂದಿಗೆ ಸೇರಬೇಕು.",
  "t1.tent":"ಡೇರೆ ಒಂದು ತ್ರಿಕೋನ ಪಟ್ಟಕ: 2 ತ್ರಿಭುಜಗಳು ಮತ್ತು 3 ಆಯತಗಳು. ಓರೆ ಬಾಹು s = {s} cm, ಒಟ್ಟು ಬಟ್ಟೆ = {T} cm².",
  "t3.tent":"ಕೇಳಿ: ನೆಲ ತೆರೆದಿದೆ. ನೆಲದ ಆಯತವನ್ನು ಬಿಟ್ಟರೆ ಎಷ್ಟು ಬಟ್ಟೆ ಉಳಿಯುತ್ತದೆ?",
  "t1.pyr":"ಚೌಕ ಪಿರಮಿಡ್ ಒಂದು ಚೌಕ ಮತ್ತು 4 ತ್ರಿಭುಜಗಳಾಗಿ ಬಿಚ್ಚುತ್ತದೆ. ಓರೆ ಎತ್ತರ s = {sl} cm (ಎತ್ತರ ಮತ್ತು ಅರ್ಧ ಪಾದದ ಮೇಲೆ ಪೈಥಾಗೊರಸ್); ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ = {P} cm².",
  "t3.pyr":"ಪಿರಮಿಡ್, ಪಟ್ಟಕ, ಸಿಲಿಂಡರ್, ಶಂಕುಗಳಿಗೆ ಅವುಗಳ ಪಾದದಿಂದ ಹೆಸರು: ತ್ರಿಕೋನ ಪಟ್ಟಕದ ತುದಿಗಳು ತ್ರಿಭುಜಗಳು; ಚೌಕ ಪಿರಮಿಡ್‌ನ ಪಾದ ಚೌಕ.",
  "t1.blocks":"{n} ಏಕಮಾನ ಘನಗಳು. ಚುಕ್ಕೆ ಜಾಲರಿಯ ಮೇಲಿನ ಸಮಮಿತೀಯ ಚಿತ್ರ ಒಮ್ಮೆಲೇ ಮೂರು ಮುಖಗಳನ್ನು ತೋರಿಸುತ್ತದೆ; ಮುಂದಿನ, ಪಕ್ಕದ, ಮೇಲಿನ ನೋಟಗಳು ಒಂದೊಂದು ಮುಖ ತೋರಿಸುತ್ತವೆ.",
  "t2.blocks":"ಪ್ರತಿ ಚೌಕದ ಮೇಲೆ ಎತ್ತರ ಬರೆದ ಮೇಲಿನ ನೋಟ ರಾಶಿಯನ್ನು ಮತ್ತೆ ಕಟ್ಟಲು ಸಾಕು: ಒಂದು 'ಯೋಜನೆ'.",
  "t3.blocks":"ಕೇಳಿ: ಎರಡು ಬೇರೆ ರಾಶಿಗಳಿಗೆ ಒಂದೇ ಮುಂದಿನ ಮತ್ತು ಪಕ್ಕದ ನೋಟಗಳಿರಬಹುದೇ? (ಹೌದು: ಎತ್ತರಗಳಿರುವ ಯೋಜನೆ ಮಾತ್ರ ರಾಶಿಯನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ.)",
  "t4.blocks":"ವಾಸ್ತುಶಿಲ್ಪಿಗಳು ಮತ್ತು ಎಂಜಿನಿಯರ್‌ಗಳು ಏನನ್ನಾದರೂ ಕಟ್ಟುವ ಮೊದಲು ಈ ನೋಟಗಳನ್ನು (ಮುಖನೋಟ ಮತ್ತು ಯೋಜನೆ) ಬರೆಯುತ್ತಾರೆ.",
  "t1.ant":"ಮೇಲ್ಮೈಯಲ್ಲಿ ಅತಿ ಕಡಿಮೆ ದಾರಿಗಾಗಿ ಎರಡು ಮುಖಗಳನ್ನು ಚಪ್ಪಟೆಯಾಗಿ ಬಿಚ್ಚಿ: ಜಾಲದ ಮೇಲಿನ ನೇರ ರೇಖೆ √({a}² + ({b})²) = {d} cm.",
  "t2.ant":"ಪೆಟ್ಟಿಗೆಯನ್ನು ಬಿಚ್ಚಲು ಮೂರು ರೀತಿಗಳಿವೆ; ಮೂರನ್ನೂ ಹೋಲಿಸಿ ಚಿಕ್ಕದನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ.",
  "t3.ant":"ಕೇಳಿ: ಇರುವೆ ಪೆಟ್ಟಿಗೆಯ ಒಳಗಿನಿಂದ ನೇರವಾಗಿ ಏಕೆ ಹೋಗಲಾರದು? (ಅದು ಮೇಲ್ಮೈಯಲ್ಲಿ ನಡೆಯುತ್ತದೆ, ಒಳಗಲ್ಲ.)",
  "q1.gift":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಪೆಟ್ಟಿಗೆ {l} cm × {w} cm × {h} cm. ಅದನ್ನು ನಿಖರವಾಗಿ ಮುಚ್ಚಲು ಎಷ್ಟು ಕಾಗದ ಬೇಕು?",
  "q1.tent":"ಫಲಕದಲ್ಲಿ: ಡೇರೆ ಪಟ್ಟಕ {l} cm ಉದ್ದ, ಅದರ ತ್ರಿಭುಜದ ಪಾದ {w} cm, ಎತ್ತರ {h} cm. ಒಟ್ಟು ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.pyr":"ಫಲಕದಲ್ಲಿ: ಚೌಕ ಪಿರಮಿಡ್‌ನ ಪಾದ {w} cm, ಎತ್ತರ {h} cm. ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.blocks":"ಫಲಕದಲ್ಲಿ: ರಾಶಿಯ ಯೋಜನೆ {a} × {b} ಚೌಕಗಳು, ಅವುಗಳ ಮೇಲೆ ಎತ್ತರಗಳನ್ನು ಬರೆಯಲಾಗಿದೆ. ಎಷ್ಟು ಘನಗಳಿವೆ?","s1.blocks":"ಯೋಜನೆಯ ಮೇಲೆ ಬರೆದ ಎತ್ತರಗಳನ್ನು ಕೂಡಿಸಿ",
  "q1.ant":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಇರುವೆ {l} × {w} × {h} cm ಪೆಟ್ಟಿಗೆಯ ಮೇಲ್ಮೈಯಲ್ಲಿ ಒಂದು ಮೂಲೆಯಿಂದ ಎದುರು ಮೂಲೆಗೆ ನಡೆಯುತ್ತದೆ. ದಾರಿ ಎಷ್ಟು ಕಡಿಮೆ ಇರಬಹುದು?","s1.ant":"ಎರಡು ಮುಖಗಳನ್ನು ಒಂದು ಆಯತವಾಗಿ ಬಿಚ್ಚಿ ಪೈಥಾಗೊರಸ್ ಬಳಸಿ; ಮೂರೂ ರೀತಿಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ",
  "q2":"ಒಂದು ಪೆಟ್ಟಿಗೆ {l} cm × {w} cm × {h} cm. ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{s} ನ ಮುಖಗಳು, ಶೃಂಗಗಳು, ಅಂಚುಗಳನ್ನು ಎಣಿಸಿ ಆಯ್ಲರ್ ಸೂತ್ರ ಪರಿಶೀಲಿಸಿ.",
  "sh1":"ತ್ರಿಕೋನ ಪಟ್ಟಕ","sh2":"ಚೌಕ ಪಿರಮಿಡ್","sh3":"ಪಂಚಭುಜ ಪಟ್ಟಕ","sh4":"ಘನ","sh5":"ಷಡ್ಭುಜ ಪಟ್ಟಕ",
  "q4":"ಒಂದು ಘನದ ಅಂಚು {a} cm. ಅದರ ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ ಎಷ್ಟು?","s4":"ಘನದ ಜಾಲ 6 ಸಮ ಚೌಕಗಳು",
  "q5":"ಒಂದು ಇರುವೆ {l} × {w} × {h} cm ಪೆಟ್ಟಿಗೆಯ ಮೇಲ್ಮೈಯಲ್ಲಿ ಎದುರು ಮೂಲೆಗಳ ನಡುವೆ ನಡೆಯುತ್ತದೆ. ಅತಿ ಕಡಿಮೆ ದಾರಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.unfold":"ಬಿಚ್ಚಿ, ನಂತರ ನೇರ ರೇಖೆ","c.front":"ಮುಂದಿನ ನೋಟ","c.side":"ಪಕ್ಕದ ನೋಟ","c.top":"ಮೇಲಿನ ನೋಟ","c.cubes":"{n} ಘನಗಳು"
 }
},
kw:{
  en:{law:["net of","nets","surface area","isometric","front view","top view","side view","prism","pyramid","faces, edges","euler"],
    sb:["net of a","nets of","isometric drawing","triangular prism","square pyramid","ant on a box","shortest path on","euler's formula","front view","camping tent"],
    ex:{gift:["gift box","net of a box","cuboid","wrapping","net of a"],tent:["tent","triangular prism","camping"],pyramid:["pyramid","square pyramid"],blocks:["stack of cubes","views","isometric","cubes","plan"],ant:["an ant","ant on","shortest path","crawls"]},
    param:{l:["length"],h:["height"]}},
  es:{law:["desarrollo plano","área superficial","isométric","vista de frente","vista de arriba","prisma","pirámide","euler"],
    sb:["desarrollo plano","red de una","dibujo isométrico","prisma triangular","pirámide cuadrada","hormiga en una caja","vista de frente","carpa de"],
    ex:{gift:["caja de regalo","red de una caja","desarrollo de","envolver"],tent:["carpa","tienda de campaña","prisma triangular"],pyramid:["pirámide"],blocks:["pila de cubos","vistas","isométric","cubos"],ant:["hormiga en","camino más corto"]},
    param:{l:["largo"],h:["altura"]}},
  hi:{law:["जाल ","पृष्ठीय क्षेत्रफल","सममितीय","सामने का दृश्य","ऊपर का दृश्य","प्रिज़्म","पिरामिड","ऑयलर"],
    sb:["डिब्बे का जाल","सममितीय चित्र","त्रिभुजाकार प्रिज़्म","वर्ग पिरामिड","डिब्बे पर चींटी","सामने का दृश्य"],
    ex:{gift:["उपहार","डिब्बे का जाल","घनाभ"],tent:["तंबू","त्रिभुजाकार प्रिज़्म"],pyramid:["पिरामिड"],blocks:["घनों का ढेर","दृश्य","सममितीय"],ant:["डिब्बे पर चींटी","सबसे छोटा रास्ता"]},
    param:{l:["लंबाई"],h:["ऊँचाई"]}},
  te:{law:["వల ","ఉపరితల వైశాల్యం","సమమితీయ","ముందు దృశ్యం","పై దృశ్యం","పట్టకం","పిరమిడ్","ఆయిలర్"],
    sb:["పెట్టె వల","పిరమిడ్ వల","సమమితీయ చిత్ర","త్రిభుజాకార పట్టకం","చతురస్ర పిరమిడ్","పెట్టెపై చీమ","ముందు దృశ్యం"],
    ex:{gift:["బహుమతి","పెట్టె వల","దీర్ఘఘనం"],tent:["గుడారం","త్రిభుజాకార పట్టకం"],pyramid:["పిరమిడ్"],blocks:["ఘనాల దొంతర","దృశ్యాలు","సమమితీయ"],ant:["పెట్టెపై చీమ","అతి చిన్న దారి"]},
    param:{l:["పొడవు"],h:["ఎత్తు"]}},
  ta:{law:["வலை ","புறப்பரப்பு","சமஅளவு வரைபட","முன் தோற்றம்","மேல் தோற்றம்","பட்டகம்","பிரமிடு","ஆய்லர்"],
    sb:["பெட்டியின் வலை","பிரமிடு வலை","சமஅளவு வரைபட","முக்கோணப் பட்டகம்","சதுரப் பிரமிடு","பெட்டியின் மேல் எறும்ப","முன் தோற்றம்"],
    ex:{gift:["பரிசுப் பெட்டி","பெட்டியின் வலை","கனச்செவ்வக"],tent:["கூடாரம்","முக்கோணப் பட்டகம்"],pyramid:["பிரமிடு"],blocks:["கனசதுரங்களின் அடுக்கு","தோற்றங்கள்","சமஅளவு"],ant:["மேல் எறும்ப","குறுகிய பாதை"]},
    param:{l:["நீளம்"],h:["உயரம்"]}},
  kn:{law:["ಜಾಲ ","ಮೇಲ್ಮೈ ವಿಸ್ತೀರ್ಣ","ಸಮಮಿತೀಯ","ಮುಂದಿನ ನೋಟ","ಮೇಲಿನ ನೋಟ","ಪಟ್ಟಕ","ಪಿರಮಿಡ್","ಆಯ್ಲರ್"],
    sb:["ಪೆಟ್ಟಿಗೆಯ ಜಾಲ","ಡೇರೆಯ ಜಾಲ","ಸಮಮಿತೀಯ ಚಿತ್ರ","ಚೌಕ ಪಿರಮಿಡ್","ಪೆಟ್ಟಿಗೆಯ ಮೇಲೆ ಇರುವೆ","ಮುಂದಿನ ನೋಟ"],
    ex:{gift:["ಉಡುಗೊರೆ","ಪೆಟ್ಟಿಗೆಯ ಜಾಲ","ಆಯತಘನ"],tent:["ಡೇರೆ","ತ್ರಿಕೋನ ಪಟ್ಟಕ"],pyramid:["ಪಿರಮಿಡ್"],blocks:["ಘನಗಳ ರಾಶಿ","ನೋಟಗಳು","ಸಮಮಿತೀಯ"],ant:["ಮೇಲೆ ಇರುವೆ","ಅತಿ ಕಡಿಮೆ ದಾರಿ"]},
    param:{l:["ಉದ್ದ"],h:["ಎತ್ತರ"]}}
}
});
})(window.TB);
