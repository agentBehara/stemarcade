// Units & Dimensional Analysis ([M L T]) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='dimensions', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const IDS=['pendulum','speed','cooker','drag'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'pendulum';
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}, sup=n=>String(n).split('').map(ch=>SUP[ch]||ch).join('');
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e6) return fmt(x,a<1?4:undefined); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return (Math.abs(m-1)<1e-9?'':fmt(m,2)+' × ')+'10'+sup(e); };
const dimStr=(a,b,c)=>`[M${sup(a)} L${sup(b)} T${sup(c)}]`;
const unitStr=(names,e)=>{ const s=names.map((n,i)=>e[i]?n+(e[i]===1?'':sup(e[i])):'').filter(Boolean).join(' '); return s||'—'; };
// the old unit system of each example: [mass, length, time] names and their size in kg, m, s
const SYS={cgs:[['g','cm','s'],[1e-3,1e-2,1]],kmh:[['kg','km','h'],[1,1000,3600]]};
// each example's formula, the dimensions of its right-hand side, and how they were found
const EXF={pendulum:{sys:'cgs',f:'g = 4π²L ÷ T²',d:[0,1,-2],w:'[L] ÷ [T]²'},speed:{sys:'kmh',f:'v = d ÷ t',d:[0,1,-1],w:'[L] ÷ [T]'},
  cooker:{sys:'cgs',f:'p = F ÷ A',d:[1,-1,-2],w:'[M L T⁻²] ÷ [L²]'},drag:{sys:'cgs',f:'F = ½CρAv²',d:[1,1,-2],w:'[M L⁻³][L²][L T⁻¹]²'}};
// named quantities: "a,b,c" → [string key, SI unit name or '']
const QT={'0,0,0':['none',''],'1,0,0':['mass','kg'],'0,1,0':['length','m'],'0,0,1':['time','s'],'0,2,0':['area','m²'],'0,3,0':['volume','m³'],'0,1,-1':['speed','m/s'],
  '0,1,-2':['acc','m/s²'],'1,1,-1':['mom','kg·m/s'],'1,1,-2':['force','N'],'1,2,-2':['energy','J'],'1,2,-3':['power','W'],'1,-1,-2':['pressure','Pa'],'1,-3,0':['density','kg/m³'],
  '0,0,-1':['freq','Hz'],'1,0,-2':['stiff','N/m'],'1,-1,-1':['visc','Pa·s'],'1,2,0':['inertia','kg·m²'],'1,2,-1':['angmom','J·s'],'-1,3,-2':['grav','N·m²/kg²']};
const QW=['pressure','power','energy','mom','acc','density','freq','speed','force'], QD={pressure:[1,-1,-2],power:[1,2,-3],energy:[1,2,-2],mom:[1,1,-1],acc:[0,1,-2],density:[1,-3,0],freq:[0,0,-1],speed:[0,1,-1],force:[1,1,-2]};
const ei=v=>clamp(Math.round(+v||0),-3,3);
TB.topic({
id:ID, subj:'phy', ord:1.05, short:"[M L T]",
hint:[],
route:[{re:'dimensional(ly)? (analysis|formula|equation|check)|\\[\\s*m\\s*l\\s*t\\s*\\]|\\bmlt\\b|\\bcgs\\b|\\bdynes?\\b|\\bergs?\\b|si units?\\b', kw:'db', s:30}],   // dimension words beat Pendulum, Speed-Distance-Time (km/h) and Pressure
formula:'[Q] = [M<sup>a</sup> L<sup>b</sup> T<sup>c</sup>] · n₂ = n₁ × (M₁/M₂)<sup>a</sup> (L₁/L₂)<sup>b</sup> (T₁/T₂)<sup>c</sup>',
params:{ a:{l:'p.a',u:'',min:-3,max:3,step:1}, b:{l:'p.b',u:'',min:-3,max:3,step:1}, c:{l:'p.c',u:'',min:-3,max:3,step:1},
         n:{l:'p.n',u:'',min:0.001,max:10000000,step:0.001} },
examples:[
  {id:'pendulum',set:{a:0,b:1,c:-2,n:980}},
  {id:'speed',set:{a:0,b:1,c:-1,n:72}},
  {id:'cooker',set:{a:1,b:-1,c:-2,n:1000000}},
  {id:'drag',set:{a:1,b:1,c:-2,n:1500000}}
],
calc(p){ const a=ei(p.a), b=ei(p.b), c=ei(p.c), q=QT[a+','+b+','+c]||['other',''];
  return {a,b,c,qk:q[0],named:q[1],dims:dimStr(a,b,c),si:unitStr(['kg','m','s'],[a,b,c])}; },
full(p,ex){ const r=this.calc(p), id=idOf(ex), E=EXF[id], S=SYS[E.sys], f=Math.pow(S[1][0],r.a)*Math.pow(S[1][1],r.b)*Math.pow(S[1][2],r.c), n=Math.max(+p.n||0,0);
  const ok=E.d[0]===r.a&&E.d[1]===r.b&&E.d[2]===r.c;
  return Object.assign(r,{id,E,f,n,v:n*f,old:unitStr(S[0],[r.a,r.b,r.c]),ok,fd:dimStr(...E.d),qn:tx('qn.'+r.qk)}); },
vals(p,r0,ex){ const r=this.full(p,ex);
  return [[tx('v.q'),r.qn],[tx('v.dims'),r.dims],[tx('v.si'),r.si+(r.named&&r.named!==r.si?' = '+r.named:'')],[tx('v.f'),'1 '+r.old+' = '+sci(r.f)+' '+r.si],
    [tx('v.v'),sci(r.n)+' '+r.old+' = '+sci(r.v)+' '+r.si],[tx('v.check'),tx(r.ok?'c.ok':'c.bad')]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r0,ex){ const r=this.full(p,ex), id=r.id, out=[], pr=x=>+String(x).replace(/,/g,''), T=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and unit symbols are filled in with {placeholders}.
  const PER=T('per'), pw=(n,e)=>n+(e===1?'':sup(e)), plain=(names,e)=>{ const t=[],b=[]; e.forEach((k,i)=>{ if(k>0) t.push(pw(names[i],k)); else if(k<0) b.push(pw(names[i],-k)); });
    return !t.length&&!b.length?'':t.join(' × ')+(t.length&&b.length?' ':'')+(b.length?PER+' '+b.join(' '+PER+' '):''); };
  const num=x=>{ const a=Math.abs(x); if(a===0) return '0'; const A=a*(1+1e-9); if(A>=1e15||a<1e-6){ const e=Math.floor(Math.log10(a)); return fmt(x/Math.pow(10,e),2)+' × 10'+sup(e); }
    return A>=1e12?fmt(x/1e12)+' trillion':A>=1e9?fmt(x/1e9)+' billion':A>=1e6?fmt(x/1e6)+' million':a>=0.01?fmt(x):fmt(x,1-Math.floor(Math.log10(A))); };
  const L=t=>t.replace(/ (trillion|billion|million)$/,(m,w)=>' '+T('w_'+w));   // the shown form of a big number (num() keeps English words so val() can read them back)
  const cgs=r.E.sys==='cgs', S=SYS[r.E.sys][0], oldU=plain(S,[r.a,r.b,r.c]), siU=plain(['kg','m','s'],[r.a,r.b,r.c]), n=fmt(r.n,r.n<1?3:undefined);
  const words=(a,b,c)=>plain([T('wMass'),T('wLength'),T('wTime')],[a,b,c])||T('noBasics');
  out.push(T('in_'+id+(cgs?'C':'K'),{n,u:oldU||T('noUnit')}));
  out.push(T('basics',{w:words(r.a,r.b,r.c),qn:r.qn}));
  out.push(T('fm_'+id+(r.ok?'Ok':'No'),{w:words(...r.E.d)}));
  if(!oldU) out.push(T('plainNum',{n}));
  else { const f=num(r.f), v=num(r.v), val=t=>/×/.test(t)?NaN:pr(t.split(' ')[0])*({trillion:1e12,billion:1e9,million:1e6}[t.split(' ')[1]]||1), x=pr(n)*val(f), e=Math.abs(x-val(v))<=1e-9*Math.abs(x)?'=':'≈';
    out.push(T(cgs?'convC':'convK',{old:oldU,f:L(f),si:siU,n,e,v:L(v),called:r.named&&!/[\/·²³]/.test(r.named)?' '+T('called',{nm:r.named}):''}));
    if(/×/.test(f+v)) out.push(T('pow10')); }
  out.push(r.ok?T('tryOk'):T('tryFix',{a:r.E.d[0],b:r.E.d[1],c:r.E.d[2]}));
  return out; },
talk(p,r0,ex){ const r=this.full(p,ex);
  return [tx('t1',{d:r.dims,q:r.qn,si:r.si}), tx('t2',{n:sci(r.n),old:r.old,f:sci(r.f),v:sci(r.v),si:r.si}),
    tx(r.ok?'t3ok':'t3bad',{f:r.E.f,fd:r.fd,d:r.dims}), tx('t4.'+r.id), tx('t5',{q:r.qn,si:r.si}), tx('t6')]; },
draw(c,W,H,p,r0,t,ex){
  const r=this.full(p,ex), id=r.id, done=t>=999, ink=THEME.ink, grow=done?1:clamp((t%6)/2.5,0,1);
  sky(c,W,H);
  // ---- example picture (bottom left), animated ----
  const ix=110, iy=420;
  c.fillStyle=THEME.panel; rr(c,20,300,190,220,14); c.fill();
  if(id==='pendulum'){ const a=done?0.3:0.45*Math.sin(t*2.6); c.strokeStyle=THEME.muted; c.lineWidth=4; c.beginPath(); c.moveTo(60,320); c.lineTo(160,320); c.stroke();
    const bx=ix+Math.sin(a)*130, by=320+Math.cos(a)*130; c.lineWidth=2; c.beginPath(); c.moveTo(ix,320); c.lineTo(bx,by); c.stroke(); c.fillStyle=THEME.gold; c.beginPath(); c.arc(bx,by,16,0,7); c.fill(); }
  else if(id==='speed'){ const v=done?0.6:0.6+0.15*Math.sin(t*1.7); c.strokeStyle=THEME.muted; c.lineWidth=8; c.beginPath(); c.arc(ix,iy+20,70,Math.PI,2*Math.PI); c.stroke();
    for(let k=0;k<=8;k++){ const a=Math.PI+k*Math.PI/8; c.lineWidth=2; c.beginPath(); c.moveTo(ix+Math.cos(a)*58,iy+20+Math.sin(a)*58); c.lineTo(ix+Math.cos(a)*70,iy+20+Math.sin(a)*70); c.stroke(); }
    const a=Math.PI*(1+v); arrow(c,ix,iy+20,ix+Math.cos(a)*60,iy+20+Math.sin(a)*60,THEME.force,null,4); label(c,'km/h',ix,iy+60,ink,13); }
  else if(id==='cooker'){ c.fillStyle='#9e9e9e'; rr(c,ix-60,iy-20,120,80,14); c.fill(); c.fillStyle='#616161'; c.fillRect(ix-70,iy-30,140,14); c.fillStyle='#212121'; c.fillRect(ix-8,iy-52,16,24); c.fillRect(ix+60,iy-26,32,8);
    c.fillStyle='rgba(255,255,255,0.7)'; for(let k=0;k<5;k++){ const u=done?k/5:((t*0.8+k/5)%1); c.beginPath(); c.arc(ix+Math.sin(u*9)*8,iy-60-u*70,6+u*10,0,7); c.fill(); } }
  else { const wob=done?0:Math.sin(t*6)*3; c.strokeStyle=ink; c.lineWidth=4; [[ix-40,iy+40],[ix+40,iy+40]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,26,0,7); c.stroke(); });
    c.beginPath(); c.moveTo(ix-40,iy+40); c.lineTo(ix-5,iy); c.lineTo(ix+40,iy+40); c.moveTo(ix-5,iy); c.lineTo(ix+25,iy); c.stroke(); person(c,ix-2,iy+8+wob,0.8,'#1e88e5','push');
    c.strokeStyle=THEME.vel; c.lineWidth=2; for(let k=0;k<4;k++){ const x=200-((t*120+k*50)%170); c.beginPath(); c.moveTo(x,iy-40+k*22); c.lineTo(x-30,iy-40+k*22); c.stroke(); } }
  // ---- dimension balance: left pan = the example's formula, right pan = the quantity on the sliders ----
  const px=420, py=110, tilt=(r.ok?0:clamp(0.06*Math.sign((r.a-r.E.d[0])*3+(r.b-r.E.d[1])*2+(r.c-r.E.d[2])||1),-0.12,0.12))*grow, arm=170;
  c.fillStyle=THEME.muted; c.beginPath(); c.moveTo(px,py); c.lineTo(px-24,py+250); c.lineTo(px+24,py+250); c.closePath(); c.fill();
  const L=[px-arm*Math.cos(tilt),py-arm*Math.sin(tilt)], R=[px+arm*Math.cos(tilt),py+arm*Math.sin(tilt)];
  c.strokeStyle=ink; c.lineWidth=6; c.beginPath(); c.moveTo(...L); c.lineTo(...R); c.stroke();
  const cols=['#e53935','#1e88e5','#43a047'];
  [[L,r.E.d],[R,[r.a,r.b,r.c]]].forEach(([P,d],side)=>{ const y=P[1]+120; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(P[0],P[1]); c.lineTo(P[0]-60,y); c.moveTo(P[0],P[1]); c.lineTo(P[0]+60,y); c.stroke();
    c.fillStyle=THEME.panel; rr(c,P[0]-75,y,150,12,5); c.fill();
    d.forEach((e,k)=>{ const n=Math.abs(e), shown=Math.round(n*clamp(grow*1.2-k*0.1,0,1)); for(let j=0;j<shown;j++){ const bx=P[0]-62+k*44, by=y-16-j*15; c.fillStyle=e>0?cols[k]:'transparent'; c.strokeStyle=cols[k]; c.lineWidth=2; c.fillRect(bx,by,36,13); c.strokeRect(bx,by,36,13); } });
    c.save(); c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='top'; ['M','L','T'].forEach((s,k)=>{ c.fillStyle=cols[k]; c.fillText(s+sup(d[k]),P[0]-44+k*44,y+16); }); c.restore(); });
  label(c,r.E.f,L[0],Math.max(L[1]-24,40),ink,15); label(c,r.qn,R[0],Math.max(R[1]-24,40),ink,15);
  label(c,tx(r.ok?'c.ok':'c.bad'),px,py+272,r.ok?THEME.good:THEME.force,16);
  // ---- unit conversion card ----
  const cx=665, cy=300; c.fillStyle=THEME.panel; rr(c,cx-20,cy,300,220,14); c.fill();
  c.save(); c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText(tx('c.conv'),cx-6,cy+10,280); c.restore();
  label(c,sci(r.n)+' '+r.old,cx+130,cy+56,ink,16); label(c,'× '+sci(r.f),cx+130,cy+108,THEME.gold,16);
  if(grow>0.5) label(c,'= '+sci(r.v)+' '+(r.named||r.si),cx+130,cy+160,THEME.good,17);
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText('1 '+r.old+' = '+sci(r.f)+' '+r.si,cx-6,cy+192,280); c.restore();
  readout(c,[r.E.f+' → '+r.E.w+' = '+r.fd,tx('c.qty')+': '+r.dims],W-420,12);
},
problems(p,r0,ex){
  const r=this.full(p,ex), S=SYS[r.E.sys];
  const cur={from:true,q:tx('q1',{d:r.dims,n:sci(r.n),old:r.old}),steps:[`${r.dims} → ${r.si}`,`1 ${r.old} = (${sci(S[1][0])})${sup(r.a)} × (${sci(S[1][1])})${sup(r.b)} × (${sci(S[1][2])})${sup(r.c)} = ${sci(r.f)} ${r.si}`,`${sci(r.n)} × ${sci(r.f)} = ${sci(r.v)}`],ans:`${sci(r.v)} ${r.named||r.si}`};
  const k=pick([18,36,54,72,90,108,126]);
  const q2={q:tx('q2',{v:k}),steps:['1 km/h = 1000 m ÷ 3600 s = 5/18 m/s',`${k} × 5 ÷ 18 = ${fmt(k*5/18)}`],ans:`${fmt(k*5/18)} m/s`};
  const [nm,a,b,c,fac]=pick([['force',1,1,-2,1e5],['energy',1,2,-2,1e7],['pressure',1,-1,-2,10],['mom',1,1,-1,1e5],['power',1,2,-3,1e7]]), x=pick([2,3,5,8]);
  const q3={q:tx('q3',{x,u:QT[a+','+b+','+c][1],q:tx('qn.'+nm),cgs:unitStr(['g','cm','s'],[a,b,c])}),steps:[`1 ${unitStr(['kg','m','s'],[a,b,c])} = (1000 g)${sup(a)} × (100 cm)${sup(b)} × (1 s)${sup(c)} = ${sci(fac)} ${unitStr(['g','cm','s'],[a,b,c])}`,`${x} × ${sci(fac)}`],ans:`${sci(x*fac)} ${unitStr(['g','cm','s'],[a,b,c])}`};
  const v=pick(['a','b','c']), S4={a:['[T] = [M]ˣ [L]ʸ [L T⁻²]ᶻ','M: x = 0 · T: −2z = 1 → z = −½ · L: y + z = 0 → y = ½','T = k√(L ÷ g)'],
    b:['[L T⁻¹] = [M L T⁻²]ˣ [M L⁻¹]ʸ','M: x + y = 0 · T: −2x = −1 → x = ½ · y = −½','v = k√(F ÷ μ)'],c:['[L T⁻¹] = [M L⁻¹ T⁻²]ˣ [M L⁻³]ʸ','M: x + y = 0 · T: −2x = −1 → x = ½ · y = −½','v = k√(p ÷ ρ)']}[v];
  const q4={q:tx('q4'+v),steps:[S4[0],S4[1]],ans:S4[2]};
  const [n5,u5,b5]=pick([['force','N','kg m s⁻²'],['energy','J','kg m² s⁻²'],['power','W','kg m² s⁻³'],['pressure','Pa','kg m⁻¹ s⁻²'],['mom','kg·m/s','kg m s⁻¹']]);
  const q5={q:tx('q5',{u:u5,q:tx('qn.'+n5)}),steps:[`[${tx('qn.'+n5)}] = ${dimStr(...QD[n5])}`,`M → kg,  L → m,  T → s`],ans:`1 ${u5} = 1 ${b5}`};
  const [f6,c6,d6]=pick([['s = ut + at²','s = ut + ½at²','[L]'],['v² = u² + as','v² = u² + 2as','[L² T⁻²]'],['T = √(L ÷ g)','T = 2π√(L ÷ g)','[T]']]);
  const q6={q:tx('q6',{f:f6}),steps:[tx('s6a',{d:d6}),tx('s6b',{c:c6})],ans:tx('a6')};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  // a named quantity sets the three exponents
  const K=x.KW||{}; const hit=QW.find(w=>x.has(q,K['q_'+w]||[]));
  if(hit){ const d=QD[hit]; setP('a',d[0],tx('u.q',{q:tx('qn.'+hit),d:dimStr(...d)})); setP('b',d[1]); setP('c',d[2]); }
  const sp=x.byKind('speed'); if(sp[0]){ setP('n',sp[0].v); if(!hit){ setP('a',0,tx('u.q',{q:tx('qn.speed'),d:dimStr(0,1,-1)})); setP('b',1); setP('c',-1); } return; }
  const bare=nums.find(n=>!n.kind); if(bare){ setP('n',bare.v); bare.kind='used'; }
},
tests:[
  ["en","dimensional analysis: check the pendulum formula, g = 980 cm/s² in CGS","pendulum",{"n":980}],
  ["en","units: convert 72 km/h to m/s, dimensions of speed","speed",{"n":72,"a":0,"b":1,"c":-1}],
  ["en","dimensions of pressure in a pressure cooker: 1000000 dyne per cm² to SI","cooker",{"a":1,"b":-1,"c":-2,"n":1000000}],
  ["en","estimating drag on a cyclist by dimensional analysis: force of 1500000 dyne","drag",{"a":1,"b":1,"c":-2,"n":1500000}],
  ["en","dimensional formula of energy","drag",{"a":1,"b":2,"c":-2}],
  ["es","análisis dimensional: convertir 72 km/h a m/s","speed",{"n":72,"a":0,"b":1,"c":-1}],
  ["hi","विमीय विश्लेषण: प्रेशर कुकर में दाब की विमाएँ","cooker",{"a":1,"b":-1,"c":-2}],
  ["te","మితీయ విశ్లేషణ: లోలకం సూత్రం సరిచూడండి","pendulum",{}],
  ["ta","பரிமாண பகுப்பாய்வு: மிதிவண்டி மீது காற்றுத் தடை விசை","drag",{"a":1,"b":1,"c":-2}],
  ["kn","ಆಯಾಮ ವಿಶ್ಲೇಷಣೆ: 72 km/h ಅನ್ನು m/s ಗೆ ಬದಲಿಸಿ","speed",{"n":72}]
],
i18n:{
 en:{
  "sw.per":"per","sw.wMass":"mass","sw.wLength":"length","sw.wTime":"time","sw.noBasics":"no basics at all (a plain number)","sw.noUnit":"(no unit)","sw.w_trillion":"trillion","sw.w_billion":"billion","sw.w_million":"million","sw.in_pendulumC":"In a pendulum lab, an old book gives a value of {n} {u}, using grams (g), centimetres (cm) and seconds (s).","sw.in_speedK":"On a car trip, a value is given as {n} {u}, using kilograms (kg), kilometres (km) and hours (h).","sw.in_cookerC":"An old book gives a pressure-cooker value of {n} {u}, using grams (g), centimetres (cm) and seconds (s).","sw.in_dragC":"An old book gives the air's push on a cyclist as {n} {u}, using grams (g), centimetres (cm) and seconds (s).","sw.basics":"Every unit is built from three basics: <b>mass</b> (how much stuff), <b>length</b> (how far) and <b>time</b> (how long). The sliders say {w}, which is <b>{qn}</b>.","sw.fm_pendulumOk":"The formula g = 4π² × length ÷ time² (4π² is just a number) gives {w}. That <b>matches</b>, so the formula makes sense.","sw.fm_pendulumNo":"The formula g = 4π² × length ÷ time² (4π² is just a number) gives {w}. That does <b>not match</b> the sliders, so this formula cannot give that quantity.","sw.fm_speedOk":"The formula speed = distance ÷ time gives {w}. That <b>matches</b>, so the formula makes sense.","sw.fm_speedNo":"The formula speed = distance ÷ time gives {w}. That does <b>not match</b> the sliders, so this formula cannot give that quantity.","sw.fm_cookerOk":"The formula pressure = force ÷ area gives {w}. That <b>matches</b>, so the formula makes sense.","sw.fm_cookerNo":"The formula pressure = force ÷ area gives {w}. That does <b>not match</b> the sliders, so this formula cannot give that quantity.","sw.fm_dragOk":"The formula drag = ½ × number × air density × area × speed² gives {w}. That <b>matches</b>, so the formula makes sense.","sw.fm_dragNo":"The formula drag = ½ × number × air density × area × speed² gives {w}. That does <b>not match</b> the sliders, so this formula cannot give that quantity.","sw.plainNum":"A plain number has no units, so nothing changes: it stays <b>{n}</b>.","sw.convC":"1 g = 0.001 kg and 1 cm = 0.01 m, so 1 {old} = {f} {si}. Then {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.convK":"1 km = 1,000 m and 1 h = 3,600 s, so 1 {old} = {f} {si}. Then {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.called":"(called {nm})","sw.pow10":"\"× 10\" with a small raised number means: move the decimal point that many places (right if positive, left if negative).","sw.tryOk":"Try it: move the time slider and watch \"✓ dimensions match\" turn to \"✗ dimensions do not match\".","sw.tryFix":"Try it: set the sliders to mass {a}, length {b}, time {c} and watch \"✗\" turn to \"✓ dimensions match\".",
  "t5":"SI has seven base units: metre (length), kilogram (mass), second (time), ampere (current), kelvin (temperature), mole (amount) and candela (light). Every other unit is built from them: here {q} is {si}.",
  "t6":"Limits of dimensional analysis: it cannot find pure numbers (2π, ½), it cannot tell sin, log or eˣ apart, it fails when a quantity depends on more than three others, and a formula with a sum (s = ut + ½at²) cannot be derived, only checked.",
  "q5":"Write the {u}, the SI unit of {q}, in SI base units.",
  "q6":"A student writes {f}. Check it with dimensions. Does the check prove that the formula is right?",
  "s6a":"Every term has the dimensions {d}, so the formula is dimensionally correct.",
  "s6b":"But the true formula is {c}: dimensions cannot find pure numbers such as ½, 2 or 2π.",
  "a6":"Dimensionally correct, yet still wrong",
  "name":"Units & Dimensional Analysis",
  "fsub":"every quantity is built from mass [M], length [L] and time [T]; both sides of a correct formula have the same dimensions, and the powers tell you how to convert units",
  "idea":"Speed is a length divided by a time, [L T⁻¹]; force is mass × acceleration, [M L T⁻²]. Writing a quantity this way lets you check a formula (both sides must match), convert units (each base unit converts and is raised to its power) and even guess how a quantity depends on others. It cannot find pure numbers such as 2π or ½.",
  "p.a":"power of mass a (in M)","p.b":"power of length b (in L)","p.c":"power of time c (in T)","p.n":"value in the old units",
  "ex.pendulum":"⏱️ Checking a pendulum formula","ex.speed":"🚗 Converting km/h to m/s","ex.cooker":"🍲 Pressure in a pressure cooker","ex.drag":"🚴 Estimating drag on a cyclist",
  "v.q":"quantity","v.dims":"dimensional formula","v.si":"SI unit","v.f":"conversion factor","v.v":"value converted","v.check":"formula check",
  "qn.none":"dimensionless (a ratio)","qn.mass":"mass","qn.length":"length","qn.time":"time","qn.area":"area","qn.volume":"volume","qn.speed":"speed","qn.acc":"acceleration","qn.mom":"momentum",
  "qn.force":"force","qn.energy":"energy or work","qn.power":"power","qn.pressure":"pressure or stress","qn.density":"density","qn.freq":"frequency","qn.stiff":"spring constant or surface tension",
  "qn.visc":"viscosity","qn.inertia":"moment of inertia","qn.angmom":"angular momentum","qn.grav":"gravitational constant G","qn.other":"a derived quantity",
  "t1":"{d} is the dimensional formula of {q}. In SI base units that is {si}.",
  "t2":"{n} {old} = {n} × {f} = {v} {si}: each base unit is converted and raised to its own power.",
  "t3ok":"Both sides of {f} have {fd}, so the formula is dimensionally correct. A pure number like 2π or ½ cannot be checked this way.",
  "t3bad":"{f} gives {fd}, but the quantity on the sliders has {d}. They do not match, so this formula cannot give that quantity.",
  "t4.pendulum":"In the lab, T = 2π√(L ÷ g): [L]^½ ÷ [L T⁻²]^½ = [T], a time, as it must be. Ask: could T depend on the mass of the bob? Dimensions say no.",
  "t4.speed":"To change km/h to m/s, multiply by 1000 m ÷ 3600 s = 5/18. A 72 km/h car moves 20 m every second.",
  "t4.cooker":"Pressure is force per area, [M L⁻¹ T⁻²]. A pressure cooker runs about 1 × 10⁵ Pa above the air outside, so water boils near 120 °C and food cooks faster.",
  "t4.drag":"If drag depends only on air density ρ, area A and speed v, the only mix with the dimensions of force is ρAv². So doubling speed makes drag about 4 times bigger.",
  "q1":"On the board: a quantity has the dimensional formula {d}. Write its SI unit and convert {n} {old} into SI units.",
  "q2":"A car moves at {v} km/h. What is its speed in m/s?",
  "q3":"Convert a {q} of {x} {u} into CGS units ({cgs}).",
  "q4a":"The time period T of a pendulum may depend on the mass m, the length L and g. Use dimensions to find the formula.",
  "q4b":"The speed v of a wave on a string depends on the tension F and the mass per metre μ. Use dimensions to find the formula.",
  "q4c":"The speed v of sound in a gas depends on its pressure p and density ρ. Use dimensions to find the formula.",
  "u.q":"{q} → {d}",
  "c.ok":"✓ dimensions match","c.bad":"✗ dimensions do not match","c.conv":"unit conversion","c.qty":"quantity"
 },
 es:{
  "sw.per":"por","sw.wMass":"masa","sw.wLength":"longitud","sw.wTime":"tiempo","sw.noBasics":"ninguna magnitud básica (un número sin más)","sw.noUnit":"(sin unidad)","sw.w_trillion":"billones","sw.w_billion":"mil millones","sw.w_million":"millones","sw.in_pendulumC":"En un laboratorio de péndulos, un libro antiguo da un valor de {n} {u}, usando gramos (g), centímetros (cm) y segundos (s).","sw.in_speedK":"En un viaje en coche, un valor aparece como {n} {u}, usando kilogramos (kg), kilómetros (km) y horas (h).","sw.in_cookerC":"Un libro antiguo da para una olla a presión un valor de {n} {u}, usando gramos (g), centímetros (cm) y segundos (s).","sw.in_dragC":"Un libro antiguo da el empuje del aire sobre un ciclista como {n} {u}, usando gramos (g), centímetros (cm) y segundos (s).","sw.basics":"Toda unidad se construye con tres magnitudes básicas: <b>masa</b> (cuánta materia), <b>longitud</b> (qué distancia) y <b>tiempo</b> (cuánto dura). Los controles dicen {w}, que es <b>{qn}</b>.","sw.fm_pendulumOk":"La fórmula g = 4π² × longitud ÷ tiempo² (4π² es solo un número) da {w}. Eso <b>coincide</b>, así que la fórmula tiene sentido.","sw.fm_pendulumNo":"La fórmula g = 4π² × longitud ÷ tiempo² (4π² es solo un número) da {w}. Eso <b>no coincide</b> con los controles, así que esta fórmula no puede dar esa magnitud.","sw.fm_speedOk":"La fórmula rapidez = distancia ÷ tiempo da {w}. Eso <b>coincide</b>, así que la fórmula tiene sentido.","sw.fm_speedNo":"La fórmula rapidez = distancia ÷ tiempo da {w}. Eso <b>no coincide</b> con los controles, así que esta fórmula no puede dar esa magnitud.","sw.fm_cookerOk":"La fórmula presión = fuerza ÷ área da {w}. Eso <b>coincide</b>, así que la fórmula tiene sentido.","sw.fm_cookerNo":"La fórmula presión = fuerza ÷ área da {w}. Eso <b>no coincide</b> con los controles, así que esta fórmula no puede dar esa magnitud.","sw.fm_dragOk":"La fórmula resistencia = ½ × número × densidad del aire × área × rapidez² da {w}. Eso <b>coincide</b>, así que la fórmula tiene sentido.","sw.fm_dragNo":"La fórmula resistencia = ½ × número × densidad del aire × área × rapidez² da {w}. Eso <b>no coincide</b> con los controles, así que esta fórmula no puede dar esa magnitud.","sw.plainNum":"Un número sin más no tiene unidades, así que nada cambia: se queda en <b>{n}</b>.","sw.convC":"1 g = 0.001 kg y 1 cm = 0.01 m, así que 1 {old} = {f} {si}. Entonces {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.convK":"1 km = 1,000 m y 1 h = 3,600 s, así que 1 {old} = {f} {si}. Entonces {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.called":"(llamado {nm})","sw.pow10":"\"× 10\" con un numerito arriba significa: mueve la coma decimal tantos lugares (a la derecha si es positivo, a la izquierda si es negativo).","sw.tryOk":"Pruébalo: mueve el control del tiempo y mira cómo \"✓ las dimensiones coinciden\" pasa a \"✗ las dimensiones no coinciden\".","sw.tryFix":"Pruébalo: pon los controles en masa {a}, longitud {b}, tiempo {c} y mira cómo \"✗\" pasa a \"✓ las dimensiones coinciden\".",
  "t5":"El SI tiene siete unidades básicas: metro (longitud), kilogramo (masa), segundo (tiempo), ampere (corriente), kelvin (temperatura), mol (cantidad) y candela (luz). Las demás se forman con ellas: aquí {q} es {si}.",
  "t6":"Límites del análisis dimensional: no halla números puros (2π, ½), no distingue sen, log o eˣ, falla si una magnitud depende de más de tres, y una fórmula con suma (s = ut + ½at²) no se puede deducir, solo comprobar.",
  "q5":"Escribe el {u}, unidad SI de {q}, en unidades básicas del SI.",
  "q6":"Un estudiante escribe {f}. Compruébala con dimensiones. ¿Demuestra eso que la fórmula es correcta?",
  "s6a":"Cada término tiene dimensiones {d}, así que la fórmula es dimensionalmente correcta.",
  "s6b":"Pero la fórmula verdadera es {c}: las dimensiones no hallan números puros como ½, 2 o 2π.",
  "a6":"Dimensionalmente correcta, pero aun así incorrecta",
  "name":"Unidades y análisis dimensional",
  "fsub":"toda magnitud se construye con masa [M], longitud [L] y tiempo [T]; los dos lados de una fórmula correcta tienen las mismas dimensiones, y los exponentes dicen cómo convertir unidades",
  "idea":"La rapidez es una longitud dividida por un tiempo, [L T⁻¹]; la fuerza es masa × aceleración, [M L T⁻²]. Escribir así una magnitud permite comprobar una fórmula (los dos lados deben coincidir), convertir unidades (cada unidad base se convierte y se eleva a su exponente) e incluso adivinar de qué depende. No sirve para hallar números puros como 2π o ½.",
  "p.a":"exponente de la masa a (en M)","p.b":"exponente de la longitud b (en L)","p.c":"exponente del tiempo c (en T)","p.n":"valor en las unidades antiguas",
  "ex.pendulum":"⏱️ Comprobar la fórmula del péndulo","ex.speed":"🚗 Pasar de km/h a m/s","ex.cooker":"🍲 Presión en una olla exprés","ex.drag":"🚴 Estimar la resistencia del aire en bici",
  "v.q":"magnitud","v.dims":"fórmula dimensional","v.si":"unidad del SI","v.f":"factor de conversión","v.v":"valor convertido","v.check":"comprobación de la fórmula",
  "qn.none":"adimensional (un cociente)","qn.mass":"masa","qn.length":"longitud","qn.time":"tiempo","qn.area":"área","qn.volume":"volumen","qn.speed":"rapidez","qn.acc":"aceleración","qn.mom":"cantidad de movimiento",
  "qn.force":"fuerza","qn.energy":"energía o trabajo","qn.power":"potencia","qn.pressure":"presión o esfuerzo","qn.density":"densidad","qn.freq":"frecuencia","qn.stiff":"constante elástica o tensión superficial",
  "qn.visc":"viscosidad","qn.inertia":"momento de inercia","qn.angmom":"momento angular","qn.grav":"constante gravitatoria G","qn.other":"una magnitud derivada",
  "t1":"{d} es la fórmula dimensional de: {q}. En unidades base del SI es {si}.",
  "t2":"{n} {old} = {n} × {f} = {v} {si}: cada unidad base se convierte y se eleva a su propio exponente.",
  "t3ok":"Los dos lados de {f} tienen {fd}, así que la fórmula es dimensionalmente correcta. Un número puro como 2π o ½ no se puede comprobar así.",
  "t3bad":"{f} da {fd}, pero la magnitud de los deslizadores tiene {d}. No coinciden, así que esta fórmula no puede dar esa magnitud.",
  "t4.pendulum":"En el laboratorio, T = 2π√(L ÷ g): [L]^½ ÷ [L T⁻²]^½ = [T], un tiempo, como debe ser. Pregunta: ¿podría T depender de la masa? Las dimensiones dicen que no.",
  "t4.speed":"Para pasar de km/h a m/s se multiplica por 1000 m ÷ 3600 s = 5/18. Un coche a 72 km/h recorre 20 m cada segundo.",
  "t4.cooker":"La presión es fuerza por área, [M L⁻¹ T⁻²]. Una olla exprés trabaja a unos 1 × 10⁵ Pa por encima del aire exterior, así que el agua hierve cerca de 120 °C y la comida se cuece antes.",
  "t4.drag":"Si la resistencia depende solo de la densidad del aire ρ, el área A y la rapidez v, la única combinación con dimensiones de fuerza es ρAv². Por eso al doblar la rapidez la resistencia se hace unas 4 veces mayor.",
  "q1":"En la pizarra: una magnitud tiene la fórmula dimensional {d}. Escribe su unidad del SI y convierte {n} {old} a unidades del SI.",
  "q2":"Un coche va a {v} km/h. ¿Cuál es su rapidez en m/s?",
  "q3":"Convierte {x} {u} ({q}) a unidades CGS ({cgs}).",
  "q4a":"El periodo T de un péndulo podría depender de la masa m, la longitud L y g. Usa las dimensiones para hallar la fórmula.",
  "q4b":"La rapidez v de una onda en una cuerda depende de la tensión F y de la masa por metro μ. Usa las dimensiones para hallar la fórmula.",
  "q4c":"La rapidez v del sonido en un gas depende de su presión p y su densidad ρ. Usa las dimensiones para hallar la fórmula.",
  "u.q":"{q} → {d}",
  "c.ok":"✓ las dimensiones coinciden","c.bad":"✗ las dimensiones no coinciden","c.conv":"conversión de unidades","c.qty":"magnitud"
 },
 hi:{
  "sw.per":"/","sw.wMass":"द्रव्यमान","sw.wLength":"लंबाई","sw.wTime":"समय","sw.noBasics":"कोई मूल राशि नहीं (एक सादी संख्या)","sw.noUnit":"(कोई मात्रक नहीं)","sw.w_trillion":"ट्रिलियन","sw.w_billion":"बिलियन","sw.w_million":"मिलियन","sw.in_pendulumC":"लोलक की एक प्रयोगशाला में एक पुरानी किताब यह मान देती है: {n} {u}, ग्राम (g), सेंटीमीटर (cm) और सेकंड (s) में।","sw.in_speedK":"एक कार यात्रा में एक मान ऐसे दिया गया है: {n} {u}, किलोग्राम (kg), किलोमीटर (km) और घंटे (h) में।","sw.in_cookerC":"एक पुरानी किताब प्रेशर कुकर का यह मान देती है: {n} {u}, ग्राम (g), सेंटीमीटर (cm) और सेकंड (s) में।","sw.in_dragC":"एक पुरानी किताब साइकिल सवार पर हवा का धक्का ऐसे देती है: {n} {u}, ग्राम (g), सेंटीमीटर (cm) और सेकंड (s) में।","sw.basics":"हर मात्रक तीन मूल राशियों से बनता है: <b>द्रव्यमान</b> (कितना पदार्थ), <b>लंबाई</b> (कितनी दूर) और <b>समय</b> (कितनी देर)। स्लाइडर बताते हैं: {w}, यानी <b>{qn}</b>।","sw.fm_pendulumOk":"सूत्र g = 4π² × लंबाई ÷ समय² (4π² बस एक संख्या है) देता है: {w}। यह <b>मेल खाता है</b>, इसलिए सूत्र सही बैठता है।","sw.fm_pendulumNo":"सूत्र g = 4π² × लंबाई ÷ समय² (4π² बस एक संख्या है) देता है: {w}। यह स्लाइडरों से <b>मेल नहीं खाता</b>, इसलिए यह सूत्र वह राशि नहीं दे सकता।","sw.fm_speedOk":"सूत्र चाल = दूरी ÷ समय देता है: {w}। यह <b>मेल खाता है</b>, इसलिए सूत्र सही बैठता है।","sw.fm_speedNo":"सूत्र चाल = दूरी ÷ समय देता है: {w}। यह स्लाइडरों से <b>मेल नहीं खाता</b>, इसलिए यह सूत्र वह राशि नहीं दे सकता।","sw.fm_cookerOk":"सूत्र दाब = बल ÷ क्षेत्रफल देता है: {w}। यह <b>मेल खाता है</b>, इसलिए सूत्र सही बैठता है।","sw.fm_cookerNo":"सूत्र दाब = बल ÷ क्षेत्रफल देता है: {w}। यह स्लाइडरों से <b>मेल नहीं खाता</b>, इसलिए यह सूत्र वह राशि नहीं दे सकता।","sw.fm_dragOk":"सूत्र कर्षण = ½ × संख्या × हवा का घनत्व × क्षेत्रफल × चाल² देता है: {w}। यह <b>मेल खाता है</b>, इसलिए सूत्र सही बैठता है।","sw.fm_dragNo":"सूत्र कर्षण = ½ × संख्या × हवा का घनत्व × क्षेत्रफल × चाल² देता है: {w}। यह स्लाइडरों से <b>मेल नहीं खाता</b>, इसलिए यह सूत्र वह राशि नहीं दे सकता।","sw.plainNum":"सादी संख्या का कोई मात्रक नहीं होता, इसलिए कुछ नहीं बदलता: यह <b>{n}</b> ही रहती है।","sw.convC":"1 g = 0.001 kg और 1 cm = 0.01 m, इसलिए 1 {old} = {f} {si}। फिर {n} × {f} {e} <b>{v} {si}</b>{called}।","sw.convK":"1 km = 1,000 m और 1 h = 3,600 s, इसलिए 1 {old} = {f} {si}। फिर {n} × {f} {e} <b>{v} {si}</b>{called}।","sw.called":"(इसे {nm} कहते हैं)","sw.pow10":"\"× 10\" के साथ ऊपर लिखी छोटी संख्या का अर्थ: दशमलव बिंदु को उतने स्थान खिसकाइए (धनात्मक हो तो दाएँ, ऋणात्मक हो तो बाएँ)।","sw.tryOk":"करके देखिए: समय का स्लाइडर खिसकाइए और \"✓ विमाएँ मेल खाती हैं\" को \"✗ विमाएँ मेल नहीं खातीं\" में बदलते देखिए।","sw.tryFix":"करके देखिए: स्लाइडरों को द्रव्यमान {a}, लंबाई {b}, समय {c} पर रखिए और \"✗\" को \"✓ विमाएँ मेल खाती हैं\" में बदलते देखिए।",
  "t5":"SI में सात मूल मात्रक हैं: मीटर (लंबाई), किलोग्राम (द्रव्यमान), सेकंड (समय), ऐम्पियर (विद्युत धारा), केल्विन (ताप), मोल (पदार्थ की मात्रा) और कैन्डेला (ज्योति तीव्रता)। बाकी सब मात्रक इन्हीं से बनते हैं: यहाँ {q} = {si}।",
  "t6":"विमीय विश्लेषण की सीमाएँ: यह शुद्ध संख्याएँ (2π, ½) नहीं निकाल सकता, sin, log या eˣ में भेद नहीं करता, तीन से अधिक राशियों पर निर्भरता में असफल है, और योग वाला सूत्र (s = ut + ½at²) केवल जाँचा जा सकता है, व्युत्पन्न नहीं।",
  "q5":"{q} के SI मात्रक {u} को SI मूल मात्रकों में लिखिए।",
  "q6":"एक छात्र {f} लिखता है। विमाओं से जाँचिए। क्या यह जाँच सिद्ध करती है कि सूत्र सही है?",
  "s6a":"हर पद की विमाएँ {d} हैं, इसलिए सूत्र विमीय रूप से सही है।",
  "s6b":"पर सही सूत्र {c} है: विमाएँ ½, 2 या 2π जैसी शुद्ध संख्याएँ नहीं बता सकतीं।",
  "a6":"विमीय रूप से सही, फिर भी गलत",
  "name":"मात्रक और विमीय विश्लेषण",
  "fsub":"हर राशि द्रव्यमान [M], लंबाई [L] और समय [T] से बनती है; सही सूत्र के दोनों पक्षों की विमाएँ समान होती हैं, और घात बताती हैं कि मात्रक कैसे बदलें",
  "idea":"चाल लंबाई ÷ समय है, [L T⁻¹]; बल द्रव्यमान × त्वरण है, [M L T⁻²]। राशि को ऐसे लिखने से सूत्र जाँच सकते हैं (दोनों पक्ष मिलने चाहिए), मात्रक बदल सकते हैं (हर मूल मात्रक बदलकर अपनी घात तक उठाया जाता है) और यह भी अनुमान लगा सकते हैं कि राशि किन पर निर्भर है। 2π या ½ जैसी शुद्ध संख्याएँ इससे नहीं मिलतीं।",
  "p.a":"द्रव्यमान की घात a (M में)","p.b":"लंबाई की घात b (L में)","p.c":"समय की घात c (T में)","p.n":"पुराने मात्रकों में मान",
  "ex.pendulum":"⏱️ लोलक का सूत्र जाँचना","ex.speed":"🚗 km/h को m/s में बदलना","ex.cooker":"🍲 प्रेशर कुकर में दाब","ex.drag":"🚴 साइकिल सवार पर वायु प्रतिरोध का अनुमान",
  "v.q":"राशि","v.dims":"विमीय सूत्र","v.si":"मात्रक (अंतरराष्ट्रीय पद्धति)","v.f":"रूपांतरण गुणक","v.v":"बदला हुआ मान","v.check":"सूत्र की जाँच",
  "qn.none":"विमाहीन (एक अनुपात)","qn.mass":"द्रव्यमान","qn.length":"लंबाई","qn.time":"समय","qn.area":"क्षेत्रफल","qn.volume":"आयतन","qn.speed":"चाल","qn.acc":"त्वरण","qn.mom":"संवेग",
  "qn.force":"बल","qn.energy":"ऊर्जा या कार्य","qn.power":"शक्ति","qn.pressure":"दाब या प्रतिबल","qn.density":"घनत्व","qn.freq":"आवृत्ति","qn.stiff":"कमानी नियतांक या पृष्ठ तनाव",
  "qn.visc":"श्यानता","qn.inertia":"जड़त्व आघूर्ण","qn.angmom":"कोणीय संवेग","qn.grav":"गुरुत्वीय नियतांक G","qn.other":"एक व्युत्पन्न राशि",
  "t1":"{d} राशि ({q}) का विमीय सूत्र है। मूल मात्रकों में यह {si} है।",
  "t2":"{n} {old} = {n} × {f} = {v} {si}: हर मूल मात्रक बदला जाता है और अपनी घात तक उठाया जाता है।",
  "t3ok":"{f} के दोनों पक्षों की विमाएँ {fd} हैं, इसलिए सूत्र विमीय रूप से सही है। 2π या ½ जैसी शुद्ध संख्या ऐसे नहीं जाँची जा सकती।",
  "t3bad":"{f} से {fd} मिलता है, पर स्लाइडर वाली राशि की विमाएँ {d} हैं। ये मेल नहीं खातीं, इसलिए यह सूत्र वह राशि नहीं दे सकता।",
  "t4.pendulum":"प्रयोगशाला में T = 2π√(L ÷ g): [L]^½ ÷ [L T⁻²]^½ = [T], यानी समय, जैसा होना चाहिए। पूछिए: क्या T गोलक के द्रव्यमान पर निर्भर हो सकता है? विमाएँ कहती हैं नहीं।",
  "t4.speed":"km/h को m/s में बदलने के लिए 1000 m ÷ 3600 s = 5/18 से गुणा करें। 72 km/h वाली कार हर सेकंड 20 m चलती है।",
  "t4.cooker":"दाब प्रति क्षेत्रफल बल है, [M L⁻¹ T⁻²]। प्रेशर कुकर बाहर की हवा से लगभग 1 × 10⁵ Pa अधिक दाब पर चलता है, इसलिए पानी लगभग 120 °C पर उबलता है और खाना जल्दी पकता है।",
  "t4.drag":"यदि वायु प्रतिरोध केवल वायु के घनत्व ρ, क्षेत्रफल A और चाल v पर निर्भर हो, तो बल की विमाओं वाला एकमात्र मेल ρAv² है। इसलिए चाल दोगुनी करने पर प्रतिरोध लगभग 4 गुना हो जाता है।",
  "q1":"बोर्ड पर: एक राशि का विमीय सूत्र {d} है। उसका मूल मात्रक लिखें और {n} {old} को मूल मात्रकों में बदलें।",
  "q2":"एक कार {v} km/h से चलती है। m/s में उसकी चाल क्या है?",
  "q3":"{x} {u} ({q}) को सेंटीमीटर-ग्राम-सेकंड मात्रकों ({cgs}) में बदलें।",
  "q4a":"लोलक का आवर्तकाल T द्रव्यमान m, लंबाई L और g पर निर्भर हो सकता है। विमाओं से सूत्र ज्ञात करें।",
  "q4b":"डोरी पर तरंग की चाल v तनाव F और प्रति मीटर द्रव्यमान μ पर निर्भर है। विमाओं से सूत्र ज्ञात करें।",
  "q4c":"गैस में ध्वनि की चाल v उसके दाब p और घनत्व ρ पर निर्भर है। विमाओं से सूत्र ज्ञात करें।",
  "u.q":"{q} → {d}",
  "c.ok":"✓ विमाएँ मेल खाती हैं","c.bad":"✗ विमाएँ मेल नहीं खातीं","c.conv":"मात्रक रूपांतरण","c.qty":"राशि"
 },
 te:{
  "sw.per":"/","sw.wMass":"ద్రవ్యరాశి","sw.wLength":"పొడవు","sw.wTime":"కాలం","sw.noBasics":"ఏ ప్రాథమిక రాశీ లేదు (ఒక సాదా సంఖ్య)","sw.noUnit":"(ప్రమాణం లేదు)","sw.w_trillion":"ట్రిలియన్","sw.w_billion":"బిలియన్","sw.w_million":"మిలియన్","sw.in_pendulumC":"లోలకం ప్రయోగశాలలో ఒక పాత పుస్తకం ఇచ్చే విలువ: {n} {u}; గ్రాములు (g), సెంటీమీటర్లు (cm), సెకన్లు (s) వాడి.","sw.in_speedK":"ఒక కారు ప్రయాణంలో ఇచ్చిన విలువ: {n} {u}; కిలోగ్రాములు (kg), కిలోమీటర్లు (km), గంటలు (h) వాడి.","sw.in_cookerC":"ఒక పాత పుస్తకం ప్రెషర్ కుక్కర్‌కు ఇచ్చే విలువ: {n} {u}; గ్రాములు (g), సెంటీమీటర్లు (cm), సెకన్లు (s) వాడి.","sw.in_dragC":"ఒక పాత పుస్తకం సైక్లిస్ట్‌పై గాలి తోపును ఇలా ఇస్తుంది: {n} {u}; గ్రాములు (g), సెంటీమీటర్లు (cm), సెకన్లు (s) వాడి.","sw.basics":"ప్రతి ప్రమాణం మూడు ప్రాథమిక రాశులతో నిర్మితమవుతుంది: <b>ద్రవ్యరాశి</b> (ఎంత పదార్థం), <b>పొడవు</b> (ఎంత దూరం), <b>కాలం</b> (ఎంతసేపు). స్లైడర్లు చెప్పేది: {w}, అంటే <b>{qn}</b>.","sw.fm_pendulumOk":"సూత్రం g = 4π² × పొడవు ÷ కాలం² (4π² కేవలం ఒక సంఖ్య) ఇచ్చేది: {w}. అది <b>సరిపోతుంది</b>, కాబట్టి సూత్రం అర్థవంతం.","sw.fm_pendulumNo":"సూత్రం g = 4π² × పొడవు ÷ కాలం² (4π² కేవలం ఒక సంఖ్య) ఇచ్చేది: {w}. అది స్లైడర్లతో <b>సరిపోదు</b>, కాబట్టి ఈ సూత్రం ఆ రాశిని ఇవ్వలేదు.","sw.fm_speedOk":"సూత్రం వేగం = దూరం ÷ కాలం ఇచ్చేది: {w}. అది <b>సరిపోతుంది</b>, కాబట్టి సూత్రం అర్థవంతం.","sw.fm_speedNo":"సూత్రం వేగం = దూరం ÷ కాలం ఇచ్చేది: {w}. అది స్లైడర్లతో <b>సరిపోదు</b>, కాబట్టి ఈ సూత్రం ఆ రాశిని ఇవ్వలేదు.","sw.fm_cookerOk":"సూత్రం పీడనం = బలం ÷ వైశాల్యం ఇచ్చేది: {w}. అది <b>సరిపోతుంది</b>, కాబట్టి సూత్రం అర్థవంతం.","sw.fm_cookerNo":"సూత్రం పీడనం = బలం ÷ వైశాల్యం ఇచ్చేది: {w}. అది స్లైడర్లతో <b>సరిపోదు</b>, కాబట్టి ఈ సూత్రం ఆ రాశిని ఇవ్వలేదు.","sw.fm_dragOk":"సూత్రం కర్షణ = ½ × సంఖ్య × గాలి సాంద్రత × వైశాల్యం × వేగం² ఇచ్చేది: {w}. అది <b>సరిపోతుంది</b>, కాబట్టి సూత్రం అర్థవంతం.","sw.fm_dragNo":"సూత్రం కర్షణ = ½ × సంఖ్య × గాలి సాంద్రత × వైశాల్యం × వేగం² ఇచ్చేది: {w}. అది స్లైడర్లతో <b>సరిపోదు</b>, కాబట్టి ఈ సూత్రం ఆ రాశిని ఇవ్వలేదు.","sw.plainNum":"సాదా సంఖ్యకు ప్రమాణాలు ఉండవు, కాబట్టి ఏమీ మారదు: విలువ <b>{n}</b>.","sw.convC":"1 g = 0.001 kg, 1 cm = 0.01 m, కాబట్టి 1 {old} = {f} {si}. తర్వాత {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.convK":"1 km = 1,000 m, 1 h = 3,600 s, కాబట్టి 1 {old} = {f} {si}. తర్వాత {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.called":"(దీన్ని {nm} అంటారు)","sw.pow10":"\"× 10\" పక్కన పైకి రాసిన చిన్న సంఖ్య అర్థం: దశాంశ బిందువును అన్ని స్థానాలు జరపండి (ధనాత్మకమైతే కుడికి, ఋణాత్మకమైతే ఎడమకు).","sw.tryOk":"ప్రయత్నించండి: కాలం స్లైడర్‌ను కదిలించి, \"✓ మితులు సరిపోయాయి\" అనేది \"✗ మితులు సరిపోలేదు\" గా మారడం చూడండి.","sw.tryFix":"ప్రయత్నించండి: స్లైడర్లను ఇలా పెట్టండి: ద్రవ్యరాశి {a}, పొడవు {b}, కాలం {c}. తర్వాత \"✗\" అనేది \"✓ మితులు సరిపోయాయి\" గా మారడం చూడండి.",
  "t5":"SI లో ఏడు ప్రాథమిక ప్రమాణాలు: మీటరు (పొడవు), కిలోగ్రాము (ద్రవ్యరాశి), సెకను (కాలం), ఆంపియర్ (విద్యుత్ ప్రవాహం), కెల్విన్ (ఉష్ణోగ్రత), మోల్ (పదార్థ పరిమాణం), కాండెలా (కాంతి తీవ్రత). మిగతా ప్రమాణాలన్నీ వీటితోనే: ఇక్కడ {q} = {si}.",
  "t6":"మితీయ విశ్లేషణ పరిమితులు: ఇది శుద్ధ సంఖ్యలను (2π, ½) కనుగొనలేదు, sin, log, eˣ మధ్య తేడా చెప్పలేదు, మూడు కంటే ఎక్కువ రాశులపై ఆధారపడితే విఫలమవుతుంది, మొత్తం ఉన్న సూత్రాన్ని (s = ut + ½at²) సరిచూడగలదు కానీ రాబట్టలేదు.",
  "q5":"{q} యొక్క SI ప్రమాణం {u} ను SI ప్రాథమిక ప్రమాణాలలో రాయండి.",
  "q6":"ఒక విద్యార్థి {f} అని రాశాడు. మితులతో సరిచూడండి. ఆ సరిచూపు సూత్రం సరైనదని నిరూపిస్తుందా?",
  "s6a":"ప్రతి పదానికి మితులు {d}, కాబట్టి సూత్రం మితీయంగా సరైనది.",
  "s6b":"కానీ నిజమైన సూత్రం {c}: ½, 2, 2π వంటి శుద్ధ సంఖ్యలను మితులు కనుగొనలేవు.",
  "a6":"మితీయంగా సరైనది, అయినా తప్పు",
  "name":"ప్రమాణాలు, మితీయ విశ్లేషణ",
  "fsub":"ప్రతి రాశి ద్రవ్యరాశి [M], పొడవు [L], కాలం [T] లతో నిర్మితం; సరైన సూత్రం రెండు వైపులా ఒకే మితులు ఉంటాయి, ఘాతాలు ప్రమాణాలను ఎలా మార్చాలో చెబుతాయి",
  "idea":"వడి పొడవు ÷ కాలం, [L T⁻¹]; బలం ద్రవ్యరాశి × త్వరణం, [M L T⁻²]. రాశిని ఇలా రాస్తే సూత్రాన్ని సరిచూడవచ్చు (రెండు వైపులా సరిపోవాలి), ప్రమాణాలు మార్చవచ్చు (ప్రతి ప్రాథమిక ప్రమాణం మార్చి దాని ఘాతానికి పెంచాలి), రాశి వేటిపై ఆధారపడుతుందో ఊహించవచ్చు. 2π, ½ వంటి శుద్ధ సంఖ్యలు దీనితో రావు.",
  "p.a":"ద్రవ్యరాశి ఘాతం a (M లో)","p.b":"పొడవు ఘాతం b (L లో)","p.c":"కాలం ఘాతం c (T లో)","p.n":"పాత ప్రమాణాల్లో విలువ",
  "ex.pendulum":"⏱️ లోలకం సూత్రం సరిచూడటం","ex.speed":"🚗 km/h ను m/s గా మార్చడం","ex.cooker":"🍲 ప్రెషర్ కుక్కర్‌లో పీడనం","ex.drag":"🚴 సైకిల్‌పై గాలి నిరోధం అంచనా",
  "v.q":"రాశి","v.dims":"మితి సూత్రం","v.si":"అంతర్జాతీయ ప్రమాణం","v.f":"మార్పిడి గుణకం","v.v":"మార్చిన విలువ","v.check":"సూత్రం సరిచూపు",
  "qn.none":"మితిరహితం (ఒక నిష్పత్తి)","qn.mass":"ద్రవ్యరాశి","qn.length":"పొడవు","qn.time":"కాలం","qn.area":"వైశాల్యం","qn.volume":"ఘనపరిమాణం","qn.speed":"వడి","qn.acc":"త్వరణం","qn.mom":"ద్రవ్యవేగం",
  "qn.force":"బలం","qn.energy":"శక్తి లేదా పని","qn.power":"సామర్థ్యం","qn.pressure":"పీడనం లేదా ప్రతిబలం","qn.density":"సాంద్రత","qn.freq":"పౌనఃపున్యం","qn.stiff":"స్ప్రింగ్ స్థిరాంకం లేదా తలతన్యత",
  "qn.visc":"స్నిగ్ధత","qn.inertia":"జడత్వ భ్రామకం","qn.angmom":"కోణీయ ద్రవ్యవేగం","qn.grav":"గురుత్వ స్థిరాంకం G","qn.other":"ఒక ఉత్పన్న రాశి",
  "t1":"{d} అనేది రాశి ({q}) మితి సూత్రం. ప్రాథమిక ప్రమాణాల్లో ఇది {si}.",
  "t2":"{n} {old} = {n} × {f} = {v} {si}: ప్రతి ప్రాథమిక ప్రమాణాన్ని మార్చి దాని ఘాతానికి పెంచుతారు.",
  "t3ok":"{f} రెండు వైపులా మితులు {fd}, కాబట్టి సూత్రం మితీయంగా సరైనది. 2π, ½ వంటి శుద్ధ సంఖ్యను ఇలా సరిచూడలేం.",
  "t3bad":"{f} నుండి {fd} వస్తుంది, కానీ స్లైడర్‌ల రాశి మితులు {d}. ఇవి సరిపోవు, కాబట్టి ఈ సూత్రం ఆ రాశిని ఇవ్వలేదు.",
  "t4.pendulum":"ప్రయోగశాలలో T = 2π√(L ÷ g): [L]^½ ÷ [L T⁻²]^½ = [T], అంటే కాలం, ఉండాల్సినట్లే. అడగండి: T గోళం ద్రవ్యరాశిపై ఆధారపడుతుందా? మితులు కాదంటాయి.",
  "t4.speed":"km/h ను m/s గా మార్చడానికి 1000 m ÷ 3600 s = 5/18 తో గుణించండి. 72 km/h కారు ప్రతి సెకనుకు 20 m కదులుతుంది.",
  "t4.cooker":"పీడనం అంటే వైశాల్యంపై బలం, [M L⁻¹ T⁻²]. ప్రెషర్ కుక్కర్ బయటి గాలి కంటే సుమారు 1 × 10⁵ Pa ఎక్కువ పీడనంలో పనిచేస్తుంది, కాబట్టి నీరు సుమారు 120 °C వద్ద మరిగి ఆహారం త్వరగా ఉడుకుతుంది.",
  "t4.drag":"గాలి నిరోధం గాలి సాంద్రత ρ, వైశాల్యం A, వడి v పై మాత్రమే ఆధారపడితే, బలం మితులు గల ఒకే కలయిక ρAv². కాబట్టి వడి రెట్టింపైతే నిరోధం సుమారు 4 రెట్లు.",
  "q1":"బోర్డుపై: ఒక రాశి మితి సూత్రం {d}. దాని ప్రాథమిక ప్రమాణం రాసి {n} {old} ను ప్రాథమిక ప్రమాణాల్లోకి మార్చండి.",
  "q2":"ఒక కారు {v} km/h తో కదులుతోంది. m/s లో దాని వడి ఎంత?",
  "q3":"{x} {u} ({q}) ను సెంటీమీటర్-గ్రాము-సెకను ప్రమాణాల్లోకి ({cgs}) మార్చండి.",
  "q4a":"లోలకం ఆవర్తన కాలం T ద్రవ్యరాశి m, పొడవు L, g లపై ఆధారపడవచ్చు. మితులతో సూత్రం కనుగొనండి.",
  "q4b":"తీగపై తరంగ వడి v తన్యత F, మీటరుకు ద్రవ్యరాశి μ లపై ఆధారపడుతుంది. మితులతో సూత్రం కనుగొనండి.",
  "q4c":"వాయువులో ధ్వని వడి v దాని పీడనం p, సాంద్రత ρ లపై ఆధారపడుతుంది. మితులతో సూత్రం కనుగొనండి.",
  "u.q":"{q} → {d}",
  "c.ok":"✓ మితులు సరిపోయాయి","c.bad":"✗ మితులు సరిపోలేదు","c.conv":"ప్రమాణ మార్పిడి","c.qty":"రాశి"
 },
 ta:{
  "sw.per":"/","sw.wMass":"நிறை","sw.wLength":"நீளம்","sw.wTime":"நேரம்","sw.noBasics":"அடிப்படை அளவு எதுவும் இல்லை (வெறும் எண்)","sw.noUnit":"(அலகு இல்லை)","sw.w_trillion":"டிரில்லியன்","sw.w_billion":"பில்லியன்","sw.w_million":"மில்லியன்","sw.in_pendulumC":"ஊசல் ஆய்வகத்தில் ஒரு பழைய புத்தகம் தரும் மதிப்பு: {n} {u}; கிராம் (g), சென்டிமீட்டர் (cm), விநாடி (s) பயன்படுத்தி.","sw.in_speedK":"ஒரு கார் பயணத்தில் தரப்பட்ட மதிப்பு: {n} {u}; கிலோகிராம் (kg), கிலோமீட்டர் (km), மணி (h) பயன்படுத்தி.","sw.in_cookerC":"ஒரு பழைய புத்தகம் அழுத்தச் சமையல் கலனுக்குத் தரும் மதிப்பு: {n} {u}; கிராம் (g), சென்டிமீட்டர் (cm), விநாடி (s) பயன்படுத்தி.","sw.in_dragC":"ஒரு பழைய புத்தகம் மிதிவண்டி ஓட்டுநர் மீது காற்றின் தள்ளலை இப்படித் தருகிறது: {n} {u}; கிராம் (g), சென்டிமீட்டர் (cm), விநாடி (s) பயன்படுத்தி.","sw.basics":"ஒவ்வோர் அலகும் மூன்று அடிப்படை அளவுகளால் ஆனது: <b>நிறை</b> (எவ்வளவு பொருள்), <b>நீளம்</b> (எவ்வளவு தூரம்), <b>நேரம்</b> (எவ்வளவு நேரம்). நகர்த்திகள் சொல்வது: {w}, அதாவது <b>{qn}</b>.","sw.fm_pendulumOk":"சூத்திரம் g = 4π² × நீளம் ÷ நேரம்² (4π² வெறும் ஓர் எண்) தருவது: {w}. அது <b>பொருந்துகிறது</b>, எனவே சூத்திரம் அர்த்தமுள்ளது.","sw.fm_pendulumNo":"சூத்திரம் g = 4π² × நீளம் ÷ நேரம்² (4π² வெறும் ஓர் எண்) தருவது: {w}. அது நகர்த்திகளுடன் <b>பொருந்தவில்லை</b>, எனவே இந்தச் சூத்திரம் அந்த அளவைத் தர முடியாது.","sw.fm_speedOk":"சூத்திரம் வேகம் = தூரம் ÷ நேரம் தருவது: {w}. அது <b>பொருந்துகிறது</b>, எனவே சூத்திரம் அர்த்தமுள்ளது.","sw.fm_speedNo":"சூத்திரம் வேகம் = தூரம் ÷ நேரம் தருவது: {w}. அது நகர்த்திகளுடன் <b>பொருந்தவில்லை</b>, எனவே இந்தச் சூத்திரம் அந்த அளவைத் தர முடியாது.","sw.fm_cookerOk":"சூத்திரம் அழுத்தம் = விசை ÷ பரப்பு தருவது: {w}. அது <b>பொருந்துகிறது</b>, எனவே சூத்திரம் அர்த்தமுள்ளது.","sw.fm_cookerNo":"சூத்திரம் அழுத்தம் = விசை ÷ பரப்பு தருவது: {w}. அது நகர்த்திகளுடன் <b>பொருந்தவில்லை</b>, எனவே இந்தச் சூத்திரம் அந்த அளவைத் தர முடியாது.","sw.fm_dragOk":"சூத்திரம் இழுவை = ½ × எண் × காற்றின் அடர்த்தி × பரப்பு × வேகம்² தருவது: {w}. அது <b>பொருந்துகிறது</b>, எனவே சூத்திரம் அர்த்தமுள்ளது.","sw.fm_dragNo":"சூத்திரம் இழுவை = ½ × எண் × காற்றின் அடர்த்தி × பரப்பு × வேகம்² தருவது: {w}. அது நகர்த்திகளுடன் <b>பொருந்தவில்லை</b>, எனவே இந்தச் சூத்திரம் அந்த அளவைத் தர முடியாது.","sw.plainNum":"வெறும் எண்ணுக்கு அலகுகள் இல்லை, எனவே எதுவும் மாறாது: மதிப்பு <b>{n}</b>.","sw.convC":"1 g = 0.001 kg, 1 cm = 0.01 m, எனவே 1 {old} = {f} {si}. பிறகு {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.convK":"1 km = 1,000 m, 1 h = 3,600 s, எனவே 1 {old} = {f} {si}. பிறகு {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.called":"(இது {nm} எனப்படும்)","sw.pow10":"\"× 10\" அருகில் மேலே எழுதிய சிறிய எண்ணின் பொருள்: தசமப் புள்ளியை அத்தனை இடங்கள் நகர்த்துங்கள் (நேர்மறை என்றால் வலப்புறம், எதிர்மறை என்றால் இடப்புறம்).","sw.tryOk":"முயன்று பாருங்கள்: நேர நகர்த்தியை நகர்த்தி, \"✓ பரிமாணங்கள் பொருந்துகின்றன\" என்பது \"✗ பரிமாணங்கள் பொருந்தவில்லை\" என மாறுவதைப் பாருங்கள்.","sw.tryFix":"முயன்று பாருங்கள்: நகர்த்திகளை இப்படி வையுங்கள்: நிறை {a}, நீளம் {b}, நேரம் {c}. பிறகு \"✗\" என்பது \"✓ பரிமாணங்கள் பொருந்துகின்றன\" என மாறுவதைப் பாருங்கள்.",
  "t5":"SI-இல் ஏழு அடிப்படை அலகுகள்: மீட்டர் (நீளம்), கிலோகிராம் (நிறை), வினாடி (காலம்), ஆம்பியர் (மின்னோட்டம்), கெல்வின் (வெப்பநிலை), மோல் (பொருளின் அளவு), கேண்டெலா (ஒளிச்செறிவு). மற்ற அலகுகள் எல்லாம் இவற்றால் ஆனவை: இங்கு {q} = {si}.",
  "t6":"பரிமாணப் பகுப்பாய்வின் வரம்புகள்: தூய எண்களை (2π, ½) காண முடியாது, sin, log, eˣ வேறுபாடு அறியாது, மூன்றுக்கு மேற்பட்ட அளவுகளைச் சார்ந்தால் தோற்கும், கூட்டல் உள்ள சூத்திரத்தை (s = ut + ½at²) சரிபார்க்கலாம், வருவிக்க முடியாது.",
  "q5":"{q}-இன் SI அலகு {u}-ஐ SI அடிப்படை அலகுகளில் எழுதுக.",
  "q6":"ஒரு மாணவர் {f} என்று எழுதுகிறார். பரிமாணங்களால் சரிபார்க்கவும். அந்தச் சரிபார்ப்பு சூத்திரம் சரி என நிரூபிக்குமா?",
  "s6a":"ஒவ்வொரு உறுப்புக்கும் பரிமாணம் {d}, எனவே சூத்திரம் பரிமாண ரீதியாகச் சரி.",
  "s6b":"ஆனால் உண்மையான சூத்திரம் {c}: ½, 2, 2π போன்ற தூய எண்களைப் பரிமாணங்கள் காண முடியாது.",
  "a6":"பரிமாண ரீதியாகச் சரி, ஆனாலும் தவறு",
  "name":"அலகுகளும் பரிமாணப் பகுப்பாய்வும்",
  "fsub":"ஒவ்வொரு அளவும் நிறை [M], நீளம் [L], காலம் [T] ஆல் ஆனது; சரியான சூத்திரத்தின் இரு பக்கங்களுக்கும் ஒரே பரிமாணம், அடுக்குகள் அலகுகளை மாற்றும் வழியைச் சொல்கின்றன",
  "idea":"வேகம் நீளம் ÷ காலம், [L T⁻¹]; விசை நிறை × முடுக்கம், [M L T⁻²]. அளவை இப்படி எழுதினால் சூத்திரத்தைச் சரிபார்க்கலாம் (இரு பக்கமும் பொருந்த வேண்டும்), அலகுகளை மாற்றலாம் (ஒவ்வொரு அடிப்படை அலகும் மாற்றப்பட்டு அதன் அடுக்குக்கு உயர்த்தப்படும்), அளவு எவற்றைச் சார்ந்தது என்றும் ஊகிக்கலாம். 2π, ½ போன்ற தூய எண்களை இதனால் காண முடியாது.",
  "p.a":"நிறையின் அடுக்கு a (M இல்)","p.b":"நீளத்தின் அடுக்கு b (L இல்)","p.c":"காலத்தின் அடுக்கு c (T இல்)","p.n":"பழைய அலகுகளில் மதிப்பு",
  "ex.pendulum":"⏱️ ஊசல் சூத்திரத்தைச் சரிபார்த்தல்","ex.speed":"🚗 km/h ஐ m/s ஆக மாற்றுதல்","ex.cooker":"🍲 அழுத்தக் குக்கரில் அழுத்தம்","ex.drag":"🚴 மிதிவண்டி மீது காற்றுத் தடை மதிப்பீடு",
  "v.q":"அளவு","v.dims":"பரிமாண வாய்பாடு","v.si":"பன்னாட்டு அலகு","v.f":"மாற்றுக் காரணி","v.v":"மாற்றிய மதிப்பு","v.check":"சூத்திரச் சரிபார்ப்பு",
  "qn.none":"பரிமாணமற்றது (ஒரு விகிதம்)","qn.mass":"நிறை","qn.length":"நீளம்","qn.time":"காலம்","qn.area":"பரப்பு","qn.volume":"கனஅளவு","qn.speed":"வேகம்","qn.acc":"முடுக்கம்","qn.mom":"உந்தம்",
  "qn.force":"விசை","qn.energy":"ஆற்றல் அல்லது வேலை","qn.power":"திறன்","qn.pressure":"அழுத்தம் அல்லது தகைவு","qn.density":"அடர்த்தி","qn.freq":"அதிர்வெண்","qn.stiff":"சுருள்வில் மாறிலி அல்லது பரப்பு இழுவிசை",
  "qn.visc":"பாகுநிலை","qn.inertia":"நிலைமத் திருப்புத்திறன்","qn.angmom":"கோண உந்தம்","qn.grav":"ஈர்ப்பியல் மாறிலி G","qn.other":"ஒரு வழி அளவு",
  "t1":"{d} என்பது அளவின் ({q}) பரிமாண வாய்பாடு. அடிப்படை அலகுகளில் இது {si}.",
  "t2":"{n} {old} = {n} × {f} = {v} {si}: ஒவ்வொரு அடிப்படை அலகும் மாற்றப்பட்டு அதன் அடுக்குக்கு உயர்த்தப்படுகிறது.",
  "t3ok":"{f} இன் இரு பக்கங்களுக்கும் {fd}, எனவே சூத்திரம் பரிமாண முறையில் சரி. 2π, ½ போன்ற தூய எண்ணை இப்படிச் சரிபார்க்க முடியாது.",
  "t3bad":"{f} தருவது {fd}, ஆனால் நழுவிகளின் அளவுக்கு {d}. இவை பொருந்தவில்லை, எனவே இந்தச் சூத்திரம் அந்த அளவைத் தர முடியாது.",
  "t4.pendulum":"ஆய்வகத்தில் T = 2π√(L ÷ g): [L]^½ ÷ [L T⁻²]^½ = [T], அதாவது காலம், இருக்க வேண்டியபடியே. கேளுங்கள்: T குண்டின் நிறையைச் சார்ந்திருக்குமா? பரிமாணங்கள் இல்லை என்கின்றன.",
  "t4.speed":"km/h ஐ m/s ஆக மாற்ற 1000 m ÷ 3600 s = 5/18 ஆல் பெருக்கவும். 72 km/h கார் ஒவ்வொரு வினாடியும் 20 m செல்கிறது.",
  "t4.cooker":"அழுத்தம் என்பது பரப்பின் மீதான விசை, [M L⁻¹ T⁻²]. அழுத்தக் குக்கர் வெளிக்காற்றை விடச் சுமார் 1 × 10⁵ Pa அதிக அழுத்தத்தில் இயங்குகிறது, எனவே நீர் சுமார் 120 °C இல் கொதித்து உணவு விரைவாக வேகிறது.",
  "t4.drag":"காற்றுத் தடை காற்றின் அடர்த்தி ρ, பரப்பு A, வேகம் v ஐ மட்டும் சார்ந்தால், விசையின் பரிமாணம் உள்ள ஒரே சேர்க்கை ρAv². எனவே வேகம் இரட்டிப்பானால் தடை சுமார் 4 மடங்கு.",
  "q1":"பலகையில்: ஓர் அளவின் பரிமாண வாய்பாடு {d}. அதன் அடிப்படை அலகை எழுதி {n} {old} ஐ அடிப்படை அலகுகளுக்கு மாற்றுக.",
  "q2":"ஒரு கார் {v} km/h இல் செல்கிறது. m/s இல் அதன் வேகம் என்ன?",
  "q3":"{x} {u} ({q}) ஐ சென்டிமீட்டர்-கிராம்-வினாடி அலகுகளுக்கு ({cgs}) மாற்றுக.",
  "q4a":"ஊசலின் அலைவுக் காலம் T நிறை m, நீளம் L, g ஐச் சார்ந்திருக்கலாம். பரிமாணங்களால் சூத்திரத்தைக் காண்க.",
  "q4b":"கம்பியில் அலையின் வேகம் v இழுவிசை F, மீட்டருக்கான நிறை μ ஐச் சார்ந்தது. பரிமாணங்களால் சூத்திரத்தைக் காண்க.",
  "q4c":"வாயுவில் ஒலியின் வேகம் v அதன் அழுத்தம் p, அடர்த்தி ρ ஐச் சார்ந்தது. பரிமாணங்களால் சூத்திரத்தைக் காண்க.",
  "u.q":"{q} → {d}",
  "c.ok":"✓ பரிமாணங்கள் பொருந்துகின்றன","c.bad":"✗ பரிமாணங்கள் பொருந்தவில்லை","c.conv":"அலகு மாற்றம்","c.qty":"அளவு"
 },
 kn:{
  "sw.per":"/","sw.wMass":"ರಾಶಿ","sw.wLength":"ಉದ್ದ","sw.wTime":"ಕಾಲ","sw.noBasics":"ಯಾವ ಮೂಲ ಪರಿಮಾಣವೂ ಇಲ್ಲ (ಕೇವಲ ಒಂದು ಸಂಖ್ಯೆ)","sw.noUnit":"(ಏಕಮಾನವಿಲ್ಲ)","sw.w_trillion":"ಟ್ರಿಲಿಯನ್","sw.w_billion":"ಬಿಲಿಯನ್","sw.w_million":"ಮಿಲಿಯನ್","sw.in_pendulumC":"ಲೋಲಕದ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ಹಳೆಯ ಪುಸ್ತಕ ಕೊಡುವ ಮೌಲ್ಯ: {n} {u}; ಗ್ರಾಂ (g), ಸೆಂಟಿಮೀಟರ್ (cm) ಮತ್ತು ಸೆಕೆಂಡ್ (s) ಬಳಸಿ.","sw.in_speedK":"ಒಂದು ಕಾರು ಪ್ರಯಾಣದಲ್ಲಿ ಕೊಟ್ಟ ಮೌಲ್ಯ: {n} {u}; ಕಿಲೋಗ್ರಾಂ (kg), ಕಿಲೋಮೀಟರ್ (km) ಮತ್ತು ಗಂಟೆ (h) ಬಳಸಿ.","sw.in_cookerC":"ಒಂದು ಹಳೆಯ ಪುಸ್ತಕ ಪ್ರೆಶರ್ ಕುಕ್ಕರ್‌ಗೆ ಕೊಡುವ ಮೌಲ್ಯ: {n} {u}; ಗ್ರಾಂ (g), ಸೆಂಟಿಮೀಟರ್ (cm) ಮತ್ತು ಸೆಕೆಂಡ್ (s) ಬಳಸಿ.","sw.in_dragC":"ಒಂದು ಹಳೆಯ ಪುಸ್ತಕ ಸೈಕಲ್ ಸವಾರನ ಮೇಲೆ ಗಾಳಿಯ ತಳ್ಳುವಿಕೆಯನ್ನು ಹೀಗೆ ಕೊಡುತ್ತದೆ: {n} {u}; ಗ್ರಾಂ (g), ಸೆಂಟಿಮೀಟರ್ (cm) ಮತ್ತು ಸೆಕೆಂಡ್ (s) ಬಳಸಿ.","sw.basics":"ಪ್ರತಿ ಏಕಮಾನವೂ ಮೂರು ಮೂಲ ಪರಿಮಾಣಗಳಿಂದ ಆಗಿದೆ: <b>ರಾಶಿ</b> (ಎಷ್ಟು ವಸ್ತು), <b>ಉದ್ದ</b> (ಎಷ್ಟು ದೂರ) ಮತ್ತು <b>ಕಾಲ</b> (ಎಷ್ಟು ಹೊತ್ತು). ಸ್ಲೈಡರ್‌ಗಳು ಹೇಳುವುದು: {w}, ಅಂದರೆ <b>{qn}</b>.","sw.fm_pendulumOk":"ಸೂತ್ರ g = 4π² × ಉದ್ದ ÷ ಕಾಲ² (4π² ಕೇವಲ ಒಂದು ಸಂಖ್ಯೆ) ಕೊಡುವುದು: {w}. ಅದು <b>ಹೊಂದುತ್ತದೆ</b>, ಆದ್ದರಿಂದ ಸೂತ್ರ ಅರ್ಥಪೂರ್ಣ.","sw.fm_pendulumNo":"ಸೂತ್ರ g = 4π² × ಉದ್ದ ÷ ಕಾಲ² (4π² ಕೇವಲ ಒಂದು ಸಂಖ್ಯೆ) ಕೊಡುವುದು: {w}. ಅದು ಸ್ಲೈಡರ್‌ಗಳೊಂದಿಗೆ <b>ಹೊಂದುವುದಿಲ್ಲ</b>, ಆದ್ದರಿಂದ ಈ ಸೂತ್ರ ಆ ಪರಿಮಾಣವನ್ನು ಕೊಡಲಾರದು.","sw.fm_speedOk":"ಸೂತ್ರ ವೇಗ = ದೂರ ÷ ಕಾಲ ಕೊಡುವುದು: {w}. ಅದು <b>ಹೊಂದುತ್ತದೆ</b>, ಆದ್ದರಿಂದ ಸೂತ್ರ ಅರ್ಥಪೂರ್ಣ.","sw.fm_speedNo":"ಸೂತ್ರ ವೇಗ = ದೂರ ÷ ಕಾಲ ಕೊಡುವುದು: {w}. ಅದು ಸ್ಲೈಡರ್‌ಗಳೊಂದಿಗೆ <b>ಹೊಂದುವುದಿಲ್ಲ</b>, ಆದ್ದರಿಂದ ಈ ಸೂತ್ರ ಆ ಪರಿಮಾಣವನ್ನು ಕೊಡಲಾರದು.","sw.fm_cookerOk":"ಸೂತ್ರ ಒತ್ತಡ = ಬಲ ÷ ವಿಸ್ತೀರ್ಣ ಕೊಡುವುದು: {w}. ಅದು <b>ಹೊಂದುತ್ತದೆ</b>, ಆದ್ದರಿಂದ ಸೂತ್ರ ಅರ್ಥಪೂರ್ಣ.","sw.fm_cookerNo":"ಸೂತ್ರ ಒತ್ತಡ = ಬಲ ÷ ವಿಸ್ತೀರ್ಣ ಕೊಡುವುದು: {w}. ಅದು ಸ್ಲೈಡರ್‌ಗಳೊಂದಿಗೆ <b>ಹೊಂದುವುದಿಲ್ಲ</b>, ಆದ್ದರಿಂದ ಈ ಸೂತ್ರ ಆ ಪರಿಮಾಣವನ್ನು ಕೊಡಲಾರದು.","sw.fm_dragOk":"ಸೂತ್ರ ಎಳೆತ = ½ × ಸಂಖ್ಯೆ × ಗಾಳಿಯ ಸಾಂದ್ರತೆ × ವಿಸ್ತೀರ್ಣ × ವೇಗ² ಕೊಡುವುದು: {w}. ಅದು <b>ಹೊಂದುತ್ತದೆ</b>, ಆದ್ದರಿಂದ ಸೂತ್ರ ಅರ್ಥಪೂರ್ಣ.","sw.fm_dragNo":"ಸೂತ್ರ ಎಳೆತ = ½ × ಸಂಖ್ಯೆ × ಗಾಳಿಯ ಸಾಂದ್ರತೆ × ವಿಸ್ತೀರ್ಣ × ವೇಗ² ಕೊಡುವುದು: {w}. ಅದು ಸ್ಲೈಡರ್‌ಗಳೊಂದಿಗೆ <b>ಹೊಂದುವುದಿಲ್ಲ</b>, ಆದ್ದರಿಂದ ಈ ಸೂತ್ರ ಆ ಪರಿಮಾಣವನ್ನು ಕೊಡಲಾರದು.","sw.plainNum":"ಕೇವಲ ಸಂಖ್ಯೆಗೆ ಏಕಮಾನಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಏನೂ ಬದಲಾಗುವುದಿಲ್ಲ: ಮೌಲ್ಯ <b>{n}</b>.","sw.convC":"1 g = 0.001 kg ಮತ್ತು 1 cm = 0.01 m, ಆದ್ದರಿಂದ 1 {old} = {f} {si}. ನಂತರ {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.convK":"1 km = 1,000 m ಮತ್ತು 1 h = 3,600 s, ಆದ್ದರಿಂದ 1 {old} = {f} {si}. ನಂತರ {n} × {f} {e} <b>{v} {si}</b>{called}.","sw.called":"(ಇದನ್ನು {nm} ಎನ್ನುತ್ತಾರೆ)","sw.pow10":"\"× 10\" ಪಕ್ಕ ಮೇಲೆ ಬರೆದ ಚಿಕ್ಕ ಸಂಖ್ಯೆಯ ಅರ್ಥ: ದಶಮಾಂಶ ಬಿಂದುವನ್ನು ಅಷ್ಟು ಸ್ಥಾನ ಸರಿಸಿ (ಧನಾತ್ಮಕವಾದರೆ ಬಲಕ್ಕೆ, ಋಣಾತ್ಮಕವಾದರೆ ಎಡಕ್ಕೆ).","sw.tryOk":"ಪ್ರಯತ್ನಿಸಿ: ಕಾಲದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, \"✓ ಆಯಾಮಗಳು ಹೊಂದುತ್ತವೆ\" ಎಂಬುದು \"✗ ಆಯಾಮಗಳು ಹೊಂದುವುದಿಲ್ಲ\" ಆಗುವುದನ್ನು ನೋಡಿ.","sw.tryFix":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್‌ಗಳನ್ನು ಹೀಗೆ ಇಡಿ: ರಾಶಿ {a}, ಉದ್ದ {b}, ಕಾಲ {c}. ನಂತರ \"✗\" ಎಂಬುದು \"✓ ಆಯಾಮಗಳು ಹೊಂದುತ್ತವೆ\" ಆಗುವುದನ್ನು ನೋಡಿ.",
  "t5":"SI ಯಲ್ಲಿ ಏಳು ಮೂಲ ಏಕಮಾನಗಳು: ಮೀಟರ್ (ಉದ್ದ), ಕಿಲೋಗ್ರಾಂ (ದ್ರವ್ಯರಾಶಿ), ಸೆಕೆಂಡ್ (ಕಾಲ), ಆಂಪಿಯರ್ (ವಿದ್ಯುತ್ ಪ್ರವಾಹ), ಕೆಲ್ವಿನ್ (ತಾಪ), ಮೋಲ್ (ವಸ್ತುವಿನ ಪ್ರಮಾಣ), ಕ್ಯಾಂಡೆಲಾ (ಬೆಳಕಿನ ತೀವ್ರತೆ). ಉಳಿದ ಏಕಮಾನಗಳೆಲ್ಲ ಇವುಗಳಿಂದಲೇ: ಇಲ್ಲಿ {q} = {si}.",
  "t6":"ಆಯಾಮ ವಿಶ್ಲೇಷಣೆಯ ಮಿತಿಗಳು: ಶುದ್ಧ ಸಂಖ್ಯೆಗಳನ್ನು (2π, ½) ಕಂಡುಹಿಡಿಯಲಾರದು, sin, log, eˣ ನಡುವೆ ವ್ಯತ್ಯಾಸ ತಿಳಿಯದು, ಮೂರಕ್ಕಿಂತ ಹೆಚ್ಚು ರಾಶಿಗಳ ಮೇಲೆ ಅವಲಂಬಿಸಿದರೆ ವಿಫಲ, ಮೊತ್ತವಿರುವ ಸೂತ್ರವನ್ನು (s = ut + ½at²) ಪರಿಶೀಲಿಸಬಹುದು, ನಿಷ್ಪಾದಿಸಲಾಗದು.",
  "q5":"{q} ಯ SI ಏಕಮಾನ {u} ಅನ್ನು SI ಮೂಲ ಏಕಮಾನಗಳಲ್ಲಿ ಬರೆಯಿರಿ.",
  "q6":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ {f} ಎಂದು ಬರೆಯುತ್ತಾನೆ. ಆಯಾಮಗಳಿಂದ ಪರಿಶೀಲಿಸಿ. ಆ ಪರಿಶೀಲನೆ ಸೂತ್ರ ಸರಿ ಎಂದು ಸಾಬೀತುಪಡಿಸುತ್ತದೆಯೇ?",
  "s6a":"ಪ್ರತಿ ಪದಕ್ಕೂ ಆಯಾಮ {d}, ಆದ್ದರಿಂದ ಸೂತ್ರ ಆಯಾಮಾತ್ಮಕವಾಗಿ ಸರಿ.",
  "s6b":"ಆದರೆ ನಿಜವಾದ ಸೂತ್ರ {c}: ½, 2, 2π ರಂತಹ ಶುದ್ಧ ಸಂಖ್ಯೆಗಳನ್ನು ಆಯಾಮಗಳು ಕಂಡುಹಿಡಿಯಲಾರವು.",
  "a6":"ಆಯಾಮಾತ್ಮಕವಾಗಿ ಸರಿ, ಆದರೂ ತಪ್ಪು",
  "name":"ಏಕಮಾನಗಳು ಮತ್ತು ಆಯಾಮ ವಿಶ್ಲೇಷಣೆ",
  "fsub":"ಪ್ರತಿ ಪರಿಮಾಣವೂ ರಾಶಿ [M], ಉದ್ದ [L], ಕಾಲ [T] ಗಳಿಂದ ರಚಿತ; ಸರಿಯಾದ ಸೂತ್ರದ ಎರಡೂ ಕಡೆ ಒಂದೇ ಆಯಾಮ, ಘಾತಗಳು ಏಕಮಾನಗಳನ್ನು ಬದಲಿಸುವ ರೀತಿ ಹೇಳುತ್ತವೆ",
  "idea":"ಜವ ಉದ್ದ ÷ ಕಾಲ, [L T⁻¹]; ಬಲ ರಾಶಿ × ವೇಗೋತ್ಕರ್ಷ, [M L T⁻²]. ಪರಿಮಾಣವನ್ನು ಹೀಗೆ ಬರೆದರೆ ಸೂತ್ರವನ್ನು ಪರಿಶೀಲಿಸಬಹುದು (ಎರಡೂ ಕಡೆ ಹೊಂದಬೇಕು), ಏಕಮಾನಗಳನ್ನು ಬದಲಿಸಬಹುದು (ಪ್ರತಿ ಮೂಲ ಏಕಮಾನವನ್ನು ಬದಲಿಸಿ ಅದರ ಘಾತಕ್ಕೆ ಏರಿಸಬೇಕು), ಪರಿಮಾಣ ಯಾವುದರ ಮೇಲೆ ಅವಲಂಬಿತ ಎಂದು ಊಹಿಸಬಹುದು. 2π, ½ ನಂತಹ ಶುದ್ಧ ಸಂಖ್ಯೆಗಳು ಇದರಿಂದ ಸಿಗುವುದಿಲ್ಲ.",
  "p.a":"ರಾಶಿಯ ಘಾತ a (M ನಲ್ಲಿ)","p.b":"ಉದ್ದದ ಘಾತ b (L ನಲ್ಲಿ)","p.c":"ಕಾಲದ ಘಾತ c (T ನಲ್ಲಿ)","p.n":"ಹಳೆಯ ಏಕಮಾನಗಳಲ್ಲಿ ಮೌಲ್ಯ",
  "ex.pendulum":"⏱️ ಲೋಲಕದ ಸೂತ್ರ ಪರಿಶೀಲನೆ","ex.speed":"🚗 km/h ಅನ್ನು m/s ಗೆ ಬದಲಿಸುವುದು","ex.cooker":"🍲 ಪ್ರೆಶರ್ ಕುಕ್ಕರ್‌ನಲ್ಲಿ ಒತ್ತಡ","ex.drag":"🚴 ಸೈಕಲ್ ಸವಾರನ ಮೇಲೆ ಗಾಳಿ ರೋಧದ ಅಂದಾಜು",
  "v.q":"ಪರಿಮಾಣ","v.dims":"ಆಯಾಮ ಸೂತ್ರ","v.si":"ಅಂತರರಾಷ್ಟ್ರೀಯ ಏಕಮಾನ","v.f":"ಪರಿವರ್ತನಾ ಅಂಶ","v.v":"ಬದಲಿಸಿದ ಮೌಲ್ಯ","v.check":"ಸೂತ್ರ ಪರಿಶೀಲನೆ",
  "qn.none":"ಆಯಾಮರಹಿತ (ಒಂದು ಅನುಪಾತ)","qn.mass":"ರಾಶಿ","qn.length":"ಉದ್ದ","qn.time":"ಕಾಲ","qn.area":"ವಿಸ್ತೀರ್ಣ","qn.volume":"ಗಾತ್ರ","qn.speed":"ಜವ","qn.acc":"ವೇಗೋತ್ಕರ್ಷ","qn.mom":"ಸಂವೇಗ",
  "qn.force":"ಬಲ","qn.energy":"ಶಕ್ತಿ ಅಥವಾ ಕೆಲಸ","qn.power":"ಸಾಮರ್ಥ್ಯ","qn.pressure":"ಒತ್ತಡ ಅಥವಾ ಪ್ರತಿಬಲ","qn.density":"ಸಾಂದ್ರತೆ","qn.freq":"ಆವೃತ್ತಿ","qn.stiff":"ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ ಅಥವಾ ಮೇಲ್ಮೈ ಎಳೆತ",
  "qn.visc":"ಸ್ನಿಗ್ಧತೆ","qn.inertia":"ಜಡತ್ವದ ಭ್ರಾಮಕ","qn.angmom":"ಕೋನೀಯ ಸಂವೇಗ","qn.grav":"ಗುರುತ್ವ ಸ್ಥಿರಾಂಕ G","qn.other":"ಒಂದು ವ್ಯುತ್ಪನ್ನ ಪರಿಮಾಣ",
  "t1":"{d} ಎಂಬುದು ಪರಿಮಾಣದ ({q}) ಆಯಾಮ ಸೂತ್ರ. ಮೂಲ ಏಕಮಾನಗಳಲ್ಲಿ ಇದು {si}.",
  "t2":"{n} {old} = {n} × {f} = {v} {si}: ಪ್ರತಿ ಮೂಲ ಏಕಮಾನವನ್ನು ಬದಲಿಸಿ ಅದರ ಘಾತಕ್ಕೆ ಏರಿಸಲಾಗುತ್ತದೆ.",
  "t3ok":"{f} ಸೂತ್ರದ ಎರಡೂ ಕಡೆ {fd}, ಆದ್ದರಿಂದ ಸೂತ್ರ ಆಯಾಮದಲ್ಲಿ ಸರಿ. 2π, ½ ನಂತಹ ಶುದ್ಧ ಸಂಖ್ಯೆಯನ್ನು ಹೀಗೆ ಪರಿಶೀಲಿಸಲಾಗದು.",
  "t3bad":"{f} ನೀಡುವುದು {fd}, ಆದರೆ ಸ್ಲೈಡರ್‌ಗಳ ಪರಿಮಾಣಕ್ಕೆ {d}. ಇವು ಹೊಂದುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಸೂತ್ರ ಆ ಪರಿಮಾಣವನ್ನು ನೀಡಲಾರದು.",
  "t4.pendulum":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ T = 2π√(L ÷ g): [L]^½ ÷ [L T⁻²]^½ = [T], ಅಂದರೆ ಕಾಲ, ಇರಬೇಕಾದಂತೆಯೇ. ಕೇಳಿ: T ಗುಂಡಿನ ರಾಶಿಯ ಮೇಲೆ ಅವಲಂಬಿತವೇ? ಆಯಾಮಗಳು ಇಲ್ಲ ಎನ್ನುತ್ತವೆ.",
  "t4.speed":"km/h ಅನ್ನು m/s ಗೆ ಬದಲಿಸಲು 1000 m ÷ 3600 s = 5/18 ರಿಂದ ಗುಣಿಸಿ. 72 km/h ಕಾರು ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ 20 m ಚಲಿಸುತ್ತದೆ.",
  "t4.cooker":"ಒತ್ತಡ ಎಂದರೆ ವಿಸ್ತೀರ್ಣದ ಮೇಲಿನ ಬಲ, [M L⁻¹ T⁻²]. ಪ್ರೆಶರ್ ಕುಕ್ಕರ್ ಹೊರಗಿನ ಗಾಳಿಗಿಂತ ಸುಮಾರು 1 × 10⁵ Pa ಹೆಚ್ಚು ಒತ್ತಡದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀರು ಸುಮಾರು 120 °C ನಲ್ಲಿ ಕುದಿದು ಆಹಾರ ಬೇಗ ಬೇಯುತ್ತದೆ.",
  "t4.drag":"ಗಾಳಿ ರೋಧ ಗಾಳಿಯ ಸಾಂದ್ರತೆ ρ, ವಿಸ್ತೀರ್ಣ A, ಜವ v ಮೇಲೆ ಮಾತ್ರ ಅವಲಂಬಿತವಾದರೆ, ಬಲದ ಆಯಾಮವಿರುವ ಏಕೈಕ ಸಂಯೋಜನೆ ρAv². ಆದ್ದರಿಂದ ಜವ ಎರಡರಷ್ಟಾದರೆ ರೋಧ ಸುಮಾರು 4 ಪಟ್ಟು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಪರಿಮಾಣದ ಆಯಾಮ ಸೂತ್ರ {d}. ಅದರ ಮೂಲ ಏಕಮಾನ ಬರೆದು {n} {old} ಅನ್ನು ಮೂಲ ಏಕಮಾನಗಳಿಗೆ ಬದಲಿಸಿ.",
  "q2":"ಒಂದು ಕಾರು {v} km/h ನಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ. m/s ನಲ್ಲಿ ಅದರ ಜವ ಎಷ್ಟು?",
  "q3":"{x} {u} ({q}) ಅನ್ನು ಸೆಂಟಿಮೀಟರ್-ಗ್ರಾಂ-ಸೆಕೆಂಡ್ ಏಕಮಾನಗಳಿಗೆ ({cgs}) ಬದಲಿಸಿ.",
  "q4a":"ಲೋಲಕದ ಆವರ್ತ ಕಾಲ T ರಾಶಿ m, ಉದ್ದ L ಮತ್ತು g ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರಬಹುದು. ಆಯಾಮಗಳಿಂದ ಸೂತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4b":"ತಂತಿಯ ಮೇಲಿನ ಅಲೆಯ ಜವ v ಎಳೆತ F ಮತ್ತು ಪ್ರತಿ ಮೀಟರ್ ರಾಶಿ μ ಮೇಲೆ ಅವಲಂಬಿತ. ಆಯಾಮಗಳಿಂದ ಸೂತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4c":"ಅನಿಲದಲ್ಲಿ ಶಬ್ದದ ಜವ v ಅದರ ಒತ್ತಡ p ಮತ್ತು ಸಾಂದ್ರತೆ ρ ಮೇಲೆ ಅವಲಂಬಿತ. ಆಯಾಮಗಳಿಂದ ಸೂತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "u.q":"{q} → {d}",
  "c.ok":"✓ ಆಯಾಮಗಳು ಹೊಂದುತ್ತವೆ","c.bad":"✗ ಆಯಾಮಗಳು ಹೊಂದುವುದಿಲ್ಲ","c.conv":"ಏಕಮಾನ ಪರಿವರ್ತನೆ","c.qty":"ಪರಿಮಾಣ"
 }
},
// db = dimension words that win this topic over Pendulum, Speed-Distance-Time (km/h) and Pressure; q_* = named quantities for parse()
kw:{
  en:{law:["dimensional analysis","dimensional formula","dimensionally","[m l t]","mlt","si unit","cgs","dyne","unit conversion"],
    ex:{pendulum:["pendulum","cm/s²"],speed:["km/h to m/s","to m/s","into m/s"],cooker:["pressure cooker","cooker"],drag:["drag","cyclist","air resistance"]},
    param:{n:["value"]},
    db:["dimensional analysis","dimensional formula","dimensionally","[m l t]","mlt","si unit","cgs","dyne","unit conversion","km/h to m/s"],
    q_pressure:["pressure"],q_power:["power"],q_energy:["energy","work done"],q_mom:["momentum"],q_acc:["acceleration"],q_density:["density"],q_freq:["frequency"],q_speed:["speed","velocity"],q_force:["force","drag","dyne"]},
  es:{law:["análisis dimensional","fórmula dimensional","dimensionalmente","unidades del si","cgs","conversión de unidades"],
    ex:{pendulum:["péndulo"],speed:["a m/s","km/h a"],cooker:["olla exprés","olla a presión"],drag:["resistencia del aire","ciclista","bici"]},
    param:{n:["valor"]},
    db:["análisis dimensional","fórmula dimensional","dimensionalmente","conversión de unidades","km/h a m/s"],
    q_pressure:["presión"],q_power:["potencia"],q_energy:["energía","trabajo"],q_mom:["cantidad de movimiento"],q_acc:["aceleración"],q_density:["densidad"],q_freq:["frecuencia"],q_speed:["rapidez","velocidad"],q_force:["fuerza","resistencia del aire"]},
  hi:{law:["विमीय विश्ले","विमीय सूत्र","की विमाएँ","विमा सूत्र","मात्रक रूपांतरण"],
    ex:{pendulum:["लोलक"],speed:["m/s में बदल","किमी/घंटा"],cooker:["प्रेशर कुकर","कुकर"],drag:["वायु प्रतिरोध","साइकिल"]},
    param:{n:["मान"]},
    db:["विमीय विश्ले","विमीय सूत्र","की विमाएँ","विमा सूत्र","मात्रक रूपांतरण"],
    q_pressure:["दाब"],q_power:["शक्ति"],q_energy:["ऊर्जा","कार्य"],q_mom:["संवेग"],q_acc:["त्वरण"],q_density:["घनत्व"],q_freq:["आवृत्ति"],q_speed:["चाल","वेग"],q_force:["बल","प्रतिरोध"]},
  te:{law:["మితీయ విశ్లే","మితి సూత్ర","మితీయ సూత్ర","ప్రమాణ మార్పిడి"],
    ex:{pendulum:["లోలక"],speed:["m/s గా మార్చ","కి.మీ/గం"],cooker:["ప్రెషర్ కుక్కర్","కుక్కర్"],drag:["గాలి నిరోధ","సైకిల్"]},
    param:{n:["విలువ"]},
    db:["మితీయ విశ్లే","మితి సూత్ర","మితీయ సూత్ర","ప్రమాణ మార్పిడి"],
    q_pressure:["పీడన"],q_power:["సామర్థ్య"],q_energy:["శక్తి","పని"],q_mom:["ద్రవ్యవేగ"],q_acc:["త్వరణ"],q_density:["సాంద్రత"],q_freq:["పౌనఃపున్య"],q_speed:["వడి"],q_force:["బలం","నిరోధ"]},
  ta:{law:["பரிமாணப் பகுப்பாய்வு","பரிமாண பகுப்பாய்வு","பரிமாண வாய்பாடு","அலகு மாற்ற"],
    ex:{pendulum:["ஊசல்"],speed:["m/s ஆக மாற்","கி.மீ/மணி"],cooker:["அழுத்தக் குக்கர்","குக்கர்"],drag:["காற்றுத் தடை","மிதிவண்டி"]},
    param:{n:["மதிப்பு"]},
    db:["பரிமாணப் பகுப்பாய்வு","பரிமாண பகுப்பாய்வு","பரிமாண வாய்பாடு","அலகு மாற்ற"],
    q_pressure:["அழுத்த"],q_power:["திறன்"],q_energy:["ஆற்றல்","வேலை"],q_mom:["உந்த"],q_acc:["முடுக்க"],q_density:["அடர்த்தி"],q_freq:["அதிர்வெண்"],q_speed:["வேகம்"],q_force:["விசை","தடை"]},
  kn:{law:["ಆಯಾಮ ವಿಶ್ಲೇಷ","ಆಯಾಮ ಸೂತ್ರ","ಏಕಮಾನ ಪರಿವರ್ತನೆ"],
    ex:{pendulum:["ಲೋಲಕ"],speed:["m/s ಗೆ ಬದಲಿಸ","ಕಿ.ಮೀ/ಗಂ"],cooker:["ಪ್ರೆಶರ್ ಕುಕ್ಕರ್","ಕುಕ್ಕರ್"],drag:["ಗಾಳಿ ರೋಧ","ಸೈಕಲ್"]},
    param:{n:["ಮೌಲ್ಯ"]},
    db:["ಆಯಾಮ ವಿಶ್ಲೇಷ","ಆಯಾಮ ಸೂತ್ರ","ಏಕಮಾನ ಪರಿವರ್ತನೆ"],
    q_pressure:["ಒತ್ತಡ"],q_power:["ಸಾಮರ್ಥ್ಯ"],q_energy:["ಶಕ್ತಿ","ಕೆಲಸ"],q_mom:["ಸಂವೇಗ","ಆವೇಗ"],q_acc:["ವೇಗೋತ್ಕರ್ಷ"],q_density:["ಸಾಂದ್ರತೆ"],q_freq:["ಆವೃತ್ತಿ"],q_speed:["ಜವ"],q_force:["ಬಲ","ರೋಧ"]}
}
});
})(window.TB);
