// Atomic Structure & Isotopes (A = Z + N) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick,rint}=TB;
const ID='atom', tx=TB.tr(ID);
const SYM=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>SUP[d]).join('');
const CAPS=[2,8,8,32];
const shells=e=>{ const s=[]; let left=e; for(const c of CAPS){ if(left<=0) break; const k=Math.min(c,left); s.push(k); left-=k; } return s; };
const ionOf=(s,q)=>s+(q===0?'':(Math.abs(q)>1?sup(Math.abs(q)):'')+(q>0?'⁺':'⁻'));
const qs=q=>q>0?'+'+q:q<0?'−'+(-q):'0';
const after=(x,n)=>x.raw.slice(n.at).toLowerCase().replace(/^-?\d+(?:\.\d+)?\s*/,'');
const starts=(a,list)=>(list||[]).some(w=>a.startsWith(w));
const supS=n=>(n<0?'⁻':'')+sup(Math.abs(n));
const sci=x=>{ if(!(x>0)) return '0'; let e=Math.floor(Math.log10(x)), m=x/Math.pow(10,e); if(m>=9.995){ m/=10; e++; } return fmt(m,2)+' × 10'+supS(e); };
// atoms with the same mass number A as Z (isobars), one step either side, inside the 20 elements on the board
const isoZ=(Z,A)=>{ const ok=z=>z>=1&&z<=20&&A-z>=0; return (ok(Z+2)?[Z,Z+1,Z+2]:[Z-1,Z,Z+1]).filter(ok); };
const isobars=(Z,A)=>isoZ(Z,A).filter(z=>z!==Z).map(z=>SYM[z-1]+'-'+A);
TB.topic({
id:ID, subj:'chem', ord:12, short:"A = Z + N",
hint:[],
route:[{re:'isotop|proton|neutron|mass number|atomic number|subatomic|protón|neutrón|número másico|número atómico|deuteri|isobars|isóbaro|plum pudding|thomson|heisenberg|uncertainty principle|principio de incertidumbre|planck|समभारिक|సమభారిక|ఐసోబార్|ஐசோபார்|ಸಮಭಾರಿ|थॉमसन|థామ్సన్|தாம்சன்|ಥಾಮ್ಸನ್', kw:'rb', s:6}],
formula:'A = Z + N',
params:{ Z:{l:'p.Z',u:'',min:1,max:20,step:1}, N:{l:'p.N',u:'',min:0,max:30,step:1}, e:{l:'p.e',u:'',min:0,max:20,step:1},
  N2:{l:'p.N2',u:'',min:0,max:30,step:1}, pc:{l:'p.pc',u:'%',min:0,max:100,step:0.5} },
examples:[
  {id:'carbon',set:{Z:6,N:6,e:6,N2:8,pc:0}},
  {id:'chlorine',set:{Z:17,N:18,e:17,N2:20,pc:25}},
  {id:'hydrogen',set:{Z:1,N:0,e:1,N2:1,pc:0}},
  {id:'sodium',set:{Z:11,N:12,e:10,N2:12,pc:0}},
  {id:'isobar',set:{Z:18,N:22,e:18,N2:18,pc:0.5}},
  {id:'thomson',set:{Z:8,N:8,e:8,N2:10,pc:0}}
],
calc(p){ const s=SYM[clamp(p.Z,1,20)-1], A=p.Z+p.N, A2=p.Z+p.N2, q=p.Z-p.e, sh=shells(p.e), avg=A*(1-p.pc/100)+A2*p.pc/100;
  return {s,A,A2,q,sh,shs:sh.length?sh.join(', '):'0',avg,ion:ionOf(s,q)}; },
vals(p,r){ return [[tx('v.el'),r.ion+' (Z = '+p.Z+')'],[tx('v.A'),p.Z+' + '+p.N+' = '+r.A],[tx('v.q'),p.Z+' − '+p.e+' = '+qs(r.q)],[tx('v.sh'),r.shs],
  [tx('v.iso2'),r.s+'-'+r.A2+' ('+fmt(p.pc)+' %)'],[tx('v.avg'),fmt(r.avg,2)+' u']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), nm=S('el'+clamp(p.Z,1,20)), pl=(n,w)=>S(w+(n===1?'1':'N'),{n}), d=Math.abs(r.q), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push((['carbon','chlorine','hydrogen','sodium','isobar','thomson'].includes(ex.id)?S('i.'+ex.id):'')+' '+S('has',{p:pl(p.Z,'p'),n:pl(p.N,'n'),e:pl(p.e,'e')}));
  out.push(S('idea'));
  out.push(S(p.Z>1?'zN':'z1',{Z:p.Z,nm,s:r.s,N:p.N,A:r.A}));
  out.push(r.q===0?S('neutral',{p:pl(p.Z,'p'),e:pl(p.e,'e'),sh:r.shs})
    :S((r.q>0?'lost':'gain')+(d>1?'N':'1'),{Z:p.Z,e:p.e,q:qs(r.q),d,ion:r.ion}));
  if(p.N2!==p.N) out.push(S('iso',{nm,A2:r.A2,N2:p.N2})+(p.pc>0?' '+S('isoMix',{pc:fmt(p.pc),avg:fmt(r.avg,2)}):''));
  if(ex.id==='isobar'&&isobars(p.Z,r.A).length) out.push(S('isobar',{nm,A:r.A,list:isobars(p.Z,r.A).join(', ')}));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const d=Math.abs(r.q);
  return [tx('t1',{s:r.s,A:r.A,Z:p.Z,N:p.N,e:p.e,sh:r.shs}),r.q===0?tx('t2n'):tx(r.q>0?'t2p':'t2m',{d,ion:r.ion}),tx('t3',{Z:p.Z}),
    tx('t4.'+ex.id,{avg:fmt(r.avg,2),pc:fmt(p.pc),p1:fmt(100-p.pc),s:r.s,A:r.A,A2:r.A2,mw:2*r.A2+16,e:p.e,q:qs(r.q)}),
    isobars(p.Z,r.A).length?tx('t5',{s:r.s,A:r.A,iso:isobars(p.Z,r.A).join(', ')}):tx('t5n',{s:r.s,A:r.A}),
    tx('t6',{sh:r.shs}),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const cx=260, cy=300, tot=r.A, nr=clamp(7-tot/20,4.5,7), sp=nr*0.95;
  // shells and orbiting electrons
  const R=[78,112,146,180];
  for(let i=0;i<Math.max(1,r.sh.length);i++){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([5,6]); c.beginPath(); c.arc(cx,cy,R[i],0,7); c.stroke(); c.setLineDash([]); }
  r.sh.forEach((n,i)=>{ for(let j=0;j<n;j++){ const a=2*Math.PI*j/n+t*(0.9/(i+1))*(i%2?-1:1); c.fillStyle=THEME.vel; c.beginPath(); c.arc(cx+R[i]*Math.cos(a),cy+R[i]*Math.sin(a),6,0,7); c.fill(); } });
  // nucleus: protons (red) and neutrons (grey), packed on a spiral, gently jiggling
  for(let k=0;k<tot;k++){ const rad=sp*Math.sqrt(k)*1.25, an=k*2.39996, jx=Math.sin(t*6+k)*0.8, jy=Math.cos(t*5+k*1.3)*0.8;
    const isP=Math.floor((k+1)*p.Z/tot)>Math.floor(k*p.Z/tot);
    c.fillStyle=isP?'#ef5350':'#b0bec5'; c.beginPath(); c.arc(cx+rad*Math.cos(an)+jx,cy+rad*Math.sin(an)+jy,nr,0,7); c.fill();
    c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1; c.stroke(); }
  readout(c,['A = Z + N = '+p.Z+' + '+p.N+' = '+r.A,r.s+'-'+r.A+(r.q?' · '+r.ion:'')+' · '+tx('v.q')+' '+qs(r.q)],16,14);
  c.font='800 15px '+CF; let lx=22; [['c.p',p.Z,'#ef5350'],['c.n',p.N,THEME.muted],['c.e',p.e,THEME.vel]].forEach(([k,v,col])=>{ const s='● '+tx(k)+' '+v; label(c,s,lx,510,col,15,'left'); lx+=c.measureText(s).width+24; });
  // isotope panel
  const px=520, pw=420; c.fillStyle=THEME.panel; rr(c,px,16,pw,250,14); c.fill();
  const mini=(x,y,Z,N)=>{ const n=Z+N; for(let k=0;k<n;k++){ const rad=3.6*Math.sqrt(k)*1.25, an=k*2.39996, isP=Math.floor((k+1)*Z/n)>Math.floor(k*Z/n);
    c.fillStyle=isP?'#ef5350':'#b0bec5'; c.beginPath(); c.arc(x+rad*Math.cos(an),y+rad*Math.sin(an),4,0,7); c.fill(); } };
  const iso=[[r.A,p.N,100-p.pc,px+110],[r.A2,p.N2,p.pc,px+310]];
  iso.forEach(([A,N,pc,x],i)=>{ mini(x,92,p.Z,N); c.fillStyle=THEME.ink; c.font='800 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(r.s+'-'+A,x,30+8);
    label(c,tx(i?'c.i2':'c.i1')+' · '+fmt(pc)+' %',x,150,i?THEME.gold:THEME.good,14);
    const bw=150*pc/100; c.fillStyle=i?THEME.gold:THEME.good; c.fillRect(x-75,170,Math.max(2,bw),10); c.strokeStyle=THEME.muted; c.lineWidth=1; c.strokeRect(x-75,170,150,10); });
  // average on a number line between the two masses
  const lo=Math.min(r.A,r.A2)-1, hi=Math.max(r.A,r.A2)+1, X=v=>px+40+(pw-80)*(v-lo)/(hi-lo);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(px+40,222); c.lineTo(px+pw-40,222); c.stroke();
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; for(let v=Math.ceil(lo);v<=hi;v++){ if((hi-lo)>12&&v%2) continue; c.fillRect(X(v)-1,217,2,10); c.fillText(String(v),X(v),236); }
  const pulse=0.5+0.5*Math.sin(t*4); c.fillStyle=THEME.force; c.beginPath(); c.moveTo(X(r.avg),220); c.lineTo(X(r.avg)-7-pulse*2,206); c.lineTo(X(r.avg)+7+pulse*2,206); c.closePath(); c.fill();
  label(c,tx('c.avg',{a:fmt(r.avg,2)}),X(r.avg),194,THEME.force,14);
  // everyday vignette (bottom right)
  const vx=520, vy=284, vw=420, vh=236; c.fillStyle=THEME.panel; rr(c,vx,vy,vw,vh,14); c.fill();
  if(ex.id==='carbon'){ // a tree takes in carbon-14; a buried bone loses half every 5730 years
    c.fillStyle='#6d4c41'; c.fillRect(vx+70,vy+120,16,80); c.fillStyle='#43a047'; c.beginPath(); c.arc(vx+78,vy+105,42,0,7); c.fill();
    c.fillStyle='#8d6e63'; c.fillRect(vx+150,vy+170,250,40); c.fillStyle='#eceff1'; rr(c,vx+220,vy+182,90,14,7); c.fill();
    for(let k=0;k<8;k++){ const life=(t*0.5+k/8)%1, dead=k>=4; if(dead&&life>0.6) continue; c.fillStyle=dead?THEME.muted:THEME.gold; c.beginPath(); c.arc((dead?vx+230:vx+60)+((k*23)%80),vy+(dead?160:60)+((k*17)%40)-life*20,4,0,7); c.fill(); }
    label(c,tx('c.half'),vx+vw/2,vy+26,THEME.gold,14); }
  else if(ex.id==='chlorine'){ // 3 of every 4 chlorine atoms are Cl-35
    for(let k=0;k<12;k++){ const heavy=k%4===3, x=vx+60+(k%6)*60, y=vy+80+Math.floor(k/6)*70, glow=Math.floor(t*2)%12===k;
      c.fillStyle=heavy?'#2e7d32':'#9ccc65'; c.beginPath(); c.arc(x,y,heavy?22:19,0,7); c.fill(); if(glow){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.stroke(); }
      c.fillStyle='#111'; c.font='800 12px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(heavy?'37':'35',x,y); }
    label(c,tx('c.ratio'),vx+vw/2,vy+26,THEME.good,14); label(c,'(75 × 35 + 25 × 37) ÷ 100 = 35.5',vx+vw/2,vy+212,THEME.ink,14); }
  else if(ex.id==='hydrogen'){ // H, D, T nuclei, and heavy-water ice sinking in ordinary water
    [['H',1,0],['D',1,1],['T',1,2]].forEach(([s,Z,N],i)=>{ const x=vx+60+i*70; mini(x,vy+80,Z,N); c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='center'; c.fillText(sup(Z+N)+s,x,vy+122); });
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(vx+270,vy+60,110,150); c.fillStyle='rgba(120,190,255,0.35)'; c.fillRect(vx+271,vy+90,108,119);
    const y=vy+100+clamp((t%5)/3,0,1)*80; c.fillStyle='rgba(230,245,255,0.9)'; c.fillRect(vx+305,y,40,28); c.fillStyle='#111'; c.font='800 12px '+CF; c.fillText('D₂O',vx+325,y+15);
    label(c,tx('c.d2o'),vx+vw/2,vy+26,THEME.vel,14); }
  else if(ex.id==='isobar'){ // isobars: same A, neighbouring Z (live), e.g. ⁴⁰Ar, ⁴⁰K, ⁴⁰Ca
    const zs=isoZ(p.Z,r.A), hl=Math.floor(t*1.2)%Math.max(1,zs.length);
    zs.forEach((z,i)=>{ const x=vx+vw*(i+1)/(zs.length+1), y=vy+110; if(t<999&&i===hl){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(x,y,40,0,7); c.stroke(); }
      mini(x,y,z,r.A-z); c.fillStyle=THEME.ink; c.font='800 17px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(sup(r.A)+SYM[z-1],x,y+60); c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText('Z = '+z,x,y+82); });
    if(r.A===40) { c.font='26px '+CF; c.fillText('🍌',vx+30,vy+200); }
    label(c,tx('c.isob',{A:r.A}),vx+vw/2,vy+26,THEME.gold,14); }
  else if(ex.id==='thomson'){ // Thomson: electron beam bent by charged plates, and the plum-pudding atom
    const bx=vx+110, by=vy+130; c.fillStyle='rgba(255,138,128,0.45)'; c.beginPath(); c.arc(bx,by,74,0,7); c.fill(); c.strokeStyle='#ef5350'; c.lineWidth=2; c.stroke();
    c.fillStyle='#ffebee'; c.font='900 18px '+CF; c.textAlign='center'; c.textBaseline='middle'; for(let k=0;k<7;k++){ const a=k*0.9+0.4, rr2=k%2?48:24; c.fillText('+',bx+rr2*Math.cos(a),by+rr2*Math.sin(a)); }
    const ne=clamp(p.e,1,12); for(let k=0;k<ne;k++){ const a=k*2.39996, rr2=14+52*Math.sqrt((k+0.5)/ne); c.fillStyle=THEME.vel; c.beginPath(); c.arc(bx+rr2*Math.cos(a)+1.5*Math.sin(t*5+k),by+rr2*Math.sin(a)+1.5*Math.cos(t*4+k),5,0,7); c.fill(); }
    label(c,tx('c.pud'),bx,vy+222,'#ef5350',13);
    const tx0=vx+230, tx1=vx+400, ty=vy+120; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.ellipse(tx0+10,ty,18,26,0,0,7); c.stroke(); c.strokeRect(tx0+28,ty-14,tx1-tx0-40,28);
    c.fillStyle='#ef5350'; c.fillRect(tx0+60,ty-34,60,6); c.fillStyle=THEME.vel; c.fillRect(tx0+60,ty+28,60,6); c.font='800 12px '+CF; c.fillStyle=THEME.ink; c.fillText('+',tx0+90,ty-44); c.fillText('−',tx0+90,ty+46);
    for(let k=0;k<6;k++){ const u=t>=999?k/6:((t*0.8+k/6)%1), x=tx0+14+u*(tx1-tx0-30), dy=x>tx0+60?-Math.min(1,(x-tx0-60)/80)*Math.min(1,(x-tx0-60)/80)*12:0; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x,ty+dy,3.5,0,7); c.fill(); }
    label(c,tx('c.beam'),vx+315,vy+200,THEME.vel,13); label(c,tx('c.thom')+' · e⁻',vx+vw/2,vy+26,THEME.ink,14); }
  else { // a salt crystal: Na⁺ and Cl⁻ in a grid; an electron hops from Na to Cl
    for(let i=0;i<5;i++) for(let j=0;j<4;j++){ const na=(i+j)%2===0, x=vx+70+i*48, y=vy+70+j*40; c.fillStyle=na?'#b39ddb':'#9ccc65'; c.beginPath(); c.arc(x,y,na?12:17,0,7); c.fill();
      c.fillStyle='#111'; c.font='800 11px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(na?'Na⁺':'Cl⁻',x,y); }
    const u=(t*0.6)%1; c.fillStyle='#b39ddb'; c.beginPath(); c.arc(vx+340,vy+90,16,0,7); c.fill(); c.fillStyle='#9ccc65'; c.beginPath(); c.arc(vx+340,vy+180,20,0,7); c.fill();
    c.fillStyle='#111'; c.font='800 12px '+CF; c.fillText('Na',vx+340,vy+90); c.fillText('Cl',vx+340,vy+180);
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(vx+340+18*Math.sin(u*6.28),vy+108+u*52,5,0,7); c.fill();
    label(c,tx('c.lat'),vx+vw/2,vy+26,'#b39ddb',14); }
},
problems(p,r){
  const cur={from:true,q:tx('q1',{Z:p.Z,N:p.N,e:p.e}),steps:[`A = Z + N = ${p.Z} + ${p.N} = ${r.A}`,tx('s1b',{Z:p.Z,e:p.e,q:qs(r.q)})],ans:`${r.s}-${r.A} (${r.ion}): A = ${r.A}, ${qs(r.q)}`};
  const [s2,Z2,A2]=pick([['O',8,16],['O',8,18],['Na',11,23],['Mg',12,24],['Al',13,27],['P',15,31],['S',16,32],['K',19,39],['Ca',20,40],['Fe',26,56],['U',92,235],['U',92,238],['C',6,14],['N',7,15],['Ar',18,40]]);
  const q2={q:tx('q2',{s:s2,A:A2,Z:Z2}),steps:[tx('s2a'),`N = ${A2} − ${Z2} = ${A2-Z2}`],ans:tx('a2',{N:A2-Z2})};
  const [a1,a2,p1]=pick([[35,37,75],[10,11,20],[79,81,50],[63,65,70],[69,71,60],[6,7,10],[24,26,80],[107,109,52]]), p2=100-p1, av=(a1*p1+a2*p2)/100;
  const q3={q:tx('q3',{A1:a1,A2:a2,p1,p2}),steps:[tx('s3a'),`(${a1} × ${p1} + ${a2} × ${p2}) ÷ 100 = ${fmt(av,2)}`],ans:`≈ ${fmt(av,2)} u`};
  const [s4,Z4,e4]=pick([['Mg',12,10],['O',8,10],['Cl',17,18],['Al',13,10],['K',19,18],['Ca',20,18],['S',16,18],['F',9,10],['Li',3,2],['N',7,10]]), q4c=Z4-e4, sh4=shells(e4).join(', ');
  const q4={q:tx('q4',{Z:Z4,e:e4}),steps:[tx('s1b',{Z:Z4,e:e4,q:qs(q4c)}),tx('s4b',{sh:sh4})],ans:`${ionOf(s4,q4c)}: ${qs(q4c)} · ${sh4}`};
  // isotopes, isobars or isotones?
  const [Z5a,A5a,Z5b,A5b]=pick([[6,14,7,14],[18,40,20,40],[17,35,17,37],[6,12,6,13],[6,14,8,16],[19,40,20,40],[1,3,2,3],[1,1,1,2],[7,15,8,16]]);
  const K5=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'], k5=Z5a===Z5b?'iso':A5a===A5b?'bar':'ton', nm5=(Z,A)=>sup(A)+K5[Z-1];
  const q5={q:tx('q5',{A:nm5(Z5a,A5a),B:nm5(Z5b,A5b)}),steps:[`Z: ${Z5a}, ${Z5b} · A: ${A5a}, ${A5b} · N: ${A5a-Z5a}, ${A5b-Z5b}`,tx('k.'+k5)],ans:tx('k.'+k5)};
  // Planck: energy of one photon
  const l6=pick([400,450,500,589,656,700]), nu6=3e8/(l6*1e-9), E6=6.626e-34*nu6;
  const q6={q:tx('q6',{l:l6}),steps:['E = hν = hc ÷ λ',`ν = 3 × 10⁸ ÷ (${l6} × 10⁻⁹) = ${sci(nu6)} Hz`,`E = 6.626 × 10⁻³⁴ × ${sci(nu6)} = ${sci(E6)} J = ${fmt(E6/1.602e-19,2)} eV`],ans:`E = ${sci(E6)} J ≈ ${fmt(E6/1.602e-19,2)} eV`};
  // photoelectric effect: is the photon energy above the work function?
  const [m7,w7]=pick([['K',2.25],['Na',2.3],['Li',2.42],['Mg',3.7]]), l7=pick([300,350,400,450]), E7=1240/l7, k7=E7-w7;
  const q7={q:tx('q7',{l:l7,m:m7,w:fmt(w7,2)}),steps:[`E = hc ÷ λ = 1240 ÷ ${l7} = ${fmt(E7,2)} eV`,tx(k7>0?'s7y':'s7n',{E:fmt(E7,2),w:fmt(w7,2),k:fmt(k7,2)})],ans:tx(k7>0?'a7y':'a7n',{k:fmt(k7,2)})};
  // Heisenberg: least uncertainty in an electron's speed
  const [dx8,d8]=pick([[1e-10,'0.1 nm'],[1e-9,'1 nm'],[5e-11,'50 pm'],[2e-10,'0.2 nm']]), v8=6.626e-34/(4*Math.PI*9.11e-31*dx8);
  const q8={q:tx('q8',{d:d8}),steps:['Δx × m × Δv ≥ h ÷ 4π',`Δv ≥ 6.626 × 10⁻³⁴ ÷ (4π × 9.11 × 10⁻³¹ × ${sci(dx8)}) = ${sci(v8)} m/s`,tx('s8c')],ans:`Δv ≥ ${sci(v8)} m/s`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){ const KW=x.KW, P=Object.assign({},x.p), pcs=[];
  nums.forEach(n=>{ const before=x.raw[n.at-1]||' ';
    if(n.v<0&&/[^\s\d]/.test(before)){ const A=-n.v, Z=P.Z, A1=Z+P.N; n.kind=n.kind||'used';   // carbon-14, Cl-37: a mass number after a hyphen
      if(A>A1&&A-Z<=30){ P.N2=A-Z; setP('N2',A-Z,tx('und.A',{s:SYM[Z-1],A,N:A-Z})); } else if(A<A1&&A>=Z){ P.N=A-Z; setP('N',A-Z,tx('und.A',{s:SYM[Z-1],A,N:A-Z})); } return; }
    const a=after(x,n);
    if(a.startsWith('%')){ pcs.push(n.v); n.kind='used'; }
    else if(starts(a,KW.pro)){ P.Z=n.v; setP('Z',n.v); n.kind='used'; }
    else if(starts(a,KW.neu)){ P.N=n.v; setP('N',n.v); n.kind='used'; }
    else if(starts(a,KW.ele)){ setP('e',n.v); n.kind='used'; } });
  if(pcs.length) setP('pc',pcs[pcs.length-1]); },
tests:[
  ["en","carbon-12 and carbon-14 dating of an old bone","carbon",{"Z":6,"N":6,"N2":8}],
  ["en","Heisenberg uncertainty principle and Planck's quantum theory","carbon",{}],
  ["en","chlorine-35 and chlorine-37 with 25% chlorine-37: average atomic mass","chlorine",{"Z":17,"N":18,"N2":20,"pc":25}],
  ["en","heavy water: deuterium has 1 proton and 1 neutron","hydrogen",{"Z":1,"N":1}],
  ["en","sodium ion in salt: 11 protons, 12 neutrons, 10 electrons","sodium",{"Z":11,"N":12,"e":10}],
  ["es","isótopos del cloro: 25% de cloro-37, masa atómica media","chlorine",{"N2":20,"pc":25}],
  ["es","datación por carbono-14 de un fósil","carbon",{"Z":6,"N2":8}],
  ["hi","भारी जल: ड्यूटेरियम में 1 प्रोटॉन और 1 न्यूट्रॉन","hydrogen",{"Z":1,"N":1}],
  ["hi","कार्बन-14 से काल-निर्धारण","carbon",{"Z":6,"N2":8}],
  ["te","ఉప్పులో సోడియం అయాన్: 11 ప్రోటాన్లు, 10 ఎలక్ట్రాన్లు","sodium",{"Z":11,"e":10}],
  ["te","క్లోరిన్ సమస్థానీయాలు 25% క్లోరిన్-37","chlorine",{"N2":20,"pc":25}],
  ["ta","கனநீர் டியூட்டிரியம் 1 புரோட்டான் 1 நியூட்ரான்","hydrogen",{"Z":1,"N":1}],
  ["ta","கார்பன்-14 காலக்கணிப்பு","carbon",{"Z":6,"N2":8}],
  ["kn","ಕ್ಲೋರಿನ್ ಸಮಸ್ಥಾನಿಗಳು: 25% ಕ್ಲೋರಿನ್-37","chlorine",{"N2":20,"pc":25}],
  ["kn","ಉಪ್ಪಿನಲ್ಲಿ ಸೋಡಿಯಂ ಅಯಾನು 11 ಪ್ರೋಟಾನ್ 12 ನ್ಯೂಟ್ರಾನ್ 10 ಎಲೆಕ್ಟ್ರಾನ್","sodium",{"Z":11,"N":12,"e":10}],
  ["en","isobars: argon-40, potassium-40 and calcium-40 have the same mass number","isobar",{"Z":18,"N":22}],
  ["en","Thomson's plum pudding model of the atom","thomson",{"Z":8,"N":8}],
  ["es","isóbaros: argón-40 y potasio-40","isobar",{"Z":18,"N":22}],
  ["es","modelo del pudín de pasas de Thomson","thomson",{"Z":8}],
  ["hi","समभारिक: आर्गन-40 और पोटैशियम-40","isobar",{"Z":18,"N":22}],
  ["hi","थॉमसन का प्लम पुडिंग मॉडल","thomson",{"Z":8}],
  ["te","ఐసోబార్‌లు: ఆర్గాన్-40, పొటాషియం-40","isobar",{"Z":18,"N":22}],
  ["te","థామ్సన్ ప్లమ్ పుడ్డింగ్ నమూనా","thomson",{"Z":8}],
  ["ta","ஐசோபார்கள்: ஆர்கான்-40, பொட்டாசியம்-40","isobar",{"Z":18,"N":22}],
  ["ta","தாம்சனின் பிளம் புட்டிங் மாதிரி","thomson",{"Z":8}],
  ["kn","ಸಮಭಾರಿಗಳು: ಆರ್ಗಾನ್-40 ಮತ್ತು ಪೊಟ್ಯಾಸಿಯಂ-40","isobar",{"Z":18,"N":22}],
  ["kn","ಥಾಮ್ಸನ್‌ನ ಪ್ಲಮ್ ಪುಡ್ಡಿಂಗ್ ಮಾದರಿ","thomson",{"Z":8}]
],
i18n:{
 en:{
  "sw.el1":"hydrogen","sw.el2":"helium","sw.el3":"lithium","sw.el4":"beryllium","sw.el5":"boron","sw.el6":"carbon","sw.el7":"nitrogen","sw.el8":"oxygen","sw.el9":"fluorine","sw.el10":"neon","sw.el11":"sodium","sw.el12":"magnesium","sw.el13":"aluminium","sw.el14":"silicon","sw.el15":"phosphorus","sw.el16":"sulfur","sw.el17":"chlorine","sw.el18":"argon","sw.el19":"potassium","sw.el20":"calcium","sw.p1":"{n} proton","sw.pN":"{n} protons","sw.n1":"{n} neutron","sw.nN":"{n} neutrons","sw.e1":"{n} electron","sw.eN":"{n} electrons","sw.i.carbon":"Scientists find the age of old bones by looking at their carbon atoms.","sw.i.chlorine":"Chlorine is a mix of two kinds of chlorine atom.","sw.i.hydrogen":"Hydrogen is the lightest atom, but it also has heavier versions.","sw.i.sodium":"In table salt, sodium is found as a charged atom.","sw.i.isobar":"Bananas hold a little potassium-40, which slowly turns into argon-40 or calcium-40.","sw.i.thomson":"An old TV tube fires a beam of electrons: that is how the electron was found.","sw.has":"The atom on the board has {p}, {n} and {e}.","sw.idea":"An <b>atom</b> has a tiny centre of <b>protons</b> (+) and neutrons (no charge), with <b>electrons</b> (−) whizzing around in layers. The number of protons decides the element.","sw.z1":"{Z} proton means it is {nm} ({s}). Mass number = protons + neutrons = {Z} + {N} = <b>{A}</b>, so this is {nm}-{A}.","sw.zN":"{Z} protons means it is {nm} ({s}). Mass number = protons + neutrons = {Z} + {N} = <b>{A}</b>, so this is {nm}-{A}.","sw.neutral":"{p} and {e}: the + and − charges cancel, so the atom is <b>neutral</b>. Electrons in each layer: {sh}.","sw.lost1":"Charge = protons − electrons = {Z} − {e} = {q}. It has lost {d} electron, so it is a charged atom (an <b>ion</b>), {ion}.","sw.lostN":"Charge = protons − electrons = {Z} − {e} = {q}. It has lost {d} electrons, so it is a charged atom (an <b>ion</b>), {ion}.","sw.gain1":"Charge = protons − electrons = {Z} − {e} = {q}. It has gained {d} electron, so it is a charged atom (an <b>ion</b>), {ion}.","sw.gainN":"Charge = protons − electrons = {Z} − {e} = {q}. It has gained {d} electrons, so it is a charged atom (an <b>ion</b>), {ion}.","sw.iso":"An <b>isotope</b> is the same element with a different number of neutrons: {nm}-{A2} has {N2}.","sw.isoMix":"Mix in {pc}% of it and the average mass becomes {avg}.","sw.isobar":"Same mass number but different protons (<b>isobars</b>): {nm}-{A}, {list} are different elements that weigh the same.","sw.try":"Try it: change the electrons to change the charge; change the protons to change the element.",
  "ex.isobar":"🍌 Isobars: argon-40, potassium-40, calcium-40",
  "ex.thomson":"📺 Thomson's electron & plum-pudding atom",
  "t4.isobar":"Bananas contain a little potassium-40, which slowly turns into argon-40 or calcium-40: three isobars with A = 40. Geologists date old rocks by the argon-40 that builds up.",
  "t4.thomson":"In an old TV tube a beam of electrons is bent by charged plates: Thomson (1897) measured e/m this way and found the electron. He pictured the atom as a ball of positive charge with its {e} electrons dotted in it, like plums in a pudding.",
  "c.isob":"isobars: same A = {A}, different Z",
  "c.pud":"Thomson: plum pudding",
  "c.beam":"the electron beam bends",
  "c.thom":"Thomson 1897",
  "t5":"Isotopes share Z; isobars share A. {s}-{A} and {iso} all have A = {A} but different Z, so they are different elements with different chemistry.",
  "t5n":"Isotopes share Z; isobars share A (like argon-40 and calcium-40). No other element on this board has A = {A} next to {s}.",
  "t6":"Models of the atom: Thomson (1897) found the electron and pictured a plum pudding; Rutherford's gold-foil experiment (1911) found a tiny, heavy, positive nucleus; Bohr (1913) put the electrons in fixed shells, here {sh}.",
  "t7":"Planck's quantum theory: energy is given out or taken in only in packets (quanta), E = hν with h = 6.626 × 10⁻³⁴ J s. Einstein used it for the photoelectric effect: light below a threshold frequency ejects no electrons from a metal, however bright it is.",
  "t8":"Dual behaviour: de Broglie gave every moving particle a wavelength, λ = h ÷ mv. Heisenberg's uncertainty principle, Δx × Δp ≥ h ÷ 4π, says an electron's exact position and speed cannot both be known, so we speak of orbitals (where it is likely to be), not exact orbits.",
  "q5":"Are {A} and {B} isotopes, isobars or isotones?",
  "k.iso":"isotopes (same Z, different A)",
  "k.bar":"isobars (same A, different Z)",
  "k.ton":"isotones (same N = A − Z)",
  "q6":"Planck: light of wavelength {l} nm comes in photons. Find its frequency and the energy of one photon in J and in eV (h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s).",
  "q7":"In a teacher's photocell demo, light of {l} nm falls on clean {m} metal (work function W₀ = {w} eV). Are electrons emitted? If so, with what maximum kinetic energy?",
  "s7y":"E = {E} eV > W₀ = {w} eV, so electrons are emitted: KE = {E} − {w} = {k} eV",
  "s7n":"E = {E} eV < W₀ = {w} eV: below the threshold, so no electrons, however bright the light",
  "a7y":"yes · KE(max) = {k} eV",
  "a7n":"no electrons are emitted",
  "q8":"An electron is confined to a region {d} wide, about the size of an atom. By Heisenberg's uncertainty principle, what is the least uncertainty in its speed? (m = 9.11 × 10⁻³¹ kg)",
  "s8c":"So huge an uncertainty means the electron has no exact path: we use orbitals",
  "name":"Atomic Structure & Isotopes",
  "fsub":"A = mass number, Z = atomic number (protons), N = neutrons; charge = protons − electrons; average mass = Σ(A × %) ÷ 100",
  "idea":"Protons and neutrons sit in the tiny nucleus; electrons move in shells around it. The number of protons decides the element. Atoms of one element with different numbers of neutrons are isotopes: same chemistry, different mass.",
  "p.Z":"protons (atomic number Z)","p.N":"neutrons N","p.e":"electrons","p.N2":"neutrons in isotope 2","p.pc":"share of isotope 2",
  "ex.carbon":"🦴 Carbon-12 vs carbon-14 dating","ex.chlorine":"🧪 Chlorine: average mass 35.5","ex.hydrogen":"💧 Hydrogen isotopes: heavy water","ex.sodium":"🧂 Sodium ion in table salt",
  "v.el":"element","v.A":"mass number A = Z + N","v.q":"charge","v.sh":"electron shells","v.iso2":"isotope 2","v.avg":"average atomic mass",
  "t1":"{s}-{A}: {Z} protons + {N} neutrons = mass number {A}. Its {e} electrons sit in shells {sh}.",
  "t2n":"Protons = electrons, so the atom is neutral (charge 0).",
  "t2p":"It has {d} more protons than electrons, so it is a positive ion, {ion}: it has lost {d} electron(s).",
  "t2m":"It has {d} more electrons than protons, so it is a negative ion, {ion}: it has gained {d} electron(s).",
  "t3":"Ask: two atoms both have {Z} protons but different numbers of neutrons. Are they the same element? (Yes: same Z, same chemistry, only the mass differs. They are isotopes.)",
  "t4.carbon":"Living things keep taking in carbon-14; after death it halves every 5730 years, so the amount left in a bone or wood tells its age. Board average: {avg}.",
  "t4.chlorine":"{p1}% {s}-{A} and {pc}% {s}-{A2} average to {avg}. Natural chlorine is about 75% Cl-35 and 25% Cl-37, so the periodic table shows 35.5, not a whole number.",
  "t4.hydrogen":"Deuterium (1 proton + 1 neutron) makes heavy water. Two {s}-{A2} atoms with one oxygen-16: 2 × {A2} + 16 = {mw} g/mol (ordinary water: 18). India's nuclear reactors use heavy water to slow neutrons.",
  "t4.sodium":"Sodium (2, 8, 1) gives its outer electron to chlorine and becomes Na⁺ (2, 8): that is the sodium in table salt. On the board: {e} electrons, charge {q}.",
  "c.p":"protons","c.n":"neutrons","c.e":"electrons","c.i1":"isotope 1","c.i2":"isotope 2","c.avg":"average {a}",
  "c.half":"C-14 halves every 5730 years","c.ratio":"3 in 4 atoms are Cl-35","c.d2o":"H, D, T · heavy ice sinks","c.lat":"salt crystal: Na⁺ and Cl⁻",
  "und.A":"{s}-{A} → {N} neutrons",
  "q1":"On the board: an atom with {Z} protons, {N} neutrons and {e} electrons. Find its mass number and its charge.",
  "s1b":"charge = protons − electrons = {Z} − {e} = {q}",
  "q2":"{s}-{A} has atomic number {Z}. How many neutrons are in its nucleus?",
  "s2a":"mass number = protons + neutrons, so N = A − Z",
  "a2":"{N} neutrons",
  "q3":"An element has two isotopes: mass {A1} ({p1}%) and mass {A2} ({p2}%). Find its average atomic mass.",
  "s3a":"average = (mass × % + mass × %) ÷ 100",
  "q4":"An ion has {Z} protons and {e} electrons. What is its charge, and how are its electrons arranged in shells?",
  "s4b":"Fill the shells 2, 8, 8 … in order: {sh}"
 },
 es:{
  "sw.el1":"hidrógeno","sw.el2":"helio","sw.el3":"litio","sw.el4":"berilio","sw.el5":"boro","sw.el6":"carbono","sw.el7":"nitrógeno","sw.el8":"oxígeno","sw.el9":"flúor","sw.el10":"neón","sw.el11":"sodio","sw.el12":"magnesio","sw.el13":"aluminio","sw.el14":"silicio","sw.el15":"fósforo","sw.el16":"azufre","sw.el17":"cloro","sw.el18":"argón","sw.el19":"potasio","sw.el20":"calcio","sw.p1":"{n} protón","sw.pN":"{n} protones","sw.n1":"{n} neutrón","sw.nN":"{n} neutrones","sw.e1":"{n} electrón","sw.eN":"{n} electrones","sw.i.carbon":"Los científicos averiguan la edad de los huesos antiguos mirando sus átomos de carbono.","sw.i.chlorine":"El cloro es una mezcla de dos clases de átomos de cloro.","sw.i.hydrogen":"El hidrógeno es el átomo más ligero, pero también tiene versiones más pesadas.","sw.i.sodium":"En la sal de mesa, el sodio está como un átomo con carga.","sw.i.isobar":"Los plátanos tienen un poco de potasio-40, que poco a poco se convierte en argón-40 o calcio-40.","sw.i.thomson":"Un tubo de televisor antiguo dispara un haz de electrones: así se descubrió el electrón.","sw.has":"El átomo del tablero tiene {p}, {n} y {e}.","sw.idea":"Un <b>átomo</b> tiene un centro diminuto de <b>protones</b> (+) y neutrones (sin carga), con <b>electrones</b> (−) girando a su alrededor en capas. El número de protones decide el elemento.","sw.z1":"{Z} protón significa que es {nm} ({s}). Número másico = protones + neutrones = {Z} + {N} = <b>{A}</b>, así que es {nm}-{A}.","sw.zN":"{Z} protones significa que es {nm} ({s}). Número másico = protones + neutrones = {Z} + {N} = <b>{A}</b>, así que es {nm}-{A}.","sw.neutral":"{p} y {e}: las cargas + y − se anulan, así que el átomo es <b>neutro</b>. Electrones en cada capa: {sh}.","sw.lost1":"Carga = protones − electrones = {Z} − {e} = {q}. Ha perdido {d} electrón, así que es un átomo con carga (un <b>ion</b>), {ion}.","sw.lostN":"Carga = protones − electrones = {Z} − {e} = {q}. Ha perdido {d} electrones, así que es un átomo con carga (un <b>ion</b>), {ion}.","sw.gain1":"Carga = protones − electrones = {Z} − {e} = {q}. Ha ganado {d} electrón, así que es un átomo con carga (un <b>ion</b>), {ion}.","sw.gainN":"Carga = protones − electrones = {Z} − {e} = {q}. Ha ganado {d} electrones, así que es un átomo con carga (un <b>ion</b>), {ion}.","sw.iso":"Un <b>isótopo</b> es el mismo elemento con otro número de neutrones: {nm}-{A2} tiene {N2}.","sw.isoMix":"Si se mezcla un {pc}% de él, la masa media pasa a ser {avg}.","sw.isobar":"Mismo número másico pero distintos protones (<b>isóbaros</b>): {nm}-{A}, {list} son elementos distintos que pesan lo mismo.","sw.try":"Pruébalo: cambia los electrones para cambiar la carga; cambia los protones para cambiar el elemento.",
  "ex.isobar":"🍌 Isóbaros: argón-40, potasio-40, calcio-40",
  "ex.thomson":"📺 El electrón de Thomson y el átomo de pudín",
  "t4.isobar":"Los plátanos contienen un poco de potasio-40, que se transforma lentamente en argón-40 o calcio-40: tres isóbaros con A = 40. Los geólogos fechan rocas antiguas por el argón-40 acumulado.",
  "t4.thomson":"En un televisor antiguo de tubo, un haz de electrones se curva entre placas cargadas: así midió Thomson (1897) e/m y descubrió el electrón. Imaginó el átomo como una bola de carga positiva con sus {e} electrones incrustados, como pasas en un pudín.",
  "c.isob":"isóbaros: igual A = {A}, distinto Z",
  "c.pud":"Thomson: pudín de pasas",
  "c.beam":"el haz de electrones se curva",
  "c.thom":"Thomson, 1897",
  "t5":"Los isótopos comparten Z; los isóbaros comparten A. {s}-{A} y {iso} tienen A = {A} pero distinto Z: son elementos distintos con química distinta.",
  "t5n":"Los isótopos comparten Z; los isóbaros comparten A (como argón-40 y calcio-40). Ningún otro elemento de esta pizarra junto a {s} tiene A = {A}.",
  "t6":"Modelos atómicos: Thomson (1897) descubrió el electrón e imaginó un pudín de pasas; el experimento de la lámina de oro de Rutherford (1911) halló un núcleo diminuto, pesado y positivo; Bohr (1913) colocó los electrones en capas fijas, aquí {sh}.",
  "t7":"Teoría cuántica de Planck: la energía se emite o absorbe solo en paquetes (cuantos), E = hν con h = 6,626 × 10⁻³⁴ J s. Einstein la usó para el efecto fotoeléctrico: la luz por debajo de una frecuencia umbral no arranca electrones de un metal, por intensa que sea.",
  "t8":"Comportamiento dual: de Broglie dio a toda partícula en movimiento una longitud de onda, λ = h ÷ mv. El principio de incertidumbre de Heisenberg, Δx × Δp ≥ h ÷ 4π, dice que no se pueden conocer a la vez la posición y la velocidad exactas de un electrón: por eso hablamos de orbitales (donde es probable hallarlo), no de órbitas exactas.",
  "q5":"¿Son {A} y {B} isótopos, isóbaros o isótonos?",
  "k.iso":"isótopos (igual Z, distinto A)",
  "k.bar":"isóbaros (igual A, distinto Z)",
  "k.ton":"isótonos (igual N = A − Z)",
  "q6":"Planck: la luz de longitud de onda {l} nm llega en fotones. Halla su frecuencia y la energía de un fotón en J y en eV (h = 6,626 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s).",
  "q7":"En una demostración del profesor con una fotocélula, luz de {l} nm incide sobre {m} metálico limpio (función de trabajo W₀ = {w} eV). ¿Se emiten electrones? Si es así, ¿con qué energía cinética máxima?",
  "s7y":"E = {E} eV > W₀ = {w} eV, así que se emiten electrones: Ec = {E} − {w} = {k} eV",
  "s7n":"E = {E} eV < W₀ = {w} eV: por debajo del umbral, no salen electrones por intensa que sea la luz",
  "a7y":"sí · Ec(máx) = {k} eV",
  "a7n":"no se emiten electrones",
  "q8":"Un electrón está confinado en una región de {d} de ancho, del tamaño de un átomo. Según el principio de incertidumbre de Heisenberg, ¿cuál es la mínima incertidumbre de su velocidad? (m = 9,11 × 10⁻³¹ kg)",
  "s8c":"Una incertidumbre tan grande significa que el electrón no tiene trayectoria exacta: usamos orbitales",
  "name":"Estructura atómica e isótopos",
  "fsub":"A = número másico, Z = número atómico (protones), N = neutrones; carga = protones − electrones; masa media = Σ(A × %) ÷ 100",
  "idea":"Los protones y neutrones están en el diminuto núcleo; los electrones se mueven en capas a su alrededor. El número de protones decide el elemento. Los átomos de un mismo elemento con distinto número de neutrones son isótopos: misma química, distinta masa.",
  "p.Z":"protones (número atómico Z)","p.N":"neutrones N","p.e":"electrones","p.N2":"neutrones del isótopo 2","p.pc":"proporción del isótopo 2",
  "ex.carbon":"🦴 Carbono-12 vs datación con carbono-14","ex.chlorine":"🧪 Cloro: masa media 35,5","ex.hydrogen":"💧 Isótopos del hidrógeno: agua pesada","ex.sodium":"🧂 Ion sodio en la sal de mesa",
  "v.el":"elemento","v.A":"número másico A = Z + N","v.q":"carga","v.sh":"capas de electrones","v.iso2":"isótopo 2","v.avg":"masa atómica media",
  "t1":"{s}-{A}: {Z} protones + {N} neutrones = número másico {A}. Sus {e} electrones están en las capas {sh}.",
  "t2n":"Protones = electrones, así que el átomo es neutro (carga 0).",
  "t2p":"Tiene {d} protones más que electrones, así que es un ion positivo, {ion}: ha perdido {d} electrón(es).",
  "t2m":"Tiene {d} electrones más que protones, así que es un ion negativo, {ion}: ha ganado {d} electrón(es).",
  "t3":"Pregunta: dos átomos tienen {Z} protones pero distinto número de neutrones. ¿Son el mismo elemento? (Sí: mismo Z, misma química, solo cambia la masa. Son isótopos.)",
  "t4.carbon":"Los seres vivos toman carbono-14 sin parar; al morir, se reduce a la mitad cada 5730 años, y lo que queda en un hueso o madera indica su edad. Media en la pizarra: {avg}.",
  "t4.chlorine":"{p1}% de {s}-{A} y {pc}% de {s}-{A2} dan una media de {avg}. El cloro natural es cerca de 75% Cl-35 y 25% Cl-37, por eso la tabla periódica muestra 35,5 y no un número entero.",
  "t4.hydrogen":"El deuterio (1 protón + 1 neutrón) forma agua pesada. Dos átomos de {s}-{A2} con un oxígeno-16: 2 × {A2} + 16 = {mw} g/mol (agua común: 18). Los reactores nucleares de la India usan agua pesada para frenar neutrones.",
  "t4.sodium":"El sodio (2, 8, 1) cede su electrón externo al cloro y queda como Na⁺ (2, 8): ese es el sodio de la sal de mesa. En la pizarra: {e} electrones, carga {q}.",
  "c.p":"protones","c.n":"neutrones","c.e":"electrones","c.i1":"isótopo 1","c.i2":"isótopo 2","c.avg":"media {a}",
  "c.half":"el C-14 se reduce a la mitad cada 5730 años","c.ratio":"3 de cada 4 átomos son Cl-35","c.d2o":"H, D, T · el hielo pesado se hunde","c.lat":"cristal de sal: Na⁺ y Cl⁻",
  "und.A":"{s}-{A} → {N} neutrones",
  "q1":"En la pizarra: un átomo con {Z} protones, {N} neutrones y {e} electrones. Halla su número másico y su carga.",
  "s1b":"carga = protones − electrones = {Z} − {e} = {q}",
  "q2":"El {s}-{A} tiene número atómico {Z}. ¿Cuántos neutrones hay en su núcleo?",
  "s2a":"número másico = protones + neutrones, así que N = A − Z",
  "a2":"{N} neutrones",
  "q3":"Un elemento tiene dos isótopos: masa {A1} ({p1}%) y masa {A2} ({p2}%). Halla su masa atómica media.",
  "s3a":"media = (masa × % + masa × %) ÷ 100",
  "q4":"Un ion tiene {Z} protones y {e} electrones. ¿Cuál es su carga y cómo se reparten sus electrones en capas?",
  "s4b":"Llena las capas 2, 8, 8 … en orden: {sh}"
 },
 hi:{
  "sw.el1":"हाइड्रोजन","sw.el2":"हीलियम","sw.el3":"लीथियम","sw.el4":"बेरिलियम","sw.el5":"बोरॉन","sw.el6":"कार्बन","sw.el7":"नाइट्रोजन","sw.el8":"ऑक्सीजन","sw.el9":"फ्लोरीन","sw.el10":"नियॉन","sw.el11":"सोडियम","sw.el12":"मैग्नीशियम","sw.el13":"ऐलुमिनियम","sw.el14":"सिलिकॉन","sw.el15":"फॉस्फोरस","sw.el16":"सल्फर","sw.el17":"क्लोरीन","sw.el18":"आर्गन","sw.el19":"पोटैशियम","sw.el20":"कैल्सियम","sw.p1":"{n} प्रोटॉन","sw.pN":"{n} प्रोटॉन","sw.n1":"{n} न्यूट्रॉन","sw.nN":"{n} न्यूट्रॉन","sw.e1":"{n} इलेक्ट्रॉन","sw.eN":"{n} इलेक्ट्रॉन","sw.i.carbon":"वैज्ञानिक पुरानी हड्डियों के कार्बन परमाणुओं को देखकर उनकी उम्र पता करते हैं।","sw.i.chlorine":"क्लोरीन दो तरह के क्लोरीन परमाणुओं का मिश्रण है।","sw.i.hydrogen":"हाइड्रोजन सबसे हल्का परमाणु है, पर इसके भारी रूप भी होते हैं।","sw.i.sodium":"खाने के नमक में सोडियम आवेश वाले परमाणु के रूप में होता है।","sw.i.isobar":"केले में थोड़ा पोटैशियम-40 होता है, जो धीरे-धीरे आर्गन-40 या कैल्सियम-40 में बदल जाता है।","sw.i.thomson":"पुराने टीवी की नली इलेक्ट्रॉनों की एक धार छोड़ती है: इसी से इलेक्ट्रॉन की खोज हुई।","sw.has":"बोर्ड वाले परमाणु में {p}, {n} और {e} हैं।","sw.idea":"<b>परमाणु</b> के बीच में एक नन्हा केंद्र होता है जिसमें <b>प्रोटॉन</b> (+) और न्यूट्रॉन (कोई आवेश नहीं) होते हैं, और <b>इलेक्ट्रॉन</b> (−) उसके चारों ओर परतों में घूमते हैं। प्रोटॉनों की संख्या तय करती है कि तत्व कौन-सा है।","sw.z1":"{Z} प्रोटॉन का मतलब है कि यह {nm} ({s}) है। द्रव्यमान संख्या = प्रोटॉन + न्यूट्रॉन = {Z} + {N} = <b>{A}</b>, इसलिए यह {nm}-{A} है।","sw.zN":"{Z} प्रोटॉन का मतलब है कि यह {nm} ({s}) है। द्रव्यमान संख्या = प्रोटॉन + न्यूट्रॉन = {Z} + {N} = <b>{A}</b>, इसलिए यह {nm}-{A} है।","sw.neutral":"{p} और {e}: + और − आवेश एक-दूसरे को काट देते हैं, इसलिए परमाणु <b>उदासीन</b> है। हर परत में इलेक्ट्रॉन: {sh}।","sw.lost1":"आवेश = प्रोटॉन − इलेक्ट्रॉन = {Z} − {e} = {q}। इसने {d} इलेक्ट्रॉन खोया है, इसलिए यह आवेश वाला परमाणु (<b>आयन</b>) है, {ion}।","sw.lostN":"आवेश = प्रोटॉन − इलेक्ट्रॉन = {Z} − {e} = {q}। इसने {d} इलेक्ट्रॉन खोए हैं, इसलिए यह आवेश वाला परमाणु (<b>आयन</b>) है, {ion}।","sw.gain1":"आवेश = प्रोटॉन − इलेक्ट्रॉन = {Z} − {e} = {q}। इसने {d} इलेक्ट्रॉन लिया है, इसलिए यह आवेश वाला परमाणु (<b>आयन</b>) है, {ion}।","sw.gainN":"आवेश = प्रोटॉन − इलेक्ट्रॉन = {Z} − {e} = {q}। इसने {d} इलेक्ट्रॉन लिए हैं, इसलिए यह आवेश वाला परमाणु (<b>आयन</b>) है, {ion}।","sw.iso":"<b>समस्थानिक</b> वही तत्व होता है, पर उसमें न्यूट्रॉनों की संख्या अलग होती है: {nm}-{A2} में {N2} न्यूट्रॉन हैं।","sw.isoMix":"इसका {pc}% मिलाइए तो औसत द्रव्यमान {avg} हो जाता है।","sw.isobar":"द्रव्यमान संख्या समान पर प्रोटॉन अलग (<b>समभारिक</b>): {nm}-{A}, {list} अलग-अलग तत्व हैं जिनका भार बराबर है।","sw.try":"करके देखिए: आवेश बदलने के लिए इलेक्ट्रॉन बदलिए; तत्व बदलने के लिए प्रोटॉन बदलिए।",
  "ex.isobar":"🍌 समभारिक: आर्गन-40, पोटैशियम-40, कैल्सियम-40",
  "ex.thomson":"📺 थॉमसन का इलेक्ट्रॉन और प्लम पुडिंग परमाणु",
  "t4.isobar":"केले में थोड़ा पोटैशियम-40 होता है, जो धीरे-धीरे आर्गन-40 या कैल्सियम-40 में बदलता है: A = 40 वाले तीन समभारिक। भूवैज्ञानिक जमा हुए आर्गन-40 से पुरानी चट्टानों की आयु निकालते हैं।",
  "t4.thomson":"पुराने टीवी की नली में इलेक्ट्रॉन पुंज आवेशित प्लेटों के बीच मुड़ता है: थॉमसन (1897) ने इसी तरह e/m मापा और इलेक्ट्रॉन खोजा। उन्होंने परमाणु को धनावेश की गेंद माना जिसमें {e} इलेक्ट्रॉन धँसे हों, जैसे पुडिंग में किशमिश।",
  "c.isob":"समभारिक: समान A = {A}, भिन्न Z",
  "c.pud":"थॉमसन: प्लम पुडिंग",
  "c.beam":"इलेक्ट्रॉन पुंज मुड़ता है",
  "c.thom":"थॉमसन, 1897",
  "t5":"समस्थानिकों का Z समान होता है; समभारिकों का A समान। {s}-{A} और {iso} सबका A = {A} है पर Z भिन्न है, इसलिए ये अलग-अलग तत्व हैं, जिनका रसायन भी अलग है।",
  "t5n":"समस्थानिकों का Z समान होता है; समभारिकों का A समान (जैसे आर्गन-40 और कैल्सियम-40)। इस बोर्ड पर {s} के पास A = {A} वाला कोई दूसरा तत्व नहीं है।",
  "t6":"परमाणु के मॉडल: थॉमसन (1897) ने इलेक्ट्रॉन खोजा और प्लम पुडिंग मॉडल दिया; रदरफोर्ड के स्वर्ण-पन्नी प्रयोग (1911) ने छोटा, भारी, धनावेशित नाभिक खोजा; बोर (1913) ने इलेक्ट्रॉनों को निश्चित कोशों में रखा, यहाँ {sh}।",
  "t7":"प्लांक का क्वांटम सिद्धांत: ऊर्जा केवल पैकेटों (क्वांटा) में उत्सर्जित या अवशोषित होती है, E = hν, जहाँ h = 6.626 × 10⁻³⁴ J s। आइंस्टाइन ने इसी से प्रकाश-विद्युत प्रभाव समझाया: देहली आवृत्ति से कम आवृत्ति का प्रकाश, चाहे कितना भी तेज़ हो, धातु से इलेक्ट्रॉन नहीं निकालता।",
  "t8":"द्वैत व्यवहार: दे ब्रॉग्ली ने हर गतिशील कण को तरंगदैर्ध्य दिया, λ = h ÷ mv। हाइज़ेनबर्ग का अनिश्चितता सिद्धांत, Δx × Δp ≥ h ÷ 4π, कहता है कि इलेक्ट्रॉन की सटीक स्थिति और वेग एक साथ नहीं जाने जा सकते, इसलिए हम कक्षकों (जहाँ इसके मिलने की संभावना है) की बात करते हैं, सटीक कक्षाओं की नहीं।",
  "q5":"{A} और {B} समस्थानिक हैं, समभारिक हैं या समन्यूट्रॉनिक?",
  "k.iso":"समस्थानिक (समान Z, भिन्न A)",
  "k.bar":"समभारिक (समान A, भिन्न Z)",
  "k.ton":"समन्यूट्रॉनिक (समान N = A − Z)",
  "q6":"प्लांक: {l} nm तरंगदैर्ध्य का प्रकाश फोटॉनों के रूप में आता है। इसकी आवृत्ति और एक फोटॉन की ऊर्जा J और eV में ज्ञात कीजिए (h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s)।",
  "q7":"शिक्षक के फोटो-सेल प्रदर्शन में {l} nm का प्रकाश साफ़ {m} धातु पर पड़ता है (कार्य फलन W₀ = {w} eV)। क्या इलेक्ट्रॉन निकलते हैं? यदि हाँ, तो अधिकतम गतिज ऊर्जा कितनी है?",
  "s7y":"E = {E} eV > W₀ = {w} eV, इसलिए इलेक्ट्रॉन निकलते हैं: गतिज ऊर्जा = {E} − {w} = {k} eV",
  "s7n":"E = {E} eV < W₀ = {w} eV: देहली से नीचे, इसलिए प्रकाश कितना भी तेज़ हो, इलेक्ट्रॉन नहीं निकलते",
  "a7y":"हाँ · अधिकतम गतिज ऊर्जा = {k} eV",
  "a7n":"कोई इलेक्ट्रॉन नहीं निकलता",
  "q8":"एक इलेक्ट्रॉन {d} चौड़े क्षेत्र में बंद है, लगभग एक परमाणु के आकार का। हाइज़ेनबर्ग के अनिश्चितता सिद्धांत से इसके वेग में न्यूनतम अनिश्चितता कितनी है? (m = 9.11 × 10⁻³¹ kg)",
  "s8c":"इतनी बड़ी अनिश्चितता का अर्थ है कि इलेक्ट्रॉन का कोई सटीक पथ नहीं: इसलिए हम कक्षकों का प्रयोग करते हैं",
  "name":"परमाणु संरचना और समस्थानिक",
  "fsub":"A = द्रव्यमान संख्या, Z = परमाणु संख्या (प्रोटॉन), N = न्यूट्रॉन; आवेश = प्रोटॉन − इलेक्ट्रॉन; औसत द्रव्यमान = Σ(A × %) ÷ 100",
  "idea":"प्रोटॉन और न्यूट्रॉन छोटे से नाभिक में होते हैं; इलेक्ट्रॉन उसके चारों ओर कोशों में घूमते हैं। प्रोटॉनों की संख्या तत्व तय करती है। एक ही तत्व के अलग न्यूट्रॉन संख्या वाले परमाणु समस्थानिक हैं: रसायन वही, द्रव्यमान अलग।",
  "p.Z":"प्रोटॉन (परमाणु संख्या Z)","p.N":"न्यूट्रॉन N","p.e":"इलेक्ट्रॉन","p.N2":"समस्थानिक 2 के न्यूट्रॉन","p.pc":"समस्थानिक 2 का अंश",
  "ex.carbon":"🦴 कार्बन-12 और कार्बन-14 से काल-निर्धारण","ex.chlorine":"🧪 क्लोरीन: औसत द्रव्यमान 35.5","ex.hydrogen":"💧 हाइड्रोजन के समस्थानिक: भारी जल","ex.sodium":"🧂 नमक में सोडियम आयन",
  "v.el":"तत्व","v.A":"द्रव्यमान संख्या A = Z + N","v.q":"आवेश","v.sh":"इलेक्ट्रॉन कोश","v.iso2":"समस्थानिक 2","v.avg":"औसत परमाणु द्रव्यमान",
  "t1":"{s}-{A}: {Z} प्रोटॉन + {N} न्यूट्रॉन = द्रव्यमान संख्या {A}। इसके {e} इलेक्ट्रॉन कोशों {sh} में हैं।",
  "t2n":"प्रोटॉन = इलेक्ट्रॉन, इसलिए परमाणु उदासीन है (आवेश 0)।",
  "t2p":"इसमें इलेक्ट्रॉनों से {d} प्रोटॉन अधिक हैं, इसलिए यह धन आयन {ion} है: इसने {d} इलेक्ट्रॉन खोए हैं।",
  "t2m":"इसमें प्रोटॉनों से {d} इलेक्ट्रॉन अधिक हैं, इसलिए यह ऋण आयन {ion} है: इसने {d} इलेक्ट्रॉन लिए हैं।",
  "t3":"पूछिए: दो परमाणुओं में से हर एक में {Z} प्रोटॉन हैं पर न्यूट्रॉन अलग। क्या वे एक ही तत्व हैं? (हाँ: Z वही, रसायन वही, केवल द्रव्यमान अलग। ये समस्थानिक हैं।)",
  "t4.carbon":"सजीव लगातार कार्बन-14 लेते रहते हैं; मृत्यु के बाद यह हर 5730 वर्ष में आधा हो जाता है, इसलिए हड्डी या लकड़ी में बची मात्रा उसकी आयु बताती है। बोर्ड का औसत: {avg}।",
  "t4.chlorine":"{p1}% {s}-{A} और {pc}% {s}-{A2} का औसत {avg} है। प्राकृतिक क्लोरीन में लगभग 75% Cl-35 और 25% Cl-37 है, इसलिए आवर्त सारणी में 35.5 लिखा है, पूर्ण संख्या नहीं।",
  "t4.hydrogen":"ड्यूटेरियम (1 प्रोटॉन + 1 न्यूट्रॉन) से भारी जल बनता है। दो {s}-{A2} परमाणु और एक ऑक्सीजन-16: 2 × {A2} + 16 = {mw} g/मोल (साधारण जल: 18)। भारत के परमाणु रिएक्टर न्यूट्रॉन धीमे करने के लिए भारी जल का उपयोग करते हैं।",
  "t4.sodium":"सोडियम (2, 8, 1) अपना बाहरी इलेक्ट्रॉन क्लोरीन को देकर Na⁺ (2, 8) बनता है: खाने के नमक में यही सोडियम है। बोर्ड पर: {e} इलेक्ट्रॉन, आवेश {q}।",
  "c.p":"प्रोटॉन","c.n":"न्यूट्रॉन","c.e":"इलेक्ट्रॉन","c.i1":"समस्थानिक 1","c.i2":"समस्थानिक 2","c.avg":"औसत {a}",
  "c.half":"C-14 हर 5730 वर्ष में आधा","c.ratio":"4 में से 3 परमाणु Cl-35","c.d2o":"H, D, T · भारी बर्फ डूबती है","c.lat":"नमक का क्रिस्टल: Na⁺ और Cl⁻",
  "und.A":"{s}-{A} → {N} न्यूट्रॉन",
  "q1":"बोर्ड पर: एक परमाणु में {Z} प्रोटॉन, {N} न्यूट्रॉन और {e} इलेक्ट्रॉन हैं। इसकी द्रव्यमान संख्या और आवेश ज्ञात कीजिए।",
  "s1b":"आवेश = प्रोटॉन − इलेक्ट्रॉन = {Z} − {e} = {q}",
  "q2":"{s}-{A} की परमाणु संख्या {Z} है। इसके नाभिक में कितने न्यूट्रॉन हैं?",
  "s2a":"द्रव्यमान संख्या = प्रोटॉन + न्यूट्रॉन, इसलिए N = A − Z",
  "a2":"{N} न्यूट्रॉन",
  "q3":"एक तत्व के दो समस्थानिक हैं: द्रव्यमान {A1} ({p1}%) और द्रव्यमान {A2} ({p2}%)। इसका औसत परमाणु द्रव्यमान ज्ञात कीजिए।",
  "s3a":"औसत = (द्रव्यमान × % + द्रव्यमान × %) ÷ 100",
  "q4":"एक आयन में {Z} प्रोटॉन और {e} इलेक्ट्रॉन हैं। इसका आवेश क्या है, और इसके इलेक्ट्रॉन कोशों में कैसे व्यवस्थित हैं?",
  "s4b":"कोश 2, 8, 8 … क्रम से भरिए: {sh}"
 },
 te:{
  "sw.el1":"హైడ్రోజన్","sw.el2":"హీలియం","sw.el3":"లిథియం","sw.el4":"బెరీలియం","sw.el5":"బోరాన్","sw.el6":"కార్బన్","sw.el7":"నైట్రోజన్","sw.el8":"ఆక్సిజన్","sw.el9":"ఫ్లోరిన్","sw.el10":"నియాన్","sw.el11":"సోడియం","sw.el12":"మెగ్నీషియం","sw.el13":"అల్యూమినియం","sw.el14":"సిలికాన్","sw.el15":"ఫాస్ఫరస్","sw.el16":"సల్ఫర్","sw.el17":"క్లోరిన్","sw.el18":"ఆర్గాన్","sw.el19":"పొటాషియం","sw.el20":"కాల్షియం","sw.p1":"{n} ప్రోటాన్","sw.pN":"{n} ప్రోటాన్లు","sw.n1":"{n} న్యూట్రాన్","sw.nN":"{n} న్యూట్రాన్లు","sw.e1":"{n} ఎలక్ట్రాన్","sw.eN":"{n} ఎలక్ట్రాన్లు","sw.i.carbon":"శాస్త్రవేత్తలు పాత ఎముకలలోని కార్బన్ పరమాణువులను చూసి వాటి వయసు కనుక్కుంటారు.","sw.i.chlorine":"క్లోరిన్ రెండు రకాల క్లోరిన్ పరమాణువుల మిశ్రమం.","sw.i.hydrogen":"హైడ్రోజన్ అన్నిటికంటే తేలికైన పరమాణువు, కానీ దానికి బరువైన రూపాలు కూడా ఉన్నాయి.","sw.i.sodium":"వంట ఉప్పులో సోడియం ఆవేశం ఉన్న పరమాణువుగా ఉంటుంది.","sw.i.isobar":"అరటిపండ్లలో కొంచెం పొటాషియం-40 ఉంటుంది, అది నెమ్మదిగా ఆర్గాన్-40 లేదా కాల్షియం-40గా మారుతుంది.","sw.i.thomson":"పాత టీవీ గొట్టం ఎలక్ట్రాన్ల ధారను విడుస్తుంది: ఎలక్ట్రాన్ అలాగే కనుగొనబడింది.","sw.has":"బోర్డు మీది పరమాణువులో {p}, {n}, {e} ఉన్నాయి.","sw.idea":"<b>పరమాణువు</b> మధ్యలో <b>ప్రోటాన్లు</b> (+), న్యూట్రాన్లు (ఆవేశం లేనివి) ఉండే చిన్న కేంద్రం ఉంటుంది; <b>ఎలక్ట్రాన్లు</b> (−) దాని చుట్టూ పొరలుగా తిరుగుతాయి. ప్రోటాన్ల సంఖ్యే అది ఏ మూలకమో నిర్ణయిస్తుంది.","sw.z1":"{Z} ప్రోటాన్ అంటే ఇది {nm} ({s}). ద్రవ్యరాశి సంఖ్య = ప్రోటాన్లు + న్యూట్రాన్లు = {Z} + {N} = <b>{A}</b>, కాబట్టి ఇది {nm}-{A}.","sw.zN":"{Z} ప్రోటాన్లు అంటే ఇది {nm} ({s}). ద్రవ్యరాశి సంఖ్య = ప్రోటాన్లు + న్యూట్రాన్లు = {Z} + {N} = <b>{A}</b>, కాబట్టి ఇది {nm}-{A}.","sw.neutral":"{p}, {e}: + మరియు − ఆవేశాలు ఒకదాన్నొకటి రద్దు చేస్తాయి, కాబట్టి పరమాణువు <b>తటస్థం</b>. ఒక్కో పొరలో ఎలక్ట్రాన్లు: {sh}.","sw.lost1":"ఆవేశం = ప్రోటాన్లు − ఎలక్ట్రాన్లు = {Z} − {e} = {q}. ఇది {d} ఎలక్ట్రాన్‌ను కోల్పోయింది, కాబట్టి ఇది ఆవేశం ఉన్న పరమాణువు (<b>అయాన్</b>), {ion}.","sw.lostN":"ఆవేశం = ప్రోటాన్లు − ఎలక్ట్రాన్లు = {Z} − {e} = {q}. ఇది {d} ఎలక్ట్రాన్లను కోల్పోయింది, కాబట్టి ఇది ఆవేశం ఉన్న పరమాణువు (<b>అయాన్</b>), {ion}.","sw.gain1":"ఆవేశం = ప్రోటాన్లు − ఎలక్ట్రాన్లు = {Z} − {e} = {q}. ఇది {d} ఎలక్ట్రాన్‌ను పొందింది, కాబట్టి ఇది ఆవేశం ఉన్న పరమాణువు (<b>అయాన్</b>), {ion}.","sw.gainN":"ఆవేశం = ప్రోటాన్లు − ఎలక్ట్రాన్లు = {Z} − {e} = {q}. ఇది {d} ఎలక్ట్రాన్లను పొందింది, కాబట్టి ఇది ఆవేశం ఉన్న పరమాణువు (<b>అయాన్</b>), {ion}.","sw.iso":"<b>ఐసోటోప్</b> అంటే అదే మూలకం, కానీ వేరే సంఖ్యలో న్యూట్రాన్లు: {nm}-{A2} లో {N2} న్యూట్రాన్లు ఉన్నాయి.","sw.isoMix":"దాన్ని {pc}% కలిపితే సగటు ద్రవ్యరాశి {avg} అవుతుంది.","sw.isobar":"ద్రవ్యరాశి సంఖ్య ఒకటే కానీ ప్రోటాన్లు వేరు (<b>ఐసోబార్‌లు</b>): {nm}-{A}, {list} ఒకే బరువు ఉన్న వేర్వేరు మూలకాలు.","sw.try":"ప్రయత్నించండి: ఆవేశం మార్చడానికి ఎలక్ట్రాన్లను మార్చండి; మూలకం మార్చడానికి ప్రోటాన్లను మార్చండి.",
  "ex.isobar":"🍌 ఐసోబార్‌లు: ఆర్గాన్-40, పొటాషియం-40, కాల్షియం-40",
  "ex.thomson":"📺 థామ్సన్ ఎలక్ట్రాన్, ప్లమ్ పుడ్డింగ్ పరమాణువు",
  "t4.isobar":"అరటిపండులో కొద్దిగా పొటాషియం-40 ఉంటుంది, అది నెమ్మదిగా ఆర్గాన్-40 లేదా కాల్షియం-40గా మారుతుంది: A = 40 గల మూడు ఐసోబార్‌లు. పోగైన ఆర్గాన్-40తో భూవిజ్ఞానులు పాత శిలల వయస్సు కనుగొంటారు.",
  "t4.thomson":"పాత టీవీ గొట్టంలో ఎలక్ట్రాన్ పుంజం ఆవేశిత పలకల మధ్య వంగుతుంది: థామ్సన్ (1897) ఇలా e/m కొలిచి ఎలక్ట్రాన్‌ను కనుగొన్నారు. పరమాణువును ధనావేశ గోళంగా, అందులో {e} ఎలక్ట్రాన్‌లు పుడ్డింగ్‌లో ఎండుద్రాక్షల్లా ఉన్నట్లు ఊహించారు.",
  "c.isob":"ఐసోబార్‌లు: ఒకే A = {A}, వేరే Z",
  "c.pud":"థామ్సన్: ప్లమ్ పుడ్డింగ్",
  "c.beam":"ఎలక్ట్రాన్ పుంజం వంగుతుంది",
  "c.thom":"థామ్సన్, 1897",
  "t5":"సమస్థానీయాలకు Z ఒకటే; ఐసోబార్‌లకు A ఒకటే. {s}-{A}, {iso} అన్నింటికీ A = {A}, కానీ Z వేరు, కాబట్టి అవి వేర్వేరు మూలకాలు, వాటి రసాయన ధర్మాలూ వేరు.",
  "t5n":"సమస్థానీయాలకు Z ఒకటే; ఐసోబార్‌లకు A ఒకటే (ఆర్గాన్-40, కాల్షియం-40 లాగా). ఈ బోర్డుపై {s} పక్కన A = {A} గల వేరే మూలకం లేదు.",
  "t6":"పరమాణు నమూనాలు: థామ్సన్ (1897) ఎలక్ట్రాన్‌ను కనుగొని ప్లమ్ పుడ్డింగ్ నమూనా ఇచ్చారు; రూథర్‌ఫర్డ్ బంగారు రేకు ప్రయోగం (1911) చిన్న, బరువైన, ధనావేశ కేంద్రకాన్ని కనుగొంది; బోర్ (1913) ఎలక్ట్రాన్‌లను నిర్దిష్ట కక్ష్యలలో ఉంచారు, ఇక్కడ {sh}.",
  "t7":"ప్లాంక్ క్వాంటం సిద్ధాంతం: శక్తి కేవలం ప్యాకెట్లుగా (క్వాంటాలు) విడుదల లేదా శోషణ అవుతుంది, E = hν, h = 6.626 × 10⁻³⁴ J s. ఐన్‌స్టీన్ దీనితో కాంతి విద్యుత్ ఫలితాన్ని వివరించారు: ఆరంభ పౌనఃపున్యం కంటే తక్కువ పౌనఃపున్య కాంతి ఎంత తీవ్రంగా ఉన్నా లోహం నుంచి ఎలక్ట్రాన్‌లను వెలువరించదు.",
  "t8":"ద్వంద్వ స్వభావం: డి బ్రోగ్లీ ప్రతి కదిలే కణానికి తరంగదైర్ఘ్యం ఇచ్చారు, λ = h ÷ mv. హైసెన్‌బర్గ్ అనిశ్చితత్వ సూత్రం, Δx × Δp ≥ h ÷ 4π, ఎలక్ట్రాన్ కచ్చిత స్థానం, వేగం రెండూ ఒకేసారి తెలియవని చెబుతుంది; అందుకే కచ్చిత కక్ష్యలు కాక ఆర్బిటాల్‌ల (అది ఉండే అవకాశం గల ప్రాంతాలు) గురించి మాట్లాడతాం.",
  "q5":"{A}, {B} సమస్థానీయాలా, ఐసోబార్‌లా లేక ఐసోటోన్‌లా?",
  "k.iso":"సమస్థానీయాలు (ఒకే Z, వేరే A)",
  "k.bar":"ఐసోబార్‌లు (ఒకే A, వేరే Z)",
  "k.ton":"ఐసోటోన్‌లు (ఒకే N = A − Z)",
  "q6":"ప్లాంక్: {l} nm తరంగదైర్ఘ్యం గల కాంతి ఫోటాన్‌లుగా వస్తుంది. దాని పౌనఃపున్యం, ఒక ఫోటాన్ శక్తిని J, eV లలో కనుగొనండి (h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s).",
  "q7":"ఉపాధ్యాయుని ఫోటో సెల్ ప్రదర్శనలో {l} nm కాంతి శుభ్రమైన {m} లోహంపై పడుతుంది (పని ప్రమేయం W₀ = {w} eV). ఎలక్ట్రాన్‌లు వెలువడతాయా? అయితే గరిష్ఠ గతిజ శక్తి ఎంత?",
  "s7y":"E = {E} eV > W₀ = {w} eV, కాబట్టి ఎలక్ట్రాన్‌లు వెలువడతాయి: గతిజ శక్తి = {E} − {w} = {k} eV",
  "s7n":"E = {E} eV < W₀ = {w} eV: ఆరంభ విలువ కంటే తక్కువ, కాబట్టి కాంతి ఎంత తీవ్రంగా ఉన్నా ఎలక్ట్రాన్‌లు రావు",
  "a7y":"అవును · గరిష్ఠ గతిజ శక్తి = {k} eV",
  "a7n":"ఎలక్ట్రాన్‌లు వెలువడవు",
  "q8":"ఒక ఎలక్ట్రాన్ {d} వెడల్పు గల ప్రాంతంలో, సుమారు ఒక పరమాణువు పరిమాణంలో, బంధించబడింది. హైసెన్‌బర్గ్ అనిశ్చితత్వ సూత్రం ప్రకారం దాని వేగంలో కనీస అనిశ్చితత్వం ఎంత? (m = 9.11 × 10⁻³¹ kg)",
  "s8c":"ఇంత పెద్ద అనిశ్చితత్వం అంటే ఎలక్ట్రాన్‌కు కచ్చిత మార్గం లేదు: అందుకే ఆర్బిటాల్‌లు వాడతాం",
  "name":"పరమాణు నిర్మాణం, ఐసోటోపులు",
  "fsub":"A = ద్రవ్యరాశి సంఖ్య, Z = పరమాణు సంఖ్య (ప్రోటాన్లు), N = న్యూట్రాన్లు; ఆవేశం = ప్రోటాన్లు − ఎలక్ట్రాన్లు; సగటు ద్రవ్యరాశి = Σ(A × %) ÷ 100",
  "idea":"ప్రోటాన్లు, న్యూట్రాన్లు చిన్న కేంద్రకంలో ఉంటాయి; ఎలక్ట్రాన్లు దాని చుట్టూ కక్ష్యలలో తిరుగుతాయి. ప్రోటాన్ల సంఖ్య మూలకాన్ని నిర్ణయిస్తుంది. ఒకే మూలకం, వేర్వేరు న్యూట్రాన్ సంఖ్యలు ఉన్న పరమాణువులు ఐసోటోపులు (సమస్థానీయాలు): రసాయన ధర్మాలు ఒకటే, ద్రవ్యరాశి వేరు.",
  "p.Z":"ప్రోటాన్లు (పరమాణు సంఖ్య Z)","p.N":"న్యూట్రాన్లు N","p.e":"ఎలక్ట్రాన్లు","p.N2":"ఐసోటోప్ 2 లో న్యూట్రాన్లు","p.pc":"ఐసోటోప్ 2 వాటా",
  "ex.carbon":"🦴 కార్బన్-12, కార్బన్-14 డేటింగ్","ex.chlorine":"🧪 క్లోరిన్: సగటు ద్రవ్యరాశి 35.5","ex.hydrogen":"💧 హైడ్రోజన్ ఐసోటోపులు: భారజలం","ex.sodium":"🧂 ఉప్పులో సోడియం అయాన్",
  "v.el":"మూలకం","v.A":"ద్రవ్యరాశి సంఖ్య A = Z + N","v.q":"ఆవేశం","v.sh":"ఎలక్ట్రాన్ కక్ష్యలు","v.iso2":"ఐసోటోప్ 2","v.avg":"సగటు పరమాణు ద్రవ్యరాశి",
  "t1":"{s}-{A}: {Z} ప్రోటాన్లు + {N} న్యూట్రాన్లు = ద్రవ్యరాశి సంఖ్య {A}. దాని {e} ఎలక్ట్రాన్లు {sh} కక్ష్యలలో ఉన్నాయి.",
  "t2n":"ప్రోటాన్లు = ఎలక్ట్రాన్లు, కాబట్టి పరమాణువు తటస్థం (ఆవేశం 0).",
  "t2p":"ఎలక్ట్రాన్ల కంటే {d} ప్రోటాన్లు ఎక్కువ, కాబట్టి ఇది ధన అయాన్ {ion}: ఇది {d} ఎలక్ట్రాన్(లు) కోల్పోయింది.",
  "t2m":"ప్రోటాన్ల కంటే {d} ఎలక్ట్రాన్లు ఎక్కువ, కాబట్టి ఇది ఋణ అయాన్ {ion}: ఇది {d} ఎలక్ట్రాన్(లు) పొందింది.",
  "t3":"అడగండి: రెండు పరమాణువుల్లో {Z} ప్రోటాన్లు ఉన్నాయి కానీ న్యూట్రాన్లు వేరు. అవి ఒకే మూలకమా? (అవును: Z ఒకటే, రసాయన ధర్మాలు ఒకటే, ద్రవ్యరాశి మాత్రమే వేరు. ఇవి ఐసోటోపులు.)",
  "t4.carbon":"జీవులు కార్బన్-14 ను నిరంతరం తీసుకుంటాయి; చనిపోయాక అది ప్రతి 5730 సంవత్సరాలకు సగం అవుతుంది, కాబట్టి ఎముక లేదా కలపలో మిగిలిన మొత్తం దాని వయసు చెబుతుంది. బోర్డు సగటు: {avg}.",
  "t4.chlorine":"{p1}% {s}-{A}, {pc}% {s}-{A2} కలిసి సగటు {avg}. సహజ క్లోరిన్‌లో సుమారు 75% Cl-35, 25% Cl-37 ఉంటాయి, అందుకే ఆవర్తన పట్టికలో పూర్ణాంకం కాకుండా 35.5 ఉంటుంది.",
  "t4.hydrogen":"డ్యుటీరియం (1 ప్రోటాన్ + 1 న్యూట్రాన్) భారజలాన్ని ఇస్తుంది. రెండు {s}-{A2} పరమాణువులు, ఒక ఆక్సిజన్-16: 2 × {A2} + 16 = {mw} g/మోల్ (సాధారణ నీరు: 18). భారతదేశ అణు రియాక్టర్లు న్యూట్రాన్లను నెమ్మదింపజేయడానికి భారజలాన్ని వాడతాయి.",
  "t4.sodium":"సోడియం (2, 8, 1) తన బాహ్య ఎలక్ట్రాన్‌ను క్లోరిన్‌కు ఇచ్చి Na⁺ (2, 8) అవుతుంది: వంట ఉప్పులోని సోడియం ఇదే. బోర్డుపై: {e} ఎలక్ట్రాన్లు, ఆవేశం {q}.",
  "c.p":"ప్రోటాన్లు","c.n":"న్యూట్రాన్లు","c.e":"ఎలక్ట్రాన్లు","c.i1":"ఐసోటోప్ 1","c.i2":"ఐసోటోప్ 2","c.avg":"సగటు {a}",
  "c.half":"C-14 ప్రతి 5730 సంవత్సరాలకు సగం","c.ratio":"4 లో 3 పరమాణువులు Cl-35","c.d2o":"H, D, T · భార మంచు మునుగుతుంది","c.lat":"ఉప్పు స్ఫటికం: Na⁺, Cl⁻",
  "und.A":"{s}-{A} → {N} న్యూట్రాన్లు",
  "q1":"బోర్డుపై: ఒక పరమాణువులో {Z} ప్రోటాన్లు, {N} న్యూట్రాన్లు, {e} ఎలక్ట్రాన్లు ఉన్నాయి. దాని ద్రవ్యరాశి సంఖ్య, ఆవేశం కనుగొనండి.",
  "s1b":"ఆవేశం = ప్రోటాన్లు − ఎలక్ట్రాన్లు = {Z} − {e} = {q}",
  "q2":"{s}-{A} పరమాణు సంఖ్య {Z}. దాని కేంద్రకంలో ఎన్ని న్యూట్రాన్లు ఉన్నాయి?",
  "s2a":"ద్రవ్యరాశి సంఖ్య = ప్రోటాన్లు + న్యూట్రాన్లు, కాబట్టి N = A − Z",
  "a2":"{N} న్యూట్రాన్లు",
  "q3":"ఒక మూలకానికి రెండు ఐసోటోపులు ఉన్నాయి: ద్రవ్యరాశి {A1} ({p1}%), ద్రవ్యరాశి {A2} ({p2}%). దాని సగటు పరమాణు ద్రవ్యరాశి కనుగొనండి.",
  "s3a":"సగటు = (ద్రవ్యరాశి × % + ద్రవ్యరాశి × %) ÷ 100",
  "q4":"ఒక అయాన్‌లో {Z} ప్రోటాన్లు, {e} ఎలక్ట్రాన్లు ఉన్నాయి. దాని ఆవేశం ఎంత, ఎలక్ట్రాన్లు కక్ష్యలలో ఎలా అమరి ఉంటాయి?",
  "s4b":"కక్ష్యలను 2, 8, 8 … క్రమంలో నింపండి: {sh}"
 },
 ta:{
  "sw.el1":"ஹைட்ரஜன்","sw.el2":"ஹீலியம்","sw.el3":"லித்தியம்","sw.el4":"பெரிலியம்","sw.el5":"போரான்","sw.el6":"கார்பன்","sw.el7":"நைட்ரஜன்","sw.el8":"ஆக்சிஜன்","sw.el9":"ஃபுளூரின்","sw.el10":"நியான்","sw.el11":"சோடியம்","sw.el12":"மெக்னீசியம்","sw.el13":"அலுமினியம்","sw.el14":"சிலிக்கான்","sw.el15":"பாஸ்பரஸ்","sw.el16":"கந்தகம்","sw.el17":"குளோரின்","sw.el18":"ஆர்கான்","sw.el19":"பொட்டாசியம்","sw.el20":"கால்சியம்","sw.p1":"{n} புரோட்டான்","sw.pN":"{n} புரோட்டான்கள்","sw.n1":"{n} நியூட்ரான்","sw.nN":"{n} நியூட்ரான்கள்","sw.e1":"{n} எலக்ட்ரான்","sw.eN":"{n} எலக்ட்ரான்கள்","sw.i.carbon":"பழைய எலும்புகளில் உள்ள கார்பன் அணுக்களைப் பார்த்து விஞ்ஞானிகள் அவற்றின் வயதைக் கண்டுபிடிக்கிறார்கள்.","sw.i.chlorine":"குளோரின் இரண்டு வகை குளோரின் அணுக்களின் கலவை.","sw.i.hydrogen":"ஹைட்ரஜன் மிக லேசான அணு, ஆனால் அதற்குக் கனமான வடிவங்களும் உண்டு.","sw.i.sodium":"சமையல் உப்பில் சோடியம் மின்சுமை கொண்ட அணுவாக உள்ளது.","sw.i.isobar":"வாழைப்பழத்தில் சிறிது பொட்டாசியம்-40 உள்ளது, அது மெதுவாக ஆர்கான்-40 அல்லது கால்சியம்-40 ஆக மாறுகிறது.","sw.i.thomson":"பழைய தொலைக்காட்சிக் குழாய் எலக்ட்ரான் கற்றையைச் செலுத்துகிறது: இப்படித்தான் எலக்ட்ரான் கண்டுபிடிக்கப்பட்டது.","sw.has":"பலகையில் உள்ள அணுவில் {p}, {n}, {e} உள்ளன.","sw.idea":"<b>அணுவின்</b> நடுவில் <b>புரோட்டான்கள்</b> (+), நியூட்ரான்கள் (மின்சுமை இல்லை) கொண்ட சிறிய மையம் உள்ளது; <b>எலக்ட்ரான்கள்</b> (−) அதைச் சுற்றி அடுக்குகளாகச் சுழல்கின்றன. புரோட்டான்களின் எண்ணிக்கையே அது எந்தத் தனிமம் என்று முடிவு செய்கிறது.","sw.z1":"{Z} புரோட்டான் என்றால் இது {nm} ({s}). நிறை எண் = புரோட்டான்கள் + நியூட்ரான்கள் = {Z} + {N} = <b>{A}</b>, எனவே இது {nm}-{A}.","sw.zN":"{Z} புரோட்டான்கள் என்றால் இது {nm} ({s}). நிறை எண் = புரோட்டான்கள் + நியூட்ரான்கள் = {Z} + {N} = <b>{A}</b>, எனவே இது {nm}-{A}.","sw.neutral":"{p}, {e}: + மற்றும் − மின்சுமைகள் ஒன்றையொன்று சமன் செய்கின்றன, எனவே அணு <b>நடுநிலை</b> கொண்டது. ஒவ்வோர் அடுக்கிலும் எலக்ட்ரான்கள்: {sh}.","sw.lost1":"மின்சுமை = புரோட்டான்கள் − எலக்ட்ரான்கள் = {Z} − {e} = {q}. இது {d} எலக்ட்ரானை இழந்துள்ளது, எனவே இது மின்சுமை கொண்ட அணு (<b>அயனி</b>), {ion}.","sw.lostN":"மின்சுமை = புரோட்டான்கள் − எலக்ட்ரான்கள் = {Z} − {e} = {q}. இது {d} எலக்ட்ரான்களை இழந்துள்ளது, எனவே இது மின்சுமை கொண்ட அணு (<b>அயனி</b>), {ion}.","sw.gain1":"மின்சுமை = புரோட்டான்கள் − எலக்ட்ரான்கள் = {Z} − {e} = {q}. இது {d} எலக்ட்ரானைப் பெற்றுள்ளது, எனவே இது மின்சுமை கொண்ட அணு (<b>அயனி</b>), {ion}.","sw.gainN":"மின்சுமை = புரோட்டான்கள் − எலக்ட்ரான்கள் = {Z} − {e} = {q}. இது {d} எலக்ட்ரான்களைப் பெற்றுள்ளது, எனவே இது மின்சுமை கொண்ட அணு (<b>அயனி</b>), {ion}.","sw.iso":"<b>ஐசோடோப்பு</b> என்பது அதே தனிமம், ஆனால் நியூட்ரான்களின் எண்ணிக்கை வேறு: {nm}-{A2} இல் {N2} நியூட்ரான்கள் உள்ளன.","sw.isoMix":"அதை {pc}% கலந்தால் சராசரி நிறை {avg} ஆகிறது.","sw.isobar":"நிறை எண் ஒன்றே, ஆனால் புரோட்டான்கள் வேறு (<b>ஐசோபார்கள்</b>): {nm}-{A}, {list} ஒரே எடை கொண்ட வெவ்வேறு தனிமங்கள்.","sw.try":"முயன்று பாருங்கள்: மின்சுமையை மாற்ற எலக்ட்ரான்களை மாற்றுங்கள்; தனிமத்தை மாற்ற புரோட்டான்களை மாற்றுங்கள்.",
  "ex.isobar":"🍌 ஐசோபார்கள்: ஆர்கான்-40, பொட்டாசியம்-40, கால்சியம்-40",
  "ex.thomson":"📺 தாம்சனின் எலக்ட்ரான், பிளம் புட்டிங் அணு",
  "t4.isobar":"வாழைப்பழத்தில் சிறிது பொட்டாசியம்-40 உள்ளது; அது மெதுவாக ஆர்கான்-40 அல்லது கால்சியம்-40 ஆக மாறுகிறது: A = 40 கொண்ட மூன்று ஐசோபார்கள். சேர்ந்த ஆர்கான்-40 கொண்டு புவியியலாளர்கள் பழைய பாறைகளின் வயதைக் கணக்கிடுகின்றனர்.",
  "t4.thomson":"பழைய தொலைக்காட்சிக் குழாயில் எலக்ட்ரான் கற்றை மின்னூட்டத் தகடுகளுக்கிடையே வளைகிறது: தாம்சன் (1897) இவ்வாறு e/m அளந்து எலக்ட்ரானைக் கண்டறிந்தார். அணுவை நேர்மின் பந்தாகவும் அதில் {e} எலக்ட்ரான்கள் புட்டிங்கில் உலர் திராட்சை போலப் பதிந்திருப்பதாகவும் கருதினார்.",
  "c.isob":"ஐசோபார்கள்: அதே A = {A}, வேறு Z",
  "c.pud":"தாம்சன்: பிளம் புட்டிங்",
  "c.beam":"எலக்ட்ரான் கற்றை வளைகிறது",
  "c.thom":"தாம்சன், 1897",
  "t5":"ஐசோடோப்புகளுக்கு Z ஒன்றே; ஐசோபார்களுக்கு A ஒன்றே. {s}-{A}, {iso} அனைத்துக்கும் A = {A}, ஆனால் Z வேறு; எனவே அவை வேறுபட்ட தனிமங்கள், வேதிப் பண்புகளும் வேறு.",
  "t5n":"ஐசோடோப்புகளுக்கு Z ஒன்றே; ஐசோபார்களுக்கு A ஒன்றே (ஆர்கான்-40, கால்சியம்-40 போல). இந்தப் பலகையில் {s} அருகே A = {A} கொண்ட வேறு தனிமம் இல்லை.",
  "t6":"அணு மாதிரிகள்: தாம்சன் (1897) எலக்ட்ரானைக் கண்டறிந்து பிளம் புட்டிங் மாதிரியைத் தந்தார்; ரதர்ஃபோர்டின் தங்கத் தகடு சோதனை (1911) சிறிய, கனமான, நேர்மின் உட்கருவைக் கண்டது; போர் (1913) எலக்ட்ரான்களை நிலையான கூடுகளில் வைத்தார், இங்கே {sh}.",
  "t7":"பிளாங்கின் குவாண்டம் கொள்கை: ஆற்றல் பொதிகளாக (குவாண்டா) மட்டுமே வெளியிடப்படுகிறது அல்லது உட்கவரப்படுகிறது, E = hν, h = 6.626 × 10⁻³⁴ J s. ஐன்ஸ்டீன் இதைக் கொண்டு ஒளிமின் விளைவை விளக்கினார்: பயன் தொடக்க அதிர்வெண்ணுக்குக் குறைவான ஒளி எவ்வளவு பிரகாசமாக இருந்தாலும் உலோகத்திலிருந்து எலக்ட்ரான்களை வெளியேற்றாது.",
  "t8":"இருமைப் பண்பு: டி பிராய் ஒவ்வொரு இயங்கும் துகளுக்கும் அலைநீளம் தந்தார், λ = h ÷ mv. ஹைசன்பர்க்கின் நிச்சயமற்ற தன்மைக் கொள்கை, Δx × Δp ≥ h ÷ 4π, எலக்ட்ரானின் சரியான இடத்தையும் வேகத்தையும் ஒரே நேரத்தில் அறிய முடியாது என்கிறது; எனவே சரியான பாதைகள் அல்ல, ஆர்பிட்டால்கள் (அது இருக்க வாய்ப்புள்ள பகுதிகள்) பற்றிப் பேசுகிறோம்.",
  "q5":"{A}, {B} ஐசோடோப்புகளா, ஐசோபார்களா, ஐசோடோன்களா?",
  "k.iso":"ஐசோடோப்புகள் (அதே Z, வேறு A)",
  "k.bar":"ஐசோபார்கள் (அதே A, வேறு Z)",
  "k.ton":"ஐசோடோன்கள் (அதே N = A − Z)",
  "q6":"பிளாங்க்: {l} nm அலைநீள ஒளி ஃபோட்டான்களாக வருகிறது. அதன் அதிர்வெண்ணையும் ஒரு ஃபோட்டானின் ஆற்றலையும் J, eV இல் காண்க (h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s).",
  "q7":"ஆசிரியரின் ஒளிமின்கல செயல்விளக்கத்தில் {l} nm ஒளி சுத்தமான {m} உலோகத்தின் மீது விழுகிறது (வெளியேற்று ஆற்றல் W₀ = {w} eV). எலக்ட்ரான்கள் வெளிவருமா? வந்தால், பெரும இயக்க ஆற்றல் எவ்வளவு?",
  "s7y":"E = {E} eV > W₀ = {w} eV, எனவே எலக்ட்ரான்கள் வெளிவரும்: இயக்க ஆற்றல் = {E} − {w} = {k} eV",
  "s7n":"E = {E} eV < W₀ = {w} eV: தொடக்க மதிப்புக்குக் கீழே, எனவே ஒளி எவ்வளவு பிரகாசமானாலும் எலக்ட்ரான்கள் வராது",
  "a7y":"ஆம் · பெரும இயக்க ஆற்றல் = {k} eV",
  "a7n":"எலக்ட்ரான்கள் வெளிவராது",
  "q8":"ஒரு எலக்ட்ரான் {d} அகலமுள்ள பகுதியில், ஏறத்தாழ ஓர் அணுவின் அளவில், அடைக்கப்பட்டுள்ளது. ஹைசன்பர்க்கின் நிச்சயமற்ற தன்மைக் கொள்கைப்படி அதன் வேகத்தில் குறைந்தபட்ச நிச்சயமின்மை எவ்வளவு? (m = 9.11 × 10⁻³¹ kg)",
  "s8c":"இவ்வளவு பெரிய நிச்சயமின்மை என்றால் எலக்ட்ரானுக்குச் சரியான பாதை இல்லை: எனவே ஆர்பிட்டால்களைப் பயன்படுத்துகிறோம்",
  "name":"அணு அமைப்பு மற்றும் ஐசோடோப்புகள்",
  "fsub":"A = நிறை எண், Z = அணு எண் (புரோட்டான்கள்), N = நியூட்ரான்கள்; மின்சுமை = புரோட்டான்கள் − எலக்ட்ரான்கள்; சராசரி நிறை = Σ(A × %) ÷ 100",
  "idea":"புரோட்டான்களும் நியூட்ரான்களும் சிறிய உட்கருவில் உள்ளன; எலக்ட்ரான்கள் அதைச் சுற்றி கூடுகளில் சுழல்கின்றன. புரோட்டான்களின் எண்ணிக்கை தனிமத்தை முடிவு செய்கிறது. ஒரே தனிமத்தின் வெவ்வேறு நியூட்ரான் எண்ணிக்கை கொண்ட அணுக்கள் ஐசோடோப்புகள்: வேதிப்பண்பு ஒன்றே, நிறை வேறு.",
  "p.Z":"புரோட்டான்கள் (அணு எண் Z)","p.N":"நியூட்ரான்கள் N","p.e":"எலக்ட்ரான்கள்","p.N2":"ஐசோடோப்பு 2 இன் நியூட்ரான்கள்","p.pc":"ஐசோடோப்பு 2 இன் பங்கு",
  "ex.carbon":"🦴 கார்பன்-12, கார்பன்-14 காலக்கணிப்பு","ex.chlorine":"🧪 குளோரின்: சராசரி நிறை 35.5","ex.hydrogen":"💧 ஹைட்ரஜன் ஐசோடோப்புகள்: கனநீர்","ex.sodium":"🧂 உப்பில் சோடியம் அயனி",
  "v.el":"தனிமம்","v.A":"நிறை எண் A = Z + N","v.q":"மின்சுமை","v.sh":"எலக்ட்ரான் கூடுகள்","v.iso2":"ஐசோடோப்பு 2","v.avg":"சராசரி அணு நிறை",
  "t1":"{s}-{A}: {Z} புரோட்டான்கள் + {N} நியூட்ரான்கள் = நிறை எண் {A}. அதன் {e} எலக்ட்ரான்கள் {sh} கூடுகளில் உள்ளன.",
  "t2n":"புரோட்டான்கள் = எலக்ட்ரான்கள், எனவே அணு நடுநிலையானது (மின்சுமை 0).",
  "t2p":"எலக்ட்ரான்களை விட {d} புரோட்டான்கள் அதிகம், எனவே இது நேர் அயனி {ion}: இது {d} எலக்ட்ரான்(களை) இழந்துள்ளது.",
  "t2m":"புரோட்டான்களை விட {d} எலக்ட்ரான்கள் அதிகம், எனவே இது எதிர் அயனி {ion}: இது {d} எலக்ட்ரான்(களை) ஏற்றுள்ளது.",
  "t3":"கேளுங்கள்: இரண்டு அணுக்களிலும் {Z} புரோட்டான்கள், ஆனால் நியூட்ரான்கள் வேறு. அவை ஒரே தனிமமா? (ஆம்: Z ஒன்றே, வேதிப்பண்பு ஒன்றே, நிறை மட்டும் வேறு. இவை ஐசோடோப்புகள்.)",
  "t4.carbon":"உயிரினங்கள் கார்பன்-14 ஐ தொடர்ந்து எடுத்துக்கொள்கின்றன; இறந்த பின் அது ஒவ்வொரு 5730 ஆண்டுகளில் பாதியாகிறது, எனவே எலும்பு அல்லது மரத்தில் மீதமுள்ள அளவு அதன் வயதைக் காட்டும். பலகை சராசரி: {avg}.",
  "t4.chlorine":"{p1}% {s}-{A}, {pc}% {s}-{A2} சேர்ந்து சராசரி {avg}. இயற்கை குளோரினில் சுமார் 75% Cl-35, 25% Cl-37 உள்ளன, அதனால் ஆவர்த்தன அட்டவணையில் முழு எண் அல்ல, 35.5 உள்ளது.",
  "t4.hydrogen":"டியூட்டிரியம் (1 புரோட்டான் + 1 நியூட்ரான்) கனநீரைத் தருகிறது. இரண்டு {s}-{A2} அணுக்கள், ஒரு ஆக்சிஜன்-16: 2 × {A2} + 16 = {mw} g/மோல் (சாதாரண நீர்: 18). இந்திய அணு உலைகள் நியூட்ரான்களை மெதுவாக்க கனநீரைப் பயன்படுத்துகின்றன.",
  "t4.sodium":"சோடியம் (2, 8, 1) தன் வெளி எலக்ட்ரானை குளோரினுக்குக் கொடுத்து Na⁺ (2, 8) ஆகிறது: சமையல் உப்பில் உள்ள சோடியம் இதுவே. பலகையில்: {e} எலக்ட்ரான்கள், மின்சுமை {q}.",
  "c.p":"புரோட்டான்கள்","c.n":"நியூட்ரான்கள்","c.e":"எலக்ட்ரான்கள்","c.i1":"ஐசோடோப்பு 1","c.i2":"ஐசோடோப்பு 2","c.avg":"சராசரி {a}",
  "c.half":"C-14: 5730 ஆண்டுகளில் பாதி","c.ratio":"4 இல் 3 அணுக்கள் Cl-35","c.d2o":"H, D, T · கனப் பனி மூழ்கும்","c.lat":"உப்புப் படிகம்: Na⁺, Cl⁻",
  "und.A":"{s}-{A} → {N} நியூட்ரான்கள்",
  "q1":"பலகையில்: ஒரு அணுவில் {Z} புரோட்டான்கள், {N} நியூட்ரான்கள், {e} எலக்ட்ரான்கள் உள்ளன. அதன் நிறை எண்ணையும் மின்சுமையையும் காண்க.",
  "s1b":"மின்சுமை = புரோட்டான்கள் − எலக்ட்ரான்கள் = {Z} − {e} = {q}",
  "q2":"{s}-{A} இன் அணு எண் {Z}. அதன் உட்கருவில் எத்தனை நியூட்ரான்கள் உள்ளன?",
  "s2a":"நிறை எண் = புரோட்டான்கள் + நியூட்ரான்கள், எனவே N = A − Z",
  "a2":"{N} நியூட்ரான்கள்",
  "q3":"ஒரு தனிமத்திற்கு இரண்டு ஐசோடோப்புகள்: நிறை {A1} ({p1}%), நிறை {A2} ({p2}%). அதன் சராசரி அணு நிறையைக் காண்க.",
  "s3a":"சராசரி = (நிறை × % + நிறை × %) ÷ 100",
  "q4":"ஒரு அயனியில் {Z} புரோட்டான்கள், {e} எலக்ட்ரான்கள் உள்ளன. அதன் மின்சுமை என்ன, எலக்ட்ரான்கள் கூடுகளில் எவ்வாறு அமைந்துள்ளன?",
  "s4b":"கூடுகளை 2, 8, 8 … வரிசையில் நிரப்புக: {sh}"
 },
 kn:{
  "sw.el1":"ಹೈಡ್ರೋಜನ್","sw.el2":"ಹೀಲಿಯಂ","sw.el3":"ಲಿಥಿಯಂ","sw.el4":"ಬೆರಿಲಿಯಂ","sw.el5":"ಬೋರಾನ್","sw.el6":"ಕಾರ್ಬನ್","sw.el7":"ನೈಟ್ರೋಜನ್","sw.el8":"ಆಕ್ಸಿಜನ್","sw.el9":"ಫ್ಲೋರಿನ್","sw.el10":"ನಿಯಾನ್","sw.el11":"ಸೋಡಿಯಂ","sw.el12":"ಮೆಗ್ನೀಸಿಯಂ","sw.el13":"ಅಲ್ಯೂಮಿನಿಯಂ","sw.el14":"ಸಿಲಿಕಾನ್","sw.el15":"ಫಾಸ್ಫರಸ್","sw.el16":"ಗಂಧಕ","sw.el17":"ಕ್ಲೋರಿನ್","sw.el18":"ಆರ್ಗಾನ್","sw.el19":"ಪೊಟ್ಯಾಸಿಯಂ","sw.el20":"ಕ್ಯಾಲ್ಸಿಯಂ","sw.p1":"{n} ಪ್ರೋಟಾನ್","sw.pN":"{n} ಪ್ರೋಟಾನ್‌ಗಳು","sw.n1":"{n} ನ್ಯೂಟ್ರಾನ್","sw.nN":"{n} ನ್ಯೂಟ್ರಾನ್‌ಗಳು","sw.e1":"{n} ಎಲೆಕ್ಟ್ರಾನ್","sw.eN":"{n} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","sw.i.carbon":"ವಿಜ್ಞಾನಿಗಳು ಹಳೆಯ ಮೂಳೆಗಳ ಕಾರ್ಬನ್ ಪರಮಾಣುಗಳನ್ನು ನೋಡಿ ಅವುಗಳ ವಯಸ್ಸನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.","sw.i.chlorine":"ಕ್ಲೋರಿನ್ ಎರಡು ಬಗೆಯ ಕ್ಲೋರಿನ್ ಪರಮಾಣುಗಳ ಮಿಶ್ರಣ.","sw.i.hydrogen":"ಹೈಡ್ರೋಜನ್ ಅತ್ಯಂತ ಹಗುರವಾದ ಪರಮಾಣು, ಆದರೆ ಅದಕ್ಕೆ ಭಾರವಾದ ರೂಪಗಳೂ ಇವೆ.","sw.i.sodium":"ಅಡುಗೆ ಉಪ್ಪಿನಲ್ಲಿ ಸೋಡಿಯಂ ಆವೇಶವಿರುವ ಪರಮಾಣುವಾಗಿ ಇರುತ್ತದೆ.","sw.i.isobar":"ಬಾಳೆಹಣ್ಣಿನಲ್ಲಿ ಸ್ವಲ್ಪ ಪೊಟ್ಯಾಸಿಯಂ-40 ಇರುತ್ತದೆ, ಅದು ನಿಧಾನವಾಗಿ ಆರ್ಗಾನ್-40 ಅಥವಾ ಕ್ಯಾಲ್ಸಿಯಂ-40 ಆಗಿ ಬದಲಾಗುತ್ತದೆ.","sw.i.thomson":"ಹಳೆಯ ಟಿವಿ ಕೊಳವೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳ ಕಿರಣವನ್ನು ಹಾರಿಸುತ್ತದೆ: ಹೀಗೆಯೇ ಎಲೆಕ್ಟ್ರಾನ್ ಪತ್ತೆಯಾಯಿತು.","sw.has":"ಬೋರ್ಡ್‌ನ ಪರಮಾಣುವಿನಲ್ಲಿ {p}, {n} ಮತ್ತು {e} ಇವೆ.","sw.idea":"<b>ಪರಮಾಣುವಿನ</b> ನಡುವೆ <b>ಪ್ರೋಟಾನ್‌ಗಳು</b> (+) ಮತ್ತು ನ್ಯೂಟ್ರಾನ್‌ಗಳು (ಆವೇಶವಿಲ್ಲ) ಇರುವ ಪುಟ್ಟ ಕೇಂದ್ರವಿದೆ; <b>ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು</b> (−) ಅದರ ಸುತ್ತ ಪದರಗಳಲ್ಲಿ ಸುತ್ತುತ್ತವೆ. ಪ್ರೋಟಾನ್‌ಗಳ ಸಂಖ್ಯೆಯೇ ಅದು ಯಾವ ಧಾತು ಎಂದು ನಿರ್ಧರಿಸುತ್ತದೆ.","sw.z1":"{Z} ಪ್ರೋಟಾನ್ ಎಂದರೆ ಇದು {nm} ({s}). ರಾಶಿ ಸಂಖ್ಯೆ = ಪ್ರೋಟಾನ್ + ನ್ಯೂಟ್ರಾನ್ = {Z} + {N} = <b>{A}</b>, ಆದ್ದರಿಂದ ಇದು {nm}-{A}.","sw.zN":"{Z} ಪ್ರೋಟಾನ್‌ಗಳು ಎಂದರೆ ಇದು {nm} ({s}). ರಾಶಿ ಸಂಖ್ಯೆ = ಪ್ರೋಟಾನ್ + ನ್ಯೂಟ್ರಾನ್ = {Z} + {N} = <b>{A}</b>, ಆದ್ದರಿಂದ ಇದು {nm}-{A}.","sw.neutral":"{p} ಮತ್ತು {e}: + ಮತ್ತು − ಆವೇಶಗಳು ಒಂದನ್ನೊಂದು ರದ್ದುಗೊಳಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಪರಮಾಣು <b>ತಟಸ್ಥ</b>. ಪ್ರತಿ ಪದರದಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು: {sh}.","sw.lost1":"ಆವೇಶ = ಪ್ರೋಟಾನ್ − ಎಲೆಕ್ಟ್ರಾನ್ = {Z} − {e} = {q}. ಇದು {d} ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡಿದೆ, ಆದ್ದರಿಂದ ಇದು ಆವೇಶವಿರುವ ಪರಮಾಣು (<b>ಅಯಾನು</b>), {ion}.","sw.lostN":"ಆವೇಶ = ಪ್ರೋಟಾನ್ − ಎಲೆಕ್ಟ್ರಾನ್ = {Z} − {e} = {q}. ಇದು {d} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಕಳೆದುಕೊಂಡಿದೆ, ಆದ್ದರಿಂದ ಇದು ಆವೇಶವಿರುವ ಪರಮಾಣು (<b>ಅಯಾನು</b>), {ion}.","sw.gain1":"ಆವೇಶ = ಪ್ರೋಟಾನ್ − ಎಲೆಕ್ಟ್ರಾನ್ = {Z} − {e} = {q}. ಇದು {d} ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದಿದೆ, ಆದ್ದರಿಂದ ಇದು ಆವೇಶವಿರುವ ಪರಮಾಣು (<b>ಅಯಾನು</b>), {ion}.","sw.gainN":"ಆವೇಶ = ಪ್ರೋಟಾನ್ − ಎಲೆಕ್ಟ್ರಾನ್ = {Z} − {e} = {q}. ಇದು {d} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಪಡೆದಿದೆ, ಆದ್ದರಿಂದ ಇದು ಆವೇಶವಿರುವ ಪರಮಾಣು (<b>ಅಯಾನು</b>), {ion}.","sw.iso":"<b>ಸಮಸ್ಥಾನಿ</b> ಎಂದರೆ ಅದೇ ಧಾತು, ಆದರೆ ನ್ಯೂಟ್ರಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಬೇರೆ: {nm}-{A2} ನಲ್ಲಿ {N2} ನ್ಯೂಟ್ರಾನ್‌ಗಳಿವೆ.","sw.isoMix":"ಅದನ್ನು {pc}% ಬೆರೆಸಿದರೆ ಸರಾಸರಿ ರಾಶಿ {avg} ಆಗುತ್ತದೆ.","sw.isobar":"ರಾಶಿ ಸಂಖ್ಯೆ ಒಂದೇ ಆದರೆ ಪ್ರೋಟಾನ್‌ಗಳು ಬೇರೆ (<b>ಸಮಭಾರಿಗಳು</b>): {nm}-{A}, {list} ಒಂದೇ ತೂಕದ ಬೇರೆ ಬೇರೆ ಧಾತುಗಳು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಆವೇಶ ಬದಲಿಸಲು ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ಬದಲಿಸಿ; ಧಾತು ಬದಲಿಸಲು ಪ್ರೋಟಾನ್‌ಗಳನ್ನು ಬದಲಿಸಿ.",
  "ex.isobar":"🍌 ಸಮಭಾರಿಗಳು: ಆರ್ಗಾನ್-40, ಪೊಟ್ಯಾಸಿಯಂ-40, ಕ್ಯಾಲ್ಸಿಯಂ-40",
  "ex.thomson":"📺 ಥಾಮ್ಸನ್‌ನ ಎಲೆಕ್ಟ್ರಾನ್ ಮತ್ತು ಪ್ಲಮ್ ಪುಡ್ಡಿಂಗ್ ಪರಮಾಣು",
  "t4.isobar":"ಬಾಳೆಹಣ್ಣಿನಲ್ಲಿ ಸ್ವಲ್ಪ ಪೊಟ್ಯಾಸಿಯಂ-40 ಇದೆ; ಅದು ನಿಧಾನವಾಗಿ ಆರ್ಗಾನ್-40 ಅಥವಾ ಕ್ಯಾಲ್ಸಿಯಂ-40 ಆಗುತ್ತದೆ: A = 40 ಇರುವ ಮೂರು ಸಮಭಾರಿಗಳು. ಸಂಗ್ರಹವಾದ ಆರ್ಗಾನ್-40 ನಿಂದ ಭೂವಿಜ್ಞಾನಿಗಳು ಹಳೆಯ ಶಿಲೆಗಳ ವಯಸ್ಸನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "t4.thomson":"ಹಳೆಯ ಟಿವಿ ನಳಿಕೆಯಲ್ಲಿ ಎಲೆಕ್ಟ್ರಾನ್ ಕಿರಣ ಆವೇಶಿತ ಫಲಕಗಳ ನಡುವೆ ಬಾಗುತ್ತದೆ: ಥಾಮ್ಸನ್ (1897) ಹೀಗೆ e/m ಅಳೆದು ಎಲೆಕ್ಟ್ರಾನ್ ಕಂಡುಹಿಡಿದರು. ಪರಮಾಣುವನ್ನು ಧನಾವೇಶದ ಚೆಂಡು ಎಂದೂ, ಅದರಲ್ಲಿ {e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಪುಡ್ಡಿಂಗ್‌ನಲ್ಲಿ ಒಣದ್ರಾಕ್ಷಿಯಂತೆ ಹುದುಗಿವೆ ಎಂದೂ ಊಹಿಸಿದರು.",
  "c.isob":"ಸಮಭಾರಿಗಳು: ಒಂದೇ A = {A}, ಬೇರೆ Z",
  "c.pud":"ಥಾಮ್ಸನ್: ಪ್ಲಮ್ ಪುಡ್ಡಿಂಗ್",
  "c.beam":"ಎಲೆಕ್ಟ್ರಾನ್ ಕಿರಣ ಬಾಗುತ್ತದೆ",
  "c.thom":"ಥಾಮ್ಸನ್, 1897",
  "t5":"ಸಮಸ್ಥಾನಿಗಳಿಗೆ Z ಒಂದೇ; ಸಮಭಾರಿಗಳಿಗೆ A ಒಂದೇ. {s}-{A} ಮತ್ತು {iso} ಎಲ್ಲಕ್ಕೂ A = {A}, ಆದರೆ Z ಬೇರೆ; ಆದ್ದರಿಂದ ಅವು ಬೇರೆ ಬೇರೆ ಧಾತುಗಳು, ರಾಸಾಯನಿಕ ಗುಣಗಳೂ ಬೇರೆ.",
  "t5n":"ಸಮಸ್ಥಾನಿಗಳಿಗೆ Z ಒಂದೇ; ಸಮಭಾರಿಗಳಿಗೆ A ಒಂದೇ (ಆರ್ಗಾನ್-40, ಕ್ಯಾಲ್ಸಿಯಂ-40 ಹಾಗೆ). ಈ ಫಲಕದಲ್ಲಿ {s} ಪಕ್ಕ A = {A} ಇರುವ ಬೇರೆ ಧಾತು ಇಲ್ಲ.",
  "t6":"ಪರಮಾಣು ಮಾದರಿಗಳು: ಥಾಮ್ಸನ್ (1897) ಎಲೆಕ್ಟ್ರಾನ್ ಕಂಡುಹಿಡಿದು ಪ್ಲಮ್ ಪುಡ್ಡಿಂಗ್ ಮಾದರಿ ಕೊಟ್ಟರು; ರುದರ್‌ಫೋರ್ಡ್‌ನ ಚಿನ್ನದ ಹಾಳೆ ಪ್ರಯೋಗ (1911) ಸಣ್ಣ, ಭಾರವಾದ, ಧನಾವೇಶದ ನ್ಯೂಕ್ಲಿಯಸ್ ಕಂಡಿತು; ಬೋರ್ (1913) ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳನ್ನು ನಿರ್ದಿಷ್ಟ ಕವಚಗಳಲ್ಲಿ ಇಟ್ಟರು, ಇಲ್ಲಿ {sh}.",
  "t7":"ಪ್ಲಾಂಕ್‌ನ ಕ್ವಾಂಟಮ್ ಸಿದ್ಧಾಂತ: ಶಕ್ತಿ ಕೇವಲ ಪೊಟ್ಟಣಗಳಾಗಿ (ಕ್ವಾಂಟಾ) ಹೊರಸೂಸಲ್ಪಡುತ್ತದೆ ಅಥವಾ ಹೀರಲ್ಪಡುತ್ತದೆ, E = hν, h = 6.626 × 10⁻³⁴ J s. ಐನ್‌ಸ್ಟೈನ್ ಇದರಿಂದ ದ್ಯುತಿವಿದ್ಯುತ್ ಪರಿಣಾಮ ವಿವರಿಸಿದರು: ಆರಂಭಿಕ ಆವೃತ್ತಿಗಿಂತ ಕಡಿಮೆ ಆವೃತ್ತಿಯ ಬೆಳಕು ಎಷ್ಟೇ ಪ್ರಖರವಾಗಿದ್ದರೂ ಲೋಹದಿಂದ ಎಲೆಕ್ಟ್ರಾನ್ ಹೊರಹಾಕುವುದಿಲ್ಲ.",
  "t8":"ದ್ವಿಸ್ವಭಾವ: ಡಿ ಬ್ರಾಗ್ಲಿ ಪ್ರತಿ ಚಲಿಸುವ ಕಣಕ್ಕೂ ತರಂಗಾಂತರ ಕೊಟ್ಟರು, λ = h ÷ mv. ಹೈಸನ್‌ಬರ್ಗ್‌ನ ಅನಿಶ್ಚಿತತೆಯ ತತ್ವ, Δx × Δp ≥ h ÷ 4π, ಎಲೆಕ್ಟ್ರಾನ್‌ನ ನಿಖರ ಸ್ಥಾನ ಮತ್ತು ವೇಗ ಎರಡನ್ನೂ ಒಟ್ಟಿಗೆ ತಿಳಿಯಲಾಗದು ಎನ್ನುತ್ತದೆ; ಆದ್ದರಿಂದ ನಿಖರ ಕಕ್ಷೆಗಳಲ್ಲ, ಕಕ್ಷಕಗಳ (ಅದು ಇರುವ ಸಾಧ್ಯತೆಯ ಪ್ರದೇಶ) ಬಗ್ಗೆ ಮಾತನಾಡುತ್ತೇವೆ.",
  "q5":"{A} ಮತ್ತು {B} ಸಮಸ್ಥಾನಿಗಳೇ, ಸಮಭಾರಿಗಳೇ ಅಥವಾ ಸಮನ್ಯೂಟ್ರಾನಿಗಳೇ?",
  "k.iso":"ಸಮಸ್ಥಾನಿಗಳು (ಒಂದೇ Z, ಬೇರೆ A)",
  "k.bar":"ಸಮಭಾರಿಗಳು (ಒಂದೇ A, ಬೇರೆ Z)",
  "k.ton":"ಸಮನ್ಯೂಟ್ರಾನಿಗಳು (ಒಂದೇ N = A − Z)",
  "q6":"ಪ್ಲಾಂಕ್: {l} nm ತರಂಗಾಂತರದ ಬೆಳಕು ಫೋಟಾನ್‌ಗಳಾಗಿ ಬರುತ್ತದೆ. ಅದರ ಆವೃತ್ತಿ ಮತ್ತು ಒಂದು ಫೋಟಾನ್‌ನ ಶಕ್ತಿಯನ್ನು J ಮತ್ತು eV ಯಲ್ಲಿ ಕಂಡುಹಿಡಿಯಿರಿ (h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s).",
  "q7":"ಶಿಕ್ಷಕರ ದ್ಯುತಿಕೋಶ ಪ್ರದರ್ಶನದಲ್ಲಿ {l} nm ಬೆಳಕು ಶುದ್ಧ {m} ಲೋಹದ ಮೇಲೆ ಬೀಳುತ್ತದೆ (ಕಾರ್ಯ ಫಲನ W₀ = {w} eV). ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹೊರಬರುತ್ತವೆಯೇ? ಹೌದಾದರೆ ಗರಿಷ್ಠ ಚಲನ ಶಕ್ತಿ ಎಷ್ಟು?",
  "s7y":"E = {E} eV > W₀ = {w} eV, ಆದ್ದರಿಂದ ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹೊರಬರುತ್ತವೆ: ಚಲನ ಶಕ್ತಿ = {E} − {w} = {k} eV",
  "s7n":"E = {E} eV < W₀ = {w} eV: ಆರಂಭಿಕ ಮಿತಿಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಬೆಳಕು ಎಷ್ಟೇ ಪ್ರಖರವಾದರೂ ಎಲೆಕ್ಟ್ರಾನ್ ಬರುವುದಿಲ್ಲ",
  "a7y":"ಹೌದು · ಗರಿಷ್ಠ ಚಲನ ಶಕ್ತಿ = {k} eV",
  "a7n":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಹೊರಬರುವುದಿಲ್ಲ",
  "q8":"ಒಂದು ಎಲೆಕ್ಟ್ರಾನ್ {d} ಅಗಲದ ಪ್ರದೇಶದಲ್ಲಿ, ಸುಮಾರು ಒಂದು ಪರಮಾಣುವಿನ ಗಾತ್ರದಲ್ಲಿ, ಬಂಧಿತವಾಗಿದೆ. ಹೈಸನ್‌ಬರ್ಗ್‌ನ ಅನಿಶ್ಚಿತತೆಯ ತತ್ವದ ಪ್ರಕಾರ ಅದರ ವೇಗದಲ್ಲಿ ಕನಿಷ್ಠ ಅನಿಶ್ಚಿತತೆ ಎಷ್ಟು? (m = 9.11 × 10⁻³¹ kg)",
  "s8c":"ಇಷ್ಟು ದೊಡ್ಡ ಅನಿಶ್ಚಿತತೆ ಎಂದರೆ ಎಲೆಕ್ಟ್ರಾನ್‌ಗೆ ನಿಖರ ಪಥವಿಲ್ಲ: ಆದ್ದರಿಂದ ಕಕ್ಷಕಗಳನ್ನು ಬಳಸುತ್ತೇವೆ",
  "name":"ಪರಮಾಣು ರಚನೆ ಮತ್ತು ಸಮಸ್ಥಾನಿಗಳು",
  "fsub":"A = ರಾಶಿ ಸಂಖ್ಯೆ, Z = ಪರಮಾಣು ಸಂಖ್ಯೆ (ಪ್ರೋಟಾನ್‌ಗಳು), N = ನ್ಯೂಟ್ರಾನ್‌ಗಳು; ಆವೇಶ = ಪ್ರೋಟಾನ್ − ಎಲೆಕ್ಟ್ರಾನ್; ಸರಾಸರಿ ರಾಶಿ = Σ(A × %) ÷ 100",
  "idea":"ಪ್ರೋಟಾನ್ ಮತ್ತು ನ್ಯೂಟ್ರಾನ್‌ಗಳು ಸಣ್ಣ ನ್ಯೂಕ್ಲಿಯಸ್‌ನಲ್ಲಿ ಇರುತ್ತವೆ; ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಅದರ ಸುತ್ತ ಕವಚಗಳಲ್ಲಿ ಚಲಿಸುತ್ತವೆ. ಪ್ರೋಟಾನ್‌ಗಳ ಸಂಖ್ಯೆ ಧಾತುವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ. ಒಂದೇ ಧಾತುವಿನ ಬೇರೆ ಬೇರೆ ನ್ಯೂಟ್ರಾನ್ ಸಂಖ್ಯೆಯ ಪರಮಾಣುಗಳು ಸಮಸ್ಥಾನಿಗಳು: ರಾಸಾಯನಿಕ ಗುಣ ಒಂದೇ, ರಾಶಿ ಬೇರೆ.",
  "p.Z":"ಪ್ರೋಟಾನ್‌ಗಳು (ಪರಮಾಣು ಸಂಖ್ಯೆ Z)","p.N":"ನ್ಯೂಟ್ರಾನ್‌ಗಳು N","p.e":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು","p.N2":"ಸಮಸ್ಥಾನಿ 2 ರ ನ್ಯೂಟ್ರಾನ್‌ಗಳು","p.pc":"ಸಮಸ್ಥಾನಿ 2 ರ ಪಾಲು",
  "ex.carbon":"🦴 ಕಾರ್ಬನ್-12, ಕಾರ್ಬನ್-14 ಕಾಲನಿರ್ಣಯ","ex.chlorine":"🧪 ಕ್ಲೋರಿನ್: ಸರಾಸರಿ ರಾಶಿ 35.5","ex.hydrogen":"💧 ಹೈಡ್ರೋಜನ್ ಸಮಸ್ಥಾನಿಗಳು: ಭಾರಜಲ","ex.sodium":"🧂 ಉಪ್ಪಿನಲ್ಲಿ ಸೋಡಿಯಂ ಅಯಾನು",
  "v.el":"ಧಾತು","v.A":"ರಾಶಿ ಸಂಖ್ಯೆ A = Z + N","v.q":"ಆವೇಶ","v.sh":"ಎಲೆಕ್ಟ್ರಾನ್ ಕವಚಗಳು","v.iso2":"ಸಮಸ್ಥಾನಿ 2","v.avg":"ಸರಾಸರಿ ಪರಮಾಣು ರಾಶಿ",
  "t1":"{s}-{A}: {Z} ಪ್ರೋಟಾನ್ + {N} ನ್ಯೂಟ್ರಾನ್ = ರಾಶಿ ಸಂಖ್ಯೆ {A}. ಅದರ {e} ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು {sh} ಕವಚಗಳಲ್ಲಿವೆ.",
  "t2n":"ಪ್ರೋಟಾನ್ = ಎಲೆಕ್ಟ್ರಾನ್, ಆದ್ದರಿಂದ ಪರಮಾಣು ತಟಸ್ಥ (ಆವೇಶ 0).",
  "t2p":"ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳಿಗಿಂತ {d} ಪ್ರೋಟಾನ್ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು ಧನ ಅಯಾನು {ion}: ಇದು {d} ಎಲೆಕ್ಟ್ರಾನ್ ಕಳೆದುಕೊಂಡಿದೆ.",
  "t2m":"ಪ್ರೋಟಾನ್‌ಗಳಿಗಿಂತ {d} ಎಲೆಕ್ಟ್ರಾನ್ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಇದು ಋಣ ಅಯಾನು {ion}: ಇದು {d} ಎಲೆಕ್ಟ್ರಾನ್ ಪಡೆದಿದೆ.",
  "t3":"ಕೇಳಿ: ಎರಡು ಪರಮಾಣುಗಳಲ್ಲಿ {Z} ಪ್ರೋಟಾನ್‌ಗಳಿವೆ, ಆದರೆ ನ್ಯೂಟ್ರಾನ್ ಬೇರೆ. ಅವು ಒಂದೇ ಧಾತುವೇ? (ಹೌದು: Z ಒಂದೇ, ರಾಸಾಯನಿಕ ಗುಣ ಒಂದೇ, ರಾಶಿ ಮಾತ್ರ ಬೇರೆ. ಇವು ಸಮಸ್ಥಾನಿಗಳು.)",
  "t4.carbon":"ಜೀವಿಗಳು ಕಾರ್ಬನ್-14 ಅನ್ನು ಸದಾ ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ; ಸತ್ತ ನಂತರ ಅದು ಪ್ರತಿ 5730 ವರ್ಷಕ್ಕೆ ಅರ್ಧವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಮೂಳೆ ಅಥವಾ ಮರದಲ್ಲಿ ಉಳಿದ ಪ್ರಮಾಣ ಅದರ ವಯಸ್ಸನ್ನು ಹೇಳುತ್ತದೆ. ಫಲಕದ ಸರಾಸರಿ: {avg}.",
  "t4.chlorine":"{p1}% {s}-{A} ಮತ್ತು {pc}% {s}-{A2} ಸೇರಿ ಸರಾಸರಿ {avg}. ನೈಸರ್ಗಿಕ ಕ್ಲೋರಿನ್‌ನಲ್ಲಿ ಸುಮಾರು 75% Cl-35, 25% Cl-37 ಇವೆ, ಆದ್ದರಿಂದ ಆವರ್ತ ಕೋಷ್ಟಕದಲ್ಲಿ ಪೂರ್ಣಾಂಕವಲ್ಲ, 35.5 ಇದೆ.",
  "t4.hydrogen":"ಡ್ಯೂಟೀರಿಯಮ್ (1 ಪ್ರೋಟಾನ್ + 1 ನ್ಯೂಟ್ರಾನ್) ಭಾರಜಲವನ್ನು ನೀಡುತ್ತದೆ. ಎರಡು {s}-{A2} ಪರಮಾಣು, ಒಂದು ಆಕ್ಸಿಜನ್-16: 2 × {A2} + 16 = {mw} g/ಮೋಲ್ (ಸಾಮಾನ್ಯ ನೀರು: 18). ಭಾರತದ ಅಣು ರಿಯಾಕ್ಟರ್‌ಗಳು ನ್ಯೂಟ್ರಾನ್ ನಿಧಾನಗೊಳಿಸಲು ಭಾರಜಲ ಬಳಸುತ್ತವೆ.",
  "t4.sodium":"ಸೋಡಿಯಂ (2, 8, 1) ತನ್ನ ಹೊರಗಿನ ಎಲೆಕ್ಟ್ರಾನ್ ಅನ್ನು ಕ್ಲೋರಿನ್‌ಗೆ ಕೊಟ್ಟು Na⁺ (2, 8) ಆಗುತ್ತದೆ: ಅಡುಗೆ ಉಪ್ಪಿನಲ್ಲಿರುವ ಸೋಡಿಯಂ ಇದೇ. ಫಲಕದಲ್ಲಿ: {e} ಎಲೆಕ್ಟ್ರಾನ್, ಆವೇಶ {q}.",
  "c.p":"ಪ್ರೋಟಾನ್","c.n":"ನ್ಯೂಟ್ರಾನ್","c.e":"ಎಲೆಕ್ಟ್ರಾನ್","c.i1":"ಸಮಸ್ಥಾನಿ 1","c.i2":"ಸಮಸ್ಥಾನಿ 2","c.avg":"ಸರಾಸರಿ {a}",
  "c.half":"C-14: 5730 ವರ್ಷಕ್ಕೆ ಅರ್ಧ","c.ratio":"4 ರಲ್ಲಿ 3 ಪರಮಾಣು Cl-35","c.d2o":"H, D, T · ಭಾರ ಮಂಜು ಮುಳುಗುತ್ತದೆ","c.lat":"ಉಪ್ಪಿನ ಹರಳು: Na⁺, Cl⁻",
  "und.A":"{s}-{A} → {N} ನ್ಯೂಟ್ರಾನ್",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಪರಮಾಣುವಿನಲ್ಲಿ {Z} ಪ್ರೋಟಾನ್, {N} ನ್ಯೂಟ್ರಾನ್, {e} ಎಲೆಕ್ಟ್ರಾನ್ ಇವೆ. ಅದರ ರಾಶಿ ಸಂಖ್ಯೆ ಮತ್ತು ಆವೇಶ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ಆವೇಶ = ಪ್ರೋಟಾನ್ − ಎಲೆಕ್ಟ್ರಾನ್ = {Z} − {e} = {q}",
  "q2":"{s}-{A} ರ ಪರಮಾಣು ಸಂಖ್ಯೆ {Z}. ಅದರ ನ್ಯೂಕ್ಲಿಯಸ್‌ನಲ್ಲಿ ಎಷ್ಟು ನ್ಯೂಟ್ರಾನ್‌ಗಳಿವೆ?",
  "s2a":"ರಾಶಿ ಸಂಖ್ಯೆ = ಪ್ರೋಟಾನ್ + ನ್ಯೂಟ್ರಾನ್, ಆದ್ದರಿಂದ N = A − Z",
  "a2":"{N} ನ್ಯೂಟ್ರಾನ್",
  "q3":"ಒಂದು ಧಾತುವಿಗೆ ಎರಡು ಸಮಸ್ಥಾನಿಗಳಿವೆ: ರಾಶಿ {A1} ({p1}%), ರಾಶಿ {A2} ({p2}%). ಅದರ ಸರಾಸರಿ ಪರಮಾಣು ರಾಶಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3a":"ಸರಾಸರಿ = (ರಾಶಿ × % + ರಾಶಿ × %) ÷ 100",
  "q4":"ಒಂದು ಅಯಾನಿನಲ್ಲಿ {Z} ಪ್ರೋಟಾನ್, {e} ಎಲೆಕ್ಟ್ರಾನ್ ಇವೆ. ಅದರ ಆವೇಶ ಎಷ್ಟು, ಎಲೆಕ್ಟ್ರಾನ್‌ಗಳು ಕವಚಗಳಲ್ಲಿ ಹೇಗೆ ಜೋಡಣೆಯಾಗಿವೆ?",
  "s4b":"ಕವಚಗಳನ್ನು 2, 8, 8 … ಕ್ರಮದಲ್ಲಿ ತುಂಬಿ: {sh}"
 }
},
kw:{
  en:{law:["models of the atom","planck's quantum","planck","heisenberg","uncertainty principle","atomic structure","isotope","mass number","atomic number","protons","neutrons","subatomic","electron shell","average atomic mass","relative atomic mass","average mass"],
    ex:{isobar:["isobars","argon-40","potassium-40","calcium-40","k-40","ar-40"],thomson:["thomson","plum pudding","plum-pudding"],carbon:["carbon dating","carbon-14","carbon 14","c-14","radiocarbon","fossil","old bone"],chlorine:["chlorine-35","chlorine-37","cl-35","cl-37","35.5","chlorine isotope"],hydrogen:["heavy water","deuterium","tritium","hydrogen isotope","d2o"],sodium:["sodium ion","sodium-23","na+","na⁺","sodium atom"]},
    param:{Z:["protons"],N:["neutrons"],e:["electrons"]},
    pro:["proton"],neu:["neutron"],ele:["electron"],rb:[]},
  es:{law:["modelos atómicos","cuántica de planck","heisenberg","principio de incertidumbre","estructura atómica","isótopo","número másico","número atómico","protones","neutrones","subatómic","masa atómica media","masa atómica promedio"],
    ex:{isobar:["isóbaro","argón-40","potasio-40","calcio-40"],thomson:["thomson","pudín de pasas","pudin de pasas"],carbon:["datación","carbono-14","carbono 14","radiocarbono","fósil"],chlorine:["cloro-35","cloro-37","isótopos del cloro","35,5"],hydrogen:["agua pesada","deuterio","tritio","isótopos del hidrógeno"],sodium:["ion sodio","ion de sodio","sodio-23","átomo de sodio"]},
    param:{Z:["protones"],N:["neutrones"],e:["electrones"]},
    pro:["protón","protones"],neu:["neutrón","neutrones"],ele:["electrón","electrones"],rb:["isótopo","masa atómica media"]},
  hi:{law:["परमाणु मॉडल","प्लांक","हाइज़ेनबर्ग","अनिश्चितता सिद्धांत","परमाणु संरचना","समस्थानिक","द्रव्यमान संख्या","परमाणु संख्या","प्रोटॉन","न्यूट्रॉन","औसत परमाणु द्रव्यमान"],
    ex:{isobar:["समभारिक","आर्गन-40","पोटैशियम-40"],thomson:["थॉमसन","प्लम पुडिंग"],carbon:["कार्बन-14","कार्बन 14","काल-निर्धारण","काल निर्धारण","जीवाश्म"],chlorine:["क्लोरीन-35","क्लोरीन-37","क्लोरीन के समस्थानिक","35.5"],hydrogen:["भारी जल","भारी पानी","ड्यूटेरियम","ट्राइटियम"],sodium:["सोडियम आयन","सोडियम परमाणु","सोडियम-23"]},
    param:{Z:["प्रोटॉन"],N:["न्यूट्रॉन"],e:["इलेक्ट्रॉन"]},
    pro:["प्रोटॉन"],neu:["न्यूट्रॉन"],ele:["इलेक्ट्रॉन"],rb:["समस्थानिक","प्रोटॉन","न्यूट्रॉन","द्रव्यमान संख्या"]},
  te:{law:["పరమాణు నమూనా","ప్లాంక్","హైసెన్‌బర్గ్","అనిశ్చితత్వ సూత్ర","పరమాణు నిర్మాణ","ఐసోటోప్","సమస్థానీయ","ద్రవ్యరాశి సంఖ్య","పరమాణు సంఖ్య","ప్రోటాన్","న్యూట్రాన్","సగటు పరమాణు ద్రవ్యరాశి"],
    ex:{isobar:["ఐసోబార్","సమభారిక","ఆర్గాన్-40","పొటాషియం-40"],thomson:["థామ్సన్","ప్లమ్ పుడ్డింగ్"],carbon:["కార్బన్-14","కార్బన్ 14","కార్బన్ డేటింగ్","శిలాజ"],chlorine:["క్లోరిన్-35","క్లోరిన్-37","క్లోరిన్ ఐసోటోప్","క్లోరిన్ సమస్థానీయ","35.5"],hydrogen:["భారజల","భార జల","డ్యుటీరియం","ట్రిటియం"],sodium:["సోడియం అయాన్","సోడియం పరమాణు","సోడియం-23"]},
    param:{Z:["ప్రోటాన్"],N:["న్యూట్రాన్"],e:["ఎలక్ట్రాన్"]},
    pro:["ప్రోటాన్"],neu:["న్యూట్రాన్"],ele:["ఎలక్ట్రాన్"],rb:["ఐసోటోప్","సమస్థానీయ","ప్రోటాన్","న్యూట్రాన్","ద్రవ్యరాశి సంఖ్య"]},
  ta:{law:["அணு மாதிரி","பிளாங்க்","ஹைசன்பர்க்","நிச்சயமற்ற தன்மை","அணு அமைப்பு","ஐசோடோப்","நிறை எண்","அணு எண்","புரோட்டான்","நியூட்ரான்","சராசரி அணு நிறை"],
    ex:{isobar:["ஐசோபார்","ஆர்கான்-40","பொட்டாசியம்-40"],thomson:["தாம்சன்","பிளம் புட்டிங்"],carbon:["கார்பன்-14","கார்பன் 14","காலக்கணிப்பு","புதைபடிவ"],chlorine:["குளோரின்-35","குளோரின்-37","குளோரின் ஐசோடோப்","35.5"],hydrogen:["கனநீர்","கன நீர்","டியூட்டிரியம்","டிரிட்டியம்"],sodium:["சோடியம் அயனி","சோடியம் அணு","சோடியம்-23"]},
    param:{Z:["புரோட்டான்"],N:["நியூட்ரான்"],e:["எலக்ட்ரான்"]},
    pro:["புரோட்டான்"],neu:["நியூட்ரான்"],ele:["எலக்ட்ரான்"],rb:["ஐசோடோப்","புரோட்டான்","நியூட்ரான்","நிறை எண்"]},
  kn:{law:["ಪರಮಾಣು ಮಾದರಿ","ಪ್ಲಾಂಕ್","ಹೈಸನ್‌ಬರ್ಗ್","ಅನಿಶ್ಚಿತತೆಯ ತತ್ವ","ಪರಮಾಣು ರಚನೆ","ಸಮಸ್ಥಾನಿ","ಐಸೋಟೋಪ್","ರಾಶಿ ಸಂಖ್ಯೆ","ಪರಮಾಣು ಸಂಖ್ಯೆ","ಪ್ರೋಟಾನ್","ನ್ಯೂಟ್ರಾನ್","ಸರಾಸರಿ ಪರಮಾಣು ರಾಶಿ"],
    ex:{isobar:["ಸಮಭಾರಿ","ಆರ್ಗಾನ್-40","ಪೊಟ್ಯಾಸಿಯಂ-40"],thomson:["ಥಾಮ್ಸನ್","ಪ್ಲಮ್ ಪುಡ್ಡಿಂಗ್"],carbon:["ಕಾರ್ಬನ್-14","ಕಾರ್ಬನ್ 14","ಕಾಲನಿರ್ಣಯ","ಪಳೆಯುಳಿಕೆ"],chlorine:["ಕ್ಲೋರಿನ್-35","ಕ್ಲೋರಿನ್-37","ಕ್ಲೋರಿನ್ ಸಮಸ್ಥಾನಿ","35.5"],hydrogen:["ಭಾರಜಲ","ಭಾರ ಜಲ","ಡ್ಯೂಟೀರಿಯಮ್","ಟ್ರಿಟಿಯಮ್"],sodium:["ಸೋಡಿಯಂ ಅಯಾನು","ಸೋಡಿಯಂ ಪರಮಾಣು","ಸೋಡಿಯಂ-23"]},
    param:{Z:["ಪ್ರೋಟಾನ್"],N:["ನ್ಯೂಟ್ರಾನ್"],e:["ಎಲೆಕ್ಟ್ರಾನ್"]},
    pro:["ಪ್ರೋಟಾನ್"],neu:["ನ್ಯೂಟ್ರಾನ್"],ele:["ಎಲೆಕ್ಟ್ರಾನ್"],rb:["ಸಮಸ್ಥಾನಿ","ಐಸೋಟೋಪ್","ಪ್ರೋಟಾನ್","ನ್ಯೂಟ್ರಾನ್","ರಾಶಿ ಸಂಖ್ಯೆ"]}
}
});
})(window.TB);
