// Hess's Law & Enthalpy Cycles — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,pick,rint,arrow}=TB;
const ID='hess', tx=TB.tr(ID), J='⁠';   // word joiner: Fe⁠O is a formula, not a word
const F=(v,d)=>(v<0?'−':'')+fmt(Math.abs(v),d==null?(Math.abs(v)>=10?1:2):d);   // a true minus sign
// the three states of each example: start, the intermediate, the end
const LV={carbon:['C + O₂','CO + ½O₂','CO₂'],warmer:['2Fe + 1½O₂','2Fe'+J+'O + ½O₂','Fe₂O₃'],cooking:['CH₄ + 2O₂','C + 2H₂ + 2O₂','CO₂ + 2H₂O'],ice:['H₂O (l)','H₂O (g)','H₂O (s)'],kiln:['Ca'+J+'CO₃','Ca + C + 1½O₂','Ca'+J+'O + CO₂'],bonds:['2H₂ + O₂','4H + 2O','2H₂O (g)']};
function calc(p){ const n=v=>isFinite(+v)?+v:0, h1=n(p.h1), h2=n(p.h2), a=n(p.a), b=n(p.b), m=clamp(n(p.n)||1,0.1,50), s1=a*h1, s2=b*h2, dh=s1+s2;
  return {h1,h2,a,b,m,s1,s2,dh,q:m*dh}; }
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
TB.topic({
id:ID, subj:'chem', ord:49, short:'ΔH = a·ΔH₁ + b·ΔH₂',
hint:[],
route:[{re:'\\bhess|enthalpy cycle|energy cycle|thermochemical cycle|born.?haber|state function|two (routes|ways|paths|steps)|ley de hess|ciclo de entalp|ciclo energ|funci[oó]n de estado|dos (pasos|caminos|rutas)', kw:'hs', s:12},{re:'enthalp(y|ies) of formation|formation enthalp|heat of formation|bond enthalp|lime kiln|entalpías? de formación|entalpías? de enlace|horno de cal|संभवन एन्थैल्पी|आबंध एन्थैल्पी|సంభవన ఎంథాల్పీ|బంధ ఎంథాల్పీ|సున్నపు బట్టీ|உருவாதல் என்தால்பி|பிணைப்பு என்தால்பி|சுண்ணாம்புச் சூளை|ರಚನಾ ಎಂಥಾಲ್ಪಿ|ಬಂಧ ಎಂಥಾಲ್ಪಿ|ಸುಣ್ಣದ ಗೂಡು|चूने का भट्ठा', s:8}],   // beats Exothermic & Endothermic's "hand warmer / ΔH" words
formula:'ΔH = a × ΔH₁ + b × ΔH₂ · q = n × ΔH',
params:{ h1:{l:'p.h1',u:'kJ',min:-1500,max:1500,step:0.1}, a:{l:'p.a',u:'',min:-3,max:3,step:0.5}, h2:{l:'p.h2',u:'kJ',min:-1500,max:1500,step:0.1},
  b:{l:'p.b',u:'',min:-3,max:3,step:0.5}, n:{l:'p.n',u:'',min:0.1,max:50,step:0.1} },
examples:[
  {id:'carbon',set:{h1:-110.5,a:1,h2:-283,b:1,n:1}},
  {id:'warmer',set:{h1:-272,a:2,h2:-280.2,b:1,n:0.1}},
  {id:'cooking',set:{h1:-74.8,a:-1,h2:-965.1,b:1,n:10}},
  {id:'ice',set:{h1:45,a:1,h2:51,b:-1,n:10}},
  {id:'kiln',set:{h1:-1206.9,a:-1,h2:-1028.6,b:1,n:1}},
  {id:'bonds',set:{h1:1370,a:1,h2:926,b:-2,n:1}}
],
calc,
vals(p,r,ex){ return [['ΔH₁',F(r.h1)+' kJ'],['a',F(r.a)],['a × ΔH₁',F(r.s1)+' kJ'],['ΔH₂',F(r.h2)+' kJ'],['b',F(r.b)],['b × ΔH₂',F(r.s2)+' kJ'],
  [tx('v.dh'),F(r.dh)+' kJ'],[tx('v.n'),fmt(r.m)],[tx('v.q'),F(r.q)+' kJ'],[tx('v.k'),tx(r.dh<-0.05?'w.exo':r.dh>0.05?'w.endo':'w.zero')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], k=s=>F(s)+' kJ', pz=v=>v<0?'('+F(v)+')':F(v), S=(key,v)=>tx('sw.'+key,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const st=S(['carbon','warmer','cooking','ice','kiln','bonds'].includes(ex.id)?'st_'+ex.id:'st_def');
  out.push(st+' '+S('steps',{h1:k(r.h1),h2:k(r.h2)}));
  out.push(S('hess'));
  const use=(n,a,h,s)=>{ const v={n,a:F(a),m:fmt(-a),t:fmt(a),h:pz(h),s:k(s)}; return S(a===0?'zero':a<0?(a===-1?'back1':'backN'):a===1?'once':'times',v); };
  out.push(use(1,r.a,r.h1,r.s1)+' '+use(2,r.b,r.h2,r.s2));
  out.push(S('add',{s1:F(r.s1),s2:pz(r.s2),dh:k(r.dh)})+' '+S(r.dh<-0.05?'given':r.dh>0.05?'taken':'cancel'));
  if(Math.abs(r.dh)>0.05&&Math.abs(r.m-1)>1e-9) out.push(S('mole',{m:fmt(r.m),dh:pz(r.dh),q:k(r.q)}));
  out.push(S(r.a<0?'tryPos':'tryNeg'));
  return out; },
talk(p,r,ex){
  const t2=tx(r.dh<-0.05?'t2x':r.dh>0.05?'t2n':'t2z',{dh:F(r.dh),n:fmt(r.m),q:F(Math.abs(r.q))})+(r.a<0||r.b<0?' '+tx('t2r'):'');
  return [tx('t1',{a:F(r.a),h1:F(r.h1),s1:F(r.s1),b:F(r.b),h2:F(r.h2),s2:F(r.s2),dh:F(r.dh)}),t2,tx('t3'),tx('t4.'+ex.id),tx('t5',{dh:F(r.dh)}),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const fin=t>=999, u=fin?9:(t%7), g1=clamp(u/1.4,0,1), g2=clamp((u-1.6)/1.4,0,1), g3=clamp((u-3.2)/1.4,0,1);
  const L=LV[ex.id]||LV.carbon;
  c.fillStyle=THEME.panel; rr(c,16,16,588,378,14); c.fill(); rr(c,616,16,328,236,14); c.fill(); rr(c,616,264,328,130,14); c.fill();
  // energy levels: start, after step 1, after step 2 (scaled to fit)
  const E=[0,r.s1,r.dh], lo=Math.min(...E), hi=Math.max(...E), sp=Math.max(hi-lo,1e-9), Y=e=>hi-lo<1e-6?210:340-(e-lo)/sp*250;
  const xs=[[70,200],[240,370],[410,540]], cols=[THEME.ink,THEME.fric,THEME.vel];
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(40,360); c.lineTo(40,60); c.stroke(); c.beginPath(); c.moveTo(32,72); c.lineTo(40,58); c.lineTo(48,72); c.stroke();
  label(c,'H',40,44,THEME.muted,14);
  E.forEach((e,i)=>{ c.strokeStyle=cols[i]; c.lineWidth=6; c.beginPath(); c.moveTo(xs[i][0],Y(e)); c.lineTo(xs[i][1],Y(e)); c.stroke(); });
  c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(200,Y(0)); c.lineTo(574,Y(0)); c.moveTo(540,Y(r.dh)); c.lineTo(574,Y(r.dh)); c.stroke(); c.setLineDash([]);
  const vArrow=(x,e0,e1,g,col)=>{ if(g<=0) return; const y0=Y(e0), y1=y0+(Y(e1)-y0)*g; if(Math.abs(y1-y0)>3) arrow(c,x,y0,x,y1,col,'',4); else { c.fillStyle=col; c.beginPath(); c.arc(x,y0,5,0,7); c.fill(); } };
  vArrow(220,0,r.s1,g1,THEME.fric); vArrow(390,r.s1,r.dh,g2,THEME.vel); vArrow(574,0,r.dh,g3,THEME.gold);
  // species names sit just above each level; values beside the arrows
  E.forEach((e,i)=>label(c,L[i],(xs[i][0]+xs[i][1])/2,clamp(Y(e)-18,30,370),cols[i],13));
  if(g1>0) label(c,'a·ΔH₁ = '+F(r.s1),220,clamp((Y(0)+Y(r.s1))/2,120,330),THEME.fric,12);
  if(g2>0) label(c,'b·ΔH₂ = '+F(r.s2),390,clamp((Y(r.s1)+Y(r.dh))/2,150,360),THEME.vel,12);
  if(g3>0) label(c,'ΔH = '+F(r.dh),540,clamp((Y(0)+Y(r.dh))/2,90,300),THEME.gold,14,'right');
  // the cycle: two routes from start to end
  const A=[680,70], B=[780,200], C=[880,70];
  c.setLineDash([]); arrow(c,A[0]+20,A[1]+20,B[0]-14,B[1]-22,THEME.fric,'',4); arrow(c,B[0]+14,B[1]-22,C[0]-20,C[1]+20,THEME.vel,'',4); arrow(c,A[0]+40,A[1],C[0]-40,C[1],THEME.gold,'',4);
  label(c,L[0],A[0],A[1],THEME.ink,12); label(c,L[2],C[0],C[1],THEME.ink,12); label(c,L[1],B[0],B[1]+14,THEME.ink,12);
  label(c,tx('c.direct'),780,40,THEME.gold,12); label(c,F(r.s1),700,150,THEME.fric,12); label(c,F(r.s2),866,150,THEME.vel,12);
  if(!fin){ const k=(t*0.5)%1, P=k<0.5?[A[0]+(B[0]-A[0])*k*2,A[1]+(B[1]-A[1])*k*2]:[B[0]+(C[0]-B[0])*(k-0.5)*2,B[1]+(C[1]-B[1])*(k-0.5)*2];
    c.fillStyle=THEME.good; c.beginPath(); c.arc(P[0],P[1],6,0,7); c.fill(); c.beginPath(); c.arc(A[0]+(C[0]-A[0])*k,A[1]-14,5,0,7); c.fill(); }
  label(c,tx('c.same'),780,236,THEME.good,12);
  // the everyday setting
  const vx=780, vy=340;
  if(ex.id==='carbon'){ for(let k=0;k<6;k++){ c.fillStyle='#212121'; c.beginPath(); c.arc(vx-60+k*24,vy+20-(k%2)*8,12,0,7); c.fill(); }
    for(let k=0;k<5;k++){ const f=1+0.15*Math.sin(t*8+k); c.fillStyle=k%2?'#ff7043':'#ffca28'; c.beginPath(); c.moveTo(vx-56+k*26,vy+10); c.quadraticCurveTo(vx-48+k*26,vy-30*f,vx-40+k*26,vy+10); c.fill(); } }
  else if(ex.id==='warmer'){ c.fillStyle='#ef6c00'; rr(c,vx-60,vy-30,120,70,16); c.fill(); c.fillStyle='#ffe0b2'; c.font='900 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('Fe',vx,vy+4);
    for(let k=0;k<3;k++){ const w=fin?0.5:((t*0.6+k/3)%1); c.strokeStyle='rgba(255,112,67,'+(1-w)+')'; c.lineWidth=3; c.beginPath(); c.moveTo(vx-30+k*30,vy-36-w*20); c.quadraticCurveTo(vx-22+k*30,vy-46-w*20,vx-30+k*30,vy-56-w*20); c.stroke(); } }
  else if(ex.id==='cooking'){ c.fillStyle='#455a64'; rr(c,vx-80,vy+14,160,18,6); c.fill(); for(let k=-3;k<=3;k++){ const f=1+0.2*Math.sin(t*9+k); c.fillStyle='#42a5f5'; c.beginPath(); c.moveTo(vx+k*14-6,vy+14); c.quadraticCurveTo(vx+k*14,vy-14*f,vx+k*14+6,vy+14); c.fill(); }
    c.fillStyle='#78909c'; rr(c,vx-50,vy-40,100,30,6); c.fill(); }
  else if(ex.id==='kiln'){ c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(vx-50,vy+40); c.lineTo(vx-30,vy-30); c.lineTo(vx+30,vy-30); c.lineTo(vx+50,vy+40); c.closePath(); c.fill(); c.fillStyle='#eceff1'; c.fillRect(vx-22,vy-20,44,30);
    for(let k=0;k<3;k++){ const f=1+0.2*Math.sin(t*9+k); c.fillStyle=k%2?'#ff7043':'#ffca28'; c.beginPath(); c.moveTo(vx-30+k*20,vy+40); c.quadraticCurveTo(vx-22+k*20,vy+40-18*f,vx-14+k*20,vy+40); c.fill(); }
    for(let k=0;k<3;k++){ const w=fin?0.5:((t*0.4+k/3)%1); c.fillStyle='rgba(176,190,197,'+(0.8-0.7*w)+')'; c.beginPath(); c.arc(vx+8*Math.sin(t+k),vy-40-w*40,6+8*w,0,7); c.fill(); } }
  else if(ex.id==='bonds'){ c.fillStyle='#43a047'; rr(c,vx-80,vy-26,150,44,10); c.fill(); c.fillStyle='#c8e6c9'; for(let k=0;k<4;k++) c.fillRect(vx-70+k*32,vy-18,24,16); c.fillStyle='#263238'; c.beginPath(); c.arc(vx-50,vy+20,9,0,7); c.arc(vx+40,vy+20,9,0,7); c.fill();
    c.fillStyle='#b0bec5'; rr(c,vx-60,vy-38,70,12,5); c.fill(); c.fillStyle='#263238'; c.font='800 10px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('H₂',vx-25,vy-32);
    for(let k=0;k<3;k++){ const w=fin?0.5:((t*0.8+k/3)%1); c.fillStyle='rgba(79,195,247,'+(0.9-0.8*w)+')'; c.beginPath(); c.arc(vx+76+w*30,vy+8+w*14,3.5,0,7); c.fill(); } }
  else { c.fillStyle='#b3e5fc'; for(let i=0;i<3;i++) for(let j=0;j<2;j++){ const fr=fin?1:clamp(((t%5)-i*0.6-j*0.3)/1.5,0,1); c.globalAlpha=0.35+0.65*fr; rr(c,vx-66+i*46,vy-26+j*34,40,28,6); c.fill(); } c.globalAlpha=1;
    c.strokeStyle=THEME.muted; c.lineWidth=2; rr(c,vx-72,vy-32,140,74,8); c.stroke(); }
  label(c,tx('ex.'+ex.id).replace(/^\S+\s/,''),vx,380,THEME.muted,12);
  // cards
  const cards=[[tx('c.s1'),F(r.s1)+' kJ',THEME.fric],[tx('c.s2'),F(r.s2)+' kJ',THEME.vel],['ΔH',F(r.dh)+' kJ',THEME.gold],[tx('c.q',{n:fmt(r.m)}),F(r.q)+' kJ',THEME.good]];
  cards.forEach(([A1,B1,col],i)=>{ const x=16+i*234, w=222; c.fillStyle=THEME.panel; rr(c,x,406,w,118,12); c.fill(); c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle=THEME.muted; c.font='800 14px '+CF; c.fillText(A1,x+w/2,432,w-16); c.fillStyle=col; c.font='900 24px '+CF; c.fillText(B1,x+w/2,476,w-16); });
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{h1:F(r.h1),a:F(r.a),h2:F(r.h2),b:F(r.b),n:fmt(r.m)}),
    steps:[`ΔH = ${F(r.a)} × (${F(r.h1)}) + ${F(r.b)} × (${F(r.h2)})`,`ΔH = ${F(r.s1)} + (${F(r.s2)}) = ${F(r.dh)} kJ`,`q = ${fmt(r.m)} × (${F(r.dh)}) = ${F(r.q)} kJ`],
    ans:'ΔH = '+F(r.dh)+' kJ · q = '+F(r.q)+' kJ'};
  const [e1,t2,e2,s2,e3]=pick([['C + O₂ → CO₂',-393.5,'CO + ½O₂ → CO₂',-283,'C + ½O₂ → CO'],['S + 1½O₂ → SO₃',-395.7,'SO₂ + ½O₂ → SO₃',-98.9,'S + O₂ → SO₂'],
    ['H₂ + ½O₂ → H₂O (l)',-285.8,'H₂O (g) → H₂O (l)',-44,'H₂ + ½O₂ → H₂O (g)'],['N₂ + 2O₂ → 2NO₂',66.4,'2NO + O₂ → 2NO₂',-114.1,'N₂ + O₂ → 2NO']]), a2=+(t2-s2).toFixed(1);
  const q2={q:tx('q2',{e1,t:F(t2),e2,s:F(s2),e3}),steps:[`ΔH(${e3}) = ΔH(${e1}) − ΔH(${e2})`,`= ${F(t2)} − (${F(s2)}) = ${F(a2)} kJ`],ans:'ΔH = '+F(a2)+' kJ'};
  const h3=pick([-1,1])*rint(40,600,10), m3=pick([2,3,0.5]), a3=-m3*h3;
  const q3={q:tx('q3',{h:F(h3),m:fmt(m3)}),steps:[tx('s3a',{h:F(-h3)}),`${fmt(m3)} × (${F(-h3)}) = ${F(a3)} kJ`],ans:'ΔH = '+F(a3)+' kJ'};
  const [f4,hf,nc,nh]=pick([['CH₄',-74.8,1,2],['C₂H₆',-84.7,2,3],['C₃H₈',-103.8,3,4],['C₄H₁₀',-125.6,4,5]]), a4=nc*-393.5+nh*-285.8-hf;
  const q4={q:tx('q4',{f:f4,hf:F(hf)}),steps:[`ΔHc = ${nc} × (−393.5) + ${nh} × (−285.8) − (${F(hf)})`,`ΔHc = ${F(nc*-393.5)} + (${F(nh*-285.8)}) + ${fmt(-hf)} = ${F(a4)} kJ`],ans:'ΔHc = '+F(a4)+' kJ'};
  // enthalpy of formation: ΔrH = ΣΔfH(products) − ΣΔfH(reactants)
  const [e5,P5,R5]=pick([['Ca'+J+'CO₃ → Ca'+J+'O + CO₂',[-635.1,-393.5],[-1206.9]],['CH₄ + 2O₂ → CO₂ + 2H₂O (l)',[-393.5,2*-285.8],[-74.8,0]],['C₂H₅'+J+'OH + 3O₂ → 2CO₂ + 3H₂O (l)',[2*-393.5,3*-285.8],[-277.7,0]],
    ['2CO + O₂ → 2CO₂',[2*-393.5],[2*-110.5,0]],['NH₃ + H'+J+'Cl → NH₄Cl',[-314.4],[-46.1,-92.3]]]), sp=P5.reduce((a,b)=>a+b,0), sr=R5.reduce((a,b)=>a+b,0);
  const q5={q:tx('q5',{e:e5,p:P5.map(v=>F(v)).join(', '),r:R5.map(v=>F(v)).join(', ')}),steps:[tx('s5a',{p:F(sp)}),tx('s5b',{r:F(sr)}),`ΔrH = ${F(sp)} − (${F(sr)}) = ${F(sp-sr)} kJ`],ans:'ΔrH = '+F(sp-sr)+' kJ'};
  // bond enthalpies: ΔH ≈ bonds broken − bonds formed
  const [e6,d6,b6,f6]=pick([['H₂ + Cl₂ → 2H'+J+'Cl','H–H 436, Cl–Cl 242, H–Cl 431','436 + 242 = 678','2 × 431 = 862'],['CH₄ + 2O₂ → CO₂ + 2H₂O (g)','C–H 414, O=O 498, C=O 799, O–H 463','4 × 414 + 2 × 498 = 2652','2 × 799 + 4 × 463 = 3450'],
    ['N₂ + 3H₂ → 2NH₃','N≡N 946, H–H 436, N–H 389','946 + 3 × 436 = 2254','6 × 389 = 2334'],['2H₂ + O₂ → 2H₂O (g)','H–H 436, O=O 498, O–H 463','2 × 436 + 498 = 1370','4 × 463 = 1852'],['H₂ + F₂ → 2HF','H–H 436, F–F 158, H–F 565','436 + 158 = 594','2 × 565 = 1130']]);
  const bb=+b6.split('= ')[1], ff=+f6.split('= ')[1];
  const q6={q:tx('q6',{e:e6,d:d6}),steps:[tx('s6a',{b:b6}),tx('s6b',{f:f6}),`ΔH ≈ ${bb} − ${ff} = ${F(bb-ff)} kJ`],ans:'ΔH ≈ '+F(bb-ff)+' kJ'};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const KW=x.KW, has=(s,l)=>(l||[]).some(w=>s.includes(w)); let k=0;
  nums.forEach(n=>{ const a=after(x,n), neg=/[−–]\s*$/.test(x.raw.slice(Math.max(0,n.at-2),n.at)), v=neg?-Math.abs(n.v):n.v;
    if(/^kj\b/.test(a)||has(a.slice(0,12),KW.kj)){ n.kind='used'; if(k<2){ setP(k?'h2':'h1',v); k++; } }
    else if(/^(mol|moles)\b/.test(a)||has(a.slice(0,10),KW.mol)){ n.kind='used'; setP('n',Math.abs(v)); } }); },
tests:[
  ["en","Hess's law: burning carbon to CO2 two ways, through CO: -110.5 kJ and -283 kJ","carbon",{"h1":-110.5,"h2":-283}],
  ["en","hand warmer enthalpy cycle: iron to FeO -272 kJ, then FeO to Fe2O3 -280.2 kJ","warmer",{"h1":-272,"h2":-280.2}],
  ["en","Hess's law for cooking gas: 10 mol of methane burnt on a stove","cooking",{"n":10}],
  ["en","making ice by Hess's law: water to steam 45 kJ, ice to steam 51 kJ","ice",{"h1":45,"h2":51}],
  ["es","ley de Hess: quemar carbono hasta CO2 en dos pasos, -110.5 kJ y -283 kJ","carbon",{"h1":-110.5,"h2":-283}],
  ["es","ley de Hess en el calientamanos de hierro","warmer",{"a":2}],
  ["hi","हेस का नियम: मेथेन गैस से खाना पकाना, 10 मोल","cooking",{"n":10}],
  ["te","హెస్ నియమం: ఫ్రీజర్‌లో మంచు తయారీ","ice",{"b":-1}],
  ["ta","ஹெஸ் விதி: கை சூடாக்கியில் இரும்பு","warmer",{"a":2}],
  ["kn","ಹೆಸ್ ನಿಯಮ: ಇದ್ದಿಲು ಉರಿಸುವುದು ಎರಡು ಹಂತಗಳಲ್ಲಿ","carbon",{"a":1}],
  ["en","Hess's law in a lime kiln: enthalpies of formation of CaCO3, CaO and CO2","kiln",{"a":-1,"b":1}],
  ["en","bond enthalpies: hydrogen and oxygen in a fuel-cell bus","bonds",{"a":1,"b":-2}],
  ["es","horno de cal: entalpías de formación","kiln",{"a":-1}],
  ["es","entalpías de enlace en un autobús de hidrógeno","bonds",{"b":-2}],
  ["hi","चूने का भट्ठा: संभवन एन्थैल्पी","kiln",{"a":-1}],
  ["hi","हाइड्रोजन बस: आबंध एन्थैल्पी","bonds",{"b":-2}],
  ["te","సున్నపు బట్టీ: సంభవన ఎంథాల్పీ","kiln",{"a":-1}],
  ["te","హైడ్రోజన్ బస్సు: బంధ ఎంథాల్పీ","bonds",{"b":-2}],
  ["ta","சுண்ணாம்புச் சூளை: உருவாதல் என்தால்பி","kiln",{"a":-1}],
  ["ta","ஹைட்ரஜன் பேருந்து: பிணைப்பு என்தால்பி","bonds",{"b":-2}],
  ["kn","ಸುಣ್ಣದ ಗೂಡು: ರಚನಾ ಎಂಥಾಲ್ಪಿ","kiln",{"a":-1}],
  ["kn","ಹೈಡ್ರೋಜನ್ ಬಸ್: ಬಂಧ ಎಂಥಾಲ್ಪಿ","bonds",{"b":-2}]
],
i18n:{
 en:{
   "sw.st_carbon":"Carbon burns to carbon dioxide in two steps: first to carbon monoxide, then on to carbon dioxide.","sw.st_warmer":"In a hand warmer, iron powder slowly rusts in two steps.","sw.st_cooking":"Burning cooking gas (methane): we know step 1, making methane from carbon and hydrogen, and step 2, burning carbon and hydrogen.","sw.st_ice":"Water to ice, by a detour through steam: we know step 1, water to steam, and step 2, ice to steam.","sw.st_kiln":"A lime kiln turns limestone into quicklime. We know step 1, making limestone from its elements, and step 2, making quicklime and carbon dioxide from them.","sw.st_bonds":"A hydrogen bus joins hydrogen and oxygen into steam. Step 1 breaks the hydrogen and oxygen molecules into atoms; step 2 breaks one steam molecule into atoms.","sw.st_def":"A reaction goes in two steps.","sw.steps":"Step 1 has a heat change of {h1}, step 2 of {h2} (kJ, kilojoules: amount of heat).","sw.hess":"<b>Hess's law</b>: the total heat change is the same by any route, like reaching the same floor by stairs or by lift. Minus = heat given out, plus = heat taken in.","sw.zero":"Step {n} is used 0 times, so it adds nothing.","sw.back1":"Step {n} runs <b>backwards</b>, so its sign flips: {a} × {h} = {s}.","sw.backN":"Step {n} runs <b>backwards</b> {m} times, so its sign flips: {a} × {h} = {s}.","sw.once":"Step {n} is used once: {s}.","sw.times":"Step {n} is used {t} times: {t} × {h} = {s}.","sw.add":"Add them: {s1} + {s2} = <b>{dh}</b>.","sw.given":"Minus, so heat is <b>given out</b>.","sw.taken":"Plus, so heat must be <b>taken in</b>.","sw.cancel":"The steps cancel, so almost no heat goes in or out.","sw.mole":"That is per mole (a fixed count of particles). For {m} moles: {m} × {dh} = {q}.","sw.tryPos":"Try it: make \"a\" positive and watch the orange step-1 arrow flip.","sw.tryNeg":"Try it: make \"a\" a minus number and watch the orange step-1 arrow flip.",
  "ex.kiln":"🏭 Lime kiln: enthalpies of formation",
  "ex.bonds":"🚌 Hydrogen bus: bond enthalpies",
  "t4.kiln":"A lime kiln heats limestone to make quicklime for cement and whitewash: Ca⁠CO₃ → Ca⁠O + CO₂. Going through the elements, ΔH = −(−1206.9) + (−1028.6) = +178.3 kJ, so the kiln must keep supplying heat.",
  "t4.bonds":"A fuel-cell bus joins hydrogen and oxygen. Break 2 H–H and 1 O=O (2 × 436 + 498 = 1370 kJ), make 4 O–H (4 × 463 = 1852 kJ): about −482 kJ for 2 mol of steam, the energy that drives the bus.",
  "t5":"Standard enthalpy of formation ΔfH°: the enthalpy change when 1 mol of a compound forms from its elements in their standard states (ΔfH° of an element is 0). So ΔrH° = ΣΔfH°(products) − ΣΔfH°(reactants); on the board ΔH = {dh} kJ.",
  "t6":"Bond enthalpy route: ΔrH ≈ Σ(bonds broken) − Σ(bonds formed). Breaking bonds takes energy in, making bonds gives it out (H–H 436, O=O 498, O–H 463, C–H 414 kJ/mol); average bond enthalpies give an estimate.",
  "t7":"Other named enthalpies follow from Hess's law: combustion ΔcH (1 mol burns), atomisation, sublimation = fusion + vaporisation, solution, and lattice enthalpy from the Born–Haber cycle.",
  "q5":"Use enthalpies of formation to find ΔrH for {e}. ΔfH° (kJ/mol): products {p}; reactants {r} (elements = 0).",
  "s5a":"ΣΔfH°(products) = {p} kJ",
  "s5b":"ΣΔfH°(reactants) = {r} kJ",
  "q6":"Estimate ΔH for {e} from bond enthalpies (kJ/mol): {d}.",
  "s6a":"Bonds broken: {b} kJ",
  "s6b":"Bonds formed: {f} kJ",
  "name":"Hess's Law & Enthalpy Cycles",
  "fsub":"ΔH₁, ΔH₂ = enthalpy changes of two known equations; a, b = how many times each is used (negative = reversed); n = moles of the target reaction",
  "idea":"Enthalpy is a state function: the total ΔH between a start and an end is the same whichever route you take. So you can add known equations, reversing (sign flips) or multiplying them (ΔH multiplies too), to find a ΔH you cannot measure directly.",
  "p.h1":"ΔH₁ of equation 1","p.a":"use equation 1 × a","p.h2":"ΔH₂ of equation 2","p.b":"use equation 2 × b","p.n":"amount reacting, in moles",
  "ex.carbon":"🔥 Burning carbon to CO₂ two ways","ex.warmer":"🧤 Hand warmer (iron rusting)","ex.cooking":"🍳 Cooking gas (methane)","ex.ice":"🧊 Making ice",
  "v.dh":"ΔH of the target","v.n":"moles","v.q":"heat for these moles","v.k":"type",
  "w.exo":"exothermic","w.endo":"endothermic","w.zero":"about zero",
  "t1":"Step 1: {a} × ({h1}) = {s1} kJ. Step 2: {b} × ({h2}) = {s2} kJ. Hess's law adds them: ΔH = {dh} kJ.",
  "t2x":"ΔH = {dh} kJ is negative: heat is given out overall (exothermic). For {n} mol, {q} kJ is released.",
  "t2n":"ΔH = {dh} kJ is positive: heat is taken in overall (endothermic). For {n} mol, {q} kJ is absorbed.",
  "t2z":"ΔH ≈ {dh} kJ: the two steps cancel. For {n} mol the heat is about {q} kJ.",
  "t2r":"A negative multiplier means that equation is reversed, so its ΔH changes sign.",
  "t3":"Ask: why must both routes give the same ΔH? (Like the height between two floors: it does not depend on which stairs you climb.)",
  "t4.carbon":"Carbon can burn straight to CO₂, or first to CO (in little air) and then CO to CO₂. The ΔH of C → CO is hard to measure, because some CO₂ always forms, so we get it from the cycle: −393.5 − (−283.0) = −110.5 kJ.",
  "t4.warmer":"A hand warmer holds iron powder, salt and water; the iron slowly oxidises to Fe₂O₃. Going through FeO or straight to Fe₂O₃, the total is the same: about −824 kJ per mole of Fe₂O₃.",
  "t4.cooking":"For methane, reverse its formation (+74.8 kJ, back to C and H₂), then burn the elements (−393.5 + 2 × (−285.8) = −965.1 kJ): ΔH = −890.3 kJ per mole, about 55 kJ per gram.",
  "t4.ice":"Freezing can be found by a cycle through steam: water → steam takes +45 kJ, steam → ice gives −51 kJ, so water → ice is about −6 kJ per mole. A freezer has to remove this heat.",
  "c.direct":"direct route","c.same":"same ΔH by both routes","c.s1":"step 1: a × ΔH₁","c.s2":"step 2: b × ΔH₂","c.q":"heat for {n} mol",
  "q1":"On the board: equation 1 has ΔH₁ = {h1} kJ and is used × {a}; equation 2 has ΔH₂ = {h2} kJ and is used × {b}. Find ΔH of the target reaction and the heat for {n} mol.",
  "q2":"{e1} has ΔH = {t} kJ and {e2} has ΔH = {s} kJ. Use Hess's law to find ΔH for {e3}.",
  "q3":"An equation has ΔH = {h} kJ. What is ΔH if you reverse it and then multiply it by {m}?",
  "s3a":"reversed: ΔH = {h} kJ",
  "q4":"Find the enthalpy of combustion of {f} (water as liquid). ΔHf: CO₂ = −393.5 kJ, H₂O = −285.8 kJ, {f} = {hf} kJ."
 },
 es:{
   "sw.st_carbon":"El carbono arde hasta dióxido de carbono en dos pasos: primero a monóxido de carbono y luego a dióxido de carbono.","sw.st_warmer":"En un calentador de manos, el polvo de hierro se oxida despacio en dos pasos.","sw.st_cooking":"Quemar gas de cocina (metano): conocemos el paso 1, hacer metano a partir de carbono e hidrógeno, y el paso 2, quemar carbono e hidrógeno.","sw.st_ice":"De agua a hielo, dando un rodeo por el vapor: conocemos el paso 1, agua a vapor, y el paso 2, hielo a vapor.","sw.st_kiln":"Un horno de cal convierte la caliza en cal viva. Conocemos el paso 1, hacer caliza a partir de sus elementos, y el paso 2, hacer cal viva y dióxido de carbono a partir de ellos.","sw.st_bonds":"Un autobús de hidrógeno une hidrógeno y oxígeno para dar vapor. El paso 1 rompe las moléculas de hidrógeno y oxígeno en átomos; el paso 2 rompe una molécula de vapor en átomos.","sw.st_def":"Una reacción ocurre en dos pasos.","sw.steps":"El paso 1 tiene un cambio de calor de {h1}, el paso 2 de {h2} (kJ, kilojulios: cantidad de calor).","sw.hess":"<b>Ley de Hess</b>: el cambio de calor total es el mismo por cualquier camino, como llegar al mismo piso por la escalera o en ascensor. Menos = calor que sale, más = calor que entra.","sw.zero":"El paso {n} se usa 0 veces, así que no suma nada.","sw.back1":"El paso {n} va <b>al revés</b>, así que su signo cambia: {a} × {h} = {s}.","sw.backN":"El paso {n} va <b>al revés</b> {m} veces, así que su signo cambia: {a} × {h} = {s}.","sw.once":"El paso {n} se usa una vez: {s}.","sw.times":"El paso {n} se usa {t} veces: {t} × {h} = {s}.","sw.add":"Súmalos: {s1} + {s2} = <b>{dh}</b>.","sw.given":"Menos, así que el calor <b>sale</b>.","sw.taken":"Más, así que el calor tiene que <b>entrar</b>.","sw.cancel":"Los pasos se anulan, así que casi no entra ni sale calor.","sw.mole":"Eso es por mol (un número fijo de partículas). Para {m} moles: {m} × {dh} = {q}.","sw.tryPos":"Pruébalo: haz \"a\" positivo y mira cómo se da la vuelta la flecha naranja del paso 1.","sw.tryNeg":"Pruébalo: haz \"a\" un número negativo y mira cómo se da la vuelta la flecha naranja del paso 1.",
  "ex.kiln":"🏭 Horno de cal: entalpías de formación",
  "ex.bonds":"🚌 Autobús de hidrógeno: entalpías de enlace",
  "t4.kiln":"Un horno de cal calienta la piedra caliza para obtener cal viva para cemento y encalado: Ca⁠CO₃ → Ca⁠O + CO₂. Pasando por los elementos, ΔH = −(−1206,9) + (−1028,6) = +178,3 kJ, así que el horno debe aportar calor sin parar.",
  "t4.bonds":"Un autobús de pila de combustible une hidrógeno y oxígeno. Se rompen 2 H–H y 1 O=O (2 × 436 + 498 = 1370 kJ) y se forman 4 O–H (4 × 463 = 1852 kJ): unos −482 kJ por 2 mol de vapor, la energía que mueve el autobús.",
  "t5":"Entalpía estándar de formación ΔfH°: la variación de entalpía al formarse 1 mol de un compuesto a partir de sus elementos en estado estándar (la ΔfH° de un elemento es 0). Así ΔrH° = ΣΔfH°(productos) − ΣΔfH°(reactivos); en la pizarra ΔH = {dh} kJ.",
  "t6":"Camino por entalpías de enlace: ΔrH ≈ Σ(enlaces rotos) − Σ(enlaces formados). Romper enlaces absorbe energía y formarlos la libera (H–H 436, O=O 498, O–H 463, C–H 414 kJ/mol); las entalpías medias dan una estimación.",
  "t7":"Otras entalpías con nombre salen de la ley de Hess: de combustión ΔcH (arde 1 mol), de atomización, de sublimación = fusión + vaporización, de disolución y la entalpía de red del ciclo de Born–Haber.",
  "q5":"Usa las entalpías de formación para hallar ΔrH de {e}. ΔfH° (kJ/mol): productos {p}; reactivos {r} (elementos = 0).",
  "s5a":"ΣΔfH°(productos) = {p} kJ",
  "s5b":"ΣΔfH°(reactivos) = {r} kJ",
  "q6":"Estima ΔH de {e} con las entalpías de enlace (kJ/mol): {d}.",
  "s6a":"Enlaces rotos: {b} kJ",
  "s6b":"Enlaces formados: {f} kJ",
  "name":"Ley de Hess y ciclos de entalpía",
  "fsub":"ΔH₁, ΔH₂ = variaciones de entalpía de dos ecuaciones conocidas; a, b = cuántas veces se usa cada una (negativo = invertida); n = moles de la reacción buscada",
  "idea":"La entalpía es una función de estado: el ΔH total entre un inicio y un final es el mismo sea cual sea el camino. Por eso puedes sumar ecuaciones conocidas, invertirlas (cambia el signo) o multiplicarlas (ΔH también se multiplica) para hallar un ΔH que no se puede medir directamente.",
  "p.h1":"ΔH₁ de la ecuación 1","p.a":"usar la ecuación 1 × a","p.h2":"ΔH₂ de la ecuación 2","p.b":"usar la ecuación 2 × b","p.n":"cantidad que reacciona, en moles",
  "ex.carbon":"🔥 Quemar carbono hasta CO₂ por dos caminos","ex.warmer":"🧤 Calientamanos (hierro que se oxida)","ex.cooking":"🍳 Gas de cocina (metano)","ex.ice":"🧊 Hacer hielo",
  "v.dh":"ΔH de la reacción buscada","v.n":"moles","v.q":"calor para esos moles","v.k":"tipo",
  "w.exo":"exotérmica","w.endo":"endotérmica","w.zero":"casi cero",
  "t1":"Paso 1: {a} × ({h1}) = {s1} kJ. Paso 2: {b} × ({h2}) = {s2} kJ. La ley de Hess los suma: ΔH = {dh} kJ.",
  "t2x":"ΔH = {dh} kJ es negativo: en total se desprende calor (exotérmica). Para {n} mol se liberan {q} kJ.",
  "t2n":"ΔH = {dh} kJ es positivo: en total se absorbe calor (endotérmica). Para {n} mol se absorben {q} kJ.",
  "t2z":"ΔH ≈ {dh} kJ: los dos pasos se anulan. Para {n} mol el calor es de unos {q} kJ.",
  "t2r":"Un multiplicador negativo significa que esa ecuación está invertida, así que su ΔH cambia de signo.",
  "t3":"Pregunta: ¿por qué los dos caminos deben dar el mismo ΔH? (Como la altura entre dos pisos: no depende de la escalera que subas.)",
  "t4.carbon":"El carbono puede arder directamente a CO₂, o primero a CO (con poco aire) y luego el CO a CO₂. El ΔH de C → CO es difícil de medir, porque siempre se forma algo de CO₂, así que se obtiene del ciclo: −393.5 − (−283.0) = −110.5 kJ.",
  "t4.warmer":"Un calientamanos lleva hierro en polvo, sal y agua; el hierro se oxida poco a poco a Fe₂O₃. Pasando por FeO o directamente a Fe₂O₃, el total es el mismo: unos −824 kJ por mol de Fe₂O₃.",
  "t4.cooking":"Para el metano, invierte su formación (+74.8 kJ, vuelta a C y H₂) y luego quema los elementos (−393.5 + 2 × (−285.8) = −965.1 kJ): ΔH = −890.3 kJ por mol, unos 55 kJ por gramo.",
  "t4.ice":"La congelación se puede hallar con un ciclo a través del vapor: agua → vapor necesita +45 kJ, vapor → hielo da −51 kJ, así que agua → hielo es de unos −6 kJ por mol. El congelador tiene que quitar ese calor.",
  "c.direct":"camino directo","c.same":"mismo ΔH por ambos caminos","c.s1":"paso 1: a × ΔH₁","c.s2":"paso 2: b × ΔH₂","c.q":"calor para {n} mol",
  "q1":"En la pizarra: la ecuación 1 tiene ΔH₁ = {h1} kJ y se usa × {a}; la ecuación 2 tiene ΔH₂ = {h2} kJ y se usa × {b}. Halla el ΔH de la reacción buscada y el calor para {n} mol.",
  "q2":"{e1} tiene ΔH = {t} kJ y {e2} tiene ΔH = {s} kJ. Usa la ley de Hess para hallar el ΔH de {e3}.",
  "q3":"Una ecuación tiene ΔH = {h} kJ. ¿Cuál es el ΔH si la inviertes y luego la multiplicas por {m}?",
  "s3a":"invertida: ΔH = {h} kJ",
  "q4":"Halla la entalpía de combustión del {f} (agua líquida). ΔHf: CO₂ = −393.5 kJ, H₂O = −285.8 kJ, {f} = {hf} kJ."
 },
 hi:{
   "sw.st_carbon":"कार्बन दो चरणों में जलकर कार्बन डाइऑक्साइड बनता है: पहले कार्बन मोनोऑक्साइड, फिर कार्बन डाइऑक्साइड।","sw.st_warmer":"हैंड वॉर्मर में लोहे का चूर्ण दो चरणों में धीरे-धीरे जंग खाता है।","sw.st_cooking":"रसोई गैस (मीथेन) जलाना: हमें चरण 1, कार्बन और हाइड्रोजन से मीथेन बनाना, और चरण 2, कार्बन और हाइड्रोजन जलाना, पता है।","sw.st_ice":"भाप से होकर पानी से बर्फ़: हमें चरण 1, पानी से भाप, और चरण 2, बर्फ़ से भाप, पता है।","sw.st_kiln":"चूने का भट्ठा चूना पत्थर को बिना बुझे चूने में बदलता है। हमें चरण 1, तत्वों से चूना पत्थर बनाना, और चरण 2, उन्हीं से बिना बुझा चूना और कार्बन डाइऑक्साइड बनाना, पता है।","sw.st_bonds":"हाइड्रोजन बस हाइड्रोजन और ऑक्सीजन को जोड़कर भाप बनाती है। चरण 1 हाइड्रोजन और ऑक्सीजन अणुओं को परमाणुओं में तोड़ता है; चरण 2 भाप के एक अणु को परमाणुओं में तोड़ता है।","sw.st_def":"एक अभिक्रिया दो चरणों में होती है।","sw.steps":"चरण 1 का ऊष्मा परिवर्तन {h1} है, चरण 2 का {h2} (kJ, किलोजूल: ऊष्मा की मात्रा)।","sw.hess":"<b>हेस का नियम</b>: कुल ऊष्मा परिवर्तन हर रास्ते से एक ही होता है, जैसे सीढ़ी से या लिफ़्ट से एक ही मंज़िल पर पहुँचना। ऋण = ऊष्मा बाहर निकली, धन = ऊष्मा अंदर ली गई।","sw.zero":"चरण {n} 0 बार लिया गया है, इसलिए यह कुछ नहीं जोड़ता।","sw.back1":"चरण {n} <b>उल्टा</b> चलता है, इसलिए उसका चिह्न बदल जाता है: {a} × {h} = {s}।","sw.backN":"चरण {n} {m} बार <b>उल्टा</b> चलता है, इसलिए उसका चिह्न बदल जाता है: {a} × {h} = {s}।","sw.once":"चरण {n} एक बार लिया गया है: {s}।","sw.times":"चरण {n} {t} बार लिया गया है: {t} × {h} = {s}।","sw.add":"इन्हें जोड़ो: {s1} + {s2} = <b>{dh}</b>।","sw.given":"ऋण, इसलिए ऊष्मा <b>बाहर निकलती</b> है।","sw.taken":"धन, इसलिए ऊष्मा <b>अंदर लेनी</b> पड़ती है।","sw.cancel":"चरण एक-दूसरे को काट देते हैं, इसलिए लगभग कोई ऊष्मा अंदर-बाहर नहीं जाती।","sw.mole":"यह प्रति मोल है (कणों की एक तय गिनती)। {m} मोल के लिए: {m} × {dh} = {q}।","sw.tryPos":"करके देखो: \"a\" को धनात्मक करो और चरण 1 के नारंगी तीर को पलटते देखो।","sw.tryNeg":"करके देखो: \"a\" को ऋणात्मक संख्या करो और चरण 1 के नारंगी तीर को पलटते देखो।",
  "ex.kiln":"🏭 चूने का भट्ठा: संभवन एन्थैल्पी",
  "ex.bonds":"🚌 हाइड्रोजन बस: आबंध एन्थैल्पी",
  "t4.kiln":"चूने का भट्ठा चूना पत्थर को गरम कर सीमेंट और पुताई के लिए बिना बुझा चूना बनाता है: Ca⁠CO₃ → Ca⁠O + CO₂। तत्वों से होकर, ΔH = −(−1206.9) + (−1028.6) = +178.3 kJ, इसलिए भट्ठे को लगातार ऊष्मा देनी पड़ती है।",
  "t4.bonds":"ईंधन-सेल बस हाइड्रोजन और ऑक्सीजन को जोड़ती है। 2 H–H और 1 O=O तोड़ें (2 × 436 + 498 = 1370 kJ), 4 O–H बनाएँ (4 × 463 = 1852 kJ): 2 मोल भाप पर लगभग −482 kJ, यही ऊर्जा बस चलाती है।",
  "t5":"मानक संभवन एन्थैल्पी ΔfH°: जब किसी यौगिक का 1 मोल अपने तत्वों से उनकी मानक अवस्था में बनता है, तब का एन्थैल्पी परिवर्तन (तत्व की ΔfH° = 0)। अतः ΔrH° = ΣΔfH°(उत्पाद) − ΣΔfH°(अभिकारक); बोर्ड पर ΔH = {dh} kJ।",
  "t6":"आबंध एन्थैल्पी मार्ग: ΔrH ≈ Σ(टूटे आबंध) − Σ(बने आबंध)। आबंध तोड़ने में ऊर्जा लगती है, बनने पर ऊर्जा निकलती है (H–H 436, O=O 498, O–H 463, C–H 414 kJ/मोल); औसत आबंध एन्थैल्पी से अनुमान मिलता है।",
  "t7":"अन्य नामित एन्थैल्पी भी हेस के नियम से आती हैं: दहन ΔcH (1 मोल जलता है), परमाणुकरण, ऊर्ध्वपातन = गलन + वाष्पन, विलयन, और बॉर्न-हाबर चक्र से जालक एन्थैल्पी।",
  "q5":"संभवन एन्थैल्पी से {e} का ΔrH ज्ञात कीजिए। ΔfH° (kJ/मोल): उत्पाद {p}; अभिकारक {r} (तत्व = 0)।",
  "s5a":"ΣΔfH°(उत्पाद) = {p} kJ",
  "s5b":"ΣΔfH°(अभिकारक) = {r} kJ",
  "q6":"आबंध एन्थैल्पी (kJ/मोल) से {e} का ΔH अनुमानित कीजिए: {d}।",
  "s6a":"टूटे आबंध: {b} kJ",
  "s6b":"बने आबंध: {f} kJ",
  "name":"हेस का नियम और एन्थैल्पी चक्र",
  "fsub":"ΔH₁, ΔH₂ = दो ज्ञात समीकरणों के एन्थैल्पी परिवर्तन; a, b = हर समीकरण कितनी बार लिया गया (ऋणात्मक = उलटा); n = लक्ष्य अभिक्रिया के मोल",
  "idea":"एन्थैल्पी एक अवस्था फलन है: आरंभ और अंत के बीच कुल ΔH हर रास्ते से एक-सा रहता है। इसलिए ज्ञात समीकरणों को जोड़कर, उलटकर (चिह्न बदलता है) या गुणा करके (ΔH भी गुणा होता है) वह ΔH निकाल सकते हैं जिसे सीधे मापा नहीं जा सकता।",
  "p.h1":"समीकरण 1 का ΔH₁","p.a":"समीकरण 1 × a","p.h2":"समीकरण 2 का ΔH₂","p.b":"समीकरण 2 × b","p.n":"अभिक्रिया की मात्रा, मोल में",
  "ex.carbon":"🔥 कार्बन को दो रास्तों से CO₂ में जलाना","ex.warmer":"🧤 हैंड वॉर्मर (लोहे पर जंग)","ex.cooking":"🍳 रसोई गैस (मेथेन)","ex.ice":"🧊 बर्फ बनाना",
  "v.dh":"लक्ष्य अभिक्रिया का ΔH","v.n":"मोल","v.q":"इन मोलों की ऊष्मा","v.k":"प्रकार",
  "w.exo":"ऊष्माक्षेपी","w.endo":"ऊष्माशोषी","w.zero":"लगभग शून्य",
  "t1":"चरण 1: {a} × ({h1}) = {s1} kJ। चरण 2: {b} × ({h2}) = {s2} kJ। हेस का नियम इन्हें जोड़ता है: ΔH = {dh} kJ।",
  "t2x":"ΔH = {dh} kJ ऋणात्मक है: कुल मिलाकर ऊष्मा निकलती है (ऊष्माक्षेपी)। {n} मोल के लिए {q} kJ मुक्त होती है।",
  "t2n":"ΔH = {dh} kJ धनात्मक है: कुल मिलाकर ऊष्मा ली जाती है (ऊष्माशोषी)। {n} मोल के लिए {q} kJ अवशोषित होती है।",
  "t2z":"ΔH ≈ {dh} kJ: दोनों चरण एक-दूसरे को काट देते हैं। {n} मोल के लिए ऊष्मा लगभग {q} kJ है।",
  "t2r":"ऋणात्मक गुणक का अर्थ है कि वह समीकरण उलटा गया है, इसलिए उसके ΔH का चिह्न बदल जाता है।",
  "t3":"पूछिए: दोनों रास्ते एक ही ΔH क्यों दें? (दो मंज़िलों के बीच की ऊँचाई की तरह: यह इस पर निर्भर नहीं कि आप कौन-सी सीढ़ी चढ़ते हैं।)",
  "t4.carbon":"कार्बन सीधे CO₂ में जल सकता है, या पहले कम हवा में CO बनाकर फिर CO से CO₂। C → CO का ΔH सीधे मापना कठिन है, क्योंकि कुछ CO₂ हमेशा बन जाती है, इसलिए इसे चक्र से निकालते हैं: −393.5 − (−283.0) = −110.5 kJ।",
  "t4.warmer":"हैंड वॉर्मर में लोहे का चूर्ण, नमक और पानी होता है; लोहा धीरे-धीरे Fe₂O₃ में ऑक्सीकृत होता है। Fe⁠O से होकर जाएँ या सीधे Fe₂O₃ बने, कुल एक-सा है: प्रति मोल Fe₂O₃ लगभग −824 kJ।",
  "t4.cooking":"मेथेन के लिए उसका निर्माण उलटिए (+74.8 kJ, वापस C और H₂), फिर तत्वों को जलाइए (−393.5 + 2 × (−285.8) = −965.1 kJ): ΔH = −890.3 kJ प्रति मोल, लगभग 55 kJ प्रति ग्राम।",
  "t4.ice":"जमने का ΔH भाप से होकर चक्र से निकल सकता है: पानी → भाप में +45 kJ लगते हैं, भाप → बर्फ में −51 kJ निकलते हैं, इसलिए पानी → बर्फ लगभग −6 kJ प्रति मोल। फ्रीज़र को यही ऊष्मा हटानी होती है।",
  "c.direct":"सीधा रास्ता","c.same":"दोनों रास्तों से वही ΔH","c.s1":"चरण 1: a × ΔH₁","c.s2":"चरण 2: b × ΔH₂","c.q":"{n} मोल की ऊष्मा",
  "q1":"बोर्ड पर: समीकरण 1 का ΔH₁ = {h1} kJ है और × {a} लिया गया; समीकरण 2 का ΔH₂ = {h2} kJ है और × {b} लिया गया। लक्ष्य अभिक्रिया का ΔH और {n} मोल की ऊष्मा ज्ञात कीजिए।",
  "q2":"{e1} का ΔH = {t} kJ और {e2} का ΔH = {s} kJ है। हेस के नियम से {e3} का ΔH ज्ञात कीजिए।",
  "q3":"एक समीकरण का ΔH = {h} kJ है। उसे उलटकर फिर {m} से गुणा करें तो ΔH क्या होगा?",
  "s3a":"उलटने पर: ΔH = {h} kJ",
  "q4":"{f} की दहन एन्थैल्पी ज्ञात कीजिए (पानी द्रव रूप में)। ΔHf: CO₂ = −393.5 kJ, H₂O = −285.8 kJ, {f} = {hf} kJ।"
 },
 te:{
   "sw.st_carbon":"కార్బన్ రెండు దశల్లో మండి కార్బన్ డయాక్సైడ్ అవుతుంది: ముందు కార్బన్ మోనాక్సైడ్, తర్వాత కార్బన్ డయాక్సైడ్.","sw.st_warmer":"హ్యాండ్ వార్మర్‌లో ఇనుప పొడి రెండు దశల్లో నెమ్మదిగా తుప్పు పడుతుంది.","sw.st_cooking":"వంట గ్యాస్ (మీథేన్) మండించడం: మనకు దశ 1, కార్బన్, హైడ్రోజన్ నుంచి మీథేన్ తయారీ, దశ 2, కార్బన్, హైడ్రోజన్ మండించడం తెలుసు.","sw.st_ice":"ఆవిరి మీదుగా చుట్టు దారిలో నీరు నుంచి మంచు: మనకు దశ 1, నీరు నుంచి ఆవిరి, దశ 2, మంచు నుంచి ఆవిరి తెలుసు.","sw.st_kiln":"సున్నపు బట్టీ సున్నపురాయిని పొడి సున్నంగా మారుస్తుంది. మనకు దశ 1, మూలకాల నుంచి సున్నపురాయి తయారీ, దశ 2, వాటి నుంచే పొడి సున్నం, కార్బన్ డయాక్సైడ్ తయారీ తెలుసు.","sw.st_bonds":"హైడ్రోజన్ బస్సు హైడ్రోజన్, ఆక్సిజన్‌లను కలిపి ఆవిరి చేస్తుంది. దశ 1 హైడ్రోజన్, ఆక్సిజన్ అణువులను పరమాణువులుగా విడగొడుతుంది; దశ 2 ఒక ఆవిరి అణువును పరమాణువులుగా విడగొడుతుంది.","sw.st_def":"ఒక చర్య రెండు దశల్లో జరుగుతుంది.","sw.steps":"దశ 1 ఉష్ణ మార్పు {h1}, దశ 2 ఉష్ణ మార్పు {h2} (kJ, కిలోజౌల్‌లు: వేడి పరిమాణం).","sw.hess":"<b>హెస్ నియమం</b>: మొత్తం ఉష్ణ మార్పు ఏ దారిలోనైనా ఒకటే, మెట్ల ద్వారా గానీ లిఫ్టులో గానీ అదే అంతస్తుకు చేరినట్లు. మైనస్ = బయటకు వచ్చిన వేడి, ప్లస్ = లోపలికి తీసుకున్న వేడి.","sw.zero":"దశ {n} ను 0 సార్లు వాడారు, కాబట్టి అది ఏమీ కలపదు.","sw.back1":"దశ {n} <b>వెనక్కి</b> నడుస్తుంది, కాబట్టి దాని గుర్తు మారుతుంది: {a} × {h} = {s}.","sw.backN":"దశ {n} {m} సార్లు <b>వెనక్కి</b> నడుస్తుంది, కాబట్టి దాని గుర్తు మారుతుంది: {a} × {h} = {s}.","sw.once":"దశ {n} ను ఒకసారి వాడారు: {s}.","sw.times":"దశ {n} ను {t} సార్లు వాడారు: {t} × {h} = {s}.","sw.add":"వాటిని కలుపు: {s1} + {s2} = <b>{dh}</b>.","sw.given":"మైనస్, కాబట్టి వేడి <b>బయటకు వస్తుంది</b>.","sw.taken":"ప్లస్, కాబట్టి వేడిని <b>లోపలికి తీసుకోవాలి</b>.","sw.cancel":"దశలు ఒకదాన్నొకటి రద్దు చేసుకుంటాయి, కాబట్టి దాదాపు వేడి లోపలికీ బయటకూ వెళ్లదు.","sw.mole":"అది ఒక్కో మోల్‌కు (కణాల నిర్ణీత లెక్క). {m} మోల్‌లకు: {m} × {dh} = {q}.","sw.tryPos":"ప్రయత్నించు: \"a\" ను ధన సంఖ్య చేసి, నారింజ రంగు దశ-1 బాణం తిరగబడటం చూడు.","sw.tryNeg":"ప్రయత్నించు: \"a\" ను ఋణ సంఖ్య చేసి, నారింజ రంగు దశ-1 బాణం తిరగబడటం చూడు.",
  "ex.kiln":"🏭 సున్నపు బట్టీ: సంభవన ఎంథాల్పీలు",
  "ex.bonds":"🚌 హైడ్రోజన్ బస్సు: బంధ ఎంథాల్పీలు",
  "t4.kiln":"సున్నపు బట్టీ సున్నపురాయిని వేడిచేసి సిమెంటు, సున్నం వేయడానికి పొడి సున్నం తయారుచేస్తుంది: Ca⁠CO₃ → Ca⁠O + CO₂. మూలకాల ద్వారా, ΔH = −(−1206.9) + (−1028.6) = +178.3 kJ, కాబట్టి బట్టీకి నిరంతరం ఉష్ణం ఇవ్వాలి.",
  "t4.bonds":"ఇంధన ఘట బస్సు హైడ్రోజన్, ఆక్సిజన్‌లను కలుపుతుంది. 2 H–H, 1 O=O తెంచండి (2 × 436 + 498 = 1370 kJ), 4 O–H ఏర్పరచండి (4 × 463 = 1852 kJ): 2 మోల్ ఆవిరికి సుమారు −482 kJ, ఈ శక్తే బస్సును నడుపుతుంది.",
  "t5":"ప్రమాణ సంభవన ఎంథాల్పీ ΔfH°: ఒక సమ్మేళనం 1 మోల్ దాని మూలకాల నుంచి ప్రమాణ స్థితుల్లో ఏర్పడినప్పుడు ఎంథాల్పీ మార్పు (మూలకం ΔfH° = 0). కాబట్టి ΔrH° = ΣΔfH°(ఉత్పన్నాలు) − ΣΔfH°(క్రియాజనకాలు); బోర్డుపై ΔH = {dh} kJ.",
  "t6":"బంధ ఎంథాల్పీ మార్గం: ΔrH ≈ Σ(తెగిన బంధాలు) − Σ(ఏర్పడిన బంధాలు). బంధాలు తెంచడానికి శక్తి కావాలి, ఏర్పడినప్పుడు శక్తి విడుదలవుతుంది (H–H 436, O=O 498, O–H 463, C–H 414 kJ/మోల్); సగటు బంధ ఎంథాల్పీలు అంచనా ఇస్తాయి.",
  "t7":"ఇతర ఎంథాల్పీలు కూడా హెస్ నియమం నుంచే: దహనం ΔcH (1 మోల్ మండుతుంది), పరమాణీకరణ, ఉత్పతనం = ద్రవీభవనం + బాష్పీభవనం, ద్రావణం, బోర్న్-హేబర్ చక్రం నుంచి జాలక ఎంథాల్పీ.",
  "q5":"సంభవన ఎంథాల్పీలతో {e} కు ΔrH కనుగొనండి. ΔfH° (kJ/మోల్): ఉత్పన్నాలు {p}; క్రియాజనకాలు {r} (మూలకాలు = 0).",
  "s5a":"ΣΔfH°(ఉత్పన్నాలు) = {p} kJ",
  "s5b":"ΣΔfH°(క్రియాజనకాలు) = {r} kJ",
  "q6":"బంధ ఎంథాల్పీలతో (kJ/మోల్) {e} కు ΔH అంచనా వేయండి: {d}.",
  "s6a":"తెగిన బంధాలు: {b} kJ",
  "s6b":"ఏర్పడిన బంధాలు: {f} kJ",
  "name":"హెస్ నియమం, ఎంథాల్పీ చక్రాలు",
  "fsub":"ΔH₁, ΔH₂ = తెలిసిన రెండు సమీకరణాల ఎంథాల్పీ మార్పులు; a, b = ఒక్కొక్కటి ఎన్నిసార్లు వాడారు (ఋణం = తిరగేసినది); n = లక్ష్య చర్య మోల్‌లు",
  "idea":"ఎంథాల్పీ ఒక స్థితి ప్రమేయం: ప్రారంభం, ముగింపు మధ్య మొత్తం ΔH ఏ దారిలో వెళ్లినా ఒకటే. కాబట్టి తెలిసిన సమీకరణాలను కలిపి, తిరగేసి (గుర్తు మారుతుంది) లేదా గుణించి (ΔH కూడా గుణించబడుతుంది) నేరుగా కొలవలేని ΔH ను కనుగొనవచ్చు.",
  "p.h1":"సమీకరణం 1 ΔH₁","p.a":"సమీకరణం 1 × a","p.h2":"సమీకరణం 2 ΔH₂","p.b":"సమీకరణం 2 × b","p.n":"చర్య జరిగే మొత్తం, మోల్‌లలో",
  "ex.carbon":"🔥 కార్బన్‌ను రెండు దారుల్లో CO₂ గా మండించడం","ex.warmer":"🧤 చేతి వెచ్చదనపు సంచి (ఇనుము తుప్పు)","ex.cooking":"🍳 వంట గ్యాస్ (మీథేన్)","ex.ice":"🧊 మంచు తయారీ",
  "v.dh":"లక్ష్య చర్య ΔH","v.n":"మోల్‌లు","v.q":"ఈ మోల్‌ల ఉష్ణం","v.k":"రకం",
  "w.exo":"ఉష్ణమోచక","w.endo":"ఉష్ణగ్రాహక","w.zero":"దాదాపు సున్న",
  "t1":"మెట్టు 1: {a} × ({h1}) = {s1} kJ. మెట్టు 2: {b} × ({h2}) = {s2} kJ. హెస్ నియమం వీటిని కలుపుతుంది: ΔH = {dh} kJ.",
  "t2x":"ΔH = {dh} kJ ఋణాత్మకం: మొత్తంగా ఉష్ణం విడుదలవుతుంది (ఉష్ణమోచక). {n} మోల్‌లకు {q} kJ విడుదల.",
  "t2n":"ΔH = {dh} kJ ధనాత్మకం: మొత్తంగా ఉష్ణం గ్రహించబడుతుంది (ఉష్ణగ్రాహక). {n} మోల్‌లకు {q} kJ గ్రహణ.",
  "t2z":"ΔH ≈ {dh} kJ: రెండు మెట్లు ఒకదాన్నొకటి రద్దు చేస్తాయి. {n} మోల్‌లకు ఉష్ణం సుమారు {q} kJ.",
  "t2r":"ఋణ గుణకం అంటే ఆ సమీకరణాన్ని తిరగేశారు, కాబట్టి దాని ΔH గుర్తు మారుతుంది.",
  "t3":"అడగండి: రెండు దారులూ ఒకే ΔH ఎందుకు ఇవ్వాలి? (రెండు అంతస్తుల మధ్య ఎత్తులా: ఏ మెట్లు ఎక్కామన్నదానిపై ఆధారపడదు.)",
  "t4.carbon":"కార్బన్ నేరుగా CO₂ గా మండవచ్చు, లేదా తక్కువ గాలిలో ముందు CO గా, తర్వాత CO నుండి CO₂ గా. C → CO ΔH ను కొలవడం కష్టం, ఎందుకంటే కొంత CO₂ ఎప్పుడూ ఏర్పడుతుంది; అందుకే చక్రం నుండి: −393.5 − (−283.0) = −110.5 kJ.",
  "t4.warmer":"చేతి వెచ్చదనపు సంచిలో ఇనుప పొడి, ఉప్పు, నీరు ఉంటాయి; ఇనుము నెమ్మదిగా Fe₂O₃ గా ఆక్సీకరణం చెందుతుంది. Fe⁠O ద్వారా వెళ్లినా, నేరుగా Fe₂O₃ అయినా మొత్తం ఒకటే: ఒక మోల్ Fe₂O₃ కు సుమారు −824 kJ.",
  "t4.cooking":"మీథేన్‌కు దాని ఏర్పాటును తిరగేయండి (+74.8 kJ, తిరిగి C, H₂), తర్వాత మూలకాలను మండించండి (−393.5 + 2 × (−285.8) = −965.1 kJ): ΔH = మోల్‌కు −890.3 kJ, గ్రాముకు సుమారు 55 kJ.",
  "t4.ice":"ఘనీభవనాన్ని ఆవిరి ద్వారా చక్రంతో కనుగొనవచ్చు: నీరు → ఆవిరికి +45 kJ, ఆవిరి → మంచుకు −51 kJ, కాబట్టి నీరు → మంచు మోల్‌కు సుమారు −6 kJ. ఫ్రీజర్ ఈ ఉష్ణాన్ని తీసివేయాలి.",
  "c.direct":"నేరు దారి","c.same":"రెండు దారుల్లో అదే ΔH","c.s1":"మెట్టు 1: a × ΔH₁","c.s2":"మెట్టు 2: b × ΔH₂","c.q":"{n} మోల్‌ల ఉష్ణం",
  "q1":"బోర్డుపై: సమీకరణం 1 కు ΔH₁ = {h1} kJ, దాన్ని × {a} వాడారు; సమీకరణం 2 కు ΔH₂ = {h2} kJ, దాన్ని × {b} వాడారు. లక్ష్య చర్య ΔH, {n} మోల్‌ల ఉష్ణం కనుగొనండి.",
  "q2":"{e1} కు ΔH = {t} kJ, {e2} కు ΔH = {s} kJ. హెస్ నియమంతో {e3} ΔH కనుగొనండి.",
  "q3":"ఒక సమీకరణానికి ΔH = {h} kJ. దాన్ని తిరగేసి తర్వాత {m} తో గుణిస్తే ΔH ఎంత?",
  "s3a":"తిరగేస్తే: ΔH = {h} kJ",
  "q4":"{f} దహన ఎంథాల్పీ కనుగొనండి (నీరు ద్రవంగా). ΔHf: CO₂ = −393.5 kJ, H₂O = −285.8 kJ, {f} = {hf} kJ."
 },
 ta:{
   "sw.st_carbon":"கார்பன் இரண்டு படிகளில் எரிந்து கார்பன் டைஆக்சைடு ஆகிறது: முதலில் கார்பன் மோனாக்சைடு, பிறகு கார்பன் டைஆக்சைடு.","sw.st_warmer":"கை வெப்பமூட்டியில் இரும்புத் தூள் இரண்டு படிகளில் மெதுவாகத் துருப்பிடிக்கிறது.","sw.st_cooking":"சமையல் வாயுவை (மீத்தேன்) எரித்தல்: நமக்குப் படி 1, கார்பன், ஹைட்ரஜனிலிருந்து மீத்தேன் செய்தல், படி 2, கார்பன், ஹைட்ரஜனை எரித்தல் தெரியும்.","sw.st_ice":"நீராவி வழியே சுற்றி நீரிலிருந்து பனிக்கட்டி: நமக்குப் படி 1, நீரிலிருந்து நீராவி, படி 2, பனிக்கட்டியிலிருந்து நீராவி தெரியும்.","sw.st_kiln":"சுண்ணாம்புச் சூளை சுண்ணாம்புக்கல்லை சுட்ட சுண்ணாம்பாக மாற்றுகிறது. நமக்குப் படி 1, தனிமங்களிலிருந்து சுண்ணாம்புக்கல் செய்தல், படி 2, அவற்றிலிருந்தே சுட்ட சுண்ணாம்பும் கார்பன் டைஆக்சைடும் செய்தல் தெரியும்.","sw.st_bonds":"ஹைட்ரஜன் பேருந்து ஹைட்ரஜனையும் ஆக்சிஜனையும் இணைத்து நீராவி ஆக்குகிறது. படி 1 ஹைட்ரஜன், ஆக்சிஜன் மூலக்கூறுகளை அணுக்களாக உடைக்கிறது; படி 2 ஒரு நீராவி மூலக்கூறை அணுக்களாக உடைக்கிறது.","sw.st_def":"ஒரு வினை இரண்டு படிகளில் நடக்கிறது.","sw.steps":"படி 1-இன் வெப்ப மாற்றம் {h1}, படி 2-இன் வெப்ப மாற்றம் {h2} (kJ, கிலோஜூல்: வெப்பத்தின் அளவு).","sw.hess":"<b>ஹெஸ் விதி</b>: மொத்த வெப்ப மாற்றம் எந்த வழியிலும் ஒன்றே, படிக்கட்டு வழியோ மின்தூக்கி வழியோ ஒரே மாடியை அடைவது போல. கழித்தல் = வெளியிடப்பட்ட வெப்பம், கூட்டல் = உள்ளே எடுத்த வெப்பம்.","sw.zero":"படி {n} 0 முறை பயன்படுகிறது, எனவே அது எதையும் சேர்க்காது.","sw.back1":"படி {n} <b>பின்னோக்கி</b> ஓடுகிறது, எனவே அதன் குறி மாறுகிறது: {a} × {h} = {s}.","sw.backN":"படி {n} {m} முறை <b>பின்னோக்கி</b> ஓடுகிறது, எனவே அதன் குறி மாறுகிறது: {a} × {h} = {s}.","sw.once":"படி {n} ஒருமுறை பயன்படுகிறது: {s}.","sw.times":"படி {n} {t} முறை பயன்படுகிறது: {t} × {h} = {s}.","sw.add":"அவற்றைக் கூட்டு: {s1} + {s2} = <b>{dh}</b>.","sw.given":"கழித்தல், எனவே வெப்பம் <b>வெளியிடப்படுகிறது</b>.","sw.taken":"கூட்டல், எனவே வெப்பம் <b>உள்ளே எடுக்கப்பட வேண்டும்</b>.","sw.cancel":"படிகள் ஒன்றையொன்று நீக்குகின்றன, எனவே கிட்டத்தட்ட வெப்பம் உள்ளேயோ வெளியேயோ செல்வதில்லை.","sw.mole":"அது ஒரு மோலுக்கு (துகள்களின் நிலையான எண்ணிக்கை). {m} மோல்களுக்கு: {m} × {dh} = {q}.","sw.tryPos":"முயன்று பார்: \"a\"-ஐ நேர் எண்ணாக்கி, ஆரஞ்சு படி-1 அம்பு திரும்புவதைப் பார்.","sw.tryNeg":"முயன்று பார்: \"a\"-ஐக் குறை எண்ணாக்கி, ஆரஞ்சு படி-1 அம்பு திரும்புவதைப் பார்.",
  "ex.kiln":"🏭 சுண்ணாம்புச் சூளை: உருவாதல் என்தால்பிகள்",
  "ex.bonds":"🚌 ஹைட்ரஜன் பேருந்து: பிணைப்பு என்தால்பிகள்",
  "t4.kiln":"சுண்ணாம்புச் சூளை சுண்ணாம்புக் கல்லைச் சூடாக்கி சிமெண்டுக்கும் வெள்ளையடிப்புக்கும் சுட்ட சுண்ணாம்பு தயாரிக்கிறது: Ca⁠CO₃ → Ca⁠O + CO₂. தனிமங்கள் வழியாக, ΔH = −(−1206.9) + (−1028.6) = +178.3 kJ, எனவே சூளைக்குத் தொடர்ந்து வெப்பம் தர வேண்டும்.",
  "t4.bonds":"எரிபொருள் மின்கலப் பேருந்து ஹைட்ரஜனையும் ஆக்சிஜனையும் இணைக்கிறது. 2 H–H, 1 O=O உடைக்க (2 × 436 + 498 = 1370 kJ), 4 O–H உருவாக்க (4 × 463 = 1852 kJ): 2 மோல் நீராவிக்குச் சுமார் −482 kJ, இந்த ஆற்றலே பேருந்தை ஓட்டுகிறது.",
  "t5":"திட்ட உருவாதல் என்தால்பி ΔfH°: ஒரு சேர்மத்தின் 1 மோல் அதன் தனிமங்களிலிருந்து திட்ட நிலைகளில் உருவாகும்போது ஏற்படும் என்தால்பி மாற்றம் (தனிமத்தின் ΔfH° = 0). எனவே ΔrH° = ΣΔfH°(விளைபொருள்கள்) − ΣΔfH°(வினைபடு பொருள்கள்); பலகையில் ΔH = {dh} kJ.",
  "t6":"பிணைப்பு என்தால்பி வழி: ΔrH ≈ Σ(உடைந்த பிணைப்புகள்) − Σ(உருவான பிணைப்புகள்). பிணைப்பை உடைக்க ஆற்றல் தேவை, உருவாகும்போது ஆற்றல் வெளிவரும் (H–H 436, O=O 498, O–H 463, C–H 414 kJ/மோல்); சராசரி பிணைப்பு என்தால்பிகள் தோராய மதிப்பு தரும்.",
  "t7":"மற்ற பெயரிட்ட என்தால்பிகளும் ஹெஸ் விதியிலிருந்தே: எரிதல் ΔcH (1 மோல் எரிகிறது), அணுவாக்கல், பதங்கமாதல் = உருகுதல் + ஆவியாதல், கரைதல், பார்ன்-ஹேபர் சுழற்சியிலிருந்து படிகக்கூடு என்தால்பி.",
  "q5":"உருவாதல் என்தால்பிகளைக் கொண்டு {e} க்கு ΔrH காண்க. ΔfH° (kJ/மோல்): விளைபொருள்கள் {p}; வினைபடு பொருள்கள் {r} (தனிமங்கள் = 0).",
  "s5a":"ΣΔfH°(விளைபொருள்கள்) = {p} kJ",
  "s5b":"ΣΔfH°(வினைபடு பொருள்கள்) = {r} kJ",
  "q6":"பிணைப்பு என்தால்பிகளைக் கொண்டு (kJ/மோல்) {e} க்கு ΔH மதிப்பிடுக: {d}.",
  "s6a":"உடைந்த பிணைப்புகள்: {b} kJ",
  "s6b":"உருவான பிணைப்புகள்: {f} kJ",
  "name":"ஹெஸ் விதியும் என்தால்பி சுழற்சிகளும்",
  "fsub":"ΔH₁, ΔH₂ = தெரிந்த இரண்டு சமன்பாடுகளின் என்தால்பி மாற்றங்கள்; a, b = ஒவ்வொன்றும் எத்தனை முறை பயன்படுகிறது (எதிர்மம் = தலைகீழ்); n = இலக்கு வினையின் மோல்கள்",
  "idea":"என்தால்பி ஒரு நிலைச் சார்பு: தொடக்கத்துக்கும் முடிவுக்கும் இடையிலான மொத்த ΔH எந்த வழியில் சென்றாலும் ஒன்றே. எனவே தெரிந்த சமன்பாடுகளைக் கூட்டி, தலைகீழாக்கி (குறி மாறும்) அல்லது பெருக்கி (ΔH உம் பெருகும்) நேரடியாக அளக்க முடியாத ΔH ஐக் காணலாம்.",
  "p.h1":"சமன்பாடு 1 இன் ΔH₁","p.a":"சமன்பாடு 1 × a","p.h2":"சமன்பாடு 2 இன் ΔH₂","p.b":"சமன்பாடு 2 × b","p.n":"வினைபுரியும் அளவு, மோல்களில்",
  "ex.carbon":"🔥 கார்பனை இரண்டு வழிகளில் CO₂ ஆக எரித்தல்","ex.warmer":"🧤 கை சூடாக்கி (இரும்பு துருப்பிடித்தல்)","ex.cooking":"🍳 சமையல் எரிவாயு (மீத்தேன்)","ex.ice":"🧊 பனிக்கட்டி செய்தல்",
  "v.dh":"இலக்கு வினையின் ΔH","v.n":"மோல்கள்","v.q":"இந்த மோல்களுக்கான வெப்பம்","v.k":"வகை",
  "w.exo":"வெப்ப உமிழ்","w.endo":"வெப்பம் கொள்","w.zero":"ஏறக்குறைய சுழி",
  "t1":"படி 1: {a} × ({h1}) = {s1} kJ. படி 2: {b} × ({h2}) = {s2} kJ. ஹெஸ் விதி இவற்றைக் கூட்டுகிறது: ΔH = {dh} kJ.",
  "t2x":"ΔH = {dh} kJ எதிர்மம்: மொத்தத்தில் வெப்பம் வெளியிடப்படுகிறது (வெப்ப உமிழ்). {n} மோலுக்கு {q} kJ வெளியாகிறது.",
  "t2n":"ΔH = {dh} kJ நேர்மம்: மொத்தத்தில் வெப்பம் உட்கொள்ளப்படுகிறது (வெப்பம் கொள்). {n} மோலுக்கு {q} kJ உறிஞ்சப்படுகிறது.",
  "t2z":"ΔH ≈ {dh} kJ: இரண்டு படிகளும் ஒன்றையொன்று சமன் செய்கின்றன. {n} மோலுக்கு வெப்பம் சுமார் {q} kJ.",
  "t2r":"எதிர்மப் பெருக்கி என்றால் அந்தச் சமன்பாடு தலைகீழாக்கப்பட்டது, எனவே அதன் ΔH இன் குறி மாறுகிறது.",
  "t3":"கேளுங்கள்: இரண்டு வழிகளும் ஏன் ஒரே ΔH தர வேண்டும்? (இரண்டு மாடிகளுக்கு இடையிலான உயரம் போல: எந்தப் படிக்கட்டில் ஏறினோம் என்பதைப் பொறுத்ததல்ல.)",
  "t4.carbon":"கார்பன் நேரடியாக CO₂ ஆக எரியலாம், அல்லது குறைந்த காற்றில் முதலில் CO ஆகி பின் CO இலிருந்து CO₂ ஆகலாம். C → CO இன் ΔH ஐ அளப்பது கடினம், ஏனெனில் சிறிது CO₂ எப்போதும் உருவாகிறது; எனவே சுழற்சியிலிருந்து: −393.5 − (−283.0) = −110.5 kJ.",
  "t4.warmer":"கை சூடாக்கியில் இரும்புத் தூள், உப்பு, நீர் உள்ளன; இரும்பு மெதுவாக Fe₂O₃ ஆக ஆக்சிஜனேற்றம் அடைகிறது. Fe⁠O வழியாகச் சென்றாலும் நேரடியாக Fe₂O₃ ஆனாலும் மொத்தம் ஒன்றே: ஒரு மோல் Fe₂O₃ க்கு சுமார் −824 kJ.",
  "t4.cooking":"மீத்தேனுக்கு அதன் உருவாதலைத் தலைகீழாக்குங்கள் (+74.8 kJ, மீண்டும் C, H₂), பின் தனிமங்களை எரியுங்கள் (−393.5 + 2 × (−285.8) = −965.1 kJ): ΔH = மோலுக்கு −890.3 kJ, கிராமுக்கு சுமார் 55 kJ.",
  "t4.ice":"உறைதலை நீராவி வழியாகச் சுழற்சியால் காணலாம்: நீர் → நீராவிக்கு +45 kJ, நீராவி → பனிக்கு −51 kJ, எனவே நீர் → பனி மோலுக்கு சுமார் −6 kJ. உறைவிப்பான் இந்த வெப்பத்தை அகற்ற வேண்டும்.",
  "c.direct":"நேரடி வழி","c.same":"இரண்டு வழிகளிலும் அதே ΔH","c.s1":"படி 1: a × ΔH₁","c.s2":"படி 2: b × ΔH₂","c.q":"{n} மோலுக்கான வெப்பம்",
  "q1":"பலகையில்: சமன்பாடு 1 இன் ΔH₁ = {h1} kJ, அது × {a} பயன்படுகிறது; சமன்பாடு 2 இன் ΔH₂ = {h2} kJ, அது × {b} பயன்படுகிறது. இலக்கு வினையின் ΔH ஐயும் {n} மோலுக்கான வெப்பத்தையும் காண்க.",
  "q2":"{e1} இன் ΔH = {t} kJ, {e2} இன் ΔH = {s} kJ. ஹெஸ் விதியைக் கொண்டு {e3} இன் ΔH ஐக் காண்க.",
  "q3":"ஒரு சமன்பாட்டின் ΔH = {h} kJ. அதைத் தலைகீழாக்கி பின் {m} ஆல் பெருக்கினால் ΔH என்ன?",
  "s3a":"தலைகீழாக: ΔH = {h} kJ",
  "q4":"{f} இன் எரிதல் என்தால்பியைக் காண்க (நீர் திரவமாக). ΔHf: CO₂ = −393.5 kJ, H₂O = −285.8 kJ, {f} = {hf} kJ."
 },
 kn:{
   "sw.st_carbon":"ಕಾರ್ಬನ್ ಎರಡು ಹಂತಗಳಲ್ಲಿ ಉರಿದು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಆಗುತ್ತದೆ: ಮೊದಲು ಕಾರ್ಬನ್ ಮೊನಾಕ್ಸೈಡ್, ನಂತರ ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್.","sw.st_warmer":"ಕೈ ಬೆಚ್ಚಗಾಗಿಸುವ ಪ್ಯಾಕ್‌ನಲ್ಲಿ ಕಬ್ಬಿಣದ ಪುಡಿ ಎರಡು ಹಂತಗಳಲ್ಲಿ ನಿಧಾನವಾಗಿ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ.","sw.st_cooking":"ಅಡುಗೆ ಅನಿಲ (ಮೀಥೇನ್) ಉರಿಸುವುದು: ನಮಗೆ ಹಂತ 1, ಕಾರ್ಬನ್ ಮತ್ತು ಹೈಡ್ರೋಜನ್‌ನಿಂದ ಮೀಥೇನ್ ಮಾಡುವುದು, ಮತ್ತು ಹಂತ 2, ಕಾರ್ಬನ್ ಮತ್ತು ಹೈಡ್ರೋಜನ್ ಉರಿಸುವುದು ತಿಳಿದಿದೆ.","sw.st_ice":"ಹಬೆಯ ಮೂಲಕ ಸುತ್ತುಬಳಸಿ ನೀರಿನಿಂದ ಮಂಜುಗಡ್ಡೆ: ನಮಗೆ ಹಂತ 1, ನೀರಿನಿಂದ ಹಬೆ, ಮತ್ತು ಹಂತ 2, ಮಂಜುಗಡ್ಡೆಯಿಂದ ಹಬೆ ತಿಳಿದಿದೆ.","sw.st_kiln":"ಸುಣ್ಣದ ಗೂಡು ಸುಣ್ಣದಕಲ್ಲನ್ನು ಸುಟ್ಟ ಸುಣ್ಣವಾಗಿ ಬದಲಿಸುತ್ತದೆ. ನಮಗೆ ಹಂತ 1, ಧಾತುಗಳಿಂದ ಸುಣ್ಣದಕಲ್ಲು ಮಾಡುವುದು, ಮತ್ತು ಹಂತ 2, ಅವುಗಳಿಂದಲೇ ಸುಟ್ಟ ಸುಣ್ಣ ಮತ್ತು ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್ ಮಾಡುವುದು ತಿಳಿದಿದೆ.","sw.st_bonds":"ಹೈಡ್ರೋಜನ್ ಬಸ್ ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಸೇರಿಸಿ ಹಬೆ ಮಾಡುತ್ತದೆ. ಹಂತ 1 ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಅಣುಗಳನ್ನು ಪರಮಾಣುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ; ಹಂತ 2 ಒಂದು ಹಬೆ ಅಣುವನ್ನು ಪರಮಾಣುಗಳಾಗಿ ಒಡೆಯುತ್ತದೆ.","sw.st_def":"ಒಂದು ಕ್ರಿಯೆ ಎರಡು ಹಂತಗಳಲ್ಲಿ ನಡೆಯುತ್ತದೆ.","sw.steps":"ಹಂತ 1 ರ ಶಾಖ ಬದಲಾವಣೆ {h1}, ಹಂತ 2 ರದು {h2} (kJ, ಕಿಲೋಜೂಲ್: ಶಾಖದ ಪ್ರಮಾಣ).","sw.hess":"<b>ಹೆಸ್ ನಿಯಮ</b>: ಒಟ್ಟು ಶಾಖ ಬದಲಾವಣೆ ಯಾವ ದಾರಿಯಲ್ಲೂ ಒಂದೇ, ಮೆಟ್ಟಿಲಿನಿಂದ ಅಥವಾ ಲಿಫ್ಟ್‌ನಿಂದ ಒಂದೇ ಮಹಡಿ ತಲುಪಿದಂತೆ. ಋಣ = ಹೊರಬಿಟ್ಟ ಶಾಖ, ಧನ = ಒಳತೆಗೆದುಕೊಂಡ ಶಾಖ.","sw.zero":"ಹಂತ {n} ಅನ್ನು 0 ಬಾರಿ ಬಳಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಅದು ಏನನ್ನೂ ಸೇರಿಸುವುದಿಲ್ಲ.","sw.back1":"ಹಂತ {n} <b>ಹಿಮ್ಮುಖವಾಗಿ</b> ನಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ: {a} × {h} = {s}.","sw.backN":"ಹಂತ {n} {m} ಬಾರಿ <b>ಹಿಮ್ಮುಖವಾಗಿ</b> ನಡೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದರ ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ: {a} × {h} = {s}.","sw.once":"ಹಂತ {n} ಅನ್ನು ಒಮ್ಮೆ ಬಳಸಲಾಗಿದೆ: {s}.","sw.times":"ಹಂತ {n} ಅನ್ನು {t} ಬಾರಿ ಬಳಸಲಾಗಿದೆ: {t} × {h} = {s}.","sw.add":"ಅವುಗಳನ್ನು ಕೂಡಿಸು: {s1} + {s2} = <b>{dh}</b>.","sw.given":"ಋಣ, ಆದ್ದರಿಂದ ಶಾಖ <b>ಹೊರಬರುತ್ತದೆ</b>.","sw.taken":"ಧನ, ಆದ್ದರಿಂದ ಶಾಖವನ್ನು <b>ಒಳತೆಗೆದುಕೊಳ್ಳಬೇಕು</b>.","sw.cancel":"ಹಂತಗಳು ಪರಸ್ಪರ ರದ್ದಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ ಬಹುತೇಕ ಶಾಖ ಒಳಗೂ ಹೊರಗೂ ಹೋಗುವುದಿಲ್ಲ.","sw.mole":"ಅದು ಪ್ರತಿ ಮೋಲ್‌ಗೆ (ಕಣಗಳ ನಿಗದಿತ ಎಣಿಕೆ). {m} ಮೋಲ್‌ಗಳಿಗೆ: {m} × {dh} = {q}.","sw.tryPos":"ಪ್ರಯತ್ನಿಸು: \"a\" ಅನ್ನು ಧನ ಸಂಖ್ಯೆ ಮಾಡಿ, ಕಿತ್ತಳೆ ಬಣ್ಣದ ಹಂತ-1 ಬಾಣ ತಿರುಗುವುದನ್ನು ನೋಡು.","sw.tryNeg":"ಪ್ರಯತ್ನಿಸು: \"a\" ಅನ್ನು ಋಣ ಸಂಖ್ಯೆ ಮಾಡಿ, ಕಿತ್ತಳೆ ಬಣ್ಣದ ಹಂತ-1 ಬಾಣ ತಿರುಗುವುದನ್ನು ನೋಡು.",
  "ex.kiln":"🏭 ಸುಣ್ಣದ ಗೂಡು: ರಚನಾ ಎಂಥಾಲ್ಪಿಗಳು",
  "ex.bonds":"🚌 ಹೈಡ್ರೋಜನ್ ಬಸ್: ಬಂಧ ಎಂಥಾಲ್ಪಿಗಳು",
  "t4.kiln":"ಸುಣ್ಣದ ಗೂಡು ಸುಣ್ಣದ ಕಲ್ಲನ್ನು ಬಿಸಿಮಾಡಿ ಸಿಮೆಂಟ್ ಮತ್ತು ಸುಣ್ಣ ಬಳಿಯಲು ಸುಟ್ಟ ಸುಣ್ಣ ತಯಾರಿಸುತ್ತದೆ: Ca⁠CO₃ → Ca⁠O + CO₂. ಧಾತುಗಳ ಮೂಲಕ, ΔH = −(−1206.9) + (−1028.6) = +178.3 kJ, ಆದ್ದರಿಂದ ಗೂಡಿಗೆ ನಿರಂತರ ಉಷ್ಣ ಕೊಡಬೇಕು.",
  "t4.bonds":"ಇಂಧನ ಕೋಶದ ಬಸ್ ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಕ್ಸಿಜನ್ ಜೋಡಿಸುತ್ತದೆ. 2 H–H ಮತ್ತು 1 O=O ಮುರಿಯಿರಿ (2 × 436 + 498 = 1370 kJ), 4 O–H ರಚಿಸಿ (4 × 463 = 1852 kJ): 2 ಮೋಲ್ ಆವಿಗೆ ಸುಮಾರು −482 kJ, ಇದೇ ಶಕ್ತಿ ಬಸ್ ಓಡಿಸುತ್ತದೆ.",
  "t5":"ಪ್ರಮಾಣಿತ ರಚನಾ ಎಂಥಾಲ್ಪಿ ΔfH°: ಒಂದು ಸಂಯುಕ್ತದ 1 ಮೋಲ್ ತನ್ನ ಧಾತುಗಳಿಂದ ಪ್ರಮಾಣಿತ ಸ್ಥಿತಿಯಲ್ಲಿ ಉಂಟಾದಾಗಿನ ಎಂಥಾಲ್ಪಿ ಬದಲಾವಣೆ (ಧಾತುವಿನ ΔfH° = 0). ಆದ್ದರಿಂದ ΔrH° = ΣΔfH°(ಉತ್ಪನ್ನಗಳು) − ΣΔfH°(ಕ್ರಿಯಾಕಾರಕಗಳು); ಫಲಕದಲ್ಲಿ ΔH = {dh} kJ.",
  "t6":"ಬಂಧ ಎಂಥಾಲ್ಪಿ ಮಾರ್ಗ: ΔrH ≈ Σ(ಮುರಿದ ಬಂಧಗಳು) − Σ(ರಚಿತ ಬಂಧಗಳು). ಬಂಧ ಮುರಿಯಲು ಶಕ್ತಿ ಬೇಕು, ರಚನೆಯಾದಾಗ ಶಕ್ತಿ ಹೊರಬರುತ್ತದೆ (H–H 436, O=O 498, O–H 463, C–H 414 kJ/ಮೋಲ್); ಸರಾಸರಿ ಬಂಧ ಎಂಥಾಲ್ಪಿಗಳು ಅಂದಾಜು ಕೊಡುತ್ತವೆ.",
  "t7":"ಇತರ ಹೆಸರಿನ ಎಂಥಾಲ್ಪಿಗಳೂ ಹೆಸ್ ನಿಯಮದಿಂದಲೇ: ದಹನ ΔcH (1 ಮೋಲ್ ಉರಿಯುತ್ತದೆ), ಪರಮಾಣುೀಕರಣ, ಉತ್ಪತನ = ದ್ರವೀಕರಣ + ಬಾಷ್ಪೀಕರಣ, ದ್ರಾವಣ, ಮತ್ತು ಬಾರ್ನ್-ಹೇಬರ್ ಚಕ್ರದಿಂದ ಜಾಲಕ ಎಂಥಾಲ್ಪಿ.",
  "q5":"ರಚನಾ ಎಂಥಾಲ್ಪಿಗಳಿಂದ {e} ಗೆ ΔrH ಕಂಡುಹಿಡಿಯಿರಿ. ΔfH° (kJ/ಮೋಲ್): ಉತ್ಪನ್ನಗಳು {p}; ಕ್ರಿಯಾಕಾರಕಗಳು {r} (ಧಾತುಗಳು = 0).",
  "s5a":"ΣΔfH°(ಉತ್ಪನ್ನಗಳು) = {p} kJ",
  "s5b":"ΣΔfH°(ಕ್ರಿಯಾಕಾರಕಗಳು) = {r} kJ",
  "q6":"ಬಂಧ ಎಂಥಾಲ್ಪಿಗಳಿಂದ (kJ/ಮೋಲ್) {e} ಗೆ ΔH ಅಂದಾಜಿಸಿ: {d}.",
  "s6a":"ಮುರಿದ ಬಂಧಗಳು: {b} kJ",
  "s6b":"ರಚಿತ ಬಂಧಗಳು: {f} kJ",
  "name":"ಹೆಸ್ ನಿಯಮ ಮತ್ತು ಎಂಥಾಲ್ಪಿ ಚಕ್ರಗಳು",
  "fsub":"ΔH₁, ΔH₂ = ತಿಳಿದಿರುವ ಎರಡು ಸಮೀಕರಣಗಳ ಎಂಥಾಲ್ಪಿ ಬದಲಾವಣೆಗಳು; a, b = ಪ್ರತಿಯೊಂದನ್ನು ಎಷ್ಟು ಬಾರಿ ಬಳಸಲಾಗಿದೆ (ಋಣ = ತಿರುಗಿಸಿದ್ದು); n = ಗುರಿ ಕ್ರಿಯೆಯ ಮೋಲ್‌ಗಳು",
  "idea":"ಎಂಥಾಲ್ಪಿ ಒಂದು ಸ್ಥಿತಿ ಉತ್ಪನ್ನ: ಆರಂಭ ಮತ್ತು ಅಂತ್ಯದ ನಡುವಿನ ಒಟ್ಟು ΔH ಯಾವ ದಾರಿಯಲ್ಲಿ ಹೋದರೂ ಒಂದೇ. ಆದ್ದರಿಂದ ತಿಳಿದ ಸಮೀಕರಣಗಳನ್ನು ಕೂಡಿಸಿ, ತಿರುಗಿಸಿ (ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ) ಅಥವಾ ಗುಣಿಸಿ (ΔH ಕೂಡ ಗುಣವಾಗುತ್ತದೆ) ನೇರವಾಗಿ ಅಳೆಯಲಾಗದ ΔH ಕಂಡುಹಿಡಿಯಬಹುದು.",
  "p.h1":"ಸಮೀಕರಣ 1 ರ ΔH₁","p.a":"ಸಮೀಕರಣ 1 × a","p.h2":"ಸಮೀಕರಣ 2 ರ ΔH₂","p.b":"ಸಮೀಕರಣ 2 × b","p.n":"ಕ್ರಿಯೆಯ ಪ್ರಮಾಣ, ಮೋಲ್‌ಗಳಲ್ಲಿ",
  "ex.carbon":"🔥 ಕಾರ್ಬನ್ ಅನ್ನು ಎರಡು ದಾರಿಗಳಲ್ಲಿ CO₂ ಆಗಿ ಉರಿಸುವುದು","ex.warmer":"🧤 ಕೈ ಬೆಚ್ಚಗಾಗಿಸುವ ಚೀಲ (ಕಬ್ಬಿಣ ತುಕ್ಕು)","ex.cooking":"🍳 ಅಡುಗೆ ಅನಿಲ (ಮೀಥೇನ್)","ex.ice":"🧊 ಮಂಜುಗಡ್ಡೆ ತಯಾರಿಕೆ",
  "v.dh":"ಗುರಿ ಕ್ರಿಯೆಯ ΔH","v.n":"ಮೋಲ್‌ಗಳು","v.q":"ಈ ಮೋಲ್‌ಗಳ ಉಷ್ಣ","v.k":"ಬಗೆ",
  "w.exo":"ಉಷ್ಣವಿಮೋಚಕ","w.endo":"ಉಷ್ಣಗ್ರಾಹಕ","w.zero":"ಸುಮಾರು ಸೊನ್ನೆ",
  "t1":"ಹಂತ 1: {a} × ({h1}) = {s1} kJ. ಹಂತ 2: {b} × ({h2}) = {s2} kJ. ಹೆಸ್ ನಿಯಮ ಇವನ್ನು ಕೂಡಿಸುತ್ತದೆ: ΔH = {dh} kJ.",
  "t2x":"ΔH = {dh} kJ ಋಣಾತ್ಮಕ: ಒಟ್ಟಾರೆ ಉಷ್ಣ ಬಿಡುಗಡೆಯಾಗುತ್ತದೆ (ಉಷ್ಣವಿಮೋಚಕ). {n} ಮೋಲ್‌ಗೆ {q} kJ ಬಿಡುಗಡೆ.",
  "t2n":"ΔH = {dh} kJ ಧನಾತ್ಮಕ: ಒಟ್ಟಾರೆ ಉಷ್ಣ ಹೀರಲ್ಪಡುತ್ತದೆ (ಉಷ್ಣಗ್ರಾಹಕ). {n} ಮೋಲ್‌ಗೆ {q} kJ ಹೀರಿಕೆ.",
  "t2z":"ΔH ≈ {dh} kJ: ಎರಡು ಹಂತಗಳು ಒಂದನ್ನೊಂದು ರದ್ದುಗೊಳಿಸುತ್ತವೆ. {n} ಮೋಲ್‌ಗೆ ಉಷ್ಣ ಸುಮಾರು {q} kJ.",
  "t2r":"ಋಣ ಗುಣಕ ಎಂದರೆ ಆ ಸಮೀಕರಣವನ್ನು ತಿರುಗಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಅದರ ΔH ಚಿಹ್ನೆ ಬದಲಾಗುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಎರಡೂ ದಾರಿಗಳು ಒಂದೇ ΔH ಏಕೆ ಕೊಡಬೇಕು? (ಎರಡು ಮಹಡಿಗಳ ನಡುವಿನ ಎತ್ತರದಂತೆ: ಯಾವ ಮೆಟ್ಟಿಲು ಹತ್ತಿದೆವು ಎಂಬುದರ ಮೇಲೆ ಅವಲಂಬಿಸಿಲ್ಲ.)",
  "t4.carbon":"ಕಾರ್ಬನ್ ನೇರವಾಗಿ CO₂ ಆಗಿ ಉರಿಯಬಹುದು, ಅಥವಾ ಕಡಿಮೆ ಗಾಳಿಯಲ್ಲಿ ಮೊದಲು CO ಆಗಿ ನಂತರ CO ಯಿಂದ CO₂ ಆಗಬಹುದು. C → CO ದ ΔH ಅಳೆಯುವುದು ಕಷ್ಟ, ಏಕೆಂದರೆ ಸ್ವಲ್ಪ CO₂ ಯಾವಾಗಲೂ ಉಂಟಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಚಕ್ರದಿಂದ: −393.5 − (−283.0) = −110.5 kJ.",
  "t4.warmer":"ಕೈ ಬೆಚ್ಚಗಾಗಿಸುವ ಚೀಲದಲ್ಲಿ ಕಬ್ಬಿಣದ ಪುಡಿ, ಉಪ್ಪು, ನೀರು ಇರುತ್ತವೆ; ಕಬ್ಬಿಣ ನಿಧಾನವಾಗಿ Fe₂O₃ ಆಗಿ ಉತ್ಕರ್ಷಣಗೊಳ್ಳುತ್ತದೆ. Fe⁠O ಮೂಲಕ ಹೋದರೂ ನೇರವಾಗಿ Fe₂O₃ ಆದರೂ ಒಟ್ಟು ಒಂದೇ: ಒಂದು ಮೋಲ್ Fe₂O₃ ಗೆ ಸುಮಾರು −824 kJ.",
  "t4.cooking":"ಮೀಥೇನ್‌ಗೆ ಅದರ ರಚನೆಯನ್ನು ತಿರುಗಿಸಿ (+74.8 kJ, ಮತ್ತೆ C ಮತ್ತು H₂), ನಂತರ ಧಾತುಗಳನ್ನು ಉರಿಸಿ (−393.5 + 2 × (−285.8) = −965.1 kJ): ΔH = ಮೋಲ್‌ಗೆ −890.3 kJ, ಗ್ರಾಮ್‌ಗೆ ಸುಮಾರು 55 kJ.",
  "t4.ice":"ಘನೀಕರಣವನ್ನು ಆವಿಯ ಮೂಲಕ ಚಕ್ರದಿಂದ ಕಂಡುಹಿಡಿಯಬಹುದು: ನೀರು → ಆವಿಗೆ +45 kJ, ಆವಿ → ಮಂಜುಗಡ್ಡೆಗೆ −51 kJ, ಆದ್ದರಿಂದ ನೀರು → ಮಂಜುಗಡ್ಡೆ ಮೋಲ್‌ಗೆ ಸುಮಾರು −6 kJ. ಫ್ರೀಜರ್ ಈ ಉಷ್ಣವನ್ನು ತೆಗೆಯಬೇಕು.",
  "c.direct":"ನೇರ ದಾರಿ","c.same":"ಎರಡೂ ದಾರಿಗಳಲ್ಲಿ ಅದೇ ΔH","c.s1":"ಹಂತ 1: a × ΔH₁","c.s2":"ಹಂತ 2: b × ΔH₂","c.q":"{n} ಮೋಲ್‌ನ ಉಷ್ಣ",
  "q1":"ಫಲಕದಲ್ಲಿ: ಸಮೀಕರಣ 1 ರ ΔH₁ = {h1} kJ, ಅದನ್ನು × {a} ಬಳಸಲಾಗಿದೆ; ಸಮೀಕರಣ 2 ರ ΔH₂ = {h2} kJ, ಅದನ್ನು × {b} ಬಳಸಲಾಗಿದೆ. ಗುರಿ ಕ್ರಿಯೆಯ ΔH ಮತ್ತು {n} ಮೋಲ್‌ನ ಉಷ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{e1} ರ ΔH = {t} kJ ಮತ್ತು {e2} ರ ΔH = {s} kJ. ಹೆಸ್ ನಿಯಮದಿಂದ {e3} ರ ΔH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಸಮೀಕರಣದ ΔH = {h} kJ. ಅದನ್ನು ತಿರುಗಿಸಿ ನಂತರ {m} ರಿಂದ ಗುಣಿಸಿದರೆ ΔH ಎಷ್ಟು?",
  "s3a":"ತಿರುಗಿಸಿದಾಗ: ΔH = {h} kJ",
  "q4":"{f} ನ ದಹನ ಎಂಥಾಲ್ಪಿ ಕಂಡುಹಿಡಿಯಿರಿ (ನೀರು ದ್ರವವಾಗಿ). ΔHf: CO₂ = −393.5 kJ, H₂O = −285.8 kJ, {f} = {hf} kJ."
 }
},
kw:{
  en:{law:["hess","enthalpy cycle","energy cycle","state function","thermochemical cycle","two routes","reverse the equation"],
    ex:{kiln:["lime kiln","quicklime","enthalpy of formation","formation enthalp","heat of formation"],bonds:["bond enthalp","hydrogen bus","fuel cell bus","bonds broken"],carbon:["carbon monoxide","burning carbon","carbon to co2","charcoal"],warmer:["hand warmer","heat pack","iron powder","feo"],cooking:["cooking gas","methane gas","burning methane","natural gas"],ice:["making ice","ice cube","ice tray","freezer"]},
    param:{n:["moles","amount"],a:["multiplier"]},hs:[],kj:["kilojoule"],mol:["mol"]},
  es:{law:["ley de hess","hess","ciclo de entalpía","ciclo energético","función de estado","dos caminos"],
    ex:{kiln:["horno de cal","piedra caliza","cal viva","entalpía de formación","calor de formación"],bonds:["entalpía de enlace","autobús de hidrógeno"],carbon:["monóxido de carbono","quemar carbono","carbón vegetal"],warmer:["calientamanos","bolsa de calor","hierro en polvo"],cooking:["gas de cocina","metano","gas natural"],ice:["hacer hielo","cubito de hielo","congelador"]},
    param:{n:["moles"]},hs:[],kj:["kilojulio"],mol:["mol"]},
  hi:{law:["हेस का","हेस के","एन्थैल्पी चक्र","ऊर्जा चक्र","अवस्था फलन","दो रास्ते"],
    ex:{kiln:["चूने का भट्ठा","संभवन एन्थैल्पी"],bonds:["आबंध एन्थैल्पी","हाइड्रोजन बस"],carbon:["कार्बन मोनोऑक्साइड","कार्बन जलाना","लकड़ी का कोयला"],warmer:["हैंड वॉर्मर","हाथ गरम","लोहे का चूर्ण"],cooking:["रसोई गैस","मेथेन","खाना पकाना"],ice:["बर्फ बनाना","बर्फ जमाना","फ्रीज़र"]},
    param:{n:["मोल"]},hs:["हेस का","हेस के","एन्थैल्पी चक्र","अवस्था फलन"],kj:["किलोजूल"],mol:["मोल"]},
  te:{law:["హెస్ నియమ","హెస్ స్థిర","ఎంథాల్పీ చక్ర","శక్తి చక్ర","స్థితి ప్రమేయ","రెండు దారు"],
    ex:{kiln:["సున్నపు బట్టీ","సున్నపురాయి","సంభవన ఎంథాల్పీ"],bonds:["బంధ ఎంథాల్పీ","హైడ్రోజన్ బస్సు"],carbon:["కార్బన్ మోనాక్సైడ్","కార్బన్ మండ","బొగ్గు మండ"],warmer:["చేతి వెచ్చదన","హ్యాండ్ వార్మర్","ఇనుప పొడి"],cooking:["వంట గ్యాస్","మీథేన్"],ice:["మంచు తయారీ","మంచు ముక్క","ఫ్రీజర్"]},
    param:{n:["మోల్"]},hs:["హెస్ నియమ","హెస్ స్థిర","ఎంథాల్పీ చక్ర","స్థితి ప్రమేయ"],kj:["కిలోజౌల్"],mol:["మోల్"]},
  ta:{law:["ஹெஸ் விதி","ஹெஸ்ஸின்","என்தால்பி சுழற்சி","ஆற்றல் சுழற்சி","நிலைச் சார்பு","இரண்டு வழி"],
    ex:{kiln:["சுண்ணாம்புச் சூளை","சுண்ணாம்புக் கல்","உருவாதல் என்தால்பி"],bonds:["பிணைப்பு என்தால்பி","ஹைட்ரஜன் பேருந்து"],carbon:["கார்பன் மோனாக்சைடு","கார்பனை எரி","மரக்கரி"],warmer:["கை சூடாக்கி","கை வெப்பமூட்டி","இரும்புத் தூள்"],cooking:["சமையல் எரிவாயு","மீத்தேன்"],ice:["பனிக்கட்டி செய்","உறைவிப்பான்"]},
    param:{n:["மோல்"]},hs:["ஹெஸ் விதி","ஹெஸ்ஸின்","என்தால்பி சுழற்சி","நிலைச் சார்பு"],kj:["கிலோஜூல்"],mol:["மோல்"]},
  kn:{law:["ಹೆಸ್ ನಿಯಮ","ಹೆಸ್‌ನ","ಎಂಥಾಲ್ಪಿ ಚಕ್ರ","ಶಕ್ತಿ ಚಕ್ರ","ಸ್ಥಿತಿ ಉತ್ಪನ್ನ","ಎರಡು ದಾರಿ","ಎರಡು ಹಂತ"],
    ex:{kiln:["ಸುಣ್ಣದ ಗೂಡು","ಸುಣ್ಣದ ಕಲ್ಲು","ರಚನಾ ಎಂಥಾಲ್ಪಿ"],bonds:["ಬಂಧ ಎಂಥಾಲ್ಪಿ","ಹೈಡ್ರೋಜನ್ ಬಸ್"],carbon:["ಕಾರ್ಬನ್ ಮೊನಾಕ್ಸೈಡ್","ಕಾರ್ಬನ್ ಉರಿಸ","ಇದ್ದಿಲು"],warmer:["ಕೈ ಬೆಚ್ಚಗಾಗಿಸುವ","ಹ್ಯಾಂಡ್ ವಾರ್ಮರ್","ಕಬ್ಬಿಣದ ಪುಡಿ"],cooking:["ಅಡುಗೆ ಅನಿಲ","ಮೀಥೇನ್"],ice:["ಮಂಜುಗಡ್ಡೆ ತಯಾರ","ಫ್ರೀಜರ್"]},
    param:{n:["ಮೋಲ್"]},hs:["ಹೆಸ್ ನಿಯಮ","ಹೆಸ್‌ನ","ಎಂಥಾಲ್ಪಿ ಚಕ್ರ","ಸ್ಥಿತಿ ಉತ್ಪನ್ನ"],kj:["ಕಿಲೋಜೂಲ್"],mol:["ಮೋಲ್"]}
}
});
})(window.TB);
