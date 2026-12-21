// Kinetic Theory of Gases — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='kinetictheory', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const R8=8.314, KB=1.381e-23, IDS=['room','hydrogen','tyre','syringe','helium'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'room';
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
const vr=(T,M)=>Math.sqrt(3*R8*Math.max(T,1e-9)/(Math.max(M,1e-6)/1000));
// 48 molecules: fixed start points and unit-gaussian 2D velocities (a fixed hash, no Math.random)
const hs=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const MOL=[]; for(let i=0;i<48;i++){ const u1=Math.max(hs(i*4+1),1e-4), u2=hs(i*4+2), u3=Math.max(hs(i*4+3),1e-4), u4=hs(i*4+4), r1=Math.sqrt(-2*Math.log(u1)), r2=Math.sqrt(-2*Math.log(u3));
  MOL.push({x:hs(i*7+5),y:hs(i*9+6),vx:r1*Math.cos(6.2832*u2),vy:r2*Math.sin(6.2832*u4)}); }
// view: speeds (Maxwell) · equipartition and specific heats; f = degrees of freedom (3 monatomic, 5 diatomic, 6 non-linear, 7 diatomic with vibration)
const MO=['vᵣₘₛ','Cv, Cp, γ'], FS=['f = 3','f = 5','f = 6','f = 7'], fOf=v=>[3,5,6,7][Math.max(0,FS.indexOf(v))];
const LAM=(T)=>KB*T/(Math.SQRT2*Math.PI*9e-20*101325);   // mean free path at 1 atm, molecular diameter 0.3 nm
const tri=(u,L)=>{ const m=((u%(2*L))+2*L)%(2*L); return m<=L?m:2*L-m; };
const GAS=[[2,/hydrogen|hidr[oó]geno|\bh2\b|\bh₂|हाइड्रोजन|హైడ్రోజన్|ஹைட்ரஜன்|ಹೈಡ್ರೋಜನ್/],[4,/helium|helio|हीलियम|హీలియం|ஹீலியம்|ಹೀಲಿಯಂ/],
  [44,/co2|co₂|carbon dioxide|di[oó]xido de carbono|कार्बन डाइऑक्साइड|కార్బన్ డయాక్సైడ్|கார்பன் டை ஆக்சைடு|ಇಂಗಾಲದ ಡೈಆಕ್ಸೈಡ್|ಕಾರ್ಬನ್ ಡೈಆಕ್ಸೈಡ್/],
  [32,/oxygen|ox[ií]geno|\bo2\b|\bo₂|ऑक्सीजन|ఆక్సిజన్|ஆக்சிஜன்|ಆಮ್ಲಜನಕ|ಆಕ್ಸಿಜನ್/],[28,/nitrogen|nitr[oó]geno|\bn2\b|\bn₂|नाइट्रोजन|నైట్రోజన్|நைட்ரஜன்|ಸಾರಜನಕ|ನೈಟ್ರೋಜನ್/],
  [40,/argon|आर्गन|ఆర్గాన్|ஆர்கான்|ಆರ್ಗಾನ್/]];
const TK=/([-−]?\d+(?:\.\d+)?)\s*(k(?![a-z])|kelvin|केल्विन|కెల్విన్|கெல்வின்|ಕೆಲ್ವಿನ್)/, TC=/([-−]?\d+(?:\.\d+)?)\s*(°\s*c\b|℃|celsius|degrees? c\b|grados|डिग्री|డిగ్రీ|டிகிரி|ಡಿಗ್ರಿ)/;
const MM=/(?:\bm\s*=\s*(\d+(?:\.\d+)?))|(\d+(?:\.\d+)?)\s*(?:g\s*\/\s*mol|ग्राम\s*\/\s*मोल|గ్రా\s*\/\s*మోల్|கி\s*\/\s*மோல்|ಗ್ರಾಂ\s*\/\s*ಮೋಲ್)/;
TB.topic({
id:ID, subj:'phy', ord:8.6, short:"vᵣₘₛ = √(3RT/M)",
hint:[],
route:[{kw:'kb', s:30},
  {re:'^(?=[\\s\\S]*(helium|helio|argon|nitrogen|nitr[oó]geno|oxygen|ox[ií]geno|hydrogen|hidr[oó]geno|monat|diat|monoat|हीलियम|नाइट्रोजन|ऑक्सीजन|हाइड्रोजन|परमाणुक|హీలియం|నైట్రోజన్|ఆక్సిజన్|హైడ్రోజన్|పరమాణుక|ஹீலியம்|நைட்ரஜன்|ஆக்சிஜன்|ஹைட்ரஜன்|ஓரணு|ஈரணு|ಹೀಲಿಯಂ|ಸಾರಜನಕ|ಆಮ್ಲಜನಕ|ಹೈಡ್ರೋಜನ್|ಪರಮಾಣು))(?=[\\s\\S]*(specific heat|calor(es)? espec[ií]fic|विशिष्ट ऊष्मा|విశిష్టోష్ణ|தன்வெப்ப|ವಿಶಿಷ್ಟೋಷ್ಣ|\\bcp\\b|\\bcv\\b|γ))', s:40}],   // specific heat of a named gas is kinetic theory (Cv, Cp, γ), not Q = mcΔT   // kinetic-theory words beat the gas laws (idealgas, boyle, charles), Graham and AC "rms"
formula:'vᵣₘₛ = √(3RT ÷ M) · KE = 3/2 kT',
params:{ T:{l:'p.T',u:'K',min:20,max:3000,step:1}, M:{l:'p.M',u:'',min:2,max:200,step:1}, mo:{l:'p.mo',choice:MO}, f:{l:'p.f',choice:FS} },
examples:[
  {id:'room',set:{T:300,M:29,mo:MO[0],f:FS[1]}},
  {id:'hydrogen',set:{T:1000,M:2,mo:MO[0],f:FS[1]}},
  {id:'tyre',set:{T:330,M:29,mo:MO[0],f:FS[1]}},
  {id:'syringe',set:{T:293,M:28,mo:MO[0],f:FS[1]}},
  {id:'helium',set:{T:300,M:4,mo:MO[1],f:FS[0]}}
],
calc(p){ const T=Math.max(p.T,1), M=Math.max(p.M,1)/1000, v=Math.sqrt(3*R8*T/M), va=Math.sqrt(8*R8*T/(Math.PI*M)), vm=Math.sqrt(2*R8*T/M);
  const fd=fOf(p.f), Cv=fd/2*R8;
  return {v,va,vm,ke:1.5*KB*T,kem:1.5*R8*T,tc:T-273.15,mo:Math.max(0,MO.indexOf(p.mo)),fd,U:fd/2*KB*T,Um:fd/2*R8*T,Cv,Cp:Cv+R8,g:(Cv+R8)/Cv,lam:LAM(T)}; },
vals(p,r,ex){ const mk=tx('u.molK');
  if(r.mo===1) return [['f',String(r.fd)],[tx('v.U'),sci(r.U)+' J'],[tx('v.Um'),fmt(r.Um/1000,3)+' kJ'],['Cv',fmt(r.Cv,3)+' '+mk],['Cp',fmt(r.Cp,3)+' '+mk],['γ = Cp ÷ Cv',fmt(r.g,3)]];
  return [[tx('v.rms'),fmt(r.v)+' m/s'],[tx('v.avg'),fmt(r.va)+' m/s'],[tx('v.mp'),fmt(r.vm)+' m/s'],[tx('v.ke'),sci(r.ke)+' J'],[tx('v.kem'),fmt(r.kem/1000,2)+' kJ'],[tx('v.tc'),fmt(r.tc,1)+' °C'],[tx('v.lam'),fmt(r.lam*1e9,3)+' nm']]; },
simple(p,r,ex){ const id=idOf(ex), out=[], T=fmt(p.T), M=fmt(p.M), v=fmt(r.v);
  const own=ex.set&&ex.set.M===p.M, gas=own?{room:'Air',hydrogen:'Hydrogen gas',tyre:'Air',syringe:'Gas',helium:'Helium'}[id]:'A gas';
  out.push(gas+({room:` in a room`,hydrogen:` high in the atmosphere`,tyre:` in a car tyre on a hot day`,syringe:` in a sealed syringe`,helium:` in a party balloon`}[id]||'')
    +` is at ${T} K (kelvin: degrees counted from absolute zero; that is ${fmt(r.tc,1).replace('-','−')} °C). Its molar mass is ${M} (how heavy a fixed huge number of its molecules is, in grams; air is about 29, hydrogen 2).`);
  if(r.mo===1){ const f=r.fd, ways={3:'move in 3 directions',5:'move in 3 directions and turn 2 ways',6:'move in 3 directions and turn 3 ways',7:'move in 3 directions, turn 2 ways and vibrate (counted as 2)'}[f];
    out.push(`A gas is countless tiny <b>molecules</b>. Each one stores energy in every way it can move, and each way gets an <b>equal share</b> of the heat.`);
    out.push(`Here each molecule can ${ways}: f = ${f} ways${f===3?' (single atoms, like helium)':f===5?' (two-atom molecules, like air)':f===6?' (bent molecules, like water vapour)':' (two-atom molecules when very hot)'}.`);
    out.push(`Heat to warm 1 mole (that fixed huge number of molecules) by 1 degree with the volume fixed: ${f} ÷ 2 × 8.314 = <b>${fmt(r.Cv,3)} J</b>. With the pressure fixed, add 8.314: ${fmt(r.Cp,3)} J. Their ratio is ${fmt(r.g,3)}.`);
    out.push(`Try it: switch f between 3 (helium) and 5 (air) and watch the ratio γ change between 1.67 and 1.4.`); return out; }
  out.push(`A gas is countless tiny <b>molecules</b> flying about and bouncing off each other and the walls. Hotter means <b>faster</b>, and lighter molecules move faster at the same temperature.`);
  out.push(`Typical speed = √(3 × 8.314 × ${T} ÷ ${fmt(p.M/1000,3)}) = <b>${v} m/s</b> (8.314 is the gas constant; the molar mass is in kg; √ means square root). That is ${fmt(r.v*3.6)} km/h${r.v*3.6>900?', faster than a passenger jet':''}.`);
  out.push({room:`They zig-zag, hitting each other billions of times a second, which is why a smell takes many seconds to cross a room. Their pushes on the walls make the air pressure.`,
    hydrogen:`Escape speed from Earth is 11,200 m/s, ${fmt(11200/r.v)} times this. `+(11200/r.v<6?`That is less than about 6 times, so the fastest molecules escape and the gas slowly leaks into space.`:`That is more than about 6 times, so Earth keeps this gas.`),
    tyre:`Hotter air hits the tyre wall harder and more often, so its pressure rises. Check tyre pressure when the tyres are cold.`,
    syringe:`Push the plunger slowly: the speed stays ${v} m/s, but the molecules hit the walls more often, so the pressure rises.`,
    helium:`Light helium atoms move fast and slip out through tiny gaps in the rubber, which is why a balloon goes flat in a day or two.`}[id]);
  if(p.T<90&&p.M>20) out.push(`This cold, air would already be a liquid: just a what-if.`);
  else if(id!=='hydrogen'&&p.T>400) out.push(`Gas this hot in a ${{room:'room',tyre:'tyre',syringe:'syringe',helium:'balloon'}[id]} is just a what-if.`);
  out.push(`Try it: make the temperature 4 times bigger and watch the speed curve stretch: the typical speed doubles.`);
  return out; },
talk(p,r,ex){ const id=idOf(ex), T=Math.max(p.T,1);
  const extra={helium:{P:fmt(1.2*r.v*r.v/3000,0)},room:{P:fmt(1.2*r.v*r.v/3000,0)},hydrogen:{k:fmt(11200/Math.max(r.v,1),1)},tyre:{P:fmt(320*T/300,0),tc:fmt(r.tc,0)},syringe:{v:fmt(r.v)}}[id];
  const lm={lam:fmt(r.lam*1e9,3),T:fmt(T),v:fmt(r.v)};
  if(r.mo===1){ const mk=tx('u.molK'), e={f:String(r.fd),U:sci(r.U),T:fmt(T),Cv:fmt(r.Cv,3)+' '+mk,Cp:fmt(r.Cp,3)+' '+mk,g:fmt(r.g,3)}; return [tx('e1',e),tx('e2'),tx('e3',e),tx('e4'),tx('t5')]; }
  return [tx('t1',{v:fmt(r.v),T:fmt(T),M:fmt(p.M)}), tx('t2',{v4:fmt(r.v*2),vh:fmt(vr(T,2)),vo:fmt(vr(T,32))}), tx('t3',{v:fmt(r.v)}), tx('t4.'+(id==='helium'?'room':id),extra||{P:fmt(1.2*r.v*r.v/3000,0)}), tx('t5'), tx('t6',lm), tx('t7',{vm:fmt(r.vm),va:fmt(r.va),v:fmt(r.v),T0:fmt(ex&&ex.set?ex.set.T:300)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink;
  if(id==='hydrogen') sky(c,W,H,'#05071a','#1b3a78'); else sky(c,W,H);
  // the container: a room, a patch of high atmosphere, a tyre, a sealed syringe
  const bx=40, by=90, bw=380, bh=340;
  c.save();
  if(id==='room'){ c.fillStyle='rgba(255,224,178,0.25)'; c.fillRect(bx,by,bw,bh); c.strokeStyle='#8d6e63'; c.lineWidth=6; c.strokeRect(bx,by,bw,bh);
    c.fillStyle='#8d6e63'; c.fillRect(bx+bw-70,by+bh-120,50,120); c.fillStyle='rgba(129,212,250,0.5)'; c.fillRect(bx+30,by+40,90,70); }
  else if(id==='hydrogen'){ c.fillStyle='rgba(144,202,249,0.12)'; c.fillRect(bx,by,bw,bh); c.fillStyle='#2e7d32'; c.beginPath(); c.arc(bx+bw/2,by+bh+900,940,0,7); c.fill();
    c.fillStyle='rgba(255,255,255,0.8)'; for(let i=0;i<14;i++){ c.fillRect(bx+hs(i)*bw,by+hs(i+20)*60,2,2); } }
  else if(id==='tyre'){ c.strokeStyle='#212121'; c.lineWidth=30; rr(c,bx+15,by+15,bw-30,bh-30,90); c.stroke(); c.fillStyle='rgba(120,144,156,0.25)'; rr(c,bx+30,by+30,bw-60,bh-60,75); c.fill();
    c.fillStyle='#ffb300'; c.globalAlpha=0.35+0.15*Math.sin(t*2); c.beginPath(); c.arc(bx+bw-20,by-40,30,0,7); c.fill(); c.globalAlpha=1; }
  else if(id==='helium'){ c.fillStyle='rgba(244,143,177,0.35)'; c.beginPath(); c.ellipse(bx+bw/2,by+bh/2,bw/2,bh/2,0,0,7); c.fill(); c.strokeStyle='#ec407a'; c.lineWidth=4; c.stroke();
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(bx+bw/2,by+bh); c.quadraticCurveTo(bx+bw/2+30,by+bh+40,bx+bw/2,by+bh+70); c.stroke(); }
  else { c.fillStyle='rgba(200,230,255,0.25)'; c.fillRect(bx,by+40,bw,bh-80); c.strokeStyle=ink; c.lineWidth=3; c.strokeRect(bx,by+40,bw,bh-80);
    const px=bx+bw-60+(done?0:12*Math.sin(t*1.3)); c.fillStyle='#78909c'; c.fillRect(px,by+40,14,bh-80); c.fillRect(px+14,by+bh/2-6,90,12); c.fillRect(px+100,by+bh/2-40,10,80);
    c.fillStyle=ink; c.fillRect(bx-20,by+bh/2-5,20,10); }
  c.restore();
  // molecules: each speed follows the Maxwell spread around vᵣₘₛ; drawn speed grows with the log of the real speed
  const ix=bx+40, iy=by+(id==='syringe'?60:40), iw=(id==='syringe'?bw-120:bw-80), ih=(id==='syringe'?bh-120:bh-80);
  const sc=clamp(14*Math.log10(1+r.v/10),3,60)/1.6, tt=done?2.3:t, rad=clamp(2.5+Math.log2(Math.max(p.M,2))*0.8,3,9);
  for(let i=0;i<MOL.length;i++){ const m=MOL[i], sp=Math.hypot(m.vx,m.vy);
    const x=ix+tri(m.x*iw+m.vx*sc*tt*10,iw), y=iy+tri(m.y*ih+m.vy*sc*tt*10,ih);
    c.fillStyle=sp>2?THEME.force:sp<0.8?THEME.vel:THEME.gold; c.beginPath(); c.arc(x,y,rad,0,7); c.fill(); }
  label(c,tx('c.ex.'+id),bx+bw/2,by-24,ink,15);
  label(c,'T = '+fmt(p.T)+' K',bx+bw/2,by+bh+30,THEME.fric,16);
  if(r.mo===1){ // equipartition: the molecule and its degrees of freedom, then Cv, Cp bars
    const gx=480, gy=110, gw=450, mx=gx+110, my=gy+120, spin=done?0.6:t*1.5;
    c.fillStyle=THEME.panel; rr(c,gx-10,gy-20,gw+20,420,12); c.fill();
    c.fillStyle=THEME.gold; if(r.fd===3){ c.beginPath(); c.arc(mx,my,16,0,7); c.fill(); }
    else { const a=spin, dx=34*Math.cos(a), dy=14*Math.sin(a); if(r.fd===7){ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); for(let i=0;i<=12;i++){ const u=i/12; c.lineTo(mx-dx+2*dx*u+(i%2?4:-4)*Math.sin(a+1.57),my-dy+2*dy*u+(i%2?4:-4)*Math.cos(a+1.57)); } c.stroke(); }
      else { c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(mx-dx,my-dy); c.lineTo(mx+dx,my+dy); c.stroke(); }
      [[mx-dx,my-dy],[mx+dx,my+dy]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,13,0,7); c.fill(); }); if(r.fd===6){ c.beginPath(); c.arc(mx,my-30,11,0,7); c.fill(); } }
    arrow(c,mx,my,mx+70,my,THEME.vel,null,3); arrow(c,mx,my,mx,my-70,THEME.vel,null,3); arrow(c,mx,my,mx-45,my+40,THEME.vel,null,3);
    if(r.fd>3){ c.strokeStyle=THEME.fric; c.lineWidth=2; c.beginPath(); c.arc(mx,my,52,0.3,2.6); c.stroke(); c.beginPath(); c.arc(mx,my,62,3.6,5.6); c.stroke(); }
    label(c,'3 '+tx('c.tr'),gx+300,gy+40,THEME.vel,14); if(r.fd>3) label(c,(r.fd===6?'3':'2')+' '+tx('c.rot'),gx+300,gy+70,THEME.fric,14); if(r.fd===7) label(c,'2 '+tx('c.vib'),gx+300,gy+100,THEME.muted,14);
    label(c,'U = f × ½kT = '+r.fd+' × ½kT',gx+gw/2,gy+200,THEME.ink,15);
    const mk=tx('u.molK'), bars=[['Cv',r.Cv,THEME.vel],['Cp',r.Cp,THEME.force]], g2=done?1:clamp(t/1.6,0,1);
    bars.forEach(([n,v,col],i)=>{ const y=gy+250+i*56; label(c,n+' = '+fmt(v,3)+' '+mk,gx+20,y,col,14,'left'); c.fillStyle=THEME.grid; c.fillRect(gx+20,y+16,gw-40,22); c.fillStyle=col; c.fillRect(gx+20,y+16,(gw-40)*clamp(v/(4.5*R8),0,1)*g2,22); });
    label(c,'γ = Cp ÷ Cv = '+fmt(r.g,3),gx+gw/2,gy+378,THEME.gold,16);
    readout(c,['Cv = (f/2) R','Cp = Cv + R'],W-250,12); return; }
  // Maxwell speed distribution: this example's own temperature (dashed) and the board's now (solid)
  const gx=500, gy=150, gw=420, gh=260, s0=ex&&ex.set?ex.set:{T:300,M:29}, vref=vr(s0.T,s0.M);
  const vmax=Math.max(r.v,vref)*2.4, f=(v,T,M)=>{ const a=M/1000/(2*R8*T); return Math.pow(a/Math.PI,1.5)*4*Math.PI*v*v*Math.exp(-a*v*v); };
  const peak=Math.max(f(r.vm,Math.max(p.T,1),Math.max(p.M,1)),f(Math.sqrt(2*R8*s0.T/(s0.M/1000)),s0.T,s0.M))*1.1;
  c.fillStyle=THEME.panel; rr(c,gx-30,gy-50,gw+50,gh+110,12); c.fill();
  label(c,tx('c.dist'),gx+gw/2,gy-28,THEME.muted,13);
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
  const X=v=>gx+gw*v/vmax, Y=y=>gy+gh-gh*clamp(y/peak,0,1), grow=done?1:clamp(t/1.6,0,1);
  c.save(); c.setLineDash([6,5]); c.strokeStyle=THEME.muted; c.beginPath(); for(let k=0;k<=80;k++){ const v=vmax*k/80, y=Y(f(v,s0.T,s0.M)); k?c.lineTo(X(v),y):c.moveTo(X(v),y); } c.stroke(); c.restore();
  c.strokeStyle=THEME.vel; c.lineWidth=3; c.beginPath(); for(let k=0;k<=Math.round(80*grow);k++){ const v=vmax*k/80, y=Y(f(v,Math.max(p.T,1),Math.max(p.M,1))); k?c.lineTo(X(v),y):c.moveTo(X(v),y); } c.stroke();
  [[r.vm,THEME.gold,'vₘₚ',0],[r.va,THEME.good,'v̄',1],[r.v,THEME.force,'vᵣₘₛ',2]].forEach(([v,col,n,i])=>{ const x=X(v); c.strokeStyle=col; c.lineWidth=2; c.beginPath(); c.moveTo(x,gy+gh); c.lineTo(x,gy+10); c.stroke(); label(c,n,x,gy+4+i*22,col,13); });
  label(c,'vᵣₘₛ = '+fmt(r.v)+' m/s',X(r.v),gy+gh+26,THEME.force,14);
  label(c,tx('c.speed'),gx+gw/2,gy+gh+52,THEME.muted,12);
  readout(c,['vᵣₘₛ = √(3RT ÷ M)','= √(3 × 8.314 × '+fmt(p.T)+' ÷ '+fmt(p.M/1000,3)+')'],W-360,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{T:fmt(p.T),M:fmt(p.M)}),steps:['vᵣₘₛ = √(3RT ÷ M)',`vᵣₘₛ = √(3 × 8.314 × ${fmt(p.T)} ÷ ${fmt(p.M/1000,3)})`],ans:'vᵣₘₛ = '+fmt(r.v)+' m/s'};
  const g2=pick([[2,'H₂'],[4,'He'],[28,'N₂'],[32,'O₂'],[44,'CO₂']]), T2=rint(250,500,50);
  const q2={q:tx('q2',{g:g2[1],M:g2[0],T:T2}),steps:['vᵣₘₛ = √(3RT ÷ M)',`= √(3 × 8.314 × ${T2} ÷ ${fmt(g2[0]/1000,3)})`],ans:'vᵣₘₛ = '+fmt(vr(T2,g2[0]))+' m/s'};
  const k3=pick([4,9,16]), T3=pick([200,250,300]), v3=pick([400,500,600]);
  const q3={q:tx('q3',{T:T3,v:v3,T2:T3*k3}),steps:[tx('s3'),`v₂ = ${v3} × √(${T3*k3} ÷ ${T3}) = ${v3} × ${Math.sqrt(k3)}`],ans:'v₂ = '+fmt(v3*Math.sqrt(k3))+' m/s'};
  const T4=rint(200,600,100);
  const q4={q:tx('q4',{T:T4}),steps:['KE = 3/2 kT',`KE = 1.5 × 1.38 × 10⁻²³ × ${T4}`],ans:'KE = '+sci(1.5*1.38e-23*T4)+' J'};
  if(r.mo===1){ const mk=tx('u.molK'); cur.q=tx('q1e',{f:String(r.fd),T:fmt(p.T)}); cur.steps=[`Cv = (f/2) R = ${r.fd/2} × 8.314 = ${fmt(r.Cv,3)} ${mk}`,`Cp = Cv + R = ${fmt(r.Cp,3)} ${mk}`,`γ = Cp ÷ Cv = ${fmt(r.g,3)}`]; cur.ans=`U = ${r.fd}/2 × k × ${fmt(p.T)} = ${sci(r.U)} J, γ = ${fmt(r.g,3)}`; }
  const f5=pick([3,5,7]), mk=tx('u.molK');
  const q5={q:tx('q5',{f:f5}),steps:[`Cv = (f/2) R = ${f5/2} × 8.314 = ${fmt(f5/2*R8,3)} ${mk}`,`Cp = Cv + R = ${fmt((f5/2+1)*R8,3)} ${mk}`],ans:`γ = Cp ÷ Cv = ${fmt((f5+2)/f5,3)}`};
  const T6=pick([273,300,373]), d6=pick([2,3,4]), l6=KB*T6/(Math.SQRT2*Math.PI*Math.pow(d6*1e-10,2)*101325);
  const q6={q:tx('q6',{T:T6,d:d6/10}),steps:['λ = kT ÷ (√2 π d² P)',`λ = 1.38 × 10⁻²³ × ${T6} ÷ (1.414 × 3.142 × (${d6} × 10⁻¹⁰)² × 1.013 × 10⁵)`],ans:`λ = ${sci(l6)} m`};
  const T7=pick([300,400,500]);
  const q7={q:tx('q7',{T:T7}),steps:[tx('s7'),`U = 5/2 × 8.314 × ${T7}`],ans:`U = ${fmt(2.5*R8*T7/1000,3)} kJ`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const use=v=>nums.filter(n=>n.v===v||n.v===-v).forEach(n=>n.kind='used');
  const tk=TK.exec(q), tc=TC.exec(q);
  if(tk){ const v=+tk[1].replace('−','-'); use(Math.abs(v)); setP('T',v); }
  else if(tc){ const v=+tc[1].replace('−','-'); use(Math.abs(v)); setP('T',v+273,tx('und.T',{c:fmt(v),T:fmt(v+273)})); }
  const mm=MM.exec(q); if(mm){ const v=+(mm[1]||mm[2]); use(v); setP('M',v); }
  else { const g=GAS.find(([,re])=>re.test(q)); if(g){ setP('M',g[0],tx('und.gas',{M:g[0]})); if(g[0]===4||g[0]===40) setP('f',FS[0]); else setP('f',FS[1]); } }
  if(x.has(q,x.KW.mcp||[])) setP('mo',MO[1],tx('und.cp'));
  if(x.has(q,x.KW.fmono||[])) setP('f',FS[0]); else if(x.has(q,x.KW.fvib||[])) setP('f',FS[3]); else if(x.has(q,x.KW.fpoly||[])) setP('f',FS[2]); else if(x.has(q,x.KW.fdi||[])) setP('f',FS[1]);
},
tests:[
  ["en","rms speed of air molecules in a room at 300 K","room",{"T":300,"M":29}],
  ["en","kinetic theory: hydrogen molecules escaping the upper atmosphere at 1000 K","hydrogen",{"T":1000,"M":2}],
  ["en","speed of the gas molecules in a car tyre on a hot day, 57 °C","tyre",{"T":330}],
  ["en","rms speed of nitrogen molecules in a sealed syringe at 20 °C","syringe",{"T":293,"M":28}],
  ["en","root mean square speed of oxygen in a room at 400 K","room",{"T":400,"M":32}],
  ["es","velocidad cuadrática media de las moléculas de aire en una habitación a 300 K","room",{"T":300,"M":29}],
  ["es","teoría cinética: hidrógeno que escapa de la atmósfera a 1000 K","hydrogen",{"T":1000,"M":2}],
  ["hi","कमरे में हवा के अणुओं की वर्ग माध्य मूल चाल, 300 K","room",{"T":300}],
  ["te","వేడి రోజున టైరులోని వాయు అణువుల వర్గ మధ్యమ మూల వడి, 330 K","tyre",{"T":330}],
  ["ta","மூடிய ஊசிக்குழலில் உள்ள நைட்ரஜன் மூலக்கூறுகளின் சராசரி இருமடி மூல வேகம்","syringe",{"M":28}],
  ["kn","ಅನಿಲಗಳ ಚಲನ ಸಿದ್ಧಾಂತ: ವಾತಾವರಣದಿಂದ ತಪ್ಪಿಸಿಕೊಳ್ಳುವ ಹೈಡ್ರೋಜನ್, 1000 K","hydrogen",{"T":1000,"M":2}],
  ["en","specific heats of helium in a party balloon at 300 K: degrees of freedom, cp and cv","helium",{"T":300,"M":4,"mo":"Cv, Cp, γ","f":"f = 3"}],
  ["es","calores específicos del helio en un globo de fiesta a 300 K","helium",{"T":300,"M":4,"mo":"Cv, Cp, γ","f":"f = 3"}],
  ["hi","पार्टी गुब्बारे में हीलियम की विशिष्ट ऊष्मा, 300 K","helium",{"T":300,"M":4,"mo":"Cv, Cp, γ","f":"f = 3"}],
  ["te","పార్టీ బుడగలో హీలియం విశిష్టోష్ణాలు, 300 K","helium",{"T":300,"M":4,"mo":"Cv, Cp, γ","f":"f = 3"}],
  ["ta","விழா பலூனில் ஹீலியம் வாயுவின் தன்வெப்ப ஏற்புத்திறன், 300 K","helium",{"T":300,"M":4,"mo":"Cv, Cp, γ","f":"f = 3"}],
  ["kn","ಪಾರ್ಟಿ ಬಲೂನಿನಲ್ಲಿ ಹೀಲಿಯಂನ ವಿಶಿಷ್ಟೋಷ್ಣ, 300 K","helium",{"T":300,"M":4,"mo":"Cv, Cp, γ","f":"f = 3"}],
  ["en","equipartition: diatomic nitrogen in a room at 500 K, degrees of freedom","room",{"T":500,"M":28,"mo":"Cv, Cp, γ","f":"f = 5"}]
],
i18n:{
 en:{
  "t7":"Maxwell–Boltzmann distribution: few molecules are very slow or very fast. The peak is the most probable speed vₘₚ = √(2RT ÷ M) = {vm} m/s, then the mean v̄ = {va} m/s, then vᵣₘₛ = {v} m/s. Compare with the dashed curve at {T0} K: heating flattens the curve and moves it right, while the area (the number of molecules) stays the same. Only the fast tail evaporates or reacts.",
  "name":"Kinetic Theory of Gases",
  "fsub":"gas molecules move fast and at random; their root-mean-square speed depends only on the temperature T (in K) and the molar mass M (in kg/mol)",
  "idea":"A gas is a crowd of molecules flying in straight lines and bouncing off each other and the walls. Their average kinetic energy is set by temperature alone: hotter means faster, and lighter molecules move faster at the same temperature.",
  "p.T":"temperature T","p.M":"molar mass M (g/mol)",
  "ex.room":"🏠 Air molecules in a room","ex.hydrogen":"🌍 Hydrogen leaving the atmosphere","ex.tyre":"🚗 Tyre on a hot day","ex.syringe":"💉 Gas in a sealed syringe",
  "v.rms":"rms speed vᵣₘₛ","v.avg":"average speed v̄","v.mp":"most probable speed vₘₚ","v.ke":"average kinetic energy of one molecule","v.kem":"kinetic energy of 1 mole","v.tc":"temperature in Celsius",
  "t1":"At {T} K, molecules of molar mass {M} g/mol move at vᵣₘₛ = {v} m/s, faster than a passenger jet.",
  "t2":"vᵣₘₛ ∝ √(T ÷ M): four times the temperature doubles the speed to {v4} m/s. At this temperature hydrogen moves at {vh} m/s but oxygen only {vo} m/s.",
  "t3":"Ask: if molecules move at about {v} m/s, why does a smell take many seconds to cross a room? (They collide billions of times a second and zig-zag.)",
  "t4.room":"The pushes of these molecules on the walls are the air pressure: P = ⅓ρvᵣₘₛ². With air density 1.2 kg/m³ that gives about {P} kPa.",
  "t4.hydrogen":"Escape speed from Earth is 11.2 km/s, only {k} times vᵣₘₛ here. A planet keeps a gas for billions of years only if escape speed is more than about 6 times vᵣₘₛ, so the fastest hydrogen molecules leak into space.",
  "t4.tyre":"In a closed tyre the volume hardly changes, so pressure rises with T: a tyre at 320 kPa (absolute) at 27 °C reaches about {P} kPa at {tc} °C. Check tyre pressure when the tyres are cold.",
  "t4.syringe":"Push the plunger slowly (same temperature): vᵣₘₛ stays {v} m/s, but the molecules hit each square centimetre more often, so the pressure rises. That is Boyle's law explained by molecules.",
  "q1":"On the board: find the rms speed of gas molecules of molar mass {M} g/mol at {T} K. (R = 8.314 J/mol·K)",
  "q2":"Find the rms speed of {g} molecules (M = {M} g/mol) at {T} K.",
  "q3":"A gas has vᵣₘₛ = {v} m/s at {T} K. Find vᵣₘₛ at {T2} K.",
  "s3":"vᵣₘₛ ∝ √T, so v₂ = v₁ × √(T₂ ÷ T₁)",
  "q4":"Find the average kinetic energy of one gas molecule at {T} K. (k = 1.38 × 10⁻²³ J/K)",
  "und.T":"{c} °C → T = {T} K","und.gas":"gas → M = {M} g/mol",
  "c.dist":"how many molecules have each speed","c.speed":"speed of molecules (m/s)",
  "c.ex.room":"air in a room","c.ex.hydrogen":"high atmosphere","c.ex.tyre":"air in a tyre","c.ex.syringe":"sealed syringe",
  "p.mo":"view","p.f":"degrees of freedom f","ex.helium":"🎈 Helium in a party balloon","c.ex.helium":"helium in a balloon","u.molK":"J/(mol·K)","v.U":"energy per molecule (f/2)kT","v.Um":"energy per mole (f/2)RT","v.lam":"mean free path at 1 atm","c.tr":"moving (x, y, z)","c.rot":"turning","c.vib":"vibrating","e1":"Equipartition: every degree of freedom gets ½kT of energy. With f = {f}, a molecule has on average {U} J at {T} K.","e2":"Degrees of freedom: a monatomic gas (He, Ar) can only move along x, y, z, so f = 3; a diatomic one (O₂, N₂) can also turn two ways, f = 5; at high temperature it also vibrates, f = 7.","e3":"Specific heats: Cv = (f/2)R = {Cv}, Cp = Cv + R = {Cp} (Mayer's relation), so γ = Cp ÷ Cv = {g}.","e4":"Ask: why does 1 mol of nitrogen need more heat than 1 mol of helium to warm by 1 K? (Nitrogen also stores energy in turning, so f is larger.)","t5":"Kinetic theory assumes: a gas is a huge number of tiny molecules in random motion; they take up almost no room; they collide elastically with each other and the walls; and there are no forces between them except in collisions. Pressure is their hits on the walls: P = ⅓ρvᵣₘₛ².","t6":"Mean free path: between two collisions a molecule moves on average λ = kT ÷ (√2 π d² P), only about {lam} nm at {T} K and 1 atm (d ≈ 0.3 nm). So a smell spreads slowly although vᵣₘₛ = {v} m/s.","q1e":"On the board: a gas with f = {f} degrees of freedom is at {T} K. Find the mean energy per molecule, Cv, Cp and γ.","q5":"A gas has f = {f} degrees of freedom. Find Cv, Cp and γ for it (R = 8.314 J/mol·K).","q6":"Find the mean free path of molecules of diameter {d} nm in a gas at {T} K and 1 atm (k = 1.38 × 10⁻²³ J/K, 1 atm = 1.013 × 10⁵ Pa).","q7":"Find the total internal energy of 1 mol of a diatomic gas (f = 5) at {T} K.","s7":"Equipartition: U = (f/2) R T for 1 mol, f = 5.","und.cp":"specific heats view"
 },
 es:{
  "t7":"Distribución de Maxwell–Boltzmann: pocas moléculas son muy lentas o muy rápidas. El pico es la rapidez más probable vₘₚ = √(2RT ÷ M) = {vm} m/s, luego la media v̄ = {va} m/s y luego vᵣₘₛ = {v} m/s. Compara con la curva discontinua a {T0} K: al calentar, la curva se aplana y se desplaza a la derecha, mientras el área (el número de moléculas) no cambia. Solo la cola rápida se evapora o reacciona.",
  "name":"Teoría cinética de los gases",
  "fsub":"las moléculas de un gas se mueven rápido y al azar; su velocidad cuadrática media depende solo de la temperatura T (en K) y de la masa molar M (en kg/mol)",
  "idea":"Un gas es una multitud de moléculas que vuelan en línea recta y chocan entre sí y con las paredes. Su energía cinética media depende solo de la temperatura: más caliente es más rápido, y a igual temperatura las moléculas ligeras van más rápido.",
  "p.T":"temperatura T","p.M":"masa molar M (g/mol)",
  "ex.room":"🏠 Moléculas de aire en una habitación","ex.hydrogen":"🌍 Hidrógeno que escapa de la atmósfera","ex.tyre":"🚗 Neumático en un día caluroso","ex.syringe":"💉 Gas en una jeringa cerrada",
  "v.rms":"velocidad cuadrática media vᵣₘₛ","v.avg":"velocidad media v̄","v.mp":"velocidad más probable vₘₚ","v.ke":"energía cinética media de una molécula","v.kem":"energía cinética de 1 mol","v.tc":"temperatura en grados Celsius",
  "t1":"A {T} K, las moléculas de masa molar {M} g/mol se mueven a vᵣₘₛ = {v} m/s, más rápido que un avión de pasajeros.",
  "t2":"vᵣₘₛ ∝ √(T ÷ M): con cuatro veces la temperatura la velocidad se duplica, {v4} m/s. A esta temperatura el hidrógeno va a {vh} m/s y el oxígeno solo a {vo} m/s.",
  "t3":"Pregunta: si las moléculas van a unos {v} m/s, ¿por qué un olor tarda muchos segundos en cruzar una habitación? (Chocan miles de millones de veces por segundo y zigzaguean.)",
  "t4.room":"Los golpes de estas moléculas contra las paredes son la presión del aire: P = ⅓ρvᵣₘₛ². Con una densidad del aire de 1,2 kg/m³ sale unos {P} kPa.",
  "t4.hydrogen":"La velocidad de escape de la Tierra es 11,2 km/s, solo {k} veces vᵣₘₛ aquí. Un planeta retiene un gas miles de millones de años solo si la velocidad de escape supera unas 6 veces vᵣₘₛ, así que el hidrógeno más rápido se escapa al espacio.",
  "t4.tyre":"En un neumático cerrado el volumen casi no cambia, así que la presión sube con T: un neumático a 320 kPa (absolutos) a 27 °C llega a unos {P} kPa a {tc} °C. Revisa la presión con los neumáticos fríos.",
  "t4.syringe":"Empuja el émbolo despacio (misma temperatura): vᵣₘₛ sigue en {v} m/s, pero las moléculas golpean cada centímetro cuadrado más a menudo y la presión sube. Es la ley de Boyle explicada con moléculas.",
  "q1":"En la pizarra: halla la velocidad cuadrática media de moléculas de masa molar {M} g/mol a {T} K. (R = 8,314 J/mol·K)",
  "q2":"Halla la velocidad cuadrática media de las moléculas de {g} (M = {M} g/mol) a {T} K.",
  "q3":"Un gas tiene vᵣₘₛ = {v} m/s a {T} K. Halla vᵣₘₛ a {T2} K.",
  "s3":"vᵣₘₛ ∝ √T, así que v₂ = v₁ × √(T₂ ÷ T₁)",
  "q4":"Halla la energía cinética media de una molécula de gas a {T} K. (k = 1,38 × 10⁻²³ J/K)",
  "und.T":"{c} °C → T = {T} K","und.gas":"gas → M = {M} g/mol",
  "c.dist":"cuántas moléculas tienen cada velocidad","c.speed":"velocidad de las moléculas (m/s)",
  "c.ex.room":"aire en una habitación","c.ex.hydrogen":"atmósfera alta","c.ex.tyre":"aire en un neumático","c.ex.syringe":"jeringa cerrada",
  "p.mo":"vista","p.f":"grados de libertad f","ex.helium":"🎈 Helio en un globo de fiesta","c.ex.helium":"helio en un globo","u.molK":"J mol⁻¹ K⁻¹","v.U":"energía por molécula (f/2)kT","v.Um":"energía por mol (f/2)RT","v.lam":"camino libre medio a 1 atm","c.tr":"se mueve (x, y, z)","c.rot":"gira","c.vib":"vibra","e1":"Equipartición: cada grado de libertad recibe ½kT de energía. Con f = {f}, una molécula tiene en promedio {U} J a {T} K.","e2":"Grados de libertad: un gas monoatómico (He, Ar) solo se mueve en x, y, z, así que f = 3; uno diatómico (O₂, N₂) además gira de dos maneras, f = 5; a alta temperatura también vibra, f = 7.","e3":"Calores específicos: Cv = (f/2)R = {Cv}, Cp = Cv + R = {Cp} (relación de Mayer), así que γ = Cp ÷ Cv = {g}.","e4":"Pregunta: ¿por qué 1 mol de nitrógeno necesita más calor que 1 mol de helio para subir 1 K? (El nitrógeno también guarda energía al girar, así que f es mayor.)","t5":"La teoría cinética supone: un gas son muchísimas moléculas diminutas en movimiento al azar; casi no ocupan volumen; chocan elásticamente entre sí y con las paredes; y no hay fuerzas entre ellas salvo en los choques. La presión son sus golpes contra las paredes: P = ⅓ρvᵣₘₛ².","t6":"Camino libre medio: entre dos choques una molécula recorre en promedio λ = kT ÷ (√2 π d² P), solo unos {lam} nm a {T} K y 1 atm (d ≈ 0.3 nm). Por eso un olor se extiende despacio aunque vᵣₘₛ = {v} m/s.","q1e":"En la pizarra: un gas con f = {f} grados de libertad está a {T} K. Halla la energía media por molécula, Cv, Cp y γ.","q5":"Un gas tiene f = {f} grados de libertad. Halla Cv, Cp y γ (R = 8.314 J/mol·K).","q6":"Halla el camino libre medio de moléculas de {d} nm de diámetro en un gas a {T} K y 1 atm (k = 1.38 × 10⁻²³ J/K, 1 atm = 1.013 × 10⁵ Pa).","q7":"Halla la energía interna total de 1 mol de un gas diatómico (f = 5) a {T} K.","s7":"Equipartición: U = (f/2) R T para 1 mol, f = 5.","und.cp":"vista de calores específicos"
 },
 hi:{
  "t7":"मैक्सवेल–बोल्ट्ज़मान वितरण: बहुत धीमे या बहुत तेज़ अणु कम होते हैं। शिखर सर्वाधिक संभाव्य चाल vₘₚ = √(2RT ÷ M) = {vm} m/s है, फिर माध्य v̄ = {va} m/s, फिर vᵣₘₛ = {v} m/s। {T0} K के टूटे वक्र से तुलना कीजिए: गर्म करने पर वक्र चपटा होकर दाईं ओर खिसकता है, जबकि क्षेत्रफल (अणुओं की संख्या) वही रहता है। केवल तेज़ अणुओं का सिरा वाष्पित होता या अभिक्रिया करता है।",
  "name":"गैसों का अणुगति सिद्धांत",
  "fsub":"गैस के अणु तेज़ी से और अनियमित रूप से चलते हैं; उनकी वर्ग माध्य मूल चाल केवल ताप T (केल्विन में) और मोलर द्रव्यमान M (kg/मोल में) पर निर्भर करती है",
  "idea":"गैस अणुओं की भीड़ है जो सीधी रेखाओं में उड़ते हैं और आपस में तथा दीवारों से टकराते हैं। उनकी औसत गतिज ऊर्जा केवल ताप से तय होती है: अधिक गरम यानी अधिक तेज़, और समान ताप पर हल्के अणु अधिक तेज़ चलते हैं।",
  "p.T":"ताप T","p.M":"मोलर द्रव्यमान M (ग्राम/मोल)",
  "ex.room":"🏠 कमरे में हवा के अणु","ex.hydrogen":"🌍 वायुमंडल से निकलती हाइड्रोजन","ex.tyre":"🚗 गरम दिन में टायर","ex.syringe":"💉 बंद सिरिंज में गैस",
  "v.rms":"वर्ग माध्य मूल चाल vᵣₘₛ","v.avg":"औसत चाल v̄","v.mp":"सर्वाधिक संभावित चाल vₘₚ","v.ke":"एक अणु की औसत गतिज ऊर्जा","v.kem":"1 मोल की गतिज ऊर्जा","v.tc":"सेल्सियस में ताप",
  "t1":"{T} K पर {M} ग्राम/मोल मोलर द्रव्यमान वाले अणु vᵣₘₛ = {v} m/s से चलते हैं, यात्री विमान से भी तेज़।",
  "t2":"vᵣₘₛ ∝ √(T ÷ M): ताप चार गुना करने पर चाल दोगुनी होकर {v4} m/s हो जाती है। इसी ताप पर हाइड्रोजन {vh} m/s से चलती है, पर ऑक्सीजन केवल {vo} m/s से।",
  "t3":"पूछिए: यदि अणु लगभग {v} m/s से चलते हैं, तो गंध को कमरा पार करने में कई सेकंड क्यों लगते हैं? (वे हर सेकंड अरबों बार टकराते हैं और टेढ़ा-मेढ़ा चलते हैं।)",
  "t4.room":"दीवारों पर इन अणुओं के धक्के ही वायु दाब हैं: P = ⅓ρvᵣₘₛ²। हवा का घनत्व 1.2 kg/m³ लेने पर लगभग {P} kPa मिलता है।",
  "t4.hydrogen":"पृथ्वी से पलायन वेग 11.2 km/s है, जो यहाँ vᵣₘₛ का केवल {k} गुना है। कोई ग्रह किसी गैस को अरबों वर्ष तभी रोक पाता है जब पलायन वेग vᵣₘₛ के लगभग 6 गुने से अधिक हो, इसलिए सबसे तेज़ हाइड्रोजन अणु अंतरिक्ष में निकल जाते हैं।",
  "t4.tyre":"बंद टायर का आयतन लगभग नहीं बदलता, इसलिए दाब T के साथ बढ़ता है: 27 °C पर 320 kPa (निरपेक्ष) वाला टायर {tc} °C पर लगभग {P} kPa तक पहुँचता है। टायर ठंडे हों तभी दाब जाँचें।",
  "t4.syringe":"पिस्टन धीरे से दबाइए (ताप वही): vᵣₘₛ {v} m/s ही रहती है, पर अणु हर वर्ग सेंटीमीटर से अधिक बार टकराते हैं, इसलिए दाब बढ़ता है। यही अणुओं से समझाया गया बॉयल का नियम है।",
  "q1":"बोर्ड पर: {T} K पर {M} ग्राम/मोल मोलर द्रव्यमान वाले गैस अणुओं की वर्ग माध्य मूल चाल ज्ञात करें। (R = 8.314 J/मोल·K)",
  "q2":"{T} K पर {g} अणुओं (M = {M} ग्राम/मोल) की वर्ग माध्य मूल चाल ज्ञात करें।",
  "q3":"किसी गैस की {T} K पर vᵣₘₛ = {v} m/s है। {T2} K पर vᵣₘₛ ज्ञात करें।",
  "s3":"vᵣₘₛ ∝ √T, इसलिए v₂ = v₁ × √(T₂ ÷ T₁)",
  "q4":"{T} K पर गैस के एक अणु की औसत गतिज ऊर्जा ज्ञात करें। (k = 1.38 × 10⁻²³ J/K)",
  "und.T":"{c} °C → T = {T} K","und.gas":"गैस → M = {M} ग्राम/मोल",
  "c.dist":"किस चाल पर कितने अणु","c.speed":"अणुओं की चाल (m/s)",
  "c.ex.room":"कमरे की हवा","c.ex.hydrogen":"ऊपरी वायुमंडल","c.ex.tyre":"टायर में हवा","c.ex.syringe":"बंद सिरिंज",
  "p.mo":"दृश्य","p.f":"स्वातंत्र्य कोटि f","ex.helium":"🎈 पार्टी गुब्बारे में हीलियम","c.ex.helium":"गुब्बारे में हीलियम","u.molK":"J/(मोल·K)","v.U":"प्रति अणु ऊर्जा (f/2)kT","v.Um":"प्रति मोल ऊर्जा (f/2)RT","v.lam":"1 वायुमंडल पर माध्य मुक्त पथ","c.tr":"गति (x, y, z)","c.rot":"घूर्णन","c.vib":"कंपन","e1":"ऊर्जा का समविभाजन: हर स्वातंत्र्य कोटि को ½kT ऊर्जा मिलती है। f = {f} होने पर {T} K पर एक अणु की औसत ऊर्जा {U} J है।","e2":"स्वातंत्र्य कोटियाँ: एकपरमाणुक गैस (He, Ar) केवल x, y, z में चल सकती है, अतः f = 3; द्विपरमाणुक (O₂, N₂) दो तरह घूम भी सकती है, f = 5; उच्च ताप पर कंपन भी, f = 7।","e3":"विशिष्ट ऊष्माएँ: Cv = (f/2)R = {Cv}, Cp = Cv + R = {Cp} (मेयर संबंध), अतः γ = Cp ÷ Cv = {g}।","e4":"पूछिए: 1 मोल नाइट्रोजन को 1 K गरम करने में 1 मोल हीलियम से अधिक ऊष्मा क्यों लगती है? (नाइट्रोजन घूर्णन में भी ऊर्जा रखती है, इसलिए f अधिक है।)","t5":"अणुगति सिद्धांत की मान्यताएँ: गैस बहुत सारे छोटे अणुओं से बनी है जो यादृच्छिक गति करते हैं; वे लगभग कोई आयतन नहीं घेरते; आपस में और दीवारों से प्रत्यास्थ टक्कर करते हैं; और टक्कर के अलावा उनके बीच कोई बल नहीं होता। दाब दीवारों पर उनकी टक्करों से है: P = ⅓ρvᵣₘₛ²।","t6":"माध्य मुक्त पथ: दो टक्करों के बीच अणु औसतन λ = kT ÷ (√2 π d² P) चलता है, {T} K और 1 वायुमंडल पर केवल लगभग {lam} nm (d ≈ 0.3 nm)। इसीलिए vᵣₘₛ = {v} m/s होने पर भी गंध धीरे फैलती है।","q1e":"बोर्ड पर: f = {f} स्वातंत्र्य कोटि वाली गैस {T} K पर है। प्रति अणु औसत ऊर्जा, Cv, Cp और γ ज्ञात कीजिए।","q5":"एक गैस की स्वातंत्र्य कोटि f = {f} है। उसके Cv, Cp और γ ज्ञात कीजिए (R = 8.314 J/(मोल·K))।","q6":"{T} K और 1 वायुमंडल पर {d} nm व्यास वाले अणुओं का माध्य मुक्त पथ ज्ञात कीजिए (k = 1.38 × 10⁻²³ J/K, 1 वायुमंडल = 1.013 × 10⁵ Pa)।","q7":"{T} K पर 1 मोल द्विपरमाणुक गैस (f = 5) की कुल आंतरिक ऊर्जा ज्ञात कीजिए।","s7":"समविभाजन: 1 मोल के लिए U = (f/2) R T, f = 5।","und.cp":"विशिष्ट ऊष्मा दृश्य"
 },
 te:{
  "t7":"మాక్స్‌వెల్–బోల్ట్జ్‌మాన్ వితరణ: చాలా నెమ్మది లేదా చాలా వేగమైన అణువులు కొద్దే. శిఖరం అత్యంత సంభావ్య వేగం vₘₚ = √(2RT ÷ M) = {vm} m/s, తర్వాత సగటు v̄ = {va} m/s, తర్వాత vᵣₘₛ = {v} m/s. {T0} K వద్ద చుక్కల వక్రంతో పోల్చండి: వేడి చేస్తే వక్రం చదునై కుడివైపుకు జరుగుతుంది, వైశాల్యం (అణువుల సంఖ్య) మారదు. వేగమైన చివరి భాగమే బాష్పీభవనం చెందుతుంది లేదా చర్య జరుపుతుంది.",
  "name":"వాయువుల అణుచలన సిద్ధాంతం",
  "fsub":"వాయు అణువులు వేగంగా, యాదృచ్ఛికంగా కదులుతాయి; వాటి వర్గ మధ్యమ మూల వడి ఉష్ణోగ్రత T (కెల్విన్‌లో), మోలార్ ద్రవ్యరాశి M (kg/మోల్‌లో) పై మాత్రమే ఆధారపడుతుంది",
  "idea":"వాయువు అంటే సరళ రేఖల్లో ఎగురుతూ ఒకదానితో ఒకటి, గోడలతో ఢీకొనే అణువుల గుంపు. వాటి సగటు గతిజ శక్తి ఉష్ణోగ్రతతోనే నిర్ణయమవుతుంది: ఎక్కువ వేడి అంటే ఎక్కువ వడి, ఒకే ఉష్ణోగ్రత వద్ద తేలికైన అణువులు వేగంగా కదులుతాయి.",
  "p.T":"ఉష్ణోగ్రత T","p.M":"మోలార్ ద్రవ్యరాశి M (గ్రా/మోల్)",
  "ex.room":"🏠 గదిలోని గాలి అణువులు","ex.hydrogen":"🌍 వాతావరణం నుండి తప్పించుకునే హైడ్రోజన్","ex.tyre":"🚗 వేడి రోజున టైరు","ex.syringe":"💉 మూసిన సిరంజిలో వాయువు",
  "v.rms":"వర్గ మధ్యమ మూల వడి vᵣₘₛ","v.avg":"సగటు వడి v̄","v.mp":"అత్యంత సంభావ్య వడి vₘₚ","v.ke":"ఒక అణువు సగటు గతిజ శక్తి","v.kem":"1 మోల్ గతిజ శక్తి","v.tc":"సెల్సియస్‌లో ఉష్ణోగ్రత",
  "t1":"{T} K వద్ద {M} గ్రా/మోల్ మోలార్ ద్రవ్యరాశి గల అణువులు vᵣₘₛ = {v} m/s తో కదులుతాయి, ప్రయాణికుల విమానం కంటే వేగంగా.",
  "t2":"vᵣₘₛ ∝ √(T ÷ M): ఉష్ణోగ్రత నాలుగు రెట్లైతే వడి రెట్టింపై {v4} m/s అవుతుంది. ఇదే ఉష్ణోగ్రత వద్ద హైడ్రోజన్ {vh} m/s తో, ఆక్సిజన్ కేవలం {vo} m/s తో కదులుతాయి.",
  "t3":"అడగండి: అణువులు సుమారు {v} m/s తో కదిలితే, వాసన గదిని దాటడానికి ఎన్నో సెకన్లు ఎందుకు పడుతుంది? (అవి సెకనుకు కోట్లసార్లు ఢీకొని వంకరటింకరగా కదులుతాయి.)",
  "t4.room":"గోడలపై ఈ అణువుల తాకిడులే గాలి పీడనం: P = ⅓ρvᵣₘₛ². గాలి సాంద్రత 1.2 kg/m³ తీసుకుంటే సుమారు {P} kPa వస్తుంది.",
  "t4.hydrogen":"భూమి నుండి పలాయన వేగం 11.2 km/s, ఇక్కడి vᵣₘₛ కి కేవలం {k} రెట్లు. పలాయన వేగం vᵣₘₛ కి సుమారు 6 రెట్ల కంటే ఎక్కువ అయితేనే గ్రహం వాయువును కోట్ల సంవత్సరాలు నిలుపుకుంటుంది, కాబట్టి అత్యంత వేగవంతమైన హైడ్రోజన్ అణువులు అంతరిక్షంలోకి పోతాయి.",
  "t4.tyre":"మూసిన టైరు ఘనపరిమాణం దాదాపు మారదు, కాబట్టి పీడనం T తో పెరుగుతుంది: 27 °C వద్ద 320 kPa (పరమ) ఉన్న టైరు {tc} °C వద్ద సుమారు {P} kPa చేరుతుంది. టైర్లు చల్లగా ఉన్నప్పుడే పీడనం చూడండి.",
  "t4.syringe":"ముషలకాన్ని నెమ్మదిగా నొక్కండి (అదే ఉష్ణోగ్రత): vᵣₘₛ {v} m/s గానే ఉంటుంది, కానీ అణువులు ప్రతి చదరపు సెంటీమీటరును ఎక్కువసార్లు తాకుతాయి, కాబట్టి పీడనం పెరుగుతుంది. ఇదే అణువులతో వివరించిన బాయిల్ నియమం.",
  "q1":"బోర్డుపై: {T} K వద్ద {M} గ్రా/మోల్ మోలార్ ద్రవ్యరాశి గల వాయు అణువుల వర్గ మధ్యమ మూల వడి కనుగొనండి. (R = 8.314 J/మోల్·K)",
  "q2":"{T} K వద్ద {g} అణువుల (M = {M} గ్రా/మోల్) వర్గ మధ్యమ మూల వడి కనుగొనండి.",
  "q3":"ఒక వాయువుకు {T} K వద్ద vᵣₘₛ = {v} m/s. {T2} K వద్ద vᵣₘₛ కనుగొనండి.",
  "s3":"vᵣₘₛ ∝ √T, కాబట్టి v₂ = v₁ × √(T₂ ÷ T₁)",
  "q4":"{T} K వద్ద ఒక వాయు అణువు సగటు గతిజ శక్తి కనుగొనండి. (k = 1.38 × 10⁻²³ J/K)",
  "und.T":"{c} °C → T = {T} K","und.gas":"వాయువు → M = {M} గ్రా/మోల్",
  "c.dist":"ఏ వడితో ఎన్ని అణువులు","c.speed":"అణువుల వడి (m/s)",
  "c.ex.room":"గదిలోని గాలి","c.ex.hydrogen":"పై వాతావరణం","c.ex.tyre":"టైరులో గాలి","c.ex.syringe":"మూసిన సిరంజి",
  "p.mo":"దృశ్యం","p.f":"స్వేచ్ఛా పరిమాణాలు f","ex.helium":"🎈 పార్టీ బుడగలో హీలియం","c.ex.helium":"బుడగలో హీలియం","u.molK":"J/(మోల్·K)","v.U":"అణువుకు శక్తి (f/2)kT","v.Um":"మోల్‌కు శక్తి (f/2)RT","v.lam":"1 వాతావరణం వద్ద సగటు స్వేచ్ఛా పథం","c.tr":"చలనం (x, y, z)","c.rot":"భ్రమణం","c.vib":"కంపనం","e1":"శక్తి సమవిభజన: ప్రతి స్వేచ్ఛా పరిమాణానికి ½kT శక్తి. f = {f} అయితే {T} K వద్ద ఒక అణువు సగటు శక్తి {U} J.","e2":"స్వేచ్ఛా పరిమాణాలు: ఏక పరమాణుక వాయువు (He, Ar) x, y, z దిశల్లో మాత్రమే కదులుతుంది, f = 3; ద్వి పరమాణుక వాయువు (O₂, N₂) రెండు విధాల తిరగగలదు కూడా, f = 5; అధిక ఉష్ణోగ్రత వద్ద కంపిస్తుంది కూడా, f = 7.","e3":"విశిష్టోష్ణాలు: Cv = (f/2)R = {Cv}, Cp = Cv + R = {Cp} (మేయర్ సంబంధం), కాబట్టి γ = Cp ÷ Cv = {g}.","e4":"అడగండి: 1 K వేడి చేయడానికి 1 మోల్ హీలియం కంటే 1 మోల్ నైట్రోజన్‌కు ఎక్కువ ఉష్ణం ఎందుకు? (నైట్రోజన్ భ్రమణంలోనూ శక్తి నిలుపుతుంది, కాబట్టి f ఎక్కువ.)","t5":"అణుచలన సిద్ధాంత ఊహలు: వాయువు అనేక సూక్ష్మ అణువుల సముదాయం, అవి యాదృచ్ఛికంగా కదులుతాయి; దాదాపు స్థలం ఆక్రమించవు; ఒకదానితో ఒకటి, గోడలతో స్థితిస్థాపకంగా ఢీకొంటాయి; ఢీకొనడం తప్ప వాటి మధ్య బలాలు లేవు. పీడనం గోడలపై వాటి తాకిడి: P = ⅓ρvᵣₘₛ².","t6":"సగటు స్వేచ్ఛా పథం: రెండు ఢీకొనడాల మధ్య అణువు సగటున λ = kT ÷ (√2 π d² P) దూరం కదులుతుంది, {T} K, 1 వాతావరణం వద్ద కేవలం దాదాపు {lam} nm (d ≈ 0.3 nm). అందుకే vᵣₘₛ = {v} m/s ఉన్నా వాసన నెమ్మదిగా వ్యాపిస్తుంది.","q1e":"బోర్డుపై: f = {f} స్వేచ్ఛా పరిమాణాల వాయువు {T} K వద్ద ఉంది. అణువుకు సగటు శక్తి, Cv, Cp, γ కనుగొనండి.","q5":"ఒక వాయువుకు f = {f} స్వేచ్ఛా పరిమాణాలు. దాని Cv, Cp, γ కనుగొనండి (R = 8.314 J/(మోల్·K)).","q6":"{T} K, 1 వాతావరణం వద్ద {d} nm వ్యాసం గల అణువుల సగటు స్వేచ్ఛా పథం కనుగొనండి (k = 1.38 × 10⁻²³ J/K, 1 వాతావరణం = 1.013 × 10⁵ Pa).","q7":"{T} K వద్ద 1 మోల్ ద్వి పరమాణుక వాయువు (f = 5) మొత్తం అంతర్గత శక్తి కనుగొనండి.","s7":"సమవిభజన: 1 మోల్‌కు U = (f/2) R T, f = 5.","und.cp":"విశిష్టోష్ణ దృశ్యం"
 },
 ta:{
  "t7":"மேக்ஸ்வெல்–போல்ட்ஸ்மான் பரவல்: மிக மெதுவான அல்லது மிக வேகமான மூலக்கூறுகள் குறைவு. உச்சம் மிக நிகழ்தகு வேகம் vₘₚ = √(2RT ÷ M) = {vm} m/s, பின் சராசரி v̄ = {va} m/s, பின் vᵣₘₛ = {v} m/s. {T0} K இல் உள்ள கோட்டு வளைவுடன் ஒப்பிடுக: சூடாக்கினால் வளைவு தட்டையாகி வலப்புறம் நகர்கிறது, பரப்பு (மூலக்கூறுகளின் எண்ணிக்கை) மாறாது. வேகமான வால் பகுதியே ஆவியாகிறது அல்லது வினைபுரிகிறது.",
  "name":"வாயுக்களின் இயக்கவியற் கொள்கை",
  "fsub":"வாயு மூலக்கூறுகள் வேகமாகவும் ஒழுங்கின்றியும் இயங்குகின்றன; அவற்றின் சராசரி இருமடி மூல வேகம் வெப்பநிலை T (கெல்வினில்), மோலார் நிறை M (kg/மோலில்) ஆகியவற்றை மட்டுமே சார்ந்தது",
  "idea":"வாயு என்பது நேர்கோடுகளில் பறந்து ஒன்றோடொன்றும் சுவர்களோடும் மோதும் மூலக்கூறுகளின் கூட்டம். அவற்றின் சராசரி இயக்க ஆற்றலை வெப்பநிலை மட்டுமே தீர்மானிக்கிறது: சூடு அதிகமானால் வேகம் அதிகம்; ஒரே வெப்பநிலையில் லேசான மூலக்கூறுகள் வேகமாக இயங்கும்.",
  "p.T":"வெப்பநிலை T","p.M":"மோலார் நிறை M (கிராம்/மோல்)",
  "ex.room":"🏠 அறையில் காற்று மூலக்கூறுகள்","ex.hydrogen":"🌍 வளிமண்டலத்திலிருந்து தப்பும் ஹைட்ரஜன்","ex.tyre":"🚗 வெயில் நாளில் டயர்","ex.syringe":"💉 மூடிய ஊசிக்குழலில் வாயு",
  "v.rms":"சராசரி இருமடி மூல வேகம் vᵣₘₛ","v.avg":"சராசரி வேகம் v̄","v.mp":"மிக நிகழ்தகு வேகம் vₘₚ","v.ke":"ஒரு மூலக்கூறின் சராசரி இயக்க ஆற்றல்","v.kem":"1 மோலின் இயக்க ஆற்றல்","v.tc":"செல்சியஸில் வெப்பநிலை",
  "t1":"{T} K இல் {M} கிராம்/மோல் மோலார் நிறையுள்ள மூலக்கூறுகள் vᵣₘₛ = {v} m/s வேகத்தில் இயங்குகின்றன, பயணிகள் விமானத்தைவிட வேகமாக.",
  "t2":"vᵣₘₛ ∝ √(T ÷ M): வெப்பநிலை நான்கு மடங்கானால் வேகம் இரட்டித்து {v4} m/s ஆகும். இதே வெப்பநிலையில் ஹைட்ரஜன் {vh} m/s, ஆக்சிஜன் {vo} m/s மட்டுமே.",
  "t3":"கேளுங்கள்: மூலக்கூறுகள் சுமார் {v} m/s வேகத்தில் சென்றால், ஒரு மணம் அறையைக் கடக்க ஏன் பல விநாடிகள் ஆகிறது? (அவை ஒவ்வொரு விநாடியும் கோடிக்கணக்கான முறை மோதி வளைந்து நெளிந்து செல்கின்றன.)",
  "t4.room":"சுவர்களில் இம்மூலக்கூறுகளின் மோதல்களே காற்றழுத்தம்: P = ⅓ρvᵣₘₛ². காற்றின் அடர்த்தி 1.2 kg/m³ எனில் சுமார் {P} kPa கிடைக்கும்.",
  "t4.hydrogen":"புவியின் விடுபடு வேகம் 11.2 km/s, இங்குள்ள vᵣₘₛ இன் {k} மடங்கு மட்டுமே. விடுபடு வேகம் vᵣₘₛ இன் சுமார் 6 மடங்கை விட அதிகமானால் மட்டுமே ஒரு கோள் வாயுவை கோடிக்கணக்கான ஆண்டுகள் தக்கவைக்கும்; எனவே மிக வேகமான ஹைட்ரஜன் மூலக்கூறுகள் விண்வெளிக்குத் தப்புகின்றன.",
  "t4.tyre":"மூடிய டயரின் கனஅளவு அரிதாகவே மாறும்; எனவே அழுத்தம் T உடன் உயரும்: 27 °C இல் 320 kPa (தனி) உள்ள டயர் {tc} °C இல் சுமார் {P} kPa ஆகும். டயர்கள் குளிர்ந்திருக்கும்போதே அழுத்தத்தைச் சோதியுங்கள்.",
  "t4.syringe":"உந்துதண்டை மெதுவாக அழுத்துங்கள் (அதே வெப்பநிலை): vᵣₘₛ {v} m/s ஆகவே இருக்கும், ஆனால் மூலக்கூறுகள் ஒவ்வொரு சதுர சென்டிமீட்டரையும் அடிக்கடி மோதுவதால் அழுத்தம் உயரும். இதுவே மூலக்கூறுகளால் விளக்கப்படும் பாயில் விதி.",
  "q1":"பலகையில்: {T} K இல் {M} கிராம்/மோல் மோலார் நிறையுள்ள வாயு மூலக்கூறுகளின் சராசரி இருமடி மூல வேகத்தைக் காண்க. (R = 8.314 J/மோல்·K)",
  "q2":"{T} K இல் {g} மூலக்கூறுகளின் (M = {M} கிராம்/மோல்) சராசரி இருமடி மூல வேகத்தைக் காண்க.",
  "q3":"ஒரு வாயுவுக்கு {T} K இல் vᵣₘₛ = {v} m/s. {T2} K இல் vᵣₘₛ ஐக் காண்க.",
  "s3":"vᵣₘₛ ∝ √T, எனவே v₂ = v₁ × √(T₂ ÷ T₁)",
  "q4":"{T} K இல் ஒரு வாயு மூலக்கூறின் சராசரி இயக்க ஆற்றலைக் காண்க. (k = 1.38 × 10⁻²³ J/K)",
  "und.T":"{c} °C → T = {T} K","und.gas":"வாயு → M = {M} கிராம்/மோல்",
  "c.dist":"எந்த வேகத்தில் எத்தனை மூலக்கூறுகள்","c.speed":"மூலக்கூறுகளின் வேகம் (m/s)",
  "c.ex.room":"அறைக் காற்று","c.ex.hydrogen":"மேல் வளிமண்டலம்","c.ex.tyre":"டயரில் காற்று","c.ex.syringe":"மூடிய ஊசிக்குழல்",
  "p.mo":"காட்சி","p.f":"இயக்கச் சுதந்திரம் f","ex.helium":"🎈 விழா பலூனில் ஹீலியம்","c.ex.helium":"பலூனில் ஹீலியம்","u.molK":"J/(மோல்·K)","v.U":"மூலக்கூறுக்கு ஆற்றல் (f/2)kT","v.Um":"மோலுக்கு ஆற்றல் (f/2)RT","v.lam":"1 வளிமண்டலத்தில் சராசரி மோதலிடைத் தொலைவு","c.tr":"நகர்வு (x, y, z)","c.rot":"சுழற்சி","c.vib":"அதிர்வு","e1":"ஆற்றல் சமபங்கீடு: ஒவ்வொரு இயக்கச் சுதந்திரத்துக்கும் ½kT ஆற்றல். f = {f} எனில் {T} K இல் ஒரு மூலக்கூறின் சராசரி ஆற்றல் {U} J.","e2":"இயக்கச் சுதந்திரங்கள்: ஓரணு வாயு (He, Ar) x, y, z இல் மட்டுமே நகரும், எனவே f = 3; ஈரணு வாயு (O₂, N₂) இரு வகையில் சுழலவும் செய்யும், f = 5; உயர் வெப்பநிலையில் அதிரவும் செய்யும், f = 7.","e3":"தன்வெப்ப ஏற்புத்திறன்கள்: Cv = (f/2)R = {Cv}, Cp = Cv + R = {Cp} (மேயர் தொடர்பு), எனவே γ = Cp ÷ Cv = {g}.","e4":"கேளுங்கள்: 1 K சூடாக்க 1 மோல் ஹீலியத்தை விட 1 மோல் நைட்ரஜனுக்கு ஏன் அதிக வெப்பம் தேவை? (நைட்ரஜன் சுழற்சியிலும் ஆற்றலைச் சேமிக்கிறது, எனவே f அதிகம்.)","t5":"இயக்கவியல் கொள்கையின் எடுகோள்கள்: வாயு என்பது ஒழுங்கற்று இயங்கும் எண்ணற்ற சிறு மூலக்கூறுகள்; அவை ஏறக்குறைய இடம் பிடிப்பதில்லை; ஒன்றோடொன்றும் சுவர்களோடும் மீட்சி மோதல் செய்கின்றன; மோதலைத் தவிர அவற்றுக்கிடையே விசை இல்லை. அழுத்தம் என்பது சுவர்கள் மீது அவற்றின் மோதல்கள்: P = ⅓ρvᵣₘₛ².","t6":"சராசரி மோதலிடைத் தொலைவு: இரு மோதல்களுக்கு இடையே ஒரு மூலக்கூறு சராசரியாக λ = kT ÷ (√2 π d² P) நகர்கிறது, {T} K, 1 வளிமண்டலத்தில் சுமார் {lam} nm மட்டுமே (d ≈ 0.3 nm). அதனால்தான் vᵣₘₛ = {v} m/s இருந்தும் மணம் மெதுவாகப் பரவுகிறது.","q1e":"பலகையில்: f = {f} இயக்கச் சுதந்திரம் உள்ள வாயு {T} K இல் உள்ளது. மூலக்கூறுக்கான சராசரி ஆற்றல், Cv, Cp, γ ஐக் காண்க.","q5":"ஒரு வாயுவுக்கு f = {f} இயக்கச் சுதந்திரங்கள். அதன் Cv, Cp, γ ஐக் காண்க (R = 8.314 J/(மோல்·K)).","q6":"{T} K, 1 வளிமண்டலத்தில் {d} nm விட்டமுள்ள மூலக்கூறுகளின் சராசரி மோதலிடைத் தொலைவைக் காண்க (k = 1.38 × 10⁻²³ J/K, 1 வளிமண்டலம் = 1.013 × 10⁵ Pa).","q7":"{T} K இல் 1 மோல் ஈரணு வாயுவின் (f = 5) மொத்த அக ஆற்றலைக் காண்க.","s7":"சமபங்கீடு: 1 மோலுக்கு U = (f/2) R T, f = 5.","und.cp":"தன்வெப்பக் காட்சி"
 },
 kn:{
  "t7":"ಮ್ಯಾಕ್ಸ್‌ವೆಲ್–ಬೋಲ್ಟ್ಸ್‌ಮನ್ ವಿತರಣೆ: ಅತಿ ನಿಧಾನ ಅಥವಾ ಅತಿ ವೇಗದ ಅಣುಗಳು ಕಡಿಮೆ. ಶಿಖರ ಅತಿ ಸಂಭವನೀಯ ವೇಗ vₘₚ = √(2RT ÷ M) = {vm} m/s, ನಂತರ ಸರಾಸರಿ v̄ = {va} m/s, ನಂತರ vᵣₘₛ = {v} m/s. {T0} K ನ ಚುಕ್ಕೆ ವಕ್ರದೊಂದಿಗೆ ಹೋಲಿಸಿ: ಬಿಸಿ ಮಾಡಿದರೆ ವಕ್ರ ಚಪ್ಪಟೆಯಾಗಿ ಬಲಕ್ಕೆ ಸರಿಯುತ್ತದೆ, ವಿಸ್ತೀರ್ಣ (ಅಣುಗಳ ಸಂಖ್ಯೆ) ಬದಲಾಗದು. ವೇಗದ ಬಾಲ ಭಾಗ ಮಾತ್ರ ಆವಿಯಾಗುತ್ತದೆ ಅಥವಾ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ.",
  "name":"ಅನಿಲಗಳ ಚಲನ ಸಿದ್ಧಾಂತ",
  "fsub":"ಅನಿಲದ ಅಣುಗಳು ವೇಗವಾಗಿ ಮತ್ತು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಚಲಿಸುತ್ತವೆ; ಅವುಗಳ ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೇಗ ತಾಪ T (ಕೆಲ್ವಿನ್‌ನಲ್ಲಿ) ಮತ್ತು ಮೋಲಾರ್ ರಾಶಿ M (kg/ಮೋಲ್‌ನಲ್ಲಿ) ಮೇಲೆ ಮಾತ್ರ ಅವಲಂಬಿಸಿದೆ",
  "idea":"ಅನಿಲ ಎಂದರೆ ಸರಳ ರೇಖೆಗಳಲ್ಲಿ ಹಾರುತ್ತಾ ಪರಸ್ಪರ ಮತ್ತು ಗೋಡೆಗಳಿಗೆ ಡಿಕ್ಕಿ ಹೊಡೆಯುವ ಅಣುಗಳ ಗುಂಪು. ಅವುಗಳ ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿಯನ್ನು ತಾಪ ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತದೆ: ಹೆಚ್ಚು ಬಿಸಿ ಎಂದರೆ ಹೆಚ್ಚು ವೇಗ; ಒಂದೇ ತಾಪದಲ್ಲಿ ಹಗುರ ಅಣುಗಳು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ.",
  "p.T":"ತಾಪ T","p.M":"ಮೋಲಾರ್ ರಾಶಿ M (ಗ್ರಾಂ/ಮೋಲ್)",
  "ex.room":"🏠 ಕೋಣೆಯಲ್ಲಿನ ಗಾಳಿಯ ಅಣುಗಳು","ex.hydrogen":"🌍 ವಾತಾವರಣದಿಂದ ತಪ್ಪಿಸಿಕೊಳ್ಳುವ ಹೈಡ್ರೋಜನ್","ex.tyre":"🚗 ಬಿಸಿ ದಿನದಲ್ಲಿ ಟೈರ್","ex.syringe":"💉 ಮುಚ್ಚಿದ ಸಿರಿಂಜ್‌ನಲ್ಲಿ ಅನಿಲ",
  "v.rms":"ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೇಗ vᵣₘₛ","v.avg":"ಸರಾಸರಿ ವೇಗ v̄","v.mp":"ಅತಿ ಸಂಭವನೀಯ ವೇಗ vₘₚ","v.ke":"ಒಂದು ಅಣುವಿನ ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿ","v.kem":"1 ಮೋಲ್‌ನ ಚಲನ ಶಕ್ತಿ","v.tc":"ಸೆಲ್ಸಿಯಸ್‌ನಲ್ಲಿ ತಾಪ",
  "t1":"{T} K ನಲ್ಲಿ {M} ಗ್ರಾಂ/ಮೋಲ್ ಮೋಲಾರ್ ರಾಶಿಯ ಅಣುಗಳು vᵣₘₛ = {v} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ, ಪ್ರಯಾಣಿಕ ವಿಮಾನಕ್ಕಿಂತ ವೇಗವಾಗಿ.",
  "t2":"vᵣₘₛ ∝ √(T ÷ M): ತಾಪ ನಾಲ್ಕು ಪಟ್ಟಾದರೆ ವೇಗ ಎರಡರಷ್ಟಾಗಿ {v4} m/s ಆಗುತ್ತದೆ. ಇದೇ ತಾಪದಲ್ಲಿ ಹೈಡ್ರೋಜನ್ {vh} m/s, ಆಮ್ಲಜನಕ ಕೇವಲ {vo} m/s.",
  "t3":"ಕೇಳಿ: ಅಣುಗಳು ಸುಮಾರು {v} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸಿದರೆ, ವಾಸನೆ ಕೋಣೆ ದಾಟಲು ಹಲವು ಸೆಕೆಂಡು ಏಕೆ ಬೇಕು? (ಅವು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಕೋಟ್ಯಂತರ ಬಾರಿ ಡಿಕ್ಕಿ ಹೊಡೆದು ಅಂಕುಡೊಂಕಾಗಿ ಸಾಗುತ್ತವೆ.)",
  "t4.room":"ಗೋಡೆಗಳ ಮೇಲೆ ಈ ಅಣುಗಳ ತಳ್ಳುವಿಕೆಯೇ ಗಾಳಿಯ ಒತ್ತಡ: P = ⅓ρvᵣₘₛ². ಗಾಳಿಯ ಸಾಂದ್ರತೆ 1.2 kg/m³ ಆದರೆ ಸುಮಾರು {P} kPa ಸಿಗುತ್ತದೆ.",
  "t4.hydrogen":"ಭೂಮಿಯಿಂದ ಪಲಾಯನ ವೇಗ 11.2 km/s, ಇಲ್ಲಿನ vᵣₘₛ ನ ಕೇವಲ {k} ಪಟ್ಟು. ಪಲಾಯನ ವೇಗ vᵣₘₛ ನ ಸುಮಾರು 6 ಪಟ್ಟಿಗಿಂತ ಹೆಚ್ಚಿದ್ದರೆ ಮಾತ್ರ ಗ್ರಹವು ಅನಿಲವನ್ನು ಶತಕೋಟಿ ವರ್ಷ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ; ಆದ್ದರಿಂದ ಅತಿ ವೇಗದ ಹೈಡ್ರೋಜನ್ ಅಣುಗಳು ಬಾಹ್ಯಾಕಾಶಕ್ಕೆ ಸೋರಿಹೋಗುತ್ತವೆ.",
  "t4.tyre":"ಮುಚ್ಚಿದ ಟೈರ್‌ನ ಗಾತ್ರ ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಒತ್ತಡ T ಜೊತೆ ಏರುತ್ತದೆ: 27 °C ನಲ್ಲಿ 320 kPa (ನಿರಪೇಕ್ಷ) ಇರುವ ಟೈರ್ {tc} °C ನಲ್ಲಿ ಸುಮಾರು {P} kPa ತಲುಪುತ್ತದೆ. ಟೈರ್‌ಗಳು ತಣ್ಣಗಿರುವಾಗಲೇ ಒತ್ತಡ ಪರೀಕ್ಷಿಸಿ.",
  "t4.syringe":"ಪಿಸ್ಟನ್ ಅನ್ನು ನಿಧಾನವಾಗಿ ಒತ್ತಿ (ಅದೇ ತಾಪ): vᵣₘₛ {v} m/s ಆಗಿಯೇ ಇರುತ್ತದೆ, ಆದರೆ ಅಣುಗಳು ಪ್ರತಿ ಚದರ ಸೆಂಟಿಮೀಟರ್‌ಗೆ ಹೆಚ್ಚು ಬಾರಿ ಬಡಿಯುವುದರಿಂದ ಒತ್ತಡ ಏರುತ್ತದೆ. ಇದೇ ಅಣುಗಳಿಂದ ವಿವರಿಸಿದ ಬಾಯ್ಲ್ ನಿಯಮ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {T} K ನಲ್ಲಿ {M} ಗ್ರಾಂ/ಮೋಲ್ ಮೋಲಾರ್ ರಾಶಿಯ ಅನಿಲ ಅಣುಗಳ ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ. (R = 8.314 J/ಮೋಲ್·K)",
  "q2":"{T} K ನಲ್ಲಿ {g} ಅಣುಗಳ (M = {M} ಗ್ರಾಂ/ಮೋಲ್) ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಅನಿಲಕ್ಕೆ {T} K ನಲ್ಲಿ vᵣₘₛ = {v} m/s. {T2} K ನಲ್ಲಿ vᵣₘₛ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s3":"vᵣₘₛ ∝ √T, ಆದ್ದರಿಂದ v₂ = v₁ × √(T₂ ÷ T₁)",
  "q4":"{T} K ನಲ್ಲಿ ಒಂದು ಅನಿಲ ಅಣುವಿನ ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ. (k = 1.38 × 10⁻²³ J/K)",
  "und.T":"{c} °C → T = {T} K","und.gas":"ಅನಿಲ → M = {M} ಗ್ರಾಂ/ಮೋಲ್",
  "c.dist":"ಯಾವ ವೇಗದಲ್ಲಿ ಎಷ್ಟು ಅಣುಗಳು","c.speed":"ಅಣುಗಳ ವೇಗ (m/s)",
  "c.ex.room":"ಕೋಣೆಯ ಗಾಳಿ","c.ex.hydrogen":"ಮೇಲಿನ ವಾತಾವರಣ","c.ex.tyre":"ಟೈರ್‌ನಲ್ಲಿ ಗಾಳಿ","c.ex.syringe":"ಮುಚ್ಚಿದ ಸಿರಿಂಜ್",
  "p.mo":"ನೋಟ","p.f":"ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳು f","ex.helium":"🎈 ಪಾರ್ಟಿ ಬಲೂನಿನಲ್ಲಿ ಹೀಲಿಯಂ","c.ex.helium":"ಬಲೂನಿನಲ್ಲಿ ಹೀಲಿಯಂ","u.molK":"J/(ಮೋಲ್·K)","v.U":"ಪ್ರತಿ ಅಣುವಿನ ಶಕ್ತಿ (f/2)kT","v.Um":"ಪ್ರತಿ ಮೋಲ್ ಶಕ್ತಿ (f/2)RT","v.lam":"1 ವಾತಾವರಣದಲ್ಲಿ ಸರಾಸರಿ ಮುಕ್ತ ಪಥ","c.tr":"ಚಲನೆ (x, y, z)","c.rot":"ಭ್ರಮಣ","c.vib":"ಕಂಪನ","e1":"ಶಕ್ತಿಯ ಸಮವಿಭಜನೆ: ಪ್ರತಿ ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಕ್ಕೆ ½kT ಶಕ್ತಿ. f = {f} ಆದರೆ {T} K ನಲ್ಲಿ ಒಂದು ಅಣುವಿನ ಸರಾಸರಿ ಶಕ್ತಿ {U} J.","e2":"ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳು: ಏಕಪರಮಾಣು ಅನಿಲ (He, Ar) x, y, z ಯಲ್ಲಿ ಮಾತ್ರ ಚಲಿಸಬಲ್ಲದು, f = 3; ದ್ವಿಪರಮಾಣು ಅನಿಲ (O₂, N₂) ಎರಡು ರೀತಿ ತಿರುಗಲೂಬಲ್ಲದು, f = 5; ಹೆಚ್ಚಿನ ತಾಪದಲ್ಲಿ ಕಂಪಿಸುತ್ತದೆ ಕೂಡ, f = 7.","e3":"ವಿಶಿಷ್ಟೋಷ್ಣಗಳು: Cv = (f/2)R = {Cv}, Cp = Cv + R = {Cp} (ಮೇಯರ್ ಸಂಬಂಧ), ಆದ್ದರಿಂದ γ = Cp ÷ Cv = {g}.","e4":"ಕೇಳಿ: 1 K ಬಿಸಿಮಾಡಲು 1 ಮೋಲ್ ಹೀಲಿಯಂಗಿಂತ 1 ಮೋಲ್ ಸಾರಜನಕಕ್ಕೆ ಏಕೆ ಹೆಚ್ಚು ಉಷ್ಣ ಬೇಕು? (ಸಾರಜನಕ ಭ್ರಮಣದಲ್ಲೂ ಶಕ್ತಿ ಹಿಡಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ f ಹೆಚ್ಚು.)","t5":"ಚಲನ ಸಿದ್ಧಾಂತದ ಊಹೆಗಳು: ಅನಿಲವು ಯಾದೃಚ್ಛಿಕವಾಗಿ ಚಲಿಸುವ ಅಸಂಖ್ಯ ಸೂಕ್ಷ್ಮ ಅಣುಗಳು; ಅವು ಬಹುತೇಕ ಸ್ಥಳ ಆಕ್ರಮಿಸುವುದಿಲ್ಲ; ಪರಸ್ಪರ ಮತ್ತು ಗೋಡೆಗಳೊಂದಿಗೆ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತವೆ; ಡಿಕ್ಕಿ ಹೊರತು ಅವುಗಳ ನಡುವೆ ಬಲಗಳಿಲ್ಲ. ಒತ್ತಡ ಎಂದರೆ ಗೋಡೆಗಳ ಮೇಲೆ ಅವುಗಳ ಹೊಡೆತ: P = ⅓ρvᵣₘₛ².","t6":"ಸರಾಸರಿ ಮುಕ್ತ ಪಥ: ಎರಡು ಡಿಕ್ಕಿಗಳ ನಡುವೆ ಅಣು ಸರಾಸರಿ λ = kT ÷ (√2 π d² P) ಚಲಿಸುತ್ತದೆ, {T} K ಮತ್ತು 1 ವಾತಾವರಣದಲ್ಲಿ ಕೇವಲ ಸುಮಾರು {lam} nm (d ≈ 0.3 nm). ಅದಕ್ಕೇ vᵣₘₛ = {v} m/s ಇದ್ದರೂ ವಾಸನೆ ನಿಧಾನವಾಗಿ ಹರಡುತ್ತದೆ.","q1e":"ಫಲಕದಲ್ಲಿ: f = {f} ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳ ಅನಿಲ {T} K ನಲ್ಲಿದೆ. ಪ್ರತಿ ಅಣುವಿನ ಸರಾಸರಿ ಶಕ್ತಿ, Cv, Cp ಮತ್ತು γ ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"ಒಂದು ಅನಿಲಕ್ಕೆ f = {f} ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟಗಳು. ಅದರ Cv, Cp ಮತ್ತು γ ಕಂಡುಹಿಡಿಯಿರಿ (R = 8.314 J/(ಮೋಲ್·K)).","q6":"{T} K ಮತ್ತು 1 ವಾತಾವರಣದಲ್ಲಿ {d} nm ವ್ಯಾಸದ ಅಣುಗಳ ಸರಾಸರಿ ಮುಕ್ತ ಪಥ ಕಂಡುಹಿಡಿಯಿರಿ (k = 1.38 × 10⁻²³ J/K, 1 ವಾತಾವರಣ = 1.013 × 10⁵ Pa).","q7":"{T} K ನಲ್ಲಿ 1 ಮೋಲ್ ದ್ವಿಪರಮಾಣು ಅನಿಲದ (f = 5) ಒಟ್ಟು ಆಂತರಿಕ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","s7":"ಸಮವಿಭಜನೆ: 1 ಮೋಲ್‌ಗೆ U = (f/2) R T, f = 5.","und.cp":"ವಿಶಿಷ್ಟೋಷ್ಣ ನೋಟ"
 }
},
kw:{
  en:{law:["kinetic theory","rms speed","root mean square speed","root-mean-square speed","molecular speed","speed of molecules","speed of gas molecules","maxwell","mean kinetic energy","average kinetic energy","3rt/m","3kt/2","boltzmann","equipartition","degrees of freedom","mean free path"],
    ex:{room:["air molecules","in a room","room air"],hydrogen:["hydrogen","escaping","upper atmosphere","atmosphere"],tyre:["tyre","tire","hot day"],syringe:["syringe","plunger","sealed"],helium:["helium balloon","party balloon"]},
    param:{T:["temperature"],M:["mass"]},
    kb:["kinetic theory","rms speed","root mean square speed","root-mean-square","speed of molecules","speed of the molecules","speed of gas molecules","speed of the gas molecules","molecular speed","molecules move","maxwell","mean kinetic energy","average kinetic energy","kinetic energy of a molecule","kinetic energy of one molecule","3rt","3kt","boltzmann","equipartition","degrees of freedom","mean free path"],mcp:["specific heat","equipartition","degrees of freedom"," cp"," cv","gamma"],fmono:["monatomic","mono-atomic"],fdi:["diatomic"],fpoly:["polyatomic","triatomic"],fvib:["vibrat"]},
  es:{law:["teoría cinética","velocidad cuadrática media","velocidad de las moléculas","energía cinética media","maxwell","equipartición","grados de libertad","camino libre medio"],
    ex:{room:["moléculas de aire","habitación"],hydrogen:["hidrógeno","escapa","atmósfera"],tyre:["neumático","llanta","día caluroso"],syringe:["jeringa","émbolo","cerrada"],helium:["globo de helio","globo de fiesta"]},
    param:{T:["temperatura"],M:["masa molar"]},
    kb:["teoría cinética","velocidad cuadrática media","velocidad de las moléculas","energía cinética media","maxwell","equipartición","grados de libertad","camino libre medio"],mcp:["calor específico","calores específicos","equipartición","grados de libertad"],fmono:["monoatómic"],fdi:["diatómic"],fpoly:["poliatómic","triatómic"],fvib:["vibra"]},
  hi:{law:["अणुगति सिद्धांत","गतिज सिद्धांत","वर्ग माध्य मूल चाल","अणुओं की चाल","औसत गतिज ऊर्जा","समविभाजन","स्वातंत्र्य कोटि","माध्य मुक्त पथ"],
    ex:{room:["कमरे","हवा के अणु"],hydrogen:["हाइड्रोजन","वायुमंडल से"],tyre:["टायर","गरम दिन"],syringe:["सिरिंज","बंद"],helium:["गुब्बारे","गुब्बारा"]},
    param:{T:["ताप"],M:["मोलर द्रव्यमान"]},
    kb:["अणुगति सिद्धांत","गतिज सिद्धांत","वर्ग माध्य मूल चाल","अणुओं की चाल","औसत गतिज ऊर्जा","समविभाजन","स्वातंत्र्य कोटि","माध्य मुक्त पथ"],mcp:["विशिष्ट ऊष्मा","समविभाजन","स्वातंत्र्य कोटि"],fmono:["एकपरमाणुक"],fdi:["द्विपरमाणुक"],fpoly:["बहुपरमाणुक"],fvib:["कंपन"]},
  te:{law:["అణుచలన సిద్ధాంతం","గతిజ సిద్ధాంతం","వర్గ మధ్యమ మూల వడి","అణువుల వడి","సగటు గతిజ శక్తి","శక్తి సమవిభజన","స్వేచ్ఛా పరిమాణ","స్వేచ్ఛా పథ"],
    ex:{room:["గదిలో","గాలి అణువు"],hydrogen:["హైడ్రోజన్","వాతావరణం నుండి"],tyre:["టైరు","వేడి రోజు"],syringe:["సిరంజి","మూసిన"],helium:["బుడగ"]},
    param:{T:["ఉష్ణోగ్రత"],M:["మోలార్ ద్రవ్యరాశి"]},
    kb:["అణుచలన సిద్ధాంతం","గతిజ సిద్ధాంతం","వర్గ మధ్యమ మూల వడి","అణువుల వడి","సగటు గతిజ శక్తి","శక్తి సమవిభజన","స్వేచ్ఛా పరిమాణ","స్వేచ్ఛా పథ"],mcp:["విశిష్టోష్ణ","శక్తి సమవిభజన","స్వేచ్ఛా పరిమాణ"],fmono:["ఏక పరమాణుక"],fdi:["ద్వి పరమాణుక"],fpoly:["బహు పరమాణుక"],fvib:["కంపన"]},
  ta:{law:["இயக்கவியற் கொள்கை","இயக்கக் கொள்கை","சராசரி இருமடி மூல வேகம்","மூலக்கூறுகளின் வேகம்","சராசரி இயக்க ஆற்றல்","சமபங்கீடு","இயக்கச் சுதந்திர","மோதலிடைத் தொலைவு"],
    ex:{room:["அறையில்","காற்று மூலக்கூறு"],hydrogen:["ஹைட்ரஜன்","வளிமண்டலத்திலிருந்து"],tyre:["டயர்","வெயில் நாள்"],syringe:["ஊசிக்குழல்","மூடிய"],helium:["பலூன்"]},
    param:{T:["வெப்பநிலை"],M:["மோலார் நிறை"]},
    kb:["இயக்கவியற் கொள்கை","இயக்கக் கொள்கை","சராசரி இருமடி மூல வேகம்","மூலக்கூறுகளின் வேகம்","சராசரி இயக்க ஆற்றல்","சமபங்கீடு","இயக்கச் சுதந்திர","மோதலிடைத் தொலைவு"],mcp:["தன்வெப்ப","சமபங்கீடு","இயக்கச் சுதந்திர"],fmono:["ஓரணு"],fdi:["ஈரணு"],fpoly:["பல்லணு"],fvib:["அதிர்வு"]},
  kn:{law:["ಚಲನ ಸಿದ್ಧಾಂತ","ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೇಗ","ಅಣುಗಳ ವೇಗ","ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿ","ಶಕ್ತಿಯ ಸಮವಿಭಜನೆ","ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ","ಸರಾಸರಿ ಮುಕ್ತ ಪಥ"],
    ex:{room:["ಕೋಣೆ","ಗಾಳಿಯ ಅಣು"],hydrogen:["ಹೈಡ್ರೋಜನ್","ವಾತಾವರಣದಿಂದ"],tyre:["ಟೈರ್","ಬಿಸಿ ದಿನ"],syringe:["ಸಿರಿಂಜ್","ಮುಚ್ಚಿದ"],helium:["ಬಲೂನ್"]},
    param:{T:["ತಾಪ"],M:["ಮೋಲಾರ್ ರಾಶಿ"]},
    kb:["ಚಲನ ಸಿದ್ಧಾಂತ","ವರ್ಗ ಸರಾಸರಿ ಮೂಲ ವೇಗ","ಅಣುಗಳ ವೇಗ","ಸರಾಸರಿ ಚಲನ ಶಕ್ತಿ","ಶಕ್ತಿಯ ಸಮವಿಭಜನೆ","ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ","ಸರಾಸರಿ ಮುಕ್ತ ಪಥ"],mcp:["ವಿಶಿಷ್ಟೋಷ್ಣ","ಶಕ್ತಿಯ ಸಮವಿಭಜನೆ","ಸ್ವಾತಂತ್ರ್ಯ ಮಟ್ಟ"],fmono:["ಏಕಪರಮಾಣು"],fdi:["ದ್ವಿಪರಮಾಣು"],fpoly:["ಬಹುಪರಮಾಣು"],fvib:["ಕಂಪನ"]}
}
});
})(window.TB);
