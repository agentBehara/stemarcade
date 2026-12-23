// Particle Physics: the Standard Model, antiparticles, pair production & annihilation, quarks, the four interactions, Feynman diagrams,
// conservation laws, strangeness and the neutrino in beta decay — STEM Arcade Teacher Board topic. One file = one topic. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='particles', tx=TB.tr(ID);
const MODES=['γ → e⁻ + e⁺','e⁻ + e⁺ → γ + γ','q q q · q q̄','β⁻ + ν̄ₑ','Q · B · L · S'], MK=['pair','ann','qrk','beta','rxn'];
const ME=0.511, HC=1.24;   // electron rest energy (MeV), hc in pm·MeV
// hadrons: name, quarks, type (b = baryon, m = meson)
const HAD=[['p','uud','b'],['n','udd','b'],['π⁺','ud̄','m'],['π⁻','dū','m'],['K⁺','us̄','m'],['K⁰','ds̄','m'],['Λ⁰','uds','b'],['Σ⁺','uus','b'],['Ω⁻','sss','b']];
const QC={u:[2,0],d:[-1,0],s:[-1,-1]};   // charge in thirds, strangeness
function quarks(s){ s=s.normalize('NFD'); const out=[]; for(let i=0;i<s.length;i++){ const q=s[i], bar=s[i+1]==='̄'; if(bar) i++; const c=QC[q]; out.push({q,bar,Q:bar?-c[0]:c[0],S:bar?-c[1]:c[1]}); } return out; }
const QJ=s=>quarks(s).map(q=>q.q+(q.bar?'\u0304':'')).join('\u2060');   // word joiner: no 3-letter Latin runs in Indic UIs
const HN=HAD.map(h=>h[0]+' = '+QJ(h[1]));
// particle numbers [Q, B, L, S]
const PT={'p':[1,1,0,0],'n':[0,1,0,0],'e⁻':[-1,0,1,0],'e⁺':[1,0,-1,0],'νₑ':[0,0,1,0],'ν̄ₑ':[0,0,-1,0],'μ⁻':[-1,0,1,0],'ν_μ':[0,0,1,0],'π⁺':[1,0,0,0],'π⁻':[-1,0,0,0],'π⁰':[0,0,0,0],'K⁰':[0,0,0,1],'Λ⁰':[0,1,0,-1]};
// reactions: before, after, Feynman layout (d = decay, s = scattering): a = [in, out] at vertex 1, b = particles at vertex 2, x = exchange
const RX=[
  {b:['n'],a:['p','e⁻','ν̄ₑ'],d:'d',fa:['n','p'],fb:['e⁻','ν̄ₑ'],x:'W⁻'},
  {b:['e⁻','e⁻'],a:['e⁻','e⁻'],d:'s',fa:['e⁻','e⁻'],fb:['e⁻','e⁻'],x:'γ'},
  {b:['p','p'],a:['p','n','π⁺'],d:'s',fa:['p','n'],fb:['p','p + π⁺'],x:'g'},
  {b:['π⁻','p'],a:['K⁰','Λ⁰'],d:'s',fa:['π⁻','K⁰'],fb:['p','Λ⁰'],x:'g'},
  {b:['Λ⁰'],a:['p','π⁻'],d:'d',fa:['Λ⁰','p'],fb:['π⁻'],x:'W⁻'},
  {b:['p'],a:['e⁺','π⁰'],d:'x'},
  {b:['μ⁻'],a:['e⁻','ν̄ₑ','ν_μ'],d:'d',fa:['μ⁻','ν_μ'],fb:['e⁻','ν̄ₑ'],x:'W⁻'},
  {b:['n'],a:['p','e⁻','νₑ'],d:'x'}];
const RN=RX.map(r=>r.b.join(' + ')+' → '+r.a.join(' + '));
const sum=(l,i)=>l.reduce((a,n)=>a+PT[n][i],0);
const LEP=['e⁻','e⁺','νₑ','ν̄ₑ','μ⁻','ν_μ'];
function rxn(k){ const R=RX[k], bef=[0,1,2,3].map(i=>sum(R.b,i)), aft=[0,1,2,3].map(i=>sum(R.a,i)), ok=[0,1,2,3].map(i=>bef[i]===aft[i]);
  const all=[...R.b,...R.a], nu=all.some(n=>n.startsWith('ν')), lepOnly=all.every(n=>LEP.includes(n));
  const allowed=ok[0]&&ok[1]&&ok[2], kind=!allowed?'no':(nu||!ok[3])?'weak':lepOnly?'em':'strong';
  const bad=['Q','B','L'].filter((s,i)=>!ok[i]).join(', ');
  return {R,bef,aft,ok,allowed,kind,bad,x:kind==='weak'?'W± / Z⁰':kind==='em'?'γ':kind==='strong'?'g (π)':'—'}; }
const th3=n=>{ const s=n<0?'−':'+', a=Math.abs(n); return a===0?'0':a%3===0?s+(a/3):s+a+'/3'; };
const sg=n=>n>0?'+'+n:n<0?'−'+(-n):'0';
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m], E=clamp(+p.E||0,0,10), f=clamp(+p.f||0,0,100);
  const pair=E>=2*ME-1e-9, K=pair?(E-2*ME)/2:0;
  const Etot=2*ME+E, Eg=Etot/2, lam=HC/Eg, fr=Eg*1.602e-13/6.626e-34;
  const hi=Math.max(0,HN.indexOf(p.h)), H=HAD[hi], qs=quarks(H[1]), Qh=qs.reduce((a,q)=>a+q.Q,0)/3, Sh=qs.reduce((a,q)=>a+q.S,0), Bh=H[2]==='b'?1:0;
  const Ke=f/100*E, Ev=E-Ke;
  const ri=Math.max(0,RN.indexOf(p.rx)), X=rxn(ri);
  return {m,md,E,f,pair,K,Etot,Eg,lam,fr,hi,H,qs,Qh,Sh,Bh,Ke,Ev,ri,X}; }
const frs=x=>{ const e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]||c).join(''); };
TB.topic({
id:ID, subj:'phy', ord:47.6, short:"γ → e⁻ + e⁺ · ΣQ = ΣQ′",
hint:[],
route:[{re:'pair production|annihilat|antiparticle|antimatter|positron|quark|lepton|hadron|baryon|meson|strangeness|feynman|exchange particle|antineutrino|neutrino|standard model|four (fundamental )?(forces|interactions)|producci[oó]n de pares|aniquila|antipart[ií]cula|antimateria|positr[oó]n|leptón|hadrón|barión|mesón|extrañeza|modelo est[aá]ndar', s:14},{kw:'ptx', s:14}],
formula:'E<sub>γ</sub> ≥ 2mₑc² = 1.022 MeV · Q, B, L: before = after',
params:{ md:{l:'p.md',choice:MODES}, E:{l:'p.E',u:'',min:0,max:10,step:0.01}, f:{l:'p.f',u:'%',min:0,max:100,step:1},
  h:{l:'p.h',choice:HN}, rx:{l:'p.rx',choice:RN} },
examples:[
  {id:'pet',set:{md:MODES[1],E:0,f:40,h:HN[0],rx:RN[0]}},
  {id:'chamber',set:{md:MODES[0],E:3,f:40,h:HN[0],rx:RN[0]}},
  {id:'lhc',set:{md:MODES[2],E:1,f:40,h:HN[0],rx:RN[0]}},
  {id:'banana',set:{md:MODES[3],E:1.31,f:40,h:HN[0],rx:RN[0]}},
  {id:'kaon',set:{md:MODES[4],E:1,f:40,h:HN[4],rx:RN[3]}}
],
calc,
vals(p,r,ex){ const U=' '+tx('u.mev'), v=[[tx('p.md'),tx('mode.'+r.md)]];
  if(r.md==='pair') v.push([tx('v.Eg0'),fmt(r.E)+U],[tx('v.th'),'2 × 0.511 = 1.022'+U],[tx('v.K'),r.pair?fmt(r.K,3)+U:tx('a.nopair')]);
  else if(r.md==='ann') v.push([tx('v.Kp'),fmt(r.E)+U],[tx('v.Eg'),'2 × '+fmt(r.Eg,3)+U],[tx('v.lam'),fmt(r.lam,3)+' pm'],[tx('v.fr'),frs(r.fr)+' Hz']);
  else if(r.md==='qrk') v.push([tx('v.q'),r.H[0]+' = '+QJ(r.H[1])],[tx('v.kind'),tx('k.'+r.H[2])],['Q',sg(r.Qh)+' e'],['B',String(r.Bh)],['S',sg(r.Sh)]);
  else if(r.md==='beta') v.push([tx('v.Q'),fmt(r.E)+U],[tx('v.Ke'),fmt(r.Ke,3)+U],[tx('v.Ev'),fmt(r.Ev,3)+U]);
  else { const X=r.X; v.push([tx('p.rx'),RN[r.ri]],['Q, B, L, S',X.ok.map(o=>o?'✓':'✗').join(' ')],[tx('v.int'),tx('int.'+X.kind)],[tx('v.x'),X.x]); }
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', own=ex.set&&ex.set.md===p.md, E=fmt(r.E), S=(k,v)=>tx('sw.'+k,Object.assign({u:tx('u.mev')},v||{}));
  if(r.md==='pair'){
    out.push(S(own?'pa.q2':'pa.q',{E}));
    out.push(S('pa.idea'));
    out.push(r.pair?S('pa.yes',{E,e:eq(r.E-1.022,fmt(2*r.K,3)),k2:fmt(2*r.K,3),k:fmt(r.K,3)}):S('pa.no',{E}));
    out.push(S(r.pair?'pa.try1':'pa.try2')); return out; }
  if(r.md==='ann'){
    out.push(S(own?'an.q2':'an.q',{E}));
    out.push(S('an.idea'));
    out.push(S('an.calc',{E,t:fmt(r.Etot,3),e1:eq(r.Etot/2,fmt(r.Eg,3)),g:fmt(r.Eg,3),e2:eq(1.24/pr(fmt(r.Eg,3)),fmt(r.lam,3)),l:fmt(r.lam,3)}));
    out.push(S('an.safe'));
    out.push(S('an.try')); return out; }
  if(r.md==='qrk'){ const NM={'p':'p','n':'n','π⁺':'pip','π⁻':'pim','K⁺':'kp','K⁰':'k0','Λ⁰':'lam','Σ⁺':'sig','Ω⁻':'om'}, nm=NM[r.H[0]]?S('nm.'+NM[r.H[0]]):r.H[0];
    const ch=r.qs.map(q=>th3(q.Q)), tot=ch.map((c,i)=>i?' '+c[0]+' '+c.slice(1):(c[0]==='+'?c.slice(1):'−'+c.slice(1))).join('')+' = '+sg(r.Qh);
    out.push(S(own?'qk.q2':'qk.q',{nm,h:r.H[0]}));
    out.push(S('qk.idea'));
    out.push(S('qk.sum',{h:r.H[0],qs:QJ(r.H[1]),t:tot}));
    out.push(S(r.qs.length>2?'qk.n3':'qk.n2',{n:r.qs.length,k:tx('k.'+r.H[2]).replace(/ \(.*\)/,''),B:r.Bh,s:sg(r.Sh)}));
    out.push(S('qk.try')); return out; }
  if(r.md==='beta'){
    out.push(S(own?'be.q2':'be.q',{E}));
    out.push(S('be.idea'));
    if(r.E<=0){ out.push(S('be.zero')); out.push(S('be.try0')); return out; }
    out.push(S('be.split',{f:fmt(r.f),E,ke:fmt(r.Ke,3),e:eq(r.E-pr(fmt(r.Ke,3)),fmt(r.Ev,3)),ev:fmt(r.Ev,3)}));
    out.push(S('be.spread',{E})+(own?' '+S('be.banana'):''));
    out.push(S('be.try')); return out; }
  const X=r.X, row=a=>`Q ${sg(a[0])}, B ${sg(a[1])}, L ${sg(a[2])}, S ${sg(a[3])}`, CAR={'g (π)':'g','W± / Z⁰':'w','γ':'y'};
  out.push(S(own?'rx.q2':'rx.q',{rn:RN[r.ri]}));
  out.push(S('rx.idea'));
  out.push(S('rx.rows',{b:row(X.bef),a:row(X.aft)}));
  out.push(X.allowed?S('rx.ok',{i:tx('int.'+X.kind),c:CAR[X.x]?S('car.'+CAR[X.x]):X.x}):S(X.bad.includes(',')?'rx.bad':'rx.bad1',{b:X.bad.replace(', ',' '+S('and')+' ')}));
  out.push(S('rx.try'));
  return out; },
talk(p,r,ex){ const U=tx('u.mev'), X=r.X;
  const o={E:fmt(r.E),K:fmt(r.K,3),Eg:fmt(r.Eg,3),lam:fmt(r.lam,3),h:r.H[0],q:QJ(r.H[1]),Q:sg(r.Qh),S:sg(r.Sh),B:String(r.Bh),kind:tx('k.'+r.H[2]),Ke:fmt(r.Ke,3),Ev:fmt(r.Ev,3),f:fmt(r.f,0),
    r:RN[r.ri],int:tx('int.'+X.kind),x:X.x,bad:X.bad,u:U};
  const m=r.md, first=m==='pair'?tx(r.pair?'pair1':'pair1b',o):m==='rxn'?tx(X.allowed?'rxn1':'rxn1b',o):tx(m+'1',o);
  return [first,tx(m+'2',o),tx('ask.'+m),tx('x.'+ex.id),tx('sm')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, done=t>=999, u=done?1:(t%4)/4, ink=THEME.ink, U=' '+tx('u.mev');
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15);
  const wavy=(x1,y1,x2,y2,col,ph,amp=8,wl=22)=>{ const L=Math.hypot(x2-x1,y2-y1); if(L<2) return; const a=Math.atan2(y2-y1,x2-x1); c.save(); c.translate(x1,y1); c.rotate(a); c.strokeStyle=col; c.lineWidth=3; c.beginPath();
    for(let s=0;s<=L;s+=2){ const y=amp*Math.sin(2*Math.PI*s/wl-ph); if(s) c.lineTo(s,y); else c.moveTo(s,y); } c.stroke(); c.restore(); };
  const dot=(x,y,rad,col,txt)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); if(txt){ c.fillStyle='#fff'; c.font='800 '+Math.round(rad*0.9)+'px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+1); } };
  const bars=(rows)=>{ rows.forEach((rw,i)=>{ const y=104+i*96, w=clamp(rw[1]/Math.max(rw[2],1e-9),0,1)*240; c.fillStyle='rgba(128,128,128,0.25)'; c.fillRect(668,y,240,26); c.fillStyle=rw[3]; c.fillRect(668,y,w,26); label(c,rw[0],788,y-14,ink,13); label(c,rw[4],788,y+44,rw[3],13); }); };
  if(m==='pair'){
    // a gamma photon hits a nucleus; above threshold an electron and a positron curl away in opposite directions (magnetic field into the page)
    for(let x=60;x<600;x+=60) for(let y=60;y<420;y+=60){ c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.textAlign='center'; c.fillText('×',x,y); }
    const nx=300, ny=230, s1=done?1:clamp(u*2,0,1), s2=done?1:clamp(u*2-1,0,1);
    wavy(40,ny,40+(nx-40)*s1,ny,THEME.gold,t*8); label(c,'γ  '+fmt(r.E)+U,150,ny-40,THEME.gold,14);
    dot(nx,ny,16,'#8d6e63',''); label(c,tx('c.nuc'),nx,ny+40,THEME.muted,12);
    if(r.pair&&s2>0){ const R=clamp(40+Math.sqrt(r.K)*60,40,170), ang=s2*Math.PI*1.3;
      [[1,'#42a5f5','e⁻'],[-1,'#ef5350','e⁺']].forEach(([sgn,col,nm])=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath();
        for(let k=0;k<=40;k++){ const a=ang*k/40, rr2=R*(1-0.25*k/40), x=nx+rr2*Math.sin(a), y=ny+sgn*(R-rr2*Math.cos(a)); if(k) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke();
        const a=ang, rr2=R*0.75, x=nx+rr2*Math.sin(a), y=ny+sgn*(R-rr2*Math.cos(a)); dot(clamp(x,30,600),clamp(y,30,425),11,col,nm); }); }
    else if(!r.pair&&s2>0) label(c,'✗ '+tx('a.nopair'),nx+140,ny,THEME.force,14);
    bars([[tx('v.Eg0'),r.E,10,THEME.gold,fmt(r.E)+U],[tx('v.th'),1.022,10,THEME.muted,'1.022'+U],[tx('v.K'),r.K,10,THEME.good,r.pair?fmt(r.K,3)+U:'0']]);
    readout(c,['E ≥ 2mₑc² = 1.022'+U,'K = (E − 1.022) ÷ 2 = '+(r.pair?fmt(r.K,3):'—')],24,24);
  } else if(m==='ann'){
    // electron and positron meet; two photons fly out back to back (a PET ring detects them)
    const cx=316, cy=236, s1=done?1:clamp(u*2,0,1), s2=done?1:clamp(u*2-1,0,1);
    if(ex.id==='pet'){ c.strokeStyle='#78909c'; c.lineWidth=18; c.beginPath(); c.arc(cx,cy,170,0,7); c.stroke(); for(let k=0;k<24;k++){ const a=k*Math.PI/12; c.fillStyle='#b0bec5'; c.fillRect(cx+Math.cos(a)*170-4,cy+Math.sin(a)*170-4,8,8); } }
    if(s2<=0){ dot(cx-150+150*s1,cy,12,'#42a5f5','e⁻'); dot(cx+150-150*s1,cy,12,'#ef5350','e⁺'); }
    else { const L=150*s2, a=-0.5; c.fillStyle=THEME.gold; c.beginPath(); c.arc(cx,cy,10*(1-s2)+3,0,7); c.fill();
      wavy(cx,cy,cx+Math.cos(a)*L,cy+Math.sin(a)*L,THEME.gold,t*8); wavy(cx,cy,cx-Math.cos(a)*L,cy-Math.sin(a)*L,THEME.gold,t*8);
      label(c,'γ '+fmt(r.Eg,3)+U,cx+120,cy-110,THEME.gold,14); label(c,'γ '+fmt(r.Eg,3)+U,cx-120,cy+110,THEME.gold,14); }
    label(c,tx('c.back'),cx,410,THEME.muted,13);
    bars([[tx('v.Kp'),r.E,10,THEME.vel,fmt(r.E)+U],[tx('v.Eg'),r.Eg,6,THEME.gold,fmt(r.Eg,3)+U],[tx('v.lam'),r.lam,2.5,THEME.good,fmt(r.lam,3)+' pm']]);
    readout(c,['2 × 0.511 + '+fmt(r.E)+' = '+fmt(r.Etot,3)+U,'λ = hc ÷ E = '+fmt(r.lam,3)+' pm'],24,24);
  } else if(m==='qrk'){
    const qs=r.qs, n=qs.length, cx=300, cy=220, R=n===3?140:120;
    c.fillStyle='rgba(255,183,77,0.12)'; c.beginPath(); c.arc(cx,cy,R+30,0,7); c.fill(); c.strokeStyle='#ffb74d'; c.lineWidth=4; c.stroke();
    const col={u:'#ef5350',d:'#42a5f5',s:'#66bb6a'};
    qs.forEach((q,i)=>{ const a=-Math.PI/2+i*2*Math.PI/n+(done?0:0.15*Math.sin(t*2+i)), x=cx+Math.cos(a)*R*0.55, y=cy+Math.sin(a)*R*0.55;
      // gluon springs between quarks
      const nx=(i+1)%n, a2=-Math.PI/2+nx*2*Math.PI/n+(done?0:0.15*Math.sin(t*2+nx)); if(n>2||i===0) wavy(x,y,cx+Math.cos(a2)*R*0.55,cy+Math.sin(a2)*R*0.55,THEME.muted,t*6,4,12);
      dot(x,y,30,col[q.q],q.q+(q.bar?'\u0304':'')); label(c,th3(q.Q),x,y+46,ink,13); });
    label(c,r.H[0]+' = '+QJ(r.H[1])+' · '+tx('k.'+r.H[2]),cx,412,THEME.gold,16);
    const rows=[['Q',qs.map(q=>th3(q.Q)).join(' '),sg(r.Qh)],['B',qs.map(()=>r.H[2]==='b'?'+1/3':'0').join(' '),String(r.Bh)],['S',qs.map(q=>sg(q.S)).join(' '),sg(r.Sh)]];
    rows.forEach((rw,i)=>{ label(c,rw[0]+':  '+rw[1]+'  = '+rw[2],788,110+i*60,ink,14); });
    label(c,'u +2/3 · d −1/3 · s −1/3',788,320,THEME.muted,12); label(c,tx('c.anti'),788,360,THEME.muted,12);
  } else if(m==='beta'){
    // a nucleus emits an electron and an antineutrino; the electron energy spectrum is continuous
    const nx=150, ny=230; dot(nx,ny,30,'#8d6e63',''); label(c,tx('c.nuc'),nx,ny+52,THEME.muted,12);
    const s=done?1:u, L=40+s*170; arrow(c,nx+30,ny-10,nx+30+L*0.9,ny-10-L*0.5,'#42a5f5',null,4); dot(nx+30+L*0.9,ny-10-L*0.5,11,'#42a5f5','e⁻');
    c.save(); c.setLineDash([7,6]); arrow(c,nx+30,ny+10,nx+30+L*0.9,ny+10+L*0.45,THEME.muted,null,3); c.restore(); label(c,'ν̄ₑ',nx+50+L*0.9,ny+20+L*0.45,THEME.muted,15);
    label(c,'e⁻: '+fmt(r.Ke,3)+U,450,90,'#42a5f5',14); label(c,'ν̄ₑ: '+fmt(r.Ev,3)+U,450,380,THEME.muted,14);
    // spectrum
    const gx=660, gy=380, gw=260, gh=220, sp=k=>Math.sqrt(Math.max(k,0)+0.02)*Math.pow(Math.max(1-k,0),2);
    let pk=0; for(let k=0;k<=1;k+=0.02) pk=Math.max(pk,sp(k));
    c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.fillStyle='rgba(66,165,245,0.35)'; c.beginPath(); c.moveTo(gx,gy); const fr2=done?1:clamp(u*1.5,0.05,1); for(let k=0;k<=fr2+1e-9;k+=0.02) c.lineTo(gx+gw*k,gy-gh*0.9*sp(k)/pk); c.lineTo(gx+gw*Math.min(fr2,1),gy); c.closePath(); c.fill();
    const kx=gx+gw*r.f/100; c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(kx,gy); c.lineTo(kx,gy-gh*0.95); c.stroke();
    label(c,'0',gx,gy+16,THEME.muted,12); label(c,'Q = '+fmt(r.E)+U,gx+gw-30,gy+16,THEME.muted,12); label(c,tx('c.spec'),788,gy-gh-20,ink,12);
    readout(c,['Q = Kₑ + E_ν','= '+fmt(r.Ke,3)+' + '+fmt(r.Ev,3)+U],24,24);
  } else {
    const X=r.X, R=X.R, ph=t*8, s=done?1:u;
    if(R.d==='x'){ c.strokeStyle=THEME.force; c.lineWidth=10; c.beginPath(); c.moveTo(200,120); c.lineTo(420,340); c.moveTo(420,120); c.lineTo(200,340); c.stroke(); label(c,tx('int.no'),310,390,THEME.force,16); }
    else {
      const line=(x1,y1,x2,y2,col,txt,tx2,ty2)=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); const mx=(x1+x2)/2, my=(y1+y2)/2, a=Math.atan2(y2-y1,x2-x1);
        c.fillStyle=col; c.beginPath(); c.moveTo(mx+8*Math.cos(a),my+8*Math.sin(a)); c.lineTo(mx-8*Math.cos(a-0.5),my-8*Math.sin(a-0.5)); c.lineTo(mx-8*Math.cos(a+0.5),my-8*Math.sin(a+0.5)); c.fill(); if(txt) label(c,txt,tx2,ty2,col,15); };
      const xcol=X.kind==='em'?THEME.gold:X.kind==='weak'?THEME.force:THEME.good;
      if(R.d==='s'){ const v1=[200,230], v2=[440,230];
        line(120,400,v1[0],v1[1],'#42a5f5',R.fa[0],100,412); line(v1[0],v1[1],120,70,'#42a5f5',R.fa[1],100,56);
        line(520,400,v2[0],v2[1],'#ef5350',R.fb[0],540,412); line(v2[0],v2[1],520,70,'#ef5350',R.fb[1],540,56);
        if(X.kind==='strong'){ c.strokeStyle=xcol; c.lineWidth=3; c.beginPath(); for(let k=0;k<=120;k++){ const x=v1[0]+(v2[0]-v1[0])*k/120, a=k/120*Math.PI*12-ph; const y=v1[1]-9*Math.sin(a); if(k) c.lineTo(x+6*Math.cos(a),y); else c.moveTo(x,y); } c.stroke(); }
        else wavy(v1[0],v1[1],v2[0],v2[1],xcol,ph);
        label(c,R.x,320,196,xcol,16); dot(v1[0]+(v2[0]-v1[0])*s,v1[1],6,xcol,''); }
      else { const v1=[200,250], v2=[400,170];
        line(200,420,v1[0],v1[1],'#42a5f5',R.fa[0],170,412); line(v1[0],v1[1],200,60,'#42a5f5',R.fa[1],170,56);
        wavy(v1[0],v1[1],v2[0],v2[1],xcol,ph); label(c,R.x,300,240,xcol,16);
        line(v2[0],v2[1],540,60,'#ef5350',R.fb[0],560,56); if(R.fb[1]) line(v2[0],v2[1],560,280,THEME.muted,R.fb[1],570,300);
        dot(v1[0]+(v2[0]-v1[0])*s,v1[1]+(v2[1]-v1[1])*s,6,xcol,''); }
      label(c,'↑ '+tx('c.time'),56,236,THEME.muted,12); }
    // conservation table
    ['Q','B','L','S'].forEach((q,i)=>{ const ok=X.ok[i], col=ok?THEME.good:(i===3&&X.allowed?THEME.gold:THEME.force);
      label(c,q+':  '+sg(X.bef[i])+'  →  '+sg(X.aft[i])+'  '+(ok?'✓':'✗'),788,96+i*52,col,15); });
    label(c,tx('v.int')+': '+tx('int.'+X.kind),788,316,X.allowed?THEME.good:THEME.force,13); label(c,tx('v.x')+': '+X.x,788,356,ink,13);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'+m),480,486,900);
},
problems(p,r,ex){ const m=r.md, U=' '+tx('u.mev'), cur={from:true};
  if(m==='pair'){ cur.q=tx('q1pair',{E:fmt(r.E)}); cur.steps=['2mₑc² = 2 × 0.511 = 1.022'+U,r.pair?'K = ('+fmt(r.E)+' − 1.022) ÷ 2 = '+fmt(r.K,3)+U:fmt(r.E)+' < 1.022']; cur.ans=r.pair?'K = '+fmt(r.K,3)+U:tx('a.nopair'); }
  else if(m==='ann'){ cur.q=tx('q1ann',{E:fmt(r.E)}); cur.steps=['E = 2 × 0.511 + '+fmt(r.E)+' = '+fmt(r.Etot,3)+U,'E_γ = '+fmt(r.Etot,3)+' ÷ 2 = '+fmt(r.Eg,3)+U,'λ = hc ÷ E_γ = 1.24 ÷ '+fmt(r.Eg,3)+' = '+fmt(r.lam,3)+' pm']; cur.ans='E_γ = '+fmt(r.Eg,3)+U+', λ = '+fmt(r.lam,3)+' pm'; }
  else if(m==='qrk'){ cur.q=tx('q1qrk',{h:r.H[0],q:QJ(r.H[1])}); cur.steps=['Q = '+r.qs.map(q=>'('+th3(q.Q)+')').join(' + ')+' = '+sg(r.Qh)+' e','S = '+r.qs.map(q=>'('+sg(q.S)+')').join(' + ')+' = '+sg(r.Sh),'B = '+(r.Bh?'3 × 1/3 = 1':'1/3 − 1/3 = 0')]; cur.ans='Q = '+sg(r.Qh)+' e, B = '+r.Bh+', S = '+sg(r.Sh); }
  else if(m==='beta'){ cur.q=tx('q1beta',{Q:fmt(r.E),K:fmt(r.Ke,3)}); cur.steps=['Q = Kₑ + E_ν',`E_ν = ${fmt(r.E)} − ${fmt(r.Ke,3)}`]; cur.ans='E_ν = '+fmt(r.Ev,3)+U; }
  else { const X=r.X; cur.q=tx('q1rxn',{r:RN[r.ri]}); cur.steps=['Q, B, L, S: '+['Q','B','L','S'].map((q,i)=>q+' '+sg(X.bef[i])+'→'+sg(X.aft[i])).join(' · '),X.allowed?tx('s.ok',{int:tx('int.'+X.kind)}):tx('s.bad',{bad:X.bad})]; cur.ans=X.allowed?tx('int.'+X.kind)+' ('+X.x+')':tx('int.no')+': '+X.bad; }
  const E2=pick([1.5,2.022,3.022,4.0,5.022]);
  const q2={q:tx('q2',{E:fmt(E2,3)}),steps:['K₊ + K₋ = E − 2mₑc² = '+fmt(E2,3)+' − 1.022 = '+fmt(E2-1.022,3)+U,'K = '+fmt(E2-1.022,3)+' ÷ 2'],ans:'K = '+fmt((E2-1.022)/2,3)+U};
  const [nm3,E3]=pick([['e',0.511],['μ',105.7],['p',938.3]]);
  const q3={q:tx('q3.'+nm3),steps:['E_γ = mc² = '+fmt(E3)+U,'λ = hc ÷ E = 1.24 pm·'+tx('u.mev')+' ÷ '+fmt(E3)],ans:'λ = '+fmt(HC/E3,4)+' pm'};
  const h4=pick([1,2,3,5,6,7,8]), H4=HAD[h4], q4q=quarks(H4[1]);
  const q4={q:tx('q4',{q:QJ(H4[1])}),steps:['Q = '+q4q.map(q=>'('+th3(q.Q)+')').join(' + ')+' = '+sg(q4q.reduce((a,q)=>a+q.Q,0)/3)+' e','S = '+sg(q4q.reduce((a,q)=>a+q.S,0))+' · '+tx('k.'+H4[2])],ans:H4[0]};
  const k5=pick([0,2,4,5,6,7]), X5=rxn(k5);
  const q5={q:tx('q5',{r:RN[k5]}),steps:['Q, B, L: '+['Q','B','L'].map((q,i)=>q+' '+sg(X5.bef[i])+'→'+sg(X5.aft[i])).join(' · '),X5.allowed?tx('s.ok',{int:tx('int.'+X5.kind)}):tx('s.bad',{bad:X5.bad})],ans:X5.allowed?tx('int.'+X5.kind):tx('int.no')};
  const [Q6,K6]=pick([[1.31,0.5],[0.156,0.05],[18.6,6.2],[2.28,1.1]]);
  const q6={q:tx('q6',{Q:fmt(Q6,3),K:fmt(K6,3)}),steps:['Q = Kₑ + E_ν',`E_ν = ${fmt(Q6,3)} − ${fmt(K6,3)}`],ans:'E_ν = '+fmt(Q6-K6,3)+U};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const md=MK.findIndex(k=>has(q,KW['m'+k])); if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  let mm; const re=/(\d+(?:\.\d+)?)\s*(mev|मेगा|మెగా|மெகா|ಮೆಗಾ)/g, Es=[]; while((mm=re.exec(q))) Es.push(+mm[1]);
  if(Es.length){ setP('E',Es[0],'E = '+fmt(Es[0])+' '+tx('u.mev')); take(Es[0]); }
  const pc=/(\d+(?:\.\d+)?)\s*(%|percent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)/.exec(q); if(pc){ setP('f',+pc[1]); take(+pc[1]); } },
tests:[
  ["en","PET scan in a hospital: positron annihilation with an electron at rest","pet",{"md":"e⁻ + e⁺ → γ + γ","E":0}],
  ["en","cloud chamber: a 3 MeV gamma ray makes an electron-positron pair (pair production)","chamber",{"md":"γ → e⁻ + e⁺","E":3}],
  ["en","particle collider: the quark content of hadrons, a proton is uud","lhc",{"md":"q q q · q q̄"}],
  ["en","beta decay of potassium-40 in bananas: Q = 1.31 MeV, the electron gets 40% and the antineutrino the rest","banana",{"md":"β⁻ + ν̄ₑ","E":1.31,"f":40}],
  ["en","strangeness of cosmic-ray kaons: check conservation of charge, baryon number and lepton number","kaon",{"md":"Q · B · L · S"}],
  ["es","tomografía PET: aniquilación de un positrón con un electrón","pet",{"md":"e⁻ + e⁺ → γ + γ"}],
  ["es","cámara de niebla: un rayo gamma de 2 MeV produce un par electrón-positrón","chamber",{"E":2}],
  ["es","decaimiento beta del potasio-40 en los plátanos y el antineutrino","banana",{"md":"β⁻ + ν̄ₑ"}],
  ["hi","कण संघट्टक में हैड्रॉन की क्वार्क संरचना","lhc",{"md":"q q q · q q̄"}],
  ["hi","पॉज़िट्रॉन विलोपन: अस्पताल का पेट स्कैन","pet",{"md":"e⁻ + e⁺ → γ + γ"}],
  ["te","మేఘ గది: 4 మెగా eV గామా కిరణం జంట ఉత్పత్తి","chamber",{"E":4}],
  ["te","కాస్మిక్ కిరణ కేయాన్లలో వింతదనం, నిత్యత్వ నియమాలు","kaon",{"md":"Q · B · L · S"}],
  ["ta","வாழைப்பழத்தில் பொட்டாசியம்-40 பீட்டா சிதைவு, எதிர் நியூட்ரினோ","banana",{"md":"β⁻ + ν̄ₑ"}],
  ["ta","துகள் மோதுவியில் ஹேட்ரான்களின் குவார்க் அமைப்பு","lhc",{"md":"q q q · q q̄"}],
  ["kn","ಮೋಡ ಕೋಣೆ: ಗಾಮಾ ಕಿರಣದಿಂದ ಜೋಡಿ ಉತ್ಪಾದನೆ, 3 ಮೆಗಾ eV","chamber",{"E":3}],
  ["kn","ಕಾಸ್ಮಿಕ್ ಕಿರಣ ಕೇಯಾನ್‌ಗಳಲ್ಲಿ ವಿಚಿತ್ರತೆ ಮತ್ತು ಸಂರಕ್ಷಣೆ ನಿಯಮಗಳು","kaon",{"md":"Q · B · L · S"}]
],
i18n:{
 en:{
   "sw.pa.q":"A gamma ray (a high-energy packet of light, a photon) of {E} {u} (mega-electron-volts: an energy unit for tiny particles) passes close to an atom's nucleus.","sw.pa.q2":"A gamma ray (a high-energy packet of light, a photon) of {E} {u} (mega-electron-volts: an energy unit for tiny particles) passes close to an atom's nucleus, inside a cloud chamber.","sw.pa.idea":"Energy can turn into matter. A photon can become an <b>electron</b> plus its <b>antiparticle</b>, the positron: same mass, opposite charge. Making each one costs 0.511 {u}, so a pair costs 2 × 0.511 = <b>1.022 {u}</b>.","sw.pa.yes":"Left over: {E} − 1.022 {e} {k2} {u}, shared equally: <b>{k} {u}</b> of movement energy each. In a magnetic field their tracks curl opposite ways.","sw.pa.no":"{E} {u} is less than 1.022 {u}, so <b>no pair</b> can form, however long we wait.","sw.pa.try1":"Try it: lower the energy E below 1.022 and watch the pair disappear.","sw.pa.try2":"Try it: raise the energy E above 1.022 and watch an electron–positron pair appear.","sw.an.q":"A positron (an antimatter electron) with {E} {u} (mega-electron-volts: an energy unit for tiny particles) of movement energy meets an electron.","sw.an.q2":"In a PET hospital scanner, a positron (an antimatter electron) with {E} {u} (mega-electron-volts: an energy unit for tiny particles) of movement energy meets an electron.","sw.an.idea":"Matter and antimatter <b>annihilate</b>: both vanish and their energy comes out as two gamma photons flying apart back to back.","sw.an.calc":"Total energy: 2 × 0.511 + {E} = {t} {u}, so each photon gets {t} ÷ 2 {e1} <b>{g} {u}</b>. Its wavelength is 1.24 ÷ {g} {e2} {l} pm (picometres: millionths of a millionth of a metre).","sw.an.safe":"Detectors catch both photons to find where they started. PET tracers are radioactive, so only trained staff handle them.","sw.an.try":"Try it: raise the energy E and watch each photon's energy grow.","sw.nm.p":"proton","sw.nm.n":"neutron","sw.nm.pip":"positive pion","sw.nm.pim":"negative pion","sw.nm.kp":"positive kaon","sw.nm.k0":"neutral kaon","sw.nm.lam":"lambda","sw.nm.sig":"sigma","sw.nm.om":"omega-minus","sw.qk.q":"Physicists study the {nm} ({h}) to see what it is made of.","sw.qk.q2":"A particle collider studies the {nm} ({h}) to see what it is made of.","sw.qk.idea":"Protons, neutrons and their cousins (<b>hadrons</b>) are built from <b>quarks</b>: up (charge +2/3), down (−1/3) and strange (−1/3, strangeness −1). An antiquark (with a bar) has the opposite values.","sw.qk.sum":"{h} = {qs}. Add the charges: {t}.","sw.qk.n3":"{n} quarks, so it is a <b>{k}</b>, with baryon number {B} and strangeness {s}.","sw.qk.n2":"{n} quarks (quark + antiquark), so it is a <b>{k}</b>, with baryon number {B} and strangeness {s}.","sw.qk.try":"Try it: pick another hadron and add up its quark charges.","sw.be.q":"In a nucleus, a neutron turns into a proton, giving out an electron and an antineutrino, with {E} {u} (mega-electron-volts: an energy unit for tiny particles) to share.","sw.be.q2":"Bananas contain a little radioactive potassium-40. In a nucleus, a neutron turns into a proton, giving out an electron and an antineutrino, with {E} {u} (mega-electron-volts: an energy unit for tiny particles) to share.","sw.be.idea":"In <b>beta decay</b>, n → p + e⁻ + antineutrino. The antineutrino is a tiny, neutral \"ghost\" particle. The energy can be shared between it and the electron in any split.","sw.be.zero":"With 0 {u} there is no energy to share, so this decay cannot happen.","sw.be.try0":"Try it: raise the energy E and watch the electron's share appear on the spectrum.","sw.be.split":"The electron gets {f}%: {f}% of {E} = <b>{ke} {u}</b>; the antineutrino gets {E} − {ke} {e} {ev} {u}.","sw.be.spread":"So electrons come out with every energy from 0 to {E} {u}. That spread was the clue that led to the neutrino.","sw.be.banana":"A banana's radioactivity is tiny and harmless.","sw.be.try":"Try it: slide the electron's share and watch the dot move along the energy spectrum.","sw.rx.q":"Look at this reaction: <b>{rn}</b>.","sw.rx.q2":"Cosmic rays hitting the air start reactions like this one: <b>{rn}</b>.","sw.rx.idea":"In every reaction, <b>charge</b> (Q), <b>baryon number</b> (B: +1 for each proton-like particle) and <b>lepton number</b> (L: +1 for each electron-like particle) must be the same before and after. Strangeness (S) may change only in weak reactions.","sw.rx.rows":"Before: {b}. After: {a}.","sw.car.g":"gluons, or pions between protons and neutrons","sw.car.w":"W and Z particles","sw.car.y":"photons","sw.rx.ok":"Q, B and L all balance, so it is <b>allowed</b>, by the {i} interaction (carried by {c}).","sw.and":"and","sw.rx.bad":"{b} do not balance, so it is <b>forbidden</b>: it is never seen.","sw.rx.bad1":"{b} does not balance, so it is <b>forbidden</b>: it is never seen.","sw.rx.try":"Try it: pick another reaction and check which numbers balance.",
  "name":"Particle Physics: Quarks, Leptons, Antimatter & the Four Interactions",
  "fsub":"pair production needs E ≥ 2mₑc² = 1.022 MeV; annihilation: e⁻ + e⁺ → 2γ (0.511 MeV each at rest); λ = hc ÷ E; charge Q, baryon number B and lepton number L are always conserved; strangeness S only in strong and electromagnetic interactions",
  "idea":"Everything is built from quarks (up, down, strange…) and leptons (electron, neutrino…), held together by four interactions: strong, electromagnetic, weak and gravity. Every particle has an antiparticle with the opposite charge. Energy can turn into a particle–antiparticle pair, and a pair can vanish into photons. Feynman diagrams show interactions as exchanges of particles (photon, W and Z, gluon).",
  "p.md":"what to show","p.E":"energy E (MeV)","p.f":"electron's share of Q","p.h":"hadron","p.rx":"reaction",
  "ex.pet":"🏥 PET scanner: positron annihilation","ex.chamber":"☁️ Cloud chamber: pair production","ex.lhc":"🔬 Particle collider: quarks in hadrons","ex.banana":"🍌 Bananas: beta decay and the antineutrino","ex.kaon":"🌌 Cosmic-ray kaons: conservation laws",
  "mode.pair":"pair production","mode.ann":"annihilation","mode.qrk":"quarks in hadrons","mode.beta":"beta decay","mode.rxn":"conservation and Feynman diagram",
  "u.mev":"MeV",
  "v.Eg0":"photon energy","v.th":"threshold 2mₑc²","v.K":"kinetic energy of each particle","v.Kp":"positron kinetic energy","v.Eg":"energy of each photon","v.lam":"photon wavelength","v.fr":"photon frequency",
  "v.q":"quark content","v.kind":"type","v.Q":"decay energy Q","v.Ke":"electron energy","v.Ev":"antineutrino energy","v.int":"interaction","v.x":"exchange particle",
  "k.b":"baryon (3 quarks)","k.m":"meson (quark + antiquark)",
  "int.strong":"strong","int.em":"electromagnetic","int.weak":"weak","int.no":"forbidden",
  "a.nopair":"no pair: below threshold",
  "pair1":"A {E} MeV photon passes a nucleus. Making an electron and a positron costs 2 × 0.511 = 1.022 MeV; the rest is kinetic energy, {K} MeV each.",
  "pair1b":"A {E} MeV photon has less than 1.022 MeV, the rest energy of an electron plus a positron, so no pair can form.",
  "pair2":"The nucleus is needed to take up momentum. In a magnetic field the two tracks curl opposite ways: same mass, opposite charge.",
  "ann1":"A positron with {E} MeV of kinetic energy meets an electron. Both vanish into two gamma photons of about {Eg} MeV each, λ = {lam} pm.",
  "ann2":"The photons fly off back to back, so momentum is conserved. Charge before: −1 + 1 = 0, charge after: 0.",
  "qrk1":"{h} = {q}: charges add to Q = {Q} e, baryon number B = {B}, strangeness S = {S}. It is a {kind}.",
  "qrk2":"Quarks are never seen alone: the strong force (gluons) grows as they are pulled apart. A strange quark has S = −1, an anti-strange quark S = +1.",
  "beta1":"In beta decay a neutron becomes a proton: n → p + e⁻ + ν̄ₑ. Here Q = {E} MeV is shared: electron {Ke} MeV ({f} %), antineutrino {Ev} MeV.",
  "beta2":"The electrons come out with every energy from 0 to Q, not one fixed value. Pauli explained the missing energy with an unseen neutral particle: the neutrino.",
  "rxn1":"{r}: Q, B and L are all conserved, so it is allowed, by the {int} interaction (exchange: {x}).",
  "rxn1b":"{r}: {bad} not conserved, so this reaction is forbidden: it is never seen.",
  "rxn2":"Strangeness is conserved in strong and electromagnetic interactions but may change by 1 in weak ones; weak decays of strange particles are slow.",
  "ask.pair":"Ask: why can a 1 MeV photon never make an electron–positron pair, however long we wait?",
  "ask.ann":"Ask: why must annihilation give two photons and not one?",
  "ask.qrk":"Ask: can three quarks ever have a charge of +3 e? Which combination would it be?",
  "ask.beta":"Ask: if only two particles came out, what would the electron energy spectrum look like?",
  "ask.rxn":"Ask: which conservation law forbids the proton from decaying into a positron and a pion?",
  "x.pet":"In a PET scan a tracer releases positrons in the body; each annihilation sends two 0.511 MeV photons in opposite directions, and the ring of detectors finds where they started.",
  "x.chamber":"In a cloud chamber or bubble chamber a gamma ray leaves no track, then suddenly two tracks start from one point, curling opposite ways: pair production.",
  "x.lhc":"Colliders such as the one at CERN smash protons to study quarks. Hundreds of hadrons are known; all are three quarks (baryons) or a quark and an antiquark (mesons).",
  "x.banana":"Bananas contain potassium, and about 0.012 % of potassium is potassium-40, which beta-decays. The antineutrinos pass through the Earth almost untouched.",
  "x.kaon":"Kaons and lambdas were found in cosmic rays in 1947: always made in pairs but slow to decay. Strangeness explained both.",
  "sm":"The Standard Model: 6 quarks, 6 leptons, exchange bosons (photon, W, Z, gluon) and the Higgs boson. Gravity is far too weak to matter between particles.",
  "q1pair":"On the board: a gamma photon of {E} MeV passes close to a nucleus. Can it make an electron–positron pair? If so, what kinetic energy does each get?",
  "q1ann":"On the board: a positron with {E} MeV of kinetic energy annihilates with an electron at rest. Find the energy and wavelength of each of the two photons (take them as equal).",
  "q1qrk":"On the board: {h} has quark content {q}. Find its charge, baryon number and strangeness.",
  "q1beta":"On the board: a beta decay releases Q = {Q} MeV. The electron has {K} MeV. How much energy does the antineutrino carry?",
  "q1rxn":"On the board: is the reaction {r} allowed? If so, by which interaction?",
  "q2":"A gamma photon of {E} MeV produces an electron–positron pair. If they share the energy equally, find the kinetic energy of each.",
  "q3.e":"An electron and a positron, both at rest, annihilate into two photons. Find the wavelength of each photon. (mₑc² = 0.511 MeV, hc = 1.24 pm·MeV)",
  "q3.μ":"A muon and an antimuon at rest annihilate into two photons. Find the wavelength of each photon. (m_μc² = 105.7 MeV, hc = 1.24 pm·MeV)",
  "q3.p":"A proton and an antiproton at rest annihilate into two photons. Find the wavelength of each photon. (mₚc² = 938.3 MeV, hc = 1.24 pm·MeV)",
  "q4":"A hadron has quark content {q}. Find its charge and strangeness, and name it.",
  "q5":"Use conservation of charge, baryon number and lepton number to decide whether {r} can happen.",
  "q6":"A nucleus beta-decays with Q = {Q} MeV. The electron is detected with {K} MeV. What energy does the antineutrino carry?",
  "s.ok":"all of Q, B, L conserved → allowed ({int})","s.bad":"{bad} not conserved → forbidden",
  "c.nuc":"nucleus","c.back":"photons fly apart back to back","c.anti":"antiquark: opposite charge","c.spec":"electron energy spectrum","c.time":"time",
  "c.spair":"energy → matter: a photon becomes an electron and a positron","c.sann":"matter → energy: e⁻ + e⁺ → two gamma photons","c.sqrk":"baryons: 3 quarks · mesons: quark + antiquark","c.sbeta":"Q is shared, so the electron energy varies: evidence for the neutrino","c.srxn":"Q, B and L must balance; S may change only in weak interactions"
 },
 es:{
   "sw.pa.q":"Un rayo gamma (un paquete de luz de alta energía, un fotón) de {E} {u} (megaelectronvoltios: una unidad de energía para partículas diminutas) pasa cerca del núcleo de un átomo.","sw.pa.q2":"Un rayo gamma (un paquete de luz de alta energía, un fotón) de {E} {u} (megaelectronvoltios: una unidad de energía para partículas diminutas) pasa cerca del núcleo de un átomo, dentro de una cámara de niebla.","sw.pa.idea":"La energía puede convertirse en materia. Un fotón puede volverse un <b>electrón</b> más su <b>antipartícula</b>, el positrón: misma masa, carga opuesta. Crear cada uno cuesta 0.511 {u}, así que un par cuesta 2 × 0.511 = <b>1.022 {u}</b>.","sw.pa.yes":"Sobra: {E} − 1.022 {e} {k2} {u}, repartido por igual: <b>{k} {u}</b> de energía de movimiento cada uno. En un campo magnético sus trazas se curvan en sentidos opuestos.","sw.pa.no":"{E} {u} es menos que 1.022 {u}, así que <b>no se forma ningún par</b>, por mucho que esperemos.","sw.pa.try1":"Pruébalo: baja la energía E por debajo de 1.022 y mira cómo desaparece el par.","sw.pa.try2":"Pruébalo: sube la energía E por encima de 1.022 y mira cómo aparece un par electrón–positrón.","sw.an.q":"Un positrón (un electrón de antimateria) con {E} {u} (megaelectronvoltios: una unidad de energía para partículas diminutas) de energía de movimiento se encuentra con un electrón.","sw.an.q2":"En un escáner PET de hospital, un positrón (un electrón de antimateria) con {E} {u} (megaelectronvoltios: una unidad de energía para partículas diminutas) de energía de movimiento se encuentra con un electrón.","sw.an.idea":"Materia y antimateria se <b>aniquilan</b>: las dos desaparecen y su energía sale como dos fotones gamma que salen en sentidos opuestos.","sw.an.calc":"Energía total: 2 × 0.511 + {E} = {t} {u}, así que cada fotón recibe {t} ÷ 2 {e1} <b>{g} {u}</b>. Su longitud de onda es 1.24 ÷ {g} {e2} {l} pm (picómetros: millonésimas de millonésima de metro).","sw.an.safe":"Los detectores captan los dos fotones para saber dónde empezaron. Los trazadores de PET son radiactivos, así que solo los maneja personal formado.","sw.an.try":"Pruébalo: sube la energía E y mira cómo crece la energía de cada fotón.","sw.nm.p":"protón","sw.nm.n":"neutrón","sw.nm.pip":"pion positivo","sw.nm.pim":"pion negativo","sw.nm.kp":"kaón positivo","sw.nm.k0":"kaón neutro","sw.nm.lam":"lambda","sw.nm.sig":"sigma","sw.nm.om":"omega menos","sw.qk.q":"Los físicos estudian el {nm} ({h}) para ver de qué está hecho.","sw.qk.q2":"Un colisionador de partículas estudia el {nm} ({h}) para ver de qué está hecho.","sw.qk.idea":"Protones, neutrones y sus primos (<b>hadrones</b>) están hechos de <b>quarks</b>: arriba (carga +2/3), abajo (−1/3) y extraño (−1/3, extrañeza −1). Un antiquark (con una barra) tiene los valores opuestos.","sw.qk.sum":"{h} = {qs}. Suma las cargas: {t}.","sw.qk.n3":"{n} quarks, así que es un <b>{k}</b>, con número bariónico {B} y extrañeza {s}.","sw.qk.n2":"{n} quarks (quark + antiquark), así que es un <b>{k}</b>, con número bariónico {B} y extrañeza {s}.","sw.qk.try":"Pruébalo: elige otro hadrón y suma las cargas de sus quarks.","sw.be.q":"En un núcleo, un neutrón se convierte en protón y emite un electrón y un antineutrino, con {E} {u} (megaelectronvoltios: una unidad de energía para partículas diminutas) para repartir.","sw.be.q2":"Los plátanos contienen un poco de potasio-40 radiactivo. En un núcleo, un neutrón se convierte en protón y emite un electrón y un antineutrino, con {E} {u} (megaelectronvoltios: una unidad de energía para partículas diminutas) para repartir.","sw.be.idea":"En el <b>decaimiento beta</b>, n → p + e⁻ + antineutrino. El antineutrino es una partícula \"fantasma\" diminuta y neutra. La energía se puede repartir entre él y el electrón de cualquier forma.","sw.be.zero":"Con 0 {u} no hay energía que repartir, así que este decaimiento no puede ocurrir.","sw.be.try0":"Pruébalo: sube la energía E y mira cómo aparece en el espectro la parte del electrón.","sw.be.split":"El electrón recibe el {f}%: {f}% de {E} = <b>{ke} {u}</b>; el antineutrino recibe {E} − {ke} {e} {ev} {u}.","sw.be.spread":"Así que los electrones salen con cualquier energía entre 0 y {E} {u}. Esa variedad fue la pista que llevó al neutrino.","sw.be.banana":"La radiactividad de un plátano es diminuta e inofensiva.","sw.be.try":"Pruébalo: desliza la parte del electrón y mira cómo el punto se mueve por el espectro de energía.","sw.rx.q":"Mira esta reacción: <b>{rn}</b>.","sw.rx.q2":"Los rayos cósmicos que chocan con el aire inician reacciones como esta: <b>{rn}</b>.","sw.rx.idea":"En toda reacción, la <b>carga</b> (Q), el <b>número bariónico</b> (B: +1 por cada partícula tipo protón) y el <b>número leptónico</b> (L: +1 por cada partícula tipo electrón) deben ser iguales antes y después. La extrañeza (S) solo puede cambiar en reacciones débiles.","sw.rx.rows":"Antes: {b}. Después: {a}.","sw.car.g":"gluones, o piones entre protones y neutrones","sw.car.w":"partículas W y Z","sw.car.y":"fotones","sw.rx.ok":"Q, B y L cuadran, así que está <b>permitida</b>, por la interacción {i} (transmitida por {c}).","sw.and":"y","sw.rx.bad":"{b} no cuadran, así que está <b>prohibida</b>: nunca se observa.","sw.rx.bad1":"{b} no cuadra, así que está <b>prohibida</b>: nunca se observa.","sw.rx.try":"Pruébalo: elige otra reacción y comprueba qué números cuadran.",
  "name":"Física de partículas: quarks, leptones, antimateria y las cuatro interacciones",
  "fsub":"la producción de pares necesita E ≥ 2mₑc² = 1.022 MeV; aniquilación: e⁻ + e⁺ → 2γ (0.511 MeV cada uno en reposo); λ = hc ÷ E; la carga Q, el número bariónico B y el leptónico L siempre se conservan; la extrañeza S solo en las interacciones fuerte y electromagnética",
  "idea":"Todo está hecho de quarks (arriba, abajo, extraño…) y leptones (electrón, neutrino…), unidos por cuatro interacciones: fuerte, electromagnética, débil y gravedad. Cada partícula tiene una antipartícula de carga opuesta. La energía puede convertirse en un par partícula–antipartícula, y un par puede desaparecer en fotones. Los diagramas de Feynman muestran las interacciones como intercambio de partículas (fotón, W y Z, gluón).",
  "p.md":"qué mostrar","p.E":"energía E (Me\u2060V)","p.f":"parte de Q del electrón","p.h":"hadrón","p.rx":"reacción",
  "ex.pet":"🏥 Escáner PET: aniquilación del positrón","ex.chamber":"☁️ Cámara de niebla: producción de pares","ex.lhc":"🔬 Colisionador: quarks en los hadrones","ex.banana":"🍌 Plátanos: decaimiento beta y el antineutrino","ex.kaon":"🌌 Kaones de rayos cósmicos: leyes de conservación",
  "mode.pair":"producción de pares","mode.ann":"aniquilación","mode.qrk":"quarks en hadrones","mode.beta":"decaimiento beta","mode.rxn":"conservación y diagrama de Feynman",
  "u.mev":"Me\u2060V",
  "v.Eg0":"energía del fotón","v.th":"umbral 2mₑc²","v.K":"energía cinética de cada partícula","v.Kp":"energía cinética del positrón","v.Eg":"energía de cada fotón","v.lam":"longitud de onda del fotón","v.fr":"frecuencia del fotón",
  "v.q":"contenido de quarks","v.kind":"tipo","v.Q":"energía de desintegración Q","v.Ke":"energía del electrón","v.Ev":"energía del antineutrino","v.int":"interacción","v.x":"partícula de intercambio",
  "k.b":"barión (3 quarks)","k.m":"mesón (quark + antiquark)",
  "int.strong":"fuerte","int.em":"electromagnética","int.weak":"débil","int.no":"prohibida",
  "a.nopair":"no hay par: bajo el umbral",
  "pair1":"Un fotón de {E} MeV pasa junto a un núcleo. Crear un electrón y un positrón cuesta 2 × 0.511 = 1.022 MeV; el resto es energía cinética, {K} MeV cada uno.",
  "pair1b":"Un fotón de {E} MeV tiene menos de 1.022 MeV, la energía en reposo de un electrón más un positrón, así que no se forma ningún par.",
  "pair2":"El núcleo hace falta para absorber momento. En un campo magnético las dos trazas se curvan en sentidos opuestos: misma masa, carga opuesta.",
  "ann1":"Un positrón con {E} MeV de energía cinética encuentra un electrón. Ambos desaparecen en dos fotones gamma de unos {Eg} MeV cada uno, λ = {lam} pm.",
  "ann2":"Los fotones salen en sentidos opuestos, así se conserva el momento. Carga antes: −1 + 1 = 0; carga después: 0.",
  "qrk1":"{h} = {q}: las cargas suman Q = {Q} e, número bariónico B = {B}, extrañeza S = {S}. Es un {kind}.",
  "qrk2":"Los quarks nunca se ven solos: la fuerza fuerte (gluones) crece al separarlos. Un quark extraño tiene S = −1 y un antiquark extraño S = +1.",
  "beta1":"En el decaimiento beta un neutrón se convierte en protón: n → p + e⁻ + ν̄ₑ. Aquí Q = {E} MeV se reparte: electrón {Ke} MeV ({f} %), antineutrino {Ev} MeV.",
  "beta2":"Los electrones salen con cualquier energía de 0 a Q, no con un valor fijo. Pauli explicó la energía que faltaba con una partícula neutra invisible: el neutrino.",
  "rxn1":"{r}: Q, B y L se conservan, así que está permitida, por la interacción {int} (intercambio: {x}).",
  "rxn1b":"{r}: {bad} no se conserva, así que esta reacción está prohibida: nunca se observa.",
  "rxn2":"La extrañeza se conserva en las interacciones fuerte y electromagnética, pero puede cambiar en 1 en las débiles; por eso las partículas extrañas decaen lentamente.",
  "ask.pair":"Pregunta: ¿por qué un fotón de 1 MeV nunca puede crear un par electrón–positrón, por mucho que esperemos?",
  "ask.ann":"Pregunta: ¿por qué la aniquilación debe dar dos fotones y no uno?",
  "ask.qrk":"Pregunta: ¿pueden tres quarks tener carga +3 e? ¿Qué combinación sería?",
  "ask.beta":"Pregunta: si solo salieran dos partículas, ¿cómo sería el espectro de energía del electrón?",
  "ask.rxn":"Pregunta: ¿qué ley de conservación impide que el protón decaiga en un positrón y un pion?",
  "x.pet":"En un escáner PET un trazador emite positrones en el cuerpo; cada aniquilación envía dos fotones de 0.511 MeV en sentidos opuestos y el anillo de detectores localiza dónde ocurrió.",
  "x.chamber":"En una cámara de niebla o de burbujas un rayo gamma no deja traza y de pronto empiezan dos trazas en un punto, curvándose en sentidos opuestos: producción de pares.",
  "x.lhc":"Los colisionadores como el del CERN hacen chocar protones para estudiar los quarks. Se conocen cientos de hadrones: todos son tres quarks (bariones) o un quark y un antiquark (mesones).",
  "x.banana":"Los plátanos contienen potasio, y un 0.012 % del potasio es potasio-40, que sufre decaimiento beta. Los antineutrinos atraviesan la Tierra casi sin tocarla.",
  "x.kaon":"Los kaones y las lambdas se descubrieron en rayos cósmicos en 1947: siempre se producían en pares pero decaían despacio. La extrañeza explicó ambas cosas.",
  "sm":"El Modelo Estándar: 6 quarks, 6 leptones, bosones de intercambio (fotón, W, Z, gluón) y el bosón de Higgs. La gravedad es demasiado débil para importar entre partículas.",
  "q1pair":"En la pizarra: un fotón gamma de {E} MeV pasa cerca de un núcleo. ¿Puede crear un par electrón–positrón? Si es así, ¿qué energía cinética recibe cada uno?",
  "q1ann":"En la pizarra: un positrón con {E} MeV de energía cinética se aniquila con un electrón en reposo. Halla la energía y la longitud de onda de cada uno de los dos fotones (tómalos iguales).",
  "q1qrk":"En la pizarra: {h} tiene contenido de quarks {q}. Halla su carga, número bariónico y extrañeza.",
  "q1beta":"En la pizarra: un decaimiento beta libera Q = {Q} MeV. El electrón tiene {K} MeV. ¿Cuánta energía lleva el antineutrino?",
  "q1rxn":"En la pizarra: ¿está permitida la reacción {r}? Si es así, ¿por qué interacción?",
  "q2":"Un fotón gamma de {E} MeV produce un par electrón–positrón. Si se reparten la energía por igual, halla la energía cinética de cada uno.",
  "q3.e":"Un electrón y un positrón en reposo se aniquilan en dos fotones. Halla la longitud de onda de cada fotón. (mₑc² = 0.511 MeV, hc = 1.24 pm·MeV)",
  "q3.μ":"Un muon y un antimuon en reposo se aniquilan en dos fotones. Halla la longitud de onda de cada fotón. (m_μc² = 105.7 MeV, hc = 1.24 pm·MeV)",
  "q3.p":"Un protón y un antiprotón en reposo se aniquilan en dos fotones. Halla la longitud de onda de cada fotón. (mₚc² = 938.3 MeV, hc = 1.24 pm·MeV)",
  "q4":"Un hadrón tiene contenido de quarks {q}. Halla su carga y su extrañeza, y nómbralo.",
  "q5":"Usa la conservación de la carga, del número bariónico y del leptónico para decidir si {r} puede ocurrir.",
  "q6":"Un núcleo sufre decaimiento beta con Q = {Q} MeV. El electrón se detecta con {K} MeV. ¿Qué energía lleva el antineutrino?",
  "s.ok":"Q, B y L se conservan → permitida ({int})","s.bad":"{bad} no se conserva → prohibida",
  "c.nuc":"núcleo","c.back":"los fotones salen en sentidos opuestos","c.anti":"antiquark: carga opuesta","c.spec":"espectro de energía del electrón","c.time":"tiempo",
  "c.spair":"energía → materia: un fotón se convierte en electrón y positrón","c.sann":"materia → energía: e⁻ + e⁺ → dos fotones gamma","c.sqrk":"bariones: 3 quarks · mesones: quark + antiquark","c.sbeta":"Q se reparte y la energía del electrón varía: prueba del neutrino","c.srxn":"Q, B y L deben cuadrar; S solo cambia en interacciones débiles"
 },
 hi:{
   "sw.pa.q":"{E} {u} (मेगा-इलेक्ट्रॉन-वोल्ट: नन्हे कणों की ऊर्जा की इकाई) की एक गामा किरण (उच्च ऊर्जा वाला प्रकाश का पैकेट, एक फोटॉन) एक परमाणु के नाभिक के पास से गुज़रती है।","sw.pa.q2":"{E} {u} (मेगा-इलेक्ट्रॉन-वोल्ट: नन्हे कणों की ऊर्जा की इकाई) की एक गामा किरण (उच्च ऊर्जा वाला प्रकाश का पैकेट, एक फोटॉन) एक मेघ कक्ष के अंदर एक परमाणु के नाभिक के पास से गुज़रती है।","sw.pa.idea":"ऊर्जा पदार्थ में बदल सकती है। एक फोटॉन एक <b>इलेक्ट्रॉन</b> और उसका <b>प्रतिकण</b>, पॉज़िट्रॉन, बन सकता है: वही द्रव्यमान, उल्टा आवेश। हर एक बनाने में 0.511 {u} लगते हैं, इसलिए एक युग्म में 2 × 0.511 = <b>1.022 {u}</b>।","sw.pa.yes":"बचा: {E} − 1.022 {e} {k2} {u}, बराबर बँटा: हर एक को <b>{k} {u}</b> गति ऊर्जा। चुंबकीय क्षेत्र में उनके पथ उल्टी दिशाओं में मुड़ते हैं।","sw.pa.no":"{E} {u}, 1.022 {u} से कम है, इसलिए <b>कोई युग्म नहीं</b> बन सकता, चाहे कितनी भी देर रुकें।","sw.pa.try1":"करके देखिए: ऊर्जा E को 1.022 से नीचे लाइए और युग्म को गायब होते देखिए।","sw.pa.try2":"करके देखिए: ऊर्जा E को 1.022 से ऊपर ले जाइए और इलेक्ट्रॉन–पॉज़िट्रॉन युग्म को बनते देखिए।","sw.an.q":"{E} {u} (मेगा-इलेक्ट्रॉन-वोल्ट: नन्हे कणों की ऊर्जा की इकाई) गति ऊर्जा वाला एक पॉज़िट्रॉन (प्रतिपदार्थ इलेक्ट्रॉन) एक इलेक्ट्रॉन से मिलता है।","sw.an.q2":"अस्पताल के पीईटी स्कैनर में {E} {u} (मेगा-इलेक्ट्रॉन-वोल्ट: नन्हे कणों की ऊर्जा की इकाई) गति ऊर्जा वाला एक पॉज़िट्रॉन (प्रतिपदार्थ इलेक्ट्रॉन) एक इलेक्ट्रॉन से मिलता है।","sw.an.idea":"पदार्थ और प्रतिपदार्थ का <b>विलोपन</b> होता है: दोनों गायब हो जाते हैं और उनकी ऊर्जा दो गामा फोटॉनों के रूप में निकलती है जो एक-दूसरे से उल्टी दिशा में उड़ते हैं।","sw.an.calc":"कुल ऊर्जा: 2 × 0.511 + {E} = {t} {u}, इसलिए हर फोटॉन को {t} ÷ 2 {e1} <b>{g} {u}</b> मिलते हैं। उसकी तरंगदैर्ध्य 1.24 ÷ {g} {e2} {l} pm है (पिकोमीटर: मीटर के दस लाखवें का दस लाखवाँ भाग)।","sw.an.safe":"संसूचक दोनों फोटॉन पकड़कर पता लगाते हैं कि वे कहाँ से चले। पीईटी अनुरेखक रेडियोधर्मी होते हैं, इसलिए केवल प्रशिक्षित कर्मचारी उन्हें संभालते हैं।","sw.an.try":"करके देखिए: ऊर्जा E बढ़ाइए और हर फोटॉन की ऊर्जा बढ़ते देखिए।","sw.nm.p":"प्रोटॉन","sw.nm.n":"न्यूट्रॉन","sw.nm.pip":"धनात्मक पायॉन","sw.nm.pim":"ऋणात्मक पायॉन","sw.nm.kp":"धनात्मक केऑन","sw.nm.k0":"उदासीन केऑन","sw.nm.lam":"लैम्डा","sw.nm.sig":"सिग्मा","sw.nm.om":"ओमेगा-ऋण","sw.qk.q":"भौतिक विज्ञानी {nm} ({h}) का अध्ययन करते हैं ताकि पता चले वह किससे बना है।","sw.qk.q2":"एक कण संघट्टक {nm} ({h}) का अध्ययन करता है ताकि पता चले वह किससे बना है।","sw.qk.idea":"प्रोटॉन, न्यूट्रॉन और उनके चचेरे भाई (<b>हैड्रॉन</b>) <b>क्वार्कों</b> से बने हैं: अप (आवेश +2/3), डाउन (−1/3) और स्ट्रेंज (−1/3, विचित्रता −1)। प्रतिक्वार्क (रेखा वाला) के मान उल्टे होते हैं।","sw.qk.sum":"{h} = {qs}। आवेश जोड़िए: {t}।","sw.qk.n3":"{n} क्वार्क, इसलिए यह एक <b>{k}</b> है, बेरियॉन संख्या {B} और विचित्रता {s}।","sw.qk.n2":"{n} क्वार्क (क्वार्क + प्रतिक्वार्क), इसलिए यह एक <b>{k}</b> है, बेरियॉन संख्या {B} और विचित्रता {s}।","sw.qk.try":"करके देखिए: कोई दूसरा हैड्रॉन चुनिए और उसके क्वार्कों के आवेश जोड़िए।","sw.be.q":"एक नाभिक में एक न्यूट्रॉन प्रोटॉन में बदलता है और एक इलेक्ट्रॉन व एक प्रतिन्यूट्रिनो छोड़ता है, बाँटने के लिए {E} {u} (मेगा-इलेक्ट्रॉन-वोल्ट: नन्हे कणों की ऊर्जा की इकाई) के साथ।","sw.be.q2":"केलों में थोड़ा रेडियोधर्मी पोटैशियम-40 होता है। एक नाभिक में एक न्यूट्रॉन प्रोटॉन में बदलता है और एक इलेक्ट्रॉन व एक प्रतिन्यूट्रिनो छोड़ता है, बाँटने के लिए {E} {u} (मेगा-इलेक्ट्रॉन-वोल्ट: नन्हे कणों की ऊर्जा की इकाई) के साथ।","sw.be.idea":"<b>बीटा क्षय</b> में n → p + e⁻ + प्रतिन्यूट्रिनो। प्रतिन्यूट्रिनो एक नन्हा, उदासीन \"भूत\" कण है। ऊर्जा उसके और इलेक्ट्रॉन के बीच किसी भी तरह बँट सकती है।","sw.be.zero":"0 {u} पर बाँटने को कोई ऊर्जा नहीं, इसलिए यह क्षय नहीं हो सकता।","sw.be.try0":"करके देखिए: ऊर्जा E बढ़ाइए और स्पेक्ट्रम पर इलेक्ट्रॉन का हिस्सा आते देखिए।","sw.be.split":"इलेक्ट्रॉन को {f}% मिलता है: {E} का {f}% = <b>{ke} {u}</b>; प्रतिन्यूट्रिनो को {E} − {ke} {e} {ev} {u}।","sw.be.spread":"इसलिए इलेक्ट्रॉन 0 से {E} {u} तक हर ऊर्जा के साथ निकलते हैं। यही फैलाव न्यूट्रिनो की खोज का सुराग बना।","sw.be.banana":"केले की रेडियोधर्मिता बहुत थोड़ी और हानिरहित है।","sw.be.try":"करके देखिए: इलेक्ट्रॉन का हिस्सा खिसकाइए और बिंदु को ऊर्जा स्पेक्ट्रम पर चलते देखिए।","sw.rx.q":"यह अभिक्रिया देखिए: <b>{rn}</b>।","sw.rx.q2":"हवा से टकराती ब्रह्मांडीय किरणें ऐसी अभिक्रियाएँ शुरू करती हैं: <b>{rn}</b>।","sw.rx.idea":"हर अभिक्रिया में <b>आवेश</b> (Q), <b>बेरियॉन संख्या</b> (B: हर प्रोटॉन जैसे कण के लिए +1) और <b>लेप्टॉन संख्या</b> (L: हर इलेक्ट्रॉन जैसे कण के लिए +1) पहले और बाद में बराबर होनी चाहिए। विचित्रता (S) केवल दुर्बल अभिक्रियाओं में बदल सकती है।","sw.rx.rows":"पहले: {b}। बाद में: {a}।","sw.car.g":"ग्लूऑन, या प्रोटॉन और न्यूट्रॉन के बीच पायॉन","sw.car.w":"W और Z कण","sw.car.y":"फोटॉन","sw.rx.ok":"Q, B और L सब संतुलित हैं, इसलिए यह <b>अनुमत</b> है, {i} अन्योन्यक्रिया से (वाहक: {c})।","sw.and":"और","sw.rx.bad":"{b} संतुलित नहीं हैं, इसलिए यह <b>वर्जित</b> है: यह कभी नहीं दिखती।","sw.rx.bad1":"{b} संतुलित नहीं है, इसलिए यह <b>वर्जित</b> है: यह कभी नहीं दिखती।","sw.rx.try":"करके देखिए: कोई दूसरी अभिक्रिया चुनिए और जाँचिए कौन सी संख्याएँ संतुलित हैं।",
  "name":"कण भौतिकी: क्वार्क, लेप्टॉन, प्रतिद्रव्य और चार मूल अन्योन्यक्रियाएँ",
  "fsub":"युग्म उत्पादन के लिए E ≥ 2mₑc² = 1.022 मेगा eV; विलोपन: e⁻ + e⁺ → 2γ (विराम में प्रत्येक 0.511 मेगा eV); λ = hc ÷ E; आवेश Q, बेरियॉन संख्या B और लेप्टॉन संख्या L सदा संरक्षित; विचित्रता S केवल प्रबल और विद्युतचुंबकीय अन्योन्यक्रिया में",
  "idea":"हर वस्तु क्वार्कों (अप, डाउन, स्ट्रेंज…) और लेप्टॉनों (इलेक्ट्रॉन, न्यूट्रिनो…) से बनी है, जिन्हें चार अन्योन्यक्रियाएँ बाँधती हैं: प्रबल, विद्युतचुंबकीय, दुर्बल और गुरुत्व। हर कण का विपरीत आवेश वाला प्रतिकण होता है। ऊर्जा कण–प्रतिकण युग्म बन सकती है, और युग्म फोटॉनों में विलुप्त हो सकता है। फाइनमैन आरेख अन्योन्यक्रिया को कणों (फोटॉन, W, Z, ग्लूऑन) के विनिमय के रूप में दिखाते हैं।",
  "p.md":"क्या दिखाएँ","p.E":"ऊर्जा E (मेगा eV)","p.f":"Q में इलेक्ट्रॉन का भाग","p.h":"हैड्रॉन","p.rx":"अभिक्रिया",
  "ex.pet":"🏥 पेट स्कैनर: पॉज़िट्रॉन विलोपन","ex.chamber":"☁️ अभ्र कक्ष: युग्म उत्पादन","ex.lhc":"🔬 कण संघट्टक: हैड्रॉन में क्वार्क","ex.banana":"🍌 केले: बीटा क्षय और प्रतिन्यूट्रिनो","ex.kaon":"🌌 अंतरिक्ष किरणों के केऑन: संरक्षण नियम",
  "mode.pair":"युग्म उत्पादन","mode.ann":"विलोपन","mode.qrk":"हैड्रॉन में क्वार्क","mode.beta":"बीटा क्षय","mode.rxn":"संरक्षण और फाइनमैन आरेख",
  "u.mev":"मेगा eV",
  "v.Eg0":"फोटॉन ऊर्जा","v.th":"देहली 2mₑc²","v.K":"प्रत्येक कण की गतिज ऊर्जा","v.Kp":"पॉज़िट्रॉन की गतिज ऊर्जा","v.Eg":"प्रत्येक फोटॉन की ऊर्जा","v.lam":"फोटॉन तरंगदैर्घ्य","v.fr":"फोटॉन आवृत्ति",
  "v.q":"क्वार्क संरचना","v.kind":"प्रकार","v.Q":"क्षय ऊर्जा Q","v.Ke":"इलेक्ट्रॉन ऊर्जा","v.Ev":"प्रतिन्यूट्रिनो ऊर्जा","v.int":"अन्योन्यक्रिया","v.x":"विनिमय कण",
  "k.b":"बेरियॉन (3 क्वार्क)","k.m":"मेसॉन (क्वार्क + प्रतिक्वार्क)",
  "int.strong":"प्रबल","int.em":"विद्युतचुंबकीय","int.weak":"दुर्बल","int.no":"वर्जित",
  "a.nopair":"युग्म नहीं: देहली से कम",
  "pair1":"{E} मेगा eV का फोटॉन नाभिक के पास से गुज़रता है। इलेक्ट्रॉन और पॉज़िट्रॉन बनाने में 2 × 0.511 = 1.022 मेगा eV लगते हैं; शेष गतिज ऊर्जा है, प्रत्येक को {K} मेगा eV।",
  "pair1b":"{E} मेगा eV के फोटॉन में 1.022 मेगा eV से कम ऊर्जा है, जो इलेक्ट्रॉन और पॉज़िट्रॉन की विराम ऊर्जा है, इसलिए युग्म नहीं बन सकता।",
  "pair2":"संवेग लेने के लिए नाभिक आवश्यक है। चुंबकीय क्षेत्र में दोनों पथ विपरीत दिशाओं में मुड़ते हैं: समान द्रव्यमान, विपरीत आवेश।",
  "ann1":"{E} मेगा eV गतिज ऊर्जा वाला पॉज़िट्रॉन एक इलेक्ट्रॉन से मिलता है। दोनों लगभग {Eg} मेगा eV के दो गामा फोटॉनों में विलुप्त होते हैं, λ = {lam} pm।",
  "ann2":"फोटॉन विपरीत दिशाओं में जाते हैं, इसलिए संवेग संरक्षित रहता है। पहले आवेश −1 + 1 = 0, बाद में 0।",
  "qrk1":"{h} = {q}: आवेशों का योग Q = {Q} e, बेरियॉन संख्या B = {B}, विचित्रता S = {S}। यह {kind} है।",
  "qrk2":"क्वार्क कभी अकेले नहीं दिखते: खींचने पर प्रबल बल (ग्लूऑन) बढ़ता है। स्ट्रेंज क्वार्क की S = −1, प्रति-स्ट्रेंज क्वार्क की S = +1।",
  "beta1":"बीटा क्षय में न्यूट्रॉन प्रोटॉन बनता है: n → p + e⁻ + ν̄ₑ। यहाँ Q = {E} मेगा eV बँटता है: इलेक्ट्रॉन {Ke} मेगा eV ({f} %), प्रतिन्यूट्रिनो {Ev} मेगा eV।",
  "beta2":"इलेक्ट्रॉन 0 से Q तक हर ऊर्जा के साथ निकलते हैं, एक निश्चित मान के साथ नहीं। पाउली ने लुप्त ऊर्जा को एक अदृश्य उदासीन कण से समझाया: न्यूट्रिनो।",
  "rxn1":"{r}: Q, B और L सब संरक्षित हैं, इसलिए यह अनुमत है, {int} अन्योन्यक्रिया द्वारा (विनिमय: {x})।",
  "rxn1b":"{r}: {bad} संरक्षित नहीं, इसलिए यह अभिक्रिया वर्जित है: यह कभी नहीं दिखती।",
  "rxn2":"विचित्रता प्रबल और विद्युतचुंबकीय अन्योन्यक्रिया में संरक्षित रहती है, पर दुर्बल में 1 से बदल सकती है; इसलिए विचित्र कणों का क्षय धीमा होता है।",
  "ask.pair":"पूछिए: 1 मेगा eV का फोटॉन कितनी भी देर में इलेक्ट्रॉन–पॉज़िट्रॉन युग्म क्यों नहीं बना सकता?",
  "ask.ann":"पूछिए: विलोपन से एक नहीं, दो फोटॉन क्यों बनने चाहिए?",
  "ask.qrk":"पूछिए: क्या तीन क्वार्कों का आवेश +3 e हो सकता है? कौन-सा संयोजन?",
  "ask.beta":"पूछिए: यदि केवल दो कण निकलते, तो इलेक्ट्रॉन ऊर्जा स्पेक्ट्रम कैसा होता?",
  "ask.rxn":"पूछिए: कौन-सा संरक्षण नियम प्रोटॉन को पॉज़िट्रॉन और पायॉन में टूटने से रोकता है?",
  "x.pet":"पेट स्कैन में अनुरेखक शरीर में पॉज़िट्रॉन छोड़ता है; हर विलोपन 0.511 मेगा eV के दो फोटॉन विपरीत दिशाओं में भेजता है, और संसूचकों का वलय बताता है कि वे कहाँ से चले।",
  "x.chamber":"अभ्र कक्ष या बुलबुला कक्ष में गामा किरण का पथ नहीं दिखता, फिर अचानक एक बिंदु से दो पथ शुरू होकर विपरीत दिशाओं में मुड़ते हैं: युग्म उत्पादन।",
  "x.lhc":"सर्न जैसे संघट्टक प्रोटॉनों को टकराकर क्वार्कों का अध्ययन करते हैं। सैकड़ों हैड्रॉन ज्ञात हैं: सब तीन क्वार्क (बेरियॉन) या क्वार्क और प्रतिक्वार्क (मेसॉन) हैं।",
  "x.banana":"केले में पोटैशियम होता है, और उसका लगभग 0.012 % पोटैशियम-40 है, जिसका बीटा क्षय होता है। प्रतिन्यूट्रिनो पृथ्वी के आर-पार लगभग बिना रुके निकल जाते हैं।",
  "x.kaon":"केऑन और लैम्ब्डा 1947 में अंतरिक्ष किरणों में मिले: सदा जोड़ों में बनते थे पर धीरे क्षय होते थे। विचित्रता ने दोनों बातें समझाईं।",
  "sm":"मानक मॉडल: 6 क्वार्क, 6 लेप्टॉन, विनिमय बोसॉन (फोटॉन, W, Z, ग्लूऑन) और हिग्स बोसॉन। कणों के बीच गुरुत्व नगण्य रूप से दुर्बल है।",
  "q1pair":"बोर्ड पर: {E} मेगा eV का गामा फोटॉन नाभिक के पास से गुज़रता है। क्या यह इलेक्ट्रॉन–पॉज़िट्रॉन युग्म बना सकता है? यदि हाँ, तो प्रत्येक की गतिज ऊर्जा कितनी?",
  "q1ann":"बोर्ड पर: {E} मेगा eV गतिज ऊर्जा वाला पॉज़िट्रॉन विरामस्थ इलेक्ट्रॉन से विलुप्त होता है। दोनों फोटॉनों में से प्रत्येक की ऊर्जा और तरंगदैर्घ्य ज्ञात कीजिए (बराबर मानें)।",
  "q1qrk":"बोर्ड पर: {h} की क्वार्क संरचना {q} है। इसका आवेश, बेरियॉन संख्या और विचित्रता ज्ञात कीजिए।",
  "q1beta":"बोर्ड पर: एक बीटा क्षय Q = {Q} मेगा eV छोड़ता है। इलेक्ट्रॉन के पास {K} मेगा eV है। प्रतिन्यूट्रिनो कितनी ऊर्जा ले जाता है?",
  "q1rxn":"बोर्ड पर: क्या अभिक्रिया {r} अनुमत है? यदि हाँ, तो किस अन्योन्यक्रिया से?",
  "q2":"{E} मेगा eV का गामा फोटॉन इलेक्ट्रॉन–पॉज़िट्रॉन युग्म बनाता है। ऊर्जा बराबर बँटे तो प्रत्येक की गतिज ऊर्जा ज्ञात कीजिए।",
  "q3.e":"विरामस्थ इलेक्ट्रॉन और पॉज़िट्रॉन दो फोटॉनों में विलुप्त होते हैं। प्रत्येक फोटॉन की तरंगदैर्घ्य ज्ञात कीजिए। (mₑc² = 0.511 मेगा eV, hc = 1.24 pm·मेगा eV)",
  "q3.μ":"विरामस्थ म्यूऑन और प्रतिम्यूऑन दो फोटॉनों में विलुप्त होते हैं। प्रत्येक फोटॉन की तरंगदैर्घ्य ज्ञात कीजिए। (m_μc² = 105.7 मेगा eV, hc = 1.24 pm·मेगा eV)",
  "q3.p":"विरामस्थ प्रोटॉन और प्रतिप्रोटॉन दो फोटॉनों में विलुप्त होते हैं। प्रत्येक फोटॉन की तरंगदैर्घ्य ज्ञात कीजिए। (mₚc² = 938.3 मेगा eV, hc = 1.24 pm·मेगा eV)",
  "q4":"एक हैड्रॉन की क्वार्क संरचना {q} है। उसका आवेश और विचित्रता ज्ञात कर उसका नाम बताइए।",
  "q5":"आवेश, बेरियॉन संख्या और लेप्टॉन संख्या के संरक्षण से तय कीजिए कि {r} हो सकती है या नहीं।",
  "q6":"एक नाभिक का Q = {Q} मेगा eV के साथ बीटा क्षय होता है। इलेक्ट्रॉन {K} मेगा eV के साथ मिलता है। प्रतिन्यूट्रिनो कितनी ऊर्जा ले जाता है?",
  "s.ok":"Q, B, L सब संरक्षित → अनुमत ({int})","s.bad":"{bad} संरक्षित नहीं → वर्जित",
  "c.nuc":"नाभिक","c.back":"फोटॉन विपरीत दिशाओं में","c.anti":"प्रतिक्वार्क: विपरीत आवेश","c.spec":"इलेक्ट्रॉन ऊर्जा स्पेक्ट्रम","c.time":"समय",
  "c.spair":"ऊर्जा → द्रव्य: फोटॉन इलेक्ट्रॉन और पॉज़िट्रॉन बनता है","c.sann":"द्रव्य → ऊर्जा: e⁻ + e⁺ → दो गामा फोटॉन","c.sqrk":"बेरियॉन: 3 क्वार्क · मेसॉन: क्वार्क + प्रतिक्वार्क","c.sbeta":"Q बँटता है, इलेक्ट्रॉन ऊर्जा बदलती है: न्यूट्रिनो का प्रमाण","c.srxn":"Q, B, L संतुलित हों; S केवल दुर्बल में बदलता है"
 },
 te:{
   "sw.pa.q":"{E} {u} (మెగా ఎలక్ట్రాన్ వోల్టులు: చిన్న కణాల శక్తి ప్రమాణం) గల ఒక గామా కిరణం (అధిక శక్తి కాంతి పొట్లం, ఒక ఫోటాన్) ఒక పరమాణు కేంద్రకం దగ్గరగా వెళ్తుంది.","sw.pa.q2":"{E} {u} (మెగా ఎలక్ట్రాన్ వోల్టులు: చిన్న కణాల శక్తి ప్రమాణం) గల ఒక గామా కిరణం (అధిక శక్తి కాంతి పొట్లం, ఒక ఫోటాన్) మేఘ గదిలో ఒక పరమాణు కేంద్రకం దగ్గరగా వెళ్తుంది.","sw.pa.idea":"శక్తి పదార్థంగా మారగలదు. ఒక ఫోటాన్ ఒక <b>ఎలక్ట్రాన్</b>, దాని <b>ప్రతికణం</b> పాజిట్రాన్‌గా మారగలదు: అదే ద్రవ్యరాశి, వ్యతిరేక ఆవేశం. ఒక్కోదాన్ని తయారు చేయడానికి 0.511 {u} ఖర్చు, కాబట్టి ఒక జంటకు 2 × 0.511 = <b>1.022 {u}</b>.","sw.pa.yes":"మిగిలింది: {E} − 1.022 {e} {k2} {u}, సమానంగా పంచితే: ఒక్కోదానికి <b>{k} {u}</b> చలన శక్తి. అయస్కాంత క్షేత్రంలో వాటి జాడలు వ్యతిరేక దిశల్లో వంగుతాయి.","sw.pa.no":"{E} {u}, 1.022 {u} కన్నా తక్కువ, కాబట్టి ఎంత సేపు ఆగినా <b>జంట ఏర్పడదు</b>.","sw.pa.try1":"ప్రయత్నించండి: శక్తి E ని 1.022 కన్నా తగ్గించి, జంట మాయమవడం చూడండి.","sw.pa.try2":"ప్రయత్నించండి: శక్తి E ని 1.022 కన్నా పెంచి, ఎలక్ట్రాన్–పాజిట్రాన్ జంట కనిపించడం చూడండి.","sw.an.q":"{E} {u} (మెగా ఎలక్ట్రాన్ వోల్టులు: చిన్న కణాల శక్తి ప్రమాణం) చలన శక్తి గల ఒక పాజిట్రాన్ (ప్రతిపదార్థ ఎలక్ట్రాన్) ఒక ఎలక్ట్రాన్‌ను కలుస్తుంది.","sw.an.q2":"ఆసుపత్రి పీఈటీ స్కానర్‌లో {E} {u} (మెగా ఎలక్ట్రాన్ వోల్టులు: చిన్న కణాల శక్తి ప్రమాణం) చలన శక్తి గల ఒక పాజిట్రాన్ (ప్రతిపదార్థ ఎలక్ట్రాన్) ఒక ఎలక్ట్రాన్‌ను కలుస్తుంది.","sw.an.idea":"పదార్థం, ప్రతిపదార్థం <b>వినాశనం</b> చెందుతాయి: రెండూ మాయమై, వాటి శక్తి ఒకదానికొకటి వ్యతిరేకంగా ఎగిరే రెండు గామా ఫోటాన్‌లుగా బయటకు వస్తుంది.","sw.an.calc":"మొత్తం శక్తి: 2 × 0.511 + {E} = {t} {u}, కాబట్టి ప్రతి ఫోటాన్‌కు {t} ÷ 2 {e1} <b>{g} {u}</b>. దాని తరంగదైర్ఘ్యం 1.24 ÷ {g} {e2} {l} pm (పికోమీటర్లు: మీటరులో పది లక్షలో వంతులో పది లక్షలో వంతు).","sw.an.safe":"డిటెక్టర్లు రెండు ఫోటాన్‌లను పట్టుకుని అవి ఎక్కడ మొదలయ్యాయో కనుగొంటాయి. పీఈటీ ట్రేసర్లు రేడియోధార్మికం, కాబట్టి శిక్షణ పొందిన సిబ్బంది మాత్రమే వాటిని వాడతారు.","sw.an.try":"ప్రయత్నించండి: శక్తి E పెంచి, ప్రతి ఫోటాన్ శక్తి పెరగడం చూడండి.","sw.nm.p":"ప్రోటాన్","sw.nm.n":"న్యూట్రాన్","sw.nm.pip":"ధన పయాన్","sw.nm.pim":"ఋణ పయాన్","sw.nm.kp":"ధన కేయాన్","sw.nm.k0":"తటస్థ కేయాన్","sw.nm.lam":"లాంబ్డా","sw.nm.sig":"సిగ్మా","sw.nm.om":"ఒమేగా-ఋణ","sw.qk.q":"భౌతిక శాస్త్రవేత్తలు {nm} ({h}) దేనితో తయారైందో చూడటానికి దాన్ని అధ్యయనం చేస్తారు.","sw.qk.q2":"ఒక కణ ఢీకొట్టే యంత్రం {nm} ({h}) దేనితో తయారైందో చూడటానికి దాన్ని అధ్యయనం చేస్తుంది.","sw.qk.idea":"ప్రోటాన్‌లు, న్యూట్రాన్‌లు, వాటి బంధువులు (<b>హేడ్రాన్‌లు</b>) <b>క్వార్క్‌ల</b>తో తయారవుతాయి: అప్ (ఆవేశం +2/3), డౌన్ (−1/3), స్ట్రేంజ్ (−1/3, విచిత్రత −1). ప్రతిక్వార్క్ (గీత ఉన్నది) కు వ్యతిరేక విలువలు ఉంటాయి.","sw.qk.sum":"{h} = {qs}. ఆవేశాలను కూడండి: {t}.","sw.qk.n3":"క్వార్క్‌లు {n}, కాబట్టి ఇది ఒక <b>{k}</b>, బేరియాన్ సంఖ్య {B}, విచిత్రత {s}.","sw.qk.n2":"క్వార్క్‌లు {n} (క్వార్క్ + ప్రతిక్వార్క్), కాబట్టి ఇది ఒక <b>{k}</b>, బేరియాన్ సంఖ్య {B}, విచిత్రత {s}.","sw.qk.try":"ప్రయత్నించండి: వేరే హేడ్రాన్ ఎంచుకుని దాని క్వార్క్ ఆవేశాలు కూడండి.","sw.be.q":"ఒక కేంద్రకంలో ఒక న్యూట్రాన్ ప్రోటాన్‌గా మారి ఒక ఎలక్ట్రాన్, ఒక ప్రతిన్యూట్రినోను విడుదల చేస్తుంది; పంచుకోవడానికి {E} {u} (మెగా ఎలక్ట్రాన్ వోల్టులు: చిన్న కణాల శక్తి ప్రమాణం) ఉంటుంది.","sw.be.q2":"అరటిపండ్లలో కొద్దిగా రేడియోధార్మిక పొటాషియం-40 ఉంటుంది. ఒక కేంద్రకంలో ఒక న్యూట్రాన్ ప్రోటాన్‌గా మారి ఒక ఎలక్ట్రాన్, ఒక ప్రతిన్యూట్రినోను విడుదల చేస్తుంది; పంచుకోవడానికి {E} {u} (మెగా ఎలక్ట్రాన్ వోల్టులు: చిన్న కణాల శక్తి ప్రమాణం) ఉంటుంది.","sw.be.idea":"<b>బీటా క్షయం</b>లో n → p + e⁻ + ప్రతిన్యూట్రినో. ప్రతిన్యూట్రినో ఒక చిన్న, తటస్థ \"దెయ్యం\" కణం. శక్తి దానికి, ఎలక్ట్రాన్‌కు ఏ విధంగానైనా పంచబడవచ్చు.","sw.be.zero":"0 {u} వద్ద పంచుకోవడానికి శక్తి లేదు, కాబట్టి ఈ క్షయం జరగదు.","sw.be.try0":"ప్రయత్నించండి: శక్తి E పెంచి, వర్ణపటంపై ఎలక్ట్రాన్ వాటా కనిపించడం చూడండి.","sw.be.split":"ఎలక్ట్రాన్‌కు {f}%: {E} లో {f}% = <b>{ke} {u}</b>; ప్రతిన్యూట్రినోకు {E} − {ke} {e} {ev} {u}.","sw.be.spread":"కాబట్టి ఎలక్ట్రాన్‌లు 0 నుండి {E} {u} వరకు ప్రతి శక్తితో బయటకు వస్తాయి. ఆ విస్తరణే న్యూట్రినో ఆవిష్కరణకు ఆధారమైంది.","sw.be.banana":"అరటిపండు రేడియోధార్మికత చాలా కొద్ది, హానిలేనిది.","sw.be.try":"ప్రయత్నించండి: ఎలక్ట్రాన్ వాటాను జరిపి, చుక్క శక్తి వర్ణపటం వెంట కదలడం చూడండి.","sw.rx.q":"ఈ చర్యను చూడండి: <b>{rn}</b>.","sw.rx.q2":"గాలిని ఢీకొట్టే కాస్మిక్ కిరణాలు ఇలాంటి చర్యలను మొదలుపెడతాయి: <b>{rn}</b>.","sw.rx.idea":"ప్రతి చర్యలో <b>ఆవేశం</b> (Q), <b>బేరియాన్ సంఖ్య</b> (B: ప్రతి ప్రోటాన్ లాంటి కణానికి +1), <b>లెప్టాన్ సంఖ్య</b> (L: ప్రతి ఎలక్ట్రాన్ లాంటి కణానికి +1) ముందు, తర్వాత ఒకేలా ఉండాలి. విచిత్రత (S) బలహీన చర్యల్లో మాత్రమే మారవచ్చు.","sw.rx.rows":"ముందు: {b}. తర్వాత: {a}.","sw.car.g":"గ్లూయాన్‌లు, లేదా ప్రోటాన్‌లు, న్యూట్రాన్‌ల మధ్య పయాన్‌లు","sw.car.w":"W, Z కణాలు","sw.car.y":"ఫోటాన్‌లు","sw.rx.ok":"Q, B, L అన్నీ సమతుల్యం, కాబట్టి ఇది <b>అనుమతించబడింది</b>, {i} అన్యోన్య చర్య ద్వారా (వాహకాలు: {c}).","sw.and":"మరియు","sw.rx.bad":"{b} సమతుల్యం కావు, కాబట్టి ఇది <b>నిషిద్ధం</b>: ఇది ఎప్పుడూ కనిపించదు.","sw.rx.bad1":"{b} సమతుల్యం కాదు, కాబట్టి ఇది <b>నిషిద్ధం</b>: ఇది ఎప్పుడూ కనిపించదు.","sw.rx.try":"ప్రయత్నించండి: వేరే చర్య ఎంచుకుని ఏ సంఖ్యలు సమతుల్యమో చూడండి.",
  "name":"కణ భౌతిక శాస్త్రం: క్వార్క్‌లు, లెప్టాన్‌లు, ప్రతిపదార్థం, నాలుగు అన్యోన్య చర్యలు",
  "fsub":"జంట ఉత్పత్తికి E ≥ 2mₑc² = 1.022 మెగా eV; వినాశనం: e⁻ + e⁺ → 2γ (నిశ్చలంలో ఒక్కొక్కటి 0.511 మెగా eV); λ = hc ÷ E; ఆవేశం Q, బేరియాన్ సంఖ్య B, లెప్టాన్ సంఖ్య L ఎప్పుడూ నిత్యం; వింతదనం S బలమైన, విద్యుదయస్కాంత చర్యల్లో మాత్రమే",
  "idea":"ప్రతిదీ క్వార్క్‌లు (అప్, డౌన్, స్ట్రేంజ్…), లెప్టాన్‌లు (ఎలక్ట్రాన్, న్యూట్రినో…) తో తయారైంది; వాటిని నాలుగు అన్యోన్య చర్యలు కలుపుతాయి: బలమైన, విద్యుదయస్కాంత, బలహీన, గురుత్వ. ప్రతి కణానికి వ్యతిరేక ఆవేశం గల ప్రతికణం ఉంటుంది. శక్తి కణ–ప్రతికణ జంటగా మారగలదు, జంట ఫోటాన్‌లుగా అదృశ్యం కాగలదు. ఫైన్‌మన్ పటాలు అన్యోన్య చర్యను కణాల (ఫోటాన్, W, Z, గ్లూఆన్) మార్పిడిగా చూపుతాయి.",
  "p.md":"ఏమి చూపాలి","p.E":"శక్తి E (మెగా eV)","p.f":"Q లో ఎలక్ట్రాన్ వాటా","p.h":"హేడ్రాన్","p.rx":"చర్య",
  "ex.pet":"🏥 పెట్ స్కానర్: పాజిట్రాన్ వినాశనం","ex.chamber":"☁️ మేఘ గది: జంట ఉత్పత్తి","ex.lhc":"🔬 కణ ఢీకొట్టే యంత్రం: హేడ్రాన్‌లలో క్వార్క్‌లు","ex.banana":"🍌 అరటిపండ్లు: బీటా క్షయం, ప్రతిన్యూట్రినో","ex.kaon":"🌌 కాస్మిక్ కిరణ కేయాన్లు: నిత్యత్వ నియమాలు",
  "mode.pair":"జంట ఉత్పత్తి","mode.ann":"వినాశనం","mode.qrk":"హేడ్రాన్‌లలో క్వార్క్‌లు","mode.beta":"బీటా క్షయం","mode.rxn":"నిత్యత్వం, ఫైన్‌మన్ పటం",
  "u.mev":"మెగా eV",
  "v.Eg0":"ఫోటాన్ శక్తి","v.th":"ప్రారంభ విలువ 2mₑc²","v.K":"ఒక్కో కణం గతిజ శక్తి","v.Kp":"పాజిట్రాన్ గతిజ శక్తి","v.Eg":"ఒక్కో ఫోటాన్ శక్తి","v.lam":"ఫోటాన్ తరంగదైర్ఘ్యం","v.fr":"ఫోటాన్ పౌనఃపున్యం",
  "v.q":"క్వార్క్ కూర్పు","v.kind":"రకం","v.Q":"క్షయ శక్తి Q","v.Ke":"ఎలక్ట్రాన్ శక్తి","v.Ev":"ప్రతిన్యూట్రినో శక్తి","v.int":"అన్యోన్య చర్య","v.x":"మార్పిడి కణం",
  "k.b":"బేరియాన్ (3 క్వార్క్‌లు)","k.m":"మీసాన్ (క్వార్క్ + ప్రతిక్వార్క్)",
  "int.strong":"బలమైన","int.em":"విద్యుదయస్కాంత","int.weak":"బలహీన","int.no":"నిషిద్ధం",
  "a.nopair":"జంట లేదు: ప్రారంభ విలువ కంటే తక్కువ",
  "pair1":"{E} మెగా eV ఫోటాన్ కేంద్రకం దగ్గరగా వెళుతుంది. ఎలక్ట్రాన్, పాజిట్రాన్ తయారీకి 2 × 0.511 = 1.022 మెగా eV కావాలి; మిగిలినది గతిజ శక్తి, ఒక్కొక్కటికి {K} మెగా eV.",
  "pair1b":"{E} మెగా eV ఫోటాన్‌లో ఎలక్ట్రాన్, పాజిట్రాన్ నిశ్చల శక్తి 1.022 మెగా eV కంటే తక్కువ ఉంది, కాబట్టి జంట ఏర్పడదు.",
  "pair2":"ద్రవ్యవేగాన్ని తీసుకోవడానికి కేంద్రకం అవసరం. అయస్కాంత క్షేత్రంలో రెండు మార్గాలు వ్యతిరేక దిశల్లో వంగుతాయి: ఒకే ద్రవ్యరాశి, వ్యతిరేక ఆవేశం.",
  "ann1":"{E} మెగా eV గతిజ శక్తి గల పాజిట్రాన్ ఎలక్ట్రాన్‌ను కలుస్తుంది. రెండూ సుమారు {Eg} మెగా eV ఉన్న రెండు గామా ఫోటాన్‌లుగా అదృశ్యమవుతాయి, λ = {lam} pm.",
  "ann2":"ఫోటాన్‌లు వ్యతిరేక దిశల్లో వెళతాయి, కాబట్టి ద్రవ్యవేగం నిత్యం. ముందు ఆవేశం −1 + 1 = 0, తర్వాత 0.",
  "qrk1":"{h} = {q}: ఆవేశాల మొత్తం Q = {Q} e, బేరియాన్ సంఖ్య B = {B}, వింతదనం S = {S}. ఇది {kind}.",
  "qrk2":"క్వార్క్‌లు ఒంటరిగా ఎప్పుడూ కనిపించవు: లాగితే బలమైన బలం (గ్లూఆన్‌లు) పెరుగుతుంది. స్ట్రేంజ్ క్వార్క్ S = −1, ప్రతి-స్ట్రేంజ్ క్వార్క్ S = +1.",
  "beta1":"బీటా క్షయంలో న్యూట్రాన్ ప్రోటాన్ అవుతుంది: n → p + e⁻ + ν̄ₑ. ఇక్కడ Q = {E} మెగా eV పంచుకోబడుతుంది: ఎలక్ట్రాన్ {Ke} మెగా eV ({f} %), ప్రతిన్యూట్రినో {Ev} మెగా eV.",
  "beta2":"ఎలక్ట్రాన్‌లు 0 నుండి Q వరకు ఏ శక్తితోనైనా వస్తాయి, ఒకే విలువతో కాదు. తప్పిపోయిన శక్తిని పౌలీ ఒక కనిపించని తటస్థ కణంతో వివరించాడు: న్యూట్రినో.",
  "rxn1":"{r}: Q, B, L అన్నీ నిత్యం, కాబట్టి ఇది అనుమతించబడింది, {int} అన్యోన్య చర్య ద్వారా (మార్పిడి: {x}).",
  "rxn1b":"{r}: {bad} నిత్యం కాదు, కాబట్టి ఈ చర్య నిషిద్ధం: ఇది ఎప్పుడూ కనిపించదు.",
  "rxn2":"వింతదనం బలమైన, విద్యుదయస్కాంత చర్యల్లో నిత్యం, కానీ బలహీన చర్యల్లో 1 మారవచ్చు; అందుకే వింత కణాల క్షయం నెమ్మదిగా ఉంటుంది.",
  "ask.pair":"అడగండి: 1 మెగా eV ఫోటాన్ ఎంతసేపు వేచినా ఎలక్ట్రాన్–పాజిట్రాన్ జంటను ఎందుకు తయారు చేయలేదు?",
  "ask.ann":"అడగండి: వినాశనం ఒక్క ఫోటాన్ కాకుండా రెండు ఫోటాన్‌లను ఎందుకు ఇవ్వాలి?",
  "ask.qrk":"అడగండి: మూడు క్వార్క్‌లకు +3 e ఆవేశం ఉండగలదా? ఏ కలయిక?",
  "ask.beta":"అడగండి: రెండు కణాలు మాత్రమే వస్తే, ఎలక్ట్రాన్ శక్తి వర్ణపటం ఎలా ఉంటుంది?",
  "ask.rxn":"అడగండి: ప్రోటాన్ పాజిట్రాన్, పయాన్‌గా క్షయం కాకుండా ఏ నిత్యత్వ నియమం ఆపుతుంది?",
  "x.pet":"పెట్ స్కాన్‌లో ట్రేసర్ శరీరంలో పాజిట్రాన్‌లను విడుదల చేస్తుంది; ప్రతి వినాశనం 0.511 మెగా eV ఫోటాన్‌లను రెండింటిని వ్యతిరేక దిశల్లో పంపుతుంది, సంసూచకాల వలయం అవి ఎక్కడ మొదలయ్యాయో కనుగొంటుంది.",
  "x.chamber":"మేఘ గది లేదా బుడగ గదిలో గామా కిరణం మార్గం కనిపించదు, తర్వాత ఒక బిందువు నుండి రెండు మార్గాలు మొదలై వ్యతిరేకంగా వంగుతాయి: జంట ఉత్పత్తి.",
  "x.lhc":"సెర్న్ వంటి ఢీకొట్టే యంత్రాలు ప్రోటాన్‌లను ఢీకొట్టి క్వార్క్‌లను అధ్యయనం చేస్తాయి. వందల హేడ్రాన్‌లు తెలుసు: అన్నీ మూడు క్వార్క్‌లు (బేరియాన్) లేదా క్వార్క్, ప్రతిక్వార్క్ (మీసాన్).",
  "x.banana":"అరటిపండ్లలో పొటాషియం ఉంటుంది, అందులో సుమారు 0.012 % పొటాషియం-40, ఇది బీటా క్షయం చెందుతుంది. ప్రతిన్యూట్రినోలు భూమిని దాదాపు తాకకుండా దాటిపోతాయి.",
  "x.kaon":"కేయాన్లు, లాంబ్డాలు 1947లో కాస్మిక్ కిరణాల్లో కనిపించాయి: ఎప్పుడూ జంటలుగా పుట్టాయి కానీ నెమ్మదిగా క్షయం చెందాయి. వింతదనం రెండింటినీ వివరించింది.",
  "sm":"ప్రామాణిక నమూనా: 6 క్వార్క్‌లు, 6 లెప్టాన్‌లు, మార్పిడి బోసాన్‌లు (ఫోటాన్, W, Z, గ్లూఆన్), హిగ్స్ బోసాన్. కణాల మధ్య గురుత్వం చాలా బలహీనం.",
  "q1pair":"బోర్డుపై: {E} మెగా eV గామా ఫోటాన్ కేంద్రకం దగ్గరగా వెళుతుంది. ఇది ఎలక్ట్రాన్–పాజిట్రాన్ జంటను తయారు చేయగలదా? అయితే ఒక్కొక్కటికి గతిజ శక్తి ఎంత?",
  "q1ann":"బోర్డుపై: {E} మెగా eV గతిజ శక్తి గల పాజిట్రాన్ నిశ్చల ఎలక్ట్రాన్‌తో వినాశనం చెందుతుంది. రెండు ఫోటాన్‌లలో ఒక్కొక్కదాని శక్తి, తరంగదైర్ఘ్యం కనుగొనండి (సమానంగా తీసుకోండి).",
  "q1qrk":"బోర్డుపై: {h} క్వార్క్ కూర్పు {q}. దాని ఆవేశం, బేరియాన్ సంఖ్య, వింతదనం కనుగొనండి.",
  "q1beta":"బోర్డుపై: ఒక బీటా క్షయం Q = {Q} మెగా eV విడుదల చేస్తుంది. ఎలక్ట్రాన్‌కు {K} మెగా eV ఉంది. ప్రతిన్యూట్రినో ఎంత శక్తి తీసుకెళుతుంది?",
  "q1rxn":"బోర్డుపై: {r} చర్య అనుమతించబడిందా? అయితే ఏ అన్యోన్య చర్య ద్వారా?",
  "q2":"{E} మెగా eV గామా ఫోటాన్ ఎలక్ట్రాన్–పాజిట్రాన్ జంటను తయారు చేస్తుంది. శక్తి సమానంగా పంచుకుంటే ఒక్కొక్కదాని గతిజ శక్తి కనుగొనండి.",
  "q3.e":"నిశ్చలంగా ఉన్న ఎలక్ట్రాన్, పాజిట్రాన్ రెండు ఫోటాన్‌లుగా వినాశనం చెందుతాయి. ఒక్కో ఫోటాన్ తరంగదైర్ఘ్యం కనుగొనండి. (mₑc² = 0.511 మెగా eV, hc = 1.24 pm·మెగా eV)",
  "q3.μ":"నిశ్చలంగా ఉన్న మ్యూయాన్, ప్రతిమ్యూయాన్ రెండు ఫోటాన్‌లుగా వినాశనం చెందుతాయి. ఒక్కో ఫోటాన్ తరంగదైర్ఘ్యం కనుగొనండి. (m_μc² = 105.7 మెగా eV, hc = 1.24 pm·మెగా eV)",
  "q3.p":"నిశ్చలంగా ఉన్న ప్రోటాన్, ప్రతిప్రోటాన్ రెండు ఫోటాన్‌లుగా వినాశనం చెందుతాయి. ఒక్కో ఫోటాన్ తరంగదైర్ఘ్యం కనుగొనండి. (mₚc² = 938.3 మెగా eV, hc = 1.24 pm·మెగా eV)",
  "q4":"ఒక హేడ్రాన్ క్వార్క్ కూర్పు {q}. దాని ఆవేశం, వింతదనం కనుగొని దాని పేరు చెప్పండి.",
  "q5":"ఆవేశం, బేరియాన్ సంఖ్య, లెప్టాన్ సంఖ్య నిత్యత్వంతో {r} జరగగలదో లేదో నిర్ణయించండి.",
  "q6":"ఒక కేంద్రకం Q = {Q} మెగా eV తో బీటా క్షయం చెందుతుంది. ఎలక్ట్రాన్ {K} మెగా eV తో గుర్తించబడింది. ప్రతిన్యూట్రినో ఎంత శక్తి తీసుకెళుతుంది?",
  "s.ok":"Q, B, L అన్నీ నిత్యం → అనుమతి ({int})","s.bad":"{bad} నిత్యం కాదు → నిషిద్ధం",
  "c.nuc":"కేంద్రకం","c.back":"ఫోటాన్‌లు వ్యతిరేక దిశల్లో","c.anti":"ప్రతిక్వార్క్: వ్యతిరేక ఆవేశం","c.spec":"ఎలక్ట్రాన్ శక్తి వర్ణపటం","c.time":"కాలం",
  "c.spair":"శక్తి → పదార్థం: ఫోటాన్ ఎలక్ట్రాన్, పాజిట్రాన్ అవుతుంది","c.sann":"పదార్థం → శక్తి: e⁻ + e⁺ → రెండు గామా ఫోటాన్‌లు","c.sqrk":"బేరియాన్: 3 క్వార్క్‌లు · మీసాన్: క్వార్క్ + ప్రతిక్వార్క్","c.sbeta":"Q పంచుకోబడుతుంది, ఎలక్ట్రాన్ శక్తి మారుతుంది: న్యూట్రినోకు సాక్ష్యం","c.srxn":"Q, B, L సమతుల్యం; S బలహీన చర్యల్లోనే మారుతుంది"
 },
 ta:{
   "sw.pa.q":"{E} {u} (மெகா எலக்ட்ரான் வோல்ட்: சிறு துகள்களுக்கான ஆற்றல் அலகு) ஆற்றலுள்ள ஒரு காமா கதிர் (உயர் ஆற்றல் ஒளிப் பொட்டலம், ஒரு ஃபோட்டான்) ஒரு அணுக்கருவின் அருகே செல்கிறது.","sw.pa.q2":"{E} {u} (மெகா எலக்ட்ரான் வோல்ட்: சிறு துகள்களுக்கான ஆற்றல் அலகு) ஆற்றலுள்ள ஒரு காமா கதிர் (உயர் ஆற்றல் ஒளிப் பொட்டலம், ஒரு ஃபோட்டான்) ஒரு முகில் அறையினுள் ஒரு அணுக்கருவின் அருகே செல்கிறது.","sw.pa.idea":"ஆற்றல் பருப்பொருளாக மாறலாம். ஒரு ஃபோட்டான் ஒரு <b>எலக்ட்ரான்</b> மற்றும் அதன் <b>எதிர்த்துகள்</b> பாசிட்ரானாக மாறலாம்: அதே நிறை, எதிர் மின்னூட்டம். ஒவ்வொன்றையும் உருவாக்க 0.511 {u} தேவை, எனவே ஓர் இணைக்கு 2 × 0.511 = <b>1.022 {u}</b>.","sw.pa.yes":"மீதி: {E} − 1.022 {e} {k2} {u}, சமமாகப் பகிர்ந்தால்: ஒவ்வொன்றுக்கும் <b>{k} {u}</b> இயக்க ஆற்றல். காந்தப் புலத்தில் அவற்றின் தடங்கள் எதிர் திசைகளில் வளைகின்றன.","sw.pa.no":"{E} {u} என்பது 1.022 {u} என்பதைவிடக் குறைவு, எனவே எவ்வளவு நேரம் காத்திருந்தாலும் <b>இணை உருவாகாது</b>.","sw.pa.try1":"செய்து பாருங்கள்: ஆற்றல் E-ஐ 1.022-க்குக் கீழே குறைத்து, இணை மறைவதைப் பாருங்கள்.","sw.pa.try2":"செய்து பாருங்கள்: ஆற்றல் E-ஐ 1.022-க்கு மேலே உயர்த்தி, எலக்ட்ரான்–பாசிட்ரான் இணை தோன்றுவதைப் பாருங்கள்.","sw.an.q":"{E} {u} (மெகா எலக்ட்ரான் வோல்ட்: சிறு துகள்களுக்கான ஆற்றல் அலகு) இயக்க ஆற்றலுள்ள ஒரு பாசிட்ரான் (எதிர்ப்பொருள் எலக்ட்ரான்) ஒரு எலக்ட்ரானைச் சந்திக்கிறது.","sw.an.q2":"மருத்துவமனை பிஇடி வருடியில் {E} {u} (மெகா எலக்ட்ரான் வோல்ட்: சிறு துகள்களுக்கான ஆற்றல் அலகு) இயக்க ஆற்றலுள்ள ஒரு பாசிட்ரான் (எதிர்ப்பொருள் எலக்ட்ரான்) ஒரு எலக்ட்ரானைச் சந்திக்கிறது.","sw.an.idea":"பருப்பொருளும் எதிர்ப்பொருளும் <b>இணை அழிவு</b> அடைகின்றன: இரண்டும் மறைந்து, அவற்றின் ஆற்றல் எதிரெதிராகப் பறக்கும் இரண்டு காமா ஃபோட்டான்களாக வெளிவருகிறது.","sw.an.calc":"மொத்த ஆற்றல்: 2 × 0.511 + {E} = {t} {u}, எனவே ஒவ்வொரு ஃபோட்டானுக்கும் {t} ÷ 2 {e1} <b>{g} {u}</b>. அதன் அலைநீளம் 1.24 ÷ {g} {e2} {l} pm (பைக்கோமீட்டர்: மீட்டரின் பத்து லட்சத்தில் ஒரு பங்கின் பத்து லட்சத்தில் ஒரு பங்கு).","sw.an.safe":"உணரிகள் இரண்டு ஃபோட்டான்களையும் பிடித்து அவை எங்கிருந்து தொடங்கின என்று கண்டறிகின்றன. பிஇடி சுவடறிவான்கள் கதிரியக்கமுள்ளவை, எனவே பயிற்சி பெற்ற பணியாளர்கள் மட்டுமே கையாளுவர்.","sw.an.try":"செய்து பாருங்கள்: ஆற்றல் E-ஐ உயர்த்தி, ஒவ்வொரு ஃபோட்டானின் ஆற்றலும் வளர்வதைப் பாருங்கள்.","sw.nm.p":"புரோட்டான்","sw.nm.n":"நியூட்ரான்","sw.nm.pip":"நேர் பையான்","sw.nm.pim":"எதிர் பையான்","sw.nm.kp":"நேர் கேயான்","sw.nm.k0":"நடுநிலை கேயான்","sw.nm.lam":"லாம்டா","sw.nm.sig":"சிக்மா","sw.nm.om":"ஒமேகா-எதிர்","sw.qk.q":"இயற்பியலாளர்கள் {nm} ({h}) எதனால் ஆனது என்று அறிய அதை ஆராய்கிறார்கள்.","sw.qk.q2":"ஒரு துகள் மோதுவி {nm} ({h}) எதனால் ஆனது என்று அறிய அதை ஆராய்கிறது.","sw.qk.idea":"புரோட்டான்கள், நியூட்ரான்கள், அவற்றின் உறவினர்கள் (<b>ஹேட்ரான்கள்</b>) <b>குவார்க்குகளால்</b> ஆனவை: அப் (மின்னூட்டம் +2/3), டவுன் (−1/3), ஸ்ட்ரேஞ்ச் (−1/3, விநோதம் −1). எதிர்க்குவார்க்குக்கு (கோடு உள்ளது) எதிர் மதிப்புகள்.","sw.qk.sum":"{h} = {qs}. மின்னூட்டங்களைக் கூட்டுங்கள்: {t}.","sw.qk.n3":"குவார்க்குகள் {n}, எனவே இது ஒரு <b>{k}</b>, பேரியான் எண் {B}, விநோதம் {s}.","sw.qk.n2":"குவார்க்குகள் {n} (குவார்க் + எதிர்க்குவார்க்), எனவே இது ஒரு <b>{k}</b>, பேரியான் எண் {B}, விநோதம் {s}.","sw.qk.try":"செய்து பாருங்கள்: வேறொரு ஹேட்ரானைத் தேர்ந்தெடுத்து அதன் குவார்க் மின்னூட்டங்களைக் கூட்டுங்கள்.","sw.be.q":"ஒரு அணுக்கருவில் ஒரு நியூட்ரான் புரோட்டானாக மாறி ஒரு எலக்ட்ரானையும் ஒரு எதிர்நியூட்ரினோவையும் வெளியிடுகிறது; பகிர {E} {u} (மெகா எலக்ட்ரான் வோல்ட்: சிறு துகள்களுக்கான ஆற்றல் அலகு) உள்ளது.","sw.be.q2":"வாழைப்பழங்களில் சிறிது கதிரியக்கப் பொட்டாசியம்-40 உள்ளது. ஒரு அணுக்கருவில் ஒரு நியூட்ரான் புரோட்டானாக மாறி ஒரு எலக்ட்ரானையும் ஒரு எதிர்நியூட்ரினோவையும் வெளியிடுகிறது; பகிர {E} {u} (மெகா எலக்ட்ரான் வோல்ட்: சிறு துகள்களுக்கான ஆற்றல் அலகு) உள்ளது.","sw.be.idea":"<b>பீட்டா சிதைவில்</b> n → p + e⁻ + எதிர்நியூட்ரினோ. எதிர்நியூட்ரினோ ஒரு சிறிய, நடுநிலையான \"ஆவி\" துகள். ஆற்றல் அதற்கும் எலக்ட்ரானுக்கும் எந்த விகிதத்திலும் பகிரப்படலாம்.","sw.be.zero":"0 {u} இல் பகிர ஆற்றல் இல்லை, எனவே இந்தச் சிதைவு நடக்க முடியாது.","sw.be.try0":"செய்து பாருங்கள்: ஆற்றல் E-ஐ உயர்த்தி, நிறமாலையில் எலக்ட்ரானின் பங்கு தோன்றுவதைப் பாருங்கள்.","sw.be.split":"எலக்ட்ரானுக்கு {f}%: {E} இல் {f}% = <b>{ke} {u}</b>; எதிர்நியூட்ரினோவுக்கு {E} − {ke} {e} {ev} {u}.","sw.be.spread":"எனவே எலக்ட்ரான்கள் 0 முதல் {E} {u} வரை எல்லா ஆற்றல்களிலும் வெளிவருகின்றன. அந்தப் பரவலே நியூட்ரினோவுக்கு வழிகாட்டிய துப்பு.","sw.be.banana":"வாழைப்பழத்தின் கதிரியக்கம் மிகச் சிறியது, தீங்கற்றது.","sw.be.try":"செய்து பாருங்கள்: எலக்ட்ரானின் பங்கை நகர்த்தி, புள்ளி ஆற்றல் நிறமாலை வழியே நகர்வதைப் பாருங்கள்.","sw.rx.q":"இந்த வினையைப் பாருங்கள்: <b>{rn}</b>.","sw.rx.q2":"காற்றைத் தாக்கும் அண்டக் கதிர்கள் இது போன்ற வினைகளைத் தொடங்குகின்றன: <b>{rn}</b>.","sw.rx.idea":"ஒவ்வொரு வினையிலும் <b>மின்னூட்டம்</b> (Q), <b>பேரியான் எண்</b> (B: ஒவ்வொரு புரோட்டான் போன்ற துகளுக்கும் +1), <b>லெப்டான் எண்</b> (L: ஒவ்வொரு எலக்ட்ரான் போன்ற துகளுக்கும் +1) முன்பும் பின்பும் சமமாக இருக்க வேண்டும். விநோதம் (S) வலிமை குறை வினைகளில் மட்டுமே மாறலாம்.","sw.rx.rows":"முன்: {b}. பின்: {a}.","sw.car.g":"குளுவான்கள், அல்லது புரோட்டான்கள், நியூட்ரான்களுக்கு இடையே பையான்கள்","sw.car.w":"W, Z துகள்கள்","sw.car.y":"ஃபோட்டான்கள்","sw.rx.ok":"Q, B, L அனைத்தும் சமநிலையில் உள்ளன, எனவே இது <b>அனுமதிக்கப்பட்டது</b>, {i} இடைவினையால் (கடத்திகள்: {c}).","sw.and":"மற்றும்","sw.rx.bad":"{b} சமநிலையில் இல்லை, எனவே இது <b>தடைசெய்யப்பட்டது</b>: இது ஒருபோதும் காணப்படுவதில்லை.","sw.rx.bad1":"{b} சமநிலையில் இல்லை, எனவே இது <b>தடைசெய்யப்பட்டது</b>: இது ஒருபோதும் காணப்படுவதில்லை.","sw.rx.try":"செய்து பாருங்கள்: வேறொரு வினையைத் தேர்ந்தெடுத்து எந்த எண்கள் சமநிலையில் உள்ளன என்று சோதியுங்கள்.",
  "name":"துகள் இயற்பியல்: குவார்க்குகள், லெப்டான்கள், எதிர்ப்பொருள், நான்கு இடைவினைகள்",
  "fsub":"இணை உருவாக்கத்துக்கு E ≥ 2mₑc² = 1.022 மெகா eV; இணை அழிவு: e⁻ + e⁺ → 2γ (ஓய்வில் ஒவ்வொன்றும் 0.511 மெகா eV); λ = hc ÷ E; மின்னூட்டம் Q, பேரியான் எண் B, லெப்டான் எண் L எப்போதும் மாறாதவை; விந்தைத்தன்மை S வலிய, மின்காந்த இடைவினைகளில் மட்டும்",
  "idea":"எல்லாமே குவார்க்குகள் (மேல், கீழ், விந்தை…) மற்றும் லெப்டான்களால் (எலக்ட்ரான், நியூட்ரினோ…) ஆனவை; நான்கு இடைவினைகள் அவற்றை இணைக்கின்றன: வலிய, மின்காந்த, வலிமை குறை, ஈர்ப்பு. ஒவ்வொரு துகளுக்கும் எதிர் மின்னூட்டம் கொண்ட எதிர்த்துகள் உண்டு. ஆற்றல் துகள்–எதிர்த்துகள் இணையாக மாறலாம்; இணை ஃபோட்டான்களாக மறையலாம். ஃபெய்ன்மன் வரைபடங்கள் இடைவினையைத் துகள்களின் (ஃபோட்டான், W, Z, குளுவான்) பரிமாற்றமாகக் காட்டுகின்றன.",
  "p.md":"எதைக் காட்ட","p.E":"ஆற்றல் E (மெகா eV)","p.f":"Q இல் எலக்ட்ரானின் பங்கு","p.h":"ஹேட்ரான்","p.rx":"வினை",
  "ex.pet":"🏥 பெட் வருடி: பாசிட்ரான் இணை அழிவு","ex.chamber":"☁️ முகில் அறை: இணை உருவாக்கம்","ex.lhc":"🔬 துகள் மோதுவி: ஹேட்ரான்களில் குவார்க்குகள்","ex.banana":"🍌 வாழைப்பழம்: பீட்டா சிதைவும் எதிர் நியூட்ரினோவும்","ex.kaon":"🌌 அண்டக்கதிர் கேயான்கள்: அழியா விதிகள்",
  "mode.pair":"இணை உருவாக்கம்","mode.ann":"இணை அழிவு","mode.qrk":"ஹேட்ரான்களில் குவார்க்குகள்","mode.beta":"பீட்டா சிதைவு","mode.rxn":"அழியா விதிகளும் ஃபெய்ன்மன் வரைபடமும்",
  "u.mev":"மெகா eV",
  "v.Eg0":"ஃபோட்டான் ஆற்றல்","v.th":"வாயில் மதிப்பு 2mₑc²","v.K":"ஒவ்வொரு துகளின் இயக்க ஆற்றல்","v.Kp":"பாசிட்ரான் இயக்க ஆற்றல்","v.Eg":"ஒவ்வொரு ஃபோட்டானின் ஆற்றல்","v.lam":"ஃபோட்டான் அலைநீளம்","v.fr":"ஃபோட்டான் அதிர்வெண்",
  "v.q":"குவார்க் அமைப்பு","v.kind":"வகை","v.Q":"சிதைவு ஆற்றல் Q","v.Ke":"எலக்ட்ரான் ஆற்றல்","v.Ev":"எதிர் நியூட்ரினோ ஆற்றல்","v.int":"இடைவினை","v.x":"பரிமாற்றத் துகள்",
  "k.b":"பேரியான் (3 குவார்க்குகள்)","k.m":"மீசான் (குவார்க் + எதிர்க்குவார்க்)",
  "int.strong":"வலிய","int.em":"மின்காந்த","int.weak":"வலிமை குறை","int.no":"தடைசெய்யப்பட்டது",
  "a.nopair":"இணை இல்லை: வாயில் மதிப்புக்குக் கீழ்",
  "pair1":"{E} மெகா eV ஃபோட்டான் அணுக்கருவின் அருகே செல்கிறது. எலக்ட்ரானும் பாசிட்ரானும் உருவாக 2 × 0.511 = 1.022 மெகா eV தேவை; மீதி இயக்க ஆற்றல், ஒவ்வொன்றுக்கும் {K} மெகா eV.",
  "pair1b":"{E} மெகா eV ஃபோட்டானில் எலக்ட்ரான் + பாசிட்ரானின் ஓய்வு ஆற்றலான 1.022 மெகா eV ஐ விடக் குறைவு; எனவே இணை உருவாகாது.",
  "pair2":"உந்தத்தை ஏற்க அணுக்கரு தேவை. காந்தப் புலத்தில் இரண்டு தடங்களும் எதிர்த் திசைகளில் வளைகின்றன: ஒரே நிறை, எதிர் மின்னூட்டம்.",
  "ann1":"{E} மெகா eV இயக்க ஆற்றல் கொண்ட பாசிட்ரான் ஒரு எலக்ட்ரானைச் சந்திக்கிறது. இரண்டும் சுமார் {Eg} மெகா eV கொண்ட இரண்டு காமா ஃபோட்டான்களாக மறைகின்றன, λ = {lam} pm.",
  "ann2":"ஃபோட்டான்கள் எதிர்த் திசைகளில் செல்கின்றன; எனவே உந்தம் மாறாது. முன் மின்னூட்டம் −1 + 1 = 0, பின் 0.",
  "qrk1":"{h} = {q}: மின்னூட்டங்களின் கூடுதல் Q = {Q} e, பேரியான் எண் B = {B}, விந்தைத்தன்மை S = {S}. இது ஒரு {kind}.",
  "qrk2":"குவார்க்குகள் தனியாகத் தென்படுவதில்லை: பிரிக்கும்போது வலிய விசை (குளுவான்கள்) கூடுகிறது. விந்தைக் குவார்க்கின் S = −1, எதிர் விந்தைக் குவார்க்கின் S = +1.",
  "beta1":"பீட்டா சிதைவில் நியூட்ரான் புரோட்டானாகிறது: n → p + e⁻ + ν̄ₑ. இங்கு Q = {E} மெகா eV பகிரப்படுகிறது: எலக்ட்ரான் {Ke} மெகா eV ({f} %), எதிர் நியூட்ரினோ {Ev} மெகா eV.",
  "beta2":"எலக்ட்ரான்கள் 0 முதல் Q வரை எந்த ஆற்றலுடனும் வெளிவருகின்றன, ஒரே மதிப்புடன் அல்ல. காணாமல் போன ஆற்றலைப் பவுலி ஒரு காணாத நடுநிலைத் துகளால் விளக்கினார்: நியூட்ரினோ.",
  "rxn1":"{r}: Q, B, L அனைத்தும் மாறாதவை; எனவே இது அனுமதிக்கப்பட்டது, {int} இடைவினையால் (பரிமாற்றம்: {x}).",
  "rxn1b":"{r}: {bad} மாறாமல் இல்லை; எனவே இந்த வினை தடைசெய்யப்பட்டது: இது ஒருபோதும் காணப்படுவதில்லை.",
  "rxn2":"விந்தைத்தன்மை வலிய, மின்காந்த இடைவினைகளில் மாறாது, ஆனால் வலிமை குறை இடைவினையில் 1 மாறலாம்; அதனால்தான் விந்தைத் துகள்கள் மெதுவாகச் சிதைகின்றன.",
  "ask.pair":"கேளுங்கள்: எவ்வளவு நேரம் காத்திருந்தாலும் 1 மெகா eV ஃபோட்டான் ஏன் எலக்ட்ரான்–பாசிட்ரான் இணையை உருவாக்க முடியாது?",
  "ask.ann":"கேளுங்கள்: இணை அழிவில் ஏன் ஒன்றல்ல, இரண்டு ஃபோட்டான்கள் வர வேண்டும்?",
  "ask.qrk":"கேளுங்கள்: மூன்று குவார்க்குகளுக்கு +3 e மின்னூட்டம் இருக்க முடியுமா? எந்தச் சேர்க்கை?",
  "ask.beta":"கேளுங்கள்: இரண்டு துகள்கள் மட்டுமே வெளிவந்தால், எலக்ட்ரான் ஆற்றல் நிறமாலை எப்படி இருக்கும்?",
  "ask.rxn":"கேளுங்கள்: புரோட்டான் பாசிட்ரானாகவும் பையானாகவும் சிதைவதை எந்த அழியா விதி தடுக்கிறது?",
  "x.pet":"பெட் வருடலில் ஒரு சுவடறி பொருள் உடலில் பாசிட்ரான்களை வெளியிடுகிறது; ஒவ்வொரு இணை அழிவும் 0.511 மெகா eV ஃபோட்டான்கள் இரண்டை எதிர்த் திசைகளில் அனுப்புகிறது; உணரிகளின் வளையம் அவை தொடங்கிய இடத்தைக் கண்டறிகிறது.",
  "x.chamber":"முகில் அறை அல்லது குமிழி அறையில் காமா கதிர் தடம் விடாது; பின் திடீரென ஒரு புள்ளியிலிருந்து இரண்டு தடங்கள் தொடங்கி எதிர்த் திசைகளில் வளைகின்றன: இணை உருவாக்கம்.",
  "x.lhc":"செர்ன் போன்ற மோதுவிகள் புரோட்டான்களை மோதவைத்துக் குவார்க்குகளை ஆய்வு செய்கின்றன. நூற்றுக்கணக்கான ஹேட்ரான்கள் அறியப்பட்டவை: எல்லாமே மூன்று குவார்க்குகள் (பேரியான்) அல்லது குவார்க் + எதிர்க்குவார்க் (மீசான்).",
  "x.banana":"வாழைப்பழத்தில் பொட்டாசியம் உள்ளது; அதில் சுமார் 0.012 % பொட்டாசியம்-40, இது பீட்டா சிதைவு அடைகிறது. எதிர் நியூட்ரினோக்கள் பூமியை ஏறக்குறையத் தொடாமலே கடக்கின்றன.",
  "x.kaon":"கேயான்களும் லாம்டாக்களும் 1947 இல் அண்டக்கதிர்களில் கண்டறியப்பட்டன: எப்போதும் இணையாக உருவாயின, ஆனால் மெதுவாகச் சிதைந்தன. விந்தைத்தன்மை இரண்டையும் விளக்கியது.",
  "sm":"திட்ட மாதிரி: 6 குவார்க்குகள், 6 லெப்டான்கள், பரிமாற்ற போசான்கள் (ஃபோட்டான், W, Z, குளுவான்), ஹிக்ஸ் போசான். துகள்களுக்கிடையே ஈர்ப்பு மிக மிக வலிமை குறைந்தது.",
  "q1pair":"பலகையில்: {E} மெகா eV காமா ஃபோட்டான் அணுக்கருவின் அருகே செல்கிறது. அது எலக்ட்ரான்–பாசிட்ரான் இணையை உருவாக்குமா? ஆம் எனில் ஒவ்வொன்றின் இயக்க ஆற்றல் என்ன?",
  "q1ann":"பலகையில்: {E} மெகா eV இயக்க ஆற்றல் கொண்ட பாசிட்ரான் ஓய்விலுள்ள எலக்ட்ரானுடன் இணை அழிவு அடைகிறது. இரண்டு ஃபோட்டான்களில் ஒவ்வொன்றின் ஆற்றலையும் அலைநீளத்தையும் காண்க (சமமாகக் கொள்க).",
  "q1qrk":"பலகையில்: {h} இன் குவார்க் அமைப்பு {q}. அதன் மின்னூட்டம், பேரியான் எண், விந்தைத்தன்மையைக் காண்க.",
  "q1beta":"பலகையில்: ஒரு பீட்டா சிதைவு Q = {Q} மெகா eV வெளியிடுகிறது. எலக்ட்ரானுக்கு {K} மெகா eV. எதிர் நியூட்ரினோ எவ்வளவு ஆற்றலைச் சுமக்கிறது?",
  "q1rxn":"பலகையில்: {r} வினை அனுமதிக்கப்பட்டதா? ஆம் எனில் எந்த இடைவினையால்?",
  "q2":"{E} மெகா eV காமா ஃபோட்டான் எலக்ட்ரான்–பாசிட்ரான் இணையை உருவாக்குகிறது. ஆற்றலைச் சமமாகப் பகிர்ந்தால் ஒவ்வொன்றின் இயக்க ஆற்றலைக் காண்க.",
  "q3.e":"ஓய்விலுள்ள எலக்ட்ரானும் பாசிட்ரானும் இரண்டு ஃபோட்டான்களாக அழிகின்றன. ஒவ்வொரு ஃபோட்டானின் அலைநீளத்தைக் காண்க. (mₑc² = 0.511 மெகா eV, hc = 1.24 pm·மெகா eV)",
  "q3.μ":"ஓய்விலுள்ள மியூவானும் எதிர் மியூவானும் இரண்டு ஃபோட்டான்களாக அழிகின்றன. ஒவ்வொரு ஃபோட்டானின் அலைநீளத்தைக் காண்க. (m_μc² = 105.7 மெகா eV, hc = 1.24 pm·மெகா eV)",
  "q3.p":"ஓய்விலுள்ள புரோட்டானும் எதிர்ப் புரோட்டானும் இரண்டு ஃபோட்டான்களாக அழிகின்றன. ஒவ்வொரு ஃபோட்டானின் அலைநீளத்தைக் காண்க. (mₚc² = 938.3 மெகா eV, hc = 1.24 pm·மெகா eV)",
  "q4":"ஒரு ஹேட்ரானின் குவார்க் அமைப்பு {q}. அதன் மின்னூட்டத்தையும் விந்தைத்தன்மையையும் கண்டு, அதன் பெயரைச் சொல்க.",
  "q5":"மின்னூட்டம், பேரியான் எண், லெப்டான் எண் மாறாமையைக் கொண்டு {r} நிகழுமா என முடிவு செய்க.",
  "q6":"ஓர் அணுக்கரு Q = {Q} மெகா eV உடன் பீட்டா சிதைவு அடைகிறது. எலக்ட்ரான் {K} மெகா eV உடன் கண்டறியப்படுகிறது. எதிர் நியூட்ரினோ எவ்வளவு ஆற்றலைச் சுமக்கிறது?",
  "s.ok":"Q, B, L அனைத்தும் மாறாதவை → அனுமதி ({int})","s.bad":"{bad} மாறுகிறது → தடை",
  "c.nuc":"அணுக்கரு","c.back":"ஃபோட்டான்கள் எதிர்த் திசைகளில்","c.anti":"எதிர்க்குவார்க்: எதிர் மின்னூட்டம்","c.spec":"எலக்ட்ரான் ஆற்றல் நிறமாலை","c.time":"நேரம்",
  "c.spair":"ஆற்றல் → பொருள்: ஃபோட்டான் எலக்ட்ரானும் பாசிட்ரானும் ஆகிறது","c.sann":"பொருள் → ஆற்றல்: e⁻ + e⁺ → இரண்டு காமா ஃபோட்டான்கள்","c.sqrk":"பேரியான்: 3 குவார்க்குகள் · மீசான்: குவார்க் + எதிர்க்குவார்க்","c.sbeta":"Q பகிரப்படுகிறது, எலக்ட்ரான் ஆற்றல் மாறுகிறது: நியூட்ரினோவுக்குச் சான்று","c.srxn":"Q, B, L சமநிலை; S வலிமை குறை இடைவினையில் மட்டும் மாறும்"
 },
 kn:{
   "sw.pa.q":"{E} {u} (ಮೆಗಾ ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್: ಸಣ್ಣ ಕಣಗಳ ಶಕ್ತಿಯ ಏಕಮಾನ) ಶಕ್ತಿಯ ಒಂದು ಗಾಮಾ ಕಿರಣ (ಹೆಚ್ಚು ಶಕ್ತಿಯ ಬೆಳಕಿನ ಪೊಟ್ಟಣ, ಒಂದು ಫೋಟಾನ್) ಒಂದು ಪರಮಾಣುವಿನ ನ್ಯೂಕ್ಲಿಯಸ್ ಹತ್ತಿರ ಹಾದುಹೋಗುತ್ತದೆ.","sw.pa.q2":"{E} {u} (ಮೆಗಾ ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್: ಸಣ್ಣ ಕಣಗಳ ಶಕ್ತಿಯ ಏಕಮಾನ) ಶಕ್ತಿಯ ಒಂದು ಗಾಮಾ ಕಿರಣ (ಹೆಚ್ಚು ಶಕ್ತಿಯ ಬೆಳಕಿನ ಪೊಟ್ಟಣ, ಒಂದು ಫೋಟಾನ್) ಮೋಡದ ಕೋಣೆಯೊಳಗೆ ಒಂದು ಪರಮಾಣುವಿನ ನ್ಯೂಕ್ಲಿಯಸ್ ಹತ್ತಿರ ಹಾದುಹೋಗುತ್ತದೆ.","sw.pa.idea":"ಶಕ್ತಿ ದ್ರವ್ಯವಾಗಿ ಬದಲಾಗಬಹುದು. ಒಂದು ಫೋಟಾನ್ ಒಂದು <b>ಎಲೆಕ್ಟ್ರಾನ್</b> ಮತ್ತು ಅದರ <b>ಪ್ರತಿಕಣ</b> ಪಾಸಿಟ್ರಾನ್ ಆಗಬಹುದು: ಅದೇ ದ್ರವ್ಯರಾಶಿ, ವಿರುದ್ಧ ಆವೇಶ. ಪ್ರತಿಯೊಂದನ್ನು ಮಾಡಲು 0.511 {u} ಬೇಕು, ಆದ್ದರಿಂದ ಒಂದು ಜೋಡಿಗೆ 2 × 0.511 = <b>1.022 {u}</b>.","sw.pa.yes":"ಉಳಿದದ್ದು: {E} − 1.022 {e} {k2} {u}, ಸಮವಾಗಿ ಹಂಚಿದರೆ: ಪ್ರತಿಯೊಂದಕ್ಕೆ <b>{k} {u}</b> ಚಲನ ಶಕ್ತಿ. ಕಾಂತ ಕ್ಷೇತ್ರದಲ್ಲಿ ಅವುಗಳ ಜಾಡುಗಳು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ಸುರುಳಿಯಾಗುತ್ತವೆ.","sw.pa.no":"{E} {u} ಎಂಬುದು 1.022 {u} ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಎಷ್ಟು ಹೊತ್ತು ಕಾದರೂ <b>ಜೋಡಿ ರೂಪುಗೊಳ್ಳುವುದಿಲ್ಲ</b>.","sw.pa.try1":"ಮಾಡಿ ನೋಡಿ: ಶಕ್ತಿ E ಅನ್ನು 1.022 ಕ್ಕಿಂತ ಕೆಳಗೆ ಇಳಿಸಿ, ಜೋಡಿ ಮಾಯವಾಗುವುದನ್ನು ನೋಡಿ.","sw.pa.try2":"ಮಾಡಿ ನೋಡಿ: ಶಕ್ತಿ E ಅನ್ನು 1.022 ಕ್ಕಿಂತ ಮೇಲೆ ಏರಿಸಿ, ಎಲೆಕ್ಟ್ರಾನ್–ಪಾಸಿಟ್ರಾನ್ ಜೋಡಿ ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.an.q":"{E} {u} (ಮೆಗಾ ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್: ಸಣ್ಣ ಕಣಗಳ ಶಕ್ತಿಯ ಏಕಮಾನ) ಚಲನ ಶಕ್ತಿಯ ಒಂದು ಪಾಸಿಟ್ರಾನ್ (ಪ್ರತಿದ್ರವ್ಯ ಎಲೆಕ್ಟ್ರಾನ್) ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಸಂಧಿಸುತ್ತದೆ.","sw.an.q2":"ಆಸ್ಪತ್ರೆಯ ಪಿಇಟಿ ಸ್ಕ್ಯಾನರ್‌ನಲ್ಲಿ {E} {u} (ಮೆಗಾ ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್: ಸಣ್ಣ ಕಣಗಳ ಶಕ್ತಿಯ ಏಕಮಾನ) ಚಲನ ಶಕ್ತಿಯ ಒಂದು ಪಾಸಿಟ್ರಾನ್ (ಪ್ರತಿದ್ರವ್ಯ ಎಲೆಕ್ಟ್ರಾನ್) ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಸಂಧಿಸುತ್ತದೆ.","sw.an.idea":"ದ್ರವ್ಯ ಮತ್ತು ಪ್ರತಿದ್ರವ್ಯ <b>ಪರಸ್ಪರ ನಾಶ</b> ಹೊಂದುತ್ತವೆ: ಎರಡೂ ಮಾಯವಾಗಿ, ಅವುಗಳ ಶಕ್ತಿ ಬೆನ್ನಿಗೆ ಬೆನ್ನು ಹಾರುವ ಎರಡು ಗಾಮಾ ಫೋಟಾನ್‌ಗಳಾಗಿ ಹೊರಬರುತ್ತದೆ.","sw.an.calc":"ಒಟ್ಟು ಶಕ್ತಿ: 2 × 0.511 + {E} = {t} {u}, ಆದ್ದರಿಂದ ಪ್ರತಿ ಫೋಟಾನ್‌ಗೆ {t} ÷ 2 {e1} <b>{g} {u}</b>. ಅದರ ತರಂಗದೂರ 1.24 ÷ {g} {e2} {l} pm (ಪಿಕೋಮೀಟರ್: ಮೀಟರಿನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗದ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ).","sw.an.safe":"ಪತ್ತೆಕಾರಕಗಳು ಎರಡೂ ಫೋಟಾನ್‌ಗಳನ್ನು ಹಿಡಿದು ಅವು ಎಲ್ಲಿಂದ ಹೊರಟವು ಎಂದು ಕಂಡುಹಿಡಿಯುತ್ತವೆ. ಪಿಇಟಿ ಅನುರೇಖಕಗಳು ವಿಕಿರಣಶೀಲ, ಆದ್ದರಿಂದ ತರಬೇತಿ ಪಡೆದ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ಅವನ್ನು ನಿರ್ವಹಿಸುತ್ತಾರೆ.","sw.an.try":"ಮಾಡಿ ನೋಡಿ: ಶಕ್ತಿ E ಏರಿಸಿ, ಪ್ರತಿ ಫೋಟಾನ್‌ನ ಶಕ್ತಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.","sw.nm.p":"ಪ್ರೋಟಾನ್","sw.nm.n":"ನ್ಯೂಟ್ರಾನ್","sw.nm.pip":"ಧನ ಪಯಾನ್","sw.nm.pim":"ಋಣ ಪಯಾನ್","sw.nm.kp":"ಧನ ಕೇಯಾನ್","sw.nm.k0":"ತಟಸ್ಥ ಕೇಯಾನ್","sw.nm.lam":"ಲ್ಯಾಮ್ಡಾ","sw.nm.sig":"ಸಿಗ್ಮಾ","sw.nm.om":"ಒಮೇಗಾ-ಋಣ","sw.qk.q":"ಭೌತವಿಜ್ಞಾನಿಗಳು {nm} ({h}) ಯಾವುದರಿಂದ ಆಗಿದೆ ಎಂದು ತಿಳಿಯಲು ಅದನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತಾರೆ.","sw.qk.q2":"ಒಂದು ಕಣ ಡಿಕ್ಕಿಕಾರಕ {nm} ({h}) ಯಾವುದರಿಂದ ಆಗಿದೆ ಎಂದು ತಿಳಿಯಲು ಅದನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತದೆ.","sw.qk.idea":"ಪ್ರೋಟಾನ್‌ಗಳು, ನ್ಯೂಟ್ರಾನ್‌ಗಳು ಮತ್ತು ಅವುಗಳ ಸಂಬಂಧಿಗಳು (<b>ಹೇಡ್ರಾನ್‌ಗಳು</b>) <b>ಕ್ವಾರ್ಕ್‌ಗಳಿಂದ</b> ಆಗಿವೆ: ಅಪ್ (ಆವೇಶ +2/3), ಡೌನ್ (−1/3) ಮತ್ತು ಸ್ಟ್ರೇಂಜ್ (−1/3, ವಿಚಿತ್ರತೆ −1). ಪ್ರತಿಕ್ವಾರ್ಕ್‌ಗೆ (ಗೆರೆ ಇರುವುದು) ವಿರುದ್ಧ ಮೌಲ್ಯಗಳು.","sw.qk.sum":"{h} = {qs}. ಆವೇಶಗಳನ್ನು ಕೂಡಿಸಿ: {t}.","sw.qk.n3":"ಕ್ವಾರ್ಕ್‌ಗಳು {n}, ಆದ್ದರಿಂದ ಇದು ಒಂದು <b>{k}</b>, ಬೇರಿಯಾನ್ ಸಂಖ್ಯೆ {B} ಮತ್ತು ವಿಚಿತ್ರತೆ {s}.","sw.qk.n2":"ಕ್ವಾರ್ಕ್‌ಗಳು {n} (ಕ್ವಾರ್ಕ್ + ಪ್ರತಿಕ್ವಾರ್ಕ್), ಆದ್ದರಿಂದ ಇದು ಒಂದು <b>{k}</b>, ಬೇರಿಯಾನ್ ಸಂಖ್ಯೆ {B} ಮತ್ತು ವಿಚಿತ್ರತೆ {s}.","sw.qk.try":"ಮಾಡಿ ನೋಡಿ: ಬೇರೊಂದು ಹೇಡ್ರಾನ್ ಆರಿಸಿ ಅದರ ಕ್ವಾರ್ಕ್ ಆವೇಶಗಳನ್ನು ಕೂಡಿಸಿ.","sw.be.q":"ಒಂದು ನ್ಯೂಕ್ಲಿಯಸ್‌ನಲ್ಲಿ ಒಂದು ನ್ಯೂಟ್ರಾನ್ ಪ್ರೋಟಾನ್ ಆಗಿ ಬದಲಾಗಿ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ಒಂದು ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ ಹೊರಬಿಡುತ್ತದೆ; ಹಂಚಲು {E} {u} (ಮೆಗಾ ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್: ಸಣ್ಣ ಕಣಗಳ ಶಕ್ತಿಯ ಏಕಮಾನ) ಇದೆ.","sw.be.q2":"ಬಾಳೆಹಣ್ಣುಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ವಿಕಿರಣಶೀಲ ಪೊಟ್ಯಾಸಿಯಮ್-40 ಇರುತ್ತದೆ. ಒಂದು ನ್ಯೂಕ್ಲಿಯಸ್‌ನಲ್ಲಿ ಒಂದು ನ್ಯೂಟ್ರಾನ್ ಪ್ರೋಟಾನ್ ಆಗಿ ಬದಲಾಗಿ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ಒಂದು ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ ಹೊರಬಿಡುತ್ತದೆ; ಹಂಚಲು {E} {u} (ಮೆಗಾ ಎಲೆಕ್ಟ್ರಾನ್ ವೋಲ್ಟ್: ಸಣ್ಣ ಕಣಗಳ ಶಕ್ತಿಯ ಏಕಮಾನ) ಇದೆ.","sw.be.idea":"<b>ಬೀಟಾ ಕ್ಷಯ</b>ದಲ್ಲಿ n → p + e⁻ + ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ. ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ ಒಂದು ಸಣ್ಣ, ತಟಸ್ಥ \"ಭೂತ\" ಕಣ. ಶಕ್ತಿಯನ್ನು ಅದು ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನ್ ನಡುವೆ ಯಾವ ರೀತಿಯಲ್ಲಾದರೂ ಹಂಚಬಹುದು.","sw.be.zero":"0 {u} ನಲ್ಲಿ ಹಂಚಲು ಶಕ್ತಿಯೇ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಕ್ಷಯ ನಡೆಯಲಾರದು.","sw.be.try0":"ಮಾಡಿ ನೋಡಿ: ಶಕ್ತಿ E ಏರಿಸಿ, ರೋಹಿತದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ನ ಪಾಲು ಕಾಣಿಸಿಕೊಳ್ಳುವುದನ್ನು ನೋಡಿ.","sw.be.split":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ {f}%: {E} ರ {f}% = <b>{ke} {u}</b>; ಪ್ರತಿನ್ಯೂಟ್ರಿನೊಗೆ {E} − {ke} {e} {ev} {u}.","sw.be.spread":"ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು 0 ಯಿಂದ {E} {u} ವರೆಗೆ ಪ್ರತಿ ಶಕ್ತಿಯಲ್ಲೂ ಹೊರಬರುತ್ತವೆ. ಆ ಹರಡುವಿಕೆಯೇ ನ್ಯೂಟ್ರಿನೊ ಆವಿಷ್ಕಾರಕ್ಕೆ ಸುಳಿವಾಯಿತು.","sw.be.banana":"ಬಾಳೆಹಣ್ಣಿನ ವಿಕಿರಣಶೀಲತೆ ಬಹಳ ಸ್ವಲ್ಪ ಮತ್ತು ಹಾನಿರಹಿತ.","sw.be.try":"ಮಾಡಿ ನೋಡಿ: ಎಲೆಕ್ಟ್ರಾನ್‌ನ ಪಾಲನ್ನು ಸರಿಸಿ, ಚುಕ್ಕೆ ಶಕ್ತಿ ರೋಹಿತದ ಉದ್ದಕ್ಕೂ ಚಲಿಸುವುದನ್ನು ನೋಡಿ.","sw.rx.q":"ಈ ಕ್ರಿಯೆಯನ್ನು ನೋಡಿ: <b>{rn}</b>.","sw.rx.q2":"ಗಾಳಿಗೆ ಅಪ್ಪಳಿಸುವ ವಿಶ್ವಕಿರಣಗಳು ಇಂತಹ ಕ್ರಿಯೆಗಳನ್ನು ಆರಂಭಿಸುತ್ತವೆ: <b>{rn}</b>.","sw.rx.idea":"ಪ್ರತಿ ಕ್ರಿಯೆಯಲ್ಲಿ <b>ಆವೇಶ</b> (Q), <b>ಬೇರಿಯಾನ್ ಸಂಖ್ಯೆ</b> (B: ಪ್ರತಿ ಪ್ರೋಟಾನ್‌ನಂತಹ ಕಣಕ್ಕೆ +1) ಮತ್ತು <b>ಲೆಪ್ಟಾನ್ ಸಂಖ್ಯೆ</b> (L: ಪ್ರತಿ ಎಲೆಕ್ಟ್ರಾನ್‌ನಂತಹ ಕಣಕ್ಕೆ +1) ಮೊದಲು ಮತ್ತು ನಂತರ ಒಂದೇ ಇರಬೇಕು. ವಿಚಿತ್ರತೆ (S) ದುರ್ಬಲ ಕ್ರಿಯೆಗಳಲ್ಲಿ ಮಾತ್ರ ಬದಲಾಗಬಹುದು.","sw.rx.rows":"ಮೊದಲು: {b}. ನಂತರ: {a}.","sw.car.g":"ಗ್ಲೂಆನ್‌ಗಳು, ಅಥವಾ ಪ್ರೋಟಾನ್ ಮತ್ತು ನ್ಯೂಟ್ರಾನ್‌ಗಳ ನಡುವೆ ಪಯಾನ್‌ಗಳು","sw.car.w":"W ಮತ್ತು Z ಕಣಗಳು","sw.car.y":"ಫೋಟಾನ್‌ಗಳು","sw.rx.ok":"Q, B ಮತ್ತು L ಎಲ್ಲವೂ ಸಮತೋಲನದಲ್ಲಿವೆ, ಆದ್ದರಿಂದ ಇದು <b>ಅನುಮತಿತ</b>, {i} ಅಂತರ್‌ಕ್ರಿಯೆಯಿಂದ (ವಾಹಕಗಳು: {c}).","sw.and":"ಮತ್ತು","sw.rx.bad":"{b} ಸಮತೋಲನದಲ್ಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು <b>ನಿಷಿದ್ಧ</b>: ಇದು ಎಂದೂ ಕಾಣುವುದಿಲ್ಲ.","sw.rx.bad1":"{b} ಸಮತೋಲನದಲ್ಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಇದು <b>ನಿಷಿದ್ಧ</b>: ಇದು ಎಂದೂ ಕಾಣುವುದಿಲ್ಲ.","sw.rx.try":"ಮಾಡಿ ನೋಡಿ: ಬೇರೊಂದು ಕ್ರಿಯೆ ಆರಿಸಿ ಯಾವ ಸಂಖ್ಯೆಗಳು ಸಮತೋಲನದಲ್ಲಿವೆ ಎಂದು ಪರೀಕ್ಷಿಸಿ.",
  "name":"ಕಣ ಭೌತಶಾಸ್ತ್ರ: ಕ್ವಾರ್ಕ್‌ಗಳು, ಲೆಪ್ಟಾನ್‌ಗಳು, ಪ್ರತಿದ್ರವ್ಯ ಮತ್ತು ನಾಲ್ಕು ಅಂತರಕ್ರಿಯೆಗಳು",
  "fsub":"ಜೋಡಿ ಉತ್ಪಾದನೆಗೆ E ≥ 2mₑc² = 1.022 ಮೆಗಾ eV; ಪರಸ್ಪರ ನಾಶ: e⁻ + e⁺ → 2γ (ವಿರಾಮದಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ 0.511 ಮೆಗಾ eV); λ = hc ÷ E; ಆವೇಶ Q, ಬೇರಿಯಾನ್ ಸಂಖ್ಯೆ B, ಲೆಪ್ಟಾನ್ ಸಂಖ್ಯೆ L ಯಾವಾಗಲೂ ಸಂರಕ್ಷಿತ; ವಿಚಿತ್ರತೆ S ಪ್ರಬಲ ಮತ್ತು ವಿದ್ಯುತ್ಕಾಂತೀಯ ಅಂತರಕ್ರಿಯೆಗಳಲ್ಲಿ ಮಾತ್ರ",
  "idea":"ಎಲ್ಲವೂ ಕ್ವಾರ್ಕ್‌ಗಳು (ಅಪ್, ಡೌನ್, ಸ್ಟ್ರೇಂಜ್…) ಮತ್ತು ಲೆಪ್ಟಾನ್‌ಗಳಿಂದ (ಎಲೆಕ್ಟ್ರಾನ್, ನ್ಯೂಟ್ರಿನೊ…) ಆಗಿದೆ; ನಾಲ್ಕು ಅಂತರಕ್ರಿಯೆಗಳು ಅವನ್ನು ಬಂಧಿಸುತ್ತವೆ: ಪ್ರಬಲ, ವಿದ್ಯುತ್ಕಾಂತೀಯ, ದುರ್ಬಲ, ಗುರುತ್ವ. ಪ್ರತಿ ಕಣಕ್ಕೂ ವಿರುದ್ಧ ಆವೇಶದ ಪ್ರತಿಕಣವಿದೆ. ಶಕ್ತಿ ಕಣ–ಪ್ರತಿಕಣ ಜೋಡಿಯಾಗಬಹುದು; ಜೋಡಿ ಫೋಟಾನ್‌ಗಳಾಗಿ ಮಾಯವಾಗಬಹುದು. ಫೈನ್‌ಮನ್ ರೇಖಾಚಿತ್ರಗಳು ಅಂತರಕ್ರಿಯೆಯನ್ನು ಕಣಗಳ (ಫೋಟಾನ್, W, Z, ಗ್ಲೂಆನ್) ವಿನಿಮಯವಾಗಿ ತೋರಿಸುತ್ತವೆ.",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.E":"ಶಕ್ತಿ E (ಮೆಗಾ eV)","p.f":"Q ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್ ಪಾಲು","p.h":"ಹೇಡ್ರಾನ್","p.rx":"ಕ್ರಿಯೆ",
  "ex.pet":"🏥 ಪೆಟ್ ಸ್ಕ್ಯಾನರ್: ಪಾಸಿಟ್ರಾನ್ ಪರಸ್ಪರ ನಾಶ","ex.chamber":"☁️ ಮೋಡ ಕೋಣೆ: ಜೋಡಿ ಉತ್ಪಾದನೆ","ex.lhc":"🔬 ಕಣ ಡಿಕ್ಕಿಕಾರಕ: ಹೇಡ್ರಾನ್‌ಗಳಲ್ಲಿ ಕ್ವಾರ್ಕ್‌ಗಳು","ex.banana":"🍌 ಬಾಳೆಹಣ್ಣು: ಬೀಟಾ ಕ್ಷಯ ಮತ್ತು ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ","ex.kaon":"🌌 ಕಾಸ್ಮಿಕ್ ಕಿರಣ ಕೇಯಾನ್‌ಗಳು: ಸಂರಕ್ಷಣೆ ನಿಯಮಗಳು",
  "mode.pair":"ಜೋಡಿ ಉತ್ಪಾದನೆ","mode.ann":"ಪರಸ್ಪರ ನಾಶ","mode.qrk":"ಹೇಡ್ರಾನ್‌ಗಳಲ್ಲಿ ಕ್ವಾರ್ಕ್‌ಗಳು","mode.beta":"ಬೀಟಾ ಕ್ಷಯ","mode.rxn":"ಸಂರಕ್ಷಣೆ ಮತ್ತು ಫೈನ್‌ಮನ್ ರೇಖಾಚಿತ್ರ",
  "u.mev":"ಮೆಗಾ eV",
  "v.Eg0":"ಫೋಟಾನ್ ಶಕ್ತಿ","v.th":"ಹೊಸ್ತಿಲು 2mₑc²","v.K":"ಪ್ರತಿ ಕಣದ ಚಲನ ಶಕ್ತಿ","v.Kp":"ಪಾಸಿಟ್ರಾನ್ ಚಲನ ಶಕ್ತಿ","v.Eg":"ಪ್ರತಿ ಫೋಟಾನ್ ಶಕ್ತಿ","v.lam":"ಫೋಟಾನ್ ತರಂಗಾಂತರ","v.fr":"ಫೋಟಾನ್ ಆವೃತ್ತಿ",
  "v.q":"ಕ್ವಾರ್ಕ್ ರಚನೆ","v.kind":"ಬಗೆ","v.Q":"ಕ್ಷಯ ಶಕ್ತಿ Q","v.Ke":"ಎಲೆಕ್ಟ್ರಾನ್ ಶಕ್ತಿ","v.Ev":"ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ ಶಕ್ತಿ","v.int":"ಅಂತರಕ್ರಿಯೆ","v.x":"ವಿನಿಮಯ ಕಣ",
  "k.b":"ಬೇರಿಯಾನ್ (3 ಕ್ವಾರ್ಕ್)","k.m":"ಮೀಸಾನ್ (ಕ್ವಾರ್ಕ್ + ಪ್ರತಿಕ್ವಾರ್ಕ್)",
  "int.strong":"ಪ್ರಬಲ","int.em":"ವಿದ್ಯುತ್ಕಾಂತೀಯ","int.weak":"ದುರ್ಬಲ","int.no":"ನಿಷಿದ್ಧ",
  "a.nopair":"ಜೋಡಿ ಇಲ್ಲ: ಹೊಸ್ತಿಲಿಗಿಂತ ಕಡಿಮೆ",
  "pair1":"{E} ಮೆಗಾ eV ಫೋಟಾನ್ ನ್ಯೂಕ್ಲಿಯಸ್ ಬಳಿ ಹಾದುಹೋಗುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ಪಾಸಿಟ್ರಾನ್ ಮಾಡಲು 2 × 0.511 = 1.022 ಮೆಗಾ eV ಬೇಕು; ಉಳಿದದ್ದು ಚಲನ ಶಕ್ತಿ, ಪ್ರತಿಯೊಂದಕ್ಕೂ {K} ಮೆಗಾ eV.",
  "pair1b":"{E} ಮೆಗಾ eV ಫೋಟಾನ್‌ನಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್ + ಪಾಸಿಟ್ರಾನ್ ವಿರಾಮ ಶಕ್ತಿ 1.022 ಮೆಗಾ eV ಗಿಂತ ಕಡಿಮೆ ಇದೆ; ಆದ್ದರಿಂದ ಜೋಡಿ ಆಗದು.",
  "pair2":"ಸಂವೇಗವನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ನ್ಯೂಕ್ಲಿಯಸ್ ಬೇಕು. ಕಾಂತಕ್ಷೇತ್ರದಲ್ಲಿ ಎರಡು ಜಾಡುಗಳು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ಬಾಗುತ್ತವೆ: ಒಂದೇ ದ್ರವ್ಯರಾಶಿ, ವಿರುದ್ಧ ಆವೇಶ.",
  "ann1":"{E} ಮೆಗಾ eV ಚಲನ ಶಕ್ತಿಯ ಪಾಸಿಟ್ರಾನ್ ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ ಭೇಟಿಯಾಗುತ್ತದೆ. ಎರಡೂ ಸುಮಾರು {Eg} ಮೆಗಾ eV ನ ಎರಡು ಗಾಮಾ ಫೋಟಾನ್‌ಗಳಾಗಿ ಮಾಯವಾಗುತ್ತವೆ, λ = {lam} pm.",
  "ann2":"ಫೋಟಾನ್‌ಗಳು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ಹೋಗುತ್ತವೆ; ಆದ್ದರಿಂದ ಸಂವೇಗ ಸಂರಕ್ಷಿತ. ಮೊದಲು ಆವೇಶ −1 + 1 = 0, ನಂತರ 0.",
  "qrk1":"{h} = {q}: ಆವೇಶಗಳ ಮೊತ್ತ Q = {Q} e, ಬೇರಿಯಾನ್ ಸಂಖ್ಯೆ B = {B}, ವಿಚಿತ್ರತೆ S = {S}. ಇದು {kind}.",
  "qrk2":"ಕ್ವಾರ್ಕ್‌ಗಳು ಒಂಟಿಯಾಗಿ ಎಂದೂ ಕಾಣುವುದಿಲ್ಲ: ಎಳೆದಂತೆ ಪ್ರಬಲ ಬಲ (ಗ್ಲೂಆನ್) ಹೆಚ್ಚುತ್ತದೆ. ಸ್ಟ್ರೇಂಜ್ ಕ್ವಾರ್ಕ್ S = −1, ಪ್ರತಿ-ಸ್ಟ್ರೇಂಜ್ ಕ್ವಾರ್ಕ್ S = +1.",
  "beta1":"ಬೀಟಾ ಕ್ಷಯದಲ್ಲಿ ನ್ಯೂಟ್ರಾನ್ ಪ್ರೋಟಾನ್ ಆಗುತ್ತದೆ: n → p + e⁻ + ν̄ₑ. ಇಲ್ಲಿ Q = {E} ಮೆಗಾ eV ಹಂಚಿಕೆಯಾಗುತ್ತದೆ: ಎಲೆಕ್ಟ್ರಾನ್ {Ke} ಮೆಗಾ eV ({f} %), ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ {Ev} ಮೆಗಾ eV.",
  "beta2":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು 0 ಯಿಂದ Q ವರೆಗೆ ಯಾವ ಶಕ್ತಿಯಲ್ಲಾದರೂ ಹೊರಬರುತ್ತವೆ, ಒಂದೇ ಮೌಲ್ಯದಲ್ಲಲ್ಲ. ಕಾಣೆಯಾದ ಶಕ್ತಿಯನ್ನು ಪೌಲಿ ಕಾಣದ ತಟಸ್ಥ ಕಣದಿಂದ ವಿವರಿಸಿದರು: ನ್ಯೂಟ್ರಿನೊ.",
  "rxn1":"{r}: Q, B, L ಎಲ್ಲವೂ ಸಂರಕ್ಷಿತ; ಆದ್ದರಿಂದ ಇದು ಅನುಮತಿತ, {int} ಅಂತರಕ್ರಿಯೆಯಿಂದ (ವಿನಿಮಯ: {x}).",
  "rxn1b":"{r}: {bad} ಸಂರಕ್ಷಿತವಲ್ಲ; ಆದ್ದರಿಂದ ಈ ಕ್ರಿಯೆ ನಿಷಿದ್ಧ: ಇದು ಎಂದೂ ಕಾಣುವುದಿಲ್ಲ.",
  "rxn2":"ವಿಚಿತ್ರತೆ ಪ್ರಬಲ ಮತ್ತು ವಿದ್ಯುತ್ಕಾಂತೀಯ ಅಂತರಕ್ರಿಯೆಗಳಲ್ಲಿ ಸಂರಕ್ಷಿತ, ಆದರೆ ದುರ್ಬಲದಲ್ಲಿ 1 ರಷ್ಟು ಬದಲಾಗಬಹುದು; ಅದಕ್ಕೇ ವಿಚಿತ್ರ ಕಣಗಳು ನಿಧಾನವಾಗಿ ಕ್ಷಯಿಸುತ್ತವೆ.",
  "ask.pair":"ಕೇಳಿ: ಎಷ್ಟು ಕಾದರೂ 1 ಮೆಗಾ eV ಫೋಟಾನ್ ಎಲೆಕ್ಟ್ರಾನ್–ಪಾಸಿಟ್ರಾನ್ ಜೋಡಿ ಏಕೆ ಮಾಡಲಾರದು?",
  "ask.ann":"ಕೇಳಿ: ಪರಸ್ಪರ ನಾಶದಿಂದ ಒಂದಲ್ಲ, ಎರಡು ಫೋಟಾನ್‌ಗಳು ಏಕೆ ಬರಬೇಕು?",
  "ask.qrk":"ಕೇಳಿ: ಮೂರು ಕ್ವಾರ್ಕ್‌ಗಳಿಗೆ +3 e ಆವೇಶ ಇರಬಹುದೇ? ಯಾವ ಸಂಯೋಜನೆ?",
  "ask.beta":"ಕೇಳಿ: ಎರಡೇ ಕಣಗಳು ಹೊರಬಂದರೆ ಎಲೆಕ್ಟ್ರಾನ್ ಶಕ್ತಿ ರೋಹಿತ ಹೇಗಿರುತ್ತಿತ್ತು?",
  "ask.rxn":"ಕೇಳಿ: ಪ್ರೋಟಾನ್ ಪಾಸಿಟ್ರಾನ್ ಮತ್ತು ಪಯಾನ್ ಆಗಿ ಕ್ಷಯಿಸುವುದನ್ನು ಯಾವ ಸಂರಕ್ಷಣೆ ನಿಯಮ ತಡೆಯುತ್ತದೆ?",
  "x.pet":"ಪೆಟ್ ಸ್ಕ್ಯಾನ್‌ನಲ್ಲಿ ಜಾಡುಕಾರಕ ದೇಹದಲ್ಲಿ ಪಾಸಿಟ್ರಾನ್ ಬಿಡುತ್ತದೆ; ಪ್ರತಿ ನಾಶವೂ 0.511 ಮೆಗಾ eV ನ ಎರಡು ಫೋಟಾನ್‌ಗಳನ್ನು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಿಗೆ ಕಳಿಸುತ್ತದೆ; ಶೋಧಕಗಳ ಉಂಗುರ ಅವು ಎಲ್ಲಿಂದ ಹೊರಟವು ಎಂದು ಕಂಡುಹಿಡಿಯುತ್ತದೆ.",
  "x.chamber":"ಮೋಡ ಕೋಣೆ ಅಥವಾ ಗುಳ್ಳೆ ಕೋಣೆಯಲ್ಲಿ ಗಾಮಾ ಕಿರಣ ಜಾಡು ಬಿಡುವುದಿಲ್ಲ; ನಂತರ ಒಂದೇ ಬಿಂದುವಿನಿಂದ ಎರಡು ಜಾಡುಗಳು ಶುರುವಾಗಿ ವಿರುದ್ಧವಾಗಿ ಬಾಗುತ್ತವೆ: ಜೋಡಿ ಉತ್ಪಾದನೆ.",
  "x.lhc":"ಸರ್ನ್‌ನಂತಹ ಡಿಕ್ಕಿಕಾರಕಗಳು ಪ್ರೋಟಾನ್‌ಗಳನ್ನು ಡಿಕ್ಕಿ ಹೊಡೆಸಿ ಕ್ವಾರ್ಕ್‌ಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡುತ್ತವೆ. ನೂರಾರು ಹೇಡ್ರಾನ್‌ಗಳು ತಿಳಿದಿವೆ: ಎಲ್ಲವೂ ಮೂರು ಕ್ವಾರ್ಕ್ (ಬೇರಿಯಾನ್) ಅಥವಾ ಕ್ವಾರ್ಕ್ + ಪ್ರತಿಕ್ವಾರ್ಕ್ (ಮೀಸಾನ್).",
  "x.banana":"ಬಾಳೆಹಣ್ಣಿನಲ್ಲಿ ಪೊಟ್ಯಾಸಿಯಂ ಇದೆ; ಅದರಲ್ಲಿ ಸುಮಾರು 0.012 % ಪೊಟ್ಯಾಸಿಯಂ-40, ಇದು ಬೀಟಾ ಕ್ಷಯ ಹೊಂದುತ್ತದೆ. ಪ್ರತಿನ್ಯೂಟ್ರಿನೊಗಳು ಭೂಮಿಯನ್ನು ಬಹುತೇಕ ಮುಟ್ಟದೆ ದಾಟುತ್ತವೆ.",
  "x.kaon":"ಕೇಯಾನ್ ಮತ್ತು ಲ್ಯಾಂಬ್ಡಾಗಳು 1947 ರಲ್ಲಿ ಕಾಸ್ಮಿಕ್ ಕಿರಣಗಳಲ್ಲಿ ಸಿಕ್ಕವು: ಯಾವಾಗಲೂ ಜೋಡಿಯಾಗಿ ಹುಟ್ಟಿದವು, ಆದರೆ ನಿಧಾನವಾಗಿ ಕ್ಷಯಿಸಿದವು. ವಿಚಿತ್ರತೆ ಎರಡನ್ನೂ ವಿವರಿಸಿತು.",
  "sm":"ಮಾನಕ ಮಾದರಿ: 6 ಕ್ವಾರ್ಕ್, 6 ಲೆಪ್ಟಾನ್, ವಿನಿಮಯ ಬೋಸಾನ್‌ಗಳು (ಫೋಟಾನ್, W, Z, ಗ್ಲೂಆನ್) ಮತ್ತು ಹಿಗ್ಸ್ ಬೋಸಾನ್. ಕಣಗಳ ನಡುವೆ ಗುರುತ್ವ ಅತಿ ದುರ್ಬಲ.",
  "q1pair":"ಫಲಕದಲ್ಲಿ: {E} ಮೆಗಾ eV ಗಾಮಾ ಫೋಟಾನ್ ನ್ಯೂಕ್ಲಿಯಸ್ ಬಳಿ ಹಾದುಹೋಗುತ್ತದೆ. ಅದು ಎಲೆಕ್ಟ್ರಾನ್–ಪಾಸಿಟ್ರಾನ್ ಜೋಡಿ ಮಾಡಬಹುದೇ? ಹೌದಾದರೆ ಪ್ರತಿಯೊಂದರ ಚಲನ ಶಕ್ತಿ ಎಷ್ಟು?",
  "q1ann":"ಫಲಕದಲ್ಲಿ: {E} ಮೆಗಾ eV ಚಲನ ಶಕ್ತಿಯ ಪಾಸಿಟ್ರಾನ್ ವಿರಾಮದ ಎಲೆಕ್ಟ್ರಾನ್ ಜೊತೆ ನಾಶವಾಗುತ್ತದೆ. ಎರಡು ಫೋಟಾನ್‌ಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರ ಶಕ್ತಿ ಮತ್ತು ತರಂಗಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ (ಸಮಾನ ಎಂದು ತೆಗೆದುಕೊಳ್ಳಿ).",
  "q1qrk":"ಫಲಕದಲ್ಲಿ: {h} ನ ಕ್ವಾರ್ಕ್ ರಚನೆ {q}. ಅದರ ಆವೇಶ, ಬೇರಿಯಾನ್ ಸಂಖ್ಯೆ ಮತ್ತು ವಿಚಿತ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1beta":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಬೀಟಾ ಕ್ಷಯ Q = {Q} ಮೆಗಾ eV ಬಿಡುಗಡೆ ಮಾಡುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ {K} ಮೆಗಾ eV ಇದೆ. ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ ಎಷ್ಟು ಶಕ್ತಿ ಒಯ್ಯುತ್ತದೆ?",
  "q1rxn":"ಫಲಕದಲ್ಲಿ: {r} ಕ್ರಿಯೆ ಅನುಮತಿತವೇ? ಹೌದಾದರೆ ಯಾವ ಅಂತರಕ್ರಿಯೆಯಿಂದ?",
  "q2":"{E} ಮೆಗಾ eV ಗಾಮಾ ಫೋಟಾನ್ ಎಲೆಕ್ಟ್ರಾನ್–ಪಾಸಿಟ್ರಾನ್ ಜೋಡಿ ಮಾಡುತ್ತದೆ. ಶಕ್ತಿಯನ್ನು ಸಮವಾಗಿ ಹಂಚಿದರೆ ಪ್ರತಿಯೊಂದರ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3.e":"ವಿರಾಮದಲ್ಲಿರುವ ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ಪಾಸಿಟ್ರಾನ್ ಎರಡು ಫೋಟಾನ್‌ಗಳಾಗಿ ನಾಶವಾಗುತ್ತವೆ. ಪ್ರತಿ ಫೋಟಾನ್ ತರಂಗಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ. (mₑc² = 0.511 ಮೆಗಾ eV, hc = 1.24 pm·ಮೆಗಾ eV)",
  "q3.μ":"ವಿರಾಮದಲ್ಲಿರುವ ಮ್ಯೂಯಾನ್ ಮತ್ತು ಪ್ರತಿಮ್ಯೂಯಾನ್ ಎರಡು ಫೋಟಾನ್‌ಗಳಾಗಿ ನಾಶವಾಗುತ್ತವೆ. ಪ್ರತಿ ಫೋಟಾನ್ ತರಂಗಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ. (m_μc² = 105.7 ಮೆಗಾ eV, hc = 1.24 pm·ಮೆಗಾ eV)",
  "q3.p":"ವಿರಾಮದಲ್ಲಿರುವ ಪ್ರೋಟಾನ್ ಮತ್ತು ಪ್ರತಿಪ್ರೋಟಾನ್ ಎರಡು ಫೋಟಾನ್‌ಗಳಾಗಿ ನಾಶವಾಗುತ್ತವೆ. ಪ್ರತಿ ಫೋಟಾನ್ ತರಂಗಾಂತರ ಕಂಡುಹಿಡಿಯಿರಿ. (mₚc² = 938.3 ಮೆಗಾ eV, hc = 1.24 pm·ಮೆಗಾ eV)",
  "q4":"ಒಂದು ಹೇಡ್ರಾನ್ ಕ್ವಾರ್ಕ್ ರಚನೆ {q}. ಅದರ ಆವೇಶ ಮತ್ತು ವಿಚಿತ್ರತೆ ಕಂಡುಹಿಡಿದು ಅದರ ಹೆಸರು ಹೇಳಿ.",
  "q5":"ಆವೇಶ, ಬೇರಿಯಾನ್ ಸಂಖ್ಯೆ, ಲೆಪ್ಟಾನ್ ಸಂಖ್ಯೆ ಸಂರಕ್ಷಣೆಯಿಂದ {r} ಸಾಧ್ಯವೇ ಎಂದು ನಿರ್ಧರಿಸಿ.",
  "q6":"ಒಂದು ನ್ಯೂಕ್ಲಿಯಸ್ Q = {Q} ಮೆಗಾ eV ಯೊಂದಿಗೆ ಬೀಟಾ ಕ್ಷಯ ಹೊಂದುತ್ತದೆ. ಎಲೆಕ್ಟ್ರಾನ್ {K} ಮೆಗಾ eV ಯೊಂದಿಗೆ ಪತ್ತೆಯಾಗಿದೆ. ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ ಎಷ್ಟು ಶಕ್ತಿ ಒಯ್ಯುತ್ತದೆ?",
  "s.ok":"Q, B, L ಎಲ್ಲವೂ ಸಂರಕ್ಷಿತ → ಅನುಮತಿ ({int})","s.bad":"{bad} ಸಂರಕ್ಷಿತವಲ್ಲ → ನಿಷಿದ್ಧ",
  "c.nuc":"ನ್ಯೂಕ್ಲಿಯಸ್","c.back":"ಫೋಟಾನ್‌ಗಳು ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ","c.anti":"ಪ್ರತಿಕ್ವಾರ್ಕ್: ವಿರುದ್ಧ ಆವೇಶ","c.spec":"ಎಲೆಕ್ಟ್ರಾನ್ ಶಕ್ತಿ ರೋಹಿತ","c.time":"ಕಾಲ",
  "c.spair":"ಶಕ್ತಿ → ದ್ರವ್ಯ: ಫೋಟಾನ್ ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ಪಾಸಿಟ್ರಾನ್ ಆಗುತ್ತದೆ","c.sann":"ದ್ರವ್ಯ → ಶಕ್ತಿ: e⁻ + e⁺ → ಎರಡು ಗಾಮಾ ಫೋಟಾನ್","c.sqrk":"ಬೇರಿಯಾನ್: 3 ಕ್ವಾರ್ಕ್ · ಮೀಸಾನ್: ಕ್ವಾರ್ಕ್ + ಪ್ರತಿಕ್ವಾರ್ಕ್","c.sbeta":"Q ಹಂಚಿಕೆ, ಎಲೆಕ್ಟ್ರಾನ್ ಶಕ್ತಿ ಬದಲಾಗುತ್ತದೆ: ನ್ಯೂಟ್ರಿನೊಗೆ ಸಾಕ್ಷಿ","c.srxn":"Q, B, L ಸಮತೋಲನ; S ದುರ್ಬಲದಲ್ಲಿ ಮಾತ್ರ ಬದಲಾಗುತ್ತದೆ"
 }
},
kw:{
  en:{law:["particle physics","standard model","pair production","annihilation","antiparticle","antimatter","positron","quark","lepton","hadron","baryon number","lepton number","meson","strangeness","feynman diagram","exchange particle","four interactions","fundamental interactions","antineutrino","neutrino"],
    ex:{pet:["pet scan","pet scanner","positron annihilation","positron emission"],chamber:["cloud chamber","bubble chamber","gamma ray makes"],lhc:["collider","quark content","cern","made of quarks"],banana:["banana","potassium-40","antineutrino"],kaon:["kaon","cosmic-ray kaon","strange particle","cosmic ray"]},
    ptx:["pair production","annihilation","antiparticle","antimatter","positron","quark","hadron","baryon","meson","strangeness","feynman","exchange particle","antineutrino","standard model","lepton number","baryon number"],
    mpair:["pair production","makes a pair","electron-positron pair"],mann:["annihilat"],mqrk:["quark content","made of quarks","uud","udd"],mbeta:["beta decay","antineutrino","beta-minus"],mrxn:["conservation","strangeness","feynman","allowed or forbidden"]},
  es:{law:["física de partículas","modelo estándar","producción de pares","aniquilación","antipartícula","antimateria","positrón","quark","leptón","hadrón","número bariónico","número leptónico","mesón","extrañeza","diagrama de feynman","partícula de intercambio","antineutrino"],
    ex:{pet:["tomografía pet","escáner pet","aniquilación de un positrón"],chamber:["cámara de niebla","cámara de burbujas","rayo gamma de"],lhc:["colisionador","contenido de quarks","cern"],banana:["plátano","potasio-40","antineutrino"],kaon:["kaon","kaón","rayos cósmicos","partícula extraña"]},
    ptx:["producción de pares","aniquilaci","antipartícula","antimateria","positrón","quark","hadrón","barión","mesón","extrañeza","feynman","antineutrino","modelo estándar"],
    mpair:["producción de pares","par electrón"],mann:["aniquila"],mqrk:["contenido de quarks"],mbeta:["decaimiento beta","desintegración beta","antineutrino"],mrxn:["conservación","extrañeza","feynman"]},
  hi:{law:["कण भौतिकी","मानक मॉडल","युग्म उत्पादन","कण विलोपन","प्रतिकण","प्रतिद्रव्य","पॉज़िट्रॉन","क्वार्क","लेप्टॉन","हैड्रॉन","बेरियॉन","मेसॉन","विचित्रता","फाइनमैन","विनिमय कण","प्रतिन्यूट्रिनो","न्यूट्रिनो"],
    ex:{pet:["पेट स्कैन","पेट स्कैनर","पॉज़िट्रॉन विलोपन"],chamber:["अभ्र कक्ष","बुलबुला कक्ष","गामा किरण"],lhc:["संघट्टक","क्वार्क संरचना","सर्न"],banana:["केले","केला","पोटैशियम-40"],kaon:["केऑन","अंतरिक्ष किरण","विचित्र कण"]},
    ptx:["युग्म उत्पादन","पॉज़िट्रॉन विलोपन","प्रतिकण","प्रतिद्रव्य","पॉज़िट्रॉन","क्वार्क","हैड्रॉन","बेरियॉन","मेसॉन","विचित्रता","फाइनमैन","प्रतिन्यूट्रिनो"],
    mpair:["युग्म उत्पादन"],mann:["विलोपन"],mqrk:["क्वार्क संरचना"],mbeta:["बीटा क्षय","प्रतिन्यूट्रिनो"],mrxn:["संरक्षण","विचित्रता","फाइनमैन"]},
  te:{law:["కణ భౌతిక","ప్రామాణిక నమూనా","జంట ఉత్పత్తి","వినాశనం","ప్రతికణ","ప్రతిపదార్థ","పాజిట్రాన్","క్వార్క్","లెప్టాన్","హేడ్రాన్","బేరియాన్","మీసాన్","వింతదనం","ఫైన్‌మన్","మార్పిడి కణ","ప్రతిన్యూట్రినో","న్యూట్రినో"],
    ex:{pet:["పెట్ స్కాన్","పెట్ స్కానర్","పాజిట్రాన్ వినాశన"],chamber:["మేఘ గది","బుడగ గది","గామా కిరణం"],lhc:["ఢీకొట్టే యంత్ర","క్వార్క్ కూర్పు","సెర్న్","కణ ఢీకొట్ట"],banana:["అరటి","పొటాషియం-40"],kaon:["కేయాన్","కాస్మిక్ కిరణ","వింత కణ"]},
    ptx:["జంట ఉత్పత్తి","వినాశన","ప్రతికణ","ప్రతిపదార్థ","పాజిట్రాన్","క్వార్క్","హేడ్రాన్","బేరియాన్","మీసాన్","వింతదనం","ఫైన్‌మన్","ప్రతిన్యూట్రినో"],
    mpair:["జంట ఉత్పత్తి"],mann:["వినాశన"],mqrk:["క్వార్క్ కూర్పు"],mbeta:["బీటా క్షయ","ప్రతిన్యూట్రినో"],mrxn:["నిత్యత్వ","వింతదనం","ఫైన్‌మన్"]},
  ta:{law:["துகள் இயற்பியல்","திட்ட மாதிரி","இணை உருவாக்கம்","இணை அழிவு","எதிர்த்துகள்","பாசிட்ரான்","குவார்க்","லெப்டான்","ஹேட்ரான்","பேரியான்","மீசான்","விந்தைத்தன்மை","ஃபெய்ன்மன்","பரிமாற்றத் துகள்","எதிர் நியூட்ரினோ","நியூட்ரினோ"],
    ex:{pet:["பெட் வருடி","பெட் ஸ்கேன்","பாசிட்ரான் இணை அழிவு"],chamber:["முகில் அறை","குமிழி அறை","காமா கதிர்"],lhc:["மோதுவி","குவார்க் அமைப்பு","செர்ன்"],banana:["வாழைப்பழ","பொட்டாசியம்-40"],kaon:["கேயான்","அண்டக்கதிர்","விந்தைத் துகள்"]},
    ptx:["இணை உருவாக்க","இணை அழிவு","எதிர்த்துகள்","பாசிட்ரான்","குவார்க்","ஹேட்ரான்","பேரியான்","மீசான்","விந்தைத்தன்மை","ஃபெய்ன்மன்","எதிர் நியூட்ரினோ"],
    mpair:["இணை உருவாக்க"],mann:["இணை அழிவு"],mqrk:["குவார்க் அமைப்பு"],mbeta:["பீட்டா சிதைவு","எதிர் நியூட்ரினோ"],mrxn:["அழியா விதி","விந்தைத்தன்மை","ஃபெய்ன்மன்"]},
  kn:{law:["ಕಣ ಭೌತಶಾಸ್ತ್ರ","ಮಾನಕ ಮಾದರಿ","ಜೋಡಿ ಉತ್ಪಾದನೆ","ಪರಸ್ಪರ ನಾಶ","ಪ್ರತಿಕಣ","ಪ್ರತಿದ್ರವ್ಯ","ಪಾಸಿಟ್ರಾನ್","ಕ್ವಾರ್ಕ್","ಲೆಪ್ಟಾನ್","ಹೇಡ್ರಾನ್","ಬೇರಿಯಾನ್","ಮೀಸಾನ್","ವಿಚಿತ್ರತೆ","ಫೈನ್‌ಮನ್","ವಿನಿಮಯ ಕಣ","ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ","ನ್ಯೂಟ್ರಿನೊ"],
    ex:{pet:["ಪೆಟ್ ಸ್ಕ್ಯಾನ್","ಪೆಟ್ ಸ್ಕ್ಯಾನರ್","ಪಾಸಿಟ್ರಾನ್ ನಾಶ"],chamber:["ಮೋಡ ಕೋಣೆ","ಗುಳ್ಳೆ ಕೋಣೆ","ಗಾಮಾ ಕಿರಣ"],lhc:["ಡಿಕ್ಕಿಕಾರಕ","ಕ್ವಾರ್ಕ್ ರಚನೆ","ಸರ್ನ್"],banana:["ಬಾಳೆಹಣ್ಣ","ಪೊಟ್ಯಾಸಿಯಂ-40"],kaon:["ಕೇಯಾನ್","ಕಾಸ್ಮಿಕ್ ಕಿರಣ","ವಿಚಿತ್ರ ಕಣ"]},
    ptx:["ಜೋಡಿ ಉತ್ಪಾದನೆ","ಪರಸ್ಪರ ನಾಶ","ಪ್ರತಿಕಣ","ಪ್ರತಿದ್ರವ್ಯ","ಪಾಸಿಟ್ರಾನ್","ಕ್ವಾರ್ಕ್","ಹೇಡ್ರಾನ್","ಬೇರಿಯಾನ್","ಮೀಸಾನ್","ವಿಚಿತ್ರತೆ","ಫೈನ್‌ಮನ್","ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ"],
    mpair:["ಜೋಡಿ ಉತ್ಪಾದನೆ"],mann:["ಪರಸ್ಪರ ನಾಶ"],mqrk:["ಕ್ವಾರ್ಕ್ ರಚನೆ"],mbeta:["ಬೀಟಾ ಕ್ಷಯ","ಪ್ರತಿನ್ಯೂಟ್ರಿನೊ"],mrxn:["ಸಂರಕ್ಷಣೆ","ವಿಚಿತ್ರತೆ","ಫೈನ್‌ಮನ್"]}
}
});
})(window.TB);
