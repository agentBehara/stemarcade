// Kepler's Laws & Orbits (T² ∝ r³) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='kepler', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const SUN='☀️', EARTH='🌍', GM=3.986e14, YR=3.15576e7, DAY=86400;
// the slider "a" is in AU around the Sun and in thousands of km around the Earth (one slider, two scales: the board says which)
const isE=p=>p.ctr===EARTH, KL='T² ∝ a³', EN='E = −GM·m ÷ 2a', isEn=p=>p&&p.md===EN, GMS=1.327e20, rM=p=>isE(p)?p.a*1e6:p.a*1.496e11, gmOf=p=>isE(p)?GM:GMS;
const eAnom=(M,e)=>{ M=Math.atan2(Math.sin(M),Math.cos(M)); let E=M+0.85*e*Math.sign(Math.sin(M)); for(let i=0;i<14;i++) E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E)); return E; };   // any other value (or none) = the Sun
const period=p=>isE(p)?2*Math.PI*Math.sqrt(Math.pow(p.a*1e6,3)/GM):Math.pow(p.a,1.5)*YR;
const ROWS={s:[['c.earth',1],['c.mars',1.524],['c.jup',5.2]],e:[['c.iss',6.771],['c.geo',42.164],['c.moon',384.4]]};
function tstr(Ts){ return Ts<7200?fmt(Ts/60)+' '+tx('u.min'):Ts<3*DAY?fmt(Ts/3600)+' '+tx('u.h'):Ts<2*YR?fmt(Ts/DAY)+' '+tx('u.d'):fmt(Ts/YR)+' '+tx('u.yr'); }
function astr(p,a){ return isE(p)?fmt(a*1000)+' km':fmt(a)+' AU'; }
const AU_RE=/(\d+(?:\.\d+)?)\s*(au|ua|a\.u\.|u\.a\.)(?![a-z])/;
const KM_RE=/(\d+(?:\.\d+)?)\s*(km|kilómetros?|kilometros?|किमी|किलोमीटर|కి\.?మీ|కిలోమీటర్|கி\.?மீ|கிலோமீட்டர்|ಕಿ\.?ಮೀ|ಕಿಲೋಮೀಟರ್)(?![a-z/])/;
const YR_RE=/(\d+(?:\.\d+)?)\s*(years?|yrs?|años?|वर्ष|साल|సంవత్సర|ஆண்டு|ವರ್ಷ)/;
const D_RE=/(\d+(?:\.\d+)?)\s*(days?|días?|दिन|రోజు|நாள்|நாட்|ದಿನ)/;
const H_RE=/(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|horas?|घंटे|घंटा|గంట|மணி|ಗಂಟೆ)(?![a-z])/;
const E_RE=/(?:^|[^a-z])e\s*=\s*(0?\.\d+|0|1)/;
TB.topic({
id:ID, subj:'phy', ord:12.55, short:"T² ∝ a³",
hint:[],
route:[{kw:'kb', s:9}],   // Kepler words (any language) beat Gravitation's "moon/orbit" and Circular Motion's "satellite"
formula:'T² ∝ a³ · T = 2π√(a³ ÷ GM)',
params:{ ctr:{l:'p.ctr',choice:[SUN,EARTH]}, a:{l:'p.a',u:'',min:0.2,max:500,step:0.01}, e:{l:'p.e',u:'',min:0,max:0.97,step:0.01}, md:{l:'p.md',choice:[KL,EN]} },
examples:[
  {id:'mars',set:{ctr:SUN,a:1.52,e:0.09,md:KL}},
  {id:'moon',set:{ctr:EARTH,a:384.4,e:0.05,md:KL}},
  {id:'geo',set:{ctr:EARTH,a:42.16,e:0,md:KL}},
  {id:'comet',set:{ctr:SUN,a:17.8,e:0.97,md:KL}}
],
calc(p){ const e=clamp(+p.e||0,0,0.97), a=+p.a||1, Ts=period({ctr:p.ctr,a}), near=a*(1-e), far=a*(1+e);
  const gm=gmOf(p), am=rM({ctr:p.ctr,a}), En=-gm/(2*am)/1e6;
  return {e,a,Ts,near,far,k:(1+e)/(1-e),crash:isE(p)?near*1000<6371:near<0.00465,en:isEn(p),gm,am,En,vn:Math.sqrt(gm*(2/(am*(1-e))-1/am)),vf:Math.sqrt(gm*(2/(am*(1+e))-1/am))}; },
vals(p,r,ex){ const v=[[tx('v.ctr'),isE(p)?tx('c.earthc'):tx('c.sun')],[tx('v.a'),astr(p,r.a)+(isE(p)?'':' ('+fmt(r.a*149.6)+' × 10⁶ km)')],[tx('v.T'),tstr(r.Ts)],
  [tx('v.e'),fmt(r.e,2)],[tx('v.near'),astr(p,r.near)],[tx('v.far'),astr(p,r.far)],[tx('v.k'),'× '+fmt(r.k)]];
  if(r.crash) v.push([tx('v.warn'),tx('v.crash')]); return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, E=isE(p), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const own=(ex.set&&ex.set.ctr)===p.ctr, who=S('who.'+(own&&['mars','moon','geo','comet'].includes(id)?id:'body'));
  out.push(S(E?'introE':'introS',{who,a:astr(p,r.a),e:fmt(r.e,2)}));
  out.push(S('laws'));
  if(E){ const g=42.164, q=r.a/g, d=r.Ts/DAY;
    const G0=period({ctr:EARTH,a:g})/3600, h=r.Ts/3600;
    out.push(S('geo',{G0:fmt(G0,1),q:fmt(q,3),eq:eq(pr(fmt(G0,1))*Math.sqrt(Math.pow(pr(fmt(q,3)),3)),fmt(h,1)),h:fmt(h,h<1?3:1),T:tstr(r.Ts)})); }
  else { const y=r.Ts/YR;
    out.push(S('sun',{a:fmt(r.a),eq:eq(Math.pow(pr(fmt(r.a)),3),fmt(Math.pow(r.a,3))),a3:fmt(Math.pow(r.a,3)),y:fmt(y),d:fmt(r.Ts/DAY)})); }
  out.push(r.e<0.005?S('circle',{a:astr(p,r.a)}):S('oval',{near:astr(p,r.near),far:astr(p,r.far),k:fmt(r.k)}));
  if(r.crash) out.push(S(E?'crashE':'crashS'));
  if(r.en) out.push(S('energy',{En:fmt(r.En).replace('-','−')}));
  out.push(S(r.e<0.005?'tryE':'tryA'));
  return out; },
talk(p,r,ex){ return [isE(p)?tx('t1e',{a:fmt(r.a*1000),T:tstr(r.Ts)}):tx('t1s',{a:fmt(r.a),T:fmt(r.Ts/YR),d:fmt(r.Ts/DAY)}),
  tx('t2',{T2:tstr(r.Ts*Math.pow(2,1.5))}), tx('t3',{k:fmt(r.k),e:fmt(r.e,2)}), tx('t4.'+ex.id), tx('t5',{E:fmt(r.En,3),K:fmt(-r.En,3),U:fmt(2*r.En,3)}), tx('t6',{vn:fmt(r.vn/1000,3),vf:fmt(r.vf/1000,3),k:fmt(r.k)})]; },
draw(c,W,H,p,r,t,ex){
  c.fillStyle='#070b1e'; c.fillRect(0,0,W,H); c.fillStyle='rgba(255,255,255,0.75)'; for(let i=0;i<70;i++) c.fillRect((i*7919)%W,(i*104729)%H,i%7?1.5:2.5,i%7?1.5:2.5);
  const done=t>=999, e=r.e, E2=Math.sqrt(1-e*e), A=Math.min(270,215/E2), B=A*E2, cx0=310, cy=290, fx=cx0+A*e, earthC=isE(p);
  const pos=M=>{ M=Math.atan2(Math.sin(M),Math.cos(M)); let E=M+0.85*e*Math.sign(Math.sin(M)); for(let i=0;i<14;i++) E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E)); return [fx+A*(Math.cos(E)-e),cy-B*Math.sin(E)]; };
  // Earth's orbit for scale (around the Sun)
  if(!earthC){ const Re=A/r.a; if(Re>4&&Re<330){ c.save(); c.strokeStyle='rgba(100,181,246,0.6)'; c.setLineDash([4,6]); c.lineWidth=1.5; c.beginPath(); c.arc(fx,cy,Re,0,7); c.stroke(); c.restore(); c.fillStyle='#64b5f6'; c.beginPath(); c.arc(fx,cy-Re,4,0,7); c.fill(); } }
  // equal areas in equal times: two wedges of the same time, at the closest and the farthest point
  const dl=0.22, wedge=(m0,m1,col)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(fx,cy); for(let i=0;i<=16;i++){ const q=pos(m0+(m1-m0)*i/16); c.lineTo(q[0],q[1]); } c.closePath(); c.fill(); };
  c.globalAlpha=0.35; wedge(-dl,dl,THEME.gold); wedge(Math.PI-dl,Math.PI+dl,THEME.gold); c.globalAlpha=1;
  c.strokeStyle='rgba(255,255,255,0.55)'; c.lineWidth=2; c.beginPath(); c.ellipse(cx0,cy,A,B,0,0,7); c.stroke();
  const M=done?2.2:2*Math.PI*((t/6)%1); c.globalAlpha=0.3; wedge(M-2*dl,M,THEME.vel); c.globalAlpha=1;
  // central body
  const Rc=earthC?clamp(6.371/r.a*A,8,60):20;
  if(earthC){ c.fillStyle='#1e88e5'; c.beginPath(); c.arc(fx,cy,Rc,0,7); c.fill(); c.fillStyle='#43a047'; c.beginPath(); c.arc(fx-Rc*0.3,cy-Rc*0.2,Rc*0.4,0,7); c.fill(); }
  else { c.fillStyle='rgba(255,193,7,0.25)'; c.beginPath(); c.arc(fx,cy,Rc+10,0,7); c.fill(); c.fillStyle='#ffc107'; c.beginPath(); c.arc(fx,cy,Rc,0,7); c.fill(); }
  // orbiting body
  const [bx,by]=pos(M);
  if(ex.id==='comet'){ const dx=bx-fx, dy=by-cy, L=Math.hypot(dx,dy)||1, tl=clamp(900/L,12,90); const g=c.createLinearGradient(bx,by,bx+dx/L*tl,by+dy/L*tl); g.addColorStop(0,'rgba(224,247,250,0.9)'); g.addColorStop(1,'rgba(224,247,250,0)');
    c.strokeStyle=g; c.lineWidth=6; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+dx/L*tl,by+dy/L*tl); c.stroke(); c.fillStyle='#e0f7fa'; c.beginPath(); c.arc(bx,by,6,0,7); c.fill(); }
  else if(ex.id==='geo'){ c.fillStyle='#cfd8dc'; c.fillRect(bx-6,by-6,12,12); c.fillStyle='#1565c0'; c.fillRect(bx-24,by-4,15,8); c.fillRect(bx+9,by-4,15,8); }
  else if(ex.id==='moon'){ c.fillStyle='#bdbdbd'; c.beginPath(); c.arc(bx,by,10,0,7); c.fill(); c.fillStyle='#9e9e9e'; c.beginPath(); c.arc(bx+3,by-2,3,0,7); c.fill(); }
  else { c.fillStyle='#e64a19'; c.beginPath(); c.arc(bx,by,10,0,7); c.fill(); }
  label(c,earthC?tx('c.earthc'):tx('c.sun'),fx,cy+Rc+18,'#ffe082',13);
  label(c,tx('c.fast'),clamp(fx+A*(1-e)+12,0,600),cy-26,THEME.gold,13,'left'); label(c,tx('c.slow'),cx0-A-6,cy-26,THEME.gold,13,'right');
  label(c,'▲ '+tx('c.equal'),20,40,THEME.gold,14,'left');
  if(r.crash) label(c,'⚠ '+tx('v.crash'),cx0,520,THEME.fric,15);
  if(r.en){ const E=eAnom(M,e), rr2=r.am*(1-e*Math.cos(E)), U=-r.gm/rr2/1e6, K=U<0?r.En-U:0, top=-2*r.En/(1-e), x0=632, y0=128, h=330, zy=y0+150, sc=150/Math.max(top,1e-12);
    c.fillStyle=THEME.panel; rr(c,x0,y0-10,312,h+30,12); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(x0+16,zy); c.lineTo(x0+296,zy); c.stroke(); label(c,'0',x0+16,zy,THEME.muted,12);
    [[K,THEME.vel,'KE'],[U,THEME.force,'PE'],[r.En,THEME.gold,'E']].forEach(([v,col,n],j)=>{ const x=x0+50+j*86, hh=clamp(v*sc,-170,150); c.fillStyle=col; c.fillRect(x,hh>0?zy-hh:zy,52,Math.abs(hh)); label(c,n,x+26,hh>0?zy+16:zy-14,THEME.ink,13); label(c,fmt(v,3),x+26,hh>0?zy-hh-14:Math.min(zy-hh+14,y0+h+8),col,12); });
    label(c,'MJ/kg',x0+156,y0+8,THEME.muted,12);
    readout(c,['E = −GM·m ÷ 2a = '+fmt(r.En,3)+' MJ/kg','KE + PE = E (KE = E − PE)','L = m v r = '+tx('c.const')],W-360,12);
    return; }
  // T² ∝ a³ table: known orbits around the same body, and this one
  const rows=(earthC?ROWS.e:ROWS.s).map(([k,a])=>[tx(k),a,false]).concat([[tx('c.this'),r.a,true]]), x0=632, y0=128, rh=32;
  c.fillStyle=THEME.panel; rr(c,x0,y0,312,rh*(rows.length+1)+40,12); c.fill();
  c.save(); c.textBaseline='middle'; c.font='800 14px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.fillText('a',x0+150,y0+20); c.fillText('T',x0+238,y0+20);
  rows.forEach(([n,a,me],i)=>{ const y=y0+20+rh*(i+1); if(me){ c.fillStyle=THEME.grid; c.fillRect(x0+4,y-14,304,28); }
    c.fillStyle=me?THEME.vel:THEME.ink; c.font=(me?'800':'700')+' 13px '+CF; c.fillText(n,x0+12,y,130); c.fillText(astr(p,a),x0+150,y,82); c.fillText(tstr(period({ctr:p.ctr,a})),x0+238,y,70); });
  c.fillStyle=THEME.gold; c.font='700 12px '+CF; c.fillText(tx('c.same'),x0+12,y0+rh*(rows.length+1)+18,290); c.restore();
  readout(c,earthC?['T = 2π√(a³ ÷ GM)','a = '+fmt(r.a*1000)+' km → T = '+tstr(r.Ts)]:['T² = a³ (T: '+tx('u.yr')+', a: AU)','a = '+fmt(r.a)+' AU → T = '+tstr(r.Ts)],W-330,12);
},
problems(p,r,ex){
  const cur=isE(p)?{from:true,q:tx('q1e',{a:fmt(r.a*1000)}),steps:['T = 2π√(a³ ÷ GM), GM = 3.99 × 10¹⁴ m³/s²',`T = 2π√((${fmt(r.a*1000)} × 10³ m)³ ÷ 3.99 × 10¹⁴) = ${fmt(r.Ts)} s`],ans:`T = ${tstr(r.Ts)}`}
    :{from:true,q:tx('q1s',{a:fmt(r.a)}),steps:['T² = a³',`T = √(${fmt(r.a)}³) = √${fmt(Math.pow(r.a,3))}`],ans:`T = ${fmt(Math.pow(r.a,1.5))} ${tx('u.yr')}`};
  const a2=pick([4,9,16,0.25]);
  const q2={q:tx('q2',{a:a2}),steps:['T² = a³',`T = √(${a2}³) = √${fmt(a2*a2*a2)}`],ans:`T = ${fmt(Math.pow(a2,1.5))} ${tx('u.yr')}`};
  const T3=pick([8,27,64,125]);
  const q3={q:tx('q3',{T:T3}),steps:['a³ = T²',`a = ∛(${T3}²) = ∛${T3*T3}`],ans:`a = ${fmt(Math.cbrt(T3*T3))} AU`};
  const k4=pick([4,9]), T4=pick([1.5,2,3]), f4=Math.pow(k4,1.5);
  const q4={q:tx('q4',{k:k4,T:T4}),steps:[tx('s4'),`T_A = ${T4} × ${k4}^1.5 = ${T4} × ${f4}`],ans:`T_A = ${fmt(T4*f4)} ${tx('u.h')}`};
  const curE=r.en?{from:true,q:tx('q1n',{a:astr(p,r.a)}),steps:[`E ÷ m = −GM ÷ 2a = −${fmt(r.gm/1e14,4)} × 10¹⁴ ÷ (2 × ${fmt(r.am/1e6,4)} × 10⁶ m)`,`KE ÷ m = −E ÷ m · PE ÷ m = 2E ÷ m`],ans:`E ÷ m = ${fmt(r.En,3)} MJ/kg`}:null;
  const m5=pick([500,1000,2000]), r5=pick([7000,8000,10000,42000]), E5=-GM*m5/(2*r5*1000);
  const q5={q:tx('q5',{m:m5,r:r5}),steps:['E = −GM·m ÷ 2r',`E = −3.99 × 10¹⁴ × ${m5} ÷ (2 × ${r5} × 10³)`,`KE = −E, PE = 2E`],ans:`E = ${fmt(E5/1e9,3)} GJ · KE = ${fmt(-E5/1e9,3)} GJ · PE = ${fmt(2*E5/1e9,3)} GJ`};
  const [rn,rf,vn]=pick([[0.6,35,54],[0.5,5,40],[1,4,30],[0.3,3,60]]);
  const q6={q:tx('q6',{rn,rf,v:vn}),steps:[tx('s6a'),`v₂ = ${vn} × ${rn} ÷ ${rf}`],ans:`v₂ = ${fmt(vn*rn/rf,3)} km/s`};
  return [curE||cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>!n.kind&&n.v===v); if(n) n.kind='used'; };
  const s=q.replace(/(\d),(\d{3})(?!\d)/g,'$1$2').replace(/(\d),(\d{3})(?!\d)/g,'$1$2');
  (q.match(/\d{1,3}(?:,\d{3})+/g)||[]).forEach(g=>g.split(',').forEach(part=>{ const n=nums.find(n=>!n.kind&&n.v===+part); if(n) n.kind='used'; }));
  const wantE=x.has(q,x.KW.earthw||[]), wantS=x.has(q,x.KW.sunw||[]);
  let earth=wantE?true:wantS?false:isE(x.p), a=null;
  const au=AU_RE.exec(s), km=KM_RE.exec(s);
  if(au){ a=+au[1]; earth=false; take(a); }
  else if(km){ const v=+km[1]; take(v); nums.filter(n=>n.v===v).forEach(n=>n.kind='used'); if(v>2e7){ a=v/1.496e8; earth=false; } else { a=v/1000; earth=true; } }
  if(a==null){ const y=YR_RE.exec(s), d=D_RE.exec(s), h=H_RE.exec(s); let Ts=null;
    if(y){ Ts=+y[1]*YR; take(+y[1]); if(!wantE) earth=false; } else if(d){ Ts=+d[1]*DAY; take(+d[1]); } else if(h){ Ts=+h[1]*3600; take(+h[1]); if(!wantS) earth=true; }
    if(Ts>0){ a=earth?Math.cbrt(GM*Ts*Ts/(4*Math.PI*Math.PI))/1e6:Math.pow(Ts/YR,2/3); setP('ctr',earth?EARTH:SUN); setP('a',a,tx('und.T',{T:tstr(Ts),a:earth?fmt(a*1000)+' km':fmt(a)+' AU'})); a=null; earth=null; } }
  if(earth!=null&&(wantE||wantS||a!=null)) setP('ctr',earth?EARTH:SUN);
  if(a!=null) setP('a',a);
  const em=E_RE.exec(q); if(em){ const v=+em[1]; take(v); setP('e',v); }
  if(x.has(q,x.KW.enw||[])) setP('md',EN,tx('und.en'));
},
tests:[
  ["en", "orbital energy of a geostationary satellite at 42164 km: total energy per kg", "geo", {"ctr": "🌍", "a": 42.164, "md": "E = −GM·m ÷ 2a"}],
  ["es", "energía orbital de un satélite geoestacionario a 42164 km", "geo", {"a": 42.164, "md": "E = −GM·m ÷ 2a"}],
  ["hi", "भूस्थिर उपग्रह 42164 किमी पर, कक्षीय ऊर्जा", "geo", {"a": 42.164, "md": "E = −GM·m ÷ 2a"}],
  ["te", "భూస్థిర ఉపగ్రహం 42164 కి.మీ వద్ద, కక్ష్య శక్తి", "geo", {"a": 42.164, "md": "E = −GM·m ÷ 2a"}],
  ["ta", "புவிநிலைச் செயற்கைக்கோள் 42164 கி.மீ இல், சுற்றுப்பாதை ஆற்றல்", "geo", {"a": 42.164, "md": "E = −GM·m ÷ 2a"}],
  ["kn", "ಭೂಸ್ಥಿರ ಉಪಗ್ರಹ 42164 ಕಿ.ಮೀ ನಲ್ಲಿ, ಕಕ್ಷೆಯ ಶಕ್ತಿ", "geo", {"a": 42.164, "md": "E = −GM·m ÷ 2a"}],
  ["en","how long is a year on Mars, 1.52 AU from the Sun?","mars",{"ctr":"☀️","a":1.52}],
  ["en","the Moon orbits the Earth at 384,400 km: what is its orbital period?","moon",{"ctr":"🌍","a":384.4}],
  ["en","geostationary satellite with a period of 24 hours: how far out is it?","geo",{"ctr":"🌍","a":42.2411}],
  ["en","Halley's comet, a = 17.8 AU, e = 0.97: Kepler's laws","comet",{"ctr":"☀️","a":17.8,"e":0.97}],
  ["es","¿cuánto dura un año en Marte, a 1.52 UA del Sol?","mars",{"ctr":"☀️","a":1.52}],
  ["hi","भूस्थिर उपग्रह 42164 किमी पर, परिक्रमण काल कितना","geo",{"ctr":"🌍","a":42.164}],
  ["te","తోకచుక్క 8 సంవత్సరాల్లో సూర్యుని చుట్టూ తిరుగుతుంది, కెప్లర్ నియమం","comet",{"ctr":"☀️","a":4}],
  ["ta","நிலா பூமியை 384400 கி.மீ தொலைவில் சுற்றுகிறது, சுற்றுக்காலம் என்ன","moon",{"ctr":"🌍","a":384.4}],
  ["kn","ಮಂಗಳ ಗ್ರಹ ಸೂರ್ಯನಿಂದ 1.52 AU ದೂರದಲ್ಲಿ, ಪರಿಭ್ರಮಣ ಕಾಲ ಎಷ್ಟು","mars",{"ctr":"☀️","a":1.52}]
],
i18n:{
 en:{
   "sw.who.mars":"Mars","sw.who.moon":"The Moon","sw.who.geo":"A TV satellite","sw.who.comet":"A comet","sw.who.body":"A body","sw.introE":"{who} goes round the Earth on an oval path with an average size (half its long width) of {a}. Its stretch is e = {e} (0 = a perfect circle, near 1 = a long, thin oval).","sw.introS":"{who} goes round the Sun on an oval path with an average size (half its long width) of {a} (AU: Earth's distance from the Sun, about 150 million km). Its stretch is e = {e} (0 = a perfect circle, near 1 = a long, thin oval).","sw.laws":"Kepler's laws: orbits are ovals, and the bigger the orbit, the longer one trip takes, even more than in proportion: time × time grows like size × size × size. A body also moves <b>fastest when closest</b>.","sw.geo":"A geostationary orbit (42,164 km) takes {G0} hours. This orbit is {q} times that size, so one trip takes {G0} × √({q}³) {eq} {h} hours, which is <b>{T}</b> (√ means square root; ³ means size × size × size).","sw.sun":"Earth (1 AU) takes 1 year. Here: {a} × {a} × {a} {eq} {a3}, and the square root of that is <b>{y} years</b> ({d} days).","sw.circle":"A circle: the distance stays {a}, so the speed stays the same all the way round.","sw.oval":"Closest: {near}; farthest: {far}. At the closest point it moves <b>{k} times faster</b> than at the farthest (equal areas in equal times).","sw.crashE":"But the closest point is inside the Earth, so it would crash: just a what-if.","sw.crashS":"But the closest point is inside the Sun, so it would crash: just a what-if.","sw.energy":"Orbit energy: {En} MJ for each kg (megajoules: millions of joules). Below zero means it is <b>trapped</b> by gravity; at 0 it would escape. Bigger orbits are closer to 0.","sw.tryE":"Try it: raise the stretch e and watch the \"fastest\" and \"slowest\" points appear.","sw.tryA":"Try it: double the orbit size a and watch the period grow about 2.8 times.",
  "p.md":"view","t5":"Orbit energy: E = −GM·m ÷ (2a), here {E} MJ per kg. For a circular orbit KE = −E = {K} MJ/kg and PE = 2E = {U} MJ/kg. Negative total energy means the body is bound; it would escape at E = 0.","t6":"Gravity pulls towards the centre, so it gives no torque: angular momentum L = m v r stays constant. That is why the body is fastest at the closest point: {vn} km/s near and {vf} km/s far, a ratio of {k}.","q1n":"On the board: an orbit with a = {a}. Find the total energy per kilogram, and the kinetic and potential energy per kilogram if the orbit were a circle.","q5":"A {m} kg satellite circles the Earth at {r} km from its centre. Find its total, kinetic and potential energy. (GM = 3.99 × 10¹⁴ m³/s²)","q6":"A comet passes {rn} AU from the Sun at {v} km/s. How fast is it moving at its farthest point, {rf} AU away?","s6a":"Angular momentum is conserved: m v₁ r₁ = m v₂ r₂","und.en":"orbit energy view","c.const":"constant",
  "name":"Kepler's Laws & Orbits",
  "fsub":"orbits are ellipses, they sweep equal areas in equal times, and T² ∝ a³ around the same body",
  "idea":"The farther a planet or satellite is from what it circles, the longer its year: T² grows like a³. On an ellipse it speeds up when close and slows down when far.",
  "p.ctr":"goes round","p.a":"orbit size a (☀️ AU · 🌍 1000 km)","p.e":"eccentricity e (0 = circle)",
  "ex.mars":"🔴 Earth and Mars years","ex.moon":"🌙 The Moon's orbit","ex.geo":"📡 Geostationary satellite","ex.comet":"☄️ Comet near the Sun",
  "v.ctr":"goes round","v.a":"semi-major axis a","v.T":"period T (one orbit)","v.e":"eccentricity e","v.near":"closest distance","v.far":"farthest distance","v.k":"speed: closest ÷ farthest","v.warn":"warning","v.crash":"the orbit hits the central body",
  "t1s":"Around the Sun, T² = a³ (years, AU): a = {a} AU gives T = {T} years ({d} days).",
  "t1e":"Around the Earth, T = 2π√(a³ ÷ GM): a = {a} km gives T = {T}.",
  "t2":"Double the orbit size and the period grows 2^1.5 ≈ 2.8 times, to {T2}: the path is longer and the speed is lower.",
  "t3":"Equal areas in equal times: at the closest point it moves {k} times faster than at the farthest (e = {e}). Ask: when is a comet fastest?",
  "t4.mars":"Mars (a = 1.52 AU) takes about 687 days per orbit, Earth 365. Ask the class: how old would you be in Mars years?",
  "t4.moon":"The Moon takes about 27.3 days per orbit. New moon to new moon takes 29.5 days, because the Earth moves round the Sun at the same time.",
  "t4.geo":"At 42,164 km from the Earth's centre (35,786 km up) one orbit takes one day, so the satellite stays over the same place: used for TV and weather pictures.",
  "t4.comet":"Halley's comet (e ≈ 0.97) comes close to the Sun every 75–76 years, then spends most of its time far out, moving slowly. Next visit: 2061.",
  "q1s":"On the board: a planet goes round the Sun with a = {a} AU. How long is its year?",
  "q1e":"On the board: a satellite goes round the Earth with a = {a} km. What is its period?",
  "q2":"A planet orbits the Sun at {a} AU. How long is its year?",
  "q3":"An asteroid takes {T} years to go round the Sun. What is the size of its orbit a?",
  "q4":"Satellite A orbits {k} times farther from the Earth's centre than satellite B. B takes {T} hours per orbit. How long does A take?",
  "s4":"T ∝ a^1.5, so T_A = T_B × (a_A ÷ a_B)^1.5",
  "und.T":"period {T} → a = {a}",
  "u.min":"min","u.h":"h","u.d":"days","u.yr":"years",
  "c.sun":"Sun","c.earthc":"Earth","c.fast":"fastest","c.slow":"slowest","c.equal":"equal areas in equal times","c.this":"this orbit","c.same":"T² ÷ a³ is the same for every row",
  "c.earth":"Earth","c.mars":"Mars","c.jup":"Jupiter","c.iss":"space station","c.geo":"geostationary","c.moon":"Moon"
 },
 es:{
   "sw.who.mars":"Marte","sw.who.moon":"La Luna","sw.who.geo":"Un satélite de televisión","sw.who.comet":"Un cometa","sw.who.body":"Un cuerpo","sw.introE":"{who} gira alrededor de la Tierra en una trayectoria ovalada de tamaño medio (la mitad de su anchura mayor) {a}. Su estiramiento es e = {e} (0 = un círculo perfecto, cerca de 1 = un óvalo largo y estrecho).","sw.introS":"{who} gira alrededor del Sol en una trayectoria ovalada de tamaño medio (la mitad de su anchura mayor) {a} (AU: la distancia de la Tierra al Sol, unos 150 millones de km). Su estiramiento es e = {e} (0 = un círculo perfecto, cerca de 1 = un óvalo largo y estrecho).","sw.laws":"Leyes de Kepler: las órbitas son óvalos, y cuanto mayor es la órbita, más dura una vuelta, incluso más que en proporción: tiempo × tiempo crece como tamaño × tamaño × tamaño. Un cuerpo además va <b>más rápido cuando está más cerca</b>.","sw.geo":"Una órbita geoestacionaria (42,164 km) tarda {G0} horas. Esta órbita es {q} veces ese tamaño, así que una vuelta tarda {G0} × √({q}³) {eq} {h} horas, es decir <b>{T}</b> (√ significa raíz cuadrada; ³ significa tamaño × tamaño × tamaño).","sw.sun":"La Tierra (1 AU) tarda 1 año. Aquí: {a} × {a} × {a} {eq} {a3}, y la raíz cuadrada de eso es <b>{y} años</b> ({d} días).","sw.circle":"Un círculo: la distancia se mantiene en {a}, así que la velocidad es la misma en toda la vuelta.","sw.oval":"Lo más cerca: {near}; lo más lejos: {far}. En el punto más cercano va <b>{k} veces más rápido</b> que en el más lejano (áreas iguales en tiempos iguales).","sw.crashE":"Pero el punto más cercano está dentro de la Tierra, así que chocaría: solo es un ¿y si...?","sw.crashS":"Pero el punto más cercano está dentro del Sol, así que chocaría: solo es un ¿y si...?","sw.energy":"Energía de la órbita: {En} MJ por cada kg (megajulios: millones de julios). Bajo cero significa que está <b>atrapado</b> por la gravedad; en 0 escaparía. Las órbitas mayores están más cerca de 0.","sw.tryE":"Pruébalo: sube el estiramiento e y mira cómo aparecen los puntos \"más rápido\" y \"más lento\".","sw.tryA":"Pruébalo: duplica el tamaño de la órbita a y mira cómo el periodo crece unas 2.8 veces.",
  "p.md":"vista","t5":"Energía de la órbita: E = −GM·m ÷ (2a), aquí {E} MJ por kg. En una órbita circular KE = −E = {K} MJ/kg y PE = 2E = {U} MJ/kg. Energía total negativa significa que el cuerpo está ligado; escaparía con E = 0.","t6":"La gravedad tira hacia el centro, así que no hace momento de fuerza: el momento angular L = m v r se conserva. Por eso el cuerpo va más rápido en el punto más cercano: {vn} km/s cerca y {vf} km/s lejos, una razón de {k}.","q1n":"En la pizarra: una órbita con a = {a}. Halla la energía total por kilogramo y las energías cinética y potencial por kilogramo si la órbita fuera circular.","q5":"Un satélite de {m} kg gira alrededor de la Tierra a {r} km de su centro. Halla su energía total, cinética y potencial. (GM = 3.99 × 10¹⁴ m³/s²)","q6":"Un cometa pasa a {rn} UA del Sol a {v} km/s. ¿Con qué rapidez se mueve en su punto más lejano, a {rf} UA?","s6a":"Se conserva el momento angular: m v₁ r₁ = m v₂ r₂","und.en":"vista de energía orbital","c.const":"constante",
  "name":"Leyes de Kepler y órbitas",
  "fsub":"las órbitas son elipses, barren áreas iguales en tiempos iguales y T² ∝ a³ alrededor del mismo cuerpo",
  "idea":"Cuanto más lejos está un planeta o satélite de lo que rodea, más largo es su año: T² crece como a³. En una elipse acelera cuando está cerca y frena cuando está lejos.",
  "p.ctr":"gira alrededor de","p.a":"tamaño de la órbita a (☀️ UA · 🌍 1000 km)","p.e":"excentricidad e (0 = círculo)",
  "ex.mars":"🔴 Años de la Tierra y de Marte","ex.moon":"🌙 La órbita de la Luna","ex.geo":"📡 Satélite geoestacionario","ex.comet":"☄️ Cometa cerca del Sol",
  "v.ctr":"gira alrededor de","v.a":"semieje mayor a","v.T":"periodo T (una vuelta)","v.e":"excentricidad e","v.near":"distancia mínima","v.far":"distancia máxima","v.k":"rapidez: cerca ÷ lejos","v.warn":"aviso","v.crash":"la órbita choca con el cuerpo central",
  "t1s":"Alrededor del Sol, T² = a³ (años, UA): a = {a} UA da T = {T} años ({d} días).",
  "t1e":"Alrededor de la Tierra, T = 2π√(a³ ÷ GM): a = {a} km da T = {T}.",
  "t2":"Si la órbita es el doble de grande, el periodo crece 2^1.5 ≈ 2,8 veces, hasta {T2}: el camino es más largo y la rapidez menor.",
  "t3":"Áreas iguales en tiempos iguales: en el punto más cercano va {k} veces más rápido que en el más lejano (e = {e}). Pregunta: ¿cuándo va más rápido un cometa?",
  "t4.mars":"Marte (a = 1,52 UA) tarda unos 687 días en dar una vuelta; la Tierra, 365. Pregunta a la clase: ¿cuántos años marcianos tienes?",
  "t4.moon":"La Luna tarda unos 27,3 días en dar una vuelta. De luna nueva a luna nueva pasan 29,5 días, porque la Tierra también avanza alrededor del Sol.",
  "t4.geo":"A 42 164 km del centro de la Tierra (35 786 km de altura) una vuelta dura un día, así que el satélite se queda sobre el mismo lugar: sirve para televisión e imágenes del tiempo.",
  "t4.comet":"El cometa Halley (e ≈ 0,97) se acerca al Sol cada 75–76 años y pasa casi todo el tiempo lejos, moviéndose despacio. Próxima visita: 2061.",
  "q1s":"En la pizarra: un planeta gira alrededor del Sol con a = {a} UA. ¿Cuánto dura su año?",
  "q1e":"En la pizarra: un satélite gira alrededor de la Tierra con a = {a} km. ¿Cuál es su periodo?",
  "q2":"Un planeta gira alrededor del Sol a {a} UA. ¿Cuánto dura su año?",
  "q3":"Un asteroide tarda {T} años en dar la vuelta al Sol. ¿Qué tamaño a tiene su órbita?",
  "q4":"El satélite A está {k} veces más lejos del centro de la Tierra que el satélite B. B tarda {T} horas por vuelta. ¿Cuánto tarda A?",
  "s4":"T ∝ a^1.5, así que T_A = T_B × (a_A ÷ a_B)^1.5",
  "und.T":"periodo {T} → a = {a}",
  "u.min":"minutos","u.h":"h","u.d":"días","u.yr":"años",
  "c.sun":"Sol","c.earthc":"Tierra","c.fast":"más rápido","c.slow":"más lento","c.equal":"áreas iguales en tiempos iguales","c.this":"esta órbita","c.same":"T² ÷ a³ es igual en todas las filas",
  "c.earth":"Tierra","c.mars":"Marte","c.jup":"Júpiter","c.iss":"estación espacial","c.geo":"geoestacionario","c.moon":"Luna"
 },
 hi:{
   "sw.who.mars":"मंगल","sw.who.moon":"चंद्रमा","sw.who.geo":"एक टीवी उपग्रह","sw.who.comet":"एक धूमकेतु","sw.who.body":"एक पिंड","sw.introE":"{who} पृथ्वी के चारों ओर एक अंडाकार पथ पर घूमता है, जिसका औसत आकार (लंबी चौड़ाई का आधा) {a} है। इसका खिंचाव e = {e} है (0 = पूरा वृत्त, 1 के पास = लंबा, पतला अंडाकार)।","sw.introS":"{who} सूर्य के चारों ओर एक अंडाकार पथ पर घूमता है, जिसका औसत आकार (लंबी चौड़ाई का आधा) {a} है (AU: सूर्य से पृथ्वी की दूरी, लगभग 15 करोड़ km)। इसका खिंचाव e = {e} है (0 = पूरा वृत्त, 1 के पास = लंबा, पतला अंडाकार)।","sw.laws":"केप्लर के नियम: कक्षाएँ अंडाकार होती हैं, और कक्षा जितनी बड़ी, एक चक्कर में उतना ज़्यादा समय, अनुपात से भी ज़्यादा: समय × समय, आकार × आकार × आकार की तरह बढ़ता है। पिंड <b>सबसे पास होने पर सबसे तेज़</b> भी चलता है।","sw.geo":"भूस्थिर कक्षा (42,164 km) में {G0} घंटे लगते हैं। यह कक्षा उससे {q} गुना बड़ी है, इसलिए एक चक्कर में {G0} × √({q}³) {eq} {h} घंटे लगते हैं, यानी <b>{T}</b> (√ का अर्थ वर्गमूल; ³ का अर्थ आकार × आकार × आकार)।","sw.sun":"पृथ्वी (1 AU) को 1 साल लगता है। यहाँ: {a} × {a} × {a} {eq} {a3}, और उसका वर्गमूल <b>{y} साल</b> ({d} दिन) है।","sw.circle":"वृत्त: दूरी {a} ही रहती है, इसलिए पूरे चक्कर में चाल एक जैसी रहती है।","sw.oval":"सबसे पास: {near}; सबसे दूर: {far}। सबसे पास वाले बिंदु पर यह सबसे दूर वाले से <b>{k} गुना तेज़</b> चलता है (बराबर समय में बराबर क्षेत्रफल)।","sw.crashE":"पर सबसे पास वाला बिंदु पृथ्वी के अंदर है, इसलिए यह टकरा जाएगा: बस एक कल्पना।","sw.crashS":"पर सबसे पास वाला बिंदु सूर्य के अंदर है, इसलिए यह टकरा जाएगा: बस एक कल्पना।","sw.energy":"कक्षा ऊर्जा: हर kg के लिए {En} MJ (मेगाजूल: लाखों जूल)। शून्य से नीचे का अर्थ है कि यह गुरुत्व में <b>फँसा</b> है; 0 पर यह निकल जाएगा। बड़ी कक्षाएँ 0 के ज़्यादा पास होती हैं।","sw.tryE":"करके देखो: खिंचाव e बढ़ाओ और देखो \"सबसे तेज़\" और \"सबसे धीमे\" बिंदु दिखते हैं।","sw.tryA":"करके देखो: कक्षा का आकार a दोगुना करो और देखो आवर्तकाल लगभग 2.8 गुना बढ़ता है।",
  "p.md":"दृश्य","t5":"कक्षा की ऊर्जा: E = −GM·m ÷ (2a), यहाँ प्रति kg {E} MJ। वृत्ताकार कक्षा में KE = −E = {K} MJ/kg और PE = 2E = {U} MJ/kg। ऋणात्मक कुल ऊर्जा का अर्थ है पिंड बँधा है; E = 0 पर वह पलायन कर जाएगा।","t6":"गुरुत्व केंद्र की ओर खींचता है, इसलिए कोई बल आघूर्ण नहीं देता: कोणीय संवेग L = m v r नियत रहता है। इसी से पिंड निकटतम बिंदु पर सबसे तेज़ होता है: पास {vn} km/s और दूर {vf} km/s, अनुपात {k}।","q1n":"बोर्ड पर: a = {a} वाली कक्षा। प्रति किलोग्राम कुल ऊर्जा ज्ञात कीजिए, और कक्षा वृत्ताकार हो तो प्रति किलोग्राम गतिज व स्थितिज ऊर्जा।","q5":"{m} kg का उपग्रह पृथ्वी के केंद्र से {r} km पर परिक्रमा करता है। उसकी कुल, गतिज और स्थितिज ऊर्जा ज्ञात कीजिए। (GM = 3.99 × 10¹⁴ m³/s²)","q6":"एक धूमकेतु सूर्य से {rn} AU पर {v} km/s से गुजरता है। सबसे दूर के बिंदु, {rf} AU पर, उसकी चाल कितनी है?","s6a":"कोणीय संवेग संरक्षित है: m v₁ r₁ = m v₂ r₂ (पास और दूर)","und.en":"कक्षीय ऊर्जा दृश्य","c.const":"नियत",
  "name":"केप्लर के नियम और कक्षाएँ",
  "fsub":"कक्षाएँ दीर्घवृत्त होती हैं, समान समय में समान क्षेत्रफल तय करती हैं, और एक ही पिंड के चारों ओर T² ∝ a³",
  "idea":"ग्रह या उपग्रह जिस पिंड के चारों ओर घूमता है उससे जितना दूर हो, उसका वर्ष उतना लंबा: T², a³ की तरह बढ़ता है। दीर्घवृत्त पर पास आने पर तेज़ और दूर जाने पर धीमा।",
  "p.ctr":"किसके चारों ओर","p.a":"कक्षा का आकार a (☀️ AU · 🌍 1000 km)","p.e":"उत्केंद्रता e (0 = वृत्त)",
  "ex.mars":"🔴 पृथ्वी और मंगल के वर्ष","ex.moon":"🌙 चंद्रमा की कक्षा","ex.geo":"📡 भूस्थिर उपग्रह","ex.comet":"☄️ सूर्य के पास धूमकेतु",
  "v.ctr":"किसके चारों ओर","v.a":"अर्ध-दीर्घ अक्ष a","v.T":"आवर्तकाल T (एक चक्कर)","v.e":"उत्केंद्रता e","v.near":"न्यूनतम दूरी","v.far":"अधिकतम दूरी","v.k":"चाल: पास ÷ दूर","v.warn":"चेतावनी","v.crash":"कक्षा केंद्रीय पिंड से टकराती है",
  "t1s":"सूर्य के चारों ओर T² = a³ (वर्ष, AU): a = {a} AU से T = {T} वर्ष ({d} दिन)।",
  "t1e":"पृथ्वी के चारों ओर T = 2π√(a³ ÷ GM): a = {a} km से T = {T}।",
  "t2":"कक्षा का आकार दोगुना करें तो आवर्तकाल 2^1.5 ≈ 2.8 गुना होकर {T2} हो जाता है: रास्ता लंबा और चाल कम।",
  "t3":"समान समय में समान क्षेत्रफल: सबसे पास वाले बिंदु पर यह सबसे दूर वाले बिंदु से {k} गुना तेज़ चलता है (e = {e})। पूछिए: धूमकेतु सबसे तेज़ कब होता है?",
  "t4.mars":"मंगल (a = 1.52 AU) एक चक्कर में लगभग 687 दिन लेता है, पृथ्वी 365. कक्षा से पूछिए: मंगल के वर्षों में आपकी उम्र कितनी होगी?",
  "t4.moon":"चंद्रमा एक चक्कर में लगभग 27.3 दिन लेता है। एक अमावस्या से अगली तक 29.5 दिन लगते हैं, क्योंकि पृथ्वी भी सूर्य के चारों ओर आगे बढ़ती है।",
  "t4.geo":"पृथ्वी के केंद्र से 42,164 km (सतह से 35,786 km ऊपर) पर एक चक्कर एक दिन में पूरा होता है, इसलिए उपग्रह एक ही स्थान के ऊपर रहता है: टीवी और मौसम चित्रों के लिए।",
  "t4.comet":"हैली धूमकेतु (e ≈ 0.97) हर 75–76 वर्ष में सूर्य के पास आता है, फिर ज़्यादातर समय दूर धीरे-धीरे चलता है। अगली बार: 2061.",
  "q1s":"बोर्ड पर: एक ग्रह a = {a} AU पर सूर्य की परिक्रमा करता है। उसका वर्ष कितना लंबा है?",
  "q1e":"बोर्ड पर: एक उपग्रह a = {a} km पर पृथ्वी की परिक्रमा करता है। उसका आवर्तकाल क्या है?",
  "q2":"एक ग्रह सूर्य से {a} AU पर परिक्रमा करता है। उसका वर्ष कितना लंबा है?",
  "q3":"एक क्षुद्रग्रह सूर्य का एक चक्कर {T} वर्ष में लगाता है। उसकी कक्षा का आकार a क्या है?",
  "q4":"उपग्रह A, उपग्रह B से पृथ्वी के केंद्र से {k} गुना दूर है। B एक चक्कर में {T} घंटे लेता है। A कितना समय लेगा?",
  "s4":"T ∝ a^1.5, इसलिए T_A = T_B × (a_A ÷ a_B)^1.5",
  "und.T":"आवर्तकाल {T} → a = {a}",
  "u.min":"मिनट","u.h":"घंटे","u.d":"दिन","u.yr":"वर्ष",
  "c.sun":"सूर्य","c.earthc":"पृथ्वी","c.fast":"सबसे तेज़","c.slow":"सबसे धीमा","c.equal":"समान समय, समान क्षेत्रफल","c.this":"यह कक्षा","c.same":"हर पंक्ति में T² ÷ a³ समान है",
  "c.earth":"पृथ्वी","c.mars":"मंगल","c.jup":"बृहस्पति","c.iss":"अंतरिक्ष स्टेशन","c.geo":"भूस्थिर","c.moon":"चंद्रमा"
 },
 te:{
   "sw.who.mars":"అంగారకుడు","sw.who.moon":"చంద్రుడు","sw.who.geo":"ఒక టీవీ ఉపగ్రహం","sw.who.comet":"ఒక తోకచుక్క","sw.who.body":"ఒక వస్తువు","sw.introE":"{who} భూమి చుట్టూ అండాకార మార్గంలో తిరుగుతుంది, దాని సగటు పరిమాణం (పొడవైన వెడల్పులో సగం) {a}. దాని సాగుదల e = {e} (0 = పూర్తి వృత్తం, 1 దగ్గర = పొడవైన, సన్నని అండాకారం).","sw.introS":"{who} సూర్యుడి చుట్టూ అండాకార మార్గంలో తిరుగుతుంది, దాని సగటు పరిమాణం (పొడవైన వెడల్పులో సగం) {a} (AU: సూర్యుడి నుంచి భూమి దూరం, సుమారు 15 కోట్ల km). దాని సాగుదల e = {e} (0 = పూర్తి వృత్తం, 1 దగ్గర = పొడవైన, సన్నని అండాకారం).","sw.laws":"కెప్లర్ నియమాలు: కక్ష్యలు అండాకారాలు, కక్ష్య ఎంత పెద్దదైతే ఒక చుట్టుకు అంత ఎక్కువ సమయం, అనుపాతం కంటే కూడా ఎక్కువ: సమయం × సమయం, పరిమాణం × పరిమాణం × పరిమాణం లాగా పెరుగుతుంది. వస్తువు <b>దగ్గరగా ఉన్నప్పుడు అత్యంత వేగంగా</b> కదులుతుంది కూడా.","sw.geo":"భూస్థిర కక్ష్య (42,164 km) కి {G0} గంటలు పడుతుంది. ఈ కక్ష్య దానికి {q} రెట్లు పెద్దది, కాబట్టి ఒక చుట్టుకు {G0} × √({q}³) {eq} {h} గంటలు, అంటే <b>{T}</b> (√ అంటే వర్గమూలం; ³ అంటే పరిమాణం × పరిమాణం × పరిమాణం).","sw.sun":"భూమి (1 AU) కి 1 సంవత్సరం పడుతుంది. ఇక్కడ: {a} × {a} × {a} {eq} {a3}, దాని వర్గమూలం <b>{y} సంవత్సరాలు</b> ({d} రోజులు).","sw.circle":"వృత్తం: దూరం {a} గానే ఉంటుంది, కాబట్టి చుట్టు అంతా వేగం ఒకేలా ఉంటుంది.","sw.oval":"అతి దగ్గర: {near}; అతి దూరం: {far}. అతి దగ్గరి బిందువు వద్ద అది అతి దూరపు బిందువు కంటే <b>{k} రెట్లు వేగంగా</b> కదులుతుంది (సమాన కాలాల్లో సమాన వైశాల్యాలు).","sw.crashE":"కానీ అతి దగ్గరి బిందువు భూమి లోపల ఉంది, కాబట్టి అది ఢీకొంటుంది: ఇది ఊహ మాత్రమే.","sw.crashS":"కానీ అతి దగ్గరి బిందువు సూర్యుడి లోపల ఉంది, కాబట్టి అది ఢీకొంటుంది: ఇది ఊహ మాత్రమే.","sw.energy":"కక్ష్య శక్తి: ప్రతి kg కి {En} MJ (మెగాజౌల్: లక్షల జౌల్స్). సున్నా కంటే తక్కువ అంటే అది గురుత్వంలో <b>చిక్కుకుంది</b>; 0 వద్ద అది తప్పించుకుంటుంది. పెద్ద కక్ష్యలు 0 కి దగ్గరగా ఉంటాయి.","sw.tryE":"ప్రయత్నించు: సాగుదల e పెంచి \"అత్యంత వేగం\", \"అత్యంత నెమ్మది\" బిందువులు కనిపించడం చూడు.","sw.tryA":"ప్రయత్నించు: కక్ష్య పరిమాణం a ని రెట్టింపు చేసి ఆవర్తన కాలం సుమారు 2.8 రెట్లు పెరగడం చూడు.",
  "p.md":"దృశ్యం","t5":"కక్ష్య శక్తి: E = −GM·m ÷ (2a), ఇక్కడ ప్రతి kg కి {E} MJ. వృత్తాకార కక్ష్యలో KE = −E = {K} MJ/kg, PE = 2E = {U} MJ/kg. రుణ మొత్తం శక్తి అంటే వస్తువు బంధితం; E = 0 వద్ద అది తప్పించుకుంటుంది.","t6":"గురుత్వం కేంద్రం వైపు లాగుతుంది, కాబట్టి బల భ్రామకం ఇవ్వదు: కోణీయ ద్రవ్యవేగం L = m v r స్థిరంగా ఉంటుంది. అందుకే వస్తువు దగ్గరి బిందువు వద్ద అత్యంత వేగంగా ఉంటుంది: దగ్గర {vn} km/s, దూరంలో {vf} km/s, నిష్పత్తి {k}.","q1n":"బోర్డుపై: a = {a} గల కక్ష్య. ప్రతి కిలోగ్రాముకు మొత్తం శక్తిని, కక్ష్య వృత్తమైతే ప్రతి కిలోగ్రాముకు గతిజ, స్థితిజ శక్తులను కనుగొనండి.","q5":"{m} kg ఉపగ్రహం భూమి కేంద్రం నుంచి {r} km దూరంలో తిరుగుతుంది. దాని మొత్తం, గతిజ, స్థితిజ శక్తులు కనుగొనండి. (GM = 3.99 × 10¹⁴ m³/s²)","q6":"ఒక తోకచుక్క సూర్యుడి నుంచి {rn} AU వద్ద {v} km/s తో వెళ్తుంది. అత్యంత దూర బిందువు {rf} AU వద్ద దాని వేగం ఎంత?","s6a":"కోణీయ ద్రవ్యవేగం నిత్యత్వం: m v₁ r₁ = m v₂ r₂ (దగ్గర, దూరం)","und.en":"కక్ష్య శక్తి దృశ్యం","c.const":"స్థిరం",
  "name":"కెప్లర్ నియమాలు, కక్ష్యలు",
  "fsub":"కక్ష్యలు దీర్ఘవృత్తాలు, సమాన కాలాల్లో సమాన వైశాల్యాలు చిమ్ముతాయి, ఒకే వస్తువు చుట్టూ T² ∝ a³",
  "idea":"గ్రహం లేదా ఉపగ్రహం తాను తిరిగే వస్తువు నుండి ఎంత దూరంగా ఉంటే దాని సంవత్సరం అంత పొడవు: T², a³ లాగా పెరుగుతుంది. దీర్ఘవృత్తంపై దగ్గరగా ఉన్నప్పుడు వేగంగా, దూరంగా ఉన్నప్పుడు నెమ్మదిగా.",
  "p.ctr":"దేని చుట్టూ","p.a":"కక్ష్య పరిమాణం a (☀️ AU · 🌍 1000 km)","p.e":"ఉత్కేంద్రత e (0 = వృత్తం)",
  "ex.mars":"🔴 భూమి, అంగారకుడి సంవత్సరాలు","ex.moon":"🌙 చంద్రుని కక్ష్య","ex.geo":"📡 భూస్థిర ఉపగ్రహం","ex.comet":"☄️ సూర్యుని దగ్గర తోకచుక్క",
  "v.ctr":"దేని చుట్టూ","v.a":"అర్ధ దీర్ఘాక్షం a","v.T":"పరిభ్రమణ కాలం T (ఒక చుట్టు)","v.e":"ఉత్కేంద్రత e","v.near":"కనిష్ఠ దూరం","v.far":"గరిష్ఠ దూరం","v.k":"వడి: దగ్గర ÷ దూరం","v.warn":"హెచ్చరిక","v.crash":"కక్ష్య కేంద్ర వస్తువును ఢీకొంటుంది",
  "t1s":"సూర్యుని చుట్టూ T² = a³ (సంవత్సరాలు, AU): a = {a} AU అయితే T = {T} సంవత్సరాలు ({d} రోజులు).",
  "t1e":"భూమి చుట్టూ T = 2π√(a³ ÷ GM): a = {a} km అయితే T = {T}.",
  "t2":"కక్ష్య పరిమాణం రెట్టింపైతే పరిభ్రమణ కాలం 2^1.5 ≈ 2.8 రెట్లు పెరిగి {T2} అవుతుంది: దారి పొడవు, వడి తక్కువ.",
  "t3":"సమాన కాలాల్లో సమాన వైశాల్యాలు: అతి దగ్గరి బిందువు వద్ద అతి దూరపు బిందువు కంటే {k} రెట్లు వేగంగా కదులుతుంది (e = {e}). అడగండి: తోకచుక్క ఎప్పుడు అత్యంత వేగంగా ఉంటుంది?",
  "t4.mars":"అంగారకుడు (a = 1.52 AU) ఒక చుట్టుకు సుమారు 687 రోజులు తీసుకుంటాడు, భూమి 365. తరగతిని అడగండి: అంగారక సంవత్సరాల్లో మీ వయస్సు ఎంత?",
  "t4.moon":"చంద్రుడు ఒక చుట్టుకు సుమారు 27.3 రోజులు తీసుకుంటాడు. అమావాస్య నుండి అమావాస్యకు 29.5 రోజులు, ఎందుకంటే భూమి కూడా సూర్యుని చుట్టూ కదులుతుంది.",
  "t4.geo":"భూకేంద్రం నుండి 42,164 km (ఉపరితలం నుండి 35,786 km ఎత్తు) వద్ద ఒక చుట్టుకు ఒక రోజు, కాబట్టి ఉపగ్రహం ఒకే ప్రదేశం పైన ఉంటుంది: టీవీ, వాతావరణ చిత్రాల కోసం.",
  "t4.comet":"హేలీ తోకచుక్క (e ≈ 0.97) ప్రతి 75–76 సంవత్సరాలకు సూర్యుని దగ్గరకు వస్తుంది, తర్వాత ఎక్కువ కాలం దూరంగా నెమ్మదిగా కదులుతుంది. మళ్ళీ: 2061.",
  "q1s":"బోర్డుపై: ఒక గ్రహం a = {a} AU వద్ద సూర్యుని చుట్టూ తిరుగుతుంది. దాని సంవత్సరం ఎంత?",
  "q1e":"బోర్డుపై: ఒక ఉపగ్రహం a = {a} km వద్ద భూమి చుట్టూ తిరుగుతుంది. దాని పరిభ్రమణ కాలం ఎంత?",
  "q2":"ఒక గ్రహం సూర్యుని నుండి {a} AU వద్ద తిరుగుతుంది. దాని సంవత్సరం ఎంత?",
  "q3":"ఒక గ్రహశకలం సూర్యుని చుట్టూ ఒకసారి తిరగడానికి {T} సంవత్సరాలు పడుతుంది. దాని కక్ష్య పరిమాణం a ఎంత?",
  "q4":"ఉపగ్రహం A, ఉపగ్రహం B కంటే భూకేంద్రం నుండి {k} రెట్లు దూరంలో ఉంది. B ఒక చుట్టుకు {T} గంటలు తీసుకుంటుంది. A ఎంత సమయం తీసుకుంటుంది?",
  "s4":"T ∝ a^1.5, కాబట్టి T_A = T_B × (a_A ÷ a_B)^1.5",
  "und.T":"పరిభ్రమణ కాలం {T} → a = {a}",
  "u.min":"నిమిషాలు","u.h":"గంటలు","u.d":"రోజులు","u.yr":"సంవత్సరాలు",
  "c.sun":"సూర్యుడు","c.earthc":"భూమి","c.fast":"అత్యంత వేగం","c.slow":"అత్యంత నెమ్మది","c.equal":"సమాన కాలం, సమాన వైశాల్యం","c.this":"ఈ కక్ష్య","c.same":"ప్రతి వరుసలో T² ÷ a³ ఒకటే",
  "c.earth":"భూమి","c.mars":"అంగారకుడు","c.jup":"బృహస్పతి","c.iss":"అంతరిక్ష కేంద్రం","c.geo":"భూస్థిర","c.moon":"చంద్రుడు"
 },
 ta:{
   "sw.who.mars":"செவ்வாய்","sw.who.moon":"நிலா","sw.who.geo":"ஒரு தொலைக்காட்சிச் செயற்கைக்கோள்","sw.who.comet":"ஒரு வால்நட்சத்திரம்","sw.who.body":"ஒரு பொருள்","sw.introE":"{who} பூமியைச் சுற்றி ஒரு நீள்வட்டப் பாதையில் செல்கிறது, அதன் சராசரி அளவு (நீண்ட அகலத்தில் பாதி) {a}. அதன் நீட்சி e = {e} (0 = முழு வட்டம், 1 அருகே = நீண்ட, மெல்லிய நீள்வட்டம்).","sw.introS":"{who} சூரியனைச் சுற்றி ஒரு நீள்வட்டப் பாதையில் செல்கிறது, அதன் சராசரி அளவு (நீண்ட அகலத்தில் பாதி) {a} (AU: சூரியனிலிருந்து பூமியின் தொலைவு, சுமார் 15 கோடி km). அதன் நீட்சி e = {e} (0 = முழு வட்டம், 1 அருகே = நீண்ட, மெல்லிய நீள்வட்டம்).","sw.laws":"கெப்ளர் விதிகள்: சுற்றுப்பாதைகள் நீள்வட்டங்கள்; சுற்றுப்பாதை பெரிதாக ஆக, ஒரு சுற்றுக்கு நேரம் அதிகம், விகிதத்தைவிடவும் அதிகம்: நேரம் × நேரம், அளவு × அளவு × அளவு போல வளர்கிறது. ஒரு பொருள் <b>அருகில் இருக்கும்போது மிக வேகமாகவும்</b> நகர்கிறது.","sw.geo":"புவிநிலைச் சுற்றுப்பாதைக்கு (42,164 km) {G0} மணி நேரம் ஆகிறது. இந்தச் சுற்றுப்பாதை அதைவிட {q} மடங்கு பெரியது, எனவே ஒரு சுற்றுக்கு {G0} × √({q}³) {eq} {h} மணி நேரம், அதாவது <b>{T}</b> (√ என்றால் வர்க்கமூலம்; ³ என்றால் அளவு × அளவு × அளவு).","sw.sun":"பூமிக்கு (1 AU) 1 ஆண்டு ஆகிறது. இங்கு: {a} × {a} × {a} {eq} {a3}, அதன் வர்க்கமூலம் <b>{y} ஆண்டுகள்</b> ({d} நாட்கள்).","sw.circle":"ஒரு வட்டம்: தொலைவு {a} ஆகவே இருக்கிறது, எனவே சுற்று முழுவதும் வேகம் ஒன்றாகவே இருக்கிறது.","sw.oval":"மிக அருகில்: {near}; மிகத் தொலைவில்: {far}. மிக அருகிலுள்ள புள்ளியில் அது மிகத் தொலைவிலுள்ளதைவிட <b>{k} மடங்கு வேகமாக</b> நகர்கிறது (சம நேரங்களில் சம பரப்புகள்).","sw.crashE":"ஆனால் மிக அருகிலுள்ள புள்ளி பூமிக்குள் இருக்கிறது, எனவே அது மோதிவிடும்: இது ஒரு கற்பனை மட்டுமே.","sw.crashS":"ஆனால் மிக அருகிலுள்ள புள்ளி சூரியனுக்குள் இருக்கிறது, எனவே அது மோதிவிடும்: இது ஒரு கற்பனை மட்டுமே.","sw.energy":"சுற்றுப்பாதை ஆற்றல்: ஒவ்வொரு kg க்கும் {En} MJ (மெகாஜூல்: பத்து லட்சம் ஜூல்கள்). பூஜ்யத்துக்குக் கீழே என்றால் அது ஈர்ப்பால் <b>சிக்கியுள்ளது</b>; 0 இல் அது தப்பிவிடும். பெரிய சுற்றுப்பாதைகள் 0 க்கு அருகில் இருக்கும்.","sw.tryE":"முயன்று பார்: நீட்சி e ஐக் கூட்டி \"மிக வேகம்\", \"மிக மெதுவு\" புள்ளிகள் தோன்றுவதைப் பார்.","sw.tryA":"முயன்று பார்: சுற்றுப்பாதை அளவு a ஐ இரட்டிப்பாக்கி, சுற்றுக்காலம் சுமார் 2.8 மடங்கு வளர்வதைப் பார்.",
  "p.md":"காட்சி","t5":"சுற்றுப்பாதை ஆற்றல்: E = −GM·m ÷ (2a), இங்கு ஒரு kg க்கு {E} MJ. வட்டப் பாதையில் KE = −E = {K} MJ/kg, PE = 2E = {U} MJ/kg. எதிர்மறை மொத்த ஆற்றல் என்றால் பொருள் கட்டுண்டது; E = 0 இல் அது தப்பிக்கும்.","t6":"ஈர்ப்பு மையத்தை நோக்கி இழுக்கிறது, எனவே திருப்புவிசை தருவதில்லை: கோண உந்தம் L = m v r மாறாது. அதனால்தான் பொருள் அருகிலுள்ள புள்ளியில் மிக வேகமாக நகர்கிறது: அருகில் {vn} km/s, தொலைவில் {vf} km/s, விகிதம் {k}.","q1n":"பலகையில்: a = {a} உள்ள சுற்றுப்பாதை. ஒரு கிலோகிராமுக்கு மொத்த ஆற்றலையும், பாதை வட்டமானால் ஒரு கிலோகிராமுக்கு இயக்க, நிலை ஆற்றல்களையும் காண்க.","q5":"{m} kg செயற்கைக்கோள் பூமியின் மையத்திலிருந்து {r} km தொலைவில் சுற்றுகிறது. அதன் மொத்த, இயக்க, நிலை ஆற்றல்களைக் காண்க. (GM = 3.99 × 10¹⁴ m³/s²)","q6":"ஒரு வால்நட்சத்திரம் சூரியனிலிருந்து {rn} AU இல் {v} km/s வேகத்தில் கடக்கிறது. மிகத் தொலைவுப் புள்ளியான {rf} AU இல் அதன் வேகம் என்ன?","s6a":"கோண உந்தம் மாறாது: m v₁ r₁ = m v₂ r₂ (அருகில், தொலைவில்)","und.en":"சுற்றுப்பாதை ஆற்றல் காட்சி","c.const":"மாறிலி",
  "name":"கெப்ளர் விதிகளும் சுற்றுப்பாதைகளும்",
  "fsub":"சுற்றுப்பாதைகள் நீள்வட்டங்கள், சம நேரத்தில் சம பரப்பைக் கடக்கின்றன, ஒரே பொருளைச் சுற்றி T² ∝ a³",
  "idea":"கோள் அல்லது செயற்கைக்கோள் தான் சுற்றும் பொருளிலிருந்து எவ்வளவு தொலைவில் உள்ளதோ அவ்வளவு நீண்டது அதன் ஆண்டு: T², a³ போல் வளர்கிறது. நீள்வட்டத்தில் அருகில் வேகமாகவும் தொலைவில் மெதுவாகவும் செல்கிறது.",
  "p.ctr":"எதைச் சுற்றி","p.a":"சுற்றுப்பாதை அளவு a (☀️ AU · 🌍 1000 km)","p.e":"மையப்பிறழ்வு e (0 = வட்டம்)",
  "ex.mars":"🔴 பூமி, செவ்வாய் ஆண்டுகள்","ex.moon":"🌙 நிலவின் சுற்றுப்பாதை","ex.geo":"📡 புவிநிலைச் செயற்கைக்கோள்","ex.comet":"☄️ சூரியன் அருகே வால்நட்சத்திரம்",
  "v.ctr":"எதைச் சுற்றி","v.a":"அரை நெட்டச்சு a","v.T":"சுற்றுக்காலம் T (ஒரு சுற்று)","v.e":"மையப்பிறழ்வு e","v.near":"மிகக் குறைந்த தொலைவு","v.far":"மிக அதிகத் தொலைவு","v.k":"வேகம்: அருகில் ÷ தொலைவில்","v.warn":"எச்சரிக்கை","v.crash":"சுற்றுப்பாதை மையப் பொருளில் மோதுகிறது",
  "t1s":"சூரியனைச் சுற்றி T² = a³ (ஆண்டுகள், AU): a = {a} AU எனில் T = {T} ஆண்டுகள் ({d} நாட்கள்).",
  "t1e":"பூமியைச் சுற்றி T = 2π√(a³ ÷ GM): a = {a} km எனில் T = {T}.",
  "t2":"சுற்றுப்பாதை அளவை இருமடங்காக்கினால் சுற்றுக்காலம் 2^1.5 ≈ 2.8 மடங்கு கூடி {T2} ஆகும்: பாதை நீளம், வேகம் குறைவு.",
  "t3":"சம நேரத்தில் சம பரப்பு: மிக அருகிலுள்ள புள்ளியில் மிகத் தொலைவுப் புள்ளியைவிட {k} மடங்கு வேகமாகச் செல்கிறது (e = {e}). கேளுங்கள்: வால்நட்சத்திரம் எப்போது மிக வேகமாகச் செல்லும்?",
  "t4.mars":"செவ்வாய் (a = 1.52 AU) ஒரு சுற்றுக்கு சுமார் 687 நாட்கள் எடுக்கிறது, பூமி 365. வகுப்பைக் கேளுங்கள்: செவ்வாய் ஆண்டுகளில் உங்கள் வயது என்ன?",
  "t4.moon":"நிலா ஒரு சுற்றுக்கு சுமார் 27.3 நாட்கள் எடுக்கிறது. அமாவாசையிலிருந்து அடுத்த அமாவாசைக்கு 29.5 நாட்கள், ஏனெனில் பூமியும் சூரியனைச் சுற்றி நகர்கிறது.",
  "t4.geo":"புவி மையத்திலிருந்து 42,164 km (மேற்பரப்பிலிருந்து 35,786 km உயரம்) தொலைவில் ஒரு சுற்றுக்கு ஒரு நாள், எனவே செயற்கைக்கோள் ஒரே இடத்தின் மேல் இருக்கும்: தொலைக்காட்சி, வானிலைப் படங்களுக்கு.",
  "t4.comet":"ஹேலி வால்நட்சத்திரம் (e ≈ 0.97) ஒவ்வொரு 75–76 ஆண்டுகளுக்கும் சூரியனை நெருங்குகிறது, பிறகு பெரும்பாலான நேரம் தொலைவில் மெதுவாகச் செல்கிறது. அடுத்த வருகை: 2061.",
  "q1s":"பலகையில்: ஒரு கோள் a = {a} AU இல் சூரியனைச் சுற்றுகிறது. அதன் ஆண்டு எவ்வளவு நீளம்?",
  "q1e":"பலகையில்: ஒரு செயற்கைக்கோள் a = {a} km இல் பூமியைச் சுற்றுகிறது. அதன் சுற்றுக்காலம் என்ன?",
  "q2":"ஒரு கோள் சூரியனிலிருந்து {a} AU இல் சுற்றுகிறது. அதன் ஆண்டு எவ்வளவு நீளம்?",
  "q3":"ஒரு சிறுகோள் சூரியனை ஒருமுறை சுற்ற {T} ஆண்டுகள் ஆகிறது. அதன் சுற்றுப்பாதை அளவு a என்ன?",
  "q4":"செயற்கைக்கோள் A, செயற்கைக்கோள் B ஐவிட புவி மையத்திலிருந்து {k} மடங்கு தொலைவில் உள்ளது. B ஒரு சுற்றுக்கு {T} மணி நேரம் எடுக்கிறது. A எவ்வளவு நேரம் எடுக்கும்?",
  "s4":"T ∝ a^1.5, எனவே T_A = T_B × (a_A ÷ a_B)^1.5",
  "und.T":"சுற்றுக்காலம் {T} → a = {a}",
  "u.min":"நிமிடம்","u.h":"மணி","u.d":"நாட்கள்","u.yr":"ஆண்டுகள்",
  "c.sun":"சூரியன்","c.earthc":"பூமி","c.fast":"மிக வேகம்","c.slow":"மிக மெதுவு","c.equal":"சம நேரம், சம பரப்பு","c.this":"இந்தச் சுற்றுப்பாதை","c.same":"ஒவ்வொரு வரிசையிலும் T² ÷ a³ சமம்",
  "c.earth":"பூமி","c.mars":"செவ்வாய்","c.jup":"வியாழன்","c.iss":"விண்வெளி நிலையம்","c.geo":"புவிநிலை","c.moon":"நிலா"
 },
 kn:{
   "sw.who.mars":"ಮಂಗಳ","sw.who.moon":"ಚಂದ್ರ","sw.who.geo":"ಒಂದು ಟಿವಿ ಉಪಗ್ರಹ","sw.who.comet":"ಒಂದು ಧೂಮಕೇತು","sw.who.body":"ಒಂದು ಕಾಯ","sw.introE":"{who} ಭೂಮಿಯ ಸುತ್ತ ಅಂಡಾಕಾರದ ಪಥದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ, ಅದರ ಸರಾಸರಿ ಗಾತ್ರ (ಉದ್ದದ ಅಗಲದ ಅರ್ಧ) {a}. ಅದರ ಎಳೆತ e = {e} (0 = ಪೂರ್ಣ ವೃತ್ತ, 1 ರ ಹತ್ತಿರ = ಉದ್ದ, ತೆಳು ಅಂಡಾಕಾರ).","sw.introS":"{who} ಸೂರ್ಯನ ಸುತ್ತ ಅಂಡಾಕಾರದ ಪಥದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ, ಅದರ ಸರಾಸರಿ ಗಾತ್ರ (ಉದ್ದದ ಅಗಲದ ಅರ್ಧ) {a} (AU: ಸೂರ್ಯನಿಂದ ಭೂಮಿಯ ದೂರ, ಸುಮಾರು 15 ಕೋಟಿ km). ಅದರ ಎಳೆತ e = {e} (0 = ಪೂರ್ಣ ವೃತ್ತ, 1 ರ ಹತ್ತಿರ = ಉದ್ದ, ತೆಳು ಅಂಡಾಕಾರ).","sw.laws":"ಕೆಪ್ಲರ್ ನಿಯಮಗಳು: ಕಕ್ಷೆಗಳು ಅಂಡಾಕಾರಗಳು, ಕಕ್ಷೆ ಎಷ್ಟು ದೊಡ್ಡದೋ ಒಂದು ಸುತ್ತಿಗೆ ಅಷ್ಟು ಹೆಚ್ಚು ಸಮಯ, ಅನುಪಾತಕ್ಕಿಂತಲೂ ಹೆಚ್ಚು: ಸಮಯ × ಸಮಯ, ಗಾತ್ರ × ಗಾತ್ರ × ಗಾತ್ರದಂತೆ ಬೆಳೆಯುತ್ತದೆ. ಕಾಯ <b>ಹತ್ತಿರವಿದ್ದಾಗ ಅತ್ಯಂತ ವೇಗವಾಗಿ</b> ಚಲಿಸುತ್ತದೆ ಕೂಡ.","sw.geo":"ಭೂಸ್ಥಿರ ಕಕ್ಷೆಗೆ (42,164 km) {G0} ಗಂಟೆ ಬೇಕು. ಈ ಕಕ್ಷೆ ಅದಕ್ಕಿಂತ {q} ಪಟ್ಟು ದೊಡ್ಡದು, ಆದ್ದರಿಂದ ಒಂದು ಸುತ್ತಿಗೆ {G0} × √({q}³) {eq} {h} ಗಂಟೆ, ಅಂದರೆ <b>{T}</b> (√ ಎಂದರೆ ವರ್ಗಮೂಲ; ³ ಎಂದರೆ ಗಾತ್ರ × ಗಾತ್ರ × ಗಾತ್ರ).","sw.sun":"ಭೂಮಿಗೆ (1 AU) 1 ವರ್ಷ ಬೇಕು. ಇಲ್ಲಿ: {a} × {a} × {a} {eq} {a3}, ಅದರ ವರ್ಗಮೂಲ <b>{y} ವರ್ಷಗಳು</b> ({d} ದಿನಗಳು).","sw.circle":"ವೃತ್ತ: ದೂರ {a} ಆಗಿಯೇ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಡೀ ಸುತ್ತಿನಲ್ಲಿ ವೇಗ ಒಂದೇ ಇರುತ್ತದೆ.","sw.oval":"ಅತಿ ಹತ್ತಿರ: {near}; ಅತಿ ದೂರ: {far}. ಅತಿ ಹತ್ತಿರದ ಬಿಂದುವಿನಲ್ಲಿ ಅದು ಅತಿ ದೂರದ ಬಿಂದುವಿಗಿಂತ <b>{k} ಪಟ್ಟು ವೇಗವಾಗಿ</b> ಚಲಿಸುತ್ತದೆ (ಸಮ ಕಾಲಗಳಲ್ಲಿ ಸಮ ವಿಸ್ತೀರ್ಣಗಳು).","sw.crashE":"ಆದರೆ ಅತಿ ಹತ್ತಿರದ ಬಿಂದು ಭೂಮಿಯ ಒಳಗಿದೆ, ಆದ್ದರಿಂದ ಅದು ಅಪ್ಪಳಿಸುತ್ತದೆ: ಇದು ಕೇವಲ ಕಲ್ಪನೆ.","sw.crashS":"ಆದರೆ ಅತಿ ಹತ್ತಿರದ ಬಿಂದು ಸೂರ್ಯನ ಒಳಗಿದೆ, ಆದ್ದರಿಂದ ಅದು ಅಪ್ಪಳಿಸುತ್ತದೆ: ಇದು ಕೇವಲ ಕಲ್ಪನೆ.","sw.energy":"ಕಕ್ಷೆಯ ಶಕ್ತಿ: ಪ್ರತಿ kg ಗೆ {En} MJ (ಮೆಗಾಜೂಲ್: ಹತ್ತು ಲಕ್ಷ ಜೂಲ್‌ಗಳು). ಸೊನ್ನೆಗಿಂತ ಕೆಳಗೆ ಎಂದರೆ ಅದು ಗುರುತ್ವದಲ್ಲಿ <b>ಸಿಕ್ಕಿಬಿದ್ದಿದೆ</b>; 0 ನಲ್ಲಿ ಅದು ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತದೆ. ದೊಡ್ಡ ಕಕ್ಷೆಗಳು 0 ಕ್ಕೆ ಹತ್ತಿರ.","sw.tryE":"ಪ್ರಯತ್ನಿಸಿ: ಎಳೆತ e ಹೆಚ್ಚಿಸಿ \"ಅತಿ ವೇಗ\" ಮತ್ತು \"ಅತಿ ನಿಧಾನ\" ಬಿಂದುಗಳು ಕಾಣಿಸುವುದನ್ನು ನೋಡಿ.","sw.tryA":"ಪ್ರಯತ್ನಿಸಿ: ಕಕ್ಷೆಯ ಗಾತ್ರ a ದ್ವಿಗುಣಗೊಳಿಸಿ, ಆವರ್ತ ಕಾಲ ಸುಮಾರು 2.8 ಪಟ್ಟು ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "p.md":"ನೋಟ","t5":"ಕಕ್ಷೆಯ ಶಕ್ತಿ: E = −GM·m ÷ (2a), ಇಲ್ಲಿ ಪ್ರತಿ kg ಗೆ {E} MJ. ವೃತ್ತೀಯ ಕಕ್ಷೆಯಲ್ಲಿ KE = −E = {K} MJ/kg ಮತ್ತು PE = 2E = {U} MJ/kg. ಋಣಾತ್ಮಕ ಒಟ್ಟು ಶಕ್ತಿ ಎಂದರೆ ಕಾಯ ಬಂಧಿತ; E = 0 ನಲ್ಲಿ ಅದು ತಪ್ಪಿಸಿಕೊಳ್ಳುತ್ತದೆ.","t6":"ಗುರುತ್ವ ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಲಭ್ರಾಮಕ ಕೊಡುವುದಿಲ್ಲ: ಕೋನೀಯ ಸಂವೇಗ L = m v r ಸ್ಥಿರ. ಅದಕ್ಕೇ ಕಾಯ ಸಮೀಪದ ಬಿಂದುವಿನಲ್ಲಿ ಅತಿ ವೇಗ: ಸಮೀಪ {vn} km/s, ದೂರ {vf} km/s, ಅನುಪಾತ {k}.","q1n":"ಫಲಕದಲ್ಲಿ: a = {a} ಇರುವ ಕಕ್ಷೆ. ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂಗೆ ಒಟ್ಟು ಶಕ್ತಿ, ಮತ್ತು ಕಕ್ಷೆ ವೃತ್ತವಾದರೆ ಪ್ರತಿ ಕಿಲೋಗ್ರಾಂಗೆ ಚಲನ ಮತ್ತು ಸ್ಥಿತಿ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"{m} kg ಉಪಗ್ರಹ ಭೂಮಿಯ ಕೇಂದ್ರದಿಂದ {r} km ದೂರದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ. ಅದರ ಒಟ್ಟು, ಚಲನ ಮತ್ತು ಸ್ಥಿತಿ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ. (GM = 3.99 × 10¹⁴ m³/s²)","q6":"ಒಂದು ಧೂಮಕೇತು ಸೂರ್ಯನಿಂದ {rn} AU ನಲ್ಲಿ {v} km/s ವೇಗದಲ್ಲಿ ಹಾದುಹೋಗುತ್ತದೆ. ಅತಿ ದೂರದ ಬಿಂದು {rf} AU ನಲ್ಲಿ ಅದರ ವೇಗ ಎಷ್ಟು?","s6a":"ಕೋನೀಯ ಸಂವೇಗ ಸಂರಕ್ಷಿತ: m v₁ r₁ = m v₂ r₂ (ಸಮೀಪ, ದೂರ)","und.en":"ಕಕ್ಷೆಯ ಶಕ್ತಿ ನೋಟ","c.const":"ಸ್ಥಿರ",
  "name":"ಕೆಪ್ಲರ್ ನಿಯಮಗಳು ಮತ್ತು ಕಕ್ಷೆಗಳು",
  "fsub":"ಕಕ್ಷೆಗಳು ದೀರ್ಘವೃತ್ತಗಳು, ಸಮಾನ ಸಮಯದಲ್ಲಿ ಸಮಾನ ವಿಸ್ತೀರ್ಣ ಆವರಿಸುತ್ತವೆ, ಒಂದೇ ಕಾಯದ ಸುತ್ತ T² ∝ a³",
  "idea":"ಗ್ರಹ ಅಥವಾ ಉಪಗ್ರಹ ತಾನು ಸುತ್ತುವ ಕಾಯದಿಂದ ಎಷ್ಟು ದೂರವಿದೆಯೋ ಅದರ ವರ್ಷ ಅಷ್ಟು ದೀರ್ಘ: T², a³ ನಂತೆ ಬೆಳೆಯುತ್ತದೆ. ದೀರ್ಘವೃತ್ತದಲ್ಲಿ ಹತ್ತಿರವಿದ್ದಾಗ ವೇಗ, ದೂರವಿದ್ದಾಗ ನಿಧಾನ.",
  "p.ctr":"ಯಾವುದರ ಸುತ್ತ","p.a":"ಕಕ್ಷೆಯ ಗಾತ್ರ a (☀️ AU · 🌍 1000 km)","p.e":"ಉತ್ಕೇಂದ್ರತೆ e (0 = ವೃತ್ತ)",
  "ex.mars":"🔴 ಭೂಮಿ ಮತ್ತು ಮಂಗಳನ ವರ್ಷಗಳು","ex.moon":"🌙 ಚಂದ್ರನ ಕಕ್ಷೆ","ex.geo":"📡 ಭೂಸ್ಥಿರ ಉಪಗ್ರಹ","ex.comet":"☄️ ಸೂರ್ಯನ ಬಳಿ ಧೂಮಕೇತು",
  "v.ctr":"ಯಾವುದರ ಸುತ್ತ","v.a":"ಅರೆ ದೀರ್ಘಾಕ್ಷ a","v.T":"ಪರಿಭ್ರಮಣ ಕಾಲ T (ಒಂದು ಸುತ್ತು)","v.e":"ಉತ್ಕೇಂದ್ರತೆ e","v.near":"ಕನಿಷ್ಠ ದೂರ","v.far":"ಗರಿಷ್ಠ ದೂರ","v.k":"ಜವ: ಹತ್ತಿರ ÷ ದೂರ","v.warn":"ಎಚ್ಚರಿಕೆ","v.crash":"ಕಕ್ಷೆ ಕೇಂದ್ರ ಕಾಯಕ್ಕೆ ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತದೆ",
  "t1s":"ಸೂರ್ಯನ ಸುತ್ತ T² = a³ (ವರ್ಷಗಳು, AU): a = {a} AU ಆದರೆ T = {T} ವರ್ಷಗಳು ({d} ದಿನಗಳು).",
  "t1e":"ಭೂಮಿಯ ಸುತ್ತ T = 2π√(a³ ÷ GM): a = {a} km ಆದರೆ T = {T}.",
  "t2":"ಕಕ್ಷೆಯ ಗಾತ್ರ ಎರಡರಷ್ಟಾದರೆ ಪರಿಭ್ರಮಣ ಕಾಲ 2^1.5 ≈ 2.8 ಪಟ್ಟು ಹೆಚ್ಚಿ {T2} ಆಗುತ್ತದೆ: ದಾರಿ ಉದ್ದ, ಜವ ಕಡಿಮೆ.",
  "t3":"ಸಮಾನ ಸಮಯದಲ್ಲಿ ಸಮಾನ ವಿಸ್ತೀರ್ಣ: ಅತಿ ಹತ್ತಿರದ ಬಿಂದುವಿನಲ್ಲಿ ಅತಿ ದೂರದ ಬಿಂದುವಿಗಿಂತ {k} ಪಟ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ (e = {e}). ಕೇಳಿ: ಧೂಮಕೇತು ಯಾವಾಗ ಅತಿ ವೇಗವಾಗಿರುತ್ತದೆ?",
  "t4.mars":"ಮಂಗಳ (a = 1.52 AU) ಒಂದು ಸುತ್ತಿಗೆ ಸುಮಾರು 687 ದಿನ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಭೂಮಿ 365. ತರಗತಿಯನ್ನು ಕೇಳಿ: ಮಂಗಳನ ವರ್ಷಗಳಲ್ಲಿ ನಿಮ್ಮ ವಯಸ್ಸು ಎಷ್ಟು?",
  "t4.moon":"ಚಂದ್ರ ಒಂದು ಸುತ್ತಿಗೆ ಸುಮಾರು 27.3 ದಿನ ತೆಗೆದುಕೊಳ್ಳುತ್ತಾನೆ. ಅಮಾವಾಸ್ಯೆಯಿಂದ ಅಮಾವಾಸ್ಯೆಗೆ 29.5 ದಿನ, ಏಕೆಂದರೆ ಭೂಮಿಯೂ ಸೂರ್ಯನ ಸುತ್ತ ಮುಂದೆ ಸಾಗುತ್ತದೆ.",
  "t4.geo":"ಭೂಕೇಂದ್ರದಿಂದ 42,164 km (ಮೇಲ್ಮೈಯಿಂದ 35,786 km ಎತ್ತರ) ದೂರದಲ್ಲಿ ಒಂದು ಸುತ್ತಿಗೆ ಒಂದು ದಿನ, ಆದ್ದರಿಂದ ಉಪಗ್ರಹ ಒಂದೇ ಸ್ಥಳದ ಮೇಲೆ ಇರುತ್ತದೆ: ಟಿವಿ ಮತ್ತು ಹವಾಮಾನ ಚಿತ್ರಗಳಿಗೆ.",
  "t4.comet":"ಹ್ಯಾಲಿ ಧೂಮಕೇತು (e ≈ 0.97) ಪ್ರತಿ 75–76 ವರ್ಷಕ್ಕೆ ಸೂರ್ಯನ ಬಳಿ ಬರುತ್ತದೆ, ನಂತರ ಹೆಚ್ಚಿನ ಸಮಯ ದೂರದಲ್ಲಿ ನಿಧಾನವಾಗಿ ಚಲಿಸುತ್ತದೆ. ಮುಂದಿನ ಭೇಟಿ: 2061.",
  "q1s":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಗ್ರಹ a = {a} AU ನಲ್ಲಿ ಸೂರ್ಯನನ್ನು ಸುತ್ತುತ್ತದೆ. ಅದರ ವರ್ಷ ಎಷ್ಟು ದೀರ್ಘ?",
  "q1e":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಉಪಗ್ರಹ a = {a} km ನಲ್ಲಿ ಭೂಮಿಯನ್ನು ಸುತ್ತುತ್ತದೆ. ಅದರ ಪರಿಭ್ರಮಣ ಕಾಲ ಎಷ್ಟು?",
  "q2":"ಒಂದು ಗ್ರಹ ಸೂರ್ಯನಿಂದ {a} AU ನಲ್ಲಿ ಸುತ್ತುತ್ತದೆ. ಅದರ ವರ್ಷ ಎಷ್ಟು ದೀರ್ಘ?",
  "q3":"ಒಂದು ಕ್ಷುದ್ರಗ್ರಹ ಸೂರ್ಯನನ್ನು ಒಮ್ಮೆ ಸುತ್ತಲು {T} ವರ್ಷ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದರ ಕಕ್ಷೆಯ ಗಾತ್ರ a ಎಷ್ಟು?",
  "q4":"ಉಪಗ್ರಹ A, ಉಪಗ್ರಹ B ಗಿಂತ ಭೂಕೇಂದ್ರದಿಂದ {k} ಪಟ್ಟು ದೂರದಲ್ಲಿದೆ. B ಒಂದು ಸುತ್ತಿಗೆ {T} ಗಂಟೆ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. A ಎಷ್ಟು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ?",
  "s4":"T ∝ a^1.5, ಆದ್ದರಿಂದ T_A = T_B × (a_A ÷ a_B)^1.5",
  "und.T":"ಪರಿಭ್ರಮಣ ಕಾಲ {T} → a = {a}",
  "u.min":"ನಿಮಿಷ","u.h":"ಗಂಟೆ","u.d":"ದಿನಗಳು","u.yr":"ವರ್ಷಗಳು",
  "c.sun":"ಸೂರ್ಯ","c.earthc":"ಭೂಮಿ","c.fast":"ಅತಿ ವೇಗ","c.slow":"ಅತಿ ನಿಧಾನ","c.equal":"ಸಮಾನ ಸಮಯ, ಸಮಾನ ವಿಸ್ತೀರ್ಣ","c.this":"ಈ ಕಕ್ಷೆ","c.same":"ಪ್ರತಿ ಸಾಲಿನಲ್ಲಿ T² ÷ a³ ಒಂದೇ",
  "c.earth":"ಭೂಮಿ","c.mars":"ಮಂಗಳ","c.jup":"ಗುರು","c.iss":"ಬಾಹ್ಯಾಕಾಶ ನಿಲ್ದಾಣ","c.geo":"ಭೂಸ್ಥಿರ","c.moon":"ಚಂದ್ರ"
 }
},
kw:{
  en:{law:["kepler","t² ∝ r³","t²∝r³","t² ∝ a³","orbital period","period of revolution","elliptical orbit","equal areas","semi-major axis","perihelion","aphelion","how long is a year","length of a year"],
    ex:{mars:["mars","martian","year on","planet"],moon:["moon","lunar month"],geo:["geostationary","geosynchronous","communication satellite","tv satellite","weather satellite"],comet:["comet","halley"]},
    param:{a:["orbit"],e:["eccentricity"]},kb:["orbital energy","energy of the orbit","orbit energy","total energy of a satellite","kepler","orbital period","period of revolution","elliptical orbit","equal areas","geostationary","geosynchronous","comet","halley","perihelion","aphelion","how long is a year","year on mars","semi-major"],
    sunw:["the sun","sun's","sun "],earthw:["the earth","earth's","around earth","round earth"],enw:["orbital energy", "energy of the orbit", "orbit energy", "total energy of a satellite"]},
  es:{law:["kepler","periodo orbital","período orbital","órbita elíptica","áreas iguales","semieje mayor","perihelio","afelio","cuánto dura un año"],
    ex:{mars:["marte","marciano","planeta"],moon:["la luna","mes lunar"],geo:["geoestacionari","geosíncron"],comet:["cometa","halley"]},
    param:{a:["órbita"],e:["excentricidad"]},kb:["energía orbital","energía de la órbita","kepler","periodo orbital","período orbital","geoestacionari","cometa","áreas iguales","perihelio","afelio","un año en marte","año marciano"],
    sunw:["del sol","al sol","el sol"],earthw:["la tierra"],enw:["energía orbital", "energía de la órbita"]},
  hi:{law:["केप्लर","कक्षीय आवर्तकाल","परिक्रमण काल","दीर्घवृत्तीय कक्षा","समान क्षेत्रफल"],
    ex:{mars:["मंगल"],moon:["चंद्रमा","चाँद"],geo:["भूस्थिर","तुल्यकाली"],comet:["धूमकेतु","हैली"]},
    param:{a:["कक्षा"],e:["उत्केंद्रता"]},kb:["कक्षीय ऊर्जा","कक्षा की ऊर्जा","केप्लर","परिक्रमण काल","कक्षीय आवर्तकाल","भूस्थिर","धूमकेतु","मंगल का वर्ष","मंगल पर एक वर्ष"],
    sunw:["सूर्य"],earthw:["पृथ्वी"],enw:["कक्षीय ऊर्जा", "कक्षा की ऊर्जा"]},
  te:{law:["కెప్లర్","పరిభ్రమణ కాలం","దీర్ఘవృత్తాకార కక్ష్య","సమాన వైశాల్య"],
    ex:{mars:["అంగారక","కుజ గ్రహ"],moon:["చంద్రుడు","చంద్రుని"],geo:["భూస్థిర"],comet:["తోకచుక్క","హేలీ"]},
    param:{a:["కక్ష్య"],e:["ఉత్కేంద్రత"]},kb:["కక్ష్య శక్తి","కెప్లర్","పరిభ్రమణ కాలం","భూస్థిర","తోకచుక్క","అంగారకుడి సంవత్సరం"],
    sunw:["సూర్యు"],earthw:["భూమి"],enw:["కక్ష్య శక్తి"]},
  ta:{law:["கெப்ளர்","சுற்றுக்காலம்","நீள்வட்டப் பாதை","சம பரப்பு"],
    ex:{mars:["செவ்வாய்"],moon:["நிலா","நிலவ"],geo:["புவிநிலை"],comet:["வால்நட்சத்திர","வால் நட்சத்திர","ஹேலி"]},
    param:{a:["சுற்றுப்பாதை"],e:["மையப்பிறழ்வு"]},kb:["சுற்றுப்பாதை ஆற்றல்","கெப்ளர்","சுற்றுக்காலம்","புவிநிலை","வால்நட்சத்திர","வால் நட்சத்திர","செவ்வாயின் ஆண்டு"],
    sunw:["சூரிய"],earthw:["பூமி","புவி"],enw:["சுற்றுப்பாதை ஆற்றல்"]},
  kn:{law:["ಕೆಪ್ಲರ್","ಪರಿಭ್ರಮಣ ಕಾಲ","ದೀರ್ಘವೃತ್ತ ಕಕ್ಷೆ","ಸಮಾನ ವಿಸ್ತೀರ್ಣ"],
    ex:{mars:["ಮಂಗಳ"],moon:["ಚಂದ್ರ"],geo:["ಭೂಸ್ಥಿರ"],comet:["ಧೂಮಕೇತು","ಹ್ಯಾಲಿ"]},
    param:{a:["ಕಕ್ಷೆ"],e:["ಉತ್ಕೇಂದ್ರತೆ"]},kb:["ಕಕ್ಷೆಯ ಶಕ್ತಿ","ಕಕ್ಷಾ ಶಕ್ತಿ","ಕೆಪ್ಲರ್","ಪರಿಭ್ರಮಣ ಕಾಲ","ಭೂಸ್ಥಿರ","ಧೂಮಕೇತು","ಮಂಗಳನ ವರ್ಷ"],
    sunw:["ಸೂರ್ಯ"],earthw:["ಭೂಮಿ"],enw:["ಕಕ್ಷೆಯ ಶಕ್ತಿ", "ಕಕ್ಷಾ ಶಕ್ತಿ"]}
}
});
})(window.TB);
