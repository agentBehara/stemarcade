// Capacitors (Q = CV, E = ½CV²) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='capacitor', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const fm=x=>{ const a=Math.abs(x); return a>0&&a<0.01?fmt(x,Math.min(8,2-Math.floor(Math.log10(a)))):fmt(x); };
const N='(\\d+(?:\\.\\d+)?)';
const ONE='C', PAR='C₁ ∥ C₂ → C₁ + C₂', SER='C₁ — C₂ → C₁C₂ ÷ (C₁ + C₂)', KS=['1','2.25','6','80'], E0=8.85e-12;   // combination; dielectric constant K: air, polythene, mica, water
const cmOf=p=>p&&(p.cm===PAR||p.cm===SER)?p.cm:ONE, kOf=p=>{ const k=+(p&&p.K); return isFinite(k)&&k>=1?k:1; };
const UF=new RegExp(N+'\\s*(µf|μf|uf|microfarad\\w*|microfaradios?|माइक्रोफैरड|మైక్రోఫారడ\\S*|மைக்ரோஃபாரட்|ಮೈಕ್ರೋಫ್ಯಾರಡ್)');
const NF=new RegExp(N+'\\s*(nf|nanofarad\\w*)(?![a-z])'), PF=new RegExp(N+'\\s*(pf|picofarad\\w*)(?![a-z])'), MF=new RegExp(N+'\\s*(mf|millifarad\\w*)(?![a-z])');
const FF=new RegExp(N+'\\s*(f|farads?|faradios?)(?![a-z°])');
// dielectric slab between plates: molecules polarise (+ ends towards the − plate), induced charges cut the field to E₀ ÷ K
function slab(c,xL,xR,top,ph,K,t,done){
  c.fillStyle=K>=50?'rgba(66,165,245,0.35)':'rgba(255,213,79,0.35)'; c.fillRect(xL+4,top+6,xR-xL-8,ph-12);
  const tilt=done?0:0.15*Math.sin(t*2), n=Math.max(3,Math.floor(ph/34));
  for(let i=0;i<n;i++) for(let j=0;j<2;j++){ const x=xL+22+j*(xR-xL-44), y=top+18+i*(ph-36)/Math.max(n-1,1);
    c.save(); c.translate(x,y); c.rotate(tilt); c.fillStyle='#42a5f5'; c.beginPath(); c.arc(-7,0,5,0,7); c.fill(); c.fillStyle='#ef5350'; c.beginPath(); c.arc(7,0,5,0,7); c.fill(); c.restore(); }
  label(c,'K = '+fmt(K),(xL+xR)/2,top+ph+22,THEME.fric,14);
}
// two capacitors in series or in parallel, in the same place as the single one
function drawCombo(c,p,r,prog,ink){
  const cy=280, cap=(x,y,h,lab,sub)=>{ c.fillStyle='#b0bec5'; c.fillRect(x-12,y-h/2,8,h); c.fillRect(x+4,y-h/2,8,h); label(c,lab,x,y-h/2-18,ink,14); label(c,sub,x,y+h/2+18,THEME.vel,13);
    c.globalAlpha=prog; arrow(c,x-3,y,x+3,y,THEME.vel,null,2); c.globalAlpha=1; };
  c.strokeStyle=ink; c.lineWidth=3;
  if(r.cm===SER){ c.beginPath(); c.moveTo(410,cy); c.lineTo(453,cy); c.moveTo(467,cy); c.lineTo(553,cy); c.moveTo(567,cy); c.lineTo(620,cy); c.stroke();
    if(r.K>1){ c.fillStyle='rgba(255,213,79,0.5)'; c.fillRect(456,cy-45,8,90); }
    cap(460,cy,90,'C₁ = '+fmt(r.C1)+' µF','V₁ = '+fm(r.V1*prog)+' V'); cap(560,cy,70,'C₂ = '+fmt(r.C2)+' µF','V₂ = '+fm(r.V2*prog)+' V'); }
  else { const y1=cy-62, y2=cy+62; c.beginPath(); c.moveTo(410,cy); c.lineTo(440,cy); c.moveTo(440,y1); c.lineTo(440,y2); c.moveTo(440,y1); c.lineTo(508,y1); c.moveTo(522,y1); c.lineTo(590,y1); c.moveTo(440,y2); c.lineTo(508,y2); c.moveTo(522,y2); c.lineTo(590,y2);
    c.moveTo(590,y1); c.lineTo(590,y2); c.moveTo(590,cy); c.lineTo(620,cy); c.stroke();
    if(r.K>1){ c.fillStyle='rgba(255,213,79,0.5)'; c.fillRect(511,y1-25,3,50); }
    cap(515,y1,50,'C₁ = '+fmt(r.C1)+' µF','Q₁ = '+fm(r.Q1*1000*prog)+' mC'); cap(515,y2,50,'C₂ = '+fmt(r.C2)+' µF','Q₂ = '+fm(r.Q2*1000*prog)+' mC'); }
}
TB.topic({
id:ID, subj:'phy', ord:14.6, short:"Q = CV · E = ½CV²",
hint:["volt"],
route:[{re:'capacitor|capacitance|condensador|\\bfarad|faradio|\\d\\s*(µ|μ|u|n|p)f\\b|q\\s*=\\s*c\\s*v|½\\s*c\\s*v|cv²|cv2', kw:'cb2', s:12}],
formula:'Q = C × V · E = ½ C V²',
params:{ C:{l:'p.C',u:'µF',min:0.1,max:5000,step:0.1}, V:{l:'p.V',u:'V',min:1,max:5000,step:0.5,kind:'volt'},
  cm:{l:'p.cm',choice:[ONE,PAR,SER]}, C2:{l:'p.C2',u:'µF',min:0.1,max:5000,step:0.1}, K:{l:'p.K',choice:KS} },
examples:[
  {id:'flash',set:{C:150,V:330,cm:ONE,C2:100,K:'1'}},
  {id:'defib',set:{C:200,V:1700,cm:ONE,C2:100,K:'1'}},
  {id:'fan',set:{C:2.5,V:230,cm:ONE,C2:100,K:'1'}},
  {id:'lab',set:{C:1000,V:9,cm:ONE,C2:100,K:'1'}},
  {id:'caraudio',set:{C:1000,V:14,cm:PAR,C2:2200,K:'1'}},
  {id:'repair',set:{C:10,V:12,cm:SER,C2:15,K:'1'}},
  {id:'tank',set:{C:0.1,V:5,cm:ONE,C2:100,K:'80'}}
],
calc(p){ const cm=cmOf(p), K=kOf(p), C1=K*p.C, C2=Math.max(+p.C2||0.1,0.1), Ct=cm===PAR?C1+C2:cm===SER?C1*C2/(C1+C2):C1;
  const Q=Ct*1e-6*p.V, E=0.5*Ct*1e-6*p.V*p.V;
  return {Q,E,h:E/9.8,cm,K,C1,C2,Ct,V1:cm===SER?Q/(C1*1e-6):p.V,V2:cm===SER?Q/(C2*1e-6):p.V,Q1:cm===PAR?C1*1e-6*p.V:Q,Q2:cm===PAR?C2*1e-6*p.V:Q,pf:K*E0*0.01/0.001*1e12}; },
vals(p,r,ex){ const ex2=r.cm===SER?[[tx('v.V1'),fm(r.V1)+' V · '+fm(r.V2)+' V']]:r.cm===PAR?[[tx('v.Q12'),fm(r.Q1*1000)+' mC · '+fm(r.Q2*1000)+' mC']]:[];
  return [[tx('v.C'),fmt(r.Ct)+' µF'],...ex2,...(r.K>1?[[tx('v.K'),'K = '+fmt(r.K)+' → C = K × C₀']]:[]),[tx('v.V'),fmt(p.V)+' V'],[tx('v.Q'),r.Q<1?fm(r.Q*1000)+' mC':fm(r.Q)+' C'],[tx('v.E'),fm(r.E)+' J'],[tx('v.h'),fm(r.h)+' m']]; },
simple(p,r,ex){ const id=ex.id, out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const V=fmt(p.V), C0=fmt(p.C), C1=fmt(r.C1), C2=fmt(r.C2), Ct=fmt(r.Ct), K=fmt(r.K), mat={2.25:'polythene plastic',6:'mica',80:'water'}[r.K]||'material';
  const what={flash:'A camera flash',defib:'A hospital defibrillator',fan:'A ceiling fan',lab:'A school lab circuit',caraudio:'A car-audio system',repair:'A repair bench',tank:'A farm tank water-level sensor'}[id]||'A circuit';
  out.push(`${what} uses `+(r.cm===ONE?`a ${C0} µF capacitor`:`two capacitors, ${C0} µF and ${C2} µF, joined ${r.cm===PAR?'side by side (in parallel)':'one after the other (in series)'}`)
    +` (µF, microfarads: how much charge it holds for each volt), charged to ${V} V (volts: the electric push)`+(r.K>1?`, with ${mat} between the plates`:'')+`.`);
  out.push(`A <b>capacitor</b> is two metal plates with a thin gap. Push charge onto it and it <b>stores</b> it, like a tiny, very fast battery. More capacitance or more voltage means more charge and more energy.`);
  if(r.K>1) out.push(`The ${mat} (K = ${K}) makes it hold more: ${K} × ${C0} ${eq(r.K*p.C,C1)} ${C1} µF.`);
  if(r.cm===PAR) out.push(`Side by side, capacitances <b>add</b>: ${C1} + ${C2} ${eq(pr(C1)+pr(C2),Ct)} ${Ct} µF. Both get the full ${V} V.`);
  else if(r.cm===SER) out.push(`One after the other, the total is <b>less</b> than either: ${C1} × ${C2} ÷ (${C1} + ${C2}) ${eq(pr(C1)*pr(C2)/(pr(C1)+pr(C2)),Ct)} ${Ct} µF. The ${V} V splits: ${fm(r.V1)} V and ${fm(r.V2)} V.`);
  const qu=r.Q<1e-5?[1e6,' µC (microcoulombs: millionths of a coulomb)','']:r.Q<1?[1000,' mC (millicoulombs: thousandths of a coulomb)',' ÷ 1,000']:[1,' C (coulombs)',' ÷ 1,000,000'], qx=r.Q*qu[0], Q=fm(qx)+qu[1], sm=r.E<0.001;
  const Es=sm?fm(r.E*1e6)+' µJ (microjoules: millionths of a joule)':fm(r.E)+' J (joules)', xE=sm?0.5*pr(Ct)*p.V*p.V:0.5*pr(Ct)*p.V*p.V/1e6;
  out.push(`Charge = ${Ct} × ${V}${qu[2]} ${eq(pr(Ct)*p.V*qu[0]/1e6,fm(qx))} <b>${Q}</b>. Energy = ½ × ${Ct} × ${V} × ${V}${sm?'':' ÷ 1,000,000'} ${eq(xE,Es.split(' ')[0])} <b>${Es}</b>`+(r.h>=1e-5?`, enough to lift 1 kg by ${r.h<0.01?fm(r.h*1000)+' mm':fm(r.h)+' m'}.`:'.'));
  if(id==='defib') out.push(`Its voltage can kill: only trained staff use it, or, in an emergency, anyone following a public machine's spoken instructions while help is called.`);
  else if(p.V>50) out.push(`Above 50 V a charged capacitor can kill, even after switch-off: only a licensed electrician should handle it.`);
  else if(id==='lab') out.push(`Big capacitors can stay charged, so discharge them safely before touching.`);
  out.push(`Try it: double the voltage and watch the energy stored become 4 times bigger.`);
  return out; },
talk(p,r,ex){ const o={V:fmt(p.V),C:fmt(r.Ct),C1:fmt(r.C1),C2:fmt(r.C2),Q:fm(r.Q*1000),V1:fm(r.V1),V2:fm(r.V2),Q1:fm(r.Q1*1000),Q2:fm(r.Q2*1000),K:fmt(r.K),C0:fmt(p.C),pf:fmt(r.pf)};
  const out=[tx('t1',{V:fmt(p.V),C:fmt(r.Ct),Q:fm(r.Q*1000)}), tx('t2',{E:fm(r.E)}), tx('t3'), tx('t4.'+ex.id), tx('t5',o)];
  if(r.cm!==ONE) out.push(tx(r.cm===SER?'t6s':'t6p',o)); if(r.K>1) out.push(tx('t7',o)); return out; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, P=5, u=done?1:(t%P)/P, prog=done?1:1-Math.exp(-6*u), ink=THEME.ink, id=ex.id;
  sky(c,W,H);
  // the example's own objects
  if(id==='flash'){ c.fillStyle='#5d4037'; c.fillRect(0,470,W,70); c.fillStyle='#263238'; rr(c,60,440,120,70,10); c.fill(); c.fillStyle='#90caf9'; c.beginPath(); c.arc(120,478,22,0,7); c.fill(); c.fillStyle='#eceff1'; rr(c,82,410,56,28,5); c.fill();
    if(!done&&u>0.93){ c.fillStyle='rgba(255,255,255,0.55)'; c.fillRect(0,0,W,H); } }
  else if(id==='defib'){ c.fillStyle='#80cbc4'; c.fillRect(0,470,W,70); c.fillStyle='#ff8f00'; rr(c,50,430,140,80,10); c.fill(); c.fillStyle='#212121'; rr(c,64,442,112,36,6); c.fill();
    c.strokeStyle='#76ff03'; c.lineWidth=2; c.beginPath(); for(let i=0;i<=56;i++){ const x=68+i*1.9, ph=((i+(done?0:t*30))%28); const y=460-(ph>12&&ph<15?14:ph>=15&&ph<17?-8:0); if(i) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke();
    c.fillStyle='#eceff1'; rr(c,205,470,40,26,6); c.fill(); rr(c,255,470,40,26,6); c.fill(); }
  else if(id==='fan'){ c.fillStyle='#d7ccc8'; c.fillRect(0,0,W,20); c.fillStyle='#795548'; c.fillRect(176,20,8,26); const a=done?0.3:t*(2+6*prog);
    c.save(); c.translate(180,56); c.fillStyle='#a1887f'; for(let k=0;k<3;k++){ c.rotate(2.094); c.beginPath(); c.ellipse(52,0,52,10,0.15,0,7); c.fill(); } c.restore(); c.fillStyle='#5d4037'; c.beginPath(); c.arc(180,56,12,0,7); c.fill(); }
  else if(id==='caraudio'){ c.fillStyle='#455a64'; c.fillRect(0,505,W,35); c.fillStyle='#c62828'; rr(c,40,450,250,50,18); c.fill(); rr(c,90,425,140,34,14); c.fill();
    c.fillStyle='#212121'; [90,240].forEach(x=>{ c.beginPath(); c.arc(x,503,18,0,7); c.fill(); }); const b=done?0:3*Math.abs(Math.sin(t*8)); c.fillStyle='#90a4ae'; c.beginPath(); c.arc(165,473,12+b,0,7); c.fill(); }
  else if(id==='repair'){ c.fillStyle='#6d4c41'; c.fillRect(0,470,W,70); c.fillStyle='#8d6e63'; c.fillRect(30,455,320,18); c.strokeStyle='#ffb300'; c.lineWidth=6; c.beginPath(); c.moveTo(250,440); c.lineTo(330,410); c.stroke();
    c.fillStyle='#90a4ae'; c.fillRect(326,404,14,10); c.fillStyle='#1565c0'; [60,95,130].forEach(x=>{ rr(c,x,432,22,22,4); c.fill(); }); }
  else if(id==='tank'){ c.fillStyle='#7cb342'; c.fillRect(0,480,W,60); c.fillStyle='#b0bec5'; rr(c,30,420,330,70,8); c.fill(); const lv=done?0.7:0.45+0.25*(0.5+0.5*Math.sin(t*0.8));
    c.fillStyle='rgba(30,136,229,0.75)'; c.fillRect(36,490-64*lv,318,64*lv-6); c.fillStyle='#546e7a'; c.fillRect(170,425,6,60); c.fillRect(186,425,6,60); }
  else { c.fillStyle='#8d6e63'; c.fillRect(0,470,W,70); c.fillStyle='#fafafa'; rr(c,60,440,170,40,6); c.fill(); c.fillStyle='#e0e0e0'; for(let i=0;i<14;i++) c.fillRect(70+i*11,450,4,4);
    c.fillStyle='#d50000'; c.globalAlpha=0.35+0.65*prog; c.beginPath(); c.arc(200,430,10,0,7); c.fill(); c.globalAlpha=1; }
  // Q–V graph: the area under the line is the stored energy
  const gx=70, gy=400, gw=220, gh=190, vx=gw*prog;
  c.fillStyle='rgba(255,201,77,0.35)'; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+vx,gy); c.lineTo(gx+vx,gy-gh*prog); c.closePath(); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-14); c.lineTo(gx,gy); c.lineTo(gx+gw+14,gy); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+gw,gy-gh); c.stroke();
  label(c,'Q',gx,gy-gh-26,ink,15); label(c,'V',gx+gw+26,gy,ink,15); label(c,'E = ½QV',gx+gw*0.62,gy-28,THEME.gold,15);
  // capacitor, wires and battery
  const cy=280, ph=clamp(90+35*Math.log10(p.C/0.1),90,250), xL=470, xR=560, top=cy-ph/2;
  c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(xL,cy); c.lineTo(410,cy); c.lineTo(410,440); c.lineTo(490,440); c.moveTo(540,440); c.lineTo(620,440); c.lineTo(620,cy); c.lineTo(xR+10,cy); c.stroke();
  c.fillStyle=ink; c.fillRect(490,420,5,40); c.fillRect(535,428,5,24); label(c,fmt(p.V)+' V',515,470,ink,15);
  if(r.cm!==ONE){ drawCombo(c,p,r,prog,ink); }
  else {
  if(r.K>1) slab(c,xL,xR,top,ph,r.K,t,done);
  c.fillStyle='#b0bec5'; c.fillRect(xL-10,top,10,ph); c.fillRect(xR,top,10,ph);
  const qf=clamp((Math.log10(Math.max(r.Q*1e6,0.1))+1)/8,0.1,1), ns=Math.round((3+10*qf)*prog);
  c.font='800 18px '+CF; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<ns;i++){ const y=top+ph*(i+0.5)/Math.max(ns,1); c.fillStyle='#ef5350'; c.fillText('+',xL-22,y); c.fillStyle='#42a5f5'; c.fillText('−',xR+22,y); }
  c.globalAlpha=prog; for(let i=1;i<=4;i++){ const y=top+ph*i/5; arrow(c,xL+6,y,xR-6,y,THEME.vel,null,2); } c.globalAlpha=1;
  if(!done&&prog<0.98){ c.fillStyle='#42a5f5'; for(let k=0;k<6;k++){ const s=((t*0.9+k/6)%1); let x,y;   // electrons: off the left plate towards the battery, from the battery onto the right plate
      if(k%2===0){ const L=s; x=L<0.3?xL-L/0.3*(xL-410):410; y=L<0.3?cy:cy+(L-0.3)/0.7*(440-cy); } else { const L=s; x=L<0.6?620:620-(L-0.6)/0.4*(620-xR-10); y=L<0.6?440-L/0.6*(440-cy):cy; }
      c.beginPath(); c.arc(x,y,5,0,7); c.fill(); } }
  }
  label(c,prog<0.98?tx('c.charging'):'✔ '+tx('c.full'),515,top-26,prog<0.98?THEME.fric:THEME.good,16);
  label(c,'V = '+fmt(p.V*prog)+' V',515,top-58,ink,15);
  // energy meter, log scale 10⁻⁸ … 10⁵ J
  const mx=820, mt=170, mb=430, lev=clamp((Math.log10(Math.max(r.E,1e-9))+8)/13,0.02,1), f=lev*prog*prog;
  c.fillStyle=THEME.grid; rr(c,mx,mt,40,mb-mt,8); c.fill(); c.fillStyle=THEME.force; rr(c,mx,mb-(mb-mt)*f,40,(mb-mt)*f,8); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.strokeRect(mx,mt,40,mb-mt);
  label(c,'E = '+fm(r.E)+' J',mx+20,mt-20,THEME.force,16); label(c,tx('c.energy'),mx+20,mb+22,THEME.muted,14);
  readout(c,[(r.cm===PAR?'C = C₁ + C₂ = ':r.cm===SER?'1/C = 1/C₁ + 1/C₂ → C = ':r.K>1?'C = K × C₀ = ':'C = ')+fmt(r.Ct)+' µF','V = '+fmt(p.V)+' V','Q = C × V = '+(r.Q<1?fm(r.Q*1000)+' mC':fm(r.Q)+' C'),'E = ½ C V² = '+fm(r.E)+' J'],W-330,12);
},
problems(p,r,ex){
  const pre=r.cm===PAR?[`C = C₁ + C₂ = ${fmt(r.C1)} + ${fmt(r.C2)} = ${fmt(r.Ct)} µF`]:r.cm===SER?[`C = C₁C₂ ÷ (C₁ + C₂) = ${fmt(r.C1)} × ${fmt(r.C2)} ÷ ${fmt(r.C1+r.C2)} = ${fmt(r.Ct)} µF`]:r.K>1?[`C = K × C₀ = ${fmt(r.K)} × ${fmt(p.C)} = ${fmt(r.Ct)} µF`]:[];
  const qk=r.cm===PAR?'q1p':r.cm===SER?'q1s':r.K>1?'q1k':'q1';
  const cur={from:true,q:tx(qk,{C:fmt(p.C),C1:fmt(r.C1),C2:fmt(r.C2),K:fmt(r.K),V:fmt(p.V)}),steps:[...pre,'Q = C × V',`Q = ${fmt(r.Ct)} × 10⁻⁶ × ${fmt(p.V)} = ${fm(r.Q)} C`,`E = ½ × ${fmt(r.Ct)} × 10⁻⁶ × ${fmt(p.V)}²`],ans:`Q = ${fm(r.Q)} C, E = ${fm(r.E)} J`};
  const Q2=pick([[10,5,2000],[20,10,2000],[47,100,470],[3,6,500],[66,300,220]]);
  const q2={q:tx('q2',{Q:Q2[0],V:Q2[1]}),steps:['C = Q ÷ V',`C = ${Q2[0]} × 10⁻³ ÷ ${Q2[1]} = ${fm(Q2[0]/1000/Q2[1])} F`],ans:`C = ${Q2[2]} µF`};
  const C3=pick([100,150,200]), V3=pick([1000,1500,2000]), E3=0.5*C3*1e-6*V3*V3;
  const q3={q:tx('q3',{C:C3,V:V3}),steps:['E = ½ C V²',`E = ½ × ${C3} × 10⁻⁶ × ${V3}²`],ans:`E = ${fmt(E3)} J`};
  const Q4=pick([[4.5,100,300],[9,200,300],[4,50,400],[10,125,400],[10,80,500]]);
  const q4={q:tx('q4',{E:Q4[0],C:Q4[1]}),steps:['V = √(2E ÷ C)',`V = √(2 × ${Q4[0]} ÷ (${Q4[1]} × 10⁻⁶)) = √${fmt(2*Q4[0]/Q4[1]*1e6)}`],ans:`V = ${Q4[2]} V`};
  const s5=pick([[3,6,2],[2,6,1.5],[4,12,3],[6,12,4]]), V5=pick([12,18,24]), Q5=s5[2]*V5;
  const q5={q:tx('q5',{a:s5[0],b:s5[1],V:V5}),steps:['1/C = 1/C₁ + 1/C₂',`C = ${s5[0]} × ${s5[1]} ÷ (${s5[0]} + ${s5[1]}) = ${fmt(s5[2])} µF`,`Q = C × V = ${fmt(s5[2])} × ${V5} = ${fmt(Q5)} µC`,`V₁ = Q ÷ C₁ = ${fmt(Q5/s5[0])} V,  V₂ = Q ÷ C₂ = ${fmt(Q5/s5[1])} V`],ans:`C = ${fmt(s5[2])} µF · V₁ = ${fmt(Q5/s5[0])} V, V₂ = ${fmt(Q5/s5[1])} V`};
  const a6=pick([100,220,470]), b6=pick([330,1000]), V6=pick([9,12]);
  const q6={q:tx('q6',{a:a6,b:b6,V:V6}),steps:['C = C₁ + C₂',`C = ${a6} + ${b6} = ${a6+b6} µF`,`E = ½ × ${a6+b6} × 10⁻⁶ × ${V6}²`],ans:`C = ${a6+b6} µF · E = ${fmt(0.5*(a6+b6)*1e-6*V6*V6,3)} J`};
  const A7=pick([50,100,200]), d7=pick([0.5,1,2]), K7=pick([2.25,6]), C7=K7*E0*A7*1e-4/(d7*1e-3)*1e12;
  const q7={q:tx('q7',{A:A7,d:d7,K:K7}),steps:['C = Kε₀A ÷ d',`C = ${K7} × 8.85 × 10⁻¹² × ${A7} × 10⁻⁴ ÷ (${d7} × 10⁻³)`],ans:`C = ${fmt(C7)} pF`};
  const C8=pick([10,20,50]), V8=pick([100,200]), K8=pick([2,4,5]);
  const q8={q:tx('q8',{C:C8,V:V8,K:K8}),steps:[tx('s8'),`C = ${K8} × ${C8} = ${K8*C8} µF,  V = ${V8} ÷ ${K8} = ${fmt(V8/K8)} V`,`E = ½CV²: ${fmt(0.5*C8*1e-6*V8*V8,3)} J → ${fmt(0.5*C8*1e-6*V8*V8/K8,3)} J`],ans:`V = ${fmt(V8/K8)} V · E = ${fmt(0.5*C8*1e-6*V8*V8/K8,3)} J`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let m;
  const KW=x.KW||{}, has=l=>x.has(q,l||[]);
  if(has(KW.ser)) setP('cm',SER,tx('p.cm')+' = '+SER); else if(has(KW.par)) setP('cm',PAR,tx('p.cm')+' = '+PAR);
  if(has(KW.water)) setP('K','80','K = 80'); else if(has(KW.mica)) setP('K','6','K = 6'); else if(has(KW.poly)) setP('K','2.25','K = 2.25');
  const all=[...q.matchAll(new RegExp(UF.source,'g'))];
  if(all.length>1){ setP('C',+all[0][1]); take(+all[0][1]); setP('C2',+all[1][1],'C₂ = '+all[1][1]+' µF'); take(+all[1][1]); }
  else if((m=UF.exec(q))){ setP('C',+m[1]); take(+m[1]); }
  else if((m=NF.exec(q))){ setP('C',+m[1]/1000,'C = '+m[1]+' nF'); take(+m[1]); }
  else if((m=PF.exec(q))){ setP('C',+m[1]/1e6,'C = '+m[1]+' pF'); take(+m[1]); }
  else if((m=MF.exec(q))){ setP('C',+m[1]*1000); take(+m[1]); }
  else if((m=FF.exec(q))){ setP('C',+m[1]*1e6); take(+m[1]); }
  const vs=x.byKind('volt'); if(vs[0]) setP('V',vs[0].v*vs[0].f);
},
tests:[
  ["en","camera flash: a 150 µF capacitor charged to 330 V, how much energy is stored?","flash",{"C":150,"V":330}],
  ["en","defibrillator capacitor 200 µF at 1.7 kV","defib",{"C":200,"V":1700}],
  ["en","ceiling fan capacitor 2.5 uF on 230 V","fan",{"C":2.5,"V":230}],
  ["en","school lab: a 1000 µF capacitor charged by a 9 V battery","lab",{"C":1000,"V":9}],
  ["es","flash de cámara: condensador de 150 µF cargado a 330 V","flash",{"C":150,"V":330}],
  ["es","desfibrilador: condensador de 200 µF a 1700 V","defib",{"C":200,"V":1700}],
  ["hi","छत के पंखे का संधारित्र 2.5 µF, 230 V","fan",{"C":2.5,"V":230}],
  ["hi","कैमरा फ्लैश: 150 µF संधारित्र 330 V तक आवेशित","flash",{"C":150,"V":330}],
  ["te","సీలింగ్ ఫ్యాన్ కెపాసిటర్ 2.5 µF, 230 V","fan",{"C":2.5,"V":230}],
  ["te","డీఫిబ్రిలేటర్ కెపాసిటర్ 200 µF, 1700 V","defib",{"C":200,"V":1700}],
  ["ta","கேமரா ஃபிளாஷ் மின்தேக்கி 150 µF, 330 V","flash",{"C":150,"V":330}],
  ["ta","பள்ளி ஆய்வகம்: 1000 µF மின்தேக்கி, 9 V மின்கலம்","lab",{"C":1000,"V":9}],
  ["kn","ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಕೆಪಾಸಿಟರ್ 2.5 µF, 230 V","fan",{"C":2.5,"V":230}],
  ["kn","ಡಿಫಿಬ್ರಿಲೇಟರ್ ಕೆಪಾಸಿಟರ್ 200 µF, 1700 V","defib",{"C":200,"V":1700}],
  ["en","car audio amplifier: 1000 µF and 2200 µF capacitors in parallel on 14 V","caraudio",{"C":1000,"C2":2200,"cm":"C₁ ∥ C₂ → C₁ + C₂","V":14}],
  ["en","repair bench: 10 µF and 15 µF capacitors in series on 12 V","repair",{"C":10,"C2":15,"cm":"C₁ — C₂ → C₁C₂ ÷ (C₁ + C₂)","V":12}],
  ["en","water tank level sensor capacitor 0.1 µF with water as the dielectric, 5 V","tank",{"C":0.1,"K":"80","V":5}],
  ["es","audio del coche: condensadores de 1000 µF y 2200 µF en paralelo a 14 V","caraudio",{"C":1000,"C2":2200,"cm":"C₁ ∥ C₂ → C₁ + C₂","V":14}],
  ["es","taller de reparación: condensadores de 10 µF y 15 µF en serie a 12 V","repair",{"C":10,"C2":15,"cm":"C₁ — C₂ → C₁C₂ ÷ (C₁ + C₂)"}],
  ["es","condensador sensor de nivel de agua con agua como dieléctrico","tank",{"K":"80"}],
  ["hi","कार ऑडियो: 1000 µF और 2200 µF के संधारित्र पार्श्वक्रम में, 14 V","caraudio",{"C":1000,"C2":2200,"cm":"C₁ ∥ C₂ → C₁ + C₂","V":14}],
  ["hi","मरम्मत: 10 µF और 15 µF के संधारित्र श्रेणीक्रम में, 12 V","repair",{"C":10,"C2":15,"cm":"C₁ — C₂ → C₁C₂ ÷ (C₁ + C₂)"}],
  ["hi","पानी की टंकी का जल स्तर संधारित्र, परावैद्युत पानी","tank",{"K":"80"}],
  ["te","కార్ ఆడియో: 1000 µF, 2200 µF కెపాసిటర్లు సమాంతరంగా, 14 V","caraudio",{"C":1000,"C2":2200,"cm":"C₁ ∥ C₂ → C₁ + C₂"}],
  ["te","మరమ్మత్తు: 10 µF, 15 µF కెపాసిటర్లు శ్రేణిలో, 12 V","repair",{"C":10,"C2":15,"cm":"C₁ — C₂ → C₁C₂ ÷ (C₁ + C₂)"}],
  ["te","నీటి ట్యాంక్ మట్టం కెపాసిటర్, నీరు రోధకంగా","tank",{"K":"80"}],
  ["ta","கார் ஒலி: 1000 µF, 2200 µF மின்தேக்கிகள் பக்க இணைப்பில், 14 V","caraudio",{"C":1000,"C2":2200,"cm":"C₁ ∥ C₂ → C₁ + C₂"}],
  ["ta","பழுதுநீக்கம்: 10 µF, 15 µF மின்தேக்கிகள் தொடரிணைப்பில், 12 V","repair",{"C":10,"C2":15,"cm":"C₁ — C₂ → C₁C₂ ÷ (C₁ + C₂)"}],
  ["ta","நீர்த் தொட்டி நீர் மட்ட மின்தேக்கி, மின்காப்பு நீர்","tank",{"K":"80"}],
  ["kn","ಕಾರ್ ಆಡಿಯೋ: 1000 µF, 2200 µF ಧಾರಕಗಳು ಸಮಾಂತರವಾಗಿ, 14 V","caraudio",{"C":1000,"C2":2200,"cm":"C₁ ∥ C₂ → C₁ + C₂"}],
  ["kn","ದುರಸ್ತಿ: 10 µF, 15 µF ಧಾರಕಗಳು ಸರಣಿಯಲ್ಲಿ, 12 V","repair",{"C":10,"C2":15,"cm":"C₁ — C₂ → C₁C₂ ÷ (C₁ + C₂)"}],
  ["kn","ನೀರಿನ ಟ್ಯಾಂಕಿನ ಮಟ್ಟದ ಧಾರಕ, ಪರಾವಿದ್ಯುತ್ ನೀರು","tank",{"K":"80"}]
],
i18n:{
 en:{
  "p.cm":"combination","p.C2":"second capacitor C₂","p.K":"dielectric constant K (1 = air)","ex.caraudio":"🚗 Car-audio capacitors in parallel","ex.repair":"🧰 Repair bench: two capacitors in series","ex.tank":"💧 Water-level sensor in a farm tank (dielectric)","v.V1":"voltage across C₁ · C₂","v.Q12":"charge on C₁ · C₂","v.K":"dielectric","t4.caraudio":"Car-audio amplifiers put big capacitors in parallel across the 12–14 V battery line: the capacitances add up and give quick bursts of current for deep bass notes.","t4.repair":"A repairer without the right part can join two capacitors in series: the result is smaller than either, and each part must be rated for its share of the voltage.","t4.tank":"A water-level sensor has two plates in the tank. Water (K ≈ 80) between them makes C far larger than air (K = 1), so the reading rises as the tank fills.","t5":"Parallel-plate capacitor: C = Kε₀A ÷ d. Plates of 0.01 m², 1 mm apart, with K = {K} give only {pf} pF; real capacitors roll long thin foils with a very thin dielectric to reach microfarads.","t6s":"In series the same charge, {Q} mC, sits on each capacitor and the voltage splits: V₁ = {V1} V, V₂ = {V2} V (the smaller capacitor takes more). 1/C = 1/C₁ + 1/C₂ gives C = {C} µF, less than either.","t6p":"In parallel both get the full {V} V and the charges add: Q₁ = {Q1} mC, Q₂ = {Q2} mC. C = C₁ + C₂ = {C} µF.","t7":"With a dielectric of K = {K} the molecules polarise: their ends turn towards the opposite plates, and the induced charges cut the field inside to E₀ ÷ K. The same voltage then holds K times the charge: C = K × C₀ = {C1} µF.","q1p":"On the board: capacitors C₁ = {C1} µF and C₂ = {C2} µF are joined in parallel across {V} V. Find the total capacitance, the charge and the energy stored.","q1s":"On the board: capacitors C₁ = {C1} µF and C₂ = {C2} µF are joined in series across {V} V. Find the total capacitance, the charge and the energy stored.","q1k":"On the board: a {C} µF capacitor is filled with a dielectric of K = {K} and charged to {V} V. Find the new capacitance, the charge and the energy stored.","q5":"Capacitors of {a} µF and {b} µF are joined in series across {V} V. Find the combined capacitance and the voltage across each.","q6":"Capacitors of {a} µF and {b} µF are joined in parallel across a {V} V battery. Find the combined capacitance and the energy stored.","q7":"A parallel-plate capacitor has plates of {A} cm², {d} mm apart, filled with a dielectric of K = {K}. Find its capacitance. (ε₀ = 8.85 × 10⁻¹² F/m)","q8":"A {C} µF capacitor is charged to {V} V and disconnected. A dielectric slab of K = {K} is then pushed in. Find the new voltage and the energy stored.","s8":"the charge Q stays the same (isolated); C becomes K times bigger, so V = Q ÷ C falls K times",
  "name":"Capacitors (Q = CV, E = ½CV²)",
  "fsub":"charge stored Q = C × V; energy stored E = ½ C V² = ½ Q V; 1 µF = 10⁻⁶ F",
  "idea":"A capacitor is two metal plates with an insulator between them. A battery pushes electrons off one plate and onto the other, so the plates store charge and energy, ready to be released very quickly.",
  "p.C":"capacitance C","p.V":"voltage V",
  "ex.flash":"📸 Camera flash at a wedding","ex.defib":"🏥 Defibrillator in a hospital","ex.fan":"🌀 Ceiling-fan capacitor at home","ex.lab":"🔋 Charging a capacitor in the school lab",
  "v.C":"capacitance","v.V":"voltage","v.Q":"charge stored Q","v.E":"energy stored E","v.h":"could lift 1 kg by",
  "t1":"Charged to {V} V, the {C} µF capacitor holds Q = C × V = {Q} mC: plus charge on one plate, minus on the other.",
  "t2":"It stores E = ½ C V² = {E} J. Double the voltage and the energy becomes four times as much, because the charge and the push both double.",
  "t3":"Ask: why is the energy ½QV and not QV? (The first charges go on easily; later ones are pushed against the voltage already built up, so on average the push is half.)",
  "t4.flash":"A camera flash charges its capacitor slowly from small cells, then empties it into the flash tube in about a thousandth of a second: a very bright, very short burst.",
  "t4.defib":"A defibrillator stores a few hundred joules and releases it through two pads in a few thousandths of a second to help a stopped heart restart a normal beat. Public machines speak step-by-step instructions.",
  "t4.fan":"A ceiling fan's capacitor (about 2–4 µF) shifts the current in the motor's second winding so the fan starts turning by itself. A weak capacitor makes the fan slow or just hum.",
  "t4.lab":"Charge a big capacitor with a battery, then connect a small lamp or LED: it glows and fades as the stored energy runs out. Big capacitors can stay charged, so discharge them safely before touching.",
  "q1":"On the board: a {C} µF capacitor is charged to {V} V. Find the charge and the energy stored.",
  "q2":"A capacitor stores {Q} mC of charge at {V} V. What is its capacitance?",
  "q3":"A defibrillator's {C} µF capacitor is charged to {V} V. How much energy does it store?",
  "q4":"A camera flash needs {E} J from a {C} µF capacitor. To what voltage must the capacitor be charged?",
  "c.charging":"charging…","c.full":"charged","c.energy":"energy stored"
 },
 es:{
  "p.cm":"combinación","p.C2":"segundo condensador C₂","p.K":"constante dieléctrica K (1 = aire)","ex.caraudio":"🚗 Condensadores en paralelo del audio del coche","ex.repair":"🧰 Taller: dos condensadores en serie","ex.tank":"💧 Sensor de nivel en un depósito de agua de la granja (dieléctrico)","v.V1":"tensión en C₁ · C₂","v.Q12":"carga en C₁ · C₂","v.K":"dieléctrico","t4.caraudio":"Los amplificadores de audio del coche ponen grandes condensadores en paralelo con la línea de 12–14 V de la batería: las capacidades se suman y dan golpes rápidos de corriente para los bajos.","t4.repair":"Un técnico sin la pieza exacta puede unir dos condensadores en serie: el resultado es menor que cada uno, y cada pieza debe aguantar su parte de la tensión.","t4.tank":"Un sensor de nivel tiene dos placas dentro del depósito. El agua (K ≈ 80) entre ellas hace C mucho mayor que el aire (K = 1), así que la lectura sube al llenarse.","t5":"Condensador de placas paralelas: C = Kε₀A ÷ d. Placas de 0,01 m² separadas 1 mm, con K = {K}, dan solo {pf} pF; los condensadores reales enrollan láminas largas y finas con un dieléctrico muy delgado para llegar a microfaradios.","t6s":"En serie cada condensador tiene la misma carga, {Q} mC, y la tensión se reparte: V₁ = {V1} V, V₂ = {V2} V (el menor se lleva más). 1/C = 1/C₁ + 1/C₂ da C = {C} µF, menor que cada uno.","t6p":"En paralelo los dos reciben los {V} V completos y las cargas se suman: Q₁ = {Q1} mC, Q₂ = {Q2} mC. C = C₁ + C₂ = {C} µF.","t7":"Con un dieléctrico de K = {K} las moléculas se polarizan: sus extremos se giran hacia las placas opuestas y las cargas inducidas reducen el campo interior a E₀ ÷ K. La misma tensión guarda entonces K veces más carga: C = K × C₀ = {C1} µF.","q1p":"En la pizarra: los condensadores C₁ = {C1} µF y C₂ = {C2} µF se conectan en paralelo a {V} V. Halla la capacidad total, la carga y la energía almacenada.","q1s":"En la pizarra: los condensadores C₁ = {C1} µF y C₂ = {C2} µF se conectan en serie a {V} V. Halla la capacidad total, la carga y la energía almacenada.","q1k":"En la pizarra: un condensador de {C} µF se llena con un dieléctrico de K = {K} y se carga a {V} V. Halla la nueva capacidad, la carga y la energía almacenada.","q5":"Condensadores de {a} µF y {b} µF se conectan en serie a {V} V. Halla la capacidad equivalente y la tensión en cada uno.","q6":"Condensadores de {a} µF y {b} µF se conectan en paralelo a una batería de {V} V. Halla la capacidad equivalente y la energía almacenada.","q7":"Un condensador de placas paralelas tiene placas de {A} cm², separadas {d} mm, con un dieléctrico de K = {K}. Halla su capacidad. (ε₀ = 8,85 × 10⁻¹² F/m)","q8":"Un condensador de {C} µF se carga a {V} V y se desconecta. Después se introduce una lámina dieléctrica de K = {K}. Halla la nueva tensión y la energía almacenada.","s8":"la carga Q no cambia (aislado); C se hace K veces mayor, así que V = Q ÷ C baja K veces",
  "name":"Condensadores (Q = CV, E = ½CV²)",
  "fsub":"carga almacenada Q = C × V; energía almacenada E = ½ C V² = ½ Q V; 1 µF = 10⁻⁶ F",
  "idea":"Un condensador son dos placas de metal con un aislante entre ellas. Una pila saca electrones de una placa y los lleva a la otra, así que las placas guardan carga y energía, listas para soltarse muy rápido.",
  "p.C":"capacidad C","p.V":"voltaje V",
  "ex.flash":"📸 Flash de cámara en una boda","ex.defib":"🏥 Desfibrilador en un hospital","ex.fan":"🌀 Condensador del ventilador de techo","ex.lab":"🔋 Cargar un condensador en el laboratorio escolar",
  "v.C":"capacidad","v.V":"voltaje","v.Q":"carga almacenada Q","v.E":"energía almacenada E","v.h":"podría subir 1 kg una altura de",
  "t1":"Cargado a {V} V, el condensador de {C} µF guarda Q = C × V = {Q} mC: carga positiva en una placa y negativa en la otra.",
  "t2":"Almacena E = ½ C V² = {E} J. Si duplicas el voltaje, la energía se multiplica por cuatro, porque se duplican la carga y el empuje.",
  "t3":"Pregunta: ¿por qué la energía es ½QV y no QV? (Las primeras cargas entran con facilidad; las siguientes se empujan contra el voltaje ya acumulado, así que de media el empuje es la mitad.)",
  "t4.flash":"El flash de una cámara carga su condensador despacio con pilas pequeñas y luego lo vacía en el tubo del flash en una milésima de segundo: un destello muy brillante y muy corto.",
  "t4.defib":"Un desfibrilador guarda unos cientos de julios y los suelta por dos parches en pocas milésimas de segundo para ayudar a un corazón parado a recuperar un latido normal. Los aparatos públicos dan instrucciones paso a paso.",
  "t4.fan":"El condensador de un ventilador de techo (unos 2–4 µF) desfasa la corriente del segundo bobinado del motor para que el ventilador arranque solo. Si se debilita, el ventilador gira lento o solo zumba.",
  "t4.lab":"Carga un condensador grande con una pila y conecta una bombillita o un LED: brilla y se apaga a medida que se gasta la energía. Los condensadores grandes pueden seguir cargados: descárgalos con cuidado antes de tocarlos.",
  "q1":"En la pizarra: un condensador de {C} µF se carga a {V} V. Halla la carga y la energía almacenadas.",
  "q2":"Un condensador guarda {Q} mC de carga a {V} V. ¿Cuál es su capacidad?",
  "q3":"El condensador de {C} µF de un desfibrilador se carga a {V} V. ¿Cuánta energía guarda?",
  "q4":"El flash de una cámara necesita {E} J de un condensador de {C} µF. ¿A qué voltaje hay que cargarlo?",
  "c.charging":"cargando…","c.full":"cargado","c.energy":"energía guardada"
 },
 hi:{
  "p.cm":"संयोजन","p.C2":"दूसरा संधारित्र C₂","p.K":"परावैद्युतांक K (1 = वायु)","ex.caraudio":"🚗 कार ऑडियो के पार्श्वक्रम संधारित्र","ex.repair":"🧰 मरम्मत की मेज़: श्रेणीक्रम में दो संधारित्र","ex.tank":"💧 खेत की पानी की टंकी का स्तर संवेदक (परावैद्युत)","v.V1":"C₁ · C₂ के सिरों पर वोल्टता","v.Q12":"C₁ · C₂ पर आवेश","v.K":"परावैद्युत","t4.caraudio":"कार ऑडियो एम्प्लिफ़ायर 12–14 V बैटरी लाइन पर बड़े संधारित्र पार्श्वक्रम में लगाते हैं: धारिताएँ जुड़ जाती हैं और गहरी बेस ध्वनि के लिए धारा के तेज़ झोंके देती हैं।","t4.repair":"सही पुर्ज़ा न हो तो मरम्मत करने वाला दो संधारित्र श्रेणीक्रम में जोड़ सकता है: परिणाम दोनों से छोटा होता है, और हर पुर्ज़ा अपने हिस्से की वोल्टता सहने योग्य होना चाहिए।","t4.tank":"जल स्तर संवेदक में टंकी के अंदर दो प्लेटें होती हैं। उनके बीच पानी (K ≈ 80) होने से C वायु (K = 1) से बहुत बड़ा हो जाता है, इसलिए टंकी भरने पर पाठ्यांक बढ़ता है।","t5":"समांतर प्लेट संधारित्र: C = Kε₀A ÷ d। 0.01 m² की प्लेटें 1 mm दूर, K = {K} के साथ, केवल {pf} pF देती हैं; असली संधारित्र माइक्रोफैरड पाने के लिए लंबी पतली पन्नियाँ बहुत पतले परावैद्युत के साथ लपेटते हैं।","t6s":"श्रेणीक्रम में हर संधारित्र पर एक ही आवेश {Q} mC होता है और वोल्टता बँट जाती है: V₁ = {V1} V, V₂ = {V2} V (छोटा संधारित्र अधिक लेता है)। 1/C = 1/C₁ + 1/C₂ से C = {C} µF, दोनों से कम।","t6p":"पार्श्वक्रम में दोनों को पूरी {V} V मिलती है और आवेश जुड़ते हैं: Q₁ = {Q1} mC, Q₂ = {Q2} mC। C = C₁ + C₂ = {C} µF।","t7":"K = {K} के परावैद्युत में अणु ध्रुवित हो जाते हैं: उनके सिरे विपरीत प्लेटों की ओर मुड़ते हैं और प्रेरित आवेश भीतर के क्षेत्र को घटाकर E₀ ÷ K कर देते हैं। तब वही वोल्टता K गुना आवेश रखती है: C = K × C₀ = {C1} µF।","q1p":"बोर्ड पर: संधारित्र C₁ = {C1} µF और C₂ = {C2} µF को {V} V पर पार्श्वक्रम में जोड़ा गया है। कुल धारिता, आवेश और संचित ऊर्जा ज्ञात करें।","q1s":"बोर्ड पर: संधारित्र C₁ = {C1} µF और C₂ = {C2} µF को {V} V पर श्रेणीक्रम में जोड़ा गया है। कुल धारिता, आवेश और संचित ऊर्जा ज्ञात करें।","q1k":"बोर्ड पर: {C} µF के संधारित्र में K = {K} का परावैद्युत भरकर उसे {V} V तक आवेशित किया गया है। नई धारिता, आवेश और संचित ऊर्जा ज्ञात करें।","q5":"{a} µF और {b} µF के संधारित्र {V} V पर श्रेणीक्रम में जुड़े हैं। तुल्य धारिता और हर एक के सिरों पर वोल्टता ज्ञात करें।","q6":"{a} µF और {b} µF के संधारित्र {V} V की बैटरी पर पार्श्वक्रम में जुड़े हैं। तुल्य धारिता और संचित ऊर्जा ज्ञात करें।","q7":"एक समांतर प्लेट संधारित्र की प्लेटें {A} cm² की हैं, {d} mm दूर, और बीच में K = {K} का परावैद्युत है। उसकी धारिता ज्ञात करें। (ε₀ = 8.85 × 10⁻¹² F/m)","q8":"{C} µF के संधारित्र को {V} V तक आवेशित करके अलग कर दिया जाता है। फिर K = {K} की परावैद्युत पट्टिका अंदर डाली जाती है। नई वोल्टता और संचित ऊर्जा ज्ञात करें।","s8":"आवेश Q वही रहता है (अलग किया हुआ); C, K गुना बढ़ता है, इसलिए V = Q ÷ C, K गुना घटता है",
  "name":"संधारित्र (Q = CV, E = ½CV²)",
  "fsub":"संचित आवेश Q = C × V; संचित ऊर्जा E = ½ C V² = ½ Q V; 1 µF = 10⁻⁶ F",
  "idea":"संधारित्र दो धातु की प्लेटें हैं जिनके बीच कुचालक होता है। बैटरी एक प्लेट से इलेक्ट्रॉन हटाकर दूसरी पर पहुँचाती है, इसलिए प्लेटें आवेश और ऊर्जा संचित कर लेती हैं, जिसे बहुत जल्दी छोड़ा जा सकता है।",
  "p.C":"धारिता C","p.V":"विभवांतर V",
  "ex.flash":"📸 शादी में कैमरा फ्लैश","ex.defib":"🏥 अस्पताल में डिफिब्रिलेटर","ex.fan":"🌀 घर के छत के पंखे का संधारित्र","ex.lab":"🔋 स्कूल प्रयोगशाला में संधारित्र आवेशित करना",
  "v.C":"धारिता","v.V":"विभवांतर","v.Q":"संचित आवेश Q","v.E":"संचित ऊर्जा E","v.h":"1 kg को इतना ऊपर उठा सकती है",
  "t1":"{V} V तक आवेशित {C} µF संधारित्र में Q = C × V = {Q} mC आवेश है: एक प्लेट पर धन, दूसरी पर ऋण।",
  "t2":"इसमें E = ½ C V² = {E} J ऊर्जा संचित है। विभवांतर दोगुना करें तो ऊर्जा चार गुना हो जाती है, क्योंकि आवेश और धक्का दोनों दोगुने होते हैं।",
  "t3":"पूछिए: ऊर्जा ½QV क्यों है, QV क्यों नहीं? (पहले आवेश आसानी से जाते हैं; बाद वालों को पहले से बने विभव के विरुद्ध धकेलना पड़ता है, इसलिए औसत धक्का आधा होता है।)",
  "t4.flash":"कैमरा फ्लैश छोटे सेलों से अपने संधारित्र को धीरे-धीरे आवेशित करता है, फिर लगभग एक हज़ारवें सेकंड में उसे फ्लैश ट्यूब में खाली कर देता है: बहुत तेज़ और बहुत छोटी चमक।",
  "t4.defib":"डिफिब्रिलेटर कुछ सौ जूल संचित करता है और उसे दो पैडों से कुछ हज़ारवें सेकंड में छोड़ता है, ताकि रुका हुआ दिल फिर सामान्य रूप से धड़क सके। सार्वजनिक मशीनें कदम-दर-कदम बोलकर निर्देश देती हैं।",
  "t4.fan":"छत के पंखे का संधारित्र (लगभग 2–4 µF) मोटर की दूसरी कुंडली में धारा को खिसका देता है, ताकि पंखा अपने-आप घूमने लगे। कमज़ोर संधारित्र से पंखा धीमा चलता है या बस गुनगुनाता है।",
  "t4.lab":"बड़े संधारित्र को बैटरी से आवेशित करें, फिर छोटा बल्ब या LED जोड़ें: संचित ऊर्जा खत्म होते-होते वह चमककर धीमा पड़ जाता है। बड़े संधारित्र आवेशित रह सकते हैं, इसलिए छूने से पहले सुरक्षित रूप से अनावेशित करें।",
  "q1":"बोर्ड पर: {C} µF का संधारित्र {V} V तक आवेशित है। संचित आवेश और ऊर्जा ज्ञात कीजिए।",
  "q2":"एक संधारित्र {V} V पर {Q} mC आवेश संचित करता है। उसकी धारिता कितनी है?",
  "q3":"डिफिब्रिलेटर का {C} µF संधारित्र {V} V तक आवेशित है। उसमें कितनी ऊर्जा संचित है?",
  "q4":"कैमरा फ्लैश को {C} µF संधारित्र से {E} J ऊर्जा चाहिए। संधारित्र को कितने वोल्ट तक आवेशित करना होगा?",
  "c.charging":"आवेशित हो रहा…","c.full":"आवेशित","c.energy":"संचित ऊर्जा"
 },
 te:{
  "p.cm":"సంధానం","p.C2":"రెండో కెపాసిటర్ C₂","p.K":"రోధక స్థిరాంకం K (1 = గాలి)","ex.caraudio":"🚗 కార్ ఆడియో సమాంతర కెపాసిటర్లు","ex.repair":"🧰 మరమ్మత్తు బల్ల: శ్రేణిలో రెండు కెపాసిటర్లు","ex.tank":"💧 పొలంలో నీటి ట్యాంకు మట్టం సెన్సార్ (రోధకం)","v.V1":"C₁ · C₂ కొనల మధ్య వోల్టేజి","v.Q12":"C₁ · C₂ పై ఆవేశం","v.K":"రోధకం","t4.caraudio":"కార్ ఆడియో యాంప్లిఫైయర్లు 12–14 V బ్యాటరీ లైన్‌కు పెద్ద కెపాసిటర్లను సమాంతరంగా కలుపుతాయి: కెపాసిటెన్స్‌లు కలిసి, లోతైన బాస్ ధ్వనికి వేగవంతమైన విద్యుత్ ప్రవాహ ఉప్పెనలు ఇస్తాయి.","t4.repair":"సరైన భాగం లేకపోతే మరమ్మత్తు చేసేవారు రెండు కెపాసిటర్లను శ్రేణిలో కలపవచ్చు: ఫలితం రెండింటి కంటే చిన్నది, ప్రతి భాగం తన వంతు వోల్టేజిని తట్టుకోగలగాలి.","t4.tank":"నీటి మట్టం సెన్సార్‌లో ట్యాంకు లోపల రెండు పలకలు ఉంటాయి. వాటి మధ్య నీరు (K ≈ 80) ఉంటే C గాలి (K = 1) కంటే చాలా పెద్దదవుతుంది, కాబట్టి ట్యాంకు నిండే కొద్దీ రీడింగ్ పెరుగుతుంది.","t5":"సమాంతర పలకల కెపాసిటర్: C = Kε₀A ÷ d. 0.01 m² పలకలు 1 mm దూరంలో, K = {K} తో, కేవలం {pf} pF ఇస్తాయి; నిజమైన కెపాసిటర్లు మైక్రోఫారడ్‌ల కోసం పొడవైన పలుచని రేకులను చాలా పలుచని రోధకంతో చుడతాయి.","t6s":"శ్రేణిలో ప్రతి కెపాసిటర్‌పై ఒకే ఆవేశం {Q} mC ఉంటుంది, వోల్టేజి పంచుకుంటాయి: V₁ = {V1} V, V₂ = {V2} V (చిన్న కెపాసిటర్ ఎక్కువ తీసుకుంటుంది). 1/C = 1/C₁ + 1/C₂ వల్ల C = {C} µF, రెండింటి కంటే తక్కువ.","t6p":"సమాంతరంగా రెండింటికీ పూర్తి {V} V అందుతుంది, ఆవేశాలు కలుస్తాయి: Q₁ = {Q1} mC, Q₂ = {Q2} mC. C = C₁ + C₂ = {C} µF.","t7":"K = {K} రోధకంలో అణువులు ధ్రువణం చెందుతాయి: వాటి కొనలు ఎదురు పలకల వైపు తిరుగుతాయి, ప్రేరిత ఆవేశాలు లోపలి క్షేత్రాన్ని E₀ ÷ K కి తగ్గిస్తాయి. అదే వోల్టేజి అప్పుడు K రెట్ల ఆవేశాన్ని నిల్వ చేస్తుంది: C = K × C₀ = {C1} µF.","q1p":"బోర్డుపై: కెపాసిటర్లు C₁ = {C1} µF, C₂ = {C2} µF లను {V} V కి సమాంతరంగా కలిపారు. మొత్తం కెపాసిటెన్స్, ఆవేశం, నిల్వ శక్తి కనుగొనండి.","q1s":"బోర్డుపై: కెపాసిటర్లు C₁ = {C1} µF, C₂ = {C2} µF లను {V} V కి శ్రేణిలో కలిపారు. మొత్తం కెపాసిటెన్స్, ఆవేశం, నిల్వ శక్తి కనుగొనండి.","q1k":"బోర్డుపై: {C} µF కెపాసిటర్‌ను K = {K} రోధకంతో నింపి {V} V కి ఆవేశపరిచారు. కొత్త కెపాసిటెన్స్, ఆవేశం, నిల్వ శక్తి కనుగొనండి.","q5":"{a} µF, {b} µF కెపాసిటర్లు {V} V కి శ్రేణిలో కలిపారు. ఫలిత కెపాసిటెన్స్, ఒక్కొక్కదాని కొనల మధ్య వోల్టేజి కనుగొనండి.","q6":"{a} µF, {b} µF కెపాసిటర్లు {V} V బ్యాటరీకి సమాంతరంగా కలిపారు. ఫలిత కెపాసిటెన్స్, నిల్వ శక్తి కనుగొనండి.","q7":"ఒక సమాంతర పలకల కెపాసిటర్ పలకలు {A} cm², {d} mm దూరంలో, మధ్యలో K = {K} రోధకం ఉంది. దాని కెపాసిటెన్స్ కనుగొనండి. (ε₀ = 8.85 × 10⁻¹² F/m)","q8":"{C} µF కెపాసిటర్‌ను {V} V కి ఆవేశపరిచి వేరు చేశారు. తర్వాత K = {K} రోధక పలకను లోపలికి నెట్టారు. కొత్త వోల్టేజి, నిల్వ శక్తి కనుగొనండి.","s8":"ఆవేశం Q మారదు (వేరుచేయబడింది); C, K రెట్లు పెరుగుతుంది, కాబట్టి V = Q ÷ C, K రెట్లు తగ్గుతుంది",
  "name":"కెపాసిటర్లు (Q = CV, E = ½CV²)",
  "fsub":"నిల్వ ఆవేశం Q = C × V; నిల్వ శక్తి E = ½ C V² = ½ Q V; 1 µF = 10⁻⁶ F",
  "idea":"కెపాసిటర్ అంటే మధ్యలో బంధకం ఉన్న రెండు లోహపు పలకలు. బ్యాటరీ ఒక పలక నుంచి ఎలక్ట్రాన్లను తీసి మరో పలకపైకి నెడుతుంది; అలా పలకలు ఆవేశాన్ని, శక్తిని నిల్వ చేసి, చాలా వేగంగా విడుదల చేయగలవు.",
  "p.C":"కెపాసిటెన్స్ C","p.V":"వోల్టేజి V",
  "ex.flash":"📸 పెళ్లిలో కెమెరా ఫ్లాష్","ex.defib":"🏥 ఆసుపత్రిలో డీఫిబ్రిలేటర్","ex.fan":"🌀 ఇంట్లో సీలింగ్ ఫ్యాన్ కెపాసిటర్","ex.lab":"🔋 పాఠశాల ప్రయోగశాలలో కెపాసిటర్ ఆవేశపరచడం",
  "v.C":"కెపాసిటెన్స్","v.V":"వోల్టేజి","v.Q":"నిల్వ ఆవేశం Q","v.E":"నిల్వ శక్తి E","v.h":"1 kg ను ఇంత ఎత్తు ఎత్తగలదు",
  "t1":"{V} V వరకు ఆవేశపరచిన {C} µF కెపాసిటర్‌లో Q = C × V = {Q} mC ఆవేశం ఉంది: ఒక పలకపై ధన, మరో పలకపై ఋణ ఆవేశం.",
  "t2":"అది E = ½ C V² = {E} J శక్తిని నిల్వ చేస్తుంది. వోల్టేజిని రెట్టింపు చేస్తే శక్తి నాలుగు రెట్లు అవుతుంది, ఎందుకంటే ఆవేశం, తోపుడు రెండూ రెట్టింపు అవుతాయి.",
  "t3":"అడగండి: శక్తి QV కాకుండా ½QV ఎందుకు? (మొదటి ఆవేశాలు సులభంగా వెళ్తాయి; తర్వాతి వాటిని అప్పటికే పెరిగిన వోల్టేజికి వ్యతిరేకంగా నెట్టాలి, కాబట్టి సగటు తోపుడు సగం.)",
  "t4.flash":"కెమెరా ఫ్లాష్ చిన్న ఘటాలతో తన కెపాసిటర్‌ను నెమ్మదిగా ఆవేశపరచి, సెకనులో వెయ్యో వంతులో దాన్ని ఫ్లాష్ గొట్టంలోకి ఖాళీ చేస్తుంది: చాలా ప్రకాశవంతమైన, చాలా చిన్న మెరుపు.",
  "t4.defib":"డీఫిబ్రిలేటర్ కొన్ని వందల జౌల్ నిల్వ చేసి, రెండు ప్యాడ్ల ద్వారా కొన్ని మిల్లీసెకన్లలో విడుదల చేస్తుంది; ఆగిన గుండె మళ్లీ సాధారణంగా కొట్టుకోవడానికి సహాయపడుతుంది. బహిరంగ యంత్రాలు దశలవారీ సూచనలు మాట్లాడి చెబుతాయి.",
  "t4.fan":"సీలింగ్ ఫ్యాన్ కెపాసిటర్ (సుమారు 2–4 µF) మోటార్ రెండో చుట్టలోని ప్రవాహాన్ని జరుపుతుంది, దాంతో ఫ్యాన్ తనంతట తానే తిరగడం మొదలుపెడుతుంది. బలహీనమైన కెపాసిటర్ వల్ల ఫ్యాన్ నెమ్మదిగా తిరుగుతుంది లేదా గుయ్‌మంటుంది.",
  "t4.lab":"పెద్ద కెపాసిటర్‌ను బ్యాటరీతో ఆవేశపరచి, చిన్న బల్బు లేదా LED కలపండి: నిల్వ శక్తి అయిపోతున్న కొద్దీ అది వెలిగి మసకబారుతుంది. పెద్ద కెపాసిటర్లు ఆవేశంతోనే ఉండవచ్చు, కాబట్టి తాకే ముందు సురక్షితంగా ఉత్సర్గం చేయండి.",
  "q1":"బోర్డుపై: {C} µF కెపాసిటర్‌ను {V} V వరకు ఆవేశపరిచారు. నిల్వ ఆవేశం, శక్తి కనుగొనండి.",
  "q2":"ఒక కెపాసిటర్ {V} V వద్ద {Q} mC ఆవేశాన్ని నిల్వ చేస్తుంది. దాని కెపాసిటెన్స్ ఎంత?",
  "q3":"డీఫిబ్రిలేటర్‌లోని {C} µF కెపాసిటర్‌ను {V} V వరకు ఆవేశపరిచారు. అది ఎంత శక్తిని నిల్వ చేస్తుంది?",
  "q4":"కెమెరా ఫ్లాష్‌కు {C} µF కెపాసిటర్ నుంచి {E} J కావాలి. కెపాసిటర్‌ను ఎన్ని వోల్టుల వరకు ఆవేశపరచాలి?",
  "c.charging":"ఆవేశమవుతోంది…","c.full":"ఆవేశమైంది","c.energy":"నిల్వ శక్తి"
 },
 ta:{
  "p.cm":"இணைப்பு முறை","p.C2":"இரண்டாம் மின்தேக்கி C₂","p.K":"மின்காப்பு மாறிலி K (1 = காற்று)","ex.caraudio":"🚗 கார் ஒலி அமைப்பின் பக்க இணைப்பு மின்தேக்கிகள்","ex.repair":"🧰 பழுதுநீக்கும் மேசை: தொடரிணைப்பில் இரு மின்தேக்கிகள்","ex.tank":"💧 பண்ணை நீர்த் தொட்டியின் நீர் மட்ட உணரி (மின்காப்பு)","v.V1":"C₁ · C₂ குறுக்கே மின்னழுத்தம்","v.Q12":"C₁ · C₂ மீது மின்னூட்டம்","v.K":"மின்காப்புப் பொருள்","t4.caraudio":"கார் ஒலிப் பெருக்கிகள் 12–14 V மின்கல வரிசையின் குறுக்கே பெரிய மின்தேக்கிகளைப் பக்க இணைப்பில் வைக்கின்றன: மின்தேக்குத்திறன்கள் கூடி, ஆழ்ந்த தாழ் ஒலிக்கு விரைவான மின்னோட்ட வெடிப்புகளைத் தருகின்றன.","t4.repair":"சரியான பாகம் இல்லாதபோது பழுதுநீக்குபவர் இரு மின்தேக்கிகளைத் தொடரிணைப்பில் இணைக்கலாம்: விளைவு இரண்டையும் விடச் சிறியது; ஒவ்வொரு பாகமும் தன் பங்கு மின்னழுத்தத்தைத் தாங்க வேண்டும்.","t4.tank":"நீர் மட்ட உணரியில் தொட்டிக்குள் இரு தகடுகள் உள்ளன. அவற்றுக்கிடையே நீர் (K ≈ 80) இருந்தால் C காற்றை (K = 1) விட மிகப் பெரியதாகும்; எனவே தொட்டி நிரம்ப நிரம்ப அளவீடு உயரும்.","t5":"இணைத்தகடு மின்தேக்கி: C = Kε₀A ÷ d. 0.01 m² தகடுகள் 1 mm இடைவெளியில், K = {K} உடன், வெறும் {pf} pF தருகின்றன; உண்மையான மின்தேக்கிகள் மைக்ரோஃபாரட் பெற நீண்ட மெல்லிய தகடுகளை மிக மெல்லிய மின்காப்புடன் சுருட்டுகின்றன.","t6s":"தொடரிணைப்பில் ஒவ்வொரு மின்தேக்கியிலும் ஒரே மின்னூட்டம் {Q} mC; மின்னழுத்தம் பிரிகிறது: V₁ = {V1} V, V₂ = {V2} V (சிறிய மின்தேக்கி அதிகம் எடுக்கும்). 1/C = 1/C₁ + 1/C₂ இலிருந்து C = {C} µF, இரண்டையும் விடக் குறைவு.","t6p":"பக்க இணைப்பில் இரண்டுக்கும் முழு {V} V கிடைக்கிறது, மின்னூட்டங்கள் கூடுகின்றன: Q₁ = {Q1} mC, Q₂ = {Q2} mC. C = C₁ + C₂ = {C} µF.","t7":"K = {K} மின்காப்பில் மூலக்கூறுகள் முனைவாக்கம் அடைகின்றன: அவற்றின் முனைகள் எதிர்த் தகடுகளை நோக்கித் திரும்புகின்றன; தூண்டப்பட்ட மின்னூட்டங்கள் உள்ளே உள்ள புலத்தை E₀ ÷ K ஆகக் குறைக்கின்றன. அதே மின்னழுத்தம் K மடங்கு மின்னூட்டத்தைத் தாங்கும்: C = K × C₀ = {C1} µF.","q1p":"பலகையில்: மின்தேக்கிகள் C₁ = {C1} µF, C₂ = {C2} µF ஆகியவை {V} V குறுக்கே பக்க இணைப்பில் உள்ளன. மொத்த மின்தேக்குத்திறன், மின்னூட்டம், சேமிக்கப்பட்ட ஆற்றல் காண்க.","q1s":"பலகையில்: மின்தேக்கிகள் C₁ = {C1} µF, C₂ = {C2} µF ஆகியவை {V} V குறுக்கே தொடரிணைப்பில் உள்ளன. மொத்த மின்தேக்குத்திறன், மின்னூட்டம், சேமிக்கப்பட்ட ஆற்றல் காண்க.","q1k":"பலகையில்: {C} µF மின்தேக்கியில் K = {K} மின்காப்பு நிரப்பப்பட்டு {V} V க்கு மின்னேற்றப்படுகிறது. புதிய மின்தேக்குத்திறன், மின்னூட்டம், சேமிக்கப்பட்ட ஆற்றல் காண்க.","q5":"{a} µF, {b} µF மின்தேக்கிகள் {V} V குறுக்கே தொடரிணைப்பில் உள்ளன. தொகுபயன் மின்தேக்குத்திறனையும் ஒவ்வொன்றின் குறுக்கே மின்னழுத்தத்தையும் காண்க.","q6":"{a} µF, {b} µF மின்தேக்கிகள் {V} V மின்கலத்துடன் பக்க இணைப்பில் உள்ளன. தொகுபயன் மின்தேக்குத்திறனையும் சேமிக்கப்பட்ட ஆற்றலையும் காண்க.","q7":"ஓர் இணைத்தகடு மின்தேக்கியின் தகடுகள் {A} cm², {d} mm இடைவெளி, இடையில் K = {K} மின்காப்பு. அதன் மின்தேக்குத்திறனைக் காண்க. (ε₀ = 8.85 × 10⁻¹² F/m)","q8":"{C} µF மின்தேக்கி {V} V க்கு மின்னேற்றப்பட்டுத் துண்டிக்கப்படுகிறது. பின் K = {K} மின்காப்புப் பட்டை உள்ளே தள்ளப்படுகிறது. புதிய மின்னழுத்தத்தையும் சேமிக்கப்பட்ட ஆற்றலையும் காண்க.","s8":"மின்னூட்டம் Q மாறாது (தனிமைப்படுத்தப்பட்டது); C, K மடங்கு பெரிதாகிறது, எனவே V = Q ÷ C, K மடங்கு குறைகிறது",
  "name":"மின்தேக்கிகள் (Q = CV, E = ½CV²)",
  "fsub":"சேமித்த மின்னூட்டம் Q = C × V; சேமித்த ஆற்றல் E = ½ C V² = ½ Q V; 1 µF = 10⁻⁶ F",
  "idea":"மின்தேக்கி என்பது இடையில் மின்காப்புப் பொருள் கொண்ட இரண்டு உலோகத் தட்டுகள். மின்கலம் ஒரு தட்டிலிருந்து எலக்ட்ரான்களை எடுத்து மறு தட்டுக்குத் தள்ளுகிறது; அதனால் தட்டுகள் மின்னூட்டத்தையும் ஆற்றலையும் சேமித்து, மிக வேகமாக வெளியிட முடிகிறது.",
  "p.C":"மின்தேக்குத்திறன் C","p.V":"மின்னழுத்தம் V",
  "ex.flash":"📸 திருமணத்தில் கேமரா ஃபிளாஷ்","ex.defib":"🏥 மருத்துவமனையில் டிஃபிப்ரிலேட்டர்","ex.fan":"🌀 வீட்டு மின்விசிறியின் மின்தேக்கி","ex.lab":"🔋 பள்ளி ஆய்வகத்தில் மின்தேக்கியை மின்னேற்றுதல்",
  "v.C":"மின்தேக்குத்திறன்","v.V":"மின்னழுத்தம்","v.Q":"சேமித்த மின்னூட்டம் Q","v.E":"சேமித்த ஆற்றல் E","v.h":"1 kg ஐ இவ்வளவு உயர்த்தலாம்",
  "t1":"{V} V வரை மின்னேற்றிய {C} µF மின்தேக்கியில் Q = C × V = {Q} mC மின்னூட்டம் உள்ளது: ஒரு தட்டில் நேர், மறு தட்டில் எதிர் மின்னூட்டம்.",
  "t2":"அது E = ½ C V² = {E} J ஆற்றலைச் சேமிக்கிறது. மின்னழுத்தத்தை இரு மடங்காக்கினால் ஆற்றல் நான்கு மடங்காகும்; ஏனெனில் மின்னூட்டமும் தள்ளும் விசையும் இரண்டும் இரு மடங்காகின்றன.",
  "t3":"கேளுங்கள்: ஆற்றல் QV அல்ல, ½QV ஏன்? (முதல் மின்னூட்டங்கள் எளிதாகச் செல்கின்றன; பின்னவற்றை ஏற்கெனவே உயர்ந்த மின்னழுத்தத்துக்கு எதிராகத் தள்ள வேண்டும்; எனவே சராசரித் தள்ளல் பாதி.)",
  "t4.flash":"கேமரா ஃபிளாஷ் சிறு மின்கலங்களால் தன் மின்தேக்கியை மெதுவாக மின்னேற்றி, ஒரு வினாடியின் ஆயிரத்தில் ஒரு பங்கில் ஃபிளாஷ் குழாய்க்குள் காலி செய்கிறது: மிகப் பிரகாசமான, மிகக் குறுகிய ஒளி.",
  "t4.defib":"டிஃபிப்ரிலேட்டர் சில நூறு ஜூல் சேமித்து, இரண்டு பட்டைகள் வழியாகச் சில மில்லிவினாடிகளில் வெளியிடுகிறது; நின்ற இதயம் மீண்டும் இயல்பாகத் துடிக்க உதவுகிறது. பொது இடக் கருவிகள் படிப்படியான வழிமுறைகளைப் பேசிச் சொல்கின்றன.",
  "t4.fan":"மின்விசிறியின் மின்தேக்கி (சுமார் 2–4 µF) மோட்டாரின் இரண்டாம் சுருளில் மின்னோட்டத்தை நகர்த்துகிறது; அதனால் விசிறி தானாகச் சுழலத் தொடங்குகிறது. பலவீனமான மின்தேக்கியால் விசிறி மெதுவாகச் சுழலும் அல்லது முனகும்.",
  "t4.lab":"பெரிய மின்தேக்கியை மின்கலத்தால் மின்னேற்றி, சிறிய விளக்கு அல்லது LED இணைக்கவும்: சேமித்த ஆற்றல் தீரத் தீர அது ஒளிர்ந்து மங்குகிறது. பெரிய மின்தேக்கிகள் மின்னூட்டத்துடன் இருக்கலாம்; தொடும் முன் பாதுகாப்பாக மின்னிறக்கம் செய்யவும்.",
  "q1":"பலகையில்: {C} µF மின்தேக்கி {V} V வரை மின்னேற்றப்பட்டுள்ளது. சேமித்த மின்னூட்டத்தையும் ஆற்றலையும் காண்க.",
  "q2":"ஒரு மின்தேக்கி {V} V இல் {Q} mC மின்னூட்டத்தைச் சேமிக்கிறது. அதன் மின்தேக்குத்திறன் என்ன?",
  "q3":"டிஃபிப்ரிலேட்டரின் {C} µF மின்தேக்கி {V} V வரை மின்னேற்றப்பட்டுள்ளது. அது எவ்வளவு ஆற்றலைச் சேமிக்கிறது?",
  "q4":"கேமரா ஃபிளாஷுக்கு {C} µF மின்தேக்கியிலிருந்து {E} J தேவை. மின்தேக்கியை எத்தனை வோல்ட் வரை மின்னேற்ற வேண்டும்?",
  "c.charging":"மின்னேறுகிறது…","c.full":"மின்னேறியது","c.energy":"சேமித்த ஆற்றல்"
 },
 kn:{
  "p.cm":"ಜೋಡಣೆ","p.C2":"ಎರಡನೇ ಧಾರಕ C₂","p.K":"ಪರಾವಿದ್ಯುತ್ ಸ್ಥಿರಾಂಕ K (1 = ಗಾಳಿ)","ex.caraudio":"🚗 ಕಾರ್ ಆಡಿಯೋದ ಸಮಾಂತರ ಧಾರಕಗಳು","ex.repair":"🧰 ದುರಸ್ತಿ ಮೇಜು: ಸರಣಿಯಲ್ಲಿ ಎರಡು ಧಾರಕಗಳು","ex.tank":"💧 ಹೊಲದ ನೀರಿನ ಟ್ಯಾಂಕಿನ ಮಟ್ಟ ಸಂವೇದಕ (ಪರಾವಿದ್ಯುತ್)","v.V1":"C₁ · C₂ ಅಡ್ಡಲಾಗಿ ವೋಲ್ಟೇಜ್","v.Q12":"C₁ · C₂ ಮೇಲಿನ ಆವೇಶ","v.K":"ಪರಾವಿದ್ಯುತ್","t4.caraudio":"ಕಾರ್ ಆಡಿಯೋ ವರ್ಧಕಗಳು 12–14 V ಬ್ಯಾಟರಿ ಸಾಲಿಗೆ ದೊಡ್ಡ ಧಾರಕಗಳನ್ನು ಸಮಾಂತರವಾಗಿ ಜೋಡಿಸುತ್ತವೆ: ಧಾರಕತೆಗಳು ಕೂಡಿ, ಆಳವಾದ ಬಾಸ್ ಧ್ವನಿಗೆ ವೇಗದ ವಿದ್ಯುತ್ ಪ್ರವಾಹದ ಸ್ಫೋಟಗಳನ್ನು ನೀಡುತ್ತವೆ.","t4.repair":"ಸರಿಯಾದ ಭಾಗ ಇಲ್ಲದಿದ್ದರೆ ದುರಸ್ತಿ ಮಾಡುವವರು ಎರಡು ಧಾರಕಗಳನ್ನು ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಬಹುದು: ಫಲಿತಾಂಶ ಎರಡಕ್ಕಿಂತ ಚಿಕ್ಕದು; ಪ್ರತಿ ಭಾಗವೂ ತನ್ನ ಪಾಲಿನ ವೋಲ್ಟೇಜ್ ತಾಳಬೇಕು.","t4.tank":"ನೀರಿನ ಮಟ್ಟ ಸಂವೇದಕದಲ್ಲಿ ಟ್ಯಾಂಕಿನೊಳಗೆ ಎರಡು ಫಲಕಗಳಿವೆ. ಅವುಗಳ ನಡುವೆ ನೀರು (K ≈ 80) ಇದ್ದರೆ C ಗಾಳಿಗಿಂತ (K = 1) ಬಹಳ ದೊಡ್ಡದಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಟ್ಯಾಂಕ್ ತುಂಬಿದಂತೆ ಓದು ಏರುತ್ತದೆ.","t5":"ಸಮಾಂತರ ಫಲಕ ಧಾರಕ: C = Kε₀A ÷ d. 0.01 m² ಫಲಕಗಳು 1 mm ಅಂತರದಲ್ಲಿ, K = {K} ನೊಂದಿಗೆ, ಕೇವಲ {pf} pF ಕೊಡುತ್ತವೆ; ನಿಜವಾದ ಧಾರಕಗಳು ಮೈಕ್ರೋಫ್ಯಾರಡ್ ತಲುಪಲು ಉದ್ದ ತೆಳುವಾದ ಹಾಳೆಗಳನ್ನು ಬಹಳ ತೆಳುವಾದ ಪರಾವಿದ್ಯುತ್‌ನೊಂದಿಗೆ ಸುತ್ತುತ್ತವೆ.","t6s":"ಸರಣಿಯಲ್ಲಿ ಪ್ರತಿ ಧಾರಕದ ಮೇಲೆ ಒಂದೇ ಆವೇಶ {Q} mC; ವೋಲ್ಟೇಜ್ ಹಂಚಿಕೆಯಾಗುತ್ತದೆ: V₁ = {V1} V, V₂ = {V2} V (ಚಿಕ್ಕ ಧಾರಕ ಹೆಚ್ಚು ಪಡೆಯುತ್ತದೆ). 1/C = 1/C₁ + 1/C₂ ಇಂದ C = {C} µF, ಎರಡಕ್ಕಿಂತಲೂ ಕಡಿಮೆ.","t6p":"ಸಮಾಂತರದಲ್ಲಿ ಎರಡಕ್ಕೂ ಪೂರ್ಣ {V} V ಸಿಗುತ್ತದೆ, ಆವೇಶಗಳು ಕೂಡುತ್ತವೆ: Q₁ = {Q1} mC, Q₂ = {Q2} mC. C = C₁ + C₂ = {C} µF.","t7":"K = {K} ಪರಾವಿದ್ಯುತ್‌ನಲ್ಲಿ ಅಣುಗಳು ಧ್ರುವೀಕರಣಗೊಳ್ಳುತ್ತವೆ: ಅವುಗಳ ತುದಿಗಳು ಎದುರು ಫಲಕಗಳ ಕಡೆ ತಿರುಗುತ್ತವೆ, ಪ್ರೇರಿತ ಆವೇಶಗಳು ಒಳಗಿನ ಕ್ಷೇತ್ರವನ್ನು E₀ ÷ K ಗೆ ಇಳಿಸುತ್ತವೆ. ಆಗ ಅದೇ ವೋಲ್ಟೇಜ್ K ಪಟ್ಟು ಆವೇಶ ಹಿಡಿಯುತ್ತದೆ: C = K × C₀ = {C1} µF.","q1p":"ಫಲಕದಲ್ಲಿ: ಧಾರಕಗಳು C₁ = {C1} µF ಮತ್ತು C₂ = {C2} µF ಅನ್ನು {V} V ಗೆ ಸಮಾಂತರವಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ. ಒಟ್ಟು ಧಾರಕತೆ, ಆವೇಶ ಮತ್ತು ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q1s":"ಫಲಕದಲ್ಲಿ: ಧಾರಕಗಳು C₁ = {C1} µF ಮತ್ತು C₂ = {C2} µF ಅನ್ನು {V} V ಗೆ ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಲಾಗಿದೆ. ಒಟ್ಟು ಧಾರಕತೆ, ಆವೇಶ ಮತ್ತು ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q1k":"ಫಲಕದಲ್ಲಿ: {C} µF ಧಾರಕದಲ್ಲಿ K = {K} ಪರಾವಿದ್ಯುತ್ ತುಂಬಿ {V} V ಗೆ ಆವೇಶಗೊಳಿಸಲಾಗಿದೆ. ಹೊಸ ಧಾರಕತೆ, ಆವೇಶ ಮತ್ತು ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"{a} µF ಮತ್ತು {b} µF ಧಾರಕಗಳು {V} V ಗೆ ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಲ್ಪಟ್ಟಿವೆ. ಸಮಾನ ಧಾರಕತೆ ಮತ್ತು ಪ್ರತಿಯೊಂದರ ಅಡ್ಡಲಾಗಿ ವೋಲ್ಟೇಜ್ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"{a} µF ಮತ್ತು {b} µF ಧಾರಕಗಳು {V} V ಬ್ಯಾಟರಿಗೆ ಸಮಾಂತರವಾಗಿ ಜೋಡಿಸಲ್ಪಟ್ಟಿವೆ. ಸಮಾನ ಧಾರಕತೆ ಮತ್ತು ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"ಒಂದು ಸಮಾಂತರ ಫಲಕ ಧಾರಕದ ಫಲಕಗಳು {A} cm², {d} mm ಅಂತರ, ನಡುವೆ K = {K} ಪರಾವಿದ್ಯುತ್. ಅದರ ಧಾರಕತೆ ಕಂಡುಹಿಡಿಯಿರಿ. (ε₀ = 8.85 × 10⁻¹² F/m)","q8":"{C} µF ಧಾರಕವನ್ನು {V} V ಗೆ ಆವೇಶಗೊಳಿಸಿ ಸಂಪರ್ಕ ತೆಗೆಯಲಾಗಿದೆ. ನಂತರ K = {K} ಪರಾವಿದ್ಯುತ್ ಹಲಗೆಯನ್ನು ಒಳಗೆ ತಳ್ಳಲಾಗುತ್ತದೆ. ಹೊಸ ವೋಲ್ಟೇಜ್ ಮತ್ತು ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","s8":"ಆವೇಶ Q ಬದಲಾಗುವುದಿಲ್ಲ (ಪ್ರತ್ಯೇಕ); C, K ಪಟ್ಟು ಹೆಚ್ಚುತ್ತದೆ, ಆದ್ದರಿಂದ V = Q ÷ C, K ಪಟ್ಟು ಇಳಿಯುತ್ತದೆ",
  "name":"ಕೆಪಾಸಿಟರ್‌ಗಳು (Q = CV, E = ½CV²)",
  "fsub":"ಸಂಗ್ರಹಿತ ಆವೇಶ Q = C × V; ಸಂಗ್ರಹಿತ ಶಕ್ತಿ E = ½ C V² = ½ Q V; 1 µF = 10⁻⁶ F",
  "idea":"ಕೆಪಾಸಿಟರ್ ಎಂದರೆ ನಡುವೆ ಅವಾಹಕ ಇರುವ ಎರಡು ಲೋಹದ ತಟ್ಟೆಗಳು. ಬ್ಯಾಟರಿ ಒಂದು ತಟ್ಟೆಯಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ತೆಗೆದು ಇನ್ನೊಂದಕ್ಕೆ ತಳ್ಳುತ್ತದೆ; ಹೀಗೆ ತಟ್ಟೆಗಳು ಆವೇಶ ಮತ್ತು ಶಕ್ತಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ, ಬಹಳ ವೇಗವಾಗಿ ಬಿಡುಗಡೆ ಮಾಡಬಲ್ಲವು.",
  "p.C":"ಕೆಪಾಸಿಟೆನ್ಸ್ C","p.V":"ವೋಲ್ಟೇಜ್ V",
  "ex.flash":"📸 ಮದುವೆಯಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್","ex.defib":"🏥 ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಡಿಫಿಬ್ರಿಲೇಟರ್","ex.fan":"🌀 ಮನೆಯ ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಕೆಪಾಸಿಟರ್","ex.lab":"🔋 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಕೆಪಾಸಿಟರ್ ಚಾರ್ಜ್ ಮಾಡುವುದು",
  "v.C":"ಕೆಪಾಸಿಟೆನ್ಸ್","v.V":"ವೋಲ್ಟೇಜ್","v.Q":"ಸಂಗ್ರಹಿತ ಆವೇಶ Q","v.E":"ಸಂಗ್ರಹಿತ ಶಕ್ತಿ E","v.h":"1 kg ಅನ್ನು ಇಷ್ಟು ಎತ್ತರಕ್ಕೆ ಎತ್ತಬಲ್ಲದು",
  "t1":"{V} V ವರೆಗೆ ಚಾರ್ಜ್ ಮಾಡಿದ {C} µF ಕೆಪಾಸಿಟರ್‌ನಲ್ಲಿ Q = C × V = {Q} mC ಆವೇಶ ಇದೆ: ಒಂದು ತಟ್ಟೆಯಲ್ಲಿ ಧನ, ಇನ್ನೊಂದರಲ್ಲಿ ಋಣ.",
  "t2":"ಅದು E = ½ C V² = {E} J ಶಕ್ತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ. ವೋಲ್ಟೇಜ್ ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ಶಕ್ತಿ ನಾಲ್ಕರಷ್ಟಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಆವೇಶ ಮತ್ತು ತಳ್ಳುವಿಕೆ ಎರಡೂ ಎರಡರಷ್ಟಾಗುತ್ತವೆ.",
  "t3":"ಕೇಳಿ: ಶಕ್ತಿ QV ಅಲ್ಲ, ½QV ಏಕೆ? (ಮೊದಲ ಆವೇಶಗಳು ಸುಲಭವಾಗಿ ಹೋಗುತ್ತವೆ; ನಂತರದವನ್ನು ಈಗಾಗಲೇ ಏರಿದ ವೋಲ್ಟೇಜ್ ವಿರುದ್ಧ ತಳ್ಳಬೇಕು, ಆದ್ದರಿಂದ ಸರಾಸರಿ ತಳ್ಳುವಿಕೆ ಅರ್ಧ.)",
  "t4.flash":"ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್ ಸಣ್ಣ ಕೋಶಗಳಿಂದ ತನ್ನ ಕೆಪಾಸಿಟರ್ ಅನ್ನು ನಿಧಾನವಾಗಿ ಚಾರ್ಜ್ ಮಾಡಿ, ಸೆಕೆಂಡಿನ ಸಾವಿರದ ಒಂದು ಭಾಗದಲ್ಲಿ ಫ್ಲ್ಯಾಶ್ ನಳಿಕೆಗೆ ಖಾಲಿ ಮಾಡುತ್ತದೆ: ಬಹಳ ಪ್ರಖರ, ಬಹಳ ಕಿರಿದಾದ ಹೊಳಪು.",
  "t4.defib":"ಡಿಫಿಬ್ರಿಲೇಟರ್ ಕೆಲವು ನೂರು ಜೂಲ್ ಸಂಗ್ರಹಿಸಿ, ಎರಡು ಪ್ಯಾಡ್‌ಗಳ ಮೂಲಕ ಕೆಲವು ಮಿಲಿಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ; ನಿಂತ ಹೃದಯ ಮತ್ತೆ ಸಾಮಾನ್ಯವಾಗಿ ಬಡಿಯಲು ನೆರವಾಗುತ್ತದೆ. ಸಾರ್ವಜನಿಕ ಯಂತ್ರಗಳು ಹಂತ ಹಂತದ ಸೂಚನೆಗಳನ್ನು ಮಾತನಾಡಿ ಹೇಳುತ್ತವೆ.",
  "t4.fan":"ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಕೆಪಾಸಿಟರ್ (ಸುಮಾರು 2–4 µF) ಮೋಟಾರ್‌ನ ಎರಡನೇ ಸುರುಳಿಯ ಪ್ರವಾಹವನ್ನು ಸರಿಸುತ್ತದೆ, ಇದರಿಂದ ಫ್ಯಾನ್ ತಾನಾಗಿಯೇ ತಿರುಗಲು ಆರಂಭಿಸುತ್ತದೆ. ದುರ್ಬಲ ಕೆಪಾಸಿಟರ್‌ನಿಂದ ಫ್ಯಾನ್ ನಿಧಾನವಾಗುತ್ತದೆ ಅಥವಾ ಗುಂಯ್‌ಗುಡುತ್ತದೆ.",
  "t4.lab":"ದೊಡ್ಡ ಕೆಪಾಸಿಟರ್ ಅನ್ನು ಬ್ಯಾಟರಿಯಿಂದ ಚಾರ್ಜ್ ಮಾಡಿ, ಸಣ್ಣ ಬಲ್ಬ್ ಅಥವಾ LED ಜೋಡಿಸಿ: ಸಂಗ್ರಹಿತ ಶಕ್ತಿ ಮುಗಿದಂತೆ ಅದು ಹೊಳೆದು ಮಂಕಾಗುತ್ತದೆ. ದೊಡ್ಡ ಕೆಪಾಸಿಟರ್‌ಗಳು ಚಾರ್ಜ್ ಉಳಿಸಿಕೊಂಡಿರಬಹುದು, ಮುಟ್ಟುವ ಮೊದಲು ಸುರಕ್ಷಿತವಾಗಿ ಡಿಸ್ಚಾರ್ಜ್ ಮಾಡಿ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {C} µF ಕೆಪಾಸಿಟರ್ ಅನ್ನು {V} V ವರೆಗೆ ಚಾರ್ಜ್ ಮಾಡಲಾಗಿದೆ. ಸಂಗ್ರಹಿತ ಆವೇಶ ಮತ್ತು ಶಕ್ತಿಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಕೆಪಾಸಿಟರ್ {V} V ನಲ್ಲಿ {Q} mC ಆವೇಶವನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಅದರ ಕೆಪಾಸಿಟೆನ್ಸ್ ಎಷ್ಟು?",
  "q3":"ಡಿಫಿಬ್ರಿಲೇಟರ್‌ನ {C} µF ಕೆಪಾಸಿಟರ್ ಅನ್ನು {V} V ವರೆಗೆ ಚಾರ್ಜ್ ಮಾಡಲಾಗಿದೆ. ಅದು ಎಷ್ಟು ಶಕ್ತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ?",
  "q4":"ಕ್ಯಾಮೆರಾ ಫ್ಲ್ಯಾಶ್‌ಗೆ {C} µF ಕೆಪಾಸಿಟರ್‌ನಿಂದ {E} J ಬೇಕು. ಕೆಪಾಸಿಟರ್ ಅನ್ನು ಎಷ್ಟು ವೋಲ್ಟ್‌ವರೆಗೆ ಚಾರ್ಜ್ ಮಾಡಬೇಕು?",
  "c.charging":"ಚಾರ್ಜ್ ಆಗುತ್ತಿದೆ…","c.full":"ಚಾರ್ಜ್ ಆಗಿದೆ","c.energy":"ಸಂಗ್ರಹಿತ ಶಕ್ತಿ"
 }
},
kw:{
  en:{poly:["polythene","polyethylene"],mica:["mica"],water:["water"],par:["in parallel","parallel combination","connected in parallel"],ser:["in series","series combination","connected in series"],law:["capacitors in series","capacitors in parallel","dielectric constant","parallel-plate capacitor","parallel plate capacitor","capacitor","capacitance","farad","stored energy","energy stored","q = cv","q=cv","½cv²","1/2 cv"],
    ex:{caraudio:["car audio","car amplifier","car stereo","subwoofer"],repair:["repair bench","repairer","repair shop","replace a capacitor"],tank:["water level","water tank","level sensor","dielectric slab","dielectric"],flash:["camera flash","flash gun","photographer","wedding photo"],defib:["defibrillator","defib","heart shock"],fan:["ceiling fan","table fan","fan capacitor"],lab:["school lab","laboratory","lab experiment"]},
    param:{C:["capacitance"],V:["voltage"]},cb2:["capacitor","capacitance","farad"]},
  es:{poly:["polietileno"],mica:["mica"],water:["agua"],par:["en paralelo"],ser:["en serie"],law:["condensadores en serie","condensadores en paralelo","constante dieléctrica","condensador","capacitor","capacidad eléctrica","faradio","energía almacenada"],
    ex:{caraudio:["audio del coche","amplificador del coche","subwoofer"],repair:["taller","reparación","reparar"],tank:["nivel de agua","depósito de agua","sensor de nivel","dieléctrico"],flash:["flash","cámara de fotos","fotógrafo"],defib:["desfibrilador"],fan:["ventilador de techo","ventilador"],lab:["laboratorio"]},
    param:{C:["capacidad"],V:["voltaje","tensión"]},cb2:["condensador","capacitor","faradio","capacidad eléctrica"]},
  hi:{poly:["पॉलिथीन"],mica:["अभ्रक"],water:["पानी"],par:["पार्श्वक्रम","समांतर क्रम"],ser:["श्रेणीक्रम","श्रेणी क्रम"],law:["संधारित्रों का संयोजन","परावैद्युतांक","संधारित्र","कैपेसिटर","कपैसिटर","विद्युत धारिता","फैरड","संचित ऊर्जा"],
    ex:{caraudio:["कार ऑडियो","कार स्टीरियो"],repair:["मरम्मत"],tank:["पानी की टंकी","जल स्तर","परावैद्युत"],flash:["फ्लैश","कैमरा"],defib:["डिफिब्रिलेटर","डीफिब्रिलेटर"],fan:["पंखे","पंखा"],lab:["प्रयोगशाला"]},
    param:{C:["धारिता"],V:["विभवांतर","वोल्टेज"]},cb2:["संधारित्र","कैपेसिटर","कपैसिटर","विद्युत धारिता","फैरड"]},
  te:{poly:["పాలిథీన్"],mica:["అభ్రకం","మైకా"],water:["నీటి","నీరు"],par:["సమాంతరంగా","సమాంతర సంధాన"],ser:["శ్రేణిలో","శ్రేణి సంధాన"],law:["కెపాసిటర్ల సంధానం","రోధక స్థిరాంకం","కెపాసిటర్","కెపాసిటెన్స్","కండెన్సర్","ఫారడ్","నిల్వ శక్తి"],
    ex:{caraudio:["కార్ ఆడియో","కార్ స్టీరియో"],repair:["మరమ్మత్తు","రిపేర్"],tank:["నీటి ట్యాంక","నీటి మట్టం","రోధక"],flash:["ఫ్లాష్","కెమెరా"],defib:["డీఫిబ్రిలేటర్","డిఫిబ్రిలేటర్"],fan:["ఫ్యాన్","పంకా"],lab:["ప్రయోగశాల"]},
    param:{C:["కెపాసిటెన్స్"],V:["వోల్టేజి","వోల్టేజ్"]},cb2:["కెపాసిటర్","కెపాసిటెన్స్","కండెన్సర్","ఫారడ్"]},
  ta:{poly:["பாலித்தீன்"],mica:["மைக்கா"],water:["நீர்"],par:["பக்க இணைப்பு","இணையாக"],ser:["தொடரிணைப்பு","தொடராக"],law:["மின்தேக்கிகளின் இணைப்பு","மின்காப்பு மாறிலி","மின்தேக்கி","மின்தேக்குத்திறன்","கெப்பாசிட்டர்","ஃபாரட்","சேமித்த ஆற்றல்"],
    ex:{caraudio:["கார் ஒலி","கார் ஸ்டீரியோ"],repair:["பழுதுநீக்க","பழுது"],tank:["நீர்த் தொட்டி","நீர் மட்ட","மின்காப்பு"],flash:["ஃபிளாஷ்","கேமரா"],defib:["டிஃபிப்ரிலேட்டர்","டிஃபிபிரிலேட்டர்"],fan:["மின்விசிறி","ஃபேன்"],lab:["ஆய்வக"]},
    param:{C:["மின்தேக்குத்திறன்"],V:["மின்னழுத்த"]},cb2:["மின்தேக்கி","மின்தேக்குத்திறன்","கெப்பாசிட்டர்","ஃபாரட்"]},
  kn:{poly:["ಪಾಲಿಥೀನ್"],mica:["ಅಭ್ರಕ","ಮೈಕಾ"],water:["ನೀರ"],par:["ಸಮಾಂತರವಾಗಿ","ಸಮಾಂತರ ಜೋಡಣೆ"],ser:["ಸರಣಿಯಲ್ಲಿ","ಸರಣಿ ಜೋಡಣೆ"],law:["ಧಾರಕಗಳ ಜೋಡಣೆ","ಪರಾವಿದ್ಯುತ್ ಸ್ಥಿರಾಂಕ","ಕೆಪಾಸಿಟರ್","ಕೆಪಾಸಿಟೆನ್ಸ್","ವಿದ್ಯುತ್ ಧಾರಕ","ಫ್ಯಾರಡ್","ಸಂಗ್ರಹಿತ ಶಕ್ತಿ"],
    ex:{caraudio:["ಕಾರ್ ಆಡಿಯೋ","ಕಾರ್ ಸ್ಟೀರಿಯೋ"],repair:["ದುರಸ್ತಿ","ರಿಪೇರಿ"],tank:["ನೀರಿನ ಟ್ಯಾಂಕ","ನೀರಿನ ಮಟ್ಟ","ಪರಾವಿದ್ಯುತ್"],flash:["ಫ್ಲ್ಯಾಶ್","ಕ್ಯಾಮೆರಾ"],defib:["ಡಿಫಿಬ್ರಿಲೇಟರ್"],fan:["ಫ್ಯಾನ್","ಪಂಖ"],lab:["ಪ್ರಯೋಗಾಲಯ"]},
    param:{C:["ಕೆಪಾಸಿಟೆನ್ಸ್"],V:["ವೋಲ್ಟೇಜ್"]},cb2:["ಕೆಪಾಸಿಟರ್","ಕೆಪಾಸಿಟೆನ್ಸ್","ವಿದ್ಯುತ್ ಧಾರಕ","ಫ್ಯಾರಡ್"]}
}
});
})(window.TB);
