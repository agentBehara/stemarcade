// Circular Motion — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='circular', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const ease=u=>u*u*(3-2*u);
// banked track, seen from behind: the normal force tilts towards the centre and its horizontal part is m·v²/r
function drawBank(c,W,H,p,r,t,done){
  sky(c,W,H,'#9ccc65','#7cb342');
  const th=Math.atan(p.v*p.v/(p.r*9.8)), thd=th/RAD, ang=clamp(th,5*RAD,60*RAD), k=done?1:ease(clamp((t%6)/3,0,1));
  const x0=60, y0=480, L=660, x1=x0+L*Math.cos(ang), y1=y0-L*Math.sin(ang);
  c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.lineTo(x1,H); c.lineTo(x0,H); c.closePath(); c.fill();
  c.strokeStyle='#37474f'; c.lineWidth=16; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke();
  c.strokeStyle='#fff'; c.lineWidth=2; c.setLineDash([14,12]); c.lineDashOffset=done?0:-t*60; c.beginPath(); c.moveTo(x0,y0-1); c.lineTo(x1,y1-1); c.stroke(); c.setLineDash([]); c.lineDashOffset=0;
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(x0,y0,70,-ang,0); c.stroke(); c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+120,y0); c.stroke();
  label(c,'θ = '+fmt(thd)+'°',x0+125,y0-22,THEME.gold,15,'left');
  const mx=x0+0.5*L*Math.cos(ang), my=y0-0.5*L*Math.sin(ang);
  c.save(); c.translate(mx,my); c.rotate(-ang); c.fillStyle='#e53935'; rr(c,-80,-80,160,60,12); c.fill(); c.fillStyle='#bbdefb'; rr(c,-52,-106,104,30,9); c.fill();
  c.fillStyle='#111'; c.fillRect(-74,-24,32,22); c.fillRect(42,-24,32,22); c.restore();
  const gx=mx-50*Math.sin(ang), gy=my-50*Math.cos(ang), Lw=130*k, Ln=Math.min(Lw/Math.cos(ang),260), Lf=Math.min(Lw*Math.tan(ang),260);
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(gx,gy,5,0,7); c.fill();
  if(k>0.05){ arrow(c,gx,gy,gx,gy+Lw,THEME.fric,null,5); arrow(c,gx,gy,gx-Ln*Math.sin(ang),gy-Ln*Math.cos(ang),THEME.good,null,5);
    c.save(); c.setLineDash([6,5]); arrow(c,gx,gy,gx-Lf,gy,THEME.force,null,4); c.restore(); }
  const mg=p.m*9.8, N=mg/Math.cos(th);
  label(c,'mg = '+fmt(mg)+' N',gx+14,Math.min(gy+130,H-20),THEME.fric,15,'left');
  label(c,'N = '+fmt(N)+' N',gx-Ln*Math.sin(ang)-10,Math.max(gy-Ln*Math.cos(ang)-18,24),THEME.good,15,'right');
  label(c,'N sin θ = mv²/r = '+fmt(r.F)+' N',Math.max(gx-Lf-10,20),gy+(ang>0.6?26:-26),THEME.force,14,'right');
  label(c,tx('c.centre'),20,y0+40,THEME.ink,15,'left');
  if(thd>60) label(c,tx('c.steep'),W/2,H-24,THEME.fric,15);
  readout(c,['tan θ = v² ÷ (r g)','= '+fmt(p.v)+'² ÷ ('+fmt(p.r)+' × 9.8)','θ = '+fmt(thd)+'°','ω = v ÷ r = '+fmt(p.v/p.r,3)+' '+tx('u.w')],W-330,14);
}
// vertical loop (roller coaster): at the top weight helps, at the bottom it opposes; v at the bottom from energy, v↓² = v² + 4gr
function drawLoop(c,W,H,p,r,t,done){
  sky(c,W,H,'#81d4fa','#b3e5fc'); c.fillStyle='#7cb342'; c.fillRect(0,480,W,60);
  const g=9.8, cx=300, cy=270, R=clamp(80+30*Math.log10(p.r),90,190), vb=Math.sqrt(p.v*p.v+4*g*p.r), vmin=Math.sqrt(g*p.r), Nt=p.m*p.v*p.v/p.r-p.m*g, Nb=p.m*vb*vb/p.r+p.m*g, ok=Nt>=0;
  c.strokeStyle='#5d4037'; c.lineWidth=8; [-0.8,0.8].forEach(a=>{ c.beginPath(); c.moveTo(cx+R*Math.sin(a),cy+R*Math.cos(a)); c.lineTo(cx+R*Math.sin(a)*1.25,480); c.stroke(); });
  c.strokeStyle='#e53935'; c.lineWidth=10; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.strokeStyle='#ffcdd2'; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
  c.strokeStyle='#e53935'; c.lineWidth=10; c.beginPath(); c.moveTo(cx-R*1.9,cy+R); c.lineTo(cx,cy+R); c.lineTo(cx+R*1.9,cy+R); c.stroke();
  const a=done?-Math.PI/2:Math.PI/2-(t*1.1)%(2*Math.PI), ox=cx+R*Math.cos(a), oy=cy-R*Math.sin(a);
  c.save(); c.translate(ox,oy); c.rotate(-a-Math.PI/2); c.fillStyle='#1e88e5'; rr(c,-24,6,48,22,6); c.fill(); c.fillStyle='#ffcc80'; c.beginPath(); c.arc(0,30,8,0,7); c.fill(); c.restore();
  const top=Math.sin(a)>0.9;
  arrow(c,ox,oy,ox,oy+60,THEME.fric,null,5); label(c,'mg',ox+22,oy+52,THEME.fric,13);
  if(ok||!top) arrow(c,ox,oy,ox+(cx-ox)*0.45,oy+(cy-oy)*0.45,THEME.good,null,5);
  label(c,(ok?'N = ':'')+(ok?fmt(Nt)+' N ('+fmt(Nt/(p.m*g),2)+' g)':tx('c.fall')),cx,cy-R-34,ok?THEME.good:THEME.force,15);
  label(c,'N = '+fmt(Nb)+' N ('+fmt(Nb/(p.m*g),2)+' g)',cx,cy+R+34,THEME.good,15);
  label(c,'v = '+fmt(p.v)+' m/s',cx+R+10,cy-R+10,THEME.vel,14,'left'); label(c,'r = '+fmt(p.r)+' m',cx,cy,THEME.ink,14);
  label(c,tx('c.loop'),cx,24,THEME.force,15);
  readout(c,['N↑ = mv² ÷ r − mg = '+fmt(Nt)+' N','vₘᵢₙ = √(g r) = '+fmt(vmin)+' m/s','v↓² = v² + 4 g r → v↓ = '+fmt(vb)+' m/s','N↓ = m v↓² ÷ r + mg = '+fmt(Nb)+' N'],W-420,110);
}
TB.topic({
id:ID, subj:'phy', ord:12.5, short:"F = m·v² ÷ r",
hint:["mass","speed"],
route:[{re:'vertical loop|loop-the-loop|vertical circle|rizo vertical|círculo vertical|ऊर्ध्वाधर लूप|ऊर्ध्वाधर वृत्त|నిలువు లూప్|నిలువు వృత్త|செங்குத்து வளைய|செங்குத்து வட்ட|ಲಂಬ ಕುಣಿಕೆ|ಲಂಬ ವೃತ್ತ', s:12},{re:'centripetal|circular motion|m\\s*v\\s*(²|\\^\\s*2|2)\\s*/\\s*r|\\d\\s*rpm\\b', kw:'cb', s:8}],   // centripetal words beat Gravitation's "satellite" and Circles' "bend"
formula:'F = m · v² ÷ r',
params:{ m:{l:'p.m',u:'kg',min:0.01,max:2000,step:0.01,kind:'mass'}, v:{l:'p.v',u:'m/s',min:0.1,max:9000,step:0.1,kind:'speed'}, r:{l:'p.r',u:'m',min:0.1,max:10000000,step:0.1,kind:'length'} },
examples:[
  {id:'car',set:{m:1000,v:15,r:50}},
  {id:'merry',set:{m:30,v:3,r:2}},
  {id:'sat',set:{m:500,v:7700,r:6770000}},
  {id:'dryer',set:{m:0.5,v:31.4,r:0.25}},
  {id:'bank',set:{m:1200,v:20,r:100}},
  {id:'loop',set:{m:60,v:12,r:10}}
],
calc(p){ const a=p.v*p.v/p.r, F=p.m*a, T=2*Math.PI*p.r/p.v; return {a,F,g:a/9.8,T,min:T/60,F4:4*F}; },
vals(p,r,ex){ return [[tx('v.F'),fmt(r.F)+' N'],[tx('v.a'),fmt(r.a)+' m/s²'],[tx('v.g'),fmt(r.g)+' g'],[tx('v.T'),fmt(r.T)+' s']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const m=fmt(p.m), v=fmt(p.v), rr_=fmt(p.r), F=fmt(r.F), pr=s=>+String(s).replace(/,/g,''), out=[], S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const id=['car','merry','sat','dryer','bank','loop'].includes(ex.id)?ex.id:'car';
  out.push(S('in_'+id,{m,v,r:rr_})+(id!=='sat'&&p.v>150?' '+S('wi_'+id):''));
  out.push(S('pull_'+id));
  out.push(S('force',{m,v,r:rr_,eq:Math.abs(p.m*p.v*p.v/p.r-pr(F))<=pr(F)*1e-9+1e-9?'=':'≈',F,g:fmt(r.g)}));
  out.push(S(r.T>=120?'twiceMin':'twiceS',{F4:fmt(r.F4),t:r.T>=120?fmt(r.min):fmt(r.T)}));
  if(id==='loop'){ const Nt=p.m*p.v*p.v/p.r-p.m*9.8; out.push(S(Nt>=0?'loopOk':'loopSlow',{vm:fmt(Math.sqrt(9.8*p.r))})); }
  else out.push(S(id==='sat'?(Math.abs(p.v-7700)/7700<0.1?'x_satOk':'x_satBad'):'x_'+id));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const o={m:fmt(p.m),v:fmt(p.v),r:fmt(p.r),F:fmt(r.F),F4:fmt(r.F4),T:fmt(r.T),min:fmt(r.min),g:fmt(r.g)};
  const th=fmt(Math.atan(p.v*p.v/(p.r*9.8))/RAD);
  const out=[tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,Object.assign({th},o)),tx('t5',{w:fmt(p.v/p.r,3),a:fmt(r.a)}),tx('t6',{th})];
  if(ex.id==='loop'){ const vb=Math.sqrt(p.v*p.v+4*9.8*p.r), Nt=p.m*p.v*p.v/p.r-p.m*9.8; out.push(tx(Nt>=0?'t7':'t7f',{vmin:fmt(Math.sqrt(9.8*p.r)),Nt:fmt(Nt),vb:fmt(vb),Nb:fmt(p.m*vb*vb/p.r+p.m*9.8),gb:fmt((vb*vb/p.r+9.8)/9.8,2)})); }
  return out; },
draw(c,W,H,p,r,t,ex){
  if(ex.id==='bank') return drawBank(c,W,H,p,r,t,t>=999);
  if(ex.id==='loop') return drawLoop(c,W,H,p,r,t,t>=999);
  const id=ex.id, done=t>=999, cx=320, cy=305, R=clamp(60+26*Math.log10(p.r*10),78,170), w=clamp(Math.sqrt(p.v/p.r)*1.1,0.35,3.2), th=done?-0.7:-0.7+w*t;
  if(id==='sat'){ c.fillStyle='#050816'; c.fillRect(0,0,W,H); c.fillStyle='rgba(255,255,255,0.8)'; for(let k=0;k<60;k++) c.fillRect((k*137)%W,(k*71)%H,2,2); }
  else sky(c,W,H, id==='car'||id==='merry'?'#7cb342':null, id==='car'||id==='merry'?'#689f38':null);
  if(id==='car'){ c.strokeStyle='#546e7a'; c.lineWidth=46; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=2; c.setLineDash([12,10]); c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]); }
  else if(id==='merry'){ c.save(); c.translate(cx,cy); c.rotate(th); const cols=['#e53935','#fdd835','#1e88e5','#43a047']; for(let k=0;k<8;k++){ c.fillStyle=cols[k%4]; c.beginPath(); c.moveTo(0,0); c.arc(0,0,R+18,k*Math.PI/4,(k+1)*Math.PI/4); c.closePath(); c.fill(); } c.restore(); c.fillStyle='#8d6e63'; c.beginPath(); c.arc(cx,cy,16,0,7); c.fill(); }
  else if(id==='sat'){ c.strokeStyle='rgba(255,255,255,0.35)'; c.setLineDash([6,8]); c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); c.setLineDash([]);
    const ge=c.createRadialGradient(cx-20,cy-20,10,cx,cy,R*0.55); ge.addColorStop(0,'#4fc3f7'); ge.addColorStop(1,'#1565c0'); c.fillStyle=ge; c.beginPath(); c.arc(cx,cy,R*0.55,0,7); c.fill();
    c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(cx-12,cy-8,R*0.18,R*0.12,0.5,0,7); c.fill(); c.beginPath(); c.ellipse(cx+20,cy+18,R*0.12,R*0.08,-0.4,0,7); c.fill(); }
  else { c.fillStyle='#eceff1'; rr(c,cx-R-50,cy-R-50,2*R+100,2*R+100,24); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.arc(cx,cy,R+20,0,7); c.fill(); c.fillStyle='#37474f'; c.beginPath(); c.arc(cx,cy,R+8,0,7); c.fill();
    c.fillStyle='#cfd8dc'; for(let k=0;k<16;k++){ const a=th+k*Math.PI/8; c.beginPath(); c.arc(cx+(R+14)*Math.cos(a),cy+(R+14)*Math.sin(a),3,0,7); c.fill(); }
    for(let k=0;k<5;k++){ const ph=((done?0.5:t*1.3)+k/5)%1, a0=th-0.5-k*1.3, x0=cx+(R+14)*Math.cos(a0), y0=cy+(R+14)*Math.sin(a0), d=90*ph;
      c.fillStyle='rgba(79,195,247,'+(1-ph)+')'; c.beginPath(); c.arc(x0-d*Math.sin(a0),y0+d*Math.cos(a0),4,0,7); c.fill(); } }
  // F against v: twice the speed needs four times the force
  const gx=640, gy=470, gw=280, gh=230, k=done?1:ease(clamp((t%6)/4,0,1));
  c.fillStyle=THEME.panel; rr(c,gx-30,gy-gh-44,gw+50,gh+104,12); c.fill();
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
  const X=u=>gx+gw*u/2, Y=f=>gy-gh*f/4;
  c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); for(let i=0;i<=40;i++){ const u=2*i/40; i?c.lineTo(X(u),Y(u*u)):c.moveTo(X(u),Y(u*u)); } c.stroke();
  [[1,'F'],[2,'4F']].forEach(([u,s])=>{ c.strokeStyle=THEME.muted; c.setLineDash([3,4]); c.lineWidth=1.2; c.beginPath(); c.moveTo(X(u),gy); c.lineTo(X(u),Y(u*u)); c.lineTo(gx,Y(u*u)); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle'; c.fillText(s,gx-6,Y(u*u)); c.textAlign='center'; c.fillText(u===1?'v':'2v',X(u),gy+14); });
  const u=k; c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(u),Y(u*u),8,0,7); c.fill();
  label(c,tx('c.v')+' →',gx+gw/2,gy+40,THEME.ink,14); label(c,tx('c.F'),gx-20,gy-gh-24,THEME.ink,14,'left');
  label(c,'4F = '+fmt(r.F4)+' N',X(1.25),Y(4)+8,THEME.force,13);
  // radius line and centre
  const ox=cx+R*Math.cos(th), oy=cy+R*Math.sin(th);
  c.strokeStyle=id==='sat'?'#b0bec5':THEME.muted; c.lineWidth=1.5; c.setLineDash([5,5]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(ox,oy); c.stroke(); c.setLineDash([]);
  c.fillStyle=THEME.ink; c.beginPath(); c.arc(cx,cy,4,0,7); c.fill();
  // the object
  c.save(); c.translate(ox,oy); c.rotate(th+Math.PI/2);
  if(id==='car'){ c.fillStyle='#e53935'; rr(c,-16,-26,32,52,8); c.fill(); c.fillStyle='#bbdefb'; c.fillRect(-12,-16,24,10); }
  else if(id==='merry'){ c.fillStyle='#ffcc80'; c.beginPath(); c.arc(0,0,13,0,7); c.fill(); c.fillStyle='#6d4c41'; c.beginPath(); c.arc(0,-4,9,Math.PI,0); c.fill(); }
  else if(id==='sat'){ c.fillStyle='#90a4ae'; c.fillRect(-10,-10,20,20); c.fillStyle='#1e88e5'; c.fillRect(-38,-6,24,12); c.fillRect(14,-6,24,12); }
  else { c.fillStyle='#ab47bc'; c.beginPath(); c.ellipse(0,0,22,14,0,0,7); c.fill(); c.fillStyle='#ce93d8'; c.beginPath(); c.ellipse(6,-3,10,6,0,0,7); c.fill(); }
  c.restore();
  // force to the centre, velocity along the tangent
  const fl=clamp(40+22*Math.log10(1+r.F),45,R-14), vl=clamp(40+22*Math.log10(1+p.v),45,120);
  arrow(c,ox,oy,ox-fl*Math.cos(th),oy-fl*Math.sin(th),THEME.force,null,6);
  arrow(c,ox,oy,ox-vl*Math.sin(th),oy+vl*Math.cos(th),THEME.vel,null,5);
  label(c,'F = '+fmt(r.F)+' N',cx,cy+R+(id==='merry'?32:30),THEME.force,16);
  label(c,'v = '+fmt(p.v)+' m/s',ox-vl*Math.sin(th)+(Math.sin(th)<0?40:-40),oy+vl*Math.cos(th),THEME.vel,15);
  label(c,'r = '+fmt(p.r)+' m',cx+R*0.35,cy+(Math.sin(th)>0?-22:22),THEME.ink,14);
  label(c,tx('c.'+id),cx,Math.max(cy-R-(id==='car'?36:id==='merry'?32:26),114),THEME.force,14);
  readout(c,['F = m · v² ÷ r','= '+fmt(p.m)+' × '+fmt(p.v)+'² ÷ '+fmt(p.r),'= '+fmt(r.F)+' N'],14,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{o:tx('o.'+ex.id),m:fmt(p.m),v:fmt(p.v),r:fmt(p.r)}),steps:['F = m × v² ÷ r',`F = ${fmt(p.m)} × ${fmt(p.v)}² ÷ ${fmt(p.r)}`],ans:`F = ${fmt(r.F)} N`};
  const m2=pick([800,1000,1200]), v2=pick([10,20]), r2=pick([40,50,100]);
  const q2={q:tx('q2',{m:m2,v:v2,r:r2}),steps:['F = m × v² ÷ r',`F = ${m2} × ${v2*v2} ÷ ${r2}`],ans:`F = ${fmt(m2*v2*v2/r2)} N`};
  const v3=pick([10,15,20]), r3=pick([25,50,100]), F3=1000*v3*v3/r3;
  const q3={q:tx('q3',{F:fmt(F3),r:r3}),steps:['v = √(F × r ÷ m)',`v = √(${fmt(F3)} × ${r3} ÷ 1000) = √${v3*v3}`],ans:`v = ${v3} m/s`};
  const m4=pick([0.1,0.2,0.5]), r4=pick([0.5,1]), v4=pick([2,4,5]), F4=m4*v4*v4/r4;
  const q4={q:tx('q4',{m:m4,r:r4,v:v4}),steps:[`F = ${m4} × ${v4}² ÷ ${r4} = ${fmt(F4)} N`,tx('s4'),`F = 4 × ${fmt(F4)} = ${fmt(4*F4)} N`],ans:`F = ${fmt(F4)} N → ${fmt(4*F4)} N`};
  const [r5,n5,t5]=pick([[0.5,10,5],[1,20,10],[1.5,30,20],[2,12,6]]), w5=2*Math.PI*n5/t5;
  const q5={q:tx('q5',{r:r5,n:n5,t:t5}),steps:[`ω = 2πn ÷ t = 2π × ${n5} ÷ ${t5} = ${fmt(w5,3)} ${tx('u.w')}`,`v = ωr = ${fmt(w5,3)} × ${r5} = ${fmt(w5*r5)} m/s`,`a = ω²r = ${fmt(w5,3)}² × ${r5}`],ans:`ω = ${fmt(w5,3)} ${tx('u.w')} · v = ${fmt(w5*r5)} m/s · a = ${fmt(w5*w5*r5)} m/s²`};
  const r6=pick([50,100,200,400]), v6=pick([15,20,25,30]), tn=v6*v6/(r6*9.8);
  const q6={q:tx('q6',{r:r6,v:v6}),steps:['tan θ = v² ÷ (r g)',`tan θ = ${v6}² ÷ (${r6} × 9.8) = ${fmt(tn,3)}`],ans:`θ = ${fmt(Math.atan(tn)/RAD)}°`};
  const [r7,v7]=pick([[10,14],[8,12],[12,15],[5,10]]), m7=pick([50,60,70]), vm7=Math.sqrt(9.8*r7), N7=m7*v7*v7/r7-m7*9.8;
  const q7={q:tx('q7',{r:r7,v:v7,m:m7}),steps:[`vₘᵢₙ = √(g r) = √(9.8 × ${r7}) = ${fmt(vm7)} m/s`,`N = m v² ÷ r − m g = ${m7} × ${v7}² ÷ ${r7} − ${m7} × 9.8`],ans:`vₘᵢₙ = ${fmt(vm7)} m/s · N = ${fmt(N7)} N`};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){
  const used=v=>nums.filter(n=>n.v===v).forEach(n=>n.kind='used');
  const ms=x.byKind('mass'); if(ms[0]) setP('m',ms[0].v*ms[0].f);
  const kms=/(\d+(?:\.\d+)?)\s*km\s*\/\s*s\b/.exec(q);
  if(kms){ setP('v',+kms[1]*1000); used(+kms[1]); } else { const vs=x.byKind('speed'); if(vs[0]) setP('v',vs[0].v*vs[0].f); }
  const km=/(\d+(?:\.\d+)?)\s*(km|किमी|किलोमीटर|కి\.మీ|కిలోమీటర్|கி\.மீ|கிலோமீட்டர்|ಕಿ\.ಮೀ|ಕಿಲೋಮೀಟರ್|kilómetro)(?!\s*\/|[a-z])/.exec(q), cm=/(\d+(?:\.\d+)?)\s*(cm|सेमी|సెం\.?మీ|செ\.?மீ|ಸೆಂ\.?ಮೀ|centímetro)/.exec(q);
  if(km){ setP('r',+km[1]*1000); used(+km[1]); }
  else if(cm){ setP('r',+cm[1]/100); used(+cm[1]); }
  else { const ls=x.byKind('length'); if(ls[0]) setP('r',ls[0].v*ls[0].f); }
  const rpm=/(\d+(?:\.\d+)?)\s*(rpm|revolutions per minute|आरपीएम)/.exec(q);
  if(rpm&&!kms&&!x.byKind('speed').length){ const v=2*Math.PI*x.p.r*(+rpm[1])/60; used(+rpm[1]); setP('v',v,tx('und.rpm',{n:rpm[1],r:fmt(x.p.r),v:fmt(v)})); }
},
tests:[
  ["en", "roller coaster vertical loop of radius 10 m, a 60 kg rider at 12 m/s at the top", "loop", {"m": 60, "v": 12, "r": 10}],
  ["es", "montaña rusa: rizo vertical de 10 m de radio, pasajero de 60 kg a 12 m/s arriba", "loop", {"m": 60, "v": 12, "r": 10}],
  ["hi", "रोलर कोस्टर का ऊर्ध्वाधर लूप, त्रिज्या 10 मीटर, 60 किलो सवार, ऊपर चाल 12 मी/से", "loop", {"m": 60, "v": 12, "r": 10}],
  ["te", "రోలర్ కోస్టర్ నిలువు లూప్, వ్యాసార్ధం 10 మీటర్లు, 60 కిలోల ప్రయాణికుడు, పైన వేగం 12 మీ/సె", "loop", {"m": 60, "v": 12, "r": 10}],
  ["ta", "ரோலர் கோஸ்டர் செங்குத்து வளையம், ஆரம் 10 மீட்டர், 60 கிலோ பயணி, உச்சியில் வேகம் 12 மீ/வி", "loop", {"m": 60, "v": 12, "r": 10}],
  ["kn", "ರೋಲರ್ ಕೋಸ್ಟರ್ ಲಂಬ ಕುಣಿಕೆ, ತ್ರಿಜ್ಯ 10 ಮೀಟರ್, 60 ಕಿಲೋ ಸವಾರ, ಮೇಲೆ ವೇಗ 12 ಮೀ/ಸೆ", "loop", {"m": 60, "v": 12, "r": 10}],
  ["en","centripetal force on a 1000 kg car going round a curved road of radius 50 m at 15 m/s","car",{"m":1000,"v":15,"r":50}],
  ["en","a 30 kg child on a merry-go-round, radius 2 m, speed 3 m/s","merry",{"m":30,"v":3,"r":2}],
  ["en","centripetal force on a 500 kg satellite at 7.7 km/s, orbit radius 6770 km","sat",{"m":500,"v":7700,"r":6770000}],
  ["en","spin dryer: 0.5 kg of wet clothes in a drum of radius 25 cm at 1200 rpm","dryer",{"m":0.5,"r":0.25}],
  ["es","fuerza centrípeta de un coche de 1000 kg en una curva de la carretera de 50 m de radio a 15 m/s","car",{"m":1000,"v":15,"r":50}],
  ["es","un niño de 30 kg en un tiovivo de 2 m de radio a 3 m/s","merry",{"m":30,"v":3,"r":2}],
  ["hi","घुमावदार सड़क पर 1000 किलो की कार, त्रिज्या 50 मीटर, चाल 15 मी/से, अभिकेंद्र बल","car",{"m":1000,"v":15,"r":50}],
  ["hi","500 kg का उपग्रह 7.7 km/s की चाल से 6770 किमी त्रिज्या की कक्षा में, अभिकेंद्र बल","sat",{"m":500,"v":7700,"r":6770000}],
  ["te","రంగులరాట్నంపై 30 కిలోల పిల్లవాడు, వ్యాసార్ధం 2 మీటర్లు, వేగం 3 మీ/సె","merry",{"m":30,"v":3,"r":2}],
  ["te","వాషింగ్ మెషిన్ డ్రమ్: 0.5 కిలోల తడి బట్టలు, వ్యాసార్ధం 0.25 మీటర్, వేగం 31.4 మీ/సె","dryer",{"m":0.5,"v":31.4,"r":0.25}],
  ["ta","வளைந்த சாலையில் 1000 கிலோ கார், ஆரம் 50 மீட்டர், வேகம் 15 மீ/வி, மையநோக்கு விசை","car",{"m":1000,"v":15,"r":50}],
  ["ta","ராட்டினத்தில் 30 கிலோ குழந்தை, ஆரம் 2 மீட்டர், 3 மீ/வி","merry",{"m":30,"v":3,"r":2}],
  ["kn","500 kg ಉಪಗ್ರಹ 7.7 km/s ವೇಗದಲ್ಲಿ, ಕಕ್ಷೆಯ ತ್ರಿಜ್ಯ 6770 ಕಿ.ಮೀ, ಕೇಂದ್ರಾಭಿಮುಖ ಬಲ","sat",{"m":500,"v":7700,"r":6770000}],
  ["kn","ವಾಷಿಂಗ್ ಮೆಷಿನ್ ಡ್ರಮ್: 0.5 ಕಿಲೋ ಒದ್ದೆ ಬಟ್ಟೆ, ತ್ರಿಜ್ಯ 0.25 ಮೀಟರ್, 31.4 ಮೀ/ಸೆ","dryer",{"m":0.5,"v":31.4,"r":0.25}],
  ["en","a 1200 kg car on a banked race track of radius 100 m at 20 m/s","bank",{"m":1200,"v":20,"r":100}],
  ["es","un coche de 1200 kg en una pista con peralte de 100 m de radio a 20 m/s","bank",{"m":1200,"v":20,"r":100}],
  ["hi","ढलवाँ रेस ट्रैक पर 1200 किलो की कार, त्रिज्या 100 मीटर, चाल 20 मी/से","bank",{"m":1200,"v":20,"r":100}],
  ["te","బ్యాంకింగ్ ఉన్న రేస్ ట్రాక్‌పై 1200 కిలోల కారు, వ్యాసార్ధం 100 మీటర్లు, వేగం 20 మీ/సె","bank",{"m":1200,"v":20,"r":100}],
  ["ta","சாய்வான பந்தயப் பாதையில் 1200 கிலோ கார், ஆரம் 100 மீட்டர், 20 மீ/வி","bank",{"m":1200,"v":20,"r":100}],
  ["kn","ಓರೆಯಾದ ರೇಸ್ ಟ್ರ್ಯಾಕ್‌ನಲ್ಲಿ 1200 ಕಿಲೋ ಕಾರು, ತ್ರಿಜ್ಯ 100 ಮೀಟರ್, 20 ಮೀ/ಸೆ","bank",{"m":1200,"v":20,"r":100}]
],
i18n:{
 en:{
   "sw.in_car":"A {m} kg car drives round a bend at {v} m/s (metres each second), on a circle of radius {r} m (metres from the centre to the path).","sw.in_merry":"A {m} kg child rides a merry-go-round at {v} m/s (metres each second), on a circle of radius {r} m (metres from the centre to the path).","sw.in_sat":"A {m} kg satellite circles the Earth at {v} m/s (metres each second), on a circle of radius {r} m (metres from the centre to the path).","sw.in_dryer":"{m} kg of wet clothes spin in a dryer at {v} m/s (metres each second), on a circle of radius {r} m (metres from the centre to the path).","sw.in_bank":"A {m} kg racing car goes round a sloped (banked) track at {v} m/s (metres each second), on a circle of radius {r} m (metres from the centre to the path).","sw.in_loop":"A {m} kg rider goes round a roller-coaster loop at {v} m/s (metres each second), on a circle of radius {r} m (metres from the centre to the path).","sw.wi_car":"(That speed is far beyond any real car: just a what-if.)","sw.wi_merry":"(That speed is far beyond any real merry-go-round: just a what-if.)","sw.wi_dryer":"(That speed is far beyond any real dryer: just a what-if.)","sw.wi_bank":"(That speed is far beyond any real race car: just a what-if.)","sw.wi_loop":"(That speed is far beyond any real roller coaster: just a what-if.)","sw.pull_car":"To go round a circle, something must keep <b>pulling towards the centre</b>, or it flies off in a straight line. Here it is the grip (friction) of the road.","sw.pull_merry":"To go round a circle, something must keep <b>pulling towards the centre</b>, or it flies off in a straight line. Here it is the pull of the rail.","sw.pull_sat":"To go round a circle, something must keep <b>pulling towards the centre</b>, or it flies off in a straight line. Here it is the Earth's gravity.","sw.pull_dryer":"To go round a circle, something must keep <b>pulling towards the centre</b>, or it flies off in a straight line. Here it is the push of the drum wall.","sw.pull_bank":"To go round a circle, something must keep <b>pulling towards the centre</b>, or it flies off in a straight line. Here it is the sloped road pushing inwards.","sw.pull_loop":"To go round a circle, something must keep <b>pulling towards the centre</b>, or it flies off in a straight line. Here it is the track pushing (and gravity).","sw.force":"Force needed = mass × speed × speed ÷ radius = {m} × {v} × {v} ÷ {r} {eq} <b>{F} N</b> (newtons). That is {g} times the pull of gravity on it.","sw.twiceMin":"Twice as fast needs <b>4 times</b> the force ({F4} N). One round takes {t} minutes.","sw.twiceS":"Twice as fast needs <b>4 times</b> the force ({F4} N). One round takes {t} s.","sw.loopOk":"At the top it is fast enough: the slowest safe speed there is {vm} m/s.","sw.loopSlow":"<b>Too slow</b> for the top: below {vm} m/s it would fall off the track, so real coasters have wheels under the rail.","sw.x_car":"On a wet or oily road there is less grip, so the car can skid straight on: slow down before bends.","sw.x_merry":"Hold on with both hands: if you let go you fly off in a straight line, not outwards.","sw.x_satOk":"It falls towards the Earth all the time, but moves sideways so fast that it keeps missing it.","sw.x_satBad":"Careful: a real satellite this high must go about 7,700 m/s. Much slower, it would fall; much faster, it would fly away.","sw.x_dryer":"The clothes are held in, but the water slips through the holes and flies off: that is how they dry.","sw.x_bank":"Sloping the track lets the road itself push the car inwards, so it needs less grip.","sw.try":"Try it: double the speed slider and watch the force arrow grow 4 times.",
  "ex.loop":"🎢 Roller-coaster loop","o.loop":"a rider","t3.loop":"Ask: why do riders feel heaviest at the bottom of a loop and lightest at the top? (At the bottom the track must hold up the weight and also give mv²/r.)","t4.loop":"In a vertical circle the speed changes: energy is traded for height, so a car slows on the way up. Real loops are tear-drop shaped to keep the forces gentler.","t7":"At the top N + mg = mv²/r, so the track pushes with N = {Nt} N. The slowest safe speed at the top is √(g r) = {vmin} m/s. At the bottom v = {vb} m/s and N = {Nb} N, which feels like {gb} times your weight.","t7f":"Too slow: at the top mv²/r is less than mg, so the car would leave the track (the minimum speed is √(g r) = {vmin} m/s). Real coasters have wheels under the rail to stop that.","q7":"A {m} kg rider goes over the top of a vertical loop of radius {r} m at {v} m/s. What is the slowest safe speed at the top, and what force does the seat push with there? (g = 9.8 m/s²)","c.loop":"vertical loop","c.fall":"too slow: leaves the track",
  "u.w":"rad/s",
  "ex.bank":"🏎️ Banked race track",
  "o.bank":"a racing car",
  "t3.bank":"Ask: on a banked track, which force gives the push towards the centre? (The horizontal part of the normal force, N sin θ.)",
  "t4.bank":"At the design speed no friction is needed: tan θ = v² ÷ (r g) gives θ = {th}°. Slower cars tend to slide down the bank, faster ones up it, so friction helps then.",
  "t5":"Angular speed ω = v ÷ r = {w} rad/s. The speed stays the same, but the direction of the velocity keeps turning, so there is an acceleration a = v² ÷ r = ω²r = {a} m/s², always towards the centre.",
  "t6":"Banking a road by θ with tan θ = v² ÷ (r g) lets the normal force alone supply the centripetal force: here θ = {th}°. With friction μ, the safe speed rises to v² = r g (μ + tan θ) ÷ (1 − μ tan θ).",
  "q5":"A stone tied to a {r} m string makes {n} rounds in {t} s at a steady speed. Find its angular speed, its speed and its centripetal acceleration.",
  "q6":"A curve of radius {r} m on a race track is designed for {v} m/s. At what angle should it be banked so that no friction is needed? (g = 9.8 m/s²)",
  "c.centre":"← centre of the curve",
  "c.steep":"too steep for a real road",
  "name":"Circular Motion",
  "fsub":"F = centripetal force (N) · m = mass (kg) · v = speed (m/s) · r = radius of the circle (m)",
  "idea":"To move in a circle, an object needs a force pulling it towards the centre all the time: the centripetal force. Without it the object would go straight on along the tangent. Friction, tension, gravity or a wall can supply it.",
  "p.m":"mass m","p.v":"speed v","p.r":"radius r",
  "ex.car":"🚗 Car on a curved road","ex.merry":"🎠 Merry-go-round","ex.sat":"🛰️ Satellite in orbit","ex.dryer":"🌀 Spin dryer",
  "o.car":"a car","o.merry":"a child","o.sat":"a satellite","o.dryer":"a bundle of wet clothes",
  "v.F":"centripetal force F","v.a":"acceleration to the centre v²/r","v.g":"acceleration in g","v.T":"time for one round 2πr/v",
  "t1":"F = m × v² ÷ r = {m} × {v}² ÷ {r} = {F} N, always pointing to the centre.",
  "t2":"Double the speed and four times the force is needed: {F4} N. Double the radius at the same speed and the force halves.",
  "t3.car":"Ask: why do road signs ask drivers to slow down before a sharp bend?",
  "t3.merry":"Ask: if a child lets go of the rail, which way do they fly off: outwards, or along the tangent?",
  "t3.sat":"Ask: the satellite is pulled towards the Earth all the time. Why does it never land?",
  "t3.dryer":"Ask: the clothes stay in the drum but the water leaves. What is different for the water?",
  "t4.car":"The road's friction must supply {F} N. On a wet or oily road there is less friction, so the car may skid straight on. Banked roads help.",
  "t4.merry":"The rail must pull the child with {F} N, that is {g} times the child's weight in sideways push. Hold on with both hands.",
  "t4.sat":"Gravity supplies the {F} N. At this speed the satellite falls around the Earth once every {min} minutes.",
  "t4.dryer":"The drum wall pushes the clothes inwards with {F} N, but water slips through the holes and flies off along the tangent.",
  "q1":"On the board: {o} of mass {m} kg moves at {v} m/s on a circle of radius {r} m. What centripetal force is needed?",
  "q2":"A {m} kg car takes a bend of radius {r} m at {v} m/s. What friction force must the road provide?",
  "q3":"A road can give a 1000 kg car a sideways friction force of at most {F} N on a bend of radius {r} m. What is the fastest safe speed?",
  "q4":"A {m} kg ball whirls on a {r} m string at {v} m/s. What is the tension? What will it be if the speed doubles?",
  "s4":"twice the speed → v² is four times → four times the force",
  "und.rpm":"{n} rpm at r = {r} m → v = {v} m/s",
  "c.car":"friction from the road","c.merry":"pull of the rail","c.sat":"Earth's gravity","c.dryer":"push of the drum wall","c.v":"speed v","c.F":"force F"
 },
 es:{
   "sw.in_car":"Un coche de {m} kg toma una curva a {v} m/s (metros cada segundo), en un círculo de radio {r} m (metros del centro al camino).","sw.in_merry":"Un niño de {m} kg va en un tiovivo a {v} m/s (metros cada segundo), en un círculo de radio {r} m (metros del centro al camino).","sw.in_sat":"Un satélite de {m} kg gira alrededor de la Tierra a {v} m/s (metros cada segundo), en un círculo de radio {r} m (metros del centro al camino).","sw.in_dryer":"{m} kg de ropa mojada giran en una secadora a {v} m/s (metros cada segundo), en un círculo de radio {r} m (metros del centro al camino).","sw.in_bank":"Un coche de carreras de {m} kg recorre una pista inclinada (peraltada) a {v} m/s (metros cada segundo), en un círculo de radio {r} m (metros del centro al camino).","sw.in_loop":"Un pasajero de {m} kg da la vuelta a un rizo de montaña rusa a {v} m/s (metros cada segundo), en un círculo de radio {r} m (metros del centro al camino).","sw.wi_car":"(Esa velocidad supera con mucho a cualquier coche real: solo es un \"¿y si...?\".)","sw.wi_merry":"(Esa velocidad supera con mucho a cualquier tiovivo real: solo es un \"¿y si...?\".)","sw.wi_dryer":"(Esa velocidad supera con mucho a cualquier secadora real: solo es un \"¿y si...?\".)","sw.wi_bank":"(Esa velocidad supera con mucho a cualquier coche de carreras real: solo es un \"¿y si...?\".)","sw.wi_loop":"(Esa velocidad supera con mucho a cualquier montaña rusa real: solo es un \"¿y si...?\".)","sw.pull_car":"Para dar vueltas en un círculo, algo debe seguir <b>tirando hacia el centro</b>, o sale disparado en línea recta. Aquí es el agarre (rozamiento) de la carretera.","sw.pull_merry":"Para dar vueltas en un círculo, algo debe seguir <b>tirando hacia el centro</b>, o sale disparado en línea recta. Aquí es el tirón de la barra.","sw.pull_sat":"Para dar vueltas en un círculo, algo debe seguir <b>tirando hacia el centro</b>, o sale disparado en línea recta. Aquí es la gravedad de la Tierra.","sw.pull_dryer":"Para dar vueltas en un círculo, algo debe seguir <b>tirando hacia el centro</b>, o sale disparado en línea recta. Aquí es el empuje de la pared del tambor.","sw.pull_bank":"Para dar vueltas en un círculo, algo debe seguir <b>tirando hacia el centro</b>, o sale disparado en línea recta. Aquí es la carretera inclinada que empuja hacia dentro.","sw.pull_loop":"Para dar vueltas en un círculo, algo debe seguir <b>tirando hacia el centro</b>, o sale disparado en línea recta. Aquí es el empuje de la vía (y la gravedad).","sw.force":"Fuerza necesaria = masa × velocidad × velocidad ÷ radio = {m} × {v} × {v} ÷ {r} {eq} <b>{F} N</b> (newtons). Eso es {g} veces el tirón de la gravedad sobre él.","sw.twiceMin":"El doble de rápido necesita <b>4 veces</b> la fuerza ({F4} N). Una vuelta tarda {t} minutos.","sw.twiceS":"El doble de rápido necesita <b>4 veces</b> la fuerza ({F4} N). Una vuelta tarda {t} s.","sw.loopOk":"Arriba va lo bastante rápido: la velocidad segura más baja allí es {vm} m/s.","sw.loopSlow":"<b>Demasiado lento</b> para la parte de arriba: por debajo de {vm} m/s se caería de la vía, por eso las montañas rusas reales tienen ruedas bajo el riel.","sw.x_car":"En una carretera mojada o con aceite hay menos agarre, así que el coche puede derrapar y seguir recto: frena antes de las curvas.","sw.x_merry":"Agárrate con las dos manos: si te sueltas sales disparado en línea recta, no hacia fuera.","sw.x_satOk":"Cae hacia la Tierra todo el tiempo, pero se mueve de lado tan rápido que nunca la alcanza.","sw.x_satBad":"Cuidado: un satélite real a esta altura debe ir a unos 7,700 m/s. Mucho más lento, caería; mucho más rápido, se escaparía.","sw.x_dryer":"La ropa se queda dentro, pero el agua se escapa por los agujeros y sale disparada: así se seca.","sw.x_bank":"Inclinar la pista hace que la propia carretera empuje el coche hacia dentro, así que necesita menos agarre.","sw.try":"Pruébalo: duplica el control de velocidad y mira cómo la flecha de fuerza crece 4 veces.",
  "ex.loop":"🎢 Rizo de una montaña rusa","o.loop":"un pasajero","t3.loop":"Pregunta: ¿por qué los pasajeros se sienten más pesados abajo del rizo y más ligeros arriba? (Abajo la vía sostiene el peso y además da mv²/r.)","t4.loop":"En un círculo vertical la rapidez cambia: se cambia energía por altura, así que el carro frena al subir. Los rizos reales tienen forma de lágrima para suavizar las fuerzas.","t7":"Arriba N + mg = mv²/r, así que la vía empuja con N = {Nt} N. La rapidez mínima segura arriba es √(g r) = {vmin} m/s. Abajo v = {vb} m/s y N = {Nb} N, que se siente como {gb} veces tu peso.","t7f":"Demasiado lento: arriba mv²/r es menor que mg y el carro se separaría de la vía (la rapidez mínima es √(g r) = {vmin} m/s). Las montañas rusas tienen ruedas bajo el riel para impedirlo.","q7":"Un pasajero de {m} kg pasa por lo alto de un rizo vertical de {r} m de radio a {v} m/s. ¿Cuál es la rapidez mínima segura arriba y con qué fuerza lo empuja el asiento allí? (g = 9.8 m/s²)","c.loop":"rizo vertical","c.fall":"muy lento: se sale",
  "u.w":"radianes/s",
  "ex.bank":"🏎️ Pista con peralte",
  "o.bank":"un coche de carreras",
  "t3.bank":"Pregunta: en una pista peraltada, ¿qué fuerza empuja hacia el centro? (La parte horizontal de la fuerza normal, N sen θ.)",
  "t4.bank":"A la rapidez de diseño no hace falta fricción: tan θ = v² ÷ (r g) da θ = {th}°. Los coches más lentos tienden a deslizarse hacia abajo y los más rápidos hacia arriba; ahí ayuda la fricción.",
  "t5":"Rapidez angular ω = v ÷ r = {w} rad/s. La rapidez no cambia, pero la dirección de la velocidad gira sin parar, así que hay una aceleración a = v² ÷ r = ω²r = {a} m/s², siempre hacia el centro.",
  "t6":"Peraltar una carretera un ángulo θ con tan θ = v² ÷ (r g) hace que la fuerza normal sola dé la fuerza centrípeta: aquí θ = {th}°. Con fricción μ, la rapidez segura sube a v² = r g (μ + tan θ) ÷ (1 − μ tan θ).",
  "q5":"Una piedra atada a una cuerda de {r} m da {n} vueltas en {t} s con rapidez constante. Halla su rapidez angular, su rapidez y su aceleración centrípeta.",
  "q6":"Una curva de {r} m de radio en una pista está diseñada para {v} m/s. ¿Qué ángulo de peralte necesita para no depender de la fricción? (g = 9.8 m/s²)",
  "c.centre":"← centro de la curva",
  "c.steep":"demasiado empinada",
  "name":"Movimiento circular",
  "fsub":"F = fuerza centrípeta (N) · m = masa (kg) · v = rapidez (m/s) · r = radio del círculo (m)",
  "idea":"Para moverse en círculo, un objeto necesita en todo momento una fuerza que lo empuje hacia el centro: la fuerza centrípeta. Sin ella seguiría recto, por la tangente. Puede venir del rozamiento, de una cuerda, de la gravedad o de una pared.",
  "p.m":"masa m","p.v":"rapidez v","p.r":"radio r",
  "ex.car":"🚗 Coche en una curva","ex.merry":"🎠 Tiovivo","ex.sat":"🛰️ Satélite en órbita","ex.dryer":"🌀 Centrifugado de la lavadora",
  "o.car":"un coche","o.merry":"un niño","o.sat":"un satélite","o.dryer":"un bulto de ropa mojada",
  "v.F":"fuerza centrípeta F","v.a":"aceleración hacia el centro v²/r","v.g":"aceleración en g","v.T":"tiempo de una vuelta 2πr/v",
  "t1":"F = m × v² ÷ r = {m} × {v}² ÷ {r} = {F} N, siempre hacia el centro.",
  "t2":"Al duplicar la rapidez se necesita cuatro veces la fuerza: {F4} N. Al duplicar el radio con la misma rapidez, la fuerza se reduce a la mitad.",
  "t3.car":"Pregunta: ¿por qué las señales piden reducir la velocidad antes de una curva cerrada?",
  "t3.merry":"Pregunta: si un niño suelta la barra, ¿hacia dónde sale: hacia fuera o por la tangente?",
  "t3.sat":"Pregunta: el satélite es atraído hacia la Tierra todo el tiempo. ¿Por qué nunca cae al suelo?",
  "t3.dryer":"Pregunta: la ropa se queda en el tambor pero el agua sale. ¿Qué es distinto para el agua?",
  "t4.car":"El rozamiento de la carretera debe dar {F} N. Con la carretera mojada o con aceite hay menos rozamiento y el coche puede seguir recto derrapando. Las curvas peraltadas ayudan.",
  "t4.merry":"La barra debe tirar del niño con {F} N, es decir {g} veces su peso como empuje lateral. Agárrate con las dos manos.",
  "t4.sat":"La gravedad da los {F} N. A esta rapidez el satélite cae alrededor de la Tierra una vez cada {min} minutos.",
  "t4.dryer":"La pared del tambor empuja la ropa hacia dentro con {F} N, pero el agua pasa por los agujeros y sale por la tangente.",
  "q1":"En la pizarra: {o} de {m} kg se mueve a {v} m/s en un círculo de {r} m de radio. ¿Qué fuerza centrípeta necesita?",
  "q2":"Un coche de {m} kg toma una curva de {r} m de radio a {v} m/s. ¿Qué fuerza de rozamiento debe dar la carretera?",
  "q3":"Una carretera puede dar a un coche de 1000 kg como máximo {F} N de rozamiento lateral en una curva de {r} m de radio. ¿Cuál es la mayor rapidez segura?",
  "q4":"Una bola de {m} kg gira atada a una cuerda de {r} m a {v} m/s. ¿Cuál es la tensión? ¿Y si la rapidez se duplica?",
  "s4":"el doble de rapidez → v² es cuatro veces mayor → cuatro veces la fuerza",
  "und.rpm":"{n} rpm con r = {r} m → v = {v} m/s",
  "c.car":"rozamiento de la carretera","c.merry":"tirón de la barra","c.sat":"gravedad de la Tierra","c.dryer":"empuje de la pared del tambor","c.v":"rapidez v","c.F":"fuerza F"
 },
 hi:{
   "sw.in_car":"{m} kg की एक कार {v} m/s (मीटर प्रति सेकंड) से एक मोड़ पर घूमती है, {r} m त्रिज्या (केंद्र से रास्ते तक मीटर) के वृत्त पर।","sw.in_merry":"{m} kg का एक बच्चा {v} m/s (मीटर प्रति सेकंड) से हिंडोले पर घूमता है, {r} m त्रिज्या (केंद्र से रास्ते तक मीटर) के वृत्त पर।","sw.in_sat":"{m} kg का एक उपग्रह {v} m/s (मीटर प्रति सेकंड) से पृथ्वी का चक्कर लगाता है, {r} m त्रिज्या (केंद्र से रास्ते तक मीटर) के वृत्त पर।","sw.in_dryer":"{m} kg गीले कपड़े ड्रायर में {v} m/s (मीटर प्रति सेकंड) से घूमते हैं, {r} m त्रिज्या (केंद्र से रास्ते तक मीटर) के वृत्त पर।","sw.in_bank":"{m} kg की रेसिंग कार {v} m/s (मीटर प्रति सेकंड) से ढलवाँ (झुके) ट्रैक पर घूमती है, {r} m त्रिज्या (केंद्र से रास्ते तक मीटर) के वृत्त पर।","sw.in_loop":"{m} kg का सवार {v} m/s (मीटर प्रति सेकंड) से रोलर-कोस्टर के लूप में घूमता है, {r} m त्रिज्या (केंद्र से रास्ते तक मीटर) के वृत्त पर।","sw.wi_car":"(यह गति किसी भी असली कार से बहुत ज़्यादा है: यह केवल एक \"अगर ऐसा हो तो\" है।)","sw.wi_merry":"(यह गति किसी भी असली हिंडोले से बहुत ज़्यादा है: यह केवल एक \"अगर ऐसा हो तो\" है।)","sw.wi_dryer":"(यह गति किसी भी असली ड्रायर से बहुत ज़्यादा है: यह केवल एक \"अगर ऐसा हो तो\" है।)","sw.wi_bank":"(यह गति किसी भी असली रेसिंग कार से बहुत ज़्यादा है: यह केवल एक \"अगर ऐसा हो तो\" है।)","sw.wi_loop":"(यह गति किसी भी असली रोलर कोस्टर से बहुत ज़्यादा है: यह केवल एक \"अगर ऐसा हो तो\" है।)","sw.pull_car":"वृत्त में घूमने के लिए किसी चीज़ को लगातार <b>केंद्र की ओर खींचना</b> पड़ता है, नहीं तो वस्तु सीधी रेखा में उड़ जाती है। यहाँ यह सड़क की पकड़ (घर्षण) है।","sw.pull_merry":"वृत्त में घूमने के लिए किसी चीज़ को लगातार <b>केंद्र की ओर खींचना</b> पड़ता है, नहीं तो वस्तु सीधी रेखा में उड़ जाती है। यहाँ यह डंडे का खिंचाव है।","sw.pull_sat":"वृत्त में घूमने के लिए किसी चीज़ को लगातार <b>केंद्र की ओर खींचना</b> पड़ता है, नहीं तो वस्तु सीधी रेखा में उड़ जाती है। यहाँ यह पृथ्वी का गुरुत्व है।","sw.pull_dryer":"वृत्त में घूमने के लिए किसी चीज़ को लगातार <b>केंद्र की ओर खींचना</b> पड़ता है, नहीं तो वस्तु सीधी रेखा में उड़ जाती है। यहाँ यह ड्रम की दीवार का धक्का है।","sw.pull_bank":"वृत्त में घूमने के लिए किसी चीज़ को लगातार <b>केंद्र की ओर खींचना</b> पड़ता है, नहीं तो वस्तु सीधी रेखा में उड़ जाती है। यहाँ यह अंदर की ओर धकेलती ढलवाँ सड़क है।","sw.pull_loop":"वृत्त में घूमने के लिए किसी चीज़ को लगातार <b>केंद्र की ओर खींचना</b> पड़ता है, नहीं तो वस्तु सीधी रेखा में उड़ जाती है। यहाँ यह ट्रैक का धक्का (और गुरुत्व) है।","sw.force":"ज़रूरी बल = द्रव्यमान × चाल × चाल ÷ त्रिज्या = {m} × {v} × {v} ÷ {r} {eq} <b>{F} N</b> (न्यूटन)। यह उस पर गुरुत्व के खिंचाव का {g} गुना है।","sw.twiceMin":"दुगुनी तेज़ी के लिए <b>4 गुना</b> बल ({F4} N) चाहिए। एक चक्कर में {t} मिनट लगते हैं।","sw.twiceS":"दुगुनी तेज़ी के लिए <b>4 गुना</b> बल ({F4} N) चाहिए। एक चक्कर में {t} s लगते हैं।","sw.loopOk":"सबसे ऊपर यह काफ़ी तेज़ है: वहाँ सबसे कम सुरक्षित चाल {vm} m/s है।","sw.loopSlow":"ऊपर के लिए <b>बहुत धीमा</b>: {vm} m/s से कम पर यह ट्रैक से गिर जाएगा, इसलिए असली कोस्टरों में पटरी के नीचे भी पहिए होते हैं।","sw.x_car":"गीली या तेल वाली सड़क पर पकड़ कम होती है, इसलिए कार सीधी फिसल सकती है: मोड़ से पहले धीमे हो जाओ।","sw.x_merry":"दोनों हाथों से पकड़े रहो: छोड़ दिया तो तुम सीधी रेखा में उड़ जाओगे, बाहर की ओर नहीं।","sw.x_satOk":"यह हर समय पृथ्वी की ओर गिरता रहता है, पर बग़ल में इतनी तेज़ी से चलता है कि पृथ्वी से चूकता रहता है।","sw.x_satBad":"ध्यान दो: इतनी ऊँचाई पर असली उपग्रह को लगभग 7,700 m/s से चलना होता है। बहुत धीमा हो तो गिर जाएगा; बहुत तेज़ हो तो दूर उड़ जाएगा।","sw.x_dryer":"कपड़े अंदर रुके रहते हैं, पर पानी छेदों से निकलकर उड़ जाता है: ऐसे ही कपड़े सूखते हैं।","sw.x_bank":"ट्रैक को झुकाने से सड़क ख़ुद कार को अंदर की ओर धकेलती है, इसलिए कम पकड़ चाहिए।","sw.try":"करके देखो: चाल का स्लाइडर दुगुना करो और देखो कि बल का तीर 4 गुना बढ़ता है।",
  "ex.loop":"🎢 रोलर कोस्टर का ऊर्ध्वाधर लूप","o.loop":"एक सवार","t3.loop":"पूछिए: लूप के निचले बिंदु पर सवार सबसे भारी और ऊपर सबसे हल्के क्यों महसूस करते हैं? (नीचे पटरी को भार भी सँभालना है और mv²/r भी देना है।)","t4.loop":"ऊर्ध्वाधर वृत्त में चाल बदलती है: ऊँचाई के बदले ऊर्जा खर्च होती है, इसलिए ऊपर जाते समय गाड़ी धीमी होती है। असली लूप आँसू जैसी आकृति के होते हैं ताकि बल कम रहें।","t7":"ऊपर N + mg = mv²/r, अतः पटरी N = {Nt} N से धकेलती है। ऊपर न्यूनतम सुरक्षित चाल √(g r) = {vmin} m/s है। नीचे v = {vb} m/s और N = {Nb} N, जो आपके भार का {gb} गुना लगता है।","t7f":"बहुत धीमा: ऊपर mv²/r, mg से कम है, अतः गाड़ी पटरी छोड़ देगी (न्यूनतम चाल √(g r) = {vmin} m/s)। असली रोलर कोस्टर में पटरी के नीचे भी पहिए होते हैं।","q7":"{m} kg का सवार {r} m त्रिज्या के ऊर्ध्वाधर लूप के शीर्ष से {v} m/s की चाल से गुजरता है। शीर्ष पर न्यूनतम सुरक्षित चाल क्या है, और वहाँ सीट कितने बल से धकेलती है? (g = 9.8 m/s²)","c.loop":"ऊर्ध्वाधर लूप","c.fall":"बहुत धीमा: पटरी छूटी",
  "u.w":"रेडियन/s",
  "ex.bank":"🏎️ ढलवाँ (बैंकिंग वाला) रेस ट्रैक",
  "o.bank":"एक रेसिंग कार",
  "t3.bank":"पूछिए: ढलवाँ ट्रैक पर केंद्र की ओर बल कौन देता है? (अभिलंब बल का क्षैतिज भाग, N sin θ।)",
  "t4.bank":"डिज़ाइन चाल पर घर्षण की ज़रूरत नहीं: tan θ = v² ÷ (r g) से θ = {th}°। धीमी कारें ढलान पर नीचे और तेज़ कारें ऊपर फिसलना चाहती हैं, तब घर्षण मदद करता है।",
  "t5":"कोणीय चाल ω = v ÷ r = {w} रेडियन/s। चाल वही रहती है पर वेग की दिशा लगातार मुड़ती है, इसलिए त्वरण a = v² ÷ r = ω²r = {a} m/s² है, सदा केंद्र की ओर।",
  "t6":"सड़क को θ कोण पर झुकाने (बैंकिंग) से, जहाँ tan θ = v² ÷ (r g), केवल अभिलंब बल ही अभिकेंद्र बल दे देता है: यहाँ θ = {th}°। घर्षण μ के साथ सुरक्षित चाल v² = r g (μ + tan θ) ÷ (1 − μ tan θ) तक बढ़ जाती है।",
  "q5":"{r} m की डोरी से बँधा पत्थर नियत चाल से {t} s में {n} चक्कर लगाता है। उसकी कोणीय चाल, चाल और अभिकेंद्र त्वरण ज्ञात कीजिए।",
  "q6":"रेस ट्रैक पर {r} m त्रिज्या का मोड़ {v} m/s के लिए बना है। इसे किस कोण पर झुकाया जाए कि घर्षण की ज़रूरत न पड़े? (g = 9.8 m/s²)",
  "c.centre":"← मोड़ का केंद्र",
  "c.steep":"असली सड़क के लिए बहुत खड़ी",
  "name":"वृत्तीय गति",
  "fsub":"F = अभिकेंद्र बल (N) · m = द्रव्यमान (kg) · v = चाल (m/s) · r = वृत्त की त्रिज्या (m)",
  "idea":"वृत्त में चलने के लिए वस्तु को हर पल केंद्र की ओर खींचने वाला बल चाहिए: अभिकेंद्र बल। इसके बिना वस्तु स्पर्शरेखा पर सीधी चली जाती। यह बल घर्षण, तनाव, गुरुत्व या किसी दीवार से मिल सकता है।",
  "p.m":"द्रव्यमान m","p.v":"चाल v","p.r":"त्रिज्या r",
  "ex.car":"🚗 घुमावदार सड़क पर कार","ex.merry":"🎠 मेले का गोल झूला","ex.sat":"🛰️ कक्षा में उपग्रह","ex.dryer":"🌀 वॉशिंग मशीन का ड्रायर",
  "o.car":"एक कार","o.merry":"एक बच्चा","o.sat":"एक उपग्रह","o.dryer":"गीले कपड़ों का गट्ठर",
  "v.F":"अभिकेंद्र बल F","v.a":"केंद्र की ओर त्वरण v²/r","v.g":"g में त्वरण","v.T":"एक चक्कर का समय 2πr/v",
  "t1":"F = m × v² ÷ r = {m} × {v}² ÷ {r} = {F} N, हमेशा केंद्र की ओर।",
  "t2":"चाल दोगुनी करें तो चार गुना बल चाहिए: {F4} N। उसी चाल पर त्रिज्या दोगुनी करें तो बल आधा हो जाता है।",
  "t3.car":"पूछिए: तीखे मोड़ से पहले सड़क के संकेत चालकों से धीमा होने को क्यों कहते हैं?",
  "t3.merry":"पूछिए: अगर बच्चा छड़ छोड़ दे, तो वह किधर जाएगा: बाहर की ओर, या स्पर्शरेखा पर?",
  "t3.sat":"पूछिए: उपग्रह हर समय पृथ्वी की ओर खिंचता है। फिर वह कभी नीचे क्यों नहीं गिरता?",
  "t3.dryer":"पूछिए: कपड़े ड्रम में रहते हैं पर पानी निकल जाता है। पानी के लिए क्या अलग है?",
  "t4.car":"सड़क के घर्षण को {F} N देना होगा। गीली या तेल वाली सड़क पर घर्षण कम होता है, इसलिए कार फिसलकर सीधी जा सकती है। ढलवाँ मोड़ मदद करते हैं।",
  "t4.merry":"छड़ को बच्चे को {F} N से खींचना होता है, यानी उसके भार का {g} गुना। दोनों हाथों से पकड़कर रखें।",
  "t4.sat":"गुरुत्व यह {F} N देता है। इस चाल पर उपग्रह हर {min} मिनट में एक बार पृथ्वी के चारों ओर गिरता रहता है।",
  "t4.dryer":"ड्रम की दीवार कपड़ों को {F} N से अंदर की ओर धकेलती है, पर पानी छेदों से निकलकर स्पर्शरेखा पर उड़ जाता है।",
  "q1":"बोर्ड पर: {m} kg का {o} {r} m त्रिज्या के वृत्त पर {v} m/s से चलता है। कितना अभिकेंद्र बल चाहिए?",
  "q2":"{m} kg की कार {r} m त्रिज्या का मोड़ {v} m/s से लेती है। सड़क को कितना घर्षण बल देना होगा?",
  "q3":"{r} m त्रिज्या के मोड़ पर सड़क 1000 kg की कार को अधिकतम {F} N का घर्षण बल दे सकती है। सबसे तेज़ सुरक्षित चाल क्या है?",
  "q4":"{m} kg की गेंद {r} m की डोरी पर {v} m/s से घूमती है। तनाव कितना है? चाल दोगुनी होने पर कितना होगा?",
  "s4":"दोगुनी चाल → v² चार गुना → चार गुना बल",
  "und.rpm":"{n} चक्कर प्रति मिनट, r = {r} m → v = {v} m/s",
  "c.car":"सड़क का घर्षण","c.merry":"छड़ का खिंचाव","c.sat":"पृथ्वी का गुरुत्व","c.dryer":"ड्रम की दीवार का धक्का","c.v":"चाल v","c.F":"बल F"
 },
 te:{
   "sw.in_car":"{m} kg కారు {v} m/s (సెకనుకు మీటర్లు) వేగంతో ఒక మలుపు తిరుగుతుంది, వ్యాసార్ధం {r} m (కేంద్రం నుంచి దారి వరకు మీటర్లు) ఉన్న వృత్తంపై.","sw.in_merry":"{m} kg పిల్లవాడు {v} m/s (సెకనుకు మీటర్లు) వేగంతో రంగులరాట్నం తిరుగుతాడు, వ్యాసార్ధం {r} m (కేంద్రం నుంచి దారి వరకు మీటర్లు) ఉన్న వృత్తంపై.","sw.in_sat":"{m} kg ఉపగ్రహం {v} m/s (సెకనుకు మీటర్లు) వేగంతో భూమి చుట్టూ తిరుగుతుంది, వ్యాసార్ధం {r} m (కేంద్రం నుంచి దారి వరకు మీటర్లు) ఉన్న వృత్తంపై.","sw.in_dryer":"{m} kg తడి బట్టలు డ్రైయర్‌లో {v} m/s (సెకనుకు మీటర్లు) వేగంతో తిరుగుతాయి, వ్యాసార్ధం {r} m (కేంద్రం నుంచి దారి వరకు మీటర్లు) ఉన్న వృత్తంపై.","sw.in_bank":"{m} kg రేసింగ్ కారు {v} m/s (సెకనుకు మీటర్లు) వేగంతో వాలుగా ఉన్న ట్రాక్‌పై తిరుగుతుంది, వ్యాసార్ధం {r} m (కేంద్రం నుంచి దారి వరకు మీటర్లు) ఉన్న వృత్తంపై.","sw.in_loop":"{m} kg ప్రయాణికుడు {v} m/s (సెకనుకు మీటర్లు) వేగంతో రోలర్-కోస్టర్ లూప్‌లో తిరుగుతాడు, వ్యాసార్ధం {r} m (కేంద్రం నుంచి దారి వరకు మీటర్లు) ఉన్న వృత్తంపై.","sw.wi_car":"(ఆ వేగం ఏ నిజమైన కారు కంటే చాలా ఎక్కువ: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.)","sw.wi_merry":"(ఆ వేగం ఏ నిజమైన రంగులరాట్నం కంటే చాలా ఎక్కువ: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.)","sw.wi_dryer":"(ఆ వేగం ఏ నిజమైన డ్రైయర్ కంటే చాలా ఎక్కువ: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.)","sw.wi_bank":"(ఆ వేగం ఏ నిజమైన రేసింగ్ కారు కంటే చాలా ఎక్కువ: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.)","sw.wi_loop":"(ఆ వేగం ఏ నిజమైన రోలర్ కోస్టర్ కంటే చాలా ఎక్కువ: ఇది కేవలం ఒక \"ఒకవేళ\" ఊహ.)","sw.pull_car":"వృత్తంలో తిరగాలంటే ఏదో ఒకటి నిరంతరం <b>కేంద్రం వైపు లాగుతూ</b> ఉండాలి, లేకపోతే వస్తువు సరళరేఖలో దూసుకుపోతుంది. ఇక్కడ అది రోడ్డు పట్టు (ఘర్షణ).","sw.pull_merry":"వృత్తంలో తిరగాలంటే ఏదో ఒకటి నిరంతరం <b>కేంద్రం వైపు లాగుతూ</b> ఉండాలి, లేకపోతే వస్తువు సరళరేఖలో దూసుకుపోతుంది. ఇక్కడ అది కడ్డీ లాగుడు.","sw.pull_sat":"వృత్తంలో తిరగాలంటే ఏదో ఒకటి నిరంతరం <b>కేంద్రం వైపు లాగుతూ</b> ఉండాలి, లేకపోతే వస్తువు సరళరేఖలో దూసుకుపోతుంది. ఇక్కడ అది భూమి గురుత్వాకర్షణ.","sw.pull_dryer":"వృత్తంలో తిరగాలంటే ఏదో ఒకటి నిరంతరం <b>కేంద్రం వైపు లాగుతూ</b> ఉండాలి, లేకపోతే వస్తువు సరళరేఖలో దూసుకుపోతుంది. ఇక్కడ అది డ్రమ్ గోడ నెట్టుడు.","sw.pull_bank":"వృత్తంలో తిరగాలంటే ఏదో ఒకటి నిరంతరం <b>కేంద్రం వైపు లాగుతూ</b> ఉండాలి, లేకపోతే వస్తువు సరళరేఖలో దూసుకుపోతుంది. ఇక్కడ అది లోపలికి నెట్టే వాలు రోడ్డు.","sw.pull_loop":"వృత్తంలో తిరగాలంటే ఏదో ఒకటి నిరంతరం <b>కేంద్రం వైపు లాగుతూ</b> ఉండాలి, లేకపోతే వస్తువు సరళరేఖలో దూసుకుపోతుంది. ఇక్కడ అది ట్రాక్ నెట్టుడు (గురుత్వాకర్షణ కూడా).","sw.force":"కావలసిన బలం = ద్రవ్యరాశి × వేగం × వేగం ÷ వ్యాసార్ధం = {m} × {v} × {v} ÷ {r} {eq} <b>{F} N</b> (న్యూటన్‌లు). ఇది దానిపై గురుత్వాకర్షణ లాగుడుకు {g} రెట్లు.","sw.twiceMin":"రెట్టింపు వేగానికి <b>4 రెట్లు</b> బలం ({F4} N) కావాలి. ఒక చుట్టుకు {t} నిమిషాలు పడుతుంది.","sw.twiceS":"రెట్టింపు వేగానికి <b>4 రెట్లు</b> బలం ({F4} N) కావాలి. ఒక చుట్టుకు {t} s పడుతుంది.","sw.loopOk":"పైభాగంలో వేగం సరిపోతుంది: అక్కడ అతి తక్కువ సురక్షిత వేగం {vm} m/s.","sw.loopSlow":"పైభాగానికి <b>చాలా నెమ్మది</b>: {vm} m/s కంటే తక్కువైతే అది ట్రాక్ నుంచి పడిపోతుంది, అందుకే నిజమైన కోస్టర్లకు పట్టా కింద కూడా చక్రాలు ఉంటాయి.","sw.x_car":"తడిసిన లేదా నూనె ఉన్న రోడ్డుపై పట్టు తక్కువ, కాబట్టి కారు నేరుగా జారిపోవచ్చు: మలుపులకు ముందే వేగం తగ్గించు.","sw.x_merry":"రెండు చేతులతో పట్టుకో: వదిలేస్తే నువ్వు బయటికి కాదు, సరళరేఖలో దూసుకుపోతావు.","sw.x_satOk":"ఇది ఎప్పుడూ భూమి వైపు పడుతూనే ఉంటుంది, కానీ పక్కకు ఎంత వేగంగా కదులుతుందంటే భూమిని తప్పిపోతూనే ఉంటుంది.","sw.x_satBad":"జాగ్రత్త: ఇంత ఎత్తులో నిజమైన ఉపగ్రహం సుమారు 7,700 m/s వేగంతో వెళ్లాలి. చాలా నెమ్మదిగా ఉంటే పడిపోతుంది; చాలా వేగంగా ఉంటే దూరంగా ఎగిరిపోతుంది.","sw.x_dryer":"బట్టలు లోపలే ఉంటాయి, కానీ నీరు రంధ్రాల గుండా జారి ఎగిరిపోతుంది: అలా అవి ఆరుతాయి.","sw.x_bank":"ట్రాక్‌ను వాలుగా చేస్తే రోడ్డే కారును లోపలికి నెడుతుంది, కాబట్టి తక్కువ పట్టు సరిపోతుంది.","sw.try":"ప్రయత్నించు: వేగం స్లైడర్‌ను రెట్టింపు చేసి, బలం బాణం 4 రెట్లు పెరగడం చూడు.",
  "ex.loop":"🎢 రోలర్ కోస్టర్ నిలువు లూప్","o.loop":"ఒక ప్రయాణికుడు","t3.loop":"అడగండి: లూప్ అడుగున ప్రయాణికులు ఎక్కువ బరువుగా, పైన తేలికగా ఎందుకు అనిపిస్తారు? (అడుగున పట్టా బరువును మోయాలి, mv²/r కూడా ఇవ్వాలి.)","t4.loop":"నిలువు వృత్తంలో వేగం మారుతుంది: ఎత్తు కోసం శక్తి ఖర్చవుతుంది, కాబట్టి పైకి వెళ్లేటప్పుడు బండి నెమ్మదిస్తుంది. బలాలు తక్కువగా ఉండేందుకు నిజ లూప్‌లు కన్నీటి బొట్టు ఆకారంలో ఉంటాయి.","t7":"పైన N + mg = mv²/r, కాబట్టి పట్టా N = {Nt} N తో నెడుతుంది. పైన కనిష్ఠ సురక్షిత వేగం √(g r) = {vmin} m/s. అడుగున v = {vb} m/s, N = {Nb} N; ఇది మీ బరువుకు {gb} రెట్లుగా అనిపిస్తుంది.","t7f":"చాలా నెమ్మది: పైన mv²/r, mg కంటే తక్కువ, కాబట్టి బండి పట్టాను వదిలేస్తుంది (కనిష్ఠ వేగం √(g r) = {vmin} m/s). నిజ రోలర్ కోస్టర్లలో పట్టా కింద కూడా చక్రాలు ఉంటాయి.","q7":"{m} kg ప్రయాణికుడు {r} m వ్యాసార్ధం గల నిలువు లూప్ పైభాగం నుంచి {v} m/s వేగంతో వెళ్తాడు. పైన కనిష్ఠ సురక్షిత వేగం ఎంత, అక్కడ సీటు ఎంత బలంతో నెడుతుంది? (g = 9.8 m/s²)","c.loop":"నిలువు లూప్","c.fall":"చాలా నెమ్మది: పట్టా వదిలింది",
  "u.w":"రేడియన్/s",
  "ex.bank":"🏎️ వాలుగా ఉన్న (బ్యాంకింగ్) రేస్ ట్రాక్",
  "o.bank":"ఒక రేసింగ్ కారు",
  "t3.bank":"అడగండి: వాలు ట్రాక్‌పై కేంద్రం వైపు బలాన్ని ఏది ఇస్తుంది? (అభిలంబ బలం యొక్క క్షితిజ సమాంతర భాగం, N sin θ.)",
  "t4.bank":"రూపకల్పన వేగం వద్ద ఘర్షణ అవసరం లేదు: tan θ = v² ÷ (r g) నుండి θ = {th}°. నెమ్మదిగా వెళ్ళే కార్లు వాలుపై కిందకు, వేగంగా వెళ్ళేవి పైకి జారాలని చూస్తాయి; అప్పుడు ఘర్షణ సాయపడుతుంది.",
  "t5":"కోణీయ వేగం ω = v ÷ r = {w} రేడియన్/s. వడి మారదు, కానీ వేగం దిశ నిరంతరం తిరుగుతుంది, కాబట్టి త్వరణం a = v² ÷ r = ω²r = {a} m/s², ఎప్పుడూ కేంద్రం వైపు.",
  "t6":"రోడ్డును θ కోణంలో వాల్చడం (బ్యాంకింగ్), tan θ = v² ÷ (r g), వల్ల అభిలంబ బలమే అభికేంద్ర బలాన్ని ఇస్తుంది: ఇక్కడ θ = {th}°. ఘర్షణ μ ఉంటే సురక్షిత వేగం v² = r g (μ + tan θ) ÷ (1 − μ tan θ) కి పెరుగుతుంది.",
  "q5":"{r} m దారానికి కట్టిన రాయి స్థిర వడితో {t} s లో {n} చుట్లు తిరుగుతుంది. దాని కోణీయ వేగం, వడి, అభికేంద్ర త్వరణం కనుగొనండి.",
  "q6":"రేస్ ట్రాక్‌పై {r} m వ్యాసార్ధం గల మలుపు {v} m/s కోసం రూపొందించబడింది. ఘర్షణ అవసరం లేకుండా ఉండాలంటే దాన్ని ఏ కోణంలో వాల్చాలి? (g = 9.8 m/s²)",
  "c.centre":"← మలుపు కేంద్రం",
  "c.steep":"నిజమైన రోడ్డుకు చాలా ఏటవాలు",
  "name":"వృత్తాకార చలనం",
  "fsub":"F = అభికేంద్ర బలం (N) · m = ద్రవ్యరాశి (kg) · v = వేగం (m/s) · r = వృత్త వ్యాసార్ధం (m)",
  "idea":"వృత్తంలో కదలాలంటే వస్తువును ప్రతి క్షణం కేంద్రం వైపు లాగే బలం కావాలి: అభికేంద్ర బలం. అది లేకపోతే వస్తువు స్పర్శరేఖ వెంట నేరుగా వెళ్ళిపోతుంది. ఘర్షణ, తన్యత, గురుత్వం లేదా ఒక గోడ ఈ బలాన్ని ఇవ్వగలవు.",
  "p.m":"ద్రవ్యరాశి m","p.v":"వేగం v","p.r":"వ్యాసార్ధం r",
  "ex.car":"🚗 వంపు రోడ్డుపై కారు","ex.merry":"🎠 రంగులరాట్నం","ex.sat":"🛰️ కక్ష్యలో ఉపగ్రహం","ex.dryer":"🌀 వాషింగ్ మెషిన్ డ్రయ్యర్",
  "o.car":"ఒక కారు","o.merry":"ఒక పిల్లవాడు","o.sat":"ఒక ఉపగ్రహం","o.dryer":"తడి బట్టల మూట",
  "v.F":"అభికేంద్ర బలం F","v.a":"కేంద్రం వైపు త్వరణం v²/r","v.g":"g లలో త్వరణం","v.T":"ఒక చుట్టుకు పట్టే సమయం 2πr/v",
  "t1":"F = m × v² ÷ r = {m} × {v}² ÷ {r} = {F} N, ఎప్పుడూ కేంద్రం వైపు.",
  "t2":"వేగాన్ని రెట్టింపు చేస్తే నాలుగు రెట్లు బలం కావాలి: {F4} N. అదే వేగంతో వ్యాసార్ధం రెట్టింపు చేస్తే బలం సగమవుతుంది.",
  "t3.car":"అడగండి: పదునైన మలుపుకు ముందు వేగం తగ్గించమని రోడ్డు గుర్తులు ఎందుకు చెబుతాయి?",
  "t3.merry":"అడగండి: పిల్లవాడు కడ్డీని వదిలేస్తే ఎటు వెళ్తాడు: బయటికా, స్పర్శరేఖ వెంటా?",
  "t3.sat":"అడగండి: ఉపగ్రహాన్ని భూమి ఎప్పుడూ లాగుతూనే ఉంటుంది. అయినా అది ఎందుకు కిందపడదు?",
  "t3.dryer":"అడగండి: బట్టలు డ్రమ్‌లోనే ఉంటాయి, కానీ నీరు బయటకు పోతుంది. నీటికి తేడా ఏమిటి?",
  "t4.car":"రోడ్డు ఘర్షణ {F} N ఇవ్వాలి. తడి లేదా నూనె ఉన్న రోడ్డుపై ఘర్షణ తక్కువ, కాబట్టి కారు జారి నేరుగా వెళ్ళవచ్చు. వాలుగా కట్టిన మలుపులు సహాయపడతాయి.",
  "t4.merry":"కడ్డీ పిల్లవాడిని {F} N తో లాగాలి, అంటే అతని బరువుకు {g} రెట్లు. రెండు చేతులతో పట్టుకోండి.",
  "t4.sat":"గురుత్వం ఈ {F} N ఇస్తుంది. ఈ వేగంతో ఉపగ్రహం ప్రతి {min} నిమిషాలకు ఒకసారి భూమి చుట్టూ పడుతూ తిరుగుతుంది.",
  "t4.dryer":"డ్రమ్ గోడ బట్టలను {F} N తో లోపలికి నెడుతుంది, కానీ నీరు రంధ్రాల గుండా జారి స్పర్శరేఖ వెంట ఎగిరిపోతుంది.",
  "q1":"బోర్డుపై: {m} kg ద్రవ్యరాశి గల {o} {r} m వ్యాసార్ధం గల వృత్తంపై {v} m/s తో కదులుతుంది. ఎంత అభికేంద్ర బలం కావాలి?",
  "q2":"{m} kg కారు {r} m వ్యాసార్ధం గల మలుపును {v} m/s తో తిరుగుతుంది. రోడ్డు ఎంత ఘర్షణ బలం ఇవ్వాలి?",
  "q3":"{r} m వ్యాసార్ధం గల మలుపులో రోడ్డు 1000 kg కారుకు గరిష్ఠంగా {F} N ఘర్షణ బలం ఇవ్వగలదు. సురక్షితమైన గరిష్ఠ వేగం ఎంత?",
  "q4":"{m} kg బంతి {r} m దారానికి కట్టి {v} m/s తో తిరుగుతుంది. తన్యత ఎంత? వేగం రెట్టింపైతే ఎంత?",
  "s4":"రెట్టింపు వేగం → v² నాలుగు రెట్లు → నాలుగు రెట్లు బలం",
  "und.rpm":"నిమిషానికి {n} చుట్లు, r = {r} m → v = {v} m/s",
  "c.car":"రోడ్డు ఘర్షణ","c.merry":"కడ్డీ లాగుడు","c.sat":"భూమి గురుత్వం","c.dryer":"డ్రమ్ గోడ నెట్టుడు","c.v":"వేగం v","c.F":"బలం F"
 },
 ta:{
   "sw.in_car":"{m} kg கார் {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் ஒரு வளைவில் திரும்புகிறது, ஆரம் {r} m (மையத்திலிருந்து பாதை வரை மீட்டர்) உள்ள வட்டத்தில்.","sw.in_merry":"{m} kg குழந்தை {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் ராட்டினத்தில் சுற்றுகிறது, ஆரம் {r} m (மையத்திலிருந்து பாதை வரை மீட்டர்) உள்ள வட்டத்தில்.","sw.in_sat":"{m} kg செயற்கைக்கோள் {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் பூமியைச் சுற்றுகிறது, ஆரம் {r} m (மையத்திலிருந்து பாதை வரை மீட்டர்) உள்ள வட்டத்தில்.","sw.in_dryer":"{m} kg ஈரத் துணிகள் உலர்த்தியில் {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் சுழல்கின்றன, ஆரம் {r} m (மையத்திலிருந்து பாதை வரை மீட்டர்) உள்ள வட்டத்தில்.","sw.in_bank":"{m} kg பந்தயக் கார் {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் சாய்வான பாதையில் சுற்றுகிறது, ஆரம் {r} m (மையத்திலிருந்து பாதை வரை மீட்டர்) உள்ள வட்டத்தில்.","sw.in_loop":"{m} kg பயணி {v} m/s (வினாடிக்கு மீட்டர்) வேகத்தில் ரோலர்-கோஸ்டர் வளையத்தில் சுற்றுகிறார், ஆரம் {r} m (மையத்திலிருந்து பாதை வரை மீட்டர்) உள்ள வட்டத்தில்.","sw.wi_car":"(அந்த வேகம் எந்த உண்மையான கார் வேகத்தையும் விட மிக அதிகம்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.)","sw.wi_merry":"(அந்த வேகம் எந்த உண்மையான ராட்டினம் வேகத்தையும் விட மிக அதிகம்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.)","sw.wi_dryer":"(அந்த வேகம் எந்த உண்மையான உலர்த்தி வேகத்தையும் விட மிக அதிகம்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.)","sw.wi_bank":"(அந்த வேகம் எந்த உண்மையான பந்தயக் கார் வேகத்தையும் விட மிக அதிகம்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.)","sw.wi_loop":"(அந்த வேகம் எந்த உண்மையான ரோலர் கோஸ்டர் வேகத்தையும் விட மிக அதிகம்: இது ஒரு \"ஒருவேளை\" கற்பனை மட்டுமே.)","sw.pull_car":"வட்டத்தில் சுற்ற, ஏதாவது ஒன்று தொடர்ந்து <b>மையத்தை நோக்கி இழுக்க</b> வேண்டும், இல்லையெனில் பொருள் நேர்க்கோட்டில் பறந்துவிடும். இங்கே அது சாலையின் பிடிப்பு (உராய்வு).","sw.pull_merry":"வட்டத்தில் சுற்ற, ஏதாவது ஒன்று தொடர்ந்து <b>மையத்தை நோக்கி இழுக்க</b> வேண்டும், இல்லையெனில் பொருள் நேர்க்கோட்டில் பறந்துவிடும். இங்கே அது கம்பியின் இழுப்பு.","sw.pull_sat":"வட்டத்தில் சுற்ற, ஏதாவது ஒன்று தொடர்ந்து <b>மையத்தை நோக்கி இழுக்க</b> வேண்டும், இல்லையெனில் பொருள் நேர்க்கோட்டில் பறந்துவிடும். இங்கே அது பூமியின் ஈர்ப்பு.","sw.pull_dryer":"வட்டத்தில் சுற்ற, ஏதாவது ஒன்று தொடர்ந்து <b>மையத்தை நோக்கி இழுக்க</b> வேண்டும், இல்லையெனில் பொருள் நேர்க்கோட்டில் பறந்துவிடும். இங்கே அது உருளைச் சுவரின் தள்ளுதல்.","sw.pull_bank":"வட்டத்தில் சுற்ற, ஏதாவது ஒன்று தொடர்ந்து <b>மையத்தை நோக்கி இழுக்க</b> வேண்டும், இல்லையெனில் பொருள் நேர்க்கோட்டில் பறந்துவிடும். இங்கே அது உள்நோக்கித் தள்ளும் சாய்வான சாலை.","sw.pull_loop":"வட்டத்தில் சுற்ற, ஏதாவது ஒன்று தொடர்ந்து <b>மையத்தை நோக்கி இழுக்க</b> வேண்டும், இல்லையெனில் பொருள் நேர்க்கோட்டில் பறந்துவிடும். இங்கே அது பாதையின் தள்ளுதல் (மற்றும் ஈர்ப்பு).","sw.force":"தேவையான விசை = நிறை × வேகம் × வேகம் ÷ ஆரம் = {m} × {v} × {v} ÷ {r} {eq} <b>{F} N</b> (நியூட்டன்). இது அதன் மீதான ஈர்ப்பு இழுப்பைப் போல {g} மடங்கு.","sw.twiceMin":"இரு மடங்கு வேகத்துக்கு <b>4 மடங்கு</b> விசை ({F4} N) தேவை. ஒரு சுற்றுக்கு {t} நிமிடங்கள் ஆகும்.","sw.twiceS":"இரு மடங்கு வேகத்துக்கு <b>4 மடங்கு</b> விசை ({F4} N) தேவை. ஒரு சுற்றுக்கு {t} s ஆகும்.","sw.loopOk":"உச்சியில் போதுமான வேகம் உள்ளது: அங்கே மிகக் குறைந்த பாதுகாப்பான வேகம் {vm} m/s.","sw.loopSlow":"உச்சிக்கு <b>மிக மெதுவானது</b>: {vm} m/s க்குக் கீழே அது பாதையிலிருந்து விழுந்துவிடும், அதனால்தான் உண்மையான கோஸ்டர்களில் தண்டவாளத்தின் கீழும் சக்கரங்கள் உள்ளன.","sw.x_car":"ஈரமான அல்லது எண்ணெய் படிந்த சாலையில் பிடிப்பு குறைவு, எனவே கார் நேராக வழுக்கிச் செல்லலாம்: வளைவுகளுக்கு முன் வேகத்தைக் குறை.","sw.x_merry":"இரு கைகளாலும் பிடித்துக்கொள்: விட்டுவிட்டால் வெளிப்புறமாக அல்ல, நேர்க்கோட்டில் பறந்துவிடுவாய்.","sw.x_satOk":"இது எப்போதும் பூமியை நோக்கி விழுந்துகொண்டே இருக்கிறது, ஆனால் பக்கவாட்டில் மிக வேகமாக நகர்வதால் பூமியைத் தவறவிட்டுக்கொண்டே இருக்கிறது.","sw.x_satBad":"கவனி: இந்த உயரத்தில் உண்மையான செயற்கைக்கோள் சுமார் 7,700 m/s வேகத்தில் செல்ல வேண்டும். மிக மெதுவாக இருந்தால் விழும்; மிக வேகமாக இருந்தால் பறந்துவிடும்.","sw.x_dryer":"துணிகள் உள்ளேயே இருக்கின்றன, ஆனால் நீர் துளைகள் வழியே நழுவிப் பறந்துவிடுகிறது: இப்படித்தான் அவை உலர்கின்றன.","sw.x_bank":"பாதையைச் சாய்வாக்கினால் சாலையே காரை உள்நோக்கித் தள்ளுகிறது, எனவே குறைந்த பிடிப்பு போதும்.","sw.try":"செய்து பார்: வேக நகர்த்தியை இரு மடங்காக்கி, விசை அம்பு 4 மடங்கு வளர்வதைப் பார்.",
  "ex.loop":"🎢 ரோலர் கோஸ்டர் செங்குத்து வளையம்","o.loop":"ஒரு பயணி","t3.loop":"கேளுங்கள்: வளையத்தின் அடியில் பயணிகள் அதிக எடையாகவும் உச்சியில் இலேசாகவும் ஏன் உணர்கிறார்கள்? (அடியில் தண்டவாளம் எடையைத் தாங்கி mv²/r ஐயும் தர வேண்டும்.)","t4.loop":"செங்குத்து வட்டத்தில் வேகம் மாறுகிறது: உயரத்துக்காக ஆற்றல் செலவாகிறது, எனவே மேலே செல்லும்போது வண்டி மெதுவாகிறது. விசைகளைக் குறைக்க உண்மை வளையங்கள் கண்ணீர்த்துளி வடிவில் இருக்கும்.","t7":"உச்சியில் N + mg = mv²/r, எனவே தண்டவாளம் N = {Nt} N விசையுடன் தள்ளுகிறது. உச்சியில் குறைந்த பாதுகாப்பான வேகம் √(g r) = {vmin} m/s. அடியில் v = {vb} m/s, N = {Nb} N; இது உங்கள் எடையின் {gb} மடங்காக உணரப்படும்.","t7f":"மிக மெதுவு: உச்சியில் mv²/r, mg ஐவிடக் குறைவு; எனவே வண்டி தண்டவாளத்தை விட்டு விலகும் (குறைந்த வேகம் √(g r) = {vmin} m/s). உண்மை ரோலர் கோஸ்டர்களில் தண்டவாளத்தின் கீழும் சக்கரங்கள் உண்டு.","q7":"{m} kg பயணி {r} m ஆரமுள்ள செங்குத்து வளையத்தின் உச்சியை {v} m/s வேகத்தில் கடக்கிறார். உச்சியில் குறைந்த பாதுகாப்பான வேகம் என்ன, அங்கு இருக்கை எவ்வளவு விசையுடன் தள்ளுகிறது? (g = 9.8 m/s²)","c.loop":"செங்குத்து வளையம்","c.fall":"மிக மெதுவு: விலகுகிறது",
  "u.w":"ரேடியன்/s",
  "ex.bank":"🏎️ சாய்வான (பேங்கிங்) பந்தயப் பாதை",
  "o.bank":"ஒரு பந்தயக் கார்",
  "t3.bank":"கேளுங்கள்: சாய்வான பாதையில் மையத்தை நோக்கிய விசையை எது தருகிறது? (செங்குத்து விசையின் கிடைக்கூறு, N sin θ.)",
  "t4.bank":"வடிவமைப்பு வேகத்தில் உராய்வு தேவையில்லை: tan θ = v² ÷ (r g) இலிருந்து θ = {th}°. மெதுவான கார்கள் சாய்வில் கீழே, வேகமானவை மேலே சறுக்க முயலும்; அப்போது உராய்வு உதவும்.",
  "t5":"கோண வேகம் ω = v ÷ r = {w} ரேடியன்/s. வேகம் மாறாது, ஆனால் திசைவேகத்தின் திசை தொடர்ந்து திரும்புகிறது, எனவே முடுக்கம் a = v² ÷ r = ω²r = {a} m/s², எப்போதும் மையத்தை நோக்கி.",
  "t6":"சாலையை θ கோணத்தில் சாய்த்தால் (பேங்கிங்), tan θ = v² ÷ (r g), செங்குத்து விசையே மையநோக்கு விசையைத் தரும்: இங்கு θ = {th}°. உராய்வு μ இருந்தால் பாதுகாப்பான வேகம் v² = r g (μ + tan θ) ÷ (1 − μ tan θ) வரை உயரும்.",
  "q5":"{r} m கயிற்றில் கட்டிய கல் மாறா வேகத்தில் {t} s-இல் {n} சுற்றுகள் சுற்றுகிறது. அதன் கோண வேகம், வேகம், மையநோக்கு முடுக்கம் காண்க.",
  "q6":"பந்தயப் பாதையில் {r} m ஆரமுள்ள வளைவு {v} m/s-க்காக வடிவமைக்கப்பட்டது. உராய்வு தேவைப்படாமல் இருக்க எந்தக் கோணத்தில் சாய்க்க வேண்டும்? (g = 9.8 m/s²)",
  "c.centre":"← வளைவின் மையம்",
  "c.steep":"உண்மைச் சாலைக்கு மிகச் சாய்வு",
  "name":"வட்ட இயக்கம்",
  "fsub":"F = மையநோக்கு விசை (N) · m = நிறை (kg) · v = வேகம் (m/s) · r = வட்டத்தின் ஆரம் (m)",
  "idea":"வட்டத்தில் இயங்க ஒரு பொருளுக்கு ஒவ்வொரு கணமும் மையத்தை நோக்கி இழுக்கும் விசை தேவை: மையநோக்கு விசை. அது இல்லாவிட்டால் பொருள் தொடுகோடு வழியே நேராகச் சென்றுவிடும். உராய்வு, இழுவிசை, ஈர்ப்பு அல்லது ஒரு சுவர் இந்த விசையைத் தரலாம்.",
  "p.m":"நிறை m","p.v":"வேகம் v","p.r":"ஆரம் r",
  "ex.car":"🚗 வளைந்த சாலையில் கார்","ex.merry":"🎠 ராட்டினம்","ex.sat":"🛰️ சுற்றுப்பாதையில் செயற்கைக்கோள்","ex.dryer":"🌀 சலவை இயந்திர உலர்த்தி",
  "o.car":"ஒரு கார்","o.merry":"ஒரு குழந்தை","o.sat":"ஒரு செயற்கைக்கோள்","o.dryer":"ஈரத் துணிக் கட்டு",
  "v.F":"மையநோக்கு விசை F","v.a":"மையம் நோக்கிய முடுக்கம் v²/r","v.g":"g அலகில் முடுக்கம்","v.T":"ஒரு சுற்றுக்கான நேரம் 2πr/v",
  "t1":"F = m × v² ÷ r = {m} × {v}² ÷ {r} = {F} N, எப்போதும் மையத்தை நோக்கி.",
  "t2":"வேகத்தை இரு மடங்காக்கினால் நான்கு மடங்கு விசை தேவை: {F4} N. அதே வேகத்தில் ஆரத்தை இரு மடங்காக்கினால் விசை பாதியாகும்.",
  "t3.car":"கேளுங்கள்: கூர்மையான வளைவுக்கு முன் வேகத்தைக் குறைக்கச் சாலைக் குறியீடுகள் ஏன் சொல்கின்றன?",
  "t3.merry":"கேளுங்கள்: குழந்தை கம்பியை விட்டுவிட்டால் எந்தப் பக்கம் செல்லும்: வெளிப்புறமா, தொடுகோடு வழியேவா?",
  "t3.sat":"கேளுங்கள்: செயற்கைக்கோளைப் பூமி எப்போதும் இழுக்கிறது. அப்படியிருந்தும் அது ஏன் கீழே விழுவதில்லை?",
  "t3.dryer":"கேளுங்கள்: துணிகள் உருளையிலேயே இருக்கின்றன, ஆனால் நீர் வெளியேறுகிறது. நீருக்கு என்ன வேறுபாடு?",
  "t4.car":"சாலையின் உராய்வு {F} N தர வேண்டும். ஈரமான அல்லது எண்ணெய் படிந்த சாலையில் உராய்வு குறைவு, அதனால் கார் வழுக்கி நேராகச் செல்லலாம். சாய்வான வளைவுகள் உதவுகின்றன.",
  "t4.merry":"கம்பி குழந்தையை {F} N விசையுடன் இழுக்க வேண்டும், அதாவது அதன் எடையின் {g} மடங்கு. இரு கைகளாலும் பிடித்துக்கொள்ளுங்கள்.",
  "t4.sat":"ஈர்ப்பு இந்த {F} N ஐத் தருகிறது. இந்த வேகத்தில் செயற்கைக்கோள் ஒவ்வொரு {min} நிமிடத்துக்கும் ஒருமுறை பூமியைச் சுற்றி விழுந்துகொண்டே இருக்கிறது.",
  "t4.dryer":"உருளையின் சுவர் துணிகளை {F} N விசையுடன் உள்நோக்கித் தள்ளுகிறது, ஆனால் நீர் துளைகள் வழியே நழுவித் தொடுகோடு வழியே பறக்கிறது.",
  "q1":"பலகையில்: {m} kg நிறையுள்ள {o} {r} m ஆரமுள்ள வட்டத்தில் {v} m/s வேகத்தில் இயங்குகிறது. எவ்வளவு மையநோக்கு விசை தேவை?",
  "q2":"{m} kg கார் {r} m ஆரமுள்ள வளைவில் {v} m/s வேகத்தில் திரும்புகிறது. சாலை எவ்வளவு உராய்வு விசை தர வேண்டும்?",
  "q3":"{r} m ஆரமுள்ள வளைவில் சாலை 1000 kg காருக்கு அதிகபட்சம் {F} N உராய்வு விசை தர முடியும். பாதுகாப்பான அதிகபட்ச வேகம் என்ன?",
  "q4":"{m} kg பந்து {r} m கயிற்றில் {v} m/s வேகத்தில் சுழல்கிறது. இழுவிசை என்ன? வேகம் இரு மடங்கானால் எவ்வளவு?",
  "s4":"இரு மடங்கு வேகம் → v² நான்கு மடங்கு → நான்கு மடங்கு விசை",
  "und.rpm":"நிமிடத்துக்கு {n} சுற்று, r = {r} m → v = {v} m/s",
  "c.car":"சாலையின் உராய்வு","c.merry":"கம்பியின் இழுப்பு","c.sat":"பூமியின் ஈர்ப்பு","c.dryer":"உருளைச் சுவரின் தள்ளல்","c.v":"வேகம் v","c.F":"விசை F"
 },
 kn:{
   "sw.in_car":"{m} kg ಕಾರು {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಒಂದು ತಿರುವಿನಲ್ಲಿ ಸುತ್ತುತ್ತದೆ, ತ್ರಿಜ್ಯ {r} m (ಕೇಂದ್ರದಿಂದ ದಾರಿಯವರೆಗೆ ಮೀಟರ್) ಇರುವ ವೃತ್ತದ ಮೇಲೆ.","sw.in_merry":"{m} kg ಮಗು {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ತಿರುಗುಮಣೆಯಲ್ಲಿ ಸುತ್ತುತ್ತದೆ, ತ್ರಿಜ್ಯ {r} m (ಕೇಂದ್ರದಿಂದ ದಾರಿಯವರೆಗೆ ಮೀಟರ್) ಇರುವ ವೃತ್ತದ ಮೇಲೆ.","sw.in_sat":"{m} kg ಉಪಗ್ರಹ {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಭೂಮಿಯನ್ನು ಸುತ್ತುತ್ತದೆ, ತ್ರಿಜ್ಯ {r} m (ಕೇಂದ್ರದಿಂದ ದಾರಿಯವರೆಗೆ ಮೀಟರ್) ಇರುವ ವೃತ್ತದ ಮೇಲೆ.","sw.in_dryer":"{m} kg ಒದ್ದೆ ಬಟ್ಟೆಗಳು ಡ್ರೈಯರ್‌ನಲ್ಲಿ {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ತಿರುಗುತ್ತವೆ, ತ್ರಿಜ್ಯ {r} m (ಕೇಂದ್ರದಿಂದ ದಾರಿಯವರೆಗೆ ಮೀಟರ್) ಇರುವ ವೃತ್ತದ ಮೇಲೆ.","sw.in_bank":"{m} kg ರೇಸಿಂಗ್ ಕಾರು {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ಇಳಿಜಾರಾದ ಹಾದಿಯಲ್ಲಿ ಸುತ್ತುತ್ತದೆ, ತ್ರಿಜ್ಯ {r} m (ಕೇಂದ್ರದಿಂದ ದಾರಿಯವರೆಗೆ ಮೀಟರ್) ಇರುವ ವೃತ್ತದ ಮೇಲೆ.","sw.in_loop":"{m} kg ಸವಾರ {v} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ವೇಗದಲ್ಲಿ ರೋಲರ್-ಕೋಸ್ಟರ್ ಕುಣಿಕೆಯಲ್ಲಿ ಸುತ್ತುತ್ತಾನೆ, ತ್ರಿಜ್ಯ {r} m (ಕೇಂದ್ರದಿಂದ ದಾರಿಯವರೆಗೆ ಮೀಟರ್) ಇರುವ ವೃತ್ತದ ಮೇಲೆ.","sw.wi_car":"(ಆ ವೇಗ ಯಾವುದೇ ನಿಜವಾದ ಕಾರು ವೇಗಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.)","sw.wi_merry":"(ಆ ವೇಗ ಯಾವುದೇ ನಿಜವಾದ ತಿರುಗುಮಣೆ ವೇಗಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.)","sw.wi_dryer":"(ಆ ವೇಗ ಯಾವುದೇ ನಿಜವಾದ ಡ್ರೈಯರ್ ವೇಗಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.)","sw.wi_bank":"(ಆ ವೇಗ ಯಾವುದೇ ನಿಜವಾದ ರೇಸಿಂಗ್ ಕಾರು ವೇಗಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.)","sw.wi_loop":"(ಆ ವೇಗ ಯಾವುದೇ ನಿಜವಾದ ರೋಲರ್ ಕೋಸ್ಟರ್ ವೇಗಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು: ಇದು ಕೇವಲ ಒಂದು \"ಒಂದು ವೇಳೆ\" ಕಲ್ಪನೆ.)","sw.pull_car":"ವೃತ್ತದಲ್ಲಿ ಸುತ್ತಲು ಏನಾದರೂ ನಿರಂತರವಾಗಿ <b>ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುತ್ತಿರಬೇಕು</b>, ಇಲ್ಲದಿದ್ದರೆ ವಸ್ತು ನೇರ ರೇಖೆಯಲ್ಲಿ ಹಾರಿಹೋಗುತ್ತದೆ. ಇಲ್ಲಿ ಅದು ರಸ್ತೆಯ ಹಿಡಿತ (ಘರ್ಷಣೆ).","sw.pull_merry":"ವೃತ್ತದಲ್ಲಿ ಸುತ್ತಲು ಏನಾದರೂ ನಿರಂತರವಾಗಿ <b>ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುತ್ತಿರಬೇಕು</b>, ಇಲ್ಲದಿದ್ದರೆ ವಸ್ತು ನೇರ ರೇಖೆಯಲ್ಲಿ ಹಾರಿಹೋಗುತ್ತದೆ. ಇಲ್ಲಿ ಅದು ಕಂಬಿಯ ಎಳೆತ.","sw.pull_sat":"ವೃತ್ತದಲ್ಲಿ ಸುತ್ತಲು ಏನಾದರೂ ನಿರಂತರವಾಗಿ <b>ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುತ್ತಿರಬೇಕು</b>, ಇಲ್ಲದಿದ್ದರೆ ವಸ್ತು ನೇರ ರೇಖೆಯಲ್ಲಿ ಹಾರಿಹೋಗುತ್ತದೆ. ಇಲ್ಲಿ ಅದು ಭೂಮಿಯ ಗುರುತ್ವ.","sw.pull_dryer":"ವೃತ್ತದಲ್ಲಿ ಸುತ್ತಲು ಏನಾದರೂ ನಿರಂತರವಾಗಿ <b>ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುತ್ತಿರಬೇಕು</b>, ಇಲ್ಲದಿದ್ದರೆ ವಸ್ತು ನೇರ ರೇಖೆಯಲ್ಲಿ ಹಾರಿಹೋಗುತ್ತದೆ. ಇಲ್ಲಿ ಅದು ಡ್ರಮ್ ಗೋಡೆಯ ತಳ್ಳುವಿಕೆ.","sw.pull_bank":"ವೃತ್ತದಲ್ಲಿ ಸುತ್ತಲು ಏನಾದರೂ ನಿರಂತರವಾಗಿ <b>ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುತ್ತಿರಬೇಕು</b>, ಇಲ್ಲದಿದ್ದರೆ ವಸ್ತು ನೇರ ರೇಖೆಯಲ್ಲಿ ಹಾರಿಹೋಗುತ್ತದೆ. ಇಲ್ಲಿ ಅದು ಒಳಕ್ಕೆ ತಳ್ಳುವ ಇಳಿಜಾರು ರಸ್ತೆ.","sw.pull_loop":"ವೃತ್ತದಲ್ಲಿ ಸುತ್ತಲು ಏನಾದರೂ ನಿರಂತರವಾಗಿ <b>ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುತ್ತಿರಬೇಕು</b>, ಇಲ್ಲದಿದ್ದರೆ ವಸ್ತು ನೇರ ರೇಖೆಯಲ್ಲಿ ಹಾರಿಹೋಗುತ್ತದೆ. ಇಲ್ಲಿ ಅದು ಹಳಿಯ ತಳ್ಳುವಿಕೆ (ಮತ್ತು ಗುರುತ್ವ).","sw.force":"ಬೇಕಾದ ಬಲ = ದ್ರವ್ಯರಾಶಿ × ವೇಗ × ವೇಗ ÷ ತ್ರಿಜ್ಯ = {m} × {v} × {v} ÷ {r} {eq} <b>{F} N</b> (ನ್ಯೂಟನ್). ಇದು ಅದರ ಮೇಲಿನ ಗುರುತ್ವದ ಎಳೆತದ {g} ಪಟ್ಟು.","sw.twiceMin":"ಎರಡು ಪಟ್ಟು ವೇಗಕ್ಕೆ <b>4 ಪಟ್ಟು</b> ಬಲ ({F4} N) ಬೇಕು. ಒಂದು ಸುತ್ತಿಗೆ {t} ನಿಮಿಷಗಳು ಬೇಕು.","sw.twiceS":"ಎರಡು ಪಟ್ಟು ವೇಗಕ್ಕೆ <b>4 ಪಟ್ಟು</b> ಬಲ ({F4} N) ಬೇಕು. ಒಂದು ಸುತ್ತಿಗೆ {t} s ಬೇಕು.","sw.loopOk":"ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸಾಕಷ್ಟು ವೇಗವಿದೆ: ಅಲ್ಲಿ ಅತಿ ಕಡಿಮೆ ಸುರಕ್ಷಿತ ವೇಗ {vm} m/s.","sw.loopSlow":"ಮೇಲ್ಭಾಗಕ್ಕೆ <b>ತುಂಬಾ ನಿಧಾನ</b>: {vm} m/s ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ಅದು ಹಳಿಯಿಂದ ಬೀಳುತ್ತದೆ, ಅದಕ್ಕೇ ನಿಜವಾದ ಕೋಸ್ಟರ್‌ಗಳಿಗೆ ಹಳಿಯ ಕೆಳಗೂ ಚಕ್ರಗಳಿರುತ್ತವೆ.","sw.x_car":"ಒದ್ದೆ ಅಥವಾ ಎಣ್ಣೆ ಇರುವ ರಸ್ತೆಯಲ್ಲಿ ಹಿಡಿತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಕಾರು ನೇರವಾಗಿ ಜಾರಬಹುದು: ತಿರುವುಗಳ ಮೊದಲೇ ವೇಗ ಕಡಿಮೆ ಮಾಡು.","sw.x_merry":"ಎರಡೂ ಕೈಗಳಿಂದ ಹಿಡಿದುಕೋ: ಬಿಟ್ಟರೆ ನೀನು ಹೊರಕ್ಕಲ್ಲ, ನೇರ ರೇಖೆಯಲ್ಲಿ ಹಾರಿಹೋಗುತ್ತೀಯ.","sw.x_satOk":"ಇದು ಸದಾ ಭೂಮಿಯ ಕಡೆಗೆ ಬೀಳುತ್ತಲೇ ಇರುತ್ತದೆ, ಆದರೆ ಪಕ್ಕಕ್ಕೆ ಎಷ್ಟು ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆಂದರೆ ಭೂಮಿಯನ್ನು ತಪ್ಪಿಸುತ್ತಲೇ ಇರುತ್ತದೆ.","sw.x_satBad":"ಎಚ್ಚರ: ಈ ಎತ್ತರದಲ್ಲಿ ನಿಜವಾದ ಉಪಗ್ರಹ ಸುಮಾರು 7,700 m/s ವೇಗದಲ್ಲಿ ಹೋಗಬೇಕು. ತುಂಬಾ ನಿಧಾನವಾದರೆ ಬೀಳುತ್ತದೆ; ತುಂಬಾ ವೇಗವಾದರೆ ಹಾರಿಹೋಗುತ್ತದೆ.","sw.x_dryer":"ಬಟ್ಟೆಗಳು ಒಳಗೇ ಉಳಿಯುತ್ತವೆ, ಆದರೆ ನೀರು ರಂಧ್ರಗಳ ಮೂಲಕ ಜಾರಿ ಹಾರಿಹೋಗುತ್ತದೆ: ಹೀಗೆಯೇ ಅವು ಒಣಗುತ್ತವೆ.","sw.x_bank":"ಹಾದಿಯನ್ನು ಇಳಿಜಾರಾಗಿಸಿದರೆ ರಸ್ತೆಯೇ ಕಾರನ್ನು ಒಳಕ್ಕೆ ತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ಹಿಡಿತ ಸಾಕು.","sw.try":"ಮಾಡಿ ನೋಡು: ವೇಗದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡಿ, ಬಲದ ಬಾಣ 4 ಪಟ್ಟು ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "ex.loop":"🎢 ರೋಲರ್ ಕೋಸ್ಟರ್ ಲಂಬ ಕುಣಿಕೆ","o.loop":"ಒಬ್ಬ ಸವಾರ","t3.loop":"ಕೇಳಿ: ಕುಣಿಕೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಸವಾರರು ಅತಿ ಭಾರ, ಮೇಲ್ಭಾಗದಲ್ಲಿ ಹಗುರ ಎಂದು ಏಕೆ ಅನುಭವಿಸುತ್ತಾರೆ? (ಕೆಳಗೆ ಹಳಿ ತೂಕವನ್ನು ಹೊರಬೇಕು ಮತ್ತು mv²/r ಕೂಡ ಕೊಡಬೇಕು.)","t4.loop":"ಲಂಬ ವೃತ್ತದಲ್ಲಿ ವೇಗ ಬದಲಾಗುತ್ತದೆ: ಎತ್ತರಕ್ಕಾಗಿ ಶಕ್ತಿ ವ್ಯಯವಾಗುತ್ತದೆ, ಹಾಗಾಗಿ ಮೇಲೆ ಹೋಗುವಾಗ ಬಂಡಿ ನಿಧಾನವಾಗುತ್ತದೆ. ಬಲಗಳನ್ನು ಕಡಿಮೆ ಇಡಲು ನಿಜದ ಕುಣಿಕೆಗಳು ಕಣ್ಣೀರ ಹನಿ ಆಕಾರದಲ್ಲಿರುತ್ತವೆ.","t7":"ಮೇಲೆ N + mg = mv²/r, ಆದ್ದರಿಂದ ಹಳಿ N = {Nt} N ನಿಂದ ತಳ್ಳುತ್ತದೆ. ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕನಿಷ್ಠ ಸುರಕ್ಷಿತ ವೇಗ √(g r) = {vmin} m/s. ಕೆಳಗೆ v = {vb} m/s ಮತ್ತು N = {Nb} N; ಇದು ನಿಮ್ಮ ತೂಕದ {gb} ಪಟ್ಟು ಅನಿಸುತ್ತದೆ.","t7f":"ತುಂಬ ನಿಧಾನ: ಮೇಲೆ mv²/r, mg ಗಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಬಂಡಿ ಹಳಿ ಬಿಡುತ್ತದೆ (ಕನಿಷ್ಠ ವೇಗ √(g r) = {vmin} m/s). ನಿಜದ ರೋಲರ್ ಕೋಸ್ಟರ್‌ಗಳಲ್ಲಿ ಹಳಿಯ ಕೆಳಗೂ ಚಕ್ರಗಳಿರುತ್ತವೆ.","q7":"{m} kg ಸವಾರ {r} m ತ್ರಿಜ್ಯದ ಲಂಬ ಕುಣಿಕೆಯ ಮೇಲ್ಭಾಗವನ್ನು {v} m/s ವೇಗದಲ್ಲಿ ದಾಟುತ್ತಾನೆ. ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕನಿಷ್ಠ ಸುರಕ್ಷಿತ ವೇಗ ಎಷ್ಟು, ಅಲ್ಲಿ ಆಸನ ಎಷ್ಟು ಬಲದಿಂದ ತಳ್ಳುತ್ತದೆ? (g = 9.8 m/s²)","c.loop":"ಲಂಬ ಕುಣಿಕೆ","c.fall":"ತುಂಬ ನಿಧಾನ: ಹಳಿ ಬಿಟ್ಟಿತು",
  "u.w":"ರೇಡಿಯನ್/s",
  "ex.bank":"🏎️ ಓರೆಯಾದ (ಬ್ಯಾಂಕಿಂಗ್) ರೇಸ್ ಟ್ರ್ಯಾಕ್",
  "o.bank":"ಒಂದು ರೇಸಿಂಗ್ ಕಾರು",
  "t3.bank":"ಕೇಳಿ: ಓರೆಯಾದ ಟ್ರ್ಯಾಕ್‌ನಲ್ಲಿ ಕೇಂದ್ರದ ಕಡೆಗೆ ಬಲವನ್ನು ಯಾವುದು ನೀಡುತ್ತದೆ? (ಲಂಬ ಪ್ರತಿಕ್ರಿಯಾ ಬಲದ ಅಡ್ಡ ಭಾಗ, N sin θ.)",
  "t4.bank":"ವಿನ್ಯಾಸ ವೇಗದಲ್ಲಿ ಘರ್ಷಣೆ ಬೇಕಿಲ್ಲ: tan θ = v² ÷ (r g) ಯಿಂದ θ = {th}°. ನಿಧಾನದ ಕಾರುಗಳು ಇಳಿಜಾರಿನಲ್ಲಿ ಕೆಳಗೆ, ವೇಗದವು ಮೇಲಕ್ಕೆ ಜಾರಲು ನೋಡುತ್ತವೆ; ಆಗ ಘರ್ಷಣೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  "t5":"ಕೋನೀಯ ವೇಗ ω = v ÷ r = {w} ರೇಡಿಯನ್/s. ಜವ ಬದಲಾಗದು, ಆದರೆ ವೇಗದ ದಿಕ್ಕು ಸತತವಾಗಿ ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ವೇಗೋತ್ಕರ್ಷ a = v² ÷ r = ω²r = {a} m/s², ಯಾವಾಗಲೂ ಕೇಂದ್ರದ ಕಡೆಗೆ.",
  "t6":"ರಸ್ತೆಯನ್ನು θ ಕೋನದಲ್ಲಿ ಓರೆಗೊಳಿಸಿದರೆ (ಬ್ಯಾಂಕಿಂಗ್), tan θ = v² ÷ (r g), ಲಂಬ ಪ್ರತಿಕ್ರಿಯಾ ಬಲವೇ ಕೇಂದ್ರಾಭಿಮುಖ ಬಲ ನೀಡುತ್ತದೆ: ಇಲ್ಲಿ θ = {th}°. ಘರ್ಷಣೆ μ ಇದ್ದರೆ ಸುರಕ್ಷಿತ ವೇಗ v² = r g (μ + tan θ) ÷ (1 − μ tan θ) ವರೆಗೆ ಏರುತ್ತದೆ.",
  "q5":"{r} m ದಾರಕ್ಕೆ ಕಟ್ಟಿದ ಕಲ್ಲು ಸ್ಥಿರ ಜವದಲ್ಲಿ {t} s ನಲ್ಲಿ {n} ಸುತ್ತು ತಿರುಗುತ್ತದೆ. ಅದರ ಕೋನೀಯ ವೇಗ, ಜವ ಮತ್ತು ಕೇಂದ್ರಾಭಿಮುಖ ವೇಗೋತ್ಕರ್ಷ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ರೇಸ್ ಟ್ರ್ಯಾಕ್‌ನಲ್ಲಿ {r} m ತ್ರಿಜ್ಯದ ತಿರುವು {v} m/s ಗಾಗಿ ವಿನ್ಯಾಸಗೊಂಡಿದೆ. ಘರ್ಷಣೆ ಬೇಕಾಗದಂತೆ ಅದನ್ನು ಯಾವ ಕೋನದಲ್ಲಿ ಓರೆಗೊಳಿಸಬೇಕು? (g = 9.8 m/s²)",
  "c.centre":"← ತಿರುವಿನ ಕೇಂದ್ರ",
  "c.steep":"ನಿಜ ರಸ್ತೆಗೆ ತುಂಬಾ ಕಡಿದು",
  "name":"ವೃತ್ತೀಯ ಚಲನೆ",
  "fsub":"F = ಕೇಂದ್ರಾಭಿಮುಖ ಬಲ (N) · m = ರಾಶಿ (kg) · v = ವೇಗ (m/s) · r = ವೃತ್ತದ ತ್ರಿಜ್ಯ (m)",
  "idea":"ವೃತ್ತದಲ್ಲಿ ಚಲಿಸಲು ವಸ್ತುವಿಗೆ ಪ್ರತಿ ಕ್ಷಣವೂ ಕೇಂದ್ರದ ಕಡೆಗೆ ಎಳೆಯುವ ಬಲ ಬೇಕು: ಕೇಂದ್ರಾಭಿಮುಖ ಬಲ. ಅದಿಲ್ಲದಿದ್ದರೆ ವಸ್ತು ಸ್ಪರ್ಶಕದ ಉದ್ದಕ್ಕೂ ನೇರವಾಗಿ ಹೋಗುತ್ತದೆ. ಘರ್ಷಣೆ, ಎಳೆತ, ಗುರುತ್ವ ಅಥವಾ ಒಂದು ಗೋಡೆ ಈ ಬಲವನ್ನು ಕೊಡಬಹುದು.",
  "p.m":"ರಾಶಿ m","p.v":"ವೇಗ v","p.r":"ತ್ರಿಜ್ಯ r",
  "ex.car":"🚗 ಬಾಗಿದ ರಸ್ತೆಯಲ್ಲಿ ಕಾರು","ex.merry":"🎠 ತಿರುಗುವ ತೊಟ್ಟಿಲು","ex.sat":"🛰️ ಕಕ್ಷೆಯಲ್ಲಿ ಉಪಗ್ರಹ","ex.dryer":"🌀 ವಾಷಿಂಗ್ ಮೆಷಿನ್ ಡ್ರೈಯರ್",
  "o.car":"ಒಂದು ಕಾರು","o.merry":"ಒಂದು ಮಗು","o.sat":"ಒಂದು ಉಪಗ್ರಹ","o.dryer":"ಒದ್ದೆ ಬಟ್ಟೆಗಳ ಕಟ್ಟು",
  "v.F":"ಕೇಂದ್ರಾಭಿಮುಖ ಬಲ F","v.a":"ಕೇಂದ್ರದ ಕಡೆಗೆ ವೇಗೋತ್ಕರ್ಷ v²/r","v.g":"g ಯಲ್ಲಿ ವೇಗೋತ್ಕರ್ಷ","v.T":"ಒಂದು ಸುತ್ತಿನ ಸಮಯ 2πr/v",
  "t1":"F = m × v² ÷ r = {m} × {v}² ÷ {r} = {F} N, ಯಾವಾಗಲೂ ಕೇಂದ್ರದ ಕಡೆಗೆ.",
  "t2":"ವೇಗವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ನಾಲ್ಕರಷ್ಟು ಬಲ ಬೇಕು: {F4} N. ಅದೇ ವೇಗದಲ್ಲಿ ತ್ರಿಜ್ಯವನ್ನು ಎರಡರಷ್ಟು ಮಾಡಿದರೆ ಬಲ ಅರ್ಧವಾಗುತ್ತದೆ.",
  "t3.car":"ಕೇಳಿ: ತೀಕ್ಷ್ಣ ತಿರುವಿನ ಮೊದಲು ವೇಗ ಕಡಿಮೆ ಮಾಡಲು ರಸ್ತೆ ಫಲಕಗಳು ಏಕೆ ಹೇಳುತ್ತವೆ?",
  "t3.merry":"ಕೇಳಿ: ಮಗು ಸರಳನ್ನು ಬಿಟ್ಟರೆ ಎತ್ತ ಹೋಗುತ್ತದೆ: ಹೊರಕ್ಕೆ, ಅಥವಾ ಸ್ಪರ್ಶಕದ ಉದ್ದಕ್ಕೆ?",
  "t3.sat":"ಕೇಳಿ: ಉಪಗ್ರಹವನ್ನು ಭೂಮಿ ಸದಾ ಎಳೆಯುತ್ತಿರುತ್ತದೆ. ಆದರೂ ಅದು ಏಕೆ ಕೆಳಗೆ ಬೀಳುವುದಿಲ್ಲ?",
  "t3.dryer":"ಕೇಳಿ: ಬಟ್ಟೆಗಳು ಡ್ರಮ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತವೆ, ಆದರೆ ನೀರು ಹೊರಹೋಗುತ್ತದೆ. ನೀರಿಗೆ ಏನು ಭಿನ್ನ?",
  "t4.car":"ರಸ್ತೆಯ ಘರ್ಷಣೆ {F} N ಕೊಡಬೇಕು. ಒದ್ದೆ ಅಥವಾ ಎಣ್ಣೆಯಿರುವ ರಸ್ತೆಯಲ್ಲಿ ಘರ್ಷಣೆ ಕಡಿಮೆ, ಹಾಗಾಗಿ ಕಾರು ಜಾರಿ ನೇರವಾಗಿ ಹೋಗಬಹುದು. ಇಳಿಜಾರಾಗಿ ಕಟ್ಟಿದ ತಿರುವುಗಳು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
  "t4.merry":"ಸರಳು ಮಗುವನ್ನು {F} N ಬಲದಿಂದ ಎಳೆಯಬೇಕು, ಅಂದರೆ ಅದರ ತೂಕದ {g} ಪಟ್ಟು. ಎರಡೂ ಕೈಗಳಿಂದ ಹಿಡಿದುಕೊಳ್ಳಿ.",
  "t4.sat":"ಗುರುತ್ವ ಈ {F} N ಕೊಡುತ್ತದೆ. ಈ ವೇಗದಲ್ಲಿ ಉಪಗ್ರಹ ಪ್ರತಿ {min} ನಿಮಿಷಕ್ಕೆ ಒಮ್ಮೆ ಭೂಮಿಯ ಸುತ್ತ ಬೀಳುತ್ತಲೇ ಇರುತ್ತದೆ.",
  "t4.dryer":"ಡ್ರಮ್‌ನ ಗೋಡೆ ಬಟ್ಟೆಗಳನ್ನು {F} N ಬಲದಿಂದ ಒಳಕ್ಕೆ ತಳ್ಳುತ್ತದೆ, ಆದರೆ ನೀರು ರಂಧ್ರಗಳ ಮೂಲಕ ಜಾರಿ ಸ್ಪರ್ಶಕದ ಉದ್ದಕ್ಕೆ ಹಾರುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m} kg ರಾಶಿಯ {o} {r} m ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ {v} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಎಷ್ಟು ಕೇಂದ್ರಾಭಿಮುಖ ಬಲ ಬೇಕು?",
  "q2":"{m} kg ಕಾರು {r} m ತ್ರಿಜ್ಯದ ತಿರುವನ್ನು {v} m/s ವೇಗದಲ್ಲಿ ತಿರುಗುತ್ತದೆ. ರಸ್ತೆ ಎಷ್ಟು ಘರ್ಷಣ ಬಲ ಕೊಡಬೇಕು?",
  "q3":"{r} m ತ್ರಿಜ್ಯದ ತಿರುವಿನಲ್ಲಿ ರಸ್ತೆ 1000 kg ಕಾರಿಗೆ ಗರಿಷ್ಠ {F} N ಘರ್ಷಣ ಬಲ ಕೊಡಬಲ್ಲದು. ಸುರಕ್ಷಿತ ಗರಿಷ್ಠ ವೇಗ ಎಷ್ಟು?",
  "q4":"{m} kg ಚೆಂಡು {r} m ದಾರಕ್ಕೆ ಕಟ್ಟಿ {v} m/s ವೇಗದಲ್ಲಿ ಸುತ್ತುತ್ತದೆ. ಎಳೆತ ಎಷ್ಟು? ವೇಗ ಎರಡರಷ್ಟಾದರೆ ಎಷ್ಟು?",
  "s4":"ಎರಡರಷ್ಟು ವೇಗ → v² ನಾಲ್ಕರಷ್ಟು → ನಾಲ್ಕರಷ್ಟು ಬಲ",
  "und.rpm":"ನಿಮಿಷಕ್ಕೆ {n} ಸುತ್ತು, r = {r} m → v = {v} m/s",
  "c.car":"ರಸ್ತೆಯ ಘರ್ಷಣೆ","c.merry":"ಸರಳಿನ ಎಳೆತ","c.sat":"ಭೂಮಿಯ ಗುರುತ್ವ","c.dryer":"ಡ್ರಮ್ ಗೋಡೆಯ ತಳ್ಳುವಿಕೆ","c.v":"ವೇಗ v","c.F":"ಬಲ F"
 }
},
kw:{
  en:{law:["circular motion","centripetal","mv²/r","mv^2/r","in a circle","round a circle","going round"],
    ex:{loop:["roller coaster", "vertical loop", "loop-the-loop", "vertical circle"],car:["curved road","road curve","round a bend","bend in the road","sharp bend","car turning"],merry:["merry-go-round","merry go round","carousel","roundabout ride"],sat:["satellite","orbit radius","orbital speed"],dryer:["spin dryer","washing machine","dryer","spin cycle"],bank:["banked","banking","race track","velodrome"]},
    param:{m:["mass"],v:["speed"],r:["radius"]},cb:["banked","banking","race track","velodrome","centripetal","circular motion","merry-go-round","merry go round","spin dryer","washing machine","curved road"]},
  es:{law:["movimiento circular","fuerza centrípeta","centrípeta","en círculo"],
    ex:{loop:["montaña rusa", "rizo vertical", "círculo vertical"],car:["curva de la carretera","curva cerrada","coche en una curva"],merry:["tiovivo","carrusel","calesita"],sat:["satélite","velocidad orbital"],dryer:["centrifugado","lavadora","secadora"],bank:["peralte","peraltad","velódromo"]},
    param:{m:["masa"],v:["rapidez","velocidad"],r:["radio"]},cb:["peralte","peraltad","velódromo","centrípeta","movimiento circular","tiovivo","carrusel","centrifugado","lavadora"]},
  hi:{law:["वृत्तीय गति","अभिकेंद्र","अभिकेन्द्र","वृत्ताकार पथ"],
    ex:{loop:["रोलर कोस्टर", "ऊर्ध्वाधर लूप", "ऊर्ध्वाधर वृत्त"],car:["घुमावदार सड़क","सड़क का मोड़","तीखा मोड़"],merry:["गोल झूला","मेरी-गो-राउंड","हिंडोला","चकरी"],sat:["उपग्रह","उपग्रह की चाल"],dryer:["वॉशिंग मशीन","ड्रायर"],bank:["ढलवाँ","बैंकिंग","रेस ट्रैक"]},
    param:{m:["द्रव्यमान"],v:["चाल","वेग"],r:["त्रिज्या"]},cb:["ढलवाँ","बैंकिंग","रेस ट्रैक","अभिकेंद्र","अभिकेन्द्र","वृत्तीय गति","गोल झूला","वॉशिंग मशीन","घुमावदार सड़क"]},
  te:{law:["వృత్తాకార చలన","వృత్తీయ చలన","అభికేంద్ర"],
    ex:{loop:["రోలర్ కోస్టర్", "నిలువు లూప్", "నిలువు వృత్త"],car:["వంపు రోడ్డు","రోడ్డు మలుపు","పదునైన మలుపు"],merry:["రంగులరాట్నం","రంగుల రాట్నం"],sat:["ఉపగ్రహ వేగం","కక్ష్య వ్యాసార్ధం"],dryer:["వాషింగ్ మెషిన","డ్రయ్యర"],bank:["బ్యాంకింగ్","వాలుగా ఉన్న","రేస్ ట్రాక్"]},
    param:{m:["ద్రవ్యరాశి"],v:["వేగం"],r:["వ్యాసార్ధం"]},cb:["బ్యాంకింగ్","వాలుగా ఉన్న","రేస్ ట్రాక్","అభికేంద్ర","వృత్తాకార చలన","రంగులరాట్నం","వాషింగ్ మెషిన","వంపు రోడ్డు"]},
  ta:{law:["வட்ட இயக்க","மையநோக்கு","மைய நோக்கு"],
    ex:{loop:["ரோலர் கோஸ்டர்", "செங்குத்து வளைய", "செங்குத்து வட்ட"],car:["வளைந்த சாலை","சாலை வளைவு","கூர்மையான வளைவு"],merry:["ராட்டின","குடை ராட்டின"],sat:["செயற்கைக்கோள் வேக","சுற்றுப்பாதை ஆர"],dryer:["சலவை இயந்திர","உலர்த்தி"],bank:["பேங்கிங்","சாய்வான","பந்தயப் பாதை"]},
    param:{m:["நிறை"],v:["வேகம்"],r:["ஆரம்"]},cb:["பேங்கிங்","சாய்வான","பந்தயப் பாதை","மையநோக்கு","மைய நோக்கு","வட்ட இயக்க","ராட்டின","சலவை இயந்திர","வளைந்த சாலை"]},
  kn:{law:["ವೃತ್ತೀಯ ಚಲನ","ಕೇಂದ್ರಾಭಿಮುಖ"],
    ex:{loop:["ರೋಲರ್ ಕೋಸ್ಟರ್", "ಲಂಬ ಕುಣಿಕೆ", "ಲಂಬ ವೃತ್ತ"],car:["ಬಾಗಿದ ರಸ್ತೆ","ರಸ್ತೆಯ ತಿರುವು","ತೀಕ್ಷ್ಣ ತಿರುವು"],merry:["ತಿರುಗುವ ತೊಟ್ಟಿಲು","ಮೆರ್ರಿ-ಗೋ-ರೌಂಡ"],sat:["ಉಪಗ್ರಹ","ಕಕ್ಷೆಯ ತ್ರಿಜ್ಯ"],dryer:["ವಾಷಿಂಗ್ ಮೆಷಿನ","ಡ್ರೈಯರ"],bank:["ಬ್ಯಾಂಕಿಂಗ್","ಓರೆಯಾದ","ರೇಸ್ ಟ್ರ್ಯಾಕ್"]},
    param:{m:["ರಾಶಿ"],v:["ವೇಗ"],r:["ತ್ರಿಜ್ಯ"]},cb:["ಬ್ಯಾಂಕಿಂಗ್","ಓರೆಯಾದ","ರೇಸ್ ಟ್ರ್ಯಾಕ್","ಕೇಂದ್ರಾಭಿಮುಖ","ವೃತ್ತೀಯ ಚಲನ","ತಿರುಗುವ ತೊಟ್ಟಿಲು","ವಾಷಿಂಗ್ ಮೆಷಿನ","ಬಾಗಿದ ರಸ್ತೆ"]}
}
});
})(window.TB);
