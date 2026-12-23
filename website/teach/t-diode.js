// Diodes & Rectification — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='diode', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const amp=I=>I<1?fmt(I*1000)+' mA':fmt(I)+' A';
// any choice value is read safely: unknown values fall back to AC, one diode, forward
// 'I–V' = DC test circuit with the diode's I–V characteristic drawn on the graph
const st=p=>{ const iv=p.src==='I–V'; return {iv,ac:p.src!=='DC'&&!iv,br:p.n==='4'&&!iv,fwd:p.dir!=='−'}; };
// instantaneous input and output (volts) at phase θ
function vio(p,s,th){ const vin=s.ac?p.V*Math.sin(th)*(s.fwd?1:-1)*(s.br?1:1):(s.fwd?p.V:-p.V); let out;
  if(s.br) out=Math.max(0,Math.abs(vin)-2*p.Vf);
  else if(s.ac) out=s.fwd?Math.max(0,vin-p.Vf):Math.min(0,vin+p.Vf);
  else out=s.fwd?Math.max(0,vin-p.Vf):0;
  return [vin,out]; }
// I–V characteristic: no current until the knee near Vf, then a steep rise; reverse bias: only a tiny leakage current
function ivGraph(c,p,r,T,done){
  const gx=480, gw=440, y0=340, A=115, ox=gx+gw*0.42, oy=y0+70, top=y0-A-6, ink=THEME.ink, Vf=p.Vf, fr=1.25*Vf, rr0=Math.max(p.V*1.2,2*Vf);
  const X=v=>v>=0?ox+v/fr*(gx+gw-16-ox):ox+v/rr0*(ox-gx-6), In=v=>v<=0?-0.03:clamp(Math.exp((v-1.08*Vf)/(0.05*Vf)),0,1), Y=i=>oy-(oy-top)*i;
  c.fillStyle=THEME.panel; rr(c,gx-14,y0-A-50,gw+28,2*A+95,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,oy); c.lineTo(gx+gw,oy); c.moveTo(ox,top-8); c.lineTo(ox,oy+40); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=4; c.beginPath(); for(let i=0;i<=240;i++){ const v=-rr0+(rr0+fr)*i/240; const x=X(v), y=Y(In(v)); if(i) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke();
  c.save(); c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(X(Vf),oy); c.lineTo(X(Vf),top); c.stroke(); c.restore();
  label(c,tx('c.knee')+' ≈ '+fmt(Vf)+' V',X(Vf),oy+24,THEME.muted,13); label(c,'I',ox-14,top-4,ink,15); label(c,'V',gx+gw-10,oy-16,ink,15);
  label(c,tx('c.fb'),gx+gw-70,y0-A-30,THEME.good,13); label(c,tx('c.rb')+' · '+tx('c.leak'),(gx+ox)/2,oy+50,THEME.fric,13);
  const vd=r.s.fwd?(p.V>Vf?1.04*Vf:p.V):-Math.min(p.V,rr0), pulse=done?1:0.7+0.3*Math.sin(T*5);
  c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(vd),Y(In(vd)),7*pulse+2,0,7); c.fill();
  label(c,'I = '+amp(r.I),clamp(X(vd)+(r.s.fwd?-70:40),gx+40,gx+gw-40),clamp(Y(In(vd))-26,y0-A-30,oy-20),THEME.vel,14);
}
TB.topic({
id:ID, subj:'phy', ord:14.8, short:"Vₒᵤₜ = Vᵢₙ − Vf",
hint:["volt"],
route:[{re:"diode|diodo|rectif|half[- ]wave|full[- ]wave|forward bias|reverse bias|p-?n junction|media onda|onda completa|revers\\w* (battery|cell)|battery (put )?in backwards|backwards battery|blocking diode", kw:'db', s:12}],
formula:'Vₒᵤₜ = Vᵢₙ − Vf  (one diode) · Vᵢₙ − 2Vf  (bridge)',
params:{ src:{l:'p.src',choice:['AC','DC','I–V']}, n:{l:'p.n',choice:['1','4']}, dir:{l:'p.dir',choice:['+','−']},
  V:{l:'p.V',u:'V',min:0.5,max:400,step:0.1,kind:'volt'}, Vf:{l:'p.Vf',u:'V',min:0.1,max:3.5,step:0.05}, R:{l:'p.R',u:'Ω',min:1,max:10000,step:1,kind:'ohm'} },
examples:[
  {id:'charger',set:{src:'AC',n:'4',dir:'+',V:12,Vf:0.7,R:100},load:'lamp'},
  {id:'led',set:{src:'DC',n:'1',dir:'+',V:3,Vf:2,R:100},load:'led'},
  {id:'solar',set:{src:'DC',n:'1',dir:'+',V:18,Vf:0.5,R:12},load:'bat'},
  {id:'torch',set:{src:'DC',n:'1',dir:'−',V:4.5,Vf:3,R:15},load:'led'},
  {id:'lab',set:{src:'I–V',n:'1',dir:'+',V:1.5,Vf:0.7,R:100},load:'lamp'}
],
calc(p){ const s=st(p), drop=s.br?2*p.Vf:p.Vf, Vo=Math.max(0,p.V-drop), blocked=!s.ac&&!s.br&&!s.fwd, Vout=blocked?0:Vo, I=Vout/p.R;
  const avg=s.ac?(s.br?2*Vout/Math.PI:Vout/Math.PI):Vout, state=blocked?'block':Vo<=0?'low':'on';
  return {s,drop,Vout,I,avg,state,pulses:s.ac?(s.br?2:1):0}; },
vals(p,r,ex){ return [[tx('v.src'),tx(r.s.iv?'src.iv':r.s.ac?'src.ac':'src.dc')],[tx('v.n'),tx(r.s.br?'d.4':'d.1')],[tx(r.s.ac?'v.Vpk':'v.V'),fmt(p.V)+' V'],[tx('v.drop'),fmt(r.drop)+' V'],[tx('v.Vₒᵤₜ'),fmt(r.Vout)+' V'],[tx('v.I'),amp(r.I)],[tx('v.avg'),fmt(r.avg)+' V']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const s=r.s, V=fmt(p.V), Vf=fmt(p.Vf), R=fmt(p.R), Vo=fmt(r.Vout), I=amp(r.I), d=fmt(r.drop), out=[], S=(k,v)=>tx('sw.'+k,v);
  const pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<1e-9?'=':'≈', e1=eq(pr(V)-pr(d),Vo);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const v={V,Vf,R,Vo,I,d,e:e1,avg:fmt(r.avg)}, sup=S(s.ac?'supAc':'supDc',v), id=['charger','led','solar','torch','lab'].includes(ex.id)?ex.id:'lab';
  out.push(S(id==='torch'&&!s.fwd?'ex_torchBack':'ex_'+id,Object.assign({sup},v)));
  out.push(S('idea',v));
  if(s.iv){
    if(!s.fwd) out.push(S('ivRev'));
    else if(r.state==='low') out.push(S('ivLow',v));
    else out.push(S('ivOn',Object.assign({q:eq(r.I<1?r.I*1000:r.I,amp(r.I).split(' ')[0])},v)));
  } else if(r.state==='block') out.push(S('block')+(ex.id==='torch'?' '+S('torchDark'):''));
  else if(r.state==='low') out.push(S(s.br?'lowBr':'low',v));
  else if(s.ac&&!s.br){ out.push(S(s.fwd?'halfUp':'halfDown',v)); out.push(S('halfI',v)); }
  else if(s.ac){ out.push(S('br1',v)); out.push(S('br2',v)); }
  else if(s.br) out.push(S('brDc',v));
  else out.push(S(ex.id==='solar'?'outSolar':ex.load==='led'?'outLed':'outPlain',v));
  if(r.I>(ex.load==='led'?0.1:5)) out.push(S(ex.load==='led'?'burnLed':'burnDiode',v));
  if(p.V>50) out.push(S('safe50'));
  out.push(S(s.iv?(s.fwd?'tryIvF':'tryIvB'):s.ac?'tryAc':s.br?'tryBr':r.state==='on'?'tryOn':r.state==='block'?'tryBlock':'tryLow',v));
  return out; },
talk(p,r,ex){ const s=r.s;
  return [tx('t1.'+r.state,{V:fmt(p.V),drop:fmt(r.drop),Vo:fmt(r.Vout),I:amp(r.I)}),
    s.iv?tx(s.fwd?'t2.ivf':'t2.ivr',{Vf:fmt(p.Vf),V:fmt(p.V)}):tx(s.ac?(s.br?'t2.full':'t2.half'):(s.br?'t2.dcb':'t2.dc'),{avg:fmt(r.avg)}), tx('t3',{d1:fmt(p.Vf),d2:fmt(2*p.Vf)}), tx('t4.'+ex.id), tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, T=done?0.3:t, ink=THEME.ink, s=r.s, id=ex.id, led=ex.load==='led';
  sky(c,W,H);
  const u=(T*0.25)%1, th=2*Math.PI*2*u, [vin,vout]=vio(p,s,th), Inow=Math.abs(vout)/p.R, on=Inow>1e-9, br=clamp(Inow/Math.max(r.I,1e-9),0,1);
  const diode=(x,y,ang,sz,col)=>{ c.save(); c.translate(x,y); c.rotate(ang); c.fillStyle=col; c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(-sz,-sz); c.lineTo(-sz,sz); c.lineTo(sz*0.8,0); c.closePath(); c.fill(); c.beginPath(); c.moveTo(sz*0.8,-sz); c.lineTo(sz*0.8,sz); c.stroke(); c.restore(); };
  const dots=(pts,dir)=>{ if(!on) return; const seg=[]; let L=0; for(let i=1;i<pts.length;i++){ const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); seg.push(d); L+=d; }
    const sp=45+45*clamp(Math.log10(Inow*1000+1)/3,0,1); c.fillStyle=THEME.vel;
    for(let k=0;k<16;k++){ let d=((dir*T*sp+k*L/16)%L+L)%L, i=0; while(i<seg.length-1&&d>seg[i]){ d-=seg[i]; i++; } const f=seg[i]?d/seg[i]:0;
      c.beginPath(); c.arc(pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f,4.5,0,7); c.fill(); } };
  const lamp=(x,y)=>{ c.fillStyle=`rgba(255,213,79,${0.12+0.75*br})`; c.beginPath(); c.arc(x,y,24+20*br,0,7); c.fill(); c.fillStyle='#ffe082'; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); };
  const resistor=(x,y,vert)=>{ c.fillStyle=THEME.panel; c.strokeStyle=ink; c.lineWidth=3; c.save(); c.translate(x,y); if(vert) c.rotate(Math.PI/2); rr(c,-34,-12,68,24,4); c.fill(); c.stroke(); c.restore(); };
  const xL=90, xR=420, yT=200, yB=430, ym=(yT+yB)/2;
  if(id==='solar'){ c.fillStyle='#ffd54f'; c.beginPath(); c.arc(60,70,30,0,7); c.fill(); }
  // source drawn at (sx, ym)
  const source=sx=>{ if(id==='solar'){ c.fillStyle='#1a237e'; rr(c,sx-42,ym-40,84,80,6); c.fill(); c.strokeStyle='#90caf9'; c.lineWidth=1; for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(sx-42+21*i,ym-40); c.lineTo(sx-42+21*i,ym+40); c.stroke(); } c.beginPath(); c.moveTo(sx-42,ym); c.lineTo(sx+42,ym); c.stroke(); }
    else if(s.ac){ c.fillStyle=THEME.panel; c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.arc(sx,ym,38,0,7); c.fill(); c.stroke(); c.beginPath(); for(let i=0;i<=30;i++) c.lineTo(sx-22+44*i/30,ym-13*Math.sin(2*Math.PI*i/30)); c.stroke(); }
    else { const up=s.fwd||s.br?(s.fwd?1:-1):-1; c.fillStyle=id==='torch'?'#8d6e63':'#546e7a'; rr(c,sx-26,ym-40,52,80,6); c.fill(); c.fillStyle='#fff'; c.font='900 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('+',sx,ym-20*up); c.fillText('−',sx,ym+20*up); }
    label(c,(s.ac?'∿ ':'')+fmt(p.V)+' V',sx,yB+34,ink,15); };
  if(s.br){ // bridge: AC/DC in at top and bottom nodes, load across the left (−) and right (+) nodes
    const sx=60, Lx=150, Rx=350, cx=250, Ty=yT, By=yB;
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(sx,ym-40); c.lineTo(sx,Ty); c.lineTo(cx,Ty); c.moveTo(sx,ym+40); c.lineTo(sx,By); c.lineTo(cx,By);
    c.moveTo(Lx,ym); c.lineTo(cx,Ty); c.lineTo(Rx,ym); c.lineTo(cx,By); c.closePath(); c.moveTo(Lx,ym); c.lineTo(Rx,ym); c.stroke();
    source(sx);
    const pos=vin>=0, k=(a)=>on&&a?THEME.good:THEME.muted, ed=(x1,y1,x2,y2,a)=>diode((x1+x2)/2,(y1+y2)/2,Math.atan2(y2-y1,x2-x1),11,k(a));
    ed(cx,Ty,Rx,ym,pos); ed(Lx,ym,cx,By,pos); ed(cx,By,Rx,ym,!pos); ed(Lx,ym,cx,Ty,!pos);
    if(ex.load==='bat'){ c.fillStyle='#455a64'; rr(c,cx-36,ym-22,72,44,6); c.fill(); } else if(led){ c.fillStyle=`rgba(255,82,82,${0.12+0.75*br})`; c.beginPath(); c.arc(cx,ym,22+18*br,0,7); c.fill(); diode(cx,ym,Math.PI,14,'#e53935'); } else lamp(cx,ym);
    c.fillStyle=ink; c.font='900 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('+',Rx+16,ym-16); c.fillText('−',Lx-16,ym-16);
    dots(pos?[[sx,ym-40],[sx,Ty],[cx,Ty],[Rx,ym],[Lx,ym],[cx,By],[sx,By],[sx,ym+40]]:[[sx,ym+40],[sx,By],[cx,By],[Rx,ym],[Lx,ym],[cx,Ty],[sx,Ty],[sx,ym-40]],1);
    label(c,tx('c.bridge'),cx,Ty-24,THEME.muted,13); label(c,'R = '+fmt(p.R)+' Ω',Rx+40,yB+34,ink,15); }
  else { // one diode in the top wire; an LED is itself the diode, with a series resistor as the load
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(xL,ym-40); c.lineTo(xL,yT); c.lineTo(xR,yT); c.lineTo(xR,yB); c.lineTo(xL,yB); c.lineTo(xL,ym+40); c.stroke();
    source(xL);
    const dc=led?(id==='torch'?'#fafafa':'#e53935'):(on?THEME.good:THEME.fric), ang=s.fwd?0:Math.PI;
    if(led){ c.fillStyle=`rgba(${id==='torch'?'255,255,255':'255,82,82'},${0.1+0.7*br})`; c.beginPath(); c.arc(250,yT,26+26*br,0,7); c.fill(); }
    c.fillStyle=THEME.sky2; c.fillRect(226,yT-6,48,12); diode(250,yT,ang,18,dc);
    label(c,(led?'LED · ':'')+'Vf = '+fmt(p.Vf)+' V',250,yT-50,THEME.muted,14);
    if(led) resistor(xR,ym,true); else if(ex.load==='bat'){ c.fillStyle='#455a64'; rr(c,xR-30,ym-38,60,76,6); c.fill(); const f=done?1:(T*0.1)%1; c.fillStyle=THEME.good; rr(c,xR-20,ym+28-50*f,40,Math.max(50*f,1),4); c.fill(); } else lamp(xR,ym);
    label(c,'R = '+fmt(p.R)+' Ω',xR+10,yB+34,ink,15);
    dots([[xL,ym-40],[xL,yT],[xR,yT],[xR,yB],[xL,yB],[xL,ym+40]],vout>=0?1:-1); }
  label(c,on?'✔ '+tx('c.on'):'✖ '+tx('c.off'),250,s.br?yB+34:yB-40,on?THEME.good:THEME.fric,16);
  // graph (right): input (faint) and output (bold) over two cycles; in I–V mode the diode's characteristic curve
  if(s.iv) ivGraph(c,p,r,T,done); else {
  const gx=480, gw=440, y0=340, A=115, mx=Math.max(p.V,1e-6), Y=v=>y0-A*v/mx;
  c.fillStyle=THEME.panel; rr(c,gx-14,y0-A-50,gw+28,2*A+95,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(gx,y0-A-20); c.lineTo(gx,y0+A+10); c.moveTo(gx,y0); c.lineTo(gx+gw,y0); c.stroke();
  const curve=(k,col,w,dash)=>{ c.strokeStyle=col; c.lineWidth=w; c.setLineDash(dash||[]); c.beginPath(); for(let i=0;i<=200;i++){ const v=vio(p,s,2*Math.PI*2*i/200)[k]; const x=gx+gw*i/200; if(i) c.lineTo(x,Y(v)); else c.moveTo(x,Y(v)); } c.stroke(); c.setLineDash([]); };
  curve(0,THEME.muted,2,[6,6]); curve(1,THEME.gold,4);
  const xc=gx+gw*u; c.strokeStyle=THEME.vel; c.lineWidth=2; c.beginPath(); c.moveTo(xc,y0-A-14); c.lineTo(xc,y0+A+6); c.stroke(); c.fillStyle=THEME.gold; c.beginPath(); c.arc(xc,Y(vout),6,0,7); c.fill();
  label(c,tx('c.in')+' '+fmt(p.V)+' V',gx+8,y0-A-32,THEME.muted,14,'left'); label(c,tx('c.out')+' '+fmt(r.Vout)+' V',gx+gw-8,y0-A-32,THEME.gold,14,'right');
  label(c,s.ac?(s.br?tx('c.full'):tx('c.half')):'DC',gx+gw/2,y0+A+30,THEME.vel,14); }
  readout(c,[(s.ac?'AC':'DC')+' · '+(s.br?'4 × D':'1 × D')+' · Vf = '+fmt(p.Vf)+' V',r.state==='block'?'Vₒᵤₜ = 0 V · '+tx('c.off'):'Vₒᵤₜ = '+fmt(p.V)+' − '+fmt(r.drop)+' = '+fmt(r.Vout)+' V','I = Vₒᵤₜ ÷ R = '+amp(r.I)],W-330,12);
},
problems(p,r,ex){
  const s=r.s, q1=tx('q1',{src:tx(s.iv?'src.iv':s.ac?'src.ac':'src.dc'),V:fmt(p.V),n:tx(s.br?'d.4':'d.1'),Vf:fmt(p.Vf),R:fmt(p.R),pol:tx(s.fwd?'pol.f':'pol.r')});
  const cur=r.state==='block'?{from:true,q:q1,steps:[tx('s1b'),'I = 0'],ans:'Vₒᵤₜ = 0 V, I = 0'}
    :{from:true,q:q1,steps:[`Vₒᵤₜ = Vᵢₙ − ${s.br?'2 × ':''}Vf = ${fmt(p.V)} − ${fmt(r.drop)} = ${fmt(r.Vout)} V`,`I = Vₒᵤₜ ÷ R = ${fmt(r.Vout)} ÷ ${fmt(p.R)} = ${amp(r.I)}`],ans:`Vₒᵤₜ = ${fmt(r.Vout)} V, I = ${amp(r.I)}`};
  const V2=pick([12,10,6,24,15]);
  const q2={q:tx('q2',{V:V2}),steps:['Vₒᵤₜ = Vᵢₙ − Vf',`Vₒᵤₜ = ${V2} − 0.7`],ans:`Vₒᵤₜ = ${fmt(V2-0.7)} V`};
  const a3=pick([[9,2,20,350],[5,2,15,200],[6,3,20,150],[12,2,25,400]]);
  const q3={q:tx('q3',{V:a3[0],Vf:a3[1],I:a3[2]}),steps:['R = (V − Vf) ÷ I',`R = (${a3[0]} − ${a3[1]}) ÷ ${a3[2]/1000}`],ans:`R = ${a3[3]} Ω`};
  const V4=pick([12,17,9,24]);
  const q4={q:tx('q4',{V:V4}),steps:['Vₒᵤₜ = Vᵢₙ − 2 × 0.7',`Vₒᵤₜ = ${V4} − 1.4 = ${fmt(V4-1.4)} V`,tx('s4')],ans:tx('a4',{V:fmt(V4-1.4)})};
  const P5=pick([20,40,60,100,200]), k5=pick([0.4,0.5,0.6]);
  const q5={q:tx('q5',{P:P5,k:k5}),steps:[tx('s5'),'I = k × P',`I = ${k5} A/W × ${P5} µW`],ans:`I = ${fmt(k5*P5)} µA`};
  const [V6,Z6,R6]=pick([[12,5,100],[15,9,200],[9,5.1,100],[20,12,400],[10,6,50]]), I6=(V6-Z6)/R6;
  const q6={q:tx('q6',{V:V6,Z:Z6,R:R6}),steps:[tx('s6'),'I = (Vᵢₙ − V_Z) ÷ R',`I = (${V6} − ${Z6}) ÷ ${R6}`],ans:`Vₒᵤₜ = ${Z6} V, I = ${amp(I6)}`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const K=x.KW;
  if(x.has(q,K.iv||[])) setP('src','I–V',tx('und.iv')); else if(x.has(q,K.acw)) setP('src','AC'); else if(x.has(q,K.dcw)) setP('src','DC');
  if(x.has(q,K.bridge)) setP('n','4'); else if(x.has(q,K.half)) setP('n','1');
  if(x.has(q,K.rev)) setP('dir','−',tx('und.rev')); else if(x.has(q,K.fwd)) setP('dir','+',tx('und.fwd'));
  let V=null, Vf=null;
  x.byKind('volt').forEach(n=>{ const v=n.v*n.f, pre=x.raw.slice(Math.max(0,n.at-28),n.at).toLowerCase(); if(Vf==null&&x.has(pre,K.drop)) Vf=v; else if(V==null) V=v; else if(Vf==null) Vf=v; });
  if(V!=null) setP('V',V); if(Vf!=null) setP('Vf',Vf);
  const rs=x.byKind('ohm'); if(rs[0]) setP('R',rs[0].v*rs[0].f);
  else { const is=x.byKind('amp'); if(is[0]){ const I=is[0].v*is[0].f, Vn=V!=null?V:x.p.V, d=(Vf!=null?Vf:x.p.Vf)*(x.p.n==='4'?2:1); if(I>0&&Vn>d) setP('R',(Vn-d)/I,tx('und.R',{R:fmt((Vn-d)/I)})); } }
},
tests:[
  ["en","phone charger bridge rectifier: 12 V AC peak, each diode drop 0.7 V, 100 ohm load","charger",{"src":"AC","n":"4","V":12,"Vf":0.7,"R":100}],
  ["en","half wave rectifier with one diode on 12 V AC","charger",{"src":"AC","n":"1","V":12}],
  ["en","red LED diode on two cells of 3 V, LED drop 2 V, 100 ohm resistor","led",{"src":"DC","n":"1","dir":"+","V":3,"Vf":2,"R":100}],
  ["en","blocking diode on an 18 V solar panel, drop 0.5 V, charging through 12 ohms","solar",{"src":"DC","dir":"+","V":18,"Vf":0.5,"R":12}],
  ["en","LED torch with the battery put in backwards: 4.5 V","torch",{"dir":"−","V":4.5}],
  ["es","rectificador de onda completa en puente: 12 V de pico, caída de 0.7 V por diodo, 100 ohmios","charger",{"n":"4","V":12,"Vf":0.7,"R":100}],
  ["es","diodo LED rojo con 3 V, caída de 2 V y 100 ohmios","led",{"V":3,"Vf":2,"R":100}],
  ["hi","सेतु दिष्टकारी: 12 V शिखर, हर डायोड पर 0.7 V पात, 100 ओम","charger",{"n":"4","V":12,"Vf":0.7,"R":100}],
  ["hi","टॉर्च में बैटरी उल्टी लगाई, LED डायोड, 4.5 V","torch",{"dir":"−","V":4.5}],
  ["te","సోలార్ ప్యానెల్ బ్లాకింగ్ డయోడ్ 18 V, 12 ఓమ్","solar",{"V":18,"R":12}],
  ["te","LED డయోడ్ 3 V, పతనం 2 V, 100 ఓమ్","led",{"V":3,"Vf":2,"R":100}],
  ["ta","பாலத் திருத்தி டையோடு: 12 V உச்சம், 100 ஓம்","charger",{"n":"4","V":12,"R":100}],
  ["ta","டார்ச்சில் மின்கலம் தலைகீழாக, LED டையோடு 4.5 V","torch",{"dir":"−","V":4.5}],
  ["kn","ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್ ಡಯೋಡ್ 18 V, 12 ಓಮ್","solar",{"V":18,"R":12}],
  ["kn","ಸೇತು ರೆಕ್ಟಿಫೈಯರ್ ಡಯೋಡ್ 12 V, 100 ಓಮ್","charger",{"n":"4","V":12,"R":100}],
  ["en","diode I-V characteristic curve in the school lab: forward bias 1.5 V, silicon drop 0.7 V, 100 ohm","lab",{"src":"I–V","dir":"+","V":1.5,"Vf":0.7,"R":100}],
  ["en","I-V characteristic of a diode in reverse bias, 5 V","lab",{"src":"I–V","dir":"−","V":5}],
  ["es","curva característica I-V de un diodo en el laboratorio: 1.5 V en directa, 100 ohmios","lab",{"src":"I–V","dir":"+","V":1.5,"R":100}],
  ["hi","प्रयोगशाला में डायोड का I-V अभिलक्षण, 2 V","lab",{"src":"I–V","V":2}],
  ["te","ప్రయోగశాలలో డయోడ్ I-V లాక్షణిక వక్రం, 2 V","lab",{"src":"I–V","V":2}],
  ["ta","ஆய்வகத்தில் டையோடு I-V சிறப்பியல்பு வளைவு, 2 V","lab",{"src":"I–V","V":2}],
  ["kn","ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಡಯೋಡ್ I-V ಲಕ್ಷಣ ವಕ್ರ, 2 V","lab",{"src":"I–V","V":2}]
],
i18n:{
 en:{
   "sw.supAc":"AC (it swaps direction back and forth) peaking at {V} V (volts: the electric push)","sw.supDc":"a steady {V} V (volts: the electric push)","sw.ex_charger":"Inside a phone charger, the supply gives {sup} to a lamp of {R} Ω (ohms: how much it slows the flow).","sw.ex_led":"Two cells give {sup} to a red LED (a diode that glows) with a {R} Ω resistor (ohms: it slows the flow).","sw.ex_solar":"A solar panel gives {sup} to charge a battery (acting like {R} Ω, ohms: how much it slows the flow) through a diode.","sw.ex_torch":"A torch's cells give {sup} to a white LED (a diode that glows) and a {R} Ω resistor (ohms: it slows the flow).","sw.ex_lab":"In the lab, a battery puts {V} V (volts: the electric push) across a diode and a {R} Ω resistor (ohms: it slows the flow) to see how much current flows.","sw.ex_torchBack":"A torch's cells give {sup} to a white LED (a diode that glows) and a {R} Ω resistor (ohms: it slows the flow), but the cells are in <b>backwards</b>.","sw.idea":"A <b>diode</b> is a one-way door for electricity. Pushed the right way, it opens once the push beats its small \"toll\" of {Vf} V; pushed the wrong way, it stays shut.","sw.ivRev":"Here the push is the <b>wrong way</b> (reverse), so only a tiny leak of current flows, millionths of an ampere, which shows as 0.","sw.ivLow":"{V} V does not beat the toll of about {Vf} V (the \"knee\" of the curve), so almost no current flows.","sw.ivOn":"Below the \"knee\" at about {Vf} V almost no current flows; above it the current shoots up, so the resistor must limit it: ({V} − {Vf}) ÷ {R} {q} <b>{I}</b>.","sw.block":"The diode faces the <b>wrong way</b>, so the door stays shut: no current, 0 V out.","sw.torchDark":"That is why the torch stays dark: turn the cells round.","sw.low":"{V} V does not beat the toll of {d} V, so the door hardly opens: the output stays at about 0 V.","sw.lowBr":"{V} V does not beat the toll of {d} V (2 diodes × {Vf} V), so the door hardly opens: the output stays at about 0 V.","sw.halfUp":"One diode lets only the upper half of each wave through (<b>half-wave</b>). Peak out = {V} − {Vf} {e} {Vo} V.","sw.halfDown":"One diode lets only the lower half of each wave through (<b>half-wave</b>). Peak out = {V} − {Vf} {e} {Vo} V.","sw.halfI":"Peak current = {Vo} ÷ {R} = <b>{I}</b>. The output comes in pulses, one per wave, averaging about {avg} V.","sw.br1":"A <b>bridge</b> of 4 diodes flips the lower half of the wave up, so both halves go through the load the same way (full-wave). Each half passes 2 diodes: 2 × {Vf} = {d} V used.","sw.br2":"Peak out = {V} − {d} {e} {Vo} V; peak current = {Vo} ÷ {R} = <b>{I}</b>. Two pulses per wave, averaging about {avg} V.","sw.brDc":"With a bridge, the load gets the right polarity whichever way the supply faces. The current passes 2 diodes: {V} − {d} {e} {Vo} V, current = {Vo} ÷ {R} = <b>{I}</b>.","sw.outPlain":"Output = {V} − {Vf} {e} {Vo} V. Current = {Vo} ÷ {R} = <b>{I}</b>.","sw.outLed":"Output = {V} − {Vf} {e} {Vo} V. Current = {Vo} ÷ {R} = <b>{I}</b>, so the LED lights.","sw.outSolar":"Output = {V} − {Vf} {e} {Vo} V. Current = {Vo} ÷ {R} = <b>{I}</b>, charging the battery. At night the diode stops the battery draining back.","sw.burnLed":"{I} would burn out an LED in moments: just a what-if.","sw.burnDiode":"{I} would burn out a small diode in moments: just a what-if.","sw.safe50":"Above 50 V electricity can kill: wiring work is only for a licensed electrician.","sw.tryIvF":"Try it: flip the diode direction and watch the dot jump to the \"reverse bias\" side of the gold curve.","sw.tryIvB":"Try it: flip the diode direction back and watch the dot climb the steep \"forward bias\" part of the gold curve.","sw.tryAc":"Try it: switch between 1 and 4 diodes and watch the gold output curve change from one pulse per wave to two.","sw.tryBr":"Try it: flip the diode direction: with a bridge the load still works either way.","sw.tryOn":"Try it: flip the diode direction and watch \"conducting\" change to \"blocked\".","sw.tryBlock":"Try it: flip the diode direction and watch \"blocked\" change to \"conducting\".","sw.tryLow":"Try it: raise the input voltage above {d} V and watch \"blocked\" change to \"conducting\".",
  "name":"Diodes & Rectification",
  "fsub":"a diode lets current through one way only (anode → cathode) and uses up about Vf (0.7 V for silicon, about 2 V for a red LED); a bridge of 4 diodes turns AC into pulsing DC",
  "idea":"A diode is a one-way valve for current. Forward biased, it conducts once the voltage beats its small drop Vf; reverse biased, it blocks. One diode passes half of each AC wave (half-wave); a bridge of four passes both halves the same way (full-wave).",
  "p.src":"supply","p.n":"number of diodes","p.dir":"diode direction","p.V":"input voltage (peak for AC)","p.Vf":"drop per diode Vf","p.R":"load resistance R",
  "ex.charger":"🔌 Rectifier in a phone charger","ex.led":"💡 An LED lets current one way","ex.solar":"☀️ Blocking diode on a solar panel","ex.torch":"🔦 Torch with a reversed battery",
  "src.ac":"AC","src.dc":"DC (battery or panel)","d.1":"one diode","d.4":"bridge of 4 diodes","pol.f":"diode forward","pol.r":"diode reversed",
  "v.src":"supply","v.n":"diodes","v.Vpk":"input peak","v.V":"input voltage","v.drop":"voltage used by diodes","v.Vₒᵤₜ":"output peak","v.I":"peak current","v.avg":"average output",
  "t1.on":"The diode conducts: output = {V} − {drop} = {Vo} V, so up to {I} flows through the load.",
  "t1.block":"The diode is reverse biased, so it blocks: no current flows and the output is 0 V. Turn the battery round, or the diode.",
  "t1.low":"The input {V} V does not beat the diode drop {drop} V, so the diode hardly conducts: the output stays at about 0 V.",
  "t2.half":"With one diode only one half of each AC wave gets through: half-wave rectification, one pulse per cycle, average about {avg} V.",
  "t2.full":"The bridge sends both halves of the AC wave through the load the same way: full-wave rectification, two pulses per cycle, average about {avg} V.",
  "t2.dc":"On DC a diode is a one-way valve: current flows only from anode (+) to cathode (−). Output now {avg} V.",
  "t2.dcb":"A bridge gives the load the right polarity whichever way round the battery is connected. Output now {avg} V.",
  "t3":"Ask: why does a bridge lose {d2} V when one diode loses only {d1} V? (In a bridge the current passes through two diodes on every half-cycle.)",
  "t4.charger":"An adapter first lowers the voltage, then a bridge of four diodes rectifies it and a capacitor smooths the pulses into steady DC for the phone.",
  "t4.led":"An LED is a diode that glows. It lights only when connected the right way round, and it always needs a series resistor to limit the current.",
  "t4.solar":"In daylight the panel charges the battery through the diode. At night the panel voltage falls, and the diode stops the battery draining back through the panel.",
  "t4.torch":"Put the cells in backwards and an LED torch stays dark: the LED is reverse biased. Many gadgets add a diode on purpose so a reversed battery cannot damage them.",
  "q1":"On the board: {src} supply of {V} V, {n} with a drop of {Vf} V each ({pol}), load {R} Ω. Find the output voltage and the current.",
  "s1b":"the diode is reverse biased, so it blocks",
  "q2":"A half-wave rectifier uses one silicon diode (drop 0.7 V). The AC input peak is {V} V. What is the peak output voltage?",
  "q3":"An LED with a drop of {Vf} V must run at {I} mA from a {V} V battery. What series resistor is needed?",
  "q4":"A bridge rectifier (silicon diodes, 0.7 V each) is fed with {V} V peak AC at 50 Hz. Find the peak output and the number of pulses each second.",
  "s4":"two pulses in each cycle: 2 × 50 = 100",
  "a4":"Vₒᵤₜ = {V} V; 100 pulses each second",
  "und.rev":"reversed","und.fwd":"forward","und.R":"R = {R} Ω",
  "c.on":"conducting","c.off":"blocked","c.in":"input","c.out":"output","c.half":"half-wave","c.full":"full-wave","c.bridge":"bridge",
  "ex.lab":"🔬 Measuring a diode's I–V curve in the lab",
  "src.iv":"DC test: I–V characteristic",
  "und.iv":"I–V characteristic",
  "t2.ivf":"Forward bias: on the I–V curve almost no current flows until the voltage passes the knee, about Vf = {Vf} V (0.7 V for silicon, 0.3 V for germanium). After the knee the current rises steeply, so the resistor R must limit it.",
  "t2.ivr":"Reverse bias ({V} V the wrong way): the depletion layer widens and only a tiny leakage current (microamperes) flows. Only at a large breakdown voltage does the current suddenly rise; a Zener diode is built to work there.",
  "t4.lab":"In the lab you raise the battery voltage step by step and read the diode's voltage and current on two meters, then plot I against V. Keep a resistor in series so the current stays safe.",
  "t5":"Special diodes: an LED gives light in forward bias; a photodiode works in reverse bias, and its small current grows in proportion to the light falling on it (TV remote receivers, light meters); a solar cell turns light into an emf with no battery; a Zener diode holds a steady voltage in reverse breakdown.",
  "q5":"A reverse-biased photodiode has a responsivity of {k} A/W. Light of power {P} µW falls on it. Find the photocurrent.",
  "s5":"in reverse bias the photocurrent is proportional to the light power",
  "q6":"A Zener diode with V_Z = {Z} V is used as a voltage regulator with a series resistor of {R} Ω on a {V} V supply (no load). Find the output voltage and the current through the resistor.",
  "s6":"the Zener holds the output at V_Z; the rest of the voltage is across R",
  "c.knee":"knee",
  "c.fb":"forward bias",
  "c.rb":"reverse bias",
  "c.leak":"tiny current"
 },
 es:{
   "sw.supAc":"CA (cambia de sentido una y otra vez) con un pico de {V} V (voltios: el empuje eléctrico)","sw.supDc":"unos {V} V constantes (voltios: el empuje eléctrico)","sw.ex_charger":"Dentro de un cargador de móvil, la fuente da {sup} a una lámpara de {R} Ω (ohmios: cuánto frena el paso).","sw.ex_led":"Dos pilas dan {sup} a un LED rojo (un diodo que brilla) con una resistencia de {R} Ω (ohmios: frena el paso).","sw.ex_solar":"Un panel solar da {sup} para cargar una batería (que actúa como {R} Ω, ohmios: cuánto frena el paso) a través de un diodo.","sw.ex_torch":"Las pilas de una linterna dan {sup} a un LED blanco (un diodo que brilla) y a una resistencia de {R} Ω (ohmios: frena el paso).","sw.ex_lab":"En el laboratorio, una batería pone {V} V (voltios: el empuje eléctrico) sobre un diodo y una resistencia de {R} Ω (ohmios: frena el paso) para ver cuánta corriente pasa.","sw.ex_torchBack":"Las pilas de una linterna dan {sup} a un LED blanco (un diodo que brilla) y a una resistencia de {R} Ω (ohmios: frena el paso), pero las pilas están puestas <b>al revés</b>.","sw.idea":"Un <b>diodo</b> es una puerta de un solo sentido para la electricidad. Empujado en el sentido correcto, se abre cuando el empuje supera su pequeño \"peaje\" de {Vf} V; empujado al revés, se queda cerrado.","sw.ivRev":"Aquí el empuje va <b>al revés</b> (inversa), así que solo pasa una fuga diminuta de corriente, millonésimas de amperio, que se ve como 0.","sw.ivLow":"{V} V no supera el peaje de unos {Vf} V (la \"rodilla\" de la curva), así que casi no pasa corriente.","sw.ivOn":"Por debajo de la \"rodilla\" en unos {Vf} V casi no pasa corriente; por encima, la corriente se dispara, así que la resistencia debe limitarla: ({V} − {Vf}) ÷ {R} {q} <b>{I}</b>.","sw.block":"El diodo está <b>al revés</b>, así que la puerta sigue cerrada: sin corriente, 0 V de salida.","sw.torchDark":"Por eso la linterna sigue apagada: da la vuelta a las pilas.","sw.low":"{V} V no supera el peaje de {d} V, así que la puerta apenas se abre: la salida se queda en unos 0 V.","sw.lowBr":"{V} V no supera el peaje de {d} V (2 diodos × {Vf} V), así que la puerta apenas se abre: la salida se queda en unos 0 V.","sw.halfUp":"Un diodo deja pasar solo la mitad superior de cada onda (<b>media onda</b>). Pico de salida = {V} − {Vf} {e} {Vo} V.","sw.halfDown":"Un diodo deja pasar solo la mitad inferior de cada onda (<b>media onda</b>). Pico de salida = {V} − {Vf} {e} {Vo} V.","sw.halfI":"Corriente pico = {Vo} ÷ {R} = <b>{I}</b>. La salida llega en pulsos, uno por onda, con una media de unos {avg} V.","sw.br1":"Un <b>puente</b> de 4 diodos da la vuelta a la mitad inferior de la onda, así que las dos mitades pasan por la carga en el mismo sentido (onda completa). Cada mitad pasa por 2 diodos: 2 × {Vf} = {d} V gastados.","sw.br2":"Pico de salida = {V} − {d} {e} {Vo} V; corriente pico = {Vo} ÷ {R} = <b>{I}</b>. Dos pulsos por onda, con una media de unos {avg} V.","sw.brDc":"Con un puente, la carga recibe la polaridad correcta en cualquier sentido de la fuente. La corriente pasa por 2 diodos: {V} − {d} {e} {Vo} V, corriente = {Vo} ÷ {R} = <b>{I}</b>.","sw.outPlain":"Salida = {V} − {Vf} {e} {Vo} V. Corriente = {Vo} ÷ {R} = <b>{I}</b>.","sw.outLed":"Salida = {V} − {Vf} {e} {Vo} V. Corriente = {Vo} ÷ {R} = <b>{I}</b>, así que el LED se enciende.","sw.outSolar":"Salida = {V} − {Vf} {e} {Vo} V. Corriente = {Vo} ÷ {R} = <b>{I}</b>, que carga la batería. De noche el diodo impide que la batería se descargue hacia atrás.","sw.burnLed":"{I} quemaría un LED en un momento: solo es un \"¿y si...?\".","sw.burnDiode":"{I} quemaría un diodo pequeño en un momento: solo es un \"¿y si...?\".","sw.safe50":"Por encima de 50 V la electricidad puede matar: las instalaciones eléctricas son solo para un electricista autorizado.","sw.tryIvF":"Pruébalo: da la vuelta al diodo y mira cómo el punto salta al lado \"inversa\" de la curva dorada.","sw.tryIvB":"Pruébalo: vuelve a dar la vuelta al diodo y mira cómo el punto sube por la parte empinada \"directa\" de la curva dorada.","sw.tryAc":"Pruébalo: cambia entre 1 y 4 diodos y mira cómo la curva dorada de salida pasa de un pulso por onda a dos.","sw.tryBr":"Pruébalo: da la vuelta al diodo: con un puente la carga sigue funcionando en los dos sentidos.","sw.tryOn":"Pruébalo: da la vuelta al diodo y mira cómo \"conduce\" cambia a \"bloqueado\".","sw.tryBlock":"Pruébalo: da la vuelta al diodo y mira cómo \"bloqueado\" cambia a \"conduce\".","sw.tryLow":"Pruébalo: sube el voltaje de entrada por encima de {d} V y mira cómo \"bloqueado\" cambia a \"conduce\".",
  "name":"Diodos y rectificación",
  "fsub":"un diodo deja pasar la corriente en un solo sentido (ánodo → cátodo) y gasta unos Vf (0,7 V en silicio, unos 2 V en un LED rojo); un puente de 4 diodos convierte la alterna en continua pulsante",
  "idea":"Un diodo es una válvula de un solo sentido para la corriente. En polarización directa conduce cuando el voltaje supera su pequeña caída Vf; en inversa, bloquea. Un diodo deja pasar media onda (media onda); un puente de cuatro deja pasar las dos mitades en el mismo sentido (onda completa).",
  "p.src":"fuente","p.n":"número de diodos","p.dir":"sentido del diodo","p.V":"voltaje de entrada (pico en AC)","p.Vf":"caída por diodo Vf","p.R":"resistencia de carga R",
  "ex.charger":"🔌 Rectificador de un cargador de celular","ex.led":"💡 Un LED deja pasar corriente en un sentido","ex.solar":"☀️ Diodo de bloqueo en un panel solar","ex.torch":"🔦 Linterna con la pila al revés",
  "src.ac":"alterna (AC)","src.dc":"continua (pila o panel)","d.1":"un diodo","d.4":"puente de 4 diodos","pol.f":"diodo directo","pol.r":"diodo invertido",
  "v.src":"fuente","v.n":"diodos","v.Vpk":"pico de entrada","v.V":"voltaje de entrada","v.drop":"voltaje que gastan los diodos","v.Vₒᵤₜ":"pico de salida","v.I":"corriente pico","v.avg":"salida media",
  "t1.on":"El diodo conduce: salida = {V} − {drop} = {Vo} V, así que pasan hasta {I} por la carga.",
  "t1.block":"El diodo está en polarización inversa y bloquea: no pasa corriente y la salida es 0 V. Da la vuelta a la pila o al diodo.",
  "t1.low":"La entrada de {V} V no supera la caída del diodo, {drop} V, así que apenas conduce: la salida se queda en unos 0 V.",
  "t2.half":"Con un diodo solo pasa una mitad de cada onda: rectificación de media onda, un pulso por ciclo, media de unos {avg} V.",
  "t2.full":"El puente hace pasar las dos mitades de la onda por la carga en el mismo sentido: rectificación de onda completa, dos pulsos por ciclo, media de unos {avg} V.",
  "t2.dc":"En continua un diodo es una válvula de un solo sentido: la corriente va solo del ánodo (+) al cátodo (−). Salida ahora: {avg} V.",
  "t2.dcb":"Un puente da a la carga la polaridad correcta aunque la pila se conecte al revés. Salida ahora: {avg} V.",
  "t3":"Pregunta: ¿por qué un puente pierde {d2} V si un diodo solo pierde {d1} V? (En un puente la corriente atraviesa dos diodos en cada semiciclo.)",
  "t4.charger":"Un adaptador primero baja el voltaje; luego un puente de cuatro diodos lo rectifica y un condensador alisa los pulsos para dar continua estable al celular.",
  "t4.led":"Un LED es un diodo que brilla. Solo se enciende conectado en el sentido correcto y siempre necesita una resistencia en serie que limite la corriente.",
  "t4.solar":"De día el panel carga la batería a través del diodo. De noche el voltaje del panel baja y el diodo impide que la batería se descargue a través del panel.",
  "t4.torch":"Si pones las pilas al revés, una linterna LED no enciende: el LED queda en inversa. Muchos aparatos llevan un diodo a propósito para que una pila al revés no los dañe.",
  "q1":"En la pizarra: fuente {src} de {V} V, {n} con una caída de {Vf} V cada uno ({pol}), carga de {R} Ω. Halla el voltaje de salida y la corriente.",
  "s1b":"el diodo está en inversa, así que bloquea",
  "q2":"Un rectificador de media onda usa un diodo de silicio (caída 0,7 V). El pico de la entrada alterna es {V} V. ¿Cuál es el pico de salida?",
  "q3":"Un LED con una caída de {Vf} V debe funcionar a {I} mA con una pila de {V} V. ¿Qué resistencia en serie hace falta?",
  "q4":"Un puente rectificador (diodos de silicio, 0,7 V cada uno) recibe {V} V de pico de alterna a 50 Hz. Halla el pico de salida y los pulsos por segundo.",
  "s4":"dos pulsos en cada ciclo: 2 × 50 = 100",
  "a4":"Vₒᵤₜ = {V} V; 100 pulsos por segundo",
  "und.rev":"al revés","und.fwd":"directo","und.R":"R = {R} Ω",
  "c.on":"conduce","c.off":"bloqueado","c.in":"entrada","c.out":"salida","c.half":"media onda","c.full":"onda completa","c.bridge":"puente",
  "ex.lab":"🔬 Midiendo la curva I–V de un diodo en el laboratorio",
  "src.iv":"prueba en CC: característica I–V",
  "und.iv":"característica I–V",
  "t2.ivf":"Polarización directa: en la curva I–V casi no pasa corriente hasta que la tensión supera el codo, cerca de Vf = {Vf} V (0.7 V en silicio, 0.3 V en germanio). Pasado el codo la corriente sube muy rápido, así que la resistencia R debe limitarla.",
  "t2.ivr":"Polarización inversa ({V} V al revés): la zona de agotamiento se ensancha y solo pasa una corriente de fuga diminuta (microamperios). Solo con una tensión de ruptura grande la corriente sube de golpe; el diodo Zener está hecho para trabajar ahí.",
  "t4.lab":"En el laboratorio subes la tensión de la pila paso a paso, lees la tensión y la corriente del diodo en dos medidores y dibujas I frente a V. Deja una resistencia en serie para que la corriente sea segura.",
  "t5":"Diodos especiales: el LED da luz en directa; el fotodiodo trabaja en inversa y su pequeña corriente crece en proporción a la luz que recibe (receptores de mandos de TV, fotómetros); la célula solar convierte la luz en una fem sin pila; el diodo Zener mantiene una tensión fija en ruptura inversa.",
  "q5":"Un fotodiodo en inversa tiene una sensibilidad de {k} A/W. Le llega luz de {P} µW de potencia. Halla la fotocorriente.",
  "s5":"en inversa la fotocorriente es proporcional a la potencia de la luz",
  "q6":"Un diodo Zener con V_Z = {Z} V se usa como regulador con una resistencia en serie de {R} Ω y una fuente de {V} V (sin carga). Halla la tensión de salida y la corriente por la resistencia.",
  "s6":"el Zener fija la salida en V_Z; el resto de la tensión queda en R",
  "c.knee":"codo",
  "c.fb":"directa",
  "c.rb":"inversa",
  "c.leak":"corriente diminuta"
 },
 hi:{
   "sw.supAc":"प्रत्यावर्ती धारा (AC, जो बार-बार दिशा बदलती है), जिसका शिखर {V} V (वोल्ट: विद्युत धक्का) है","sw.supDc":"स्थिर {V} V (वोल्ट: विद्युत धक्का)","sw.ex_charger":"फ़ोन चार्जर के अंदर स्रोत {R} Ω (ओम: यह बहाव को कितना रोकता है) के एक लैंप को {sup} देता है।","sw.ex_led":"दो सेल {R} Ω प्रतिरोधक (ओम: यह बहाव को रोकता है) के साथ एक लाल LED (चमकने वाला डायोड) को {sup} देते हैं।","sw.ex_solar":"एक सौर पैनल एक डायोड के रास्ते बैटरी (जो {R} Ω की तरह है, ओम: यह बहाव को कितना रोकता है) चार्ज करने के लिए {sup} देता है।","sw.ex_torch":"टॉर्च के सेल एक सफ़ेद LED (चमकने वाला डायोड) और {R} Ω प्रतिरोधक (ओम: यह बहाव को रोकता है) को {sup} देते हैं।","sw.ex_lab":"प्रयोगशाला में एक बैटरी डायोड और {R} Ω प्रतिरोधक (ओम: यह बहाव को रोकता है) पर {V} V (वोल्ट: विद्युत धक्का) लगाती है, यह देखने के लिए कि कितनी धारा बहती है।","sw.ex_torchBack":"टॉर्च के सेल एक सफ़ेद LED (चमकने वाला डायोड) और {R} Ω प्रतिरोधक (ओम: यह बहाव को रोकता है) को {sup} देते हैं, पर सेल <b>उल्टे</b> लगे हैं।","sw.idea":"<b>डायोड</b> बिजली के लिए एक-तरफ़ा दरवाज़ा है। सही दिशा में धकेलने पर यह तब खुलता है जब धक्का इसके छोटे \"शुल्क\" {Vf} V से ज़्यादा हो; गलत दिशा में धकेलने पर बंद रहता है।","sw.ivRev":"यहाँ धक्का <b>गलत दिशा</b> में है (पश्च), इसलिए केवल धारा का बहुत छोटा रिसाव बहता है, ऐम्पियर का दस लाखवाँ भाग, जो 0 दिखता है।","sw.ivLow":"{V} V लगभग {Vf} V के शुल्क (वक्र का \"घुटना\") से ज़्यादा नहीं है, इसलिए लगभग कोई धारा नहीं बहती।","sw.ivOn":"लगभग {Vf} V के \"घुटने\" से नीचे लगभग कोई धारा नहीं बहती; उसके ऊपर धारा तेज़ी से बढ़ती है, इसलिए प्रतिरोधक को उसे सीमित करना होता है: ({V} − {Vf}) ÷ {R} {q} <b>{I}</b>।","sw.block":"डायोड <b>गलत दिशा</b> में लगा है, इसलिए दरवाज़ा बंद रहता है: कोई धारा नहीं, निर्गत 0 V।","sw.torchDark":"इसीलिए टॉर्च बंद रहती है: सेल पलट दो।","sw.low":"{V} V, {d} V के शुल्क से ज़्यादा नहीं है, इसलिए दरवाज़ा मुश्किल से खुलता है: निर्गत लगभग 0 V रहता है।","sw.lowBr":"{V} V, {d} V के शुल्क (2 डायोड × {Vf} V) से ज़्यादा नहीं है, इसलिए दरवाज़ा मुश्किल से खुलता है: निर्गत लगभग 0 V रहता है।","sw.halfUp":"एक डायोड हर तरंग का केवल ऊपरी आधा भाग जाने देता है (<b>अर्ध-तरंग</b>)। निर्गत शिखर = {V} − {Vf} {e} {Vo} V।","sw.halfDown":"एक डायोड हर तरंग का केवल निचला आधा भाग जाने देता है (<b>अर्ध-तरंग</b>)। निर्गत शिखर = {V} − {Vf} {e} {Vo} V।","sw.halfI":"शिखर धारा = {Vo} ÷ {R} = <b>{I}</b>। निर्गत स्पंदों में आता है, हर तरंग पर एक, औसत लगभग {avg} V।","sw.br1":"4 डायोड का <b>सेतु</b> तरंग के निचले आधे भाग को ऊपर पलट देता है, इसलिए दोनों आधे भाग भार से एक ही दिशा में गुज़रते हैं (पूर्ण-तरंग)। हर आधा भाग 2 डायोड से गुज़रता है: 2 × {Vf} = {d} V खर्च।","sw.br2":"निर्गत शिखर = {V} − {d} {e} {Vo} V; शिखर धारा = {Vo} ÷ {R} = <b>{I}</b>। हर तरंग पर दो स्पंद, औसत लगभग {avg} V।","sw.brDc":"सेतु के साथ, स्रोत किसी भी दिशा में हो, भार को सही ध्रुवता मिलती है। धारा 2 डायोड से गुज़रती है: {V} − {d} {e} {Vo} V, धारा = {Vo} ÷ {R} = <b>{I}</b>।","sw.outPlain":"निर्गत = {V} − {Vf} {e} {Vo} V। धारा = {Vo} ÷ {R} = <b>{I}</b>।","sw.outLed":"निर्गत = {V} − {Vf} {e} {Vo} V। धारा = {Vo} ÷ {R} = <b>{I}</b>, इसलिए LED जलता है।","sw.outSolar":"निर्गत = {V} − {Vf} {e} {Vo} V। धारा = {Vo} ÷ {R} = <b>{I}</b>, जो बैटरी चार्ज करती है। रात में डायोड बैटरी को वापस खाली होने से रोकता है।","sw.burnLed":"{I} एक LED को पल भर में जला देगी: यह केवल एक \"अगर ऐसा हो तो\" है।","sw.burnDiode":"{I} एक छोटे डायोड को पल भर में जला देगी: यह केवल एक \"अगर ऐसा हो तो\" है।","sw.safe50":"50 V से ऊपर बिजली जान ले सकती है: तारों का काम केवल लाइसेंसधारी बिजली मिस्त्री के लिए है।","sw.tryIvF":"करके देखो: डायोड की दिशा पलटो और बिंदु को सुनहरे वक्र के \"पश्च अभिनति\" वाले हिस्से पर कूदते देखो।","sw.tryIvB":"करके देखो: डायोड की दिशा वापस पलटो और बिंदु को सुनहरे वक्र के खड़े \"अग्र अभिनति\" हिस्से पर चढ़ते देखो।","sw.tryAc":"करके देखो: 1 और 4 डायोड के बीच बदलो और सुनहरे निर्गत वक्र को हर तरंग पर एक स्पंद से दो में बदलते देखो।","sw.tryBr":"करके देखो: डायोड की दिशा पलटो: सेतु के साथ भार दोनों तरह काम करता रहता है।","sw.tryOn":"करके देखो: डायोड की दिशा पलटो और \"चालन\" को \"रुका\" में बदलते देखो।","sw.tryBlock":"करके देखो: डायोड की दिशा पलटो और \"रुका\" को \"चालन\" में बदलते देखो।","sw.tryLow":"करके देखो: निविष्ट वोल्टता {d} V से ऊपर बढ़ाओ और \"रुका\" को \"चालन\" में बदलते देखो।",
  "name":"डायोड और दिष्टकरण",
  "fsub":"डायोड धारा को केवल एक दिशा (ऐनोड → कैथोड) में जाने देता है और लगभग Vf वोल्टता लेता है (सिलिकॉन 0.7 V, लाल LED लगभग 2 V); 4 डायोड का सेतु AC को स्पंदित DC में बदलता है",
  "idea":"डायोड धारा के लिए एक-तरफ़ा वाल्व है। अग्रदिशिक बायस में वोल्टता उसके छोटे पात Vf से अधिक होते ही वह चालन करता है; पश्चदिशिक बायस में रोक देता है। एक डायोड हर AC तरंग का आधा भाग पास करता है (अर्ध-तरंग); चार डायोड का सेतु दोनों आधे भाग एक ही दिशा में भेजता है (पूर्ण-तरंग)।",
  "p.src":"आपूर्ति","p.n":"डायोडों की संख्या","p.dir":"डायोड की दिशा","p.V":"निवेश वोल्टता (AC में शिखर)","p.Vf":"प्रति डायोड पात Vf","p.R":"लोड प्रतिरोध R",
  "ex.charger":"🔌 फोन चार्जर में दिष्टकारी","ex.led":"💡 LED धारा को एक ही ओर जाने देता है","ex.solar":"☀️ सौर पैनल पर रोधक डायोड","ex.torch":"🔦 उल्टी बैटरी वाली टॉर्च",
  "src.ac":"AC","src.dc":"DC (बैटरी या पैनल)","d.1":"एक डायोड","d.4":"4 डायोड का सेतु","pol.f":"डायोड सीधा","pol.r":"डायोड उल्टा",
  "v.src":"आपूर्ति","v.n":"डायोड","v.Vpk":"निवेश शिखर","v.V":"निवेश वोल्टता","v.drop":"डायोडों द्वारा ली गई वोल्टता","v.Vₒᵤₜ":"निर्गत शिखर","v.I":"शिखर धारा","v.avg":"औसत निर्गत",
  "t1.on":"डायोड चालन कर रहा है: निर्गत = {V} − {drop} = {Vo} V, इसलिए लोड से {I} तक धारा बहती है।",
  "t1.block":"डायोड पश्चदिशिक बायस में है, इसलिए रोक देता है: धारा नहीं बहती और निर्गत 0 V है। बैटरी या डायोड को पलटिए।",
  "t1.low":"निवेश {V} V डायोड के पात {drop} V से अधिक नहीं है, इसलिए डायोड लगभग चालन नहीं करता: निर्गत लगभग 0 V रहता है।",
  "t2.half":"एक डायोड से हर AC तरंग का केवल आधा भाग निकलता है: अर्ध-तरंग दिष्टकरण, हर चक्र में एक स्पंद, औसत लगभग {avg} V.",
  "t2.full":"सेतु AC तरंग के दोनों आधे भागों को लोड से एक ही दिशा में भेजता है: पूर्ण-तरंग दिष्टकरण, हर चक्र में दो स्पंद, औसत लगभग {avg} V.",
  "t2.dc":"DC पर डायोड एक-तरफ़ा वाल्व है: धारा केवल ऐनोड (+) से कैथोड (−) की ओर बहती है। अभी निर्गत {avg} V है।",
  "t2.dcb":"बैटरी किसी भी ओर से जुड़ी हो, सेतु लोड को सही ध्रुवता देता है। अभी निर्गत {avg} V है।",
  "t3":"पूछिए: जब एक डायोड केवल {d1} V लेता है, तो सेतु {d2} V क्यों खोता है? (सेतु में हर अर्ध-चक्र में धारा दो डायोडों से गुज़रती है।)",
  "t4.charger":"अडैप्टर पहले वोल्टता घटाता है, फिर चार डायोड का सेतु उसे दिष्ट करता है और एक संधारित्र स्पंदों को समतल करके फोन के लिए स्थिर DC देता है।",
  "t4.led":"LED एक चमकने वाला डायोड है। यह केवल सही दिशा में जोड़ने पर जलता है, और धारा सीमित करने के लिए इसे हमेशा श्रेणी में एक प्रतिरोधक चाहिए।",
  "t4.solar":"दिन में पैनल डायोड के ज़रिए बैटरी चार्ज करता है। रात में पैनल की वोल्टता गिर जाती है, और डायोड बैटरी को पैनल से होकर खाली होने से रोकता है।",
  "t4.torch":"सेल उल्टे लगाएँ तो LED टॉर्च नहीं जलती: LED पश्चदिशिक बायस में होता है। कई उपकरणों में जानबूझकर डायोड लगाया जाता है ताकि उल्टी बैटरी उन्हें नुकसान न पहुँचाए।",
  "q1":"बोर्ड पर: {V} V की {src} आपूर्ति, {n}, हर एक पर {Vf} V पात ({pol}), लोड {R} Ω. निर्गत वोल्टता और धारा ज्ञात कीजिए।",
  "s1b":"डायोड पश्चदिशिक बायस में है, इसलिए रोकता है",
  "q2":"एक अर्ध-तरंग दिष्टकारी में एक सिलिकॉन डायोड (पात 0.7 V) है। AC निवेश का शिखर {V} V है। निर्गत शिखर वोल्टता कितनी है?",
  "q3":"{Vf} V पात वाले LED को {V} V की बैटरी से {I} mA पर चलाना है। श्रेणी में कितना प्रतिरोधक चाहिए?",
  "q4":"एक सेतु दिष्टकारी (सिलिकॉन डायोड, हर एक 0.7 V) को 50 Hz पर {V} V शिखर की AC दी जाती है। निर्गत शिखर और प्रति सेकंड स्पंदों की संख्या ज्ञात कीजिए।",
  "s4":"हर चक्र में दो स्पंद: 2 × 50 = 100",
  "a4":"Vₒᵤₜ = {V} V; प्रति सेकंड 100 स्पंद",
  "und.rev":"उल्टा","und.fwd":"सीधा","und.R":"R = {R} Ω",
  "c.on":"चालन","c.off":"रुका","c.in":"निवेश","c.out":"निर्गत","c.half":"अर्ध-तरंग","c.full":"पूर्ण-तरंग","c.bridge":"सेतु",
  "ex.lab":"🔬 प्रयोगशाला में डायोड का I–V वक्र मापना",
  "src.iv":"दिष्ट परीक्षण: I–V अभिलक्षण",
  "und.iv":"I–V अभिलक्षण",
  "t2.ivf":"अग्र अभिनति: I–V वक्र पर लगभग कोई धारा नहीं बहती जब तक वोल्टता घुटने को पार न करे, लगभग Vf = {Vf} V (सिलिकॉन 0.7 V, जर्मेनियम 0.3 V)। घुटने के बाद धारा तेज़ी से बढ़ती है, इसलिए प्रतिरोध R उसे सीमित करता है।",
  "t2.ivr":"पश्च अभिनति ({V} V उलटी दिशा में): ह्रासी परत चौड़ी हो जाती है और केवल बहुत छोटी क्षरण धारा (माइक्रोऐम्पियर) बहती है। केवल बड़ी भंजन वोल्टता पर धारा अचानक बढ़ती है; ज़ेनर डायोड वहीं काम करने के लिए बना है।",
  "t4.lab":"प्रयोगशाला में बैटरी की वोल्टता धीरे-धीरे बढ़ाइए, दो मीटरों पर डायोड की वोल्टता और धारा पढ़िए, फिर I और V का आलेख बनाइए। धारा सुरक्षित रखने के लिए श्रेणी में प्रतिरोध रखें।",
  "t5":"विशेष डायोड: एलईडी अग्र अभिनति में प्रकाश देता है; फोटोडायोड पश्च अभिनति में काम करता है और उसकी छोटी धारा पड़ने वाले प्रकाश के अनुपात में बढ़ती है (टीवी रिमोट के ग्राही, प्रकाशमापी); सौर सेल बिना बैटरी के प्रकाश से विद्युत वाहक बल बनाता है; ज़ेनर डायोड पश्च भंजन में स्थिर वोल्टता बनाए रखता है।",
  "q5":"पश्च अभिनत फोटोडायोड की अनुक्रियाशीलता {k} A/W है। उस पर {P} µW शक्ति का प्रकाश पड़ता है। प्रकाश-धारा ज्ञात कीजिए।",
  "s5":"पश्च अभिनति में प्रकाश-धारा प्रकाश की शक्ति के अनुपाती है",
  "q6":"V_Z = {Z} V वाला ज़ेनर डायोड {V} V स्रोत पर {R} Ω श्रेणी प्रतिरोध के साथ वोल्टता नियंत्रक की तरह लगा है (कोई लोड नहीं)। निर्गत वोल्टता और प्रतिरोध में धारा ज्ञात कीजिए।",
  "s6":"ज़ेनर निर्गत को V_Z पर रखता है; शेष वोल्टता R पर आती है",
  "c.knee":"घुटना",
  "c.fb":"अग्र अभिनति",
  "c.rb":"पश्च अभिनति",
  "c.leak":"बहुत छोटी धारा"
 },
 te:{
   "sw.supAc":"ప్రత్యావర్తన ప్రవాహం (AC, ఇది మళ్లీ మళ్లీ దిశ మార్చుకుంటుంది), గరిష్ఠం {V} V (వోల్ట్‌లు: విద్యుత్ నెట్టుడు)","sw.supDc":"స్థిరమైన {V} V (వోల్ట్‌లు: విద్యుత్ నెట్టుడు)","sw.ex_charger":"ఫోన్ ఛార్జర్ లోపల సరఫరా {R} Ω (ఓమ్‌లు: ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది) దీపానికి {sup} ఇస్తుంది.","sw.ex_led":"రెండు ఘటాలు {R} Ω నిరోధకంతో (ఓమ్‌లు: ఇది ప్రవాహాన్ని అడ్డుకుంటుంది) ఒక ఎర్ర LED (మెరిసే డయోడ్) కు {sup} ఇస్తాయి.","sw.ex_solar":"ఒక సౌర ఫలకం డయోడ్ ద్వారా బ్యాటరీని (ఇది {R} Ω లాగా పనిచేస్తుంది, ఓమ్‌లు: ప్రవాహాన్ని ఎంత అడ్డుకుంటుంది) ఛార్జ్ చేయడానికి {sup} ఇస్తుంది.","sw.ex_torch":"టార్చి ఘటాలు ఒక తెల్ల LED (మెరిసే డయోడ్), {R} Ω నిరోధకం (ఓమ్‌లు: ఇది ప్రవాహాన్ని అడ్డుకుంటుంది) కు {sup} ఇస్తాయి.","sw.ex_lab":"ప్రయోగశాలలో ఒక బ్యాటరీ డయోడ్, {R} Ω నిరోధకం (ఓమ్‌లు: ఇది ప్రవాహాన్ని అడ్డుకుంటుంది) పై {V} V (వోల్ట్‌లు: విద్యుత్ నెట్టుడు) ఉంచి, ఎంత ప్రవాహం వెళ్తుందో చూస్తుంది.","sw.ex_torchBack":"టార్చి ఘటాలు ఒక తెల్ల LED (మెరిసే డయోడ్), {R} Ω నిరోధకం (ఓమ్‌లు: ఇది ప్రవాహాన్ని అడ్డుకుంటుంది) కు {sup} ఇస్తాయి, కానీ ఘటాలు <b>తిరగబడి</b> ఉన్నాయి.","sw.idea":"<b>డయోడ్</b> విద్యుత్తుకు ఒకే వైపు తెరిచే తలుపు. సరైన దిశలో నెడితే, నెట్టుడు దాని చిన్న \"సుంకం\" {Vf} V ని దాటగానే తెరుచుకుంటుంది; తప్పు దిశలో నెడితే మూసుకునే ఉంటుంది.","sw.ivRev":"ఇక్కడ నెట్టుడు <b>తప్పు దిశలో</b> ఉంది (తిరోగమన), కాబట్టి చాలా చిన్న ప్రవాహ లీకేజీ మాత్రమే వెళ్తుంది, ఆంపియర్‌లో పది లక్షల వంతు, అది 0 గా కనిపిస్తుంది.","sw.ivLow":"{V} V సుమారు {Vf} V సుంకాన్ని (వక్రం \"మోకాలు\") దాటదు, కాబట్టి దాదాపు ప్రవాహం వెళ్లదు.","sw.ivOn":"సుమారు {Vf} V \"మోకాలు\" కంటే కింద దాదాపు ప్రవాహం వెళ్లదు; దాని పైన ప్రవాహం వేగంగా పెరుగుతుంది, కాబట్టి నిరోధకం దాన్ని పరిమితం చేయాలి: ({V} − {Vf}) ÷ {R} {q} <b>{I}</b>.","sw.block":"డయోడ్ <b>తప్పు దిశలో</b> ఉంది, కాబట్టి తలుపు మూసుకునే ఉంటుంది: ప్రవాహం లేదు, బయటికి 0 V.","sw.torchDark":"అందుకే టార్చి వెలగదు: ఘటాలను తిప్పి పెట్టు.","sw.low":"{V} V, {d} V సుంకాన్ని దాటదు, కాబట్టి తలుపు దాదాపు తెరుచుకోదు: బయటి వోల్టేజ్ సుమారు 0 V గానే ఉంటుంది.","sw.lowBr":"{V} V, {d} V సుంకాన్ని (2 డయోడ్‌లు × {Vf} V) దాటదు, కాబట్టి తలుపు దాదాపు తెరుచుకోదు: బయటి వోల్టేజ్ సుమారు 0 V గానే ఉంటుంది.","sw.halfUp":"ఒక డయోడ్ ప్రతి తరంగంలో పై సగాన్ని మాత్రమే పంపుతుంది (<b>అర్ధ-తరంగ</b>). బయటి గరిష్ఠం = {V} − {Vf} {e} {Vo} V.","sw.halfDown":"ఒక డయోడ్ ప్రతి తరంగంలో కింది సగాన్ని మాత్రమే పంపుతుంది (<b>అర్ధ-తరంగ</b>). బయటి గరిష్ఠం = {V} − {Vf} {e} {Vo} V.","sw.halfI":"గరిష్ఠ ప్రవాహం = {Vo} ÷ {R} = <b>{I}</b>. బయటి వోల్టేజ్ స్పందనలుగా వస్తుంది, ఒక్కో తరంగానికి ఒకటి, సగటు సుమారు {avg} V.","sw.br1":"4 డయోడ్‌ల <b>బ్రిడ్జ్</b> తరంగంలోని కింది సగాన్ని పైకి తిప్పుతుంది, కాబట్టి రెండు సగాలూ భారం గుండా ఒకే దిశలో వెళ్తాయి (పూర్ణ-తరంగ). ప్రతి సగం 2 డయోడ్‌లను దాటుతుంది: 2 × {Vf} = {d} V ఖర్చు.","sw.br2":"బయటి గరిష్ఠం = {V} − {d} {e} {Vo} V; గరిష్ఠ ప్రవాహం = {Vo} ÷ {R} = <b>{I}</b>. ఒక్కో తరంగానికి రెండు స్పందనలు, సగటు సుమారు {avg} V.","sw.brDc":"బ్రిడ్జ్‌తో, సరఫరా ఏ దిశలో ఉన్నా భారానికి సరైన ధ్రువణత వస్తుంది. ప్రవాహం 2 డయోడ్‌లను దాటుతుంది: {V} − {d} {e} {Vo} V, ప్రవాహం = {Vo} ÷ {R} = <b>{I}</b>.","sw.outPlain":"బయటి వోల్టేజ్ = {V} − {Vf} {e} {Vo} V. ప్రవాహం = {Vo} ÷ {R} = <b>{I}</b>.","sw.outLed":"బయటి వోల్టేజ్ = {V} − {Vf} {e} {Vo} V. ప్రవాహం = {Vo} ÷ {R} = <b>{I}</b>, కాబట్టి LED వెలుగుతుంది.","sw.outSolar":"బయటి వోల్టేజ్ = {V} − {Vf} {e} {Vo} V. ప్రవాహం = {Vo} ÷ {R} = <b>{I}</b>, ఇది బ్యాటరీని ఛార్జ్ చేస్తుంది. రాత్రి బ్యాటరీ వెనక్కి ఖాళీ కాకుండా డయోడ్ ఆపుతుంది.","sw.burnLed":"{I} ఒక LED ని క్షణాల్లో కాల్చేస్తుంది: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.","sw.burnDiode":"{I} ఒక చిన్న డయోడ్‌ను క్షణాల్లో కాల్చేస్తుంది: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.","sw.safe50":"50 V పైన విద్యుత్ ప్రాణం తీయగలదు: వైరింగ్ పని లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్‌కు మాత్రమే.","sw.tryIvF":"ప్రయత్నించు: డయోడ్ దిశను తిప్పి, చుక్క బంగారు వక్రంలోని \"తిరోగమన బయాస్\" వైపుకు దూకడం చూడు.","sw.tryIvB":"ప్రయత్నించు: డయోడ్ దిశను మళ్లీ తిప్పి, చుక్క బంగారు వక్రంలోని నిటారైన \"పురో బయాస్\" భాగం ఎక్కడం చూడు.","sw.tryAc":"ప్రయత్నించు: 1, 4 డయోడ్‌ల మధ్య మార్చి, బంగారు బయటి వక్రం ఒక్కో తరంగానికి ఒక స్పందన నుంచి రెండుకు మారడం చూడు.","sw.tryBr":"ప్రయత్నించు: డయోడ్ దిశను తిప్పు: బ్రిడ్జ్‌తో భారం ఏ విధంగానైనా పనిచేస్తూనే ఉంటుంది.","sw.tryOn":"ప్రయత్నించు: డయోడ్ దిశను తిప్పి, \"వహిస్తోంది\" అనేది \"అడ్డుకుంది\" గా మారడం చూడు.","sw.tryBlock":"ప్రయత్నించు: డయోడ్ దిశను తిప్పి, \"అడ్డుకుంది\" అనేది \"వహిస్తోంది\" గా మారడం చూడు.","sw.tryLow":"ప్రయత్నించు: లోపలి వోల్టేజ్‌ను {d} V కంటే పెంచి, \"అడ్డుకుంది\" అనేది \"వహిస్తోంది\" గా మారడం చూడు.",
  "name":"డయోడ్‌లు, ఏకదిశీకరణం",
  "fsub":"డయోడ్ ప్రవాహాన్ని ఒకే దిశలో (ఆనోడ్ → కాథోడ్) మాత్రమే పంపి, సుమారు Vf వోల్టేజిని వాడుకుంటుంది (సిలికాన్ 0.7 V, ఎరుపు LED సుమారు 2 V); 4 డయోడ్‌ల బ్రిడ్జ్ AC ని స్పందన DC గా మారుస్తుంది",
  "idea":"డయోడ్ ప్రవాహానికి ఒకవైపు కవాటం. పురోబయాస్‌లో వోల్టేజి దాని చిన్న పతనం Vf ను దాటగానే వహిస్తుంది; తిరోబయాస్‌లో అడ్డుకుంటుంది. ఒక డయోడ్ ప్రతి AC తరంగంలో సగాన్ని పంపుతుంది (అర్ధ తరంగ); నాలుగు డయోడ్‌ల బ్రిడ్జ్ రెండు సగాలనూ ఒకే దిశలో పంపుతుంది (పూర్ణ తరంగ).",
  "p.src":"సరఫరా","p.n":"డయోడ్‌ల సంఖ్య","p.dir":"డయోడ్ దిశ","p.V":"నివేశ వోల్టేజి (AC లో శిఖరం)","p.Vf":"ఒక్కో డయోడ్ పతనం Vf","p.R":"లోడ్ నిరోధం R",
  "ex.charger":"🔌 ఫోన్ ఛార్జర్‌లో ఏకదిశకారి","ex.led":"💡 LED ప్రవాహాన్ని ఒకవైపే పంపుతుంది","ex.solar":"☀️ సోలార్ ప్యానెల్‌పై అడ్డుకునే డయోడ్","ex.torch":"🔦 బ్యాటరీ తిరగేసిన టార్చ్",
  "src.ac":"AC","src.dc":"DC (బ్యాటరీ లేదా ప్యానెల్)","d.1":"ఒక డయోడ్","d.4":"4 డయోడ్‌ల బ్రిడ్జ్","pol.f":"డయోడ్ సరైన దిశ","pol.r":"డయోడ్ తిరగబడింది",
  "v.src":"సరఫరా","v.n":"డయోడ్‌లు","v.Vpk":"నివేశ శిఖరం","v.V":"నివేశ వోల్టేజి","v.drop":"డయోడ్‌లు వాడిన వోల్టేజి","v.Vₒᵤₜ":"నిర్గమ శిఖరం","v.I":"శిఖర ప్రవాహం","v.avg":"సగటు నిర్గమం",
  "t1.on":"డయోడ్ వహిస్తోంది: నిర్గమం = {V} − {drop} = {Vo} V, కాబట్టి లోడ్ ద్వారా {I} వరకు ప్రవహిస్తుంది.",
  "t1.block":"డయోడ్ తిరోబయాస్‌లో ఉంది, కాబట్టి అడ్డుకుంటుంది: ప్రవాహం లేదు, నిర్గమం 0 V. బ్యాటరీని లేదా డయోడ్‌ను తిప్పండి.",
  "t1.low":"నివేశం {V} V డయోడ్ పతనం {drop} V ను దాటలేదు, కాబట్టి డయోడ్ దాదాపు వహించదు: నిర్గమం సుమారు 0 V.",
  "t2.half":"ఒక డయోడ్‌తో ప్రతి AC తరంగంలో ఒక సగమే వెళ్తుంది: అర్ధ తరంగ ఏకదిశీకరణం, చక్రానికి ఒక స్పందన, సగటు సుమారు {avg} V.",
  "t2.full":"బ్రిడ్జ్ AC తరంగపు రెండు సగాలనూ లోడ్ ద్వారా ఒకే దిశలో పంపుతుంది: పూర్ణ తరంగ ఏకదిశీకరణం, చక్రానికి రెండు స్పందనలు, సగటు సుమారు {avg} V.",
  "t2.dc":"DC పై డయోడ్ ఒకవైపు కవాటం: ప్రవాహం ఆనోడ్ (+) నుంచి కాథోడ్ (−) వైపు మాత్రమే. ఇప్పుడు నిర్గమం {avg} V.",
  "t2.dcb":"బ్యాటరీని ఏ వైపు కలిపినా బ్రిడ్జ్ లోడ్‌కు సరైన ధ్రువత ఇస్తుంది. ఇప్పుడు నిర్గమం {avg} V.",
  "t3":"అడగండి: ఒక డయోడ్ {d1} V మాత్రమే వాడితే బ్రిడ్జ్ {d2} V ఎందుకు కోల్పోతుంది? (బ్రిడ్జ్‌లో ప్రతి అర్ధచక్రంలో ప్రవాహం రెండు డయోడ్‌ల గుండా వెళ్తుంది.)",
  "t4.charger":"అడాప్టర్ ముందు వోల్టేజిని తగ్గిస్తుంది, తర్వాత నాలుగు డయోడ్‌ల బ్రిడ్జ్ దాన్ని ఏకదిశీకరిస్తుంది, ఒక కెపాసిటర్ స్పందనలను సమం చేసి ఫోన్‌కు స్థిర DC ఇస్తుంది.",
  "t4.led":"LED అంటే వెలిగే డయోడ్. సరైన దిశలో కలిపినప్పుడే వెలుగుతుంది, ప్రవాహాన్ని పరిమితం చేయడానికి దానికి ఎప్పుడూ శ్రేణిలో ఒక నిరోధకం కావాలి.",
  "t4.solar":"పగలు ప్యానెల్ డయోడ్ ద్వారా బ్యాటరీని ఛార్జ్ చేస్తుంది. రాత్రి ప్యానెల్ వోల్టేజి పడిపోతుంది, బ్యాటరీ ప్యానెల్ గుండా ఖాళీ కాకుండా డయోడ్ ఆపుతుంది.",
  "t4.torch":"ఘటాలను తిరగేసి పెడితే LED టార్చ్ వెలగదు: LED తిరోబయాస్‌లో ఉంటుంది. తిరగేసిన బ్యాటరీ నష్టం చేయకుండా చాలా పరికరాల్లో కావాలనే ఒక డయోడ్ పెడతారు.",
  "q1":"బోర్డుపై: {V} V {src} సరఫరా, {n}, ఒక్కోదానిపై {Vf} V పతనం ({pol}), లోడ్ {R} Ω. నిర్గమ వోల్టేజి, ప్రవాహం కనుగొనండి.",
  "s1b":"డయోడ్ తిరోబయాస్‌లో ఉంది, కాబట్టి అడ్డుకుంటుంది",
  "q2":"ఒక అర్ధ తరంగ ఏకదిశకారిలో ఒక సిలికాన్ డయోడ్ (పతనం 0.7 V) ఉంది. AC నివేశ శిఖరం {V} V. నిర్గమ శిఖర వోల్టేజి ఎంత?",
  "q3":"{Vf} V పతనం గల LED ను {V} V బ్యాటరీతో {I} mA వద్ద నడపాలి. శ్రేణిలో ఎంత నిరోధకం కావాలి?",
  "q4":"ఒక బ్రిడ్జ్ ఏకదిశకారికి (సిలికాన్ డయోడ్‌లు, ఒక్కోటి 0.7 V) 50 Hz వద్ద {V} V శిఖర AC ఇచ్చారు. నిర్గమ శిఖరం, సెకనుకు స్పందనల సంఖ్య కనుగొనండి.",
  "s4":"ప్రతి చక్రంలో రెండు స్పందనలు: 2 × 50 = 100",
  "a4":"Vₒᵤₜ = {V} V; సెకనుకు 100 స్పందనలు",
  "und.rev":"తిరగబడింది","und.fwd":"సరైన దిశ","und.R":"R = {R} Ω",
  "c.on":"వహిస్తోంది","c.off":"అడ్డుకుంది","c.in":"నివేశం","c.out":"నిర్గమం","c.half":"అర్ధ తరంగ","c.full":"పూర్ణ తరంగ","c.bridge":"బ్రిడ్జ్",
  "ex.lab":"🔬 ప్రయోగశాలలో డయోడ్ I–V వక్రాన్ని కొలవడం",
  "src.iv":"ఏకముఖ పరీక్ష: I–V లాక్షణికం",
  "und.iv":"I–V లాక్షణికం",
  "t2.ivf":"పురో బయాస్: I–V వక్రంపై వోల్టేజి మోకాలును దాటే వరకు దాదాపు ప్రవాహం ఉండదు, సుమారు Vf = {Vf} V (సిలికాన్ 0.7 V, జర్మేనియం 0.3 V). మోకాలు తర్వాత ప్రవాహం వేగంగా పెరుగుతుంది, కాబట్టి నిరోధం R దాన్ని పరిమితం చేయాలి.",
  "t2.ivr":"తిరోగమన బయాస్ ({V} V తిరగబడి): క్షీణత పొర వెడల్పవుతుంది, చాలా చిన్న క్షరణ ప్రవాహం (మైక్రోఆంపియర్లు) మాత్రమే ప్రవహిస్తుంది. పెద్ద విచ్ఛిన్న వోల్టేజి వద్ద మాత్రమే ప్రవాహం ఒక్కసారిగా పెరుగుతుంది; జీనర్ డయోడ్ అక్కడ పనిచేసేలా తయారైంది.",
  "t4.lab":"ప్రయోగశాలలో బ్యాటరీ వోల్టేజిని దశలవారీగా పెంచి, రెండు మీటర్లలో డయోడ్ వోల్టేజి, ప్రవాహం చదివి, I, V గ్రాఫ్ గీయండి. ప్రవాహం సురక్షితంగా ఉండేందుకు శ్రేణిలో నిరోధం ఉంచండి.",
  "t5":"ప్రత్యేక డయోడ్‌లు: ఎల్ఈడీ పురో బయాస్‌లో కాంతినిస్తుంది; ఫోటోడయోడ్ తిరోగమన బయాస్‌లో పనిచేస్తుంది, దాని చిన్న ప్రవాహం పడే కాంతికి అనులోమంగా పెరుగుతుంది (టీవీ రిమోట్ గ్రాహకాలు, కాంతి మాపకాలు); సౌర ఘటం బ్యాటరీ లేకుండా కాంతిని విద్యుచ్ఛాలక బలంగా మారుస్తుంది; జీనర్ డయోడ్ తిరోగమన విచ్ఛిన్నంలో స్థిర వోల్టేజిని ఉంచుతుంది.",
  "q5":"తిరోగమన బయాస్‌లోని ఫోటోడయోడ్ ప్రతిస్పందన {k} A/W. దానిపై {P} µW సామర్థ్యం గల కాంతి పడుతుంది. కాంతి ప్రవాహం కనుక్కోండి.",
  "s5":"తిరోగమన బయాస్‌లో కాంతి ప్రవాహం కాంతి సామర్థ్యానికి అనులోమానుపాతం",
  "q6":"V_Z = {Z} V గల జీనర్ డయోడ్‌ను {V} V సరఫరాపై {R} Ω శ్రేణి నిరోధంతో వోల్టేజి నియంత్రకంగా వాడారు (లోడ్ లేదు). నిర్గమ వోల్టేజి, నిరోధం ద్వారా ప్రవాహం కనుక్కోండి.",
  "s6":"జీనర్ నిర్గమాన్ని V_Z వద్ద ఉంచుతుంది; మిగతా వోల్టేజి R మీద ఉంటుంది",
  "c.knee":"మోకాలు",
  "c.fb":"పురో బయాస్",
  "c.rb":"తిరోగమన బయాస్",
  "c.leak":"అతి చిన్న ప్రవాహం"
 },
 ta:{
   "sw.supAc":"மாறுதிசை மின்னோட்டம் (AC, இது முன்னும் பின்னும் திசை மாறும்), உச்சம் {V} V (வோல்ட்: மின் தள்ளுதல்)","sw.supDc":"நிலையான {V} V (வோல்ட்: மின் தள்ளுதல்)","sw.ex_charger":"கைப்பேசி மின்னேற்றியின் உள்ளே மூலம் {R} Ω (ஓம்: ஓட்டத்தை எவ்வளவு தடுக்கிறது) விளக்குக்கு {sup} தருகிறது.","sw.ex_led":"இரண்டு மின்கலங்கள் {R} Ω மின்தடையத்துடன் (ஓம்: இது ஓட்டத்தைத் தடுக்கிறது) ஒரு சிவப்பு LED (ஒளிரும் டையோடு) க்கு {sup} தருகின்றன.","sw.ex_solar":"ஒரு சூரியப் பலகை ஒரு டையோடு வழியே மின்கலத்தை ({R} Ω போலச் செயல்படுகிறது, ஓம்: ஓட்டத்தை எவ்வளவு தடுக்கிறது) மின்னேற்ற {sup} தருகிறது.","sw.ex_torch":"கைவிளக்கின் மின்கலங்கள் ஒரு வெள்ளை LED (ஒளிரும் டையோடு), {R} Ω மின்தடையம் (ஓம்: இது ஓட்டத்தைத் தடுக்கிறது) க்கு {sup} தருகின்றன.","sw.ex_lab":"ஆய்வகத்தில் ஒரு மின்கலம் டையோடு, {R} Ω மின்தடையம் (ஓம்: இது ஓட்டத்தைத் தடுக்கிறது) மீது {V} V (வோல்ட்: மின் தள்ளுதல்) செலுத்தி, எவ்வளவு மின்னோட்டம் பாய்கிறது என்று பார்க்கிறது.","sw.ex_torchBack":"கைவிளக்கின் மின்கலங்கள் ஒரு வெள்ளை LED (ஒளிரும் டையோடு), {R} Ω மின்தடையம் (ஓம்: இது ஓட்டத்தைத் தடுக்கிறது) க்கு {sup} தருகின்றன, ஆனால் மின்கலங்கள் <b>தலைகீழாக</b> உள்ளன.","sw.idea":"<b>டையோடு</b> மின்சாரத்துக்கான ஒருவழிக் கதவு. சரியான திசையில் தள்ளினால், தள்ளுதல் அதன் சிறிய \"கட்டணம்\" {Vf} V ஐத் தாண்டியதும் திறக்கும்; தவறான திசையில் தள்ளினால் மூடியே இருக்கும்.","sw.ivRev":"இங்கே தள்ளுதல் <b>தவறான திசையில்</b> உள்ளது (பின்னோக்கு), எனவே மிகச் சிறிய மின்னோட்டக் கசிவு மட்டுமே பாய்கிறது, ஆம்பியரில் பத்து லட்சத்தில் ஒரு பங்கு, அது 0 ஆகத் தெரிகிறது.","sw.ivLow":"{V} V சுமார் {Vf} V கட்டணத்தை (வளைவின் \"முழங்கால்\") தாண்டவில்லை, எனவே கிட்டத்தட்ட மின்னோட்டம் பாய்வதில்லை.","sw.ivOn":"சுமார் {Vf} V \"முழங்கால்\" க்குக் கீழே கிட்டத்தட்ட மின்னோட்டம் பாய்வதில்லை; அதற்கு மேல் மின்னோட்டம் வேகமாக ஏறுகிறது, எனவே மின்தடையம் அதைக் கட்டுப்படுத்த வேண்டும்: ({V} − {Vf}) ÷ {R} {q} <b>{I}</b>.","sw.block":"டையோடு <b>தவறான திசையில்</b> உள்ளது, எனவே கதவு மூடியே இருக்கும்: மின்னோட்டம் இல்லை, வெளியீடு 0 V.","sw.torchDark":"அதனால்தான் கைவிளக்கு எரியவில்லை: மின்கலங்களைத் திருப்பி வை.","sw.low":"{V} V, {d} V கட்டணத்தைத் தாண்டவில்லை, எனவே கதவு அரிதாகவே திறக்கிறது: வெளியீடு சுமார் 0 V ஆகவே இருக்கும்.","sw.lowBr":"{V} V, {d} V கட்டணத்தை (2 டையோடுகள் × {Vf} V) தாண்டவில்லை, எனவே கதவு அரிதாகவே திறக்கிறது: வெளியீடு சுமார் 0 V ஆகவே இருக்கும்.","sw.halfUp":"ஒரு டையோடு ஒவ்வொரு அலையின் மேல் பாதியை மட்டுமே அனுப்புகிறது (<b>அரை-அலை</b>). வெளியீட்டு உச்சம் = {V} − {Vf} {e} {Vo} V.","sw.halfDown":"ஒரு டையோடு ஒவ்வொரு அலையின் கீழ் பாதியை மட்டுமே அனுப்புகிறது (<b>அரை-அலை</b>). வெளியீட்டு உச்சம் = {V} − {Vf} {e} {Vo} V.","sw.halfI":"உச்ச மின்னோட்டம் = {Vo} ÷ {R} = <b>{I}</b>. வெளியீடு துடிப்புகளாக வருகிறது, ஒவ்வொரு அலைக்கும் ஒன்று, சராசரி சுமார் {avg} V.","sw.br1":"4 டையோடுகளின் <b>பாலம்</b> அலையின் கீழ்ப் பாதியை மேலே திருப்புகிறது, எனவே இரு பாதிகளும் சுமை வழியே ஒரே திசையில் செல்கின்றன (முழு-அலை). ஒவ்வொரு பாதியும் 2 டையோடுகளைக் கடக்கிறது: 2 × {Vf} = {d} V செலவு.","sw.br2":"வெளியீட்டு உச்சம் = {V} − {d} {e} {Vo} V; உச்ச மின்னோட்டம் = {Vo} ÷ {R} = <b>{I}</b>. ஒவ்வொரு அலைக்கும் இரண்டு துடிப்புகள், சராசரி சுமார் {avg} V.","sw.brDc":"பாலத்துடன், மூலம் எந்தத் திசையில் இருந்தாலும் சுமைக்குச் சரியான முனைவு கிடைக்கிறது. மின்னோட்டம் 2 டையோடுகளைக் கடக்கிறது: {V} − {d} {e} {Vo} V, மின்னோட்டம் = {Vo} ÷ {R} = <b>{I}</b>.","sw.outPlain":"வெளியீடு = {V} − {Vf} {e} {Vo} V. மின்னோட்டம் = {Vo} ÷ {R} = <b>{I}</b>.","sw.outLed":"வெளியீடு = {V} − {Vf} {e} {Vo} V. மின்னோட்டம் = {Vo} ÷ {R} = <b>{I}</b>, எனவே LED ஒளிர்கிறது.","sw.outSolar":"வெளியீடு = {V} − {Vf} {e} {Vo} V. மின்னோட்டம் = {Vo} ÷ {R} = <b>{I}</b>, இது மின்கலத்தை மின்னேற்றுகிறது. இரவில் மின்கலம் திரும்பக் காலியாவதை டையோடு தடுக்கிறது.","sw.burnLed":"{I} ஒரு LED ஐ நொடியில் எரித்துவிடும்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.","sw.burnDiode":"{I} ஒரு சிறிய டையோடை நொடியில் எரித்துவிடும்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.","sw.safe50":"50 V க்கு மேல் மின்சாரம் உயிரைப் பறிக்கலாம்: கம்பி இணைப்பு வேலை உரிமம் பெற்ற மின்பணியாளருக்கு மட்டுமே.","sw.tryIvF":"செய்து பார்: டையோடின் திசையைத் திருப்பி, புள்ளி தங்க வளைவின் \"பின்னோக்குச் சார்பு\" பக்கத்துக்குத் தாவுவதைப் பார்.","sw.tryIvB":"செய்து பார்: டையோடின் திசையை மீண்டும் திருப்பி, புள்ளி தங்க வளைவின் செங்குத்தான \"முன்னோக்குச் சார்பு\" பகுதியில் ஏறுவதைப் பார்.","sw.tryAc":"செய்து பார்: 1, 4 டையோடுகளுக்கு இடையே மாற்றி, தங்க வெளியீட்டு வளைவு ஒவ்வொரு அலைக்கும் ஒரு துடிப்பிலிருந்து இரண்டாக மாறுவதைப் பார்.","sw.tryBr":"செய்து பார்: டையோடின் திசையைத் திருப்பு: பாலத்துடன் சுமை எப்படியும் வேலை செய்கிறது.","sw.tryOn":"செய்து பார்: டையோடின் திசையைத் திருப்பி, \"கடத்துகிறது\" என்பது \"தடுக்கப்பட்டது\" ஆக மாறுவதைப் பார்.","sw.tryBlock":"செய்து பார்: டையோடின் திசையைத் திருப்பி, \"தடுக்கப்பட்டது\" என்பது \"கடத்துகிறது\" ஆக மாறுவதைப் பார்.","sw.tryLow":"செய்து பார்: உள்ளீட்டு மின்னழுத்தத்தை {d} V க்கு மேல் உயர்த்தி, \"தடுக்கப்பட்டது\" என்பது \"கடத்துகிறது\" ஆக மாறுவதைப் பார்.",
  "name":"டையோடுகள், திருத்துதல்",
  "fsub":"டையோடு மின்னோட்டத்தை ஒரே திசையில் (ஆனோடு → கேத்தோடு) மட்டும் அனுப்பி, சுமார் Vf மின்னழுத்தத்தைச் செலவிடுகிறது (சிலிக்கான் 0.7 V, சிவப்பு LED சுமார் 2 V); 4 டையோடு பாலம் AC ஐத் துடிப்பு DC ஆக மாற்றுகிறது",
  "idea":"டையோடு மின்னோட்டத்துக்கு ஒருவழி வால்வு. முன்னோக்குச் சார்பில் மின்னழுத்தம் அதன் சிறிய வீழ்ச்சி Vf ஐத் தாண்டியதும் கடத்துகிறது; பின்னோக்குச் சார்பில் தடுக்கிறது. ஒரு டையோடு ஒவ்வொரு AC அலையின் பாதியை அனுப்பும் (அரை அலை); நான்கு டையோடு பாலம் இரு பாதிகளையும் ஒரே திசையில் அனுப்பும் (முழு அலை).",
  "p.src":"மின் வழங்கல்","p.n":"டையோடுகளின் எண்ணிக்கை","p.dir":"டையோடு திசை","p.V":"உள்ளீட்டு மின்னழுத்தம் (AC இல் உச்சம்)","p.Vf":"ஒரு டையோடின் வீழ்ச்சி Vf","p.R":"சுமை மின்தடை R",
  "ex.charger":"🔌 கைப்பேசி சார்ஜரில் திருத்தி","ex.led":"💡 LED மின்னோட்டத்தை ஒரே வழியில் விடும்","ex.solar":"☀️ சூரியத் தகட்டில் தடுக்கும் டையோடு","ex.torch":"🔦 மின்கலம் தலைகீழான டார்ச்",
  "src.ac":"AC","src.dc":"DC (மின்கலம் அல்லது தகடு)","d.1":"ஒரு டையோடு","d.4":"4 டையோடு பாலம்","pol.f":"டையோடு நேராக","pol.r":"டையோடு தலைகீழாக",
  "v.src":"வழங்கல்","v.n":"டையோடுகள்","v.Vpk":"உள்ளீட்டு உச்சம்","v.V":"உள்ளீட்டு மின்னழுத்தம்","v.drop":"டையோடுகள் செலவிடும் மின்னழுத்தம்","v.Vₒᵤₜ":"வெளியீட்டு உச்சம்","v.I":"உச்ச மின்னோட்டம்","v.avg":"சராசரி வெளியீடு",
  "t1.on":"டையோடு கடத்துகிறது: வெளியீடு = {V} − {drop} = {Vo} V, எனவே சுமை வழியாக {I} வரை பாய்கிறது.",
  "t1.block":"டையோடு பின்னோக்குச் சார்பில் உள்ளது, எனவே தடுக்கிறது: மின்னோட்டம் இல்லை, வெளியீடு 0 V. மின்கலத்தையோ டையோடையோ திருப்புங்கள்.",
  "t1.low":"உள்ளீடு {V} V, டையோடு வீழ்ச்சி {drop} V ஐத் தாண்டவில்லை; எனவே டையோடு அரிதாகவே கடத்தும்: வெளியீடு சுமார் 0 V.",
  "t2.half":"ஒரு டையோடுடன் ஒவ்வொரு AC அலையின் ஒரு பாதி மட்டுமே செல்கிறது: அரை அலைத் திருத்துதல், சுழற்சிக்கு ஒரு துடிப்பு, சராசரி சுமார் {avg} V.",
  "t2.full":"பாலம் AC அலையின் இரு பாதிகளையும் சுமை வழியாக ஒரே திசையில் அனுப்புகிறது: முழு அலைத் திருத்துதல், சுழற்சிக்கு இரண்டு துடிப்புகள், சராசரி சுமார் {avg} V.",
  "t2.dc":"DC இல் டையோடு ஒருவழி வால்வு: மின்னோட்டம் ஆனோடு (+) இலிருந்து கேத்தோடு (−) நோக்கி மட்டுமே. இப்போது வெளியீடு {avg} V.",
  "t2.dcb":"மின்கலம் எந்தப் பக்கம் இணைக்கப்பட்டாலும் பாலம் சுமைக்குச் சரியான முனைவைத் தருகிறது. இப்போது வெளியீடு {avg} V.",
  "t3":"கேளுங்கள்: ஒரு டையோடு {d1} V மட்டுமே செலவிடும்போது பாலம் ஏன் {d2} V இழக்கிறது? (பாலத்தில் ஒவ்வொரு அரைச் சுழற்சியிலும் மின்னோட்டம் இரண்டு டையோடுகள் வழியாகச் செல்கிறது.)",
  "t4.charger":"அடாப்டர் முதலில் மின்னழுத்தத்தைக் குறைக்கிறது; பின் நான்கு டையோடு பாலம் அதைத் திருத்துகிறது, ஒரு மின்தேக்கி துடிப்புகளைச் சீராக்கிக் கைப்பேசிக்கு நிலையான DC தருகிறது.",
  "t4.led":"LED என்பது ஒளிரும் டையோடு. சரியான திசையில் இணைத்தால் மட்டுமே ஒளிரும்; மின்னோட்டத்தைக் கட்டுப்படுத்த அதற்கு எப்போதும் தொடரில் ஒரு மின்தடையம் வேண்டும்.",
  "t4.solar":"பகலில் தகடு டையோடு வழியாக மின்கலத்தை மின்னேற்றுகிறது. இரவில் தகட்டின் மின்னழுத்தம் குறைகிறது; மின்கலம் தகடு வழியாக இறங்காமல் டையோடு தடுக்கிறது.",
  "t4.torch":"மின்கலங்களைத் தலைகீழாக வைத்தால் LED டார்ச் ஒளிராது: LED பின்னோக்குச் சார்பில் இருக்கும். தலைகீழ் மின்கலம் சேதம் செய்யாமல் இருக்கப் பல கருவிகளில் வேண்டுமென்றே டையோடு வைக்கப்படுகிறது.",
  "q1":"பலகையில்: {V} V {src} வழங்கல், {n}, ஒவ்வொன்றிலும் {Vf} V வீழ்ச்சி ({pol}), சுமை {R} Ω. வெளியீட்டு மின்னழுத்தம், மின்னோட்டம் காண்க.",
  "s1b":"டையோடு பின்னோக்குச் சார்பில் உள்ளது, எனவே தடுக்கிறது",
  "q2":"ஓர் அரை அலைத் திருத்தியில் ஒரு சிலிக்கான் டையோடு (வீழ்ச்சி 0.7 V) உள்ளது. AC உள்ளீட்டு உச்சம் {V} V. வெளியீட்டு உச்ச மின்னழுத்தம் என்ன?",
  "q3":"{Vf} V வீழ்ச்சி உள்ள LED ஐ {V} V மின்கலத்தால் {I} mA இல் இயக்க வேண்டும். தொடரில் எவ்வளவு மின்தடையம் தேவை?",
  "q4":"ஒரு பாலத் திருத்திக்கு (சிலிக்கான் டையோடுகள், ஒவ்வொன்றும் 0.7 V) 50 Hz இல் {V} V உச்ச AC தரப்படுகிறது. வெளியீட்டு உச்சத்தையும் வினாடிக்குத் துடிப்புகளின் எண்ணிக்கையையும் காண்க.",
  "s4":"ஒவ்வொரு சுழற்சியிலும் இரண்டு துடிப்புகள்: 2 × 50 = 100",
  "a4":"Vₒᵤₜ = {V} V; வினாடிக்கு 100 துடிப்புகள்",
  "und.rev":"தலைகீழ்","und.fwd":"நேராக","und.R":"R = {R} Ω",
  "c.on":"கடத்துகிறது","c.off":"தடுக்கப்பட்டது","c.in":"உள்ளீடு","c.out":"வெளியீடு","c.half":"அரை அலை","c.full":"முழு அலை","c.bridge":"பாலம்",
  "ex.lab":"🔬 ஆய்வகத்தில் டையோடின் I–V வளைவை அளத்தல்",
  "src.iv":"நேர்மின் சோதனை: I–V சிறப்பியல்பு",
  "und.iv":"I–V சிறப்பியல்பு",
  "t2.ivf":"முன்னோக்குச் சார்பு: I–V வளைவில் மின்னழுத்தம் முழங்காலைக் கடக்கும் வரை ஏறக்குறைய மின்னோட்டம் இல்லை, சுமார் Vf = {Vf} V (சிலிக்கான் 0.7 V, ஜெர்மானியம் 0.3 V). முழங்காலுக்குப் பின் மின்னோட்டம் வேகமாக உயர்வதால் மின்தடை R அதைக் கட்டுப்படுத்த வேண்டும்.",
  "t2.ivr":"பின்னோக்குச் சார்பு ({V} V தலைகீழாக): இயக்கமில்லா அடுக்கு அகலமாகி மிகச் சிறிய கசிவு மின்னோட்டம் (மைக்ரோ ஆம்பியர்) மட்டுமே பாய்கிறது. பெரிய முறிவு மின்னழுத்தத்தில் மட்டுமே மின்னோட்டம் திடீரென உயர்கிறது; சீனர் டையோடு அங்கு இயங்கவே உருவானது.",
  "t4.lab":"ஆய்வகத்தில் மின்கல மின்னழுத்தத்தைப் படிப்படியாக உயர்த்தி, இரு அளவிகளில் டையோடின் மின்னழுத்தமும் மின்னோட்டமும் படித்து, I எதிர் V வரைபடம் வரையுங்கள். மின்னோட்டம் பாதுகாப்பாக இருக்கத் தொடரில் மின்தடை வையுங்கள்.",
  "t5":"சிறப்பு டையோடுகள்: எல்இடி முன்னோக்குச் சார்பில் ஒளி தருகிறது; ஒளி டையோடு பின்னோக்குச் சார்பில் இயங்குகிறது, அதன் சிறு மின்னோட்டம் விழும் ஒளிக்கு நேர்விகிதத்தில் கூடுகிறது (தொலைக்காட்சி ரிமோட் ஏற்பிகள், ஒளி அளவிகள்); சூரிய மின்கலம் மின்கலம் இன்றி ஒளியை மின்னியக்கு விசையாக மாற்றுகிறது; சீனர் டையோடு பின்னோக்கு முறிவில் நிலையான மின்னழுத்தம் தருகிறது.",
  "q5":"பின்னோக்குச் சார்பிலுள்ள ஒளி டையோடின் உணர்திறன் {k} A/W. அதன் மீது {P} µW திறனுள்ள ஒளி விழுகிறது. ஒளி மின்னோட்டம் காண்க.",
  "s5":"பின்னோக்குச் சார்பில் ஒளி மின்னோட்டம் ஒளியின் திறனுக்கு நேர்விகிதம்",
  "q6":"V_Z = {Z} V உள்ள சீனர் டையோடு {V} V மூலத்தில் {R} Ω தொடர் மின்தடையுடன் மின்னழுத்த சீராக்கியாகப் பயன்படுகிறது (சுமை இல்லை). வெளியீட்டு மின்னழுத்தத்தையும் மின்தடை வழி மின்னோட்டத்தையும் காண்க.",
  "s6":"சீனர் வெளியீட்டை V_Z இல் நிறுத்துகிறது; மீதி மின்னழுத்தம் R இன் மீது",
  "c.knee":"முழங்கால்",
  "c.fb":"முன்னோக்குச் சார்பு",
  "c.rb":"பின்னோக்குச் சார்பு",
  "c.leak":"மிகச் சிறு மின்னோட்டம்"
 },
 kn:{
   "sw.supAc":"ಪರ್ಯಾಯ ಪ್ರವಾಹ (AC, ಇದು ಮತ್ತೆ ಮತ್ತೆ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ), ಗರಿಷ್ಠ {V} V (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ)","sw.supDc":"ಸ್ಥಿರ {V} V (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ)","sw.ex_charger":"ಫೋನ್ ಚಾರ್ಜರ್ ಒಳಗೆ ಮೂಲ {R} Ω (ಓಮ್: ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ದೀಪಕ್ಕೆ {sup} ಕೊಡುತ್ತದೆ.","sw.ex_led":"ಎರಡು ಕೋಶಗಳು {R} Ω ರೋಧಕದೊಂದಿಗೆ (ಓಮ್: ಇದು ಹರಿವನ್ನು ತಡೆಯುತ್ತದೆ) ಒಂದು ಕೆಂಪು LED (ಹೊಳೆಯುವ ಡಯೋಡ್) ಗೆ {sup} ಕೊಡುತ್ತವೆ.","sw.ex_solar":"ಒಂದು ಸೌರ ಫಲಕ ಡಯೋಡ್ ಮೂಲಕ ಬ್ಯಾಟರಿಯನ್ನು ({R} Ω ನಂತೆ ವರ್ತಿಸುತ್ತದೆ, ಓಮ್: ಹರಿವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ಚಾರ್ಜ್ ಮಾಡಲು {sup} ಕೊಡುತ್ತದೆ.","sw.ex_torch":"ಟಾರ್ಚ್‌ನ ಕೋಶಗಳು ಒಂದು ಬಿಳಿ LED (ಹೊಳೆಯುವ ಡಯೋಡ್) ಮತ್ತು {R} Ω ರೋಧಕ (ಓಮ್: ಇದು ಹರಿವನ್ನು ತಡೆಯುತ್ತದೆ) ಕ್ಕೆ {sup} ಕೊಡುತ್ತವೆ.","sw.ex_lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ಬ್ಯಾಟರಿ ಡಯೋಡ್ ಮತ್ತು {R} Ω ರೋಧಕ (ಓಮ್: ಇದು ಹರಿವನ್ನು ತಡೆಯುತ್ತದೆ) ಮೇಲೆ {V} V (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ) ಹಾಕಿ, ಎಷ್ಟು ಪ್ರವಾಹ ಹರಿಯುತ್ತದೆ ಎಂದು ನೋಡುತ್ತದೆ.","sw.ex_torchBack":"ಟಾರ್ಚ್‌ನ ಕೋಶಗಳು ಒಂದು ಬಿಳಿ LED (ಹೊಳೆಯುವ ಡಯೋಡ್) ಮತ್ತು {R} Ω ರೋಧಕ (ಓಮ್: ಇದು ಹರಿವನ್ನು ತಡೆಯುತ್ತದೆ) ಕ್ಕೆ {sup} ಕೊಡುತ್ತವೆ, ಆದರೆ ಕೋಶಗಳು <b>ತಿರುಗುಮುರುಗಾಗಿ</b> ಇವೆ.","sw.idea":"<b>ಡಯೋಡ್</b> ವಿದ್ಯುತ್‌ಗೆ ಒಂದೇ ದಿಕ್ಕಿನ ಬಾಗಿಲು. ಸರಿಯಾದ ದಿಕ್ಕಿನಲ್ಲಿ ತಳ್ಳಿದರೆ, ತಳ್ಳುವಿಕೆ ಅದರ ಸಣ್ಣ \"ಸುಂಕ\" {Vf} V ಅನ್ನು ಮೀರಿದಾಗ ತೆರೆಯುತ್ತದೆ; ತಪ್ಪು ದಿಕ್ಕಿನಲ್ಲಿ ತಳ್ಳಿದರೆ ಮುಚ್ಚಿಯೇ ಇರುತ್ತದೆ.","sw.ivRev":"ಇಲ್ಲಿ ತಳ್ಳುವಿಕೆ <b>ತಪ್ಪು ದಿಕ್ಕಿನಲ್ಲಿ</b> ಇದೆ (ಹಿಮ್ಮುಖ), ಆದ್ದರಿಂದ ತುಂಬಾ ಸಣ್ಣ ಪ್ರವಾಹದ ಸೋರಿಕೆ ಮಾತ್ರ ಹರಿಯುತ್ತದೆ, ಆಂಪಿಯರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ, ಅದು 0 ಆಗಿ ಕಾಣುತ್ತದೆ.","sw.ivLow":"{V} V ಸುಮಾರು {Vf} V ಸುಂಕವನ್ನು (ವಕ್ರರೇಖೆಯ \"ಮೊಣಕಾಲು\") ಮೀರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಬಹುತೇಕ ಪ್ರವಾಹ ಹರಿಯುವುದಿಲ್ಲ.","sw.ivOn":"ಸುಮಾರು {Vf} V \"ಮೊಣಕಾಲು\" ಗಿಂತ ಕೆಳಗೆ ಬಹುತೇಕ ಪ್ರವಾಹ ಹರಿಯುವುದಿಲ್ಲ; ಅದರ ಮೇಲೆ ಪ್ರವಾಹ ವೇಗವಾಗಿ ಏರುತ್ತದೆ, ಆದ್ದರಿಂದ ರೋಧಕ ಅದನ್ನು ಮಿತಿಗೊಳಿಸಬೇಕು: ({V} − {Vf}) ÷ {R} {q} <b>{I}</b>.","sw.block":"ಡಯೋಡ್ <b>ತಪ್ಪು ದಿಕ್ಕಿನಲ್ಲಿ</b> ಇದೆ, ಆದ್ದರಿಂದ ಬಾಗಿಲು ಮುಚ್ಚಿಯೇ ಇರುತ್ತದೆ: ಪ್ರವಾಹವಿಲ್ಲ, ಹೊರಗೆ 0 V.","sw.torchDark":"ಅದಕ್ಕೇ ಟಾರ್ಚ್ ಬೆಳಗುವುದಿಲ್ಲ: ಕೋಶಗಳನ್ನು ತಿರುಗಿಸಿ ಇಡು.","sw.low":"{V} V, {d} V ಸುಂಕವನ್ನು ಮೀರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಬಾಗಿಲು ಅಷ್ಟಾಗಿ ತೆರೆಯುವುದಿಲ್ಲ: ಹೊರಗಿನ ವೋಲ್ಟೇಜ್ ಸುಮಾರು 0 V ಆಗಿಯೇ ಇರುತ್ತದೆ.","sw.lowBr":"{V} V, {d} V ಸುಂಕವನ್ನು (2 ಡಯೋಡ್‌ಗಳು × {Vf} V) ಮೀರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಬಾಗಿಲು ಅಷ್ಟಾಗಿ ತೆರೆಯುವುದಿಲ್ಲ: ಹೊರಗಿನ ವೋಲ್ಟೇಜ್ ಸುಮಾರು 0 V ಆಗಿಯೇ ಇರುತ್ತದೆ.","sw.halfUp":"ಒಂದು ಡಯೋಡ್ ಪ್ರತಿ ಅಲೆಯ ಮೇಲಿನ ಅರ್ಧವನ್ನು ಮಾತ್ರ ಬಿಡುತ್ತದೆ (<b>ಅರ್ಧ-ಅಲೆ</b>). ಹೊರಗಿನ ಗರಿಷ್ಠ = {V} − {Vf} {e} {Vo} V.","sw.halfDown":"ಒಂದು ಡಯೋಡ್ ಪ್ರತಿ ಅಲೆಯ ಕೆಳಗಿನ ಅರ್ಧವನ್ನು ಮಾತ್ರ ಬಿಡುತ್ತದೆ (<b>ಅರ್ಧ-ಅಲೆ</b>). ಹೊರಗಿನ ಗರಿಷ್ಠ = {V} − {Vf} {e} {Vo} V.","sw.halfI":"ಗರಿಷ್ಠ ಪ್ರವಾಹ = {Vo} ÷ {R} = <b>{I}</b>. ಹೊರಗಿನದು ಮಿಡಿತಗಳಾಗಿ ಬರುತ್ತದೆ, ಪ್ರತಿ ಅಲೆಗೆ ಒಂದು, ಸರಾಸರಿ ಸುಮಾರು {avg} V.","sw.br1":"4 ಡಯೋಡ್‌ಗಳ <b>ಸೇತುವೆ</b> ಅಲೆಯ ಕೆಳಗಿನ ಅರ್ಧವನ್ನು ಮೇಲಕ್ಕೆ ತಿರುಗಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಅರ್ಧಗಳು ಹೊರೆಯ ಮೂಲಕ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಹೋಗುತ್ತವೆ (ಪೂರ್ಣ-ಅಲೆ). ಪ್ರತಿ ಅರ್ಧ 2 ಡಯೋಡ್‌ಗಳನ್ನು ದಾಟುತ್ತದೆ: 2 × {Vf} = {d} V ಖರ್ಚು.","sw.br2":"ಹೊರಗಿನ ಗರಿಷ್ಠ = {V} − {d} {e} {Vo} V; ಗರಿಷ್ಠ ಪ್ರವಾಹ = {Vo} ÷ {R} = <b>{I}</b>. ಪ್ರತಿ ಅಲೆಗೆ ಎರಡು ಮಿಡಿತಗಳು, ಸರಾಸರಿ ಸುಮಾರು {avg} V.","sw.brDc":"ಸೇತುವೆಯೊಂದಿಗೆ, ಮೂಲ ಯಾವ ದಿಕ್ಕಿನಲ್ಲಿದ್ದರೂ ಹೊರೆಗೆ ಸರಿಯಾದ ಧ್ರುವೀಯತೆ ಸಿಗುತ್ತದೆ. ಪ್ರವಾಹ 2 ಡಯೋಡ್‌ಗಳನ್ನು ದಾಟುತ್ತದೆ: {V} − {d} {e} {Vo} V, ಪ್ರವಾಹ = {Vo} ÷ {R} = <b>{I}</b>.","sw.outPlain":"ಹೊರಗಿನದು = {V} − {Vf} {e} {Vo} V. ಪ್ರವಾಹ = {Vo} ÷ {R} = <b>{I}</b>.","sw.outLed":"ಹೊರಗಿನದು = {V} − {Vf} {e} {Vo} V. ಪ್ರವಾಹ = {Vo} ÷ {R} = <b>{I}</b>, ಆದ್ದರಿಂದ LED ಬೆಳಗುತ್ತದೆ.","sw.outSolar":"ಹೊರಗಿನದು = {V} − {Vf} {e} {Vo} V. ಪ್ರವಾಹ = {Vo} ÷ {R} = <b>{I}</b>, ಇದು ಬ್ಯಾಟರಿಯನ್ನು ಚಾರ್ಜ್ ಮಾಡುತ್ತದೆ. ರಾತ್ರಿ ಬ್ಯಾಟರಿ ಹಿಂದಕ್ಕೆ ಖಾಲಿಯಾಗದಂತೆ ಡಯೋಡ್ ತಡೆಯುತ್ತದೆ.","sw.burnLed":"{I} ಒಂದು LED ಅನ್ನು ಕ್ಷಣದಲ್ಲಿ ಸುಟ್ಟುಹಾಕುತ್ತದೆ: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.","sw.burnDiode":"{I} ಒಂದು ಸಣ್ಣ ಡಯೋಡ್ ಅನ್ನು ಕ್ಷಣದಲ್ಲಿ ಸುಟ್ಟುಹಾಕುತ್ತದೆ: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.","sw.safe50":"50 V ಮೇಲೆ ವಿದ್ಯುತ್ ಪ್ರಾಣ ತೆಗೆಯಬಹುದು: ವೈರಿಂಗ್ ಕೆಲಸ ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗೆ ಮಾತ್ರ.","sw.tryIvF":"ಮಾಡಿ ನೋಡು: ಡಯೋಡ್ ದಿಕ್ಕನ್ನು ತಿರುಗಿಸಿ, ಚುಕ್ಕೆ ಚಿನ್ನದ ವಕ್ರರೇಖೆಯ \"ಹಿಮ್ಮುಖ ಒಲವು\" ಬದಿಗೆ ಹಾರುವುದನ್ನು ನೋಡು.","sw.tryIvB":"ಮಾಡಿ ನೋಡು: ಡಯೋಡ್ ದಿಕ್ಕನ್ನು ಮತ್ತೆ ತಿರುಗಿಸಿ, ಚುಕ್ಕೆ ಚಿನ್ನದ ವಕ್ರರೇಖೆಯ ಕಡಿದಾದ \"ಮುಮ್ಮುಖ ಒಲವು\" ಭಾಗವನ್ನು ಏರುವುದನ್ನು ನೋಡು.","sw.tryAc":"ಮಾಡಿ ನೋಡು: 1 ಮತ್ತು 4 ಡಯೋಡ್‌ಗಳ ನಡುವೆ ಬದಲಿಸಿ, ಚಿನ್ನದ ಹೊರಗಿನ ವಕ್ರರೇಖೆ ಪ್ರತಿ ಅಲೆಗೆ ಒಂದು ಮಿಡಿತದಿಂದ ಎರಡಕ್ಕೆ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.tryBr":"ಮಾಡಿ ನೋಡು: ಡಯೋಡ್ ದಿಕ್ಕನ್ನು ತಿರುಗಿಸು: ಸೇತುವೆಯೊಂದಿಗೆ ಹೊರೆ ಯಾವ ರೀತಿಯಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.tryOn":"ಮಾಡಿ ನೋಡು: ಡಯೋಡ್ ದಿಕ್ಕನ್ನು ತಿರುಗಿಸಿ, \"ವಹಿಸುತ್ತಿದೆ\" ಎಂಬುದು \"ತಡೆಯಲಾಗಿದೆ\" ಆಗಿ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.tryBlock":"ಮಾಡಿ ನೋಡು: ಡಯೋಡ್ ದಿಕ್ಕನ್ನು ತಿರುಗಿಸಿ, \"ತಡೆಯಲಾಗಿದೆ\" ಎಂಬುದು \"ವಹಿಸುತ್ತಿದೆ\" ಆಗಿ ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.tryLow":"ಮಾಡಿ ನೋಡು: ಒಳಗಿನ ವೋಲ್ಟೇಜ್ ಅನ್ನು {d} V ಗಿಂತ ಏರಿಸಿ, \"ತಡೆಯಲಾಗಿದೆ\" ಎಂಬುದು \"ವಹಿಸುತ್ತಿದೆ\" ಆಗಿ ಬದಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಡಯೋಡ್‌ಗಳು ಮತ್ತು ಏಕಮುಖೀಕರಣ",
  "fsub":"ಡಯೋಡ್ ಪ್ರವಾಹವನ್ನು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ (ಆನೋಡ್ → ಕ್ಯಾಥೋಡ್) ಮಾತ್ರ ಬಿಡುತ್ತದೆ ಮತ್ತು ಸುಮಾರು Vf ವೋಲ್ಟೇಜ್ ಬಳಸುತ್ತದೆ (ಸಿಲಿಕಾನ್ 0.7 V, ಕೆಂಪು LED ಸುಮಾರು 2 V); 4 ಡಯೋಡ್‌ಗಳ ಸೇತು AC ಯನ್ನು ಸ್ಪಂದಿಸುವ DC ಗೆ ಬದಲಿಸುತ್ತದೆ",
  "idea":"ಡಯೋಡ್ ಪ್ರವಾಹಕ್ಕೆ ಏಕಮುಖ ಕವಾಟ. ಮುಮ್ಮುಖ ಬಯಾಸ್‌ನಲ್ಲಿ ವೋಲ್ಟೇಜ್ ಅದರ ಸಣ್ಣ ಕುಸಿತ Vf ಮೀರಿದ ಕೂಡಲೇ ವಹಿಸುತ್ತದೆ; ಹಿಮ್ಮುಖ ಬಯಾಸ್‌ನಲ್ಲಿ ತಡೆಯುತ್ತದೆ. ಒಂದು ಡಯೋಡ್ ಪ್ರತಿ AC ತರಂಗದ ಅರ್ಧವನ್ನು ಬಿಡುತ್ತದೆ (ಅರ್ಧ ತರಂಗ); ನಾಲ್ಕು ಡಯೋಡ್‌ಗಳ ಸೇತು ಎರಡೂ ಅರ್ಧಗಳನ್ನು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಕಳುಹಿಸುತ್ತದೆ (ಪೂರ್ಣ ತರಂಗ).",
  "p.src":"ಸರಬರಾಜು","p.n":"ಡಯೋಡ್‌ಗಳ ಸಂಖ್ಯೆ","p.dir":"ಡಯೋಡ್ ದಿಕ್ಕು","p.V":"ಒಳಹರಿವಿನ ವೋಲ್ಟೇಜ್ (AC ಯಲ್ಲಿ ಗರಿಷ್ಠ)","p.Vf":"ಪ್ರತಿ ಡಯೋಡ್ ಕುಸಿತ Vf","p.R":"ಲೋಡ್ ರೋಧ R",
  "ex.charger":"🔌 ಫೋನ್ ಚಾರ್ಜರ್‌ನಲ್ಲಿ ರೆಕ್ಟಿಫೈಯರ್","ex.led":"💡 LED ಪ್ರವಾಹವನ್ನು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಬಿಡುತ್ತದೆ","ex.solar":"☀️ ಸೌರ ಫಲಕದ ತಡೆ ಡಯೋಡ್","ex.torch":"🔦 ಬ್ಯಾಟರಿ ತಲೆಕೆಳಗಾದ ಟಾರ್ಚ್",
  "src.ac":"AC","src.dc":"DC (ಬ್ಯಾಟರಿ ಅಥವಾ ಫಲಕ)","d.1":"ಒಂದು ಡಯೋಡ್","d.4":"4 ಡಯೋಡ್‌ಗಳ ಸೇತು","pol.f":"ಡಯೋಡ್ ಸರಿಯಾದ ದಿಕ್ಕು","pol.r":"ಡಯೋಡ್ ತಿರುಗಿದೆ",
  "v.src":"ಸರಬರಾಜು","v.n":"ಡಯೋಡ್‌ಗಳು","v.Vpk":"ಒಳಹರಿವಿನ ಗರಿಷ್ಠ","v.V":"ಒಳಹರಿವಿನ ವೋಲ್ಟೇಜ್","v.drop":"ಡಯೋಡ್‌ಗಳು ಬಳಸಿದ ವೋಲ್ಟೇಜ್","v.Vₒᵤₜ":"ಹೊರಹರಿವಿನ ಗರಿಷ್ಠ","v.I":"ಗರಿಷ್ಠ ಪ್ರವಾಹ","v.avg":"ಸರಾಸರಿ ಹೊರಹರಿವು",
  "t1.on":"ಡಯೋಡ್ ವಹಿಸುತ್ತಿದೆ: ಹೊರಹರಿವು = {V} − {drop} = {Vo} V, ಆದ್ದರಿಂದ ಲೋಡ್ ಮೂಲಕ {I} ವರೆಗೆ ಹರಿಯುತ್ತದೆ.",
  "t1.block":"ಡಯೋಡ್ ಹಿಮ್ಮುಖ ಬಯಾಸ್‌ನಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ತಡೆಯುತ್ತದೆ: ಪ್ರವಾಹ ಇಲ್ಲ, ಹೊರಹರಿವು 0 V. ಬ್ಯಾಟರಿ ಅಥವಾ ಡಯೋಡ್ ಅನ್ನು ತಿರುಗಿಸಿ.",
  "t1.low":"ಒಳಹರಿವು {V} V ಡಯೋಡ್ ಕುಸಿತ {drop} V ಮೀರುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಡಯೋಡ್ ಬಹುತೇಕ ವಹಿಸುವುದಿಲ್ಲ: ಹೊರಹರಿವು ಸುಮಾರು 0 V.",
  "t2.half":"ಒಂದು ಡಯೋಡ್‌ನಿಂದ ಪ್ರತಿ AC ತರಂಗದ ಒಂದು ಅರ್ಧ ಮಾತ್ರ ಹೋಗುತ್ತದೆ: ಅರ್ಧ ತರಂಗ ಏಕಮುಖೀಕರಣ, ಚಕ್ರಕ್ಕೆ ಒಂದು ಸ್ಪಂದನ, ಸರಾಸರಿ ಸುಮಾರು {avg} V.",
  "t2.full":"ಸೇತು AC ತರಂಗದ ಎರಡೂ ಅರ್ಧಗಳನ್ನು ಲೋಡ್ ಮೂಲಕ ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಕಳುಹಿಸುತ್ತದೆ: ಪೂರ್ಣ ತರಂಗ ಏಕಮುಖೀಕರಣ, ಚಕ್ರಕ್ಕೆ ಎರಡು ಸ್ಪಂದನಗಳು, ಸರಾಸರಿ ಸುಮಾರು {avg} V.",
  "t2.dc":"DC ಯಲ್ಲಿ ಡಯೋಡ್ ಏಕಮುಖ ಕವಾಟ: ಪ್ರವಾಹ ಆನೋಡ್ (+) ನಿಂದ ಕ್ಯಾಥೋಡ್ (−) ಕಡೆಗೆ ಮಾತ್ರ. ಈಗ ಹೊರಹರಿವು {avg} V.",
  "t2.dcb":"ಬ್ಯಾಟರಿಯನ್ನು ಯಾವ ಕಡೆ ಜೋಡಿಸಿದರೂ ಸೇತು ಲೋಡ್‌ಗೆ ಸರಿಯಾದ ಧ್ರುವತೆ ಕೊಡುತ್ತದೆ. ಈಗ ಹೊರಹರಿವು {avg} V.",
  "t3":"ಕೇಳಿ: ಒಂದು ಡಯೋಡ್ {d1} V ಮಾತ್ರ ಬಳಸುವಾಗ ಸೇತು {d2} V ಏಕೆ ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ? (ಸೇತುವಿನಲ್ಲಿ ಪ್ರತಿ ಅರ್ಧ ಚಕ್ರದಲ್ಲಿ ಪ್ರವಾಹ ಎರಡು ಡಯೋಡ್‌ಗಳ ಮೂಲಕ ಹೋಗುತ್ತದೆ.)",
  "t4.charger":"ಅಡಾಪ್ಟರ್ ಮೊದಲು ವೋಲ್ಟೇಜ್ ಇಳಿಸುತ್ತದೆ, ನಂತರ ನಾಲ್ಕು ಡಯೋಡ್‌ಗಳ ಸೇತು ಅದನ್ನು ಏಕಮುಖೀಕರಿಸುತ್ತದೆ ಮತ್ತು ಒಂದು ಕೆಪಾಸಿಟರ್ ಸ್ಪಂದನಗಳನ್ನು ನಯಗೊಳಿಸಿ ಫೋನಿಗೆ ಸ್ಥಿರ DC ಕೊಡುತ್ತದೆ.",
  "t4.led":"LED ಎಂದರೆ ಹೊಳೆಯುವ ಡಯೋಡ್. ಸರಿಯಾದ ದಿಕ್ಕಿನಲ್ಲಿ ಜೋಡಿಸಿದಾಗ ಮಾತ್ರ ಬೆಳಗುತ್ತದೆ; ಪ್ರವಾಹ ಮಿತಿಗೊಳಿಸಲು ಅದಕ್ಕೆ ಯಾವಾಗಲೂ ಸರಣಿಯಲ್ಲಿ ಒಂದು ರೋಧಕ ಬೇಕು.",
  "t4.solar":"ಹಗಲಿನಲ್ಲಿ ಫಲಕ ಡಯೋಡ್ ಮೂಲಕ ಬ್ಯಾಟರಿಯನ್ನು ಚಾರ್ಜ್ ಮಾಡುತ್ತದೆ. ರಾತ್ರಿ ಫಲಕದ ವೋಲ್ಟೇಜ್ ಇಳಿಯುತ್ತದೆ; ಬ್ಯಾಟರಿ ಫಲಕದ ಮೂಲಕ ಖಾಲಿಯಾಗದಂತೆ ಡಯೋಡ್ ತಡೆಯುತ್ತದೆ.",
  "t4.torch":"ಕೋಶಗಳನ್ನು ತಲೆಕೆಳಗಾಗಿ ಹಾಕಿದರೆ LED ಟಾರ್ಚ್ ಬೆಳಗುವುದಿಲ್ಲ: LED ಹಿಮ್ಮುಖ ಬಯಾಸ್‌ನಲ್ಲಿರುತ್ತದೆ. ತಲೆಕೆಳಗಾದ ಬ್ಯಾಟರಿ ಹಾನಿ ಮಾಡದಂತೆ ಅನೇಕ ಉಪಕರಣಗಳಲ್ಲಿ ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಡಯೋಡ್ ಇಡುತ್ತಾರೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {V} V {src} ಸರಬರಾಜು, {n}, ಪ್ರತಿಯೊಂದರಲ್ಲೂ {Vf} V ಕುಸಿತ ({pol}), ಲೋಡ್ {R} Ω. ಹೊರಹರಿವಿನ ವೋಲ್ಟೇಜ್ ಮತ್ತು ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಡಯೋಡ್ ಹಿಮ್ಮುಖ ಬಯಾಸ್‌ನಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ತಡೆಯುತ್ತದೆ",
  "q2":"ಒಂದು ಅರ್ಧ ತರಂಗ ರೆಕ್ಟಿಫೈಯರ್‌ನಲ್ಲಿ ಒಂದು ಸಿಲಿಕಾನ್ ಡಯೋಡ್ (ಕುಸಿತ 0.7 V) ಇದೆ. AC ಒಳಹರಿವಿನ ಗರಿಷ್ಠ {V} V. ಹೊರಹರಿವಿನ ಗರಿಷ್ಠ ವೋಲ್ಟೇಜ್ ಎಷ್ಟು?",
  "q3":"{Vf} V ಕುಸಿತದ LED ಅನ್ನು {V} V ಬ್ಯಾಟರಿಯಿಂದ {I} mA ನಲ್ಲಿ ನಡೆಸಬೇಕು. ಸರಣಿಯಲ್ಲಿ ಎಷ್ಟು ರೋಧಕ ಬೇಕು?",
  "q4":"ಒಂದು ಸೇತು ರೆಕ್ಟಿಫೈಯರ್‌ಗೆ (ಸಿಲಿಕಾನ್ ಡಯೋಡ್‌ಗಳು, ಪ್ರತಿಯೊಂದೂ 0.7 V) 50 Hz ನಲ್ಲಿ {V} V ಗರಿಷ್ಠ AC ಕೊಡಲಾಗಿದೆ. ಹೊರಹರಿವಿನ ಗರಿಷ್ಠ ಮತ್ತು ಸೆಕೆಂಡಿಗೆ ಸ್ಪಂದನಗಳ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಎರಡು ಸ್ಪಂದನಗಳು: 2 × 50 = 100",
  "a4":"Vₒᵤₜ = {V} V; ಸೆಕೆಂಡಿಗೆ 100 ಸ್ಪಂದನಗಳು",
  "und.rev":"ತಲೆಕೆಳಗು","und.fwd":"ಸರಿಯಾದ ದಿಕ್ಕು","und.R":"R = {R} Ω",
  "c.on":"ವಹಿಸುತ್ತಿದೆ","c.off":"ತಡೆಯಲಾಗಿದೆ","c.in":"ಒಳಹರಿವು","c.out":"ಹೊರಹರಿವು","c.half":"ಅರ್ಧ ತರಂಗ","c.full":"ಪೂರ್ಣ ತರಂಗ","c.bridge":"ಸೇತು",
  "ex.lab":"🔬 ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಡಯೋಡ್‌ನ I–V ವಕ್ರ ಅಳೆಯುವುದು",
  "src.iv":"ನೇರ ವಿದ್ಯುತ್ ಪರೀಕ್ಷೆ: I–V ಲಕ್ಷಣ",
  "und.iv":"I–V ಲಕ್ಷಣ",
  "t2.ivf":"ಮುಮ್ಮುಖ ಒಲವು: I–V ವಕ್ರದಲ್ಲಿ ವೋಲ್ಟೇಜ್ ಮೊಣಕಾಲು ದಾಟುವವರೆಗೆ ಬಹುತೇಕ ಪ್ರವಾಹವಿಲ್ಲ, ಸುಮಾರು Vf = {Vf} V (ಸಿಲಿಕಾನ್ 0.7 V, ಜರ್ಮೇನಿಯಮ್ 0.3 V). ಮೊಣಕಾಲಿನ ನಂತರ ಪ್ರವಾಹ ವೇಗವಾಗಿ ಏರುತ್ತದೆ, ಆದ್ದರಿಂದ ರೋಧ R ಅದನ್ನು ಮಿತಿಗೊಳಿಸಬೇಕು.",
  "t2.ivr":"ಹಿಮ್ಮುಖ ಒಲವು ({V} V ತಿರುಗುಮುರುಗಾಗಿ): ಕ್ಷಯಿಸುವಿಕೆ ಪದರ ಅಗಲವಾಗಿ ಅತಿ ಸಣ್ಣ ಸೋರಿಕೆ ಪ್ರವಾಹ (ಮೈಕ್ರೋಆಂಪಿಯರ್) ಮಾತ್ರ ಹರಿಯುತ್ತದೆ. ದೊಡ್ಡ ಭಂಜನ ವೋಲ್ಟೇಜ್‌ನಲ್ಲಿ ಮಾತ್ರ ಪ್ರವಾಹ ಒಮ್ಮೆಲೇ ಏರುತ್ತದೆ; ಜೀನರ್ ಡಯೋಡ್ ಅಲ್ಲೇ ಕೆಲಸ ಮಾಡಲು ತಯಾರಾಗಿದೆ.",
  "t4.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬ್ಯಾಟರಿ ವೋಲ್ಟೇಜ್ ಹಂತ ಹಂತವಾಗಿ ಹೆಚ್ಚಿಸಿ, ಎರಡು ಮಾಪಕಗಳಲ್ಲಿ ಡಯೋಡ್‌ನ ವೋಲ್ಟೇಜ್ ಮತ್ತು ಪ್ರವಾಹ ಓದಿ, I ವಿರುದ್ಧ V ನಕ್ಷೆ ಬರೆಯಿರಿ. ಪ್ರವಾಹ ಸುರಕ್ಷಿತವಾಗಿರಲು ಸರಣಿಯಲ್ಲಿ ರೋಧ ಇಡಿ.",
  "t5":"ವಿಶೇಷ ಡಯೋಡ್‌ಗಳು: ಎಲ್ಇಡಿ ಮುಮ್ಮುಖ ಒಲವಿನಲ್ಲಿ ಬೆಳಕು ನೀಡುತ್ತದೆ; ದ್ಯುತಿ ಡಯೋಡ್ ಹಿಮ್ಮುಖ ಒಲವಿನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಅದರ ಸಣ್ಣ ಪ್ರವಾಹ ಬೀಳುವ ಬೆಳಕಿಗೆ ಅನುಪಾತದಲ್ಲಿ ಹೆಚ್ಚುತ್ತದೆ (ಟಿವಿ ರಿಮೋಟ್ ಗ್ರಾಹಕಗಳು, ಬೆಳಕಿನ ಮಾಪಕಗಳು); ಸೌರ ಕೋಶ ಬ್ಯಾಟರಿ ಇಲ್ಲದೆ ಬೆಳಕನ್ನು ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲವಾಗಿ ಬದಲಿಸುತ್ತದೆ; ಜೀನರ್ ಡಯೋಡ್ ಹಿಮ್ಮುಖ ಭಂಜನದಲ್ಲಿ ಸ್ಥಿರ ವೋಲ್ಟೇಜ್ ಇಡುತ್ತದೆ.",
  "q5":"ಹಿಮ್ಮುಖ ಒಲವಿನ ದ್ಯುತಿ ಡಯೋಡ್‌ನ ಸ್ಪಂದನಶೀಲತೆ {k} A/W. ಅದರ ಮೇಲೆ {P} µW ಸಾಮರ್ಥ್ಯದ ಬೆಳಕು ಬೀಳುತ್ತದೆ. ದ್ಯುತಿ ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ಹಿಮ್ಮುಖ ಒಲವಿನಲ್ಲಿ ದ್ಯುತಿ ಪ್ರವಾಹ ಬೆಳಕಿನ ಸಾಮರ್ಥ್ಯಕ್ಕೆ ಅನುಪಾತ",
  "q6":"V_Z = {Z} V ಇರುವ ಜೀನರ್ ಡಯೋಡ್ ಅನ್ನು {V} V ಪೂರೈಕೆಯಲ್ಲಿ {R} Ω ಸರಣಿ ರೋಧದೊಂದಿಗೆ ವೋಲ್ಟೇಜ್ ನಿಯಂತ್ರಕವಾಗಿ ಬಳಸಲಾಗಿದೆ (ಹೊರೆ ಇಲ್ಲ). ಹೊರಹರಿವಿನ ವೋಲ್ಟೇಜ್ ಮತ್ತು ರೋಧದ ಮೂಲಕ ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6":"ಜೀನರ್ ಹೊರಹರಿವನ್ನು V_Z ನಲ್ಲಿ ಇಡುತ್ತದೆ; ಉಳಿದ ವೋಲ್ಟೇಜ್ R ಮೇಲೆ ಇರುತ್ತದೆ",
  "c.knee":"ಮೊಣಕಾಲು",
  "c.fb":"ಮುಮ್ಮುಖ ಒಲವು",
  "c.rb":"ಹಿಮ್ಮುಖ ಒಲವು",
  "c.leak":"ಅತಿ ಸಣ್ಣ ಪ್ರವಾಹ"
 }
},
kw:{
  en:{iv:["i-v","i–v","v-i","characteristic"],law:["photodiode","diode characteristic","diode","rectifier","rectification","half wave","full wave","half-wave","full-wave","forward bias","reverse bias","p-n junction","one-way valve"],
    ex:{lab:["i-v curve","i–v curve","characteristic curve","school lab"],charger:["charger","adapter","adaptor","bridge rectifier"],led:["led","light-emitting","light emitting"],solar:["solar panel","rooftop solar","blocking diode"],torch:["torch","flashlight","backwards","reversed battery"]},
    param:{V:["voltage"],R:["resistance"]},db:["diode","rectifier","rectification","half wave","full wave","forward bias","reverse bias","p-n junction"],
    acw:[" ac ","mains","alternating"],dcw:[" dc ","battery","cells","solar panel"],bridge:["bridge","full wave","full-wave","four diodes","4 diodes"],half:["half wave","half-wave","single diode","one diode"],
    rev:["reverse","reversed","backwards","wrong way","upside down"],fwd:["forward bias","right way","correct way"],drop:["drop","forward voltage"]},
  es:{iv:["i-v","i–v","característica"],law:["fotodiodo","característica del diodo","diodo","rectificador","rectificación","media onda","onda completa","polarización directa","polarización inversa"],
    ex:{lab:["curva i-v","curva característica","laboratorio"],charger:["cargador","adaptador","puente"],led:["led"],solar:["panel solar","placa solar"],torch:["linterna","al revés"]},
    param:{V:["voltaje","tensión"],R:["resistencia"]},db:["diodo","rectificador","rectificación","media onda","onda completa","polarización inversa"],
    acw:["alterna"],dcw:["continua","pila","batería"],bridge:["puente","onda completa","cuatro diodos"],half:["media onda","un diodo"],rev:["al revés","invertid","inversa"],fwd:["directa"],drop:["caída"]},
  hi:{iv:["i-v","i–v","अभिलक्षण"],law:["फोटोडायोड","डायोड अभिलक्षण","डायोड","दिष्टकारी","दिष्टकरण","अर्ध-तरंग","अर्ध तरंग","पूर्ण-तरंग","पूर्ण तरंग","अग्रदिशिक","पश्चदिशिक"],
    ex:{lab:["अभिलक्षण","प्रयोगशाला"],charger:["चार्जर","अडैप्टर","सेतु"],led:["एलईडी","led"],solar:["सौर पैनल","सोलर"],torch:["टॉर्च","बैटरी उल्टी","उल्टी बैटरी"]},
    param:{V:["वोल्टता","वोल्टेज"],R:["प्रतिरोध"]},db:["डायोड","दिष्टकारी","दिष्टकरण","अर्ध-तरंग","अर्ध तरंग","पूर्ण-तरंग","पूर्ण तरंग"],
    acw:["प्रत्यावर्ती"],dcw:["बैटरी","सेल"],bridge:["सेतु","पूर्ण तरंग","पूर्ण-तरंग"],half:["अर्ध तरंग","अर्ध-तरंग","एक डायोड"],rev:["उल्टा","उल्टी","उलटा","पश्चदिशिक"],fwd:["अग्रदिशिक","सीधा"],drop:["पात"]},
  te:{iv:["i-v","i–v","లాక్షణిక"],law:["ఫోటోడయోడ్","డయోడ్ లాక్షణిక","డయోడ్","ఏకదిశకారి","ఏకదిశీకరణ","రెక్టిఫై","అర్ధ తరంగ","పూర్ణ తరంగ","పురోబయాస్","తిరోబయాస్"],
    ex:{lab:["లాక్షణిక","ప్రయోగశాల"],charger:["ఛార్జర్","అడాప్టర్","బ్రిడ్జ్"],led:["ఎల్ఈడీ","led"],solar:["సోలార్","సౌర ఫలక"],torch:["టార్చ్","తిరగేసి"]},
    param:{V:["వోల్టేజి","వోల్టేజ్"],R:["నిరోధం"]},db:["డయోడ్","ఏకదిశకారి","ఏకదిశీకరణ","రెక్టిఫై","అర్ధ తరంగ","పూర్ణ తరంగ"],
    acw:["ఏకాంతర"],dcw:["బ్యాటరీ","ఘటం"],bridge:["బ్రిడ్జ్","పూర్ణ తరంగ"],half:["అర్ధ తరంగ","ఒక డయోడ్"],rev:["తిరగేసి","తిరగబడ","తిరోబయాస్"],fwd:["పురోబయాస్"],drop:["పతనం"]},
  ta:{iv:["i-v","i–v","சிறப்பியல்பு"],law:["ஒளி டையோடு","டையோடு சிறப்பியல்பு","டையோடு","திருத்தி","திருத்துதல்","அரை அலை","முழு அலை","முன்னோக்குச் சார்பு","பின்னோக்குச் சார்பு"],
    ex:{lab:["சிறப்பியல்பு","ஆய்வக"],charger:["சார்ஜர்","அடாப்டர்","பாலம்","பாலத்"],led:["எல்இடி","led"],solar:["சூரியத் தகடு","சோலார்"],torch:["டார்ச்","தலைகீழ"]},
    param:{V:["மின்னழுத்த"],R:["மின்தடை"]},db:["டையோடு","திருத்தி","திருத்துதல்","அரை அலை","முழு அலை"],
    acw:["மாறுதிசை"],dcw:["மின்கல","பேட்டரி"],bridge:["பாலம்","பாலத்","முழு அலை"],half:["அரை அலை","ஒரு டையோடு"],rev:["தலைகீழ","பின்னோக்கு"],fwd:["முன்னோக்கு"],drop:["வீழ்ச்சி"]},
  kn:{iv:["i-v","i–v","ಲಕ್ಷಣ"],law:["ದ್ಯುತಿ ಡಯೋಡ್","ಡಯೋಡ್ ಲಕ್ಷಣ","ಡಯೋಡ್","ರೆಕ್ಟಿಫೈಯರ್","ಏಕಮುಖೀಕರಣ","ಅರ್ಧ ತರಂಗ","ಪೂರ್ಣ ತರಂಗ","ಮುಮ್ಮುಖ ಬಯಾಸ್","ಹಿಮ್ಮುಖ ಬಯಾಸ್"],
    ex:{lab:["ಲಕ್ಷಣ ವಕ್ರ","ಪ್ರಯೋಗಾಲಯ"],charger:["ಚಾರ್ಜರ್","ಅಡಾಪ್ಟರ್","ಸೇತು"],led:["ಎಲ್ಇಡಿ","led"],solar:["ಸೋಲಾರ್","ಸೌರ ಫಲಕ"],torch:["ಟಾರ್ಚ್","ತಲೆಕೆಳಗಾ"]},
    param:{V:["ವೋಲ್ಟೇಜ್"],R:["ರೋಧ"]},db:["ಡಯೋಡ್","ರೆಕ್ಟಿಫೈಯರ್","ಏಕಮುಖೀಕರಣ","ಅರ್ಧ ತರಂಗ","ಪೂರ್ಣ ತರಂಗ"],
    acw:["ಪರ್ಯಾಯ"],dcw:["ಬ್ಯಾಟರಿ","ಕೋಶ"],bridge:["ಸೇತು","ಪೂರ್ಣ ತರಂಗ"],half:["ಅರ್ಧ ತರಂಗ","ಒಂದು ಡಯೋಡ್"],rev:["ತಲೆಕೆಳಗ","ಹಿಮ್ಮುಖ"],fwd:["ಮುಮ್ಮುಖ"],drop:["ಕುಸಿತ"]}
}
});
})(window.TB);
