// Earthquakes & Seismic Waves (P, S and surface waves, locating the epicentre, magnitude and energy, early warning) — STEM Arcade
// Teacher Board topic. One file = one topic (English only). Run tools/teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='earthquakes', tx=TB.tr(ID);
// Crust speeds: P ≈ 6 km/s, S ≈ 3.5 km/s, so S − P delay ≈ 0.119 s per km (distance ≈ 8.4 km × delay). Focus distance R = √(d² + h²).
// Energy (Gutenberg–Richter): log10 E = 1.5 M + 4.8 (E in joules), so +1 magnitude = ×10 wave amplitude, ×31.6 energy. 1 tonne TNT = 4.184 × 10⁹ J.
// Worldwide per year (USGS "Earthquake Facts & Statistics"): M8+ ≈ 1, M7 ≈ 15, M6 ≈ 134, M5 ≈ 1319, M4 ≈ 13 000, M3 ≈ 130 000, M2 ≈ 1 300 000.
// Early warning: sensors near the epicentre detect the P-wave and send an alert ≈ 5 s after the quake starts (a simple round figure).
const TAU=Math.PI*2, VP=6, VS=3.5, ALERT=5, PERYR=['1 300 000','130 000','13 000','1 319','134','15','1'];
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sci=x=>{ if(!isFinite(x)||x<0) return '—'; const e=Math.floor(Math.log10(x)), m=x/10**e; if(e<4) return fmt(x);
  return fmt(m,1)+' × 10'+String(e).split('').map(ch=>SUP[+ch]).join(''); };
const after=(raw,n)=>{ const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/); return raw.slice(n.at+(m?m[0].length:0)).trim(); };
function ground(c,y,W){ c.fillStyle='#8d6e63'; c.fillRect(0,y,W,540-y); c.fillStyle='#6d4c41'; c.fillRect(0,y,W,6);
  c.fillStyle='rgba(0,0,0,0.12)'; for(let k=1;k<5;k++) c.fillRect(0,y+k*50,W,3); }
function house(c,x,y,s,col,dx){ c.save(); c.translate(x+dx,y); c.fillStyle=col; c.fillRect(-18*s,-30*s,36*s,30*s); c.fillStyle='#b71c1c';
  c.beginPath(); c.moveTo(-23*s,-30*s); c.lineTo(0,-50*s); c.lineTo(23*s,-30*s); c.closePath(); c.fill(); c.fillStyle='#ffe082'; c.fillRect(-8*s,-22*s,8*s,8*s); c.restore(); }
TB.topic({
id:ID, subj:'earth', ord:10, enOnly:true, short:'d ≈ 8.4 × (tS − tP)',
hint:[],
route:[{kw:'eq',s:12}],
formula:'d ≈ 8.4 km × (t<sub>S</sub> − t<sub>P</sub>),   log<sub>10</sub>E = 1.5 M + 4.8',
params:{ d:{l:'p.d',u:'km',min:10,max:1500,step:10}, h:{l:'p.h',u:'km',min:5,max:300,step:5}, M:{l:'p.M',u:'',min:2,max:9.5,step:0.1} },
examples:[
  {id:'waves',set:{d:200,h:10,M:5}},
  {id:'locate',set:{d:400,h:15,M:6}},
  {id:'magnitude',set:{d:60,h:10,M:6.5}},
  {id:'warning',set:{d:100,h:10,M:7}}
],
calc(p){ const d=clamp(+p.d||0,0,5000), h=clamp(+p.h||0,0,700), M=clamp(+p.M||0,0,10), R=Math.hypot(d,h), tp=R/VP, ts=R/VS, E=10**(1.5*M+4.8);
  return {d,h,M,R,tp,ts,lag:ts-tp,E,tnt:E/4.184e9,warn:ts-ALERT,yr:PERYR[clamp(Math.floor(M)-2,0,6)]}; },
vals(p,r,ex){ const v=[[tx('p.d'),fmt(r.d)+' km'],[tx('p.h'),fmt(r.h)+' km'],[tx('v.R'),fmt(r.R)+' km'],[tx('v.tp'),fmt(r.tp,1)+' s'],[tx('v.ts'),fmt(r.ts,1)+' s'],[tx('v.lag'),fmt(r.lag,1)+' s'],
  [tx('p.M'),fmt(r.M,1)],[tx('v.E'),sci(r.E)+' J'],[tx('v.tnt'),sci(r.tnt)+' t'],[tx('v.yr'),r.yr]];
  if(ex.id==='warning') v.push([tx('v.warn'),r.warn>0?fmt(r.warn,1)+' s':tx('c.blind')]); return v; },
simple(p,r,ex){ const d=fmt(r.d), h=fmt(r.h), R=fmt(r.R), tp=fmt(r.tp,1), ts=fmt(r.ts,1), lag=fmt(r.lag,1), M=fmt(r.M,1), id=ex.id, out=[];
  const big=x=>x<1?fmt(x*1000,0)+' kg':x<1e6?fmt(x,0)+' tonnes':x<1e9?fmt(x/1e6,1)+' million tonnes':fmt(x/1e9,1)+' billion tonnes';
  const times=`The waves travel ${R} km from the focus. P-waves go about 6 km/s: ${R} ÷ 6 ≈ ${tp} s. S-waves go about 3.5 km/s: ${R} ÷ 3.5 ≈ ${ts} s.`;
  out.push({waves:`A magnitude ${M} earthquake starts ${h} km underground (the <b>focus</b>), ${d} km from a school's seismometer (a machine that records shaking).`,
    locate:`Station A records an earthquake. It does not know where it was yet; the quake was really ${d} km away and ${h} km deep.`,
    magnitude:`A magnitude ${M} earthquake (magnitude: a number for its size) strikes ${d} km from a town.`,
    warning:`An earthquake starts ${d} km from a school. Sensors near it send an alert about 5 s after it begins.`}[id]);
  out.push({waves:`Rock suddenly slips and sends out waves. Fast <b>P-waves</b> (push–pull) arrive first, slower <b>S-waves</b> (side to side) next, then surface waves that shake most.`,
    locate:`The gap between the P-wave and the S-wave tells the <b>distance</b>: about 8.4 km for every second of gap. One station gives a circle; <b>three circles</b> meet at the epicentre.`,
    magnitude:`Magnitude grows in big jumps: one step up means 10 times bigger waves and about <b>32 times more energy</b>.`,
    warning:`Alerts travel by radio and phone at the speed of light, much faster than the damaging <b>S-waves</b>. So places farther away get a few seconds to take cover.`}[id]);
  if(id==='magnitude'){ out.push(`It releases energy like about <b>${big(r.tnt)} of TNT</b> (an explosive). Worldwide, about ${r.yr.replace(/ /g,',')} quake${r.yr==='1'?'':'s'} in the magnitude ${r.M>=8?'8 or more':fmt(Math.floor(r.M))} range happen${r.yr==='1'?'s':''} each year.`);
    out.push(`Damage depends on more than magnitude: depth (${h} km), distance (${d} km), soil and, above all, how well buildings are built.`); }
  else { out.push(times); out.push(id==='warning'?(r.warn>0?`The S-wave arrives at ${ts} s; the alert came at 5 s. So the school gets ${ts} − 5 ≈ <b>${fmt(r.warn,1)} s</b> of warning: enough to drop, cover and hold on.`:`The S-wave arrives at ${ts} s, before the alert at 5 s. The school is in the <b>blind zone</b>: no warning, so drop, cover and hold on as soon as shaking starts.`)
      :`The gap is ${ts} − ${tp} ≈ <b>${lag} s</b>. Distance ≈ 8.4 × ${lag} ≈ ${fmt(r.lag*8.4,0)} km${id==='locate'?', matching the real distance from the focus':''}.`); }
  if(id==='waves'||id==='magnitude') out.push(`Safety: when shaking starts, drop, cover under a sturdy desk and hold on, away from windows.`);
  out.push(`Try it: ${id==='magnitude'?'raise the magnitude by 1 and watch the energy jump about 32 times':'move the distance slider and watch the S − P delay change'}.`);
  return out; },
talk(p,r,ex){ return [tx('t1',{M:fmt(r.M,1),h:fmt(r.h),d:fmt(r.d),tp:fmt(r.tp,1),ts:fmt(r.ts,1),lag:fmt(r.lag,1),E:sci(r.E),tnt:sci(r.tnt)}),tx('t2.'+ex.id),tx('t3.'+ex.id),
  ex.id==='warning'?tx('t4.warning',{w:r.warn>0?fmt(r.warn,0):'0'}):tx('t4.'+ex.id,{yr:r.yr,M:r.M>=8?'8+':fmt(Math.floor(r.M))})]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, RO=[], amp=clamp((r.M-1.5)/8,0.08,1);
  if(id==='waves'){
    sky(c,W,H,THEME.sky2,THEME.sky); const gy=120; ground(c,gy,640);
    const span=Math.log(1500/10), sx=clamp(170+400*Math.log(Math.max(r.d,10)/10)/span,170,580), fy=gy+clamp(18+r.h*0.55,22,170), fx=60;
    const Tc=r.ts*1.35+2, tt=fin?Tc:(t%7)/7*Tc, kx=(sx-fx)/Math.max(r.R,1);
    c.save(); c.beginPath(); c.rect(0,gy,640,300); c.clip();
    [[VP,THEME.vel],[VS,THEME.force]].forEach(([v,col])=>{ const Rp=tt*v*kx; if(Rp>2){ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.arc(fx,fy,Rp,0,TAU); c.stroke(); } });
    c.restore(); const sw=fx+tt*3*kx; if(sw>fx+20){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let x=Math.max(fx,sw-80);x<=Math.min(sw,640);x+=4) c.lineTo(x,gy-4+6*amp*Math.sin((x-sw)*0.25)); c.stroke(); }
    c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(fx,fy,8,0,TAU); c.fill(); label(c,tx('c.focus'),fx+46,clamp(fy+22,150,410),THEME.ink,12); label(c,tx('c.epi'),fx+20,gy-30,THEME.ink,12);
    c.strokeStyle=THEME.ink; c.setLineDash([4,4]); c.beginPath(); c.moveTo(fx,gy); c.lineTo(fx,fy); c.stroke(); c.setLineDash([]);
    c.fillStyle='#455a64'; c.fillRect(sx-14,gy-26,28,26); c.fillStyle='#90a4ae'; c.fillRect(sx-4,gy-38,8,12); label(c,tx('c.school'),sx,gy-56,THEME.ink,12);
    // particle motion inset
    c.fillStyle=THEME.panel; rr(c,652,140,296,170,12); c.fill(); const ph=fin?0:t*5;
    for(let i=0;i<10;i++){ const x0=680+i*26; c.fillStyle=THEME.vel; c.beginPath(); c.arc(x0+7*Math.sin(ph-i*0.8),190,5,0,TAU); c.fill();
      c.fillStyle=THEME.force; c.beginPath(); c.arc(x0,260+9*Math.sin(ph-i*0.8),5,0,TAU); c.fill(); }
    label(c,tx('c.pmo'),800,160,THEME.vel,12); label(c,tx('c.smo'),800,290,THEME.force,12);
    // seismogram
    c.fillStyle=THEME.panel; rr(c,20,430,920,100,12); c.fill(); const g0=40, gw=880, sy=482, X=s=>g0+s/Tc*gw;
    c.strokeStyle=THEME.ink; c.lineWidth=1.4; c.beginPath(); c.moveTo(g0,sy); const tEnd=Math.min(tt,Tc), tsurf=r.R/3;
    for(let s=0;s<=tEnd;s+=Tc/400){ let a=0; if(s>r.tp) a=5*amp*Math.exp(-(s-r.tp)/(r.lag+1)); if(s>r.ts) a+=26*amp*Math.exp(-(s-r.ts)/(r.lag*0.6+2)); if(s>tsurf) a+=16*amp*Math.exp(-(s-tsurf)/(r.lag*0.8+2));
      c.lineTo(X(s),sy+Math.min(a,40)*Math.sin(s*90/Tc*TAU/4)); } c.stroke();
    c.fillStyle=THEME.vel; c.fillRect(X(r.tp)-1,436,2,88); c.fillStyle=THEME.force; c.fillRect(X(r.ts)-1,436,2,88);
    label(c,'P',X(r.tp),442,THEME.vel,12); label(c,'S',X(r.ts),442,THEME.force,12); label(c,tx('c.surf'),clamp(X(tsurf)+40,80,900),515,THEME.gold,11);
    RO.push(tx('v.tp')+': '+fmt(r.tp,1)+' s',tx('v.ts')+': '+fmt(r.ts,1)+' s',tx('v.lag')+': '+fmt(r.lag,1)+' s');
  } else if(id==='locate'){
    sky(c,W,H,'#4f8fbf','#2f6f9f'); c.fillStyle='#a5c78a'; c.beginPath(); c.ellipse(330,290,300,230,0.2,0,TAU); c.fill();
    const rA=clamp(50+100*Math.log(Math.max(r.d,10)/10)/Math.log(150),50,150), k=rA/Math.max(r.d,1), ex0=330, ey0=280;
    const ST=[['A',200,1],['B',330,0.75],['C',95,1.2]], grow=fin?1:clamp(((t%8)/8)*1.4,0,1);
    ST.forEach(([n,ang,f],i)=>{ const a=ang*Math.PI/180, R=rA*f, x=ex0+R*Math.cos(a), y=ey0+R*Math.sin(a), col=[THEME.vel,THEME.force,THEME.good][i];
      c.strokeStyle=col; c.lineWidth=2.5; c.beginPath(); c.arc(x,y,R*grow,0,TAU); c.stroke();
      c.fillStyle='#37474f'; c.beginPath(); c.moveTo(x,y-12); c.lineTo(x-9,y+6); c.lineTo(x+9,y+6); c.closePath(); c.fill(); label(c,n+': '+fmt(r.d*f)+' km',x,y+22,col,12); });
    const pulse=grow>=1?(fin?1:0.6+0.4*Math.sin(t*6)):0.3; c.fillStyle='rgba(255,235,59,'+pulse+')'; c.beginPath(); c.arc(ex0,ey0,7+5*amp,0,TAU); c.fill(); if(grow>=1||fin) label(c,tx('c.found'),ex0,ey0-24,THEME.gold,12);
    const bars=[10,20,50,100,200,500], bk=bars.find(b=>b*k>=50)||500; c.fillStyle=THEME.ink; c.fillRect(30,510,bk*k,4); label(c,fmt(bk)+' km',30+bk*k/2,495,THEME.ink,11);
    c.fillStyle=THEME.panel; rr(c,652,150,296,170,12); c.fill(); c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='left';
    c.fillText(tx('c.tab'),666,176,270); ST.forEach(([n,,f],i)=>{ const R=Math.hypot(r.d*f,r.h), L=R/VS-R/VP; c.fillStyle=[THEME.vel,THEME.force,THEME.good][i]; c.fillText(n+': '+fmt(L,1)+' s → '+fmt(r.d*f)+' km',666,206+i*28,270); });
    c.fillStyle=THEME.muted; c.fillText(tx('c.three'),666,300,270);
    RO.push(tx('c.stA')+': '+fmt(r.d)+' km',tx('v.lag')+' (A): '+fmt(r.lag,1)+' s',tx('p.h')+': '+fmt(r.h)+' km');
  } else if(id==='magnitude'){
    sky(c,W,H,THEME.sky2,THEME.sky); const gy=300; ground(c,gy,W);
    const tx0=clamp(140+r.d*0.9,180,480), fade=clamp(80/(r.R+40),0.08,1), sh=fin?0:Math.sin(t*28)*16*amp*fade;
    c.fillStyle='#ffeb3b'; const fy=gy+clamp(12+r.h*0.5,16,80); c.beginPath(); c.arc(60,fy,6+8*amp,0,TAU); c.fill(); label(c,tx('c.focus'),80,fy+24,THEME.ink,12);
    const ring=fin?0.5:(t*0.6)%1; c.strokeStyle=THEME.force; c.lineWidth=2; c.globalAlpha=1-ring; c.beginPath(); c.arc(60,fy,ring*220,0,TAU); c.stroke(); c.globalAlpha=1;
    [0,1,2].forEach(k=>house(c,tx0+k*60,gy,1,['#ffcc80','#c5e1a5','#b3e5fc'][k],sh*(k%2?-1:1))); label(c,tx('c.town',{d:fmt(r.d)}),tx0+60,gy-80,THEME.ink,12);
    // energy ladder: one bar per magnitude unit (log scale)
    c.fillStyle=THEME.panel; rr(c,652,140,296,250,12); c.fill(); c.font='800 12px '+CF; c.textAlign='left';
    for(let m=2;m<=9;m++){ const y=372-(m-2)*30, w=(m-1)*30, on=m<=r.M; c.fillStyle=m<=Math.ceil(r.M)?THEME.force:THEME.grid; c.fillRect(700,y-10,w*(m<=Math.floor(r.M)?1:clamp(r.M-m+1,0,1))||1,16);
      c.strokeStyle=THEME.muted; c.lineWidth=1; c.strokeRect(700,y-10,w,16); c.fillStyle=THEME.ink; c.fillText('M'+m,664,y+3); }
    label(c,tx('c.x32'),800,160,THEME.gold,12);
    // seismogram traces: this quake and one unit smaller
    c.fillStyle=THEME.panel; rr(c,20,410,600,118,12); c.fill(); const off=fin?0:t*3;
    [[r.M,THEME.force,445],[r.M-1,THEME.vel,500]].forEach(([m,col,y],i)=>{ const A=clamp(10**(m-r.M)*24,0.3,24); c.strokeStyle=col; c.lineWidth=1.5; c.beginPath();
      for(let x=0;x<=440;x+=3){ const e=Math.exp(-(((x-220)/120)**2)); c.lineTo(160+x,y+A*e*Math.sin(x*0.35+off)); } c.stroke(); label(c,'M '+fmt(m,1),90,y,col,12); });
    RO.push(tx('p.M')+': '+fmt(r.M,1),tx('v.E')+': '+sci(r.E)+' J',tx('v.tnt')+': '+sci(r.tnt)+' t',tx('v.yr')+': '+r.yr);
  } else { // warning
    sky(c,W,H,'#b3e5fc','#e1f5fe'); const gy=250; ground(c,gy,W);
    const Tc=Math.max(r.ts*1.25,ALERT+6), tt=fin?Tc:(t%8)/8*Tc, kx=480/Math.max(r.R,1), sx=560, ex0=sx-480;
        [[VP,THEME.vel],[VS,THEME.force]].forEach(([v,col])=>{ const R=Math.min(tt*v*kx,700); if(R>2){ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.arc(ex0,gy+20,R,-Math.PI/2,0); c.stroke(); } });
    c.fillStyle='#ffeb3b'; c.beginPath(); c.arc(ex0,gy+20,8,0,TAU); c.fill(); label(c,tx('c.epi'),ex0+10,gy-24,THEME.ink,12);
    c.fillStyle='#78909c'; c.fillRect(ex0+30,gy-14,10,14); label(c,tx('c.sensor'),ex0+40,gy+46,THEME.muted,11);
    // school with students: they take cover once the alert arrives
    c.fillStyle='#ffcc80'; c.fillRect(sx-50,gy-90,100,90); c.fillStyle='#e65100'; c.fillRect(sx-56,gy-100,112,12); label(c,tx('c.school'),sx,gy-118,THEME.ink,12);
    const alerted=tt>=ALERT, shaking=tt>=r.ts, dx=shaking&&!fin?Math.sin(t*30)*4:0;
    if(alerted&&r.warn>0){ c.fillStyle='#8d6e63'; c.fillRect(sx-40+dx,gy-34,80,6); c.fillRect(sx-36+dx,gy-28,5,28); c.fillRect(sx+31+dx,gy-28,5,28);
      c.fillStyle='#37474f'; c.beginPath(); c.arc(sx-12+dx,gy-12,8,0,TAU); c.arc(sx+12+dx,gy-12,8,0,TAU); c.fill(); }
    else { person(c,sx-15+dx,gy,0.55,'#37474f'); person(c,sx+18+dx,gy,0.55,'#37474f'); }
    if(alerted){ c.fillStyle=r.warn>0?THEME.good:THEME.force; rr(c,sx-150,gy-150,40,62,8); c.fill(); c.fillStyle='#fff'; c.font='800 26px '+CF; c.textAlign='center'; c.fillText('!',sx-130,gy-110); label(c,r.warn>0?tx('c.alert'):tx('c.blind'),sx-130,gy-170,r.warn>0?THEME.good:THEME.force,12); }
    // timeline
    c.fillStyle=THEME.panel; rr(c,20,400,920,128,12); c.fill(); const g0=50, gw=850, X=s=>g0+clamp(s/Tc,0,1)*gw;
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(g0,470); c.lineTo(g0+gw,470); c.stroke();
    if(r.warn>0){ c.fillStyle='rgba(61,220,151,0.35)'; c.fillRect(X(ALERT),452,X(r.ts)-X(ALERT),36); }
    [[0,'c.t0',THEME.ink,428],[ALERT,'c.ta',THEME.good,510],[r.tp,'c.tpw',THEME.vel,428],[r.ts,'c.tsw',THEME.force,510]].forEach(([s,k,col,ly])=>{ c.fillStyle=col; c.fillRect(X(s)-1.5,450,3,40); label(c,tx(k,{s:fmt(s,1)}),X(s),ly,col,11); });
    c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(tt),470,7,0,TAU); c.fill();
    RO.push(tx('p.d')+': '+fmt(r.d)+' km',tx('v.ts')+': '+fmt(r.ts,1)+' s',tx('v.warn')+': '+(r.warn>0?fmt(r.warn,1)+' s':tx('c.blind')),tx('p.M')+': '+fmt(r.M,1));
  }
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:fmt(r.d),h:fmt(r.h),M:fmt(r.M,1)}),steps:[`R = √(${fmt(r.d)}² + ${fmt(r.h)}²) = ${fmt(r.R)} km`,
    `t(P) = ${fmt(r.R)} ÷ 6 = ${fmt(r.tp,1)} s;  t(S) = ${fmt(r.R)} ÷ 3.5 = ${fmt(r.ts,1)} s`,`${fmt(r.ts,1)} − ${fmt(r.tp,1)} = ${fmt(r.lag,1)} s`,
    `log₁₀E = 1.5 × ${fmt(r.M,1)} + 4.8 = ${fmt(1.5*r.M+4.8,2)} → E ≈ ${sci(r.E)} J`],ans:tx('a1',{lag:fmt(r.lag,1),E:sci(r.E)})};
  const L=pick([5,12,25,40,60]); const q2={q:tx('q2',{L}),steps:[tx('s2a'),`d ≈ 8.4 × ${L} = ${fmt(8.4*L)} km`],ans:'≈ '+fmt(8.4*L)+' km'};
  const m3=pick([5,5.5,6]), dM=pick([1,2,3]), en=[0,'≈ 32','≈ 1000','≈ 32 000'][dM];
  const q3={q:tx('q3',{a:fmt(m3,1),b:fmt(m3+dM,1)}),steps:[tx('s3a',{n:dM,A:fmt(10**dM)}),tx('s3b',{n:dM,e:en})],ans:tx('a3',{A:fmt(10**dM),e:en})};
  const D=pick([42,84,126,168,210]), ts4=D/VS; const q4={q:tx('q4',{D}),steps:[`t(S) = ${D} ÷ 3.5 = ${fmt(ts4,0)} s`,`${fmt(ts4,0)} − ${ALERT} = ${fmt(ts4-ALERT,0)} s`,tx('s4c')],ans:tx('a4',{w:fmt(ts4-ALERT,0)})};
  return [cur,q2,q3,q4];
},
// "300 km away" → distance; "10 km deep" / "depth 70 km" → focus depth; "magnitude 6.5", "M7", "6.5 magnitude" → M; "S−P delay of 20 s" → distance ≈ 8.4 × 20
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const a=after(raw,n), b=raw.slice(0,n.at);
    if(/(magnitude|\bmw|\bm)\s*(of\s*)?[-=]?\s*$/.test(b)||/^magnitude/.test(a)){ setP('M',n.v); n.kind='used'; return; }
    if(/^(km|kilomet)/.test(a)){ if(/^(km|kilomet\w*)\s*(deep|down|below|depth)/.test(a)||/(depth|deep)\s*(of\s*)?$/.test(b)) setP('h',n.v); else setP('d',n.v); n.kind='used'; return; }
    if(/^(s|sec|second)/.test(a)&&/(delay|lag|gap|later|after|s\s*[-−–]\s*p)/.test(raw)){ setP('d',Math.round(8.4*n.v/10)*10,tx('und.lag',{L:fmt(n.v),d:fmt(8.4*n.v)})); n.kind='used'; } }); },
tests:[
  ["en","earthquake seismic waves: p-waves and s-waves reach a school 300 km away","waves",{"d":300}],
  ["en","locate the epicentre by triangulation from three seismic stations, station A 500 km away","locate",{"d":500}],
  ["en","how much energy does a magnitude 7.5 earthquake release? town 40 km away, 10 km deep","magnitude",{"M":7.5,"d":40,"h":10}],
  ["en","earthquake early warning: seconds of warning for a school 150 km from the epicentre","warning",{"d":150}],
  ["en","now double the quake distance","warning",{"d":300}],
  ["en","an M6 earthquake 70 km deep, s-p delay of 20 s on the seismogram","waves",{"M":6,"h":70,"d":170}]
],
i18n:{
 en:{
  "name":"Earthquakes & Seismic Waves: P, S, Magnitude & Locating the Epicentre",
  "fsub":"d = distance to the epicentre, t<sub>S</sub> − t<sub>P</sub> = delay between the S- and P-waves (P ≈ 6 km/s, S ≈ 3.5 km/s in the crust); M = moment magnitude, E = energy released in joules",
  "idea":"An earthquake is rock suddenly slipping along a fault. The slip starts at the focus (hypocentre) underground; the point on the surface above it is the epicentre. Seismic waves spread out: fast P-waves (push–pull) arrive first, slower S-waves (side-to-side) next, then the surface waves that do most damage. The S − P delay gives the distance, three stations give the location, and the magnitude says how much energy was released: each step up is about 32 times more energy.",
  "p.d":"distance to epicentre","p.h":"focus depth","p.M":"magnitude",
  "ex.waves":"〰️ P, S & surface waves at a school seismometer","ex.locate":"🗺️ Locating the epicentre (3 stations)","ex.magnitude":"🏘️ Magnitude & energy in a town","ex.warning":"🏫 Early warning: seconds that save lives",
  "v.R":"distance from the focus","v.tp":"P-wave arrives after","v.ts":"S-wave arrives after","v.lag":"S − P delay","v.E":"energy released","v.tnt":"same energy as TNT","v.yr":"quakes this size per year (world)","v.warn":"warning before strong shaking",
  "t1":"A magnitude {M} quake, {h} km deep and {d} km away: P-waves arrive after {tp} s and S-waves after {ts} s, {lag} s later. It releases about {E} J, like {tnt} tonnes of TNT.",
  "t2.waves":"Why two arrivals: P-waves squeeze and stretch the rock in the direction they travel and move fastest, through solids, liquids and gas. S-waves shake the rock sideways, are slower and cannot cross liquids. Surface waves (Love and Rayleigh) come last and shake the ground the most.",
  "t3.waves":"Ask: a seismometer records the P-wave 10 s before the S-wave. Was the quake nearer or farther than one with a 30 s gap? Why does the gap grow with distance?",
  "t4.waves":"In a typical year the world has about {yr} earthquakes in the magnitude {M} range (USGS). Most are under the oceans or too far from people to be felt strongly. See Plate Tectonics for why they cluster along plate edges.",
  "t2.locate":"One station gives only a distance: the quake is somewhere on a circle around it. A second circle cuts the first in two points; a third circle picks the single point where all three meet. That point is the epicentre (triangulation).",
  "t3.locate":"Ask: why can't two stations alone find the epicentre? What would you need to also find the depth of the focus?",
  "t4.locate":"Thousands of seismometers around the world share data in real time, so agencies such as the USGS and India's National Center for Seismology can locate a large quake within minutes.",
  "t2.magnitude":"Magnitude is a logarithmic scale: one step up means about 10 times larger waves on the seismogram and about 32 times more energy. Two steps up is 1000 times more energy. Intensity is different: it describes the shaking at one place, which weakens with distance and depth.",
  "t3.magnitude":"Ask: a magnitude 8 quake is 'only 2 more' than a magnitude 6. How many magnitude 6 quakes would release the same energy? (About 1000.)",
  "t4.magnitude":"About {yr} quakes in the magnitude {M} range happen each year worldwide (USGS). Damage depends on more than magnitude: depth, distance, soil and, above all, how well buildings are built.",
  "t2.warning":"How early warning works: sensors near the epicentre catch the fast P-wave, computers estimate the quake, and an alert goes out by radio and phone about 5 s after it starts. Signals travel at the speed of light, so they beat the slower S-waves and surface waves.",
  "t3.warning":"Ask: why do places very close to the epicentre get little or no warning (the blind zone)? Why do places farther away get more?",
  "t4.warning":"Here the school gets about {w} s of warning. When an alert sounds or shaking starts: Drop, Cover and Hold On under a sturdy desk, away from windows; stay inside until the shaking stops. Japan, Mexico and the US West Coast run public alert systems.",
  "q1":"On the board: a magnitude {M} earthquake, {h} km deep, {d} km from a station. How long after the P-wave does the S-wave arrive, and how much energy is released?",
  "a1":"S − P delay = {lag} s; E ≈ {E} J",
  "q2":"A seismogram shows the S-wave arriving {L} s after the P-wave. About how far away was the earthquake?",
  "s2a":"distance ≈ 8.4 km × delay (P ≈ 6 km/s, S ≈ 3.5 km/s)",
  "q3":"Compare a magnitude {a} and a magnitude {b} earthquake. How many times bigger are the waves, and how many times more energy is released?",
  "s3a":"waves: 10 per step, so 10^{n} = {A}","s3b":"energy: about 31.6 per step, so 31.6^{n} {e}","a3":"waves × {A}; energy {e} times",
  "q4":"An alert goes out 5 s after an earthquake starts. A school is {D} km away. How many seconds of warning does it get before the S-wave arrives?",
  "s4c":"use them to Drop, Cover and Hold On","a4":"about {w} s",
  "und.lag":"S − P delay {L} s → distance ≈ {d} km",
  "c.focus":"focus","c.epi":"epicentre","c.school":"school","c.pmo":"P: push–pull","c.smo":"S: side to side","c.surf":"surface waves",
  "c.found":"epicentre","c.tab":"S − P delay → distance","c.three":"three circles meet at one point","c.stA":"station A",
  "c.x32":"each step ≈ ×32 energy","c.town":"town {d} km away",
  "c.sensor":"sensor","c.alert":"alert: take cover","c.blind":"too close: no warning","c.t0":"quake 0 s","c.ta":"alert {s} s","c.tpw":"P {s} s","c.tsw":"S {s} s"
 }
},
kw:{
  en:{law:["earthquake","earthquakes","seismic wave","seismic waves","p-wave","s-wave","p wave","s wave","surface wave","seismogram","seismometer","triangulat","moment magnitude","aftershock","hypocentre","hypocenter"],
    ex:{waves:["p-wave","s-wave","p wave","s wave","p-waves","surface wave","love wave","rayleigh","seismometer","seismogram"],locate:["triangulat","three stations","three seismic stations","locate the epicent","find the epicent","locating"],
      magnitude:["earthquake energy","energy released","magnitude","how strong","tnt","logarithmic scale"],warning:["early warning","seconds of warning","warning time","shakealert","blind zone"]},
    param:{d:["distance","quake"],h:["depth"]},
    eq:["earthquake","p-wave","s-wave","p wave","s wave","surface wave","seismogram","seismometer","triangulat","moment magnitude","shakealert","earthquake early warning","quake distance"]}
}
});
})(window.TB);
