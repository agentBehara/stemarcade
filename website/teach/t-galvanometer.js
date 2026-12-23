// Moving-Coil Galvanometer → Ammeter & Voltmeter — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,exName}=TB;
const ID='galvanometer', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const MODES=['A','V'], modeOf=p=>MODES.includes(p&&p.mode)?p.mode:'A';   // unknown mode → ammeter
const IDS=['lab','multi','dash','convert','coil'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'lab';
const sig=x=>!isFinite(x)?'—':Math.abs(x)>=1||x===0?fmt(x):fmt(x,Math.min(8,2-Math.floor(Math.log10(Math.abs(x)))));
const fR=x=>!isFinite(x)||x<=0?'—':x>=1e6?fmt(x/1e6)+' MΩ':x>=1000?fmt(x/1000)+' kΩ':sig(x)+' Ω';
const fI=a=>a>=1?fmt(a)+' A':a>=1e-3?sig(a*1000)+' mA':sig(a*1e6)+' µA';
const UA=/(\d+(?:\.\d+)?)\s*(µa|μa|ua|microamp\w*|माइक्रो\s?ऐम्पियर|మైక్రో\s?ఆంపియర్|மைக்ரோ\s?ஆம்பியர்|ಮೈಕ್ರೋ\s?ಆಂಪಿಯರ್)/;
const KOHM=/(\d+(?:\.\d+)?)\s*(kΩ|kω|kohm|किलो\s?ओम|కిలో\s?ఓమ్|கிலோ\s?ஓம்|ಕಿಲೋ\s?ಓಮ್)/;
// inside the meter: the coil seen from above between curved poles, forces on its two long sides make a couple
function drawCoil(c,r,t,done){
  c.fillStyle=THEME.panel; rr(c,30,80,470,400,24); c.fill();
  const cx=265, cy=290; c.fillStyle='#e53935'; rr(c,50,170,80,240,10); c.fill(); c.fillStyle='#1e88e5'; rr(c,400,170,80,240,10); c.fill();
  c.fillStyle='#fff'; c.font='900 22px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('N',90,290); c.fillText('S',440,290);
  for(let k=0;k<7;k++){ const y=190+k*33, f=done?0.5:((t*0.4+k*0.17)%1); arrow(c,140,y,390,y,THEME.path,null,2); c.fillStyle=THEME.gold; c.beginPath(); c.arc(140+250*f,y,3,0,7); c.fill(); }
  c.fillStyle='#78909c'; c.beginPath(); c.arc(cx,cy,34,0,7); c.fill();
  const a=done?0.3:0.3*Math.sin(t*0.7), L=105, ux=Math.cos(a), uy=Math.sin(a), x1=cx-L*ux, y1=cy-L*uy, x2=cx+L*ux, y2=cy+L*uy;
  c.strokeStyle='#ff8f00'; c.lineWidth=7; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke();
  c.fillStyle='#ffb300'; [[x1,y1],[x2,y2]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y,14,0,7); c.fill(); });
  c.fillStyle='#3e2723'; c.beginPath(); c.arc(x1,y1,4,0,7); c.fill(); c.strokeStyle='#3e2723'; c.lineWidth=3; c.beginPath(); c.moveTo(x2-6,y2-6); c.lineTo(x2+6,y2+6); c.moveTo(x2+6,y2-6); c.lineTo(x2-6,y2+6); c.stroke();
  arrow(c,x1,y1-18,x1,y1-80,THEME.force,null,5); arrow(c,x2,y2+18,x2,y2+80,THEME.force,null,5);
  label(c,'F',x1+22,y1-60,THEME.force,15); label(c,'F',x2-22,y2+60,THEME.force,15);
  label(c,'B',265,160,THEME.vel,15); label(c,'τ = N·I·A·B = '+fmt(r.tau*1e6,3)+' × 10⁻⁶ N·m',265,450,THEME.force,15);
  label(c,tx('c.radial'),265,110,THEME.muted,13);
}
TB.topic({
id:ID, subj:'phy', ord:13.85, short:"S = Ig·G ÷ (I − Ig)",
hint:["ohm"],
route:[{re:'shunt|moving[- ]coil|full[- ]scale|ammeter|voltmeter|amper[ií]metro|volt[ií]metro|multimeter|mult[ií]metro|dashboard (gauge|meter|ammeter|voltmeter)|convert\\w* (a |the )?galvanometer|convertir (un|el) galvan[oó]metro|series resist\\w* (to|for|with) (a |the )?galvanometer|(current|voltage) sensitivity|sensibilidad de (corriente|voltaje)|figure of merit', kw:'gvb', s:40}],   // shunt / meter words beat Kirchhoff's "galvanometer" and Ohm's Law current/voltage words
formula:'S = Ig G ÷ (I − Ig) · R = V ÷ Ig − G',
params:{ mode:{l:'p.mode',choice:MODES}, G:{l:'p.G',u:'Ω',min:1,max:2000,step:1,kind:'ohm'}, Ig:{l:'p.Ig',u:'mA',min:0.01,max:50,step:0.01}, X:{l:'p.X',u:'A / V',min:0.1,max:1000,step:0.1} },
examples:[
  {id:'lab',set:{mode:'A',G:12,Ig:3,X:3}},
  {id:'multi',set:{mode:'V',G:100,Ig:0.05,X:10}},
  {id:'dash',set:{mode:'A',G:20,Ig:10,X:30}},
  {id:'convert',set:{mode:'V',G:15,Ig:4,X:10}},
  {id:'coil',set:{mode:'A',G:50,Ig:1,X:1},tq:true}
],
calc(p){ const m=modeOf(p), G=Math.max(+p.G||1,1), Ig=Math.max(+p.Ig||0.01,0.01)/1000, X=Math.max(+p.X||0.1,0.1);
  const tau=100*Ig*2e-4*0.2;   // coil: 100 turns, 2 cm², radial field 0.2 T
  if(m==='A'){ const ok=X>Ig*1.0001, S=ok?Ig*G/(X-Ig):Infinity, Rm=ok?S*G/(S+G):G; return {m,G,Ig,X,ok,S,Rm,Is:ok?X-Ig:0,frac:ok?Ig/X:1,tau}; }
  const Vg=Ig*G, ok=X>Vg*1.0001, R=ok?X/Ig-G:0; return {m,G,Ig,X,ok,R,Rm:ok?X/Ig:G,Vg,frac:ok?Vg/X:1,tau}; },
vals(p,r,ex){ const tq=ex&&ex.tq?[[tx('v.tau'),fmt(r.tau*1e6,3)+' × 10⁻⁶ N·m']]:[]; return tq.concat(r.m==='A'
  ?[[tx('v.S'),r.ok?fR(r.S):tx('v.none')],[tx('v.RA'),fR(r.Rm)],[tx('v.Ig'),fI(r.Ig)],[tx('v.Is'),fI(r.Is)],[tx('v.rangeA'),fmt(r.X)+' A']]
  :[[tx('v.R'),r.ok?fR(r.R):tx('v.none')],[tx('v.RV'),fR(r.Rm)],[tx('v.Ig'),fI(r.Ig)],[tx('v.Vg'),sig(r.Vg)+' V'],[tx('v.rangeV'),fmt(r.X)+' V']]); },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), A=r.m==='A', out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', on=s=>{ const [a,b]=s.split(' '); return pr(a)*({'Ω':1,'kΩ':1e3,'MΩ':1e6}[b]||1); }, eqR=(x,s)=>Math.abs(x-on(s))<=1e-9*Math.max(1,x)?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const G=fmt(r.G), Ig=fI(r.Ig), IgA=sig(r.Ig), X=fmt(r.X)+(A?' A':' V'), X0=fmt(r.X);
  const who=S('who_'+id), note=/mA|µA/.test(Ig)?S(/mA/.test(Ig)?'mAn':'uAn'):'';
  out.push(S(A?'g1A':'g1V',{who,G,Ig,note,X}));
  if(A){ out.push(S('shunt'));
    if(!r.ok) out.push(S('noShunt',{X,Ig}));
    else { const Is=r.Is>=1?fmt(+r.Is.toPrecision(4),3):sig(r.Is); out.push(S('shCalc',{X0,IgA,q:eq(r.X-pr(IgA),Is),Is,G,q2:eqR(pr(IgA)*r.G/pr(Is),fR(r.S)),Sh:fR(r.S)}));
      if(!ex.tq) out.push(S('amm',{pct:sig(100*r.frac),Rm:fR(r.Rm)})); } }
  else { out.push(S('volt'));
    if(!r.ok) out.push(S('noR',{IgA,G,q:eq(pr(IgA)*r.G,sig(r.Vg)),Vg:sig(r.Vg),X}));
    else { const R=fR(r.R); out.push(S('rCalc',{IgA,G,q:eq(pr(IgA)*r.G,sig(r.Vg)),Vg:sig(r.Vg),X0,q2:eqR(r.X/pr(IgA)-r.G,R),R,note:/kΩ|MΩ/.test(R)?S(/MΩ/.test(R)?'MOn':'kOn'):''}));
      out.push(S('vm',{Rm:fR(r.Rm)})); } }
  if(ex.tq) out.push(S('tq',{IgA,q:eq(pr(IgA)*4e-3*1e6,fmt(r.tau*1e6,3)),t:fmt(r.tau*1e6,3)}));
  if(r.X>50&&!A) out.push(S('safeV'));
  else if(A&&r.X>=30) out.push(S('safeA'));
  out.push(S(A?'tryA':'tryV'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), o={G:fmt(r.G),Ig:fI(r.Ig),X:fmt(r.X),S:fR(r.S),R:fR(r.R),Rm:fR(r.Rm),Is:fI(r.Is||0),Vg:sig(r.Vg||0),pc:sig(100*r.frac)};
  const t1=r.m==='A'?(r.ok?tx('t1a',o):tx('t1an',o)):(r.ok?tx('t1v',o):tx('t1vn',o));
  return [t1,tx(r.m==='A'?'t2a':'t2v',o),tx('t3.'+id),tx('t4.'+id,o),tx('t5',{tau:fmt(r.tau*1e6,3),Ig:fI(r.Ig)})]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, A=r.m==='A', u=A?'A':'V';
  sky(c,W,H);
  // the meter: housing colour depends on the example
  const body={lab:'#eceff1',multi:'#fbc02d',dash:'#263238',convert:'#d7ccc8'}[id], face=id==='dash'?'#37474f':'#fffde7', tick=id==='dash'?'#eceff1':'#212121';
  if(id==='coil') drawCoil(c,r,t,done); else {
  c.fillStyle=body; rr(c,30,80,470,400,24); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.stroke();
  c.fillStyle=face; rr(c,55,105,420,240,14); c.fill();
  const cx=265, cy=330, R=190, a0=Math.PI+0.55, a1=2*Math.PI-0.55;
  c.strokeStyle=tick; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,a0,a1); c.stroke();
  c.font='700 15px '+CF; c.fillStyle=tick; c.textAlign='center'; c.textBaseline='middle';
  for(let k=0;k<=10;k++){ const a=a0+(a1-a0)*k/10, L=k%5?10:20; c.beginPath(); c.moveTo(cx+R*Math.cos(a),cy+R*Math.sin(a)); c.lineTo(cx+(R-L)*Math.cos(a),cy+(R-L)*Math.sin(a)); c.stroke();
    if(k%5===0) c.fillText(fmt(r.X*k/10),cx+(R-36)*Math.cos(a),cy+(R-36)*Math.sin(a)); }
  c.font='900 30px '+CF; c.fillText(u,cx,cy-70);
  const rd=done?0.75:0.45+0.3*Math.sin(t*0.9)+0.05*Math.sin(t*7), an=a0+(a1-a0)*clamp(rd,0,1);
  c.strokeStyle='#e53935'; c.lineWidth=4; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+(R-14)*Math.cos(an),cy+(R-14)*Math.sin(an)); c.stroke();
  c.fillStyle='#424242'; c.beginPath(); c.arc(cx,cy,10,0,7); c.fill();
  // moving coil between curved pole pieces
  c.fillStyle='#e53935'; rr(c,120,372,60,80,8); c.fill(); c.fillStyle='#1e88e5'; rr(c,350,372,60,80,8); c.fill();
  c.fillStyle='#fff'; c.font='900 22px '+CF; c.fillText('N',150,412); c.fillText('S',380,412);
  const tw=done?0:10*Math.sin(t*0.9); c.save(); c.translate(265,412); c.rotate(tw*0.03); c.strokeStyle='#ff8f00'; c.lineWidth=5; c.strokeRect(-55,-28,110,56); c.restore();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); for(let k=0;k<=24;k++){ const x=232+k*3, y=372-8*Math.sin(k*1.2); k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  label(c,tx('c.coil'),265,465,id==='dash'?'#eceff1':THEME.ink,13);
  label(c,tx('c.read')+' '+fmt(r.X*clamp(rd,0,1))+' '+u,265,130,THEME.force,14);
  }
  // the circuit: shunt in parallel (ammeter) or resistor in series (voltmeter)
  const ox=540; c.fillStyle=THEME.panel; rr(c,ox,110,400,250,14); c.fill();
  const yM=235, flow=done?0.5:(t*0.8)%1;
  const zig=(x0,x1,y,col)=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); c.moveTo(x0,y); const n=8, d=(x1-x0)/n; for(let k=0;k<n;k++) c.lineTo(x0+d*(k+0.5),y+(k%2?10:-10)); c.lineTo(x1,y); c.stroke(); };
  const gbox=(x,y)=>{ c.fillStyle=THEME.sky2; c.beginPath(); c.arc(x,y,24,0,7); c.fill(); c.strokeStyle=ink; c.lineWidth=3; c.stroke(); c.fillStyle=ink; c.font='900 20px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('G',x,y+1); };
  const dot=(x,y)=>{ c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,5,0,7); c.fill(); };
  c.strokeStyle=ink; c.lineWidth=3;
  if(A){
    c.beginPath(); c.moveTo(ox+20,yM); c.lineTo(ox+90,yM); c.moveTo(ox+90,yM-60); c.lineTo(ox+90,yM+60); c.moveTo(ox+310,yM-60); c.lineTo(ox+310,yM+60); c.moveTo(ox+310,yM); c.lineTo(ox+380,yM);
    c.moveTo(ox+90,yM-60); c.lineTo(ox+176,yM-60); c.moveTo(ox+224,yM-60); c.lineTo(ox+310,yM-60); c.moveTo(ox+90,yM+60); c.lineTo(ox+150,yM+60); c.moveTo(ox+250,yM+60); c.lineTo(ox+310,yM+60); c.stroke();
    gbox(ox+200,yM-60); zig(ox+150,ox+250,yM+60,THEME.fric);
    const k=clamp(Math.log10(1/Math.max(r.frac,1e-6))/5,0.05,1);
    for(let j=0;j<3;j++){ const f=(flow+j/3)%1; dot(ox+20+70*f,yM); dot(ox+90+220*f,yM+60); if(j===0) dot(ox+90+220*((flow*k*0.6)%1),yM-60); }
    label(c,'G = '+fmt(r.G)+' Ω · Ig = '+fI(r.Ig),ox+200,yM-104,ink,14);
    label(c,'S = '+(r.ok?fR(r.S):'—'),ox+200,yM+96,THEME.fric,15);
    label(c,'I = '+fmt(r.X)+' A',ox+55,yM-24,THEME.gold,14);
    label(c,'I − Ig = '+fI(r.Is),ox+200,yM+30,THEME.gold,13);
  } else {
    c.beginPath(); c.moveTo(ox+20,yM); c.lineTo(ox+90,yM); c.moveTo(ox+230,yM); c.lineTo(ox+286,yM); c.moveTo(ox+334,yM); c.lineTo(ox+380,yM); c.stroke();
    zig(ox+90,ox+230,yM,THEME.fric); gbox(ox+310,yM);
    for(let j=0;j<3;j++){ const f=(flow*0.5+j/3)%1; dot(ox+20+360*f,yM+(f>0.2&&f<0.6?0:0)); }
    label(c,'R = '+(r.ok?fR(r.R):'—'),ox+160,yM-40,THEME.fric,15);
    label(c,'G = '+fmt(r.G)+' Ω',ox+310,yM-44,ink,14);
    label(c,'Ig = '+fI(r.Ig),ox+200,yM+50,THEME.gold,14);
    label(c,'V = '+fmt(r.X)+' V',ox+200,yM+90,THEME.vel,15);
  }
  label(c,exName(this,ex),ox+200,386,ink,15);
  label(c,tx(A?'c.shunt':'c.series'),ox,424,THEME.muted,13,'left');
  label(c,tx(A?'c.RA':'c.RV')+' '+fR(r.Rm),ox,458,THEME.vel,14,'left');
  label(c,tx(A?'c.lowR':'c.highR'),ox,492,THEME.muted,13,'left');
  readout(c,A?['S = Ig G ÷ (I − Ig)','= '+(r.ok?fR(r.S):'—')]:['R = V ÷ Ig − G','= '+(r.ok?fR(r.R):'—')],W-300,12);
},
problems(p,r,ex){
  const cur=ex&&ex.tq?{from:true,q:tx('q1c',{Ig:fI(r.Ig)}),steps:['τ = N·I·A·B',`τ = 100 × ${sig(r.Ig)} × 2 × 10⁻⁴ × 0.2`],ans:'τ = '+fmt(r.tau*1e6,3)+' × 10⁻⁶ N·m'}
    :r.m==='A'
    ?{from:true,q:tx('q1a',{G:fmt(r.G),Ig:fI(r.Ig),X:fmt(r.X)}),steps:['S = Ig G ÷ (I − Ig)',`S = ${sig(r.Ig)} × ${fmt(r.G)} ÷ (${fmt(r.X)} − ${sig(r.Ig)})`],ans:'S = '+(r.ok?fR(r.S):'—')}
    :{from:true,q:tx('q1v',{G:fmt(r.G),Ig:fI(r.Ig),X:fmt(r.X)}),steps:['R = V ÷ Ig − G',`R = ${fmt(r.X)} ÷ ${sig(r.Ig)} − ${fmt(r.G)}`],ans:'R = '+(r.ok?fR(r.R):'—')};
  const G2=pick([10,20,50]), I2g=pick([1,2,5]), I2=pick([1,2,5]), S2=I2g/1000*G2/(I2-I2g/1000);
  const q2={q:tx('q2',{G:G2,Ig:I2g,I:I2}),steps:['S = Ig G ÷ (I − Ig)',`S = ${I2g/1000} × ${G2} ÷ (${I2} − ${I2g/1000})`],ans:'S = '+fR(S2)};
  const G3=pick([20,50,100]), I3g=pick([1,2,5]), V3=pick([5,10,20]), R3=V3/(I3g/1000)-G3;
  const q3={q:tx('q3',{G:G3,Ig:I3g,V:V3}),steps:['R = V ÷ Ig − G',`R = ${V3} ÷ ${I3g/1000} − ${G3}`],ans:'R = '+fR(R3)};
  const G4=pick([10,20,40]), S4=pick([0.1,0.2,0.5]), I4=0.005*(1+G4/S4);
  const q4={q:tx('q4',{G:G4,S:S4}),steps:['I = Ig (1 + G ÷ S)',`I = 0.005 × (1 + ${G4} ÷ ${S4})`],ans:'I = '+sig(I4)+' A'};
  const N5=pick([20,50,100]), a5=pick([4,5]), b5=pick([2,4]), I5=pick([0.5,1,2]), B5=pick([0.1,0.2,0.5]), th5=pick([30,90]);
  const T5=N5*I5*a5*b5*1e-4*B5*Math.sin(th5*Math.PI/180);
  const q5={q:tx('q5',{N:N5,a:a5,b:b5,I:I5,B:B5,th:th5}),steps:['τ = N·I·A·B sin θ',`τ = ${N5} × ${I5} × ${a5*b5} × 10⁻⁴ × ${B5} × sin ${th5}°`],ans:'τ = '+sig(T5)+' N·m'};
  const N6=pick([50,100]), A6=pick([2,4]), B6=pick([0.1,0.2]), k6=pick([1,2]), ph6=N6*A6*B6/k6;
  const q6={q:tx('q6',{N:N6,A:A6,B:B6,k:k6}),steps:['k φ = N·I·A·B → φ = N·A·B·I ÷ k',`φ = ${N6} × ${A6} × 10⁻⁴ × ${B6} × 10⁻³ ÷ (${k6} × 10⁻⁷)`],ans:'φ = '+fmt(ph6,2)+'°'};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const KW=x.KW||{}; let m=null;
  if(x.has(q,KW.vm||[])) m='V'; else if(x.has(q,KW.am||[])) m='A';
  const used=n=>{ n.kind='used'; };
  const ua=UA.exec(q); if(ua){ setP('Ig',+ua[1]/1000,'Ig = '+fmt(+ua[1])+' µA'); nums.filter(n=>n.v===+ua[1]).forEach(used); }
  const ko=KOHM.exec(q); if(ko){ nums.filter(n=>n.v===+ko[1]).forEach(used); }
  const oh=x.byKind('ohm'); if(oh[0]){ setP('G',oh[0].v*oh[0].f); used(oh[0]); }
  else if(ko) setP('G',+ko[1]*1000);
  const amps=x.byKind('amp'); const small=amps.filter(n=>n.f<1), big=amps.filter(n=>n.f>=1);
  if(small[0]){ setP('Ig',small[0].v*small[0].f*1000); used(small[0]); }
  const vs=x.byKind('volt');
  if(!m) m=vs.length?'V':big.length?'A':null;
  if(m) setP('mode',m,tx('p.mode')+' = '+m);
  if(m==='V'&&vs[0]){ setP('X',vs[0].v*vs[0].f,tx('p.X')+' = '+fmt(vs[0].v*vs[0].f)+' V'); used(vs[0]); }
  if(m!=='V'&&big[0]){ setP('X',big[0].v,tx('p.X')+' = '+fmt(big[0].v)+' A'); used(big[0]); }
},
tests:[
  ["en","convert a galvanometer of 12 Ω and full-scale 3 mA into a 3 A ammeter for the school lab: what shunt?","lab",{"mode":"A","G":12,"Ig":3,"X":3}],
  ["en","analog multimeter: a 50 µA moving-coil meter of 100 Ω used as a 10 V voltmeter","multi",{"mode":"V","G":100,"Ig":0.05,"X":10}],
  ["en","car dashboard ammeter: galvanometer 20 Ω, full scale 10 mA, range 30 A, shunt?","dash",{"mode":"A","G":20,"Ig":10,"X":30}],
  ["en","converting a galvanometer into a voltmeter: G = 15 Ω, 4 mA full-scale, 10 V range, series resistance?","convert",{"mode":"V","G":15,"Ig":4,"X":10}],
  ["es","convertir un galvanómetro de 20 Ω y 5 mA en un amperímetro de 2 A para el laboratorio escolar","lab",{"mode":"A","G":20,"Ig":5,"X":2}],
  ["es","multímetro analógico: galvanómetro de 100 Ω y 50 µA como voltímetro de 10 V","multi",{"mode":"V","G":100,"Ig":0.05,"X":10}],
  ["hi","विद्यालय प्रयोगशाला: 12 ओम और 3 mA के गैल्वेनोमीटर को 3 A के ऐमीटर में बदलना है, शंट कितना?","lab",{"mode":"A","G":12,"Ig":3,"X":3}],
  ["hi","गैल्वेनोमीटर को वोल्टमीटर में बदलना: 15 ओम, 4 mA, परास 10 वोल्ट","convert",{"mode":"V","G":15,"Ig":4,"X":10}],
  ["te","కారు డాష్‌బోర్డ్ అమ్మీటర్: గాల్వనోమీటర్ 20 ఓమ్, 10 mA, పరిధి 30 A, షంట్ ఎంత?","dash",{"mode":"A","G":20,"Ig":10,"X":30}],
  ["te","గాల్వనోమీటర్‌ను వోల్ట్‌మీటర్‌గా మార్చడం: 15 ఓమ్, 4 mA, 10 వోల్ట్","convert",{"mode":"V","G":15,"Ig":4,"X":10}],
  ["ta","மல்டிமீட்டர்: 100 ஓம், 50 µA கால்வனாமீட்டர் 10 வோல்ட் வோல்ட்மீட்டராகப் பயன்படுகிறது","multi",{"mode":"V","G":100,"Ig":0.05,"X":10}],
  ["ta","பள்ளி ஆய்வகம்: 12 ஓம், 3 mA கால்வனாமீட்டரை 3 A அம்மீட்டராக மாற்ற இணைத்தடை எவ்வளவு?","lab",{"mode":"A","G":12,"Ig":3,"X":3}],
  ["kn","ಕಾರಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಅಮ್ಮೀಟರ್: ಗ್ಯಾಲ್ವನೋಮೀಟರ್ 20 ಓಮ್, 10 mA, ವ್ಯಾಪ್ತಿ 30 A","dash",{"mode":"A","G":20,"Ig":10,"X":30}],
  ["kn","ಗ್ಯಾಲ್ವನೋಮೀಟರನ್ನು ವೋಲ್ಟ್‌ಮೀಟರ್ ಆಗಿ ಪರಿವರ್ತಿಸುವುದು: 15 ಓಮ್, 4 mA, 10 ವೋಲ್ಟ್","convert",{"mode":"V","G":15,"Ig":4,"X":10}],
  ["en","moving-coil galvanometer: torque on the coil in a radial field at full scale 1 mA","coil",{"Ig":1}],
  ["es","galvanómetro: momento sobre la bobina en un campo radial, 1 mA a fondo de escala","coil",{"Ig":1}],
  ["hi","गैल्वेनोमीटर: त्रिज्य क्षेत्र में कुंडली पर बल आघूर्ण, 1 mA","coil",{"Ig":1}],
  ["te","గాల్వనోమీటర్: వ్యాసార్ధ క్షేత్రంలో తీగచుట్టపై టార్క్, 1 mA","coil",{"Ig":1}],
  ["ta","கால்வனாமீட்டர்: ஆரப் புலத்தில் சுருள் மீது திருப்பு விசை, 1 mA","coil",{"Ig":1}],
  ["kn","ಗ್ಯಾಲ್ವನೋಮೀಟರ್: ತ್ರಿಜ್ಯೀಯ ಕ್ಷೇತ್ರದಲ್ಲಿ ಸುರುಳಿಯ ಮೇಲಿನ ಟಾರ್ಕ್, 1 mA","coil",{"Ig":1}]
],
i18n:{
 en:{
   "sw.who_lab":"A school lab meter","sw.who_multi":"An analog multimeter","sw.who_dash":"A car's dashboard meter","sw.who_convert":"A spare meter","sw.who_coil":"A meter","sw.mAn":" (mA: thousandths of an ampere)","sw.uAn":" (µA: millionths of an ampere)","sw.g1A":"{who} has a <b>galvanometer</b>: a needle on a tiny coil of {G} Ω (ohms: how much it slows the flow). The needle reaches the end of its scale with only {Ig}{note}. We want it to read up to {X} (amperes: current).","sw.g1V":"{who} has a <b>galvanometer</b>: a needle on a tiny coil of {G} Ω (ohms: how much it slows the flow). The needle reaches the end of its scale with only {Ig}{note}. We want it to read up to {X} (volts: push).","sw.shunt":"To measure a big current, let most of it go <b>around</b> the coil through a side path, the <b>shunt</b>, like a wide road beside a narrow lane.","sw.noShunt":"{X} is not more than the coil's own {Ig}, so no shunt is needed: the meter can read it alone.","sw.shCalc":"The shunt must carry {X0} − {IgA} {q} {Is} A. Shunt = {IgA} × {G} ÷ {Is} {q2} <b>{Sh}</b>, a tiny resistance.","sw.amm":"Only {pct}% of the current passes the coil. The whole ammeter is just {Rm}, so it hardly disturbs the circuit: connect it <b>in line</b> (series).","sw.volt":"To measure a big push, add a big resistor <b>in line</b> with the coil, so only a tiny current flows.","sw.noR":"The coil alone already reads up to {IgA} × {G} {q} {Vg} V, which covers {X}: no extra resistor is needed.","sw.MOn":" (MΩ: million ohms)","sw.kOn":" (kΩ: thousand ohms)","sw.rCalc":"Alone, the coil reads only {IgA} × {G} {q} {Vg} V. Extra resistor = {X0} ÷ {IgA} − {G} {q2} <b>{R}</b>{note}.","sw.vm":"The whole voltmeter is {Rm}, so connected <b>across</b> a part (parallel) it takes almost no current.","sw.tq":"Inside, a magnet twists the coil: twist = turns × current × area (m²) × field (teslas) = 100 × {IgA} × 0.0002 × 0.2 {q} {t} millionths of a N·m. A spring balances it, so the needle angle shows the current.","sw.safeV":"Above 50 V electricity can kill: high-voltage work is only for a licensed electrician.","sw.safeA":"Currents this big heat wires fast: only a trained electrician or mechanic wires such meters.","sw.tryA":"Try it: raise the range and watch the orange shunt value get even smaller.","sw.tryV":"Try it: raise the range and watch the orange resistor value grow.",
  "ex.coil":"🔍 Inside the meter: torque on the coil","v.tau":"torque on the coil at full scale","c.radial":"radial field: coil plane always along B","t3.coil":"Ask: why are the pole pieces curved, with an iron cylinder inside the coil? (They make the field radial, so τ = N·I·A·B at every angle and the scale is even.)","t4.coil":"The two long sides of the coil carry current in opposite directions, so the forces on them are equal and opposite: no net force, but a turning couple. The spring's twist kφ balances it, so φ = (N·A·B ÷ k) × I.","t5":"Inside the meter: a coil of 100 turns and area 2 cm² in a radial field of 0.2 T feels a torque τ = N·I·A·B = {tau} × 10⁻⁶ N·m at full scale ({Ig}). In a uniform field it would be τ = N·I·A·B sin θ.","q1c":"On the board: a meter coil has 100 turns and area 2 cm² in a radial field of 0.2 T. Find the torque on it at its full-scale current {Ig}.","q5":"A rectangular coil of {N} turns, {a} cm × {b} cm, carries {I} A in a uniform field of {B} T. Its normal makes {th}° with the field. Find the torque.","q6":"A galvanometer coil has {N} turns of area {A} cm² in a radial field of {B} T; the spring constant is {k} × 10⁻⁷ N·m/°. Find the deflection for 1 mA.",
  "name":"Moving-Coil Galvanometer → Ammeter & Voltmeter",
  "fsub":"G = galvanometer resistance (Ω) · Ig = current for full-scale deflection · I = ammeter range (A), S = shunt in parallel · V = voltmeter range (V), R = resistance in series",
  "idea":"A moving-coil galvanometer turns its needle when a tiny current flows: the magnet's force on the coil is balanced by a spring, so the deflection is proportional to the current. A small shunt in parallel carries most of the current and turns it into an ammeter; a big resistance in series limits the current and turns it into a voltmeter.",
  "p.mode":"make an ammeter (A) or voltmeter (V)","p.G":"galvanometer resistance G","p.Ig":"full-scale current Ig","p.X":"range (A or V)",
  "ex.lab":"🧪 School lab ammeter","ex.multi":"🛠️ Analog multimeter","ex.dash":"🚗 Car dashboard ammeter","ex.convert":"🔧 Converting a galvanometer to a voltmeter",
  "v.S":"shunt S (in parallel)","v.R":"series resistance R","v.RA":"resistance of the ammeter","v.RV":"resistance of the voltmeter","v.Ig":"through the coil at full scale","v.Is":"through the shunt at full scale","v.Vg":"voltage across the coil at full scale","v.rangeA":"ammeter range","v.rangeV":"voltmeter range","v.none":"not needed",
  "t1a":"To read up to {X} A with a {G} Ω coil that takes {Ig}: S = Ig G ÷ (I − Ig) = {S}. The shunt carries {Is}; the coil only {Ig}.",
  "t1an":"The range {X} A is not above the coil's full-scale current {Ig}, so no shunt is needed: the galvanometer can read it alone.",
  "t1v":"To read up to {X} V with a {G} Ω coil that takes {Ig}: R = V ÷ Ig − G = {R} in series. The coil alone would only reach {Vg} V.",
  "t1vn":"The range {X} V is not above the coil's own full-scale voltage {Vg} V, so no series resistance is needed.",
  "t2a":"The whole ammeter has only {Rm}, so putting it in series hardly changes the current it measures. Only {pc}% of the current goes through the coil.",
  "t2v":"The whole voltmeter has {Rm}, so connecting it in parallel draws very little current from the circuit. The coil's own drop is {pc}% of the range.",
  "t3.lab":"Ask: why is an ammeter connected in series, and what would happen if you connected it across a cell?",
  "t3.multi":"Ask: one needle, many ranges: what does the range switch actually change inside the multimeter?",
  "t3.dash":"Ask: why must the shunt in a car ammeter be a thick, short strip of metal?",
  "t3.convert":"Ask: why does a good voltmeter need a very high resistance?",
  "t4.lab":"In the lab ammeter almost all the current flows through the shunt of {S}; the needle still follows the tiny coil current.",
  "t4.multi":"The multimeter switches in a different series resistor for each voltage range; for this range it uses {R}.",
  "t4.dash":"A car's charging current of tens of amps goes through a shunt of only {S}; the gauge shows whether the battery is charging.",
  "t4.convert":"With {R} in series the same galvanometer now reads up to {X} V. The same needle can measure current or voltage, depending on what you add.",
  "q1a":"On the board: a galvanometer of {G} Ω gives full-scale deflection at {Ig}. What shunt turns it into an ammeter reading up to {X} A?",
  "q1v":"On the board: a galvanometer of {G} Ω gives full-scale deflection at {Ig}. What series resistance turns it into a voltmeter reading up to {X} V?",
  "q2":"A galvanometer of {G} Ω gives full-scale deflection at {Ig} mA. Find the shunt needed to make an ammeter of range {I} A.",
  "q3":"A galvanometer of {G} Ω gives full-scale deflection at {Ig} mA. Find the series resistance needed to make a voltmeter of range {V} V.",
  "q4":"A galvanometer of {G} Ω with full-scale current 5 mA has a shunt of {S} Ω. What is the range of the ammeter?",
  "c.coil":"coil between the magnet poles","c.read":"reading","c.shunt":"small shunt in parallel","c.series":"large resistance in series","c.RA":"ammeter:","c.RV":"voltmeter:","c.lowR":"low resistance · connect in series","c.highR":"high resistance · connect in parallel"
 },
 es:{
   "sw.who_lab":"Un medidor del laboratorio escolar","sw.who_multi":"Un multímetro analógico","sw.who_dash":"Un indicador del salpicadero de un coche","sw.who_convert":"Un medidor de repuesto","sw.who_coil":"Un medidor","sw.mAn":" (mA: milésimas de amperio)","sw.uAn":" (µA: millonésimas de amperio)","sw.g1A":"{who} tiene un <b>galvanómetro</b>: una aguja sobre una bobina diminuta de {G} Ω (ohmios: cuánto frena el flujo). La aguja llega al final de la escala con solo {Ig}{note}. Queremos que mida hasta {X} (amperios: corriente).","sw.g1V":"{who} tiene un <b>galvanómetro</b>: una aguja sobre una bobina diminuta de {G} Ω (ohmios: cuánto frena el flujo). La aguja llega al final de la escala con solo {Ig}{note}. Queremos que mida hasta {X} (voltios: empuje).","sw.shunt":"Para medir una corriente grande, deja que casi toda pase <b>alrededor</b> de la bobina por un camino lateral, la <b>derivación</b>, como una carretera ancha junto a un callejón estrecho.","sw.noShunt":"{X} no es más que los {Ig} propios de la bobina, así que no hace falta derivación: el medidor lo mide solo.","sw.shCalc":"La derivación debe llevar {X0} − {IgA} {q} {Is} A. Derivación = {IgA} × {G} ÷ {Is} {q2} <b>{Sh}</b>, una resistencia diminuta.","sw.amm":"Solo el {pct}% de la corriente pasa por la bobina. El amperímetro entero tiene solo {Rm}, así que casi no altera el circuito: se conecta <b>en línea</b> (en serie).","sw.volt":"Para medir un empuje grande, pon una resistencia grande <b>en línea</b> con la bobina, para que solo pase una corriente diminuta.","sw.noR":"La bobina sola ya mide hasta {IgA} × {G} {q} {Vg} V, que cubre {X}: no hace falta resistencia extra.","sw.MOn":" (MΩ: millones de ohmios)","sw.kOn":" (kΩ: miles de ohmios)","sw.rCalc":"Sola, la bobina mide solo {IgA} × {G} {q} {Vg} V. Resistencia extra = {X0} ÷ {IgA} − {G} {q2} <b>{R}</b>{note}.","sw.vm":"El voltímetro entero tiene {Rm}, así que conectado <b>entre los extremos</b> de una parte (en paralelo) casi no toma corriente.","sw.tq":"Dentro, un imán gira la bobina: giro = vueltas × corriente × área (m²) × campo (teslas) = 100 × {IgA} × 0.0002 × 0.2 {q} {t} millonésimas de N·m. Un muelle lo equilibra, así que el ángulo de la aguja muestra la corriente.","sw.safeV":"Por encima de 50 V la electricidad puede matar: el trabajo con alta tensión es solo para un electricista autorizado.","sw.safeA":"Corrientes tan grandes calientan los cables muy rápido: solo un electricista o mecánico formado conecta esos medidores.","sw.tryA":"Pruébalo: sube el rango y mira cómo el valor naranja de la derivación se hace aún más pequeño.","sw.tryV":"Pruébalo: sube el rango y mira cómo crece el valor naranja de la resistencia.",
  "ex.coil":"🔍 Dentro del medidor: momento sobre la bobina","v.tau":"momento sobre la bobina a fondo de escala","c.radial":"campo radial: plano de la bobina siempre a lo largo de B","t3.coil":"Pregunta: ¿por qué las piezas polares son curvas y hay un cilindro de hierro dentro de la bobina? (Hacen el campo radial, así τ = N·I·A·B en cualquier ángulo y la escala es uniforme.)","t4.coil":"Los dos lados largos de la bobina llevan corriente en sentidos opuestos, así que las fuerzas sobre ellos son iguales y opuestas: no hay fuerza neta, pero sí un par que gira. La torsión del resorte kφ lo equilibra, así que φ = (N·A·B ÷ k) × I.","t5":"Dentro del medidor: una bobina de 100 vueltas y 2 cm² en un campo radial de 0,2 T siente un momento τ = N·I·A·B = {tau} × 10⁻⁶ N·m a fondo de escala ({Ig}). En un campo uniforme sería τ = N·I·A·B sen θ.","q1c":"En la pizarra: la bobina de un medidor tiene 100 vueltas y 2 cm² en un campo radial de 0,2 T. Halla el momento sobre ella con su corriente de fondo de escala {Ig}.","q5":"Una bobina rectangular de {N} vueltas, de {a} cm × {b} cm, lleva {I} A en un campo uniforme de {B} T. Su normal forma {th}° con el campo. Halla el momento de torsión.","q6":"La bobina de un galvanómetro tiene {N} vueltas de {A} cm² en un campo radial de {B} T; la constante del resorte es {k} × 10⁻⁷ N·m/°. Halla la desviación para 1 mA.",
  "name":"Galvanómetro de bobina móvil → amperímetro y voltímetro",
  "fsub":"G = resistencia del galvanómetro (Ω) · Ig = corriente de desviación a fondo de escala · I = rango del amperímetro (A), S = derivación (shunt) en paralelo · V = rango del voltímetro (V), R = resistencia en serie",
  "idea":"Un galvanómetro de bobina móvil gira su aguja cuando pasa una corriente muy pequeña: la fuerza del imán sobre la bobina se equilibra con un resorte, así que la desviación es proporcional a la corriente. Una derivación pequeña en paralelo lleva casi toda la corriente y lo convierte en amperímetro; una resistencia grande en serie limita la corriente y lo convierte en voltímetro.",
  "p.mode":"hacer amperímetro (A) o voltímetro (V)","p.G":"resistencia del galvanómetro G","p.Ig":"corriente a fondo de escala Ig","p.X":"rango (A o V)",
  "ex.lab":"🧪 Amperímetro del laboratorio escolar","ex.multi":"🛠️ Multímetro analógico","ex.dash":"🚗 Amperímetro del tablero de un coche","ex.convert":"🔧 Convertir un galvanómetro en voltímetro",
  "v.S":"derivación S (en paralelo)","v.R":"resistencia en serie R","v.RA":"resistencia del amperímetro","v.RV":"resistencia del voltímetro","v.Ig":"por la bobina a fondo de escala","v.Is":"por la derivación a fondo de escala","v.Vg":"voltaje en la bobina a fondo de escala","v.rangeA":"rango del amperímetro","v.rangeV":"rango del voltímetro","v.none":"no hace falta",
  "t1a":"Para medir hasta {X} A con una bobina de {G} Ω que admite {Ig}: S = Ig G ÷ (I − Ig) = {S}. La derivación lleva {Is}; la bobina solo {Ig}.",
  "t1an":"El rango {X} A no supera la corriente a fondo de escala {Ig}, así que no hace falta derivación: el galvanómetro lo mide solo.",
  "t1v":"Para medir hasta {X} V con una bobina de {G} Ω que admite {Ig}: R = V ÷ Ig − G = {R} en serie. La bobina sola llegaría solo a {Vg} V.",
  "t1vn":"El rango {X} V no supera el voltaje propio a fondo de escala {Vg} V, así que no hace falta resistencia en serie.",
  "t2a":"Todo el amperímetro tiene solo {Rm}, así que al ponerlo en serie casi no cambia la corriente que mide. Solo el {pc}% de la corriente pasa por la bobina.",
  "t2v":"Todo el voltímetro tiene {Rm}, así que conectado en paralelo toma muy poca corriente del circuito. La caída en la bobina es el {pc}% del rango.",
  "t3.lab":"Pregunta: ¿por qué el amperímetro se conecta en serie y qué pasaría si lo conectaras directo a una pila?",
  "t3.multi":"Pregunta: una sola aguja y muchos rangos: ¿qué cambia realmente el selector dentro del multímetro?",
  "t3.dash":"Pregunta: ¿por qué la derivación de un amperímetro de coche debe ser una tira de metal gruesa y corta?",
  "t3.convert":"Pregunta: ¿por qué un buen voltímetro necesita una resistencia muy alta?",
  "t4.lab":"En el amperímetro del laboratorio casi toda la corriente va por la derivación de {S}; la aguja sigue la pequeña corriente de la bobina.",
  "t4.multi":"El multímetro conecta una resistencia en serie distinta para cada rango de voltaje; para este rango usa {R}.",
  "t4.dash":"La corriente de carga del coche, de decenas de amperios, pasa por una derivación de solo {S}; el indicador muestra si la batería se está cargando.",
  "t4.convert":"Con {R} en serie el mismo galvanómetro ahora mide hasta {X} V. La misma aguja mide corriente o voltaje según lo que le añadas.",
  "q1a":"En la pizarra: un galvanómetro de {G} Ω llega a fondo de escala con {Ig}. ¿Qué derivación lo convierte en un amperímetro de hasta {X} A?",
  "q1v":"En la pizarra: un galvanómetro de {G} Ω llega a fondo de escala con {Ig}. ¿Qué resistencia en serie lo convierte en un voltímetro de hasta {X} V?",
  "q2":"Un galvanómetro de {G} Ω llega a fondo de escala con {Ig} mA. Halla la derivación necesaria para un amperímetro de rango {I} A.",
  "q3":"Un galvanómetro de {G} Ω llega a fondo de escala con {Ig} mA. Halla la resistencia en serie para un voltímetro de rango {V} V.",
  "q4":"Un galvanómetro de {G} Ω con corriente a fondo de escala de 5 mA tiene una derivación de {S} Ω. ¿Cuál es el rango del amperímetro?",
  "c.coil":"bobina entre los polos del imán","c.read":"lectura","c.shunt":"derivación pequeña en paralelo","c.series":"resistencia grande en serie","c.RA":"amperímetro:","c.RV":"voltímetro:","c.lowR":"resistencia baja · se conecta en serie","c.highR":"resistencia alta · se conecta en paralelo"
 },
 hi:{
   "sw.who_lab":"स्कूल प्रयोगशाला का मीटर","sw.who_multi":"एनालॉग मल्टीमीटर","sw.who_dash":"कार के डैशबोर्ड का मीटर","sw.who_convert":"एक फ़ालतू मीटर","sw.who_coil":"एक मीटर","sw.mAn":" (mA: ऐम्पियर का हज़ारवाँ भाग)","sw.uAn":" (µA: ऐम्पियर का दस लाखवाँ भाग)","sw.g1A":"{who}: इसमें एक <b>गैल्वेनोमीटर</b> है: {G} Ω (ओम: बहाव को कितना धीमा करता है) की छोटी कुंडली पर एक सुई। सुई केवल {Ig}{note} पर पैमाने के अंत तक पहुँच जाती है। हम चाहते हैं कि यह {X} (ऐम्पियर: धारा) तक पढ़े।","sw.g1V":"{who}: इसमें एक <b>गैल्वेनोमीटर</b> है: {G} Ω (ओम: बहाव को कितना धीमा करता है) की छोटी कुंडली पर एक सुई। सुई केवल {Ig}{note} पर पैमाने के अंत तक पहुँच जाती है। हम चाहते हैं कि यह {X} (वोल्ट: धक्का) तक पढ़े।","sw.shunt":"बड़ी धारा मापने के लिए उसका ज़्यादातर हिस्सा एक बगल के रास्ते, <b>शंट</b>, से कुंडली के <b>चारों ओर</b> जाने दो, जैसे पतली गली के पास चौड़ी सड़क।","sw.noShunt":"{X}, कुंडली के अपने {Ig} से ज़्यादा नहीं है, इसलिए शंट की ज़रूरत नहीं: मीटर इसे अकेले पढ़ सकता है।","sw.shCalc":"शंट को {X0} − {IgA} {q} {Is} A ले जाना होगा। शंट = {IgA} × {G} ÷ {Is} {q2} <b>{Sh}</b>, एक बहुत छोटा प्रतिरोध।","sw.amm":"धारा का केवल {pct}% कुंडली से गुज़रता है। पूरा ऐमीटर बस {Rm} का है, इसलिए यह परिपथ को लगभग नहीं छेड़ता: इसे <b>कतार में</b> (श्रेणी में) जोड़ो।","sw.volt":"बड़ा धक्का मापने के लिए कुंडली के साथ <b>कतार में</b> एक बड़ा प्रतिरोधक लगाओ, ताकि बहुत छोटी धारा ही बहे।","sw.noR":"अकेली कुंडली पहले ही {IgA} × {G} {q} {Vg} V तक पढ़ लेती है, जो {X} को ढक लेता है: अतिरिक्त प्रतिरोधक की ज़रूरत नहीं।","sw.MOn":" (MΩ: दस लाख ओम)","sw.kOn":" (kΩ: हज़ार ओम)","sw.rCalc":"अकेली कुंडली केवल {IgA} × {G} {q} {Vg} V तक पढ़ती है। अतिरिक्त प्रतिरोधक = {X0} ÷ {IgA} − {G} {q2} <b>{R}</b>{note}।","sw.vm":"पूरा वोल्टमीटर {Rm} का है, इसलिए किसी भाग के <b>सिरों के बीच</b> (समांतर में) जोड़ने पर यह लगभग कोई धारा नहीं लेता।","sw.tq":"अंदर एक चुंबक कुंडली को घुमाता है: घुमाव = फेरे × धारा × क्षेत्रफल (m²) × क्षेत्र (टेस्ला) = 100 × {IgA} × 0.0002 × 0.2 {q} {t} N·m का दस लाखवाँ भाग। एक स्प्रिंग इसे संतुलित करती है, इसलिए सुई का कोण धारा दिखाता है।","sw.safeV":"50 V से ऊपर बिजली जान ले सकती है: ऊँचे वोल्टेज का काम केवल लाइसेंसधारी बिजली मिस्त्री के लिए है।","sw.safeA":"इतनी बड़ी धाराएँ तारों को जल्दी गरम कर देती हैं: ऐसे मीटर केवल प्रशिक्षित बिजली मिस्त्री या मैकेनिक ही जोड़ते हैं।","sw.tryA":"करके देखो: परास बढ़ाओ और नारंगी शंट मान को और छोटा होते देखो।","sw.tryV":"करके देखो: परास बढ़ाओ और नारंगी प्रतिरोधक मान बढ़ते देखो।",
  "ex.coil":"🔍 मीटर के अंदर: कुंडली पर बल आघूर्ण","v.tau":"पूर्ण पैमाने पर कुंडली पर बल आघूर्ण","c.radial":"त्रिज्य क्षेत्र: कुंडली का तल सदा B के अनुदिश","t3.coil":"पूछिए: ध्रुव-खंड वक्र क्यों हैं और कुंडली के अंदर लोहे का बेलन क्यों है? (वे क्षेत्र को त्रिज्य बनाते हैं, इसलिए हर कोण पर τ = N·I·A·B और पैमाना एकसमान।)","t4.coil":"कुंडली की दोनों लंबी भुजाओं में धारा विपरीत दिशाओं में है, इसलिए उन पर बल बराबर और विपरीत हैं: नेट बल शून्य, पर घुमाने वाला बलयुग्म। स्प्रिंग का ऐंठन kφ इसे संतुलित करता है, इसलिए φ = (N·A·B ÷ k) × I।","t5":"मीटर के अंदर: 100 फेरों और 2 cm² क्षेत्रफल की कुंडली 0.2 T के त्रिज्य क्षेत्र में पूर्ण पैमाने ({Ig}) पर τ = N·I·A·B = {tau} × 10⁻⁶ N·m बल आघूर्ण अनुभव करती है। एकसमान क्षेत्र में यह τ = N·I·A·B sin θ होता।","q1c":"बोर्ड पर: मीटर की कुंडली में 100 फेरे हैं, क्षेत्रफल 2 cm², त्रिज्य क्षेत्र 0.2 T। पूर्ण पैमाने की धारा {Ig} पर उस पर बल आघूर्ण ज्ञात करें।","q5":"{N} फेरों वाली {a} cm × {b} cm की आयताकार कुंडली में {I} A धारा है और वह {B} T के एकसमान क्षेत्र में है। उसका अभिलंब क्षेत्र से {th}° बनाता है। बल आघूर्ण ज्ञात करें।","q6":"गैल्वेनोमीटर की कुंडली में {N} फेरे हैं, क्षेत्रफल {A} cm², त्रिज्य क्षेत्र {B} T; स्प्रिंग नियतांक {k} × 10⁻⁷ N·m/° है। 1 mA के लिए विक्षेप ज्ञात करें।",
  "name":"चल कुंडली गैल्वेनोमीटर → ऐमीटर और वोल्टमीटर",
  "fsub":"G = गैल्वेनोमीटर का प्रतिरोध (Ω) · Ig = पूर्ण स्केल विक्षेप की धारा · I = ऐमीटर की परास (A), S = समांतर में शंट · V = वोल्टमीटर की परास (V), R = श्रेणी में प्रतिरोध",
  "idea":"चल कुंडली गैल्वेनोमीटर की सुई बहुत छोटी धारा पर भी घूमती है: कुंडली पर चुंबक का बल कमानी से संतुलित होता है, इसलिए विक्षेप धारा के अनुक्रमानुपाती होता है। समांतर में छोटा शंट अधिकांश धारा ले जाता है और इसे ऐमीटर बनाता है; श्रेणी में बड़ा प्रतिरोध धारा सीमित करता है और इसे वोल्टमीटर बनाता है।",
  "p.mode":"ऐमीटर (A) या वोल्टमीटर (V) बनाएँ","p.G":"गैल्वेनोमीटर का प्रतिरोध G","p.Ig":"पूर्ण स्केल धारा Ig","p.X":"परास (A या V)",
  "ex.lab":"🧪 विद्यालय प्रयोगशाला का ऐमीटर","ex.multi":"🛠️ सुई वाला मल्टीमीटर","ex.dash":"🚗 कार के डैशबोर्ड का ऐमीटर","ex.convert":"🔧 गैल्वेनोमीटर को वोल्टमीटर में बदलना",
  "v.S":"शंट S (समांतर में)","v.R":"श्रेणी प्रतिरोध R","v.RA":"ऐमीटर का प्रतिरोध","v.RV":"वोल्टमीटर का प्रतिरोध","v.Ig":"पूर्ण स्केल पर कुंडली में","v.Is":"पूर्ण स्केल पर शंट में","v.Vg":"पूर्ण स्केल पर कुंडली के सिरों पर वोल्टता","v.rangeA":"ऐमीटर की परास","v.rangeV":"वोल्टमीटर की परास","v.none":"आवश्यक नहीं",
  "t1a":"{Ig} लेने वाली {G} Ω कुंडली से {X} A तक पढ़ने के लिए: S = Ig G ÷ (I − Ig) = {S}। शंट {Is} ले जाता है; कुंडली केवल {Ig}।",
  "t1an":"परास {X} A कुंडली की पूर्ण स्केल धारा {Ig} से अधिक नहीं है, इसलिए शंट की आवश्यकता नहीं: गैल्वेनोमीटर अकेले पढ़ लेगा।",
  "t1v":"{Ig} लेने वाली {G} Ω कुंडली से {X} V तक पढ़ने के लिए: श्रेणी में R = V ÷ Ig − G = {R}। अकेली कुंडली केवल {Vg} V तक पढ़ती।",
  "t1vn":"परास {X} V कुंडली की अपनी पूर्ण स्केल वोल्टता {Vg} V से अधिक नहीं है, इसलिए श्रेणी प्रतिरोध की आवश्यकता नहीं।",
  "t2a":"पूरे ऐमीटर का प्रतिरोध केवल {Rm} है, इसलिए श्रेणी में लगाने पर यह मापी जा रही धारा को लगभग नहीं बदलता। धारा का केवल {pc}% कुंडली से जाता है।",
  "t2v":"पूरे वोल्टमीटर का प्रतिरोध {Rm} है, इसलिए समांतर में लगाने पर यह परिपथ से बहुत कम धारा लेता है। कुंडली पर गिरावट परास का {pc}% है।",
  "t3.lab":"पूछिए: ऐमीटर श्रेणी में क्यों लगाया जाता है, और सेल के सिरों पर सीधे लगा दें तो क्या होगा?",
  "t3.multi":"पूछिए: एक ही सुई, कई परास: मल्टीमीटर के भीतर परास का स्विच असल में क्या बदलता है?",
  "t3.dash":"पूछिए: कार के ऐमीटर का शंट मोटी और छोटी धातु की पट्टी क्यों होना चाहिए?",
  "t3.convert":"पूछिए: अच्छे वोल्टमीटर का प्रतिरोध बहुत अधिक क्यों होना चाहिए?",
  "t4.lab":"प्रयोगशाला के ऐमीटर में लगभग पूरी धारा {S} के शंट से बहती है; सुई फिर भी कुंडली की छोटी धारा के अनुसार चलती है।",
  "t4.multi":"मल्टीमीटर हर वोल्टता परास के लिए अलग श्रेणी प्रतिरोध जोड़ता है; इस परास के लिए {R}।",
  "t4.dash":"कार की दसियों ऐम्पियर की आवेशन धारा केवल {S} के शंट से जाती है; सूचक बताता है कि बैटरी आवेशित हो रही है या नहीं।",
  "t4.convert":"श्रेणी में {R} लगाने पर वही गैल्वेनोमीटर अब {X} V तक पढ़ता है। जो जोड़ें उसके अनुसार वही सुई धारा या वोल्टता नाप सकती है।",
  "q1a":"बोर्ड पर: {G} Ω का गैल्वेनोमीटर {Ig} पर पूर्ण स्केल विक्षेप देता है। कितना शंट इसे {X} A तक पढ़ने वाला ऐमीटर बनाएगा?",
  "q1v":"बोर्ड पर: {G} Ω का गैल्वेनोमीटर {Ig} पर पूर्ण स्केल विक्षेप देता है। कितना श्रेणी प्रतिरोध इसे {X} V तक पढ़ने वाला वोल्टमीटर बनाएगा?",
  "q2":"{G} Ω का गैल्वेनोमीटर {Ig} mA पर पूर्ण स्केल विक्षेप देता है। {I} A परास का ऐमीटर बनाने के लिए शंट ज्ञात कीजिए।",
  "q3":"{G} Ω का गैल्वेनोमीटर {Ig} mA पर पूर्ण स्केल विक्षेप देता है। {V} V परास का वोल्टमीटर बनाने के लिए श्रेणी प्रतिरोध ज्ञात कीजिए।",
  "q4":"5 mA पूर्ण स्केल धारा वाले {G} Ω के गैल्वेनोमीटर पर {S} Ω का शंट लगा है। ऐमीटर की परास कितनी है?",
  "c.coil":"चुंबक के ध्रुवों के बीच कुंडली","c.read":"पाठ्यांक","c.shunt":"समांतर में छोटा शंट","c.series":"श्रेणी में बड़ा प्रतिरोध","c.RA":"ऐमीटर:","c.RV":"वोल्टमीटर:","c.lowR":"कम प्रतिरोध · श्रेणी में जोड़ें","c.highR":"अधिक प्रतिरोध · समांतर में जोड़ें"
 },
 te:{
   "sw.who_lab":"బడి ప్రయోగశాల మీటర్","sw.who_multi":"అనలాగ్ మల్టీమీటర్","sw.who_dash":"కారు డాష్‌బోర్డ్ మీటర్","sw.who_convert":"ఒక అదనపు మీటర్","sw.who_coil":"ఒక మీటర్","sw.mAn":" (mA: ఆంపియర్‌లో వెయ్యో వంతు)","sw.uAn":" (µA: ఆంపియర్‌లో పది లక్షల వంతు)","sw.g1A":"{who}: దీనిలో ఒక <b>గాల్వనోమీటర్</b> ఉంది: {G} Ω (ఓమ్‌లు: ప్రవాహాన్ని ఎంత నెమ్మదిస్తుంది) గల చిన్న తీగచుట్టపై ఒక ముల్లు. కేవలం {Ig}{note} కే ముల్లు స్కేలు చివరికి చేరుతుంది. ఇది {X} (ఆంపియర్లు: ప్రవాహం) వరకు చదవాలని మనం కోరుకుంటున్నాం.","sw.g1V":"{who}: దీనిలో ఒక <b>గాల్వనోమీటర్</b> ఉంది: {G} Ω (ఓమ్‌లు: ప్రవాహాన్ని ఎంత నెమ్మదిస్తుంది) గల చిన్న తీగచుట్టపై ఒక ముల్లు. కేవలం {Ig}{note} కే ముల్లు స్కేలు చివరికి చేరుతుంది. ఇది {X} (వోల్టులు: నెట్టే బలం) వరకు చదవాలని మనం కోరుకుంటున్నాం.","sw.shunt":"పెద్ద ప్రవాహాన్ని కొలవడానికి, దానిలో ఎక్కువ భాగాన్ని పక్క దారి అయిన <b>షంట్</b> ద్వారా తీగచుట్ట <b>చుట్టూ</b> వెళ్లనివ్వు, ఇరుకు సందు పక్కన వెడల్పాటి రోడ్డులా.","sw.noShunt":"{X} అనేది తీగచుట్ట సొంత {Ig} కంటే ఎక్కువ కాదు, కాబట్టి షంట్ అవసరం లేదు: మీటరే దాన్ని చదవగలదు.","sw.shCalc":"షంట్ మోయాల్సింది {X0} − {IgA} {q} {Is} A. షంట్ = {IgA} × {G} ÷ {Is} {q2} <b>{Sh}</b>, చాలా చిన్న నిరోధం.","sw.amm":"ప్రవాహంలో కేవలం {pct}% మాత్రమే తీగచుట్ట గుండా వెళ్తుంది. మొత్తం అమ్మీటర్ కేవలం {Rm}, కాబట్టి అది వలయాన్ని దాదాపు కదిలించదు: దాన్ని <b>వరుసలో</b> (శ్రేణిలో) కలుపు.","sw.volt":"పెద్ద నెట్టే బలాన్ని కొలవడానికి, తీగచుట్టతో <b>వరుసలో</b> పెద్ద నిరోధకాన్ని కలుపు, అప్పుడు చాలా చిన్న ప్రవాహమే పారుతుంది.","sw.noR":"తీగచుట్ట ఒక్కటే ఇప్పటికే {IgA} × {G} {q} {Vg} V వరకు చదువుతుంది, అది {X} ని కవర్ చేస్తుంది: అదనపు నిరోధకం అవసరం లేదు.","sw.MOn":" (MΩ: పది లక్షల ఓమ్‌లు)","sw.kOn":" (kΩ: వెయ్యి ఓమ్‌లు)","sw.rCalc":"ఒంటరిగా తీగచుట్ట చదివేది కేవలం {IgA} × {G} {q} {Vg} V. అదనపు నిరోధకం = {X0} ÷ {IgA} − {G} {q2} <b>{R}</b>{note}.","sw.vm":"మొత్తం వోల్ట్‌మీటర్ {Rm}, కాబట్టి ఒక భాగానికి <b>అడ్డంగా</b> (సమాంతరంగా) కలిపితే అది దాదాపు ప్రవాహం తీసుకోదు.","sw.tq":"లోపల ఒక అయస్కాంతం తీగచుట్టను తిప్పుతుంది: టార్క్ = చుట్లు × ప్రవాహం × వైశాల్యం (m²) × క్షేత్రం (టెస్లాలు) = 100 × {IgA} × 0.0002 × 0.2 {q} N·m లో {t} పది-లక్షల వంతులు. ఒక స్ప్రింగ్ దాన్ని సమతుల్యం చేస్తుంది, కాబట్టి ముల్లు కోణం ప్రవాహాన్ని చూపిస్తుంది.","sw.safeV":"50 V పైన విద్యుత్ ప్రాణం తీయగలదు: అధిక వోల్టేజి పని లైసెన్స్ ఉన్న ఎలక్ట్రీషియన్‌కు మాత్రమే.","sw.safeA":"ఇంత పెద్ద ప్రవాహాలు తీగలను త్వరగా వేడి చేస్తాయి: శిక్షణ పొందిన ఎలక్ట్రీషియన్ లేదా మెకానిక్ మాత్రమే అలాంటి మీటర్లను కలుపుతారు.","sw.tryA":"ప్రయత్నించు: పరిధి పెంచి, నారింజ రంగు షంట్ విలువ ఇంకా చిన్నదవ్వడం చూడు.","sw.tryV":"ప్రయత్నించు: పరిధి పెంచి, నారింజ రంగు నిరోధక విలువ పెరగడం చూడు.",
  "ex.coil":"🔍 మీటర్ లోపల: తీగచుట్టపై టార్క్","v.tau":"పూర్తి స్కేల్ వద్ద తీగచుట్టపై టార్క్","c.radial":"వ్యాసార్ధ క్షేత్రం: తీగచుట్ట తలం ఎప్పుడూ B వెంట","t3.coil":"అడగండి: ధ్రువ ముక్కలు ఎందుకు వంపుగా ఉంటాయి, తీగచుట్ట లోపల ఇనుప స్థూపం ఎందుకు? (అవి క్షేత్రాన్ని వ్యాసార్ధంగా చేస్తాయి, కాబట్టి ప్రతి కోణంలో τ = N·I·A·B, స్కేల్ సమానంగా ఉంటుంది.)","t4.coil":"తీగచుట్ట రెండు పొడవాటి భుజాల్లో ప్రవాహం వ్యతిరేక దిశల్లో ఉంటుంది, కాబట్టి వాటిపై బలాలు సమానం, వ్యతిరేకం: నికర బలం సున్నా, కానీ తిప్పే బలయుగ్మం. స్ప్రింగ్ మెలిక kφ దానిని సమతుల్యం చేస్తుంది, కాబట్టి φ = (N·A·B ÷ k) × I.","t5":"మీటర్ లోపల: 100 చుట్లు, 2 cm² వైశాల్యం గల తీగచుట్ట 0.2 T వ్యాసార్ధ క్షేత్రంలో పూర్తి స్కేల్ ({Ig}) వద్ద τ = N·I·A·B = {tau} × 10⁻⁶ N·m టార్క్ పొందుతుంది. ఏకరీతి క్షేత్రంలో అది τ = N·I·A·B sin θ.","q1c":"బోర్డుపై: మీటర్ తీగచుట్టకు 100 చుట్లు, వైశాల్యం 2 cm², వ్యాసార్ధ క్షేత్రం 0.2 T. పూర్తి స్కేల్ ప్రవాహం {Ig} వద్ద దానిపై టార్క్ కనుగొనండి.","q5":"{N} చుట్ల {a} cm × {b} cm దీర్ఘచతురస్ర తీగచుట్టలో {I} A ప్రవాహం, అది {B} T ఏకరీతి క్షేత్రంలో ఉంది. దాని లంబం క్షేత్రంతో {th}° చేస్తుంది. టార్క్ కనుగొనండి.","q6":"గాల్వనోమీటర్ తీగచుట్టకు {N} చుట్లు, వైశాల్యం {A} cm², వ్యాసార్ధ క్షేత్రం {B} T; స్ప్రింగ్ స్థిరాంకం {k} × 10⁻⁷ N·m/°. 1 mA కు విక్షేపం కనుగొనండి.",
  "name":"చలించే తీగచుట్ట గాల్వనోమీటర్ → అమ్మీటర్ & వోల్ట్‌మీటర్",
  "fsub":"G = గాల్వనోమీటర్ నిరోధం (Ω) · Ig = పూర్తి స్కేల్ అపవర్తన ప్రవాహం · I = అమ్మీటర్ పరిధి (A), S = సమాంతరంగా షంట్ · V = వోల్ట్‌మీటర్ పరిధి (V), R = శ్రేణిలో నిరోధం",
  "idea":"చలించే తీగచుట్ట గాల్వనోమీటర్ సూది చాలా చిన్న ప్రవాహానికే తిరుగుతుంది: తీగచుట్టపై అయస్కాంత బలాన్ని స్ప్రింగ్ సమతుల్యం చేస్తుంది, కాబట్టి అపవర్తనం ప్రవాహానికి అనులోమానుపాతం. సమాంతరంగా చిన్న షంట్ ఎక్కువ ప్రవాహాన్ని తీసుకెళ్ళి దీన్ని అమ్మీటర్‌గా మారుస్తుంది; శ్రేణిలో పెద్ద నిరోధం ప్రవాహాన్ని పరిమితం చేసి వోల్ట్‌మీటర్‌గా మారుస్తుంది.",
  "p.mode":"అమ్మీటర్ (A) లేదా వోల్ట్‌మీటర్ (V) చేయండి","p.G":"గాల్వనోమీటర్ నిరోధం G","p.Ig":"పూర్తి స్కేల్ ప్రవాహం Ig","p.X":"పరిధి (A లేదా V)",
  "ex.lab":"🧪 పాఠశాల ప్రయోగశాల అమ్మీటర్","ex.multi":"🛠️ సూది మల్టీమీటర్","ex.dash":"🚗 కారు డాష్‌బోర్డ్ అమ్మీటర్","ex.convert":"🔧 గాల్వనోమీటర్‌ను వోల్ట్‌మీటర్‌గా మార్చడం",
  "v.S":"షంట్ S (సమాంతరంగా)","v.R":"శ్రేణి నిరోధం R","v.RA":"అమ్మీటర్ నిరోధం","v.RV":"వోల్ట్‌మీటర్ నిరోధం","v.Ig":"పూర్తి స్కేల్‌లో తీగచుట్ట ద్వారా","v.Is":"పూర్తి స్కేల్‌లో షంట్ ద్వారా","v.Vg":"పూర్తి స్కేల్‌లో తీగచుట్టపై వోల్టేజి","v.rangeA":"అమ్మీటర్ పరిధి","v.rangeV":"వోల్ట్‌మీటర్ పరిధి","v.none":"అవసరం లేదు",
  "t1a":"{Ig} తీసుకునే {G} Ω తీగచుట్టతో {X} A వరకు చదవడానికి: S = Ig G ÷ (I − Ig) = {S}. షంట్ {Is} తీసుకెళ్తుంది; తీగచుట్ట {Ig} మాత్రమే.",
  "t1an":"పరిధి {X} A తీగచుట్ట పూర్తి స్కేల్ ప్రవాహం {Ig} కంటే ఎక్కువ కాదు, కాబట్టి షంట్ అవసరం లేదు: గాల్వనోమీటర్ ఒక్కటే చదువుతుంది.",
  "t1v":"{Ig} తీసుకునే {G} Ω తీగచుట్టతో {X} V వరకు చదవడానికి: శ్రేణిలో R = V ÷ Ig − G = {R}. తీగచుట్ట ఒక్కటే {Vg} V వరకే చదువుతుంది.",
  "t1vn":"పరిధి {X} V తీగచుట్ట స్వంత పూర్తి స్కేల్ వోల్టేజి {Vg} V కంటే ఎక్కువ కాదు, కాబట్టి శ్రేణి నిరోధం అవసరం లేదు.",
  "t2a":"మొత్తం అమ్మీటర్ నిరోధం {Rm} మాత్రమే, కాబట్టి శ్రేణిలో పెట్టినా కొలిచే ప్రవాహం దాదాపు మారదు. ప్రవాహంలో {pc}% మాత్రమే తీగచుట్ట ద్వారా వెళ్తుంది.",
  "t2v":"మొత్తం వోల్ట్‌మీటర్ నిరోధం {Rm}, కాబట్టి సమాంతరంగా కలిపితే వలయం నుండి చాలా తక్కువ ప్రవాహం తీసుకుంటుంది. తీగచుట్టపై పతనం పరిధిలో {pc}%.",
  "t3.lab":"అడగండి: అమ్మీటర్‌ను శ్రేణిలో ఎందుకు కలుపుతారు, ఘటం రెండు కొనలకు నేరుగా కలిపితే ఏమవుతుంది?",
  "t3.multi":"అడగండి: ఒకే సూది, చాలా పరిధులు: మల్టీమీటర్ లోపల పరిధి స్విచ్ నిజంగా ఏమి మారుస్తుంది?",
  "t3.dash":"అడగండి: కారు అమ్మీటర్ షంట్ మందమైన, పొట్టి లోహపు పట్టీ ఎందుకు కావాలి?",
  "t3.convert":"అడగండి: మంచి వోల్ట్‌మీటర్‌కు చాలా ఎక్కువ నిరోధం ఎందుకు ఉండాలి?",
  "t4.lab":"ప్రయోగశాల అమ్మీటర్‌లో దాదాపు మొత్తం ప్రవాహం {S} షంట్ ద్వారా వెళ్తుంది; సూది మాత్రం తీగచుట్ట చిన్న ప్రవాహాన్నే అనుసరిస్తుంది.",
  "t4.multi":"మల్టీమీటర్ ప్రతి వోల్టేజి పరిధికి వేరే శ్రేణి నిరోధాన్ని కలుపుతుంది; ఈ పరిధికి {R}.",
  "t4.dash":"కారు పదుల ఆంపియర్ల ఆవేశన ప్రవాహం {S} షంట్ ద్వారా మాత్రమే వెళ్తుంది; బ్యాటరీ ఆవేశితమవుతోందో లేదో సూచిక చూపిస్తుంది.",
  "t4.convert":"శ్రేణిలో {R} కలిపితే అదే గాల్వనోమీటర్ ఇప్పుడు {X} V వరకు చదువుతుంది. ఏమి కలుపుతామో దాన్ని బట్టి అదే సూది ప్రవాహాన్ని లేదా వోల్టేజిని కొలుస్తుంది.",
  "q1a":"బోర్డుపై: {G} Ω గాల్వనోమీటర్ {Ig} వద్ద పూర్తి స్కేల్ అపవర్తనం ఇస్తుంది. దాన్ని {X} A వరకు చదివే అమ్మీటర్‌గా చేయడానికి ఎంత షంట్ కావాలి?",
  "q1v":"బోర్డుపై: {G} Ω గాల్వనోమీటర్ {Ig} వద్ద పూర్తి స్కేల్ అపవర్తనం ఇస్తుంది. దాన్ని {X} V వరకు చదివే వోల్ట్‌మీటర్‌గా చేయడానికి ఎంత శ్రేణి నిరోధం కావాలి?",
  "q2":"{G} Ω గాల్వనోమీటర్ {Ig} mA వద్ద పూర్తి స్కేల్ అపవర్తనం ఇస్తుంది. {I} A పరిధి అమ్మీటర్‌కు షంట్ కనుగొనండి.",
  "q3":"{G} Ω గాల్వనోమీటర్ {Ig} mA వద్ద పూర్తి స్కేల్ అపవర్తనం ఇస్తుంది. {V} V పరిధి వోల్ట్‌మీటర్‌కు శ్రేణి నిరోధం కనుగొనండి.",
  "q4":"5 mA పూర్తి స్కేల్ ప్రవాహం గల {G} Ω గాల్వనోమీటర్‌కు {S} Ω షంట్ ఉంది. అమ్మీటర్ పరిధి ఎంత?",
  "c.coil":"అయస్కాంత ధ్రువాల మధ్య తీగచుట్ట","c.read":"రీడింగ్","c.shunt":"సమాంతరంగా చిన్న షంట్","c.series":"శ్రేణిలో పెద్ద నిరోధం","c.RA":"అమ్మీటర్:","c.RV":"వోల్ట్‌మీటర్:","c.lowR":"తక్కువ నిరోధం · శ్రేణిలో కలపండి","c.highR":"ఎక్కువ నిరోధం · సమాంతరంగా కలపండి"
 },
 ta:{
   "sw.who_lab":"பள்ளி ஆய்வக மீட்டர்","sw.who_multi":"ஒப்புமை பல்மீட்டர்","sw.who_dash":"காரின் முகப்புப் பலகை மீட்டர்","sw.who_convert":"ஒரு உதிரி மீட்டர்","sw.who_coil":"ஒரு மீட்டர்","sw.mAn":" (mA: ஆம்பியரில் ஆயிரத்தில் ஒரு பங்கு)","sw.uAn":" (µA: ஆம்பியரில் பத்து லட்சத்தில் ஒரு பங்கு)","sw.g1A":"{who}: இதில் ஒரு <b>கால்வனாமீட்டர்</b> உள்ளது: {G} Ω (ஓம்: ஓட்டத்தை எவ்வளவு மெதுவாக்கும்) உள்ள சிறிய சுருள் மீது ஒரு முள். வெறும் {Ig}{note} இலேயே முள் அளவுகோலின் முடிவை அடைகிறது. இது {X} (ஆம்பியர்: மின்னோட்டம்) வரை அளக்க வேண்டும்.","sw.g1V":"{who}: இதில் ஒரு <b>கால்வனாமீட்டர்</b> உள்ளது: {G} Ω (ஓம்: ஓட்டத்தை எவ்வளவு மெதுவாக்கும்) உள்ள சிறிய சுருள் மீது ஒரு முள். வெறும் {Ig}{note} இலேயே முள் அளவுகோலின் முடிவை அடைகிறது. இது {X} (வோல்ட்: தள்ளும் வலு) வரை அளக்க வேண்டும்.","sw.shunt":"பெரிய மின்னோட்டத்தை அளக்க, அதன் பெரும்பகுதியைப் பக்க வழியான <b>இணைத்தடை</b> வழியே சுருளைச் <b>சுற்றிச்</b> செல்ல விடு, குறுகிய சந்தின் அருகே அகலமான சாலை போல.","sw.noShunt":"{X} என்பது சுருளின் சொந்த {Ig}-ஐவிட அதிகமில்லை, எனவே இணைத்தடை தேவையில்லை: மீட்டரே அதை அளக்கும்.","sw.shCalc":"இணைத்தடை சுமக்க வேண்டியது {X0} − {IgA} {q} {Is} A. இணைத்தடை = {IgA} × {G} ÷ {Is} {q2} <b>{Sh}</b>, மிகச் சிறிய மின்தடை.","sw.amm":"மின்னோட்டத்தில் வெறும் {pct}% மட்டுமே சுருள் வழியே செல்கிறது. முழு அம்மீட்டரும் வெறும் {Rm}, எனவே அது சுற்றைக் கிட்டத்தட்டத் தொந்தரவு செய்யாது: அதை <b>வரிசையில்</b> (தொடராக) இணை.","sw.volt":"பெரிய தள்ளும் வலுவை அளக்க, சுருளுடன் <b>வரிசையில்</b> பெரிய மின்தடையியைச் சேர், அப்போது மிகச் சிறிய மின்னோட்டமே பாயும்.","sw.noR":"சுருள் மட்டுமே ஏற்கெனவே {IgA} × {G} {q} {Vg} V வரை அளக்கிறது, அது {X}-ஐ உள்ளடக்குகிறது: கூடுதல் மின்தடையி தேவையில்லை.","sw.MOn":" (MΩ: பத்து லட்சம் ஓம்)","sw.kOn":" (kΩ: ஆயிரம் ஓம்)","sw.rCalc":"தனியாகச் சுருள் அளப்பது வெறும் {IgA} × {G} {q} {Vg} V. கூடுதல் மின்தடையி = {X0} ÷ {IgA} − {G} {q2} <b>{R}</b>{note}.","sw.vm":"முழு வோல்ட்மீட்டரும் {Rm}, எனவே ஒரு பகுதியின் <b>குறுக்கே</b> (பக்க இணைப்பில்) இணைத்தால் அது கிட்டத்தட்ட மின்னோட்டம் எடுக்காது.","sw.tq":"உள்ளே ஒரு காந்தம் சுருளைத் திருப்புகிறது: திருப்பு விசை = சுற்றுகள் × மின்னோட்டம் × பரப்பு (m²) × புலம் (டெஸ்லா) = 100 × {IgA} × 0.0002 × 0.2 {q} N·m-இல் {t} பத்து-லட்சப் பங்குகள். ஒரு சுருள்வில் அதைச் சமன் செய்கிறது, எனவே முள்ளின் கோணம் மின்னோட்டத்தைக் காட்டுகிறது.","sw.safeV":"50 V-க்கு மேல் மின்சாரம் உயிரைப் பறிக்கலாம்: உயர் மின்னழுத்த வேலை உரிமம் பெற்ற மின்பணியாளருக்கு மட்டுமே.","sw.safeA":"இவ்வளவு பெரிய மின்னோட்டங்கள் கம்பிகளை விரைவில் சூடாக்கும்: பயிற்சி பெற்ற மின்பணியாளர் அல்லது மெக்கானிக் மட்டுமே இத்தகைய மீட்டர்களை இணைப்பார்.","sw.tryA":"முயன்று பார்: வீச்சை உயர்த்தி, ஆரஞ்சு இணைத்தடை மதிப்பு இன்னும் சிறியதாவதைப் பார்.","sw.tryV":"முயன்று பார்: வீச்சை உயர்த்தி, ஆரஞ்சு மின்தடையி மதிப்பு வளர்வதைப் பார்.",
  "ex.coil":"🔍 மீட்டரின் உள்ளே: சுருள் மீது திருப்பு விசை","v.tau":"முழு அளவீட்டில் சுருள் மீது திருப்பு விசை","c.radial":"ஆரப் புலம்: சுருளின் தளம் எப்போதும் B வழியே","t3.coil":"கேளுங்கள்: முனைத் துண்டுகள் ஏன் வளைந்துள்ளன, சுருளுக்குள் ஏன் இரும்பு உருளை? (அவை புலத்தை ஆரப் புலமாக்குகின்றன; எனவே எல்லாக் கோணத்திலும் τ = N·I·A·B, அளவுகோல் சீரானது.)","t4.coil":"சுருளின் இரு நீண்ட பக்கங்களிலும் மின்னோட்டம் எதிர்த் திசைகளில் பாய்கிறது; எனவே அவற்றின் மீதான விசைகள் சமமானவை, எதிரானவை: நிகர விசை இல்லை, ஆனால் திருப்பும் இரட்டை. சுருள்வில்லின் முறுக்கம் kφ அதைச் சமன் செய்கிறது; எனவே φ = (N·A·B ÷ k) × I.","t5":"மீட்டரின் உள்ளே: 100 சுற்றுகள், 2 cm² பரப்புள்ள சுருள் 0.2 T ஆரப் புலத்தில் முழு அளவீட்டில் ({Ig}) τ = N·I·A·B = {tau} × 10⁻⁶ N·m திருப்பு விசை பெறுகிறது. சீரான புலத்தில் அது τ = N·I·A·B sin θ.","q1c":"பலகையில்: மீட்டர் சுருளுக்கு 100 சுற்றுகள், பரப்பு 2 cm², ஆரப் புலம் 0.2 T. முழு அளவீட்டு மின்னோட்டம் {Ig} இல் அதன் மீதான திருப்பு விசையைக் காண்க.","q5":"{N} சுற்றுகள் உள்ள {a} cm × {b} cm செவ்வகச் சுருளில் {I} A பாய்கிறது; அது {B} T சீரான புலத்தில் உள்ளது. அதன் செங்குத்து புலத்துடன் {th}° உருவாக்குகிறது. திருப்பு விசையைக் காண்க.","q6":"கால்வனாமீட்டர் சுருளுக்கு {N} சுற்றுகள், பரப்பு {A} cm², ஆரப் புலம் {B} T; சுருள்வில் மாறிலி {k} × 10⁻⁷ N·m/°. 1 mA க்கான விலக்கத்தைக் காண்க.",
  "name":"இயங்குசுருள் கால்வனாமீட்டர் → அம்மீட்டர் & வோல்ட்மீட்டர்",
  "fsub":"G = கால்வனாமீட்டரின் மின்தடை (Ω) · Ig = முழு அளவு விலக்கத்துக்கான மின்னோட்டம் · I = அம்மீட்டரின் வீச்சு (A), S = பக்க இணைப்பில் இணைத்தடை · V = வோல்ட்மீட்டரின் வீச்சு (V), R = தொடர் இணைப்பில் மின்தடை",
  "idea":"இயங்குசுருள் கால்வனாமீட்டரின் முள் மிகச் சிறிய மின்னோட்டத்துக்கே திரும்புகிறது: சுருளின் மீதான காந்த விசையைச் சுருள்வில் சமன் செய்கிறது, எனவே விலக்கம் மின்னோட்டத்துக்கு நேர்விகிதம். பக்க இணைப்பில் சிறிய இணைத்தடை பெரும்பாலான மின்னோட்டத்தைக் கொண்டு சென்று அதை அம்மீட்டராக்குகிறது; தொடர் இணைப்பில் பெரிய மின்தடை மின்னோட்டத்தைக் கட்டுப்படுத்தி அதை வோல்ட்மீட்டராக்குகிறது.",
  "p.mode":"அம்மீட்டர் (A) அல்லது வோல்ட்மீட்டர் (V) ஆக்கு","p.G":"கால்வனாமீட்டரின் மின்தடை G","p.Ig":"முழு அளவு மின்னோட்டம் Ig","p.X":"வீச்சு (A அல்லது V)",
  "ex.lab":"🧪 பள்ளி ஆய்வக அம்மீட்டர்","ex.multi":"🛠️ முள் மல்டிமீட்டர்","ex.dash":"🚗 கார் டாஷ்போர்டு அம்மீட்டர்","ex.convert":"🔧 கால்வனாமீட்டரை வோல்ட்மீட்டராக மாற்றுதல்",
  "v.S":"இணைத்தடை S (பக்க இணைப்பில்)","v.R":"தொடர் மின்தடை R","v.RA":"அம்மீட்டரின் மின்தடை","v.RV":"வோல்ட்மீட்டரின் மின்தடை","v.Ig":"முழு அளவில் சுருள் வழியே","v.Is":"முழு அளவில் இணைத்தடை வழியே","v.Vg":"முழு அளவில் சுருளின் மின்னழுத்தம்","v.rangeA":"அம்மீட்டரின் வீச்சு","v.rangeV":"வோல்ட்மீட்டரின் வீச்சு","v.none":"தேவையில்லை",
  "t1a":"{Ig} எடுக்கும் {G} Ω சுருளால் {X} A வரை அளக்க: S = Ig G ÷ (I − Ig) = {S}. இணைத்தடை {Is} கொண்டு செல்கிறது; சுருள் {Ig} மட்டுமே.",
  "t1an":"வீச்சு {X} A சுருளின் முழு அளவு மின்னோட்டம் {Ig} ஐ விட அதிகம் அல்ல, எனவே இணைத்தடை தேவையில்லை: கால்வனாமீட்டரே அளக்கும்.",
  "t1v":"{Ig} எடுக்கும் {G} Ω சுருளால் {X} V வரை அளக்க: தொடரில் R = V ÷ Ig − G = {R}. சுருள் மட்டும் {Vg} V வரையே அளக்கும்.",
  "t1vn":"வீச்சு {X} V சுருளின் சொந்த முழு அளவு மின்னழுத்தம் {Vg} V ஐ விட அதிகம் அல்ல, எனவே தொடர் மின்தடை தேவையில்லை.",
  "t2a":"முழு அம்மீட்டரின் மின்தடை {Rm} மட்டுமே, எனவே தொடரில் இணைத்தாலும் அளக்கும் மின்னோட்டம் ஏறக்குறைய மாறாது. மின்னோட்டத்தின் {pc}% மட்டுமே சுருள் வழியே செல்கிறது.",
  "t2v":"முழு வோல்ட்மீட்டரின் மின்தடை {Rm}, எனவே பக்க இணைப்பில் இணைத்தால் சுற்றிலிருந்து மிகக் குறைவான மின்னோட்டமே எடுக்கிறது. சுருளின் இறக்கம் வீச்சின் {pc}%.",
  "t3.lab":"கேளுங்கள்: அம்மீட்டரை ஏன் தொடரில் இணைக்கிறோம், மின்கலத்தின் முனைகளுக்கு நேரடியாக இணைத்தால் என்ன ஆகும்?",
  "t3.multi":"கேளுங்கள்: ஒரே முள், பல வீச்சுகள்: மல்டிமீட்டரின் உள்ளே வீச்சு மாற்றி உண்மையில் எதை மாற்றுகிறது?",
  "t3.dash":"கேளுங்கள்: கார் அம்மீட்டரின் இணைத்தடை ஏன் தடிமனான, குட்டையான உலோகப் பட்டையாக இருக்க வேண்டும்?",
  "t3.convert":"கேளுங்கள்: நல்ல வோல்ட்மீட்டருக்கு ஏன் மிக அதிக மின்தடை வேண்டும்?",
  "t4.lab":"ஆய்வக அம்மீட்டரில் ஏறக்குறைய முழு மின்னோட்டமும் {S} இணைத்தடை வழியே செல்கிறது; முள் சுருளின் சிறு மின்னோட்டத்தையே பின்பற்றுகிறது.",
  "t4.multi":"மல்டிமீட்டர் ஒவ்வொரு மின்னழுத்த வீச்சுக்கும் வேறு தொடர் மின்தடையை இணைக்கிறது; இந்த வீச்சுக்கு {R}.",
  "t4.dash":"காரின் பல பத்து ஆம்பியர் மின்னேற்ற மின்னோட்டம் {S} இணைத்தடை வழியே மட்டுமே செல்கிறது; மின்கலம் மின்னேறுகிறதா என்று காட்டி காட்டுகிறது.",
  "t4.convert":"தொடரில் {R} இணைத்தால் அதே கால்வனாமீட்டர் இப்போது {X} V வரை அளக்கிறது. எதைச் சேர்க்கிறோமோ அதைப் பொறுத்து அதே முள் மின்னோட்டத்தையோ மின்னழுத்தத்தையோ அளக்கும்.",
  "q1a":"பலகையில்: {G} Ω கால்வனாமீட்டர் {Ig} இல் முழு அளவு விலக்கம் தருகிறது. அதை {X} A வரை அளக்கும் அம்மீட்டராக்க எவ்வளவு இணைத்தடை வேண்டும்?",
  "q1v":"பலகையில்: {G} Ω கால்வனாமீட்டர் {Ig} இல் முழு அளவு விலக்கம் தருகிறது. அதை {X} V வரை அளக்கும் வோல்ட்மீட்டராக்க எவ்வளவு தொடர் மின்தடை வேண்டும்?",
  "q2":"{G} Ω கால்வனாமீட்டர் {Ig} mA இல் முழு அளவு விலக்கம் தருகிறது. {I} A வீச்சு அம்மீட்டருக்கான இணைத்தடையைக் காண்க.",
  "q3":"{G} Ω கால்வனாமீட்டர் {Ig} mA இல் முழு அளவு விலக்கம் தருகிறது. {V} V வீச்சு வோல்ட்மீட்டருக்கான தொடர் மின்தடையைக் காண்க.",
  "q4":"5 mA முழு அளவு மின்னோட்டம் கொண்ட {G} Ω கால்வனாமீட்டருக்கு {S} Ω இணைத்தடை உள்ளது. அம்மீட்டரின் வீச்சு எவ்வளவு?",
  "c.coil":"காந்த முனைகளுக்கு இடையே சுருள்","c.read":"அளவீடு","c.shunt":"பக்க இணைப்பில் சிறிய இணைத்தடை","c.series":"தொடரில் பெரிய மின்தடை","c.RA":"அம்மீட்டர்:","c.RV":"வோல்ட்மீட்டர்:","c.lowR":"குறைந்த மின்தடை · தொடரில் இணை","c.highR":"அதிக மின்தடை · பக்க இணைப்பில் இணை"
 },
 kn:{
   "sw.who_lab":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಮೀಟರ್","sw.who_multi":"ಅನಲಾಗ್ ಮಲ್ಟಿಮೀಟರ್","sw.who_dash":"ಕಾರಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮೀಟರ್","sw.who_convert":"ಒಂದು ಹೆಚ್ಚುವರಿ ಮೀಟರ್","sw.who_coil":"ಒಂದು ಮೀಟರ್","sw.mAn":" (mA: ಆಂಪಿಯರ್‌ನ ಸಾವಿರದ ಒಂದು ಭಾಗ)","sw.uAn":" (µA: ಆಂಪಿಯರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ)","sw.g1A":"{who}: ಇದರಲ್ಲಿ ಒಂದು <b>ಗ್ಯಾಲ್ವನೋಮೀಟರ್</b> ಇದೆ: {G} Ω (ಓಮ್: ಹರಿವನ್ನು ಎಷ್ಟು ನಿಧಾನಿಸುತ್ತದೆ) ಇರುವ ಸಣ್ಣ ಸುರುಳಿಯ ಮೇಲೆ ಒಂದು ಮುಳ್ಳು. ಕೇವಲ {Ig}{note} ನಲ್ಲೇ ಮುಳ್ಳು ಮಾಪಕದ ಕೊನೆಯನ್ನು ತಲುಪುತ್ತದೆ. ಇದು {X} (ಆಂಪಿಯರ್: ಪ್ರವಾಹ) ವರೆಗೆ ಓದಬೇಕು ಎಂದು ನಾವು ಬಯಸುತ್ತೇವೆ.","sw.g1V":"{who}: ಇದರಲ್ಲಿ ಒಂದು <b>ಗ್ಯಾಲ್ವನೋಮೀಟರ್</b> ಇದೆ: {G} Ω (ಓಮ್: ಹರಿವನ್ನು ಎಷ್ಟು ನಿಧಾನಿಸುತ್ತದೆ) ಇರುವ ಸಣ್ಣ ಸುರುಳಿಯ ಮೇಲೆ ಒಂದು ಮುಳ್ಳು. ಕೇವಲ {Ig}{note} ನಲ್ಲೇ ಮುಳ್ಳು ಮಾಪಕದ ಕೊನೆಯನ್ನು ತಲುಪುತ್ತದೆ. ಇದು {X} (ವೋಲ್ಟ್: ತಳ್ಳುವ ಬಲ) ವರೆಗೆ ಓದಬೇಕು ಎಂದು ನಾವು ಬಯಸುತ್ತೇವೆ.","sw.shunt":"ದೊಡ್ಡ ಪ್ರವಾಹ ಅಳೆಯಲು, ಅದರ ಹೆಚ್ಚಿನ ಭಾಗವನ್ನು ಪಕ್ಕದ ದಾರಿಯಾದ <b>ಷಂಟ್</b> ಮೂಲಕ ಸುರುಳಿಯ <b>ಸುತ್ತ</b> ಹೋಗಲು ಬಿಡು, ಕಿರಿದಾದ ಓಣಿಯ ಪಕ್ಕದ ಅಗಲವಾದ ರಸ್ತೆಯಂತೆ.","sw.noShunt":"{X} ಎಂಬುದು ಸುರುಳಿಯ ಸ್ವಂತ {Ig} ಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ ಷಂಟ್ ಬೇಡ: ಮೀಟರ್ ಒಂದೇ ಅದನ್ನು ಓದಬಲ್ಲದು.","sw.shCalc":"ಷಂಟ್ ಸಾಗಿಸಬೇಕಾದದ್ದು {X0} − {IgA} {q} {Is} A. ಷಂಟ್ = {IgA} × {G} ÷ {Is} {q2} <b>{Sh}</b>, ತುಂಬಾ ಸಣ್ಣ ರೋಧ.","sw.amm":"ಪ್ರವಾಹದ ಕೇವಲ {pct}% ಮಾತ್ರ ಸುರುಳಿಯ ಮೂಲಕ ಹೋಗುತ್ತದೆ. ಇಡೀ ಅಮ್ಮೀಟರ್ ಕೇವಲ {Rm}, ಆದ್ದರಿಂದ ಅದು ಮಂಡಲವನ್ನು ಬಹುತೇಕ ಕದಡುವುದಿಲ್ಲ: ಅದನ್ನು <b>ಸಾಲಿನಲ್ಲಿ</b> (ಸರಣಿಯಲ್ಲಿ) ಜೋಡಿಸು.","sw.volt":"ದೊಡ್ಡ ತಳ್ಳುವ ಬಲ ಅಳೆಯಲು, ಸುರುಳಿಯೊಂದಿಗೆ <b>ಸಾಲಿನಲ್ಲಿ</b> ದೊಡ್ಡ ರೋಧಕ ಸೇರಿಸು, ಆಗ ತುಂಬಾ ಸಣ್ಣ ಪ್ರವಾಹ ಮಾತ್ರ ಹರಿಯುತ್ತದೆ.","sw.noR":"ಸುರುಳಿ ಒಂದೇ ಈಗಾಗಲೇ {IgA} × {G} {q} {Vg} V ವರೆಗೆ ಓದುತ್ತದೆ, ಅದು {X} ಅನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ: ಹೆಚ್ಚುವರಿ ರೋಧಕ ಬೇಡ.","sw.MOn":" (MΩ: ಹತ್ತು ಲಕ್ಷ ಓಮ್)","sw.kOn":" (kΩ: ಸಾವಿರ ಓಮ್)","sw.rCalc":"ಒಂಟಿಯಾಗಿ ಸುರುಳಿ ಓದುವುದು ಕೇವಲ {IgA} × {G} {q} {Vg} V. ಹೆಚ್ಚುವರಿ ರೋಧಕ = {X0} ÷ {IgA} − {G} {q2} <b>{R}</b>{note}.","sw.vm":"ಇಡೀ ವೋಲ್ಟ್‌ಮೀಟರ್ {Rm}, ಆದ್ದರಿಂದ ಒಂದು ಭಾಗದ <b>ಅಡ್ಡಲಾಗಿ</b> (ಸಮಾಂತರದಲ್ಲಿ) ಜೋಡಿಸಿದರೆ ಅದು ಬಹುತೇಕ ಪ್ರವಾಹ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.","sw.tq":"ಒಳಗೆ ಒಂದು ಕಾಂತ ಸುರುಳಿಯನ್ನು ತಿರುಗಿಸುತ್ತದೆ: ಟಾರ್ಕ್ = ಸುತ್ತುಗಳು × ಪ್ರವಾಹ × ವಿಸ್ತೀರ್ಣ (m²) × ಕ್ಷೇತ್ರ (ಟೆಸ್ಲಾ) = 100 × {IgA} × 0.0002 × 0.2 {q} N·m ನ {t} ಹತ್ತು-ಲಕ್ಷದ ಭಾಗಗಳು. ಒಂದು ಸ್ಪ್ರಿಂಗ್ ಅದನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಮುಳ್ಳಿನ ಕೋನ ಪ್ರವಾಹವನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.safeV":"50 V ಗಿಂತ ಹೆಚ್ಚಿನಲ್ಲಿ ವಿದ್ಯುತ್ ಜೀವ ತೆಗೆಯಬಹುದು: ಹೆಚ್ಚಿನ ವೋಲ್ಟೇಜ್ ಕೆಲಸ ಪರವಾನಗಿ ಇರುವ ಎಲೆಕ್ಟ್ರೀಷಿಯನ್‌ಗೆ ಮಾತ್ರ.","sw.safeA":"ಇಷ್ಟು ದೊಡ್ಡ ಪ್ರವಾಹಗಳು ತಂತಿಗಳನ್ನು ಬೇಗ ಬಿಸಿ ಮಾಡುತ್ತವೆ: ತರಬೇತಿ ಪಡೆದ ಎಲೆಕ್ಟ್ರೀಷಿಯನ್ ಅಥವಾ ಮೆಕ್ಯಾನಿಕ್ ಮಾತ್ರ ಅಂತಹ ಮೀಟರ್‌ಗಳನ್ನು ಜೋಡಿಸುತ್ತಾರೆ.","sw.tryA":"ಪ್ರಯತ್ನಿಸು: ವ್ಯಾಪ್ತಿ ಹೆಚ್ಚಿಸಿ, ಕಿತ್ತಳೆ ಬಣ್ಣದ ಷಂಟ್ ಮೌಲ್ಯ ಇನ್ನೂ ಚಿಕ್ಕದಾಗುವುದನ್ನು ನೋಡು.","sw.tryV":"ಪ್ರಯತ್ನಿಸು: ವ್ಯಾಪ್ತಿ ಹೆಚ್ಚಿಸಿ, ಕಿತ್ತಳೆ ಬಣ್ಣದ ರೋಧಕ ಮೌಲ್ಯ ಬೆಳೆಯುವುದನ್ನು ನೋಡು.",
  "ex.coil":"🔍 ಮೀಟರ್ ಒಳಗೆ: ಸುರುಳಿಯ ಮೇಲಿನ ಟಾರ್ಕ್","v.tau":"ಪೂರ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ಸುರುಳಿಯ ಮೇಲಿನ ಟಾರ್ಕ್","c.radial":"ತ್ರಿಜ್ಯೀಯ ಕ್ಷೇತ್ರ: ಸುರುಳಿಯ ಸಮತಲ ಯಾವಾಗಲೂ B ಉದ್ದಕ್ಕೂ","t3.coil":"ಕೇಳಿ: ಧ್ರುವ ತುಂಡುಗಳು ಏಕೆ ಬಾಗಿವೆ, ಸುರುಳಿಯೊಳಗೆ ಕಬ್ಬಿಣದ ಸಿಲಿಂಡರ್ ಏಕೆ? (ಅವು ಕ್ಷೇತ್ರವನ್ನು ತ್ರಿಜ್ಯೀಯವಾಗಿಸುತ್ತವೆ; ಆದ್ದರಿಂದ ಎಲ್ಲ ಕೋನದಲ್ಲೂ τ = N·I·A·B, ಮಾಪಕ ಏಕರೂಪ.)","t4.coil":"ಸುರುಳಿಯ ಎರಡು ಉದ್ದ ಬದಿಗಳಲ್ಲಿ ಪ್ರವಾಹ ವಿರುದ್ಧ ದಿಕ್ಕುಗಳಲ್ಲಿ ಹರಿಯುತ್ತದೆ; ಆದ್ದರಿಂದ ಅವುಗಳ ಮೇಲಿನ ಬಲಗಳು ಸಮ ಮತ್ತು ವಿರುದ್ಧ: ನಿವ್ವಳ ಬಲ ಸೊನ್ನೆ, ಆದರೆ ತಿರುಗಿಸುವ ಬಲಯುಗ್ಮ. ಸ್ಪ್ರಿಂಗ್‌ನ ತಿರುಚು kφ ಅದನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ; ಆದ್ದರಿಂದ φ = (N·A·B ÷ k) × I.","t5":"ಮೀಟರ್ ಒಳಗೆ: 100 ಸುತ್ತುಗಳ, 2 cm² ವಿಸ್ತೀರ್ಣದ ಸುರುಳಿ 0.2 T ತ್ರಿಜ್ಯೀಯ ಕ್ಷೇತ್ರದಲ್ಲಿ ಪೂರ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ({Ig}) τ = N·I·A·B = {tau} × 10⁻⁶ N·m ಟಾರ್ಕ್ ಅನುಭವಿಸುತ್ತದೆ. ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲಿ ಅದು τ = N·I·A·B sin θ.","q1c":"ಫಲಕದಲ್ಲಿ: ಮೀಟರ್ ಸುರುಳಿಗೆ 100 ಸುತ್ತುಗಳು, ವಿಸ್ತೀರ್ಣ 2 cm², ತ್ರಿಜ್ಯೀಯ ಕ್ಷೇತ್ರ 0.2 T. ಪೂರ್ಣ ಪ್ರಮಾಣದ ಪ್ರವಾಹ {Ig} ನಲ್ಲಿ ಅದರ ಮೇಲಿನ ಟಾರ್ಕ್ ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"{N} ಸುತ್ತುಗಳ {a} cm × {b} cm ಆಯತಾಕಾರದ ಸುರುಳಿಯಲ್ಲಿ {I} A ಪ್ರವಾಹ; ಅದು {B} T ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲಿದೆ. ಅದರ ಲಂಬ ಕ್ಷೇತ್ರದೊಂದಿಗೆ {th}° ಮಾಡುತ್ತದೆ. ಟಾರ್ಕ್ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ಸುರುಳಿಗೆ {N} ಸುತ್ತುಗಳು, ವಿಸ್ತೀರ್ಣ {A} cm², ತ್ರಿಜ್ಯೀಯ ಕ್ಷೇತ್ರ {B} T; ಸ್ಪ್ರಿಂಗ್ ಸ್ಥಿರಾಂಕ {k} × 10⁻⁷ N·m/°. 1 mA ಗೆ ವಿಚಲನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "name":"ಚಲಿಸುವ ಸುರುಳಿ ಗ್ಯಾಲ್ವನೋಮೀಟರ್ → ಅಮ್ಮೀಟರ್ ಮತ್ತು ವೋಲ್ಟ್‌ಮೀಟರ್",
  "fsub":"G = ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ರೋಧ (Ω) · Ig = ಪೂರ್ಣ ಮಾಪಕ ವಿಚಲನದ ಪ್ರವಾಹ · I = ಅಮ್ಮೀಟರ್ ವ್ಯಾಪ್ತಿ (A), S = ಸಮಾಂತರದಲ್ಲಿ ಷಂಟ್ · V = ವೋಲ್ಟ್‌ಮೀಟರ್ ವ್ಯಾಪ್ತಿ (V), R = ಸರಣಿಯಲ್ಲಿ ರೋಧ",
  "idea":"ಚಲಿಸುವ ಸುರುಳಿ ಗ್ಯಾಲ್ವನೋಮೀಟರಿನ ಸೂಜಿ ಬಹಳ ಸಣ್ಣ ಪ್ರವಾಹಕ್ಕೂ ತಿರುಗುತ್ತದೆ: ಸುರುಳಿಯ ಮೇಲಿನ ಕಾಂತ ಬಲವನ್ನು ಸ್ಪ್ರಿಂಗ್ ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ವಿಚಲನ ಪ್ರವಾಹಕ್ಕೆ ನೇರ ಅನುಪಾತ. ಸಮಾಂತರದಲ್ಲಿ ಸಣ್ಣ ಷಂಟ್ ಹೆಚ್ಚಿನ ಪ್ರವಾಹವನ್ನು ಒಯ್ದು ಇದನ್ನು ಅಮ್ಮೀಟರ್ ಮಾಡುತ್ತದೆ; ಸರಣಿಯಲ್ಲಿ ದೊಡ್ಡ ರೋಧ ಪ್ರವಾಹವನ್ನು ಮಿತಿಗೊಳಿಸಿ ವೋಲ್ಟ್‌ಮೀಟರ್ ಮಾಡುತ್ತದೆ.",
  "p.mode":"ಅಮ್ಮೀಟರ್ (A) ಅಥವಾ ವೋಲ್ಟ್‌ಮೀಟರ್ (V) ಮಾಡಿ","p.G":"ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ರೋಧ G","p.Ig":"ಪೂರ್ಣ ಮಾಪಕ ಪ್ರವಾಹ Ig","p.X":"ವ್ಯಾಪ್ತಿ (A ಅಥವಾ V)",
  "ex.lab":"🧪 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ಅಮ್ಮೀಟರ್","ex.multi":"🛠️ ಸೂಜಿ ಮಲ್ಟಿಮೀಟರ್","ex.dash":"🚗 ಕಾರಿನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಅಮ್ಮೀಟರ್","ex.convert":"🔧 ಗ್ಯಾಲ್ವನೋಮೀಟರನ್ನು ವೋಲ್ಟ್‌ಮೀಟರ್ ಆಗಿ ಪರಿವರ್ತಿಸುವುದು",
  "v.S":"ಷಂಟ್ S (ಸಮಾಂತರದಲ್ಲಿ)","v.R":"ಸರಣಿ ರೋಧ R","v.RA":"ಅಮ್ಮೀಟರಿನ ರೋಧ","v.RV":"ವೋಲ್ಟ್‌ಮೀಟರಿನ ರೋಧ","v.Ig":"ಪೂರ್ಣ ಮಾಪಕದಲ್ಲಿ ಸುರುಳಿಯ ಮೂಲಕ","v.Is":"ಪೂರ್ಣ ಮಾಪಕದಲ್ಲಿ ಷಂಟ್ ಮೂಲಕ","v.Vg":"ಪೂರ್ಣ ಮಾಪಕದಲ್ಲಿ ಸುರುಳಿಯ ವೋಲ್ಟೇಜ್","v.rangeA":"ಅಮ್ಮೀಟರ್ ವ್ಯಾಪ್ತಿ","v.rangeV":"ವೋಲ್ಟ್‌ಮೀಟರ್ ವ್ಯಾಪ್ತಿ","v.none":"ಅಗತ್ಯವಿಲ್ಲ",
  "t1a":"{Ig} ತೆಗೆದುಕೊಳ್ಳುವ {G} Ω ಸುರುಳಿಯಿಂದ {X} A ವರೆಗೆ ಓದಲು: S = Ig G ÷ (I − Ig) = {S}. ಷಂಟ್ {Is} ಒಯ್ಯುತ್ತದೆ; ಸುರುಳಿ {Ig} ಮಾತ್ರ.",
  "t1an":"ವ್ಯಾಪ್ತಿ {X} A ಸುರುಳಿಯ ಪೂರ್ಣ ಮಾಪಕ ಪ್ರವಾಹ {Ig} ಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ ಷಂಟ್ ಅಗತ್ಯವಿಲ್ಲ: ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ಒಂದೇ ಓದುತ್ತದೆ.",
  "t1v":"{Ig} ತೆಗೆದುಕೊಳ್ಳುವ {G} Ω ಸುರುಳಿಯಿಂದ {X} V ವರೆಗೆ ಓದಲು: ಸರಣಿಯಲ್ಲಿ R = V ÷ Ig − G = {R}. ಸುರುಳಿ ಒಂದೇ {Vg} V ವರೆಗೆ ಮಾತ್ರ ಓದುತ್ತದೆ.",
  "t1vn":"ವ್ಯಾಪ್ತಿ {X} V ಸುರುಳಿಯ ಸ್ವಂತ ಪೂರ್ಣ ಮಾಪಕ ವೋಲ್ಟೇಜ್ {Vg} V ಗಿಂತ ಹೆಚ್ಚಿಲ್ಲ, ಆದ್ದರಿಂದ ಸರಣಿ ರೋಧ ಅಗತ್ಯವಿಲ್ಲ.",
  "t2a":"ಇಡೀ ಅಮ್ಮೀಟರಿನ ರೋಧ {Rm} ಮಾತ್ರ, ಆದ್ದರಿಂದ ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಿದರೂ ಅಳೆಯುವ ಪ್ರವಾಹ ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ. ಪ್ರವಾಹದ {pc}% ಮಾತ್ರ ಸುರುಳಿಯ ಮೂಲಕ ಹೋಗುತ್ತದೆ.",
  "t2v":"ಇಡೀ ವೋಲ್ಟ್‌ಮೀಟರಿನ ರೋಧ {Rm}, ಆದ್ದರಿಂದ ಸಮಾಂತರದಲ್ಲಿ ಜೋಡಿಸಿದರೆ ಮಂಡಲದಿಂದ ಬಹಳ ಕಡಿಮೆ ಪ್ರವಾಹ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಸುರುಳಿಯ ಇಳಿಕೆ ವ್ಯಾಪ್ತಿಯ {pc}%.",
  "t3.lab":"ಕೇಳಿ: ಅಮ್ಮೀಟರನ್ನು ಸರಣಿಯಲ್ಲಿ ಏಕೆ ಜೋಡಿಸುತ್ತೇವೆ, ಕೋಶದ ತುದಿಗಳಿಗೆ ನೇರವಾಗಿ ಜೋಡಿಸಿದರೆ ಏನಾಗುತ್ತದೆ?",
  "t3.multi":"ಕೇಳಿ: ಒಂದೇ ಸೂಜಿ, ಹಲವು ವ್ಯಾಪ್ತಿಗಳು: ಮಲ್ಟಿಮೀಟರ್ ಒಳಗೆ ವ್ಯಾಪ್ತಿ ಸ್ವಿಚ್ ನಿಜವಾಗಿ ಏನನ್ನು ಬದಲಿಸುತ್ತದೆ?",
  "t3.dash":"ಕೇಳಿ: ಕಾರಿನ ಅಮ್ಮೀಟರಿನ ಷಂಟ್ ದಪ್ಪವಾದ, ಚಿಕ್ಕ ಲೋಹದ ಪಟ್ಟಿ ಏಕೆ ಆಗಿರಬೇಕು?",
  "t3.convert":"ಕೇಳಿ: ಉತ್ತಮ ವೋಲ್ಟ್‌ಮೀಟರಿಗೆ ಬಹಳ ಹೆಚ್ಚು ರೋಧ ಏಕೆ ಬೇಕು?",
  "t4.lab":"ಪ್ರಯೋಗಾಲಯದ ಅಮ್ಮೀಟರಿನಲ್ಲಿ ಬಹುತೇಕ ಎಲ್ಲಾ ಪ್ರವಾಹ {S} ಷಂಟ್ ಮೂಲಕ ಹರಿಯುತ್ತದೆ; ಸೂಜಿ ಸುರುಳಿಯ ಸಣ್ಣ ಪ್ರವಾಹವನ್ನೇ ಅನುಸರಿಸುತ್ತದೆ.",
  "t4.multi":"ಮಲ್ಟಿಮೀಟರ್ ಪ್ರತಿ ವೋಲ್ಟೇಜ್ ವ್ಯಾಪ್ತಿಗೆ ಬೇರೆ ಸರಣಿ ರೋಧವನ್ನು ಜೋಡಿಸುತ್ತದೆ; ಈ ವ್ಯಾಪ್ತಿಗೆ {R}.",
  "t4.dash":"ಕಾರಿನ ಹತ್ತಾರು ಆಂಪಿಯರ್ ಚಾರ್ಜಿಂಗ್ ಪ್ರವಾಹ {S} ಷಂಟ್ ಮೂಲಕ ಮಾತ್ರ ಹೋಗುತ್ತದೆ; ಬ್ಯಾಟರಿ ಚಾರ್ಜ್ ಆಗುತ್ತಿದೆಯೇ ಎಂದು ಸೂಚಕ ತೋರಿಸುತ್ತದೆ.",
  "t4.convert":"ಸರಣಿಯಲ್ಲಿ {R} ಜೋಡಿಸಿದರೆ ಅದೇ ಗ್ಯಾಲ್ವನೋಮೀಟರ್ ಈಗ {X} V ವರೆಗೆ ಓದುತ್ತದೆ. ಏನನ್ನು ಸೇರಿಸುತ್ತೇವೆ ಎಂಬುದರ ಮೇಲೆ ಅದೇ ಸೂಜಿ ಪ್ರವಾಹ ಅಥವಾ ವೋಲ್ಟೇಜ್ ಅಳೆಯುತ್ತದೆ.",
  "q1a":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {G} Ω ಗ್ಯಾಲ್ವನೋಮೀಟರ್ {Ig} ನಲ್ಲಿ ಪೂರ್ಣ ಮಾಪಕ ವಿಚಲನ ಕೊಡುತ್ತದೆ. ಅದನ್ನು {X} A ವರೆಗೆ ಓದುವ ಅಮ್ಮೀಟರ್ ಮಾಡಲು ಎಷ್ಟು ಷಂಟ್ ಬೇಕು?",
  "q1v":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: {G} Ω ಗ್ಯಾಲ್ವನೋಮೀಟರ್ {Ig} ನಲ್ಲಿ ಪೂರ್ಣ ಮಾಪಕ ವಿಚಲನ ಕೊಡುತ್ತದೆ. ಅದನ್ನು {X} V ವರೆಗೆ ಓದುವ ವೋಲ್ಟ್‌ಮೀಟರ್ ಮಾಡಲು ಎಷ್ಟು ಸರಣಿ ರೋಧ ಬೇಕು?",
  "q2":"{G} Ω ಗ್ಯಾಲ್ವನೋಮೀಟರ್ {Ig} mA ನಲ್ಲಿ ಪೂರ್ಣ ಮಾಪಕ ವಿಚಲನ ಕೊಡುತ್ತದೆ. {I} A ವ್ಯಾಪ್ತಿಯ ಅಮ್ಮೀಟರಿಗೆ ಷಂಟ್ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"{G} Ω ಗ್ಯಾಲ್ವನೋಮೀಟರ್ {Ig} mA ನಲ್ಲಿ ಪೂರ್ಣ ಮಾಪಕ ವಿಚಲನ ಕೊಡುತ್ತದೆ. {V} V ವ್ಯಾಪ್ತಿಯ ವೋಲ್ಟ್‌ಮೀಟರಿಗೆ ಸರಣಿ ರೋಧ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"5 mA ಪೂರ್ಣ ಮಾಪಕ ಪ್ರವಾಹದ {G} Ω ಗ್ಯಾಲ್ವನೋಮೀಟರಿಗೆ {S} Ω ಷಂಟ್ ಇದೆ. ಅಮ್ಮೀಟರಿನ ವ್ಯಾಪ್ತಿ ಎಷ್ಟು?",
  "c.coil":"ಕಾಂತದ ಧ್ರುವಗಳ ನಡುವೆ ಸುರುಳಿ","c.read":"ಓದು","c.shunt":"ಸಮಾಂತರದಲ್ಲಿ ಸಣ್ಣ ಷಂಟ್","c.series":"ಸರಣಿಯಲ್ಲಿ ದೊಡ್ಡ ರೋಧ","c.RA":"ಅಮ್ಮೀಟರ್:","c.RV":"ವೋಲ್ಟ್‌ಮೀಟರ್:","c.lowR":"ಕಡಿಮೆ ರೋಧ · ಸರಣಿಯಲ್ಲಿ ಜೋಡಿಸಿ","c.highR":"ಹೆಚ್ಚು ರೋಧ · ಸಮಾಂತರದಲ್ಲಿ ಜೋಡಿಸಿ"
 }
},
kw:{
  en:{law:["torque on a current loop","torque on a coil","current sensitivity","galvanometer","moving coil","moving-coil","shunt","ammeter","voltmeter","full-scale","full scale","series resistance"],
    ex:{coil:["torque on the coil","torque on a coil","torque on a current loop","torque on a loop","radial field","inside the meter"],lab:["school lab","lab ammeter"],multi:["multimeter","multi-meter","meter switch"],dash:["dashboard","car ammeter","car gauge","charging gauge"],convert:["convert it into a voltmeter","into a voltmeter","to a voltmeter"]},
    param:{G:["resistance"],Ig:["deflection"],X:["range"]},
    gvb:["torque on the coil","torque on a coil","torque on a current loop","radial field","moving coil","moving-coil","shunt","ammeter","voltmeter","multimeter","full-scale","full scale"],
    am:["ammeter","shunt"],vm:["voltmeter","series resistance","series resistor"]},
  es:{law:["par sobre una espira","sensibilidad de corriente","galvanómetro","bobina móvil","derivación","amperímetro","voltímetro","fondo de escala","resistencia en serie"],
    ex:{coil:["momento sobre la bobina","par sobre una espira","campo radial","dentro del medidor"],lab:["laboratorio escolar"],multi:["multímetro","polímetro"],dash:["tablero","salpicadero","amperímetro del coche"],convert:["convertir en voltímetro","en un voltímetro","en voltímetro"]},
    param:{G:["resistencia"],X:["rango"]},
    gvb:["momento sobre la bobina","par sobre una espira","campo radial","bobina móvil","derivación","amperímetro","voltímetro","multímetro","polímetro","fondo de escala"],
    am:["amperímetro","derivación","shunt"],vm:["voltímetro","resistencia en serie"]},
  hi:{law:["धारा लूप पर बल आघूर्ण","धारा सुग्राहिता","गैल्वेनोमीटर","चल कुंडली","शंट","ऐमीटर","अमीटर","वोल्टमीटर","पूर्ण स्केल","श्रेणी प्रतिरोध"],
    ex:{coil:["कुंडली पर बल आघूर्ण","त्रिज्य क्षेत्र","मीटर के अंदर"],lab:["विद्यालय प्रयोगशाला"],multi:["मल्टीमीटर"],dash:["डैशबोर्ड","कार का ऐमीटर"],convert:["वोल्टमीटर में बदल"]},
    param:{G:["प्रतिरोध"],X:["परास"]},
    gvb:["कुंडली पर बल आघूर्ण","त्रिज्य क्षेत्र","शंट","ऐमीटर","अमीटर","वोल्टमीटर","मल्टीमीटर","चल कुंडली"],
    am:["ऐमीटर","अमीटर","शंट"],vm:["वोल्टमीटर","श्रेणी प्रतिरोध"]},
  te:{law:["విద్యుత్ లూప్‌పై టార్క","గాల్వనోమీటర","చలించే తీగచుట్ట","షంట","అమ్మీటర","వోల్ట్‌మీటర","పూర్తి స్కేల","శ్రేణి నిరోధ"],
    ex:{coil:["తీగచుట్టపై టార్క","వ్యాసార్ధ క్షేత్ర","మీటర్ లోపల"],lab:["పాఠశాల ప్రయోగశాల"],multi:["మల్టీమీటర"],dash:["డాష్‌బోర్డ","కారు అమ్మీటర"],convert:["వోల్ట్‌మీటర్‌గా మార్చ"]},
    param:{G:["నిరోధం"],X:["పరిధి"]},
    gvb:["తీగచుట్టపై టార్క","వ్యాసార్ధ క్షేత్ర","షంట","అమ్మీటర","వోల్ట్‌మీటర","మల్టీమీటర"],
    am:["అమ్మీటర","షంట"],vm:["వోల్ట్‌మీటర","శ్రేణి నిరోధ"]},
  ta:{law:["மின்னோட்ட வளையம் மீது திருப்பு விசை","கால்வனாமீட்டர","இயங்குசுருள","இணைத்தடை","அம்மீட்டர","வோல்ட்மீட்டர","முழு அளவு","தொடர் மின்தடை"],
    ex:{coil:["சுருள் மீது திருப்பு விசை","ஆரப் புல","மீட்டரின் உள்ளே"],lab:["பள்ளி ஆய்வக"],multi:["மல்டிமீட்டர"],dash:["டாஷ்போர்டு","கார் அம்மீட்டர"],convert:["வோல்ட்மீட்டராக மாற்ற"]},
    param:{G:["மின்தடை"],X:["வீச்சு"]},
    gvb:["சுருள் மீது திருப்பு விசை","ஆரப் புல","இணைத்தடை","அம்மீட்டர","வோல்ட்மீட்டர","மல்டிமீட்டர"],
    am:["அம்மீட்டர","இணைத்தடை"],vm:["வோல்ட்மீட்டர","தொடர் மின்தடை"]},
  kn:{law:["ಪ್ರವಾಹ ಕುಣಿಕೆಯ ಮೇಲಿನ ಟಾರ್ಕ","ಗ್ಯಾಲ್ವನೋಮೀಟರ","ಚಲಿಸುವ ಸುರುಳಿ","ಷಂಟ","ಅಮ್ಮೀಟರ","ವೋಲ್ಟ್‌ಮೀಟರ","ಪೂರ್ಣ ಮಾಪಕ","ಸರಣಿ ರೋಧ"],
    ex:{coil:["ಸುರುಳಿಯ ಮೇಲಿನ ಟಾರ್ಕ","ತ್ರಿಜ್ಯೀಯ ಕ್ಷೇತ್ರ","ಮೀಟರ್ ಒಳಗೆ"],lab:["ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ"],multi:["ಮಲ್ಟಿಮೀಟರ"],dash:["ಡ್ಯಾಶ್‌ಬೋರ್ಡ","ಕಾರಿನ ಅಮ್ಮೀಟರ"],convert:["ವೋಲ್ಟ್‌ಮೀಟರ್ ಆಗಿ ಪರಿವರ್ತಿಸ"]},
    param:{G:["ರೋಧ"],X:["ವ್ಯಾಪ್ತಿ"]},
    gvb:["ಸುರುಳಿಯ ಮೇಲಿನ ಟಾರ್ಕ","ತ್ರಿಜ್ಯೀಯ ಕ್ಷೇತ್ರ","ಷಂಟ","ಅಮ್ಮೀಟರ","ವೋಲ್ಟ್‌ಮೀಟರ","ಮಲ್ಟಿಮೀಟರ"],
    am:["ಅಮ್ಮೀಟರ","ಷಂಟ"],vm:["ವೋಲ್ಟ್‌ಮೀಟರ","ಸರಣಿ ರೋಧ"]}
}
});
})(window.TB);
