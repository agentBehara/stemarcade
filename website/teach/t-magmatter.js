// Earth's Magnetism & Magnetic Materials — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,exName}=TB;
const ID='magmatter', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const MU0=4*Math.PI*1e-7;
const MATS=['χ = −1','χ ≈ −10⁻⁵','χ ≈ +10⁻⁵','χ ≈ +10³'], CHI=[-1,-1e-5,2e-5,1000], KEYS=['sup','dia','para','fer'];
const matOf=p=>{ const k=MATS.indexOf(p&&p.mat); return k<0?3:k; };   // unknown material → ferromagnet
const IDS=['compass','dip','fridge','levitate','bar','hyst'], MB=2, idOf=ex=>IDS.includes(ex&&ex.id)?ex.id:'compass';
const sci=x=>{ const a=Math.abs(x); if(!isFinite(x)) return '—'; if(x===0) return '0'; if(a>=0.01&&a<1e5) return fmt(x); const e=Math.floor(Math.log10(a)), m=x/Math.pow(10,e), S={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'}; return fmt(m,2)+' × 10'+String(e).split('').map(ch=>S[ch]||ch).join(''); };
const fBu=b=>Math.abs(b)>=1000?fmt(b/1000)+' mT':fmt(b)+' µT';   // b in µT
const DIPW=/(dip|inclinaci[oó]n|नति|नमन|అవనతి|నతి|சரிவு|ನಮನ|ಅವನತಿ)\D{0,22}?(\d+(?:\.\d+)?)/;
const DECW=/(declination|declinaci[oó]n|दिक्पात|దిక్పాత|ஒதுக்கம்|ದಿಕ್ಪಾತ)\D{0,22}?(\d+(?:\.\d+)?)/;
const WEST=/west|oeste|पश्चिम|పశ్చిమ|மேற்கு|ಪಶ್ಚಿಮ/;
const UT=/(\d+(?:\.\d+)?)\s*(µt|μt|ut|microtesla|gauss|गॉस|గాస్|காஸ்|ಗಾಸ್)/;
// a bar magnet (N facing north) with its own dipole field lines, small compasses, and the neutral points where its field cancels Earth's B_H
function drawBar(c,r,t,done){
  const cx=280, cy=300, ink=THEME.ink, off=done?0:-t*30;
  c.save(); c.setLineDash([8,8]); c.lineDashOffset=off; c.strokeStyle=THEME.path; c.lineWidth=2;
  [70,120,190].forEach(L=>{ for(const sy of [-1,1]){
    c.beginPath(); for(let j=0;j<=60;j++){ const th=0.25+j/60*(Math.PI-0.5), rr2=L*Math.sin(th)**2; const x=cx+rr2*Math.cos(th)*1.6, y=cy+sy*rr2*Math.sin(th); j?c.lineTo(x,clamp(y,64,H0)):c.moveTo(x,clamp(y,64,H0)); } c.stroke(); } });
  c.beginPath(); c.moveTo(30,cy); c.lineTo(cx-70,cy); c.moveTo(cx+70,cy); c.lineTo(560,cy); c.stroke(); c.restore();
  c.fillStyle='#e53935'; c.fillRect(cx,cy-18,70,36); c.fillStyle='#1e88e5'; c.fillRect(cx-70,cy-18,70,36);
  c.fillStyle='#fff'; c.font='900 20px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('N',cx+35,cy+1); c.fillText('S',cx-35,cy+1);
  // compasses along the field
  [[cx+130,cy,0],[cx-130,cy,0],[cx,cy-110,Math.PI],[cx+95,cy-80,-0.9],[cx-95,cy-80,0.9],[cx+95,cy+80,0.9],[cx-95,cy+80,-0.9]].forEach(([x,y,a])=>{ const w=done?0:0.08*Math.sin(t*3+x);
    c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,15,0,7); c.fill(); c.save(); c.translate(x,y); c.rotate(a+w); c.fillStyle='#e53935'; c.beginPath(); c.moveTo(12,0); c.lineTo(0,-4); c.lineTo(0,4); c.closePath(); c.fill(); c.fillStyle='#90a4ae'; c.beginPath(); c.moveTo(-12,0); c.lineTo(0,-4); c.lineTo(0,4); c.closePath(); c.fill(); c.restore(); });
  // neutral points on the equatorial line, distance from the cbrt rule (drawn on a log-ish scale)
  const ry=clamp(70+260*r.rn,90,200); if(r.BH>=0.5) [cy-ry,cy+ry].forEach(y=>{ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(cx-8,y-8); c.lineTo(cx+8,y+8); c.moveTo(cx+8,y-8); c.lineTo(cx-8,y+8); c.stroke(); });
  if(r.BH>=0.5) label(c,tx('c.neutral')+' · '+fmt(r.rn*100)+' cm',cx+120,cy-ry,THEME.gold,13); // no flat field at the poles → no neutral points
  arrow(c,470,470,540,470,THEME.vel,null,4); label(c,'B_H = '+fBu(r.BH),470,446,THEME.vel,13); label(c,tx('c.north'),560,490,THEME.muted,12);
  label(c,'m = '+MB+' A·m²',cx,cy+56,ink,14);
}
const H0=530;
// hysteresis: B against H for hard steel (wide loop) and soft iron (thin loop); a dot runs round the wide loop
function drawLoop(c,t,done,ink){
  c.fillStyle=THEME.panel; rr(c,600,304,340,206,14); c.fill();
  const ox=770, oy=410, sx=130, sy=80, br=(h,hc,s)=>Math.tanh((h+s*hc)/0.3);
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(ox-150,oy); c.lineTo(ox+150,oy); c.moveTo(ox,oy-92); c.lineTo(ox,oy+92); c.stroke();
  label(c,'H',ox+156,oy-12,THEME.muted,13); label(c,'B',ox+12,oy-96,THEME.muted,13);
  [[0.45,THEME.force],[0.08,THEME.vel]].forEach(([hc,col])=>{ c.strokeStyle=col; c.lineWidth=3; c.beginPath(); for(let j=0;j<=80;j++){ const h=-1+2*j/80; const y=oy-sy*br(h,hc,1); j?c.lineTo(ox+sx*h,y):c.moveTo(ox+sx*h,y); }
    for(let j=0;j<=80;j++){ const h=1-2*j/80; c.lineTo(ox+sx*h,oy-sy*br(h,hc,-1)); } c.stroke(); });
  const u=done?0.25:(t*0.12)%1, h=u<0.5?1-4*u:-3+4*u, b=u<0.5?br(h,0.45,1):br(h,0.45,-1);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(ox+sx*h,oy-sy*b,6,0,7); c.fill();
  label(c,'B_r',ox-18,oy-sy*Math.tanh(0.45/0.3)-10,THEME.force,13); label(c,'−H_c',ox-sx*0.45,oy+18,THEME.force,13);
  label(c,tx('c.hard'),700,326,THEME.force,12); label(c,tx('c.soft'),850,326,THEME.vel,12);
}
TB.topic({
id:ID, subj:'phy', ord:12.92, short:"tan δ = B_V ÷ B_H",
hint:[],
route:[{re:'(angle of |magnetic )dip|dip (angle|circle|needle)|\\bdip\\s*(=|is|of)\\s*\\d|declination|magnetic (north|south|meridian|equator|inclination|elements|materials?|susceptibility|permeability)|true north|earth.?s magnetism|earth.?s magnetic field|geomagnet|horizontal component|dia-?magnet|para-?magnet|ferro-?magnet|relative permeability|curie (temperature|point|law)|superconduct|meissner|[aá]ngulo de inclinaci[oó]n|declinaci[oó]n|magnetismo terrestre|campo magn[eé]tico (de la tierra|terrestre)|componente horizontal|diamagn|paramagn|ferromagn|susceptibilidad magn|permeabilidad (magn|relativa)', kw:'mmb', s:30}],   // Earth's-field and material words beat Electromagnets ("soft iron") and Biot–Savart
formula:'B_H = B cos δ · B_V = B sin δ · μᵣ = 1 + χ',
params:{ B:{l:'p.B',u:'µT',min:20,max:70,step:0.1}, dip:{l:'p.dip',u:'°',min:0,max:90,step:0.5,kind:'angle'}, D:{l:'p.D',u:'°',min:-30,max:30,step:0.5}, mat:{l:'p.mat',choice:MATS} },
examples:[
  {id:'compass',set:{B:52,dip:65,D:12,mat:MATS[3]}},
  {id:'dip',set:{B:45,dip:40,D:0,mat:MATS[2]}},
  {id:'fridge',set:{B:42,dip:20,D:-1,mat:MATS[3]}},
  {id:'levitate',set:{B:48,dip:50,D:-4,mat:MATS[0]}},
  {id:'bar',set:{B:45,dip:45,D:0,mat:MATS[3]},bar:true},
  {id:'hyst',set:{B:50,dip:30,D:0,mat:MATS[3]},hyst:true}
],
calc(p){ const B=clamp(+p.B||45,1,100), d=clamp(+p.dip||0,0,90), D=clamp(+p.D||0,-30,30), k=matOf(p), chi=CHI[k];
  const BH=B*Math.cos(d*RAD), BV=B*Math.sin(d*RAD), mu=1+chi;
  const H=B*1e-6/MU0, rn=Math.cbrt(1e-7*MB/(Math.max(BH,0.5)*1e-6));
  return {B,d,D,k,chi,BH,BV,tan:d<89.99?Math.tan(d*RAD):Infinity,lat:Math.atan(Math.tan(Math.min(d,89.9)*RAD)/2)/RAD,mu,Bin:mu*B,M:chi*B*1e-6/MU0,H,rn,tq:MB*BH*1e-6}; },
vals(p,r,ex){
  if(ex&&ex.bar) return [[tx('v.m'),MB+' A·m²'],[tx('v.BH'),fBu(r.BH)],[tx('v.rn'),r.BH<0.5?'—':fmt(r.rn*100)+' cm'],[tx('v.Bax'),'400 µT'],[tx('v.tq'),sci(r.tq)+' N·m']];
  return [[tx('v.H'),fmt(r.H)+' A/m'],[tx('v.M'),sci(r.M)+' A/m'],[tx('v.BH'),fBu(r.BH)],[tx('v.BV'),fBu(r.BV)],[tx('v.tan'),fmt(r.tan)],[tx('v.D'),fmt(Math.abs(r.D))+'° '+tx(r.D>0?'v.E':r.D<0?'v.W':'v.zero')],
  [tx('v.mu'),sci(r.mu)],[tx('v.Bin'),fBu(r.Bin)],[tx('v.type'),tx('m.'+KEYS[r.k])]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=idOf(ex), out=[], pr=x=>+String(x).replace(/,/g,''), eq=(x,v)=>Math.abs(x-pr(v))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const B=fmt(r.B), d=fmt(r.d), BH=fmt(r.BH), BV=fmt(r.BV), c3=fmt(Math.cos(r.d*RAD),3), s3=fmt(Math.sin(r.d*RAD),3), D=fmt(Math.abs(r.D));
  const ut=S('ut'), v={B,d,ut,BH,BV,c3,s3,D,eH:eq(pr(B)*pr(c3),BH),eV:eq(pr(B)*pr(s3),BV)};
  out.push(['compass','dip','fridge','levitate','bar','hyst'].includes(id)?S('ex.'+id,v):undefined);
  out.push(S('idea'));
  if(r.d<0.01) out.push(S('dip0',v));
  else if(r.d>89.99) out.push(S('dip90'));
  else out.push(S('split',v));
  if(id==='bar') out.push(r.BH<0.5?S('noNeutral'):S('neutral',{cm:fmt(r.rn*100),BH}));
  else if(id==='hyst') out.push(S('hyst'));
  else { if(id==='compass') out.push(r.D===0?S('trueN'):S(r.D>0?'east':'west',v));
    out.push(S('k'+r.k,{Bin:fBu(r.Bin)})); }
  out.push(S(id==='bar'?'tryBar':id==='hyst'?'tryHyst':'try'));
  return out; },
talk(p,r,ex){ const id=idOf(ex), o={B:fmt(r.B),d:fmt(r.d),BH:fmt(r.BH),BV:fmt(r.BV),chi:MATS[r.k],mu:sci(r.mu),Bin:fBu(r.Bin),D:fmt(Math.abs(r.D)),lat:fmt(r.lat)};
  o.H=fmt(r.H); o.M=sci(r.M); o.BH=fmt(r.BH); o.rn=fmt(r.rn*100); o.tq=sci(r.tq);
  const t5=tx('t5',o);
  if(ex&&ex.bar) return [tx('t1b',o),tx('t2b'),tx('t3.bar'),tx('t4.bar',o),t5];
  return [tx('t1',o),tx('t2.'+KEYS[r.k],o),tx('t3.'+id),tx('t4.'+id,o),t5]; },
draw(c,W,H,p,r,t,ex){
  const id=idOf(ex), done=t>=999, ink=THEME.ink, tt=done?0.5:t;
  sky(c,W,H);
  if(ex&&ex.bar) drawBar(c,r,t,done); else {
  // the Earth with dipole field lines (magnetic axis vertical, geographic axis tilted 11°)
  const gx=200, gy=310, R=110;
  c.save(); c.setLineDash([8,8]); c.lineDashOffset=done?0:-t*30; c.strokeStyle=THEME.path; c.lineWidth=2;
  [1.5,2.1,3.2].forEach(L=>{ for(const sx of [-1,1]){ c.beginPath(); for(let j=0;j<=60;j++){ const lam=(-1+2*j/60)*Math.acos(Math.sqrt(1/L)); const rr2=L*R*Math.cos(lam)**2; const x=gx+sx*rr2*Math.cos(lam), y=gy-rr2*Math.sin(lam); j?c.lineTo(x,clamp(y,64,H-8)):c.moveTo(x,clamp(y,64,H-8)); } c.stroke(); } });
  c.restore();
  const g=c.createRadialGradient(gx-30,gy-30,10,gx,gy,R); g.addColorStop(0,'#64b5f6'); g.addColorStop(1,'#1565c0'); c.fillStyle=g; c.beginPath(); c.arc(gx,gy,R,0,7); c.fill();
  c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(gx-30,gy-30,38,26,0.4,0,7); c.fill(); c.beginPath(); c.ellipse(gx+40,gy+30,28,40,-0.3,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx-(R+28)*Math.sin(-0.19),gy-(R+28)*Math.cos(-0.19)); c.lineTo(gx+(R+28)*Math.sin(-0.19),gy+(R+28)*Math.cos(-0.19)); c.stroke();
  label(c,tx('c.geoN'),gx-(R+40)*Math.sin(-0.19),gy-(R+44)*Math.cos(-0.19),THEME.muted,13);
  // the place where we stand: magnetic latitude from tan δ = 2 tan λ; B points north and down by δ
  const la=r.lat*RAD, px=gx+R*Math.cos(la), py=gy-R*Math.sin(la), nx=-Math.sin(la), ny=-Math.cos(la), ix=-Math.cos(la), iy=Math.sin(la);
  const dr=r.d*RAD, bx=Math.cos(dr)*nx+Math.sin(dr)*ix, by=Math.cos(dr)*ny+Math.sin(dr)*iy, L=85;
  c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.setLineDash([5,5]); c.beginPath(); c.moveTo(px-50*nx,py-50*ny); c.lineTo(px+90*nx,py+90*ny); c.stroke(); c.setLineDash([]);
  arrow(c,px,py,px+L*bx,py+L*by,THEME.force,null,5);
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(px,py,7,0,7); c.fill();
  label(c,'B = '+fBu(r.B),clamp(px+L*bx+16,20,520),py+L*by+(by>0?18:-18),THEME.force,14,'left');
  // dip needle (a magnet free to turn in the vertical plane), settling at δ
  const dx=470, dy=230, wob=done?0:14*Math.exp(-(t%6)*0.9)*Math.sin((t%6)*6), na=(r.d+wob)*RAD;
  c.fillStyle=THEME.panel; c.beginPath(); c.arc(dx,dy,82,0,7); c.fill(); c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(dx,dy,74,0,7); c.stroke();
  c.beginPath(); c.moveTo(dx-74,dy); c.lineTo(dx+74,dy); c.stroke();
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(dx,dy,40,0,Math.max(0.02,r.d*RAD)); c.stroke();
  c.lineWidth=6; c.strokeStyle='#e53935'; c.beginPath(); c.moveTo(dx,dy); c.lineTo(dx+62*Math.cos(na),dy+62*Math.sin(na)); c.stroke();
  c.strokeStyle='#90a4ae'; c.beginPath(); c.moveTo(dx,dy); c.lineTo(dx-62*Math.cos(na),dy-62*Math.sin(na)); c.stroke();
  c.fillStyle=ink; c.beginPath(); c.arc(dx,dy,5,0,7); c.fill();
  label(c,'δ = '+fmt(r.d)+'°',dx,dy-100,THEME.gold,15);
  label(c,tx('c.dipc'),dx,dy+100,THEME.muted,12);
  // the two components
  const sc=1.6; arrow(c,400,420,400+sc*r.BH,420,THEME.vel,null,5); arrow(c,400,420,400,420+Math.max(2,sc*r.BV*0.85),THEME.fric,null,5);
  label(c,'B_H = '+fBu(r.BH),408,394,THEME.vel,13,'left'); label(c,'B_V = '+fBu(r.BV),412,clamp(420+sc*r.BV*0.85-12,440,515),THEME.fric,13,'left');
  }
  const na=r.d*RAD+(done?0:0.05*Math.sin(t*3));
  // the example, with a compass rose for declination
  c.fillStyle=THEME.panel; rr(c,600,96,340,196,14); c.fill();
  if(id==='compass'){ c.fillStyle='#8d6e63'; c.beginPath(); c.moveTo(610,282); c.lineTo(680,170); c.lineTo(750,282); c.closePath(); c.fill(); c.fillStyle='#eceff1'; c.beginPath(); c.moveTo(680,170); c.lineTo(664,196); c.lineTo(696,196); c.closePath(); c.fill(); person(c,760,282,0.9,THEME.ink,'stand'); }
  else if(id==='dip'){ c.fillStyle='#8d6e63'; c.fillRect(640,262,130,14); c.fillRect(700,180,10,84); c.strokeStyle='#bdbdbd'; c.lineWidth=4; c.beginPath(); c.arc(705,180,48,0,7); c.stroke(); c.strokeStyle='#e53935'; c.lineWidth=4; c.beginPath(); c.moveTo(705,180); c.lineTo(705+40*Math.cos(na),180+40*Math.sin(na)); c.stroke(); }
  else if(id==='fridge'){ c.fillStyle='#eceff1'; rr(c,640,110,130,172,10); c.fill(); c.fillStyle='#b0bec5'; c.fillRect(640,170,130,4); c.fillRect(752,130,6,30); c.fillRect(752,190,6,40);
    const snap=done?0:clamp(1-(t%3),0,1)*18; c.fillStyle='#ef5350'; rr(c,680+snap,200,36,28,6); c.fill(); c.fillStyle='#fff'; c.font='16px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🍎',698+snap,214); }
  else if(id==='bar'){ c.fillStyle='#8d6e63'; c.fillRect(630,262,170,14); c.fillStyle='#fafafa'; c.fillRect(640,200,150,62);
    c.fillStyle='#e53935'; c.fillRect(680,222,35,18); c.fillStyle='#1e88e5'; c.fillRect(715,222,35,18); c.fillStyle='#424242'; for(let k=0;k<26;k++){ const a=k*0.9, rr2=26+(k%5)*5; c.fillRect(715+rr2*1.4*Math.cos(a),231+rr2*0.6*Math.sin(a),3,1.5); } }
  else if(id==='hyst'){ c.fillStyle='#78909c'; for(let k=0;k<6;k++) c.fillRect(650+k*4,150,60,110); c.strokeStyle='#ff8f00'; c.lineWidth=3; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(640,170+k*14); c.lineTo(720,170+k*14); c.stroke(); }
    c.fillStyle='#455a64'; rr(c,745,170,50,90,6); c.fill(); c.fillStyle='#ef5350'; rr(c,752,190,36,26,5); c.fill(); }
  else { c.fillStyle='#90caf9'; c.beginPath(); c.ellipse(705,262,70,16,0,0,7); c.fill(); c.fillStyle='#e3f2fd'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(650+k*22,256+(k%2)*6,4,0,7); c.fill(); }
    const fy=done?200:200+6*Math.sin(t*2); c.fillStyle='#616161'; rr(c,670,fy-14,70,28,6); c.fill(); c.fillStyle='#e53935'; c.fillRect(670,fy-14,35,28);
    c.strokeStyle=THEME.vel; c.lineWidth=2; for(const s of [-1,1]){ c.beginPath(); c.moveTo(705+s*36,fy); c.quadraticCurveTo(705+s*90,fy+30,705+s*80,250); c.stroke(); } }
  const rx=870, ry=192; c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.arc(rx,ry,58,0,7); c.stroke();
  c.fillStyle=THEME.muted; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('N',rx,ry-72>100?ry-72:108);
  c.strokeStyle=THEME.muted; c.setLineDash([4,4]); c.beginPath(); c.moveTo(rx,ry+50); c.lineTo(rx,ry-50); c.stroke(); c.setLineDash([]);
  const wd=done?0:3*Math.sin(t*3), ca=(r.D+wd)*RAD; c.fillStyle='#e53935'; c.beginPath(); c.moveTo(rx+46*Math.sin(ca),ry-46*Math.cos(ca)); c.lineTo(rx+7*Math.cos(ca),ry+7*Math.sin(ca)); c.lineTo(rx-7*Math.cos(ca),ry-7*Math.sin(ca)); c.closePath(); c.fill();
  c.fillStyle='#90a4ae'; c.beginPath(); c.moveTo(rx-46*Math.sin(ca),ry+46*Math.cos(ca)); c.lineTo(rx+7*Math.cos(ca),ry+7*Math.sin(ca)); c.lineTo(rx-7*Math.cos(ca),ry-7*Math.sin(ca)); c.closePath(); c.fill();
  label(c,'D = '+fmt(r.D)+'°',rx,ry+74,THEME.gold,13);
  label(c,exName(this,ex),700,110,ink,13);
  // the material: how field lines pass through a sample
  c.fillStyle=THEME.panel; rr(c,600,304,340,206,14); c.fill();
  const sx=770, sy=400, sw=110, sh=80, k=r.k, off=done?0:(t*40)%40;
  if(ex&&ex.hyst){ drawLoop(c,t,done,ink); readout(c,['B_H = B cos δ = '+fBu(r.BH),'tan δ = B_V ÷ B_H = '+fmt(r.tan)],14,12); return; }
  c.fillStyle=['#90caf9','#b0bec5','#bcaaa4','#78909c'][k]; rr(c,sx-sw/2,sy-sh/2,sw,sh,10); c.fill();
  c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([12,8]); c.lineDashOffset=-off;
  for(let j=-3;j<=3;j++){ const y0=sy+j*22, d0=y0-sy; c.beginPath();
    for(let x=612;x<=928;x+=8){ const gg=Math.exp(-(((x-sx)/(sw*0.75))**2)); let y=y0;
      if(k===3) y=y0-d0*0.6*gg; else if(k===0) y=y0+(d0===0?1:Math.sign(d0))*Math.max(0,sh/2+8-Math.abs(d0))*gg*1.05+(d0===0?-(sh/2+8)*gg:0); else if(k===1) y=y0+d0*0.15*gg; else y=y0-d0*0.15*gg;
      x===612?c.moveTo(x,y):c.lineTo(x,y); } c.stroke(); }
  c.setLineDash([]); c.lineDashOffset=0;
  label(c,MATS[k]+' · '+tx('m.'+KEYS[k]),770,326,ink,13);
  label(c,'μᵣ = '+sci(r.mu)+' · B = '+fBu(r.Bin),770,490,THEME.force,13);
  readout(c,ex&&ex.bar?['B = μ₀ 2m ÷ 4πr³ (↔ '+tx('c.axis')+')','B = μ₀ m ÷ 4πr³ (↕ '+tx('c.equator')+')']:['B_H = B cos δ = '+fBu(r.BH),'tan δ = B_V ÷ B_H = '+fmt(r.tan)],14,12);
},
problems(p,r,ex){
  const cur=ex&&ex.bar?{from:true,q:tx('q1b',{BH:fmt(r.BH)}),steps:['μ₀m ÷ 4πr³ = B_H  →  r³ = 10⁻⁷ × m ÷ B_H',`r³ = 10⁻⁷ × 2 ÷ (${fmt(r.BH)} × 10⁻⁶) = ${fmt(Math.pow(r.rn,3),5)} m³`],ans:'r = '+fmt(r.rn*100)+' cm'}:{from:true,q:tx('q1',{B:fmt(r.B),d:fmt(r.d)}),steps:['B_H = B cos δ · B_V = B sin δ',`B_H = ${fmt(r.B)} × cos ${fmt(r.d)}° = ${fmt(r.BH)} µT`,`B_V = ${fmt(r.B)} × sin ${fmt(r.d)}° = ${fmt(r.BV)} µT`],ans:'B_H = '+fBu(r.BH)+' · B_V = '+fBu(r.BV)};
  const BH2=pick([25,30,35,40]), d2=pick([30,45,60]), B2=BH2/Math.cos(d2*RAD);
  const q2={q:tx('q2',{BH:BH2,d:d2}),steps:['B = B_H ÷ cos δ',`B = ${BH2} ÷ cos ${d2}°`],ans:'B = '+fmt(B2)+' µT'};
  const BH3=pick([20,30,40]), BV3=pick([20,30,40,50]), d3=Math.atan(BV3/BH3)/RAD;
  const q3={q:tx('q3',{BH:BH3,BV:BV3}),steps:['tan δ = B_V ÷ B_H',`tan δ = ${BV3} ÷ ${BH3} = ${fmt(BV3/BH3)}`],ans:'δ = '+fmt(d3)+'°'};
  const chi4=pick([499,999,1999]), B4=pick([1,2,5]);
  const q4={q:tx('q4',{chi:chi4,B:B4}),steps:['μᵣ = 1 + χ',`B = μᵣ B₀ = ${chi4+1} × ${B4} mT`],ans:'B = '+fmt((chi4+1)*B4/1000)+' T'};
  const n5=pick([500,1000,2000]), I5=pick([1,2,4]), c5=pick([499,999]), H5=n5*I5;
  const q5={q:tx('q5',{n:n5,I:I5,chi:c5}),steps:['H = nI = '+fmt(H5)+' A/m','M = χH = '+fmt(c5*H5)+' A/m',`B = μ₀(H + M) = 4π × 10⁻⁷ × ${fmt(H5*(c5+1))}`],ans:'B = '+fmt(MU0*H5*(c5+1),3)+' T'};
  const e6=pick([50,100,250]), V6=pick([0.001,0.002,0.005]), f6=50;
  const q6={q:tx('q6',{E:e6,V:V6*1000,f:f6}),steps:[tx('s6'),`P = ${e6} × ${V6} × ${f6}`],ans:'P = '+fmt(e6*V6*f6)+' W'};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const KW=x.KW||{}, use=v=>nums.filter(n=>n.v===v).forEach(n=>n.kind='used');
  let k=-1; if(x.has(q,KW.sup||[])) k=0; else if(x.has(q,KW.fer||[])) k=3; else if(x.has(q,KW.para||[])) k=2; else if(x.has(q,KW.dia||[])) k=1;
  if(k>=0) setP('mat',MATS[k],tx('p.mat')+' = '+MATS[k]+' · '+tx('m.'+KEYS[k]));
  const dm=DIPW.exec(q); if(dm){ use(+dm[2]); setP('dip',+dm[2],'δ = '+fmt(+dm[2])+'°'); }
  const de=DECW.exec(q); if(de){ const v=+de[2]*(WEST.test(q)?-1:1); use(+de[2]); setP('D',v,'D = '+fmt(v)+'°'); }
  const bu=UT.exec(q); if(bu){ const v=/^(g|गॉ|గా|கா|ಗಾ)/.test(bu[2])?+bu[1]*100:+bu[1]; use(+bu[1]); setP('B',v,'B = '+fmt(v)+' µT'); }
  if(!dm){ const an=x.byKind('angle').filter(n=>n.kind==='angle'); if(an[0]&&!(de&&an[0].v===+de[2])){ an[0].kind='used'; setP('dip',an[0].v,'δ = '+fmt(an[0].v)+'°'); } }
},
tests:[
  ["en","hiker's compass: declination 12° east, angle of dip 65°, Earth's field 52 µT","compass",{"D":12,"dip":65,"B":52}],
  ["en","dip circle in the school lab: dip 40°, total field 45 µT, find the horizontal component","dip",{"dip":40,"B":45}],
  ["en","fridge magnet sticks to the steel door: ferromagnetic material, dip 20°","fridge",{"mat":"χ ≈ +10³","dip":20}],
  ["en","superconductor floating above a magnet: perfect diamagnet, magnetic field 48 µT, dip 50°","levitate",{"mat":"χ = −1","B":48,"dip":50}],
  ["en","paramagnetic aluminium rod near a dip needle: dip 30°","dip",{"mat":"χ ≈ +10⁻⁵","dip":30}],
  ["es","brújula de excursión: declinación 10° este, ángulo de inclinación 60°, campo terrestre 50 µT","compass",{"D":10,"dip":60,"B":50}],
  ["es","superconductor que flota: diamagnetismo perfecto, inclinación 45°","levitate",{"mat":"χ = −1","dip":45}],
  ["hi","विद्यालय प्रयोगशाला में नति वृत्त: नति कोण 40°, पृथ्वी का क्षेत्र 45 µT","dip",{"dip":40,"B":45}],
  ["hi","फ्रिज का चुंबक लोहे के दरवाज़े पर: लौहचुंबकीय पदार्थ, नति कोण 20°","fridge",{"mat":"χ ≈ +10³","dip":20}],
  ["te","కంపాస్ దిక్సూచి: దిక్పాతం 12° తూర్పు, అవనతి కోణం 65°, భూ అయస్కాంత క్షేత్రం 52 µT","compass",{"D":12,"dip":65,"B":52}],
  ["te","అతివాహకం పైన తేలే అయస్కాంతం: పరిపూర్ణ డయా అయస్కాంతం, అవనతి 50°","levitate",{"mat":"χ = −1","dip":50}],
  ["ta","பள்ளி ஆய்வகச் சரிவு வட்டம்: சரிவுக் கோணம் 40°, புவிக்காந்தப் புலம் 45 µT","dip",{"dip":40,"B":45}],
  ["ta","குளிர்சாதனப் பெட்டிக் காந்தம்: ஃபெரோ காந்தப் பொருள், சரிவுக் கோணம் 20°","fridge",{"mat":"χ ≈ +10³","dip":20}],
  ["kn","ದಿಕ್ಸೂಚಿ: ದಿಕ್ಪಾತ 12° ಪೂರ್ವ, ನಮನ ಕೋನ 65°, ಭೂಕಾಂತ ಕ್ಷೇತ್ರ 52 µT","compass",{"D":12,"dip":65,"B":52}],
  ["kn","ಅತಿವಾಹಕದ ಮೇಲೆ ತೇಲುವ ಕಾಂತ: ಪರಿಪೂರ್ಣ ಡಯಾ ಕಾಂತೀಯ, ನಮನ ಕೋನ 50°","levitate",{"mat":"χ = −1","dip":50}],
  ["en","bar magnet field lines and neutral points in the school lab","bar",{}],
  ["en","hysteresis loop of a transformer core and a permanent magnet: retentivity and coercivity","hyst",{}],
  ["es","imán de barra: líneas de campo y puntos neutros","bar",{}],
  ["es","ciclo de histéresis: remanencia y coercitividad de un imán permanente","hyst",{}],
  ["hi","छड़ चुंबक की क्षेत्र रेखाएँ और उदासीन बिंदु","bar",{}],
  ["hi","शैथिल्य लूप: धारणशीलता और निग्राहिता","hyst",{}],
  ["te","దండ అయస్కాంతం క్షేత్ర రేఖలు, తటస్థ బిందువులు","bar",{}],
  ["te","హిస్టరిసిస్ లూప్: ధారణశీలత, నిగ్రాహకత","hyst",{}],
  ["ta","சட்டக்காந்தத்தின் புலக்கோடுகளும் நடுநிலைப் புள்ளிகளும்","bar",{}],
  ["ta","காந்தத் தயக்க வளையம்: பற்றுத்திறன், நீக்குத்திறன்","hyst",{}],
  ["kn","ದಂಡಕಾಂತದ ಕ್ಷೇತ್ರ ರೇಖೆಗಳು ಮತ್ತು ತಟಸ್ಥ ಬಿಂದುಗಳು","bar",{}],
  ["kn","ಶೈಥಿಲ್ಯ ಕುಣಿಕೆ: ಧಾರಣಶೀಲತೆ ಮತ್ತು ನಿಗ್ರಾಹಕತೆ","hyst",{}]
],
i18n:{
 en:{
   "sw.ut":"µT (microteslas: units of magnetic strength)","sw.ex.compass":"A hiker's compass lines up with Earth's magnetic field. Here the field is {B} {ut}, tilted {d}° below level.","sw.ex.dip":"In the lab, a dip needle (a magnet that can tilt up and down) settles {d}° below level. Earth's field here is {B} {ut}.","sw.ex.fridge":"A fridge magnet sticks to a steel door. Around it, Earth's own field is {B} {ut}, tilted {d}° below level.","sw.ex.levitate":"A small magnet floats above a very cold superconductor. Earth's field nearby is {B} {ut}, tilted {d}° below level.","sw.ex.bar":"A bar magnet lies on the lab table with its N pole facing north. Earth's field here is {B} {ut}, tilted {d}° below level.","sw.ex.hyst":"Transformer iron and magnet steel get magnetised over and over. Earth's field here is {B} {ut}, tilted {d}° below level.","sw.idea":"Earth acts like a giant <b>bar magnet</b>. Its field points north but also tips into the ground; that tilt is the <b>dip</b>.","sw.dip0":"A dip of 0° means the field lies flat (the magnetic equator): the flat part is all {B} µT and the downward part is 0.","sw.dip90":"A dip of 90° means the field points straight down (a magnetic pole): the flat part is 0, so a compass cannot pick a direction.","sw.split":"Split it: flat part = {B} × cos {d}° ({c3}) {eH} <b>{BH} µT</b>; downward part = {B} × sin {d}° ({s3}) {eV} {BV} µT. (cos, sin: calculator buttons for the flat and upright shares of a tilted arrow.)","sw.noNeutral":"With no flat part, nothing cancels the magnet's field: there is no real neutral point here.","sw.neutral":"{cm} cm from its centre (gold ✕) the magnet's field equals Earth's {BH} µT but points the other way, so they cancel: a <b>neutral point</b>, where a compass does not turn.","sw.hyst":"Magnetise iron, then switch off: some magnetism stays. Hard steel keeps a lot (wide loop): good permanent magnets. Soft iron keeps little (thin loop) and wastes less heat: good transformers.","sw.trueN":"Here the compass points exactly to true north (the North Pole on a map).","sw.east":"The compass points {D}° east of true north (the map's North Pole): the magnetic poles are not at the map poles.","sw.west":"The compass points {D}° west of true north (the map's North Pole): the magnetic poles are not at the map poles.","sw.k0":"A <b>superconductor</b> pushes the field out completely (0 µT inside), so a magnet above it floats on a cushion of field.","sw.k1":"This material (like water) pushes the field out a tiny bit, so it is weakly pushed away.","sw.k2":"This material (like aluminium) pulls the field in a tiny bit, so it is weakly pulled.","sw.k3":"<b>Iron</b>-like (ferromagnetic) material gathers field lines about 1,000 times more: {Bin} inside (mT, milliteslas: 1,000 µT each), so it is strongly pulled.","sw.tryBar":"Try it: move the dip slider and watch the gold neutral points move as the blue flat part changes.","sw.tryHyst":"Try it: watch the gold dot go round the pink loop; compare its width with the thin blue loop.","sw.try":"Try it: move the dip slider and watch the blue flat arrow shrink and the orange downward arrow grow.",
  "ex.bar":"🧲 Bar magnet and its field lines (school lab)","ex.hyst":"🔁 Transformer core vs permanent magnet: hysteresis","v.m":"magnetic moment of the bar magnet","v.rn":"neutral points (N pole facing north), from the centre","v.Bax":"field on its axis 10 cm from the centre","v.tq":"largest torque in Earth's field, m·B_H","v.H":"magnetic intensity H = B₀ ÷ μ₀","v.M":"magnetisation M = χH","t1b":"A bar magnet of m = 2 A·m² lies with its N pole facing north. On its equatorial line its own field cancels Earth's B_H = {BH} µT at two neutral points, {rn} cm from its centre.","t2b":"Field lines leave the N pole, curve round, enter the S pole and carry on inside the magnet from S to N: they are closed loops and never cross. On the axis B = μ₀ 2m ÷ 4πr³, which is 400 µT at 10 cm.","t3.bar":"Ask: what happens if you cut a bar magnet in half? (You get two smaller magnets, each with N and S: there are no single magnetic poles.)","t4.bar":"In a uniform field a bar magnet feels a torque τ = mB sin θ (largest {tq} N·m in Earth's B_H) but no net force, just like an electric dipole.","t3.hyst":"Ask: which loop would you choose for a transformer core, and which for a fridge magnet? Why?","t4.hyst":"Hysteresis: as H goes up and down, B lags behind. At H = 0 some B stays (retentivity, B_r); a reverse field, the coercivity H_c, is needed to remove it. The loop's area is energy lost as heat every cycle: soft iron has a thin loop (transformer cores), hard steel a wide one (permanent magnets).","t5":"Inside a material: magnetic intensity H = B₀ ÷ μ₀ = {H} A/m; magnetisation M = χH = {M} A/m (magnetic moment per unit volume); B = μ₀(H + M) = μᵣμ₀H.","q1b":"On the board: a bar magnet of moment 2 A·m² lies with its N pole facing north, where B_H = {BH} µT. How far from its centre, on its equatorial line, are the neutral points? (μ₀ ÷ 4π = 10⁻⁷ T·m/A)","q5":"A long solenoid has {n} turns per metre and carries {I} A. Its core has susceptibility χ = {chi}. Find H, M and B in the core.","q6":"A transformer core loses {E} J per m³ in each cycle of its hysteresis loop. Its volume is {V} × 10⁻³ m³ and the supply is {f} Hz. Find the power lost as heat.","s6":"power lost = (energy per m³ per cycle) × volume × cycles each second","c.neutral":"neutral point","c.north":"north","c.hard":"hard steel","c.axis":"axis","c.equator":"equator","c.soft":"soft iron",
  "name":"Earth's Magnetism & Magnetic Materials",
  "fsub":"B = Earth's total field (µT) · δ = angle of dip below the horizontal · B_H, B_V = horizontal and vertical components · D = declination from true north · χ = magnetic susceptibility, μᵣ = relative permeability",
  "idea":"The Earth behaves like a huge bar magnet whose axis is tilted from its spin axis. At any place its field has three 'magnetic elements': declination (how far the compass is from true north), dip (how far the field points below the horizontal) and the horizontal component. Materials respond differently to a field: diamagnets push it out a little, paramagnets pull it in a little, ferromagnets pull it in strongly, and a superconductor pushes it out completely.",
  "p.B":"Earth's total field B","p.dip":"angle of dip δ","p.D":"declination D (+ east)","p.mat":"material in the field",
  "ex.compass":"🧭 Hiker's compass","ex.dip":"📐 Dip circle in the school lab","ex.fridge":"🧲 Fridge magnet","ex.levitate":"🚄 Superconductor floating",
  "v.BH":"horizontal component B_H","v.BV":"vertical component B_V","v.tan":"tan δ = B_V ÷ B_H","v.D":"compass points","v.E":"east of true north","v.W":"west of true north","v.zero":"to true north",
  "v.mu":"relative permeability μᵣ","v.Bin":"field inside the material","v.type":"type of material",
  "m.sup":"superconductor","m.dia":"diamagnetic","m.para":"paramagnetic","m.fer":"ferromagnetic",
  "t1":"Here the field is {B} µT, dipping {d}° below the horizontal: B_H = B cos δ = {BH} µT and B_V = B sin δ = {BV} µT.",
  "t2.sup":"A superconductor ({chi}) pushes the field out completely: B inside = {Bin}. A magnet above it floats.",
  "t2.dia":"A diamagnet ({chi}, like water or bismuth) pushes the field out very slightly: μᵣ = {mu}, so B inside is {Bin}. It is weakly repelled.",
  "t2.para":"A paramagnet ({chi}, like aluminium) pulls the field in very slightly: μᵣ = {mu}, B inside is {Bin}. It is weakly attracted.",
  "t2.fer":"A ferromagnet ({chi}, like iron) gathers the field lines strongly: μᵣ = {mu}, so B inside is {Bin}. It is strongly attracted and can be magnetised.",
  "t3.compass":"Ask: why must a map reader add or subtract the declination to find true north?",
  "t3.dip":"Ask: at the magnetic equator the dip is 0°. What is it at the magnetic poles, and where does a dip needle hang vertical?",
  "t3.fridge":"Ask: why does a fridge magnet stick to the steel door but not to an aluminium pan?",
  "t3.levitate":"Ask: why must the superconductor be kept very cold for the magnet to float?",
  "t4.compass":"This compass points {D}° away from true north. Declination changes from place to place and slowly over the years, so maps print the local value.",
  "t4.dip":"A dip of {d}° matches a magnetic latitude of about {lat}°. In India the dip is small in the south and larger in the north.",
  "t4.fridge":"The steel door is ferromagnetic, so the field of the small magnet is concentrated in it and the magnet clings on.",
  "t4.levitate":"Below a critical temperature the superconductor expels the field (the Meissner effect), so the magnet rests on a cushion of field lines.",
  "q1":"On the board: Earth's field is {B} µT and the angle of dip is {d}°. Find the horizontal and vertical components.",
  "q2":"At a place the horizontal component of Earth's field is {BH} µT and the angle of dip is {d}°. Find the total field.",
  "q3":"At a place B_H = {BH} µT and B_V = {BV} µT. Find the angle of dip.",
  "q4":"An iron core has susceptibility χ = {chi}. A coil makes a field B₀ = {B} mT in empty space. What is the field inside the iron?",
  "c.geoN":"geographic north","c.dipc":"dip needle"
 },
 es:{
   "sw.ut":"µT (microteslas: unidades de fuerza magnética)","sw.ex.compass":"La brújula de un excursionista se alinea con el campo magnético de la Tierra. Aquí el campo es de {B} {ut}, inclinado {d}° bajo la horizontal.","sw.ex.dip":"En el laboratorio, una aguja de inclinación (un imán que puede inclinarse arriba y abajo) se para {d}° bajo la horizontal. El campo de la Tierra aquí es de {B} {ut}.","sw.ex.fridge":"Un imán de nevera se pega a una puerta de acero. A su alrededor, el propio campo de la Tierra es de {B} {ut}, inclinado {d}° bajo la horizontal.","sw.ex.levitate":"Un pequeño imán flota sobre un superconductor muy frío. El campo de la Tierra cerca es de {B} {ut}, inclinado {d}° bajo la horizontal.","sw.ex.bar":"Un imán de barra está sobre la mesa del laboratorio con su polo N hacia el norte. El campo de la Tierra aquí es de {B} {ut}, inclinado {d}° bajo la horizontal.","sw.ex.hyst":"El hierro de los transformadores y el acero de los imanes se magnetizan una y otra vez. El campo de la Tierra aquí es de {B} {ut}, inclinado {d}° bajo la horizontal.","sw.idea":"La Tierra se comporta como un gigantesco <b>imán de barra</b>. Su campo apunta al norte pero también se hunde en el suelo; esa inclinación es la <b>inclinación magnética</b>.","sw.dip0":"Una inclinación de 0° significa que el campo está horizontal (el ecuador magnético): la parte horizontal es los {B} µT enteros y la parte hacia abajo es 0.","sw.dip90":"Una inclinación de 90° significa que el campo apunta recto hacia abajo (un polo magnético): la parte horizontal es 0, así que una brújula no puede elegir dirección.","sw.split":"Descomponlo: parte horizontal = {B} × cos {d}° ({c3}) {eH} <b>{BH} µT</b>; parte hacia abajo = {B} × sin {d}° ({s3}) {eV} {BV} µT. (cos, sin: teclas de la calculadora para las partes horizontal y vertical de una flecha inclinada.)","sw.noNeutral":"Sin parte horizontal, nada anula el campo del imán: aquí no hay un punto neutro real.","sw.neutral":"A {cm} cm de su centro (✕ dorada) el campo del imán iguala los {BH} µT de la Tierra pero apunta al revés, así que se anulan: un <b>punto neutro</b>, donde una brújula no gira.","sw.hyst":"Magnetiza el hierro y luego apágalo: queda algo de magnetismo. El acero duro guarda mucho (ciclo ancho): buenos imanes permanentes. El hierro dulce guarda poco (ciclo estrecho) y pierde menos calor: buenos transformadores.","sw.trueN":"Aquí la brújula apunta justo al norte verdadero (el Polo Norte del mapa).","sw.east":"La brújula apunta {D}° al este del norte verdadero (el Polo Norte del mapa): los polos magnéticos no están en los polos del mapa.","sw.west":"La brújula apunta {D}° al oeste del norte verdadero (el Polo Norte del mapa): los polos magnéticos no están en los polos del mapa.","sw.k0":"Un <b>superconductor</b> expulsa el campo por completo (0 µT dentro), así que un imán encima flota sobre un colchón de campo.","sw.k1":"Este material (como el agua) expulsa un poquito el campo, así que es repelido débilmente.","sw.k2":"Este material (como el aluminio) atrae un poquito el campo, así que es atraído débilmente.","sw.k3":"Un material como el <b>hierro</b> (ferromagnético) reúne unas 1,000 veces más líneas de campo: {Bin} dentro (mT, militeslas: 1,000 µT cada una), así que es atraído con fuerza.","sw.tryBar":"Pruébalo: mueve el control de inclinación y mira cómo se mueven los puntos neutros dorados al cambiar la parte horizontal azul.","sw.tryHyst":"Pruébalo: mira el punto dorado dar la vuelta al ciclo rosa; compara su anchura con el ciclo azul estrecho.","sw.try":"Pruébalo: mueve el control de inclinación y mira cómo se encoge la flecha horizontal azul y crece la flecha naranja hacia abajo.",
  "ex.bar":"🧲 Imán de barra y sus líneas de campo (laboratorio escolar)","ex.hyst":"🔁 Núcleo de transformador e imán permanente: histéresis","v.m":"momento magnético del imán de barra","v.rn":"puntos neutros (polo N hacia el norte), desde el centro","v.Bax":"campo en su eje a 10 cm del centro","v.tq":"momento máximo en el campo terrestre, m·B_H","v.H":"intensidad magnética H = B₀ ÷ μ₀","v.M":"imanación M = χH","t1b":"Un imán de barra de m = 2 A·m² está con su polo N hacia el norte. En su línea ecuatorial su campo anula el B_H terrestre = {BH} µT en dos puntos neutros, a {rn} cm de su centro.","t2b":"Las líneas de campo salen del polo N, se curvan, entran en el polo S y siguen dentro del imán de S a N: son lazos cerrados y nunca se cruzan. En el eje B = μ₀ 2m ÷ 4πr³, que son 400 µT a 10 cm.","t3.bar":"Pregunta: ¿qué pasa si partes un imán de barra por la mitad? (Obtienes dos imanes más pequeños, cada uno con N y S: no existen polos magnéticos sueltos.)","t4.bar":"En un campo uniforme un imán de barra siente un momento τ = mB sen θ (máximo {tq} N·m en el B_H terrestre) pero ninguna fuerza neta, igual que un dipolo eléctrico.","t3.hyst":"Pregunta: ¿qué ciclo elegirías para el núcleo de un transformador y cuál para un imán de nevera? ¿Por qué?","t4.hyst":"Histéresis: cuando H sube y baja, B va con retraso. Con H = 0 queda algo de B (remanencia, B_r); hace falta un campo inverso, la coercitividad H_c, para quitarlo. El área del ciclo es energía perdida como calor en cada ciclo: el hierro dulce tiene un ciclo estrecho (núcleos de transformador) y el acero duro uno ancho (imanes permanentes).","t5":"Dentro de un material: intensidad magnética H = B₀ ÷ μ₀ = {H} A/m; imanación M = χH = {M} A/m (momento magnético por unidad de volumen); B = μ₀(H + M) = μᵣμ₀H.","q1b":"En la pizarra: un imán de barra de momento 2 A·m² está con su polo N hacia el norte, donde B_H = {BH} µT. ¿A qué distancia de su centro, en su línea ecuatorial, están los puntos neutros? (μ₀ ÷ 4π = 10⁻⁷ T·m/A)","q5":"Un solenoide largo tiene {n} vueltas por metro y lleva {I} A. Su núcleo tiene susceptibilidad χ = {chi}. Halla H, M y B en el núcleo.","q6":"El núcleo de un transformador pierde {E} J por m³ en cada ciclo de histéresis. Su volumen es {V} × 10⁻³ m³ y la red es de {f} Hz. Halla la potencia perdida como calor.","s6":"potencia perdida = (energía por m³ y ciclo) × volumen × ciclos por segundo","c.neutral":"punto neutro","c.north":"norte","c.hard":"acero duro","c.axis":"eje","c.equator":"ecuador","c.soft":"hierro dulce",
  "name":"Magnetismo terrestre y materiales magnéticos",
  "fsub":"B = campo terrestre total (µT) · δ = ángulo de inclinación bajo la horizontal · B_H, B_V = componentes horizontal y vertical · D = declinación respecto al norte geográfico · χ = susceptibilidad magnética, μᵣ = permeabilidad relativa",
  "idea":"La Tierra se comporta como un enorme imán de barra cuyo eje está inclinado respecto a su eje de giro. En cada lugar su campo tiene tres 'elementos magnéticos': la declinación (cuánto se separa la brújula del norte geográfico), la inclinación (cuánto apunta el campo bajo la horizontal) y la componente horizontal. Los materiales responden distinto: los diamagnéticos expulsan un poco el campo, los paramagnéticos lo atraen un poco, los ferromagnéticos lo atraen mucho y un superconductor lo expulsa por completo.",
  "p.B":"campo terrestre total B","p.dip":"ángulo de inclinación δ","p.D":"declinación D (+ este)","p.mat":"material en el campo",
  "ex.compass":"🧭 Brújula de excursión","ex.dip":"📐 Inclinómetro del laboratorio escolar","ex.fridge":"🧲 Imán de nevera","ex.levitate":"🚄 Superconductor que flota",
  "v.BH":"componente horizontal B_H","v.BV":"componente vertical B_V","v.tan":"tan δ = B_V ÷ B_H","v.D":"la brújula apunta","v.E":"al este del norte geográfico","v.W":"al oeste del norte geográfico","v.zero":"al norte geográfico",
  "v.mu":"permeabilidad relativa μᵣ","v.Bin":"campo dentro del material","v.type":"tipo de material",
  "m.sup":"superconductor","m.dia":"diamagnético","m.para":"paramagnético","m.fer":"ferromagnético",
  "t1":"Aquí el campo es {B} µT e inclina {d}° bajo la horizontal: B_H = B cos δ = {BH} µT y B_V = B sin δ = {BV} µT.",
  "t2.sup":"Un superconductor ({chi}) expulsa el campo por completo: B dentro = {Bin}. Un imán encima flota.",
  "t2.dia":"Un diamagnético ({chi}, como el agua o el bismuto) expulsa el campo muy poco: μᵣ = {mu}, así que B dentro es {Bin}. Se repele débilmente.",
  "t2.para":"Un paramagnético ({chi}, como el aluminio) atrae el campo muy poco: μᵣ = {mu}, B dentro es {Bin}. Se atrae débilmente.",
  "t2.fer":"Un ferromagnético ({chi}, como el hierro) concentra mucho las líneas: μᵣ = {mu}, así que B dentro es {Bin}. Se atrae con fuerza y se puede imantar.",
  "t3.compass":"Pregunta: ¿por qué quien lee un mapa debe sumar o restar la declinación para hallar el norte geográfico?",
  "t3.dip":"Pregunta: en el ecuador magnético la inclinación es 0°. ¿Cuánto vale en los polos magnéticos y dónde cuelga vertical la aguja?",
  "t3.fridge":"Pregunta: ¿por qué un imán de nevera se pega a la puerta de acero pero no a una olla de aluminio?",
  "t3.levitate":"Pregunta: ¿por qué hay que mantener el superconductor muy frío para que el imán flote?",
  "t4.compass":"Esta brújula apunta {D}° lejos del norte geográfico. La declinación cambia de un lugar a otro y poco a poco con los años, por eso los mapas indican el valor local.",
  "t4.dip":"Una inclinación de {d}° corresponde a una latitud magnética de unos {lat}°. En la India la inclinación es pequeña en el sur y mayor en el norte.",
  "t4.fridge":"La puerta de acero es ferromagnética, así que el campo del pequeño imán se concentra en ella y el imán queda pegado.",
  "t4.levitate":"Bajo una temperatura crítica el superconductor expulsa el campo (efecto Meissner), y el imán descansa sobre un cojín de líneas de campo.",
  "q1":"En la pizarra: el campo terrestre es {B} µT y el ángulo de inclinación es {d}°. Halla las componentes horizontal y vertical.",
  "q2":"En un lugar la componente horizontal del campo terrestre es {BH} µT y la inclinación es {d}°. Halla el campo total.",
  "q3":"En un lugar B_H = {BH} µT y B_V = {BV} µT. Halla el ángulo de inclinación.",
  "q4":"Un núcleo de hierro tiene susceptibilidad χ = {chi}. Una bobina crea un campo B₀ = {B} mT en el vacío. ¿Cuál es el campo dentro del hierro?",
  "c.geoN":"norte geográfico","c.dipc":"aguja de inclinación"
 },
 hi:{
   "sw.ut":"µT (माइक्रोटेस्ला: चुंबकीय शक्ति की इकाई)","sw.ex.compass":"एक पैदल यात्री का कंपास पृथ्वी के चुंबकीय क्षेत्र के साथ सीधा होता है। यहाँ क्षेत्र {B} {ut} है, क्षैतिज से {d}° नीचे झुका।","sw.ex.dip":"प्रयोगशाला में एक नति सुई (ऊपर-नीचे झुक सकने वाला चुंबक) क्षैतिज से {d}° नीचे ठहरती है। यहाँ पृथ्वी का क्षेत्र {B} {ut} है।","sw.ex.fridge":"फ़्रिज का चुंबक स्टील के दरवाज़े से चिपकता है। उसके आसपास पृथ्वी का अपना क्षेत्र {B} {ut} है, क्षैतिज से {d}° नीचे झुका।","sw.ex.levitate":"एक छोटा चुंबक बहुत ठंडे अतिचालक के ऊपर तैरता है। पास में पृथ्वी का क्षेत्र {B} {ut} है, क्षैतिज से {d}° नीचे झुका।","sw.ex.bar":"एक छड़ चुंबक प्रयोगशाला की मेज़ पर पड़ा है, उसका N ध्रुव उत्तर की ओर। यहाँ पृथ्वी का क्षेत्र {B} {ut} है, क्षैतिज से {d}° नीचे झुका।","sw.ex.hyst":"ट्रांसफ़ॉर्मर का लोहा और चुंबक का स्टील बार-बार चुंबकित होते हैं। यहाँ पृथ्वी का क्षेत्र {B} {ut} है, क्षैतिज से {d}° नीचे झुका।","sw.idea":"पृथ्वी एक विशाल <b>छड़ चुंबक</b> की तरह काम करती है। इसका क्षेत्र उत्तर की ओर है पर ज़मीन में भी झुकता है; वह झुकाव <b>नति</b> है।","sw.dip0":"0° नति का अर्थ है कि क्षेत्र सपाट है (चुंबकीय विषुवत रेखा): सपाट भाग पूरे {B} µT है और नीचे वाला भाग 0।","sw.dip90":"90° नति का अर्थ है कि क्षेत्र सीधा नीचे है (एक चुंबकीय ध्रुव): सपाट भाग 0 है, इसलिए कंपास कोई दिशा नहीं चुन पाता।","sw.split":"इसे बाँटो: सपाट भाग = {B} × cos {d}° ({c3}) {eH} <b>{BH} µT</b>; नीचे वाला भाग = {B} × sin {d}° ({s3}) {eV} {BV} µT। (cos, sin: झुके तीर के सपाट और खड़े हिस्सों के लिए कैलकुलेटर बटन।)","sw.noNeutral":"सपाट भाग न होने से चुंबक का क्षेत्र किसी से नहीं कटता: यहाँ कोई असली उदासीन बिंदु नहीं है।","sw.neutral":"इसके केंद्र से {cm} cm पर (सुनहरा ✕) चुंबक का क्षेत्र पृथ्वी के {BH} µT के बराबर है पर उलटी दिशा में, इसलिए वे कट जाते हैं: एक <b>उदासीन बिंदु</b>, जहाँ कंपास नहीं घूमता।","sw.hyst":"लोहे को चुंबकित करो, फिर बंद करो: कुछ चुंबकत्व बचा रहता है। कठोर स्टील बहुत रखता है (चौड़ा लूप): अच्छे स्थायी चुंबक। नरम लोहा कम रखता है (पतला लूप) और कम ऊष्मा बर्बाद करता है: अच्छे ट्रांसफ़ॉर्मर।","sw.trueN":"यहाँ कंपास ठीक भौगोलिक उत्तर (नक्शे का उत्तरी ध्रुव) की ओर है।","sw.east":"कंपास भौगोलिक उत्तर (नक्शे का उत्तरी ध्रुव) से {D}° पूर्व की ओर है: चुंबकीय ध्रुव नक्शे के ध्रुवों पर नहीं हैं।","sw.west":"कंपास भौगोलिक उत्तर (नक्शे का उत्तरी ध्रुव) से {D}° पश्चिम की ओर है: चुंबकीय ध्रुव नक्शे के ध्रुवों पर नहीं हैं।","sw.k0":"<b>अतिचालक</b> क्षेत्र को पूरी तरह बाहर धकेल देता है (अंदर 0 µT), इसलिए उसके ऊपर चुंबक क्षेत्र की गद्दी पर तैरता है।","sw.k1":"यह पदार्थ (पानी की तरह) क्षेत्र को ज़रा-सा बाहर धकेलता है, इसलिए यह हल्का-सा दूर धकेला जाता है।","sw.k2":"यह पदार्थ (एल्युमिनियम की तरह) क्षेत्र को ज़रा-सा अंदर खींचता है, इसलिए यह हल्का-सा खिंचता है।","sw.k3":"<b>लोहे</b> जैसा (लौहचुंबकीय) पदार्थ क्षेत्र रेखाओं को लगभग 1,000 गुना ज़्यादा इकट्ठा करता है: अंदर {Bin} (mT, मिलीटेस्ला: हर एक 1,000 µT), इसलिए यह ज़ोर से खिंचता है।","sw.tryBar":"करके देखो: नति स्लाइडर खिसकाओ और देखो नीला सपाट भाग बदलने पर सुनहरे उदासीन बिंदु खिसकते हैं।","sw.tryHyst":"करके देखो: सुनहरे बिंदु को गुलाबी लूप पर घूमते देखो; उसकी चौड़ाई की तुलना पतले नीले लूप से करो।","sw.try":"करके देखो: नति स्लाइडर खिसकाओ और देखो नीला सपाट तीर छोटा होता है और नारंगी नीचे वाला तीर बड़ा होता है।",
  "ex.bar":"🧲 छड़ चुंबक और उसकी क्षेत्र रेखाएँ (विद्यालय प्रयोगशाला)","ex.hyst":"🔁 ट्रांसफ़ॉर्मर क्रोड और स्थायी चुंबक: शैथिल्य","v.m":"छड़ चुंबक का चुंबकीय आघूर्ण","v.rn":"उदासीन बिंदु (उत्तरी ध्रुव उत्तर की ओर), केंद्र से","v.Bax":"अक्ष पर केंद्र से 10 cm पर क्षेत्र","v.tq":"पृथ्वी के क्षेत्र में अधिकतम बल आघूर्ण, m·B_H","v.H":"चुंबकीय तीव्रता H = B₀ ÷ μ₀","v.M":"चुंबकन M = χH","t1b":"m = 2 A·m² का छड़ चुंबक उत्तरी ध्रुव उत्तर की ओर करके रखा है। उसकी निरक्षीय रेखा पर उसका क्षेत्र पृथ्वी के B_H = {BH} µT को दो उदासीन बिंदुओं पर निरस्त कर देता है, जो केंद्र से {rn} cm दूर हैं।","t2b":"क्षेत्र रेखाएँ उत्तरी ध्रुव से निकलती हैं, मुड़कर दक्षिणी ध्रुव में प्रवेश करती हैं और चुंबक के अंदर दक्षिण से उत्तर की ओर चलती रहती हैं: ये बंद वक्र हैं और कभी नहीं काटतीं। अक्ष पर B = μ₀ 2m ÷ 4πr³, जो 10 cm पर 400 µT है।","t3.bar":"पूछिए: छड़ चुंबक को बीच से काट दें तो क्या होगा? (दो छोटे चुंबक बनते हैं, हर एक में उत्तर और दक्षिण ध्रुव: अकेला चुंबकीय ध्रुव नहीं होता।)","t4.bar":"एकसमान क्षेत्र में छड़ चुंबक पर बल आघूर्ण τ = mB sin θ लगता है (पृथ्वी के B_H में अधिकतम {tq} N·m), पर नेट बल नहीं, ठीक विद्युत द्विध्रुव की तरह।","t3.hyst":"पूछिए: ट्रांसफ़ॉर्मर क्रोड के लिए आप कौन-सा लूप चुनेंगे और फ्रिज चुंबक के लिए कौन-सा? क्यों?","t4.hyst":"शैथिल्य: H के घटने-बढ़ने पर B पीछे-पीछे चलता है। H = 0 पर कुछ B बचा रहता है (धारणशीलता, B_r); उसे हटाने के लिए उल्टा क्षेत्र, निग्राहिता H_c, चाहिए। लूप का क्षेत्रफल हर चक्र में ऊष्मा बनकर खोई ऊर्जा है: नर्म लोहे का लूप पतला (ट्रांसफ़ॉर्मर क्रोड), कठोर इस्पात का चौड़ा (स्थायी चुंबक)।","t5":"पदार्थ के अंदर: चुंबकीय तीव्रता H = B₀ ÷ μ₀ = {H} A/m; चुंबकन M = χH = {M} A/m (प्रति एकांक आयतन चुंबकीय आघूर्ण); B = μ₀(H + M) = μᵣμ₀H।","q1b":"बोर्ड पर: 2 A·m² आघूर्ण का छड़ चुंबक उत्तरी ध्रुव उत्तर की ओर करके रखा है, जहाँ B_H = {BH} µT। उसकी निरक्षीय रेखा पर उदासीन बिंदु केंद्र से कितनी दूर हैं? (μ₀ ÷ 4π = 10⁻⁷ T·m/A)","q5":"एक लंबी परिनालिका में प्रति मीटर {n} फेरे हैं और {I} A धारा है। उसके क्रोड की प्रवृत्ति χ = {chi} है। क्रोड में H, M और B ज्ञात करें।","q6":"एक ट्रांसफ़ॉर्मर क्रोड शैथिल्य लूप के हर चक्र में प्रति m³ {E} J खोता है। उसका आयतन {V} × 10⁻³ m³ है और आपूर्ति {f} Hz की है। ऊष्मा के रूप में खोई शक्ति ज्ञात करें।","s6":"खोई शक्ति = (प्रति m³ प्रति चक्र ऊर्जा) × आयतन × प्रति सेकंड चक्र","c.neutral":"उदासीन बिंदु","c.north":"उत्तर","c.hard":"कठोर इस्पात","c.axis":"अक्ष","c.equator":"निरक्ष","c.soft":"नर्म लोहा",
  "name":"पृथ्वी का चुंबकत्व और चुंबकीय पदार्थ",
  "fsub":"B = पृथ्वी का कुल क्षेत्र (µT) · δ = क्षैतिज के नीचे नति कोण · B_H, B_V = क्षैतिज और ऊर्ध्वाधर घटक · D = भौगोलिक उत्तर से दिक्पात · χ = चुंबकीय प्रवृत्ति, μᵣ = आपेक्षिक चुंबकशीलता",
  "idea":"पृथ्वी एक विशाल छड़ चुंबक जैसा व्यवहार करती है जिसकी अक्ष घूर्णन अक्ष से झुकी है। हर स्थान पर इसके क्षेत्र के तीन 'चुंबकीय अवयव' होते हैं: दिक्पात (कंपास भौगोलिक उत्तर से कितना हटा है), नति (क्षेत्र क्षैतिज से कितना नीचे झुका है) और क्षैतिज घटक। पदार्थ क्षेत्र पर अलग-अलग प्रतिक्रिया देते हैं: प्रतिचुंबकीय उसे थोड़ा बाहर धकेलते हैं, अनुचुंबकीय थोड़ा खींचते हैं, लौहचुंबकीय बहुत अधिक खींचते हैं, और अतिचालक उसे पूरी तरह बाहर कर देता है।",
  "p.B":"पृथ्वी का कुल क्षेत्र B","p.dip":"नति कोण δ","p.D":"दिक्पात D (+ पूर्व)","p.mat":"क्षेत्र में पदार्थ",
  "ex.compass":"🧭 पर्वतारोही का कंपास","ex.dip":"📐 विद्यालय प्रयोगशाला का नति वृत्त","ex.fridge":"🧲 फ्रिज का चुंबक","ex.levitate":"🚄 तैरता हुआ अतिचालक",
  "v.BH":"क्षैतिज घटक B_H","v.BV":"ऊर्ध्वाधर घटक B_V","v.tan":"tan δ = B_V ÷ B_H","v.D":"कंपास की दिशा","v.E":"भौगोलिक उत्तर से पूर्व","v.W":"भौगोलिक उत्तर से पश्चिम","v.zero":"भौगोलिक उत्तर की ओर",
  "v.mu":"आपेक्षिक चुंबकशीलता μᵣ","v.Bin":"पदार्थ के भीतर क्षेत्र","v.type":"पदार्थ का प्रकार",
  "m.sup":"अतिचालक","m.dia":"प्रतिचुंबकीय","m.para":"अनुचुंबकीय","m.fer":"लौहचुंबकीय",
  "t1":"यहाँ क्षेत्र {B} µT है और क्षैतिज से {d}° नीचे झुका है: B_H = B cos δ = {BH} µT और B_V = B sin δ = {BV} µT।",
  "t2.sup":"अतिचालक ({chi}) क्षेत्र को पूरी तरह बाहर कर देता है: भीतर B = {Bin}। उसके ऊपर रखा चुंबक तैरता है।",
  "t2.dia":"प्रतिचुंबकीय पदार्थ ({chi}, जैसे जल या बिस्मथ) क्षेत्र को बहुत थोड़ा बाहर धकेलता है: μᵣ = {mu}, भीतर B = {Bin}। यह हल्का प्रतिकर्षित होता है।",
  "t2.para":"अनुचुंबकीय पदार्थ ({chi}, जैसे ऐलुमिनियम) क्षेत्र को बहुत थोड़ा खींचता है: μᵣ = {mu}, भीतर B = {Bin}। यह हल्का आकर्षित होता है।",
  "t2.fer":"लौहचुंबकीय पदार्थ ({chi}, जैसे लोहा) क्षेत्र रेखाओं को बहुत अधिक समेटता है: μᵣ = {mu}, इसलिए भीतर B = {Bin}। यह प्रबलता से आकर्षित होता है और चुंबकित हो सकता है।",
  "t3.compass":"पूछिए: नक्शा पढ़ने वाले को भौगोलिक उत्तर पाने के लिए दिक्पात जोड़ना या घटाना क्यों पड़ता है?",
  "t3.dip":"पूछिए: चुंबकीय विषुवत पर नति 0° होती है। चुंबकीय ध्रुवों पर कितनी होती है, और नति सुई कहाँ ऊर्ध्वाधर लटकती है?",
  "t3.fridge":"पूछिए: फ्रिज का चुंबक स्टील के दरवाज़े पर चिपकता है पर ऐलुमिनियम के बर्तन पर क्यों नहीं?",
  "t3.levitate":"पूछिए: चुंबक को तैराने के लिए अतिचालक को बहुत ठंडा क्यों रखना पड़ता है?",
  "t4.compass":"यह कंपास भौगोलिक उत्तर से {D}° हटकर संकेत करता है। दिक्पात स्थान के साथ और वर्षों में धीरे-धीरे बदलता है, इसलिए नक्शों पर स्थानीय मान छपा होता है।",
  "t4.dip":"{d}° की नति लगभग {lat}° चुंबकीय अक्षांश के बराबर है। भारत में दक्षिण में नति कम और उत्तर में अधिक होती है।",
  "t4.fridge":"स्टील का दरवाज़ा लौहचुंबकीय है, इसलिए छोटे चुंबक का क्षेत्र उसमें केंद्रित हो जाता है और चुंबक चिपका रहता है।",
  "t4.levitate":"क्रांतिक ताप से नीचे अतिचालक क्षेत्र को बाहर निकाल देता है (माइस्नर प्रभाव), इसलिए चुंबक क्षेत्र रेखाओं के गद्दे पर टिका रहता है।",
  "q1":"बोर्ड पर: पृथ्वी का क्षेत्र {B} µT और नति कोण {d}° है। क्षैतिज और ऊर्ध्वाधर घटक ज्ञात कीजिए।",
  "q2":"किसी स्थान पर पृथ्वी के क्षेत्र का क्षैतिज घटक {BH} µT और नति कोण {d}° है। कुल क्षेत्र ज्ञात कीजिए।",
  "q3":"किसी स्थान पर B_H = {BH} µT और B_V = {BV} µT है। नति कोण ज्ञात कीजिए।",
  "q4":"लोहे के क्रोड की चुंबकीय प्रवृत्ति χ = {chi} है। एक कुंडली रिक्त स्थान में B₀ = {B} mT क्षेत्र बनाती है। लोहे के भीतर क्षेत्र कितना है?",
  "c.geoN":"भौगोलिक उत्तर","c.dipc":"नति सुई"
 },
 te:{
   "sw.ut":"µT (మైక్రోటెస్లాలు: అయస్కాంత బలం ప్రమాణాలు)","sw.ex.compass":"ఒక పాదయాత్రికుడి దిక్సూచి భూమి అయస్కాంత క్షేత్రంతో వరుసలోకి వస్తుంది. ఇక్కడ క్షేత్రం {B} {ut}, క్షితిజానికి {d}° కిందికి వంగి ఉంది.","sw.ex.dip":"ప్రయోగశాలలో ఒక అవనతి సూది (పైకీ కిందికీ వంగగల అయస్కాంతం) క్షితిజానికి {d}° కింద నిలుస్తుంది. ఇక్కడ భూమి క్షేత్రం {B} {ut}.","sw.ex.fridge":"ఫ్రిజ్ అయస్కాంతం ఉక్కు తలుపుకు అతుక్కుంటుంది. దాని చుట్టూ భూమి సొంత క్షేత్రం {B} {ut}, క్షితిజానికి {d}° కిందికి వంగి ఉంది.","sw.ex.levitate":"ఒక చిన్న అయస్కాంతం చాలా చల్లని అతివాహకం పైన తేలుతుంది. దగ్గర్లో భూమి క్షేత్రం {B} {ut}, క్షితిజానికి {d}° కిందికి వంగి ఉంది.","sw.ex.bar":"ఒక దండాయస్కాంతం ప్రయోగశాల బల్లపై ఉంది, దాని N ధ్రువం ఉత్తరం వైపు. ఇక్కడ భూమి క్షేత్రం {B} {ut}, క్షితిజానికి {d}° కిందికి వంగి ఉంది.","sw.ex.hyst":"ట్రాన్స్‌ఫార్మర్ ఇనుము, అయస్కాంత ఉక్కు మళ్లీ మళ్లీ అయస్కాంతీకరణం చెందుతాయి. ఇక్కడ భూమి క్షేత్రం {B} {ut}, క్షితిజానికి {d}° కిందికి వంగి ఉంది.","sw.idea":"భూమి ఒక పెద్ద <b>దండాయస్కాంతం</b> లా పనిచేస్తుంది. దాని క్షేత్రం ఉత్తరం వైపు చూపుతుంది, కానీ నేలలోకి కూడా వంగుతుంది; ఆ వంపే <b>అవనతి</b>.","sw.dip0":"0° అవనతి అంటే క్షేత్రం సమతలంగా ఉంది (అయస్కాంత భూమధ్యరేఖ): సమతల భాగం పూర్తి {B} µT, కిందికి భాగం 0.","sw.dip90":"90° అవనతి అంటే క్షేత్రం నేరుగా కిందికి చూపుతుంది (ఒక అయస్కాంత ధ్రువం): సమతల భాగం 0, కాబట్టి దిక్సూచి ఏ దిశనూ ఎంచుకోలేదు.","sw.split":"విడదీయి: సమతల భాగం = {B} × cos {d}° ({c3}) {eH} <b>{BH} µT</b>; కిందికి భాగం = {B} × sin {d}° ({s3}) {eV} {BV} µT. (cos, sin: వంగిన బాణం సమతల, నిలువు వాటాల కోసం కాలిక్యులేటర్ బటన్‌లు.)","sw.noNeutral":"సమతల భాగం లేకపోతే అయస్కాంత క్షేత్రాన్ని ఏదీ రద్దు చేయదు: ఇక్కడ నిజమైన తటస్థ బిందువు లేదు.","sw.neutral":"దాని కేంద్రం నుంచి {cm} cm వద్ద (బంగారు ✕) అయస్కాంత క్షేత్రం భూమి {BH} µT కి సమానం, కానీ వ్యతిరేక దిశలో, కాబట్టి అవి రద్దవుతాయి: ఒక <b>తటస్థ బిందువు</b>, అక్కడ దిక్సూచి తిరగదు.","sw.hyst":"ఇనుమును అయస్కాంతీకరించి, తర్వాత ఆపేయి: కొంత అయస్కాంతత్వం మిగులుతుంది. గట్టి ఉక్కు చాలా ఉంచుకుంటుంది (వెడల్పు లూప్): మంచి శాశ్వత అయస్కాంతాలు. మెత్తని ఇనుము కొంచెమే ఉంచుకుంటుంది (సన్నని లూప్), తక్కువ ఉష్ణం వృథా చేస్తుంది: మంచి ట్రాన్స్‌ఫార్మర్‌లు.","sw.trueN":"ఇక్కడ దిక్సూచి సరిగ్గా భౌగోళిక ఉత్తరం (పటంలో ఉత్తర ధ్రువం) వైపు చూపుతుంది.","sw.east":"దిక్సూచి భౌగోళిక ఉత్తరం (పటంలో ఉత్తర ధ్రువం) నుంచి {D}° తూర్పుగా చూపుతుంది: అయస్కాంత ధ్రువాలు పట ధ్రువాల వద్ద లేవు.","sw.west":"దిక్సూచి భౌగోళిక ఉత్తరం (పటంలో ఉత్తర ధ్రువం) నుంచి {D}° పడమరగా చూపుతుంది: అయస్కాంత ధ్రువాలు పట ధ్రువాల వద్ద లేవు.","sw.k0":"<b>అతివాహకం</b> క్షేత్రాన్ని పూర్తిగా బయటికి తోస్తుంది (లోపల 0 µT), కాబట్టి దాని పైన అయస్కాంతం క్షేత్రపు దిండుపై తేలుతుంది.","sw.k1":"ఈ పదార్థం (నీటిలా) క్షేత్రాన్ని కొంచెం బయటికి తోస్తుంది, కాబట్టి అది బలహీనంగా దూరంగా నెట్టబడుతుంది.","sw.k2":"ఈ పదార్థం (అల్యూమినియంలా) క్షేత్రాన్ని కొంచెం లోపలికి లాగుతుంది, కాబట్టి అది బలహీనంగా ఆకర్షించబడుతుంది.","sw.k3":"<b>ఇనుము</b> లాంటి (ఫెర్రో అయస్కాంత) పదార్థం క్షేత్ర రేఖలను సుమారు 1,000 రెట్లు ఎక్కువగా సేకరిస్తుంది: లోపల {Bin} (mT, మిల్లీటెస్లాలు: ఒక్కొక్కటి 1,000 µT), కాబట్టి అది బలంగా ఆకర్షించబడుతుంది.","sw.tryBar":"ప్రయత్నించు: అవనతి స్లైడర్‌ను కదిలించి, నీలి సమతల భాగం మారుతుంటే బంగారు తటస్థ బిందువులు కదలడం చూడు.","sw.tryHyst":"ప్రయత్నించు: బంగారు చుక్క గులాబీ లూప్ చుట్టూ తిరగడం చూడు; దాని వెడల్పును సన్నని నీలి లూప్‌తో పోల్చు.","sw.try":"ప్రయత్నించు: అవనతి స్లైడర్‌ను కదిలించి, నీలి సమతల బాణం చిన్నదవడం, నారింజ కిందికి బాణం పెద్దదవడం చూడు.",
  "ex.bar":"🧲 దండ అయస్కాంతం, దాని క్షేత్ర రేఖలు (పాఠశాల ప్రయోగశాల)","ex.hyst":"🔁 ట్రాన్స్‌ఫార్మర్ కోర్, శాశ్వత అయస్కాంతం: హిస్టరిసిస్","v.m":"దండ అయస్కాంత భ్రామకం","v.rn":"తటస్థ బిందువులు (ఉత్తర ధ్రువం ఉత్తరం వైపు), కేంద్రం నుండి","v.Bax":"అక్షంపై కేంద్రం నుండి 10 cm వద్ద క్షేత్రం","v.tq":"భూ క్షేత్రంలో గరిష్ఠ టార్క్, m·B_H","v.H":"అయస్కాంత తీవ్రత H = B₀ ÷ μ₀","v.M":"అయస్కాంతీకరణం M = χH","t1b":"m = 2 A·m² దండ అయస్కాంతం ఉత్తర ధ్రువం ఉత్తరం వైపు ఉండేలా ఉంది. దాని మధ్యలంబ రేఖపై దాని క్షేత్రం భూమి B_H = {BH} µT ని రెండు తటస్థ బిందువుల వద్ద రద్దు చేస్తుంది, అవి కేంద్రం నుండి {rn} cm దూరం.","t2b":"క్షేత్ర రేఖలు ఉత్తర ధ్రువం నుండి బయలుదేరి, వంగి దక్షిణ ధ్రువంలోకి ప్రవేశించి, అయస్కాంతం లోపల దక్షిణం నుండి ఉత్తరానికి కొనసాగుతాయి: అవి సంవృత వక్రాలు, ఎప్పుడూ ఖండించుకోవు. అక్షంపై B = μ₀ 2m ÷ 4πr³, 10 cm వద్ద 400 µT.","t3.bar":"అడగండి: దండ అయస్కాంతాన్ని మధ్యలో కోస్తే ఏమవుతుంది? (రెండు చిన్న అయస్కాంతాలు వస్తాయి, ఒక్కొక్కదానికి ఉత్తర, దక్షిణ ధ్రువాలు: ఒంటరి అయస్కాంత ధ్రువం ఉండదు.)","t4.bar":"ఏకరీతి క్షేత్రంలో దండ అయస్కాంతంపై టార్క్ τ = mB sin θ (భూమి B_H లో గరిష్ఠం {tq} N·m) పనిచేస్తుంది కానీ నికర బలం ఉండదు, విద్యుత్ ద్విధ్రువం లాగే.","t3.hyst":"అడగండి: ట్రాన్స్‌ఫార్మర్ కోర్‌కు ఏ లూప్ ఎంచుకుంటారు, ఫ్రిజ్ అయస్కాంతానికి ఏది? ఎందుకు?","t4.hyst":"హిస్టరిసిస్: H పెరుగుతూ తగ్గుతూ ఉంటే B వెనకబడుతుంది. H = 0 వద్ద కొంత B మిగులుతుంది (ధారణశీలత, B_r); దానిని తొలగించడానికి వ్యతిరేక క్షేత్రం, నిగ్రాహకత H_c, కావాలి. లూప్ వైశాల్యం ప్రతి చక్రంలో వేడిగా పోయే శక్తి: మెత్తని ఇనుముకు సన్నని లూప్ (ట్రాన్స్‌ఫార్మర్ కోర్లు), గట్టి ఉక్కుకు వెడల్పాటి లూప్ (శాశ్వత అయస్కాంతాలు).","t5":"పదార్థం లోపల: అయస్కాంత తీవ్రత H = B₀ ÷ μ₀ = {H} A/m; అయస్కాంతీకరణం M = χH = {M} A/m (ప్రమాణ ఘనపరిమాణానికి అయస్కాంత భ్రామకం); B = μ₀(H + M) = μᵣμ₀H.","q1b":"బోర్డుపై: 2 A·m² భ్రామకం గల దండ అయస్కాంతం ఉత్తర ధ్రువం ఉత్తరం వైపు ఉంది, అక్కడ B_H = {BH} µT. దాని మధ్యలంబ రేఖపై తటస్థ బిందువులు కేంద్రం నుండి ఎంత దూరంలో ఉన్నాయి? (μ₀ ÷ 4π = 10⁻⁷ T·m/A)","q5":"ఒక పొడవైన సోలినాయిడ్‌కు మీటరుకు {n} చుట్లు, ప్రవాహం {I} A. దాని కోర్ ససెప్టిబిలిటీ χ = {chi}. కోర్‌లో H, M, B కనుగొనండి.","q6":"ఒక ట్రాన్స్‌ఫార్మర్ కోర్ హిస్టరిసిస్ లూప్ ప్రతి చక్రంలో ప్రతి m³ కు {E} J కోల్పోతుంది. దాని ఘనపరిమాణం {V} × 10⁻³ m³, సరఫరా {f} Hz. వేడిగా పోయే సామర్థ్యం కనుగొనండి.","s6":"పోయే సామర్థ్యం = (ప్రతి m³ కు ప్రతి చక్రంలో శక్తి) × ఘనపరిమాణం × సెకనుకు చక్రాలు","c.neutral":"తటస్థ బిందువు","c.north":"ఉత్తరం","c.hard":"గట్టి ఉక్కు","c.axis":"అక్షం","c.equator":"మధ్యలంబ రేఖ","c.soft":"మెత్తని ఇనుము",
  "name":"భూ అయస్కాంతత్వం & అయస్కాంత పదార్థాలు",
  "fsub":"B = భూమి మొత్తం క్షేత్రం (µT) · δ = క్షితిజ సమాంతరం కింద అవనతి కోణం · B_H, B_V = క్షితిజ, లంబ అంశాలు · D = భౌగోళిక ఉత్తరం నుండి దిక్పాతం · χ = అయస్కాంత ప్రవృత్తి, μᵣ = సాపేక్ష పారగమ్యత",
  "idea":"భూమి ఒక పెద్ద దండాయస్కాంతంలా ప్రవర్తిస్తుంది, దాని అక్షం భ్రమణ అక్షం నుండి వాలి ఉంటుంది. ప్రతి చోటా దాని క్షేత్రానికి మూడు 'అయస్కాంత మూలకాలు' ఉంటాయి: దిక్పాతం (దిక్సూచి భౌగోళిక ఉత్తరం నుండి ఎంత తప్పుతుంది), అవనతి (క్షేత్రం క్షితిజం కింద ఎంత వాలుతుంది), క్షితిజ అంశం. పదార్థాలు వేర్వేరుగా స్పందిస్తాయి: డయా అయస్కాంత పదార్థాలు క్షేత్రాన్ని కొంచెం బయటకు నెడతాయి, పారా అయస్కాంత పదార్థాలు కొంచెం లాగుతాయి, ఫెర్రో అయస్కాంత పదార్థాలు బలంగా లాగుతాయి, అతివాహకం పూర్తిగా బయటకు నెడుతుంది.",
  "p.B":"భూమి మొత్తం క్షేత్రం B","p.dip":"అవనతి కోణం δ","p.D":"దిక్పాతం D (+ తూర్పు)","p.mat":"క్షేత్రంలో పదార్థం",
  "ex.compass":"🧭 పర్వతారోహకుని దిక్సూచి","ex.dip":"📐 పాఠశాల ప్రయోగశాల అవనతి వృత్తం","ex.fridge":"🧲 ఫ్రిజ్ అయస్కాంతం","ex.levitate":"🚄 తేలే అతివాహకం",
  "v.BH":"క్షితిజ అంశం B_H","v.BV":"లంబ అంశం B_V","v.tan":"tan δ = B_V ÷ B_H","v.D":"దిక్సూచి చూపేది","v.E":"భౌగోళిక ఉత్తరానికి తూర్పుగా","v.W":"భౌగోళిక ఉత్తరానికి పశ్చిమంగా","v.zero":"భౌగోళిక ఉత్తరం వైపు",
  "v.mu":"సాపేక్ష పారగమ్యత μᵣ","v.Bin":"పదార్థం లోపల క్షేత్రం","v.type":"పదార్థ రకం",
  "m.sup":"అతివాహకం","m.dia":"డయా అయస్కాంత","m.para":"పారా అయస్కాంత","m.fer":"ఫెర్రో అయస్కాంత",
  "t1":"ఇక్కడ క్షేత్రం {B} µT, క్షితిజం కింద {d}° వాలి ఉంది: B_H = B cos δ = {BH} µT, B_V = B sin δ = {BV} µT.",
  "t2.sup":"అతివాహకం ({chi}) క్షేత్రాన్ని పూర్తిగా బయటకు నెడుతుంది: లోపల B = {Bin}. దానిపై అయస్కాంతం తేలుతుంది.",
  "t2.dia":"డయా అయస్కాంత పదార్థం ({chi}, నీరు లేదా బిస్మత్ లాంటిది) క్షేత్రాన్ని చాలా కొంచెం బయటకు నెడుతుంది: μᵣ = {mu}, లోపల B = {Bin}. ఇది బలహీనంగా వికర్షించబడుతుంది.",
  "t2.para":"పారా అయస్కాంత పదార్థం ({chi}, అల్యూమినియం లాంటిది) క్షేత్రాన్ని చాలా కొంచెం లాగుతుంది: μᵣ = {mu}, లోపల B = {Bin}. ఇది బలహీనంగా ఆకర్షించబడుతుంది.",
  "t2.fer":"ఫెర్రో అయస్కాంత పదార్థం ({chi}, ఇనుము లాంటిది) క్షేత్ర రేఖలను బలంగా కూడగడుతుంది: μᵣ = {mu}, కాబట్టి లోపల B = {Bin}. ఇది బలంగా ఆకర్షించబడుతుంది, అయస్కాంతీకరించవచ్చు.",
  "t3.compass":"అడగండి: భౌగోళిక ఉత్తరం కనుగొనడానికి పటం చదివేవారు దిక్పాతాన్ని ఎందుకు కలపాలి లేదా తీసివేయాలి?",
  "t3.dip":"అడగండి: అయస్కాంత భూమధ్యరేఖ వద్ద అవనతి 0°. అయస్కాంత ధ్రువాల వద్ద ఎంత, అవనతి సూది ఎక్కడ నిలువుగా వేలాడుతుంది?",
  "t3.fridge":"అడగండి: ఫ్రిజ్ అయస్కాంతం ఉక్కు తలుపుకు అంటుకుంటుంది కానీ అల్యూమినియం గిన్నెకు ఎందుకు అంటుకోదు?",
  "t3.levitate":"అడగండి: అయస్కాంతం తేలాలంటే అతివాహకాన్ని చాలా చల్లగా ఎందుకు ఉంచాలి?",
  "t4.compass":"ఈ దిక్సూచి భౌగోళిక ఉత్తరం నుండి {D}° తప్పి చూపుతుంది. దిక్పాతం చోటును బట్టి, సంవత్సరాలతో నెమ్మదిగా మారుతుంది, అందుకే పటాలపై స్థానిక విలువ ముద్రిస్తారు.",
  "t4.dip":"{d}° అవనతి సుమారు {lat}° అయస్కాంత అక్షాంశానికి సమానం. భారతదేశంలో దక్షిణాన అవనతి తక్కువ, ఉత్తరాన ఎక్కువ.",
  "t4.fridge":"ఉక్కు తలుపు ఫెర్రో అయస్కాంత పదార్థం, కాబట్టి చిన్న అయస్కాంతం క్షేత్రం దానిలో కేంద్రీకృతమై అయస్కాంతం అంటుకుని ఉంటుంది.",
  "t4.levitate":"సందిగ్ధ ఉష్ణోగ్రత కంటే తక్కువలో అతివాహకం క్షేత్రాన్ని బయటకు నెడుతుంది (మైస్నర్ ఫలితం), కాబట్టి అయస్కాంతం క్షేత్ర రేఖల పరుపుపై నిలుస్తుంది.",
  "q1":"బోర్డుపై: భూమి క్షేత్రం {B} µT, అవనతి కోణం {d}°. క్షితిజ, లంబ అంశాలు కనుగొనండి.",
  "q2":"ఒక చోట భూమి క్షేత్ర క్షితిజ అంశం {BH} µT, అవనతి కోణం {d}°. మొత్తం క్షేత్రం కనుగొనండి.",
  "q3":"ఒక చోట B_H = {BH} µT, B_V = {BV} µT. అవనతి కోణం కనుగొనండి.",
  "q4":"ఒక ఇనుప కోర్ అయస్కాంత ప్రవృత్తి χ = {chi}. ఒక తీగచుట్ట శూన్యంలో B₀ = {B} mT క్షేత్రాన్ని ఇస్తుంది. ఇనుము లోపల క్షేత్రం ఎంత?",
  "c.geoN":"భౌగోళిక ఉత్తరం","c.dipc":"అవనతి సూది"
 },
 ta:{
   "sw.ut":"µT (மைக்ரோடெஸ்லா: காந்த வலிமையின் அலகு)","sw.ex.compass":"ஒரு மலையேறியின் திசைகாட்டி புவியின் காந்தப் புலத்துடன் ஒழுங்காகிறது. இங்கு புலம் {B} {ut}, கிடைமட்டத்துக்கு {d}° கீழே சாய்ந்துள்ளது.","sw.ex.dip":"ஆய்வகத்தில் ஒரு சரிவு ஊசி (மேலும் கீழும் சாயக்கூடிய காந்தம்) கிடைமட்டத்துக்கு {d}° கீழே நிலைக்கிறது. இங்கு புவியின் புலம் {B} {ut}.","sw.ex.fridge":"குளிர்சாதனக் காந்தம் எஃகுக் கதவில் ஒட்டுகிறது. அதைச் சுற்றி புவியின் சொந்தப் புலம் {B} {ut}, கிடைமட்டத்துக்கு {d}° கீழே சாய்ந்துள்ளது.","sw.ex.levitate":"ஒரு சிறு காந்தம் மிகக் குளிர்ந்த மீக்கடத்தியின் மேல் மிதக்கிறது. அருகில் புவியின் புலம் {B} {ut}, கிடைமட்டத்துக்கு {d}° கீழே சாய்ந்துள்ளது.","sw.ex.bar":"ஒரு சட்டக் காந்தம் ஆய்வக மேசையில் அதன் N துருவம் வடக்கு நோக்கி இருக்கக் கிடக்கிறது. இங்கு புவியின் புலம் {B} {ut}, கிடைமட்டத்துக்கு {d}° கீழே சாய்ந்துள்ளது.","sw.ex.hyst":"மின்மாற்றி இரும்பும் காந்த எஃகும் மீண்டும் மீண்டும் காந்தமாக்கப்படுகின்றன. இங்கு புவியின் புலம் {B} {ut}, கிடைமட்டத்துக்கு {d}° கீழே சாய்ந்துள்ளது.","sw.idea":"புவி ஒரு பெரிய <b>சட்டக் காந்தம்</b> போலச் செயல்படுகிறது. அதன் புலம் வடக்கு நோக்கி இருக்கிறது, ஆனால் தரைக்குள்ளும் சாய்கிறது; அந்தச் சாய்வே <b>சரிவு</b>.","sw.dip0":"0° சரிவு என்றால் புலம் தட்டையாக உள்ளது (காந்த நிலநடுக்கோடு): தட்டைப் பகுதி முழு {B} µT, கீழ்நோக்கிய பகுதி 0.","sw.dip90":"90° சரிவு என்றால் புலம் நேராகக் கீழ்நோக்கி உள்ளது (ஒரு காந்தத் துருவம்): தட்டைப் பகுதி 0, எனவே திசைகாட்டி எந்தத் திசையையும் தேர்வு செய்ய முடியாது.","sw.split":"பிரித்துப் பார்: தட்டைப் பகுதி = {B} × cos {d}° ({c3}) {eH} <b>{BH} µT</b>; கீழ்நோக்கிய பகுதி = {B} × sin {d}° ({s3}) {eV} {BV} µT. (cos, sin: சாய்ந்த அம்பின் தட்டை, நேர் பங்குகளுக்கான கணிப்பான் பொத்தான்கள்.)","sw.noNeutral":"தட்டைப் பகுதி இல்லாததால் காந்தத்தின் புலத்தை எதுவும் ஈடுசெய்வதில்லை: இங்கு உண்மையான நடுநிலைப் புள்ளி இல்லை.","sw.neutral":"அதன் மையத்திலிருந்து {cm} cm இல் (தங்க ✕) காந்தத்தின் புலம் புவியின் {BH} µT க்குச் சமம், ஆனால் எதிர்த் திசையில், எனவே அவை ஈடுசெய்கின்றன: ஒரு <b>நடுநிலைப் புள்ளி</b>, அங்கு திசைகாட்டி திரும்பாது.","sw.hyst":"இரும்பைக் காந்தமாக்கி, பிறகு அணை: சிறிது காந்தத்தன்மை தங்குகிறது. கடின எஃகு நிறையத் தக்கவைக்கிறது (அகல வளையம்): நல்ல நிலைக் காந்தங்கள். மென் இரும்பு குறைவாகத் தக்கவைக்கிறது (மெல்லிய வளையம்), குறைந்த வெப்பம் வீணாக்குகிறது: நல்ல மின்மாற்றிகள்.","sw.trueN":"இங்கு திசைகாட்டி சரியாக உண்மை வடக்கை (வரைபடத்தின் வட துருவம்) நோக்குகிறது.","sw.east":"திசைகாட்டி உண்மை வடக்கிலிருந்து (வரைபடத்தின் வட துருவம்) {D}° கிழக்காக நோக்குகிறது: காந்தத் துருவங்கள் வரைபடத் துருவங்களில் இல்லை.","sw.west":"திசைகாட்டி உண்மை வடக்கிலிருந்து (வரைபடத்தின் வட துருவம்) {D}° மேற்காக நோக்குகிறது: காந்தத் துருவங்கள் வரைபடத் துருவங்களில் இல்லை.","sw.k0":"<b>மீக்கடத்தி</b> புலத்தை முழுமையாக வெளியே தள்ளுகிறது (உள்ளே 0 µT), எனவே அதன் மேலுள்ள காந்தம் புலத்தின் மெத்தையில் மிதக்கிறது.","sw.k1":"இந்தப் பொருள் (நீர் போல) புலத்தைச் சிறிதளவு வெளியே தள்ளுகிறது, எனவே அது மெலிதாக விலக்கப்படுகிறது.","sw.k2":"இந்தப் பொருள் (அலுமினியம் போல) புலத்தைச் சிறிதளவு உள்ளே இழுக்கிறது, எனவே அது மெலிதாக ஈர்க்கப்படுகிறது.","sw.k3":"<b>இரும்பு</b> போன்ற (ஃபெரோ காந்தப்) பொருள் புலக் கோடுகளைச் சுமார் 1,000 மடங்கு அதிகமாகச் சேர்க்கிறது: உள்ளே {Bin} (mT, மில்லிடெஸ்லா: ஒவ்வொன்றும் 1,000 µT), எனவே அது வலுவாக ஈர்க்கப்படுகிறது.","sw.tryBar":"முயன்று பார்: சரிவு நகர்த்தியை நகர்த்தி, நீலத் தட்டைப் பகுதி மாறும்போது தங்க நடுநிலைப் புள்ளிகள் நகர்வதைப் பார்.","sw.tryHyst":"முயன்று பார்: தங்கப் புள்ளி இளஞ்சிவப்பு வளையத்தைச் சுற்றுவதைப் பார்; அதன் அகலத்தை மெல்லிய நீல வளையத்துடன் ஒப்பிடு.","sw.try":"முயன்று பார்: சரிவு நகர்த்தியை நகர்த்தி, நீலத் தட்டை அம்பு சுருங்குவதையும் ஆரஞ்சுக் கீழ்நோக்கிய அம்பு வளர்வதையும் பார்.",
  "ex.bar":"🧲 சட்டக்காந்தமும் அதன் புலக்கோடுகளும் (பள்ளி ஆய்வகம்)","ex.hyst":"🔁 மின்மாற்றி உள்ளகமும் நிலைக்காந்தமும்: காந்தத் தயக்கம்","v.m":"சட்டக்காந்தத்தின் காந்தத் திருப்புத்திறன்","v.rn":"நடுநிலைப் புள்ளிகள் (வடமுனை வடக்கு நோக்கி), மையத்திலிருந்து","v.Bax":"அச்சில் மையத்திலிருந்து 10 cm இல் புலம்","v.tq":"புவிப் புலத்தில் பெரும திருப்பு விசை, m·B_H","v.H":"காந்தச் செறிவு H = B₀ ÷ μ₀","v.M":"காந்தமாக்கல் M = χH","t1b":"m = 2 A·m² சட்டக்காந்தம் வடமுனை வடக்கு நோக்கி வைக்கப்பட்டுள்ளது. அதன் நடுவரைக் கோட்டில் அதன் புலம் புவியின் B_H = {BH} µT ஐ இரு நடுநிலைப் புள்ளிகளில் சமன் செய்கிறது; அவை மையத்திலிருந்து {rn} cm தொலைவில்.","t2b":"புலக்கோடுகள் வடமுனையிலிருந்து புறப்பட்டு, வளைந்து தென்முனையில் நுழைந்து, காந்தத்துக்குள் தெற்கிலிருந்து வடக்காகத் தொடர்கின்றன: அவை மூடிய வளைவுகள், ஒருபோதும் வெட்டிக்கொள்வதில்லை. அச்சில் B = μ₀ 2m ÷ 4πr³, 10 cm இல் 400 µT.","t3.bar":"கேளுங்கள்: சட்டக்காந்தத்தை நடுவில் வெட்டினால் என்ன ஆகும்? (இரு சிறிய காந்தங்கள் கிடைக்கும், ஒவ்வொன்றிலும் வட, தென் முனைகள்: தனி காந்த முனை இல்லை.)","t4.bar":"சீரான புலத்தில் சட்டக்காந்தம் திருப்பு விசை τ = mB sin θ பெறுகிறது (புவியின் B_H இல் பெருமம் {tq} N·m), ஆனால் நிகர விசை இல்லை, மின் இருமுனை போலவே.","t3.hyst":"கேளுங்கள்: மின்மாற்றி உள்ளகத்துக்கு எந்த வளையத்தைத் தேர்வீர்கள், குளிர்சாதனப் பெட்டிக் காந்தத்துக்கு எதை? ஏன்?","t4.hyst":"காந்தத் தயக்கம்: H ஏறி இறங்கும்போது B பின்தங்குகிறது. H = 0 இல் சிறிது B தங்குகிறது (காந்தப் பற்றுத்திறன், B_r); அதை நீக்க எதிர்ப் புலம், காந்த நீக்குத்திறன் H_c, தேவை. வளையத்தின் பரப்பு ஒவ்வொரு சுற்றிலும் வெப்பமாக இழக்கும் ஆற்றல்: மென் இரும்புக்கு மெல்லிய வளையம் (மின்மாற்றி உள்ளகம்), கடின எஃகுக்கு அகலமானது (நிலைக்காந்தம்).","t5":"பொருளுக்குள்: காந்தச் செறிவு H = B₀ ÷ μ₀ = {H} A/m; காந்தமாக்கல் M = χH = {M} A/m (ஓரலகு பருமனுக்கான காந்தத் திருப்புத்திறன்); B = μ₀(H + M) = μᵣμ₀H.","q1b":"பலகையில்: 2 A·m² திருப்புத்திறன் உள்ள சட்டக்காந்தம் வடமுனை வடக்கு நோக்கி உள்ளது; அங்கு B_H = {BH} µT. அதன் நடுவரைக் கோட்டில் நடுநிலைப் புள்ளிகள் மையத்திலிருந்து எவ்வளவு தொலைவில்? (μ₀ ÷ 4π = 10⁻⁷ T·m/A)","q5":"ஒரு நீண்ட வரிச்சுருளில் ஒரு மீட்டருக்கு {n} சுற்றுகள், மின்னோட்டம் {I} A. அதன் உள்ளகத்தின் காந்த ஏற்புத்திறன் χ = {chi}. உள்ளகத்தில் H, M, B காண்க.","q6":"ஒரு மின்மாற்றி உள்ளகம் தயக்க வளையத்தின் ஒவ்வொரு சுற்றிலும் ஒரு m³ க்கு {E} J இழக்கிறது. அதன் பருமன் {V} × 10⁻³ m³, மின்வழங்கல் {f} Hz. வெப்பமாக இழக்கும் திறனைக் காண்க.","s6":"இழக்கும் திறன் = (ஒரு m³ க்கு ஒரு சுற்றுக்கான ஆற்றல்) × பருமன் × வினாடிக்குச் சுற்றுகள்","c.neutral":"நடுநிலைப் புள்ளி","c.north":"வடக்கு","c.hard":"கடின எஃகு","c.axis":"அச்சு","c.equator":"நடுவரை","c.soft":"மென் இரும்பு",
  "name":"புவிக்காந்தவியல் & காந்தப் பொருள்கள்",
  "fsub":"B = புவியின் மொத்தப் புலம் (µT) · δ = கிடைமட்டத்துக்குக் கீழ் சரிவுக் கோணம் · B_H, B_V = கிடை, செங்குத்துக் கூறுகள் · D = புவியியல் வடக்கிலிருந்து காந்த ஒதுக்கம் · χ = காந்த ஏற்புத்திறன், μᵣ = ஒப்புமை உட்புகுதிறன்",
  "idea":"புவி ஒரு பெரிய சட்டக் காந்தம் போலச் செயல்படுகிறது; அதன் அச்சு சுழல் அச்சிலிருந்து சாய்ந்துள்ளது. ஒவ்வொரு இடத்திலும் அதன் புலத்துக்கு மூன்று 'காந்தக் கூறுகள்' உள்ளன: காந்த ஒதுக்கம் (திசைகாட்டி புவியியல் வடக்கிலிருந்து எவ்வளவு விலகுகிறது), சரிவு (புலம் கிடைமட்டத்துக்குக் கீழ் எவ்வளவு சாய்கிறது), கிடைக்கூறு. பொருள்கள் வேறுவேறாகச் செயல்படுகின்றன: டயா காந்தப் பொருள்கள் புலத்தைச் சற்று வெளியே தள்ளும், பாரா காந்தப் பொருள்கள் சற்று இழுக்கும், ஃபெரோ காந்தப் பொருள்கள் வலுவாக இழுக்கும், மீக்கடத்தி முழுவதுமாக வெளியே தள்ளும்.",
  "p.B":"புவியின் மொத்தப் புலம் B","p.dip":"சரிவுக் கோணம் δ","p.D":"காந்த ஒதுக்கம் D (+ கிழக்கு)","p.mat":"புலத்தில் உள்ள பொருள்",
  "ex.compass":"🧭 மலையேறுபவரின் திசைகாட்டி","ex.dip":"📐 பள்ளி ஆய்வகச் சரிவு வட்டம்","ex.fridge":"🧲 குளிர்சாதனப் பெட்டிக் காந்தம்","ex.levitate":"🚄 மிதக்கும் மீக்கடத்தி",
  "v.BH":"கிடைக்கூறு B_H","v.BV":"செங்குத்துக் கூறு B_V","v.tan":"tan δ = B_V ÷ B_H","v.D":"திசைகாட்டி காட்டுவது","v.E":"புவியியல் வடக்குக்குக் கிழக்கே","v.W":"புவியியல் வடக்குக்கு மேற்கே","v.zero":"புவியியல் வடக்கு நோக்கி",
  "v.mu":"ஒப்புமை உட்புகுதிறன் μᵣ","v.Bin":"பொருளின் உள்ளே புலம்","v.type":"பொருளின் வகை",
  "m.sup":"மீக்கடத்தி","m.dia":"டயா காந்தப் பொருள்","m.para":"பாரா காந்தப் பொருள்","m.fer":"ஃபெரோ காந்தப் பொருள்",
  "t1":"இங்கு புலம் {B} µT, கிடைமட்டத்துக்குக் கீழ் {d}° சாய்ந்துள்ளது: B_H = B cos δ = {BH} µT, B_V = B sin δ = {BV} µT.",
  "t2.sup":"மீக்கடத்தி ({chi}) புலத்தை முழுவதுமாக வெளியே தள்ளுகிறது: உள்ளே B = {Bin}. அதன் மேல் உள்ள காந்தம் மிதக்கிறது.",
  "t2.dia":"டயா காந்தப் பொருள் ({chi}, நீர் அல்லது பிஸ்மத் போல) புலத்தை மிகச் சற்று வெளியே தள்ளுகிறது: μᵣ = {mu}, உள்ளே B = {Bin}. இது மெலிதாக விலக்கப்படுகிறது.",
  "t2.para":"பாரா காந்தப் பொருள் ({chi}, அலுமினியம் போல) புலத்தை மிகச் சற்று இழுக்கிறது: μᵣ = {mu}, உள்ளே B = {Bin}. இது மெலிதாகக் கவரப்படுகிறது.",
  "t2.fer":"ஃபெரோ காந்தப் பொருள் ({chi}, இரும்பு போல) புலக்கோடுகளை வலுவாகக் குவிக்கிறது: μᵣ = {mu}, எனவே உள்ளே B = {Bin}. இது வலுவாகக் கவரப்படுகிறது, காந்தமாக்கவும் முடியும்.",
  "t3.compass":"கேளுங்கள்: புவியியல் வடக்கைக் காண வரைபடம் படிப்பவர் காந்த ஒதுக்கத்தை ஏன் கூட்டவோ கழிக்கவோ வேண்டும்?",
  "t3.dip":"கேளுங்கள்: காந்த நடுக்கோட்டில் சரிவு 0°. காந்த முனைகளில் எவ்வளவு, சரிவு ஊசி எங்கே செங்குத்தாகத் தொங்கும்?",
  "t3.fridge":"கேளுங்கள்: குளிர்சாதனப் பெட்டிக் காந்தம் எஃகுக் கதவில் ஒட்டுகிறது, அலுமினியப் பாத்திரத்தில் ஏன் ஒட்டுவதில்லை?",
  "t3.levitate":"கேளுங்கள்: காந்தம் மிதக்க மீக்கடத்தியை ஏன் மிகக் குளிர்ச்சியாக வைக்க வேண்டும்?",
  "t4.compass":"இந்தத் திசைகாட்டி புவியியல் வடக்கிலிருந்து {D}° விலகிக் காட்டுகிறது. காந்த ஒதுக்கம் இடத்துக்கு இடமும் ஆண்டுகளில் மெதுவாகவும் மாறுகிறது, எனவே வரைபடங்களில் உள்ளூர் மதிப்பு அச்சிடப்படுகிறது.",
  "t4.dip":"{d}° சரிவு ஏறக்குறைய {lat}° காந்த அட்சரேகைக்குச் சமம். இந்தியாவில் தெற்கில் சரிவு குறைவு, வடக்கில் அதிகம்.",
  "t4.fridge":"எஃகுக் கதவு ஃபெரோ காந்தப் பொருள், எனவே சிறிய காந்தத்தின் புலம் அதில் குவிந்து காந்தம் ஒட்டிக்கொள்கிறது.",
  "t4.levitate":"மாறுநிலை வெப்பநிலைக்குக் கீழ் மீக்கடத்தி புலத்தை வெளியேற்றுகிறது (மைஸ்னர் விளைவு), எனவே காந்தம் புலக்கோடுகளின் மெத்தை மீது நிற்கிறது.",
  "q1":"பலகையில்: புவியின் புலம் {B} µT, சரிவுக் கோணம் {d}°. கிடை, செங்குத்துக் கூறுகளைக் காண்க.",
  "q2":"ஓர் இடத்தில் புவிப் புலத்தின் கிடைக்கூறு {BH} µT, சரிவுக் கோணம் {d}°. மொத்தப் புலத்தைக் காண்க.",
  "q3":"ஓர் இடத்தில் B_H = {BH} µT, B_V = {BV} µT. சரிவுக் கோணத்தைக் காண்க.",
  "q4":"ஓர் இரும்பு உள்ளகத்தின் காந்த ஏற்புத்திறன் χ = {chi}. ஒரு சுருள் வெற்றிடத்தில் B₀ = {B} mT புலத்தைத் தருகிறது. இரும்பின் உள்ளே புலம் எவ்வளவு?",
  "c.geoN":"புவியியல் வடக்கு","c.dipc":"சரிவு ஊசி"
 },
 kn:{
   "sw.ut":"µT (ಮೈಕ್ರೋಟೆಸ್ಲಾ: ಕಾಂತ ಬಲದ ಏಕಮಾನ)","sw.ex.compass":"ಒಬ್ಬ ಚಾರಣಿಗನ ದಿಕ್ಸೂಚಿ ಭೂಮಿಯ ಕಾಂತಕ್ಷೇತ್ರದೊಂದಿಗೆ ಸಾಲಾಗುತ್ತದೆ. ಇಲ್ಲಿ ಕ್ಷೇತ್ರ {B} {ut}, ಸಮತಲಕ್ಕೆ {d}° ಕೆಳಗೆ ಬಾಗಿದೆ.","sw.ex.dip":"ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಒಂದು ನಮನ ಸೂಜಿ (ಮೇಲೆ ಕೆಳಗೆ ಬಾಗಬಲ್ಲ ಕಾಂತ) ಸಮತಲಕ್ಕೆ {d}° ಕೆಳಗೆ ನಿಲ್ಲುತ್ತದೆ. ಇಲ್ಲಿ ಭೂಮಿಯ ಕ್ಷೇತ್ರ {B} {ut}.","sw.ex.fridge":"ಫ್ರಿಜ್ ಕಾಂತ ಉಕ್ಕಿನ ಬಾಗಿಲಿಗೆ ಅಂಟುತ್ತದೆ. ಅದರ ಸುತ್ತ ಭೂಮಿಯ ಸ್ವಂತ ಕ್ಷೇತ್ರ {B} {ut}, ಸಮತಲಕ್ಕೆ {d}° ಕೆಳಗೆ ಬಾಗಿದೆ.","sw.ex.levitate":"ಒಂದು ಸಣ್ಣ ಕಾಂತ ತುಂಬಾ ತಣ್ಣನೆಯ ಅತಿವಾಹಕದ ಮೇಲೆ ತೇಲುತ್ತದೆ. ಹತ್ತಿರದಲ್ಲಿ ಭೂಮಿಯ ಕ್ಷೇತ್ರ {B} {ut}, ಸಮತಲಕ್ಕೆ {d}° ಕೆಳಗೆ ಬಾಗಿದೆ.","sw.ex.bar":"ಒಂದು ದಂಡಕಾಂತ ಪ್ರಯೋಗಾಲಯದ ಮೇಜಿನ ಮೇಲೆ ಅದರ N ಧ್ರುವ ಉತ್ತರಕ್ಕೆ ಮುಖಮಾಡಿ ಇದೆ. ಇಲ್ಲಿ ಭೂಮಿಯ ಕ್ಷೇತ್ರ {B} {ut}, ಸಮತಲಕ್ಕೆ {d}° ಕೆಳಗೆ ಬಾಗಿದೆ.","sw.ex.hyst":"ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಕಬ್ಬಿಣ ಮತ್ತು ಕಾಂತದ ಉಕ್ಕು ಮತ್ತೆ ಮತ್ತೆ ಕಾಂತೀಕರಣಗೊಳ್ಳುತ್ತವೆ. ಇಲ್ಲಿ ಭೂಮಿಯ ಕ್ಷೇತ್ರ {B} {ut}, ಸಮತಲಕ್ಕೆ {d}° ಕೆಳಗೆ ಬಾಗಿದೆ.","sw.idea":"ಭೂಮಿ ಒಂದು ದೈತ್ಯ <b>ದಂಡಕಾಂತ</b>ದಂತೆ ವರ್ತಿಸುತ್ತದೆ. ಅದರ ಕ್ಷೇತ್ರ ಉತ್ತರಕ್ಕೆ ತೋರಿಸುತ್ತದೆ ಆದರೆ ನೆಲದೊಳಗೂ ಬಾಗುತ್ತದೆ; ಆ ಬಾಗುವಿಕೆಯೇ <b>ನಮನ</b>.","sw.dip0":"0° ನಮನ ಎಂದರೆ ಕ್ಷೇತ್ರ ಸಮತಟ್ಟಾಗಿದೆ (ಕಾಂತೀಯ ಸಮಭಾಜಕ): ಸಮತಲ ಭಾಗ ಪೂರ್ತಿ {B} µT ಮತ್ತು ಕೆಳಮುಖ ಭಾಗ 0.","sw.dip90":"90° ನಮನ ಎಂದರೆ ಕ್ಷೇತ್ರ ನೇರವಾಗಿ ಕೆಳಗೆ ತೋರಿಸುತ್ತದೆ (ಒಂದು ಕಾಂತೀಯ ಧ್ರುವ): ಸಮತಲ ಭಾಗ 0, ಆದ್ದರಿಂದ ದಿಕ್ಸೂಚಿ ಯಾವುದೇ ದಿಕ್ಕನ್ನು ಆರಿಸಲಾರದು.","sw.split":"ವಿಭಜಿಸಿ: ಸಮತಲ ಭಾಗ = {B} × cos {d}° ({c3}) {eH} <b>{BH} µT</b>; ಕೆಳಮುಖ ಭಾಗ = {B} × sin {d}° ({s3}) {eV} {BV} µT. (cos, sin: ಬಾಗಿದ ಬಾಣದ ಸಮತಲ ಮತ್ತು ನೇರ ಪಾಲುಗಳಿಗೆ ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಬಟನ್‌ಗಳು.)","sw.noNeutral":"ಸಮತಲ ಭಾಗ ಇಲ್ಲದಿರುವುದರಿಂದ ಕಾಂತದ ಕ್ಷೇತ್ರವನ್ನು ಯಾವುದೂ ರದ್ದುಗೊಳಿಸುವುದಿಲ್ಲ: ಇಲ್ಲಿ ನಿಜವಾದ ತಟಸ್ಥ ಬಿಂದುವಿಲ್ಲ.","sw.neutral":"ಅದರ ಕೇಂದ್ರದಿಂದ {cm} cm ನಲ್ಲಿ (ಚಿನ್ನದ ✕) ಕಾಂತದ ಕ್ಷೇತ್ರ ಭೂಮಿಯ {BH} µT ಗೆ ಸಮ, ಆದರೆ ವಿರುದ್ಧ ದಿಕ್ಕಿನಲ್ಲಿ, ಆದ್ದರಿಂದ ಅವು ರದ್ದಾಗುತ್ತವೆ: ಒಂದು <b>ತಟಸ್ಥ ಬಿಂದು</b>, ಅಲ್ಲಿ ದಿಕ್ಸೂಚಿ ತಿರುಗುವುದಿಲ್ಲ.","sw.hyst":"ಕಬ್ಬಿಣವನ್ನು ಕಾಂತೀಕರಿಸಿ, ನಂತರ ಆರಿಸಿ: ಸ್ವಲ್ಪ ಕಾಂತತ್ವ ಉಳಿಯುತ್ತದೆ. ಗಟ್ಟಿ ಉಕ್ಕು ಬಹಳ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ (ಅಗಲ ಕುಣಿಕೆ): ಒಳ್ಳೆಯ ಶಾಶ್ವತ ಕಾಂತಗಳು. ಮೃದು ಕಬ್ಬಿಣ ಸ್ವಲ್ಪವೇ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ (ತೆಳು ಕುಣಿಕೆ) ಮತ್ತು ಕಡಿಮೆ ಶಾಖ ವ್ಯರ್ಥ ಮಾಡುತ್ತದೆ: ಒಳ್ಳೆಯ ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್‌ಗಳು.","sw.trueN":"ಇಲ್ಲಿ ದಿಕ್ಸೂಚಿ ನಿಖರವಾಗಿ ಭೌಗೋಳಿಕ ಉತ್ತರಕ್ಕೆ (ನಕ್ಷೆಯ ಉತ್ತರ ಧ್ರುವ) ತೋರಿಸುತ್ತದೆ.","sw.east":"ದಿಕ್ಸೂಚಿ ಭೌಗೋಳಿಕ ಉತ್ತರದಿಂದ (ನಕ್ಷೆಯ ಉತ್ತರ ಧ್ರುವ) {D}° ಪೂರ್ವಕ್ಕೆ ತೋರಿಸುತ್ತದೆ: ಕಾಂತೀಯ ಧ್ರುವಗಳು ನಕ್ಷೆಯ ಧ್ರುವಗಳಲ್ಲಿ ಇಲ್ಲ.","sw.west":"ದಿಕ್ಸೂಚಿ ಭೌಗೋಳಿಕ ಉತ್ತರದಿಂದ (ನಕ್ಷೆಯ ಉತ್ತರ ಧ್ರುವ) {D}° ಪಶ್ಚಿಮಕ್ಕೆ ತೋರಿಸುತ್ತದೆ: ಕಾಂತೀಯ ಧ್ರುವಗಳು ನಕ್ಷೆಯ ಧ್ರುವಗಳಲ್ಲಿ ಇಲ್ಲ.","sw.k0":"<b>ಅತಿವಾಹಕ</b> ಕ್ಷೇತ್ರವನ್ನು ಪೂರ್ತಿ ಹೊರತಳ್ಳುತ್ತದೆ (ಒಳಗೆ 0 µT), ಆದ್ದರಿಂದ ಅದರ ಮೇಲಿನ ಕಾಂತ ಕ್ಷೇತ್ರದ ದಿಂಬಿನ ಮೇಲೆ ತೇಲುತ್ತದೆ.","sw.k1":"ಈ ವಸ್ತು (ನೀರಿನಂತೆ) ಕ್ಷೇತ್ರವನ್ನು ಸ್ವಲ್ಪ ಹೊರತಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ದುರ್ಬಲವಾಗಿ ದೂರ ತಳ್ಳಲ್ಪಡುತ್ತದೆ.","sw.k2":"ಈ ವಸ್ತು (ಅಲ್ಯೂಮಿನಿಯಂನಂತೆ) ಕ್ಷೇತ್ರವನ್ನು ಸ್ವಲ್ಪ ಒಳಗೆಳೆಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅದು ದುರ್ಬಲವಾಗಿ ಆಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ.","sw.k3":"<b>ಕಬ್ಬಿಣ</b>ದಂತಹ (ಫೆರೋ ಕಾಂತೀಯ) ವಸ್ತು ಕ್ಷೇತ್ರ ರೇಖೆಗಳನ್ನು ಸುಮಾರು 1,000 ಪಟ್ಟು ಹೆಚ್ಚು ಸಂಗ್ರಹಿಸುತ್ತದೆ: ಒಳಗೆ {Bin} (mT, ಮಿಲಿಟೆಸ್ಲಾ: ಪ್ರತಿಯೊಂದೂ 1,000 µT), ಆದ್ದರಿಂದ ಅದು ಬಲವಾಗಿ ಆಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ.","sw.tryBar":"ಪ್ರಯತ್ನಿಸಿ: ನಮನ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ನೀಲಿ ಸಮತಲ ಭಾಗ ಬದಲಾದಂತೆ ಚಿನ್ನದ ತಟಸ್ಥ ಬಿಂದುಗಳು ಸರಿಯುವುದನ್ನು ನೋಡಿ.","sw.tryHyst":"ಪ್ರಯತ್ನಿಸಿ: ಚಿನ್ನದ ಚುಕ್ಕೆ ಗುಲಾಬಿ ಕುಣಿಕೆಯ ಸುತ್ತ ಸುತ್ತುವುದನ್ನು ನೋಡಿ; ಅದರ ಅಗಲವನ್ನು ತೆಳು ನೀಲಿ ಕುಣಿಕೆಯೊಂದಿಗೆ ಹೋಲಿಸಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ನಮನ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ನೀಲಿ ಸಮತಲ ಬಾಣ ಕುಗ್ಗುವುದನ್ನು ಮತ್ತು ಕಿತ್ತಳೆ ಕೆಳಮುಖ ಬಾಣ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "ex.bar":"🧲 ದಂಡಕಾಂತ ಮತ್ತು ಅದರ ಕ್ಷೇತ್ರ ರೇಖೆಗಳು (ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ)","ex.hyst":"🔁 ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಕೋರ್ ಮತ್ತು ಶಾಶ್ವತ ಕಾಂತ: ಶೈಥಿಲ್ಯ","v.m":"ದಂಡಕಾಂತದ ಕಾಂತೀಯ ಭ್ರಾಮಕ","v.rn":"ತಟಸ್ಥ ಬಿಂದುಗಳು (ಉತ್ತರ ಧ್ರುವ ಉತ್ತರಕ್ಕೆ), ಕೇಂದ್ರದಿಂದ","v.Bax":"ಅಕ್ಷದ ಮೇಲೆ ಕೇಂದ್ರದಿಂದ 10 cm ನಲ್ಲಿ ಕ್ಷೇತ್ರ","v.tq":"ಭೂ ಕ್ಷೇತ್ರದಲ್ಲಿ ಗರಿಷ್ಠ ಟಾರ್ಕ್, m·B_H","v.H":"ಕಾಂತೀಯ ತೀವ್ರತೆ H = B₀ ÷ μ₀","v.M":"ಕಾಂತೀಕರಣ M = χH","t1b":"m = 2 A·m² ದಂಡಕಾಂತವನ್ನು ಉತ್ತರ ಧ್ರುವ ಉತ್ತರಕ್ಕೆ ಇರುವಂತೆ ಇಡಲಾಗಿದೆ. ಅದರ ಸಮಭಾಜಕ ರೇಖೆಯ ಮೇಲೆ ಅದರ ಕ್ಷೇತ್ರ ಭೂಮಿಯ B_H = {BH} µT ಅನ್ನು ಎರಡು ತಟಸ್ಥ ಬಿಂದುಗಳಲ್ಲಿ ರದ್ದುಗೊಳಿಸುತ್ತದೆ; ಅವು ಕೇಂದ್ರದಿಂದ {rn} cm ದೂರದಲ್ಲಿವೆ.","t2b":"ಕ್ಷೇತ್ರ ರೇಖೆಗಳು ಉತ್ತರ ಧ್ರುವದಿಂದ ಹೊರಟು, ಬಾಗಿ ದಕ್ಷಿಣ ಧ್ರುವಕ್ಕೆ ಪ್ರವೇಶಿಸಿ, ಕಾಂತದೊಳಗೆ ದಕ್ಷಿಣದಿಂದ ಉತ್ತರಕ್ಕೆ ಮುಂದುವರಿಯುತ್ತವೆ: ಅವು ಮುಚ್ಚಿದ ಕುಣಿಕೆಗಳು, ಎಂದಿಗೂ ಛೇದಿಸುವುದಿಲ್ಲ. ಅಕ್ಷದ ಮೇಲೆ B = μ₀ 2m ÷ 4πr³, 10 cm ನಲ್ಲಿ 400 µT.","t3.bar":"ಕೇಳಿ: ದಂಡಕಾಂತವನ್ನು ಮಧ್ಯದಲ್ಲಿ ಕತ್ತರಿಸಿದರೆ ಏನಾಗುತ್ತದೆ? (ಎರಡು ಚಿಕ್ಕ ಕಾಂತಗಳು ಸಿಗುತ್ತವೆ, ಪ್ರತಿಯೊಂದಕ್ಕೂ ಉತ್ತರ ಮತ್ತು ದಕ್ಷಿಣ ಧ್ರುವ: ಒಂಟಿ ಕಾಂತೀಯ ಧ್ರುವ ಇಲ್ಲ.)","t4.bar":"ಏಕರೂಪ ಕ್ಷೇತ್ರದಲ್ಲಿ ದಂಡಕಾಂತದ ಮೇಲೆ ಟಾರ್ಕ್ τ = mB sin θ (ಭೂಮಿಯ B_H ನಲ್ಲಿ ಗರಿಷ್ಠ {tq} N·m) ವರ್ತಿಸುತ್ತದೆ ಆದರೆ ನಿವ್ವಳ ಬಲ ಇಲ್ಲ, ವಿದ್ಯುತ್ ದ್ವಿಧ್ರುವದಂತೆಯೇ.","t3.hyst":"ಕೇಳಿ: ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಕೋರ್‌ಗೆ ಯಾವ ಕುಣಿಕೆ ಆರಿಸುತ್ತೀರಿ, ಫ್ರಿಜ್ ಕಾಂತಕ್ಕೆ ಯಾವುದು? ಏಕೆ?","t4.hyst":"ಶೈಥಿಲ್ಯ: H ಏರಿಳಿದಂತೆ B ಹಿಂದುಳಿಯುತ್ತದೆ. H = 0 ನಲ್ಲಿ ಸ್ವಲ್ಪ B ಉಳಿಯುತ್ತದೆ (ಧಾರಣಶೀಲತೆ, B_r); ಅದನ್ನು ತೆಗೆಯಲು ವಿರುದ್ಧ ಕ್ಷೇತ್ರ, ನಿಗ್ರಾಹಕತೆ H_c, ಬೇಕು. ಕುಣಿಕೆಯ ವಿಸ್ತೀರ್ಣ ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಉಷ್ಣವಾಗಿ ಕಳೆದುಹೋಗುವ ಶಕ್ತಿ: ಮೃದು ಕಬ್ಬಿಣಕ್ಕೆ ತೆಳು ಕುಣಿಕೆ (ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಕೋರ್), ಗಟ್ಟಿ ಉಕ್ಕಿಗೆ ಅಗಲವಾದದ್ದು (ಶಾಶ್ವತ ಕಾಂತ).","t5":"ವಸ್ತುವಿನೊಳಗೆ: ಕಾಂತೀಯ ತೀವ್ರತೆ H = B₀ ÷ μ₀ = {H} A/m; ಕಾಂತೀಕರಣ M = χH = {M} A/m (ಏಕಮಾನ ಗಾತ್ರಕ್ಕೆ ಕಾಂತೀಯ ಭ್ರಾಮಕ); B = μ₀(H + M) = μᵣμ₀H.","q1b":"ಫಲಕದಲ್ಲಿ: 2 A·m² ಭ್ರಾಮಕದ ದಂಡಕಾಂತ ಉತ್ತರ ಧ್ರುವ ಉತ್ತರಕ್ಕೆ ಇರುವಂತೆ ಇದೆ; ಅಲ್ಲಿ B_H = {BH} µT. ಅದರ ಸಮಭಾಜಕ ರೇಖೆಯ ಮೇಲೆ ತಟಸ್ಥ ಬಿಂದುಗಳು ಕೇಂದ್ರದಿಂದ ಎಷ್ಟು ದೂರದಲ್ಲಿವೆ? (μ₀ ÷ 4π = 10⁻⁷ T·m/A)","q5":"ಒಂದು ಉದ್ದ ಸೊಲೆನಾಯ್ಡ್‌ಗೆ ಪ್ರತಿ ಮೀಟರ್‌ಗೆ {n} ಸುತ್ತುಗಳು, ಪ್ರವಾಹ {I} A. ಅದರ ಕೋರ್‌ನ ಕಾಂತೀಯ ಗ್ರಾಹ್ಯತೆ χ = {chi}. ಕೋರ್‌ನಲ್ಲಿ H, M ಮತ್ತು B ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"ಒಂದು ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಕೋರ್ ಶೈಥಿಲ್ಯ ಕುಣಿಕೆಯ ಪ್ರತಿ ಚಕ್ರದಲ್ಲಿ ಪ್ರತಿ m³ ಗೆ {E} J ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ. ಅದರ ಗಾತ್ರ {V} × 10⁻³ m³, ಸರಬರಾಜು {f} Hz. ಉಷ್ಣವಾಗಿ ಕಳೆದುಹೋಗುವ ಸಾಮರ್ಥ್ಯ ಕಂಡುಹಿಡಿಯಿರಿ.","s6":"ಕಳೆದುಹೋಗುವ ಸಾಮರ್ಥ್ಯ = (ಪ್ರತಿ m³ ಪ್ರತಿ ಚಕ್ರದ ಶಕ್ತಿ) × ಗಾತ್ರ × ಸೆಕೆಂಡಿಗೆ ಚಕ್ರಗಳು","c.neutral":"ತಟಸ್ಥ ಬಿಂದು","c.north":"ಉತ್ತರ","c.hard":"ಗಟ್ಟಿ ಉಕ್ಕು","c.axis":"ಅಕ್ಷ","c.equator":"ಸಮಭಾಜಕ","c.soft":"ಮೃದು ಕಬ್ಬಿಣ",
  "name":"ಭೂಕಾಂತತ್ವ ಮತ್ತು ಕಾಂತೀಯ ವಸ್ತುಗಳು",
  "fsub":"B = ಭೂಮಿಯ ಒಟ್ಟು ಕ್ಷೇತ್ರ (µT) · δ = ಸಮತಲದ ಕೆಳಗೆ ನಮನ ಕೋನ · B_H, B_V = ಸಮತಲ ಮತ್ತು ಲಂಬ ಘಟಕಗಳು · D = ಭೌಗೋಳಿಕ ಉತ್ತರದಿಂದ ದಿಕ್ಪಾತ · χ = ಕಾಂತ ಪ್ರವೃತ್ತಿ, μᵣ = ಸಾಪೇಕ್ಷ ಪ್ರವೇಶ್ಯತೆ",
  "idea":"ಭೂಮಿ ಒಂದು ದೊಡ್ಡ ದಂಡಕಾಂತದಂತೆ ವರ್ತಿಸುತ್ತದೆ; ಅದರ ಅಕ್ಷ ಭ್ರಮಣ ಅಕ್ಷದಿಂದ ಓರೆಯಾಗಿದೆ. ಪ್ರತಿ ಸ್ಥಳದಲ್ಲಿ ಅದರ ಕ್ಷೇತ್ರಕ್ಕೆ ಮೂರು 'ಕಾಂತೀಯ ಘಟಕಗಳು' ಇವೆ: ದಿಕ್ಪಾತ (ದಿಕ್ಸೂಚಿ ಭೌಗೋಳಿಕ ಉತ್ತರದಿಂದ ಎಷ್ಟು ತಪ್ಪುತ್ತದೆ), ನಮನ (ಕ್ಷೇತ್ರ ಸಮತಲದ ಕೆಳಗೆ ಎಷ್ಟು ಬಾಗುತ್ತದೆ) ಮತ್ತು ಸಮತಲ ಘಟಕ. ವಸ್ತುಗಳು ಬೇರೆ ಬೇರೆಯಾಗಿ ಸ್ಪಂದಿಸುತ್ತವೆ: ಡಯಾ ಕಾಂತೀಯ ವಸ್ತುಗಳು ಕ್ಷೇತ್ರವನ್ನು ಸ್ವಲ್ಪ ಹೊರತಳ್ಳುತ್ತವೆ, ಪ್ಯಾರಾ ಕಾಂತೀಯ ವಸ್ತುಗಳು ಸ್ವಲ್ಪ ಎಳೆಯುತ್ತವೆ, ಫೆರೋ ಕಾಂತೀಯ ವಸ್ತುಗಳು ಬಲವಾಗಿ ಎಳೆಯುತ್ತವೆ, ಅತಿವಾಹಕ ಸಂಪೂರ್ಣವಾಗಿ ಹೊರತಳ್ಳುತ್ತದೆ.",
  "p.B":"ಭೂಮಿಯ ಒಟ್ಟು ಕ್ಷೇತ್ರ B","p.dip":"ನಮನ ಕೋನ δ","p.D":"ದಿಕ್ಪಾತ D (+ ಪೂರ್ವ)","p.mat":"ಕ್ಷೇತ್ರದಲ್ಲಿರುವ ವಸ್ತು",
  "ex.compass":"🧭 ಚಾರಣಿಗನ ದಿಕ್ಸೂಚಿ","ex.dip":"📐 ಶಾಲಾ ಪ್ರಯೋಗಾಲಯದ ನಮನ ವೃತ್ತ","ex.fridge":"🧲 ಫ್ರಿಜ್ ಕಾಂತ","ex.levitate":"🚄 ತೇಲುವ ಅತಿವಾಹಕ",
  "v.BH":"ಸಮತಲ ಘಟಕ B_H","v.BV":"ಲಂಬ ಘಟಕ B_V","v.tan":"tan δ = B_V ÷ B_H","v.D":"ದಿಕ್ಸೂಚಿ ತೋರಿಸುವುದು","v.E":"ಭೌಗೋಳಿಕ ಉತ್ತರದ ಪೂರ್ವಕ್ಕೆ","v.W":"ಭೌಗೋಳಿಕ ಉತ್ತರದ ಪಶ್ಚಿಮಕ್ಕೆ","v.zero":"ಭೌಗೋಳಿಕ ಉತ್ತರದ ಕಡೆಗೆ",
  "v.mu":"ಸಾಪೇಕ್ಷ ಪ್ರವೇಶ್ಯತೆ μᵣ","v.Bin":"ವಸ್ತುವಿನ ಒಳಗೆ ಕ್ಷೇತ್ರ","v.type":"ವಸ್ತುವಿನ ಬಗೆ",
  "m.sup":"ಅತಿವಾಹಕ","m.dia":"ಡಯಾ ಕಾಂತೀಯ","m.para":"ಪ್ಯಾರಾ ಕಾಂತೀಯ","m.fer":"ಫೆರೋ ಕಾಂತೀಯ",
  "t1":"ಇಲ್ಲಿ ಕ್ಷೇತ್ರ {B} µT, ಸಮತಲದ ಕೆಳಗೆ {d}° ಬಾಗಿದೆ: B_H = B cos δ = {BH} µT ಮತ್ತು B_V = B sin δ = {BV} µT.",
  "t2.sup":"ಅತಿವಾಹಕ ({chi}) ಕ್ಷೇತ್ರವನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಹೊರತಳ್ಳುತ್ತದೆ: ಒಳಗೆ B = {Bin}. ಅದರ ಮೇಲಿನ ಕಾಂತ ತೇಲುತ್ತದೆ.",
  "t2.dia":"ಡಯಾ ಕಾಂತೀಯ ವಸ್ತು ({chi}, ನೀರು ಅಥವಾ ಬಿಸ್ಮತ್‌ನಂತೆ) ಕ್ಷೇತ್ರವನ್ನು ಬಹಳ ಸ್ವಲ್ಪ ಹೊರತಳ್ಳುತ್ತದೆ: μᵣ = {mu}, ಒಳಗೆ B = {Bin}. ಇದು ದುರ್ಬಲವಾಗಿ ವಿಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ.",
  "t2.para":"ಪ್ಯಾರಾ ಕಾಂತೀಯ ವಸ್ತು ({chi}, ಅಲ್ಯೂಮಿನಿಯಂನಂತೆ) ಕ್ಷೇತ್ರವನ್ನು ಬಹಳ ಸ್ವಲ್ಪ ಎಳೆಯುತ್ತದೆ: μᵣ = {mu}, ಒಳಗೆ B = {Bin}. ಇದು ದುರ್ಬಲವಾಗಿ ಆಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ.",
  "t2.fer":"ಫೆರೋ ಕಾಂತೀಯ ವಸ್ತು ({chi}, ಕಬ್ಬಿಣದಂತೆ) ಕ್ಷೇತ್ರ ರೇಖೆಗಳನ್ನು ಬಲವಾಗಿ ಕೂಡಿಸುತ್ತದೆ: μᵣ = {mu}, ಆದ್ದರಿಂದ ಒಳಗೆ B = {Bin}. ಇದು ಬಲವಾಗಿ ಆಕರ್ಷಿಸಲ್ಪಡುತ್ತದೆ, ಕಾಂತೀಕರಿಸಲೂ ಸಾಧ್ಯ.",
  "t3.compass":"ಕೇಳಿ: ಭೌಗೋಳಿಕ ಉತ್ತರ ಕಂಡುಹಿಡಿಯಲು ನಕ್ಷೆ ಓದುವವರು ದಿಕ್ಪಾತವನ್ನು ಏಕೆ ಕೂಡಿಸಬೇಕು ಅಥವಾ ಕಳೆಯಬೇಕು?",
  "t3.dip":"ಕೇಳಿ: ಕಾಂತೀಯ ಸಮಭಾಜಕದಲ್ಲಿ ನಮನ 0°. ಕಾಂತೀಯ ಧ್ರುವಗಳಲ್ಲಿ ಎಷ್ಟು, ನಮನ ಸೂಜಿ ಎಲ್ಲಿ ಲಂಬವಾಗಿ ತೂಗುತ್ತದೆ?",
  "t3.fridge":"ಕೇಳಿ: ಫ್ರಿಜ್ ಕಾಂತ ಉಕ್ಕಿನ ಬಾಗಿಲಿಗೆ ಅಂಟುತ್ತದೆ, ಅಲ್ಯೂಮಿನಿಯಂ ಪಾತ್ರೆಗೆ ಏಕೆ ಅಂಟುವುದಿಲ್ಲ?",
  "t3.levitate":"ಕೇಳಿ: ಕಾಂತ ತೇಲಲು ಅತಿವಾಹಕವನ್ನು ಬಹಳ ತಂಪಾಗಿ ಏಕೆ ಇಡಬೇಕು?",
  "t4.compass":"ಈ ದಿಕ್ಸೂಚಿ ಭೌಗೋಳಿಕ ಉತ್ತರದಿಂದ {D}° ತಪ್ಪಿ ತೋರಿಸುತ್ತದೆ. ದಿಕ್ಪಾತ ಸ್ಥಳದಿಂದ ಸ್ಥಳಕ್ಕೆ ಮತ್ತು ವರ್ಷಗಳಲ್ಲಿ ನಿಧಾನವಾಗಿ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ನಕ್ಷೆಗಳಲ್ಲಿ ಸ್ಥಳೀಯ ಮೌಲ್ಯ ಮುದ್ರಿಸುತ್ತಾರೆ.",
  "t4.dip":"{d}° ನಮನ ಸುಮಾರು {lat}° ಕಾಂತೀಯ ಅಕ್ಷಾಂಶಕ್ಕೆ ಸಮ. ಭಾರತದಲ್ಲಿ ದಕ್ಷಿಣದಲ್ಲಿ ನಮನ ಕಡಿಮೆ, ಉತ್ತರದಲ್ಲಿ ಹೆಚ್ಚು.",
  "t4.fridge":"ಉಕ್ಕಿನ ಬಾಗಿಲು ಫೆರೋ ಕಾಂತೀಯ, ಆದ್ದರಿಂದ ಸಣ್ಣ ಕಾಂತದ ಕ್ಷೇತ್ರ ಅದರಲ್ಲಿ ಕೇಂದ್ರೀಕೃತವಾಗಿ ಕಾಂತ ಅಂಟಿಕೊಂಡಿರುತ್ತದೆ.",
  "t4.levitate":"ಸಂದಿಗ್ಧ ತಾಪಕ್ಕಿಂತ ಕೆಳಗೆ ಅತಿವಾಹಕ ಕ್ಷೇತ್ರವನ್ನು ಹೊರಹಾಕುತ್ತದೆ (ಮೈಸ್ನರ್ ಪರಿಣಾಮ), ಆದ್ದರಿಂದ ಕಾಂತ ಕ್ಷೇತ್ರ ರೇಖೆಗಳ ಹಾಸಿಗೆಯ ಮೇಲೆ ನಿಲ್ಲುತ್ತದೆ.",
  "q1":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಭೂಮಿಯ ಕ್ಷೇತ್ರ {B} µT, ನಮನ ಕೋನ {d}°. ಸಮತಲ ಮತ್ತು ಲಂಬ ಘಟಕಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q2":"ಒಂದು ಸ್ಥಳದಲ್ಲಿ ಭೂಕ್ಷೇತ್ರದ ಸಮತಲ ಘಟಕ {BH} µT, ನಮನ ಕೋನ {d}°. ಒಟ್ಟು ಕ್ಷೇತ್ರ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಒಂದು ಸ್ಥಳದಲ್ಲಿ B_H = {BH} µT, B_V = {BV} µT. ನಮನ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q4":"ಒಂದು ಕಬ್ಬಿಣದ ತಿರುಳಿನ ಕಾಂತ ಪ್ರವೃತ್ತಿ χ = {chi}. ಒಂದು ಸುರುಳಿ ನಿರ್ವಾತದಲ್ಲಿ B₀ = {B} mT ಕ್ಷೇತ್ರ ಕೊಡುತ್ತದೆ. ಕಬ್ಬಿಣದ ಒಳಗೆ ಕ್ಷೇತ್ರ ಎಷ್ಟು?",
  "c.geoN":"ಭೌಗೋಳಿಕ ಉತ್ತರ","c.dipc":"ನಮನ ಸೂಜಿ"
 }
},
kw:{
  en:{law:["bar magnet","hysteresis","magnetisation","magnetization","magnetic intensity","angle of dip","declination","earth's magnetism","earth's magnetic field","magnetic elements","diamagnetic","paramagnetic","ferromagnetic","magnetic susceptibility","relative permeability","true north"],
    ex:{bar:["bar magnet","neutral point","magnetic field lines of a bar"],hyst:["hysteresis","retentivity","coercivity","transformer core","permanent magnet"],compass:["compass","hiker","map reading","navigation"],dip:["dip circle","dip needle"],fridge:["fridge magnet","fridge","refrigerator"],levitate:["superconductor","levitat","floating magnet","meissner"]},
    param:{B:["field"],dip:["dip"],D:["declination"]},
    mmb:["bar magnet","neutral point","hysteresis","retentivity","coercivity","magnetisation","magnetization","magnetic intensity","angle of dip","declination","diamagnetic","paramagnetic","ferromagnetic","superconductor","dip circle"],
    sup:["superconduct","perfect diamagnet","meissner"],dia:["diamagnet","bismuth"],para:["paramagnet","aluminium","aluminum"],fer:["ferromagnet","iron","steel"]},
  es:{law:["imán de barra","histéresis","imanación","intensidad magnética","ángulo de inclinación","declinación","magnetismo terrestre","campo magnético terrestre","diamagnético","paramagnético","ferromagnético","susceptibilidad magnética","permeabilidad relativa"],
    ex:{bar:["imán de barra","punto neutro"],hyst:["histéresis","remanencia","coercitividad","imán permanente"],compass:["brújula","excursión"],dip:["inclinómetro","aguja de inclinación"],fridge:["imán de nevera","nevera","refrigerador","frigorífico"],levitate:["superconductor","flota","levita"]},
    param:{B:["campo"],dip:["inclinación"],D:["declinación"]},
    mmb:["imán de barra","punto neutro","histéresis","imanación","intensidad magnética","ángulo de inclinación","declinación","diamagn","paramagn","ferromagn","superconductor"],
    sup:["superconduct","diamagnetismo perfecto","meissner"],dia:["diamagn","bismuto"],para:["paramagn","aluminio"],fer:["ferromagn","hierro","acero"]},
  hi:{law:["छड़ चुंबक","शैथिल्य","चुंबकन","चुंबकीय तीव्रता","नति कोण","दिक्पात","भू-चुंबकत्व","पृथ्वी का चुंबकत्व","प्रतिचुंबकीय","अनुचुंबकीय","लौहचुंबकीय","चुंबकीय प्रवृत्ति","आपेक्षिक चुंबकशीलता"],
    ex:{bar:["छड़ चुंबक","उदासीन बिंदु"],hyst:["शैथिल्य","धारणशीलता","निग्राहिता","स्थायी चुंबक"],compass:["कंपास","दिक्सूचक","पर्वतारोही"],dip:["नति वृत्त","नति सुई"],fridge:["फ्रिज","रेफ्रिजरेटर"],levitate:["अतिचालक","तैरता"]},
    param:{B:["क्षेत्र"],dip:["नति"],D:["दिक्पात"]},
    mmb:["छड़ चुंबक","उदासीन बिंदु","शैथिल्य","चुंबकन","नति कोण","नति वृत्त","दिक्पात","प्रतिचुंबकीय","अनुचुंबकीय","लौहचुंबकीय","अतिचालक","भू-चुंबकत्व"],
    sup:["अतिचालक"],dia:["प्रतिचुंबकीय"],para:["अनुचुंबकीय"],fer:["लौहचुंबकीय"]},
  te:{law:["దండ అయస్కాంత","హిస్టరిసిస","అయస్కాంతీకరణ","అయస్కాంత తీవ్రత","అవనతి కోణ","దిక్పాత","భూ అయస్కాంతత్వ","డయా అయస్కాంత","పారా అయస్కాంత","ఫెర్రో అయస్కాంత","అయస్కాంత ప్రవృత్తి","సాపేక్ష పారగమ్యత"],
    ex:{bar:["దండ అయస్కాంత","తటస్థ బిందు"],hyst:["హిస్టరిసిస","ధారణశీలత","నిగ్రాహకత","శాశ్వత అయస్కాంత"],compass:["దిక్సూచి","కంపాస"],dip:["అవనతి వృత్త","అవనతి సూది"],fridge:["ఫ్రిజ"],levitate:["అతివాహక","తేలే"]},
    param:{B:["క్షేత్రం"],dip:["అవనతి"],D:["దిక్పాతం"]},
    mmb:["దండ అయస్కాంత","తటస్థ బిందు","హిస్టరిసిస","అయస్కాంతీకరణ","అవనతి","దిక్పాత","డయా అయస్కాంత","పారా అయస్కాంత","ఫెర్రో అయస్కాంత","అతివాహక","భూ అయస్కాంత"],
    sup:["అతివాహక"],dia:["డయా అయస్కాంత"],para:["పారా అయస్కాంత"],fer:["ఫెర్రో అయస్కాంత"]},
  ta:{law:["சட்டக்காந்த","காந்தத் தயக்க","காந்தமாக்கல்","காந்தச் செறிவு","சரிவுக் கோண","காந்த ஒதுக்க","புவிக்காந்த","டயா காந்த","பாரா காந்த","ஃபெரோ காந்த","காந்த ஏற்புத்திறன","உட்புகுதிறன"],
    ex:{bar:["சட்டக்காந்த","நடுநிலைப் புள்ளி"],hyst:["காந்தத் தயக்க","பற்றுத்திறன்","நீக்குத்திறன்","நிலைக்காந்த"],compass:["திசைகாட்டி","மலையேறு"],dip:["சரிவு வட்ட","சரிவு ஊசி"],fridge:["குளிர்சாதனப் பெட்டி","ஃப்ரிட்ஜ"],levitate:["மீக்கடத்தி","மிதக்கும்"]},
    param:{B:["புலம்"],dip:["சரிவு"],D:["ஒதுக்கம்"]},
    mmb:["சட்டக்காந்த","நடுநிலைப் புள்ளி","காந்தத் தயக்க","காந்தமாக்கல்","சரிவுக் கோண","சரிவு வட்ட","காந்த ஒதுக்க","டயா காந்த","பாரா காந்த","ஃபெரோ காந்த","மீக்கடத்தி","புவிக்காந்த"],
    sup:["மீக்கடத்தி"],dia:["டயா காந்த"],para:["பாரா காந்த"],fer:["ஃபெரோ காந்த"]},
  kn:{law:["ದಂಡಕಾಂತ","ಶೈಥಿಲ್ಯ","ಕಾಂತೀಕರಣ","ಕಾಂತೀಯ ತೀವ್ರತೆ","ನಮನ ಕೋನ","ದಿಕ್ಪಾತ","ಭೂಕಾಂತ","ಡಯಾ ಕಾಂತೀಯ","ಪ್ಯಾರಾ ಕಾಂತೀಯ","ಫೆರೋ ಕಾಂತೀಯ","ಕಾಂತ ಪ್ರವೃತ್ತಿ","ಸಾಪೇಕ್ಷ ಪ್ರವೇಶ್ಯತೆ"],
    ex:{bar:["ದಂಡಕಾಂತ","ತಟಸ್ಥ ಬಿಂದು"],hyst:["ಶೈಥಿಲ್ಯ","ಧಾರಣಶೀಲತೆ","ನಿಗ್ರಾಹಕತೆ","ಶಾಶ್ವತ ಕಾಂತ"],compass:["ದಿಕ್ಸೂಚಿ","ಕಂಪಾಸ"],dip:["ನಮನ ವೃತ್ತ","ನಮನ ಸೂಜಿ"],fridge:["ಫ್ರಿಜ"],levitate:["ಅತಿವಾಹಕ","ತೇಲುವ"]},
    param:{B:["ಕ್ಷೇತ್ರ"],dip:["ನಮನ"],D:["ದಿಕ್ಪಾತ"]},
    mmb:["ದಂಡಕಾಂತ","ತಟಸ್ಥ ಬಿಂದು","ಶೈಥಿಲ್ಯ","ಕಾಂತೀಕರಣ","ನಮನ ಕೋನ","ನಮನ ವೃತ್ತ","ದಿಕ್ಪಾತ","ಡಯಾ ಕಾಂತೀಯ","ಪ್ಯಾರಾ ಕಾಂತೀಯ","ಫೆರೋ ಕಾಂತೀಯ","ಅತಿವಾಹಕ","ಭೂಕಾಂತ"],
    sup:["ಅತಿವಾಹಕ"],dia:["ಡಯಾ ಕಾಂತೀಯ"],para:["ಪ್ಯಾರಾ ಕಾಂತೀಯ"],fer:["ಫೆರೋ ಕಾಂತೀಯ"]}
}
});
})(window.TB);
