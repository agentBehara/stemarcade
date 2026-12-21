// Circles: Circumference, Arc & Sector — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='circle', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const PI=Math.PI;
// this example's display unit: lengths × f, areas × f²
const D=ex=>{ const f=ex.u==='cm'?100:1; return {u:ex.u,f,l:v=>fmt(v*f),a:v=>fmt(v*f*f)}; };
TB.topic({
id:ID, subj:'math', ord:11, short:"l = θ/360 × 2πr",
hint:[],
route:[{re:'\\bwheels?\\b',kw:'wh',s:6},{re:'minute hand|hour hand|minutero|मिनट की सुई|घंटे की सुई|నిమిషాల ముల్లు|గంటల ముల్లు|நிமிட முள்|மணி முள்|ನಿಮಿಷದ ಮುಳ್ಳು|ಗಂಟೆಯ ಮುಳ್ಳು', s:12}],   // a wheel rolling = circumference (beats coil "turns" of induction)
formula:'l = θ/360 × 2πr,  A = θ/360 × πr²',
params:{ r:{l:'p.r',u:'m',min:0.01,max:100,step:0.01,kind:'length'}, th:{l:'p.th',u:'°',min:1,max:360,step:1,kind:'angle'}, n:{l:'p.n',u:'',min:1,max:1000,step:1} },
examples:[
  {id:'wheel',set:{r:0.35,th:360,n:500},u:'m'},
  {id:'pizza',set:{r:0.15,th:45,n:2},u:'cm'},
  {id:'track',set:{r:36.5,th:180,n:2},u:'m'},
  {id:'clock',set:{r:0.12,th:6,n:20},u:'cm'}
],
calc(p){ const C=2*PI*p.r, fr=p.th/360, l=fr*C, A=fr*PI*p.r*p.r; return {C,fr,l,A,L:p.n*l,At:p.n*A,T:p.n*p.th}; },
vals(p,r,ex){ const d=D(ex), u=' '+d.u, u2=' '+d.u+'²';
  const rows=[[tx('p.r'),d.l(p.r)+u],['θ',fmt(p.th)+'°'],[exT(this,ex,'ln')+' n',fmt(p.n)],[tx('v.C')+' C = 2πr',d.l(r.C)+u],[tx('v.l')+' l',d.l(r.l)+u],[tx('v.A')+' A',d.a(r.A)+u2]];
  if(ex.id==='wheel'||ex.id==='track') rows.push([exT(this,ex,'tot')+' = n × l',d.l(r.L)+u+(ex.id==='wheel'&&r.L>=1000?' = '+fmt(r.L/1000)+' km':'')]);
  else rows.push([exT(this,ex,'tot')+' = n × A',d.a(r.At)+u2],[tx('v.Lt')+' = n × l',d.l(r.L)+u]);
  return rows; },
simple(p,r,ex){ const out=[], d=D(ex), u=' '+d.u, u2=' '+d.u+'²', th=fmt(p.th), n=p.n, id=ex.id, frc=fmt(r.fr,3), pl=(x,a,b)=>`${fmt(x)} ${x===1?a:b}`;
  out.push({wheel:`A bicycle wheel has radius ${d.l(p.r)}${u} (centre to rim). It turns ${pl(n,'time','times')}. How far does the bike go?`,pizza:`A round pizza has radius ${d.l(p.r)}${u}. Each slice has an angle of ${th}° (degrees) at the centre, and you eat ${pl(n,'slice','slices')}.`,track:`A running track's bend has radius ${d.l(p.r)}${u} and turns ${th}°. You run ${pl(n,'bend','bends')}.`,clock:`A clock's minute hand is ${d.l(p.r)}${u} long. It turns ${th}° each minute, for ${pl(n,'minute','minutes')}.`}[id]);
  out.push('The distance round a circle (<b>circumference</b>) is 2 × π × radius, where π (pi) ≈ 3.14. An angle at the centre takes its share out of 360°: that part of the edge is an <b>arc</b>, that part of the area a <b>sector</b>.');
  out.push(`Circumference: 2 × 3.14 × ${d.l(p.r)} ≈ <b>${d.l(r.C)}${u}</b>.${p.th<360?` ${th}° is ${th} ÷ 360 ${Math.abs(r.fr*1000-Math.round(r.fr*1000))<1e-9?"=":"≈"} ${frc} of a full turn.`:''}`);
  if(id==='wheel') out.push(p.th>=360?`Each turn rolls one circumference: ${fmt(n)} × ${d.l(r.l)} ≈ <b>${d.l(r.L)}${u}</b>${r.L>=1000?` = ${fmt(r.L/1000)} km`:''}.`:`Only part turns: arc ≈ ${d.l(r.l)}${u} each time, × ${fmt(n)} ≈ <b>${d.l(r.L)}${u}</b>.`);
  else if(id==='pizza') out.push(`One slice: crust (arc) ≈ ${d.l(r.l)}${u}, pizza (sector) ≈ ${d.a(r.A)}${u2}. ${fmt(n)} ${n===1?'slice':'slices'}: <b>${d.a(r.At)}${u2}</b>.${r.T>360?' (That is more than one whole pizza!)':''}`);
  else if(id==='track') out.push(`One bend (arc) ≈ ${d.l(r.l)}${u}. ${fmt(n)} ${n===1?'bend':'bends'}: <b>${d.l(r.L)}${u}</b> of curve.`);
  else out.push(`In ${pl(n,'minute','minutes')} the hand turns ${fmt(r.T)}°. Its tip moves ${d.l(r.L)}${u} and sweeps <b>${d.a(r.At)}${u2}</b>.${r.T>360?' (More than a full turn: it goes round again.)':''}`);
  out.push(id==='wheel'?'Try it: make the wheel bigger. Each turn goes further.':id==='pizza'?'Try it: set the angle to 90°. Each slice is a quarter of the pizza.':id==='track'?'Try it: move the radius out (an outer lane). The bend gets longer.':'Try it: set 60 minutes. The hand makes one full 360° turn.');
  return out; },
talk(p,r,ex){ const d=D(ex), v={r:d.l(p.r),C:d.l(r.C),th:fmt(p.th),fr:fmt(r.fr,3),l:d.l(r.l),A:d.a(r.A),u:d.u,n:fmt(p.n),L:d.l(r.L),km:fmt(r.L/1000),At:d.a(r.At),T:fmt(r.T),tk:fmt(1000/r.C)};
  const tri=0.5*p.r*p.r*Math.sin(p.th*RAD), seg=r.A-tri;
  return [tx('t1',v),tx('t2',v),tx('t3.'+ex.id,v),tx('t4.'+ex.id,v),tx('t5',{A:d.a(r.A),T:d.a(tri),S:d.a(seg),u:d.u}),tx('t6',{C:d.l(r.C),d2:d.l(2*p.r)})]; },
draw(c,W,H,p,r,t,ex){
  const d=D(ex), id=ex.id, ph=t>=999?1:(t%8)/8, k=clamp(ph/0.6,0,1), th=p.th*RAD;
  sky(c,W,H,THEME.sky,THEME.sky);
  c.save();
  const rlab=(cx,cy,R,a,col)=>{ c.strokeStyle=col||THEME.ink; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*Math.cos(a),cy+R*Math.sin(a)); c.stroke(); c.setLineDash([]);
    label(c,'r = '+d.l(p.r)+' '+d.u,cx+R*0.5*Math.cos(a),cy+R*0.5*Math.sin(a)-16,THEME.ink,15); };
  if(id==='wheel'){
    const gy=430, R=80, x0=110, dist=2*PI*R*k, cx=x0+dist, cy=gy-R, rot=dist/R;
    c.fillStyle='#7a7a7a'; c.fillRect(0,gy,W,H-gy); c.fillStyle='#bdbdbd'; c.fillRect(0,gy,W,6);
    c.strokeStyle=THEME.good; c.lineWidth=6; c.beginPath(); c.moveTo(x0,gy+3); c.lineTo(cx,gy+3); c.stroke();
    c.fillStyle=THEME.gold; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R-8,PI/2+rot,PI/2+rot+th); c.closePath(); c.globalAlpha=0.35; c.fill(); c.globalAlpha=1;
    c.strokeStyle='#212121'; c.lineWidth=12; c.beginPath(); c.arc(cx,cy,R-6,0,7); c.stroke();
    c.strokeStyle='#9e9e9e'; c.lineWidth=2; for(let i=0;i<12;i++){ const a=rot+i*PI/6; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+(R-12)*Math.cos(a),cy+(R-12)*Math.sin(a)); c.stroke(); }
    c.strokeStyle=THEME.force; c.lineWidth=6; c.beginPath(); c.arc(cx,cy,R-6,PI/2+rot,PI/2+rot+th); c.stroke();
    c.fillStyle=THEME.force; c.beginPath(); c.arc(cx+(R-6)*Math.cos(PI/2+rot),cy+(R-6)*Math.sin(PI/2+rot),7,0,7); c.fill();
    c.fillStyle='#424242'; c.beginPath(); c.arc(cx,cy,7,0,7); c.fill();
    label(c,'r = '+d.l(p.r)+' '+d.u,cx,cy-R-22,THEME.ink,15);
    label(c,tx('c.oneturn',{C:d.l(r.C),u:d.u}),x0+PI*R,gy+34,THEME.good,15);
    label(c,tx('c.nturns',{n:fmt(p.n),L:d.l(r.L),u:d.u}),x0+PI*R,gy+70,THEME.ink,16);
    label(c,'θ = '+fmt(p.th)+'° → l = '+d.l(r.l)+' '+d.u,x0+PI*R,150,THEME.force,15);
  } else if(id==='pizza'){
    const cx=290, cy=300, R=170, ns=Math.min(72,Math.floor(360/p.th+1e-9)), taken=Math.min(p.n,ns), off=18*k;
    c.fillStyle='#e0a458'; c.beginPath(); c.arc(cx,cy,R+8,0,7); c.fill();
    for(let i=0;i<Math.max(ns,1);i++){ const a0=-PI/2+i*th, a1=a0+th, o=i<taken?off:0, ox=o*Math.cos((a0+a1)/2), oy=o*Math.sin((a0+a1)/2);
      c.fillStyle='#d9a25f'; c.beginPath(); c.moveTo(cx+ox,cy+oy); c.arc(cx+ox,cy+oy,R,a0,a1); c.closePath(); c.fill();
      c.fillStyle=i<taken?'#ffd65a':'#f6c453'; c.beginPath(); c.moveTo(cx+ox,cy+oy); c.arc(cx+ox,cy+oy,R*0.86,a0,a1); c.closePath(); c.fill();
      c.strokeStyle='rgba(120,60,20,0.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(cx+ox,cy+oy); c.arc(cx+ox,cy+oy,R,a0,a1); c.closePath(); c.stroke();
      if(ns<=24){ c.fillStyle='#c0392b'; c.beginPath(); c.arc(cx+ox+R*0.55*Math.cos((a0+a1)/2),cy+oy+R*0.55*Math.sin((a0+a1)/2),Math.max(3,Math.min(10,R*th*0.08)),0,7); c.fill(); } }
    if(p.th*ns<359.5){ c.fillStyle='rgba(0,0,0,0.18)'; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,-PI/2+ns*th,-PI/2+2*PI); c.closePath(); c.fill(); }
    const a0=-PI/2, o=taken?off:0, ox=o*Math.cos(a0+th/2), oy=o*Math.sin(a0+th/2);
    c.strokeStyle=THEME.force; c.lineWidth=6; c.beginPath(); c.arc(cx+ox,cy+oy,R+2,a0,a0+th); c.stroke();
    rlab(cx,cy,R,PI*0.75);
    label(c,'l = '+d.l(r.l)+' '+d.u,cx+(R+34)*Math.cos(a0+th/2)+ox,clamp(cy+(R+34)*Math.sin(a0+th/2)+oy,24,516),THEME.force,15);
    label(c,'A = '+d.a(r.A)+' '+d.u+'²',cx+R*0.6*Math.cos(a0+th/2)+ox,cy+R*0.6*Math.sin(a0+th/2)+oy+20,THEME.ink,15);
    label(c,'θ = '+fmt(p.th)+'°',cx+40,cy+20,THEME.gold,15);
    label(c,tx('c.slices',{n:fmt(p.n),A:d.a(r.At),u:d.u}),cx,505,THEME.ink,16);
  } else if(id==='track'){
    const cx=420, cy=300, R=118, S=150, lw=36;
    const stadium=(rad)=>{ c.beginPath(); c.moveTo(cx-S,cy-rad); c.lineTo(cx+S,cy-rad); c.arc(cx+S,cy,rad,-PI/2,PI/2); c.lineTo(cx-S,cy+rad); c.arc(cx-S,cy,rad,PI/2,3*PI/2); c.closePath(); };
    c.fillStyle='#c1440e'; stadium(R+lw); c.fill(); c.fillStyle='#4caf50'; stadium(R); c.fill();
    c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=1.5; for(let i=1;i<4;i++){ stadium(R+i*lw/4); c.stroke(); }
    const a=Math.min(th,PI), bends=[[cx-S,PI-a/2,PI+a/2],[cx+S,-a/2,a/2]], nb=Math.min(Math.round(p.n),2);
    c.strokeStyle=THEME.gold; c.lineWidth=8; for(let i=0;i<nb;i++){ const [bx,s0,s1]=bends[i]; c.beginPath(); c.arc(bx,cy,R+lw/2,s0,s1); c.stroke(); }
    const seg=k*nb, bi=Math.min(Math.floor(seg),nb-1), f=seg-bi, [bx,s0,s1]=bends[bi], ang=bi===0?s1-(s1-s0)*f:s0+(s1-s0)*f;
    c.fillStyle=THEME.force; c.beginPath(); c.arc(bx+(R+lw/2)*Math.cos(ang),cy+(R+lw/2)*Math.sin(ang),9,0,7); c.fill();
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx-S,cy); c.lineTo(cx-S-R-lw/2,cy); c.stroke(); c.setLineDash([]);
    label(c,'r = '+d.l(p.r)+' '+d.u,cx-S-(R+lw/2)/2,cy+20,THEME.ink,15);
    label(c,'θ = '+fmt(p.th)+'°',cx-S+30,cy-24,THEME.gold,15);
    label(c,'l = '+d.l(r.l)+' '+d.u,cx-S,cy-R-lw-18,THEME.gold,15);
    label(c,tx('c.bends',{n:fmt(p.n),L:d.l(r.L),u:d.u}),cx,cy+R+lw+34,THEME.ink,16);
  } else {
    const cx=290, cy=285, R=165, T=r.T*RAD, sw=T*k, full=Math.floor(r.T/360+1e-9);
    c.fillStyle='#fafafa'; c.beginPath(); c.arc(cx,cy,R+14,0,7); c.fill(); c.strokeStyle='#37474f'; c.lineWidth=8; c.stroke();
    c.fillStyle=THEME.gold; c.globalAlpha=0.35; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,-PI/2,-PI/2+Math.min(sw,2*PI)); c.closePath(); c.fill(); c.globalAlpha=1;
    c.strokeStyle='#37474f'; for(let i=0;i<60;i++){ const a=i*PI/30, l=i%5?8:16; c.lineWidth=i%5?1.5:3; c.beginPath(); c.moveTo(cx+(R+6)*Math.cos(a),cy+(R+6)*Math.sin(a)); c.lineTo(cx+(R+6-l)*Math.cos(a),cy+(R+6-l)*Math.sin(a)); c.stroke(); }
    c.fillStyle='#37474f'; c.font='800 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; [[12,-PI/2],[3,0],[6,PI/2],[9,PI]].forEach(([n,a])=>c.fillText(String(n),cx+(R-34)*Math.cos(a),cy+(R-34)*Math.sin(a))); c.textBaseline='alphabetic';
    c.strokeStyle=THEME.force; c.lineWidth=5; c.beginPath(); c.arc(cx,cy,R,-PI/2,-PI/2+Math.min(sw,2*PI)); c.stroke();
    const ha=-PI/2+PI/3; c.strokeStyle='#263238'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*0.5*Math.cos(ha),cy+R*0.5*Math.sin(ha)); c.stroke();
    const ma=-PI/2+sw; c.lineWidth=5; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+R*Math.cos(ma),cy+R*Math.sin(ma)); c.stroke(); c.lineCap='butt';
    c.fillStyle='#263238'; c.beginPath(); c.arc(cx,cy,8,0,7); c.fill();
    label(c,'r = '+d.l(p.r)+' '+d.u,cx-R*0.55,cy+R*0.2,THEME.ink,15);
    label(c,tx('c.minutes',{n:fmt(p.n),T:fmt(r.T)}),cx,cy+R+46,THEME.gold,16);
    label(c,tx('c.tip',{L:d.l(r.L),u:d.u}),cx+R+40,cy-R+10,THEME.force,15,'left');
    if(full) label(c,tx('c.full',{f:full}),cx+R+40,cy-R+44,THEME.muted,14,'left');
  }
  const tot=id==='wheel'||id==='track'?`${fmt(p.n)} × l = ${d.l(r.L)} ${d.u}`:`${fmt(p.n)} × A = ${d.a(r.At)} ${d.u}²`;
  readout(c,[`C = 2πr = ${d.l(r.C)} ${d.u}`,`l = ${fmt(p.th)}/360 × C = ${d.l(r.l)} ${d.u}`,`A = ${fmt(p.th)}/360 × πr² = ${d.a(r.A)} ${d.u}²`,tot],W-330,24);
  c.restore();
},
problems(p,r,ex){ const d=D(ex), u=d.u, v={r:d.l(p.r),th:fmt(p.th),n:fmt(p.n),u};
  const st=[`C = 2πr = 2 × π × ${d.l(p.r)} = ${d.l(r.C)} ${u}`,`l = θ/360 × C = ${fmt(p.th)}/360 × ${d.l(r.C)} = ${d.l(r.l)} ${u}`];
  let ans;
  if(ex.id==='wheel'||ex.id==='track'){ st.push(`${fmt(p.n)} × ${d.l(r.l)} = ${d.l(r.L)} ${u}`); ans=`${d.l(r.L)} ${u}`; }
  else { st.push(`A = θ/360 × πr² = ${fmt(p.th)}/360 × π × ${d.l(p.r)}² = ${d.a(r.A)} ${u}²`,`${fmt(p.n)} × ${d.a(r.A)} = ${d.a(r.At)} ${u}²`); ans=ex.id==='pizza'?`l = ${d.l(r.l)} ${u}, A = ${d.a(r.A)} ${u}², ${fmt(p.n)} × A = ${d.a(r.At)} ${u}²`:`${fmt(p.n)} × l = ${d.l(r.L)} ${u}, ${d.a(r.At)} ${u}²`; }
  const cur={from:true,q:tx('q1.'+ex.id,v),steps:st,ans};
  const r2=pick([7,14,21]), t2=pick([30,60,90,120]), l2=t2/360*2*22/7*r2;
  const q2={q:tx('q2',{r:r2,th:t2}),steps:['l = θ/360 × 2πr',`l = ${t2}/360 × 2 × 22/7 × ${r2} = ${fmt(l2)} cm`],ans:`${fmt(l2)} cm`};
  const r3=pick([7,14,21,28]), t3=pick([45,60,90]), A3=t3/360*22/7*r3*r3;
  const q3={q:tx('q3',{r:r3,th:t3}),steps:['A = θ/360 × πr²',`A = ${t3}/360 × 22/7 × ${r3}² = ${fmt(A3)} cm²`],ans:`${fmt(A3)} cm²`};
  const d4=pick([56,70,84,105]), n4=pick([250,400,500,1000]), C4=22/7*d4, D4=n4*C4/100000;
  const q4={q:tx('q4',{d:d4,D:fmt(D4)}),steps:[`C = πd = 22/7 × ${d4} = ${fmt(C4)} cm`,`${fmt(D4)} km = ${fmt(D4*100000)} cm`,`${fmt(D4*100000)} ÷ ${fmt(C4)} = ${n4}`],ans:tx('a4',{n:n4})};
  const T5=pick([[14,90],[21,90],[28,90],[10,90],[12,90]]), Sec=T5[1]/360*Math.PI*T5[0]*T5[0], Tr=0.5*T5[0]*T5[0];
  const q5={q:tx('q5',{r:T5[0],th:T5[1]}),steps:[tx('s5'),`${T5[1]}/360 × π × ${T5[0]}² = ${fmt(Sec)} cm²`,`½ × ${T5[0]} × ${T5[0]} = ${fmt(Tr)} cm²`],ans:`${fmt(Sec-Tr)} cm²`};
  const k6=pick([2,3,4,5]);
  const q6={q:tx('q6',{k:k6}),steps:[tx('s6'),`C: × ${k6},  A: × ${k6}² = ${k6*k6}`],ans:`× ${k6}, × ${k6*k6}`};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, low=x.raw.toLowerCase();
  const after=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
  const starts=(s,list)=>(list||[]).some(w=>s.startsWith(w));
  const clause=n=>{ const a=Math.max(low.lastIndexOf(',',n.at),low.lastIndexOf(';',n.at),low.lastIndexOf(':',n.at))+1; const m=low.slice(n.at).search(/[,;:]/); return low.slice(a,m<0?low.length:n.at+m); };
  let gotR=false,gotTh=false,gotN=false;
  nums.forEach(n=>{ const a=after(n), cl=clause(n), cs=Math.max(low.lastIndexOf(',',n.at),low.lastIndexOf(';',n.at),low.lastIndexOf(':',n.at))+1, before=low.slice(Math.max(cs,n.at-16),n.at);
    let m=null; if(n.kind==='length') m=n.v*n.f; else if(!n.kind&&starts(a,K.cm)) m=n.v/100; else if(!n.kind&&starts(a,K.mm)) m=n.v/1000;
    if(m!=null){ if(gotR) return; const rad=x.has(cl,K.rad), dia=!rad&&(x.has(cl,K.dia)||ex.id==='pizza'); const rv=dia?m/2:m; n.kind='used'; gotR=true;
      setP('r',rv,tx('p.r')+' = '+fmt(rv*D(ex).f)+' '+D(ex).u+(dia?' ('+tx('und.d',{d:fmt(m*D(ex).f)})+')':'')); return; }
    if(n.kind==='angle'){ if(!gotTh){ setP('th',n.v); gotTh=true; } return; }
    if(n.kind) return;
    const seg=a.split(/[,;:]/)[0];
    if(x.has(before,K.cut)||x.has(seg,K.cut)){ n.kind='used'; if(!gotTh&&n.v>0){ const tv=360/n.v; setP('th',tv,tx('und.cut',{n:fmt(n.v),th:fmt(tv)})); gotTh=true; } return; }
    if(starts(a,K.cnt)||x.has(seg,K.cnt)){ n.kind='used'; if(!gotN){ setP('n',n.v,exT(this,ex,'ln')+' = '+fmt(n.v)); gotN=true; } } });
  if(ex.id==='clock'&&!gotTh&&x.has(low,K.hour)) setP('th',0.5,tx('und.hour')); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","bicycle wheel of radius 35 cm makes 500 turns","wheel",{"r":0.35,"th":360,"n":500}],
  ["en","pizza slice: 30 cm pizza cut into 8 slices, I eat 2 slices","pizza",{"r":0.15,"th":45,"n":2}],
  ["en","running track bend: radius 36.5 m, 180°, 2 bends","track",{"r":36.5,"th":180,"n":2}],
  ["en","minute hand 12 cm long: how far does the tip move in 20 minutes?","clock",{"r":0.12,"th":6,"n":20}],
  ["es","rueda de bicicleta de 30 cm de radio, 1000 vueltas","wheel",{"r":0.3,"th":360,"n":1000}],
  ["es","reloj: el minutero mide 10 cm, en 45 minutos","clock",{"r":0.1,"th":6,"n":45}],
  ["hi","घड़ी की मिनट की सुई 10 सेमी लंबी, 15 मिनट में","clock",{"r":0.1,"th":6,"n":15}],
  ["hi","पिज़्ज़ा का टुकड़ा: 30 सेमी व्यास का पिज़्ज़ा 6 टुकड़ों में काटा, 2 टुकड़े खाए","pizza",{"r":0.15,"th":60,"n":2}],
  ["te","సైకిల్ చక్రం వ్యాసార్ధం 35 సెం.మీ, 200 చుట్లు","wheel",{"r":0.35,"th":360,"n":200}],
  ["te","గడియారం నిమిషాల ముల్లు 14 సెం.మీ, 30 నిమిషాలు","clock",{"r":0.14,"th":6,"n":30}],
  ["ta","ஓடுதள வளைவு: ஆரம் 36.5 மீட்டர், 180°, 2 வளைவுகள்","track",{"r":36.5,"th":180,"n":2}],
  ["ta","மிதிவண்டிச் சக்கரத்தின் ஆரம் 30 செ.மீ, 100 சுற்றுகள்","wheel",{"r":0.3,"th":360,"n":100}],
  ["kn","ಪಿಜ್ಜಾ ತುಂಡು: 30 ಸೆಂ.ಮೀ ಪಿಜ್ಜಾ 6 ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿದೆ, 2 ತುಂಡು ತಿಂದೆ","pizza",{"r":0.15,"th":60,"n":2}],
  ["kn","ಓಟದ ಟ್ರ್ಯಾಕ್ ತಿರುವು: ತ್ರಿಜ್ಯ 36 ಮೀಟರ್, 180°, 2 ತಿರುವುಗಳು","track",{"r":36,"th":180,"n":2}]
],
// every string, by language; keys are written without the "circle." prefix
i18n:{
 en:{
  "name":"Circles: Circumference, Arc & Sector",
  "fsub":"circumference C = 2πr = πd;  an arc or sector with angle θ at the centre is θ/360 of the whole circle",
  "idea":"An angle θ at the centre cuts off the fraction θ/360 of the circle: that much of its circumference (the arc) and of its area (the sector).",
  "p.r":"r: radius","p.th":"θ: angle at the centre","p.n":"n: how many times",
  "ex.wheel":"🚲 Bicycle wheel distance","ex.pizza":"🍕 Pizza slice (sector)","ex.track":"🏃 Running track bend","ex.clock":"🕒 Clock hand sweep",
  "wheel.ln":"turns of the wheel","wheel.tot":"distance rolled",
  "pizza.ln":"slices taken","pizza.tot":"pizza eaten",
  "track.ln":"bends run","track.tot":"distance on the bends",
  "clock.ln":"minutes","clock.tot":"area swept",
  "v.C":"circumference","v.l":"arc length","v.A":"sector area","v.Lt":"distance moved by the tip",
  "t1":"Circumference: C = 2πr = 2 × π × {r} = {C} {u}.",
  "t2":"θ = {th}° is {fr} of a full turn, so arc l = {th}/360 × {C} = {l} {u} and sector A = {th}/360 × πr² = {A} {u}².",
  "t3.wheel":"Each turn rolls the bike one circumference forward: {n} turns × {l} = {L} m (= {km} km).",
  "t3.pizza":"Each slice has {l} {u} of crust and {A} {u}² of pizza: {n} slices = {At} {u}².",
  "t3.track":"{n} bends of {th}° at r = {r} m: {n} × {l} = {L} m of curve.",
  "t3.clock":"In {n} minutes the minute hand turns {T}°. Its tip moves {L} {u} and sweeps {At} {u}².",
  "t4.wheel":"Ask: how many turns does this wheel make in 1 km? (1000 ÷ {C} ≈ {tk} turns.) Bicycle speedometers count turns like this.",
  "t4.pizza":"Ask: a pizza cut into 12 slices: what is the angle of each slice? (360 ÷ 12 = 30°.) Are the slices of a bigger pizza with the same angle bigger?",
  "t4.track":"On a standard 400 m track the inside bend radius is about 36.5 m: two 180° bends ≈ 229 m. Outer lanes have bigger r, so their runners start further ahead (staggered start).",
  "t4.clock":"Ask: how many degrees does the minute hand turn in 1 minute? (360 ÷ 60 = 6°.) And the hour hand? (0.5°.)",
  "q1.wheel":"On the board: a wheel of radius {r} {u} makes {n} turns of {th}° each. How far does it roll?",
  "q1.pizza":"On the board: a pizza of radius {r} {u} is cut into slices of {th}°. Find the crust length and area of one slice, and the area of {n} slices.",
  "q1.track":"On the board: a bend of a running track is an arc of {th}° with radius {r} {u}. How far does a runner go on {n} such bends?",
  "q1.clock":"On the board: the minute hand of a clock is {r} {u} long and turns {th}° each minute. How far does its tip move in {n} minutes, and what area does it sweep?",
  "q2":"Find the length of an arc of a circle of radius {r} cm that makes an angle of {th}° at the centre (π = 22/7).",
  "q3":"Find the area of a sector of a circle of radius {r} cm with an angle of {th}° (π = 22/7).",
  "q4":"A wheel has a diameter of {d} cm (π = 22/7). How many complete turns does it make in going {D} km?","a4":"{n} turns",
  "und.d":"diameter {d}","und.cut":"{n} equal slices → θ = {th}°","und.hour":"hour hand → θ = 0.5° per minute",
  "c.oneturn":"1 turn = C = {C} {u}","c.nturns":"{n} turns → {L} {u}","c.slices":"{n} slices → {A} {u}²","c.bends":"{n} bends → {L} {u}","c.minutes":"{n} min → {T}°","c.tip":"tip moves {L} {u}","c.full":"{f} full turn(s)",
  "t5":"A segment is the sector minus the triangle cut by the chord: {A} − {T} = {S} {u}² (triangle = ½ r² sin θ).",
  "t6":"All circles are similar: each is a scaled copy of another, so C ÷ d is always π (here {C} ÷ {d2}).",
  "q5":"A chord cuts off a {th}° sector from a circle of radius {r} cm. Find the area of the minor segment.",
  "s5":"Segment = sector − triangle",
  "q6":"A circle's radius is multiplied by {k}. How do its circumference and area change?",
  "s6":"All circles are similar: lengths scale by k, areas by k²"
 },
 es:{
  "name":"Círculos: longitud de la circunferencia, arco y sector",
  "fsub":"longitud de la circunferencia C = 2πr = πd;  un arco o sector de ángulo central θ es θ/360 del círculo completo",
  "idea":"Un ángulo central θ toma la fracción θ/360 del círculo: esa parte de la circunferencia (el arco) y de su área (el sector).",
  "p.r":"r: radio","p.th":"θ: ángulo central","p.n":"n: cuántas veces",
  "ex.wheel":"🚲 Distancia con una rueda de bicicleta","ex.pizza":"🍕 Porción de pizza (sector)","ex.track":"🏃 Curva de una pista de atletismo","ex.clock":"🕒 Barrido del minutero",
  "wheel.ln":"vueltas de la rueda","wheel.tot":"distancia recorrida",
  "pizza.ln":"porciones tomadas","pizza.tot":"pizza comida",
  "track.ln":"curvas recorridas","track.tot":"distancia en las curvas",
  "clock.ln":"minutos","clock.tot":"área barrida",
  "v.C":"longitud de la circunferencia","v.l":"longitud del arco","v.A":"área del sector","v.Lt":"distancia de la punta",
  "t1":"Circunferencia: C = 2πr = 2 × π × {r} = {C} {u}.",
  "t2":"θ = {th}° es {fr} de una vuelta, así que el arco l = {th}/360 × {C} = {l} {u} y el sector A = {th}/360 × πr² = {A} {u}².",
  "t3.wheel":"Cada vuelta hace avanzar la bici una circunferencia: {n} vueltas × {l} = {L} m (= {km} km).",
  "t3.pizza":"Cada porción tiene {l} {u} de borde y {A} {u}² de pizza: {n} porciones = {At} {u}².",
  "t3.track":"{n} curvas de {th}° con r = {r} m: {n} × {l} = {L} m de curva.",
  "t3.clock":"En {n} minutos el minutero gira {T}°. Su punta recorre {L} {u} y barre {At} {u}².",
  "t4.wheel":"Pregunta: ¿cuántas vueltas da esta rueda en 1 km? (1000 ÷ {C} ≈ {tk} vueltas.) Los velocímetros de bicicleta cuentan vueltas así.",
  "t4.pizza":"Pregunta: una pizza cortada en 12 porciones, ¿qué ángulo tiene cada una? (360 ÷ 12 = 30°.) ¿Son mayores las porciones de una pizza más grande con el mismo ángulo?",
  "t4.track":"En una pista estándar de 400 m el radio interior de la curva es de unos 36.5 m: dos curvas de 180° ≈ 229 m. Los carriles exteriores tienen mayor r, por eso salen más adelante (salida escalonada).",
  "t4.clock":"Pregunta: ¿cuántos grados gira el minutero en 1 minuto? (360 ÷ 60 = 6°.) ¿Y el horario? (0.5°.)",
  "q1.wheel":"En la pizarra: una rueda de {r} {u} de radio da {n} vueltas de {th}° cada una. ¿Cuánto avanza?",
  "q1.pizza":"En la pizarra: una pizza de {r} {u} de radio se corta en porciones de {th}°. Halla la longitud del borde y el área de una porción, y el área de {n} porciones.",
  "q1.track":"En la pizarra: una curva de una pista es un arco de {th}° con radio {r} {u}. ¿Cuánto recorre un corredor en {n} curvas así?",
  "q1.clock":"En la pizarra: el minutero de un reloj mide {r} {u} y gira {th}° cada minuto. ¿Cuánto recorre su punta en {n} minutos y qué área barre?",
  "q2":"Halla la longitud de un arco de un círculo de {r} cm de radio que forma un ángulo central de {th}° (π = 22/7).",
  "q3":"Halla el área de un sector de un círculo de {r} cm de radio con un ángulo de {th}° (π = 22/7).",
  "q4":"Una rueda tiene {d} cm de diámetro (π = 22/7). ¿Cuántas vueltas completas da para recorrer {D} km?","a4":"{n} vueltas",
  "und.d":"diámetro {d}","und.cut":"{n} porciones iguales → θ = {th}°","und.hour":"horario → θ = 0.5° por minuto",
  "c.oneturn":"1 vuelta = C = {C} {u}","c.nturns":"{n} vueltas → {L} {u}","c.slices":"{n} porciones → {A} {u}²","c.bends":"{n} curvas → {L} {u}","c.minutes":"{n} min → {T}°","c.tip":"la punta recorre {L} {u}","c.full":"{f} vuelta(s) completa(s)",
  "t5":"Un segmento circular es el sector menos el triángulo que corta la cuerda: {A} − {T} = {S} {u}² (triángulo = ½ r² sen θ).",
  "t6":"Todas las circunferencias son semejantes: cada una es copia a escala de otra, así que C ÷ d siempre es π (aquí {C} ÷ {d2}).",
  "q5":"Una cuerda corta un sector de {th}° en un círculo de radio {r} cm. Halla el área del segmento menor.",
  "s5":"Segmento = sector − triángulo",
  "q6":"El radio de un círculo se multiplica por {k}. ¿Cómo cambian su longitud y su área?",
  "s6":"Todas las circunferencias son semejantes: las longitudes se multiplican por k y las áreas por k²"
 },
 hi:{
  "name":"वृत्त: परिधि, चाप और त्रिज्यखंड",
  "fsub":"परिधि C = 2πr = πd;  केंद्र पर कोण θ वाला चाप या त्रिज्यखंड पूरे वृत्त का θ/360 भाग है",
  "idea":"केंद्र पर कोण θ वृत्त का θ/360 भाग काटता है: परिधि का उतना भाग (चाप) और क्षेत्रफल का उतना भाग (त्रिज्यखंड)।",
  "p.r":"r: त्रिज्या","p.th":"θ: केंद्र पर कोण","p.n":"n: कितनी बार",
  "ex.wheel":"🚲 साइकिल के पहिये से दूरी","ex.pizza":"🍕 पिज़्ज़ा का टुकड़ा (त्रिज्यखंड)","ex.track":"🏃 दौड़ के ट्रैक का मोड़","ex.clock":"🕒 घड़ी की सुई का घूमना",
  "wheel.ln":"पहिये के चक्कर","wheel.tot":"तय की गई दूरी",
  "pizza.ln":"लिए गए टुकड़े","pizza.tot":"खाया गया पिज़्ज़ा",
  "track.ln":"दौड़े गए मोड़","track.tot":"मोड़ों पर दूरी",
  "clock.ln":"मिनट","clock.tot":"घेरा गया क्षेत्रफल",
  "v.C":"परिधि","v.l":"चाप की लंबाई","v.A":"त्रिज्यखंड का क्षेत्रफल","v.Lt":"सिरे द्वारा तय दूरी",
  "t1":"परिधि: C = 2πr = 2 × π × {r} = {C} {u}।",
  "t2":"θ = {th}° पूरे चक्कर का {fr} भाग है, इसलिए चाप l = {th}/360 × {C} = {l} {u} और त्रिज्यखंड A = {th}/360 × πr² = {A} {u}²।",
  "t3.wheel":"हर चक्कर में साइकिल एक परिधि आगे बढ़ती है: {n} चक्कर × {l} = {L} m (= {km} km)।",
  "t3.pizza":"हर टुकड़े में {l} {u} किनारा और {A} {u}² पिज़्ज़ा है: {n} टुकड़े = {At} {u}²।",
  "t3.track":"r = {r} m पर {th}° के {n} मोड़: {n} × {l} = {L} m वक्र रास्ता।",
  "t3.clock":"{n} मिनट में मिनट की सुई {T}° घूमती है। उसका सिरा {L} {u} चलता है और {At} {u}² घेरता है।",
  "t4.wheel":"पूछिए: यह पहिया 1 km में कितने चक्कर लगाता है? (1000 ÷ {C} ≈ {tk} चक्कर।) साइकिल के स्पीडोमीटर ऐसे ही चक्कर गिनते हैं।",
  "t4.pizza":"पूछिए: 12 टुकड़ों में कटे पिज़्ज़ा के हर टुकड़े का कोण क्या है? (360 ÷ 12 = 30°।) उसी कोण पर बड़े पिज़्ज़ा के टुकड़े बड़े होंगे?",
  "t4.track":"400 m के मानक ट्रैक पर भीतरी मोड़ की त्रिज्या लगभग 36.5 m है: 180° के दो मोड़ ≈ 229 m। बाहरी लेनों की r बड़ी होती है, इसलिए वहाँ के धावक आगे से शुरू करते हैं।",
  "t4.clock":"पूछिए: मिनट की सुई 1 मिनट में कितने अंश घूमती है? (360 ÷ 60 = 6°।) और घंटे की सुई? (0.5°।)",
  "q1.wheel":"बोर्ड पर: {r} {u} त्रिज्या का पहिया {th}° के {n} चक्कर लगाता है। वह कितनी दूरी तय करता है?",
  "q1.pizza":"बोर्ड पर: {r} {u} त्रिज्या के पिज़्ज़ा को {th}° के टुकड़ों में काटा गया। एक टुकड़े के किनारे की लंबाई और क्षेत्रफल, और {n} टुकड़ों का क्षेत्रफल ज्ञात कीजिए।",
  "q1.track":"बोर्ड पर: दौड़ के ट्रैक का एक मोड़ {r} {u} त्रिज्या का {th}° का चाप है। ऐसे {n} मोड़ों पर धावक कितनी दूरी तय करता है?",
  "q1.clock":"बोर्ड पर: घड़ी की मिनट की सुई {r} {u} लंबी है और हर मिनट {th}° घूमती है। {n} मिनट में उसका सिरा कितनी दूरी तय करता है, और कितना क्षेत्रफल घेरता है?",
  "q2":"{r} cm त्रिज्या वाले वृत्त के उस चाप की लंबाई ज्ञात कीजिए जो केंद्र पर {th}° का कोण बनाता है (π = 22/7)।",
  "q3":"{r} cm त्रिज्या वाले वृत्त के {th}° कोण वाले त्रिज्यखंड का क्षेत्रफल ज्ञात कीजिए (π = 22/7)।",
  "q4":"एक पहिये का व्यास {d} cm है (π = 22/7)। {D} km चलने में वह कितने पूरे चक्कर लगाएगा?","a4":"{n} चक्कर",
  "und.d":"व्यास {d}","und.cut":"{n} बराबर टुकड़े → θ = {th}°","und.hour":"घंटे की सुई → हर मिनट θ = 0.5°",
  "c.oneturn":"1 चक्कर = C = {C} {u}","c.nturns":"{n} चक्कर → {L} {u}","c.slices":"{n} टुकड़े → {A} {u}²","c.bends":"{n} मोड़ → {L} {u}","c.minutes":"{n} मिनट → {T}°","c.tip":"सिरा {L} {u} चला","c.full":"{f} पूरे चक्कर",
  "t5":"वृत्तखंड = त्रिज्यखंड − जीवा से कटा त्रिभुज: {A} − {T} = {S} {u}² (त्रिभुज = ½ r² sin θ)।",
  "t6":"सभी वृत्त समरूप हैं: हर वृत्त दूसरे की बड़ी-छोटी प्रति है, इसलिए C ÷ d हमेशा π (यहाँ {C} ÷ {d2})।",
  "q5":"{r} cm त्रिज्या वाले वृत्त में एक जीवा {th}° का त्रिज्यखंड काटती है। लघु वृत्तखंड का क्षेत्रफल ज्ञात कीजिए।",
  "s5":"वृत्तखंड = त्रिज्यखंड − त्रिभुज",
  "q6":"एक वृत्त की त्रिज्या को {k} से गुणा किया जाता है। परिधि और क्षेत्रफल कैसे बदलते हैं?",
  "s6":"सभी वृत्त समरूप हैं: लंबाइयाँ k गुना, क्षेत्रफल k² गुना"
 },
 te:{
  "name":"వృత్తాలు: పరిధి, చాపం, సెక్టారు",
  "fsub":"పరిధి C = 2πr = πd;  కేంద్రం వద్ద కోణం θ ఉన్న చాపం లేదా సెక్టారు మొత్తం వృత్తంలో θ/360 భాగం",
  "idea":"కేంద్రం వద్ద కోణం θ వృత్తంలో θ/360 భాగాన్ని తీసుకుంటుంది: పరిధిలో అంత భాగం (చాపం), వైశాల్యంలో అంత భాగం (సెక్టారు).",
  "p.r":"r: వ్యాసార్ధం","p.th":"θ: కేంద్ర కోణం","p.n":"n: ఎన్ని సార్లు",
  "ex.wheel":"🚲 సైకిల్ చక్రంతో దూరం","ex.pizza":"🍕 పిజ్జా ముక్క (సెక్టారు)","ex.track":"🏃 పరుగు ట్రాక్ మలుపు","ex.clock":"🕒 గడియారం ముల్లు తిరగడం",
  "wheel.ln":"చక్రం చుట్లు","wheel.tot":"ప్రయాణించిన దూరం",
  "pizza.ln":"తీసుకున్న ముక్కలు","pizza.tot":"తిన్న పిజ్జా",
  "track.ln":"పరిగెత్తిన మలుపులు","track.tot":"మలుపులపై దూరం",
  "clock.ln":"నిమిషాలు","clock.tot":"చుట్టిన వైశాల్యం",
  "v.C":"పరిధి","v.l":"చాపం పొడవు","v.A":"సెక్టారు వైశాల్యం","v.Lt":"ముల్లు కొన ప్రయాణించిన దూరం",
  "t1":"పరిధి: C = 2πr = 2 × π × {r} = {C} {u}.",
  "t2":"θ = {th}° పూర్తి భ్రమణంలో {fr} భాగం, కాబట్టి చాపం l = {th}/360 × {C} = {l} {u}, సెక్టారు A = {th}/360 × πr² = {A} {u}².",
  "t3.wheel":"ప్రతి చుట్టుకు సైకిల్ ఒక పరిధి ముందుకు వెళ్తుంది: {n} చుట్లు × {l} = {L} m (= {km} km).",
  "t3.pizza":"ప్రతి ముక్కకు {l} {u} అంచు, {A} {u}² పిజ్జా: {n} ముక్కలు = {At} {u}².",
  "t3.track":"r = {r} m వద్ద {th}° మలుపులు {n}: {n} × {l} = {L} m వక్ర మార్గం.",
  "t3.clock":"{n} నిమిషాల్లో నిమిషాల ముల్లు {T}° తిరుగుతుంది. దాని కొన {L} {u} కదులుతుంది, {At} {u}² చుడుతుంది.",
  "t4.wheel":"అడగండి: ఈ చక్రం 1 km లో ఎన్ని చుట్లు తిరుగుతుంది? (1000 ÷ {C} ≈ {tk} చుట్లు.) సైకిల్ స్పీడోమీటర్లు ఇలాగే చుట్లు లెక్కిస్తాయి.",
  "t4.pizza":"అడగండి: 12 ముక్కలుగా కోసిన పిజ్జాలో ప్రతి ముక్క కోణం ఎంత? (360 ÷ 12 = 30°.) అదే కోణంతో పెద్ద పిజ్జా ముక్కలు పెద్దవా?",
  "t4.track":"400 m ప్రామాణిక ట్రాక్‌లో లోపలి మలుపు వ్యాసార్ధం సుమారు 36.5 m: 180° రెండు మలుపులు ≈ 229 m. బయటి లేన్లకు r ఎక్కువ, కాబట్టి వారు ముందు నుంచి మొదలుపెడతారు.",
  "t4.clock":"అడగండి: నిమిషాల ముల్లు 1 నిమిషంలో ఎన్ని డిగ్రీలు తిరుగుతుంది? (360 ÷ 60 = 6°.) గంటల ముల్లు? (0.5°.)",
  "q1.wheel":"బోర్డుపై: {r} {u} వ్యాసార్ధం గల చక్రం {th}° చొప్పున {n} చుట్లు తిరుగుతుంది. అది ఎంత దూరం దొర్లుతుంది?",
  "q1.pizza":"బోర్డుపై: {r} {u} వ్యాసార్ధం గల పిజ్జాను {th}° ముక్కలుగా కోశారు. ఒక ముక్క అంచు పొడవు, వైశాల్యం, {n} ముక్కల వైశాల్యం కనుగొనండి.",
  "q1.track":"బోర్డుపై: పరుగు ట్రాక్ మలుపు {r} {u} వ్యాసార్ధం గల {th}° చాపం. అలాంటి {n} మలుపుల్లో పరుగుదారు ఎంత దూరం వెళ్తాడు?",
  "q1.clock":"బోర్డుపై: గడియారం నిమిషాల ముల్లు పొడవు {r} {u}, ప్రతి నిమిషం {th}° తిరుగుతుంది. {n} నిమిషాల్లో దాని కొన ఎంత దూరం కదులుతుంది, ఎంత వైశాల్యం చుడుతుంది?",
  "q2":"{r} cm వ్యాసార్ధం గల వృత్తంలో కేంద్రం వద్ద {th}° కోణం చేసే చాపం పొడవు కనుగొనండి (π = 22/7).",
  "q3":"{r} cm వ్యాసార్ధం గల వృత్తంలో {th}° కోణం గల సెక్టారు వైశాల్యం కనుగొనండి (π = 22/7).",
  "q4":"ఒక చక్రం వ్యాసం {d} cm (π = 22/7). {D} km వెళ్ళడానికి అది ఎన్ని పూర్తి చుట్లు తిరుగుతుంది?","a4":"{n} చుట్లు",
  "und.d":"వ్యాసం {d}","und.cut":"{n} సమాన ముక్కలు → θ = {th}°","und.hour":"గంటల ముల్లు → నిమిషానికి θ = 0.5°",
  "c.oneturn":"1 చుట్టు = C = {C} {u}","c.nturns":"{n} చుట్లు → {L} {u}","c.slices":"{n} ముక్కలు → {A} {u}²","c.bends":"{n} మలుపులు → {L} {u}","c.minutes":"{n} నిమి → {T}°","c.tip":"కొన {L} {u} కదిలింది","c.full":"{f} పూర్తి చుట్లు",
  "t5":"వృత్తఖండం = సెక్టారు − జ్యా కత్తిరించే త్రిభుజం: {A} − {T} = {S} {u}² (త్రిభుజం = ½ r² sin θ).",
  "t6":"అన్ని వృత్తాలు సరూపాలు: ప్రతి వృత్తం మరోదాని పెద్ద-చిన్న ప్రతి, కాబట్టి C ÷ d ఎప్పుడూ π (ఇక్కడ {C} ÷ {d2}).",
  "q5":"వ్యాసార్ధం {r} cm వృత్తంలో ఒక జ్యా {th}° సెక్టారును కత్తిరిస్తుంది. అల్ప వృత్తఖండ వైశాల్యం కనుక్కోండి.",
  "s5":"వృత్తఖండం = సెక్టారు − త్రిభుజం",
  "q6":"ఒక వృత్త వ్యాసార్ధాన్ని {k} తో గుణించారు. పరిధి, వైశాల్యం ఎలా మారతాయి?",
  "s6":"అన్ని వృత్తాలు సరూపాలు: పొడవులు k రెట్లు, వైశాల్యాలు k² రెట్లు"
 },
 ta:{
  "name":"வட்டங்கள்: பரிதி, வில், வட்டக்கோணப்பகுதி",
  "fsub":"பரிதி C = 2πr = πd;  மையத்தில் θ கோணம் கொண்ட வில் அல்லது வட்டக்கோணப்பகுதி முழு வட்டத்தின் θ/360 பங்கு",
  "idea":"மையக் கோணம் θ வட்டத்தின் θ/360 பங்கை எடுக்கிறது: பரிதியில் அவ்வளவு (வில்), பரப்பில் அவ்வளவு (வட்டக்கோணப்பகுதி).",
  "p.r":"r: ஆரம்","p.th":"θ: மையக் கோணம்","p.n":"n: எத்தனை முறை",
  "ex.wheel":"🚲 மிதிவண்டிச் சக்கரம் கடக்கும் தூரம்","ex.pizza":"🍕 பீட்சா துண்டு (வட்டக்கோணப்பகுதி)","ex.track":"🏃 ஓடுதள வளைவு","ex.clock":"🕒 கடிகார முள் சுழற்சி",
  "wheel.ln":"சக்கரச் சுற்றுகள்","wheel.tot":"கடந்த தூரம்",
  "pizza.ln":"எடுத்த துண்டுகள்","pizza.tot":"உண்ட பீட்சா",
  "track.ln":"ஓடிய வளைவுகள்","track.tot":"வளைவுகளில் தூரம்",
  "clock.ln":"நிமிடங்கள்","clock.tot":"கடந்த பரப்பு",
  "v.C":"பரிதி","v.l":"வில்லின் நீளம்","v.A":"வட்டக்கோணப்பகுதியின் பரப்பு","v.Lt":"முள் முனை கடந்த தூரம்",
  "t1":"பரிதி: C = 2πr = 2 × π × {r} = {C} {u}.",
  "t2":"θ = {th}° என்பது முழுச் சுற்றின் {fr} பங்கு; எனவே வில் l = {th}/360 × {C} = {l} {u}, பகுதி A = {th}/360 × πr² = {A} {u}².",
  "t3.wheel":"ஒவ்வொரு சுற்றும் மிதிவண்டியை ஒரு பரிதி முன்னே நகர்த்தும்: {n} சுற்றுகள் × {l} = {L} m (= {km} km).",
  "t3.pizza":"ஒவ்வொரு துண்டிலும் {l} {u} ஓரம், {A} {u}² பீட்சா: {n} துண்டுகள் = {At} {u}².",
  "t3.track":"r = {r} m இல் {th}° கொண்ட {n} வளைவுகள்: {n} × {l} = {L} m வளைந்த பாதை.",
  "t3.clock":"{n} நிமிடங்களில் நிமிட முள் {T}° சுழல்கிறது. அதன் முனை {L} {u} நகர்ந்து {At} {u}² பரப்பைக் கடக்கிறது.",
  "t4.wheel":"கேளுங்கள்: இந்தச் சக்கரம் 1 km இல் எத்தனை சுற்று சுற்றும்? (1000 ÷ {C} ≈ {tk} சுற்றுகள்.) மிதிவண்டி வேகமானிகள் இப்படியே சுற்றுகளை எண்ணுகின்றன.",
  "t4.pizza":"கேளுங்கள்: 12 துண்டுகளாக வெட்டிய பீட்சாவில் ஒவ்வொரு துண்டின் கோணம் என்ன? (360 ÷ 12 = 30°.) அதே கோணத்தில் பெரிய பீட்சாவின் துண்டுகள் பெரியவையா?",
  "t4.track":"400 m தர ஓடுதளத்தில் உள் வளைவின் ஆரம் சுமார் 36.5 m: 180° கொண்ட இரண்டு வளைவுகள் ≈ 229 m. வெளிப் பாதைகளுக்கு r அதிகம்; எனவே அவர்கள் முன்னால் இருந்து தொடங்குகிறார்கள்.",
  "t4.clock":"கேளுங்கள்: நிமிட முள் 1 நிமிடத்தில் எத்தனை பாகை சுழல்கிறது? (360 ÷ 60 = 6°.) மணி முள்? (0.5°.)",
  "q1.wheel":"பலகையில்: {r} {u} ஆரமுள்ள சக்கரம் ஒவ்வொன்றும் {th}° கொண்ட {n} சுற்றுகள் சுற்றுகிறது. அது எவ்வளவு தூரம் உருளும்?",
  "q1.pizza":"பலகையில்: {r} {u} ஆரமுள்ள பீட்சா {th}° துண்டுகளாக வெட்டப்பட்டது. ஒரு துண்டின் ஓர நீளம், பரப்பு, {n} துண்டுகளின் பரப்பு காண்க.",
  "q1.track":"பலகையில்: ஓடுதளத்தின் ஒரு வளைவு {r} {u} ஆரமுள்ள {th}° வில். இதுபோன்ற {n} வளைவுகளில் ஓடுபவர் எவ்வளவு தூரம் ஓடுவார்?",
  "q1.clock":"பலகையில்: கடிகாரத்தின் நிமிட முள் {r} {u} நீளம், ஒவ்வொரு நிமிடமும் {th}° சுழல்கிறது. {n} நிமிடங்களில் அதன் முனை எவ்வளவு நகரும், எவ்வளவு பரப்பைக் கடக்கும்?",
  "q2":"{r} cm ஆரமுள்ள வட்டத்தில் மையத்தில் {th}° கோணம் தாங்கும் வில்லின் நீளம் காண்க (π = 22/7).",
  "q3":"{r} cm ஆரமுள்ள வட்டத்தில் {th}° கோணமுள்ள வட்டக்கோணப்பகுதியின் பரப்பு காண்க (π = 22/7).",
  "q4":"ஒரு சக்கரத்தின் விட்டம் {d} cm (π = 22/7). {D} km செல்ல அது எத்தனை முழுச் சுற்றுகள் சுற்றும்?","a4":"{n} சுற்றுகள்",
  "und.d":"விட்டம் {d}","und.cut":"{n} சம துண்டுகள் → θ = {th}°","und.hour":"மணி முள் → நிமிடத்துக்கு θ = 0.5°",
  "c.oneturn":"1 சுற்று = C = {C} {u}","c.nturns":"{n} சுற்றுகள் → {L} {u}","c.slices":"{n} துண்டுகள் → {A} {u}²","c.bends":"{n} வளைவுகள் → {L} {u}","c.minutes":"{n} நிமி → {T}°","c.tip":"முனை {L} {u} நகர்ந்தது","c.full":"{f} முழுச் சுற்று",
  "t5":"வட்டத்துண்டு = வட்டக்கோணப்பகுதி − நாண் வெட்டும் முக்கோணம்: {A} − {T} = {S} {u}² (முக்கோணம் = ½ r² sin θ).",
  "t6":"எல்லா வட்டங்களும் வடிவொத்தவை: ஒவ்வொன்றும் மற்றொன்றின் அளவு மாற்றிய நகல், எனவே C ÷ d எப்போதும் π (இங்கே {C} ÷ {d2}).",
  "q5":"ஆரம் {r} cm வட்டத்தில் ஒரு நாண் {th}° வட்டக்கோணப்பகுதியை வெட்டுகிறது. சிறு வட்டத்துண்டின் பரப்பு காண்க.",
  "s5":"வட்டத்துண்டு = வட்டக்கோணப்பகுதி − முக்கோணம்",
  "q6":"ஒரு வட்டத்தின் ஆரம் {k} ஆல் பெருக்கப்படுகிறது. சுற்றளவும் பரப்பும் எப்படி மாறும்?",
  "s6":"எல்லா வட்டங்களும் வடிவொத்தவை: நீளங்கள் k மடங்கு, பரப்புகள் k² மடங்கு"
 },
 kn:{
  "name":"ವೃತ್ತಗಳು: ಪರಿಧಿ, ಕಂಸ ಮತ್ತು ತ್ರಿಜ್ಯಾಂತರ ಖಂಡ",
  "fsub":"ಪರಿಧಿ C = 2πr = πd;  ಕೇಂದ್ರದಲ್ಲಿ θ ಕೋನವಿರುವ ಕಂಸ ಅಥವಾ ತ್ರಿಜ್ಯಾಂತರ ಖಂಡ ಪೂರ್ಣ ವೃತ್ತದ θ/360 ಭಾಗ",
  "idea":"ಕೇಂದ್ರ ಕೋನ θ ವೃತ್ತದ θ/360 ಭಾಗವನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ: ಪರಿಧಿಯ ಅಷ್ಟು ಭಾಗ (ಕಂಸ), ವಿಸ್ತೀರ್ಣದ ಅಷ್ಟು ಭಾಗ (ತ್ರಿಜ್ಯಾಂತರ ಖಂಡ).",
  "p.r":"r: ತ್ರಿಜ್ಯ","p.th":"θ: ಕೇಂದ್ರ ಕೋನ","p.n":"n: ಎಷ್ಟು ಬಾರಿ",
  "ex.wheel":"🚲 ಸೈಕಲ್ ಚಕ್ರದಿಂದ ದೂರ","ex.pizza":"🍕 ಪಿಜ್ಜಾ ತುಂಡು (ತ್ರಿಜ್ಯಾಂತರ ಖಂಡ)","ex.track":"🏃 ಓಟದ ಟ್ರ್ಯಾಕ್ ತಿರುವು","ex.clock":"🕒 ಗಡಿಯಾರದ ಮುಳ್ಳು ತಿರುಗುವುದು",
  "wheel.ln":"ಚಕ್ರದ ಸುತ್ತುಗಳು","wheel.tot":"ಕ್ರಮಿಸಿದ ದೂರ",
  "pizza.ln":"ತೆಗೆದ ತುಂಡುಗಳು","pizza.tot":"ತಿಂದ ಪಿಜ್ಜಾ",
  "track.ln":"ಓಡಿದ ತಿರುವುಗಳು","track.tot":"ತಿರುವುಗಳಲ್ಲಿ ದೂರ",
  "clock.ln":"ನಿಮಿಷಗಳು","clock.tot":"ಆವರಿಸಿದ ವಿಸ್ತೀರ್ಣ",
  "v.C":"ಪರಿಧಿ","v.l":"ಕಂಸದ ಉದ್ದ","v.A":"ತ್ರಿಜ್ಯಾಂತರ ಖಂಡದ ವಿಸ್ತೀರ್ಣ","v.Lt":"ಮುಳ್ಳಿನ ತುದಿ ಕ್ರಮಿಸಿದ ದೂರ",
  "t1":"ಪರಿಧಿ: C = 2πr = 2 × π × {r} = {C} {u}.",
  "t2":"θ = {th}° ಪೂರ್ಣ ಸುತ್ತಿನ {fr} ಭಾಗ; ಆದ್ದರಿಂದ ಕಂಸ l = {th}/360 × {C} = {l} {u}, ಖಂಡ A = {th}/360 × πr² = {A} {u}².",
  "t3.wheel":"ಪ್ರತಿ ಸುತ್ತಿಗೆ ಸೈಕಲ್ ಒಂದು ಪರಿಧಿಯಷ್ಟು ಮುಂದೆ ಹೋಗುತ್ತದೆ: {n} ಸುತ್ತುಗಳು × {l} = {L} m (= {km} km).",
  "t3.pizza":"ಪ್ರತಿ ತುಂಡಿನಲ್ಲಿ {l} {u} ಅಂಚು, {A} {u}² ಪಿಜ್ಜಾ: {n} ತುಂಡುಗಳು = {At} {u}².",
  "t3.track":"r = {r} m ನಲ್ಲಿ {th}° ಯ {n} ತಿರುವುಗಳು: {n} × {l} = {L} m ವಕ್ರ ದಾರಿ.",
  "t3.clock":"{n} ನಿಮಿಷಗಳಲ್ಲಿ ನಿಮಿಷದ ಮುಳ್ಳು {T}° ತಿರುಗುತ್ತದೆ. ಅದರ ತುದಿ {L} {u} ಚಲಿಸಿ {At} {u}² ಆವರಿಸುತ್ತದೆ.",
  "t4.wheel":"ಕೇಳಿ: ಈ ಚಕ್ರ 1 km ನಲ್ಲಿ ಎಷ್ಟು ಸುತ್ತು ತಿರುಗುತ್ತದೆ? (1000 ÷ {C} ≈ {tk} ಸುತ್ತುಗಳು.) ಸೈಕಲ್ ವೇಗಮಾಪಕಗಳು ಹೀಗೆಯೇ ಸುತ್ತುಗಳನ್ನು ಎಣಿಸುತ್ತವೆ.",
  "t4.pizza":"ಕೇಳಿ: 12 ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿದ ಪಿಜ್ಜಾದ ಪ್ರತಿ ತುಂಡಿನ ಕೋನ ಎಷ್ಟು? (360 ÷ 12 = 30°.) ಅದೇ ಕೋನದಲ್ಲಿ ದೊಡ್ಡ ಪಿಜ್ಜಾದ ತುಂಡುಗಳು ದೊಡ್ಡವೇ?",
  "t4.track":"400 m ಪ್ರಮಾಣಿತ ಟ್ರ್ಯಾಕ್‌ನಲ್ಲಿ ಒಳ ತಿರುವಿನ ತ್ರಿಜ್ಯ ಸುಮಾರು 36.5 m: 180° ಯ ಎರಡು ತಿರುವುಗಳು ≈ 229 m. ಹೊರ ಲೇನ್‌ಗಳಿಗೆ r ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಅವರು ಮುಂದಿನಿಂದ ಆರಂಭಿಸುತ್ತಾರೆ.",
  "t4.clock":"ಕೇಳಿ: ನಿಮಿಷದ ಮುಳ್ಳು 1 ನಿಮಿಷದಲ್ಲಿ ಎಷ್ಟು ಡಿಗ್ರಿ ತಿರುಗುತ್ತದೆ? (360 ÷ 60 = 6°.) ಗಂಟೆಯ ಮುಳ್ಳು? (0.5°.)",
  "q1.wheel":"ಫಲಕದಲ್ಲಿ: {r} {u} ತ್ರಿಜ್ಯದ ಚಕ್ರ ತಲಾ {th}° ಯ {n} ಸುತ್ತುಗಳನ್ನು ತಿರುಗುತ್ತದೆ. ಅದು ಎಷ್ಟು ದೂರ ಉರುಳುತ್ತದೆ?",
  "q1.pizza":"ಫಲಕದಲ್ಲಿ: {r} {u} ತ್ರಿಜ್ಯದ ಪಿಜ್ಜಾವನ್ನು {th}° ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗಿದೆ. ಒಂದು ತುಂಡಿನ ಅಂಚಿನ ಉದ್ದ, ವಿಸ್ತೀರ್ಣ, ಮತ್ತು {n} ತುಂಡುಗಳ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.track":"ಫಲಕದಲ್ಲಿ: ಓಟದ ಟ್ರ್ಯಾಕ್‌ನ ಒಂದು ತಿರುವು {r} {u} ತ್ರಿಜ್ಯದ {th}° ಕಂಸ. ಇಂತಹ {n} ತಿರುವುಗಳಲ್ಲಿ ಓಟಗಾರ ಎಷ್ಟು ದೂರ ಓಡುತ್ತಾನೆ?",
  "q1.clock":"ಫಲಕದಲ್ಲಿ: ಗಡಿಯಾರದ ನಿಮಿಷದ ಮುಳ್ಳು {r} {u} ಉದ್ದ, ಪ್ರತಿ ನಿಮಿಷ {th}° ತಿರುಗುತ್ತದೆ. {n} ನಿಮಿಷಗಳಲ್ಲಿ ಅದರ ತುದಿ ಎಷ್ಟು ಚಲಿಸುತ್ತದೆ, ಎಷ್ಟು ವಿಸ್ತೀರ್ಣ ಆವರಿಸುತ್ತದೆ?",
  "q2":"{r} cm ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ ಕೇಂದ್ರದಲ್ಲಿ {th}° ಕೋನ ಉಂಟುಮಾಡುವ ಕಂಸದ ಉದ್ದ ಕಂಡುಹಿಡಿಯಿರಿ (π = 22/7).",
  "q3":"{r} cm ತ್ರಿಜ್ಯದ ವೃತ್ತದಲ್ಲಿ {th}° ಕೋನದ ತ್ರಿಜ್ಯಾಂತರ ಖಂಡದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ (π = 22/7).",
  "q4":"ಒಂದು ಚಕ್ರದ ವ್ಯಾಸ {d} cm (π = 22/7). {D} km ಹೋಗಲು ಅದು ಎಷ್ಟು ಪೂರ್ಣ ಸುತ್ತುಗಳನ್ನು ತಿರುಗುತ್ತದೆ?","a4":"{n} ಸುತ್ತುಗಳು",
  "und.d":"ವ್ಯಾಸ {d}","und.cut":"{n} ಸಮ ತುಂಡುಗಳು → θ = {th}°","und.hour":"ಗಂಟೆಯ ಮುಳ್ಳು → ನಿಮಿಷಕ್ಕೆ θ = 0.5°",
  "c.oneturn":"1 ಸುತ್ತು = C = {C} {u}","c.nturns":"{n} ಸುತ್ತುಗಳು → {L} {u}","c.slices":"{n} ತುಂಡುಗಳು → {A} {u}²","c.bends":"{n} ತಿರುವುಗಳು → {L} {u}","c.minutes":"{n} ನಿಮಿ → {T}°","c.tip":"ತುದಿ {L} {u} ಚಲಿಸಿತು","c.full":"{f} ಪೂರ್ಣ ಸುತ್ತು",
  "t5":"ವೃತ್ತಖಂಡ = ತ್ರಿಜ್ಯಾಂತರ ಖಂಡ − ಜ್ಯಾ ಕತ್ತರಿಸುವ ತ್ರಿಭುಜ: {A} − {T} = {S} {u}² (ತ್ರಿಭುಜ = ½ r² sin θ).",
  "t6":"ಎಲ್ಲಾ ವೃತ್ತಗಳು ಸಮರೂಪ: ಪ್ರತಿ ವೃತ್ತವೂ ಇನ್ನೊಂದರ ಅಳತೆ ಬದಲಿಸಿದ ಪ್ರತಿ, ಆದ್ದರಿಂದ C ÷ d ಯಾವಾಗಲೂ π (ಇಲ್ಲಿ {C} ÷ {d2}).",
  "q5":"ತ್ರಿಜ್ಯ {r} cm ವೃತ್ತದಲ್ಲಿ ಒಂದು ಜ್ಯಾ {th}° ತ್ರಿಜ್ಯಾಂತರ ಖಂಡವನ್ನು ಕತ್ತರಿಸುತ್ತದೆ. ಲಘು ವೃತ್ತಖಂಡದ ವಿಸ್ತೀರ್ಣ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s5":"ವೃತ್ತಖಂಡ = ತ್ರಿಜ್ಯಾಂತರ ಖಂಡ − ತ್ರಿಭುಜ",
  "q6":"ಒಂದು ವೃತ್ತದ ತ್ರಿಜ್ಯವನ್ನು {k} ಇಂದ ಗುಣಿಸಲಾಗಿದೆ. ಪರಿಧಿ ಮತ್ತು ವಿಸ್ತೀರ್ಣ ಹೇಗೆ ಬದಲಾಗುತ್ತವೆ?",
  "s6":"ಎಲ್ಲಾ ವೃತ್ತಗಳು ಸಮರೂಪ: ಉದ್ದಗಳು k ಪಟ್ಟು, ವಿಸ್ತೀರ್ಣಗಳು k² ಪಟ್ಟು"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example; the other groups are read by parse()
kw:{
  en:{law:["circumference","arc length","length of the arc","length of an arc","sector","angle at the centre","angle at the center","2πr","revolutions"],
    ex:{wheel:["bicycle","wheel ","wheels","wheel,","revolution","turns","rolls"],pizza:["pizza slice","slice","cut into"],track:["running track","track","lane","bend"],clock:["clock","minute hand","hour hand"]},
    param:{r:["radius"],th:["angle"]},
    wh:["revolution"],cm:["cm","centimet"],mm:["mm","millimet"],rad:["radius"],dia:["diameter","across"],cut:["cut into","divided into"],cnt:["turn","times","revolution","rotation","slice","minute","min ","bend","lap","round"],hour:["hour hand"]},
  es:{law:["circunferencia","longitud de arco","longitud del arco","sector circular","ángulo central","revoluciones"],
    ex:{wheel:["bicicleta","rueda","vueltas"],pizza:["porción de pizza","porción","rebanada","cortada en"],track:["pista","carril","curva","atletismo"],clock:["reloj","minutero"]},
    param:{r:["radio"]},
    wh:["rueda"],cm:["centímetro"],mm:["milímetro"],rad:["radio"],dia:["diámetro"],cut:["cortada en","dividida en"],cnt:["vuelta","veces","revolucion","porcion","rebanada","minuto","curva"],hour:["horario","aguja de las horas"]},
  hi:{law:["परिधि","चाप","त्रिज्यखंड","केंद्रीय कोण","केंद्र पर कोण"],
    ex:{wheel:["साइकिल","पहिया","पहिए","पहिये"],pizza:["पिज़्ज़ा का टुकड़ा","पिज्जा का टुकड़ा","टुकड़ों में","टुकड़े","काटा","स्लाइस"],track:["ट्रैक","दौड़ का","लेन","मोड़"],clock:["घड़ी","मिनट की सुई","घंटे की सुई"]},
    param:{r:["त्रिज्या"]},
    wh:["पहिया","पहिए","पहिये"],cm:["सेमी","से.मी","सेंटीमीटर"],mm:["मिमी"],rad:["त्रिज्या"],dia:["व्यास"],cut:["काट","बाँट"],cnt:["चक्कर","बार","टुकड़","स्लाइस","मिनट","मोड़"],hour:["घंटे की सुई"]},
  te:{law:["పరిధి","చాపం","చాపము","సెక్టారు","త్రిజ్యాంతరం","కేంద్ర కోణం"],
    ex:{wheel:["సైకిల్","చక్రం","చక్రము"],pizza:["పిజ్జా ముక్క","ముక్కలుగా"],track:["ట్రాక్","పరుగు పందెం","లేన్","మలుపు"],clock:["గడియారం","నిమిషాల ముల్లు","గంటల ముల్లు"]},
    param:{r:["వ్యాసార్ధం"]},
    wh:["చక్రం","చక్రము"],cm:["సెం.మీ","సెంమీ","సెంటీమీటర్"],mm:["మి.మీ"],rad:["వ్యాసార్ధ"],dia:["వ్యాసం"],cut:["కోసి","కోశా"],cnt:["చుట్లు","చుట్టు","సార్లు","భ్రమణ","ముక్క","నిమిష","మలుపు"],hour:["గంటల ముల్లు"]},
  ta:{law:["பரிதி","வில்லின் நீளம்","வட்டக்கோணப்பகுதி","மையக் கோணம்"],
    ex:{wheel:["மிதிவண்டி","சக்கர"],pizza:["பீட்சா துண்டு","துண்டுகளாக"],track:["ஓடுதள","ஓட்டப் பாதை","தடம்","வளைவு"],clock:["கடிகார","நிமிட முள்","மணி முள்"]},
    param:{r:["ஆரம்"]},
    wh:["சக்கர"],cm:["செ.மீ","சென்டிமீட்டர்"],mm:["மி.மீ"],rad:["ஆரம்","ஆரமுள்ள"],dia:["விட்டம்"],cut:["வெட்ட","துண்டுகளாக"],cnt:["சுற்று","முறை","துண்டு","நிமிட","வளைவு"],hour:["மணி முள்"]},
  kn:{law:["ಪರಿಧಿ","ಕಂಸ","ತ್ರಿಜ್ಯಾಂತರ","ಕೇಂದ್ರ ಕೋನ"],
    ex:{wheel:["ಸೈಕಲ್","ಚಕ್ರ"],pizza:["ಪಿಜ್ಜಾ ತುಂಡು","ತುಂಡುಗಳಾಗಿ","ಕತ್ತರಿಸ"],track:["ಟ್ರ್ಯಾಕ್","ಓಟದ","ಲೇನ್","ತಿರುವು"],clock:["ಗಡಿಯಾರ","ನಿಮಿಷದ ಮುಳ್ಳು","ಗಂಟೆಯ ಮುಳ್ಳು"]},
    param:{r:["ತ್ರಿಜ್ಯ"]},
    wh:["ಚಕ್ರ"],cm:["ಸೆಂ.ಮೀ","ಸೆಂಮೀ","ಸೆಂಟಿಮೀಟರ್"],mm:["ಮಿ.ಮೀ"],rad:["ತ್ರಿಜ್ಯ"],dia:["ವ್ಯಾಸ"],cut:["ಕತ್ತರಿಸ"],cnt:["ಸುತ್ತು","ಬಾರಿ","ತುಂಡು","ನಿಮಿಷ","ತಿರುವು"],hour:["ಗಂಟೆಯ ಮುಳ್ಳು"]}
}
});
})(window.TB);
