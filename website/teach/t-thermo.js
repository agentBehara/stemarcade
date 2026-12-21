// Heat Engines & First Law of Thermodynamics (ΔU = Q − W, efficiency) — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='thermo', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// the same two sliders read differently for an engine, a fridge (an engine run backwards) and a sealed cooker
const KIND={car:'engine',loco:'engine',fridge:'fridge',cooker:'cooker',piston:'engine',pump:'engine'}, kindOf=ex=>KIND[ex&&ex.id]||'engine';
// process: as the example (Q and W) · isothermal (ΔU = 0, Q = W) · adiabatic (Q = 0, ΔU = −W; the pump compresses, so ΔU = +W)
const PR=['Q, W','ΔT = 0','Q = 0'], pri=v=>Math.max(0,PR.indexOf(v));
const EN_RE=/(\d+(?:\.\d+)?)\s*(mj|kj|j|किलोजूल|जूल|కిలోజౌల్|జౌల్|கிலோஜூல்|ஜூல்|ಕಿಲೋಜೂಲ್|ಜೂಲ್)(?![a-z/])/g;
const WORK=/work|trabajo|कार्य|काम|పని|வேலை|ಕೆಲಸ|ಕಾರ್ಯ/, HEAT=/heat|calor|ऊष्मा|उष्मा|ఉష్ణ|வெப்ப|ಉಷ್ಣ|ಶಾಖ/;
// gas particles bouncing in a box; faster when hotter
function gas(c,x,y,w,h,n,sp,t,col){ c.fillStyle=col; for(let i=0;i<n;i++){ const tri=u=>{ u=((u%2)+2)%2; return u<1?u:2-u; };
  const px=x+6+(w-12)*tri(i*0.37+t*sp*(0.6+(i%5)*0.13)), py=y+6+(h-12)*tri(i*0.61+t*sp*(0.5+(i%3)*0.21)); c.beginPath(); c.arc(px,py,4,0,7); c.fill(); } }
TB.topic({
id:ID, subj:'phy', ord:8.65, short:"ΔU = Q − W",
hint:[],
route:[{re:'^(?=[\\s\\S]*(\\d\\s*k?j(?![a-z/])|जूल|జౌల్|ஜூல்|ಜೂಲ್))(?=[\\s\\S]*(engine|fridge|refrigerat|cooker|locomotiv|motor|nevera|frigor|olla|इंजन|फ्रिज|रेफ्रिजरेटर|कुकर|ఇంజిన్|ఇంజన్|ఫ్రిజ్|రిఫ్రిజిరేటర్|కుక్కర్|எஞ்சின்|இயந்திர|குளிர்சாதன|குளிர்பதன|ஃபிரிட்ஜ்|குக்கர்|ಎಂಜಿನ್|ಇಂಜಿನ್|ಯಂತ್ರ|ಫ್ರಿಜ್|ರೆಫ್ರಿಜರೇಟರ್|ಕುಕ್ಕರ್))', s:10},{kw:'hb', s:10},
  {re:'isothermal|adiabat|isot[eé]rmic|adiab[aá]tic|समतापी (प्रसार|प्रक्रम|संपीडन|परिवर्तन)|रुद्धोष्म|సమోష్ణోగ్రత|స్థిరోష్ణ|சம வெப்பநிலை|வெப்பம் மாறா|ಸಮೋಷ್ಣೀಯ|ಸ್ಥಿರೋಷ್ಣ|zeroth law|carnot|कार्नो|కార్నో|கார்னோ|ಕಾರ್ನೋ', s:20}],   // energy in kJ + an engine/fridge/cooker beats Efficiency's "efficiency" and Latent Heat's "pressure cooker"
formula:'ΔU = Q − W · η = W ÷ Q',
params:{ Q:{l:'p.Q',u:'kJ',min:0.1,max:5000,step:0.1}, W:{l:'p.W',u:'kJ',min:0.1,max:5000,step:0.1}, pr:{l:'p.pr',choice:PR} },
examples:[
  {id:'car',set:{Q:100,W:25,pr:PR[0]}},
  {id:'loco',set:{Q:1000,W:80,pr:PR[0]}},
  {id:'fridge',set:{Q:300,W:100,pr:PR[0]}},
  {id:'cooker',set:{Q:500,W:20,pr:PR[0]}},
  {id:'piston',set:{Q:30,W:30,pr:PR[1]}},
  {id:'pump',set:{Q:1,W:2,pr:PR[2]}}
],
calc(p){ return {dU:p.Q-p.W,Qo:p.Q-p.W,eta:100*p.W/p.Q,Qh:p.Q+p.W,cop:p.Q/p.W,bad:p.W>p.Q,pr:pri(p.pr)}; },
vals(p,r,ex){ const k=kindOf(ex);
  if(r.pr===1) return [[tx('v.W'),fmt(p.W)+' kJ'],['Q = W',fmt(p.W)+' kJ'],['ΔU','0 kJ'],[tx('v.law'),'P V = '+tx('c.const')]];
  if(r.pr===2) return [[tx('v.W'),(ex.id==='pump'?'−':'')+fmt(p.W)+' kJ'],['Q','0 kJ'],['ΔU',(ex.id==='pump'?'+':'−')+fmt(p.W)+' kJ'],[tx('v.law'),'P V^γ = '+tx('c.const')]];
  if(k==='fridge') return [[tx('v.Qf'),fmt(p.Q)+' kJ'],[tx('v.Wf'),fmt(p.W)+' kJ'],[tx('v.Qh'),fmt(r.Qh)+' kJ'],[tx('v.cop'),fmt(r.cop)]];
  if(k==='cooker') return [[tx('v.Qc'),fmt(p.Q)+' kJ'],[tx('v.Wc'),fmt(p.W)+' kJ'],[tx('v.dU'),fmt(r.dU)+' kJ']];
  return [[tx('v.Qe'),fmt(p.Q)+' kJ'],[tx('v.We'),fmt(p.W)+' kJ'],[tx('v.Qo'),r.bad?'—':fmt(r.Qo)+' kJ'],[tx('v.eta'),r.bad?'—':fmt(r.eta)+' %'],[tx('v.ok'),r.bad?tx('v.no'):tx('v.yes')]]; },
simple(p,r,ex){ const k=kindOf(ex), id=ex.id, out=[], Q=fmt(p.Q), W=fmt(p.W), kj='kJ (kilojoules: thousands of joules of energy)';
  const name={car:'A car engine',loco:'A steam locomotive',piston:'A gas engine',pump:'A gas engine'}[id]||'An engine';
  if(r.pr===1) out.push(`Gas in a cylinder sits in a water bath, so its temperature stays the same while it expands and does W = ${W} ${kj} of work pushing the piston.`);
  else if(r.pr===2) out.push(id==='pump'?`Pushing a bicycle pump quickly does W = ${W} ${kj} of work on the air inside, too fast for heat to escape.`:`Gas inside insulated walls expands quickly and does W = ${W} ${kj} of work, with no heat in or out.`);
  else if(k==='fridge') out.push(`A fridge uses W = ${W} ${kj} of electrical work to move Q = ${Q} kJ of heat out of the food space.`);
  else if(k==='cooker') out.push(`A pressure cooker gets Q = ${Q} ${kj} of heat from the stove, and its steam does W = ${W} kJ of work pushing out through the whistle.`);
  else out.push(`${name} takes in Q = ${Q} ${kj} of heat from its fuel and does W = ${W} kJ of useful work.`);
  out.push(`Energy is never made or destroyed. Heat put in (Q) either raises the gas's <b>stored energy</b> (ΔU: how hard its molecules jiggle) or leaves as <b>work</b> (W: pushing something). Stored = heat in − work out.`);
  if(r.pr===1){ out.push(`The temperature stays fixed, so the stored energy does not change: ΔU = 0. So heat in must equal work out: Q = <b>${W} kJ</b> flows in from the bath.`);
    out.push(`Try it: switch the process to "Q = 0" and watch the walls become insulated.`); }
  else if(r.pr===2){ out.push(id==='pump'?`No heat flows (Q = 0), so all the work goes into stored energy: ΔU = <b>+${W} kJ</b>. That is why the pump gets warm.`:`No heat flows (Q = 0), so the work comes out of the stored energy: ΔU = <b>−${W} kJ</b>, and the gas cools down.`);
    out.push(`Try it: switch the process to "ΔT = 0" and watch the insulated walls become a water bath.`); }
  else if(k==='fridge'){ out.push(`It gives out ${Q} + ${W} = <b>${fmt(r.Qh)} kJ</b> at the back, which is why the coils there feel warm. Each 1 kJ of work moves ${fmt(r.cop)} kJ of heat out.`);
    out.push(`Try it: raise the work W and watch the heat given out at the back grow.`); }
  else if(k==='cooker'){ out.push(`Stored energy changes by ${Q} − ${W} = <b>${fmt(r.dU).replace('-','−')} kJ</b>`+(r.dU<0?`: it falls, so the cooker cools down.`:`: the water, steam and food heat up.`)+` Never open a pressure cooker while it is under pressure.`);
    out.push(`Try it: raise the work W and watch the stored energy ΔU shrink.`); }
  else if(r.bad){ out.push(`W = ${W} kJ is more than Q = ${Q} kJ: <b>impossible</b>. An engine cannot give out more energy than it takes in.`);
    out.push(`Try it: lower W below Q and watch "impossible: W > Q" disappear.`); }
  else { out.push(`Waste heat = ${Q} − ${W} = ${fmt(r.Qo)} kJ. Efficiency (useful share) = ${W} ÷ ${Q} = <b>${fmt(r.eta)}%</b>.`
      +(Math.abs(p.W-p.Q)<1e-9?` 100% is just a what-if: every real engine must let some heat out.`:id==='car'?` Petrol engines manage about 25–35%.`:id==='loco'?` Most heat escapes with the smoke and used steam.`:` No heat engine reaches 100%.`));
    out.push(`Try it: raise W above Q and watch "impossible: W > Q" appear.`); }
  return out; },
talk(p,r,ex){ const k=kindOf(ex), n={Q:fmt(p.Q),W:fmt(p.W),Qo:fmt(r.Qo),eta:fmt(r.eta),Qh:fmt(r.Qh),cop:fmt(r.cop),dU:fmt(r.dU)};
  const a=k==='fridge'?[tx('t1f',n),tx('t2f')]:k==='cooker'?[tx('t1c',n),tx('t2c')]:[r.bad?tx('t1x',n):tx('t1e',n),tx('t2e')];
  if(r.pr===1) return [tx('i1',n),tx('i2'),tx('i3'),tx('t5'),tx('t9')];
  if(r.pr===2) return [tx(ex.id==='pump'?'d1c':'d1',n),tx('d2'),tx('d3'),tx('t6'),tx('t9')];
  return [a[0],a[1],tx('t3'),tx('t4.'+(ex.id==='piston'||ex.id==='pump'?'car':ex.id),n),tx('t5'),tx('t6'),tx('t9')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const done=t>=999, k=kindOf(ex), ink=THEME.ink, tt=done?2.4:t, HOT='#ef5350';
  if(r.pr){ // a gas cylinder (water bath = isothermal, insulated = adiabatic) and its P–V path
    const iso=r.pr===1, cmp=ex.id==='pump', u=done?1:clamp((t%(iso?8:4))/(iso?6:2.5),0,1), s=cmp?1-u:u, cx=270, top=120, bot=440;
    if(iso){ c.fillStyle='rgba(66,165,245,0.35)'; rr(c,120,200,300,300,16); c.fill(); label(c,tx('c.bath'),270,520,THEME.vel,14); }
    else if(r.pr===2){ c.fillStyle='#8d6e63'; for(let y=top;y<bot;y+=14){ c.fillRect(176,y,14,8); c.fillRect(350,y,14,8); } label(c,tx('c.insul'),270,520,THEME.fric,14); }
    c.fillStyle='#90a4ae'; c.fillRect(190,top,12,bot-top); c.fillRect(338,top,12,bot-top); c.fillRect(190,bot,160,12);
    const py=bot-110-170*s, hotc=r.pr===2?(cmp?0.25+0.4*u:0.35*(1-u)):(r.pr===1?0.2:0.3);
    c.fillStyle=`rgba(255,112,67,${hotc.toFixed(2)})`; c.fillRect(202,py+24,136,bot-py-24); gas(c,202,py+24,136,bot-py-24,14,r.pr===2&&cmp?0.4+0.8*u:0.7,tt,'rgba(255,255,255,0.85)');
    c.fillStyle='#546e7a'; c.fillRect(202,py,136,24); c.fillRect(262,py-60,16,60);
    if(cmp) arrow(c,270,py-110,270,py-64,THEME.force,null,5); else arrow(c,300,py-10,300,py-80,THEME.vel,null,4);
    if(iso) for(let i=0;i<3;i++) arrow(c,140,300+i*50,196,300+i*50,HOT,null,3);
    label(c,'W = '+fmt(p.W)+' kJ',cx+120,Math.max(py-40,60),THEME.vel,14,'left');
    // P–V graph: path from V₁ to 2V₁ (isotherm PV = const, adiabat PV^1.4 = const), area = W
    const gx=620, gy=460, gw=290, gh=280, X=v=>gx+gw*(v-0.6)/1.8, Y=P=>gy-gh*P/1.15, gam=iso?1:1.4, P=v=>Math.pow(1/v,gam);
    c.fillStyle=THEME.panel; rr(c,gx-36,gy-gh-40,gw+60,gh+80,12); c.fill();
    c.strokeStyle=ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-14); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.muted; c.setLineDash([5,5]); c.beginPath(); for(let i=0;i<=40;i++){ const v=1+i/40, y=Y(Math.pow(1/v,iso?1.4:1)); i?c.lineTo(X(v),y):c.moveTo(X(v),y); } c.stroke(); c.setLineDash([]);
    const vs=1+s, a0=cmp?vs:1, a1=cmp?2:vs; c.fillStyle='rgba(255,202,40,0.35)'; c.beginPath(); c.moveTo(X(a0),gy); for(let i=0;i<=40;i++){ const v=a0+(a1-a0)*i/40; c.lineTo(X(v),Y(P(v))); } c.lineTo(X(a1),gy); c.closePath(); c.fill();
    c.strokeStyle=iso?THEME.vel:THEME.fric; c.lineWidth=4; c.beginPath(); for(let i=0;i<=40;i++){ const v=1+i/40; i?c.lineTo(X(v),Y(P(v))):c.moveTo(X(v),Y(P(v))); } c.stroke();
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(vs),Y(P(vs)),7,0,7); c.fill();
    c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('P',gx-16,gy-gh-14); c.fillText('V',gx+gw+12,gy);
    label(c,iso?'P V = '+tx('c.const'):'P V^γ = '+tx('c.const'),gx+gw/2+20,gy-gh-14,iso?THEME.vel:THEME.fric,14); label(c,'W',X(1.45),gy-26,THEME.gold,15);
    readout(c,iso?['ΔU = 0 → Q = W','Q = W = '+fmt(p.W)+' kJ']:[cmp?'Q = 0 → ΔU = +W':'Q = 0 → ΔU = −W','ΔU = '+(cmp?'+':'−')+fmt(p.W)+' kJ'],W-340,12);
    return; }
  const hot=clamp(0.5+Math.max(0,r.dU)/Math.max(p.Q,1)*0.8,0.5,1.4);
  if(ex.id==='loco'){
    c.fillStyle='#5d4037'; c.fillRect(0,420,560,14); c.fillStyle='#8d6e63'; for(let x=0;x<560;x+=40) c.fillRect(x,434,24,8);
    c.fillStyle='#263238'; rr(c,110,220,300,110,40); c.fill(); c.fillRect(380,150,130,180); c.fillStyle='#90caf9'; c.fillRect(410,175,70,50); c.fillStyle='#263238'; c.fillRect(150,160,36,64);
    for(let i=0;i<4;i++){ const ph=((tt*0.6+i/4)%1), y=150-ph*130; c.fillStyle=`rgba(200,200,200,${0.7*(1-ph)})`; c.beginPath(); c.arc(168+ph*30,y,14+ph*26,0,7); c.fill(); }
    const th=tt*3; [170,290,410].forEach(x=>{ c.fillStyle='#b71c1c'; c.beginPath(); c.arc(x,380,40,0,7); c.fill(); c.strokeStyle='#ffcdd2'; c.lineWidth=3; for(let s=0;s<4;s++){ const a=th+s*Math.PI/4; c.beginPath(); c.moveTo(x-34*Math.cos(a),380-34*Math.sin(a)); c.lineTo(x+34*Math.cos(a),380+34*Math.sin(a)); c.stroke(); } });
    const px=110+30*Math.cos(th); c.fillStyle='#546e7a'; c.fillRect(40,330,90,34); c.fillStyle='#cfd8dc'; c.fillRect(px-20+30,334,12,26); c.strokeStyle='#cfd8dc'; c.lineWidth=5; c.beginPath(); c.moveTo(px+20,347); c.lineTo(170+25*Math.cos(th),380+25*Math.sin(th)); c.stroke();
    c.fillStyle='#ff7043'; c.fillRect(420,300,60,24);
    arrow(c,450,470,450,330,HOT); label(c,'Q = '+fmt(p.Q)+' kJ',460,490,HOT,14,'left');
    arrow(c,300,470,200,470,THEME.vel); label(c,'W = '+fmt(p.W)+' kJ',250,505,THEME.vel,14);
    arrow(c,190,120,230,40,THEME.fric); label(c,tx('c.waste'),240,40,THEME.fric,13,'left');
  } else if(k==='fridge'){
    c.fillStyle='#bcaaa4'; c.fillRect(0,470,560,70);
    c.fillStyle='#eceff1'; rr(c,150,80,220,390,14); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=2; c.stroke(); c.beginPath(); c.moveTo(150,190); c.lineTo(370,190); c.stroke();
    c.fillStyle='#e3f2fd'; c.fillRect(166,206,188,250); c.fillStyle='#b0bec5'; c.fillRect(166,300,188,4); c.fillRect(166,380,188,4);
    [['#e53935',200,288],['#fb8c00',250,286],['#43a047',300,366],['#fdd835',220,440]].forEach(([col,x,y])=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y-12,12,0,7); c.fill(); });
    c.strokeStyle='#37474f'; c.lineWidth=3; c.beginPath(); for(let i=0;i<=14;i++) c.lineTo(i%2?395:415,110+i*24); c.stroke();
    const f=done?0.6:(tt*0.5)%1; c.fillStyle='#42a5f5'; for(let i=0;i<3;i++){ const u=(f+i/3)%1; c.beginPath(); c.arc(260+u*140,260+i*60,6,0,7); c.fill(); }
    arrow(c,250,250,390,250,'#42a5f5'); label(c,'Q = '+fmt(p.Q)+' kJ',270,226,'#42a5f5',14);
    c.strokeStyle='#212121'; c.lineWidth=3; c.beginPath(); c.moveTo(360,470); c.quadraticCurveTo(470,520,520,470); c.stroke(); c.fillStyle='#616161'; c.fillRect(512,440,24,34);
    arrow(c,520,420,425,380,THEME.vel); label(c,'⚡ W = '+fmt(p.W)+' kJ',470,400,THEME.vel,14);
    for(let i=0;i<3;i++){ const y=140+i*70, o=done?0:Math.sin(tt*4+i)*6; arrow(c,425,y,515,y-20+o,THEME.fric); } label(c,'Q + W = '+fmt(r.Qh)+' kJ',470,105,THEME.fric,14);
  } else if(k==='cooker'){
    c.fillStyle='#78909c'; c.fillRect(110,440,340,40); c.fillStyle='#455a64'; c.fillRect(110,480,340,60);
    for(let i=0;i<7;i++){ const fl=done?1:0.7+0.3*Math.sin(tt*9+i*2); c.fillStyle=i%2?'#ffb300':'#ff7043'; c.beginPath(); c.moveTo(170+i*36,440); c.lineTo(188+i*36,440-30*fl); c.lineTo(206+i*36,440); c.closePath(); c.fill(); }
    c.fillStyle='#b0bec5'; rr(c,160,270,240,160,18); c.fill(); c.fillStyle='#90a4ae'; c.fillRect(150,252,260,22); c.fillStyle='#37474f'; c.fillRect(400,256,110,14);
    c.fillStyle=`rgba(255,112,67,${0.25*hot})`; c.fillRect(176,290,208,124); gas(c,176,290,208,124,16,0.6*hot,tt,'rgba(255,255,255,0.85)');
    const lift=done?6:Math.max(0,Math.sin(tt*2.2))*10; c.fillStyle='#263238'; c.fillRect(270,232-lift,20,22);
    if(lift>4){ c.fillStyle='rgba(236,239,241,0.8)'; for(let i=0;i<3;i++){ c.beginPath(); c.arc(280+i*10,200-lift-i*22,10+i*6,0,7); c.fill(); } }
    arrow(c,120,470,175,400,HOT); label(c,'Q = '+fmt(p.Q)+' kJ',110,500,HOT,14,'left');
    arrow(c,320,240,320,150,THEME.vel); label(c,'W = '+fmt(p.W)+' kJ',335,170,THEME.vel,14,'left');
    label(c,'ΔU = '+fmt(r.dU)+' kJ',280,352,THEME.gold,16);
  } else {
    // car engine: one cylinder, piston on a crank
    const th=done?Math.PI:tt*2*Math.PI/1.6, pin=[260+40*Math.sin(th),450-40*Math.cos(th)], py=pin[1]-180;
    c.fillStyle='#90a4ae'; c.fillRect(186,90,16,330); c.fillRect(318,90,16,330); c.fillRect(186,80,148,16);
    c.fillStyle='#fdd835'; c.fillRect(252,64,16,18);
    c.fillStyle=`rgba(255,112,67,${0.3*hot})`; c.fillRect(202,96,116,py-96); gas(c,202,96,116,Math.max(20,py-96),14,0.7,tt,'rgba(255,255,255,0.85)');
    if(!done&&Math.cos(th)>0.85){ c.fillStyle='rgba(255,213,79,0.85)'; c.beginPath(); c.arc(260,110,26,0,7); c.fill(); }
    c.fillStyle='#546e7a'; c.fillRect(204,py,112,30); c.strokeStyle='#cfd8dc'; c.lineWidth=8; c.beginPath(); c.moveTo(260,py+30); c.lineTo(pin[0],pin[1]); c.stroke();
    c.strokeStyle='#37474f'; c.lineWidth=6; c.beginPath(); c.arc(260,450,40,0,7); c.stroke(); c.fillStyle='#ffca28'; c.beginPath(); c.arc(pin[0],pin[1],7,0,7); c.fill();
    c.fillStyle='#78909c'; c.fillRect(334,110,90,18);
    arrow(c,110,60,240,90,HOT); label(c,'Q = '+fmt(p.Q)+' kJ',30,40,HOT,14,'left');
    arrow(c,310,450,440,450,THEME.vel); label(c,'W = '+fmt(p.W)+' kJ',420,485,THEME.vel,14);
    arrow(c,424,119,500,80,THEME.fric); label(c,tx('c.waste'),470,55,THEME.fric,13);
  }
  if(k==='engine'&&r.bad) label(c,'⚠ '+tx('c.imp'),280,520,THEME.fric,16);
  // energy bars: in, out as work, out as heat (or ΔU)
  const rows=k==='fridge'?[[tx('c.Q'),p.Q,'#42a5f5'],[tx('c.W'),p.W,THEME.vel],[tx('c.out'),r.Qh,THEME.fric]]
    :k==='cooker'?[[tx('c.Q'),p.Q,HOT],[tx('c.W'),p.W,THEME.vel],['ΔU',r.dU,THEME.gold]]
    :[[tx('c.Q'),p.Q,HOT],[tx('c.W'),p.W,THEME.vel],[tx('c.out'),r.bad?0:r.Qo,THEME.fric]];
  const vmax=Math.max(...rows.map(x=>Math.abs(x[1])),1e-9), gx=612, gw=310, g=done?1:clamp((t%6)/2,0,1);
  c.fillStyle=THEME.panel; rr(c,gx-20,150,gw+40,330,12); c.fill();
  rows.forEach(([n,v,col],i)=>{ const y=190+i*96; label(c,n+' = '+fmt(v)+' kJ',gx,y,col,14,'left');
    c.fillStyle=THEME.grid; c.fillRect(gx,y+18,gw,30); c.fillStyle=col; c.fillRect(gx,y+18,gw*clamp(Math.abs(v)/vmax,0,1)*g,30); });
  readout(c,k==='fridge'?['Q + W = '+fmt(r.Qh)+' kJ',tx('c.cop',{c:fmt(r.cop)})]:k==='cooker'?['ΔU = Q − W','ΔU = '+fmt(p.Q)+' − '+fmt(p.W)+' = '+fmt(r.dU)+' kJ']
    :['ΔU = Q − W · '+tx('c.cycle'),'Q − W = '+(r.bad?'—':fmt(r.Qo)+' kJ'),'η = W ÷ Q = '+(r.bad?'—':fmt(r.eta)+' %')],W-340,12);
},
problems(p,r,ex){
  const k=kindOf(ex); let cur;
  if(k==='fridge') cur={from:true,q:tx('q1f',{Q:fmt(p.Q),W:fmt(p.W)}),steps:[`Q + W = ${fmt(p.Q)} + ${fmt(p.W)} = ${fmt(r.Qh)} kJ`,`Q ÷ W = ${fmt(p.Q)} ÷ ${fmt(p.W)} = ${fmt(r.cop)}`],ans:`${fmt(r.Qh)} kJ · ${tx('a.cop',{c:fmt(r.cop)})}`};
  else if(k==='cooker') cur={from:true,q:tx('q1c',{Q:fmt(p.Q),W:fmt(p.W)}),steps:['ΔU = Q − W',`ΔU = ${fmt(p.Q)} − ${fmt(p.W)}`],ans:`ΔU = ${fmt(r.dU)} kJ`};
  else cur={from:true,q:tx('q1e',{Q:fmt(p.Q),W:fmt(p.W)}),steps:[`Q₂ = Q − W = ${fmt(p.Q)} − ${fmt(p.W)} = ${fmt(r.Qo)} kJ`,`η = W ÷ Q × 100 = ${fmt(p.W)} ÷ ${fmt(p.Q)} × 100`],ans:r.bad?tx('v.no'):`Q₂ = ${fmt(r.Qo)} kJ · η = ${fmt(r.eta)} %`};
  const Q2=pick([50,80,120]), W2=pick([20,30,45]);
  const q2={q:tx('q2',{Q:Q2,W:W2}),steps:['ΔU = Q − W',`ΔU = ${Q2} − ${W2}`],ans:`ΔU = ${Q2-W2} kJ`};
  const e3=pick([20,25,30,40]), Q3=pick([200,500,1000]), W3=e3*Q3/100;
  const q3={q:tx('q3',{e:e3,Q:Q3}),steps:[`W = η × Q = ${e3/100} × ${Q3} = ${fmt(W3)} kJ`,`Q₂ = Q − W = ${Q3} − ${fmt(W3)}`],ans:`W = ${fmt(W3)} kJ · Q₂ = ${fmt(Q3-W3)} kJ`};
  const c4=pick([2,3,4,5]), Q4=pick([600,1200,2400]);
  const q4={q:tx('q4',{c:c4,Q:Q4}),steps:[tx('s4'),`W = ${Q4} ÷ ${c4}`],ans:`W = ${fmt(Q4/c4)} kJ`};
  if(r.pr===1) cur={from:true,q:tx('q1i',{W:fmt(p.W)}),steps:[tx('s1i'),'Q = ΔU + W = 0 + '+fmt(p.W)],ans:`Q = ${fmt(p.W)} kJ, ΔU = 0`};
  if(r.pr===2) cur={from:true,q:tx(ex.id==='pump'?'q1p':'q1a',{W:fmt(p.W)}),steps:[tx('s1a'),ex.id==='pump'?`ΔU = Q + W(on) = 0 + ${fmt(p.W)}`:`ΔU = Q − W = 0 − ${fmt(p.W)}`],ans:`ΔU = ${ex.id==='pump'?'+':'−'}${fmt(p.W)} kJ`};
  const n5=pick([1,2]), T5=pick([300,400]), f5=pick([2,3]), W5=n5*8.314*T5*Math.log(f5);
  const q5={q:tx('q5',{n:n5,T:T5,f:f5}),steps:['W = n R T ln(V₂ ÷ V₁)',`W = ${n5} × 8.314 × ${T5} × ln ${f5}`,tx('s5')],ans:`W = Q = ${fmt(W5/1000,3)} kJ`};
  const T6=pick([500,600,800]), C6=pick([300,400]).valueOf(), e6=100*(1-C6/T6);
  const q6={q:tx('q6',{T1:T6,T2:C6}),steps:['ηₘₐₓ = 1 − T₂ ÷ T₁',`η = 1 − ${C6} ÷ ${T6} = ${fmt(e6)} %`],ans:`ηₘₐₓ = ${fmt(e6)} %`};
  const t7=pick([36,37,40,45]);
  const q7={q:tx('q7',{T:t7}),steps:[tx('s7a'),tx('s7b',{T:t7})],ans:tx('a7')};
  const N8=pick([4,6,8,10]), C8=[1,1,2,6,20,70,252][N8/2]||1, W8=Math.pow(2,N8), Wm=[0,0,6,20,70,252][N8/2]||1;
  const q8={q:tx('q8',{N:N8}),steps:[`2^${N8} = ${W8} ${tx('s8a')}`,`P = 1 ÷ ${W8} = ${fmt(100/W8,3)} %`,tx('s8b',{h:N8/2,W:Wm})],ans:`P = 1/${W8} · W = ${Wm}`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; };
  let Q=null, W=null; const free=[]; let m; EN_RE.lastIndex=0;
  while((m=EN_RE.exec(q))){ const v=+m[1]*(m[2]==='mj'?1000:/^(j|जूल|జౌల్|ஜூல்|ಜೂಲ್)$/.test(m[2])?0.001:1); take(+m[1]);
    const after=q.slice(m.index+m[0].length).split(/\d/)[0].slice(0,24), before=q.slice(Math.max(0,m.index-14),m.index);
    if(WORK.test(after)&&W==null) W=v; else if(HEAT.test(after)&&Q==null) Q=v; else if(WORK.test(before)&&W==null) W=v; else if(HEAT.test(before)&&Q==null) Q=v; else free.push(v); }
  free.forEach(v=>{ if(Q==null) Q=v; else if(W==null) W=v; });
  const pc=/(\d+(?:\.\d+)?)\s*%/.exec(q), cop=/(?:cop|coefficient of performance|निष्पादन गुणांक|నిర్వహణ గుణకం|செயல்திறன் குணகம்|ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ)\s*(?:of\s*|=\s*)?(\d+(?:\.\d+)?)/.exec(q);
  if(Q!=null) setP('Q',Q); if(W!=null) setP('W',W);
  if(x.has(q,x.KW.miso||[])) setP('pr',PR[1],tx('und.iso')); else if(x.has(q,x.KW.madi||[])) setP('pr',PR[2],tx('und.adi'));
  if(pc&&W==null){ const e=+pc[1]; take(e); const Qv=Q!=null?Q:x.p.Q; setP('W',Qv*e/100,tx('und.eta',{e:fmt(e),W:fmt(Qv*e/100)})); }
  if(cop&&W==null){ const cv=+cop[1]; take(cv); if(cv>0){ const Qv=Q!=null?Q:x.p.Q; setP('W',Qv/cv,tx('und.cop',{c:fmt(cv),W:fmt(Qv/cv)})); } }
},
tests:[
  ["en","car engine takes in 100 kJ of heat and does 25 kJ of work: efficiency?","car",{"Q":100,"W":25}],
  ["en","steam locomotive: 1000 kJ of heat from coal, 80 kJ of useful work","loco",{"Q":1000,"W":80}],
  ["en","a fridge uses 100 kJ of work to remove 300 kJ of heat from the food","fridge",{"Q":300,"W":100}],
  ["en","first law of thermodynamics: a pressure cooker gets 500 kJ of heat, the steam does 20 kJ of work","cooker",{"Q":500,"W":20}],
  ["en","car engine with 30% efficiency takes in 200 kJ","car",{"Q":200,"W":60}],
  ["es","nevera: 100 kJ de trabajo sacan 300 kJ de calor de dentro","fridge",{"Q":300,"W":100}],
  ["hi","कार का इंजन 100 kJ ऊष्मा लेता है और 25 kJ कार्य करता है","car",{"Q":100,"W":25}],
  ["te","ఆవిరి ఇంజిన్ 1000 kJ ఉష్ణం తీసుకుని 80 kJ పని చేస్తుంది","loco",{"Q":1000,"W":80}],
  ["ta","பிரஷர் குக்கர் 500 kJ வெப்பம் பெறுகிறது, நீராவி 20 kJ வேலை செய்கிறது, அக ஆற்றல் மாற்றம்","cooker",{"Q":500,"W":20}],
  ["kn","ಫ್ರಿಜ್ 100 kJ ಕೆಲಸದಿಂದ ಒಳಗಿನಿಂದ 300 kJ ಉಷ್ಣ ತೆಗೆಯುತ್ತದೆ","fridge",{"Q":300,"W":100}],
  ["en","isothermal expansion: gas in a cylinder in a water bath does 30 kJ of work","piston",{"W":30,"pr":"ΔT = 0"}],
  ["en","adiabatic compression in a bicycle pump: 2 kJ of work done on the air","pump",{"W":2,"pr":"Q = 0"}],
  ["es","expansión isotérmica: gas en un cilindro dentro de un baño de agua hace 30 kJ de trabajo","piston",{"W":30,"pr":"ΔT = 0"}],
  ["es","compresión adiabática en un inflador de bicicleta: 2 kJ de trabajo sobre el aire","pump",{"W":2,"pr":"Q = 0"}],
  ["hi","समतापी प्रसार: पानी के कुंड में सिलिंडर की गैस 30 kJ कार्य करती है","piston",{"W":30,"pr":"ΔT = 0"}],
  ["hi","साइकिल पंप में रुद्धोष्म संपीडन: वायु पर 2 kJ कार्य","pump",{"W":2,"pr":"Q = 0"}],
  ["te","సమోష్ణోగ్రత వ్యాకోచం: నీటి తొట్టెలో సిలిండర్‌లోని వాయువు 30 kJ పని చేస్తుంది","piston",{"W":30,"pr":"ΔT = 0"}],
  ["te","సైకిల్ పంపులో స్థిరోష్ణ సంపీడనం: గాలిపై 2 kJ పని","pump",{"W":2,"pr":"Q = 0"}],
  ["ta","சம வெப்பநிலை விரிவு: நீர்த் தொட்டியில் உருளையில் உள்ள வாயு 30 kJ வேலை செய்கிறது","piston",{"W":30,"pr":"ΔT = 0"}],
  ["ta","மிதிவண்டிப் பம்பில் வெப்பம் மாறா அமுக்கம்: காற்றின் மீது 2 kJ வேலை","pump",{"W":2,"pr":"Q = 0"}],
  ["kn","ಸಮೋಷ್ಣೀಯ ಹಿಗ್ಗುವಿಕೆ: ನೀರಿನ ತೊಟ್ಟಿಯಲ್ಲಿ ಸಿಲಿಂಡರ್‌ನ ಅನಿಲ 30 kJ ಕೆಲಸ ಮಾಡುತ್ತದೆ","piston",{"W":30,"pr":"ΔT = 0"}],
  ["kn","ಸೈಕಲ್ ಪಂಪ್‌ನಲ್ಲಿ ಸ್ಥಿರೋಷ್ಣ ಸಂಪೀಡನ: ಗಾಳಿಯ ಮೇಲೆ 2 kJ ಕೆಲಸ","pump",{"W":2,"pr":"Q = 0"}]
],
i18n:{
 en:{
  "t9":"Entropy as probability: with N molecules there are 2ᴺ ways to place them in two halves of a box, but only ONE way to have all on the left. Spread-out states have vastly more arrangements W, so gas spreads and heat flows hot → cold. Boltzmann: S = k ln W; the second law says total S never decreases.","q8":"{N} gas molecules move freely in a box with two equal halves. How many arrangements are there in all, what is the probability that all of them are in the left half, and how many arrangements give an even split?","s8a":"arrangements (each molecule: left or right)","s8b":"Even split {h} and {h}: W = {W} ways, the most likely state (highest entropy S = k ln W)",
  "name":"Heat Engines & First Law of Thermodynamics",
  "fsub":"ΔU = Q − W: heat in = rise in internal energy + work done; an engine's efficiency η = W ÷ Q",
  "idea":"Energy is never lost: heat Q put into a gas either raises its internal energy or comes out as work W. An engine turns only part of the heat into work; the rest leaves as heat.",
  "p.Q":"heat Q","p.W":"work W",
  "ex.car":"🚗 Car engine","ex.loco":"🚂 Steam locomotive","ex.fridge":"🧊 Refrigerator (engine in reverse)","ex.cooker":"🍲 Pressure cooker",
  "v.Qe":"heat in from the fuel Q","v.We":"useful work out W","v.Qo":"waste heat Q − W","v.eta":"efficiency η = W ÷ Q","v.ok":"possible?","v.yes":"yes","v.no":"no: W cannot be more than Q",
  "v.Qf":"heat taken from inside Q","v.Wf":"electrical work in W","v.Qh":"heat given out at the back Q + W","v.cop":"coefficient of performance Q ÷ W",
  "v.Qc":"heat in from the stove Q","v.Wc":"work done by the steam W","v.dU":"change in internal energy ΔU",
  "t1e":"The fuel gives Q = {Q} kJ and the engine does W = {W} kJ of work, so {Qo} kJ leaves as waste heat. Efficiency η = W ÷ Q = {eta} %.",
  "t1x":"W = {W} kJ is more than the heat Q = {Q} kJ: impossible. An engine cannot give out more energy than it takes in.",
  "t2e":"Over one full cycle the gas returns to its start, so ΔU = 0 and Q = W + Q₂. No heat engine reaches 100 %: some heat must flow out to the cooler surroundings.",
  "t1f":"A fridge is a heat engine run backwards: W = {W} kJ of work moves Q = {Q} kJ of heat out of the food space and gives out Q + W = {Qh} kJ at the back. Coefficient of performance = {cop}.",
  "t2f":"That is why the coils at the back feel warm, and why an open fridge cannot cool a kitchen: it gives out more heat than it takes in.",
  "t1c":"ΔU = Q − W = {Q} − {W} = {dU} kJ: that is the change in internal energy of the water, steam and food. Only {W} kJ leaves as work done by the steam.",
  "t2c":"The sealed lid keeps the steam in, so the pressure and the boiling point rise (to about 120 °C) and food cooks faster. The whistle lets extra steam out safely.",
  "t3":"Ask: where does the 'lost' energy go? (It is not destroyed: it leaves as heat. Energy is conserved, ΔU = Q − W.)",
  "t4.car":"A car engine repeats this cycle thousands of times a minute: intake, compression, power, exhaust. Petrol engines reach about 25–35 % ({eta} % here); the rest leaves through the exhaust and radiator.",
  "t4.loco":"A steam locomotive burns coal to boil water and the steam pushes the pistons. Most heat escapes with the smoke and used steam, so η is low ({eta} % here).",
  "t4.fridge":"Keep the coils at the back clean and leave a gap behind the fridge, so the extra heat ({Qh} kJ) can escape and the fridge uses less electricity.",
  "t4.cooker":"Safety: never open a pressure cooker while it is under pressure. Let it cool, or release the steam first.",
  "q1e":"On the board: an engine takes in {Q} kJ of heat and does {W} kJ of work. Find the waste heat and the efficiency.",
  "q1f":"On the board: a fridge uses {W} kJ of work to remove {Q} kJ of heat from inside. How much heat comes out at the back, and what is its coefficient of performance?",
  "q1c":"On the board: a pressure cooker gets {Q} kJ of heat and the steam does {W} kJ of work. Find the change in internal energy.",
  "q2":"A gas gets {Q} kJ of heat and does {W} kJ of work as it expands. What is the change in its internal energy?",
  "q3":"An engine with an efficiency of {e} % takes in {Q} kJ of heat. How much useful work does it do, and how much heat is wasted?",
  "q4":"A fridge has a coefficient of performance of {c}. How much electrical work does it need to remove {Q} kJ of heat from the food?",
  "s4":"coefficient of performance = Q ÷ W, so W = Q ÷ coefficient",
  "a.cop":"coefficient of performance = {c}",
  "und.eta":"efficiency {e} % → W = {W} kJ","und.cop":"coefficient of performance {c} → W = {W} kJ",
  "c.Q":"heat in Q","c.W":"work W","c.out":"heat out","c.waste":"waste heat","c.imp":"impossible: W > Q","c.cycle":"one cycle: ΔU = 0","c.cop":"coefficient of performance = Q ÷ W = {c}",
  "p.pr":"process","ex.piston":"🧪 Gas in a cylinder in a water bath","ex.pump":"🚲 Bicycle pump gets warm","v.W":"work W","v.law":"the gas follows","c.const":"constant","c.bath":"water bath: T stays the same","c.insul":"insulated walls: no heat in or out","i1":"Isothermal: the gas stays at the same temperature, so ΔU = 0 and Q = W = {W} kJ: all the heat taken in comes out as work.","i2":"On the P–V graph it follows PV = constant, and the work W = n·R·T ln(V₂/V₁) is the area under the curve.","i3":"Ask: why must an isothermal change be slow? (Heat needs time to flow in through the walls and keep the temperature the same.)","d1":"Adiabatic: no heat crosses the insulated walls, Q = 0, so ΔU = −W = −{W} kJ: the gas does work from its own internal energy and cools.","d1c":"Adiabatic compression: Q = 0, so the work done on the air, {W} kJ, all becomes internal energy, ΔU = +{W} kJ: the air and the pump heat up.","d2":"On the P–V graph it follows PV^γ = constant (γ = 1.4 for air), steeper than the isotherm through the same point (dashed).","d3":"Ask: why does air rushing out of a tyre valve feel cold? (It expands too fast for heat to flow in: nearly adiabatic, so it cools.)","t5":"Zeroth law: if A and B are each in thermal equilibrium with C, they are in equilibrium with each other. That is why a thermometer (C) can compare two bodies: equal readings mean no heat flows between them.","t6":"Second law: heat flows by itself only from hot to cold, and no engine turns all its heat into work. A reversible process could run backwards and leave no trace; real ones (friction, fast expansion, heat across a big temperature gap) are irreversible, so even an ideal Carnot engine has η = 1 − T₂/T₁ < 100 %.","q1i":"On the board: a gas expands isothermally and does {W} kJ of work. Find the heat taken in and the change in internal energy.","s1i":"Isothermal: T is constant, so ΔU = 0.","q1a":"On the board: a gas in an insulated cylinder expands and does {W} kJ of work. Find Q and ΔU.","q1p":"On the board: {W} kJ of work is done on the air in a bicycle pump so quickly that no heat escapes. Find Q and ΔU.","s1a":"Adiabatic: no heat flows, Q = 0.","q5":"{n} mol of an ideal gas at {T} K expands isothermally to {f} times its volume. Find the work done and the heat absorbed (R = 8.314 J/mol·K).","s5":"Isothermal: ΔU = 0, so Q = W.","q6":"A heat engine works between a hot source at {T1} K and a cold sink at {T2} K. What is the highest efficiency it can have (a reversible Carnot engine)?","q7":"A thermometer reads {T} °C when placed in body A, and also {T} °C when placed in body B. If A and B are put in contact, will heat flow between them?","s7a":"A is in thermal equilibrium with the thermometer, and so is B.","s7b":"Zeroth law: so A and B are in equilibrium with each other, both at {T} °C.","a7":"No: same temperature, no net heat flow.","und.iso":"isothermal: ΔU = 0","und.adi":"adiabatic: Q = 0"
 },
 es:{
  "t9":"Entropía como probabilidad: con N moléculas hay 2ᴺ maneras de repartirlas en dos mitades de una caja, pero UNA sola con todas a la izquierda. Los estados repartidos tienen muchísimos más arreglos W, por eso el gas se expande y el calor fluye de caliente a frío. Boltzmann: S = k ln W; la segunda ley dice que la S total nunca disminuye.","q8":"{N} moléculas de gas se mueven libremente en una caja con dos mitades iguales. ¿Cuántos arreglos hay en total, qué probabilidad hay de que todas estén en la mitad izquierda y cuántos arreglos dan un reparto igual?","s8a":"arreglos (cada molécula: izquierda o derecha)","s8b":"Reparto igual {h} y {h}: W = {W} maneras, el estado más probable (mayor entropía S = k ln W)",
  "name":"Máquinas térmicas y primera ley de la termodinámica",
  "fsub":"ΔU = Q − W: calor que entra = aumento de energía interna + trabajo hecho; rendimiento de un motor η = W ÷ Q",
  "idea":"La energía nunca se pierde: el calor Q que recibe un gas aumenta su energía interna o sale como trabajo W. Un motor convierte solo parte del calor en trabajo; el resto sale como calor.",
  "p.Q":"calor Q","p.W":"trabajo W",
  "ex.car":"🚗 Motor de coche","ex.loco":"🚂 Locomotora de vapor","ex.fridge":"🧊 Nevera (motor al revés)","ex.cooker":"🍲 Olla a presión",
  "v.Qe":"calor del combustible Q","v.We":"trabajo útil W","v.Qo":"calor perdido Q − W","v.eta":"rendimiento η = W ÷ Q","v.ok":"¿es posible?","v.yes":"sí","v.no":"no: W no puede ser mayor que Q",
  "v.Qf":"calor sacado de dentro Q","v.Wf":"trabajo eléctrico W","v.Qh":"calor expulsado detrás Q + W","v.cop":"coeficiente de rendimiento Q ÷ W",
  "v.Qc":"calor de la cocina Q","v.Wc":"trabajo hecho por el vapor W","v.dU":"cambio de energía interna ΔU",
  "t1e":"El combustible da Q = {Q} kJ y el motor hace W = {W} kJ de trabajo, así que {Qo} kJ salen como calor perdido. Rendimiento η = W ÷ Q = {eta} %.",
  "t1x":"W = {W} kJ es mayor que el calor Q = {Q} kJ: imposible. Un motor no puede dar más energía de la que recibe.",
  "t2e":"En un ciclo completo el gas vuelve a su estado inicial, así que ΔU = 0 y Q = W + Q₂. Ninguna máquina térmica llega al 100 %: siempre sale algo de calor al entorno más frío.",
  "t1f":"Una nevera es una máquina térmica al revés: W = {W} kJ de trabajo sacan Q = {Q} kJ de calor del interior y expulsan Q + W = {Qh} kJ por detrás. Coeficiente de rendimiento = {cop}.",
  "t2f":"Por eso los tubos de atrás están calientes, y por eso una nevera abierta no enfría la cocina: expulsa más calor del que saca.",
  "t1c":"ΔU = Q − W = {Q} − {W} = {dU} kJ: es el cambio de energía interna del agua, el vapor y la comida. Solo {W} kJ salen como trabajo del vapor.",
  "t2c":"La tapa cerrada mantiene el vapor dentro: suben la presión y el punto de ebullición (unos 120 °C) y la comida se cuece antes. La válvula deja salir el vapor sobrante con seguridad.",
  "t3":"Pregunta: ¿adónde va la energía «perdida»? (No se destruye: sale como calor. La energía se conserva, ΔU = Q − W.)",
  "t4.car":"Un motor de coche repite este ciclo miles de veces por minuto: admisión, compresión, explosión, escape. Los de gasolina llegan al 25–35 % ({eta} % aquí); el resto sale por el escape y el radiador.",
  "t4.loco":"Una locomotora de vapor quema carbón para hervir agua y el vapor empuja los pistones. Casi todo el calor se va con el humo y el vapor usado, así que η es bajo ({eta} % aquí).",
  "t4.fridge":"Mantén limpios los tubos de atrás y deja espacio detrás de la nevera, para que el calor extra ({Qh} kJ) salga y gaste menos electricidad.",
  "t4.cooker":"Seguridad: nunca abras una olla a presión mientras tenga presión. Déjala enfriar o deja salir el vapor antes.",
  "q1e":"En la pizarra: un motor recibe {Q} kJ de calor y hace {W} kJ de trabajo. Halla el calor perdido y el rendimiento.",
  "q1f":"En la pizarra: una nevera usa {W} kJ de trabajo para sacar {Q} kJ de calor del interior. ¿Cuánto calor sale por detrás y cuál es su coeficiente de rendimiento?",
  "q1c":"En la pizarra: una olla a presión recibe {Q} kJ de calor y el vapor hace {W} kJ de trabajo. Halla el cambio de energía interna.",
  "q2":"Un gas recibe {Q} kJ de calor y hace {W} kJ de trabajo al expandirse. ¿Cuánto cambia su energía interna?",
  "q3":"Un motor con un rendimiento del {e} % recibe {Q} kJ de calor. ¿Cuánto trabajo útil hace y cuánto calor se pierde?",
  "q4":"Una nevera tiene un coeficiente de rendimiento de {c}. ¿Cuánto trabajo eléctrico necesita para sacar {Q} kJ de calor de la comida?",
  "s4":"coeficiente de rendimiento = Q ÷ W, así que W = Q ÷ coeficiente",
  "a.cop":"coeficiente de rendimiento = {c}",
  "und.eta":"rendimiento {e} % → W = {W} kJ","und.cop":"coeficiente de rendimiento {c} → W = {W} kJ",
  "c.Q":"calor que entra Q","c.W":"trabajo W","c.out":"calor que sale","c.waste":"calor perdido","c.imp":"imposible: W > Q","c.cycle":"un ciclo: ΔU = 0","c.cop":"coeficiente de rendimiento = Q ÷ W = {c}",
  "p.pr":"proceso","ex.piston":"🧪 Gas en un cilindro dentro de un baño de agua","ex.pump":"🚲 Inflador de bicicleta que se calienta","v.W":"trabajo W","v.law":"el gas sigue","c.const":"constante","c.bath":"baño de agua: T no cambia","c.insul":"paredes aislantes: no entra ni sale calor","i1":"Isotérmico: el gas se mantiene a la misma temperatura, así que ΔU = 0 y Q = W = {W} kJ: todo el calor que entra sale como trabajo.","i2":"En la gráfica P–V sigue PV = constante, y el trabajo W = n·R·T ln(V₂/V₁) es el área bajo la curva.","i3":"Pregunta: ¿por qué un cambio isotérmico debe ser lento? (El calor necesita tiempo para entrar por las paredes y mantener la temperatura.)","d1":"Adiabático: no pasa calor por las paredes aislantes, Q = 0, así que ΔU = −W = −{W} kJ: el gas hace trabajo con su propia energía interna y se enfría.","d1c":"Compresión adiabática: Q = 0, así que el trabajo hecho sobre el aire, {W} kJ, se vuelve energía interna, ΔU = +{W} kJ: el aire y el inflador se calientan.","d2":"En la gráfica P–V sigue PV^γ = constante (γ = 1.4 para el aire), más empinada que la isoterma por el mismo punto (a trazos).","d3":"Pregunta: ¿por qué se siente fría el aire que sale de la válvula de un neumático? (Se expande tan rápido que no entra calor: casi adiabático, así que se enfría.)","t5":"Ley cero: si A y B están cada uno en equilibrio térmico con C, están en equilibrio entre sí. Por eso un termómetro (C) puede comparar dos cuerpos: lecturas iguales significan que no fluye calor entre ellos.","t6":"Segunda ley: el calor fluye solo de lo caliente a lo frío, y ningún motor convierte todo su calor en trabajo. Un proceso reversible podría ir hacia atrás sin dejar rastro; los reales (rozamiento, expansión rápida, calor a través de una gran diferencia de temperatura) son irreversibles, así que hasta un motor ideal de Carnot tiene η = 1 − T₂/T₁ < 100 %.","q1i":"En la pizarra: un gas se expande isotérmicamente y hace {W} kJ de trabajo. Halla el calor absorbido y el cambio de energía interna.","s1i":"Isotérmico: T es constante, así que ΔU = 0.","q1a":"En la pizarra: un gas en un cilindro aislado se expande y hace {W} kJ de trabajo. Halla Q y ΔU.","q1p":"En la pizarra: se hacen {W} kJ de trabajo sobre el aire de un inflador tan rápido que no escapa calor. Halla Q y ΔU.","s1a":"Adiabático: no fluye calor, Q = 0.","q5":"{n} mol de un gas ideal a {T} K se expanden isotérmicamente hasta {f} veces su volumen. Halla el trabajo y el calor absorbido (R = 8.314 J/mol·K).","s5":"Isotérmico: ΔU = 0, así que Q = W.","q6":"Un motor térmico trabaja entre una fuente caliente a {T1} K y un sumidero frío a {T2} K. ¿Cuál es la mayor eficiencia posible (un motor de Carnot reversible)?","q7":"Un termómetro marca {T} °C dentro del cuerpo A, y también {T} °C dentro del cuerpo B. Si A y B se ponen en contacto, ¿fluirá calor entre ellos?","s7a":"A está en equilibrio térmico con el termómetro, y B también.","s7b":"Ley cero: entonces A y B están en equilibrio entre sí, ambos a {T} °C.","a7":"No: misma temperatura, no hay flujo neto de calor.","und.iso":"isotérmico: ΔU = 0","und.adi":"adiabático: Q = 0"
 },
 hi:{
  "t9":"प्रायिकता के रूप में एन्ट्रॉपी: N अणुओं को डिब्बे के दो हिस्सों में रखने के 2ᴺ तरीके हैं, पर सब बाईं ओर होने का केवल एक तरीका। फैली अवस्थाओं के विन्यास W कहीं अधिक हैं, इसलिए गैस फैलती है और ऊष्मा गर्म से ठंडे की ओर बहती है। बोल्ट्ज़मान: S = k ln W; दूसरा नियम कहता है कुल S कभी नहीं घटती।","q8":"{N} गैस अणु दो बराबर हिस्सों वाले डिब्बे में स्वतंत्र घूमते हैं। कुल कितने विन्यास हैं, सब बाएँ हिस्से में होने की प्रायिकता क्या है, और बराबर बँटवारे के कितने विन्यास हैं?","s8a":"विन्यास (हर अणु: बाएँ या दाएँ)","s8b":"बराबर बँटवारा {h} और {h}: W = {W} तरीके, सबसे संभावित अवस्था (सबसे अधिक एन्ट्रॉपी S = k ln W)",
  "name":"ऊष्मा इंजन और ऊष्मागतिकी का प्रथम नियम",
  "fsub":"ΔU = Q − W: दी गई ऊष्मा = आंतरिक ऊर्जा में वृद्धि + किया गया कार्य; इंजन की दक्षता η = W ÷ Q",
  "idea":"ऊर्जा कभी नष्ट नहीं होती: गैस को दी गई ऊष्मा Q या तो उसकी आंतरिक ऊर्जा बढ़ाती है या कार्य W बनकर निकलती है। इंजन ऊष्मा का केवल एक भाग कार्य में बदलता है; बाकी ऊष्मा बनकर निकल जाता है।",
  "p.Q":"ऊष्मा Q","p.W":"कार्य W",
  "ex.car":"🚗 कार का इंजन","ex.loco":"🚂 भाप इंजन","ex.fridge":"🧊 फ्रिज (उल्टा चलता इंजन)","ex.cooker":"🍲 प्रेशर कुकर",
  "v.Qe":"ईंधन से मिली ऊष्मा Q","v.We":"उपयोगी कार्य W","v.Qo":"व्यर्थ ऊष्मा Q − W","v.eta":"दक्षता η = W ÷ Q","v.ok":"संभव है?","v.yes":"हाँ","v.no":"नहीं: W, Q से अधिक नहीं हो सकता",
  "v.Qf":"अंदर से निकाली ऊष्मा Q","v.Wf":"विद्युत कार्य W","v.Qh":"पीछे से निकली ऊष्मा Q + W","v.cop":"निष्पादन गुणांक Q ÷ W",
  "v.Qc":"चूल्हे से मिली ऊष्मा Q","v.Wc":"भाप द्वारा किया कार्य W","v.dU":"आंतरिक ऊर्जा में परिवर्तन ΔU",
  "t1e":"ईंधन Q = {Q} kJ देता है और इंजन W = {W} kJ कार्य करता है, इसलिए {Qo} kJ व्यर्थ ऊष्मा बनकर निकलता है। दक्षता η = W ÷ Q = {eta} %.",
  "t1x":"W = {W} kJ ऊष्मा Q = {Q} kJ से अधिक है: असंभव। इंजन जितनी ऊर्जा लेता है उससे अधिक नहीं दे सकता।",
  "t2e":"एक पूरे चक्र में गैस अपनी प्रारंभिक अवस्था में लौट आती है, इसलिए ΔU = 0 और Q = W + Q₂. कोई ऊष्मा इंजन 100 % तक नहीं पहुँचता: कुछ ऊष्मा हमेशा ठंडे परिवेश में जाती है।",
  "t1f":"फ्रिज उल्टा चलता ऊष्मा इंजन है: W = {W} kJ कार्य भोजन वाले भाग से Q = {Q} kJ ऊष्मा निकालता है और पीछे Q + W = {Qh} kJ छोड़ता है। निष्पादन गुणांक = {cop}.",
  "t2f":"इसीलिए पीछे की कुंडलियाँ गरम लगती हैं, और खुला फ्रिज रसोई को ठंडा नहीं कर सकता: वह जितनी ऊष्मा लेता है उससे अधिक छोड़ता है।",
  "t1c":"ΔU = Q − W = {Q} − {W} = {dU} kJ: यह पानी, भाप और भोजन की आंतरिक ऊर्जा में परिवर्तन है। केवल {W} kJ भाप के कार्य के रूप में निकलता है।",
  "t2c":"बंद ढक्कन भाप को अंदर रखता है, इसलिए दाब और क्वथनांक बढ़ते हैं (लगभग 120 °C) और खाना जल्दी पकता है। सीटी अतिरिक्त भाप को सुरक्षित निकालती है।",
  "t3":"पूछिए: 'खोई' ऊर्जा कहाँ जाती है? (वह नष्ट नहीं होती: ऊष्मा बनकर निकलती है। ऊर्जा संरक्षित है, ΔU = Q − W.)",
  "t4.car":"कार का इंजन यह चक्र हर मिनट हज़ारों बार दोहराता है: चूषण, संपीडन, शक्ति, निष्कासन। पेट्रोल इंजन लगभग 25–35 % तक पहुँचते हैं (यहाँ {eta} %); बाकी धुएँ के पाइप और रेडिएटर से निकलता है।",
  "t4.loco":"भाप इंजन कोयला जलाकर पानी उबालता है और भाप पिस्टन धकेलती है। अधिकतर ऊष्मा धुएँ और इस्तेमाल हुई भाप के साथ निकल जाती है, इसलिए η कम है (यहाँ {eta} %).",
  "t4.fridge":"पीछे की कुंडलियाँ साफ़ रखें और फ्रिज के पीछे जगह छोड़ें, ताकि अतिरिक्त ऊष्मा ({Qh} kJ) निकल सके और बिजली कम लगे।",
  "t4.cooker":"सुरक्षा: दाब रहते हुए प्रेशर कुकर कभी न खोलें। पहले ठंडा होने दें या भाप निकाल दें।",
  "q1e":"बोर्ड पर: एक इंजन {Q} kJ ऊष्मा लेता है और {W} kJ कार्य करता है। व्यर्थ ऊष्मा और दक्षता ज्ञात करें।",
  "q1f":"बोर्ड पर: एक फ्रिज {W} kJ कार्य से अंदर से {Q} kJ ऊष्मा निकालता है। पीछे कितनी ऊष्मा निकलती है और उसका निष्पादन गुणांक क्या है?",
  "q1c":"बोर्ड पर: प्रेशर कुकर को {Q} kJ ऊष्मा मिलती है और भाप {W} kJ कार्य करती है। आंतरिक ऊर्जा में परिवर्तन ज्ञात करें।",
  "q2":"एक गैस को {Q} kJ ऊष्मा मिलती है और फैलते समय वह {W} kJ कार्य करती है। उसकी आंतरिक ऊर्जा में कितना परिवर्तन होता है?",
  "q3":"{e} % दक्षता वाला इंजन {Q} kJ ऊष्मा लेता है। वह कितना उपयोगी कार्य करता है और कितनी ऊष्मा व्यर्थ जाती है?",
  "q4":"एक फ्रिज का निष्पादन गुणांक {c} है। भोजन से {Q} kJ ऊष्मा निकालने के लिए कितना विद्युत कार्य चाहिए?",
  "s4":"निष्पादन गुणांक = Q ÷ W, इसलिए W = Q ÷ गुणांक",
  "a.cop":"निष्पादन गुणांक = {c}",
  "und.eta":"दक्षता {e} % → W = {W} kJ","und.cop":"निष्पादन गुणांक {c} → W = {W} kJ",
  "c.Q":"दी गई ऊष्मा Q","c.W":"कार्य W","c.out":"निकली ऊष्मा","c.waste":"व्यर्थ ऊष्मा","c.imp":"असंभव: W > Q","c.cycle":"एक चक्र: ΔU = 0","c.cop":"निष्पादन गुणांक = Q ÷ W = {c}",
  "p.pr":"प्रक्रम","ex.piston":"🧪 पानी के ताप-कुंड में सिलिंडर की गैस","ex.pump":"🚲 गरम होता साइकिल पंप","v.W":"कार्य W","v.law":"गैस का नियम","c.const":"नियत","c.bath":"पानी का कुंड: T नहीं बदलता","c.insul":"ऊष्मारोधी दीवारें: ऊष्मा न अंदर न बाहर","i1":"समतापी: गैस एक ही ताप पर रहती है, इसलिए ΔU = 0 और Q = W = {W} kJ: ली गई सारी ऊष्मा कार्य बनकर निकलती है।","i2":"P–V ग्राफ़ पर यह PV = नियत का पालन करता है, और कार्य W = n·R·T ln(V₂/V₁) वक्र के नीचे का क्षेत्रफल है।","i3":"पूछिए: समतापी परिवर्तन धीमा क्यों होना चाहिए? (ऊष्मा को दीवारों से अंदर आकर ताप बराबर रखने में समय लगता है।)","d1":"रुद्धोष्म: ऊष्मारोधी दीवारों से ऊष्मा नहीं गुज़रती, Q = 0, इसलिए ΔU = −W = −{W} kJ: गैस अपनी आंतरिक ऊर्जा से कार्य करती है और ठंडी होती है।","d1c":"रुद्धोष्म संपीडन: Q = 0, इसलिए वायु पर किया गया कार्य, {W} kJ, पूरा आंतरिक ऊर्जा बनता है, ΔU = +{W} kJ: वायु और पंप गरम होते हैं।","d2":"P–V ग्राफ़ पर यह PV^γ = नियत (वायु के लिए γ = 1.4) का पालन करता है, उसी बिंदु से जाने वाले समतापी वक्र (बिंदुदार) से अधिक तीखा।","d3":"पूछिए: टायर के वाल्व से तेज़ी से निकलती हवा ठंडी क्यों लगती है? (वह इतनी तेज़ी से फैलती है कि ऊष्मा अंदर नहीं आ पाती: लगभग रुद्धोष्म, इसलिए ठंडी होती है।)","t5":"ऊष्मागतिकी का शून्यवाँ नियम: यदि A और B दोनों C के साथ तापीय साम्य में हैं, तो वे आपस में भी साम्य में हैं। इसीलिए थर्मामीटर (C) दो वस्तुओं की तुलना कर सकता है: समान पाठ्यांक का अर्थ है उनके बीच ऊष्मा नहीं बहेगी।","t6":"द्वितीय नियम: ऊष्मा अपने आप केवल गरम से ठंडे की ओर बहती है, और कोई इंजन अपनी सारी ऊष्मा को कार्य में नहीं बदलता। उत्क्रमणीय प्रक्रम बिना कोई निशान छोड़े उल्टा चल सकता है; वास्तविक प्रक्रम (घर्षण, तेज़ प्रसार, बड़े ताप-अंतर से ऊष्मा) अनुत्क्रमणीय हैं, इसलिए आदर्श कार्नो इंजन की भी η = 1 − T₂/T₁ < 100 %।","q1i":"बोर्ड पर: एक गैस समतापी रूप से फैलती है और {W} kJ कार्य करती है। ली गई ऊष्मा और आंतरिक ऊर्जा में परिवर्तन ज्ञात कीजिए।","s1i":"समतापी: T नियत है, इसलिए ΔU = 0।","q1a":"बोर्ड पर: ऊष्मारोधी सिलिंडर में गैस फैलकर {W} kJ कार्य करती है। Q और ΔU ज्ञात कीजिए।","q1p":"बोर्ड पर: साइकिल पंप की वायु पर {W} kJ कार्य इतनी तेज़ी से किया जाता है कि कोई ऊष्मा बाहर नहीं जाती। Q और ΔU ज्ञात कीजिए।","s1a":"रुद्धोष्म: ऊष्मा नहीं बहती, Q = 0।","q5":"{T} K पर {n} मोल आदर्श गैस समतापी रूप से अपने आयतन के {f} गुना तक फैलती है। किया गया कार्य और अवशोषित ऊष्मा ज्ञात कीजिए (R = 8.314 J/मोल·K)।","s5":"समतापी: ΔU = 0, इसलिए Q = W।","q6":"एक ऊष्मा इंजन {T1} K के गरम स्रोत और {T2} K के ठंडे सिंक के बीच कार्य करता है। इसकी अधिकतम दक्षता (उत्क्रमणीय कार्नो इंजन) क्या होगी?","q7":"वस्तु A में रखने पर थर्मामीटर {T} °C पढ़ता है, और वस्तु B में रखने पर भी {T} °C। A और B को संपर्क में रखने पर क्या उनके बीच ऊष्मा बहेगी?","s7a":"A थर्मामीटर के साथ तापीय साम्य में है, और B भी।","s7b":"शून्यवाँ नियम: इसलिए A और B आपस में साम्य में हैं, दोनों {T} °C पर।","a7":"नहीं: ताप समान है, कोई नेट ऊष्मा प्रवाह नहीं।","und.iso":"समतापी: ΔU = 0","und.adi":"रुद्धोष्म: Q = 0"
 },
 te:{
  "t9":"సంభావ్యతగా ఎంట్రోపీ: N అణువులను పెట్టె రెండు సగాలలో ఉంచడానికి 2ᴺ విధాలు ఉన్నాయి, కానీ అన్నీ ఎడమవైపు ఉండేది ఒకే విధం. విస్తరించిన స్థితులకు అమరికలు W చాలా ఎక్కువ, అందుకే వాయువు వ్యాపిస్తుంది, ఉష్ణం వేడి నుంచి చల్లదనానికి ప్రవహిస్తుంది. బోల్ట్జ్‌మాన్: S = k ln W; రెండవ నియమం ప్రకారం మొత్తం S ఎప్పుడూ తగ్గదు.","q8":"{N} వాయు అణువులు రెండు సమాన సగాలున్న పెట్టెలో స్వేచ్ఛగా కదులుతాయి. మొత్తం ఎన్ని అమరికలు, అన్నీ ఎడమ సగంలో ఉండే సంభావ్యత ఎంత, సమానంగా పంచుకునే అమరికలు ఎన్ని?","s8a":"అమరికలు (ప్రతి అణువు: ఎడమ లేదా కుడి)","s8b":"సమాన పంపకం {h} మరియు {h}: W = {W} విధాలు, అత్యంత సంభావ్య స్థితి (అత్యధిక ఎంట్రోపీ S = k ln W)",
  "name":"ఉష్ణ యంత్రాలు, ఉష్ణగతిక శాస్త్ర మొదటి నియమం",
  "fsub":"ΔU = Q − W: ఇచ్చిన ఉష్ణం = అంతర్గత శక్తిలో పెరుగుదల + చేసిన పని; యంత్ర దక్షత η = W ÷ Q",
  "idea":"శక్తి ఎప్పుడూ నశించదు: వాయువుకు ఇచ్చిన ఉష్ణం Q దాని అంతర్గత శక్తిని పెంచుతుంది లేదా పని W గా బయటకు వస్తుంది. యంత్రం ఉష్ణంలో కొంత భాగాన్నే పనిగా మారుస్తుంది; మిగతాది ఉష్ణంగా వెళ్ళిపోతుంది.",
  "p.Q":"ఉష్ణం Q","p.W":"పని W",
  "ex.car":"🚗 కారు ఇంజిన్","ex.loco":"🚂 ఆవిరి ఇంజిన్","ex.fridge":"🧊 ఫ్రిజ్ (వెనక్కి నడిచే యంత్రం)","ex.cooker":"🍲 ప్రెషర్ కుక్కర్",
  "v.Qe":"ఇంధనం నుండి ఉష్ణం Q","v.We":"ఉపయోగకర పని W","v.Qo":"వృథా ఉష్ణం Q − W","v.eta":"దక్షత η = W ÷ Q","v.ok":"సాధ్యమేనా?","v.yes":"అవును","v.no":"కాదు: W, Q కంటే ఎక్కువ కాకూడదు",
  "v.Qf":"లోపలి నుండి తీసిన ఉష్ణం Q","v.Wf":"విద్యుత్ పని W","v.Qh":"వెనుక విడుదలైన ఉష్ణం Q + W","v.cop":"నిర్వహణ గుణకం Q ÷ W",
  "v.Qc":"పొయ్యి నుండి ఉష్ణం Q","v.Wc":"ఆవిరి చేసిన పని W","v.dU":"అంతర్గత శక్తిలో మార్పు ΔU",
  "t1e":"ఇంధనం Q = {Q} kJ ఇస్తుంది, యంత్రం W = {W} kJ పని చేస్తుంది, కాబట్టి {Qo} kJ వృథా ఉష్ణంగా పోతుంది. దక్షత η = W ÷ Q = {eta} %.",
  "t1x":"W = {W} kJ ఉష్ణం Q = {Q} kJ కంటే ఎక్కువ: అసాధ్యం. యంత్రం తీసుకున్న శక్తి కంటే ఎక్కువ ఇవ్వలేదు.",
  "t2e":"ఒక పూర్తి చక్రంలో వాయువు తొలి స్థితికి తిరిగి వస్తుంది, కాబట్టి ΔU = 0, Q = W + Q₂. ఏ ఉష్ణ యంత్రమూ 100 % చేరదు: కొంత ఉష్ణం ఎప్పుడూ చల్లని పరిసరాలకు వెళ్తుంది.",
  "t1f":"ఫ్రిజ్ వెనక్కి నడిచే ఉష్ణ యంత్రం: W = {W} kJ పని ఆహార భాగం నుండి Q = {Q} kJ ఉష్ణాన్ని తీసి వెనుక Q + W = {Qh} kJ విడుదల చేస్తుంది. నిర్వహణ గుణకం = {cop}.",
  "t2f":"అందుకే వెనుక చుట్టలు వెచ్చగా ఉంటాయి, తెరిచిన ఫ్రిజ్ వంటగదిని చల్లబరచలేదు: అది తీసుకున్న దాని కంటే ఎక్కువ ఉష్ణం విడుదల చేస్తుంది.",
  "t1c":"ΔU = Q − W = {Q} − {W} = {dU} kJ: ఇది నీరు, ఆవిరి, ఆహారం అంతర్గత శక్తిలో మార్పు. కేవలం {W} kJ ఆవిరి చేసిన పనిగా బయటకు వెళ్తుంది.",
  "t2c":"మూసిన మూత ఆవిరిని లోపలే ఉంచుతుంది, కాబట్టి పీడనం, మరుగు స్థానం పెరుగుతాయి (సుమారు 120 °C), ఆహారం త్వరగా ఉడుకుతుంది. విజిల్ అదనపు ఆవిరిని సురక్షితంగా బయటకు పంపుతుంది.",
  "t3":"అడగండి: 'పోయిన' శక్తి ఎక్కడికి వెళ్తుంది? (అది నశించదు: ఉష్ణంగా బయటకు వెళ్తుంది. శక్తి నిత్యత్వం, ΔU = Q − W.)",
  "t4.car":"కారు ఇంజిన్ ఈ చక్రాన్ని నిమిషానికి వేల సార్లు చేస్తుంది: చూషణ, సంపీడనం, శక్తి, నిష్కాసనం. పెట్రోల్ ఇంజిన్లు సుమారు 25–35 % చేరతాయి (ఇక్కడ {eta} %); మిగతాది పొగ గొట్టం, రేడియేటర్ ద్వారా పోతుంది.",
  "t4.loco":"ఆవిరి ఇంజిన్ బొగ్గు మండించి నీటిని మరిగిస్తుంది, ఆవిరి పిస్టన్లను నెడుతుంది. ఎక్కువ ఉష్ణం పొగ, వాడిన ఆవిరితో పోతుంది, కాబట్టి η తక్కువ (ఇక్కడ {eta} %).",
  "t4.fridge":"వెనుక చుట్టలను శుభ్రంగా ఉంచి ఫ్రిజ్ వెనుక ఖాళీ వదలండి, అప్పుడు అదనపు ఉష్ణం ({Qh} kJ) బయటకు పోయి విద్యుత్ తక్కువ ఖర్చవుతుంది.",
  "t4.cooker":"భద్రత: పీడనం ఉండగా ప్రెషర్ కుక్కర్‌ను ఎప్పుడూ తెరవకండి. ముందు చల్లారనివ్వండి లేదా ఆవిరిని వదలండి.",
  "q1e":"బోర్డుపై: ఒక యంత్రం {Q} kJ ఉష్ణం తీసుకుని {W} kJ పని చేస్తుంది. వృథా ఉష్ణం, దక్షత కనుగొనండి.",
  "q1f":"బోర్డుపై: ఒక ఫ్రిజ్ {W} kJ పనితో లోపలి నుండి {Q} kJ ఉష్ణాన్ని తీస్తుంది. వెనుక ఎంత ఉష్ణం విడుదలవుతుంది, దాని నిర్వహణ గుణకం ఎంత?",
  "q1c":"బోర్డుపై: ప్రెషర్ కుక్కర్‌కు {Q} kJ ఉష్ణం అందుతుంది, ఆవిరి {W} kJ పని చేస్తుంది. అంతర్గత శక్తిలో మార్పు కనుగొనండి.",
  "q2":"ఒక వాయువుకు {Q} kJ ఉష్ణం అందుతుంది, వ్యాకోచిస్తూ {W} kJ పని చేస్తుంది. దాని అంతర్గత శక్తిలో మార్పు ఎంత?",
  "q3":"{e} % దక్షత గల యంత్రం {Q} kJ ఉష్ణం తీసుకుంటుంది. అది ఎంత ఉపయోగకర పని చేస్తుంది, ఎంత ఉష్ణం వృథా అవుతుంది?",
  "q4":"ఒక ఫ్రిజ్ నిర్వహణ గుణకం {c}. ఆహారం నుండి {Q} kJ ఉష్ణం తీయడానికి ఎంత విద్యుత్ పని కావాలి?",
  "s4":"నిర్వహణ గుణకం = Q ÷ W, కాబట్టి W = Q ÷ గుణకం",
  "a.cop":"నిర్వహణ గుణకం = {c}",
  "und.eta":"దక్షత {e} % → W = {W} kJ","und.cop":"నిర్వహణ గుణకం {c} → W = {W} kJ",
  "c.Q":"ఇచ్చిన ఉష్ణం Q","c.W":"పని W","c.out":"విడుదలైన ఉష్ణం","c.waste":"వృథా ఉష్ణం","c.imp":"అసాధ్యం: W > Q","c.cycle":"ఒక చక్రం: ΔU = 0","c.cop":"నిర్వహణ గుణకం = Q ÷ W = {c}",
  "p.pr":"ప్రక్రియ","ex.piston":"🧪 నీటి తొట్టెలో సిలిండర్‌లోని వాయువు","ex.pump":"🚲 వేడెక్కే సైకిల్ పంపు","v.W":"పని W","v.law":"వాయువు పాటించేది","c.const":"స్థిరం","c.bath":"నీటి తొట్టె: T మారదు","c.insul":"ఉష్ణ నిరోధక గోడలు: ఉష్ణం లోపలికీ బయటికీ పోదు","i1":"సమోష్ణోగ్రత: వాయువు ఒకే ఉష్ణోగ్రత వద్ద ఉంటుంది, కాబట్టి ΔU = 0, Q = W = {W} kJ: తీసుకున్న ఉష్ణమంతా పనిగా బయటకు వస్తుంది.","i2":"P–V గ్రాఫ్‌పై ఇది PV = స్థిరం ను పాటిస్తుంది, పని W = n·R·T ln(V₂/V₁) వక్రం కింది వైశాల్యం.","i3":"అడగండి: సమోష్ణోగ్రత మార్పు ఎందుకు నెమ్మదిగా జరగాలి? (గోడల ద్వారా ఉష్ణం లోపలికి వచ్చి ఉష్ణోగ్రతను సమానంగా ఉంచడానికి సమయం కావాలి.)","d1":"స్థిరోష్ణ: ఉష్ణ నిరోధక గోడల ద్వారా ఉష్ణం పోదు, Q = 0, కాబట్టి ΔU = −W = −{W} kJ: వాయువు తన అంతర్గత శక్తితో పని చేసి చల్లబడుతుంది.","d1c":"స్థిరోష్ణ సంపీడనం: Q = 0, కాబట్టి గాలిపై చేసిన పని {W} kJ మొత్తం అంతర్గత శక్తిగా మారుతుంది, ΔU = +{W} kJ: గాలి, పంపు వేడెక్కుతాయి.","d2":"P–V గ్రాఫ్‌పై ఇది PV^γ = స్థిరం (గాలికి γ = 1.4) ను పాటిస్తుంది, అదే బిందువు గుండా వెళ్ళే సమోష్ణోగ్రత వక్రం (చుక్కల గీత) కంటే ఏటవాలు.","d3":"అడగండి: టైరు వాల్వ్ నుండి వేగంగా బయటకు వచ్చే గాలి ఎందుకు చల్లగా ఉంటుంది? (ఉష్ణం లోపలికి రాలేనంత వేగంగా వ్యాకోచిస్తుంది: దాదాపు స్థిరోష్ణ, కాబట్టి చల్లబడుతుంది.)","t5":"ఉష్ణగతిక శాస్త్ర శూన్య నియమం: A, B లు ఒక్కొక్కటి C తో ఉష్ణ సమతాస్థితిలో ఉంటే, అవి ఒకదానితో ఒకటి కూడా సమతాస్థితిలో ఉంటాయి. అందుకే ఉష్ణమాపకం (C) రెండు వస్తువులను పోల్చగలదు: సమాన రీడింగులు అంటే వాటి మధ్య ఉష్ణం ప్రవహించదు.","t6":"రెండవ నియమం: ఉష్ణం తనంతట తాను వేడి నుండి చల్లని వైపుకే ప్రవహిస్తుంది, ఏ ఇంజనూ తన ఉష్ణమంతటినీ పనిగా మార్చదు. ఉత్క్రమణీయ ప్రక్రియ ఏ గుర్తూ వదలకుండా వెనక్కి నడవగలదు; నిజమైనవి (ఘర్షణ, వేగమైన వ్యాకోచం, పెద్ద ఉష్ణోగ్రత తేడాలో ఉష్ణం) అనుత్క్రమణీయం, కాబట్టి ఆదర్శ కార్నో ఇంజన్‌కు కూడా η = 1 − T₂/T₁ < 100 %.","q1i":"బోర్డుపై: ఒక వాయువు సమోష్ణోగ్రతగా వ్యాకోచించి {W} kJ పని చేస్తుంది. తీసుకున్న ఉష్ణం, అంతర్గత శక్తిలో మార్పు కనుగొనండి.","s1i":"సమోష్ణోగ్రత: T స్థిరం, కాబట్టి ΔU = 0.","q1a":"బోర్డుపై: ఉష్ణ నిరోధక సిలిండర్‌లో వాయువు వ్యాకోచించి {W} kJ పని చేస్తుంది. Q, ΔU కనుగొనండి.","q1p":"బోర్డుపై: సైకిల్ పంపులోని గాలిపై {W} kJ పని ఏ ఉష్ణమూ బయటకు పోనంత వేగంగా చేశారు. Q, ΔU కనుగొనండి.","s1a":"స్థిరోష్ణ: ఉష్ణం ప్రవహించదు, Q = 0.","q5":"{T} K వద్ద {n} మోల్ ఆదర్శ వాయువు సమోష్ణోగ్రతగా తన ఘనపరిమాణానికి {f} రెట్లు వ్యాకోచిస్తుంది. చేసిన పని, గ్రహించిన ఉష్ణం కనుగొనండి (R = 8.314 J/మోల్·K).","s5":"సమోష్ణోగ్రత: ΔU = 0, కాబట్టి Q = W.","q6":"ఒక ఉష్ణ ఇంజన్ {T1} K వేడి మూలం, {T2} K చల్లని సింక్ మధ్య పనిచేస్తుంది. దాని గరిష్ఠ దక్షత (ఉత్క్రమణీయ కార్నో ఇంజన్) ఎంత?","q7":"వస్తువు A లో ఉంచినప్పుడు ఉష్ణమాపకం {T} °C చూపుతుంది, వస్తువు B లో ఉంచినప్పుడూ {T} °C. A, B లను తాకించి ఉంచితే వాటి మధ్య ఉష్ణం ప్రవహిస్తుందా?","s7a":"A ఉష్ణమాపకంతో ఉష్ణ సమతాస్థితిలో ఉంది, B కూడా.","s7b":"శూన్య నియమం: కాబట్టి A, B ఒకదానితో ఒకటి సమతాస్థితిలో ఉన్నాయి, రెండూ {T} °C వద్ద.","a7":"లేదు: ఒకే ఉష్ణోగ్రత, నికర ఉష్ణ ప్రవాహం లేదు.","und.iso":"సమోష్ణోగ్రత: ΔU = 0","und.adi":"స్థిరోష్ణ: Q = 0"
 },
 ta:{
  "t9":"நிகழ்தகவாக என்ட்ரோபி: N மூலக்கூறுகளை ஒரு பெட்டியின் இரு பாதிகளில் வைக்க 2ᴺ வழிகள் உள்ளன; ஆனால் அனைத்தும் இடப்பக்கம் இருக்க ஒரே ஒரு வழி. பரவிய நிலைகளுக்கு அமைப்புகள் W மிக அதிகம்; அதனால் வாயு பரவுகிறது, வெப்பம் சூட்டிலிருந்து குளிர்ச்சிக்குப் பாய்கிறது. போல்ட்ஸ்மான்: S = k ln W; இரண்டாம் விதிப்படி மொத்த S ஒருபோதும் குறையாது.","q8":"{N} வாயு மூலக்கூறுகள் இரண்டு சம பாதிகள் கொண்ட பெட்டியில் கட்டின்றி நகர்கின்றன. மொத்தம் எத்தனை அமைப்புகள், அனைத்தும் இடப் பாதியில் இருக்கும் நிகழ்தகவு என்ன, சமப் பகிர்வுக்கு எத்தனை அமைப்புகள்?","s8a":"அமைப்புகள் (ஒவ்வொரு மூலக்கூறும்: இடம் அல்லது வலம்)","s8b":"சமப் பகிர்வு {h} மற்றும் {h}: W = {W} வழிகள், மிக அதிக வாய்ப்புள்ள நிலை (அதிக என்ட்ரோபி S = k ln W)",
  "name":"வெப்ப இயந்திரங்களும் வெப்ப இயக்கவியலின் முதல் விதியும்",
  "fsub":"ΔU = Q − W: கொடுத்த வெப்பம் = அக ஆற்றல் உயர்வு + செய்த வேலை; இயந்திரத்தின் பயனுறுதிறன் η = W ÷ Q",
  "idea":"ஆற்றல் ஒருபோதும் அழிவதில்லை: வாயுவுக்குக் கொடுத்த வெப்பம் Q அதன் அக ஆற்றலை உயர்த்துகிறது அல்லது வேலை W ஆக வெளிவருகிறது. இயந்திரம் வெப்பத்தின் ஒரு பகுதியை மட்டுமே வேலையாக மாற்றுகிறது; மீதி வெப்பமாக வெளியேறுகிறது.",
  "p.Q":"வெப்பம் Q","p.W":"வேலை W",
  "ex.car":"🚗 கார் எஞ்சின்","ex.loco":"🚂 நீராவி ரயில் எஞ்சின்","ex.fridge":"🧊 குளிர்சாதனப் பெட்டி (எதிர்த்திசை இயந்திரம்)","ex.cooker":"🍲 பிரஷர் குக்கர்",
  "v.Qe":"எரிபொருளிலிருந்து வெப்பம் Q","v.We":"பயனுள்ள வேலை W","v.Qo":"வீணான வெப்பம் Q − W","v.eta":"பயனுறுதிறன் η = W ÷ Q","v.ok":"சாத்தியமா?","v.yes":"ஆம்","v.no":"இல்லை: W, Q ஐவிட அதிகமாக இருக்க முடியாது",
  "v.Qf":"உள்ளிருந்து எடுத்த வெப்பம் Q","v.Wf":"மின் வேலை W","v.Qh":"பின்புறம் வெளியான வெப்பம் Q + W","v.cop":"செயல்திறன் குணகம் Q ÷ W",
  "v.Qc":"அடுப்பிலிருந்து வெப்பம் Q","v.Wc":"நீராவி செய்த வேலை W","v.dU":"அக ஆற்றல் மாற்றம் ΔU",
  "t1e":"எரிபொருள் Q = {Q} kJ தருகிறது, இயந்திரம் W = {W} kJ வேலை செய்கிறது, எனவே {Qo} kJ வீணான வெப்பமாக வெளியேறுகிறது. பயனுறுதிறன் η = W ÷ Q = {eta} %.",
  "t1x":"W = {W} kJ வெப்பம் Q = {Q} kJ ஐவிட அதிகம்: சாத்தியமில்லை. இயந்திரம் பெறும் ஆற்றலைவிட அதிகமாகத் தர முடியாது.",
  "t2e":"ஒரு முழுச் சுற்றில் வாயு தொடக்க நிலைக்குத் திரும்புகிறது, எனவே ΔU = 0, Q = W + Q₂. எந்த வெப்ப இயந்திரமும் 100 % ஐ அடையாது: சிறிது வெப்பம் எப்போதும் குளிர்ந்த சூழலுக்குச் செல்கிறது.",
  "t1f":"குளிர்சாதனப் பெட்டி எதிர்த்திசையில் இயங்கும் வெப்ப இயந்திரம்: W = {W} kJ வேலை உணவுப் பகுதியிலிருந்து Q = {Q} kJ வெப்பத்தை எடுத்து பின்புறம் Q + W = {Qh} kJ வெளியிடுகிறது. செயல்திறன் குணகம் = {cop}.",
  "t2f":"அதனால்தான் பின்புறச் சுருள்கள் சூடாக இருக்கின்றன, திறந்த குளிர்சாதனப் பெட்டி சமையலறையைக் குளிர்விக்க முடியாது: அது எடுப்பதைவிட அதிக வெப்பத்தை வெளியிடுகிறது.",
  "t1c":"ΔU = Q − W = {Q} − {W} = {dU} kJ: இது நீர், நீராவி, உணவின் அக ஆற்றல் மாற்றம். {W} kJ மட்டுமே நீராவி செய்த வேலையாக வெளியேறுகிறது.",
  "t2c":"மூடிய மூடி நீராவியை உள்ளே வைக்கிறது, எனவே அழுத்தமும் கொதிநிலையும் உயர்கின்றன (சுமார் 120 °C), உணவு விரைவாக வேகிறது. விசில் கூடுதல் நீராவியைப் பாதுகாப்பாக வெளியேற்றுகிறது.",
  "t3":"கேளுங்கள்: 'இழந்த' ஆற்றல் எங்கே செல்கிறது? (அது அழிவதில்லை: வெப்பமாக வெளியேறுகிறது. ஆற்றல் மாறா நிலை, ΔU = Q − W.)",
  "t4.car":"கார் எஞ்சின் இந்தச் சுற்றை நிமிடத்திற்கு ஆயிரக்கணக்கான முறை செய்கிறது: உள்ளிழுத்தல், அழுத்துதல், திறன், வெளியேற்றம். பெட்ரோல் எஞ்சின்கள் சுமார் 25–35 % அடைகின்றன (இங்கே {eta} %); மீதி புகைக்குழாய், ரேடியேட்டர் வழியே வெளியேறுகிறது.",
  "t4.loco":"நீராவி ரயில் எஞ்சின் நிலக்கரியை எரித்து நீரைக் கொதிக்க வைக்கிறது, நீராவி பிஸ்டன்களைத் தள்ளுகிறது. பெரும்பாலான வெப்பம் புகை, பயன்படுத்திய நீராவியுடன் வெளியேறுவதால் η குறைவு (இங்கே {eta} %).",
  "t4.fridge":"பின்புறச் சுருள்களைச் சுத்தமாக வைத்து, பெட்டிக்குப் பின்னால் இடைவெளி விடுங்கள்; கூடுதல் வெப்பம் ({Qh} kJ) வெளியேறி மின்சாரம் குறைவாகச் செலவாகும்.",
  "t4.cooker":"பாதுகாப்பு: அழுத்தம் இருக்கும்போது பிரஷர் குக்கரை ஒருபோதும் திறக்காதீர்கள். முதலில் ஆறவிடுங்கள் அல்லது நீராவியை வெளியேற்றுங்கள்.",
  "q1e":"பலகையில்: ஓர் இயந்திரம் {Q} kJ வெப்பம் பெற்று {W} kJ வேலை செய்கிறது. வீணான வெப்பத்தையும் பயனுறுதிறனையும் காண்க.",
  "q1f":"பலகையில்: ஒரு குளிர்சாதனப் பெட்டி {W} kJ வேலையால் உள்ளிருந்து {Q} kJ வெப்பத்தை எடுக்கிறது. பின்புறம் எவ்வளவு வெப்பம் வெளியாகிறது, அதன் செயல்திறன் குணகம் என்ன?",
  "q1c":"பலகையில்: பிரஷர் குக்கர் {Q} kJ வெப்பம் பெறுகிறது, நீராவி {W} kJ வேலை செய்கிறது. அக ஆற்றல் மாற்றத்தைக் காண்க.",
  "q2":"ஒரு வாயு {Q} kJ வெப்பம் பெற்று விரிவடையும்போது {W} kJ வேலை செய்கிறது. அதன் அக ஆற்றல் மாற்றம் என்ன?",
  "q3":"{e} % பயனுறுதிறன் உள்ள இயந்திரம் {Q} kJ வெப்பம் பெறுகிறது. அது எவ்வளவு பயனுள்ள வேலை செய்கிறது, எவ்வளவு வெப்பம் வீணாகிறது?",
  "q4":"ஒரு குளிர்சாதனப் பெட்டியின் செயல்திறன் குணகம் {c}. உணவிலிருந்து {Q} kJ வெப்பத்தை எடுக்க எவ்வளவு மின் வேலை தேவை?",
  "s4":"செயல்திறன் குணகம் = Q ÷ W, எனவே W = Q ÷ குணகம்",
  "a.cop":"செயல்திறன் குணகம் = {c}",
  "und.eta":"பயனுறுதிறன் {e} % → W = {W} kJ","und.cop":"செயல்திறன் குணகம் {c} → W = {W} kJ",
  "c.Q":"கொடுத்த வெப்பம் Q","c.W":"வேலை W","c.out":"வெளியான வெப்பம்","c.waste":"வீணான வெப்பம்","c.imp":"சாத்தியமில்லை: W > Q","c.cycle":"ஒரு சுற்று: ΔU = 0","c.cop":"செயல்திறன் குணகம் = Q ÷ W = {c}",
  "p.pr":"செயல்முறை","ex.piston":"🧪 நீர்த் தொட்டியில் உருளையில் உள்ள வாயு","ex.pump":"🚲 சூடாகும் மிதிவண்டிப் பம்ப்","v.W":"வேலை W","v.law":"வாயு பின்பற்றுவது","c.const":"மாறிலி","c.bath":"நீர்த் தொட்டி: T மாறாது","c.insul":"வெப்பக் காப்புச் சுவர்கள்: வெப்பம் உள்ளேயும் வெளியேயும் இல்லை","i1":"சம வெப்பநிலை: வாயு ஒரே வெப்பநிலையில் இருப்பதால் ΔU = 0, Q = W = {W} kJ: பெற்ற வெப்பம் முழுவதும் வேலையாக வெளிவருகிறது.","i2":"P–V வரைபடத்தில் இது PV = மாறிலி ஐப் பின்பற்றுகிறது, வேலை W = n·R·T ln(V₂/V₁) வளைவின் கீழுள்ள பரப்பு.","i3":"கேளுங்கள்: சம வெப்பநிலை மாற்றம் ஏன் மெதுவாக நடக்க வேண்டும்? (சுவர்கள் வழியே வெப்பம் உள்ளே வந்து வெப்பநிலையைச் சமமாக வைக்க நேரம் தேவை.)","d1":"வெப்பம் மாறா: காப்புச் சுவர்கள் வழியே வெப்பம் செல்வதில்லை, Q = 0, எனவே ΔU = −W = −{W} kJ: வாயு தன் அக ஆற்றலால் வேலை செய்து குளிர்கிறது.","d1c":"வெப்பம் மாறா அமுக்கம்: Q = 0, எனவே காற்றின் மீது செய்த வேலை {W} kJ முழுவதும் அக ஆற்றலாகிறது, ΔU = +{W} kJ: காற்றும் பம்ப்பும் சூடாகின்றன.","d2":"P–V வரைபடத்தில் இது PV^γ = மாறிலி (காற்றுக்கு γ = 1.4) ஐப் பின்பற்றுகிறது, அதே புள்ளி வழியே செல்லும் சம வெப்பநிலை வளைவை (புள்ளிக்கோடு) விடச் செங்குத்தானது.","d3":"கேளுங்கள்: டயர் வால்விலிருந்து வேகமாக வெளியேறும் காற்று ஏன் குளிர்ச்சியாக உள்ளது? (வெப்பம் உள்ளே வர முடியாத வேகத்தில் விரிகிறது: ஏறக்குறைய வெப்பம் மாறா, எனவே குளிர்கிறது.)","t5":"வெப்ப இயக்கவியலின் சுழி விதி: A, B ஒவ்வொன்றும் C உடன் வெப்பச் சமநிலையில் இருந்தால், அவை ஒன்றோடொன்றும் சமநிலையில் உள்ளன. அதனால்தான் வெப்பநிலைமானி (C) இரு பொருள்களை ஒப்பிட முடிகிறது: சம அளவீடுகள் என்றால் அவற்றுக்கிடையே வெப்பம் பாயாது.","t6":"இரண்டாம் விதி: வெப்பம் தானாகச் சூடானதிலிருந்து குளிர்ந்ததற்கு மட்டுமே பாய்கிறது, எந்த இயந்திரமும் தன் வெப்பம் முழுவதையும் வேலையாக மாற்றுவதில்லை. மீள் செயல்முறை எந்தத் தடயமும் இல்லாமல் பின்னோக்கி நடக்கலாம்; உண்மையானவை (உராய்வு, வேகமான விரிவு, பெரிய வெப்பநிலை இடைவெளியில் வெப்பம்) மீளா, எனவே சிறந்த கார்னோ இயந்திரத்துக்கும் η = 1 − T₂/T₁ < 100 %.","q1i":"பலகையில்: ஒரு வாயு சம வெப்பநிலையில் விரிந்து {W} kJ வேலை செய்கிறது. பெற்ற வெப்பத்தையும் அக ஆற்றல் மாற்றத்தையும் காண்க.","s1i":"சம வெப்பநிலை: T மாறிலி, எனவே ΔU = 0.","q1a":"பலகையில்: காப்பிட்ட உருளையில் வாயு விரிந்து {W} kJ வேலை செய்கிறது. Q, ΔU ஐக் காண்க.","q1p":"பலகையில்: மிதிவண்டிப் பம்பிலுள்ள காற்றின் மீது {W} kJ வேலை, வெப்பம் வெளியேற முடியாத வேகத்தில் செய்யப்படுகிறது. Q, ΔU ஐக் காண்க.","s1a":"வெப்பம் மாறா: வெப்பம் பாயாது, Q = 0.","q5":"{T} K இல் {n} மோல் நல்லியல்பு வாயு சம வெப்பநிலையில் தன் பருமனின் {f} மடங்கு விரிகிறது. செய்த வேலையையும் உட்கவர்ந்த வெப்பத்தையும் காண்க (R = 8.314 J/மோல்·K).","s5":"சம வெப்பநிலை: ΔU = 0, எனவே Q = W.","q6":"ஒரு வெப்ப இயந்திரம் {T1} K சூடான மூலத்துக்கும் {T2} K குளிர்ந்த தொட்டிக்கும் இடையே இயங்குகிறது. அதன் மிக உயர்ந்த பயனுறுதிறன் (மீள் கார்னோ இயந்திரம்) என்ன?","q7":"பொருள் A இல் வைத்தபோது வெப்பநிலைமானி {T} °C காட்டுகிறது, பொருள் B இல் வைத்தபோதும் {T} °C. A, B தொடுமாறு வைக்கப்பட்டால் அவற்றுக்கிடையே வெப்பம் பாயுமா?","s7a":"A வெப்பநிலைமானியுடன் வெப்பச் சமநிலையில் உள்ளது, B யும்.","s7b":"சுழி விதி: எனவே A, B ஒன்றோடொன்று சமநிலையில் உள்ளன, இரண்டும் {T} °C இல்.","a7":"இல்லை: ஒரே வெப்பநிலை, நிகர வெப்பப் பாய்வு இல்லை.","und.iso":"சம வெப்பநிலை: ΔU = 0","und.adi":"வெப்பம் மாறா: Q = 0"
 },
 kn:{
  "t9":"ಸಂಭವನೀಯತೆಯಾಗಿ ಎಂಟ್ರೊಪಿ: N ಅಣುಗಳನ್ನು ಪೆಟ್ಟಿಗೆಯ ಎರಡು ಅರ್ಧಗಳಲ್ಲಿ ಇಡಲು 2ᴺ ವಿಧಗಳಿವೆ, ಆದರೆ ಎಲ್ಲವೂ ಎಡಭಾಗದಲ್ಲಿರಲು ಒಂದೇ ವಿಧ. ಹರಡಿದ ಸ್ಥಿತಿಗಳಿಗೆ ವಿನ್ಯಾಸಗಳು W ಬಹಳ ಹೆಚ್ಚು; ಅದಕ್ಕೆ ಅನಿಲ ಹರಡುತ್ತದೆ, ಉಷ್ಣ ಬಿಸಿಯಿಂದ ತಂಪಿಗೆ ಹರಿಯುತ್ತದೆ. ಬೋಲ್ಟ್ಸ್‌ಮನ್: S = k ln W; ಎರಡನೇ ನಿಯಮದ ಪ್ರಕಾರ ಒಟ್ಟು S ಎಂದಿಗೂ ಕಡಿಮೆಯಾಗದು.","q8":"{N} ಅನಿಲ ಅಣುಗಳು ಎರಡು ಸಮ ಅರ್ಧಗಳಿರುವ ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಮುಕ್ತವಾಗಿ ಚಲಿಸುತ್ತವೆ. ಒಟ್ಟು ಎಷ್ಟು ವಿನ್ಯಾಸಗಳು, ಎಲ್ಲವೂ ಎಡ ಅರ್ಧದಲ್ಲಿರುವ ಸಂಭವನೀಯತೆ ಎಷ್ಟು, ಸಮ ಹಂಚಿಕೆಗೆ ಎಷ್ಟು ವಿನ್ಯಾಸಗಳು?","s8a":"ವಿನ್ಯಾಸಗಳು (ಪ್ರತಿ ಅಣು: ಎಡ ಅಥವಾ ಬಲ)","s8b":"ಸಮ ಹಂಚಿಕೆ {h} ಮತ್ತು {h}: W = {W} ವಿಧಗಳು, ಅತಿ ಸಂಭವನೀಯ ಸ್ಥಿತಿ (ಅತಿ ಹೆಚ್ಚು ಎಂಟ್ರೊಪಿ S = k ln W)",
  "name":"ಉಷ್ಣ ಎಂಜಿನ್‌ಗಳು ಮತ್ತು ಉಷ್ಣಗತಿಶಾಸ್ತ್ರದ ಮೊದಲ ನಿಯಮ",
  "fsub":"ΔU = Q − W: ಕೊಟ್ಟ ಉಷ್ಣ = ಆಂತರಿಕ ಶಕ್ತಿಯ ಏರಿಕೆ + ಮಾಡಿದ ಕೆಲಸ; ಎಂಜಿನ್‌ನ ದಕ್ಷತೆ η = W ÷ Q",
  "idea":"ಶಕ್ತಿ ಎಂದಿಗೂ ನಾಶವಾಗುವುದಿಲ್ಲ: ಅನಿಲಕ್ಕೆ ಕೊಟ್ಟ ಉಷ್ಣ Q ಅದರ ಆಂತರಿಕ ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ ಅಥವಾ ಕೆಲಸ W ಆಗಿ ಹೊರಬರುತ್ತದೆ. ಎಂಜಿನ್ ಉಷ್ಣದ ಒಂದು ಭಾಗವನ್ನು ಮಾತ್ರ ಕೆಲಸವಾಗಿ ಬದಲಿಸುತ್ತದೆ; ಉಳಿದದ್ದು ಉಷ್ಣವಾಗಿ ಹೊರಹೋಗುತ್ತದೆ.",
  "p.Q":"ಉಷ್ಣ Q","p.W":"ಕೆಲಸ W",
  "ex.car":"🚗 ಕಾರಿನ ಎಂಜಿನ್","ex.loco":"🚂 ಉಗಿ ಎಂಜಿನ್","ex.fridge":"🧊 ಫ್ರಿಜ್ (ಹಿಮ್ಮುಖ ಎಂಜಿನ್)","ex.cooker":"🍲 ಪ್ರೆಶರ್ ಕುಕ್ಕರ್",
  "v.Qe":"ಇಂಧನದಿಂದ ಉಷ್ಣ Q","v.We":"ಉಪಯುಕ್ತ ಕೆಲಸ W","v.Qo":"ವ್ಯರ್ಥ ಉಷ್ಣ Q − W","v.eta":"ದಕ್ಷತೆ η = W ÷ Q","v.ok":"ಸಾಧ್ಯವೇ?","v.yes":"ಹೌದು","v.no":"ಇಲ್ಲ: W, Q ಗಿಂತ ಹೆಚ್ಚಾಗಲು ಸಾಧ್ಯವಿಲ್ಲ",
  "v.Qf":"ಒಳಗಿನಿಂದ ತೆಗೆದ ಉಷ್ಣ Q","v.Wf":"ವಿದ್ಯುತ್ ಕೆಲಸ W","v.Qh":"ಹಿಂದೆ ಹೊರಬಿಟ್ಟ ಉಷ್ಣ Q + W","v.cop":"ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ Q ÷ W",
  "v.Qc":"ಒಲೆಯಿಂದ ಉಷ್ಣ Q","v.Wc":"ಉಗಿ ಮಾಡಿದ ಕೆಲಸ W","v.dU":"ಆಂತರಿಕ ಶಕ್ತಿಯ ಬದಲಾವಣೆ ΔU",
  "t1e":"ಇಂಧನ Q = {Q} kJ ಕೊಡುತ್ತದೆ, ಎಂಜಿನ್ W = {W} kJ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ {Qo} kJ ವ್ಯರ್ಥ ಉಷ್ಣವಾಗಿ ಹೋಗುತ್ತದೆ. ದಕ್ಷತೆ η = W ÷ Q = {eta} %.",
  "t1x":"W = {W} kJ ಉಷ್ಣ Q = {Q} kJ ಗಿಂತ ಹೆಚ್ಚು: ಅಸಾಧ್ಯ. ಎಂಜಿನ್ ತಾನು ಪಡೆದದ್ದಕ್ಕಿಂತ ಹೆಚ್ಚು ಶಕ್ತಿ ಕೊಡಲಾರದು.",
  "t2e":"ಒಂದು ಪೂರ್ಣ ಚಕ್ರದಲ್ಲಿ ಅನಿಲ ಮೊದಲ ಸ್ಥಿತಿಗೆ ಮರಳುತ್ತದೆ, ಆದ್ದರಿಂದ ΔU = 0, Q = W + Q₂. ಯಾವ ಉಷ್ಣ ಎಂಜಿನ್ ಕೂಡ 100 % ತಲುಪುವುದಿಲ್ಲ: ಸ್ವಲ್ಪ ಉಷ್ಣ ಯಾವಾಗಲೂ ತಂಪಾದ ಪರಿಸರಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
  "t1f":"ಫ್ರಿಜ್ ಹಿಮ್ಮುಖವಾಗಿ ನಡೆಯುವ ಉಷ್ಣ ಎಂಜಿನ್: W = {W} kJ ಕೆಲಸ ಆಹಾರದ ಭಾಗದಿಂದ Q = {Q} kJ ಉಷ್ಣ ತೆಗೆದು ಹಿಂದೆ Q + W = {Qh} kJ ಹೊರಬಿಡುತ್ತದೆ. ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ = {cop}.",
  "t2f":"ಅದಕ್ಕೇ ಹಿಂದಿನ ಸುರುಳಿಗಳು ಬೆಚ್ಚಗಿರುತ್ತವೆ, ತೆರೆದ ಫ್ರಿಜ್ ಅಡುಗೆಮನೆಯನ್ನು ತಂಪಾಗಿಸಲಾರದು: ಅದು ತೆಗೆದುಕೊಳ್ಳುವುದಕ್ಕಿಂತ ಹೆಚ್ಚು ಉಷ್ಣ ಹೊರಬಿಡುತ್ತದೆ.",
  "t1c":"ΔU = Q − W = {Q} − {W} = {dU} kJ: ಇದು ನೀರು, ಉಗಿ ಮತ್ತು ಆಹಾರದ ಆಂತರಿಕ ಶಕ್ತಿಯ ಬದಲಾವಣೆ. ಕೇವಲ {W} kJ ಉಗಿಯ ಕೆಲಸವಾಗಿ ಹೊರಹೋಗುತ್ತದೆ.",
  "t2c":"ಮುಚ್ಚಿದ ಮುಚ್ಚಳ ಉಗಿಯನ್ನು ಒಳಗೇ ಇಡುತ್ತದೆ, ಆದ್ದರಿಂದ ಒತ್ತಡ ಮತ್ತು ಕುದಿಬಿಂದು ಏರುತ್ತವೆ (ಸುಮಾರು 120 °C), ಆಹಾರ ಬೇಗ ಬೇಯುತ್ತದೆ. ಸೀಟಿ ಹೆಚ್ಚುವರಿ ಉಗಿಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹೊರಬಿಡುತ್ತದೆ.",
  "t3":"ಕೇಳಿ: 'ಕಳೆದುಹೋದ' ಶಕ್ತಿ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ? (ಅದು ನಾಶವಾಗುವುದಿಲ್ಲ: ಉಷ್ಣವಾಗಿ ಹೊರಹೋಗುತ್ತದೆ. ಶಕ್ತಿ ಸಂರಕ್ಷಿತ, ΔU = Q − W.)",
  "t4.car":"ಕಾರಿನ ಎಂಜಿನ್ ಈ ಚಕ್ರವನ್ನು ನಿಮಿಷಕ್ಕೆ ಸಾವಿರಾರು ಬಾರಿ ಮಾಡುತ್ತದೆ: ಒಳಸೆಳೆತ, ಸಂಪೀಡನ, ಶಕ್ತಿ, ನಿಷ್ಕಾಸ. ಪೆಟ್ರೋಲ್ ಎಂಜಿನ್‌ಗಳು ಸುಮಾರು 25–35 % ತಲುಪುತ್ತವೆ (ಇಲ್ಲಿ {eta} %); ಉಳಿದದ್ದು ಹೊಗೆ ಕೊಳವೆ ಮತ್ತು ರೇಡಿಯೇಟರ್ ಮೂಲಕ ಹೋಗುತ್ತದೆ.",
  "t4.loco":"ಉಗಿ ಎಂಜಿನ್ ಕಲ್ಲಿದ್ದಲು ಸುಟ್ಟು ನೀರು ಕುದಿಸುತ್ತದೆ, ಉಗಿ ಪಿಸ್ಟನ್‌ಗಳನ್ನು ತಳ್ಳುತ್ತದೆ. ಹೆಚ್ಚಿನ ಉಷ್ಣ ಹೊಗೆ ಮತ್ತು ಬಳಸಿದ ಉಗಿಯೊಂದಿಗೆ ಹೋಗುವುದರಿಂದ η ಕಡಿಮೆ (ಇಲ್ಲಿ {eta} %).",
  "t4.fridge":"ಹಿಂದಿನ ಸುರುಳಿಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ ಮತ್ತು ಫ್ರಿಜ್‌ನ ಹಿಂದೆ ಜಾಗ ಬಿಡಿ, ಆಗ ಹೆಚ್ಚುವರಿ ಉಷ್ಣ ({Qh} kJ) ಹೊರಹೋಗಿ ವಿದ್ಯುತ್ ಕಡಿಮೆ ಖರ್ಚಾಗುತ್ತದೆ.",
  "t4.cooker":"ಸುರಕ್ಷತೆ: ಒತ್ತಡ ಇರುವಾಗ ಪ್ರೆಶರ್ ಕುಕ್ಕರ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯಬೇಡಿ. ಮೊದಲು ತಣ್ಣಗಾಗಲು ಬಿಡಿ ಅಥವಾ ಉಗಿ ಹೊರಬಿಡಿ.",
  "q1e":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಎಂಜಿನ್ {Q} kJ ಉಷ್ಣ ಪಡೆದು {W} kJ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ವ್ಯರ್ಥ ಉಷ್ಣ ಮತ್ತು ದಕ್ಷತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1f":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಫ್ರಿಜ್ {W} kJ ಕೆಲಸದಿಂದ ಒಳಗಿನಿಂದ {Q} kJ ಉಷ್ಣ ತೆಗೆಯುತ್ತದೆ. ಹಿಂದೆ ಎಷ್ಟು ಉಷ್ಣ ಹೊರಬರುತ್ತದೆ, ಅದರ ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ ಎಷ್ಟು?",
  "q1c":"ಫಲಕದಲ್ಲಿ: ಪ್ರೆಶರ್ ಕುಕ್ಕರ್ {Q} kJ ಉಷ್ಣ ಪಡೆಯುತ್ತದೆ, ಉಗಿ {W} kJ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಆಂತರಿಕ ಶಕ್ತಿಯ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಅನಿಲ {Q} kJ ಉಷ್ಣ ಪಡೆದು ವಿಸ್ತರಿಸುವಾಗ {W} kJ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಅದರ ಆಂತರಿಕ ಶಕ್ತಿಯ ಬದಲಾವಣೆ ಎಷ್ಟು?",
  "q3":"{e} % ದಕ್ಷತೆಯ ಎಂಜಿನ್ {Q} kJ ಉಷ್ಣ ಪಡೆಯುತ್ತದೆ. ಅದು ಎಷ್ಟು ಉಪಯುಕ್ತ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಎಷ್ಟು ಉಷ್ಣ ವ್ಯರ್ಥವಾಗುತ್ತದೆ?",
  "q4":"ಒಂದು ಫ್ರಿಜ್‌ನ ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ {c}. ಆಹಾರದಿಂದ {Q} kJ ಉಷ್ಣ ತೆಗೆಯಲು ಎಷ್ಟು ವಿದ್ಯುತ್ ಕೆಲಸ ಬೇಕು?",
  "s4":"ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ = Q ÷ W, ಆದ್ದರಿಂದ W = Q ÷ ಗುಣಾಂಕ",
  "a.cop":"ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ = {c}",
  "und.eta":"ದಕ್ಷತೆ {e} % → W = {W} kJ","und.cop":"ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ {c} → W = {W} kJ",
  "c.Q":"ಕೊಟ್ಟ ಉಷ್ಣ Q","c.W":"ಕೆಲಸ W","c.out":"ಹೊರಬಂದ ಉಷ್ಣ","c.waste":"ವ್ಯರ್ಥ ಉಷ್ಣ","c.imp":"ಅಸಾಧ್ಯ: W > Q","c.cycle":"ಒಂದು ಚಕ್ರ: ΔU = 0","c.cop":"ಕಾರ್ಯಕ್ಷಮತೆ ಗುಣಾಂಕ = Q ÷ W = {c}",
  "p.pr":"ಪ್ರಕ್ರಿಯೆ","ex.piston":"🧪 ನೀರಿನ ತೊಟ್ಟಿಯಲ್ಲಿ ಸಿಲಿಂಡರ್‌ನ ಅನಿಲ","ex.pump":"🚲 ಬಿಸಿಯಾಗುವ ಸೈಕಲ್ ಪಂಪ್","v.W":"ಕೆಲಸ W","v.law":"ಅನಿಲ ಪಾಲಿಸುವುದು","c.const":"ಸ್ಥಿರ","c.bath":"ನೀರಿನ ತೊಟ್ಟಿ: T ಬದಲಾಗದು","c.insul":"ಉಷ್ಣ ನಿರೋಧಕ ಗೋಡೆಗಳು: ಉಷ್ಣ ಒಳಗೂ ಇಲ್ಲ ಹೊರಗೂ ಇಲ್ಲ","i1":"ಸಮೋಷ್ಣೀಯ: ಅನಿಲ ಒಂದೇ ತಾಪದಲ್ಲಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ΔU = 0, Q = W = {W} kJ: ಪಡೆದ ಉಷ್ಣವೆಲ್ಲ ಕೆಲಸವಾಗಿ ಹೊರಬರುತ್ತದೆ.","i2":"P–V ನಕ್ಷೆಯಲ್ಲಿ ಇದು PV = ಸ್ಥಿರ ವನ್ನು ಪಾಲಿಸುತ್ತದೆ, ಕೆಲಸ W = n·R·T ln(V₂/V₁) ವಕ್ರದ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ.","i3":"ಕೇಳಿ: ಸಮೋಷ್ಣೀಯ ಬದಲಾವಣೆ ಏಕೆ ನಿಧಾನವಾಗಿರಬೇಕು? (ಗೋಡೆಗಳ ಮೂಲಕ ಉಷ್ಣ ಒಳಬಂದು ತಾಪವನ್ನು ಸಮವಾಗಿಡಲು ಸಮಯ ಬೇಕು.)","d1":"ಸ್ಥಿರೋಷ್ಣ: ನಿರೋಧಕ ಗೋಡೆಗಳ ಮೂಲಕ ಉಷ್ಣ ಹಾಯುವುದಿಲ್ಲ, Q = 0, ಆದ್ದರಿಂದ ΔU = −W = −{W} kJ: ಅನಿಲ ತನ್ನ ಆಂತರಿಕ ಶಕ್ತಿಯಿಂದ ಕೆಲಸ ಮಾಡಿ ತಣ್ಣಗಾಗುತ್ತದೆ.","d1c":"ಸ್ಥಿರೋಷ್ಣ ಸಂಪೀಡನ: Q = 0, ಆದ್ದರಿಂದ ಗಾಳಿಯ ಮೇಲೆ ಮಾಡಿದ ಕೆಲಸ {W} kJ ಪೂರ್ತಿ ಆಂತರಿಕ ಶಕ್ತಿಯಾಗುತ್ತದೆ, ΔU = +{W} kJ: ಗಾಳಿ ಮತ್ತು ಪಂಪ್ ಬಿಸಿಯಾಗುತ್ತವೆ.","d2":"P–V ನಕ್ಷೆಯಲ್ಲಿ ಇದು PV^γ = ಸ್ಥಿರ (ಗಾಳಿಗೆ γ = 1.4) ವನ್ನು ಪಾಲಿಸುತ್ತದೆ, ಅದೇ ಬಿಂದುವಿನ ಮೂಲಕ ಹೋಗುವ ಸಮೋಷ್ಣೀಯ ವಕ್ರಕ್ಕಿಂತ (ಚುಕ್ಕೆ ಗೆರೆ) ಕಡಿದಾದದ್ದು.","d3":"ಕೇಳಿ: ಟೈರ್ ಕವಾಟದಿಂದ ವೇಗವಾಗಿ ಹೊರಬರುವ ಗಾಳಿ ಏಕೆ ತಣ್ಣಗಿರುತ್ತದೆ? (ಉಷ್ಣ ಒಳಬರಲಾಗದಷ್ಟು ವೇಗವಾಗಿ ಹಿಗ್ಗುತ್ತದೆ: ಬಹುತೇಕ ಸ್ಥಿರೋಷ್ಣ, ಆದ್ದರಿಂದ ತಣ್ಣಗಾಗುತ್ತದೆ.)","t5":"ಉಷ್ಣಗತಿಶಾಸ್ತ್ರದ ಶೂನ್ಯ ನಿಯಮ: A ಮತ್ತು B ಪ್ರತಿಯೊಂದೂ C ಯೊಂದಿಗೆ ಉಷ್ಣ ಸಮತೋಲನದಲ್ಲಿದ್ದರೆ, ಅವು ಪರಸ್ಪರವೂ ಸಮತೋಲನದಲ್ಲಿರುತ್ತವೆ. ಅದಕ್ಕೇ ಉಷ್ಣಮಾಪಕ (C) ಎರಡು ವಸ್ತುಗಳನ್ನು ಹೋಲಿಸಬಲ್ಲದು: ಸಮಾನ ಓದುಗಳು ಎಂದರೆ ಅವುಗಳ ನಡುವೆ ಉಷ್ಣ ಹರಿಯದು.","t6":"ಎರಡನೇ ನಿಯಮ: ಉಷ್ಣ ತಾನಾಗಿ ಬಿಸಿಯಿಂದ ತಣ್ಣಗಿನದಕ್ಕೆ ಮಾತ್ರ ಹರಿಯುತ್ತದೆ, ಯಾವ ಎಂಜಿನ್ ಕೂಡ ತನ್ನ ಎಲ್ಲ ಉಷ್ಣವನ್ನು ಕೆಲಸವಾಗಿಸದು. ಪ್ರತ್ಯಾವರ್ತನೀಯ ಪ್ರಕ್ರಿಯೆ ಯಾವ ಗುರುತನ್ನೂ ಬಿಡದೆ ಹಿಂದಕ್ಕೆ ನಡೆಯಬಲ್ಲದು; ನಿಜವಾದವು (ಘರ್ಷಣೆ, ವೇಗದ ಹಿಗ್ಗುವಿಕೆ, ದೊಡ್ಡ ತಾಪ ಅಂತರದಲ್ಲಿ ಉಷ್ಣ) ಅಪ್ರತ್ಯಾವರ್ತನೀಯ, ಆದ್ದರಿಂದ ಆದರ್ಶ ಕಾರ್ನೋ ಎಂಜಿನ್‌ಗೂ η = 1 − T₂/T₁ < 100 %.","q1i":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಅನಿಲ ಸಮೋಷ್ಣೀಯವಾಗಿ ಹಿಗ್ಗಿ {W} kJ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಪಡೆದ ಉಷ್ಣ ಮತ್ತು ಆಂತರಿಕ ಶಕ್ತಿಯ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿಯಿರಿ.","s1i":"ಸಮೋಷ್ಣೀಯ: T ಸ್ಥಿರ, ಆದ್ದರಿಂದ ΔU = 0.","q1a":"ಫಲಕದಲ್ಲಿ: ನಿರೋಧಿತ ಸಿಲಿಂಡರ್‌ನಲ್ಲಿ ಅನಿಲ ಹಿಗ್ಗಿ {W} kJ ಕೆಲಸ ಮಾಡುತ್ತದೆ. Q ಮತ್ತು ΔU ಕಂಡುಹಿಡಿಯಿರಿ.","q1p":"ಫಲಕದಲ್ಲಿ: ಸೈಕಲ್ ಪಂಪ್‌ನ ಗಾಳಿಯ ಮೇಲೆ {W} kJ ಕೆಲಸವನ್ನು ಉಷ್ಣ ಹೊರಹೋಗದಷ್ಟು ವೇಗವಾಗಿ ಮಾಡಲಾಗಿದೆ. Q ಮತ್ತು ΔU ಕಂಡುಹಿಡಿಯಿರಿ.","s1a":"ಸ್ಥಿರೋಷ್ಣ: ಉಷ್ಣ ಹರಿಯದು, Q = 0.","q5":"{T} K ನಲ್ಲಿ {n} ಮೋಲ್ ಆದರ್ಶ ಅನಿಲ ಸಮೋಷ್ಣೀಯವಾಗಿ ತನ್ನ ಗಾತ್ರದ {f} ಪಟ್ಟು ಹಿಗ್ಗುತ್ತದೆ. ಮಾಡಿದ ಕೆಲಸ ಮತ್ತು ಹೀರಿದ ಉಷ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ (R = 8.314 J/ಮೋಲ್·K).","s5":"ಸಮೋಷ್ಣೀಯ: ΔU = 0, ಆದ್ದರಿಂದ Q = W.","q6":"ಒಂದು ಉಷ್ಣ ಎಂಜಿನ್ {T1} K ಬಿಸಿ ಮೂಲ ಮತ್ತು {T2} K ತಣ್ಣನೆಯ ಸಿಂಕ್ ನಡುವೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಅದರ ಗರಿಷ್ಠ ದಕ್ಷತೆ (ಪ್ರತ್ಯಾವರ್ತನೀಯ ಕಾರ್ನೋ ಎಂಜಿನ್) ಎಷ್ಟು?","q7":"ವಸ್ತು A ಯಲ್ಲಿ ಇಟ್ಟಾಗ ಉಷ್ಣಮಾಪಕ {T} °C ತೋರಿಸುತ್ತದೆ, ವಸ್ತು B ಯಲ್ಲಿ ಇಟ್ಟಾಗಲೂ {T} °C. A ಮತ್ತು B ಯನ್ನು ಸ್ಪರ್ಶದಲ್ಲಿಟ್ಟರೆ ಅವುಗಳ ನಡುವೆ ಉಷ್ಣ ಹರಿಯುತ್ತದೆಯೇ?","s7a":"A ಉಷ್ಣಮಾಪಕದೊಂದಿಗೆ ಉಷ್ಣ ಸಮತೋಲನದಲ್ಲಿದೆ, B ಕೂಡ.","s7b":"ಶೂನ್ಯ ನಿಯಮ: ಆದ್ದರಿಂದ A ಮತ್ತು B ಪರಸ್ಪರ ಸಮತೋಲನದಲ್ಲಿವೆ, ಎರಡೂ {T} °C ನಲ್ಲಿ.","a7":"ಇಲ್ಲ: ಒಂದೇ ತಾಪ, ನಿವ್ವಳ ಉಷ್ಣ ಹರಿವು ಇಲ್ಲ.","und.iso":"ಸಮೋಷ್ಣೀಯ: ΔU = 0","und.adi":"ಸ್ಥಿರೋಷ್ಣ: Q = 0"
 }
},
kw:{
  en:{law:["thermodynamic","internal energy","heat engine","δu","q − w","q - w","coefficient of performance","heat pump","isothermal","adiabatic","zeroth law","carnot","reversible"],
    ex:{car:["car engine","petrol engine","diesel engine"],loco:["steam locomotive","locomotive","steam engine","steam train"],fridge:["refrigerator","fridge"],cooker:["pressure cooker","cooker"],piston:["water bath","cylinder of gas","gas in a cylinder"],pump:["bicycle pump","tyre pump","pump"]},
    param:{Q:["heat"],W:["work"]},hb:["thermodynamic","internal energy","heat engine","coefficient of performance","heat pump","steam engine","steam locomotive","car engine","petrol engine","diesel engine"],miso:["isothermal","constant temperature"],madi:["adiabatic","no heat","insulated"]},
  es:{law:["termodinámica","energía interna","máquina térmica","motor térmico","bomba de calor","isotérmic","adiabátic","ley cero","carnot","reversible"],
    ex:{car:["motor de coche","motor del coche","motor de gasolina","motor diésel"],loco:["locomotora de vapor","locomotora","máquina de vapor"],fridge:["nevera","refrigerador","frigorífico"],cooker:["olla a presión","olla exprés"],piston:["baño de agua","cilindro"],pump:["inflador","bomba de bicicleta"]},
    param:{Q:["calor"],W:["trabajo"]},hb:["termodinámica","energía interna","máquina térmica","motor térmico","máquina de vapor","locomotora de vapor","motor de gasolina"],miso:["isotérmic","temperatura constante"],madi:["adiabátic","aislad"]},
  hi:{law:["ऊष्मागतिकी","आंतरिक ऊर्जा","ऊष्मा इंजन","रुद्धोष्म","शून्यवाँ नियम","कार्नो","उत्क्रमणीय"],
    ex:{car:["कार का इंजन","कार इंजन","पेट्रोल इंजन","डीज़ल इंजन"],loco:["भाप इंजन","भाप का इंजन","रेल इंजन"],fridge:["फ्रिज","रेफ्रिजरेटर","प्रशीतित्र"],cooker:["प्रेशर कुकर","कुकर"],piston:["सिलिंडर","ताप-कुंड"],pump:["साइकिल पंप","पंप"]},
    param:{Q:["ऊष्मा"],W:["कार्य"]},hb:["ऊष्मागतिकी","आंतरिक ऊर्जा","ऊष्मा इंजन","भाप इंजन","कार का इंजन","पेट्रोल इंजन"],miso:["समतापी","नियत ताप"],madi:["रुद्धोष्म","ऊष्मारोधी"]},
  te:{law:["ఉష్ణగతిక","అంతర్గత శక్తి","ఉష్ణ యంత్ర","సమోష్ణోగ్రత","స్థిరోష్ణ","శూన్య నియమ","కార్నో","ఉత్క్రమణీయ"],
    ex:{car:["కారు ఇంజిన్","కారు ఇంజన్","పెట్రోల్ ఇంజిన్"],loco:["ఆవిరి ఇంజిన్","ఆవిరి యంత్ర","ఆవిరి రైలు"],fridge:["ఫ్రిజ్","రిఫ్రిజిరేటర్"],cooker:["ప్రెషర్ కుక్కర్","కుక్కర్"],piston:["సిలిండర్","నీటి తొట్టె"],pump:["సైకిల్ పంపు","పంపు"]},
    param:{Q:["ఉష్ణం"],W:["పని"]},hb:["ఉష్ణగతిక","అంతర్గత శక్తి","ఉష్ణ యంత్ర","ఆవిరి ఇంజిన్","కారు ఇంజిన్"],miso:["సమోష్ణోగ్రత","స్థిర ఉష్ణోగ్రత"],madi:["స్థిరోష్ణ","ఉష్ణ నిరోధక"]},
  ta:{law:["வெப்ப இயக்கவியல்","அக ஆற்றல்","வெப்ப இயந்திர","சம வெப்பநிலை","வெப்பம் மாறா","சுழி விதி","கார்னோ","மீள் செயல்"],
    ex:{car:["கார் எஞ்சின்","கார் இயந்திர","பெட்ரோல் எஞ்சின்"],loco:["நீராவி இயந்திர","நீராவி எஞ்சின்","நீராவி ரயில்"],fridge:["குளிர்சாதனப் பெட்டி","குளிர்பதனப் பெட்டி","ஃபிரிட்ஜ்"],cooker:["பிரஷர் குக்கர்","குக்கர்"],piston:["உருளை","நீர்த் தொட்டி"],pump:["மிதிவண்டிப் பம்ப்","பம்ப்"]},
    param:{Q:["வெப்பம்"],W:["வேலை"]},hb:["வெப்ப இயக்கவியல்","அக ஆற்றல்","வெப்ப இயந்திர","நீராவி எஞ்சின்","கார் எஞ்சின்"],miso:["சம வெப்பநிலை","மாறா வெப்பநிலை"],madi:["வெப்பம் மாறா","காப்பிட்ட"]},
  kn:{law:["ಉಷ್ಣಗತಿಶಾಸ್ತ್ರ","ಆಂತರಿಕ ಶಕ್ತಿ","ಉಷ್ಣ ಎಂಜಿನ್","ಸಮೋಷ್ಣೀಯ","ಸ್ಥಿರೋಷ್ಣ","ಶೂನ್ಯ ನಿಯಮ","ಕಾರ್ನೋ","ಪ್ರತ್ಯಾವರ್ತನೀಯ"],
    ex:{car:["ಕಾರಿನ ಎಂಜಿನ್","ಕಾರ್ ಎಂಜಿನ್","ಪೆಟ್ರೋಲ್ ಎಂಜಿನ್"],loco:["ಉಗಿ ಎಂಜಿನ್","ಉಗಿ ಯಂತ್ರ","ಉಗಿ ರೈಲು"],fridge:["ಫ್ರಿಜ್","ರೆಫ್ರಿಜರೇಟರ್"],cooker:["ಪ್ರೆಶರ್ ಕುಕ್ಕರ್","ಕುಕ್ಕರ್"],piston:["ಸಿಲಿಂಡರ್","ನೀರಿನ ತೊಟ್ಟಿ"],pump:["ಸೈಕಲ್ ಪಂಪ್","ಪಂಪ್"]},
    param:{Q:["ಉಷ್ಣ"],W:["ಕೆಲಸ"]},hb:["ಉಷ್ಣಗತಿಶಾಸ್ತ್ರ","ಆಂತರಿಕ ಶಕ್ತಿ","ಉಷ್ಣ ಎಂಜಿನ್","ಉಗಿ ಎಂಜಿನ್","ಕಾರಿನ ಎಂಜಿನ್"],miso:["ಸಮೋಷ್ಣೀಯ","ಸ್ಥಿರ ತಾಪ"],madi:["ಸ್ಥಿರೋಷ್ಣ","ನಿರೋಧಿತ"]}
}
});
})(window.TB);
