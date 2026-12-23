// Kirchhoff's Laws & Wheatstone Bridge — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='kirchhoff', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const GR=50, IDS=['car','torch','strain','lab'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'car';
const isBridge=ex=>!!(ex&&ex.bridge);
const fA=i=>{ const a=Math.abs(i); return !isFinite(i)?'—':a>=1?fmt(i,2)+' A':a>=1e-3?fmt(i*1000,1)+' mA':fmt(i*1e6,1)+' µA'; };
const fVv=v=>{ const a=Math.abs(v); return !isFinite(v)?'—':a>=1?fmt(v,3)+' V':fmt(v*1000,2)+' mV'; };
// a resistor drawn as a box on the wire from (x1,y1) to (x2,y2)
function res(c,x1,y1,x2,y2,col){ const a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x2-x1,y2-y1), mx=(x1+x2)/2, my=(y1+y2)/2;
  c.save(); c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  c.translate(mx,my); c.rotate(a); c.fillStyle=col||'#8d6e63'; c.fillRect(-Math.min(30,L/3),-9,2*Math.min(30,L/3),18); c.strokeRect(-Math.min(30,L/3),-9,2*Math.min(30,L/3),18); c.restore(); }
// a cell: long + plate and short − plate across a vertical wire at (x,y)
function cell(c,x,y,up){ c.save(); c.fillStyle=THEME.sky; c.fillRect(x-24,y-10,48,20); c.strokeStyle=THEME.ink; c.lineWidth=4;
  const s=up?1:-1; c.beginPath(); c.moveTo(x-22,y-6*s); c.lineTo(x+22,y-6*s); c.stroke(); c.lineWidth=7; c.beginPath(); c.moveTo(x-11,y+6*s); c.lineTo(x+11,y+6*s); c.stroke(); c.restore(); }
// dots moving along a polyline at a speed that grows with |I| (direction = sign of I)
function flow(c,pts,I,t,done){ if(!isFinite(I)||Math.abs(I)<1e-7) return; let L=0; const seg=[]; for(let i=1;i<pts.length;i++){ const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); seg.push(d); L+=d; }
  const sp=clamp(30+25*Math.log10(Math.abs(I)*1e4+1),20,140)*(I>0?1:-1), off=done?0:t*sp; c.fillStyle=THEME.gold;
  for(let k=0;k<L;k+=34){ let s=((k+off)%L+L)%L, i=0; while(i<seg.length-1&&s>seg[i]){ s-=seg[i]; i++; } const f=seg[i]?s/seg[i]:0, a=pts[i], b=pts[i+1];
    c.beginPath(); c.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,4,0,7); c.fill(); } }
TB.topic({
id:ID, subj:'phy', ord:13.8, short:"ΣI = 0 · ΣV = 0",
hint:[],
route:[{kw:'kb', s:30}],   // Kirchhoff / bridge words beat Ohm's Law, Series & Parallel, Current & Charge (car battery) and Power
formula:'ΣI = 0 (junction) · ΣE = ΣIR (loop) · P/Q = R/X',
params:{ E1:{l:'p.E1',u:'V',min:0,max:30,step:0.1,kind:'volt'}, E2:{l:'p.E2',u:'V',min:0,max:30,step:0.1,kind:'volt'},
         R1:{l:'p.R1',u:'Ω',min:0.01,max:1000,step:0.01,kind:'ohm'}, R2:{l:'p.R2',u:'Ω',min:0.01,max:1000,step:0.01,kind:'ohm'},
         R3:{l:'p.R3',u:'Ω',min:0.01,max:1000,step:0.01,kind:'ohm'}, R4:{l:'p.R4',u:'Ω',min:0.01,max:1000,step:0.01,kind:'ohm'} },
examples:[
  {id:'car',set:{E1:14.4,E2:12.6,R1:0.1,R2:0.05,R3:2,R4:100}},
  {id:'torch',set:{E1:1.5,E2:1.2,R1:0.2,R2:0.8,R3:3,R4:100}},
  {id:'strain',set:{E1:5,E2:0,R1:120,R2:120,R3:120,R4:120.5},bridge:true},
  {id:'lab',set:{E1:2,E2:0,R1:10,R2:10,R3:4,R4:5},bridge:true}
],
calc(p){ const R1=Math.max(p.R1,1e-3), R2=Math.max(p.R2,1e-3), R3=Math.max(p.R3,1e-3), R4=Math.max(p.R4,1e-3), E1=+p.E1||0, E2=+p.E2||0;
  // two sources with series resistors feeding a load in parallel (node voltage V across the load)
  const V=(E1/R1+E2/R2)/(1/R1+1/R2+1/R3), I1=(E1-V)/R1, I2=(E2-V)/R2, I3=V/R3;
  // Wheatstone bridge: P = R1 (A–B), Q = R2 (B–C), R = R3 (A–D), X = R4 (D–C), galvanometer 50 Ω between B and D
  const VB=E1*R2/(R1+R2), VD=E1*R4/(R3+R4), Vbd=VB-VD, Rth=R1*R2/(R1+R2)+R3*R4/(R3+R4), Ig=Vbd/(Rth+GR), Xb=R3*R2/R1, Is=E1/(R1+R2)+E1/(R3+R4);
  return {V,I1,I2,I3,P3:I3*I3*R3,VB,VD,Vbd,Ig,Xb,Is,IP:E1/(R1+R2),IR:E1/(R3+R4),bal:Math.abs(R4-Xb)<=Xb*0.002}; },
vals(p,r,ex){ if(isBridge(ex)) return [[tx('v.Vbd'),fVv(r.Vbd)],[tx('v.Ig'),fA(r.Ig)],[tx('v.Xb'),fmt(r.Xb,2)+' Ω'],[tx('v.bal'),tx(r.bal?'c.yes':'c.no')],[tx('v.Is'),fA(r.Is)]];
  return [[tx('v.I1'),fA(r.I1)],[tx('v.I2'),fA(r.I2)+(r.I2<0?' · '+tx('c.chg'):'')],[tx('v.I3'),fA(r.I3)],[tx('v.V'),fVv(r.V)],[tx('v.P3'),fmt(r.P3,2)+' W']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], eq=(x,v)=>Math.abs(x-parseFloat(String(v).replace(/,/g,'')))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', m=s=>String(s).replace(/-/g,'−'), f3=x=>m(fmt(x,3)), f2=x=>fmt(x,2), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and units are filled in with {placeholders}.
  if(isBridge(ex)){ const E=fmt(p.E1,1), P=f2(p.R1), Q=f2(p.R2), R=f2(p.R3), X=f2(p.R4), v={E,P,Q,R,X};
    out.push(S(id==='strain'?'bStrain':'bLab',v));
    out.push(S('bRules'));
    if(p.E1===0) out.push(S('bZero'));
    else out.push(S(/m|µ/.test(fVv(r.Vbd)+fA(r.Ig))?'bVoltU':'bVolt',Object.assign({eB:eq(p.E1*p.R2/(p.R1+p.R2),fVv(r.VB)),VB:fVv(r.VB),eD:eq(p.E1*p.R4/(p.R3+p.R4),fVv(r.VD)),VD:fVv(r.VD),dV:m(fVv(r.Vbd)),Ig:m(fA(r.Ig))},v)));
    out.push(r.bal?S('bal'):S('unbal',Object.assign({e:Math.abs(p.R3*p.R2/p.R1-+f2(r.Xb).replace(/,/g,''))<1e-9?'=':'≈',Xb:f2(r.Xb)},v))
      +(id==='strain'?' '+S('amp'):''));
    out.push(S('tryB'));
    return out; }
  const E1=fmt(p.E1,1), E2=fmt(p.E2,1), R1=f2(p.R1), R2=f2(p.R2), R3=f2(p.R3), V=f3(r.V), car=id==='car', v={E1,E2,R1,R2,R3,V,I1:f3(r.I1),I2:f3(r.I2),I3:f3(r.I3)};
  out.push(S(car?'car':'torch',v));
  out.push(S('rules'));
  if(p.E1===0&&p.E2===0){ out.push(S('zero')); }
  else { out.push(S(car?'solveCar':'solveTorch',v));
    out.push(S('junc',v)+' '+S(r.I2<-1e-6?(car?'chgCar':'chgTorch'):r.I1<-1e-6?'back1':'both')); }
  if(car) out.push(S('carSafe'));
  out.push(S(r.I2<0?'tryUp':'tryDown'));
  return out; },
talk(p,r,ex){ const id=idOf(ex);
  if(isBridge(ex)) return [tx('t1b',{Ig:fA(r.Ig),V:fVv(r.Vbd)}), tx('t2b',{pq:fmt(p.R1/p.R2,3),rx:fmt(p.R3/p.R4,3),X:fmt(r.Xb,2)}), tx('t3b'), tx('t4.'+id,{V:fVv(r.Vbd),X:fmt(r.Xb,2)})];
  return [tx('t1',{I1:fmt(r.I1,3),I2:fmt(r.I2,3),I3:fmt(r.I3,3)}), tx('t2',{E1:fmt(p.E1,2),a:fmt(r.I1*p.R1,3),b:fmt(r.I3*p.R3,3)}), tx('t3'), tx('t4.'+id,{I2:fA(Math.abs(r.I2)),I3:fA(r.I3)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink;
  sky(c,W,H);
  if(!isBridge(ex)){
    // three branches between a top and a bottom wire: source 1 | load | source 2
    const yT=130, yB=420, xs=[120,320,520];
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(xs[0],yT); c.lineTo(xs[2],yT); c.moveTo(xs[0],yB); c.lineTo(xs[2],yB); c.stroke();
    [0,2].forEach(k=>{ const x=xs[k]; c.beginPath(); c.moveTo(x,yT); c.lineTo(x,yB); c.stroke(); res(c,x,yT+20,x,yT+120,'#a1887f'); cell(c,x,yT+200,true); });
    c.beginPath(); c.moveTo(xs[1],yT); c.lineTo(xs[1],yB); c.stroke();
    // the load: headlamps (car) or a torch bulb, glowing with the power it takes
    const glow=clamp(r.P3/(id==='car'?60:1),0,1), bx=xs[1], by=(yT+yB)/2;
    c.fillStyle=`rgba(255,213,79,${0.15+0.85*glow})`; c.beginPath(); c.arc(bx,by,28,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
    c.beginPath(); c.moveTo(bx-14,by-14); c.lineTo(bx+14,by+14); c.moveTo(bx+14,by-14); c.lineTo(bx-14,by+14); c.stroke();
    flow(c,[[xs[0],yB],[xs[0],yT],[xs[1]-2,yT]],r.I1,t,done); flow(c,[[xs[2],yB],[xs[2],yT],[xs[1]+2,yT]],r.I2,t,done); flow(c,[[xs[1],yT],[xs[1],yB]],r.I3,t,done);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(xs[1],yT,8,0,7); c.fill();
    label(c,'E₁ = '+fmt(p.E1,1)+' V',xs[0],yT+245,THEME.ink,14); label(c,'E₂ = '+fmt(p.E2,1)+' V',xs[2],yT+245,THEME.ink,14);
    label(c,'R₁ = '+fmt(p.R1,2)+' Ω',xs[0]+22,yT+70,THEME.muted,13,'left'); label(c,'R₂ = '+fmt(p.R2,2)+' Ω',xs[2]+22,yT+70,THEME.muted,13,'left'); label(c,'R₃ = '+fmt(p.R3,2)+' Ω',bx,by+48,THEME.muted,13);
    label(c,'I₁ = '+fA(r.I1),xs[0],yT-26,THEME.vel,14); label(c,'I₂ = '+fA(r.I2),xs[2],yT-26,r.I2<0?THEME.force:THEME.vel,14); label(c,'I₃ = '+fA(r.I3),xs[1],yB+28,THEME.vel,14);
    label(c,tx('c.s1.'+id),xs[0],yB+62,THEME.muted,13); label(c,tx('c.s2.'+id),xs[2],yB+62,THEME.muted,13);
    // the two rules with the live numbers
    const gx=640, gy=170; c.fillStyle=THEME.panel; rr(c,gx-20,gy-40,320,250,12); c.fill();
    label(c,tx('c.junc'),gx,gy-12,THEME.gold,13,'left');
    label(c,'I₁ + I₂ = I₃',gx,gy+20,ink,15,'left'); label(c,fmt(r.I1,3)+' + ('+fmt(r.I2,3)+') = '+fmt(r.I3,3)+' A',gx,gy+50,THEME.vel,14,'left');
    label(c,tx('c.loop'),gx,gy+95,THEME.gold,13,'left');
    label(c,'E₁ = I₁R₁ + I₃R₃',gx,gy+127,ink,15,'left'); label(c,fmt(p.E1,2)+' = '+fmt(r.I1*p.R1,3)+' + '+fmt(r.I3*p.R3,3)+' V',gx,gy+157,THEME.vel,14,'left');
    label(c,tx('c.ex.'+id),320,40,ink,15);
  } else {
    // Wheatstone bridge: A top, B left, D right, C bottom; galvanometer between B and D
    const A=[330,110], B=[180,270], D=[480,270], C=[330,430];
    if(id==='lab'){ c.fillStyle='rgba(161,136,127,0.35)'; rr(c,50,80,560,400,14); c.fill(); }
    res(c,A[0],A[1],B[0],B[1],'#a1887f'); res(c,B[0],B[1],C[0],C[1],'#a1887f'); res(c,A[0],A[1],D[0],D[1],'#a1887f'); res(c,D[0],D[1],C[0],C[1],id==='strain'?'#26a69a':'#ef6c00');
    c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(A[0],A[1]); c.lineTo(A[0],70); c.lineTo(70,70); c.lineTo(70,470); c.lineTo(C[0],470); c.lineTo(C[0],C[1]); c.moveTo(B[0],B[1]); c.lineTo(D[0],D[1]); c.stroke();
    cell(c,70,270,true);
    flow(c,[[A[0],A[1]],[B[0],B[1]],[C[0],C[1]]],r.IP,t,done); flow(c,[[A[0],A[1]],[D[0],D[1]],[C[0],C[1]]],r.IR,t,done);
    // galvanometer with a needle that swings with Ig
    const gx=330, gy=270, ang=clamp(r.Ig/2e-3,-1,1)*1.1*(done?1:clamp(t/0.8,0,1))+(done?0:0.03*Math.sin(t*9)*(Math.abs(r.Ig)>1e-7?1:0));
    c.fillStyle=THEME.panel; c.beginPath(); c.arc(gx,gy,34,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
    c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(gx,gy+16); c.lineTo(gx+26*Math.sin(ang),gy+16-26*Math.cos(ang)); c.stroke();
    label(c,'G',gx,gy+46,THEME.muted,12);
    [[A,'A',0,-20],[B,'B',-22,0],[D,'D',22,0],[C,'C',0,22]].forEach(([P,n,dx,dy])=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(P[0],P[1],6,0,7); c.fill(); label(c,n,P[0]+dx,P[1]+dy,THEME.gold,13); });
    label(c,'P = '+fmt(p.R1,2)+' Ω',(A[0]+B[0])/2-58,(A[1]+B[1])/2-6,ink,13); label(c,'Q = '+fmt(p.R2,2)+' Ω',(B[0]+C[0])/2-58,(B[1]+C[1])/2+6,ink,13);
    label(c,'R = '+fmt(p.R3,2)+' Ω',(A[0]+D[0])/2+58,(A[1]+D[1])/2-6,ink,13); label(c,'X = '+fmt(p.R4,2)+' Ω',(D[0]+C[0])/2+58,(D[1]+C[1])/2+6,ink,13);
    label(c,'E = '+fmt(p.E1,1)+' V',70,300,ink,13);
    const px=650, py=170; c.fillStyle=THEME.panel; rr(c,px-20,py-40,300,250,12); c.fill();
    label(c,tx('c.bal'),px,py-12,THEME.gold,13,'left');
    label(c,'P ÷ Q = '+fmt(p.R1/p.R2,3),px,py+22,ink,15,'left'); label(c,'R ÷ X = '+fmt(p.R3/p.R4,3),px,py+52,ink,15,'left');
    label(c,'V_BD = '+fVv(r.Vbd),px,py+96,THEME.vel,15,'left'); label(c,'I_g = '+fA(r.Ig),px,py+126,r.bal?THEME.good:THEME.force,15,'left');
    label(c,tx(r.bal?'c.yes':'c.no'),px,py+166,r.bal?THEME.good:THEME.force,13,'left');
    label(c,tx('c.ex.'+id),330,30,ink,15);
  }
  readout(c,isBridge(ex)?['P ÷ Q = R ÷ X','X = R × Q ÷ P = '+fmt(r.Xb,2)+' Ω']:['ΣI = 0','ΣE = ΣIR'],W-300,12);
},
problems(p,r,ex){
  const br=isBridge(ex);
  const cur=br?{from:true,q:tx('q1b',{P:fmt(p.R1,2),Q:fmt(p.R2,2),R:fmt(p.R3,2),E:fmt(p.E1,1),X:fmt(p.R4,2)}),steps:['X = R × Q ÷ P',`X = ${fmt(p.R3,2)} × ${fmt(p.R2,2)} ÷ ${fmt(p.R1,2)} = ${fmt(r.Xb,2)} Ω`,`V_BD = E × Q ÷ (P + Q) − E × X ÷ (R + X) = ${fmt(r.VB,4)} − ${fmt(r.VD,4)}`],ans:'X = '+fmt(r.Xb,2)+' Ω · V_BD = '+fVv(r.Vbd)}
    :{from:true,q:tx('q1',{E1:fmt(p.E1,1),R1:fmt(p.R1,2),E2:fmt(p.E2,1),R2:fmt(p.R2,2),R3:fmt(p.R3,2)}),steps:['V = (E₁/R₁ + E₂/R₂) ÷ (1/R₁ + 1/R₂ + 1/R₃)',`V = ${fmt(r.V,3)} V`,`I₁ = (E₁ − V) ÷ R₁, I₂ = (E₂ − V) ÷ R₂, I₃ = V ÷ R₃`],ans:`I₁ = ${fA(r.I1)}, I₂ = ${fA(r.I2)}, I₃ = ${fA(r.I3)}`};
  const b2=pick([[10,20,15],[100,50,40],[5,10,8],[200,100,30]]);
  const q2={q:tx('q2',{P:b2[0],Q:b2[1],R:b2[2]}),steps:['P ÷ Q = R ÷ X',`X = ${b2[2]} × ${b2[1]} ÷ ${b2[0]}`],ans:'X = '+fmt(b2[2]*b2[1]/b2[0],2)+' Ω'};
  const Ec=pick([14,15,16]), Eb=12, rr3=pick([0.5,1,2]);
  const q3={q:tx('q3',{Ec,Eb,r:rr3}),steps:[tx('s3'),`I = (${Ec} − ${Eb}) ÷ ${rr3}`],ans:'I = '+fmt((Ec-Eb)/rr3,2)+' A'};
  const m4=pick([[4,40],[5,50],[10,25],[2,40],[6,60]]);
  const q4={q:tx('q4',{R:m4[0],l:m4[1]}),steps:['X ÷ R = (100 − l) ÷ l',`X = ${m4[0]} × ${100-m4[1]} ÷ ${m4[1]}`],ans:'X = '+fmt(m4[0]*(100-m4[1])/m4[1],2)+' Ω'};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const lt=/(?:^|[\s,(])([pqrsx])\s*=\s*(\d+(?:\.\d+)?)/g, map={p:'R1',q:'R2',r:'R3',x:'R4',s:'R4'}; let m, any=false;
  while((m=lt.exec(q))){ const v=+m[2]; nums.filter(n=>n.v===v).forEach(n=>n.kind='used'); setP(map[m[1]],v,m[1].toUpperCase()+' = '+fmt(v)+' Ω'); any=true; }
  const V=x.byKind('volt'); if(V[0]){ V[0].kind='used'; setP('E1',V[0].v*V[0].f); } if(V[1]){ V[1].kind='used'; setP('E2',V[1].v*V[1].f); }
  if(!any){ const O=x.byKind('ohm'); ['R1','R2','R3','R4'].forEach((k,i)=>{ if(O[i]){ O[i].kind='used'; setP(k,O[i].v*O[i].f); } }); }
},
tests:[
  ["en","Kirchhoff's laws: alternator at 14.4 V charging a car battery of 12.6 V","car",{"E1":14.4,"E2":12.6}],
  ["en","Kirchhoff junction rule for a torch with two cells in parallel, one old","torch",{"E1":1.5,"E2":1.2}],
  ["en","Wheatstone bridge with a strain gauge, 120 Ω arms, 5 V supply","strain",{"E1":5,"R1":120}],
  ["en","Wheatstone bridge in the school lab: P = 10, Q = 20, R = 15, X = 30","lab",{"R1":10,"R2":20,"R3":15,"R4":30}],
  ["es","leyes de Kirchhoff: batería del coche cargada por el alternador","car",{}],
  ["es","puente de Wheatstone en el laboratorio escolar","lab",{}],
  ["hi","किरचॉफ़ के नियम: टॉर्च में दो सेल समांतर में","torch",{}],
  ["te","వీట్‌స్టన్ వంతెనలో స్ట్రెయిన్ గేజ్","strain",{}],
  ["ta","கிர்ச்சாஃப் விதிகள்: கார் மின்கலம் மின்னேற்றம்","car",{}],
  ["kn","ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ವೀಟ್‌ಸ್ಟೋನ್ ಸೇತುವೆ","lab",{}]
],
i18n:{
 en:{
   "sw.bStrain":"A strain gauge (its resistance grows as its beam stretches) is arm X = {X} Ω of a bridge with P = {P}, Q = {Q}, R = {R} Ω (ohms: how much each slows the flow) on a {E} V supply (volts: the push).","sw.bLab":"A lab bridge: P = {P}, Q = {Q}, R = {R} Ω and unknown X = {X} Ω (ohms: how much each slows the flow) on a {E} V cell (volts: the push), with a current meter G across the middle.","sw.bRules":"<b>Kirchhoff's rules</b>: current into a joint = current out; round a loop, push gained = push used. A bridge has two paths side by side; G joins their middles, B and D.","sw.bZero":"With a 0 V supply nothing flows at all. The balance rule below does not depend on the supply voltage.","sw.bVolt":"B sits at {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D sits at {E} × {X} ÷ ({R} + {X}) {eD} {VD}. Difference: <b>{dV}</b>, so G reads {Ig}.","sw.bVoltU":"B sits at {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D sits at {E} × {X} ÷ ({R} + {X}) {eD} {VD}. Difference: <b>{dV}</b>, so G reads {Ig} (m = thousandths, µ = millionths).","sw.bal":"The bridge is <b>balanced</b>: P ÷ Q = R ÷ X, so B and D match and no current flows through G.","sw.unbal":"Not balanced. Balance needs X = R × Q ÷ P = {R} × {Q} ÷ {P} {e} <b>{Xb} Ω</b>; then G would read 0.","sw.amp":"Tiny stretches give this small output, which is amplified.","sw.tryB":"Try it: slide X until G reads zero and \"balanced\" appears.","sw.car":"A car's alternator ({E1} V, through {R1} Ω of wiring) and its battery ({E2} V, {R2} Ω inside) both feed the headlamps ({R3} Ω). V: volts, the push; Ω: ohms, how much it slows the flow.","sw.torch":"A torch has a new cell ({E1} V, {R1} Ω inside) and an old cell ({E2} V, {R2} Ω inside) side by side, lighting a {R3} Ω bulb. V: volts, the push; Ω: ohms, how much it slows the flow.","sw.rules":"<b>Kirchhoff's rules</b>: at a joint, current in = current out (like water where pipes split); round a loop, push gained = push used.","sw.zero":"Both pushes are 0, so no current flows anywhere.","sw.solveCar":"Solving both rules gives {V} V across the lamps. Then: lamps {V} ÷ {R3} ≈ <b>{I3} A</b> (amperes: the flow); source 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; source 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.solveTorch":"Solving both rules gives {V} V across the bulb. Then: bulb {V} ÷ {R3} ≈ <b>{I3} A</b> (amperes: the flow); source 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; source 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.junc":"Junction check: {I1} + ({I2}) ≈ {I3} A.","sw.chgCar":"The minus sign means current flows <b>into</b> the battery: it is being <b>charged</b>.","sw.chgTorch":"The minus sign means current flows <b>into</b> the old cell, wasting energy: replace both cells together.","sw.back1":"Here source 1 is the one being pushed backwards (charged).","sw.both":"Both sources help feed the load.","sw.carSafe":"A car battery can push hundreds of amperes: never touch both terminals with a metal tool.","sw.tryUp":"Try it: raise E₂ and watch I₂ turn from pink (being charged) to blue.","sw.tryDown":"Try it: lower E₂ and watch I₂ turn pink and negative.",
  "name":"Kirchhoff's Laws & Wheatstone Bridge",
  "fsub":"junction rule: the currents into a junction add up to the currents out; loop rule: round any closed loop the emfs equal the sum of the IR drops. A bridge is balanced, with no current in G, when P/Q = R/X",
  "idea":"Charge is never piled up at a junction and energy is never lost round a loop. These two rules solve any network of cells and resistors, and the Wheatstone bridge uses them to find an unknown resistance by making a current vanish.",
  "p.E1":"emf E₁ (bridge: supply E)","p.E2":"emf E₂","p.R1":"R₁ (bridge: P)","p.R2":"R₂ (bridge: Q)","p.R3":"R₃, the load (bridge: R)","p.R4":"bridge: unknown X",
  "ex.car":"🚗 Car battery being charged","ex.torch":"🔦 Torch with a new and an old cell","ex.strain":"🏗️ Strain-gauge bridge","ex.lab":"🧪 School lab bridge",
  "v.I1":"current from source 1, I₁","v.I2":"current from source 2, I₂","v.I3":"current in the load, I₃","v.V":"voltage across the load","v.P3":"power in the load",
  "v.Vbd":"bridge output V_BD","v.Ig":"galvanometer current I_g","v.Xb":"X for balance","v.bal":"is it balanced?","v.Is":"current from the supply",
  "c.chg":"it is being charged","c.yes":"balanced: no current in G","c.no":"not balanced","c.junc":"junction rule","c.loop":"loop rule","c.bal":"balance condition",
  "t1":"Junction rule at the top node: I₁ + I₂ = I₃, so {I1} + ({I2}) = {I3} A. A negative current just flows the other way.",
  "t2":"Loop rule round source 1 and the load: E₁ = I₁R₁ + I₃R₃, so {E1} = {a} + {b} V.",
  "t3":"Ask: what does a negative I₂ mean? (Current enters the + terminal of source 2: that cell or battery is being charged.)",
  "t4.car":"The alternator's higher emf drives {I2} back into the battery and charges it, while the headlamps take {I3}.",
  "t4.torch":"Mixing a new cell with an old one in parallel wastes energy: about {I2} can flow into the weak cell instead of the bulb. Replace both cells together.",
  "t1b":"The galvanometer reads {Ig}; the bridge output is V_BD = {V}.",
  "t2b":"The bridge is balanced when P/Q = R/X. Here P/Q = {pq} and R/X = {rx}; with these arms X would have to be {X} Ω.",
  "t3b":"Ask: why does the balance point not depend on the battery voltage or on the galvanometer? (At balance B and D are at the same potential.)",
  "t4.strain":"When the beam bends, the gauge stretches and its resistance rises by a tiny fraction; the bridge turns that into an output of {V} that can be amplified.",
  "t4.lab":"In the lab, students change R until the galvanometer reads zero, then X = R × Q ÷ P. With these arms balance needs X = {X} Ω.",
  "q1":"On the board: source 1 (E₁ = {E1} V, R₁ = {R1} Ω) and source 2 (E₂ = {E2} V, R₂ = {R2} Ω) both feed a load R₃ = {R3} Ω. Find I₁, I₂ and I₃.",
  "q1b":"On the board: a Wheatstone bridge has P = {P} Ω, Q = {Q} Ω, R = {R} Ω, X = {X} Ω and a {E} V supply. Find the X that balances it, and the present output V_BD.",
  "q2":"A Wheatstone bridge is balanced with P = {P} Ω, Q = {Q} Ω and R = {R} Ω. Find X.",
  "q3":"A charger of emf {Ec} V charges a {Eb} V battery. The total resistance in the loop is {r} Ω. Find the charging current.",
  "s3":"loop rule: E_c − E_b = I × r_total",
  "q4":"In a metre bridge the balance point is {l} cm from the end next to a {R} Ω resistor R. Find the unknown X.",
  "c.s1.car":"alternator","c.s2.car":"car battery","c.s1.torch":"new cell","c.s2.torch":"old cell",
  "c.ex.car":"car charging circuit","c.ex.torch":"two cells, one bulb","c.ex.strain":"strain gauge bridge","c.ex.lab":"school lab bridge"
 },
 es:{
   "sw.bStrain":"Una galga extensométrica (su resistencia crece cuando su viga se estira) es el brazo X = {X} Ω de un puente con P = {P}, Q = {Q}, R = {R} Ω (ohmios: cuánto frena cada uno la corriente) con una fuente de {E} V (voltios: el empuje).","sw.bLab":"Un puente de laboratorio: P = {P}, Q = {Q}, R = {R} Ω y la desconocida X = {X} Ω (ohmios: cuánto frena cada uno la corriente) con una pila de {E} V (voltios: el empuje), y un medidor de corriente G en el centro.","sw.bRules":"<b>Reglas de Kirchhoff</b>: la corriente que entra en un nudo = la que sale; en una malla, empuje ganado = empuje gastado. Un puente tiene dos caminos lado a lado; G une sus puntos medios, B y D.","sw.bZero":"Con una fuente de 0 V no circula nada. La regla del equilibrio de abajo no depende de la tensión de la fuente.","sw.bVolt":"B está a {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D está a {E} × {X} ÷ ({R} + {X}) {eD} {VD}. Diferencia: <b>{dV}</b>, así que G marca {Ig}.","sw.bVoltU":"B está a {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D está a {E} × {X} ÷ ({R} + {X}) {eD} {VD}. Diferencia: <b>{dV}</b>, así que G marca {Ig} (m = milésimas, µ = millonésimas).","sw.bal":"El puente está <b>equilibrado</b>: P ÷ Q = R ÷ X, así que B y D coinciden y no pasa corriente por G.","sw.unbal":"No está equilibrado. El equilibrio necesita X = R × Q ÷ P = {R} × {Q} ÷ {P} {e} <b>{Xb} Ω</b>; entonces G marcaría 0.","sw.amp":"Estiramientos diminutos dan esta pequeña salida, que se amplifica.","sw.tryB":"Pruébalo: desliza X hasta que G marque cero y aparezca \"equilibrado\".","sw.car":"El alternador de un coche ({E1} V, a través de {R1} Ω de cables) y su batería ({E2} V, {R2} Ω por dentro) alimentan los faros ({R3} Ω). V: voltios, el empuje; Ω: ohmios, cuánto frena la corriente.","sw.torch":"Una linterna tiene una pila nueva ({E1} V, {R1} Ω por dentro) y una vieja ({E2} V, {R2} Ω por dentro) lado a lado, encendiendo una bombilla de {R3} Ω. V: voltios, el empuje; Ω: ohmios, cuánto frena la corriente.","sw.rules":"<b>Reglas de Kirchhoff</b>: en un nudo, corriente que entra = corriente que sale (como el agua donde se dividen las tuberías); en una malla, empuje ganado = empuje gastado.","sw.zero":"Los dos empujes son 0, así que no circula corriente en ningún sitio.","sw.solveCar":"Resolver las dos reglas da {V} V en los faros. Entonces: faros {V} ÷ {R3} ≈ <b>{I3} A</b> (amperios: la corriente); fuente 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; fuente 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.solveTorch":"Resolver las dos reglas da {V} V en la bombilla. Entonces: bombilla {V} ÷ {R3} ≈ <b>{I3} A</b> (amperios: la corriente); fuente 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; fuente 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.junc":"Comprobación del nudo: {I1} + ({I2}) ≈ {I3} A.","sw.chgCar":"El signo menos significa que la corriente entra <b>en</b> la batería: se está <b>cargando</b>.","sw.chgTorch":"El signo menos significa que la corriente entra <b>en</b> la pila vieja y se gasta energía: cambia las dos pilas a la vez.","sw.back1":"Aquí la fuente 1 es la que recibe el empuje al revés (se carga).","sw.both":"Las dos fuentes ayudan a alimentar la carga.","sw.carSafe":"Una batería de coche puede dar cientos de amperios: nunca toques los dos bornes con una herramienta de metal.","sw.tryUp":"Pruébalo: sube E₂ y mira cómo I₂ pasa de rosa (cargándose) a azul.","sw.tryDown":"Pruébalo: baja E₂ y mira cómo I₂ se vuelve rosa y negativa.",
  "name":"Leyes de Kirchhoff y puente de Wheatstone",
  "fsub":"regla de los nudos: las corrientes que entran en un nudo suman lo mismo que las que salen; regla de las mallas: en cualquier malla cerrada las fem igualan la suma de las caídas IR. Un puente está equilibrado, sin corriente en G, cuando P/Q = R/X",
  "idea":"La carga nunca se acumula en un nudo y la energía nunca se pierde en una malla. Estas dos reglas resuelven cualquier red de pilas y resistencias, y el puente de Wheatstone las usa para hallar una resistencia desconocida haciendo que una corriente desaparezca.",
  "p.E1":"fem E₁ (puente: fuente E)","p.E2":"fem E₂","p.R1":"R₁ (puente: P)","p.R2":"R₂ (puente: Q)","p.R3":"R₃, la carga (puente: R)","p.R4":"puente: incógnita X",
  "ex.car":"🚗 Batería del coche cargándose","ex.torch":"🔦 Linterna con una pila nueva y una vieja","ex.strain":"🏗️ Puente con galga extensométrica","ex.lab":"🧪 Puente del laboratorio escolar",
  "v.I1":"corriente de la fuente 1, I₁","v.I2":"corriente de la fuente 2, I₂","v.I3":"corriente en la carga, I₃","v.V":"tensión en la carga","v.P3":"potencia en la carga",
  "v.Vbd":"salida del puente V_BD","v.Ig":"corriente del galvanómetro I_g","v.Xb":"X para el equilibrio","v.bal":"¿está equilibrado?","v.Is":"corriente de la fuente",
  "c.chg":"se está cargando","c.yes":"equilibrado: sin corriente en G","c.no":"no equilibrado","c.junc":"regla de los nudos","c.loop":"regla de las mallas","c.bal":"condición de equilibrio",
  "t1":"Regla de los nudos en el nudo de arriba: I₁ + I₂ = I₃, o sea {I1} + ({I2}) = {I3} A. Una corriente negativa solo circula al revés.",
  "t2":"Regla de las mallas en la fuente 1 y la carga: E₁ = I₁R₁ + I₃R₃, o sea {E1} = {a} + {b} V.",
  "t3":"Pregunta: ¿qué significa una I₂ negativa? (La corriente entra por el borne + de la fuente 2: esa pila o batería se está cargando.)",
  "t4.car":"La fem mayor del alternador empuja {I2} de vuelta a la batería y la carga, mientras los faros toman {I3}.",
  "t4.torch":"Mezclar en paralelo una pila nueva con una vieja desperdicia energía: unos {I2} pueden ir a la pila débil en vez de a la bombilla. Cambia las dos pilas a la vez.",
  "t1b":"El galvanómetro marca {Ig}; la salida del puente es V_BD = {V}.",
  "t2b":"El puente está equilibrado cuando P/Q = R/X. Aquí P/Q = {pq} y R/X = {rx}; con estas ramas X tendría que valer {X} Ω.",
  "t3b":"Pregunta: ¿por qué el punto de equilibrio no depende de la tensión de la pila ni del galvanómetro? (En equilibrio B y D están al mismo potencial.)",
  "t4.strain":"Cuando la viga se dobla, la galga se estira y su resistencia sube una fracción diminuta; el puente lo convierte en una salida de {V} que se puede amplificar.",
  "t4.lab":"En el laboratorio se cambia R hasta que el galvanómetro marca cero; entonces X = R × Q ÷ P. Con estas ramas el equilibrio pide X = {X} Ω.",
  "q1":"En la pizarra: la fuente 1 (E₁ = {E1} V, R₁ = {R1} Ω) y la fuente 2 (E₂ = {E2} V, R₂ = {R2} Ω) alimentan una carga R₃ = {R3} Ω. Halla I₁, I₂ e I₃.",
  "q1b":"En la pizarra: un puente de Wheatstone tiene P = {P} Ω, Q = {Q} Ω, R = {R} Ω, X = {X} Ω y una fuente de {E} V. Halla la X que lo equilibra y la salida V_BD actual.",
  "q2":"Un puente de Wheatstone está equilibrado con P = {P} Ω, Q = {Q} Ω y R = {R} Ω. Halla X.",
  "q3":"Un cargador de fem {Ec} V carga una batería de {Eb} V. La resistencia total de la malla es {r} Ω. Halla la corriente de carga.",
  "s3":"regla de las mallas: E_c − E_b = I × r_total",
  "q4":"En un puente de hilo el punto de equilibrio está a {l} cm del extremo junto a una resistencia R de {R} Ω. Halla la incógnita X.",
  "c.s1.car":"alternador","c.s2.car":"batería del coche","c.s1.torch":"pila nueva","c.s2.torch":"pila vieja",
  "c.ex.car":"circuito de carga del coche","c.ex.torch":"dos pilas, una bombilla","c.ex.strain":"puente con galga","c.ex.lab":"puente del laboratorio"
 },
 hi:{
   "sw.bStrain":"एक विकृति मापी (इसकी बीम खिंचने पर इसका प्रतिरोध बढ़ता है) एक सेतु की भुजा X = {X} Ω है, जिसमें P = {P}, Q = {Q}, R = {R} Ω (ओम: हर एक धारा को कितना रोकता है) और {E} V का स्रोत (वोल्ट: धक्का) है।","sw.bLab":"एक प्रयोगशाला सेतु: P = {P}, Q = {Q}, R = {R} Ω और अज्ञात X = {X} Ω (ओम: हर एक धारा को कितना रोकता है), {E} V का सेल (वोल्ट: धक्का), और बीच में धारामापी G।","sw.bRules":"<b>किरचॉफ़ के नियम</b>: संधि में आने वाली धारा = जाने वाली धारा; किसी पाश में घूमने पर, मिला धक्का = खर्च हुआ धक्का। सेतु में दो रास्ते साथ-साथ होते हैं; G उनके बीच के बिंदुओं B और D को जोड़ता है।","sw.bZero":"0 V स्रोत से कुछ भी नहीं बहता। नीचे वाला संतुलन नियम स्रोत की वोल्टता पर निर्भर नहीं करता।","sw.bVolt":"B पर {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D पर {E} × {X} ÷ ({R} + {X}) {eD} {VD}। अंतर: <b>{dV}</b>, इसलिए G {Ig} दिखाता है।","sw.bVoltU":"B पर {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D पर {E} × {X} ÷ ({R} + {X}) {eD} {VD}। अंतर: <b>{dV}</b>, इसलिए G {Ig} दिखाता है (m = हज़ारवाँ भाग, µ = दस लाखवाँ भाग)।","sw.bal":"सेतु <b>संतुलित</b> है: P ÷ Q = R ÷ X, इसलिए B और D बराबर हैं और G से कोई धारा नहीं बहती।","sw.unbal":"संतुलित नहीं है। संतुलन के लिए X = R × Q ÷ P = {R} × {Q} ÷ {P} {e} <b>{Xb} Ω</b> चाहिए; तब G 0 दिखाएगा।","sw.amp":"बहुत छोटे खिंचाव से यह छोटा आउटपुट मिलता है, जिसे बढ़ाया जाता है।","sw.tryB":"करके देखो: X को तब तक खिसकाओ जब तक G शून्य न दिखाए और \"संतुलित\" न आ जाए।","sw.car":"कार का अल्टरनेटर ({E1} V, {R1} Ω तारों से होकर) और उसकी बैटरी ({E2} V, अंदर {R2} Ω) दोनों हेडलैंप ({R3} Ω) को बिजली देते हैं। V: वोल्ट, धक्का; Ω: ओम, धारा को कितना रोकता है।","sw.torch":"एक टॉर्च में एक नया सेल ({E1} V, अंदर {R1} Ω) और एक पुराना सेल ({E2} V, अंदर {R2} Ω) साथ-साथ हैं, जो {R3} Ω का बल्ब जलाते हैं। V: वोल्ट, धक्का; Ω: ओम, धारा को कितना रोकता है।","sw.rules":"<b>किरचॉफ़ के नियम</b>: संधि पर आने वाली धारा = जाने वाली धारा (जैसे पाइप बँटने पर पानी); किसी पाश में घूमने पर, मिला धक्का = खर्च हुआ धक्का।","sw.zero":"दोनों धक्के 0 हैं, इसलिए कहीं धारा नहीं बहती।","sw.solveCar":"दोनों नियम हल करने पर लैंपों पर {V} V मिलता है। फिर: लैंप {V} ÷ {R3} ≈ <b>{I3} A</b> (एम्पियर: धारा); स्रोत 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; स्रोत 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A।","sw.solveTorch":"दोनों नियम हल करने पर बल्ब पर {V} V मिलता है। फिर: बल्ब {V} ÷ {R3} ≈ <b>{I3} A</b> (एम्पियर: धारा); स्रोत 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; स्रोत 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A।","sw.junc":"संधि जाँच: {I1} + ({I2}) ≈ {I3} A।","sw.chgCar":"ऋण चिह्न का अर्थ है कि धारा बैटरी में <b>अंदर</b> जा रही है: वह <b>चार्ज</b> हो रही है।","sw.chgTorch":"ऋण चिह्न का अर्थ है कि धारा पुराने सेल में <b>अंदर</b> जा रही है, ऊर्जा बर्बाद हो रही है: दोनों सेल एक साथ बदलें।","sw.back1":"यहाँ स्रोत 1 वह है जिसे उलटा धकेला जा रहा है (चार्ज हो रहा है)।","sw.both":"दोनों स्रोत भार को बिजली देने में मदद करते हैं।","sw.carSafe":"कार की बैटरी सैकड़ों एम्पियर दे सकती है: दोनों टर्मिनलों को कभी धातु के औज़ार से न छुएँ।","sw.tryUp":"करके देखो: E₂ बढ़ाओ और देखो I₂ गुलाबी (चार्ज हो रहा) से नीला हो जाता है।","sw.tryDown":"करके देखो: E₂ घटाओ और देखो I₂ गुलाबी और ऋणात्मक हो जाता है।",
  "name":"किरचॉफ़ के नियम और व्हीटस्टोन सेतु",
  "fsub":"संधि नियम: किसी संधि में आने वाली धाराओं का योग जाने वाली धाराओं के बराबर होता है; पाश नियम: किसी भी बंद पाश में विद्युत वाहक बलों का योग IR पतनों के योग के बराबर होता है। सेतु संतुलित होता है, G में धारा शून्य, जब P/Q = R/X",
  "idea":"संधि पर आवेश कभी जमा नहीं होता और पाश में ऊर्जा कभी खोती नहीं। ये दो नियम सेलों और प्रतिरोधों के किसी भी जाल को हल करते हैं, और व्हीटस्टोन सेतु इन्हीं से एक धारा को शून्य करके अज्ञात प्रतिरोध ज्ञात करता है।",
  "p.E1":"विद्युत वाहक बल E₁ (सेतु: स्रोत E)","p.E2":"विद्युत वाहक बल E₂","p.R1":"R₁ (सेतु: P)","p.R2":"R₂ (सेतु: Q)","p.R3":"R₃, भार (सेतु: R)","p.R4":"सेतु: अज्ञात X",
  "ex.car":"🚗 चार्ज होती कार की बैटरी","ex.torch":"🔦 नए और पुराने सेल वाली टॉर्च","ex.strain":"🏗️ विकृति-मापी सेतु","ex.lab":"🧪 विद्यालय प्रयोगशाला का सेतु",
  "v.I1":"स्रोत 1 से धारा I₁","v.I2":"स्रोत 2 से धारा I₂","v.I3":"भार में धारा I₃","v.V":"भार के सिरों पर वोल्टता","v.P3":"भार में शक्ति",
  "v.Vbd":"सेतु का निर्गत V_BD","v.Ig":"धारामापी में धारा I_g","v.Xb":"संतुलन के लिए X","v.bal":"क्या संतुलित है?","v.Is":"स्रोत से धारा",
  "c.chg":"यह चार्ज हो रही है","c.yes":"संतुलित: G में धारा नहीं","c.no":"संतुलित नहीं","c.junc":"संधि नियम","c.loop":"पाश नियम","c.bal":"संतुलन की शर्त",
  "t1":"ऊपर की संधि पर संधि नियम: I₁ + I₂ = I₃, यानी {I1} + ({I2}) = {I3} A। ऋणात्मक धारा बस उलटी दिशा में बहती है।",
  "t2":"स्रोत 1 और भार वाले पाश में पाश नियम: E₁ = I₁R₁ + I₃R₃, यानी {E1} = {a} + {b} V।",
  "t3":"पूछिए: ऋणात्मक I₂ का क्या अर्थ है? (धारा स्रोत 2 के + सिरे में प्रवेश करती है: वह सेल या बैटरी चार्ज हो रही है।)",
  "t4.car":"अल्टरनेटर का अधिक विद्युत वाहक बल {I2} धारा बैटरी में वापस भेजकर उसे चार्ज करता है, जबकि हेडलैंप {I3} लेते हैं।",
  "t4.torch":"नए और पुराने सेल को समांतर में मिलाने से ऊर्जा व्यर्थ होती है: लगभग {I2} धारा बल्ब के बजाय कमज़ोर सेल में जा सकती है। दोनों सेल एक साथ बदलें।",
  "t1b":"धारामापी {Ig} दिखाता है; सेतु का निर्गत V_BD = {V} है।",
  "t2b":"सेतु तब संतुलित होता है जब P/Q = R/X। यहाँ P/Q = {pq} और R/X = {rx}; इन भुजाओं के साथ X को {X} Ω होना चाहिए।",
  "t3b":"पूछिए: संतुलन बिंदु बैटरी की वोल्टता या धारामापी पर निर्भर क्यों नहीं करता? (संतुलन पर B और D एक ही विभव पर होते हैं।)",
  "t4.strain":"जब धरन मुड़ती है, विकृति-मापी खिंचता है और उसका प्रतिरोध बहुत थोड़ा बढ़ता है; सेतु इसे {V} के निर्गत में बदल देता है जिसे प्रवर्धित किया जा सकता है।",
  "t4.lab":"प्रयोगशाला में छात्र R को तब तक बदलते हैं जब तक धारामापी शून्य न दिखाए, फिर X = R × Q ÷ P। इन भुजाओं के साथ संतुलन के लिए X = {X} Ω चाहिए।",
  "q1":"बोर्ड पर: स्रोत 1 (E₁ = {E1} V, R₁ = {R1} Ω) और स्रोत 2 (E₂ = {E2} V, R₂ = {R2} Ω) दोनों भार R₃ = {R3} Ω को धारा देते हैं। I₁, I₂ और I₃ ज्ञात करें।",
  "q1b":"बोर्ड पर: व्हीटस्टोन सेतु में P = {P} Ω, Q = {Q} Ω, R = {R} Ω, X = {X} Ω और {E} V का स्रोत है। संतुलन वाला X और अभी का निर्गत V_BD ज्ञात करें।",
  "q2":"व्हीटस्टोन सेतु P = {P} Ω, Q = {Q} Ω और R = {R} Ω पर संतुलित है। X ज्ञात करें।",
  "q3":"{Ec} V विद्युत वाहक बल का चार्जर {Eb} V की बैटरी को चार्ज करता है। पाश का कुल प्रतिरोध {r} Ω है। चार्जिंग धारा ज्ञात करें।",
  "s3":"पाश नियम: E_c − E_b = I × r_कुल",
  "q4":"मीटर सेतु में संतुलन बिंदु {R} Ω के प्रतिरोध R वाले सिरे से {l} cm पर है। अज्ञात X ज्ञात करें।",
  "c.s1.car":"अल्टरनेटर","c.s2.car":"कार की बैटरी","c.s1.torch":"नया सेल","c.s2.torch":"पुराना सेल",
  "c.ex.car":"कार का चार्जिंग परिपथ","c.ex.torch":"दो सेल, एक बल्ब","c.ex.strain":"विकृति-मापी सेतु","c.ex.lab":"प्रयोगशाला का सेतु"
 },
 te:{
   "sw.bStrain":"ఒక వికృతి మాపకం (దాని దూలం సాగినప్పుడు దాని నిరోధం పెరుగుతుంది) ఒక వంతెనలో భుజం X = {X} Ω, P = {P}, Q = {Q}, R = {R} Ω (ఓమ్‌లు: ప్రతిదీ ప్రవాహాన్ని ఎంత అడ్డుకుంటుందో), {E} V జనకంతో (వోల్ట్‌లు: తోపు).","sw.bLab":"ఒక ప్రయోగశాల వంతెన: P = {P}, Q = {Q}, R = {R} Ω, తెలియని X = {X} Ω (ఓమ్‌లు: ప్రతిదీ ప్రవాహాన్ని ఎంత అడ్డుకుంటుందో), {E} V ఘటం (వోల్ట్‌లు: తోపు), మధ్యలో గాల్వనామీటర్ G.","sw.bRules":"<b>కిర్చాఫ్ నియమాలు</b>: సంధిలోకి వచ్చే ప్రవాహం = బయటికి వెళ్లే ప్రవాహం; ఒక వలయం చుట్టూ, పొందిన తోపు = వాడిన తోపు. వంతెనలో పక్కపక్కనే రెండు దారులు ఉంటాయి; G వాటి మధ్య బిందువులు B, D లను కలుపుతుంది.","sw.bZero":"0 V జనకంతో ఏదీ ప్రవహించదు. కింది సంతులన నియమం జనకం వోల్టేజీపై ఆధారపడదు.","sw.bVolt":"B వద్ద {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D వద్ద {E} × {X} ÷ ({R} + {X}) {eD} {VD}. తేడా: <b>{dV}</b>, కాబట్టి G {Ig} చూపిస్తుంది.","sw.bVoltU":"B వద్ద {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D వద్ద {E} × {X} ÷ ({R} + {X}) {eD} {VD}. తేడా: <b>{dV}</b>, కాబట్టి G {Ig} చూపిస్తుంది (m = వెయ్యో వంతు, µ = పది లక్షలో వంతు).","sw.bal":"వంతెన <b>సంతులనంలో</b> ఉంది: P ÷ Q = R ÷ X, కాబట్టి B, D సమానం, G గుండా ప్రవాహం లేదు.","sw.unbal":"సంతులనంలో లేదు. సంతులనానికి X = R × Q ÷ P = {R} × {Q} ÷ {P} {e} <b>{Xb} Ω</b> కావాలి; అప్పుడు G 0 చూపిస్తుంది.","sw.amp":"చిన్న సాగుదలలు ఈ చిన్న అవుట్‌పుట్ ఇస్తాయి, దాన్ని పెంచుతారు.","sw.tryB":"ప్రయత్నించు: G సున్నా చూపి \"సంతులనం\" కనిపించే వరకు X ను జరుపు.","sw.car":"కారు ఆల్టర్నేటర్ ({E1} V, {R1} Ω తీగల ద్వారా), దాని బ్యాటరీ ({E2} V, లోపల {R2} Ω) రెండూ హెడ్‌ల్యాంప్‌లకు ({R3} Ω) విద్యుత్ ఇస్తాయి. V: వోల్ట్‌లు, తోపు; Ω: ఓమ్‌లు, ప్రవాహాన్ని ఎంత అడ్డుకుంటుందో.","sw.torch":"ఒక టార్చ్‌లో కొత్త ఘటం ({E1} V, లోపల {R1} Ω), పాత ఘటం ({E2} V, లోపల {R2} Ω) పక్కపక్కనే ఉండి {R3} Ω బల్బును వెలిగిస్తాయి. V: వోల్ట్‌లు, తోపు; Ω: ఓమ్‌లు, ప్రవాహాన్ని ఎంత అడ్డుకుంటుందో.","sw.rules":"<b>కిర్చాఫ్ నియమాలు</b>: సంధి వద్ద వచ్చే ప్రవాహం = వెళ్లే ప్రవాహం (పైపులు చీలే చోట నీటిలా); ఒక వలయం చుట్టూ, పొందిన తోపు = వాడిన తోపు.","sw.zero":"రెండు తోపులూ 0, కాబట్టి ఎక్కడా ప్రవాహం లేదు.","sw.solveCar":"రెండు నియమాలను సాధిస్తే ల్యాంప్‌లపై {V} V వస్తుంది. తర్వాత: ల్యాంప్‌లు {V} ÷ {R3} ≈ <b>{I3} A</b> (ఆంపియర్‌లు: ప్రవాహం); జనకం 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; జనకం 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.solveTorch":"రెండు నియమాలను సాధిస్తే బల్బుపై {V} V వస్తుంది. తర్వాత: బల్బు {V} ÷ {R3} ≈ <b>{I3} A</b> (ఆంపియర్‌లు: ప్రవాహం); జనకం 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; జనకం 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.junc":"సంధి తనిఖీ: {I1} + ({I2}) ≈ {I3} A.","sw.chgCar":"మైనస్ గుర్తు అంటే ప్రవాహం బ్యాటరీ <b>లోపలికి</b> వెళ్తోంది: అది <b>చార్జ్</b> అవుతోంది.","sw.chgTorch":"మైనస్ గుర్తు అంటే ప్రవాహం పాత ఘటం <b>లోపలికి</b> వెళ్తోంది, శక్తి వృథా అవుతోంది: రెండు ఘటాలనూ ఒకేసారి మార్చండి.","sw.back1":"ఇక్కడ జనకం 1 వెనక్కి తోయబడుతోంది (చార్జ్ అవుతోంది).","sw.both":"రెండు జనకాలూ భారానికి విద్యుత్ ఇవ్వడంలో సహాయపడతాయి.","sw.carSafe":"కారు బ్యాటరీ వందల ఆంపియర్‌లు ఇవ్వగలదు: రెండు టెర్మినల్‌లను ఎప్పుడూ లోహపు పనిముట్టుతో తాకవద్దు.","sw.tryUp":"ప్రయత్నించు: E₂ పెంచి I₂ గులాబీ (చార్జ్ అవుతోంది) నుంచి నీలంగా మారడం చూడు.","sw.tryDown":"ప్రయత్నించు: E₂ తగ్గించి I₂ గులాబీగా, రుణాత్మకంగా మారడం చూడు.",
  "name":"కిర్చాఫ్ నియమాలు, వీట్‌స్టన్ వంతెన",
  "fsub":"సంధి నియమం: ఒక సంధిలోకి వచ్చే విద్యుత్ ప్రవాహాల మొత్తం బయటికి వెళ్లేవాటి మొత్తానికి సమానం; లూప్ నియమం: ఏ మూసిన లూప్‌లోనైనా విద్యుచ్ఛాలక బలాల మొత్తం IR పతనాల మొత్తానికి సమానం. P/Q = R/X అయినప్పుడు వంతెన సంతులనంలో ఉంటుంది, G లో ప్రవాహం సున్నా",
  "idea":"సంధి వద్ద ఆవేశం ఎప్పుడూ పోగుపడదు, లూప్‌లో శక్తి ఎప్పుడూ పోదు. ఈ రెండు నియమాలు ఘటాలు, నిరోధాల ఏ వలయాన్నైనా సాధిస్తాయి; వీట్‌స్టన్ వంతెన వీటితోనే ఒక ప్రవాహాన్ని సున్నా చేసి తెలియని నిరోధాన్ని కనుగొంటుంది.",
  "p.E1":"విద్యుచ్ఛాలక బలం E₁ (వంతెన: జనకం E)","p.E2":"విద్యుచ్ఛాలక బలం E₂","p.R1":"R₁ (వంతెన: P)","p.R2":"R₂ (వంతెన: Q)","p.R3":"R₃, భారం (వంతెన: R)","p.R4":"వంతెన: తెలియని X",
  "ex.car":"🚗 చార్జ్ అవుతున్న కారు బ్యాటరీ","ex.torch":"🔦 కొత్త, పాత ఘటాలతో టార్చ్","ex.strain":"🏗️ స్ట్రెయిన్ గేజ్ వంతెన","ex.lab":"🧪 పాఠశాల ప్రయోగశాల వంతెన",
  "v.I1":"జనకం 1 నుండి ప్రవాహం I₁","v.I2":"జనకం 2 నుండి ప్రవాహం I₂","v.I3":"భారంలో ప్రవాహం I₃","v.V":"భారం కొనల మధ్య వోల్టేజి","v.P3":"భారంలో సామర్థ్యం",
  "v.Vbd":"వంతెన నిర్గమం V_BD","v.Ig":"గాల్వనామీటర్ ప్రవాహం I_g","v.Xb":"సంతులనానికి X","v.bal":"సంతులనంలో ఉందా?","v.Is":"జనకం నుండి ప్రవాహం",
  "c.chg":"ఇది చార్జ్ అవుతోంది","c.yes":"సంతులనం: G లో ప్రవాహం లేదు","c.no":"సంతులనం లేదు","c.junc":"సంధి నియమం","c.loop":"లూప్ నియమం","c.bal":"సంతులన నియమం",
  "t1":"పై సంధి వద్ద సంధి నియమం: I₁ + I₂ = I₃, అంటే {I1} + ({I2}) = {I3} A. రుణ ప్రవాహం అంటే అది వ్యతిరేక దిశలో ప్రవహిస్తుంది అంతే.",
  "t2":"జనకం 1, భారం ఉన్న లూప్‌లో లూప్ నియమం: E₁ = I₁R₁ + I₃R₃, అంటే {E1} = {a} + {b} V.",
  "t3":"అడగండి: రుణ I₂ అంటే ఏమిటి? (ప్రవాహం జనకం 2 యొక్క + కొనలోకి ప్రవేశిస్తుంది: ఆ ఘటం లేదా బ్యాటరీ చార్జ్ అవుతోంది.)",
  "t4.car":"ఆల్టర్నేటర్ ఎక్కువ విద్యుచ్ఛాలక బలం {I2} ప్రవాహాన్ని బ్యాటరీలోకి వెనక్కి నెట్టి చార్జ్ చేస్తుంది, హెడ్‌ల్యాంపులు {I3} తీసుకుంటాయి.",
  "t4.torch":"కొత్త, పాత ఘటాలను సమాంతరంగా కలిపితే శక్తి వృథా: సుమారు {I2} ప్రవాహం బల్బుకు బదులు బలహీన ఘటంలోకి వెళ్లవచ్చు. రెండు ఘటాలనూ ఒకేసారి మార్చండి.",
  "t1b":"గాల్వనామీటర్ {Ig} చూపుతుంది; వంతెన నిర్గమం V_BD = {V}.",
  "t2b":"P/Q = R/X అయినప్పుడు వంతెన సంతులనంలో ఉంటుంది. ఇక్కడ P/Q = {pq}, R/X = {rx}; ఈ భుజాలతో X విలువ {X} Ω ఉండాలి.",
  "t3b":"అడగండి: సంతులన బిందువు బ్యాటరీ వోల్టేజి లేదా గాల్వనామీటర్‌పై ఎందుకు ఆధారపడదు? (సంతులనంలో B, D ఒకే పొటెన్షియల్‌లో ఉంటాయి.)",
  "t4.strain":"దూలం వంగినప్పుడు గేజ్ సాగి దాని నిరోధం చాలా కొద్దిగా పెరుగుతుంది; వంతెన దాన్ని {V} నిర్గమంగా మారుస్తుంది, దాన్ని వర్ధనం చేయవచ్చు.",
  "t4.lab":"ప్రయోగశాలలో విద్యార్థులు గాల్వనామీటర్ సున్నా చూపే వరకు R మారుస్తారు, అప్పుడు X = R × Q ÷ P. ఈ భుజాలతో సంతులనానికి X = {X} Ω కావాలి.",
  "q1":"బోర్డుపై: జనకం 1 (E₁ = {E1} V, R₁ = {R1} Ω), జనకం 2 (E₂ = {E2} V, R₂ = {R2} Ω) రెండూ భారం R₃ = {R3} Ω కు ప్రవాహాన్ని ఇస్తాయి. I₁, I₂, I₃ కనుగొనండి.",
  "q1b":"బోర్డుపై: వీట్‌స్టన్ వంతెనలో P = {P} Ω, Q = {Q} Ω, R = {R} Ω, X = {X} Ω, {E} V జనకం ఉన్నాయి. సంతులనం ఇచ్చే X, ప్రస్తుత నిర్గమం V_BD కనుగొనండి.",
  "q2":"వీట్‌స్టన్ వంతెన P = {P} Ω, Q = {Q} Ω, R = {R} Ω వద్ద సంతులనంలో ఉంది. X కనుగొనండి.",
  "q3":"{Ec} V విద్యుచ్ఛాలక బలం గల చార్జర్ {Eb} V బ్యాటరీని చార్జ్ చేస్తుంది. లూప్ మొత్తం నిరోధం {r} Ω. చార్జింగ్ ప్రవాహం కనుగొనండి.",
  "s3":"లూప్ నియమం: E_c − E_b = I × r_మొత్తం",
  "q4":"మీటర్ వంతెనలో సంతులన బిందువు {R} Ω నిరోధం R ఉన్న కొన నుండి {l} cm దూరంలో ఉంది. తెలియని X కనుగొనండి.",
  "c.s1.car":"ఆల్టర్నేటర్","c.s2.car":"కారు బ్యాటరీ","c.s1.torch":"కొత్త ఘటం","c.s2.torch":"పాత ఘటం",
  "c.ex.car":"కారు చార్జింగ్ వలయం","c.ex.torch":"రెండు ఘటాలు, ఒక బల్బు","c.ex.strain":"స్ట్రెయిన్ గేజ్ వంతెన","c.ex.lab":"ప్రయోగశాల వంతెన"
 },
 ta:{
   "sw.bStrain":"ஒரு திரிபு அளவி (அதன் உத்திரம் நீளும்போது அதன் மின்தடை கூடுகிறது) ஒரு சமனச்சுற்றின் கை X = {X} Ω, P = {P}, Q = {Q}, R = {R} Ω (ஓம்: ஒவ்வொன்றும் ஓட்டத்தை எவ்வளவு தடுக்கிறது), {E} V மூலத்துடன் (வோல்ட்: தள்ளல்).","sw.bLab":"ஒரு ஆய்வகச் சமனச்சுற்று: P = {P}, Q = {Q}, R = {R} Ω, தெரியாத X = {X} Ω (ஓம்: ஒவ்வொன்றும் ஓட்டத்தை எவ்வளவு தடுக்கிறது), {E} V மின்கலம் (வோல்ட்: தள்ளல்), நடுவே கால்வனாமீட்டர் G.","sw.bRules":"<b>கிர்ச்சாஃப் விதிகள்</b>: ஒரு சந்திக்குள் வரும் மின்னோட்டம் = வெளியேறுவது; ஒரு சுற்றைச் சுற்றி, பெற்ற தள்ளல் = செலவான தள்ளல். சமனச்சுற்றில் இரண்டு பாதைகள் அருகருகே உள்ளன; G அவற்றின் நடுப்புள்ளிகள் B, D ஐ இணைக்கிறது.","sw.bZero":"0 V மூலத்துடன் எதுவும் ஓடாது. கீழுள்ள சமநிலை விதி மூலத்தின் மின்னழுத்தத்தைச் சார்ந்ததல்ல.","sw.bVolt":"B இல் {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D இல் {E} × {X} ÷ ({R} + {X}) {eD} {VD}. வேறுபாடு: <b>{dV}</b>, எனவே G {Ig} காட்டுகிறது.","sw.bVoltU":"B இல் {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D இல் {E} × {X} ÷ ({R} + {X}) {eD} {VD}. வேறுபாடு: <b>{dV}</b>, எனவே G {Ig} காட்டுகிறது (m = ஆயிரத்தில் ஒன்று, µ = பத்து லட்சத்தில் ஒன்று).","sw.bal":"சமனச்சுற்று <b>சமநிலையில்</b> உள்ளது: P ÷ Q = R ÷ X, எனவே B, D சமம், G வழியே மின்னோட்டம் இல்லை.","sw.unbal":"சமநிலையில் இல்லை. சமநிலைக்கு X = R × Q ÷ P = {R} × {Q} ÷ {P} {e} <b>{Xb} Ω</b> வேண்டும்; அப்போது G 0 காட்டும்.","sw.amp":"சிறு நீட்சிகள் இந்தச் சிறிய வெளியீட்டைத் தருகின்றன, அது பெருக்கப்படுகிறது.","sw.tryB":"முயன்று பார்: G பூஜ்யம் காட்டி \"சமநிலை\" தோன்றும் வரை X ஐ நகர்த்து.","sw.car":"ஒரு காரின் ஆல்டர்னேட்டர் ({E1} V, {R1} Ω கம்பிகள் வழியே) மற்றும் அதன் பேட்டரி ({E2} V, உள்ளே {R2} Ω) இரண்டும் முகப்பு விளக்குகளுக்கு ({R3} Ω) மின்சாரம் தருகின்றன. V: வோல்ட், தள்ளல்; Ω: ஓம், ஓட்டத்தை எவ்வளவு தடுக்கிறது.","sw.torch":"ஒரு டார்ச்சில் புதிய மின்கலம் ({E1} V, உள்ளே {R1} Ω), பழைய மின்கலம் ({E2} V, உள்ளே {R2} Ω) அருகருகே உள்ளன, {R3} Ω பல்பை எரிய வைக்கின்றன. V: வோல்ட், தள்ளல்; Ω: ஓம், ஓட்டத்தை எவ்வளவு தடுக்கிறது.","sw.rules":"<b>கிர்ச்சாஃப் விதிகள்</b>: ஒரு சந்தியில், வரும் மின்னோட்டம் = வெளியேறுவது (குழாய்கள் பிரியும் இடத்தில் நீர் போல); ஒரு சுற்றைச் சுற்றி, பெற்ற தள்ளல் = செலவான தள்ளல்.","sw.zero":"இரண்டு தள்ளல்களும் 0, எனவே எங்கும் மின்னோட்டம் இல்லை.","sw.solveCar":"இரண்டு விதிகளையும் தீர்த்தால் விளக்குகளின் குறுக்கே {V} V கிடைக்கிறது. பிறகு: விளக்குகள் {V} ÷ {R3} ≈ <b>{I3} A</b> (ஆம்பியர்: ஓட்டம்); மூலம் 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; மூலம் 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.solveTorch":"இரண்டு விதிகளையும் தீர்த்தால் பல்பின் குறுக்கே {V} V கிடைக்கிறது. பிறகு: பல்பு {V} ÷ {R3} ≈ <b>{I3} A</b> (ஆம்பியர்: ஓட்டம்); மூலம் 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; மூலம் 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.junc":"சந்திச் சரிபார்ப்பு: {I1} + ({I2}) ≈ {I3} A.","sw.chgCar":"கழித்தல் குறி என்றால் மின்னோட்டம் பேட்டரிக்கு <b>உள்ளே</b> பாய்கிறது: அது <b>மின்னேற்றப்படுகிறது</b>.","sw.chgTorch":"கழித்தல் குறி என்றால் மின்னோட்டம் பழைய மின்கலத்துக்கு <b>உள்ளே</b> பாய்ந்து ஆற்றலை வீணாக்குகிறது: இரண்டு மின்கலங்களையும் ஒன்றாக மாற்றுங்கள்.","sw.back1":"இங்கு மூலம் 1 தான் பின்னோக்கித் தள்ளப்படுகிறது (மின்னேற்றப்படுகிறது).","sw.both":"இரண்டு மூலங்களும் சுமைக்கு மின்சாரம் தர உதவுகின்றன.","sw.carSafe":"கார் பேட்டரி நூற்றுக்கணக்கான ஆம்பியர் தரக்கூடியது: இரண்டு முனையங்களையும் ஒருபோதும் உலோகக் கருவியால் தொடாதீர்கள்.","sw.tryUp":"முயன்று பார்: E₂ ஐக் கூட்டி, I₂ இளஞ்சிவப்பிலிருந்து (மின்னேற்றம்) நீலமாக மாறுவதைப் பார்.","sw.tryDown":"முயன்று பார்: E₂ ஐக் குறைத்து, I₂ இளஞ்சிவப்பாகவும் எதிர்மறையாகவும் மாறுவதைப் பார்.",
  "name":"கிர்ச்சாஃப் விதிகளும் வீட்ஸ்டோன் சமனச்சுற்றும்",
  "fsub":"சந்தி விதி: ஒரு சந்திக்குள் வரும் மின்னோட்டங்களின் கூடுதல் வெளியேறுபவற்றின் கூடுதலுக்குச் சமம்; சுற்று விதி: எந்த மூடிய சுற்றிலும் மின்னியக்கு விசைகளின் கூடுதல் IR இறக்கங்களின் கூடுதலுக்குச் சமம். P/Q = R/X எனில் சமனச்சுற்று சமநிலையில், G இல் மின்னோட்டம் சுழி",
  "idea":"சந்தியில் மின்னூட்டம் ஒருபோதும் குவிவதில்லை; சுற்றில் ஆற்றல் ஒருபோதும் இழக்கப்படுவதில்லை. இவ்விரு விதிகள் மின்கலங்களும் மின்தடைகளும் கொண்ட எந்த வலையையும் தீர்க்கும்; வீட்ஸ்டோன் சமனச்சுற்று இவற்றைக் கொண்டு ஒரு மின்னோட்டத்தைச் சுழியாக்கி அறியாத மின்தடையைக் காண்கிறது.",
  "p.E1":"மின்னியக்கு விசை E₁ (சமனச்சுற்று: மூலம் E)","p.E2":"மின்னியக்கு விசை E₂","p.R1":"R₁ (சமனச்சுற்று: P)","p.R2":"R₂ (சமனச்சுற்று: Q)","p.R3":"R₃, சுமை (சமனச்சுற்று: R)","p.R4":"சமனச்சுற்று: அறியாத X",
  "ex.car":"🚗 மின்னேற்றப்படும் கார் மின்கலம்","ex.torch":"🔦 புதிய, பழைய மின்கலத்துடன் கைவிளக்கு","ex.strain":"🏗️ திரிபுமானி சமனச்சுற்று","ex.lab":"🧪 பள்ளி ஆய்வகச் சமனச்சுற்று",
  "v.I1":"மூலம் 1 இலிருந்து மின்னோட்டம் I₁","v.I2":"மூலம் 2 இலிருந்து மின்னோட்டம் I₂","v.I3":"சுமையில் மின்னோட்டம் I₃","v.V":"சுமையின் குறுக்கே மின்னழுத்தம்","v.P3":"சுமையில் திறன்",
  "v.Vbd":"சமனச்சுற்றின் வெளியீடு V_BD","v.Ig":"கால்வனாமீட்டர் மின்னோட்டம் I_g","v.Xb":"சமநிலைக்கு X","v.bal":"சமநிலையில் உள்ளதா?","v.Is":"மூலத்திலிருந்து மின்னோட்டம்",
  "c.chg":"இது மின்னேற்றப்படுகிறது","c.yes":"சமநிலை: G இல் மின்னோட்டம் இல்லை","c.no":"சமநிலை இல்லை","c.junc":"சந்தி விதி","c.loop":"சுற்று விதி","c.bal":"சமநிலை நிபந்தனை",
  "t1":"மேல் சந்தியில் சந்தி விதி: I₁ + I₂ = I₃, அதாவது {I1} + ({I2}) = {I3} A. எதிர்க்குறி மின்னோட்டம் எதிர்த் திசையில் பாய்கிறது, அவ்வளவே.",
  "t2":"மூலம் 1, சுமை உள்ள சுற்றில் சுற்று விதி: E₁ = I₁R₁ + I₃R₃, அதாவது {E1} = {a} + {b} V.",
  "t3":"கேளுங்கள்: எதிர்க்குறி I₂ என்றால் என்ன? (மின்னோட்டம் மூலம் 2 இன் + முனைக்குள் நுழைகிறது: அந்த மின்கலம் மின்னேற்றப்படுகிறது.)",
  "t4.car":"மின்னாக்கியின் அதிக மின்னியக்கு விசை {I2} மின்னோட்டத்தை மின்கலத்துக்குள் திருப்பித் தள்ளி மின்னேற்றுகிறது; முகப்பு விளக்குகள் {I3} எடுக்கின்றன.",
  "t4.torch":"புதிய, பழைய மின்கலங்களை இணையாகச் சேர்த்தால் ஆற்றல் வீணாகும்: சுமார் {I2} மின்னோட்டம் விளக்குக்குப் பதில் பலவீனமான மின்கலத்துக்குள் செல்லலாம். இரண்டையும் ஒன்றாக மாற்றுங்கள்.",
  "t1b":"கால்வனாமீட்டர் {Ig} காட்டுகிறது; சமனச்சுற்றின் வெளியீடு V_BD = {V}.",
  "t2b":"P/Q = R/X எனில் சமனச்சுற்று சமநிலையில் இருக்கும். இங்கு P/Q = {pq}, R/X = {rx}; இக்கரங்களுடன் X = {X} Ω ஆக இருக்க வேண்டும்.",
  "t3b":"கேளுங்கள்: சமநிலைப் புள்ளி மின்கல மின்னழுத்தத்தையோ கால்வனாமீட்டரையோ ஏன் சார்ந்ததல்ல? (சமநிலையில் B, D ஒரே மின்னழுத்தத்தில் உள்ளன.)",
  "t4.strain":"உத்தரம் வளையும்போது திரிபுமானி நீண்டு அதன் மின்தடை மிகச் சிறிதளவு உயர்கிறது; சமனச்சுற்று அதை {V} வெளியீடாக மாற்றுகிறது, அதைப் பெருக்கலாம்.",
  "t4.lab":"ஆய்வகத்தில் மாணவர்கள் கால்வனாமீட்டர் சுழி காட்டும் வரை R ஐ மாற்றுகின்றனர்; பின் X = R × Q ÷ P. இக்கரங்களுடன் சமநிலைக்கு X = {X} Ω தேவை.",
  "q1":"பலகையில்: மூலம் 1 (E₁ = {E1} V, R₁ = {R1} Ω), மூலம் 2 (E₂ = {E2} V, R₂ = {R2} Ω) இரண்டும் சுமை R₃ = {R3} Ω க்கு மின்னோட்டம் தருகின்றன. I₁, I₂, I₃ ஐக் காண்க.",
  "q1b":"பலகையில்: வீட்ஸ்டோன் சமனச்சுற்றில் P = {P} Ω, Q = {Q} Ω, R = {R} Ω, X = {X} Ω, {E} V மூலம் உள்ளன. சமநிலை தரும் X ஐயும் தற்போதைய வெளியீடு V_BD ஐயும் காண்க.",
  "q2":"வீட்ஸ்டோன் சமனச்சுற்று P = {P} Ω, Q = {Q} Ω, R = {R} Ω இல் சமநிலையில் உள்ளது. X ஐக் காண்க.",
  "q3":"{Ec} V மின்னியக்கு விசை கொண்ட மின்னேற்றி {Eb} V மின்கலத்தை மின்னேற்றுகிறது. சுற்றின் மொத்த மின்தடை {r} Ω. மின்னேற்ற மின்னோட்டத்தைக் காண்க.",
  "s3":"சுற்று விதி: E_c − E_b = I × r_மொத்தம்",
  "q4":"மீட்டர் சமனச்சுற்றில் சமநிலைப் புள்ளி {R} Ω மின்தடை R உள்ள முனையிலிருந்து {l} cm இல் உள்ளது. அறியாத X ஐக் காண்க.",
  "c.s1.car":"மின்னாக்கி","c.s2.car":"கார் மின்கலம்","c.s1.torch":"புதிய மின்கலம்","c.s2.torch":"பழைய மின்கலம்",
  "c.ex.car":"கார் மின்னேற்றச் சுற்று","c.ex.torch":"இரு மின்கலம், ஒரு விளக்கு","c.ex.strain":"திரிபுமானி சமனச்சுற்று","c.ex.lab":"ஆய்வகச் சமனச்சுற்று"
 },
 kn:{
   "sw.bStrain":"ಒಂದು ವಿಕೃತಿ ಮಾಪಕ (ಅದರ ತೊಲೆ ಹಿಗ್ಗಿದಂತೆ ಅದರ ರೋಧ ಹೆಚ್ಚುತ್ತದೆ) ಒಂದು ಸೇತುವೆಯ ತೋಳು X = {X} Ω, P = {P}, Q = {Q}, R = {R} Ω (ಓಮ್: ಪ್ರತಿಯೊಂದೂ ಪ್ರವಾಹವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ) ಮತ್ತು {E} V ಮೂಲದೊಂದಿಗೆ (ವೋಲ್ಟ್: ತಳ್ಳುವಿಕೆ).","sw.bLab":"ಒಂದು ಪ್ರಯೋಗಾಲಯ ಸೇತುವೆ: P = {P}, Q = {Q}, R = {R} Ω ಮತ್ತು ಅಜ್ಞಾತ X = {X} Ω (ಓಮ್: ಪ್ರತಿಯೊಂದೂ ಪ್ರವಾಹವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ), {E} V ಕೋಶ (ವೋಲ್ಟ್: ತಳ್ಳುವಿಕೆ), ಮಧ್ಯದಲ್ಲಿ ಗ್ಯಾಲ್ವನೋಮೀಟರ್ G.","sw.bRules":"<b>ಕಿರ್ಚಾಫ್ ನಿಯಮಗಳು</b>: ಸಂಧಿಗೆ ಬರುವ ಪ್ರವಾಹ = ಹೊರಹೋಗುವ ಪ್ರವಾಹ; ಒಂದು ಕುಣಿಕೆಯ ಸುತ್ತ, ಪಡೆದ ತಳ್ಳುವಿಕೆ = ಬಳಸಿದ ತಳ್ಳುವಿಕೆ. ಸೇತುವೆಯಲ್ಲಿ ಪಕ್ಕಪಕ್ಕ ಎರಡು ದಾರಿಗಳಿವೆ; G ಅವುಗಳ ಮಧ್ಯಬಿಂದುಗಳಾದ B ಮತ್ತು D ಯನ್ನು ಜೋಡಿಸುತ್ತದೆ.","sw.bZero":"0 V ಮೂಲದೊಂದಿಗೆ ಏನೂ ಹರಿಯುವುದಿಲ್ಲ. ಕೆಳಗಿನ ಸಮತೋಲನ ನಿಯಮ ಮೂಲದ ವೋಲ್ಟೇಜ್ ಮೇಲೆ ಅವಲಂಬಿಸಿಲ್ಲ.","sw.bVolt":"B ನಲ್ಲಿ {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D ನಲ್ಲಿ {E} × {X} ÷ ({R} + {X}) {eD} {VD}. ವ್ಯತ್ಯಾಸ: <b>{dV}</b>, ಆದ್ದರಿಂದ G {Ig} ತೋರಿಸುತ್ತದೆ.","sw.bVoltU":"B ನಲ್ಲಿ {E} × {Q} ÷ ({P} + {Q}) {eB} {VB}; D ನಲ್ಲಿ {E} × {X} ÷ ({R} + {X}) {eD} {VD}. ವ್ಯತ್ಯಾಸ: <b>{dV}</b>, ಆದ್ದರಿಂದ G {Ig} ತೋರಿಸುತ್ತದೆ (m = ಸಾವಿರದಲ್ಲಿ ಒಂದು, µ = ಹತ್ತು ಲಕ್ಷದಲ್ಲಿ ಒಂದು).","sw.bal":"ಸೇತುವೆ <b>ಸಮತೋಲನದಲ್ಲಿದೆ</b>: P ÷ Q = R ÷ X, ಆದ್ದರಿಂದ B ಮತ್ತು D ಸಮ, G ಮೂಲಕ ಪ್ರವಾಹ ಹರಿಯುವುದಿಲ್ಲ.","sw.unbal":"ಸಮತೋಲನದಲ್ಲಿಲ್ಲ. ಸಮತೋಲನಕ್ಕೆ X = R × Q ÷ P = {R} × {Q} ÷ {P} {e} <b>{Xb} Ω</b> ಬೇಕು; ಆಗ G 0 ತೋರಿಸುತ್ತದೆ.","sw.amp":"ಸಣ್ಣ ಹಿಗ್ಗುವಿಕೆಗಳು ಈ ಚಿಕ್ಕ ಔಟ್‌ಪುಟ್ ಕೊಡುತ್ತವೆ, ಅದನ್ನು ವರ್ಧಿಸಲಾಗುತ್ತದೆ.","sw.tryB":"ಪ್ರಯತ್ನಿಸಿ: G ಸೊನ್ನೆ ತೋರಿಸಿ \"ಸಮತೋಲನ\" ಕಾಣಿಸುವವರೆಗೆ X ಸರಿಸಿ.","sw.car":"ಕಾರಿನ ಆಲ್ಟರ್ನೇಟರ್ ({E1} V, {R1} Ω ತಂತಿಗಳ ಮೂಲಕ) ಮತ್ತು ಅದರ ಬ್ಯಾಟರಿ ({E2} V, ಒಳಗೆ {R2} Ω) ಎರಡೂ ಹೆಡ್‌ಲ್ಯಾಂಪ್‌ಗಳಿಗೆ ({R3} Ω) ವಿದ್ಯುತ್ ಕೊಡುತ್ತವೆ. V: ವೋಲ್ಟ್, ತಳ್ಳುವಿಕೆ; Ω: ಓಮ್, ಪ್ರವಾಹವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ.","sw.torch":"ಒಂದು ಟಾರ್ಚ್‌ನಲ್ಲಿ ಹೊಸ ಕೋಶ ({E1} V, ಒಳಗೆ {R1} Ω) ಮತ್ತು ಹಳೆಯ ಕೋಶ ({E2} V, ಒಳಗೆ {R2} Ω) ಪಕ್ಕಪಕ್ಕ ಇದ್ದು {R3} Ω ಬಲ್ಬ್ ಬೆಳಗಿಸುತ್ತವೆ. V: ವೋಲ್ಟ್, ತಳ್ಳುವಿಕೆ; Ω: ಓಮ್, ಪ್ರವಾಹವನ್ನು ಎಷ್ಟು ತಡೆಯುತ್ತದೆ.","sw.rules":"<b>ಕಿರ್ಚಾಫ್ ನಿಯಮಗಳು</b>: ಸಂಧಿಯಲ್ಲಿ ಬರುವ ಪ್ರವಾಹ = ಹೋಗುವ ಪ್ರವಾಹ (ಕೊಳವೆಗಳು ಕವಲೊಡೆಯುವಲ್ಲಿ ನೀರಿನಂತೆ); ಒಂದು ಕುಣಿಕೆಯ ಸುತ್ತ, ಪಡೆದ ತಳ್ಳುವಿಕೆ = ಬಳಸಿದ ತಳ್ಳುವಿಕೆ.","sw.zero":"ಎರಡೂ ತಳ್ಳುವಿಕೆಗಳು 0, ಆದ್ದರಿಂದ ಎಲ್ಲಿಯೂ ಪ್ರವಾಹ ಹರಿಯುವುದಿಲ್ಲ.","sw.solveCar":"ಎರಡೂ ನಿಯಮಗಳನ್ನು ಬಿಡಿಸಿದರೆ ಲ್ಯಾಂಪ್‌ಗಳ ಮೇಲೆ {V} V ಸಿಗುತ್ತದೆ. ನಂತರ: ಲ್ಯಾಂಪ್‌ಗಳು {V} ÷ {R3} ≈ <b>{I3} A</b> (ಆಂಪಿಯರ್: ಪ್ರವಾಹ); ಮೂಲ 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; ಮೂಲ 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.solveTorch":"ಎರಡೂ ನಿಯಮಗಳನ್ನು ಬಿಡಿಸಿದರೆ ಬಲ್ಬ್ ಮೇಲೆ {V} V ಸಿಗುತ್ತದೆ. ನಂತರ: ಬಲ್ಬ್ {V} ÷ {R3} ≈ <b>{I3} A</b> (ಆಂಪಿಯರ್: ಪ್ರವಾಹ); ಮೂಲ 1 ({E1} − {V}) ÷ {R1} ≈ {I1} A; ಮೂಲ 2 ({E2} − {V}) ÷ {R2} ≈ {I2} A.","sw.junc":"ಸಂಧಿ ಪರಿಶೀಲನೆ: {I1} + ({I2}) ≈ {I3} A.","sw.chgCar":"ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಪ್ರವಾಹ ಬ್ಯಾಟರಿಯ <b>ಒಳಗೆ</b> ಹರಿಯುತ್ತಿದೆ: ಅದು <b>ಚಾರ್ಜ್</b> ಆಗುತ್ತಿದೆ.","sw.chgTorch":"ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಪ್ರವಾಹ ಹಳೆಯ ಕೋಶದ <b>ಒಳಗೆ</b> ಹರಿದು ಶಕ್ತಿ ವ್ಯರ್ಥವಾಗುತ್ತಿದೆ: ಎರಡೂ ಕೋಶಗಳನ್ನು ಒಟ್ಟಿಗೆ ಬದಲಿಸಿ.","sw.back1":"ಇಲ್ಲಿ ಮೂಲ 1 ಹಿಂದಕ್ಕೆ ತಳ್ಳಲ್ಪಡುತ್ತಿದೆ (ಚಾರ್ಜ್ ಆಗುತ್ತಿದೆ).","sw.both":"ಎರಡೂ ಮೂಲಗಳು ಹೊರೆಗೆ ವಿದ್ಯುತ್ ಕೊಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.","sw.carSafe":"ಕಾರಿನ ಬ್ಯಾಟರಿ ನೂರಾರು ಆಂಪಿಯರ್ ಕೊಡಬಲ್ಲದು: ಎರಡೂ ಟರ್ಮಿನಲ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಲೋಹದ ಉಪಕರಣದಿಂದ ಮುಟ್ಟಬೇಡಿ.","sw.tryUp":"ಪ್ರಯತ್ನಿಸಿ: E₂ ಹೆಚ್ಚಿಸಿ, I₂ ಗುಲಾಬಿ (ಚಾರ್ಜ್ ಆಗುತ್ತಿದೆ) ಯಿಂದ ನೀಲಿಗೆ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tryDown":"ಪ್ರಯತ್ನಿಸಿ: E₂ ಕಡಿಮೆ ಮಾಡಿ, I₂ ಗುಲಾಬಿ ಮತ್ತು ಋಣಾತ್ಮಕವಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಕಿರ್ಚಾಫ್ ನಿಯಮಗಳು ಮತ್ತು ವೀಟ್‌ಸ್ಟೋನ್ ಸೇತುವೆ",
  "fsub":"ಸಂಧಿ ನಿಯಮ: ಸಂಧಿಗೆ ಬರುವ ವಿದ್ಯುತ್ ಪ್ರವಾಹಗಳ ಮೊತ್ತ ಹೊರಹೋಗುವವುಗಳ ಮೊತ್ತಕ್ಕೆ ಸಮ; ಆವರ್ತ ನಿಯಮ: ಯಾವುದೇ ಮುಚ್ಚಿದ ಆವರ್ತದಲ್ಲಿ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲಗಳ ಮೊತ್ತ IR ಇಳಿಕೆಗಳ ಮೊತ್ತಕ್ಕೆ ಸಮ. P/Q = R/X ಆದಾಗ ಸೇತುವೆ ಸಮತೋಲನದಲ್ಲಿ, G ಯಲ್ಲಿ ಪ್ರವಾಹ ಸೊನ್ನೆ",
  "idea":"ಸಂಧಿಯಲ್ಲಿ ಆವೇಶ ಎಂದಿಗೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ, ಆವರ್ತದಲ್ಲಿ ಶಕ್ತಿ ಎಂದಿಗೂ ನಷ್ಟವಾಗುವುದಿಲ್ಲ. ಈ ಎರಡು ನಿಯಮಗಳು ಕೋಶಗಳು ಮತ್ತು ರೋಧಕಗಳ ಯಾವುದೇ ಜಾಲವನ್ನು ಬಿಡಿಸುತ್ತವೆ; ವೀಟ್‌ಸ್ಟೋನ್ ಸೇತುವೆ ಇವುಗಳಿಂದಲೇ ಒಂದು ಪ್ರವಾಹವನ್ನು ಸೊನ್ನೆಗೊಳಿಸಿ ಅಜ್ಞಾತ ರೋಧ ಕಂಡುಹಿಡಿಯುತ್ತದೆ.",
  "p.E1":"ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ E₁ (ಸೇತುವೆ: ಆಕರ E)","p.E2":"ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ E₂","p.R1":"R₁ (ಸೇತುವೆ: P)","p.R2":"R₂ (ಸೇತುವೆ: Q)","p.R3":"R₃, ಹೊರೆ (ಸೇತುವೆ: R)","p.R4":"ಸೇತುವೆ: ಅಜ್ಞಾತ X",
  "ex.car":"🚗 ಚಾರ್ಜ್ ಆಗುತ್ತಿರುವ ಕಾರಿನ ಬ್ಯಾಟರಿ","ex.torch":"🔦 ಹೊಸ ಮತ್ತು ಹಳೆಯ ಕೋಶದ ಟಾರ್ಚ್","ex.strain":"🏗️ ವಿರೂಪಮಾಪಕ ಸೇತುವೆ","ex.lab":"🧪 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಸೇತುವೆ",
  "v.I1":"ಆಕರ 1 ರಿಂದ ಪ್ರವಾಹ I₁","v.I2":"ಆಕರ 2 ರಿಂದ ಪ್ರವಾಹ I₂","v.I3":"ಹೊರೆಯಲ್ಲಿ ಪ್ರವಾಹ I₃","v.V":"ಹೊರೆಯ ತುದಿಗಳ ನಡುವೆ ವೋಲ್ಟೇಜ್","v.P3":"ಹೊರೆಯಲ್ಲಿ ಸಾಮರ್ಥ್ಯ",
  "v.Vbd":"ಸೇತುವೆಯ ನಿರ್ಗಮ V_BD","v.Ig":"ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ಪ್ರವಾಹ I_g","v.Xb":"ಸಮತೋಲನಕ್ಕೆ X","v.bal":"ಸಮತೋಲನದಲ್ಲಿದೆಯೇ?","v.Is":"ಆಕರದಿಂದ ಪ್ರವಾಹ",
  "c.chg":"ಇದು ಚಾರ್ಜ್ ಆಗುತ್ತಿದೆ","c.yes":"ಸಮತೋಲನ: G ಯಲ್ಲಿ ಪ್ರವಾಹವಿಲ್ಲ","c.no":"ಸಮತೋಲನವಿಲ್ಲ","c.junc":"ಸಂಧಿ ನಿಯಮ","c.loop":"ಆವರ್ತ ನಿಯಮ","c.bal":"ಸಮತೋಲನ ನಿಬಂಧನೆ",
  "t1":"ಮೇಲಿನ ಸಂಧಿಯಲ್ಲಿ ಸಂಧಿ ನಿಯಮ: I₁ + I₂ = I₃, ಅಂದರೆ {I1} + ({I2}) = {I3} A. ಋಣ ಪ್ರವಾಹ ಎಂದರೆ ಅದು ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ ಹರಿಯುತ್ತದೆ ಅಷ್ಟೇ.",
  "t2":"ಆಕರ 1 ಮತ್ತು ಹೊರೆಯ ಆವರ್ತದಲ್ಲಿ ಆವರ್ತ ನಿಯಮ: E₁ = I₁R₁ + I₃R₃, ಅಂದರೆ {E1} = {a} + {b} V.",
  "t3":"ಕೇಳಿ: ಋಣ I₂ ಎಂದರೇನು? (ಪ್ರವಾಹ ಆಕರ 2 ರ + ತುದಿಯೊಳಗೆ ಪ್ರವೇಶಿಸುತ್ತದೆ: ಆ ಕೋಶ ಅಥವಾ ಬ್ಯಾಟರಿ ಚಾರ್ಜ್ ಆಗುತ್ತಿದೆ.)",
  "t4.car":"ಆಲ್ಟರ್ನೇಟರ್‌ನ ಹೆಚ್ಚಿನ ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ {I2} ಪ್ರವಾಹವನ್ನು ಬ್ಯಾಟರಿಗೆ ಹಿಂದಕ್ಕೆ ತಳ್ಳಿ ಚಾರ್ಜ್ ಮಾಡುತ್ತದೆ; ಹೆಡ್‌ಲ್ಯಾಂಪ್‌ಗಳು {I3} ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ.",
  "t4.torch":"ಹೊಸ ಮತ್ತು ಹಳೆಯ ಕೋಶಗಳನ್ನು ಸಮಾಂತರವಾಗಿ ಸೇರಿಸಿದರೆ ಶಕ್ತಿ ವ್ಯರ್ಥ: ಸುಮಾರು {I2} ಪ್ರವಾಹ ಬಲ್ಬಿನ ಬದಲು ದುರ್ಬಲ ಕೋಶಕ್ಕೆ ಹೋಗಬಹುದು. ಎರಡೂ ಕೋಶಗಳನ್ನು ಒಟ್ಟಿಗೆ ಬದಲಿಸಿ.",
  "t1b":"ಗ್ಯಾಲ್ವನೋಮೀಟರ್ {Ig} ತೋರಿಸುತ್ತದೆ; ಸೇತುವೆಯ ನಿರ್ಗಮ V_BD = {V}.",
  "t2b":"P/Q = R/X ಆದಾಗ ಸೇತುವೆ ಸಮತೋಲನದಲ್ಲಿರುತ್ತದೆ. ಇಲ್ಲಿ P/Q = {pq}, R/X = {rx}; ಈ ಭುಜಗಳೊಂದಿಗೆ X = {X} Ω ಇರಬೇಕು.",
  "t3b":"ಕೇಳಿ: ಸಮತೋಲನ ಬಿಂದು ಬ್ಯಾಟರಿ ವೋಲ್ಟೇಜ್ ಅಥವಾ ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ಮೇಲೆ ಏಕೆ ಅವಲಂಬಿಸಿಲ್ಲ? (ಸಮತೋಲನದಲ್ಲಿ B ಮತ್ತು D ಒಂದೇ ವಿಭವದಲ್ಲಿವೆ.)",
  "t4.strain":"ತೊಲೆ ಬಾಗಿದಾಗ ವಿರೂಪಮಾಪಕ ಹಿಗ್ಗಿ ಅದರ ರೋಧ ಅತಿ ಸ್ವಲ್ಪ ಏರುತ್ತದೆ; ಸೇತುವೆ ಅದನ್ನು {V} ನಿರ್ಗಮವಾಗಿ ಬದಲಿಸುತ್ತದೆ, ಅದನ್ನು ವರ್ಧಿಸಬಹುದು.",
  "t4.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳು ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ಸೊನ್ನೆ ತೋರಿಸುವವರೆಗೆ R ಬದಲಿಸುತ್ತಾರೆ; ನಂತರ X = R × Q ÷ P. ಈ ಭುಜಗಳೊಂದಿಗೆ ಸಮತೋಲನಕ್ಕೆ X = {X} Ω ಬೇಕು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಆಕರ 1 (E₁ = {E1} V, R₁ = {R1} Ω) ಮತ್ತು ಆಕರ 2 (E₂ = {E2} V, R₂ = {R2} Ω) ಎರಡೂ ಹೊರೆ R₃ = {R3} Ω ಗೆ ಪ್ರವಾಹ ನೀಡುತ್ತವೆ. I₁, I₂, I₃ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1b":"ಫಲಕದಲ್ಲಿ: ವೀಟ್‌ಸ್ಟೋನ್ ಸೇತುವೆಯಲ್ಲಿ P = {P} Ω, Q = {Q} Ω, R = {R} Ω, X = {X} Ω ಮತ್ತು {E} V ಆಕರವಿದೆ. ಸಮತೋಲನ ನೀಡುವ X ಮತ್ತು ಈಗಿನ ನಿರ್ಗಮ V_BD ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ವೀಟ್‌ಸ್ಟೋನ್ ಸೇತುವೆ P = {P} Ω, Q = {Q} Ω, R = {R} Ω ನಲ್ಲಿ ಸಮತೋಲನದಲ್ಲಿದೆ. X ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{Ec} V ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲದ ಚಾರ್ಜರ್ {Eb} V ಬ್ಯಾಟರಿಯನ್ನು ಚಾರ್ಜ್ ಮಾಡುತ್ತದೆ. ಆವರ್ತದ ಒಟ್ಟು ರೋಧ {r} Ω. ಚಾರ್ಜಿಂಗ್ ಪ್ರವಾಹ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3":"ಆವರ್ತ ನಿಯಮ: E_c − E_b = I × r_ಒಟ್ಟು",
  "q4":"ಮೀಟರ್ ಸೇತುವೆಯಲ್ಲಿ ಸಮತೋಲನ ಬಿಂದು {R} Ω ರೋಧ R ಇರುವ ತುದಿಯಿಂದ {l} cm ದೂರದಲ್ಲಿದೆ. ಅಜ್ಞಾತ X ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.s1.car":"ಆಲ್ಟರ್ನೇಟರ್","c.s2.car":"ಕಾರಿನ ಬ್ಯಾಟರಿ","c.s1.torch":"ಹೊಸ ಕೋಶ","c.s2.torch":"ಹಳೆಯ ಕೋಶ",
  "c.ex.car":"ಕಾರಿನ ಚಾರ್ಜಿಂಗ್ ಮಂಡಲ","c.ex.torch":"ಎರಡು ಕೋಶ, ಒಂದು ಬಲ್ಬು","c.ex.strain":"ವಿರೂಪಮಾಪಕ ಸೇತುವೆ","c.ex.lab":"ಪ್ರಯೋಗಾಲಯದ ಸೇತುವೆ"
 }
},
kw:{
  en:{law:["kirchhoff","junction rule","loop rule","wheatstone","bridge","galvanometer","current law","voltage law","kcl","kvl"],
    ex:{car:["car battery","alternator","charging","charger"],torch:["torch","flashlight","two cells","old cell"],strain:["strain gauge","strain","load cell"],lab:["school lab","metre bridge","meter bridge","unknown resistance"]},
    param:{E1:["emf"],R3:["load"],R4:["unknown"]},
    kb:["kirchhoff","junction rule","loop rule","wheatstone","galvanometer","metre bridge","meter bridge","strain gauge","kcl","kvl","two cells in parallel"]},
  es:{law:["kirchhoff","regla de los nudos","regla de las mallas","puente de wheatstone","galvanómetro"],
    ex:{car:["batería del coche","alternador","cargador"],torch:["linterna","dos pilas","pila vieja"],strain:["galga","extensométrica"],lab:["laboratorio escolar","puente de hilo","resistencia desconocida"]},
    param:{E1:["fem"],R3:["carga"],R4:["incógnita"]},
    kb:["kirchhoff","regla de los nudos","regla de las mallas","puente de wheatstone","galvanómetro","galga","puente de hilo"]},
  hi:{law:["किरचॉफ़","किरचॉफ","संधि नियम","पाश नियम","व्हीटस्टोन","धारामापी","मीटर सेतु"],
    ex:{car:["कार की बैटरी","अल्टरनेटर","चार्ज"],torch:["टॉर्च","दो सेल","पुराना सेल"],strain:["विकृति-मापी","विकृति मापी","स्ट्रेन गेज"],lab:["प्रयोगशाला","अज्ञात प्रतिरोध"]},
    param:{E1:["विद्युत वाहक बल"],R4:["अज्ञात"]},
    kb:["किरचॉफ़","किरचॉफ","संधि नियम","पाश नियम","व्हीटस्टोन","धारामापी","मीटर सेतु","विकृति-मापी","स्ट्रेन गेज"]},
  te:{law:["కిర్చాఫ్","సంధి నియమం","లూప్ నియమం","వీట్‌స్టన్","గాల్వనామీటర్","మీటర్ వంతెన"],
    ex:{car:["కారు బ్యాటరీ","ఆల్టర్నేటర్","చార్జ్"],torch:["టార్చ్","రెండు ఘటాలు","పాత ఘటం"],strain:["స్ట్రెయిన్ గేజ్","స్ట్రెయిన్"],lab:["ప్రయోగశాల","తెలియని నిరోధం"]},
    param:{E1:["విద్యుచ్ఛాలక బలం"],R4:["తెలియని"]},
    kb:["కిర్చాఫ్","సంధి నియమం","లూప్ నియమం","వీట్‌స్టన్","గాల్వనామీటర్","మీటర్ వంతెన","స్ట్రెయిన్ గేజ్"]},
  ta:{law:["கிர்ச்சாஃப்","சந்தி விதி","சுற்று விதி","வீட்ஸ்டோன்","கால்வனாமீட்டர்","மீட்டர் சமனச்சுற்று"],
    ex:{car:["கார் மின்கலம்","மின்னாக்கி","மின்னேற்ற"],torch:["கைவிளக்கு","டார்ச்","இரு மின்கலம்","பழைய மின்கலம்"],strain:["திரிபுமானி","திரிபு"],lab:["ஆய்வக","அறியாத மின்தடை"]},
    param:{E1:["மின்னியக்கு விசை"],R4:["அறியாத"]},
    kb:["கிர்ச்சாஃப்","சந்தி விதி","சுற்று விதி","வீட்ஸ்டோன்","கால்வனாமீட்டர்","மீட்டர் சமனச்சுற்று","திரிபுமானி"]},
  kn:{law:["ಕಿರ್ಚಾಫ್","ಸಂಧಿ ನಿಯಮ","ಆವರ್ತ ನಿಯಮ","ವೀಟ್‌ಸ್ಟೋನ್","ಗ್ಯಾಲ್ವನೋಮೀಟರ್","ಮೀಟರ್ ಸೇತುವೆ"],
    ex:{car:["ಕಾರಿನ ಬ್ಯಾಟರಿ","ಆಲ್ಟರ್ನೇಟರ್","ಚಾರ್ಜ್"],torch:["ಟಾರ್ಚ್","ಎರಡು ಕೋಶ","ಹಳೆಯ ಕೋಶ"],strain:["ವಿರೂಪಮಾಪಕ","ಸ್ಟ್ರೈನ್ ಗೇಜ್"],lab:["ಪ್ರಯೋಗಾಲಯ","ಅಜ್ಞಾತ ರೋಧ"]},
    param:{E1:["ವಿದ್ಯುಚ್ಚಾಲಕ ಬಲ"],R4:["ಅಜ್ಞಾತ"]},
    kb:["ಕಿರ್ಚಾಫ್","ಸಂಧಿ ನಿಯಮ","ಆವರ್ತ ನಿಯಮ","ವೀಟ್‌ಸ್ಟೋನ್","ಗ್ಯಾಲ್ವನೋಮೀಟರ್","ಮೀಟರ್ ಸೇತುವೆ","ವಿರೂಪಮಾಪಕ"]}
}
});
})(window.TB);
