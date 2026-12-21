// Electric Power & Energy Bills — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='power', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const REF={led:60,ac:75};   // the appliance each example is compared with (W): an old filament bulb, a ceiling fan
const ease=u=>u*u*(3-2*u);
const WATT=/(\d+(?:\.\d+)?)\s*(kw|kilowatts?|kilovatios?|किलोवाट|కిలోవాట్|கிலோவாட்|ಕಿಲೋವ್ಯಾಟ್|w|watts?|vatios?|वाट|వాట్|வாட்|ವ್ಯಾಟ್)(?![a-z·])/gi;
const HRS=/(\d+(?:\.\d+)?)\s*(h|hrs?|hours?|horas?|घंटे|घंटा|గంటల|గంటలు|గంట|மணி|ಗಂಟೆ)(?![a-z])/i;
const DAYS=/(\d+)\s*(days?|días|dias|día|दिन|రోజుల|రోజులు|రోజు|நாட்கள்|நாள்|ದಿನ)/i;
const RATE1=/(\d+(?:\.\d+)?)\s*(per unit|a unit|each unit|per kwh|a kwh|\/\s*kwh|\/\s*unit|por kwh|por unidad|प्रति यूनिट|ప్రతి యూనిట్|ஒரு யூனிட்டுக்கு|யூனிட்டுக்கு|ಪ್ರತಿ ಯೂನಿಟ್)/i;
const RATE2=/(rate|price|tarifa|precio|दर|प्रति यूनिट|యూనిట్కు|ప్రతి యూనిట్|யூனிட்டுக்கு|ஒரு யூனிட்|ಯೂನಿಟ್‌?ಗೆ|ಪ್ರತಿ ಯೂನಿಟ್)\s*(?:is|of|=|:|es|de)?\s*(\d+(?:\.\d+)?)/i;
// small appliance pictures, drawn inside a card centred at (x,y)
function icon(c,id,x,y,t,done,on){
  if(id==='geyser'){ c.fillStyle='#eceff1'; rr(c,x-34,y-60,68,110,20); c.fill(); c.fillStyle=on?'#ef5350':'#90a4ae'; c.beginPath(); c.arc(x,y-30,7,0,7); c.fill(); c.fillStyle='#78909c'; c.fillRect(x-4,y+50,8,18); }
  else if(id==='led'||id==='bulb'){ const g=c.createRadialGradient(x,y-14,4,x,y-14,70); g.addColorStop(0,id==='led'?'rgba(255,255,255,0.9)':'rgba(255,224,130,0.9)'); g.addColorStop(1,'rgba(255,224,130,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y-14,70,0,7); c.fill();
    c.fillStyle=id==='led'?'#fafafa':'#ffe082'; c.beginPath(); c.arc(x,y-20,30,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(x-14,y+6,28,26);
    if(id==='bulb'&&!done){ c.strokeStyle='rgba(255,112,67,0.6)'; c.lineWidth=2; for(let k=0;k<3;k++){ const ph=(t*0.8+k/3)%1; c.beginPath(); c.moveTo(x-20+k*20,y-56-30*ph); c.quadraticCurveTo(x-12+k*20,y-64-30*ph,x-20+k*20,y-72-30*ph); c.stroke(); } } }
  else if(id==='ac'){ c.fillStyle='#eceff1'; rr(c,x-70,y-40,140,52,10); c.fill(); c.fillStyle='#b0bec5'; c.fillRect(x-60,y,120,6); c.strokeStyle='rgba(129,212,250,0.9)'; c.lineWidth=3;
    for(let k=0;k<4;k++){ const ph=done?0.5:(t*0.7+k/4)%1; c.beginPath(); c.moveTo(x-48+k*32,y+14+40*ph); c.lineTo(x-40+k*32,y+24+40*ph); c.stroke(); } }
  else if(id==='fan'){ c.save(); c.translate(x,y-10); c.rotate(done?0:t*9); c.fillStyle='#8d6e63'; for(let k=0;k<3;k++){ c.rotate(Math.PI*2/3); c.beginPath(); c.ellipse(0,-30,10,30,0,0,7); c.fill(); } c.fillStyle='#5d4037'; c.beginPath(); c.arc(0,0,9,0,7); c.fill(); c.restore(); }
  else if(id==='phone'){ c.fillStyle='#263238'; rr(c,x-32,y-62,64,118,10); c.fill(); c.fillStyle='#0d47a1'; c.fillRect(x-26,y-52,52,96); const f=clamp(on,0,1); c.fillStyle='#e0e0e0'; c.fillRect(x-12,y-30,24,52); c.fillStyle=f>0.99?'#43a047':'#ffca28'; c.fillRect(x-9,y+19-46*f,18,46*f); c.fillStyle='#e0e0e0'; c.fillRect(x-5,y-34,10,4); }
  else if(id==='charger'){ c.fillStyle='#fafafa'; rr(c,x-28,y-40,56,60,8); c.fill(); c.fillStyle='#9e9e9e'; c.fillRect(x-14,y-56,6,16); c.fillRect(x+8,y-56,6,16); c.strokeStyle='#fafafa'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y+20); c.quadraticCurveTo(x,y+50,x+40,y+50); c.stroke(); }
  else if(id==='house'){ c.fillStyle='#ffcc80'; c.fillRect(x-70,y-20,140,90); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(x-86,y-20); c.lineTo(x,y-80); c.lineTo(x+86,y-20); c.closePath(); c.fill();
    c.fillStyle=on?'#fff59d':'#90a4ae'; c.fillRect(x-50,y,36,30); c.fillRect(x+14,y,36,30); c.fillStyle='#6d4c41'; c.fillRect(x-12,y+30,24,40); }
}
function card(c,x,y,w,h,title,P,col){ c.fillStyle=THEME.panel; rr(c,x,y,w,h,14); c.fill(); c.strokeStyle=col; c.lineWidth=3; c.stroke(); label(c,title,x+w/2,y+22,THEME.ink,14); if(P!=null) label(c,fmt(P)+' W',x+w/2,y+h-22,col,16); }
TB.topic({
id:ID, subj:'phy', ord:9.5, short:"P = V·I · E = P·t",
hint:["volt","amp"],
route:[{re:'\\d\\s*(k?w|watts?|vatios?|वाट|వాట్|வாட்|ವ್ಯಾಟ್|किलोवाट|కిలోవాట్|கிலோவாட்|ಕಿಲೋವ್ಯಾಟ್)(?![a-z·])', s:5},{kw:'eb', s:6}],
formula:'E = P × t',
params:{ P:{l:'p.P',u:'W',min:1,max:5000,step:1}, V:{l:'p.V',u:'V',min:1,max:240,step:0.5,kind:'volt'}, h:{l:'p.h',u:'h',min:0.1,max:24,step:0.1}, days:{l:'p.days',u:'',min:1,max:31,step:1}, rate:{l:'p.rate',u:'',min:0.01,max:50,step:0.01} },
examples:[
  {id:'bill',set:{P:2000,V:230,h:1,days:30,rate:8}},
  {id:'led',set:{P:9,V:230,h:5,days:30,rate:8}},
  {id:'ac',set:{P:1500,V:230,h:8,days:30,rate:8}},
  {id:'phone',set:{P:10,V:5,h:2,days:30,rate:8}},
  {id:'iron',set:{P:1000,V:230,h:0.5,days:30,rate:8}}
],
calc(p){ const I=p.P/p.V, Ed=p.P*p.h/1000, E=Ed*p.days; return {I,Ed,E,cost:E*p.rate,MJ:E*3.6,yr:Ed*365*p.rate}; },
vals(p,r,ex){ const U=tx('u.kwh'); if(ex.id==='iron'){ const Rr=p.V*p.V/p.P; return [[tx('v.I'),fmt(r.I)+' A'],[tx('v.R'),fmt(Rr)+' Ω'],[tx('v.H'),fmt(p.P*60/1000)+' kJ'],[tx('v.Ed'),fmt(r.Ed)+' '+U],[tx('v.cost'),fmt(r.cost)]]; }
  const o=[[tx('v.I'),fmt(r.I)+' A'],[tx('v.Ed'),fmt(r.Ed)+' '+U],[tx('v.E'),fmt(r.E)+' '+U+' = '+fmt(r.MJ)+' MJ'],[tx('v.cost'),fmt(r.cost)],[tx('v.yr'),fmt(r.yr)]];
  const R=REF[ex.id]; if(R){ const E2=R*p.h*p.days/1000; o.push([tx(ex.id+'.ref')+' ('+R+' W)',fmt(E2)+' '+U+' · '+fmt(E2*p.rate)]); } return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), P=fmt(p.P), V=fmt(p.V), h=fmt(p.h), d=fmt(p.days), rt=fmt(p.rate), E=fmt(r.E), out=[];
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const eqc=(a,b)=>a===b?'=':'≈', c2=eqc(fmt(+E.replace(/,/g,'')*p.rate),fmt(r.cost));
  const v={P,V,h,d,rt,E,hrs:S(p.h===1?'hour':'hours'),eq:c2,cost:fmt(r.cost),I:fmt(r.I),J:fmt(p.P*60),kJ:fmt(p.P*60/1000)};
  out.push(S('ex.'+ex.id,v));
  out.push(S('energy'));
  if(ex.id==='iron'){
    out.push(S(r.I>12?'curHi':'curLo',v));
    out.push(S('heat',v));
  }
  out.push(S('units',v));
  out.push(S('cost',v)+(REF[ex.id]?(E2=>' '+S(ex.id==='led'?'refLed':'refAc',{E2:fmt(E2),c2:fmt(E2*p.rate)}))(REF[ex.id]*p.h*p.days/1000):''));
  if(p.V>50) out.push(S('safe'));
  out.push(S(ex.id==='iron'?'tryIron':'try'));
  return out; },
talk(p,r,ex){ const U=tx('u.kwh'), R=REF[ex.id], E2=R?R*p.h*p.days/1000:0;
  const o={P:fmt(p.P),V:fmt(p.V),I:fmt(r.I),kW:fmt(p.P/1000),h:fmt(p.h),d:fmt(p.days),E:fmt(r.E),U,cost:fmt(r.cost),save:fmt(Math.abs(E2-r.E)),saveC:fmt(Math.abs(E2-r.E)*p.rate),fE:fmt(E2),n:fmt(r.Ed>0?1/r.Ed:0)};
  if(ex.id==='iron'){ const Rr=p.V*p.V/p.P, H=r.I*r.I*Rr*60/1000; return [tx('j1',{I:fmt(r.I),R:fmt(Rr),H:fmt(H),V:fmt(p.V),P:fmt(p.P)}),tx('j2'),tx('j3'),tx('t1',o),tx('t2',o)]; }
  return [tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, e=done?1:ease(clamp((t%6)/4,0,1)), U=tx('u.kwh'), R=REF[id];
  sky(c,W,H);
  if(id==='iron'){   // Joule heating: H = I²Rt in the iron's coil; a fuse wire melts if the current is too big
    const Rr=p.V*p.V/p.P, glow=clamp(Math.log10(p.P)/3.7,0.15,1), fl=done?1:0.85+0.15*Math.sin(t*7);
    c.fillStyle=THEME.panel; rr(c,24,36,330,270,14); c.fill(); label(c,tx('iron.o'),189,58,THEME.ink,14);
    c.fillStyle='#90a4ae'; c.beginPath(); c.moveTo(60,240); c.lineTo(300,240); c.quadraticCurveTo(310,170,230,150); c.lineTo(120,150); c.quadraticCurveTo(70,160,60,240); c.closePath(); c.fill();
    c.fillStyle='#455a64'; rr(c,130,110,120,26,10); c.fill(); c.fillRect(150,130,10,24); c.fillRect(220,130,10,24);
    c.fillStyle=`rgba(255,${Math.round(150-80*glow)},40,${0.35+0.6*glow*fl})`; c.beginPath(); c.moveTo(66,236); c.lineTo(294,236); c.lineTo(290,250); c.lineTo(70,250); c.closePath(); c.fill();
    c.strokeStyle=`rgb(255,${Math.round(200-120*glow*fl)},60)`; c.lineWidth=4; c.beginPath(); for(let k=0;k<=16;k++){ const x=90+k*12, y=200+(k%2?-14:14); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
    for(let k=0;k<4;k++){ const ph=((done?0.5:t*0.6)+k/4)%1; c.strokeStyle='rgba(255,255,255,'+(0.7*(1-ph))+')'; c.lineWidth=3; c.beginPath(); const x0=110+k*45; c.moveTo(x0,268+0*ph); c.quadraticCurveTo(x0+10,262-40*ph,x0,250-60*ph); c.stroke(); }
    label(c,'I = '+fmt(r.I)+' A · R = '+fmt(Rr)+' Ω',189,286,THEME.vel,14);
    // the fuse
    c.fillStyle=THEME.panel; rr(c,372,36,250,270,14); c.fill(); label(c,tx('c.fuse'),497,58,THEME.ink,14);
    c.fillStyle='#eceff1'; rr(c,400,140,194,60,10); c.fill(); c.fillStyle='#b0bec5'; c.fillRect(392,160,24,20); c.fillRect(578,160,24,20);
    const melt=r.I>12, wob=done?0:Math.sin(t*5)*2; c.strokeStyle=melt?'#ff7043':'#795548'; c.lineWidth=2.5; c.beginPath(); c.moveTo(416,170); if(melt){ c.lineTo(486,170+wob); c.moveTo(508,170-wob); } c.lineTo(578,170); c.stroke();
    label(c,melt?tx('c.blown'):tx('c.fuseok'),497,232,melt?THEME.force:THEME.good,14); label(c,tx('c.rating')+' 12 A',497,268,THEME.muted,13);
    // heat made in 1 minute
    const Hk=p.P*60/1000, ht=clamp(Math.log10(1+Hk)/Math.log10(1+300),0.03,1)*190*e;
    c.fillStyle=THEME.panel; rr(c,640,36,140,270,14); c.fill(); c.fillStyle=THEME.grid; c.fillRect(682,80,56,190); c.fillStyle=THEME.force; c.fillRect(682,270-ht,56,ht);
    label(c,'H = '+fmt(Hk*e)+' kJ',710,60,THEME.force,14); label(c,tx('c.min1'),710,288,THEME.ink,13);
    readout(c,['H = I² · R · t','= '+fmt(r.I)+'² × '+fmt(Rr)+' × 60 s','= '+fmt(Hk)+' kJ'],24,330);
    c.fillStyle=THEME.panel; rr(c,240,330,540,170,14); c.fill(); label(c,tx('c.uses'),510,352,THEME.ink,14);
    c.save(); c.font='46px '+CF; c.textAlign='center'; c.textBaseline='middle'; ['🍞','🫖','💡','♨️','🔌'].forEach((em,k)=>{ const bob=done?0:Math.sin(t*2+k)*3; c.fillText(em,300+k*105,425+bob); }); c.restore();
    return;
  }
  const main={bill:'geyser',led:'led',ac:'ac',phone:'phone'}[id], other={bill:'house',led:'bulb',ac:'fan',phone:'charger'}[id];
  card(c,24,36,200,270,tx(id+'.o'),p.P,THEME.gold); icon(c,main,124,170,t,done,id==='phone'?e:1);
  label(c,'I = '+fmt(r.I)+' A',124,244,THEME.vel,15);
  if(R){ card(c,236,36,200,270,tx(id+'.ref'),R,THEME.muted); icon(c,other,336,170,t,done,1); label(c,'I = '+fmt(R/p.V)+' A',336,244,THEME.vel,15); }
  else { card(c,236,36,200,270,tx('c.'+other),null,THEME.muted); icon(c,other,336,175,t,done,1); }
  // the kWh meter: disc speed follows the power, the counter runs up to the energy used
  const mx=470, my=36; c.fillStyle='#37474f'; rr(c,mx,my,160,270,14); c.fill(); c.fillStyle='#eceff1'; rr(c,mx+16,my+40,128,60,8); c.fill();
  c.save(); c.font='800 22px '+CF; c.fillStyle='#212121'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(r.E*e,1),mx+80,my+70,120); c.restore();
  label(c,U,mx+80,my+116,'#eceff1',14); label(c,tx('c.meter'),mx+80,my+18,'#eceff1',14);
  const sp=0.6+1.6*Math.log10(1+p.P)/3.7, ang=done?0:t*sp*4; c.fillStyle='#cfd8dc'; c.beginPath(); c.ellipse(mx+80,my+190,56,14,0,0,7); c.fill();
  c.fillStyle='#d32f2f'; const dx=56*Math.cos(ang), dy=14*Math.sin(ang); c.beginPath(); c.arc(mx+80+dx,my+190+dy,5,0,7); c.fill();
  label(c,'P = '+fmt(p.P)+' W',mx+80,my+240,THEME.gold,15);
  // the bill slip
  const bx=650, by=36; c.fillStyle='#fffde7'; rr(c,bx,by,286,270,12); c.fill(); c.strokeStyle='#bdbdbd'; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(bx+14,by+120); c.lineTo(bx+272,by+120); c.stroke(); c.setLineDash([]);
  c.save(); c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#37474f'; c.font='800 16px '+CF; c.fillText(tx('c.bill'),bx+143,by+24,260);
  c.font='800 30px '+CF; c.fillStyle='#1565c0'; c.fillText(fmt(r.E*e)+' '+U,bx+143,by+74,260);
  c.font='800 15px '+CF; c.fillStyle='#616161'; c.fillText(fmt(p.h)+' h × '+fmt(p.days)+' · '+fmt(p.rate)+' / '+U,bx+143,by+146,260);
  c.font='800 16px '+CF; c.fillStyle='#37474f'; c.fillText(tx('c.cost'),bx+143,by+186,260); c.font='800 34px '+CF; c.fillStyle='#2e7d32'; c.fillText(fmt(r.cost*e),bx+143,by+228,260); c.restore();
  readout(c,['P = V × I = '+fmt(p.V)+' V × '+fmt(r.I)+' A = '+fmt(p.P)+' W','E = P × t = '+fmt(p.P/1000)+' kW × '+fmt(p.h*p.days)+' h = '+fmt(r.E)+' '+U,tx('c.cost')+' = '+fmt(r.E)+' × '+fmt(p.rate)+' = '+fmt(r.cost)],24,330);
  if(R){ const E2=R*p.h*p.days/1000, dE=E2-r.E; label(c,tx(dE>=0?'c.save':'c.more')+': '+fmt(Math.abs(dE))+' '+U+' · '+fmt(Math.abs(dE)*p.rate),700,470,dE>=0?THEME.good:THEME.force,16); }
  else if(id==='phone') label(c,tx('c.full')+': '+fmt(p.h)+' h',700,470,THEME.good,16);
  else label(c,tx('c.safe'),700,470,THEME.force,15);
},
problems(p,r,ex){
  const U=tx('u.kwh'), Rj=p.V*p.V/p.P;
  const cur=ex.id==='iron'?{from:true,q:tx('q1j',{P:fmt(p.P),V:fmt(p.V)}),steps:[`I = P ÷ V = ${fmt(p.P)} ÷ ${fmt(p.V)} = ${fmt(r.I)} A`,`R = V ÷ I = ${fmt(Rj)} Ω`,`H = I²Rt = ${fmt(r.I)}² × ${fmt(Rj)} × 60 = ${fmt(p.P*60)} J`],ans:`I = ${fmt(r.I)} A · R = ${fmt(Rj)} Ω · H = ${fmt(p.P*60/1000)} kJ`}:{from:true,q:tx('q1',{P:fmt(p.P),o:tx(ex.id+'.o'),h:fmt(p.h),d:fmt(p.days),rate:fmt(p.rate),U}),
    steps:[`P = ${fmt(p.P)} W = ${fmt(p.P/1000)} kW`,`E = P × t = ${fmt(p.P/1000)} × ${fmt(p.h)} × ${fmt(p.days)} = ${fmt(r.E)} ${U}`,`${tx('v.cost')} = ${fmt(r.E)} × ${fmt(p.rate)}`],ans:`E = ${fmt(r.E)} ${U} · ${fmt(r.cost)}`};
  const P2=pick([460,920,1150,2300]);
  const q2={q:tx('q2',{P:P2}),steps:['P = V × I → I = P ÷ V',`I = ${P2} ÷ 230`],ans:`I = ${fmt(P2/230)} A`};
  const L3=pick([9,10,12]), h3=pick([4,5,6]), r3=pick([5,8,10]), s3=(60-L3)*h3*30/1000;
  const q3={q:tx('q3',{L:L3,h:h3,r:r3,U}),steps:[`${tx('s3')}: ${60-L3} W`,`E = ${fmt((60-L3)/1000)} kW × ${h3} h × 30 = ${fmt(s3)} ${U}`,`${fmt(s3)} × ${r3}`],ans:`${fmt(s3)} ${U} · ${fmt(s3*r3)}`};
  const I4=pick([1,2,3]), t4=pick([1,2,3]), Wh=5*I4*t4;
  const q4={q:tx('q4',{I:I4,t:t4}),steps:[`P = V × I = 5 × ${I4} = ${5*I4} W`,`E = P × t = ${5*I4} W × ${t4 * 3600} s`],ans:`E = ${fmt(Wh*3600)} J = ${fmt(Wh/1000)} ${U}`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  const K=x.KW, raw=x.raw; let P=null, m;
  WATT.lastIndex=0; while((m=WATT.exec(raw))){ if(P==null) P=+m[1]*(/^k|^किलो|^కిలో|^கிலோ|^ಕಿಲೋ/i.test(m[2])?1000:1); const i=m.index; nums.filter(n=>n.at===i).forEach(n=>n.kind='used'); }
  const hm=HRS.exec(raw); if(hm){ setP('h',+hm[1]); nums.filter(n=>n.at===hm.index).forEach(n=>n.kind='used'); }
  const dm=DAYS.exec(raw); if(dm){ setP('days',+dm[1]); nums.filter(n=>n.at===dm.index).forEach(n=>n.kind='used'); } else if(x.has(q,K.month||[])) setP('days',30,tx('und.month'));
  const rm=RATE1.exec(raw), rm2=rm?null:RATE2.exec(raw); const rv=rm?+rm[1]:rm2?+rm2[2]:null;
  if(rv!=null){ setP('rate',rv); nums.filter(n=>n.v===rv&&!n.kind).forEach(n=>n.kind='used'); }
  const vs=x.byKind('volt'), as=x.byKind('amp'); if(vs[0]) setP('V',vs[0].v*vs[0].f);
  if(P!=null) setP('P',P); else if(vs[0]&&as[0]){ const Pv=vs[0].v*vs[0].f*as[0].v*as[0].f; setP('P',Pv,tx('und.vi',{V:fmt(vs[0].v*vs[0].f),I:fmt(as[0].v*as[0].f),P:fmt(Pv)})); }
},
tests:[
  ["en","home electricity bill: 2000 W for 1 h a day for 30 days at 8 per unit","bill",{"P":2000,"h":1,"days":30,"rate":8}],
  ["en","9 W LED bulb on 5 hours a day for 30 days","led",{"P":9,"h":5,"days":30}],
  ["en","electric iron 1000 W at 230 V: heating effect, heat in one minute","iron",{"P":1000,"V":230}],
  ["es","plancha eléctrica de 1000 W a 230 V: efecto térmico de la corriente","iron",{"P":1000,"V":230}],
  ["hi","1000 W की बिजली की इस्त्री 230 V पर: धारा का तापीय प्रभाव","iron",{"P":1000,"V":230}],
  ["te","1000 W విద్యుత్ ఇస్త్రీ పెట్టె 230 V వద్ద: విద్యుత్ ఉష్ణ ఫలితం","iron",{"P":1000,"V":230}],
  ["ta","1000 W மின் இஸ்திரிப் பெட்டி 230 V இல்: மின்னோட்டத்தின் வெப்ப விளைவு","iron",{"P":1000,"V":230}],
  ["kn","1000 W ವಿದ್ಯುತ್ ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ 230 V ನಲ್ಲಿ: ವಿದ್ಯುತ್ತಿನ ಉಷ್ಣ ಪರಿಣಾಮ","iron",{"P":1000,"V":230}],
  ["en","1500 W air conditioner for 8 hours a day for a month","ac",{"P":1500,"h":8,"days":30}],
  ["en","phone charger 5 V 2 A for 2 hours a day","phone",{"P":10,"V":5,"h":2}],
  ["es","foco LED de 9 W encendido 5 horas al día durante 30 días","led",{"P":9,"h":5,"days":30}],
  ["es","factura de luz: 2000 W durante 1 hora al día, 30 días, 6 por kWh","bill",{"P":2000,"h":1,"days":30,"rate":6}],
  ["hi","1500 वाट का एसी रोज़ 8 घंटे, 30 दिन, 8 प्रति यूनिट","ac",{"P":1500,"h":8,"days":30,"rate":8}],
  ["hi","मोबाइल फ़ोन चार्जर 5 वोल्ट 2 A, रोज़ 2 घंटे","phone",{"P":10,"V":5,"h":2}],
  ["te","కరెంటు బిల్లు: 2000 వాట్ గీజర్ రోజుకు 1 గంట, 30 రోజులు, యూనిట్‌కు 8","bill",{"P":2000,"h":1,"days":30,"rate":8}],
  ["te","9 వాట్ ఎల్ఈడీ బల్బు రోజుకు 5 గంటలు వెలుగుతుంది","led",{"P":9,"h":5}],
  ["ta","9 வாட் எல்இடி விளக்கு தினமும் 5 மணி நேரம், 30 நாட்கள்","led",{"P":9,"h":5,"days":30}],
  ["ta","1500 வாட் ஏசி தினமும் 8 மணி நேரம் ஓடுகிறது","ac",{"P":1500,"h":8}],
  ["kn","ಫೋನ್ ಚಾರ್ಜರ್ 5 ವೋಲ್ಟ್ 2 A ದಿನಕ್ಕೆ 2 ಗಂಟೆ","phone",{"P":10,"V":5,"h":2}],
  ["kn","ವಿದ್ಯುತ್ ಬಿಲ್: 2000 ವ್ಯಾಟ್ ಗೀಸರ್ ದಿನಕ್ಕೆ 1 ಗಂಟೆ, 30 ದಿನ","bill",{"P":2000,"h":1,"days":30}]
],
i18n:{
 en:{
  "sw.hour":"hour","sw.hours":"hours","sw.ex.bill":"A {P} W geyser (water heater) runs {h} {hrs} a day for {d} days. Watts (W) say how fast it uses energy.","sw.ex.led":"An LED bulb of {P} W is on {h} {hrs} a day for {d} days. Watts (W) say how fast it uses energy.","sw.ex.ac":"An air conditioner of {P} W runs {h} {hrs} a day for {d} days. Watts (W) say how fast it uses energy.","sw.ex.phone":"A phone charger of {P} W is plugged in {h} {hrs} a day for {d} days. Watts (W) say how fast it uses energy.","sw.ex.iron":"An electric iron of {P} W runs on {V} V (volts: the electric push), {h} {hrs} a day.","sw.energy":"<b>Energy used = power × time.</b> The bill counts energy in <b>units</b>: 1 unit (kWh) is 1,000 W working for 1 hour.","sw.curHi":"Current = power ÷ volts = {P} ÷ {V} = <b>{I} A</b> (amperes: how much electricity flows). That is more than the fuse's 12 A, so the thin fuse wire <b>melts</b> and cuts the power. That keeps the wires from overheating.","sw.curLo":"Current = power ÷ volts = {P} ÷ {V} = <b>{I} A</b> (amperes: how much electricity flows). That is below the fuse's 12 A, so the fuse is safe.","sw.heat":"All that energy becomes heat in the coil: in 1 minute, {P} × 60 seconds = {J} J = <b>{kJ} kJ</b> (kilojoules: thousands of joules) of heat.","sw.units":"Units = {P} ÷ 1,000 × {h} {hrs} × {d} days = <b>{E} units</b>.","sw.cost":"Cost = {E} × {rt} (price of one unit) {eq} <b>{cost}</b>.","sw.refLed":"The old 60 W bulb would use {E2} units instead, costing {c2}.","sw.refAc":"The 75 W ceiling fan would use {E2} units instead, costing {c2}.","sw.safe":"Mains electricity can kill: read the meter from outside only, and leave wiring to a licensed electrician.","sw.tryIron":"Try it: raise the power slider and watch the fuse: above 12 A it melts.","sw.try":"Try it: change the hours a day slider and watch the meter and the bill change.",
  "name":"Electric Power & Energy Bills",
  "c.uses":"uses: toaster, kettle, bulb, heater, fuse",
  "ex.iron":"👕 Electric iron: heating effect H = I²Rt","iron.o":"electric iron","v.R":"resistance R = V² ÷ P","v.H":"heat in 1 minute H = I²Rt","j1":"Joule's law of heating: H = I²Rt. This {P} W iron on {V} V draws I = {I} A and its coil has R = V² ÷ P = {R} Ω, so in 1 minute it makes H = {H} kJ of heat.","j2":"Uses of the heating effect: electric iron, toaster, kettle, room heater and the tungsten filament of an old bulb, which glows white-hot. A fuse is a short thin wire with a low melting point: if too much current flows it melts and breaks the circuit.","j3":"Ask: if the current through the same coil doubles, how much more heat is made? (4 times, because H ∝ I².)","q1j":"On the board: a {P} W electric iron works on {V} V. Find the current, the resistance of its coil and the heat it makes in 1 minute.","c.fuse":"fuse","c.blown":"fuse melts!","c.fuseok":"fuse safe","c.rating":"rating","c.min1":"in 1 minute",
  "fsub":"P = V × I (watts) · E = P × t · 1 unit on the bill = 1 kWh = 1 kW for 1 hour = 3.6 MJ · cost = units × price of one unit",
  "idea":"Power is how fast an appliance uses energy. Energy used = power × time, and the electricity bill counts it in units of 1 kWh. A high-power appliance or a long running time means more units and a bigger bill.",
  "p.P":"power P","p.V":"voltage V","p.h":"hours a day","p.days":"number of days","p.rate":"price of one unit (kWh)",
  "ex.bill":"🧾 Home electricity bill","ex.led":"💡 LED vs old bulb","ex.ac":"❄️ AC vs fan: cost a month","ex.phone":"📱 Charging a phone",
  "bill.o":"geyser","led.o":"LED bulb","ac.o":"air conditioner","phone.o":"phone charger",
  "led.ref":"old filament bulb","ac.ref":"ceiling fan",
  "u.kwh":"kWh",
  "v.I":"current I = P ÷ V","v.Ed":"energy a day","v.E":"energy used","v.cost":"cost (units × price)","v.yr":"cost for a whole year",
  "t1":"P = V × I, so the current is I = P ÷ V = {P} ÷ {V} = {I} A.",
  "t2":"Energy = power × time: E = {kW} kW × {h} h × {d} = {E} {U} (units). That costs {cost}.",
  "t3.bill":"Ask: which uses more units: a 2000 W geyser for 15 minutes or a 100 W TV for 5 hours? (Both 0.5 kWh.)",
  "t3.led":"Ask: the LED gives about the same light as a 60 W bulb. Where does the old bulb's extra energy go? (It heats the room.)",
  "t3.ac":"Ask: why does an AC use so many more units than a fan?",
  "t3.phone":"Ask: how many days of phone charging does one unit (1 kWh) pay for?",
  "t4.bill":"Geysers, irons and heaters have the highest power at home. Read the meter from outside only; never open it or touch the wiring.",
  "t4.led":"Swapping the old bulb for this LED saves {save} {U} and {saveC} every {d} days.",
  "t4.ac":"In the same time the fan uses only {fE} {U}. Setting the AC a little warmer, or using it with a fan, cuts the units.",
  "t4.phone":"A day of charging uses so little that one unit lasts about {n} days. Unplug the charger when the phone is full.",
  "q1":"On the board: a {P} W {o} runs {h} h a day for {d} days. One unit ({U}) costs {rate}. How many units does it use, and what does it cost?",
  "q2":"An appliance is marked {P} W, 230 V. What current does it take?",
  "q3":"A {L} W LED replaces a 60 W bulb, used {h} h a day for 30 days. One unit ({U}) costs {r}. How many units and how much money are saved?",
  "q4":"A phone charges at 5 V and {I} A for {t} h. How much energy does it use?",
  "s3":"power saved = 60 − LED",
  "und.month":"a month → 30 days","und.vi":"{V} V × {I} A → P = {P} W",
  "c.meter":"energy meter","c.bill":"bill this period","c.cost":"cost","c.save":"saving","c.more":"extra","c.house":"home","c.charger":"charger","c.full":"time on charge","c.safe":"⚠ never touch mains wiring"
 },
 es:{
  "sw.hour":"hora","sw.hours":"horas","sw.ex.bill":"Un calentador de agua de {P} W funciona {h} {hrs} al día durante {d} días. Los vatios (W) dicen qué tan rápido usa energía.","sw.ex.led":"Un foco LED de {P} W está encendido {h} {hrs} al día durante {d} días. Los vatios (W) dicen qué tan rápido usa energía.","sw.ex.ac":"Un aire acondicionado de {P} W funciona {h} {hrs} al día durante {d} días. Los vatios (W) dicen qué tan rápido usa energía.","sw.ex.phone":"Un cargador de celular de {P} W está enchufado {h} {hrs} al día durante {d} días. Los vatios (W) dicen qué tan rápido usa energía.","sw.ex.iron":"Una plancha eléctrica de {P} W funciona con {V} V (voltios: el empuje eléctrico), {h} {hrs} al día.","sw.energy":"<b>Energía usada = potencia × tiempo.</b> La factura cuenta la energía en <b>unidades</b>: 1 unidad (kWh) es 1,000 W trabajando durante 1 hora.","sw.curHi":"Corriente = potencia ÷ voltios = {P} ÷ {V} = <b>{I} A</b> (amperios: cuánta electricidad pasa). Es más que los 12 A del fusible, así que el hilo fino del fusible se <b>funde</b> y corta la luz. Así los cables no se sobrecalientan.","sw.curLo":"Corriente = potencia ÷ voltios = {P} ÷ {V} = <b>{I} A</b> (amperios: cuánta electricidad pasa). Es menos que los 12 A del fusible, así que el fusible aguanta.","sw.heat":"Toda esa energía se vuelve calor en la resistencia: en 1 minuto, {P} × 60 segundos = {J} J = <b>{kJ} kJ</b> (kilojulios: miles de julios) de calor.","sw.units":"Unidades = {P} ÷ 1,000 × {h} {hrs} × {d} días = <b>{E} unidades</b>.","sw.cost":"Costo = {E} × {rt} (precio de una unidad) {eq} <b>{cost}</b>.","sw.refLed":"El foco antiguo de 60 W usaría {E2} unidades, con un costo de {c2}.","sw.refAc":"El ventilador de techo de 75 W usaría {E2} unidades, con un costo de {c2}.","sw.safe":"La corriente de la casa puede matar: lee el medidor solo desde fuera y deja los cables a un electricista con licencia.","sw.tryIron":"Pruébalo: sube el control de potencia y mira el fusible: por encima de 12 A se funde.","sw.try":"Pruébalo: cambia el control de horas al día y mira cómo cambian el medidor y la factura.",
  "name":"Potencia eléctrica y factura de luz",
  "c.uses":"usos: tostadora, hervidor, bombilla, calefactor, fusible",
  "ex.iron":"👕 Plancha eléctrica: efecto térmico H = I²Rt","iron.o":"plancha eléctrica","v.R":"resistencia R = V² ÷ P","v.H":"calor en 1 minuto H = I²Rt","j1":"Ley de Joule: H = I²Rt. Esta plancha de {P} W a {V} V toma I = {I} A y su resistencia es R = V² ÷ P = {R} Ω, así que en 1 minuto produce H = {H} kJ de calor.","j2":"Usos del efecto térmico: plancha, tostadora, hervidor, calefactor y el filamento de tungsteno de una bombilla antigua, que brilla al rojo blanco. Un fusible es un hilo corto y fino de bajo punto de fusión: si pasa demasiada corriente se funde y abre el circuito.","j3":"Pregunta: si la corriente por la misma resistencia se duplica, ¿cuánto calor más se produce? (4 veces, porque H ∝ I².)","q1j":"En la pizarra: una plancha de {P} W funciona a {V} V. Halla la corriente, la resistencia y el calor que produce en 1 minuto.","c.fuse":"fusible","c.blown":"¡se funde!","c.fuseok":"fusible bien","c.rating":"valor","c.min1":"en 1 minuto",
  "fsub":"P = V × I (vatios) · E = P × t · 1 unidad de la factura = 1 kWh = 1 kW durante 1 hora = 3.6 MJ · costo = unidades × precio de una unidad",
  "idea":"La potencia es la rapidez con que un aparato usa energía. Energía usada = potencia × tiempo, y la factura la cuenta en unidades de 1 kWh. Más potencia o más horas de uso significan más unidades y una factura mayor.",
  "p.P":"potencia P","p.V":"voltaje V","p.h":"horas al día","p.days":"número de días","p.rate":"precio de una unidad (kWh)",
  "ex.bill":"🧾 Factura de luz de la casa","ex.led":"💡 LED o foco antiguo","ex.ac":"❄️ Aire acondicionado o ventilador: costo al mes","ex.phone":"📱 Cargar un celular",
  "bill.o":"calentador de agua","led.o":"foco LED","ac.o":"aire acondicionado","phone.o":"cargador de celular",
  "led.ref":"foco incandescente","ac.ref":"ventilador de techo",
  "u.kwh":"kW·h",
  "v.I":"corriente I = P ÷ V","v.Ed":"energía por día","v.E":"energía usada","v.cost":"costo (unidades × precio)","v.yr":"costo de todo un año",
  "t1":"P = V × I, así que la corriente es I = P ÷ V = {P} ÷ {V} = {I} A.",
  "t2":"Energía = potencia × tiempo: E = {kW} kW × {h} h × {d} = {E} {U} (unidades). Eso cuesta {cost}.",
  "t3.bill":"Pregunta: ¿qué gasta más unidades: un calentador de 2000 W durante 15 minutos o una TV de 100 W durante 5 horas? (Ambos 0.5 kWh.)",
  "t3.led":"Pregunta: el LED da más o menos la misma luz que un foco de 60 W. ¿A dónde va la energía extra del foco antiguo? (Calienta el cuarto.)",
  "t3.ac":"Pregunta: ¿por qué un aire acondicionado gasta tantas más unidades que un ventilador?",
  "t3.phone":"Pregunta: ¿cuántos días de carga del celular paga una unidad (1 kWh)?",
  "t4.bill":"Calentadores, planchas y estufas eléctricas tienen la mayor potencia de la casa. Lee el medidor solo desde fuera; nunca lo abras ni toques los cables.",
  "t4.led":"Cambiar el foco antiguo por este LED ahorra {save} {U} y {saveC} cada {d} días.",
  "t4.ac":"En el mismo tiempo el ventilador usa solo {fE} {U}. Poner el aire un poco más cálido, o usarlo con un ventilador, reduce las unidades.",
  "t4.phone":"Un día de carga gasta tan poco que una unidad dura unos {n} días. Desenchufa el cargador cuando el celular esté lleno.",
  "q1":"En la pizarra: un {o} de {P} W funciona {h} h al día durante {d} días. Una unidad ({U}) cuesta {rate}. ¿Cuántas unidades usa y cuánto cuesta?",
  "q2":"Un aparato dice {P} W, 230 V. ¿Qué corriente toma?",
  "q3":"Un LED de {L} W reemplaza un foco de 60 W y se usa {h} h al día durante 30 días. Una unidad ({U}) cuesta {r}. ¿Cuántas unidades y cuánto dinero se ahorran?",
  "q4":"Un celular se carga a 5 V y {I} A durante {t} h. ¿Cuánta energía usa?",
  "s3":"potencia ahorrada = 60 − LED",
  "und.month":"un mes → 30 días","und.vi":"{V} V × {I} A → P = {P} W",
  "c.meter":"medidor de luz","c.bill":"factura del periodo","c.cost":"costo","c.save":"ahorro","c.more":"gasto extra","c.house":"casa","c.charger":"cargador","c.full":"tiempo de carga","c.safe":"⚠ nunca toques los cables de la red"
 },
 hi:{
  "sw.hour":"घंटा","sw.hours":"घंटे","sw.ex.bill":"{P} W का एक गीज़र (पानी गरम करने वाला) {d} दिनों तक रोज़ {h} {hrs} चलता है। वाट (W) बताते हैं कि वह कितनी तेज़ी से ऊर्जा लेता है।","sw.ex.led":"{P} W का एक एलईडी बल्ब {d} दिनों तक रोज़ {h} {hrs} जलता है। वाट (W) बताते हैं कि वह कितनी तेज़ी से ऊर्जा लेता है।","sw.ex.ac":"{P} W का एक एसी {d} दिनों तक रोज़ {h} {hrs} चलता है। वाट (W) बताते हैं कि वह कितनी तेज़ी से ऊर्जा लेता है।","sw.ex.phone":"{P} W का एक फ़ोन चार्जर {d} दिनों तक रोज़ {h} {hrs} लगा रहता है। वाट (W) बताते हैं कि वह कितनी तेज़ी से ऊर्जा लेता है।","sw.ex.iron":"{P} W की एक बिजली की इस्त्री {V} V (वोल्ट: बिजली का धक्का) पर रोज़ {h} {hrs} चलती है।","sw.energy":"<b>खर्च हुई ऊर्जा = शक्ति × समय।</b> बिल ऊर्जा को <b>यूनिट</b> में गिनता है: 1 यूनिट (kWh) मतलब 1,000 W का 1 घंटे तक काम करना।","sw.curHi":"धारा = शक्ति ÷ वोल्ट = {P} ÷ {V} = <b>{I} A</b> (एम्पियर: कितनी बिजली बहती है)। यह फ़्यूज़ के 12 A से ज़्यादा है, इसलिए फ़्यूज़ का पतला तार <b>पिघल</b> जाता है और बिजली काट देता है। इससे तार ज़्यादा गरम होने से बचते हैं।","sw.curLo":"धारा = शक्ति ÷ वोल्ट = {P} ÷ {V} = <b>{I} A</b> (एम्पियर: कितनी बिजली बहती है)। यह फ़्यूज़ के 12 A से कम है, इसलिए फ़्यूज़ सुरक्षित है।","sw.heat":"यह सारी ऊर्जा कुंडली में ऊष्मा बन जाती है: 1 मिनट में {P} × 60 सेकंड = {J} J = <b>{kJ} kJ</b> (किलोजूल: हज़ारों जूल) ऊष्मा।","sw.units":"यूनिट = {P} ÷ 1,000 × {h} {hrs} × {d} दिन = <b>{E} यूनिट</b>।","sw.cost":"खर्च = {E} × {rt} (एक यूनिट का दाम) {eq} <b>{cost}</b>।","sw.refLed":"पुराना 60 W का बल्ब इसकी जगह {E2} यूनिट लेता, जिसका खर्च {c2} होता।","sw.refAc":"75 W का छत का पंखा इसकी जगह {E2} यूनिट लेता, जिसका खर्च {c2} होता।","sw.safe":"घर की बिजली जान ले सकती है: मीटर सिर्फ़ बाहर से पढ़िए, और तारों का काम लाइसेंस वाले बिजली मिस्त्री पर छोड़िए।","sw.tryIron":"करके देखिए: शक्ति का स्लाइडर बढ़ाइए और फ़्यूज़ देखिए: 12 A से ऊपर वह पिघल जाता है।","sw.try":"करके देखिए: रोज़ के घंटे वाला स्लाइडर बदलिए और मीटर व बिल को बदलते देखिए।",
  "name":"विद्युत शक्ति और बिजली का बिल",
  "c.uses":"उपयोग: टोस्टर, केतली, बल्ब, हीटर, फ़्यूज़",
  "ex.iron":"👕 बिजली की इस्त्री: तापीय प्रभाव H = I²Rt","iron.o":"बिजली की इस्त्री","v.R":"प्रतिरोध R = V² ÷ P","v.H":"1 मिनट में ऊष्मा H = I²Rt","j1":"जूल का तापन नियम: H = I²Rt। {V} V पर चलने वाली यह {P} W इस्त्री I = {I} A धारा लेती है और उसकी कुंडली का प्रतिरोध R = V² ÷ P = {R} Ω है, इसलिए 1 मिनट में यह H = {H} kJ ऊष्मा बनाती है।","j2":"तापीय प्रभाव के उपयोग: इस्त्री, टोस्टर, केतली, रूम हीटर और पुराने बल्ब का टंगस्टन तंतु, जो सफ़ेद-गरम होकर चमकता है। फ़्यूज़ कम गलनांक वाला छोटा पतला तार है: बहुत अधिक धारा बहने पर वह पिघलकर परिपथ तोड़ देता है।","j3":"पूछिए: उसी कुंडली में धारा दोगुनी हो जाए तो ऊष्मा कितनी गुनी बनेगी? (4 गुनी, क्योंकि H ∝ I²।)","q1j":"बोर्ड पर: {P} W की बिजली की इस्त्री {V} V पर चलती है। धारा, कुंडली का प्रतिरोध और 1 मिनट में बनी ऊष्मा निकालिए।","c.fuse":"फ़्यूज़","c.blown":"फ़्यूज़ पिघला!","c.fuseok":"फ़्यूज़ सुरक्षित","c.rating":"क्षमता","c.min1":"1 मिनट में",
  "fsub":"P = V × I (वाट) · E = P × t · बिल की 1 यूनिट = 1 kW·h = 1 kW एक घंटे तक = 3.6 MJ · खर्च = यूनिट × एक यूनिट का दाम",
  "idea":"शक्ति बताती है कि कोई उपकरण कितनी तेज़ी से ऊर्जा लेता है। खर्च हुई ऊर्जा = शक्ति × समय, और बिजली का बिल इसे 1 kW·h की यूनिटों में गिनता है। अधिक शक्ति या अधिक देर चलने का अर्थ है अधिक यूनिट और बड़ा बिल।",
  "p.P":"शक्ति P","p.V":"विभवांतर V","p.h":"रोज़ के घंटे","p.days":"दिनों की संख्या","p.rate":"एक यूनिट (kW·h) का दाम",
  "ex.bill":"🧾 घर का बिजली बिल","ex.led":"💡 एलईडी बनाम पुराना बल्ब","ex.ac":"❄️ एसी बनाम पंखा: महीने का खर्च","ex.phone":"📱 फ़ोन चार्ज करना",
  "bill.o":"गीज़र","led.o":"एलईडी बल्ब","ac.o":"एसी","phone.o":"फ़ोन चार्जर",
  "led.ref":"पुराना तंतु बल्ब","ac.ref":"छत का पंखा",
  "u.kwh":"kW·h",
  "v.I":"विद्युत धारा I = P ÷ V","v.Ed":"रोज़ की ऊर्जा","v.E":"खर्च हुई ऊर्जा","v.cost":"खर्च (यूनिट × दाम)","v.yr":"पूरे साल का खर्च",
  "t1":"P = V × I, इसलिए धारा I = P ÷ V = {P} ÷ {V} = {I} A।",
  "t2":"ऊर्जा = शक्ति × समय: E = {kW} kW × {h} h × {d} = {E} {U} (यूनिट)। इसका खर्च {cost} है।",
  "t3.bill":"पूछिए: कौन ज़्यादा यूनिट लेगा: 15 मिनट चला 2000 W का गीज़र या 5 घंटे चला 100 W का टीवी? (दोनों 0.5 kW·h।)",
  "t3.led":"पूछिए: एलईडी लगभग 60 W बल्ब जितनी रोशनी देता है। पुराने बल्ब की अतिरिक्त ऊर्जा कहाँ जाती है? (कमरा गरम करती है।)",
  "t3.ac":"पूछिए: एसी पंखे से इतनी ज़्यादा यूनिट क्यों लेता है?",
  "t3.phone":"पूछिए: एक यूनिट (1 kW·h) से कितने दिन फ़ोन चार्ज हो सकता है?",
  "t4.bill":"घर में गीज़र, इस्त्री और हीटर की शक्ति सबसे अधिक होती है। मीटर केवल बाहर से पढ़ें; उसे कभी न खोलें और तारों को न छुएँ।",
  "t4.led":"पुराने बल्ब की जगह यह एलईडी लगाने से हर {d} दिन में {save} {U} और {saveC} की बचत होती है।",
  "t4.ac":"इतने ही समय में पंखा केवल {fE} {U} लेता है। एसी को थोड़ा कम ठंडा रखने या पंखे के साथ चलाने से यूनिट घटती हैं।",
  "t4.phone":"एक दिन की चार्जिंग इतनी कम ऊर्जा लेती है कि एक यूनिट लगभग {n} दिन चलती है। फ़ोन भर जाए तो चार्जर निकाल दें।",
  "q1":"बोर्ड पर: {P} W का {o} रोज़ {h} h, {d} दिन चलता है। एक यूनिट ({U}) का दाम {rate} है। कितनी यूनिट खर्च होंगी और कितना खर्च आएगा?",
  "q2":"एक उपकरण पर {P} W, 230 V लिखा है। वह कितनी धारा लेता है?",
  "q3":"{L} W का एलईडी 60 W के बल्ब की जगह लगाया गया, रोज़ {h} h, 30 दिन। एक यूनिट ({U}) का दाम {r} है। कितनी यूनिट और कितने पैसे बचे?",
  "q4":"एक फ़ोन 5 V और {I} A पर {t} h चार्ज होता है। वह कितनी ऊर्जा लेता है?",
  "s3":"बची शक्ति = 60 − एलईडी",
  "und.month":"एक महीना → 30 दिन","und.vi":"{V} V × {I} A → P = {P} W",
  "c.meter":"बिजली मीटर","c.bill":"इस अवधि का बिल","c.cost":"खर्च","c.save":"बचत","c.more":"अतिरिक्त","c.house":"घर","c.charger":"चार्जर","c.full":"चार्जिंग का समय","c.safe":"⚠ बिजली के तार कभी न छुएँ"
 },
 te:{
  "sw.hour":"గంట","sw.hours":"గంటలు","sw.ex.bill":"{P} W గీజర్ (నీళ్లు వేడిచేసేది) {d} రోజుల పాటు రోజుకు {h} {hrs} నడుస్తుంది. వాట్లు (W) అది శక్తిని ఎంత వేగంగా వాడుతుందో చెబుతాయి.","sw.ex.led":"{P} W ఎల్ఈడీ బల్బు {d} రోజుల పాటు రోజుకు {h} {hrs} వెలుగుతుంది. వాట్లు (W) అది శక్తిని ఎంత వేగంగా వాడుతుందో చెబుతాయి.","sw.ex.ac":"{P} W ఏసీ {d} రోజుల పాటు రోజుకు {h} {hrs} నడుస్తుంది. వాట్లు (W) అది శక్తిని ఎంత వేగంగా వాడుతుందో చెబుతాయి.","sw.ex.phone":"{P} W ఫోన్ ఛార్జర్ {d} రోజుల పాటు రోజుకు {h} {hrs} ప్లగ్‌లో ఉంటుంది. వాట్లు (W) అది శక్తిని ఎంత వేగంగా వాడుతుందో చెబుతాయి.","sw.ex.iron":"{P} W విద్యుత్ ఇస్త్రీ పెట్టె {V} V (వోల్టులు: విద్యుత్ తోపు) పై రోజుకు {h} {hrs} పనిచేస్తుంది.","sw.energy":"<b>వాడిన శక్తి = సామర్థ్యం × కాలం.</b> బిల్లు శక్తిని <b>యూనిట్లలో</b> లెక్కిస్తుంది: 1 యూనిట్ (kWh) అంటే 1,000 W 1 గంట పనిచేయడం.","sw.curHi":"విద్యుత్ ప్రవాహం = సామర్థ్యం ÷ వోల్టులు = {P} ÷ {V} = <b>{I} A</b> (ఆంపియర్లు: ఎంత విద్యుత్ ప్రవహిస్తుంది). ఇది ఫ్యూజ్ యొక్క 12 A కంటే ఎక్కువ, కాబట్టి సన్నని ఫ్యూజ్ తీగ <b>కరిగి</b> కరెంటును ఆపేస్తుంది. దీనివల్ల తీగలు ఎక్కువగా వేడెక్కవు.","sw.curLo":"విద్యుత్ ప్రవాహం = సామర్థ్యం ÷ వోల్టులు = {P} ÷ {V} = <b>{I} A</b> (ఆంపియర్లు: ఎంత విద్యుత్ ప్రవహిస్తుంది). ఇది ఫ్యూజ్ యొక్క 12 A కంటే తక్కువ, కాబట్టి ఫ్యూజ్ సురక్షితం.","sw.heat":"ఆ శక్తి అంతా తీగ చుట్టలో ఉష్ణంగా మారుతుంది: 1 నిమిషంలో {P} × 60 సెకన్లు = {J} J = <b>{kJ} kJ</b> (కిలోజౌల్స్: వేల జౌల్స్) ఉష్ణం.","sw.units":"యూనిట్లు = {P} ÷ 1,000 × {h} {hrs} × {d} రోజులు = <b>{E} యూనిట్లు</b>.","sw.cost":"ఖర్చు = {E} × {rt} (ఒక యూనిట్ ధర) {eq} <b>{cost}</b>.","sw.refLed":"పాత 60 W బల్బు అయితే {E2} యూనిట్లు వాడేది, ఖర్చు {c2} అయ్యేది.","sw.refAc":"75 W సీలింగ్ ఫ్యాన్ అయితే {E2} యూనిట్లు వాడేది, ఖర్చు {c2} అయ్యేది.","sw.safe":"ఇంటి కరెంటు ప్రాణం తీయగలదు: మీటర్‌ను బయటి నుంచే చదవండి, వైరింగ్ పనిని లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్‌కే వదిలేయండి.","sw.tryIron":"ప్రయత్నించండి: సామర్థ్యం స్లైడర్ పెంచి ఫ్యూజ్ చూడండి: 12 A దాటితే అది కరుగుతుంది.","sw.try":"ప్రయత్నించండి: రోజుకు గంటలు స్లైడర్ మార్చి మీటర్, బిల్లు మారడం చూడండి.",
  "name":"విద్యుత్ సామర్థ్యం, కరెంటు బిల్లు",
  "c.uses":"ఉపయోగాలు: టోస్టర్, కెటిల్, బల్బు, హీటర్, ఫ్యూజ్",
  "ex.iron":"👕 విద్యుత్ ఇస్త్రీ పెట్టె: ఉష్ణ ఫలితం H = I²Rt","iron.o":"విద్యుత్ ఇస్త్రీ పెట్టె","v.R":"నిరోధం R = V² ÷ P","v.H":"1 నిమిషంలో ఉష్ణం H = I²Rt","j1":"జౌల్ ఉష్ణ నియమం: H = I²Rt. {V} V పై పనిచేసే ఈ {P} W ఇస్త్రీ పెట్టె I = {I} A విద్యుత్ తీసుకుంటుంది, దాని తీగ చుట్ట నిరోధం R = V² ÷ P = {R} Ω, కాబట్టి 1 నిమిషంలో H = {H} kJ ఉష్ణం ఇస్తుంది.","j2":"ఉష్ణ ఫలితం ఉపయోగాలు: ఇస్త్రీ పెట్టె, టోస్టర్, కెటిల్, రూమ్ హీటర్, పాత బల్బులోని టంగ్‌స్టన్ ఫిలమెంట్ (తెల్లగా వేడెక్కి వెలుగుతుంది). ఫ్యూజ్ తక్కువ ద్రవీభవన స్థానం ఉన్న చిన్న సన్నని తీగ: ఎక్కువ విద్యుత్ ప్రవహిస్తే అది కరిగి వలయాన్ని తెంపుతుంది.","j3":"అడగండి: అదే తీగ చుట్టలో విద్యుత్ రెట్టింపైతే ఉష్ణం ఎన్ని రెట్లు అవుతుంది? (4 రెట్లు, ఎందుకంటే H ∝ I².)","q1j":"బోర్డుపై: {P} W విద్యుత్ ఇస్త్రీ పెట్టె {V} V పై పనిచేస్తుంది. విద్యుత్, తీగ చుట్ట నిరోధం, 1 నిమిషంలో వచ్చే ఉష్ణం కనుక్కోండి.","c.fuse":"ఫ్యూజ్","c.blown":"ఫ్యూజ్ కరిగింది!","c.fuseok":"ఫ్యూజ్ సురక్షితం","c.rating":"సామర్థ్యం","c.min1":"1 నిమిషంలో",
  "fsub":"P = V × I (వాట్లు) · E = P × t · బిల్లులో 1 యూనిట్ = 1 kW·h = 1 kW ఒక గంట పాటు = 3.6 MJ · ఖర్చు = యూనిట్లు × ఒక యూనిట్ ధర",
  "idea":"ఒక ఉపకరణం శక్తిని ఎంత వేగంగా వాడుతుందో తెలిపేదే సామర్థ్యం. వాడిన శక్తి = సామర్థ్యం × కాలం, కరెంటు బిల్లు దీన్ని 1 kW·h యూనిట్లలో లెక్కిస్తుంది. ఎక్కువ సామర్థ్యం లేదా ఎక్కువ సేపు వాడకం అంటే ఎక్కువ యూనిట్లు, పెద్ద బిల్లు.",
  "p.P":"సామర్థ్యం P","p.V":"పొటెన్షియల్ భేదం V","p.h":"రోజుకు గంటలు","p.days":"రోజుల సంఖ్య","p.rate":"ఒక యూనిట్ (kW·h) ధర",
  "ex.bill":"🧾 ఇంటి కరెంటు బిల్లు","ex.led":"💡 ఎల్ఈడీ, పాత బల్బు","ex.ac":"❄️ ఏసీ, ఫ్యాన్: నెల ఖర్చు","ex.phone":"📱 ఫోన్ ఛార్జింగ్",
  "bill.o":"గీజర్","led.o":"ఎల్ఈడీ బల్బు","ac.o":"ఏసీ","phone.o":"ఫోన్ ఛార్జర్",
  "led.ref":"పాత ఫిలమెంట్ బల్బు","ac.ref":"సీలింగ్ ఫ్యాన్",
  "u.kwh":"kW·h",
  "v.I":"విద్యుత్ ప్రవాహం I = P ÷ V","v.Ed":"రోజుకు శక్తి","v.E":"వాడిన శక్తి","v.cost":"ఖర్చు (యూనిట్లు × ధర)","v.yr":"ఏడాది మొత్తం ఖర్చు",
  "t1":"P = V × I, కాబట్టి విద్యుత్ ప్రవాహం I = P ÷ V = {P} ÷ {V} = {I} A.",
  "t2":"శక్తి = సామర్థ్యం × కాలం: E = {kW} kW × {h} h × {d} = {E} {U} (యూనిట్లు). దీని ఖర్చు {cost}.",
  "t3.bill":"అడగండి: ఏది ఎక్కువ యూనిట్లు వాడుతుంది: 15 నిమిషాలు నడిచే 2000 W గీజరా, 5 గంటలు నడిచే 100 W టీవీనా? (రెండూ 0.5 kW·h.)",
  "t3.led":"అడగండి: ఎల్ఈడీ దాదాపు 60 W బల్బు అంత వెలుతురు ఇస్తుంది. పాత బల్బు అదనపు శక్తి ఎక్కడికి పోతుంది? (గదిని వేడి చేస్తుంది.)",
  "t3.ac":"అడగండి: ఏసీ ఫ్యాన్ కంటే ఎందుకు చాలా ఎక్కువ యూనిట్లు వాడుతుంది?",
  "t3.phone":"అడగండి: ఒక యూనిట్ (1 kW·h) తో ఎన్ని రోజులు ఫోన్ ఛార్జ్ చేయవచ్చు?",
  "t4.bill":"ఇంట్లో గీజర్, ఇస్త్రీ పెట్టె, హీటర్ల సామర్థ్యం అత్యధికం. మీటర్‌ను బయటి నుండే చదవండి; దాన్ని ఎప్పుడూ తెరవకండి, తీగలను తాకకండి.",
  "t4.led":"పాత బల్బు బదులు ఈ ఎల్ఈడీ పెడితే ప్రతి {d} రోజులకు {save} {U}, {saveC} ఆదా అవుతుంది.",
  "t4.ac":"అదే సమయంలో ఫ్యాన్ {fE} {U} మాత్రమే వాడుతుంది. ఏసీని కొంచెం తక్కువ చల్లదనంలో ఉంచడం లేదా ఫ్యాన్‌తో కలిపి వాడడం యూనిట్లను తగ్గిస్తుంది.",
  "t4.phone":"ఒక రోజు ఛార్జింగ్‌కు చాలా తక్కువ శక్తి కావాలి, ఒక యూనిట్ సుమారు {n} రోజులు వస్తుంది. ఫోన్ నిండగానే ఛార్జర్ తీసేయండి.",
  "q1":"బోర్డుపై: {P} W {o} రోజుకు {h} h చొప్పున {d} రోజులు నడుస్తుంది. ఒక యూనిట్ ({U}) ధర {rate}. ఎన్ని యూనిట్లు వాడుతుంది, ఖర్చు ఎంత?",
  "q2":"ఒక ఉపకరణంపై {P} W, 230 V అని ఉంది. అది ఎంత విద్యుత్ ప్రవాహం తీసుకుంటుంది?",
  "q3":"60 W బల్బు బదులు {L} W ఎల్ఈడీ పెట్టారు, రోజుకు {h} h, 30 రోజులు. ఒక యూనిట్ ({U}) ధర {r}. ఎన్ని యూనిట్లు, ఎంత డబ్బు ఆదా అవుతుంది?",
  "q4":"ఒక ఫోన్ 5 V, {I} A వద్ద {t} h ఛార్జ్ అవుతుంది. అది ఎంత శక్తి వాడుతుంది?",
  "s3":"ఆదా అయిన సామర్థ్యం = 60 − ఎల్ఈడీ",
  "und.month":"ఒక నెల → 30 రోజులు","und.vi":"{V} V × {I} A → P = {P} W",
  "c.meter":"విద్యుత్ మీటర్","c.bill":"ఈ కాలపు బిల్లు","c.cost":"ఖర్చు","c.save":"ఆదా","c.more":"అదనం","c.house":"ఇల్లు","c.charger":"ఛార్జర్","c.full":"ఛార్జింగ్ సమయం","c.safe":"⚠ విద్యుత్ తీగలను ఎప్పుడూ తాకకండి"
 },
 ta:{
  "sw.hour":"மணி நேரம்","sw.hours":"மணி நேரம்","sw.ex.bill":"{P} W கீசர் (நீர் சூடாக்கி) {d} நாட்கள் தினமும் {h} {hrs} இயங்குகிறது. வாட் (W) அது எவ்வளவு வேகமாக ஆற்றலைப் பயன்படுத்துகிறது என்று சொல்கிறது.","sw.ex.led":"{P} W எல்இடி பல்பு {d} நாட்கள் தினமும் {h} {hrs} எரிகிறது. வாட் (W) அது எவ்வளவு வேகமாக ஆற்றலைப் பயன்படுத்துகிறது என்று சொல்கிறது.","sw.ex.ac":"{P} W ஏசி {d} நாட்கள் தினமும் {h} {hrs} இயங்குகிறது. வாட் (W) அது எவ்வளவு வேகமாக ஆற்றலைப் பயன்படுத்துகிறது என்று சொல்கிறது.","sw.ex.phone":"{P} W கைபேசி சார்ஜர் {d} நாட்கள் தினமும் {h} {hrs} செருகப்பட்டிருக்கிறது. வாட் (W) அது எவ்வளவு வேகமாக ஆற்றலைப் பயன்படுத்துகிறது என்று சொல்கிறது.","sw.ex.iron":"{P} W மின் இஸ்திரிப் பெட்டி {V} V (வோல்ட்: மின் தள்ளுவிசை) இல் தினமும் {h} {hrs} இயங்குகிறது.","sw.energy":"<b>பயன்படுத்திய ஆற்றல் = திறன் × நேரம்.</b> மின் கட்டணம் ஆற்றலை <b>யூனிட்டுகளில்</b> கணக்கிடுகிறது: 1 யூனிட் (kWh) என்பது 1,000 W 1 மணி நேரம் வேலை செய்வது.","sw.curHi":"மின்னோட்டம் = திறன் ÷ வோல்ட் = {P} ÷ {V} = <b>{I} A</b> (ஆம்பியர்: எவ்வளவு மின்சாரம் பாய்கிறது). இது உருகியின் 12 A ஐ விட அதிகம், எனவே மெல்லிய உருகிக் கம்பி <b>உருகி</b> மின்சாரத்தைத் துண்டிக்கிறது. இதனால் கம்பிகள் அதிகம் சூடாவதில்லை.","sw.curLo":"மின்னோட்டம் = திறன் ÷ வோல்ட் = {P} ÷ {V} = <b>{I} A</b> (ஆம்பியர்: எவ்வளவு மின்சாரம் பாய்கிறது). இது உருகியின் 12 A ஐ விடக் குறைவு, எனவே உருகி பாதுகாப்பாக உள்ளது.","sw.heat":"அந்த ஆற்றல் முழுவதும் சுருளில் வெப்பமாக மாறுகிறது: 1 நிமிடத்தில் {P} × 60 விநாடி = {J} J = <b>{kJ} kJ</b> (கிலோஜூல்: ஆயிரக்கணக்கான ஜூல்) வெப்பம்.","sw.units":"யூனிட் = {P} ÷ 1,000 × {h} {hrs} × {d} நாட்கள் = <b>{E} யூனிட்</b>.","sw.cost":"செலவு = {E} × {rt} (ஒரு யூனிட் விலை) {eq} <b>{cost}</b>.","sw.refLed":"பழைய 60 W பல்பு என்றால் {E2} யூனிட் பயன்படுத்தும், செலவு {c2} ஆகும்.","sw.refAc":"75 W மின்விசிறி என்றால் {E2} யூனிட் பயன்படுத்தும், செலவு {c2} ஆகும்.","sw.safe":"வீட்டு மின்சாரம் உயிரைப் பறிக்கும்: மீட்டரை வெளியிலிருந்து மட்டும் படியுங்கள், வயரிங் வேலையை உரிமம் பெற்ற மின்பணியாளரிடம் விடுங்கள்.","sw.tryIron":"முயன்று பாருங்கள்: திறன் நகர்த்தியை உயர்த்தி உருகியைப் பாருங்கள்: 12 A க்கு மேல் அது உருகும்.","sw.try":"முயன்று பாருங்கள்: நாளொன்றுக்கு மணி நேரம் நகர்த்தியை மாற்றி, மீட்டரும் கட்டணமும் மாறுவதைப் பாருங்கள்.",
  "name":"மின்திறனும் மின் கட்டணமும்",
  "c.uses":"பயன்கள்: ரொட்டி வாட்டி, கெட்டில், விளக்கு, சூடாக்கி, உருகி",
  "ex.iron":"👕 மின் இஸ்திரிப் பெட்டி: வெப்ப விளைவு H = I²Rt","iron.o":"மின் இஸ்திரிப் பெட்டி","v.R":"மின்தடை R = V² ÷ P","v.H":"1 நிமிடத்தில் வெப்பம் H = I²Rt","j1":"ஜூல் வெப்ப விதி: H = I²Rt. {V} V இல் இயங்கும் இந்த {P} W இஸ்திரிப் பெட்டி I = {I} A மின்னோட்டம் எடுக்கிறது, அதன் சுருளின் மின்தடை R = V² ÷ P = {R} Ω, எனவே 1 நிமிடத்தில் H = {H} kJ வெப்பம் தருகிறது.","j2":"வெப்ப விளைவின் பயன்கள்: இஸ்திரிப் பெட்டி, ரொட்டி வாட்டி, கெட்டில், அறைச் சூடாக்கி, பழைய விளக்கின் டங்ஸ்டன் இழை (வெண்மையாகச் சூடாகி ஒளிரும்). உருகி என்பது குறைந்த உருகுநிலை கொண்ட சிறிய மெல்லிய கம்பி: அதிக மின்னோட்டம் பாய்ந்தால் அது உருகிச் சுற்றைத் துண்டிக்கும்.","j3":"கேளுங்கள்: அதே சுருளில் மின்னோட்டம் இரு மடங்கானால் வெப்பம் எத்தனை மடங்கு? (4 மடங்கு, ஏனெனில் H ∝ I².)","q1j":"பலகையில்: {P} W மின் இஸ்திரிப் பெட்டி {V} V இல் இயங்குகிறது. மின்னோட்டம், சுருளின் மின்தடை, 1 நிமிடத்தில் உண்டாகும் வெப்பம் ஆகியவற்றைக் காண்க.","c.fuse":"உருகி","c.blown":"உருகி உருகியது!","c.fuseok":"உருகி பாதுகாப்பு","c.rating":"தாங்குதிறன்","c.min1":"1 நிமிடத்தில்",
  "fsub":"P = V × I (வாட்) · E = P × t · கட்டணத்தில் 1 யூனிட் = 1 kW·h = 1 kW ஒரு மணி நேரம் = 3.6 MJ · செலவு = யூனிட் × ஒரு யூனிட் விலை",
  "idea":"ஒரு சாதனம் எவ்வளவு வேகமாக ஆற்றலைப் பயன்படுத்துகிறது என்பதே திறன். பயன்படுத்திய ஆற்றல் = திறன் × நேரம்; மின் கட்டணம் அதை 1 kW·h யூனிட்டுகளில் கணக்கிடுகிறது. அதிகத் திறன் அல்லது நீண்ட நேரப் பயன்பாடு என்றால் அதிக யூனிட், பெரிய கட்டணம்.",
  "p.P":"திறன் P","p.V":"மின்னழுத்தம் V","p.h":"நாளொன்றுக்கு மணி நேரம்","p.days":"நாட்களின் எண்ணிக்கை","p.rate":"ஒரு யூனிட் (kW·h) விலை",
  "ex.bill":"🧾 வீட்டு மின் கட்டணம்","ex.led":"💡 எல்இடியும் பழைய பல்பும்","ex.ac":"❄️ ஏசியும் மின்விசிறியும்: மாதச் செலவு","ex.phone":"📱 கைபேசி மின்னேற்றம்",
  "bill.o":"கீசர்","led.o":"எல்இடி பல்பு","ac.o":"ஏசி","phone.o":"கைபேசி சார்ஜர்",
  "led.ref":"பழைய இழை பல்பு","ac.ref":"மின்விசிறி",
  "u.kwh":"kW·h",
  "v.I":"மின்னோட்டம் I = P ÷ V","v.Ed":"நாளொன்றுக்கு ஆற்றல்","v.E":"பயன்படுத்திய ஆற்றல்","v.cost":"செலவு (யூனிட் × விலை)","v.yr":"ஒரு ஆண்டுச் செலவு",
  "t1":"P = V × I, எனவே மின்னோட்டம் I = P ÷ V = {P} ÷ {V} = {I} A.",
  "t2":"ஆற்றல் = திறன் × நேரம்: E = {kW} kW × {h} h × {d} = {E} {U} (யூனிட்). இதன் செலவு {cost}.",
  "t3.bill":"கேளுங்கள்: எது அதிக யூனிட் எடுக்கும்: 15 நிமிடம் ஓடும் 2000 W கீசரா, 5 மணி நேரம் ஓடும் 100 W தொலைக்காட்சியா? (இரண்டும் 0.5 kW·h.)",
  "t3.led":"கேளுங்கள்: எல்இடி ஏறக்குறைய 60 W பல்பு அளவு ஒளி தருகிறது. பழைய பல்பின் கூடுதல் ஆற்றல் எங்கே போகிறது? (அறையைச் சூடாக்குகிறது.)",
  "t3.ac":"கேளுங்கள்: ஏசி மின்விசிறியைவிட ஏன் மிக அதிக யூனிட் எடுக்கிறது?",
  "t3.phone":"கேளுங்கள்: ஒரு யூனிட் (1 kW·h) கொண்டு எத்தனை நாட்கள் கைபேசியை மின்னேற்றலாம்?",
  "t4.bill":"வீட்டில் கீசர், இஸ்திரிப்பெட்டி, ஹீட்டர் ஆகியவற்றின் திறனே அதிகம். மீட்டரை வெளியிலிருந்து மட்டுமே படியுங்கள்; அதைத் திறக்கவோ கம்பிகளைத் தொடவோ கூடாது.",
  "t4.led":"பழைய பல்புக்குப் பதில் இந்த எல்இடி பொருத்தினால் ஒவ்வொரு {d} நாளும் {save} {U}, {saveC} மிச்சம்.",
  "t4.ac":"அதே நேரத்தில் மின்விசிறி {fE} {U} மட்டுமே எடுக்கிறது. ஏசியைச் சற்றுக் குறைவான குளிரில் வைத்தால் அல்லது மின்விசிறியுடன் பயன்படுத்தினால் யூனிட் குறையும்.",
  "t4.phone":"ஒரு நாள் மின்னேற்றத்துக்கு மிகக் குறைந்த ஆற்றலே தேவை; ஒரு யூனிட் சுமார் {n} நாட்கள் வரும். கைபேசி நிரம்பியதும் சார்ஜரை எடுத்துவிடுங்கள்.",
  "q1":"பலகையில்: {P} W {o} நாளொன்றுக்கு {h} h வீதம் {d} நாட்கள் ஓடுகிறது. ஒரு யூனிட் ({U}) விலை {rate}. எத்தனை யூனிட் செலவாகும், செலவு எவ்வளவு?",
  "q2":"ஒரு சாதனத்தில் {P} W, 230 V எனக் குறிக்கப்பட்டுள்ளது. அது எவ்வளவு மின்னோட்டம் எடுக்கும்?",
  "q3":"60 W பல்புக்குப் பதில் {L} W எல்இடி, நாளொன்றுக்கு {h} h, 30 நாட்கள். ஒரு யூனிட் ({U}) விலை {r}. எத்தனை யூனிட்டும் எவ்வளவு பணமும் மிச்சமாகும்?",
  "q4":"ஒரு கைபேசி 5 V, {I} A இல் {t} h மின்னேற்றப்படுகிறது. அது எவ்வளவு ஆற்றல் எடுக்கும்?",
  "s3":"மிச்சத் திறன் = 60 − எல்இடி",
  "und.month":"ஒரு மாதம் → 30 நாட்கள்","und.vi":"{V} V × {I} A → P = {P} W",
  "c.meter":"மின் அளவி","c.bill":"இந்தக் காலக் கட்டணம்","c.cost":"செலவு","c.save":"மிச்சம்","c.more":"கூடுதல்","c.house":"வீடு","c.charger":"சார்ஜர்","c.full":"மின்னேற்ற நேரம்","c.safe":"⚠ மின் கம்பிகளை ஒருபோதும் தொடாதீர்கள்"
 },
 kn:{
  "sw.hour":"ಗಂಟೆ","sw.hours":"ಗಂಟೆ","sw.ex.bill":"{P} W ಗೀಸರ್ (ನೀರು ಕಾಯಿಸುವ ಯಂತ್ರ) {d} ದಿನಗಳ ಕಾಲ ದಿನಕ್ಕೆ {h} {hrs} ಓಡುತ್ತದೆ. ವ್ಯಾಟ್ (W) ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ಶಕ್ತಿಯನ್ನು ಬಳಸುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ.","sw.ex.led":"{P} W ಎಲ್‌ಇಡಿ ಬಲ್ಬ್ {d} ದಿನಗಳ ಕಾಲ ದಿನಕ್ಕೆ {h} {hrs} ಉರಿಯುತ್ತದೆ. ವ್ಯಾಟ್ (W) ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ಶಕ್ತಿಯನ್ನು ಬಳಸುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ.","sw.ex.ac":"{P} W ಎಸಿ {d} ದಿನಗಳ ಕಾಲ ದಿನಕ್ಕೆ {h} {hrs} ಓಡುತ್ತದೆ. ವ್ಯಾಟ್ (W) ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ಶಕ್ತಿಯನ್ನು ಬಳಸುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ.","sw.ex.phone":"{P} W ಫೋನ್ ಚಾರ್ಜರ್ {d} ದಿನಗಳ ಕಾಲ ದಿನಕ್ಕೆ {h} {hrs} ಪ್ಲಗ್‌ನಲ್ಲಿ ಇರುತ್ತದೆ. ವ್ಯಾಟ್ (W) ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ಶಕ್ತಿಯನ್ನು ಬಳಸುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ.","sw.ex.iron":"{P} W ವಿದ್ಯುತ್ ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ {V} V (ವೋಲ್ಟ್: ವಿದ್ಯುತ್ ತಳ್ಳುವಿಕೆ) ನಲ್ಲಿ ದಿನಕ್ಕೆ {h} {hrs} ಕೆಲಸ ಮಾಡುತ್ತದೆ.","sw.energy":"<b>ಬಳಸಿದ ಶಕ್ತಿ = ಸಾಮರ್ಥ್ಯ × ಕಾಲ.</b> ಬಿಲ್ ಶಕ್ತಿಯನ್ನು <b>ಯೂನಿಟ್‌ಗಳಲ್ಲಿ</b> ಎಣಿಸುತ್ತದೆ: 1 ಯೂನಿಟ್ (kWh) ಎಂದರೆ 1,000 W 1 ಗಂಟೆ ಕೆಲಸ ಮಾಡುವುದು.","sw.curHi":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ = ಸಾಮರ್ಥ್ಯ ÷ ವೋಲ್ಟ್ = {P} ÷ {V} = <b>{I} A</b> (ಆಂಪಿಯರ್: ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ). ಇದು ಫ್ಯೂಸ್‌ನ 12 A ಗಿಂತ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ತೆಳುವಾದ ಫ್ಯೂಸ್ ತಂತಿ <b>ಕರಗಿ</b> ವಿದ್ಯುತ್ ಕಡಿತಗೊಳಿಸುತ್ತದೆ. ಇದರಿಂದ ತಂತಿಗಳು ಅತಿಯಾಗಿ ಬಿಸಿಯಾಗುವುದಿಲ್ಲ.","sw.curLo":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ = ಸಾಮರ್ಥ್ಯ ÷ ವೋಲ್ಟ್ = {P} ÷ {V} = <b>{I} A</b> (ಆಂಪಿಯರ್: ಎಷ್ಟು ವಿದ್ಯುತ್ ಹರಿಯುತ್ತದೆ). ಇದು ಫ್ಯೂಸ್‌ನ 12 A ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಫ್ಯೂಸ್ ಸುರಕ್ಷಿತ.","sw.heat":"ಆ ಶಕ್ತಿಯೆಲ್ಲ ಸುರುಳಿಯಲ್ಲಿ ಉಷ್ಣವಾಗುತ್ತದೆ: 1 ನಿಮಿಷದಲ್ಲಿ {P} × 60 ಸೆಕೆಂಡು = {J} J = <b>{kJ} kJ</b> (ಕಿಲೋಜೌಲ್: ಸಾವಿರಾರು ಜೌಲ್) ಉಷ್ಣ.","sw.units":"ಯೂನಿಟ್ = {P} ÷ 1,000 × {h} {hrs} × {d} ದಿನ = <b>{E} ಯೂನಿಟ್</b>.","sw.cost":"ಖರ್ಚು = {E} × {rt} (ಒಂದು ಯೂನಿಟ್‌ನ ಬೆಲೆ) {eq} <b>{cost}</b>.","sw.refLed":"ಹಳೆಯ 60 W ಬಲ್ಬ್ ಆದರೆ {E2} ಯೂನಿಟ್ ಬಳಸುತ್ತಿತ್ತು, ಖರ್ಚು {c2} ಆಗುತ್ತಿತ್ತು.","sw.refAc":"75 W ಸೀಲಿಂಗ್ ಫ್ಯಾನ್ ಆದರೆ {E2} ಯೂನಿಟ್ ಬಳಸುತ್ತಿತ್ತು, ಖರ್ಚು {c2} ಆಗುತ್ತಿತ್ತು.","sw.safe":"ಮನೆಯ ವಿದ್ಯುತ್ ಪ್ರಾಣ ತೆಗೆಯಬಹುದು: ಮೀಟರ್ ಅನ್ನು ಹೊರಗಿನಿಂದ ಮಾತ್ರ ಓದಿ, ವೈರಿಂಗ್ ಕೆಲಸವನ್ನು ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗೆ ಬಿಡಿ.","sw.tryIron":"ಪ್ರಯತ್ನಿಸಿ: ಸಾಮರ್ಥ್ಯದ ಸ್ಲೈಡರ್ ಏರಿಸಿ ಫ್ಯೂಸ್ ನೋಡಿ: 12 A ಮೀರಿದರೆ ಅದು ಕರಗುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ದಿನಕ್ಕೆ ಗಂಟೆಗಳು ಸ್ಲೈಡರ್ ಬದಲಿಸಿ ಮೀಟರ್ ಮತ್ತು ಬಿಲ್ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ವಿದ್ಯುತ್ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ವಿದ್ಯುತ್ ಬಿಲ್",
  "c.uses":"ಉಪಯೋಗಗಳು: ಟೋಸ್ಟರ್, ಕೆಟಲ್, ಬಲ್ಬ್, ಹೀಟರ್, ಫ್ಯೂಸ್",
  "ex.iron":"👕 ವಿದ್ಯುತ್ ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ: ಉಷ್ಣ ಪರಿಣಾಮ H = I²Rt","iron.o":"ವಿದ್ಯುತ್ ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ","v.R":"ರೋಧ R = V² ÷ P","v.H":"1 ನಿಮಿಷದಲ್ಲಿ ಉಷ್ಣ H = I²Rt","j1":"ಜೌಲ್ ಉಷ್ಣ ನಿಯಮ: H = I²Rt. {V} V ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುವ ಈ {P} W ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ I = {I} A ವಿದ್ಯುತ್ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಅದರ ಸುರುಳಿಯ ರೋಧ R = V² ÷ P = {R} Ω, ಆದ್ದರಿಂದ 1 ನಿಮಿಷದಲ್ಲಿ H = {H} kJ ಉಷ್ಣ ನೀಡುತ್ತದೆ.","j2":"ಉಷ್ಣ ಪರಿಣಾಮದ ಉಪಯೋಗಗಳು: ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ, ಟೋಸ್ಟರ್, ಕೆಟಲ್, ಕೋಣೆಯ ಹೀಟರ್ ಮತ್ತು ಹಳೆಯ ಬಲ್ಬಿನ ಟಂಗ್‌ಸ್ಟನ್ ತಂತು (ಬಿಳಿಯಾಗಿ ಕಾದು ಹೊಳೆಯುತ್ತದೆ). ಫ್ಯೂಸ್ ಕಡಿಮೆ ದ್ರವನ ಬಿಂದುವಿನ ಚಿಕ್ಕ ತೆಳು ತಂತಿ: ಹೆಚ್ಚು ವಿದ್ಯುತ್ ಹರಿದರೆ ಅದು ಕರಗಿ ಮಂಡಲವನ್ನು ತುಂಡರಿಸುತ್ತದೆ.","j3":"ಕೇಳಿ: ಅದೇ ಸುರುಳಿಯಲ್ಲಿ ವಿದ್ಯುತ್ ಎರಡು ಪಟ್ಟಾದರೆ ಉಷ್ಣ ಎಷ್ಟು ಪಟ್ಟು? (4 ಪಟ್ಟು, ಏಕೆಂದರೆ H ∝ I².)","q1j":"ಫಲಕದಲ್ಲಿ: {P} W ವಿದ್ಯುತ್ ಇಸ್ತ್ರಿ ಪೆಟ್ಟಿಗೆ {V} V ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ವಿದ್ಯುತ್, ಸುರುಳಿಯ ರೋಧ ಮತ್ತು 1 ನಿಮಿಷದಲ್ಲಿ ಉಂಟಾಗುವ ಉಷ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.","c.fuse":"ಫ್ಯೂಸ್","c.blown":"ಫ್ಯೂಸ್ ಕರಗಿತು!","c.fuseok":"ಫ್ಯೂಸ್ ಸುರಕ್ಷಿತ","c.rating":"ಸಾಮರ್ಥ್ಯ","c.min1":"1 ನಿಮಿಷದಲ್ಲಿ",
  "fsub":"P = V × I (ವ್ಯಾಟ್) · E = P × t · ಬಿಲ್‌ನ 1 ಯೂನಿಟ್ = 1 kW·h = 1 kW ಒಂದು ಗಂಟೆ = 3.6 MJ · ಖರ್ಚು = ಯೂನಿಟ್ × ಒಂದು ಯೂನಿಟ್‌ನ ಬೆಲೆ",
  "idea":"ಒಂದು ಉಪಕರಣ ಎಷ್ಟು ವೇಗವಾಗಿ ಶಕ್ತಿಯನ್ನು ಬಳಸುತ್ತದೆ ಎಂಬುದೇ ಸಾಮರ್ಥ್ಯ. ಬಳಸಿದ ಶಕ್ತಿ = ಸಾಮರ್ಥ್ಯ × ಕಾಲ; ವಿದ್ಯುತ್ ಬಿಲ್ ಅದನ್ನು 1 kW·h ಯೂನಿಟ್‌ಗಳಲ್ಲಿ ಎಣಿಸುತ್ತದೆ. ಹೆಚ್ಚು ಸಾಮರ್ಥ್ಯ ಅಥವಾ ಹೆಚ್ಚು ಹೊತ್ತು ಬಳಕೆ ಎಂದರೆ ಹೆಚ್ಚು ಯೂನಿಟ್, ದೊಡ್ಡ ಬಿಲ್.",
  "p.P":"ಸಾಮರ್ಥ್ಯ P","p.V":"ವಿಭವಾಂತರ V","p.h":"ದಿನಕ್ಕೆ ಗಂಟೆಗಳು","p.days":"ದಿನಗಳ ಸಂಖ್ಯೆ","p.rate":"ಒಂದು ಯೂನಿಟ್ (kW·h) ಬೆಲೆ",
  "ex.bill":"🧾 ಮನೆಯ ವಿದ್ಯುತ್ ಬಿಲ್","ex.led":"💡 ಎಲ್‌ಇಡಿ ಮತ್ತು ಹಳೆಯ ಬಲ್ಬ್","ex.ac":"❄️ ಎಸಿ ಮತ್ತು ಫ್ಯಾನ್: ತಿಂಗಳ ಖರ್ಚು","ex.phone":"📱 ಫೋನ್ ಚಾರ್ಜಿಂಗ್",
  "bill.o":"ಗೀಸರ್","led.o":"ಎಲ್‌ಇಡಿ ಬಲ್ಬ್","ac.o":"ಎಸಿ","phone.o":"ಫೋನ್ ಚಾರ್ಜರ್",
  "led.ref":"ಹಳೆಯ ತಂತು ಬಲ್ಬ್","ac.ref":"ಸೀಲಿಂಗ್ ಫ್ಯಾನ್",
  "u.kwh":"kW·h",
  "v.I":"ವಿದ್ಯುತ್ ಪ್ರವಾಹ I = P ÷ V","v.Ed":"ದಿನಕ್ಕೆ ಶಕ್ತಿ","v.E":"ಬಳಸಿದ ಶಕ್ತಿ","v.cost":"ಖರ್ಚು (ಯೂನಿಟ್ × ಬೆಲೆ)","v.yr":"ಇಡೀ ವರ್ಷದ ಖರ್ಚು",
  "t1":"P = V × I, ಆದ್ದರಿಂದ ವಿದ್ಯುತ್ ಪ್ರವಾಹ I = P ÷ V = {P} ÷ {V} = {I} A.",
  "t2":"ಶಕ್ತಿ = ಸಾಮರ್ಥ್ಯ × ಕಾಲ: E = {kW} kW × {h} h × {d} = {E} {U} (ಯೂನಿಟ್). ಇದರ ಖರ್ಚು {cost}.",
  "t3.bill":"ಕೇಳಿ: ಯಾವುದು ಹೆಚ್ಚು ಯೂನಿಟ್ ಬಳಸುತ್ತದೆ: 15 ನಿಮಿಷ ಓಡುವ 2000 W ಗೀಸರ್ ಅಥವಾ 5 ಗಂಟೆ ಓಡುವ 100 W ಟಿವಿ? (ಎರಡೂ 0.5 kW·h.)",
  "t3.led":"ಕೇಳಿ: ಎಲ್‌ಇಡಿ ಸುಮಾರು 60 W ಬಲ್ಬ್‌ನಷ್ಟು ಬೆಳಕು ನೀಡುತ್ತದೆ. ಹಳೆಯ ಬಲ್ಬ್‌ನ ಹೆಚ್ಚುವರಿ ಶಕ್ತಿ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ? (ಕೋಣೆಯನ್ನು ಬಿಸಿ ಮಾಡುತ್ತದೆ.)",
  "t3.ac":"ಕೇಳಿ: ಎಸಿ ಫ್ಯಾನ್‌ಗಿಂತ ಏಕೆ ತುಂಬಾ ಹೆಚ್ಚು ಯೂನಿಟ್ ಬಳಸುತ್ತದೆ?",
  "t3.phone":"ಕೇಳಿ: ಒಂದು ಯೂನಿಟ್ (1 kW·h) ನಿಂದ ಎಷ್ಟು ದಿನ ಫೋನ್ ಚಾರ್ಜ್ ಮಾಡಬಹುದು?",
  "t4.bill":"ಮನೆಯಲ್ಲಿ ಗೀಸರ್, ಇಸ್ತ್ರಿಪೆಟ್ಟಿಗೆ, ಹೀಟರ್‌ಗಳ ಸಾಮರ್ಥ್ಯವೇ ಹೆಚ್ಚು. ಮೀಟರನ್ನು ಹೊರಗಿನಿಂದ ಮಾತ್ರ ಓದಿ; ಅದನ್ನು ಎಂದೂ ತೆರೆಯಬೇಡಿ, ತಂತಿಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ.",
  "t4.led":"ಹಳೆಯ ಬಲ್ಬ್‌ನ ಬದಲು ಈ ಎಲ್‌ಇಡಿ ಹಾಕಿದರೆ ಪ್ರತಿ {d} ದಿನಕ್ಕೆ {save} {U} ಮತ್ತು {saveC} ಉಳಿತಾಯ.",
  "t4.ac":"ಅಷ್ಟೇ ಸಮಯದಲ್ಲಿ ಫ್ಯಾನ್ ಕೇವಲ {fE} {U} ಬಳಸುತ್ತದೆ. ಎಸಿಯನ್ನು ಸ್ವಲ್ಪ ಕಡಿಮೆ ತಂಪಿನಲ್ಲಿಟ್ಟರೆ ಅಥವಾ ಫ್ಯಾನ್ ಜೊತೆ ಬಳಸಿದರೆ ಯೂನಿಟ್ ಕಡಿಮೆಯಾಗುತ್ತದೆ.",
  "t4.phone":"ಒಂದು ದಿನದ ಚಾರ್ಜಿಂಗ್‌ಗೆ ತುಂಬಾ ಕಡಿಮೆ ಶಕ್ತಿ ಸಾಕು; ಒಂದು ಯೂನಿಟ್ ಸುಮಾರು {n} ದಿನ ಬರುತ್ತದೆ. ಫೋನ್ ತುಂಬಿದ ಮೇಲೆ ಚಾರ್ಜರ್ ತೆಗೆಯಿರಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {P} W {o} ದಿನಕ್ಕೆ {h} h ನಂತೆ {d} ದಿನ ಓಡುತ್ತದೆ. ಒಂದು ಯೂನಿಟ್ ({U}) ಬೆಲೆ {rate}. ಎಷ್ಟು ಯೂನಿಟ್ ಬಳಕೆಯಾಗುತ್ತದೆ, ಖರ್ಚು ಎಷ್ಟು?",
  "q2":"ಒಂದು ಉಪಕರಣದ ಮೇಲೆ {P} W, 230 V ಎಂದಿದೆ. ಅದು ಎಷ್ಟು ವಿದ್ಯುತ್ ಪ್ರವಾಹ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "q3":"60 W ಬಲ್ಬ್‌ನ ಬದಲು {L} W ಎಲ್‌ಇಡಿ, ದಿನಕ್ಕೆ {h} h, 30 ದಿನ. ಒಂದು ಯೂನಿಟ್ ({U}) ಬೆಲೆ {r}. ಎಷ್ಟು ಯೂನಿಟ್ ಮತ್ತು ಎಷ್ಟು ಹಣ ಉಳಿಯುತ್ತದೆ?",
  "q4":"ಒಂದು ಫೋನ್ 5 V ಮತ್ತು {I} A ನಲ್ಲಿ {t} h ಚಾರ್ಜ್ ಆಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ಶಕ್ತಿ ಬಳಸುತ್ತದೆ?",
  "s3":"ಉಳಿದ ಸಾಮರ್ಥ್ಯ = 60 − ಎಲ್‌ಇಡಿ",
  "und.month":"ಒಂದು ತಿಂಗಳು → 30 ದಿನ","und.vi":"{V} V × {I} A → P = {P} W",
  "c.meter":"ವಿದ್ಯುತ್ ಮೀಟರ್","c.bill":"ಈ ಅವಧಿಯ ಬಿಲ್","c.cost":"ಖರ್ಚು","c.save":"ಉಳಿತಾಯ","c.more":"ಹೆಚ್ಚುವರಿ","c.house":"ಮನೆ","c.charger":"ಚಾರ್ಜರ್","c.full":"ಚಾರ್ಜಿಂಗ್ ಸಮಯ","c.safe":"⚠ ವಿದ್ಯುತ್ ತಂತಿಗಳನ್ನು ಎಂದೂ ಮುಟ್ಟಬೇಡಿ"
 }
},
kw:{
  en:{law:["joule's law","heating effect","i²rt","i2rt","electric power","power consumption","electricity bill","energy bill","kwh","kilowatt","units of electricity","power rating","watt"],
    ex:{iron:["electric iron","clothes iron","heating effect","toaster","kettle","fuse wire"],bill:["bill","meter reading","home electricity"],led:["led bulb","bulb","tube light","cfl","old bulb"],ac:["air conditioner","air conditioning"," ac ","a/c","cooler","ceiling fan"],phone:["phone","mobile","charging","charger"]},
    param:{P:["power"],h:["hours"],days:["days"],rate:["price"]},eb:["a day","per day","hours a day","a month","per unit","units","bill","kwh","kw·h"],month:["month"]},
  es:{law:["ley de joule","efecto térmico","efecto joule","potencia eléctrica","consumo eléctrico","factura de luz","recibo de luz","kilovatio","vatio"],
    ex:{iron:["plancha","efecto térmico","tostadora","hervidor"],bill:["factura","recibo","medidor"],led:["foco led","foco","bombillo","lámpara"],ac:["aire acondicionado","ventilador de techo","minisplit"],phone:["celular","teléfono","cargador","cargar"]},
    param:{P:["potencia"],h:["horas"],days:["días"],rate:["precio"]},eb:["al día","por día","al mes","por kwh","por unidad","factura","recibo de luz","kwh"],month:["mes"]},
  hi:{law:["तापीय प्रभाव","जूल का तापन","विद्युत शक्ति","बिजली का बिल","बिजली बिल","किलोवाट","विद्युत ऊर्जा की खपत","वाट"],
    ex:{iron:["इस्त्री","तापीय प्रभाव","टोस्टर","केतली"],bill:["बिल","मीटर रीडिंग"],led:["एलईडी","बल्ब","ट्यूबलाइट"],ac:["एसी","एयर कंडीशनर","कूलर","पंखा"],phone:["फ़ोन","फोन","मोबाइल","चार्ज"]},
    param:{P:["शक्ति"],h:["घंटे"],days:["दिन"],rate:["दाम"]},eb:["रोज़","रोज","प्रतिदिन","प्रति दिन","महीने","प्रति यूनिट","यूनिट","बिल","वाट"],month:["महीने","महीना","माह"]},
  te:{law:["ఉష్ణ ఫలిత","జౌల్ ఉష్ణ","విద్యుత్ సామర్థ్య","కరెంటు బిల్లు","విద్యుత్ బిల్లు","కిలోవాట","వాట్"],
    ex:{iron:["ఇస్త్రీ","ఉష్ణ ఫలిత","టోస్టర్"],bill:["బిల్లు","మీటర్ రీడింగ"],led:["ఎల్ఈడీ","బల్బు","బల్బ","ట్యూబ్ లైట"],ac:["ఏసీ","ఎయిర్ కండిషన","కూలర","సీలింగ్ ఫ్యాన"],phone:["ఫోన","మొబైల","ఛార్జ"]},
    param:{P:["సామర్థ్యం"],h:["గంటలు"],days:["రోజులు"],rate:["ధర"]},eb:["రోజుకు","నెలకు","యూనిట","బిల్లు","వాట్"],month:["నెల"]},
  ta:{law:["வெப்ப விளைவு","ஜூல் வெப்ப","மின்திறன்","மின் கட்டண","மின்சாரக் கட்டண","கிலோவாட்","வாட்"],
    ex:{iron:["இஸ்திரி","வெப்ப விளைவு","டோஸ்டர்"],bill:["கட்டணம்","பில்","மீட்டர் அளவீடு"],led:["எல்இடி","பல்பு","விளக்கு","டியூப் லைட"],ac:["ஏசி","குளிரூட்டி","மின்விசிறி"],phone:["கைபேசி","போன","மொபைல","சார்ஜ"]},
    param:{P:["திறன்"],h:["மணி"],days:["நாட்கள்"],rate:["விலை"]},eb:["தினமும்","நாளொன்றுக்கு","மாதம்","யூனிட்","கட்டண","வாட்"],month:["மாதம்","மாத"]},
  kn:{law:["ಉಷ್ಣ ಪರಿಣಾಮ","ಜೌಲ್ ಉಷ್ಣ","ವಿದ್ಯುತ್ ಸಾಮರ್ಥ್ಯ","ವಿದ್ಯುತ್ ಬಿಲ್","ಕರೆಂಟ್ ಬಿಲ್","ಕಿಲೋವ್ಯಾಟ್","ವ್ಯಾಟ್"],
    ex:{iron:["ಇಸ್ತ್ರಿ","ಉಷ್ಣ ಪರಿಣಾಮ","ಟೋಸ್ಟರ್"],bill:["ಬಿಲ್","ಮೀಟರ್ ರೀಡಿಂಗ"],led:["ಎಲ್ಇಡಿ","ಬಲ್ಬ","ಟ್ಯೂಬ್ ಲೈಟ"],ac:["ಎಸಿ","ಏಸಿ","ಹವಾನಿಯಂತ್ರಕ","ಸೀಲಿಂಗ್ ಫ್ಯಾನ"],phone:["ಫೋನ","ಮೊಬೈಲ","ಚಾರ್ಜ"]},
    param:{P:["ಸಾಮರ್ಥ್ಯ"],h:["ಗಂಟೆ"],days:["ದಿನ"],rate:["ಬೆಲೆ"]},eb:["ದಿನಕ್ಕೆ","ತಿಂಗಳ","ಯೂನಿಟ್","ಬಿಲ್","ವ್ಯಾಟ್"],month:["ತಿಂಗಳು","ತಿಂಗಳ"]}
}
});
})(window.TB);
