// Earth, Moon & Sun (day and night, seasons, Moon phases, eclipses, tides) — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md. Run teach-manifest.js after edits.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='skies', tx=TB.tr(ID);
// Models (standard school approximations): Sun's declination δ = 23.44° × sin(360° × (day − 81) ÷ 365); day length from cos H = −tan φ tan δ;
// noon Sun height = 90° − |φ − δ|; Moon lit share = (1 − cos θ) ÷ 2 with θ = 360° × age ÷ 29.53; tide strength = Moon + Sun pulls (Sun ≈ 0.46 of Moon).
const LM=29.53, TI=23.44, TAU=Math.PI*2, PH=['new','wxc','fq','wxg','full','wng','lq','wnc'];
const phk=a=>PH[Math.floor(a/LM*8+0.5)%8];
const ML=[31,28,31,30,31,30,31,31,30,31,30,31];
const dm=d=>{ d=Math.round(d); let m=0; while(m<11&&d>ML[m]){ d-=ML[m]; m++; } return [d,m]; };
const dateS=d=>{ const [dd,m]=dm(d); return dd+' '+tx('mon').split(',')[m]; };
const latS=v=>fmt(Math.abs(v),1)+'°'+(v>0.05?' '+tx('c.N'):v<-0.05?' '+tx('c.S'):'');
const hm=h=>{ h=((h%24)+24)%24; let H=Math.floor(h), M=Math.round((h-H)*60); if(M===60){ H=(H+1)%24; M=0; } return (H<10?'0':'')+H+':'+(M<10?'0':'')+M; };
const MOONEX=['phases','solar','lunar','tides'];
function stars(c){ c.fillStyle='rgba(255,255,255,0.55)'; for(let i=0;i<40;i++){ c.beginPath(); c.arc((i*157)%620+6,(i*71)%520+10,1.2,0,7); c.fill(); } }
function moonFace(c,x,y,R,a){ const k=Math.cos(TAU*a/LM), wax=a<LM/2;
  c.fillStyle='#30344d'; c.beginPath(); c.arc(x,y,R,0,TAU); c.fill(); c.fillStyle='#f3ecc8'; c.beginPath();
  if(wax){ c.arc(x,y,R,-Math.PI/2,Math.PI/2,false); c.ellipse(x,y,R*Math.abs(k),R,0,Math.PI/2,k>0?-Math.PI/2:3*Math.PI/2,k>0); }
  else { c.arc(x,y,R,Math.PI/2,3*Math.PI/2,false); c.ellipse(x,y,R*Math.abs(k),R,0,3*Math.PI/2,k>0?Math.PI/2:5*Math.PI/2,k>0); }
  c.fill(); c.strokeStyle='rgba(255,255,255,0.35)'; c.lineWidth=1.5; c.beginPath(); c.arc(x,y,R,0,TAU); c.stroke(); }
function globe(c,x,y,R,sx,sy,spin,col){ // a planet lit from the direction (sx,sy)
  c.fillStyle=col||'#2e6fb5'; c.beginPath(); c.arc(x,y,R,0,TAU); c.fill();
  c.strokeStyle='rgba(255,255,255,0.35)'; c.lineWidth=1.2; for(let i=0;i<3;i++){ const k=Math.cos(spin+i*2.1); if(k>0){ c.beginPath(); c.ellipse(x,y,R*Math.abs(Math.sin(spin+i*2.1)),R,0,0,TAU); c.stroke(); } }
  const a=Math.atan2(sy,sx); c.fillStyle='rgba(4,6,24,0.62)'; c.beginPath(); c.arc(x,y,R,a+Math.PI/2,a+3*Math.PI/2); c.closePath(); c.fill(); }
function sunAt(c,x,y,R,t){ const g=c.createRadialGradient(x,y,R*0.2,x,y,R*1.6); g.addColorStop(0,'#fff6b0'); g.addColorStop(0.6,'rgba(255,200,60,0.9)'); g.addColorStop(1,'rgba(255,170,40,0)');
  c.fillStyle=g; c.beginPath(); c.arc(x,y,R*1.6+Math.sin(t*2)*2,0,TAU); c.fill(); c.fillStyle='#ffd54f'; c.beginPath(); c.arc(x,y,R,0,TAU); c.fill(); }
function rays(c,x0,x1,y0,y1,t,n){ c.strokeStyle='rgba(255,213,79,0.55)'; c.lineWidth=2; c.setLineDash([14,12]); c.lineDashOffset=-((t*40)%26);
  for(let i=0;i<n;i++){ const y=y0+(y1-y0)*(i+0.5)/n; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); } c.setLineDash([]); c.lineDashOffset=0; }
function panel(c,y,h){ c.fillStyle=THEME.panel; rr(c,636,y,316,h,12); c.fill(); }
TB.topic({
id:ID, subj:'phy', tab:'earth', ord:18.1, short:'h = 90° − |φ − δ|',
hint:['angle'],
route:[{kw:'sk',s:12}],
formula:'h = 90° − |φ − δ|',
params:{ day:{l:'p.day',u:'',min:1,max:365,step:1}, lat:{l:'p.lat',u:'°',min:-66,max:66,step:1}, age:{l:'p.age',u:'',min:0,max:29.5,step:0.5} },
examples:[
  {id:'sunrise',set:{day:172,lat:17,age:5}},
  {id:'seasons',set:{day:355,lat:40,age:10}},
  {id:'phases',set:{day:100,lat:28,age:7}},
  {id:'solar',set:{day:80,lat:20,age:0}},
  {id:'lunar',set:{day:260,lat:13,age:15}},
  {id:'tides',set:{day:200,lat:19,age:14.5}}
],
calc(p){ const d=clamp(+p.day||1,1,365), lat=clamp(+p.lat||0,-66,66), a=clamp(+p.age||0,0,29.5);
  const dec=TI*Math.sin(TAU*(d-81)/365), x=-Math.tan(lat*RAD)*Math.tan(dec*RAD), len=2*Math.acos(clamp(x,-1,1))/RAD/15;
  const alt=90-Math.abs(lat-dec), th=TAU*a/LM, lit=(1-Math.cos(th))/2*100, amp=Math.sqrt(1+0.2116+0.92*Math.cos(2*th));
  const toFull=((LM/2-a)%LM+LM)%LM, toNew=((LM-a)%LM+LM)%LM, dn=Math.min(a,LM-a);
  return {d,lat,a,dec,len,alt,th,lit,amp,range:1.6*amp,toFull,toNew,solar:dn<=1.2,lunar:Math.abs(a-LM/2)<=1.2,ph:phk(a),spread:1/Math.sin(Math.max(alt,1)*RAD)}; },
vals(p,r,ex){ return [[tx('p.day'),fmt(r.d)+' ('+dateS(r.d)+')'],[tx('p.lat'),latS(r.lat)],[tx('v.dec'),latS(r.dec)],[tx('v.len'),fmt(r.len,1)+' h'],[tx('v.alt'),fmt(r.alt,1)+'°'],
  [tx('p.age'),fmt(r.a,1)],[tx('v.lit'),fmt(r.lit)+' % · '+tx('ph.'+r.ph)],[tx('v.ecl'),tx(r.solar?'c.solar':r.lunar?'c.lunar':'c.none')],[tx('v.tide'),fmt(r.range,1)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], f1=v=>fmt(v,1), id=ex.id, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(!MOONEX.includes(id)){ const date=dateS(r.d), lat=latS(r.lat), dec=latS(r.dec), gap=f1(Math.abs(r.lat-r.dec)), L=f1(r.len), alt=f1(r.alt), day=fmt(r.d), sea=id==='seasons';
    out.push(S(sea?'seas1':'sun1',{date,day,lat}));
    out.push(S(sea?'seas2':'sun2'));
    out.push(S('noon',{dec,gap,alt}));
    const kind=r.len>12.2?'Long':r.len<11.8?'Short':'Eq';
    out.push(sea?S('seas'+kind,{L,sp:f1(r.spread)}):S('sun'+kind,{L,n:f1(24-r.len)}));
    out.push(S('sunTry'));
    return out; }
  const a=f1(r.a), lit=r.lit<0.05?S('almost0'):fmt(r.lit), ph=tx('ph.'+r.ph), newNow=r.a<0.3||r.a>LM-0.3, fullNow=Math.abs(r.a-LM/2)<0.3, wax=r.a<LM/2;
  const when=newNow?S('whenNew',{t:f1(r.toFull)}):fullNow?S('whenFull',{t:f1(r.toNew)}):S('whenBoth',{f:f1(r.toFull),n:f1(r.toNew)});
  if(id==='phases'){
    out.push(S('ph1',{a,lit,ph}));
    out.push(S('ph2'));
    out.push(newNow||fullNow?when:S(wax?'waxing':'waning')+' '+when);
    out.push(S('phTry')); }
  else if(id==='solar'||id==='lunar'){ const sol=id==='solar', yes=sol?r.solar:r.lunar, k=sol?'sol':'lun';
    out.push(S(k+'1',{a,ph}));
    out.push(S(k+'2'));
    out.push(yes?S(k+'Yes'):S(k+'No')+' '+when);
    out.push(S(k+'Safe'));
    out.push(S(k+'Try')); }
  else { const kind=r.amp>1.2?'spring':r.amp<0.8?'neap':'medium';
    out.push(S('tide1',{a,ph,R:f1(r.range)}));
    out.push(S('tide2'));
    out.push(S(kind));
    out.push(S('tideTry')); }
  return out; },
talk(p,r,ex){ const m=MOONEX.includes(ex.id);
  return [m?tx('t1m',{a:fmt(r.a,1),lit:fmt(r.lit),ph:tx('ph.'+r.ph),f:fmt(r.toFull,1),n:fmt(r.toNew,1)}):tx('t1s',{d:fmt(r.d),date:dateS(r.d),dec:latS(r.dec),lat:latS(r.lat),h:fmt(r.len,1),alt:fmt(r.alt,1)}),
    tx('t2.'+ex.id),tx('t3.'+ex.id),tx('t4.'+ex.id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, fin=t>=999, T=fin?0:t;
  sky(c,W,H,'#060a20','#121a44'); stars(c);
  const RO=[tx('p.day')+': '+fmt(r.d)+' ('+dateS(r.d)+')'];
  if(id==='sunrise'){
    const X0=16,Y0=64,MW=600,MH=360, sl=fin?0:-(((T*30)%360+360)%360)+ (T*30%360>180?360:0);
    const sd=Math.sin(r.dec*RAD), cd=Math.cos(r.dec*RAD), X=l=>X0+(l+180)/360*MW, Y=b=>Y0+(90-b)/180*MH;
    c.fillStyle='#1d5d93'; c.fillRect(X0,Y0,MW,MH);
    c.fillStyle='#3d8b4f'; [[-100,45,30,22],[-60,-15,18,30],[15,8,22,35],[80,40,45,20],[135,-25,16,12]].forEach(([l,b,w,h])=>{ c.beginPath(); c.ellipse(X(l),Y(b),w/360*MW,h/180*MH,0.3,0,TAU); c.fill(); });
    c.fillStyle='rgba(3,5,22,0.66)'; c.beginPath();
    for(let i=0;i<48;i++) for(let j=0;j<24;j++){ const lo=-180+7.5*(i+0.5), la=(90-7.5*(j+0.5))*RAD, s=Math.sin(la)*sd+Math.cos(la)*cd*Math.cos((lo-sl)*RAD); if(s<0) c.rect(X0+i*MW/48,Y0+j*MH/24,MW/48+0.5,MH/24+0.5); }
    c.fill();
    c.strokeStyle='rgba(255,255,255,0.4)'; c.lineWidth=1; c.beginPath(); c.moveTo(X0,Y(0)); c.lineTo(X0+MW,Y(0)); c.stroke();
    c.setLineDash([6,6]); [TI,-TI].forEach(b=>{ c.beginPath(); c.moveTo(X0,Y(b)); c.lineTo(X0+MW,Y(b)); c.stroke(); }); c.setLineDash([]);
    c.strokeStyle=THEME.gold; c.lineWidth=2.5; c.beginPath(); c.moveTo(X0,Y(r.lat)); c.lineTo(X0+MW,Y(r.lat)); c.stroke();
    sunAt(c,X(sl),Y(r.dec),12,T);
    c.fillStyle='#ff5252'; c.beginPath(); c.arc(X(0),Y(r.lat),8,0,TAU); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.stroke();
    label(c,tx('c.place'),X(0),Y(r.lat)+(r.lat>-40?24:-24),THEME.gold,14);
    label(c,tx('c.sunover'),X(sl),Y(r.dec)-(r.dec>-10?28:-28),THEME.gold,13);
    label(c,tx('c.eq'),X0+50,Y(0)-12,THEME.muted,12);
    label(c,tx('c.day'),X(sl),Y0+MH+22,THEME.gold,14); label(c,tx('c.night'),X(sl+(sl<0?180:-180)),Y0+MH+22,THEME.vel,14);
    const lt=12-sl/15, rise=12-r.len/2, set=12+r.len/2;
    RO.push(tx('c.time',{t:hm(lt)}),'δ = '+latS(r.dec),tx('c.daylen',{h:fmt(r.len,1)}));
    panel(c,190,250); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.rise',{a:hm(rise),b:hm(set)}),794,220,300);
    const bx=652,bw=284,by=250; c.fillStyle='#1b2450'; rr(c,bx,by,bw,28,8); c.fill(); c.fillStyle='#ffd54f'; if(r.len>0.05) { rr(c,bx+bw*rise/24,by,Math.max(4,bw*r.len/24),28,8); c.fill(); }
    const mk=bx+bw*(((lt%24)+24)%24)/24; c.fillStyle='#ff5252'; c.fillRect(mk-2,by-6,4,40);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; ['00','06','12','18','24'].forEach((s,i)=>c.fillText(s,bx+bw*i/4,by+48));
    c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.fillText(tx('c.noon',{h:fmt(r.alt,1)}),794,340,300); c.fillText(tx('c.daylen',{h:fmt(r.len,1)}),794,372,300);
    c.fillStyle=THEME.muted; c.font='700 12px '+CF; c.fillText(tx('c.spin'),794,410,300);
  } else if(id==='seasons'){
    const cx=320,cy=290,rx=240,ry=110, ps=Math.PI+TAU*(r.d-172)/365, ex2=cx+rx*Math.cos(ps), ey=cy-ry*Math.sin(ps);
    c.strokeStyle='rgba(255,255,255,0.3)'; c.lineWidth=1.5; c.setLineDash([5,6]); c.beginPath(); c.ellipse(cx,cy,rx,ry,0,0,TAU); c.stroke(); c.setLineDash([]);
    sunAt(c,cx,cy,30,T);
    [[172,'c.sol'],[266,'c.equi'],[355,'c.sol'],[80,'c.equi']].forEach(([d,k])=>{ const a=Math.PI+TAU*(d-172)/365, x=cx+(rx+4)*Math.cos(a), y=cy-(ry+4)*Math.sin(a);
      c.fillStyle=THEME.gold; c.beginPath(); c.arc(x,y,4,0,TAU); c.fill(); const sd=Math.abs(Math.cos(a))>0.5; label(c,dateS(d)+' · '+tx(k),sd?x-Math.sign(Math.cos(a))*40:x,sd?y+44:cy-(ry+30)*Math.sin(a),THEME.gold,12); });
    globe(c,ex2,ey,24,cx-ex2,cy-ey,T*3);
    const ax=Math.sin(TI*RAD)*42, ay=Math.cos(TI*RAD)*42; c.strokeStyle='#fff'; c.lineWidth=2.5; c.beginPath(); c.moveTo(ex2-ax,ey+ay); c.lineTo(ex2+ax,ey-ay); c.stroke();
    RO.push('δ = '+latS(r.dec),tx('c.daylen',{h:fmt(r.len,1)}),tx('c.noon',{h:fmt(r.alt,1)}));
    panel(c,150,370); const gx=652,gy=440,ox=820, A=Math.max(r.alt,0.5)*RAD;
    c.fillStyle='#5d7d3a'; c.fillRect(gx,gy,284,10);
    const bw=40, w=Math.min(bw/Math.sin(A),260); c.fillStyle='rgba(255,213,79,0.45)'; c.fillRect(ox-w/2,gy-4,w,8);
    const L=170, dx=-Math.cos(A)*L, dy=-Math.sin(A)*L, nx=Math.sin(A)*bw/2, ny=-Math.cos(A)*bw/2;
    c.fillStyle='rgba(255,213,79,0.25)'; c.beginPath(); c.moveTo(ox-w/2,gy); c.lineTo(ox-w/2+dx,gy+dy); c.lineTo(ox+w/2+dx,gy+dy); c.lineTo(ox+w/2,gy); c.closePath(); c.fill();
    const k=fin?1:clamp((T%4)/2,0,1); arrow(c,ox+dx,gy+dy,ox+dx*(1-k)+(k>0?0:1),gy+dy*(1-k),'#ffd54f',null,3);
    sunAt(c,clamp(ox+dx*1.1,660,930),clamp(gy+dy*1.1,180,430),14,T);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.arc(ox,gy,46,Math.PI,Math.PI+A,false); c.stroke();
    label(c,fmt(r.alt,1)+'°',ox-70,gy-26,THEME.gold,14);
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.noon',{h:fmt(r.alt,1)}),794,176,300);
    c.fillText(tx('c.spread',{w:fmt(r.spread,1)}),794,200,300); c.fillText(tx('c.axis'),794,224,300);
  } else if(id==='tides'){
    const Ex=300,Ey=280, ph=Math.PI+r.th, mx=Ex+210*Math.cos(ph), my=Ey-210*Math.sin(ph);
    rays(c,0,120,120,440,T,7); sunAt(c,-30,280,80,T);
    c.strokeStyle='rgba(255,255,255,0.25)'; c.setLineDash([4,6]); c.beginPath(); c.arc(Ex,Ey,210,0,TAU); c.stroke(); c.setLineDash([]);
    c.fillStyle='#3a8fd6'; c.beginPath(); c.ellipse(Ex,Ey,70+16*r.amp,70-4*r.amp,-ph,0,TAU); c.fill();
    globe(c,Ex,Ey,62,-1,0,T*1.2,'#4f8a3c');
    const sp=T*1.2; c.fillStyle='#ff5252'; c.beginPath(); c.arc(Ex+64*Math.cos(sp),Ey-64*Math.sin(sp),6,0,TAU); c.fill();
    moonFace(c,mx,my,18,r.a);
    label(c,tx('c.moon'),mx,my+(my>Ey?32:-32),THEME.ink,13); label(c,tx(r.amp>1.2?'c.spring':r.amp<0.8?'c.neap':'c.mid'),Ex,Ey+120,THEME.vel,14);
    RO.push(tx('p.age')+': '+fmt(r.a,1),tx('c.range',{r:fmt(r.range,1)}));
    panel(c,150,370); const by0=430, k=36, lv=by0-110-(r.range/2)*k*Math.cos(TAU*T/6);
    c.fillStyle='rgba(40,120,200,0.85)'; c.fillRect(652,lv,284,by0+60-lv);
    c.fillStyle='#d9b76e'; c.beginPath(); c.moveTo(652,by0+60); c.lineTo(652,by0+20); c.lineTo(936,by0-170); c.lineTo(936,by0+60); c.closePath(); c.fill();
    const hy=by0-110-(r.range/2)*k, ly=by0-110+(r.range/2)*k; c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.setLineDash([5,5]);
    [hy,ly].forEach(y=>{ c.beginPath(); c.moveTo(660,y); c.lineTo(928,y); c.stroke(); }); c.setLineDash([]);
    label(c,tx('c.hi'),720,hy-14,THEME.ink,13); label(c,tx('c.lo'),720,ly+14,THEME.ink,13); label(c,tx('c.range',{r:fmt(r.range,1)}),860,(hy+ly)/2,THEME.gold,13);
  } else { // phases, solar, lunar: view from above, Sun on the left
    const ecl=id!=='phases', Ex=ecl?430:320, Ey=280, R=ecl?150:170, ph=Math.PI+r.th, mx=Ex+R*Math.cos(ph), my=Ey-R*Math.sin(ph), Re=ecl?44:34;
    rays(c,0,ecl?250:150,90,470,T,8); sunAt(c,ecl?-40:-30,280,ecl?110:80,T);
    c.strokeStyle='rgba(255,255,255,0.28)'; c.setLineDash([4,6]); c.beginPath(); c.arc(Ex,Ey,R,0,TAU); c.stroke(); c.setLineDash([]);
    if(ecl){ c.fillStyle='rgba(0,0,0,0.55)'; c.beginPath(); c.moveTo(Ex,Ey-Re); c.lineTo(Ex+420,Ey); c.lineTo(Ex,Ey+Re); c.closePath(); c.fill();
      c.fillStyle='rgba(0,0,0,0.5)'; c.beginPath(); c.moveTo(mx,my-14); c.lineTo(mx+175,my); c.lineTo(mx,my+14); c.closePath(); c.fill();
      label(c,tx('c.shadow'),Ex+96,Ey+70,THEME.muted,12); }
    else for(let i=0;i<8;i++){ const a=Math.PI+i*TAU/8; c.fillStyle='rgba(255,255,255,0.18)'; c.beginPath(); c.arc(Ex+R*Math.cos(a),Ey-R*Math.sin(a),7,0,TAU); c.fill(); }
    globe(c,Ex,Ey,Re,-1,0,T*2);
    if(id==='solar'&&r.solar){ c.fillStyle='rgba(0,0,0,0.85)'; c.beginPath(); c.arc(Ex-Re*0.75,clamp(my,Ey-Re*0.6,Ey+Re*0.6),7,0,TAU); c.fill(); }
    const red=id==='lunar'&&r.lunar; c.fillStyle=red?'#b5502e':'#e9e4cc'; c.beginPath(); c.arc(mx,my,ecl?14:16,0,TAU); c.fill();
    if(!red){ c.fillStyle='rgba(4,6,24,0.7)'; c.beginPath(); c.arc(mx,my,ecl?14:16,-Math.PI/2,Math.PI/2); c.closePath(); c.fill(); }
    const da=fin?0:(T*0.4)%1; c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(Ex,Ey,R+12,-ph-0.5-da*0.2,-ph-0.1-da*0.2,false); c.stroke();
    label(c,tx('c.moon'),mx,my+(my>Ey?30:-30),THEME.ink,13); label(c,tx('c.earth'),Ex,Ey+Re+20,THEME.ink,13); label(c,tx('c.light'),70,70,THEME.gold,13);
    RO.push(tx('p.age')+': '+fmt(r.a,1),tx('v.lit')+': '+fmt(r.lit)+' %');
    panel(c,150,370); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.view'),794,176,300);
    const fx=794, fy=320;
    if(id==='phases'){ moonFace(c,fx,fy,92,r.a); label(c,tx('ph.'+r.ph),fx,fy+120,THEME.gold,15); }
    else if(id==='solar'){ const s=r.a<LM/2?r.a:r.a-LM, off=s*88; sunAt(c,fx,fy,62,T); c.fillStyle='#14182e'; c.beginPath(); c.arc(fx+off,fy,64,0,TAU); c.fill();
      label(c,tx(r.solar?'c.solar':'c.none'),fx,fy+120,r.solar?THEME.force:THEME.muted,15); }
    else { const off=(r.a-LM/2)*88; c.save(); c.beginPath(); c.arc(fx,fy,62,0,TAU); c.clip(); c.fillStyle=r.lunar?'#c0663c':'#efe9d0'; c.fillRect(fx-70,fy-70,140,140);
      c.fillStyle='rgba(20,10,10,0.55)'; c.beginPath(); c.arc(fx+off,fy,120,0,TAU); c.fill(); c.restore(); c.strokeStyle='rgba(255,255,255,0.4)'; c.beginPath(); c.arc(fx,fy,62,0,TAU); c.stroke();
      label(c,tx(r.lunar?'c.lunar':'c.none'),fx,fy+120,r.lunar?THEME.force:THEME.muted,15); }
  }
  label(c,tx('c.scale'),90,H-18,THEME.muted,12);
  readout(c,RO,640,12);
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:fmt(r.d),lat:fmt(r.lat),a:fmt(r.a,1)}),steps:[`δ = 23.4° × sin(360° × (${fmt(r.d)} − 81) ÷ 365) = ${fmt(r.dec,1)}°`,`h = 90° − |${fmt(r.lat)} − (${fmt(r.dec,1)})| = ${fmt(r.alt,1)}°`,
    `(1 − cos(360° × ${fmt(r.a,1)} ÷ 29.5)) ÷ 2 = ${fmt(r.lit)} %`],ans:tx('a1',{dec:fmt(r.dec,1),h:fmt(r.alt,1),lit:fmt(r.lit)})};
  const P2=pick([[7,'lq'],[15,'new'],[22,'fq'],[4,'wng'],[11,'wnc']]), s2=14.8+P2[0], a2=s2>LM?s2-LM:s2;
  const q2={q:tx('q2',{n:P2[0]}),steps:[tx('s2a',{n:P2[0],s:fmt(s2,1)}),tx('s2b',{s:fmt(s2,1),a:fmt(a2,1)})],ans:tx('ph.'+P2[1])};
  const L=pick([13,17,23,28,35,40]), A=90-Math.abs(L-23.4), B=90-L-23.4;
  const q3={q:tx('q3',{L}),steps:[tx('s3a',{L,a:fmt(A,1)}),tx('s3b',{L,b:fmt(B,1)})],ans:tx('a3',{a:fmt(A,1),b:fmt(B,1)})};
  const y=pick([2,3,5,10]);
  const q4={q:tx('q4',{y}),steps:[tx('s4a'),tx('s4b'),tx('s4c',{y,z:y*11})],ans:tx('a4',{y,z:y*11})};
  const Y=pick([2024,2028,2100,2000,1900,2026]), leap=(Y%4===0&&Y%100!==0)||Y%400===0;
  const q5={q:tx('q5',{Y}),steps:[tx('s5a'),`${Y} ÷ 4 = ${fmt(Y/4,2)} · ${Y} ÷ 100 = ${fmt(Y/100,2)} · ${Y} ÷ 400 = ${fmt(Y/400,2)}`],ans:tx(leap?'a5y':'a5n',{Y})};
  return [cur,q2,q3,q4,q5];
},
// "17° N" / "latitude 17" → latitude; "day 172" (or any 30–366) → day of the year; "7 days old" / "moon 7" → Moon's age
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase();
  nums.forEach(n=>{ if(n.kind==='used') return; const m=raw.slice(n.at).match(/^-?\d+(?:\.\d+)?/), a=raw.slice(n.at+(m?m[0].length:0)).trim(), b=raw.slice(Math.max(0,n.at-24),n.at);
    if(n.kind==='angle'||/(latitud|अक्षांश|అక్షాంశ|அட்ச|ಅಕ್ಷಾಂಶ)\S*\s*$/.test(b)){ const s=/^(°|degrees?|grados?)?\s*(s\b|south|sur\b|दक्षिण|దక్షిణ|தெற்|ದಕ್ಷಿಣ)/.test(a)?-1:1; setP('lat',s*Math.abs(n.v),tx('p.lat')+' = '+latS(s*Math.abs(n.v))); n.kind='used'; return; }
    if(n.kind) return;
    if(n.v>29.5&&n.v<=366){ setP('day',n.v,tx('p.day')+' = '+fmt(n.v)+' ('+dateS(clamp(n.v,1,365))+')'); n.kind='used'; return; }
    if(n.v>=0&&n.v<=29.5&&(/^(days?|días?|दिन|రోజు|நாள்|நாட்|ದಿನ)/.test(a)||/(moon|luna|चाँद|चंद्र|చంద్ర|நில|சந்திர|ಚಂದ್ರ)\S*\s*$/.test(b))){ setP('age',n.v); n.kind='used'; } }); },
tests:[
  ["en","sunrise, sunset and day length on day 172 at latitude 17° n","sunrise",{"day":172,"lat":17}],
  ["en","why do we have seasons? winter solstice, day 355, latitude 40° n","seasons",{"day":355,"lat":40}],
  ["en","phases of the moon: the moon is 7 days old","phases",{"age":7}],
  ["en","solar eclipse at new moon, moon 0 days old","solar",{"age":0}],
  ["en","lunar eclipse at full moon, moon 15 days old","lunar",{"age":15}],
  ["en","spring tide and neap tide at the beach, moon 14.5 days old","tides",{"age":14.5}],
  ["en","day and night at 35° s on day 200","sunrise",{"lat":-35,"day":200}],
  ["es","fases de la luna: la luna tiene 7 días","phases",{"age":7}],
  ["es","eclipse solar en luna nueva, luna de 0 días","solar",{"age":0}],
  ["hi","सूर्य ग्रहण अमावस्या को, चाँद 0 दिन का","solar",{"age":0}],
  ["hi","ऋतुएँ क्यों बदलती हैं: दिन 355, अक्षांश 28°","seasons",{"day":355,"lat":28}],
  ["te","ఋతువులు ఎందుకు మారతాయి: రోజు 172, అక్షాంశం 17°","seasons",{"day":172,"lat":17}],
  ["te","చంద్రుని కళలు: చంద్రుడు 7 రోజుల వయసు","phases",{"age":7}],
  ["ta","சந்திர கிரகணம்: பௌர்ணமி நிலவு 15 நாள்","lunar",{"age":15}],
  ["ta","சூரிய உதயம், பகல் நீளம்: நாள் 172, அட்சரேகை 13°","sunrise",{"day":172,"lat":13}],
  ["kn","ಸಮುದ್ರದ ಉಬ್ಬರ ಇಳಿತ, ಚಂದ್ರ 14.5 ದಿನ","tides",{"age":14.5}],
  ["kn","ಚಂದ್ರನ ಕಲೆಗಳು: ಚಂದ್ರ 7 ದಿನ","phases",{"age":7}]
],
i18n:{
 en:{
   "sw.seas1":"It is {date} (day {day} of the year). You live at latitude {lat} (latitude: how far north or south of the equator you are).","sw.sun1":"On {date} (day {day} of the year) you watch the Sun rise and set at latitude {lat} (latitude: how far north or south of the equator you are).","sw.seas2":"Earth's axis (the line it spins around) is <b>tilted</b> 23.4°. Through the year, first one half of Earth leans toward the Sun, then the other: that makes the <b>seasons</b>.","sw.sun2":"Earth <b>spins</b> once every 24 hours: the half facing the Sun has day, the other half night. Earth's tilt makes summer days longer and winter days shorter.","sw.noon":"Today the noon Sun is straight overhead at latitude {dec}. You are {gap}° away from that, so your noon Sun height is 90 − {gap} = <b>{alt}°</b> above the horizon.","sw.seasLong":"Daylight lasts <b>{L} hours</b>, longer than the night, like summer. A high Sun heats more, because its light lands on a small patch. Here each sunbeam is spread over {sp} times the area of an overhead Sun.","sw.seasShort":"Daylight lasts <b>{L} hours</b>, shorter than the night, like winter. A high Sun heats more, because its light lands on a small patch. Here each sunbeam is spread over {sp} times the area of an overhead Sun.","sw.seasEq":"Daylight lasts <b>{L} hours</b>, about the same as the night, like at an equinox (day and night equal). A high Sun heats more, because its light lands on a small patch. Here each sunbeam is spread over {sp} times the area of an overhead Sun.","sw.sunLong":"Daylight lasts <b>{L} hours</b>, so night lasts 24 − {L} = {n} hours. The day is longer than the night, like summer.","sw.sunShort":"Daylight lasts <b>{L} hours</b>, so night lasts 24 − {L} = {n} hours. The day is shorter than the night, like winter.","sw.sunEq":"Daylight lasts <b>{L} hours</b>, so night lasts 24 − {L} = {n} hours. The day is about the same as the night, like at an equinox (day and night equal).","sw.sunTry":"Try it: move the day of the year slider and watch the gold \"Sun overhead\" line and the daylight hours change.","sw.almost0":"almost 0","sw.whenNew":"It is new moon right now; full moon comes in {t} days.","sw.whenFull":"It is full moon right now; new moon comes in {t} days.","sw.whenBoth":"Full moon comes in {f} days and new moon in {n} days.","sw.ph1":"The Moon is {a} days old (days since the last new moon). Tonight {lit} % of the disc we see is lit: a <b>{ph}</b>.","sw.ph2":"The Sun always lights <b>half</b> of the Moon. As the Moon goes round Earth in 29.5 days, we see more or less of that lit half. Earth's shadow does not cause phases.","sw.waxing":"The lit part is growing each night (<b>waxing</b>).","sw.waning":"The lit part is shrinking each night (<b>waning</b>).","sw.phTry":"Try it: move the Moon's age slider and watch the Moon picture and its phase name change.","sw.sol1":"The Moon is {a} days old (days since the last new moon). Could the Sun be hidden today? ({ph})","sw.lun1":"The Moon is {a} days old (days since the last new moon). Could the Moon go dark and red tonight? ({ph})","sw.sol2":"A <b>solar eclipse</b> happens when the Moon passes exactly between the Sun and Earth, so the Moon's shadow falls on Earth. That can only happen near <b>new moon</b>.","sw.lun2":"A <b>lunar eclipse</b> happens when Earth is exactly between the Sun and the Moon, so the Moon moves through Earth's shadow. That can only happen near <b>full moon</b>.","sw.solYes":"Here the Moon is close to new moon, so the three can line up: the board shows a solar eclipse. It does not happen every month, because the Moon's path is tilted a little.","sw.lunYes":"Here the Moon is close to full moon, so the three can line up: the board shows a lunar eclipse. It does not happen every month, because the Moon's path is tilted a little.","sw.solNo":"Here the Moon is not near new moon, so Sun, Earth and Moon are not in a line: <b>no eclipse</b> now.","sw.lunNo":"Here the Moon is not near full moon, so Sun, Earth and Moon are not in a line: <b>no eclipse</b> now.","sw.solSafe":"Safety: never look at the Sun, even during an eclipse. Use certified eclipse glasses or a pinhole projector.","sw.lunSafe":"A lunar eclipse is safe to watch with bare eyes.","sw.solTry":"Try it: move the Moon's age slider to 0 and watch the label under the Moon change to \"solar eclipse\".","sw.lunTry":"Try it: move the Moon's age slider to 15 and watch the label under the Moon change to \"lunar eclipse\".","sw.tide1":"At the beach, the sea rises and falls twice a day. The Moon is {a} days old ({ph}), and the tide range (gap between high and low water) is about <b>{R} m</b> (metres).","sw.tide2":"The Moon's pull stretches the oceans into two <b>bulges</b>. Earth turns under them, so we get two high tides a day. The Sun pulls too, a bit less than half as much.","sw.spring":"Near new or full moon the Sun and Moon pull in a line and help each other: a big <b>spring tide</b>.","sw.neap":"Near a half moon the Sun and Moon pull at right angles and partly cancel: a small <b>neap tide</b>.","sw.medium":"The Sun and Moon are partly lined up, so this is a <b>medium tide</b>: between the biggest (spring) and smallest (neap) tides.","sw.tideTry":"Try it: move the Moon's age slider to 7 (half moon) and then to 15 (full moon), and watch the tide range change.",
  "name":"Earth, Moon & Sun: Day and Night, Seasons, Phases, Eclipses",
  "fsub":"h = noon Sun height, φ = your latitude, δ = latitude where the noon Sun is overhead (+23.4° on 21 June, −23.4° on 21 December)",
  "idea":"Earth spins once a day, so half of it has day and half has night. It goes round the Sun once a year with its axis tilted 23.4°, which gives the seasons. The Moon goes round Earth every 29.5 days: we see different parts of its sunlit half (phases), and when Sun, Earth and Moon line up exactly, a shadow makes an eclipse.",
  "p.day":"day of the year","p.lat":"latitude","p.age":"Moon's age (days)",
  "ex.sunrise":"🌅 Sunrise, sunset & day length","ex.seasons":"☀️ Why we have seasons","ex.phases":"🌓 Phases of the Moon","ex.solar":"🌑 Solar eclipse","ex.lunar":"🌕 Lunar eclipse","ex.tides":"🌊 Tides at the beach",
  "v.dec":"noon Sun overhead at","v.len":"daylight","v.alt":"noon Sun height","v.lit":"Moon lit","v.ecl":"eclipse","v.tide":"tide range (typical beach)",
  "ph.new":"new moon","ph.wxc":"waxing crescent","ph.fq":"first quarter","ph.wxg":"waxing gibbous","ph.full":"full moon","ph.wng":"waning gibbous","ph.lq":"last quarter","ph.wnc":"waning crescent",
  "mon":"Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec",
  "t1s":"Day {d} ({date}): the noon Sun is overhead at {dec}. At latitude {lat}, daylight lasts {h} h and the noon Sun stands {alt}° above the horizon.",
  "t1m":"The Moon is {a} days old: {lit} % of the disc we see is lit ({ph}). Full moon in {f} days, new moon in {n} days.",
  "t2.sunrise":"Why: Earth spins from west to east once in 24 hours, so the Sun seems to rise in the east and set in the west. Only the half of Earth facing the Sun has day; the line between day and night sweeps round the globe.",
  "t3.sunrise":"Ask: move the latitude to 66°. Why does summer daylight get so long near the poles, and what happens there in winter?",
  "t4.sunrise":"India keeps one clock time (82.5° E), yet the Sun rises about two hours earlier in Arunachal Pradesh than in Gujarat. The USA uses several time zones for the same reason.",
  "t2.seasons":"Why: the axis stays tilted 23.4° the same way all year. When your hemisphere leans toward the Sun, sunlight falls more steeply (more energy on each square metre) and days are longer: summer. Distance is not the cause: Earth is closest to the Sun in early January.",
  "t3.seasons":"Ask: on which two days is daylight about 12 h everywhere? (The equinoxes, about 20 March and 23 September.) Where is the noon Sun overhead on 21 June? (Tropic of Cancer, 23.4° N.)",
  "t4.seasons":"The June and December solstices and the two equinoxes were tracked by ancient sky-watchers. Aryabhata (born 476 CE) calculated the length of the year; Uttarayan, the Sun's northward journey after the December solstice, is linked to festivals such as Makar Sankranti.",
  "t2.phases":"Why: the Sun always lights half of the Moon. As the Moon goes round Earth we see more or less of that lit half. Phases are NOT caused by Earth's shadow.",
  "t3.phases":"Ask: a thin crescent is in the west just after sunset. Is the Moon waxing or waning? What will it look like one week later?",
  "t4.phases":"A lunar month is 29.5 days, so 12 lunar months make 354 days, 11 days fewer than a solar year. A purely lunar calendar (such as the Hijri calendar) drifts through the seasons; Indian lunisolar calendars add an extra month (adhik maas) about every 2.7 years. A solar calendar adds a leap day every 4 years.",
  "t2.solar":"Why: at new moon the Moon is between the Sun and Earth. Its shadow is small, so a total solar eclipse is seen only along a narrow path on Earth.",
  "t3.solar":"Ask: why is there no solar eclipse at every new moon? (The Moon's orbit is tilted about 5°, so its shadow usually passes above or below Earth.)",
  "t4.solar":"Never look at the Sun directly, even during an eclipse: use certified eclipse glasses or a pinhole projector. Aryabhata explained eclipses with the shadows of Earth and Moon.",
  "t2.lunar":"Why: at full moon Earth is between the Sun and the Moon. When they line up, the Moon moves through Earth's shadow. Sunlight bent through Earth's air makes the Moon look red-orange.",
  "t3.lunar":"Ask: who can see a lunar eclipse — a narrow strip of Earth, or everyone on the night side? Why?",
  "t4.lunar":"A lunar eclipse is safe to watch with bare eyes. The curved edge of Earth's shadow on the Moon was early evidence that Earth is round.",
  "t2.tides":"Why: the Moon pulls the near side of Earth more strongly than the far side, so the oceans are stretched into two bulges. Earth turns under them, giving two high tides a day, about 12 h 25 min apart.",
  "t3.tides":"Ask: why are tides biggest near new and full moon (spring tides) and smallest at the quarters (neap tides)?",
  "t4.tides":"Fishers and ports use tide tables. The Gulf of Khambhat in India and the Bay of Fundy in Canada have some of the largest tidal ranges; tidal power stations use this rise and fall.",
  "q1":"On the board: day {d}, latitude {lat}°, Moon {a} days old. Find δ (where the noon Sun is overhead), the noon Sun height and the lit share of the Moon.",
  "a1":"δ = {dec}°, noon Sun height = {h}°, Moon lit {lit} %",
  "q2":"Tonight is full moon. Which phase will we see {n} days later?",
  "s2a":"Full moon is 14.8 days old. After {n} days the Moon is 14.8 + {n} = {s} days old",
  "s2b":"One cycle is 29.5 days: {s} days old means {a} days into the cycle; compare with the phase list",
  "q3":"At latitude {L}° N, how high is the noon Sun on 21 June and on 21 December?",
  "s3a":"21 June: δ = +23.4°, height = 90° − |{L} − 23.4| = {a}°",
  "s3b":"21 December: δ = −23.4°, height = 90° − ({L} + 23.4) = {b}°",
  "a3":"{a}° in June, {b}° in December",
  "q4":"A lunar year is 12 months of 29.5 days. How many days shorter is it than a 365-day solar year, and how far does a festival on a purely lunar calendar move in {y} years?",
  "s4a":"Lunar year = 12 × 29.5 = 354 days",
  "s4b":"365 − 354 = 11 days each year",
  "s4c":"{y} × 11 = {z} days earlier",
  "a4":"11 days a year, so {z} days earlier after {y} years",
  "q5":"Earth takes 365.2422 days to go round the Sun. Is {Y} a leap year?",
  "s5a":"Rule: a year divisible by 4 is a leap year, but a century year must also be divisible by 400",
  "a5y":"Yes: {Y} is a leap year (366 days)","a5n":"No: {Y} has 365 days",
  "c.day":"day","c.night":"night","c.sunover":"Sun overhead","c.place":"your place","c.eq":"equator","c.time":"local time {t}","c.rise":"sunrise {a} · sunset {b}",
  "c.daylen":"daylight {h} h","c.noon":"noon Sun {h}° high","c.spin":"Earth spins once in 24 h","c.sol":"solstice","c.equi":"equinox","c.axis":"axis tilted 23.4°",
  "c.spread":"same sunbeam spread × {w}","c.moon":"Moon","c.earth":"Earth","c.light":"sunlight","c.shadow":"Earth's shadow","c.view":"seen from Earth",
  "c.solar":"solar eclipse","c.lunar":"lunar eclipse","c.none":"no eclipse now","c.scale":"not to scale","c.hi":"high tide","c.lo":"low tide","c.range":"range {r} m",
  "c.spring":"spring tide","c.neap":"neap tide","c.mid":"medium tide","c.N":"N","c.S":"S"
 },
 es:{
   "sw.seas1":"Es el {date} (día {day} del año). Vives en la latitud {lat} (latitud: cuánto al norte o al sur del ecuador estás).","sw.sun1":"El {date} (día {day} del año) miras salir y ponerse el Sol en la latitud {lat} (latitud: cuánto al norte o al sur del ecuador estás).","sw.seas2":"El eje de la Tierra (la línea alrededor de la cual gira) está <b>inclinado</b> 23,4°. Durante el año, primero una mitad de la Tierra se inclina hacia el Sol y luego la otra: eso produce las <b>estaciones</b>.","sw.sun2":"La Tierra <b>gira</b> una vez cada 24 horas: la mitad que mira al Sol tiene día y la otra mitad, noche. La inclinación de la Tierra hace los días de verano más largos y los de invierno más cortos.","sw.noon":"Hoy el Sol del mediodía está justo encima en la latitud {dec}. Tú estás a {gap}° de allí, así que tu Sol del mediodía está a 90 − {gap} = <b>{alt}°</b> sobre el horizonte.","sw.seasLong":"La luz del día dura <b>{L} horas</b>, más que la noche, como en verano. Un Sol alto calienta más, porque su luz cae sobre una zona pequeña. Aquí cada rayo de sol se reparte sobre {sp} veces el área que con el Sol justo encima.","sw.seasShort":"La luz del día dura <b>{L} horas</b>, menos que la noche, como en invierno. Un Sol alto calienta más, porque su luz cae sobre una zona pequeña. Aquí cada rayo de sol se reparte sobre {sp} veces el área que con el Sol justo encima.","sw.seasEq":"La luz del día dura <b>{L} horas</b>, más o menos lo mismo que la noche, como en un equinoccio (día y noche iguales). Un Sol alto calienta más, porque su luz cae sobre una zona pequeña. Aquí cada rayo de sol se reparte sobre {sp} veces el área que con el Sol justo encima.","sw.sunLong":"La luz del día dura <b>{L} horas</b>, así que la noche dura 24 − {L} = {n} horas. El día es más largo que la noche, como en verano.","sw.sunShort":"La luz del día dura <b>{L} horas</b>, así que la noche dura 24 − {L} = {n} horas. El día es más corto que la noche, como en invierno.","sw.sunEq":"La luz del día dura <b>{L} horas</b>, así que la noche dura 24 − {L} = {n} horas. El día dura más o menos lo mismo que la noche, como en un equinoccio (día y noche iguales).","sw.sunTry":"Pruébalo: mueve el control del día del año y mira cómo cambian la línea dorada \"Sol encima\" y las horas de luz.","sw.almost0":"casi 0","sw.whenNew":"Ahora mismo es luna nueva; la luna llena llega en {t} días.","sw.whenFull":"Ahora mismo es luna llena; la luna nueva llega en {t} días.","sw.whenBoth":"La luna llena llega en {f} días y la luna nueva en {n} días.","sw.ph1":"La Luna tiene {a} días (días desde la última luna nueva). Esta noche está iluminado el {lit} % del disco que vemos: <b>{ph}</b>.","sw.ph2":"El Sol siempre ilumina <b>media</b> Luna. Mientras la Luna da la vuelta a la Tierra en 29,5 días, vemos más o menos de esa mitad iluminada. La sombra de la Tierra no causa las fases.","sw.waxing":"La parte iluminada crece cada noche (<b>creciente</b>).","sw.waning":"La parte iluminada se achica cada noche (<b>menguante</b>).","sw.phTry":"Pruébalo: mueve el control de la edad de la Luna y mira cómo cambian el dibujo de la Luna y el nombre de su fase.","sw.sol1":"La Luna tiene {a} días (días desde la última luna nueva). ¿Podría ocultarse el Sol hoy? ({ph})","sw.lun1":"La Luna tiene {a} días (días desde la última luna nueva). ¿Podría la Luna oscurecerse y ponerse roja esta noche? ({ph})","sw.sol2":"Un <b>eclipse solar</b> ocurre cuando la Luna pasa justo entre el Sol y la Tierra, así que la sombra de la Luna cae sobre la Tierra. Solo puede pasar cerca de la <b>luna nueva</b>.","sw.lun2":"Un <b>eclipse lunar</b> ocurre cuando la Tierra está justo entre el Sol y la Luna, así que la Luna pasa por la sombra de la Tierra. Solo puede pasar cerca de la <b>luna llena</b>.","sw.solYes":"Aquí la Luna está cerca de la luna nueva, así que los tres pueden alinearse: la pizarra muestra un eclipse solar. No pasa todos los meses, porque el camino de la Luna está un poco inclinado.","sw.lunYes":"Aquí la Luna está cerca de la luna llena, así que los tres pueden alinearse: la pizarra muestra un eclipse lunar. No pasa todos los meses, porque el camino de la Luna está un poco inclinado.","sw.solNo":"Aquí la Luna no está cerca de la luna nueva, así que el Sol, la Tierra y la Luna no están en línea: ahora <b>no hay eclipse</b>.","sw.lunNo":"Aquí la Luna no está cerca de la luna llena, así que el Sol, la Tierra y la Luna no están en línea: ahora <b>no hay eclipse</b>.","sw.solSafe":"Seguridad: nunca mires al Sol, ni siquiera durante un eclipse. Usa gafas de eclipse certificadas o un proyector de agujero.","sw.lunSafe":"Un eclipse lunar se puede mirar sin peligro a simple vista.","sw.solTry":"Pruébalo: lleva el control de la edad de la Luna a 0 y mira cómo la etiqueta bajo la Luna cambia a \"eclipse solar\".","sw.lunTry":"Pruébalo: lleva el control de la edad de la Luna a 15 y mira cómo la etiqueta bajo la Luna cambia a \"eclipse lunar\".","sw.tide1":"En la playa, el mar sube y baja dos veces al día. La Luna tiene {a} días ({ph}) y la amplitud de marea (diferencia entre agua alta y baja) es de unos <b>{R} m</b> (metros).","sw.tide2":"La atracción de la Luna estira los océanos en dos <b>abultamientos</b>. La Tierra gira debajo, así que hay dos mareas altas al día. El Sol también atrae, un poco menos de la mitad.","sw.spring":"Cerca de la luna nueva o llena, el Sol y la Luna tiran en línea y se ayudan: una gran <b>marea viva</b>.","sw.neap":"Cerca de la media luna, el Sol y la Luna tiran en ángulo recto y se anulan en parte: una pequeña <b>marea muerta</b>.","sw.medium":"El Sol y la Luna están en parte alineados, así que es una <b>marea media</b>: entre la mayor (viva) y la menor (muerta).","sw.tideTry":"Pruébalo: lleva el control de la edad de la Luna a 7 (media luna) y luego a 15 (luna llena), y mira cómo cambia la amplitud de marea.",
  "name":"Tierra, Luna y Sol: día y noche, estaciones, fases, eclipses",
  "fsub":"h = altura del Sol al mediodía, φ = tu latitud, δ = latitud donde el Sol del mediodía está en el cenit (+23,4° el 21 de junio, −23,4° el 21 de diciembre)",
  "idea":"La Tierra gira una vez al día, así que una mitad tiene día y la otra noche. Da una vuelta al Sol cada año con su eje inclinado 23,4°, y eso produce las estaciones. La Luna gira alrededor de la Tierra cada 29,5 días: vemos distintas partes de su mitad iluminada (fases) y, cuando Sol, Tierra y Luna se alinean, una sombra produce un eclipse.",
  "p.day":"día del año","p.lat":"latitud","p.age":"edad de la Luna (días)",
  "ex.sunrise":"🌅 Amanecer, atardecer y duración del día","ex.seasons":"☀️ Por qué hay estaciones","ex.phases":"🌓 Fases de la Luna","ex.solar":"🌑 Eclipse solar","ex.lunar":"🌕 Eclipse lunar","ex.tides":"🌊 Mareas en la playa",
  "v.dec":"Sol en el cenit a mediodía en","v.len":"horas de luz","v.alt":"altura del Sol a mediodía","v.lit":"Luna iluminada","v.ecl":"eclipse","v.tide":"amplitud de marea (playa típica)",
  "ph.new":"luna nueva","ph.wxc":"luna creciente","ph.fq":"cuarto creciente","ph.wxg":"gibosa creciente","ph.full":"luna llena","ph.wng":"gibosa menguante","ph.lq":"cuarto menguante","ph.wnc":"luna menguante",
  "mon":"ene,feb,mar,abr,may,jun,jul,ago,sep,oct,nov,dic",
  "t1s":"Día {d} ({date}): el Sol del mediodía está en el cenit en {dec}. En la latitud {lat} hay {h} h de luz y el Sol del mediodía sube {alt}° sobre el horizonte.",
  "t1m":"La Luna tiene {a} días: vemos iluminado el {lit} % del disco ({ph}). Luna llena en {f} días, luna nueva en {n} días.",
  "t2.sunrise":"Por qué: la Tierra gira de oeste a este una vez cada 24 horas, así que el Sol parece salir por el este y ponerse por el oeste. Solo la mitad que mira al Sol tiene día; la línea entre día y noche recorre el planeta.",
  "t3.sunrise":"Pregunta: lleva la latitud a 66°. ¿Por qué el día de verano es tan largo cerca de los polos y qué pasa allí en invierno?",
  "t4.sunrise":"India usa una sola hora oficial (82,5° E), pero el Sol sale unas dos horas antes en Arunachal Pradesh que en Guyarat. Estados Unidos usa varios husos horarios por la misma razón.",
  "t2.seasons":"Por qué: el eje sigue inclinado 23,4° hacia el mismo lado todo el año. Cuando tu hemisferio se inclina hacia el Sol, la luz cae más vertical (más energía por metro cuadrado) y los días son más largos: verano. No es por la distancia: la Tierra está más cerca del Sol a principios de enero.",
  "t3.seasons":"Pregunta: ¿qué dos días tienen unas 12 h de luz en todas partes? (Los equinoccios, hacia el 20 de marzo y el 23 de septiembre.) ¿Dónde está el Sol en el cenit el 21 de junio? (Trópico de Cáncer, 23,4° N.)",
  "t4.seasons":"Los solsticios y equinoccios ya los seguían observadores antiguos. Aryabhata (nacido en 476) calculó la duración del año; Uttarayan, el viaje del Sol hacia el norte tras el solsticio de diciembre, se asocia a fiestas como Makar Sankranti.",
  "t2.phases":"Por qué: el Sol siempre ilumina media Luna. Al girar la Luna alrededor de la Tierra vemos más o menos de esa mitad iluminada. Las fases NO se deben a la sombra de la Tierra.",
  "t3.phases":"Pregunta: hay una luna fina al oeste justo después de ponerse el Sol. ¿Está creciendo o menguando? ¿Cómo se verá una semana después?",
  "t4.phases":"Un mes lunar dura 29,5 días: 12 meses lunares suman 354 días, 11 menos que un año solar. Un calendario solo lunar (como el de la Hégira) se desplaza por las estaciones; los calendarios lunisolares de la India añaden un mes extra (adhik maas) cada 2,7 años más o menos. El calendario solar añade un día bisiesto cada 4 años.",
  "t2.solar":"Por qué: en luna nueva la Luna está entre el Sol y la Tierra. Su sombra es pequeña, así que un eclipse solar total solo se ve en una franja estrecha de la Tierra.",
  "t3.solar":"Pregunta: ¿por qué no hay eclipse solar en cada luna nueva? (La órbita de la Luna está inclinada unos 5°, así que su sombra suele pasar por encima o por debajo de la Tierra.)",
  "t4.solar":"Nunca mires el Sol directamente, ni durante un eclipse: usa gafas de eclipse certificadas o un proyector de agujero. Aryabhata explicó los eclipses con las sombras de la Tierra y la Luna.",
  "t2.lunar":"Por qué: en luna llena la Tierra está entre el Sol y la Luna. Si se alinean, la Luna entra en la sombra de la Tierra. La luz del Sol desviada por el aire de la Tierra la tiñe de rojo anaranjado.",
  "t3.lunar":"Pregunta: ¿quién puede ver un eclipse lunar: una franja estrecha o todos los que están en el lado de noche? ¿Por qué?",
  "t4.lunar":"Un eclipse lunar se puede mirar sin protección. El borde curvo de la sombra de la Tierra sobre la Luna fue una de las primeras pruebas de que la Tierra es redonda.",
  "t2.tides":"Por qué: la Luna atrae con más fuerza el lado cercano de la Tierra que el lejano, y los océanos se estiran en dos abultamientos. La Tierra gira debajo: dos mareas altas al día, separadas unas 12 h 25 min.",
  "t3.tides":"Pregunta: ¿por qué las mareas son mayores cerca de luna nueva y llena (mareas vivas) y menores en los cuartos (mareas muertas)?",
  "t4.tides":"Pescadores y puertos usan tablas de mareas. El golfo de Khambhat (India) y la bahía de Fundy (Canadá) tienen de las mayores amplitudes de marea; las centrales mareomotrices aprovechan esa subida y bajada.",
  "q1":"En la pizarra: día {d}, latitud {lat}°, Luna de {a} días. Halla δ (donde el Sol del mediodía está en el cenit), la altura del Sol a mediodía y la parte iluminada de la Luna.",
  "a1":"δ = {dec}°, altura del Sol a mediodía = {h}°, Luna iluminada {lit} %",
  "q2":"Esta noche hay luna llena. ¿Qué fase veremos {n} días después?",
  "s2a":"La luna llena tiene 14,8 días. Tras {n} días la Luna tiene 14,8 + {n} = {s} días",
  "s2b":"Un ciclo dura 29,5 días: {s} días equivalen a {a} días del ciclo; compara con la lista de fases",
  "q3":"En la latitud {L}° N, ¿a qué altura está el Sol del mediodía el 21 de junio y el 21 de diciembre?",
  "s3a":"21 de junio: δ = +23,4°, altura = 90° − |{L} − 23,4| = {a}°",
  "s3b":"21 de diciembre: δ = −23,4°, altura = 90° − ({L} + 23,4) = {b}°",
  "a3":"{a}° en junio, {b}° en diciembre",
  "q4":"Un año lunar son 12 meses de 29,5 días. ¿Cuántos días más corto es que un año solar de 365 días y cuánto se mueve una fiesta de un calendario solo lunar en {y} años?",
  "s4a":"Año lunar = 12 × 29,5 = 354 días",
  "s4b":"365 − 354 = 11 días cada año",
  "s4c":"{y} × 11 = {z} días antes",
  "a4":"11 días al año, así que {z} días antes tras {y} años",
  "q5":"La Tierra tarda 365,2422 días en dar la vuelta al Sol. ¿Es {Y} un año bisiesto?",
  "s5a":"Regla: un año divisible entre 4 es bisiesto, pero un año de fin de siglo debe ser además divisible entre 400",
  "a5y":"Sí: {Y} es bisiesto (366 días)","a5n":"No: {Y} tiene 365 días",
  "c.day":"día","c.night":"noche","c.sunover":"Sol en el cenit","c.place":"tu lugar","c.eq":"ecuador","c.time":"hora local {t}","c.rise":"amanecer {a} · ocaso {b}",
  "c.daylen":"luz {h} h","c.noon":"Sol a mediodía {h}°","c.spin":"la Tierra gira una vez en 24 h","c.sol":"solsticio","c.equi":"equinoccio","c.axis":"eje inclinado 23,4°",
  "c.spread":"el mismo haz se extiende × {w}","c.moon":"Luna","c.earth":"Tierra","c.light":"luz del Sol","c.shadow":"sombra de la Tierra","c.view":"visto desde la Tierra",
  "c.solar":"eclipse solar","c.lunar":"eclipse lunar","c.none":"ahora no hay eclipse","c.scale":"sin escala","c.hi":"marea alta","c.lo":"marea baja","c.range":"amplitud {r} m",
  "c.spring":"marea viva","c.neap":"marea muerta","c.mid":"marea media","c.N":"N","c.S":"S"
 },
 hi:{
   "sw.seas1":"आज {date} है (साल का दिन क्रमांक {day})। आप अक्षांश {lat} पर रहते हैं (अक्षांश: आप भूमध्य रेखा से कितना उत्तर या दक्षिण हैं)।","sw.sun1":"{date} को (साल का दिन क्रमांक {day}) आप अक्षांश {lat} पर सूर्य को उगते और डूबते देखते हैं (अक्षांश: आप भूमध्य रेखा से कितना उत्तर या दक्षिण हैं)।","sw.seas2":"पृथ्वी की धुरी (वह रेखा जिसके चारों ओर वह घूमती है) 23.4° <b>झुकी</b> है। साल भर में पहले पृथ्वी का एक आधा भाग सूर्य की ओर झुकता है, फिर दूसरा: इसी से <b>ऋतुएँ</b> बनती हैं।","sw.sun2":"पृथ्वी हर 24 घंटे में एक बार <b>घूमती</b> है: सूर्य की ओर वाले आधे भाग में दिन होता है, दूसरे आधे में रात। पृथ्वी के झुकाव से गर्मियों के दिन लंबे और सर्दियों के दिन छोटे होते हैं।","sw.noon":"आज दोपहर का सूर्य अक्षांश {dec} पर ठीक सिर के ऊपर है। आप वहाँ से {gap}° दूर हैं, इसलिए आपके यहाँ दोपहर का सूर्य क्षितिज से 90 − {gap} = <b>{alt}°</b> ऊपर है।","sw.seasLong":"दिन का उजाला <b>{L} घंटे</b> रहता है, रात से ज़्यादा, जैसे गर्मियों में। ऊँचा सूर्य ज़्यादा गर्म करता है, क्योंकि उसकी रोशनी छोटे हिस्से पर पड़ती है। यहाँ हर सूर्य-किरण, सिर के ऊपर वाले सूर्य की तुलना में {sp} गुना क्षेत्र पर फैलती है।","sw.seasShort":"दिन का उजाला <b>{L} घंटे</b> रहता है, रात से कम, जैसे सर्दियों में। ऊँचा सूर्य ज़्यादा गर्म करता है, क्योंकि उसकी रोशनी छोटे हिस्से पर पड़ती है। यहाँ हर सूर्य-किरण, सिर के ऊपर वाले सूर्य की तुलना में {sp} गुना क्षेत्र पर फैलती है।","sw.seasEq":"दिन का उजाला <b>{L} घंटे</b> रहता है, लगभग रात के बराबर, जैसे विषुव पर (दिन और रात बराबर)। ऊँचा सूर्य ज़्यादा गर्म करता है, क्योंकि उसकी रोशनी छोटे हिस्से पर पड़ती है। यहाँ हर सूर्य-किरण, सिर के ऊपर वाले सूर्य की तुलना में {sp} गुना क्षेत्र पर फैलती है।","sw.sunLong":"दिन का उजाला <b>{L} घंटे</b> रहता है, इसलिए रात 24 − {L} = {n} घंटे की होती है। दिन रात से लंबा है, जैसे गर्मियों में।","sw.sunShort":"दिन का उजाला <b>{L} घंटे</b> रहता है, इसलिए रात 24 − {L} = {n} घंटे की होती है। दिन रात से छोटा है, जैसे सर्दियों में।","sw.sunEq":"दिन का उजाला <b>{L} घंटे</b> रहता है, इसलिए रात 24 − {L} = {n} घंटे की होती है। दिन लगभग रात के बराबर है, जैसे विषुव पर (दिन और रात बराबर)।","sw.sunTry":"करके देखिए: साल के दिन वाला स्लाइडर खिसकाइए और सुनहरी \"सिर के ऊपर सूर्य\" रेखा और उजाले के घंटों को बदलते देखिए।","sw.almost0":"लगभग 0","sw.whenNew":"अभी अमावस्या है; पूर्णिमा {t} दिन में आएगी।","sw.whenFull":"अभी पूर्णिमा है; अमावस्या {t} दिन में आएगी।","sw.whenBoth":"पूर्णिमा {f} दिन में आएगी और अमावस्या {n} दिन में।","sw.ph1":"चंद्रमा {a} दिन का है (पिछली अमावस्या से बीते दिन)। आज रात दिखने वाली चकती का {lit} % भाग चमक रहा है: <b>{ph}</b>।","sw.ph2":"सूर्य हमेशा चंद्रमा के <b>आधे</b> भाग को रोशन करता है। चंद्रमा 29.5 दिन में पृथ्वी का चक्कर लगाता है, तो हमें उस रोशन आधे का कभी ज़्यादा, कभी कम भाग दिखता है। कलाएँ पृथ्वी की छाया से नहीं बनतीं।","sw.waxing":"चमकता भाग हर रात बढ़ रहा है (<b>शुक्ल पक्ष</b>)।","sw.waning":"चमकता भाग हर रात घट रहा है (<b>कृष्ण पक्ष</b>)।","sw.phTry":"करके देखिए: चंद्रमा की आयु वाला स्लाइडर खिसकाइए और चंद्रमा का चित्र और उसकी कला का नाम बदलते देखिए।","sw.sol1":"चंद्रमा {a} दिन का है (पिछली अमावस्या से बीते दिन)। क्या आज सूर्य छिप सकता है? ({ph})","sw.lun1":"चंद्रमा {a} दिन का है (पिछली अमावस्या से बीते दिन)। क्या आज रात चंद्रमा काला और लाल हो सकता है? ({ph})","sw.sol2":"<b>सूर्य ग्रहण</b> तब होता है जब चंद्रमा ठीक सूर्य और पृथ्वी के बीच से गुज़रता है, और उसकी छाया पृथ्वी पर पड़ती है। यह केवल <b>अमावस्या</b> के पास हो सकता है।","sw.lun2":"<b>चंद्र ग्रहण</b> तब होता है जब पृथ्वी ठीक सूर्य और चंद्रमा के बीच होती है, और चंद्रमा पृथ्वी की छाया से गुज़रता है। यह केवल <b>पूर्णिमा</b> के पास हो सकता है।","sw.solYes":"यहाँ चंद्रमा अमावस्या के पास है, इसलिए तीनों एक सीध में आ सकते हैं: बोर्ड सूर्य ग्रहण दिखा रहा है। यह हर महीने नहीं होता, क्योंकि चंद्रमा का रास्ता थोड़ा झुका है।","sw.lunYes":"यहाँ चंद्रमा पूर्णिमा के पास है, इसलिए तीनों एक सीध में आ सकते हैं: बोर्ड चंद्र ग्रहण दिखा रहा है। यह हर महीने नहीं होता, क्योंकि चंद्रमा का रास्ता थोड़ा झुका है।","sw.solNo":"यहाँ चंद्रमा अमावस्या के पास नहीं है, इसलिए सूर्य, पृथ्वी और चंद्रमा एक सीध में नहीं हैं: अभी <b>कोई ग्रहण नहीं</b>।","sw.lunNo":"यहाँ चंद्रमा पूर्णिमा के पास नहीं है, इसलिए सूर्य, पृथ्वी और चंद्रमा एक सीध में नहीं हैं: अभी <b>कोई ग्रहण नहीं</b>।","sw.solSafe":"सावधानी: सूर्य को कभी सीधे मत देखिए, ग्रहण के समय भी नहीं। प्रमाणित ग्रहण चश्मा या पिनहोल प्रोजेक्टर इस्तेमाल कीजिए।","sw.lunSafe":"चंद्र ग्रहण को नंगी आँखों से देखना सुरक्षित है।","sw.solTry":"करके देखिए: चंद्रमा की आयु वाला स्लाइडर 0 पर लाइए और चंद्रमा के नीचे लिखे नाम को \"सूर्य ग्रहण\" में बदलते देखिए।","sw.lunTry":"करके देखिए: चंद्रमा की आयु वाला स्लाइडर 15 पर लाइए और चंद्रमा के नीचे लिखे नाम को \"चंद्र ग्रहण\" में बदलते देखिए।","sw.tide1":"समुद्र तट पर समुद्र दिन में दो बार चढ़ता और उतरता है। चंद्रमा {a} दिन का है ({ph}), और ज्वार का अंतर (ऊँचे और नीचे पानी के बीच का फ़र्क) लगभग <b>{R} m</b> (मीटर) है।","sw.tide2":"चंद्रमा का खिंचाव महासागरों को दो <b>उभारों</b> में खींच देता है। पृथ्वी उनके नीचे घूमती है, इसलिए दिन में दो बार ज्वार आता है। सूर्य भी खींचता है, आधे से थोड़ा कम।","sw.spring":"अमावस्या या पूर्णिमा के पास सूर्य और चंद्रमा एक सीध में खींचते हैं और एक-दूसरे की मदद करते हैं: बड़ा <b>दीर्घ ज्वार</b>।","sw.neap":"आधे चंद्रमा के पास सूर्य और चंद्रमा समकोण पर खींचते हैं और कुछ हद तक एक-दूसरे को काटते हैं: छोटा <b>लघु ज्वार</b>।","sw.medium":"सूर्य और चंद्रमा कुछ हद तक एक सीध में हैं, इसलिए यह <b>मध्यम ज्वार</b> है: सबसे बड़े (दीर्घ) और सबसे छोटे (लघु) ज्वार के बीच।","sw.tideTry":"करके देखिए: चंद्रमा की आयु वाला स्लाइडर 7 (आधा चंद्रमा) पर, फिर 15 (पूर्णिमा) पर लाइए और ज्वार के अंतर को बदलते देखिए।",
  "name":"पृथ्वी, चंद्रमा और सूर्य: दिन-रात, ऋतुएँ, चंद्र कलाएँ, ग्रहण",
  "fsub":"h = दोपहर में सूर्य की ऊँचाई, φ = आपका अक्षांश, δ = वह अक्षांश जहाँ दोपहर का सूर्य ठीक सिर के ऊपर है (21 जून को +23.4°, 21 दिसंबर को −23.4°)",
  "idea":"पृथ्वी दिन में एक बार घूर्णन करती है, इसलिए आधे भाग पर दिन और आधे पर रात होती है। अपनी धुरी 23.4° झुकाए हुए वह साल में एक बार सूर्य की परिक्रमा करती है, जिससे ऋतुएँ बनती हैं। चंद्रमा हर 29.5 दिन में पृथ्वी की परिक्रमा करता है: हमें उसके प्रकाशित आधे भाग का अलग-अलग हिस्सा दिखता है (कलाएँ), और जब सूर्य, पृथ्वी और चंद्रमा एक सीध में आते हैं तो छाया से ग्रहण होता है।",
  "p.day":"वर्ष का दिन","p.lat":"अक्षांश","p.age":"चंद्रमा की आयु (दिन)",
  "ex.sunrise":"🌅 सूर्योदय, सूर्यास्त और दिन की लंबाई","ex.seasons":"☀️ ऋतुएँ क्यों होती हैं","ex.phases":"🌓 चंद्रमा की कलाएँ","ex.solar":"🌑 सूर्य ग्रहण","ex.lunar":"🌕 चंद्र ग्रहण","ex.tides":"🌊 समुद्र तट पर ज्वार-भाटा",
  "v.dec":"दोपहर का सूर्य सिर के ऊपर","v.len":"दिन का प्रकाश","v.alt":"दोपहर में सूर्य की ऊँचाई","v.lit":"चंद्रमा का प्रकाशित भाग","v.ecl":"ग्रहण","v.tide":"ज्वार का अंतर (सामान्य तट)",
  "ph.new":"अमावस्या","ph.wxc":"बढ़ता हँसिया चाँद","ph.fq":"शुक्ल अष्टमी (पहली चौथाई)","ph.wxg":"बढ़ता उभरा चाँद","ph.full":"पूर्णिमा","ph.wng":"घटता उभरा चाँद","ph.lq":"कृष्ण अष्टमी (अंतिम चौथाई)","ph.wnc":"घटता हँसिया चाँद",
  "mon":"जनवरी,फ़रवरी,मार्च,अप्रैल,मई,जून,जुलाई,अगस्त,सितंबर,अक्टूबर,नवंबर,दिसंबर",
  "t1s":"दिन {d} ({date}): दोपहर का सूर्य {dec} पर ठीक सिर के ऊपर है। अक्षांश {lat} पर दिन का प्रकाश {h} घंटे रहता है और दोपहर का सूर्य क्षितिज से {alt}° ऊपर होता है।",
  "t1m":"चंद्रमा {a} दिन का है: दिखने वाली चकती का {lit} % भाग प्रकाशित है ({ph})। पूर्णिमा {f} दिन में, अमावस्या {n} दिन में।",
  "t2.sunrise":"क्यों: पृथ्वी 24 घंटे में एक बार पश्चिम से पूर्व की ओर घूमती है, इसलिए सूर्य पूर्व में उगता और पश्चिम में डूबता दिखता है। सूर्य की ओर वाले आधे भाग पर ही दिन होता है; दिन-रात की रेखा पूरी पृथ्वी पर घूमती है।",
  "t3.sunrise":"पूछिए: अक्षांश 66° कीजिए। ध्रुवों के पास गर्मियों में दिन इतना लंबा क्यों होता है, और वहाँ सर्दियों में क्या होता है?",
  "t4.sunrise":"भारत में एक ही घड़ी-समय है (82.5° पूर्व), फिर भी अरुणाचल प्रदेश में सूर्य गुजरात से लगभग दो घंटे पहले उगता है। अमेरिका इसी कारण कई समय-क्षेत्र रखता है।",
  "t2.seasons":"क्यों: धुरी पूरे साल एक ही दिशा में 23.4° झुकी रहती है। जब आपका गोलार्ध सूर्य की ओर झुका होता है, तो धूप अधिक सीधी पड़ती है (हर वर्ग मीटर पर अधिक ऊर्जा) और दिन लंबे होते हैं: गर्मी। कारण दूरी नहीं है: पृथ्वी जनवरी की शुरुआत में सूर्य के सबसे पास होती है।",
  "t3.seasons":"पूछिए: किन दो दिनों पर हर जगह दिन लगभग 12 घंटे का होता है? (विषुव, लगभग 20 मार्च और 23 सितंबर।) 21 जून को दोपहर का सूर्य कहाँ सिर के ऊपर होता है? (कर्क रेखा, 23.4° उत्तर।)",
  "t4.seasons":"प्राचीन आकाश-प्रेक्षक जून और दिसंबर के अयनांत तथा दोनों विषुवों पर नज़र रखते थे। आर्यभट (जन्म 476 ई.) ने वर्ष की लंबाई की गणना की; दिसंबर अयनांत के बाद सूर्य की उत्तर की ओर यात्रा, उत्तरायण, मकर संक्रांति जैसे त्योहारों से जुड़ी है।",
  "t2.phases":"क्यों: सूर्य हमेशा चंद्रमा के आधे भाग को प्रकाशित करता है। चंद्रमा पृथ्वी की परिक्रमा करता है तो हमें उस प्रकाशित भाग का कम या अधिक हिस्सा दिखता है। कलाएँ पृथ्वी की छाया से नहीं बनतीं।",
  "t3.phases":"पूछिए: सूर्यास्त के ठीक बाद पश्चिम में पतला हँसिया चाँद दिखता है। चाँद बढ़ रहा है या घट रहा है? एक सप्ताह बाद वह कैसा दिखेगा?",
  "t4.phases":"चंद्र मास 29.5 दिन का होता है, इसलिए 12 चंद्र मास = 354 दिन, सौर वर्ष से 11 दिन कम। केवल चंद्र पंचांग (जैसे हिजरी) ऋतुओं में खिसकता रहता है; भारतीय चंद्र-सौर पंचांग लगभग हर 2.7 वर्ष में एक अधिक मास जोड़ते हैं। सौर कैलेंडर हर 4 वर्ष में एक अधिवर्ष दिन जोड़ता है।",
  "t2.solar":"क्यों: अमावस्या को चंद्रमा सूर्य और पृथ्वी के बीच होता है। उसकी छाया छोटी है, इसलिए पूर्ण सूर्य ग्रहण पृथ्वी की एक पतली पट्टी से ही दिखता है।",
  "t3.solar":"पूछिए: हर अमावस्या को सूर्य ग्रहण क्यों नहीं होता? (चंद्रमा की कक्षा लगभग 5° झुकी है, इसलिए उसकी छाया प्रायः पृथ्वी के ऊपर या नीचे से निकल जाती है।)",
  "t4.solar":"सूर्य को कभी सीधे न देखें, ग्रहण में भी नहीं: प्रमाणित ग्रहण-चश्मा या पिनहोल प्रोजेक्टर उपयोग करें। आर्यभट ने ग्रहण को पृथ्वी और चंद्रमा की छाया से समझाया।",
  "t2.lunar":"क्यों: पूर्णिमा को पृथ्वी सूर्य और चंद्रमा के बीच होती है। सीध में आने पर चंद्रमा पृथ्वी की छाया से गुजरता है। पृथ्वी की वायु से मुड़ा सूर्य-प्रकाश चंद्रमा को लाल-नारंगी बना देता है।",
  "t3.lunar":"पूछिए: चंद्र ग्रहण कौन देख सकता है — पृथ्वी की एक पतली पट्टी या रात वाले पूरे भाग के लोग? क्यों?",
  "t4.lunar":"चंद्र ग्रहण नंगी आँखों से देखना सुरक्षित है। चंद्रमा पर पृथ्वी की छाया का गोल किनारा इस बात का शुरुआती प्रमाण था कि पृथ्वी गोल है।",
  "t2.tides":"क्यों: चंद्रमा पृथ्वी के पास वाले भाग को दूर वाले भाग से अधिक खींचता है, इसलिए महासागर दो उभारों में खिंच जाते हैं। पृथ्वी उनके नीचे घूमती है: दिन में दो ज्वार, लगभग 12 घंटे 25 मिनट के अंतर पर।",
  "t3.tides":"पूछिए: अमावस्या और पूर्णिमा के पास ज्वार सबसे बड़े (दीर्घ ज्वार) और अष्टमी पर सबसे छोटे (लघु ज्वार) क्यों होते हैं?",
  "t4.tides":"मछुआरे और बंदरगाह ज्वार-सारणी देखते हैं। भारत की खंभात की खाड़ी और कनाडा की फंडी की खाड़ी में ज्वार का अंतर बहुत अधिक होता है; ज्वारीय बिजलीघर इस चढ़ाव-उतार का उपयोग करते हैं।",
  "q1":"बोर्ड पर: दिन {d}, अक्षांश {lat}°, चंद्रमा {a} दिन का। δ (जहाँ दोपहर का सूर्य सिर के ऊपर है), दोपहर में सूर्य की ऊँचाई और चंद्रमा का प्रकाशित भाग ज्ञात कीजिए।",
  "a1":"δ = {dec}°, दोपहर में सूर्य की ऊँचाई = {h}°, चंद्रमा {lit} % प्रकाशित",
  "q2":"आज रात पूर्णिमा है। {n} दिन बाद कौन-सी कला दिखेगी?",
  "s2a":"पूर्णिमा पर चंद्रमा 14.8 दिन का होता है। {n} दिन बाद वह 14.8 + {n} = {s} दिन का होगा",
  "s2b":"एक चक्र 29.5 दिन का: {s} दिन यानी चक्र का {a}वाँ दिन; कलाओं की सूची से मिलाइए",
  "q3":"अक्षांश {L}° उत्तर पर 21 जून और 21 दिसंबर को दोपहर का सूर्य कितना ऊँचा होता है?",
  "s3a":"21 जून: δ = +23.4°, ऊँचाई = 90° − |{L} − 23.4| = {a}°",
  "s3b":"21 दिसंबर: δ = −23.4°, ऊँचाई = 90° − ({L} + 23.4) = {b}°",
  "a3":"जून में {a}°, दिसंबर में {b}°",
  "q4":"चंद्र वर्ष 29.5 दिन के 12 महीनों का होता है। यह 365 दिन के सौर वर्ष से कितने दिन छोटा है, और केवल चंद्र पंचांग वाला त्योहार {y} वर्षों में कितना खिसकता है?",
  "s4a":"चंद्र वर्ष = 12 × 29.5 = 354 दिन",
  "s4b":"365 − 354 = हर वर्ष 11 दिन",
  "s4c":"{y} × 11 = {z} दिन पहले",
  "a4":"हर वर्ष 11 दिन, इसलिए {y} वर्ष बाद {z} दिन पहले",
  "q5":"पृथ्वी को सूर्य की परिक्रमा में 365.2422 दिन लगते हैं। क्या {Y} अधिवर्ष (लीप वर्ष) है?",
  "s5a":"नियम: 4 से विभाज्य वर्ष अधिवर्ष होता है, पर शताब्दी वर्ष 400 से भी विभाज्य होना चाहिए",
  "a5y":"हाँ: {Y} अधिवर्ष है (366 दिन)","a5n":"नहीं: {Y} में 365 दिन हैं",
  "c.day":"दिन","c.night":"रात","c.sunover":"सूर्य सिर के ऊपर","c.place":"आपका स्थान","c.eq":"भूमध्य रेखा","c.time":"स्थानीय समय {t}","c.rise":"सूर्योदय {a} · सूर्यास्त {b}",
  "c.daylen":"दिन {h} घंटे","c.noon":"दोपहर का सूर्य {h}°","c.spin":"पृथ्वी 24 घंटे में एक बार घूमती है","c.sol":"अयनांत","c.equi":"विषुव","c.axis":"धुरी 23.4° झुकी",
  "c.spread":"वही किरण-पुंज × {w} फैला","c.moon":"चंद्रमा","c.earth":"पृथ्वी","c.light":"सूर्य का प्रकाश","c.shadow":"पृथ्वी की छाया","c.view":"पृथ्वी से दिखता है",
  "c.solar":"सूर्य ग्रहण","c.lunar":"चंद्र ग्रहण","c.none":"अभी ग्रहण नहीं","c.scale":"पैमाने पर नहीं","c.hi":"ज्वार","c.lo":"भाटा","c.range":"अंतर {r} m",
  "c.spring":"दीर्घ ज्वार","c.neap":"लघु ज्वार","c.mid":"मध्यम ज्वार","c.N":"उ","c.S":"द"
 },
 te:{
   "sw.seas1":"ఈ రోజు {date} (సంవత్సరంలో రోజు సంఖ్య {day}). మీరు అక్షాంశం {lat} వద్ద నివసిస్తున్నారు (అక్షాంశం: భూమధ్యరేఖకు మీరు ఎంత ఉత్తరంగా లేదా దక్షిణంగా ఉన్నారు).","sw.sun1":"{date} నాడు (సంవత్సరంలో రోజు సంఖ్య {day}) మీరు అక్షాంశం {lat} వద్ద సూర్యుడు ఉదయించడం, అస్తమించడం చూస్తారు (అక్షాంశం: భూమధ్యరేఖకు మీరు ఎంత ఉత్తరంగా లేదా దక్షిణంగా ఉన్నారు).","sw.seas2":"భూమి అక్షం (అది చుట్టూ తిరిగే రేఖ) 23.4° <b>వంగి</b> ఉంది. సంవత్సరంలో మొదట భూమి ఒక సగం సూర్యుని వైపు వంగుతుంది, తర్వాత మరో సగం: అదే <b>ఋతువులకు</b> కారణం.","sw.sun2":"భూమి ప్రతి 24 గంటలకు ఒకసారి <b>తిరుగుతుంది</b>: సూర్యుని వైపు ఉన్న సగానికి పగలు, మరో సగానికి రాత్రి. భూమి వంపు వల్ల వేసవిలో పగలు పొడవుగా, చలికాలంలో పొట్టిగా ఉంటుంది.","sw.noon":"ఈ రోజు మధ్యాహ్న సూర్యుడు అక్షాంశం {dec} వద్ద సరిగ్గా తలపైన ఉంటాడు. మీరు అక్కడి నుంచి {gap}° దూరంలో ఉన్నారు, కాబట్టి మీ దగ్గర మధ్యాహ్న సూర్యుడు క్షితిజం పైన 90 − {gap} = <b>{alt}°</b> ఎత్తులో ఉంటాడు.","sw.seasLong":"పగటి వెలుగు <b>{L} గంటలు</b> ఉంటుంది, రాత్రి కంటే ఎక్కువ, వేసవిలాగా. ఎత్తైన సూర్యుడు ఎక్కువ వేడి ఇస్తాడు, ఎందుకంటే అతని కాంతి చిన్న ప్రదేశంపై పడుతుంది. ఇక్కడ ప్రతి సూర్యకిరణం, తలపై ఉన్న సూర్యుని కంటే {sp} రెట్లు ఎక్కువ ప్రదేశంపై పరుచుకుంటుంది.","sw.seasShort":"పగటి వెలుగు <b>{L} గంటలు</b> ఉంటుంది, రాత్రి కంటే తక్కువ, చలికాలంలాగా. ఎత్తైన సూర్యుడు ఎక్కువ వేడి ఇస్తాడు, ఎందుకంటే అతని కాంతి చిన్న ప్రదేశంపై పడుతుంది. ఇక్కడ ప్రతి సూర్యకిరణం, తలపై ఉన్న సూర్యుని కంటే {sp} రెట్లు ఎక్కువ ప్రదేశంపై పరుచుకుంటుంది.","sw.seasEq":"పగటి వెలుగు <b>{L} గంటలు</b> ఉంటుంది, దాదాపు రాత్రితో సమానం, విషువత్తు నాడులాగా (పగలు రాత్రి సమానం). ఎత్తైన సూర్యుడు ఎక్కువ వేడి ఇస్తాడు, ఎందుకంటే అతని కాంతి చిన్న ప్రదేశంపై పడుతుంది. ఇక్కడ ప్రతి సూర్యకిరణం, తలపై ఉన్న సూర్యుని కంటే {sp} రెట్లు ఎక్కువ ప్రదేశంపై పరుచుకుంటుంది.","sw.sunLong":"పగటి వెలుగు <b>{L} గంటలు</b> ఉంటుంది, కాబట్టి రాత్రి 24 − {L} = {n} గంటలు. పగలు రాత్రి కంటే పొడవు, వేసవిలాగా.","sw.sunShort":"పగటి వెలుగు <b>{L} గంటలు</b> ఉంటుంది, కాబట్టి రాత్రి 24 − {L} = {n} గంటలు. పగలు రాత్రి కంటే పొట్టి, చలికాలంలాగా.","sw.sunEq":"పగటి వెలుగు <b>{L} గంటలు</b> ఉంటుంది, కాబట్టి రాత్రి 24 − {L} = {n} గంటలు. పగలు దాదాపు రాత్రితో సమానం, విషువత్తు నాడులాగా (పగలు రాత్రి సమానం).","sw.sunTry":"ప్రయత్నించండి: సంవత్సరంలో రోజు స్లైడర్‌ను కదిలించి, బంగారు రంగు \"తలపై సూర్యుడు\" రేఖ, పగటి గంటలు మారడం చూడండి.","sw.almost0":"దాదాపు 0","sw.whenNew":"ఇప్పుడు అమావాస్య; పౌర్ణమి {t} రోజుల్లో వస్తుంది.","sw.whenFull":"ఇప్పుడు పౌర్ణమి; అమావాస్య {t} రోజుల్లో వస్తుంది.","sw.whenBoth":"పౌర్ణమి {f} రోజుల్లో, అమావాస్య {n} రోజుల్లో వస్తాయి.","sw.ph1":"చంద్రుని వయసు {a} రోజులు (చివరి అమావాస్య నుంచి గడిచిన రోజులు). ఈ రాత్రి మనకు కనిపించే బింబంలో {lit} % వెలుగుతోంది: <b>{ph}</b>.","sw.ph2":"సూర్యుడు ఎప్పుడూ చంద్రునిలో <b>సగ భాగాన్ని</b> వెలిగిస్తాడు. చంద్రుడు 29.5 రోజుల్లో భూమి చుట్టూ తిరిగేటప్పుడు ఆ వెలిగిన సగంలో కొన్నిసార్లు ఎక్కువ, కొన్నిసార్లు తక్కువ చూస్తాం. కళలకు భూమి నీడ కారణం కాదు.","sw.waxing":"వెలిగే భాగం ప్రతి రాత్రి పెరుగుతోంది (<b>శుక్ల పక్షం</b>).","sw.waning":"వెలిగే భాగం ప్రతి రాత్రి తగ్గుతోంది (<b>కృష్ణ పక్షం</b>).","sw.phTry":"ప్రయత్నించండి: చంద్రుని వయసు స్లైడర్‌ను కదిలించి, చంద్రుని బొమ్మ, కళ పేరు మారడం చూడండి.","sw.sol1":"చంద్రుని వయసు {a} రోజులు (చివరి అమావాస్య నుంచి గడిచిన రోజులు). ఈ రోజు సూర్యుడు కనుమరుగవుతాడా? ({ph})","sw.lun1":"చంద్రుని వయసు {a} రోజులు (చివరి అమావాస్య నుంచి గడిచిన రోజులు). ఈ రాత్రి చంద్రుడు చీకటిగా, ఎర్రగా మారుతాడా? ({ph})","sw.sol2":"చంద్రుడు సూర్యునికి, భూమికి సరిగ్గా మధ్యలోంచి వెళ్ళినప్పుడు <b>సూర్య గ్రహణం</b> వస్తుంది, అప్పుడు చంద్రుని నీడ భూమిపై పడుతుంది. ఇది <b>అమావాస్య</b> దగ్గర మాత్రమే జరగగలదు.","sw.lun2":"భూమి సూర్యునికి, చంద్రునికి సరిగ్గా మధ్యలో ఉన్నప్పుడు <b>చంద్ర గ్రహణం</b> వస్తుంది, అప్పుడు చంద్రుడు భూమి నీడలోంచి వెళ్తాడు. ఇది <b>పౌర్ణమి</b> దగ్గర మాత్రమే జరగగలదు.","sw.solYes":"ఇక్కడ చంద్రుడు అమావాస్యకు దగ్గరగా ఉన్నాడు, కాబట్టి మూడూ ఒకే రేఖలోకి రాగలవు: బోర్డు సూర్య గ్రహణం చూపుతోంది. ఇది ప్రతి నెలా జరగదు, ఎందుకంటే చంద్రుని మార్గం కొంచెం వంగి ఉంది.","sw.lunYes":"ఇక్కడ చంద్రుడు పౌర్ణమికి దగ్గరగా ఉన్నాడు, కాబట్టి మూడూ ఒకే రేఖలోకి రాగలవు: బోర్డు చంద్ర గ్రహణం చూపుతోంది. ఇది ప్రతి నెలా జరగదు, ఎందుకంటే చంద్రుని మార్గం కొంచెం వంగి ఉంది.","sw.solNo":"ఇక్కడ చంద్రుడు అమావాస్యకు దగ్గరగా లేడు, కాబట్టి సూర్యుడు, భూమి, చంద్రుడు ఒకే రేఖలో లేరు: ఇప్పుడు <b>గ్రహణం లేదు</b>.","sw.lunNo":"ఇక్కడ చంద్రుడు పౌర్ణమికి దగ్గరగా లేడు, కాబట్టి సూర్యుడు, భూమి, చంద్రుడు ఒకే రేఖలో లేరు: ఇప్పుడు <b>గ్రహణం లేదు</b>.","sw.solSafe":"జాగ్రత్త: గ్రహణ సమయంలో కూడా సూర్యుని వైపు ఎప్పుడూ నేరుగా చూడకండి. ధృవీకరించిన గ్రహణ కళ్ళజోడు లేదా సూదిరంధ్ర ప్రొజెక్టర్ వాడండి.","sw.lunSafe":"చంద్ర గ్రహణాన్ని నేరుగా కళ్ళతో చూడటం సురక్షితం.","sw.solTry":"ప్రయత్నించండి: చంద్రుని వయసు స్లైడర్‌ను 0 కి తెచ్చి, చంద్రుని కింద ఉన్న పేరు \"సూర్య గ్రహణం\" గా మారడం చూడండి.","sw.lunTry":"ప్రయత్నించండి: చంద్రుని వయసు స్లైడర్‌ను 15 కి తెచ్చి, చంద్రుని కింద ఉన్న పేరు \"చంద్ర గ్రహణం\" గా మారడం చూడండి.","sw.tide1":"సముద్ర తీరంలో సముద్రం రోజుకు రెండుసార్లు పెరిగి తగ్గుతుంది. చంద్రుని వయసు {a} రోజులు ({ph}), పోటు తేడా (ఎక్కువ నీరు, తక్కువ నీరు మధ్య తేడా) సుమారు <b>{R} m</b> (మీటర్లు).","sw.tide2":"చంద్రుని ఆకర్షణ సముద్రాలను రెండు <b>ఉబ్బులుగా</b> సాగదీస్తుంది. భూమి వాటి కింద తిరుగుతుంది, కాబట్టి రోజుకు రెండు పోట్లు వస్తాయి. సూర్యుడు కూడా లాగుతాడు, సగం కంటే కొంచెం తక్కువగా.","sw.spring":"అమావాస్య లేదా పౌర్ణమి దగ్గర సూర్యుడు, చంద్రుడు ఒకే రేఖలో లాగి ఒకరికొకరు సహాయపడతారు: <b>పెద్ద పోటు</b> వస్తుంది.","sw.neap":"సగం చంద్రుని దగ్గర సూర్యుడు, చంద్రుడు లంబ కోణంలో లాగి కొంతవరకు రద్దు చేసుకుంటారు: <b>చిన్న పోటు</b> వస్తుంది.","sw.medium":"సూర్యుడు, చంద్రుడు కొంతవరకు ఒకే రేఖలో ఉన్నారు, కాబట్టి ఇది <b>మధ్యస్థ పోటు</b>: అతి పెద్ద (పెద్ద పోటు), అతి చిన్న (చిన్న పోటు) పోట్ల మధ్య.","sw.tideTry":"ప్రయత్నించండి: చంద్రుని వయసు స్లైడర్‌ను 7 (సగం చంద్రుడు) కి, తర్వాత 15 (పౌర్ణమి) కి తెచ్చి, పోటు తేడా మారడం చూడండి.",
  "name":"భూమి, చంద్రుడు, సూర్యుడు: రాత్రి పగలు, ఋతువులు, చంద్ర కళలు, గ్రహణాలు",
  "fsub":"h = మధ్యాహ్నం సూర్యుని ఎత్తు, φ = మీ అక్షాంశం, δ = మధ్యాహ్న సూర్యుడు నడినెత్తిన ఉండే అక్షాంశం (జూన్ 21న +23.4°, డిసెంబరు 21న −23.4°)",
  "idea":"భూమి రోజుకు ఒకసారి తన చుట్టూ తాను తిరుగుతుంది, కాబట్టి సగం భాగంలో పగలు, సగంలో రాత్రి. తన అక్షం 23.4° వంగి ఉండగా సంవత్సరానికి ఒకసారి సూర్యుని చుట్టూ తిరుగుతుంది, దాని వల్ల ఋతువులు వస్తాయి. చంద్రుడు 29.5 రోజులకు ఒకసారి భూమి చుట్టూ తిరుగుతాడు: అతని వెలుగు భాగంలో వేర్వేరు భాగాలు కనిపిస్తాయి (కళలు); సూర్యుడు, భూమి, చంద్రుడు ఒకే రేఖలో వస్తే నీడ వల్ల గ్రహణం ఏర్పడుతుంది.",
  "p.day":"సంవత్సరంలో రోజు","p.lat":"అక్షాంశం","p.age":"చంద్రుని వయసు (రోజులు)",
  "ex.sunrise":"🌅 సూర్యోదయం, సూర్యాస్తమయం, పగటి నిడివి","ex.seasons":"☀️ ఋతువులు ఎందుకు వస్తాయి","ex.phases":"🌓 చంద్రుని కళలు","ex.solar":"🌑 సూర్య గ్రహణం","ex.lunar":"🌕 చంద్ర గ్రహణం","ex.tides":"🌊 సముద్ర తీరంలో ఆటుపోట్లు",
  "v.dec":"మధ్యాహ్న సూర్యుడు నడినెత్తిన","v.len":"పగటి వెలుగు","v.alt":"మధ్యాహ్నం సూర్యుని ఎత్తు","v.lit":"చంద్రుని వెలుగు భాగం","v.ecl":"గ్రహణం","v.tide":"పోటు తేడా (సాధారణ తీరం)",
  "ph.new":"అమావాస్య","ph.wxc":"పెరిగే నెలవంక","ph.fq":"శుక్ల అష్టమి (మొదటి పావు)","ph.wxg":"పెరిగే ఉబ్బిన చంద్రుడు","ph.full":"పౌర్ణమి","ph.wng":"తరిగే ఉబ్బిన చంద్రుడు","ph.lq":"కృష్ణ అష్టమి (చివరి పావు)","ph.wnc":"తరిగే నెలవంక",
  "mon":"జనవరి,ఫిబ్రవరి,మార్చి,ఏప్రిల్,మే,జూన్,జూలై,ఆగస్టు,సెప్టెంబరు,అక్టోబరు,నవంబరు,డిసెంబరు",
  "t1s":"రోజు {d} ({date}): మధ్యాహ్న సూర్యుడు {dec} వద్ద నడినెత్తిన ఉన్నాడు. అక్షాంశం {lat} వద్ద పగటి వెలుగు {h} గంటలు, మధ్యాహ్న సూర్యుడు క్షితిజం నుండి {alt}° ఎత్తులో ఉంటాడు.",
  "t1m":"చంద్రుని వయసు {a} రోజులు: కనిపించే బింబంలో {lit} % వెలుగుతోంది ({ph}). పౌర్ణమికి {f} రోజులు, అమావాస్యకు {n} రోజులు.",
  "t2.sunrise":"ఎందుకు: భూమి 24 గంటల్లో ఒకసారి పడమర నుండి తూర్పుకు తిరుగుతుంది, కాబట్టి సూర్యుడు తూర్పున ఉదయించి పడమర అస్తమిస్తున్నట్లు కనిపిస్తాడు. సూర్యుని వైపు ఉన్న సగానికే పగలు; పగలు-రాత్రి సరిహద్దు భూమి అంతటా కదులుతుంది.",
  "t3.sunrise":"అడగండి: అక్షాంశాన్ని 66° చేయండి. ధ్రువాల దగ్గర వేసవిలో పగలు ఎందుకు అంత పొడవు? అక్కడ చలికాలంలో ఏమవుతుంది?",
  "t4.sunrise":"భారతదేశం మొత్తం ఒకే గడియార సమయం (82.5° తూర్పు) పాటిస్తుంది, అయినా అరుణాచల్ ప్రదేశ్‌లో గుజరాత్ కంటే సుమారు రెండు గంటలు ముందే సూర్యోదయం. అదే కారణంతో అమెరికాలో అనేక సమయ మండలాలు ఉన్నాయి.",
  "t2.seasons":"ఎందుకు: అక్షం సంవత్సరమంతా ఒకే వైపు 23.4° వంగి ఉంటుంది. మీ అర్ధగోళం సూర్యుని వైపు వంగినప్పుడు ఎండ నిటారుగా పడుతుంది (ప్రతి చదరపు మీటరుకు ఎక్కువ శక్తి), పగలు పొడవు: వేసవి. దూరం కారణం కాదు: జనవరి మొదట్లో భూమి సూర్యునికి అతి దగ్గరగా ఉంటుంది.",
  "t3.seasons":"అడగండి: ఏ రెండు రోజుల్లో అన్ని చోట్లా పగలు సుమారు 12 గంటలు? (విషువత్తులు, సుమారు మార్చి 20, సెప్టెంబరు 23.) జూన్ 21న మధ్యాహ్న సూర్యుడు ఎక్కడ నడినెత్తిన ఉంటాడు? (కర్కట రేఖ, 23.4° ఉత్తరం.)",
  "t4.seasons":"జూన్, డిసెంబరు అయనాంతాలను, రెండు విషువత్తులను ప్రాచీన ఖగోళ పరిశీలకులు గమనించారు. ఆర్యభటుడు (జననం క్రీ.శ. 476) సంవత్సరం నిడివిని లెక్కించాడు; డిసెంబరు అయనాంతం తర్వాత సూర్యుని ఉత్తర దిశ ప్రయాణం ఉత్తరాయణం, మకర సంక్రాంతి వంటి పండుగలతో ముడిపడి ఉంది.",
  "t2.phases":"ఎందుకు: సూర్యుడు ఎప్పుడూ చంద్రునిలో సగాన్ని వెలిగిస్తాడు. చంద్రుడు భూమి చుట్టూ తిరిగేటప్పుడు ఆ వెలుగు భాగంలో ఎక్కువ లేదా తక్కువ కనిపిస్తుంది. కళలు భూమి నీడ వల్ల రావు.",
  "t3.phases":"అడగండి: సూర్యాస్తమయం తర్వాత పడమరలో సన్నని నెలవంక కనిపిస్తోంది. చంద్రుడు పెరుగుతున్నాడా, తరుగుతున్నాడా? వారం తర్వాత ఎలా కనిపిస్తాడు?",
  "t4.phases":"చాంద్రమాసం 29.5 రోజులు, కాబట్టి 12 చాంద్రమాసాలు = 354 రోజులు, సౌర సంవత్సరం కంటే 11 రోజులు తక్కువ. పూర్తిగా చాంద్ర పంచాంగం (హిజ్రీ వంటిది) ఋతువుల్లో జరుగుతూ పోతుంది; భారతీయ చాంద్రసౌర పంచాంగాలు సుమారు 2.7 ఏళ్లకు ఒకసారి అధిక మాసం కలుపుతాయి. సౌర క్యాలెండరు 4 ఏళ్లకు ఒక లీపు రోజు కలుపుతుంది.",
  "t2.solar":"ఎందుకు: అమావాస్య నాడు చంద్రుడు సూర్యునికి, భూమికి మధ్య ఉంటాడు. అతని నీడ చిన్నది, కాబట్టి సంపూర్ణ సూర్య గ్రహణం భూమిపై ఒక సన్నని పట్టీలో మాత్రమే కనిపిస్తుంది.",
  "t3.solar":"అడగండి: ప్రతి అమావాస్యకు సూర్య గ్రహణం ఎందుకు రాదు? (చంద్రుని కక్ష్య సుమారు 5° వంగి ఉంది, కాబట్టి నీడ సాధారణంగా భూమికి పైగా లేదా కిందగా వెళ్తుంది.)",
  "t4.solar":"గ్రహణ సమయంలో కూడా సూర్యుని నేరుగా చూడకండి: ధృవీకరించిన గ్రహణ కళ్లద్దాలు లేదా సూదిబెజ్జం ప్రొజెక్టరు వాడండి. ఆర్యభటుడు గ్రహణాలను భూమి, చంద్రుల నీడలతో వివరించాడు.",
  "t2.lunar":"ఎందుకు: పౌర్ణమి నాడు భూమి సూర్యునికి, చంద్రునికి మధ్య ఉంటుంది. ఒకే రేఖలోకి వస్తే చంద్రుడు భూమి నీడలోంచి వెళ్తాడు. భూమి వాతావరణంలో వంగిన సూర్యకాంతి చంద్రుని ఎరుపు-నారింజ రంగులో చూపిస్తుంది.",
  "t3.lunar":"అడగండి: చంద్ర గ్రహణాన్ని ఎవరు చూడగలరు — భూమిపై సన్నని పట్టీలోని వారా, రాత్రి వైపు ఉన్న అందరూనా? ఎందుకు?",
  "t4.lunar":"చంద్ర గ్రహణాన్ని కంటితో చూడటం సురక్షితం. చంద్రునిపై భూమి నీడ గుండ్రని అంచు, భూమి గుండ్రంగా ఉందనడానికి తొలి సాక్ష్యం.",
  "t2.tides":"ఎందుకు: చంద్రుడు భూమి దగ్గరి వైపును దూరపు వైపు కంటే ఎక్కువగా లాగుతాడు, కాబట్టి సముద్రాలు రెండు ఉబ్బులుగా సాగుతాయి. భూమి వాటి కింద తిరుగుతుంది: రోజుకు రెండు పోట్లు, సుమారు 12 గంటల 25 నిమిషాల తేడాతో.",
  "t3.tides":"అడగండి: అమావాస్య, పౌర్ణమి దగ్గర పోట్లు ఎందుకు అతి పెద్దవి (పెద్ద పోటు), అష్టమి నాడు అతి చిన్నవి (చిన్న పోటు)?",
  "t4.tides":"జాలర్లు, ఓడరేవులు పోటు పట్టికలు చూస్తారు. భారతదేశంలోని ఖంభాత్ సింధుశాఖ, కెనడాలోని ఫండీ అఖాతంలో పోటు తేడా చాలా ఎక్కువ; పోటు విద్యుత్ కేంద్రాలు ఈ ఎక్కుడు-దిగుడును వాడుకుంటాయి.",
  "q1":"బోర్డుపై: రోజు {d}, అక్షాంశం {lat}°, చంద్రుని వయసు {a} రోజులు. δ (మధ్యాహ్న సూర్యుడు నడినెత్తిన ఉండే చోటు), మధ్యాహ్న సూర్యుని ఎత్తు, చంద్రుని వెలుగు భాగం కనుక్కోండి.",
  "a1":"δ = {dec}°, మధ్యాహ్న సూర్యుని ఎత్తు = {h}°, చంద్రుడు {lit} % వెలుగు",
  "q2":"ఈ రాత్రి పౌర్ణమి. {n} రోజుల తర్వాత ఏ కళ కనిపిస్తుంది?",
  "s2a":"పౌర్ణమి నాడు చంద్రుని వయసు 14.8 రోజులు. {n} రోజుల తర్వాత 14.8 + {n} = {s} రోజులు",
  "s2b":"ఒక చక్రం 29.5 రోజులు: {s} రోజులు అంటే చక్రంలో {a} రోజులు; కళల జాబితాతో పోల్చండి",
  "q3":"అక్షాంశం {L}° ఉత్తరం వద్ద జూన్ 21న, డిసెంబరు 21న మధ్యాహ్న సూర్యుడు ఎంత ఎత్తులో ఉంటాడు?",
  "s3a":"జూన్ 21: δ = +23.4°, ఎత్తు = 90° − |{L} − 23.4| = {a}°",
  "s3b":"డిసెంబరు 21: δ = −23.4°, ఎత్తు = 90° − ({L} + 23.4) = {b}°",
  "a3":"జూన్‌లో {a}°, డిసెంబరులో {b}°",
  "q4":"చాంద్ర సంవత్సరం 29.5 రోజుల 12 నెలలు. ఇది 365 రోజుల సౌర సంవత్సరం కంటే ఎన్ని రోజులు తక్కువ? పూర్తిగా చాంద్ర పంచాంగంలోని పండుగ {y} ఏళ్లలో ఎంత జరుగుతుంది?",
  "s4a":"చాంద్ర సంవత్సరం = 12 × 29.5 = 354 రోజులు",
  "s4b":"365 − 354 = ఏటా 11 రోజులు",
  "s4c":"{y} × 11 = {z} రోజులు ముందుగా",
  "a4":"ఏటా 11 రోజులు, కాబట్టి {y} ఏళ్ల తర్వాత {z} రోజులు ముందుగా",
  "q5":"భూమి సూర్యుని చుట్టూ తిరగడానికి 365.2422 రోజులు పడుతుంది. {Y} లీపు సంవత్సరమా?",
  "s5a":"నియమం: 4 తో భాగించబడే సంవత్సరం లీపు సంవత్సరం, కానీ శతాబ్ది సంవత్సరం 400 తో కూడా భాగించబడాలి",
  "a5y":"అవును: {Y} లీపు సంవత్సరం (366 రోజులు)","a5n":"కాదు: {Y} లో 365 రోజులు",
  "c.day":"పగలు","c.night":"రాత్రి","c.sunover":"నడినెత్తిన సూర్యుడు","c.place":"మీ ప్రదేశం","c.eq":"భూమధ్య రేఖ","c.time":"స్థానిక సమయం {t}","c.rise":"ఉదయం {a} · అస్తమయం {b}",
  "c.daylen":"పగలు {h} గంటలు","c.noon":"మధ్యాహ్న సూర్యుడు {h}°","c.spin":"భూమి 24 గంటల్లో ఒకసారి తిరుగుతుంది","c.sol":"అయనాంతం","c.equi":"విషువత్తు","c.axis":"అక్షం 23.4° వంపు",
  "c.spread":"అదే కిరణపుంజం × {w} విస్తరించింది","c.moon":"చంద్రుడు","c.earth":"భూమి","c.light":"సూర్యకాంతి","c.shadow":"భూమి నీడ","c.view":"భూమి నుండి కనిపించేది",
  "c.solar":"సూర్య గ్రహణం","c.lunar":"చంద్ర గ్రహణం","c.none":"ఇప్పుడు గ్రహణం లేదు","c.scale":"స్కేలు ప్రకారం కాదు","c.hi":"పోటు","c.lo":"ఆటు","c.range":"తేడా {r} m",
  "c.spring":"పెద్ద పోటు","c.neap":"చిన్న పోటు","c.mid":"మధ్యస్థ పోటు","c.N":"ఉ","c.S":"ద"
 },
 ta:{
   "sw.seas1":"இன்று {date} (ஆண்டின் நாள் எண் {day}). நீங்கள் அட்சரேகை {lat} இல் வசிக்கிறீர்கள் (அட்சரேகை: நிலநடுக்கோட்டிலிருந்து நீங்கள் எவ்வளவு வடக்கே அல்லது தெற்கே இருக்கிறீர்கள்).","sw.sun1":"{date} அன்று (ஆண்டின் நாள் எண் {day}) அட்சரேகை {lat} இல் சூரியன் உதிப்பதையும் மறைவதையும் பார்க்கிறீர்கள் (அட்சரேகை: நிலநடுக்கோட்டிலிருந்து நீங்கள் எவ்வளவு வடக்கே அல்லது தெற்கே இருக்கிறீர்கள்).","sw.seas2":"பூமியின் அச்சு (அது சுழலும் கோடு) 23.4° <b>சாய்ந்துள்ளது</b>. ஆண்டு முழுவதும் முதலில் பூமியின் ஒரு பாதி சூரியனை நோக்கிச் சாய்கிறது, பிறகு மறு பாதி: அதுவே <b>பருவங்களை</b> உண்டாக்குகிறது.","sw.sun2":"பூமி ஒவ்வொரு 24 மணி நேரத்திலும் ஒருமுறை <b>சுழல்கிறது</b>: சூரியனை நோக்கிய பாதியில் பகல், மறு பாதியில் இரவு. பூமியின் சாய்வால் கோடையில் பகல் நீளமாகவும் குளிர்காலத்தில் குறுகியதாகவும் இருக்கிறது.","sw.noon":"இன்று நண்பகல் சூரியன் அட்சரேகை {dec} இல் நேர் தலைக்கு மேல் இருக்கிறது. நீங்கள் அங்கிருந்து {gap}° தொலைவில் இருக்கிறீர்கள், எனவே உங்கள் இடத்தில் நண்பகல் சூரியன் அடிவானத்துக்கு மேல் 90 − {gap} = <b>{alt}°</b> உயரத்தில் இருக்கிறது.","sw.seasLong":"பகல் வெளிச்சம் <b>{L} மணி நேரம்</b> நீடிக்கிறது, இரவை விட அதிகம், கோடையைப் போல. உயரத்தில் உள்ள சூரியன் அதிகம் சூடாக்கும், ஏனெனில் அதன் ஒளி சிறிய இடத்தில் விழுகிறது. இங்கே ஒவ்வொரு சூரியக் கதிரும் தலைக்கு மேலுள்ள சூரியனை விட {sp} மடங்கு பரப்பில் பரவுகிறது.","sw.seasShort":"பகல் வெளிச்சம் <b>{L} மணி நேரம்</b> நீடிக்கிறது, இரவை விடக் குறைவு, குளிர்காலத்தைப் போல. உயரத்தில் உள்ள சூரியன் அதிகம் சூடாக்கும், ஏனெனில் அதன் ஒளி சிறிய இடத்தில் விழுகிறது. இங்கே ஒவ்வொரு சூரியக் கதிரும் தலைக்கு மேலுள்ள சூரியனை விட {sp} மடங்கு பரப்பில் பரவுகிறது.","sw.seasEq":"பகல் வெளிச்சம் <b>{L} மணி நேரம்</b> நீடிக்கிறது, ஏறக்குறைய இரவுக்குச் சமம், சம இரவு நாளைப் போல (பகலும் இரவும் சமம்). உயரத்தில் உள்ள சூரியன் அதிகம் சூடாக்கும், ஏனெனில் அதன் ஒளி சிறிய இடத்தில் விழுகிறது. இங்கே ஒவ்வொரு சூரியக் கதிரும் தலைக்கு மேலுள்ள சூரியனை விட {sp} மடங்கு பரப்பில் பரவுகிறது.","sw.sunLong":"பகல் வெளிச்சம் <b>{L} மணி நேரம்</b> நீடிக்கிறது, எனவே இரவு 24 − {L} = {n} மணி நேரம். பகல் இரவை விட நீளம், கோடையைப் போல.","sw.sunShort":"பகல் வெளிச்சம் <b>{L} மணி நேரம்</b> நீடிக்கிறது, எனவே இரவு 24 − {L} = {n} மணி நேரம். பகல் இரவை விடக் குறுகியது, குளிர்காலத்தைப் போல.","sw.sunEq":"பகல் வெளிச்சம் <b>{L} மணி நேரம்</b> நீடிக்கிறது, எனவே இரவு 24 − {L} = {n} மணி நேரம். பகல் ஏறக்குறைய இரவுக்குச் சமம், சம இரவு நாளைப் போல (பகலும் இரவும் சமம்).","sw.sunTry":"முயன்று பாருங்கள்: ஆண்டின் நாள் நகர்த்தியை நகர்த்தி, தங்க நிற \"தலைக்கு மேல் சூரியன்\" கோடும் பகல் மணி நேரமும் மாறுவதைப் பாருங்கள்.","sw.almost0":"கிட்டத்தட்ட 0","sw.whenNew":"இப்போது அமாவாசை; பௌர்ணமி {t} நாட்களில் வரும்.","sw.whenFull":"இப்போது பௌர்ணமி; அமாவாசை {t} நாட்களில் வரும்.","sw.whenBoth":"பௌர்ணமி {f} நாட்களில் வரும், அமாவாசை {n} நாட்களில் வரும்.","sw.ph1":"நிலாவின் வயது {a} நாட்கள் (கடந்த அமாவாசையிலிருந்து ஆன நாட்கள்). இன்றிரவு நாம் பார்க்கும் வட்டத்தில் {lit} % ஒளிர்கிறது: <b>{ph}</b>.","sw.ph2":"சூரியன் எப்போதும் நிலாவின் <b>பாதியை</b> ஒளிரச் செய்கிறது. நிலா 29.5 நாட்களில் பூமியைச் சுற்றும்போது அந்த ஒளிரும் பாதியில் சில நேரம் அதிகமாகவும் சில நேரம் குறைவாகவும் பார்க்கிறோம். கலைகளுக்குப் பூமியின் நிழல் காரணம் அல்ல.","sw.waxing":"ஒளிரும் பகுதி ஒவ்வோர் இரவும் வளர்கிறது (<b>வளர்பிறை</b>).","sw.waning":"ஒளிரும் பகுதி ஒவ்வோர் இரவும் தேய்கிறது (<b>தேய்பிறை</b>).","sw.phTry":"முயன்று பாருங்கள்: நிலவின் வயது நகர்த்தியை நகர்த்தி, நிலாவின் படமும் அதன் கலையின் பெயரும் மாறுவதைப் பாருங்கள்.","sw.sol1":"நிலாவின் வயது {a} நாட்கள் (கடந்த அமாவாசையிலிருந்து ஆன நாட்கள்). இன்று சூரியன் மறைக்கப்படுமா? ({ph})","sw.lun1":"நிலாவின் வயது {a} நாட்கள் (கடந்த அமாவாசையிலிருந்து ஆன நாட்கள்). இன்றிரவு நிலா இருண்டு சிவப்பாகுமா? ({ph})","sw.sol2":"நிலா சூரியனுக்கும் பூமிக்கும் நேர் இடையே செல்லும்போது <b>சூரிய கிரகணம்</b> நிகழ்கிறது; அப்போது நிலாவின் நிழல் பூமியில் விழுகிறது. இது <b>அமாவாசை</b> அருகே மட்டுமே நடக்க முடியும்.","sw.lun2":"பூமி சூரியனுக்கும் நிலாவுக்கும் நேர் இடையே இருக்கும்போது <b>சந்திர கிரகணம்</b> நிகழ்கிறது; அப்போது நிலா பூமியின் நிழலுக்குள் செல்கிறது. இது <b>பௌர்ணமி</b> அருகே மட்டுமே நடக்க முடியும்.","sw.solYes":"இங்கே நிலா அமாவாசைக்கு அருகில் உள்ளது, எனவே மூன்றும் ஒரே கோட்டில் வர முடியும்: பலகை சூரிய கிரகணத்தைக் காட்டுகிறது. இது ஒவ்வொரு மாதமும் நடப்பதில்லை, ஏனெனில் நிலாவின் பாதை சற்றுச் சாய்ந்துள்ளது.","sw.lunYes":"இங்கே நிலா பௌர்ணமிக்கு அருகில் உள்ளது, எனவே மூன்றும் ஒரே கோட்டில் வர முடியும்: பலகை சந்திர கிரகணத்தைக் காட்டுகிறது. இது ஒவ்வொரு மாதமும் நடப்பதில்லை, ஏனெனில் நிலாவின் பாதை சற்றுச் சாய்ந்துள்ளது.","sw.solNo":"இங்கே நிலா அமாவாசைக்கு அருகில் இல்லை, எனவே சூரியன், பூமி, நிலா ஒரே கோட்டில் இல்லை: இப்போது <b>கிரகணம் இல்லை</b>.","sw.lunNo":"இங்கே நிலா பௌர்ணமிக்கு அருகில் இல்லை, எனவே சூரியன், பூமி, நிலா ஒரே கோட்டில் இல்லை: இப்போது <b>கிரகணம் இல்லை</b>.","sw.solSafe":"பாதுகாப்பு: கிரகணத்தின்போதும் சூரியனை ஒருபோதும் நேரடியாகப் பார்க்காதீர்கள். சான்றளிக்கப்பட்ட கிரகணக் கண்ணாடி அல்லது ஊசித்துளை வீழ்த்தியைப் பயன்படுத்துங்கள்.","sw.lunSafe":"சந்திர கிரகணத்தை வெறுங்கண்ணால் பார்ப்பது பாதுகாப்பானது.","sw.solTry":"முயன்று பாருங்கள்: நிலவின் வயது நகர்த்தியை 0 க்குக் கொண்டுவந்து, நிலாவுக்குக் கீழே உள்ள பெயர் \"சூரிய கிரகணம்\" என மாறுவதைப் பாருங்கள்.","sw.lunTry":"முயன்று பாருங்கள்: நிலவின் வயது நகர்த்தியை 15 க்குக் கொண்டுவந்து, நிலாவுக்குக் கீழே உள்ள பெயர் \"சந்திர கிரகணம்\" என மாறுவதைப் பாருங்கள்.","sw.tide1":"கடற்கரையில் கடல் நாளுக்கு இருமுறை ஏறி இறங்குகிறது. நிலாவின் வயது {a} நாட்கள் ({ph}), ஓத வேறுபாடு (உயர் நீருக்கும் தாழ் நீருக்கும் இடையிலான இடைவெளி) சுமார் <b>{R} m</b> (மீட்டர்).","sw.tide2":"நிலாவின் ஈர்ப்பு கடல்களை இரண்டு <b>புடைப்புகளாக</b> இழுக்கிறது. பூமி அவற்றின் கீழ் சுழல்கிறது, எனவே நாளுக்கு இரண்டு உயர் ஓதங்கள் வருகின்றன. சூரியனும் இழுக்கிறது, பாதியை விடச் சற்றுக் குறைவாக.","sw.spring":"அமாவாசை அல்லது பௌர்ணமி அருகே சூரியனும் நிலாவும் ஒரே கோட்டில் இழுத்து ஒன்றுக்கொன்று உதவுகின்றன: <b>பெரு ஓதம்</b> வருகிறது.","sw.neap":"அரை நிலா அருகே சூரியனும் நிலாவும் செங்கோணத்தில் இழுத்து ஓரளவு சமன் செய்கின்றன: <b>சிறு ஓதம்</b> வருகிறது.","sw.medium":"சூரியனும் நிலாவும் ஓரளவு ஒரே கோட்டில் உள்ளன, எனவே இது <b>நடுத்தர ஓதம்</b>: மிகப் பெரிய (பெரு ஓதம்), மிகச் சிறிய (சிறு ஓதம்) ஓதங்களுக்கு இடையே.","sw.tideTry":"முயன்று பாருங்கள்: நிலவின் வயது நகர்த்தியை 7 (அரை நிலா), பிறகு 15 (பௌர்ணமி) க்குக் கொண்டுவந்து, ஓத வேறுபாடு மாறுவதைப் பாருங்கள்.",
  "name":"பூமி, நிலா, சூரியன்: இரவு பகல், பருவங்கள், நிலவின் கலைகள், கிரகணங்கள்",
  "fsub":"h = நண்பகல் சூரியனின் உயரம், φ = உங்கள் அட்சரேகை, δ = நண்பகல் சூரியன் உச்சியில் இருக்கும் அட்சரேகை (ஜூன் 21 அன்று +23.4°, டிசம்பர் 21 அன்று −23.4°)",
  "idea":"பூமி நாளுக்கு ஒருமுறை தன்னைத்தானே சுற்றுகிறது, அதனால் பாதியில் பகல், பாதியில் இரவு. தன் அச்சை 23.4° சாய்த்தபடி ஆண்டுக்கு ஒருமுறை சூரியனைச் சுற்றுகிறது; இதனால் பருவங்கள் உண்டாகின்றன. நிலா 29.5 நாளுக்கு ஒருமுறை பூமியைச் சுற்றுகிறது: அதன் ஒளி பெற்ற பாதியின் வெவ்வேறு பகுதிகளைக் காண்கிறோம் (கலைகள்); சூரியன், பூமி, நிலா ஒரே நேர்கோட்டில் வந்தால் நிழலால் கிரகணம் ஏற்படுகிறது.",
  "p.day":"ஆண்டின் நாள்","p.lat":"அட்சரேகை","p.age":"நிலவின் வயது (நாள்)",
  "ex.sunrise":"🌅 சூரிய உதயம், மறைவு, பகல் நீளம்","ex.seasons":"☀️ பருவங்கள் ஏன் வருகின்றன","ex.phases":"🌓 நிலவின் கலைகள்","ex.solar":"🌑 சூரிய கிரகணம்","ex.lunar":"🌕 சந்திர கிரகணம்","ex.tides":"🌊 கடற்கரையில் ஓதங்கள்",
  "v.dec":"நண்பகல் சூரியன் உச்சியில்","v.len":"பகல் ஒளி","v.alt":"நண்பகல் சூரியனின் உயரம்","v.lit":"நிலவின் ஒளிப் பகுதி","v.ecl":"கிரகணம்","v.tide":"ஓத வேறுபாடு (வழக்கமான கடற்கரை)",
  "ph.new":"அமாவாசை","ph.wxc":"வளர்பிறை","ph.fq":"வளர்பிறை அஷ்டமி (முதல் கால்)","ph.wxg":"வளர்பிறை முக்கால் நிலா","ph.full":"பௌர்ணமி","ph.wng":"தேய்பிறை முக்கால் நிலா","ph.lq":"தேய்பிறை அஷ்டமி (கடைசி கால்)","ph.wnc":"தேய்பிறை",
  "mon":"ஜனவரி,பிப்ரவரி,மார்ச்,ஏப்ரல்,மே,ஜூன்,ஜூலை,ஆகஸ்ட்,செப்டம்பர்,அக்டோபர்,நவம்பர்,டிசம்பர்",
  "t1s":"நாள் {d} ({date}): நண்பகல் சூரியன் {dec} இல் உச்சியில் உள்ளது. அட்சரேகை {lat} இல் பகல் ஒளி {h} மணி நேரம், நண்பகல் சூரியன் அடிவானத்திலிருந்து {alt}° உயரத்தில்.",
  "t1m":"நிலவின் வயது {a} நாள்: தெரியும் வட்டில் {lit} % ஒளிர்கிறது ({ph}). பௌர்ணமிக்கு {f} நாள், அமாவாசைக்கு {n} நாள்.",
  "t2.sunrise":"ஏன்: பூமி 24 மணி நேரத்தில் ஒருமுறை மேற்கிலிருந்து கிழக்காகச் சுழல்கிறது; அதனால் சூரியன் கிழக்கில் உதித்து மேற்கில் மறைவது போலத் தெரிகிறது. சூரியனை நோக்கிய பாதிக்கு மட்டுமே பகல்; பகல்-இரவு எல்லை பூமி முழுவதும் நகர்கிறது.",
  "t3.sunrise":"கேளுங்கள்: அட்சரேகையை 66° ஆக்குங்கள். துருவங்களின் அருகே கோடையில் பகல் ஏன் இவ்வளவு நீளம்? அங்கே குளிர்காலத்தில் என்ன நடக்கும்?",
  "t4.sunrise":"இந்தியா முழுவதும் ஒரே கடிகார நேரம் (82.5° கிழக்கு), ஆனாலும் அருணாச்சலப் பிரதேசத்தில் குஜராத்தைவிட சுமார் இரண்டு மணி நேரம் முன்பே சூரியன் உதிக்கிறது. இதே காரணத்தால் அமெரிக்காவில் பல நேர மண்டலங்கள் உள்ளன.",
  "t2.seasons":"ஏன்: அச்சு ஆண்டு முழுவதும் ஒரே பக்கம் 23.4° சாய்ந்திருக்கிறது. உங்கள் அரைக்கோளம் சூரியனை நோக்கிச் சாயும்போது வெயில் செங்குத்தாக விழுகிறது (ஒவ்வொரு சதுர மீட்டருக்கும் அதிக ஆற்றல்), பகல் நீளமாகிறது: கோடை. தொலைவு காரணம் அல்ல: ஜனவரி தொடக்கத்தில் பூமி சூரியனுக்கு மிக அருகில் இருக்கும்.",
  "t3.seasons":"கேளுங்கள்: எந்த இரண்டு நாள்களில் எல்லா இடத்திலும் பகல் சுமார் 12 மணி நேரம்? (சம இரவு நாள்கள், சுமார் மார்ச் 20, செப்டம்பர் 23.) ஜூன் 21 அன்று நண்பகல் சூரியன் எங்கே உச்சியில் இருக்கும்? (கடகரேகை, 23.4° வடக்கு.)",
  "t4.seasons":"ஜூன், டிசம்பர் கதிர்த்திருப்பங்களையும் இரண்டு சம இரவு நாள்களையும் பழங்கால வான் நோக்கர்கள் கவனித்தனர். ஆரியபட்டர் (பிறப்பு கி.பி. 476) ஆண்டின் நீளத்தைக் கணக்கிட்டார்; டிசம்பர் கதிர்த்திருப்பத்துக்குப் பின் சூரியனின் வடக்கு நோக்கிய பயணம் உத்தராயணம், பொங்கல்/மகர சங்கராந்தி போன்ற பண்டிகைகளுடன் தொடர்புடையது.",
  "t2.phases":"ஏன்: சூரியன் எப்போதும் நிலவின் பாதியை ஒளிரச் செய்கிறது. நிலா பூமியைச் சுற்றும்போது அந்த ஒளிப் பாதியில் அதிகமோ குறைவோ தெரிகிறது. கலைகள் பூமியின் நிழலால் ஏற்படுவதில்லை.",
  "t3.phases":"கேளுங்கள்: சூரியன் மறைந்தவுடன் மேற்கில் மெல்லிய பிறை தெரிகிறது. நிலா வளர்கிறதா தேய்கிறதா? ஒரு வாரம் கழித்து எப்படித் தெரியும்?",
  "t4.phases":"சந்திர மாதம் 29.5 நாள்; 12 சந்திர மாதங்கள் = 354 நாள், சூரிய ஆண்டைவிட 11 நாள் குறைவு. முழுச் சந்திர நாட்காட்டி (ஹிஜ்ரி போன்றது) பருவங்களில் நகர்ந்துகொண்டே இருக்கும்; இந்தியச் சந்திர-சூரிய பஞ்சாங்கங்கள் சுமார் 2.7 ஆண்டுக்கு ஒருமுறை அதிக மாதம் சேர்க்கின்றன. சூரிய நாட்காட்டி 4 ஆண்டுக்கு ஒருமுறை நெட்டாண்டு நாள் சேர்க்கிறது.",
  "t2.solar":"ஏன்: அமாவாசையன்று நிலா சூரியனுக்கும் பூமிக்கும் இடையில் இருக்கும். அதன் நிழல் சிறியது, எனவே முழு சூரிய கிரகணம் பூமியில் ஒரு குறுகிய பட்டையில் மட்டுமே தெரியும்.",
  "t3.solar":"கேளுங்கள்: ஒவ்வொரு அமாவாசையிலும் ஏன் சூரிய கிரகணம் வருவதில்லை? (நிலவின் சுற்றுப்பாதை சுமார் 5° சாய்ந்துள்ளது; அதனால் அதன் நிழல் பொதுவாகப் பூமிக்கு மேலோ கீழோ செல்கிறது.)",
  "t4.solar":"கிரகணத்தின்போதும் சூரியனை நேரடியாகப் பார்க்காதீர்கள்: சான்றளிக்கப்பட்ட கிரகணக் கண்ணாடி அல்லது ஊசித்துளை வீழ்த்தி பயன்படுத்துங்கள். ஆரியபட்டர் கிரகணங்களைப் பூமி, நிலவின் நிழல்களால் விளக்கினார்.",
  "t2.lunar":"ஏன்: பௌர்ணமியன்று பூமி சூரியனுக்கும் நிலாவுக்கும் இடையில் இருக்கும். நேர்கோட்டில் வரும்போது நிலா பூமியின் நிழலுக்குள் செல்கிறது. பூமியின் காற்றில் வளைந்த சூரிய ஒளி நிலாவைச் சிவப்பு-ஆரஞ்சு நிறமாகக் காட்டுகிறது.",
  "t3.lunar":"கேளுங்கள்: சந்திர கிரகணத்தை யார் பார்க்க முடியும் — பூமியின் குறுகிய பட்டையில் உள்ளவர்களா, இரவுப் பக்கத்தில் உள்ள அனைவருமா? ஏன்?",
  "t4.lunar":"சந்திர கிரகணத்தை வெறும் கண்ணால் பார்ப்பது பாதுகாப்பானது. நிலவில் பூமியின் நிழலின் வளைந்த விளிம்பு, பூமி உருண்டை என்பதற்கான தொடக்கக்காலச் சான்று.",
  "t2.tides":"ஏன்: நிலா பூமியின் அருகிலுள்ள பக்கத்தைத் தொலைவுப் பக்கத்தைவிட அதிகமாக இழுக்கிறது; அதனால் கடல்கள் இரண்டு புடைப்புகளாக நீள்கின்றன. பூமி அவற்றின் கீழ் சுழல்கிறது: நாளுக்கு இரண்டு உயர் ஓதங்கள், சுமார் 12 மணி 25 நிமிட இடைவெளியில்.",
  "t3.tides":"கேளுங்கள்: அமாவாசை, பௌர்ணமி அருகே ஓதங்கள் ஏன் மிகப் பெரியவை (பெரு ஓதம்), அஷ்டமியில் மிகச் சிறியவை (சிறு ஓதம்)?",
  "t4.tides":"மீனவர்களும் துறைமுகங்களும் ஓத அட்டவணைகளைப் பயன்படுத்துகின்றனர். இந்தியாவின் கம்பாத் வளைகுடாவிலும் கனடாவின் ஃபண்டி விரிகுடாவிலும் ஓத வேறுபாடு மிக அதிகம்; ஓத மின் நிலையங்கள் இந்த ஏற்ற இறக்கத்தைப் பயன்படுத்துகின்றன.",
  "q1":"பலகையில்: நாள் {d}, அட்சரேகை {lat}°, நிலவின் வயது {a} நாள். δ (நண்பகல் சூரியன் உச்சியில் இருக்கும் இடம்), நண்பகல் சூரியனின் உயரம், நிலவின் ஒளிப் பகுதி ஆகியவற்றைக் காண்க.",
  "a1":"δ = {dec}°, நண்பகல் சூரியனின் உயரம் = {h}°, நிலா {lit} % ஒளிர்கிறது",
  "q2":"இன்றிரவு பௌர்ணமி. {n} நாள் கழித்து எந்தக் கலை தெரியும்?",
  "s2a":"பௌர்ணமியில் நிலவின் வயது 14.8 நாள். {n} நாள் கழித்து 14.8 + {n} = {s} நாள்",
  "s2b":"ஒரு சுற்று 29.5 நாள்: {s} நாள் என்றால் சுற்றில் {a} நாள்; கலைப் பட்டியலுடன் ஒப்பிடுக",
  "q3":"அட்சரேகை {L}° வடக்கில் ஜூன் 21, டிசம்பர் 21 அன்று நண்பகல் சூரியன் எவ்வளவு உயரத்தில் இருக்கும்?",
  "s3a":"ஜூன் 21: δ = +23.4°, உயரம் = 90° − |{L} − 23.4| = {a}°",
  "s3b":"டிசம்பர் 21: δ = −23.4°, உயரம் = 90° − ({L} + 23.4) = {b}°",
  "a3":"ஜூனில் {a}°, டிசம்பரில் {b}°",
  "q4":"சந்திர ஆண்டு என்பது 29.5 நாள் கொண்ட 12 மாதங்கள். இது 365 நாள் சூரிய ஆண்டைவிட எத்தனை நாள் குறைவு? முழுச் சந்திர நாட்காட்டியிலுள்ள பண்டிகை {y} ஆண்டுகளில் எவ்வளவு நகரும்?",
  "s4a":"சந்திர ஆண்டு = 12 × 29.5 = 354 நாள்",
  "s4b":"365 − 354 = ஆண்டுக்கு 11 நாள்",
  "s4c":"{y} × 11 = {z} நாள் முன்னதாக",
  "a4":"ஆண்டுக்கு 11 நாள், எனவே {y} ஆண்டுகளில் {z} நாள் முன்னதாக",
  "q5":"பூமி சூரியனைச் சுற்ற 365.2422 நாள் ஆகிறது. {Y} நெட்டாண்டா?",
  "s5a":"விதி: 4 ஆல் வகுபடும் ஆண்டு நெட்டாண்டு; ஆனால் நூற்றாண்டு ஆண்டு 400 ஆலும் வகுபட வேண்டும்",
  "a5y":"ஆம்: {Y} நெட்டாண்டு (366 நாள்)","a5n":"இல்லை: {Y} இல் 365 நாள்",
  "c.day":"பகல்","c.night":"இரவு","c.sunover":"உச்சியில் சூரியன்","c.place":"உங்கள் இடம்","c.eq":"நிலநடுக்கோடு","c.time":"உள்ளூர் நேரம் {t}","c.rise":"உதயம் {a} · மறைவு {b}",
  "c.daylen":"பகல் {h} மணி","c.noon":"நண்பகல் சூரியன் {h}°","c.spin":"பூமி 24 மணியில் ஒருமுறை சுழல்கிறது","c.sol":"கதிர்த்திருப்பம்","c.equi":"சம இரவு நாள்","c.axis":"அச்சு 23.4° சாய்வு",
  "c.spread":"அதே ஒளிக்கற்றை × {w} பரவல்","c.moon":"நிலா","c.earth":"பூமி","c.light":"சூரிய ஒளி","c.shadow":"பூமியின் நிழல்","c.view":"பூமியிலிருந்து தெரிவது",
  "c.solar":"சூரிய கிரகணம்","c.lunar":"சந்திர கிரகணம்","c.none":"இப்போது கிரகணம் இல்லை","c.scale":"அளவுப்படி அல்ல","c.hi":"உயர் ஓதம்","c.lo":"தாழ் ஓதம்","c.range":"வேறுபாடு {r} m",
  "c.spring":"பெரு ஓதம்","c.neap":"சிறு ஓதம்","c.mid":"நடுத்தர ஓதம்","c.N":"வ","c.S":"தெ"
 },
 kn:{
   "sw.seas1":"ಇಂದು {date} (ವರ್ಷದ ದಿನ ಸಂಖ್ಯೆ {day}). ನೀವು ಅಕ್ಷಾಂಶ {lat} ನಲ್ಲಿ ವಾಸಿಸುತ್ತೀರಿ (ಅಕ್ಷಾಂಶ: ಸಮಭಾಜಕ ವೃತ್ತದಿಂದ ನೀವು ಎಷ್ಟು ಉತ್ತರಕ್ಕೆ ಅಥವಾ ದಕ್ಷಿಣಕ್ಕೆ ಇದ್ದೀರಿ).","sw.sun1":"{date} ರಂದು (ವರ್ಷದ ದಿನ ಸಂಖ್ಯೆ {day}) ಅಕ್ಷಾಂಶ {lat} ನಲ್ಲಿ ಸೂರ್ಯ ಉದಯಿಸುವುದನ್ನು ಮತ್ತು ಅಸ್ತಮಿಸುವುದನ್ನು ನೀವು ನೋಡುತ್ತೀರಿ (ಅಕ್ಷಾಂಶ: ಸಮಭಾಜಕ ವೃತ್ತದಿಂದ ನೀವು ಎಷ್ಟು ಉತ್ತರಕ್ಕೆ ಅಥವಾ ದಕ್ಷಿಣಕ್ಕೆ ಇದ್ದೀರಿ).","sw.seas2":"ಭೂಮಿಯ ಅಕ್ಷ (ಅದು ಸುತ್ತ ತಿರುಗುವ ರೇಖೆ) 23.4° <b>ಓರೆಯಾಗಿದೆ</b>. ವರ್ಷದಲ್ಲಿ ಮೊದಲು ಭೂಮಿಯ ಒಂದು ಅರ್ಧ ಸೂರ್ಯನ ಕಡೆ ಬಾಗುತ್ತದೆ, ನಂತರ ಇನ್ನೊಂದು ಅರ್ಧ: ಅದೇ <b>ಋತುಗಳಿಗೆ</b> ಕಾರಣ.","sw.sun2":"ಭೂಮಿ ಪ್ರತಿ 24 ಗಂಟೆಗೆ ಒಮ್ಮೆ <b>ತಿರುಗುತ್ತದೆ</b>: ಸೂರ್ಯನ ಕಡೆಗಿನ ಅರ್ಧಕ್ಕೆ ಹಗಲು, ಇನ್ನೊಂದು ಅರ್ಧಕ್ಕೆ ರಾತ್ರಿ. ಭೂಮಿಯ ಓರೆಯಿಂದ ಬೇಸಿಗೆಯಲ್ಲಿ ಹಗಲು ದೀರ್ಘ, ಚಳಿಗಾಲದಲ್ಲಿ ಚಿಕ್ಕದು.","sw.noon":"ಇಂದು ಮಧ್ಯಾಹ್ನದ ಸೂರ್ಯ ಅಕ್ಷಾಂಶ {dec} ನಲ್ಲಿ ನೇರವಾಗಿ ತಲೆಯ ಮೇಲಿರುತ್ತಾನೆ. ನೀವು ಅಲ್ಲಿಂದ {gap}° ದೂರದಲ್ಲಿದ್ದೀರಿ, ಆದ್ದರಿಂದ ನಿಮ್ಮಲ್ಲಿ ಮಧ್ಯಾಹ್ನದ ಸೂರ್ಯ ದಿಗಂತದಿಂದ 90 − {gap} = <b>{alt}°</b> ಎತ್ತರದಲ್ಲಿರುತ್ತಾನೆ.","sw.seasLong":"ಹಗಲಿನ ಬೆಳಕು <b>{L} ಗಂಟೆ</b> ಇರುತ್ತದೆ, ರಾತ್ರಿಗಿಂತ ಹೆಚ್ಚು, ಬೇಸಿಗೆಯಂತೆ. ಎತ್ತರದ ಸೂರ್ಯ ಹೆಚ್ಚು ಬಿಸಿ ಮಾಡುತ್ತಾನೆ, ಏಕೆಂದರೆ ಅವನ ಬೆಳಕು ಚಿಕ್ಕ ಜಾಗದ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಇಲ್ಲಿ ಪ್ರತಿ ಸೂರ್ಯಕಿರಣ, ತಲೆಯ ಮೇಲಿನ ಸೂರ್ಯನಿಗಿಂತ {sp} ಪಟ್ಟು ಜಾಗದಲ್ಲಿ ಹರಡುತ್ತದೆ.","sw.seasShort":"ಹಗಲಿನ ಬೆಳಕು <b>{L} ಗಂಟೆ</b> ಇರುತ್ತದೆ, ರಾತ್ರಿಗಿಂತ ಕಡಿಮೆ, ಚಳಿಗಾಲದಂತೆ. ಎತ್ತರದ ಸೂರ್ಯ ಹೆಚ್ಚು ಬಿಸಿ ಮಾಡುತ್ತಾನೆ, ಏಕೆಂದರೆ ಅವನ ಬೆಳಕು ಚಿಕ್ಕ ಜಾಗದ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಇಲ್ಲಿ ಪ್ರತಿ ಸೂರ್ಯಕಿರಣ, ತಲೆಯ ಮೇಲಿನ ಸೂರ್ಯನಿಗಿಂತ {sp} ಪಟ್ಟು ಜಾಗದಲ್ಲಿ ಹರಡುತ್ತದೆ.","sw.seasEq":"ಹಗಲಿನ ಬೆಳಕು <b>{L} ಗಂಟೆ</b> ಇರುತ್ತದೆ, ಸುಮಾರು ರಾತ್ರಿಗೆ ಸಮ, ವಿಷುವತ್ ದಿನದಂತೆ (ಹಗಲು ರಾತ್ರಿ ಸಮ). ಎತ್ತರದ ಸೂರ್ಯ ಹೆಚ್ಚು ಬಿಸಿ ಮಾಡುತ್ತಾನೆ, ಏಕೆಂದರೆ ಅವನ ಬೆಳಕು ಚಿಕ್ಕ ಜಾಗದ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಇಲ್ಲಿ ಪ್ರತಿ ಸೂರ್ಯಕಿರಣ, ತಲೆಯ ಮೇಲಿನ ಸೂರ್ಯನಿಗಿಂತ {sp} ಪಟ್ಟು ಜಾಗದಲ್ಲಿ ಹರಡುತ್ತದೆ.","sw.sunLong":"ಹಗಲಿನ ಬೆಳಕು <b>{L} ಗಂಟೆ</b> ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ರಾತ್ರಿ 24 − {L} = {n} ಗಂಟೆ. ಹಗಲು ರಾತ್ರಿಗಿಂತ ದೀರ್ಘ, ಬೇಸಿಗೆಯಂತೆ.","sw.sunShort":"ಹಗಲಿನ ಬೆಳಕು <b>{L} ಗಂಟೆ</b> ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ರಾತ್ರಿ 24 − {L} = {n} ಗಂಟೆ. ಹಗಲು ರಾತ್ರಿಗಿಂತ ಚಿಕ್ಕದು, ಚಳಿಗಾಲದಂತೆ.","sw.sunEq":"ಹಗಲಿನ ಬೆಳಕು <b>{L} ಗಂಟೆ</b> ಇರುತ್ತದೆ, ಆದ್ದರಿಂದ ರಾತ್ರಿ 24 − {L} = {n} ಗಂಟೆ. ಹಗಲು ಸುಮಾರು ರಾತ್ರಿಗೆ ಸಮ, ವಿಷುವತ್ ದಿನದಂತೆ (ಹಗಲು ರಾತ್ರಿ ಸಮ).","sw.sunTry":"ಪ್ರಯತ್ನಿಸಿ: ವರ್ಷದ ದಿನದ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚಿನ್ನದ ಬಣ್ಣದ \"ತಲೆಯ ಮೇಲೆ ಸೂರ್ಯ\" ರೇಖೆ ಮತ್ತು ಹಗಲಿನ ಗಂಟೆಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.almost0":"ಸುಮಾರು 0","sw.whenNew":"ಈಗ ಅಮಾವಾಸ್ಯೆ; ಹುಣ್ಣಿಮೆ {t} ದಿನಗಳಲ್ಲಿ ಬರುತ್ತದೆ.","sw.whenFull":"ಈಗ ಹುಣ್ಣಿಮೆ; ಅಮಾವಾಸ್ಯೆ {t} ದಿನಗಳಲ್ಲಿ ಬರುತ್ತದೆ.","sw.whenBoth":"ಹುಣ್ಣಿಮೆ {f} ದಿನಗಳಲ್ಲಿ, ಅಮಾವಾಸ್ಯೆ {n} ದಿನಗಳಲ್ಲಿ ಬರುತ್ತವೆ.","sw.ph1":"ಚಂದ್ರನ ವಯಸ್ಸು {a} ದಿನ (ಕಳೆದ ಅಮಾವಾಸ್ಯೆಯಿಂದ ಕಳೆದ ದಿನಗಳು). ಇಂದು ರಾತ್ರಿ ನಾವು ಕಾಣುವ ಬಿಂಬದ {lit} % ಹೊಳೆಯುತ್ತಿದೆ: <b>{ph}</b>.","sw.ph2":"ಸೂರ್ಯ ಯಾವಾಗಲೂ ಚಂದ್ರನ <b>ಅರ್ಧ</b> ಭಾಗವನ್ನು ಬೆಳಗುತ್ತಾನೆ. ಚಂದ್ರ 29.5 ದಿನಗಳಲ್ಲಿ ಭೂಮಿಯನ್ನು ಸುತ್ತುವಾಗ ಆ ಬೆಳಗಿದ ಅರ್ಧದ ಕೆಲವೊಮ್ಮೆ ಹೆಚ್ಚು, ಕೆಲವೊಮ್ಮೆ ಕಡಿಮೆ ಭಾಗ ಕಾಣುತ್ತದೆ. ಕಲೆಗಳಿಗೆ ಭೂಮಿಯ ನೆರಳು ಕಾರಣವಲ್ಲ.","sw.waxing":"ಹೊಳೆಯುವ ಭಾಗ ಪ್ರತಿ ರಾತ್ರಿ ಬೆಳೆಯುತ್ತಿದೆ (<b>ಶುಕ್ಲ ಪಕ್ಷ</b>).","sw.waning":"ಹೊಳೆಯುವ ಭಾಗ ಪ್ರತಿ ರಾತ್ರಿ ಕುಗ್ಗುತ್ತಿದೆ (<b>ಕೃಷ್ಣ ಪಕ್ಷ</b>).","sw.phTry":"ಪ್ರಯತ್ನಿಸಿ: ಚಂದ್ರನ ವಯಸ್ಸಿನ ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಚಂದ್ರನ ಚಿತ್ರ ಮತ್ತು ಅದರ ಕಲೆಯ ಹೆಸರು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.sol1":"ಚಂದ್ರನ ವಯಸ್ಸು {a} ದಿನ (ಕಳೆದ ಅಮಾವಾಸ್ಯೆಯಿಂದ ಕಳೆದ ದಿನಗಳು). ಇಂದು ಸೂರ್ಯ ಮರೆಯಾಗಬಹುದೇ? ({ph})","sw.lun1":"ಚಂದ್ರನ ವಯಸ್ಸು {a} ದಿನ (ಕಳೆದ ಅಮಾವಾಸ್ಯೆಯಿಂದ ಕಳೆದ ದಿನಗಳು). ಇಂದು ರಾತ್ರಿ ಚಂದ್ರ ಕಪ್ಪಾಗಿ ಕೆಂಪಾಗಬಹುದೇ? ({ph})","sw.sol2":"ಚಂದ್ರ ಸೂರ್ಯ ಮತ್ತು ಭೂಮಿಯ ನಿಖರವಾಗಿ ನಡುವೆ ಹಾದುಹೋದಾಗ <b>ಸೂರ್ಯ ಗ್ರಹಣ</b> ಆಗುತ್ತದೆ; ಆಗ ಚಂದ್ರನ ನೆರಳು ಭೂಮಿಯ ಮೇಲೆ ಬೀಳುತ್ತದೆ. ಇದು <b>ಅಮಾವಾಸ್ಯೆ</b>ಯ ಬಳಿ ಮಾತ್ರ ಆಗಬಹುದು.","sw.lun2":"ಭೂಮಿ ಸೂರ್ಯ ಮತ್ತು ಚಂದ್ರನ ನಿಖರವಾಗಿ ನಡುವೆ ಇದ್ದಾಗ <b>ಚಂದ್ರ ಗ್ರಹಣ</b> ಆಗುತ್ತದೆ; ಆಗ ಚಂದ್ರ ಭೂಮಿಯ ನೆರಳಿನ ಮೂಲಕ ಸಾಗುತ್ತಾನೆ. ಇದು <b>ಹುಣ್ಣಿಮೆ</b>ಯ ಬಳಿ ಮಾತ್ರ ಆಗಬಹುದು.","sw.solYes":"ಇಲ್ಲಿ ಚಂದ್ರ ಅಮಾವಾಸ್ಯೆಯ ಹತ್ತಿರ ಇದ್ದಾನೆ, ಆದ್ದರಿಂದ ಮೂರೂ ಒಂದೇ ಸಾಲಿಗೆ ಬರಬಹುದು: ಬೋರ್ಡ್ ಸೂರ್ಯ ಗ್ರಹಣ ತೋರಿಸುತ್ತಿದೆ. ಇದು ಪ್ರತಿ ತಿಂಗಳು ಆಗುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ಚಂದ್ರನ ದಾರಿ ಸ್ವಲ್ಪ ಓರೆಯಾಗಿದೆ.","sw.lunYes":"ಇಲ್ಲಿ ಚಂದ್ರ ಹುಣ್ಣಿಮೆಯ ಹತ್ತಿರ ಇದ್ದಾನೆ, ಆದ್ದರಿಂದ ಮೂರೂ ಒಂದೇ ಸಾಲಿಗೆ ಬರಬಹುದು: ಬೋರ್ಡ್ ಚಂದ್ರ ಗ್ರಹಣ ತೋರಿಸುತ್ತಿದೆ. ಇದು ಪ್ರತಿ ತಿಂಗಳು ಆಗುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ಚಂದ್ರನ ದಾರಿ ಸ್ವಲ್ಪ ಓರೆಯಾಗಿದೆ.","sw.solNo":"ಇಲ್ಲಿ ಚಂದ್ರ ಅಮಾವಾಸ್ಯೆಯ ಹತ್ತಿರ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸೂರ್ಯ, ಭೂಮಿ, ಚಂದ್ರ ಒಂದೇ ಸಾಲಿನಲ್ಲಿಲ್ಲ: ಈಗ <b>ಗ್ರಹಣವಿಲ್ಲ</b>.","sw.lunNo":"ಇಲ್ಲಿ ಚಂದ್ರ ಹುಣ್ಣಿಮೆಯ ಹತ್ತಿರ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸೂರ್ಯ, ಭೂಮಿ, ಚಂದ್ರ ಒಂದೇ ಸಾಲಿನಲ್ಲಿಲ್ಲ: ಈಗ <b>ಗ್ರಹಣವಿಲ್ಲ</b>.","sw.solSafe":"ಸುರಕ್ಷತೆ: ಗ್ರಹಣದ ಸಮಯದಲ್ಲೂ ಸೂರ್ಯನನ್ನು ಎಂದಿಗೂ ನೇರವಾಗಿ ನೋಡಬೇಡಿ. ಪ್ರಮಾಣೀಕೃತ ಗ್ರಹಣ ಕನ್ನಡಕ ಅಥವಾ ಸೂಜಿರಂಧ್ರ ಪ್ರೊಜೆಕ್ಟರ್ ಬಳಸಿ.","sw.lunSafe":"ಚಂದ್ರ ಗ್ರಹಣವನ್ನು ಬರಿಗಣ್ಣಿನಿಂದ ನೋಡುವುದು ಸುರಕ್ಷಿತ.","sw.solTry":"ಪ್ರಯತ್ನಿಸಿ: ಚಂದ್ರನ ವಯಸ್ಸಿನ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಗೆ ತಂದು, ಚಂದ್ರನ ಕೆಳಗಿನ ಹೆಸರು \"ಸೂರ್ಯ ಗ್ರಹಣ\" ಎಂದು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.lunTry":"ಪ್ರಯತ್ನಿಸಿ: ಚಂದ್ರನ ವಯಸ್ಸಿನ ಸ್ಲೈಡರ್ ಅನ್ನು 15 ಕ್ಕೆ ತಂದು, ಚಂದ್ರನ ಕೆಳಗಿನ ಹೆಸರು \"ಚಂದ್ರ ಗ್ರಹಣ\" ಎಂದು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.tide1":"ಕಡಲತೀರದಲ್ಲಿ ಸಮುದ್ರ ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಏರಿ ಇಳಿಯುತ್ತದೆ. ಚಂದ್ರನ ವಯಸ್ಸು {a} ದಿನ ({ph}), ಉಬ್ಬರದ ವ್ಯತ್ಯಾಸ (ಏರಿದ ನೀರು ಮತ್ತು ಇಳಿದ ನೀರಿನ ನಡುವಿನ ಅಂತರ) ಸುಮಾರು <b>{R} m</b> (ಮೀಟರ್).","sw.tide2":"ಚಂದ್ರನ ಸೆಳೆತ ಸಾಗರಗಳನ್ನು ಎರಡು <b>ಉಬ್ಬುಗಳಾಗಿ</b> ಹಿಗ್ಗಿಸುತ್ತದೆ. ಭೂಮಿ ಅವುಗಳ ಕೆಳಗೆ ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ದಿನಕ್ಕೆ ಎರಡು ಉಬ್ಬರಗಳು ಬರುತ್ತವೆ. ಸೂರ್ಯನೂ ಎಳೆಯುತ್ತಾನೆ, ಅರ್ಧಕ್ಕಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆ.","sw.spring":"ಅಮಾವಾಸ್ಯೆ ಅಥವಾ ಹುಣ್ಣಿಮೆಯ ಬಳಿ ಸೂರ್ಯ ಮತ್ತು ಚಂದ್ರ ಒಂದೇ ಸಾಲಿನಲ್ಲಿ ಎಳೆದು ಪರಸ್ಪರ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ: ದೊಡ್ಡ <b>ಭರತ ಉಬ್ಬರ</b>.","sw.neap":"ಅರ್ಧ ಚಂದ್ರನ ಬಳಿ ಸೂರ್ಯ ಮತ್ತು ಚಂದ್ರ ಲಂಬ ಕೋನದಲ್ಲಿ ಎಳೆದು ಭಾಗಶಃ ರದ್ದುಗೊಳಿಸುತ್ತಾರೆ: ಚಿಕ್ಕ <b>ಕಿರು ಉಬ್ಬರ</b>.","sw.medium":"ಸೂರ್ಯ ಮತ್ತು ಚಂದ್ರ ಭಾಗಶಃ ಒಂದೇ ಸಾಲಿನಲ್ಲಿದ್ದಾರೆ, ಆದ್ದರಿಂದ ಇದು <b>ಮಧ್ಯಮ ಉಬ್ಬರ</b>: ಅತಿ ದೊಡ್ಡ (ಭರತ) ಮತ್ತು ಅತಿ ಚಿಕ್ಕ (ಕಿರು) ಉಬ್ಬರಗಳ ನಡುವೆ.","sw.tideTry":"ಪ್ರಯತ್ನಿಸಿ: ಚಂದ್ರನ ವಯಸ್ಸಿನ ಸ್ಲೈಡರ್ ಅನ್ನು 7 (ಅರ್ಧ ಚಂದ್ರ) ಕ್ಕೆ, ನಂತರ 15 (ಹುಣ್ಣಿಮೆ) ಕ್ಕೆ ತಂದು, ಉಬ್ಬರದ ವ್ಯತ್ಯಾಸ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಭೂಮಿ, ಚಂದ್ರ, ಸೂರ್ಯ: ಹಗಲು ರಾತ್ರಿ, ಋತುಗಳು, ಚಂದ್ರನ ಕಲೆಗಳು, ಗ್ರಹಣಗಳು",
  "fsub":"h = ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯನ ಎತ್ತರ, φ = ನಿಮ್ಮ ಅಕ್ಷಾಂಶ, δ = ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ ನೆತ್ತಿಯ ಮೇಲಿರುವ ಅಕ್ಷಾಂಶ (ಜೂನ್ 21ರಂದು +23.4°, ಡಿಸೆಂಬರ್ 21ರಂದು −23.4°)",
  "idea":"ಭೂಮಿ ದಿನಕ್ಕೊಮ್ಮೆ ತನ್ನ ಸುತ್ತ ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಅರ್ಧ ಭಾಗದಲ್ಲಿ ಹಗಲು, ಅರ್ಧದಲ್ಲಿ ರಾತ್ರಿ. ತನ್ನ ಅಕ್ಷವನ್ನು 23.4° ಓರೆಯಾಗಿಸಿಕೊಂಡು ವರ್ಷಕ್ಕೊಮ್ಮೆ ಸೂರ್ಯನನ್ನು ಸುತ್ತುತ್ತದೆ; ಇದರಿಂದ ಋತುಗಳು ಉಂಟಾಗುತ್ತವೆ. ಚಂದ್ರ 29.5 ದಿನಕ್ಕೊಮ್ಮೆ ಭೂಮಿಯನ್ನು ಸುತ್ತುತ್ತಾನೆ: ಅವನ ಬೆಳಗಿದ ಅರ್ಧದ ಬೇರೆ ಬೇರೆ ಭಾಗಗಳು ಕಾಣುತ್ತವೆ (ಕಲೆಗಳು); ಸೂರ್ಯ, ಭೂಮಿ, ಚಂದ್ರ ಒಂದೇ ಸಾಲಿನಲ್ಲಿ ಬಂದಾಗ ನೆರಳಿನಿಂದ ಗ್ರಹಣ ಉಂಟಾಗುತ್ತದೆ.",
  "p.day":"ವರ್ಷದ ದಿನ","p.lat":"ಅಕ್ಷಾಂಶ","p.age":"ಚಂದ್ರನ ವಯಸ್ಸು (ದಿನ)",
  "ex.sunrise":"🌅 ಸೂರ್ಯೋದಯ, ಸೂರ್ಯಾಸ್ತ, ಹಗಲಿನ ಅವಧಿ","ex.seasons":"☀️ ಋತುಗಳು ಏಕೆ ಬರುತ್ತವೆ","ex.phases":"🌓 ಚಂದ್ರನ ಕಲೆಗಳು","ex.solar":"🌑 ಸೂರ್ಯ ಗ್ರಹಣ","ex.lunar":"🌕 ಚಂದ್ರ ಗ್ರಹಣ","ex.tides":"🌊 ಕಡಲತೀರದಲ್ಲಿ ಉಬ್ಬರ ಇಳಿತ",
  "v.dec":"ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ ನೆತ್ತಿಯ ಮೇಲೆ","v.len":"ಹಗಲಿನ ಬೆಳಕು","v.alt":"ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯನ ಎತ್ತರ","v.lit":"ಚಂದ್ರನ ಬೆಳಗಿದ ಭಾಗ","v.ecl":"ಗ್ರಹಣ","v.tide":"ಉಬ್ಬರದ ವ್ಯತ್ಯಾಸ (ಸಾಮಾನ್ಯ ತೀರ)",
  "ph.new":"ಅಮಾವಾಸ್ಯೆ","ph.wxc":"ಬೆಳೆಯುವ ಬಿದಿಗೆ ಚಂದ್ರ","ph.fq":"ಶುಕ್ಲ ಅಷ್ಟಮಿ (ಮೊದಲ ಕಾಲು)","ph.wxg":"ಬೆಳೆಯುವ ಉಬ್ಬಿದ ಚಂದ್ರ","ph.full":"ಹುಣ್ಣಿಮೆ","ph.wng":"ಕ್ಷೀಣಿಸುವ ಉಬ್ಬಿದ ಚಂದ್ರ","ph.lq":"ಕೃಷ್ಣ ಅಷ್ಟಮಿ (ಕೊನೆಯ ಕಾಲು)","ph.wnc":"ಕ್ಷೀಣಿಸುವ ಬಿದಿಗೆ ಚಂದ್ರ",
  "mon":"ಜನವರಿ,ಫೆಬ್ರವರಿ,ಮಾರ್ಚ್,ಏಪ್ರಿಲ್,ಮೇ,ಜೂನ್,ಜುಲೈ,ಆಗಸ್ಟ್,ಸೆಪ್ಟೆಂಬರ್,ಅಕ್ಟೋಬರ್,ನವೆಂಬರ್,ಡಿಸೆಂಬರ್",
  "t1s":"ದಿನ {d} ({date}): ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ {dec} ನಲ್ಲಿ ನೆತ್ತಿಯ ಮೇಲಿದ್ದಾನೆ. ಅಕ್ಷಾಂಶ {lat} ನಲ್ಲಿ ಹಗಲಿನ ಬೆಳಕು {h} ಗಂಟೆ, ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ ದಿಗಂತದಿಂದ {alt}° ಎತ್ತರದಲ್ಲಿ.",
  "t1m":"ಚಂದ್ರನ ವಯಸ್ಸು {a} ದಿನ: ಕಾಣುವ ಬಿಂಬದ {lit} % ಬೆಳಗಿದೆ ({ph}). ಹುಣ್ಣಿಮೆಗೆ {f} ದಿನ, ಅಮಾವಾಸ್ಯೆಗೆ {n} ದಿನ.",
  "t2.sunrise":"ಏಕೆ: ಭೂಮಿ 24 ಗಂಟೆಗಳಲ್ಲಿ ಒಮ್ಮೆ ಪಶ್ಚಿಮದಿಂದ ಪೂರ್ವಕ್ಕೆ ತಿರುಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಸೂರ್ಯ ಪೂರ್ವದಲ್ಲಿ ಉದಯಿಸಿ ಪಶ್ಚಿಮದಲ್ಲಿ ಅಸ್ತಮಿಸುವಂತೆ ಕಾಣುತ್ತಾನೆ. ಸೂರ್ಯನ ಕಡೆಗಿನ ಅರ್ಧಕ್ಕೆ ಮಾತ್ರ ಹಗಲು; ಹಗಲು-ರಾತ್ರಿಯ ಗಡಿ ಭೂಮಿಯ ಸುತ್ತ ಸಾಗುತ್ತದೆ.",
  "t3.sunrise":"ಕೇಳಿ: ಅಕ್ಷಾಂಶವನ್ನು 66° ಮಾಡಿ. ಧ್ರುವಗಳ ಬಳಿ ಬೇಸಿಗೆಯಲ್ಲಿ ಹಗಲು ಏಕೆ ಇಷ್ಟು ದೀರ್ಘ? ಅಲ್ಲಿ ಚಳಿಗಾಲದಲ್ಲಿ ಏನಾಗುತ್ತದೆ?",
  "t4.sunrise":"ಭಾರತದಲ್ಲಿ ಒಂದೇ ಗಡಿಯಾರ ಸಮಯ (82.5° ಪೂರ್ವ), ಆದರೂ ಅರುಣಾಚಲ ಪ್ರದೇಶದಲ್ಲಿ ಗುಜರಾತ್‌ಗಿಂತ ಸುಮಾರು ಎರಡು ಗಂಟೆ ಮೊದಲೇ ಸೂರ್ಯೋದಯ. ಇದೇ ಕಾರಣಕ್ಕೆ ಅಮೆರಿಕದಲ್ಲಿ ಹಲವು ಸಮಯ ವಲಯಗಳಿವೆ.",
  "t2.seasons":"ಏಕೆ: ಅಕ್ಷ ವರ್ಷವಿಡೀ ಒಂದೇ ಕಡೆಗೆ 23.4° ಓರೆಯಾಗಿರುತ್ತದೆ. ನಿಮ್ಮ ಗೋಳಾರ್ಧ ಸೂರ್ಯನ ಕಡೆ ಬಾಗಿದಾಗ ಬಿಸಿಲು ನೇರವಾಗಿ ಬೀಳುತ್ತದೆ (ಪ್ರತಿ ಚದರ ಮೀಟರ್‌ಗೆ ಹೆಚ್ಚು ಶಕ್ತಿ), ಹಗಲು ದೀರ್ಘ: ಬೇಸಿಗೆ. ದೂರ ಕಾರಣವಲ್ಲ: ಜನವರಿಯ ಆರಂಭದಲ್ಲಿ ಭೂಮಿ ಸೂರ್ಯನಿಗೆ ಅತಿ ಹತ್ತಿರ.",
  "t3.seasons":"ಕೇಳಿ: ಯಾವ ಎರಡು ದಿನಗಳಲ್ಲಿ ಎಲ್ಲೆಡೆ ಹಗಲು ಸುಮಾರು 12 ಗಂಟೆ? (ವಿಷುವ ದಿನಗಳು, ಸುಮಾರು ಮಾರ್ಚ್ 20, ಸೆಪ್ಟೆಂಬರ್ 23.) ಜೂನ್ 21ರಂದು ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ ಎಲ್ಲಿ ನೆತ್ತಿಯ ಮೇಲಿರುತ್ತಾನೆ? (ಕರ್ಕಾಟಕ ಸಂಕ್ರಾಂತಿ ವೃತ್ತ, 23.4° ಉತ್ತರ.)",
  "t4.seasons":"ಜೂನ್, ಡಿಸೆಂಬರ್ ಅಯನ ಸಂಕ್ರಾಂತಿಗಳು ಮತ್ತು ಎರಡು ವಿಷುವಗಳನ್ನು ಪ್ರಾಚೀನ ಆಕಾಶ ವೀಕ್ಷಕರು ಗಮನಿಸುತ್ತಿದ್ದರು. ಆರ್ಯಭಟ (ಜನನ ಕ್ರಿ.ಶ. 476) ವರ್ಷದ ಅವಧಿಯನ್ನು ಲೆಕ್ಕಹಾಕಿದರು; ಡಿಸೆಂಬರ್ ಅಯನದ ನಂತರ ಸೂರ್ಯನ ಉತ್ತರ ದಿಕ್ಕಿನ ಪಯಣ ಉತ್ತರಾಯಣ, ಮಕರ ಸಂಕ್ರಾಂತಿಯಂತಹ ಹಬ್ಬಗಳಿಗೆ ಜೋಡಿಸಿದೆ.",
  "t2.phases":"ಏಕೆ: ಸೂರ್ಯ ಯಾವಾಗಲೂ ಚಂದ್ರನ ಅರ್ಧ ಭಾಗವನ್ನು ಬೆಳಗಿಸುತ್ತಾನೆ. ಚಂದ್ರ ಭೂಮಿಯನ್ನು ಸುತ್ತುವಾಗ ಆ ಬೆಳಗಿದ ಅರ್ಧದ ಹೆಚ್ಚು ಅಥವಾ ಕಡಿಮೆ ಭಾಗ ಕಾಣುತ್ತದೆ. ಕಲೆಗಳು ಭೂಮಿಯ ನೆರಳಿನಿಂದ ಆಗುವುದಿಲ್ಲ.",
  "t3.phases":"ಕೇಳಿ: ಸೂರ್ಯಾಸ್ತದ ನಂತರ ಪಶ್ಚಿಮದಲ್ಲಿ ತೆಳುವಾದ ಬಿದಿಗೆ ಚಂದ್ರ ಕಾಣುತ್ತಿದೆ. ಚಂದ್ರ ಬೆಳೆಯುತ್ತಿದ್ದಾನೆಯೇ, ಕ್ಷೀಣಿಸುತ್ತಿದ್ದಾನೆಯೇ? ಒಂದು ವಾರದ ನಂತರ ಹೇಗೆ ಕಾಣುತ್ತಾನೆ?",
  "t4.phases":"ಚಾಂದ್ರಮಾನ ತಿಂಗಳು 29.5 ದಿನ; 12 ಚಾಂದ್ರ ತಿಂಗಳು = 354 ದಿನ, ಸೌರ ವರ್ಷಕ್ಕಿಂತ 11 ದಿನ ಕಡಿಮೆ. ಸಂಪೂರ್ಣ ಚಾಂದ್ರ ಪಂಚಾಂಗ (ಹಿಜ್ರಿಯಂತಹದು) ಋತುಗಳಲ್ಲಿ ಸರಿಯುತ್ತಾ ಹೋಗುತ್ತದೆ; ಭಾರತೀಯ ಚಾಂದ್ರಸೌರ ಪಂಚಾಂಗಗಳು ಸುಮಾರು 2.7 ವರ್ಷಕ್ಕೊಮ್ಮೆ ಅಧಿಕ ಮಾಸ ಸೇರಿಸುತ್ತವೆ. ಸೌರ ಕ್ಯಾಲೆಂಡರ್ 4 ವರ್ಷಕ್ಕೊಮ್ಮೆ ಅಧಿಕ ದಿನ ಸೇರಿಸುತ್ತದೆ.",
  "t2.solar":"ಏಕೆ: ಅಮಾವಾಸ್ಯೆಯಂದು ಚಂದ್ರ ಸೂರ್ಯ ಮತ್ತು ಭೂಮಿಯ ನಡುವೆ ಇರುತ್ತಾನೆ. ಅವನ ನೆರಳು ಚಿಕ್ಕದು, ಆದ್ದರಿಂದ ಖಗ್ರಾಸ ಸೂರ್ಯ ಗ್ರಹಣ ಭೂಮಿಯ ಕಿರಿದಾದ ಪಟ್ಟಿಯಲ್ಲಿ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.",
  "t3.solar":"ಕೇಳಿ: ಪ್ರತಿ ಅಮಾವಾಸ್ಯೆಗೂ ಸೂರ್ಯ ಗ್ರಹಣ ಏಕೆ ಆಗುವುದಿಲ್ಲ? (ಚಂದ್ರನ ಕಕ್ಷೆ ಸುಮಾರು 5° ಓರೆಯಾಗಿದೆ; ಅವನ ನೆರಳು ಸಾಮಾನ್ಯವಾಗಿ ಭೂಮಿಯ ಮೇಲೆ ಅಥವಾ ಕೆಳಗೆ ಹಾದುಹೋಗುತ್ತದೆ.)",
  "t4.solar":"ಗ್ರಹಣದಲ್ಲೂ ಸೂರ್ಯನನ್ನು ನೇರವಾಗಿ ನೋಡಬೇಡಿ: ಪ್ರಮಾಣೀಕೃತ ಗ್ರಹಣ ಕನ್ನಡಕ ಅಥವಾ ಸೂಜಿರಂಧ್ರ ಪ್ರಕ್ಷೇಪಕ ಬಳಸಿ. ಆರ್ಯಭಟ ಗ್ರಹಣಗಳನ್ನು ಭೂಮಿ ಮತ್ತು ಚಂದ್ರನ ನೆರಳುಗಳಿಂದ ವಿವರಿಸಿದರು.",
  "t2.lunar":"ಏಕೆ: ಹುಣ್ಣಿಮೆಯಂದು ಭೂಮಿ ಸೂರ್ಯ ಮತ್ತು ಚಂದ್ರನ ನಡುವೆ ಇರುತ್ತದೆ. ಒಂದೇ ಸಾಲಿಗೆ ಬಂದಾಗ ಚಂದ್ರ ಭೂಮಿಯ ನೆರಳಿನ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತಾನೆ. ಭೂಮಿಯ ವಾತಾವರಣದಲ್ಲಿ ಬಾಗಿದ ಸೂರ್ಯನ ಬೆಳಕು ಚಂದ್ರನನ್ನು ಕೆಂಪು-ಕಿತ್ತಳೆ ಬಣ್ಣದಲ್ಲಿ ತೋರಿಸುತ್ತದೆ.",
  "t3.lunar":"ಕೇಳಿ: ಚಂದ್ರ ಗ್ರಹಣವನ್ನು ಯಾರು ನೋಡಬಹುದು — ಭೂಮಿಯ ಕಿರಿದಾದ ಪಟ್ಟಿಯವರೇ, ರಾತ್ರಿಯ ಕಡೆ ಇರುವ ಎಲ್ಲರೂ? ಏಕೆ?",
  "t4.lunar":"ಚಂದ್ರ ಗ್ರಹಣವನ್ನು ಬರಿಗಣ್ಣಿನಿಂದ ನೋಡುವುದು ಸುರಕ್ಷಿತ. ಚಂದ್ರನ ಮೇಲೆ ಭೂಮಿಯ ನೆರಳಿನ ಬಾಗಿದ ಅಂಚು ಭೂಮಿ ಗುಂಡಗಿದೆ ಎಂಬುದಕ್ಕೆ ಆರಂಭಿಕ ಸಾಕ್ಷಿ.",
  "t2.tides":"ಏಕೆ: ಚಂದ್ರ ಭೂಮಿಯ ಹತ್ತಿರದ ಭಾಗವನ್ನು ದೂರದ ಭಾಗಕ್ಕಿಂತ ಹೆಚ್ಚು ಎಳೆಯುತ್ತಾನೆ, ಆದ್ದರಿಂದ ಸಾಗರಗಳು ಎರಡು ಉಬ್ಬುಗಳಾಗಿ ಹಿಗ್ಗುತ್ತವೆ. ಭೂಮಿ ಅವುಗಳ ಕೆಳಗೆ ತಿರುಗುತ್ತದೆ: ದಿನಕ್ಕೆ ಎರಡು ಉಬ್ಬರ, ಸುಮಾರು 12 ಗಂಟೆ 25 ನಿಮಿಷ ಅಂತರದಲ್ಲಿ.",
  "t3.tides":"ಕೇಳಿ: ಅಮಾವಾಸ್ಯೆ, ಹುಣ್ಣಿಮೆ ಬಳಿ ಉಬ್ಬರ ಏಕೆ ಅತಿ ದೊಡ್ಡದು (ಭರತ ಉಬ್ಬರ), ಅಷ್ಟಮಿಯಂದು ಅತಿ ಚಿಕ್ಕದು (ಕಿರು ಉಬ್ಬರ)?",
  "t4.tides":"ಮೀನುಗಾರರು ಮತ್ತು ಬಂದರುಗಳು ಉಬ್ಬರ ಕೋಷ್ಟಕಗಳನ್ನು ಬಳಸುತ್ತಾರೆ. ಭಾರತದ ಖಂಭಾತ್ ಕೊಲ್ಲಿ ಮತ್ತು ಕೆನಡಾದ ಫಂಡಿ ಕೊಲ್ಲಿಯಲ್ಲಿ ಉಬ್ಬರ ವ್ಯತ್ಯಾಸ ಅತಿ ಹೆಚ್ಚು; ಉಬ್ಬರ ವಿದ್ಯುತ್ ಕೇಂದ್ರಗಳು ಈ ಏರಿಳಿತವನ್ನು ಬಳಸುತ್ತವೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: ದಿನ {d}, ಅಕ್ಷಾಂಶ {lat}°, ಚಂದ್ರನ ವಯಸ್ಸು {a} ದಿನ. δ (ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ ನೆತ್ತಿಯ ಮೇಲಿರುವ ಸ್ಥಳ), ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯನ ಎತ್ತರ ಮತ್ತು ಚಂದ್ರನ ಬೆಳಗಿದ ಭಾಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a1":"δ = {dec}°, ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯನ ಎತ್ತರ = {h}°, ಚಂದ್ರ {lit} % ಬೆಳಗಿದೆ",
  "q2":"ಇಂದು ರಾತ್ರಿ ಹುಣ್ಣಿಮೆ. {n} ದಿನಗಳ ನಂತರ ಯಾವ ಕಲೆ ಕಾಣುತ್ತದೆ?",
  "s2a":"ಹುಣ್ಣಿಮೆಯಂದು ಚಂದ್ರನ ವಯಸ್ಸು 14.8 ದಿನ. {n} ದಿನಗಳ ನಂತರ 14.8 + {n} = {s} ದಿನ",
  "s2b":"ಒಂದು ಚಕ್ರ 29.5 ದಿನ: {s} ದಿನ ಎಂದರೆ ಚಕ್ರದಲ್ಲಿ {a} ದಿನ; ಕಲೆಗಳ ಪಟ್ಟಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ",
  "q3":"ಅಕ್ಷಾಂಶ {L}° ಉತ್ತರದಲ್ಲಿ ಜೂನ್ 21 ಮತ್ತು ಡಿಸೆಂಬರ್ 21ರಂದು ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ ಎಷ್ಟು ಎತ್ತರದಲ್ಲಿರುತ್ತಾನೆ?",
  "s3a":"ಜೂನ್ 21: δ = +23.4°, ಎತ್ತರ = 90° − |{L} − 23.4| = {a}°",
  "s3b":"ಡಿಸೆಂಬರ್ 21: δ = −23.4°, ಎತ್ತರ = 90° − ({L} + 23.4) = {b}°",
  "a3":"ಜೂನ್‌ನಲ್ಲಿ {a}°, ಡಿಸೆಂಬರ್‌ನಲ್ಲಿ {b}°",
  "q4":"ಚಾಂದ್ರ ವರ್ಷ ಎಂದರೆ 29.5 ದಿನಗಳ 12 ತಿಂಗಳು. ಇದು 365 ದಿನಗಳ ಸೌರ ವರ್ಷಕ್ಕಿಂತ ಎಷ್ಟು ದಿನ ಕಡಿಮೆ? ಸಂಪೂರ್ಣ ಚಾಂದ್ರ ಪಂಚಾಂಗದ ಹಬ್ಬ {y} ವರ್ಷಗಳಲ್ಲಿ ಎಷ್ಟು ಸರಿಯುತ್ತದೆ?",
  "s4a":"ಚಾಂದ್ರ ವರ್ಷ = 12 × 29.5 = 354 ದಿನ",
  "s4b":"365 − 354 = ಪ್ರತಿ ವರ್ಷ 11 ದಿನ",
  "s4c":"{y} × 11 = {z} ದಿನ ಮೊದಲು",
  "a4":"ವರ್ಷಕ್ಕೆ 11 ದಿನ, ಆದ್ದರಿಂದ {y} ವರ್ಷಗಳ ನಂತರ {z} ದಿನ ಮೊದಲು",
  "q5":"ಭೂಮಿ ಸೂರ್ಯನನ್ನು ಸುತ್ತಲು 365.2422 ದಿನ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. {Y} ಅಧಿಕ ವರ್ಷವೇ?",
  "s5a":"ನಿಯಮ: 4ರಿಂದ ಭಾಗವಾಗುವ ವರ್ಷ ಅಧಿಕ ವರ್ಷ, ಆದರೆ ಶತಮಾನದ ವರ್ಷ 400ರಿಂದಲೂ ಭಾಗವಾಗಬೇಕು",
  "a5y":"ಹೌದು: {Y} ಅಧಿಕ ವರ್ಷ (366 ದಿನ)","a5n":"ಇಲ್ಲ: {Y} ನಲ್ಲಿ 365 ದಿನ",
  "c.day":"ಹಗಲು","c.night":"ರಾತ್ರಿ","c.sunover":"ನೆತ್ತಿಯ ಮೇಲೆ ಸೂರ್ಯ","c.place":"ನಿಮ್ಮ ಸ್ಥಳ","c.eq":"ಸಮಭಾಜಕ ವೃತ್ತ","c.time":"ಸ್ಥಳೀಯ ಸಮಯ {t}","c.rise":"ಉದಯ {a} · ಅಸ್ತ {b}",
  "c.daylen":"ಹಗಲು {h} ಗಂಟೆ","c.noon":"ಮಧ್ಯಾಹ್ನ ಸೂರ್ಯ {h}°","c.spin":"ಭೂಮಿ 24 ಗಂಟೆಯಲ್ಲಿ ಒಮ್ಮೆ ತಿರುಗುತ್ತದೆ","c.sol":"ಅಯನ ಸಂಕ್ರಾಂತಿ","c.equi":"ವಿಷುವ","c.axis":"ಅಕ್ಷ 23.4° ಓರೆ",
  "c.spread":"ಅದೇ ಕಿರಣಪುಂಜ × {w} ಹರಡಿದೆ","c.moon":"ಚಂದ್ರ","c.earth":"ಭೂಮಿ","c.light":"ಸೂರ್ಯನ ಬೆಳಕು","c.shadow":"ಭೂಮಿಯ ನೆರಳು","c.view":"ಭೂಮಿಯಿಂದ ಕಾಣುವುದು",
  "c.solar":"ಸೂರ್ಯ ಗ್ರಹಣ","c.lunar":"ಚಂದ್ರ ಗ್ರಹಣ","c.none":"ಈಗ ಗ್ರಹಣವಿಲ್ಲ","c.scale":"ಅಳತೆಗೆ ತಕ್ಕಂತಿಲ್ಲ","c.hi":"ಉಬ್ಬರ","c.lo":"ಇಳಿತ","c.range":"ವ್ಯತ್ಯಾಸ {r} m",
  "c.spring":"ಭರತ ಉಬ್ಬರ","c.neap":"ಕಿರು ಉಬ್ಬರ","c.mid":"ಮಧ್ಯಮ ಉಬ್ಬರ","c.N":"ಉ","c.S":"ದ"
 }
},
kw:{
  en:{law:["phases of the moon", "moon phase", "solstice", "equinox", "seasons", "day and night", "sunrise", "sunset", "day length", "tides", "lunar month", "axial tilt", "earth's tilt", "rotation of the earth", "earth's rotation", "revolution of the earth", "leap year", "full moon", "new moon", "earth, moon and sun", "earth moon sun", "sun's path", "solar eclipse", "lunar eclipse", "eclipses"],
    ex:{sunrise:["sunrise", "sunset", "day and night", "day length", "daylight", "earth's rotation", "time zone", "midnight sun"],seasons:["seasons", "summer and winter", "solstice", "equinox", "earth's tilt", "sun's path"],
      phases:["lunar phase", "phases", "crescent", "gibbous", "quarter moon", "half moon", "lunar month", "lunar calendar", "solar calendar"],solar:["solar eclipse", "sun eclipse", "total eclipse", "annular", "eclipse glasses"],
      lunar:["lunar eclipse", "blood moon", "moon eclipse", "red moon"],tides:["tide", "high tide", "low tide", "spring tide", "neap"]},
    param:{lat:["latitude"],age:["age"]},sk:["solstice", "equinox", "moon phase", "phases of the moon", "seasons", "solar eclipse", "lunar eclipse"]},
  es:{law:["fases de la luna", "fase lunar", "solsticio", "equinoccio", "estaciones del año", "día y noche", "amanecer", "atardecer", "marea", "mes lunar", "inclinación del eje", "año bisiesto", "luna llena", "luna nueva", "eclipse solar", "eclipse lunar", "eclipses"],
    ex:{sunrise:["amanecer", "atardecer", "día y noche", "duración del día", "rotación de la tierra", "huso horario"],seasons:["estaciones del año", "verano e invierno", "solsticio", "equinoccio", "inclinación del eje"],
      phases:["fase lunar", "fases", "creciente", "menguante", "gibosa", "cuarto creciente", "cuarto menguante", "mes lunar", "calendario lunar"],solar:["eclipse solar", "eclipse de sol", "eclipse total", "anular"],lunar:["eclipse lunar", "eclipse de luna", "luna de sangre", "luna roja"],tides:["marea", "pleamar", "bajamar", "marea viva", "marea muerta"]},
    param:{lat:["latitud"]},sk:["solsticio", "equinoccio", "fases de la luna", "marea", "estaciones del año", "eclipse solar", "eclipse lunar"]},
  hi:{law:["चंद्र कला", "चंद्रमा की कला", "चाँद की कला", "सूर्य ग्रहण", "चंद्र ग्रहण", "अयनांत", "विषुव", "ऋतुएँ", "ऋतु परिवर्तन", "दिन और रात", "दिन-रात", "सूर्योदय", "सूर्यास्त", "ज्वार-भाटा", "ज्वार भाटा", "चंद्र मास", "अधिवर्ष", "लीप वर्ष", "पूर्णिमा", "अमावस्या", "चंद्र पंचांग"],
    ex:{sunrise:["सूर्योदय", "सूर्यास्त", "दिन और रात", "दिन-रात", "दिन की लंबाई", "पृथ्वी का घूर्णन"],seasons:["ऋतुएँ", "ऋतु परिवर्तन", "गर्मी की ऋतु", "सर्दी की ऋतु", "अयनांत", "विषुव", "अक्ष का झुकाव"],phases:["चंद्र कला", "चाँद की कला", "हँसिया", "अष्टमी", "चंद्र मास", "चंद्र पंचांग"],
      solar:["सूर्य ग्रहण", "सूर्यग्रहण"],lunar:["चंद्र ग्रहण", "चंद्रग्रहण", "लाल चाँद"],tides:["ज्वार-भाटा", "ज्वार भाटा", "समुद्र तट"]},
    param:{lat:["अक्षांश"]},sk:["सूर्य ग्रहण", "चंद्र ग्रहण", "अयनांत", "विषुव", "चंद्र कला", "चाँद की कला", "ज्वार-भाटा", "ज्वार भाटा", "ऋतुएँ", "ऋतु परिवर्तन"]},
  te:{law:["చంద్ర కళ", "చంద్రుని కళ", "సూర్య గ్రహణ", "చంద్ర గ్రహణ", "అయనాంత", "విషువత్", "ఋతువులు", "రాత్రి పగలు", "పగలు రాత్రి", "సూర్యోదయ", "సూర్యాస్తమయ", "ఆటుపోట్లు", "సముద్రపు పోటు", "చాంద్రమాస", "లీపు సంవత్సర", "పౌర్ణమి", "అమావాస్య", "చాంద్ర పంచాంగ"],
    ex:{sunrise:["సూర్యోదయ", "సూర్యాస్తమయ", "రాత్రి పగలు", "పగటి నిడివి", "భూభ్రమణ", "భూమి భ్రమణ"],seasons:["ఋతువులు", "వేసవి కాల", "చలికాల", "అయనాంత", "విషువత్", "అక్షం వంపు"],phases:["చంద్రుని కళ", "చంద్ర కళ", "నెలవంక", "అష్టమి", "చాంద్రమాస", "చాంద్ర పంచాంగ"],
      solar:["సూర్య గ్రహణ", "సూర్యగ్రహణ"],lunar:["చంద్ర గ్రహణ", "చంద్రగ్రహణ", "ఎర్ర చంద్ర"],tides:["సముద్రపు పోటు", "ఆటుపోట్లు", "సముద్ర తీర"]},
    param:{lat:["అక్షాంశ"]},sk:["సూర్య గ్రహణ", "చంద్ర గ్రహణ", "అయనాంత", "విషువత్", "చంద్రుని కళ", "చంద్ర కళ", "సముద్రపు పోటు", "ఆటుపోట్లు", "ఋతువులు"]},
  ta:{law:["நிலவின் கலை", "நிலவின் கலைகள்", "சந்திரனின் கலைகள்", "சூரிய கிரகண", "சந்திர கிரகண", "கதிர்த்திருப்ப", "சம இரவு", "பருவ காலங்கள்", "பருவங்கள் ஏன்", "இரவும் பகலும்", "பகல் இரவு", "சூரிய உதய", "ஓதங்கள்", "கடல் ஓத", "சந்திர மாத", "நெட்டாண்டு", "பௌர்ணமி", "அமாவாசை", "சந்திர பஞ்சாங்க"],
    ex:{sunrise:["சூரிய உதய", "சூரிய மறைவு", "பகல் நீள", "இரவும் பகலும்", "பூமியின் சுழற்சி"],seasons:["பருவ காலங்கள்", "பருவங்கள் ஏன்", "கோடைக் காலம்", "குளிர்கால", "கதிர்த்திருப்ப", "சம இரவு", "அச்சு சாய்வு"],phases:["நிலவின் கலைகள்", "சந்திரனின் கலைகள்", "பிறை நிலா", "அஷ்டமி", "சந்திர மாத", "சந்திர நாட்காட்டி"],
      solar:["சூரிய கிரகண"],lunar:["சந்திர கிரகண", "சிவப்பு நிலா"],tides:["ஓதங்கள்", "கடல் ஓத", "கடல் ஏற்ற"]},
    param:{lat:["அட்சரேகை"]},sk:["சூரிய கிரகண", "சந்திர கிரகண", "கதிர்த்திருப்ப", "நிலவின் கலைகள்", "சந்திரனின் கலைகள்", "ஓதங்கள்", "கடல் ஓத", "பருவ காலங்கள்", "பருவங்கள் ஏன்"]},
  kn:{law:["ಚಂದ್ರನ ಕಲೆ", "ಚಂದ್ರನ ಹಂತ", "ಸೂರ್ಯ ಗ್ರಹಣ", "ಚಂದ್ರ ಗ್ರಹಣ", "ಉತ್ತರಾಯಣ", "ದಕ್ಷಿಣಾಯನ", "ಅಯನ ಸಂಕ್ರಾಂತಿ", "ವಿಷುವ", "ಋತುಗಳು", "ಹಗಲು ರಾತ್ರಿ", "ಸೂರ್ಯೋದಯ", "ಸೂರ್ಯಾಸ್ತ", "ಉಬ್ಬರ ಇಳಿತ", "ಉಬ್ಬರವಿಳಿತ", "ಚಾಂದ್ರಮಾನ", "ಅಧಿಕ ವರ್ಷ", "ಹುಣ್ಣಿಮೆ", "ಅಮಾವಾಸ್ಯೆ", "ಚಾಂದ್ರ ಪಂಚಾಂಗ"],
    ex:{sunrise:["ಸೂರ್ಯೋದಯ", "ಸೂರ್ಯಾಸ್ತ", "ಹಗಲು ರಾತ್ರಿ", "ಹಗಲಿನ ಅವಧಿ", "ಭೂಮಿಯ ಭ್ರಮಣ"],seasons:["ಋತುಗಳು", "ಬೇಸಿಗೆ ಕಾಲ", "ಚಳಿಗಾಲ", "ಉತ್ತರಾಯಣ", "ದಕ್ಷಿಣಾಯನ", "ಅಯನ ಸಂಕ್ರಾಂತಿ", "ವಿಷುವ", "ಅಕ್ಷದ ಓರೆ"],phases:["ಚಂದ್ರನ ಕಲೆ", "ಬಿದಿಗೆ", "ಅಷ್ಟಮಿ", "ಚಾಂದ್ರಮಾನ", "ಚಾಂದ್ರ ಪಂಚಾಂಗ"],
      solar:["ಸೂರ್ಯ ಗ್ರಹಣ", "ಸೂರ್ಯಗ್ರಹಣ"],lunar:["ಚಂದ್ರ ಗ್ರಹಣ", "ಚಂದ್ರಗ್ರಹಣ", "ಕೆಂಪು ಚಂದ್ರ"],tides:["ಉಬ್ಬರ ಇಳಿತ", "ಉಬ್ಬರವಿಳಿತ"]},
    param:{lat:["ಅಕ್ಷಾಂಶ"]},sk:["ಸೂರ್ಯ ಗ್ರಹಣ", "ಚಂದ್ರ ಗ್ರಹಣ", "ಉತ್ತರಾಯಣ", "ದಕ್ಷಿಣಾಯನ", "ಅಯನ ಸಂಕ್ರಾಂತಿ", "ವಿಷುವ", "ಚಂದ್ರನ ಕಲೆ", "ಉಬ್ಬರ ಇಳಿತ", "ಉಬ್ಬರವಿಳಿತ", "ಋತುಗಳು"]}
}
});
})(window.TB);
