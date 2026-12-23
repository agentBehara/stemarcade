// Taylor & Maclaurin Polynomials and Error Bounds — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='taylor', tx=TB.tr(ID);
const F=['eˣ','sin x','cos x','1 ÷ (1 − x)','ln(1 + x)'], fi=v=>Math.max(0,F.indexOf(v));
const fact=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
const fval=(k,x)=>k===0?Math.exp(x):k===1?Math.sin(x):k===2?Math.cos(x):k===3?(Math.abs(1-x)<1e-12?Infinity:1/(1-x)):(x<=-1?NaN:Math.log(1+x));
const coef=(k,c,j)=>k===0?Math.exp(c)/fact(j):k===1?Math.sin(c+j*Math.PI/2)/fact(j):k===2?Math.cos(c+j*Math.PI/2)/fact(j):k===3?1/Math.pow(1-c,j+1):(j===0?Math.log(1+c):(j%2?1:-1)/(j*Math.pow(1+c,j)));
const sup=s=>String(s).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
TB.topic({
id:ID, subj:'math', ord:146, short:"f(x) ≈ Σ f⁽ᵏ⁾(c)(x − c)ᵏ ÷ k!",
hint:[],
route:[{re:'taylor|maclaurin|power series|radius of convergence|interval of convergence|lagrange error|error bound|serie de (taylor|maclaurin|potencias)|radio de convergencia|polinomio de taylor',kw:'tyw',s:30}],
formula:'Pₙ(x) = Σ f⁽ᵏ⁾(c) (x − c)ᵏ ÷ k!,  |Rₙ| ≤ M|x − c|ⁿ⁺¹ ÷ (n + 1)!',
params:{ fn:{l:'p.fn',choice:F}, n:{l:'p.n',u:'',min:0,max:12,step:1}, x:{l:'p.x',u:'',min:-3,max:3,step:0.05}, c:{l:'p.c',u:'',min:-0.5,max:0.5,step:0.25} },
examples:[
  {id:'calc',set:{fn:F[1],n:5,x:0.5,c:0}},
  {id:'cells',set:{fn:F[0],n:4,x:1,c:0}},
  {id:'horizon',set:{fn:F[2],n:2,x:0.3,c:0}},
  {id:'market',set:{fn:F[3],n:6,x:0.6,c:0}},
  {id:'bank',set:{fn:F[4],n:2,x:0.08,c:0}}
],
calc(p){ const k=fi(p.fn), n=Math.round(p.n), c=p.c, x=p.x, A=[]; for(let j=0;j<=n;j++) A.push(coef(k,c,j));
  const P=v=>{ let s=0, w=1; for(let j=0;j<=n;j++){ s+=A[j]*w; w*=v-c; } return s; };
  const f=fval(k,x), Pn=P(x), err=Math.abs(f-Pn), d=Math.abs(x-c), lo=Math.min(x,c), hi=Math.max(x,c);
  const M=k===0?Math.exp(hi):k<3?1:k===3?(hi<1?fact(n+1)/Math.pow(1-hi,n+2):Infinity):(lo>-1?fact(n)/Math.pow(1+lo,n+1):Infinity);
  const bound=M*Math.pow(d,n+1)/fact(n+1), R=k<3?Infinity:k===3?Math.abs(1-c):Math.abs(1+c), inside=d<R||(k===4&&Math.abs(x-c-R)<1e-9&&x>c);
  return {k,n,c,A,P,f,Pn,err,bound,R,inside,M}; },
pstr(r,max=4){ const T=[]; for(let j=0;j<=r.n&&T.length<max;j++){ const a=r.A[j]; if(Math.abs(a)<1e-12) continue; const xs=j===0?'':(r.c===0?'x':'(x '+(r.c<0?'+ '+fmt(-r.c):'− '+fmt(r.c))+')')+(j>1?sup(j):'');
    T.push((T.length?(a<0?' − ':' + '):(a<0?'−':''))+(j===0||Math.abs(Math.abs(a)-1)>1e-9?fmt(Math.abs(a),4):'')+xs); }
  let s=T.join('')||'0'; let more=0; for(let j=0;j<=r.n;j++) if(Math.abs(r.A[j])>1e-12) more++; return s+(more>max?' + …':''); },
vals(p,r,ex){ return [['P'+r.n+'(x)',this.pstr(r)],['x',fmt(p.x)],['f(x)',fmt(r.f,6)],['P'+r.n+'(x) =',fmt(r.Pn,6)],[tx('v.err'),fmt(r.err,6)],[tx('v.bound'),isFinite(r.bound)?'≤ '+fmt(r.bound,6):'—'],[tx('v.R'),isFinite(r.R)?fmt(r.R,3):'∞'],[tx('v.in'),r.inside?tx('yes'):tx('no')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), M=(v,d)=>!isFinite(v)?S('undef'):fmt(v,d).replace(/^-/,'−'), x=M(p.x), n=r.n, out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['calc','cells','horizon','market','bank'].includes(ex.id)?S('ex_'+ex.id):'undefined')+' '+S('here',{F:F[r.k],x}));
  out.push(S('idea'));
  out.push(S(r.err<0.00005?'degSmall':'deg',{n,P:this.pstr(r,4),Pn:M(r.Pn,4),f:M(r.f,4),err:M(r.err,4)}));
  out.push(r.inside?(isFinite(r.bound)?S(r.bound<0.00005?'boundSmall':'bound',{b:M(r.bound,4)}):S('better')):S('outside',{x}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={n:r.n,x:fmt(p.x),c:fmt(p.c),f:fmt(r.f,6),P:fmt(r.Pn,6),e:fmt(r.err,6),b:isFinite(r.bound)?fmt(r.bound,6):'∞',R:isFinite(r.R)?fmt(r.R,3):'∞',F:F[r.k]};
  return [tx('t1',o),tx('t2.'+r.k,o),tx(r.inside?'t3':'t3o',o),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); c.save(); const fin=t>=999, k=r.k, x0=60, x1=620, y0=50, y1=470, XL=-3.2, XR=3.2;
  const ymax=k===0?Math.min(Math.exp(3)*1.05,25):k<3?2.2:6, ymin=k===0?-2:k<3?-2.2:-6;
  const X=v=>x0+(v-XL)/(XR-XL)*(x1-x0), Y=v=>y1-(clamp(v,ymin-1,ymax+1)-ymin)/(ymax-ymin)*(y1-y0);
  // interval of convergence
  if(isFinite(r.R)){ c.fillStyle='rgba(61,220,151,0.13)'; c.fillRect(X(Math.max(XL,r.c-r.R)),y0,X(Math.min(XR,r.c+r.R))-X(Math.max(XL,r.c-r.R)),y1-y0); }
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0,Y(0)); c.lineTo(x1,Y(0)); c.moveTo(X(0),y0); c.lineTo(X(0),y1); c.stroke();
  const curve=(g,col,w)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); let pen=false; for(let i=0;i<=400;i++){ const v=XL+(XR-XL)*i/400, y=g(v); if(!isFinite(y)||y>ymax+1||y<ymin-1){ pen=false; continue; } pen?c.lineTo(X(v),Y(y)):c.moveTo(X(v),Y(y)); pen=true; } c.stroke(); };
  c.save(); c.beginPath(); c.rect(x0,y0,x1-x0,y1-y0); c.clip();
  curve(v=>fval(k,v),THEME.vel,4);
  // the polynomial grows degree by degree in the animation
  const dshow=fin?r.n:Math.min(r.n,Math.floor((t%(1.2*(r.n+2)))/1.2));
  for(let d=0;d<dshow;d++){ const Q=v=>{ let s=0,w=1; for(let j=0;j<=d;j++){ s+=r.A[j]*w; w*=v-r.c; } return s; }; c.globalAlpha=0.25; curve(Q,THEME.gold,2); c.globalAlpha=1; }
  const Qd=v=>{ let s=0,w=1; for(let j=0;j<=dshow;j++){ s+=r.A[j]*w; w*=v-r.c; } return s; }; curve(Qd,THEME.gold,3.5);
  c.restore();
  // error gap at x
  const fx=r.f, px=X(p.x); c.strokeStyle=THEME.force; c.lineWidth=3; if(isFinite(fx)){ c.beginPath(); c.moveTo(px,Y(fx)); c.lineTo(px,Y(r.Pn)); c.stroke(); c.fillStyle=THEME.vel; c.beginPath(); c.arc(px,Y(fx),6,0,7); c.fill(); }
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,Y(r.Pn),6,0,7); c.fill(); c.fillStyle=THEME.ink; c.beginPath(); c.arc(X(r.c),Y(0),5,0,7); c.fill();
  label(c,'c = '+fmt(r.c),X(r.c),Y(0)+20,THEME.ink,12); label(c,'x = '+fmt(p.x),px,y1-12,THEME.force,13);
  label(c,'P'+dshow,x0+40,y0+14,THEME.gold,15); label(c,'f(x) = '+F[k],x0+150,y0+14,THEME.vel,15);
  label(c,{calc:'🧮',cells:'🦠',horizon:'🌅',market:'🛒',bank:'🏦'}[ex.id],x1-20,y0+14,THEME.ink,20);
  readout(c,['P'+r.n+'(x) = '+this.pstr(r,3),'f('+fmt(p.x)+') = '+fmt(r.f,6),'P'+r.n+'('+fmt(p.x)+') = '+fmt(r.Pn,6),'|f − P| = '+fmt(r.err,6),'≤ M|x − c|'+sup(r.n+1)+' ÷ '+(r.n+1)+'! = '+(isFinite(r.bound)?fmt(r.bound,6):'∞'),'R = '+(isFinite(r.R)?fmt(r.R,3):'∞')],W-330,30);
  c.restore(); },
problems(p,r,ex){ const n=r.n, xs=fmt(p.x);
  const cur={from:true,q:tx('q1',{f:F[r.k],n,c:fmt(p.c),x:xs}),steps:['P'+n+'(x) = '+this.pstr(r,5),`P${n}(${xs}) = ${fmt(r.Pn,6)},  f(${xs}) = ${fmt(r.f,6)}`,`|R${n}| ≤ M × ${fmt(Math.abs(p.x-p.c),3)}${sup(n+1)} ÷ ${n+1}! = ${isFinite(r.bound)?fmt(r.bound,6):'∞'}`],ans:`${fmt(r.Pn,6)}; |f − P| = ${fmt(r.err,6)}`};
  const x2=pick([0.1,0.2,0.3,0.5]), n2=pick([2,3]); let s2=0; for(let j=0;j<=n2;j++) s2+=Math.pow(x2,j)/fact(j);
  const q2={q:tx('q2',{n:n2,x:x2}),steps:[n2===2?'P₂(x) = 1 + x + x²/2':'P₃(x) = 1 + x + x²/2 + x³/6',`P${n2}(${x2}) = ${fmt(s2,6)}`],ans:fmt(s2,6)};
  const x3=pick([0.2,0.5,1]), n3=pick([3,5]); const b3=Math.pow(x3,n3+1)/fact(n3+1);
  const q3={q:tx('q3',{n:n3,x:x3}),steps:['|f⁽ⁿ⁺¹⁾| ≤ 1 ⇒ M = 1',`|R| ≤ ${x3}${sup(n3+1)} ÷ ${n3+1}! = ${fmt(b3,7)}`],ans:'≤ '+fmt(b3,7)};
  const k4=pick([2,3,4,5]);
  const q4={q:tx('q4',{k:k4}),steps:[`|aₙ₊₁ ÷ aₙ| = |x| ÷ ${k4}`,`|x| ÷ ${k4} < 1 ⇔ |x| < ${k4}`,tx('s4c',{k:k4})],ans:'R = '+k4+';  (−'+k4+', '+k4+')'};
  const k5=pick([2,3,-2]), m5=pick([2,3,4]);
  const q5={q:tx('q5',{k:k5,m:m5}),steps:[`e^(${k5}x) = Σ (${k5}x)ⁿ ÷ n!`,`(${k5})${sup(m5)} ÷ ${m5}! = ${fmt(Math.pow(k5,m5),4)} ÷ ${fact(m5)}`],ans:fmt(Math.pow(k5,m5)/fact(m5),5)};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const low=x.raw.toLowerCase().replace(/−/g,'-'), used=v=>nums.forEach(n=>{ if(n.v===v) n.kind='used'; });
  if(/e\s*\^\s*x|eˣ|\bexp\b/.test(low)) setP('fn',F[0],'eˣ'); else if(/\bsin\s*x|\bsen\s*x/.test(low)) setP('fn',F[1],'sin x'); else if(/\bcos\s*x/.test(low)) setP('fn',F[2],'cos x'); else if(/1\s*\/\s*\(\s*1\s*-\s*x\s*\)/.test(low)) setP('fn',F[3],'1 ÷ (1 − x)'); else if(/ln\s*\(\s*1\s*\+\s*x\s*\)|log\s*\(\s*1\s*\+\s*x\s*\)/.test(low)) setP('fn',F[4],'ln(1 + x)');
  let m=low.match(/(?:degree|order|grado|घात|ఘాతం|படி|ಘಾತ|ಡಿಗ್ರಿ)\s*(\d+)/)||low.match(/(\d+)(?:st|nd|rd|th)[- ](?:degree|order)/)||low.match(/\bp\s*(\d+)\b/); if(m){ setP('n',+m[1],'n = '+m[1]); used(+m[1]); }
  m=low.match(/(?:at|en|पर|వద్ద|இல்|ನಲ್ಲಿ)?\s*x\s*=\s*(-?\d+(?:\.\d+)?)/); if(m){ setP('x',+m[1],'x = '+m[1]); used(Math.abs(+m[1])); }
  m=low.match(/(?:about|around|centered at|alrededor de|centrado en)\s*(?:x\s*=\s*)?(-?\d+(?:\.\d+)?)/); if(m){ setP('c',+m[1],'c = '+m[1]); used(Math.abs(+m[1])); }
  ['1','2','0.5','0.25'].forEach(()=>{}); },
tests:[
  ["en","maclaurin polynomial of sin x, degree 5, at x = 0.5: how a calculator finds sine","calc",{"fn":F[1],"n":5,"x":0.5}],
  ["en","taylor polynomial of e^x for bacteria growth in a lab, degree 4 at x = 1, error bound","cells",{"fn":F[0],"n":4,"x":1}],
  ["en","taylor series of cos x for the curve of the earth and the horizon, degree 2 at x = 0.3","horizon",{"fn":F[2],"n":2,"x":0.3}],
  ["en","power series 1/(1 - x) for the spending multiplier in a market, degree 6 at x = 0.6, radius of convergence","market",{"fn":F[3],"n":6,"x":0.6}],
  ["en","maclaurin series of ln(1 + x) for bank interest rule of 72, degree 2 at x = 0.08","bank",{"fn":F[4],"n":2,"x":0.08}],
  ["es","polinomio de taylor de sen x, grado 3, x = 1, calculadora","calc",{"fn":F[1],"n":3,"x":1}],
  ["es","serie de maclaurin de e^x, bacterias, grado 6 en x = 2","cells",{"fn":F[0],"n":6,"x":2}],
  ["hi","टेलर बहुपद: कैलकुलेटर sin x, घात 7, x = 1.5","calc",{"fn":F[1],"n":7,"x":1.5}],
  ["hi","मैक्लॉरिन श्रेणी: बैंक ब्याज ln(1 + x), घात 3, x = 0.1","bank",{"fn":F[4],"n":3,"x":0.1}],
  ["te","టేలర్ బహుపది: క్షితిజం cos x, ఘాతం 4, x = 0.5","horizon",{"fn":F[2],"n":4,"x":0.5}],
  ["te","మెక్లారిన్ శ్రేణి: మార్కెట్ గుణకం 1/(1 - x), ఘాతం 5, x = 0.5","market",{"fn":F[3],"n":5,"x":0.5}],
  ["ta","டெய்லர் பல்லுறுப்புக்கோவை: பாக்டீரியா e^x, படி 3, x = 0.5","cells",{"fn":F[0],"n":3,"x":0.5}],
  ["ta","மெக்லாரின் தொடர்: கணிப்பான் sin x, படி 5, x = 2","calc",{"fn":F[1],"n":5,"x":2}],
  ["kn","ಟೇಲರ್ ಬಹುಪದ: ಬ್ಯಾಂಕ್ ಬಡ್ಡಿ ln(1 + x), ಘಾತ 4, x = 0.2","bank",{"fn":F[4],"n":4,"x":0.2}],
  ["kn","ಮೆಕ್ಲಾರಿನ್ ಶ್ರೇಢಿ: ದಿಗಂತ cos x, ಘಾತ 2, x = 0.4","horizon",{"fn":F[2],"n":2,"x":0.4}]
],
i18n:{
 en:{
   "sw.undef":"undefined","sw.ex_calc":"A calculator can only add and multiply. How does it find sin x?","sw.ex_cells":"Bacteria grow like eˣ. We want a quick estimate.","sw.ex_horizon":"The Earth's curve uses cos x, which we want to estimate.","sw.ex_market":"Money re-spent again and again adds up to 1 ÷ (1 − x).","sw.ex_bank":"Interest uses ln(1 + x), which we want to estimate.","sw.here":"Here f(x) = {F}, at x = {x}.","sw.idea":"A <b>Taylor polynomial</b> copies a curve near a point using only +, − and ×. More terms (a higher degree n) copy it better, over a wider range.","sw.deg":"With degree {n}: P = {P} gives <b>{Pn}</b>. The true value is {f}, so the error is {err}.","sw.degSmall":"With degree {n}: P = {P} gives <b>{Pn}</b>. The true value is {f}, so the error is less than 0.0001.","sw.bound":"A safe promise (error bound): the error is at most {b}.","sw.boundSmall":"A safe promise (error bound): the error is less than 0.0001.","sw.better":"Adding more terms keeps making it better.","sw.outside":"But x = {x} is outside the range where this copy works, so adding more terms makes it <b>worse</b>, not better.","sw.try":"Try it: raise the degree n and watch the gold polynomial curve hug the blue curve further out.",
  "name":"Taylor & Maclaurin Polynomials and Error Bounds",
  "fsub":"match the function's value and its first n derivatives at x = c; the error is at most M|x − c|ⁿ⁺¹ ÷ (n + 1)!",
  "idea":"A Taylor polynomial copies a function near a point c using its derivatives there: Pₙ(x) = f(c) + f′(c)(x − c) + f″(c)(x − c)²/2! + … About c = 0 it is called a Maclaurin polynomial. More terms hug the curve over a wider range — but only inside the interval of convergence.",
  "p.fn":"function","p.n":"degree n","p.x":"x","p.c":"centre c",
  "ex.calc":"🧮 How a calculator finds sin x","ex.cells":"🦠 Bacteria growth eˣ","ex.horizon":"🌅 Earth's curve and the horizon","ex.market":"🛒 Spending multiplier 1 ÷ (1 − x)","ex.bank":"🏦 Rule of 72 for interest",
  "v.err":"actual error","v.bound":"error bound","v.R":"radius of convergence","v.in":"x inside the interval?","yes":"yes","no":"no",
  "t1":"With degree {n} about c = {c}: P{n}({x}) = {P}, while f({x}) = {f}. The error is {e}.",
  "t2.0":"eˣ = 1 + x + x²/2! + x³/3! + … converges for every x (R = ∞). Each derivative of eˣ is eˣ, so all coefficients are simply 1/k! when c = 0.",
  "t2.1":"sin x = x − x³/3! + x⁵/5! − … has only odd powers (sin is odd) and converges for every x. For small x, sin x ≈ x.",
  "t2.2":"cos x = 1 − x²/2! + x⁴/4! − … has only even powers (cos is even) and converges for every x. For small x, cos x ≈ 1 − x²/2.",
  "t2.3":"1 ÷ (1 − x) = 1 + x + x² + x³ + … is a geometric series: it converges only for |x − c| < {R}. Outside, adding terms makes things worse.",
  "t2.4":"ln(1 + x) = x − x²/2 + x³/3 − … converges for −1 < x ≤ 1 (radius {R} about c). At x = 1 it gives ln 2 slowly.",
  "t3":"Lagrange bound: |error| ≤ M|x − c|ⁿ⁺¹ ÷ (n + 1)! = {b}, and the real error {e} is indeed below it. Ask: what happens to the bound if you add one more term?",
  "t3o":"x is outside the interval of convergence (radius {R}), so adding terms does not help: the polynomial runs away from the function.",
  "t4.calc":"Calculators and computers find sin, cos and eˣ by adding a few polynomial terms, after shrinking x to a small angle.",
  "t4.cells":"Lab scientists use eˣ ≈ 1 + x + x²/2 to estimate small changes in growing bacteria cultures.",
  "t4.horizon":"cos θ ≈ 1 − θ²/2 explains why the horizon drops about d² ÷ 2R: from 2 m high you see about 5 km on Earth.",
  "t4.market":"If every shopkeeper re-spends a fraction x of money received, 1 unit of money becomes 1 + x + x² + … = 1 ÷ (1 − x) of spending.",
  "t4.bank":"ln(1 + x) ≈ x gives the rule of 72: money doubles in about 72 ÷ (rate %) years.",
  "t5":"For an alternating series with shrinking terms (sin, cos, ln at small x), the error is also at most the first term left out — often a quicker bound.",
  "q1":"On the board: f(x) = {f}, degree {n}, centre c = {c}. Find P{n}({x}) and bound the error.",
  "q2":"Use the Maclaurin polynomial of degree {n} for eˣ to estimate e^{x}.",
  "q3":"Bound the error when sin x is replaced by its Maclaurin polynomial of degree {n} at x = {x}.",
  "q4":"Find the radius and interval of convergence of Σ xⁿ ÷ {k}ⁿ (n = 0, 1, 2, …).","s4c":"Check the ends x = ±{k}: the terms do not → 0, so both ends are excluded.",
  "q5":"Find the coefficient of x^{m} in the Maclaurin series of e^({k}x)."
 },
 es:{
   "sw.undef":"no definido","sw.ex_calc":"Una calculadora solo sabe sumar y multiplicar. ¿Cómo halla sin x?","sw.ex_cells":"Las bacterias crecen como eˣ. Queremos una estimación rápida.","sw.ex_horizon":"La curvatura de la Tierra usa cos x, que queremos estimar.","sw.ex_market":"El dinero que se vuelve a gastar una y otra vez suma 1 ÷ (1 − x).","sw.ex_bank":"El interés usa ln(1 + x), que queremos estimar.","sw.here":"Aquí f(x) = {F}, en x = {x}.","sw.idea":"Un <b>polinomio de Taylor</b> copia una curva cerca de un punto usando solo +, − y ×. Más términos (un grado n mayor) la copian mejor, en un tramo más ancho.","sw.deg":"Con grado {n}: P = {P} da <b>{Pn}</b>. El valor real es {f}, así que el error es {err}.","sw.degSmall":"Con grado {n}: P = {P} da <b>{Pn}</b>. El valor real es {f}, así que el error es menor que 0.0001.","sw.bound":"Una promesa segura (cota del error): el error es como mucho {b}.","sw.boundSmall":"Una promesa segura (cota del error): el error es menor que 0.0001.","sw.better":"Añadir más términos la sigue mejorando.","sw.outside":"Pero x = {x} está fuera del tramo donde esta copia funciona, así que añadir más términos la hace <b>peor</b>, no mejor.","sw.try":"Pruébalo: sube el grado n y mira cómo la curva dorada del polinomio se pega a la curva azul cada vez más lejos.",
  "name":"Polinomios de Taylor y Maclaurin y cotas de error",
  "fsub":"iguala el valor de la función y sus primeras n derivadas en x = c; el error es a lo más M|x − c|ⁿ⁺¹ ÷ (n + 1)!",
  "idea":"Un polinomio de Taylor copia una función cerca de un punto c usando sus derivadas allí: Pₙ(x) = f(c) + f′(c)(x − c) + f″(c)(x − c)²/2! + … Alrededor de c = 0 se llama polinomio de Maclaurin. Más términos se pegan a la curva en un rango mayor, pero solo dentro del intervalo de convergencia.",
  "p.fn":"función","p.n":"grado n","p.x":"x","p.c":"centro c",
  "ex.calc":"🧮 Cómo una calculadora halla sin x","ex.cells":"🦠 Crecimiento de bacterias eˣ","ex.horizon":"🌅 Curvatura de la Tierra y el horizonte","ex.market":"🛒 Multiplicador del gasto 1 ÷ (1 − x)","ex.bank":"🏦 Regla del 72 para intereses",
  "v.err":"error real","v.bound":"cota del error","v.R":"radio de convergencia","v.in":"¿x dentro del intervalo?","yes":"sí","no":"no",
  "t1":"Con grado {n} alrededor de c = {c}: P{n}({x}) = {P}, mientras que f({x}) = {f}. El error es {e}.",
  "t2.0":"eˣ = 1 + x + x²/2! + x³/3! + … converge para todo x (R = ∞). Cada derivada de eˣ es eˣ, así que con c = 0 los coeficientes son simplemente 1/k!.",
  "t2.1":"sin x = x − x³/3! + x⁵/5! − … solo tiene potencias impares (sin es impar) y converge para todo x. Para x pequeño, sin x ≈ x.",
  "t2.2":"cos x = 1 − x²/2! + x⁴/4! − … solo tiene potencias pares (cos es par) y converge para todo x. Para x pequeño, cos x ≈ 1 − x²/2.",
  "t2.3":"1 ÷ (1 − x) = 1 + x + x² + x³ + … es una serie geométrica: converge solo si |x − c| < {R}. Fuera, añadir términos empeora el resultado.",
  "t2.4":"ln(1 + x) = x − x²/2 + x³/3 − … converge para −1 < x ≤ 1 (radio {R} alrededor de c). En x = 1 da ln 2, pero despacio.",
  "t3":"Cota de Lagrange: |error| ≤ M|x − c|ⁿ⁺¹ ÷ (n + 1)! = {b}, y el error real {e} está por debajo. Pregunta: ¿qué pasa con la cota si añades un término más?",
  "t3o":"x está fuera del intervalo de convergencia (radio {R}), así que añadir términos no ayuda: el polinomio se aleja de la función.",
  "t4.calc":"Calculadoras y computadoras hallan sin, cos y eˣ sumando unos pocos términos de un polinomio, tras reducir x a un ángulo pequeño.",
  "t4.cells":"En el laboratorio se usa eˣ ≈ 1 + x + x²/2 para estimar cambios pequeños en cultivos de bacterias.",
  "t4.horizon":"cos θ ≈ 1 − θ²/2 explica por qué el horizonte baja unos d² ÷ 2R: desde 2 m de altura ves unos 5 km en la Tierra.",
  "t4.market":"Si cada comerciante vuelve a gastar una fracción x del dinero que recibe, 1 peso o 1 dólar se convierte en 1 + x + x² + … = 1 ÷ (1 − x) de gasto.",
  "t4.bank":"ln(1 + x) ≈ x da la regla del 72: el dinero se duplica en unos 72 ÷ (tasa %) años.",
  "t5":"En una serie alternada con términos que decrecen (sin, cos, ln con x pequeño), el error tampoco supera el primer término omitido: suele ser una cota más rápida.",
  "q1":"En la pizarra: f(x) = {f}, grado {n}, centro c = {c}. Halla P{n}({x}) y acota el error.",
  "q2":"Usa el polinomio de Maclaurin de grado {n} de eˣ para estimar e^{x}.",
  "q3":"Acota el error al cambiar sin x por su polinomio de Maclaurin de grado {n} en x = {x}.",
  "q4":"Halla el radio y el intervalo de convergencia de Σ xⁿ ÷ {k}ⁿ (n = 0, 1, 2, …).","s4c":"Revisa los extremos x = ±{k}: los términos no → 0, así que ambos extremos quedan fuera.",
  "q5":"Halla el coeficiente de x^{m} en la serie de Maclaurin de e^({k}x)."
 },
 hi:{
   "sw.undef":"अपरिभाषित","sw.ex_calc":"कैलकुलेटर केवल जोड़ और गुणा कर सकता है। फिर वह sin x कैसे निकालता है?","sw.ex_cells":"बैक्टीरिया eˣ की तरह बढ़ते हैं। हमें एक जल्दी अनुमान चाहिए।","sw.ex_horizon":"पृथ्वी की वक्रता में cos x आता है, जिसका हम अनुमान लगाना चाहते हैं।","sw.ex_market":"बार-बार फिर से खर्च किया गया पैसा जुड़कर 1 ÷ (1 − x) बनता है।","sw.ex_bank":"ब्याज में ln(1 + x) आता है, जिसका हम अनुमान लगाना चाहते हैं।","sw.here":"यहाँ f(x) = {F}, x = {x} पर।","sw.idea":"<b>टेलर बहुपद</b> किसी बिंदु के पास एक वक्र की नकल केवल +, − और × से करता है। ज़्यादा पद (ऊँची घात n) बेहतर नकल करते हैं, और बड़े दायरे में।","sw.deg":"घात {n} से: P = {P} देता है <b>{Pn}</b>। सही मान {f} है, इसलिए त्रुटि {err} है।","sw.degSmall":"घात {n} से: P = {P} देता है <b>{Pn}</b>। सही मान {f} है, इसलिए त्रुटि 0.0001 से कम है।","sw.bound":"एक पक्का वादा (त्रुटि सीमा): त्रुटि अधिक से अधिक {b} है।","sw.boundSmall":"एक पक्का वादा (त्रुटि सीमा): त्रुटि 0.0001 से कम है।","sw.better":"और पद जोड़ने से यह लगातार बेहतर होता जाता है।","sw.outside":"पर x = {x} उस दायरे से बाहर है जहाँ यह नकल काम करती है, इसलिए और पद जोड़ने से यह बेहतर नहीं, <b>बदतर</b> होता है।","sw.try":"करके देखो: घात n बढ़ाओ और सुनहरे बहुपद वक्र को नीले वक्र से और दूर तक सटते देखो।",
  "name":"टेलर और मैक्लॉरिन बहुपद तथा त्रुटि सीमा",
  "fsub":"x = c पर फलन का मान और उसके पहले n अवकलज मिलाएँ; त्रुटि अधिकतम M|x − c|ⁿ⁺¹ ÷ (n + 1)! होती है",
  "idea":"टेलर बहुपद किसी बिंदु c के पास फलन की नकल उसके वहाँ के अवकलजों से करता है: Pₙ(x) = f(c) + f′(c)(x − c) + f″(c)(x − c)²/2! + … c = 0 के चारों ओर इसे मैक्लॉरिन बहुपद कहते हैं। अधिक पद वक्र से अधिक दूर तक चिपके रहते हैं — पर केवल अभिसरण अंतराल के भीतर।",
  "p.fn":"फलन","p.n":"घात n","p.x":"x","p.c":"केंद्र c",
  "ex.calc":"🧮 कैलकुलेटर sin x कैसे निकालता है","ex.cells":"🦠 बैक्टीरिया वृद्धि eˣ","ex.horizon":"🌅 पृथ्वी की वक्रता और क्षितिज","ex.market":"🛒 खर्च गुणक 1 ÷ (1 − x)","ex.bank":"🏦 ब्याज का 72 नियम",
  "v.err":"वास्तविक त्रुटि","v.bound":"त्रुटि सीमा","v.R":"अभिसरण त्रिज्या","v.in":"क्या x अंतराल के भीतर है?","yes":"हाँ","no":"नहीं",
  "t1":"c = {c} के चारों ओर घात {n}: P{n}({x}) = {P}, जबकि f({x}) = {f}। त्रुटि {e} है।",
  "t2.0":"eˣ = 1 + x + x²/2! + x³/3! + … हर x के लिए अभिसारी है (R = ∞)। eˣ का हर अवकलज eˣ है, इसलिए c = 0 पर सभी गुणांक बस 1/k! हैं।",
  "t2.1":"sin x = x − x³/3! + x⁵/5! − … में केवल विषम घातें हैं (sin विषम फलन है) और यह हर x के लिए अभिसारी है। छोटे x पर sin x ≈ x।",
  "t2.2":"cos x = 1 − x²/2! + x⁴/4! − … में केवल सम घातें हैं (cos सम फलन है) और यह हर x के लिए अभिसारी है। छोटे x पर cos x ≈ 1 − x²/2।",
  "t2.3":"1 ÷ (1 − x) = 1 + x + x² + x³ + … गुणोत्तर श्रेणी है: यह केवल |x − c| < {R} पर अभिसारी है। बाहर पद जोड़ने से स्थिति बिगड़ती है।",
  "t2.4":"ln(1 + x) = x − x²/2 + x³/3 − … −1 < x ≤ 1 पर अभिसारी है (c के चारों ओर त्रिज्या {R})। x = 1 पर यह धीरे-धीरे ln 2 देती है।",
  "t3":"लाग्रांज सीमा: |त्रुटि| ≤ M|x − c|ⁿ⁺¹ ÷ (n + 1)! = {b}, और वास्तविक त्रुटि {e} सचमुच इससे कम है। पूछें: एक पद और जोड़ें तो सीमा का क्या होगा?",
  "t3o":"x अभिसरण अंतराल (त्रिज्या {R}) से बाहर है, इसलिए पद जोड़ने से लाभ नहीं: बहुपद फलन से दूर भागता है।",
  "t4.calc":"कैलकुलेटर और कंप्यूटर x को छोटे कोण तक घटाकर कुछ बहुपद पद जोड़कर sin, cos और eˣ निकालते हैं।",
  "t4.cells":"प्रयोगशाला में बढ़ते बैक्टीरिया में छोटे बदलाव आँकने के लिए eˣ ≈ 1 + x + x²/2 का उपयोग होता है।",
  "t4.horizon":"cos θ ≈ 1 − θ²/2 बताता है कि क्षितिज लगभग d² ÷ 2R नीचे क्यों जाता है: 2 m ऊँचाई से पृथ्वी पर लगभग 5 km दिखता है।",
  "t4.market":"अगर हर दुकानदार मिले पैसे का x भाग फिर से खर्च करे, तो 1, 1 + x + x² + … = 1 ÷ (1 − x) खर्च बन जाता है।",
  "t4.bank":"ln(1 + x) ≈ x से 72 का नियम मिलता है: पैसा लगभग 72 ÷ (दर %) वर्षों में दोगुना होता है।",
  "t5":"घटते पदों वाली एकांतर श्रेणी (छोटे x पर sin, cos, ln) में त्रुटि छोड़े गए पहले पद से भी अधिक नहीं होती — अक्सर यह जल्दी मिलने वाली सीमा है।",
  "q1":"बोर्ड पर: f(x) = {f}, घात {n}, केंद्र c = {c}। P{n}({x}) ज्ञात करें और त्रुटि की सीमा बताएँ।",
  "q2":"eˣ के घात {n} मैक्लॉरिन बहुपद से e^{x} का अनुमान लगाएँ।",
  "q3":"x = {x} पर sin x को घात {n} मैक्लॉरिन बहुपद से बदलने पर त्रुटि की सीमा बताएँ।",
  "q4":"Σ xⁿ ÷ {k}ⁿ (n = 0, 1, 2, …) की अभिसरण त्रिज्या और अंतराल ज्ञात करें।","s4c":"सिरे x = ±{k} जाँचें: पद → 0 नहीं होते, इसलिए दोनों सिरे बाहर हैं।",
  "q5":"e^({k}x) की मैक्लॉरिन श्रेणी में x^{m} का गुणांक ज्ञात करें।"
 },
 te:{
   "sw.undef":"నిర్వచించబడలేదు","sw.ex_calc":"కాలిక్యులేటర్ కూడిక, గుణకారం మాత్రమే చేయగలదు. మరి అది sin x ఎలా కనుగొంటుంది?","sw.ex_cells":"బ్యాక్టీరియా eˣ లాగా పెరుగుతుంది. మనకు త్వరిత అంచనా కావాలి.","sw.ex_horizon":"భూమి వక్రతలో cos x వస్తుంది; దాన్ని అంచనా వేయాలి.","sw.ex_market":"మళ్ళీ మళ్ళీ ఖర్చు చేసిన డబ్బు మొత్తం 1 ÷ (1 − x) అవుతుంది.","sw.ex_bank":"వడ్డీలో ln(1 + x) వస్తుంది; దాన్ని అంచనా వేయాలి.","sw.here":"ఇక్కడ f(x) = {F}, x = {x} వద్ద.","sw.idea":"<b>టేలర్ బహుపది</b> ఒక బిందువు దగ్గర వక్రాన్ని +, −, × మాత్రమే వాడి నకలు చేస్తుంది. ఎక్కువ పదాలు (ఎక్కువ ఘాతం n) మరింత బాగా, మరింత విశాల పరిధిలో నకలు చేస్తాయి.","sw.deg":"ఘాతం {n} తో: P = {P} ఇచ్చేది <b>{Pn}</b>. నిజమైన విలువ {f}, కాబట్టి దోషం {err}.","sw.degSmall":"ఘాతం {n} తో: P = {P} ఇచ్చేది <b>{Pn}</b>. నిజమైన విలువ {f}, కాబట్టి దోషం 0.0001 కంటే తక్కువ.","sw.bound":"ఒక సురక్షిత హామీ (దోష హద్దు): దోషం గరిష్ఠంగా {b}.","sw.boundSmall":"ఒక సురక్షిత హామీ (దోష హద్దు): దోషం 0.0001 కంటే తక్కువ.","sw.better":"ఇంకా పదాలు కలిపితే అది మెరుగవుతూనే ఉంటుంది.","sw.outside":"కానీ x = {x} ఈ నకలు పనిచేసే పరిధికి బయట ఉంది, కాబట్టి ఇంకా పదాలు కలిపితే అది మెరుగు కాదు, <b>అధ్వాన్నం</b> అవుతుంది.","sw.try":"ప్రయత్నించండి: ఘాతం n పెంచి, బంగారు రంగు బహుపది వక్రం నీలి వక్రానికి ఇంకా దూరం వరకు అతుక్కోవడం చూడండి.",
  "name":"టేలర్, మెక్లారిన్ బహుపదులు మరియు దోష హద్దులు",
  "fsub":"x = c వద్ద ప్రమేయ విలువ, దాని మొదటి n అవకలజాలను సరిపోల్చండి; దోషం గరిష్ఠంగా M|x − c|ⁿ⁺¹ ÷ (n + 1)!",
  "idea":"టేలర్ బహుపది ఒక బిందువు c దగ్గర ప్రమేయాన్ని అక్కడి అవకలజాలతో అనుకరిస్తుంది: Pₙ(x) = f(c) + f′(c)(x − c) + f″(c)(x − c)²/2! + … c = 0 చుట్టూ దాన్ని మెక్లారిన్ బహుపది అంటారు. ఎక్కువ పదాలు వక్రాన్ని ఎక్కువ దూరం అంటిపెట్టుకుంటాయి — కానీ అభిసరణ అంతరం లోపల మాత్రమే.",
  "p.fn":"ప్రమేయం","p.n":"ఘాతం n","p.x":"x","p.c":"కేంద్రం c",
  "ex.calc":"🧮 కాలిక్యులేటర్ sin x ఎలా కనుగొంటుంది","ex.cells":"🦠 బ్యాక్టీరియా పెరుగుదల eˣ","ex.horizon":"🌅 భూమి వక్రత, క్షితిజం","ex.market":"🛒 ఖర్చు గుణకం 1 ÷ (1 − x)","ex.bank":"🏦 వడ్డీకి 72 నియమం",
  "v.err":"అసలు దోషం","v.bound":"దోష హద్దు","v.R":"అభిసరణ వ్యాసార్ధం","v.in":"x అంతరం లోపలా?","yes":"అవును","no":"కాదు",
  "t1":"c = {c} చుట్టూ ఘాతం {n}: P{n}({x}) = {P}, కాగా f({x}) = {f}. దోషం {e}.",
  "t2.0":"eˣ = 1 + x + x²/2! + x³/3! + … ప్రతి x కి అభిసరిస్తుంది (R = ∞). eˣ ప్రతి అవకలజం eˣ, కాబట్టి c = 0 వద్ద గుణకాలన్నీ కేవలం 1/k!.",
  "t2.1":"sin x = x − x³/3! + x⁵/5! − … లో బేసి ఘాతాలు మాత్రమే (sin బేసి ప్రమేయం), ప్రతి x కి అభిసరిస్తుంది. చిన్న x కి sin x ≈ x.",
  "t2.2":"cos x = 1 − x²/2! + x⁴/4! − … లో సరి ఘాతాలు మాత్రమే (cos సరి ప్రమేయం), ప్రతి x కి అభిసరిస్తుంది. చిన్న x కి cos x ≈ 1 − x²/2.",
  "t2.3":"1 ÷ (1 − x) = 1 + x + x² + x³ + … గుణ శ్రేఢి: |x − c| < {R} అయితేనే అభిసరిస్తుంది. బయట పదాలు కలిపితే పరిస్థితి దిగజారుతుంది.",
  "t2.4":"ln(1 + x) = x − x²/2 + x³/3 − … −1 < x ≤ 1 కి అభిసరిస్తుంది (c చుట్టూ వ్యాసార్ధం {R}). x = 1 వద్ద నెమ్మదిగా ln 2 ఇస్తుంది.",
  "t3":"లాగ్రాంజ్ హద్దు: |దోషం| ≤ M|x − c|ⁿ⁺¹ ÷ (n + 1)! = {b}, అసలు దోషం {e} నిజంగా దాని కంటే తక్కువ. అడగండి: ఇంకో పదం కలిపితే హద్దు ఏమవుతుంది?",
  "t3o":"x అభిసరణ అంతరం (వ్యాసార్ధం {R}) బయట ఉంది, కాబట్టి పదాలు కలిపినా లాభం లేదు: బహుపది ప్రమేయం నుంచి దూరంగా పోతుంది.",
  "t4.calc":"కాలిక్యులేటర్లు, కంప్యూటర్లు x ని చిన్న కోణానికి తగ్గించి కొన్ని బహుపది పదాలు కలిపి sin, cos, eˣ కనుగొంటాయి.",
  "t4.cells":"ప్రయోగశాలలో పెరిగే బ్యాక్టీరియాలో చిన్న మార్పులు అంచనా వేయడానికి eˣ ≈ 1 + x + x²/2 వాడతారు.",
  "t4.horizon":"cos θ ≈ 1 − θ²/2 క్షితిజం సుమారు d² ÷ 2R ఎందుకు కిందకు పోతుందో వివరిస్తుంది: 2 m ఎత్తు నుంచి భూమిపై సుమారు 5 km కనిపిస్తుంది.",
  "t4.market":"ప్రతి దుకాణదారు వచ్చిన డబ్బులో x భాగాన్ని మళ్లీ ఖర్చు చేస్తే, 1 అనేది 1 + x + x² + … = 1 ÷ (1 − x) ఖర్చుగా మారుతుంది.",
  "t4.bank":"ln(1 + x) ≈ x నుంచి 72 నియమం వస్తుంది: డబ్బు సుమారు 72 ÷ (రేటు %) సంవత్సరాల్లో రెట్టింపవుతుంది.",
  "t5":"తగ్గే పదాలున్న ఏకాంతర శ్రేణిలో (చిన్న x వద్ద sin, cos, ln) దోషం వదిలిన మొదటి పదం కంటే మించదు — తరచూ ఇది వేగమైన హద్దు.",
  "q1":"బోర్డుపై: f(x) = {f}, ఘాతం {n}, కేంద్రం c = {c}. P{n}({x}) కనుగొని దోషానికి హద్దు ఇవ్వండి.",
  "q2":"eˣ యొక్క ఘాతం {n} మెక్లారిన్ బహుపదితో e^{x} ని అంచనా వేయండి.",
  "q3":"x = {x} వద్ద sin x ని ఘాతం {n} మెక్లారిన్ బహుపదితో మార్చినప్పుడు దోషానికి హద్దు ఇవ్వండి.",
  "q4":"Σ xⁿ ÷ {k}ⁿ (n = 0, 1, 2, …) అభిసరణ వ్యాసార్ధం, అంతరం కనుగొనండి.","s4c":"అంచులు x = ±{k} పరీక్షించండి: పదాలు → 0 కావు, కాబట్టి రెండు అంచులూ మినహాయింపు.",
  "q5":"e^({k}x) మెక్లారిన్ శ్రేణిలో x^{m} గుణకం కనుగొనండి."
 },
 ta:{
   "sw.undef":"வரையறுக்கப்படவில்லை","sw.ex_calc":"கணிப்பானால் கூட்டவும் பெருக்கவும் மட்டுமே முடியும். அப்படியானால் அது sin x ஐ எப்படிக் காண்கிறது?","sw.ex_cells":"பாக்டீரியா eˣ போல வளர்கிறது. நமக்கு ஒரு விரைவான மதிப்பீடு வேண்டும்.","sw.ex_horizon":"பூமியின் வளைவில் cos x வருகிறது; அதை மதிப்பிட வேண்டும்.","sw.ex_market":"மீண்டும் மீண்டும் செலவழிக்கப்படும் பணம் கூடி 1 ÷ (1 − x) ஆகிறது.","sw.ex_bank":"வட்டியில் ln(1 + x) வருகிறது; அதை மதிப்பிட வேண்டும்.","sw.here":"இங்கே f(x) = {F}, x = {x} இல்.","sw.idea":"<b>டெய்லர் பல்லுறுப்புக்கோவை</b> ஒரு புள்ளிக்கு அருகே ஒரு வளைவரையை +, −, × மட்டும் கொண்டு நகலெடுக்கிறது. அதிக உறுப்புகள் (அதிகப் படி n) இன்னும் நன்றாக, இன்னும் அகலமான வரம்பில் நகலெடுக்கின்றன.","sw.deg":"படி {n} உடன்: P = {P} தருவது <b>{Pn}</b>. உண்மை மதிப்பு {f}, எனவே பிழை {err}.","sw.degSmall":"படி {n} உடன்: P = {P} தருவது <b>{Pn}</b>. உண்மை மதிப்பு {f}, எனவே பிழை 0.0001 ஐவிடக் குறைவு.","sw.bound":"ஒரு பாதுகாப்பான உறுதி (பிழை வரம்பு): பிழை அதிகபட்சம் {b}.","sw.boundSmall":"ஒரு பாதுகாப்பான உறுதி (பிழை வரம்பு): பிழை 0.0001 ஐவிடக் குறைவு.","sw.better":"மேலும் உறுப்புகளைச் சேர்த்தால் அது தொடர்ந்து மேம்படுகிறது.","sw.outside":"ஆனால் x = {x} இந்த நகல் வேலை செய்யும் வரம்புக்கு வெளியே உள்ளது, எனவே மேலும் உறுப்புகளைச் சேர்த்தால் அது மேம்படாது, <b>மோசமாகும்</b>.","sw.try":"முயன்று பாருங்கள்: படி n ஐ உயர்த்தி, தங்க நிறப் பல்லுறுப்புக்கோவை வளைவரை நீல வளைவரையை இன்னும் தொலைவு வரை ஒட்டுவதைப் பாருங்கள்.",
  "name":"டெய்லர், மெக்லாரின் பல்லுறுப்புக்கோவைகளும் பிழை வரம்புகளும்",
  "fsub":"x = c இல் சார்பின் மதிப்பையும் அதன் முதல் n வகைக்கெழுக்களையும் பொருத்துக; பிழை அதிகபட்சம் M|x − c|ⁿ⁺¹ ÷ (n + 1)!",
  "idea":"டெய்லர் பல்லுறுப்புக்கோவை ஒரு புள்ளி c அருகே சார்பை அங்குள்ள வகைக்கெழுக்களால் நகலெடுக்கிறது: Pₙ(x) = f(c) + f′(c)(x − c) + f″(c)(x − c)²/2! + … c = 0 ஐச் சுற்றி இது மெக்லாரின் பல்லுறுப்புக்கோவை. அதிக உறுப்புகள் வளைவரையை அதிக தூரம் ஒட்டியிருக்கும் — ஆனால் ஒருங்கல் இடைவெளிக்குள் மட்டுமே.",
  "p.fn":"சார்பு","p.n":"படி n","p.x":"x","p.c":"மையம் c",
  "ex.calc":"🧮 கணிப்பான் sin x ஐ எப்படிக் காண்கிறது","ex.cells":"🦠 பாக்டீரியா வளர்ச்சி eˣ","ex.horizon":"🌅 பூமியின் வளைவும் அடிவானமும்","ex.market":"🛒 செலவுப் பெருக்கி 1 ÷ (1 − x)","ex.bank":"🏦 வட்டிக்கான 72 விதி",
  "v.err":"உண்மைப் பிழை","v.bound":"பிழை வரம்பு","v.R":"ஒருங்கல் ஆரம்","v.in":"x இடைவெளிக்குள்ளா?","yes":"ஆம்","no":"இல்லை",
  "t1":"c = {c} ஐச் சுற்றி படி {n}: P{n}({x}) = {P}, ஆனால் f({x}) = {f}. பிழை {e}.",
  "t2.0":"eˣ = 1 + x + x²/2! + x³/3! + … எல்லா x க்கும் ஒருங்குகிறது (R = ∞). eˣ இன் ஒவ்வொரு வகைக்கெழுவும் eˣ, எனவே c = 0 இல் கெழுக்கள் வெறும் 1/k!.",
  "t2.1":"sin x = x − x³/3! + x⁵/5! − … இல் ஒற்றை அடுக்குகள் மட்டுமே (sin ஒற்றைச் சார்பு), எல்லா x க்கும் ஒருங்குகிறது. சிறிய x க்கு sin x ≈ x.",
  "t2.2":"cos x = 1 − x²/2! + x⁴/4! − … இல் இரட்டை அடுக்குகள் மட்டுமே (cos இரட்டைச் சார்பு), எல்லா x க்கும் ஒருங்குகிறது. சிறிய x க்கு cos x ≈ 1 − x²/2.",
  "t2.3":"1 ÷ (1 − x) = 1 + x + x² + x³ + … ஒரு பெருக்குத் தொடர்: |x − c| < {R} எனில் மட்டுமே ஒருங்கும். வெளியே உறுப்புகள் சேர்த்தால் நிலைமை மோசமாகும்.",
  "t2.4":"ln(1 + x) = x − x²/2 + x³/3 − … −1 < x ≤ 1 க்கு ஒருங்குகிறது (c ஐச் சுற்றி ஆரம் {R}). x = 1 இல் மெதுவாக ln 2 தருகிறது.",
  "t3":"லாக்ராஞ்சு வரம்பு: |பிழை| ≤ M|x − c|ⁿ⁺¹ ÷ (n + 1)! = {b}, உண்மைப் பிழை {e} அதற்குக் கீழேயே. கேளுங்கள்: இன்னொரு உறுப்பு சேர்த்தால் வரம்பு என்னவாகும்?",
  "t3o":"x ஒருங்கல் இடைவெளிக்கு (ஆரம் {R}) வெளியே உள்ளது, எனவே உறுப்புகள் சேர்ப்பது உதவாது: பல்லுறுப்புக்கோவை சார்பிலிருந்து விலகி ஓடுகிறது.",
  "t4.calc":"கணிப்பான்களும் கணினிகளும் x ஐச் சிறிய கோணமாகக் குறைத்து சில பல்லுறுப்பு உறுப்புகளைக் கூட்டி sin, cos, eˣ ஐக் காண்கின்றன.",
  "t4.cells":"ஆய்வகத்தில் வளரும் பாக்டீரியாவில் சிறு மாற்றங்களை மதிப்பிட eˣ ≈ 1 + x + x²/2 பயன்படுகிறது.",
  "t4.horizon":"cos θ ≈ 1 − θ²/2 அடிவானம் ஏன் சுமார் d² ÷ 2R கீழிறங்குகிறது என விளக்குகிறது: 2 m உயரத்திலிருந்து பூமியில் சுமார் 5 km தெரியும்.",
  "t4.market":"ஒவ்வொரு கடைக்காரரும் பெற்ற பணத்தில் x பங்கை மீண்டும் செலவழித்தால், 1 என்பது 1 + x + x² + … = 1 ÷ (1 − x) செலவாகிறது.",
  "t4.bank":"ln(1 + x) ≈ x இலிருந்து 72 விதி வருகிறது: பணம் சுமார் 72 ÷ (வீதம் %) ஆண்டுகளில் இரட்டிப்பாகிறது.",
  "t5":"குறையும் உறுப்புகள் கொண்ட மாறுகுறித் தொடரில் (சிறிய x இல் sin, cos, ln) பிழை விடப்பட்ட முதல் உறுப்பைவிட அதிகமில்லை — பெரும்பாலும் இது விரைவான வரம்பு.",
  "q1":"பலகையில்: f(x) = {f}, படி {n}, மையம் c = {c}. P{n}({x}) காண்க, பிழைக்கு வரம்பு தருக.",
  "q2":"eˣ இன் படி {n} மெக்லாரின் பல்லுறுப்புக்கோவையால் e^{x} ஐ மதிப்பிடுக.",
  "q3":"x = {x} இல் sin x ஐப் படி {n} மெக்லாரின் பல்லுறுப்புக்கோவையால் மாற்றும்போது பிழைக்கு வரம்பு தருக.",
  "q4":"Σ xⁿ ÷ {k}ⁿ (n = 0, 1, 2, …) இன் ஒருங்கல் ஆரமும் இடைவெளியும் காண்க.","s4c":"முனைகள் x = ±{k} ஐச் சரிபார்: உறுப்புகள் → 0 ஆவதில்லை, எனவே இரு முனைகளும் விலக்கப்படுகின்றன.",
  "q5":"e^({k}x) இன் மெக்லாரின் தொடரில் x^{m} இன் கெழு காண்க."
 },
 kn:{
   "sw.undef":"ಅನಿರ್ದಿಷ್ಟ","sw.ex_calc":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಕೂಡಿಸಲು ಮತ್ತು ಗುಣಿಸಲು ಮಾತ್ರ ಬಲ್ಲದು. ಹಾಗಾದರೆ ಅದು sin x ಹೇಗೆ ಕಂಡುಹಿಡಿಯುತ್ತದೆ?","sw.ex_cells":"ಬ್ಯಾಕ್ಟೀರಿಯಾ eˣ ನಂತೆ ಬೆಳೆಯುತ್ತದೆ. ನಮಗೆ ಒಂದು ತ್ವರಿತ ಅಂದಾಜು ಬೇಕು.","sw.ex_horizon":"ಭೂಮಿಯ ವಕ್ರತೆಯಲ್ಲಿ cos x ಬರುತ್ತದೆ; ಅದನ್ನು ಅಂದಾಜಿಸಬೇಕು.","sw.ex_market":"ಮತ್ತೆ ಮತ್ತೆ ಖರ್ಚಾಗುವ ಹಣ ಒಟ್ಟು ಸೇರಿ 1 ÷ (1 − x) ಆಗುತ್ತದೆ.","sw.ex_bank":"ಬಡ್ಡಿಯಲ್ಲಿ ln(1 + x) ಬರುತ್ತದೆ; ಅದನ್ನು ಅಂದಾಜಿಸಬೇಕು.","sw.here":"ಇಲ್ಲಿ f(x) = {F}, x = {x} ನಲ್ಲಿ.","sw.idea":"<b>ಟೇಲರ್ ಬಹುಪದ</b> ಒಂದು ಬಿಂದುವಿನ ಹತ್ತಿರ ವಕ್ರರೇಖೆಯನ್ನು +, − ಮತ್ತು × ಮಾತ್ರ ಬಳಸಿ ನಕಲು ಮಾಡುತ್ತದೆ. ಹೆಚ್ಚು ಪದಗಳು (ಹೆಚ್ಚಿನ ಘಾತ n) ಇನ್ನೂ ಚೆನ್ನಾಗಿ, ಇನ್ನೂ ವಿಶಾಲ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ನಕಲು ಮಾಡುತ್ತವೆ.","sw.deg":"ಘಾತ {n} ಯೊಂದಿಗೆ: P = {P} ನೀಡುವುದು <b>{Pn}</b>. ನಿಜವಾದ ಬೆಲೆ {f}, ಆದ್ದರಿಂದ ದೋಷ {err}.","sw.degSmall":"ಘಾತ {n} ಯೊಂದಿಗೆ: P = {P} ನೀಡುವುದು <b>{Pn}</b>. ನಿಜವಾದ ಬೆಲೆ {f}, ಆದ್ದರಿಂದ ದೋಷ 0.0001 ಕ್ಕಿಂತ ಕಡಿಮೆ.","sw.bound":"ಒಂದು ಸುರಕ್ಷಿತ ಭರವಸೆ (ದೋಷ ಮಿತಿ): ದೋಷ ಹೆಚ್ಚೆಂದರೆ {b}.","sw.boundSmall":"ಒಂದು ಸುರಕ್ಷಿತ ಭರವಸೆ (ದೋಷ ಮಿತಿ): ದೋಷ 0.0001 ಕ್ಕಿಂತ ಕಡಿಮೆ.","sw.better":"ಇನ್ನಷ್ಟು ಪದಗಳನ್ನು ಸೇರಿಸಿದರೆ ಅದು ಉತ್ತಮವಾಗುತ್ತಲೇ ಇರುತ್ತದೆ.","sw.outside":"ಆದರೆ x = {x} ಈ ನಕಲು ಕೆಲಸ ಮಾಡುವ ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಇನ್ನಷ್ಟು ಪದಗಳನ್ನು ಸೇರಿಸಿದರೆ ಅದು ಉತ್ತಮವಾಗುವುದಿಲ್ಲ, <b>ಕೆಟ್ಟದಾಗುತ್ತದೆ</b>.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಘಾತ n ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ ಬಹುಪದ ವಕ್ರರೇಖೆ ನೀಲಿ ವಕ್ರರೇಖೆಗೆ ಇನ್ನೂ ದೂರದವರೆಗೆ ಅಂಟಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.",
  "name":"ಟೇಲರ್ ಮತ್ತು ಮೆಕ್ಲಾರಿನ್ ಬಹುಪದಗಳು ಹಾಗೂ ದೋಷ ಮಿತಿಗಳು",
  "fsub":"x = c ಯಲ್ಲಿ ಫಲನದ ಬೆಲೆ ಮತ್ತು ಅದರ ಮೊದಲ n ಅವಕಲಜಗಳನ್ನು ಹೊಂದಿಸಿ; ದೋಷ ಗರಿಷ್ಠ M|x − c|ⁿ⁺¹ ÷ (n + 1)!",
  "idea":"ಟೇಲರ್ ಬಹುಪದ ಬಿಂದು c ಹತ್ತಿರ ಫಲನವನ್ನು ಅಲ್ಲಿನ ಅವಕಲಜಗಳಿಂದ ನಕಲು ಮಾಡುತ್ತದೆ: Pₙ(x) = f(c) + f′(c)(x − c) + f″(c)(x − c)²/2! + … c = 0 ಸುತ್ತ ಇದು ಮೆಕ್ಲಾರಿನ್ ಬಹುಪದ. ಹೆಚ್ಚು ಪದಗಳು ವಕ್ರವನ್ನು ಹೆಚ್ಚು ದೂರ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ — ಆದರೆ ಅಭಿಸರಣ ಅಂತರದ ಒಳಗೆ ಮಾತ್ರ.",
  "p.fn":"ಫಲನ","p.n":"ಘಾತ n","p.x":"x","p.c":"ಕೇಂದ್ರ c",
  "ex.calc":"🧮 ಕ್ಯಾಲ್ಕುಲೇಟರ್ sin x ಹೇಗೆ ಕಂಡುಹಿಡಿಯುತ್ತದೆ","ex.cells":"🦠 ಬ್ಯಾಕ್ಟೀರಿಯಾ ಬೆಳವಣಿಗೆ eˣ","ex.horizon":"🌅 ಭೂಮಿಯ ವಕ್ರತೆ ಮತ್ತು ದಿಗಂತ","ex.market":"🛒 ಖರ್ಚು ಗುಣಕ 1 ÷ (1 − x)","ex.bank":"🏦 ಬಡ್ಡಿಯ 72 ನಿಯಮ",
  "v.err":"ನಿಜವಾದ ದೋಷ","v.bound":"ದೋಷ ಮಿತಿ","v.R":"ಅಭಿಸರಣ ತ್ರಿಜ್ಯ","v.in":"x ಅಂತರದ ಒಳಗಿದೆಯೇ?","yes":"ಹೌದು","no":"ಇಲ್ಲ",
  "t1":"c = {c} ಸುತ್ತ ಘಾತ {n}: P{n}({x}) = {P}, ಆದರೆ f({x}) = {f}. ದೋಷ {e}.",
  "t2.0":"eˣ = 1 + x + x²/2! + x³/3! + … ಎಲ್ಲಾ x ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ (R = ∞). eˣ ನ ಪ್ರತಿ ಅವಕಲಜ eˣ, ಆದ್ದರಿಂದ c = 0 ಯಲ್ಲಿ ಗುಣಾಂಕಗಳು ಕೇವಲ 1/k!.",
  "t2.1":"sin x = x − x³/3! + x⁵/5! − … ನಲ್ಲಿ ಬೆಸ ಘಾತಗಳು ಮಾತ್ರ (sin ಬೆಸ ಫಲನ), ಎಲ್ಲಾ x ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ. ಚಿಕ್ಕ x ಗೆ sin x ≈ x.",
  "t2.2":"cos x = 1 − x²/2! + x⁴/4! − … ನಲ್ಲಿ ಸಮ ಘಾತಗಳು ಮಾತ್ರ (cos ಸಮ ಫಲನ), ಎಲ್ಲಾ x ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ. ಚಿಕ್ಕ x ಗೆ cos x ≈ 1 − x²/2.",
  "t2.3":"1 ÷ (1 − x) = 1 + x + x² + x³ + … ಗುಣೋತ್ತರ ಶ್ರೇಢಿ: |x − c| < {R} ಆದಾಗ ಮಾತ್ರ ಅಭಿಸರಿಸುತ್ತದೆ. ಹೊರಗೆ ಪದ ಸೇರಿಸಿದರೆ ಕೆಡುತ್ತದೆ.",
  "t2.4":"ln(1 + x) = x − x²/2 + x³/3 − … −1 < x ≤ 1 ಗೆ ಅಭಿಸರಿಸುತ್ತದೆ (c ಸುತ್ತ ತ್ರಿಜ್ಯ {R}). x = 1 ನಲ್ಲಿ ನಿಧಾನವಾಗಿ ln 2 ಕೊಡುತ್ತದೆ.",
  "t3":"ಲಾಗ್ರಾಂಜ್ ಮಿತಿ: |ದೋಷ| ≤ M|x − c|ⁿ⁺¹ ÷ (n + 1)! = {b}, ನಿಜವಾದ ದೋಷ {e} ಅದಕ್ಕಿಂತ ಕಡಿಮೆಯೇ. ಕೇಳಿ: ಇನ್ನೊಂದು ಪದ ಸೇರಿಸಿದರೆ ಮಿತಿ ಏನಾಗುತ್ತದೆ?",
  "t3o":"x ಅಭಿಸರಣ ಅಂತರದ (ತ್ರಿಜ್ಯ {R}) ಹೊರಗಿದೆ, ಆದ್ದರಿಂದ ಪದ ಸೇರಿಸಿದರೂ ಪ್ರಯೋಜನವಿಲ್ಲ: ಬಹುಪದ ಫಲನದಿಂದ ದೂರ ಓಡುತ್ತದೆ.",
  "t4.calc":"ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ಗಳು x ಅನ್ನು ಚಿಕ್ಕ ಕೋನಕ್ಕೆ ಇಳಿಸಿ ಕೆಲವು ಬಹುಪದ ಪದಗಳನ್ನು ಕೂಡಿಸಿ sin, cos, eˣ ಕಂಡುಹಿಡಿಯುತ್ತವೆ.",
  "t4.cells":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬೆಳೆಯುವ ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಸಣ್ಣ ಬದಲಾವಣೆ ಅಂದಾಜಿಸಲು eˣ ≈ 1 + x + x²/2 ಬಳಸುತ್ತಾರೆ.",
  "t4.horizon":"cos θ ≈ 1 − θ²/2 ದಿಗಂತ ಸುಮಾರು d² ÷ 2R ಏಕೆ ಇಳಿಯುತ್ತದೆ ಎಂದು ವಿವರಿಸುತ್ತದೆ: 2 m ಎತ್ತರದಿಂದ ಭೂಮಿಯಲ್ಲಿ ಸುಮಾರು 5 km ಕಾಣುತ್ತದೆ.",
  "t4.market":"ಪ್ರತಿ ಅಂಗಡಿಯವನೂ ಸಿಕ್ಕ ಹಣದ x ಭಾಗವನ್ನು ಮತ್ತೆ ಖರ್ಚು ಮಾಡಿದರೆ, 1 ಎಂಬುದು 1 + x + x² + … = 1 ÷ (1 − x) ಖರ್ಚಾಗುತ್ತದೆ.",
  "t4.bank":"ln(1 + x) ≈ x ನಿಂದ 72 ನಿಯಮ ಬರುತ್ತದೆ: ಹಣ ಸುಮಾರು 72 ÷ (ದರ %) ವರ್ಷಗಳಲ್ಲಿ ದ್ವಿಗುಣವಾಗುತ್ತದೆ.",
  "t5":"ಇಳಿಯುವ ಪದಗಳ ಪರ್ಯಾಯ ಶ್ರೇಢಿಯಲ್ಲಿ (ಚಿಕ್ಕ x ನಲ್ಲಿ sin, cos, ln) ದೋಷ ಬಿಟ್ಟ ಮೊದಲ ಪದವನ್ನು ಮೀರದು — ಆಗಾಗ ಇದು ವೇಗದ ಮಿತಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: f(x) = {f}, ಘಾತ {n}, ಕೇಂದ್ರ c = {c}. P{n}({x}) ಕಂಡುಹಿಡಿದು ದೋಷಕ್ಕೆ ಮಿತಿ ಕೊಡಿ.",
  "q2":"eˣ ನ ಘಾತ {n} ಮೆಕ್ಲಾರಿನ್ ಬಹುಪದದಿಂದ e^{x} ಅಂದಾಜಿಸಿ.",
  "q3":"x = {x} ನಲ್ಲಿ sin x ಅನ್ನು ಘಾತ {n} ಮೆಕ್ಲಾರಿನ್ ಬಹುಪದದಿಂದ ಬದಲಿಸಿದಾಗ ದೋಷಕ್ಕೆ ಮಿತಿ ಕೊಡಿ.",
  "q4":"Σ xⁿ ÷ {k}ⁿ (n = 0, 1, 2, …) ನ ಅಭಿಸರಣ ತ್ರಿಜ್ಯ ಮತ್ತು ಅಂತರ ಕಂಡುಹಿಡಿಯಿರಿ.","s4c":"ತುದಿಗಳು x = ±{k} ಪರಿಶೀಲಿಸಿ: ಪದಗಳು → 0 ಆಗವು, ಆದ್ದರಿಂದ ಎರಡೂ ತುದಿಗಳು ಹೊರಗೆ.",
  "q5":"e^({k}x) ನ ಮೆಕ್ಲಾರಿನ್ ಶ್ರೇಢಿಯಲ್ಲಿ x^{m} ನ ಗುಣಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
kw:{
  en:{law:["taylor","maclaurin","power series","radius of convergence","interval of convergence","lagrange error","error bound"],
    ex:{calc:["calculator"],cells:["bacteria"],horizon:["horizon","curve of the earth"],market:["spending multiplier","multiplier"],bank:["rule of 72","bank interest"]},
    tyw:["taylor","maclaurin","power series","radius of convergence"],param:{n:["degree"]}},
  es:{law:["taylor","maclaurin","serie de potencias","radio de convergencia","cota del error"],
    ex:{calc:["calculadora"],cells:["bacterias"],horizon:["horizonte"],market:["multiplicador"],bank:["regla del 72","interés"]},
    tyw:["taylor","maclaurin","serie de potencias"],param:{n:["grado"]}},
  hi:{law:["टेलर","मैक्लॉरिन","घात श्रेणी","अभिसरण त्रिज्या","लाग्रांज सीमा"],
    ex:{calc:["कैलकुलेटर"],cells:["बैक्टीरिया"],horizon:["क्षितिज"],market:["खर्च गुणक","गुणक"],bank:["बैंक ब्याज","72 का नियम"]},
    tyw:["टेलर","मैक्लॉरिन"],param:{n:["घात"]}},
  te:{law:["టేలర్","మెక్లారిన్","ఘాత శ్రేణి","అభిసరణ వ్యాసార్ధం","దోష హద్దు"],
    ex:{calc:["కాలిక్యులేటర్"],cells:["బ్యాక్టీరియా"],horizon:["క్షితిజం"],market:["మార్కెట్ గుణకం","గుణకం"],bank:["బ్యాంకు వడ్డీ","72 నియమం"]},
    tyw:["టేలర్","మెక్లారిన్"],param:{n:["ఘాతం"]}},
  ta:{law:["டெய்லர்","மெக்லாரின்","அடுக்குத் தொடர்","ஒருங்கல் ஆரம்","லாக்ராஞ்சு வரம்பு"],
    ex:{calc:["கணிப்பான்"],cells:["பாக்டீரியா"],horizon:["அடிவானம்"],market:["செலவுப் பெருக்கி"],bank:["வங்கி வட்டி","72 விதி"]},
    tyw:["டெய்லர்","மெக்லாரின்"],param:{n:["படி"]}},
  kn:{law:["ಟೇಲರ್","ಮೆಕ್ಲಾರಿನ್","ಘಾತ ಶ್ರೇಢಿ","ಅಭಿಸರಣ ತ್ರಿಜ್ಯ","ದೋಷ ಮಿತಿ"],
    ex:{calc:["ಕ್ಯಾಲ್ಕುಲೇಟರ್"],cells:["ಬ್ಯಾಕ್ಟೀರಿಯಾ"],horizon:["ದಿಗಂತ"],market:["ಖರ್ಚು ಗುಣಕ","ಮಾರುಕಟ್ಟೆ ಗುಣಕ"],bank:["ಬ್ಯಾಂಕ್ ಬಡ್ಡಿ","72 ನಿಯಮ"]},
    tyw:["ಟೇಲರ್","ಮೆಕ್ಲಾರಿನ್"],param:{n:["ಘಾತ"]}}
}
});
})(window.TB);
