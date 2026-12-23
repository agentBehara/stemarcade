// Acid–Base Titration (M₁V₁ = M₂V₂ for a 1:1 reaction) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='titration', tx=TB.tr(ID);

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.t1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return [(()=>{ const c=pick([0.1,0.05,0.125,0.2]), V=25*0.1/c;
  return {q:tx('gb.tq',{c,f:gbz('NaOH')}),steps:['V(eq) = 25.0 × 0.10 ÷ '+c+' = '+fmt(V,1)+' mL',tx('gb.ts',{v:fmt(V/2,2)})],ans:tx('gb.ta',{v:fmt(V,1),h:fmt(V/2,2)})}; })()]; }
const WJ='⁠';   // invisible word joiner: keeps "NaOH", "HCl" from reading as English words in the language checks
const NAOH='Na'+WJ+'OH', HCL='H'+WJ+'Cl', EDTA='ED'+WJ+'TA';
const ease=x=>{ x=clamp(x,0,1); return x*x*(3-2*x); };
const after=(x,n)=>x.raw.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=e=>String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const num=x=>{ if(!isFinite(x)) return fmt(x); const a=Math.abs(x); if(a===0||a>=0.001) return fmt(x,a<0.1?4:a<1?3:undefined); let e=Math.floor(Math.log10(a)), m=x/10**e; if(+Math.abs(m).toFixed(2)>=10){ m/=10; e++; } return fmt(m,2)+' × 10'+sup(e); };
// example 5 (US AP Chemistry U8): pH curve of a weak acid (0.10 M ethanoic acid, pKₐ 4.76) with a strong base — teacher demo / simulation only  PHCURVE_DONE
// here V1 = base added so far (not the end point), V2 = acid volume, M1 = base concentration; pH from the exact charge balance
const KA=Math.pow(10,-4.76), KW=1e-14, CA=0.1;
const phAt=(Vb,M,V2)=>{ const Vt=V2+Vb, Na=M*Vb/Vt, CT=CA*V2/Vt; let lo=-14.5, hi=0.5;
  for(let i=0;i<60;i++){ const m=(lo+hi)/2, h=Math.pow(10,m), f=h+Na-KW/h-CT*KA/(KA+h); if(f>0) hi=m; else lo=m; } return -(lo+hi)/2; };
const CV=p=>{ const Veq=CA*p.V2/p.M1, Vh=Veq/2; return {Veq,Vh,pH:phAt(p.V1,p.M1,p.V2),pHe:phAt(Veq,p.M1,p.V2),pHh:phAt(Vh,p.M1,p.V2)}; };
const PPcol=pH=>{ const k=clamp((pH-8.2)/1.8,0,1); return `rgba(${Math.round(240-4*k)},${Math.round(240-176*k)},${Math.round(240-118*k)},${(0.35+0.45*k).toFixed(2)})`; };
function drawCurve(c,W,H,p,t,ex){ const g=CV(p), fin=t>=999, T=t%8, prog=fin?1:ease((T-0.3)/4.5), Xmax=2*g.Veq, GX0=80, GX1=600, GY0=70, GY1=470;
  const X=v=>GX0+clamp(v/Xmax,0,1)*(GX1-GX0), Y=ph=>GY1-clamp(ph,0,14)/14*(GY1-GY0);
  sky(c,W,H); c.save();
  c.fillStyle=THEME.panel; rr(c,GX0-50,GY0-30,GX1-GX0+80,GY1-GY0+80,12); c.fill();
  // indicator bands: phenolphthalein on the steep jump, methyl orange too early
  c.fillStyle='rgba(236,64,122,0.22)'; c.fillRect(GX0,Y(10),GX1-GX0,Y(8.2)-Y(10)); c.fillStyle='rgba(255,152,0,0.16)'; c.fillRect(GX0,Y(4.4),GX1-GX0,Y(3.1)-Y(4.4));
  label(c,tx('c.php'),GX0+8,(Y(10)+Y(8.2))/2,THEME.force,12,'left'); label(c,tx('c.mo'),GX1-8,(Y(4.4)+Y(3.1))/2,THEME.gold,12,'right');
  // axes
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(GX0,GY0); c.lineTo(GX0,GY1); c.lineTo(GX1,GY1); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='right'; c.textBaseline='middle'; for(let k=0;k<=14;k+=2){ c.fillText(String(k),GX0-6,Y(k)); c.fillRect(GX0-3,Y(k),6,1); }
  c.textAlign='center'; c.textBaseline='top'; [0,g.Vh,g.Veq,Xmax].forEach(v=>{ c.fillText(fmt(v),X(v),GY1+6); c.fillRect(X(v),GY1-3,1,6); });
  label(c,'pH',GX0+12,GY0-14,THEME.ink,14,'left'); label(c,tx('c.vb'),(GX0+GX1)/2,GY1+34,THEME.muted,13);
  // the curve: faint in full, bright up to the base added so far
  const ck=p.M1+'|'+p.V2; if(drawCurve.k!==ck){ drawCurve.k=ck; drawCurve.pts=[]; for(let i=0;i<=160;i++){ const v=Xmax*i/160; drawCurve.pts.push([v,phAt(v,p.M1,p.V2)]); } } const pts=drawCurve.pts;   // cached per (M₁, V₂)
  c.strokeStyle=THEME.muted; c.globalAlpha=0.45; c.lineWidth=2; c.beginPath(); pts.forEach(([v,ph],i)=>i?c.lineTo(X(v),Y(ph)):c.moveTo(X(v),Y(ph))); c.stroke(); c.globalAlpha=1;
  const vNow=p.V1*prog, phNow=phAt(vNow,p.M1,p.V2);
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); let first=true; for(const [v,ph] of pts){ if(v>vNow) break; first?c.moveTo(X(v),Y(ph)):c.lineTo(X(v),Y(ph)); first=false; } if(!first) c.lineTo(X(vNow),Y(phNow)); c.stroke();
  // half-equivalence (pH = pKₐ) and equivalence
  const dash=(v,ph,col)=>{ c.strokeStyle=col; c.lineWidth=1.5; c.setLineDash([5,4]); c.beginPath(); c.moveTo(X(v),GY1); c.lineTo(X(v),Y(ph)); c.lineTo(GX0,Y(ph)); c.stroke(); c.setLineDash([]); c.fillStyle=col; c.beginPath(); c.arc(X(v),Y(ph),6,0,7); c.fill(); };
  dash(g.Vh,g.pHh,THEME.good); label(c,tx('c.half')+' = '+fmt(g.pHh,2),X(g.Vh)-12,Y(g.pHh)-26,THEME.good,13,'right');
  dash(g.Veq,g.pHe,THEME.force); label(c,tx('c.eq')+': '+fmt(g.Veq)+' mL, pH '+fmt(g.pHe,2),X(g.Veq)-10,Y(g.pHe)+30,THEME.force,13,'right');
  if(p.V1<=Xmax){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(vNow),Y(phNow),7+(fin?0:2*Math.sin(t*5)),0,7); c.fill(); }
  // right: the flask with phenolphthalein, and the live numbers
  const fx=790, fy=330; c.save(); c.translate(fx+(fin?0:Math.sin(t*5)*2),0);
  c.beginPath(); c.moveTo(-14,250); c.lineTo(-14,270); c.lineTo(-62,fy); c.lineTo(62,fy); c.lineTo(14,270); c.lineTo(14,250); c.closePath(); c.save(); c.clip(); c.fillStyle=PPcol(phNow); c.fillRect(-70,285,140,50); c.restore();
  c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.stroke(); c.restore();
  label(c,'pH = '+fmt(phNow,2),fx,fy+24,THEME.gold,16); label(c,'🥽 '+tx('c.sim'),fx,fy+58,THEME.fric,13);
  readout(c,['V₁ = '+fmt(p.V1)+' mL  →  pH = '+fmt(g.pH,2),'V(eq) = 0.10 × '+fmt(p.V2)+' ÷ '+fmt(p.M1)+' = '+fmt(g.Veq)+' mL','½ V(eq) = '+fmt(g.Vh)+' mL: pH = pKₐ = 4.76'],W-330,20);
  c.restore(); }
const RES=(p,r,ex)=>{ const gL=r.M2*ex.Mr; return {g:num(gL),pc:fmt(gL/10,3),m:num(r.n*ex.Mr),mg:fmt(gL*1000)}; };
TB.topic({
id:ID, subj:'chem', ord:19, short:"M₁V₁ = M₂V₂ (1 : 1)",
hint:["volume"],
route:[{re:'titrat|burette|buret|end ?point|phenolphthalein|methyl orange|eriochrome|edta|valoraci|titulaci|bureta|punto final|fenolftale|naranja de metilo', kw:'rb', s:10}],
formula:'M₁ × V₁ = M₂ × V₂',
params:{ M1:{l:'p.M1',u:'M',min:0.005,max:2,step:0.005}, V1:{l:'p.V1',u:'mL',min:0.5,max:50,step:0.05,kind:'volume'}, V2:{l:'p.V2',u:'mL',min:1,max:100,step:0.5,kind:'volume'} },
examples:[   // ti = titrant formula, an = sample formula, Mr = molar mass of what we report, c0/c1 = colour before/after the end point
  {id:'vinegar',set:{M1:0.5,V1:16.6,V2:10},ti:NAOH,an:'CH₃CO'+WJ+'OH',Mr:60,c0:'rgba(240,240,240,0.35)',c1:'rgba(236,64,122,0.75)'},
  {id:'antacid',set:{M1:0.5,V1:11.9,V2:25},ti:HCL,an:'Na'+WJ+'H'+WJ+'CO₃',Mr:84,c0:'rgba(255,214,0,0.75)',c1:'rgba(255,87,34,0.8)'},
  {id:'milk',set:{M1:0.1,V1:1.6,V2:10},ti:NAOH,an:'C₃H₆O₃',Mr:90,c0:'rgba(250,250,245,0.92)',c1:'rgba(248,187,208,0.95)'},
  {id:'hard',set:{M1:0.01,V1:7.5,V2:50},ti:EDTA,an:'Ca²⁺',Mr:100,c0:'rgba(156,39,96,0.75)',c1:'rgba(30,136,229,0.8)'},
  {id:'curve',set:{M1:0.1,V1:12.5,V2:25},ti:NAOH,an:'CH₃CO'+WJ+'OH',Mr:60,c0:'rgba(240,240,240,0.35)',c1:'rgba(236,64,122,0.75)'}
],
calc(p){ const n=p.M1*p.V1/1000, M2=n/(p.V2/1000); return {n,M2}; },
vals(p,r,ex){ const mol=tx('u.mol');
  if(ex.id==='curve'){ const g=CV(p); return [[tx('v.ti'),tx('ti.vinegar')+' ('+NAOH+'), '+fmt(p.M1)+' M'],[tx('v.acid'),ex.an+' 0.10 M, '+fmt(p.V2)+' mL'],[tx('v.Vb'),fmt(p.V1)+' mL'],['pH',fmt(g.pH,2)],[tx('v.Veq')+' = 0.10 × V₂ ÷ M₁',fmt(g.Veq)+' mL'],[tx('v.half'),fmt(g.Vh)+' mL · pH = pKₐ = 4.76'],[tx('v.eqpH'),fmt(g.pHe,2)]]; }
  return [[tx('v.ti'),tx('ti.'+ex.id)+' ('+ex.ti+'), '+fmt(p.M1)+' M'],[tx('v.V1'),fmt(p.V1)+' mL'],[tx('v.an'),tx('an.'+ex.id)+', '+fmt(p.V2)+' mL'],
    ['n = M₁ × V₁',num(r.n)+' '+tx('u.n')],['M₂ = n ÷ V₂',num(r.M2)+' M'],[tx('v.res'),tx('res.'+ex.id,RES(p,r,ex))]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const M1=fmt(p.M1), V1=fmt(p.V1), V2=fmt(p.V2), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and names are filled in with {placeholders}.
  if(ex.id==='curve'){ const g=CV(p), Veq=fmt(g.Veq), d=p.V1-g.Veq;
    out.push(S('cSim',{M1,V2,V1}));
    out.push(S('cIdea'));
    out.push(S(Math.abs(d)<0.05?'cEqAt':d<0?'cEqNot':'cEqPast',{V2,M1,Veq,V1,pH:fmt(g.pH,2)}));
    out.push(S('cHalf',{vh:fmt(g.Vh),phe:fmt(g.pHe,2)}));
    out.push(S('cInd'));
    out.push(S('cTry',{Veq})); return out; }
  const R=RES(p,r,ex), ti=tx('ti.'+ex.id), id=['vinegar','antacid','milk','hard'].includes(ex.id)?ex.id:'vinegar';
  out.push(S('q_'+id,{V2})+' '+S('burette',{ti,M1}));
  out.push(S('tit',{ind:tx('ind.'+ex.id)}));
  out.push(S('took',{V1,M1,n:num(r.n*1000)}));
  out.push(S('str',{n:num(r.n*1000),V2,M2:num(r.M2)})+' '+(ex.id==='antacid'?S('tab',{m:R.m}):S('means',{res:tx('res.'+ex.id,R)})));
  out.push(S('safe'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ if(ex.id==='curve'){ const g=CV(p), o={V:fmt(p.V1),M:fmt(p.M1),V2:fmt(p.V2),pH:fmt(g.pH,2),Veq:fmt(g.Veq),Vh:fmt(g.Vh),pHe:fmt(g.pHe,2)}; return [tx('cv.t1',o),tx('cv.t2',o),tx('cv.t3',o),tx('cv.t4'),tx('cv.t5')]; }
  return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ return [tx('t1',{V1:fmt(p.V1),M1:fmt(p.M1),ti:ex.ti,n:num(r.n),V2:fmt(p.V2)}),tx('t2',{M2:num(r.M2),res:tx('res.'+ex.id,RES(p,r,ex))}),
    tx('t3',{V1:fmt(p.V1),V2:fmt(p.V2*2)}),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='curve') return drawCurve(c,W,H,p,t,ex);
  sky(c,W,H);
  const T=t>=999?99:t%8, prog=ease((T-0.5)/5), added=p.V1*prog, done=prog>=0.999, mol=tx('u.mol');
  // stand + burette (0 mL at the top, 50 mL at the bottom)
  const bx=260, top=70, bot=300, Y=v=>top+(bot-top)*clamp(v/50,0,1);
  c.fillStyle='#6d4c41'; c.fillRect(120,500,300,14); c.fillStyle='#8d8d8d'; c.fillRect(150,40,10,462); c.fillRect(150,150,bx-150-8,8); c.fillRect(150,260,bx-150-8,8);
  c.fillStyle='rgba(180,220,255,0.25)'; c.fillRect(bx-9,top-20,18,bot-top+20);
  c.fillStyle='rgba(120,190,255,0.55)'; c.fillRect(bx-8,Y(added),16,bot-Y(added));
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(bx-9,top-20,18,bot-top+20);
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right';
  for(let v=0;v<=50;v+=10){ c.fillRect(bx-9,Y(v),8,1.5); c.fillText(String(v),bx-13,Y(v)+4); }
  c.fillStyle='#455a64'; c.fillRect(bx-14,bot+2,28,8); c.fillRect(bx-3,bot+10,6,22);
  arrow(c,bx+60,Y(added),bx+14,Y(added),THEME.gold,null,3);
  label(c,tx('c.read',{v:fmt(added)}),bx+70,Y(added),THEME.gold,14,'left');
  // drops
  if(!done&&prog>0){ for(let k=0;k<3;k++){ const f=((T*2.2+k/3)%1); c.fillStyle='rgba(120,190,255,0.9)'; c.beginPath(); c.arc(bx,bot+38+f*40,3.5,0,7); c.fill(); } }
  // conical flask, swirling, colour switches at the end point
  const fx=bx, fy=490, sw=Math.sin(t*5)*3*(done?0.3:1);
  c.save(); c.translate(fx+sw,0);
  c.beginPath(); c.moveTo(-18,375); c.lineTo(-18,400); c.lineTo(-90,fy); c.lineTo(90,fy); c.lineTo(18,400); c.lineTo(18,375); c.closePath();
  c.save(); c.clip(); const lv=clamp(fy-34-26*clamp(p.V2/100,0,1)-16*clamp(added/50,0,1),420,470);
  c.fillStyle=done?ex.c1:ex.c0; c.fillRect(-95,lv,190,fy-lv); c.strokeStyle='rgba(120,144,156,0.8)'; c.lineWidth=2; c.beginPath(); c.moveTo(-95,lv); c.lineTo(95,lv); c.stroke();
  if(prog>0&&!done){ c.fillStyle=ex.c1; c.globalAlpha=0.5; c.beginPath(); c.arc(0,lv+6,8+4*Math.sin(t*9),0,7); c.fill(); c.globalAlpha=1; }
  c.restore(); c.beginPath(); c.moveTo(-18,375); c.lineTo(-18,400); c.lineTo(-90,fy); c.lineTo(90,fy); c.lineTo(18,400); c.lineTo(18,375); c.strokeStyle=THEME.ink; c.lineWidth=3; c.stroke(); c.restore();
  label(c,'V₂ = '+fmt(p.V2)+' mL · '+ex.an,fx,fy+22,THEME.vel,14);
  label(c,'🥽 '+tx('c.lab'),fx,22,THEME.fric,13);
  if(done) label(c,'✔ '+tx('c.end'),fx+140,445,THEME.good,16);
  // moles: added so far vs in the flask
  const gx=470, gw=440, gy=300;
  c.fillStyle=THEME.panel; rr(c,gx-14,gy-34,gw+28,150,12); c.fill();
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='left'; c.fillText(tx('c.moles'),gx,gy-12,gw);
  c.fillStyle=THEME.grid; c.fillRect(gx,gy,gw,28); c.fillRect(gx,gy+56,gw,28);
  c.fillStyle=THEME.gold; c.fillRect(gx,gy,gw*prog,28); c.fillStyle=THEME.vel; c.fillRect(gx,gy+56,gw,28);
  c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.fillText(tx('c.added')+': '+num(r.n*prog)+' '+mol,gx+6,gy+19,gw-12); c.fillText(tx('c.flask')+': '+num(r.n)+' '+mol,gx+6,gy+75,gw-12);
  // indicator strip
  const sy=470; c.fillStyle=ex.c0; c.fillRect(gx,sy,gw*0.5,22); c.fillStyle=ex.c1; c.fillRect(gx+gw*0.5,sy,gw*0.5,22); c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.strokeRect(gx,sy,gw,22);
  const mx=gx+gw*0.5*clamp(prog,0,1)+(done?6:0); arrow(c,mx,sy-24,mx,sy-2,THEME.force,null,3);
  c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(tx('ind.'+ex.id),gx,sy+40,gw);
  readout(c,['M₁ × V₁ = M₂ × V₂',fmt(p.M1)+' × '+fmt(p.V1)+' = M₂ × '+fmt(p.V2),'M₂ = '+num(r.M2)+' M',tx('res.'+ex.id,RES(p,r,ex))],560,24);
},
problems(p,r,ex){ if(ex.id==='curve') return this._cvp(p,ex).concat(GBP.call(this,p,r,ex)); return this._gbp0(p,r,ex).concat(GBP.call(this,p,r,ex)); },
_cvp(p,ex){ const g=CV(p), o={V:fmt(p.V1),M:fmt(p.M1),V2:fmt(p.V2),Veq:fmt(g.Veq),Vh:fmt(g.Vh)}, side=Math.abs(p.V1-g.Veq)<1e-9?'cv.at':p.V1<g.Veq?'cv.bef':'cv.aft';
  const c1={from:true,q:tx('cv.q1',o),steps:['V(eq) = 0.10 × '+fmt(p.V2)+' ÷ '+fmt(p.M1)+' = '+fmt(g.Veq)+' mL',tx('gb.ts',{v:fmt(g.Vh)}),tx(side,o)],ans:tx('cv.a1',o)};
  const x=pick([5,7.5,10,15,20]), nA=0.1*x, nHA=2.5-nA, ph2=4.76+Math.log10(nA/nHA);
  const q2={q:tx('cv.q2',{x}),steps:[tx('cv.s2',{nA:fmt(nA,2),nHA:fmt(nHA,2)}),'pH = pKₐ + log([A⁻] ÷ [HA]) = 4.76 + log('+fmt(nA,2)+' ÷ '+fmt(nHA,2)+') = '+fmt(ph2,2)],ans:'pH = '+fmt(ph2,2)};
  const [pe,ik]=pick([['8.7','cv.i1'],['8.9','cv.i1'],['7.0','cv.i2'],['5.3','cv.i3'],['5.6','cv.i3']]);
  const q3={q:tx('cv.q3',{p:pe}),steps:[tx('cv.s3'),'pH '+pe+' ∈ '+(ik==='cv.i1'?'8.2–10.0':ik==='cv.i2'?'6.0–7.6':'4.4–6.2')],ans:tx(ik)};
  return [c1,q2,q3]; },
_gbp0(p,r,ex){ const mol=tx('u.mol');
  const cur={from:true,q:tx('q1',{V2:fmt(p.V2),an:tx('an.'+ex.id),V1:fmt(p.V1),M1:fmt(p.M1),ti:ex.ti}),
    steps:[tx('s1a',{M1:fmt(p.M1),V1:fmt(p.V1),n:num(r.n)}),tx('s1b',{n:num(r.n),V2:fmt(p.V2),M2:num(r.M2)})],ans:`M₂ = ${num(r.M2)} M`};
  const a2=pick([0.1,0.2,0.25]), b2=pick([0.1,0.2,0.5]), v2=pick([10,20,25]), w2=a2*v2/b2;
  const q2={q:tx('q2',{M1:b2,ti:NAOH,V2:v2,M2:a2,an:HCL}),steps:['V₁ = M₂ × V₂ ÷ M₁',`V₁ = ${a2} × ${v2} ÷ ${b2} = ${fmt(w2)} mL`],ans:`V₁ = ${fmt(w2)} mL`};
  const v3=pick([14,15,16,16.8,17,18]), M3=0.5*v3/10, g3=M3*60;
  const q3={q:tx('q3',{V:v3}),steps:[`M₂ = 0.5 × ${v3} ÷ 10 = ${fmt(M3,3)} M`,tx('s3b',{M:fmt(M3,3),g:fmt(g3,1),pc:fmt(g3/10,2)})],ans:tx('a3',{g:fmt(g3,1),pc:fmt(g3/10,2)})};
  const v4=pick([3,4.5,6,7.5,9,12]), M4=0.01*v4/50, mg4=M4*100*1000;
  const q4={q:tx('q4',{V:v4,ti:EDTA}),steps:[`M₂ = 0.01 × ${v4} ÷ 50 = ${fmt(M4,4)} M`,tx('s4b',{M:fmt(M4,4),mg:fmt(mg4)})],ans:tx('a4',{mg:fmt(mg4)})};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){ const KW=x.KW, conc=[], vols=[];
  nums.forEach(n=>{ const a=after(x,n); if(/^[MN](?![A-Za-z])/.test(a)||/^(mol\s*\/\s*l|molar)/i.test(a)||(KW.molar||[]).some(w=>a.toLowerCase().startsWith(w))){ conc.push(n); n.kind='used'; } else if(n.kind==='volume') vols.push(n); });
  if(conc[0]) setP('M1',conc[0].v);
  const low=x.raw.toLowerCase(); let v1=null;
  v1=vols.find(v=>(KW.endp||[]).some(w=>{ const i=low.lastIndexOf(w,v.at); return i>=0&&v.at-i<28&&!vols.some(o=>o!==v&&o.at>i&&o.at<v.at); }));
  const c0=conc[0];
  if(!v1&&c0) v1=vols.find(v=>v.at>c0.at&&v.at-c0.at<24&&!nums.some(o=>o.at>c0.at&&o.at<v.at));
  if(!v1&&c0) v1=vols.find(v=>v.at<c0.at&&/^\s*(ml|l|litres?|liters?)?\s*(of|de)\s*$/i.test(x.raw.slice(v.at,c0.at).replace(/^-?\d+(?:\.\d+)?/,'')));
  if(!v1&&vols.length>1) v1=vols[1];
  if(v1) setP('V1',v1.v*v1.f,tx('p.V1')+' = '+fmt(v1.v*v1.f)+' mL');
  const v2=vols.find(v=>v!==v1); if(v2) setP('V2',v2.v*v2.f,tx('p.V2')+' = '+fmt(v2.v*v2.f)+' mL');
},
tests:[
  ["en","titration of 10 mL vinegar with 0.5 M NaOH, end point at 16.6 mL","vinegar",{"M1":0.5,"V1":16.6,"V2":10}],
  ["en","antacid tablet in 25 mL water titrated with 0.5 M HCl: 11.9 mL to the end point (methyl orange)","antacid",{"M1":0.5,"V1":11.9,"V2":25}],
  ["en","milk acidity: 10 mL milk needs 1.6 mL of 0.1 M NaOH with phenolphthalein","milk",{"M1":0.1,"V1":1.6,"V2":10}],
  ["en","water hardness: 50 mL sample titrated with 0.01 M EDTA, burette reading 7.5 mL","hard",{"M1":0.01,"V1":7.5,"V2":50}],
  ["en","titration: 20 mL of acid needs 25 mL of 0.2 M base","hard",{"M1":0.2,"V1":25,"V2":20}],
  ["es","valoración de 10 mL de vinagre con NaOH 0.5 M, punto final a 16.6 mL","vinegar",{"M1":0.5,"V1":16.6,"V2":10}],
  ["es","dureza del agua: 50 mL de muestra, se gastan 7.5 mL de EDTA 0.01 M","hard",{"M1":0.01,"V1":7.5,"V2":50}],
  ["hi","सिरके के 10 mL का 0.5 M NaOH से अनुमापन, अंत बिंदु 16.6 mL पर","vinegar",{"M1":0.5,"V1":16.6,"V2":10}],
  ["hi","दूध की अम्लता: 10 mL दूध, 0.1 M NaOH के 1.6 mL लगे","milk",{"M1":0.1,"V1":1.6,"V2":10}],
  ["te","వెనిగర్ 10 mL ను 0.5 M NaOH తో అనుమాపనం, అంత్య బిందువు 16.6 mL","vinegar",{"M1":0.5,"V1":16.6,"V2":10}],
  ["te","నీటి కాఠిన్యం: 50 mL నమూనా, 0.01 M EDTA, అంత్య బిందువు 7.5 mL","hard",{"M1":0.01,"V1":7.5,"V2":50}],
  ["ta","அமில நீக்கி மாத்திரை 25 mL, 0.5 M HCl உடன் தரம்பார்த்தல், முடிவு நிலை 11.9 mL","antacid",{"M1":0.5,"V1":11.9,"V2":25}],
  ["ta","பாலின் அமிலத்தன்மை: 10 mL பால், 0.1 M NaOH, முடிவு நிலை 1.6 mL","milk",{"M1":0.1,"V1":1.6,"V2":10}],
  ["kn","ಆಮ್ಲಶಾಮಕ ಮಾತ್ರೆ 25 mL, 0.5 M HCl ಟೈಟ್ರೇಶನ್, ಅಂತ್ಯ ಬಿಂದು 11.9 mL","antacid",{"M1":0.5,"V1":11.9,"V2":25}],
  ["en","pH titration curve of 25 mL ethanoic acid with 0.1 M NaOH, 12.5 mL added","curve",{"M1":0.1,"V1":12.5,"V2":25}],
  ["es","curva de valoración de pH: 25 mL de ácido etanoico con NaOH 0.1 M, 12.5 mL añadidos","curve",{"M1":0.1,"V1":12.5,"V2":25}],
  ["hi","अनुमापन वक्र: 25 mL एथेनॉइक अम्ल, 0.1 M NaOH, 12.5 mL मिलाया","curve",{"M1":0.1,"V1":12.5,"V2":25}],
  ["te","అనుమాపన వక్రం: 25 mL ఇథనోయిక్ ఆమ్లం, 0.1 M NaOH, 12.5 mL కలిపారు","curve",{"M1":0.1,"V1":12.5,"V2":25}],
  ["ta","தரம்பார்த்தல் வளைவு: 25 mL எத்தனாயிக் அமிலம், 0.1 M NaOH, 12.5 mL சேர்த்தது","curve",{"M1":0.1,"V1":12.5,"V2":25}],
  ["kn","ಟೈಟ್ರೇಶನ್ ವಕ್ರ: 25 mL ಎಥನೋಯಿಕ್ ಆಮ್ಲ, 0.1 M NaOH, 12.5 mL ಸೇರಿಸಲಾಗಿದೆ","curve",{"M1":0.1,"V1":12.5,"V2":25}],
  ["kn","ನೀರಿನ ಗಡಸುತನ: 50 mL ಮಾದರಿ, 0.01 M EDTA, ಅಂತ್ಯ ಬಿಂದು 7.5 mL","hard",{"M1":0.01,"V1":7.5,"V2":50}]
],
i18n:{
 en:{
   "sw.cSim":"A simulation: {M1} M sodium hydroxide (a base) drips from a burette into {V2} mL of weak acid (the acid in vinegar). So far {V1} mL has been added.","sw.cIdea":"<b>pH</b> tells how acidic (low) or basic (high) a liquid is. As base is added, the pH climbs slowly, then <b>jumps</b> when acid and base exactly cancel: the <b>equivalence point</b>.","sw.cEqAt":"Equivalence needs 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> of base. We have added {V1} mL, right at that point, and the pH is <b>{pH}</b>.","sw.cEqNot":"Equivalence needs 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> of base. We have added {V1} mL, not yet enough, and the pH is <b>{pH}</b>.","sw.cEqPast":"Equivalence needs 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> of base. We have added {V1} mL, already past it, and the pH is <b>{pH}</b>.","sw.cHalf":"Halfway there ({vh} mL) the pH is 4.76, a fingerprint of this acid. At equivalence the pH is {phe}, above 7.","sw.cInd":"Phenolphthalein, a dye that turns pink between pH 8.2 and 10, changes right on the jump, so it is the right indicator here. Teacher demo or simulation only.","sw.cTry":"Try it: drag \"titrant used\" past {Veq} mL and watch the pH shoot up the steep part of the curve.","sw.q_vinegar":"How strong is vinegar? A flask holds {V2} mL of it.","sw.q_antacid":"How much acid can an antacid tablet cancel? It is dissolved in {V2} mL of water.","sw.q_milk":"Is milk going sour? A dairy lab tests {V2} mL of it.","sw.q_hard":"How hard is tap water (how much calcium, which blocks soap)? We test {V2} mL.","sw.burette":"From a burette (a tube with a tap) we add {ti} of known strength, {M1} M, drop by drop.","sw.tit":"<b>Titration</b>: add drops until an <b>indicator</b> (a colour-change dye) suddenly changes, {ind}. At that moment the drops have exactly cancelled the sample.","sw.took":"It took {V1} mL. Amount added: {M1} × {V1} = <b>{n} mmol</b> (millimoles: thousandths of a mole). The sample held the same amount.","sw.str":"Strength of the sample: {n} ÷ {V2} mL = <b>{M2} M</b>.","sw.tab":"So the tablet held {m} g of sodium hydrogen carbonate.","sw.means":"That means {res}.","sw.safe":"Lab work with goggles only: never mix chemicals at home.","sw.try":"Try it: change the burette reading: needing more drops means the sample is stronger.",
  "ex.curve":"📈 pH curve: weak acid + strong base (simulation)",
  "v.Vb":"base added V₁",
  "v.Veq":"equivalence V(eq)",
  "v.half":"half-equivalence",
  "v.eqpH":"pH at equivalence",
  "v.acid":"acid in the flask",
  "c.sim":"teacher demo / simulation only",
  "c.half":"½ eq: pH = pKₐ",
  "c.eq":"equivalence",
  "c.php":"phenolphthalein 8.2–10",
  "c.mo":"methyl orange 3.1–4.4 ✗ too early",
  "c.vb":"mL of base added",
  "cv.t1":"{V} mL of {M} M sodium hydroxide has been added to {V2} mL of 0.10 M ethanoic acid: pH = {pH}.",
  "cv.t2":"Equivalence at V = 0.10 × {V2} ÷ {M} = {Veq} mL, where moles of base = moles of acid. The pH there is {pHe}, above 7, because the ethanoate ions left behind are a weak base.",
  "cv.t3":"Half-equivalence at {Vh} mL: half the acid has become A⁻, so [HA] = [A⁻] and pH = pKₐ = 4.76. Reading this point off the curve is how chemists measure pKₐ.",
  "cv.t4":"Indicators: phenolphthalein changes between pH 8.2 and 10, inside the steep jump, so it suits this titration; methyl orange (3.1–4.4) would change far too early.",
  "cv.t5":"Safety: this is a teacher demonstration with goggles, or a simulation only. Students must never mix chemicals at home.",
  "cv.q1":"On the board: {V2} mL of 0.10 M ethanoic acid (pKₐ = 4.76) is titrated with {M} M sodium hydroxide. Find the equivalence volume, the half-equivalence volume and the pH there. Is the reading {V} mL before or after equivalence?",
  "cv.bef":"{V} mL < {Veq} mL: before equivalence (buffer region)",
  "cv.aft":"{V} mL > {Veq} mL: after equivalence (excess base)",
  "cv.at":"{V} mL = {Veq} mL: at equivalence",
  "cv.a1":"V(eq) = {Veq} mL; half-equivalence {Vh} mL, pH = 4.76",
  "cv.q2":"{x} mL of 0.10 M sodium hydroxide is added to 25.0 mL of 0.10 M ethanoic acid (pKₐ = 4.76). Find the pH.",
  "cv.s2":"ethanoate formed = {nA} mmol, acid left = {nHA} mmol",
  "cv.q3":"A titration has its equivalence point at pH {p}. Which indicator suits it best: methyl orange (3.1–4.4), methyl red (4.4–6.2), bromothymol blue (6.0–7.6) or phenolphthalein (8.2–10.0)?",
  "cv.s3":"Choose the indicator whose colour-change range contains the equivalence pH, on the steep part of the curve",
  "cv.i1":"phenolphthalein",
  "cv.i2":"bromothymol blue",
  "cv.i3":"methyl red",
  "gb.t1":"pH curve: the pH rises slowly, then jumps steeply at the equivalence point. For a weak acid, halfway to equivalence [HA] = [A⁻], so pH = pKₐ, and the equivalence point is above 7. Pick an indicator that changes colour on the steep part (phenolphthalein for a weak acid with a strong base).",
  "gb.tq":"25.0 mL of 0.10 M ethanoic acid (pKₐ = 4.76) is titrated with {c} M {f}. Find the volume at equivalence, and the volume and pH at half-equivalence.",
  "gb.ts":"Half-equivalence at {v} mL: [HA] = [A⁻], so pH = pKₐ = 4.76",
  "gb.ta":"equivalence at {v} mL; half-equivalence at {h} mL, pH = 4.76",
  "name":"Acid–Base Titration",
  "fsub":"1 : 1 reaction · 1 = titrant in the burette, 2 = sample in the flask · the indicator changes colour at the end point",
  "idea":"Add a solution of known concentration drop by drop until the indicator changes colour. At that end point the moles added equal the moles in the sample, so M₁V₁ = M₂V₂ gives the unknown concentration.",
  "p.M1":"titrant concentration M₁","p.V1":"titrant used V₁","p.V2":"sample volume V₂",
  "ex.vinegar":"🫙 Vinegar strength (school lab)","ex.antacid":"💊 Antacid tablet test","ex.milk":"🥛 Milk acidity (dairy lab)","ex.hard":"🚰 Water hardness lab",
  "u.mol":"mol","u.n":"mol","v.ti":"titrant (burette)","v.V1":"burette reading at the end point","v.an":"sample (flask)","v.res":"result",
  "ti.vinegar":"sodium hydroxide","ti.antacid":"hydrochloric acid","ti.milk":"sodium hydroxide","ti.hard":"disodium edetate solution",
  "an.vinegar":"vinegar (acetic acid)","an.antacid":"antacid (sodium hydrogen carbonate)","an.milk":"milk (lactic acid)","an.hard":"tap water (calcium ions)",
  "ind.vinegar":"phenolphthalein: colourless → pink","ind.antacid":"methyl orange: yellow → orange-red","ind.milk":"phenolphthalein: white → faint pink","ind.hard":"Eriochrome black: wine red → blue",
  "res.vinegar":"{g} g/L acetic acid ≈ {pc} %","res.antacid":"{m} g of sodium hydrogen carbonate","res.milk":"{pc} % lactic acid","res.hard":"hardness {mg} mg/L as Ca⁠CO₃",
  "t1":"{V1} mL of {M1} M {ti} were needed, so the moles added are n = {M1} × {V1} ÷ 1000 = {n} mol; the {V2} mL sample held the same amount.",
  "t2":"M₂ = n ÷ V₂ = {M2} M, which means {res}.",
  "t3":"Ask: if we used a sample twice as big ({V2} mL), what burette reading would we expect? (Twice {V1} mL.)",
  "t4.vinegar":"Table vinegar is about 5 % acetic acid. In the lab we use goggles and a white tile to spot the first lasting pink.",
  "t4.antacid":"Pharmacy labs check that each tablet neutralises enough acid. This is a lab test only: never mix chemicals at home.",
  "t4.milk":"Dairies test acidity to check freshness: fresh milk is about 0.13–0.16 % lactic acid; souring milk needs more base.",
  "t4.hard":"Hard water has calcium and magnesium ions that block soap and leave scale in kettles. The reagent binds them 1 : 1, so M₁V₁ = M₂V₂ still works.",
  "c.read":"reading {v} mL","c.lab":"lab only","c.end":"end point","c.moles":"moles of titrant added vs moles in the flask","c.added":"added","c.flask":"in the flask",
  "q1":"On the board: a {V2} mL sample of {an} needs {V1} mL of {M1} M {ti} to reach the end point. What is the concentration of the sample?",
  "s1a":"n = M₁ × V₁ = {M1} × {V1} ÷ 1000 = {n} mol",
  "s1b":"M₂ = n ÷ V₂ = {n} ÷ ({V2} ÷ 1000) = {M2} M",
  "q2":"How many mL of {M1} M {ti} are needed to neutralise {V2} mL of {M2} M {an}?",
  "q3":"10 mL of vinegar needs {V} mL of 0.5 M sodium hydroxide. Find the acetic acid concentration in M and in g/L (60 g/mol).",
  "s3b":"g/L = {M} × 60 = {g} g/L ≈ {pc} %",
  "a3":"{g} g/L (about {pc} %)",
  "q4":"A 50 mL water sample needs {V} mL of 0.01 M {ti}. Find the hardness in mg/L as Ca⁠CO₃ (100 g/mol).",
  "s4b":"mg/L = {M} × 100 × 1000 = {mg} mg/L",
  "a4":"{mg} mg/L as Ca⁠CO₃"
 },
 es:{
   "sw.cSim":"Una simulación: hidróxido de sodio {M1} M (una base) gotea desde una bureta en {V2} mL de ácido débil (el ácido del vinagre). Hasta ahora se han añadido {V1} mL.","sw.cIdea":"El <b>pH</b> indica lo ácido (bajo) o básico (alto) que es un líquido. Al añadir base, el pH sube despacio y luego <b>salta</b> cuando ácido y base se anulan justo: el <b>punto de equivalencia</b>.","sw.cEqAt":"La equivalencia necesita 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> de base. Hemos añadido {V1} mL, justo en ese punto, y el pH es <b>{pH}</b>.","sw.cEqNot":"La equivalencia necesita 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> de base. Hemos añadido {V1} mL, todavía no es suficiente, y el pH es <b>{pH}</b>.","sw.cEqPast":"La equivalencia necesita 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> de base. Hemos añadido {V1} mL, ya lo hemos pasado, y el pH es <b>{pH}</b>.","sw.cHalf":"A mitad de camino ({vh} mL) el pH es 4.76, una huella de este ácido. En la equivalencia el pH es {phe}, mayor que 7.","sw.cInd":"La fenolftaleína, un tinte que se vuelve rosa entre pH 8.2 y 10, cambia justo en el salto, así que es el indicador correcto aquí. Solo demostración del profesor o simulación.","sw.cTry":"Pruébalo: arrastra \"valorante gastado\" más allá de {Veq} mL y mira cómo el pH se dispara por la parte empinada de la curva.","sw.q_vinegar":"¿Qué tan fuerte es el vinagre? Un matraz contiene {V2} mL.","sw.q_antacid":"¿Cuánto ácido puede anular una pastilla antiácida? Se disuelve en {V2} mL de agua.","sw.q_milk":"¿Se está agriando la leche? Un laboratorio lácteo analiza {V2} mL.","sw.q_hard":"¿Qué tan dura es el agua del grifo (cuánto calcio, que bloquea el jabón)? Analizamos {V2} mL.","sw.burette":"Desde una bureta (un tubo con llave) añadimos {ti} de concentración conocida, {M1} M, gota a gota.","sw.tit":"<b>Valoración</b>: añade gotas hasta que un <b>indicador</b> (un tinte que cambia de color) cambia de golpe, {ind}. En ese momento las gotas han anulado justo la muestra.","sw.took":"Hicieron falta {V1} mL. Cantidad añadida: {M1} × {V1} = <b>{n} mmol</b> (milimoles: milésimas de mol). La muestra tenía la misma cantidad.","sw.str":"Concentración de la muestra: {n} ÷ {V2} mL = <b>{M2} M</b>.","sw.tab":"Así que la pastilla tenía {m} g de hidrogenocarbonato de sodio.","sw.means":"Eso significa: {res}.","sw.safe":"Trabajo de laboratorio solo con gafas de protección: nunca mezcles productos químicos en casa.","sw.try":"Pruébalo: cambia la lectura de la bureta: necesitar más gotas significa que la muestra es más concentrada.",
  "ex.curve":"📈 Curva de pH: ácido débil + base fuerte (simulación)",
  "v.Vb":"base añadida V₁",
  "v.Veq":"equivalencia V(eq)",
  "v.half":"semiequivalencia",
  "v.eqpH":"pH en la equivalencia",
  "v.acid":"ácido en el matraz",
  "c.sim":"solo demostración del profesor o simulación",
  "c.half":"½ eq: pH = pKₐ",
  "c.eq":"equivalencia",
  "c.php":"fenolftaleína 8.2–10",
  "c.mo":"naranja de metilo 3.1–4.4 ✗ demasiado pronto",
  "c.vb":"mL de base añadidos",
  "cv.t1":"Se han añadido {V} mL de hidróxido de sodio {M} M a {V2} mL de ácido etanoico 0.10 M: pH = {pH}.",
  "cv.t2":"Equivalencia en V = 0.10 × {V2} ÷ {M} = {Veq} mL, donde moles de base = moles de ácido. Allí el pH es {pHe}, mayor que 7, porque los iones etanoato que quedan son una base débil.",
  "cv.t3":"Semiequivalencia en {Vh} mL: la mitad del ácido se ha convertido en A⁻, así que [HA] = [A⁻] y pH = pKₐ = 4.76. Así miden los químicos el pKₐ en la curva.",
  "cv.t4":"Indicadores: la fenolftaleína cambia entre pH 8.2 y 10, dentro del salto, así que sirve para esta valoración; el naranja de metilo (3.1–4.4) cambiaría demasiado pronto.",
  "cv.t5":"Seguridad: es una demostración del profesor con gafas, o solo una simulación. Los alumnos nunca deben mezclar productos químicos en casa.",
  "cv.q1":"En la pizarra: {V2} mL de ácido etanoico 0.10 M (pKₐ = 4.76) se valoran con hidróxido de sodio {M} M. Halla el volumen de equivalencia, el de semiequivalencia y el pH allí. ¿La lectura de {V} mL está antes o después de la equivalencia?",
  "cv.bef":"{V} mL < {Veq} mL: antes de la equivalencia (zona tampón)",
  "cv.aft":"{V} mL > {Veq} mL: después de la equivalencia (exceso de base)",
  "cv.at":"{V} mL = {Veq} mL: en la equivalencia",
  "cv.a1":"V(eq) = {Veq} mL; semiequivalencia {Vh} mL, pH = 4.76",
  "cv.q2":"Se añaden {x} mL de hidróxido de sodio 0.10 M a 25.0 mL de ácido etanoico 0.10 M (pKₐ = 4.76). Halla el pH.",
  "cv.s2":"etanoato formado = {nA} mmol, ácido que queda = {nHA} mmol",
  "cv.q3":"Una valoración tiene el punto de equivalencia a pH {p}. ¿Qué indicador es el mejor: naranja de metilo (3.1–4.4), rojo de metilo (4.4–6.2), azul de bromotimol (6.0–7.6) o fenolftaleína (8.2–10.0)?",
  "cv.s3":"Elige el indicador cuyo intervalo de viraje contiene el pH de equivalencia, en la parte empinada de la curva",
  "cv.i1":"fenolftaleína",
  "cv.i2":"azul de bromotimol",
  "cv.i3":"rojo de metilo",
  "gb.t1":"Curva de pH: el pH sube despacio y luego salta bruscamente en el punto de equivalencia. Para un ácido débil, a mitad de camino [HA] = [A⁻], así que pH = pKₐ, y el punto de equivalencia queda por encima de 7. Elige un indicador que cambie en la parte empinada (fenolftaleína para ácido débil con base fuerte).",
  "gb.tq":"Se valoran 25.0 mL de ácido etanoico 0.10 M (pKₐ = 4.76) con {f} {c} M. Halla el volumen en la equivalencia y el volumen y el pH en la semiequivalencia.",
  "gb.ts":"Semiequivalencia a {v} mL: [HA] = [A⁻], así que pH = pKₐ = 4.76",
  "gb.ta":"equivalencia a {v} mL; semiequivalencia a {h} mL, pH = 4.76",
  "name":"Valoración ácido–base",
  "fsub":"reacción 1 : 1 · 1 = valorante en la bureta, 2 = muestra en el matraz · el indicador cambia de color en el punto final",
  "idea":"Se añade gota a gota una disolución de concentración conocida hasta que el indicador cambia de color. En ese punto final los moles añadidos igualan a los de la muestra, y M₁V₁ = M₂V₂ da la concentración desconocida.",
  "p.M1":"concentración del valorante M₁","p.V1":"valorante gastado V₁","p.V2":"volumen de muestra V₂",
  "ex.vinegar":"🫙 Acidez del vinagre (laboratorio escolar)","ex.antacid":"💊 Prueba de un antiácido","ex.milk":"🥛 Acidez de la leche (laboratorio lácteo)","ex.hard":"🚰 Dureza del agua",
  "u.mol":"mol","u.n":"moles","v.ti":"valorante (bureta)","v.V1":"lectura de la bureta en el punto final","v.an":"muestra (matraz)","v.res":"resultado",
  "ti.vinegar":"hidróxido de sodio","ti.antacid":"ácido clorhídrico","ti.milk":"hidróxido de sodio","ti.hard":"disolución de edetato disódico",
  "an.vinegar":"vinagre (ácido acético)","an.antacid":"antiácido (hidrogenocarbonato de sodio)","an.milk":"leche (ácido láctico)","an.hard":"agua del grifo (iones calcio)",
  "ind.vinegar":"fenolftaleína: incolora → rosa","ind.antacid":"naranja de metilo: amarillo → rojo anaranjado","ind.milk":"fenolftaleína: blanco → rosa pálido","ind.hard":"negro de eriocromo: rojo vino → azul",
  "res.vinegar":"{g} g/L de ácido acético ≈ {pc} %","res.antacid":"{m} g de hidrogenocarbonato de sodio","res.milk":"{pc} % de ácido láctico","res.hard":"dureza {mg} mg/L como Ca⁠CO₃",
  "t1":"Se necesitaron {V1} mL de {ti} {M1} M, así que los moles añadidos son n = {M1} × {V1} ÷ 1000 = {n} moles; la muestra de {V2} mL tenía los mismos.",
  "t2":"M₂ = n ÷ V₂ = {M2} M, es decir, {res}.",
  "t3":"Pregunta: si usamos una muestra el doble de grande ({V2} mL), ¿qué lectura de bureta esperamos? (El doble de {V1} mL.)",
  "t4.vinegar":"El vinagre de mesa tiene un 5 % de ácido acético. En el laboratorio usamos gafas y un azulejo blanco para ver el primer rosa que dura.",
  "t4.antacid":"Los laboratorios farmacéuticos comprueban que cada tableta neutraliza suficiente ácido. Es solo una prueba de laboratorio: nunca mezcles productos químicos en casa.",
  "t4.milk":"Las lecherías miden la acidez para ver si la leche es fresca: la leche fresca tiene un 0.13–0.16 % de ácido láctico; la que se agria necesita más base.",
  "t4.hard":"El agua dura tiene iones calcio y magnesio que cortan el jabón y dejan sarro en las teteras. El reactivo se une a ellos 1 : 1, así que M₁V₁ = M₂V₂ sigue valiendo.",
  "c.read":"lectura {v} mL","c.lab":"solo en laboratorio","c.end":"punto final","c.moles":"moles de valorante añadidos y moles en el matraz","c.added":"añadidos","c.flask":"en el matraz",
  "q1":"En la pizarra: una muestra de {V2} mL de {an} necesita {V1} mL de {ti} {M1} M para llegar al punto final. ¿Cuál es la concentración de la muestra?",
  "s1a":"n = M₁ × V₁ = {M1} × {V1} ÷ 1000 = {n} moles",
  "s1b":"M₂ = n ÷ V₂ = {n} ÷ ({V2} ÷ 1000) = {M2} M",
  "q2":"¿Cuántos mL de {ti} {M1} M se necesitan para neutralizar {V2} mL de {an} {M2} M?",
  "q3":"10 mL de vinagre necesitan {V} mL de hidróxido de sodio 0.5 M. Halla la concentración de ácido acético en M y en g/L (60 g/mol).",
  "s3b":"g/L = {M} × 60 = {g} g/L ≈ {pc} %",
  "a3":"{g} g/L (cerca de {pc} %)",
  "q4":"Una muestra de 50 mL de agua necesita {V} mL de {ti} 0.01 M. Halla la dureza en mg/L como Ca⁠CO₃ (100 g/mol).",
  "s4b":"mg/L = {M} × 100 × 1000 = {mg} mg/L",
  "a4":"{mg} mg/L como Ca⁠CO₃"
 },
 hi:{
   "sw.cSim":"एक अनुकरण: {M1} M सोडियम हाइड्रॉक्साइड (एक क्षार) ब्यूरेट से {V2} mL दुर्बल अम्ल (सिरके का अम्ल) में टपकता है। अब तक {V1} mL डाला गया है।","sw.cIdea":"<b>pH</b> बताता है कि कोई द्रव कितना अम्लीय (कम) या क्षारीय (अधिक) है। क्षार डालने पर pH धीरे चढ़ता है, फिर अम्ल और क्षार के ठीक बराबर होते ही <b>उछलता</b> है: <b>तुल्यता बिंदु</b>।","sw.cEqAt":"तुल्यता के लिए 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> क्षार चाहिए। हमने {V1} mL डाला है, ठीक उसी बिंदु पर, और pH <b>{pH}</b> है।","sw.cEqNot":"तुल्यता के लिए 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> क्षार चाहिए। हमने {V1} mL डाला है, अभी काफ़ी नहीं, और pH <b>{pH}</b> है।","sw.cEqPast":"तुल्यता के लिए 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> क्षार चाहिए। हमने {V1} mL डाला है, उससे आगे निकल चुके, और pH <b>{pH}</b> है।","sw.cHalf":"आधे रास्ते पर ({vh} mL) pH 4.76 है, इस अम्ल की पहचान। तुल्यता पर pH {phe} है, 7 से ऊपर।","sw.cInd":"फीनॉल्फ्थेलिन, एक रंजक जो pH 8.2 और 10 के बीच गुलाबी होता है, ठीक उछाल पर बदलता है, इसलिए यहाँ यही सही सूचक है। केवल शिक्षक का प्रदर्शन या अनुकरण।","sw.cTry":"करके देखो: \"लगा अनुमापक\" को {Veq} mL से आगे खींचो और pH को वक्र के खड़े भाग पर तेज़ी से चढ़ते देखो।","sw.q_vinegar":"सिरका कितना तेज़ है? एक फ़्लास्क में उसका {V2} mL है।","sw.q_antacid":"एक प्रतिअम्ल गोली कितना अम्ल काट सकती है? उसे {V2} mL पानी में घोला गया है।","sw.q_milk":"क्या दूध खट्टा हो रहा है? एक डेयरी प्रयोगशाला उसका {V2} mL जाँचती है।","sw.q_hard":"नल का पानी कितना कठोर है (कितना कैल्शियम, जो साबुन को रोकता है)? हम {V2} mL जाँचते हैं।","sw.burette":"ब्यूरेट (टोंटी वाली नली) से हम ज्ञात सांद्रता ({M1} M) वाला {ti} बूँद-बूँद डालते हैं।","sw.tit":"<b>अनुमापन</b>: तब तक बूँदें डालो जब तक <b>सूचक</b> (रंग बदलने वाला रंजक) अचानक न बदले, {ind}। उस पल बूँदों ने नमूने को ठीक-ठीक काट दिया है।","sw.took":"इसमें {V1} mL लगा। डाली गई मात्रा: {M1} × {V1} = <b>{n} mmol</b> (मिलीमोल: मोल का हज़ारवाँ भाग)। नमूने में भी इतनी ही मात्रा थी।","sw.str":"नमूने की सांद्रता: {n} ÷ {V2} mL = <b>{M2} M</b>।","sw.tab":"तो गोली में {m} g सोडियम हाइड्रोजन कार्बोनेट था।","sw.means":"इसका अर्थ: {res}।","sw.safe":"प्रयोगशाला का काम केवल चश्मा पहनकर: घर पर कभी रसायन मत मिलाओ।","sw.try":"करके देखो: ब्यूरेट की रीडिंग बदलो: ज़्यादा बूँदें लगना मतलब नमूना ज़्यादा सांद्र है।",
  "ex.curve":"📈 pH वक्र: दुर्बल अम्ल + प्रबल क्षारक (अनुकरण)",
  "v.Vb":"मिलाया गया क्षारक V₁",
  "v.Veq":"तुल्यता V(eq)",
  "v.half":"आधी तुल्यता",
  "v.eqpH":"तुल्यता बिंदु पर pH",
  "v.acid":"फ्लास्क में अम्ल",
  "c.sim":"केवल शिक्षक प्रदर्शन या अनुकरण",
  "c.half":"आधी तुल्यता: pH = pKₐ",
  "c.eq":"तुल्यता बिंदु",
  "c.php":"फीनॉल्फ्थेलिन 8.2–10",
  "c.mo":"मेथिल ऑरेंज 3.1–4.4 ✗ बहुत जल्दी",
  "c.vb":"मिलाए गए क्षारक के mL",
  "cv.t1":"0.10 M एथेनॉइक अम्ल के {V2} mL में {M} M सोडियम हाइड्रॉक्साइड के {V} mL मिलाए गए हैं: pH = {pH}।",
  "cv.t2":"तुल्यता V = 0.10 × {V2} ÷ {M} = {Veq} mL पर है, जहाँ क्षारक के मोल = अम्ल के मोल। वहाँ pH {pHe} है, 7 से अधिक, क्योंकि बचे हुए एथेनोएट आयन दुर्बल क्षारक हैं।",
  "cv.t3":"आधी तुल्यता {Vh} mL पर: आधा अम्ल A⁻ बन चुका है, इसलिए [HA] = [A⁻] और pH = pKₐ = 4.76। वक्र से यह बिंदु पढ़कर रसायनज्ञ pKₐ मापते हैं।",
  "cv.t4":"सूचक: फीनॉल्फ्थेलिन pH 8.2 और 10 के बीच, खड़ी छलाँग के भीतर, रंग बदलता है, इसलिए यह इस अनुमापन के लिए उपयुक्त है; मेथिल ऑरेंज (3.1–4.4) बहुत पहले रंग बदल देगा।",
  "cv.t5":"सुरक्षा: यह केवल चश्मा पहनकर किया गया शिक्षक का प्रदर्शन या अनुकरण है। विद्यार्थी घर पर कभी रसायन न मिलाएँ।",
  "cv.q1":"बोर्ड पर: 0.10 M एथेनॉइक अम्ल (pKₐ = 4.76) के {V2} mL का {M} M सोडियम हाइड्रॉक्साइड से अनुमापन होता है। तुल्यता आयतन, आधी तुल्यता का आयतन और वहाँ pH ज्ञात कीजिए। {V} mL का पाठ्यांक तुल्यता से पहले है या बाद में?",
  "cv.bef":"{V} mL < {Veq} mL: तुल्यता से पहले (बफ़र क्षेत्र)",
  "cv.aft":"{V} mL > {Veq} mL: तुल्यता के बाद (अतिरिक्त क्षारक)",
  "cv.at":"{V} mL = {Veq} mL: तुल्यता पर",
  "cv.a1":"V(eq) = {Veq} mL; आधी तुल्यता {Vh} mL, pH = 4.76",
  "cv.q2":"0.10 M एथेनॉइक अम्ल (pKₐ = 4.76) के 25.0 mL में 0.10 M सोडियम हाइड्रॉक्साइड के {x} mL मिलाए जाते हैं। pH ज्ञात कीजिए।",
  "cv.s2":"बना एथेनोएट = {nA} मिलीमोल, बचा अम्ल = {nHA} मिलीमोल",
  "cv.q3":"किसी अनुमापन का तुल्यता बिंदु pH {p} पर है। कौन-सा सूचक सबसे उपयुक्त है: मेथिल ऑरेंज (3.1–4.4), मेथिल रेड (4.4–6.2), ब्रोमोथाइमॉल ब्लू (6.0–7.6) या फीनॉल्फ्थेलिन (8.2–10.0)?",
  "cv.s3":"वह सूचक चुनिए जिसकी रंग-परिवर्तन सीमा में तुल्यता का pH आता है, वक्र के खड़े भाग पर",
  "cv.i1":"फीनॉल्फ्थेलिन",
  "cv.i2":"ब्रोमोथाइमॉल ब्लू",
  "cv.i3":"मेथिल रेड",
  "gb.t1":"pH वक्र: pH धीरे बढ़ता है, फिर तुल्यता बिंदु पर तेज़ी से उछलता है। दुर्बल अम्ल में आधी तुल्यता पर [HA] = [A⁻], इसलिए pH = pKₐ, और तुल्यता बिंदु 7 से ऊपर होता है। ऐसा सूचक चुनिए जो खड़े भाग पर रंग बदले (दुर्बल अम्ल और प्रबल क्षारक के लिए फीनॉल्फ्थेलिन)।",
  "gb.tq":"0.10 M एथेनॉइक अम्ल (pKₐ = 4.76) के 25.0 mL का {c} M {f} से अनुमापन होता है। तुल्यता पर आयतन, और आधी तुल्यता पर आयतन व pH ज्ञात कीजिए।",
  "gb.ts":"{v} mL पर आधी तुल्यता: [HA] = [A⁻], इसलिए pH = pKₐ = 4.76",
  "gb.ta":"तुल्यता {v} mL पर; आधी तुल्यता {h} mL पर, pH = 4.76",
  "name":"अम्ल–क्षार अनुमापन",
  "fsub":"1 : 1 अभिक्रिया · 1 = ब्यूरेट में अनुमापक, 2 = फ्लास्क में नमूना · अंत बिंदु पर सूचक का रंग बदलता है",
  "idea":"ज्ञात सांद्रता का विलयन बूँद-बूँद डालें जब तक सूचक का रंग न बदले। उस अंत बिंदु पर डाले गए मोल नमूने के मोल के बराबर होते हैं, इसलिए M₁V₁ = M₂V₂ से अज्ञात सांद्रता मिलती है।",
  "p.M1":"अनुमापक की सांद्रता M₁","p.V1":"लगा अनुमापक V₁","p.V2":"नमूने का आयतन V₂",
  "ex.vinegar":"🫙 सिरके की तीव्रता (विद्यालय प्रयोगशाला)","ex.antacid":"💊 एंटासिड गोली की जाँच","ex.milk":"🥛 दूध की अम्लता (डेयरी प्रयोगशाला)","ex.hard":"🚰 जल की कठोरता",
  "u.mol":"मोल","u.n":"मोल","v.ti":"अनुमापक (ब्यूरेट)","v.V1":"अंत बिंदु पर ब्यूरेट पाठ्यांक","v.an":"नमूना (फ्लास्क)","v.res":"परिणाम",
  "ti.vinegar":"सोडियम हाइड्रॉक्साइड","ti.antacid":"हाइड्रोक्लोरिक अम्ल","ti.milk":"सोडियम हाइड्रॉक्साइड","ti.hard":"डाइसोडियम एडिटेट विलयन",
  "an.vinegar":"सिरका (एसिटिक अम्ल)","an.antacid":"एंटासिड (सोडियम हाइड्रोजन कार्बोनेट)","an.milk":"दूध (लैक्टिक अम्ल)","an.hard":"नल का पानी (कैल्शियम आयन)",
  "ind.vinegar":"फिनॉलफ्थेलिन: रंगहीन → गुलाबी","ind.antacid":"मेथिल ऑरेंज: पीला → नारंगी-लाल","ind.milk":"फिनॉलफ्थेलिन: सफ़ेद → हल्का गुलाबी","ind.hard":"इरियोक्रोम ब्लैक: वाइन लाल → नीला",
  "res.vinegar":"{g} g/L एसिटिक अम्ल ≈ {pc} %","res.antacid":"{m} g सोडियम हाइड्रोजन कार्बोनेट","res.milk":"{pc} % लैक्टिक अम्ल","res.hard":"कठोरता {mg} mg/L (Ca⁠CO₃ के रूप में)",
  "t1":"{M1} M {ti} के {V1} mL लगे, इसलिए डाले गए मोल n = {M1} × {V1} ÷ 1000 = {n} मोल; {V2} mL नमूने में भी इतने ही मोल थे।",
  "t2":"M₂ = n ÷ V₂ = {M2} M, यानी {res}।",
  "t3":"पूछिए: यदि नमूना दोगुना ({V2} mL) लें, तो ब्यूरेट पाठ्यांक कितना होगा? ({V1} mL का दोगुना।)",
  "t4.vinegar":"खाने के सिरके में लगभग 5 % एसिटिक अम्ल होता है। प्रयोगशाला में चश्मा पहनते हैं और पहला टिकने वाला गुलाबी रंग देखने के लिए सफ़ेद टाइल रखते हैं।",
  "t4.antacid":"दवा प्रयोगशालाएँ जाँचती हैं कि हर गोली पर्याप्त अम्ल उदासीन करे। यह केवल प्रयोगशाला की जाँच है: घर पर रसायन कभी न मिलाएँ।",
  "t4.milk":"डेयरी ताज़गी जाँचने के लिए अम्लता मापती है: ताज़े दूध में लगभग 0.13–0.16 % लैक्टिक अम्ल होता है; खट्टे होते दूध को अधिक क्षार चाहिए।",
  "t4.hard":"कठोर जल में कैल्शियम और मैग्नीशियम आयन होते हैं जो साबुन का झाग रोकते हैं और केतली में परत छोड़ते हैं। अभिकर्मक इनसे 1 : 1 जुड़ता है, इसलिए M₁V₁ = M₂V₂ लागू होता है।",
  "c.read":"पाठ्यांक {v} mL","c.lab":"केवल प्रयोगशाला","c.end":"अंत बिंदु","c.moles":"डाले गए अनुमापक के मोल और फ्लास्क के मोल","c.added":"डाले गए","c.flask":"फ्लास्क में",
  "q1":"बोर्ड पर: {an} के {V2} mL नमूने को अंत बिंदु तक पहुँचने में {M1} M {ti} के {V1} mL लगते हैं। नमूने की सांद्रता कितनी है?",
  "s1a":"n = M₁ × V₁ = {M1} × {V1} ÷ 1000 = {n} मोल",
  "s1b":"M₂ = n ÷ V₂ = {n} ÷ ({V2} ÷ 1000) = {M2} M",
  "q2":"{M2} M {an} के {V2} mL को उदासीन करने के लिए {M1} M {ti} के कितने mL चाहिए?",
  "q3":"10 mL सिरके के लिए 0.5 M सोडियम हाइड्रॉक्साइड के {V} mL लगते हैं। एसिटिक अम्ल की सांद्रता M और g/L में ज्ञात कीजिए (60 g/मोल)।",
  "s3b":"g/L = {M} × 60 = {g} g/L ≈ {pc} %",
  "a3":"{g} g/L (लगभग {pc} %)",
  "q4":"50 mL जल के नमूने के लिए 0.01 M {ti} के {V} mL लगते हैं। कठोरता mg/L में Ca⁠CO₃ के रूप में ज्ञात कीजिए (100 g/मोल)।",
  "s4b":"mg/L = {M} × 100 × 1000 = {mg} mg/L",
  "a4":"{mg} mg/L (Ca⁠CO₃ के रूप में)"
 },
 te:{
   "sw.cSim":"ఒక అనుకరణ: {M1} M సోడియం హైడ్రాక్సైడ్ (ఒక క్షారం) బ్యూరెట్ నుంచి {V2} mL బలహీన ఆమ్లంలోకి (వెనిగర్‌లోని ఆమ్లం) చుక్కలుగా పడుతుంది. ఇప్పటివరకు {V1} mL కలిపారు.","sw.cIdea":"ద్రవం ఎంత ఆమ్ల (తక్కువ) లేదా క్షార (ఎక్కువ) స్వభావం కలదో <b>pH</b> చెబుతుంది. క్షారం కలిపే కొద్దీ pH నెమ్మదిగా పెరిగి, ఆమ్లం, క్షారం సరిగ్గా రద్దైనప్పుడు <b>ఎగురుతుంది</b>: అదే <b>తుల్యతా బిందువు</b>.","sw.cEqAt":"తుల్యతకు 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> క్షారం కావాలి. మనం {V1} mL కలిపాం, సరిగ్గా ఆ బిందువు వద్ద, pH <b>{pH}</b>.","sw.cEqNot":"తుల్యతకు 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> క్షారం కావాలి. మనం {V1} mL కలిపాం, ఇంకా చాలదు, pH <b>{pH}</b>.","sw.cEqPast":"తుల్యతకు 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> క్షారం కావాలి. మనం {V1} mL కలిపాం, అప్పటికే దాటిపోయాం, pH <b>{pH}</b>.","sw.cHalf":"సగం దూరంలో ({vh} mL) pH 4.76, ఈ ఆమ్లపు గుర్తింపు. తుల్యత వద్ద pH {phe}, 7 కంటే ఎక్కువ.","sw.cInd":"pH 8.2, 10 మధ్య గులాబీగా మారే రంగు అయిన ఫినాఫ్తలీన్ సరిగ్గా ఎగురు వద్దే మారుతుంది, కాబట్టి ఇక్కడ అదే సరైన సూచిక. ఉపాధ్యాయుడి ప్రదర్శన లేదా అనుకరణ మాత్రమే.","sw.cTry":"ప్రయత్నించు: \"వాడిన అనుమాపకం\" ను {Veq} mL దాటి లాగి, pH వక్రం నిటారు భాగంలో దూసుకెళ్లడం చూడు.","sw.q_vinegar":"వెనిగర్ ఎంత గాఢమైనది? ఒక ఫ్లాస్కులో {V2} mL ఉంది.","sw.q_antacid":"ఒక యాంటాసిడ్ బిళ్ల ఎంత ఆమ్లాన్ని రద్దు చేయగలదు? దాన్ని {V2} mL నీటిలో కరిగించారు.","sw.q_milk":"పాలు పులుస్తున్నాయా? ఒక డెయిరీ ప్రయోగశాల {V2} mL పరీక్షిస్తుంది.","sw.q_hard":"కుళాయి నీరు ఎంత కఠినం (సబ్బును అడ్డుకునే కాల్షియం ఎంత)? మనం {V2} mL పరీక్షిస్తాం.","sw.burette":"బ్యూరెట్ (కుళాయి ఉన్న గొట్టం) నుంచి తెలిసిన గాఢత ({M1} M) గల {ti} ను చుక్క చుక్కగా కలుపుతాం.","sw.tit":"<b>అనుమాపనం</b>: ఒక <b>సూచిక</b> (రంగు మార్చే రంజకం) హఠాత్తుగా మారే వరకు చుక్కలు కలుపు, {ind}. ఆ క్షణంలో చుక్కలు నమూనాను సరిగ్గా రద్దు చేశాయి.","sw.took":"దీనికి {V1} mL పట్టింది. కలిపిన పరిమాణం: {M1} × {V1} = <b>{n} mmol</b> (మిల్లీమోల్‌లు: మోల్‌లో వెయ్యో వంతు). నమూనాలోనూ అంతే పరిమాణం ఉంది.","sw.str":"నమూనా గాఢత: {n} ÷ {V2} mL = <b>{M2} M</b>.","sw.tab":"కాబట్టి బిళ్లలో {m} g సోడియం హైడ్రోజన్ కార్బొనేట్ ఉంది.","sw.means":"దీని అర్థం: {res}.","sw.safe":"ప్రయోగశాల పని రక్షణ కళ్లద్దాలతోనే: ఇంట్లో ఎప్పుడూ రసాయనాలు కలపకు.","sw.try":"ప్రయత్నించు: బ్యూరెట్ రీడింగ్‌ను మార్చు: ఎక్కువ చుక్కలు కావాలంటే నమూనా ఎక్కువ గాఢమైనదని అర్థం.",
  "ex.curve":"📈 pH వక్రం: బలహీన ఆమ్లం + బలమైన క్షారం (అనుకరణ)",
  "v.Vb":"కలిపిన క్షారం V₁",
  "v.Veq":"తుల్యత V(eq)",
  "v.half":"సగం తుల్యత",
  "v.eqpH":"తుల్యతా బిందువు వద్ద pH",
  "v.acid":"ఫ్లాస్క్‌లో ఆమ్లం",
  "c.sim":"ఉపాధ్యాయుని ప్రదర్శన లేదా అనుకరణ మాత్రమే",
  "c.half":"సగం తుల్యత: pH = pKₐ",
  "c.eq":"తుల్యతా బిందువు",
  "c.php":"ఫినాఫ్తలీన్ 8.2–10",
  "c.mo":"మిథైల్ ఆరెంజ్ 3.1–4.4 ✗ చాలా ముందుగా",
  "c.vb":"కలిపిన క్షారం mL",
  "cv.t1":"0.10 M ఇథనోయిక్ ఆమ్లం {V2} mL కు {M} M సోడియం హైడ్రాక్సైడ్ {V} mL కలిపారు: pH = {pH}.",
  "cv.t2":"తుల్యత V = 0.10 × {V2} ÷ {M} = {Veq} mL వద్ద; అక్కడ క్షార మోల్‌లు = ఆమ్ల మోల్‌లు. అక్కడ pH {pHe}, 7 కంటే ఎక్కువ, ఎందుకంటే మిగిలిన ఇథనోయేట్ అయాన్లు బలహీన క్షారం.",
  "cv.t3":"సగం తుల్యత {Vh} mL వద్ద: సగం ఆమ్లం A⁻ గా మారింది, కాబట్టి [HA] = [A⁻], pH = pKₐ = 4.76. వక్రం నుండి ఈ బిందువును చదివి రసాయన శాస్త్రవేత్తలు pKₐ కొలుస్తారు.",
  "cv.t4":"సూచికలు: ఫినాఫ్తలీన్ pH 8.2, 10 మధ్య, నిటారు ఎగురులోనే, రంగు మారుతుంది, కాబట్టి ఈ అనుమాపనానికి సరిపోతుంది; మిథైల్ ఆరెంజ్ (3.1–4.4) చాలా ముందుగానే మారుతుంది.",
  "cv.t5":"భద్రత: ఇది కళ్లద్దాలతో ఉపాధ్యాయుడు చేసే ప్రదర్శన లేదా అనుకరణ మాత్రమే. విద్యార్థులు ఇంట్లో ఎప్పుడూ రసాయనాలను కలపకూడదు.",
  "cv.q1":"బోర్డుపై: 0.10 M ఇథనోయిక్ ఆమ్లం (pKₐ = 4.76) {V2} mL ను {M} M సోడియం హైడ్రాక్సైడ్‌తో అనుమాపనం చేశారు. తుల్యత ఘనపరిమాణం, సగం తుల్యత ఘనపరిమాణం, అక్కడి pH కనుగొనండి. {V} mL రీడింగ్ తుల్యతకు ముందా, తర్వాతా?",
  "cv.bef":"{V} mL < {Veq} mL: తుల్యతకు ముందు (బఫర్ ప్రాంతం)",
  "cv.aft":"{V} mL > {Veq} mL: తుల్యత తర్వాత (అధిక క్షారం)",
  "cv.at":"{V} mL = {Veq} mL: తుల్యత వద్ద",
  "cv.a1":"V(eq) = {Veq} mL; సగం తుల్యత {Vh} mL, pH = 4.76",
  "cv.q2":"0.10 M ఇథనోయిక్ ఆమ్లం (pKₐ = 4.76) 25.0 mL కు 0.10 M సోడియం హైడ్రాక్సైడ్ {x} mL కలిపారు. pH కనుగొనండి.",
  "cv.s2":"ఏర్పడిన ఇథనోయేట్ = {nA} మిల్లీమోల్, మిగిలిన ఆమ్లం = {nHA} మిల్లీమోల్",
  "cv.q3":"ఒక అనుమాపనం యొక్క తుల్యతా బిందువు pH {p} వద్ద ఉంది. ఏ సూచిక ఉత్తమం: మిథైల్ ఆరెంజ్ (3.1–4.4), మిథైల్ రెడ్ (4.4–6.2), బ్రోమోథైమాల్ బ్లూ (6.0–7.6) లేదా ఫినాఫ్తలీన్ (8.2–10.0)?",
  "cv.s3":"తుల్యత pH తన రంగు మార్పు పరిధిలో ఉండే సూచికను ఎంచుకోండి, వక్రం నిటారు భాగంలో",
  "cv.i1":"ఫినాఫ్తలీన్",
  "cv.i2":"బ్రోమోథైమాల్ బ్లూ",
  "cv.i3":"మిథైల్ రెడ్",
  "gb.t1":"pH వక్రం: pH నెమ్మదిగా పెరిగి, తుల్యతా బిందువు వద్ద ఒక్కసారిగా ఎగురుతుంది. బలహీన ఆమ్లంలో సగం తుల్యత వద్ద [HA] = [A⁻], కాబట్టి pH = pKₐ, తుల్యతా బిందువు 7 కంటే పైన ఉంటుంది. నిటారు భాగంలో రంగు మారే సూచికను ఎంచుకోండి (బలహీన ఆమ్లం, బలమైన క్షారానికి ఫినాఫ్తలీన్).",
  "gb.tq":"0.10 M ఇథనోయిక్ ఆమ్లం (pKₐ = 4.76) 25.0 mL ను {c} M {f} తో అంశమాపనం చేశారు. తుల్యత వద్ద ఘనపరిమాణం, సగం తుల్యత వద్ద ఘనపరిమాణం, pH కనుగొనండి.",
  "gb.ts":"{v} mL వద్ద సగం తుల్యత: [HA] = [A⁻], కాబట్టి pH = pKₐ = 4.76",
  "gb.ta":"తుల్యత {v} mL వద్ద; సగం తుల్యత {h} mL వద్ద, pH = 4.76",
  "name":"ఆమ్ల–క్షార అనుమాపనం",
  "fsub":"1 : 1 చర్య · 1 = బ్యూరెట్‌లోని అనుమాపకం, 2 = ఫ్లాస్క్‌లోని నమూనా · అంత్య బిందువు వద్ద సూచిక రంగు మారుతుంది",
  "idea":"తెలిసిన గాఢత గల ద్రావణాన్ని సూచిక రంగు మారే వరకు చుక్క చుక్కగా కలపాలి. ఆ అంత్య బిందువు వద్ద కలిపిన మోల్‌లు నమూనాలోని మోల్‌లకు సమానం, కాబట్టి M₁V₁ = M₂V₂ తెలియని గాఢతను ఇస్తుంది.",
  "p.M1":"అనుమాపక గాఢత M₁","p.V1":"వాడిన అనుమాపకం V₁","p.V2":"నమూనా ఘనపరిమాణం V₂",
  "ex.vinegar":"🫙 వెనిగర్ బలం (పాఠశాల ప్రయోగశాల)","ex.antacid":"💊 ఆమ్ల నివారిణి మాత్ర పరీక్ష","ex.milk":"🥛 పాల ఆమ్లత (డెయిరీ ప్రయోగశాల)","ex.hard":"🚰 నీటి కాఠిన్యం",
  "u.mol":"మోల్","u.n":"మోల్","v.ti":"అనుమాపకం (బ్యూరెట్)","v.V1":"అంత్య బిందువు వద్ద బ్యూరెట్ రీడింగ్","v.an":"నమూనా (ఫ్లాస్క్)","v.res":"ఫలితం",
  "ti.vinegar":"సోడియం హైడ్రాక్సైడ్","ti.antacid":"హైడ్రోక్లోరిక్ ఆమ్లం","ti.milk":"సోడియం హైడ్రాక్సైడ్","ti.hard":"డైసోడియం ఎడిటేట్ ద్రావణం",
  "an.vinegar":"వెనిగర్ (ఎసిటిక్ ఆమ్లం)","an.antacid":"ఆమ్ల నివారిణి (సోడియం హైడ్రోజన్ కార్బొనేట్)","an.milk":"పాలు (లాక్టిక్ ఆమ్లం)","an.hard":"కుళాయి నీరు (కాల్షియం అయాన్లు)",
  "ind.vinegar":"ఫినాల్ఫ్తలీన్: రంగులేనిది → గులాబీ","ind.antacid":"మిథైల్ ఆరెంజ్: పసుపు → నారింజ-ఎరుపు","ind.milk":"ఫినాల్ఫ్తలీన్: తెలుపు → లేత గులాబీ","ind.hard":"ఎరియోక్రోమ్ బ్లాక్: వైన్ ఎరుపు → నీలం",
  "res.vinegar":"{g} g/L ఎసిటిక్ ఆమ్లం ≈ {pc} %","res.antacid":"{m} g సోడియం హైడ్రోజన్ కార్బొనేట్","res.milk":"{pc} % లాక్టిక్ ఆమ్లం","res.hard":"కాఠిన్యం {mg} mg/L (Ca⁠CO₃ గా)",
  "t1":"{M1} M {ti} {V1} mL అవసరమైంది, కాబట్టి కలిపిన మోల్‌లు n = {M1} × {V1} ÷ 1000 = {n} మోల్; {V2} mL నమూనాలోనూ అన్నే ఉన్నాయి.",
  "t2":"M₂ = n ÷ V₂ = {M2} M, అంటే {res}.",
  "t3":"అడగండి: నమూనా రెట్టింపు ({V2} mL) తీసుకుంటే బ్యూరెట్ రీడింగ్ ఎంత ఉండాలి? ({V1} mL కు రెట్టింపు.)",
  "t4.vinegar":"వంట వెనిగర్‌లో సుమారు 5 % ఎసిటిక్ ఆమ్లం ఉంటుంది. ప్రయోగశాలలో కళ్లద్దాలు పెట్టుకుని, నిలిచే మొదటి గులాబీ రంగు చూడటానికి తెల్ల టైల్ వాడతాం.",
  "t4.antacid":"ఔషధ ప్రయోగశాలలు ప్రతి మాత్ర తగినంత ఆమ్లాన్ని తటస్థీకరిస్తుందో పరీక్షిస్తాయి. ఇది ప్రయోగశాల పరీక్ష మాత్రమే: ఇంట్లో రసాయనాలు ఎప్పుడూ కలపవద్దు.",
  "t4.milk":"తాజాదనం తెలుసుకోవడానికి డెయిరీలు ఆమ్లతను కొలుస్తాయి: తాజా పాలలో సుమారు 0.13–0.16 % లాక్టిక్ ఆమ్లం; పులుస్తున్న పాలకు ఎక్కువ క్షారం కావాలి.",
  "t4.hard":"కఠిన జలంలో కాల్షియం, మెగ్నీషియం అయాన్లు ఉండి సబ్బు నురగను ఆపుతాయి, కెటిల్‌లో పొర వదులుతాయి. కారకం వాటితో 1 : 1 గా కలుస్తుంది, కాబట్టి M₁V₁ = M₂V₂ వర్తిస్తుంది.",
  "c.read":"రీడింగ్ {v} mL","c.lab":"ప్రయోగశాలలో మాత్రమే","c.end":"అంత్య బిందువు","c.moles":"కలిపిన అనుమాపక మోల్‌లు, ఫ్లాస్క్‌లోని మోల్‌లు","c.added":"కలిపినవి","c.flask":"ఫ్లాస్క్‌లో",
  "q1":"బోర్డుపై: {an} {V2} mL నమూనా అంత్య బిందువుకు చేరడానికి {M1} M {ti} {V1} mL అవసరం. నమూనా గాఢత ఎంత?",
  "s1a":"n = M₁ × V₁ = {M1} × {V1} ÷ 1000 = {n} మోల్",
  "s1b":"M₂ = n ÷ V₂ = {n} ÷ ({V2} ÷ 1000) = {M2} M",
  "q2":"{M2} M {an} {V2} mL ను తటస్థీకరించడానికి {M1} M {ti} ఎన్ని mL కావాలి?",
  "q3":"10 mL వెనిగర్‌కు 0.5 M సోడియం హైడ్రాక్సైడ్ {V} mL అవసరం. ఎసిటిక్ ఆమ్ల గాఢతను M లో, g/L లో కనుగొనండి (60 g/మోల్).",
  "s3b":"g/L = {M} × 60 = {g} g/L ≈ {pc} %",
  "a3":"{g} g/L (సుమారు {pc} %)",
  "q4":"50 mL నీటి నమూనాకు 0.01 M {ti} {V} mL అవసరం. కాఠిన్యాన్ని mg/L లో Ca⁠CO₃ గా కనుగొనండి (100 g/మోల్).",
  "s4b":"mg/L = {M} × 100 × 1000 = {mg} mg/L",
  "a4":"{mg} mg/L (Ca⁠CO₃ గా)"
 },
 ta:{
   "sw.cSim":"ஒரு பாவனை: {M1} M சோடியம் ஹைட்ராக்சைடு (ஒரு காரம்) பியூரெட்டிலிருந்து {V2} mL வலுக்குறைந்த அமிலத்துக்குள் (வினிகரில் உள்ள அமிலம்) சொட்டுகிறது. இதுவரை {V1} mL சேர்க்கப்பட்டுள்ளது.","sw.cIdea":"ஒரு திரவம் எவ்வளவு அமிலத்தன்மை (குறைவு) அல்லது காரத்தன்மை (அதிகம்) உடையது என்பதை <b>pH</b> சொல்கிறது. காரம் சேர்க்கச் சேர்க்க pH மெதுவாக ஏறி, அமிலமும் காரமும் சரியாகச் சமன்படும்போது <b>தாவுகிறது</b>: அதுவே <b>சமானப் புள்ளி</b>.","sw.cEqAt":"சமானத்துக்கு 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> காரம் தேவை. நாம் {V1} mL சேர்த்துள்ளோம், சரியாக அந்தப் புள்ளியில், pH <b>{pH}</b>.","sw.cEqNot":"சமானத்துக்கு 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> காரம் தேவை. நாம் {V1} mL சேர்த்துள்ளோம், இன்னும் போதாது, pH <b>{pH}</b>.","sw.cEqPast":"சமானத்துக்கு 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> காரம் தேவை. நாம் {V1} mL சேர்த்துள்ளோம், ஏற்கெனவே அதைத் தாண்டிவிட்டோம், pH <b>{pH}</b>.","sw.cHalf":"பாதி வழியில் ({vh} mL) pH 4.76, இந்த அமிலத்தின் அடையாளம். சமானத்தில் pH {phe}, 7 க்கு மேல்.","sw.cInd":"pH 8.2 க்கும் 10 க்கும் இடையே இளஞ்சிவப்பாகும் சாயமான பீனாப்தலீன் சரியாகத் தாவலிலேயே மாறுகிறது, எனவே இங்கே அதுவே சரியான நிறங்காட்டி. ஆசிரியர் செய்துகாட்டல் அல்லது பாவனை மட்டுமே.","sw.cTry":"செய்து பார்: \"பயன்பட்ட தரம்பார்ப்பான்\" ஐ {Veq} mL க்கு மேல் இழுத்து, pH வளைவின் செங்குத்தான பகுதியில் பாய்ந்து ஏறுவதைப் பார்.","sw.q_vinegar":"வினிகர் எவ்வளவு வலுவானது? ஒரு குடுவையில் அது {V2} mL உள்ளது.","sw.q_antacid":"ஓர் அமில எதிர்ப்பு மாத்திரை எவ்வளவு அமிலத்தைச் சமன்செய்யும்? அது {V2} mL நீரில் கரைக்கப்பட்டுள்ளது.","sw.q_milk":"பால் புளிக்கிறதா? ஒரு பால்பண்ணை ஆய்வகம் அதில் {V2} mL ஐச் சோதிக்கிறது.","sw.q_hard":"குழாய் நீர் எவ்வளவு கடினமானது (சோப்பைத் தடுக்கும் கால்சியம் எவ்வளவு)? நாம் {V2} mL ஐச் சோதிக்கிறோம்.","sw.burette":"பியூரெட்டிலிருந்து (குழாய் கொண்ட குழல்) தெரிந்த வலிமை ({M1} M) கொண்ட {ti} ஐச் சொட்டுச் சொட்டாகச் சேர்க்கிறோம்.","sw.tit":"<b>தரம்பார்த்தல்</b>: ஒரு <b>நிறங்காட்டி</b> (நிறம் மாறும் சாயம்) திடீரென மாறும் வரை சொட்டுகளைச் சேர், {ind}. அந்த நொடியில் சொட்டுகள் மாதிரியைச் சரியாகச் சமன்செய்துவிட்டன.","sw.took":"இதற்கு {V1} mL ஆனது. சேர்த்த அளவு: {M1} × {V1} = <b>{n} mmol</b> (மில்லிமோல்: மோலின் ஆயிரத்தில் ஒரு பங்கு). மாதிரியிலும் அதே அளவு இருந்தது.","sw.str":"மாதிரியின் வலிமை: {n} ÷ {V2} mL = <b>{M2} M</b>.","sw.tab":"எனவே மாத்திரையில் {m} g சோடியம் ஹைட்ரஜன் கார்பனேட் இருந்தது.","sw.means":"இதன் பொருள்: {res}.","sw.safe":"ஆய்வக வேலை பாதுகாப்புக் கண்ணாடியுடன் மட்டுமே: வீட்டில் ஒருபோதும் வேதிப்பொருள்களைக் கலக்காதே.","sw.try":"செய்து பார்: பியூரெட் அளவீட்டை மாற்று: அதிகச் சொட்டுகள் தேவைப்பட்டால் மாதிரி அதிக வலிமையானது என்று பொருள்.",
  "ex.curve":"📈 pH வளைவு: வலுவற்ற அமிலம் + வலிமையான காரம் (உருவகப்படுத்தல்)",
  "v.Vb":"சேர்த்த காரம் V₁",
  "v.Veq":"சமானம் V(eq)",
  "v.half":"பாதிச் சமானம்",
  "v.eqpH":"சமானப் புள்ளியில் pH",
  "v.acid":"குடுவையில் அமிலம்",
  "c.sim":"ஆசிரியர் செய்முறை அல்லது உருவகப்படுத்தல் மட்டும்",
  "c.half":"பாதிச் சமானம்: pH = pKₐ",
  "c.eq":"சமானப் புள்ளி",
  "c.php":"பீனாப்தலீன் 8.2–10",
  "c.mo":"மெத்தில் ஆரஞ்சு 3.1–4.4 ✗ மிக முன்னதாக",
  "c.vb":"சேர்த்த காரம் mL",
  "cv.t1":"0.10 M எத்தனாயிக் அமிலம் {V2} mL உடன் {M} M சோடியம் ஹைட்ராக்சைடு {V} mL சேர்க்கப்பட்டது: pH = {pH}.",
  "cv.t2":"சமானம் V = 0.10 × {V2} ÷ {M} = {Veq} mL இல்; அங்கே கார மோல்கள் = அமில மோல்கள். அங்கே pH {pHe}, 7 க்கு மேல், ஏனெனில் மீதமுள்ள எத்தனோயேட் அயனிகள் வலுவற்ற காரம்.",
  "cv.t3":"பாதிச் சமானம் {Vh} mL இல்: பாதி அமிலம் A⁻ ஆக மாறியுள்ளது, எனவே [HA] = [A⁻], pH = pKₐ = 4.76. வளைவிலிருந்து இந்தப் புள்ளியைப் படித்து வேதியியலாளர்கள் pKₐ ஐ அளக்கின்றனர்.",
  "cv.t4":"நிறங்காட்டிகள்: பீனாப்தலீன் pH 8.2 க்கும் 10 க்கும் இடையில், செங்குத்துத் தாவலுக்குள், நிறம் மாறுகிறது, எனவே இந்தத் தரம்பார்த்தலுக்குப் பொருந்தும்; மெத்தில் ஆரஞ்சு (3.1–4.4) மிக முன்னதாகவே மாறிவிடும்.",
  "cv.t5":"பாதுகாப்பு: இது கண்ணாடி அணிந்து ஆசிரியர் செய்யும் செய்முறை அல்லது உருவகப்படுத்தல் மட்டுமே. மாணவர்கள் வீட்டில் ஒருபோதும் வேதிப்பொருள்களைக் கலக்கக் கூடாது.",
  "cv.q1":"பலகையில்: 0.10 M எத்தனாயிக் அமிலம் (pKₐ = 4.76) {V2} mL ஐ {M} M சோடியம் ஹைட்ராக்சைடால் தரம்பார்க்கிறோம். சமானக் கனஅளவு, பாதிச் சமானக் கனஅளவு, அங்குள்ள pH ஆகியவற்றைக் கண்டுபிடிக்கவும். {V} mL அளவீடு சமானத்துக்கு முன்பா பின்பா?",
  "cv.bef":"{V} mL < {Veq} mL: சமானத்துக்கு முன் (தாங்கல் பகுதி)",
  "cv.aft":"{V} mL > {Veq} mL: சமானத்துக்குப் பின் (மிகை காரம்)",
  "cv.at":"{V} mL = {Veq} mL: சமானத்தில்",
  "cv.a1":"V(eq) = {Veq} mL; பாதிச் சமானம் {Vh} mL, pH = 4.76",
  "cv.q2":"0.10 M எத்தனாயிக் அமிலம் (pKₐ = 4.76) 25.0 mL உடன் 0.10 M சோடியம் ஹைட்ராக்சைடு {x} mL சேர்க்கப்படுகிறது. pH ஐக் கண்டுபிடிக்கவும்.",
  "cv.s2":"உருவான எத்தனோயேட் = {nA} மில்லிமோல், மீதமுள்ள அமிலம் = {nHA} மில்லிமோல்",
  "cv.q3":"ஒரு தரம்பார்த்தலின் சமானப் புள்ளி pH {p} இல் உள்ளது. எந்த நிறங்காட்டி சிறந்தது: மெத்தில் ஆரஞ்சு (3.1–4.4), மெத்தில் ரெட் (4.4–6.2), புரோமோதைமால் நீலம் (6.0–7.6) அல்லது பீனாப்தலீன் (8.2–10.0)?",
  "cv.s3":"சமான pH தன் நிற மாற்ற வரம்புக்குள் வரும் நிறங்காட்டியைத் தேர்க, வளைவின் செங்குத்தான பகுதியில்",
  "cv.i1":"பீனாப்தலீன்",
  "cv.i2":"புரோமோதைமால் நீலம்",
  "cv.i3":"மெத்தில் ரெட்",
  "gb.t1":"pH வளைவு: pH மெதுவாக உயர்ந்து, சமான நிலைப் புள்ளியில் திடீரெனத் தாவுகிறது. வலுவற்ற அமிலத்தில் பாதிச் சமானத்தில் [HA] = [A⁻], எனவே pH = pKₐ, சமானப் புள்ளி 7 க்கு மேல். செங்குத்தான பகுதியில் நிறம் மாறும் நிறங்காட்டியைத் தேர்க (வலுவற்ற அமிலம், வலிமையான காரத்துக்கு பீனாப்தலீன்).",
  "gb.tq":"0.10 M எத்தனாயிக் அமிலம் (pKₐ = 4.76) 25.0 mL ஐ {c} M {f} கொண்டு தரம்பார்க்கிறோம். சமானத்தில் கனஅளவு, பாதிச் சமானத்தில் கனஅளவும் pH உம் காண்க.",
  "gb.ts":"{v} mL இல் பாதிச் சமானம்: [HA] = [A⁻], எனவே pH = pKₐ = 4.76",
  "gb.ta":"சமானம் {v} mL இல்; பாதிச் சமானம் {h} mL இல், pH = 4.76",
  "name":"அமில–கார தரம்பார்த்தல்",
  "fsub":"1 : 1 வினை · 1 = பியூரெட்டில் உள்ள தரம்பார்ப்பான், 2 = குடுவையில் உள்ள மாதிரி · முடிவு நிலையில் நிறங்காட்டி நிறம் மாறும்",
  "idea":"தெரிந்த செறிவுள்ள கரைசலை நிறங்காட்டி நிறம் மாறும் வரை துளி துளியாகச் சேர்க்கவும். அந்த முடிவு நிலையில் சேர்த்த மோல் மாதிரியின் மோலுக்குச் சமம், எனவே M₁V₁ = M₂V₂ தெரியாத செறிவைத் தருகிறது.",
  "p.M1":"தரம்பார்ப்பான் செறிவு M₁","p.V1":"பயன்பட்ட தரம்பார்ப்பான் V₁","p.V2":"மாதிரியின் கனஅளவு V₂",
  "ex.vinegar":"🫙 வினிகர் வலிமை (பள்ளி ஆய்வகம்)","ex.antacid":"💊 அமில நீக்கி மாத்திரை சோதனை","ex.milk":"🥛 பாலின் அமிலத்தன்மை (பால் ஆய்வகம்)","ex.hard":"🚰 நீரின் கடினத்தன்மை",
  "u.mol":"மோல்","u.n":"மோல்","v.ti":"தரம்பார்ப்பான் (பியூரெட்)","v.V1":"முடிவு நிலையில் பியூரெட் அளவீடு","v.an":"மாதிரி (குடுவை)","v.res":"முடிவு",
  "ti.vinegar":"சோடியம் ஹைட்ராக்சைடு","ti.antacid":"ஹைட்ரோகுளோரிக் அமிலம்","ti.milk":"சோடியம் ஹைட்ராக்சைடு","ti.hard":"டைசோடியம் எடிடேட் கரைசல்",
  "an.vinegar":"வினிகர் (அசிட்டிக் அமிலம்)","an.antacid":"அமில நீக்கி (சோடியம் ஹைட்ரஜன் கார்பனேட்)","an.milk":"பால் (லாக்டிக் அமிலம்)","an.hard":"குழாய் நீர் (கால்சியம் அயனிகள்)",
  "ind.vinegar":"பீனால்ஃப்தலீன்: நிறமற்றது → இளஞ்சிவப்பு","ind.antacid":"மெத்தில் ஆரஞ்சு: மஞ்சள் → ஆரஞ்சு-சிவப்பு","ind.milk":"பீனால்ஃப்தலீன்: வெள்ளை → மங்கிய இளஞ்சிவப்பு","ind.hard":"எரியோகுரோம் கருப்பு: ஒயின் சிவப்பு → நீலம்",
  "res.vinegar":"{g} g/L அசிட்டிக் அமிலம் ≈ {pc} %","res.antacid":"{m} g சோடியம் ஹைட்ரஜன் கார்பனேட்","res.milk":"{pc} % லாக்டிக் அமிலம்","res.hard":"கடினத்தன்மை {mg} mg/L (Ca⁠CO₃ ஆக)",
  "t1":"{M1} M {ti} {V1} mL தேவைப்பட்டது, எனவே சேர்த்த மோல் n = {M1} × {V1} ÷ 1000 = {n} மோல்; {V2} mL மாதிரியிலும் அதே அளவு இருந்தது.",
  "t2":"M₂ = n ÷ V₂ = {M2} M, அதாவது {res}.",
  "t3":"கேளுங்கள்: மாதிரியை இரு மடங்கு ({V2} mL) எடுத்தால் பியூரெட் அளவீடு எவ்வளவு இருக்கும்? ({V1} mL இன் இரு மடங்கு.)",
  "t4.vinegar":"சமையல் வினிகரில் சுமார் 5 % அசிட்டிக் அமிலம் உள்ளது. ஆய்வகத்தில் கண்ணாடி அணிந்து, நிலைக்கும் முதல் இளஞ்சிவப்பைக் காண வெள்ளை ஓடு வைக்கிறோம்.",
  "t4.antacid":"மருந்து ஆய்வகங்கள் ஒவ்வொரு மாத்திரையும் போதுமான அமிலத்தை நடுநிலையாக்குகிறதா எனச் சோதிக்கின்றன. இது ஆய்வகச் சோதனை மட்டுமே: வீட்டில் வேதிப்பொருட்களை ஒருபோதும் கலக்காதீர்கள்.",
  "t4.milk":"புத்துணர்வைச் சோதிக்க பால் பண்ணைகள் அமிலத்தன்மையை அளக்கின்றன: புதிய பாலில் சுமார் 0.13–0.16 % லாக்டிக் அமிலம்; புளிக்கும் பாலுக்கு அதிக காரம் தேவை.",
  "t4.hard":"கடின நீரில் கால்சியம், மெக்னீசியம் அயனிகள் சோப்பு நுரையைத் தடுக்கின்றன, கெட்டிலில் படிவம் விடுகின்றன. வினைப்பொருள் அவற்றுடன் 1 : 1 இணைகிறது, எனவே M₁V₁ = M₂V₂ பொருந்தும்.",
  "c.read":"அளவீடு {v} mL","c.lab":"ஆய்வகத்தில் மட்டும்","c.end":"முடிவு நிலை","c.moles":"சேர்த்த தரம்பார்ப்பான் மோல், குடுவையில் உள்ள மோல்","c.added":"சேர்த்தது","c.flask":"குடுவையில்",
  "q1":"பலகையில்: {an} {V2} mL மாதிரி முடிவு நிலையை அடைய {M1} M {ti} {V1} mL தேவை. மாதிரியின் செறிவு என்ன?",
  "s1a":"n = M₁ × V₁ = {M1} × {V1} ÷ 1000 = {n} மோல்",
  "s1b":"M₂ = n ÷ V₂ = {n} ÷ ({V2} ÷ 1000) = {M2} M",
  "q2":"{M2} M {an} {V2} mL ஐ நடுநிலையாக்க {M1} M {ti} எத்தனை mL தேவை?",
  "q3":"10 mL வினிகருக்கு 0.5 M சோடியம் ஹைட்ராக்சைடு {V} mL தேவை. அசிட்டிக் அமிலச் செறிவை M இலும் g/L இலும் காண்க (60 g/மோல்).",
  "s3b":"g/L = {M} × 60 = {g} g/L ≈ {pc} %",
  "a3":"{g} g/L (சுமார் {pc} %)",
  "q4":"50 mL நீர் மாதிரிக்கு 0.01 M {ti} {V} mL தேவை. கடினத்தன்மையை mg/L இல் Ca⁠CO₃ ஆகக் காண்க (100 g/மோல்).",
  "s4b":"mg/L = {M} × 100 × 1000 = {mg} mg/L",
  "a4":"{mg} mg/L (Ca⁠CO₃ ஆக)"
 },
 kn:{
   "sw.cSim":"ಒಂದು ಅನುಕರಣೆ: {M1} M ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ (ಒಂದು ಪ್ರತ್ಯಾಮ್ಲ) ಬ್ಯೂರೆಟ್‌ನಿಂದ {V2} mL ದುರ್ಬಲ ಆಮ್ಲಕ್ಕೆ (ವಿನೆಗರ್‌ನ ಆಮ್ಲ) ತೊಟ್ಟಿಕ್ಕುತ್ತದೆ. ಇಲ್ಲಿಯವರೆಗೆ {V1} mL ಸೇರಿಸಲಾಗಿದೆ.","sw.cIdea":"ದ್ರವ ಎಷ್ಟು ಆಮ್ಲೀಯ (ಕಡಿಮೆ) ಅಥವಾ ಪ್ರತ್ಯಾಮ್ಲೀಯ (ಹೆಚ್ಚು) ಎಂದು <b>pH</b> ಹೇಳುತ್ತದೆ. ಪ್ರತ್ಯಾಮ್ಲ ಸೇರಿಸಿದಂತೆ pH ನಿಧಾನವಾಗಿ ಏರಿ, ಆಮ್ಲ ಮತ್ತು ಪ್ರತ್ಯಾಮ್ಲ ಸರಿಯಾಗಿ ರದ್ದಾದಾಗ <b>ಜಿಗಿಯುತ್ತದೆ</b>: ಅದೇ <b>ಸಮಾನತಾ ಬಿಂದು</b>.","sw.cEqAt":"ಸಮಾನತೆಗೆ 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> ಪ್ರತ್ಯಾಮ್ಲ ಬೇಕು. ನಾವು {V1} mL ಸೇರಿಸಿದ್ದೇವೆ, ಸರಿಯಾಗಿ ಆ ಬಿಂದುವಿನಲ್ಲಿ, pH <b>{pH}</b>.","sw.cEqNot":"ಸಮಾನತೆಗೆ 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> ಪ್ರತ್ಯಾಮ್ಲ ಬೇಕು. ನಾವು {V1} mL ಸೇರಿಸಿದ್ದೇವೆ, ಇನ್ನೂ ಸಾಲದು, pH <b>{pH}</b>.","sw.cEqPast":"ಸಮಾನತೆಗೆ 0.10 × {V2} ÷ {M1} = <b>{Veq} mL</b> ಪ್ರತ್ಯಾಮ್ಲ ಬೇಕು. ನಾವು {V1} mL ಸೇರಿಸಿದ್ದೇವೆ, ಆಗಲೇ ಅದನ್ನು ದಾಟಿದ್ದೇವೆ, pH <b>{pH}</b>.","sw.cHalf":"ಅರ್ಧ ದಾರಿಯಲ್ಲಿ ({vh} mL) pH 4.76, ಈ ಆಮ್ಲದ ಗುರುತು. ಸಮಾನತೆಯಲ್ಲಿ pH {phe}, 7 ಕ್ಕಿಂತ ಹೆಚ್ಚು.","sw.cInd":"pH 8.2 ಮತ್ತು 10 ರ ನಡುವೆ ಗುಲಾಬಿಯಾಗುವ ಬಣ್ಣಕಾರಕ ಫೀನಾಲ್ಫ್ಥಲೀನ್ ಸರಿಯಾಗಿ ಜಿಗಿತದಲ್ಲೇ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಅದೇ ಸರಿಯಾದ ಸೂಚಕ. ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಅಥವಾ ಅನುಕರಣೆ ಮಾತ್ರ.","sw.cTry":"ಮಾಡಿ ನೋಡು: \"ಬಳಸಿದ ಟೈಟ್ರೆಂಟ್\" ಅನ್ನು {Veq} mL ಮೀರಿ ಎಳೆದು, pH ವಕ್ರದ ಕಡಿದಾದ ಭಾಗದಲ್ಲಿ ಚಿಮ್ಮಿ ಏರುವುದನ್ನು ನೋಡು.","sw.q_vinegar":"ವಿನೆಗರ್ ಎಷ್ಟು ಪ್ರಬಲ? ಒಂದು ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಅದು {V2} mL ಇದೆ.","sw.q_antacid":"ಒಂದು ಆಂಟಾಸಿಡ್ ಮಾತ್ರೆ ಎಷ್ಟು ಆಮ್ಲವನ್ನು ರದ್ದುಮಾಡಬಲ್ಲದು? ಅದನ್ನು {V2} mL ನೀರಿನಲ್ಲಿ ಕರಗಿಸಲಾಗಿದೆ.","sw.q_milk":"ಹಾಲು ಹುಳಿಯಾಗುತ್ತಿದೆಯೇ? ಒಂದು ಡೈರಿ ಪ್ರಯೋಗಾಲಯ ಅದರ {V2} mL ಪರೀಕ್ಷಿಸುತ್ತದೆ.","sw.q_hard":"ನಲ್ಲಿ ನೀರು ಎಷ್ಟು ಗಡಸು (ಸಾಬೂನನ್ನು ತಡೆಯುವ ಕ್ಯಾಲ್ಸಿಯಂ ಎಷ್ಟು)? ನಾವು {V2} mL ಪರೀಕ್ಷಿಸುತ್ತೇವೆ.","sw.burette":"ಬ್ಯೂರೆಟ್‌ನಿಂದ (ನಲ್ಲಿ ಇರುವ ಕೊಳವೆ) ತಿಳಿದ ಸಾಂದ್ರತೆಯ ({M1} M) {ti} ಅನ್ನು ಹನಿ ಹನಿಯಾಗಿ ಸೇರಿಸುತ್ತೇವೆ.","sw.tit":"<b>ಟೈಟ್ರೇಶನ್</b>: ಒಂದು <b>ಸೂಚಕ</b> (ಬಣ್ಣ ಬದಲಿಸುವ ಬಣ್ಣಕಾರಕ) ಥಟ್ಟನೆ ಬದಲಾಗುವವರೆಗೆ ಹನಿಗಳನ್ನು ಸೇರಿಸು, {ind}. ಆ ಕ್ಷಣದಲ್ಲಿ ಹನಿಗಳು ಮಾದರಿಯನ್ನು ಸರಿಯಾಗಿ ರದ್ದುಮಾಡಿವೆ.","sw.took":"ಇದಕ್ಕೆ {V1} mL ಬೇಕಾಯಿತು. ಸೇರಿಸಿದ ಪ್ರಮಾಣ: {M1} × {V1} = <b>{n} mmol</b> (ಮಿಲಿಮೋಲ್: ಮೋಲ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ). ಮಾದರಿಯಲ್ಲೂ ಅಷ್ಟೇ ಪ್ರಮಾಣ ಇತ್ತು.","sw.str":"ಮಾದರಿಯ ಸಾಂದ್ರತೆ: {n} ÷ {V2} mL = <b>{M2} M</b>.","sw.tab":"ಆದ್ದರಿಂದ ಮಾತ್ರೆಯಲ್ಲಿ {m} g ಸೋಡಿಯಂ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್ ಇತ್ತು.","sw.means":"ಇದರ ಅರ್ಥ: {res}.","sw.safe":"ಪ್ರಯೋಗಾಲಯದ ಕೆಲಸ ರಕ್ಷಣಾ ಕನ್ನಡಕದೊಂದಿಗೆ ಮಾತ್ರ: ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ರಾಸಾಯನಿಕಗಳನ್ನು ಬೆರೆಸಬೇಡ.","sw.try":"ಮಾಡಿ ನೋಡು: ಬ್ಯೂರೆಟ್ ಓದುವಿಕೆ ಬದಲಿಸು: ಹೆಚ್ಚು ಹನಿಗಳು ಬೇಕಾದರೆ ಮಾದರಿ ಹೆಚ್ಚು ಸಾಂದ್ರ ಎಂದರ್ಥ.",
  "ex.curve":"📈 pH ವಕ್ರ: ದುರ್ಬಲ ಆಮ್ಲ + ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲ (ಅನುಕರಣೆ)",
  "v.Vb":"ಸೇರಿಸಿದ ಪ್ರತ್ಯಾಮ್ಲ V₁",
  "v.Veq":"ಸಮಾನತೆ V(eq)",
  "v.half":"ಅರ್ಧ ಸಮಾನತೆ",
  "v.eqpH":"ಸಮಾನತಾ ಬಿಂದುವಿನಲ್ಲಿ pH",
  "v.acid":"ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ ಆಮ್ಲ",
  "c.sim":"ಶಿಕ್ಷಕರ ಪ್ರದರ್ಶನ ಅಥವಾ ಅನುಕರಣೆ ಮಾತ್ರ",
  "c.half":"ಅರ್ಧ ಸಮಾನತೆ: pH = pKₐ",
  "c.eq":"ಸಮಾನತಾ ಬಿಂದು",
  "c.php":"ಫೀನಾಲ್ಫ್ಥಲೀನ್ 8.2–10",
  "c.mo":"ಮೀಥೈಲ್ ಆರೆಂಜ್ 3.1–4.4 ✗ ತುಂಬಾ ಬೇಗ",
  "c.vb":"ಸೇರಿಸಿದ ಪ್ರತ್ಯಾಮ್ಲ mL",
  "cv.t1":"0.10 M ಎಥನೋಯಿಕ್ ಆಮ್ಲ {V2} mL ಗೆ {M} M ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ {V} mL ಸೇರಿಸಲಾಗಿದೆ: pH = {pH}.",
  "cv.t2":"ಸಮಾನತೆ V = 0.10 × {V2} ÷ {M} = {Veq} mL ನಲ್ಲಿ; ಅಲ್ಲಿ ಪ್ರತ್ಯಾಮ್ಲದ ಮೋಲ್‌ಗಳು = ಆಮ್ಲದ ಮೋಲ್‌ಗಳು. ಅಲ್ಲಿ pH {pHe}, 7 ಕ್ಕಿಂತ ಹೆಚ್ಚು, ಏಕೆಂದರೆ ಉಳಿದ ಎಥನೋಯೇಟ್ ಅಯಾನುಗಳು ದುರ್ಬಲ ಪ್ರತ್ಯಾಮ್ಲ.",
  "cv.t3":"ಅರ್ಧ ಸಮಾನತೆ {Vh} mL ನಲ್ಲಿ: ಅರ್ಧ ಆಮ್ಲ A⁻ ಆಗಿದೆ, ಆದ್ದರಿಂದ [HA] = [A⁻], pH = pKₐ = 4.76. ವಕ್ರದಿಂದ ಈ ಬಿಂದುವನ್ನು ಓದಿ ರಸಾಯನಶಾಸ್ತ್ರಜ್ಞರು pKₐ ಅಳೆಯುತ್ತಾರೆ.",
  "cv.t4":"ಸೂಚಕಗಳು: ಫೀನಾಲ್ಫ್ಥಲೀನ್ pH 8.2 ಮತ್ತು 10 ರ ನಡುವೆ, ಕಡಿದಾದ ಜಿಗಿತದೊಳಗೆ, ಬಣ್ಣ ಬದಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಈ ಟೈಟ್ರೇಶನ್‌ಗೆ ಸೂಕ್ತ; ಮೀಥೈಲ್ ಆರೆಂಜ್ (3.1–4.4) ತುಂಬಾ ಬೇಗ ಬದಲಾಗುತ್ತದೆ.",
  "cv.t5":"ಸುರಕ್ಷತೆ: ಇದು ಕನ್ನಡಕ ಧರಿಸಿ ಶಿಕ್ಷಕರು ಮಾಡುವ ಪ್ರದರ್ಶನ ಅಥವಾ ಅನುಕರಣೆ ಮಾತ್ರ. ವಿದ್ಯಾರ್ಥಿಗಳು ಮನೆಯಲ್ಲಿ ಎಂದಿಗೂ ರಾಸಾಯನಿಕಗಳನ್ನು ಬೆರೆಸಬಾರದು.",
  "cv.q1":"ಫಲಕದಲ್ಲಿ: 0.10 M ಎಥನೋಯಿಕ್ ಆಮ್ಲ (pKₐ = 4.76) {V2} mL ಅನ್ನು {M} M ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್‌ನಿಂದ ಟೈಟ್ರೇಟ್ ಮಾಡಲಾಗುತ್ತದೆ. ಸಮಾನತೆಯ ಗಾತ್ರ, ಅರ್ಧ ಸಮಾನತೆಯ ಗಾತ್ರ ಮತ್ತು ಅಲ್ಲಿನ pH ಕಂಡುಹಿಡಿಯಿರಿ. {V} mL ಓದು ಸಮಾನತೆಗೆ ಮೊದಲೋ ನಂತರವೋ?",
  "cv.bef":"{V} mL < {Veq} mL: ಸಮಾನತೆಗೆ ಮೊದಲು (ಬಫರ್ ಪ್ರದೇಶ)",
  "cv.aft":"{V} mL > {Veq} mL: ಸಮಾನತೆಯ ನಂತರ (ಹೆಚ್ಚುವರಿ ಪ್ರತ್ಯಾಮ್ಲ)",
  "cv.at":"{V} mL = {Veq} mL: ಸಮಾನತೆಯಲ್ಲಿ",
  "cv.a1":"V(eq) = {Veq} mL; ಅರ್ಧ ಸಮಾನತೆ {Vh} mL, pH = 4.76",
  "cv.q2":"0.10 M ಎಥನೋಯಿಕ್ ಆಮ್ಲ (pKₐ = 4.76) 25.0 mL ಗೆ 0.10 M ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ {x} mL ಸೇರಿಸಲಾಗಿದೆ. pH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "cv.s2":"ಉಂಟಾದ ಎಥನೋಯೇಟ್ = {nA} ಮಿಲಿಮೋಲ್, ಉಳಿದ ಆಮ್ಲ = {nHA} ಮಿಲಿಮೋಲ್",
  "cv.q3":"ಒಂದು ಟೈಟ್ರೇಶನ್‌ನ ಸಮಾನತಾ ಬಿಂದು pH {p} ನಲ್ಲಿದೆ. ಯಾವ ಸೂಚಕ ಉತ್ತಮ: ಮೀಥೈಲ್ ಆರೆಂಜ್ (3.1–4.4), ಮೀಥೈಲ್ ರೆಡ್ (4.4–6.2), ಬ್ರೋಮೋಥೈಮಾಲ್ ಬ್ಲೂ (6.0–7.6) ಅಥವಾ ಫೀನಾಲ್ಫ್ಥಲೀನ್ (8.2–10.0)?",
  "cv.s3":"ಸಮಾನತೆಯ pH ತನ್ನ ಬಣ್ಣ ಬದಲಾವಣೆ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಬರುವ ಸೂಚಕವನ್ನು ಆರಿಸಿ, ವಕ್ರದ ಕಡಿದಾದ ಭಾಗದಲ್ಲಿ",
  "cv.i1":"ಫೀನಾಲ್ಫ್ಥಲೀನ್",
  "cv.i2":"ಬ್ರೋಮೋಥೈಮಾಲ್ ಬ್ಲೂ",
  "cv.i3":"ಮೀಥೈಲ್ ರೆಡ್",
  "gb.t1":"pH ವಕ್ರ: pH ನಿಧಾನವಾಗಿ ಏರಿ, ಸಮಾನತಾ ಬಿಂದುವಿನಲ್ಲಿ ತೀವ್ರವಾಗಿ ಜಿಗಿಯುತ್ತದೆ. ದುರ್ಬಲ ಆಮ್ಲದಲ್ಲಿ ಅರ್ಧ ಸಮಾನತೆಯಲ್ಲಿ [HA] = [A⁻], ಆದ್ದರಿಂದ pH = pKₐ, ಸಮಾನತಾ ಬಿಂದು 7 ಕ್ಕಿಂತ ಮೇಲೆ. ಕಡಿದಾದ ಭಾಗದಲ್ಲಿ ಬಣ್ಣ ಬದಲಿಸುವ ಸೂಚಕ ಆರಿಸಿ (ದುರ್ಬಲ ಆಮ್ಲ, ಪ್ರಬಲ ಪ್ರತ್ಯಾಮ್ಲಕ್ಕೆ ಫೀನಾಲ್ಫ್ಥಲೀನ್).",
  "gb.tq":"0.10 M ಎಥನೋಯಿಕ್ ಆಮ್ಲ (pKₐ = 4.76) 25.0 mL ಅನ್ನು {c} M {f} ನಿಂದ ಟೈಟ್ರೇಟ್ ಮಾಡಲಾಗಿದೆ. ಸಮಾನತೆಯಲ್ಲಿ ಗಾತ್ರ, ಅರ್ಧ ಸಮಾನತೆಯಲ್ಲಿ ಗಾತ್ರ ಮತ್ತು pH ಕಂಡುಹಿಡಿಯಿರಿ.",
  "gb.ts":"{v} mL ನಲ್ಲಿ ಅರ್ಧ ಸಮಾನತೆ: [HA] = [A⁻], ಆದ್ದರಿಂದ pH = pKₐ = 4.76",
  "gb.ta":"ಸಮಾನತೆ {v} mL ನಲ್ಲಿ; ಅರ್ಧ ಸಮಾನತೆ {h} mL ನಲ್ಲಿ, pH = 4.76",
  "name":"ಆಮ್ಲ–ಪ್ರತ್ಯಾಮ್ಲ ಟೈಟ್ರೇಶನ್",
  "fsub":"1 : 1 ಕ್ರಿಯೆ · 1 = ಬ್ಯೂರೆಟ್‌ನಲ್ಲಿರುವ ಟೈಟ್ರೆಂಟ್, 2 = ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿರುವ ಮಾದರಿ · ಅಂತ್ಯ ಬಿಂದುವಿನಲ್ಲಿ ಸೂಚಕದ ಬಣ್ಣ ಬದಲಾಗುತ್ತದೆ",
  "idea":"ತಿಳಿದ ಸಾರತೆಯ ದ್ರಾವಣವನ್ನು ಸೂಚಕದ ಬಣ್ಣ ಬದಲಾಗುವವರೆಗೆ ಹನಿ ಹನಿಯಾಗಿ ಸೇರಿಸಿ. ಆ ಅಂತ್ಯ ಬಿಂದುವಿನಲ್ಲಿ ಸೇರಿಸಿದ ಮೋಲ್ ಮಾದರಿಯ ಮೋಲ್‌ಗೆ ಸಮ, ಆದ್ದರಿಂದ M₁V₁ = M₂V₂ ತಿಳಿಯದ ಸಾರತೆಯನ್ನು ಕೊಡುತ್ತದೆ.",
  "p.M1":"ಟೈಟ್ರೆಂಟ್ ಸಾರತೆ M₁","p.V1":"ಬಳಸಿದ ಟೈಟ್ರೆಂಟ್ V₁","p.V2":"ಮಾದರಿಯ ಗಾತ್ರ V₂",
  "ex.vinegar":"🫙 ವಿನೆಗರ್ ಸಾಮರ್ಥ್ಯ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.antacid":"💊 ಆಮ್ಲಶಾಮಕ ಮಾತ್ರೆ ಪರೀಕ್ಷೆ","ex.milk":"🥛 ಹಾಲಿನ ಆಮ್ಲೀಯತೆ (ಡೈರಿ ಪ್ರಯೋಗಾಲಯ)","ex.hard":"🚰 ನೀರಿನ ಗಡಸುತನ",
  "u.mol":"ಮೋಲ್","u.n":"ಮೋಲ್","v.ti":"ಟೈಟ್ರೆಂಟ್ (ಬ್ಯೂರೆಟ್)","v.V1":"ಅಂತ್ಯ ಬಿಂದುವಿನಲ್ಲಿ ಬ್ಯೂರೆಟ್ ಓದು","v.an":"ಮಾದರಿ (ಫ್ಲಾಸ್ಕ್)","v.res":"ಫಲಿತಾಂಶ",
  "ti.vinegar":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್","ti.antacid":"ಹೈಡ್ರೋಕ್ಲೋರಿಕ್ ಆಮ್ಲ","ti.milk":"ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್","ti.hard":"ಡೈಸೋಡಿಯಂ ಎಡಿಟೇಟ್ ದ್ರಾವಣ",
  "an.vinegar":"ವಿನೆಗರ್ (ಅಸಿಟಿಕ್ ಆಮ್ಲ)","an.antacid":"ಆಮ್ಲಶಾಮಕ (ಸೋಡಿಯಂ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್)","an.milk":"ಹಾಲು (ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ)","an.hard":"ನಲ್ಲಿ ನೀರು (ಕ್ಯಾಲ್ಸಿಯಂ ಅಯಾನುಗಳು)",
  "ind.vinegar":"ಫೀನಾಲ್ಫ್ತಲೀನ್: ಬಣ್ಣರಹಿತ → ಗುಲಾಬಿ","ind.antacid":"ಮೀಥೈಲ್ ಆರೆಂಜ್: ಹಳದಿ → ಕಿತ್ತಳೆ-ಕೆಂಪು","ind.milk":"ಫೀನಾಲ್ಫ್ತಲೀನ್: ಬಿಳಿ → ತಿಳಿ ಗುಲಾಬಿ","ind.hard":"ಎರಿಯೋಕ್ರೋಮ್ ಕಪ್ಪು: ವೈನ್ ಕೆಂಪು → ನೀಲಿ",
  "res.vinegar":"{g} g/L ಅಸಿಟಿಕ್ ಆಮ್ಲ ≈ {pc} %","res.antacid":"{m} g ಸೋಡಿಯಂ ಹೈಡ್ರೋಜನ್ ಕಾರ್ಬೊನೇಟ್","res.milk":"{pc} % ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ","res.hard":"ಗಡಸುತನ {mg} mg/L (Ca⁠CO₃ ಆಗಿ)",
  "t1":"{M1} M {ti} ನ {V1} mL ಬೇಕಾಯಿತು, ಆದ್ದರಿಂದ ಸೇರಿಸಿದ ಮೋಲ್ n = {M1} × {V1} ÷ 1000 = {n} ಮೋಲ್; {V2} mL ಮಾದರಿಯಲ್ಲೂ ಅಷ್ಟೇ ಇತ್ತು.",
  "t2":"M₂ = n ÷ V₂ = {M2} M, ಅಂದರೆ {res}.",
  "t3":"ಕೇಳಿ: ಮಾದರಿಯನ್ನು ಎರಡರಷ್ಟು ({V2} mL) ತೆಗೆದುಕೊಂಡರೆ ಬ್ಯೂರೆಟ್ ಓದು ಎಷ್ಟು? ({V1} mL ನ ಎರಡರಷ್ಟು.)",
  "t4.vinegar":"ಅಡುಗೆ ವಿನೆಗರ್‌ನಲ್ಲಿ ಸುಮಾರು 5 % ಅಸಿಟಿಕ್ ಆಮ್ಲವಿದೆ. ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಕನ್ನಡಕ ಧರಿಸಿ, ಉಳಿಯುವ ಮೊದಲ ಗುಲಾಬಿ ಬಣ್ಣ ನೋಡಲು ಬಿಳಿ ಟೈಲ್ ಇಡುತ್ತೇವೆ.",
  "t4.antacid":"ಔಷಧ ಪ್ರಯೋಗಾಲಯಗಳು ಪ್ರತಿ ಮಾತ್ರೆ ಸಾಕಷ್ಟು ಆಮ್ಲವನ್ನು ತಟಸ್ಥಗೊಳಿಸುತ್ತದೆಯೇ ಎಂದು ಪರೀಕ್ಷಿಸುತ್ತವೆ. ಇದು ಪ್ರಯೋಗಾಲಯ ಪರೀಕ್ಷೆ ಮಾತ್ರ: ಮನೆಯಲ್ಲಿ ರಾಸಾಯನಿಕಗಳನ್ನು ಎಂದಿಗೂ ಬೆರೆಸಬೇಡಿ.",
  "t4.milk":"ತಾಜಾತನ ತಿಳಿಯಲು ಡೈರಿಗಳು ಆಮ್ಲೀಯತೆ ಅಳೆಯುತ್ತವೆ: ತಾಜಾ ಹಾಲಿನಲ್ಲಿ ಸುಮಾರು 0.13–0.16 % ಲ್ಯಾಕ್ಟಿಕ್ ಆಮ್ಲ; ಹುಳಿಯಾಗುತ್ತಿರುವ ಹಾಲಿಗೆ ಹೆಚ್ಚು ಪ್ರತ್ಯಾಮ್ಲ ಬೇಕು.",
  "t4.hard":"ಗಡಸು ನೀರಿನಲ್ಲಿ ಕ್ಯಾಲ್ಸಿಯಂ, ಮೆಗ್ನೀಸಿಯಂ ಅಯಾನುಗಳು ಸಾಬೂನಿನ ನೊರೆ ತಡೆಯುತ್ತವೆ, ಕೆಟಲ್‌ನಲ್ಲಿ ಪದರ ಬಿಡುತ್ತವೆ. ಕಾರಕ ಅವುಗಳೊಂದಿಗೆ 1 : 1 ಸೇರುತ್ತದೆ, ಆದ್ದರಿಂದ M₁V₁ = M₂V₂ ಅನ್ವಯಿಸುತ್ತದೆ.",
  "c.read":"ಓದು {v} mL","c.lab":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಮಾತ್ರ","c.end":"ಅಂತ್ಯ ಬಿಂದು","c.moles":"ಸೇರಿಸಿದ ಟೈಟ್ರೆಂಟ್ ಮೋಲ್, ಫ್ಲಾಸ್ಕ್‌ನ ಮೋಲ್","c.added":"ಸೇರಿಸಿದ್ದು","c.flask":"ಫ್ಲಾಸ್ಕ್‌ನಲ್ಲಿ",
  "q1":"ಫಲಕದಲ್ಲಿ: {an} ನ {V2} mL ಮಾದರಿ ಅಂತ್ಯ ಬಿಂದು ತಲುಪಲು {M1} M {ti} ನ {V1} mL ಬೇಕು. ಮಾದರಿಯ ಸಾರತೆ ಎಷ್ಟು?",
  "s1a":"n = M₁ × V₁ = {M1} × {V1} ÷ 1000 = {n} ಮೋಲ್",
  "s1b":"M₂ = n ÷ V₂ = {n} ÷ ({V2} ÷ 1000) = {M2} M",
  "q2":"{M2} M {an} ನ {V2} mL ತಟಸ್ಥಗೊಳಿಸಲು {M1} M {ti} ಎಷ್ಟು mL ಬೇಕು?",
  "q3":"10 mL ವಿನೆಗರ್‌ಗೆ 0.5 M ಸೋಡಿಯಂ ಹೈಡ್ರಾಕ್ಸೈಡ್ {V} mL ಬೇಕು. ಅಸಿಟಿಕ್ ಆಮ್ಲದ ಸಾರತೆಯನ್ನು M ಮತ್ತು g/L ನಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ (60 g/ಮೋಲ್).",
  "s3b":"g/L = {M} × 60 = {g} g/L ≈ {pc} %",
  "a3":"{g} g/L (ಸುಮಾರು {pc} %)",
  "q4":"50 mL ನೀರಿನ ಮಾದರಿಗೆ 0.01 M {ti} {V} mL ಬೇಕು. ಗಡಸುತನವನ್ನು mg/L ನಲ್ಲಿ Ca⁠CO₃ ಆಗಿ ಕಂಡುಹಿಡಿಯಿರಿ (100 g/ಮೋಲ್).",
  "s4b":"mg/L = {M} × 100 × 1000 = {mg} mg/L",
  "a4":"{mg} mg/L (Ca⁠CO₃ ಆಗಿ)"
 }
},
kw:{
  en:{law:["titration","titrate","titrated","burette","end point","endpoint","phenolphthalein","methyl orange","neutralise","neutralize"],
    ex:{curve:["titration curve", "ph curve", "half-equivalence", "half equivalence"],vinegar:["vinegar","acetic acid"],antacid:["antacid tablet","antacid","methyl orange"],milk:["milk acidity","acidity of milk","dairy","milk","lactic acid"],hard:["water hardness","hard water","hardness","edta"]},
    param:{V1:["titre"]},
    molar:["molar","mol/l"],endp:["end point","endpoint","needs","needed","required","burette reading","titre","uses","used","takes","took","reading"],rb:[]},
  es:{law:["valoración","titulación","bureta","punto final","fenolftaleína","neutralizar"],
    ex:{curve:["curva de valoración", "curva de ph", "semiequivalencia"],vinegar:["vinagre","ácido acético"],antacid:["antiácido","tableta antiácida"],milk:["acidez de la leche","leche","lácteo","ácido láctico"],hard:["dureza del agua","agua dura","dureza","edta"]},
    param:{V1:["volumen gastado"]},
    molar:["molar"],endp:["punto final","se gastan","gastó","se necesitan","necesita","consume","lectura"],rb:["valoración","titulación"]},
  hi:{law:["अनुमापन","ब्यूरेट","अंत बिंदु","फिनॉलफ्थेलिन","मेथिल ऑरेंज"],
    ex:{curve:["अनुमापन वक्र", "ph वक्र", "आधी तुल्यता"],vinegar:["सिरका","सिरके","एसिटिक अम्ल"],antacid:["एंटासिड","गोली"],milk:["दूध की अम्लता","दूध","डेयरी","लैक्टिक"],hard:["कठोरता","कठोर जल","कठोर पानी"]},
    param:{V1:["ब्यूरेट पाठ्यांक"]},
    molar:["मोलर"],endp:["अंत बिंदु","अंतिम बिंदु","लगे","लगा","लगी","आवश्यक"],rb:["अनुमापन","ब्यूरेट","अंत बिंदु","फिनॉलफ्थेलिन"]},
  te:{law:["అనుమాపనం","టైట్రేషన్","బ్యూరెట్","అంత్య బిందువు","ఫినాల్ఫ్తలీన్","తటస్థీకర"],
    ex:{curve:["అనుమాపన వక్రం", "ph వక్రం", "సగం తుల్యత"],vinegar:["వెనిగర్","ఎసిటిక్ ఆమ్ల"],antacid:["ఆమ్ల నివారిణి","యాంటాసిడ్","మాత్ర"],milk:["పాల ఆమ్లత","పాలు","డెయిరీ","లాక్టిక్"],hard:["కాఠిన్యం","కఠిన జల","కఠిన నీ"]},
    param:{V1:["బ్యూరెట్ రీడింగ్"]},
    molar:["మోలార్"],endp:["అంత్య బిందువు","అవసరం","పట్టింది"],rb:["అనుమాపనం","టైట్రేషన్","బ్యూరెట్","అంత్య బిందువు"]},
  ta:{law:["தரம்பார்த்தல்","டைட்ரேஷன்","பியூரெட்","முடிவு நிலை","பீனால்ஃப்தலீன்","நடுநிலையாக்"],
    ex:{curve:["தரம்பார்த்தல் வளைவு", "ph வளைவு", "பாதிச் சமான"],vinegar:["வினிகர்","அசிட்டிக் அமில"],antacid:["அமில நீக்கி","மாத்திரை"],milk:["பாலின் அமிலத்தன்மை","பால்","பால் பண்ணை","லாக்டிக்"],hard:["கடினத்தன்மை","கடின நீர்"]},
    param:{V1:["பியூரெட் அளவீடு"]},
    molar:["மோலார்"],endp:["முடிவு நிலை","தேவைப்பட்டது","தேவை"],rb:["தரம்பார்த்தல்","டைட்ரேஷன்","பியூரெட்","முடிவு நிலை"]},
  kn:{law:["ಟೈಟ್ರೇಶನ್","ಅನುಮಾಪನ","ಬ್ಯೂರೆಟ್","ಅಂತ್ಯ ಬಿಂದು","ಫೀನಾಲ್ಫ್ತಲೀನ್","ತಟಸ್ಥಗೊಳಿಸ"],
    ex:{curve:["ಟೈಟ್ರೇಶನ್ ವಕ್ರ", "ph ವಕ್ರ", "ಅರ್ಧ ಸಮಾನತೆ"],vinegar:["ವಿನೆಗರ್","ಅಸಿಟಿಕ್ ಆಮ್ಲ"],antacid:["ಆಮ್ಲಶಾಮಕ","ಮಾತ್ರೆ"],milk:["ಹಾಲಿನ ಆಮ್ಲೀಯತೆ","ಹಾಲು","ಡೈರಿ","ಲ್ಯಾಕ್ಟಿಕ್"],hard:["ಗಡಸುತನ","ಗಡಸು ನೀರು"]},
    param:{V1:["ಬ್ಯೂರೆಟ್ ಓದು"]},
    molar:["ಮೋಲಾರ್"],endp:["ಅಂತ್ಯ ಬಿಂದು","ಬೇಕಾಯಿತು","ಬೇಕು"],rb:["ಟೈಟ್ರೇಶನ್","ಅನುಮಾಪನ","ಬ್ಯೂರೆಟ್","ಅಂತ್ಯ ಬಿಂದು"]}
}
});
})(window.TB);
