// Isomers: Same Formula, Different Structure — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick}=TB;
const ID='isomers', tx=TB.tr(ID);
// molecule as tokens "El x,y[-|=]k": k = index of an earlier heavy atom (C/O only); an H with no k joins the last heavy atom
function mol(s){ const at=[], bd=[], heavy=[]; s.split(' ').forEach(tk=>{ const m=tk.match(/^([CHO])(-?[\d.]+),(-?[\d.]+)(?:([-=])(\d+))?$/); if(!m) return;
  const i=at.length; at.push({e:m[1],x:+m[2],y:+m[3]});
  if(m[4]) bd.push([heavy[+m[5]],i,m[4]==='='?2:1]); else if(m[1]==='H') bd.push([heavy[heavy.length-1],i,1]);
  if(m[1]!=='H') heavy.push(i); }); return {at,bd}; }
const mir=M=>({at:M.at.map(a=>({e:a.e,x:-a.x,y:a.y})),bd:M.bd});   // mirror image
const flip=M=>({at:M.at.map(a=>({e:a.e,x:a.y,y:a.x})),bd:M.bd});   // a tall chain laid on its side
const MOL={
  butane:mol('C0,0 H-1,0 H0,-1 H0,1 C1,0-0 H1,-1 H1,1 C2,0-1 H2,-1 H2,1 C3,0-2 H4,0 H3,-1 H3,1'),
  iso:mol('C0,0 H0,-1 C-1,0-0 H-2,0 H-1,-1 H-1.6,.8 C1,0-0 H2,0 H1,-1 H1.6,.8 C0,1-0 H0,2 H-.8,1.6 H.8,1.6'),
  ethanol:mol('C0,0 H-1,0 H0,-1 H0,1 C1,0-0 H1,-1 H1,1 O2,0-1 H3,0'),
  ether:mol('C0,0 H-1,0 H0,-1 H0,1 O1,0-0 C2,0-1 H3,0 H2,-1 H2,1'),
  glucose:flip(mol('C0,0 H-1,0 O1,-.6=0 C0,1-0 H-1,1 O1,1-2 H2,1 C0,2-2 H1,2 O-1,2-4 H-2,2 C0,3-4 H-1,3 O1,3-6 H2,3 C0,4-6 H-1,4 O1,4-8 H2,4 C0,5-8 H-1,5 H1,5 O0,6-10 H1,6.3')),
  fructose:flip(mol('C0,0 H-1,0 H1,-.3 O0,-1-0 H1,-1.2 C0,1-0 O1,1=2 C0,2-2 H1,2 O-1,2-4 H-2,2 C0,3-4 H-1,3 O1,3-6 H2,3 C0,4-6 H-1,4 O1,4-8 H2,4 C0,5-8 H-1,5 H1,5 O0,6-10 H1,6.3')),
  cis:mol('C0,0 H-.5,-.9 C1.2,0=0 H1.7,-.9 C-.6,.95-0 C-.1,1.9-2 C-.7,2.85-3 C1.8,.95-1 C1.3,1.9-5 C1.9,2.85-6'),
  lacL:mol('C0,0 H0,-1 O-1,0-0 H-2,0 C0,1-0 H-.8,1.6 H.8,1.6 H0,2 C1,0-0 O1.6,-.8=3 O2,.4-3 H3,.4'),
  trans:mol('C0,0 H-.6,-.9 C1.2,0=0 H1.8,.9 C-.6,.95-0 C-1.8,.95-2 C-2.4,1.9-3 C1.8,-.95-1 C3,-.95-5 C3.6,-1.9-6')
};
MOL.lacD=mir(MOL.lacL);
// per example: formula, molar mass, the two molecules, the property compared and its values for A and B
const D={lighter:{F:'C₄H₁₀',M:58,A:'butane',B:'iso',k:'bp',a:-0.5,b:-11.7},sanit:{F:'C₂H₆O',M:46,A:'ethanol',B:'ether',k:'bp',a:78,b:-24},
  honey:{F:'C₆H₁₂O₆',M:180,A:'glucose',B:'fructose',k:'sw',a:0.75,b:1.7},fat:{F:'C₁₈H₃₄O₂',M:282,A:'cis',B:'trans',k:'mp',a:13,b:45},
  mirror:{F:'C₃H₆O₃',M:90,A:'lacL',B:'lacD',k:'or',a:3.8,b:-3.8}};
const J='⁠', CHIR=[['CH₃CH(OH)CH₂CH₃',1],['CH₃CH(OH)CH₃',0],['CH₃CH'+J+'Cl'+J+'CH₂CH₃',1],['CH₃CH₂CH₂OH',0],['CH₃CH(NH₂)C'+J+'O'+J+'OH',1],['H₂N'+J+'CH₂C'+J+'O'+J+'OH',0],['CH₃CH'+J+'Br'+J+'CH₂CH₂CH₃',1],['CH₂Cl₂',0]];
const SUB='₀₁₂₃₄₅₆₇₈₉', sub=n=>String(n).split('').map(d=>SUB[+d]).join('');
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
function info(p,ex){ const d=D[ex.id]||D.lighter, n=p.m/d.M, mB=p.m*p.s/100, mA=p.m-mB;
  return {d,n,mA,mB,nA:mA/d.M,nB:mB/d.M,A:tx(ex.id+'.A'),B:tx(ex.id+'.B'),sw:(1-p.s/100)*d.a+p.s/100*d.b}; }
function drawMol(c,M,cx,cy,bw,bh,t){
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; M.at.forEach(a=>{ x0=Math.min(x0,a.x); x1=Math.max(x1,a.x); y0=Math.min(y0,a.y); y1=Math.max(y1,a.y); });
  const u=Math.min(62,(bw-30)/(x1-x0+1),(bh-20)/(y1-y0+1)), ox=cx-(x0+x1)/2*u, oy=cy-(y0+y1)/2*u, N=M.at.length;
  const shown=t>=999?N:Math.max(1,Math.ceil(clamp((t%8)/4.5,0,1)*N));
  const P=M.at.map((a,i)=>[ox+a.x*u+(i<shown?1.2*Math.sin(t*4+i):0),oy+a.y*u+(i<shown?1.2*Math.cos(t*3.3+i*1.7):0)]);
  M.bd.forEach(([i,j,o])=>{ c.globalAlpha=Math.max(i,j)<shown?1:0.15; c.strokeStyle=o===2?THEME.gold:THEME.muted; c.lineWidth=Math.max(2,u*0.08);
    const dx=P[j][0]-P[i][0], dy=P[j][1]-P[i][1], L=Math.hypot(dx,dy)||1, nx=-dy/L*u*0.07, ny=dx/L*u*0.07;
    if(o===2){ [1,-1].forEach(sg=>{ c.beginPath(); c.moveTo(P[i][0]+nx*sg,P[i][1]+ny*sg); c.lineTo(P[j][0]+nx*sg,P[j][1]+ny*sg); c.stroke(); }); }
    else { c.beginPath(); c.moveTo(P[i][0],P[i][1]); c.lineTo(P[j][0],P[j][1]); c.stroke(); } });
  M.at.forEach((a,i)=>{ const r=u*(a.e==='H'?0.2:0.3); c.globalAlpha=i<shown?1:0.15;
    c.fillStyle=a.e==='C'?'#455a64':a.e==='O'?'#e53935':'#eceff1'; c.beginPath(); c.arc(P[i][0],P[i][1],r,0,7); c.fill();
    c.strokeStyle='#263238'; c.lineWidth=1; c.stroke();
    if(r>=6){ c.fillStyle=a.e==='H'?'#263238':'#fff'; c.font='800 '+Math.round(r*1.15)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(a.e,P[i][0],P[i][1]+1); } });
  c.globalAlpha=1;
}
TB.topic({
id:ID, subj:'chem', ord:32,
hint:["mass"],
route:[{re:'isomer|isómer|isobut|methylpropan|metilpropan|dimethyl ether|éter dimetíl|fructos|cis[- /]?(and |y )?trans|trans[- ]fat|grasas? trans', kw:'rb', s:10}],
formula:'n = m ÷ M · M(A) = M(B)',
params:{ m:{l:'p.m',u:'g',min:1,max:1000,step:1,kind:'mass'}, s:{l:'p.s',u:'%',min:0,max:100,step:1} },
examples:[
  {id:'lighter',set:{m:5,s:30}},
  {id:'sanit',set:{m:92,s:10}},
  {id:'honey',set:{m:100,s:55}},
  {id:'fat',set:{m:100,s:15}},
  {id:'mirror',set:{m:9,s:25}}
],
calc(p){ return {mB:p.m*p.s/100,mA:p.m*(1-p.s/100)}; },
vals(p,r,ex){ const I=info(p,ex), d=I.d, pv=v=>tx('pv.'+d.k,{v:fmt(v)});
  return [[tx('v.F'),d.F],[tx('v.M'),tx('u.gmol',{M:d.M})],[tx('v.n'),tx('u.mol',{n:fmt(I.n)})],[tx('v.mass',{x:I.A}),fmt(I.mA)+' g'],[tx('v.mass',{x:I.B}),fmt(I.mB)+' g'],
    [tx('pk.'+d.k)+' · '+I.A,pv(d.a)],[tx('pk.'+d.k)+' · '+I.B,pv(d.b)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const I=info(p,ex), d=I.d, m=fmt(p.m), pv=v=>tx('pv.'+d.k,{v:fmt(v).replace('-','−')}), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); names, numbers and formulas are filled in with {placeholders}.
  const v={m,sA:fmt(100-p.s),sB:fmt(p.s),A:I.A,B:I.B,F:d.F,M:d.M,n:fmt(I.n),mA:fmt(I.mA),mB:fmt(I.mB),a:fmt(d.a),b:fmt(d.b).replace('-','−'),sw:fmt(I.sw).replace('-','−'),pk:tx('pk.'+d.k),pa:pv(d.a),pb:pv(d.b)};
  out.push((['lighter','sanit','honey','fat','mirror'].includes(ex.id)?S('ex.'+ex.id):undefined)+' '+S('board',v));
  out.push(S('idea',v));
  out.push(S('moles',v));
  out.push(d.k==='sw'?S('sweet',v)
    :d.k==='or'?S(Math.abs(I.sw)<0.05?'rot0':'rot',v)
    :S('prop',v)+(ex.id==='fat'?' '+S('fat'):''));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const I=info(p,ex), d=I.d;
  return [tx('t1',{A:I.A,B:I.B,F:d.F,M:d.M}),tx('t2',{m:fmt(p.m),n:fmt(I.n),mA:fmt(I.mA),mB:fmt(I.mB),A:I.A,B:I.B}),
    tx('t3.'+ex.id,{a:fmt(d.a),b:fmt(d.b),sw:fmt(I.sw)}),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const I=info(p,ex), d=I.d;
  label(c,tx('c.same',{F:d.F}),480,28,THEME.gold,20);
  [[d.A,I.A,d.a,20,THEME.vel],[d.B,I.B,d.b,490,THEME.force]].forEach(([mk,nm,v,x,col],k)=>{
    c.fillStyle=THEME.panel; rr(c,x,54,450,330,16); c.fill(); c.strokeStyle=col; c.lineWidth=3; rr(c,x,54,450,330,16); c.stroke();
    drawMol(c,MOL[mk],x+225,216,430,250,t+k*0.3);
    label(c,nm,x+225,78,col,18);
    label(c,tx('pv.'+d.k,{v:fmt(v)}),x+225,358,THEME.ink,16); });
  // the two are equal in formula, not in shape: a pulsing ≠ between the panels
  if(ex.id==='mirror'){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.moveTo(480,60); c.lineTo(480,180); c.moveTo(480,252); c.lineTo(480,380); c.stroke(); c.setLineDash([]);
    label(c,'C*',194,160,THEME.gold,15); label(c,'C*',766,160,THEME.gold,15); }
  c.fillStyle=THEME.gold; c.font='900 '+Math.round(30+4*Math.sin(t*3))+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('≠',480,216);
  // the everyday object (left) and the share bar (right)
  const ix=24, iy=400; c.fillStyle=THEME.panel; rr(c,ix,iy,130,128,14); c.fill();
  if(ex.id==='lighter'){ c.fillStyle='#e53935'; rr(c,ix+45,iy+50,40,68,8); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(ix+47,iy+38,36,14);
    const f=1+0.2*Math.sin(t*11); c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(ix+65,iy+24,7*f,13*f,0,0,7); c.fill(); c.fillStyle='#fff59d'; c.beginPath(); c.ellipse(ix+65,iy+28,3,6,0,0,7); c.fill(); }
  else if(ex.id==='sanit'){ c.fillStyle='#4fc3f7'; rr(c,ix+40,iy+48,50,72,10); c.fill(); c.fillStyle='#eceff1'; c.fillRect(ix+58,iy+28,14,20); c.fillRect(ix+58,iy+26,30,8);
    const u=(t*0.8)%1; c.fillStyle='rgba(180,230,255,'+(0.8-0.7*u)+')'; c.beginPath(); c.arc(ix+92+u*26,iy+30+u*8,4,0,7); c.fill(); }
  else if(ex.id==='honey'){ c.fillStyle='#ffa000'; rr(c,ix+32,iy+50,66,68,14); c.fill(); c.fillStyle='#8d6e63'; c.fillRect(ix+36,iy+40,58,12);
    const u=(t*0.5)%1; c.fillStyle='#ffb300'; c.beginPath(); c.ellipse(ix+65,iy+52+u*30,5,7,0,0,7); c.fill(); }
  else if(ex.id==='mirror'){ c.fillStyle='#b3e5fc'; rr(c,ix+60,iy+14,10,100,3); c.fill(); c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle';
    const w=4*Math.sin(t*2); c.fillText('🤚',ix+32-w,iy+64); c.fillText('✋',ix+98+w,iy+64); }
  else { c.fillStyle='#eceff1'; c.beginPath(); c.ellipse(ix+65,iy+100,52,14,0,0,7); c.fill(); c.fillStyle='#ffe082'; rr(c,ix+30,iy+58,70,40,6); c.fill();
    c.strokeStyle='#bdbdbd'; c.lineWidth=3; const k=(t*0.6)%1; c.beginPath(); c.moveTo(ix+40+k*50,iy+40); c.lineTo(ix+40+k*50,iy+60); c.stroke(); }
  const bx=180, bw=756, by=416, fB=p.s/100, wA=bw*(1-fB)*(t>=999?1:clamp((t%8)/2,0.3,1));
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,36,10); c.fill();
  c.fillStyle=THEME.vel; c.fillRect(bx,by,bw*(1-fB),36); c.globalAlpha=0.35; c.fillStyle='#fff'; c.fillRect(bx,by,wA,36); c.globalAlpha=1;
  c.fillStyle=THEME.force; c.fillRect(bx+bw*(1-fB),by,bw*fB,36);
  label(c,I.A+' '+fmt(100-p.s)+' % · '+fmt(I.mA)+' g',bx+Math.max(120,bw*(1-fB)/2),by+56,THEME.vel,14);
  label(c,I.B+' '+fmt(p.s)+' % · '+fmt(I.mB)+' g',bx+Math.min(bw-120,bw*(1-fB/2)),by+80,THEME.force,14);
  label(c,tx('c.n',{m:fmt(p.m),M:d.M,n:fmt(I.n)}),bx+bw/2,by+108,THEME.ink,15);
},
problems(p,r,ex){
  const I=info(p,ex), d=I.d;
  const cur={from:true,q:tx('q1',{m:fmt(p.m),F:d.F,s:fmt(p.s),A:I.A,B:I.B}),steps:[tx('s1a',{F:d.F,M:d.M}),`n = ${fmt(p.m)} ÷ ${d.M} = ${fmt(I.n)}`,tx('s1c',{s:fmt(p.s),n:fmt(I.n),nB:fmt(I.nB),nA:fmt(I.nA),A:I.A,B:I.B})],
    ans:tx('a1',{A:I.A,B:I.B,nA:fmt(I.nA),nB:fmt(I.nB)})};
  const c2=pick([4,5,6,8]), h2=2*c2+2, M2=12*c2+h2, k2=pick([0.5,2,3,5]), w2=M2*k2;
  const q2={q:tx('q2',{F:'C'+sub(c2)+'H'+sub(h2),w:fmt(w2)}),steps:[`M = 12 × ${c2} + 1 × ${h2} = ${M2}`,`n = ${fmt(w2)} ÷ ${M2} = ${fmt(k2)}`,tx('s2c')],ans:tx('a2',{k:fmt(k2)})};
  const f3=pick([40,50,60,80]), w3=pick([10,20,25]), sw=f3/100*1.7+(100-f3)/100*0.75;
  const q3={q:tx('q3',{w:w3,p:f3,q:100-f3}),steps:[`${f3} % × 1.7 + ${100-f3} % × 0.75`,`= ${fmt(f3/100*1.7,3)} + ${fmt((100-f3)/100*0.75,3)} = ${fmt(sw,3)}`],ans:tx('a3',{x:fmt(sw,2)})};
  const T4=pick([-20,-5,10,25]), k4=T4<-11.7?0:T4<-0.5?1:2;
  const q4={q:tx('q4',{T:T4}),steps:[tx('s4a',{T:T4}),tx('s4b')],ans:tx('a4.'+k4)};
  const p5=pick([60,70,75,80,90]), a5=3.8, x5=(2*p5-100)/100*a5;
  const q5={q:tx('q5',{p:p5,q:100-p5}),steps:[tx('s5a',{q:100-p5}),`(${p5} − ${100-p5}) % × (+${a5}°) = ${fmt(x5,2)}°`],ans:tx('a5',{x:fmt(x5,2)})};
  const [f6,y6]=pick(CHIR);
  const q6={q:tx('q6',{f:f6}),steps:[tx('s6a'),tx(y6?'s6y':'s6n')],ans:tx(y6?'a6y':'a6n')};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW;
  nums.forEach(n=>{ const pre=x.raw.slice(Math.max(0,n.at-1),n.at), a=after(x,n);
    if(/[A-Za-z]/.test(pre)){ n.kind='used'; return; }   // a subscript inside a formula such as C4H10
    if(!n.kind&&(a.startsWith('%')||starts(a,KW.pct))){ setP('s',n.v); n.kind='used'; }
    else if(n.kind==='mass') setP('m',n.v*n.f*1000);
    else if(!n.kind&&starts(a,KW.gram)){ setP('m',n.v); n.kind='used'; } }); },
tests:[
  ["en","isomers: butane and isobutane in a lighter, 5 g of gas, 30 % isobutane","lighter",{"m":5,"s":30}],
  ["en","ethanol vs dimethyl ether, same formula C2H6O, a 92 g sample","sanit",{"m":92}],
  ["en","glucose and fructose isomers in 100 g of honey, 55 % fructose","honey",{"m":100,"s":55}],
  ["en","cis and trans fats: 100 g of margarine fat with 15 % trans","fat",{"m":100,"s":15}],
  ["en","optical isomers of lactic acid, 9 g sample with 25 % of the D form","mirror",{"m":9,"s":25}],
  ["es","isómeros ópticos del ácido láctico, 30 % de la forma D","mirror",{"s":30}],
  ["hi","लैक्टिक अम्ल के प्रकाशिक समावयवी, 30 प्रतिशत","mirror",{"s":30}],
  ["te","లాక్టిక్ ఆమ్లం దృశా సాదృశ్యకాలు 30 శాతం","mirror",{"s":30}],
  ["ta","லாக்டிக் அமிலத்தின் ஒளிசுழற்சி மாற்றியங்கள் 30 சதவீதம்","mirror",{"s":30}],
  ["kn","ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲದ ದೃಕ್ ಸಮಾಂಗಿಗಳು 30 ಶೇಕಡಾ","mirror",{"s":30}],
  ["es","isómeros: glucosa y fructosa en 200 g de miel","honey",{"m":200}],
  ["es","butano e isobutano en un encendedor, 40 % de isobutano","lighter",{"s":40}],
  ["hi","समावयवी: लाइटर में ब्यूटेन और आइसोब्यूटेन, 5 ग्राम","lighter",{"m":5}],
  ["hi","शहद में ग्लूकोज़ और फ्रुक्टोज़ समावयवी, 60 प्रतिशत फ्रुक्टोज़","honey",{"s":60}],
  ["te","ఇథనాల్ మరియు డైమిథైల్ ఈథర్ సాదృశ్యకాలు, 46 గ్రాములు","sanit",{"m":46}],
  ["ta","சிஸ் மற்றும் டிரான்ஸ் கொழுப்பு மாற்றியங்கள், 20 % டிரான்ஸ்","fat",{"s":20}],
  ["kn","ಜೇನುತುಪ್ಪದಲ್ಲಿ ಗ್ಲೂಕೋಸ್ ಮತ್ತು ಫ್ರಕ್ಟೋಸ್ ಸಮಾಂಗಿಗಳು, 60 % ಫ್ರಕ್ಟೋಸ್","honey",{"s":60}]
],
i18n:{
 en:{
   "sw.ex.lighter":"Lighter gas is a mix of butane and isobutane (keep lighters away from heat).","sw.ex.sanit":"Ethanol is in hand sanitiser; dimethyl ether is a spray-can gas.","sw.ex.honey":"Honey holds two sugars, glucose and fructose.","sw.ex.fat":"Cooking fats can hold cis fats and trans fats.","sw.ex.mirror":"Lactic acid (in sour milk and tired muscles) comes in two mirror-image forms.","sw.board":"On the board: {m} g of a mix, {sA}% {A} and {sB}% {B}.","sw.idea":"<b>Isomers</b> are molecules with exactly the same atoms (here {F}) joined in a different order or shape, like the same LEGO bricks built into two different models. Same atoms, but different properties.","sw.moles":"Both weigh {M} g per mole (a mole is a big, fixed pack of molecules), so {m} g ÷ {M} = <b>{n} mol</b>, whatever the mix: {mA} g of {A} and {mB} g of {B}.","sw.sweet":"But the taste differs: glucose is {a}× as sweet as table sugar and fructose {b}×, so this mix is about <b>{sw}× as sweet</b>.","sw.rot":"They turn special (polarised) light by the same amount in opposite directions: {a}° and {b}°. This mix turns it by about <b>{sw}°</b>.","sw.rot0":"They turn special (polarised) light by the same amount in opposite directions: {a}° and {b}°. This mix turns it by about <b>{sw}°</b>: a 50 : 50 mix cancels out.","sw.prop":"But the shape changes the {pk}: {A} {pa}, while {B} {pb}.","sw.fat":"Trans fats raise heart risk, so many countries limit them.","sw.try":"Try it: drag \"share that is isomer B\" and watch the mass of each isomer change while the total moles stay the same.",
  "name":"Isomers: Same Formula, Different Structure","short":"same CₓHᵧ, new shape",
  "fsub":"isomers have the same molecular formula, so the same molar mass, but their atoms are joined in a different order, so their properties differ",
  "idea":"Count the atoms and two isomers look identical; draw them and they are different molecules. Butane is a straight chain and isobutane is branched; ethanol has an O–H group, dimethyl ether has C–O–C. A different structure gives a different boiling point, melting point or taste.",
  "p.m":"mass of the sample","p.s":"share that is isomer B",
  "ex.lighter":"🔥 Butane vs isobutane in a lighter","ex.sanit":"🧴 Ethanol (sanitiser) vs dimethyl ether (spray gas)","ex.honey":"🍯 Glucose vs fructose in honey","ex.fat":"🧈 Cis vs trans fats in cooking fat",
  "lighter.A":"butane","lighter.B":"isobutane","sanit.A":"ethanol","sanit.B":"dimethyl ether","honey.A":"glucose","honey.B":"fructose","fat.A":"cis fat (oleic acid)","fat.B":"trans fat (elaidic acid)",
  "pk.bp":"boiling point","pk.mp":"melting point","pk.sw":"sweetness",
  "pv.bp":"boils at {v} °C","pv.mp":"melts at {v} °C","pv.sw":"{v}× as sweet as sugar",
  "v.F":"molecular formula","v.M":"molar mass (both)","v.n":"amount in the sample","v.mass":"mass of {x}",
  "u.gmol":"{M} g/mol","u.mol":"{n} mol",
  "t1":"{A} and {B} are both {F}: the same atoms and the same molar mass, {M} g/mol, but joined in a different order.",
  "t2":"{m} g is {n} mol whatever the shape: {mA} g of {A} and {mB} g of {B}.",
  "t3.lighter":"Ask: why add isobutane to lighter gas? (Branching makes the molecule compact, so it boils at {b} °C instead of {a} °C and still turns to gas on a cold day.)",
  "t3.sanit":"Ask: same atoms, so why is ethanol a liquid (boils at {a} °C) but dimethyl ether a gas (boils at {b} °C)? (The O–H group lets ethanol molecules hydrogen-bond to each other.)",
  "t3.honey":"This mix is about {sw}× as sweet as the same mass of table sugar: fructose is about {b}×, glucose about {a}×.",
  "t3.fat":"Ask: why is cis fat an oil at room temperature (melts at {a} °C) but trans fat a solid (melts at {b} °C)? (The cis kink stops the chains packing tightly.)",
  "t4.lighter":"Lighters and camping gas cans hold both isomers as a liquid under pressure. Keep them away from flames and heat.",
  "t4.sanit":"Hand sanitiser is about 70 % ethanol. Dimethyl ether is a propellant in some spray cans and is being tested as a clean fuel.",
  "t4.honey":"Glucose has its C=O at the end of the chain (an aldehyde); fructose has it on carbon 2 (a ketone). Fruit, honey and table sugar contain both.",
  "t4.fat":"Trans fats form when vegetable oils are partly hydrogenated (older vanaspati and margarine). Many countries now limit them because they raise heart risk.",
  "q1":"On the board: {m} g of {F} is {s} % {B} and the rest {A}. How many moles of each isomer are there?",
  "s1a":"Both isomers are {F}, so M = {M} g/mol for each.",
  "s1c":"{B}: {s} % of {n} = {nB}; {A}: the rest = {nA}",
  "a1":"{A}: {nA} mol, {B}: {nB} mol",
  "q2":"Two isomers both have the formula {F}. Find the molar mass and the number of moles in {w} g of either one.",
  "s2c":"The shape does not change the count of atoms, so the answer is the same for every isomer.",
  "a2":"{k} mol of either isomer",
  "q3":"A {w} g spoon of syrup is {p} % fructose and {q} % glucose. Fructose is 1.7× as sweet as table sugar and glucose 0.75×. How sweet is it compared with {w} g of table sugar?",
  "a3":"about {x}× as sweet",
  "q4":"Butane boils at −0.5 °C and isobutane at −11.7 °C. Outside it is {T} °C. Which of them is a gas at normal pressure?",
  "s4a":"Compare {T} °C with each boiling point.",
  "s4b":"Above its boiling point a substance is a gas; below it, a liquid.",
  "a4.0":"Neither: both are liquids","a4.1":"Only isobutane is a gas; butane stays liquid","a4.2":"Both are gases",
  "c.same":"same formula {F}","c.n":"n = {m} ÷ {M} = {n} mol",
  "ex.mirror":"🪞 Mirror-image lactic acid (optical isomers)",
  "mirror.A":"L-(+)-lactic acid",
  "mirror.B":"D-(−)-lactic acid",
  "pk.or":"turns polarised light",
  "pv.or":"{v}°",
  "t3.mirror":"Optical isomers turn plane-polarised light equally but in opposite directions ({a}° and {b}°). This mixture turns it by about {sw}°; a 50 : 50 (racemic) mixture shows 0°. Ask: why do the mirror images cancel?",
  "t4.mirror":"The starred carbon C* is chiral: it holds four different groups (H, OH, CH₃, COOH), so the molecule and its mirror image cannot be laid on top of each other, like your left and right hands. Working muscles make the L form; enzymes and many medicines work with only one hand.",
  "t5":"Stereoisomers have the same bonds but a different 3-D arrangement. Geometrical (cis/trans) isomers need a C=C that cannot rotate, with two different groups on each carbon. Optical isomers need a chiral carbon; they are told apart with a polarimeter.",
  "q5":"A lactic acid sample is {p}% of the (+) form and {q}% of the (−) form. Pure (+) lactic acid turns polarised light by +3.8°. What rotation does the sample show?",
  "s5a":"The {q}% of (−) cancels an equal {q}% of (+)",
  "a5":"about {x}°",
  "q6":"Does {f} have a chiral carbon (and so optical isomers)?",
  "s6a":"Look for a carbon with four different groups attached",
  "s6y":"Yes: the second carbon holds four different groups",
  "s6n":"No: every carbon holds at least two identical groups",
  "a6y":"chiral: it has two optical isomers",
  "a6n":"not chiral: no optical isomers"
 },
 es:{
   "sw.ex.lighter":"El gas de los mecheros es una mezcla de butano e isobutano (mantén los mecheros lejos del calor).","sw.ex.sanit":"El etanol está en el gel desinfectante; el éter dimetílico es un gas de los aerosoles.","sw.ex.honey":"La miel contiene dos azúcares, glucosa y fructosa.","sw.ex.fat":"Las grasas de cocina pueden tener grasas cis y grasas trans.","sw.ex.mirror":"El ácido láctico (en la leche agria y en los músculos cansados) existe en dos formas que son imagen especular.","sw.board":"En el tablero: {m} g de una mezcla, {sA}% de {A} y {sB}% de {B}.","sw.idea":"Los <b>isómeros</b> son moléculas con exactamente los mismos átomos (aquí {F}) unidos en otro orden o forma, como las mismas piezas de LEGO montadas en dos modelos distintos. Mismos átomos, pero propiedades distintas.","sw.moles":"Los dos pesan {M} g por mol (un mol es un paquete grande y fijo de moléculas), así que {m} g ÷ {M} = <b>{n} mol</b>, sea cual sea la mezcla: {mA} g de {A} y {mB} g de {B}.","sw.sweet":"Pero el sabor cambia: la glucosa es {a}× tan dulce como el azúcar de mesa y la fructosa {b}×, así que esta mezcla es unas <b>{sw}× tan dulce</b>.","sw.rot":"Giran la luz especial (polarizada) lo mismo pero en sentidos opuestos: {a}° y {b}°. Esta mezcla la gira unos <b>{sw}°</b>.","sw.rot0":"Giran la luz especial (polarizada) lo mismo pero en sentidos opuestos: {a}° y {b}°. Esta mezcla la gira unos <b>{sw}°</b>: una mezcla 50 : 50 se anula.","sw.prop":"Pero la forma cambia el {pk}: {A} {pa}, mientras que {B} {pb}.","sw.fat":"Las grasas trans aumentan el riesgo para el corazón, por eso muchos países las limitan.","sw.try":"Pruébalo: mueve \"parte que es el isómero B\" y mira cómo cambia la masa de cada isómero mientras los moles totales siguen iguales.",
  "name":"Isómeros: misma fórmula, distinta estructura","short":"mismo CₓHᵧ, otra forma",
  "fsub":"los isómeros tienen la misma fórmula molecular, y por eso la misma masa molar, pero sus átomos se unen en otro orden, así que sus propiedades cambian",
  "idea":"Si cuentas los átomos, dos isómeros parecen iguales; si los dibujas, son moléculas distintas. El butano es una cadena recta y el isobutano es ramificado; el etanol tiene un grupo O–H y el éter dimetílico tiene C–O–C. Otra estructura da otro punto de ebullición, de fusión u otro sabor.",
  "p.m":"masa de la muestra","p.s":"parte que es el isómero B",
  "ex.lighter":"🔥 Butano e isobutano en un encendedor","ex.sanit":"🧴 Etanol (gel desinfectante) y éter dimetílico (gas de aerosol)","ex.honey":"🍯 Glucosa y fructosa en la miel","ex.fat":"🧈 Grasas cis y trans en la grasa de cocina",
  "lighter.A":"butano","lighter.B":"isobutano","sanit.A":"etanol","sanit.B":"éter dimetílico","honey.A":"glucosa","honey.B":"fructosa","fat.A":"grasa cis (ácido oleico)","fat.B":"grasa trans (ácido elaídico)",
  "pk.bp":"punto de ebullición","pk.mp":"punto de fusión","pk.sw":"dulzor",
  "pv.bp":"hierve a {v} °C","pv.mp":"funde a {v} °C","pv.sw":"{v} veces el dulzor del azúcar",
  "v.F":"fórmula molecular","v.M":"masa molar (las dos)","v.n":"cantidad en la muestra","v.mass":"masa de {x}",
  "u.gmol":"{M} g/mol","u.mol":"{n} mol",
  "t1":"El {A} y el {B} son ambos {F}: los mismos átomos y la misma masa molar, {M} g/mol, pero unidos en otro orden.",
  "t2":"{m} g son {n} mol sea cual sea la forma: {mA} g de {A} y {mB} g de {B}.",
  "t3.lighter":"Pregunta: ¿por qué se añade isobutano al gas de encendedor? (Al ramificarse la molécula es más compacta: hierve a {b} °C en vez de {a} °C y sigue pasando a gas en un día frío.)",
  "t3.sanit":"Pregunta: con los mismos átomos, ¿por qué el etanol es líquido (hierve a {a} °C) y el éter dimetílico es gas (hierve a {b} °C)? (El grupo O–H permite puentes de hidrógeno entre moléculas de etanol.)",
  "t3.honey":"Esta mezcla es unas {sw} veces tan dulce como la misma masa de azúcar de mesa: la fructosa unas {b} veces y la glucosa unas {a} veces.",
  "t3.fat":"Pregunta: ¿por qué la grasa cis es un aceite a temperatura ambiente (funde a {a} °C) y la trans es sólida (funde a {b} °C)? (El codo cis impide que las cadenas se apilen bien.)",
  "t4.lighter":"Los encendedores y los cartuchos de camping guardan los dos isómeros como líquido a presión. Mantenlos lejos de llamas y calor.",
  "t4.sanit":"El gel desinfectante tiene cerca de 70 % de etanol. El éter dimetílico es propelente en algunos aerosoles y se prueba como combustible limpio.",
  "t4.honey":"La glucosa tiene su C=O al final de la cadena (un aldehído); la fructosa lo tiene en el carbono 2 (una cetona). La fruta, la miel y el azúcar de mesa tienen las dos.",
  "t4.fat":"Las grasas trans se forman al hidrogenar en parte los aceites vegetales (margarinas antiguas). Muchos países las limitan porque aumentan el riesgo cardiaco.",
  "q1":"En la pizarra: {m} g de {F} son {s} % {B} y el resto {A}. ¿Cuántos moles hay de cada isómero?",
  "s1a":"Los dos isómeros son {F}, así que M = {M} g/mol para cada uno.",
  "s1c":"{B}: {s} % de {n} = {nB}; {A}: el resto = {nA}",
  "a1":"{A}: {nA} mol, {B}: {nB} mol",
  "q2":"Dos isómeros tienen la fórmula {F}. Halla la masa molar y los moles que hay en {w} g de cualquiera de ellos.",
  "s2c":"La forma no cambia el número de átomos, así que el resultado es igual para todos los isómeros.",
  "a2":"{k} mol de cualquiera de los isómeros",
  "q3":"Una cucharada de {w} g de jarabe tiene {p} % de fructosa y {q} % de glucosa. La fructosa es 1.7 veces tan dulce como el azúcar de mesa y la glucosa 0.75. ¿Qué tan dulce es comparada con {w} g de azúcar de mesa?",
  "a3":"unas {x} veces tan dulce",
  "q4":"El butano hierve a −0.5 °C y el isobutano a −11.7 °C. Afuera hay {T} °C. ¿Cuál de ellos es gas a presión normal?",
  "s4a":"Compara {T} °C con cada punto de ebullición.",
  "s4b":"Por encima de su punto de ebullición una sustancia es gas; por debajo, líquido.",
  "a4.0":"Ninguno: los dos son líquidos","a4.1":"Solo el isobutano es gas; el butano sigue líquido","a4.2":"Los dos son gases",
  "c.same":"misma fórmula {F}","c.n":"n = {m} ÷ {M} = {n} mol",
  "ex.mirror":"🪞 Ácido láctico especular (isómeros ópticos)",
  "mirror.A":"ácido L-(+)-láctico",
  "mirror.B":"ácido D-(−)-láctico",
  "pk.or":"gira la luz polarizada",
  "pv.or":"{v}°",
  "t3.mirror":"Los isómeros ópticos giran la luz polarizada lo mismo pero en sentidos opuestos ({a}° y {b}°). Esta mezcla la gira unos {sw}°; una mezcla 50 : 50 (racémica) da 0°. Pregunta: ¿por qué se anulan las imágenes especulares?",
  "t4.mirror":"El carbono marcado C* es quiral: lleva cuatro grupos distintos (H, OH, CH₃, COOH), así que la molécula y su imagen especular no se superponen, como tus manos izquierda y derecha. Los músculos en esfuerzo producen la forma L; las enzimas y muchos medicamentos solo funcionan con una mano.",
  "t5":"Los estereoisómeros tienen los mismos enlaces pero distinta disposición en 3-D. Los geométricos (cis/trans) necesitan un C=C que no gira, con dos grupos distintos en cada carbono. Los ópticos necesitan un carbono quiral; se distinguen con un polarímetro.",
  "q5":"Una muestra de ácido láctico tiene {p}% de forma (+) y {q}% de forma (−). El ácido (+) puro gira la luz polarizada +3.8°. ¿Qué giro muestra la muestra?",
  "s5a":"El {q}% de (−) anula un {q}% igual de (+)",
  "a5":"unos {x}°",
  "q6":"¿Tiene {f} un carbono quiral (y por tanto isómeros ópticos)?",
  "s6a":"Busca un carbono con cuatro grupos distintos unidos",
  "s6y":"Sí: el segundo carbono lleva cuatro grupos distintos",
  "s6n":"No: cada carbono lleva al menos dos grupos iguales",
  "a6y":"quiral: tiene dos isómeros ópticos",
  "a6n":"no quiral: sin isómeros ópticos"
 },
 hi:{
   "sw.ex.lighter":"लाइटर की गैस ब्यूटेन और आइसोब्यूटेन का मिश्रण है (लाइटर को गरमी से दूर रखें)।","sw.ex.sanit":"एथेनॉल हैंड सैनिटाइज़र में होता है; डाइमेथिल ईथर स्प्रे-कैन की गैस है।","sw.ex.honey":"शहद में दो शर्कराएँ होती हैं, ग्लूकोज़ और फ्रक्टोज़।","sw.ex.fat":"खाना पकाने की वसा में सिस वसा और ट्रांस वसा हो सकती हैं।","sw.ex.mirror":"लैक्टिक अम्ल (खट्टे दूध और थकी मांसपेशियों में) दो दर्पण-प्रतिबिंब रूपों में आता है।","sw.board":"बोर्ड पर: {m} g मिश्रण, {sA}% {A} और {sB}% {B}।","sw.idea":"<b>समावयवी</b> ऐसे अणु हैं जिनमें ठीक वही परमाणु (यहाँ {F}) अलग क्रम या आकार में जुड़े होते हैं, जैसे वही LEGO ईंटें दो अलग मॉडलों में बनी हों। वही परमाणु, पर अलग गुण।","sw.moles":"दोनों का भार {M} g प्रति मोल है (मोल अणुओं का एक बड़ा, तय पैकेट है), इसलिए {m} g ÷ {M} = <b>{n} मोल</b>, मिश्रण कैसा भी हो: {mA} g {A} और {mB} g {B}।","sw.sweet":"पर स्वाद अलग है: ग्लूकोज़ खाने की चीनी से {a}× मीठा है और फ्रक्टोज़ {b}×, इसलिए यह मिश्रण लगभग <b>{sw}× मीठा</b> है।","sw.rot":"ये विशेष (ध्रुवित) प्रकाश को बराबर मात्रा में उलटी दिशाओं में घुमाते हैं: {a}° और {b}°। यह मिश्रण उसे लगभग <b>{sw}°</b> घुमाता है।","sw.rot0":"ये विशेष (ध्रुवित) प्रकाश को बराबर मात्रा में उलटी दिशाओं में घुमाते हैं: {a}° और {b}°। यह मिश्रण उसे लगभग <b>{sw}°</b> घुमाता है: 50 : 50 मिश्रण में असर कट जाता है।","sw.prop":"पर आकार से {pk} बदल जाता है: {A} {pa}, जबकि {B} {pb}।","sw.fat":"ट्रांस वसा दिल का खतरा बढ़ाती है, इसलिए कई देश इसे सीमित करते हैं।","sw.try":"करके देखो: \"समावयवी B का हिस्सा\" खिसकाओ और देखो हर समावयवी का द्रव्यमान बदलता है जबकि कुल मोल वही रहते हैं।",
  "name":"समावयवी: एक ही सूत्र, अलग संरचना","short":"एक ही सूत्र, नई संरचना",
  "fsub":"समावयवियों का अणुसूत्र एक ही होता है, इसलिए मोलर द्रव्यमान भी एक ही, पर परमाणु अलग क्रम में जुड़े होते हैं, इसलिए गुण अलग होते हैं",
  "idea":"परमाणु गिनें तो दो समावयवी एक जैसे लगते हैं; संरचना बनाएँ तो वे अलग अणु हैं। ब्यूटेन सीधी शृंखला है और आइसोब्यूटेन शाखित; एथेनॉल में O–H समूह है, डाइमेथिल ईथर में C–O–C। अलग संरचना से क्वथनांक, गलनांक या स्वाद बदल जाता है।",
  "p.m":"नमूने का द्रव्यमान","p.s":"समावयवी B का हिस्सा",
  "ex.lighter":"🔥 लाइटर में ब्यूटेन और आइसोब्यूटेन","ex.sanit":"🧴 एथेनॉल (सैनिटाइज़र) और डाइमेथिल ईथर (स्प्रे गैस)","ex.honey":"🍯 शहद में ग्लूकोज़ और फ्रुक्टोज़","ex.fat":"🧈 खाने की वसा में सिस और ट्रांस वसा",
  "lighter.A":"ब्यूटेन","lighter.B":"आइसोब्यूटेन","sanit.A":"एथेनॉल","sanit.B":"डाइमेथिल ईथर","honey.A":"ग्लूकोज़","honey.B":"फ्रुक्टोज़","fat.A":"सिस वसा (ओलेइक अम्ल)","fat.B":"ट्रांस वसा (इलेडिक अम्ल)",
  "pk.bp":"क्वथनांक","pk.mp":"गलनांक","pk.sw":"मिठास",
  "pv.bp":"{v} °C पर उबलता है","pv.mp":"{v} °C पर पिघलता है","pv.sw":"चीनी से {v} गुना मीठा",
  "v.F":"अणुसूत्र","v.M":"मोलर द्रव्यमान (दोनों का)","v.n":"नमूने में मात्रा","v.mass":"{x} का द्रव्यमान",
  "u.gmol":"{M} ग्राम/मोल","u.mol":"{n} मोल",
  "t1":"{A} और {B} दोनों {F} हैं: वही परमाणु और वही मोलर द्रव्यमान, {M} ग्राम/मोल, पर अलग क्रम में जुड़े हैं।",
  "t2":"संरचना कोई भी हो, {m} ग्राम = {n} मोल: {mA} ग्राम {A} और {mB} ग्राम {B}।",
  "t3.lighter":"पूछें: लाइटर गैस में आइसोब्यूटेन क्यों मिलाते हैं? (शाखा से अणु सघन होता है, इसलिए यह {a} °C की जगह {b} °C पर उबलता है और ठंडे दिन भी गैस बन जाता है।)",
  "t3.sanit":"पूछें: परमाणु वही हैं, फिर एथेनॉल द्रव (क्वथनांक {a} °C) और डाइमेथिल ईथर गैस (क्वथनांक {b} °C) क्यों? (O–H समूह से एथेनॉल के अणुओं में हाइड्रोजन आबंध बनते हैं।)",
  "t3.honey":"यह मिश्रण उतनी ही चीनी से लगभग {sw} गुना मीठा है: फ्रुक्टोज़ लगभग {b} गुना, ग्लूकोज़ लगभग {a} गुना।",
  "t3.fat":"पूछें: सिस वसा कमरे के ताप पर तेल (गलनांक {a} °C) और ट्रांस वसा ठोस (गलनांक {b} °C) क्यों? (सिस का मोड़ शृंखलाओं को पास-पास सटने नहीं देता।)",
  "t4.lighter":"लाइटर और कैंपिंग गैस के डिब्बों में दोनों समावयवी दाब पर द्रव रूप में रहते हैं। इन्हें आग और गर्मी से दूर रखें।",
  "t4.sanit":"हाथ के सैनिटाइज़र में लगभग 70 % एथेनॉल होता है। डाइमेथिल ईथर कुछ स्प्रे डिब्बों में प्रणोदक है और स्वच्छ ईंधन के रूप में परखा जा रहा है।",
  "t4.honey":"ग्लूकोज़ में C=O शृंखला के सिरे पर है (ऐल्डिहाइड); फ्रुक्टोज़ में कार्बन 2 पर (कीटोन)। फल, शहद और चीनी में दोनों होते हैं।",
  "t4.fat":"वनस्पति तेलों के आंशिक हाइड्रोजनीकरण से ट्रांस वसा बनती है (पुराना वनस्पति घी, मार्जरीन)। हृदय रोग का खतरा बढ़ाने के कारण कई देश इसे सीमित करते हैं।",
  "q1":"बोर्ड पर: {F} के {m} ग्राम में {s} % {B} है और बाकी {A}। हर समावयवी के कितने मोल हैं?",
  "s1a":"दोनों समावयवी {F} हैं, इसलिए दोनों का M = {M} ग्राम/मोल।",
  "s1c":"{B}: {n} का {s} % = {nB}; {A}: बाकी = {nA}",
  "a1":"{A}: {nA} मोल, {B}: {nB} मोल",
  "q2":"दो समावयवियों का सूत्र {F} है। मोलर द्रव्यमान और किसी भी एक के {w} ग्राम में मोल ज्ञात करें।",
  "s2c":"संरचना से परमाणुओं की गिनती नहीं बदलती, इसलिए हर समावयवी का उत्तर एक ही है।",
  "a2":"किसी भी समावयवी के {k} मोल",
  "q3":"{w} ग्राम शरबत के एक चम्मच में {p} % फ्रुक्टोज़ और {q} % ग्लूकोज़ है। फ्रुक्टोज़ चीनी से 1.7 गुना और ग्लूकोज़ 0.75 गुना मीठा है। यह {w} ग्राम चीनी की तुलना में कितना मीठा है?",
  "a3":"लगभग {x} गुना मीठा",
  "q4":"ब्यूटेन −0.5 °C पर और आइसोब्यूटेन −11.7 °C पर उबलता है। बाहर {T} °C है। सामान्य दाब पर इनमें से कौन गैस है?",
  "s4a":"{T} °C की तुलना हर क्वथनांक से करें।",
  "s4b":"क्वथनांक से ऊपर पदार्थ गैस होता है; नीचे द्रव।",
  "a4.0":"कोई नहीं: दोनों द्रव हैं","a4.1":"केवल आइसोब्यूटेन गैस है; ब्यूटेन द्रव रहता है","a4.2":"दोनों गैस हैं",
  "c.same":"एक ही सूत्र {F}","c.n":"n = {m} ÷ {M} = {n} मोल",
  "ex.mirror":"🪞 दर्पण-प्रतिबिंब लैक्टिक अम्ल (प्रकाशिक समावयवी)",
  "mirror.A":"L-(+)-लैक्टिक अम्ल",
  "mirror.B":"D-(−)-लैक्टिक अम्ल",
  "pk.or":"ध्रुवित प्रकाश का घूर्णन",
  "pv.or":"{v}°",
  "t3.mirror":"प्रकाशिक समावयवी समतल-ध्रुवित प्रकाश को बराबर पर उलटी दिशाओं में घुमाते हैं ({a}° और {b}°)। यह मिश्रण लगभग {sw}° घुमाता है; 50 : 50 (रेसेमिक) मिश्रण 0° दिखाता है। पूछिए: दर्पण-प्रतिबिंब एक-दूसरे को क्यों निरस्त करते हैं?",
  "t4.mirror":"तारांकित कार्बन C* किरैल है: इस पर चार अलग समूह (H, OH, CH₃, CO⁠OH) हैं, इसलिए अणु और उसका दर्पण-प्रतिबिंब एक-दूसरे पर नहीं बैठते, जैसे बायाँ और दायाँ हाथ। काम करती मांसपेशियाँ L रूप बनाती हैं; एंजाइम और कई दवाएँ केवल एक रूप से काम करती हैं।",
  "t5":"त्रिविम समावयवियों में आबंध समान पर त्रिविम व्यवस्था अलग होती है। ज्यामितीय (सिस/ट्रांस) समावयवता के लिए C=C चाहिए जो घूम न सके, और हर कार्बन पर दो अलग समूह। प्रकाशिक समावयवता के लिए किरैल कार्बन चाहिए; इन्हें ध्रुवणमापी से पहचाना जाता है।",
  "q5":"लैक्टिक अम्ल के एक नमूने में {p}% (+) रूप और {q}% (−) रूप है। शुद्ध (+) लैक्टिक अम्ल ध्रुवित प्रकाश को +3.8° घुमाता है। नमूना कितना घूर्णन दिखाएगा?",
  "s5a":"{q}% (−) रूप उतने ही {q}% (+) रूप को निरस्त करता है",
  "a5":"लगभग {x}°",
  "q6":"क्या {f} में किरैल कार्बन है (और इसलिए प्रकाशिक समावयवी)?",
  "s6a":"ऐसा कार्बन खोजिए जिससे चार अलग समूह जुड़े हों",
  "s6y":"हाँ: दूसरे कार्बन पर चार अलग समूह हैं",
  "s6n":"नहीं: हर कार्बन पर कम से कम दो समान समूह हैं",
  "a6y":"किरैल: इसके दो प्रकाशिक समावयवी हैं",
  "a6n":"किरैल नहीं: कोई प्रकाशिक समावयवी नहीं"
 },
 te:{
   "sw.ex.lighter":"లైటర్ వాయువు బ్యూటేన్, ఐసోబ్యూటేన్ మిశ్రమం (లైటర్లను వేడికి దూరంగా ఉంచండి).","sw.ex.sanit":"ఇథనాల్ హ్యాండ్ శానిటైజర్‌లో ఉంటుంది; డైమిథైల్ ఈథర్ స్ప్రే డబ్బా వాయువు.","sw.ex.honey":"తేనెలో రెండు చక్కెరలు ఉంటాయి, గ్లూకోజ్, ఫ్రక్టోజ్.","sw.ex.fat":"వంట కొవ్వుల్లో సిస్ కొవ్వులు, ట్రాన్స్ కొవ్వులు ఉండవచ్చు.","sw.ex.mirror":"లాక్టిక్ ఆమ్లం (పుల్లని పాలలో, అలసిన కండరాలలో) రెండు దర్పణ ప్రతిబింబ రూపాల్లో ఉంటుంది.","sw.board":"బోర్డుపై: {m} g మిశ్రమం, {sA}% {A}, {sB}% {B}.","sw.idea":"<b>సాదృశ్యకాలు</b> అంటే సరిగ్గా అవే పరమాణువులు (ఇక్కడ {F}) వేరే క్రమంలో లేదా ఆకారంలో కలిసిన అణువులు, అవే LEGO ఇటుకలతో రెండు వేర్వేరు నమూనాలు కట్టినట్లు. అవే పరమాణువులు, కానీ వేర్వేరు గుణాలు.","sw.moles":"రెండింటి బరువు మోల్‌కు {M} g (మోల్ అంటే అణువుల పెద్ద, స్థిరమైన ప్యాకెట్), కాబట్టి {m} g ÷ {M} = <b>{n} మోల్</b>, మిశ్రమం ఏదైనా: {mA} g {A}, {mB} g {B}.","sw.sweet":"కానీ రుచి వేరు: గ్లూకోజ్ సాధారణ చక్కెర కంటే {a}× తీపి, ఫ్రక్టోజ్ {b}×, కాబట్టి ఈ మిశ్రమం సుమారు <b>{sw}× తీపి</b>.","sw.rot":"అవి ప్రత్యేక (ధ్రువిత) కాంతిని సమానంగా వ్యతిరేక దిశల్లో తిప్పుతాయి: {a}°, {b}°. ఈ మిశ్రమం దాన్ని సుమారు <b>{sw}°</b> తిప్పుతుంది.","sw.rot0":"అవి ప్రత్యేక (ధ్రువిత) కాంతిని సమానంగా వ్యతిరేక దిశల్లో తిప్పుతాయి: {a}°, {b}°. ఈ మిశ్రమం దాన్ని సుమారు <b>{sw}°</b> తిప్పుతుంది: 50 : 50 మిశ్రమంలో ప్రభావం రద్దవుతుంది.","sw.prop":"కానీ ఆకారం {pk} ను మారుస్తుంది: {A} {pa}, అయితే {B} {pb}.","sw.fat":"ట్రాన్స్ కొవ్వులు గుండె ప్రమాదాన్ని పెంచుతాయి, అందుకే చాలా దేశాలు వాటిని పరిమితం చేస్తాయి.","sw.try":"ప్రయత్నించు: \"సాదృశ్యకం B వాటా\" ను కదిలించి, మొత్తం మోల్స్ అలాగే ఉండగా ప్రతి సాదృశ్యకం ద్రవ్యరాశి మారడం చూడు.",
  "name":"సాదృశ్యకాలు (ఐసోమర్లు): ఒకే సూత్రం, వేరే నిర్మాణం","short":"ఒకే సూత్రం, కొత్త నిర్మాణం",
  "fsub":"సాదృశ్యకాలకు ఒకే అణు సూత్రం, కాబట్టి ఒకే మోలార్ ద్రవ్యరాశి ఉంటుంది; కానీ పరమాణువులు వేరే క్రమంలో కలుస్తాయి, అందుకే ధర్మాలు మారుతాయి",
  "idea":"పరమాణువులు లెక్కిస్తే రెండు సాదృశ్యకాలు ఒకేలా కనిపిస్తాయి; నిర్మాణం గీస్తే అవి వేర్వేరు అణువులు. బ్యూటేన్ తిన్నని గొలుసు, ఐసోబ్యూటేన్ శాఖలు గలది; ఇథనాల్‌లో O–H సమూహం, డైమిథైల్ ఈథర్‌లో C–O–C ఉంటాయి. వేరే నిర్మాణం వల్ల బాష్పీభవన స్థానం, ద్రవీభవన స్థానం లేదా రుచి మారుతుంది.",
  "p.m":"నమూనా ద్రవ్యరాశి","p.s":"సాదృశ్యకం B వాటా",
  "ex.lighter":"🔥 లైటర్‌లో బ్యూటేన్, ఐసోబ్యూటేన్","ex.sanit":"🧴 ఇథనాల్ (శానిటైజర్), డైమిథైల్ ఈథర్ (స్ప్రే వాయువు)","ex.honey":"🍯 తేనెలో గ్లూకోజ్, ఫ్రక్టోజ్","ex.fat":"🧈 వంట కొవ్వులో సిస్, ట్రాన్స్ కొవ్వులు",
  "lighter.A":"బ్యూటేన్","lighter.B":"ఐసోబ్యూటేన్","sanit.A":"ఇథనాల్","sanit.B":"డైమిథైల్ ఈథర్","honey.A":"గ్లూకోజ్","honey.B":"ఫ్రక్టోజ్","fat.A":"సిస్ కొవ్వు (ఓలియిక్ ఆమ్లం)","fat.B":"ట్రాన్స్ కొవ్వు (ఎలైడిక్ ఆమ్లం)",
  "pk.bp":"బాష్పీభవన స్థానం","pk.mp":"ద్రవీభవన స్థానం","pk.sw":"తీపి",
  "pv.bp":"{v} °C వద్ద మరుగుతుంది","pv.mp":"{v} °C వద్ద కరుగుతుంది","pv.sw":"చక్కెర కంటే {v} రెట్లు తీపి",
  "v.F":"అణు సూత్రం","v.M":"మోలార్ ద్రవ్యరాశి (రెండింటికీ)","v.n":"నమూనాలో పరిమాణం","v.mass":"{x} ద్రవ్యరాశి",
  "u.gmol":"{M} గ్రా/మోల్","u.mol":"{n} మోల్",
  "t1":"{A}, {B} రెండూ {F}: అవే పరమాణువులు, అదే మోలార్ ద్రవ్యరాశి {M} గ్రా/మోల్, కానీ వేరే క్రమంలో కలిశాయి.",
  "t2":"నిర్మాణం ఏదైనా {m} గ్రా = {n} మోల్: {mA} గ్రా {A}, {mB} గ్రా {B}.",
  "t3.lighter":"అడగండి: లైటర్ వాయువులో ఐసోబ్యూటేన్ ఎందుకు కలుపుతారు? (శాఖల వల్ల అణువు చిన్నగా ముడుచుకుంటుంది, కాబట్టి {a} °C బదులు {b} °C వద్ద మరుగుతుంది; చలి రోజున కూడా వాయువు అవుతుంది.)",
  "t3.sanit":"అడగండి: అవే పరమాణువులు, మరి ఇథనాల్ ద్రవం ({a} °C వద్ద మరుగుతుంది), డైమిథైల్ ఈథర్ వాయువు ({b} °C) ఎందుకు? (O–H సమూహం వల్ల ఇథనాల్ అణువుల మధ్య హైడ్రోజన్ బంధాలు ఏర్పడతాయి.)",
  "t3.honey":"ఈ మిశ్రమం అంతే ద్రవ్యరాశి చక్కెర కంటే సుమారు {sw} రెట్లు తీపి: ఫ్రక్టోజ్ సుమారు {b} రెట్లు, గ్లూకోజ్ సుమారు {a} రెట్లు.",
  "t3.fat":"అడగండి: సిస్ కొవ్వు గది ఉష్ణోగ్రత వద్ద నూనె ({a} °C వద్ద కరుగుతుంది), ట్రాన్స్ కొవ్వు ఘనం ({b} °C) ఎందుకు? (సిస్ వంపు వల్ల గొలుసులు దగ్గరగా పేర్చుకోలేవు.)",
  "t4.lighter":"లైటర్లు, క్యాంపింగ్ గ్యాస్ డబ్బాల్లో రెండు సాదృశ్యకాలు పీడనంలో ద్రవంగా ఉంటాయి. వాటిని మంటకు, వేడికి దూరంగా ఉంచండి.",
  "t4.sanit":"చేతి శానిటైజర్‌లో సుమారు 70 % ఇథనాల్ ఉంటుంది. డైమిథైల్ ఈథర్ కొన్ని స్ప్రే డబ్బాల్లో నెట్టే వాయువు; శుభ్రమైన ఇంధనంగా కూడా పరీక్షిస్తున్నారు.",
  "t4.honey":"గ్లూకోజ్‌లో C=O గొలుసు చివర ఉంటుంది (ఆల్డిహైడ్); ఫ్రక్టోజ్‌లో కార్బన్ 2 పై ఉంటుంది (కీటోన్). పండ్లు, తేనె, చక్కెరలో రెండూ ఉంటాయి.",
  "t4.fat":"కూరగాయల నూనెలను పాక్షికంగా హైడ్రోజనీకరిస్తే ట్రాన్స్ కొవ్వులు ఏర్పడతాయి (పాత వనస్పతి, మార్జరిన్). గుండె జబ్బుల ప్రమాదం పెంచుతాయి కాబట్టి చాలా దేశాలు వాటిని పరిమితం చేస్తున్నాయి.",
  "q1":"బోర్డుపై: {F} {m} గ్రాములలో {s} % {B}, మిగతాది {A}. ఒక్కో సాదృశ్యకం ఎన్ని మోల్‌లు?",
  "s1a":"రెండు సాదృశ్యకాలూ {F}, కాబట్టి ఒక్కోదానికి M = {M} గ్రా/మోల్.",
  "s1c":"{B}: {n} లో {s} % = {nB}; {A}: మిగతాది = {nA}",
  "a1":"{A}: {nA} మోల్, {B}: {nB} మోల్",
  "q2":"రెండు సాదృశ్యకాల సూత్రం {F}. మోలార్ ద్రవ్యరాశి, ఏదైనా ఒకదాని {w} గ్రాములలో మోల్‌ల సంఖ్య కనుగొనండి.",
  "s2c":"నిర్మాణం పరమాణువుల సంఖ్యను మార్చదు, కాబట్టి ప్రతి సాదృశ్యకానికీ జవాబు ఒకటే.",
  "a2":"ఏ సాదృశ్యకమైనా {k} మోల్",
  "q3":"{w} గ్రా సిరప్ చెంచాలో {p} % ఫ్రక్టోజ్, {q} % గ్లూకోజ్ ఉన్నాయి. ఫ్రక్టోజ్ చక్కెర కంటే 1.7 రెట్లు, గ్లూకోజ్ 0.75 రెట్లు తీపి. ఇది {w} గ్రా చక్కెరతో పోలిస్తే ఎంత తీపి?",
  "a3":"సుమారు {x} రెట్లు తీపి",
  "q4":"బ్యూటేన్ −0.5 °C వద్ద, ఐసోబ్యూటేన్ −11.7 °C వద్ద మరుగుతాయి. బయట {T} °C ఉంది. సాధారణ పీడనంలో వీటిలో ఏది వాయువు?",
  "s4a":"{T} °C ను ప్రతి బాష్పీభవన స్థానంతో పోల్చండి.",
  "s4b":"బాష్పీభవన స్థానం కంటే పైన పదార్థం వాయువు; కింద ద్రవం.",
  "a4.0":"ఏదీ కాదు: రెండూ ద్రవాలే","a4.1":"ఐసోబ్యూటేన్ మాత్రమే వాయువు; బ్యూటేన్ ద్రవంగా ఉంటుంది","a4.2":"రెండూ వాయువులే",
  "c.same":"ఒకే సూత్రం {F}","c.n":"n = {m} ÷ {M} = {n} మోల్",
  "ex.mirror":"🪞 దర్పణ ప్రతిబింబ లాక్టిక్ ఆమ్లం (దృశా సాదృశ్యకాలు)",
  "mirror.A":"L-(+)-లాక్టిక్ ఆమ్లం",
  "mirror.B":"D-(−)-లాక్టిక్ ఆమ్లం",
  "pk.or":"ధ్రువిత కాంతి భ్రమణం",
  "pv.or":"{v}°",
  "t3.mirror":"దృశా సాదృశ్యకాలు సమతల ధ్రువిత కాంతిని సమానంగా కానీ వ్యతిరేక దిశల్లో తిప్పుతాయి ({a}°, {b}°). ఈ మిశ్రమం సుమారు {sw}° తిప్పుతుంది; 50 : 50 (రెసిమిక్) మిశ్రమం 0° చూపుతుంది. అడగండి: దర్పణ ప్రతిబింబాలు ఎందుకు రద్దవుతాయి?",
  "t4.mirror":"నక్షత్ర గుర్తు గల కార్బన్ C* కైరల్: దానికి నాలుగు వేర్వేరు సమూహాలు (H, OH, CH₃, CO⁠OH) ఉన్నాయి, కాబట్టి అణువు, దాని దర్పణ ప్రతిబింబం ఒకదానిపై ఒకటి సరిపోవు, ఎడమ కుడి చేతుల్లా. పనిచేసే కండరాలు L రూపం తయారు చేస్తాయి; ఎంజైములు, చాలా మందులు ఒక రూపంతోనే పనిచేస్తాయి.",
  "t5":"త్రిమితీయ సాదృశ్యకాలకు అవే బంధాలు కానీ వేరే త్రిమితీయ అమరిక. జ్యామితీయ (సిస్/ట్రాన్స్) సాదృశ్యానికి తిరగలేని C=C, ప్రతి కార్బన్‌పై రెండు వేర్వేరు సమూహాలు కావాలి. దృశా సాదృశ్యానికి కైరల్ కార్బన్ కావాలి; వీటిని ధ్రువణమాపకంతో గుర్తిస్తారు.",
  "q5":"ఒక లాక్టిక్ ఆమ్ల నమూనాలో {p}% (+) రూపం, {q}% (−) రూపం ఉన్నాయి. శుద్ధ (+) లాక్టిక్ ఆమ్లం ధ్రువిత కాంతిని +3.8° తిప్పుతుంది. నమూనా ఎంత భ్రమణం చూపుతుంది?",
  "s5a":"{q}% (−) రూపం అంతే {q}% (+) రూపాన్ని రద్దు చేస్తుంది",
  "a5":"సుమారు {x}°",
  "q6":"{f} లో కైరల్ కార్బన్ ఉందా (అంటే దృశా సాదృశ్యకాలు ఉన్నాయా)?",
  "s6a":"నాలుగు వేర్వేరు సమూహాలు అతికిన కార్బన్ కోసం చూడండి",
  "s6y":"అవును: రెండో కార్బన్‌పై నాలుగు వేర్వేరు సమూహాలు ఉన్నాయి",
  "s6n":"లేదు: ప్రతి కార్బన్‌పై కనీసం రెండు ఒకే సమూహాలు ఉన్నాయి",
  "a6y":"కైరల్: దానికి రెండు దృశా సాదృశ్యకాలు ఉన్నాయి",
  "a6n":"కైరల్ కాదు: దృశా సాదృశ్యకాలు లేవు"
 },
 ta:{
   "sw.ex.lighter":"லைட்டர் வாயு பியூட்டேன், ஐசோபியூட்டேன் கலவை (லைட்டர்களை வெப்பத்திலிருந்து தள்ளி வையுங்கள்).","sw.ex.sanit":"எத்தனால் கை சுத்திகரிப்பானில் உள்ளது; டைமெத்தில் ஈதர் ஒரு தெளிப்பான் டப்பா வாயு.","sw.ex.honey":"தேனில் இரண்டு சர்க்கரைகள் உள்ளன, குளுக்கோஸ், ஃபிரக்டோஸ்.","sw.ex.fat":"சமையல் கொழுப்புகளில் சிஸ் கொழுப்புகளும் டிரான்ஸ் கொழுப்புகளும் இருக்கலாம்.","sw.ex.mirror":"லாக்டிக் அமிலம் (புளித்த பாலிலும் களைத்த தசைகளிலும்) இரண்டு ஆடிப் பிம்ப வடிவங்களில் உள்ளது.","sw.board":"பலகையில்: {m} g கலவை, {sA}% {A}, {sB}% {B}.","sw.idea":"<b>மாற்றியங்கள்</b> என்பவை சரியாக அதே அணுக்கள் (இங்கு {F}) வேறு வரிசையில் அல்லது வடிவில் இணைந்த மூலக்கூறுகள், அதே LEGO கட்டைகளால் இரண்டு வேறு மாதிரிகள் கட்டியது போல. அதே அணுக்கள், ஆனால் வேறு பண்புகள்.","sw.moles":"இரண்டும் ஒரு மோலுக்கு {M} g எடை (மோல் என்பது மூலக்கூறுகளின் பெரிய, நிலையான தொகுப்பு), எனவே {m} g ÷ {M} = <b>{n} மோல்</b>, கலவை எதுவானாலும்: {mA} g {A}, {mB} g {B}.","sw.sweet":"ஆனால் சுவை வேறு: குளுக்கோஸ் சாதாரண சர்க்கரையைவிட {a}× இனிப்பு, ஃபிரக்டோஸ் {b}×, எனவே இந்தக் கலவை சுமார் <b>{sw}× இனிப்பு</b>.","sw.rot":"அவை சிறப்பு (தளவிளைவு) ஒளியை சம அளவில் எதிர்த் திசைகளில் சுழற்றுகின்றன: {a}°, {b}°. இந்தக் கலவை அதை சுமார் <b>{sw}°</b> சுழற்றுகிறது.","sw.rot0":"அவை சிறப்பு (தளவிளைவு) ஒளியை சம அளவில் எதிர்த் திசைகளில் சுழற்றுகின்றன: {a}°, {b}°. இந்தக் கலவை அதை சுமார் <b>{sw}°</b> சுழற்றுகிறது: 50 : 50 கலவையில் விளைவு ஈடாகிவிடுகிறது.","sw.prop":"ஆனால் வடிவம் {pk} ஐ மாற்றுகிறது: {A} {pa}, ஆனால் {B} {pb}.","sw.fat":"டிரான்ஸ் கொழுப்புகள் இதய ஆபத்தைக் கூட்டுகின்றன, எனவே பல நாடுகள் அவற்றைக் கட்டுப்படுத்துகின்றன.","sw.try":"முயன்று பார்: \"மாற்றியம் B இன் பங்கு\" ஐ நகர்த்தி, மொத்த மோல்கள் மாறாமல் இருக்க ஒவ்வொரு மாற்றியத்தின் நிறையும் மாறுவதைப் பார்.",
  "name":"மாற்றியங்கள்: ஒரே வாய்பாடு, வேறு அமைப்பு","short":"ஒரே வாய்பாடு, புதிய அமைப்பு",
  "fsub":"மாற்றியங்களுக்கு ஒரே மூலக்கூறு வாய்பாடு, எனவே ஒரே மோலார் நிறை; ஆனால் அணுக்கள் வேறு வரிசையில் இணைந்திருப்பதால் பண்புகள் மாறுகின்றன",
  "idea":"அணுக்களை எண்ணினால் இரண்டு மாற்றியங்களும் ஒன்றுபோல் தெரியும்; அமைப்பை வரைந்தால் அவை வெவ்வேறு மூலக்கூறுகள். பியூட்டேன் நேர்ச் சங்கிலி, ஐசோபியூட்டேன் கிளைச் சங்கிலி; எத்தனாலில் O–H தொகுதி, டைமெத்தில் ஈதரில் C–O–C உள்ளது. வேறு அமைப்பு கொதிநிலை, உருகுநிலை அல்லது சுவையை மாற்றுகிறது.",
  "p.m":"மாதிரியின் நிறை","p.s":"மாற்றியம் B இன் பங்கு",
  "ex.lighter":"🔥 லைட்டரில் பியூட்டேன், ஐசோபியூட்டேன்","ex.sanit":"🧴 எத்தனால் (சானிடைசர்), டைமெத்தில் ஈதர் (தெளிப்பு வாயு)","ex.honey":"🍯 தேனில் குளுக்கோஸ், ஃபிரக்டோஸ்","ex.fat":"🧈 சமையல் கொழுப்பில் சிஸ், டிரான்ஸ் கொழுப்புகள்",
  "lighter.A":"பியூட்டேன்","lighter.B":"ஐசோபியூட்டேன்","sanit.A":"எத்தனால்","sanit.B":"டைமெத்தில் ஈதர்","honey.A":"குளுக்கோஸ்","honey.B":"ஃபிரக்டோஸ்","fat.A":"சிஸ் கொழுப்பு (ஓலியிக் அமிலம்)","fat.B":"டிரான்ஸ் கொழுப்பு (எலைடிக் அமிலம்)",
  "pk.bp":"கொதிநிலை","pk.mp":"உருகுநிலை","pk.sw":"இனிப்பு",
  "pv.bp":"{v} °C இல் கொதிக்கும்","pv.mp":"{v} °C இல் உருகும்","pv.sw":"சர்க்கரையைவிட {v} மடங்கு இனிப்பு",
  "v.F":"மூலக்கூறு வாய்பாடு","v.M":"மோலார் நிறை (இரண்டுக்கும்)","v.n":"மாதிரியில் அளவு","v.mass":"{x} நிறை",
  "u.gmol":"{M} கி/மோல்","u.mol":"{n} மோல்",
  "t1":"{A}, {B} இரண்டும் {F}: அதே அணுக்கள், அதே மோலார் நிறை {M} கி/மோல்; ஆனால் வேறு வரிசையில் இணைந்துள்ளன.",
  "t2":"அமைப்பு எதுவானாலும் {m} கி = {n} மோல்: {mA} கி {A}, {mB} கி {B}.",
  "t3.lighter":"கேளுங்கள்: லைட்டர் வாயுவில் ஐசோபியூட்டேன் ஏன் சேர்க்கிறார்கள்? (கிளைகளால் மூலக்கூறு சுருக்கமாகிறது; அதனால் {a} °C க்குப் பதில் {b} °C இல் கொதிக்கிறது, குளிர் நாளிலும் வாயுவாகிறது.)",
  "t3.sanit":"கேளுங்கள்: அதே அணுக்கள்; பின் எத்தனால் ஏன் திரவம் ({a} °C இல் கொதிக்கும்), டைமெத்தில் ஈதர் ஏன் வாயு ({b} °C)? (O–H தொகுதியால் எத்தனால் மூலக்கூறுகளிடையே ஹைட்ரஜன் பிணைப்பு உண்டாகிறது.)",
  "t3.honey":"இந்தக் கலவை அதே நிறைச் சர்க்கரையைவிடச் சுமார் {sw} மடங்கு இனிப்பு: ஃபிரக்டோஸ் சுமார் {b} மடங்கு, குளுக்கோஸ் சுமார் {a} மடங்கு.",
  "t3.fat":"கேளுங்கள்: சிஸ் கொழுப்பு அறை வெப்பநிலையில் எண்ணெய் ({a} °C இல் உருகும்), டிரான்ஸ் கொழுப்பு திடம் ({b} °C) ஏன்? (சிஸ் வளைவு சங்கிலிகளை நெருக்கமாக அடுக்க விடாது.)",
  "t4.lighter":"லைட்டர்களிலும் முகாம் வாயு டப்பாக்களிலும் இரண்டு மாற்றியங்களும் அழுத்தத்தில் திரவமாக இருக்கும். அவற்றைத் தீயிலிருந்தும் வெப்பத்திலிருந்தும் தள்ளி வையுங்கள்.",
  "t4.sanit":"கை சானிடைசரில் சுமார் 70 % எத்தனால் உள்ளது. டைமெத்தில் ஈதர் சில தெளிப்பு டப்பாக்களில் உந்து வாயு; தூய எரிபொருளாகவும் சோதிக்கப்படுகிறது.",
  "t4.honey":"குளுக்கோஸில் C=O சங்கிலியின் முனையில் (ஆல்டிஹைடு); ஃபிரக்டோஸில் கார்பன் 2 இல் (கீட்டோன்). பழம், தேன், சர்க்கரை எல்லாவற்றிலும் இரண்டும் உள்ளன.",
  "t4.fat":"தாவர எண்ணெய்களைப் பகுதியாக ஹைட்ரஜனேற்றம் செய்யும்போது டிரான்ஸ் கொழுப்பு உருவாகிறது (பழைய வனஸ்பதி, மார்கரின்). இதய நோய் அபாயத்தை உயர்த்துவதால் பல நாடுகள் இதைக் கட்டுப்படுத்துகின்றன.",
  "q1":"பலகையில்: {F} இன் {m} கி இல் {s} % {B}, மீதி {A}. ஒவ்வொரு மாற்றியத்திலும் எத்தனை மோல்?",
  "s1a":"இரண்டு மாற்றியங்களும் {F}; எனவே ஒவ்வொன்றுக்கும் M = {M} கி/மோல்.",
  "s1c":"{B}: {n} இல் {s} % = {nB}; {A}: மீதி = {nA}",
  "a1":"{A}: {nA} மோல், {B}: {nB} மோல்",
  "q2":"இரண்டு மாற்றியங்களின் வாய்பாடு {F}. மோலார் நிறையையும், ஏதேனும் ஒன்றின் {w} கி இல் உள்ள மோல்களையும் காண்க.",
  "s2c":"அமைப்பு அணுக்களின் எண்ணிக்கையை மாற்றாது; எனவே எல்லா மாற்றியங்களுக்கும் விடை ஒன்றே.",
  "a2":"எந்த மாற்றியமானாலும் {k} மோல்",
  "q3":"{w} கி சிரப் கரண்டியில் {p} % ஃபிரக்டோஸ், {q} % குளுக்கோஸ் உள்ளது. ஃபிரக்டோஸ் சர்க்கரையைவிட 1.7 மடங்கு, குளுக்கோஸ் 0.75 மடங்கு இனிப்பு. இது {w} கி சர்க்கரையுடன் ஒப்பிட எவ்வளவு இனிப்பு?",
  "a3":"சுமார் {x} மடங்கு இனிப்பு",
  "q4":"பியூட்டேன் −0.5 °C இலும் ஐசோபியூட்டேன் −11.7 °C இலும் கொதிக்கின்றன. வெளியே {T} °C. சாதாரண அழுத்தத்தில் இவற்றில் எது வாயு?",
  "s4a":"{T} °C ஐ ஒவ்வொரு கொதிநிலையுடனும் ஒப்பிடுக.",
  "s4b":"கொதிநிலைக்கு மேல் பொருள் வாயு; கீழே திரவம்.",
  "a4.0":"எதுவுமில்லை: இரண்டும் திரவங்கள்","a4.1":"ஐசோபியூட்டேன் மட்டும் வாயு; பியூட்டேன் திரவமாக இருக்கும்","a4.2":"இரண்டும் வாயுக்கள்",
  "c.same":"ஒரே வாய்பாடு {F}","c.n":"n = {m} ÷ {M} = {n} மோல்",
  "ex.mirror":"🪞 ஆடி பிம்ப லாக்டிக் அமிலம் (ஒளிசுழற்சி மாற்றியங்கள்)",
  "mirror.A":"L-(+)-லாக்டிக் அமிலம்",
  "mirror.B":"D-(−)-லாக்டிக் அமிலம்",
  "pk.or":"தளவிளைவு ஒளியைச் சுழற்றும்",
  "pv.or":"{v}°",
  "t3.mirror":"ஒளிசுழற்சி மாற்றியங்கள் தளவிளைவு ஒளியைச் சமமாக ஆனால் எதிர் திசைகளில் சுழற்றுகின்றன ({a}°, {b}°). இந்தக் கலவை சுமார் {sw}° சுழற்றுகிறது; 50 : 50 (ரெசிமிக்) கலவை 0° காட்டும். கேளுங்கள்: ஆடி பிம்பங்கள் ஏன் ஒன்றையொன்று சமன் செய்கின்றன?",
  "t4.mirror":"நட்சத்திரக் குறியிட்ட கார்பன் C* கைரல்: அதில் நான்கு வெவ்வேறு தொகுதிகள் (H, OH, CH₃, CO⁠OH) உள்ளன; எனவே மூலக்கூறும் அதன் ஆடி பிம்பமும் ஒன்றின் மேல் ஒன்று பொருந்தாது, இடது வலது கைகள் போல. உழைக்கும் தசைகள் L வடிவத்தை உருவாக்குகின்றன; நொதிகளும் பல மருந்துகளும் ஒரு வடிவத்துடன் மட்டுமே செயல்படுகின்றன.",
  "t5":"முப்பரிமாண மாற்றியங்களில் பிணைப்புகள் அதேதான், ஆனால் முப்பரிமாண அமைப்பு வேறு. வடிவியல் (சிஸ்/டிரான்ஸ்) மாற்றியத்துக்குச் சுழல முடியாத C=C, ஒவ்வொரு கார்பனிலும் இரண்டு வெவ்வேறு தொகுதிகள் தேவை. ஒளிசுழற்சி மாற்றியத்துக்குக் கைரல் கார்பன் தேவை; இவை முனைவுமானியால் வேறுபடுத்தப்படுகின்றன.",
  "q5":"ஒரு லாக்டிக் அமில மாதிரியில் {p}% (+) வடிவமும் {q}% (−) வடிவமும் உள்ளன. தூய (+) லாக்டிக் அமிலம் தளவிளைவு ஒளியை +3.8° சுழற்றும். மாதிரி எவ்வளவு சுழற்சி காட்டும்?",
  "s5a":"{q}% (−) வடிவம் அதே {q}% (+) வடிவத்தைச் சமன் செய்கிறது",
  "a5":"சுமார் {x}°",
  "q6":"{f} இல் கைரல் கார்பன் உள்ளதா (எனவே ஒளிசுழற்சி மாற்றியங்கள் உண்டா)?",
  "s6a":"நான்கு வெவ்வேறு தொகுதிகள் இணைந்த கார்பனைத் தேடுங்கள்",
  "s6y":"ஆம்: இரண்டாவது கார்பனில் நான்கு வெவ்வேறு தொகுதிகள் உள்ளன",
  "s6n":"இல்லை: ஒவ்வொரு கார்பனிலும் குறைந்தது இரண்டு ஒரே தொகுதிகள் உள்ளன",
  "a6y":"கைரல்: இதற்கு இரண்டு ஒளிசுழற்சி மாற்றியங்கள் உண்டு",
  "a6n":"கைரல் அல்ல: ஒளிசுழற்சி மாற்றியங்கள் இல்லை"
 },
 kn:{
   "sw.ex.lighter":"ಲೈಟರ್ ಅನಿಲ ಬ್ಯೂಟೇನ್ ಮತ್ತು ಐಸೋಬ್ಯೂಟೇನ್ ಮಿಶ್ರಣ (ಲೈಟರ್‌ಗಳನ್ನು ಶಾಖದಿಂದ ದೂರ ಇಡಿ).","sw.ex.sanit":"ಎಥನಾಲ್ ಹ್ಯಾಂಡ್ ಸ್ಯಾನಿಟೈಸರ್‌ನಲ್ಲಿದೆ; ಡೈಮೀಥೈಲ್ ಈಥರ್ ಸ್ಪ್ರೇ ಡಬ್ಬಿಯ ಅನಿಲ.","sw.ex.honey":"ಜೇನುತುಪ್ಪದಲ್ಲಿ ಎರಡು ಸಕ್ಕರೆಗಳಿವೆ, ಗ್ಲೂಕೋಸ್ ಮತ್ತು ಫ್ರಕ್ಟೋಸ್.","sw.ex.fat":"ಅಡುಗೆ ಕೊಬ್ಬುಗಳಲ್ಲಿ ಸಿಸ್ ಕೊಬ್ಬುಗಳು ಮತ್ತು ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬುಗಳು ಇರಬಹುದು.","sw.ex.mirror":"ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ (ಹುಳಿ ಹಾಲು ಮತ್ತು ದಣಿದ ಸ್ನಾಯುಗಳಲ್ಲಿ) ಎರಡು ದರ್ಪಣ ಪ್ರತಿಬಿಂಬ ರೂಪಗಳಲ್ಲಿ ಇರುತ್ತದೆ.","sw.board":"ಫಲಕದಲ್ಲಿ: {m} g ಮಿಶ್ರಣ, {sA}% {A} ಮತ್ತು {sB}% {B}.","sw.idea":"<b>ಸಮಾಂಗಿಗಳು</b> ಎಂದರೆ ನಿಖರವಾಗಿ ಅದೇ ಪರಮಾಣುಗಳು (ಇಲ್ಲಿ {F}) ಬೇರೆ ಕ್ರಮ ಅಥವಾ ಆಕಾರದಲ್ಲಿ ಜೋಡಣೆಯಾದ ಅಣುಗಳು, ಅದೇ LEGO ಇಟ್ಟಿಗೆಗಳಿಂದ ಎರಡು ಬೇರೆ ಮಾದರಿಗಳನ್ನು ಕಟ್ಟಿದಂತೆ. ಅದೇ ಪರಮಾಣುಗಳು, ಆದರೆ ಬೇರೆ ಗುಣಗಳು.","sw.moles":"ಎರಡರ ತೂಕವೂ ಪ್ರತಿ ಮೋಲ್‌ಗೆ {M} g (ಮೋಲ್ ಎಂದರೆ ಅಣುಗಳ ದೊಡ್ಡ, ನಿಗದಿತ ಕಟ್ಟು), ಆದ್ದರಿಂದ {m} g ÷ {M} = <b>{n} ಮೋಲ್</b>, ಮಿಶ್ರಣ ಹೇಗಿದ್ದರೂ: {mA} g {A} ಮತ್ತು {mB} g {B}.","sw.sweet":"ಆದರೆ ರುಚಿ ಬೇರೆ: ಗ್ಲೂಕೋಸ್ ಸಾಮಾನ್ಯ ಸಕ್ಕರೆಗಿಂತ {a}× ಸಿಹಿ ಮತ್ತು ಫ್ರಕ್ಟೋಸ್ {b}×, ಆದ್ದರಿಂದ ಈ ಮಿಶ್ರಣ ಸುಮಾರು <b>{sw}× ಸಿಹಿ</b>.","sw.rot":"ಅವು ವಿಶೇಷ (ಧ್ರುವೀಕೃತ) ಬೆಳಕನ್ನು ಸಮ ಪ್ರಮಾಣದಲ್ಲಿ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ತಿರುಗಿಸುತ್ತವೆ: {a}° ಮತ್ತು {b}°. ಈ ಮಿಶ್ರಣ ಅದನ್ನು ಸುಮಾರು <b>{sw}°</b> ತಿರುಗಿಸುತ್ತದೆ.","sw.rot0":"ಅವು ವಿಶೇಷ (ಧ್ರುವೀಕೃತ) ಬೆಳಕನ್ನು ಸಮ ಪ್ರಮಾಣದಲ್ಲಿ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ತಿರುಗಿಸುತ್ತವೆ: {a}° ಮತ್ತು {b}°. ಈ ಮಿಶ್ರಣ ಅದನ್ನು ಸುಮಾರು <b>{sw}°</b> ತಿರುಗಿಸುತ್ತದೆ: 50 : 50 ಮಿಶ್ರಣದಲ್ಲಿ ಪರಿಣಾಮ ರದ್ದಾಗುತ್ತದೆ.","sw.prop":"ಆದರೆ ಆಕಾರ {pk} ಅನ್ನು ಬದಲಿಸುತ್ತದೆ: {A} {pa}, ಆದರೆ {B} {pb}.","sw.fat":"ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬುಗಳು ಹೃದಯದ ಅಪಾಯವನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಅನೇಕ ದೇಶಗಳು ಅವನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತವೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಸಮಾಂಗಿ B ಯ ಪಾಲು\" ಸರಿಸಿ, ಒಟ್ಟು ಮೋಲ್‌ಗಳು ಹಾಗೆಯೇ ಇರುವಾಗ ಪ್ರತಿ ಸಮಾಂಗಿಯ ದ್ರವ್ಯರಾಶಿ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸಮಾಂಗಿಗಳು: ಒಂದೇ ಸೂತ್ರ, ಬೇರೆ ರಚನೆ","short":"ಒಂದೇ ಸೂತ್ರ, ಹೊಸ ರಚನೆ",
  "fsub":"ಸಮಾಂಗಿಗಳಿಗೆ ಒಂದೇ ಅಣು ಸೂತ್ರ, ಆದ್ದರಿಂದ ಒಂದೇ ಮೋಲಾರ್ ರಾಶಿ ಇರುತ್ತದೆ; ಆದರೆ ಪರಮಾಣುಗಳು ಬೇರೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿರುವುದರಿಂದ ಗುಣಗಳು ಬದಲಾಗುತ್ತವೆ",
  "idea":"ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸಿದರೆ ಎರಡು ಸಮಾಂಗಿಗಳು ಒಂದೇ ತರಹ ಕಾಣುತ್ತವೆ; ರಚನೆ ಬರೆದರೆ ಅವು ಬೇರೆ ಅಣುಗಳು. ಬ್ಯೂಟೇನ್ ನೇರ ಸರಪಳಿ, ಐಸೋಬ್ಯೂಟೇನ್ ಕವಲು ಸರಪಳಿ; ಎಥನಾಲ್‌ನಲ್ಲಿ O–H ಗುಂಪು, ಡೈಮೀಥೈಲ್ ಈಥರ್‌ನಲ್ಲಿ C–O–C ಇದೆ. ಬೇರೆ ರಚನೆಯಿಂದ ಕುದಿಬಿಂದು, ದ್ರವನಬಿಂದು ಅಥವಾ ರುಚಿ ಬದಲಾಗುತ್ತದೆ.",
  "p.m":"ಮಾದರಿಯ ರಾಶಿ","p.s":"ಸಮಾಂಗಿ B ಯ ಪಾಲು",
  "ex.lighter":"🔥 ಲೈಟರ್‌ನಲ್ಲಿ ಬ್ಯೂಟೇನ್, ಐಸೋಬ್ಯೂಟೇನ್","ex.sanit":"🧴 ಎಥನಾಲ್ (ಸ್ಯಾನಿಟೈಸರ್), ಡೈಮೀಥೈಲ್ ಈಥರ್ (ಸ್ಪ್ರೇ ಅನಿಲ)","ex.honey":"🍯 ಜೇನುತುಪ್ಪದಲ್ಲಿ ಗ್ಲೂಕೋಸ್, ಫ್ರಕ್ಟೋಸ್","ex.fat":"🧈 ಅಡುಗೆ ಕೊಬ್ಬಿನಲ್ಲಿ ಸಿಸ್, ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬುಗಳು",
  "lighter.A":"ಬ್ಯೂಟೇನ್","lighter.B":"ಐಸೋಬ್ಯೂಟೇನ್","sanit.A":"ಎಥನಾಲ್","sanit.B":"ಡೈಮೀಥೈಲ್ ಈಥರ್","honey.A":"ಗ್ಲೂಕೋಸ್","honey.B":"ಫ್ರಕ್ಟೋಸ್","fat.A":"ಸಿಸ್ ಕೊಬ್ಬು (ಓಲಿಯಿಕ್ ಆಮ್ಲ)","fat.B":"ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬು (ಎಲೈಡಿಕ್ ಆಮ್ಲ)",
  "pk.bp":"ಕುದಿಬಿಂದು","pk.mp":"ದ್ರವನಬಿಂದು","pk.sw":"ಸಿಹಿ",
  "pv.bp":"{v} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ","pv.mp":"{v} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ","pv.sw":"ಸಕ್ಕರೆಗಿಂತ {v} ಪಟ್ಟು ಸಿಹಿ",
  "v.F":"ಅಣು ಸೂತ್ರ","v.M":"ಮೋಲಾರ್ ರಾಶಿ (ಎರಡಕ್ಕೂ)","v.n":"ಮಾದರಿಯಲ್ಲಿ ಪ್ರಮಾಣ","v.mass":"{x} ರಾಶಿ",
  "u.gmol":"{M} ಗ್ರಾಂ/ಮೋಲ್","u.mol":"{n} ಮೋಲ್",
  "t1":"{A} ಮತ್ತು {B} ಎರಡೂ {F}: ಅವೇ ಪರಮಾಣುಗಳು, ಅದೇ ಮೋಲಾರ್ ರಾಶಿ {M} ಗ್ರಾಂ/ಮೋಲ್; ಆದರೆ ಬೇರೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಣೆ.",
  "t2":"ರಚನೆ ಯಾವುದೇ ಇರಲಿ {m} ಗ್ರಾಂ = {n} ಮೋಲ್: {mA} ಗ್ರಾಂ {A}, {mB} ಗ್ರಾಂ {B}.",
  "t3.lighter":"ಕೇಳಿ: ಲೈಟರ್ ಅನಿಲಕ್ಕೆ ಐಸೋಬ್ಯೂಟೇನ್ ಏಕೆ ಸೇರಿಸುತ್ತಾರೆ? (ಕವಲುಗಳಿಂದ ಅಣು ಸಾಂದ್ರವಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ {a} °C ಬದಲು {b} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ, ಚಳಿಯ ದಿನವೂ ಅನಿಲವಾಗುತ್ತದೆ.)",
  "t3.sanit":"ಕೇಳಿ: ಅವೇ ಪರಮಾಣುಗಳು; ಹಾಗಿದ್ದರೆ ಎಥನಾಲ್ ದ್ರವ ({a} °C ನಲ್ಲಿ ಕುದಿಯುತ್ತದೆ), ಡೈಮೀಥೈಲ್ ಈಥರ್ ಅನಿಲ ({b} °C) ಏಕೆ? (O–H ಗುಂಪಿನಿಂದ ಎಥನಾಲ್ ಅಣುಗಳ ನಡುವೆ ಹೈಡ್ರೋಜನ್ ಬಂಧ ಉಂಟಾಗುತ್ತದೆ.)",
  "t3.honey":"ಈ ಮಿಶ್ರಣ ಅಷ್ಟೇ ರಾಶಿಯ ಸಕ್ಕರೆಗಿಂತ ಸುಮಾರು {sw} ಪಟ್ಟು ಸಿಹಿ: ಫ್ರಕ್ಟೋಸ್ ಸುಮಾರು {b} ಪಟ್ಟು, ಗ್ಲೂಕೋಸ್ ಸುಮಾರು {a} ಪಟ್ಟು.",
  "t3.fat":"ಕೇಳಿ: ಸಿಸ್ ಕೊಬ್ಬು ಕೋಣೆಯ ತಾಪದಲ್ಲಿ ಎಣ್ಣೆ ({a} °C ನಲ್ಲಿ ಕರಗುತ್ತದೆ), ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬು ಘನ ({b} °C) ಏಕೆ? (ಸಿಸ್ ಬಾಗು ಸರಪಳಿಗಳನ್ನು ಹತ್ತಿರ ಜೋಡಿಸಲು ಬಿಡುವುದಿಲ್ಲ.)",
  "t4.lighter":"ಲೈಟರ್ ಮತ್ತು ಕ್ಯಾಂಪಿಂಗ್ ಅನಿಲ ಡಬ್ಬಿಗಳಲ್ಲಿ ಎರಡೂ ಸಮಾಂಗಿಗಳು ಒತ್ತಡದಲ್ಲಿ ದ್ರವವಾಗಿರುತ್ತವೆ. ಅವುಗಳನ್ನು ಬೆಂಕಿ ಮತ್ತು ಶಾಖದಿಂದ ದೂರ ಇಡಿ.",
  "t4.sanit":"ಕೈ ಸ್ಯಾನಿಟೈಸರ್‌ನಲ್ಲಿ ಸುಮಾರು 70 % ಎಥನಾಲ್ ಇರುತ್ತದೆ. ಡೈಮೀಥೈಲ್ ಈಥರ್ ಕೆಲವು ಸ್ಪ್ರೇ ಡಬ್ಬಿಗಳಲ್ಲಿ ನೂಕುವ ಅನಿಲ; ಶುದ್ಧ ಇಂಧನವಾಗಿಯೂ ಪರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ.",
  "t4.honey":"ಗ್ಲೂಕೋಸ್‌ನಲ್ಲಿ C=O ಸರಪಳಿಯ ತುದಿಯಲ್ಲಿದೆ (ಆಲ್ಡಿಹೈಡ್); ಫ್ರಕ್ಟೋಸ್‌ನಲ್ಲಿ ಕಾರ್ಬನ್ 2 ರಲ್ಲಿದೆ (ಕೀಟೋನ್). ಹಣ್ಣು, ಜೇನುತುಪ್ಪ, ಸಕ್ಕರೆಯಲ್ಲಿ ಎರಡೂ ಇವೆ.",
  "t4.fat":"ಸಸ್ಯ ಎಣ್ಣೆಗಳನ್ನು ಭಾಗಶಃ ಹೈಡ್ರೋಜನೀಕರಿಸಿದಾಗ ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬು ಉಂಟಾಗುತ್ತದೆ (ಹಳೆಯ ವನಸ್ಪತಿ, ಮಾರ್ಜರಿನ್). ಹೃದಯ ರೋಗದ ಅಪಾಯ ಹೆಚ್ಚಿಸುವುದರಿಂದ ಅನೇಕ ದೇಶಗಳು ಅದನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {F} ನ {m} ಗ್ರಾಂನಲ್ಲಿ {s} % {B}, ಉಳಿದದ್ದು {A}. ಪ್ರತಿ ಸಮಾಂಗಿಯ ಎಷ್ಟು ಮೋಲ್ ಇವೆ?",
  "s1a":"ಎರಡೂ ಸಮಾಂಗಿಗಳು {F}, ಆದ್ದರಿಂದ ಪ್ರತಿಯೊಂದಕ್ಕೂ M = {M} ಗ್ರಾಂ/ಮೋಲ್.",
  "s1c":"{B}: {n} ರ {s} % = {nB}; {A}: ಉಳಿದದ್ದು = {nA}",
  "a1":"{A}: {nA} ಮೋಲ್, {B}: {nB} ಮೋಲ್",
  "q2":"ಎರಡು ಸಮಾಂಗಿಗಳ ಸೂತ್ರ {F}. ಮೋಲಾರ್ ರಾಶಿ ಮತ್ತು ಯಾವುದಾದರೂ ಒಂದರ {w} ಗ್ರಾಂನಲ್ಲಿರುವ ಮೋಲ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s2c":"ರಚನೆ ಪರಮಾಣುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಬದಲಿಸುವುದಿಲ್ಲ; ಆದ್ದರಿಂದ ಎಲ್ಲ ಸಮಾಂಗಿಗಳಿಗೂ ಉತ್ತರ ಒಂದೇ.",
  "a2":"ಯಾವುದೇ ಸಮಾಂಗಿಯ {k} ಮೋಲ್",
  "q3":"{w} ಗ್ರಾಂ ಸಿರಪ್ ಚಮಚದಲ್ಲಿ {p} % ಫ್ರಕ್ಟೋಸ್, {q} % ಗ್ಲೂಕೋಸ್ ಇದೆ. ಫ್ರಕ್ಟೋಸ್ ಸಕ್ಕರೆಗಿಂತ 1.7 ಪಟ್ಟು, ಗ್ಲೂಕೋಸ್ 0.75 ಪಟ್ಟು ಸಿಹಿ. ಇದು {w} ಗ್ರಾಂ ಸಕ್ಕರೆಗೆ ಹೋಲಿಸಿದರೆ ಎಷ್ಟು ಸಿಹಿ?",
  "a3":"ಸುಮಾರು {x} ಪಟ್ಟು ಸಿಹಿ",
  "q4":"ಬ್ಯೂಟೇನ್ −0.5 °C ನಲ್ಲಿ, ಐಸೋಬ್ಯೂಟೇನ್ −11.7 °C ನಲ್ಲಿ ಕುದಿಯುತ್ತವೆ. ಹೊರಗೆ {T} °C ಇದೆ. ಸಾಮಾನ್ಯ ಒತ್ತಡದಲ್ಲಿ ಇವುಗಳಲ್ಲಿ ಯಾವುದು ಅನಿಲ?",
  "s4a":"{T} °C ಅನ್ನು ಪ್ರತಿ ಕುದಿಬಿಂದುವಿನೊಂದಿಗೆ ಹೋಲಿಸಿ.",
  "s4b":"ಕುದಿಬಿಂದುವಿಗಿಂತ ಮೇಲೆ ವಸ್ತು ಅನಿಲ; ಕೆಳಗೆ ದ್ರವ.",
  "a4.0":"ಯಾವುದೂ ಅಲ್ಲ: ಎರಡೂ ದ್ರವಗಳು","a4.1":"ಐಸೋಬ್ಯೂಟೇನ್ ಮಾತ್ರ ಅನಿಲ; ಬ್ಯೂಟೇನ್ ದ್ರವವಾಗಿ ಉಳಿಯುತ್ತದೆ","a4.2":"ಎರಡೂ ಅನಿಲಗಳು",
  "c.same":"ಒಂದೇ ಸೂತ್ರ {F}","c.n":"n = {m} ÷ {M} = {n} ಮೋಲ್",
  "ex.mirror":"🪞 ದರ್ಪಣ ಪ್ರತಿಬಿಂಬ ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ (ದೃಕ್ ಸಮಾಂಗಿಗಳು)",
  "mirror.A":"L-(+)-ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ",
  "mirror.B":"D-(−)-ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ",
  "pk.or":"ಧ್ರುವೀಕೃತ ಬೆಳಕಿನ ಭ್ರಮಣ",
  "pv.or":"{v}°",
  "t3.mirror":"ದೃಕ್ ಸಮಾಂಗಿಗಳು ಸಮತಲ ಧ್ರುವೀಕೃತ ಬೆಳಕನ್ನು ಸಮವಾಗಿ ಆದರೆ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ತಿರುಗಿಸುತ್ತವೆ ({a}°, {b}°). ಈ ಮಿಶ್ರಣ ಸುಮಾರು {sw}° ತಿರುಗಿಸುತ್ತದೆ; 50 : 50 (ರೆಸಿಮಿಕ್) ಮಿಶ್ರಣ 0° ತೋರಿಸುತ್ತದೆ. ಕೇಳಿ: ದರ್ಪಣ ಪ್ರತಿಬಿಂಬಗಳು ಏಕೆ ರದ್ದಾಗುತ್ತವೆ?",
  "t4.mirror":"ನಕ್ಷತ್ರ ಗುರುತಿನ ಕಾರ್ಬನ್ C* ಕೈರಲ್: ಅದಕ್ಕೆ ನಾಲ್ಕು ಬೇರೆ ಗುಂಪುಗಳು (H, OH, CH₃, CO⁠OH) ಇವೆ; ಆದ್ದರಿಂದ ಅಣು ಮತ್ತು ಅದರ ದರ್ಪಣ ಪ್ರತಿಬಿಂಬ ಒಂದರ ಮೇಲೊಂದು ಹೊಂದುವುದಿಲ್ಲ, ಎಡ ಬಲ ಕೈಗಳಂತೆ. ಕೆಲಸ ಮಾಡುವ ಸ್ನಾಯುಗಳು L ರೂಪ ಮಾಡುತ್ತವೆ; ಕಿಣ್ವಗಳು ಮತ್ತು ಹಲವು ಔಷಧಗಳು ಒಂದೇ ರೂಪದೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.",
  "t5":"ತ್ರಿಆಯಾಮ ಸಮಾಂಗಿಗಳಲ್ಲಿ ಬಂಧಗಳು ಅವೇ, ಆದರೆ ತ್ರಿಆಯಾಮ ಜೋಡಣೆ ಬೇರೆ. ಜ್ಯಾಮಿತೀಯ (ಸಿಸ್/ಟ್ರಾನ್ಸ್) ಸಮಾಂಗತೆಗೆ ತಿರುಗಲಾಗದ C=C, ಪ್ರತಿ ಕಾರ್ಬನ್ ಮೇಲೆ ಎರಡು ಬೇರೆ ಗುಂಪುಗಳು ಬೇಕು. ದೃಕ್ ಸಮಾಂಗತೆಗೆ ಕೈರಲ್ ಕಾರ್ಬನ್ ಬೇಕು; ಇವನ್ನು ಧ್ರುವಣಮಾಪಕದಿಂದ ಗುರುತಿಸುತ್ತಾರೆ.",
  "q5":"ಒಂದು ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಮಾದರಿಯಲ್ಲಿ {p}% (+) ರೂಪ ಮತ್ತು {q}% (−) ರೂಪ ಇದೆ. ಶುದ್ಧ (+) ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ ಧ್ರುವೀಕೃತ ಬೆಳಕನ್ನು +3.8° ತಿರುಗಿಸುತ್ತದೆ. ಮಾದರಿ ಎಷ್ಟು ಭ್ರಮಣ ತೋರಿಸುತ್ತದೆ?",
  "s5a":"{q}% (−) ರೂಪ ಅಷ್ಟೇ {q}% (+) ರೂಪವನ್ನು ರದ್ದುಗೊಳಿಸುತ್ತದೆ",
  "a5":"ಸುಮಾರು {x}°",
  "q6":"{f} ನಲ್ಲಿ ಕೈರಲ್ ಕಾರ್ಬನ್ ಇದೆಯೇ (ಅಂದರೆ ದೃಕ್ ಸಮಾಂಗಿಗಳು ಇವೆಯೇ)?",
  "s6a":"ನಾಲ್ಕು ಬೇರೆ ಗುಂಪುಗಳು ಜೋಡಿಸಿದ ಕಾರ್ಬನ್ ಹುಡುಕಿ",
  "s6y":"ಹೌದು: ಎರಡನೇ ಕಾರ್ಬನ್ ಮೇಲೆ ನಾಲ್ಕು ಬೇರೆ ಗುಂಪುಗಳಿವೆ",
  "s6n":"ಇಲ್ಲ: ಪ್ರತಿ ಕಾರ್ಬನ್ ಮೇಲೆ ಕನಿಷ್ಠ ಎರಡು ಒಂದೇ ಗುಂಪುಗಳಿವೆ",
  "a6y":"ಕೈರಲ್: ಇದಕ್ಕೆ ಎರಡು ದೃಕ್ ಸಮಾಂಗಿಗಳಿವೆ",
  "a6n":"ಕೈರಲ್ ಅಲ್ಲ: ದೃಕ್ ಸಮಾಂಗಿಗಳಿಲ್ಲ"
 }
},
kw:{
  en:{law:["isomer","isomerism","structural formula","same molecular formula","same formula","chain isomer","position isomer","functional group isomer","geometric isomer","cis-trans","cis and trans","optical isomer","stereoisomer","enantiomer","chiral"],
    ex:{lighter:["isobutane","lighter","methylpropane","n-butane"],sanit:["dimethyl ether","sanitiser","sanitizer","spray can","ethanol"],honey:["fructose","honey","syrup"],fat:["trans fat","cis fat","margarine","vanaspati","elaidic","oleic"],mirror:["optical isomer","enantiomer","chiral","lactic acid","mirror image","polarimeter"]},
    param:{m:["mass","sample"],s:["share"]},
    pct:["percent","per cent"],gram:["gram"],rb:[]},
  es:{law:["isómero","isomería","fórmula estructural","misma fórmula molecular","misma fórmula","isómero óptico","isómeros ópticos","estereoisómero","quiral"],
    ex:{lighter:["isobutano","encendedor","mechero","metilpropano"],sanit:["éter dimetílico","gel desinfectante","desinfectante de manos","aerosol","etanol"],honey:["fructosa","miel","jarabe"],fat:["grasa trans","grasas trans","grasa cis","margarina","elaídico","oleico"],mirror:["isómeros ópticos","isómero óptico","enantiómero","quiral","ácido láctico"]},
    param:{m:["masa","muestra"],s:["parte"]},
    pct:["por ciento"],gram:["gramo"],rb:[]},
  hi:{law:["समावयव","संरचना सूत्र","एक ही अणुसूत्र","एक ही सूत्र","प्रकाशिक समावयव","त्रिविम समावयव"],
    ex:{lighter:["आइसोब्यूटेन","लाइटर"],sanit:["डाइमेथिल ईथर","सैनिटाइज़र","सैनिटाइजर","एथेनॉल"],honey:["फ्रुक्टोज़","फ्रुक्टोज","फ्रक्टोज","शहद"],fat:["ट्रांस वसा","सिस वसा","वनस्पति घी","मार्जरीन"],mirror:["प्रकाशिक समावयव","किरैल","लैक्टिक अम्ल","दर्पण-प्रतिबिंब"]},
    param:{m:["द्रव्यमान"],s:["हिस्सा"]},
    pct:["प्रतिशत"],gram:["ग्राम"],rb:["समावयव","आइसोब्यूटेन","फ्रुक्टोज़","फ्रुक्टोज","डाइमेथिल ईथर","ट्रांस वसा"]},
  te:{law:["సాదృశ్యక","సాదృశ్యం","ఐసోమర్","ఐసోమెరిజం","నిర్మాణ సూత్రం","ఒకే అణు సూత్రం","దృశా సాదృశ్య","త్రిమితీయ సాదృశ్య"],
    ex:{lighter:["ఐసోబ్యూటేన్","లైటర్"],sanit:["డైమిథైల్ ఈథర్","శానిటైజర్","ఇథనాల్"],honey:["ఫ్రక్టోజ్","తేనె"],fat:["ట్రాన్స్ కొవ్వు","సిస్ కొవ్వు","వనస్పతి","మార్జరిన్"],mirror:["దృశా సాదృశ్య","కైరల్","లాక్టిక్ ఆమ్ల"]},
    param:{m:["ద్రవ్యరాశి"],s:["వాటా"]},
    pct:["శాతం"],gram:["గ్రా"],rb:["సాదృశ్యక","ఐసోమర్","ఐసోబ్యూటేన్","ఫ్రక్టోజ్","డైమిథైల్ ఈథర్","ట్రాన్స్ కొవ్వు"]},
  ta:{law:["மாற்றியம்","மாற்றியங்கள்","ஐசோமர்","அமைப்பு வாய்பாடு","ஒரே மூலக்கூறு வாய்பாடு","ஒளிசுழற்சி மாற்றிய","முப்பரிமாண மாற்றிய"],
    ex:{lighter:["ஐசோபியூட்டேன்","லைட்டர்"],sanit:["டைமெத்தில் ஈதர்","சானிடைசர்","எத்தனால்"],honey:["ஃபிரக்டோஸ்","பிரக்டோஸ்","தேன்"],fat:["டிரான்ஸ் கொழுப்பு","சிஸ் கொழுப்பு","வனஸ்பதி","மார்கரின்"],mirror:["ஒளிசுழற்சி மாற்றிய","கைரல்","லாக்டிக் அமில"]},
    param:{m:["நிறை"],s:["பங்கு"]},
    pct:["சதவீத"],gram:["கிராம்"],rb:["மாற்றிய","ஐசோமர்","ஐசோபியூட்டேன்","ஃபிரக்டோஸ்","டைமெத்தில் ஈதர்","டிரான்ஸ் கொழுப்பு"]},
  kn:{law:["ಸಮಾಂಗಿ","ಸಮಾಂಗತೆ","ಐಸೋಮರ್","ರಚನಾ ಸೂತ್ರ","ಒಂದೇ ಅಣು ಸೂತ್ರ","ದೃಕ್ ಸಮಾಂಗಿ","ತ್ರಿಆಯಾಮ ಸಮಾಂಗಿ"],
    ex:{lighter:["ಐಸೋಬ್ಯೂಟೇನ್","ಲೈಟರ್"],sanit:["ಡೈಮೀಥೈಲ್ ಈಥರ್","ಸ್ಯಾನಿಟೈಸರ್","ಎಥನಾಲ್"],honey:["ಫ್ರಕ್ಟೋಸ್","ಜೇನುತುಪ್ಪ"],fat:["ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬು","ಸಿಸ್ ಕೊಬ್ಬು","ವನಸ್ಪತಿ","ಮಾರ್ಜರಿನ್"],mirror:["ದೃಕ್ ಸಮಾಂಗಿ","ಕೈರಲ್","ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ"]},
    param:{m:["ರಾಶಿ"],s:["ಪಾಲು"]},
    pct:["ಶೇಕಡ"],gram:["ಗ್ರಾಂ"],rb:["ಸಮಾಂಗಿ","ಐಸೋಮರ್","ಐಸೋಬ್ಯೂಟೇನ್","ಫ್ರಕ್ಟೋಸ್","ಡೈಮೀಥೈಲ್ ಈಥರ್","ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬು"]}
}
});
})(window.TB);
