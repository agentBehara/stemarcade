// Viscosity & Stokes' Law — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='viscosity', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, IDS=['ball','honey','engine','blood'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'ball';
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e4) return fmt(x,a<1?4:undefined); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
// speed with a unit that suits it: m/s, mm/s or mm/h
const vf=v=>{ const a=Math.abs(v); return !isFinite(v)?'—':a>=0.1?fmt(v)+' m/s':a>=1e-4?fmt(v*1000)+' mm/s':fmt(v*3.6e6)+' mm/h'; };
// engine oil (a multigrade) gets thinner as it warms: rough viscosity in Pa·s against °C
const OIL=[[-30,8],[-20,3],[-10,1.2],[0,0.6],[20,0.2],[40,0.07],[100,0.01],[150,0.004]];
const oilEta=T=>{ T=clamp(T,-30,150); for(let i=1;i<OIL.length;i++) if(T<=OIL[i][0]){ const [a,ea]=OIL[i-1],[b,eb]=OIL[i], f=(T-a)/(b-a); return +Math.pow(10,Math.log10(ea)+f*(Math.log10(eb)-Math.log10(ea))).toFixed(4); } return 0.004; };
const FLUIDS=[['water',0.001],['blood',0.0035],['oil',0.2],['glycerine',1.4],['honey',10]];
const R_RE=/(\d+(?:\.\d+)?)\s*(mm|cm|µm|μm|micromet|micron|मिमी|मि\.मी|మి\.మీ|మిల్లీమీ|மி\.மீ|மில்லிமீ|ಮಿ\.ಮೀ|ಮಿಲಿಮೀ|माइक्रो|మైక్రో|மைக்ரோ|ಮೈಕ್ರೋ)/;
const ETA_RE=/(\d+(?:\.\d+)?)\s*(m?pa\s*[·.⋅]?\s*s\b|pa s\b|centipoise|poise|cp\b)/;
const RHO_RE=/(\d+(?:\.\d+)?)\s*(kg\s*\/\s*m\s*(³|3|\^3)|g\s*\/\s*cm\s*(³|3|\^3))/g;
const T_RE=/([-−]?\d+(?:\.\d+)?)\s*(°\s*c|℃|degrees? c|celsius|deg c|grados|डिग्री|డిగ్రీ|டிகிரி|ಡಿಗ್ರಿ)/;
TB.topic({
id:ID, subj:'phy', ord:8.2, short:"F = 6πηrv",
hint:[],
route:[{kw:'vb', s:30}],   // viscosity / Stokes words beat Terminal Velocity, Blood and Pressure ("Pa")
formula:'F = 6πηrv · v_t = 2r²(ρₛ − ρ_f)g ÷ 9η',
params:{ r:{l:'p.r',u:'mm',min:0.001,max:20,step:0.001}, rs:{l:'p.rs',u:'kg/m³',min:100,max:12000,step:5},
         rf:{l:'p.rf',u:'kg/m³',min:500,max:2000,step:5}, eta:{l:'p.eta',u:'Pa·s',min:0.0001,max:50,step:0.0001} },
examples:[
  {id:'ball',set:{r:1,rs:7800,rf:1260,eta:1.4}},
  {id:'honey',set:{r:2,rs:2500,rf:1420,eta:10}},
  {id:'engine',set:{r:1,rs:7800,rf:880,eta:1.2}},
  {id:'blood',set:{r:0.004,rs:1100,rf:1025,eta:0.0012}}
],
calc(p){ const r=p.r/1000, V=4/3*Math.PI*r*r*r, W=V*p.rs*G, B=V*p.rf*G, eta=Math.max(p.eta,1e-6), v=2*r*r*(p.rs-p.rf)*G/(9*eta), D=6*Math.PI*eta*r*Math.abs(v);
  const Re=p.rf*Math.abs(v)*2*r/eta, t10=Math.abs(v)>0?0.1/Math.abs(v):Infinity; return {W,B,D,v,Re,t10}; },
vals(p,r,ex){ return [[tx('v.v'),vf(r.v)],[tx('v.W'),sci(r.W)+' N'],[tx('v.B'),sci(r.B)+' N'],[tx('v.D'),sci(r.D)+' N'],[tx('v.Re'),sci(r.Re)+' · '+tx(r.Re<1?'c.ok':'c.no')],[tx('v.t10'),r.t10<1e6?fmt(r.t10)+' s':'—']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], d=p.rs-p.rf, eta=fmt(p.eta,p.eta<0.01?4:undefined), S=(k,v)=>tx('sw.'+k,v), rr=p.r<0.1?S('rrUm',{n:fmt(p.r*1000)}):fmt(p.r)+' mm';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('intro_'+id,{rr,rs:fmt(p.rs),rf:fmt(p.rf),eta}));
  out.push(S('drag'));
  if(Math.abs(d)<1e-9){ out.push(S('hang')); }
  else { out.push(d>0?S('sinks',{rs:fmt(p.rs),rf:fmt(p.rf),d:fmt(d)}):S('rises',{rs:fmt(p.rs),rf:fmt(p.rf),d:fmt(-d)}));
    const rm=p.r/1000, rs=rm>=0.001?fmt(rm,4):String(+rm.toPrecision(3));
    const v={d:fmt(Math.abs(d)),eta,rs,v:vf(Math.abs(r.v)),t:fmt(r.t10),h:fmt(r.t10/3600)};
    out.push(S(r.t10<1e6?(r.t10>=3600?'spdH':'spdS'):'spd',v));
    out.push(S(r.Re<1?'stokesOk':'stokesNo')); }
  if(id==='blood') out.push(S('blood'));
  else if(id==='engine') out.push(S('engine'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), rise=r.v<0;
  return [tx(rise?'t1r':'t1',{v:vf(Math.abs(r.v)),W:sci(r.W),B:sci(r.B),D:sci(r.D)}), tx('t2',{v2:vf(Math.abs(r.v)/2),v4:vf(Math.abs(r.v)*4)}),
    tx(r.Re<1?'t3':'t3b',{Re:sci(r.Re)}), tx('t4.'+id,{vw:vf(Math.abs(r.v)*p.eta/0.001),vh:vf(Math.abs(r.v)*p.eta/0.01),h:fmt(Math.abs(r.v)*3.6e6)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, rise=r.v<0;
  sky(c,W,H);
  // tall tube of liquid
  const tx0=130, tw=280, ty=70, th=420, fl={ball:'rgba(200,230,255,0.45)',honey:'rgba(255,179,0,0.75)',engine:'rgba(161,98,7,0.75)',blood:'rgba(255,224,130,0.7)'}[id];
  c.fillStyle=fl; c.fillRect(tx0,ty,tw,th); c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(tx0,ty-20); c.lineTo(tx0,ty+th); c.lineTo(tx0+tw,ty+th); c.lineTo(tx0+tw,ty-20); c.stroke();
  // 10 cm marks
  c.save(); c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; [ty+120,ty+320].forEach(y=>{ c.beginPath(); c.moveTo(tx0-30,y); c.lineTo(tx0+tw+10,y); c.stroke(); }); c.restore();
  label(c,'10 cm',tx0-40,ty+220,THEME.muted,13);
  // the sphere moves at a drawn speed that grows with the log of the real speed (keeps very slow and very fast both visible)
  const Rv=clamp(6+5*Math.log2(1+p.r*4),5,42), vv=clamp(14*Math.log10(Math.abs(r.v)*1e6+1),5,170), span=th-2*Rv-10;
  const s=done?span*0.55:((t*vv)%span), y=rise?ty+th-Rv-5-s:ty+Rv+5+s, x=tx0+tw/2;
  if(id==='blood'){ c.fillStyle='rgba(198,40,40,0.75)'; for(let i=0;i<14;i++){ const yy=ty+th-8-((i*37)%60)-(i%3)*6, xx=tx0+14+((i*61)%(tw-28)); c.beginPath(); c.ellipse(xx,yy,9,4,0,0,7); c.fill(); } }
  const g=c.createRadialGradient(x-Rv*0.35,y-Rv*0.35,1,x,y,Rv); g.addColorStop(0,'#ffffff');
  g.addColorStop(1,id==='blood'?'#c62828':id==='honey'?'#80deea':'#78909c'); c.fillStyle=g; c.beginPath(); c.arc(x,y,Rv,0,7); c.fill();
  // forces on the sphere at terminal speed: weight down, upthrust and drag up (drag down if it rises)
  const room=clamp((Math.min(y-ty,ty+th-y)-Rv)/115,0.3,1), mxF=Math.max(r.W,r.B,1e-30), L=f=>clamp(110*room*f/mxF,6,110*room);
  arrow(c,x,y+Rv,x,y+Rv+L(r.W),THEME.force); label(c,'W',x+16,y+Rv+L(r.W)-6,THEME.force,13,'left');
  arrow(c,x-Rv-14,y,x-Rv-14,y-L(r.B),THEME.good); label(c,tx('c.B'),x-Rv-22,y-L(r.B)+4,THEME.good,13,'right');
  if(r.D>0) arrow(c,x+Rv+14,y,x+Rv+14,rise?y+L(r.D):y-L(r.D),THEME.fric); label(c,tx('c.drag'),x+Rv+22,rise?y+L(r.D)-4:y-L(r.D)+4,THEME.fric,13,'left');
  label(c,'v = '+vf(Math.abs(r.v))+(rise?' ↑':' ↓'),x,ty+th+26,THEME.vel,16);
  label(c,tx('c.ex.'+id),x,ty-38,ink,14);
  // viscosity ladder (log scale): everyday fluids and this one
  const gx=520, gy=150, gw=400, gh=290, lg=v=>clamp((Math.log10(v)+4)/6,0,1);   // 10⁻⁴ … 10² Pa·s
  c.fillStyle=THEME.panel; rr(c,gx-20,gy-40,gw+40,gh+90,12); c.fill();
  label(c,tx('c.ladder'),gx,gy-18,THEME.muted,12,'left');
  FLUIDS.forEach(([k,e],i)=>{ const yy=gy+20+i*44, w=gw*lg(e); c.fillStyle=THEME.grid; c.fillRect(gx,yy,gw,22); c.fillStyle=THEME.muted; c.fillRect(gx,yy,w,22);
    c.save(); c.font='700 13px '+CF; c.fillStyle=ink; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx('f.'+k)+' · '+fmt(e,e<0.01?4:undefined),gx+6,yy+11,gw-12); c.restore(); });
  const yy=gy+20+5*44+8, grow=done?1:clamp(t/1.5,0,1); c.fillStyle=THEME.vel; c.fillRect(gx,yy,gw*lg(p.eta)*grow,26);
  label(c,'η = '+fmt(p.eta,p.eta<0.01?4:undefined)+' Pa·s',gx+gw*lg(p.eta)*grow,yy+13,THEME.vel,14,lg(p.eta)>0.6?'right':'left');
  readout(c,['F = 6πηrv','v = 2r²(ρₛ − ρ_f)g ÷ 9η','= '+vf(r.v)],W-330,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{r:fmt(p.r,4),rs:fmt(p.rs),rf:fmt(p.rf),eta:fmt(p.eta,4)}),steps:[`r = ${fmt(p.r,4)} mm = ${sci(p.r/1000)} m`,`v = 2 × (${sci(p.r/1000)})² × (${fmt(p.rs)} − ${fmt(p.rf)}) × 9.8 ÷ (9 × ${fmt(p.eta,4)})`],ans:'v = '+vf(r.v)};
  const e2=pick([0.5,1,2]), r2=pick([1,2]), v2=pick([0.01,0.02,0.05]), F2=6*Math.PI*e2*r2/1000*v2;
  const q2={q:tx('q2',{r:r2,eta:e2,v:v2}),steps:['F = 6πηrv',`F = 6 × 3.14 × ${e2} × ${r2/1000} × ${v2}`],ans:`F = ${fmt(F2*1000,3)} mN`};
  const f3=pick([2,3,4]);
  const q3={q:tx('q3',{k:f3}),steps:[tx('s3'),tx('s3b',{k2:f3*f3})],ans:tx('a3',{k2:f3*f3})};
  const ea=pick([0.5,1,2]), m4=pick([10,20,50]), v4=pick([2,4,6]);
  const q4={q:tx('q4',{e:ea,m:m4,v:v4}),steps:[tx('s4'),`v₂ = ${v4} × ${ea} ÷ ${fmt(ea*m4)}`],ans:`v₂ = ${fmt(v4/m4,3)} mm/s`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const use=v=>nums.filter(n=>n.v===v||n.v===-v).forEach(n=>n.kind='used');
  const rm=R_RE.exec(q); if(rm){ let v=+rm[1]; const u=rm[2]; v=/^cm/.test(u)?v*10:/µm|μm|micro|micron|माइक्रो|మైక్రో|மைக்ரோ|ಮೈಕ್ರೋ/.test(u)?v/1000:v;
    const dia=/diamet|diámetro|व्यास|వ్యాసం|விட்டம்|ವ್ಯಾಸ/.test(q.slice(Math.max(0,rm.index-25),rm.index)); use(+rm[1]); setP('r',dia?v/2:v,dia?tx('und.dia',{r:fmt(v/2,4)}):undefined); }
  const em=ETA_RE.exec(q); if(em){ let v=+em[1]; const u=em[2].replace(/\s/g,''); v=/^m|^cp|centi/.test(u)?v/1000:/^poise/.test(u)?v/10:v; use(+em[1]); setP('eta',v); }
  const R=[]; let m; RHO_RE.lastIndex=0; while((m=RHO_RE.exec(q))){ const v=+m[1]; R.push(/^g/.test(m[2])?v*1000:v); use(v); }
  if(R[0]!=null) setP('rs',R[0]); if(R[1]!=null) setP('rf',R[1]);
  const tm=T_RE.exec(q); if(tm&&!em&&x.ex&&x.ex.id==='engine'){ const T=+tm[1].replace('−','-'); use(Math.abs(T)); setP('eta',oilEta(T),tx('und.T',{T:fmt(T),e:fmt(oilEta(T),4)})); }
},
tests:[
  ["en","Stokes' law: a steel ball of radius 1 mm falls through glycerine, 7800 kg/m³ and 1260 kg/m³, viscosity 1.4 Pa·s","ball",{"r":1,"rs":7800,"rf":1260,"eta":1.4}],
  ["en","glass bead sinking in honey, 2 mm radius, viscosity 10 Pa·s","honey",{"r":2,"eta":10}],
  ["en","viscosity of engine oil in winter at -10 °C, steel ball 1 mm","engine",{"r":1,"eta":1.2}],
  ["en","engine oil warmed to 100 °C: how fast does the ball sink? viscosity","engine",{"eta":0.01}],
  ["en","red blood cells settling in plasma (ESR), radius 4 micrometres","blood",{"r":0.004}],
  ["es","ley de Stokes: bola de acero en glicerina, radio 1 mm, viscosidad 1.4 Pa·s","ball",{"r":1,"eta":1.4}],
  ["hi","शहद में काँच का मनका डूबता है, श्यानता 10 Pa·s","honey",{"eta":10}],
  ["te","చలికాలంలో ఇంజిన్ ఆయిల్ స్నిగ్ధత","engine",{}],
  ["ta","ஸ்டோக்ஸ் விதி: கிளிசரினில் விழும் எஃகுக் குண்டு, ஆரம் 1 மி.மீ","ball",{"r":1}],
  ["kn","ರಕ್ತದ ಕೆಂಪು ಕಣಗಳು ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ ತಳ ಸೇರುವುದು, ಸ್ನಿಗ್ಧತೆ","blood",{}]
],
i18n:{
 en:{
   "sw.rrUm":"{n} µm (micrometres: thousandths of a mm)","sw.intro_ball":"In the lab, a steel ball of radius {rr} (density {rs} kg/m³: how heavy each cubic metre is) moves through glycerine (density {rf} kg/m³, viscosity {eta} Pa·s: how thick and sticky it is; water is 0.001).","sw.intro_honey":"A glass bead of radius {rr} (density {rs} kg/m³: how heavy each cubic metre is) moves through honey (density {rf} kg/m³, viscosity {eta} Pa·s: how thick and sticky it is; water is 0.001).","sw.intro_engine":"A metal ball of radius {rr} (density {rs} kg/m³: how heavy each cubic metre is) moves through cold engine oil (density {rf} kg/m³, viscosity {eta} Pa·s: how thick and sticky it is; water is 0.001).","sw.intro_blood":"A red blood cell of radius {rr} (density {rs} kg/m³: how heavy each cubic metre is) moves through blood plasma (density {rf} kg/m³, viscosity {eta} Pa·s: how thick and sticky it is; water is 0.001).","sw.drag":"A thick liquid <b>drags</b> on anything moving through it. A sinking ball speeds up until the drag and the liquid's push up (<b>upthrust</b>) balance its weight; then it moves at one steady speed.","sw.hang":"Both densities are the same, so weight and upthrust balance: it just <b>hangs still</b> in the liquid.","sw.sinks":"It is heavier than the liquid by {rs} − {rf} = {d} kg/m³, so it <b>sinks</b>.","sw.rises":"It is lighter than the liquid by {rf} − {rs} = {d} kg/m³, so it <b>rises</b>.","sw.spd":"Steady speed = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), with the radius r = {rs} m: <b>{v}</b>. A ball twice as wide goes 4 times faster.","sw.spdS":"Steady speed = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), with the radius r = {rs} m: <b>{v}</b>, so 10 cm takes {t} s. A ball twice as wide goes 4 times faster.","sw.spdH":"Steady speed = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), with the radius r = {rs} m: <b>{v}</b>, so 10 cm takes about {h} hours. A ball twice as wide goes 4 times faster.","sw.stokesOk":"The flow round it is slow and smooth, so this rule (Stokes' law) works.","sw.stokesNo":"But it moves too fast for smooth flow, so the real speed is less than this rule says.","sw.blood":"Blood tests measure this settling in mm per hour; only a doctor can say what a result means.","sw.engine":"Cold oil is thick, which is why engines are hard to turn on winter mornings.","sw.try":"Try it: double the viscosity and watch the steady speed halve.",
  "name":"Viscosity & Stokes' Law",
  "fsub":"a sphere of radius r moving at speed v through a liquid of viscosity η feels a drag F = 6πηrv; it sinks at a steady speed when weight = upthrust + drag",
  "idea":"Viscosity is a liquid's 'thickness': how strongly its layers resist sliding past each other. Honey is thousands of times more viscous than water, so things sink and flow through it far more slowly.",
  "p.r":"radius of the sphere r","p.rs":"density of the sphere ρₛ","p.rf":"density of the liquid ρ_f","p.eta":"viscosity η",
  "ex.ball":"🧪 Steel ball falling in glycerine (lab)","ex.honey":"🍯 Bead sinking in honey","ex.engine":"🚗 Engine oil in winter","ex.blood":"🩸 Red cells settling in blood",
  "v.v":"steady (terminal) speed v","v.W":"weight W","v.B":"upthrust","v.D":"drag F = 6πηrv","v.Re":"Reynolds number","v.t10":"time to fall 10 cm",
  "t1":"Weight {W} N is balanced by upthrust {B} N plus drag {D} N, so the sphere sinks at a steady {v}.",
  "t1r":"The sphere is lighter than the liquid: upthrust {B} N beats weight {W} N, so it rises at a steady {v}.",
  "t2":"v ∝ r² ÷ η: double the viscosity and the speed halves to {v2}; double the radius and it goes 4 times faster, {v4}.",
  "t3":"Ask: why does Stokes' law work here? The Reynolds number is only {Re} (below 1): the flow round the sphere is smooth and slow.",
  "t3b":"Careful: the Reynolds number is {Re}, more than 1, so the flow is not slow and smooth. Stokes' law overestimates the speed here.",
  "t4.ball":"In the lab, students time the ball between two marks 10 cm apart, well below the surface, and use the speed to measure the viscosity of the liquid.",
  "t4.honey":"Water is about 10 000 times less viscous than honey. That is why honey pours as a slow ribbon while water splashes.",
  "t4.engine":"Cold oil is thick, so the engine is harder to turn on a winter morning. Warmed to about 100 °C (η ≈ 0.01 Pa·s) the same ball would sink at about {vh}.",
  "t4.blood":"Red cells settle slowly in plasma: about {h} mm per hour for a single cell. In a blood test this settling rate is measured in mm per hour; only a doctor can say what a result means.",
  "q1":"On the board: a sphere of radius {r} mm and density {rs} kg/m³ falls through a liquid of density {rf} kg/m³ and viscosity {eta} Pa·s. Find its steady speed. (g = 9.8 m/s²)",
  "q2":"A ball of radius {r} mm moves at {v} m/s through oil of viscosity {eta} Pa·s. Find the drag force on it.",
  "q3":"A sphere sinks through a liquid at a steady speed. Another sphere of the same material has {k} times the radius. How does its steady speed compare?",
  "s3":"v_t = 2r²(ρₛ − ρ_f)g ÷ 9η, so v_t ∝ r²","s3b":"radius × k gives speed × k² = {k2}","a3":"{k2} times faster",
  "q4":"A ball sinks at {v} mm/s in oil of viscosity {e} Pa·s. When cooled, the oil's viscosity becomes {m} times larger. Find the new speed.",
  "s4":"v ∝ 1 ÷ η: speed × old η ÷ new η",
  "und.dia":"diameter → r = {r} mm","und.T":"oil at {T} °C → η ≈ {e} Pa·s",
  "c.B":"upthrust","c.drag":"drag","c.ok":"Stokes' law holds","c.no":"too fast for Stokes' law","c.ladder":"viscosity η (Pa·s), log scale",
  "f.water":"water","f.blood":"blood","f.oil":"engine oil, warm room","f.glycerine":"glycerine","f.honey":"honey",
  "c.ex.ball":"steel ball in glycerine","c.ex.honey":"bead in honey","c.ex.engine":"ball in engine oil","c.ex.blood":"red cells in plasma"
 },
 es:{
   "sw.rrUm":"{n} µm (micrómetros: milésimas de mm)","sw.intro_ball":"En el laboratorio, una bola de acero de radio {rr} (densidad {rs} kg/m³: cuánto pesa cada metro cúbico) se mueve en glicerina (densidad {rf} kg/m³, viscosidad {eta} Pa·s: lo espesa y pegajosa que es; el agua tiene 0.001).","sw.intro_honey":"Una cuenta de vidrio de radio {rr} (densidad {rs} kg/m³: cuánto pesa cada metro cúbico) se mueve en miel (densidad {rf} kg/m³, viscosidad {eta} Pa·s: lo espesa y pegajosa que es; el agua tiene 0.001).","sw.intro_engine":"Una bola de metal de radio {rr} (densidad {rs} kg/m³: cuánto pesa cada metro cúbico) se mueve en aceite de motor frío (densidad {rf} kg/m³, viscosidad {eta} Pa·s: lo espeso y pegajoso que es; el agua tiene 0.001).","sw.intro_blood":"Un glóbulo rojo de radio {rr} (densidad {rs} kg/m³: cuánto pesa cada metro cúbico) se mueve en plasma sanguíneo (densidad {rf} kg/m³, viscosidad {eta} Pa·s: lo espeso y pegajoso que es; el agua tiene 0.001).","sw.drag":"Un líquido espeso <b>frena</b> todo lo que se mueve en él. Una bola que se hunde acelera hasta que el arrastre y el empuje hacia arriba del líquido (<b>empuje</b>) equilibran su peso; entonces se mueve con una rapidez constante.","sw.hang":"Las dos densidades son iguales, así que el peso y el empuje se equilibran: simplemente <b>se queda quieta</b> en el líquido.","sw.sinks":"Es más densa que el líquido en {rs} − {rf} = {d} kg/m³, así que <b>se hunde</b>.","sw.rises":"Es menos densa que el líquido en {rf} − {rs} = {d} kg/m³, así que <b>sube</b>.","sw.spd":"Rapidez constante = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), con el radio r = {rs} m: <b>{v}</b>. Una bola el doble de ancha va 4 veces más rápido.","sw.spdS":"Rapidez constante = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), con el radio r = {rs} m: <b>{v}</b>, así que 10 cm tardan {t} s. Una bola el doble de ancha va 4 veces más rápido.","sw.spdH":"Rapidez constante = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), con el radio r = {rs} m: <b>{v}</b>, así que 10 cm tardan unas {h} horas. Una bola el doble de ancha va 4 veces más rápido.","sw.stokesOk":"El flujo a su alrededor es lento y suave, así que esta regla (la ley de Stokes) funciona.","sw.stokesNo":"Pero se mueve demasiado rápido para un flujo suave, así que la rapidez real es menor que la que da esta regla.","sw.blood":"Los análisis de sangre miden este asentamiento en mm por hora; solo un médico puede decir qué significa un resultado.","sw.engine":"El aceite frío es espeso; por eso cuesta arrancar los motores las mañanas de invierno.","sw.try":"Pruébalo: duplica la viscosidad y mira cómo la rapidez constante se reduce a la mitad.",
  "name":"Viscosidad y ley de Stokes",
  "fsub":"una esfera de radio r que se mueve a rapidez v en un líquido de viscosidad η sufre un arrastre F = 6πηrv; cae a rapidez constante cuando peso = empuje + arrastre",
  "idea":"La viscosidad es lo 'espeso' de un líquido: cuánto se resisten sus capas a deslizarse unas sobre otras. La miel es miles de veces más viscosa que el agua, así que en ella todo se hunde y fluye mucho más despacio.",
  "p.r":"radio de la esfera r","p.rs":"densidad de la esfera ρₛ","p.rf":"densidad del líquido ρ_f","p.eta":"viscosidad η",
  "ex.ball":"🧪 Bola de acero en glicerina (laboratorio)","ex.honey":"🍯 Cuenta que se hunde en miel","ex.engine":"🚗 Aceite de motor en invierno","ex.blood":"🩸 Glóbulos rojos que sedimentan",
  "v.v":"rapidez constante (terminal) v","v.W":"peso W","v.B":"empuje","v.D":"arrastre F = 6πηrv","v.Re":"número de Reynolds","v.t10":"tiempo para caer 10 cm",
  "t1":"El peso, {W} N, se equilibra con el empuje, {B} N, más el arrastre, {D} N: la esfera se hunde a una rapidez constante de {v}.",
  "t1r":"La esfera es menos densa que el líquido: el empuje, {B} N, supera al peso, {W} N, así que sube a una rapidez constante de {v}.",
  "t2":"v ∝ r² ÷ η: con el doble de viscosidad la rapidez baja a la mitad, {v2}; con el doble de radio va 4 veces más rápido, {v4}.",
  "t3":"Pregunta: ¿por qué sirve aquí la ley de Stokes? El número de Reynolds es solo {Re} (menor que 1): el flujo alrededor de la esfera es lento y suave.",
  "t3b":"Cuidado: el número de Reynolds es {Re}, mayor que 1, así que el flujo no es lento ni suave. Aquí la ley de Stokes da una rapidez demasiado alta.",
  "t4.ball":"En el laboratorio se cronometra la bola entre dos marcas separadas 10 cm, lejos de la superficie, y con esa rapidez se mide la viscosidad del líquido.",
  "t4.honey":"El agua es unas 10 000 veces menos viscosa que la miel. Por eso la miel cae como una cinta lenta y el agua salpica.",
  "t4.engine":"El aceite frío es espeso, así que el motor cuesta más de girar en una mañana de invierno. A unos 100 °C (η ≈ 0,01 Pa·s) la misma bola se hundiría a unos {vh}.",
  "t4.blood":"Los glóbulos rojos sedimentan despacio en el plasma: unos {h} mm por hora para una célula sola. En un análisis de sangre se mide esta velocidad en mm por hora; solo un médico puede interpretar el resultado.",
  "q1":"En la pizarra: una esfera de radio {r} mm y densidad {rs} kg/m³ cae en un líquido de densidad {rf} kg/m³ y viscosidad {eta} Pa·s. Halla su rapidez constante. (g = 9,8 m/s²)",
  "q2":"Una bola de radio {r} mm se mueve a {v} m/s en un aceite de viscosidad {eta} Pa·s. Halla la fuerza de arrastre.",
  "q3":"Una esfera se hunde en un líquido a rapidez constante. Otra esfera del mismo material tiene {k} veces el radio. ¿Cómo es su rapidez constante?",
  "s3":"v_t = 2r²(ρₛ − ρ_f)g ÷ 9η, así que v_t ∝ r²","s3b":"radio × k da rapidez × k² = {k2}","a3":"{k2} veces más rápida",
  "q4":"Una bola se hunde a {v} mm/s en un aceite de viscosidad {e} Pa·s. Al enfriarse, la viscosidad se hace {m} veces mayor. Halla la nueva rapidez.",
  "s4":"v ∝ 1 ÷ η: rapidez × η antigua ÷ η nueva",
  "und.dia":"diámetro → r = {r} mm","und.T":"aceite a {T} °C → η ≈ {e} Pa·s",
  "c.B":"empuje","c.drag":"arrastre","c.ok":"vale la ley de Stokes","c.no":"demasiado rápido para Stokes","c.ladder":"viscosidad η (Pa·s), escala logarítmica",
  "f.water":"agua","f.blood":"sangre","f.oil":"aceite de motor, templado","f.glycerine":"glicerina","f.honey":"miel",
  "c.ex.ball":"bola de acero en glicerina","c.ex.honey":"cuenta en miel","c.ex.engine":"bola en aceite de motor","c.ex.blood":"glóbulos rojos en plasma"
 },
 hi:{
   "sw.rrUm":"{n} µm (माइक्रोमीटर: mm का हज़ारवाँ भाग)","sw.intro_ball":"प्रयोगशाला में, {rr} त्रिज्या की एक स्टील की गेंद (घनत्व {rs} kg/m³: हर घन मीटर कितना भारी है) ग्लिसरीन में चलती है (घनत्व {rf} kg/m³, श्यानता {eta} Pa·s: वह कितना गाढ़ा और चिपचिपा है; पानी की 0.001 है)।","sw.intro_honey":"{rr} त्रिज्या का काँच का एक मनका (घनत्व {rs} kg/m³: हर घन मीटर कितना भारी है) शहद में चलता है (घनत्व {rf} kg/m³, श्यानता {eta} Pa·s: वह कितना गाढ़ा और चिपचिपा है; पानी की 0.001 है)।","sw.intro_engine":"{rr} त्रिज्या की धातु की एक गेंद (घनत्व {rs} kg/m³: हर घन मीटर कितना भारी है) ठंडे इंजन तेल में चलती है (घनत्व {rf} kg/m³, श्यानता {eta} Pa·s: वह कितना गाढ़ा और चिपचिपा है; पानी की 0.001 है)।","sw.intro_blood":"{rr} त्रिज्या की एक लाल रक्त कोशिका (घनत्व {rs} kg/m³: हर घन मीटर कितना भारी है) रक्त प्लाज़्मा में चलती है (घनत्व {rf} kg/m³, श्यानता {eta} Pa·s: वह कितना गाढ़ा और चिपचिपा है; पानी की 0.001 है)।","sw.drag":"गाढ़ा द्रव उसमें चलने वाली हर चीज़ पर <b>कर्षण</b> लगाता है। डूबती गेंद तब तक तेज़ होती है जब तक कर्षण और द्रव का ऊपर की ओर धक्का (<b>उत्प्लावन बल</b>) उसके भार को संतुलित न कर दें; फिर वह एक स्थिर चाल से चलती है।","sw.hang":"दोनों घनत्व बराबर हैं, इसलिए भार और उत्प्लावन बल संतुलित हैं: वस्तु द्रव में बस <b>स्थिर लटकी रहती है</b>।","sw.sinks":"यह वस्तु द्रव से {rs} − {rf} = {d} kg/m³ अधिक घनी है, इसलिए वह <b>डूबती है</b>।","sw.rises":"यह वस्तु द्रव से {rf} − {rs} = {d} kg/m³ कम घनी है, इसलिए वह <b>ऊपर उठती है</b>।","sw.spd":"स्थिर चाल = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), त्रिज्या r = {rs} m के साथ: <b>{v}</b>। दोगुनी चौड़ी गेंद 4 गुना तेज़ चलती है।","sw.spdS":"स्थिर चाल = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), त्रिज्या r = {rs} m के साथ: <b>{v}</b>, इसलिए 10 cm में {t} s लगते हैं। दोगुनी चौड़ी गेंद 4 गुना तेज़ चलती है।","sw.spdH":"स्थिर चाल = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), त्रिज्या r = {rs} m के साथ: <b>{v}</b>, इसलिए 10 cm में लगभग {h} घंटे लगते हैं। दोगुनी चौड़ी गेंद 4 गुना तेज़ चलती है।","sw.stokesOk":"इसके चारों ओर प्रवाह धीमा और चिकना है, इसलिए यह नियम (स्टोक्स का नियम) काम करता है।","sw.stokesNo":"पर वस्तु चिकने प्रवाह के लिए बहुत तेज़ चलती है, इसलिए असली चाल इस नियम से कम होती है।","sw.blood":"रक्त जाँच इस बैठने को mm प्रति घंटा में मापती है; किसी परिणाम का मतलब केवल डॉक्टर ही बता सकता है।","sw.engine":"ठंडा तेल गाढ़ा होता है, इसीलिए सर्दियों की सुबह इंजन घुमाना कठिन होता है।","sw.try":"करके देखो: श्यानता दोगुनी करो और स्थिर चाल को आधा होते देखो।",
  "name":"श्यानता और स्टोक्स का नियम",
  "fsub":"η श्यानता वाले द्रव में v चाल से चलते r त्रिज्या के गोले पर कर्षण F = 6πηrv लगता है; जब भार = उत्प्लावन + कर्षण, वह स्थिर चाल से डूबता है",
  "idea":"श्यानता द्रव का 'गाढ़ापन' है: उसकी परतें एक-दूसरे पर फिसलने का कितना विरोध करती हैं। शहद पानी से हज़ारों गुना अधिक श्यान है, इसलिए उसमें चीज़ें बहुत धीरे डूबती और बहती हैं।",
  "p.r":"गोले की त्रिज्या r","p.rs":"गोले का घनत्व ρₛ","p.rf":"द्रव का घनत्व ρ_f","p.eta":"श्यानता η",
  "ex.ball":"🧪 ग्लिसरीन में गिरती स्टील की गेंद (प्रयोगशाला)","ex.honey":"🍯 शहद में डूबता मनका","ex.engine":"🚗 सर्दियों में इंजन का तेल","ex.blood":"🩸 रक्त में बैठती लाल रक्त कोशिकाएँ",
  "v.v":"स्थिर (सीमांत) चाल v","v.W":"भार W","v.B":"उत्प्लावन बल","v.D":"कर्षण F = 6πηrv","v.Re":"रेनॉल्ड्स संख्या","v.t10":"10 cm गिरने में समय",
  "t1":"भार {W} N को उत्प्लावन {B} N और कर्षण {D} N मिलकर संतुलित करते हैं, इसलिए गोला {v} की स्थिर चाल से डूबता है।",
  "t1r":"गोला द्रव से हल्का है: उत्प्लावन {B} N भार {W} N से अधिक है, इसलिए वह {v} की स्थिर चाल से ऊपर उठता है।",
  "t2":"v ∝ r² ÷ η: श्यानता दोगुनी करें तो चाल आधी होकर {v2}; त्रिज्या दोगुनी करें तो 4 गुना तेज़, {v4}।",
  "t3":"पूछिए: यहाँ स्टोक्स का नियम क्यों लागू होता है? रेनॉल्ड्स संख्या केवल {Re} है (1 से कम): गोले के चारों ओर प्रवाह धीमा और सहज है।",
  "t3b":"सावधान: रेनॉल्ड्स संख्या {Re} है, 1 से अधिक, इसलिए प्रवाह धीमा और सहज नहीं है। यहाँ स्टोक्स का नियम चाल को ज़्यादा बताता है।",
  "t4.ball":"प्रयोगशाला में छात्र सतह से काफ़ी नीचे 10 cm दूर दो निशानों के बीच गेंद का समय मापते हैं और उस चाल से द्रव की श्यानता ज्ञात करते हैं।",
  "t4.honey":"पानी शहद से लगभग 10 000 गुना कम श्यान है। इसीलिए शहद धीमी धार में गिरता है जबकि पानी छींटे उड़ाता है।",
  "t4.engine":"ठंडा तेल गाढ़ा होता है, इसलिए सर्दी की सुबह इंजन घुमाना कठिन होता है। लगभग 100 °C पर (η ≈ 0.01 Pa·s) वही गेंद लगभग {vh} से डूबेगी।",
  "t4.blood":"लाल रक्त कोशिकाएँ प्लाज़्मा में धीरे बैठती हैं: अकेली कोशिका लगभग {h} mm प्रति घंटा। रक्त जाँच में यह दर mm प्रति घंटा में मापी जाती है; परिणाम का अर्थ केवल डॉक्टर बता सकते हैं।",
  "q1":"बोर्ड पर: {r} mm त्रिज्या और {rs} kg/m³ घनत्व का गोला {rf} kg/m³ घनत्व और {eta} Pa·s श्यानता वाले द्रव में गिरता है। उसकी स्थिर चाल ज्ञात करें। (g = 9.8 m/s²)",
  "q2":"{r} mm त्रिज्या की गेंद {eta} Pa·s श्यानता वाले तेल में {v} m/s से चलती है। उस पर कर्षण बल ज्ञात करें।",
  "q3":"एक गोला द्रव में स्थिर चाल से डूबता है। उसी पदार्थ के दूसरे गोले की त्रिज्या {k} गुना है। उसकी स्थिर चाल कैसी होगी?",
  "s3":"v_t = 2r²(ρₛ − ρ_f)g ÷ 9η, इसलिए v_t ∝ r²","s3b":"त्रिज्या × k से चाल × k² = {k2}","a3":"{k2} गुना तेज़",
  "q4":"एक गेंद {e} Pa·s श्यानता वाले तेल में {v} mm/s से डूबती है। ठंडा होने पर तेल की श्यानता {m} गुना हो जाती है। नई चाल ज्ञात करें।",
  "s4":"v ∝ 1 ÷ η: चाल × पुराना η ÷ नया η",
  "und.dia":"व्यास → r = {r} mm","und.T":"{T} °C पर तेल → η ≈ {e} Pa·s",
  "c.B":"उत्प्लावन","c.drag":"कर्षण","c.ok":"स्टोक्स का नियम लागू","c.no":"स्टोक्स के नियम के लिए बहुत तेज़","c.ladder":"श्यानता η (Pa·s), लघुगणकीय पैमाना",
  "f.water":"पानी","f.blood":"रक्त","f.oil":"इंजन तेल, गुनगुना","f.glycerine":"ग्लिसरीन","f.honey":"शहद",
  "c.ex.ball":"ग्लिसरीन में स्टील की गेंद","c.ex.honey":"शहद में मनका","c.ex.engine":"इंजन तेल में गेंद","c.ex.blood":"प्लाज़्मा में लाल कोशिकाएँ"
 },
 te:{
   "sw.rrUm":"{n} µm (మైక్రోమీటర్: mm లో వెయ్యో వంతు)","sw.intro_ball":"ప్రయోగశాలలో, {rr} వ్యాసార్థం ఉన్న ఉక్కు బంతి (సాంద్రత {rs} kg/m³: ప్రతి ఘన మీటరు ఎంత బరువు) గ్లిసరిన్‌లో కదులుతుంది (సాంద్రత {rf} kg/m³, స్నిగ్ధత {eta} Pa·s: అది ఎంత చిక్కగా, జిగటగా ఉందో; నీటిది 0.001).","sw.intro_honey":"{rr} వ్యాసార్థం ఉన్న గాజు పూస (సాంద్రత {rs} kg/m³: ప్రతి ఘన మీటరు ఎంత బరువు) తేనెలో కదులుతుంది (సాంద్రత {rf} kg/m³, స్నిగ్ధత {eta} Pa·s: అది ఎంత చిక్కగా, జిగటగా ఉందో; నీటిది 0.001).","sw.intro_engine":"{rr} వ్యాసార్థం ఉన్న లోహపు బంతి (సాంద్రత {rs} kg/m³: ప్రతి ఘన మీటరు ఎంత బరువు) చల్లని ఇంజిన్ ఆయిల్‌లో కదులుతుంది (సాంద్రత {rf} kg/m³, స్నిగ్ధత {eta} Pa·s: అది ఎంత చిక్కగా, జిగటగా ఉందో; నీటిది 0.001).","sw.intro_blood":"{rr} వ్యాసార్థం ఉన్న ఎర్ర రక్త కణం (సాంద్రత {rs} kg/m³: ప్రతి ఘన మీటరు ఎంత బరువు) రక్త ప్లాస్మాలో కదులుతుంది (సాంద్రత {rf} kg/m³, స్నిగ్ధత {eta} Pa·s: అది ఎంత చిక్కగా, జిగటగా ఉందో; నీటిది 0.001).","sw.drag":"చిక్కని ద్రవం దానిలో కదిలే ప్రతిదాన్నీ <b>వెనక్కి లాగుతుంది</b>. మునిగే బంతి, ఘర్షణ, ద్రవం పైకి నెట్టే బలం (<b>ఉత్ప్లవన బలం</b>) కలిసి దాని బరువును సమతుల్యం చేసే వరకు వేగం పెంచుకుంటుంది; తర్వాత ఒకే స్థిర వడితో కదులుతుంది.","sw.hang":"రెండు సాంద్రతలూ సమానం, కాబట్టి బరువు, ఉత్ప్లవన బలం సమతుల్యం: అది ద్రవంలో అలాగే <b>నిశ్చలంగా వేలాడుతుంది</b>.","sw.sinks":"అది ద్రవం కంటే {rs} − {rf} = {d} kg/m³ బరువైనది, కాబట్టి అది <b>మునుగుతుంది</b>.","sw.rises":"అది ద్రవం కంటే {rf} − {rs} = {d} kg/m³ తేలికైనది, కాబట్టి అది <b>పైకి లేస్తుంది</b>.","sw.spd":"స్థిర వడి = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), వ్యాసార్థం r = {rs} m తో: <b>{v}</b>. రెండింతలు వెడల్పైన బంతి 4 రెట్లు వేగంగా వెళ్తుంది.","sw.spdS":"స్థిర వడి = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), వ్యాసార్థం r = {rs} m తో: <b>{v}</b>, కాబట్టి 10 cm కి {t} s పడుతుంది. రెండింతలు వెడల్పైన బంతి 4 రెట్లు వేగంగా వెళ్తుంది.","sw.spdH":"స్థిర వడి = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), వ్యాసార్థం r = {rs} m తో: <b>{v}</b>, కాబట్టి 10 cm కి సుమారు {h} గంటలు పడుతుంది. రెండింతలు వెడల్పైన బంతి 4 రెట్లు వేగంగా వెళ్తుంది.","sw.stokesOk":"దాని చుట్టూ ప్రవాహం నెమ్మదిగా, నునుపుగా ఉంది, కాబట్టి ఈ నియమం (స్టోక్స్ నియమం) పనిచేస్తుంది.","sw.stokesNo":"కానీ అది నునుపైన ప్రవాహానికి చాలా వేగంగా కదులుతుంది, కాబట్టి నిజమైన వడి ఈ నియమం చెప్పేదాని కంటే తక్కువ.","sw.blood":"రక్త పరీక్షలు ఈ అడుగుకు చేరడాన్ని గంటకు mm లో కొలుస్తాయి; ఫలితం అర్థం ఏమిటో డాక్టర్ మాత్రమే చెప్పగలరు.","sw.engine":"చల్లని ఆయిల్ చిక్కగా ఉంటుంది; అందుకే చలికాలం ఉదయాల్లో ఇంజిన్లు తిరగడం కష్టం.","sw.try":"ప్రయత్నించండి: స్నిగ్ధతను రెట్టింపు చేసి, స్థిర వడి సగం అవడం చూడండి.",
  "name":"స్నిగ్ధత, స్టోక్స్ నియమం",
  "fsub":"η స్నిగ్ధత గల ద్రవంలో v వడితో కదిలే r వ్యాసార్థ గోళంపై ఘర్షణ F = 6πηrv పనిచేస్తుంది; బరువు = ఉత్ప్లవనం + ఘర్షణ అయినప్పుడు అది స్థిర వడితో మునుగుతుంది",
  "idea":"స్నిగ్ధత అంటే ద్రవపు 'చిక్కదనం': దాని పొరలు ఒకదానిపై ఒకటి జారడాన్ని ఎంత వ్యతిరేకిస్తాయో. తేనె నీటి కంటే వేల రెట్లు ఎక్కువ స్నిగ్ధం, కాబట్టి దానిలో వస్తువులు చాలా నెమ్మదిగా మునుగుతాయి, ప్రవహిస్తాయి.",
  "p.r":"గోళ వ్యాసార్థం r","p.rs":"గోళ సాంద్రత ρₛ","p.rf":"ద్రవ సాంద్రత ρ_f","p.eta":"స్నిగ్ధత η",
  "ex.ball":"🧪 గ్లిసరిన్‌లో పడే ఉక్కు బంతి (ప్రయోగశాల)","ex.honey":"🍯 తేనెలో మునిగే పూస","ex.engine":"🚗 చలికాలంలో ఇంజిన్ ఆయిల్","ex.blood":"🩸 రక్తంలో అడుగుకు చేరే ఎర్ర కణాలు",
  "v.v":"స్థిర (అంత్య) వడి v","v.W":"బరువు W","v.B":"ఉత్ప్లవన బలం","v.D":"ఘర్షణ F = 6πηrv","v.Re":"రెనాల్డ్స్ సంఖ్య","v.t10":"10 cm పడటానికి కాలం",
  "t1":"బరువు {W} N ను ఉత్ప్లవనం {B} N, ఘర్షణ {D} N కలిసి సంతులనం చేస్తాయి, కాబట్టి గోళం {v} స్థిర వడితో మునుగుతుంది.",
  "t1r":"గోళం ద్రవం కంటే తేలిక: ఉత్ప్లవనం {B} N బరువు {W} N కంటే ఎక్కువ, కాబట్టి అది {v} స్థిర వడితో పైకి లేస్తుంది.",
  "t2":"v ∝ r² ÷ η: స్నిగ్ధత రెట్టింపైతే వడి సగమై {v2}; వ్యాసార్థం రెట్టింపైతే 4 రెట్లు వేగం, {v4}.",
  "t3":"అడగండి: ఇక్కడ స్టోక్స్ నియమం ఎందుకు పనిచేస్తుంది? రెనాల్డ్స్ సంఖ్య కేవలం {Re} (1 కంటే తక్కువ): గోళం చుట్టూ ప్రవాహం నెమ్మదిగా, సాఫీగా ఉంది.",
  "t3b":"జాగ్రత్త: రెనాల్డ్స్ సంఖ్య {Re}, 1 కంటే ఎక్కువ, కాబట్టి ప్రవాహం నెమ్మదిగా సాఫీగా లేదు. ఇక్కడ స్టోక్స్ నియమం వడిని ఎక్కువగా చూపుతుంది.",
  "t4.ball":"ప్రయోగశాలలో విద్యార్థులు ఉపరితలానికి బాగా కింద 10 cm దూరంలోని రెండు గుర్తుల మధ్య బంతి సమయాన్ని కొలిచి, ఆ వడితో ద్రవ స్నిగ్ధతను కనుగొంటారు.",
  "t4.honey":"నీరు తేనె కంటే సుమారు 10 000 రెట్లు తక్కువ స్నిగ్ధం. అందుకే తేనె నెమ్మదైన రిబ్బనులా పడుతుంది, నీరు చిమ్ముతుంది.",
  "t4.engine":"చల్లని ఆయిల్ చిక్కగా ఉంటుంది, కాబట్టి చలికాలం ఉదయం ఇంజిన్ తిప్పడం కష్టం. సుమారు 100 °C కు వేడెక్కితే (η ≈ 0.01 Pa·s) అదే బంతి సుమారు {vh} తో మునుగుతుంది.",
  "t4.blood":"ఎర్ర రక్త కణాలు ప్లాస్మాలో నెమ్మదిగా అడుగుకు చేరతాయి: ఒక్క కణం గంటకు సుమారు {h} mm. రక్త పరీక్షలో ఈ రేటును గంటకు mm లో కొలుస్తారు; ఫలితం అర్థాన్ని వైద్యులే చెప్పగలరు.",
  "q1":"బోర్డుపై: {r} mm వ్యాసార్థం, {rs} kg/m³ సాంద్రత గల గోళం {rf} kg/m³ సాంద్రత, {eta} Pa·s స్నిగ్ధత గల ద్రవంలో పడుతుంది. దాని స్థిర వడి కనుగొనండి. (g = 9.8 m/s²)",
  "q2":"{r} mm వ్యాసార్థ బంతి {eta} Pa·s స్నిగ్ధత గల ఆయిల్‌లో {v} m/s తో కదులుతుంది. దానిపై ఘర్షణ బలం కనుగొనండి.",
  "q3":"ఒక గోళం ద్రవంలో స్థిర వడితో మునుగుతుంది. అదే పదార్థపు మరో గోళం వ్యాసార్థం {k} రెట్లు. దాని స్థిర వడి ఎలా ఉంటుంది?",
  "s3":"v_t = 2r²(ρₛ − ρ_f)g ÷ 9η, కాబట్టి v_t ∝ r²","s3b":"వ్యాసార్థం × k అయితే వడి × k² = {k2}","a3":"{k2} రెట్లు వేగం",
  "q4":"ఒక బంతి {e} Pa·s స్నిగ్ధత గల ఆయిల్‌లో {v} mm/s తో మునుగుతుంది. చల్లబడినప్పుడు స్నిగ్ధత {m} రెట్లు అవుతుంది. కొత్త వడి కనుగొనండి.",
  "s4":"v ∝ 1 ÷ η: వడి × పాత η ÷ కొత్త η",
  "und.dia":"వ్యాసం → r = {r} mm","und.T":"{T} °C వద్ద ఆయిల్ → η ≈ {e} Pa·s",
  "c.B":"ఉత్ప్లవనం","c.drag":"ఘర్షణ","c.ok":"స్టోక్స్ నియమం వర్తిస్తుంది","c.no":"స్టోక్స్ నియమానికి చాలా వేగం","c.ladder":"స్నిగ్ధత η (Pa·s), సంవర్గమాన స్కేలు",
  "f.water":"నీరు","f.blood":"రక్తం","f.oil":"ఇంజిన్ ఆయిల్, గోరువెచ్చగా","f.glycerine":"గ్లిసరిన్","f.honey":"తేనె",
  "c.ex.ball":"గ్లిసరిన్‌లో ఉక్కు బంతి","c.ex.honey":"తేనెలో పూస","c.ex.engine":"ఇంజిన్ ఆయిల్‌లో బంతి","c.ex.blood":"ప్లాస్మాలో ఎర్ర కణాలు"
 },
 ta:{
   "sw.rrUm":"{n} µm (மைக்ரோமீட்டர்: mm இன் ஆயிரத்தில் ஒரு பங்கு)","sw.intro_ball":"ஆய்வகத்தில், {rr} ஆரம் உள்ள எஃகுக் குண்டு (அடர்த்தி {rs} kg/m³: ஒவ்வொரு கன மீட்டரும் எவ்வளவு கனம்) கிளிசரினில் நகர்கிறது (அடர்த்தி {rf} kg/m³, பாகுநிலை {eta} Pa·s: அது எவ்வளவு கெட்டியாகவும் பிசுபிசுப்பாகவும் உள்ளது; நீருக்கு 0.001).","sw.intro_honey":"{rr} ஆரம் உள்ள கண்ணாடி மணி (அடர்த்தி {rs} kg/m³: ஒவ்வொரு கன மீட்டரும் எவ்வளவு கனம்) தேனில் நகர்கிறது (அடர்த்தி {rf} kg/m³, பாகுநிலை {eta} Pa·s: அது எவ்வளவு கெட்டியாகவும் பிசுபிசுப்பாகவும் உள்ளது; நீருக்கு 0.001).","sw.intro_engine":"{rr} ஆரம் உள்ள உலோகக் குண்டு (அடர்த்தி {rs} kg/m³: ஒவ்வொரு கன மீட்டரும் எவ்வளவு கனம்) குளிர்ந்த எஞ்சின் எண்ணெயில் நகர்கிறது (அடர்த்தி {rf} kg/m³, பாகுநிலை {eta} Pa·s: அது எவ்வளவு கெட்டியாகவும் பிசுபிசுப்பாகவும் உள்ளது; நீருக்கு 0.001).","sw.intro_blood":"{rr} ஆரம் உள்ள சிவப்பு இரத்த அணு (அடர்த்தி {rs} kg/m³: ஒவ்வொரு கன மீட்டரும் எவ்வளவு கனம்) இரத்தப் பிளாஸ்மாவில் நகர்கிறது (அடர்த்தி {rf} kg/m³, பாகுநிலை {eta} Pa·s: அது எவ்வளவு கெட்டியாகவும் பிசுபிசுப்பாகவும் உள்ளது; நீருக்கு 0.001).","sw.drag":"கெட்டியான திரவம் அதில் நகரும் எதையும் <b>பின்னோக்கி இழுக்கிறது</b>. மூழ்கும் குண்டு, இழுவையும் திரவத்தின் மேல்நோக்கிய தள்ளலும் (<b>மிதப்பு விசை</b>) அதன் எடையைச் சமன் செய்யும் வரை வேகம் கூடுகிறது; பிறகு அது ஒரே நிலையான வேகத்தில் நகர்கிறது.","sw.hang":"இரு அடர்த்திகளும் சமம், எனவே எடையும் மிதப்பு விசையும் சமன்படுகின்றன: அது திரவத்தில் அப்படியே <b>அசையாமல் தொங்குகிறது</b>.","sw.sinks":"அது திரவத்தைவிட {rs} − {rf} = {d} kg/m³ கனமானது, எனவே அது <b>மூழ்குகிறது</b>.","sw.rises":"அது திரவத்தைவிட {rf} − {rs} = {d} kg/m³ இலேசானது, எனவே அது <b>மேலே எழுகிறது</b>.","sw.spd":"நிலையான வேகம் = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), ஆரம் r = {rs} m உடன்: <b>{v}</b>. இரு மடங்கு அகலமான குண்டு 4 மடங்கு வேகமாகச் செல்கிறது.","sw.spdS":"நிலையான வேகம் = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), ஆரம் r = {rs} m உடன்: <b>{v}</b>, எனவே 10 cm செல்ல {t} s ஆகிறது. இரு மடங்கு அகலமான குண்டு 4 மடங்கு வேகமாகச் செல்கிறது.","sw.spdH":"நிலையான வேகம் = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), ஆரம் r = {rs} m உடன்: <b>{v}</b>, எனவே 10 cm செல்ல சுமார் {h} மணி நேரம் ஆகிறது. இரு மடங்கு அகலமான குண்டு 4 மடங்கு வேகமாகச் செல்கிறது.","sw.stokesOk":"அதைச் சுற்றியுள்ள ஓட்டம் மெதுவாகவும் சீராகவும் உள்ளது, எனவே இந்த விதி (ஸ்டோக்ஸ் விதி) பொருந்துகிறது.","sw.stokesNo":"ஆனால் அது சீரான ஓட்டத்துக்கு மிக வேகமாக நகர்கிறது, எனவே உண்மையான வேகம் இந்த விதி சொல்வதைவிடக் குறைவு.","sw.blood":"இரத்தப் பரிசோதனைகள் இந்தப் படிதலை மணிக்கு mm இல் அளக்கின்றன; ஒரு முடிவின் பொருளை மருத்துவர் மட்டுமே சொல்ல முடியும்.","sw.engine":"குளிர்ந்த எண்ணெய் கெட்டியானது; அதனால்தான் குளிர்கால காலைகளில் எஞ்சின்களைச் சுழற்றுவது கடினம்.","sw.try":"முயன்று பாருங்கள்: பாகுநிலையை இரட்டிப்பாக்கி, நிலையான வேகம் பாதியாவதைப் பாருங்கள்.",
  "name":"பாகுநிலையும் ஸ்டோக்ஸ் விதியும்",
  "fsub":"η பாகுநிலையுள்ள திரவத்தில் v வேகத்தில் நகரும் r ஆரக் கோளத்தின் மீது இழுவை F = 6πηrv செயல்படுகிறது; எடை = மிதப்பு விசை + இழுவை ஆகும்போது அது நிலையான வேகத்தில் மூழ்குகிறது",
  "idea":"பாகுநிலை என்பது திரவத்தின் 'கெட்டித்தன்மை': அதன் அடுக்குகள் ஒன்றின் மீது ஒன்று நழுவுவதை எவ்வளவு எதிர்க்கின்றன என்பது. தேன் நீரை விட ஆயிரக்கணக்கான மடங்கு பாகுநிலை கொண்டது, எனவே அதில் பொருள்கள் மிக மெதுவாக மூழ்கிப் பாய்கின்றன.",
  "p.r":"கோளத்தின் ஆரம் r","p.rs":"கோளத்தின் அடர்த்தி ρₛ","p.rf":"திரவத்தின் அடர்த்தி ρ_f","p.eta":"பாகுநிலை η",
  "ex.ball":"🧪 கிளிசரினில் விழும் எஃகுக் குண்டு (ஆய்வகம்)","ex.honey":"🍯 தேனில் மூழ்கும் மணி","ex.engine":"🚗 குளிர்காலத்தில் எஞ்சின் எண்ணெய்","ex.blood":"🩸 இரத்தத்தில் படியும் சிவப்பணுக்கள்",
  "v.v":"நிலையான (முற்று) வேகம் v","v.W":"எடை W","v.B":"மிதப்பு விசை","v.D":"இழுவை F = 6πηrv","v.Re":"ரெனால்ட்ஸ் எண்","v.t10":"10 cm விழ ஆகும் நேரம்",
  "t1":"எடை {W} N ஐ மிதப்பு விசை {B} N உம் இழுவை {D} N உம் சேர்ந்து சமன் செய்கின்றன, எனவே கோளம் {v} நிலையான வேகத்தில் மூழ்குகிறது.",
  "t1r":"கோளம் திரவத்தை விட இலேசானது: மிதப்பு விசை {B} N எடை {W} N ஐ விட அதிகம், எனவே அது {v} நிலையான வேகத்தில் மேலெழுகிறது.",
  "t2":"v ∝ r² ÷ η: பாகுநிலை இரட்டிப்பானால் வேகம் பாதியாகி {v2}; ஆரம் இரட்டிப்பானால் 4 மடங்கு வேகம், {v4}.",
  "t3":"கேளுங்கள்: இங்கே ஸ்டோக்ஸ் விதி ஏன் பொருந்துகிறது? ரெனால்ட்ஸ் எண் {Re} மட்டுமே (1 க்குக் குறைவு): கோளத்தைச் சுற்றி ஓட்டம் மெதுவாகவும் சீராகவும் உள்ளது.",
  "t3b":"கவனம்: ரெனால்ட்ஸ் எண் {Re}, 1 க்கு மேல், எனவே ஓட்டம் மெதுவாகவோ சீராகவோ இல்லை. இங்கே ஸ்டோக்ஸ் விதி வேகத்தை அதிகமாகக் காட்டும்.",
  "t4.ball":"ஆய்வகத்தில் மாணவர்கள் பரப்புக்கு நன்கு கீழே 10 cm இடைவெளியுள்ள இரு குறிகளுக்கு இடையே குண்டின் நேரத்தை அளந்து, அந்த வேகத்தால் திரவத்தின் பாகுநிலையைக் காண்கிறார்கள்.",
  "t4.honey":"நீர் தேனை விட சுமார் 10 000 மடங்கு குறைந்த பாகுநிலை கொண்டது. அதனால்தான் தேன் மெதுவான நாடாவாக விழுகிறது, நீர் தெறிக்கிறது.",
  "t4.engine":"குளிர்ந்த எண்ணெய் கெட்டியானது, எனவே குளிர்கால காலையில் எஞ்சினைச் சுழற்றுவது கடினம். சுமார் 100 °C க்குச் சூடானால் (η ≈ 0.01 Pa·s) அதே குண்டு சுமார் {vh} இல் மூழ்கும்.",
  "t4.blood":"சிவப்பணுக்கள் பிளாஸ்மாவில் மெதுவாகப் படிகின்றன: ஒரு தனி அணு மணிக்குச் சுமார் {h} mm. இரத்தப் பரிசோதனையில் இந்த வீதம் மணிக்கு mm இல் அளக்கப்படுகிறது; முடிவின் பொருளை மருத்துவரே சொல்ல முடியும்.",
  "q1":"பலகையில்: {r} mm ஆரமும் {rs} kg/m³ அடர்த்தியும் உள்ள கோளம் {rf} kg/m³ அடர்த்தியும் {eta} Pa·s பாகுநிலையும் உள்ள திரவத்தில் விழுகிறது. அதன் நிலையான வேகத்தைக் காண்க. (g = 9.8 m/s²)",
  "q2":"{r} mm ஆரமுள்ள குண்டு {eta} Pa·s பாகுநிலையுள்ள எண்ணெயில் {v} m/s இல் நகர்கிறது. அதன் மீதான இழுவை விசையைக் காண்க.",
  "q3":"ஒரு கோளம் திரவத்தில் நிலையான வேகத்தில் மூழ்குகிறது. அதே பொருளாலான இன்னொரு கோளத்தின் ஆரம் {k} மடங்கு. அதன் நிலையான வேகம் எப்படி இருக்கும்?",
  "s3":"v_t = 2r²(ρₛ − ρ_f)g ÷ 9η, எனவே v_t ∝ r²","s3b":"ஆரம் × k எனில் வேகம் × k² = {k2}","a3":"{k2} மடங்கு வேகம்",
  "q4":"ஒரு குண்டு {e} Pa·s பாகுநிலையுள்ள எண்ணெயில் {v} mm/s இல் மூழ்குகிறது. குளிர்ந்தபோது பாகுநிலை {m} மடங்காகிறது. புதிய வேகத்தைக் காண்க.",
  "s4":"v ∝ 1 ÷ η: வேகம் × பழைய η ÷ புதிய η",
  "und.dia":"விட்டம் → r = {r} mm","und.T":"{T} °C இல் எண்ணெய் → η ≈ {e} Pa·s",
  "c.B":"மிதப்பு விசை","c.drag":"இழுவை","c.ok":"ஸ்டோக்ஸ் விதி பொருந்தும்","c.no":"ஸ்டோக்ஸ் விதிக்கு மிக வேகம்","c.ladder":"பாகுநிலை η (Pa·s), மடக்கை அளவுகோல்",
  "f.water":"நீர்","f.blood":"இரத்தம்","f.oil":"எஞ்சின் எண்ணெய், இளஞ்சூடு","f.glycerine":"கிளிசரின்","f.honey":"தேன்",
  "c.ex.ball":"கிளிசரினில் எஃகுக் குண்டு","c.ex.honey":"தேனில் மணி","c.ex.engine":"எஞ்சின் எண்ணெயில் குண்டு","c.ex.blood":"பிளாஸ்மாவில் சிவப்பணுக்கள்"
 },
 kn:{
   "sw.rrUm":"{n} µm (ಮೈಕ್ರೋಮೀಟರ್: mm ನ ಸಾವಿರದ ಒಂದು ಭಾಗ)","sw.intro_ball":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ, {rr} ತ್ರಿಜ್ಯದ ಉಕ್ಕಿನ ಚೆಂಡು (ಸಾಂದ್ರತೆ {rs} kg/m³: ಪ್ರತಿ ಘನ ಮೀಟರ್ ಎಷ್ಟು ಭಾರ) ಗ್ಲಿಸರಿನ್‌ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ (ಸಾಂದ್ರತೆ {rf} kg/m³, ಸ್ನಿಗ್ಧತೆ {eta} Pa·s: ಅದು ಎಷ್ಟು ದಪ್ಪ ಮತ್ತು ಅಂಟಾಗಿದೆ; ನೀರಿನದು 0.001).","sw.intro_honey":"{rr} ತ್ರಿಜ್ಯದ ಗಾಜಿನ ಮಣಿ (ಸಾಂದ್ರತೆ {rs} kg/m³: ಪ್ರತಿ ಘನ ಮೀಟರ್ ಎಷ್ಟು ಭಾರ) ಜೇನಿನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ (ಸಾಂದ್ರತೆ {rf} kg/m³, ಸ್ನಿಗ್ಧತೆ {eta} Pa·s: ಅದು ಎಷ್ಟು ದಪ್ಪ ಮತ್ತು ಅಂಟಾಗಿದೆ; ನೀರಿನದು 0.001).","sw.intro_engine":"{rr} ತ್ರಿಜ್ಯದ ಲೋಹದ ಚೆಂಡು (ಸಾಂದ್ರತೆ {rs} kg/m³: ಪ್ರತಿ ಘನ ಮೀಟರ್ ಎಷ್ಟು ಭಾರ) ತಣ್ಣನೆಯ ಎಂಜಿನ್ ಎಣ್ಣೆಯಲ್ಲಿ ಚಲಿಸುತ್ತದೆ (ಸಾಂದ್ರತೆ {rf} kg/m³, ಸ್ನಿಗ್ಧತೆ {eta} Pa·s: ಅದು ಎಷ್ಟು ದಪ್ಪ ಮತ್ತು ಅಂಟಾಗಿದೆ; ನೀರಿನದು 0.001).","sw.intro_blood":"{rr} ತ್ರಿಜ್ಯದ ಕೆಂಪು ರಕ್ತ ಕಣ (ಸಾಂದ್ರತೆ {rs} kg/m³: ಪ್ರತಿ ಘನ ಮೀಟರ್ ಎಷ್ಟು ಭಾರ) ರಕ್ತ ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ (ಸಾಂದ್ರತೆ {rf} kg/m³, ಸ್ನಿಗ್ಧತೆ {eta} Pa·s: ಅದು ಎಷ್ಟು ದಪ್ಪ ಮತ್ತು ಅಂಟಾಗಿದೆ; ನೀರಿನದು 0.001).","sw.drag":"ದಪ್ಪ ದ್ರವ ಅದರಲ್ಲಿ ಚಲಿಸುವ ಯಾವುದನ್ನೂ <b>ಹಿಂದಕ್ಕೆ ಎಳೆಯುತ್ತದೆ</b>. ಮುಳುಗುವ ಚೆಂಡು, ಎಳೆತ ಮತ್ತು ದ್ರವದ ಮೇಲ್ಮುಖ ತಳ್ಳುವಿಕೆ (<b>ಪ್ಲವನ ಬಲ</b>) ಅದರ ತೂಕವನ್ನು ಸಮತೋಲನಗೊಳಿಸುವವರೆಗೆ ವೇಗ ಹೆಚ್ಚಿಸುತ್ತದೆ; ನಂತರ ಒಂದೇ ಸ್ಥಿರ ಜವದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ.","sw.hang":"ಎರಡೂ ಸಾಂದ್ರತೆಗಳು ಸಮ, ಆದ್ದರಿಂದ ತೂಕ ಮತ್ತು ಪ್ಲವನ ಬಲ ಸಮತೋಲನದಲ್ಲಿವೆ: ಅದು ದ್ರವದಲ್ಲಿ ಹಾಗೆಯೇ <b>ಅಲುಗಾಡದೆ ತೂಗುತ್ತದೆ</b>.","sw.sinks":"ಅದು ದ್ರವಕ್ಕಿಂತ {rs} − {rf} = {d} kg/m³ ಭಾರ, ಆದ್ದರಿಂದ ಅದು <b>ಮುಳುಗುತ್ತದೆ</b>.","sw.rises":"ಅದು ದ್ರವಕ್ಕಿಂತ {rf} − {rs} = {d} kg/m³ ಹಗುರ, ಆದ್ದರಿಂದ ಅದು <b>ಮೇಲೇರುತ್ತದೆ</b>.","sw.spd":"ಸ್ಥಿರ ಜವ = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), ತ್ರಿಜ್ಯ r = {rs} m ನೊಂದಿಗೆ: <b>{v}</b>. ಎರಡು ಪಟ್ಟು ಅಗಲದ ಚೆಂಡು 4 ಪಟ್ಟು ವೇಗವಾಗಿ ಹೋಗುತ್ತದೆ.","sw.spdS":"ಸ್ಥಿರ ಜವ = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), ತ್ರಿಜ್ಯ r = {rs} m ನೊಂದಿಗೆ: <b>{v}</b>, ಆದ್ದರಿಂದ 10 cm ಗೆ {t} s ಬೇಕು. ಎರಡು ಪಟ್ಟು ಅಗಲದ ಚೆಂಡು 4 ಪಟ್ಟು ವೇಗವಾಗಿ ಹೋಗುತ್ತದೆ.","sw.spdH":"ಸ್ಥಿರ ಜವ = 2 × r × r × {d} × 9.8 ÷ (9 × {eta}), ತ್ರಿಜ್ಯ r = {rs} m ನೊಂದಿಗೆ: <b>{v}</b>, ಆದ್ದರಿಂದ 10 cm ಗೆ ಸುಮಾರು {h} ಗಂಟೆಗಳು ಬೇಕು. ಎರಡು ಪಟ್ಟು ಅಗಲದ ಚೆಂಡು 4 ಪಟ್ಟು ವೇಗವಾಗಿ ಹೋಗುತ್ತದೆ.","sw.stokesOk":"ಅದರ ಸುತ್ತಲಿನ ಹರಿವು ನಿಧಾನ ಮತ್ತು ನಯವಾಗಿದೆ, ಆದ್ದರಿಂದ ಈ ನಿಯಮ (ಸ್ಟೋಕ್ಸ್ ನಿಯಮ) ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.stokesNo":"ಆದರೆ ಅದು ನಯವಾದ ಹರಿವಿಗೆ ತುಂಬಾ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ನಿಜವಾದ ಜವ ಈ ನಿಯಮ ಹೇಳುವುದಕ್ಕಿಂತ ಕಡಿಮೆ.","sw.blood":"ರಕ್ತ ಪರೀಕ್ಷೆಗಳು ಈ ತಳ ಸೇರುವಿಕೆಯನ್ನು ಗಂಟೆಗೆ mm ನಲ್ಲಿ ಅಳೆಯುತ್ತವೆ; ಫಲಿತಾಂಶದ ಅರ್ಥವನ್ನು ವೈದ್ಯರು ಮಾತ್ರ ಹೇಳಬಲ್ಲರು.","sw.engine":"ತಣ್ಣನೆಯ ಎಣ್ಣೆ ದಪ್ಪವಾಗಿರುತ್ತದೆ; ಅದಕ್ಕೇ ಚಳಿಗಾಲದ ಬೆಳಿಗ್ಗೆ ಎಂಜಿನ್‌ಗಳನ್ನು ತಿರುಗಿಸುವುದು ಕಷ್ಟ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ನಿಗ್ಧತೆಯನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡಿ, ಸ್ಥಿರ ಜವ ಅರ್ಧವಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸ್ನಿಗ್ಧತೆ ಮತ್ತು ಸ್ಟೋಕ್ಸ್ ನಿಯಮ",
  "fsub":"η ಸ್ನಿಗ್ಧತೆಯ ದ್ರವದಲ್ಲಿ v ಜವದಲ್ಲಿ ಚಲಿಸುವ r ತ್ರಿಜ್ಯದ ಗೋಳದ ಮೇಲೆ ಎಳೆತ F = 6πηrv ವರ್ತಿಸುತ್ತದೆ; ತೂಕ = ಪ್ಲವನ ಬಲ + ಎಳೆತ ಆದಾಗ ಅದು ಸ್ಥಿರ ಜವದಲ್ಲಿ ಮುಳುಗುತ್ತದೆ",
  "idea":"ಸ್ನಿಗ್ಧತೆ ಎಂದರೆ ದ್ರವದ 'ದಪ್ಪತನ': ಅದರ ಪದರಗಳು ಒಂದರ ಮೇಲೊಂದು ಜಾರುವುದನ್ನು ಎಷ್ಟು ವಿರೋಧಿಸುತ್ತವೆ ಎಂಬುದು. ಜೇನುತುಪ್ಪ ನೀರಿಗಿಂತ ಸಾವಿರಾರು ಪಟ್ಟು ಹೆಚ್ಚು ಸ್ನಿಗ್ಧ, ಆದ್ದರಿಂದ ಅದರಲ್ಲಿ ವಸ್ತುಗಳು ತುಂಬಾ ನಿಧಾನವಾಗಿ ಮುಳುಗುತ್ತವೆ, ಹರಿಯುತ್ತವೆ.",
  "p.r":"ಗೋಳದ ತ್ರಿಜ್ಯ r","p.rs":"ಗೋಳದ ಸಾಂದ್ರತೆ ρₛ","p.rf":"ದ್ರವದ ಸಾಂದ್ರತೆ ρ_f","p.eta":"ಸ್ನಿಗ್ಧತೆ η",
  "ex.ball":"🧪 ಗ್ಲಿಸರಿನ್‌ನಲ್ಲಿ ಬೀಳುವ ಉಕ್ಕಿನ ಚೆಂಡು (ಪ್ರಯೋಗಾಲಯ)","ex.honey":"🍯 ಜೇನಿನಲ್ಲಿ ಮುಳುಗುವ ಮಣಿ","ex.engine":"🚗 ಚಳಿಗಾಲದಲ್ಲಿ ಎಂಜಿನ್ ಎಣ್ಣೆ","ex.blood":"🩸 ರಕ್ತದಲ್ಲಿ ತಳ ಸೇರುವ ಕೆಂಪು ಕಣಗಳು",
  "v.v":"ಸ್ಥಿರ (ಟರ್ಮಿನಲ್) ಜವ v","v.W":"ತೂಕ W","v.B":"ಪ್ಲವನ ಬಲ","v.D":"ಎಳೆತ F = 6πηrv","v.Re":"ರೆನಾಲ್ಡ್ಸ್ ಸಂಖ್ಯೆ","v.t10":"10 cm ಬೀಳಲು ಸಮಯ",
  "t1":"ತೂಕ {W} N ಅನ್ನು ಪ್ಲವನ ಬಲ {B} N ಮತ್ತು ಎಳೆತ {D} N ಸೇರಿ ಸಮತೋಲನಗೊಳಿಸುತ್ತವೆ, ಆದ್ದರಿಂದ ಗೋಳ {v} ಸ್ಥಿರ ಜವದಲ್ಲಿ ಮುಳುಗುತ್ತದೆ.",
  "t1r":"ಗೋಳ ದ್ರವಕ್ಕಿಂತ ಹಗುರ: ಪ್ಲವನ ಬಲ {B} N ತೂಕ {W} N ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅದು {v} ಸ್ಥಿರ ಜವದಲ್ಲಿ ಮೇಲೇರುತ್ತದೆ.",
  "t2":"v ∝ r² ÷ η: ಸ್ನಿಗ್ಧತೆ ಎರಡರಷ್ಟಾದರೆ ಜವ ಅರ್ಧವಾಗಿ {v2}; ತ್ರಿಜ್ಯ ಎರಡರಷ್ಟಾದರೆ 4 ಪಟ್ಟು ವೇಗ, {v4}.",
  "t3":"ಕೇಳಿ: ಇಲ್ಲಿ ಸ್ಟೋಕ್ಸ್ ನಿಯಮ ಏಕೆ ಅನ್ವಯಿಸುತ್ತದೆ? ರೆನಾಲ್ಡ್ಸ್ ಸಂಖ್ಯೆ ಕೇವಲ {Re} (1 ಕ್ಕಿಂತ ಕಡಿಮೆ): ಗೋಳದ ಸುತ್ತ ಹರಿವು ನಿಧಾನ ಮತ್ತು ಸರಾಗ.",
  "t3b":"ಎಚ್ಚರ: ರೆನಾಲ್ಡ್ಸ್ ಸಂಖ್ಯೆ {Re}, 1 ಕ್ಕಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಹರಿವು ನಿಧಾನ, ಸರಾಗವಲ್ಲ. ಇಲ್ಲಿ ಸ್ಟೋಕ್ಸ್ ನಿಯಮ ಜವವನ್ನು ಹೆಚ್ಚಾಗಿ ತೋರಿಸುತ್ತದೆ.",
  "t4.ball":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳು ಮೇಲ್ಮೈಯಿಂದ ಸಾಕಷ್ಟು ಕೆಳಗೆ 10 cm ಅಂತರದ ಎರಡು ಗುರುತುಗಳ ನಡುವೆ ಚೆಂಡಿನ ಸಮಯ ಅಳೆದು, ಆ ಜವದಿಂದ ದ್ರವದ ಸ್ನಿಗ್ಧತೆ ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "t4.honey":"ನೀರು ಜೇನಿಗಿಂತ ಸುಮಾರು 10 000 ಪಟ್ಟು ಕಡಿಮೆ ಸ್ನಿಗ್ಧ. ಅದಕ್ಕೇ ಜೇನು ನಿಧಾನದ ಪಟ್ಟಿಯಂತೆ ಬೀಳುತ್ತದೆ, ನೀರು ಚಿಮ್ಮುತ್ತದೆ.",
  "t4.engine":"ತಣ್ಣನೆಯ ಎಣ್ಣೆ ದಪ್ಪ, ಆದ್ದರಿಂದ ಚಳಿಗಾಲದ ಬೆಳಿಗ್ಗೆ ಎಂಜಿನ್ ತಿರುಗಿಸುವುದು ಕಷ್ಟ. ಸುಮಾರು 100 °C ಗೆ ಬಿಸಿಯಾದರೆ (η ≈ 0.01 Pa·s) ಅದೇ ಚೆಂಡು ಸುಮಾರು {vh} ನಲ್ಲಿ ಮುಳುಗುತ್ತದೆ.",
  "t4.blood":"ಕೆಂಪು ರಕ್ತ ಕಣಗಳು ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ ನಿಧಾನವಾಗಿ ತಳ ಸೇರುತ್ತವೆ: ಒಂದೇ ಕಣ ಗಂಟೆಗೆ ಸುಮಾರು {h} mm. ರಕ್ತ ಪರೀಕ್ಷೆಯಲ್ಲಿ ಈ ದರವನ್ನು ಗಂಟೆಗೆ mm ನಲ್ಲಿ ಅಳೆಯುತ್ತಾರೆ; ಫಲಿತಾಂಶದ ಅರ್ಥವನ್ನು ವೈದ್ಯರೇ ಹೇಳಬಲ್ಲರು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {r} mm ತ್ರಿಜ್ಯ ಮತ್ತು {rs} kg/m³ ಸಾಂದ್ರತೆಯ ಗೋಳ {rf} kg/m³ ಸಾಂದ್ರತೆ ಮತ್ತು {eta} Pa·s ಸ್ನಿಗ್ಧತೆಯ ದ್ರವದಲ್ಲಿ ಬೀಳುತ್ತದೆ. ಅದರ ಸ್ಥಿರ ಜವ ಕಂಡುಹಿಡಿಯಿರಿ. (g = 9.8 m/s²)",
  "q2":"{r} mm ತ್ರಿಜ್ಯದ ಚೆಂಡು {eta} Pa·s ಸ್ನಿಗ್ಧತೆಯ ಎಣ್ಣೆಯಲ್ಲಿ {v} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಅದರ ಮೇಲಿನ ಎಳೆತ ಬಲ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಗೋಳ ದ್ರವದಲ್ಲಿ ಸ್ಥಿರ ಜವದಲ್ಲಿ ಮುಳುಗುತ್ತದೆ. ಅದೇ ವಸ್ತುವಿನ ಇನ್ನೊಂದು ಗೋಳದ ತ್ರಿಜ್ಯ {k} ಪಟ್ಟು. ಅದರ ಸ್ಥಿರ ಜವ ಹೇಗಿರುತ್ತದೆ?",
  "s3":"v_t = 2r²(ρₛ − ρ_f)g ÷ 9η, ಆದ್ದರಿಂದ v_t ∝ r²","s3b":"ತ್ರಿಜ್ಯ × k ಆದರೆ ಜವ × k² = {k2}","a3":"{k2} ಪಟ್ಟು ವೇಗ",
  "q4":"ಒಂದು ಚೆಂಡು {e} Pa·s ಸ್ನಿಗ್ಧತೆಯ ಎಣ್ಣೆಯಲ್ಲಿ {v} mm/s ನಲ್ಲಿ ಮುಳುಗುತ್ತದೆ. ತಣ್ಣಗಾದಾಗ ಸ್ನಿಗ್ಧತೆ {m} ಪಟ್ಟು ಆಗುತ್ತದೆ. ಹೊಸ ಜವ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4":"v ∝ 1 ÷ η: ಜವ × ಹಳೆಯ η ÷ ಹೊಸ η",
  "und.dia":"ವ್ಯಾಸ → r = {r} mm","und.T":"{T} °C ನಲ್ಲಿ ಎಣ್ಣೆ → η ≈ {e} Pa·s",
  "c.B":"ಪ್ಲವನ ಬಲ","c.drag":"ಎಳೆತ","c.ok":"ಸ್ಟೋಕ್ಸ್ ನಿಯಮ ಅನ್ವಯ","c.no":"ಸ್ಟೋಕ್ಸ್ ನಿಯಮಕ್ಕೆ ತುಂಬಾ ವೇಗ","c.ladder":"ಸ್ನಿಗ್ಧತೆ η (Pa·s), ಲಾಗರಿದಮ್ ಮಾಪಕ",
  "f.water":"ನೀರು","f.blood":"ರಕ್ತ","f.oil":"ಎಂಜಿನ್ ಎಣ್ಣೆ, ಉಗುರುಬೆಚ್ಚಗೆ","f.glycerine":"ಗ್ಲಿಸರಿನ್","f.honey":"ಜೇನುತುಪ್ಪ",
  "c.ex.ball":"ಗ್ಲಿಸರಿನ್‌ನಲ್ಲಿ ಉಕ್ಕಿನ ಚೆಂಡು","c.ex.honey":"ಜೇನಿನಲ್ಲಿ ಮಣಿ","c.ex.engine":"ಎಂಜಿನ್ ಎಣ್ಣೆಯಲ್ಲಿ ಚೆಂಡು","c.ex.blood":"ಪ್ಲಾಸ್ಮಾದಲ್ಲಿ ಕೆಂಪು ಕಣಗಳು"
 }
},
// vb = words that win this topic over Terminal Velocity, Blood and Pressure
kw:{
  en:{law:["viscosity","viscous","stokes","6πηrv","6 pi eta","pa·s","pa s","poise","thick liquid"],
    ex:{ball:["glycerin","steel ball","ball bearing","falling ball"],honey:["honey","syrup","bead"],engine:["engine oil","motor oil","winter","cold oil"],blood:["esr","sedimentation","red cells settl","red blood cells settl","plasma"]},
    param:{r:["radius"],rs:["sphere"],rf:["liquid"],eta:["viscosity"]},
    vb:["viscosity","viscous","stokes","glycerin","through honey","pouring honey","engine oil","motor oil","esr","sedimentation","settling","syrup","6πηrv"]},
  es:{law:["viscosidad","viscoso","stokes","líquido espeso"],
    ex:{ball:["glicerina","bola de acero","balín"],honey:["miel","jarabe","cuenta"],engine:["aceite de motor","invierno","aceite frío"],blood:["sedimentación","glóbulos rojos","plasma"]},
    param:{r:["radio"],rs:["esfera"],rf:["líquido"],eta:["viscosidad"]},
    vb:["viscosidad","viscoso","stokes","glicerina","aceite de motor","sedimentación","sedimentan"]},
  hi:{law:["श्यानता","श्यान","स्टोक्स","गाढ़ा द्रव"],
    ex:{ball:["ग्लिसरीन","स्टील की गेंद"],honey:["शहद","चाशनी","मनका"],engine:["इंजन का तेल","इंजन तेल","सर्दी"],blood:["लाल रक्त कोशिकाएँ बैठ","रक्त कोशिकाओं का बैठना","प्लाज़्मा","अवसादन"]},
    param:{r:["त्रिज्या"],rs:["गोले"],rf:["द्रव"],eta:["श्यानता"]},
    vb:["श्यानता","श्यान","स्टोक्स","ग्लिसरीन","इंजन का तेल","इंजन तेल","अवसादन"]},
  te:{law:["స్నిగ్ధత","స్టోక్స్","చిక్కని ద్రవ"],
    ex:{ball:["గ్లిసరిన్","ఉక్కు బంతి"],honey:["తేనె","పాకం","పూస"],engine:["ఇంజిన్ ఆయిల్","చలికాల"],blood:["ఎర్ర కణాలు","అడుగుకు చేరు","ప్లాస్మా"]},
    param:{r:["వ్యాసార్థం"],rs:["గోళ"],rf:["ద్రవ"],eta:["స్నిగ్ధత"]},
    vb:["స్నిగ్ధత","స్టోక్స్","గ్లిసరిన్","ఇంజిన్ ఆయిల్","అడుగుకు చేరు"]},
  ta:{law:["பாகுநிலை","பாகியல்","ஸ்டோக்ஸ்","கெட்டியான திரவ"],
    ex:{ball:["கிளிசரின்","எஃகுக் குண்டு"],honey:["தேன்","பாகு","மணி"],engine:["எஞ்சின் எண்ணெய்","குளிர்கால"],blood:["சிவப்பணு","படியும்","பிளாஸ்மா"]},
    param:{r:["ஆரம்"],rs:["கோள"],rf:["திரவ"],eta:["பாகுநிலை"]},
    vb:["பாகுநிலை","பாகியல்","ஸ்டோக்ஸ்","கிளிசரின்","எஞ்சின் எண்ணெய்","படியும்"]},
  kn:{law:["ಸ್ನಿಗ್ಧತೆ","ಸ್ಟೋಕ್ಸ್","ದಪ್ಪ ದ್ರವ"],
    ex:{ball:["ಗ್ಲಿಸರಿನ್","ಉಕ್ಕಿನ ಚೆಂಡು"],honey:["ಜೇನು","ಪಾಕ","ಮಣಿ"],engine:["ಎಂಜಿನ್ ಎಣ್ಣೆ","ಎಂಜಿನ್ ಆಯಿಲ್","ಚಳಿಗಾಲ"],blood:["ಕೆಂಪು ಕಣ","ತಳ ಸೇರು","ಪ್ಲಾಸ್ಮಾ"]},
    param:{r:["ತ್ರಿಜ್ಯ"],rs:["ಗೋಳ"],rf:["ದ್ರವ"],eta:["ಸ್ನಿಗ್ಧತೆ"]},
    vb:["ಸ್ನಿಗ್ಧತೆ","ಸ್ಟೋಕ್ಸ್","ಗ್ಲಿಸರಿನ್","ಎಂಜಿನ್ ಎಣ್ಣೆ","ತಳ ಸೇರು"]}
}
});
})(window.TB);
