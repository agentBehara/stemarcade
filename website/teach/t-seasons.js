// Seasons & Solar Angle (insolation, day length) — STEM Arcade Teacher Board topic (Earth & Space, English only). One file = one topic:
// scene, numbers, talk points, problems and prompt parsing. Goes deeper than "Earth, Moon & Sun" (skies). Brief: tools/briefs/EARTH_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='seasons', tx=TB.tr(ID);
// Sun's declination δ = asin(sin ε × sin λ), λ = 360° × (day − 80) ÷ 365 (day 80 ≈ 21 March), ε = axial tilt (23.44° today).
// Noon Sun height h = 90° − |φ − δ|. Sunrise hour angle: cos H₀ = −tan φ × tan δ; day length = 2 H₀ ÷ 15° per hour.
// Daily mean sunlight at the top of the atmosphere Q = (S₀ ÷ π) × E₀ × (H₀ sin φ sin δ + cos φ cos δ sin H₀), S₀ = 1361 W/m²,
// E₀ = 1 + 0.033 cos(360° × (day − 3) ÷ 365) (Earth is closest to the Sun about 3 January: 147.1 million km; farthest about 4 July: 152.1).
// Clear-sky noon sunlight on the ground: beam = 1361 × 0.7^(AM^0.678) (Meinel), AM = air mass ≈ 1 ÷ sin h; on flat ground × sin h.
const TAU=Math.PI*2, D2R=Math.PI/180, S0=1361, MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], ML=[31,28,31,30,31,30,31,31,30,31,30,31];
const date=d=>{ d=Math.round(d); let m=0; while(m<11&&d>ML[m]){ d-=ML[m]; m++; } return d+' '+MON[m]; };
function sun(lat,day,eps){ const p=lat*D2R, dl=Math.asin(Math.sin(eps*D2R)*Math.sin(TAU*(day-80)/365)), ch=clamp(-Math.tan(p)*Math.tan(dl),-1,1), H0=Math.acos(ch);
  const E0=1+0.033*Math.cos(TAU*(day-3)/365), Q=S0/Math.PI*E0*(H0*Math.sin(p)*Math.sin(dl)+Math.cos(p)*Math.cos(dl)*Math.sin(H0));
  const h=90-Math.abs(lat-dl/D2R); return {dec:dl/D2R,h,H0,len:2*H0/D2R/15,Q:Math.max(0,Q),E0}; }
TB.topic({
id:ID, subj:'earth', ord:33, enOnly:true, short:'h = 90° − |φ − δ| · I = S sin h',
hint:['angle'],
route:[{re:'insolation|solar angle|sun angle|angle of (the )?sun|angle of sunlight|sunlight angle|beam spread|spread(s|ing)? (out )?(the )?(sun)?light|solar energy (reaching|per)|day length (through|over|across|during) the year|hours of daylight|daylight hours|polar night|no tilt|tilt of|(earth|axis) (is |were |was )?tilted|axial tilt of|perihelion|aphelion|closer to the sun|distance from the sun|solar panel tilt|noon sun height',s:20}],
formula:'h = 90° − |φ − δ|,  I = S × sin h',
params:{ lat:{l:'p.lat',u:'°',min:-90,max:90,step:0.5,kind:'angle'}, day:{l:'p.day',u:'',min:1,max:365,step:1}, tilt:{l:'p.tilt',u:'°',min:0,max:45,step:0.1,kind:'angle'} },
examples:[
  {id:'beam',set:{lat:40,day:172,tilt:23.4}},
  {id:'daylength',set:{lat:61,day:172,tilt:23.4}},
  {id:'orbit',set:{lat:28,day:355,tilt:23.4}},
  {id:'energy',set:{lat:13,day:80,tilt:23.4}}
],
calc(p){ const lat=clamp(+p.lat||0,-90,90), day=clamp(Math.round(+p.day||1),1,365), eps=clamp(+p.tilt||0,0,90), s=sun(lat,day,eps);
  const hp=Math.max(0,s.h), sn=Math.sin(hp*D2R), AM=hp>0?1/(sn+0.50572*Math.pow(hp+6.07995,-1.6364)):Infinity;
  const beam=hp>0?S0*s.E0*Math.pow(0.7,Math.pow(AM,0.678)):0, ground=beam*sn, spread=sn>0.01?1/sn:Infinity, shadow=hp>0.5?1/Math.tan(hp*D2R):Infinity;
  return {lat,day,eps,dec:s.dec,h:s.h,hp,len:s.len,Q:s.Q,E0:s.E0,top:S0*s.E0*sn,ground,spread,shadow,AM}; },
vals(p,r,ex){ return [[tx('p.lat'),fmt(Math.abs(r.lat),1)+'° '+(r.lat>=0?'N':'S')],[tx('p.day'),fmt(r.day,0)+' ('+date(r.day)+')'],[tx('p.tilt'),fmt(r.eps,1)+'°'],
  [tx('v.dec'),fmt(r.dec,1)+'°'],[tx('v.h'),r.h>0?fmt(r.h,1)+'°':tx('v.below')],[tx('v.len'),fmt(r.len,1)+' h'],[tx('v.spread'),r.hp>0.6?fmt(r.spread,2)+' m²':'—'],
  [tx('v.ground'),fmt(r.ground,0)+' W/m²'],[tx('v.Q'),fmt(r.Q,0)+' W/m²'],[tx('v.shadow'),r.shadow<1e3?fmt(r.shadow,2)+' m':'—']]; },
simple(p,r,ex){ const L=fmt(Math.abs(r.lat),1)+'° '+(r.lat>=0?'N':'S'), d=date(r.day), dec=Math.abs(r.dec)<0.05?'0° (the equator)':fmt(Math.abs(r.dec),1)+'° '+(r.dec>0?'N':'S'), h=fmt(r.h,1), gap=fmt(Math.abs(r.lat-r.dec),1), len=fmt(r.len,1), id=ex.id, out=[];
  out.push(`It is ${d} (day ${fmt(r.day,0)} of the year) at latitude ${L} (how far north or south of the equator). Earth's axis is tilted ${fmt(r.eps,1)}°.`);
  out.push({beam:`Shine a torch straight down: a small bright spot. Tilt it: the same light spreads into a bigger, <b>dimmer</b> patch. A low Sun does the same to sunlight.`,
    daylength:`Because Earth is <b>tilted</b>, the half leaning toward the Sun gets long days and the other half short days. Far from the equator the swing is biggest.`,
    orbit:`Seasons come from Earth's <b>tilt</b>, not its distance from the Sun. In June the north half leans toward the Sun; in December the south half does.`,
    energy:`How much sunlight a place gets depends on how <b>high</b> the Sun climbs and how <b>long</b> it stays up.`}[id]);
  out.push(r.eps<0.05?`With no tilt, the noon Sun is always overhead at the equator, so there are <b>no seasons</b>. Here the noon Sun is 90 − ${gap} = <b>${h}°</b> high.`
    :`Today the noon Sun is overhead at latitude ${dec}. You are ${gap}° from there, so the noon Sun is ${r.h>0?`90 − ${gap} = <b>${h}°</b> high`:`below the horizon: it <b>never rises</b> today (polar night)`}.`);
  out.push(r.h<=0?`With no sunrise, day length is 0 h and the ground gets no sunlight: deep winter.`
    :id==='beam'?`A 1 m² beam spreads over <b>${fmt(r.spread,2)} m²</b> of ground, giving about ${fmt(r.ground,0)} W/m² (watts on each square metre) at noon on a clear day.`
    :id==='orbit'?`Daylight lasts ${len} h. Earth's distance changes sunlight by only ${fmt(Math.abs(r.E0-1)*100,1)} % today, far too little to make seasons.`
    :id==='energy'?`Daylight lasts ${len} h, so the 24-hour average sunlight above the air is about <b>${fmt(r.Q,0)} W/m²</b> (watts on each square metre).`
    :r.len>=23.95?`The Sun <b>never sets</b>: 24 hours of daylight (midnight Sun).`:`Daylight lasts <b>${len} hours</b>; night lasts 24 − ${len} = ${fmt(24-r.len,1)} hours.`);
  out.push(`Try it: ${id==='beam'?'move the day slider to December and watch the beam spread out':id==='orbit'?'set the tilt slider to 0 and watch the seasons disappear':'move the latitude slider toward a pole and watch the day length change'}.`);
  return out; },
talk(p,r,ex){ const L=fmt(Math.abs(r.lat),1)+'° '+(r.lat>=0?'N':'S');
  return [tx(r.h>0?'t1':'t1.dark',{L,d:date(r.day),dec:fmt(r.dec,1),h:fmt(r.h,1),s:fmt(r.spread,2),g:fmt(r.ground,0),len:fmt(r.len,1),Q:fmt(r.Q,0)}),
    tx('t2.'+ex.id,{e:fmt(r.eps,1),pct:fmt((r.E0-1)*100,1)}),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t;
  sky(c,W,H,id==='orbit'?'#050a24':'#6fb2e6',id==='orbit'?'#0d1640':'#e3f3fd');
  const RO=[tx('c.noon')+': '+(r.h>0?fmt(r.h,1)+'°':tx('v.below')),tx('c.len')+': '+fmt(r.len,1)+' h',tx('c.ground')+': '+fmt(r.ground,0)+' W/m²'];
  if(id==='beam'){
    // a 1 m-wide beam of sunlight at angle h spreads over 1/sin h metres of flat ground; dots = energy per square metre
    const gy=420, cx=300, sc=110, hR=Math.max(r.hp,0.5)*D2R, foot=Math.min(1/Math.sin(hR),6)*sc, dx=Math.cos(hR), dy=-Math.sin(hR);
    c.fillStyle='#7cb342'; c.fillRect(0,gy,W,H-gy);
    if(r.h>0){
      const a=[cx-foot/2,gy], b=[cx+foot/2,gy], L=520; c.fillStyle='rgba(255,213,79,0.35)'; c.beginPath(); c.moveTo(...a); c.lineTo(b[0],b[1]); c.lineTo(b[0]+dx*L,b[1]+dy*L); c.lineTo(a[0]+dx*L,a[1]+dy*L); c.closePath(); c.fill();
      for(let k=0;k<9;k++){ const f=fin?0.5:((T*0.6+k/9)%1), s=(k+0.5)/9, sx=a[0]+(b[0]-a[0])*s, d=L*(1-f); c.fillStyle='#ffb300'; c.beginPath(); c.arc(sx+dx*d,gy+dy*d,5,0,TAU); c.fill(); }
      c.strokeStyle=THEME.force; c.lineWidth=5; c.beginPath(); c.moveTo(a[0],gy+6); c.lineTo(b[0],gy+6); c.stroke();
      label(c,fmt(r.spread,2)+' m',cx,gy+34,THEME.force,15); label(c,tx('c.beam1'),clamp(cx+dx*300,80,560),clamp(gy+dy*300-30,40,400),THEME.gold,13);
      c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(cx+foot/2,gy,46,Math.PI,Math.PI+hR,false); c.stroke(); label(c,'h = '+fmt(r.h,1)+'°',cx+foot/2-70,gy-24,THEME.ink,14);
    } else label(c,tx('c.night'),300,250,THEME.ink,16);
    // stick and its noon shadow
    const sx0=860; c.strokeStyle='#5d4037'; c.lineWidth=6; c.beginPath(); c.moveTo(sx0,gy); c.lineTo(sx0,gy-70); c.stroke();
    if(r.h>0.5){ const sl=Math.min(r.shadow,4)*70; c.fillStyle='rgba(0,0,0,0.35)'; c.fillRect(sx0,gy-3,-Math.min(sl,210)*(fin?1:clamp((T%5)/2,0.2,1)),6); }
    label(c,tx('c.stick'),sx0,gy+30,THEME.ink,12);
    // energy per square metre: dots
    c.fillStyle=THEME.panel; rr(c,710,126,230,110,10); c.fill(); const nd=Math.round(clamp(r.ground/1000,0,1.1)*30);
    for(let k=0;k<nd;k++){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(744+(k%10)*18,150+Math.floor(k/10)*20,5,0,TAU); c.fill(); }
    c.font='800 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='center'; c.fillText(tx('c.perm2',{g:fmt(r.ground,0)}),825,222,210);
  } else if(id==='daylength'){
    const gx=70, gw=560, gy=50, gh=270, X=d=>gx+(d-1)/364*gw, Y=v=>gy+gh-v/24*gh;
    c.fillStyle=THEME.panel; rr(c,gx-50,gy-30,gw+80,gh+190,12); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
    c.font='700 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='right'; c.textBaseline='middle'; [0,6,12,18,24].forEach(v=>c.fillText(v+' h',gx-6,Y(v)));
    c.textAlign='center'; [1,80,172,266,355].forEach(d=>c.fillText(date(d),X(d),gy+gh+14));
    c.setLineDash([5,5]); c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(gx,Y(12)); c.lineTo(gx+gw,Y(12)); c.stroke(); c.setLineDash([]);
    const prog=fin?1:clamp((T%7)/4,0.05,1);
    [[0,THEME.good],[r.lat,THEME.gold]].forEach(([la,col],j)=>{ c.strokeStyle=col; c.lineWidth=j?4:2; c.beginPath(); for(let i=0;i<=120*(j?prog:1);i++){ const d=1+364*i/120, v=sun(la,d,r.eps).len; i?c.lineTo(X(d),Y(v)):c.moveTo(X(d),Y(v)); } c.stroke(); });
    label(c,tx('c.equator'),gx+60,Y(12)-14,THEME.good,12);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.day),Y(r.len),7,0,TAU); c.fill(); label(c,fmt(r.len,1)+' h',clamp(X(r.day),110,600),clamp(Y(r.len)-22,40,300),THEME.force,14);
    // a 24-hour strip: night, day, and the Sun crossing the daylight part
    const by=380, bw=560; c.fillStyle='#1a2350'; c.fillRect(gx,by,bw,26); const d0=(12-r.len/2)/24*bw, d1=r.len/24*bw; c.fillStyle='#ffe082'; c.fillRect(gx+d0,by,d1,26);
    if(r.len>0.05){ const f=fin?0.5:((T*0.2)%1); c.fillStyle='#ff8f00'; c.beginPath(); c.arc(gx+d0+d1*f,by+13,9,0,TAU); c.fill(); }
    c.font='700 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='center'; ['0:00','6:00','12:00','18:00','24:00'].forEach((s,i)=>c.fillText(s,gx+i*bw/4,by+40));
  } else if(id==='orbit'){
    // top view of the orbit (shape slightly exaggerated); Earth's axis keeps pointing the same way all year
    const cx=330, cy=270, A=250, B=170, pos=d=>{ const a=TAU*(d-3)/365+Math.PI; return [cx+0.08*A+A*Math.cos(a),cy+B*Math.sin(a)]; };
    for(let i=0;i<60;i++){ c.fillStyle='rgba(255,255,255,'+(0.2+((i*7)%5)/10)+')'; c.fillRect((i*97)%W,(i*53)%H,2,2); }
    c.strokeStyle='rgba(255,255,255,0.35)'; c.lineWidth=1.5; c.beginPath(); c.ellipse(cx+0.08*A,cy,A,B,0,0,TAU); c.stroke();
    c.fillStyle='#ffca28'; c.beginPath(); c.arc(cx,cy,30,0,TAU); c.fill(); label(c,tx('c.sun'),cx,cy+46,'#ffca28',12);
    [[3,'c.peri'],[185,'c.aph']].forEach(([d,k])=>{ const [x,y]=pos(d); label(c,tx(k),clamp(x,90,560),y+(d<100?-36:36),THEME.muted,11); });
    const earth=(x,y,R,main)=>{ c.fillStyle='#1e88e5'; c.beginPath(); c.arc(x,y,R,0,TAU); c.fill();
      const ang=Math.atan2(cy-y,cx-x); c.fillStyle='rgba(0,0,30,0.55)'; c.beginPath(); c.arc(x,y,R,ang+Math.PI/2,ang+3*Math.PI/2); c.fill(); // night side
      const ax=r.eps*D2R; c.strokeStyle=main?THEME.gold:'rgba(255,255,255,0.6)'; c.lineWidth=main?3:1.5; c.beginPath(); c.moveTo(x-Math.sin(ax)*R*1.6,y-Math.cos(ax)*R*1.6); c.lineTo(x+Math.sin(ax)*R*1.6,y+Math.cos(ax)*R*1.6); c.stroke(); };
    // the axis is drawn leaning to the right (toward the June side of the orbit)
    const ghost=fin?r.day:((r.day+T*30)%365); const [gx2,gy2]=pos(ghost); earth(gx2,gy2,10,false);
    const [ex2,ey2]=pos(r.day); earth(ex2,ey2,18,true); label(c,date(r.day),clamp(ex2,60,600),ey2-34,THEME.gold,13);
    // side view of Earth on the chosen day: the axis leans toward the Sun by δ; the red line is the latitude
    const sx=790, sy=360, R=70, lean=r.dec*D2R; c.fillStyle=THEME.panel; rr(c,660,240,280,240,12); c.fill();
    c.fillStyle='#1e88e5'; c.beginPath(); c.arc(sx,sy,R,0,TAU); c.fill(); c.fillStyle='rgba(0,0,30,0.55)'; c.beginPath(); c.arc(sx,sy,R,-Math.PI/2,Math.PI/2); c.fill();
    c.save(); c.translate(sx,sy); c.rotate(-lean); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(0,-R-18); c.lineTo(0,R+18); c.stroke();
    const ly=-Math.sin(r.lat*D2R)*R; c.strokeStyle=THEME.force; c.lineWidth=2; c.beginPath(); c.moveTo(-Math.cos(r.lat*D2R)*R,ly); c.lineTo(Math.cos(r.lat*D2R)*R,ly); c.stroke(); c.restore();
    for(let k=0;k<4;k++){ const f=fin?0.5:((T*0.8+k/4)%1); arrow(c,680+f*20,300+k*40,700+f*20,300+k*40,'#ffca28',null,3); }
    c.font='800 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='center'; c.fillText(tx('c.side',{e:fmt(r.eps,1)}),800,262,260);
    label(c,'δ = '+fmt(r.dec,1)+'°',800,455,THEME.gold,13);
  } else { // energy: daily mean sunlight at the top of the atmosphere against latitude, for the chosen day
    const gx=80, gw=520, gy=50, gh=330, X=la=>gx+(la+90)/180*gw, Y=v=>gy+gh-v/600*gh;
    c.fillStyle=THEME.panel; rr(c,gx-56,gy-30,gw+86,gh+84,12); c.fill();
    c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx,gy+gh); c.lineTo(gx+gw,gy+gh); c.stroke();
    c.font='700 12px '+CF; c.fillStyle=THEME.ink; c.textAlign='right'; c.textBaseline='middle'; [0,200,400,600].forEach(v=>c.fillText(v,gx-6,Y(v)));
    c.textAlign='center'; [-90,-60,-30,0,30,60,90].forEach(la=>c.fillText(Math.abs(la)+'°'+(la>0?'N':la<0?'S':''),X(la),gy+gh+14)); c.fillText(tx('c.lat'),gx+gw/2,gy+gh+32,300);
    c.save(); c.translate(gx-44,gy+gh/2); c.rotate(-Math.PI/2); c.fillText('W/m²',0,0); c.restore();
    const prog=fin?1:clamp((T%7)/4,0.05,1); c.fillStyle='rgba(255,193,7,0.35)'; c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(X(-90),Y(0));
    for(let i=0;i<=90*prog;i++){ const la=-90+180*i/90; c.lineTo(X(la),Y(sun(la,r.day,r.eps).Q)); } c.lineTo(X(-90+180*prog),Y(0)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.lat),Y(r.Q),7,0,TAU); c.fill(); label(c,fmt(r.Q,0)+' W/m²',clamp(X(r.lat),110,560),clamp(Y(r.Q)-24,40,360),THEME.force,14);
    // solar panel tilted toward the equator at about the latitude
    const px=780, py=440, pa=Math.abs(r.lat)*D2R; c.fillStyle='#7cb342'; c.fillRect(640,py,320,100); c.save(); c.translate(px,py-30); c.rotate(r.lat>=0?-pa:pa); c.fillStyle='#1a3e78'; c.fillRect(-60,-6,120,12); c.restore(); c.fillStyle='#90a4ae'; c.fillRect(px-3,py-30,6,30);
    for(let k=0;k<5;k++){ const f=fin?0.6:((T*0.7+k/5)%1), hR=Math.max(r.hp,5)*D2R, d=(1-f)*200; c.fillStyle='#ffb300'; c.beginPath(); c.arc(px-60+k*30+Math.cos(hR)*d*(r.lat>=r.dec?-1:1),py-30-Math.sin(hR)*d,5,0,TAU); c.fill(); }
    label(c,tx('c.panel',{a:fmt(Math.abs(r.lat),0)}),px,py+40,THEME.ink,12);
  }
  readout(c,RO,660,12);
},
problems(p,r,ex){
  const L=fmt(Math.abs(r.lat),1)+'° '+(r.lat>=0?'N':'S');
  const cur={from:true,q:tx('q1',{L,d:date(r.day),e:fmt(r.eps,1)}),steps:[tx('s1a',{dec:fmt(r.dec,1)}),`h = 90° − |${fmt(r.lat,1)}° − (${fmt(r.dec,1)}°)| = ${fmt(r.h,1)}°`,
    r.h>0?`${tx('c.spread')} = 1 ÷ sin ${fmt(r.h,1)}° = ${fmt(r.spread,2)} m²;  ${tx('c.len')} = ${fmt(r.len,1)} h`:tx('v.below')],ans:r.h>0?`h = ${fmt(r.h,1)}°, ${fmt(r.spread,2)} m², ${fmt(r.len,1)} h`:tx('v.below')};
  const la=pick([10,20,30,40,50]), sol=pick([['c.eq',0],['c.june',23.4],['c.dec',-23.4]]), h2=90-Math.abs(la-sol[1]);
  const q2={q:tx('q2',{la,when:tx(sol[0])}),steps:[tx('s2a',{dec:sol[1]}),`h = 90° − |${la}° − (${sol[1]}°)| = ${fmt(h2,1)}°`],ans:fmt(h2,1)+'°'};
  const h3=pick([30,45,60,90]), I3=1000*Math.sin(h3*D2R);
  const q3={q:tx('q3',{h:h3}),steps:[tx('s3a'),`I = 1000 × sin ${h3}° = ${fmt(I3,0)} W/m²`,tx('s3c',{s:fmt(1/Math.sin(h3*D2R),2)})],ans:fmt(I3,0)+' W/m²'};
  const h4=pick([20,30,45,60,70]), sh=1/Math.tan(h4*D2R), st=pick([1,2]);
  const q4={q:tx('q4',{h:h4,s:st}),steps:['shadow = height ÷ tan h',`= ${st} ÷ tan ${h4}° = ${fmt(st*sh,2)} m`],ans:fmt(st*sh,2)+' m'};
  return [cur,q2,q3,q4];
},
// "latitude 40°", "40° n" / "35° s" (south is negative), "tilt 0°", "day 172", "21 june" / "december 21"
parse(q,nums,setP,x){ const used=[];
  const ns=q.match(/(\d+(?:\.\d+)?)\s*°?\s*(n|s|north|south)\b(?!\w)/), lt=q.match(/latitude\D{0,6}?(-?\d+(?:\.\d+)?)\s*°?\s*(n|s|north|south)?\b/);
  if(lt){ const v=+lt[1]*(lt[2]&&lt[2][0]==='s'?-1:1); setP('lat',v); used.push(Math.abs(+lt[1])); } else if(ns){ const v=+ns[1]*(ns[2][0]==='s'?-1:1); setP('lat',v); used.push(+ns[1]); }
  const ti=q.match(/tilt\w*\D{0,14}?(\d+(?:\.\d+)?)\s*°/)||q.match(/(\d+(?:\.\d+)?)\s*°\s*(axial )?tilt/); if(ti){ setP('tilt',+ti[1]); used.push(+ti[1]); } else if(/no tilt|not tilted|without (a |any )?tilt/.test(q)) setP('tilt',0);
  const dy=q.match(/day\s*(\d{1,3})\b/); let day=dy?+dy[1]:null; if(dy) used.push(day);
  if(day==null){ const MN=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
    const m1=q.match(/(\d{1,2})\s*(?:st|nd|rd|th)?\s+(?:of\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/), m2=q.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{1,2})\b/);
    const mm=m1?[MN.indexOf(m1[2]),+m1[1]]:m2?[MN.indexOf(m2[1]),+m2[2]]:null;
    if(mm&&mm[1]>=1&&mm[1]<=31){ day=ML.slice(0,mm[0]).reduce((a,b)=>a+b,0)+mm[1]; used.push(mm[1]); } }
  if(day!=null) setP('day',day,tx('p.day')+' = '+day+' ('+date(clamp(day,1,365))+')');
  nums.forEach(n=>{ if(used.includes(Math.abs(n.v))) n.kind='used'; }); },
tests:[
  ["en","sun angle and beam spreading at latitude 40° n on 21 june","beam",{"lat":40,"day":172}],
  ["en","hours of daylight through the year at 61° n (Alaska), day 355","daylength",{"lat":61,"day":355}],
  ["en","tilt, not distance: what if Earth's axis had a tilt of 0°? latitude 28° on 21 december","orbit",{"tilt":0,"lat":28,"day":355}],
  ["en","insolation: how much solar energy reaches 13° n on day 80, in W/m²","energy",{"lat":13,"day":80}],
  ["en","now halve the tilt","energy",{"tilt":11.7}],
  ["en","sun angle at noon in Sydney, 34° s, on 21 december","beam",{"lat":-34,"day":355}]
],
i18n:{
 en:{
  "name":"Seasons & Solar Angle: Insolation and Day Length",
  "fsub":"h = Sun's height above the horizon at noon, φ = latitude (north +, south −), δ = latitude where the noon Sun is overhead (declination, from +tilt in June to −tilt in December), I = sunlight on each square metre of flat ground, S = sunlight on a square metre facing the Sun",
  "idea":"Seasons come from Earth's tilted axis, not its distance from the Sun. When your hemisphere leans toward the Sun, the noon Sun is higher, so each square metre of ground gets a more concentrated beam, and the days are longer. Both together give far more energy in summer. Near the poles day length swings from 24 hours of light to 24 hours of darkness.",
  "p.lat":"latitude φ","p.day":"day of the year","p.tilt":"axial tilt ε",
  "ex.beam":"🔦 Sun angle & beam spreading","ex.daylength":"🕰️ Day length through the year","ex.orbit":"🌍 Tilt, not distance: Earth's orbit","ex.energy":"☀️ Solar energy by latitude",
  "v.dec":"Sun overhead at latitude δ","v.h":"noon Sun height h","v.below":"Sun stays below the horizon","v.len":"day length","v.spread":"1 m² of beam covers","v.ground":"clear-sky noon sunlight on flat ground","v.Q":"24-hour average sunlight (top of atmosphere)","v.shadow":"noon shadow of a 1 m stick",
  "t1":"At {L} on {d} the Sun is overhead at {dec}°, so the noon Sun stands {h}° high. A 1 m² beam spreads over {s} m² of ground, giving about {g} W/m² at noon on a clear day; daylight lasts {len} h, for a 24-hour average of {Q} W/m² above the air.",
  "t1.dark":"At {L} on {d} the Sun is overhead at {dec}°, too far away: it never rises (polar night). Day length is {len} h and the 24-hour average sunlight is {Q} W/m².",
  "t2.beam":"Why angle matters: shine a torch straight down and it makes a small bright spot; tilt it and the same light spreads into a bigger, dimmer patch. A low Sun also shines through more air, which scatters and absorbs more of the light.",
  "t3.beam":"Ask: why are noon shadows short in summer and long in winter? Measure a stick's shadow at noon once a month and plot it.",
  "t4.beam":"Near the Tropics the noon Sun can be straight overhead (zero shadow): in Hyderabad (17° N) this happens around 9 May and 4 August. Outside the Tropics, like New York (41° N), it never does.",
  "t2.daylength":"Why days change length: with a {e}° tilt, the circle of light on Earth reaches past the pole in June and falls short of it in December. At the equator days stay close to 12 h all year; the farther from the equator, the bigger the swing.",
  "t3.daylength":"Ask: on which two days does everyone on Earth get about 12 hours of daylight? (The equinoxes, about 20 March and 23 September.)",
  "t4.daylength":"Above the Arctic Circle (66.6° N) the Sun stays up for a whole day around 21 June and stays down around 21 December. In Utqiaġvik, Alaska (71° N), it does not set for about 80 days in summer.",
  "t2.orbit":"Earth's axis keeps pointing the same way in space all year, tilted {e}°. In June the north half leans toward the Sun, in December the south half. Distance changes only a little: in early January Earth is closest, and the sunlight is just {pct} % different from average today.",
  "t3.orbit":"Ask: if seasons came from distance, both hemispheres would have summer at the same time. Why is it summer in Australia when it is winter in India and the USA?",
  "t4.orbit":"Earth's tilt slowly swings between about 22.1° and 24.5° over 41 000 years. With a smaller tilt seasons are milder; such orbital cycles (Milankovitch cycles) helped pace the ice ages (see Weather & Climate).",
  "t2.energy":"The curve shows the average sunlight for this day above the air at each latitude. Around the June solstice the North Pole gets more 24-hour sunlight than the equator, because the Sun never sets there, even though it stays low.",
  "t3.energy":"Ask: why is the equator still the warmest place on average over a whole year? (It gets high noon Sun all year, while the poles get nothing for months.)",
  "t4.energy":"Solar panels collect most over a year when they face the equator and are tilted at about the latitude angle. Farmers' growing seasons, monsoon winds and global winds all start from this uneven heating (see Air Pressure & Winds).",
  "q1":"On the board: latitude {L}, day {d}, tilt {e}°. Find the noon Sun height, how much ground a 1 m² beam covers, and the day length.",
  "s1a":"Declination on this day: δ = {dec}°",
  "q2":"A city is at {la}° N. How high is the noon Sun on {when}?",
  "s2a":"δ = {dec}° on that day; h = 90° − |φ − δ|",
  "q3":"Sunlight of 1000 W/m² hits flat ground with the Sun {h}° high. How much power falls on each square metre of the ground?",
  "s3a":"I = 1000 × sin h (the beam spreads out)","s3c":"Each 1 m² of beam covers {s} m² of ground",
  "q4":"The noon Sun is {h}° high. How long is the shadow of a {s} m stick?",
  "c.noon":"noon Sun","c.len":"day length","c.ground":"on the ground","c.beam1":"1 m wide beam","c.night":"polar night: no Sun","c.stick":"1 m stick","c.perm2":"{g} W on each m²",
  "c.equator":"equator: ≈ 12 h","c.sun":"Sun","c.peri":"closest ≈ 3 Jan (147.1 million km)","c.aph":"farthest ≈ 4 Jul (152.1 million km)","c.side":"tilt {e}° · red line = your latitude",
  "c.lat":"latitude","c.panel":"panel tilted ≈ {a}° toward the equator","c.spread":"1 m² of beam covers","c.eq":"an equinox (about 21 March)","c.june":"the June solstice (about 21 June)","c.dec":"the December solstice (about 21 December)"
 }
},
kw:{
  en:{law:["insolation","solar angle","sun angle","angle of sunlight","beam spreading","solar radiation","seasons","day length","daylight","axial tilt","perihelion","aphelion","noon sun"],
    ex:{beam:["beam","spread","torch","flashlight","shadow","sun angle","noon sun"],daylength:["day length","daylight","hours of daylight","polar night","arctic circle","alaska"],
      orbit:["orbit","distance from the sun","axis","perihelion","aphelion","closer to the sun"],energy:["insolation","solar energy","solar panel tilt","energy by latitude","sunlight by latitude"]},
    param:{lat:["latitude"],day:["day"],tilt:["tilt"]}}
}
});
})(window.TB);
