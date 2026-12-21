// Medical Physics: X-ray attenuation and CT, ultrasound A- and B-scans and acoustic impedance, radioactive tracers and effective
// half-life, MRI outline — STEM Arcade Teacher Board topic (general education: see a doctor for any health question). One file = one topic.
// Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,person}=TB;
const ID='medphys', tx=TB.tr(ID);
const MODES=['I = I₀e^(−μx)','R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))²','1/T_E = 1/T_P + 1/T_B','f = 42.6 × B'], MK=['xr','us','rn','mri'];
const VS=1540;   // speed of sound in soft tissue (m/s)
function calc(p){ const m=Math.max(0,MODES.indexOf(p.md)), md=MK[m];
  const mu=clamp(+p.mu||0.2,0.05,60), x=clamp(+p.x||0,0,20), Tr=Math.exp(-mu*x), hvt=Math.LN2/mu;
  const Z1=clamp(+p.Z1||1.5,0.0004,8), Z2=clamp(+p.Z2||1.6,0.0004,8), R=Math.pow((Z2-Z1)/(Z2+Z1),2), te=clamp(+p.te||0,1,300), dep=VS*te*1e-6/2*100;
  const Tp=clamp(+p.Tp||6,0.1,200), Tb=clamp(+p.Tb||24,0.1,200), Te=Tp*Tb/(Tp+Tb), f24=Math.pow(0.5,24/Te);
  const B=clamp(+p.B||1.5,0.2,7), fL=42.58*B;
  return {m,md,mu,x,Tr,hvt,Z1,Z2,R,te,dep,Tp,Tb,Te,f24,B,fL}; }
TB.topic({
id:ID, subj:'phy', ord:48.2, short:"I = I₀e^(−μx) · 1/T_E = 1/T_P + 1/T_B",
hint:[],
route:[{re:'medical physics|attenuation coefficient|x-ray attenuation|half-value thickness|half value thickness|ct scan|computed tomography|acoustic impedance|a-scan|b-scan|coupling gel|effective half-life|biological half-life|gamma camera|magnetic resonance imaging|larmor|f[ií]sica m[eé]dica|coeficiente de atenuaci|tomograf[ií]a computarizada|impedancia ac[uú]stica|semivida efectiva|semivida biol[oó]gica|gammac[aá]mara|resonancia magn[eé]tica', s:18},{kw:'mpx', s:18},{re:'acoustic impedance|impedancia ac[uú]stica|ध्वनिक प्रतिबाधा|ధ్వని అవరోధ|ஒலித் தடை|ಧ್ವನಿ ಪ್ರತಿರೋಧ', s:24}],
formula:'I = I₀e^(−μx) · x½ = ln 2 ÷ μ · Z = ρc · R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))² · 1/T<sub>E</sub> = 1/T<sub>P</sub> + 1/T<sub>B</sub>',
params:{ md:{l:'p.md',choice:MODES}, mu:{l:'p.mu',u:'cm⁻¹',min:0.05,max:60,step:0.01}, x:{l:'p.x',u:'cm',min:0,max:20,step:0.01},
  Z1:{l:'p.Z1',u:'',min:0.0004,max:8,step:0.0001}, Z2:{l:'p.Z2',u:'',min:0.0004,max:8,step:0.0001}, te:{l:'p.te',u:'µs',min:1,max:300,step:1},
  Tp:{l:'p.Tp',u:'h',min:0.1,max:200,step:0.1}, Tb:{l:'p.Tb',u:'h',min:0.1,max:200,step:0.1}, B:{l:'p.B',u:'T',min:0.2,max:7,step:0.1} },
examples:[
  {id:'chest',set:{md:MODES[0],mu:0.2,x:10,Z1:1.5,Z2:1.63,te:130,Tp:6,Tb:24,B:1.5}},
  {id:'ct',set:{md:MODES[0],mu:0.6,x:3,Z1:1.5,Z2:1.63,te:130,Tp:6,Tb:24,B:1.5}},
  {id:'preg',set:{md:MODES[1],mu:0.2,x:10,Z1:1.63,Z2:7.8,te:130,Tp:6,Tb:24,B:1.5}},
  {id:'gel',set:{md:MODES[1],mu:0.2,x:10,Z1:0.0004,Z2:1.63,te:50,Tp:6,Tb:24,B:1.5}},
  {id:'thyroid',set:{md:MODES[2],mu:0.2,x:10,Z1:1.5,Z2:1.63,te:130,Tp:6,Tb:24,B:1.5}},
  {id:'mri',set:{md:MODES[3],mu:0.2,x:10,Z1:1.5,Z2:1.63,te:130,Tp:6,Tb:24,B:1.5}}
],
calc,
vals(p,r,ex){ const v=[[tx('p.md'),tx('mode.'+r.md)]];
  if(r.md==='xr') v.push([tx('p.mu'),fmt(r.mu)+' cm⁻¹'],[tx('p.x'),fmt(r.x)+' cm'],[tx('v.tr'),fmt(r.Tr*100,2)+' %'],[tx('v.hvt'),fmt(r.hvt,3)+' cm']);
  else if(r.md==='us') v.push(['Z₁',fmt(r.Z1,4)],['Z₂',fmt(r.Z2,4)],[tx('v.R'),fmt(r.R*100,2)+' %'],[tx('v.T'),fmt((1-r.R)*100,2)+' %'],[tx('v.dep'),fmt(r.dep,2)+' cm']);
  else if(r.md==='rn') v.push([tx('p.Tp'),fmt(r.Tp)+' h'],[tx('p.Tb'),fmt(r.Tb)+' h'],[tx('v.Te'),fmt(r.Te,3)+' h'],[tx('v.f24'),fmt(r.f24*100,2)+' %']);
  else v.push([tx('p.B'),fmt(r.B)+' T'],[tx('v.fL'),fmt(r.fL)+' '+tx('u.mhz')]);
  return v; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], z=v=>fmt(v,4), pr=s=>+String(s).replace(/,/g,''), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex.'+ex.id));
  if(r.md==='xr'){ const n=r.x/r.hvt, o={mu:fmt(r.mu),hvt:fmt(r.hvt,3),x:fmt(r.x),n:fmt(n,2),T:fmt(r.Tr*100,2),eq:Math.abs(r.x/pr(fmt(r.hvt,3))-pr(fmt(n,2)))<1e-9?'=':'≈'};
    out.push(S('xr1',o));
    out.push(n>50?S('xrNone',o):r.x<=0?S('xrZero'):S('xrN',o)+(r.Tr*100<0.005?' '+S('xrTiny'):''));
    out.push(S('xr3')); }
  else if(r.md==='us'){ const q=(r.Z2-r.Z1)/(r.Z2+r.Z1), qs=fmt(Math.abs(q),4);
    out.push(S('us1',{Z1:z(r.Z1),Z2:z(r.Z2)}));
    out.push(S('us2',{d:z(Math.abs(r.Z2-r.Z1)),tot:z(r.Z2+r.Z1),q:qs,eq:fmt(pr(qs)*pr(qs)*100,2)===fmt(r.R*100,2)?'=':'≈',R:fmt(r.R*100,2),T:fmt((1-r.R)*100,2)})+(r.R>0.9?' '+S('usAir'):Math.abs(q)<1e-9?' '+S('usSame'):''));
    out.push(S('us3',{te:fmt(r.te),dep:fmt(r.dep,2)})); }
  else if(r.md==='rn'){ const o={Tp:fmt(r.Tp),Tb:fmt(r.Tb),Te:fmt(r.Te,3),n:fmt(24/r.Te,2),f:fmt(r.f24*100,2),eq:Math.abs(24/pr(fmt(r.Te,3))-pr(fmt(24/r.Te,2)))<1e-9?'=':'≈'};
    out.push(S('rn1',o));
    out.push(S('rn2',o));
    out.push(S(24/r.Te>50?'rnNone':'rnLeft',o)); }
  else {
    out.push(S('mri1'));
    out.push(S('mri2',{B:fmt(r.B),fL:fmt(r.fL)}));
    out.push(S('mri3')); }
  out.push(S('safety'));
  out.push(S('try.'+r.md));
  return out; },
talk(p,r,ex){ const o={mu:fmt(r.mu),x:fmt(r.x),tr:fmt(r.Tr*100,2),hvt:fmt(r.hvt,3),Z1:fmt(r.Z1,4),Z2:fmt(r.Z2,4),R:fmt(r.R*100,2),T:fmt((1-r.R)*100,2),te:fmt(r.te),dep:fmt(r.dep,2),
    Tp:fmt(r.Tp),Tb:fmt(r.Tb),Te:fmt(r.Te,3),f24:fmt(r.f24*100,2),B:fmt(r.B),fL:fmt(r.fL)};
  const m=r.md; return [tx(m+'1',o),tx(m+'2',o),tx('ask.'+m),tx('x.'+ex.id),tx('safe')]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H); const m=r.md, done=t>=999, u=done?0.7:(t%4)/4, ink=THEME.ink, id=ex.id;
  c.fillStyle=THEME.panel; rr(c,16,16,600,420,14); c.fill(); rr(c,632,16,312,420,14); c.fill();
  label(c,tx('mode.'+m),788,40,THEME.gold,15);
  if(m==='xr'){
    if(id==='ct'){
      // CT: the tube and detectors spin round the patient and many attenuation readings build a slice
      const cx=310, cy=230, a=done?0.6:t*1.5; c.strokeStyle='#90a4ae'; c.lineWidth=26; c.beginPath(); c.arc(cx,cy,170,0,7); c.stroke();
      c.fillStyle='#ffccbc'; c.beginPath(); c.ellipse(cx,cy,95,70,0,0,7); c.fill(); c.fillStyle='#eeeeee'; c.beginPath(); c.ellipse(cx,cy+30,18,14,0,0,7); c.fill(); c.fillStyle='#e57373'; c.beginPath(); c.arc(cx-30,cy-10,16,0,7); c.fill();
      const tx1=cx+Math.cos(a)*170, ty1=cy+Math.sin(a)*170; c.fillStyle='#455a64'; c.beginPath(); c.arc(tx1,ty1,16,0,7); c.fill();
      c.fillStyle='rgba(255,235,59,0.18)'; c.beginPath(); c.moveTo(tx1,ty1); c.lineTo(cx-Math.cos(a-0.35)*170,cy-Math.sin(a-0.35)*170); c.lineTo(cx-Math.cos(a+0.35)*170,cy-Math.sin(a+0.35)*170); c.closePath(); c.fill();
      c.strokeStyle=THEME.gold; c.lineWidth=8; c.beginPath(); c.arc(cx,cy,170,a+Math.PI-0.35,a+Math.PI+0.35); c.stroke();
      label(c,tx('c.tube'),clamp(tx1,80,540),clamp(ty1-30,40,420),ink,12); label(c,tx('c.slice'),cx,cy+120,THEME.muted,12);
    } else {
      // plain X-ray: beam from the tube passes through x cm of tissue and darkens the detector
      c.fillStyle='#455a64'; rr(c,40,180,60,80,8); c.fill(); label(c,tx('c.tube'),70,160,ink,12);
      const sw=clamp(r.x*18,0,360), x0=150; c.fillStyle=r.mu>5?'#90a4ae':r.mu>0.4?'#eeeeee':'#ffccbc'; c.fillRect(x0,110,sw,220);
      if(sw>0) label(c,'x = '+fmt(r.x)+' cm',x0+sw/2,350,ink,13);
      for(let i=0;i<7;i++){ const y=130+i*30, s=((t*0.8+i*0.13)%1), xx=100+s*480, pass=xx<x0+sw?1:Math.max(r.Tr,0.04);
        c.strokeStyle='rgba(255,235,59,'+(xx<x0?0.9:xx<x0+sw?0.9-0.8*(xx-x0)/Math.max(sw,1)*(1-r.Tr):0.9*pass)+')'; c.lineWidth=3; c.beginPath(); c.moveTo(Math.max(100,xx-40),y); c.lineTo(xx,y); c.stroke(); }
      const det=Math.round(255*(1-r.Tr)); c.fillStyle=`rgb(${det},${det},${det})`; c.fillRect(560,110,30,220); c.strokeStyle=ink; c.lineWidth=2; c.strokeRect(560,110,30,220); label(c,tx('c.det'),575,90,ink,12);
    }
    // I/I0 against x
    const gx=666, gy=380, gw=250, gh=230, X=v=>gx+gw*v/20, Y=f=>gy-gh*f; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); for(let v=0;v<=20;v+=0.1){ const f=Math.exp(-r.mu*v); if(v) c.lineTo(X(v),Y(f)); else c.moveTo(X(v),Y(f)); } c.stroke();
    c.strokeStyle=THEME.good; c.setLineDash([5,5]); c.beginPath(); c.moveTo(gx,Y(0.5)); c.lineTo(X(Math.min(r.hvt,20)),Y(0.5)); c.lineTo(X(Math.min(r.hvt,20)),gy); c.stroke(); c.setLineDash([]);
    c.fillStyle=THEME.force; c.beginPath(); c.arc(X(r.x),Y(r.Tr),7,0,7); c.fill(); label(c,'I ÷ I₀',gx+20,gy-gh-14,ink,12); label(c,'x (cm)',gx+gw-20,gy+16,ink,12); label(c,'x½ = '+fmt(r.hvt,3)+' cm',788,gy+34,THEME.good,12);
    readout(c,['I ÷ I₀ = e^(−'+fmt(r.mu)+' × '+fmt(r.x)+') = '+fmt(r.Tr*100,2)+' %'],24,24);
  } else if(m==='us'){
    // transducer on the skin sends a pulse; part reflects at the boundary (A-scan on the right)
    const sy=80, by=clamp(80+r.dep*25,120,400);
    c.fillStyle=r.Z1<0.01?'rgba(200,230,255,0.25)':'rgba(79,195,247,0.35)'; c.fillRect(40,sy,540,24); label(c,tx(r.Z1<0.01?'c.air':'c.layer1'),130,sy+12,ink,12);
    c.fillStyle='#ffccbc'; c.fillRect(40,sy+24,540,by-sy-24); c.fillStyle=r.Z2>5?'#eeeeee':'#f48fb1'; c.fillRect(40,by,540,400-by+20); label(c,'Z₂ = '+fmt(r.Z2,4),480,Math.min(by+24,410),THEME.ink,12);
    c.fillStyle='#37474f'; rr(c,260,30,80,50,8); c.fill(); label(c,tx('c.probe'),300,24+8,ink,11);
    if(id==='preg'){ c.fillStyle='rgba(0,0,0,0.35)'; c.beginPath(); c.moveTo(300,sy+24); c.arc(300,sy+24,300,Math.PI*0.3,Math.PI*0.7); c.closePath(); c.fill(); c.fillStyle='rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(300,sy+190,60,36,0.3,0,7); c.fill(); c.beginPath(); c.arc(250,sy+160,24,0,7); c.fill(); label(c,tx('c.bscan'),300,sy+270,'#fff',12); }
    const s=done?0.5:u, down=s<0.5, py=down?sy+24+(by-sy-24)*s*2:by-(by-sy-24)*(s-0.5)*2;
    c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); for(let k=-12;k<=12;k++){ const yy=py+k*1.5, xx=300+8*Math.sin(k*1.2+t*20); if(k===-12) c.moveTo(xx,yy); else c.lineTo(xx,yy); } c.stroke();
    label(c,(down?'↓ ':'↑ ')+(down?'100 %':fmt(r.R*100,2)+' %'),360,py,THEME.vel,12);
    label(c,'d = '+fmt(r.dep,2)+' cm',120,(sy+by)/2,ink,13);
    // A-scan trace
    const gx=660, gy=330, gw=260, gh=200, X=v=>gx+gw*v/300; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); for(let v=0;v<=300;v+=1){ const e=Math.exp(-Math.pow(v-2,2)/4)+clamp(Math.sqrt(r.R),0.03,1)*Math.exp(-Math.pow(v-r.te,2)/6); const y=gy-gh*0.9*clamp(e,0,1.1); if(v) c.lineTo(X(v),y); else c.moveTo(X(v),y); } c.stroke();
    label(c,'t = '+fmt(r.te)+' µs',clamp(X(r.te),700,880),gy+20,THEME.gold,12); label(c,tx('c.ascan'),788,96,ink,12);
    label(c,'R = '+fmt(r.R*100,2)+' %',788,380,r.R>0.5?THEME.force:THEME.good,14);
    readout(c,['R = (('+fmt(r.Z2,4)+' − '+fmt(r.Z1,4)+') ÷ ('+fmt(r.Z2,4)+' + '+fmt(r.Z1,4)+'))²','d = vt ÷ 2 = 1540 × '+fmt(r.te)+' µs ÷ 2'],24,446-70);
  } else if(m==='rn'){
    // a tracer in the thyroid gives off gamma rays; a gamma camera with a lead collimator images them
    c.fillStyle='#37474f'; rr(c,140,40,330,46,8); c.fill(); for(let i=0;i<16;i++){ c.fillStyle='#90a4ae'; c.fillRect(150+i*20,86,4,26); } label(c,tx('c.gcam'),305,62,'#fff',12);
    c.fillStyle='#ffccbc'; c.beginPath(); c.ellipse(305,320,110,90,0,0,7); c.fill(); c.fillRect(255,200,100,60);
    const glow=0.35+0.65*Math.pow(0.5,((done?24:(t*6)%48))/r.Te); c.fillStyle='rgba(255,193,7,'+glow+')'; c.beginPath(); c.ellipse(285,240,26,16,0,0,7); c.ellipse(325,240,26,16,0,0,7); c.fill();
    for(let k=0;k<6;k++){ const s=(t*0.9+k/6)%1, xx=200+k*42, yy=230-s*110; c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); for(let q=0;q<=20;q++){ const y=yy-q; const x=xx+3*Math.sin(q*1.2); if(q) c.lineTo(x,y); else c.moveTo(x,y); } c.stroke(); }
    label(c,'γ',470,170,THEME.gold,16);
    // decay curves
    const gx=660, gy=380, gw=260, gh=240, X=h=>gx+gw*h/48, Y=f=>gy-gh*f; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gy-gh); c.lineTo(gx,gy); c.lineTo(gx+gw,gy); c.stroke();
    const curve=(T,col,dash)=>{ c.strokeStyle=col; c.lineWidth=dash?2:3.5; c.setLineDash(dash?[6,5]:[]); c.beginPath(); for(let h=0;h<=48;h+=0.5){ const y=Y(Math.pow(0.5,h/T)); if(h) c.lineTo(X(h),y); else c.moveTo(X(h),y); } c.stroke(); c.setLineDash([]); };
    curve(r.Tp,THEME.vel,true); curve(r.Tb,THEME.good,true); curve(r.Te,THEME.force,false);
    label(c,'T_P',X(Math.min(r.Tp,44)),Y(0.5)-16,THEME.vel,12); label(c,'T_B',X(Math.min(r.Tb,44)),Y(0.5)+16,THEME.good,12); label(c,'T_E = '+fmt(r.Te,3)+' h',788,gy-gh-14,THEME.force,13);
    label(c,'0',gx,gy+16,THEME.muted,11); label(c,'48 h',gx+gw,gy+16,THEME.muted,11);
    readout(c,['1/T_E = 1/'+fmt(r.Tp)+' + 1/'+fmt(r.Tb),'T_E = '+fmt(r.Te,3)+' h'],24,446-70);
  } else {
    // MRI: a strong field lines up proton spins; they precess at the Larmor frequency and answer a radio pulse
    c.strokeStyle='#90a4ae'; c.lineWidth=40; c.beginPath(); c.ellipse(310,220,200,150,0,0,7); c.stroke(); c.fillStyle='#ffccbc'; rr(c,180,200,260,40,16); c.fill();
    label(c,'B = '+fmt(r.B)+' T',310,40+14,THEME.gold,14);
    for(let i=0;i<6;i++){ const x=200+i*44, y=150, ang=(done?0.5:t*r.B*1.5)+i; c.strokeStyle=THEME.vel; c.lineWidth=3; arrow(c,x,y+18,x+10*Math.cos(ang),y-18,THEME.vel,null,3); c.strokeStyle=THEME.muted; c.lineWidth=1; c.beginPath(); c.ellipse(x,y-18,10,4,0,0,7); c.stroke(); }
    const s=done?0:(t%2)/2; c.strokeStyle=THEME.force; c.lineWidth=2.5; c.beginPath(); for(let x=60;x<=560;x+=3){ const y=330+10*Math.sin(x*0.15*r.B/1.5-t*8)*(s<0.5?1:0.3); if(x===60) c.moveTo(x,y); else c.lineTo(x,y); } c.stroke();
    label(c,tx('c.rf')+' '+fmt(r.fL)+' '+tx('u.mhz'),310,370,THEME.force,13);
    label(c,'f = 42.6 '+tx('u.mhz')+'/T × B',788,120,ink,13); label(c,fmt(r.fL)+' '+tx('u.mhz'),788,170,THEME.gold,16); label(c,tx('c.noion'),788,260,THEME.good,12);
    readout(c,['f = 42.58 × '+fmt(r.B)+' = '+fmt(r.fL)+' '+tx('u.mhz')],24,24);
  }
  c.fillStyle=THEME.panel; rr(c,16,448,928,76,14); c.fill(); c.fillStyle=ink; c.font='900 19px '+CF; c.textAlign='center'; c.textBaseline='middle';
  c.fillText(tx('c.s'+m),480,486,900);
},
problems(p,r,ex){ const m=r.md, cur={from:true};
  if(m==='xr'){ cur.q=tx('q1xr',{mu:fmt(r.mu),x:fmt(r.x)}); cur.steps=['I ÷ I₀ = e^(−μx) = e^(−'+fmt(r.mu)+' × '+fmt(r.x)+')','x½ = ln 2 ÷ μ = 0.693 ÷ '+fmt(r.mu)+' = '+fmt(r.hvt,3)+' cm']; cur.ans=fmt(r.Tr*100,2)+' %, x½ = '+fmt(r.hvt,3)+' cm'; }
  else if(m==='us'){ cur.q=tx('q1us',{Z1:fmt(r.Z1,4),Z2:fmt(r.Z2,4),te:fmt(r.te)}); cur.steps=['R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))² = ('+fmt(r.Z2-r.Z1,4)+' ÷ '+fmt(r.Z2+r.Z1,4)+')²','d = vt ÷ 2 = 1540 × '+fmt(r.te)+' × 10⁻⁶ ÷ 2']; cur.ans='R = '+fmt(r.R*100,2)+' %, d = '+fmt(r.dep,2)+' cm'; }
  else if(m==='rn'){ cur.q=tx('q1rn',{Tp:fmt(r.Tp),Tb:fmt(r.Tb)}); cur.steps=['1/T_E = 1/'+fmt(r.Tp)+' + 1/'+fmt(r.Tb),'T_E = '+fmt(r.Tp)+' × '+fmt(r.Tb)+' ÷ ('+fmt(r.Tp)+' + '+fmt(r.Tb)+') = '+fmt(r.Te,3)+' h','(½)^(24 ÷ '+fmt(r.Te,3)+')']; cur.ans='T_E = '+fmt(r.Te,3)+' h; '+fmt(r.f24*100,2)+' %'; }
  else { cur.q=tx('q1mri',{B:fmt(r.B)}); cur.steps=['f = γB','f = 42.58 × '+fmt(r.B)]; cur.ans='f = '+fmt(r.fL)+' '+tx('u.mhz'); }
  const [mu2,x2]=pick([[0.2,5],[0.5,2],[0.3,4],[0.1,10],[0.6,1]]);
  const q2={q:tx('q2',{mu:mu2,x:x2}),steps:['I ÷ I₀ = e^(−μx) = e^(−'+fmt(mu2*x2)+')','= '+fmt(Math.exp(-mu2*x2),4)],ans:fmt(Math.exp(-mu2*x2)*100,2)+' %'};
  const h3=pick([0.5,1,2,3.5,0.25]);
  const q3={q:tx('q3',{h:h3}),steps:['μ = ln 2 ÷ x½ = 0.693 ÷ '+h3,tx('s3')],ans:'μ = '+fmt(0.693/h3,3)+' cm⁻¹; '+fmt(Math.pow(0.5,4)*100,2)+' %'};
  const [a4,b4,z1,z2]=pick([['air','skin',0.0004,1.63],['gel','skin',1.5,1.63],['fat','muscle',1.38,1.7],['tissue','bone',1.63,7.8]]), R4=Math.pow((z2-z1)/(z2+z1),2);
  const q4={q:tx('q4.'+a4+b4,{a:z1,b:z2}),steps:['R = (('+z2+' − '+z1+') ÷ ('+z2+' + '+z1+'))²','= ('+fmt(z2-z1,4)+' ÷ '+fmt(z2+z1,4)+')²'],ans:'R = '+fmt(R4*100,2)+' %'};
  const [p5,b5]=pick([[6,24],[8,12],[6,6],[13,30],[2,3]]), e5=p5*b5/(p5+b5);
  const q5={q:tx('q5',{p:p5,b:b5}),steps:['1/T_E = 1/'+p5+' + 1/'+b5,'T_E = '+p5+' × '+b5+' ÷ '+(p5+b5)],ans:'T_E = '+fmt(e5,3)+' h'};
  const t6=pick([65,100,130,195,260]);
  const q6={q:tx('q6',{t:t6}),steps:['d = vt ÷ 2','d = 1540 × '+t6+' × 10⁻⁶ ÷ 2'],ans:'d = '+fmt(VS*t6*1e-6/2*100,2)+' cm'};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const KW=x.KW||{}, has=(s,l)=>(l||[]).some(w=>s.includes(w));
  const mk=['mri','rn','us','xr'].find(k=>has(q,KW['m'+k])), md=mk?MK.indexOf(mk):-1; if(md>=0&&MODES[md]!==x.p.md) setP('md',MODES[md],tx('p.md')+' = '+tx('mode.'+MK[md]));
  const used=m=>{ const i=m.index-1, L=m[0].length; nums.forEach(n=>{ if(n.at>=i-1&&n.at<=i+L) n.kind='used'; }); };
  let mm;
  const cre=/(\d+(?:\.\d+)?)\s*(per cm|por cm|प्रति cm|ప్రతి cm|ஒரு cm|ಪ್ರತಿ cm|\/cm|cm(⁻¹|-1)?)/g; let gotx=false;
  while((mm=cre.exec(q))){ if(mm[2]!=='cm'){ setP('mu',+mm[1]); used(mm); } else if(!gotx){ setP('x',+mm[1]); used(mm); gotx=true; } }
  if((mm=/(\d+(?:\.\d+)?)\s*(µs|μs|us\b|microsec|मा[इई]क्रोसेकंड|మైక్రోసెకన|மைக்ரோ வினாடி|ಮೈಕ್ರೋಸೆಕೆಂಡ)/.exec(q))){ setP('te',+mm[1]); used(mm); }
  const hrs=[]; const re=/(\d+(?:\.\d+)?)\s*(hours?|hrs?|h\b|horas?|घंटे|गंटल|గంటల|గంటలు|மணி|ಗಂಟೆ)/g; while((mm=re.exec(q))){ hrs.push([+mm[1],mm.index]); used(mm); }
  if(hrs.length){ const bio=x=>has(q.slice(Math.max(0,x-40),x),KW.bio); const b=hrs.find(h=>bio(h[1])), ph=hrs.find(h=>h!==b);
    if(b) setP('Tb',b[0],tx('p.Tb')+' = '+fmt(b[0])+' h'); if(ph) setP('Tp',ph[0],tx('p.Tp')+' = '+fmt(ph[0])+' h'); }
  if((mm=/(\d+(?:\.\d+)?)\s*(t\b|tesla|टेस्ला|టెస్లా|டெஸ்லா|ಟೆಸ್ಲಾ)/.exec(q))){ setP('B',+mm[1]); used(mm); } },
tests:[
  ["en","chest x-ray attenuation: 10 cm of soft tissue with attenuation coefficient 0.2 cm⁻¹","chest",{"md":"I = I₀e^(−μx)","mu":0.2,"x":10}],
  ["en","ct scan of the head: computed tomography through 3 cm of bone, 0.6 per cm","ct",{"md":"I = I₀e^(−μx)","mu":0.6,"x":3}],
  ["en","pregnancy b-scan: acoustic impedance at a tissue-bone boundary, echo after 130 µs","preg",{"md":"R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))²","te":130}],
  ["en","why the coupling gel? acoustic impedance of air against skin","gel",{"md":"R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))²"}],
  ["en","thyroid scan with a technetium tracer: physical half-life 6 hours, biological half-life 24 hours, effective half-life","thyroid",{"md":"1/T_E = 1/T_P + 1/T_B","Tp":6,"Tb":24}],
  ["en","magnetic resonance imaging: larmor frequency of protons in a 1.5 T mri scanner","mri",{"md":"f = 42.6 × B","B":1.5}],
  ["es","radiografía de tórax: coeficiente de atenuación de 0.2 por cm en 10 cm de tejido","chest",{"mu":0.2,"x":10}],
  ["es","semivida efectiva de un trazador en la tiroides: física 6 horas, biológica 24 horas","thyroid",{"Tp":6,"Tb":24}],
  ["hi","छाती का एक्स-किरण क्षीणन गुणांक, 10 cm ऊतक","chest",{"x":10}],
  ["hi","गर्भावस्था पराध्वनि बी-स्कैन: ध्वनिक प्रतिबाधा","preg",{"md":"R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))²"}],
  ["te","థైరాయిడ్ స్కాన్: ప్రభావిత అర్ధ జీవిత కాలం, ట్రేసర్","thyroid",{"md":"1/T_E = 1/T_P + 1/T_B"}],
  ["te","సీటీ స్కాన్ క్షీణత గుణకం, 3 cm ఎముక","ct",{"x":3}],
  ["ta","காந்த ஒத்ததிர்வுப் படமெடுப்பு: 3 டெஸ்லா எம்ஆர்ஐ, லார்மர் அதிர்வெண்","mri",{"B":3}],
  ["ta","இணைப்புக் களிம்பு ஏன்? காற்று-தோல் ஒலித் தடை","gel",{"md":"R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))²"}],
  ["kn","ಗರ್ಭಾವಸ್ಥೆ ಶ್ರವಣಾತೀತ ಬಿ-ಸ್ಕ್ಯಾನ್: ಧ್ವನಿ ಪ್ರತಿರೋಧ","preg",{"md":"R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))²"}],
  ["kn","ಥೈರಾಯ್ಡ್ ಸ್ಕ್ಯಾನ್: ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು, ಜಾಡುಕಾರಕ","thyroid",{"md":"1/T_E = 1/T_P + 1/T_B"}]
],
i18n:{
 en:{
  "sw.ex.chest":"A chest X-ray sends X-rays through the body onto a detector. Bones stop more of them than soft tissue, so they show up white.","sw.ex.ct":"A CT scanner spins an X-ray tube around the body and a computer builds slices (cross-section pictures) from many readings.","sw.ex.preg":"A pregnancy scan sends very high-pitched sound (ultrasound) into the body and listens for echoes.","sw.ex.gel":"Before an ultrasound scan, the nurse spreads gel on the skin. Why?","sw.ex.thyroid":"For a thyroid scan, the patient takes a weak radioactive <b>tracer</b> that collects in the thyroid; a gamma camera then takes its picture.","sw.ex.mri":"An MRI scanner uses a very strong magnet and radio waves to picture the inside of the body, with no X-rays.","sw.xr1":"Each material has a <b>half thickness</b>: the depth that lets through half the X-rays. Here it is 0.693 ÷ {mu} = <b>{hvt} cm</b> (0.693 is a fixed number for halving; {mu} says how strongly this tissue absorbs).","sw.xrNone":"{x} cm is more than 50 half thicknesses, so the beam is halved again and again: practically <b>nothing</b> gets through (0 %). This would be a solid white shadow.","sw.xrZero":"With 0 cm of tissue nothing is in the way: <b>100 %</b> gets through.","sw.xrN":"{x} cm is {x} ÷ {hvt} {eq} {n} half thicknesses, so the beam is halved about {n} times: <b>{T} %</b> gets through.","sw.xrTiny":"That is practically nothing: this would be a solid white shadow.","sw.xr3":"Denser material such as bone absorbs more, so less gets through and it looks <b>brighter</b> on the picture.","sw.us1":"Sound bounces back (an <b>echo</b>) where it meets a new material. How much bounces depends on the <b>impedance</b> (how hard it is for sound to pass through): {Z1} then {Z2}.","sw.us2":"Difference ÷ total = {d} ÷ {tot} = {q}; times itself {eq} <b>{R} %</b> bounces back, {T} % goes on.","sw.usAir":"From an air gap almost everything bounces: that is why the gel is needed.","sw.usSame":"Same impedance: no echo at all.","sw.us3":"The echo came back after {te} µs (millionths of a second). Sound goes about 1,540 m/s in the body, there and back, so the boundary is <b>{dep} cm</b> deep.","sw.rn1":"The tracer fades in two ways: it decays by itself (half gone every {Tp} h) and the body clears it out (half gone every {Tb} h). Together it fades faster.","sw.rn2":"Combined <b>half-life</b> (time to halve) = {Tp} × {Tb} ÷ ({Tp} + {Tb}) = <b>{Te} h</b>. That is shorter than either one.","sw.rnNone":"In 24 h it halves more than 50 times, so practically <b>none</b> is left (0 %). A good tracer lasts hours, not years.","sw.rnLeft":"After 24 h it has halved 24 ÷ {Te} {eq} {n} times, so <b>{f} %</b> is left. A good tracer lasts hours, not years.","sw.mri1":"The magnet makes the tiny centres of hydrogen atoms in the body wobble like spinning tops. A radio pulse at just the right speed tips them, and they send a signal back.","sw.mri2":"They wobble 42.58 million times a second for every tesla (T, the unit of magnet strength): 42.58 × {B} = <b>{fL} MHz</b> (million times a second).","sw.mri3":"There is no harmful radiation, but the magnet is so strong that keys, coins and phones must be kept away.","sw.safety":"These are physics ideas for the classroom, not medical advice: for any health question or scan, see a doctor.","sw.try.xr":"Try it: raise the thickness slider and watch the beam behind the body get weaker.","sw.try.us":"Try it: make the two impedances equal and watch the echo disappear.","sw.try.rn":"Try it: make the body's half-life shorter and watch the activity fall faster.","sw.try.mri":"Try it: raise the magnet slider and watch the radio frequency rise.",
  "name":"Medical Physics: X-rays & CT, Ultrasound, Tracers & MRI",
  "fsub":"X-ray attenuation I = I₀e^(−μx), half-value thickness x½ = ln 2 ÷ μ; acoustic impedance Z = ρc (Z in 10⁶ kg m⁻² s⁻¹), reflected fraction R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))², echo depth d = vt ÷ 2 (v ≈ 1540 m/s); effective half-life 1/T_E = 1/T_P + 1/T_B; MRI: protons precess at f = 42.6 MHz per tesla",
  "idea":"Doctors see inside the body using physics. X-rays are absorbed more by bone than by soft tissue, and CT combines many X-ray views into slices. Ultrasound echoes from boundaries where the acoustic impedance changes. A radioactive tracer collects in an organ and a gamma camera images it, while its activity falls with both physical decay and the body clearing it. MRI uses a strong magnet and radio waves, with no ionising radiation. General education only: see a doctor for any health question.",
  "u.mhz":"MHz",
  "p.md":"what to show","p.mu":"attenuation coefficient μ","p.x":"thickness x","p.Z1":"impedance Z₁ (10⁶ kg m⁻² s⁻¹)","p.Z2":"impedance Z₂ (10⁶ kg m⁻² s⁻¹)","p.te":"echo time t","p.Tp":"physical half-life T_P","p.Tb":"biological half-life T_B","p.B":"magnetic field B",
  "ex.chest":"🩻 Chest X-ray: attenuation in tissue","ex.ct":"🌀 CT scanner: slices from many X-rays","ex.preg":"🤰 Pregnancy ultrasound B-scan","ex.gel":"🧴 Why the ultrasound gel?","ex.thyroid":"🦋 Thyroid scan with a tracer","ex.mri":"🧲 MRI scanner: protons and radio waves",
  "mode.xr":"X-ray attenuation and CT","mode.us":"ultrasound and impedance","mode.rn":"tracers and effective half-life","mode.mri":"MRI outline",
  "v.tr":"fraction transmitted I ÷ I₀","v.hvt":"half-value thickness x½","v.R":"fraction reflected R","v.T":"fraction transmitted","v.dep":"depth of the boundary","v.Te":"effective half-life T_E","v.f24":"activity left after 24 h","v.fL":"Larmor frequency f",
  "xr1":"With μ = {mu} cm⁻¹, {x} cm lets through I ÷ I₀ = e^(−μx) = {tr} %. Every {hvt} cm (the half-value thickness) halves the beam.",
  "xr2":"Bone has a larger μ than soft tissue, so it casts a white shadow. A CT scanner spins the tube round the patient and a computer builds slices from many readings.",
  "us1":"At a boundary from Z₁ = {Z1} to Z₂ = {Z2}, R = {R} % of the pulse reflects and {T} % goes on. An echo after {te} µs means a depth of {dep} cm.",
  "us2":"A-scan: echo times along one line give depths. B-scan: many lines side by side make a picture. Gel removes the air gap that would reflect almost everything.",
  "rn1":"Physical half-life {Tp} h and biological half-life {Tb} h give an effective half-life of {Te} h; after 24 h about {f24} % of the activity is left.",
  "rn2":"A good tracer emits gamma rays (they leave the body), has a half-life of hours, and is chemically taken up by the organ being studied.",
  "mri1":"In a {B} T field hydrogen nuclei (protons) precess at {fL} MHz. A radio pulse at that frequency tips them; their signal as they relax builds the image.",
  "mri2":"Different tissues relax at different rates, giving contrast in soft tissue. There is no ionising radiation, but metal objects must be kept away from the magnet.",
  "ask.xr":"Ask: why do radiographers stand behind a lead screen, while the patient gets only a short exposure?",
  "ask.us":"Ask: why is ultrasound, not X-rays, used to check a baby before birth?",
  "ask.rn":"Ask: why would a tracer with a half-life of 10 years be a poor choice?",
  "ask.mri":"Ask: why must patients remove keys, coins and phones before an MRI scan?",
  "x.chest":"A chest X-ray gives a small dose, roughly like a few days of natural background radiation. The lungs (mostly air) look dark and the ribs white.",
  "x.ct":"A CT scan takes hundreds of X-ray readings from all round the body and gives a much more detailed picture, but a larger dose than one X-ray.",
  "x.preg":"In a B-scan the probe sends pulses along many lines; each echo becomes a bright dot at its depth, building a live picture of the baby.",
  "x.gel":"Air and skin have very different impedances, so about 99.9 % of the sound would bounce back from an air gap. The gel matches the skin, so the sound gets in.",
  "x.thyroid":"Technetium-99m (6 h half-life) emits gamma rays and is used in millions of scans a year; iodine tracers show how the thyroid takes up iodine.",
  "x.mri":"Hospital MRI magnets are usually 1.5 T or 3 T, tens of thousands of times stronger than the Earth's field; their coils are cooled to stay superconducting.",
  "safe":"These are physics ideas for the classroom, not medical advice: for any health question or scan, see a doctor.",
  "q1xr":"On the board: X-rays pass through {x} cm of material with attenuation coefficient {mu} cm⁻¹. What fraction gets through, and what is the half-value thickness?",
  "q1us":"On the board: an ultrasound pulse meets a boundary from Z₁ = {Z1} to Z₂ = {Z2} (× 10⁶ kg m⁻² s⁻¹); the echo returns after {te} µs. Find the fraction reflected and the depth. (v = 1540 m/s)",
  "q1rn":"On the board: a tracer has a physical half-life of {Tp} h and a biological half-life of {Tb} h. Find the effective half-life and the fraction left after 24 h.",
  "q1mri":"On the board: protons precess at 42.58 MHz per tesla. Find the frequency of the radio pulse needed in a {B} T scanner.",
  "q2":"X-rays pass through {x} cm of tissue with μ = {mu} cm⁻¹. What percentage of the intensity gets through?",
  "q3":"A material has a half-value thickness of {h} cm. Find its attenuation coefficient and the fraction left after 4 half-value thicknesses.",
  "q4.airskin":"Find the fraction of ultrasound reflected at an air–skin boundary. (Z_air = {a}, Z_skin = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.gelskin":"Find the fraction of ultrasound reflected at a gel–skin boundary. (Z_gel = {a}, Z_skin = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.fatmuscle":"Find the fraction of ultrasound reflected at a fat–muscle boundary. (Z_fat = {a}, Z_muscle = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.tissuebone":"Find the fraction of ultrasound reflected at a soft tissue–bone boundary. (Z_tissue = {a}, Z_bone = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q5":"A tracer has a physical half-life of {p} h and a biological half-life of {b} h. Find its effective half-life.",
  "q6":"An ultrasound echo returns {t} µs after the pulse. How deep is the boundary? (v = 1540 m/s)",
  "s3":"after 4 half-value thicknesses: (½)⁴",
  "c.tube":"X-ray tube","c.slice":"slice of the body","c.det":"detector","c.air":"air gap","c.layer1":"gel","c.probe":"probe","c.bscan":"B-scan image","c.ascan":"A-scan: echo against time","c.gcam":"gamma camera + collimator","c.rf":"radio pulse","c.noion":"no ionising radiation",
  "c.sxr":"denser material, larger μ → less gets through → brighter shadow","c.sus":"echoes come from changes in acoustic impedance","c.srn":"activity falls by physical decay and by the body clearing it","c.smri":"strong field + radio pulse → signal from protons"
 },
 es:{
  "sw.ex.chest":"Una radiografía de tórax envía rayos X a través del cuerpo hasta un detector. Los huesos detienen más que los tejidos blandos, así que salen blancos.","sw.ex.ct":"Un escáner de TC hace girar un tubo de rayos X alrededor del cuerpo y una computadora arma cortes (imágenes en sección) a partir de muchas lecturas.","sw.ex.preg":"Una ecografía de embarazo envía un sonido muy agudo (ultrasonido) al cuerpo y escucha los ecos.","sw.ex.gel":"Antes de una ecografía, la enfermera pone gel sobre la piel. ¿Por qué?","sw.ex.thyroid":"Para una gammagrafía de tiroides, el paciente toma un <b>trazador</b> radiactivo débil que se acumula en la tiroides; luego una gammacámara toma la imagen.","sw.ex.mri":"Un escáner de resonancia magnética usa un imán muy fuerte y ondas de radio para ver el interior del cuerpo, sin rayos X.","sw.xr1":"Cada material tiene un <b>espesor de semirreducción</b>: el grosor que deja pasar la mitad de los rayos X. Aquí es 0.693 ÷ {mu} = <b>{hvt} cm</b> (0.693 es un número fijo para reducir a la mitad; {mu} dice cuánto absorbe este tejido).","sw.xrNone":"{x} cm son más de 50 espesores de semirreducción, así que el haz se reduce a la mitad una y otra vez: prácticamente <b>nada</b> pasa (0 %). Sería una sombra blanca sólida.","sw.xrZero":"Con 0 cm de tejido no hay nada en medio: pasa el <b>100 %</b>.","sw.xrN":"{x} cm son {x} ÷ {hvt} {eq} {n} espesores de semirreducción, así que el haz se reduce a la mitad unas {n} veces: pasa el <b>{T} %</b>.","sw.xrTiny":"Eso es prácticamente nada: sería una sombra blanca sólida.","sw.xr3":"Un material más denso, como el hueso, absorbe más, así que pasa menos y se ve <b>más claro</b> en la imagen.","sw.us1":"El sonido rebota (un <b>eco</b>) donde encuentra un material nuevo. Cuánto rebota depende de la <b>impedancia</b> (lo difícil que le resulta al sonido atravesarlo): {Z1} y luego {Z2}.","sw.us2":"Diferencia ÷ total = {d} ÷ {tot} = {q}; multiplicado por sí mismo {eq} rebota el <b>{R} %</b>, y sigue el {T} %.","sw.usAir":"Con una capa de aire casi todo rebota: por eso hace falta el gel.","sw.usSame":"Misma impedancia: no hay ningún eco.","sw.us3":"El eco volvió tras {te} µs (millonésimas de segundo). El sonido va a unos 1,540 m/s en el cuerpo, de ida y vuelta, así que el límite está a <b>{dep} cm</b> de profundidad.","sw.rn1":"El trazador desaparece de dos maneras: se desintegra solo (la mitad cada {Tp} h) y el cuerpo lo elimina (la mitad cada {Tb} h). Juntas lo hacen desaparecer más rápido.","sw.rn2":"<b>Semivida</b> combinada (tiempo para reducirse a la mitad) = {Tp} × {Tb} ÷ ({Tp} + {Tb}) = <b>{Te} h</b>. Es más corta que cualquiera de las dos.","sw.rnNone":"En 24 h se reduce a la mitad más de 50 veces, así que prácticamente <b>no queda nada</b> (0 %). Un buen trazador dura horas, no años.","sw.rnLeft":"Tras 24 h se ha reducido a la mitad 24 ÷ {Te} {eq} {n} veces, así que queda el <b>{f} %</b>. Un buen trazador dura horas, no años.","sw.mri1":"El imán hace que los diminutos centros de los átomos de hidrógeno del cuerpo se tambaleen como peonzas. Un pulso de radio a la velocidad justa los inclina, y ellos devuelven una señal.","sw.mri2":"Se tambalean 42.58 millones de veces por segundo por cada tesla (T, la unidad de fuerza del imán): 42.58 × {B} = <b>{fL} MHz</b> (millones de veces por segundo).","sw.mri3":"No hay radiación dañina, pero el imán es tan fuerte que las llaves, monedas y teléfonos deben quedar lejos.","sw.safety":"Son ideas de física para clase, no consejos médicos: ante cualquier duda de salud o prueba médica, consulta a un médico.","sw.try.xr":"Pruébalo: sube el control de espesor y mira cómo se debilita el haz detrás del cuerpo.","sw.try.us":"Pruébalo: iguala las dos impedancias y mira cómo desaparece el eco.","sw.try.rn":"Pruébalo: acorta la semivida biológica y mira cómo la actividad baja más rápido.","sw.try.mri":"Pruébalo: sube el control del imán y mira cómo sube la frecuencia de radio.",
  "name":"Física médica: rayos X y TC, ultrasonido, trazadores y resonancia magnética",
  "fsub":"atenuación de rayos X I = I₀e^(−μx), espesor de semirreducción x½ = ln 2 ÷ μ; impedancia acústica Z = ρc (Z en 10⁶ kg m⁻² s⁻¹), fracción reflejada R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))², profundidad del eco d = vt ÷ 2 (v ≈ 1540 m/s); semivida efectiva 1/T_E = 1/T_P + 1/T_B; resonancia: los protones precesan a f = 42.6 MHz por tesla",
  "idea":"Los médicos ven dentro del cuerpo gracias a la física. El hueso absorbe más rayos X que el tejido blando, y la TC combina muchas vistas en cortes. El ultrasonido rebota en los límites donde cambia la impedancia acústica. Un trazador radiactivo se acumula en un órgano y una gammacámara lo fotografía, mientras su actividad cae por la desintegración y por la eliminación del cuerpo. La resonancia magnética usa un imán potente y ondas de radio, sin radiación ionizante. Solo educación general: consulta a un médico ante cualquier duda de salud.",
  "u.mhz":"MH⁠z",
  "p.md":"qué mostrar","p.mu":"coeficiente de atenuación μ","p.x":"espesor x","p.Z1":"impedancia Z₁ (10⁶ kg m⁻² s⁻¹)","p.Z2":"impedancia Z₂ (10⁶ kg m⁻² s⁻¹)","p.te":"tiempo del eco t","p.Tp":"semivida física T_P","p.Tb":"semivida biológica T_B","p.B":"campo magnético B",
  "ex.chest":"🩻 Radiografía de tórax: atenuación en el tejido","ex.ct":"🌀 Escáner TC: cortes con muchos rayos X","ex.preg":"🤰 Ecografía de embarazo (modo B)","ex.gel":"🧴 ¿Por qué el gel de ecografía?","ex.thyroid":"🦋 Gammagrafía de tiroides con trazador","ex.mri":"🧲 Resonancia magnética: protones y ondas de radio",
  "mode.xr":"atenuación de rayos X y TC","mode.us":"ultrasonido e impedancia","mode.rn":"trazadores y semivida efectiva","mode.mri":"idea de la resonancia",
  "v.tr":"fracción transmitida I ÷ I₀","v.hvt":"espesor de semirreducción x½","v.R":"fracción reflejada R","v.T":"fracción transmitida","v.dep":"profundidad del límite","v.Te":"semivida efectiva T_E","v.f24":"actividad que queda a las 24 h","v.fL":"frecuencia de Larmor f",
  "xr1":"Con μ = {mu} cm⁻¹, {x} cm dejan pasar I ÷ I₀ = e^(−μx) = {tr} %. Cada {hvt} cm (el espesor de semirreducción) reduce el haz a la mitad.",
  "xr2":"El hueso tiene mayor μ que el tejido blando y deja una sombra blanca. Un escáner TC gira el tubo alrededor del paciente y un ordenador construye cortes con muchas lecturas.",
  "us1":"En un límite de Z₁ = {Z1} a Z₂ = {Z2}, se refleja el {R} % del pulso y sigue el {T} %. Un eco a los {te} µs significa una profundidad de {dep} cm.",
  "us2":"Modo A: los tiempos de eco a lo largo de una línea dan profundidades. Modo B: muchas líneas juntas forman una imagen. El gel elimina la capa de aire que lo reflejaría casi todo.",
  "rn1":"Una semivida física de {Tp} h y una biológica de {Tb} h dan una semivida efectiva de {Te} h; a las 24 h queda alrededor del {f24} % de la actividad.",
  "rn2":"Un buen trazador emite rayos gamma (salen del cuerpo), tiene una semivida de horas y el órgano estudiado lo capta químicamente.",
  "mri1":"En un campo de {B} T los núcleos de hidrógeno (protones) precesan a {fL} MHz. Un pulso de radio a esa frecuencia los inclina; su señal al relajarse forma la imagen.",
  "mri2":"Cada tejido se relaja a distinto ritmo, lo que da contraste en los tejidos blandos. No hay radiación ionizante, pero los objetos metálicos deben alejarse del imán.",
  "ask.xr":"Pregunta: ¿por qué el técnico se coloca tras una pantalla de plomo mientras el paciente recibe solo una exposición breve?",
  "ask.us":"Pregunta: ¿por qué se usa ultrasonido y no rayos X para revisar a un bebé antes de nacer?",
  "ask.rn":"Pregunta: ¿por qué sería mala idea un trazador con una semivida de 10 años?",
  "ask.mri":"Pregunta: ¿por qué hay que quitarse llaves, monedas y móviles antes de una resonancia?",
  "x.chest":"Una radiografía de tórax da una dosis pequeña, como unos pocos días de radiación natural de fondo. Los pulmones (casi todo aire) se ven oscuros y las costillas blancas.",
  "x.ct":"Una TC toma cientos de lecturas de rayos X alrededor del cuerpo y da una imagen mucho más detallada, pero con más dosis que una radiografía.",
  "x.preg":"En el modo B la sonda envía pulsos por muchas líneas; cada eco se vuelve un punto brillante a su profundidad y forma una imagen en vivo del bebé.",
  "x.gel":"El aire y la piel tienen impedancias muy distintas, así que un 99.9 % del sonido rebotaría en una capa de aire. El gel se parece a la piel y el sonido entra.",
  "x.thyroid":"El tecnecio-99m (semivida de 6 h) emite rayos gamma y se usa en millones de estudios al año; los trazadores de yodo muestran cómo capta yodo la tiroides.",
  "x.mri":"Los imanes de resonancia de hospital suelen ser de 1.5 T o 3 T, decenas de miles de veces más que el campo terrestre; sus bobinas se enfrían para ser superconductoras.",
  "safe":"Son ideas de física para el aula, no consejo médico: ante cualquier duda de salud o prueba, consulta a un médico.",
  "q1xr":"En la pizarra: rayos X atraviesan {x} cm de un material con coeficiente de atenuación {mu} cm⁻¹. ¿Qué fracción pasa y cuál es el espesor de semirreducción?",
  "q1us":"En la pizarra: un pulso de ultrasonido llega a un límite de Z₁ = {Z1} a Z₂ = {Z2} (× 10⁶ kg m⁻² s⁻¹); el eco vuelve a los {te} µs. Halla la fracción reflejada y la profundidad. (v = 1540 m/s)",
  "q1rn":"En la pizarra: un trazador tiene una semivida física de {Tp} h y una biológica de {Tb} h. Halla la semivida efectiva y la fracción que queda a las 24 h.",
  "q1mri":"En la pizarra: los protones precesan a 42.58 MHz por tesla. Halla la frecuencia del pulso de radio necesaria en un escáner de {B} T.",
  "q2":"Rayos X atraviesan {x} cm de tejido con μ = {mu} cm⁻¹. ¿Qué porcentaje de la intensidad pasa?",
  "q3":"Un material tiene un espesor de semirreducción de {h} cm. Halla su coeficiente de atenuación y la fracción que queda tras 4 espesores de semirreducción.",
  "q4.airskin":"Halla la fracción de ultrasonido reflejada en un límite aire–piel. (Z_aire = {a}, Z_piel = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.gelskin":"Halla la fracción de ultrasonido reflejada en un límite gel–piel. (Z_gel = {a}, Z_piel = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.fatmuscle":"Halla la fracción de ultrasonido reflejada en un límite grasa–músculo. (Z_grasa = {a}, Z_músculo = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.tissuebone":"Halla la fracción de ultrasonido reflejada en un límite tejido blando–hueso. (Z_tejido = {a}, Z_hueso = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q5":"Un trazador tiene una semivida física de {p} h y una biológica de {b} h. Halla su semivida efectiva.",
  "q6":"Un eco de ultrasonido vuelve {t} µs después del pulso. ¿A qué profundidad está el límite? (v = 1540 m/s)",
  "s3":"tras 4 espesores de semirreducción: (½)⁴",
  "c.tube":"tubo de rayos X","c.slice":"corte del cuerpo","c.det":"detector","c.air":"capa de aire","c.layer1":"gel de contacto","c.probe":"sonda","c.bscan":"imagen en modo B","c.ascan":"modo A: eco frente al tiempo","c.gcam":"gammacámara + colimador","c.rf":"pulso de radio","c.noion":"sin radiación ionizante",
  "c.sxr":"material más denso, μ mayor → pasa menos → sombra más clara","c.sus":"los ecos vienen de cambios de impedancia acústica","c.srn":"la actividad cae por desintegración y por eliminación del cuerpo","c.smri":"campo intenso + pulso de radio → señal de los protones"
 },
 hi:{
  "sw.ex.chest":"छाती का एक्स-रे शरीर के आर-पार एक्स-किरणें एक संसूचक पर भेजता है। हड्डियाँ नरम ऊतकों से ज़्यादा किरणें रोकती हैं, इसलिए वे सफ़ेद दिखती हैं।","sw.ex.ct":"सीटी स्कैनर एक्स-किरण नली को शरीर के चारों ओर घुमाता है और कंप्यूटर बहुत सारे मापों से परतें (काट के चित्र) बनाता है।","sw.ex.preg":"गर्भावस्था की जाँच शरीर में बहुत ऊँची ध्वनि (पराश्रव्य) भेजती है और प्रतिध्वनियाँ सुनती है।","sw.ex.gel":"पराश्रव्य जाँच से पहले नर्स त्वचा पर जेल लगाती है। क्यों?","sw.ex.thyroid":"थायरॉइड की जाँच के लिए मरीज़ एक कमज़ोर रेडियोधर्मी <b>अनुरेखक</b> लेता है जो थायरॉइड में जमा होता है; फिर एक गामा कैमरा उसका चित्र लेता है।","sw.ex.mri":"एमआरआई स्कैनर बहुत प्रबल चुंबक और रेडियो तरंगों से शरीर के अंदर का चित्र बनाता है, बिना एक्स-किरणों के।","sw.xr1":"हर पदार्थ की एक <b>अर्ध-मान मोटाई</b> होती है: वह मोटाई जो आधी एक्स-किरणें पार जाने दे। यहाँ यह 0.693 ÷ {mu} = <b>{hvt} cm</b> है (0.693 आधा करने की एक निश्चित संख्या है; {mu} बताता है कि यह ऊतक कितना सोखता है)।","sw.xrNone":"{x} cm, 50 से ज़्यादा अर्ध-मान मोटाइयाँ है, इसलिए किरण-पुंज बार-बार आधा होता है: लगभग <b>कुछ भी</b> पार नहीं जाता (0 %)। यह एक ठोस सफ़ेद छाया होगी।","sw.xrZero":"0 cm ऊतक पर रास्ते में कुछ नहीं: <b>100 %</b> पार जाता है।","sw.xrN":"{x} cm = {x} ÷ {hvt} {eq} {n} अर्ध-मान मोटाइयाँ, इसलिए किरण-पुंज लगभग {n} बार आधा होता है: <b>{T} %</b> पार जाता है।","sw.xrTiny":"यह लगभग कुछ नहीं है: यह एक ठोस सफ़ेद छाया होगी।","sw.xr3":"हड्डी जैसा ज़्यादा घना पदार्थ ज़्यादा सोखता है, इसलिए कम पार जाता है और चित्र पर वह <b>ज़्यादा चमकीला</b> दिखता है।","sw.us1":"ध्वनि जहाँ नए पदार्थ से मिलती है वहाँ लौट आती है (<b>प्रतिध्वनि</b>)। कितनी लौटती है, यह <b>प्रतिबाधा</b> (ध्वनि के लिए पार जाना कितना कठिन है) पर निर्भर है: पहले {Z1} फिर {Z2}।","sw.us2":"अंतर ÷ कुल = {d} ÷ {tot} = {q}; इसे इसी से गुणा करें {eq} <b>{R} %</b> लौटती है, {T} % आगे जाती है।","sw.usAir":"हवा की परत से लगभग सब लौट आता है: इसीलिए जेल चाहिए।","sw.usSame":"प्रतिबाधा बराबर: कोई प्रतिध्वनि नहीं।","sw.us3":"प्रतिध्वनि {te} µs (सेकंड का दस लाखवाँ भाग) बाद लौटी। शरीर में ध्वनि लगभग 1,540 m/s से जाती और लौटती है, इसलिए सीमा <b>{dep} cm</b> गहरी है।","sw.rn1":"अनुरेखक दो तरह से घटता है: वह अपने आप क्षय होता है (हर {Tp} h में आधा) और शरीर उसे बाहर निकालता है (हर {Tb} h में आधा)। दोनों मिलकर वह और तेज़ी से घटता है।","sw.rn2":"मिली-जुली <b>अर्ध-आयु</b> (आधा होने का समय) = {Tp} × {Tb} ÷ ({Tp} + {Tb}) = <b>{Te} h</b>। यह दोनों में से किसी से भी छोटी है।","sw.rnNone":"24 h में यह 50 से ज़्यादा बार आधा होता है, इसलिए लगभग <b>कुछ नहीं</b> बचता (0 %)। अच्छा अनुरेखक घंटों चलता है, सालों नहीं।","sw.rnLeft":"24 h बाद यह 24 ÷ {Te} {eq} {n} बार आधा हो चुका है, इसलिए <b>{f} %</b> बचा है। अच्छा अनुरेखक घंटों चलता है, सालों नहीं।","sw.mri1":"चुंबक शरीर में हाइड्रोजन परमाणुओं के छोटे केंद्रों को लट्टू की तरह डगमगाता है। ठीक सही चाल वाला रेडियो स्पंद उन्हें झुका देता है, और वे एक संकेत वापस भेजते हैं।","sw.mri2":"वे हर टेस्ला (T, चुंबक की ताकत की इकाई) पर एक सेकंड में 4.258 करोड़ बार डगमगाते हैं: 42.58 × {B} = <b>{fL} MHz</b> (सेकंड में लाखों बार)।","sw.mri3":"कोई हानिकारक विकिरण नहीं है, पर चुंबक इतना प्रबल है कि चाबियाँ, सिक्के और फ़ोन दूर रखने पड़ते हैं।","sw.safety":"ये कक्षा के लिए भौतिकी के विचार हैं, चिकित्सा सलाह नहीं: स्वास्थ्य या जाँच के किसी भी प्रश्न के लिए डॉक्टर से मिलिए।","sw.try.xr":"करके देखिए: मोटाई का स्लाइडर बढ़ाइए और शरीर के पीछे किरण-पुंज को कमज़ोर होते देखिए।","sw.try.us":"करके देखिए: दोनों प्रतिबाधाएँ बराबर कीजिए और प्रतिध्वनि को गायब होते देखिए।","sw.try.rn":"करके देखिए: जैविक अर्ध-आयु छोटी कीजिए और सक्रियता को तेज़ी से घटते देखिए।","sw.try.mri":"करके देखिए: चुंबक का स्लाइडर बढ़ाइए और रेडियो आवृत्ति को बढ़ते देखिए।",
  "name":"चिकित्सा भौतिकी: एक्स-किरण और सीटी, पराध्वनि, अनुरेखक और एमआरआई",
  "fsub":"एक्स-किरण क्षीणन I = I₀e^(−μx), अर्ध-मान मोटाई x½ = ln 2 ÷ μ; ध्वनिक प्रतिबाधा Z = ρc (Z, 10⁶ kg m⁻² s⁻¹ में), परावर्तित भाग R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))², प्रतिध्वनि गहराई d = vt ÷ 2 (v ≈ 1540 m/s); प्रभावी अर्ध-आयु 1/T_E = 1/T_P + 1/T_B; एमआरआई: प्रोटॉन प्रति टेस्ला 42.6 मेगाहर्ट्ज़ पर पुरस्सरण करते हैं",
  "idea":"डॉक्टर भौतिकी की सहायता से शरीर के भीतर देखते हैं। हड्डी कोमल ऊतक से अधिक एक्स-किरणें सोखती है, और सीटी अनेक एक्स-किरण दृश्यों को परतों में जोड़ता है। पराध्वनि उन सीमाओं से लौटती है जहाँ ध्वनिक प्रतिबाधा बदलती है। रेडियोधर्मी अनुरेखक किसी अंग में जमा होता है और गामा कैमरा उसका चित्र लेता है; उसकी सक्रियता क्षय और शरीर द्वारा निष्कासन दोनों से घटती है। एमआरआई प्रबल चुंबक और रेडियो तरंगों का उपयोग करता है, आयनकारी विकिरण के बिना। केवल सामान्य शिक्षा: स्वास्थ्य के किसी भी प्रश्न के लिए डॉक्टर से मिलें।",
  "u.mhz":"मेगाहर्ट्ज़",
  "p.md":"क्या दिखाएँ","p.mu":"क्षीणन गुणांक μ","p.x":"मोटाई x","p.Z1":"प्रतिबाधा Z₁ (10⁶ kg m⁻² s⁻¹)","p.Z2":"प्रतिबाधा Z₂ (10⁶ kg m⁻² s⁻¹)","p.te":"प्रतिध्वनि समय t","p.Tp":"भौतिक अर्ध-आयु T_P","p.Tb":"जैविक अर्ध-आयु T_B","p.B":"चुंबकीय क्षेत्र B",
  "ex.chest":"🩻 छाती का एक्स-किरण चित्र: ऊतक में क्षीणन","ex.ct":"🌀 सीटी स्कैनर: अनेक एक्स-किरणों से परतें","ex.preg":"🤰 गर्भावस्था पराध्वनि बी-स्कैन","ex.gel":"🧴 पराध्वनि में जेल क्यों?","ex.thyroid":"🦋 अनुरेखक से थायरॉइड स्कैन","ex.mri":"🧲 एमआरआई स्कैनर: प्रोटॉन और रेडियो तरंगें",
  "mode.xr":"एक्स-किरण क्षीणन और सीटी","mode.us":"पराध्वनि और प्रतिबाधा","mode.rn":"अनुरेखक और प्रभावी अर्ध-आयु","mode.mri":"एमआरआई की रूपरेखा",
  "v.tr":"पारगत भाग I ÷ I₀","v.hvt":"अर्ध-मान मोटाई x½","v.R":"परावर्तित भाग R","v.T":"पारगत भाग","v.dep":"सीमा की गहराई","v.Te":"प्रभावी अर्ध-आयु T_E","v.f24":"24 h बाद शेष सक्रियता","v.fL":"लार्मर आवृत्ति f",
  "xr1":"μ = {mu} cm⁻¹ के साथ {x} cm से I ÷ I₀ = e^(−μx) = {tr} % पार होता है। हर {hvt} cm (अर्ध-मान मोटाई) किरणपुंज को आधा कर देता है।",
  "xr2":"हड्डी का μ कोमल ऊतक से अधिक है, इसलिए वह सफ़ेद छाया बनाती है। सीटी स्कैनर नली को रोगी के चारों ओर घुमाता है और कंप्यूटर अनेक मापों से परतें बनाता है।",
  "us1":"Z₁ = {Z1} से Z₂ = {Z2} की सीमा पर स्पंद का {R} % परावर्तित होता है और {T} % आगे जाता है। {te} µs बाद प्रतिध्वनि का अर्थ {dep} cm गहराई है।",
  "us2":"ए-स्कैन: एक रेखा पर प्रतिध्वनि समय से गहराइयाँ। बी-स्कैन: अनेक रेखाएँ साथ मिलकर चित्र बनाती हैं। जेल वायु की परत हटाता है जो लगभग सब कुछ लौटा देती।",
  "rn1":"भौतिक अर्ध-आयु {Tp} h और जैविक अर्ध-आयु {Tb} h से प्रभावी अर्ध-आयु {Te} h; 24 h बाद लगभग {f24} % सक्रियता बचती है।",
  "rn2":"अच्छा अनुरेखक गामा किरणें छोड़ता है (वे शरीर से बाहर निकलती हैं), उसकी अर्ध-आयु कुछ घंटे होती है, और जाँचा जा रहा अंग उसे रासायनिक रूप से ग्रहण करता है।",
  "mri1":"{B} T क्षेत्र में हाइड्रोजन नाभिक (प्रोटॉन) {fL} मेगाहर्ट्ज़ पर पुरस्सरण करते हैं। उसी आवृत्ति का रेडियो स्पंद उन्हें झुकाता है; विश्रांति में उनका संकेत चित्र बनाता है।",
  "mri2":"अलग-अलग ऊतक अलग दर से विश्रांत होते हैं, जिससे कोमल ऊतकों में विभेद मिलता है। आयनकारी विकिरण नहीं है, पर धातु की वस्तुएँ चुंबक से दूर रखनी चाहिए।",
  "ask.xr":"पूछिए: रेडियोग्राफ़र सीसे की ओट के पीछे क्यों खड़े होते हैं, जबकि रोगी को केवल थोड़ी देर का अनावरण मिलता है?",
  "ask.us":"पूछिए: जन्म से पहले शिशु की जाँच के लिए एक्स-किरण नहीं, पराध्वनि क्यों उपयोग होती है?",
  "ask.rn":"पूछिए: 10 वर्ष अर्ध-आयु वाला अनुरेखक खराब चुनाव क्यों होगा?",
  "ask.mri":"पूछिए: एमआरआई से पहले रोगी को चाबियाँ, सिक्के और फ़ोन क्यों हटाने चाहिए?",
  "x.chest":"छाती का एक्स-किरण चित्र थोड़ी मात्रा देता है, लगभग कुछ दिनों के प्राकृतिक पृष्ठभूमि विकिरण जितनी। फेफड़े (अधिकतर वायु) काले और पसलियाँ सफ़ेद दिखती हैं।",
  "x.ct":"सीटी स्कैन शरीर के चारों ओर से सैकड़ों एक्स-किरण माप लेता है और बहुत विस्तृत चित्र देता है, पर एक एक्स-किरण चित्र से अधिक मात्रा।",
  "x.preg":"बी-स्कैन में प्रोब अनेक रेखाओं पर स्पंद भेजता है; हर प्रतिध्वनि अपनी गहराई पर चमकीला बिंदु बनती है और शिशु का जीवंत चित्र बनता है।",
  "x.gel":"वायु और त्वचा की प्रतिबाधा बहुत भिन्न है, इसलिए वायु की परत से लगभग 99.9 % ध्वनि लौट आती। जेल त्वचा से मेल खाता है, इसलिए ध्वनि भीतर जाती है।",
  "x.thyroid":"टेक्नीशियम-99m (6 h अर्ध-आयु) गामा किरणें छोड़ता है और हर वर्ष लाखों स्कैनों में उपयोग होता है; आयोडीन अनुरेखक दिखाते हैं कि थायरॉइड आयोडीन कैसे लेती है।",
  "x.mri":"अस्पताल के एमआरआई चुंबक प्रायः 1.5 T या 3 T होते हैं, पृथ्वी के क्षेत्र से हज़ारों गुना प्रबल; उनकी कुंडलियाँ अतिचालक रहने के लिए ठंडी रखी जाती हैं।",
  "safe":"ये कक्षा के लिए भौतिकी के विचार हैं, चिकित्सा सलाह नहीं: स्वास्थ्य के किसी भी प्रश्न या जाँच के लिए डॉक्टर से मिलें।",
  "q1xr":"बोर्ड पर: एक्स-किरणें {mu} cm⁻¹ क्षीणन गुणांक वाले पदार्थ के {x} cm से गुज़रती हैं। कितना भाग पार होता है, और अर्ध-मान मोटाई क्या है?",
  "q1us":"बोर्ड पर: पराध्वनि स्पंद Z₁ = {Z1} से Z₂ = {Z2} (× 10⁶ kg m⁻² s⁻¹) की सीमा से मिलता है; प्रतिध्वनि {te} µs बाद लौटती है। परावर्तित भाग और गहराई ज्ञात कीजिए। (v = 1540 m/s)",
  "q1rn":"बोर्ड पर: अनुरेखक की भौतिक अर्ध-आयु {Tp} h और जैविक अर्ध-आयु {Tb} h है। प्रभावी अर्ध-आयु और 24 h बाद शेष भाग ज्ञात कीजिए।",
  "q1mri":"बोर्ड पर: प्रोटॉन प्रति टेस्ला 42.58 मेगाहर्ट्ज़ पर पुरस्सरण करते हैं। {B} T स्कैनर में आवश्यक रेडियो स्पंद की आवृत्ति ज्ञात कीजिए।",
  "q2":"एक्स-किरणें μ = {mu} cm⁻¹ वाले {x} cm ऊतक से गुज़रती हैं। तीव्रता का कितना प्रतिशत पार होता है?",
  "q3":"किसी पदार्थ की अर्ध-मान मोटाई {h} cm है। उसका क्षीणन गुणांक और 4 अर्ध-मान मोटाइयों के बाद शेष भाग ज्ञात कीजिए।",
  "q4.airskin":"वायु–त्वचा सीमा पर परावर्तित पराध्वनि का भाग ज्ञात कीजिए। (Z_वायु = {a}, Z_त्वचा = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.gelskin":"जेल–त्वचा सीमा पर परावर्तित पराध्वनि का भाग ज्ञात कीजिए। (Z_जेल = {a}, Z_त्वचा = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.fatmuscle":"वसा–पेशी सीमा पर परावर्तित पराध्वनि का भाग ज्ञात कीजिए। (Z_वसा = {a}, Z_पेशी = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.tissuebone":"कोमल ऊतक–हड्डी सीमा पर परावर्तित पराध्वनि का भाग ज्ञात कीजिए। (Z_ऊतक = {a}, Z_हड्डी = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q5":"एक अनुरेखक की भौतिक अर्ध-आयु {p} h और जैविक अर्ध-आयु {b} h है। उसकी प्रभावी अर्ध-आयु ज्ञात कीजिए।",
  "q6":"पराध्वनि प्रतिध्वनि स्पंद के {t} µs बाद लौटती है। सीमा कितनी गहराई पर है? (v = 1540 m/s)",
  "s3":"4 अर्ध-मान मोटाइयों के बाद: (½)⁴",
  "c.tube":"एक्स-किरण नली","c.slice":"शरीर की परत","c.det":"संसूचक","c.air":"वायु परत","c.layer1":"जेल","c.probe":"प्रोब","c.bscan":"बी-स्कैन चित्र","c.ascan":"ए-स्कैन: समय के साथ प्रतिध्वनि","c.gcam":"गामा कैमरा + समांतरक","c.rf":"रेडियो स्पंद","c.noion":"आयनकारी विकिरण नहीं",
  "c.sxr":"सघन पदार्थ, बड़ा μ → कम पार → उजली छाया","c.sus":"प्रतिध्वनियाँ ध्वनिक प्रतिबाधा के बदलाव से आती हैं","c.srn":"सक्रियता क्षय और शरीर के निष्कासन से घटती है","c.smri":"प्रबल क्षेत्र + रेडियो स्पंद → प्रोटॉनों से संकेत"
 },
 te:{
  "sw.ex.chest":"ఛాతీ ఎక్స్-రే శరీరం గుండా ఎక్స్-కిరణాలను ఒక గుర్తింపు పలకపైకి పంపుతుంది. ఎముకలు మెత్తని కణజాలం కంటే ఎక్కువ కిరణాలను ఆపుతాయి, కాబట్టి అవి తెల్లగా కనిపిస్తాయి.","sw.ex.ct":"సీటీ స్కానర్ ఎక్స్-కిరణ గొట్టాన్ని శరీరం చుట్టూ తిప్పుతుంది, కంప్యూటర్ చాలా కొలతల నుంచి ముక్కల (అడ్డుకోత చిత్రాలు) ను తయారు చేస్తుంది.","sw.ex.preg":"గర్భధారణ స్కాన్ శరీరంలోకి చాలా ఎక్కువ పౌనఃపున్య ధ్వనిని (అతిధ్వని) పంపి ప్రతిధ్వనులను వింటుంది.","sw.ex.gel":"అతిధ్వని స్కాన్ ముందు నర్సు చర్మంపై జెల్ రాస్తుంది. ఎందుకు?","sw.ex.thyroid":"థైరాయిడ్ స్కాన్ కోసం రోగి బలహీనమైన రేడియోధార్మిక <b>ట్రేసర్</b> తీసుకుంటాడు, అది థైరాయిడ్‌లో చేరుతుంది; తర్వాత గామా కెమెరా దాని చిత్రం తీస్తుంది.","sw.ex.mri":"ఎంఆర్ఐ స్కానర్ చాలా బలమైన అయస్కాంతం, రేడియో తరంగాలతో ఎక్స్-కిరణాలు లేకుండా శరీరం లోపలి చిత్రం తీస్తుంది.","sw.xr1":"ప్రతి పదార్థానికి ఒక <b>అర్ధ విలువ మందం</b> ఉంటుంది: సగం ఎక్స్-కిరణాలను దాటనిచ్చే మందం. ఇక్కడ అది 0.693 ÷ {mu} = <b>{hvt} cm</b> (0.693 సగం చేయడానికి ఒక స్థిర సంఖ్య; {mu} ఈ కణజాలం ఎంత బలంగా గ్రహిస్తుందో చెబుతుంది).","sw.xrNone":"{x} cm అంటే 50 కంటే ఎక్కువ అర్ధ విలువ మందాలు, కాబట్టి పుంజం మళ్లీ మళ్లీ సగమవుతుంది: దాదాపు <b>ఏమీ</b> దాటదు (0 %). ఇది పూర్తి తెల్లని నీడ అవుతుంది.","sw.xrZero":"0 cm కణజాలంతో దారిలో ఏమీ లేదు: <b>100 %</b> దాటుతుంది.","sw.xrN":"{x} cm అంటే {x} ÷ {hvt} {eq} {n} అర్ధ విలువ మందాలు, కాబట్టి పుంజం సుమారు {n} సార్లు సగమవుతుంది: <b>{T} %</b> దాటుతుంది.","sw.xrTiny":"అది దాదాపు ఏమీ కాదు: ఇది పూర్తి తెల్లని నీడ అవుతుంది.","sw.xr3":"ఎముక లాంటి ఎక్కువ సాంద్రత ఉన్న పదార్థం ఎక్కువ గ్రహిస్తుంది, కాబట్టి తక్కువ దాటుతుంది, చిత్రంలో అది <b>ఎక్కువ ప్రకాశంగా</b> కనిపిస్తుంది.","sw.us1":"ధ్వని కొత్త పదార్థాన్ని కలిసిన చోట తిరిగి వస్తుంది (<b>ప్రతిధ్వని</b>). ఎంత తిరిగి వస్తుందో <b>అవరోధం</b> (ధ్వనికి దాటడం ఎంత కష్టం) పై ఆధారపడుతుంది: ముందు {Z1}, తర్వాత {Z2}.","sw.us2":"తేడా ÷ మొత్తం = {d} ÷ {tot} = {q}; దాన్ని దానితోనే గుణిస్తే {eq} <b>{R} %</b> తిరిగి వస్తుంది, {T} % ముందుకు వెళ్తుంది.","sw.usAir":"గాలి పొర నుంచి దాదాపు అంతా తిరిగి వస్తుంది: అందుకే జెల్ కావాలి.","sw.usSame":"ఒకే అవరోధం: ప్రతిధ్వని అస్సలు లేదు.","sw.us3":"ప్రతిధ్వని {te} µs (సెకనులో పది లక్షల వంతు) తర్వాత తిరిగి వచ్చింది. శరీరంలో ధ్వని సుమారు 1,540 m/s వేగంతో వెళ్లి వస్తుంది, కాబట్టి సరిహద్దు <b>{dep} cm</b> లోతులో ఉంది.","sw.rn1":"ట్రేసర్ రెండు విధాలుగా తగ్గుతుంది: తనంతట తానే క్షయిస్తుంది (ప్రతి {Tp} h కు సగం) మరియు శరీరం దాన్ని బయటకు పంపుతుంది (ప్రతి {Tb} h కు సగం). రెండూ కలిసి అది ఇంకా వేగంగా తగ్గుతుంది.","sw.rn2":"కలిపిన <b>అర్ధ జీవిత కాలం</b> (సగం కావడానికి పట్టే సమయం) = {Tp} × {Tb} ÷ ({Tp} + {Tb}) = <b>{Te} h</b>. అది రెండింటి కంటే చిన్నది.","sw.rnNone":"24 h లో అది 50 కంటే ఎక్కువ సార్లు సగమవుతుంది, కాబట్టి దాదాపు <b>ఏమీ</b> మిగలదు (0 %). మంచి ట్రేసర్ గంటలు ఉంటుంది, సంవత్సరాలు కాదు.","sw.rnLeft":"24 h తర్వాత అది 24 ÷ {Te} {eq} {n} సార్లు సగమైంది, కాబట్టి <b>{f} %</b> మిగిలింది. మంచి ట్రేసర్ గంటలు ఉంటుంది, సంవత్సరాలు కాదు.","sw.mri1":"అయస్కాంతం శరీరంలోని హైడ్రోజన్ పరమాణువుల చిన్న కేంద్రాలను బొంగరాల్లా ఊగిసలాడేలా చేస్తుంది. సరిగ్గా తగిన వేగంతో వచ్చే రేడియో స్పందం వాటిని వంచుతుంది, అవి ఒక సంకేతాన్ని తిరిగి పంపుతాయి.","sw.mri2":"అవి ప్రతి టెస్లాకు (T, అయస్కాంత బలానికి ప్రమాణం) సెకనుకు 4.258 కోట్ల సార్లు ఊగుతాయి: 42.58 × {B} = <b>{fL} MHz</b> (సెకనుకు మిలియన్ల సార్లు).","sw.mri3":"హానికరమైన వికిరణం లేదు, కానీ అయస్కాంతం ఎంత బలమైనదంటే తాళంచెవులు, నాణేలు, ఫోన్లు దూరంగా ఉంచాలి.","sw.safety":"ఇవి తరగతి గదికి భౌతికశాస్త్ర ఆలోచనలు, వైద్య సలహా కాదు: ఏ ఆరోగ్య ప్రశ్నకైనా లేదా స్కాన్‌కైనా డాక్టర్‌ను సంప్రదించండి.","sw.try.xr":"ప్రయత్నించండి: మందం స్లైడర్ పెంచి శరీరం వెనుక పుంజం బలహీనపడడం చూడండి.","sw.try.us":"ప్రయత్నించండి: రెండు అవరోధాలను సమానం చేసి ప్రతిధ్వని మాయమవడం చూడండి.","sw.try.rn":"ప్రయత్నించండి: జీవ అర్ధ జీవిత కాలాన్ని తగ్గించి క్రియాశీలత వేగంగా పడిపోవడం చూడండి.","sw.try.mri":"ప్రయత్నించండి: అయస్కాంత స్లైడర్ పెంచి రేడియో పౌనఃపున్యం పెరగడం చూడండి.",
  "name":"వైద్య భౌతికశాస్త్రం: ఎక్స్-కిరణాలు, సీటీ, అతిధ్వని, ట్రేసర్లు, ఎంఆర్ఐ",
  "fsub":"ఎక్స్-కిరణ క్షీణత I = I₀e^(−μx), అర్ధ విలువ మందం x½ = ln 2 ÷ μ; ధ్వని అవరోధం Z = ρc (Z, 10⁶ kg m⁻² s⁻¹ లో), పరావర్తన భాగం R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))², ప్రతిధ్వని లోతు d = vt ÷ 2 (v ≈ 1540 m/s); ప్రభావిత అర్ధ జీవిత కాలం 1/T_E = 1/T_P + 1/T_B; ఎంఆర్ఐ: ప్రోటాన్లు టెస్లాకు 42.6 మెగాహెర్ట్జ్ వద్ద పురోగమనం చేస్తాయి",
  "idea":"వైద్యులు భౌతికశాస్త్రంతో శరీరం లోపల చూస్తారు. మృదు కణజాలం కంటే ఎముక ఎక్కువ ఎక్స్-కిరణాలను గ్రహిస్తుంది; సీటీ అనేక ఎక్స్-కిరణ దృశ్యాలను పొరలుగా కలుపుతుంది. ధ్వని అవరోధం మారే సరిహద్దుల నుండి అతిధ్వని తిరిగి వస్తుంది. రేడియోధార్మిక ట్రేసర్ ఒక అవయవంలో చేరుతుంది, గామా కెమెరా దాని చిత్రం తీస్తుంది; దాని క్రియాశీలత క్షయం వల్ల, శరీరం బయటకు పంపడం వల్ల తగ్గుతుంది. ఎంఆర్ఐ బలమైన అయస్కాంతం, రేడియో తరంగాలను వాడుతుంది, అయనీకరణ వికిరణం లేకుండా. సాధారణ విద్య మాత్రమే: ఆరోగ్య ప్రశ్నలకు వైద్యుడిని సంప్రదించండి.",
  "u.mhz":"మెగాహెర్ట్జ్",
  "p.md":"ఏమి చూపాలి","p.mu":"క్షీణత గుణకం μ","p.x":"మందం x","p.Z1":"అవరోధం Z₁ (10⁶ kg m⁻² s⁻¹)","p.Z2":"అవరోధం Z₂ (10⁶ kg m⁻² s⁻¹)","p.te":"ప్రతిధ్వని కాలం t","p.Tp":"భౌతిక అర్ధ జీవిత కాలం T_P","p.Tb":"జీవ అర్ధ జీవిత కాలం T_B","p.B":"అయస్కాంత క్షేత్రం B",
  "ex.chest":"🩻 ఛాతీ ఎక్స్-కిరణం: కణజాలంలో క్షీణత","ex.ct":"🌀 సీటీ స్కానర్: అనేక ఎక్స్-కిరణాల నుండి పొరలు","ex.preg":"🤰 గర్భధారణ అతిధ్వని బీ-స్కాన్","ex.gel":"🧴 అతిధ్వనికి జెల్ ఎందుకు?","ex.thyroid":"🦋 ట్రేసర్‌తో థైరాయిడ్ స్కాన్","ex.mri":"🧲 ఎంఆర్ఐ స్కానర్: ప్రోటాన్లు, రేడియో తరంగాలు",
  "mode.xr":"ఎక్స్-కిరణ క్షీణత, సీటీ","mode.us":"అతిధ్వని, అవరోధం","mode.rn":"ట్రేసర్లు, ప్రభావిత అర్ధ జీవిత కాలం","mode.mri":"ఎంఆర్ఐ రూపురేఖ",
  "v.tr":"దాటిన భాగం I ÷ I₀","v.hvt":"అర్ధ విలువ మందం x½","v.R":"పరావర్తన భాగం R","v.T":"దాటిన భాగం","v.dep":"సరిహద్దు లోతు","v.Te":"ప్రభావిత అర్ధ జీవిత కాలం T_E","v.f24":"24 h తర్వాత మిగిలిన క్రియాశీలత","v.fL":"లార్మర్ పౌనఃపున్యం f",
  "xr1":"μ = {mu} cm⁻¹ తో {x} cm గుండా I ÷ I₀ = e^(−μx) = {tr} % దాటుతుంది. ప్రతి {hvt} cm (అర్ధ విలువ మందం) పుంజాన్ని సగం చేస్తుంది.",
  "xr2":"మృదు కణజాలం కంటే ఎముక μ ఎక్కువ, కాబట్టి తెల్లని నీడ వస్తుంది. సీటీ స్కానర్ గొట్టాన్ని రోగి చుట్టూ తిప్పుతుంది, కంప్యూటర్ అనేక కొలతల నుండి పొరలు నిర్మిస్తుంది.",
  "us1":"Z₁ = {Z1} నుండి Z₂ = {Z2} సరిహద్దు వద్ద స్పందనంలో {R} % పరావర్తనం చెందుతుంది, {T} % ముందుకు వెళుతుంది. {te} µs తర్వాత ప్రతిధ్వని అంటే {dep} cm లోతు.",
  "us2":"ఏ-స్కాన్: ఒక రేఖ వెంట ప్రతిధ్వని కాలాలు లోతులను ఇస్తాయి. బీ-స్కాన్: అనేక రేఖలు కలిసి చిత్రం చేస్తాయి. దాదాపు అంతా తిప్పి పంపే గాలి పొరను జెల్ తొలగిస్తుంది.",
  "rn1":"భౌతిక అర్ధ జీవిత కాలం {Tp} h, జీవ అర్ధ జీవిత కాలం {Tb} h ఇస్తే ప్రభావిత అర్ధ జీవిత కాలం {Te} h; 24 h తర్వాత సుమారు {f24} % క్రియాశీలత మిగులుతుంది.",
  "rn2":"మంచి ట్రేసర్ గామా కిరణాలను విడుదల చేస్తుంది (అవి శరీరం బయటకు వస్తాయి), గంటల అర్ధ జీవిత కాలం కలిగి ఉంటుంది, పరీక్షించే అవయవం దాన్ని రసాయనికంగా గ్రహిస్తుంది.",
  "mri1":"{B} T క్షేత్రంలో హైడ్రోజన్ కేంద్రకాలు (ప్రోటాన్లు) {fL} మెగాహెర్ట్జ్ వద్ద పురోగమనం చేస్తాయి. అదే పౌనఃపున్య రేడియో స్పందనం వాటిని వంచుతుంది; సడలేటప్పుడు వాటి సంకేతం చిత్రం నిర్మిస్తుంది.",
  "mri2":"వేర్వేరు కణజాలాలు వేర్వేరు రేట్లలో సడలుతాయి, మృదు కణజాలాల్లో తేడా కనిపిస్తుంది. అయనీకరణ వికిరణం లేదు, కానీ లోహ వస్తువులను అయస్కాంతానికి దూరంగా ఉంచాలి.",
  "ask.xr":"అడగండి: రోగికి కొద్దిసేపే బహిర్గతం అయినా రేడియోగ్రాఫర్ సీసపు తెర వెనుక ఎందుకు నిలబడతారు?",
  "ask.us":"అడగండి: పుట్టకముందు శిశువును పరీక్షించడానికి ఎక్స్-కిరణాలు కాకుండా అతిధ్వని ఎందుకు వాడతారు?",
  "ask.rn":"అడగండి: 10 సంవత్సరాల అర్ధ జీవిత కాలం గల ట్రేసర్ ఎందుకు సరైన ఎంపిక కాదు?",
  "ask.mri":"అడగండి: ఎంఆర్ఐ ముందు తాళాలు, నాణేలు, ఫోన్లు ఎందుకు తీసేయాలి?",
  "x.chest":"ఛాతీ ఎక్స్-కిరణం చిన్న మోతాదు ఇస్తుంది, సుమారు కొన్ని రోజుల సహజ నేపథ్య వికిరణంతో సమానం. ఊపిరితిత్తులు (ఎక్కువగా గాలి) నల్లగా, పక్కటెముకలు తెల్లగా కనిపిస్తాయి.",
  "x.ct":"సీటీ స్కాన్ శరీరం చుట్టూ వందల ఎక్స్-కిరణ కొలతలు తీసి చాలా వివరమైన చిత్రం ఇస్తుంది, కానీ ఒక ఎక్స్-కిరణం కంటే ఎక్కువ మోతాదు.",
  "x.preg":"బీ-స్కాన్‌లో ప్రోబ్ అనేక రేఖల వెంట స్పందనాలు పంపుతుంది; ప్రతి ప్రతిధ్వని దాని లోతు వద్ద ప్రకాశవంతమైన చుక్క అవుతుంది, శిశువు సజీవ చిత్రం ఏర్పడుతుంది.",
  "x.gel":"గాలి, చర్మం అవరోధాలు చాలా వేరు, కాబట్టి గాలి పొర నుండి సుమారు 99.9 % ధ్వని తిరిగి వస్తుంది. జెల్ చర్మానికి సరిపోతుంది, కాబట్టి ధ్వని లోపలికి వెళుతుంది.",
  "x.thyroid":"టెక్నీషియం-99m (6 h అర్ధ జీవిత కాలం) గామా కిరణాలను ఇస్తుంది, ఏటా లక్షలాది స్కాన్లలో వాడతారు; అయోడిన్ ట్రేసర్లు థైరాయిడ్ అయోడిన్‌ను ఎలా తీసుకుంటుందో చూపుతాయి.",
  "x.mri":"ఆసుపత్రి ఎంఆర్ఐ అయస్కాంతాలు సాధారణంగా 1.5 T లేదా 3 T, భూమి క్షేత్రం కంటే వేల రెట్లు బలమైనవి; అతివాహకంగా ఉండటానికి వాటి చుట్టలను చల్లబరుస్తారు.",
  "safe":"ఇవి తరగతి గది కోసం భౌతికశాస్త్ర ఆలోచనలు, వైద్య సలహా కాదు: ఏ ఆరోగ్య ప్రశ్నకైనా, పరీక్షకైనా వైద్యుడిని సంప్రదించండి.",
  "q1xr":"బోర్డుపై: ఎక్స్-కిరణాలు {mu} cm⁻¹ క్షీణత గుణకం గల పదార్థం {x} cm గుండా వెళతాయి. ఎంత భాగం దాటుతుంది, అర్ధ విలువ మందం ఎంత?",
  "q1us":"బోర్డుపై: అతిధ్వని స్పందనం Z₁ = {Z1} నుండి Z₂ = {Z2} (× 10⁶ kg m⁻² s⁻¹) సరిహద్దును చేరుతుంది; ప్రతిధ్వని {te} µs తర్వాత వస్తుంది. పరావర్తన భాగం, లోతు కనుగొనండి. (v = 1540 m/s)",
  "q1rn":"బోర్డుపై: ట్రేసర్ భౌతిక అర్ధ జీవిత కాలం {Tp} h, జీవ అర్ధ జీవిత కాలం {Tb} h. ప్రభావిత అర్ధ జీవిత కాలం, 24 h తర్వాత మిగిలే భాగం కనుగొనండి.",
  "q1mri":"బోర్డుపై: ప్రోటాన్లు టెస్లాకు 42.58 మెగాహెర్ట్జ్ వద్ద పురోగమనం చేస్తాయి. {B} T స్కానర్‌లో అవసరమైన రేడియో స్పందన పౌనఃపున్యం కనుగొనండి.",
  "q2":"ఎక్స్-కిరణాలు μ = {mu} cm⁻¹ గల {x} cm కణజాలం గుండా వెళతాయి. తీవ్రతలో ఎంత శాతం దాటుతుంది?",
  "q3":"ఒక పదార్థం అర్ధ విలువ మందం {h} cm. దాని క్షీణత గుణకం, 4 అర్ధ విలువ మందాల తర్వాత మిగిలే భాగం కనుగొనండి.",
  "q4.airskin":"గాలి–చర్మం సరిహద్దు వద్ద పరావర్తనం చెందే అతిధ్వని భాగం కనుగొనండి. (Z_గాలి = {a}, Z_చర్మం = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.gelskin":"జెల్–చర్మం సరిహద్దు వద్ద పరావర్తనం చెందే అతిధ్వని భాగం కనుగొనండి. (Z_జెల్ = {a}, Z_చర్మం = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.fatmuscle":"కొవ్వు–కండరం సరిహద్దు వద్ద పరావర్తనం చెందే అతిధ్వని భాగం కనుగొనండి. (Z_కొవ్వు = {a}, Z_కండరం = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.tissuebone":"మృదు కణజాలం–ఎముక సరిహద్దు వద్ద పరావర్తనం చెందే అతిధ్వని భాగం కనుగొనండి. (Z_కణజాలం = {a}, Z_ఎముక = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q5":"ఒక ట్రేసర్ భౌతిక అర్ధ జీవిత కాలం {p} h, జీవ అర్ధ జీవిత కాలం {b} h. దాని ప్రభావిత అర్ధ జీవిత కాలం కనుగొనండి.",
  "q6":"అతిధ్వని ప్రతిధ్వని స్పందనం తర్వాత {t} µs కు వస్తుంది. సరిహద్దు ఎంత లోతులో ఉంది? (v = 1540 m/s)",
  "s3":"4 అర్ధ విలువ మందాల తర్వాత: (½)⁴",
  "c.tube":"ఎక్స్-కిరణ గొట్టం","c.slice":"శరీర పొర","c.det":"సంసూచకం","c.air":"గాలి పొర","c.layer1":"జెల్","c.probe":"ప్రోబ్","c.bscan":"బీ-స్కాన్ చిత్రం","c.ascan":"ఏ-స్కాన్: కాలంతో ప్రతిధ్వని","c.gcam":"గామా కెమెరా + సమాంతరకం","c.rf":"రేడియో స్పందనం","c.noion":"అయనీకరణ వికిరణం లేదు",
  "c.sxr":"దట్టమైన పదార్థం, ఎక్కువ μ → తక్కువ దాటుతుంది → తెల్లని నీడ","c.sus":"ధ్వని అవరోధం మారే చోట ప్రతిధ్వనులు వస్తాయి","c.srn":"క్షయం, శరీరం బయటకు పంపడం వల్ల క్రియాశీలత తగ్గుతుంది","c.smri":"బలమైన క్షేత్రం + రేడియో స్పందనం → ప్రోటాన్ల సంకేతం"
 },
 ta:{
  "sw.ex.chest":"மார்பு எக்ஸ்-கதிர் படம் உடலின் வழியே எக்ஸ்-கதிர்களை ஓர் உணர்கருவி மீது அனுப்புகிறது. மென்திசுவை விட எலும்புகள் அதிகக் கதிர்களைத் தடுக்கின்றன, எனவே அவை வெள்ளையாகத் தெரிகின்றன.","sw.ex.ct":"சிடி ஸ்கேனர் எக்ஸ்-கதிர் குழாயை உடலைச் சுற்றிச் சுழற்றுகிறது, கணினி பல அளவீடுகளிலிருந்து துண்டுகளை (குறுக்குவெட்டுப் படங்கள்) உருவாக்குகிறது.","sw.ex.preg":"கர்ப்பகால ஸ்கேன் உடலுக்குள் மிக உயர்ந்த ஒலியை (கேளா ஒலி) அனுப்பி எதிரொலிகளைக் கேட்கிறது.","sw.ex.gel":"கேளா ஒலி ஸ்கேனுக்கு முன் செவிலியர் தோலில் ஜெல் தடவுகிறார். ஏன்?","sw.ex.thyroid":"தைராய்டு ஸ்கேனுக்கு நோயாளி வலுவற்ற கதிரியக்கச் <b>சுவடுப்பொருளை</b> எடுத்துக்கொள்கிறார், அது தைராய்டில் சேர்கிறது; பிறகு காமா கேமரா அதைப் படம் எடுக்கிறது.","sw.ex.mri":"எம்ஆர்ஐ ஸ்கேனர் மிக வலிமையான காந்தத்தையும் ரேடியோ அலைகளையும் கொண்டு, எக்ஸ்-கதிர் இல்லாமல் உடலின் உட்புறத்தைப் படம் எடுக்கிறது.","sw.xr1":"ஒவ்வொரு பொருளுக்கும் ஓர் <b>அரை மதிப்புத் தடிமன்</b> உண்டு: பாதி எக்ஸ்-கதிர்களைக் கடக்கவிடும் தடிமன். இங்கே அது 0.693 ÷ {mu} = <b>{hvt} cm</b> (0.693 பாதியாக்க ஒரு நிலையான எண்; {mu} இந்தத் திசு எவ்வளவு வலுவாக உறிஞ்சுகிறது என்று சொல்கிறது).","sw.xrNone":"{x} cm என்பது 50 க்கும் அதிகமான அரை மதிப்புத் தடிமன்கள், எனவே கற்றை மீண்டும் மீண்டும் பாதியாகிறது: ஏறக்குறைய <b>எதுவும்</b> கடப்பதில்லை (0 %). இது முழு வெள்ளை நிழலாக இருக்கும்.","sw.xrZero":"0 cm திசுவுடன் வழியில் எதுவும் இல்லை: <b>100 %</b> கடக்கிறது.","sw.xrN":"{x} cm என்பது {x} ÷ {hvt} {eq} {n} அரை மதிப்புத் தடிமன்கள், எனவே கற்றை சுமார் {n} முறை பாதியாகிறது: <b>{T} %</b> கடக்கிறது.","sw.xrTiny":"அது ஏறக்குறைய ஒன்றுமில்லை: இது முழு வெள்ளை நிழலாக இருக்கும்.","sw.xr3":"எலும்பு போன்ற அடர்த்தியான பொருள் அதிகம் உறிஞ்சுகிறது, எனவே குறைவாகக் கடக்கிறது, படத்தில் அது <b>அதிகப் பளிச்சென்று</b> தெரிகிறது.","sw.us1":"ஒலி புதிய பொருளைச் சந்திக்கும் இடத்தில் திரும்புகிறது (<b>எதிரொலி</b>). எவ்வளவு திரும்பும் என்பது <b>தடை</b> (ஒலி கடப்பது எவ்வளவு கடினம்) யைப் பொறுத்தது: முதலில் {Z1}, பிறகு {Z2}.","sw.us2":"வேறுபாடு ÷ மொத்தம் = {d} ÷ {tot} = {q}; அதை அதனாலேயே பெருக்கினால் {eq} <b>{R} %</b> திரும்புகிறது, {T} % முன்னே செல்கிறது.","sw.usAir":"காற்று இடைவெளியிலிருந்து ஏறக்குறைய எல்லாமே திரும்புகிறது: அதனால்தான் ஜெல் தேவை.","sw.usSame":"ஒரே தடை: எதிரொலியே இல்லை.","sw.us3":"எதிரொலி {te} µs (விநாடியில் பத்து லட்சத்தில் ஒரு பங்கு) கழித்துத் திரும்பியது. உடலில் ஒலி சுமார் 1,540 m/s வேகத்தில் போய்த் திரும்புகிறது, எனவே எல்லை <b>{dep} cm</b> ஆழத்தில் உள்ளது.","sw.rn1":"சுவடுப்பொருள் இரண்டு வழிகளில் குறைகிறது: தானாகச் சிதைகிறது (ஒவ்வொரு {Tp} h இலும் பாதி) மற்றும் உடல் அதை வெளியேற்றுகிறது (ஒவ்வொரு {Tb} h இலும் பாதி). இரண்டும் சேர்ந்து அது இன்னும் வேகமாகக் குறைகிறது.","sw.rn2":"சேர்ந்த <b>அரை ஆயுள்</b> (பாதியாகும் நேரம்) = {Tp} × {Tb} ÷ ({Tp} + {Tb}) = <b>{Te} h</b>. இது இரண்டில் எதையும் விடக் குறைவு.","sw.rnNone":"24 h இல் அது 50 முறைக்கு மேல் பாதியாகிறது, எனவே ஏறக்குறைய <b>எதுவும்</b> மிஞ்சாது (0 %). நல்ல சுவடுப்பொருள் மணிநேரங்கள் நீடிக்கும், ஆண்டுகள் அல்ல.","sw.rnLeft":"24 h பிறகு அது 24 ÷ {Te} {eq} {n} முறை பாதியாகிவிட்டது, எனவே <b>{f} %</b> மிஞ்சுகிறது. நல்ல சுவடுப்பொருள் மணிநேரங்கள் நீடிக்கும், ஆண்டுகள் அல்ல.","sw.mri1":"காந்தம் உடலிலுள்ள ஹைட்ரஜன் அணுக்களின் சிறு மையங்களைப் பம்பரம் போலத் தள்ளாட வைக்கிறது. சரியான வேகத்திலான ரேடியோ துடிப்பு அவற்றைச் சாய்க்கிறது, அவை ஒரு சமிக்ஞையைத் திரும்ப அனுப்புகின்றன.","sw.mri2":"அவை ஒவ்வொரு டெஸ்லாவுக்கும் (T, காந்த வலிமையின் அலகு) விநாடிக்கு 4.258 கோடி முறை தள்ளாடுகின்றன: 42.58 × {B} = <b>{fL} MHz</b> (விநாடிக்குப் பத்து லட்சக்கணக்கான முறை).","sw.mri3":"தீங்கான கதிர்வீச்சு இல்லை, ஆனால் காந்தம் மிக வலிமையானதால் சாவிகள், நாணயங்கள், கைபேசிகளைத் தொலைவில் வைக்க வேண்டும்.","sw.safety":"இவை வகுப்பறைக்கான இயற்பியல் கருத்துகள், மருத்துவ ஆலோசனை அல்ல: எந்த உடல்நலக் கேள்விக்கும் ஸ்கேனுக்கும் மருத்துவரைப் பாருங்கள்.","sw.try.xr":"முயன்று பாருங்கள்: தடிமன் நகர்த்தியை உயர்த்தி, உடலுக்குப் பின்னால் கற்றை வலுவிழப்பதைப் பாருங்கள்.","sw.try.us":"முயன்று பாருங்கள்: இரண்டு தடைகளையும் சமமாக்கி, எதிரொலி மறைவதைப் பாருங்கள்.","sw.try.rn":"முயன்று பாருங்கள்: உயிரியல் அரை ஆயுளைக் குறைத்து, செயல்பாடு வேகமாகக் குறைவதைப் பாருங்கள்.","sw.try.mri":"முயன்று பாருங்கள்: காந்த நகர்த்தியை உயர்த்தி, ரேடியோ அதிர்வெண் உயர்வதைப் பாருங்கள்.",
  "name":"மருத்துவ இயற்பியல்: எக்ஸ்-கதிர், சிடி, மீயொலி, சுவடறி பொருள், எம்ஆர்ஐ",
  "fsub":"எக்ஸ்-கதிர் தணிவு I = I₀e^(−μx), அரை மதிப்புத் தடிமன் x½ = ln 2 ÷ μ; ஒலித் தடை Z = ρc (Z, 10⁶ kg m⁻² s⁻¹ இல்), எதிரொளிக்கும் பகுதி R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))², எதிரொலி ஆழம் d = vt ÷ 2 (v ≈ 1540 m/s); பயனுறு அரை ஆயுள் 1/T_E = 1/T_P + 1/T_B; எம்ஆர்ஐ: புரோட்டான்கள் ஒரு டெஸ்லாவுக்கு 42.6 மெகாஹெர்ட்ஸில் சுழல்கின்றன",
  "idea":"மருத்துவர்கள் இயற்பியலைக் கொண்டு உடலினுள் பார்க்கின்றனர். மென் திசுவை விட எலும்பு அதிக எக்ஸ்-கதிர்களை உறிஞ்சுகிறது; சிடி பல எக்ஸ்-கதிர்ப் பார்வைகளை அடுக்குகளாக இணைக்கிறது. ஒலித் தடை மாறும் எல்லைகளிலிருந்து மீயொலி எதிரொலிக்கிறது. கதிரியக்கச் சுவடறி பொருள் ஓர் உறுப்பில் சேர்கிறது; காமா கேமரா அதைப் படமெடுக்கிறது; அதன் செயல்பாடு சிதைவாலும் உடல் வெளியேற்றுவதாலும் குறைகிறது. எம்ஆர்ஐ வலிய காந்தத்தையும் ரேடியோ அலைகளையும் பயன்படுத்துகிறது, அயனியாக்கும் கதிர்வீச்சு இல்லாமல். பொதுக் கல்வி மட்டுமே: உடல்நலக் கேள்விகளுக்கு மருத்துவரை அணுகவும்.",
  "u.mhz":"மெகாஹெர்ட்ஸ்",
  "p.md":"எதைக் காட்ட","p.mu":"தணிவுக் குணகம் μ","p.x":"தடிமன் x","p.Z1":"தடை Z₁ (10⁶ kg m⁻² s⁻¹)","p.Z2":"தடை Z₂ (10⁶ kg m⁻² s⁻¹)","p.te":"எதிரொலி நேரம் t","p.Tp":"இயற்பியல் அரை ஆயுள் T_P","p.Tb":"உயிரியல் அரை ஆயுள் T_B","p.B":"காந்தப் புலம் B",
  "ex.chest":"🩻 மார்பு எக்ஸ்-கதிர்: திசுவில் தணிவு","ex.ct":"🌀 சிடி வருடி: பல எக்ஸ்-கதிர்களிலிருந்து அடுக்குகள்","ex.preg":"🤰 கருவுற்றோர் மீயொலி பி-வருடல்","ex.gel":"🧴 மீயொலிக்கு ஏன் களிம்பு?","ex.thyroid":"🦋 சுவடறி பொருளுடன் தைராய்டு வருடல்","ex.mri":"🧲 எம்ஆர்ஐ வருடி: புரோட்டான்களும் ரேடியோ அலைகளும்",
  "mode.xr":"எக்ஸ்-கதிர் தணிவும் சிடியும்","mode.us":"மீயொலியும் தடையும்","mode.rn":"சுவடறி பொருளும் பயனுறு அரை ஆயுளும்","mode.mri":"எம்ஆர்ஐ சுருக்கம்",
  "v.tr":"கடக்கும் பகுதி I ÷ I₀","v.hvt":"அரை மதிப்புத் தடிமன் x½","v.R":"எதிரொளிக்கும் பகுதி R","v.T":"கடக்கும் பகுதி","v.dep":"எல்லையின் ஆழம்","v.Te":"பயனுறு அரை ஆயுள் T_E","v.f24":"24 h பின் எஞ்சும் செயல்பாடு","v.fL":"லார்மர் அதிர்வெண் f",
  "xr1":"μ = {mu} cm⁻¹ உடன் {x} cm வழியே I ÷ I₀ = e^(−μx) = {tr} % கடக்கிறது. ஒவ்வொரு {hvt} cm (அரை மதிப்புத் தடிமன்) கற்றையைப் பாதியாக்குகிறது.",
  "xr2":"எலும்பின் μ மென் திசுவை விட அதிகம்; எனவே வெண்ணிழல் விழுகிறது. சிடி வருடி குழாயை நோயாளியைச் சுற்றிச் சுழற்றுகிறது; கணினி பல அளவீடுகளிலிருந்து அடுக்குகளை உருவாக்குகிறது.",
  "us1":"Z₁ = {Z1} இலிருந்து Z₂ = {Z2} எல்லையில் துடிப்பின் {R} % எதிரொளிக்கிறது, {T} % தொடர்கிறது. {te} µs பின் எதிரொலி என்றால் {dep} cm ஆழம்.",
  "us2":"ஏ-வருடல்: ஒரு கோட்டின் வழியே எதிரொலி நேரங்கள் ஆழங்களைத் தரும். பி-வருடல்: பல கோடுகள் சேர்ந்து படம். ஏறக்குறைய அனைத்தையும் திருப்பும் காற்று இடைவெளியைக் களிம்பு நீக்குகிறது.",
  "rn1":"இயற்பியல் அரை ஆயுள் {Tp} h, உயிரியல் அரை ஆயுள் {Tb} h என்றால் பயனுறு அரை ஆயுள் {Te} h; 24 h பின் சுமார் {f24} % செயல்பாடு எஞ்சும்.",
  "rn2":"நல்ல சுவடறி பொருள் காமா கதிர்களை வெளியிடும் (அவை உடலை விட்டு வெளியேறும்), சில மணி நேர அரை ஆயுள் கொண்டது, ஆராயப்படும் உறுப்பு அதை வேதியியல் முறையில் ஏற்கும்.",
  "mri1":"{B} T புலத்தில் ஹைட்ரஜன் உட்கருக்கள் (புரோட்டான்கள்) {fL} மெகாஹெர்ட்ஸில் சுழல்கின்றன. அதே அதிர்வெண் ரேடியோ துடிப்பு அவற்றைச் சாய்க்கிறது; தளரும்போது அவற்றின் சமிக்ஞை படத்தை உருவாக்குகிறது.",
  "mri2":"வெவ்வேறு திசுக்கள் வெவ்வேறு வேகத்தில் தளர்கின்றன; எனவே மென் திசுக்களில் வேறுபாடு தெரிகிறது. அயனியாக்கும் கதிர்வீச்சு இல்லை, ஆனால் உலோகப் பொருள்களைக் காந்தத்திலிருந்து விலக்கி வைக்க வேண்டும்.",
  "ask.xr":"கேளுங்கள்: நோயாளிக்குக் குறுகிய வெளிப்பாடு மட்டுமே என்றாலும் கதிர்ப்படக் கலைஞர் ஏன் ஈயத் திரைக்குப் பின் நிற்கிறார்?",
  "ask.us":"கேளுங்கள்: பிறப்புக்கு முன் குழந்தையைச் சோதிக்க எக்ஸ்-கதிர் அல்ல, மீயொலி ஏன்?",
  "ask.rn":"கேளுங்கள்: 10 ஆண்டு அரை ஆயுள் கொண்ட சுவடறி பொருள் ஏன் மோசமான தேர்வு?",
  "ask.mri":"கேளுங்கள்: எம்ஆர்ஐக்கு முன் சாவி, நாணயம், தொலைபேசியை ஏன் அகற்ற வேண்டும்?",
  "x.chest":"மார்பு எக்ஸ்-கதிர் சிறிய அளவே தருகிறது, சில நாள் இயற்கைப் பின்னணிக் கதிர்வீச்சுக்கு ஒப்பானது. நுரையீரல்கள் (பெரும்பாலும் காற்று) கருப்பாகவும் விலா எலும்புகள் வெண்மையாகவும் தெரியும்.",
  "x.ct":"சிடி வருடல் உடலைச் சுற்றி நூற்றுக்கணக்கான எக்ஸ்-கதிர் அளவீடுகளை எடுத்து மிக விரிவான படம் தருகிறது, ஆனால் ஒரு எக்ஸ்-கதிரை விட அதிக அளவு.",
  "x.preg":"பி-வருடலில் ஆய்வுக்கருவி பல கோடுகளில் துடிப்புகளை அனுப்புகிறது; ஒவ்வொரு எதிரொலியும் அதன் ஆழத்தில் ஒளிரும் புள்ளியாகி, குழந்தையின் நேரலைப் படம் உருவாகிறது.",
  "x.gel":"காற்றுக்கும் தோலுக்கும் தடை மிக வேறுபட்டது; எனவே காற்று இடைவெளியிலிருந்து சுமார் 99.9 % ஒலி திரும்பும். களிம்பு தோலுக்கு ஒத்ததால் ஒலி உள்ளே செல்கிறது.",
  "x.thyroid":"டெக்னீசியம்-99m (6 h அரை ஆயுள்) காமா கதிர்களை வெளியிடுகிறது, ஆண்டுக்குப் பல லட்சம் வருடல்களில் பயன்படுகிறது; அயோடின் சுவடறி பொருள்கள் தைராய்டு அயோடினை எப்படி எடுக்கிறது எனக் காட்டுகின்றன.",
  "x.mri":"மருத்துவமனை எம்ஆர்ஐ காந்தங்கள் பொதுவாக 1.5 T அல்லது 3 T, பூமியின் புலத்தை விட ஆயிரக்கணக்கான மடங்கு வலியவை; மீக்கடத்தியாக இருக்க அவற்றின் சுருள்கள் குளிர்விக்கப்படுகின்றன.",
  "safe":"இவை வகுப்பறைக்கான இயற்பியல் கருத்துகள், மருத்துவ ஆலோசனை அல்ல: எந்த உடல்நலக் கேள்விக்கும் வருடலுக்கும் மருத்துவரை அணுகவும்.",
  "q1xr":"பலகையில்: எக்ஸ்-கதிர்கள் {mu} cm⁻¹ தணிவுக் குணகம் கொண்ட பொருளின் {x} cm வழியே செல்கின்றன. எவ்வளவு பகுதி கடக்கும், அரை மதிப்புத் தடிமன் என்ன?",
  "q1us":"பலகையில்: மீயொலித் துடிப்பு Z₁ = {Z1} இலிருந்து Z₂ = {Z2} (× 10⁶ kg m⁻² s⁻¹) எல்லையைச் சந்திக்கிறது; எதிரொலி {te} µs பின் திரும்புகிறது. எதிரொளிக்கும் பகுதியையும் ஆழத்தையும் காண்க. (v = 1540 m/s)",
  "q1rn":"பலகையில்: சுவடறி பொருளின் இயற்பியல் அரை ஆயுள் {Tp} h, உயிரியல் அரை ஆயுள் {Tb} h. பயனுறு அரை ஆயுளையும் 24 h பின் எஞ்சும் பகுதியையும் காண்க.",
  "q1mri":"பலகையில்: புரோட்டான்கள் ஒரு டெஸ்லாவுக்கு 42.58 மெகாஹெர்ட்ஸில் சுழல்கின்றன. {B} T வருடியில் தேவையான ரேடியோ துடிப்பின் அதிர்வெண்ணைக் காண்க.",
  "q2":"எக்ஸ்-கதிர்கள் μ = {mu} cm⁻¹ கொண்ட {x} cm திசுவின் வழியே செல்கின்றன. செறிவின் எத்தனை சதவீதம் கடக்கும்?",
  "q3":"ஒரு பொருளின் அரை மதிப்புத் தடிமன் {h} cm. அதன் தணிவுக் குணகத்தையும் 4 அரை மதிப்புத் தடிமன்களுக்குப் பின் எஞ்சும் பகுதியையும் காண்க.",
  "q4.airskin":"காற்று–தோல் எல்லையில் எதிரொளிக்கும் மீயொலிப் பகுதியைக் காண்க. (Z_காற்று = {a}, Z_தோல் = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.gelskin":"களிம்பு–தோல் எல்லையில் எதிரொளிக்கும் மீயொலிப் பகுதியைக் காண்க. (Z_களிம்பு = {a}, Z_தோல் = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.fatmuscle":"கொழுப்பு–தசை எல்லையில் எதிரொளிக்கும் மீயொலிப் பகுதியைக் காண்க. (Z_கொழுப்பு = {a}, Z_தசை = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.tissuebone":"மென் திசு–எலும்பு எல்லையில் எதிரொளிக்கும் மீயொலிப் பகுதியைக் காண்க. (Z_திசு = {a}, Z_எலும்பு = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q5":"ஒரு சுவடறி பொருளின் இயற்பியல் அரை ஆயுள் {p} h, உயிரியல் அரை ஆயுள் {b} h. அதன் பயனுறு அரை ஆயுளைக் காண்க.",
  "q6":"மீயொலி எதிரொலி துடிப்புக்கு {t} µs பின் திரும்புகிறது. எல்லை எவ்வளவு ஆழத்தில் உள்ளது? (v = 1540 m/s)",
  "s3":"4 அரை மதிப்புத் தடிமன்களுக்குப் பின்: (½)⁴",
  "c.tube":"எக்ஸ்-கதிர்க் குழாய்","c.slice":"உடல் அடுக்கு","c.det":"உணரி","c.air":"காற்று இடைவெளி","c.layer1":"களிம்பு","c.probe":"ஆய்வுக்கருவி","c.bscan":"பி-வருடல் படம்","c.ascan":"ஏ-வருடல்: நேரத்துடன் எதிரொலி","c.gcam":"காமா கேமரா + இணைப்படுத்தி","c.rf":"ரேடியோ துடிப்பு","c.noion":"அயனியாக்கும் கதிர்வீச்சு இல்லை",
  "c.sxr":"அடர்ந்த பொருள், பெரிய μ → குறைவாகக் கடக்கும் → வெண்ணிழல்","c.sus":"ஒலித் தடை மாறும் இடங்களிலிருந்து எதிரொலிகள்","c.srn":"சிதைவாலும் உடல் வெளியேற்றுவதாலும் செயல்பாடு குறைகிறது","c.smri":"வலிய புலம் + ரேடியோ துடிப்பு → புரோட்டான்களின் சமிக்ஞை"
 },
 kn:{
  "sw.ex.chest":"ಎದೆಯ ಎಕ್ಸ್-ರೇ ದೇಹದ ಮೂಲಕ ಎಕ್ಸ್-ಕಿರಣಗಳನ್ನು ಒಂದು ಪತ್ತೆಕಾರಕದ ಮೇಲೆ ಕಳುಹಿಸುತ್ತದೆ. ಮೃದು ಅಂಗಾಂಶಕ್ಕಿಂತ ಮೂಳೆಗಳು ಹೆಚ್ಚು ಕಿರಣಗಳನ್ನು ತಡೆಯುತ್ತವೆ, ಆದ್ದರಿಂದ ಅವು ಬಿಳಿಯಾಗಿ ಕಾಣುತ್ತವೆ.","sw.ex.ct":"ಸಿಟಿ ಸ್ಕ್ಯಾನರ್ ಎಕ್ಸ್-ಕಿರಣದ ಕೊಳವೆಯನ್ನು ದೇಹದ ಸುತ್ತ ತಿರುಗಿಸುತ್ತದೆ, ಕಂಪ್ಯೂಟರ್ ಅನೇಕ ಅಳತೆಗಳಿಂದ ಹೋಳುಗಳನ್ನು (ಅಡ್ಡಛೇದ ಚಿತ್ರಗಳು) ರೂಪಿಸುತ್ತದೆ.","sw.ex.preg":"ಗರ್ಭಾವಸ್ಥೆಯ ಸ್ಕ್ಯಾನ್ ದೇಹದೊಳಗೆ ತುಂಬಾ ಎತ್ತರದ ಶಬ್ದವನ್ನು (ಶ್ರವಣಾತೀತ ಧ್ವನಿ) ಕಳುಹಿಸಿ ಪ್ರತಿಧ್ವನಿಗಳನ್ನು ಆಲಿಸುತ್ತದೆ.","sw.ex.gel":"ಶ್ರವಣಾತೀತ ಸ್ಕ್ಯಾನ್‌ಗೆ ಮೊದಲು ದಾದಿ ಚರ್ಮದ ಮೇಲೆ ಜೆಲ್ ಹಚ್ಚುತ್ತಾರೆ. ಏಕೆ?","sw.ex.thyroid":"ಥೈರಾಯ್ಡ್ ಸ್ಕ್ಯಾನ್‌ಗಾಗಿ ರೋಗಿ ದುರ್ಬಲ ವಿಕಿರಣಶೀಲ <b>ಜಾಡುವಸ್ತು</b> ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ, ಅದು ಥೈರಾಯ್ಡ್‌ನಲ್ಲಿ ಸೇರುತ್ತದೆ; ನಂತರ ಗಾಮಾ ಕ್ಯಾಮೆರಾ ಅದರ ಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ.","sw.ex.mri":"ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನರ್ ತುಂಬಾ ಪ್ರಬಲ ಕಾಂತ ಮತ್ತು ರೇಡಿಯೋ ತರಂಗಗಳಿಂದ, ಎಕ್ಸ್-ಕಿರಣಗಳಿಲ್ಲದೆ, ದೇಹದ ಒಳಭಾಗದ ಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ.","sw.xr1":"ಪ್ರತಿ ವಸ್ತುವಿಗೂ ಒಂದು <b>ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪ</b> ಇದೆ: ಅರ್ಧ ಎಕ್ಸ್-ಕಿರಣಗಳನ್ನು ದಾಟಲು ಬಿಡುವ ದಪ್ಪ. ಇಲ್ಲಿ ಅದು 0.693 ÷ {mu} = <b>{hvt} cm</b> (0.693 ಅರ್ಧ ಮಾಡಲು ಒಂದು ಸ್ಥಿರ ಸಂಖ್ಯೆ; {mu} ಈ ಅಂಗಾಂಶ ಎಷ್ಟು ಬಲವಾಗಿ ಹೀರುತ್ತದೆ ಎಂದು ಹೇಳುತ್ತದೆ).","sw.xrNone":"{x} cm ಎಂದರೆ 50 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪಗಳು, ಆದ್ದರಿಂದ ಪುಂಜ ಮತ್ತೆ ಮತ್ತೆ ಅರ್ಧವಾಗುತ್ತದೆ: ಬಹುತೇಕ <b>ಏನೂ</b> ದಾಟುವುದಿಲ್ಲ (0 %). ಇದು ಪೂರ್ಣ ಬಿಳಿ ನೆರಳಾಗುತ್ತದೆ.","sw.xrZero":"0 cm ಅಂಗಾಂಶದಲ್ಲಿ ದಾರಿಯಲ್ಲಿ ಏನೂ ಇಲ್ಲ: <b>100 %</b> ದಾಟುತ್ತದೆ.","sw.xrN":"{x} cm ಎಂದರೆ {x} ÷ {hvt} {eq} {n} ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪಗಳು, ಆದ್ದರಿಂದ ಪುಂಜ ಸುಮಾರು {n} ಬಾರಿ ಅರ್ಧವಾಗುತ್ತದೆ: <b>{T} %</b> ದಾಟುತ್ತದೆ.","sw.xrTiny":"ಅದು ಬಹುತೇಕ ಏನೂ ಅಲ್ಲ: ಇದು ಪೂರ್ಣ ಬಿಳಿ ನೆರಳಾಗುತ್ತದೆ.","sw.xr3":"ಮೂಳೆಯಂತಹ ಹೆಚ್ಚು ಸಾಂದ್ರ ವಸ್ತು ಹೆಚ್ಚು ಹೀರುತ್ತದೆ, ಆದ್ದರಿಂದ ಕಡಿಮೆ ದಾಟುತ್ತದೆ ಮತ್ತು ಚಿತ್ರದಲ್ಲಿ ಅದು <b>ಹೆಚ್ಚು ಪ್ರಕಾಶಮಾನವಾಗಿ</b> ಕಾಣುತ್ತದೆ.","sw.us1":"ಧ್ವನಿ ಹೊಸ ವಸ್ತುವನ್ನು ಸಂಧಿಸುವಲ್ಲಿ ಹಿಂದಿರುಗುತ್ತದೆ (<b>ಪ್ರತಿಧ್ವನಿ</b>). ಎಷ್ಟು ಹಿಂದಿರುಗುತ್ತದೆ ಎಂಬುದು <b>ಪ್ರತಿರೋಧ</b> (ಧ್ವನಿಗೆ ದಾಟುವುದು ಎಷ್ಟು ಕಷ್ಟ) ವನ್ನು ಅವಲಂಬಿಸಿದೆ: ಮೊದಲು {Z1}, ನಂತರ {Z2}.","sw.us2":"ವ್ಯತ್ಯಾಸ ÷ ಒಟ್ಟು = {d} ÷ {tot} = {q}; ಅದನ್ನು ಅದರಿಂದಲೇ ಗುಣಿಸಿದರೆ {eq} <b>{R} %</b> ಹಿಂದಿರುಗುತ್ತದೆ, {T} % ಮುಂದೆ ಹೋಗುತ್ತದೆ.","sw.usAir":"ಗಾಳಿಯ ಪದರದಿಂದ ಬಹುತೇಕ ಎಲ್ಲವೂ ಹಿಂದಿರುಗುತ್ತದೆ: ಅದಕ್ಕೇ ಜೆಲ್ ಬೇಕು.","sw.usSame":"ಒಂದೇ ಪ್ರತಿರೋಧ: ಪ್ರತಿಧ್ವನಿಯೇ ಇಲ್ಲ.","sw.us3":"ಪ್ರತಿಧ್ವನಿ {te} µs (ಸೆಕೆಂಡಿನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ) ನಂತರ ಹಿಂದಿರುಗಿತು. ದೇಹದಲ್ಲಿ ಧ್ವನಿ ಸುಮಾರು 1,540 m/s ವೇಗದಲ್ಲಿ ಹೋಗಿ ಬರುತ್ತದೆ, ಆದ್ದರಿಂದ ಗಡಿ <b>{dep} cm</b> ಆಳದಲ್ಲಿದೆ.","sw.rn1":"ಜಾಡುವಸ್ತು ಎರಡು ರೀತಿಯಲ್ಲಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ: ತಾನಾಗಿ ಕ್ಷಯಿಸುತ್ತದೆ (ಪ್ರತಿ {Tp} h ಗೆ ಅರ್ಧ) ಮತ್ತು ದೇಹ ಅದನ್ನು ಹೊರಹಾಕುತ್ತದೆ (ಪ್ರತಿ {Tb} h ಗೆ ಅರ್ಧ). ಎರಡೂ ಸೇರಿ ಅದು ಇನ್ನೂ ವೇಗವಾಗಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ.","sw.rn2":"ಒಟ್ಟು <b>ಅರ್ಧಾಯು</b> (ಅರ್ಧವಾಗುವ ಸಮಯ) = {Tp} × {Tb} ÷ ({Tp} + {Tb}) = <b>{Te} h</b>. ಇದು ಎರಡರಲ್ಲಿ ಯಾವುದಕ್ಕಿಂತಲೂ ಚಿಕ್ಕದು.","sw.rnNone":"24 h ನಲ್ಲಿ ಅದು 50 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾರಿ ಅರ್ಧವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಬಹುತೇಕ <b>ಏನೂ</b> ಉಳಿಯುವುದಿಲ್ಲ (0 %). ಒಳ್ಳೆಯ ಜಾಡುವಸ್ತು ಗಂಟೆಗಳ ಕಾಲ ಇರುತ್ತದೆ, ವರ್ಷಗಳಲ್ಲ.","sw.rnLeft":"24 h ನಂತರ ಅದು 24 ÷ {Te} {eq} {n} ಬಾರಿ ಅರ್ಧವಾಗಿದೆ, ಆದ್ದರಿಂದ <b>{f} %</b> ಉಳಿದಿದೆ. ಒಳ್ಳೆಯ ಜಾಡುವಸ್ತು ಗಂಟೆಗಳ ಕಾಲ ಇರುತ್ತದೆ, ವರ್ಷಗಳಲ್ಲ.","sw.mri1":"ಕಾಂತ ದೇಹದಲ್ಲಿನ ಹೈಡ್ರೋಜನ್ ಪರಮಾಣುಗಳ ಚಿಕ್ಕ ಕೇಂದ್ರಗಳನ್ನು ಬುಗುರಿಯಂತೆ ತೂಗಾಡಿಸುತ್ತದೆ. ಸರಿಯಾದ ವೇಗದ ರೇಡಿಯೋ ಸ್ಪಂದ ಅವನ್ನು ಓರೆಯಾಗಿಸುತ್ತದೆ, ಅವು ಒಂದು ಸಂಕೇತವನ್ನು ಮರಳಿ ಕಳಿಸುತ್ತವೆ.","sw.mri2":"ಅವು ಪ್ರತಿ ಟೆಸ್ಲಾಗೆ (T, ಕಾಂತ ಬಲದ ಏಕಮಾನ) ಸೆಕೆಂಡಿಗೆ 4.258 ಕೋಟಿ ಬಾರಿ ತೂಗಾಡುತ್ತವೆ: 42.58 × {B} = <b>{fL} MHz</b> (ಸೆಕೆಂಡಿಗೆ ಮಿಲಿಯನ್‌ಗಟ್ಟಲೆ ಬಾರಿ).","sw.mri3":"ಹಾನಿಕಾರಕ ವಿಕಿರಣವಿಲ್ಲ, ಆದರೆ ಕಾಂತ ಎಷ್ಟು ಪ್ರಬಲವೆಂದರೆ ಕೀಲಿಕೈ, ನಾಣ್ಯ, ಫೋನ್‌ಗಳನ್ನು ದೂರ ಇಡಬೇಕು.","sw.safety":"ಇವು ತರಗತಿಗಾಗಿ ಭೌತಶಾಸ್ತ್ರದ ಆಲೋಚನೆಗಳು, ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ: ಯಾವುದೇ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಅಥವಾ ಸ್ಕ್ಯಾನ್‌ಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.","sw.try.xr":"ಪ್ರಯತ್ನಿಸಿ: ದಪ್ಪದ ಸ್ಲೈಡರ್ ಏರಿಸಿ ದೇಹದ ಹಿಂದಿನ ಪುಂಜ ದುರ್ಬಲವಾಗುವುದನ್ನು ನೋಡಿ.","sw.try.us":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡೂ ಪ್ರತಿರೋಧಗಳನ್ನು ಸಮ ಮಾಡಿ ಪ್ರತಿಧ್ವನಿ ಮಾಯವಾಗುವುದನ್ನು ನೋಡಿ.","sw.try.rn":"ಪ್ರಯತ್ನಿಸಿ: ಜೈವಿಕ ಅರ್ಧಾಯುವನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಸಕ್ರಿಯತೆ ವೇಗವಾಗಿ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.","sw.try.mri":"ಪ್ರಯತ್ನಿಸಿ: ಕಾಂತದ ಸ್ಲೈಡರ್ ಏರಿಸಿ ರೇಡಿಯೋ ಆವೃತ್ತಿ ಏರುವುದನ್ನು ನೋಡಿ.",
  "name":"ವೈದ್ಯಕೀಯ ಭೌತಶಾಸ್ತ್ರ: ಕ್ಷ-ಕಿರಣ ಮತ್ತು ಸಿಟಿ, ಶ್ರವಣಾತೀತ ಧ್ವನಿ, ಜಾಡುಕಾರಕ, ಎಂಆರ್‌ಐ",
  "fsub":"ಕ್ಷ-ಕಿರಣ ಕ್ಷೀಣನ I = I₀e^(−μx), ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪ x½ = ln 2 ÷ μ; ಧ್ವನಿ ಪ್ರತಿರೋಧ Z = ρc (Z, 10⁶ kg m⁻² s⁻¹ ನಲ್ಲಿ), ಪ್ರತಿಫಲಿತ ಭಾಗ R = ((Z₂ − Z₁) ÷ (Z₂ + Z₁))², ಪ್ರತಿಧ್ವನಿ ಆಳ d = vt ÷ 2 (v ≈ 1540 m/s); ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು 1/T_E = 1/T_P + 1/T_B; ಎಂಆರ್‌ಐ: ಪ್ರೋಟಾನ್‌ಗಳು ಪ್ರತಿ ಟೆಸ್ಲಾಗೆ 42.6 ಮೆಗಾಹರ್ಟ್ಸ್‌ನಲ್ಲಿ ಪುರಸ್ಸರಣ",
  "idea":"ವೈದ್ಯರು ಭೌತಶಾಸ್ತ್ರದಿಂದ ದೇಹದೊಳಗೆ ನೋಡುತ್ತಾರೆ. ಮೃದು ಅಂಗಾಂಶಕ್ಕಿಂತ ಮೂಳೆ ಹೆಚ್ಚು ಕ್ಷ-ಕಿರಣ ಹೀರುತ್ತದೆ; ಸಿಟಿ ಅನೇಕ ಕ್ಷ-ಕಿರಣ ನೋಟಗಳನ್ನು ಪದರಗಳಾಗಿ ಜೋಡಿಸುತ್ತದೆ. ಧ್ವನಿ ಪ್ರತಿರೋಧ ಬದಲಾಗುವ ಗಡಿಗಳಿಂದ ಶ್ರವಣಾತೀತ ಧ್ವನಿ ಪ್ರತಿಧ್ವನಿಸುತ್ತದೆ. ವಿಕಿರಣಶೀಲ ಜಾಡುಕಾರಕ ಒಂದು ಅಂಗದಲ್ಲಿ ಸೇರುತ್ತದೆ; ಗಾಮಾ ಕ್ಯಾಮೆರಾ ಅದರ ಚಿತ್ರ ತೆಗೆಯುತ್ತದೆ; ಅದರ ಸಕ್ರಿಯತೆ ಕ್ಷಯ ಮತ್ತು ದೇಹ ಹೊರಹಾಕುವಿಕೆಯಿಂದ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಎಂಆರ್‌ಐ ಪ್ರಬಲ ಕಾಂತ ಮತ್ತು ರೇಡಿಯೊ ತರಂಗಗಳನ್ನು ಬಳಸುತ್ತದೆ, ಅಯಾನೀಕರಣ ವಿಕಿರಣ ಇಲ್ಲದೆ. ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣ ಮಾತ್ರ: ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "u.mhz":"ಮೆಗಾಹರ್ಟ್ಸ್",
  "p.md":"ಏನು ತೋರಿಸಬೇಕು","p.mu":"ಕ್ಷೀಣನ ಗುಣಾಂಕ μ","p.x":"ದಪ್ಪ x","p.Z1":"ಪ್ರತಿರೋಧ Z₁ (10⁶ kg m⁻² s⁻¹)","p.Z2":"ಪ್ರತಿರೋಧ Z₂ (10⁶ kg m⁻² s⁻¹)","p.te":"ಪ್ರತಿಧ್ವನಿ ಸಮಯ t","p.Tp":"ಭೌತಿಕ ಅರ್ಧಾಯು T_P","p.Tb":"ಜೈವಿಕ ಅರ್ಧಾಯು T_B","p.B":"ಕಾಂತಕ್ಷೇತ್ರ B",
  "ex.chest":"🩻 ಎದೆಯ ಕ್ಷ-ಕಿರಣ: ಅಂಗಾಂಶದಲ್ಲಿ ಕ್ಷೀಣನ","ex.ct":"🌀 ಸಿಟಿ ಸ್ಕ್ಯಾನರ್: ಅನೇಕ ಕ್ಷ-ಕಿರಣಗಳಿಂದ ಪದರಗಳು","ex.preg":"🤰 ಗರ್ಭಾವಸ್ಥೆ ಶ್ರವಣಾತೀತ ಬಿ-ಸ್ಕ್ಯಾನ್","ex.gel":"🧴 ಶ್ರವಣಾತೀತ ಪರೀಕ್ಷೆಗೆ ಜೆಲ್ ಏಕೆ?","ex.thyroid":"🦋 ಜಾಡುಕಾರಕದಿಂದ ಥೈರಾಯ್ಡ್ ಸ್ಕ್ಯಾನ್","ex.mri":"🧲 ಎಂಆರ್‌ಐ ಸ್ಕ್ಯಾನರ್: ಪ್ರೋಟಾನ್ ಮತ್ತು ರೇಡಿಯೊ ತರಂಗ",
  "mode.xr":"ಕ್ಷ-ಕಿರಣ ಕ್ಷೀಣನ ಮತ್ತು ಸಿಟಿ","mode.us":"ಶ್ರವಣಾತೀತ ಧ್ವನಿ ಮತ್ತು ಪ್ರತಿರೋಧ","mode.rn":"ಜಾಡುಕಾರಕ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು","mode.mri":"ಎಂಆರ್‌ಐ ರೂಪರೇಖೆ",
  "v.tr":"ದಾಟುವ ಭಾಗ I ÷ I₀","v.hvt":"ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪ x½","v.R":"ಪ್ರತಿಫಲಿತ ಭಾಗ R","v.T":"ದಾಟುವ ಭಾಗ","v.dep":"ಗಡಿಯ ಆಳ","v.Te":"ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು T_E","v.f24":"24 h ನಂತರ ಉಳಿದ ಸಕ್ರಿಯತೆ","v.fL":"ಲಾರ್ಮರ್ ಆವೃತ್ತಿ f",
  "xr1":"μ = {mu} cm⁻¹ ನೊಂದಿಗೆ {x} cm ಮೂಲಕ I ÷ I₀ = e^(−μx) = {tr} % ದಾಟುತ್ತದೆ. ಪ್ರತಿ {hvt} cm (ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪ) ಕಿರಣಪುಂಜವನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ.",
  "xr2":"ಮೃದು ಅಂಗಾಂಶಕ್ಕಿಂತ ಮೂಳೆಯ μ ಹೆಚ್ಚು; ಆದ್ದರಿಂದ ಬಿಳಿ ನೆರಳು. ಸಿಟಿ ಸ್ಕ್ಯಾನರ್ ನಳಿಕೆಯನ್ನು ರೋಗಿಯ ಸುತ್ತ ತಿರುಗಿಸುತ್ತದೆ; ಕಂಪ್ಯೂಟರ್ ಅನೇಕ ಮಾಪನಗಳಿಂದ ಪದರಗಳನ್ನು ರಚಿಸುತ್ತದೆ.",
  "us1":"Z₁ = {Z1} ಯಿಂದ Z₂ = {Z2} ಗಡಿಯಲ್ಲಿ ಸ್ಪಂದನದ {R} % ಪ್ರತಿಫಲಿಸುತ್ತದೆ, {T} % ಮುಂದೆ ಹೋಗುತ್ತದೆ. {te} µs ನಂತರ ಪ್ರತಿಧ್ವನಿ ಎಂದರೆ {dep} cm ಆಳ.",
  "us2":"ಎ-ಸ್ಕ್ಯಾನ್: ಒಂದು ರೇಖೆಯುದ್ದಕ್ಕೂ ಪ್ರತಿಧ್ವನಿ ಸಮಯಗಳು ಆಳ ಕೊಡುತ್ತವೆ. ಬಿ-ಸ್ಕ್ಯಾನ್: ಅನೇಕ ರೇಖೆಗಳು ಸೇರಿ ಚಿತ್ರ. ಬಹುತೇಕ ಎಲ್ಲವನ್ನೂ ಹಿಂದಿರುಗಿಸುವ ಗಾಳಿ ಪದರವನ್ನು ಜೆಲ್ ತೆಗೆಯುತ್ತದೆ.",
  "rn1":"ಭೌತಿಕ ಅರ್ಧಾಯು {Tp} h ಮತ್ತು ಜೈವಿಕ ಅರ್ಧಾಯು {Tb} h ನಿಂದ ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು {Te} h; 24 h ನಂತರ ಸುಮಾರು {f24} % ಸಕ್ರಿಯತೆ ಉಳಿಯುತ್ತದೆ.",
  "rn2":"ಉತ್ತಮ ಜಾಡುಕಾರಕ ಗಾಮಾ ಕಿರಣ ಹೊರಸೂಸುತ್ತದೆ (ಅವು ದೇಹದಿಂದ ಹೊರಬರುತ್ತವೆ), ಕೆಲವು ಗಂಟೆಗಳ ಅರ್ಧಾಯು ಹೊಂದಿದೆ, ಪರೀಕ್ಷಿಸುವ ಅಂಗ ಅದನ್ನು ರಾಸಾಯನಿಕವಾಗಿ ಹೀರುತ್ತದೆ.",
  "mri1":"{B} T ಕ್ಷೇತ್ರದಲ್ಲಿ ಹೈಡ್ರೋಜನ್ ನ್ಯೂಕ್ಲಿಯಸ್‌ಗಳು (ಪ್ರೋಟಾನ್‌ಗಳು) {fL} ಮೆಗಾಹರ್ಟ್ಸ್‌ನಲ್ಲಿ ಪುರಸ್ಸರಿಸುತ್ತವೆ. ಅದೇ ಆವೃತ್ತಿಯ ರೇಡಿಯೊ ಸ್ಪಂದನ ಅವನ್ನು ಓರೆಯಾಗಿಸುತ್ತದೆ; ಸಡಿಲಗೊಳ್ಳುವಾಗ ಅವುಗಳ ಸಂಕೇತ ಚಿತ್ರ ರಚಿಸುತ್ತದೆ.",
  "mri2":"ಬೇರೆ ಬೇರೆ ಅಂಗಾಂಶಗಳು ಬೇರೆ ದರದಲ್ಲಿ ಸಡಿಲಗೊಳ್ಳುತ್ತವೆ; ಮೃದು ಅಂಗಾಂಶಗಳಲ್ಲಿ ವ್ಯತ್ಯಾಸ ಕಾಣುತ್ತದೆ. ಅಯಾನೀಕರಣ ವಿಕಿರಣ ಇಲ್ಲ, ಆದರೆ ಲೋಹದ ವಸ್ತುಗಳನ್ನು ಕಾಂತದಿಂದ ದೂರ ಇಡಬೇಕು.",
  "ask.xr":"ಕೇಳಿ: ರೋಗಿಗೆ ಅಲ್ಪ ಒಡ್ಡಿಕೆ ಮಾತ್ರ ಇದ್ದರೂ ರೇಡಿಯೋಗ್ರಾಫರ್ ಸೀಸದ ತೆರೆಯ ಹಿಂದೆ ಏಕೆ ನಿಲ್ಲುತ್ತಾರೆ?",
  "ask.us":"ಕೇಳಿ: ಹುಟ್ಟುವ ಮೊದಲು ಮಗುವನ್ನು ಪರೀಕ್ಷಿಸಲು ಕ್ಷ-ಕಿರಣವಲ್ಲ, ಶ್ರವಣಾತೀತ ಧ್ವನಿ ಏಕೆ?",
  "ask.rn":"ಕೇಳಿ: 10 ವರ್ಷ ಅರ್ಧಾಯುವಿನ ಜಾಡುಕಾರಕ ಏಕೆ ಕೆಟ್ಟ ಆಯ್ಕೆ?",
  "ask.mri":"ಕೇಳಿ: ಎಂಆರ್‌ಐ ಮೊದಲು ಕೀಲಿ, ನಾಣ್ಯ, ಫೋನ್ ಏಕೆ ತೆಗೆಯಬೇಕು?",
  "x.chest":"ಎದೆಯ ಕ್ಷ-ಕಿರಣ ಸಣ್ಣ ಪ್ರಮಾಣ ಕೊಡುತ್ತದೆ, ಸುಮಾರು ಕೆಲವು ದಿನಗಳ ನೈಸರ್ಗಿಕ ಹಿನ್ನೆಲೆ ವಿಕಿರಣದಷ್ಟು. ಶ್ವಾಸಕೋಶಗಳು (ಬಹುತೇಕ ಗಾಳಿ) ಕಪ್ಪಾಗಿ, ಪಕ್ಕೆಲುಬುಗಳು ಬಿಳಿಯಾಗಿ ಕಾಣುತ್ತವೆ.",
  "x.ct":"ಸಿಟಿ ಸ್ಕ್ಯಾನ್ ದೇಹದ ಸುತ್ತಲಿಂದ ನೂರಾರು ಕ್ಷ-ಕಿರಣ ಮಾಪನ ತೆಗೆದು ಬಹಳ ವಿವರದ ಚಿತ್ರ ಕೊಡುತ್ತದೆ, ಆದರೆ ಒಂದು ಕ್ಷ-ಕಿರಣಕ್ಕಿಂತ ಹೆಚ್ಚು ಪ್ರಮಾಣ.",
  "x.preg":"ಬಿ-ಸ್ಕ್ಯಾನ್‌ನಲ್ಲಿ ಪ್ರೋಬ್ ಅನೇಕ ರೇಖೆಗಳಲ್ಲಿ ಸ್ಪಂದನ ಕಳಿಸುತ್ತದೆ; ಪ್ರತಿ ಪ್ರತಿಧ್ವನಿ ತನ್ನ ಆಳದಲ್ಲಿ ಹೊಳೆಯುವ ಚುಕ್ಕೆಯಾಗಿ ಮಗುವಿನ ಜೀವಂತ ಚಿತ್ರ ಆಗುತ್ತದೆ.",
  "x.gel":"ಗಾಳಿ ಮತ್ತು ಚರ್ಮದ ಪ್ರತಿರೋಧ ಬಹಳ ಭಿನ್ನ; ಆದ್ದರಿಂದ ಗಾಳಿ ಪದರದಿಂದ ಸುಮಾರು 99.9 % ಧ್ವನಿ ಹಿಂದಿರುಗುತ್ತದೆ. ಜೆಲ್ ಚರ್ಮಕ್ಕೆ ಹೊಂದುತ್ತದೆ, ಧ್ವನಿ ಒಳಗೆ ಹೋಗುತ್ತದೆ.",
  "x.thyroid":"ಟೆಕ್ನೀಷಿಯಂ-99m (6 h ಅರ್ಧಾಯು) ಗಾಮಾ ಕಿರಣ ಹೊರಸೂಸುತ್ತದೆ, ವರ್ಷಕ್ಕೆ ಲಕ್ಷಾಂತರ ಸ್ಕ್ಯಾನ್‌ಗಳಲ್ಲಿ ಬಳಕೆ; ಅಯೋಡಿನ್ ಜಾಡುಕಾರಕಗಳು ಥೈರಾಯ್ಡ್ ಅಯೋಡಿನ್ ಅನ್ನು ಹೇಗೆ ಹೀರುತ್ತದೆ ಎಂದು ತೋರಿಸುತ್ತವೆ.",
  "x.mri":"ಆಸ್ಪತ್ರೆಯ ಎಂಆರ್‌ಐ ಕಾಂತಗಳು ಸಾಮಾನ್ಯವಾಗಿ 1.5 T ಅಥವಾ 3 T, ಭೂಮಿಯ ಕ್ಷೇತ್ರಕ್ಕಿಂತ ಸಾವಿರಾರು ಪಟ್ಟು ಪ್ರಬಲ; ಅತಿವಾಹಕವಾಗಿರಲು ಅವುಗಳ ಸುರುಳಿಗಳನ್ನು ತಂಪಾಗಿಸಲಾಗುತ್ತದೆ.",
  "safe":"ಇವು ತರಗತಿಗಾಗಿ ಭೌತಶಾಸ್ತ್ರದ ಕಲ್ಪನೆಗಳು, ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ: ಯಾವುದೇ ಆರೋಗ್ಯ ಪ್ರಶ್ನೆ ಅಥವಾ ಸ್ಕ್ಯಾನ್‌ಗೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
  "q1xr":"ಫಲಕದಲ್ಲಿ: ಕ್ಷ-ಕಿರಣಗಳು {mu} cm⁻¹ ಕ್ಷೀಣನ ಗುಣಾಂಕದ ವಸ್ತುವಿನ {x} cm ಮೂಲಕ ಹೋಗುತ್ತವೆ. ಎಷ್ಟು ಭಾಗ ದಾಟುತ್ತದೆ, ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪ ಎಷ್ಟು?",
  "q1us":"ಫಲಕದಲ್ಲಿ: ಶ್ರವಣಾತೀತ ಸ್ಪಂದನ Z₁ = {Z1} ಯಿಂದ Z₂ = {Z2} (× 10⁶ kg m⁻² s⁻¹) ಗಡಿಯನ್ನು ತಲುಪುತ್ತದೆ; ಪ್ರತಿಧ್ವನಿ {te} µs ನಂತರ ಬರುತ್ತದೆ. ಪ್ರತಿಫಲಿತ ಭಾಗ ಮತ್ತು ಆಳ ಕಂಡುಹಿಡಿಯಿರಿ. (v = 1540 m/s)",
  "q1rn":"ಫಲಕದಲ್ಲಿ: ಜಾಡುಕಾರಕದ ಭೌತಿಕ ಅರ್ಧಾಯು {Tp} h, ಜೈವಿಕ ಅರ್ಧಾಯು {Tb} h. ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು ಮತ್ತು 24 h ನಂತರ ಉಳಿಯುವ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1mri":"ಫಲಕದಲ್ಲಿ: ಪ್ರೋಟಾನ್‌ಗಳು ಪ್ರತಿ ಟೆಸ್ಲಾಗೆ 42.58 ಮೆಗಾಹರ್ಟ್ಸ್‌ನಲ್ಲಿ ಪುರಸ್ಸರಿಸುತ್ತವೆ. {B} T ಸ್ಕ್ಯಾನರ್‌ನಲ್ಲಿ ಬೇಕಾದ ರೇಡಿಯೊ ಸ್ಪಂದನದ ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಕ್ಷ-ಕಿರಣಗಳು μ = {mu} cm⁻¹ ಇರುವ {x} cm ಅಂಗಾಂಶದ ಮೂಲಕ ಹೋಗುತ್ತವೆ. ತೀವ್ರತೆಯ ಎಷ್ಟು ಶೇಕಡಾ ದಾಟುತ್ತದೆ?",
  "q3":"ಒಂದು ವಸ್ತುವಿನ ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪ {h} cm. ಅದರ ಕ್ಷೀಣನ ಗುಣಾಂಕ ಮತ್ತು 4 ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪಗಳ ನಂತರ ಉಳಿಯುವ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4.airskin":"ಗಾಳಿ–ಚರ್ಮ ಗಡಿಯಲ್ಲಿ ಪ್ರತಿಫಲಿಸುವ ಶ್ರವಣಾತೀತ ಧ್ವನಿಯ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ. (Z_ಗಾಳಿ = {a}, Z_ಚರ್ಮ = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.gelskin":"ಜೆಲ್–ಚರ್ಮ ಗಡಿಯಲ್ಲಿ ಪ್ರತಿಫಲಿಸುವ ಶ್ರವಣಾತೀತ ಧ್ವನಿಯ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ. (Z_ಜೆಲ್ = {a}, Z_ಚರ್ಮ = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.fatmuscle":"ಕೊಬ್ಬು–ಸ್ನಾಯು ಗಡಿಯಲ್ಲಿ ಪ್ರತಿಫಲಿಸುವ ಶ್ರವಣಾತೀತ ಧ್ವನಿಯ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ. (Z_ಕೊಬ್ಬು = {a}, Z_ಸ್ನಾಯು = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q4.tissuebone":"ಮೃದು ಅಂಗಾಂಶ–ಮೂಳೆ ಗಡಿಯಲ್ಲಿ ಪ್ರತಿಫಲಿಸುವ ಶ್ರವಣಾತೀತ ಧ್ವನಿಯ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ. (Z_ಅಂಗಾಂಶ = {a}, Z_ಮೂಳೆ = {b}, × 10⁶ kg m⁻² s⁻¹)",
  "q5":"ಒಂದು ಜಾಡುಕಾರಕದ ಭೌತಿಕ ಅರ್ಧಾಯು {p} h, ಜೈವಿಕ ಅರ್ಧಾಯು {b} h. ಅದರ ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q6":"ಶ್ರವಣಾತೀತ ಪ್ರತಿಧ್ವನಿ ಸ್ಪಂದನದ {t} µs ನಂತರ ಬರುತ್ತದೆ. ಗಡಿ ಎಷ್ಟು ಆಳದಲ್ಲಿದೆ? (v = 1540 m/s)",
  "s3":"4 ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪಗಳ ನಂತರ: (½)⁴",
  "c.tube":"ಕ್ಷ-ಕಿರಣ ನಳಿಕೆ","c.slice":"ದೇಹದ ಪದರ","c.det":"ಶೋಧಕ","c.air":"ಗಾಳಿ ಪದರ","c.layer1":"ಜೆಲ್","c.probe":"ಪ್ರೋಬ್","c.bscan":"ಬಿ-ಸ್ಕ್ಯಾನ್ ಚಿತ್ರ","c.ascan":"ಎ-ಸ್ಕ್ಯಾನ್: ಸಮಯದೊಂದಿಗೆ ಪ್ರತಿಧ್ವನಿ","c.gcam":"ಗಾಮಾ ಕ್ಯಾಮೆರಾ + ಸಮಾಂತರಕ","c.rf":"ರೇಡಿಯೊ ಸ್ಪಂದನ","c.noion":"ಅಯಾನೀಕರಣ ವಿಕಿರಣ ಇಲ್ಲ",
  "c.sxr":"ದಟ್ಟ ವಸ್ತು, ದೊಡ್ಡ μ → ಕಡಿಮೆ ದಾಟುತ್ತದೆ → ಬಿಳಿ ನೆರಳು","c.sus":"ಧ್ವನಿ ಪ್ರತಿರೋಧ ಬದಲಾಗುವಲ್ಲಿಂದ ಪ್ರತಿಧ್ವನಿಗಳು","c.srn":"ಕ್ಷಯ ಮತ್ತು ದೇಹದ ಹೊರಹಾಕುವಿಕೆಯಿಂದ ಸಕ್ರಿಯತೆ ಕುಸಿತ","c.smri":"ಪ್ರಬಲ ಕ್ಷೇತ್ರ + ರೇಡಿಯೊ ಸ್ಪಂದನ → ಪ್ರೋಟಾನ್ ಸಂಕೇತ"
 }
},
kw:{
  en:{law:["medical physics","x-ray attenuation","attenuation coefficient","half-value thickness","computed tomography","acoustic impedance","a-scan","b-scan","coupling gel","effective half-life","biological half-life","gamma camera","magnetic resonance imaging","larmor frequency"],
    ex:{chest:["chest x-ray","soft tissue"],ct:["ct scan","ct scanner","computed tomography"],preg:["pregnancy","b-scan","baby scan"],gel:["coupling gel","why the gel","air against skin"],thyroid:["thyroid","technetium tracer","effective half-life"],mri:["mri scanner","larmor","magnetic resonance"]},
    mpx:["medical physics","attenuation coefficient","half-value thickness","computed tomography","ct scan","acoustic impedance","a-scan","b-scan","coupling gel","effective half-life","biological half-life","gamma camera","magnetic resonance imaging","larmor"],
    mxr:["x-ray","attenuation","ct scan","computed tomography"],mus:["acoustic impedance","b-scan","a-scan","gel","echo"],mrn:["tracer","effective half-life","biological half-life","gamma camera"],mmri:["mri","magnetic resonance","larmor"],bio:["biological"]},
  es:{law:["física médica","coeficiente de atenuación","espesor de semirreducción","tomografía computarizada","impedancia acústica","ecografía","semivida efectiva","semivida biológica","gammacámara","resonancia magnética","frecuencia de larmor"],
    ex:{chest:["radiografía de tórax","tórax"],ct:["escáner tc","tomografía computarizada","tac"],preg:["embarazo","ecografía de embarazo"],gel:["gel de ecografía","por qué el gel"],thyroid:["tiroides","trazador"],mri:["resonancia magnética","larmor"]},
    mpx:["física médica","coeficiente de atenuación","tomografía computarizada","impedancia acústica","semivida efectiva","semivida biológica","gammacámara","resonancia magnética"],
    mxr:["radiografía","atenuación","tomografía"],mus:["impedancia","ecografía","gel","eco"],mrn:["trazador","semivida efectiva","biológica"],mmri:["resonancia","larmor"],bio:["biológica"]},
  hi:{law:["चिकित्सा भौतिकी","क्षीणन गुणांक","अर्ध-मान मोटाई","सीटी स्कैन","ध्वनिक प्रतिबाधा","पराध्वनि","प्रभावी अर्ध-आयु","जैविक अर्ध-आयु","गामा कैमरा","एमआरआई","लार्मर"],
    ex:{chest:["छाती","एक्स-किरण क्षीणन"],ct:["सीटी स्कैन","सीटी स्कैनर"],preg:["गर्भावस्था","बी-स्कैन"],gel:["जेल क्यों","जेल"],thyroid:["थायरॉइड","अनुरेखक"],mri:["एमआरआई","लार्मर"]},
    mpx:["चिकित्सा भौतिकी","क्षीणन गुणांक","सीटी स्कैन","ध्वनिक प्रतिबाधा","प्रभावी अर्ध-आयु","जैविक अर्ध-आयु","गामा कैमरा","एमआरआई","लार्मर"],
    mxr:["एक्स-किरण","क्षीणन","सीटी"],mus:["प्रतिबाधा","पराध्वनि","बी-स्कैन","जेल"],mrn:["अनुरेखक","अर्ध-आयु"],mmri:["एमआरआई","लार्मर"],bio:["जैविक"]},
  te:{law:["వైద్య భౌతిక","క్షీణత గుణకం","అర్ధ విలువ మందం","సీటీ స్కాన్","ధ్వని అవరోధం","అతిధ్వని","ప్రభావిత అర్ధ జీవిత కాలం","జీవ అర్ధ జీవిత కాలం","గామా కెమెరా","ఎంఆర్ఐ","లార్మర్"],
    ex:{chest:["ఛాతీ","ఎక్స్-కిరణ క్షీణత"],ct:["సీటీ స్కాన్","సీటీ స్కానర్"],preg:["గర్భధారణ","బీ-స్కాన్"],gel:["జెల్ ఎందుకు","జెల్"],thyroid:["థైరాయిడ్","ట్రేసర్"],mri:["ఎంఆర్ఐ","లార్మర్"]},
    mpx:["వైద్య భౌతిక","క్షీణత గుణకం","సీటీ స్కాన్","ధ్వని అవరోధం","ప్రభావిత అర్ధ జీవిత","జీవ అర్ధ జీవిత","గామా కెమెరా","ఎంఆర్ఐ","లార్మర్"],
    mxr:["ఎక్స్-కిరణ","క్షీణత","సీటీ"],mus:["అవరోధం","అతిధ్వని","బీ-స్కాన్","జెల్"],mrn:["ట్రేసర్","అర్ధ జీవిత"],mmri:["ఎంఆర్ఐ","లార్మర్"],bio:["జీవ అర్ధ"]},
  ta:{law:["மருத்துவ இயற்பியல்","தணிவுக் குணகம்","அரை மதிப்புத் தடிமன்","சிடி வருடல்","ஒலித் தடை","மீயொலி","பயனுறு அரை ஆயுள்","உயிரியல் அரை ஆயுள்","காமா கேமரா","எம்ஆர்ஐ","லார்மர்","காந்த ஒத்ததிர்வு"],
    ex:{chest:["மார்பு","எக்ஸ்-கதிர் தணிவு"],ct:["சிடி வருடல்","சிடி வருடி"],preg:["கருவுற்றோர்","பி-வருடல்"],gel:["இணைப்புக் களிம்பு","களிம்பு ஏன்"],thyroid:["தைராய்டு","சுவடறி"],mri:["எம்ஆர்ஐ","லார்மர்","காந்த ஒத்ததிர்வு"]},
    mpx:["மருத்துவ இயற்பியல்","தணிவுக் குணகம்","சிடி வருடல்","ஒலித் தடை","பயனுறு அரை ஆயுள்","உயிரியல் அரை ஆயுள்","காமா கேமரா","எம்ஆர்ஐ","லார்மர்","காந்த ஒத்ததிர்வு"],
    mxr:["எக்ஸ்-கதிர்","தணிவு","சிடி"],mus:["ஒலித் தடை","மீயொலி","பி-வருடல்","களிம்பு"],mrn:["சுவடறி","அரை ஆயுள்"],mmri:["எம்ஆர்ஐ","லார்மர்","காந்த ஒத்ததிர்வு"],bio:["உயிரியல்"]},
  kn:{law:["ವೈದ್ಯಕೀಯ ಭೌತಶಾಸ್ತ್ರ","ಕ್ಷೀಣನ ಗುಣಾಂಕ","ಅರ್ಧ ಮೌಲ್ಯ ದಪ್ಪ","ಸಿಟಿ ಸ್ಕ್ಯಾನ್","ಧ್ವನಿ ಪ್ರತಿರೋಧ","ಶ್ರವಣಾತೀತ","ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು","ಜೈವಿಕ ಅರ್ಧಾಯು","ಗಾಮಾ ಕ್ಯಾಮೆರಾ","ಎಂಆರ್‌ಐ ಚಿತ್ರಣ","ಲಾರ್ಮರ್"],
    ex:{chest:["ಎದೆಯ","ಕ್ಷ-ಕಿರಣ ಕ್ಷೀಣನ"],ct:["ಸಿಟಿ ಸ್ಕ್ಯಾನ್","ಸಿಟಿ ಸ್ಕ್ಯಾನರ್"],preg:["ಗರ್ಭಾವಸ್ಥೆ","ಬಿ-ಸ್ಕ್ಯಾನ್"],gel:["ಜೆಲ್ ಏಕೆ","ಜೆಲ್"],thyroid:["ಥೈರಾಯ್ಡ್","ಜಾಡುಕಾರಕ"],mri:["ಎಂಆರ್‌ಐ","ಲಾರ್ಮರ್"]},
    mpx:["ವೈದ್ಯಕೀಯ ಭೌತಶಾಸ್ತ್ರ","ಕ್ಷೀಣನ ಗುಣಾಂಕ","ಸಿಟಿ ಸ್ಕ್ಯಾನ್","ಧ್ವನಿ ಪ್ರತಿರೋಧ","ಪರಿಣಾಮಕಾರಿ ಅರ್ಧಾಯು","ಜೈವಿಕ ಅರ್ಧಾಯು","ಗಾಮಾ ಕ್ಯಾಮೆರಾ","ಎಂಆರ್‌ಐ ಚಿತ್ರಣ","ಲಾರ್ಮರ್"],
    mxr:["ಕ್ಷ-ಕಿರಣ","ಕ್ಷೀಣನ","ಸಿಟಿ"],mus:["ಪ್ರತಿರೋಧ","ಶ್ರವಣಾತೀತ","ಬಿ-ಸ್ಕ್ಯಾನ್","ಜೆಲ್"],mrn:["ಜಾಡುಕಾರಕ","ಅರ್ಧಾಯು"],mmri:["ಎಂಆರ್‌ಐ","ಲಾರ್ಮರ್"],bio:["ಜೈವಿಕ"]}
}
});
})(window.TB);
