// Polarisation of Light (Malus' law) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,person,pick}=TB;
const ID='polarisation', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const RAD=Math.PI/180;
const unp=p=>p.src==='☀';   // '☀' = ordinary (unpolarised) light through two filters; any other value = light that is already polarised
const brw=p=>p.src==='⟋';   // '⟋' = ordinary light reflected from a surface (Brewster's law); th = angle of incidence
// reflection of ordinary light at incidence i on a surface of index n (Fresnel): s and p parts, degree of polarisation of the reflected light
function refl(i,n){ const a=clamp(i>90?180-i:i,0,89.5)*RAD, b=Math.asin(Math.sin(a)/n); let Rs,Rp;
  if(a<1e-4){ Rs=Rp=Math.pow((n-1)/(n+1),2); } else { Rs=Math.pow(Math.sin(a-b)/Math.sin(a+b),2); Rp=Math.pow(Math.tan(a-b)/Math.tan(a+b),2); }
  const sum=Rs+Rp; return {i:a/RAD,rf:b/RAD,Rs,Rp,P:sum>1e-12?100*(Rs-Rp)/sum:0,B:Math.atan(n)/RAD}; }
const N='(\\d+(?:\\.\\d+)?)';
const WM=new RegExp(N+'\\s*(w\\s*/\\s*m\\s*(²|2|\\^\\s*2)|watts? per square met\\S*|vatios por metro cuadrado|वाट प्रति वर्ग मीटर|వాట్/చ\\.మీ|వాట్ ప్రతి చదరపు మీటర్|வாட்/ச\\.மீ|ಚದರ ಮೀಟರ್‌ಗೆ ವಾಟ್|ವಾಟ್/ಚ\\.ಮೀ)');
const PCT=new RegExp(N+'\\s*(%|percent|por ciento|प्रतिशत|శాతం|சதவீத|ಶೇಕಡ)');
// a filter seen face-on: a disc with lines along its transmission axis (angle a from vertical)
function filter(c,x,y,R,a,col){ c.save(); c.translate(x,y); c.fillStyle='rgba(120,144,156,0.35)'; c.beginPath(); c.arc(0,0,R,0,7); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=3; c.stroke();
  c.clip(); c.rotate(a*RAD); c.strokeStyle=col; c.lineWidth=2; c.globalAlpha=0.6; for(let i=-R;i<=R;i+=12){ c.beginPath(); c.moveTo(i,-R); c.lineTo(i,R); c.stroke(); } c.restore();
  c.save(); c.translate(x,y); c.rotate(a*RAD); arrow(c,0,R*0.6,0,-R*0.9,col,null,4); arrow(c,0,-R*0.6,0,R*0.9,col,null,4); c.restore(); }
// light vibrations along the beam: lines at angle a from vertical, amplitude A (px)
function vib(c,x1,x2,y,A,a,t,col,unpol){ c.save(); c.strokeStyle=col; c.lineWidth=3; c.lineCap='round';
  for(let x=x1;x<=x2;x+=22){ const s=Math.sin((x-x1)/22*1.1-t*5), b=unpol?((x*7.3+t*90)%180):a, h=A*s;
    c.beginPath(); c.moveTo(x-h*Math.sin(b*RAD),y+h*Math.cos(b*RAD)); c.lineTo(x+h*Math.sin(b*RAD),y-h*Math.cos(b*RAD)); c.stroke(); } c.restore(); }
function eye(c,x,y,glow){ c.save(); c.fillStyle='#fafafa'; c.beginPath(); c.ellipse(x,y,26,15,0,0,7); c.fill(); c.fillStyle='#5d4037'; c.beginPath(); c.arc(x-6,y,10,0,7); c.fill();
  c.fillStyle='#000'; c.beginPath(); c.arc(x-6,y,5,0,7); c.fill(); c.globalAlpha=clamp(glow,0,1)*0.8; c.fillStyle='#fff59d'; c.beginPath(); c.arc(x-6,y,22,0,7); c.fill(); c.restore(); }
// Brewster mode: ordinary light reflected from a surface; at tan θ_B = n the reflected light is fully polarised (dots only)
function drawB(c,W,H,p,t,ex){
  const done=t>=999, tt=done?0.3:t, n=ex.n||1.33, b=refl(p.th,n), ink=THEME.ink, lc=THEME.gold, X=440, Y=320, L=250;
  sky(c,W,H); c.fillStyle=ex.id==='lake'?'rgba(41,121,255,0.35)':'rgba(144,164,174,0.35)'; c.fillRect(0,Y,W,H-Y);
  if(ex.id==='lake'){ c.fillStyle='#689f38'; c.beginPath(); c.moveTo(0,Y); c.lineTo(120,Y-60); c.lineTo(260,Y); c.fill(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(90,70,30,0,7); c.fill(); }
  c.strokeStyle=ink; c.lineWidth=3; c.beginPath(); c.moveTo(0,Y); c.lineTo(W,Y); c.stroke();
  c.save(); c.setLineDash([6,6]); c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(X,Y-230); c.lineTo(X,Y+200); c.stroke(); c.restore();
  const a=b.i*RAD, f=b.rf*RAD, P0=[X-L*Math.sin(a),Y-L*Math.cos(a)], PR=[X+L*Math.sin(a),Y-L*Math.cos(a)], PT=[X+190*Math.sin(f),Y+190*Math.cos(f)];
  const kR=clamp(Math.sqrt((b.Rs+b.Rp)/2)*3,0.25,1);
  arrow(c,P0[0],P0[1],X,Y,lc,null,4); c.save(); c.globalAlpha=kR; arrow(c,X,Y,PR[0],PR[1],lc,null,4); c.restore(); arrow(c,X,Y,PT[0],PT[1],THEME.vel,null,3);
  // vibration marks: dots = across the page (s), short lines = in the page (p)
  const marks=(A,B,ds,ls)=>{ for(let k=1;k<=4;k++){ const q=(k/5+(done?0:(tt*0.25)%0.2))%1, x=A[0]+(B[0]-A[0])*q, y=A[1]+(B[1]-A[1])*q, ux=(B[0]-A[0]), uy=(B[1]-A[1]), m=Math.hypot(ux,uy)||1;
    if(ds>0.02){ c.fillStyle=lc; c.beginPath(); c.arc(x,y,3+4*ds,0,7); c.fill(); }
    if(ls>0.02){ const h=14*ls; c.strokeStyle=lc; c.lineWidth=3; c.beginPath(); c.moveTo(x-uy/m*h,y+ux/m*h); c.lineTo(x+uy/m*h,y-ux/m*h); c.stroke(); } } };
  const sum=b.Rs+b.Rp||1; marks(P0,[X,Y],1,1); marks([X,Y],PR,Math.min(1,b.Rs/sum*2),Math.min(1,b.Rp/sum*2));
  c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.arc(X,Y,60,-Math.PI/2-a,-Math.PI/2); c.stroke(); c.beginPath(); c.arc(X,Y,60,-Math.PI/2,-Math.PI/2+a); c.stroke();
  label(c,'θ = '+fmt(b.i,1)+'°',X-90,Y-110,THEME.good,15); label(c,'r = '+fmt(b.rf,1)+'°',X+90,Y+120,THEME.vel,15);
  label(c,'n = '+fmt(n),860,Y+40,ink,16); label(c,tx('c.refl')+': '+fmt(b.P)+'%',clamp(PR[0],560,800),clamp(PR[1]-30,40,Y-30),lc,15);
  if(Math.abs(b.i-b.B)<1) label(c,tx('c.brew'),X,Y+170,THEME.good,16);
  readout(c,['tan θ_B = n = '+fmt(n),'θ_B = '+fmt(b.B,1)+'°','θ = '+fmt(b.i,1)+'°','P = '+fmt(b.P)+'%'],W,10);
}
TB.topic({
id:ID, subj:'phy', ord:11.4, short:"I = I₀ cos²θ",
hint:["angle"],
route:[{re:"polari[sz]|malus|polaroid|polarizad|3d glasses|crossed filters", kw:'pb', s:12}],
formula:'I = I₀ cos²θ',
params:{ src:{l:'p.src',choice:['↕','☀','⟋']}, I0:{l:'p.I0',u:'W/m²',min:1,max:1000,step:1}, th:{l:'p.th',u:'°',min:0,max:180,step:1,kind:'angle'} },
examples:[
  {id:'glare',set:{src:'↕',I0:600,th:90}},
  {id:'cinema',set:{src:'↕',I0:200,th:0}},
  {id:'phone',set:{src:'↕',I0:400,th:45}},
  {id:'camera',set:{src:'☀',I0:1000,th:60}},
  {id:'lake',set:{src:'⟋',I0:500,th:53},n:1.33}
],
calc(p){ const I1=unp(p)?p.I0/2:p.I0, c2=Math.pow(Math.cos(p.th*RAD),2), I=I1*c2, I2=I1*(1-c2); return {I1,c2,I,I2,pct:100*I/p.I0}; },
vals(p,r,ex){ if(brw(p)){ const b=refl(p.th,ex.n||1.33); return [[tx('v.I0'),fmt(p.I0)+' W/m²'],['n',fmt(ex.n||1.33)],[tx('v.inc'),fmt(b.i,1)+'°'],[tx('v.B'),fmt(b.B,1)+'°'],[tx('v.P'),fmt(b.P,1)+'%'],[tx('v.IR'),fmt(p.I0*(b.Rs+b.Rp)/2,1)+' W/m²']]; }
  const v=[[tx('v.I0'),fmt(p.I0)+' W/m²']]; if(unp(p)) v.push([tx('v.I1'),fmt(r.I1)+' W/m²']);
  return v.concat([[tx('v.th'),fmt(p.th)+'°'],['cos²θ',fmt(r.c2,3)],[tx('v.I'),fmt(r.I)+' W/m² ('+fmt(r.pct)+'%)']]).concat(ex.id==='cinema'?[[tx('v.I2'),fmt(r.I2)+' W/m²']]:[]); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v), I0=fmt(p.I0), th=fmt(p.th), wm=S('wm');
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const idea=S('idea');
  if(brw(p)){ const n=ex.n||1.33, b=refl(p.th,n), at=Math.abs(b.i-b.B)<1, v={I0,wm,n:fmt(n),i:fmt(b.i,1),B:fmt(b.B,1),P:fmt(b.P),rf:fmt(b.rf,1)};
    out.push(S(ex.id==='lake'?'b1lake':'b1surf',v));
    out.push(idea+' '+S('b2'));
    out.push(S('b3',v));
    out.push(S(at?'b4at':'b4',v));
    out.push(S('sun'));
    out.push(S(at?'tryB1':'tryB2',v)); return out; }
  const u=unp(p), v={I0,wm,th,I1:fmt(r.I1),c2:fmt(r.c2,3),eq:eq(r.I1*pr(fmt(r.c2,3)),fmt(r.I)),I:fmt(r.I),pct:fmt(r.pct),I2:fmt(r.I2)};
  out.push(u?S(ex.id==='camera'?'u1cam':'u1',v):S({glare:'polGlare',cinema:'polCinema',phone:'polPhone'}[ex.id]||'pol',v));
  out.push(idea+' '+S('part'));
  if(u) out.push(S('half',v));
  out.push(S('share',v));
  out.push({glare:S('endGlare'),cinema:S('endCinema',v),phone:S('endPhone'),camera:S('sunF')}[ex.id]||'');
  out.push(S('try'));
  return out.filter(Boolean); },
talk(p,r,ex){ const v={I0:fmt(p.I0),I1:fmt(r.I1),th:fmt(p.th),I:fmt(r.I),pct:fmt(r.pct),I2:fmt(r.I2)};
  if(brw(p)){ const n=ex.n||1.33, b=refl(p.th,n), w={n:fmt(n),i:fmt(b.i,1),B:fmt(b.B,1),P:fmt(b.P),rf:fmt(b.rf,1)};
    return [tx('t1b',w), tx(Math.abs(b.i-b.B)<1?'t2bB':'t2b',w), tx('t3b'), tx('t4.'+ex.id,v), tx('t5')]; }
  return [tx(unp(p)?'t1u':'t1p',v), tx('t2'), tx('t3'), tx('t4.'+ex.id,v), tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  if(brw(p)) return drawB(c,W,H,p,t,ex);
  const done=t>=999, tt=done?0.3:t, u=unp(p), cy=250, ink=THEME.ink, lc=ex.id==='cinema'||ex.id==='phone'?'#fff176':THEME.gold;
  if(ex.id==='cinema') sky(c,W,H,'#120d1c','#1c1528'); else if(ex.id==='phone') sky(c,W,H,'#1d1a16','#2a241d'); else sky(c,W,H);
  if(ex.id==='glare'){ c.fillStyle='#546e7a'; c.fillRect(0,400,W,140); c.fillStyle='#fff'; for(let x=0;x<W;x+=90) c.fillRect(x+((tt*60)%90),468,46,6); }
  if(ex.id==='camera'){ c.fillStyle='#689f38'; c.beginPath(); c.moveTo(0,420); c.lineTo(260,330); c.lineTo(520,410); c.lineTo(760,320); c.lineTo(W,400); c.lineTo(W,H); c.lineTo(0,H); c.fill(); }
  // the source
  const x0=110;
  if(ex.id==='camera'||(u&&ex.id!=='cinema'&&ex.id!=='phone')){ c.fillStyle='#ffd54f'; c.beginPath(); c.arc(x0-30,cy,42,0,7); c.fill(); }
  else if(ex.id==='glare'){ c.fillStyle='#ffd54f'; c.beginPath(); c.arc(380,60,30,0,7); c.fill(); c.fillStyle='rgba(255,255,255,0.75)'; c.beginPath(); c.ellipse(x0-20,cy+40,70,18,0,0,7); c.fill(); }
  else if(ex.id==='cinema'){ c.fillStyle='#eceff1'; c.fillRect(20,120,90,230); c.fillStyle='#e57373'; c.fillRect(30,150,34,60); c.fillStyle='#64b5f6'; c.fillRect(60,170,34,60); }
  else { c.fillStyle='#212121'; rr(c,30,140,96,200,14); c.fill(); c.fillStyle='#4fc3f7'; rr(c,38,152,80,176,6); c.fill(); }
  // filters and light
  const xa=u?320:250, xb=560, xd=820, A=46;
  if(u){ vib(c,x0+30,xa-80,cy,A,0,tt,lc,true); filter(c,xa,cy,70,0,THEME.good); label(c,tx('c.pol'),xa,cy+100,THEME.good,15); vib(c,xa+80,xb-80,cy,A*0.71,0,tt,lc); }
  else vib(c,x0+40,xb-80,cy,A,0,tt,lc);
  filter(c,xb,cy,70,p.th,THEME.gold); label(c,tx('c.ana')+' θ = '+fmt(p.th)+'°',xb,cy+100,THEME.gold,15);
  const At=A*(u?0.71:1)*Math.abs(Math.cos(p.th*RAD)); if(At>0.5) vib(c,xb+80,xd-60,cy,At,p.th,tt,lc);
  // the viewer
  if(ex.id==='camera'){ c.fillStyle='#263238'; rr(c,xd-30,cy-40,110,80,10); c.fill(); c.fillStyle='#455a64'; c.beginPath(); c.arc(xd-24,cy,30,0,7); c.fill(); c.globalAlpha=clamp(r.I/p.I0*2,0,1); c.fillStyle='#fff59d'; c.beginPath(); c.arc(xd-24,cy,18,0,7); c.fill(); c.globalAlpha=1; }
  else eye(c,xd,cy,r.I/p.I0);
  if(ex.id==='cinema'){ eye(c,xd,cy+120,r.I2/p.I0); label(c,tx('c.other')+': '+fmt(r.I2)+' W/m²',xd-20,cy+160,THEME.vel,15); }
  // meter
  const mx=640, my=430, mw=280, f=clamp(r.I/p.I0,0,1); c.fillStyle=THEME.panel; rr(c,mx,my,mw,26,8); c.fill(); c.fillStyle=THEME.gold; rr(c,mx,my,Math.max(6,mw*f),26,8); c.fill();
  label(c,'I = '+fmt(r.I)+' W/m² ('+fmt(r.pct)+'%)',mx+mw/2,my+52,ink,16);
  readout(c,['I₀ = '+fmt(p.I0)+' W/m²'].concat(u?['I₁ = I₀ ÷ 2 = '+fmt(r.I1)+' W/m²']:[]).concat(['θ = '+fmt(p.th)+'°','I = '+(u?'I₁':'I₀')+' cos²θ = '+fmt(r.I)+' W/m²']),14,10);
},
problems(p,r,ex){
  const n0=ex.n||1.33, b0=refl(p.th,n0), u=unp(p), cur=brw(p)?{from:true,q:tx('q1b',{n:fmt(n0),i:fmt(b0.i,1)}),steps:['tan θ_B = n',`θ_B = tan⁻¹(${fmt(n0)}) = ${fmt(b0.B,1)}°`,tx(Math.abs(b0.i-b0.B)<1?'s1bY':'s1bN',{P:fmt(b0.P)})],ans:`θ_B = ${fmt(b0.B,1)}°`}:{from:true,q:tx(u?'q1u':'q1p',{I0:fmt(p.I0),th:fmt(p.th)}),
    steps:(u?[`I₁ = ${fmt(p.I0)} ÷ 2 = ${fmt(r.I1)} W/m²`]:[]).concat(['I = '+(u?'I₁':'I₀')+' cos²θ',`I = ${fmt(r.I1)} × cos²${fmt(p.th)}° = ${fmt(r.I1)} × ${fmt(r.c2,3)}`]),ans:`I = ${fmt(r.I)} W/m²`};
  const C={30:0.75,45:0.5,60:0.25,90:0};
  const I2=pick([200,400,600,800]), t2=pick([30,45,60]);
  const q2={q:tx('q2',{I0:I2,th:t2}),steps:['I = I₀ cos²θ',`I = ${I2} × cos²${t2}° = ${I2} × ${C[t2]}`],ans:`I = ${fmt(I2*C[t2])} W/m²`};
  const I3=pick([400,600,800,1000]), t3=pick([30,45,60,90]);
  const q3={q:tx('q3',{I0:I3,th:t3}),steps:[`I₁ = ${I3} ÷ 2 = ${I3/2} W/m²`,`I = ${I3/2} × cos²${t3}° = ${I3/2} × ${C[t3]}`],ans:`I = ${fmt(I3/2*C[t3])} W/m²`};
  const P4=pick([[75,30],[50,45],[25,60],[0,90]]);
  const q4={q:tx('q4',{pct:P4[0]}),steps:[`cos²θ = ${P4[0]} ÷ 100 = ${P4[0]/100}`,`cos θ = ${fmt(Math.sqrt(P4[0]/100),3)}`],ans:`θ = ${P4[1]}°`};
  const [B5,n5]=pick([[60,1.73],[57,1.54],[53,1.33],[58,1.6],[55,1.43]]);
  const q5={q:tx('q5',{B:B5}),steps:['tan θ_B = n',`n = tan ${B5}° = ${fmt(n5,2)}`,`r = 90° − ${B5}° = ${90-B5}°`],ans:`n ≈ ${fmt(n5,2)}, r = ${90-B5}°`};
  const n6=pick([1.33,1.5,1.6,1.73]), B6=Math.atan(n6)/RAD;
  const q6={q:tx('q6',{n:n6}),steps:['tan θ_B = n',`θ_B = tan⁻¹(${n6}) = ${fmt(B6,1)}°`],ans:`θ_B = ${fmt(B6,1)}°`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const K=x.KW||{}; let m;
  if(x.has(q,K.brew||[])) setP('src','⟋',tx('und.b')); else if(x.has(q,K.unpol||[])) setP('src','☀',tx('und.u')); else if(x.has(q,K.pol||[])) setP('src','↕',tx('und.p'));
  if((m=WM.exec(q))){ setP('I0',+m[1]); take(+m[1]); }
  const a=x.byKind('angle'); if(a[0]){ setP('th',a[0].v); a[0].kind='used'; }
  else if(x.has(q,K.crossed||[])) setP('th',90,'θ = 90°');
  if((m=PCT.exec(q))) take(+m[1]);
},
tests:[
  ["en","polarised sunglasses: road glare of 600 W/m² meets a lens at 90° to it","glare",{"src":"↕","I0":600,"th":90}],
  ["en","3D cinema glasses: polarised picture of 200 W/m², lens at 0°","cinema",{"src":"↕","I0":200,"th":0}],
  ["en","malus law: LCD phone screen gives 400 W/m² of polarised light, viewed through polaroid sunglasses tilted 45°","phone",{"src":"↕","I0":400,"th":45}],
  ["en","camera with two polarising filters: unpolarised sunlight 1000 W/m², filters at 60 degrees","camera",{"src":"☀","I0":1000,"th":60}],
  ["es","polarización: gafas de sol polarizadas y reflejo de la carretera de 600 W/m² a 90°","glare",{"src":"↕","I0":600,"th":90}],
  ["es","ley de Malus: pantalla LCD de un móvil, 400 W/m², gafas polarizadas giradas 45°","phone",{"src":"↕","I0":400,"th":45}],
  ["hi","ध्रुवण: 3D सिनेमा चश्मा, 200 W/m² का ध्रुवित चित्र, लेंस 0° पर","cinema",{"src":"↕","I0":200,"th":0}],
  ["hi","मैलस का नियम: कैमरे पर दो ध्रुवक फ़िल्टर, अध्रुवित धूप 1000 W/m², फ़िल्टर 60 डिग्री पर","camera",{"src":"☀","I0":1000,"th":60}],
  ["te","ధ్రువణం: పోలరాయిడ్ కళ్లద్దాలు, రోడ్డు మెరుపు 600 W/m², కటకం 90 డిగ్రీల వద్ద","glare",{"src":"↕","I0":600,"th":90}],
  ["te","మాలస్ నియమం: ఫోన్ ఎల్‌సీడీ తెర 400 W/m², కళ్లద్దాలు 45 డిగ్రీలు వంచి","phone",{"src":"↕","I0":400,"th":45}],
  ["ta","தள விளைவு: 3D திரையரங்கக் கண்ணாடி, 200 W/m² படம், வில்லை 0° இல்","cinema",{"src":"↕","I0":200,"th":0}],
  ["ta","மாலஸ் விதி: கேமராவில் இரண்டு வடிகட்டிகள், தளவிளைவு அடையாத சூரிய ஒளி 1000 W/m², 60 பாகை","camera",{"src":"☀","I0":1000,"th":60}],
  ["kn","ಧ್ರುವೀಕರಣ: ಧ್ರುವೀಕೃತ ತಂಪು ಕನ್ನಡಕ, ರಸ್ತೆಯ ಹೊಳಪು 600 W/m², ಮಸೂರ 90 ಡಿಗ್ರಿ","glare",{"src":"↕","I0":600,"th":90}],
  ["kn","ಮಾಲಸ್ ನಿಯಮ: ಫೋನ್ ಎಲ್‌ಸಿಡಿ ಪರದೆ 400 W/m², ಕನ್ನಡಕ 45 ಡಿಗ್ರಿ ಓರೆ","phone",{"src":"↕","I0":400,"th":45}],
  ["en","Brewster's law: sunlight of 500 W/m² reflects off a lake at 53 degrees","lake",{"src":"⟋","I0":500,"th":53}],
  ["en","road glare polarised by reflection: Brewster angle, light hits at 60°","glare",{"src":"⟋","th":60}],
  ["es","ley de Brewster: luz del sol de 500 W/m² reflejada en un lago a 53°","lake",{"src":"⟋","I0":500,"th":53}],
  ["hi","ब्रूस्टर नियम: झील से परावर्तित धूप, आपतन कोण 50°","lake",{"src":"⟋","th":50}],
  ["te","బ్రూస్టర్ నియమం: సరస్సు నుంచి పరావర్తన కాంతి, పతన కోణం 53°","lake",{"src":"⟋","th":53}],
  ["ta","புரூஸ்டர் விதி: ஏரியிலிருந்து எதிரொளித்த ஒளி, படுகோணம் 45°","lake",{"src":"⟋","th":45}],
  ["kn","ಬ್ರೂಸ್ಟರ್ ನಿಯಮ: ಸರೋವರದಿಂದ ಪ್ರತಿಫಲಿತ ಬೆಳಕು, ಪತನ ಕೋನ 53°","lake",{"src":"⟋","th":53}]
],
i18n:{
 en:{
   "sw.wm":"W/m² (watts per square metre: how bright)","sw.idea":"Light is a wave that wiggles <b>across</b> its path. A polarising filter is like a fence with slots: only the wiggle along its slots gets through.","sw.b1lake":"Ordinary sunlight (wiggling every which way), {I0} {wm}, hits a lake with index n = {n} (how much it slows light) at {i}° from the normal (the line at right angles to the surface).","sw.b1surf":"Ordinary sunlight (wiggling every which way), {I0} {wm}, hits a surface with index n = {n} (how much it slows light) at {i}° from the normal (the line at right angles to the surface).","sw.b2":"Light bouncing off water or glass comes back wiggling mostly <b>along</b> the surface: it is partly polarised.","sw.b3":"At one special angle, <b>Brewster's angle</b>, the reflection is completely polarised. It is the angle whose \"tan\" (a calculator button) equals n = {n}: here {B}°.","sw.b4at":"At {i}° the reflected light is <b>{P}% polarised</b>: completely, so polarised sunglasses block all the glare. The light that goes into the water bends to {rf}°.","sw.b4":"At {i}° the reflected light is <b>{P}% polarised</b>. The light that goes into the water bends to {rf}°.","sw.sun":"Never look straight at the Sun, even through sunglasses.","sw.tryB1":"Try it: move the angle away from {B}° and watch the short lines come back on the reflected ray.","sw.tryB2":"Try it: set the angle to {B}° and watch \"Brewster angle!\" appear.","sw.u1":"Ordinary light (wiggling every which way), {I0} {wm}, passes through two polarising filters whose slots are {th}° apart.","sw.u1cam":"Ordinary light (wiggling every which way), {I0} {wm}, passes through two polarising filters whose slots are {th}° apart, on a camera lens.","sw.polGlare":"Glare off a road is already polarised (wiggling one way only), {I0} {wm}. It meets a filter turned {th}° from that direction.","sw.polCinema":"One picture in a 3D cinema is already polarised (wiggling one way only), {I0} {wm}. It meets a filter turned {th}° from that direction.","sw.polPhone":"Light from a phone screen is already polarised (wiggling one way only), {I0} {wm}. It meets a filter turned {th}° from that direction.","sw.pol":"Light is already polarised (wiggling one way only), {I0} {wm}. It meets a filter turned {th}° from that direction.","sw.part":"A filter at an angle lets part through: all at 0°, half at 45°, none at 90°.","sw.half":"The first filter passes half of ordinary light: {I0} ÷ 2 = {I1} W/m².","sw.share":"Share passed = (cos {th}°)² = {c2} (\"cos\" is a calculator button: 1 at 0°, 0 at 90°). So {I1} × {c2} {eq} <b>{I} W/m²</b>, {pct}% of the start.","sw.endGlare":"Polarised sunglasses are turned 90° to the glare, so they block it while other light still gets through.","sw.endCinema":"The other eye's lens is turned 90°, so it gets {I2} W/m² of this picture: each eye sees its own picture.","sw.endPhone":"That is why a phone screen dims through polarised sunglasses when you tilt your head.","sw.sunF":"Never look straight at the Sun, even through filters.","sw.try":"Try it: turn the filter angle θ to 90° and watch the light go dark.",
  "name":"Polarisation of Light (Malus' Law)",
  "fsub":"light already polarised: I = I₀ cos²θ · ordinary light through two filters: I = (I₀ ÷ 2) cos²θ; θ = angle between the filter axes",
  "idea":"Light is a transverse wave: it vibrates across its direction of travel. A polarising filter lets through only the vibration along its axis. A second filter at angle θ passes the fraction cos²θ: all at 0°, half at 45°, none at 90°.",
  "p.src":"light in (↕ polarised · ☀ ordinary · ⟋ reflected)","p.I0":"intensity in I₀","p.th":"filter angle θ",
  "ex.glare":"🕶️ Sunglasses against road glare","ex.cinema":"🎬 3D cinema glasses","ex.phone":"📱 Phone screen through sunglasses","ex.camera":"📷 Two filters on a camera lens",
  "v.I0":"intensity in","v.I1":"after the first filter","v.th":"angle between axes","v.I":"intensity out","v.I2":"other eye gets",
  "t1p":"Polarised light of {I0} W/m² meets a filter turned {th}° from it: I = I₀ cos²θ = {I} W/m², so {pct}% gets through.",
  "t1u":"Ordinary light of {I0} W/m²: the first filter passes half, {I1} W/m². The second, at {th}°, passes {I} W/m², {pct}% of the start.",
  "t2":"Only the part of the vibration along the filter's axis passes. Its amplitude is cos θ of the original, and intensity goes as amplitude squared: cos²θ.",
  "t3":"Ask: wearing polarised sunglasses, tilt your head while looking at a phone screen. Why does it go dark? (The screen's light is polarised; at 90° the lens blocks it.)",
  "t4.glare":"Glare off a road or water is mostly polarised sideways. Polarised sunglasses pass only up-and-down vibration (θ = 90° to the glare), so they cut the glare and let other light through.",
  "t4.cinema":"3D cinema: the two pictures are polarised at right angles, and each lens passes one of them. Here this eye gets {I} W/m² and the other eye {I2} W/m².",
  "t4.phone":"An LCD screen makes its picture by turning polarisation, and its front filter leaves the light polarised. That is why the screen dims through polarised sunglasses.",
  "t4.camera":"Two filters make a dimmer: turning the front one darkens the scene smoothly. One filter also deepens a blue sky and removes reflections. Never look straight at the Sun, even through filters.",
  "q1p":"On the board: polarised light of {I0} W/m² meets a filter at {th}°. What intensity gets through?",
  "q1u":"On the board: ordinary light of {I0} W/m² passes two filters whose axes are {th}° apart. What intensity comes out?",
  "q2":"Polarised light of {I0} W/m² falls on a polaroid whose axis is at {th}° to the light. Find the intensity that passes.",
  "q3":"Ordinary (unpolarised) light of {I0} W/m² passes two polaroids with axes {th}° apart. Find the final intensity.",
  "q4":"At what angle must a filter be turned to let through {pct}% of polarised light?",
  "und.u":"ordinary light ☀","und.p":"polarised light ↕",
  "c.pol":"filter 1","c.ana":"filter","c.other":"other eye",
  "ex.lake":"🏞️ Glare off a lake (Brewster)",
  "v.inc":"angle of incidence",
  "v.B":"Brewster angle θ_B",
  "v.P":"reflected light polarised",
  "v.IR":"reflected intensity",
  "t1b":"Ordinary light hits a surface with n = {n} at {i}°. The reflected light is {P}% polarised (vibrating along the surface), and the refracted ray bends to {rf}°.",
  "t2b":"Brewster's law: tan θ_B = n, so θ_B = {B}° here. Only at this angle is the reflected light completely polarised; move θ towards {B}° and watch the short lines on the reflected ray vanish.",
  "t2bB":"This is the Brewster angle: tan θ_B = n gives θ_B = {B}°. The reflected light is completely polarised, and the reflected and refracted rays are exactly 90° apart (θ + r = 90°).",
  "t3b":"Ask: why do anglers wear polarised sunglasses? (Light reflected from water near the Brewster angle is polarised sideways; the glasses block it, so they can see the fish below.)",
  "t4.lake":"At about 53° the glare off a lake is fully polarised (water n = 1.33). Polarised sunglasses cut it, and photographers use a polarising filter to see into the water. Never look straight at the Sun.",
  "t5":"Ways to polarise light: a polaroid filter, reflection (Brewster's law, tan θ_B = n) and scattering: blue sky light at 90° to the Sun is partly polarised. Sound cannot be polarised, because it is a longitudinal wave.",
  "q1b":"On the board: ordinary light falls on a surface with n = {n} at {i}°. Find the Brewster angle. Is the reflected light completely polarised?",
  "s1bY":"θ equals θ_B, so the reflected light is completely polarised ({P}%)",
  "s1bN":"θ is not θ_B, so the reflected light is only partly polarised ({P}%)",
  "q5":"Light reflected from a glass plate is completely polarised when the angle of incidence is {B}°. Find the refractive index of the glass and the angle of refraction.",
  "q6":"Find the Brewster angle for a transparent material with refractive index n = {n}.",
  "und.b":"reflected light ⟋ (Brewster)",
  "c.refl":"reflected, polarised",
  "c.brew":"Brewster angle!"
 },
 es:{
   "sw.wm":"W/m² (vatios por metro cuadrado: qué tan brillante)","sw.idea":"La luz es una onda que vibra <b>de lado</b> respecto a su camino. Un filtro polarizador es como una valla con ranuras: solo pasa la vibración a lo largo de sus ranuras.","sw.b1lake":"La luz común del Sol (que vibra en todas direcciones), {I0} {wm}, llega a un lago con índice n = {n} (cuánto frena la luz) a {i}° de la normal (la línea en ángulo recto con la superficie).","sw.b1surf":"La luz común del Sol (que vibra en todas direcciones), {I0} {wm}, llega a una superficie con índice n = {n} (cuánto frena la luz) a {i}° de la normal (la línea en ángulo recto con la superficie).","sw.b2":"La luz que rebota en el agua o el vidrio vuelve vibrando sobre todo <b>a lo largo</b> de la superficie: está en parte polarizada.","sw.b3":"En un ángulo especial, el <b>ángulo de Brewster</b>, el reflejo queda totalmente polarizado. Es el ángulo cuya \"tan\" (una tecla de la calculadora) es igual a n = {n}: aquí {B}°.","sw.b4at":"A {i}° la luz reflejada está <b>{P}% polarizada</b>: totalmente, así que las gafas de sol polarizadas bloquean todo el reflejo. La luz que entra al agua se desvía a {rf}°.","sw.b4":"A {i}° la luz reflejada está <b>{P}% polarizada</b>. La luz que entra al agua se desvía a {rf}°.","sw.sun":"Nunca mires directamente al Sol, ni siquiera con gafas de sol.","sw.tryB1":"Pruébalo: aleja el ángulo de {B}° y mira cómo vuelven las rayitas en el rayo reflejado.","sw.tryB2":"Pruébalo: pon el ángulo en {B}° y mira cómo aparece \"¡ángulo de Brewster!\".","sw.u1":"La luz común (que vibra en todas direcciones), {I0} {wm}, pasa por dos filtros polarizadores cuyas ranuras están a {th}° entre sí.","sw.u1cam":"La luz común (que vibra en todas direcciones), {I0} {wm}, pasa por dos filtros polarizadores cuyas ranuras están a {th}° entre sí, en el objetivo de una cámara.","sw.polGlare":"El reflejo de una carretera ya está polarizado (vibra en una sola dirección), {I0} {wm}. Llega a un filtro girado {th}° respecto a esa dirección.","sw.polCinema":"Una imagen en un cine 3D ya está polarizada (vibra en una sola dirección), {I0} {wm}. Llega a un filtro girado {th}° respecto a esa dirección.","sw.polPhone":"La luz de la pantalla de un teléfono ya está polarizada (vibra en una sola dirección), {I0} {wm}. Llega a un filtro girado {th}° respecto a esa dirección.","sw.pol":"La luz ya está polarizada (vibra en una sola dirección), {I0} {wm}. Llega a un filtro girado {th}° respecto a esa dirección.","sw.part":"Un filtro inclinado deja pasar una parte: todo a 0°, la mitad a 45°, nada a 90°.","sw.half":"El primer filtro deja pasar la mitad de la luz común: {I0} ÷ 2 = {I1} W/m².","sw.share":"Parte que pasa = (cos {th}°)² = {c2} (\"cos\" es una tecla de la calculadora: 1 a 0°, 0 a 90°). Así, {I1} × {c2} {eq} <b>{I} W/m²</b>, el {pct}% del inicio.","sw.endGlare":"Las gafas de sol polarizadas están giradas 90° respecto al reflejo, así que lo bloquean y aún dejan pasar otra luz.","sw.endCinema":"La lente del otro ojo está girada 90°, así que recibe {I2} W/m² de esta imagen: cada ojo ve su propia imagen.","sw.endPhone":"Por eso la pantalla de un teléfono se oscurece con gafas de sol polarizadas cuando inclinas la cabeza.","sw.sunF":"Nunca mires directamente al Sol, ni siquiera a través de filtros.","sw.try":"Pruébalo: gira el ángulo del filtro θ hasta 90° y mira cómo se apaga la luz.",
  "name":"Polarización de la luz (ley de Malus)",
  "fsub":"luz ya polarizada: I = I₀ cos²θ · luz común a través de dos filtros: I = (I₀ ÷ 2) cos²θ; θ = ángulo entre los ejes",
  "idea":"La luz es una onda transversal: vibra de lado respecto a su avance. Un filtro polarizador solo deja pasar la vibración a lo largo de su eje. Un segundo filtro a un ángulo θ deja pasar la fracción cos²θ: todo a 0°, la mitad a 45°, nada a 90°.",
  "p.src":"luz que entra (↕ polarizada · ☀ común · ⟋ reflejada)","p.I0":"intensidad de entrada I₀","p.th":"ángulo del filtro θ",
  "ex.glare":"🕶️ Gafas de sol contra el reflejo de la carretera","ex.cinema":"🎬 Gafas de cine 3D","ex.phone":"📱 Pantalla del móvil con gafas de sol","ex.camera":"📷 Dos filtros en una cámara",
  "v.I0":"intensidad de entrada","v.I1":"tras el primer filtro","v.th":"ángulo entre ejes","v.I":"intensidad de salida","v.I2":"el otro ojo recibe",
  "t1p":"Luz polarizada de {I0} W/m² llega a un filtro girado {th}°: I = I₀ cos²θ = {I} W/m², así que pasa el {pct}%.",
  "t1u":"Luz común de {I0} W/m²: el primer filtro deja pasar la mitad, {I1} W/m². El segundo, a {th}°, deja {I} W/m², el {pct}% del inicio.",
  "t2":"Solo pasa la parte de la vibración a lo largo del eje. Su amplitud es cos θ de la original, y la intensidad va con la amplitud al cuadrado: cos²θ.",
  "t3":"Pregunta: con gafas polarizadas, inclina la cabeza mirando la pantalla del móvil. ¿Por qué se oscurece? (Su luz está polarizada; a 90° la lente la bloquea.)",
  "t4.glare":"El reflejo de una carretera o del agua está polarizado casi todo de lado. Las gafas polarizadas solo dejan pasar la vibración vertical (θ = 90° respecto al reflejo): cortan el reflejo y dejan pasar el resto.",
  "t4.cinema":"Cine 3D: las dos imágenes están polarizadas en ángulo recto y cada lente deja pasar una. Aquí este ojo recibe {I} W/m² y el otro {I2} W/m².",
  "t4.phone":"Una pantalla LCD forma la imagen girando la polarización, y su filtro delantero deja la luz polarizada. Por eso se oscurece vista con gafas polarizadas.",
  "t4.camera":"Dos filtros forman un regulador: al girar el delantero la escena se oscurece poco a poco. Un solo filtro también oscurece el cielo azul y quita reflejos. Nunca mires directamente al Sol, ni siquiera con filtros.",
  "q1p":"En la pizarra: luz polarizada de {I0} W/m² llega a un filtro a {th}°. ¿Qué intensidad pasa?",
  "q1u":"En la pizarra: luz común de {I0} W/m² pasa por dos filtros con ejes a {th}°. ¿Qué intensidad sale?",
  "q2":"Luz polarizada de {I0} W/m² llega a un polaroide con su eje a {th}° de la luz. Halla la intensidad que pasa.",
  "q3":"Luz común (no polarizada) de {I0} W/m² pasa por dos polaroides con ejes a {th}°. Halla la intensidad final.",
  "q4":"¿Cuánto hay que girar un filtro para que deje pasar el {pct}% de una luz polarizada?",
  "und.u":"luz común ☀","und.p":"luz polarizada ↕",
  "c.pol":"filtro 1","c.ana":"filtro","c.other":"otro ojo",
  "ex.lake":"🏞️ Reflejo en un lago (Brewster)",
  "v.inc":"ángulo de incidencia",
  "v.B":"ángulo de Brewster θ_B",
  "v.P":"luz reflejada polarizada",
  "v.IR":"intensidad reflejada",
  "t1b":"Luz común llega a una superficie con n = {n} a {i}°. La luz reflejada está polarizada un {P}% (vibra a lo largo de la superficie), y el rayo refractado se desvía a {rf}°.",
  "t2b":"Ley de Brewster: tan θ_B = n, así que aquí θ_B = {B}°. Solo a ese ángulo la luz reflejada queda totalmente polarizada; acerca θ a {B}° y verás desaparecer las rayitas del rayo reflejado.",
  "t2bB":"Este es el ángulo de Brewster: tan θ_B = n da θ_B = {B}°. La luz reflejada está totalmente polarizada, y los rayos reflejado y refractado forman justo 90° (θ + r = 90°).",
  "t3b":"Pregunta: ¿por qué los pescadores usan gafas de sol polarizadas? (La luz reflejada en el agua cerca del ángulo de Brewster está polarizada de lado; las gafas la bloquean y así ven los peces.)",
  "t4.lake":"A unos 53° el reflejo de un lago está totalmente polarizado (agua n = 1.33). Las gafas polarizadas lo cortan y los fotógrafos usan un filtro polarizador para ver dentro del agua. Nunca mires directamente al Sol.",
  "t5":"Formas de polarizar la luz: un filtro polaroide, la reflexión (ley de Brewster, tan θ_B = n) y la dispersión: la luz azul del cielo a 90° del Sol está en parte polarizada. El sonido no se puede polarizar porque es una onda longitudinal.",
  "q1b":"En la pizarra: luz común incide sobre una superficie con n = {n} a {i}°. Halla el ángulo de Brewster. ¿Está la luz reflejada totalmente polarizada?",
  "s1bY":"θ coincide con θ_B, así que la luz reflejada está totalmente polarizada ({P}%)",
  "s1bN":"θ no es θ_B, así que la luz reflejada solo está polarizada en parte ({P}%)",
  "q5":"La luz reflejada en una placa de vidrio está totalmente polarizada cuando el ángulo de incidencia es {B}°. Halla el índice de refracción del vidrio y el ángulo de refracción.",
  "q6":"Halla el ángulo de Brewster de un material transparente con índice de refracción n = {n}.",
  "und.b":"luz reflejada ⟋ (Brewster)",
  "c.refl":"reflejada, polarizada",
  "c.brew":"¡ángulo de Brewster!"
 },
 hi:{
   "sw.wm":"W/m² (वाट प्रति वर्ग मीटर: कितना चमकीला)","sw.idea":"प्रकाश एक तरंग है जो अपने रास्ते के <b>आर-पार</b> हिलती है। ध्रुवक फ़िल्टर झिरियों वाली बाड़ जैसा है: केवल झिरियों की दिशा वाला कंपन ही पार जाता है।","sw.b1lake":"साधारण धूप (हर दिशा में हिलती हुई), {I0} {wm}, अपवर्तनांक n = {n} (प्रकाश को कितना धीमा करता है) वाली झील पर अभिलंब (सतह से समकोण वाली रेखा) से {i}° पर पड़ती है।","sw.b1surf":"साधारण धूप (हर दिशा में हिलती हुई), {I0} {wm}, अपवर्तनांक n = {n} (प्रकाश को कितना धीमा करता है) वाली सतह पर अभिलंब (सतह से समकोण वाली रेखा) से {i}° पर पड़ती है।","sw.b2":"पानी या काँच से टकराकर लौटा प्रकाश ज़्यादातर सतह के <b>अनुदिश</b> हिलता है: वह आंशिक रूप से ध्रुवित होता है।","sw.b3":"एक खास कोण पर, <b>ब्रूस्टर कोण</b> पर, परावर्तन पूरी तरह ध्रुवित होता है। यह वह कोण है जिसका \"tan\" (कैलकुलेटर का एक बटन) n = {n} के बराबर है: यहाँ {B}°।","sw.b4at":"{i}° पर परावर्तित प्रकाश <b>{P}% ध्रुवित</b> है: पूरी तरह, इसलिए ध्रुवित धूप का चश्मा सारी चकाचौंध रोक देता है। पानी में जाने वाला प्रकाश मुड़कर {rf}° पर चला जाता है।","sw.b4":"{i}° पर परावर्तित प्रकाश <b>{P}% ध्रुवित</b> है। पानी में जाने वाला प्रकाश मुड़कर {rf}° पर चला जाता है।","sw.sun":"सूरज को कभी सीधे मत देखो, धूप के चश्मे से भी नहीं।","sw.tryB1":"करके देखो: कोण को {B}° से दूर ले जाओ और परावर्तित किरण पर छोटी रेखाएँ लौटती देखो।","sw.tryB2":"करके देखो: कोण {B}° पर रखो और \"ब्रूस्टर कोण!\" आता देखो।","sw.u1":"साधारण प्रकाश (हर दिशा में हिलता हुआ), {I0} {wm}, दो ध्रुवक फ़िल्टरों से गुज़रता है जिनकी झिरियाँ आपस में {th}° पर हैं।","sw.u1cam":"साधारण प्रकाश (हर दिशा में हिलता हुआ), {I0} {wm}, कैमरे के लेंस पर लगे दो ध्रुवक फ़िल्टरों से गुज़रता है जिनकी झिरियाँ आपस में {th}° पर हैं।","sw.polGlare":"सड़क की चकाचौंध पहले से ध्रुवित है (केवल एक दिशा में हिलती है), {I0} {wm}। वह उस दिशा से {th}° घुमाए गए फ़िल्टर से मिलती है।","sw.polCinema":"3D सिनेमा की एक तस्वीर पहले से ध्रुवित है (केवल एक दिशा में हिलती है), {I0} {wm}। वह उस दिशा से {th}° घुमाए गए फ़िल्टर से मिलती है।","sw.polPhone":"फ़ोन की स्क्रीन का प्रकाश पहले से ध्रुवित है (केवल एक दिशा में हिलता है), {I0} {wm}। वह उस दिशा से {th}° घुमाए गए फ़िल्टर से मिलता है।","sw.pol":"प्रकाश पहले से ध्रुवित है (केवल एक दिशा में हिलता है), {I0} {wm}। वह उस दिशा से {th}° घुमाए गए फ़िल्टर से मिलता है।","sw.part":"तिरछा फ़िल्टर कुछ हिस्सा जाने देता है: 0° पर सब, 45° पर आधा, 90° पर कुछ नहीं।","sw.half":"पहला फ़िल्टर साधारण प्रकाश का आधा जाने देता है: {I0} ÷ 2 = {I1} W/m²।","sw.share":"पार जाने वाला हिस्सा = (cos {th}°)² = {c2} (\"cos\" कैलकुलेटर का एक बटन है: 0° पर 1, 90° पर 0)। तो {I1} × {c2} {eq} <b>{I} W/m²</b>, शुरुआत का {pct}%।","sw.endGlare":"ध्रुवित धूप का चश्मा चकाचौंध से 90° घूमा होता है, इसलिए उसे रोकता है जबकि बाकी प्रकाश फिर भी आता है।","sw.endCinema":"दूसरी आँख का लेंस 90° घूमा है, इसलिए उसे इस तस्वीर का {I2} W/m² मिलता है: हर आँख अपनी तस्वीर देखती है।","sw.endPhone":"इसीलिए सिर झुकाने पर ध्रुवित धूप के चश्मे से फ़ोन की स्क्रीन धुंधली हो जाती है।","sw.sunF":"सूरज को कभी सीधे मत देखो, फ़िल्टरों से भी नहीं।","sw.try":"करके देखो: फ़िल्टर कोण θ को 90° तक घुमाओ और प्रकाश को अंधेरा होते देखो।",
  "name":"प्रकाश का ध्रुवण (मैलस का नियम)",
  "fsub":"पहले से ध्रुवित प्रकाश: I = I₀ cos²θ · साधारण प्रकाश दो फ़िल्टरों से: I = (I₀ ÷ 2) cos²θ; θ = दोनों अक्षों के बीच का कोण",
  "idea":"प्रकाश अनुप्रस्थ तरंग है: वह चलने की दिशा के आर-पार कंपन करता है। ध्रुवक फ़िल्टर केवल अपने अक्ष के अनुदिश कंपन को जाने देता है। θ कोण पर रखा दूसरा फ़िल्टर cos²θ भाग जाने देता है: 0° पर सब, 45° पर आधा, 90° पर कुछ नहीं।",
  "p.src":"आने वाला प्रकाश (↕ ध्रुवित · ☀ साधारण · ⟋ परावर्तित)","p.I0":"आने वाली तीव्रता I₀","p.th":"फ़िल्टर का कोण θ",
  "ex.glare":"🕶️ सड़क की चौंध से बचाता धूप का चश्मा","ex.cinema":"🎬 3D सिनेमा का चश्मा","ex.phone":"📱 धूप के चश्मे से फ़ोन की स्क्रीन","ex.camera":"📷 कैमरे पर दो फ़िल्टर",
  "v.I0":"आने वाली तीव्रता","v.I1":"पहले फ़िल्टर के बाद","v.th":"अक्षों के बीच कोण","v.I":"निकलने वाली तीव्रता","v.I2":"दूसरी आँख को",
  "t1p":"{I0} W/m² का ध्रुवित प्रकाश {th}° घुमे फ़िल्टर पर पड़ता है: I = I₀ cos²θ = {I} W/m², यानी {pct}% प्रकाश निकलता है।",
  "t1u":"{I0} W/m² का साधारण प्रकाश: पहला फ़िल्टर आधा, {I1} W/m², जाने देता है। {th}° पर रखा दूसरा फ़िल्टर {I} W/m² जाने देता है, शुरू का {pct}%।",
  "t2":"कंपन का केवल अक्ष के अनुदिश भाग निकलता है। उसका आयाम मूल का cos θ गुना है, और तीव्रता आयाम के वर्ग के अनुसार चलती है: cos²θ।",
  "t3":"पूछिए: ध्रुवित धूप का चश्मा पहनकर फ़ोन की स्क्रीन देखते हुए सिर झुकाइए। स्क्रीन काली क्यों हो जाती है? (स्क्रीन का प्रकाश ध्रुवित है; 90° पर लेंस उसे रोक देता है।)",
  "t4.glare":"सड़क या पानी से आई चौंध अधिकतर क्षैतिज ध्रुवित होती है। ध्रुवित चश्मा केवल ऊपर-नीचे कंपन जाने देता है (चौंध से θ = 90°), इसलिए चौंध कटती है और बाकी प्रकाश आता है।",
  "t4.cinema":"3D सिनेमा: दोनों चित्र एक-दूसरे से समकोण पर ध्रुवित होते हैं और हर लेंस एक ही चित्र जाने देता है। यहाँ इस आँख को {I} W/m² और दूसरी आँख को {I2} W/m² मिलता है।",
  "t4.phone":"एलसीडी स्क्रीन ध्रुवण घुमाकर चित्र बनाती है, और उसका आगे का फ़िल्टर प्रकाश को ध्रुवित छोड़ता है। इसीलिए ध्रुवित चश्मे से स्क्रीन धुँधली दिखती है।",
  "t4.camera":"दो फ़िल्टर मिलकर मंदक बनाते हैं: आगे वाला घुमाने पर दृश्य धीरे-धीरे गहरा होता है। एक फ़िल्टर नीले आकाश को गहरा करता है और परावर्तन हटाता है। फ़िल्टर से भी सूर्य को सीधे कभी न देखें।",
  "q1p":"बोर्ड पर: {I0} W/m² का ध्रुवित प्रकाश {th}° पर रखे फ़िल्टर पर पड़ता है। कितनी तीव्रता निकलेगी?",
  "q1u":"बोर्ड पर: {I0} W/m² का साधारण प्रकाश दो फ़िल्टरों से गुज़रता है जिनके अक्ष {th}° पर हैं। कितनी तीव्रता निकलेगी?",
  "q2":"{I0} W/m² का ध्रुवित प्रकाश ऐसे पोलेरॉइड पर पड़ता है जिसका अक्ष प्रकाश से {th}° पर है। निकलने वाली तीव्रता ज्ञात कीजिए।",
  "q3":"{I0} W/m² का साधारण (अध्रुवित) प्रकाश दो पोलेरॉइडों से गुज़रता है जिनके अक्ष {th}° पर हैं। अंतिम तीव्रता ज्ञात कीजिए।",
  "q4":"ध्रुवित प्रकाश का {pct}% जाने देने के लिए फ़िल्टर को कितने कोण पर घुमाना होगा?",
  "und.u":"साधारण प्रकाश ☀","und.p":"ध्रुवित प्रकाश ↕",
  "c.pol":"फ़िल्टर 1","c.ana":"फ़िल्टर","c.other":"दूसरी आँख",
  "ex.lake":"🏞️ झील की चौंध (ब्रूस्टर)",
  "v.inc":"आपतन कोण",
  "v.B":"ब्रूस्टर कोण θ_B",
  "v.P":"परावर्तित प्रकाश का ध्रुवण",
  "v.IR":"परावर्तित तीव्रता",
  "t1b":"साधारण प्रकाश n = {n} वाले पृष्ठ पर {i}° पर पड़ता है। परावर्तित प्रकाश {P}% ध्रुवित है (पृष्ठ के समांतर कंपन), और अपवर्तित किरण {rf}° पर मुड़ती है।",
  "t2b":"ब्रूस्टर का नियम: tan θ_B = n, इसलिए यहाँ θ_B = {B}° है। केवल इसी कोण पर परावर्तित प्रकाश पूर्णतः ध्रुवित होता है; θ को {B}° की ओर ले जाइए और परावर्तित किरण की छोटी रेखाएँ गायब होती देखिए।",
  "t2bB":"यही ब्रूस्टर कोण है: tan θ_B = n से θ_B = {B}°। परावर्तित प्रकाश पूर्णतः ध्रुवित है, और परावर्तित व अपवर्तित किरणें ठीक 90° पर हैं (θ + r = 90°)।",
  "t3b":"पूछिए: मछुआरे ध्रुवित धूप का चश्मा क्यों पहनते हैं? (ब्रूस्टर कोण के पास पानी से परावर्तित प्रकाश बगल की दिशा में ध्रुवित होता है; चश्मा उसे रोक देता है, इसलिए नीचे की मछलियाँ दिखती हैं।)",
  "t4.lake":"लगभग 53° पर झील की चौंध पूर्णतः ध्रुवित होती है (पानी n = 1.33)। ध्रुवित धूप का चश्मा उसे काटता है, और फ़ोटोग्राफ़र पानी के भीतर देखने के लिए ध्रुवक फ़िल्टर लगाते हैं। सूर्य को कभी सीधे न देखें।",
  "t5":"प्रकाश को ध्रुवित करने के तरीके: पोलेरॉइड फ़िल्टर, परावर्तन (ब्रूस्टर नियम, tan θ_B = n) और प्रकीर्णन: सूर्य से 90° पर आकाश का नीला प्रकाश आंशिक रूप से ध्रुवित होता है। ध्वनि ध्रुवित नहीं हो सकती, क्योंकि वह अनुदैर्ध्य तरंग है।",
  "q1b":"बोर्ड पर: साधारण प्रकाश n = {n} वाले पृष्ठ पर {i}° पर पड़ता है। ब्रूस्टर कोण ज्ञात कीजिए। क्या परावर्तित प्रकाश पूर्णतः ध्रुवित है?",
  "s1bY":"θ, θ_B के बराबर है, इसलिए परावर्तित प्रकाश पूर्णतः ध्रुवित है ({P}%)",
  "s1bN":"θ, θ_B नहीं है, इसलिए परावर्तित प्रकाश केवल आंशिक ध्रुवित है ({P}%)",
  "q5":"काँच की प्लेट से परावर्तित प्रकाश तब पूर्णतः ध्रुवित होता है जब आपतन कोण {B}° हो। काँच का अपवर्तनांक और अपवर्तन कोण ज्ञात कीजिए।",
  "q6":"अपवर्तनांक n = {n} वाले पारदर्शी पदार्थ का ब्रूस्टर कोण ज्ञात कीजिए।",
  "und.b":"परावर्तित प्रकाश ⟋ (ब्रूस्टर)",
  "c.refl":"परावर्तित, ध्रुवित",
  "c.brew":"ब्रूस्टर कोण!"
 },
 te:{
   "sw.wm":"W/m² (చదరపు మీటరుకు వాట్లు: ఎంత ప్రకాశం)","sw.idea":"కాంతి తన దారికి <b>అడ్డంగా</b> కదిలే తరంగం. ధ్రువణ వడపోత చీలికలు ఉన్న కంచె లాంటిది: చీలికల వెంబడి ఉన్న కంపనం మాత్రమే దాటుతుంది.","sw.b1lake":"మామూలు సూర్యకాంతి (అన్ని దిశల్లో కదులుతూ), {I0} {wm}, వక్రీభవన గుణకం n = {n} (కాంతిని ఎంత నెమ్మదిస్తుంది) ఉన్న సరస్సుపై లంబం (ఉపరితలానికి లంబకోణంలోని గీత) నుంచి {i}° కోణంలో పడుతుంది.","sw.b1surf":"మామూలు సూర్యకాంతి (అన్ని దిశల్లో కదులుతూ), {I0} {wm}, వక్రీభవన గుణకం n = {n} (కాంతిని ఎంత నెమ్మదిస్తుంది) ఉన్న ఉపరితలంపై లంబం (ఉపరితలానికి లంబకోణంలోని గీత) నుంచి {i}° కోణంలో పడుతుంది.","sw.b2":"నీరు లేదా గాజు నుంచి తిరిగి వచ్చే కాంతి ఎక్కువగా ఉపరితలం <b>వెంబడి</b> కదులుతుంది: అది కొంత ధ్రువణం చెందుతుంది.","sw.b3":"ఒక ప్రత్యేక కోణం, <b>బ్రూస్టర్ కోణం</b> వద్ద, పరావర్తనం పూర్తిగా ధ్రువణం చెందుతుంది. దాని \"tan\" (కాలిక్యులేటర్ బటన్) n = {n} కి సమానమయ్యే కోణం అది: ఇక్కడ {B}°.","sw.b4at":"{i}° వద్ద పరావర్తన కాంతి <b>{P}% ధ్రువణం</b> చెందింది: పూర్తిగా, కాబట్టి ధ్రువణ కళ్లద్దాలు మెరుపునంతా ఆపుతాయి. నీటిలోకి వెళ్లే కాంతి వంగి {rf}° కోణంలోకి వెళ్తుంది.","sw.b4":"{i}° వద్ద పరావర్తన కాంతి <b>{P}% ధ్రువణం</b> చెందింది. నీటిలోకి వెళ్లే కాంతి వంగి {rf}° కోణంలోకి వెళ్తుంది.","sw.sun":"సూర్యుడిని ఎప్పుడూ నేరుగా చూడవద్దు, కళ్లద్దాలతో కూడా.","sw.tryB1":"ప్రయత్నించు: కోణాన్ని {B}° నుంచి దూరంగా జరుపు, పరావర్తన కిరణంపై చిన్న గీతలు తిరిగి రావడం చూడు.","sw.tryB2":"ప్రయత్నించు: కోణాన్ని {B}° కి పెట్టు, \"బ్రూస్టర్ కోణం!\" కనిపించడం చూడు.","sw.u1":"మామూలు కాంతి (అన్ని దిశల్లో కదులుతూ), {I0} {wm}, రెండు ధ్రువణ వడపోతల గుండా వెళ్తుంది; వాటి చీలికల మధ్య కోణం {th}°.","sw.u1cam":"మామూలు కాంతి (అన్ని దిశల్లో కదులుతూ), {I0} {wm}, కెమెరా కటకంపై ఉన్న రెండు ధ్రువణ వడపోతల గుండా వెళ్తుంది; వాటి చీలికల మధ్య కోణం {th}°.","sw.polGlare":"రోడ్డు మెరుపు ఇప్పటికే ధ్రువణం చెందింది (ఒకే దిశలో కదులుతుంది), {I0} {wm}. అది ఆ దిశ నుంచి {th}° తిప్పిన వడపోతను చేరుతుంది.","sw.polCinema":"3D సినిమాలోని ఒక చిత్రం ఇప్పటికే ధ్రువణం చెందింది (ఒకే దిశలో కదులుతుంది), {I0} {wm}. అది ఆ దిశ నుంచి {th}° తిప్పిన వడపోతను చేరుతుంది.","sw.polPhone":"ఫోన్ తెర కాంతి ఇప్పటికే ధ్రువణం చెందింది (ఒకే దిశలో కదులుతుంది), {I0} {wm}. అది ఆ దిశ నుంచి {th}° తిప్పిన వడపోతను చేరుతుంది.","sw.pol":"కాంతి ఇప్పటికే ధ్రువణం చెందింది (ఒకే దిశలో కదులుతుంది), {I0} {wm}. అది ఆ దిశ నుంచి {th}° తిప్పిన వడపోతను చేరుతుంది.","sw.part":"వాలుగా ఉన్న వడపోత కొంత భాగాన్ని పంపుతుంది: 0° వద్ద అంతా, 45° వద్ద సగం, 90° వద్ద ఏమీ లేదు.","sw.half":"మొదటి వడపోత మామూలు కాంతిలో సగం పంపుతుంది: {I0} ÷ 2 = {I1} W/m².","sw.share":"దాటే భాగం = (cos {th}°)² = {c2} (\"cos\" కాలిక్యులేటర్ బటన్: 0° వద్ద 1, 90° వద్ద 0). కాబట్టి {I1} × {c2} {eq} <b>{I} W/m²</b>, మొదటి దానిలో {pct}%.","sw.endGlare":"ధ్రువణ కళ్లద్దాలు మెరుపుకు 90° తిప్పి ఉంటాయి, కాబట్టి అవి దాన్ని ఆపుతాయి, మిగతా కాంతి మాత్రం వస్తుంది.","sw.endCinema":"రెండో కంటి కటకం 90° తిప్పి ఉంది, కాబట్టి దానికి ఈ చిత్రం నుంచి {I2} W/m² అందుతుంది: ప్రతి కన్ను తన సొంత చిత్రాన్ని చూస్తుంది.","sw.endPhone":"అందుకే తల వంచినప్పుడు ధ్రువణ కళ్లద్దాల గుండా ఫోన్ తెర మసకబారుతుంది.","sw.sunF":"సూర్యుడిని ఎప్పుడూ నేరుగా చూడవద్దు, వడపోతల గుండా కూడా.","sw.try":"ప్రయత్నించు: వడపోత కోణం θ ను 90° కి తిప్పు, కాంతి చీకటి అవడం చూడు.",
  "name":"కాంతి ధ్రువణం (మాలస్ నియమం)",
  "fsub":"ముందే ధ్రువణం చెందిన కాంతి: I = I₀ cos²θ · సాధారణ కాంతి రెండు వడపోతల ద్వారా: I = (I₀ ÷ 2) cos²θ; θ = రెండు అక్షాల మధ్య కోణం",
  "idea":"కాంతి తిర్యక్ తరంగం: అది ప్రయాణ దిశకు అడ్డంగా కంపిస్తుంది. ధ్రువణ వడపోత తన అక్షం వెంబడి ఉన్న కంపనాన్ని మాత్రమే పంపుతుంది. θ కోణంలోని రెండో వడపోత cos²θ భాగాన్ని పంపుతుంది: 0° వద్ద అంతా, 45° వద్ద సగం, 90° వద్ద ఏమీ లేదు.",
  "p.src":"వచ్చే కాంతి (↕ ధ్రువిత · ☀ సాధారణ · ⟋ పరావర్తనం)","p.I0":"వచ్చే తీవ్రత I₀","p.th":"వడపోత కోణం θ",
  "ex.glare":"🕶️ రోడ్డు మెరుపుకు ఎదురుగా చలువ కళ్లద్దాలు","ex.cinema":"🎬 3D సినిమా కళ్లద్దాలు","ex.phone":"📱 చలువ కళ్లద్దాలతో ఫోన్ తెర","ex.camera":"📷 కెమెరాపై రెండు వడపోతలు",
  "v.I0":"వచ్చే తీవ్రత","v.I1":"మొదటి వడపోత తర్వాత","v.th":"అక్షాల మధ్య కోణం","v.I":"బయటకు వచ్చే తీవ్రత","v.I2":"రెండో కంటికి",
  "t1p":"{I0} W/m² ధ్రువిత కాంతి {th}° తిప్పిన వడపోతను చేరుతుంది: I = I₀ cos²θ = {I} W/m², అంటే {pct}% బయటకు వస్తుంది.",
  "t1u":"{I0} W/m² సాధారణ కాంతి: మొదటి వడపోత సగం, {I1} W/m², పంపుతుంది. {th}° వద్ద ఉన్న రెండోది {I} W/m² పంపుతుంది, మొదటి దానిలో {pct}%.",
  "t2":"కంపనంలో అక్షం వెంబడి ఉన్న భాగమే వెళ్తుంది. దాని కంపన పరిమితి అసలుదానికి cos θ రెట్లు; తీవ్రత కంపన పరిమితి వర్గం ప్రకారం మారుతుంది: cos²θ.",
  "t3":"అడగండి: ధ్రువిత చలువ కళ్లద్దాలు పెట్టుకుని ఫోన్ తెర చూస్తూ తల వంచండి. తెర ఎందుకు నల్లబడుతుంది? (తెర కాంతి ధ్రువితం; 90° వద్ద కటకం దాన్ని ఆపుతుంది.)",
  "t4.glare":"రోడ్డు లేదా నీటి నుంచి వచ్చే మెరుపు ఎక్కువగా అడ్డంగా ధ్రువితం. ధ్రువిత కళ్లద్దాలు పైకీ కిందకీ కంపనాన్నే పంపుతాయి (మెరుపుకు θ = 90°), కాబట్టి మెరుపును ఆపి మిగతా కాంతిని పంపుతాయి.",
  "t4.cinema":"3D సినిమా: రెండు చిత్రాలు లంబకోణంలో ధ్రువితమై ఉంటాయి, ప్రతి కటకం ఒకదాన్నే పంపుతుంది. ఇక్కడ ఈ కంటికి {I} W/m², మరో కంటికి {I2} W/m².",
  "t4.phone":"ఎల్‌సీడీ తెర ధ్రువణాన్ని తిప్పి చిత్రాన్ని ఏర్పరుస్తుంది, దాని ముందరి వడపోత కాంతిని ధ్రువితంగా వదులుతుంది. అందుకే ధ్రువిత కళ్లద్దాల ద్వారా తెర మసకబారుతుంది.",
  "t4.camera":"రెండు వడపోతలు కలిసి మసకబారిచే పరికరం అవుతాయి: ముందుదాన్ని తిప్పితే దృశ్యం మెల్లగా చీకటవుతుంది. ఒక్క వడపోత నీలి ఆకాశాన్ని గాఢం చేసి ప్రతిబింబాలను తొలగిస్తుంది. వడపోతల ద్వారా కూడా సూర్యుడిని నేరుగా ఎప్పుడూ చూడకండి.",
  "q1p":"బోర్డుపై: {I0} W/m² ధ్రువిత కాంతి {th}° వద్ద ఉన్న వడపోతను చేరుతుంది. ఎంత తీవ్రత బయటకు వస్తుంది?",
  "q1u":"బోర్డుపై: {I0} W/m² సాధారణ కాంతి అక్షాల మధ్య {th}° ఉన్న రెండు వడపోతల గుండా వెళ్తుంది. ఎంత తీవ్రత బయటకు వస్తుంది?",
  "q2":"{I0} W/m² ధ్రువిత కాంతి, అక్షం కాంతికి {th}° వద్ద ఉన్న పోలరాయిడ్‌పై పడుతుంది. బయటకు వచ్చే తీవ్రత కనుగొనండి.",
  "q3":"{I0} W/m² సాధారణ (అధ్రువిత) కాంతి అక్షాల మధ్య {th}° ఉన్న రెండు పోలరాయిడ్‌ల గుండా వెళ్తుంది. చివరి తీవ్రత కనుగొనండి.",
  "q4":"ధ్రువిత కాంతిలో {pct}% పంపాలంటే వడపోతను ఎంత కోణం తిప్పాలి?",
  "und.u":"సాధారణ కాంతి ☀","und.p":"ధ్రువిత కాంతి ↕",
  "c.pol":"వడపోత 1","c.ana":"వడపోత","c.other":"రెండో కన్ను",
  "ex.lake":"🏞️ సరస్సుపై మెరుపు (బ్రూస్టర్)",
  "v.inc":"పతన కోణం",
  "v.B":"బ్రూస్టర్ కోణం θ_B",
  "v.P":"పరావర్తన కాంతి ధ్రువణం",
  "v.IR":"పరావర్తన తీవ్రత",
  "t1b":"సాధారణ కాంతి n = {n} గల తలంపై {i}° వద్ద పడుతుంది. పరావర్తన కాంతి {P}% ధ్రువితం (తలానికి సమాంతరంగా కంపనం), వక్రీభవన కిరణం {rf}° కి వంగుతుంది.",
  "t2b":"బ్రూస్టర్ నియమం: tan θ_B = n, కాబట్టి ఇక్కడ θ_B = {B}°. ఈ కోణం వద్ద మాత్రమే పరావర్తన కాంతి పూర్తిగా ధ్రువితమవుతుంది; θ ను {B}° వైపు జరిపి పరావర్తన కిరణంపై చిన్న గీతలు మాయమవడం చూడండి.",
  "t2bB":"ఇదే బ్రూస్టర్ కోణం: tan θ_B = n నుంచి θ_B = {B}°. పరావర్తన కాంతి పూర్తిగా ధ్రువితం, పరావర్తన, వక్రీభవన కిరణాల మధ్య సరిగ్గా 90° (θ + r = 90°).",
  "t3b":"అడగండి: చేపలు పట్టేవారు ధ్రువణ చలువ కళ్లద్దాలు ఎందుకు పెట్టుకుంటారు? (బ్రూస్టర్ కోణం దగ్గర నీటి నుంచి పరావర్తనమైన కాంతి పక్కదిశలో ధ్రువితం; కళ్లద్దాలు దాన్ని ఆపుతాయి, కాబట్టి కింద చేపలు కనిపిస్తాయి.)",
  "t4.lake":"సుమారు 53° వద్ద సరస్సుపై మెరుపు పూర్తిగా ధ్రువితం (నీరు n = 1.33). ధ్రువణ కళ్లద్దాలు దాన్ని తగ్గిస్తాయి; ఫోటోగ్రాఫర్లు నీటి లోపల చూడటానికి ధ్రువణ వడపోతను వాడతారు. సూర్యుని వైపు నేరుగా ఎప్పుడూ చూడవద్దు.",
  "t5":"కాంతిని ధ్రువితం చేసే మార్గాలు: పోలరాయిడ్ వడపోత, పరావర్తనం (బ్రూస్టర్ నియమం, tan θ_B = n), పరిక్షేపణం: సూర్యునికి 90° వద్ద ఆకాశపు నీలి కాంతి పాక్షికంగా ధ్రువితం. ధ్వని అనుదైర్ఘ్య తరంగం కాబట్టి దాన్ని ధ్రువితం చేయలేం.",
  "q1b":"బోర్డుపై: సాధారణ కాంతి n = {n} గల తలంపై {i}° వద్ద పడుతుంది. బ్రూస్టర్ కోణం కనుక్కోండి. పరావర్తన కాంతి పూర్తిగా ధ్రువితమా?",
  "s1bY":"θ, θ_B కి సమానం, కాబట్టి పరావర్తన కాంతి పూర్తిగా ధ్రువితం ({P}%)",
  "s1bN":"θ, θ_B కాదు, కాబట్టి పరావర్తన కాంతి పాక్షికంగా మాత్రమే ధ్రువితం ({P}%)",
  "q5":"గాజు పలక నుంచి పరావర్తనమైన కాంతి పతన కోణం {B}° అయినప్పుడు పూర్తిగా ధ్రువితమవుతుంది. గాజు వక్రీభవన గుణకం, వక్రీభవన కోణం కనుక్కోండి.",
  "q6":"వక్రీభవన గుణకం n = {n} గల పారదర్శక పదార్థానికి బ్రూస్టర్ కోణం కనుక్కోండి.",
  "und.b":"పరావర్తన కాంతి ⟋ (బ్రూస్టర్)",
  "c.refl":"పరావర్తనం, ధ్రువితం",
  "c.brew":"బ్రూస్టర్ కోణం!"
 },
 ta:{
   "sw.wm":"W/m² (சதுர மீட்டருக்கு வாட்: எவ்வளவு ஒளிர்வு)","sw.idea":"ஒளி தன் பாதைக்குக் <b>குறுக்காக</b> அசையும் ஓர் அலை. தளவிளைவு வடிகட்டி பிளவுகள் உள்ள வேலி போன்றது: பிளவுகளின் வழியே உள்ள அதிர்வு மட்டுமே கடக்கும்.","sw.b1lake":"சாதாரண சூரிய ஒளி (எல்லாத் திசைகளிலும் அசைந்து), {I0} {wm}, ஒளிவிலகல் எண் n = {n} (ஒளியை எவ்வளவு மெதுவாக்குகிறது) உள்ள ஏரியின் மீது செங்குத்துக்கோட்டிலிருந்து (மேற்பரப்புக்குச் செங்கோணத்தில் உள்ள கோடு) {i}° கோணத்தில் விழுகிறது.","sw.b1surf":"சாதாரண சூரிய ஒளி (எல்லாத் திசைகளிலும் அசைந்து), {I0} {wm}, ஒளிவிலகல் எண் n = {n} (ஒளியை எவ்வளவு மெதுவாக்குகிறது) உள்ள மேற்பரப்பின் மீது செங்குத்துக்கோட்டிலிருந்து (மேற்பரப்புக்குச் செங்கோணத்தில் உள்ள கோடு) {i}° கோணத்தில் விழுகிறது.","sw.b2":"நீர் அல்லது கண்ணாடியில் பட்டுத் திரும்பும் ஒளி பெரும்பாலும் மேற்பரப்பின் <b>வழியே</b> அசைகிறது: அது பகுதியளவு தளவிளைவு அடைகிறது.","sw.b3":"ஒரு சிறப்புக் கோணத்தில், <b>புரூஸ்டர் கோணத்தில்</b>, எதிரொளிப்பு முழுமையாகத் தளவிளைவு அடைகிறது. அதன் \"tan\" (கணிப்பானின் ஒரு பொத்தான்) n = {n} க்குச் சமமாகும் கோணம் அது: இங்கே {B}°.","sw.b4at":"{i}° கோணத்தில் எதிரொளித்த ஒளி <b>{P}% தளவிளைவு</b> அடைந்துள்ளது: முழுமையாக, எனவே தளவிளைவுக் கண்ணாடிகள் கூச்சம் முழுவதையும் தடுக்கின்றன. நீருக்குள் செல்லும் ஒளி வளைந்து {rf}° கோணத்துக்குச் செல்கிறது.","sw.b4":"{i}° கோணத்தில் எதிரொளித்த ஒளி <b>{P}% தளவிளைவு</b> அடைந்துள்ளது. நீருக்குள் செல்லும் ஒளி வளைந்து {rf}° கோணத்துக்குச் செல்கிறது.","sw.sun":"சூரியனை ஒருபோதும் நேராகப் பார்க்காதே, குளிர் கண்ணாடி வழியாகக் கூட.","sw.tryB1":"செய்து பார்: கோணத்தை {B}° இலிருந்து விலக்கி, எதிரொளித்த கதிரில் சிறு கோடுகள் திரும்ப வருவதைப் பார்.","sw.tryB2":"செய்து பார்: கோணத்தை {B}° ஆக வை, \"புரூஸ்டர் கோணம்!\" தோன்றுவதைப் பார்.","sw.u1":"சாதாரண ஒளி (எல்லாத் திசைகளிலும் அசைந்து), {I0} {wm}, இரண்டு தளவிளைவு வடிகட்டிகள் வழியே செல்கிறது; அவற்றின் பிளவுகளுக்கு இடையே கோணம் {th}°.","sw.u1cam":"சாதாரண ஒளி (எல்லாத் திசைகளிலும் அசைந்து), {I0} {wm}, கேமரா வில்லையில் உள்ள இரண்டு தளவிளைவு வடிகட்டிகள் வழியே செல்கிறது; அவற்றின் பிளவுகளுக்கு இடையே கோணம் {th}°.","sw.polGlare":"சாலையின் கூச்சம் ஏற்கனவே தளவிளைவு அடைந்துள்ளது (ஒரே திசையில் மட்டும் அசைகிறது), {I0} {wm}. அது அந்தத் திசையிலிருந்து {th}° திருப்பிய வடிகட்டியை அடைகிறது.","sw.polCinema":"3D திரையரங்கின் ஒரு படம் ஏற்கனவே தளவிளைவு அடைந்துள்ளது (ஒரே திசையில் மட்டும் அசைகிறது), {I0} {wm}. அது அந்தத் திசையிலிருந்து {th}° திருப்பிய வடிகட்டியை அடைகிறது.","sw.polPhone":"கைபேசித் திரையின் ஒளி ஏற்கனவே தளவிளைவு அடைந்துள்ளது (ஒரே திசையில் மட்டும் அசைகிறது), {I0} {wm}. அது அந்தத் திசையிலிருந்து {th}° திருப்பிய வடிகட்டியை அடைகிறது.","sw.pol":"ஒளி ஏற்கனவே தளவிளைவு அடைந்துள்ளது (ஒரே திசையில் மட்டும் அசைகிறது), {I0} {wm}. அது அந்தத் திசையிலிருந்து {th}° திருப்பிய வடிகட்டியை அடைகிறது.","sw.part":"சாய்ந்த வடிகட்டி ஒரு பகுதியை அனுப்புகிறது: 0° இல் முழுவதும், 45° இல் பாதி, 90° இல் எதுவும் இல்லை.","sw.half":"முதல் வடிகட்டி சாதாரண ஒளியில் பாதியை அனுப்புகிறது: {I0} ÷ 2 = {I1} W/m².","sw.share":"கடக்கும் பங்கு = (cos {th}°)² = {c2} (\"cos\" கணிப்பானின் ஒரு பொத்தான்: 0° இல் 1, 90° இல் 0). எனவே {I1} × {c2} {eq} <b>{I} W/m²</b>, தொடக்கத்தில் {pct}%.","sw.endGlare":"தளவிளைவுக் குளிர் கண்ணாடிகள் கூச்சத்துக்கு 90° திருப்பப்பட்டுள்ளன, எனவே அவை அதைத் தடுக்கின்றன, மற்ற ஒளி இன்னும் வருகிறது.","sw.endCinema":"மற்றக் கண்ணின் வில்லை 90° திருப்பப்பட்டுள்ளது, எனவே அதற்கு இந்தப் படத்திலிருந்து {I2} W/m² கிடைக்கிறது: ஒவ்வொரு கண்ணும் தன் சொந்தப் படத்தைப் பார்க்கிறது.","sw.endPhone":"அதனால்தான் தலையைச் சாய்க்கும்போது தளவிளைவுக் குளிர் கண்ணாடி வழியே கைபேசித் திரை மங்குகிறது.","sw.sunF":"சூரியனை ஒருபோதும் நேராகப் பார்க்காதே, வடிகட்டிகள் வழியாகக் கூட.","sw.try":"செய்து பார்: வடிகட்டிக் கோணம் θ ஐ 90° வரை திருப்பி, ஒளி இருள்வதைப் பார்.",
  "name":"ஒளியின் தள விளைவு (மாலஸ் விதி)",
  "fsub":"ஏற்கெனவே தளவிளைவு அடைந்த ஒளி: I = I₀ cos²θ · சாதாரண ஒளி இரு வடிகட்டிகள் வழியே: I = (I₀ ÷ 2) cos²θ; θ = இரு அச்சுகளுக்கு இடையிலான கோணம்",
  "idea":"ஒளி ஒரு குறுக்கலை: அது செல்லும் திசைக்குக் குறுக்காக அதிர்கிறது. தளவிளைவு வடிகட்டி தன் அச்சின் வழியே உள்ள அதிர்வை மட்டும் அனுப்புகிறது. θ கோணத்தில் உள்ள இரண்டாவது வடிகட்டி cos²θ பங்கை அனுப்புகிறது: 0° இல் முழுதும், 45° இல் பாதி, 90° இல் எதுவும் இல்லை.",
  "p.src":"வரும் ஒளி (↕ தளவிளைவு அடைந்தது · ☀ சாதாரணம் · ⟋ எதிரொளித்தது)","p.I0":"வரும் செறிவு I₀","p.th":"வடிகட்டிக் கோணம் θ",
  "ex.glare":"🕶️ சாலை கண்கூச்சுக்கு எதிராகக் குளிர் கண்ணாடி","ex.cinema":"🎬 3D திரையரங்கக் கண்ணாடி","ex.phone":"📱 குளிர் கண்ணாடி வழியே கைப்பேசித் திரை","ex.camera":"📷 கேமராவில் இரண்டு வடிகட்டிகள்",
  "v.I0":"வரும் செறிவு","v.I1":"முதல் வடிகட்டிக்குப் பின்","v.th":"அச்சுகளுக்கு இடைக் கோணம்","v.I":"வெளிவரும் செறிவு","v.I2":"மற்றொரு கண்ணுக்கு",
  "t1p":"{I0} W/m² தளவிளைவு அடைந்த ஒளி {th}° திருப்பிய வடிகட்டியை அடைகிறது: I = I₀ cos²θ = {I} W/m², அதாவது {pct}% வெளிவருகிறது.",
  "t1u":"{I0} W/m² சாதாரண ஒளி: முதல் வடிகட்டி பாதியை, {I1} W/m², அனுப்புகிறது. {th}° இல் உள்ள இரண்டாவது {I} W/m² அனுப்புகிறது, தொடக்கத்தின் {pct}%.",
  "t2":"அதிர்வில் அச்சின் வழியே உள்ள பகுதி மட்டுமே செல்கிறது. அதன் வீச்சு மூலத்தின் cos θ மடங்கு; செறிவு வீச்சின் வர்க்கத்தைப் பொறுத்தது: cos²θ.",
  "t3":"கேளுங்கள்: தளவிளைவு குளிர் கண்ணாடி அணிந்து கைப்பேசித் திரையைப் பார்த்தபடி தலையைச் சாயுங்கள். திரை ஏன் இருள்கிறது? (திரையின் ஒளி தளவிளைவு அடைந்தது; 90° இல் வில்லை அதைத் தடுக்கிறது.)",
  "t4.glare":"சாலை அல்லது நீரிலிருந்து வரும் கண்கூச்சு பெரும்பாலும் கிடைமட்டமாகத் தளவிளைவு அடைந்தது. தளவிளைவு கண்ணாடி மேல்-கீழ் அதிர்வை மட்டும் அனுப்புகிறது (கண்கூச்சுக்கு θ = 90°); எனவே கண்கூச்சைத் தடுத்து மற்ற ஒளியை அனுப்புகிறது.",
  "t4.cinema":"3D திரைப்படம்: இரண்டு படங்களும் செங்கோணத்தில் தளவிளைவு அடைந்தவை; ஒவ்வொரு வில்லையும் ஒன்றை மட்டும் அனுப்புகிறது. இங்கே இந்தக் கண்ணுக்கு {I} W/m², மற்றொரு கண்ணுக்கு {I2} W/m².",
  "t4.phone":"எல்சிடி திரை தளவிளைவைத் திருப்பிப் படத்தை உருவாக்குகிறது; அதன் முன் வடிகட்டி ஒளியைத் தளவிளைவு அடைந்ததாக விடுகிறது. அதனால் தளவிளைவு கண்ணாடி வழியே திரை மங்குகிறது.",
  "t4.camera":"இரண்டு வடிகட்டிகள் சேர்ந்து ஒளிக் குறைப்பான் ஆகின்றன: முன்னதைத் திருப்பினால் காட்சி மெல்ல இருள்கிறது. ஒரு வடிகட்டி நீல வானத்தை அடர்த்தியாக்கி எதிரொளிப்புகளை நீக்குகிறது. வடிகட்டி வழியாகவும் சூரியனை நேராக ஒருபோதும் பார்க்காதீர்கள்.",
  "q1p":"பலகையில்: {I0} W/m² தளவிளைவு அடைந்த ஒளி {th}° இல் உள்ள வடிகட்டியை அடைகிறது. எவ்வளவு செறிவு வெளிவரும்?",
  "q1u":"பலகையில்: {I0} W/m² சாதாரண ஒளி அச்சுகள் {th}° இடைவெளியுள்ள இரு வடிகட்டிகள் வழியே செல்கிறது. எவ்வளவு செறிவு வெளிவரும்?",
  "q2":"{I0} W/m² தளவிளைவு அடைந்த ஒளி, அச்சு ஒளிக்கு {th}° இல் உள்ள போலராய்டு மீது விழுகிறது. வெளிவரும் செறிவைக் காண்க.",
  "q3":"{I0} W/m² சாதாரண (தளவிளைவு அடையாத) ஒளி அச்சுகள் {th}° இடைவெளியுள்ள இரு போலராய்டுகள் வழியே செல்கிறது. இறுதிச் செறிவைக் காண்க.",
  "q4":"தளவிளைவு அடைந்த ஒளியில் {pct}% அனுப்ப வடிகட்டியை எந்தக் கோணத்துக்குத் திருப்ப வேண்டும்?",
  "und.u":"சாதாரண ஒளி ☀","und.p":"தளவிளைவு அடைந்த ஒளி ↕",
  "c.pol":"வடிகட்டி 1","c.ana":"வடிகட்டி","c.other":"மற்றொரு கண்",
  "ex.lake":"🏞️ ஏரியின் கண்கூச்சம் (புரூஸ்டர்)",
  "v.inc":"படுகோணம்",
  "v.B":"புரூஸ்டர் கோணம் θ_B",
  "v.P":"எதிரொளித்த ஒளியின் தளவிளைவு",
  "v.IR":"எதிரொளித்த செறிவு",
  "t1b":"சாதாரண ஒளி n = {n} உள்ள பரப்பின் மீது {i}° இல் விழுகிறது. எதிரொளித்த ஒளி {P}% தளவிளைவு அடைந்துள்ளது (பரப்புக்கு இணையாக அதிர்வு), விலகிய கதிர் {rf}° க்கு வளைகிறது.",
  "t2b":"புரூஸ்டர் விதி: tan θ_B = n, எனவே இங்கு θ_B = {B}°. இந்தக் கோணத்தில் மட்டுமே எதிரொளித்த ஒளி முழுமையாகத் தளவிளைவு அடைகிறது; θ ஐ {B}° நோக்கி நகர்த்தி எதிரொளித்த கதிரின் சிறு கோடுகள் மறைவதைப் பாருங்கள்.",
  "t2bB":"இதுவே புரூஸ்டர் கோணம்: tan θ_B = n இலிருந்து θ_B = {B}°. எதிரொளித்த ஒளி முழுமையாகத் தளவிளைவு அடைந்துள்ளது; எதிரொளித்த, விலகிய கதிர்கள் சரியாக 90° இடைவெளியில் உள்ளன (θ + r = 90°).",
  "t3b":"கேளுங்கள்: மீன்பிடிப்பவர்கள் தளவிளைவுக் குளிர் கண்ணாடி ஏன் அணிகிறார்கள்? (புரூஸ்டர் கோணத்தருகே நீரிலிருந்து எதிரொளிக்கும் ஒளி பக்கவாட்டில் தளவிளைவு அடைந்திருக்கும்; கண்ணாடி அதைத் தடுப்பதால் கீழே மீன்கள் தெரிகின்றன.)",
  "t4.lake":"சுமார் 53° இல் ஏரியின் கண்கூச்சம் முழுமையாகத் தளவிளைவு அடைகிறது (நீர் n = 1.33). தளவிளைவுக் கண்ணாடிகள் அதைக் குறைக்கின்றன; புகைப்படக் கலைஞர்கள் நீருக்குள் பார்க்க தளவிளைவு வடிகட்டி பயன்படுத்துகிறார்கள். சூரியனை நேரடியாக ஒருபோதும் பார்க்காதீர்கள்.",
  "t5":"ஒளியைத் தளவிளைவு செய்யும் வழிகள்: போலராய்டு வடிகட்டி, எதிரொளிப்பு (புரூஸ்டர் விதி, tan θ_B = n), சிதறல்: சூரியனுக்கு 90° இல் வானின் நீல ஒளி பகுதியளவு தளவிளைவு அடைந்தது. ஒலி நெட்டலை என்பதால் அதைத் தளவிளைவு செய்ய முடியாது.",
  "q1b":"பலகையில்: சாதாரண ஒளி n = {n} உள்ள பரப்பின் மீது {i}° இல் விழுகிறது. புரூஸ்டர் கோணம் காண்க. எதிரொளித்த ஒளி முழுமையாகத் தளவிளைவு அடைந்ததா?",
  "s1bY":"θ = θ_B, எனவே எதிரொளித்த ஒளி முழுமையாகத் தளவிளைவு அடைந்தது ({P}%)",
  "s1bN":"θ ≠ θ_B, எனவே எதிரொளித்த ஒளி பகுதியளவே தளவிளைவு அடைந்தது ({P}%)",
  "q5":"கண்ணாடித் தட்டிலிருந்து எதிரொளிக்கும் ஒளி, படுகோணம் {B}° ஆக இருக்கும்போது முழுமையாகத் தளவிளைவு அடைகிறது. கண்ணாடியின் ஒளிவிலகல் எண்ணையும் விலகு கோணத்தையும் காண்க.",
  "q6":"ஒளிவிலகல் எண் n = {n} உள்ள ஒளிபுகும் பொருளின் புரூஸ்டர் கோணம் காண்க.",
  "und.b":"எதிரொளித்த ஒளி ⟋ (புரூஸ்டர்)",
  "c.refl":"எதிரொளிப்பு, தளவிளைவு",
  "c.brew":"புரூஸ்டர் கோணம்!"
 },
 kn:{
   "sw.wm":"W/m² (ಚದರ ಮೀಟರ್‌ಗೆ ವಾಟ್: ಎಷ್ಟು ಪ್ರಕಾಶ)","sw.idea":"ಬೆಳಕು ತನ್ನ ದಾರಿಗೆ <b>ಅಡ್ಡವಾಗಿ</b> ಅಲುಗಾಡುವ ತರಂಗ. ಧ್ರುವೀಕರಣ ಸೋಸುಕ ಸೀಳುಗಳಿರುವ ಬೇಲಿಯಂತೆ: ಸೀಳುಗಳ ಉದ್ದಕ್ಕಿನ ಕಂಪನ ಮಾತ್ರ ದಾಟುತ್ತದೆ.","sw.b1lake":"ಸಾಮಾನ್ಯ ಸೂರ್ಯನ ಬೆಳಕು (ಎಲ್ಲ ದಿಕ್ಕುಗಳಲ್ಲಿ ಅಲುಗಾಡುತ್ತಾ), {I0} {wm}, ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ n = {n} (ಬೆಳಕನ್ನು ಎಷ್ಟು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ) ಇರುವ ಸರೋವರದ ಮೇಲೆ ಲಂಬರೇಖೆಯಿಂದ (ಮೇಲ್ಮೈಗೆ ಲಂಬಕೋನದಲ್ಲಿರುವ ಗೆರೆ) {i}° ಕೋನದಲ್ಲಿ ಬೀಳುತ್ತದೆ.","sw.b1surf":"ಸಾಮಾನ್ಯ ಸೂರ್ಯನ ಬೆಳಕು (ಎಲ್ಲ ದಿಕ್ಕುಗಳಲ್ಲಿ ಅಲುಗಾಡುತ್ತಾ), {I0} {wm}, ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ n = {n} (ಬೆಳಕನ್ನು ಎಷ್ಟು ನಿಧಾನಗೊಳಿಸುತ್ತದೆ) ಇರುವ ಮೇಲ್ಮೈ ಮೇಲೆ ಲಂಬರೇಖೆಯಿಂದ (ಮೇಲ್ಮೈಗೆ ಲಂಬಕೋನದಲ್ಲಿರುವ ಗೆರೆ) {i}° ಕೋನದಲ್ಲಿ ಬೀಳುತ್ತದೆ.","sw.b2":"ನೀರು ಅಥವಾ ಗಾಜಿನಿಂದ ಪುಟಿದು ಬರುವ ಬೆಳಕು ಹೆಚ್ಚಾಗಿ ಮೇಲ್ಮೈಯ <b>ಉದ್ದಕ್ಕೂ</b> ಅಲುಗಾಡುತ್ತದೆ: ಅದು ಭಾಗಶಃ ಧ್ರುವೀಕೃತ.","sw.b3":"ಒಂದು ವಿಶೇಷ ಕೋನದಲ್ಲಿ, <b>ಬ್ರೂಸ್ಟರ್ ಕೋನ</b>ದಲ್ಲಿ, ಪ್ರತಿಫಲನ ಪೂರ್ತಿ ಧ್ರುವೀಕೃತವಾಗುತ್ತದೆ. ಅದರ \"tan\" (ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಗುಂಡಿ) n = {n} ಗೆ ಸಮವಾಗುವ ಕೋನ ಅದು: ಇಲ್ಲಿ {B}°.","sw.b4at":"{i}° ನಲ್ಲಿ ಪ್ರತಿಫಲಿತ ಬೆಳಕು <b>{P}% ಧ್ರುವೀಕೃತ</b>: ಪೂರ್ತಿಯಾಗಿ, ಆದ್ದರಿಂದ ಧ್ರುವೀಕೃತ ತಂಪು ಕನ್ನಡಕ ಎಲ್ಲ ಹೊಳಪನ್ನು ತಡೆಯುತ್ತದೆ. ನೀರಿನೊಳಗೆ ಹೋಗುವ ಬೆಳಕು ಬಾಗಿ {rf}° ಕೋನಕ್ಕೆ ಹೋಗುತ್ತದೆ.","sw.b4":"{i}° ನಲ್ಲಿ ಪ್ರತಿಫಲಿತ ಬೆಳಕು <b>{P}% ಧ್ರುವೀಕೃತ</b>. ನೀರಿನೊಳಗೆ ಹೋಗುವ ಬೆಳಕು ಬಾಗಿ {rf}° ಕೋನಕ್ಕೆ ಹೋಗುತ್ತದೆ.","sw.sun":"ಸೂರ್ಯನನ್ನು ಎಂದಿಗೂ ನೇರವಾಗಿ ನೋಡಬೇಡ, ತಂಪು ಕನ್ನಡಕದ ಮೂಲಕವೂ.","sw.tryB1":"ಮಾಡಿ ನೋಡು: ಕೋನವನ್ನು {B}° ನಿಂದ ದೂರ ಸರಿಸು, ಪ್ರತಿಫಲಿತ ಕಿರಣದ ಮೇಲೆ ಚಿಕ್ಕ ಗೆರೆಗಳು ಮರಳುವುದನ್ನು ನೋಡು.","sw.tryB2":"ಮಾಡಿ ನೋಡು: ಕೋನವನ್ನು {B}° ಗೆ ಇಡು, \"ಬ್ರೂಸ್ಟರ್ ಕೋನ!\" ಕಾಣಿಸುವುದನ್ನು ನೋಡು.","sw.u1":"ಸಾಮಾನ್ಯ ಬೆಳಕು (ಎಲ್ಲ ದಿಕ್ಕುಗಳಲ್ಲಿ ಅಲುಗಾಡುತ್ತಾ), {I0} {wm}, ಎರಡು ಧ್ರುವೀಕರಣ ಸೋಸುಕಗಳ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ; ಅವುಗಳ ಸೀಳುಗಳ ನಡುವಿನ ಕೋನ {th}°.","sw.u1cam":"ಸಾಮಾನ್ಯ ಬೆಳಕು (ಎಲ್ಲ ದಿಕ್ಕುಗಳಲ್ಲಿ ಅಲುಗಾಡುತ್ತಾ), {I0} {wm}, ಕ್ಯಾಮೆರಾ ಮಸೂರದ ಮೇಲಿನ ಎರಡು ಧ್ರುವೀಕರಣ ಸೋಸುಕಗಳ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ; ಅವುಗಳ ಸೀಳುಗಳ ನಡುವಿನ ಕೋನ {th}°.","sw.polGlare":"ರಸ್ತೆಯ ಹೊಳಪು ಈಗಾಗಲೇ ಧ್ರುವೀಕೃತ (ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಅಲುಗಾಡುತ್ತದೆ), {I0} {wm}. ಅದು ಆ ದಿಕ್ಕಿನಿಂದ {th}° ತಿರುಗಿಸಿದ ಸೋಸುಕವನ್ನು ತಲುಪುತ್ತದೆ.","sw.polCinema":"3D ಚಿತ್ರಮಂದಿರದ ಒಂದು ಚಿತ್ರ ಈಗಾಗಲೇ ಧ್ರುವೀಕೃತ (ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಅಲುಗಾಡುತ್ತದೆ), {I0} {wm}. ಅದು ಆ ದಿಕ್ಕಿನಿಂದ {th}° ತಿರುಗಿಸಿದ ಸೋಸುಕವನ್ನು ತಲುಪುತ್ತದೆ.","sw.polPhone":"ಫೋನ್ ಪರದೆಯ ಬೆಳಕು ಈಗಾಗಲೇ ಧ್ರುವೀಕೃತ (ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಅಲುಗಾಡುತ್ತದೆ), {I0} {wm}. ಅದು ಆ ದಿಕ್ಕಿನಿಂದ {th}° ತಿರುಗಿಸಿದ ಸೋಸುಕವನ್ನು ತಲುಪುತ್ತದೆ.","sw.pol":"ಬೆಳಕು ಈಗಾಗಲೇ ಧ್ರುವೀಕೃತ (ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಅಲುಗಾಡುತ್ತದೆ), {I0} {wm}. ಅದು ಆ ದಿಕ್ಕಿನಿಂದ {th}° ತಿರುಗಿಸಿದ ಸೋಸುಕವನ್ನು ತಲುಪುತ್ತದೆ.","sw.part":"ಓರೆಯಾದ ಸೋಸುಕ ಸ್ವಲ್ಪ ಭಾಗ ಬಿಡುತ್ತದೆ: 0° ನಲ್ಲಿ ಎಲ್ಲ, 45° ನಲ್ಲಿ ಅರ್ಧ, 90° ನಲ್ಲಿ ಏನೂ ಇಲ್ಲ.","sw.half":"ಮೊದಲ ಸೋಸುಕ ಸಾಮಾನ್ಯ ಬೆಳಕಿನ ಅರ್ಧವನ್ನು ಬಿಡುತ್ತದೆ: {I0} ÷ 2 = {I1} W/m².","sw.share":"ದಾಟುವ ಪಾಲು = (cos {th}°)² = {c2} (\"cos\" ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಗುಂಡಿ: 0° ನಲ್ಲಿ 1, 90° ನಲ್ಲಿ 0). ಆದ್ದರಿಂದ {I1} × {c2} {eq} <b>{I} W/m²</b>, ಆರಂಭದ {pct}%.","sw.endGlare":"ಧ್ರುವೀಕೃತ ತಂಪು ಕನ್ನಡಕವನ್ನು ಹೊಳಪಿಗೆ 90° ತಿರುಗಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಅದು ಹೊಳಪನ್ನು ತಡೆಯುತ್ತದೆ, ಉಳಿದ ಬೆಳಕು ಮಾತ್ರ ಬರುತ್ತದೆ.","sw.endCinema":"ಇನ್ನೊಂದು ಕಣ್ಣಿನ ಮಸೂರವನ್ನು 90° ತಿರುಗಿಸಲಾಗಿದೆ, ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಈ ಚಿತ್ರದಿಂದ {I2} W/m² ಸಿಗುತ್ತದೆ: ಪ್ರತಿ ಕಣ್ಣು ತನ್ನದೇ ಚಿತ್ರವನ್ನು ನೋಡುತ್ತದೆ.","sw.endPhone":"ಅದಕ್ಕೇ ತಲೆ ಓರೆ ಮಾಡಿದಾಗ ಧ್ರುವೀಕೃತ ತಂಪು ಕನ್ನಡಕದ ಮೂಲಕ ಫೋನ್ ಪರದೆ ಮಂದವಾಗುತ್ತದೆ.","sw.sunF":"ಸೂರ್ಯನನ್ನು ಎಂದಿಗೂ ನೇರವಾಗಿ ನೋಡಬೇಡ, ಸೋಸುಕಗಳ ಮೂಲಕವೂ.","sw.try":"ಮಾಡಿ ನೋಡು: ಸೋಸುಕ ಕೋನ θ ಅನ್ನು 90° ಗೆ ತಿರುಗಿಸು, ಬೆಳಕು ಕತ್ತಲಾಗುವುದನ್ನು ನೋಡು.",
  "name":"ಬೆಳಕಿನ ಧ್ರುವೀಕರಣ (ಮಾಲಸ್ ನಿಯಮ)",
  "fsub":"ಮೊದಲೇ ಧ್ರುವೀಕೃತ ಬೆಳಕು: I = I₀ cos²θ · ಸಾಮಾನ್ಯ ಬೆಳಕು ಎರಡು ಸೋಸುಕಗಳ ಮೂಲಕ: I = (I₀ ÷ 2) cos²θ; θ = ಎರಡು ಅಕ್ಷಗಳ ನಡುವಿನ ಕೋನ",
  "idea":"ಬೆಳಕು ಅಡ್ಡ ತರಂಗ: ಅದು ಚಲಿಸುವ ದಿಕ್ಕಿಗೆ ಅಡ್ಡವಾಗಿ ಕಂಪಿಸುತ್ತದೆ. ಧ್ರುವೀಕರಣ ಸೋಸುಕ ತನ್ನ ಅಕ್ಷದ ಉದ್ದಕ್ಕಿನ ಕಂಪನವನ್ನು ಮಾತ್ರ ಬಿಡುತ್ತದೆ. θ ಕೋನದಲ್ಲಿರುವ ಎರಡನೇ ಸೋಸುಕ cos²θ ಭಾಗವನ್ನು ಬಿಡುತ್ತದೆ: 0° ನಲ್ಲಿ ಎಲ್ಲ, 45° ನಲ್ಲಿ ಅರ್ಧ, 90° ನಲ್ಲಿ ಏನೂ ಇಲ್ಲ.",
  "p.src":"ಬರುವ ಬೆಳಕು (↕ ಧ್ರುವೀಕೃತ · ☀ ಸಾಮಾನ್ಯ · ⟋ ಪ್ರತಿಫಲಿತ)","p.I0":"ಬರುವ ತೀವ್ರತೆ I₀","p.th":"ಸೋಸುಕದ ಕೋನ θ",
  "ex.glare":"🕶️ ರಸ್ತೆಯ ಹೊಳಪಿಗೆ ತಂಪು ಕನ್ನಡಕ","ex.cinema":"🎬 3D ಸಿನಿಮಾ ಕನ್ನಡಕ","ex.phone":"📱 ತಂಪು ಕನ್ನಡಕದ ಮೂಲಕ ಫೋನ್ ಪರದೆ","ex.camera":"📷 ಕ್ಯಾಮೆರಾದ ಮೇಲೆ ಎರಡು ಸೋಸುಕಗಳು",
  "v.I0":"ಬರುವ ತೀವ್ರತೆ","v.I1":"ಮೊದಲ ಸೋಸುಕದ ನಂತರ","v.th":"ಅಕ್ಷಗಳ ನಡುವಿನ ಕೋನ","v.I":"ಹೊರಬರುವ ತೀವ್ರತೆ","v.I2":"ಇನ್ನೊಂದು ಕಣ್ಣಿಗೆ",
  "t1p":"{I0} W/m² ಧ್ರುವೀಕೃತ ಬೆಳಕು {th}° ತಿರುಗಿಸಿದ ಸೋಸುಕವನ್ನು ತಲುಪುತ್ತದೆ: I = I₀ cos²θ = {I} W/m², ಅಂದರೆ {pct}% ಹೊರಬರುತ್ತದೆ.",
  "t1u":"{I0} W/m² ಸಾಮಾನ್ಯ ಬೆಳಕು: ಮೊದಲ ಸೋಸುಕ ಅರ್ಧ, {I1} W/m², ಬಿಡುತ್ತದೆ. {th}° ನಲ್ಲಿರುವ ಎರಡನೆಯದು {I} W/m² ಬಿಡುತ್ತದೆ, ಆರಂಭದ {pct}%.",
  "t2":"ಕಂಪನದಲ್ಲಿ ಅಕ್ಷದ ಉದ್ದಕ್ಕಿನ ಭಾಗ ಮಾತ್ರ ಹೋಗುತ್ತದೆ. ಅದರ ಕಂಪನ ವಿಸ್ತಾರ ಮೂಲದ cos θ ಪಟ್ಟು; ತೀವ್ರತೆ ವಿಸ್ತಾರದ ವರ್ಗಕ್ಕೆ ಅನುಗುಣ: cos²θ.",
  "t3":"ಕೇಳಿ: ಧ್ರುವೀಕೃತ ತಂಪು ಕನ್ನಡಕ ಧರಿಸಿ ಫೋನ್ ಪರದೆ ನೋಡುತ್ತಾ ತಲೆ ಓರೆ ಮಾಡಿ. ಪರದೆ ಏಕೆ ಕಪ್ಪಾಗುತ್ತದೆ? (ಪರದೆಯ ಬೆಳಕು ಧ್ರುವೀಕೃತ; 90° ನಲ್ಲಿ ಮಸೂರ ಅದನ್ನು ತಡೆಯುತ್ತದೆ.)",
  "t4.glare":"ರಸ್ತೆ ಅಥವಾ ನೀರಿನಿಂದ ಬರುವ ಹೊಳಪು ಹೆಚ್ಚಾಗಿ ಅಡ್ಡವಾಗಿ ಧ್ರುವೀಕೃತ. ಧ್ರುವೀಕೃತ ಕನ್ನಡಕ ಮೇಲೆ-ಕೆಳಗಿನ ಕಂಪನವನ್ನು ಮಾತ್ರ ಬಿಡುತ್ತದೆ (ಹೊಳಪಿಗೆ θ = 90°), ಆದ್ದರಿಂದ ಹೊಳಪನ್ನು ತಡೆದು ಉಳಿದ ಬೆಳಕನ್ನು ಬಿಡುತ್ತದೆ.",
  "t4.cinema":"3D ಸಿನಿಮಾ: ಎರಡು ಚಿತ್ರಗಳು ಲಂಬಕೋನದಲ್ಲಿ ಧ್ರುವೀಕೃತ; ಪ್ರತಿ ಮಸೂರ ಒಂದನ್ನು ಮಾತ್ರ ಬಿಡುತ್ತದೆ. ಇಲ್ಲಿ ಈ ಕಣ್ಣಿಗೆ {I} W/m², ಇನ್ನೊಂದು ಕಣ್ಣಿಗೆ {I2} W/m².",
  "t4.phone":"ಎಲ್‌ಸಿಡಿ ಪರದೆ ಧ್ರುವೀಕರಣವನ್ನು ತಿರುಗಿಸಿ ಚಿತ್ರ ಮೂಡಿಸುತ್ತದೆ; ಅದರ ಮುಂದಿನ ಸೋಸುಕ ಬೆಳಕನ್ನು ಧ್ರುವೀಕೃತವಾಗಿ ಬಿಡುತ್ತದೆ. ಆದ್ದರಿಂದ ಧ್ರುವೀಕೃತ ಕನ್ನಡಕದಲ್ಲಿ ಪರದೆ ಮಂದವಾಗುತ್ತದೆ.",
  "t4.camera":"ಎರಡು ಸೋಸುಕಗಳು ಸೇರಿ ಬೆಳಕು ತಗ್ಗಿಸುವ ಸಾಧನವಾಗುತ್ತವೆ: ಮುಂದಿನದನ್ನು ತಿರುಗಿಸಿದರೆ ದೃಶ್ಯ ನಿಧಾನವಾಗಿ ಕಪ್ಪಾಗುತ್ತದೆ. ಒಂದೇ ಸೋಸುಕ ನೀಲಿ ಆಕಾಶವನ್ನು ಗಾಢಗೊಳಿಸಿ ಪ್ರತಿಫಲನಗಳನ್ನು ತೆಗೆಯುತ್ತದೆ. ಸೋಸುಕದ ಮೂಲಕವೂ ಸೂರ್ಯನನ್ನು ನೇರವಾಗಿ ಎಂದಿಗೂ ನೋಡಬೇಡಿ.",
  "q1p":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {I0} W/m² ಧ್ರುವೀಕೃತ ಬೆಳಕು {th}° ನಲ್ಲಿರುವ ಸೋಸುಕವನ್ನು ತಲುಪುತ್ತದೆ. ಎಷ್ಟು ತೀವ್ರತೆ ಹೊರಬರುತ್ತದೆ?",
  "q1u":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {I0} W/m² ಸಾಮಾನ್ಯ ಬೆಳಕು ಅಕ್ಷಗಳ ನಡುವೆ {th}° ಇರುವ ಎರಡು ಸೋಸುಕಗಳ ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಎಷ್ಟು ತೀವ್ರತೆ ಹೊರಬರುತ್ತದೆ?",
  "q2":"{I0} W/m² ಧ್ರುವೀಕೃತ ಬೆಳಕು, ಅಕ್ಷ ಬೆಳಕಿಗೆ {th}° ನಲ್ಲಿರುವ ಪೋಲರಾಯ್ಡ್ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಹೊರಬರುವ ತೀವ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{I0} W/m² ಸಾಮಾನ್ಯ (ಅಧ್ರುವೀಕೃತ) ಬೆಳಕು ಅಕ್ಷಗಳ ನಡುವೆ {th}° ಇರುವ ಎರಡು ಪೋಲರಾಯ್ಡ್‌ಗಳ ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಅಂತಿಮ ತೀವ್ರತೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಧ್ರುವೀಕೃತ ಬೆಳಕಿನ {pct}% ಬಿಡಲು ಸೋಸುಕವನ್ನು ಎಷ್ಟು ಕೋನಕ್ಕೆ ತಿರುಗಿಸಬೇಕು?",
  "und.u":"ಸಾಮಾನ್ಯ ಬೆಳಕು ☀","und.p":"ಧ್ರುವೀಕೃತ ಬೆಳಕು ↕",
  "c.pol":"ಸೋಸುಕ 1","c.ana":"ಸೋಸುಕ","c.other":"ಇನ್ನೊಂದು ಕಣ್ಣು",
  "ex.lake":"🏞️ ಸರೋವರದ ಮೇಲಿನ ಪ್ರಖರತೆ (ಬ್ರೂಸ್ಟರ್)",
  "v.inc":"ಪತನ ಕೋನ",
  "v.B":"ಬ್ರೂಸ್ಟರ್ ಕೋನ θ_B",
  "v.P":"ಪ್ರತಿಫಲಿತ ಬೆಳಕಿನ ಧ್ರುವೀಕರಣ",
  "v.IR":"ಪ್ರತಿಫಲಿತ ತೀವ್ರತೆ",
  "t1b":"ಸಾಮಾನ್ಯ ಬೆಳಕು n = {n} ಇರುವ ಮೇಲ್ಮೈ ಮೇಲೆ {i}° ನಲ್ಲಿ ಬೀಳುತ್ತದೆ. ಪ್ರತಿಫಲಿತ ಬೆಳಕು {P}% ಧ್ರುವೀಕೃತ (ಮೇಲ್ಮೈಗೆ ಸಮಾಂತರ ಕಂಪನ), ವಕ್ರೀಭವಿತ ಕಿರಣ {rf}° ಗೆ ಬಾಗುತ್ತದೆ.",
  "t2b":"ಬ್ರೂಸ್ಟರ್ ನಿಯಮ: tan θ_B = n, ಆದ್ದರಿಂದ ಇಲ್ಲಿ θ_B = {B}°. ಈ ಕೋನದಲ್ಲಿ ಮಾತ್ರ ಪ್ರತಿಫಲಿತ ಬೆಳಕು ಪೂರ್ಣವಾಗಿ ಧ್ರುವೀಕೃತವಾಗುತ್ತದೆ; θ ಅನ್ನು {B}° ಕಡೆಗೆ ಸರಿಸಿ ಪ್ರತಿಫಲಿತ ಕಿರಣದ ಸಣ್ಣ ಗೆರೆಗಳು ಮಾಯವಾಗುವುದನ್ನು ನೋಡಿ.",
  "t2bB":"ಇದೇ ಬ್ರೂಸ್ಟರ್ ಕೋನ: tan θ_B = n ನಿಂದ θ_B = {B}°. ಪ್ರತಿಫಲಿತ ಬೆಳಕು ಪೂರ್ಣವಾಗಿ ಧ್ರುವೀಕೃತ; ಪ್ರತಿಫಲಿತ ಮತ್ತು ವಕ್ರೀಭವಿತ ಕಿರಣಗಳು ಸರಿಯಾಗಿ 90° ಅಂತರದಲ್ಲಿವೆ (θ + r = 90°).",
  "t3b":"ಕೇಳಿ: ಮೀನು ಹಿಡಿಯುವವರು ಧ್ರುವೀಕರಣ ತಂಪು ಕನ್ನಡಕ ಏಕೆ ಧರಿಸುತ್ತಾರೆ? (ಬ್ರೂಸ್ಟರ್ ಕೋನದ ಹತ್ತಿರ ನೀರಿನಿಂದ ಪ್ರತಿಫಲಿಸುವ ಬೆಳಕು ಪಕ್ಕದ ದಿಕ್ಕಿನಲ್ಲಿ ಧ್ರುವೀಕೃತ; ಕನ್ನಡಕ ಅದನ್ನು ತಡೆಯುವುದರಿಂದ ಕೆಳಗಿನ ಮೀನುಗಳು ಕಾಣುತ್ತವೆ.)",
  "t4.lake":"ಸುಮಾರು 53° ನಲ್ಲಿ ಸರೋವರದ ಪ್ರಖರತೆ ಪೂರ್ಣವಾಗಿ ಧ್ರುವೀಕೃತ (ನೀರು n = 1.33). ಧ್ರುವೀಕರಣ ಕನ್ನಡಕ ಅದನ್ನು ಕಡಿತಗೊಳಿಸುತ್ತದೆ; ಛಾಯಾಗ್ರಾಹಕರು ನೀರಿನೊಳಗೆ ನೋಡಲು ಧ್ರುವೀಕರಣ ಶೋಧಕ ಬಳಸುತ್ತಾರೆ. ಸೂರ್ಯನನ್ನು ಎಂದಿಗೂ ನೇರವಾಗಿ ನೋಡಬೇಡಿ.",
  "t5":"ಬೆಳಕನ್ನು ಧ್ರುವೀಕರಿಸುವ ವಿಧಾನಗಳು: ಪೋಲರಾಯ್ಡ್ ಶೋಧಕ, ಪ್ರತಿಫಲನ (ಬ್ರೂಸ್ಟರ್ ನಿಯಮ, tan θ_B = n) ಮತ್ತು ಚದುರುವಿಕೆ: ಸೂರ್ಯನಿಂದ 90° ನಲ್ಲಿ ಆಕಾಶದ ನೀಲಿ ಬೆಳಕು ಭಾಗಶಃ ಧ್ರುವೀಕೃತ. ಧ್ವನಿ ನೀಳ ತರಂಗವಾದ್ದರಿಂದ ಅದನ್ನು ಧ್ರುವೀಕರಿಸಲಾಗದು.",
  "q1b":"ಫಲಕದಲ್ಲಿ: ಸಾಮಾನ್ಯ ಬೆಳಕು n = {n} ಇರುವ ಮೇಲ್ಮೈ ಮೇಲೆ {i}° ನಲ್ಲಿ ಬೀಳುತ್ತದೆ. ಬ್ರೂಸ್ಟರ್ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ. ಪ್ರತಿಫಲಿತ ಬೆಳಕು ಪೂರ್ಣವಾಗಿ ಧ್ರುವೀಕೃತವೇ?",
  "s1bY":"θ = θ_B, ಆದ್ದರಿಂದ ಪ್ರತಿಫಲಿತ ಬೆಳಕು ಪೂರ್ಣವಾಗಿ ಧ್ರುವೀಕೃತ ({P}%)",
  "s1bN":"θ ≠ θ_B, ಆದ್ದರಿಂದ ಪ್ರತಿಫಲಿತ ಬೆಳಕು ಭಾಗಶಃ ಮಾತ್ರ ಧ್ರುವೀಕೃತ ({P}%)",
  "q5":"ಗಾಜಿನ ಫಲಕದಿಂದ ಪ್ರತಿಫಲಿಸುವ ಬೆಳಕು ಪತನ ಕೋನ {B}° ಆದಾಗ ಪೂರ್ಣವಾಗಿ ಧ್ರುವೀಕೃತವಾಗುತ್ತದೆ. ಗಾಜಿನ ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ ಮತ್ತು ವಕ್ರೀಭವನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ವಕ್ರೀಭವನ ಸೂಚ್ಯಂಕ n = {n} ಇರುವ ಪಾರದರ್ಶಕ ವಸ್ತುವಿನ ಬ್ರೂಸ್ಟರ್ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "und.b":"ಪ್ರತಿಫಲಿತ ಬೆಳಕು ⟋ (ಬ್ರೂಸ್ಟರ್)",
  "c.refl":"ಪ್ರತಿಫಲಿತ, ಧ್ರುವೀಕೃತ",
  "c.brew":"ಬ್ರೂಸ್ಟರ್ ಕೋನ!"
 }
},
kw:{
  en:{brew:["brewster","by reflection","reflected light"],law:["brewster","polaris","polariz","polaroid","malus","unpolarised","unpolarized","polarising filter"],
    ex:{lake:["lake","pond","angler"],glare:["glare","road","sunglasses","driver"],cinema:["3d","cinema","movie","theatre"],phone:["phone","lcd","screen","laptop"],camera:["camera","lens filter","two filters","photograph"]},
    param:{I0:["intensity"],th:["angle"]},pb:["polaris","polariz","polaroid","malus"],
    unpol:["unpolaris","unpolariz","ordinary light","sunlight","two filters","two polaroids"],pol:["polarised light","polarized light","glare","lcd"],crossed:["crossed"]},
  es:{brew:["brewster","por reflexión","luz reflejada"],law:["brewster","polarizaci","polarizad","polaroide","malus","filtro polarizador"],
    ex:{lake:["lago","estanque","pescador"],glare:["reflejo","carretera","gafas de sol","conductor"],cinema:["3d","cine","película"],phone:["móvil","celular","pantalla lcd","pantalla"],camera:["cámara","dos filtros","fotograf"]},
    param:{I0:["intensidad"],th:["ángulo"]},pb:["polarizaci","polarizad","polaroide","malus"],
    unpol:["no polarizada","luz común","luz del sol","dos filtros","dos polaroides"],pol:["luz polarizada","reflejo"],crossed:["cruzados"]},
  hi:{brew:["ब्रूस्टर","परावर्तन से","परावर्तित प्रकाश"],law:["ब्रूस्टर","ध्रुवण","ध्रुवित","पोलेरॉइड","पोलरॉइड","मैलस","ध्रुवक"],
    ex:{lake:["झील","तालाब","मछुआ"],glare:["चौंध","सड़क","धूप का चश्मा","चालक"],cinema:["3d","सिनेमा","फ़िल्म"],phone:["फ़ोन","फोन","एलसीडी","स्क्रीन"],camera:["कैमरा","कैमरे","दो फ़िल्टर"]},
    param:{I0:["तीव्रता"],th:["कोण"]},pb:["ध्रुवण","ध्रुवित","पोलेरॉइड","मैलस"],
    unpol:["अध्रुवित","साधारण प्रकाश","धूप","दो फ़िल्टर"],pol:["ध्रुवित प्रकाश","चौंध"],crossed:["क्रॉस"]},
  te:{brew:["బ్రూస్టర్","పరావర్తన కాంతి","పరావర్తనం వల్ల"],law:["బ్రూస్టర్","ధ్రువణ","ధ్రువిత","పోలరాయిడ్","మాలస్","ధ్రువక"],
    ex:{lake:["సరస్సు","చెరువు"],glare:["మెరుపు","రోడ్డు","చలువ కళ్లద్దా","కళ్లద్దా","డ్రైవర్"],cinema:["3d","సినిమా"],phone:["ఫోన్","ఎల్‌సీడీ","తెర"],camera:["కెమెరా","రెండు వడపోత"]},
    param:{I0:["తీవ్రత"],th:["కోణం"]},pb:["ధ్రువణ","ధ్రువిత","పోలరాయిడ్","మాలస్"],
    unpol:["అధ్రువిత","సాధారణ కాంతి","సూర్య కాంతి","రెండు వడపోత"],pol:["ధ్రువిత కాంతి","మెరుపు"],crossed:["అడ్డంగా ఉంచిన"]},
  ta:{brew:["புரூஸ்டர்","எதிரொளித்த ஒளி","எதிரொளிப்பால்"],law:["புரூஸ்டர்","தள விளைவு","தளவிளைவு","போலராய்டு","மாலஸ்"],
    ex:{lake:["ஏரி","குளம்"],glare:["கண்கூச்ச","சாலை","குளிர் கண்ணாடி","ஓட்டுநர்"],cinema:["3d","திரையரங்க","திரைப்பட"],phone:["கைப்பேசி","எல்சிடி","திரை"],camera:["கேமரா","இரண்டு வடிகட்டி"]},
    param:{I0:["செறிவு"],th:["கோணம்"]},pb:["தள விளைவு","தளவிளைவு","போலராய்டு","மாலஸ்"],
    unpol:["அடையாத","சாதாரண ஒளி","சூரிய ஒளி","இரண்டு வடிகட்டி"],pol:["தளவிளைவு அடைந்த ஒளி","கண்கூச்ச"],crossed:["குறுக்காக வைத்த"]},
  kn:{brew:["ಬ್ರೂಸ್ಟರ್","ಪ್ರತಿಫಲಿತ ಬೆಳಕು","ಪ್ರತಿಫಲನದಿಂದ"],law:["ಬ್ರೂಸ್ಟರ್","ಧ್ರುವೀಕರಣ","ಧ್ರುವೀಕೃತ","ಪೋಲರಾಯ್ಡ್","ಮಾಲಸ್"],
    ex:{lake:["ಸರೋವರ","ಕೆರೆ"],glare:["ಹೊಳಪು","ರಸ್ತೆ","ತಂಪು ಕನ್ನಡಕ","ಚಾಲಕ"],cinema:["3d","ಸಿನಿಮಾ","ಚಿತ್ರಮಂದಿರ"],phone:["ಫೋನ್","ಎಲ್‌ಸಿಡಿ","ಪರದೆ"],camera:["ಕ್ಯಾಮೆರಾ","ಎರಡು ಸೋಸುಕ"]},
    param:{I0:["ತೀವ್ರತೆ"],th:["ಕೋನ"]},pb:["ಧ್ರುವೀಕರಣ","ಧ್ರುವೀಕೃತ","ಪೋಲರಾಯ್ಡ್","ಮಾಲಸ್"],
    unpol:["ಅಧ್ರುವೀಕೃತ","ಸಾಮಾನ್ಯ ಬೆಳಕು","ಸೂರ್ಯನ ಬೆಳಕು","ಎರಡು ಸೋಸುಕ"],pol:["ಧ್ರುವೀಕೃತ ಬೆಳಕು","ಹೊಳಪು"],crossed:["ಅಡ್ಡವಾಗಿ ಇಟ್ಟ"]}
}
});
})(window.TB);
