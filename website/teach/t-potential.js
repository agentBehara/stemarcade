// Electric Field & Potential — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='potential', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const K=8.99e9, E0=8.85e-12, AREA=0.01, IDS=['dome','lightning','plates','comb','dipole','torque','system'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'dome';
const HA=0.01, PW=6.2e-30, S60=Math.sin(Math.PI/3);   // dipole half-length a (2a = 2 cm); water molecule dipole moment; sin 60°
const UNITS={'nC':1e-9,'µC':1e-6,'C':1}, uf=u=>UNITS[u]!=null?UNITS[u]:1e-6, un=u=>UNITS[u]!=null?u:'µC';   // unknown unit → µC
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
const fV=v=>{ const a=Math.abs(v); return !isFinite(v)?'—':a>=1e9?sci(v)+' V':a>=1e6?fmt(v/1e6)+' MV':a>=1e3?fmt(v/1e3)+' kV':fmt(v)+' V'; };
const Q_RE=/([+−-]?\d+(?:\.\d+)?)\s*(nc|µc|μc|uc|c|nano ?coulombs?|micro ?coulombs?|coulombs?|culombios?|कूलॉम|కూలుంబ్|கூலூம்|ಕೂಲಮ್)(?![a-z])/;
const D_RE=/(\d+(?:\.\d+)?)\s*(km|cm|mm|सेमी|से\.मी|సెం\.మీ|సెంటీమీ|செ\.மீ|சென்டிமீ|ಸೆಂ\.ಮೀ|ಸೆಂಟಿಮೀ|किमी|కి\.మీ|கி\.மீ|ಕಿ\.ಮೀ)(?![a-z])/;
// the three deepening scenes: electric dipole (axis + equator), dipole torque between plates, a system of three charges
function charge(c,x,y,pos,R){ const g=c.createRadialGradient(x-5,y-5,2,x,y,R); g.addColorStop(0,'#fff'); g.addColorStop(1,pos?'#e53935':'#1e88e5'); c.fillStyle=g; c.beginPath(); c.arc(x,y,R,0,7); c.fill();
  c.save(); c.font='800 18px '+CF; c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(pos?'+':'−',x,y+1); c.restore(); }
function bz(a,b,c2,d,u){ const v=1-u; return v*v*v*a+3*v*v*u*b+3*v*u*u*c2+u*u*u*d; }
function panel(c,title){ c.fillStyle=THEME.panel; rr(c,610,100,320,310,12); c.fill(); label(c,title,770,122,THEME.muted,12); }
function drawNew(c,W,H,p,r,t,ex,tt,done,sgn){
  const ink=THEME.ink, s=sgn<0?-1:1;
  if(ex.dip){
    const cx=230, cy=290, xL=cx-60, xR=cx+60, xp=s>0?xR:xL, xm=s>0?xL:xR;
    c.save(); c.setLineDash([5,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; [26,52].forEach(R=>{ [xL,xR].forEach(x=>{ c.beginPath(); c.ellipse(x+(x<cx?-R*0.25:R*0.25),cy,R,R*0.9,0,0,7); c.stroke(); }); });
    c.beginPath(); c.moveTo(cx,70); c.lineTo(cx,500); c.stroke(); c.restore();
    label(c,'V = 0',cx,505,THEME.muted,13);
    [40,85,135,190].forEach((h,j)=>{ [-1,1].forEach(sd=>{ const X=[xp,xp+(xp-cx)*0.7*h/40,xm+(xm-cx)*0.7*h/40,xm], Y=[cy,cy+sd*1.3*h,cy+sd*1.3*h,cy];
      c.strokeStyle=THEME.path; c.lineWidth=2; c.beginPath(); c.moveTo(X[0],Y[0]); c.bezierCurveTo(X[1],Y[1],X[2],Y[2],X[3],Y[3]); c.stroke();
      const u=((tt*0.25+j*0.17)%1); c.fillStyle=THEME.gold; c.beginPath(); c.arc(bz(...X,u),bz(...Y,u),3.5,0,7); c.fill(); }); });
    c.strokeStyle=THEME.path; c.lineWidth=2; c.beginPath(); c.moveTo(40,cy); c.lineTo(xL,cy); c.moveTo(xR,cy); c.lineTo(575,cy); c.stroke();
    charge(c,xL,cy,s<0,16); charge(c,xR,cy,s>0,16);
    arrow(c,cx-40*s,cy+40,cx+40*s,cy+40,THEME.vel,null,3); label(c,'p = '+sci(Math.abs(r.pd))+' C·m',cx,cy+62,THEME.vel,13);
    label(c,'2a = 2 cm',cx,cy-30,THEME.fric,13);
    const rp=clamp(40+70*Math.log10(r.rd/(2*HA)),40,240), px=xR+rp; c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,cy,6,0,7); c.fill();
    arrow(c,px,cy,px+46*s,cy,THEME.force,null,4); label(c,'P',px,cy-20,THEME.gold,14);
    label(c,'E = '+sci(Math.abs(r.dE))+' V/m',clamp(px,120,520),cy-74,THEME.force,14); label(c,'V = '+fV(r.dV),clamp(px,120,520),cy-48,THEME.vel,14);
    label(c,'r = '+fmt(r.rd,3)+' m',clamp((cx+px)/2+30,120,520),cy+92,THEME.fric,13);
    const qy=cy-200; c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx,qy,6,0,7); c.fill(); arrow(c,cx,qy,cx-46*s,qy,THEME.force,null,4);
    label(c,tx('c.eq')+' · E = '+sci(r.dEq)+' V/m',cx+30,qy-24,THEME.force,13);
    panel(c,tx('c.gd')); const gx=650, gy=150, gw=250, gh=200, grow=done?1:clamp(t/1.5,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let k=0;k<=Math.round(60*grow);k++){ const u=k/60, y=gy+gh-gh*0.9*Math.pow(0.15/(u+0.15),2); k?c.lineTo(gx+gw*u,y):c.moveTo(gx+gw*u,y); } c.stroke();
    c.strokeStyle=THEME.muted; c.setLineDash([4,5]); c.lineWidth=2; c.beginPath(); for(let k=0;k<=Math.round(60*grow);k++){ const u=k/60, y=gy+gh-gh*0.9*(0.15/(u+0.15)); k?c.lineTo(gx+gw*u,y):c.moveTo(gx+gw*u,y); } c.stroke(); c.setLineDash([]);
    label(c,'1/r²',gx+gw-20,gy+gh-30,THEME.vel,12); label(c,'1/r',gx+gw-20,gy+gh-75,THEME.muted,12); label(c,'r',gx+gw,gy+gh+16,THEME.muted,13); label(c,'V',gx-14,gy,THEME.muted,13);
    readout(c,['p = q × 2a','V = kp ÷ (r² − a²)','E = 2k·p·r ÷ (r² − a²)²'],W-400,12);
  } else if(ex.tq){
    const x1=150, x2=470, y1=110, y2=450, mx=310, my=280;
    for(let k=0;k<6;k++){ const y=y1+25+k*62; arrow(c,s>0?x1+16:x2-16,y,s>0?x2-16:x1+16,y,THEME.path,null,2); }
    c.fillStyle='#e53935'; c.fillRect(x1-14,y1-10,14,y2-y1+20); c.fillStyle='#1e88e5'; c.fillRect(x2,y1-10,14,y2-y1+20);
    c.save(); c.font='800 20px '+CF; c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle'; for(let k=0;k<5;k++){ c.fillText(s>0?'+':'−',x1-7,y1+30+k*75); c.fillText(s>0?'−':'+',x2+7,y1+30+k*75); } c.restore();
    for(let i=0;i<6;i++){ const f=((tt*0.3+i/6)%1), x=s>0?x1+f*(x2-x1):x2-f*(x2-x1), y=y1+50+((i*71)%280); c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); }
    const th=(s>0?0:Math.PI)-Math.PI/3, ux=Math.cos(th), uy=Math.sin(th);
    c.fillStyle='#e53935'; c.beginPath(); c.arc(mx,my,30,0,7); c.fill();
    [0.65,-0.65].forEach(da=>{ const a=th+da; c.fillStyle='#eceff1'; c.beginPath(); c.arc(mx+42*Math.cos(a),my+42*Math.sin(a),18,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke(); });
    label(c,'O',mx,my,'#fff',15); arrow(c,mx-60*ux,my-60*uy,mx+80*ux,my+80*uy,THEME.vel,null,4); label(c,'p',mx+96*ux,my+96*uy,THEME.vel,15);
    const pulse=done?1:0.6+0.4*Math.sin(t*3); c.strokeStyle=THEME.force; c.lineWidth=3; c.globalAlpha=pulse; c.beginPath(); c.arc(mx,my,110,th-0.1,th+0.7); c.stroke(); c.globalAlpha=1;
    arrow(c,mx+110*Math.cos(th+0.55),my+110*Math.sin(th+0.55),mx+110*Math.cos(th+0.75),my+110*Math.sin(th+0.75),THEME.force,null,3);
    label(c,'θ = 60°',mx+70,my+70,THEME.fric,14); label(c,'τ = '+sci(r.tau)+' N·m',mx,y2+40,THEME.force,15);
    label(c,'E = '+sci(Math.abs(r.pE))+' V/m',mx,y1-34,THEME.force,15);
    panel(c,tx('c.gt')); const gx=650, gy=160, gw=250, gh=180, grow=done?1:clamp(t/1.5,0,1);
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy+gh/2); c.lineTo(gx+gw,gy+gh/2); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.stroke();
    c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let k=0;k<=Math.round(60*grow);k++){ const u=k/60, y=gy+gh/2+0.45*gh*Math.cos(Math.PI*u); k?c.lineTo(gx+gw*u,y):c.moveTo(gx+gw*u,y); } c.stroke();
    const mxg=gx+gw/3, myg=gy+gh/2+0.45*gh*0.5; c.fillStyle=THEME.gold; c.beginPath(); c.arc(mxg,myg,6,0,7); c.fill();
    label(c,'0°',gx,gy+gh+16,THEME.muted,12); label(c,'180°',gx+gw,gy+gh+16,THEME.muted,12); label(c,'60°',mxg,gy+gh+16,THEME.gold,12); label(c,'U',gx-14,gy,THEME.muted,13);
    label(c,'U(0°) = −pE = '+sci(r.U0)+' J',gx+125,gy+gh+44,THEME.vel,13);
    readout(c,['τ = pE sin θ','U = −pE cos θ'],W-400,12);
  } else {
    const cx=280, cy=300, R=170, P=[[cx,cy-R,-s],[cx-R*0.866,cy+R*0.5,s],[cx+R*0.866,cy+R*0.5,s]];
    c.save(); c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); P.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.stroke(); c.restore();
    for(let k=0;k<3;k++){ const ph=((done?0.5:tt*0.5)+k/3)%1; c.strokeStyle=THEME.path; c.globalAlpha=1-ph; c.lineWidth=2; P.forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,20+40*ph,0,7); c.stroke(); }); } c.globalAlpha=1;
    P.forEach(([x,y,q])=>charge(c,x,y,q>0,20));
    label(c,(s>0?'−q':'+q'),cx,cy-R-34,ink,14); label(c,(s>0?'+q':'−q'),P[1][0]-10,P[1][1]+36,ink,14); label(c,(s>0?'+q':'−q'),P[2][0]+10,P[2][1]+36,ink,14);
    label(c,'r = '+fmt(p.r,3)+' m',cx,cy+R*0.5+64,THEME.fric,14);
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx,cy,6,0,7); c.fill(); arrow(c,cx,cy,cx,cy-56,THEME.force,null,4);
    label(c,'V = '+fV(r.yV),cx+90,cy+20,THEME.vel,14); label(c,'E = '+sci(r.yE)+' V/m',cx+100,cy-40,THEME.force,13);
    panel(c,tx('c.gu')); const ly=[170,215,260]; ['q₁q₂','q₁q₃','q₂q₃'].forEach((n,i)=>{ label(c,n+' : '+(i===2?'+':'−'),700,ly[i],i===2?THEME.good:THEME.force,15,'left'); });
    label(c,'U = −kq² ÷ r',770,315,THEME.ink,14); label(c,'= '+sci(r.yU)+' J',770,345,THEME.vel,15);
    readout(c,['V = Σ kqᵢ ÷ rᵢ','U = k Σ qᵢqⱼ ÷ rᵢⱼ'],W-400,12);
  }
  label(c,tx('c.ex.'+ex.id),ex.sys?280:ex.tq?310:230,40,ink,15);
}
TB.topic({
id:ID, subj:'phy', ord:13.6, short:"V = kq/r · E = kq/r²",
hint:[],
route:[{kw:'pb', s:30}],   // potential / field words beat Coulomb's Law ("nC", comb, cloud), Capacitors and Current & Charge (lightning)
formula:'V = kq ÷ r · E = kq ÷ r²',
params:{ q:{l:'p.q',u:'',min:-100,max:100,step:0.01}, unit:{l:'p.unit',choice:['nC','µC','C']}, r:{l:'p.r',u:'m',min:0.001,max:5000,step:0.001} },
examples:[
  {id:'dome',set:{q:2,unit:'µC',r:0.3}},
  {id:'lightning',set:{q:20,unit:'C',r:2000}},
  {id:'plates',set:{q:5,unit:'nC',r:0.005},plates:true},
  {id:'comb',set:{q:-10,unit:'nC',r:0.02}},
  {id:'dipole',set:{q:5,unit:'nC',r:0.1},dip:true},
  {id:'torque',set:{q:0.5,unit:'nC',r:0.05},plates:true,tq:true},
  {id:'system',set:{q:2,unit:'µC',r:0.5},sys:true}
],
calc(p){ const Q=(+p.q||0)*uf(p.unit), r=Math.max(p.r,1e-4);
  const sV=K*Q/r, sE=K*Q/(r*r), pE=Q/(E0*AREA), pV=pE*r;
  const pd=Q*2*HA, rd=Math.max(r,2*HA), dV=K*pd/(rd*rd-HA*HA), dE=2*K*pd*rd/Math.pow(rd*rd-HA*HA,2), dEq=K*Math.abs(pd)/Math.pow(rd*rd+HA*HA,1.5);
  const tau=PW*Math.abs(pE)*S60, U0=-PW*Math.abs(pE), yd=r/Math.sqrt(3), yV=K*Q/yd, yE=2*K*Math.abs(Q)/(yd*yd), yU=-K*Q*Q/r;
  return {Q,sV,sE,pE,pV,pd,rd,dV,dE,dEq,tau,U0,yd,yV,yE,yU}; },
vals(p,r,ex){
  if(ex&&ex.dip) return [[tx('v.Q'),'±'+sci(Math.abs(r.Q))+' C'],[tx('v.p'),sci(Math.abs(r.pd))+' C·m'],[tx('v.Vax'),fV(r.dV)],[tx('v.Eax'),sci(Math.abs(r.dE))+' V/m'],[tx('v.Eeq'),sci(r.dEq)+' V/m'],[tx('v.Veq'),'0 V']];
  if(ex&&ex.tq) return [[tx('v.Q'),'±'+sci(Math.abs(r.Q))+' C'],[tx('v.E'),sci(Math.abs(r.pE))+' V/m'],[tx('v.pw'),'6.2 × 10⁻³⁰ C·m'],[tx('v.tau'),sci(r.tau)+' N·m'],[tx('v.taum'),sci(PW*Math.abs(r.pE))+' N·m'],[tx('v.U0'),sci(r.U0)+' J']];
  if(ex&&ex.sys) return [[tx('v.Q'),'+q, +q, −q · q = '+sci(r.Q)+' C'],[tx('v.Vc'),fV(r.yV)],[tx('v.Ec'),sci(r.yE)+' V/m'],[tx('v.Us'),sci(r.yU)+' J']];
  const pl=!!(ex&&ex.plates), V=pl?r.pV:r.sV, E=pl?r.pE:r.sE;
  return [[tx('v.Q'),sci(r.Q)+' C'],[tx(pl?'v.Vp':'v.V'),fV(V)],[tx('v.E'),sci(Math.abs(E))+' V/m'],[tx('v.dir'),tx(E>0?(pl?'c.right':'c.out'):E<0?(pl?'c.left':'c.in'):'c.none')],
    [tx('v.F'),sci(1e-9*Math.abs(E))+' N'],[tx(pl?'v.Up':'v.U'),sci(pl?0.5*Math.abs(r.Q*V):1e-9*V)+' J']]; },
simple(p,r,ex){ const id=idOf(ex), out=[], u=un(p.unit), q=fmt(Math.abs(p.q)), R=fmt(p.r,3), neg=p.q<0, pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const pn=x=>{ const a=Math.abs(x), s=x<0?'−':''; if(a===0) return '0'; if(a<0.001) return 'less than 0.001'; if(a<1e5) return s+fmt(a); const g=+a.toPrecision(3); return s+(g<1e6?fmt(g):g<1e9?fmt(g/1e6)+' million':g<1e12?fmt(g/1e9)+' billion':fmt(g/1e12)+' trillion'); };
  const kU={nC:'8.99','µC':'8,990',C:'8,990,000,000'}[u], uw={nC:'nC (nanocoulombs: billionths of a coulomb, the unit of charge)','µC':'µC (microcoulombs: millionths of a coulomb, the unit of charge)',C:'C (coulombs: the unit of charge)'}[u];
  out.push({dome:`A school dome generator holds ${q} ${uw}${neg?' of negative charge':''}. Point P is ${R} m from its centre.`,
    lightning:`A thundercloud holds ${q} ${uw}${neg?' of negative charge':''}. The ground point P is ${R} m away.`,
    plates:`Two metal plates ${R} m apart hold +${q} and −${q} ${uw}.`,
    comb:`A comb run through dry hair picks up ${q} ${uw}${neg?' of negative charge':''}. A bit of paper is ${R} m away.`,
    dipole:`A <b>dipole</b> is a + and − pair: ±${q} ${uw}, 2 cm apart. Point P is ${fmt(r.rd,3)} m from the middle.`,
    torque:`In a microwave oven, plates holding ±${q} ${uw} make a field. A water molecule (a tiny + and − pair) sits at 60° to it.`,
    system:`Three charges, +q, +q and −q, with q = ${q} ${uw}, sit at the corners of a triangle with sides ${R} m.`}[id]);
  out.push(`<b>Potential</b> (volts) is like height on a hill: the energy each bit of charge has at a spot. The <b>field</b> (volts per metre) is how steep the hill is: how hard a charge is pushed.`);
  let Eh;
  if(ex.dip){ Eh=Math.abs(r.dE); out.push(`At P: potential ≈ ${pn(r.dV)} V, field ≈ ${pn(Eh)} V/m. On the middle line between the charges the + and − cancel exactly: potential <b>0</b>.`);
    out.push(`Far away the + and − almost cancel, so the field fades much faster than for one charge: twice as far gives about <b>8 times</b> weaker.`); }
  else if(ex.tq){ Eh=Math.abs(r.pE); out.push(`The field between the plates is ${pn(Eh)} V/m. It pulls the + and − ends opposite ways, so the molecule <b>twists</b> to line up.`);
    out.push(`The twist is tiny: ${sci(r.tau)} N·m`+(r.tau>0&&r.tau<0.01?` (10${String(Math.floor(Math.log10(r.tau))).split('').map(ch=>SUP[ch]||ch).join('')} means: divide by 1 followed by ${-Math.floor(Math.log10(r.tau))} zeros)`:'')+`. The field flips billions of times a second; the twisting <b>heats the food</b>.`); }
  else if(ex.sys){ Eh=r.yE; out.push(`Potentials add as plain numbers: +q + q − q leaves one q. Each corner is ${pn(r.yd)} m from the centre, so V = ${kU} × ${q} ÷ ${pn(r.yd)} ${eq(pr(kU)*p.q/pr(pn(r.yd)),pn(r.yV))} <b>${pn(r.yV)} V</b>.`);
    out.push(`The group's energy is ${pn(r.yU)} J (joules): <b>negative</b>, so you must do work to pull the charges apart.`); }
  else if(ex.plates){ Eh=Math.abs(r.pE); out.push(`Between plates the field is the <b>same everywhere</b>: ${pn(Eh)} V/m. Potential difference = field × gap = ${pn(Eh)} × ${R} ${eq(pr(pn(Eh))*p.r,pn(r.pV))} <b>${pn(r.pV)} V</b>.`);
    out.push(`With the same charge, a wider gap gives a bigger voltage but the same field.`); }
  else { Eh=Math.abs(r.sE); if(p.q===0) out.push(`With no charge there is no hill: potential and field are 0.`);
    else { out.push(`Potential = ${kU} × charge ÷ distance = ${kU} × ${neg?'(−'+q+')':q} ÷ ${R} ${eq(pr(kU)*p.q/p.r,pn(r.sV))} <b>${pn(r.sV)} V</b>`+(Math.abs(r.sV)>=1e3&&Math.abs(r.sV)<1e9?` (${fV(r.sV).replace('-','−')}).`:'.'));
      out.push(`Field = potential ÷ distance ≈ <b>${pn(Eh)} V/m</b>, pointing ${neg?'in towards':'out from'} the charge. Twice as far: potential halves, field drops to a quarter.`); } }
  if(Eh>3e6) out.push(`Air sparks above about 3,000,000 V/m, so the charge would leak away as sparks: just a what-if.`);
  if(id==='dome') out.push(`Sparks can jump from the dome: only the teacher runs this machine.`);
  else if(id==='lightning') out.push(`In a storm, go indoors or into a car; never shelter under a tree.`);
  else if(id==='torque') out.push(`Never run a microwave empty or with metal inside.`);
  else if(ex.plates&&Math.abs(r.pV)>50) out.push(`Above 50 V a charged capacitor can give a dangerous shock: only a licensed electrician handles it.`);
  out.push(ex.dip?`Try it: move the distance slider and watch the pink field value at P fall fast.`:ex.tq?`Try it: raise the charge and watch the pink twist value grow.`:ex.sys?`Try it: double the side length and watch the energy value halve.`:ex.plates?`Try it: widen the gap and watch the potential difference grow while the pink field stays the same.`:`Try it: double the distance and watch the blue V value halve.`);
  return out.map(x=>x.replace(/[≈=] less than/g,'is less than')); },
talk(p,r,ex){ const id=idOf(ex), pl=!!(ex&&ex.plates), qs=fmt(p.q)+' '+un(p.unit);
  const t1=pl?tx('t1p',{E:sci(Math.abs(r.pE)),d:fmt(p.r,3),V:fV(r.pV)}):tx('t1',{r:fmt(p.r,3),q:qs,V:fV(r.sV),E:sci(Math.abs(r.sE)),dir:tx(r.sE>0?'c.out':r.sE<0?'c.in':'c.none')});
  const t2=pl?tx('t2p',{V2:fV(2*r.pV),E:sci(Math.abs(r.pE))}):tx('t2',{V2:fV(r.sV/2),E4:sci(Math.abs(r.sE)/4)});
  const E=Math.abs(pl?r.pE:r.sE), extra={dome:{E:sci(E),pct:fmt(100*E/3e6,1)},lightning:{V:fV(r.sV)},plates:{U:sci(0.5*Math.abs(r.Q*r.pV))},comb:{r:fmt(p.r,3),E:sci(E)}}[id];
  const Eh=Math.abs(ex&&ex.dip?r.dE:ex&&ex.sys?r.yE:pl?r.pE:r.sE), t6=tx('t6',{E:sci(Eh),dV:sci(Eh*0.001)}), t5=tx('t5');
  if(ex&&ex.dip) return [tx('t1d',{q:qs,p:sci(Math.abs(r.pd)),r:fmt(r.rd,3),V:fV(r.dV),E:sci(Math.abs(r.dE)),Eq:sci(r.dEq)}),tx('t2d'),t5,t6,tx('t4.dipole')];
  if(ex&&ex.tq) return [tx('t1t',{E:sci(Math.abs(r.pE)),tau:sci(r.tau)}),tx('t2t',{U:sci(r.U0)}),t5,t6,tx('t4.torque')];
  if(ex&&ex.sys) return [tx('t1s',{q:qs,r:fmt(p.r,3),V:fV(r.yV),E:sci(r.yE)}),tx('t2s',{U:sci(r.yU)}),t5,t6,tx('t4.system')];
  const dVg=Math.abs(pl?r.pV:r.sV);
  return [t1,t2,tx('t3'),tx('t4.'+id,extra),t5,t6,tx('t7',{V:fV(dVg),K:sci(1.6e-19*dVg),v:sci(Math.min(Math.sqrt(2*1.6e-19*dVg/9.11e-31),3e8))})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, pl=!!(ex&&ex.plates), sgn=Math.sign(r.Q), tt=done?0.6:t;
  sky(c,W,H);
  if(ex&&(ex.dip||ex.tq||ex.sys)) return drawNew(c,W,H,p,r,t,ex,tt,done,sgn);
  if(pl){
    // parallel plates: uniform field, flat equipotentials
    const gap=clamp(80+55*Math.log10(Math.max(p.r,1e-3)/0.001),80,330), x1=310-gap/2, x2=310+gap/2, y1=110, y2=440;
    c.save(); c.setLineDash([5,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; for(let k=1;k<4;k++){ const x=x1+gap*k/4; c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y2); c.stroke(); } c.restore();
    for(let k=0;k<6;k++){ const y=y1+25+k*56; if(sgn) arrow(c,sgn>0?x1+14:x2-14,y,sgn>0?x2-14:x1+14,y,THEME.path,null,2); }
    c.fillStyle='#e53935'; c.fillRect(x1-14,y1-10,14,y2-y1+20); c.fillStyle='#1e88e5'; c.fillRect(x2,y1-10,14,y2-y1+20);
    c.save(); c.font='800 20px '+CF; c.fillStyle='#fff'; c.textAlign='center'; c.textBaseline='middle'; for(let k=0;k<5;k++){ c.fillText(sgn>=0?'+':'−',x1-7,y1+30+k*65); c.fillText(sgn>=0?'−':'+',x2+7,y1+30+k*65); } c.restore();
    if(sgn) for(let i=0;i<8;i++){ const f=((tt*0.35+i/8)%1), x=sgn>0?x1+f*gap:x2-f*gap, y=y1+40+((i*53)%260); c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,4,0,7); c.fill(); }
    label(c,'d = '+fmt(p.r,3)+' m',310,y2+34,THEME.fric,15);
    label(c,'E = '+sci(Math.abs(r.pE))+' V/m',310,y1-34,THEME.force,15);
  } else {
    // a point charge (or a charged sphere): radial lines, round equipotentials, the point P at distance r
    const cx=260, cy=290, rp=clamp(60+42*Math.log10(Math.max(p.r,1e-3)/0.001),60,330), px=cx+rp;
    c.save(); c.setLineDash([5,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; [60,110,170,240].forEach(R=>{ c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); }); c.restore();
    for(let k=0;k<12;k++){ const a=k*Math.PI/6+0.26, a0=32, a1=250; c.strokeStyle=THEME.path; c.lineWidth=2; c.beginPath(); c.moveTo(cx+a0*Math.cos(a),cy+a0*Math.sin(a)); c.lineTo(cx+a1*Math.cos(a),cy+a1*Math.sin(a)); c.stroke();
      if(sgn){ const f=((tt*0.3+k*0.13)%1), d=sgn>0?a0+f*(a1-a0):a1-f*(a1-a0); c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx+d*Math.cos(a),cy+d*Math.sin(a),3.5,0,7); c.fill(); } }
    if(id==='dome'){ c.fillStyle='#90a4ae'; c.fillRect(cx-8,cy+28,16,200); c.fillStyle='#546e7a'; c.fillRect(cx-40,cy+226,80,14); }
    if(id==='lightning'){ c.fillStyle='rgba(84,110,122,0.9)'; [[-40,0,34],[0,-14,40],[40,0,34],[0,14,30]].forEach(([dx,dy,R])=>{ c.beginPath(); c.arc(cx+dx,cy+dy,R,0,7); c.fill(); }); }
    if(id==='comb'){ c.fillStyle='#6d4c41'; c.fillRect(cx-45,cy-12,90,12); for(let k=0;k<12;k++) c.fillRect(cx-44+k*7.6,cy,4,22); }
    const g=c.createRadialGradient(cx-8,cy-8,2,cx,cy,26); g.addColorStop(0,'#fff'); g.addColorStop(1,sgn>0?'#e53935':sgn<0?'#1e88e5':'#9e9e9e');
    if(id!=='comb'){ c.fillStyle=g; c.beginPath(); c.arc(cx,cy,id==='lightning'?18:26,0,7); c.fill(); }
    label(c,(sgn<0?'−':'+')+'q',cx,cy-48,ink,15);
    // point P: a rod tip under the cloud, paper bits near the comb
    if(id==='lightning'){ c.fillStyle='#b0bec5'; c.fillRect(px-3,cy,6,180); c.fillStyle=THEME.muted; c.fillRect(px-50,cy+180,100,8); }
    if(id==='comb'){ c.fillStyle='#fafafa'; for(let k=0;k<5;k++){ c.fillRect(px-20+k*9,cy+20+((k*13)%14)+(done?0:3*Math.sin(t*3+k)),6,4); } }
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,cy,6,0,7); c.fill();
    if(sgn){ const L=clamp(14*Math.log10(Math.abs(r.sE)+10),24,80); arrow(c,px,cy,px+sgn*L,cy,THEME.force); }
    label(c,'P',px,cy-22,THEME.gold,14);
    label(c,'r = '+fmt(p.r,3)+' m',(cx+px)/2,cy+40,THEME.fric,14);
    label(c,'V = '+fV(r.sV),px,cy-50,THEME.vel,15);
  }
  // graph: V against distance (1/r for a point charge, a straight line between plates)
  const gx=640, gy=150, gw=270, gh=200, grow=done?1:clamp(t/1.5,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-30,gy-50,gw+50,gh+110,12); c.fill();
  label(c,tx(pl?'c.gp':'c.gs'),gx+gw/2,gy-28,THEME.muted,12);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath();
  for(let k=0;k<=Math.round(60*grow);k++){ const u=k/60, y=pl?gy+gh-gh*0.9*u:gy+gh-gh*0.9*clamp(0.1/(u+0.1),0,1); k?c.lineTo(gx+gw*u,y):c.moveTo(gx+gw*u,y); } c.stroke();
  const mu=pl?1:0.4, my=pl?gy+gh-gh*0.9:gy+gh-gh*0.9*0.2; c.fillStyle=THEME.gold; c.beginPath(); c.arc(gx+gw*mu,my,6,0,7); c.fill();
  label(c,fV(pl?r.pV:r.sV),clamp(gx+gw*mu,gx+40,gx+gw-30),my-22,THEME.gold,13);
  label(c,pl?'x':'r',gx+gw,gy+gh+18,THEME.muted,13); label(c,'V',gx-14,gy,THEME.muted,13);
  readout(c,pl?['E = q ÷ (ε₀A)','V = E × d = '+fV(r.pV)]:['V = kq ÷ r = '+fV(r.sV),'E = kq ÷ r² = '+sci(Math.abs(r.sE))+' V/m'],W-400,12);
  label(c,tx('c.ex.'+id),pl?310:260,40,ink,15);
},
problems(p,r,ex){
  const pl=!!(ex&&ex.plates), qs=fmt(p.q)+' '+un(p.unit);
  const cur=ex&&ex.dip?{from:true,q:tx('q1d',{q:qs,r:fmt(r.rd,3)}),steps:[`p = q × 2a = ${sci(Math.abs(r.Q))} × 0.02 = ${sci(Math.abs(r.pd))} C·m`,`V = kp ÷ (r² − a²) = 8.99 × 10⁹ × ${sci(r.pd)} ÷ (${fmt(r.rd,3)}² − 0.01²) = ${fV(r.dV)}`,`E = 2k·p·r ÷ (r² − a²)² = ${sci(Math.abs(r.dE))} V/m`],ans:'V = '+fV(r.dV)+' · E = '+sci(Math.abs(r.dE))+' V/m'}
    :ex&&ex.tq?{from:true,q:tx('q1t',{q:qs}),steps:['E = q ÷ (ε₀A)',`E = ${sci(Math.abs(r.Q))} ÷ (8.85 × 10⁻¹² × 0.01) = ${sci(Math.abs(r.pE))} V/m`,`τ = pE sin θ = 6.2 × 10⁻³⁰ × ${sci(Math.abs(r.pE))} × sin 60°`],ans:'τ = '+sci(r.tau)+' N·m'}
    :ex&&ex.sys?{from:true,q:tx('q1s',{q:qs,r:fmt(p.r,3)}),steps:[`d = r ÷ √3 = ${fmt(r.yd,3)} m`,`V = k(q + q − q) ÷ d = 8.99 × 10⁹ × ${sci(r.Q)} ÷ ${fmt(r.yd,3)} = ${fV(r.yV)}`,`U = k(q·q − q·q − q·q) ÷ r = −kq² ÷ r = ${sci(r.yU)} J`],ans:'V = '+fV(r.yV)+' · U = '+sci(r.yU)+' J'}
    :pl?{from:true,q:tx('q1p',{q:qs,d:fmt(p.r,3)}),steps:['E = q ÷ (ε₀A)',`E = ${sci(r.Q)} ÷ (8.85 × 10⁻¹² × 0.01) = ${sci(Math.abs(r.pE))} V/m`,`V = E × d = ${sci(Math.abs(r.pE))} × ${fmt(p.r,3)}`],ans:'V = '+fV(Math.abs(r.pV))}
    :{from:true,q:tx('q1',{q:qs,r:fmt(p.r,3)}),steps:['V = kq ÷ r',`V = 8.99 × 10⁹ × ${sci(r.Q)} ÷ ${fmt(p.r,3)}`,`E = V ÷ r = ${sci(Math.abs(r.sE))} V/m`],ans:'V = '+fV(r.sV)+' · E = '+sci(Math.abs(r.sE))+' V/m'};
  const q2v=pick([1,2,3,4]), r2=pick([0.1,0.2,0.3,0.5]), V2=K*q2v*1e-6/r2;
  const q2={q:tx('q2',{q:q2v,r:r2}),steps:['V = kq ÷ r',`V = 8.99 × 10⁹ × ${q2v} × 10⁻⁶ ÷ ${r2}`],ans:'V = '+fV(V2)};
  const q3v=pick([2,4,5]), r3=pick([0.1,0.2,0.3]), E3=K*q3v*1e-9/(r3*r3);
  const q3={q:tx('q3',{q:q3v,r:r3}),steps:['E = kq ÷ r²',`E = 8.99 × 10⁹ × ${q3v} × 10⁻⁹ ÷ ${r3}²`],ans:'E = '+fmt(E3)+' V/m'};
  const V4=pick([100,200,500]), d4=pick([2,5,10]);
  const v4e=Math.sqrt(2*1.6e-19*V4/9.11e-31);
  const q4={q:tx('q4e',{V:V4,d:d4}),steps:[tx('s4'),`E = ${V4} ÷ ${d4/1000} = ${fmt(V4/(d4/1000))} V/m`,`K = qΔV = 1.6 × 10⁻¹⁹ × ${V4} = ${sci(1.6e-19*V4)} J = ${V4} eV`,`v = √(2qΔV ÷ m) = √(2 × ${sci(1.6e-19*V4)} ÷ 9.11 × 10⁻³¹)`],ans:'E = '+fmt(V4/(d4/1000))+' V/m · v = '+sci(v4e)+' m/s'};
  const p5=pick([1,2,4]), r5=pick([0.1,0.2,0.3]), E5=2*K*p5*1e-9/(r5*r5*r5);
  const q5={q:tx('q5',{p:p5,r:r5}),steps:['E = 2kp ÷ r³  (r ≫ a)',`E = 2 × 8.99 × 10⁹ × ${p5} × 10⁻⁹ ÷ ${r5}³`],ans:'E = '+fmt(E5)+' V/m'};
  const p6=pick([2,4,5]), E6=pick([2,3,5]), th6=pick([30,90,150]), T6=p6*1e-9*E6*1e4*Math.sin(th6*Math.PI/180);
  const q6={q:tx('q6',{p:p6,E:E6,th:th6}),steps:['τ = pE sin θ',`τ = ${p6} × 10⁻⁹ × ${E6} × 10⁴ × sin ${th6}°`],ans:'τ = '+sci(T6)+' N·m'};
  const a7=pick([2,3,4]), b7=pick([-1,2,-3]), r7=pick([10,20,30]), U7=K*a7*b7*1e-12/(r7/100);
  const q7={q:tx('q7',{q1:a7,q2:b7,r:r7}),steps:['U = kq₁q₂ ÷ r',`U = 8.99 × 10⁹ × ${a7} × 10⁻⁶ × (${b7} × 10⁻⁶) ÷ ${r7/100}`,tx(U7<0?'s7n':'s7p')],ans:'U = '+fmt(U7,3)+' J'};
  const V8=pick([120,200,300]), dV8=pick([20,40,60]), d8=pick([2,4,5]);
  const q8={q:tx('q8',{V1:V8,V2:V8-dV8,d:d8}),steps:['E = −ΔV ÷ Δx',`E = −(${V8-dV8} − ${V8}) ÷ ${d8/100}`,tx('s8')],ans:'E = '+fmt(dV8/(d8/100))+' V/m'};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const use=v=>nums.filter(n=>n.v===v||n.v===-v).forEach(n=>n.kind='used');
  const qm=Q_RE.exec(q); if(qm){ const v=+qm[1].replace('−','-'), u=qm[2]; use(Math.abs(v));
    const unit=/^n/.test(u)?'nC':/^(µ|μ|u|micro)/.test(u)?'µC':'C'; setP('unit',unit,tx('p.unit')+' = '+unit); setP('q',v,'q = '+fmt(v)+' '+unit); }
  const dm=D_RE.exec(q); if(dm){ const v=+dm[1], u=dm[2]; use(v); const f=/^(km|किमी|కి|கி|ಕಿ)/.test(u)?1000:/^(mm)/.test(u)?0.001:0.01; setP('r',v*f,'r = '+fmt(v*f,3)+' m'); }
  else { const L=x.byKind('length'); if(L.length){ L[0].kind='used'; setP('r',L[0].v*L[0].f); } }
},
tests:[
  ["en","potential and electric field near a Van de Graaff dome in the school lab, 2 µC at 0.3 m","dome",{"q":2,"unit":"µC","r":0.3}],
  ["en","electric field at a lightning rod 2 km below a cloud holding 20 C","lightning",{"q":20,"unit":"C","r":2000}],
  ["en","electric field between capacitor plates 5 mm apart, 5 nC","plates",{"q":5,"unit":"nC","r":0.005}],
  ["en","potential near a charged comb, -10 nC at 2 cm","comb",{"q":-10,"unit":"nC","r":0.02}],
  ["es","potencial eléctrico cerca de un peine cargado, -10 nC a 2 cm","comb",{"q":-10,"r":0.02}],
  ["es","campo eléctrico de una cúpula de laboratorio escolar a 0.5 m","dome",{"r":0.5}],
  ["hi","आवेशित कंघी के पास विद्युत विभव","comb",{}],
  ["te","మెరుపు నిరోధకం వద్ద విద్యుత్ క్షేత్రం","lightning",{}],
  ["ta","மின்தேக்கித் தகடுகளுக்கு இடையே மின்புலம்","plates",{}],
  ["kn","ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಗುಮ್ಮಟದ ಬಳಿ ವಿದ್ಯುತ್ ವಿಭವ, 0.3 ಮೀಟರ್","dome",{"r":0.3}],
  ["en","electric dipole of 5 nC charges: field and potential on the axis at 10 cm","dipole",{"q":5,"unit":"nC","r":0.1}],
  ["en","torque on an electric dipole: water molecule between plates with 0.5 nC, microwave oven","torque",{"q":0.5,"unit":"nC"}],
  ["en","potential energy of a system of three charges of 2 µC at the corners of a triangle","system",{"q":2,"unit":"µC"}],
  ["es","dipolo eléctrico de 5 nC: campo en el eje a 10 cm","dipole",{"q":5,"unit":"nC","r":0.1}],
  ["es","momento de torsión sobre un dipolo eléctrico en un campo uniforme entre placas","torque",{}],
  ["es","energía potencial de un sistema de cargas: tres cargas en los vértices de un triángulo","system",{}],
  ["hi","विद्युत द्विध्रुव का क्षेत्र और विभव, अक्षीय रेखा पर","dipole",{}],
  ["hi","एकसमान क्षेत्र में विद्युत द्विध्रुव पर बल आघूर्ण","torque",{}],
  ["hi","तीन आवेशों के निकाय की स्थितिज ऊर्जा, आवेशों का निकाय","system",{}],
  ["te","విద్యుత్ ద్విధ్రువం అక్షంపై క్షేత్రం, పొటెన్షియల్","dipole",{}],
  ["te","ఏకరీతి క్షేత్రంలో విద్యుత్ ద్విధ్రువంపై టార్క్","torque",{}],
  ["te","ఆవేశాల వ్యవస్థ: మూడు ఆవేశాల స్థితిజ శక్తి","system",{}],
  ["ta","மின் இருமுனையின் அச்சில் புலமும் மின்னழுத்தமும்","dipole",{}],
  ["ta","சீரான புலத்தில் மின் இருமுனை மீது திருப்பு விசை","torque",{}],
  ["ta","மின்னூட்டங்களின் அமைப்பு: மூன்று மின்னூட்டங்களின் நிலை ஆற்றல்","system",{}],
  ["kn","ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವದ ಅಕ್ಷದ ಮೇಲೆ ಕ್ಷೇತ್ರ ಮತ್ತು ವಿಭವ","dipole",{}],
  ["kn","ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲಿ ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವದ ಮೇಲಿನ ಟಾರ್ಕ್","torque",{}],
  ["kn","ಆವೇಶಗಳ ವ್ಯವಸ್ಥೆ: ಮೂರು ಆವೇಶಗಳ ಸ್ಥಿತಿ ಶಕ್ತಿ","system",{}]
],
i18n:{
 en:{
  "t7":"Energy conservation for a moving charge: crossing a potential difference ΔV, a charge gains kinetic energy qΔV = ΔK. An electron accelerated through {V} gains {K} J (1 eV per volt) and, from rest, reaches v = √(2qΔV ÷ m) ≈ {v} m/s (below light speed only while ΔV is small; X-ray tubes and old TV tubes are electron guns).","q4e":"Two parallel plates {d} mm apart have a potential difference of {V} V. Find the field between them. An electron starts at rest at the negative plate: what speed does it reach at the positive plate? (e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg)",
  "ex.dipole":"🧲 Electric dipole: field and potential","ex.torque":"🍲 Microwave oven: dipole torque","ex.system":"🎈 Three charged balloons (system of charges)","c.ex.dipole":"electric dipole","c.ex.torque":"water dipole in a field","c.ex.system":"three charges","v.p":"dipole moment p = q × 2a","v.Vax":"potential on the axis at P","v.Eax":"field on the axis at P","v.Eeq":"field on the equator (same r)","v.Veq":"potential on the equator","v.pw":"dipole moment of a water molecule","v.tau":"torque at θ = 60°","v.taum":"largest torque (θ = 90°)","v.U0":"energy when lined up, −pE","v.Vc":"potential at the centre","v.Ec":"field at the centre","v.Us":"potential energy of the three charges","t1d":"A dipole of ±{q} with 2a = 2 cm has p = {p} C·m. On its axis at {r} m: V = {V} and E = {E} V/m. On the equator V = 0 and E = {Eq} V/m, pointing opposite to p.","t2d":"Far away a dipole's field falls as 1/r³ and its potential as 1/r², faster than for one charge, because the + and − almost cancel.","t1t":"Between the plates E = {E} V/m. A water molecule (p = 6.2 × 10⁻³⁰ C·m) at 60° to the field feels a torque τ = pE sin θ = {tau} N·m that turns it to line up with E.","t2t":"In a uniform field the net force on a dipole is zero (+q and −q are pulled equally in opposite directions), but the torque is not. Its energy U = −pE cos θ is lowest, {U} J, when p points along E.","t1s":"Charges +q, +q and −q (q = {q}) sit at the corners of a triangle of side {r} m. Potentials simply add as numbers: V at the centre = {V}. Fields add as vectors: E = {E} V/m, towards the −q.","t2s":"The potential energy of a system adds over every pair: U = k(q₁q₂ + q₁q₃ + q₂q₃) ÷ r = −kq² ÷ r = {U} J. A negative U means work is needed to pull the charges apart.","t4.dipole":"Many molecules (water, HCl) are natural dipoles. Their field lines curve from + to −, and the line halfway between the charges is an equipotential with V = 0.","t4.torque":"A microwave oven's field reverses about 2.45 billion times a second. Water dipoles keep twisting to follow it, and that jiggling heats the food. Never run a microwave empty or with metal inside.","t4.system":"In a salt crystal the Na⁺ and Cl⁻ ions sit so that the total potential energy is negative, which is why the crystal holds together.","t5":"Field lines start on + charges and end on − charges, never cross (E has one direction at each point) and crowd together where E is strong; the tangent at a point gives the direction of E.","t6":"Field from potential: E = −dV/dr, so E points the way V falls fastest. Here E = {E} V/m, so V drops by about {dV} V over the next 1 mm along the field.","q1d":"On the board: an electric dipole has charges ±{q} with 2a = 2 cm. Find its dipole moment and the potential and field at {r} m from its centre on the axis.","q1t":"On the board: two plates of area 0.01 m² carry ±{q}. A water molecule (p = 6.2 × 10⁻³⁰ C·m) between them makes 60° with the field. Find E and the torque on it. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)","q1s":"On the board: charges +q, +q and −q, with q = {q}, sit at the corners of an equilateral triangle of side {r} m. Find the potential at the centre and the potential energy of the system.","q5":"An electric dipole has moment {p} × 10⁻⁹ C·m. Find the field on its axis {r} m from its centre (r ≫ a).","q6":"An electric dipole of moment {p} × 10⁻⁹ C·m makes {th}° with a uniform field of {E} × 10⁴ V/m. Find the torque on it.","q7":"Charges of {q1} µC and {q2} µC are {r} cm apart. Find the potential energy of the pair.","q8":"Along a line the potential falls from {V1} V to {V2} V over {d} cm. Find the electric field.","s7n":"U < 0: the charges attract; work is needed to separate them","s7p":"U > 0: the charges repel; work was done to bring them together","s8":"E points from high to low potential","c.eq":"equator, V = 0","c.gd":"V on the axis against r","c.gt":"energy U against angle θ","c.gu":"pairs of charges",
  "name":"Electric Field & Potential",
  "fsub":"a charge q makes a field E = kq/r² and a potential V = kq/r at distance r; between parallel plates the field is uniform and V = E·d; k = 8.99 × 10⁹ N·m²/C²",
  "idea":"A charge changes the space around it. The field E tells you the force on each coulomb placed there; the potential V tells you the energy per coulomb. Field lines run from + to −, always crossing the equipotential surfaces at right angles.",
  "p.q":"charge q","p.unit":"unit of charge","p.r":"distance r (gap d for plates)",
  "ex.dome":"🧪 Charged dome (school lab)","ex.lightning":"⚡ Lightning rod under a storm cloud","ex.plates":"🔋 Capacitor plates","ex.comb":"💇 Charged comb",
  "v.Q":"charge q","v.V":"potential V at the point P","v.Vp":"potential difference across the gap","v.E":"field strength E","v.dir":"direction of the field",
  "v.F":"force on a 1 nC test charge","v.U":"energy of a 1 nC test charge at P","v.Up":"energy stored, ½qV",
  "c.out":"outward, away from the charge","c.in":"inward, towards the charge","c.right":"from the + plate to the − plate","c.left":"from the + plate to the − plate","c.none":"no field",
  "t1":"At {r} m from a charge of {q}: V = {V} and E = {E} V/m, pointing {dir}.",
  "t1p":"Between the plates the field is uniform, E = {E} V/m everywhere, and the potential difference across the {d} m gap is V = {V}.",
  "t2":"V ∝ 1/r but E ∝ 1/r²: at twice the distance V halves to {V2} while E falls to a quarter, {E4} V/m.",
  "t2p":"With the same charge, doubling the gap doubles the potential difference to {V2}, while E stays {E} V/m.",
  "t3":"Ask: why do field lines always cross the equipotential lines at right angles? (Moving a charge along an equipotential takes no work.)",
  "t4.dome":"Dry air breaks down at about 3 × 10⁶ V/m. Here E = {E} V/m, {pct}% of that. Closer to the dome the field is stronger and sparks can jump: only the teacher runs this school-lab machine.",
  "t4.lightning":"Under the cloud V = {V}. A sharp rod tip crowds the field (E ≈ V ÷ tip radius), so the air at the tip ionises first and the strike is led to the ground through a thick copper strip.",
  "t4.plates":"A capacitor stores energy in this uniform field: ½qV = {U} J here. A bigger gap, with the same charge, stores more.",
  "t4.comb":"A comb run through dry hair picks up a few nC. At {r} m its field of {E} V/m is strong enough to lift small bits of paper.",
  "q1":"On the board: find the potential and the field at {r} m from a point charge of {q}. (k = 8.99 × 10⁹ N·m²/C²)",
  "q1p":"On the board: two plates of area 0.01 m², {d} m apart, carry charges ±{q}. Find the field between them and the potential difference. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)",
  "q2":"Find the potential at {r} m from a charge of {q} µC.",
  "q3":"Find the field strength at {r} m from a charge of {q} nC.",
  "q4":"Two parallel plates {d} mm apart have a potential difference of {V} V. Find the field between them.",
  "s4":"in a uniform field E = V ÷ d (d in metres)",
  "c.gs":"potential V against distance r","c.gp":"potential V across the gap",
  "c.ex.dome":"charged dome","c.ex.lightning":"cloud and rod","c.ex.plates":"capacitor plates","c.ex.comb":"charged comb"
 },
 es:{
  "t7":"Conservación de la energía para una carga en movimiento: al atravesar una diferencia de potencial ΔV, una carga gana energía cinética qΔV = ΔK. Un electrón acelerado por {V} gana {K} J (1 eV por voltio) y, desde el reposo, alcanza v = √(2qΔV ÷ m) ≈ {v} m/s (por debajo de la velocidad de la luz solo si ΔV es pequeño; los tubos de rayos X y los antiguos televisores son cañones de electrones).","q4e":"Dos placas paralelas separadas {d} mm tienen una diferencia de potencial de {V} V. Halla el campo entre ellas. Un electrón parte del reposo en la placa negativa: ¿qué rapidez alcanza en la positiva? (e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg)",
  "ex.dipole":"🧲 Dipolo eléctrico: campo y potencial","ex.torque":"🍲 Horno de microondas: momento sobre un dipolo","ex.system":"🎈 Tres globos cargados (sistema de cargas)","c.ex.dipole":"dipolo eléctrico","c.ex.torque":"dipolo de agua en un campo","c.ex.system":"tres cargas","v.p":"momento dipolar p = q × 2a","v.Vax":"potencial en el eje, en P","v.Eax":"campo en el eje, en P","v.Eeq":"campo en el ecuador (misma r)","v.Veq":"potencial en el ecuador","v.pw":"momento dipolar de una molécula de agua","v.tau":"momento de torsión a θ = 60°","v.taum":"momento máximo (θ = 90°)","v.U0":"energía alineado, −pE","v.Vc":"potencial en el centro","v.Ec":"campo en el centro","v.Us":"energía potencial de las tres cargas","t1d":"Un dipolo de ±{q} con 2a = 2 cm tiene p = {p} C·m. En su eje a {r} m: V = {V} y E = {E} V/m. En el ecuador V = 0 y E = {Eq} V/m, opuesto a p.","t2d":"Lejos, el campo de un dipolo baja como 1/r³ y su potencial como 1/r², más rápido que el de una sola carga, porque + y − casi se anulan.","t1t":"Entre las placas E = {E} V/m. Una molécula de agua (p = 6,2 × 10⁻³⁰ C·m) a 60° del campo sufre un momento τ = pE sen θ = {tau} N·m que la gira hasta alinearla con E.","t2t":"En un campo uniforme la fuerza neta sobre un dipolo es cero (+q y −q tiran igual en sentidos opuestos), pero el momento no. Su energía U = −pE cos θ es mínima, {U} J, cuando p apunta como E.","t1s":"Las cargas +q, +q y −q (q = {q}) están en los vértices de un triángulo de lado {r} m. Los potenciales se suman como números: V en el centro = {V}. Los campos se suman como vectores: E = {E} V/m, hacia la −q.","t2s":"La energía potencial de un sistema se suma sobre cada par: U = k(q₁q₂ + q₁q₃ + q₂q₃) ÷ r = −kq² ÷ r = {U} J. Una U negativa significa que hace falta trabajo para separar las cargas.","t4.dipole":"Muchas moléculas (agua, HCl) son dipolos naturales. Sus líneas de campo se curvan de + a −, y la línea a medio camino entre las cargas es una equipotencial con V = 0.","t4.torque":"El campo de un microondas se invierte unos 2450 millones de veces por segundo. Los dipolos del agua giran sin parar para seguirlo y esa agitación calienta la comida. Nunca enciendas el microondas vacío ni con metal dentro.","t4.system":"En un cristal de sal los iones Na⁺ y Cl⁻ se colocan de modo que la energía potencial total es negativa; por eso el cristal se mantiene unido.","t5":"Las líneas de campo nacen en cargas + y mueren en cargas −, nunca se cruzan (E tiene una sola dirección en cada punto) y se juntan donde E es intenso; la tangente en un punto da la dirección de E.","t6":"Campo a partir del potencial: E = −dV/dr, así que E apunta hacia donde V baja más rápido. Aquí E = {E} V/m, así que V baja unos {dV} V en el siguiente milímetro a lo largo del campo.","q1d":"En la pizarra: un dipolo eléctrico tiene cargas ±{q} con 2a = 2 cm. Halla su momento dipolar y el potencial y el campo a {r} m de su centro, sobre el eje.","q1t":"En la pizarra: dos placas de 0,01 m² tienen cargas ±{q}. Una molécula de agua (p = 6,2 × 10⁻³⁰ C·m) entre ellas forma 60° con el campo. Halla E y el momento sobre ella. (ε₀ = 8,85 × 10⁻¹² C²/N·m²)","q1s":"En la pizarra: las cargas +q, +q y −q, con q = {q}, están en los vértices de un triángulo equilátero de lado {r} m. Halla el potencial en el centro y la energía potencial del sistema.","q5":"Un dipolo eléctrico tiene momento {p} × 10⁻⁹ C·m. Halla el campo en su eje a {r} m de su centro (r ≫ a).","q6":"Un dipolo eléctrico de momento {p} × 10⁻⁹ C·m forma {th}° con un campo uniforme de {E} × 10⁴ V/m. Halla el momento de torsión.","q7":"Dos cargas de {q1} µC y {q2} µC están a {r} cm. Halla la energía potencial del par.","q8":"A lo largo de una línea el potencial baja de {V1} V a {V2} V en {d} cm. Halla el campo eléctrico.","s7n":"U < 0: las cargas se atraen; hace falta trabajo para separarlas","s7p":"U > 0: las cargas se repelen; se hizo trabajo para acercarlas","s8":"E apunta del potencial alto al bajo","c.eq":"ecuador, V = 0","c.gd":"V en el eje frente a r","c.gt":"energía U frente al ángulo θ","c.gu":"pares de cargas",
  "name":"Campo y potencial eléctrico",
  "fsub":"una carga q crea un campo E = kq/r² y un potencial V = kq/r a la distancia r; entre placas paralelas el campo es uniforme y V = E·d; k = 8,99 × 10⁹ N·m²/C²",
  "idea":"Una carga cambia el espacio que la rodea. El campo E indica la fuerza sobre cada culombio colocado allí; el potencial V indica la energía por culombio. Las líneas de campo van de + a − y cortan siempre en ángulo recto las superficies equipotenciales.",
  "p.q":"carga q","p.unit":"unidad de carga","p.r":"distancia r (separación d en placas)",
  "ex.dome":"🧪 Cúpula cargada (laboratorio escolar)","ex.lightning":"⚡ Pararrayos bajo una nube de tormenta","ex.plates":"🔋 Placas de un condensador","ex.comb":"💇 Peine cargado",
  "v.Q":"carga q","v.V":"potencial V en el punto P","v.Vp":"diferencia de potencial entre las placas","v.E":"intensidad del campo E","v.dir":"sentido del campo",
  "v.F":"fuerza sobre una carga de prueba de 1 nC","v.U":"energía de una carga de prueba de 1 nC en P","v.Up":"energía almacenada, ½qV",
  "c.out":"hacia fuera, alejándose de la carga","c.in":"hacia dentro, hacia la carga","c.right":"de la placa + a la placa −","c.left":"de la placa + a la placa −","c.none":"no hay campo",
  "t1":"A {r} m de una carga de {q}: V = {V} y E = {E} V/m, dirigido {dir}.",
  "t1p":"Entre las placas el campo es uniforme, E = {E} V/m en todos los puntos, y la diferencia de potencial en la separación de {d} m es V = {V}.",
  "t2":"V ∝ 1/r pero E ∝ 1/r²: al doble de distancia V baja a la mitad, {V2}, y E a la cuarta parte, {E4} V/m.",
  "t2p":"Con la misma carga, al duplicar la separación se duplica la diferencia de potencial, {V2}, y E sigue en {E} V/m.",
  "t3":"Pregunta: ¿por qué las líneas de campo cortan siempre en ángulo recto a las equipotenciales? (Mover una carga sobre una equipotencial no cuesta trabajo.)",
  "t4.dome":"El aire seco se rompe hacia 3 × 10⁶ V/m. Aquí E = {E} V/m, el {pct} % de eso. Más cerca de la cúpula el campo es mayor y pueden saltar chispas: solo el profesor maneja esta máquina del laboratorio escolar.",
  "t4.lightning":"Bajo la nube V = {V}. La punta afilada concentra el campo (E ≈ V ÷ radio de la punta), así que el aire se ioniza primero allí y el rayo baja a tierra por una gruesa cinta de cobre.",
  "t4.plates":"Un condensador guarda energía en este campo uniforme: ½qV = {U} J aquí. Con la misma carga, una separación mayor guarda más.",
  "t4.comb":"Un peine pasado por el pelo seco toma unos pocos nC. A {r} m su campo de {E} V/m basta para levantar trocitos de papel.",
  "q1":"En la pizarra: halla el potencial y el campo a {r} m de una carga puntual de {q}. (k = 8,99 × 10⁹ N·m²/C²)",
  "q1p":"En la pizarra: dos placas de 0,01 m² separadas {d} m tienen cargas ±{q}. Halla el campo entre ellas y la diferencia de potencial. (ε₀ = 8,85 × 10⁻¹² C²/N·m²)",
  "q2":"Halla el potencial a {r} m de una carga de {q} µC.",
  "q3":"Halla la intensidad del campo a {r} m de una carga de {q} nC.",
  "q4":"Dos placas paralelas separadas {d} mm tienen una diferencia de potencial de {V} V. Halla el campo entre ellas.",
  "s4":"en un campo uniforme E = V ÷ d (d en metros)",
  "c.gs":"potencial V frente a la distancia r","c.gp":"potencial V entre las placas",
  "c.ex.dome":"cúpula cargada","c.ex.lightning":"nube y pararrayos","c.ex.plates":"placas del condensador","c.ex.comb":"peine cargado"
 },
 hi:{
  "t7":"गतिमान आवेश के लिए ऊर्जा संरक्षण: विभवांतर ΔV पार करने पर आवेश गतिज ऊर्जा qΔV = ΔK पाता है। {V} से त्वरित इलेक्ट्रॉन {K} J पाता है (प्रति वोल्ट 1 eV) और विराम से v = √(2qΔV ÷ m) ≈ {v} m/s तक पहुँचता है (प्रकाश की चाल से कम केवल तब, जब ΔV छोटा हो; एक्स-किरण नली और पुरानी टीवी नली इलेक्ट्रॉन गन हैं)।","q4e":"{d} mm दूरी वाली दो समांतर प्लेटों के बीच {V} V विभवांतर है। उनके बीच क्षेत्र ज्ञात कीजिए। एक इलेक्ट्रॉन ऋण प्लेट पर विराम से चलता है: धन प्लेट पर उसकी चाल कितनी होगी? (e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg)",
  "ex.dipole":"🧲 विद्युत द्विध्रुव: क्षेत्र और विभव","ex.torque":"🍲 माइक्रोवेव ओवन: द्विध्रुव पर बल आघूर्ण","ex.system":"🎈 तीन आवेशित गुब्बारे (आवेशों का निकाय)","c.ex.dipole":"विद्युत द्विध्रुव","c.ex.torque":"क्षेत्र में जल द्विध्रुव","c.ex.system":"तीन आवेश","v.p":"द्विध्रुव आघूर्ण p = q × 2a","v.Vax":"अक्ष पर P पर विभव","v.Eax":"अक्ष पर P पर क्षेत्र","v.Eeq":"निरक्ष पर क्षेत्र (वही r)","v.Veq":"निरक्ष पर विभव","v.pw":"जल अणु का द्विध्रुव आघूर्ण","v.tau":"θ = 60° पर बल आघूर्ण","v.taum":"अधिकतम बल आघूर्ण (θ = 90°)","v.U0":"संरेखित होने पर ऊर्जा, −pE","v.Vc":"केंद्र पर विभव","v.Ec":"केंद्र पर क्षेत्र","v.Us":"तीनों आवेशों की स्थितिज ऊर्जा","t1d":"±{q} और 2a = 2 cm वाले द्विध्रुव का p = {p} C·m है। अक्ष पर {r} m पर: V = {V} और E = {E} V/m। निरक्ष पर V = 0 और E = {Eq} V/m, p के विपरीत।","t2d":"दूर जाने पर द्विध्रुव का क्षेत्र 1/r³ और विभव 1/r² के अनुसार घटता है, एक आवेश से तेज़, क्योंकि + और − लगभग एक-दूसरे को निरस्त कर देते हैं।","t1t":"प्लेटों के बीच E = {E} V/m। क्षेत्र से 60° पर रखा जल अणु (p = 6.2 × 10⁻³⁰ C·m) बल आघूर्ण τ = pE sin θ = {tau} N·m अनुभव करता है, जो उसे E की सीध में घुमाता है।","t2t":"एकसमान क्षेत्र में द्विध्रुव पर नेट बल शून्य होता है (+q और −q पर बराबर और विपरीत बल), पर बल आघूर्ण शून्य नहीं। ऊर्जा U = −pE cos θ तब न्यूनतम, {U} J, होती है जब p, E की दिशा में हो।","t1s":"आवेश +q, +q और −q (q = {q}) भुजा {r} m वाले त्रिभुज के शीर्षों पर हैं। विभव संख्याओं की तरह जुड़ते हैं: केंद्र पर V = {V}। क्षेत्र सदिशों की तरह जुड़ते हैं: E = {E} V/m, −q की ओर।","t2s":"निकाय की स्थितिज ऊर्जा हर जोड़े पर जुड़ती है: U = k(q₁q₂ + q₁q₃ + q₂q₃) ÷ r = −kq² ÷ r = {U} J। ऋणात्मक U का अर्थ है कि आवेशों को अलग करने में कार्य लगेगा।","t4.dipole":"कई अणु (जल, अमोनिया) प्राकृतिक द्विध्रुव हैं। इनकी क्षेत्र रेखाएँ + से − की ओर मुड़ती हैं, और दोनों आवेशों के ठीक बीच की रेखा V = 0 वाली समविभव रेखा है।","t4.torque":"माइक्रोवेव ओवन का क्षेत्र एक सेकंड में लगभग 245 करोड़ बार उलटता है। जल के द्विध्रुव उसके साथ घूमते रहते हैं और यही हलचल भोजन को गरम करती है। माइक्रोवेव को कभी खाली या धातु रखकर न चलाएँ।","t4.system":"नमक के क्रिस्टल में Na⁺ और Cl⁻ आयन इस तरह जमे होते हैं कि कुल स्थितिज ऊर्जा ऋणात्मक हो; इसीलिए क्रिस्टल बँधा रहता है।","t5":"क्षेत्र रेखाएँ + आवेश से निकलकर − आवेश पर समाप्त होती हैं, कभी एक-दूसरे को नहीं काटतीं (हर बिंदु पर E की एक ही दिशा) और जहाँ E प्रबल हो वहाँ सघन होती हैं; किसी बिंदु पर स्पर्श रेखा E की दिशा बताती है।","t6":"विभव से क्षेत्र: E = −dV/dr, अर्थात E उस ओर होता है जिधर V सबसे तेज़ी से घटता है। यहाँ E = {E} V/m, इसलिए क्षेत्र की दिशा में अगले 1 mm में V लगभग {dV} V घटता है।","q1d":"बोर्ड पर: एक विद्युत द्विध्रुव के आवेश ±{q} हैं और 2a = 2 cm। इसका द्विध्रुव आघूर्ण तथा अक्ष पर केंद्र से {r} m पर विभव और क्षेत्र ज्ञात करें।","q1t":"बोर्ड पर: 0.01 m² क्षेत्रफल की दो प्लेटों पर ±{q} आवेश है। उनके बीच एक जल अणु (p = 6.2 × 10⁻³⁰ C·m) क्षेत्र से 60° बनाता है। E और उस पर बल आघूर्ण ज्ञात करें। (ε₀ = 8.85 × 10⁻¹² C²/N·m²)","q1s":"बोर्ड पर: आवेश +q, +q और −q (q = {q}) भुजा {r} m वाले समबाहु त्रिभुज के शीर्षों पर हैं। केंद्र पर विभव और निकाय की स्थितिज ऊर्जा ज्ञात करें।","q5":"एक विद्युत द्विध्रुव का आघूर्ण {p} × 10⁻⁹ C·m है। अक्ष पर केंद्र से {r} m पर क्षेत्र ज्ञात करें (r ≫ a)।","q6":"{p} × 10⁻⁹ C·m आघूर्ण वाला विद्युत द्विध्रुव {E} × 10⁴ V/m के एकसमान क्षेत्र से {th}° बनाता है। उस पर बल आघूर्ण ज्ञात करें।","q7":"{q1} µC और {q2} µC के दो आवेश {r} cm दूर हैं। इस जोड़े की स्थितिज ऊर्जा ज्ञात करें।","q8":"एक रेखा के अनुदिश विभव {d} cm में {V1} V से घटकर {V2} V हो जाता है। विद्युत क्षेत्र ज्ञात करें।","s7n":"U < 0: आवेश आकर्षित करते हैं; उन्हें अलग करने में कार्य लगता है","s7p":"U > 0: आवेश प्रतिकर्षित करते हैं; उन्हें पास लाने में कार्य किया गया","s8":"E उच्च विभव से निम्न विभव की ओर होता है","c.eq":"निरक्ष, V = 0","c.gd":"अक्ष पर r के साथ V","c.gt":"कोण θ के साथ ऊर्जा U","c.gu":"आवेशों के जोड़े",
  "name":"विद्युत क्षेत्र और विभव",
  "fsub":"आवेश q दूरी r पर क्षेत्र E = kq/r² और विभव V = kq/r बनाता है; समांतर प्लेटों के बीच क्षेत्र एकसमान होता है और V = E·d; k = 8.99 × 10⁹ N·m²/C²",
  "idea":"आवेश अपने आसपास के स्थान को बदल देता है। क्षेत्र E वहाँ रखे हर कूलॉम पर बल बताता है; विभव V हर कूलॉम की ऊर्जा बताता है। क्षेत्र रेखाएँ + से − की ओर जाती हैं और समविभव पृष्ठों को सदा समकोण पर काटती हैं।",
  "p.q":"आवेश q","p.unit":"आवेश का मात्रक","p.r":"दूरी r (प्लेटों में अंतराल d)",
  "ex.dome":"🧪 आवेशित गुंबद (विद्यालय प्रयोगशाला)","ex.lightning":"⚡ तूफ़ानी बादल के नीचे तड़ित चालक","ex.plates":"🔋 संधारित्र की प्लेटें","ex.comb":"💇 आवेशित कंघी",
  "v.Q":"आवेश q","v.V":"बिंदु P पर विभव V","v.Vp":"अंतराल के आर-पार विभवांतर","v.E":"क्षेत्र की तीव्रता E","v.dir":"क्षेत्र की दिशा",
  "v.F":"1 nC परीक्षण आवेश पर बल","v.U":"P पर 1 nC परीक्षण आवेश की ऊर्जा","v.Up":"संचित ऊर्जा, ½qV",
  "c.out":"बाहर की ओर, आवेश से दूर","c.in":"भीतर की ओर, आवेश की ओर","c.right":"+ प्लेट से − प्लेट की ओर","c.left":"+ प्लेट से − प्लेट की ओर","c.none":"कोई क्षेत्र नहीं",
  "t1":"{q} आवेश से {r} m पर: V = {V} और E = {E} V/m, दिशा {dir}।",
  "t1p":"प्लेटों के बीच क्षेत्र एकसमान है, हर जगह E = {E} V/m, और {d} m अंतराल के आर-पार विभवांतर V = {V} है।",
  "t2":"V ∝ 1/r पर E ∝ 1/r²: दोगुनी दूरी पर V आधा होकर {V2} और E चौथाई होकर {E4} V/m हो जाता है।",
  "t2p":"आवेश वही रखकर अंतराल दोगुना करें तो विभवांतर दोगुना होकर {V2} हो जाता है, जबकि E {E} V/m ही रहता है।",
  "t3":"पूछिए: क्षेत्र रेखाएँ समविभव रेखाओं को सदा समकोण पर क्यों काटती हैं? (समविभव पर आवेश को खिसकाने में कोई कार्य नहीं लगता।)",
  "t4.dome":"सूखी हवा लगभग 3 × 10⁶ V/m पर टूट जाती है। यहाँ E = {E} V/m, उसका {pct}%। गुंबद के और पास क्षेत्र प्रबल होता है और चिंगारी कूद सकती है: विद्यालय प्रयोगशाला की यह मशीन केवल शिक्षक चलाएँ।",
  "t4.lightning":"बादल के नीचे V = {V}। नुकीला सिरा क्षेत्र को सघन करता है (E ≈ V ÷ सिरे की त्रिज्या), इसलिए सिरे की हवा पहले आयनित होती है और बिजली मोटी ताँबे की पट्टी से धरती में चली जाती है।",
  "t4.plates":"संधारित्र इसी एकसमान क्षेत्र में ऊर्जा संचित करता है: यहाँ ½qV = {U} J। आवेश वही रखकर बड़ा अंतराल अधिक ऊर्जा संचित करता है।",
  "t4.comb":"सूखे बालों में फेरी गई कंघी कुछ nC आवेश ले लेती है। {r} m पर उसका {E} V/m क्षेत्र कागज़ के छोटे टुकड़े उठाने के लिए पर्याप्त है।",
  "q1":"बोर्ड पर: {q} के बिंदु आवेश से {r} m पर विभव और क्षेत्र ज्ञात करें। (k = 8.99 × 10⁹ N·m²/C²)",
  "q1p":"बोर्ड पर: 0.01 m² क्षेत्रफल की दो प्लेटें {d} m दूर हैं और उन पर ±{q} आवेश है। उनके बीच क्षेत्र और विभवांतर ज्ञात करें। (ε₀ = 8.85 × 10⁻¹² C²/N·m²)",
  "q2":"{q} µC आवेश से {r} m पर विभव ज्ञात करें।",
  "q3":"{q} nC आवेश से {r} m पर क्षेत्र की तीव्रता ज्ञात करें।",
  "q4":"{d} mm दूर दो समांतर प्लेटों के बीच {V} V का विभवांतर है। उनके बीच क्षेत्र ज्ञात करें।",
  "s4":"एकसमान क्षेत्र में E = V ÷ d (d मीटर में)",
  "c.gs":"दूरी r के साथ विभव V","c.gp":"अंतराल के आर-पार विभव V",
  "c.ex.dome":"आवेशित गुंबद","c.ex.lightning":"बादल और तड़ित चालक","c.ex.plates":"संधारित्र की प्लेटें","c.ex.comb":"आवेशित कंघी"
 },
 te:{
  "t7":"కదిలే ఆవేశానికి శక్తి నిత్యత్వం: పొటెన్షియల్ భేదం ΔV దాటినప్పుడు ఆవేశం గతిజ శక్తి qΔV = ΔK పొందుతుంది. {V} తో త్వరితమైన ఎలక్ట్రాన్ {K} J పొందుతుంది (ప్రతి వోల్టుకు 1 eV), నిశ్చల స్థితి నుంచి v = √(2qΔV ÷ m) ≈ {v} m/s చేరుతుంది (ΔV చిన్నదైతేనే కాంతి వేగం కంటే తక్కువ; X-కిరణ గొట్టాలు, పాత టీవీ గొట్టాలు ఎలక్ట్రాన్ గన్‌లు).","q4e":"{d} mm దూరంలోని రెండు సమాంతర పలకల మధ్య {V} V పొటెన్షియల్ భేదం ఉంది. వాటి మధ్య క్షేత్రం కనుగొనండి. ఒక ఎలక్ట్రాన్ రుణ పలక వద్ద నిశ్చల స్థితి నుంచి బయలుదేరుతుంది: ధన పలక వద్ద దాని వేగం ఎంత? (e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg)",
  "ex.dipole":"🧲 విద్యుత్ ద్విధ్రువం: క్షేత్రం, పొటెన్షియల్","ex.torque":"🍲 మైక్రోవేవ్ ఓవెన్: ద్విధ్రువంపై టార్క్","ex.system":"🎈 మూడు ఆవేశిత బెలూన్లు (ఆవేశాల వ్యవస్థ)","c.ex.dipole":"విద్యుత్ ద్విధ్రువం","c.ex.torque":"క్షేత్రంలో నీటి ద్విధ్రువం","c.ex.system":"మూడు ఆవేశాలు","v.p":"ద్విధ్రువ భ్రామకం p = q × 2a","v.Vax":"అక్షంపై P వద్ద పొటెన్షియల్","v.Eax":"అక్షంపై P వద్ద క్షేత్రం","v.Eeq":"మధ్యలంబ రేఖపై క్షేత్రం (అదే r)","v.Veq":"మధ్యలంబ రేఖపై పొటెన్షియల్","v.pw":"నీటి అణువు ద్విధ్రువ భ్రామకం","v.tau":"θ = 60° వద్ద టార్క్","v.taum":"గరిష్ఠ టార్క్ (θ = 90°)","v.U0":"వరుసలో ఉన్నప్పుడు శక్తి, −pE","v.Vc":"కేంద్రం వద్ద పొటెన్షియల్","v.Ec":"కేంద్రం వద్ద క్షేత్రం","v.Us":"మూడు ఆవేశాల స్థితిజ శక్తి","t1d":"±{q}, 2a = 2 cm గల ద్విధ్రువానికి p = {p} C·m. అక్షంపై {r} m వద్ద: V = {V}, E = {E} V/m. మధ్యలంబ రేఖపై V = 0, E = {Eq} V/m, p కి వ్యతిరేకంగా.","t2d":"దూరంగా ద్విధ్రువ క్షేత్రం 1/r³ గా, పొటెన్షియల్ 1/r² గా తగ్గుతాయి; ఒక్క ఆవేశం కంటే వేగంగా, ఎందుకంటే + , − దాదాపు ఒకదానినొకటి రద్దు చేసుకుంటాయి.","t1t":"పలకల మధ్య E = {E} V/m. క్షేత్రానికి 60° వద్ద ఉన్న నీటి అణువు (p = 6.2 × 10⁻³⁰ C·m) పై టార్క్ τ = pE sin θ = {tau} N·m పనిచేసి దానిని E దిశలోకి తిప్పుతుంది.","t2t":"ఏకరీతి క్షేత్రంలో ద్విధ్రువంపై నికర బలం సున్నా (+q, −q పై సమాన, వ్యతిరేక బలాలు), కానీ టార్క్ సున్నా కాదు. శక్తి U = −pE cos θ, p దిశ E దిశలో ఉన్నప్పుడు కనిష్ఠం, {U} J.","t1s":"ఆవేశాలు +q, +q, −q (q = {q}) భుజం {r} m గల త్రిభుజ శీర్షాల వద్ద ఉన్నాయి. పొటెన్షియల్‌లు సంఖ్యల్లా కలుస్తాయి: కేంద్రం వద్ద V = {V}. క్షేత్రాలు సదిశల్లా కలుస్తాయి: E = {E} V/m, −q వైపు.","t2s":"వ్యవస్థ స్థితిజ శక్తి ప్రతి జంటపై కలుస్తుంది: U = k(q₁q₂ + q₁q₃ + q₂q₃) ÷ r = −kq² ÷ r = {U} J. రుణ U అంటే ఆవేశాలను విడదీయడానికి పని అవసరం.","t4.dipole":"చాలా అణువులు (నీరు, అమ్మోనియా) సహజ ద్విధ్రువాలు. వాటి క్షేత్ర రేఖలు + నుండి − వైపు వంగుతాయి; రెండు ఆవేశాల సరిగ్గా మధ్య రేఖ V = 0 గల సమపొటెన్షియల్.","t4.torque":"మైక్రోవేవ్ ఓవెన్ క్షేత్రం సెకనుకు సుమారు 245 కోట్ల సార్లు తిరగబడుతుంది. నీటి ద్విధ్రువాలు దానితో పాటు తిరుగుతూ ఉంటాయి, ఆ కదలికే ఆహారాన్ని వేడి చేస్తుంది. ఖాళీగా గానీ లోహం లోపల పెట్టి గానీ మైక్రోవేవ్ నడపకండి.","t4.system":"ఉప్పు స్ఫటికంలో Na⁺, Cl⁻ అయాన్లు మొత్తం స్థితిజ శక్తి రుణాత్మకంగా ఉండేలా అమరి ఉంటాయి; అందుకే స్ఫటికం కలిసి ఉంటుంది.","t5":"క్షేత్ర రేఖలు + ఆవేశం వద్ద మొదలై − ఆవేశం వద్ద ముగుస్తాయి, ఎప్పుడూ ఖండించుకోవు (ప్రతి బిందువు వద్ద E కి ఒకే దిశ), E బలంగా ఉన్నచోట దగ్గరగా ఉంటాయి; ఒక బిందువు వద్ద స్పర్శరేఖ E దిశను ఇస్తుంది.","t6":"పొటెన్షియల్ నుండి క్షేత్రం: E = −dV/dr, అంటే V అత్యంత వేగంగా తగ్గే దిశలో E ఉంటుంది. ఇక్కడ E = {E} V/m, కాబట్టి క్షేత్రం వెంట తర్వాతి 1 mm లో V సుమారు {dV} V తగ్గుతుంది.","q1d":"బోర్డుపై: ఒక విద్యుత్ ద్విధ్రువంలో ఆవేశాలు ±{q}, 2a = 2 cm. దాని ద్విధ్రువ భ్రామకం, అక్షంపై కేంద్రం నుండి {r} m వద్ద పొటెన్షియల్, క్షేత్రం కనుగొనండి.","q1t":"బోర్డుపై: 0.01 m² వైశాల్యం గల రెండు పలకలపై ±{q} ఆవేశం. వాటి మధ్య నీటి అణువు (p = 6.2 × 10⁻³⁰ C·m) క్షేత్రంతో 60° చేస్తుంది. E, దానిపై టార్క్ కనుగొనండి. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)","q1s":"బోర్డుపై: ఆవేశాలు +q, +q, −q (q = {q}) భుజం {r} m గల సమబాహు త్రిభుజ శీర్షాల వద్ద ఉన్నాయి. కేంద్రం వద్ద పొటెన్షియల్, వ్యవస్థ స్థితిజ శక్తి కనుగొనండి.","q5":"ఒక విద్యుత్ ద్విధ్రువ భ్రామకం {p} × 10⁻⁹ C·m. అక్షంపై కేంద్రం నుండి {r} m వద్ద క్షేత్రం కనుగొనండి (r ≫ a).","q6":"{p} × 10⁻⁹ C·m భ్రామకం గల విద్యుత్ ద్విధ్రువం {E} × 10⁴ V/m ఏకరీతి క్షేత్రంతో {th}° చేస్తుంది. దానిపై టార్క్ కనుగొనండి.","q7":"{q1} µC, {q2} µC ఆవేశాలు {r} cm దూరంలో ఉన్నాయి. ఈ జంట స్థితిజ శక్తి కనుగొనండి.","q8":"ఒక రేఖ వెంట {d} cm లో పొటెన్షియల్ {V1} V నుండి {V2} V కి తగ్గుతుంది. విద్యుత్ క్షేత్రం కనుగొనండి.","s7n":"U < 0: ఆవేశాలు ఆకర్షించుకుంటాయి; విడదీయడానికి పని అవసరం","s7p":"U > 0: ఆవేశాలు వికర్షించుకుంటాయి; దగ్గరకు తేవడానికి పని జరిగింది","s8":"E అధిక పొటెన్షియల్ నుండి అల్ప పొటెన్షియల్ వైపు","c.eq":"మధ్యలంబ రేఖ, V = 0","c.gd":"అక్షంపై r తో V","c.gt":"కోణం θ తో శక్తి U","c.gu":"ఆవేశాల జంటలు",
  "name":"విద్యుత్ క్షేత్రం, పొటెన్షియల్",
  "fsub":"ఆవేశం q దూరం r వద్ద క్షేత్రం E = kq/r², పొటెన్షియల్ V = kq/r ను ఏర్పరుస్తుంది; సమాంతర పలకల మధ్య క్షేత్రం ఏకరీతిగా ఉంటుంది, V = E·d; k = 8.99 × 10⁹ N·m²/C²",
  "idea":"ఆవేశం తన చుట్టూ ఉన్న ప్రదేశాన్ని మారుస్తుంది. క్షేత్రం E అక్కడ ఉంచిన ప్రతి కూలుంబ్‌పై బలాన్ని చెబుతుంది; పొటెన్షియల్ V ప్రతి కూలుంబ్ శక్తిని చెబుతుంది. క్షేత్ర రేఖలు + నుండి − వైపు వెళ్తాయి, సమపొటెన్షియల్ ఉపరితలాలను ఎప్పుడూ లంబంగా ఖండిస్తాయి.",
  "p.q":"ఆవేశం q","p.unit":"ఆవేశ ప్రమాణం","p.r":"దూరం r (పలకల మధ్య ఖాళీ d)",
  "ex.dome":"🧪 ఆవేశిత గుమ్మటం (పాఠశాల ప్రయోగశాల)","ex.lightning":"⚡ తుఫాను మేఘం కింద మెరుపు నిరోధకం","ex.plates":"🔋 కెపాసిటర్ పలకలు","ex.comb":"💇 ఆవేశిత దువ్వెన",
  "v.Q":"ఆవేశం q","v.V":"బిందువు P వద్ద పొటెన్షియల్ V","v.Vp":"ఖాళీకి ఇరువైపులా పొటెన్షియల్ భేదం","v.E":"క్షేత్ర తీవ్రత E","v.dir":"క్షేత్ర దిశ",
  "v.F":"1 nC పరీక్ష ఆవేశంపై బలం","v.U":"P వద్ద 1 nC పరీక్ష ఆవేశ శక్తి","v.Up":"నిల్వ శక్తి, ½qV",
  "c.out":"బయటికి, ఆవేశం నుండి దూరంగా","c.in":"లోపలికి, ఆవేశం వైపు","c.right":"+ పలక నుండి − పలక వైపు","c.left":"+ పలక నుండి − పలక వైపు","c.none":"క్షేత్రం లేదు",
  "t1":"{q} ఆవేశం నుండి {r} m వద్ద: V = {V}, E = {E} V/m, దిశ {dir}.",
  "t1p":"పలకల మధ్య క్షేత్రం ఏకరీతి, అన్నిచోట్లా E = {E} V/m, {d} m ఖాళీకి ఇరువైపులా పొటెన్షియల్ భేదం V = {V}.",
  "t2":"V ∝ 1/r కానీ E ∝ 1/r²: రెట్టింపు దూరంలో V సగమై {V2}, E నాలుగో వంతై {E4} V/m అవుతుంది.",
  "t2p":"అదే ఆవేశంతో ఖాళీ రెట్టింపైతే పొటెన్షియల్ భేదం రెట్టింపై {V2} అవుతుంది, E మాత్రం {E} V/m గానే ఉంటుంది.",
  "t3":"అడగండి: క్షేత్ర రేఖలు సమపొటెన్షియల్ రేఖలను ఎప్పుడూ లంబంగానే ఎందుకు ఖండిస్తాయి? (సమపొటెన్షియల్ వెంట ఆవేశాన్ని కదిలించడానికి పని అవసరం లేదు.)",
  "t4.dome":"పొడి గాలి సుమారు 3 × 10⁶ V/m వద్ద విచ్ఛిన్నమవుతుంది. ఇక్కడ E = {E} V/m, అందులో {pct}%. గుమ్మటానికి మరింత దగ్గరగా క్షేత్రం బలంగా ఉండి నిప్పురవ్వలు దూకవచ్చు: పాఠశాల ప్రయోగశాలలోని ఈ యంత్రాన్ని ఉపాధ్యాయులే నడపాలి.",
  "t4.lightning":"మేఘం కింద V = {V}. పదునైన కొన క్షేత్రాన్ని కేంద్రీకరిస్తుంది (E ≈ V ÷ కొన వ్యాసార్థం), కాబట్టి కొన వద్ద గాలి మొదట అయనీకరణం చెంది, పిడుగు మందపాటి రాగి పట్టీ ద్వారా భూమిలోకి వెళ్తుంది.",
  "t4.plates":"కెపాసిటర్ ఈ ఏకరీతి క్షేత్రంలోనే శక్తిని నిల్వ చేస్తుంది: ఇక్కడ ½qV = {U} J. అదే ఆవేశంతో పెద్ద ఖాళీ ఎక్కువ శక్తిని నిల్వ చేస్తుంది.",
  "t4.comb":"పొడి జుట్టులో దువ్విన దువ్వెన కొన్ని nC ఆవేశం పొందుతుంది. {r} m వద్ద దాని {E} V/m క్షేత్రం చిన్న కాగితం ముక్కలను లేపగలదు.",
  "q1":"బోర్డుపై: {q} బిందు ఆవేశం నుండి {r} m వద్ద పొటెన్షియల్, క్షేత్రం కనుగొనండి. (k = 8.99 × 10⁹ N·m²/C²)",
  "q1p":"బోర్డుపై: 0.01 m² వైశాల్యం గల రెండు పలకలు {d} m దూరంలో ఉన్నాయి, వాటిపై ±{q} ఆవేశం. వాటి మధ్య క్షేత్రం, పొటెన్షియల్ భేదం కనుగొనండి. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)",
  "q2":"{q} µC ఆవేశం నుండి {r} m వద్ద పొటెన్షియల్ కనుగొనండి.",
  "q3":"{q} nC ఆవేశం నుండి {r} m వద్ద క్షేత్ర తీవ్రత కనుగొనండి.",
  "q4":"{d} mm దూరంలోని రెండు సమాంతర పలకల మధ్య పొటెన్షియల్ భేదం {V} V. వాటి మధ్య క్షేత్రం కనుగొనండి.",
  "s4":"ఏకరీతి క్షేత్రంలో E = V ÷ d (d మీటర్లలో)",
  "c.gs":"దూరం r తో పొటెన్షియల్ V","c.gp":"ఖాళీలో పొటెన్షియల్ V",
  "c.ex.dome":"ఆవేశిత గుమ్మటం","c.ex.lightning":"మేఘం, నిరోధకం","c.ex.plates":"కెపాసిటర్ పలకలు","c.ex.comb":"ఆవేశిత దువ్వెన"
 },
 ta:{
  "t7":"நகரும் மின்னூட்டத்துக்கு ஆற்றல் மாறாமை: மின்னழுத்த வேறுபாடு ΔV ஐக் கடக்கும்போது மின்னூட்டம் இயக்க ஆற்றல் qΔV = ΔK பெறுகிறது. {V} மூலம் முடுக்கப்பட்ட எலக்ட்ரான் {K} J பெறுகிறது (ஒரு வோல்ட்டுக்கு 1 eV); ஓய்விலிருந்து v = √(2qΔV ÷ m) ≈ {v} m/s அடைகிறது (ΔV சிறியதாக இருந்தால் மட்டுமே ஒளியின் வேகத்துக்குக் கீழ்; X-கதிர்க் குழாய்களும் பழைய தொலைக்காட்சிக் குழாய்களும் எலக்ட்ரான் துப்பாக்கிகள்).","q4e":"{d} mm இடைவெளியுள்ள இரு இணைத் தட்டுகளுக்கு இடையே {V} V மின்னழுத்த வேறுபாடு உள்ளது. அவற்றுக்கிடையே புலத்தைக் காண்க. ஒரு எலக்ட்ரான் எதிர்த் தட்டில் ஓய்விலிருந்து புறப்படுகிறது: நேர்த் தட்டில் அதன் வேகம் என்ன? (e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg)",
  "ex.dipole":"🧲 மின் இருமுனை: புலமும் மின்னழுத்தமும்","ex.torque":"🍲 நுண்ணலை அடுப்பு: இருமுனை மீது திருப்பு விசை","ex.system":"🎈 மூன்று மின்னூட்டப் பலூன்கள் (மின்னூட்டங்களின் அமைப்பு)","c.ex.dipole":"மின் இருமுனை","c.ex.torque":"புலத்தில் நீர் இருமுனை","c.ex.system":"மூன்று மின்னூட்டங்கள்","v.p":"இருமுனைத் திருப்புத்திறன் p = q × 2a","v.Vax":"அச்சில் P இல் மின்னழுத்தம்","v.Eax":"அச்சில் P இல் புலம்","v.Eeq":"நடுவரையில் புலம் (அதே r)","v.Veq":"நடுவரையில் மின்னழுத்தம்","v.pw":"நீர் மூலக்கூறின் இருமுனைத் திருப்புத்திறன்","v.tau":"θ = 60° இல் திருப்பு விசை","v.taum":"பெரும திருப்பு விசை (θ = 90°)","v.U0":"ஒரே திசையில் இருக்கும்போது ஆற்றல், −pE","v.Vc":"மையத்தில் மின்னழுத்தம்","v.Ec":"மையத்தில் புலம்","v.Us":"மூன்று மின்னூட்டங்களின் நிலை ஆற்றல்","t1d":"±{q}, 2a = 2 cm கொண்ட இருமுனைக்கு p = {p} C·m. அச்சில் {r} m இல்: V = {V}, E = {E} V/m. நடுவரையில் V = 0, E = {Eq} V/m, p க்கு எதிர்த் திசையில்.","t2d":"தொலைவில் இருமுனையின் புலம் 1/r³ ஆகவும் மின்னழுத்தம் 1/r² ஆகவும் குறைகின்றன; ஒரு மின்னூட்டத்தைவிட வேகமாக, ஏனெனில் + உம் − உம் ஏறத்தாழ ஒன்றையொன்று சமன் செய்கின்றன.","t1t":"தகடுகளுக்கு இடையே E = {E} V/m. புலத்துடன் 60° இல் உள்ள நீர் மூலக்கூறு (p = 6.2 × 10⁻³⁰ C·m) திருப்பு விசை τ = pE sin θ = {tau} N·m பெற்று E திசைக்குத் திரும்புகிறது.","t2t":"சீரான புலத்தில் இருமுனை மீதான நிகர விசை சுழி (+q, −q மீது சமமான எதிர் விசைகள்), ஆனால் திருப்பு விசை சுழி அல்ல. ஆற்றல் U = −pE cos θ, p ஆனது E திசையில் இருக்கும்போது சிறுமம், {U} J.","t1s":"மின்னூட்டங்கள் +q, +q, −q (q = {q}) பக்கம் {r} m உள்ள முக்கோணத்தின் உச்சிகளில் உள்ளன. மின்னழுத்தங்கள் எண்களாகக் கூடுகின்றன: மையத்தில் V = {V}. புலங்கள் வெக்டர்களாகக் கூடுகின்றன: E = {E} V/m, −q நோக்கி.","t2s":"அமைப்பின் நிலை ஆற்றல் ஒவ்வொரு ஜோடிக்கும் கூடுகிறது: U = k(q₁q₂ + q₁q₃ + q₂q₃) ÷ r = −kq² ÷ r = {U} J. எதிர்க்குறி U என்றால் மின்னூட்டங்களைப் பிரிக்க வேலை தேவை.","t4.dipole":"பல மூலக்கூறுகள் (நீர், அம்மோனியா) இயற்கையான இருமுனைகள். அவற்றின் புலக்கோடுகள் + இலிருந்து − க்கு வளைகின்றன; இரு மின்னூட்டங்களுக்கும் சரியாக நடுவில் உள்ள கோடு V = 0 உள்ள சம மின்னழுத்தக் கோடு.","t4.torque":"நுண்ணலை அடுப்பின் புலம் ஒரு வினாடிக்கு சுமார் 245 கோடி முறை திசை மாறுகிறது. நீர் இருமுனைகள் அதைப் பின்பற்றித் திரும்பிக்கொண்டே இருக்கின்றன; அந்த அசைவே உணவைச் சூடாக்குகிறது. அடுப்பை வெறுமையாகவோ உலோகத்துடனோ இயக்க வேண்டாம்.","t4.system":"உப்புப் படிகத்தில் Na⁺, Cl⁻ அயனிகள் மொத்த நிலை ஆற்றல் எதிர்க்குறியாக இருக்கும்படி அமைந்துள்ளன; அதனால்தான் படிகம் இணைந்திருக்கிறது.","t5":"புலக்கோடுகள் + மின்னூட்டத்தில் தொடங்கி − மின்னூட்டத்தில் முடிகின்றன, ஒருபோதும் வெட்டிக்கொள்வதில்லை (ஒவ்வொரு புள்ளியிலும் E க்கு ஒரே திசை), E வலுவான இடத்தில் நெருக்கமாக இருக்கும்; ஒரு புள்ளியில் தொடுகோடு E இன் திசையைத் தரும்.","t6":"மின்னழுத்தத்திலிருந்து புலம்: E = −dV/dr; அதாவது V மிக வேகமாகக் குறையும் திசையில் E இருக்கும். இங்கு E = {E} V/m, எனவே புலத்தின் வழியே அடுத்த 1 mm இல் V சுமார் {dV} V குறையும்.","q1d":"பலகையில்: ஒரு மின் இருமுனையின் மின்னூட்டங்கள் ±{q}, 2a = 2 cm. அதன் இருமுனைத் திருப்புத்திறனையும், அச்சில் மையத்திலிருந்து {r} m இல் மின்னழுத்தத்தையும் புலத்தையும் காண்க.","q1t":"பலகையில்: 0.01 m² பரப்புள்ள இரு தகடுகளில் ±{q} மின்னூட்டம். அவற்றுக்கிடையே ஒரு நீர் மூலக்கூறு (p = 6.2 × 10⁻³⁰ C·m) புலத்துடன் 60° உருவாக்குகிறது. E ஐயும் அதன் மீதான திருப்பு விசையையும் காண்க. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)","q1s":"பலகையில்: மின்னூட்டங்கள் +q, +q, −q (q = {q}) பக்கம் {r} m உள்ள சமபக்க முக்கோணத்தின் உச்சிகளில் உள்ளன. மையத்தில் மின்னழுத்தத்தையும் அமைப்பின் நிலை ஆற்றலையும் காண்க.","q5":"ஒரு மின் இருமுனையின் திருப்புத்திறன் {p} × 10⁻⁹ C·m. அச்சில் மையத்திலிருந்து {r} m இல் புலத்தைக் காண்க (r ≫ a).","q6":"{p} × 10⁻⁹ C·m திருப்புத்திறன் உள்ள மின் இருமுனை {E} × 10⁴ V/m சீரான புலத்துடன் {th}° உருவாக்குகிறது. அதன் மீதான திருப்பு விசையைக் காண்க.","q7":"{q1} µC, {q2} µC மின்னூட்டங்கள் {r} cm இடைவெளியில் உள்ளன. இந்த ஜோடியின் நிலை ஆற்றலைக் காண்க.","q8":"ஒரு கோட்டின் வழியே {d} cm இல் மின்னழுத்தம் {V1} V இலிருந்து {V2} V ஆகக் குறைகிறது. மின்புலத்தைக் காண்க.","s7n":"U < 0: மின்னூட்டங்கள் ஈர்க்கின்றன; பிரிக்க வேலை தேவை","s7p":"U > 0: மின்னூட்டங்கள் விலக்குகின்றன; அருகே கொண்டுவர வேலை செய்யப்பட்டது","s8":"E உயர் மின்னழுத்தத்திலிருந்து தாழ் மின்னழுத்தம் நோக்கி","c.eq":"நடுவரை, V = 0","c.gd":"அச்சில் r உடன் V","c.gt":"கோணம் θ உடன் ஆற்றல் U","c.gu":"மின்னூட்ட ஜோடிகள்",
  "name":"மின்புலமும் மின்னழுத்தமும்",
  "fsub":"மின்னூட்டம் q தொலைவு r இல் மின்புலம் E = kq/r², மின்னழுத்தம் V = kq/r ஐ உருவாக்கும்; இணைத் தகடுகளுக்கு இடையே புலம் சீரானது, V = E·d; k = 8.99 × 10⁹ N·m²/C²",
  "idea":"மின்னூட்டம் தன்னைச் சுற்றியுள்ள இடத்தை மாற்றுகிறது. மின்புலம் E அங்கு வைக்கப்படும் ஒவ்வொரு கூலூமின் மீதான விசையைக் கூறும்; மின்னழுத்தம் V ஒவ்வொரு கூலூமின் ஆற்றலைக் கூறும். புலக்கோடுகள் + இலிருந்து − க்குச் செல்கின்றன, சம மின்னழுத்தப் பரப்புகளை எப்போதும் செங்குத்தாக வெட்டுகின்றன.",
  "p.q":"மின்னூட்டம் q","p.unit":"மின்னூட்ட அலகு","p.r":"தொலைவு r (தகடுகளுக்கு இடைவெளி d)",
  "ex.dome":"🧪 மின்னூட்டம் பெற்ற குவிமாடம் (பள்ளி ஆய்வகம்)","ex.lightning":"⚡ புயல் மேகத்தின் கீழ் இடிதாங்கி","ex.plates":"🔋 மின்தேக்கித் தகடுகள்","ex.comb":"💇 மின்னூட்டம் பெற்ற சீப்பு",
  "v.Q":"மின்னூட்டம் q","v.V":"புள்ளி P இல் மின்னழுத்தம் V","v.Vp":"இடைவெளியின் குறுக்கே மின்னழுத்த வேறுபாடு","v.E":"புலச் செறிவு E","v.dir":"புலத்தின் திசை",
  "v.F":"1 nC சோதனை மின்னூட்டத்தின் மீது விசை","v.U":"P இல் 1 nC சோதனை மின்னூட்டத்தின் ஆற்றல்","v.Up":"சேமிக்கப்பட்ட ஆற்றல், ½qV",
  "c.out":"வெளிநோக்கி, மின்னூட்டத்திலிருந்து விலகி","c.in":"உள்நோக்கி, மின்னூட்டத்தை நோக்கி","c.right":"+ தகட்டிலிருந்து − தகட்டுக்கு","c.left":"+ தகட்டிலிருந்து − தகட்டுக்கு","c.none":"புலம் இல்லை",
  "t1":"{q} மின்னூட்டத்திலிருந்து {r} m இல்: V = {V}, E = {E} V/m, திசை {dir}.",
  "t1p":"தகடுகளுக்கு இடையே புலம் சீரானது, எங்கும் E = {E} V/m; {d} m இடைவெளியின் குறுக்கே மின்னழுத்த வேறுபாடு V = {V}.",
  "t2":"V ∝ 1/r ஆனால் E ∝ 1/r²: இரு மடங்கு தொலைவில் V பாதியாகி {V2}, E காலாகி {E4} V/m ஆகும்.",
  "t2p":"அதே மின்னூட்டத்துடன் இடைவெளியை இரட்டித்தால் மின்னழுத்த வேறுபாடு இரட்டித்து {V2} ஆகும்; E மட்டும் {E} V/m ஆகவே இருக்கும்.",
  "t3":"கேளுங்கள்: புலக்கோடுகள் சம மின்னழுத்தக் கோடுகளை ஏன் எப்போதும் செங்குத்தாக வெட்டுகின்றன? (சம மின்னழுத்தத்தின் வழியே மின்னூட்டத்தை நகர்த்த வேலை தேவையில்லை.)",
  "t4.dome":"உலர்ந்த காற்று சுமார் 3 × 10⁶ V/m இல் முறிவடையும். இங்கு E = {E} V/m, அதில் {pct}%. குவிமாடத்துக்கு இன்னும் அருகில் புலம் வலுவாகி தீப்பொறி தாவலாம்: பள்ளி ஆய்வகத்தின் இந்த இயந்திரத்தை ஆசிரியர் மட்டுமே இயக்க வேண்டும்.",
  "t4.lightning":"மேகத்தின் கீழ் V = {V}. கூர்மையான முனை புலத்தைச் செறிவாக்குகிறது (E ≈ V ÷ முனையின் ஆரம்); எனவே முனையில் காற்று முதலில் அயனியாகி, மின்னல் தடிமனான செப்புப் பட்டை வழியே தரைக்குச் செல்கிறது.",
  "t4.plates":"மின்தேக்கி இந்தச் சீரான புலத்தில்தான் ஆற்றலைச் சேமிக்கிறது: இங்கு ½qV = {U} J. அதே மின்னூட்டத்துடன் பெரிய இடைவெளி அதிக ஆற்றலைச் சேமிக்கும்.",
  "t4.comb":"உலர்ந்த முடியில் சீவிய சீப்பு சில nC மின்னூட்டம் பெறுகிறது. {r} m இல் அதன் {E} V/m புலம் சிறு காகிதத் துண்டுகளைத் தூக்கப் போதுமானது.",
  "q1":"பலகையில்: {q} புள்ளி மின்னூட்டத்திலிருந்து {r} m இல் மின்னழுத்தத்தையும் புலத்தையும் காண்க. (k = 8.99 × 10⁹ N·m²/C²)",
  "q1p":"பலகையில்: 0.01 m² பரப்புள்ள இரு தகடுகள் {d} m இடைவெளியில் ±{q} மின்னூட்டம் கொண்டுள்ளன. அவற்றுக்கிடையே புலத்தையும் மின்னழுத்த வேறுபாட்டையும் காண்க. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)",
  "q2":"{q} µC மின்னூட்டத்திலிருந்து {r} m இல் மின்னழுத்தத்தைக் காண்க.",
  "q3":"{q} nC மின்னூட்டத்திலிருந்து {r} m இல் புலச் செறிவைக் காண்க.",
  "q4":"{d} mm இடைவெளியுள்ள இரு இணைத் தகடுகளுக்கிடையே மின்னழுத்த வேறுபாடு {V} V. அவற்றுக்கிடையே புலத்தைக் காண்க.",
  "s4":"சீரான புலத்தில் E = V ÷ d (d மீட்டரில்)",
  "c.gs":"தொலைவு r உடன் மின்னழுத்தம் V","c.gp":"இடைவெளியில் மின்னழுத்தம் V",
  "c.ex.dome":"மின்னூட்டக் குவிமாடம்","c.ex.lightning":"மேகமும் இடிதாங்கியும்","c.ex.plates":"மின்தேக்கித் தகடுகள்","c.ex.comb":"மின்னூட்டச் சீப்பு"
 },
 kn:{
  "t7":"ಚಲಿಸುವ ಆವೇಶಕ್ಕೆ ಶಕ್ತಿ ಸಂರಕ್ಷಣೆ: ವಿಭವಾಂತರ ΔV ದಾಟಿದಾಗ ಆವೇಶ ಚಲನ ಶಕ್ತಿ qΔV = ΔK ಪಡೆಯುತ್ತದೆ. {V} ಮೂಲಕ ವೇಗಗೊಂಡ ಎಲೆಕ್ಟ್ರಾನ್ {K} J ಪಡೆಯುತ್ತದೆ (ಪ್ರತಿ ವೋಲ್ಟ್‌ಗೆ 1 eV), ವಿರಾಮದಿಂದ v = √(2qΔV ÷ m) ≈ {v} m/s ತಲುಪುತ್ತದೆ (ΔV ಚಿಕ್ಕದಿದ್ದರೆ ಮಾತ್ರ ಬೆಳಕಿನ ವೇಗಕ್ಕಿಂತ ಕಡಿಮೆ; X-ಕಿರಣ ನಳಿಕೆಗಳು ಮತ್ತು ಹಳೆಯ ಟಿವಿ ನಳಿಕೆಗಳು ಎಲೆಕ್ಟ್ರಾನ್ ಗನ್‌ಗಳು).","q4e":"{d} mm ಅಂತರದ ಎರಡು ಸಮಾಂತರ ಫಲಕಗಳ ನಡುವೆ {V} V ವಿಭವಾಂತರವಿದೆ. ಅವುಗಳ ನಡುವಿನ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ. ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಋಣ ಫಲಕದಲ್ಲಿ ವಿರಾಮದಿಂದ ಹೊರಡುತ್ತದೆ: ಧನ ಫಲಕದಲ್ಲಿ ಅದರ ವೇಗ ಎಷ್ಟು? (e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg)",
  "ex.dipole":"🧲 ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವ: ಕ್ಷೇತ್ರ ಮತ್ತು ವಿಭವ","ex.torque":"🍲 ಮೈಕ್ರೋವೇವ್ ಒಲೆ: ದ್ವಿಧ್ರುವದ ಮೇಲಿನ ಟಾರ್ಕ್","ex.system":"🎈 ಮೂರು ಆವೇಶಿತ ಬಲೂನುಗಳು (ಆವೇಶಗಳ ವ್ಯವಸ್ಥೆ)","c.ex.dipole":"ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವ","c.ex.torque":"ಕ್ಷೇತ್ರದಲ್ಲಿ ನೀರಿನ ದ್ವಿಧ್ರುವ","c.ex.system":"ಮೂರು ಆವೇಶಗಳು","v.p":"ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ p = q × 2a","v.Vax":"ಅಕ್ಷದ ಮೇಲೆ P ನಲ್ಲಿ ವಿಭವ","v.Eax":"ಅಕ್ಷದ ಮೇಲೆ P ನಲ್ಲಿ ಕ್ಷೇತ್ರ","v.Eeq":"ಸಮಭಾಜಕ ರೇಖೆಯಲ್ಲಿ ಕ್ಷೇತ್ರ (ಅದೇ r)","v.Veq":"ಸಮಭಾಜಕ ರೇಖೆಯಲ್ಲಿ ವಿಭವ","v.pw":"ನೀರಿನ ಅಣುವಿನ ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ","v.tau":"θ = 60° ನಲ್ಲಿ ಟಾರ್ಕ್","v.taum":"ಗರಿಷ್ಠ ಟಾರ್ಕ್ (θ = 90°)","v.U0":"ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿದ್ದಾಗ ಶಕ್ತಿ, −pE","v.Vc":"ಕೇಂದ್ರದಲ್ಲಿ ವಿಭವ","v.Ec":"ಕೇಂದ್ರದಲ್ಲಿ ಕ್ಷೇತ್ರ","v.Us":"ಮೂರು ಆವೇಶಗಳ ಸ್ಥಿತಿ ಶಕ್ತಿ","t1d":"±{q}, 2a = 2 cm ಇರುವ ದ್ವಿಧ್ರುವಕ್ಕೆ p = {p} C·m. ಅಕ್ಷದ ಮೇಲೆ {r} m ನಲ್ಲಿ: V = {V}, E = {E} V/m. ಸಮಭಾಜಕ ರೇಖೆಯಲ್ಲಿ V = 0, E = {Eq} V/m, p ಗೆ ವಿರುದ್ಧವಾಗಿ.","t2d":"ದೂರದಲ್ಲಿ ದ್ವಿಧ್ರುವದ ಕ್ಷೇತ್ರ 1/r³ ಆಗಿ, ವಿಭವ 1/r² ಆಗಿ ಇಳಿಯುತ್ತವೆ; ಒಂದೇ ಆವೇಶಕ್ಕಿಂತ ವೇಗವಾಗಿ, ಏಕೆಂದರೆ + ಮತ್ತು − ಬಹುತೇಕ ಒಂದನ್ನೊಂದು ರದ್ದುಗೊಳಿಸುತ್ತವೆ.","t1t":"ಫಲಕಗಳ ನಡುವೆ E = {E} V/m. ಕ್ಷೇತ್ರಕ್ಕೆ 60° ನಲ್ಲಿರುವ ನೀರಿನ ಅಣು (p = 6.2 × 10⁻³⁰ C·m) ಟಾರ್ಕ್ τ = pE sin θ = {tau} N·m ಅನುಭವಿಸಿ E ದಿಕ್ಕಿಗೆ ತಿರುಗುತ್ತದೆ.","t2t":"ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲಿ ದ್ವಿಧ್ರುವದ ಮೇಲಿನ ನಿವ್ವಳ ಬಲ ಸೊನ್ನೆ (+q, −q ಮೇಲೆ ಸಮ ಮತ್ತು ವಿರುದ್ಧ ಬಲಗಳು), ಆದರೆ ಟಾರ್ಕ್ ಸೊನ್ನೆಯಲ್ಲ. ಶಕ್ತಿ U = −pE cos θ, p ಯು E ದಿಕ್ಕಿನಲ್ಲಿದ್ದಾಗ ಕನಿಷ್ಠ, {U} J.","t1s":"ಆವೇಶಗಳು +q, +q, −q (q = {q}) ಬಾಹು {r} m ಇರುವ ತ್ರಿಭುಜದ ಶೃಂಗಗಳಲ್ಲಿವೆ. ವಿಭವಗಳು ಸಂಖ್ಯೆಗಳಂತೆ ಕೂಡುತ್ತವೆ: ಕೇಂದ್ರದಲ್ಲಿ V = {V}. ಕ್ಷೇತ್ರಗಳು ಸದಿಶಗಳಂತೆ ಕೂಡುತ್ತವೆ: E = {E} V/m, −q ಕಡೆಗೆ.","t2s":"ವ್ಯವಸ್ಥೆಯ ಸ್ಥಿತಿ ಶಕ್ತಿ ಪ್ರತಿ ಜೋಡಿಗೂ ಕೂಡುತ್ತದೆ: U = k(q₁q₂ + q₁q₃ + q₂q₃) ÷ r = −kq² ÷ r = {U} J. ಋಣ U ಎಂದರೆ ಆವೇಶಗಳನ್ನು ಬೇರ್ಪಡಿಸಲು ಕೆಲಸ ಬೇಕು.","t4.dipole":"ಅನೇಕ ಅಣುಗಳು (ನೀರು, ಅಮೋನಿಯಾ) ನೈಸರ್ಗಿಕ ದ್ವಿಧ್ರುವಗಳು. ಅವುಗಳ ಕ್ಷೇತ್ರ ರೇಖೆಗಳು + ನಿಂದ − ಕಡೆಗೆ ಬಾಗುತ್ತವೆ; ಎರಡು ಆವೇಶಗಳ ನಿಖರ ಮಧ್ಯದ ರೇಖೆ V = 0 ಇರುವ ಸಮವಿಭವ ರೇಖೆ.","t4.torque":"ಮೈಕ್ರೋವೇವ್ ಒಲೆಯ ಕ್ಷೇತ್ರ ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 245 ಕೋಟಿ ಬಾರಿ ದಿಕ್ಕು ಬದಲಿಸುತ್ತದೆ. ನೀರಿನ ದ್ವಿಧ್ರುವಗಳು ಅದನ್ನು ಹಿಂಬಾಲಿಸಿ ತಿರುಗುತ್ತಲೇ ಇರುತ್ತವೆ; ಆ ಅಲುಗಾಟವೇ ಆಹಾರವನ್ನು ಬಿಸಿ ಮಾಡುತ್ತದೆ. ಒಲೆಯನ್ನು ಖಾಲಿಯಾಗಿ ಅಥವಾ ಲೋಹದೊಂದಿಗೆ ಎಂದಿಗೂ ನಡೆಸಬೇಡಿ.","t4.system":"ಉಪ್ಪಿನ ಹರಳಿನಲ್ಲಿ Na⁺, Cl⁻ ಅಯಾನುಗಳು ಒಟ್ಟು ಸ್ಥಿತಿ ಶಕ್ತಿ ಋಣವಾಗುವಂತೆ ಜೋಡಣೆಯಾಗಿವೆ; ಅದಕ್ಕೇ ಹರಳು ಒಟ್ಟಿಗೆ ಇರುತ್ತದೆ.","t5":"ಕ್ಷೇತ್ರ ರೇಖೆಗಳು + ಆವೇಶದಲ್ಲಿ ಆರಂಭವಾಗಿ − ಆವೇಶದಲ್ಲಿ ಮುಗಿಯುತ್ತವೆ, ಎಂದಿಗೂ ಛೇದಿಸುವುದಿಲ್ಲ (ಪ್ರತಿ ಬಿಂದುವಿನಲ್ಲಿ E ಗೆ ಒಂದೇ ದಿಕ್ಕು), E ಪ್ರಬಲವಿರುವಲ್ಲಿ ದಟ್ಟವಾಗಿರುತ್ತವೆ; ಬಿಂದುವಿನಲ್ಲಿ ಸ್ಪರ್ಶರೇಖೆ E ದಿಕ್ಕನ್ನು ಕೊಡುತ್ತದೆ.","t6":"ವಿಭವದಿಂದ ಕ್ಷೇತ್ರ: E = −dV/dr; ಅಂದರೆ V ಅತಿ ವೇಗವಾಗಿ ಇಳಿಯುವ ದಿಕ್ಕಿನಲ್ಲಿ E ಇರುತ್ತದೆ. ಇಲ್ಲಿ E = {E} V/m, ಆದ್ದರಿಂದ ಕ್ಷೇತ್ರದ ಉದ್ದಕ್ಕೂ ಮುಂದಿನ 1 mm ನಲ್ಲಿ V ಸುಮಾರು {dV} V ಇಳಿಯುತ್ತದೆ.","q1d":"ಫಲಕದಲ್ಲಿ: ಒಂದು ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವದ ಆವೇಶಗಳು ±{q}, 2a = 2 cm. ಅದರ ದ್ವಿಧ್ರುವ ಭ್ರಾಮಕ ಮತ್ತು ಅಕ್ಷದ ಮೇಲೆ ಕೇಂದ್ರದಿಂದ {r} m ನಲ್ಲಿ ವಿಭವ, ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.","q1t":"ಫಲಕದಲ್ಲಿ: 0.01 m² ವಿಸ್ತೀರ್ಣದ ಎರಡು ಫಲಕಗಳ ಮೇಲೆ ±{q} ಆವೇಶ. ಅವುಗಳ ನಡುವೆ ನೀರಿನ ಅಣು (p = 6.2 × 10⁻³⁰ C·m) ಕ್ಷೇತ್ರದೊಂದಿಗೆ 60° ಮಾಡುತ್ತದೆ. E ಮತ್ತು ಅದರ ಮೇಲಿನ ಟಾರ್ಕ್ ಕಂಡುಹಿಡಿಯಿರಿ. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)","q1s":"ಫಲಕದಲ್ಲಿ: ಆವೇಶಗಳು +q, +q, −q (q = {q}) ಬಾಹು {r} m ಇರುವ ಸಮಬಾಹು ತ್ರಿಭುಜದ ಶೃಂಗಗಳಲ್ಲಿವೆ. ಕೇಂದ್ರದಲ್ಲಿ ವಿಭವ ಮತ್ತು ವ್ಯವಸ್ಥೆಯ ಸ್ಥಿತಿ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"ಒಂದು ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವದ ಭ್ರಾಮಕ {p} × 10⁻⁹ C·m. ಅಕ್ಷದ ಮೇಲೆ ಕೇಂದ್ರದಿಂದ {r} m ನಲ್ಲಿ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ (r ≫ a).","q6":"{p} × 10⁻⁹ C·m ಭ್ರಾಮಕದ ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವ {E} × 10⁴ V/m ಏಕರೂಪ ಕ್ಷೇತ್ರದೊಂದಿಗೆ {th}° ಮಾಡುತ್ತದೆ. ಅದರ ಮೇಲಿನ ಟಾರ್ಕ್ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"{q1} µC ಮತ್ತು {q2} µC ಆವೇಶಗಳು {r} cm ಅಂತರದಲ್ಲಿವೆ. ಈ ಜೋಡಿಯ ಸ್ಥಿತಿ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q8":"ಒಂದು ರೇಖೆಯ ಉದ್ದಕ್ಕೂ {d} cm ನಲ್ಲಿ ವಿಭವ {V1} V ನಿಂದ {V2} V ಗೆ ಇಳಿಯುತ್ತದೆ. ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.","s7n":"U < 0: ಆವೇಶಗಳು ಆಕರ್ಷಿಸುತ್ತವೆ; ಬೇರ್ಪಡಿಸಲು ಕೆಲಸ ಬೇಕು","s7p":"U > 0: ಆವೇಶಗಳು ವಿಕರ್ಷಿಸುತ್ತವೆ; ಹತ್ತಿರ ತರಲು ಕೆಲಸ ಮಾಡಲಾಗಿದೆ","s8":"E ಹೆಚ್ಚು ವಿಭವದಿಂದ ಕಡಿಮೆ ವಿಭವದ ಕಡೆಗೆ","c.eq":"ಸಮಭಾಜಕ, V = 0","c.gd":"ಅಕ್ಷದ ಮೇಲೆ r ನೊಂದಿಗೆ V","c.gt":"ಕೋನ θ ನೊಂದಿಗೆ ಶಕ್ತಿ U","c.gu":"ಆವೇಶಗಳ ಜೋಡಿಗಳು",
  "name":"ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ ಮತ್ತು ವಿಭವ",
  "fsub":"ಆವೇಶ q ದೂರ r ನಲ್ಲಿ ಕ್ಷೇತ್ರ E = kq/r² ಮತ್ತು ವಿಭವ V = kq/r ಉಂಟುಮಾಡುತ್ತದೆ; ಸಮಾಂತರ ಫಲಕಗಳ ನಡುವೆ ಕ್ಷೇತ್ರ ಏಕರೂಪ, V = E·d; k = 8.99 × 10⁹ N·m²/C²",
  "idea":"ಆವೇಶ ತನ್ನ ಸುತ್ತಲಿನ ಜಾಗವನ್ನು ಬದಲಿಸುತ್ತದೆ. ಕ್ಷೇತ್ರ E ಅಲ್ಲಿ ಇಡುವ ಪ್ರತಿ ಕೂಲಮ್ ಮೇಲಿನ ಬಲವನ್ನು ತಿಳಿಸುತ್ತದೆ; ವಿಭವ V ಪ್ರತಿ ಕೂಲಮ್‌ನ ಶಕ್ತಿಯನ್ನು ತಿಳಿಸುತ್ತದೆ. ಕ್ಷೇತ್ರ ರೇಖೆಗಳು + ನಿಂದ − ಕಡೆಗೆ ಸಾಗುತ್ತವೆ, ಸಮವಿಭವ ಮೇಲ್ಮೈಗಳನ್ನು ಯಾವಾಗಲೂ ಲಂಬವಾಗಿ ಛೇದಿಸುತ್ತವೆ.",
  "p.q":"ಆವೇಶ q","p.unit":"ಆವೇಶದ ಏಕಮಾನ","p.r":"ದೂರ r (ಫಲಕಗಳಲ್ಲಿ ಅಂತರ d)",
  "ex.dome":"🧪 ಆವೇಶಿತ ಗುಮ್ಮಟ (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.lightning":"⚡ ಬಿರುಗಾಳಿ ಮೋಡದ ಕೆಳಗೆ ಮಿಂಚು ನಿರೋಧಕ","ex.plates":"🔋 ಧಾರಕದ ಫಲಕಗಳು","ex.comb":"💇 ಆವೇಶಿತ ಬಾಚಣಿಗೆ",
  "v.Q":"ಆವೇಶ q","v.V":"ಬಿಂದು P ನಲ್ಲಿ ವಿಭವ V","v.Vp":"ಅಂತರದ ಆಚೀಚೆ ವಿಭವಾಂತರ","v.E":"ಕ್ಷೇತ್ರದ ತೀವ್ರತೆ E","v.dir":"ಕ್ಷೇತ್ರದ ದಿಕ್ಕು",
  "v.F":"1 nC ಪರೀಕ್ಷಾ ಆವೇಶದ ಮೇಲಿನ ಬಲ","v.U":"P ನಲ್ಲಿ 1 nC ಪರೀಕ್ಷಾ ಆವೇಶದ ಶಕ್ತಿ","v.Up":"ಸಂಗ್ರಹಿತ ಶಕ್ತಿ, ½qV",
  "c.out":"ಹೊರಕ್ಕೆ, ಆವೇಶದಿಂದ ದೂರ","c.in":"ಒಳಕ್ಕೆ, ಆವೇಶದ ಕಡೆಗೆ","c.right":"+ ಫಲಕದಿಂದ − ಫಲಕದ ಕಡೆಗೆ","c.left":"+ ಫಲಕದಿಂದ − ಫಲಕದ ಕಡೆಗೆ","c.none":"ಕ್ಷೇತ್ರವಿಲ್ಲ",
  "t1":"{q} ಆವೇಶದಿಂದ {r} m ನಲ್ಲಿ: V = {V}, E = {E} V/m, ದಿಕ್ಕು {dir}.",
  "t1p":"ಫಲಕಗಳ ನಡುವೆ ಕ್ಷೇತ್ರ ಏಕರೂಪ, ಎಲ್ಲೆಡೆ E = {E} V/m; {d} m ಅಂತರದ ಆಚೀಚೆ ವಿಭವಾಂತರ V = {V}.",
  "t2":"V ∝ 1/r ಆದರೆ E ∝ 1/r²: ಎರಡರಷ್ಟು ದೂರದಲ್ಲಿ V ಅರ್ಧವಾಗಿ {V2}, E ಕಾಲು ಭಾಗವಾಗಿ {E4} V/m ಆಗುತ್ತದೆ.",
  "t2p":"ಅದೇ ಆವೇಶದೊಂದಿಗೆ ಅಂತರ ಎರಡರಷ್ಟಾದರೆ ವಿಭವಾಂತರ ಎರಡರಷ್ಟಾಗಿ {V2} ಆಗುತ್ತದೆ; E ಮಾತ್ರ {E} V/m ಆಗಿಯೇ ಇರುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: ಕ್ಷೇತ್ರ ರೇಖೆಗಳು ಸಮವಿಭವ ರೇಖೆಗಳನ್ನು ಯಾವಾಗಲೂ ಲಂಬವಾಗಿಯೇ ಏಕೆ ಛೇದಿಸುತ್ತವೆ? (ಸಮವಿಭವದ ಉದ್ದಕ್ಕೂ ಆವೇಶ ಸರಿಸಲು ಕೆಲಸ ಬೇಕಿಲ್ಲ.)",
  "t4.dome":"ಒಣ ಗಾಳಿ ಸುಮಾರು 3 × 10⁶ V/m ನಲ್ಲಿ ಭಂಗವಾಗುತ್ತದೆ. ಇಲ್ಲಿ E = {E} V/m, ಅದರ {pct}%. ಗುಮ್ಮಟಕ್ಕೆ ಇನ್ನೂ ಹತ್ತಿರ ಕ್ಷೇತ್ರ ಪ್ರಬಲವಾಗಿ ಕಿಡಿ ಹಾರಬಹುದು: ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಈ ಯಂತ್ರವನ್ನು ಶಿಕ್ಷಕರೇ ನಡೆಸಬೇಕು.",
  "t4.lightning":"ಮೋಡದ ಕೆಳಗೆ V = {V}. ಚೂಪಾದ ತುದಿ ಕ್ಷೇತ್ರವನ್ನು ಕೇಂದ್ರೀಕರಿಸುತ್ತದೆ (E ≈ V ÷ ತುದಿಯ ತ್ರಿಜ್ಯ); ಆದ್ದರಿಂದ ತುದಿಯ ಗಾಳಿ ಮೊದಲು ಅಯಾನೀಕರಣಗೊಂಡು, ಮಿಂಚು ದಪ್ಪ ತಾಮ್ರದ ಪಟ್ಟಿಯ ಮೂಲಕ ನೆಲಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
  "t4.plates":"ಧಾರಕ ಈ ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲೇ ಶಕ್ತಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ: ಇಲ್ಲಿ ½qV = {U} J. ಅದೇ ಆವೇಶದೊಂದಿಗೆ ದೊಡ್ಡ ಅಂತರ ಹೆಚ್ಚು ಶಕ್ತಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ.",
  "t4.comb":"ಒಣ ಕೂದಲಿನಲ್ಲಿ ಬಾಚಿದ ಬಾಚಣಿಗೆ ಕೆಲವು nC ಆವೇಶ ಪಡೆಯುತ್ತದೆ. {r} m ನಲ್ಲಿ ಅದರ {E} V/m ಕ್ಷೇತ್ರ ಸಣ್ಣ ಕಾಗದದ ಚೂರುಗಳನ್ನು ಎತ್ತಲು ಸಾಕು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {q} ಬಿಂದು ಆವೇಶದಿಂದ {r} m ನಲ್ಲಿ ವಿಭವ ಮತ್ತು ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ. (k = 8.99 × 10⁹ N·m²/C²)",
  "q1p":"ಫಲಕದಲ್ಲಿ: 0.01 m² ವಿಸ್ತೀರ್ಣದ ಎರಡು ಫಲಕಗಳು {d} m ಅಂತರದಲ್ಲಿ ±{q} ಆವೇಶ ಹೊಂದಿವೆ. ಅವುಗಳ ನಡುವಿನ ಕ್ಷೇತ್ರ ಮತ್ತು ವಿಭವಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ. (ε₀ = 8.85 × 10⁻¹² C²/N·m²)",
  "q2":"{q} µC ಆವೇಶದಿಂದ {r} m ನಲ್ಲಿ ವಿಭವ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{q} nC ಆವೇಶದಿಂದ {r} m ನಲ್ಲಿ ಕ್ಷೇತ್ರದ ತೀವ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{d} mm ಅಂತರದ ಎರಡು ಸಮಾಂತರ ಫಲಕಗಳ ನಡುವೆ ವಿಭವಾಂತರ {V} V. ಅವುಗಳ ನಡುವಿನ ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲಿ E = V ÷ d (d ಮೀಟರ್‌ಗಳಲ್ಲಿ)",
  "c.gs":"ದೂರ r ನೊಂದಿಗೆ ವಿಭವ V","c.gp":"ಅಂತರದಲ್ಲಿ ವಿಭವ V",
  "c.ex.dome":"ಆವೇಶಿತ ಗುಮ್ಮಟ","c.ex.lightning":"ಮೋಡ ಮತ್ತು ನಿರೋಧಕ","c.ex.plates":"ಧಾರಕದ ಫಲಕಗಳು","c.ex.comb":"ಆವೇಶಿತ ಬಾಚಣಿಗೆ"
 }
},
kw:{
  en:{law:["electric dipole","system of charges","electrostatic potential energy","electric potential","electric field","equipotential","electric field lines","field strength","kq/r","v = kq","volts at","potential difference between plates"],
    ex:{dipole:["electric dipole","dipole field","axis of a dipole","axial line","equatorial line","dipole potential"],torque:["torque","torque on an electric dipole","electric dipole in a uniform field","water molecule dipole"],system:["system of charges","three charges","system of three charges","potential energy of a system","potential energy of two charges","electrostatic potential energy","corners of a triangle"],dome:["van de graaff","dome","school lab"],lightning:["lightning rod","lightning conductor","storm cloud","under a cloud"],plates:["capacitor plates","parallel plates","between the plates","plates"],comb:["comb","hair"]},
    param:{q:["charge"],r:["distance"]},
    pb:["electric dipole","torque on an electric dipole","electric dipole in a uniform field","system of charges","system of three charges","potential energy of a system","potential energy of two charges","electrostatic potential energy","electric potential","electric field","equipotential","electric field lines","field strength","kq/r","potential near","potential at","potential of","potential and","van de graaff","lightning rod","lightning conductor"]},
  es:{law:["dipolo eléctrico","sistema de cargas","potencial eléctrico","campo eléctrico","equipotencial","líneas de campo","intensidad del campo"],
    ex:{dipole:["dipolo eléctrico","campo de un dipolo","eje del dipolo","línea ecuatorial"],torque:["momento de torsión","torque","par sobre","dipolo eléctrico en un campo uniforme"],system:["sistema de cargas","tres cargas","energía potencial de un sistema","energía potencial electrostática","vértices de un triángulo"],dome:["cúpula","van de graaff","laboratorio escolar"],lightning:["pararrayos","nube de tormenta"],plates:["placas del condensador","placas paralelas","entre las placas"],comb:["peine","pelo"]},
    param:{q:["carga"],r:["distancia"]},
    pb:["dipolo eléctrico","sistema de cargas","energía potencial de un sistema","energía potencial electrostática","potencial eléctrico","campo eléctrico","equipotencial","líneas de campo","intensidad del campo","pararrayos"]},
  hi:{law:["विद्युत द्विध्रुव","आवेशों का निकाय","विद्युत विभव","विद्युत क्षेत्र","समविभव","विद्युत क्षेत्र रेखा"],
    ex:{dipole:["विद्युत द्विध्रुव","द्विध्रुव का क्षेत्र","अक्षीय","निरक्ष"],torque:["बल आघूर्ण","एकसमान क्षेत्र में विद्युत द्विध्रुव"],system:["आवेशों का निकाय","तीन आवेश","निकाय की स्थितिज ऊर्जा","वैद्युत स्थितिज ऊर्जा","त्रिभुज के शीर्ष"],dome:["गुंबद","प्रयोगशाला"],lightning:["तड़ित चालक","तूफ़ानी बादल","बादल"],plates:["संधारित्र की प्लेट","समांतर प्लेट","प्लेटों के बीच"],comb:["कंघी","बाल"]},
    param:{q:["आवेश"],r:["दूरी"]},
    pb:["विद्युत द्विध्रुव","आवेशों का निकाय","वैद्युत स्थितिज ऊर्जा","निकाय की स्थितिज ऊर्जा","विद्युत विभव","विद्युत क्षेत्र","समविभव","क्षेत्र रेखा","तड़ित चालक"]},
  te:{law:["విద్యుత్ ద్విధ్రువ","ఆవేశాల వ్యవస్థ","విద్యుత్ పొటెన్షియల్","విద్యుత్ క్షేత్రం","విద్యుత్ క్షేత్ర","సమపొటెన్షియల్","క్షేత్ర రేఖ","పొటెన్షియల్ భేదం"],
    ex:{dipole:["విద్యుత్ ద్విధ్రువ","ద్విధ్రువ క్షేత్ర","అక్షంపై","మధ్యలంబ"],torque:["టార్క్","ఏకరీతి క్షేత్రంలో విద్యుత్ ద్విధ్రువ"],system:["ఆవేశాల వ్యవస్థ","మూడు ఆవేశాల","వ్యవస్థ స్థితిజ శక్తి","త్రిభుజ శీర్షాల"],dome:["గుమ్మటం","ప్రయోగశాల"],lightning:["మెరుపు నిరోధకం","పిడుగు నిరోధకం","తుఫాను మేఘం"],plates:["కెపాసిటర్ పలక","సమాంతర పలక","పలకల మధ్య"],comb:["దువ్వెన","జుట్టు"]},
    param:{q:["ఆవేశం"],r:["దూరం"]},
    pb:["విద్యుత్ ద్విధ్రువ","ఆవేశాల వ్యవస్థ","వ్యవస్థ స్థితిజ శక్తి","విద్యుత్ పొటెన్షియల్","విద్యుత్ క్షేత్ర","సమపొటెన్షియల్","క్షేత్ర రేఖ","మెరుపు నిరోధకం","పిడుగు నిరోధకం"]},
  ta:{law:["மின் இருமுனை","மின்னூட்டங்களின் அமைப்பு","மின்னழுத்தம்","மின்புலம்","சம மின்னழுத்த","புலக்கோடு","மின்னழுத்த வேறுபாடு"],
    ex:{dipole:["மின் இருமுனை","இருமுனையின் புல","அச்சில்","நடுவரை"],torque:["திருப்பு விசை","சீரான புலத்தில் மின் இருமுனை"],system:["மின்னூட்டங்களின் அமைப்பு","மூன்று மின்னூட்ட","அமைப்பின் நிலை ஆற்றல்","முக்கோணத்தின் உச்சி"],dome:["குவிமாடம்","ஆய்வகம்"],lightning:["இடிதாங்கி","புயல் மேகம்"],plates:["மின்தேக்கித் தகடு","இணைத் தகடு","தகடுகளுக்கு இடையே"],comb:["சீப்பு","முடி"]},
    param:{q:["மின்னூட்டம்"],r:["தொலைவு"]},
    pb:["மின் இருமுனை","மின்னூட்டங்களின் அமைப்பு","அமைப்பின் நிலை ஆற்றல்","புள்ளியில் மின்னழுத்தம்","மின்புலம்","மின்புல","சம மின்னழுத்த","புலக்கோடு","இடிதாங்கி"]},
  kn:{law:["ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವ","ಆವೇಶಗಳ ವ್ಯವಸ್ಥೆ","ವಿದ್ಯುತ್ ವಿಭವ","ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ","ಸಮವಿಭವ","ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ ರೇಖೆ"],
    ex:{dipole:["ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವ","ದ್ವಿಧ್ರುವದ ಕ್ಷೇತ್ರ","ಅಕ್ಷದ ಮೇಲೆ","ಸಮಭಾಜಕ"],torque:["ಟಾರ್ಕ್","ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲಿ ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವ"],system:["ಆವೇಶಗಳ ವ್ಯವಸ್ಥೆ","ಮೂರು ಆವೇಶ","ವ್ಯವಸ್ಥೆಯ ಸ್ಥಿತಿ ಶಕ್ತಿ","ತ್ರಿಭುಜದ ಶೃಂಗ"],dome:["ಗುಮ್ಮಟ","ಪ್ರಯೋಗಾಲಯ"],lightning:["ಮಿಂಚು ನಿರೋಧಕ","ಸಿಡಿಲು ನಿರೋಧಕ","ಬಿರುಗಾಳಿ ಮೋಡ"],plates:["ಧಾರಕದ ಫಲಕ","ಸಮಾಂತರ ಫಲಕ","ಫಲಕಗಳ ನಡುವೆ"],comb:["ಬಾಚಣಿಗೆ","ಕೂದಲು"]},
    param:{q:["ಆವೇಶ"],r:["ದೂರ"]},
    pb:["ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವ","ಆವೇಶಗಳ ವ್ಯವಸ್ಥೆ","ವ್ಯವಸ್ಥೆಯ ಸ್ಥಿತಿ ಶಕ್ತಿ","ವಿದ್ಯುತ್ ವಿಭವ","ವಿದ್ಯುತ್ ಕ್ಷೇತ್ರ","ಸಮವಿಭವ","ಕ್ಷೇತ್ರ ರೇಖೆ","ಮಿಂಚು ನಿರೋಧಕ","ಸಿಡಿಲು ನಿರೋಧಕ"]}
}
});
})(window.TB);
