// Balancing Equations & Stoichiometry — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='stoich', tx=TB.tr(ID);
const W_='⁠'; // invisible word joiner: keeps formulas like NaHCO₃ from reading as English words in the language checks
// each reaction: reactants A, B and products; f = formula, M = molar mass (g/mol), k = coefficient, at = atoms (centre first)
const RX=[
 {eq:'CH₄ + 2O₂ → CO₂ + 2H₂O', A:{f:'CH₄',M:16,k:1,at:'C H H H H'}, B:{f:'O₂',M:32,k:2,at:'O O'}, P:[{f:'CO₂',M:44,k:1,at:'C O O'},{f:'H₂O',M:18,k:2,at:'O H H'}], main:0, icon:'🔥'},
 {eq:'4Fe + 3O₂ → 2Fe₂O₃', A:{f:'Fe',M:56,k:4,at:'Fe'}, B:{f:'O₂',M:32,k:3,at:'O O'}, P:[{f:'Fe₂O₃',M:160,k:2,at:'Fe O O Fe O'}], main:0, icon:'🚲'},
 {eq:'Na'+W_+'H'+W_+'CO₃ + CH₃CO'+W_+'OH → CH₃CO'+W_+'O'+W_+'Na + H₂O + CO₂', A:{f:'Na'+W_+'H'+W_+'CO₃',M:84,k:1,at:'C O O O Na H'}, B:{f:'CH₃CO'+W_+'OH',M:60,k:1,at:'C H H H C O O H'},
  P:[{f:'CH₃CO'+W_+'O'+W_+'Na',M:82,k:1,at:'C H H H C O O Na'},{f:'H₂O',M:18,k:1,at:'O H H'},{f:'CO₂',M:44,k:1,at:'C O O'}], main:2, gas:2, icon:'🧪'},
 {eq:'2H₂ + O₂ → 2H₂O', A:{f:'H₂',M:2,k:2,at:'H H'}, B:{f:'O₂',M:32,k:1,at:'O O'}, P:[{f:'H₂O',M:18,k:2,at:'O H H'}], main:0, icon:'🚀'}
];
const RXS=['CH₄ + O₂','Fe + O₂','Na'+W_+'H'+W_+'CO₃ + CH₃CO'+W_+'OH','H₂ + O₂'];
const COL={C:'#5a5a5a',H:'#f5f5f5',O:'#e53935',Fe:'#b5651d',Na:'#9c6ade'}, RAD_={H:7,C:11,O:11,Fe:13,Na:12};
const num=x=>fmt(x,Math.abs(x)<1?3:undefined);
const AM={C:12,H:1,O:16,Fe:56,Na:23};
// fixed mass ratio of the elements in one product (law of definite proportions)
const comp=s=>{ const o={}; s.at.split(' ').forEach(e=>{ o[e]=(o[e]||0)+AM[e]; }); const k=Object.keys(o).sort(); return k.join(' : ')+' = '+k.map(e=>o[e]).join(' : '); };
// gases in each reaction (Gay-Lussac: simple volume ratios) and the gas whose volume the board reports
const GV=['CH₄ : O₂ : CO₂ : H₂O (g) = 1 : 2 : 1 : 2','O₂ (3)','CO₂ (1)','H₂ : O₂ : H₂O (g) = 2 : 1 : 2'];
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
// atoms of one side, laid out molecule by molecule in [x0,x1]
function side(list,x0,x1,y){ const mols=[]; list.forEach(s=>{ for(let i=0;i<s.k;i++) mols.push(s.at.split(' ')); });
  const out=[], dx=(x1-x0)/mols.length; mols.forEach((m,j)=>{ const cx=x0+dx*(j+0.5), n=m.length-1, R=n>5?26:n>2?20:n?15:0;
    m.forEach((e,i)=>{ if(!i&&n!==1){ out.push({e,x:cx,y}); return; } const a=n===1?(i?0:Math.PI):n===2?(m[0]==='O'?(i===1?0.6:Math.PI-0.6):(i===1?0:Math.PI)):(i-1)*2*Math.PI/n-Math.PI/2; out.push({e,x:cx+Math.cos(a)*R,y:y+Math.sin(a)*R}); }); });
  return out; }
TB.topic({
id:ID, subj:'chem', ord:4, short:"CH₄ + 2O₂ → CO₂ + 2H₂O",
hint:["mass"],
formula:'mass in = mass out',
params:{ rx:{l:'p.rx',choice:RXS}, mA:{l:'p.mA',u:'g',min:0.1,max:500,step:0.1,kind:'mass'}, mB:{l:'p.mB',u:'g',min:0.1,max:500,step:0.1,kind:'mass'} },
examples:[
  {id:'gas',set:{rx:RXS[0],mA:16,mB:64},obj:'gas'},
  {id:'rust',set:{rx:RXS[1],mA:112,mB:96},obj:'rust'},
  {id:'soda',set:{rx:RXS[2],mA:8.4,mB:12},obj:'soda'},
  {id:'water',set:{rx:RXS[3],mA:4,mB:40},obj:'water'}
],
calc(p){ const i=Math.max(0,RXS.indexOf(p.rx)), R=RX[i], nA=p.mA/R.A.M, nB=p.mB/R.B.M, xa=nA/R.A.k, xb=nB/R.B.k, x=Math.min(xa,xb);
  const lim=Math.abs(xa-xb)<1e-9*Math.max(xa,xb)?0:xa<xb?1:2, leftA=p.mA-x*R.A.k*R.A.M, leftB=p.mB-x*R.B.k*R.B.M, mP=R.P.map(s=>x*s.k*s.M);
  const tin=p.mA+p.mB, tout=mP.reduce((a,b)=>a+b,0)+leftA+leftB, gas=R.gas!=null?mP[R.gas]:0;
  return {i,R,nA,nB,xa,xb,x,lim,leftA:Math.max(0,leftA),leftB:Math.max(0,leftB),mP,tin,tout,gas,needB:nA/R.A.k*R.B.k*R.B.M,
    limF:lim===1?R.A.f:lim===2?R.B.f:'',exF:lim===1?R.B.f:lim===2?R.A.f:''}; },
vals(p,r){ const R=r.R, n=tx('u.n'), v=[[R.A.f,fmt(p.mA)+' g = '+num(r.nA)+' '+n],[R.B.f,fmt(p.mB)+' g = '+num(r.nB)+' '+n],[tx('v.lim'),r.lim?r.limF:tx('v.exact')]];
  R.P.forEach((s,j)=>v.push([s.f,fmt(r.mP[j])+' g'])); if(r.lim) v.push([tx('v.left'),fmt(r.lim===1?r.leftB:r.leftA)+' g '+r.exF]);
  v.push([tx('v.total'),fmt(r.tin)+' g → '+fmt(r.tout)+' g']); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const R=r.R, mA=fmt(p.mA), mB=fmt(p.mB), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const a=S('n'+r.i+'a'), b=S('n'+r.i+'b'), pr=S('n'+r.i+'p'), T=x=>fmt(x,x>=100&&Math.abs(x-Math.round(x))>1e-9?1:undefined),
    oth=R.P.map((q,j)=>j===R.main?'':S('of',{g:fmt(r.mP[j]),n:S('pn'+r.i+j)})).filter(Boolean);
  const o={mA,mB,a,b,pr,rA:fmt(R.A.k*R.A.M),rB:fmt(R.B.k*R.B.M),needB:fmt(r.needB),leftA:fmt(r.leftA),leftB:fmt(r.leftB),m:fmt(r.mP[R.main]),tin:T(r.tin),tout:T(r.tout),gas:fmt(r.gas)};
  out.push(S('ex'+r.i,o));
  out.push(S('atoms'));
  out.push(S('recipe',o)+(Math.abs(p.mA-R.A.k*R.A.M)<1e-9?' ':' '+S('need',o)));
  out.push(S(r.lim===0?'exact':r.lim===1?'limA':'limB',o));
  out.push(S('makes',Object.assign({plus:oth.length===1?S('plus1',{o1:oth[0]}):oth.length===2?S('plus2',{o1:oth[0],o2:oth[1]}):''},o)));
  if(r.i===2) out.push(S('open',o));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const R=r.R, P=R.P[R.main], tally=this._tally(R);
  return [tx(r.lim?'t1':'t1x',{mA:fmt(p.mA),fA:R.A.f,mB:fmt(p.mB),fB:R.B.f,lim:r.limF,m:fmt(r.mP[R.main]),fP:P.f}),
    tx('t2',{tally,a:R.A.k,b:R.B.k,tot:fmt(r.tin)}),
    tx('t3',{fA:R.A.f,fB:R.B.f,mA:fmt(p.mA),nA:num(r.nA),need:fmt(r.needB)}),
    tx('t4.'+ex.id,{co2:fmt(r.gas)}),
    tx('t5',{fP:P.f,c:comp(P)}),
    tx('t6',{gv:GV[r.i],f:r.i===2?'CO₂':'O₂',n:num(r.i===2?r.gas/44:r.nB),V:fmt((r.i===2?r.gas/44:r.nB)*22.7)}),
    tx('t7',{tally})]; },
_tally(R){ const cnt=list=>{ const o={}; list.forEach(s=>s.at.split(' ').forEach(e=>{ o[e]=(o[e]||0)+s.k; })); return o; }, L=cnt([R.A,R.B]), Rt=cnt(R.P);
  return Object.keys(L).map(e=>`${e} ${L[e]} = ${Rt[e]||0}${L[e]===Rt[e]?' ✓':' ✗'}`).join('   '); },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const R=r.R, ph=(t%6)/6, mv=clamp((ph-0.1)/0.35,0,1), e=mv*mv*(3-2*mv), back=ph>0.9?(ph-0.9)/0.1:0;
  c.font='30px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(R.icon,16,42);
  c.fillStyle=THEME.ink; c.font='800 26px '+CF; c.textAlign='center'; c.fillText(R.eq,W/2+20,42,860);
  // atoms move from the reactant molecules to the product molecules: same atoms, new partners
  const y=170, Ls=side([R.A,R.B],40,400,y), Rs=side(R.P,560,920,y), used={};
  c.fillStyle=THEME.panel; rr(c,24,96,392,150,14); c.fill(); rr(c,544,96,392,150,14); c.fill();
  arrow(c,430,y,530,y,THEME.gold,null,5);
  c.globalAlpha=1-back;
  Ls.forEach(a=>{ const k=used[a.e]=(used[a.e]||0); used[a.e]++; const b=Rs.filter(q=>q.e===a.e)[k]||a; const X=a.x+(b.x-a.x)*e, Y=a.y+(b.y-a.y)*e-Math.sin(e*Math.PI)*60;
    c.fillStyle=COL[a.e]; c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.beginPath(); c.arc(X,Y,RAD_[a.e],0,7); c.fill(); c.stroke(); });
  c.globalAlpha=1;
  c.fillStyle=THEME.muted; c.font='800 14px '+CF; c.fillText(R.A.k+' '+R.A.f+' + '+R.B.k+' '+R.B.f,220,230,380);
  c.fillText(R.P.map(s=>s.k+' '+s.f).join(' + '),740,230,380);
  c.fillStyle=THEME.good; c.font='800 16px '+CF; c.fillText(tx('c.atoms')+'  '+this._tally(R),W/2,276,900);
  // mass bars: before and after are always the same length
  c.fillStyle=THEME.panel; rr(c,20,300,920,228,14); c.fill();
  c.fillStyle=THEME.gold; c.font='800 16px '+CF; c.textAlign='left';
  c.fillText((r.lim?tx('c.lim',{f:r.limF}):tx('c.exact'))+'   ·   '+tx('c.made',{f:R.P[R.main].f,m:fmt(r.mP[R.main])}),36,326,890);
  const bx=200, bw=700, sc=bw/Math.max(r.tin,1e-9);
  const bar=(yy,segs,lab)=>{ c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(lab,36,yy+15,156); let x=bx;
    segs.forEach(([m,col,f,ghost])=>{ const w=m*sc; if(w<=0.5) return; c.globalAlpha=ghost?0.25:1; c.fillStyle=col; c.fillRect(x,yy,w,30); c.globalAlpha=1;
      if(ghost){ c.strokeStyle=col; c.setLineDash([5,4]); c.strokeRect(x,yy,w,30); c.setLineDash([]); }
      if(w>34){ c.fillStyle='#111'; c.font='800 13px '+CF; c.textAlign='center'; c.fillText(f+' '+fmt(m)+' g',x+w/2,yy+15,w-6); c.textAlign='left'; } x+=w; }); };
  const usedA=p.mA-r.leftA, usedB=p.mB-r.leftB, pc=['#3ddc97','#8be9c0','#c5f5df'];
  bar(350,[[usedA,'#5fb3ff',R.A.f],[r.leftA,'#9aa3d4',R.A.f],[usedB,'#ff8fc4',R.B.f],[r.leftB,'#c9a3d4',R.B.f]],tx('c.before',{m:fmt(r.tin)}));
  const segP=R.P.map((s,j)=>[r.mP[j],pc[j],s.f]).concat([[r.leftA,'#9aa3d4',R.A.f],[r.leftB,'#c9a3d4',R.B.f]]);
  bar(400,segP,tx('c.after',{m:fmt(r.tout)}));
  if(R.gas!=null){ const sg=segP.map((s,j)=>j===R.gas?[s[0],s[1],s[2],true]:s); bar(450,sg,tx('c.open',{m:fmt(r.tout-r.gas)}));
    const gx=bx+(r.mP.slice(0,R.gas).reduce((a,b)=>a+b,0)+r.gas/2)*sc;
    c.fillStyle=THEME.force; for(let k=0;k<4;k++){ const f=(t*0.6+k/4)%1; c.globalAlpha=1-f; c.beginPath(); c.arc(gx+(k-1.5)*8,480-f*28,3,0,7); c.fill(); } c.globalAlpha=1;
    c.font='800 14px '+CF; c.textAlign='center'; const et=tx('c.escape',{m:fmt(r.gas)}), ew=Math.min(c.measureText(et).width,420); c.fillText(et,clamp(gx,36+ew/2,924-ew/2),504,420); }
  else { c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='left'; c.fillText(tx('c.same'),36,470,880); }
},
problems(p,r){ const R=r.R, n=tx('u.n'), P=R.P[R.main];
  const cur={from:true,q:tx('q1',{mA:fmt(p.mA),fA:R.A.f,mB:fmt(p.mB),fB:R.B.f,eq:R.eq,fP:P.f}),
    steps:[tx('s1a',{f:R.A.f,m:fmt(p.mA),M:R.A.M,n:num(r.nA)}),tx('s1a',{f:R.B.f,m:fmt(p.mB),M:R.B.M,n:num(r.nB)}),
      tx(r.lim?'s1c':'s1x',{fA:R.A.f,fB:R.B.f,xa:num(r.xa),xb:num(r.xb),lim:r.limF}),tx('s1d',{f:P.f,k:P.k,x:num(r.x),M:P.M,m:fmt(r.mP[R.main])})],
    ans:tx(r.lim?'a1':'a1x',{lim:r.limF,m:fmt(r.mP[R.main]),f:P.f})};
  const mg=pick([8,32,48,80]), ng=mg/16;
  const q2={q:tx('q2',{m:mg}),steps:[tx('s1a',{f:'CH₄',m:mg,M:16,n:fmt(ng)}),tx('s2b',{n:fmt(2*ng),o:fmt(64*ng)}),tx('s2c',{n:fmt(ng),c:fmt(44*ng)})],ans:tx('a2',{o:fmt(64*ng),c:fmt(44*ng)})};
  const [h,o]=pick([[4,16],[6,64],[2,32],[8,32],[10,48]]), nh=h/2, no=o/32, lim=nh/2<no?'H₂':'O₂', xw=Math.min(nh/2,no), wm=xw*2*18;
  const q3={q:tx('q3',{h,o}),steps:[tx('s1a',{f:'H₂',m:h,M:2,n:fmt(nh)}),tx('s1a',{f:'O₂',m:o,M:32,n:fmt(no)}),tx('s1c',{fA:'H₂',fB:'O₂',xa:fmt(nh/2),xb:fmt(no),lim}),tx('s1d',{f:'H₂O',k:2,x:fmt(xw),M:18,m:fmt(wm)})],ans:tx('a1',{lim,m:fmt(wm),f:'H₂O'})};
  const ns=pick([0.05,0.1,0.2]), Wt=pick([250,300,320]);
  const q4={q:tx('q4',{m:fmt(84*ns),W:Wt}),steps:[tx('s4a',{m:fmt(84*ns),n:fmt(ns),c:fmt(44*ns)}),tx('s4b',{W:Wt}),tx('s4c',{W:Wt,c:fmt(44*ns),w:fmt(Wt-44*ns)})],ans:tx('a4',{W:Wt,w:fmt(Wt-44*ns)})};
  // law of multiple proportions: the same mass of one element joins masses of oxygen in a simple ratio
  const [e5,m5,c5a,c5b,o5a,o5b]=pick([['C',12,'CO','CO₂',16,32],['H',2,'H₂O','H₂O₂',16,32],['N',28,'N₂O','NO',16,32],['S',32,'SO₂','SO₃',32,48],['Fe',112,'Fe'+W_+'O','Fe₂O₃',32,48],['Cu',127,'Cu₂O','Cu'+W_+'O',16,32]]);
  const g5=(a,b)=>b?g5(b,a%b):a, d5=g5(o5a,o5b);
  const q5={q:tx('q5',{e:e5,m:m5,A:c5a,B:c5b,a:o5a,b:o5b}),steps:[tx('s5a',{e:e5,m:m5,a:o5a,b:o5b}),`${o5a} : ${o5b} = ${o5a/d5} : ${o5b/d5}`,tx('s5c')],ans:`${o5a/d5} : ${o5b/d5}`};
  // Gay-Lussac and Avogadro: volumes of gases react in the ratio of the coefficients
  const V6=pick([4,10,30,45.4,11.35]);
  const q6={q:tx('q6',{V:fmt(V6)}),steps:[tx('s6a'),`V(O₂) = ${fmt(V6)} ÷ 2 = ${fmt(V6/2)} L · V(H₂O, g) = ${fmt(V6)} L`,`n(H₂) = ${fmt(V6)} ÷ 22.7 = ${num(V6/22.7)} ${tx('u.n')}`],ans:tx('a6',{o:fmt(V6/2),w:fmt(V6),n:num(V6/22.7)})};
  // law of definite proportions, explained by Dalton's atomic theory
  const [f7,M7,e7,x7,m7]=pick([['H₂O',18,'O',16,pick([9,27,45,90])],['CO₂',44,'C',12,pick([11,22,88,132])],['Mg'+W_+'O',40,'Mg',24,pick([10,20,50,80])],['Na'+W_+'Cl',58.5,'Na',23,pick([117,234,585])]]);
  const q7={q:tx('q7',{f:f7,m:m7,e:e7}),steps:[tx('s7a',{f:f7,M:M7,e:e7,x:x7}),`${m7} × ${x7} ÷ ${M7} = ${fmt(m7*x7/M7)} g`,tx('s7c',{f:f7})],ans:`${fmt(m7*x7/M7)} g ${e7}`};
  // concentration terms for one solution
  const m8=pick([4,8,10,20]), W8=pick([100,200,250,500]), n8=m8/40, nw=W8/18;
  const q8={q:tx('q8',{m:m8,W:W8}),steps:[tx('s8a',{m:m8,n:num(n8),W:W8,nw:fmt(nw)}),tx('s8b',{p:fmt(100*m8/(m8+W8),2)}),tx('s8c',{b:num(n8/(W8/1000))}),tx('s8d',{x:num(n8/(n8+nw))}),tx('s8e',{V:W8,c:num(n8/(W8/1000))})],
    ans:tx('a8',{p:fmt(100*m8/(m8+W8),2),b:num(n8/(W8/1000)),x:num(n8/(n8+nw)),c:num(n8/(W8/1000))})};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW;
  let ms=x.byKind('mass').map(n=>n.v*n.f*1000);
  if(!ms.length) ms=nums.filter(n=>!n.kind&&(KW.gram||[]).some(w=>after(x,n).startsWith(w))).map(n=>{ n.kind='used'; return n.v; });
  if(ms[0]!=null) setP('mA',ms[0]); if(ms[1]!=null) setP('mB',ms[1]); },
tests:[
  ["en","gas stove: 16 g of methane burns in 64 g of oxygen","gas",{"rx":"CH₄ + O₂","mA":16,"mB":64}],
  ["en","rusting iron: 112 g of iron with 96 g of oxygen","rust",{"rx":"Fe + O₂","mA":112,"mB":96}],
  ["en","baking soda 8.4 g and vinegar with 12 g of acetic acid, sealed flask","soda",{"rx":"Na⁠H⁠CO₃ + CH₃CO⁠OH","mA":8.4,"mB":12}],
  ["en","rocket: 4 g of hydrogen and 40 g of oxygen make water","water",{"rx":"H₂ + O₂","mA":4,"mB":40}],
  ["en","limiting reagent with 20 g and 50 g","water",{"rx":"H₂ + O₂","mA":20,"mB":50}],
  ["es","estufa de gas: 16 g de metano con 64 g de oxígeno","gas",{"rx":"CH₄ + O₂","mA":16,"mB":64}],
  ["hi","रसोई गैस: 16 g मीथेन और 64 g ऑक्सीजन","gas",{"rx":"CH₄ + O₂","mA":16,"mB":64}],
  ["hi","लोहे पर जंग: 112 ग्राम लोहा, 96 ग्राम ऑक्सीजन","rust",{"rx":"Fe + O₂","mA":112,"mB":96}],
  ["te","తుప్పు: 112 g ఇనుము, 96 g ఆక్సిజన్","rust",{"rx":"Fe + O₂","mA":112,"mB":96}],
  ["te","రాకెట్: 4 గ్రాముల హైడ్రోజన్, 40 గ్రాముల ఆక్సిజన్","water",{"rx":"H₂ + O₂","mA":4,"mB":40}],
  ["ta","சமையல் சோடா 8.4 g, வினிகரில் 12 g அசிட்டிக் அமிலம்","soda",{"rx":"Na⁠H⁠CO₃ + CH₃CO⁠OH","mA":8.4,"mB":12}],
  ["ta","ராக்கெட்: 4 g ஹைட்ரஜன், 40 g ஆக்சிஜன்","water",{"rx":"H₂ + O₂","mA":4,"mB":40}],
  ["kn","ಅಡುಗೆ ಅನಿಲ ಮೀಥೇನ್ 16 g, ಆಮ್ಲಜನಕ 64 g","gas",{"rx":"CH₄ + O₂","mA":16,"mB":64}],
  ["kn","ಅಡುಗೆ ಸೋಡಾ 8.4 g ಮತ್ತು ವಿನೆಗರ್ 12 g","soda",{"rx":"Na⁠H⁠CO₃ + CH₃CO⁠OH","mA":8.4,"mB":12}]
],
i18n:{
 en:{
  "sw.n0a":"methane","sw.n0b":"oxygen","sw.n0p":"carbon dioxide","sw.n1a":"iron","sw.n1b":"oxygen","sw.n1p":"rust (iron oxide)","sw.n2a":"baking soda","sw.n2b":"vinegar (acetic acid)","sw.n2p":"carbon dioxide gas","sw.n3a":"hydrogen","sw.n3b":"oxygen","sw.n3p":"water","sw.pn00":"carbon dioxide","sw.pn01":"water","sw.pn10":"rust","sw.pn20":"sodium acetate","sw.pn21":"water","sw.pn22":"carbon dioxide gas","sw.pn30":"water","sw.of":"{g} g of {n}","sw.plus1":", plus {o1}","sw.plus2":", plus {o1} and {o2}","sw.ex0":"On a gas stove, {mA} g (grams) of methane gas burns with {mB} g of oxygen from the air.","sw.ex1":"{mA} g (grams) of iron slowly reacts with {mB} g of oxygen from the air and rusts.","sw.ex2":"{mA} g (grams) of baking soda is mixed with {mB} g of vinegar acid in a flask: it fizzes.","sw.ex3":"A rocket engine burns {mA} g (grams) of hydrogen with {mB} g of oxygen.","sw.atoms":"Atoms are only <b>rearranged</b>, never made or lost, and substances always react in a fixed <b>recipe</b>.","sw.recipe":"The recipe: {rA} g of {a} needs exactly {rB} g of {b}.","sw.need":"So our {mA} g of {a} would need {needB} g of {b}.","sw.exact":"We have exactly that, so both are used up and nothing is left over.","sw.limA":"We have {mB} g, which is more, so the {a} runs out first (it is the <b>limiting</b> one) and {leftB} g of {b} is left over.","sw.limB":"We have only {mB} g, so the {b} runs out first (it is the <b>limiting</b> one) and {leftA} g of {a} is left over.","sw.makes":"This makes <b>{m} g</b> of {pr}{plus}. Mass in: {mA} + {mB} = {tin} g, and the mass out (new products + leftovers) is also {tout} g.","sw.open":"In an open flask the gas escapes, so the scale drops by {gas} g. The mass is not lost: it just leaves.","sw.try":"Try it: change one mass and see which reactant runs out first.",
  "t5":"Law of definite proportions: {fP} always has the same mass ratio of its elements, {c}, wherever it comes from. Law of multiple proportions: when two elements make two compounds (CO and CO₂), the masses of one that join a fixed mass of the other are in a simple ratio (1 : 2).",
  "t6":"Gay-Lussac: gases react in simple whole-number volumes ({gv}, at the same temperature and pressure). Avogadro: equal volumes hold equal numbers of molecules, so 1 mol of any gas fills 22.7 L at STP: the {f} here, {n} mol, fills {V} L.",
  "t7":"Dalton's atomic theory: matter is made of atoms; atoms of one element are alike; compounds form when atoms join in simple whole-number ratios; in a reaction atoms are only rearranged, never made or destroyed. The count on the board shows it: {tally}.",
  "q5":"{m} g of {e} forms two compounds with oxygen: in {A} it joins {a} g of oxygen and in {B} it joins {b} g. Show that this follows the law of multiple proportions.",
  "s5a":"Fixed mass of {e} = {m} g · oxygen: {a} g and {b} g",
  "s5c":"A simple whole-number ratio: the law of multiple proportions holds",
  "q6":"{V} L of hydrogen burns in oxygen: 2H₂ (g) + O₂ (g) → 2H₂O (g), all volumes at the same temperature and pressure. What volume of oxygen is used, what volume of steam forms, and how many moles of hydrogen is that at STP?",
  "s6a":"Gay-Lussac: volumes react in the ratio of the coefficients, H₂ : O₂ : H₂O = 2 : 1 : 2",
  "a6":"O₂: {o} L, steam: {w} L, H₂: {n} mol",
  "q7":"Pure {f} always contains the same elements in the same mass ratio. What mass of {e} is in {m} g of {f}?",
  "s7a":"In 1 mol: {M} g of {f} contains {x} g of {e} (fixed ratio, definite proportions)",
  "s7c":"Dalton: each unit of {f} has the same atoms in the same whole-number ratio, so the mass ratio is fixed",
  "q8":"A teacher dissolves {m} g of Na⁠OH (M = 40 g/mol) in {W} g of water. Find its mass percentage, molality and mole fraction; the solution's volume is about {W} mL, so find its molarity too.",
  "s8a":"n(Na⁠OH) = {m} ÷ 40 = {n} mol · n(water) = {W} ÷ 18 = {nw} mol",
  "s8b":"Mass percentage = mass of solute ÷ mass of solution × 100 = {p} %",
  "s8c":"Molality m = mol of solute ÷ kg of solvent = {b} mol/kg",
  "s8d":"Mole fraction x = n(solute) ÷ (n(solute) + n(water)) = {x}",
  "s8e":"Molarity M = mol of solute ÷ litres of solution ≈ {c} mol/L ({V} mL)",
  "a8":"{p} % · m = {b} mol/kg · x = {x} · M ≈ {c} mol/L",
  "name":"Balancing Equations & Stoichiometry",
  "fsub":"atoms are only rearranged: the same atoms, and the same mass, on both sides",
  "idea":"A balanced equation has the same number of each atom on both sides. Its coefficients give the mole ratio, and the reactant that runs out first (the limiting reagent) decides how much product forms.",
  "p.rx":"reaction","p.mA":"first reactant mass","p.mB":"second reactant mass",
  "ex.gas":"🔥 Gas stove flame (methane)","ex.rust":"🚲 Rusting iron","ex.soda":"🧪 Baking soda + vinegar (sealed vs open)","ex.water":"🚀 Rocket: hydrogen + oxygen",
  "u.n":"mol","v.lim":"limiting reagent","v.exact":"none (exact amounts)","v.left":"left over","v.total":"mass in → mass out",
  "t1":"{mA} g {fA} and {mB} g {fB}: {lim} runs out first, and {m} g of {fP} forms.",
  "t1x":"{mA} g {fA} and {mB} g {fB} are exact amounts: both are used up, and {m} g of {fP} forms.",
  "t2":"Count the atoms: {tally}. The coefficients {a} : {b} are the mole ratio, and mass in = mass out = {tot} g.",
  "t3":"Ask: how much {fB} would use up all {mA} g of {fA} exactly? ({fA} = {nA} mol → {need} g of {fB})",
  "t4.gas":"With too little air a flame burns yellow and makes soot and poisonous carbon monoxide: kitchens need fresh air.",
  "t4.rust":"Rust weighs more than the iron it came from, because oxygen from the air joins the iron.",
  "t4.soda":"In an open flask the CO₂ escapes, so the balance reading drops by {co2} g; in a sealed flask it stays the same. Mass is not lost, it leaves.",
  "t4.water":"Rockets and fuel-cell buses use this reaction: hydrogen and oxygen make only water.",
  "c.atoms":"atoms:","c.lim":"limiting: {f} (runs out first)","c.exact":"exact amounts: nothing left over","c.made":"{f} formed: {m} g",
  "c.before":"before: {m} g","c.after":"after: {m} g","c.open":"open flask: {m} g","c.escape":"CO₂ escapes: −{m} g","c.same":"Closed system: the mass after equals the mass before.",
  "q1":"On the board: {mA} g of {fA} react with {mB} g of {fB} ({eq}). Which reactant runs out first, and what mass of {fP} forms?",
  "s1a":"n({f}) = {m} ÷ {M} = {n} mol",
  "s1c":"Divide by the coefficients: {fA} → {xa}, {fB} → {xb}. The smaller is {lim}: it is the limiting reagent",
  "s1x":"Divide by the coefficients: {fA} → {xa}, {fB} → {xb}. They are equal: exact amounts",
  "s1d":"m({f}) = {k} × {x} × {M} = {m} g",
  "a1":"{lim} runs out first; {m} g of {f} forms",
  "a1x":"Both are used up; {m} g of {f} forms",
  "q2":"A gas stove burns {m} g of methane (CH₄ + 2O₂ → CO₂ + 2H₂O). What mass of oxygen does it need, and what mass of CO₂ forms?",
  "s2b":"O₂ needed = 2 × n = {n} mol → × 32 = {o} g",
  "s2c":"CO₂ formed = n = {n} mol → × 44 = {c} g",
  "a2":"O₂: {o} g, CO₂: {c} g",
  "q3":"{h} g of hydrogen and {o} g of oxygen react (2H₂ + O₂ → 2H₂O). Which runs out first, and what mass of water forms?",
  "q4":"A teacher's demo: a flask with vinegar and {m} g of baking soda weighs {W} g on a balance. What does it weigh after the fizzing stops if the flask is sealed, and if it is open?",
  "s4a":"{m} g ÷ 84 = {n} mol baking soda → {n} mol CO₂ = {c} g",
  "s4b":"Sealed: nothing leaves, so the mass stays {W} g",
  "s4c":"Open: the CO₂ escapes: {W} − {c} = {w} g",
  "a4":"sealed: {W} g; open: {w} g"
 },
 es:{
  "sw.n0a":"metano","sw.n0b":"oxígeno","sw.n0p":"dióxido de carbono","sw.n1a":"hierro","sw.n1b":"oxígeno","sw.n1p":"óxido (óxido de hierro)","sw.n2a":"bicarbonato","sw.n2b":"vinagre (ácido acético)","sw.n2p":"gas dióxido de carbono","sw.n3a":"hidrógeno","sw.n3b":"oxígeno","sw.n3p":"agua","sw.pn00":"dióxido de carbono","sw.pn01":"agua","sw.pn10":"óxido","sw.pn20":"acetato de sodio","sw.pn21":"agua","sw.pn22":"gas dióxido de carbono","sw.pn30":"agua","sw.of":"{g} g de {n}","sw.plus1":", además de {o1}","sw.plus2":", además de {o1} y {o2}","sw.ex0":"En una estufa de gas, {mA} g (gramos) de gas metano arden con {mB} g de oxígeno del aire.","sw.ex1":"{mA} g (gramos) de hierro reaccionan despacio con {mB} g de oxígeno del aire y se oxidan.","sw.ex2":"{mA} g (gramos) de bicarbonato se mezclan con {mB} g de ácido del vinagre en un matraz: hace burbujas.","sw.ex3":"Un motor de cohete quema {mA} g (gramos) de hidrógeno con {mB} g de oxígeno.","sw.atoms":"Los átomos solo se <b>reordenan</b>, nunca se crean ni se pierden, y las sustancias siempre reaccionan según una <b>receta</b> fija.","sw.recipe":"La receta: {rA} g de {a} necesitan exactamente {rB} g de {b}.","sw.need":"Así que nuestros {mA} g de {a} necesitarían {needB} g de {b}.","sw.exact":"Tenemos justo eso, así que los dos se gastan y no sobra nada.","sw.limA":"Tenemos {mB} g, que es más, así que el {a} se acaba primero (es el reactivo <b>limitante</b>) y sobran {leftB} g de {b}.","sw.limB":"Solo tenemos {mB} g, así que el {b} se acaba primero (es el reactivo <b>limitante</b>) y sobran {leftA} g de {a}.","sw.makes":"Esto produce <b>{m} g</b> de {pr}{plus}. Masa que entra: {mA} + {mB} = {tin} g, y la masa que sale (productos nuevos + sobrantes) también es {tout} g.","sw.open":"En un matraz abierto el gas escapa, así que la balanza baja {gas} g. La masa no se pierde: solo se va.","sw.try":"Pruébalo: cambia una masa y mira qué reactivo se acaba primero.",
  "t5":"Ley de las proporciones definidas: el {fP} siempre tiene la misma razón de masas entre sus elementos, {c}, venga de donde venga. Ley de las proporciones múltiples: si dos elementos forman dos compuestos (CO y CO₂), las masas de uno que se unen a una masa fija del otro están en razón sencilla (1 : 2).",
  "t6":"Gay-Lussac: los gases reaccionan en volúmenes de números enteros sencillos ({gv}, a igual temperatura y presión). Avogadro: volúmenes iguales contienen el mismo número de moléculas, así que 1 mol de cualquier gas ocupa 22,7 L en condiciones normales: el {f} de aquí, {n} mol, ocupa {V} L.",
  "t7":"Teoría atómica de Dalton: la materia está formada por átomos; los átomos de un elemento son iguales; los compuestos se forman cuando los átomos se unen en razones enteras sencillas; en una reacción los átomos solo se reordenan, ni se crean ni se destruyen. El recuento de la pizarra lo muestra: {tally}.",
  "q5":"{m} g de {e} forman dos compuestos con oxígeno: en {A} se unen a {a} g de oxígeno y en {B} a {b} g. Demuestra que se cumple la ley de las proporciones múltiples.",
  "s5a":"Masa fija de {e} = {m} g · oxígeno: {a} g y {b} g",
  "s5c":"Una razón de números enteros sencillos: se cumple la ley de las proporciones múltiples",
  "q6":"{V} L de hidrógeno arden en oxígeno: 2H₂ (g) + O₂ (g) → 2H₂O (g), todos los volúmenes a la misma temperatura y presión. ¿Qué volumen de oxígeno se usa, qué volumen de vapor se forma y cuántos moles de hidrógeno son en condiciones normales?",
  "s6a":"Gay-Lussac: los volúmenes reaccionan en la razón de los coeficientes, H₂ : O₂ : H₂O = 2 : 1 : 2",
  "a6":"O₂: {o} L, vapor: {w} L, H₂: {n} mol",
  "q7":"El {f} puro siempre contiene los mismos elementos en la misma razón de masas. ¿Qué masa de {e} hay en {m} g de {f}?",
  "s7a":"En 1 mol: {M} g de {f} contienen {x} g de {e} (razón fija, proporciones definidas)",
  "s7c":"Dalton: cada unidad de {f} tiene los mismos átomos en la misma razón entera, por eso la razón de masas es fija",
  "q8":"Un profesor disuelve {m} g de Na⁠OH (M = 40 g/mol) en {W} g de agua. Halla el porcentaje en masa, la molalidad y la fracción molar; la disolución ocupa unos {W} mL, así que halla también la molaridad.",
  "s8a":"n(Na⁠OH) = {m} ÷ 40 = {n} mol · n(agua) = {W} ÷ 18 = {nw} mol",
  "s8b":"Porcentaje en masa = masa de soluto ÷ masa de disolución × 100 = {p} %",
  "s8c":"Molalidad m = mol de soluto ÷ kg de disolvente = {b} mol/kg",
  "s8d":"Fracción molar x = n(soluto) ÷ (n(soluto) + n(agua)) = {x}",
  "s8e":"Molaridad M = mol de soluto ÷ litros de disolución ≈ {c} mol/L ({V} mL)",
  "a8":"{p} % en masa · m = {b} mol/kg · x = {x} · M ≈ {c} mol/L",
  "name":"Ecuaciones balanceadas y estequiometría",
  "fsub":"los átomos solo se reorganizan: los mismos átomos, y la misma masa, en ambos lados",
  "idea":"Una ecuación balanceada tiene el mismo número de cada átomo en ambos lados. Sus coeficientes dan la proporción en moles, y el reactivo que se acaba primero (el reactivo limitante) decide cuánto producto se forma.",
  "p.rx":"reacción","p.mA":"masa del primer reactivo","p.mB":"masa del segundo reactivo",
  "ex.gas":"🔥 Llama de la estufa (metano)","ex.rust":"🚲 Hierro que se oxida","ex.soda":"🧪 Bicarbonato + vinagre (cerrado vs abierto)","ex.water":"🚀 Cohete: hidrógeno + oxígeno",
  "u.n":"moles","v.lim":"reactivo limitante","v.exact":"ninguno (cantidades exactas)","v.left":"sobrante","v.total":"masa que entra → masa que sale",
  "t1":"{mA} g de {fA} y {mB} g de {fB}: {lim} se acaba primero y se forman {m} g de {fP}.",
  "t1x":"{mA} g de {fA} y {mB} g de {fB} son cantidades exactas: ambos se gastan y se forman {m} g de {fP}.",
  "t2":"Cuenta los átomos: {tally}. Los coeficientes {a} : {b} son la proporción en moles, y masa que entra = masa que sale = {tot} g.",
  "t3":"Pregunta: ¿cuánto {fB} gastaría exactamente los {mA} g de {fA}? ({fA} = {nA} moles → {need} g de {fB})",
  "t4.gas":"Con poco aire la llama arde amarilla y produce hollín y monóxido de carbono venenoso: la cocina necesita aire fresco.",
  "t4.rust":"El óxido pesa más que el hierro del que viene, porque el oxígeno del aire se une al hierro.",
  "t4.soda":"En un matraz abierto el CO₂ se escapa, así que la balanza marca {co2} g menos; en un matraz cerrado no cambia. La masa no se pierde, se va.",
  "t4.water":"Los cohetes y los autobuses de pila de combustible usan esta reacción: hidrógeno y oxígeno solo forman agua.",
  "c.atoms":"átomos:","c.lim":"limitante: {f} (se acaba primero)","c.exact":"cantidades exactas: no sobra nada","c.made":"{f} formado: {m} g",
  "c.before":"antes: {m} g","c.after":"después: {m} g","c.open":"matraz abierto: {m} g","c.escape":"el CO₂ escapa: −{m} g","c.same":"Sistema cerrado: la masa después es igual a la masa antes.",
  "q1":"En la pizarra: {mA} g de {fA} reaccionan con {mB} g de {fB} ({eq}). ¿Qué reactivo se acaba primero y qué masa de {fP} se forma?",
  "s1a":"n({f}) = {m} ÷ {M} = {n} moles",
  "s1c":"Divide entre los coeficientes: {fA} → {xa}, {fB} → {xb}. El menor es {lim}: es el reactivo limitante",
  "s1x":"Divide entre los coeficientes: {fA} → {xa}, {fB} → {xb}. Son iguales: cantidades exactas",
  "s1d":"m({f}) = {k} × {x} × {M} = {m} g",
  "a1":"{lim} se acaba primero; se forman {m} g de {f}",
  "a1x":"Ambos se gastan; se forman {m} g de {f}",
  "q2":"Una estufa de gas quema {m} g de metano (CH₄ + 2O₂ → CO₂ + 2H₂O). ¿Qué masa de oxígeno necesita y qué masa de CO₂ se forma?",
  "s2b":"O₂ necesario = 2 × n = {n} moles → × 32 = {o} g",
  "s2c":"CO₂ formado = n = {n} moles → × 44 = {c} g",
  "a2":"O₂: {o} g, CO₂: {c} g",
  "q3":"Reaccionan {h} g de hidrógeno y {o} g de oxígeno (2H₂ + O₂ → 2H₂O). ¿Cuál se acaba primero y qué masa de agua se forma?",
  "q4":"Demostración del profesor: un matraz con vinagre y {m} g de bicarbonato pesa {W} g en una balanza. ¿Cuánto pesa al terminar la efervescencia si está cerrado, y si está abierto?",
  "s4a":"{m} g ÷ 84 = {n} moles de bicarbonato → {n} moles de CO₂ = {c} g",
  "s4b":"Cerrado: no sale nada, así que la masa sigue en {W} g",
  "s4c":"Abierto: el CO₂ se escapa: {W} − {c} = {w} g",
  "a4":"cerrado: {W} g; abierto: {w} g"
 },
 hi:{
  "sw.n0a":"मीथेन","sw.n0b":"ऑक्सीजन","sw.n0p":"कार्बन डाइऑक्साइड","sw.n1a":"लोहा","sw.n1b":"ऑक्सीजन","sw.n1p":"जंग (आयरन ऑक्साइड)","sw.n2a":"खाने का सोडा","sw.n2b":"सिरका (एसिटिक अम्ल)","sw.n2p":"कार्बन डाइऑक्साइड गैस","sw.n3a":"हाइड्रोजन","sw.n3b":"ऑक्सीजन","sw.n3p":"पानी","sw.pn00":"कार्बन डाइऑक्साइड","sw.pn01":"पानी","sw.pn10":"जंग","sw.pn20":"सोडियम एसीटेट","sw.pn21":"पानी","sw.pn22":"कार्बन डाइऑक्साइड गैस","sw.pn30":"पानी","sw.of":"{g} g {n}","sw.plus1":", साथ में {o1}","sw.plus2":", साथ में {o1} और {o2}","sw.ex0":"गैस चूल्हे पर {mA} g (ग्राम) मीथेन गैस हवा की {mB} g ऑक्सीजन के साथ जलती है।","sw.ex1":"{mA} g (ग्राम) लोहा हवा की {mB} g ऑक्सीजन से धीरे-धीरे क्रिया करता है और उस पर जंग लगती है।","sw.ex2":"एक फ़्लास्क में {mA} g (ग्राम) खाने का सोडा {mB} g सिरके के अम्ल में मिलाया जाता है: झाग उठता है।","sw.ex3":"रॉकेट का इंजन {mA} g (ग्राम) हाइड्रोजन को {mB} g ऑक्सीजन के साथ जलाता है।","sw.atoms":"परमाणु बस <b>नए क्रम में सजते</b> हैं, न बनते हैं न खोते हैं, और पदार्थ हमेशा एक तय <b>नुस्खे</b> से क्रिया करते हैं।","sw.recipe":"नुस्खा: {rA} g {a} को ठीक {rB} g {b} चाहिए।","sw.need":"इसलिए हमारे {mA} g {a} को {needB} g {b} चाहिए होगा।","sw.exact":"हमारे पास ठीक उतना ही है, इसलिए दोनों पूरे खर्च होते हैं और कुछ नहीं बचता।","sw.limA":"हमारे पास {mB} g है, जो ज़्यादा है, इसलिए {a} पहले खत्म होता है (वही <b>सीमांत</b> है) और {leftB} g {b} बच जाता है।","sw.limB":"हमारे पास सिर्फ़ {mB} g है, इसलिए {b} पहले खत्म होता है (वही <b>सीमांत</b> है) और {leftA} g {a} बच जाता है।","sw.makes":"इससे <b>{m} g</b> {pr} बनता है{plus}। अंदर गया द्रव्यमान: {mA} + {mB} = {tin} g, और बाहर का द्रव्यमान (नए उत्पाद + बचा हुआ) भी {tout} g है।","sw.open":"खुले फ़्लास्क में गैस निकल जाती है, इसलिए तराज़ू {gas} g घट जाता है। द्रव्यमान खोया नहीं: बस बाहर चला गया।","sw.try":"करके देखिए: कोई एक द्रव्यमान बदलिए और देखिए कौन-सा अभिकारक पहले खत्म होता है।",
  "t5":"स्थिर अनुपात का नियम: {fP} में उसके तत्वों का द्रव्यमान अनुपात सदा एक ही रहता है, {c}, चाहे वह कहीं से भी आए। गुणित अनुपात का नियम: जब दो तत्व दो यौगिक बनाते हैं (CO और CO₂), तो एक तत्व के स्थिर द्रव्यमान से जुड़ने वाले दूसरे तत्व के द्रव्यमान सरल अनुपात (1 : 2) में होते हैं।",
  "t6":"गे-लुसैक: गैसें सरल पूर्ण-संख्या आयतनों में अभिक्रिया करती हैं ({gv}, समान ताप और दाब पर)। आवोगाद्रो: समान आयतनों में अणुओं की संख्या समान होती है, इसलिए मानक ताप-दाब पर किसी भी गैस का 1 मोल 22.7 L घेरता है: यहाँ {f} के {n} मोल {V} L घेरते हैं।",
  "t7":"डाल्टन का परमाणु सिद्धांत: द्रव्य परमाणुओं से बना है; एक तत्व के सभी परमाणु एक जैसे होते हैं; परमाणु सरल पूर्ण-संख्या अनुपात में जुड़कर यौगिक बनाते हैं; अभिक्रिया में परमाणु केवल पुनर्व्यवस्थित होते हैं, न बनते हैं न नष्ट होते हैं। बोर्ड की गिनती यही दिखाती है: {tally}।",
  "q5":"{m} g {e} ऑक्सीजन के साथ दो यौगिक बनाता है: {A} में यह {a} g ऑक्सीजन से और {B} में {b} g ऑक्सीजन से जुड़ता है। दिखाइए कि यह गुणित अनुपात के नियम का पालन करता है।",
  "s5a":"{e} का स्थिर द्रव्यमान = {m} g · ऑक्सीजन: {a} g और {b} g",
  "s5c":"सरल पूर्ण-संख्या अनुपात: गुणित अनुपात का नियम लागू होता है",
  "q6":"{V} L हाइड्रोजन ऑक्सीजन में जलती है: 2H₂ (g) + O₂ (g) → 2H₂O (g), सभी आयतन समान ताप और दाब पर। कितनी ऑक्सीजन लगती है, कितनी भाप बनती है, और मानक ताप-दाब पर यह हाइड्रोजन कितने मोल है?",
  "s6a":"गे-लुसैक: आयतन गुणांकों के अनुपात में अभिक्रिया करते हैं, H₂ : O₂ : H₂O = 2 : 1 : 2",
  "a6":"O₂: {o} L, भाप: {w} L, H₂: {n} मोल",
  "q7":"शुद्ध {f} में सदा वही तत्व उसी द्रव्यमान अनुपात में होते हैं। {m} g {f} में {e} का द्रव्यमान कितना है?",
  "s7a":"1 मोल में: {M} g {f} में {x} g {e} होता है (स्थिर अनुपात)",
  "s7c":"डाल्टन: {f} की हर इकाई में वही परमाणु उसी पूर्ण-संख्या अनुपात में होते हैं, इसलिए द्रव्यमान अनुपात स्थिर रहता है",
  "q8":"शिक्षक {m} g Na⁠OH (M = 40 g/मोल) को {W} g पानी में घोलते हैं। द्रव्यमान प्रतिशत, मोललता और मोल अंश ज्ञात कीजिए; विलयन का आयतन लगभग {W} mL है, तो मोलरता भी ज्ञात कीजिए।",
  "s8a":"n(Na⁠OH) = {m} ÷ 40 = {n} मोल · n(पानी) = {W} ÷ 18 = {nw} मोल",
  "s8b":"द्रव्यमान प्रतिशत = विलेय का द्रव्यमान ÷ विलयन का द्रव्यमान × 100 = {p} %",
  "s8c":"मोललता m = विलेय के मोल ÷ विलायक के kg = {b} मोल/kg",
  "s8d":"मोल अंश x = n(विलेय) ÷ (n(विलेय) + n(पानी)) = {x}",
  "s8e":"मोलरता M = विलेय के मोल ÷ विलयन के लीटर ≈ {c} मोल/L ({V} mL)",
  "a8":"{p} % · m = {b} मोल/kg · x = {x} · M ≈ {c} मोल/L",
  "name":"समीकरण संतुलन और रससमीकरणमिति",
  "fsub":"परमाणु केवल नए ढंग से जुड़ते हैं: दोनों ओर वही परमाणु और वही द्रव्यमान",
  "idea":"संतुलित समीकरण में दोनों ओर हर परमाणु की संख्या बराबर होती है। इसके गुणांक मोल अनुपात देते हैं, और जो अभिकारक पहले खत्म होता है (सीमांत अभिकर्मक) वही तय करता है कि कितना उत्पाद बनेगा।",
  "p.rx":"अभिक्रिया","p.mA":"पहले अभिकारक का द्रव्यमान","p.mB":"दूसरे अभिकारक का द्रव्यमान",
  "ex.gas":"🔥 गैस चूल्हे की लौ (मीथेन)","ex.rust":"🚲 लोहे पर जंग","ex.soda":"🧪 खाने का सोडा + सिरका (बंद और खुला)","ex.water":"🚀 रॉकेट: हाइड्रोजन + ऑक्सीजन",
  "u.n":"मोल","v.lim":"सीमांत अभिकर्मक","v.exact":"कोई नहीं (ठीक मात्राएँ)","v.left":"बचा हुआ","v.total":"आरंभिक द्रव्यमान → अंतिम द्रव्यमान",
  "t1":"{mA} g {fA} और {mB} g {fB}: {lim} पहले खत्म होता है, और {m} g {fP} बनता है।",
  "t1x":"{mA} g {fA} और {mB} g {fB} ठीक मात्राएँ हैं: दोनों पूरे खर्च होते हैं, और {m} g {fP} बनता है।",
  "t2":"परमाणु गिनिए: {tally}। गुणांक {a} : {b} मोल अनुपात हैं, और आरंभिक द्रव्यमान = अंतिम द्रव्यमान = {tot} g।",
  "t3":"पूछिए: {mA} g {fA} को ठीक-ठीक खर्च करने के लिए कितना {fB} चाहिए? ({fA} = {nA} मोल → {need} g {fB})",
  "t4.gas":"कम हवा में लौ पीली जलती है और कालिख तथा ज़हरीली कार्बन मोनोऑक्साइड बनाती है: रसोई में ताज़ी हवा ज़रूरी है।",
  "t4.rust":"जंग का द्रव्यमान लोहे से अधिक होता है, क्योंकि हवा की ऑक्सीजन लोहे से जुड़ जाती है।",
  "t4.soda":"खुले फ्लास्क से CO₂ निकल जाती है, इसलिए तराज़ू की रीडिंग {co2} g घटती है; बंद फ्लास्क में वही रहती है। द्रव्यमान नष्ट नहीं होता, बाहर चला जाता है।",
  "t4.water":"रॉकेट और ईंधन सेल बसें यही अभिक्रिया उपयोग करती हैं: हाइड्रोजन और ऑक्सीजन से केवल जल बनता है।",
  "c.atoms":"परमाणु:","c.lim":"सीमांत: {f} (पहले खत्म)","c.exact":"ठीक मात्राएँ: कुछ नहीं बचता","c.made":"बना {f}: {m} g",
  "c.before":"पहले: {m} g","c.after":"बाद में: {m} g","c.open":"खुला फ्लास्क: {m} g","c.escape":"CO₂ निकल जाती है: −{m} g","c.same":"बंद निकाय: बाद का द्रव्यमान पहले के बराबर है।",
  "q1":"बोर्ड पर: {mA} g {fA}, {mB} g {fB} से अभिक्रिया करता है ({eq})। कौन-सा अभिकारक पहले खत्म होगा, और कितना {fP} बनेगा?",
  "s1a":"n({f}) = {m} ÷ {M} = {n} मोल",
  "s1c":"गुणांकों से भाग दीजिए: {fA} → {xa}, {fB} → {xb}। छोटा {lim} है: वही सीमांत अभिकर्मक है",
  "s1x":"गुणांकों से भाग दीजिए: {fA} → {xa}, {fB} → {xb}। दोनों बराबर हैं: ठीक मात्राएँ",
  "s1d":"m({f}) = {k} × {x} × {M} = {m} g",
  "a1":"{lim} पहले खत्म होता है; {m} g {f} बनता है",
  "a1x":"दोनों पूरे खर्च होते हैं; {m} g {f} बनता है",
  "q2":"एक गैस चूल्हा {m} g मीथेन जलाता है (CH₄ + 2O₂ → CO₂ + 2H₂O)। कितनी ऑक्सीजन चाहिए, और कितनी CO₂ बनेगी?",
  "s2b":"आवश्यक O₂ = 2 × n = {n} मोल → × 32 = {o} g",
  "s2c":"बनी CO₂ = n = {n} मोल → × 44 = {c} g",
  "a2":"O₂: {o} g, CO₂: {c} g",
  "q3":"{h} g हाइड्रोजन और {o} g ऑक्सीजन की अभिक्रिया होती है (2H₂ + O₂ → 2H₂O)। कौन पहले खत्म होगा, और कितना जल बनेगा?",
  "q4":"शिक्षक का प्रदर्शन: सिरके और {m} g खाने के सोडे वाला फ्लास्क तराज़ू पर {W} g का है। झाग बंद होने के बाद बंद फ्लास्क का और खुले फ्लास्क का द्रव्यमान कितना होगा?",
  "s4a":"{m} g ÷ 84 = {n} मोल सोडा → {n} मोल CO₂ = {c} g",
  "s4b":"बंद: कुछ बाहर नहीं जाता, इसलिए द्रव्यमान {W} g ही रहता है",
  "s4c":"खुला: CO₂ निकल जाती है: {W} − {c} = {w} g",
  "a4":"बंद: {W} g; खुला: {w} g"
 },
 te:{
  "sw.n0a":"మీథేన్","sw.n0b":"ఆక్సిజన్","sw.n0p":"కార్బన్ డయాక్సైడ్","sw.n1a":"ఇనుము","sw.n1b":"ఆక్సిజన్","sw.n1p":"తుప్పు (ఐరన్ ఆక్సైడ్)","sw.n2a":"వంట సోడా","sw.n2b":"వెనిగర్ (ఎసిటిక్ ఆమ్లం)","sw.n2p":"కార్బన్ డయాక్సైడ్ వాయువు","sw.n3a":"హైడ్రోజన్","sw.n3b":"ఆక్సిజన్","sw.n3p":"నీరు","sw.pn00":"కార్బన్ డయాక్సైడ్","sw.pn01":"నీరు","sw.pn10":"తుప్పు","sw.pn20":"సోడియం ఎసిటేట్","sw.pn21":"నీరు","sw.pn22":"కార్బన్ డయాక్సైడ్ వాయువు","sw.pn30":"నీరు","sw.of":"{g} g {n}","sw.plus1":", దానితో పాటు {o1}","sw.plus2":", దానితో పాటు {o1}, {o2}","sw.ex0":"గ్యాస్ పొయ్యిపై {mA} g (గ్రాములు) మీథేన్ వాయువు గాలిలోని {mB} g ఆక్సిజన్‌తో మండుతుంది.","sw.ex1":"{mA} g (గ్రాములు) ఇనుము గాలిలోని {mB} g ఆక్సిజన్‌తో నెమ్మదిగా చర్య జరిపి తుప్పు పడుతుంది.","sw.ex2":"ఒక ఫ్లాస్కులో {mA} g (గ్రాములు) వంట సోడాను {mB} g వెనిగర్ ఆమ్లంతో కలుపుతారు: బుసబుసమని పొంగుతుంది.","sw.ex3":"ఒక రాకెట్ ఇంజన్ {mA} g (గ్రాములు) హైడ్రోజన్‌ను {mB} g ఆక్సిజన్‌తో మండిస్తుంది.","sw.atoms":"పరమాణువులు కేవలం <b>కొత్తగా అమరుతాయి</b>, ఎప్పుడూ కొత్తగా పుట్టవు, పోవు; పదార్థాలు ఎప్పుడూ ఒక నిర్ణీత <b>వంటకం</b> ప్రకారం చర్య జరుపుతాయి.","sw.recipe":"వంటకం: {rA} g {a} తో చర్య జరపడానికి సరిగ్గా {rB} g {b} కావాలి.","sw.need":"కాబట్టి మన {mA} g {a} తో చర్య జరపడానికి {needB} g {b} కావాలి.","sw.exact":"మన దగ్గర సరిగ్గా అంతే ఉంది, కాబట్టి రెండూ పూర్తిగా వాడబడతాయి, ఏమీ మిగలదు.","sw.limA":"మన దగ్గర {mB} g ఉంది, అది ఎక్కువ, కాబట్టి {a} ముందుగా అయిపోతుంది (అదే <b>పరిమిత</b> కారకం), {leftB} g {b} మిగులుతుంది.","sw.limB":"మన దగ్గర {mB} g మాత్రమే ఉంది, కాబట్టి {b} ముందుగా అయిపోతుంది (అదే <b>పరిమిత</b> కారకం), {leftA} g {a} మిగులుతుంది.","sw.makes":"దీనివల్ల <b>{m} g</b> {pr} ఏర్పడుతుంది{plus}. లోపలికి వెళ్లిన ద్రవ్యరాశి: {mA} + {mB} = {tin} g, బయటి ద్రవ్యరాశి (కొత్త ఉత్పన్నాలు + మిగిలినవి) కూడా {tout} g.","sw.open":"తెరిచిన ఫ్లాస్కులో వాయువు బయటకు పోతుంది, కాబట్టి త్రాసు {gas} g తగ్గుతుంది. ద్రవ్యరాశి పోలేదు: అది బయటకు వెళ్లిందంతే.","sw.try":"ప్రయత్నించండి: ఒక ద్రవ్యరాశిని మార్చి ఏ క్రియాజనకం ముందుగా అయిపోతుందో చూడండి.",
  "t5":"స్థిర అనుపాత నియమం: {fP}లో దాని మూలకాల ద్రవ్యరాశి నిష్పత్తి ఎప్పుడూ ఒకటే, {c}, అది ఎక్కడి నుంచి వచ్చినా. బహుళ అనుపాత నియమం: రెండు మూలకాలు రెండు సమ్మేళనాలు ఏర్పరిస్తే (CO, CO₂), ఒక మూలకం స్థిర ద్రవ్యరాశితో కలిసే రెండవ మూలకం ద్రవ్యరాశులు సరళ నిష్పత్తిలో (1 : 2) ఉంటాయి.",
  "t6":"గే-లూసాక్: వాయువులు సరళ పూర్ణసంఖ్యా ఘనపరిమాణాలలో చర్య జరుపుతాయి ({gv}, ఒకే ఉష్ణోగ్రత, పీడనం వద్ద). అవగాడ్రో: సమాన ఘనపరిమాణాలలో సమాన సంఖ్యలో అణువులు ఉంటాయి, కాబట్టి ప్రామాణిక ఉష్ణోగ్రత-పీడనం వద్ద ఏ వాయువు 1 మోల్ అయినా 22.7 L ఆక్రమిస్తుంది: ఇక్కడి {f} {n} మోల్ {V} L ఆక్రమిస్తుంది.",
  "t7":"డాల్టన్ పరమాణు సిద్ధాంతం: పదార్థం పరమాణువులతో ఏర్పడింది; ఒక మూలకపు పరమాణువులు అన్నీ ఒకేలా ఉంటాయి; పరమాణువులు సరళ పూర్ణసంఖ్యా నిష్పత్తిలో కలిసి సమ్మేళనాలు ఏర్పడతాయి; చర్యలో పరమాణువులు కేవలం తిరిగి అమరుతాయి, సృష్టించబడవు, నశించవు. బోర్డుపై లెక్క అదే చూపిస్తుంది: {tally}.",
  "q5":"{m} g {e} ఆక్సిజన్‌తో రెండు సమ్మేళనాలు ఏర్పరుస్తుంది: {A}లో అది {a} g ఆక్సిజన్‌తో, {B}లో {b} g ఆక్సిజన్‌తో కలుస్తుంది. ఇది బహుళ అనుపాత నియమాన్ని పాటిస్తుందని చూపండి.",
  "s5a":"{e} స్థిర ద్రవ్యరాశి = {m} g · ఆక్సిజన్: {a} g, {b} g",
  "s5c":"సరళ పూర్ణసంఖ్యా నిష్పత్తి: బహుళ అనుపాత నియమం వర్తిస్తుంది",
  "q6":"{V} L హైడ్రోజన్ ఆక్సిజన్‌లో మండుతుంది: 2H₂ (g) + O₂ (g) → 2H₂O (g), అన్ని ఘనపరిమాణాలు ఒకే ఉష్ణోగ్రత, పీడనం వద్ద. ఎంత ఆక్సిజన్ వాడబడుతుంది, ఎంత ఆవిరి ఏర్పడుతుంది, ప్రామాణిక ఉష్ణోగ్రత-పీడనం వద్ద ఈ హైడ్రోజన్ ఎన్ని మోల్‌లు?",
  "s6a":"గే-లూసాక్: ఘనపరిమాణాలు గుణకాల నిష్పత్తిలో చర్య జరుపుతాయి, H₂ : O₂ : H₂O = 2 : 1 : 2",
  "a6":"O₂: {o} L, ఆవిరి: {w} L, H₂: {n} మోల్",
  "q7":"శుద్ధ {f}లో ఎప్పుడూ అవే మూలకాలు అదే ద్రవ్యరాశి నిష్పత్తిలో ఉంటాయి. {m} g {f}లో {e} ద్రవ్యరాశి ఎంత?",
  "s7a":"1 మోల్‌లో: {M} g {f}లో {x} g {e} ఉంటుంది (స్థిర నిష్పత్తి)",
  "s7c":"డాల్టన్: {f} ప్రతి యూనిట్‌లో అవే పరమాణువులు అదే పూర్ణసంఖ్యా నిష్పత్తిలో ఉంటాయి, కాబట్టి ద్రవ్యరాశి నిష్పత్తి స్థిరం",
  "q8":"ఉపాధ్యాయుడు {m} g Na⁠OH (M = 40 g/మోల్) ను {W} g నీటిలో కరిగిస్తారు. ద్రవ్యరాశి శాతం, మొలాలిటీ, మోల్ భిన్నం కనుగొనండి; ద్రావణం ఘనపరిమాణం సుమారు {W} mL, కాబట్టి మొలారిటీ కూడా కనుగొనండి.",
  "s8a":"n(Na⁠OH) = {m} ÷ 40 = {n} మోల్ · n(నీరు) = {W} ÷ 18 = {nw} మోల్",
  "s8b":"ద్రవ్యరాశి శాతం = ద్రావిత ద్రవ్యరాశి ÷ ద్రావణ ద్రవ్యరాశి × 100 = {p} %",
  "s8c":"మొలాలిటీ m = ద్రావిత మోల్‌లు ÷ ద్రావణి kg = {b} మోల్/kg",
  "s8d":"మోల్ భిన్నం x = n(ద్రావితం) ÷ (n(ద్రావితం) + n(నీరు)) = {x}",
  "s8e":"మొలారిటీ M = ద్రావిత మోల్‌లు ÷ ద్రావణ లీటర్లు ≈ {c} మోల్/L ({V} mL)",
  "a8":"{p} % · m = {b} మోల్/kg · x = {x} · M ≈ {c} మోల్/L",
  "name":"సమీకరణాల తుల్యత, స్టాయికియోమెట్రీ",
  "fsub":"పరమాణువులు కేవలం తిరిగి అమరుతాయి: రెండు వైపులా అవే పరమాణువులు, అదే ద్రవ్యరాశి",
  "idea":"తుల్య సమీకరణంలో రెండు వైపులా ప్రతి పరమాణువు సంఖ్య సమానం. దాని గుణకాలు మోల్ నిష్పత్తిని ఇస్తాయి, ముందుగా అయిపోయే క్రియాజనకం (పరిమిత కారకం) ఎంత ఉత్పన్నం ఏర్పడుతుందో నిర్ణయిస్తుంది.",
  "p.rx":"చర్య","p.mA":"మొదటి క్రియాజనకం ద్రవ్యరాశి","p.mB":"రెండవ క్రియాజనకం ద్రవ్యరాశి",
  "ex.gas":"🔥 గ్యాస్ పొయ్యి మంట (మీథేన్)","ex.rust":"🚲 ఇనుము తుప్పు పట్టడం","ex.soda":"🧪 వంట సోడా + వెనిగర్ (మూసిన, తెరిచిన)","ex.water":"🚀 రాకెట్: హైడ్రోజన్ + ఆక్సిజన్",
  "u.n":"మోల్","v.lim":"పరిమిత కారకం","v.exact":"ఏదీ కాదు (సరిగ్గా సరిపోయే పరిమాణాలు)","v.left":"మిగిలింది","v.total":"ముందు ద్రవ్యరాశి → తర్వాత ద్రవ్యరాశి",
  "t1":"{mA} g {fA}, {mB} g {fB}: {lim} ముందుగా అయిపోతుంది, {m} g {fP} ఏర్పడుతుంది.",
  "t1x":"{mA} g {fA}, {mB} g {fB} సరిగ్గా సరిపోతాయి: రెండూ పూర్తిగా వాడబడతాయి, {m} g {fP} ఏర్పడుతుంది.",
  "t2":"పరమాణువులను లెక్కించండి: {tally}. గుణకాలు {a} : {b} మోల్ నిష్పత్తి, ముందు ద్రవ్యరాశి = తర్వాత ద్రవ్యరాశి = {tot} g.",
  "t3":"అడగండి: {mA} g {fA} ని పూర్తిగా వాడడానికి ఎంత {fB} కావాలి? ({fA} = {nA} మోల్ → {need} g {fB})",
  "t4.gas":"గాలి తక్కువైతే మంట పసుపుగా మండి మసి, విషపూరిత కార్బన్ మోనాక్సైడ్ ఏర్పడతాయి: వంటగదికి గాలి ఆడాలి.",
  "t4.rust":"తుప్పు బరువు ఇనుము కంటే ఎక్కువ, ఎందుకంటే గాలిలోని ఆక్సిజన్ ఇనుముతో కలుస్తుంది.",
  "t4.soda":"తెరిచిన ఫ్లాస్కు నుండి CO₂ బయటకు పోతుంది, కాబట్టి త్రాసు రీడింగ్ {co2} g తగ్గుతుంది; మూసిన ఫ్లాస్కులో మారదు. ద్రవ్యరాశి నశించదు, బయటకు వెళ్తుంది.",
  "t4.water":"రాకెట్లు, ఇంధన ఘట బస్సులు ఈ చర్యను వాడతాయి: హైడ్రోజన్, ఆక్సిజన్ కలిసి నీటిని మాత్రమే ఏర్పరుస్తాయి.",
  "c.atoms":"పరమాణువులు:","c.lim":"పరిమిత: {f} (ముందుగా అయిపోతుంది)","c.exact":"సరిగ్గా సరిపోయాయి: ఏమీ మిగలదు","c.made":"ఏర్పడిన {f}: {m} g",
  "c.before":"ముందు: {m} g","c.after":"తర్వాత: {m} g","c.open":"తెరిచిన ఫ్లాస్కు: {m} g","c.escape":"CO₂ బయటకు: −{m} g","c.same":"మూసిన వ్యవస్థ: తర్వాతి ద్రవ్యరాశి ముందు ద్రవ్యరాశికి సమానం.",
  "q1":"బోర్డుపై: {mA} g {fA}, {mB} g {fB} తో చర్య జరుపుతుంది ({eq}). ఏ క్రియాజనకం ముందుగా అయిపోతుంది, ఎంత {fP} ఏర్పడుతుంది?",
  "s1a":"n({f}) = {m} ÷ {M} = {n} మోల్",
  "s1c":"గుణకాలతో భాగించండి: {fA} → {xa}, {fB} → {xb}. చిన్నది {lim}: అదే పరిమిత కారకం",
  "s1x":"గుణకాలతో భాగించండి: {fA} → {xa}, {fB} → {xb}. రెండూ సమానం: సరిగ్గా సరిపోయే పరిమాణాలు",
  "s1d":"m({f}) = {k} × {x} × {M} = {m} g",
  "a1":"{lim} ముందుగా అయిపోతుంది; {m} g {f} ఏర్పడుతుంది",
  "a1x":"రెండూ పూర్తిగా వాడబడతాయి; {m} g {f} ఏర్పడుతుంది",
  "q2":"ఒక గ్యాస్ పొయ్యి {m} g మీథేన్‌ను మండిస్తుంది (CH₄ + 2O₂ → CO₂ + 2H₂O). ఎంత ఆక్సిజన్ కావాలి, ఎంత CO₂ ఏర్పడుతుంది?",
  "s2b":"కావలసిన O₂ = 2 × n = {n} మోల్ → × 32 = {o} g",
  "s2c":"ఏర్పడిన CO₂ = n = {n} మోల్ → × 44 = {c} g",
  "a2":"O₂: {o} g, CO₂: {c} g",
  "q3":"{h} g హైడ్రోజన్, {o} g ఆక్సిజన్ చర్య జరుపుతాయి (2H₂ + O₂ → 2H₂O). ఏది ముందుగా అయిపోతుంది, ఎంత నీరు ఏర్పడుతుంది?",
  "q4":"ఉపాధ్యాయుని ప్రదర్శన: వెనిగర్, {m} g వంట సోడా ఉన్న ఫ్లాస్కు త్రాసుపై {W} g తూగుతుంది. నురుగు ఆగిన తర్వాత ఫ్లాస్కు మూసి ఉంటే, తెరిచి ఉంటే ఎంత తూగుతుంది?",
  "s4a":"{m} g ÷ 84 = {n} మోల్ సోడా → {n} మోల్ CO₂ = {c} g",
  "s4b":"మూసినది: ఏదీ బయటకు పోదు, కాబట్టి ద్రవ్యరాశి {W} g గానే ఉంటుంది",
  "s4c":"తెరిచినది: CO₂ బయటకు పోతుంది: {W} − {c} = {w} g",
  "a4":"మూసినది: {W} g; తెరిచినది: {w} g"
 },
 ta:{
  "sw.n0a":"மீத்தேன்","sw.n0b":"ஆக்சிஜன்","sw.n0p":"கார்பன் டைஆக்சைடு","sw.n1a":"இரும்பு","sw.n1b":"ஆக்சிஜன்","sw.n1p":"துரு (இரும்பு ஆக்சைடு)","sw.n2a":"சமையல் சோடா","sw.n2b":"வினிகர் (அசிட்டிக் அமிலம்)","sw.n2p":"கார்பன் டைஆக்சைடு வாயு","sw.n3a":"ஹைட்ரஜன்","sw.n3b":"ஆக்சிஜன்","sw.n3p":"நீர்","sw.pn00":"கார்பன் டைஆக்சைடு","sw.pn01":"நீர்","sw.pn10":"துரு","sw.pn20":"சோடியம் அசிட்டேட்","sw.pn21":"நீர்","sw.pn22":"கார்பன் டைஆக்சைடு வாயு","sw.pn30":"நீர்","sw.of":"{g} g {n}","sw.plus1":", கூடவே {o1}","sw.plus2":", கூடவே {o1}, {o2}","sw.ex0":"எரிவாயு அடுப்பில் {mA} g (கிராம்) மீத்தேன் வாயு காற்றிலுள்ள {mB} g ஆக்சிஜனுடன் எரிகிறது.","sw.ex1":"{mA} g (கிராம்) இரும்பு காற்றிலுள்ள {mB} g ஆக்சிஜனுடன் மெதுவாக வினைபுரிந்து துருப்பிடிக்கிறது.","sw.ex2":"ஒரு குடுவையில் {mA} g (கிராம்) சமையல் சோடா {mB} g வினிகர் அமிலத்துடன் கலக்கப்படுகிறது: நுரைத்துப் பொங்குகிறது.","sw.ex3":"ஒரு ராக்கெட் இயந்திரம் {mA} g (கிராம்) ஹைட்ரஜனை {mB} g ஆக்சிஜனுடன் எரிக்கிறது.","sw.atoms":"அணுக்கள் <b>மறுசீரமைக்கப்படுகின்றன</b> மட்டுமே, உருவாவதுமில்லை அழிவதுமில்லை; பொருட்கள் எப்போதும் ஒரு நிலையான <b>செய்முறைப்படி</b> வினைபுரிகின்றன.","sw.recipe":"செய்முறை: {rA} g {a} உடன் வினைபுரியச் சரியாக {rB} g {b} தேவை.","sw.need":"எனவே நம் {mA} g {a} உடன் வினைபுரிய {needB} g {b} தேவைப்படும்.","sw.exact":"நம்மிடம் சரியாக அவ்வளவே உள்ளது, எனவே இரண்டும் முழுதாகப் பயன்படுகின்றன, எதுவும் மீதமில்லை.","sw.limA":"நம்மிடம் {mB} g உள்ளது, அது அதிகம், எனவே {a} முதலில் தீர்கிறது (அதுவே <b>கட்டுப்படுத்தும்</b> வினைபொருள்), {leftB} g {b} மீதம் இருக்கிறது.","sw.limB":"நம்மிடம் {mB} g மட்டுமே உள்ளது, எனவே {b} முதலில் தீர்கிறது (அதுவே <b>கட்டுப்படுத்தும்</b> வினைபொருள்), {leftA} g {a} மீதம் இருக்கிறது.","sw.makes":"இதனால் <b>{m} g</b> {pr} உருவாகிறது{plus}. உள்ளே சென்ற நிறை: {mA} + {mB} = {tin} g, வெளியே வரும் நிறையும் (புதிய விளைபொருள்கள் + மீதம்) {tout} g.","sw.open":"திறந்த குடுவையில் வாயு வெளியேறுகிறது, எனவே தராசு {gas} g குறைகிறது. நிறை அழியவில்லை: அது வெளியே சென்றுவிட்டது.","sw.try":"முயன்று பாருங்கள்: ஒரு நிறையை மாற்றி, எந்த வினைபொருள் முதலில் தீர்கிறது எனப் பாருங்கள்.",
  "t5":"மாறா விகித விதி: {fP} எங்கிருந்து வந்தாலும் அதன் தனிமங்களின் நிறை விகிதம் எப்போதும் ஒன்றே, {c}. பெருக்கல் விகித விதி: இரு தனிமங்கள் இரு சேர்மங்களை (CO, CO₂) உருவாக்கும்போது, ஒன்றின் நிலையான நிறையுடன் சேரும் மற்றதன் நிறைகள் எளிய விகிதத்தில் (1 : 2) இருக்கும்.",
  "t6":"கே-லூசாக்: வாயுக்கள் எளிய முழு எண் பருமன்களில் வினைபுரிகின்றன ({gv}, ஒரே வெப்பநிலை, அழுத்தத்தில்). அவகாட்ரோ: சம பருமன்களில் சம எண்ணிக்கை மூலக்கூறுகள் உள்ளன, எனவே திட்ட வெப்ப-அழுத்தத்தில் எந்த வாயுவின் 1 மோலும் 22.7 L இடம் பிடிக்கும்: இங்குள்ள {f} {n} மோல் {V} L இடம் பிடிக்கிறது.",
  "t7":"டால்டனின் அணுக்கொள்கை: பொருள் அணுக்களால் ஆனது; ஒரு தனிமத்தின் அணுக்கள் எல்லாம் ஒன்றுபோல இருக்கும்; அணுக்கள் எளிய முழு எண் விகிதத்தில் சேர்ந்து சேர்மங்கள் உருவாகின்றன; வினையில் அணுக்கள் மறுசீரமைகின்றன, உருவாவதுமில்லை அழிவதுமில்லை. பலகையின் எண்ணிக்கை இதைக் காட்டுகிறது: {tally}.",
  "q5":"{m} g {e} ஆக்சிஜனுடன் இரண்டு சேர்மங்களை உருவாக்குகிறது: {A}இல் அது {a} g ஆக்சிஜனுடனும், {B}இல் {b} g ஆக்சிஜனுடனும் சேர்கிறது. இது பெருக்கல் விகித விதியைப் பின்பற்றுகிறது எனக் காட்டுக.",
  "s5a":"{e} இன் நிலையான நிறை = {m} g · ஆக்சிஜன்: {a} g, {b} g",
  "s5c":"எளிய முழு எண் விகிதம்: பெருக்கல் விகித விதி பொருந்துகிறது",
  "q6":"{V} L ஹைட்ரஜன் ஆக்சிஜனில் எரிகிறது: 2H₂ (g) + O₂ (g) → 2H₂O (g), எல்லாப் பருமன்களும் ஒரே வெப்பநிலை, அழுத்தத்தில். எவ்வளவு ஆக்சிஜன் செலவாகும், எவ்வளவு நீராவி உருவாகும், திட்ட வெப்ப-அழுத்தத்தில் இந்த ஹைட்ரஜன் எத்தனை மோல்?",
  "s6a":"கே-லூசாக்: பருமன்கள் குணகங்களின் விகிதத்தில் வினைபுரிகின்றன, H₂ : O₂ : H₂O = 2 : 1 : 2",
  "a6":"O₂: {o} L, நீராவி: {w} L, H₂: {n} மோல்",
  "q7":"தூய {f} இல் எப்போதும் அதே தனிமங்கள் அதே நிறை விகிதத்தில் இருக்கும். {m} g {f} இல் {e} இன் நிறை எவ்வளவு?",
  "s7a":"1 மோலில்: {M} g {f} இல் {x} g {e} உள்ளது (மாறா விகிதம்)",
  "s7c":"டால்டன்: {f} இன் ஒவ்வொரு அலகிலும் அதே அணுக்கள் அதே முழு எண் விகிதத்தில் உள்ளன, எனவே நிறை விகிதம் மாறாது",
  "q8":"ஆசிரியர் {m} g Na⁠OH (M = 40 g/மோல்) ஐ {W} g நீரில் கரைக்கிறார். நிறை சதவீதம், மோலாலிட்டி, மோல் பின்னம் காண்க; கரைசலின் பருமன் சுமார் {W} mL, எனவே மோலாரிட்டியும் காண்க.",
  "s8a":"n(Na⁠OH) = {m} ÷ 40 = {n} மோல் · n(நீர்) = {W} ÷ 18 = {nw} மோல்",
  "s8b":"நிறை சதவீதம் = கரைபொருள் நிறை ÷ கரைசல் நிறை × 100 = {p} %",
  "s8c":"மோலாலிட்டி m = கரைபொருள் மோல் ÷ கரைப்பான் kg = {b} மோல்/kg",
  "s8d":"மோல் பின்னம் x = n(கரைபொருள்) ÷ (n(கரைபொருள்) + n(நீர்)) = {x}",
  "s8e":"மோலாரிட்டி M = கரைபொருள் மோல் ÷ கரைசல் லிட்டர் ≈ {c} மோல்/L ({V} mL)",
  "a8":"{p} % · m = {b} மோல்/kg · x = {x} · M ≈ {c} மோல்/L",
  "name":"சமன்பாடுகளைச் சமன்செய்தல், வேதி விகிதாச்சாரம்",
  "fsub":"அணுக்கள் மறுசீரமைகின்றன மட்டுமே: இரு பக்கமும் அதே அணுக்கள், அதே நிறை",
  "idea":"சமன்செய்யப்பட்ட சமன்பாட்டில் இரு பக்கமும் ஒவ்வொரு அணுவின் எண்ணிக்கையும் சமம். அதன் கெழுக்கள் மோல் விகிதத்தைத் தரும்; முதலில் தீர்ந்துபோகும் வினைபடுபொருள் (கட்டுப்படுத்தும் வினைப்பொருள்) எவ்வளவு விளைபொருள் உருவாகும் என்பதைத் தீர்மானிக்கிறது.",
  "p.rx":"வினை","p.mA":"முதல் வினைபடுபொருளின் நிறை","p.mB":"இரண்டாம் வினைபடுபொருளின் நிறை",
  "ex.gas":"🔥 எரிவாயு அடுப்பின் சுடர் (மீத்தேன்)","ex.rust":"🚲 இரும்பு துருப்பிடித்தல்","ex.soda":"🧪 சமையல் சோடா + வினிகர் (மூடிய, திறந்த)","ex.water":"🚀 ராக்கெட்: ஹைட்ரஜன் + ஆக்சிஜன்",
  "u.n":"மோல்","v.lim":"கட்டுப்படுத்தும் வினைப்பொருள்","v.exact":"எதுவுமில்லை (சரியான அளவுகள்)","v.left":"மீதம்","v.total":"முன் நிறை → பின் நிறை",
  "t1":"{mA} g {fA}, {mB} g {fB}: {lim} முதலில் தீர்ந்துபோகிறது, {m} g {fP} உருவாகிறது.",
  "t1x":"{mA} g {fA}, {mB} g {fB} சரியான அளவுகள்: இரண்டும் முழுவதும் செலவாகின்றன, {m} g {fP} உருவாகிறது.",
  "t2":"அணுக்களை எண்ணுங்கள்: {tally}. கெழுக்கள் {a} : {b} மோல் விகிதம்; முன் நிறை = பின் நிறை = {tot} g.",
  "t3":"கேளுங்கள்: {mA} g {fA} முழுவதையும் செலவழிக்க எவ்வளவு {fB} வேண்டும்? ({fA} = {nA} மோல் → {need} g {fB})",
  "t4.gas":"காற்று குறைவாக இருந்தால் சுடர் மஞ்சளாக எரிந்து கரியும் நச்சு கார்பன் மோனாக்சைடும் உருவாகும்: சமையலறைக்குக் காற்றோட்டம் தேவை.",
  "t4.rust":"துருவின் நிறை இரும்பைவிட அதிகம், ஏனெனில் காற்றிலுள்ள ஆக்சிஜன் இரும்புடன் சேர்கிறது.",
  "t4.soda":"திறந்த குடுவையிலிருந்து CO₂ வெளியேறுவதால் தராசு அளவீடு {co2} g குறைகிறது; மூடிய குடுவையில் மாறாது. நிறை அழிவதில்லை, வெளியேறுகிறது.",
  "t4.water":"ராக்கெட்டுகளும் எரிபொருள் மின்கலப் பேருந்துகளும் இந்த வினையைப் பயன்படுத்துகின்றன: ஹைட்ரஜனும் ஆக்சிஜனும் நீரை மட்டுமே தருகின்றன.",
  "c.atoms":"அணுக்கள்:","c.lim":"கட்டுப்படுத்துவது: {f} (முதலில் தீரும்)","c.exact":"சரியான அளவுகள்: எதுவும் மீதமில்லை","c.made":"உருவான {f}: {m} g",
  "c.before":"முன்: {m} g","c.after":"பின்: {m} g","c.open":"திறந்த குடுவை: {m} g","c.escape":"CO₂ வெளியேறுகிறது: −{m} g","c.same":"மூடிய அமைப்பு: பின் நிறை முன் நிறைக்குச் சமம்.",
  "q1":"பலகையில்: {mA} g {fA}, {mB} g {fB} உடன் வினைபுரிகிறது ({eq}). எந்த வினைபடுபொருள் முதலில் தீரும், எவ்வளவு {fP} உருவாகும்?",
  "s1a":"n({f}) = {m} ÷ {M} = {n} மோல்",
  "s1c":"கெழுக்களால் வகுக்கவும்: {fA} → {xa}, {fB} → {xb}. சிறியது {lim}: அதுவே கட்டுப்படுத்தும் வினைப்பொருள்",
  "s1x":"கெழுக்களால் வகுக்கவும்: {fA} → {xa}, {fB} → {xb}. இரண்டும் சமம்: சரியான அளவுகள்",
  "s1d":"m({f}) = {k} × {x} × {M} = {m} g",
  "a1":"{lim} முதலில் தீர்கிறது; {m} g {f} உருவாகிறது",
  "a1x":"இரண்டும் முழுவதும் செலவாகின்றன; {m} g {f} உருவாகிறது",
  "q2":"ஓர் எரிவாயு அடுப்பு {m} g மீத்தேனை எரிக்கிறது (CH₄ + 2O₂ → CO₂ + 2H₂O). எவ்வளவு ஆக்சிஜன் தேவை, எவ்வளவு CO₂ உருவாகும்?",
  "s2b":"தேவையான O₂ = 2 × n = {n} மோல் → × 32 = {o} g",
  "s2c":"உருவான CO₂ = n = {n} மோல் → × 44 = {c} g",
  "a2":"O₂: {o} g, CO₂: {c} g",
  "q3":"{h} g ஹைட்ரஜனும் {o} g ஆக்சிஜனும் வினைபுரிகின்றன (2H₂ + O₂ → 2H₂O). எது முதலில் தீரும், எவ்வளவு நீர் உருவாகும்?",
  "q4":"ஆசிரியரின் செய்முறை விளக்கம்: வினிகரும் {m} g சமையல் சோடாவும் உள்ள குடுவை தராசில் {W} g. நுரை நின்றபின் குடுவை மூடியிருந்தால், திறந்திருந்தால் எவ்வளவு எடை?",
  "s4a":"{m} g ÷ 84 = {n} மோல் சோடா → {n} மோல் CO₂ = {c} g",
  "s4b":"மூடியது: எதுவும் வெளியேறாது, எனவே நிறை {W} g ஆகவே இருக்கும்",
  "s4c":"திறந்தது: CO₂ வெளியேறுகிறது: {W} − {c} = {w} g",
  "a4":"மூடியது: {W} g; திறந்தது: {w} g"
 },
 kn:{
  "sw.n0a":"ಮೀಥೇನ್","sw.n0b":"ಆಮ್ಲಜನಕ","sw.n0p":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","sw.n1a":"ಕಬ್ಬಿಣ","sw.n1b":"ಆಮ್ಲಜನಕ","sw.n1p":"ತುಕ್ಕು (ಕಬ್ಬಿಣದ ಆಕ್ಸೈಡ್)","sw.n2a":"ಅಡುಗೆ ಸೋಡಾ","sw.n2b":"ವಿನೆಗರ್ (ಅಸಿಟಿಕ್ ಆಮ್ಲ)","sw.n2p":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲ","sw.n3a":"ಹೈಡ್ರೋಜನ್","sw.n3b":"ಆಮ್ಲಜನಕ","sw.n3p":"ನೀರು","sw.pn00":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್","sw.pn01":"ನೀರು","sw.pn10":"ತುಕ್ಕು","sw.pn20":"ಸೋಡಿಯಂ ಅಸಿಟೇಟ್","sw.pn21":"ನೀರು","sw.pn22":"ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್ ಅನಿಲ","sw.pn30":"ನೀರು","sw.of":"{g} g {n}","sw.plus1":", ಜೊತೆಗೆ {o1}","sw.plus2":", ಜೊತೆಗೆ {o1} ಮತ್ತು {o2}","sw.ex0":"ಗ್ಯಾಸ್ ಒಲೆಯ ಮೇಲೆ {mA} g (ಗ್ರಾಂ) ಮೀಥೇನ್ ಅನಿಲ ಗಾಳಿಯ {mB} g ಆಮ್ಲಜನಕದೊಂದಿಗೆ ಉರಿಯುತ್ತದೆ.","sw.ex1":"{mA} g (ಗ್ರಾಂ) ಕಬ್ಬಿಣ ಗಾಳಿಯ {mB} g ಆಮ್ಲಜನಕದೊಂದಿಗೆ ನಿಧಾನವಾಗಿ ವರ್ತಿಸಿ ತುಕ್ಕು ಹಿಡಿಯುತ್ತದೆ.","sw.ex2":"ಒಂದು ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ {mA} g (ಗ್ರಾಂ) ಅಡುಗೆ ಸೋಡಾವನ್ನು {mB} g ವಿನೆಗರ್ ಆಮ್ಲದೊಂದಿಗೆ ಬೆರೆಸಲಾಗುತ್ತದೆ: ನೊರೆ ಉಕ್ಕುತ್ತದೆ.","sw.ex3":"ಒಂದು ರಾಕೆಟ್ ಎಂಜಿನ್ {mA} g (ಗ್ರಾಂ) ಹೈಡ್ರೋಜನ್ ಅನ್ನು {mB} g ಆಮ್ಲಜನಕದೊಂದಿಗೆ ಉರಿಸುತ್ತದೆ.","sw.atoms":"ಪರಮಾಣುಗಳು ಕೇವಲ <b>ಮರುಜೋಡಣೆ</b>ಯಾಗುತ್ತವೆ, ಹೊಸದಾಗಿ ಹುಟ್ಟುವುದೂ ಇಲ್ಲ ಕಳೆದುಹೋಗುವುದೂ ಇಲ್ಲ; ವಸ್ತುಗಳು ಯಾವಾಗಲೂ ನಿಗದಿತ <b>ಪಾಕವಿಧಾನ</b>ದಂತೆ ವರ್ತಿಸುತ್ತವೆ.","sw.recipe":"ಪಾಕವಿಧಾನ: {rA} g {a} ಗೆ ಸರಿಯಾಗಿ {rB} g {b} ಬೇಕು.","sw.need":"ಆದ್ದರಿಂದ ನಮ್ಮ {mA} g {a} ಗೆ {needB} g {b} ಬೇಕಾಗುತ್ತದೆ.","sw.exact":"ನಮ್ಮ ಬಳಿ ಸರಿಯಾಗಿ ಅಷ್ಟೇ ಇದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಪೂರ್ತಿ ಬಳಕೆಯಾಗುತ್ತವೆ, ಏನೂ ಉಳಿಯುವುದಿಲ್ಲ.","sw.limA":"ನಮ್ಮ ಬಳಿ {mB} g ಇದೆ, ಅದು ಹೆಚ್ಚು, ಆದ್ದರಿಂದ {a} ಮೊದಲು ಮುಗಿಯುತ್ತದೆ (ಅದೇ <b>ಮಿತಿ</b> ಕಾರಕ) ಮತ್ತು {leftB} g {b} ಉಳಿಯುತ್ತದೆ.","sw.limB":"ನಮ್ಮ ಬಳಿ {mB} g ಮಾತ್ರ ಇದೆ, ಆದ್ದರಿಂದ {b} ಮೊದಲು ಮುಗಿಯುತ್ತದೆ (ಅದೇ <b>ಮಿತಿ</b> ಕಾರಕ) ಮತ್ತು {leftA} g {a} ಉಳಿಯುತ್ತದೆ.","sw.makes":"ಇದರಿಂದ <b>{m} g</b> {pr} ಉಂಟಾಗುತ್ತದೆ{plus}. ಒಳಗೆ ಹೋದ ರಾಶಿ: {mA} + {mB} = {tin} g, ಹೊರಬರುವ ರಾಶಿಯೂ (ಹೊಸ ಉತ್ಪನ್ನಗಳು + ಉಳಿದದ್ದು) {tout} g.","sw.open":"ತೆರೆದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಅನಿಲ ಹೊರಹೋಗುತ್ತದೆ, ಆದ್ದರಿಂದ ತಕ್ಕಡಿ {gas} g ಇಳಿಯುತ್ತದೆ. ರಾಶಿ ಕಳೆದುಹೋಗಿಲ್ಲ: ಅದು ಹೊರಗೆ ಹೋಗಿದೆ ಅಷ್ಟೇ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ರಾಶಿಯನ್ನು ಬದಲಿಸಿ ಯಾವ ಕ್ರಿಯಾಕಾರಕ ಮೊದಲು ಮುಗಿಯುತ್ತದೆ ಎಂದು ನೋಡಿ.",
  "t5":"ಸ್ಥಿರ ಅನುಪಾತ ನಿಯಮ: {fP} ಎಲ್ಲಿಂದ ಬಂದರೂ ಅದರ ಧಾತುಗಳ ರಾಶಿ ಅನುಪಾತ ಯಾವಾಗಲೂ ಒಂದೇ, {c}. ಗುಣಿತ ಅನುಪಾತ ನಿಯಮ: ಎರಡು ಧಾತುಗಳು ಎರಡು ಸಂಯುಕ್ತಗಳನ್ನು (CO, CO₂) ಮಾಡಿದಾಗ, ಒಂದರ ಸ್ಥಿರ ರಾಶಿಯೊಂದಿಗೆ ಸೇರುವ ಇನ್ನೊಂದರ ರಾಶಿಗಳು ಸರಳ ಅನುಪಾತದಲ್ಲಿರುತ್ತವೆ (1 : 2).",
  "t6":"ಗೇ-ಲೂಸಾಕ್: ಅನಿಲಗಳು ಸರಳ ಪೂರ್ಣಾಂಕ ಗಾತ್ರಗಳಲ್ಲಿ ವರ್ತಿಸುತ್ತವೆ ({gv}, ಒಂದೇ ತಾಪ ಮತ್ತು ಒತ್ತಡದಲ್ಲಿ). ಅವೊಗಾಡ್ರೊ: ಸಮಾನ ಗಾತ್ರಗಳಲ್ಲಿ ಸಮಾನ ಸಂಖ್ಯೆಯ ಅಣುಗಳಿರುತ್ತವೆ, ಆದ್ದರಿಂದ ಪ್ರಮಾಣಿತ ತಾಪ-ಒತ್ತಡದಲ್ಲಿ ಯಾವುದೇ ಅನಿಲದ 1 ಮೋಲ್ 22.7 L ಆಕ್ರಮಿಸುತ್ತದೆ: ಇಲ್ಲಿನ {f} {n} ಮೋಲ್ {V} L ಆಕ್ರಮಿಸುತ್ತದೆ.",
  "t7":"ಡಾಲ್ಟನ್‌ನ ಪರಮಾಣು ಸಿದ್ಧಾಂತ: ದ್ರವ್ಯ ಪರಮಾಣುಗಳಿಂದ ಆಗಿದೆ; ಒಂದು ಧಾತುವಿನ ಪರಮಾಣುಗಳು ಒಂದೇ ತರಹ; ಪರಮಾಣುಗಳು ಸರಳ ಪೂರ್ಣಾಂಕ ಅನುಪಾತದಲ್ಲಿ ಸೇರಿ ಸಂಯುಕ್ತಗಳಾಗುತ್ತವೆ; ಕ್ರಿಯೆಯಲ್ಲಿ ಪರಮಾಣುಗಳು ಮರುಜೋಡಣೆಯಾಗುತ್ತವೆ, ಹುಟ್ಟುವುದೂ ಇಲ್ಲ ನಾಶವಾಗುವುದೂ ಇಲ್ಲ. ಫಲಕದ ಎಣಿಕೆ ಇದನ್ನೇ ತೋರಿಸುತ್ತದೆ: {tally}.",
  "q5":"{m} g {e} ಆಕ್ಸಿಜನ್‌ನೊಂದಿಗೆ ಎರಡು ಸಂಯುಕ್ತಗಳನ್ನು ಮಾಡುತ್ತದೆ: {A} ಯಲ್ಲಿ ಅದು {a} g ಆಕ್ಸಿಜನ್‌ನೊಂದಿಗೆ, {B} ಯಲ್ಲಿ {b} g ಆಕ್ಸಿಜನ್‌ನೊಂದಿಗೆ ಸೇರುತ್ತದೆ. ಇದು ಗುಣಿತ ಅನುಪಾತ ನಿಯಮವನ್ನು ಪಾಲಿಸುತ್ತದೆ ಎಂದು ತೋರಿಸಿ.",
  "s5a":"{e} ಸ್ಥಿರ ರಾಶಿ = {m} g · ಆಕ್ಸಿಜನ್: {a} g ಮತ್ತು {b} g",
  "s5c":"ಸರಳ ಪೂರ್ಣಾಂಕ ಅನುಪಾತ: ಗುಣಿತ ಅನುಪಾತ ನಿಯಮ ಅನ್ವಯಿಸುತ್ತದೆ",
  "q6":"{V} L ಹೈಡ್ರೋಜನ್ ಆಕ್ಸಿಜನ್‌ನಲ್ಲಿ ಉರಿಯುತ್ತದೆ: 2H₂ (g) + O₂ (g) → 2H₂O (g), ಎಲ್ಲ ಗಾತ್ರಗಳು ಒಂದೇ ತಾಪ ಮತ್ತು ಒತ್ತಡದಲ್ಲಿ. ಎಷ್ಟು ಆಕ್ಸಿಜನ್ ಬಳಕೆಯಾಗುತ್ತದೆ, ಎಷ್ಟು ಆವಿ ಉಂಟಾಗುತ್ತದೆ, ಪ್ರಮಾಣಿತ ತಾಪ-ಒತ್ತಡದಲ್ಲಿ ಈ ಹೈಡ್ರೋಜನ್ ಎಷ್ಟು ಮೋಲ್?",
  "s6a":"ಗೇ-ಲೂಸಾಕ್: ಗಾತ್ರಗಳು ಗುಣಾಂಕಗಳ ಅನುಪಾತದಲ್ಲಿ ವರ್ತಿಸುತ್ತವೆ, H₂ : O₂ : H₂O = 2 : 1 : 2",
  "a6":"O₂: {o} L, ಆವಿ: {w} L, H₂: {n} ಮೋಲ್",
  "q7":"ಶುದ್ಧ {f} ನಲ್ಲಿ ಯಾವಾಗಲೂ ಅದೇ ಧಾತುಗಳು ಅದೇ ರಾಶಿ ಅನುಪಾತದಲ್ಲಿರುತ್ತವೆ. {m} g {f} ನಲ್ಲಿ {e} ರಾಶಿ ಎಷ್ಟು?",
  "s7a":"1 ಮೋಲ್‌ನಲ್ಲಿ: {M} g {f} ನಲ್ಲಿ {x} g {e} ಇರುತ್ತದೆ (ಸ್ಥಿರ ಅನುಪಾತ)",
  "s7c":"ಡಾಲ್ಟನ್: {f} ನ ಪ್ರತಿ ಘಟಕದಲ್ಲಿ ಅದೇ ಪರಮಾಣುಗಳು ಅದೇ ಪೂರ್ಣಾಂಕ ಅನುಪಾತದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ರಾಶಿ ಅನುಪಾತ ಸ್ಥಿರ",
  "q8":"ಶಿಕ್ಷಕರು {m} g Na⁠OH (M = 40 g/ಮೋಲ್) ಅನ್ನು {W} g ನೀರಿನಲ್ಲಿ ಕರಗಿಸುತ್ತಾರೆ. ರಾಶಿ ಶೇಕಡಾ, ಮೋಲಾಲಿಟಿ, ಮೋಲ್ ಭಿನ್ನರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ; ದ್ರಾವಣದ ಗಾತ್ರ ಸುಮಾರು {W} mL, ಆದ್ದರಿಂದ ಮೋಲಾರಿಟಿಯನ್ನೂ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s8a":"n(Na⁠OH) = {m} ÷ 40 = {n} ಮೋಲ್ · n(ನೀರು) = {W} ÷ 18 = {nw} ಮೋಲ್",
  "s8b":"ರಾಶಿ ಶೇಕಡಾ = ದ್ರಾವ್ಯದ ರಾಶಿ ÷ ದ್ರಾವಣದ ರಾಶಿ × 100 = {p} %",
  "s8c":"ಮೋಲಾಲಿಟಿ m = ದ್ರಾವ್ಯದ ಮೋಲ್ ÷ ದ್ರಾವಕದ kg = {b} ಮೋಲ್/kg",
  "s8d":"ಮೋಲ್ ಭಿನ್ನರಾಶಿ x = n(ದ್ರಾವ್ಯ) ÷ (n(ದ್ರಾವ್ಯ) + n(ನೀರು)) = {x}",
  "s8e":"ಮೋಲಾರಿಟಿ M = ದ್ರಾವ್ಯದ ಮೋಲ್ ÷ ದ್ರಾವಣದ ಲೀಟರ್ ≈ {c} ಮೋಲ್/L ({V} mL)",
  "a8":"{p} % · m = {b} ಮೋಲ್/kg · x = {x} · M ≈ {c} ಮೋಲ್/L",
  "name":"ಸಮೀಕರಣಗಳ ಸಮತೋಲನ ಮತ್ತು ಸ್ಟಾಯಿಕಿಯೋಮೆಟ್ರಿ",
  "fsub":"ಪರಮಾಣುಗಳು ಮರುಜೋಡಣೆಯಾಗುತ್ತವೆ ಅಷ್ಟೇ: ಎರಡೂ ಕಡೆ ಅದೇ ಪರಮಾಣುಗಳು, ಅದೇ ರಾಶಿ",
  "idea":"ಸಮತೋಲಿತ ಸಮೀಕರಣದಲ್ಲಿ ಎರಡೂ ಕಡೆ ಪ್ರತಿ ಪರಮಾಣುವಿನ ಸಂಖ್ಯೆ ಸಮ. ಅದರ ಗುಣಾಂಕಗಳು ಮೋಲ್ ಅನುಪಾತ ನೀಡುತ್ತವೆ; ಮೊದಲು ಮುಗಿಯುವ ಪ್ರತಿವರ್ತಕ (ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ) ಎಷ್ಟು ಉತ್ಪನ್ನ ಆಗುತ್ತದೆ ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ.",
  "p.rx":"ಕ್ರಿಯೆ","p.mA":"ಮೊದಲ ಪ್ರತಿವರ್ತಕದ ರಾಶಿ","p.mB":"ಎರಡನೇ ಪ್ರತಿವರ್ತಕದ ರಾಶಿ",
  "ex.gas":"🔥 ಗ್ಯಾಸ್ ಒಲೆಯ ಜ್ವಾಲೆ (ಮೀಥೇನ್)","ex.rust":"🚲 ಕಬ್ಬಿಣ ತುಕ್ಕು ಹಿಡಿಯುವುದು","ex.soda":"🧪 ಅಡುಗೆ ಸೋಡಾ + ವಿನೆಗರ್ (ಮುಚ್ಚಿದ, ತೆರೆದ)","ex.water":"🚀 ರಾಕೆಟ್: ಹೈಡ್ರೋಜನ್ + ಆಮ್ಲಜನಕ",
  "u.n":"ಮೋಲ್","v.lim":"ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ","v.exact":"ಯಾವುದೂ ಇಲ್ಲ (ಸರಿಯಾದ ಪ್ರಮಾಣಗಳು)","v.left":"ಉಳಿದದ್ದು","v.total":"ಮೊದಲ ರಾಶಿ → ನಂತರದ ರಾಶಿ",
  "t1":"{mA} g {fA} ಮತ್ತು {mB} g {fB}: {lim} ಮೊದಲು ಮುಗಿಯುತ್ತದೆ, {m} g {fP} ಉಂಟಾಗುತ್ತದೆ.",
  "t1x":"{mA} g {fA} ಮತ್ತು {mB} g {fB} ಸರಿಯಾದ ಪ್ರಮಾಣಗಳು: ಎರಡೂ ಪೂರ್ತಿ ಬಳಕೆಯಾಗುತ್ತವೆ, {m} g {fP} ಉಂಟಾಗುತ್ತದೆ.",
  "t2":"ಪರಮಾಣುಗಳನ್ನು ಎಣಿಸಿ: {tally}. ಗುಣಾಂಕಗಳು {a} : {b} ಮೋಲ್ ಅನುಪಾತ; ಮೊದಲ ರಾಶಿ = ನಂತರದ ರಾಶಿ = {tot} g.",
  "t3":"ಕೇಳಿ: {mA} g {fA} ಅನ್ನು ಪೂರ್ತಿ ಬಳಸಲು ಎಷ್ಟು {fB} ಬೇಕು? ({fA} = {nA} ಮೋಲ್ → {need} g {fB})",
  "t4.gas":"ಗಾಳಿ ಕಡಿಮೆ ಇದ್ದರೆ ಜ್ವಾಲೆ ಹಳದಿಯಾಗಿ ಉರಿದು ಮಸಿ ಮತ್ತು ವಿಷಕಾರಿ ಕಾರ್ಬನ್ ಮಾನಾಕ್ಸೈಡ್ ಉಂಟಾಗುತ್ತದೆ: ಅಡುಗೆಮನೆಗೆ ಗಾಳಿ ಬೇಕು.",
  "t4.rust":"ತುಕ್ಕಿನ ರಾಶಿ ಕಬ್ಬಿಣಕ್ಕಿಂತ ಹೆಚ್ಚು, ಏಕೆಂದರೆ ಗಾಳಿಯ ಆಮ್ಲಜನಕ ಕಬ್ಬಿಣದೊಂದಿಗೆ ಸೇರುತ್ತದೆ.",
  "t4.soda":"ತೆರೆದ ಫ್ಲಾಸ್ಕ್‌ನಿಂದ CO₂ ಹೊರಹೋಗುವುದರಿಂದ ತಕ್ಕಡಿಯ ಓದು {co2} g ಕಡಿಮೆಯಾಗುತ್ತದೆ; ಮುಚ್ಚಿದ ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಬದಲಾಗದು. ರಾಶಿ ನಾಶವಾಗುವುದಿಲ್ಲ, ಹೊರಹೋಗುತ್ತದೆ.",
  "t4.water":"ರಾಕೆಟ್‌ಗಳು ಮತ್ತು ಇಂಧನ ಕೋಶದ ಬಸ್‌ಗಳು ಈ ಕ್ರಿಯೆ ಬಳಸುತ್ತವೆ: ಹೈಡ್ರೋಜನ್ ಮತ್ತು ಆಮ್ಲಜನಕ ನೀರನ್ನು ಮಾತ್ರ ಕೊಡುತ್ತವೆ.",
  "c.atoms":"ಪರಮಾಣುಗಳು:","c.lim":"ಮಿತಿ: {f} (ಮೊದಲು ಮುಗಿಯುತ್ತದೆ)","c.exact":"ಸರಿಯಾದ ಪ್ರಮಾಣಗಳು: ಏನೂ ಉಳಿಯದು","c.made":"ಉಂಟಾದ {f}: {m} g",
  "c.before":"ಮೊದಲು: {m} g","c.after":"ನಂತರ: {m} g","c.open":"ತೆರೆದ ಫ್ಲಾಸ್ಕ್: {m} g","c.escape":"CO₂ ಹೊರಹೋಗುತ್ತದೆ: −{m} g","c.same":"ಮುಚ್ಚಿದ ವ್ಯವಸ್ಥೆ: ನಂತರದ ರಾಶಿ ಮೊದಲ ರಾಶಿಗೆ ಸಮ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {mA} g {fA}, {mB} g {fB} ಜೊತೆ ಕ್ರಿಯೆ ನಡೆಸುತ್ತದೆ ({eq}). ಯಾವ ಪ್ರತಿವರ್ತಕ ಮೊದಲು ಮುಗಿಯುತ್ತದೆ, ಎಷ್ಟು {fP} ಉಂಟಾಗುತ್ತದೆ?",
  "s1a":"n({f}) = {m} ÷ {M} = {n} ಮೋಲ್",
  "s1c":"ಗುಣಾಂಕಗಳಿಂದ ಭಾಗಿಸಿ: {fA} → {xa}, {fB} → {xb}. ಚಿಕ್ಕದು {lim}: ಅದೇ ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ",
  "s1x":"ಗುಣಾಂಕಗಳಿಂದ ಭಾಗಿಸಿ: {fA} → {xa}, {fB} → {xb}. ಎರಡೂ ಸಮ: ಸರಿಯಾದ ಪ್ರಮಾಣಗಳು",
  "s1d":"m({f}) = {k} × {x} × {M} = {m} g",
  "a1":"{lim} ಮೊದಲು ಮುಗಿಯುತ್ತದೆ; {m} g {f} ಉಂಟಾಗುತ್ತದೆ",
  "a1x":"ಎರಡೂ ಪೂರ್ತಿ ಬಳಕೆಯಾಗುತ್ತವೆ; {m} g {f} ಉಂಟಾಗುತ್ತದೆ",
  "q2":"ಒಂದು ಗ್ಯಾಸ್ ಒಲೆ {m} g ಮೀಥೇನ್ ಉರಿಸುತ್ತದೆ (CH₄ + 2O₂ → CO₂ + 2H₂O). ಎಷ್ಟು ಆಮ್ಲಜನಕ ಬೇಕು, ಎಷ್ಟು CO₂ ಉಂಟಾಗುತ್ತದೆ?",
  "s2b":"ಬೇಕಾದ O₂ = 2 × n = {n} ಮೋಲ್ → × 32 = {o} g",
  "s2c":"ಉಂಟಾದ CO₂ = n = {n} ಮೋಲ್ → × 44 = {c} g",
  "a2":"O₂: {o} g, CO₂: {c} g",
  "q3":"{h} g ಹೈಡ್ರೋಜನ್ ಮತ್ತು {o} g ಆಮ್ಲಜನಕ ಕ್ರಿಯೆ ನಡೆಸುತ್ತವೆ (2H₂ + O₂ → 2H₂O). ಯಾವುದು ಮೊದಲು ಮುಗಿಯುತ್ತದೆ, ಎಷ್ಟು ನೀರು ಉಂಟಾಗುತ್ತದೆ?",
  "q4":"ಶಿಕ್ಷಕರ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ: ವಿನೆಗರ್ ಮತ್ತು {m} g ಅಡುಗೆ ಸೋಡಾ ಇರುವ ಫ್ಲಾಸ್ಕ್ ತಕ್ಕಡಿಯಲ್ಲಿ {W} g ತೂಗುತ್ತದೆ. ನೊರೆ ನಿಂತ ನಂತರ ಫ್ಲಾಸ್ಕ್ ಮುಚ್ಚಿದ್ದರೆ, ತೆರೆದಿದ್ದರೆ ಎಷ್ಟು ತೂಗುತ್ತದೆ?",
  "s4a":"{m} g ÷ 84 = {n} ಮೋಲ್ ಸೋಡಾ → {n} ಮೋಲ್ CO₂ = {c} g",
  "s4b":"ಮುಚ್ಚಿದ್ದು: ಏನೂ ಹೊರಹೋಗದು, ಆದ್ದರಿಂದ ರಾಶಿ {W} g ಆಗಿಯೇ ಇರುತ್ತದೆ",
  "s4c":"ತೆರೆದದ್ದು: CO₂ ಹೊರಹೋಗುತ್ತದೆ: {W} − {c} = {w} g",
  "a4":"ಮುಚ್ಚಿದ್ದು: {W} g; ತೆರೆದದ್ದು: {w} g"
 }
},
kw:{
  en:{law:["law of definite proportions","law of multiple proportions","gay-lussac","dalton's atomic theory","dalton atomic theory","laws of chemical combination","stoichiometry","balanced equation","balancing","balance the equation","limiting reagent","limiting reactant","conservation of mass","in excess"],
    ex:{gas:["methane","cooking gas","natural gas","gas stove","stove","ch4"],rust:["rust","rusting","iron oxide"],soda:["baking soda","vinegar","bicarbonate","sealed flask","open flask"],water:["hydrogen","rocket","fuel cell"]},
    param:{mA:["first"],mB:["second"]},
    gram:["gram"]},
  es:{law:["proporciones definidas","proporciones múltiples","gay-lussac","teoría atómica de dalton","leyes de la combinación química","estequiometr","ecuación balanceada","balancear","reactivo limitante","conservación de la masa","en exceso"],
    ex:{gas:["metano","gas de cocina","gas natural","estufa"],rust:["óxido de hierro","se oxida","oxidación del hierro","herrumbre"],soda:["bicarbonato","vinagre","matraz"],water:["hidrógeno","cohete","pila de combustible"]},
    param:{},gram:["gramo"]},
  hi:{law:["स्थिर अनुपात","गुणित अनुपात","गे-लुसैक","डाल्टन का परमाणु सिद्धांत","रासायनिक संयोजन के नियम","रससमीकरणमिति","स्टॉइकियोमेट्री","संतुलित समीकरण","समीकरण संतुलित","सीमांत अभिकर्मक","द्रव्यमान संरक्षण"],
    ex:{gas:["मीथेन","रसोई गैस","गैस चूल्हा","चूल्हे"],rust:["जंग"],soda:["खाने का सोडा","बेकिंग सोडा","सिरका","सिरके"],water:["हाइड्रोजन","रॉकेट","ईंधन सेल"]},
    param:{},gram:["ग्राम"]},
  te:{law:["స్థిర అనుపాత","బహుళ అనుపాత","గే-లూసాక్","డాల్టన్ పరమాణు సిద్ధాంత","రసాయన సంయోగ నియమ","స్టాయికియోమెట్రీ","తుల్య సమీకరణ","సమీకరణాన్ని తుల్యం","పరిమిత కారక","ద్రవ్యరాశి నిత్యత్వ"],
    ex:{gas:["మీథేన్","వంట గ్యాస్","గ్యాస్ పొయ్యి","స్టవ్"],rust:["తుప్పు"],soda:["వంట సోడా","బేకింగ్ సోడా","వెనిగర్"],water:["హైడ్రోజన్","రాకెట్","ఇంధన ఘట"]},
    param:{},gram:["గ్రాము","గ్రాం"]},
  ta:{law:["மாறா விகித","பெருக்கல் விகித","கே-லூசாக்","டால்டனின் அணுக்கொள்கை","வேதிச் சேர்க்கை விதி","வேதி விகிதாச்சார","சமன்செய்","கட்டுப்படுத்தும் வினைப்பொருள்","நிறை அழியா"],
    ex:{gas:["மீத்தேன்","சமையல் எரிவாயு","எரிவாயு"],rust:["துரு"],soda:["சமையல் சோடா","சோடா உப்பு","வினிகர்","அசிட்டிக்"],water:["ஹைட்ரஜன்","ராக்கெட்","எரிபொருள் மின்கல"]},
    param:{},gram:["கிராம்"]},
  kn:{law:["ಸ್ಥಿರ ಅನುಪಾತ","ಗುಣಿತ ಅನುಪಾತ","ಗೇ-ಲೂಸಾಕ್","ಡಾಲ್ಟನ್‌ನ ಪರಮಾಣು ಸಿದ್ಧಾಂತ","ರಾಸಾಯನಿಕ ಸಂಯೋಗ ನಿಯಮ","ಸ್ಟಾಯಿಕಿಯೋಮೆಟ್ರಿ","ಸಮತೋಲಿತ ಸಮೀಕರಣ","ಸಮತೋಲನಗೊಳಿಸ","ಮಿತಿಗೊಳಿಸುವ ಕಾರಕ","ರಾಶಿ ಸಂರಕ್ಷಣ"],
    ex:{gas:["ಮೀಥೇನ್","ಅಡುಗೆ ಅನಿಲ","ಗ್ಯಾಸ್ ಒಲೆ","ಸ್ಟವ್"],rust:["ತುಕ್ಕು"],soda:["ಅಡುಗೆ ಸೋಡಾ","ಬೇಕಿಂಗ್ ಸೋಡಾ","ವಿನೆಗರ್"],water:["ಹೈಡ್ರೋಜನ್","ರಾಕೆಟ್","ಇಂಧನ ಕೋಶ"]},
    param:{},gram:["ಗ್ರಾಂ","ಗ್ರಾಮ್"]}
}
});
})(window.TB);
