// Stress, Strain & Young's Modulus (Y = stress ÷ strain) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='elasticity', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const G=9.8, IDS=['lift','bridge','rubber','bone','bolt','press'], idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'lift';
// modulus: Young (stretch ΔL/L) · shear (the face slides, θ = Δx/L) · bulk (squeezed from all sides, ΔV/V); the same σ = F ÷ A and strain = σ ÷ modulus
const MO=['Y: ΔL/L','G: θ','B: ΔV/V'], moi=v=>Math.max(0,MO.indexOf(v)), NU=0.3;
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
// numbers in NCERT style: 1.25 × 10⁸
const sci=x=>{ if(!isFinite(x)) return '—'; if(x===0) return '0'; const a=Math.abs(x); if(a>=0.01&&a<1e4) return fmt(x,a<1?4:undefined); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e); return fmt(m,2)+' × 10'+String(e).split('').map(ch=>SUP[ch]||ch).join(''); };
// a length with a unit that suits it
const lf=x=>{ const a=Math.abs(x); return !isFinite(x)?'—':a>=1?fmt(x)+' m':a>=1e-3?fmt(x*1000)+' mm':fmt(x*1e6)+' µm'; };
const MM_RE=/(\d+(?:\.\d+)?)\s*(?:mm|मिमी|मि\.मी|మి\.మీ|మిల్లీమీ|மி\.மீ|மில்லிமீ|ಮಿ\.ಮೀ|ಮಿಲಿಮೀ|mil[ií]metros?)(?![a-z])/g;
const GPA_RE=/(\d+(?:\.\d+)?)\s*gpa\b/, MPA_RE=/(\d+(?:\.\d+)?)\s*mpa\b/;
TB.topic({
id:ID, subj:'phy', ord:4.1, short:"Y = σ ÷ ε",
hint:[],
route:[{re:"young'?s? modulus|m[oó]dulo de young|\\bstress\\b|\\bstrain\\b|elastic limit|\\d\\s*[gm]pa\\b|shear modulus|bulk modulus|modulus of rigidity|poisson|cizalla|compresibilidad|अपरूपण|आयतन प्रत्यास्थता|పాయిజన్|విమోటన|ఘనపరిమాణ గుణక|விறைப்பு|பருமக் குணக|ಆಕಾರ ಸ್ಥಿತಿ|ಗಾತ್ರ ಗುಣಾಂಕ", kw:'eb', s:30}],   // stress / strain / Young's modulus beat Hooke (stretch, elastic) and Interference ("Young's")
formula:'σ = F ÷ A · ε = ΔL ÷ L · Y = σ ÷ ε → ΔL = FL ÷ (AY)',
params:{ F:{l:'p.F',u:'N',min:0.1,max:1000000,step:0.1,kind:'force'}, L:{l:'p.L',u:'m',min:0.01,max:100,step:0.01,kind:'length'},
         d:{l:'p.d',u:'mm',min:0.1,max:100,step:0.1}, Y:{l:'p.Y',u:'× 10⁹ N/m²',min:0.001,max:400,step:0.001},
         sy:{l:'p.sy',u:'× 10⁶ N/m²',min:1,max:3000,step:1}, mo:{l:'p.mo',choice:MO} },
examples:[
  {id:'lift',set:{F:9800,L:40,d:10,Y:200,sy:1500,mo:MO[0]}},
  {id:'bridge',set:{F:200000,L:10,d:40,Y:200,sy:250,mo:MO[0]}},
  {id:'rubber',set:{F:5,L:0.1,d:2,Y:0.02,sy:15,mo:MO[0]}},
  {id:'bone',set:{F:2000,L:0.45,d:25,Y:17,sy:120,mo:MO[0]}},
  {id:'bolt',set:{F:10000,L:0.02,d:10,Y:80,sy:150,mo:MO[1]}},
  {id:'press',set:{F:50000,L:0.3,d:50,Y:2,sy:100,mo:MO[2]}}
],
calc(p){ const d=Math.max(+p.d||0.1,1e-3)/1000, A=Math.PI*d*d/4, F=Math.max(+p.F||0,0), L=Math.max(+p.L||0.01,1e-3), Y=Math.max(+p.Y||1,1e-6)*1e9, sy=Math.max(+p.sy||1,1e-3)*1e6;
  const s=F/A, e=s/Y, dL=e*L, el=sy/Y, Fmax=sy*A, k=Y*A/L, U=0.5*F*dL, sf=s>0?sy/s:Infinity;
  return {A,s,e,dL,el,Fmax,k,U,sf,over:s>sy,pct:100*s/sy,dl4:dL/4,mo:moi(p.mo),dd:NU*e*d,u:0.5*s*e,dV:e*A*L,deg:e*180/Math.PI}; },
vals(p,r,ex){
  if(r.mo===1) return [[tx('v.A'),fmt(r.A*1e6)+' mm²'],[tx('v.ss'),sci(r.s)+' N/m²'],[tx('v.th'),sci(r.e)+' (= '+sci(r.deg)+'°)'],[tx('v.dx'),lf(r.dL)],[tx('v.Fmax'),sci(r.Fmax)+' N'],[tx('v.U'),sci(r.U)+' J']];
  if(r.mo===2) return [[tx('v.A'),fmt(r.A*1e6)+' mm²'],[tx('v.p'),sci(r.s)+' N/m²'],[tx('v.dVV'),sci(r.e)],[tx('v.V'),sci(r.A*p.L*1e6)+' mL'],[tx('v.dV'),sci(r.dV*1e6)+' mL'],[tx('v.kc'),sci(1/(p.Y*1e9))+' m²/N']];
  return [[tx('v.A'),fmt(r.A*1e6)+' mm²'],[tx('v.s'),sci(r.s)+' N/m²'],[tx('v.e'),sci(r.e)],[tx('v.dL'),lf(r.dL)],[tx('v.Fmax'),sci(r.Fmax)+' N'],[tx('v.k'),sci(r.k)+' N/m'],[tx('v.dd'),lf(r.dd)],[tx('v.U'),sci(r.U)+' J']]; },
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈';
  const sg=x=>x>=0.01||x===0?fmt(x):fmt(x,1-Math.floor(Math.log10(x))), wd=x=>x>=1e9?fmt(x/1e9)+' billion':x>=1e6?fmt(x/1e6)+' million':fmt(x);
  const F=fmt(p.F), L=fmt(p.L), d=fmt(p.d), A=sg(r.A*1e6), s=sg(r.s/1e6), M=fmt(p.Y*1000), sq=r.mo===2, sh=r.mo===1;
  const ln=x=>x>=1e-6?lf(x):sg(x*1e9)+' nm (nanometres: billionths of a metre)', part=e=>e>=0.1?fmt(e*100)+'%':e>0?'1 part in '+wd(1/e):'0';
  const what={lift:'A lift cable',bridge:'A steel rod in a bridge',rubber:'A rubber band',bone:'A thigh bone',bolt:'A bolt',press:'Oil in a hydraulic press'}[id];
  out.push(sq?`${what==='Oil in a hydraulic press'?what:what+', in a tight cylinder,'} is squeezed from all sides: a piston ${d} mm wide (mm: millimetres) pushes on a column ${L} m long with ${F} N (newtons: how hard it pushes).`
    :sh?`${what} is ${d} mm thick (mm: millimetres) and ${L} m long. A load of ${F} N (newtons: how hard it pushes) pushes its face <b>sideways</b>, like scissors.`
    :`${what} is ${L} m long and ${d} mm thick (mm: millimetres). It is ${id==='bone'||id==='press'?'squeezed':'pulled'} by ${F} N (newtons: how hard it is pushed or pulled).`);
  out.push(`<b>Stress</b> is how hard each square millimetre is pushed: load ÷ area. <b>Strain</b> is how much the shape changes compared with its size. A stiff material (big <b>modulus</b>) changes very little.`);
  out.push(`The ${sq?'piston':'cross-section'} is a circle of ${A} mm². ${sq?'Pressure':'Stress'} = ${F} ÷ ${A} ${eq(pr(F)/pr(A),s)} <b>${s} N per mm²</b>.`);
  if(sq) out.push(`Its bulk modulus (how hard it is to squash) is ${M} N per mm², so the volume shrinks by ${s} ÷ ${M} = ${part(r.e)}: <b>${sg(r.dV*1e6)} mL</b> out of ${sg(r.A*p.L*1e6)} mL.${r.e<0.05&&id==='press'?' Liquids hardly squash at all.':''}`);
  else if(sh) out.push(`Its shear modulus is ${M} N per mm², so it leans by ${s} ÷ ${M} = ${part(r.e)}, an angle of ${r.deg<0.001?'less than a thousandth of a degree':sg(r.deg)+'°'}: the end moves sideways <b>${ln(r.dL)}</b>.`);
  else out.push(`Its modulus is ${M} N per mm², so it ${id==='bone'||id==='press'?'shortens':'stretches'} by ${s} ÷ ${M} = ${part(r.e)} of its length: ${L} m × that = <b>${ln(r.dL)}</b>.`);
  if(r.e>(sq?0.3:0.5)&&(sq||!r.over)) out.push(`That is a huge change: the simple rule only works for small changes, so this is just a what-if.`);
  if(!sq) out.push(r.over?`The elastic limit is ${fmt(p.sy)} N per mm², and this is ${fmt(r.pct)}% of it: <b>beyond the limit</b>, so the numbers above no longer hold: it stays ${id==='bone'?'squashed for good, or cracks':'bent or stretched for good, or snaps'}. Unsafe!`+(id==='bone'?' A hurt bone needs a doctor.':'')
    :`The elastic limit is ${fmt(p.sy)} N per mm²; this is only ${sg(r.pct)}% of it, so it springs back fully when the load is removed.`);
  out.push(sq?`Try it: switch the kind of strain to "Y: ΔL/L" and watch it stretch instead of squash.`:`Try it: double the diameter and watch the ${sh?'sideways shift':id==='bone'||id==='press'?'squash':'stretch'} drop to a quarter (the area is 4 times bigger).`);
  return out; },
talk(p,r,ex){ const id=idOf(ex), en=tx('t7',{U:sci(r.U),u:sci(r.u)});
  if(r.mo===1) return [tx('s1',{F:fmt(p.F),A:sci(r.A),s:sci(r.s),dx:lf(r.dL),e:sci(r.e)}),tx('s2'),tx('s3'),en,tx(r.over?'t4.over':'t4.bolt',{sf:fmt(r.sf)})];
  if(r.mo===2) return [tx('b1',{s:sci(r.s),e:sci(r.e),dV:sci(r.dV*1e6)}),tx('b2'),tx('b3'),en,tx('t4.press',{dL:lf(r.dL)})];
  return [tx('t1',{F:fmt(p.F),A:sci(r.A),s:sci(r.s),e:sci(r.e),L:fmt(p.L),dL:lf(r.dL)}),
    tx(r.over?'t2over':'t2',{pct:fmt(r.pct),Fmax:sci(r.Fmax),sy:sci(p.sy*1e6)}),
    tx('t3',{dl:lf(r.dl4)}),
    tx(r.over?'t4.over':'t4.'+(id==='bolt'||id==='press'?'lift':id),{dL:lf(r.dL),sf:fmt(r.sf),st:lf(r.dL*p.Y/200)}),
    tx('t5'),tx('t6',{d:fmt(p.d),dd:lf(r.dd)}),en]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, grow=done?1:clamp((t%6)/3,0,1);
  // the stretch is too small to see, so it is drawn exaggerated on a log scale (and the label says so)
  const ex1=clamp(14*Math.log10(Math.max(r.e,1e-7)/1e-7),3,150)*grow, broke=r.s>1.4*p.sy*1e6;
  if(id==='bridge') sky(c,W,H,'#81d4fa','#b3e5fc'); else if(id==='bone') sky(c,W,H,'#f3e5f5','#e1bee7'); else if(id==='lift') sky(c,W,H,'#cfd8dc','#eceff1'); else sky(c,W,H);
  const cx=230, top=90, L0=240, thick=clamp(2+Math.log10(Math.max(p.d,0.1)/0.1)*4,2,16);
  if(r.mo===1){ // shear: a block glued to the floor, pushed along its top face; it leans by θ (exaggerated)
    const sh=clamp(ex1*0.7,2,110), bw=220, bh=220, x0=cx-bw/2, y0=430;
    c.fillStyle='#8d6e63'; c.fillRect(40,y0,400,24);
    c.fillStyle=id==='bolt'?'#b0bec5':'#ffb74d'; c.strokeStyle=THEME.ink; c.lineWidth=3;
    c.beginPath(); c.moveTo(x0,y0); c.lineTo(x0+bw,y0); c.lineTo(x0+bw+sh,y0-bh); c.lineTo(x0+sh,y0-bh); c.closePath(); c.fill(); c.stroke();
    c.setLineDash([6,5]); c.strokeStyle=THEME.muted; c.strokeRect(x0,y0-bh,bw,bh); c.setLineDash([]);
    arrow(c,x0+sh-10,y0-bh-22,x0+sh+bw*0.8,y0-bh-22,THEME.force,null,5); arrow(c,x0+bw*0.9,y0+40,x0+bw*0.1,y0+40,THEME.force,null,5);
    label(c,'θ',x0+18,y0-48,THEME.gold,16); label(c,'Δx',x0+bw+sh/2,y0-bh-48,THEME.vel,14);
  } else if(r.mo===2){ // bulk: a cylinder of liquid squeezed by a piston; the same pressure acts on every face
    const sq=clamp(ex1*0.5,2,90), x0=cx-100, w=200, y1=470, h=300;
    c.fillStyle='#78909c'; c.fillRect(x0-14,y1-h-20,14,h+34); c.fillRect(x0+w,y1-h-20,14,h+34); c.fillRect(x0-14,y1,w+28,14);
    c.fillStyle=id==='press'?'rgba(255,193,7,0.75)':'rgba(66,165,245,0.7)'; c.fillRect(x0,y1-h+sq,w,h-sq);
    c.fillStyle='#546e7a'; c.fillRect(x0,y1-h+sq-26,w,26); c.fillRect(cx-12,y1-h+sq-90,24,64);
    arrow(c,cx,y1-h+sq-150,cx,y1-h+sq-96,THEME.force,null,5);
    for(let i=0;i<3;i++){ const yy=y1-h+sq+(h-sq)*(i+0.5)/3; arrow(c,x0+8,yy,x0+44,yy,THEME.vel,null,3); arrow(c,x0+w-8,yy,x0+w-44,yy,THEME.vel,null,3); }
    label(c,'ΔV = '+sci(r.dV*1e6)+' mL',cx,y1-h/2,THEME.ink,15);
  } else if(id==='lift'){
    c.fillStyle='#90a4ae'; c.fillRect(cx-120,40,240,500); c.fillStyle='#607d8b'; c.fillRect(cx-120,40,8,500); c.fillRect(cx+112,40,8,500);
    c.fillStyle='#455a64'; c.beginPath(); c.arc(cx,top-20,26,0,7); c.fill();
    c.strokeStyle='#263238'; c.lineWidth=thick; c.beginPath(); c.moveTo(cx,top); c.lineTo(cx,top+L0+(broke?0:ex1)); c.stroke();
    const y=top+L0+(broke?ex1+100*grow:ex1); c.fillStyle='#b0bec5'; rr(c,cx-80,y,160,130,8); c.fill(); c.strokeStyle='#37474f'; c.lineWidth=3; c.strokeRect(cx-70,y+12,140,110);
    person(c,cx-25,y+120,0.8,'#1e88e5'); person(c,cx+25,y+120,0.8,'#e53935');
  } else if(id==='bridge'){
    c.fillStyle='#4fc3f7'; c.fillRect(0,470,470,70);
    c.strokeStyle='#b71c1c'; c.lineWidth=8; c.beginPath(); c.moveTo(10,110); c.quadraticCurveTo(235,420,460,110); c.stroke();
    for(let x=40;x<=430;x+=39){ const u=(x-10)/450, yt=(1-u)*(1-u)*110+2*(1-u)*u*420+u*u*110;
      const main=Math.abs(x-cx-10)<25; c.strokeStyle=main?THEME.force:'#757575'; c.lineWidth=main?thick:3; c.beginPath(); c.moveTo(x,yt); c.lineTo(x,top+L0+ex1*(main?1:0.6)+60); c.stroke(); }
    c.fillStyle='#616161'; c.fillRect(0,top+L0+ex1*0.6+60,470,22);
    const tx0=((done?0.5:(t%6)/6)*560)-90; c.fillStyle='#ffa000'; rr(c,tx0,top+L0+ex1*0.6+20,90,40,6); c.fill(); c.fillStyle='#212121'; [tx0+20,tx0+70].forEach(x=>{ c.beginPath(); c.arc(x,top+L0+ex1*0.6+60,10,0,7); c.fill(); });
  } else if(id==='rubber'){
    c.fillStyle='#8d6e63'; c.fillRect(40,60,420,20); c.fillRect(40,60,20,460);
    // rubber band (this load) beside a steel wire of the same size and load
    const eSteel=clamp(14*Math.log10(Math.max(r.e*p.Y/200,1e-7)/1e-7),3,150)*grow;
    [[cx,ex1,'#e65100','c.rubber'],[cx+150,eSteel,'#78909c','c.steel']].forEach(([x,e,col,key])=>{
      c.strokeStyle=col; c.lineWidth=thick; c.beginPath(); c.moveTo(x,80); c.lineTo(x,80+L0*0.7+e); c.stroke();
      c.fillStyle='#455a64'; rr(c,x-26,80+L0*0.7+e,52,46,6); c.fill(); label(c,tx(key),x,80+L0*0.7+e+70,ink,13); });
  } else {
    // a thigh bone squeezed between hip and knee
    c.fillStyle='#ffcc80'; rr(c,cx-70,60,140,440,60); c.fill();
    const sq=ex1*0.5; c.fillStyle='#fffde7'; c.strokeStyle='#bcaaa4'; c.lineWidth=3;
    c.beginPath(); c.ellipse(cx,top+30+sq,34,24,0,0,7); c.fill(); c.stroke(); c.fillRect(cx-thick*1.2,top+30+sq,thick*2.4,L0-sq*2); c.strokeRect(cx-thick*1.2,top+30+sq,thick*2.4,L0-sq*2);
    c.beginPath(); c.ellipse(cx,top+30+L0-sq,40,26,0,0,7); c.fill(); c.stroke();
    arrow(c,cx,20,cx,top+sq,THEME.force,null,5); arrow(c,cx,530,cx,top+60+L0-sq+10,THEME.force,null,5);
  }
  label(c,'F = '+sci(p.F)+' N',cx+130,40,THEME.force,15);
  label(c,(r.mo===1?'Δx = ':r.mo===2?'ΔV/V = ':'ΔL = ')+(r.mo===2?sci(r.e):lf(r.dL))+' '+tx('c.exag'),cx,512,THEME.vel,14);
  if(r.over) label(c,tx(broke?'c.broke':'c.perm'),cx,470,THEME.force,15);
  // stress–strain graph: straight up to the elastic limit, then it bends over (plastic) and breaks
  const gx=520, gy=470, gw=400, gh=300; c.fillStyle=THEME.panel; rr(c,gx-40,gy-gh-40,gw+70,gh+100,12); c.fill();
  const el=r.el, xm=Math.max(4.4*el,r.e*1.1), ym=1.55*p.sy*1e6, X=e=>gx+gw*e/xm, Yp=s=>gy-gh*Math.min(s,ym)/ym;
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh-10); c.lineTo(gx,gy); c.lineTo(gx+gw+10,gy); c.stroke();
  c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(X(0),Yp(0)); c.lineTo(X(el),Yp(p.sy*1e6)); c.stroke();
  c.strokeStyle=THEME.fric; c.beginPath(); for(let u=0;u<=1.001;u+=0.05){ const s=p.sy*1e6*(1+0.4*(1-(1-u)*(1-u))); c.lineTo(X(el+3*el*u),Yp(s)); } c.stroke();
  c.fillStyle=THEME.fric; c.beginPath(); c.arc(X(4*el),Yp(1.4*p.sy*1e6),6,0,7); c.fill();
  c.fillStyle=ink; c.beginPath(); c.arc(X(el),Yp(p.sy*1e6),6,0,7); c.fill(); label(c,tx('c.limit'),X(el)+8,Yp(p.sy*1e6)-22,ink,12,'left');
  // where this load sits: on the straight line, on the plastic curve, or broken
  const sNow=r.s*grow; let px, py;
  if(sNow<=p.sy*1e6){ px=X(sNow/(p.Y*1e9)); py=Yp(sNow); }
  else if(sNow<1.4*p.sy*1e6){ const u=1-Math.sqrt(Math.max(1-(sNow/(p.sy*1e6)-1)/0.4,0)); px=X(el+3*el*u); py=Yp(sNow); }
  else { px=X(4*el); py=Yp(1.4*p.sy*1e6); }
  c.fillStyle=THEME.force; c.beginPath(); c.arc(px,py,9,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke();
  label(c,'σ = '+sci(sNow)+' N/m²',px+16,py-20,THEME.force,12,'left');
  c.save(); c.font='800 13px '+CF; c.fillStyle=ink; c.textAlign='center'; c.textBaseline='top'; c.fillText(tx('c.strain'),gx+gw/2,gy+12,gw);
  c.translate(gx-24,gy-gh/2); c.rotate(-Math.PI/2); c.fillText(tx('c.stress'),0,-10,gh); c.restore();
  label(c,tx('c.elastic'),X(el*0.5)+40,Yp(p.sy*0.5e6)+20,THEME.vel,12,'left'); label(c,tx('c.plastic'),X(2.5*el),Yp(1.33*p.sy*1e6)-26,THEME.fric,12);
  readout(c,r.mo===1?['F ÷ A = '+sci(r.s)+' N/m²','θ = (F ÷ A) ÷ G = '+sci(r.e),'Δx = θL = '+lf(r.dL)]:r.mo===2?['p = F ÷ A = '+sci(r.s)+' N/m²','ΔV/V = p ÷ B = '+sci(r.e),'ΔV = '+sci(r.dV*1e6)+' mL']:['σ = F ÷ A = '+sci(r.s)+' N/m²','ε = σ ÷ Y = '+sci(r.e),'ΔL = εL = '+lf(r.dL)],W-340,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{L:fmt(p.L),d:fmt(p.d),Y:fmt(p.Y),F:fmt(p.F)}),
    steps:[`A = π(d ÷ 2)² = π × (${fmt(p.d/2000,5)} m)² = ${sci(r.A)} m²`,`σ = F ÷ A = ${fmt(p.F)} ÷ ${sci(r.A)} = ${sci(r.s)} N/m²`,`ε = σ ÷ Y = ${sci(r.s)} ÷ ${sci(p.Y*1e9)} = ${sci(r.e)}`,`ΔL = εL = ${sci(r.e)} × ${fmt(p.L)}`],
    ans:`σ = ${sci(r.s)} N/m², ε = ${sci(r.e)}, ΔL = ${lf(r.dL)}`};
  const A=pick([1,2,4,5]), m=pick([10,20,40,50]), L2=pick([1,2,3]), dl2=m*G*L2/(A*1e-6*2e11);
  const q2={q:tx('q2',{A,m,L:L2}),steps:[`F = mg = ${m} × 9.8 = ${fmt(m*G)} N`,`ΔL = FL ÷ (AY) = ${fmt(m*G)} × ${L2} ÷ (${A} × 10⁻⁶ × 2 × 10¹¹)`],ans:`ΔL = ${lf(dl2)}`};
  const L3=pick([1,2,3]), A3=pick([1,2]), F3=pick([100,200,400]), d3=pick([0.5,1,2]), Y3=F3*L3/(A3*1e-6*d3*1e-3);
  const q3={q:tx('q3',{L:L3,A:A3,F:F3,dl:d3}),steps:['Y = (F ÷ A) ÷ (ΔL ÷ L) = FL ÷ (AΔL)',`Y = ${F3} × ${L3} ÷ (${A3} × 10⁻⁶ × ${d3} × 10⁻³)`],ans:`Y = ${sci(Y3)} N/m²`};
  const s4=pick([200,250,300]), d4=pick([2,4,6]), A4=Math.PI*d4*d4/4;
  const q4={q:tx('q4',{s:s4,d:d4}),steps:[`A = π × (${d4} ÷ 2)² = ${fmt(A4)} mm² = ${sci(A4*1e-6)} m²`,`F = σ × A = ${s4} × 10⁶ × ${sci(A4*1e-6)}`],ans:`F = ${sci(s4*A4)} N`};
  if(r.mo===1){ cur.q=tx('q1s',{L:fmt(p.L),d:fmt(p.d),Y:fmt(p.Y),F:fmt(p.F)}); cur.steps=[cur.steps[0],`F ÷ A = ${fmt(p.F)} ÷ ${sci(r.A)} = ${sci(r.s)} N/m²`,`θ = (F ÷ A) ÷ G = ${sci(r.s)} ÷ ${sci(p.Y*1e9)} = ${sci(r.e)}`,`Δx = θL = ${sci(r.e)} × ${fmt(p.L)}`]; cur.ans=`θ = ${sci(r.e)}, Δx = ${lf(r.dL)}`; }
  if(r.mo===2){ cur.q=tx('q1b',{L:fmt(p.L),d:fmt(p.d),Y:fmt(p.Y),F:fmt(p.F)}); cur.steps=[cur.steps[0],`p = F ÷ A = ${fmt(p.F)} ÷ ${sci(r.A)} = ${sci(r.s)} N/m²`,`ΔV/V = p ÷ B = ${sci(r.s)} ÷ ${sci(p.Y*1e9)} = ${sci(r.e)}`,`ΔV = (ΔV/V) × A × L = ${sci(r.e)} × ${sci(r.A)} × ${fmt(p.L)}`]; cur.ans=`ΔV/V = ${sci(r.e)}, ΔV = ${sci(r.dV*1e6)} mL`; }
  const d5=pick([1,2,4]), l5=pick([1,2,4]), L5=2, dd5=d5*NU*l5*1e-3/L5;
  const q5={q:tx('q5',{d:d5,l:l5,L:L5}),steps:[`ΔL ÷ L = ${l5} × 10⁻³ ÷ ${L5} = ${sci(l5*1e-3/L5)}`,`Δd ÷ d = ν × (ΔL ÷ L) = 0.3 × ${sci(l5*1e-3/L5)} = ${sci(NU*l5*1e-3/L5)}`,`Δd = ${d5} mm × ${sci(NU*l5*1e-3/L5)}`],ans:`Δd = ${lf(dd5*1e-3)}`};
  const F6=pick([100,200,500]), l6=pick([1,2,4]), L6=pick([1,2]), U6=0.5*F6*l6*1e-3;
  const q6={q:tx('q6',{F:F6,l:l6,L:L6}),steps:['U = ½ × F × ΔL',`U = ½ × ${F6} × ${l6} × 10⁻³ = ${sci(U6)} J`,`u = U ÷ (A × L) = ${sci(U6)} ÷ (10⁻⁶ × ${L6})`],ans:`U = ${sci(U6)} J, u = ${sci(U6/(1e-6*L6))} J/m³`};
  const A7=pick([25,50,100]), F7=pick([500,1000,2000]), h7=pick([5,10]), x7=pick([0.1,0.2,0.5]), G7=(F7/(A7*1e-4))/(x7*1e-3/(h7*1e-2));
  const q7={q:tx('q7',{A:A7,F:F7,h:h7,x:x7}),steps:[`F ÷ A = ${F7} ÷ (${A7} × 10⁻⁴) = ${sci(F7/(A7*1e-4))} N/m²`,`θ = Δx ÷ h = ${x7} × 10⁻³ ÷ (${h7} × 10⁻²) = ${sci(x7*1e-3/(h7*1e-2))}`,'G = (F ÷ A) ÷ θ'],ans:`G = ${sci(G7)} N/m²`};
  const p8=pick([11,22,44]), V8=pick([1,2,5]);
  const q8={q:tx('q8',{p:p8,V:V8}),steps:[`ΔV ÷ V = p ÷ B = ${p8} × 10⁶ ÷ (2.2 × 10⁹) = ${sci(p8/2200)}`,`ΔV = ${sci(p8/2200)} × ${V8} × 1000 mL`],ans:`ΔV = ${fmt(p8/2200*V8*1000)} mL`};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
parse(q,nums,setP,x){
  const f=x.byKind('force'); if(f[0]) setP('F',f[0].v*f[0].f);
  else { const ms=x.byKind('mass'); if(ms[0]){ const F=ms[0].v*ms[0].f*G; setP('F',F,tx('u.mass',{m:fmt(ms[0].v*ms[0].f),F:fmt(F)})); } }
  const ls=x.byKind('length'); if(ls[0]) setP('L',ls[0].v*ls[0].f);
  let m; MM_RE.lastIndex=0; if((m=MM_RE.exec(q))){ setP('d',+m[1]); nums.filter(n=>!n.kind&&n.v===+m[1]).forEach(n=>n.kind='used'); }
  if((m=q.match(GPA_RE))){ setP('Y',+m[1]); nums.filter(n=>!n.kind&&n.v===+m[1]).forEach(n=>n.kind='used'); }
  if(x.has(q,x.KW.mshear)) setP('mo',MO[1],tx('u.shear')); else if(x.has(q,x.KW.mbulk)) setP('mo',MO[2],tx('u.bulk'));
  if((m=q.match(MPA_RE))){ setP('sy',+m[1]); nums.filter(n=>!n.kind&&n.v===+m[1]).forEach(n=>n.kind='used'); }
},
tests:[
  ["en","lift cable: steel wire 40 m long, 10 mm thick, Young's modulus 200 GPa, carries 9800 N. Stress and strain?","lift",{"F":9800,"L":40,"d":10,"Y":200}],
  ["en","bridge steel rod 10 m long, diameter 40 mm, load 200 kN: stress, strain and elongation, elastic limit 250 MPa","bridge",{"F":200000,"L":10,"d":40,"sy":250}],
  ["en","rubber band vs steel wire: young's modulus of rubber 0.02 GPa, 5 N load, 0.1 m long, 2 mm thick","rubber",{"F":5,"L":0.1,"d":2,"Y":0.02}],
  ["en","stress in a thigh bone under 2000 N, 25 mm wide, 0.45 m long","bone",{"F":2000,"d":25,"L":0.45}],
  ["es","módulo de Young: cable de ascensor de 40 m y 10 mm con 9800 N","lift",{"F":9800,"L":40,"d":10}],
  ["hi","यंग प्रत्यास्थता गुणांक: रबर बैंड 5 न्यूटन, 2 मिमी मोटा","rubber",{"F":5,"d":2}],
  ["te","యంగ్ గుణకం: వంతెన ఉక్కు కడ్డీ 10 మీటర్ పొడవు, 40 మి.మీ వ్యాసం","bridge",{"L":10,"d":40}],
  ["ta","தகைவு, திரிபு: தொடை எலும்பு 2000 நியூட்டன்","bone",{"F":2000}],
  ["kn","ಯಂಗ್ ಗುಣಾಂಕ: ಲಿಫ್ಟ್ ಕೇಬಲ್ 40 ಮೀಟರ್, 9800 ನ್ಯೂಟನ್","lift",{"L":40,"F":9800}],
  ["en","shear modulus: a steel bolt 0.02 m long and 10 mm thick takes a sideways force of 10000 N","bolt",{"F":10000,"L":0.02,"d":10,"mo":"G: θ"}],
  ["en","bulk modulus: oil column 0.3 m tall in a hydraulic press, piston 50 mm wide, 50000 N, B = 2 GPa","press",{"F":50000,"L":0.3,"d":50,"Y":2,"mo":"B: ΔV/V"}],
  ["es","módulo de cizalla: un perno de acero de 0.02 m y 10 mm de grosor con una fuerza lateral de 10000 N","bolt",{"F":10000,"L":0.02,"d":10,"mo":"G: θ"}],
  ["es","módulo de compresibilidad: columna de aceite de 0.3 m en una prensa, pistón de 50 mm, 50000 N","press",{"F":50000,"L":0.3,"d":50,"mo":"B: ΔV/V"}],
  ["hi","अपरूपण गुणांक: 10 मिमी मोटा स्टील बोल्ट, 10000 न्यूटन पार्श्व बल","bolt",{"d":10,"F":10000,"mo":"G: θ"}],
  ["hi","आयतन प्रत्यास्थता गुणांक: प्रेस में तेल, पिस्टन 50 मिमी, 50000 न्यूटन","press",{"d":50,"F":50000,"mo":"B: ΔV/V"}],
  ["te","విమోటన గుణకం: 10 మి.మీ ఉక్కు బోల్ట్ పై 10000 న్యూటన్ పక్క బలం","bolt",{"d":10,"F":10000,"mo":"G: θ"}],
  ["te","ఘనపరిమాణ గుణకం: ప్రెస్‌లో నూనె, ముషలకం 50 మి.మీ, 50000 న్యూటన్","press",{"d":50,"F":50000,"mo":"B: ΔV/V"}],
  ["ta","விறைப்புக் குணகம்: 10 மி.மீ எஃகு மரை மீது 10000 நியூட்டன் பக்க விசை","bolt",{"d":10,"F":10000,"mo":"G: θ"}],
  ["ta","பருமக் குணகம்: அழுத்தியில் எண்ணெய், உந்துதண்டு 50 மி.மீ, 50000 நியூட்டன்","press",{"d":50,"F":50000,"mo":"B: ΔV/V"}],
  ["kn","ಆಕಾರ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಗುಣಾಂಕ: 10 ಮಿ.ಮೀ ಉಕ್ಕಿನ ಬೋಲ್ಟ್ ಮೇಲೆ 10000 ನ್ಯೂಟನ್ ಪಾರ್ಶ್ವ ಬಲ","bolt",{"d":10,"F":10000,"mo":"G: θ"}],
  ["kn","ಗಾತ್ರ ಗುಣಾಂಕ: ಒತ್ತುಯಂತ್ರದಲ್ಲಿ ಎಣ್ಣೆ, ಪಿಸ್ಟನ್ 50 ಮಿ.ಮೀ, 50000 ನ್ಯೂಟನ್","press",{"d":50,"F":50000,"mo":"B: ΔV/V"}]
],
i18n:{
 en:{
  "name":"Stress, Strain & Young's Modulus",
  "fsub":"stress σ = F ÷ A, strain ε = ΔL ÷ L; below the elastic limit stress ÷ strain is a constant of the material, Young's modulus Y",
  "idea":"The same load stretches a thin wire more than a thick one, so engineers compare loads per unit area (stress) and stretch per unit length (strain). Up to the elastic limit strain grows in step with stress and the material springs back; their ratio, Young's modulus, tells how stiff the material is. Beyond the limit it stays stretched, and finally breaks.",
  "p.F":"load F","p.L":"original length L","p.d":"diameter d","p.sy":"elastic limit (stress)",
  "ex.lift":"🛗 Lift cable stretch","ex.bridge":"🌉 Bridge steel rods","ex.rubber":"🪢 Rubber band vs steel wire","ex.bone":"🦴 Bone under load",
  "v.A":"cross-section area A","v.s":"stress σ = F ÷ A","v.e":"strain ε = ΔL ÷ L","v.dL":"extension ΔL","v.Fmax":"largest load within the elastic limit","v.k":"stiffness k = YA ÷ L",
  "t1":"σ = F ÷ A = {F} N ÷ {A} m² = {s} N/m². Strain ε = σ ÷ Y = {e}, so the {L} m piece changes length by ΔL = εL = {dL}.",
  "t2":"The stress is {pct}% of the elastic limit, so the material springs back fully when the load is removed. It can take up to {Fmax} N and still be elastic.",
  "t2over":"The stress is {pct}% of the elastic limit ({sy} N/m²): the material is now permanently deformed and stress ÷ strain is no longer Y. Keep the load below {Fmax} N.",
  "t3":"Ask: what if the diameter were doubled? The area becomes 4 times bigger, so the stress and the stretch drop to a quarter: ΔL = {dl}.",
  "t4.lift":"The cable stretches {dL}, which is why a lift dips a little as people step in. Lift ropes are built with a large safety factor; here the stress is {sf} times below the limit.",
  "t4.bridge":"Bridge rods are designed so the stress stays well under the elastic limit even with heavy traffic, so they always spring back. Here the safety factor is {sf}.",
  "t4.rubber":"Rubber has a tiny Young's modulus, so it stretches a lot ({dL}); a steel wire of the same size with the same load would stretch only {st}. Rubber is only roughly linear.",
  "t4.bone":"Bone is squeezed, not stretched: it shortens by {dL}. Its Young's modulus is about a tenth of steel's, and here the stress is {sf} times below its limit.",
  "t4.over":"Past the elastic limit a cable, rod or bone does not return to its length. Real designs keep the stress far below it, so this load is unsafe.",
  "q1":"On the board: a {L} m long rod of diameter {d} mm, with Y = {Y} × 10⁹ N/m², carries {F} N. Find the stress, the strain and the change in length.",
  "q2":"A steel wire (Y = 2 × 10¹¹ N/m²) is {L} m long with a cross-section of {A} mm². A {m} kg mass hangs from it. How much does it stretch?",
  "q3":"A wire {L} m long with a cross-section of {A} mm² stretches {dl} mm under {F} N. Find Young's modulus.",
  "q4":"The elastic limit of a steel is {s} × 10⁶ N/m². What is the largest load a {d} mm wire can carry and still spring back?",
  "u.mass":"{m} kg → load F = mg = {F} N",
  "c.exag":"(drawn larger)","c.perm":"beyond the elastic limit","c.broke":"breaks!","c.rubber":"rubber","c.steel":"steel",
  "c.limit":"elastic limit","c.strain":"strain ε","c.stress":"stress σ","c.elastic":"elastic","c.plastic":"plastic",
  "p.Y":"modulus: Young Y, shear G or bulk B","p.mo":"kind of strain","ex.bolt":"🔩 Bolt in shear","ex.press":"🛢️ Oil squeezed in a hydraulic press","v.ss":"shear stress F ÷ A","v.th":"shear strain θ","v.dx":"sideways shift Δx","v.p":"pressure p = F ÷ A","v.dVV":"volume strain ΔV/V","v.V":"volume V = A × L","v.dV":"volume change ΔV","v.kc":"compressibility 1/B","v.dd":"diameter shrinks by (ν = 0.3)","v.U":"stored energy U = ½FΔL","t5":"The stress–strain curve: up to the proportional limit stress ∝ strain (Hooke's law, the slope is Y). Past the elastic limit (yield point) the material stays deformed; the top of the curve is the ultimate strength, then it fractures. Ductile metals have a long plastic part; brittle ones like glass break soon after the limit.","t6":"Poisson's ratio ν = lateral strain ÷ longitudinal strain. As this {d} mm rod stretches it also gets thinner: with ν ≈ 0.3 its diameter shrinks by {dd}.","t7":"Elastic potential energy stored: U = ½ × F × extension = {U} J, which is u = ½ × stress × strain = {u} J/m³ in every cubic metre.","s1":"Shear: the force {F} N acts along a face of area {A} m², so the shear stress F ÷ A = {s} N/m². The face slides by Δx = {dx}: shear strain θ = Δx ÷ L = {e} rad.","s2":"Shear modulus (modulus of rigidity) G = shear stress ÷ shear strain. For steel G ≈ 80 × 10⁹ N/m², about 0.4 of Y: solids give way to sliding more easily than to stretching.","s3":"Ask: why can't a liquid keep its shape? (A liquid has no shear modulus: G = 0, so any sideways push makes it flow.)","b1":"Bulk: the piston presses with p = F ÷ A = {s} N/m², and the liquid feels this pressure on every side. Its volume strain ΔV/V = p ÷ B = {e}, so the volume falls by {dV} mL.","b2":"Bulk modulus B = −p ÷ (ΔV/V); compressibility = 1/B. Water B ≈ 2.2 × 10⁹ N/m², steel ≈ 1.6 × 10¹¹, air only about 10⁵: gases are the easiest to squeeze.","b3":"Ask: why do hydraulic brakes use oil and not air? (Oil's large B means its volume hardly changes, so the push on the pedal passes straight to the wheels.)","t4.bolt":"A bolt joining two plates is cut sideways (shear) when the plates slide. Here the shear stress is {sf} times below the limit, so the bolt springs back.","t4.press":"The oil column is squeezed by only {dL}; that tiny change is why a hydraulic press or brake feels solid.","q1s":"On the board: a {L} m tall block of cross-section diameter {d} mm with G = {Y} × 10⁹ N/m² is pushed sideways by {F} N. Find the shear stress, the shear strain and the shift Δx.","q1b":"On the board: a piston of diameter {d} mm presses {F} N on a {L} m column of liquid with B = {Y} × 10⁹ N/m². Find the pressure, the volume strain and ΔV.","q5":"A steel wire {L} m long and {d} mm thick stretches by {l} mm. Poisson's ratio is 0.3. By how much does its diameter decrease?","q6":"A wire 1 mm² in cross-section and {L} m long stretches {l} mm under a load of {F} N. Find the elastic energy stored and the energy per unit volume.","q7":"A rubber pad has a top face of {A} cm² and is {h} cm thick. A sideways force of {F} N shifts its top face by {x} mm. Find the shear modulus.","q8":"Water (B = 2.2 × 10⁹ N/m²) is taken deep into the sea, where the extra pressure is {p} × 10⁶ N/m². By how much does {V} L of it shrink?","u.shear":"shear: modulus of rigidity G","u.bulk":"bulk: volume strain"
 },
 es:{
  "name":"Esfuerzo, deformación y módulo de Young",
  "fsub":"esfuerzo σ = F ÷ A, deformación unitaria ε = ΔL ÷ L; por debajo del límite elástico esfuerzo ÷ deformación es una constante del material, el módulo de Young Y",
  "idea":"La misma carga estira más un alambre fino que uno grueso, por eso se compara la carga por unidad de área (esfuerzo) y el estiramiento por unidad de longitud (deformación unitaria). Hasta el límite elástico ambos crecen a la par y el material recupera su forma; su cociente, el módulo de Young, indica lo rígido que es. Más allá del límite queda estirado y al final se rompe.",
  "p.F":"carga F","p.L":"longitud inicial L","p.d":"diámetro d","p.sy":"límite elástico (esfuerzo)",
  "ex.lift":"🛗 Cable de ascensor","ex.bridge":"🌉 Barras de acero de un puente","ex.rubber":"🪢 Goma elástica frente a alambre de acero","ex.bone":"🦴 Hueso bajo carga",
  "v.A":"área de la sección A","v.s":"esfuerzo σ = F ÷ A","v.e":"deformación unitaria ε = ΔL ÷ L","v.dL":"alargamiento ΔL","v.Fmax":"carga máxima dentro del límite elástico","v.k":"rigidez k = YA ÷ L",
  "t1":"σ = F ÷ A = {F} N ÷ {A} m² = {s} N/m². Deformación ε = σ ÷ Y = {e}, así que la pieza de {L} m cambia su longitud ΔL = εL = {dL}.",
  "t2":"El esfuerzo es el {pct}% del límite elástico, así que el material recupera su forma al quitar la carga. Aguanta hasta {Fmax} N sin dejar de ser elástico.",
  "t2over":"El esfuerzo es el {pct}% del límite elástico ({sy} N/m²): el material queda deformado para siempre y esfuerzo ÷ deformación ya no es Y. Mantén la carga por debajo de {Fmax} N.",
  "t3":"Pregunta: ¿y si el diámetro fuera el doble? El área se hace 4 veces mayor, así que el esfuerzo y el alargamiento bajan a la cuarta parte: ΔL = {dl}.",
  "t4.lift":"El cable se estira {dL}; por eso un ascensor baja un poco cuando entra gente. Los cables de ascensor llevan un gran factor de seguridad: aquí el esfuerzo está {sf} veces por debajo del límite.",
  "t4.bridge":"Las barras de un puente se diseñan para que el esfuerzo quede muy por debajo del límite elástico incluso con mucho tráfico, así siempre recuperan su forma. Aquí el factor de seguridad es {sf}.",
  "t4.rubber":"La goma tiene un módulo de Young pequeñísimo, así que se estira mucho ({dL}); un alambre de acero del mismo tamaño y con la misma carga se estiraría solo {st}. La goma es lineal solo de forma aproximada.",
  "t4.bone":"El hueso se comprime, no se estira: se acorta {dL}. Su módulo de Young es una décima parte del acero, y aquí el esfuerzo está {sf} veces por debajo de su límite.",
  "t4.over":"Pasado el límite elástico, un cable, una barra o un hueso no vuelve a su longitud. Los diseños reales mantienen el esfuerzo muy por debajo, así que esta carga no es segura.",
  "q1":"En la pizarra: una barra de {L} m de largo y {d} mm de diámetro, con Y = {Y} × 10⁹ N/m², soporta {F} N. Halla el esfuerzo, la deformación unitaria y el cambio de longitud.",
  "q2":"Un alambre de acero (Y = 2 × 10¹¹ N/m²) mide {L} m y tiene una sección de {A} mm². De él cuelga una masa de {m} kg. ¿Cuánto se estira?",
  "q3":"Un alambre de {L} m con una sección de {A} mm² se estira {dl} mm con {F} N. Halla el módulo de Young.",
  "q4":"El límite elástico de un acero es {s} × 10⁶ N/m². ¿Cuál es la carga máxima que puede soportar un alambre de {d} mm y seguir recuperando su forma?",
  "u.mass":"{m} kg → carga F = mg = {F} N",
  "c.exag":"(dibujado mayor)","c.perm":"más allá del límite elástico","c.broke":"¡se rompe!","c.rubber":"goma","c.steel":"acero",
  "c.limit":"límite elástico","c.strain":"deformación ε","c.stress":"esfuerzo σ","c.elastic":"elástico","c.plastic":"plástico",
  "p.Y":"módulo: Young Y, cizalla G o volumen B","p.mo":"tipo de deformación","ex.bolt":"🔩 Perno a cizalla","ex.press":"🛢️ Aceite comprimido en una prensa hidráulica","v.ss":"esfuerzo cortante F ÷ A","v.th":"deformación de cizalla θ","v.dx":"desplazamiento lateral Δx","v.p":"presión p = F ÷ A","v.dVV":"deformación de volumen ΔV/V","v.V":"volumen V = A × L","v.dV":"cambio de volumen ΔV","v.kc":"compresibilidad 1/B","v.dd":"el diámetro se reduce (ν = 0.3)","v.U":"energía almacenada U = ½FΔL","t5":"La curva esfuerzo–deformación: hasta el límite de proporcionalidad el esfuerzo ∝ deformación (ley de Hooke, la pendiente es Y). Pasado el límite elástico (punto de fluencia) el material queda deformado; la cima de la curva es la resistencia última y luego se fractura. Los metales dúctiles tienen una larga parte plástica; los frágiles como el vidrio se rompen poco después del límite.","t6":"Coeficiente de Poisson ν = deformación lateral ÷ deformación longitudinal. Al estirarse, esta barra de {d} mm también adelgaza: con ν ≈ 0.3 su diámetro se reduce en {dd}.","t7":"Energía potencial elástica almacenada: U = ½ × F × alargamiento = {U} J, es decir u = ½ × esfuerzo × deformación = {u} J/m³ en cada metro cúbico.","s1":"Cizalla: la fuerza {F} N actúa a lo largo de una cara de área {A} m², así que el esfuerzo cortante F ÷ A = {s} N/m². La cara se desliza Δx = {dx}: deformación θ = Δx ÷ L = {e} rad.","s2":"Módulo de cizalla (de rigidez) G = esfuerzo cortante ÷ deformación de cizalla. Para el acero G ≈ 80 × 10⁹ N/m², unas 0.4 veces Y: los sólidos ceden más al deslizamiento que al estiramiento.","s3":"Pregunta: ¿por qué un líquido no conserva su forma? (Un líquido no tiene módulo de cizalla: G = 0, y cualquier empuje lateral lo hace fluir.)","b1":"Volumen: el pistón presiona con p = F ÷ A = {s} N/m², y el líquido siente esa presión por todos lados. Su deformación de volumen ΔV/V = p ÷ B = {e}, así que el volumen baja {dV} mL.","b2":"Módulo de compresibilidad B = −p ÷ (ΔV/V); compresibilidad = 1/B. Agua B ≈ 2.2 × 10⁹ N/m², acero ≈ 1.6 × 10¹¹, aire solo unos 10⁵: los gases son los más fáciles de comprimir.","b3":"Pregunta: ¿por qué los frenos hidráulicos usan aceite y no aire? (El gran B del aceite hace que su volumen casi no cambie, y el empuje del pedal llega directo a las ruedas.)","t4.bolt":"Un perno que une dos placas se corta de lado (cizalla) cuando las placas se deslizan. Aquí el esfuerzo cortante está {sf} veces por debajo del límite, así que el perno se recupera.","t4.press":"La columna de aceite se comprime solo {dL}; ese cambio diminuto es el motivo de que una prensa o un freno hidráulico se sientan firmes.","q1s":"En la pizarra: un bloque de {L} m de alto, con sección de diámetro {d} mm y G = {Y} × 10⁹ N/m², recibe un empuje lateral de {F} N. Halla el esfuerzo cortante, la deformación de cizalla y el desplazamiento Δx.","q1b":"En la pizarra: un pistón de {d} mm de diámetro presiona con {F} N una columna de líquido de {L} m con B = {Y} × 10⁹ N/m². Halla la presión, la deformación de volumen y ΔV.","q5":"Un alambre de acero de {L} m y {d} mm de grosor se estira {l} mm. El coeficiente de Poisson es 0.3. ¿Cuánto disminuye su diámetro?","q6":"Un alambre de 1 mm² de sección y {L} m de largo se estira {l} mm con una carga de {F} N. Halla la energía elástica almacenada y la energía por unidad de volumen.","q7":"Una almohadilla de goma tiene una cara superior de {A} cm² y {h} cm de grosor. Una fuerza lateral de {F} N desplaza su cara superior {x} mm. Halla el módulo de cizalla.","q8":"Se lleva agua (B = 2.2 × 10⁹ N/m²) a lo hondo del mar, donde la presión extra es {p} × 10⁶ N/m². ¿Cuánto se contraen {V} L de ella?","u.shear":"cizalla: módulo de rigidez G","u.bulk":"volumen: deformación de volumen"
 },
 hi:{
  "name":"प्रतिबल, विकृति और यंग प्रत्यास्थता गुणांक",
  "fsub":"प्रतिबल σ = F ÷ A, विकृति ε = ΔL ÷ L; प्रत्यास्थता सीमा के भीतर प्रतिबल ÷ विकृति पदार्थ का नियतांक है, यंग गुणांक Y",
  "idea":"एक ही भार पतले तार को मोटे तार से अधिक खींचता है, इसलिए प्रति एकांक क्षेत्रफल भार (प्रतिबल) और प्रति एकांक लंबाई खिंचाव (विकृति) की तुलना की जाती है। प्रत्यास्थता सीमा तक दोनों साथ बढ़ते हैं और पदार्थ वापस पहले जैसा हो जाता है; उनका अनुपात, यंग गुणांक, बताता है पदार्थ कितना कठोर है। सीमा के पार वह खिंचा रह जाता है और अंत में टूट जाता है।",
  "p.F":"भार F","p.L":"मूल लंबाई L","p.d":"व्यास d","p.sy":"प्रत्यास्थता सीमा (प्रतिबल)",
  "ex.lift":"🛗 लिफ़्ट की केबल का खिंचाव","ex.bridge":"🌉 पुल की स्टील की छड़ें","ex.rubber":"🪢 रबर बैंड बनाम स्टील का तार","ex.bone":"🦴 भार के नीचे हड्डी",
  "v.A":"अनुप्रस्थ काट क्षेत्रफल A","v.s":"प्रतिबल σ = F ÷ A","v.e":"विकृति ε = ΔL ÷ L","v.dL":"लंबाई में परिवर्तन ΔL","v.Fmax":"प्रत्यास्थता सीमा में अधिकतम भार","v.k":"कठोरता k = YA ÷ L",
  "t1":"σ = F ÷ A = {F} N ÷ {A} m² = {s} N/m²। विकृति ε = σ ÷ Y = {e}, इसलिए {L} m का टुकड़ा ΔL = εL = {dL} बदलता है।",
  "t2":"प्रतिबल प्रत्यास्थता सीमा का {pct}% है, इसलिए भार हटाने पर पदार्थ पूरी तरह वापस आ जाता है। यह {Fmax} N तक सह सकता है और प्रत्यास्थ रहता है।",
  "t2over":"प्रतिबल प्रत्यास्थता सीमा ({sy} N/m²) का {pct}% है: पदार्थ अब स्थायी रूप से विकृत है और प्रतिबल ÷ विकृति अब Y नहीं। भार {Fmax} N से कम रखें।",
  "t3":"पूछिए: व्यास दोगुना हो तो? क्षेत्रफल 4 गुना हो जाता है, इसलिए प्रतिबल और खिंचाव एक-चौथाई: ΔL = {dl}।",
  "t4.lift":"केबल {dL} खिंचती है, इसीलिए लोगों के चढ़ने पर लिफ़्ट थोड़ी नीचे आती है। लिफ़्ट की रस्सियाँ बड़े सुरक्षा गुणांक से बनती हैं; यहाँ प्रतिबल सीमा से {sf} गुना कम है।",
  "t4.bridge":"पुल की छड़ें ऐसे बनाई जाती हैं कि भारी यातायात में भी प्रतिबल प्रत्यास्थता सीमा से बहुत कम रहे, ताकि वे हमेशा वापस आ जाएँ। यहाँ सुरक्षा गुणांक {sf} है।",
  "t4.rubber":"रबर का यंग गुणांक बहुत छोटा है, इसलिए वह बहुत खिंचता है ({dL}); उसी आकार और भार वाला स्टील का तार केवल {st} खिंचता। रबर केवल लगभग रैखिक है।",
  "t4.bone":"हड्डी खिंचती नहीं, दबती है: वह {dL} छोटी होती है। उसका यंग गुणांक स्टील का लगभग दसवाँ भाग है, और यहाँ प्रतिबल उसकी सीमा से {sf} गुना कम है।",
  "t4.over":"प्रत्यास्थता सीमा के पार केबल, छड़ या हड्डी अपनी लंबाई में वापस नहीं आती। असली डिज़ाइन में प्रतिबल इससे बहुत कम रखा जाता है, इसलिए यह भार असुरक्षित है।",
  "q1":"बोर्ड पर: {L} m लंबी, {d} mm व्यास की छड़, Y = {Y} × 10⁹ N/m², {F} N भार उठाती है। प्रतिबल, विकृति और लंबाई में परिवर्तन ज्ञात करें।",
  "q2":"स्टील का तार (Y = 2 × 10¹¹ N/m²) {L} m लंबा है और अनुप्रस्थ काट {A} mm² है। उससे {m} kg द्रव्यमान लटका है। वह कितना खिंचेगा?",
  "q3":"{L} m लंबा, {A} mm² अनुप्रस्थ काट वाला तार {F} N से {dl} mm खिंचता है। यंग गुणांक ज्ञात करें।",
  "q4":"एक स्टील की प्रत्यास्थता सीमा {s} × 10⁶ N/m² है। {d} mm का तार अधिकतम कितना भार उठाकर भी वापस आ सकता है?",
  "u.mass":"{m} kg → भार F = mg = {F} N",
  "c.exag":"(बड़ा दिखाया)","c.perm":"प्रत्यास्थता सीमा के पार","c.broke":"टूट गया!","c.rubber":"रबर","c.steel":"स्टील",
  "c.limit":"प्रत्यास्थता सीमा","c.strain":"विकृति ε","c.stress":"प्रतिबल σ","c.elastic":"प्रत्यास्थ","c.plastic":"सुघट्य",
  "p.Y":"गुणांक: यंग Y, अपरूपण G या आयतन B","p.mo":"विकृति का प्रकार","ex.bolt":"🔩 अपरूपण में बोल्ट","ex.press":"🛢️ द्रवचालित प्रेस में दबा तेल","v.ss":"अपरूपण प्रतिबल F ÷ A","v.th":"अपरूपण विकृति θ","v.dx":"बगल में खिसकाव Δx","v.p":"दाब p = F ÷ A","v.dVV":"आयतन विकृति ΔV/V","v.V":"आयतन V = A × L","v.dV":"आयतन में परिवर्तन ΔV","v.kc":"संपीड्यता 1/B","v.dd":"व्यास में कमी (ν = 0.3)","v.U":"संचित ऊर्जा U = ½FΔL","t5":"प्रतिबल–विकृति वक्र: आनुपातिक सीमा तक प्रतिबल ∝ विकृति (हुक का नियम, ढाल Y है)। प्रत्यास्थता सीमा (पराभव बिंदु) के बाद पदार्थ विकृत ही रहता है; वक्र का शिखर चरम सामर्थ्य है, फिर वह टूट जाता है। तन्य धातुओं में लंबा सुघट्य भाग होता है; काँच जैसे भंगुर पदार्थ सीमा के तुरंत बाद टूटते हैं।","t6":"पॉयसन अनुपात ν = पार्श्व विकृति ÷ अनुदैर्घ्य विकृति। खिंचने पर यह {d} mm की छड़ पतली भी होती है: ν ≈ 0.3 से इसका व्यास {dd} घटता है।","t7":"संचित प्रत्यास्थ स्थितिज ऊर्जा: U = ½ × F × प्रसार = {U} J, अर्थात हर घन मीटर में u = ½ × प्रतिबल × विकृति = {u} J/m³।","s1":"अपरूपण: बल {F} N क्षेत्रफल {A} m² वाले फलक के अनुदिश लगता है, इसलिए अपरूपण प्रतिबल F ÷ A = {s} N/m²। फलक Δx = {dx} खिसकता है: अपरूपण विकृति θ = Δx ÷ L = {e}।","s2":"अपरूपण गुणांक (दृढ़ता गुणांक) G = अपरूपण प्रतिबल ÷ अपरूपण विकृति। स्टील के लिए G ≈ 80 × 10⁹ N/m², Y का लगभग 0.4: ठोस खिंचने की अपेक्षा खिसकने में अधिक आसानी से झुकते हैं।","s3":"पूछिए: द्रव अपना आकार क्यों नहीं रख पाता? (द्रव का अपरूपण गुणांक नहीं होता: G = 0, इसलिए कोई भी बगल का धक्का उसे बहा देता है।)","b1":"आयतन: पिस्टन p = F ÷ A = {s} N/m² से दबाता है, और द्रव यह दाब हर ओर अनुभव करता है। उसकी आयतन विकृति ΔV/V = p ÷ B = {e}, तो आयतन {dV} mL घटता है।","b2":"आयतन प्रत्यास्थता गुणांक B = −p ÷ (ΔV/V); संपीड्यता = 1/B। पानी B ≈ 2.2 × 10⁹ N/m², स्टील ≈ 1.6 × 10¹¹, वायु केवल लगभग 10⁵: गैसों को दबाना सबसे आसान है।","b3":"पूछिए: द्रवचालित ब्रेक में वायु के बजाय तेल क्यों? (तेल का बड़ा B होने से उसका आयतन लगभग नहीं बदलता, इसलिए पैडल का धक्का सीधे पहियों तक पहुँचता है।)","t4.bolt":"दो प्लेटों को जोड़ने वाला बोल्ट प्लेटें खिसकने पर बगल से कटता है (अपरूपण)। यहाँ अपरूपण प्रतिबल सीमा से {sf} गुना कम है, इसलिए बोल्ट वापस लौट आता है।","t4.press":"तेल का स्तंभ केवल {dL} दबता है; यही छोटा परिवर्तन द्रवचालित प्रेस या ब्रेक को ठोस जैसा बनाता है।","q1s":"बोर्ड पर: {L} m ऊँचे, {d} mm व्यास के अनुप्रस्थ काट वाले गुटके (G = {Y} × 10⁹ N/m²) को {F} N से बगल में धकेला जाता है। अपरूपण प्रतिबल, अपरूपण विकृति और खिसकाव Δx ज्ञात कीजिए।","q1b":"बोर्ड पर: {d} mm व्यास का पिस्टन B = {Y} × 10⁹ N/m² वाले द्रव के {L} m स्तंभ को {F} N से दबाता है। दाब, आयतन विकृति और ΔV ज्ञात कीजिए।","q5":"{L} m लंबा और {d} mm मोटा स्टील का तार {l} mm खिंचता है। पॉयसन अनुपात 0.3 है। इसका व्यास कितना घटेगा?","q6":"1 mm² अनुप्रस्थ काट और {L} m लंबा तार {F} N भार से {l} mm खिंचता है। संचित प्रत्यास्थ ऊर्जा और प्रति एकांक आयतन ऊर्जा ज्ञात कीजिए।","q7":"रबर के एक गद्दे का ऊपरी फलक {A} cm² और मोटाई {h} cm है। {F} N का पार्श्व बल उसके ऊपरी फलक को {x} mm खिसकाता है। अपरूपण गुणांक ज्ञात कीजिए।","q8":"पानी (B = 2.2 × 10⁹ N/m²) को समुद्र में गहराई तक ले जाया जाता है, जहाँ अतिरिक्त दाब {p} × 10⁶ N/m² है। उसका {V} L कितना सिकुड़ेगा?","u.shear":"अपरूपण: दृढ़ता गुणांक G","u.bulk":"आयतन: आयतन विकृति"
 },
 te:{
  "name":"ప్రతిబలం, వికృతి, యంగ్ గుణకం",
  "fsub":"ప్రతిబలం σ = F ÷ A, వికృతి ε = ΔL ÷ L; స్థితిస్థాపక అవధి లోపల ప్రతిబలం ÷ వికృతి పదార్థ స్థిరాంకం, యంగ్ గుణకం Y",
  "idea":"ఒకే భారం సన్నని తీగను మందమైన తీగ కంటే ఎక్కువగా సాగదీస్తుంది, అందుకే ఏకాంక వైశాల్యంపై భారం (ప్రతిబలం), ఏకాంక పొడవుకు సాగుదల (వికృతి) పోల్చుతారు. స్థితిస్థాపక అవధి వరకు రెండూ కలిసి పెరుగుతాయి, పదార్థం తిరిగి మామూలవుతుంది; వాటి నిష్పత్తి యంగ్ గుణకం, పదార్థం ఎంత దృఢమైనదో చెబుతుంది. అవధి దాటితే సాగినట్లే ఉండిపోయి చివరకు తెగుతుంది.",
  "p.F":"భారం F","p.L":"అసలు పొడవు L","p.d":"వ్యాసం d","p.sy":"స్థితిస్థాపక అవధి (ప్రతిబలం)",
  "ex.lift":"🛗 లిఫ్ట్ కేబుల్ సాగుదల","ex.bridge":"🌉 వంతెన ఉక్కు కడ్డీలు","ex.rubber":"🪢 రబ్బరు బ్యాండ్, ఉక్కు తీగ పోలిక","ex.bone":"🦴 భారం కింద ఎముక",
  "v.A":"అడ్డుకోత వైశాల్యం A","v.s":"ప్రతిబలం σ = F ÷ A","v.e":"వికృతి ε = ΔL ÷ L","v.dL":"పొడవులో మార్పు ΔL","v.Fmax":"స్థితిస్థాపక అవధిలో గరిష్ఠ భారం","v.k":"దృఢత్వం k = YA ÷ L",
  "t1":"σ = F ÷ A = {F} N ÷ {A} m² = {s} N/m². వికృతి ε = σ ÷ Y = {e}, కాబట్టి {L} m ముక్క పొడవు ΔL = εL = {dL} మారుతుంది.",
  "t2":"ప్రతిబలం స్థితిస్థాపక అవధిలో {pct}%, కాబట్టి భారం తీసేస్తే పదార్థం పూర్తిగా తిరిగి వస్తుంది. ఇది {Fmax} N వరకు భరించి స్థితిస్థాపకంగానే ఉంటుంది.",
  "t2over":"ప్రతిబలం స్థితిస్థాపక అవధి ({sy} N/m²) లో {pct}%: పదార్థం ఇప్పుడు శాశ్వతంగా వికృతమైంది, ప్రతిబలం ÷ వికృతి ఇక Y కాదు. భారాన్ని {Fmax} N కంటే తక్కువగా ఉంచండి.",
  "t3":"అడగండి: వ్యాసం రెట్టింపైతే? వైశాల్యం 4 రెట్లు, కాబట్టి ప్రతిబలం, సాగుదల నాలుగో వంతు: ΔL = {dl}.",
  "t4.lift":"కేబుల్ {dL} సాగుతుంది, అందుకే మనుషులు ఎక్కగానే లిఫ్ట్ కొంచెం కిందికి దిగుతుంది. లిఫ్ట్ తాళ్ళను పెద్ద భద్రతా గుణకంతో తయారు చేస్తారు; ఇక్కడ ప్రతిబలం అవధి కంటే {sf} రెట్లు తక్కువ.",
  "t4.bridge":"భారీ ట్రాఫిక్‌లో కూడా ప్రతిబలం స్థితిస్థాపక అవధి కంటే చాలా తక్కువగా ఉండేలా వంతెన కడ్డీలను రూపొందిస్తారు, అవి ఎప్పుడూ తిరిగి వస్తాయి. ఇక్కడ భద్రతా గుణకం {sf}.",
  "t4.rubber":"రబ్బరు యంగ్ గుణకం చాలా చిన్నది, కాబట్టి అది బాగా సాగుతుంది ({dL}); అదే పరిమాణం, అదే భారంతో ఉక్కు తీగ కేవలం {st} సాగుతుంది. రబ్బరు సుమారుగా మాత్రమే రేఖీయం.",
  "t4.bone":"ఎముక సాగదు, నొక్కబడుతుంది: అది {dL} కుదించుకుపోతుంది. దాని యంగ్ గుణకం ఉక్కులో దాదాపు పదో వంతు, ఇక్కడ ప్రతిబలం దాని అవధి కంటే {sf} రెట్లు తక్కువ.",
  "t4.over":"స్థితిస్థాపక అవధి దాటాక కేబుల్, కడ్డీ లేదా ఎముక తన పొడవుకు తిరిగి రాదు. నిజమైన రూపకల్పనల్లో ప్రతిబలాన్ని దీని కంటే చాలా తక్కువగా ఉంచుతారు, కాబట్టి ఈ భారం సురక్షితం కాదు.",
  "q1":"బోర్డుపై: {L} m పొడవు, {d} mm వ్యాసం గల కడ్డీ, Y = {Y} × 10⁹ N/m², {F} N భారం మోస్తుంది. ప్రతిబలం, వికృతి, పొడవులో మార్పు కనుగొనండి.",
  "q2":"ఉక్కు తీగ (Y = 2 × 10¹¹ N/m²) పొడవు {L} m, అడ్డుకోత {A} mm². దానికి {m} kg ద్రవ్యరాశి వేలాడుతోంది. అది ఎంత సాగుతుంది?",
  "q3":"{L} m పొడవు, {A} mm² అడ్డుకోత గల తీగ {F} N తో {dl} mm సాగుతుంది. యంగ్ గుణకం కనుగొనండి.",
  "q4":"ఒక ఉక్కు స్థితిస్థాపక అవధి {s} × 10⁶ N/m². {d} mm తీగ గరిష్ఠంగా ఎంత భారం మోసి తిరిగి రాగలదు?",
  "u.mass":"{m} kg → భారం F = mg = {F} N",
  "c.exag":"(పెద్దగా చూపబడింది)","c.perm":"స్థితిస్థాపక అవధి దాటింది","c.broke":"తెగింది!","c.rubber":"రబ్బరు","c.steel":"ఉక్కు",
  "c.limit":"స్థితిస్థాపక అవధి","c.strain":"వికృతి ε","c.stress":"ప్రతిబలం σ","c.elastic":"స్థితిస్థాపక","c.plastic":"ప్లాస్టిక్",
  "p.Y":"గుణకం: యంగ్ Y, విమోటన G లేదా ఘనపరిమాణ B","p.mo":"వికృతి రకం","ex.bolt":"🔩 విమోటనంలో బోల్ట్","ex.press":"🛢️ హైడ్రాలిక్ ప్రెస్‌లో నొక్కిన నూనె","v.ss":"విమోటన ప్రతిబలం F ÷ A","v.th":"విమోటన వికృతి θ","v.dx":"పక్కకు జరుగుదల Δx","v.p":"పీడనం p = F ÷ A","v.dVV":"ఘనపరిమాణ వికృతి ΔV/V","v.V":"ఘనపరిమాణం V = A × L","v.dV":"ఘనపరిమాణ మార్పు ΔV","v.kc":"సంపీడ్యత 1/B","v.dd":"వ్యాసం తగ్గుదల (ν = 0.3)","v.U":"నిల్వ శక్తి U = ½FΔL","t5":"ప్రతిబల–వికృతి వక్రం: అనుపాత అవధి వరకు ప్రతిబలం ∝ వికృతి (హుక్ నియమం, వాలు Y). స్థితిస్థాపక అవధి (దిగుబడి బిందువు) దాటాక పదార్థం వికృతంగానే ఉంటుంది; వక్ర శిఖరం అంతిమ బలం, తర్వాత అది విరుగుతుంది. తన్యత లోహాలకు పొడవైన ప్లాస్టిక్ భాగం ఉంటుంది; గాజు లాంటి పెళుసు పదార్థాలు అవధి దాటిన వెంటనే విరుగుతాయి.","t6":"పాయిజన్ నిష్పత్తి ν = పార్శ్వ వికృతి ÷ అనుదైర్ఘ్య వికృతి. సాగినప్పుడు ఈ {d} mm కడ్డీ సన్నబడుతుంది కూడా: ν ≈ 0.3 తో దాని వ్యాసం {dd} తగ్గుతుంది.","t7":"నిల్వ అయిన స్థితిస్థాపక స్థితిజ శక్తి: U = ½ × F × సాగుదల = {U} J, అంటే ప్రతి ఘన మీటరులో u = ½ × ప్రతిబలం × వికృతి = {u} J/m³.","s1":"విమోటనం: బలం {F} N వైశాల్యం {A} m² ఉన్న తలం వెంబడి పనిచేస్తుంది, కాబట్టి విమోటన ప్రతిబలం F ÷ A = {s} N/m². తలం Δx = {dx} జరుగుతుంది: విమోటన వికృతి θ = Δx ÷ L = {e}.","s2":"విమోటన గుణకం (దృఢతా గుణకం) G = విమోటన ప్రతిబలం ÷ విమోటన వికృతి. ఉక్కుకు G ≈ 80 × 10⁹ N/m², Y లో దాదాపు 0.4: ఘనపదార్థాలు సాగడం కంటే జారడానికి సులభంగా లొంగుతాయి.","s3":"అడగండి: ద్రవం తన ఆకారాన్ని ఎందుకు నిలుపుకోలేదు? (ద్రవానికి విమోటన గుణకం లేదు: G = 0, కాబట్టి ఏ పక్క నెట్టుడైనా దాన్ని ప్రవహింపజేస్తుంది.)","b1":"ఘనపరిమాణం: ముషలకం p = F ÷ A = {s} N/m² తో నొక్కుతుంది, ద్రవం ఈ పీడనాన్ని అన్ని వైపులా అనుభవిస్తుంది. దాని ఘనపరిమాణ వికృతి ΔV/V = p ÷ B = {e}, కాబట్టి ఘనపరిమాణం {dV} mL తగ్గుతుంది.","b2":"ఘనపరిమాణ గుణకం B = −p ÷ (ΔV/V); సంపీడ్యత = 1/B. నీరు B ≈ 2.2 × 10⁹ N/m², ఉక్కు ≈ 1.6 × 10¹¹, గాలి దాదాపు 10⁵ మాత్రమే: వాయువులను నొక్కడం అన్నిటికంటే సులభం.","b3":"అడగండి: హైడ్రాలిక్ బ్రేకుల్లో గాలి కాకుండా నూనె ఎందుకు? (నూనె B పెద్దది కాబట్టి దాని ఘనపరిమాణం దాదాపు మారదు, పెడల్ నెట్టుడు నేరుగా చక్రాలకు చేరుతుంది.)","t4.bolt":"రెండు పలకలను కలిపే బోల్ట్, పలకలు జారినప్పుడు పక్కకు కోయబడుతుంది (విమోటనం). ఇక్కడ విమోటన ప్రతిబలం అవధి కంటే {sf} రెట్లు తక్కువ, కాబట్టి బోల్ట్ తిరిగి వస్తుంది.","t4.press":"నూనె స్తంభం కేవలం {dL} నొక్కబడుతుంది; ఆ చిన్న మార్పు వల్లే హైడ్రాలిక్ ప్రెస్ లేదా బ్రేక్ దృఢంగా అనిపిస్తుంది.","q1s":"బోర్డుపై: {L} m ఎత్తు, {d} mm వ్యాసం గల అడ్డుకోత ఉన్న దిమ్మెను (G = {Y} × 10⁹ N/m²) {F} N తో పక్కకు నెట్టారు. విమోటన ప్రతిబలం, విమోటన వికృతి, జరుగుదల Δx కనుగొనండి.","q1b":"బోర్డుపై: {d} mm వ్యాసం గల ముషలకం B = {Y} × 10⁹ N/m² ఉన్న ద్రవం {L} m స్తంభాన్ని {F} N తో నొక్కుతుంది. పీడనం, ఘనపరిమాణ వికృతి, ΔV కనుగొనండి.","q5":"{L} m పొడవు, {d} mm మందం గల ఉక్కు తీగ {l} mm సాగుతుంది. పాయిజన్ నిష్పత్తి 0.3. దాని వ్యాసం ఎంత తగ్గుతుంది?","q6":"1 mm² అడ్డుకోత, {L} m పొడవు గల తీగ {F} N భారంతో {l} mm సాగుతుంది. నిల్వ అయిన స్థితిస్థాపక శక్తి, ప్రమాణ ఘనపరిమాణానికి శక్తి కనుగొనండి.","q7":"రబ్బరు దిండు పై తలం {A} cm², మందం {h} cm. {F} N పార్శ్వ బలం దాని పై తలాన్ని {x} mm జరుపుతుంది. విమోటన గుణకం కనుగొనండి.","q8":"నీటిని (B = 2.2 × 10⁹ N/m²) సముద్రంలో లోతుకు తీసుకెళ్ళారు, అక్కడ అదనపు పీడనం {p} × 10⁶ N/m². దానిలో {V} L ఎంత కుంచించుకుపోతుంది?","u.shear":"విమోటనం: దృఢతా గుణకం G","u.bulk":"ఘనపరిమాణం: ఘనపరిమాణ వికృతి"
 },
 ta:{
  "name":"தகைவு, திரிபு, யங் குணகம்",
  "fsub":"தகைவு σ = F ÷ A, திரிபு ε = ΔL ÷ L; மீட்சி எல்லைக்குள் தகைவு ÷ திரிபு பொருளின் மாறிலி, யங் குணகம் Y",
  "idea":"ஒரே சுமை மெல்லிய கம்பியை தடிமனான கம்பியை விட அதிகம் நீட்டுகிறது, எனவே ஓரலகுப் பரப்புக்குச் சுமை (தகைவு), ஓரலகு நீளத்துக்கு நீட்சி (திரிபு) ஒப்பிடப்படுகின்றன. மீட்சி எல்லை வரை இரண்டும் சேர்ந்து உயர்கின்றன, பொருள் பழைய நிலைக்குத் திரும்புகிறது; அவற்றின் விகிதம் யங் குணகம், பொருள் எவ்வளவு விறைப்பானது என்று சொல்கிறது. எல்லையைத் தாண்டினால் நீண்டபடியே இருந்து இறுதியில் உடைகிறது.",
  "p.F":"சுமை F","p.L":"தொடக்க நீளம் L","p.d":"விட்டம் d","p.sy":"மீட்சி எல்லை (தகைவு)",
  "ex.lift":"🛗 மின்தூக்கிக் கம்பிவடம் நீள்தல்","ex.bridge":"🌉 பாலத்தின் எஃகுக் கம்பிகள்","ex.rubber":"🪢 இரப்பர் வளையம் எதிர் எஃகுக் கம்பி","ex.bone":"🦴 சுமையின் கீழ் எலும்பு",
  "v.A":"குறுக்குவெட்டுப் பரப்பு A","v.s":"தகைவு σ = F ÷ A","v.e":"திரிபு ε = ΔL ÷ L","v.dL":"நீள மாற்றம் ΔL","v.Fmax":"மீட்சி எல்லைக்குள் அதிகபட்சச் சுமை","v.k":"விறைப்பு k = YA ÷ L",
  "t1":"σ = F ÷ A = {F} N ÷ {A} m² = {s} N/m². திரிபு ε = σ ÷ Y = {e}, எனவே {L} m துண்டின் நீளம் ΔL = εL = {dL} மாறுகிறது.",
  "t2":"தகைவு மீட்சி எல்லையின் {pct}%, எனவே சுமையை நீக்கினால் பொருள் முழுமையாகத் திரும்புகிறது. இது {Fmax} N வரை தாங்கி மீட்சியுடன் இருக்கும்.",
  "t2over":"தகைவு மீட்சி எல்லையின் ({sy} N/m²) {pct}%: பொருள் இப்போது நிரந்தரமாக உருமாறியுள்ளது, தகைவு ÷ திரிபு இனி Y அல்ல. சுமையை {Fmax} N க்குக் கீழ் வைக்கவும்.",
  "t3":"கேளுங்கள்: விட்டம் இரட்டிப்பானால்? பரப்பு 4 மடங்காகும், எனவே தகைவும் நீட்சியும் நான்கில் ஒரு பங்கு: ΔL = {dl}.",
  "t4.lift":"கம்பிவடம் {dL} நீள்கிறது, அதனால்தான் மக்கள் ஏறும்போது மின்தூக்கி சற்று இறங்குகிறது. மின்தூக்கிக் கயிறுகள் பெரிய பாதுகாப்புக் காரணியுடன் செய்யப்படுகின்றன; இங்கே தகைவு எல்லையை விட {sf} மடங்கு குறைவு.",
  "t4.bridge":"கனமான போக்குவரத்திலும் தகைவு மீட்சி எல்லைக்கு மிகக் கீழே இருக்கும்படி பாலக் கம்பிகள் வடிவமைக்கப்படுகின்றன, எனவே அவை எப்போதும் திரும்புகின்றன. இங்கே பாதுகாப்புக் காரணி {sf}.",
  "t4.rubber":"இரப்பரின் யங் குணகம் மிகச் சிறியது, எனவே அது அதிகம் நீள்கிறது ({dL}); அதே அளவு, அதே சுமையுடன் எஃகுக் கம்பி {st} மட்டுமே நீளும். இரப்பர் தோராயமாகவே நேர்கோட்டுத் தன்மை உடையது.",
  "t4.bone":"எலும்பு நீள்வதில்லை, அழுத்தப்படுகிறது: அது {dL} சுருங்குகிறது. அதன் யங் குணகம் எஃகின் பத்தில் ஒரு பங்கு, இங்கே தகைவு அதன் எல்லையை விட {sf} மடங்கு குறைவு.",
  "t4.over":"மீட்சி எல்லையைத் தாண்டிய கம்பிவடம், கம்பி அல்லது எலும்பு தன் நீளத்துக்குத் திரும்பாது. உண்மையான வடிவமைப்புகள் தகைவை இதற்கு மிகக் கீழே வைக்கின்றன, எனவே இந்தச் சுமை பாதுகாப்பற்றது.",
  "q1":"பலகையில்: {L} m நீளம், {d} mm விட்டமுள்ள கம்பி, Y = {Y} × 10⁹ N/m², {F} N சுமையைத் தாங்குகிறது. தகைவு, திரிபு, நீள மாற்றம் காண்க.",
  "q2":"எஃகுக் கம்பி (Y = 2 × 10¹¹ N/m²) {L} m நீளம், குறுக்குவெட்டு {A} mm². அதில் {m} kg நிறை தொங்குகிறது. அது எவ்வளவு நீளும்?",
  "q3":"{L} m நீளம், {A} mm² குறுக்குவெட்டுள்ள கம்பி {F} N இல் {dl} mm நீள்கிறது. யங் குணகம் காண்க.",
  "q4":"ஓர் எஃகின் மீட்சி எல்லை {s} × 10⁶ N/m². {d} mm கம்பி அதிகபட்சம் எவ்வளவு சுமை தாங்கித் திரும்ப முடியும்?",
  "u.mass":"{m} kg → சுமை F = mg = {F} N",
  "c.exag":"(பெரிதாக்கி வரையப்பட்டது)","c.perm":"மீட்சி எல்லையைத் தாண்டியது","c.broke":"உடைகிறது!","c.rubber":"இரப்பர்","c.steel":"எஃகு",
  "c.limit":"மீட்சி எல்லை","c.strain":"திரிபு ε","c.stress":"தகைவு σ","c.elastic":"மீட்சி","c.plastic":"நெகிழ்வு",
  "p.Y":"குணகம்: யங் Y, விறைப்பு G அல்லது பருமக் குணகம் B","p.mo":"திரிபின் வகை","ex.bolt":"🔩 சறுக்குப் பெயர்ச்சியில் மரை","ex.press":"🛢️ நீரியல் அழுத்தியில் அழுத்தப்படும் எண்ணெய்","v.ss":"சறுக்குத் தகைவு F ÷ A","v.th":"சறுக்குத் திரிபு θ","v.dx":"பக்க நகர்வு Δx","v.p":"அழுத்தம் p = F ÷ A","v.dVV":"பருமத் திரிபு ΔV/V","v.V":"பருமன் V = A × L","v.dV":"பரும மாற்றம் ΔV","v.kc":"அமுக்கத்திறன் 1/B","v.dd":"விட்டம் குறைவு (ν = 0.3)","v.U":"சேமித்த ஆற்றல் U = ½FΔL","t5":"தகைவு–திரிபு வளைவு: விகித எல்லை வரை தகைவு ∝ திரிபு (ஹூக் விதி, சாய்வு Y). மீட்சி எல்லையை (விளைவுப் புள்ளி) தாண்டியதும் பொருள் உருமாறியே இருக்கும்; வளைவின் உச்சி இறுதி வலிமை, பிறகு அது முறிகிறது. நீளும் உலோகங்களுக்கு நீண்ட நெகிழ் பகுதி உண்டு; கண்ணாடி போன்ற நொறுங்கும் பொருள்கள் எல்லையைத் தாண்டியவுடன் உடைகின்றன.","t6":"பாய்சான் விகிதம் ν = பக்கத் திரிபு ÷ நீளத் திரிபு. நீளும்போது இந்த {d} mm கம்பி மெலியவும் செய்கிறது: ν ≈ 0.3 உடன் அதன் விட்டம் {dd} குறைகிறது.","t7":"சேமிக்கப்பட்ட மீட்சி நிலை ஆற்றல்: U = ½ × F × நீட்சி = {U} J, அதாவது ஒவ்வொரு கன மீட்டரிலும் u = ½ × தகைவு × திரிபு = {u} J/m³.","s1":"சறுக்கு: விசை {F} N பரப்பு {A} m² உள்ள முகத்தின் வழியே செயல்படுவதால் சறுக்குத் தகைவு F ÷ A = {s} N/m². முகம் Δx = {dx} நகர்கிறது: சறுக்குத் திரிபு θ = Δx ÷ L = {e}.","s2":"சறுக்குக் குணகம் (விறைப்புக் குணகம்) G = சறுக்குத் தகைவு ÷ சறுக்குத் திரிபு. எஃகுக்கு G ≈ 80 × 10⁹ N/m², Y இன் சுமார் 0.4: திண்மங்கள் நீள்வதைவிடச் சறுக்குவதற்கு எளிதில் இடம் தருகின்றன.","s3":"கேளுங்கள்: திரவம் ஏன் தன் வடிவத்தைத் தக்கவைக்க முடிவதில்லை? (திரவத்துக்குச் சறுக்குக் குணகம் இல்லை: G = 0, எனவே எந்தப் பக்கத் தள்ளலும் அதை ஓடச் செய்யும்.)","b1":"பருமன்: உந்துதண்டு p = F ÷ A = {s} N/m² அழுத்தத்துடன் அழுத்துகிறது, திரவம் இந்த அழுத்தத்தை எல்லாப் பக்கமும் உணர்கிறது. அதன் பருமத் திரிபு ΔV/V = p ÷ B = {e}, எனவே பருமன் {dV} mL குறைகிறது.","b2":"பருமக் குணகம் B = −p ÷ (ΔV/V); அமுக்கத்திறன் = 1/B. நீர் B ≈ 2.2 × 10⁹ N/m², எஃகு ≈ 1.6 × 10¹¹, காற்று சுமார் 10⁵ மட்டுமே: வாயுக்களை அமுக்குவதே எளிது.","b3":"கேளுங்கள்: நீரியல் தடையில் காற்றுக்குப் பதில் எண்ணெய் ஏன்? (எண்ணெயின் பெரிய B காரணமாக அதன் பருமன் ஏறக்குறைய மாறாது, மிதியின் தள்ளல் நேரே சக்கரங்களுக்குச் செல்கிறது.)","t4.bolt":"இரு தகடுகளை இணைக்கும் மரை, தகடுகள் சறுக்கும்போது பக்கவாட்டில் வெட்டப்படுகிறது (சறுக்கு). இங்கே சறுக்குத் தகைவு எல்லையைவிட {sf} மடங்கு குறைவு, எனவே மரை மீள்கிறது.","t4.press":"எண்ணெய்த் தம்பம் வெறும் {dL} மட்டுமே அமுங்குகிறது; அந்தச் சிறு மாற்றமே நீரியல் அழுத்தியையோ தடையையோ உறுதியாக உணரச் செய்கிறது.","q1s":"பலகையில்: {L} m உயரம், {d} mm விட்டக் குறுக்குவெட்டு உள்ள கட்டை (G = {Y} × 10⁹ N/m²) {F} N விசையால் பக்கவாட்டில் தள்ளப்படுகிறது. சறுக்குத் தகைவு, சறுக்குத் திரிபு, நகர்வு Δx ஐக் காண்க.","q1b":"பலகையில்: {d} mm விட்ட உந்துதண்டு B = {Y} × 10⁹ N/m² உள்ள திரவத்தின் {L} m தம்பத்தை {F} N விசையால் அழுத்துகிறது. அழுத்தம், பருமத் திரிபு, ΔV ஐக் காண்க.","q5":"{L} m நீளம், {d} mm தடிமன் உள்ள எஃகுக் கம்பி {l} mm நீள்கிறது. பாய்சான் விகிதம் 0.3. அதன் விட்டம் எவ்வளவு குறையும்?","q6":"1 mm² குறுக்குவெட்டும் {L} m நீளமும் உள்ள கம்பி {F} N சுமையால் {l} mm நீள்கிறது. சேமிக்கப்பட்ட மீட்சி ஆற்றலையும் ஓரலகு பருமனுக்கான ஆற்றலையும் காண்க.","q7":"இரப்பர் திண்டின் மேல் முகம் {A} cm², தடிமன் {h} cm. {F} N பக்க விசை அதன் மேல் முகத்தை {x} mm நகர்த்துகிறது. சறுக்குக் குணகத்தைக் காண்க.","q8":"நீர் (B = 2.2 × 10⁹ N/m²) கடலின் ஆழத்துக்குக் கொண்டு செல்லப்படுகிறது, அங்கே கூடுதல் அழுத்தம் {p} × 10⁶ N/m². அதில் {V} L எவ்வளவு சுருங்கும்?","u.shear":"சறுக்கு: விறைப்புக் குணகம் G","u.bulk":"பருமன்: பருமத் திரிபு"
 },
 kn:{
  "name":"ಪ್ರತಿಬಲ, ವಿಕೃತಿ ಮತ್ತು ಯಂಗ್ ಗುಣಾಂಕ",
  "fsub":"ಪ್ರತಿಬಲ σ = F ÷ A, ವಿಕೃತಿ ε = ΔL ÷ L; ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯೊಳಗೆ ಪ್ರತಿಬಲ ÷ ವಿಕೃತಿ ವಸ್ತುವಿನ ಸ್ಥಿರಾಂಕ, ಯಂಗ್ ಗುಣಾಂಕ Y",
  "idea":"ಒಂದೇ ಭಾರ ತೆಳು ತಂತಿಯನ್ನು ದಪ್ಪ ತಂತಿಗಿಂತ ಹೆಚ್ಚು ಎಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಏಕಮಾನ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಭಾರ (ಪ್ರತಿಬಲ) ಮತ್ತು ಏಕಮಾನ ಉದ್ದಕ್ಕೆ ಹಿಗ್ಗುವಿಕೆ (ವಿಕೃತಿ) ಹೋಲಿಸಲಾಗುತ್ತದೆ. ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯವರೆಗೆ ಎರಡೂ ಜೊತೆಯಾಗಿ ಹೆಚ್ಚುತ್ತವೆ, ವಸ್ತು ಮೊದಲಿನಂತಾಗುತ್ತದೆ; ಅವುಗಳ ಅನುಪಾತ ಯಂಗ್ ಗುಣಾಂಕ, ವಸ್ತು ಎಷ್ಟು ಗಟ್ಟಿ ಎಂದು ಹೇಳುತ್ತದೆ. ಮಿತಿ ದಾಟಿದರೆ ಹಿಗ್ಗಿಯೇ ಉಳಿದು ಕೊನೆಗೆ ಮುರಿಯುತ್ತದೆ.",
  "p.F":"ಭಾರ F","p.L":"ಮೂಲ ಉದ್ದ L","p.d":"ವ್ಯಾಸ d","p.sy":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ (ಪ್ರತಿಬಲ)",
  "ex.lift":"🛗 ಲಿಫ್ಟ್ ಕೇಬಲ್ ಹಿಗ್ಗುವಿಕೆ","ex.bridge":"🌉 ಸೇತುವೆಯ ಉಕ್ಕಿನ ಸರಳುಗಳು","ex.rubber":"🪢 ರಬ್ಬರ್ ಬ್ಯಾಂಡ್ ಮತ್ತು ಉಕ್ಕಿನ ತಂತಿ","ex.bone":"🦴 ಭಾರದಡಿ ಮೂಳೆ",
  "v.A":"ಅಡ್ಡಛೇದ ವಿಸ್ತೀರ್ಣ A","v.s":"ಪ್ರತಿಬಲ σ = F ÷ A","v.e":"ವಿಕೃತಿ ε = ΔL ÷ L","v.dL":"ಉದ್ದದ ಬದಲಾವಣೆ ΔL","v.Fmax":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯೊಳಗಿನ ಗರಿಷ್ಠ ಭಾರ","v.k":"ಗಟ್ಟಿತನ k = YA ÷ L",
  "t1":"σ = F ÷ A = {F} N ÷ {A} m² = {s} N/m². ವಿಕೃತಿ ε = σ ÷ Y = {e}, ಆದ್ದರಿಂದ {L} m ತುಂಡಿನ ಉದ್ದ ΔL = εL = {dL} ಬದಲಾಗುತ್ತದೆ.",
  "t2":"ಪ್ರತಿಬಲ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯ {pct}%, ಆದ್ದರಿಂದ ಭಾರ ತೆಗೆದಾಗ ವಸ್ತು ಸಂಪೂರ್ಣವಾಗಿ ಮರಳುತ್ತದೆ. ಇದು {Fmax} N ವರೆಗೆ ಸಹಿಸಿ ಸ್ಥಿತಿಸ್ಥಾಪಕವಾಗಿಯೇ ಇರುತ್ತದೆ.",
  "t2over":"ಪ್ರತಿಬಲ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಯ ({sy} N/m²) {pct}%: ವಸ್ತು ಈಗ ಶಾಶ್ವತವಾಗಿ ವಿಕೃತವಾಗಿದೆ, ಪ್ರತಿಬಲ ÷ ವಿಕೃತಿ ಇನ್ನು Y ಅಲ್ಲ. ಭಾರವನ್ನು {Fmax} N ಗಿಂತ ಕಡಿಮೆ ಇಡಿ.",
  "t3":"ಕೇಳಿ: ವ್ಯಾಸ ಎರಡರಷ್ಟಾದರೆ? ವಿಸ್ತೀರ್ಣ 4 ಪಟ್ಟು, ಆದ್ದರಿಂದ ಪ್ರತಿಬಲ ಮತ್ತು ಹಿಗ್ಗುವಿಕೆ ಕಾಲು ಭಾಗ: ΔL = {dl}.",
  "t4.lift":"ಕೇಬಲ್ {dL} ಹಿಗ್ಗುತ್ತದೆ, ಅದಕ್ಕೇ ಜನರು ಹತ್ತಿದಾಗ ಲಿಫ್ಟ್ ಸ್ವಲ್ಪ ಇಳಿಯುತ್ತದೆ. ಲಿಫ್ಟ್ ಹಗ್ಗಗಳನ್ನು ದೊಡ್ಡ ಸುರಕ್ಷತಾ ಅಂಶದೊಂದಿಗೆ ಮಾಡುತ್ತಾರೆ; ಇಲ್ಲಿ ಪ್ರತಿಬಲ ಮಿತಿಗಿಂತ {sf} ಪಟ್ಟು ಕಡಿಮೆ.",
  "t4.bridge":"ಭಾರಿ ಸಂಚಾರದಲ್ಲೂ ಪ್ರತಿಬಲ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿಗಿಂತ ಬಹಳ ಕಡಿಮೆ ಇರುವಂತೆ ಸೇತುವೆ ಸರಳುಗಳನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸುತ್ತಾರೆ, ಅವು ಯಾವಾಗಲೂ ಮರಳುತ್ತವೆ. ಇಲ್ಲಿ ಸುರಕ್ಷತಾ ಅಂಶ {sf}.",
  "t4.rubber":"ರಬ್ಬರಿನ ಯಂಗ್ ಗುಣಾಂಕ ಬಹಳ ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಅದು ಬಹಳ ಹಿಗ್ಗುತ್ತದೆ ({dL}); ಅದೇ ಗಾತ್ರ, ಅದೇ ಭಾರದ ಉಕ್ಕಿನ ತಂತಿ ಕೇವಲ {st} ಹಿಗ್ಗುತ್ತದೆ. ರಬ್ಬರ್ ಸುಮಾರಾಗಿ ಮಾತ್ರ ರೇಖೀಯ.",
  "t4.bone":"ಮೂಳೆ ಹಿಗ್ಗುವುದಿಲ್ಲ, ಒತ್ತಲ್ಪಡುತ್ತದೆ: ಅದು {dL} ಗಿಡ್ಡವಾಗುತ್ತದೆ. ಅದರ ಯಂಗ್ ಗುಣಾಂಕ ಉಕ್ಕಿನ ಸುಮಾರು ಹತ್ತನೇ ಒಂದು ಭಾಗ, ಇಲ್ಲಿ ಪ್ರತಿಬಲ ಅದರ ಮಿತಿಗಿಂತ {sf} ಪಟ್ಟು ಕಡಿಮೆ.",
  "t4.over":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ ದಾಟಿದ ಕೇಬಲ್, ಸರಳು ಅಥವಾ ಮೂಳೆ ತನ್ನ ಉದ್ದಕ್ಕೆ ಮರಳುವುದಿಲ್ಲ. ನಿಜವಾದ ವಿನ್ಯಾಸಗಳು ಪ್ರತಿಬಲವನ್ನು ಇದಕ್ಕಿಂತ ಬಹಳ ಕಡಿಮೆ ಇಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಈ ಭಾರ ಸುರಕ್ಷಿತವಲ್ಲ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {L} m ಉದ್ದ, {d} mm ವ್ಯಾಸದ ಸರಳು, Y = {Y} × 10⁹ N/m², {F} N ಭಾರ ಹೊರುತ್ತದೆ. ಪ್ರತಿಬಲ, ವಿಕೃತಿ ಮತ್ತು ಉದ್ದದ ಬದಲಾವಣೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಉಕ್ಕಿನ ತಂತಿ (Y = 2 × 10¹¹ N/m²) {L} m ಉದ್ದ, ಅಡ್ಡಛೇದ {A} mm². ಅದಕ್ಕೆ {m} kg ರಾಶಿ ನೇತಾಡುತ್ತಿದೆ. ಅದು ಎಷ್ಟು ಹಿಗ್ಗುತ್ತದೆ?",
  "q3":"{L} m ಉದ್ದ, {A} mm² ಅಡ್ಡಛೇದದ ತಂತಿ {F} N ನಿಂದ {dl} mm ಹಿಗ್ಗುತ್ತದೆ. ಯಂಗ್ ಗುಣಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಉಕ್ಕಿನ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ {s} × 10⁶ N/m². {d} mm ತಂತಿ ಗರಿಷ್ಠ ಎಷ್ಟು ಭಾರ ಹೊತ್ತು ಮರಳಬಲ್ಲದು?",
  "u.mass":"{m} kg → ಭಾರ F = mg = {F} N",
  "c.exag":"(ದೊಡ್ಡದಾಗಿ ತೋರಿಸಿದೆ)","c.perm":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ ದಾಟಿದೆ","c.broke":"ಮುರಿಯುತ್ತದೆ!","c.rubber":"ರಬ್ಬರ್","c.steel":"ಉಕ್ಕು",
  "c.limit":"ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ","c.strain":"ವಿಕೃತಿ ε","c.stress":"ಪ್ರತಿಬಲ σ","c.elastic":"ಸ್ಥಿತಿಸ್ಥಾಪಕ","c.plastic":"ಪ್ಲಾಸ್ಟಿಕ್",
  "p.Y":"ಗುಣಾಂಕ: ಯಂಗ್ Y, ಆಕಾರ ಸ್ಥಿತಿಸ್ಥಾಪಕತೆ G ಅಥವಾ ಗಾತ್ರ ಗುಣಾಂಕ B","p.mo":"ವಿಕೃತಿಯ ಬಗೆ","ex.bolt":"🔩 ಕತ್ತರಿಸುವ ಬಲದಲ್ಲಿ ಬೋಲ್ಟ್","ex.press":"🛢️ ಹೈಡ್ರಾಲಿಕ್ ಒತ್ತುಯಂತ್ರದಲ್ಲಿ ಒತ್ತಿದ ಎಣ್ಣೆ","v.ss":"ಆಕಾರ ಪ್ರತಿಬಲ F ÷ A","v.th":"ಆಕಾರ ವಿಕೃತಿ θ","v.dx":"ಪಕ್ಕಕ್ಕೆ ಸರಿತ Δx","v.p":"ಒತ್ತಡ p = F ÷ A","v.dVV":"ಗಾತ್ರ ವಿಕೃತಿ ΔV/V","v.V":"ಗಾತ್ರ V = A × L","v.dV":"ಗಾತ್ರ ಬದಲಾವಣೆ ΔV","v.kc":"ಸಂಪೀಡ್ಯತೆ 1/B","v.dd":"ವ್ಯಾಸ ಕಡಿಮೆ (ν = 0.3)","v.U":"ಸಂಗ್ರಹಿತ ಶಕ್ತಿ U = ½FΔL","t5":"ಪ್ರತಿಬಲ–ವಿಕೃತಿ ವಕ್ರ: ಅನುಪಾತ ಮಿತಿಯವರೆಗೆ ಪ್ರತಿಬಲ ∝ ವಿಕೃತಿ (ಹುಕ್ ನಿಯಮ, ಇಳಿಜಾರು Y). ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ (ಇಳುವರಿ ಬಿಂದು) ದಾಟಿದ ಮೇಲೆ ವಸ್ತು ವಿಕೃತವಾಗಿಯೇ ಇರುತ್ತದೆ; ವಕ್ರದ ಶಿಖರ ಅಂತಿಮ ಸಾಮರ್ಥ್ಯ, ನಂತರ ಅದು ಮುರಿಯುತ್ತದೆ. ತನ್ಯ ಲೋಹಗಳಿಗೆ ಉದ್ದವಾದ ಪ್ಲಾಸ್ಟಿಕ್ ಭಾಗವಿದೆ; ಗಾಜಿನಂತಹ ಭಂಗುರ ವಸ್ತುಗಳು ಮಿತಿ ದಾಟಿದ ಕೂಡಲೇ ಒಡೆಯುತ್ತವೆ.","t6":"ಪಾಯಿಸನ್ ಅನುಪಾತ ν = ಪಾರ್ಶ್ವ ವಿಕೃತಿ ÷ ಉದ್ದದ ವಿಕೃತಿ. ಹಿಗ್ಗಿದಾಗ ಈ {d} mm ಸರಳು ತೆಳುವೂ ಆಗುತ್ತದೆ: ν ≈ 0.3 ರಿಂದ ಅದರ ವ್ಯಾಸ {dd} ಕಡಿಮೆಯಾಗುತ್ತದೆ.","t7":"ಸಂಗ್ರಹಿತ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಸ್ಥಿತಿ ಶಕ್ತಿ: U = ½ × F × ಹಿಗ್ಗುವಿಕೆ = {U} J, ಅಂದರೆ ಪ್ರತಿ ಘನ ಮೀಟರ್‌ನಲ್ಲಿ u = ½ × ಪ್ರತಿಬಲ × ವಿಕೃತಿ = {u} J/m³.","s1":"ಆಕಾರ ಬಲ: ಬಲ {F} N ವಿಸ್ತೀರ್ಣ {A} m² ಇರುವ ಮುಖದುದ್ದಕ್ಕೂ ವರ್ತಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಆಕಾರ ಪ್ರತಿಬಲ F ÷ A = {s} N/m². ಮುಖ Δx = {dx} ಸರಿಯುತ್ತದೆ: ಆಕಾರ ವಿಕೃತಿ θ = Δx ÷ L = {e}.","s2":"ಆಕಾರ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಗುಣಾಂಕ (ದೃಢತಾ ಗುಣಾಂಕ) G = ಆಕಾರ ಪ್ರತಿಬಲ ÷ ಆಕಾರ ವಿಕೃತಿ. ಉಕ್ಕಿಗೆ G ≈ 80 × 10⁹ N/m², Y ನ ಸುಮಾರು 0.4: ಘನಗಳು ಹಿಗ್ಗುವುದಕ್ಕಿಂತ ಜಾರುವುದಕ್ಕೆ ಸುಲಭವಾಗಿ ಮಣಿಯುತ್ತವೆ.","s3":"ಕೇಳಿ: ದ್ರವ ತನ್ನ ಆಕಾರವನ್ನು ಏಕೆ ಉಳಿಸಿಕೊಳ್ಳಲಾರದು? (ದ್ರವಕ್ಕೆ ಆಕಾರ ಗುಣಾಂಕವಿಲ್ಲ: G = 0, ಆದ್ದರಿಂದ ಯಾವುದೇ ಪಕ್ಕದ ತಳ್ಳುವಿಕೆ ಅದನ್ನು ಹರಿಸುತ್ತದೆ.)","b1":"ಗಾತ್ರ: ಪಿಸ್ಟನ್ p = F ÷ A = {s} N/m² ಒತ್ತಡದಿಂದ ಒತ್ತುತ್ತದೆ, ದ್ರವ ಈ ಒತ್ತಡವನ್ನು ಎಲ್ಲ ಕಡೆ ಅನುಭವಿಸುತ್ತದೆ. ಅದರ ಗಾತ್ರ ವಿಕೃತಿ ΔV/V = p ÷ B = {e}, ಆದ್ದರಿಂದ ಗಾತ್ರ {dV} mL ಕಡಿಮೆಯಾಗುತ್ತದೆ.","b2":"ಗಾತ್ರ ಗುಣಾಂಕ B = −p ÷ (ΔV/V); ಸಂಪೀಡ್ಯತೆ = 1/B. ನೀರು B ≈ 2.2 × 10⁹ N/m², ಉಕ್ಕು ≈ 1.6 × 10¹¹, ಗಾಳಿ ಸುಮಾರು 10⁵ ಮಾತ್ರ: ಅನಿಲಗಳನ್ನು ಒತ್ತುವುದು ಅತಿ ಸುಲಭ.","b3":"ಕೇಳಿ: ಹೈಡ್ರಾಲಿಕ್ ಬ್ರೇಕ್‌ಗಳಲ್ಲಿ ಗಾಳಿಯ ಬದಲು ಎಣ್ಣೆ ಏಕೆ? (ಎಣ್ಣೆಯ ದೊಡ್ಡ B ಯಿಂದ ಅದರ ಗಾತ್ರ ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ, ಪೆಡಲ್‌ನ ತಳ್ಳುವಿಕೆ ನೇರವಾಗಿ ಚಕ್ರಗಳಿಗೆ ತಲುಪುತ್ತದೆ.)","t4.bolt":"ಎರಡು ತಟ್ಟೆಗಳನ್ನು ಜೋಡಿಸುವ ಬೋಲ್ಟ್, ತಟ್ಟೆಗಳು ಜಾರಿದಾಗ ಪಕ್ಕದಿಂದ ಕತ್ತರಿಸಲ್ಪಡುತ್ತದೆ. ಇಲ್ಲಿ ಆಕಾರ ಪ್ರತಿಬಲ ಮಿತಿಗಿಂತ {sf} ಪಟ್ಟು ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಬೋಲ್ಟ್ ಮರಳುತ್ತದೆ.","t4.press":"ಎಣ್ಣೆಯ ಸ್ತಂಭ ಕೇವಲ {dL} ಒತ್ತಲ್ಪಡುತ್ತದೆ; ಆ ಚಿಕ್ಕ ಬದಲಾವಣೆಯಿಂದಲೇ ಹೈಡ್ರಾಲಿಕ್ ಒತ್ತುಯಂತ್ರ ಅಥವಾ ಬ್ರೇಕ್ ಗಟ್ಟಿಯಾಗಿ ಅನಿಸುತ್ತದೆ.","q1s":"ಫಲಕದಲ್ಲಿ: {L} m ಎತ್ತರ, {d} mm ವ್ಯಾಸದ ಅಡ್ಡಛೇದದ ಗಟ್ಟಿಯನ್ನು (G = {Y} × 10⁹ N/m²) {F} N ನಿಂದ ಪಕ್ಕಕ್ಕೆ ತಳ್ಳಲಾಗಿದೆ. ಆಕಾರ ಪ್ರತಿಬಲ, ಆಕಾರ ವಿಕೃತಿ ಮತ್ತು ಸರಿತ Δx ಕಂಡುಹಿಡಿಯಿರಿ.","q1b":"ಫಲಕದಲ್ಲಿ: {d} mm ವ್ಯಾಸದ ಪಿಸ್ಟನ್ B = {Y} × 10⁹ N/m² ಇರುವ ದ್ರವದ {L} m ಸ್ತಂಭವನ್ನು {F} N ನಿಂದ ಒತ್ತುತ್ತದೆ. ಒತ್ತಡ, ಗಾತ್ರ ವಿಕೃತಿ ಮತ್ತು ΔV ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"{L} m ಉದ್ದ, {d} mm ದಪ್ಪದ ಉಕ್ಕಿನ ತಂತಿ {l} mm ಹಿಗ್ಗುತ್ತದೆ. ಪಾಯಿಸನ್ ಅನುಪಾತ 0.3. ಅದರ ವ್ಯಾಸ ಎಷ್ಟು ಕಡಿಮೆಯಾಗುತ್ತದೆ?","q6":"1 mm² ಅಡ್ಡಛೇದ ಮತ್ತು {L} m ಉದ್ದದ ತಂತಿ {F} N ಭಾರದಿಂದ {l} mm ಹಿಗ್ಗುತ್ತದೆ. ಸಂಗ್ರಹಿತ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಶಕ್ತಿ ಮತ್ತು ಏಕಮಾನ ಗಾತ್ರಕ್ಕೆ ಶಕ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","q7":"ರಬ್ಬರ್ ಪ್ಯಾಡ್‌ನ ಮೇಲ್ಮುಖ {A} cm², ದಪ್ಪ {h} cm. {F} N ಪಾರ್ಶ್ವ ಬಲ ಅದರ ಮೇಲ್ಮುಖವನ್ನು {x} mm ಸರಿಸುತ್ತದೆ. ಆಕಾರ ಸ್ಥಿತಿಸ್ಥಾಪಕ ಗುಣಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.","q8":"ನೀರನ್ನು (B = 2.2 × 10⁹ N/m²) ಸಮುದ್ರದ ಆಳಕ್ಕೆ ಒಯ್ಯಲಾಗಿದೆ, ಅಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಒತ್ತಡ {p} × 10⁶ N/m². ಅದರಲ್ಲಿ {V} L ಎಷ್ಟು ಕುಗ್ಗುತ್ತದೆ?","u.shear":"ಆಕಾರ ಬಲ: ದೃಢತಾ ಗುಣಾಂಕ G","u.bulk":"ಗಾತ್ರ: ಗಾತ್ರ ವಿಕೃತಿ"
 }
},
// eb = words that win this topic over Hooke (stretch, elastic) and Interference ("Young's")
kw:{
  en:{law:["young's modulus","youngs modulus","young modulus","stress","strain","elastic limit","tensile","breaking stress","shear modulus","bulk modulus","modulus of rigidity","poisson"],
    ex:{lift:["lift cable","elevator cable","lift"],bridge:["bridge","rod"],rubber:["rubber band","rubber"],bone:["bone","femur","thigh"],bolt:["bolt","rivet"],press:["oil column","hydraulic press","oil in a press"]},
    param:{F:["load"],L:["length"],d:["diameter"]},
    eb:["young's modulus","youngs modulus","young modulus","stress","strain","elastic limit","tensile","breaking stress","shear modulus","bulk modulus","modulus of rigidity","poisson"],mshear:["shear","rigidity","sideways force"],mbulk:["bulk modulus","compressib","volume strain"]},
  es:{law:["módulo de young","modulo de young","esfuerzo","deformación unitaria","límite elástico","tracción","módulo de cizalla","cizalla","compresibilidad","poisson"],
    ex:{lift:["ascensor"],bridge:["puente","barra"],rubber:["goma","liga"],bone:["hueso","fémur"],bolt:["perno","remache"],press:["aceite","prensa"]},
    param:{F:["carga"],L:["longitud"],d:["diámetro"]},
    eb:["módulo de young","modulo de young","esfuerzo","deformación unitaria","límite elástico","módulo de cizalla","cizalla","compresibilidad","poisson"],mshear:["cizalla","rigidez","cortante"],mbulk:["compresibilidad","deformación de volumen"]},
  hi:{law:["यंग गुणांक","यंग प्रत्यास्थता","प्रतिबल","विकृति","प्रत्यास्थता सीमा","प्रत्यास्थता गुणांक","अपरूपण","आयतन प्रत्यास्थता","पॉयसन"],
    ex:{lift:["लिफ़्ट","लिफ्ट"],bridge:["पुल","छड़"],rubber:["रबर"],bone:["हड्डी","फीमर"],bolt:["बोल्ट"],press:["तेल","प्रेस"]},
    param:{F:["भार"],L:["लंबाई"],d:["व्यास"]},
    eb:["यंग गुणांक","यंग प्रत्यास्थता","प्रतिबल","विकृति","प्रत्यास्थता सीमा","प्रत्यास्थता गुणांक","अपरूपण","आयतन प्रत्यास्थता","पॉयसन"],mshear:["अपरूपण","दृढ़ता"],mbulk:["आयतन प्रत्यास्थता","संपीड्यता","आयतन विकृति"]},
  te:{law:["యంగ్ గుణక","ప్రతిబల","వికృతి","స్థితిస్థాపక అవధి","విమోటన","ఘనపరిమాణ గుణక","పాయిజన్"],
    ex:{lift:["లిఫ్ట్"],bridge:["వంతెన","కడ్డీ"],rubber:["రబ్బరు"],bone:["ఎముక"],bolt:["బోల్ట్"],press:["నూనె","ప్రెస్"]},
    param:{F:["భారం"],L:["పొడవు"],d:["వ్యాసం"]},
    eb:["యంగ్ గుణక","ప్రతిబల","వికృతి","స్థితిస్థాపక అవధి","విమోటన","ఘనపరిమాణ గుణక","పాయిజన్"],mshear:["విమోటన","దృఢతా"],mbulk:["ఘనపరిమాణ గుణక","సంపీడ్యత"]},
  ta:{law:["யங் குணக","தகைவு","திரிபு","மீட்சி எல்லை","விறைப்புக் குணக","பருமக் குணக","பாய்சான்"],
    ex:{lift:["மின்தூக்கி","லிஃப்ட்"],bridge:["பால","கம்பி"],rubber:["இரப்பர்","ரப்பர்"],bone:["எலும்பு"],bolt:["மரை"],press:["எண்ணெய்","அழுத்தி"]},
    param:{F:["சுமை"],L:["நீளம்"],d:["விட்டம்"]},
    eb:["யங் குணக","தகைவு","திரிபு","மீட்சி எல்லை","விறைப்புக் குணக","பருமக் குணக","பாய்சான்"],mshear:["விறைப்பு","சறுக்கு"],mbulk:["பருமக் குணக","அமுக்கத்திறன்"]},
  kn:{law:["ಯಂಗ್ ಗುಣಾಂಕ","ಪ್ರತಿಬಲ","ವಿಕೃತಿ","ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ","ಆಕಾರ ಸ್ಥಿತಿಸ್ಥಾಪಕ","ಗಾತ್ರ ಗುಣಾಂಕ","ಪಾಯಿಸನ್"],
    ex:{lift:["ಲಿಫ್ಟ್"],bridge:["ಸೇತುವೆ","ಸರಳು"],rubber:["ರಬ್ಬರ್"],bone:["ಮೂಳೆ"],bolt:["ಬೋಲ್ಟ್"],press:["ಎಣ್ಣೆ","ಒತ್ತುಯಂತ್ರ"]},
    param:{F:["ಭಾರ"],L:["ಉದ್ದ"],d:["ವ್ಯಾಸ"]},
    eb:["ಯಂಗ್ ಗುಣಾಂಕ","ಪ್ರತಿಬಲ","ವಿಕೃತಿ","ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಿತಿ","ಆಕಾರ ಸ್ಥಿತಿಸ್ಥಾಪಕ","ಗಾತ್ರ ಗುಣಾಂಕ","ಪಾಯಿಸನ್"],mshear:["ಆಕಾರ ಸ್ಥಿತಿ","ದೃಢತಾ","ಕತ್ತರಿ"],mbulk:["ಗಾತ್ರ ಗುಣಾಂಕ","ಸಂಪೀಡ್ಯತೆ"]}
}
});
})(window.TB);
