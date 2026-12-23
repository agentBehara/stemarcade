// Elastic & Inelastic Collisions (e = speed of separation ÷ speed of approach) — STEM Arcade Teacher Board topic. One file = one topic:
// scene, numbers, talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='collisions', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const IDS=['carrom','cradle','crash','bounce'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'carrom';
const E_RE=/(?:\be\s*=\s*|restitu\S*\s*(?:of\s*|de\s*|=\s*)?|गुणांक\s*|గుణకం\s*|குணகம்\s*|ಗುಣಾಂಕ\s*)(0?\.\d+|0|1(?:\.0+)?)(?![\d.])/;
const GRAM_RE=/(\d+(?:\.\d+)?)\s*(?:ग्राम|గ్రాము|గ్రాం|கிராம்|ಗ್ರಾಂ|gramos)/g;   // grams in native words (the shared parser knows kg words only)
const J=x=>fmt(x,Math.abs(x)<0.01&&x!==0?4:undefined);
TB.topic({
id:ID, subj:'phy', ord:7.2, short:"e = (v₂ − v₁) ÷ (u₁ − u₂)",
hint:['mass','speed'],
route:[{re:'restitu|elastic|elástic|newton.?s cradle', kw:'cb', s:14}],   // restitution / elastic / cradle / bounce words beat Momentum ("collision", carrom), Impulse ("car crash") and GP ("bounce")
formula:'m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ · e = (v₂ − v₁) ÷ (u₁ − u₂)',
params:{ m1:{l:'p.m1',u:'kg',min:0.001,max:5000,step:0.001,kind:'mass'}, u1:{l:'p.u1',u:'m/s',min:-30,max:30,step:0.1,kind:'speed'},
         m2:{l:'p.m2',u:'kg',min:0.001,max:1000000,step:0.001,kind:'mass'}, u2:{l:'p.u2',u:'m/s',min:-30,max:30,step:0.1,kind:'speed'},
         e:{l:'p.e',u:'',min:0,max:1,step:0.01} },
examples:[
  {id:'carrom',set:{m1:0.015,u1:2,m2:0.005,u2:0,e:0.8}},
  {id:'cradle',set:{m1:0.1,u1:0.6,m2:0.1,u2:0,e:1}},
  {id:'crash',set:{m1:1200,u1:14,m2:1000,u2:0,e:0.1}},
  {id:'bounce',set:{m1:0.06,u1:5,m2:1000000,u2:0,e:0.75}}
],
calc(p){ const m1=Math.max(+p.m1||0.001,1e-6), m2=Math.max(+p.m2||0.001,1e-6), u1=+p.u1||0, u2=+p.u2||0, e=clamp(isFinite(+p.e)?+p.e:1,0,1), M=m1+m2;
  const P=m1*u1+m2*u2, hit=u1>u2, vc=P/M;
  const v1=hit?(P-m2*e*(u1-u2))/M:u1, v2=hit?v1+e*(u1-u2):u2;
  const K0=0.5*m1*u1*u1+0.5*m2*u2*u2, K1=0.5*m1*v1*v1+0.5*m2*v2*v2, L=Math.max(K0-K1,0), pct=K0>0?L/K0*100:0, Lst=K0-0.5*M*vc*vc;
  return {P,hit,v1,v2,K0,K1,L,pct,vc,Lst:Math.max(Lst,0),e,app:u1-u2,sep:v2-v1}; },
vals(p,r,ex){ return [[tx('v.v1'),fmt(r.v1)+' m/s'],[tx('v.v2'),fmt(r.v2)+' m/s'],[tx('v.P'),fmt(r.P)+' kg·m/s'],[tx('v.K'),J(r.K0)+' J → '+J(r.K1)+' J'],[tx('v.L'),J(r.L)+' J ('+fmt(r.pct)+'%)']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(Math.abs(x)-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const sg=v=>{ const s=fmt(v); return s.replace('-','−'); }, br=v=>v<0?'('+sg(v)+')':sg(v), ms=m=>m<1?fmt(m*1000)+' g':fmt(m)+' kg';
  const u1=sg(p.u1), mv=v=>Math.abs(v)<1e-9?S('mvStill'):v<0?S('mvBack',{s:sg(-v)}):S('mvFwd',{s:sg(v)});
  out.push(S(id,{m1:ms(p.m1),m2:ms(p.m2),u1,mv:mv(p.u2)})+' '+S('bnc',{e:fmt(r.e)}));
  out.push(S('idea'));
  if(!r.hit){ out.push(S('noHit')); out.push(S('tryHit')); return out; }
  out.push(S('mom',{m1:fmt(p.m1),u1:br(p.u1),m2:fmt(p.m2),u2:br(p.u2),e:eq(pr(fmt(p.m1))*p.u1+pr(fmt(p.m2))*p.u2,J(r.P).replace('-','')),P:J(r.P).replace('-','−')}));
  if(r.e<=0) out.push(S('stick',{a:fmt(r.app),v:sg(r.v1)}));
  else out.push(S(r.v1<-1e-9||r.v2<-1e-9?'apartNeg':'apart',{a:fmt(r.app),e:fmt(r.e),q:eq(r.e*pr(fmt(r.app)),fmt(r.sep)),s:fmt(r.sep),v1:sg(r.v1),v2:sg(r.v2)}));
  const extra=id==='crash'?(r.e<1?S('crumple'):''):id==='bounce'?S('drop',{h:fmt(r.e*r.e*100)}):'';
  out.push((r.e>=1?S('keep',{k:J(r.K0)}):S('lost',{k0:J(r.K0),k1:J(r.K1),pc:fmt(r.pct)}))+(extra?' '+extra:''));
  const big={carrom:p.m1>1||p.m2>1,cradle:p.m1>5||p.m2>5,crash:p.m1<200||p.m2<200||p.m1>40000,bounce:p.m1>20}[id];
  if(big) out.push(S('big_'+id));
  out.push(S(r.e>0?'tryStick':'tryEl'));
  return out; },
talk(p,r,ex){ const id=idOf(ex);
  const t2=!r.hit?'t2n':r.e>=0.995?'t2el':r.e<=0.005?'t2in':'t2';
  return [tx('t1',{m1:fmt(p.m1),u1:fmt(p.u1),m2:fmt(p.m2),u2:fmt(p.u2),P:fmt(r.P),v1:fmt(r.v1),v2:fmt(r.v2)}),
    tx(t2,{e:fmt(r.e),app:fmt(r.app),sep:fmt(r.sep),K0:J(r.K0),K1:J(r.K1),pct:fmt(r.pct),v:fmt(r.vc)}),
    tx('t3',{v:fmt(r.vc),L:J(r.Lst)}),
    tx('t4.'+id,{v1:fmt(r.v1),v2:fmt(r.v2),L:J(r.L),h:fmt(100*r.e*r.e),e2:fmt(r.e*r.e)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, P=4, f=done?1:((t%P)/P), s=clamp((f-0.45)/0.45,-1,1);   // s<0 before the hit, s>0 after
  const vmax=Math.max(Math.abs(p.u1),Math.abs(p.u2),Math.abs(r.v1),Math.abs(r.v2),1e-9), k=190/vmax;
  const rad=m=>clamp(14+10*Math.log10(Math.max(m,1e-3)/1e-3)/2,12,46);
  let R1=rad(p.m1), R2=rad(p.m2);
  if(id==='carrom') sky(c,W,H,'#d7b47a','#c69c5d'); else if(id==='crash') sky(c,W,H,'#90caf9','#e3f2fd'); else if(id==='bounce') sky(c,W,H,'#b39ddb','#ede7f6'); else sky(c,W,H);
  const before=s<0||!r.hit, vel1=before?p.u1:r.v1, vel2=before?p.u2:r.v2, ss=r.hit?s:(f*2-1);
  if(id==='bounce'){
    // vertical: the ball (1) falls onto the floor (2); downwards is positive
    const fy=470; c.fillStyle='#8d6e63'; c.fillRect(0,fy,620,70); c.fillStyle='#6d4c41'; for(let x=0;x<620;x+=60) c.fillRect(x,fy,3,70);
    const y=clamp(fy-R1+vel1*ss*k*(r.hit?1:0)+(r.hit?0:-200+vel1*ss*k),40,fy-R1+(s===0?4:0));
    c.fillStyle='#c0ca33'; c.beginPath(); c.ellipse(300,y,R1*(Math.abs(s)<0.04?1.15:1),R1*(Math.abs(s)<0.04?0.85:1),0,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(300,y,R1*0.7,-0.6,0.6); c.stroke();
    if(Math.abs(vel1)>1e-6) arrow(c,350,y,350,y+clamp(vel1*k*0.4,-120,120),THEME.vel,null,4);
    label(c,(before?'u₁ = ':'v₁ = ')+fmt(vel1)+' m/s',440,clamp(y,30,440),THEME.vel,15);
    const hU=clamp(260,0,400), hD=hU*r.e*r.e; c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(160,fy-hU); c.lineTo(240,fy-hU); c.moveTo(160,fy-hD); c.lineTo(240,fy-hD); c.stroke(); c.setLineDash([]);
    label(c,tx('c.drop'),120,fy-hU,ink,13); label(c,tx('c.rise',{p:fmt(100*r.e*r.e)}),120,clamp(fy-hD-18,30,fy-14),THEME.good,13);
  } else {
    const gy=id==='cradle'?400:id==='crash'?400:300, X=300;
    if(id==='carrom'){ c.fillStyle='#f3d9a4'; rr(c,20,90,580,420,8); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=14; c.strokeRect(20,90,580,420); c.fillStyle='#212121'; [[34,104],[586,104],[34,496],[586,496]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,16,0,7); c.fill(); }); c.strokeStyle='#8d6e63'; c.lineWidth=2; c.beginPath(); c.arc(310,300,60,0,7); c.stroke(); }
    if(id==='crash'){ c.fillStyle='#616161'; c.fillRect(0,gy+20,620,120); c.fillStyle='#fff'; for(let x=0;x<620;x+=70) c.fillRect(x,gy+70,36,5); }
    if(id==='cradle'){ R2=R1=clamp(R1,16,30); }
    const mid=id==='cradle'?3:0, d=id==='cradle'?2*R1:0;
    const cw1=clamp(R1*4,90,140), cw2=clamp(R2*4,90,140), h1=id==='crash'?cw1/2:R1, h2=id==='crash'?cw2/2:R2;   // half-widths at the moment of contact
    const x1c=X-mid*d/2-h1, x2c=X+mid*d/2+h2;
    const x1=clamp(x1c+vel1*ss*k*(r.hit?1:0)+(r.hit?0:-120+vel1*ss*k*0.5),h1+10,600-h1), x2=clamp(x2c+vel2*ss*k*(r.hit?1:0)+(r.hit?0:120+vel2*ss*k*0.5),h2+10,600-h2);
    if(id==='cradle'){ const top=150; c.strokeStyle='#90a4ae'; c.lineWidth=8; c.beginPath(); c.moveTo(60,top); c.lineTo(540,top); c.stroke();
      const balls=[[x1,x1c,R1,'#cfd8dc']]; for(let i=0;i<mid;i++) balls.push([X-mid*d/2+R1+i*d,X-mid*d/2+R1+i*d,R1,'#b0bec5']); balls.push([x2,x2c,R2,'#cfd8dc']);
      balls.forEach(([bx,b0,rb,col])=>{ const L=gy-top, dx=bx-b0, by=top+Math.sqrt(Math.max(L*L-dx*dx,1)); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(b0,top); c.lineTo(bx,by); c.stroke();
        const g=c.createRadialGradient(bx-rb/3,by-rb/3,2,bx,by,rb); g.addColorStop(0,'#fff'); g.addColorStop(1,col==='#cfd8dc'?'#607d8b':'#78909c'); c.fillStyle=g; c.beginPath(); c.arc(bx,by,rb,0,7); c.fill(); });
    } else if(id==='crash'){ const car=(x,w,col,dir)=>{ c.fillStyle=col; rr(c,x-w/2,gy-34,w,40,8); c.fill(); rr(c,x-w/3,gy-62,w*0.62,32,8); c.fill(); c.fillStyle='#b3e5fc'; c.fillRect(x-w/4,gy-56,w*0.2,22); c.fillRect(x+w*0.02,gy-56,w*0.2,22); c.fillStyle='#212121'; [x-w/3,x+w/3].forEach(wx=>{ c.beginPath(); c.arc(wx,gy+8,13,0,7); c.fill(); }); };
      car(x1,cw1,'#1e88e5'); car(x2,cw2,'#e53935');
      if(r.hit&&Math.abs(s)<0.25){ c.strokeStyle=THEME.gold; c.lineWidth=3; for(let i=0;i<8;i++){ const a=i*0.8; c.beginPath(); c.moveTo(X+Math.cos(a)*10,gy-30+Math.sin(a)*10); c.lineTo(X+Math.cos(a)*40,gy-30+Math.sin(a)*40); c.stroke(); } }
    } else { c.fillStyle='#fff8e1'; c.beginPath(); c.arc(x1,gy,R1,0,7); c.fill(); c.strokeStyle='#e53935'; c.lineWidth=3; c.beginPath(); c.arc(x1,gy,R1*0.6,0,7); c.stroke();
      c.fillStyle='#212121'; c.beginPath(); c.arc(x2,gy,R2,0,7); c.fill(); c.strokeStyle='#ffca28'; c.lineWidth=2; c.beginPath(); c.arc(x2,gy,R2*0.6,0,7); c.stroke(); }
    const ay=id==='cradle'?gy+70:id==='crash'?gy-110:gy-70;
    const bx1=id==='cradle'?x1:x1, bx2=x2;
    if(Math.abs(vel1)>1e-6) arrow(c,bx1,ay,bx1+clamp(vel1*k*0.4,-110,110),ay,THEME.vel,null,4);
    if(Math.abs(vel2)>1e-6) arrow(c,bx2,ay-24,bx2+clamp(vel2*k*0.4,-110,110),ay-24,THEME.force,null,4);
    label(c,(before?'u₁ = ':'v₁ = ')+fmt(vel1)+' m/s',clamp(bx1,70,540),ay+26,THEME.vel,14);
    label(c,(before?'u₂ = ':'v₂ = ')+fmt(vel2)+' m/s',clamp(bx2,70,540),ay-50,THEME.force,14);
  }
  label(c,tx(!r.hit?'c.miss':before?'c.before':'c.after'),300,26,ink,15);
  // kinetic energy bars: before / after / lost
  const bx=650, by=500, bh=250, Km=Math.max(r.K0,r.K1,1e-12); c.fillStyle=THEME.panel; rr(c,bx-20,by-bh-70,310,bh+110,12); c.fill();
  const k1a=0.5*p.m1*p.u1*p.u1, k2a=0.5*p.m2*p.u2*p.u2, k1b=0.5*p.m1*r.v1*r.v1, k2b=0.5*p.m2*r.v2*r.v2, grow=done?1:clamp(f/0.9,0,1);
  [[k1a,k2a,'c.kb'],[k1b,k2b,'c.ka'],[r.L,0,'c.kl']].forEach(([a,b,key],i)=>{ const x0=bx+10+i*95, ha=bh*a/Km*(i?grow:1), hb=bh*b/Km*(i?grow:1);
    c.fillStyle=i===2?THEME.fric:THEME.vel; c.fillRect(x0,by-ha,60,ha); if(i<2){ c.fillStyle=THEME.force; c.fillRect(x0,by-ha-hb,60,hb); }
    c.save(); c.font='800 13px '+CF; c.fillStyle=ink; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx(key),x0+30,by+8,90); c.restore();
    label(c,J(a+b)+' J',x0+30,Math.max(by-ha-hb-16,by-bh-40),i===2?THEME.fric:ink,12); });
  c.save(); c.font='700 12px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='top'; c.fillText(tx('c.ke'),bx-8,by-bh-62,290); c.restore();
  readout(c,['e = (v₂ − v₁) ÷ (u₁ − u₂) = '+fmt(r.e),'v₁ = '+fmt(r.v1)+' m/s  ·  v₂ = '+fmt(r.v2)+' m/s','p = '+fmt(r.P)+' kg·m/s'],W-380,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{m1:fmt(p.m1),u1:fmt(p.u1),m2:fmt(p.m2),u2:fmt(p.u2),e:fmt(r.e)}),
    steps:[`m₁u₁ + m₂u₂ = ${fmt(p.m1)} × ${fmt(p.u1)} + ${fmt(p.m2)} × ${fmt(p.u2)} = ${fmt(r.P)} kg·m/s`,`v₂ − v₁ = e(u₁ − u₂) = ${fmt(r.e)} × ${fmt(r.app)} = ${fmt(r.hit?r.sep:0)} m/s`,`v₁ = ${fmt(r.v1)} m/s, v₂ = ${fmt(r.v2)} m/s`,`ΔKE = ${J(r.K0)} − ${J(r.K1)} = ${J(r.L)} J`],
    ans:`v₁ = ${fmt(r.v1)} m/s, v₂ = ${fmt(r.v2)} m/s, ΔKE = ${J(r.L)} J`};
  const a=pick([2,3,4]), b=pick([1,2,3]), u=pick([3,6,9,12]), vc=a*u/(a+b);
  const q2={q:tx('q2',{a,b,u}),steps:[`v = m₁u ÷ (m₁ + m₂) = ${a} × ${u} ÷ ${a+b} = ${fmt(vc)} m/s`,`ΔKE = ½ × ${a} × ${u}² − ½ × ${a+b} × ${fmt(vc)}²`],ans:`v = ${fmt(vc)} m/s, ΔKE = ${fmt(0.5*a*u*u-0.5*(a+b)*vc*vc)} J`};
  const m=pick([1,2,3]), n=pick([1,2,3,4]), w=pick([2,4,6]);
  const q3={q:tx('q3',{m,n,w}),steps:['v₁ = (m₁ − m₂)u ÷ (m₁ + m₂) · v₂ = 2m₁u ÷ (m₁ + m₂)',`v₁ = ${m-n} × ${w} ÷ ${m+n} · v₂ = ${2*m} × ${w} ÷ ${m+n}`],ans:`v₁ = ${fmt((m-n)*w/(m+n))} m/s, v₂ = ${fmt(2*m*w/(m+n))} m/s`};
  const [h,h2]=pick([[1,0.64],[2,0.5],[1.25,0.8],[5,1.8],[0.9,0.4],[4,2.56]]);
  const q4={q:tx('q4',{h,h2}),steps:['e = v′ ÷ v = √(2gh₂) ÷ √(2gh) = √(h₂ ÷ h)',`e = √(${h2} ÷ ${h})`],ans:`e = ${fmt(Math.sqrt(h2/h))}`};
  return [cur,q2,q3,q4];
},
parse(q,nums,setP,x){
  let g; GRAM_RE.lastIndex=0; while((g=GRAM_RE.exec(q))){ const n=nums.find(n=>!n.kind&&n.v===+g[1]); if(n){ n.kind='mass'; n.f=0.001; } }
  const ms=x.byKind('mass'), sp=x.byKind('speed');
  if(ms[0]) setP('m1',ms[0].v*ms[0].f); if(ms[1]) setP('m2',ms[1].v*ms[1].f);
  if(sp[0]) setP('u1',sp[0].v*sp[0].f); if(sp[1]) setP('u2',sp[1].v*sp[1].f); else if(x.has(q,x.KW.rest||[])) setP('u2',0);
  const m=q.match(E_RE); if(m){ setP('e',+m[1]); nums.filter(n=>n.v===+m[1]&&!n.kind).forEach(n=>n.kind='used'); }
  else if(x.has(q,x.KW.stick||[])) setP('e',0,tx('u.stick'));
  else if(!x.has(q,x.KW.inel||[])&&x.has(q,x.KW.elas||[])) setP('e',1,tx('u.elas'));
},
tests:[
  ["en","carrom striker of 15 g at 2 m/s hits a 5 g coin at rest, coefficient of restitution 0.8","carrom",{"m1":0.015,"u1":2,"m2":0.005,"u2":0,"e":0.8}],
  ["en","newton's cradle: 0.1 kg steel ball at 0.6 m/s hits an equal ball, elastic collision","cradle",{"u1":0.6,"e":1}],
  ["en","crash test: 1200 kg car at 14 m/s hits a parked 1000 kg car, e = 0.1","crash",{"m1":1200,"u1":14,"m2":1000,"u2":0,"e":0.1}],
  ["en","a ball bounces on the floor: hits at 5 m/s, coefficient of restitution 0.75","bounce",{"u1":5,"e":0.75}],
  ["en","perfectly inelastic collision: two cars stick together, 1200 kg at 14 m/s and 1000 kg at rest, crash test","crash",{"m1":1200,"m2":1000,"u1":14,"u2":0,"e":0}],
  ["es","choque elástico en un péndulo de newton: bola de 0.1 kg a 0.6 m/s","cradle",{"m1":0.1,"u1":0.6,"e":1}],
  ["hi","प्रत्यावस्थान गुणांक 0.8: कैरम स्ट्राइकर 15 ग्राम, 2 m/s, गोटी 5 ग्राम","carrom",{"m1":0.015,"u1":2,"m2":0.005,"e":0.8}],
  ["te","ప్రత్యవస్థాన గుణకం 0.75: బంతి నేలపై 5 m/s తో పడి ఎగురుతుంది","bounce",{"u1":5,"e":0.75}],
  ["ta","மீட்சியற்ற மோதல்: கார் மோதல் சோதனை, 1200 கிலோ கார் 14 m/s","crash",{"m1":1200,"u1":14}],
  ["kn","ಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿ: ನ್ಯೂಟನ್ ತೊಟ್ಟಿಲು, 0.6 m/s","cradle",{"u1":0.6,"e":1}]
],
i18n:{
 en:{
  "sw.mvStill":"standing still","sw.mvBack":"moving backwards at {s} m/s","sw.mvFwd":"moving at {s} m/s","sw.carrom":"A {m1} carrom striker (body 1) slides at {u1} m/s (metres every second) towards a {m2} coin (body 2), {mv}.","sw.cradle":"In a Newton's cradle a {m1} steel ball (body 1) swings in at {u1} m/s (metres every second) towards a {m2} ball (body 2), {mv}.","sw.crash":"In a crash test a {m1} car (body 1) drives at {u1} m/s (metres every second) towards a {m2} car (body 2), {mv}.","sw.bounce":"A {m1} ball (body 1) hits the floor (body 2, {m2}) at {u1} m/s (metres every second).","sw.bnc":"Bounciness e = {e} (1 = perfect bounce, 0 = they stick together).","sw.idea":"In every collision the total <b>momentum</b> (mass × velocity) stays the same. The <b>bounciness</b> says how fast they fly apart compared with how fast they came together. Lost movement energy turns into heat, sound and dents.","sw.noHit":"Body 1 is not catching up with body 2, so they <b>never meet</b>: nothing changes.","sw.tryHit":"Try it: make velocity u₁ bigger than u₂ and watch them collide.","sw.mom":"Momentum before: {m1} × {u1} + {m2} × {u2} {e} {P} kg·m/s, and the same after.","sw.stick":"They close in at {a} m/s, but with e = 0 they do not fly apart: they <b>stick together</b> and move as one at <b>{v} m/s</b>.","sw.apart":"They close in at {a} m/s, so they fly apart at {e} × {a} {q} {s} m/s. Sharing the momentum: body 1 ends at <b>{v1} m/s</b>, body 2 at <b>{v2} m/s</b>.","sw.apartNeg":"They close in at {a} m/s, so they fly apart at {e} × {a} {q} {s} m/s. Sharing the momentum: body 1 ends at <b>{v1} m/s</b>, body 2 at <b>{v2} m/s</b> (minus = moving backwards).","sw.keep":"No movement energy is lost: {k} J (joules) before and after.","sw.lost":"Movement energy drops from {k0} J to {k1} J (joules): <b>{pc}%</b> is lost.","sw.crumple":"Crumple zones soak up that energy slowly, to protect the people inside.","sw.drop":"Dropped from 1 m, it would bounce back to about {h} cm.","sw.big_carrom":"A carrom piece of that mass is just a what-if.","sw.big_cradle":"A cradle ball of that mass is just a what-if.","sw.big_crash":"A car of that mass is just a what-if.","sw.big_bounce":"A ball of that mass is just a what-if.","sw.tryStick":"Try it: set the bounciness e to 0 and watch the two bodies stick and move together.","sw.tryEl":"Try it: set the bounciness e to 1 and watch no energy get lost.",
  "name":"Elastic & Inelastic Collisions",
  "fsub":"momentum is always conserved; e (coefficient of restitution) says how much bounce is left: e = 1 elastic, e = 0 they stick together",
  "idea":"In every collision the total momentum stays the same. What changes is the kinetic energy: in an elastic collision (e = 1) none is lost, in an inelastic one some becomes heat, sound and dents, and when the bodies stick together (e = 0) the most is lost.",
  "p.m1":"mass of body 1 m₁","p.u1":"velocity of body 1 before u₁","p.m2":"mass of body 2 m₂","p.u2":"velocity of body 2 before u₂","p.e":"coefficient of restitution e",
  "ex.carrom":"🎯 Carrom striker hits a coin","ex.cradle":"⚪ Newton's cradle","ex.crash":"🚗 Car crash test","ex.bounce":"🎾 Ball bouncing on the floor",
  "v.v1":"velocity of body 1 after v₁","v.v2":"velocity of body 2 after v₂","v.P":"total momentum (before = after)","v.K":"kinetic energy before → after","v.L":"kinetic energy lost",
  "t1":"Momentum before: {m1} × {u1} + {m2} × {u2} = {P} kg·m/s, and the same after. After the hit v₁ = {v1} m/s and v₂ = {v2} m/s.",
  "t2":"e = {e}: they come together at {app} m/s and separate at {sep} m/s. Kinetic energy falls from {K0} J to {K1} J: {pct}% becomes heat, sound and dents.",
  "t2el":"e = 1, a perfectly elastic collision: they separate as fast as they came together ({sep} m/s) and no kinetic energy is lost ({K0} J before and after).",
  "t2in":"e = 0, a perfectly inelastic collision: the bodies stick and move together at {v} m/s, and {pct}% of the kinetic energy is lost.",
  "t2n":"Body 1 is not catching up with body 2 (u₁ ≤ u₂), so they never meet: no collision, the velocities stay the same.",
  "t3":"Ask: what if they stuck together (e = 0)? They would move at {v} m/s and lose {L} J, the most any collision can lose.",
  "t4.carrom":"After the hit the striker moves at {v1} m/s and the coin at {v2} m/s (minus means backwards). A heavier striker keeps rolling forward, so it can follow the coin into the pocket.",
  "t4.cradle":"Equal steel balls with e close to 1 swap velocities: the first ball moves at {v1} m/s and the last flies off at {v2} m/s. Ask why one ball comes out, not two at half speed.",
  "t4.crash":"In this crash {L} J of kinetic energy goes into bending metal. Crumple zones are designed to absorb it slowly so that the people inside are safer.",
  "t4.bounce":"The ball rebounds with e² = {e2} of its drop height: dropped from 1 m it rises about {h} cm. Tapping a ball and timing the bounces is a quick way to measure e.",
  "q1":"On the board: a {m1} kg body at {u1} m/s hits a {m2} kg body at {u2} m/s head-on, with e = {e}. Find the velocities after the collision and the kinetic energy lost.",
  "q2":"A {a} kg trolley at {u} m/s hits a {b} kg trolley at rest, and they stick together. Find their common velocity and the kinetic energy lost.",
  "q3":"A {m} kg ball at {w} m/s makes a perfectly elastic head-on collision with a {n} kg ball at rest. Find both velocities after the collision.",
  "q4":"A ball dropped from {h} m bounces back to {h2} m. Find the coefficient of restitution between the ball and the floor.",
  "u.stick":"stick together → e = 0","u.elas":"elastic → e = 1",
  "c.before":"before the collision","c.after":"after the collision","c.miss":"no collision","c.drop":"drop height","c.rise":"rises to {p}%",
  "c.kb":"before","c.ka":"after","c.kl":"lost","c.ke":"kinetic energy: body 1 · body 2"
 },
 es:{
  "sw.mvStill":"que está quieta","sw.mvBack":"que se mueve hacia atrás a {s} m/s","sw.mvFwd":"que se mueve a {s} m/s","sw.carrom":"Un percutor de carrom de {m1} (cuerpo 1) se desliza a {u1} m/s (metros cada segundo) hacia una ficha de {m2} (cuerpo 2), {mv}.","sw.cradle":"En un péndulo de Newton, una bola de acero de {m1} (cuerpo 1) llega a {u1} m/s (metros cada segundo) hacia una bola de {m2} (cuerpo 2), {mv}.","sw.crash":"En una prueba de choque, un coche de {m1} (cuerpo 1) va a {u1} m/s (metros cada segundo) hacia un coche de {m2} (cuerpo 2), {mv}.","sw.bounce":"Una pelota de {m1} (cuerpo 1) golpea el suelo (cuerpo 2, {m2}) a {u1} m/s (metros cada segundo).","sw.bnc":"Rebote e = {e} (1 = rebote perfecto, 0 = quedan unidos).","sw.idea":"En todo choque la <b>cantidad de movimiento</b> total (masa × velocidad) se mantiene. El <b>rebote</b> dice lo rápido que se separan comparado con lo rápido que se acercaron. La energía de movimiento perdida se convierte en calor, sonido y abolladuras.","sw.noHit":"El cuerpo 1 no alcanza al cuerpo 2, así que <b>nunca se encuentran</b>: no cambia nada.","sw.tryHit":"Pruébalo: haz la velocidad u₁ mayor que u₂ y mira cómo chocan.","sw.mom":"Cantidad de movimiento antes: {m1} × {u1} + {m2} × {u2} {e} {P} kg·m/s, y la misma después.","sw.stick":"Se acercan a {a} m/s, pero con e = 0 no se separan: <b>quedan unidos</b> y se mueven juntos a <b>{v} m/s</b>.","sw.apart":"Se acercan a {a} m/s, así que se separan a {e} × {a} {q} {s} m/s. Repartiendo la cantidad de movimiento: el cuerpo 1 acaba a <b>{v1} m/s</b> y el cuerpo 2 a <b>{v2} m/s</b>.","sw.apartNeg":"Se acercan a {a} m/s, así que se separan a {e} × {a} {q} {s} m/s. Repartiendo la cantidad de movimiento: el cuerpo 1 acaba a <b>{v1} m/s</b> y el cuerpo 2 a <b>{v2} m/s</b> (menos = hacia atrás).","sw.keep":"No se pierde energía de movimiento: {k} J (julios) antes y después.","sw.lost":"La energía de movimiento baja de {k0} J a {k1} J (julios): se pierde el <b>{pc}%</b>.","sw.crumple":"Las zonas de deformación absorben esa energía poco a poco para proteger a las personas de dentro.","sw.drop":"Si cayera desde 1 m, rebotaría hasta unos {h} cm.","sw.big_carrom":"Una pieza de carrom de esa masa es solo un \"¿y si...?\".","sw.big_cradle":"Una bola del péndulo de esa masa es solo un \"¿y si...?\".","sw.big_crash":"Un coche de esa masa es solo un \"¿y si...?\".","sw.big_bounce":"Una pelota de esa masa es solo un \"¿y si...?\".","sw.tryStick":"Pruébalo: pon el rebote e en 0 y mira cómo los dos cuerpos quedan unidos y se mueven juntos.","sw.tryEl":"Pruébalo: pon el rebote e en 1 y mira cómo no se pierde energía.",
  "name":"Choques elásticos e inelásticos",
  "fsub":"la cantidad de movimiento siempre se conserva; e (coeficiente de restitución) indica cuánto rebote queda: e = 1 elástico, e = 0 quedan unidos",
  "idea":"En todo choque la cantidad de movimiento total se mantiene. Lo que cambia es la energía cinética: en un choque elástico (e = 1) no se pierde nada, en uno inelástico una parte se vuelve calor, sonido y abolladuras, y cuando los cuerpos quedan unidos (e = 0) se pierde lo máximo.",
  "p.m1":"masa del cuerpo 1 m₁","p.u1":"velocidad del cuerpo 1 antes u₁","p.m2":"masa del cuerpo 2 m₂","p.u2":"velocidad del cuerpo 2 antes u₂","p.e":"coeficiente de restitución e",
  "ex.carrom":"🎯 Golpe del percutor en el carrom","ex.cradle":"⚪ Péndulo de Newton","ex.crash":"🚗 Prueba de choque de coches","ex.bounce":"🎾 Pelota que rebota en el suelo",
  "v.v1":"velocidad del cuerpo 1 después v₁","v.v2":"velocidad del cuerpo 2 después v₂","v.P":"cantidad de movimiento total (antes = después)","v.K":"energía cinética antes → después","v.L":"energía cinética perdida",
  "t1":"Cantidad de movimiento antes: {m1} × {u1} + {m2} × {u2} = {P} kg·m/s, y la misma después. Tras el choque v₁ = {v1} m/s y v₂ = {v2} m/s.",
  "t2":"e = {e}: se acercan a {app} m/s y se separan a {sep} m/s. La energía cinética baja de {K0} J a {K1} J: el {pct}% se vuelve calor, sonido y abolladuras.",
  "t2el":"e = 1, choque perfectamente elástico: se separan tan rápido como se acercaron ({sep} m/s) y no se pierde energía cinética ({K0} J antes y después).",
  "t2in":"e = 0, choque perfectamente inelástico: los cuerpos quedan unidos y avanzan juntos a {v} m/s; se pierde el {pct}% de la energía cinética.",
  "t2n":"El cuerpo 1 no alcanza al cuerpo 2 (u₁ ≤ u₂), así que nunca se encuentran: no hay choque y las velocidades no cambian.",
  "t3":"Pregunta: ¿y si quedaran unidos (e = 0)? Irían a {v} m/s y perderían {L} J, lo máximo que puede perder un choque.",
  "t4.carrom":"Tras el golpe el percutor va a {v1} m/s y la ficha a {v2} m/s (el signo menos indica hacia atrás). Un percutor más pesado sigue avanzando y puede seguir a la ficha hasta la tronera.",
  "t4.cradle":"Bolas de acero iguales con e casi 1 intercambian velocidades: la primera queda a {v1} m/s y la última sale a {v2} m/s. Pregunta por qué sale una bola y no dos a mitad de rapidez.",
  "t4.crash":"En este choque {L} J de energía cinética se gastan en doblar metal. Las zonas de deformación se diseñan para absorberla poco a poco y proteger a los ocupantes.",
  "t4.bounce":"La pelota rebota hasta e² = {e2} de la altura de caída: soltada desde 1 m sube unos {h} cm. Medir los tiempos entre botes es una forma rápida de hallar e.",
  "q1":"En la pizarra: un cuerpo de {m1} kg a {u1} m/s choca de frente con otro de {m2} kg a {u2} m/s, con e = {e}. Halla las velocidades después del choque y la energía cinética perdida.",
  "q2":"Un carrito de {a} kg a {u} m/s choca con otro de {b} kg en reposo y quedan unidos. Halla su velocidad común y la energía cinética perdida.",
  "q3":"Una bola de {m} kg a {w} m/s choca de frente, de forma perfectamente elástica, con otra de {n} kg en reposo. Halla ambas velocidades después del choque.",
  "q4":"Una pelota soltada desde {h} m rebota hasta {h2} m. Halla el coeficiente de restitución entre la pelota y el suelo.",
  "u.stick":"quedan unidos → e = 0","u.elas":"elástico → e = 1",
  "c.before":"antes del choque","c.after":"después del choque","c.miss":"no hay choque","c.drop":"altura de caída","c.rise":"sube al {p}%",
  "c.kb":"antes","c.ka":"después","c.kl":"perdida","c.ke":"energía cinética: cuerpo 1 · cuerpo 2"
 },
 hi:{
  "sw.mvStill":"जो स्थिर है","sw.mvBack":"जो {s} m/s से पीछे की ओर चल रहा है","sw.mvFwd":"जो {s} m/s से चल रहा है","sw.carrom":"{m1} का कैरम स्ट्राइकर (पिंड 1) {u1} m/s (हर सेकंड इतने मीटर) से {m2} की गोटी (पिंड 2) की ओर फिसलता है, {mv}।","sw.cradle":"न्यूटन के झूले में {m1} की स्टील की गेंद (पिंड 1) {u1} m/s (हर सेकंड इतने मीटर) से {m2} की गेंद (पिंड 2) की ओर आती है, {mv}।","sw.crash":"टक्कर परीक्षण में {m1} की कार (पिंड 1) {u1} m/s (हर सेकंड इतने मीटर) से {m2} की कार (पिंड 2) की ओर जाती है, {mv}।","sw.bounce":"{m1} की गेंद (पिंड 1) {u1} m/s (हर सेकंड इतने मीटर) से फ़र्श (पिंड 2, {m2}) से टकराती है।","sw.bnc":"उछाल e = {e} (1 = पूरा उछाल, 0 = दोनों चिपक जाते हैं)।","sw.idea":"हर टक्कर में कुल <b>संवेग</b> (द्रव्यमान × वेग) वही रहता है। <b>उछाल</b> बताता है कि वे पास आने की तुलना में कितनी तेज़ी से अलग होते हैं। खोई हुई गति ऊर्जा ऊष्मा, आवाज़ और गड्ढों में बदल जाती है।","sw.noHit":"पिंड 1 पिंड 2 तक नहीं पहुँच रहा, इसलिए वे <b>कभी नहीं मिलते</b>: कुछ नहीं बदलता।","sw.tryHit":"करके देखिए: वेग u₁ को u₂ से बड़ा कीजिए और उन्हें टकराते देखिए।","sw.mom":"पहले का संवेग: {m1} × {u1} + {m2} × {u2} {e} {P} kg·m/s, और बाद में भी उतना ही।","sw.stick":"वे {a} m/s से पास आते हैं, पर e = 0 पर वे अलग नहीं होते: वे <b>चिपक जाते हैं</b> और एक साथ <b>{v} m/s</b> से चलते हैं।","sw.apart":"वे {a} m/s से पास आते हैं, इसलिए {e} × {a} {q} {s} m/s से अलग होते हैं। संवेग बाँटने पर: पिंड 1 का अंतिम वेग <b>{v1} m/s</b>, पिंड 2 का <b>{v2} m/s</b>।","sw.apartNeg":"वे {a} m/s से पास आते हैं, इसलिए {e} × {a} {q} {s} m/s से अलग होते हैं। संवेग बाँटने पर: पिंड 1 का अंतिम वेग <b>{v1} m/s</b>, पिंड 2 का <b>{v2} m/s</b> (ऋण = पीछे की ओर)।","sw.keep":"कोई गति ऊर्जा नहीं खोती: पहले और बाद में {k} J (जूल)।","sw.lost":"गति ऊर्जा {k0} J से घटकर {k1} J (जूल) रह जाती है: <b>{pc}%</b> खो जाती है।","sw.crumple":"कार के सिकुड़ने वाले हिस्से (क्रम्पल ज़ोन) यह ऊर्जा धीरे-धीरे सोखते हैं, ताकि अंदर बैठे लोग सुरक्षित रहें।","sw.drop":"1 m से गिराने पर यह लगभग {h} cm तक वापस उछलेगी।","sw.big_carrom":"इतने द्रव्यमान का कैरम का टुकड़ा बस एक कल्पना है।","sw.big_cradle":"इतने द्रव्यमान की झूले की गेंद बस एक कल्पना है।","sw.big_crash":"इतने द्रव्यमान की कार बस एक कल्पना है।","sw.big_bounce":"इतने द्रव्यमान की गेंद बस एक कल्पना है।","sw.tryStick":"करके देखिए: उछाल e को 0 कीजिए और दोनों पिंडों को चिपककर साथ चलते देखिए।","sw.tryEl":"करके देखिए: उछाल e को 1 कीजिए और देखिए कि कोई ऊर्जा नहीं खोती।",
  "name":"प्रत्यास्थ और अप्रत्यास्थ संघट्ट",
  "fsub":"संवेग हमेशा संरक्षित रहता है; e (प्रत्यावस्थान गुणांक) बताता है कितनी उछाल बची: e = 1 प्रत्यास्थ, e = 0 दोनों चिपक जाते हैं",
  "idea":"हर संघट्ट में कुल संवेग वही रहता है। बदलती है गतिज ऊर्जा: प्रत्यास्थ संघट्ट (e = 1) में कुछ नहीं खोता, अप्रत्यास्थ में कुछ ऊर्जा ऊष्मा, ध्वनि और पिचकने में जाती है, और जब पिंड चिपक जाते हैं (e = 0) तब सबसे अधिक खोती है।",
  "p.m1":"पिंड 1 का द्रव्यमान m₁","p.u1":"पिंड 1 का पहले वेग u₁","p.m2":"पिंड 2 का द्रव्यमान m₂","p.u2":"पिंड 2 का पहले वेग u₂","p.e":"प्रत्यावस्थान गुणांक e",
  "ex.carrom":"🎯 कैरम स्ट्राइकर गोटी से टकराता है","ex.cradle":"⚪ न्यूटन का झूला","ex.crash":"🚗 कार टक्कर परीक्षण","ex.bounce":"🎾 फ़र्श पर उछलती गेंद",
  "v.v1":"पिंड 1 का बाद में वेग v₁","v.v2":"पिंड 2 का बाद में वेग v₂","v.P":"कुल संवेग (पहले = बाद)","v.K":"गतिज ऊर्जा पहले → बाद","v.L":"खोई गतिज ऊर्जा",
  "t1":"पहले संवेग: {m1} × {u1} + {m2} × {u2} = {P} kg·m/s, और बाद में भी उतना ही। टक्कर के बाद v₁ = {v1} m/s और v₂ = {v2} m/s।",
  "t2":"e = {e}: वे {app} m/s से पास आते हैं और {sep} m/s से अलग होते हैं। गतिज ऊर्जा {K0} J से घटकर {K1} J: {pct}% ऊष्मा, ध्वनि और पिचकने में गई।",
  "t2el":"e = 1, पूर्ण प्रत्यास्थ संघट्ट: वे उतनी ही तेज़ी से अलग होते हैं जितनी से पास आए ({sep} m/s), और कोई गतिज ऊर्जा नहीं खोती (पहले और बाद {K0} J)।",
  "t2in":"e = 0, पूर्ण अप्रत्यास्थ संघट्ट: पिंड चिपककर {v} m/s से साथ चलते हैं, और {pct}% गतिज ऊर्जा खो जाती है।",
  "t2n":"पिंड 1, पिंड 2 तक नहीं पहुँच रहा (u₁ ≤ u₂), इसलिए वे कभी नहीं मिलते: कोई संघट्ट नहीं, वेग वही रहते हैं।",
  "t3":"पूछिए: अगर वे चिपक जाते (e = 0) तो? वे {v} m/s से चलते और {L} J खोते, जो किसी भी संघट्ट में सबसे अधिक है।",
  "t4.carrom":"टक्कर के बाद स्ट्राइकर {v1} m/s और गोटी {v2} m/s से चलती है (ऋण चिह्न = पीछे)। भारी स्ट्राइकर आगे लुढ़कता रहता है, इसलिए वह भी गोटी के पीछे खाने में जा सकता है।",
  "t4.cradle":"लगभग e = 1 वाली बराबर स्टील की गेंदें वेग अदल-बदल लेती हैं: पहली गेंद {v1} m/s पर और आखिरी {v2} m/s से उछलती है। पूछिए कि दो गेंदें आधी चाल से क्यों नहीं निकलतीं।",
  "t4.crash":"इस टक्कर में {L} J गतिज ऊर्जा धातु मोड़ने में जाती है। सिकुड़ने वाले हिस्से इसे धीरे-धीरे सोखने के लिए बनाए जाते हैं ताकि अंदर बैठे लोग सुरक्षित रहें।",
  "t4.bounce":"गेंद गिरने की ऊँचाई के e² = {e2} भाग तक उछलती है: 1 m से गिराने पर लगभग {h} cm ऊपर आती है। उछालों के बीच का समय नापकर e जल्दी ज्ञात होता है।",
  "q1":"बोर्ड पर: {m1} kg का पिंड {u1} m/s से, {u2} m/s से चलते {m2} kg के पिंड से सीधा टकराता है, e = {e}। टक्कर के बाद वेग और खोई गतिज ऊर्जा ज्ञात करें।",
  "q2":"{a} kg की ट्रॉली {u} m/s से विराम में खड़ी {b} kg की ट्रॉली से टकराकर चिपक जाती है। उभयनिष्ठ वेग और खोई गतिज ऊर्जा ज्ञात करें।",
  "q3":"{m} kg की गेंद {w} m/s से विराम में रखी {n} kg की गेंद से पूर्ण प्रत्यास्थ सीधी टक्कर करती है। टक्कर के बाद दोनों वेग ज्ञात करें।",
  "q4":"{h} m से गिराई गेंद {h2} m तक उछलती है। गेंद और फ़र्श के बीच प्रत्यावस्थान गुणांक ज्ञात करें।",
  "u.stick":"चिपक जाते हैं → e = 0","u.elas":"प्रत्यास्थ → e = 1",
  "c.before":"टक्कर से पहले","c.after":"टक्कर के बाद","c.miss":"कोई टक्कर नहीं","c.drop":"गिरने की ऊँचाई","c.rise":"{p}% तक उछाल",
  "c.kb":"पहले","c.ka":"बाद","c.kl":"खोई","c.ke":"गतिज ऊर्जा: पिंड 1 · पिंड 2"
 },
 te:{
  "sw.mvStill":"అది కదలకుండా ఉంది","sw.mvBack":"అది {s} m/s వేగంతో వెనక్కి కదులుతోంది","sw.mvFwd":"అది {s} m/s వేగంతో కదులుతోంది","sw.carrom":"{m1} క్యారమ్ స్ట్రైకర్ (వస్తువు 1) {u1} m/s (ప్రతి సెకనుకు అన్ని మీటర్లు) వేగంతో {m2} కాయిన్ (వస్తువు 2) వైపు జారుతుంది; {mv}.","sw.cradle":"న్యూటన్ ఊయలలో {m1} ఉక్కు బంతి (వస్తువు 1) {u1} m/s (ప్రతి సెకనుకు అన్ని మీటర్లు) వేగంతో {m2} బంతి (వస్తువు 2) వైపు ఊగుతూ వస్తుంది; {mv}.","sw.crash":"ఢీకొనే పరీక్షలో {m1} కారు (వస్తువు 1) {u1} m/s (ప్రతి సెకనుకు అన్ని మీటర్లు) వేగంతో {m2} కారు (వస్తువు 2) వైపు వెళ్తుంది; {mv}.","sw.bounce":"{m1} బంతి (వస్తువు 1) {u1} m/s (ప్రతి సెకనుకు అన్ని మీటర్లు) వేగంతో నేలను (వస్తువు 2, {m2}) తాకుతుంది.","sw.bnc":"ఎగిరే గుణం e = {e} (1 = పూర్తి ఎగురుడు, 0 = రెండూ అతుక్కుపోతాయి).","sw.idea":"ప్రతి అభిఘాతంలో మొత్తం <b>ద్రవ్యవేగం</b> (ద్రవ్యరాశి × వేగం) మారదు. అవి దగ్గరికి వచ్చిన వేగంతో పోలిస్తే ఎంత వేగంగా విడిపోతాయో <b>ఎగిరే గుణం</b> చెబుతుంది. కోల్పోయిన చలన శక్తి వేడి, శబ్దం, సొట్టలుగా మారుతుంది.","sw.noHit":"వస్తువు 1 వస్తువు 2 ను అందుకోవడం లేదు, కాబట్టి అవి <b>ఎప్పటికీ కలవవు</b>: ఏమీ మారదు.","sw.tryHit":"ప్రయత్నించండి: వేగం u₁ ను u₂ కంటే పెద్దదిగా చేసి, అవి ఢీకొనడం చూడండి.","sw.mom":"ముందు ద్రవ్యవేగం: {m1} × {u1} + {m2} × {u2} {e} {P} kg·m/s, తర్వాత కూడా అంతే.","sw.stick":"అవి {a} m/s వేగంతో దగ్గరవుతాయి, కానీ e = 0 కాబట్టి విడిపోవు: అవి <b>అతుక్కుపోయి</b> ఒకటిగా <b>{v} m/s</b> వేగంతో కదులుతాయి.","sw.apart":"అవి {a} m/s వేగంతో దగ్గరవుతాయి, కాబట్టి {e} × {a} {q} {s} m/s వేగంతో విడిపోతాయి. ద్రవ్యవేగాన్ని పంచుకుంటే: వస్తువు 1 చివరి వేగం <b>{v1} m/s</b>, వస్తువు 2 చివరి వేగం <b>{v2} m/s</b>.","sw.apartNeg":"అవి {a} m/s వేగంతో దగ్గరవుతాయి, కాబట్టి {e} × {a} {q} {s} m/s వేగంతో విడిపోతాయి. ద్రవ్యవేగాన్ని పంచుకుంటే: వస్తువు 1 చివరి వేగం <b>{v1} m/s</b>, వస్తువు 2 చివరి వేగం <b>{v2} m/s</b> (మైనస్ = వెనక్కి).","sw.keep":"చలన శక్తి ఏమీ కోల్పోదు: ముందు, తర్వాత {k} J (జౌల్‌లు).","sw.lost":"చలన శక్తి {k0} J నుంచి {k1} J (జౌల్‌లు) కి తగ్గుతుంది: <b>{pc}%</b> కోల్పోతుంది.","sw.crumple":"కారులో నలిగే భాగాలు (క్రంపుల్ జోన్‌లు) ఆ శక్తిని నెమ్మదిగా పీల్చుకుని, లోపలి వారిని కాపాడతాయి.","sw.drop":"1 m ఎత్తు నుంచి వదిలితే, అది సుమారు {h} cm వరకు తిరిగి ఎగురుతుంది.","sw.big_carrom":"అంత ద్రవ్యరాశి ఉన్న క్యారమ్ కాయిన్ కేవలం ఒక ఊహ.","sw.big_cradle":"అంత ద్రవ్యరాశి ఉన్న ఊయల బంతి కేవలం ఒక ఊహ.","sw.big_crash":"అంత ద్రవ్యరాశి ఉన్న కారు కేవలం ఒక ఊహ.","sw.big_bounce":"అంత ద్రవ్యరాశి ఉన్న బంతి కేవలం ఒక ఊహ.","sw.tryStick":"ప్రయత్నించండి: ఎగిరే గుణం e ను 0 చేసి, రెండు వస్తువులు అతుక్కుని కలిసి కదలడం చూడండి.","sw.tryEl":"ప్రయత్నించండి: ఎగిరే గుణం e ను 1 చేసి, శక్తి ఏమీ కోల్పోకపోవడం చూడండి.",
  "name":"స్థితిస్థాపక, అస్థితిస్థాపక అభిఘాతాలు",
  "fsub":"ద్రవ్యవేగం ఎప్పుడూ నిత్యత్వం పొందుతుంది; e (ప్రత్యవస్థాన గుణకం) ఎంత ఎగురు మిగిలిందో చెబుతుంది: e = 1 స్థితిస్థాపకం, e = 0 రెండూ అతుక్కుంటాయి",
  "idea":"ప్రతి అభిఘాతంలో మొత్తం ద్రవ్యవేగం మారదు. మారేది గతిజ శక్తి: స్థితిస్థాపక అభిఘాతంలో (e = 1) ఏమీ నష్టం కాదు, అస్థితిస్థాపకంలో కొంత ఉష్ణం, ధ్వని, సొట్టలుగా మారుతుంది, వస్తువులు అతుక్కుంటే (e = 0) అత్యధికంగా నష్టమవుతుంది.",
  "p.m1":"వస్తువు 1 ద్రవ్యరాశి m₁","p.u1":"వస్తువు 1 ముందు వేగం u₁","p.m2":"వస్తువు 2 ద్రవ్యరాశి m₂","p.u2":"వస్తువు 2 ముందు వేగం u₂","p.e":"ప్రత్యవస్థాన గుణకం e",
  "ex.carrom":"🎯 క్యారమ్ స్ట్రైకర్ కాయిన్‌ను కొడుతుంది","ex.cradle":"⚪ న్యూటన్ ఊయల","ex.crash":"🚗 కారు ఢీ పరీక్ష","ex.bounce":"🎾 నేలపై ఎగిరే బంతి",
  "v.v1":"వస్తువు 1 తర్వాత వేగం v₁","v.v2":"వస్తువు 2 తర్వాత వేగం v₂","v.P":"మొత్తం ద్రవ్యవేగం (ముందు = తర్వాత)","v.K":"గతిజ శక్తి ముందు → తర్వాత","v.L":"నష్టమైన గతిజ శక్తి",
  "t1":"ముందు ద్రవ్యవేగం: {m1} × {u1} + {m2} × {u2} = {P} kg·m/s, తర్వాత కూడా అంతే. ఢీ తర్వాత v₁ = {v1} m/s, v₂ = {v2} m/s.",
  "t2":"e = {e}: అవి {app} m/s తో దగ్గరై {sep} m/s తో విడిపోతాయి. గతిజ శక్తి {K0} J నుండి {K1} J కు తగ్గుతుంది: {pct}% ఉష్ణం, ధ్వని, సొట్టలుగా మారింది.",
  "t2el":"e = 1, పూర్ణ స్థితిస్థాపక అభిఘాతం: దగ్గరైనంత వేగంగానే విడిపోతాయి ({sep} m/s), గతిజ శక్తి ఏమాత్రం నష్టం కాదు (ముందు, తర్వాత {K0} J).",
  "t2in":"e = 0, పూర్ణ అస్థితిస్థాపక అభిఘాతం: వస్తువులు అతుక్కుని {v} m/s తో కలిసి కదులుతాయి, {pct}% గతిజ శక్తి నష్టమవుతుంది.",
  "t2n":"వస్తువు 1, వస్తువు 2 ను అందుకోవడం లేదు (u₁ ≤ u₂), కాబట్టి అవి కలవవు: అభిఘాతం లేదు, వేగాలు మారవు.",
  "t3":"అడగండి: అవి అతుక్కుంటే (e = 0)? {v} m/s తో కదిలి {L} J కోల్పోతాయి, ఏ అభిఘాతంలోనైనా ఇదే అత్యధిక నష్టం.",
  "t4.carrom":"ఢీ తర్వాత స్ట్రైకర్ {v1} m/s, కాయిన్ {v2} m/s తో కదులుతాయి (రుణ గుర్తు = వెనుకకు). బరువైన స్ట్రైకర్ ముందుకు దొర్లుతూనే ఉంటుంది, కాబట్టి అది కూడా కాయిన్ వెనుక గుంతలో పడవచ్చు.",
  "t4.cradle":"e దాదాపు 1 ఉన్న సమాన ఉక్కు బంతులు వేగాలను మార్చుకుంటాయి: మొదటి బంతి {v1} m/s, చివరిది {v2} m/s తో ఎగురుతుంది. రెండు బంతులు సగం వడితో ఎందుకు రావో అడగండి.",
  "t4.crash":"ఈ ఢీలో {L} J గతిజ శక్తి లోహం వంగడానికి పోతుంది. నొక్కుకుపోయే భాగాలు దాన్ని నెమ్మదిగా గ్రహించేలా తయారు చేస్తారు, లోపలి వారు సురక్షితంగా ఉండటానికి.",
  "t4.bounce":"బంతి పడిన ఎత్తులో e² = {e2} భాగం వరకు ఎగురుతుంది: 1 m నుండి వదిలితే సుమారు {h} cm పైకి వస్తుంది. ఎగురుల మధ్య సమయం కొలిచి e త్వరగా కనుగొనవచ్చు.",
  "q1":"బోర్డుపై: {m1} kg వస్తువు {u1} m/s తో, {u2} m/s తో కదిలే {m2} kg వస్తువును ఎదురుగా ఢీకొంటుంది, e = {e}. ఢీ తర్వాత వేగాలు, నష్టమైన గతిజ శక్తి కనుగొనండి.",
  "q2":"{a} kg ట్రాలీ {u} m/s తో నిశ్చలంగా ఉన్న {b} kg ట్రాలీని ఢీకొని అతుక్కుంటుంది. ఉమ్మడి వేగం, నష్టమైన గతిజ శక్తి కనుగొనండి.",
  "q3":"{m} kg బంతి {w} m/s తో నిశ్చలంగా ఉన్న {n} kg బంతిని పూర్ణ స్థితిస్థాపకంగా ఎదురుగా ఢీకొంటుంది. ఢీ తర్వాత రెండు వేగాలు కనుగొనండి.",
  "q4":"{h} m నుండి వదిలిన బంతి {h2} m వరకు ఎగురుతుంది. బంతి, నేల మధ్య ప్రత్యవస్థాన గుణకం కనుగొనండి.",
  "u.stick":"అతుక్కుంటాయి → e = 0","u.elas":"స్థితిస్థాపకం → e = 1",
  "c.before":"ఢీకి ముందు","c.after":"ఢీ తర్వాత","c.miss":"ఢీ లేదు","c.drop":"పడిన ఎత్తు","c.rise":"{p}% వరకు ఎగురు",
  "c.kb":"ముందు","c.ka":"తర్వాత","c.kl":"నష్టం","c.ke":"గతిజ శక్తి: వస్తువు 1 · వస్తువు 2"
 },
 ta:{
  "sw.mvStill":"அது அசையாமல் உள்ளது","sw.mvBack":"அது {s} m/s வேகத்தில் பின்னோக்கி நகர்கிறது","sw.mvFwd":"அது {s} m/s வேகத்தில் நகர்கிறது","sw.carrom":"{m1} கேரம் ஸ்ட்ரைக்கர் (பொருள் 1) {u1} m/s (ஒவ்வொரு விநாடிக்கும் அத்தனை மீட்டர்) வேகத்தில் {m2} காய் (பொருள் 2) நோக்கி நழுவுகிறது; {mv}.","sw.cradle":"நியூட்டன் ஊஞ்சலில் {m1} எஃகுப் பந்து (பொருள் 1) {u1} m/s (ஒவ்வொரு விநாடிக்கும் அத்தனை மீட்டர்) வேகத்தில் {m2} பந்து (பொருள் 2) நோக்கி ஆடி வருகிறது; {mv}.","sw.crash":"மோதல் சோதனையில் {m1} கார் (பொருள் 1) {u1} m/s (ஒவ்வொரு விநாடிக்கும் அத்தனை மீட்டர்) வேகத்தில் {m2} கார் (பொருள் 2) நோக்கிச் செல்கிறது; {mv}.","sw.bounce":"{m1} பந்து (பொருள் 1) {u1} m/s (ஒவ்வொரு விநாடிக்கும் அத்தனை மீட்டர்) வேகத்தில் தரையை (பொருள் 2, {m2}) மோதுகிறது.","sw.bnc":"துள்ளல் e = {e} (1 = முழுமையான துள்ளல், 0 = இரண்டும் ஒட்டிக்கொள்ளும்).","sw.idea":"ஒவ்வொரு மோதலிலும் மொத்த <b>உந்தம்</b> (நிறை × திசைவேகம்) அப்படியே இருக்கும். அவை நெருங்கிய வேகத்தோடு ஒப்பிடும்போது எவ்வளவு வேகமாகப் பிரிகின்றன என்பதை <b>துள்ளல்</b> சொல்கிறது. இழந்த இயக்க ஆற்றல் வெப்பம், ஒலி, நசுங்கல்களாக மாறுகிறது.","sw.noHit":"பொருள் 1 பொருள் 2 ஐ எட்டவில்லை, எனவே அவை <b>ஒருபோதும் சந்திப்பதில்லை</b>: எதுவும் மாறாது.","sw.tryHit":"முயன்று பாருங்கள்: திசைவேகம் u₁ ஐ u₂ ஐ விடப் பெரிதாக்கி, அவை மோதுவதைப் பாருங்கள்.","sw.mom":"முன் உந்தம்: {m1} × {u1} + {m2} × {u2} {e} {P} kg·m/s, பின்னும் அதே அளவு.","sw.stick":"அவை {a} m/s வேகத்தில் நெருங்குகின்றன, ஆனால் e = 0 என்பதால் பிரிவதில்லை: அவை <b>ஒட்டிக்கொண்டு</b> ஒன்றாக <b>{v} m/s</b> வேகத்தில் நகர்கின்றன.","sw.apart":"அவை {a} m/s வேகத்தில் நெருங்குகின்றன, எனவே {e} × {a} {q} {s} m/s வேகத்தில் பிரிகின்றன. உந்தத்தைப் பகிர்ந்தால்: பொருள் 1 இன் இறுதி வேகம் <b>{v1} m/s</b>, பொருள் 2 இன் இறுதி வேகம் <b>{v2} m/s</b>.","sw.apartNeg":"அவை {a} m/s வேகத்தில் நெருங்குகின்றன, எனவே {e} × {a} {q} {s} m/s வேகத்தில் பிரிகின்றன. உந்தத்தைப் பகிர்ந்தால்: பொருள் 1 இன் இறுதி வேகம் <b>{v1} m/s</b>, பொருள் 2 இன் இறுதி வேகம் <b>{v2} m/s</b> (கழித்தல் குறி = பின்னோக்கி).","sw.keep":"இயக்க ஆற்றல் எதுவும் இழக்கப்படவில்லை: முன்னும் பின்னும் {k} J (ஜூல்).","sw.lost":"இயக்க ஆற்றல் முன்பு {k0} J, பின்பு {k1} J (ஜூல்): <b>{pc}%</b> இழக்கப்படுகிறது.","sw.crumple":"காரின் நசுங்கும் பகுதிகள் அந்த ஆற்றலை மெதுவாக உறிஞ்சி, உள்ளே இருப்பவர்களைக் காக்கின்றன.","sw.drop":"1 m உயரத்திலிருந்து போட்டால், அது சுமார் {h} cm வரை திரும்பத் துள்ளும்.","sw.big_carrom":"அவ்வளவு நிறை கொண்ட கேரம் காய் ஒரு கற்பனை மட்டுமே.","sw.big_cradle":"அவ்வளவு நிறை கொண்ட ஊஞ்சல் பந்து ஒரு கற்பனை மட்டுமே.","sw.big_crash":"அவ்வளவு நிறை கொண்ட கார் ஒரு கற்பனை மட்டுமே.","sw.big_bounce":"அவ்வளவு நிறை கொண்ட பந்து ஒரு கற்பனை மட்டுமே.","sw.tryStick":"முயன்று பாருங்கள்: துள்ளல் e ஐ 0 ஆக்கி, இரு பொருள்களும் ஒட்டிக்கொண்டு சேர்ந்து நகர்வதைப் பாருங்கள்.","sw.tryEl":"முயன்று பாருங்கள்: துள்ளல் e ஐ 1 ஆக்கி, ஆற்றல் எதுவும் இழக்கப்படாததைப் பாருங்கள்.",
  "name":"மீட்சி மற்றும் மீட்சியற்ற மோதல்கள்",
  "fsub":"உந்தம் எப்போதும் மாறாது; e (மீட்சிக் குணகம்) எவ்வளவு துள்ளல் மீதம் என்று சொல்கிறது: e = 1 மீட்சி, e = 0 இரண்டும் ஒட்டிக்கொள்ளும்",
  "idea":"ஒவ்வொரு மோதலிலும் மொத்த உந்தம் அப்படியே இருக்கும். மாறுவது இயக்க ஆற்றல்: மீட்சி மோதலில் (e = 1) எதுவும் இழக்கப்படாது, மீட்சியற்றதில் சிறிது வெப்பம், ஒலி, நசுங்கல் ஆகிறது, பொருள்கள் ஒட்டிக்கொண்டால் (e = 0) அதிகபட்சம் இழக்கப்படும்.",
  "p.m1":"பொருள் 1 இன் நிறை m₁","p.u1":"பொருள் 1 இன் முன் திசைவேகம் u₁","p.m2":"பொருள் 2 இன் நிறை m₂","p.u2":"பொருள் 2 இன் முன் திசைவேகம் u₂","p.e":"மீட்சிக் குணகம் e",
  "ex.carrom":"🎯 கேரம் ஸ்ட்ரைக்கர் காயினை அடிக்கிறது","ex.cradle":"⚪ நியூட்டனின் தொட்டில்","ex.crash":"🚗 கார் மோதல் சோதனை","ex.bounce":"🎾 தரையில் துள்ளும் பந்து",
  "v.v1":"பொருள் 1 இன் பின் திசைவேகம் v₁","v.v2":"பொருள் 2 இன் பின் திசைவேகம் v₂","v.P":"மொத்த உந்தம் (முன் = பின்)","v.K":"இயக்க ஆற்றல் முன் → பின்","v.L":"இழந்த இயக்க ஆற்றல்",
  "t1":"முன் உந்தம்: {m1} × {u1} + {m2} × {u2} = {P} kg·m/s, பின்னும் அதே. மோதலுக்குப் பின் v₁ = {v1} m/s, v₂ = {v2} m/s.",
  "t2":"e = {e}: அவை {app} m/s இல் நெருங்கி {sep} m/s இல் பிரிகின்றன. இயக்க ஆற்றல் {K0} J இலிருந்து {K1} J ஆகக் குறைகிறது: {pct}% வெப்பம், ஒலி, நசுங்கல் ஆனது.",
  "t2el":"e = 1, முழு மீட்சி மோதல்: நெருங்கிய அதே வேகத்தில் பிரிகின்றன ({sep} m/s), இயக்க ஆற்றல் சிறிதும் இழக்கப்படவில்லை (முன்னும் பின்னும் {K0} J).",
  "t2in":"e = 0, முழு மீட்சியற்ற மோதல்: பொருள்கள் ஒட்டிக்கொண்டு {v} m/s இல் சேர்ந்து நகர்கின்றன, {pct}% இயக்க ஆற்றல் இழக்கப்படுகிறது.",
  "t2n":"பொருள் 1, பொருள் 2 ஐ எட்டவில்லை (u₁ ≤ u₂), எனவே அவை சந்திப்பதில்லை: மோதல் இல்லை, திசைவேகங்கள் மாறவில்லை.",
  "t3":"கேளுங்கள்: அவை ஒட்டிக்கொண்டால் (e = 0)? {v} m/s இல் நகர்ந்து {L} J இழக்கும், எந்த மோதலிலும் இதுவே அதிகபட்ச இழப்பு.",
  "t4.carrom":"மோதலுக்குப் பின் ஸ்ட்ரைக்கர் {v1} m/s, காயின் {v2} m/s இல் நகர்கின்றன (கழித்தல் குறி = பின்னோக்கி). கனமான ஸ்ட்ரைக்கர் முன்னே உருண்டுகொண்டே இருக்கும், எனவே அதுவும் காயினைத் தொடர்ந்து குழியில் விழலாம்.",
  "t4.cradle":"e ஏறக்குறைய 1 உள்ள சம எஃகுப் பந்துகள் திசைவேகங்களை மாற்றிக்கொள்கின்றன: முதல் பந்து {v1} m/s, கடைசி {v2} m/s இல் பறக்கிறது. இரண்டு பந்துகள் பாதி வேகத்தில் ஏன் வெளிவருவதில்லை என்று கேளுங்கள்.",
  "t4.crash":"இந்த மோதலில் {L} J இயக்க ஆற்றல் உலோகத்தை வளைப்பதில் செல்கிறது. நசுங்கும் பகுதிகள் அதை மெதுவாக உறிஞ்சும்படி வடிவமைக்கப்படுகின்றன, உள்ளே இருப்பவர்கள் பாதுகாப்பாக இருக்க.",
  "t4.bounce":"பந்து விழுந்த உயரத்தின் e² = {e2} பங்கு வரை துள்ளுகிறது: 1 m இலிருந்து விட்டால் சுமார் {h} cm எழும்புகிறது. துள்ளல்களுக்கு இடையிலான நேரத்தை அளந்து e ஐ விரைவாகக் காணலாம்.",
  "q1":"பலகையில்: {m1} kg பொருள் {u1} m/s இல், {u2} m/s இல் நகரும் {m2} kg பொருளுடன் நேருக்குநேர் மோதுகிறது, e = {e}. மோதலுக்குப் பின் திசைவேகங்களையும் இழந்த இயக்க ஆற்றலையும் காண்க.",
  "q2":"{a} kg தள்ளுவண்டி {u} m/s இல் ஓய்வில் உள்ள {b} kg தள்ளுவண்டியுடன் மோதி ஒட்டிக்கொள்கிறது. பொது திசைவேகத்தையும் இழந்த இயக்க ஆற்றலையும் காண்க.",
  "q3":"{m} kg பந்து {w} m/s இல் ஓய்வில் உள்ள {n} kg பந்துடன் முழு மீட்சி நேர் மோதல் செய்கிறது. மோதலுக்குப் பின் இரு திசைவேகங்களையும் காண்க.",
  "q4":"{h} m இலிருந்து விடப்பட்ட பந்து {h2} m வரை துள்ளுகிறது. பந்துக்கும் தரைக்கும் இடையிலான மீட்சிக் குணகத்தைக் காண்க.",
  "u.stick":"ஒட்டிக்கொள்கின்றன → e = 0","u.elas":"மீட்சி → e = 1",
  "c.before":"மோதலுக்கு முன்","c.after":"மோதலுக்குப் பின்","c.miss":"மோதல் இல்லை","c.drop":"விழும் உயரம்","c.rise":"{p}% வரை எழும்பும்",
  "c.kb":"முன்","c.ka":"பின்","c.kl":"இழப்பு","c.ke":"இயக்க ஆற்றல்: பொருள் 1 · பொருள் 2"
 },
 kn:{
  "sw.mvStill":"ಅದು ನಿಶ್ಚಲವಾಗಿದೆ","sw.mvBack":"ಅದು {s} m/s ವೇಗದಲ್ಲಿ ಹಿಂದಕ್ಕೆ ಚಲಿಸುತ್ತಿದೆ","sw.mvFwd":"ಅದು {s} m/s ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತಿದೆ","sw.carrom":"{m1} ಕೇರಂ ಸ್ಟ್ರೈಕರ್ (ವಸ್ತು 1) {u1} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅಷ್ಟು ಮೀಟರ್) ವೇಗದಲ್ಲಿ {m2} ಕಾಯಿನ್ (ವಸ್ತು 2) ಕಡೆಗೆ ಜಾರುತ್ತದೆ; {mv}.","sw.cradle":"ನ್ಯೂಟನ್ ತೊಟ್ಟಿಲಿನಲ್ಲಿ {m1} ಉಕ್ಕಿನ ಚೆಂಡು (ವಸ್ತು 1) {u1} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅಷ್ಟು ಮೀಟರ್) ವೇಗದಲ್ಲಿ {m2} ಚೆಂಡಿನ (ವಸ್ತು 2) ಕಡೆಗೆ ತೂಗಿ ಬರುತ್ತದೆ; {mv}.","sw.crash":"ಡಿಕ್ಕಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ {m1} ಕಾರು (ವಸ್ತು 1) {u1} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅಷ್ಟು ಮೀಟರ್) ವೇಗದಲ್ಲಿ {m2} ಕಾರಿನ (ವಸ್ತು 2) ಕಡೆಗೆ ಹೋಗುತ್ತದೆ; {mv}.","sw.bounce":"{m1} ಚೆಂಡು (ವಸ್ತು 1) {u1} m/s (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅಷ್ಟು ಮೀಟರ್) ವೇಗದಲ್ಲಿ ನೆಲಕ್ಕೆ (ವಸ್ತು 2, {m2}) ಬಡಿಯುತ್ತದೆ.","sw.bnc":"ಪುಟಿತ e = {e} (1 = ಪೂರ್ಣ ಪುಟಿತ, 0 = ಎರಡೂ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ).","sw.idea":"ಪ್ರತಿ ಡಿಕ್ಕಿಯಲ್ಲೂ ಒಟ್ಟು <b>ಸಂವೇಗ</b> (ರಾಶಿ × ವೇಗ) ಬದಲಾಗುವುದಿಲ್ಲ. ಅವು ಹತ್ತಿರ ಬಂದ ವೇಗಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಎಷ್ಟು ವೇಗವಾಗಿ ದೂರವಾಗುತ್ತವೆ ಎಂಬುದನ್ನು <b>ಪುಟಿತ</b> ಹೇಳುತ್ತದೆ. ಕಳೆದುಹೋದ ಚಲನ ಶಕ್ತಿ ಶಾಖ, ಶಬ್ದ ಮತ್ತು ತಗ್ಗುಗಳಾಗಿ ಬದಲಾಗುತ್ತದೆ.","sw.noHit":"ವಸ್ತು 1 ವಸ್ತು 2 ಅನ್ನು ತಲುಪುತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಅವು <b>ಎಂದಿಗೂ ಸೇರುವುದಿಲ್ಲ</b>: ಏನೂ ಬದಲಾಗುವುದಿಲ್ಲ.","sw.tryHit":"ಪ್ರಯತ್ನಿಸಿ: ವೇಗ u₁ ಅನ್ನು u₂ ಗಿಂತ ದೊಡ್ಡದಾಗಿಸಿ, ಅವು ಡಿಕ್ಕಿ ಹೊಡೆಯುವುದನ್ನು ನೋಡಿ.","sw.mom":"ಮೊದಲಿನ ಸಂವೇಗ: {m1} × {u1} + {m2} × {u2} {e} {P} kg·m/s, ನಂತರವೂ ಅಷ್ಟೇ.","sw.stick":"ಅವು {a} m/s ವೇಗದಲ್ಲಿ ಹತ್ತಿರವಾಗುತ್ತವೆ, ಆದರೆ e = 0 ಆದ್ದರಿಂದ ದೂರವಾಗುವುದಿಲ್ಲ: ಅವು <b>ಅಂಟಿಕೊಂಡು</b> ಒಂದಾಗಿ <b>{v} m/s</b> ವೇಗದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ.","sw.apart":"ಅವು {a} m/s ವೇಗದಲ್ಲಿ ಹತ್ತಿರವಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ {e} × {a} {q} {s} m/s ವೇಗದಲ್ಲಿ ದೂರವಾಗುತ್ತವೆ. ಸಂವೇಗವನ್ನು ಹಂಚಿಕೊಂಡಾಗ: ವಸ್ತು 1 ರ ಅಂತಿಮ ವೇಗ <b>{v1} m/s</b>, ವಸ್ತು 2 ರ ಅಂತಿಮ ವೇಗ <b>{v2} m/s</b>.","sw.apartNeg":"ಅವು {a} m/s ವೇಗದಲ್ಲಿ ಹತ್ತಿರವಾಗುತ್ತವೆ, ಆದ್ದರಿಂದ {e} × {a} {q} {s} m/s ವೇಗದಲ್ಲಿ ದೂರವಾಗುತ್ತವೆ. ಸಂವೇಗವನ್ನು ಹಂಚಿಕೊಂಡಾಗ: ವಸ್ತು 1 ರ ಅಂತಿಮ ವೇಗ <b>{v1} m/s</b>, ವಸ್ತು 2 ರ ಅಂತಿಮ ವೇಗ <b>{v2} m/s</b> (ಋಣ = ಹಿಂದಕ್ಕೆ).","sw.keep":"ಯಾವ ಚಲನ ಶಕ್ತಿಯೂ ಕಳೆದುಹೋಗುವುದಿಲ್ಲ: ಮೊದಲು ಮತ್ತು ನಂತರ {k} J (ಜೂಲ್).","sw.lost":"ಚಲನ ಶಕ್ತಿ ಮೊದಲು {k0} J, ನಂತರ {k1} J (ಜೂಲ್): <b>{pc}%</b> ಕಳೆದುಹೋಗುತ್ತದೆ.","sw.crumple":"ಕಾರಿನ ನಜ್ಜುಗುಜ್ಜಾಗುವ ಭಾಗಗಳು ಆ ಶಕ್ತಿಯನ್ನು ನಿಧಾನವಾಗಿ ಹೀರಿ, ಒಳಗಿರುವವರನ್ನು ರಕ್ಷಿಸುತ್ತವೆ.","sw.drop":"1 m ಎತ್ತರದಿಂದ ಬಿಟ್ಟರೆ, ಅದು ಸುಮಾರು {h} cm ವರೆಗೆ ಮರಳಿ ಪುಟಿಯುತ್ತದೆ.","sw.big_carrom":"ಅಷ್ಟು ರಾಶಿಯ ಕೇರಂ ಕಾಯಿನ್ ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.big_cradle":"ಅಷ್ಟು ರಾಶಿಯ ತೊಟ್ಟಿಲಿನ ಚೆಂಡು ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.big_crash":"ಅಷ್ಟು ರಾಶಿಯ ಕಾರು ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.big_bounce":"ಅಷ್ಟು ರಾಶಿಯ ಚೆಂಡು ಕೇವಲ ಒಂದು ಕಲ್ಪನೆ.","sw.tryStick":"ಪ್ರಯತ್ನಿಸಿ: ಪುಟಿತ e ಅನ್ನು 0 ಮಾಡಿ, ಎರಡೂ ವಸ್ತುಗಳು ಅಂಟಿಕೊಂಡು ಒಟ್ಟಿಗೆ ಚಲಿಸುವುದನ್ನು ನೋಡಿ.","sw.tryEl":"ಪ್ರಯತ್ನಿಸಿ: ಪುಟಿತ e ಅನ್ನು 1 ಮಾಡಿ, ಯಾವ ಶಕ್ತಿಯೂ ಕಳೆದುಹೋಗದಿರುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮತ್ತು ಅಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿಗಳು",
  "fsub":"ಸಂವೇಗ ಯಾವಾಗಲೂ ಸಂರಕ್ಷಿತ; e (ಪುನಃಸ್ಥಾಪನಾ ಗುಣಾಂಕ) ಎಷ್ಟು ಪುಟಿತ ಉಳಿದಿದೆ ಎಂದು ಹೇಳುತ್ತದೆ: e = 1 ಸ್ಥಿತಿಸ್ಥಾಪಕ, e = 0 ಎರಡೂ ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ",
  "idea":"ಪ್ರತಿ ಡಿಕ್ಕಿಯಲ್ಲೂ ಒಟ್ಟು ಸಂವೇಗ ಬದಲಾಗುವುದಿಲ್ಲ. ಬದಲಾಗುವುದು ಚಲನ ಶಕ್ತಿ: ಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿಯಲ್ಲಿ (e = 1) ಏನೂ ನಷ್ಟವಾಗದು, ಅಸ್ಥಿತಿಸ್ಥಾಪಕದಲ್ಲಿ ಸ್ವಲ್ಪ ಶಾಖ, ಶಬ್ದ, ತಗ್ಗುಗಳಾಗುತ್ತದೆ, ವಸ್ತುಗಳು ಅಂಟಿಕೊಂಡರೆ (e = 0) ಗರಿಷ್ಠ ನಷ್ಟ.",
  "p.m1":"ವಸ್ತು 1 ರ ರಾಶಿ m₁","p.u1":"ವಸ್ತು 1 ರ ಮೊದಲಿನ ವೇಗ u₁","p.m2":"ವಸ್ತು 2 ರ ರಾಶಿ m₂","p.u2":"ವಸ್ತು 2 ರ ಮೊದಲಿನ ವೇಗ u₂","p.e":"ಪುನಃಸ್ಥಾಪನಾ ಗುಣಾಂಕ e",
  "ex.carrom":"🎯 ಕೇರಂ ಸ್ಟ್ರೈಕರ್ ಕಾಯಿನ್‌ಗೆ ಹೊಡೆಯುತ್ತದೆ","ex.cradle":"⚪ ನ್ಯೂಟನ್ ತೊಟ್ಟಿಲು","ex.crash":"🚗 ಕಾರು ಡಿಕ್ಕಿ ಪರೀಕ್ಷೆ","ex.bounce":"🎾 ನೆಲದ ಮೇಲೆ ಪುಟಿಯುವ ಚೆಂಡು",
  "v.v1":"ವಸ್ತು 1 ರ ನಂತರದ ವೇಗ v₁","v.v2":"ವಸ್ತು 2 ರ ನಂತರದ ವೇಗ v₂","v.P":"ಒಟ್ಟು ಸಂವೇಗ (ಮೊದಲು = ನಂತರ)","v.K":"ಚಲನ ಶಕ್ತಿ ಮೊದಲು → ನಂತರ","v.L":"ನಷ್ಟವಾದ ಚಲನ ಶಕ್ತಿ",
  "t1":"ಮೊದಲಿನ ಸಂವೇಗ: {m1} × {u1} + {m2} × {u2} = {P} kg·m/s, ನಂತರವೂ ಅಷ್ಟೇ. ಡಿಕ್ಕಿಯ ನಂತರ v₁ = {v1} m/s, v₂ = {v2} m/s.",
  "t2":"e = {e}: ಅವು {app} m/s ನಲ್ಲಿ ಹತ್ತಿರ ಬಂದು {sep} m/s ನಲ್ಲಿ ಬೇರೆಯಾಗುತ್ತವೆ. ಚಲನ ಶಕ್ತಿ {K0} J ನಿಂದ {K1} J ಗೆ ಇಳಿಯುತ್ತದೆ: {pct}% ಶಾಖ, ಶಬ್ದ, ತಗ್ಗುಗಳಾಯಿತು.",
  "t2el":"e = 1, ಪೂರ್ಣ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿ: ಹತ್ತಿರ ಬಂದಷ್ಟೇ ವೇಗದಲ್ಲಿ ಬೇರೆಯಾಗುತ್ತವೆ ({sep} m/s), ಚಲನ ಶಕ್ತಿ ಸ್ವಲ್ಪವೂ ನಷ್ಟವಾಗದು (ಮೊದಲು, ನಂತರ {K0} J).",
  "t2in":"e = 0, ಪೂರ್ಣ ಅಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿ: ವಸ್ತುಗಳು ಅಂಟಿಕೊಂಡು {v} m/s ನಲ್ಲಿ ಜೊತೆಯಾಗಿ ಚಲಿಸುತ್ತವೆ, {pct}% ಚಲನ ಶಕ್ತಿ ನಷ್ಟವಾಗುತ್ತದೆ.",
  "t2n":"ವಸ್ತು 1, ವಸ್ತು 2 ನ್ನು ತಲುಪುತ್ತಿಲ್ಲ (u₁ ≤ u₂), ಆದ್ದರಿಂದ ಅವು ಭೇಟಿಯಾಗುವುದಿಲ್ಲ: ಡಿಕ್ಕಿ ಇಲ್ಲ, ವೇಗಗಳು ಬದಲಾಗುವುದಿಲ್ಲ.",
  "t3":"ಕೇಳಿ: ಅವು ಅಂಟಿಕೊಂಡರೆ (e = 0)? {v} m/s ನಲ್ಲಿ ಚಲಿಸಿ {L} J ಕಳೆದುಕೊಳ್ಳುತ್ತವೆ, ಯಾವುದೇ ಡಿಕ್ಕಿಯಲ್ಲಿ ಇದೇ ಗರಿಷ್ಠ ನಷ್ಟ.",
  "t4.carrom":"ಡಿಕ್ಕಿಯ ನಂತರ ಸ್ಟ್ರೈಕರ್ {v1} m/s, ಕಾಯಿನ್ {v2} m/s ನಲ್ಲಿ ಚಲಿಸುತ್ತವೆ (ಋಣ ಚಿಹ್ನೆ = ಹಿಂದಕ್ಕೆ). ಭಾರವಾದ ಸ್ಟ್ರೈಕರ್ ಮುಂದಕ್ಕೆ ಉರುಳುತ್ತಲೇ ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದೂ ಕಾಯಿನ್ ಹಿಂದೆ ಗುಂಡಿಗೆ ಬೀಳಬಹುದು.",
  "t4.cradle":"e ಸುಮಾರು 1 ಇರುವ ಸಮಾನ ಉಕ್ಕಿನ ಚೆಂಡುಗಳು ವೇಗಗಳನ್ನು ಅದಲುಬದಲು ಮಾಡುತ್ತವೆ: ಮೊದಲ ಚೆಂಡು {v1} m/s, ಕೊನೆಯದು {v2} m/s ನಲ್ಲಿ ಹಾರುತ್ತದೆ. ಎರಡು ಚೆಂಡುಗಳು ಅರ್ಧ ಜವದಲ್ಲಿ ಏಕೆ ಹೊರಬರುವುದಿಲ್ಲ ಎಂದು ಕೇಳಿ.",
  "t4.crash":"ಈ ಡಿಕ್ಕಿಯಲ್ಲಿ {L} J ಚಲನ ಶಕ್ತಿ ಲೋಹವನ್ನು ಬಾಗಿಸಲು ಹೋಗುತ್ತದೆ. ನುಜ್ಜುಗುಜ್ಜಾಗುವ ಭಾಗಗಳನ್ನು ಅದನ್ನು ನಿಧಾನವಾಗಿ ಹೀರಿಕೊಳ್ಳುವಂತೆ ರೂಪಿಸಲಾಗುತ್ತದೆ, ಒಳಗಿರುವವರು ಸುರಕ್ಷಿತವಾಗಿರಲು.",
  "t4.bounce":"ಚೆಂಡು ಬಿದ್ದ ಎತ್ತರದ e² = {e2} ಭಾಗದವರೆಗೆ ಪುಟಿಯುತ್ತದೆ: 1 m ನಿಂದ ಬಿಟ್ಟರೆ ಸುಮಾರು {h} cm ಮೇಲೇರುತ್ತದೆ. ಪುಟಿತಗಳ ನಡುವಿನ ಸಮಯ ಅಳೆದು e ಯನ್ನು ಬೇಗ ಕಂಡುಹಿಡಿಯಬಹುದು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {m1} kg ವಸ್ತು {u1} m/s ನಲ್ಲಿ, {u2} m/s ನಲ್ಲಿ ಚಲಿಸುವ {m2} kg ವಸ್ತುವಿಗೆ ನೇರವಾಗಿ ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತದೆ, e = {e}. ಡಿಕ್ಕಿಯ ನಂತರದ ವೇಗಗಳು ಮತ್ತು ನಷ್ಟವಾದ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"{a} kg ತಳ್ಳುಗಾಡಿ {u} m/s ನಲ್ಲಿ ನಿಶ್ಚಲವಾಗಿರುವ {b} kg ತಳ್ಳುಗಾಡಿಗೆ ಡಿಕ್ಕಿ ಹೊಡೆದು ಅಂಟಿಕೊಳ್ಳುತ್ತದೆ. ಸಾಮಾನ್ಯ ವೇಗ ಮತ್ತು ನಷ್ಟವಾದ ಚಲನ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{m} kg ಚೆಂಡು {w} m/s ನಲ್ಲಿ ನಿಶ್ಚಲವಾಗಿರುವ {n} kg ಚೆಂಡಿಗೆ ಪೂರ್ಣ ಸ್ಥಿತಿಸ್ಥಾಪಕ ನೇರ ಡಿಕ್ಕಿ ಹೊಡೆಯುತ್ತದೆ. ಡಿಕ್ಕಿಯ ನಂತರ ಎರಡೂ ವೇಗಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"{h} m ನಿಂದ ಬಿಟ್ಟ ಚೆಂಡು {h2} m ವರೆಗೆ ಪುಟಿಯುತ್ತದೆ. ಚೆಂಡು ಮತ್ತು ನೆಲದ ನಡುವಿನ ಪುನಃಸ್ಥಾಪನಾ ಗುಣಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "u.stick":"ಅಂಟಿಕೊಳ್ಳುತ್ತವೆ → e = 0","u.elas":"ಸ್ಥಿತಿಸ್ಥಾಪಕ → e = 1",
  "c.before":"ಡಿಕ್ಕಿಗೆ ಮೊದಲು","c.after":"ಡಿಕ್ಕಿಯ ನಂತರ","c.miss":"ಡಿಕ್ಕಿ ಇಲ್ಲ","c.drop":"ಬೀಳುವ ಎತ್ತರ","c.rise":"{p}% ವರೆಗೆ ಏರುತ್ತದೆ",
  "c.kb":"ಮೊದಲು","c.ka":"ನಂತರ","c.kl":"ನಷ್ಟ","c.ke":"ಚಲನ ಶಕ್ತಿ: ವಸ್ತು 1 · ವಸ್ತು 2"
 }
},
// cb = words that win this topic over Momentum (collision, carrom), Impulse (car crash) and GP (bounce); rest/stick/elas/inel help parse()
kw:{
  en:{law:["coefficient of restitution","restitution","elastic collision","inelastic","kinetic energy lost","bounce back","rebound"],
    ex:{carrom:["carrom","striker"],cradle:["newton's cradle","cradle","steel ball"],crash:["crash test","parked car"],bounce:["bounces","bounce","floor"]},
    param:{m1:["mass"],u1:["velocity"],e:["restitution"]},
    cb:["coefficient of restitution","restitution","elastic collision","inelastic","newton's cradle","crash test","rebound","bounces on the floor","stick together"],
    rest:["at rest","parked","stationary"],stick:["stick together","sticks to","perfectly inelastic","move together"],elas:["elastic collision","perfectly elastic","elastic"],inel:["inelastic"]},
  es:{law:["coeficiente de restitución","restitución","choque elástico","choque inelástico","rebote"],
    ex:{carrom:["carrom","percutor"],cradle:["péndulo de newton","cuna de newton"],crash:["prueba de choque","choque de coches"],bounce:["rebota","pelota","suelo"]},
    param:{m1:["masa"],u1:["velocidad"],e:["restitución"]},
    cb:["restitución","elástico","inelástico","péndulo de newton","cuna de newton","prueba de choque","quedan unidos"],
    rest:["en reposo","parado","aparcado"],stick:["quedan unidos","se quedan pegados","perfectamente inelástico"],elas:["elástico"],inel:["inelástico"]},
  hi:{law:["प्रत्यावस्थान","प्रत्यास्थ संघट्ट","अप्रत्यास्थ"],
    ex:{carrom:["कैरम","स्ट्राइकर"],cradle:["न्यूटन का झूला","न्यूटन झूला"],crash:["टक्कर परीक्षण","कार टक्कर"],bounce:["उछल","फ़र्श","गेंद"]},
    param:{m1:["द्रव्यमान"],u1:["वेग"],e:["प्रत्यावस्थान"]},
    cb:["प्रत्यावस्थान","प्रत्यास्थ संघट्ट","अप्रत्यास्थ","न्यूटन का झूला","टक्कर परीक्षण"],
    rest:["विराम","खड़ी"],stick:["चिपक"],elas:["प्रत्यास्थ"],inel:["अप्रत्यास्थ"]},
  te:{law:["ప్రత్యవస్థాన","స్థితిస్థాపక అభిఘాత","అస్థితిస్థాపక","అభిఘాత"],
    ex:{carrom:["క్యారమ్","స్ట్రైకర్"],cradle:["న్యూటన్ ఊయల"],crash:["ఢీ పరీక్ష","కారు ఢీ"],bounce:["ఎగురు","నేలపై","బంతి"]},
    param:{m1:["ద్రవ్యరాశి"],u1:["వేగం"],e:["ప్రత్యవస్థాన"]},
    cb:["ప్రత్యవస్థాన","స్థితిస్థాపక అభిఘాత","అస్థితిస్థాపక","న్యూటన్ ఊయల","ఢీ పరీక్ష"],
    rest:["నిశ్చల"],stick:["అతుక్కు"],elas:["స్థితిస్థాపక"],inel:["అస్థితిస్థాపక"]},
  ta:{law:["மீட்சிக் குணக","மீட்சி மோதல்","மீட்சியற்ற","மோதல்"],
    ex:{carrom:["கேரம்","ஸ்ட்ரைக்கர்"],cradle:["நியூட்டனின் தொட்டில்","நியூட்டன் தொட்டில்"],crash:["மோதல் சோதனை","கார் மோதல்"],bounce:["துள்ளு","தரையில்","பந்து"]},
    param:{m1:["நிறை"],u1:["திசைவேகம்"],e:["மீட்சிக் குணக"]},
    cb:["மீட்சிக் குணக","மீட்சி மோதல்","மீட்சியற்ற","நியூட்டனின் தொட்டில்","மோதல் சோதனை"],
    rest:["ஓய்வில்"],stick:["ஒட்டிக்கொ"],elas:["மீட்சி"],inel:["மீட்சியற்ற"]},
  kn:{law:["ಪುನಃಸ್ಥಾಪನಾ","ಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿ","ಅಸ್ಥಿತಿಸ್ಥಾಪಕ","ಡಿಕ್ಕಿ"],
    ex:{carrom:["ಕೇರಂ","ಸ್ಟ್ರೈಕರ್"],cradle:["ನ್ಯೂಟನ್ ತೊಟ್ಟಿಲು"],crash:["ಡಿಕ್ಕಿ ಪರೀಕ್ಷೆ","ಕಾರು ಡಿಕ್ಕಿ"],bounce:["ಪುಟಿ","ನೆಲದ","ಚೆಂಡು"]},
    param:{m1:["ರಾಶಿ"],u1:["ವೇಗ"],e:["ಪುನಃಸ್ಥಾಪನಾ"]},
    cb:["ಪುನಃಸ್ಥಾಪನಾ","ಸ್ಥಿತಿಸ್ಥಾಪಕ ಡಿಕ್ಕಿ","ಅಸ್ಥಿತಿಸ್ಥಾಪಕ","ನ್ಯೂಟನ್ ತೊಟ್ಟಿಲು","ಡಿಕ್ಕಿ ಪರೀಕ್ಷೆ"],
    rest:["ನಿಶ್ಚಲ"],stick:["ಅಂಟಿಕೊ"],elas:["ಸ್ಥಿತಿಸ್ಥಾಪಕ"],inel:["ಅಸ್ಥಿತಿಸ್ಥಾಪಕ"]}
}
});
})(window.TB);
