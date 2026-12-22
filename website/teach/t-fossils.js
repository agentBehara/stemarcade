// Fossils & Evidence of Evolution — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='fossils', tx=TB.tr(ID);
// Law of superposition: lower layers are older. With sediment building up at r mm a year, a fossil d m down is about t = d ÷ r old
// (d × 1000 ÷ r years). A simple model: real rates change, so geologists check ages with radiometric dating and index fossils.
const ERA=[[66,'e.ceno','#ffd54f'],[145,'e.cret','#aed581'],[201,'e.jur','#4dd0e1'],[252,'e.tri','#ba68c8'],[541,'e.pal','#90a4ae'],[1e9,'e.pre','#ef9a9a']];
const era=my=>ERA.find(e=>my<e[0])||ERA[ERA.length-1];
const LAY=['#d7b98e','#c9a06a','#b08560','#9c7a5b','#8a6b55','#76604f'];
const nice=x=>{ const p=Math.pow(10,Math.floor(Math.log10(x))), m=x/p; return (m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p; };
const age=y=>y>=1e6?fmt(y/1e6)+' '+tx('u.my'):y>=1e3?fmt(y/1e3)+' '+tx('u.ky'):fmt(y)+' '+tx('u.y');
TB.topic({
id:ID, subj:'bio', ord:40, short:'t = d ÷ r',
hint:['length'],
route:[{re:'^(?!.*(?:dating|datación|carbon[- ]?14|carbono[- ]?14|c-14|radiocarbon|half[- ]?li|vida media|कार्बन-14|काल-निर्धारण|కార్బన్-14|కాలనిర్ణయ|கார்பன்-14|காலக்கணிப்பு|ಕಾರ್ಬನ್-14|ಕಾಲನಿರ್ಣಯ)).*(?:fossil(?!\\s*fuel)|superposition|(?<!combustibles? )fósil|जीवाश्म(?!\\s*ईंधन)|శిలాజ(?!\\s*ఇంధన)|புதைபடிவ(?!\\s*எரிபொருள)|ಪಳೆಯುಳಿಕೆ(?!\\s*ಇಂಧನ))',kw:'fs',s:10}],   // not for radioactive-dating prompts (atom, halflife)
formula:'t = d ÷ r',
params:{ d:{l:'p.d',u:'m',min:1,max:3000,step:1,kind:'length'}, r:{l:'p.r',u:'mm/yr',min:0.01,max:2,step:0.01} },
examples:[
  {id:'dino',set:{d:680,r:0.01}},
  {id:'horse',set:{d:550,r:0.01}},
  {id:'layer',set:{d:40,r:0.05}},
  {id:'archae',set:{d:1500,r:0.01}},
  {id:'whale',set:{d:400,r:0.01}},
  {id:'wing',set:{d:3000,r:0.01}},
  {id:'embryo',set:{d:2000,r:0.01}}
],
calc(p){ const d=Math.max(0.001,+p.d||1), r=Math.max(1e-4,+p.r||0.01), y=d*1000/r, my=y/1e6; return {d,r,y,my,era:era(my)}; },
vals(p,r,ex){ return [[tx('p.d'),fmt(r.d)+' m'],[tx('p.r'),fmt(r.r)+' mm/yr'],[tx('v.ty'),fmt(r.y,0)+' '+tx('u.y')],[tx('v.age'),age(r.y)],[tx('v.era'),tx(r.era[1])],[tx('v.k'),fmt(r.r)+' m']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=ex.id, S=(k,v)=>tx('sw.'+k,v), v={d:fmt(r.d),r:fmt(r.r),mm:fmt(r.d*1000),y:fmt(r.y,0),age:age(r.y),era:tx(r.era[1])};
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('s.'+id)+' '+S('deep',v));
  out.push(S('idea'));
  out.push(S('calc',v));
  out.push(S('era',v)+' '+S('f.'+id)+' '+S('note'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return [tx('t1',{d:fmt(r.d),r:fmt(r.r),y:fmt(r.y,0),a:age(r.y)}),tx('t2',{a:age(r.y),e:tx(r.era[1])}),tx('t3.'+ex.id),tx('t4'),tx('t5'),tx('t6')]; },
draw(c,W,H0,p,r,t,ex){
  const id=ex.id, fin=t>=999, top=120, bot=510, x0=20, x1=600;
  sky(c,W,H0);
  // ground and the scene on top
  c.fillStyle={dino:'#e6c27a',horse:'#8d6e63',layer:'#616161',archae:'#bdbdbd',whale:'#d7b46a',wing:'#37474f',embryo:'#a1887f'}[id]; c.fillRect(x0,top-14,x1-x0,14);
  if(id==='dino'){ c.fillStyle='#ef6c00'; c.beginPath(); c.moveTo(80,top-14); c.lineTo(115,top-60); c.lineTo(150,top-14); c.fill(); person(c,190,top-14,0.55,'#5d4037'); }
  else if(id==='horse'){ c.fillStyle='#6d4c41'; c.fillRect(70,top-64,160,50); c.fillStyle='#d7ccc8'; c.beginPath(); c.moveTo(60,top-64); c.lineTo(150,top-96); c.lineTo(240,top-64); c.fill(); }
  else if(id==='layer'){ const cx=(fin?200:((t*80)%700)-80); c.fillStyle='#424242'; c.fillRect(x0,top-14,x1-x0,10); c.fillStyle='#e53935'; rr(c,cx,top-40,70,24,6); c.fill(); c.fillStyle='#90caf9'; c.fillRect(cx+40,top-36,20,10); c.fillStyle='#212121'; [cx+15,cx+55].forEach(x=>{ c.beginPath(); c.arc(x,top-14,7,0,7); c.fill(); }); }
  else if(id==='whale'){ c.fillStyle='#e6c27a'; c.beginPath(); c.moveTo(40,top-14); c.quadraticCurveTo(140,top-70,260,top-14); c.fill(); c.beginPath(); c.moveTo(300,top-14); c.quadraticCurveTo(420,top-50,560,top-14); c.fill(); }
  else if(id==='wing'){ const cx=fin?260:60+((t*50)%420); c.fillStyle='#212121'; c.fillRect(40,top-60,520,6); c.fillStyle='#6d4c41'; rr(c,cx,top-44,60,26,4); c.fill(); c.fillStyle='#263238'; c.beginPath(); c.arc(cx+30,top-40,12,Math.PI,0); c.fill(); c.fillStyle='#424242'; c.beginPath(); c.arc(cx+12,top-16,6,0,7); c.arc(cx+48,top-16,6,0,7); c.fill(); }
  else { c.fillStyle='#e0e0e0'; for(let i=0;i<3;i++) c.fillRect(60+i*50,top-14-(3-i)*16,180-i*50,(3-i)*16); }
  // rock layers: the column goes down to a round depth below the fossil
  const D=nice(r.d*1.3), sc=(bot-top)/D, yf=top+r.d*sc, n=6;
  for(let i=0;i<n;i++){ c.fillStyle=LAY[i]; c.fillRect(x0,top+i*(bot-top)/n,x1-x0,(bot-top)/n+1); c.strokeStyle='rgba(0,0,0,0.18)'; c.lineWidth=1; c.beginPath(); c.moveTo(x0,top+i*(bot-top)/n); for(let x=x0;x<=x1;x+=40) c.lineTo(x,top+i*(bot-top)/n+Math.sin(x*0.05+i)*2); c.stroke(); }
  // falling sediment at the top
  if(!fin){ c.fillStyle='rgba(255,236,179,0.8)'; for(let i=0;i<14;i++){ const x=x0+20+i*40, y=top-100+((t*30+i*37)%86); c.fillRect(x,y,3,3); } }
  // boundary ages on the right edge
  for(let i=1;i<=n;i++){ const z=D*i/n, y=top+i*(bot-top)/n; label(c,age(z*1000/r.r),x1-8,Math.min(bot-10,y-12),THEME.ink,12,'right'); }
  // depth ruler
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(x0+30,top); c.lineTo(x0+30,bot); c.stroke();
  [0,0.5,1].forEach(f=>{ const y=top+f*(bot-top); c.beginPath(); c.moveTo(x0+24,y); c.lineTo(x0+36,y); c.stroke(); label(c,fmt(D*f)+' m',x0+40,Math.min(bot-10,y+(f===0?12:-10)),THEME.ink,12,'left'); });
  // the fossil
  const fx=310, fy=clamp(yf,top+16,bot-16);
  c.save(); c.translate(fx,fy); fossil(c,id);
  c.restore();
  if(id==='horse'){ [[0.25,1],[0.55,3]].forEach(([f,toes])=>{ const y=top+f*(yf-top); if(yf-top>60){ c.save(); c.translate(fx+150,y); c.scale(0.6,0.6); leg(c,toes); c.restore(); } }); }
  // scan line from the surface down to the fossil, showing the age at that depth
  const fr=fin?1:clamp((t%6)/4,0,1), ys=top+(fy-top)*fr;
  c.strokeStyle=THEME.gold; c.lineWidth=2; c.setLineDash([8,6]); c.beginPath(); c.moveTo(x0+30,ys); c.lineTo(x1,ys); c.stroke(); c.setLineDash([]);
  label(c,tx('c.scan',{a:age((ys-top)/sc*1000/r.r)}),180,clamp(ys-16,top+12,bot-14),THEME.gold,13);
  label(c,tx('c.fossil.'+id)+' · '+fmt(r.d)+' m',fx,clamp(fy+34,top+14,bot-6),THEME.ink,14);
  label(c,tx('c.ex.'+id),430,30,THEME.ink,16);
  label(c,tx('c.young'),540,top-28,THEME.muted,12); label(c,tx('c.old'),540,bot+16,THEME.muted,12);
  // right: readout and the timeline of the eras
  readout(c,['t = d ÷ r',fmt(r.d)+' m ÷ '+fmt(r.r)+' mm/yr',tx('c.res',{a:age(r.y)})],620,12);
  const bx=615, by=130, bw=335, bh=395, ty=by+40, tb=by+bh-20, MX=600, sy=v=>ty+(tb-ty)*Math.sqrt(Math.min(v,MX)/MX);
  c.fillStyle=THEME.panel; rr(c,bx,by,bw,bh,12); c.fill();
  if(id==='whale'||id==='wing'||id==='embryo'){ compare(c,id,bx,by,bw,bh); label(c,tx('c.era',{e:tx(r.era[1])}),bx+bw/2,by+bh-14,THEME.force,12); }
  else {
  c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(tx('c.tl'),bx+bw/2,by+24,bw-20);
  let prev=0; ERA.forEach(([e,k,cl])=>{ const y0=sy(prev), y1=sy(Math.min(e,MX)); c.fillStyle=cl; c.fillRect(bx+20,y0,34,Math.max(1,y1-y0)); c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; if(y1-y0>14) c.fillText(tx(k),bx+62,(y0+y1)/2+4,bw-150); prev=e; });
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; [0,66,252,541].forEach(v=>c.fillText(v===0?tx('c.now'):fmt(v),bx+bw-12,sy(v)+4,70));
  const ym=sy(r.my), pul=fin?0:Math.sin(t*4)*3; c.fillStyle=THEME.force; c.beginPath(); c.moveTo(bx+14+pul,ym); c.lineTo(bx+2+pul,ym-8); c.lineTo(bx+2+pul,ym+8); c.fill();
  c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.moveTo(bx+16,ym); c.lineTo(bx+60,ym); c.stroke(); }
  // homologous forelimbs (same bones: upper arm, forearm, wrist, fingers) or analogous wings (same job, different build)
  function compare(c,k,bx,by,bw,bh){ const BC=['#ef5350','#42a5f5','#ffca28','#66bb6a'];
    label(c,tx(k==='whale'?'c.hom':k==='embryo'?'c.embt':'c.ana'),bx+bw/2,by+22,THEME.gold,13);
    if(k==='embryo'){ // early embryos look alike (pharyngeal slits, tail); later stages differ
      const NM=['an.fish','an.chick','an.pig','an.hum'], ph=fin?2:Math.floor(t*0.6)%3;
      label(c,tx('c.early'),bx+bw/2,by+46,THEME.ink,12);
      NM.forEach((nm,i)=>{ const x=bx+48+i*80, y=by+100, a=(ph!==1)?1:0.35; c.globalAlpha=a;
        c.fillStyle='#ffccbc'; c.beginPath(); c.arc(x,y-14,16,0,7); c.fill(); c.strokeStyle='#ffccbc'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.arc(x+6,y+6,22,-2.2,1.6); c.stroke();
        c.strokeStyle='#e57373'; c.lineWidth=2; for(let j=0;j<3;j++){ c.beginPath(); c.arc(x-12,y-4+j*7,4,-1.2,1.2); c.stroke(); }
        c.fillStyle='#263238'; c.beginPath(); c.arc(x-4,y-18,2.5,0,7); c.fill(); c.globalAlpha=1; });
      label(c,tx('c.late'),bx+bw/2,by+152,THEME.ink,12);
      NM.forEach((nm,i)=>{ const x=bx+48+i*80, y=by+200; c.globalAlpha=(ph!==0)?1:0.35; c.fillStyle=['#4fc3f7','#ffe082','#f8bbd0','#ffccbc'][i];
        if(i===0){ c.beginPath(); c.ellipse(x,y,24,11,0,0,7); c.fill(); c.beginPath(); c.moveTo(x+20,y); c.lineTo(x+34,y-10); c.lineTo(x+34,y+10); c.fill(); }
        else if(i===1){ c.beginPath(); c.arc(x,y+4,18,0,7); c.fill(); c.beginPath(); c.arc(x-12,y-14,10,0,7); c.fill(); c.fillStyle='#ff8f00'; c.beginPath(); c.moveTo(x-22,y-14); c.lineTo(x-32,y-10); c.lineTo(x-22,y-8); c.fill(); }
        else if(i===2){ c.beginPath(); c.ellipse(x,y+2,24,15,0,0,7); c.fill(); c.beginPath(); c.arc(x-22,y-6,11,0,7); c.fill(); c.fillStyle='#f48fb1'; c.fillRect(x-36,y-8,8,8); }
        else { c.beginPath(); c.arc(x,y-14,13,0,7); c.fill(); c.beginPath(); c.ellipse(x,y+12,13,17,0,0,7); c.fill(); }
        c.globalAlpha=1; label(c,tx(nm),x,by+244,THEME.ink,12); });
      c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('c.emb1'),bx+bw/2,by+280,bw-24); c.fillText(tx('c.emb2'),bx+bw/2,by+304,bw-24); }
    else if(k==='whale'){ // four forelimbs, bones in matching colours: [upper, fore, wrist, finger] lengths and spread
      const L=[['an.hum',[46,40,10,30],0.25],['an.chee',[44,48,10,22],0.1],['an.whale',[22,24,12,52],0.45],['an.bat',[34,56,8,74],1.0]];
      L.forEach(([nm,[a,b,w,f],sp],i)=>{ const x=bx+45+i*82, y0=by+56; let y=y0; c.lineCap='round';
        c.strokeStyle=BC[0]; c.lineWidth=7; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+a); c.stroke(); y+=a+3;
        c.strokeStyle=BC[1]; c.lineWidth=4; c.beginPath(); c.moveTo(x-3,y); c.lineTo(x-4,y+b); c.moveTo(x+3,y); c.lineTo(x+4,y+b); c.stroke(); y+=b+4;
        c.fillStyle=BC[2]; for(let j=0;j<3;j++){ c.beginPath(); c.arc(x-6+j*6,y+w/2,3.5,0,7); c.fill(); } y+=w+3;
        c.strokeStyle=BC[3]; c.lineWidth=3; for(let j=0;j<5;j++){ const a2=(j-2)*0.22*(0.3+sp); c.beginPath(); c.moveTo(x+(j-2)*3,y); c.lineTo(x+(j-2)*3+Math.sin(a2)*f,y+Math.cos(a2)*f); c.stroke(); }
        if(k==='whale'&&nm==='an.whale'){ c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.ellipse(x,y0+a+b+w+28,26,f*0.75+18,0,0,7); c.stroke(); }
        label(c,tx(nm),x,by+258,THEME.ink,12); });
      ['b.h','b.r','b.c','b.p'].forEach((b2,i)=>{ const y=by+290+i*22; c.fillStyle=BC[i]; c.fillRect(bx+24,y-5,18,10); c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx(b2),bx+50,y,bw-70); }); }
    else { // a bird wing (bones and feathers) and an insect wing (thin membrane with veins)
      const yb=by+120, xb=bx+90, fl=fin?0:Math.sin(t*3)*6;
      c.strokeStyle=BC[0]; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(xb-50,yb); c.lineTo(xb-10,yb-14+fl); c.stroke(); c.strokeStyle=BC[1]; c.beginPath(); c.moveTo(xb-10,yb-14+fl); c.lineTo(xb+30,yb-4+fl); c.stroke(); c.strokeStyle=BC[3]; c.lineWidth=4; c.beginPath(); c.moveTo(xb+30,yb-4+fl); c.lineTo(xb+56,yb+2+fl); c.stroke();
      c.strokeStyle='#90a4ae'; c.lineWidth=2; for(let j=0;j<9;j++){ const x=xb-44+j*12; c.beginPath(); c.moveTo(x,yb-6+fl*(j/9)); c.lineTo(x-4+j*1.5,yb+46-Math.abs(j-4)*3); c.stroke(); }
      label(c,tx('an.bird'),xb,yb+76,THEME.ink,12); label(c,tx('c.bone'),xb,yb+98,THEME.muted,11);
      const xi=bx+250, yi=by+120; c.fillStyle='rgba(129,212,250,0.45)'; c.strokeStyle='#4fc3f7'; c.lineWidth=1.5;
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy2])=>{ c.beginPath(); c.ellipse(xi+sx*30,yi+sy2*(14+fl*0.5),30,11,sx*sy2*0.25,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(xi,yi); c.lineTo(xi+sx*56,yi+sy2*14); c.stroke(); });
      c.fillStyle='#5d4037'; c.fillRect(xi-3,yi-30,6,60);
      label(c,tx('an.ins'),xi,yi+76,THEME.ink,12); label(c,tx('c.memb'),xi,yi+98,THEME.muted,11);
      c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(tx('c.same'),bx+bw/2,by+268,bw-24); c.fillText(tx('c.diff'),bx+bw/2,by+292,bw-24); } }
  function leg(c,toes){ c.strokeStyle='#f5f5f5'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,-34); c.lineTo(0,10); c.stroke(); c.lineWidth=4;
    for(let i=0;i<toes;i++){ const a=toes===1?0:(i/(toes-1)-0.5)*1.1; c.beginPath(); c.moveTo(0,10); c.lineTo(Math.sin(a)*18,10+Math.cos(a)*16); c.stroke(); } }
  function fossil(c,k){ c.fillStyle='rgba(0,0,0,0.22)'; c.beginPath(); c.ellipse(0,0,70,30,0,0,7); c.fill(); c.strokeStyle='#fafafa'; c.fillStyle='#fafafa'; c.lineCap='round';
    if(k==='dino'){ c.lineWidth=10; c.beginPath(); c.moveTo(-46,-6); c.lineTo(40,6); c.stroke(); [[-48,-6],[42,6]].forEach(([x,y])=>{ c.beginPath(); c.arc(x,y-6,9,0,7); c.arc(x,y+6,9,0,7); c.fill(); }); }
    else if(k==='horse'){ leg(c,4); c.lineWidth=5; c.beginPath(); c.moveTo(-50,-12); c.lineTo(-20,-24); c.stroke(); }
    else if(k==='whale'){ c.lineWidth=6; c.beginPath(); c.moveTo(-64,0); c.quadraticCurveTo(0,-14,60,2); c.stroke(); c.lineWidth=2; for(let i=0;i<9;i++){ c.beginPath(); c.moveTo(-36+i*8,-6); c.lineTo(-40+i*8,14); c.stroke(); }
      c.beginPath(); c.ellipse(-62,0,12,7,0,0,7); c.fill(); c.lineWidth=2; c.beginPath(); c.moveTo(34,0); c.lineTo(40,16); c.lineTo(46,18); c.stroke(); }
    else if(k==='wing'){ c.lineWidth=4; c.beginPath(); c.moveTo(-50,0); c.lineTo(46,0); c.stroke(); c.lineWidth=1.5; [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy2])=>{ c.beginPath(); c.ellipse(sx*20,sy2*12,24,8,sx*sy2*0.3,0,7); c.stroke(); }); }
    else if(k==='embryo'){ c.lineWidth=4; c.beginPath(); c.moveTo(-52,0); c.lineTo(40,0); c.stroke(); c.lineWidth=2; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(-36+i*9,-12); c.lineTo(-36+i*9,12); c.stroke(); } c.beginPath(); c.moveTo(40,0); c.lineTo(58,-14); c.lineTo(58,14); c.closePath(); c.stroke(); c.beginPath(); c.arc(-52,0,9,0,7); c.stroke(); }
    else if(k==='layer'){ c.lineWidth=3; c.beginPath(); for(let a=0;a<14;a+=0.2){ const rr2=2+a*1.9; c.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2*0.9); } c.stroke(); }
    else { c.lineWidth=3; c.beginPath(); c.moveTo(-50,8); c.quadraticCurveTo(-10,4,30,-6); c.stroke(); for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(-6+i*6,-2); c.lineTo(-30+i*10,-30); c.stroke(); }
      c.beginPath(); c.arc(36,-8,7,0,7); c.stroke(); c.beginPath(); c.moveTo(-50,8); c.lineTo(-70,14); c.stroke(); for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(-50-i*4,9+i); c.lineTo(-56-i*4,20); c.stroke(); } } }
  function person(c,x,y,s,col){ c.save(); c.strokeStyle=col; c.fillStyle=col; c.lineWidth=5*s; c.beginPath(); c.arc(x,y-90*s,11*s,0,7); c.fill(); c.beginPath(); c.moveTo(x,y-78*s); c.lineTo(x,y-40*s); c.lineTo(x-12*s,y); c.moveTo(x,y-40*s); c.lineTo(x+14*s,y); c.moveTo(x,y-70*s); c.lineTo(x+22*s,y-50*s+Math.sin(t*5)*6*s); c.stroke(); c.restore(); }
},
problems(p,r,ex){
  const cur={from:true,q:tx('q1',{d:fmt(r.d),r:fmt(r.r),f:tx('c.fossil.'+ex.id)}),steps:[`t = ${fmt(r.d)} m ÷ ${fmt(r.r)} mm/yr = ${fmt(r.d*1000)} mm ÷ ${fmt(r.r)} mm/yr`,`t = ${fmt(r.y,0)} ${tx('u.y')}`],ans:tx('a1',{a:age(r.y),e:tx(r.era[1])})};
  const r2=pick([0.1,0.2,0.5,1]), d2=pick([10,20,50,100]), y2=d2*1000/r2;
  const q2={q:tx('q2',{r:fmt(r2),d:d2}),steps:[`${d2} m = ${fmt(d2*1000)} mm`,`${fmt(d2*1000)} ÷ ${fmt(r2)} = ${fmt(y2,0)}`],ans:tx('a2',{y:fmt(y2,0)})};
  const a3=pick([5,10,20]), b3=a3+pick([10,15,30]), r3=pick([0.1,0.5,1]), y3=(b3-a3)*1000/r3;
  const q3={q:tx('q3',{a:a3,b:b3,r:fmt(r3)}),steps:[tx('s3a',{b:b3}),`(${b3} − ${a3}) m = ${fmt((b3-a3)*1000)} mm`,`${fmt((b3-a3)*1000)} ÷ ${fmt(r3)} = ${fmt(y3,0)}`],ans:tx('a3',{y:fmt(y3,0)})};
  const m4=pick([10,50,66,150]), r4=pick([0.01,0.02,0.05]), d4=m4*1000*r4;
  const q4={q:tx('q4',{m:m4,r:fmt(r4)}),steps:[`d = t × r = ${fmt(m4*1e6,0)} × ${fmt(r4)} mm`,`= ${fmt(d4*1000,0)} mm = ${fmt(d4)} m`],ans:tx('a4',{d:fmt(d4)})};
  const pr=pick([0,1,2,3,4,5,6,7]), hom=pr<4;
  const q5={q:tx('q5',{a:tx('pr.'+pr)}),steps:[tx('s5a'),tx(hom?'s5.hom':'s5.ana')],ans:tx(hom?'a5.hom':'a5.ana')};
  const n6=pick([20,25,40,50]), k6=pick([1,2,3,4,5]), sim=(n6-k6)/n6*100;
  const q6={q:tx('q6',{n:n6,k:k6}),steps:[`${n6} − ${k6} = ${n6-k6}`,`${n6-k6} ÷ ${n6} × 100 = ${fmt(sim,1)} %`,tx('s6c')],ans:fmt(sim,1)+' %'};
  const n7=pick([8,10,12]), a7=pick([6,7,8]), b7=pick([2,3,4]), A7=Math.min(a7,n7);
  const q7={q:tx('q7',{n:n7,a:A7,b:b7}),steps:[`${A7} ÷ ${n7} × 100 = ${fmt(A7/n7*100,1)} %`,`${b7} ÷ ${n7} × 100 = ${fmt(b7/n7*100,1)} %`],ans:tx('a7',{p:fmt(A7/n7*100,1),q:fmt(b7/n7*100,1)})};
  return [cur,q2,q3,q4,q5,q6,q7];
},
// depth: a length (680 m, 1.5 km); rate: mm (or cm) per year; age: "68 million years" → with a rate it sets the depth, with a depth it sets the rate
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), K=x.KW, st=(a,l)=>(l||[]).find(w=>a.startsWith(w));
  let d=null, r=null, my=null;
  nums.forEach(n=>{ const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(n.kind==='length'){ d=n.v*n.f; n.kind='used'; return; }
    if(n.kind) return;
    if(st(a,K.kmw)){ d=n.v*1000; n.kind='used'; }
    else if(st(a,K.mmw)){ r=n.v; n.kind='used'; }
    else if(st(a,K.cmw)){ r=n.v*10; n.kind='used'; }
    else if(st(a,K.myw)){ my=n.v; n.kind='used'; } });
  if(d!=null) setP('d',d); if(r!=null) setP('r',r);
  if(my!=null&&my>0){ if(d==null) setP('d',my*1000*(r!=null?r:x.p.r),tx('u.age',{a:fmt(my)})); else if(r==null) setP('r',d/(my*1000),tx('u.age',{a:fmt(my)})); } },
tests:[
  ["en","dinosaur fossil bones at a dig site 680 m down, sediment laid down at 0.01 mm per year","dino",{"d":680,"r":0.01}],
  ["en","horse evolution: fossil horse with 4 toes found 550 m deep in the rock layers, 0.01 mm a year","horse",{"d":550,"r":0.01}],
  ["en","seashell fossil in a road cutting, 40 m below the top, rock layers formed at 0.05 mm per year","layer",{"d":40,"r":0.05}],
  ["en","Archaeopteryx fossil 150 million years old, rate 0.01 mm per year, law of superposition","archae",{"d":1500,"r":0.01}],
  ["es","fósil de dinosaurio a 680 m de profundidad, sedimento de 0.01 mm al año","dino",{"d":680,"r":0.01}],
  ["hi","घोड़े का जीवाश्म 550 मीटर गहराई पर, अवसाद 0.01 मिमी प्रति वर्ष","horse",{"d":550,"r":0.01}],
  ["te","రోడ్డు కోతలో గవ్వ శిలాజం 40 మీటర్ల లోతులో, ఏటా 0.05 మి.మీ పొరలు","layer",{"d":40,"r":0.05}],
  ["ta","ஆர்க்கியாப்டெரிக்ஸ் புதைபடிவம் 1500 மீட்டர் ஆழத்தில், ஆண்டுக்கு 0.01 மி.மீ","archae",{"d":1500,"r":0.01}],
  ["kn","ಡೈನೋಸಾರ್ ಪಳೆಯುಳಿಕೆ 680 ಮೀಟರ್ ಆಳದಲ್ಲಿ, ವರ್ಷಕ್ಕೆ 0.01 ಮಿ.ಮೀ","dino",{"d":680,"r":0.01}],
  ["en","whale fossil with tiny hind leg bones, 400 m deep in desert rock, 0.01 mm per year: homologous forelimbs","whale",{"d":400,"r":0.01}],
  ["en","dragonfly wing fossil in a coal mine 3000 m down, 0.01 mm a year: analogous organs","wing",{"d":3000,"r":0.01}],
  ["es","fósil de ballena con patas traseras diminutas a 400 m de profundidad, 0.01 mm al año: órganos homólogos","whale",{"d":400,"r":0.01}],
  ["es","fósil de libélula en una mina de carbón a 3000 m, 0.01 mm al año: órganos análogos","wing",{"d":3000,"r":0.01}],
  ["hi","व्हेल का जीवाश्म 400 मीटर गहराई पर, 0.01 मिमी प्रति वर्ष: समजात अंग","whale",{"d":400,"r":0.01}],
  ["hi","कोयला खान में ड्रैगनफ़्लाई के पंख का जीवाश्म 3000 मीटर गहराई पर, 0.01 मिमी प्रति वर्ष: समवृत्ति अंग","wing",{"d":3000,"r":0.01}],
  ["te","తిమింగలం శిలాజం 400 మీటర్ల లోతులో, ఏటా 0.01 మి.మీ: సమజాత అవయవాలు","whale",{"d":400,"r":0.01}],
  ["te","బొగ్గు గనిలో తూనీగ రెక్క శిలాజం 3000 మీటర్ల లోతులో, ఏటా 0.01 మి.మీ: సమవృత్తి అవయవాలు","wing",{"d":3000,"r":0.01}],
  ["ta","திமிங்கலப் புதைபடிவம் 400 மீட்டர் ஆழத்தில், ஆண்டுக்கு 0.01 மி.மீ: அமைப்பொத்த உறுப்புகள்","whale",{"d":400,"r":0.01}],
  ["ta","நிலக்கரிச் சுரங்கத்தில் தட்டாம்பூச்சி இறக்கைப் புதைபடிவம் 3000 மீட்டர் ஆழத்தில், ஆண்டுக்கு 0.01 மி.மீ: செயலொத்த உறுப்புகள்","wing",{"d":3000,"r":0.01}],
  ["kn","ತಿಮಿಂಗಿಲದ ಪಳೆಯುಳಿಕೆ 400 ಮೀಟರ್ ಆಳದಲ್ಲಿ, ವರ್ಷಕ್ಕೆ 0.01 ಮಿ.ಮೀ: ಸಮರೂಪ ಅಂಗಗಳು","whale",{"d":400,"r":0.01}],
  ["kn","ಕಲ್ಲಿದ್ದಲು ಗಣಿಯಲ್ಲಿ ಏರೋಪ್ಲೇನ್ ಚಿಟ್ಟೆ ರೆಕ್ಕೆಯ ಪಳೆಯುಳಿಕೆ 3000 ಮೀಟರ್ ಆಳದಲ್ಲಿ, ವರ್ಷಕ್ಕೆ 0.01 ಮಿ.ಮೀ: ಸಮವೃತ್ತಿ ಅಂಗಗಳು","wing",{"d":3000,"r":0.01}],
  ["en","embryo comparison: early fish, chick, pig and human embryos all have gill slits and a tail; fossil fish 2000 m down at 0.01 mm a year","embryo",{"d":2000,"r":0.01}],
  ["es","comparación de embriones: pez, pollo, cerdo y humano tienen hendiduras branquiales; fósil a 2000 m, 0.01 mm por año","embryo",{"d":2000,"r":0.01}],
  ["hi","भ्रूणों की तुलना: मछली, चूज़ा, सूअर और मानव के भ्रूण; 2000 m गहराई, 0.01 mm प्रति वर्ष","embryo",{"d":2000,"r":0.01}],
  ["te","పిండాల పోలిక: చేప, కోడిపిల్ల, పంది, మానవ పిండాలు; 2000 m లోతు, ఏటా 0.01 mm","embryo",{"d":2000,"r":0.01}],
  ["ta","கருக்களின் ஒப்பீடு: மீன், கோழிக்குஞ்சு, பன்றி, மனிதக் கருக்கள்; 2000 m ஆழம், ஆண்டுக்கு 0.01 mm","embryo",{"d":2000,"r":0.01}],
  ["kn","ಭ್ರೂಣಗಳ ಹೋಲಿಕೆ: ಮೀನು, ಕೋಳಿಮರಿ, ಹಂದಿ, ಮಾನವ ಭ್ರೂಣಗಳು; 2000 m ಆಳ, ವರ್ಷಕ್ಕೆ 0.01 mm","embryo",{"d":2000,"r":0.01}]
],
i18n:{
 en:{
  "sw.s.dino":"At a desert dig, scientists find a dinosaur bone.","sw.s.horse":"A museum shows a fossil horse leg with 4 toes. It was dug out of a cliff.","sw.s.layer":"A road cutting shows rock layers with a seashell fossil.","sw.s.archae":"In a limestone quarry, workers find Archaeopteryx, a feathered animal.","sw.s.whale":"In a desert valley, scientists dig up an early whale.","sw.s.wing":"In a coal mine, miners find a giant dragonfly wing.","sw.s.embryo":"A museum compares embryos (babies before birth or hatching) with a fossil fish.","sw.deep":"The fossil lay <b>{d} m</b> (metres) deep in the rock.","sw.idea":"<b>Fossils</b> are remains or prints of living things kept in rock. Mud settles in layers, one on top of another, so <b>deeper layers are older</b>.","sw.calc":"Mud builds up {r} mm (millimetres) a year. {d} m = {mm} mm, and {mm} ÷ {r} = {y} years: about <b>{age}</b> old.","sw.era":"That is in the {era} era.","sw.f.dino":"Dinosaurs (other than birds) died out about 66 million years ago.","sw.f.horse":"Older horse fossils had 4 toes; today's horse walks on one hoof.","sw.f.layer":"A seashell high on a hill means this rock formed under the sea.","sw.f.archae":"Archaeopteryx had feathers like a bird but teeth and a bony tail like a reptile.","sw.f.whale":"Early whales still had tiny back-leg bones: they came from land animals.","sw.f.wing":"Insect and bird wings do the same job but are built differently.","sw.f.embryo":"Early embryos of fish, chick, pig and human look alike: a sign of a shared ancestor.","sw.note":"(Real mud does not settle at one steady rate, so scientists check ages in other ways too.)","sw.try":"Try it: drag the depth slider and watch the fossil sink into older layers and the age label change.",
  "name":"Fossils & Evidence of Evolution",
  "fsub":"t = age, d = depth of the fossil, r = rate at which sediment builds up (mm per year); lower layers are older",
  "idea":"Fossils are remains or traces of living things preserved in rock. Sediment settles in layers, so deeper layers are older (the law of superposition). Fossils in layers of different ages show living things changing over time: evidence of evolution.",
  "p.d":"depth of fossil d","p.r":"sediment rate r",
  "ex.dino":"🦖 Dinosaur bones at a desert dig","ex.horse":"🐎 Horse evolution in a museum","ex.layer":"🐚 Shell fossil in a road cutting","ex.archae":"🪶 Archaeopteryx in a limestone quarry",
  "u.my":"million years","u.ky":"thousand years","u.y":"years","u.age":"age {a} million years",
  "v.ty":"age t","v.age":"age (rounded)","v.era":"era / period","v.k":"rock laid down in 1000 years",
  "e.ceno":"Cenozoic (mammals)","e.cret":"Cretaceous","e.jur":"Jurassic","e.tri":"Triassic","e.pal":"Palaeozoic","e.pre":"Precambrian",
  "c.ex.dino":"desert dig site","c.ex.horse":"museum display","c.ex.layer":"road cutting","c.ex.archae":"limestone quarry",
  "c.fossil.dino":"dinosaur bone","c.fossil.horse":"horse leg, 4 toes","c.fossil.layer":"seashell","c.fossil.archae":"Archaeopteryx",
  "c.scan":"here: {a}","c.res":"t ≈ {a}","c.tl":"time ago (million years)","c.now":"now","c.young":"younger","c.old":"older",
  "t1":"The fossil lies {d} m down. If sediment builds up at {r} mm a year, it took {d} m ÷ {r} mm/yr = {y} years, about {a}.",
  "t2":"Lower layers formed first, so they are older (law of superposition). This fossil is about {a} old: {e}.",
  "t3.dino":"Dinosaur bones turn to stone as minerals slowly replace the bone. Dinosaurs other than birds died out about 66 million years ago, so their fossils lie below that layer.",
  "t3.horse":"Horse fossils from layers of different ages show change: about 55 million years ago a fox-sized horse had 4 toes on its front feet; later horses were bigger with 3 toes, and today's horse walks on one hoof.",
  "t3.layer":"Road cuttings and river cliffs show rock layers like pages of a book. A seashell fossil high on a hill means the rock formed under the sea and was later pushed up.",
  "t3.archae":"Archaeopteryx, about 150 million years old, had feathers and wings like a bird but teeth, claws and a long bony tail like a reptile: a link between reptiles and birds.",
  "t4":"Ask: did sediment really build up at the same rate for millions of years? Scientists check the ages of layers with radioactive dating and with index fossils.",
  "q1":"On the board: a fossil ({f}) lies {d} m down, and sediment built up at {r} mm per year. About how old is it?",
  "a1":"about {a} ({e})",
  "q2":"Mud settles on a lake floor at {r} mm per year. How long does it take to lay down {d} m of rock?",
  "a2":"{y} years",
  "q3":"In a cliff, fossil A is {a} m down and fossil B is {b} m down. Sediment built up at {r} mm per year. Which fossil is older, and by how many years?",
  "s3a":"Lower is older: fossil B at {b} m is older.",
  "a3":"fossil B, by {y} years",
  "q4":"A fossil is {m} million years old, and sediment built up at {r} mm per year. About how deep should it lie?",
  "a4":"about {d} m deep",
  "ex.whale":"🐋 Whale with hind-leg bones","ex.wing":"🦋 Fossil insect wing",
  "c.ex.whale":"desert valley of whale fossils","c.ex.wing":"coal mine",
  "c.fossil.whale":"early whale","c.fossil.wing":"dragonfly wing",
  "t3.whale":"Fossil whales about 40 million years old still had tiny hind-leg bones: whales descend from land mammals. A whale's flipper, a bat's wing, a cheetah's leg and your arm have the same bones (homologous organs): divergent evolution.","t3.wing":"Giant dragonflies lived in coal-forming swamps about 300 million years ago. Insect wings and bird wings do the same job but are built differently (analogous organs): convergent evolution. Other examples: the eyes of an octopus and a mammal, the flippers of penguins and dolphins.",
  "ex.embryo":"🐣 Embryos compared: fish, chick, pig, human","t3.embryo":"Embryology as evidence: early embryos of fish, chickens, pigs and humans look very alike: all have pharyngeal (gill) slits, a tail and a notochord. Later they grow apart (only fish keep gills). Such shared early stages are best explained by descent from a common ancestor, and the fossil fish in the rock shows that ancestor's group lived long ago.","c.ex.embryo":"museum: fossil fish","c.fossil.embryo":"early fish","c.embt":"embryos: alike early, different later","an.fish":"fish","an.chick":"chick","an.pig":"pig","c.early":"early stage","c.late":"later stage","c.emb1":"early: gill slits and a tail in all four","c.emb2":"later: each looks like its own kind","q7":"A class compares {n} features of an early chick embryo and an early human embryo and finds {a} the same. At a later stage only {b} are the same. Give both as percentages. What does the early likeness suggest?","a7":"{p} % early, {q} % later: shared early stages suggest a common ancestor",
  "t5":"Embryology: Ernst Haeckel noted that all vertebrate embryos have gill slits that the adults lack. Karl Ernst von Baer showed that embryos never pass through the adult stages of other animals, so this evidence is weak.","t6":"Molecular evidence: similar proteins and genes (DNA) doing the same job in different organisms point to a common ancestor; the more similar the sequences, the more closely related the organisms.",
  "c.era":"this fossil: {e}","c.hom":"homologous: same bones, different jobs",
  "c.ana":"analogous: same job, different build","an.hum":"human",
  "an.chee":"cheetah","an.whale":"whale",
  "an.bat":"bat","an.bird":"bird",
  "an.ins":"insect","b.h":"upper-arm bone (humerus)",
  "b.r":"forearm bones (radius, ulna)","b.c":"wrist bones (carpals)",
  "b.p":"finger bones (phalanges)","c.bone":"bones + feathers",
  "c.memb":"thin membrane + veins","c.same":"both are wings used for flying",
  "c.diff":"but their structure and origin differ","q5":"Homologous or analogous? {a}",
  "s5a":"Homologous organs share the same basic structure and origin, even if they do different jobs. Analogous organs do the same job but differ in structure.","s5.hom":"Same basic plan from a common ancestor → divergent evolution.",
  "s5.ana":"Same job, different structure → convergent evolution.","a5.hom":"homologous",
  "a5.ana":"analogous","pr.0":"the forelimbs of a whale and a bat",
  "pr.1":"the brains of a fish and a human","pr.2":"the thorn of Bougainvillea and the tendril of Cucurbita",
  "pr.3":"the hearts of a frog and a cow","pr.4":"the wings of a butterfly and a bird",
  "pr.5":"the eyes of an octopus and a mammal","pr.6":"the flippers of a penguin and a dolphin",
  "pr.7":"sweet potato (a root) and potato (a stem)","q6":"Molecular evidence: a stretch of {n} DNA bases from two species differs at {k} places. What percentage of the bases match?",
  "s6c":"The more bases match, the more recently the two species shared a common ancestor."
 },
 es:{
  "sw.s.dino":"En una excavación en el desierto, unos científicos encuentran un hueso de dinosaurio.","sw.s.horse":"Un museo muestra la pata fósil de un caballo con 4 dedos. La sacaron de un acantilado.","sw.s.layer":"Un talud de carretera deja ver capas de roca con una concha fósil.","sw.s.archae":"En una cantera de caliza, unos trabajadores encuentran un Archaeopteryx, un animal con plumas.","sw.s.whale":"En un valle del desierto, unos científicos desentierran una ballena primitiva.","sw.s.wing":"En una mina de carbón, unos mineros encuentran el ala de una libélula gigante.","sw.s.embryo":"Un museo compara embriones (crías antes de nacer o de salir del huevo) con un pez fósil.","sw.deep":"El fósil estaba a <b>{d} m</b> (metros) de profundidad en la roca.","sw.idea":"Los <b>fósiles</b> son restos o huellas de seres vivos guardados en la roca. El barro se deposita en capas, una encima de otra, así que <b>las capas más profundas son más antiguas</b>.","sw.calc":"El barro se acumula {r} mm (milímetros) al año. {d} m = {mm} mm, y {mm} ÷ {r} = {y} años: unos <b>{age}</b> de antigüedad.","sw.era":"Eso corresponde a la era {era}.","sw.f.dino":"Los dinosaurios (salvo las aves) se extinguieron hace unos 66 millones de años.","sw.f.horse":"Los caballos fósiles más antiguos tenían 4 dedos; el caballo de hoy camina sobre un solo casco.","sw.f.layer":"Una concha en lo alto de una colina significa que esta roca se formó bajo el mar.","sw.f.archae":"El Archaeopteryx tenía plumas como un ave, pero dientes y una cola con huesos como un reptil.","sw.f.whale":"Las primeras ballenas aún tenían huesos diminutos de patas traseras: venían de animales terrestres.","sw.f.wing":"Las alas de los insectos y de las aves hacen el mismo trabajo, pero están construidas de forma distinta.","sw.f.embryo":"Los primeros embriones de pez, pollo, cerdo y humano se parecen: señal de un antepasado común.","sw.note":"(El barro real no se deposita siempre al mismo ritmo, así que los científicos también comprueban las edades de otras formas.)","sw.try":"Pruébalo: mueve el control de profundidad y mira cómo el fósil baja a capas más antiguas y cambia la etiqueta de la edad.",
  "name":"Fósiles y pruebas de la evolución",
  "fsub":"t = edad, d = profundidad del fósil, r = ritmo al que se acumula el sedimento (mm por año); las capas de abajo son más antiguas",
  "idea":"Los fósiles son restos o huellas de seres vivos conservados en la roca. El sedimento se deposita en capas, así que las capas más profundas son más antiguas (ley de superposición). Los fósiles de capas de distintas edades muestran seres vivos que cambian con el tiempo: pruebas de la evolución.",
  "p.d":"profundidad del fósil d","p.r":"ritmo de sedimentación r",
  "ex.dino":"🦖 Huesos de dinosaurio en una excavación en el desierto","ex.horse":"🐎 Evolución del caballo en un museo","ex.layer":"🐚 Concha fósil en un talud de carretera","ex.archae":"🪶 Archaeopteryx en una cantera de caliza",
  "u.my":"millones de años","u.ky":"miles de años","u.y":"años","u.age":"edad {a} millones de años",
  "v.ty":"edad t","v.age":"edad (redondeada)","v.era":"era / periodo","v.k":"roca depositada en 1000 años",
  "e.ceno":"Cenozoico (mamíferos)","e.cret":"Cretácico","e.jur":"Jurásico","e.tri":"Triásico","e.pal":"Paleozoico","e.pre":"Precámbrico",
  "c.ex.dino":"excavación en el desierto","c.ex.horse":"vitrina del museo","c.ex.layer":"talud de carretera","c.ex.archae":"cantera de caliza",
  "c.fossil.dino":"hueso de dinosaurio","c.fossil.horse":"pata de caballo, 4 dedos","c.fossil.layer":"concha marina","c.fossil.archae":"arqueoptérix",
  "c.scan":"aquí: {a}","c.res":"t ≈ {a}","c.tl":"hace (millones de años)","c.now":"hoy","c.young":"más reciente","c.old":"más antiguo",
  "t1":"El fósil está a {d} m de profundidad. Si el sedimento se acumula a {r} mm por año, tardó {d} m ÷ {r} mm/año = {y} años, unos {a}.",
  "t2":"Las capas de abajo se formaron primero, así que son más antiguas (ley de superposición). Este fósil tiene unos {a}: {e}.",
  "t3.dino":"Los huesos de dinosaurio se vuelven piedra cuando los minerales reemplazan poco a poco el hueso. Los dinosaurios que no eran aves se extinguieron hace unos 66 millones de años, así que sus fósiles están por debajo de esa capa.",
  "t3.horse":"Los fósiles de caballos de capas de distintas edades muestran el cambio: hace unos 55 millones de años un caballo del tamaño de un zorro tenía 4 dedos en las patas delanteras; después fueron más grandes con 3 dedos, y el caballo actual camina sobre un solo casco.",
  "t3.layer":"Los taludes de carretera y los acantilados de los ríos muestran capas de roca como las páginas de un libro. Una concha fósil en lo alto de una colina indica que la roca se formó bajo el mar y luego se elevó.",
  "t3.archae":"El arqueoptérix, de unos 150 millones de años, tenía plumas y alas como un ave, pero dientes, garras y una larga cola con huesos como un reptil: un eslabón entre reptiles y aves.",
  "t4":"Pregunta: ¿de verdad se acumuló el sedimento al mismo ritmo durante millones de años? Los científicos comprueban la edad de las capas con la datación radiactiva y con fósiles guía.",
  "q1":"En la pizarra: un fósil ({f}) está a {d} m de profundidad y el sedimento se acumuló a {r} mm por año. ¿Qué edad tiene, más o menos?",
  "a1":"unos {a} ({e})",
  "q2":"El barro se deposita en el fondo de un lago a {r} mm por año. ¿Cuánto tarda en formar {d} m de roca?",
  "a2":"{y} años",
  "q3":"En un acantilado, el fósil A está a {a} m de profundidad y el fósil B a {b} m. El sedimento se acumuló a {r} mm por año. ¿Qué fósil es más antiguo y por cuántos años?",
  "s3a":"Más abajo es más antiguo: el fósil B, a {b} m, es más antiguo.",
  "a3":"el fósil B, por {y} años",
  "q4":"Un fósil tiene {m} millones de años y el sedimento se acumuló a {r} mm por año. ¿A qué profundidad debería estar, más o menos?",
  "a4":"a unos {d} m de profundidad",
  "ex.whale":"🐋 Ballena con huesos de patas traseras","ex.wing":"🦋 Ala de insecto fósil",
  "c.ex.whale":"valle desértico de ballenas fósiles","c.ex.wing":"mina de carbón",
  "c.fossil.whale":"ballena primitiva","c.fossil.wing":"ala de libélula",
  "t3.whale":"Las ballenas fósiles de unos 40 millones de años aún tenían diminutos huesos de patas traseras: las ballenas descienden de mamíferos terrestres. La aleta de una ballena, el ala de un murciélago, la pata de un guepardo y tu brazo tienen los mismos huesos (órganos homólogos): evolución divergente.","t3.wing":"Hace unos 300 millones de años vivían libélulas gigantes en los pantanos que formaron el carbón. Las alas de insectos y de aves hacen el mismo trabajo pero están construidas de otra manera (órganos análogos): evolución convergente. Otros ejemplos: los ojos del pulpo y de un mamífero, las aletas del pingüino y del delfín.",
  "ex.embryo":"🐣 Embriones comparados: pez, pollo, cerdo, humano","t3.embryo":"La embriología como prueba: los embriones tempranos de peces, pollos, cerdos y humanos se parecen mucho: todos tienen hendiduras faríngeas (branquiales), cola y notocorda. Después se diferencian (solo los peces conservan las branquias). Estas etapas tempranas compartidas se explican mejor por descender de un antepasado común, y el pez fósil de la roca muestra que su grupo vivió hace mucho.","c.ex.embryo":"museo: pez fósil","c.fossil.embryo":"pez primitivo","c.embt":"embriones: parecidos al inicio, distintos después","an.fish":"pez","an.chick":"pollo","an.pig":"cerdo","c.early":"etapa temprana","c.late":"etapa posterior","c.emb1":"al inicio: hendiduras y cola en los cuatro","c.emb2":"después: cada uno se parece a su especie","q7":"Una clase compara {n} rasgos de un embrión temprano de pollo y uno humano y halla {a} iguales. En una etapa posterior solo {b} son iguales. Exprésalos en porcentaje. ¿Qué sugiere el parecido temprano?","a7":"{p} % al inicio, {q} % después: las etapas tempranas compartidas sugieren un antepasado común",
  "t5":"Embriología: Ernst Haeckel observó que todos los embriones de vertebrados tienen hendiduras branquiales que los adultos no tienen. Karl Ernst von Baer mostró que los embriones nunca pasan por las etapas adultas de otros animales, así que esta prueba es débil.","t6":"Pruebas moleculares: proteínas y genes (DNA) parecidos que hacen el mismo trabajo en organismos distintos indican un antepasado común; cuanto más parecidas las secuencias, más emparentados están los organismos.",
  "c.era":"este fósil: {e}","c.hom":"homólogos: mismos huesos, distinto trabajo",
  "c.ana":"análogos: mismo trabajo, distinta estructura","an.hum":"humano",
  "an.chee":"guepardo","an.whale":"ballena",
  "an.bat":"murciélago","an.bird":"ave",
  "an.ins":"insecto","b.h":"hueso del brazo (húmero)",
  "b.r":"huesos del antebrazo (radio, cúbito)","b.c":"huesos de la muñeca (carpos)",
  "b.p":"huesos de los dedos (falanges)","c.bone":"huesos + plumas",
  "c.memb":"membrana fina + venas","c.same":"las dos son alas para volar",
  "c.diff":"pero su estructura y origen son distintos","q5":"¿Homólogos o análogos? {a}",
  "s5a":"Los órganos homólogos tienen la misma estructura básica y el mismo origen, aunque hagan trabajos distintos. Los órganos análogos hacen el mismo trabajo pero con distinta estructura.","s5.hom":"El mismo plan básico de un antepasado común → evolución divergente.",
  "s5.ana":"El mismo trabajo, distinta estructura → evolución convergente.","a5.hom":"homólogos",
  "a5.ana":"análogos","pr.0":"las extremidades anteriores de una ballena y de un murciélago",
  "pr.1":"los cerebros de un pez y de un humano","pr.2":"la espina de la buganvilla y el zarcillo de la calabaza (Cucurbita)",
  "pr.3":"los corazones de una rana y de una vaca","pr.4":"las alas de una mariposa y de un ave",
  "pr.5":"los ojos de un pulpo y de un mamífero","pr.6":"las aletas de un pingüino y de un delfín",
  "pr.7":"el boniato (una raíz) y la papa (un tallo)","q6":"Pruebas moleculares: un tramo de {n} bases de DNA de dos especies difiere en {k} posiciones. ¿Qué porcentaje de las bases coincide?",
  "s6c":"Cuantas más bases coinciden, más recientemente compartieron las dos especies un antepasado común."
 },
 hi:{
  "sw.s.dino":"रेगिस्तान में खुदाई के दौरान वैज्ञानिकों को डायनासोर की एक हड्डी मिलती है।","sw.s.horse":"एक संग्रहालय में 4 उँगलियों वाले घोड़े के पैर का जीवाश्म रखा है। इसे एक चट्टानी ढलान से खोदकर निकाला गया था।","sw.s.layer":"सड़क की कटाई में चट्टान की परतें दिखती हैं, जिनमें एक सीपी का जीवाश्म है।","sw.s.archae":"चूना पत्थर की खदान में मज़दूरों को आर्कियोप्टेरिक्स मिलता है, जो पंखों वाला एक जीव था।","sw.s.whale":"रेगिस्तान की एक घाटी में वैज्ञानिक एक शुरुआती व्हेल को खोदकर निकालते हैं।","sw.s.wing":"कोयले की खदान में खनिकों को एक विशाल ड्रैगनफ़्लाई का पंख मिलता है।","sw.s.embryo":"एक संग्रहालय भ्रूणों (जन्म या अंडे से निकलने से पहले के बच्चे) की तुलना एक जीवाश्म मछली से करता है।","sw.deep":"जीवाश्म चट्टान में <b>{d} m</b> (मीटर) गहराई पर था।","sw.idea":"<b>जीवाश्म</b> चट्टान में बचे हुए जीवों के अवशेष या छापें हैं। मिट्टी परतों में जमती है, एक के ऊपर एक, इसलिए <b>गहरी परतें अधिक पुरानी होती हैं</b>।","sw.calc":"हर साल {r} mm (मिलीमीटर) मिट्टी जमती है। {d} m = {mm} mm, और {mm} ÷ {r} = {y} वर्ष: यानी जीवाश्म लगभग <b>{age}</b> पुराना है।","sw.era":"यह {era} युग का समय है।","sw.f.dino":"डायनासोर (पक्षियों को छोड़कर) लगभग 6.6 करोड़ वर्ष पहले खत्म हो गए।","sw.f.horse":"पुराने घोड़ों के जीवाश्मों में 4 उँगलियाँ थीं; आज का घोड़ा एक खुर पर चलता है।","sw.f.layer":"पहाड़ी पर ऊँचाई पर मिली सीपी बताती है कि यह चट्टान समुद्र के नीचे बनी थी।","sw.f.archae":"आर्कियोप्टेरिक्स के पक्षी जैसे पंख थे, पर सरीसृप जैसे दाँत और हड्डियों वाली पूँछ भी थी।","sw.f.whale":"शुरुआती व्हेलों में पिछले पैरों की छोटी-छोटी हड्डियाँ थीं: वे ज़मीन पर रहने वाले जीवों से बनी थीं।","sw.f.wing":"कीट और पक्षी के पंख एक ही काम करते हैं, पर उनकी बनावट अलग है।","sw.f.embryo":"मछली, चूज़े, सूअर और मानव के शुरुआती भ्रूण एक जैसे दिखते हैं: यह एक साझा पूर्वज का संकेत है।","sw.note":"(असल में मिट्टी हमेशा एक ही दर से नहीं जमती, इसलिए वैज्ञानिक आयु को दूसरे तरीकों से भी जाँचते हैं।)","sw.try":"करके देखिए: गहराई वाला स्लाइडर खिसकाइए और देखिए कि जीवाश्म पुरानी परतों में कैसे नीचे जाता है और आयु बदलती है।",
  "name":"जीवाश्म और विकास के प्रमाण",
  "fsub":"t = आयु, d = जीवाश्म की गहराई, r = अवसाद जमने की दर (मिमी प्रति वर्ष); नीचे की परतें अधिक पुरानी होती हैं",
  "idea":"जीवाश्म चट्टानों में सुरक्षित रहे जीवों के अवशेष या निशान हैं। अवसाद परतों में जमता है, इसलिए गहरी परतें अधिक पुरानी होती हैं (अध्यारोपण का नियम)। अलग-अलग आयु की परतों के जीवाश्म समय के साथ जीवों में बदलाव दिखाते हैं: यही विकास का प्रमाण है।",
  "p.d":"जीवाश्म की गहराई d","p.r":"अवसाद की दर r",
  "ex.dino":"🦖 रेगिस्तान की खुदाई में डायनासोर की हड्डियाँ","ex.horse":"🐎 संग्रहालय में घोड़े का विकास","ex.layer":"🐚 सड़क की कटाई में सीपी का जीवाश्म","ex.archae":"🪶 चूना पत्थर की खदान में आर्कियोप्टेरिक्स",
  "u.my":"मिलियन वर्ष","u.ky":"हज़ार वर्ष","u.y":"वर्ष","u.age":"आयु {a} मिलियन वर्ष",
  "v.ty":"आयु t","v.age":"आयु (पूर्णांकित)","v.era":"महाकल्प / कल्प","v.k":"1000 वर्षों में जमी चट्टान",
  "e.ceno":"सीनोज़ोइक (स्तनधारी)","e.cret":"क्रिटेशियस","e.jur":"जुरासिक","e.tri":"ट्राइऐसिक","e.pal":"पैलियोज़ोइक","e.pre":"प्रीकैम्ब्रियन",
  "c.ex.dino":"रेगिस्तान में खुदाई","c.ex.horse":"संग्रहालय प्रदर्शनी","c.ex.layer":"सड़क की कटाई","c.ex.archae":"चूना पत्थर की खदान",
  "c.fossil.dino":"डायनासोर की हड्डी","c.fossil.horse":"घोड़े का पैर, 4 उँगलियाँ","c.fossil.layer":"सीपी","c.fossil.archae":"आर्कियोप्टेरिक्स",
  "c.scan":"यहाँ: {a}","c.res":"t ≈ {a}","c.tl":"कितने समय पहले (मिलियन वर्ष)","c.now":"आज","c.young":"नई","c.old":"पुरानी",
  "t1":"जीवाश्म {d} m नीचे है। यदि अवसाद {r} मिमी प्रति वर्ष जमता है, तो {d} m ÷ {r} मिमी/वर्ष = {y} वर्ष लगे, यानी लगभग {a}।",
  "t2":"नीचे की परतें पहले बनीं, इसलिए वे अधिक पुरानी हैं (अध्यारोपण का नियम)। यह जीवाश्म लगभग {a} पुराना है: {e}।",
  "t3.dino":"खनिज धीरे-धीरे हड्डी की जगह लेते हैं और डायनासोर की हड्डियाँ पत्थर बन जाती हैं। पक्षियों को छोड़कर डायनासोर लगभग 6.6 करोड़ वर्ष पहले विलुप्त हो गए, इसलिए उनके जीवाश्म उस परत के नीचे मिलते हैं।",
  "t3.horse":"अलग-अलग आयु की परतों के घोड़ों के जीवाश्म बदलाव दिखाते हैं: लगभग 5.5 करोड़ वर्ष पहले लोमड़ी जितने घोड़े के अगले पैरों में 4 उँगलियाँ थीं; बाद के घोड़े बड़े और 3 उँगलियों वाले थे, और आज का घोड़ा एक खुर पर चलता है।",
  "t3.layer":"सड़क की कटाई और नदी की खड़ी चट्टानें किताब के पन्नों जैसी परतें दिखाती हैं। पहाड़ी पर ऊँचे सीपी का जीवाश्म बताता है कि चट्टान समुद्र के नीचे बनी और बाद में ऊपर उठी।",
  "t3.archae":"लगभग 15 करोड़ वर्ष पुराने आर्कियोप्टेरिक्स के पक्षी जैसे पंख और डैने थे, पर सरीसृप जैसे दाँत, पंजे और हड्डियों वाली लंबी पूँछ भी: सरीसृपों और पक्षियों के बीच की कड़ी।",
  "t4":"पूछिए: क्या अवसाद लाखों वर्षों तक सचमुच एक ही दर से जमा? वैज्ञानिक परतों की आयु रेडियोधर्मी काल-निर्धारण और सूचक जीवाश्मों से जाँचते हैं।",
  "q1":"बोर्ड पर: एक जीवाश्म ({f}) {d} m नीचे है, और अवसाद {r} मिमी प्रति वर्ष जमा। यह लगभग कितना पुराना है?",
  "a1":"लगभग {a} ({e})",
  "q2":"झील के तल पर कीचड़ {r} मिमी प्रति वर्ष जमता है। {d} m चट्टान बनने में कितना समय लगेगा?",
  "a2":"{y} वर्ष",
  "q3":"एक खड़ी चट्टान में जीवाश्म A {a} m नीचे और जीवाश्म B {b} m नीचे है। अवसाद {r} मिमी प्रति वर्ष जमा। कौन-सा जीवाश्म अधिक पुराना है, और कितने वर्ष?",
  "s3a":"नीचे वाला अधिक पुराना: {b} m पर जीवाश्म B अधिक पुराना है।",
  "a3":"जीवाश्म B, {y} वर्ष अधिक",
  "q4":"एक जीवाश्म {m} मिलियन वर्ष पुराना है, और अवसाद {r} मिमी प्रति वर्ष जमा। यह लगभग कितनी गहराई पर होना चाहिए?",
  "a4":"लगभग {d} m गहराई पर",
  "ex.whale":"🐋 पिछले पैरों की हड्डियों वाली व्हेल","ex.wing":"🦋 कीट के पंख का जीवाश्म",
  "c.ex.whale":"व्हेल जीवाश्मों की मरुस्थलीय घाटी","c.ex.wing":"कोयला खान",
  "c.fossil.whale":"आदिम व्हेल","c.fossil.wing":"ड्रैगनफ़्लाई का पंख",
  "t3.whale":"लगभग 4 करोड़ वर्ष पुरानी जीवाश्म व्हेलों में पिछले पैरों की छोटी हड्डियाँ थीं: व्हेल स्थलीय स्तनधारियों की वंशज हैं। व्हेल का फ़्लिपर, चमगादड़ का पंख, चीते का पैर और आपकी भुजा में एक जैसी हड्डियाँ हैं (समजात अंग): अपसारी विकास।","t3.wing":"लगभग 30 करोड़ वर्ष पहले कोयला बनाने वाले दलदलों में विशाल ड्रैगनफ़्लाई रहती थीं। कीटों और पक्षियों के पंख एक ही काम करते हैं पर उनकी बनावट अलग है (समवृत्ति अंग): अभिसारी विकास। अन्य उदाहरण: ऑक्टोपस और स्तनधारी की आँख, पेंगुइन और डॉल्फ़िन के फ़्लिपर।",
  "ex.embryo":"🐣 भ्रूणों की तुलना: मछली, चूज़ा, सूअर, मानव","t3.embryo":"भ्रूणविज्ञान एक प्रमाण: मछली, मुर्गी, सूअर और मानव के आरंभिक भ्रूण बहुत मिलते-जुलते हैं: सबमें ग्रसनी (क्लोम) दरारें, पूँछ और पृष्ठरज्जु होते हैं। बाद में वे अलग हो जाते हैं (केवल मछली में क्लोम रहते हैं)। ऐसी साझा आरंभिक अवस्थाएँ एक साझा पूर्वज से उत्पत्ति से सबसे अच्छी तरह समझ आती हैं, और चट्टान की जीवाश्म मछली दिखाती है कि वह समूह बहुत पहले रहता था।","c.ex.embryo":"संग्रहालय: जीवाश्म मछली","c.fossil.embryo":"आदिम मछली","c.embt":"भ्रूण: शुरू में समान, बाद में भिन्न","an.fish":"मछली","an.chick":"चूज़ा","an.pig":"सूअर","c.early":"आरंभिक अवस्था","c.late":"बाद की अवस्था","c.emb1":"शुरू में: चारों में क्लोम दरारें और पूँछ","c.emb2":"बाद में: हर एक अपनी जाति जैसा","q7":"एक कक्षा चूज़े और मानव के आरंभिक भ्रूणों के {n} लक्षणों की तुलना करती है और {a} समान पाती है। बाद की अवस्था में केवल {b} समान हैं। दोनों को प्रतिशत में लिखिए। आरंभिक समानता क्या संकेत देती है?","a7":"शुरू में {p} %, बाद में {q} %: साझा आरंभिक अवस्थाएँ साझा पूर्वज का संकेत देती हैं",
  "t5":"भ्रूणविज्ञान: अर्न्स्ट हेकेल ने देखा कि सभी कशेरुकी भ्रूणों में क्लोम दरारें होती हैं जो वयस्कों में नहीं होतीं। कार्ल अर्न्स्ट वॉन बेयर ने दिखाया कि भ्रूण कभी दूसरे जंतुओं की वयस्क अवस्थाओं से नहीं गुज़रते, इसलिए यह प्रमाण कमज़ोर है।","t6":"आण्विक प्रमाण: अलग-अलग जीवों में एक ही काम करने वाले मिलते-जुलते प्रोटीन और जीन (डीएनए) साझा पूर्वज की ओर संकेत करते हैं; अनुक्रम जितने अधिक मिलते हैं, जीव उतने ही निकट संबंधी होते हैं।",
  "c.era":"यह जीवाश्म: {e}","c.hom":"समजात: वही हड्डियाँ, अलग काम",
  "c.ana":"समवृत्ति: वही काम, अलग बनावट","an.hum":"मनुष्य",
  "an.chee":"चीता","an.whale":"व्हेल",
  "an.bat":"चमगादड़","an.bird":"पक्षी",
  "an.ins":"कीट","b.h":"ऊपरी भुजा की हड्डी (ह्यूमरस)",
  "b.r":"अग्रबाहु की हड्डियाँ (रेडियस, अल्ना)","b.c":"कलाई की हड्डियाँ (कार्पल)",
  "b.p":"अँगुलियों की हड्डियाँ (फ़ैलेंजेस)","c.bone":"हड्डियाँ + पर",
  "c.memb":"पतली झिल्ली + शिराएँ","c.same":"दोनों उड़ने के लिए पंख हैं",
  "c.diff":"पर उनकी बनावट और उत्पत्ति अलग है","q5":"समजात या समवृत्ति? {a}",
  "s5a":"समजात अंगों की मूल बनावट और उत्पत्ति एक जैसी होती है, भले ही काम अलग हों। समवृत्ति अंग एक ही काम करते हैं पर बनावट अलग होती है।","s5.hom":"साझा पूर्वज से वही मूल ढाँचा → अपसारी विकास।",
  "s5.ana":"वही काम, अलग बनावट → अभिसारी विकास।","a5.hom":"समजात",
  "a5.ana":"समवृत्ति","pr.0":"व्हेल और चमगादड़ के अग्रपाद",
  "pr.1":"मछली और मनुष्य के मस्तिष्क","pr.2":"बोगनविलिया का काँटा और कुकुरबिटा का प्रतान",
  "pr.3":"मेंढक और गाय के हृदय","pr.4":"तितली और पक्षी के पंख",
  "pr.5":"ऑक्टोपस और स्तनधारी की आँखें","pr.6":"पेंगुइन और डॉल्फ़िन के फ़्लिपर",
  "pr.7":"शकरकंद (जड़) और आलू (तना)","q6":"आण्विक प्रमाण: दो जातियों के {n} डीएनए क्षारकों का एक भाग {k} स्थानों पर अलग है। कितने प्रतिशत क्षारक मेल खाते हैं?",
  "s6c":"जितने अधिक क्षारक मेल खाते हैं, दोनों जातियों का साझा पूर्वज उतना ही हाल का होता है।"
 },
 te:{
  "sw.s.dino":"ఎడారిలో తవ్వకంలో శాస్త్రవేత్తలకు ఒక డైనోసార్ ఎముక దొరుకుతుంది.","sw.s.horse":"ఒక మ్యూజియంలో 4 వేళ్లున్న గుర్రం కాలి శిలాజం ఉంది. దాన్ని ఒక కొండ అంచు నుంచి తవ్వి తీశారు.","sw.s.layer":"రోడ్డు కోతలో రాతి పొరలు కనిపిస్తాయి, వాటిలో ఒక గవ్వ శిలాజం ఉంది.","sw.s.archae":"సున్నపురాయి క్వారీలో కార్మికులకు ఆర్కియోప్టెరిక్స్ దొరుకుతుంది, అది ఈకలున్న ఒక జంతువు.","sw.s.whale":"ఎడారిలోని ఒక లోయలో శాస్త్రవేత్తలు ఒక తొలి తిమింగలాన్ని తవ్వి తీస్తారు.","sw.s.wing":"బొగ్గు గనిలో కార్మికులకు ఒక పెద్ద తూనీగ రెక్క దొరుకుతుంది.","sw.s.embryo":"ఒక మ్యూజియం పిండాలను (పుట్టక ముందు లేదా గుడ్డు నుంచి బయటికి రాక ముందు ఉన్న పిల్లలు) ఒక శిలాజ చేపతో పోలుస్తుంది.","sw.deep":"శిలాజం రాతిలో <b>{d} m</b> (మీటర్లు) లోతులో ఉంది.","sw.idea":"రాతిలో నిలిచిపోయిన జీవుల అవశేషాలు లేదా ముద్రలే <b>శిలాజాలు</b>. బురద ఒకదానిపై ఒకటిగా పొరలుగా పేరుకుంటుంది, కాబట్టి <b>లోతైన పొరలు పాతవి</b>.","sw.calc":"ఏటా {r} mm (మిల్లీమీటర్లు) బురద పేరుకుంటుంది. {d} m = {mm} mm, {mm} ÷ {r} = {y} సంవత్సరాలు: అంటే శిలాజం వయస్సు సుమారు <b>{age}</b>.","sw.era":"ఇది {era} యుగం నాటిది.","sw.f.dino":"డైనోసార్‌లు (పక్షులు తప్ప) సుమారు 66 మిలియన్ సంవత్సరాల క్రితం అంతరించిపోయాయి.","sw.f.horse":"పాత గుర్రాల శిలాజాలకు 4 వేళ్లు ఉండేవి; నేటి గుర్రం ఒకే గిట్టపై నడుస్తుంది.","sw.f.layer":"కొండపై ఎత్తులో దొరికిన గవ్వ అంటే ఈ రాయి సముద్రం కింద ఏర్పడిందని అర్థం.","sw.f.archae":"ఆర్కియోప్టెరిక్స్‌కు పక్షిలా ఈకలు ఉండేవి, కానీ సరీసృపంలా పళ్లు, ఎముకల తోక కూడా ఉండేవి.","sw.f.whale":"తొలి తిమింగలాలకు ఇంకా చిన్న వెనుక కాళ్ల ఎముకలు ఉండేవి: అవి నేల మీది జంతువుల నుంచి వచ్చాయి.","sw.f.wing":"కీటకాల రెక్కలు, పక్షుల రెక్కలు ఒకే పని చేస్తాయి, కానీ వాటి నిర్మాణం వేరు.","sw.f.embryo":"చేప, కోడిపిల్ల, పంది, మానవుడి తొలి పిండాలు ఒకేలా కనిపిస్తాయి: ఇది ఒకే పూర్వీకుడు ఉన్నాడనడానికి సూచన.","sw.note":"(నిజానికి బురద ఎప్పుడూ ఒకే వేగంతో పేరుకోదు, కాబట్టి శాస్త్రవేత్తలు వయస్సును ఇతర పద్ధతుల్లో కూడా సరిచూస్తారు.)","sw.try":"ప్రయత్నించండి: లోతు స్లైడర్‌ను లాగి, శిలాజం పాత పొరల్లోకి దిగడం, వయస్సు గుర్తు మారడం చూడండి.",
  "name":"శిలాజాలు, పరిణామానికి ఆధారాలు",
  "fsub":"t = వయస్సు, d = శిలాజం లోతు, r = అవక్షేపం పేరుకునే రేటు (ఏటా మి.మీ); కింది పొరలు పాతవి",
  "idea":"రాళ్లలో భద్రంగా ఉన్న జీవుల అవశేషాలు లేదా గుర్తులే శిలాజాలు. అవక్షేపం పొరలుగా పేరుకుంటుంది, కాబట్టి లోతైన పొరలు పాతవి (అధ్యారోపణ నియమం). వేర్వేరు వయస్సు గల పొరల్లోని శిలాజాలు కాలక్రమంలో జీవుల్లో మార్పును చూపుతాయి: ఇదే పరిణామానికి ఆధారం.",
  "p.d":"శిలాజం లోతు d","p.r":"అవక్షేపం రేటు r",
  "ex.dino":"🦖 ఎడారి తవ్వకంలో డైనోసార్ ఎముకలు","ex.horse":"🐎 మ్యూజియంలో గుర్రం పరిణామం","ex.layer":"🐚 రోడ్డు కోతలో గవ్వ శిలాజం","ex.archae":"🪶 సున్నపురాయి క్వారీలో ఆర్కియోప్టెరిక్స్",
  "u.my":"మిలియన్ సంవత్సరాలు","u.ky":"వేల సంవత్సరాలు","u.y":"సంవత్సరాలు","u.age":"వయస్సు {a} మిలియన్ సంవత్సరాలు",
  "v.ty":"వయస్సు t","v.age":"వయస్సు (సుమారు)","v.era":"మహాయుగం / యుగం","v.k":"1000 ఏళ్లలో పేరుకున్న రాయి",
  "e.ceno":"సీనోజోయిక్ (క్షీరదాలు)","e.cret":"క్రెటేషియస్","e.jur":"జురాసిక్","e.tri":"ట్రయాసిక్","e.pal":"పేలియోజోయిక్","e.pre":"ప్రీకేంబ్రియన్",
  "c.ex.dino":"ఎడారి తవ్వకం","c.ex.horse":"మ్యూజియం ప్రదర్శన","c.ex.layer":"రోడ్డు కోత","c.ex.archae":"సున్నపురాయి క్వారీ",
  "c.fossil.dino":"డైనోసార్ ఎముక","c.fossil.horse":"గుర్రపు కాలు, 4 వేళ్లు","c.fossil.layer":"గవ్వ","c.fossil.archae":"ఆర్కియోప్టెరిక్స్",
  "c.scan":"ఇక్కడ: {a}","c.res":"t ≈ {a}","c.tl":"ఎంత కాలం క్రితం (మిలియన్ సం.)","c.now":"నేడు","c.young":"కొత్తవి","c.old":"పాతవి",
  "t1":"శిలాజం {d} m లోతులో ఉంది. అవక్షేపం ఏటా {r} మి.మీ పేరుకుంటే, {d} m ÷ {r} మి.మీ/సం = {y} సంవత్సరాలు, అంటే సుమారు {a} పట్టింది.",
  "t2":"కింది పొరలు ముందు ఏర్పడ్డాయి, కాబట్టి అవి పాతవి (అధ్యారోపణ నియమం). ఈ శిలాజం సుమారు {a} నాటిది: {e}.",
  "t3.dino":"ఖనిజాలు నెమ్మదిగా ఎముక స్థానాన్ని ఆక్రమించడంతో డైనోసార్ ఎముకలు రాయిగా మారతాయి. పక్షులు కాని డైనోసార్లు సుమారు 6.6 కోట్ల సంవత్సరాల క్రితం అంతరించాయి, కాబట్టి వాటి శిలాజాలు ఆ పొర కింద ఉంటాయి.",
  "t3.horse":"వేర్వేరు వయస్సు పొరల్లోని గుర్రపు శిలాజాలు మార్పును చూపుతాయి: సుమారు 5.5 కోట్ల ఏళ్ల క్రితం నక్క పరిమాణం గుర్రానికి ముందు కాళ్లకు 4 వేళ్లు ఉండేవి; తర్వాతి గుర్రాలు పెద్దవి, 3 వేళ్లవి; నేటి గుర్రం ఒకే డెక్కపై నడుస్తుంది.",
  "t3.layer":"రోడ్డు కోతలు, నది ఒడ్డు కొండలు పుస్తకం పేజీల్లా రాతి పొరలను చూపుతాయి. కొండపై ఎత్తులో గవ్వ శిలాజం ఉంటే ఆ రాయి సముద్రం కింద ఏర్పడి తర్వాత పైకి లేచిందని అర్థం.",
  "t3.archae":"సుమారు 15 కోట్ల ఏళ్ల నాటి ఆర్కియోప్టెరిక్స్‌కు పక్షిలా ఈకలు, రెక్కలు ఉన్నాయి, కానీ సరీసృపంలా పళ్లు, గోళ్లు, ఎముకల పొడవైన తోక కూడా ఉన్నాయి: సరీసృపాలు, పక్షుల మధ్య లంకె.",
  "t4":"అడగండి: లక్షల ఏళ్ల పాటు అవక్షేపం నిజంగా ఒకే రేటుతో పేరుకుందా? శాస్త్రవేత్తలు పొరల వయస్సును రేడియోధార్మిక కాలనిర్ణయం, సూచిక శిలాజాలతో సరిచూస్తారు.",
  "q1":"బోర్డుపై: ఒక శిలాజం ({f}) {d} m లోతులో ఉంది, అవక్షేపం ఏటా {r} మి.మీ పేరుకుంది. దాని వయస్సు సుమారు ఎంత?",
  "a1":"సుమారు {a} ({e})",
  "q2":"సరస్సు అడుగున బురద ఏటా {r} మి.మీ పేరుకుంటుంది. {d} m రాయి ఏర్పడటానికి ఎంత కాలం పడుతుంది?",
  "a2":"{y} సంవత్సరాలు",
  "q3":"ఒక కొండ అంచులో శిలాజం A {a} m లోతులో, శిలాజం B {b} m లోతులో ఉన్నాయి. అవక్షేపం ఏటా {r} మి.మీ పేరుకుంది. ఏ శిలాజం పాతది, ఎన్ని సంవత్సరాలు?",
  "s3a":"కింద ఉన్నది పాతది: {b} m వద్ద ఉన్న శిలాజం B పాతది.",
  "a3":"శిలాజం B, {y} సంవత్సరాలు ఎక్కువ",
  "q4":"ఒక శిలాజం వయస్సు {m} మిలియన్ సంవత్సరాలు, అవక్షేపం ఏటా {r} మి.మీ పేరుకుంది. అది సుమారు ఎంత లోతులో ఉండాలి?",
  "a4":"సుమారు {d} m లోతులో",
  "ex.whale":"🐋 వెనుక కాళ్ల ఎముకలున్న తిమింగలం","ex.wing":"🦋 కీటక రెక్క శిలాజం",
  "c.ex.whale":"తిమింగల శిలాజాల ఎడారి లోయ","c.ex.wing":"బొగ్గు గని",
  "c.fossil.whale":"ఆదిమ తిమింగలం","c.fossil.wing":"తూనీగ రెక్క",
  "t3.whale":"సుమారు 4 కోట్ల ఏళ్ల నాటి శిలాజ తిమింగలాలకు ఇంకా చిన్న వెనుక కాళ్ల ఎముకలు ఉండేవి: తిమింగలాలు నేలపై నివసించే క్షీరదాల వారసులు. తిమింగలం ఫ్లిప్పర్, గబ్బిలం రెక్క, చిరుత కాలు, మీ చేయి అన్నింటిలో అవే ఎముకలు (సమజాత అవయవాలు): అపసారి పరిణామం.","t3.wing":"సుమారు 30 కోట్ల ఏళ్ల క్రితం బొగ్గు ఏర్పడిన చిత్తడి నేలల్లో భారీ తూనీగలు ఉండేవి. కీటకాల రెక్కలు, పక్షుల రెక్కలు ఒకే పని చేస్తాయి కానీ నిర్మాణం వేరు (సమవృత్తి అవయవాలు): అభిసారి పరిణామం. ఇతర ఉదాహరణలు: ఆక్టోపస్, క్షీరదాల కళ్లు; పెంగ్విన్, డాల్ఫిన్ ఫ్లిప్పర్లు.",
  "ex.embryo":"🐣 పిండాల పోలిక: చేప, కోడిపిల్ల, పంది, మానవుడు","t3.embryo":"పిండోత్పత్తి శాస్త్రం ఒక ఆధారం: చేప, కోడి, పంది, మానవుల తొలి పిండాలు చాలా ఒకేలా ఉంటాయి: అన్నింటిలో గ్రసని (మొప్ప) చీలికలు, తోక, పృష్ఠవంశం ఉంటాయి. తర్వాత అవి వేరవుతాయి (చేపల్లో మాత్రమే మొప్పలు ఉంటాయి). ఇలాంటి ఉమ్మడి తొలి దశలు ఒకే పూర్వీకుడి నుండి వచ్చాయని బాగా వివరిస్తాయి, రాతిలోని శిలాజ చేప ఆ సమూహం చాలా కాలం క్రితం జీవించిందని చూపుతుంది.","c.ex.embryo":"సంగ్రహాలయం: శిలాజ చేప","c.fossil.embryo":"ఆదిమ చేప","c.embt":"పిండాలు: మొదట ఒకేలా, తర్వాత వేరుగా","an.fish":"చేప","an.chick":"కోడిపిల్ల","an.pig":"పంది","c.early":"తొలి దశ","c.late":"తర్వాతి దశ","c.emb1":"మొదట: నాలుగింటిలోనూ మొప్ప చీలికలు, తోక","c.emb2":"తర్వాత: ప్రతిది తన జాతిలా","q7":"ఒక తరగతి కోడిపిల్ల, మానవ తొలి పిండాల {n} లక్షణాలను పోల్చి {a} ఒకేలా ఉన్నాయని కనుగొంటుంది. తర్వాతి దశలో {b} మాత్రమే ఒకేలా ఉన్నాయి. రెండింటినీ శాతంలో రాయండి. తొలి పోలిక ఏమి సూచిస్తుంది?","a7":"మొదట {p} %, తర్వాత {q} %: ఉమ్మడి తొలి దశలు ఉమ్మడి పూర్వీకుడిని సూచిస్తాయి",
  "t5":"పిండోత్పత్తి శాస్త్రం: అన్ని సకశేరుక పిండాలలో పెద్దవాటిలో లేని మొప్ప చీలికలు ఉంటాయని ఎర్నెస్ట్ హెకెల్ గమనించారు. పిండాలు ఇతర జంతువుల ప్రౌఢ దశల గుండా ఎప్పుడూ వెళ్లవని కార్ల్ ఎర్నెస్ట్ వాన్ బేయర్ చూపారు, కాబట్టి ఈ ఆధారం బలహీనమైనది.","t6":"అణు ఆధారాలు: వేర్వేరు జీవులలో ఒకే పని చేసే సారూప్య ప్రోటీన్లు, జన్యువులు (డీఎన్ఏ) ఉమ్మడి పూర్వీకుడిని సూచిస్తాయి; క్రమాలు ఎంత ఎక్కువ సరిపోతే, జీవులు అంత దగ్గరి బంధువులు.",
  "c.era":"ఈ శిలాజం: {e}","c.hom":"సమజాత: అవే ఎముకలు, వేర్వేరు పనులు",
  "c.ana":"సమవృత్తి: ఒకే పని, వేరు నిర్మాణం","an.hum":"మనిషి",
  "an.chee":"చిరుత","an.whale":"తిమింగలం",
  "an.bat":"గబ్బిలం","an.bird":"పక్షి",
  "an.ins":"కీటకం","b.h":"పై చేయి ఎముక (హ్యూమరస్)",
  "b.r":"ముంజేయి ఎముకలు (రేడియస్, అల్నా)","b.c":"మణికట్టు ఎముకలు (కార్పల్స్)",
  "b.p":"వేళ్ల ఎముకలు (ఫాలాంజెస్)","c.bone":"ఎముకలు + ఈకలు",
  "c.memb":"పలుచని పొర + ఈనెలు","c.same":"రెండూ ఎగరడానికి రెక్కలే",
  "c.diff":"కానీ వాటి నిర్మాణం, మూలం వేరు","q5":"సమజాతమా లేక సమవృత్తా? {a}",
  "s5a":"సమజాత అవయవాల ప్రాథమిక నిర్మాణం, మూలం ఒకటే, పనులు వేరైనా. సమవృత్తి అవయవాలు ఒకే పని చేస్తాయి కానీ నిర్మాణం వేరు.","s5.hom":"ఉమ్మడి పూర్వీకుడి నుంచి అదే ప్రాథమిక నమూనా → అపసారి పరిణామం.",
  "s5.ana":"ఒకే పని, వేరు నిర్మాణం → అభిసారి పరిణామం.","a5.hom":"సమజాత",
  "a5.ana":"సమవృత్తి","pr.0":"తిమింగలం, గబ్బిలం ముందు కాళ్లు",
  "pr.1":"చేప, మనిషి మెదళ్లు","pr.2":"బోగన్‌విల్లియా ముల్లు, కుకుర్బిటా నులితీగ",
  "pr.3":"కప్ప, ఆవు గుండెలు","pr.4":"సీతాకోకచిలుక, పక్షి రెక్కలు",
  "pr.5":"ఆక్టోపస్, క్షీరదం కళ్లు","pr.6":"పెంగ్విన్, డాల్ఫిన్ ఫ్లిప్పర్లు",
  "pr.7":"చిలగడదుంప (వేరు), బంగాళదుంప (కాండం)","q6":"అణు ఆధారం: రెండు జాతుల {n} డీఎన్ఏ క్షారాల భాగం {k} చోట్ల వేరుగా ఉంది. ఎంత శాతం క్షారాలు సరిపోతాయి?",
  "s6c":"ఎక్కువ క్షారాలు సరిపోతే, రెండు జాతుల ఉమ్మడి పూర్వీకుడు అంత ఇటీవలివాడు."
 },
 ta:{
  "sw.s.dino":"பாலைவன அகழ்வில் விஞ்ஞானிகள் ஒரு டைனோசர் எலும்பைக் கண்டுபிடிக்கிறார்கள்.","sw.s.horse":"ஓர் அருங்காட்சியகத்தில் 4 விரல்கள் கொண்ட குதிரைக் காலின் புதைபடிவம் உள்ளது. அது ஒரு செங்குத்துப் பாறையிலிருந்து தோண்டி எடுக்கப்பட்டது.","sw.s.layer":"சாலை வெட்டில் பாறை அடுக்குகள் தெரிகின்றன, அவற்றில் ஒரு சிப்பி புதைபடிவம் உள்ளது.","sw.s.archae":"சுண்ணாம்புக்கல் குவாரியில் தொழிலாளர்கள் ஆர்க்கியாப்டெரிக்ஸைக் கண்டுபிடிக்கிறார்கள்; அது இறகுகள் கொண்ட ஒரு விலங்கு.","sw.s.whale":"ஒரு பாலைவனப் பள்ளத்தாக்கில் விஞ்ஞானிகள் ஒரு தொடக்ககால திமிங்கலத்தைத் தோண்டி எடுக்கிறார்கள்.","sw.s.wing":"ஒரு நிலக்கரிச் சுரங்கத்தில் தொழிலாளர்கள் ஒரு பெரிய தட்டாம்பூச்சியின் இறக்கையைக் கண்டுபிடிக்கிறார்கள்.","sw.s.embryo":"ஓர் அருங்காட்சியகம் கருக்களை (பிறப்பதற்கு அல்லது முட்டையிலிருந்து வெளிவருவதற்கு முன் உள்ள குட்டிகள்) ஒரு புதைபடிவ மீனுடன் ஒப்பிடுகிறது.","sw.deep":"புதைபடிவம் பாறையில் <b>{d} m</b> (மீட்டர்) ஆழத்தில் இருந்தது.","sw.idea":"பாறையில் பாதுகாக்கப்பட்ட உயிரினங்களின் எச்சங்கள் அல்லது தடங்களே <b>புதைபடிவங்கள்</b>. சேறு ஒன்றின் மேல் ஒன்றாக அடுக்குகளாகப் படிகிறது, எனவே <b>ஆழமான அடுக்குகள் பழையவை</b>.","sw.calc":"ஆண்டுக்கு {r} mm (மில்லிமீட்டர்) சேறு படிகிறது. {d} m = {mm} mm, {mm} ÷ {r} = {y} ஆண்டுகள்: அதாவது புதைபடிவத்தின் வயது ஏறக்குறைய <b>{age}</b>.","sw.era":"இது {era} காலகட்டத்தைச் சேர்ந்தது.","sw.f.dino":"டைனோசர்கள் (பறவைகளைத் தவிர) ஏறக்குறைய 66 மில்லியன் ஆண்டுகளுக்கு முன் அழிந்துவிட்டன.","sw.f.horse":"பழைய குதிரைப் புதைபடிவங்களுக்கு 4 விரல்கள் இருந்தன; இன்றைய குதிரை ஒரே குளம்பில் நடக்கிறது.","sw.f.layer":"மலையின் உயரத்தில் உள்ள சிப்பி, இந்தப் பாறை கடலுக்கு அடியில் உருவானது என்பதைக் காட்டுகிறது.","sw.f.archae":"ஆர்க்கியாப்டெரிக்ஸுக்குப் பறவை போல இறகுகள் இருந்தன, ஆனால் ஊர்வன போலப் பற்களும் எலும்புள்ள வாலும் இருந்தன.","sw.f.whale":"தொடக்ககால திமிங்கலங்களுக்கு இன்னும் சிறிய பின்னங்கால் எலும்புகள் இருந்தன: அவை நிலத்தில் வாழ்ந்த விலங்குகளிடமிருந்து வந்தவை.","sw.f.wing":"பூச்சிகளின் இறக்கைகளும் பறவைகளின் இறக்கைகளும் ஒரே வேலையைச் செய்கின்றன, ஆனால் வெவ்வேறு விதமாக அமைந்துள்ளன.","sw.f.embryo":"மீன், கோழிக்குஞ்சு, பன்றி, மனிதர் ஆகியவற்றின் தொடக்ககாலக் கருக்கள் ஒரே மாதிரி தெரிகின்றன: இது ஒரு பொது மூதாதையின் அடையாளம்.","sw.note":"(உண்மையில் சேறு எப்போதும் ஒரே வேகத்தில் படிவதில்லை, எனவே விஞ்ஞானிகள் வயதை வேறு வழிகளிலும் சரிபார்க்கிறார்கள்.)","sw.try":"முயன்று பாருங்கள்: ஆழ நகர்த்தியை இழுத்து, புதைபடிவம் பழைய அடுக்குகளுக்குள் இறங்குவதையும் வயதுக் குறிப்பு மாறுவதையும் பாருங்கள்.",
  "name":"புதைபடிவங்களும் பரிணாமத்தின் சான்றுகளும்",
  "fsub":"t = வயது, d = புதைபடிவத்தின் ஆழம், r = படிவு சேரும் வீதம் (ஆண்டுக்கு மி.மீ); கீழ் அடுக்குகள் பழையவை",
  "idea":"பாறைகளில் பாதுகாக்கப்பட்ட உயிரினங்களின் எச்சங்கள் அல்லது தடங்களே புதைபடிவங்கள். படிவுகள் அடுக்குகளாகச் சேர்வதால் ஆழமான அடுக்குகள் பழையவை (மேலடுக்கு விதி). வெவ்வேறு வயதுள்ள அடுக்குகளின் புதைபடிவங்கள் காலப்போக்கில் உயிரினங்கள் மாறுவதைக் காட்டுகின்றன: இதுவே பரிணாமத்தின் சான்று.",
  "p.d":"புதைபடிவ ஆழம் d","p.r":"படிவு வீதம் r",
  "ex.dino":"🦖 பாலைவன அகழ்வில் டைனோசர் எலும்புகள்","ex.horse":"🐎 அருங்காட்சியகத்தில் குதிரையின் பரிணாமம்","ex.layer":"🐚 சாலை வெட்டில் சிப்பி புதைபடிவம்","ex.archae":"🪶 சுண்ணாம்புக்கல் குவாரியில் ஆர்க்கியாப்டெரிக்ஸ்",
  "u.my":"மில்லியன் ஆண்டுகள்","u.ky":"ஆயிரம் ஆண்டுகள்","u.y":"ஆண்டுகள்","u.age":"வயது {a} மில்லியன் ஆண்டுகள்",
  "v.ty":"வயது t","v.age":"வயது (தோராயமாக)","v.era":"பெருங்காலம் / காலம்","v.k":"1000 ஆண்டுகளில் சேரும் பாறை",
  "e.ceno":"சீனோசோயிக் (பாலூட்டிகள்)","e.cret":"கிரெட்டேசியஸ்","e.jur":"ஜுராசிக்","e.tri":"டிரயாசிக்","e.pal":"பேலியோசோயிக்","e.pre":"பிரிகேம்பிரியன்",
  "c.ex.dino":"பாலைவன அகழ்வு","c.ex.horse":"அருங்காட்சியகக் காட்சி","c.ex.layer":"சாலை வெட்டு","c.ex.archae":"சுண்ணாம்புக்கல் குவாரி",
  "c.fossil.dino":"டைனோசர் எலும்பு","c.fossil.horse":"குதிரைக் கால், 4 விரல்கள்","c.fossil.layer":"சிப்பி","c.fossil.archae":"ஆர்க்கியாப்டெரிக்ஸ்",
  "c.scan":"இங்கே: {a}","c.res":"t ≈ {a}","c.tl":"எவ்வளவு காலம் முன் (மில்லியன் ஆண்டுகள்)","c.now":"இன்று","c.young":"புதியவை","c.old":"பழையவை",
  "t1":"புதைபடிவம் {d} m கீழே உள்ளது. படிவு ஆண்டுக்கு {r} மி.மீ சேர்ந்தால், {d} m ÷ {r} மி.மீ/ஆண்டு = {y} ஆண்டுகள், அதாவது ஏறக்குறைய {a} ஆனது.",
  "t2":"கீழ் அடுக்குகள் முதலில் உருவானதால் அவை பழையவை (மேலடுக்கு விதி). இந்தப் புதைபடிவம் ஏறக்குறைய {a} பழமையானது: {e}.",
  "t3.dino":"கனிமங்கள் மெதுவாக எலும்பின் இடத்தைப் பிடிப்பதால் டைனோசர் எலும்புகள் கல்லாகின்றன. பறவைகள் அல்லாத டைனோசர்கள் ஏறக்குறைய 6.6 கோடி ஆண்டுகளுக்கு முன் அழிந்தன, எனவே அவற்றின் புதைபடிவங்கள் அந்த அடுக்குக்குக் கீழே உள்ளன.",
  "t3.horse":"வெவ்வேறு வயது அடுக்குகளின் குதிரைப் புதைபடிவங்கள் மாற்றத்தைக் காட்டுகின்றன: ஏறக்குறைய 5.5 கோடி ஆண்டுகளுக்கு முன் நரி அளவுக் குதிரையின் முன்கால்களில் 4 விரல்கள் இருந்தன; பிந்தைய குதிரைகள் பெரியவை, 3 விரல்கள்; இன்றைய குதிரை ஒரே குளம்பில் நடக்கிறது.",
  "t3.layer":"சாலை வெட்டுகளும் ஆற்றங்கரைச் செங்குத்துப் பாறைகளும் புத்தகப் பக்கங்கள் போலப் பாறை அடுக்குகளைக் காட்டுகின்றன. மலையின் உச்சியில் சிப்பி புதைபடிவம் இருந்தால் அந்தப் பாறை கடலுக்கடியில் உருவாகிப் பின்னர் மேலே உயர்ந்தது என்று பொருள்.",
  "t3.archae":"ஏறக்குறைய 15 கோடி ஆண்டுப் பழமையான ஆர்க்கியாப்டெரிக்ஸுக்குப் பறவை போல இறகுகளும் சிறகுகளும் இருந்தன, ஆனால் ஊர்வன போலப் பற்கள், நகங்கள், எலும்புள்ள நீண்ட வாலும் இருந்தன: ஊர்வனவுக்கும் பறவைகளுக்கும் இடையிலான இணைப்பு.",
  "t4":"கேளுங்கள்: பல லட்சம் ஆண்டுகள் படிவு உண்மையில் ஒரே வீதத்தில் சேர்ந்ததா? விஞ்ஞானிகள் அடுக்குகளின் வயதைக் கதிரியக்கக் காலக்கணிப்பு, சுட்டுப் புதைபடிவங்கள் மூலம் சரிபார்க்கிறார்கள்.",
  "q1":"பலகையில்: ஒரு புதைபடிவம் ({f}) {d} m கீழே உள்ளது, படிவு ஆண்டுக்கு {r} மி.மீ சேர்ந்தது. அதன் வயது ஏறக்குறைய என்ன?",
  "a1":"ஏறக்குறைய {a} ({e})",
  "q2":"ஏரியின் அடியில் சேறு ஆண்டுக்கு {r} மி.மீ சேர்கிறது. {d} m பாறை உருவாக எவ்வளவு காலம் ஆகும்?",
  "a2":"{y} ஆண்டுகள்",
  "q3":"ஒரு செங்குத்துப் பாறையில் புதைபடிவம் A {a} m கீழேயும் புதைபடிவம் B {b} m கீழேயும் உள்ளன. படிவு ஆண்டுக்கு {r} மி.மீ சேர்ந்தது. எது பழையது, எத்தனை ஆண்டுகள்?",
  "s3a":"கீழே உள்ளது பழையது: {b} m இல் உள்ள புதைபடிவம் B பழையது.",
  "a3":"புதைபடிவம் B, {y} ஆண்டுகள் பழையது",
  "q4":"ஒரு புதைபடிவம் {m} மில்லியன் ஆண்டுகள் பழையது, படிவு ஆண்டுக்கு {r} மி.மீ சேர்ந்தது. அது ஏறக்குறைய எவ்வளவு ஆழத்தில் இருக்க வேண்டும்?",
  "a4":"ஏறக்குறைய {d} m ஆழத்தில்",
  "ex.whale":"🐋 பின்னங்கால் எலும்புகள் கொண்ட திமிங்கலம்","ex.wing":"🦋 பூச்சி இறக்கைப் புதைபடிவம்",
  "c.ex.whale":"திமிங்கலப் புதைபடிவப் பாலைவனப் பள்ளத்தாக்கு","c.ex.wing":"நிலக்கரிச் சுரங்கம்",
  "c.fossil.whale":"தொன்மைத் திமிங்கலம்","c.fossil.wing":"தட்டாம்பூச்சி இறக்கை",
  "t3.whale":"சுமார் 4 கோடி ஆண்டு பழைய புதைபடிவத் திமிங்கலங்களுக்கு இன்னும் சிறிய பின்னங்கால் எலும்புகள் இருந்தன: திமிங்கலங்கள் நிலவாழ் பாலூட்டிகளின் வழித்தோன்றல்கள். திமிங்கலத்தின் துடுப்பு, வௌவாலின் இறக்கை, சிவிங்கிப்புலியின் கால், உங்கள் கை ஆகியவற்றில் அதே எலும்புகள் (அமைப்பொத்த உறுப்புகள்): விரி பரிணாமம்.","t3.wing":"சுமார் 30 கோடி ஆண்டுகளுக்கு முன் நிலக்கரி உருவான சதுப்பு நிலங்களில் பெரிய தட்டாம்பூச்சிகள் வாழ்ந்தன. பூச்சி இறக்கைகளும் பறவை இறக்கைகளும் ஒரே வேலை செய்கின்றன, ஆனால் அமைப்பு வேறு (செயலொத்த உறுப்புகள்): குவிப் பரிணாமம். பிற எடுத்துக்காட்டுகள்: ஆக்டோபஸ், பாலூட்டியின் கண்கள்; பென்குயின், டால்பின் துடுப்புகள்.",
  "ex.embryo":"🐣 கருக்களின் ஒப்பீடு: மீன், கோழிக்குஞ்சு, பன்றி, மனிதர்","t3.embryo":"கருவியல் ஒரு சான்று: மீன், கோழி, பன்றி, மனிதரின் தொடக்கக் கருக்கள் மிகவும் ஒத்தவை: எல்லாவற்றிலும் தொண்டை (செவுள்) பிளவுகள், வால், முதுகுநாண் உள்ளன. பின்னர் அவை வேறுபடுகின்றன (மீனில் மட்டுமே செவுள்கள் நிலைக்கின்றன). இத்தகைய பொதுவான தொடக்க நிலைகள் ஒரு பொது மூதாதையரிடமிருந்து தோன்றியதால் என்பதே சிறந்த விளக்கம்; பாறையில் உள்ள புதைபடிவ மீன் அந்தக் குழு வெகு காலம் முன்பு வாழ்ந்ததைக் காட்டுகிறது.","c.ex.embryo":"அருங்காட்சியகம்: புதைபடிவ மீன்","c.fossil.embryo":"தொன்மை மீன்","c.embt":"கருக்கள்: தொடக்கத்தில் ஒத்தவை, பின்னர் வேறுபட்டவை","an.fish":"மீன்","an.chick":"கோழிக்குஞ்சு","an.pig":"பன்றி","c.early":"தொடக்க நிலை","c.late":"பிந்தைய நிலை","c.emb1":"தொடக்கத்தில்: நான்கிலும் செவுள் பிளவு, வால்","c.emb2":"பின்னர்: ஒவ்வொன்றும் தன் இனம் போல","q7":"ஒரு வகுப்பு கோழிக்குஞ்சு, மனிதத் தொடக்கக் கருக்களின் {n} பண்புகளை ஒப்பிட்டு {a} ஒன்றாக இருப்பதைக் காண்கிறது. பிந்தைய நிலையில் {b} மட்டுமே ஒன்றாக உள்ளன. இரண்டையும் சதவீதமாக எழுதுக. தொடக்க ஒற்றுமை எதைக் குறிக்கிறது?","a7":"தொடக்கத்தில் {p} %, பின்னர் {q} %: பொதுவான தொடக்க நிலைகள் பொது மூதாதையரைக் குறிக்கின்றன",
  "t5":"கருவியல்: எல்லா முதுகெலும்பி கருக்களிலும் முதிர் உயிரிகளில் இல்லாத செவுள் பிளவுகள் உள்ளன என்று எர்ன்ஸ்ட் ஹெக்கல் கவனித்தார். கருக்கள் பிற விலங்குகளின் முதிர் நிலைகளை ஒருபோதும் கடப்பதில்லை என்று கார்ல் எர்ன்ஸ்ட் வான் பேயர் காட்டினார், எனவே இச்சான்று பலவீனமானது.","t6":"மூலக்கூறு சான்று: வெவ்வேறு உயிரினங்களில் ஒரே வேலை செய்யும் ஒத்த புரதங்களும் மரபணுக்களும் (டிஎன்ஏ) பொது மூதாதையைக் காட்டுகின்றன; வரிசைகள் எவ்வளவு ஒத்திருக்கிறதோ, உயிரினங்கள் அவ்வளவு நெருங்கிய உறவு.",
  "c.era":"இந்தப் புதைபடிவம்: {e}","c.hom":"அமைப்பொத்த: அதே எலும்புகள், வேறு வேலைகள்",
  "c.ana":"செயலொத்த: ஒரே வேலை, வேறு அமைப்பு","an.hum":"மனிதன்",
  "an.chee":"சிவிங்கிப்புலி","an.whale":"திமிங்கலம்",
  "an.bat":"வௌவால்","an.bird":"பறவை",
  "an.ins":"பூச்சி","b.h":"மேற்கை எலும்பு (ஹியூமரஸ்)",
  "b.r":"முன்கை எலும்புகள் (ரேடியஸ், அல்னா)","b.c":"மணிக்கட்டு எலும்புகள் (கார்பல்கள்)",
  "b.p":"விரல் எலும்புகள் (ஃபாலஞ்சுகள்)","c.bone":"எலும்புகள் + இறகுகள்",
  "c.memb":"மெல்லிய சவ்வு + நரம்புகள்","c.same":"இரண்டும் பறப்பதற்கான இறக்கைகள்",
  "c.diff":"ஆனால் அமைப்பும் தோற்றமும் வேறு","q5":"அமைப்பொத்ததா செயலொத்ததா? {a}",
  "s5a":"அமைப்பொத்த உறுப்புகளின் அடிப்படை அமைப்பும் தோற்றமும் ஒன்றே, வேலை வேறாக இருந்தாலும். செயலொத்த உறுப்புகள் ஒரே வேலை செய்கின்றன, அமைப்பு வேறு.","s5.hom":"பொது மூதாதையிடமிருந்து அதே அடிப்படைத் திட்டம் → விரி பரிணாமம்.",
  "s5.ana":"ஒரே வேலை, வேறு அமைப்பு → குவிப் பரிணாமம்.","a5.hom":"அமைப்பொத்த",
  "a5.ana":"செயலொத்த","pr.0":"திமிங்கலம், வௌவால் முன்னங்கால்கள்",
  "pr.1":"மீன், மனிதன் மூளைகள்","pr.2":"போகன்வில்லா முள், குக்கர்பிட்டா பற்றுக்கம்பி",
  "pr.3":"தவளை, பசு இதயங்கள்","pr.4":"வண்ணத்துப்பூச்சி, பறவை இறக்கைகள்",
  "pr.5":"ஆக்டோபஸ், பாலூட்டி கண்கள்","pr.6":"பென்குயின், டால்பின் துடுப்புகள்",
  "pr.7":"சர்க்கரைவள்ளிக் கிழங்கு (வேர்), உருளைக்கிழங்கு (தண்டு)","q6":"மூலக்கூறு சான்று: இரு சிற்றினங்களின் {n} டிஎன்ஏ காரங்கள் கொண்ட பகுதி {k} இடங்களில் வேறுபடுகிறது. எத்தனை சதவீதக் காரங்கள் ஒத்துப்போகின்றன?",
  "s6c":"எவ்வளவு அதிகக் காரங்கள் ஒத்துப்போகின்றனவோ, இரு சிற்றினங்களின் பொது மூதாதை அவ்வளவு அண்மைக்காலத்தவர்."
 },
 kn:{
  "sw.s.dino":"ಮರುಭೂಮಿಯ ಉತ್ಖನನದಲ್ಲಿ ವಿಜ್ಞಾನಿಗಳಿಗೆ ಡೈನೋಸಾರ್‌ನ ಒಂದು ಮೂಳೆ ಸಿಗುತ್ತದೆ.","sw.s.horse":"ಒಂದು ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ 4 ಬೆರಳುಗಳಿದ್ದ ಕುದುರೆಯ ಕಾಲಿನ ಪಳೆಯುಳಿಕೆ ಇದೆ. ಅದನ್ನು ಒಂದು ಬಂಡೆಯ ಕಡಿದಾದ ಅಂಚಿನಿಂದ ಅಗೆದು ತೆಗೆಯಲಾಯಿತು.","sw.s.layer":"ರಸ್ತೆ ಕಡಿತದಲ್ಲಿ ಬಂಡೆಯ ಪದರಗಳು ಕಾಣುತ್ತವೆ, ಅವುಗಳಲ್ಲಿ ಒಂದು ಚಿಪ್ಪಿನ ಪಳೆಯುಳಿಕೆ ಇದೆ.","sw.s.archae":"ಸುಣ್ಣದಕಲ್ಲಿನ ಕ್ವಾರಿಯಲ್ಲಿ ಕೆಲಸಗಾರರಿಗೆ ಆರ್ಕಿಯಾಪ್ಟೆರಿಕ್ಸ್ ಸಿಗುತ್ತದೆ; ಅದು ಗರಿಗಳಿದ್ದ ಒಂದು ಪ್ರಾಣಿ.","sw.s.whale":"ಮರುಭೂಮಿಯ ಒಂದು ಕಣಿವೆಯಲ್ಲಿ ವಿಜ್ಞಾನಿಗಳು ಒಂದು ಆರಂಭಿಕ ತಿಮಿಂಗಿಲವನ್ನು ಅಗೆದು ತೆಗೆಯುತ್ತಾರೆ.","sw.s.wing":"ಕಲ್ಲಿದ್ದಲು ಗಣಿಯಲ್ಲಿ ಗಣಿಗಾರರಿಗೆ ಒಂದು ದೈತ್ಯ ಏರೋಪ್ಲೇನ್ ಚಿಟ್ಟೆಯ ರೆಕ್ಕೆ ಸಿಗುತ್ತದೆ.","sw.s.embryo":"ಒಂದು ವಸ್ತುಸಂಗ್ರಹಾಲಯವು ಭ್ರೂಣಗಳನ್ನು (ಹುಟ್ಟುವ ಅಥವಾ ಮೊಟ್ಟೆಯಿಂದ ಹೊರಬರುವ ಮುಂಚಿನ ಮರಿಗಳು) ಒಂದು ಪಳೆಯುಳಿಕೆ ಮೀನಿನೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ.","sw.deep":"ಪಳೆಯುಳಿಕೆ ಬಂಡೆಯಲ್ಲಿ <b>{d} m</b> (ಮೀಟರ್) ಆಳದಲ್ಲಿ ಇತ್ತು.","sw.idea":"ಬಂಡೆಯಲ್ಲಿ ಉಳಿದ ಜೀವಿಗಳ ಅವಶೇಷಗಳು ಅಥವಾ ಗುರುತುಗಳೇ <b>ಪಳೆಯುಳಿಕೆಗಳು</b>. ಕೆಸರು ಒಂದರ ಮೇಲೊಂದು ಪದರಗಳಾಗಿ ಶೇಖರವಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ <b>ಆಳದ ಪದರಗಳು ಹಳೆಯವು</b>.","sw.calc":"ವರ್ಷಕ್ಕೆ {r} mm (ಮಿಲಿಮೀಟರ್) ಕೆಸರು ಶೇಖರವಾಗುತ್ತದೆ. {d} m = {mm} mm, {mm} ÷ {r} = {y} ವರ್ಷಗಳು: ಅಂದರೆ ಪಳೆಯುಳಿಕೆಯ ವಯಸ್ಸು ಸುಮಾರು <b>{age}</b>.","sw.era":"ಇದು {era} ಯುಗಕ್ಕೆ ಸೇರಿದೆ.","sw.f.dino":"ಡೈನೋಸಾರ್‌ಗಳು (ಹಕ್ಕಿಗಳನ್ನು ಬಿಟ್ಟು) ಸುಮಾರು 66 ಮಿಲಿಯನ್ ವರ್ಷಗಳ ಹಿಂದೆ ಅಳಿದುಹೋದವು.","sw.f.horse":"ಹಳೆಯ ಕುದುರೆಯ ಪಳೆಯುಳಿಕೆಗಳಿಗೆ 4 ಬೆರಳುಗಳಿದ್ದವು; ಇಂದಿನ ಕುದುರೆ ಒಂದೇ ಗೊರಸಿನ ಮೇಲೆ ನಡೆಯುತ್ತದೆ.","sw.f.layer":"ಬೆಟ್ಟದ ಮೇಲೆ ಎತ್ತರದಲ್ಲಿ ಸಿಕ್ಕ ಚಿಪ್ಪು ಎಂದರೆ ಈ ಬಂಡೆ ಸಮುದ್ರದ ಅಡಿಯಲ್ಲಿ ರೂಪುಗೊಂಡಿತು.","sw.f.archae":"ಆರ್ಕಿಯಾಪ್ಟೆರಿಕ್ಸ್‌ಗೆ ಹಕ್ಕಿಯಂತೆ ಗರಿಗಳಿದ್ದವು, ಆದರೆ ಸರೀಸೃಪದಂತೆ ಹಲ್ಲುಗಳು ಮತ್ತು ಮೂಳೆಯ ಬಾಲವೂ ಇದ್ದವು.","sw.f.whale":"ಆರಂಭಿಕ ತಿಮಿಂಗಿಲಗಳಿಗೆ ಇನ್ನೂ ಸಣ್ಣ ಹಿಂಗಾಲಿನ ಮೂಳೆಗಳಿದ್ದವು: ಅವು ನೆಲದ ಮೇಲಿನ ಪ್ರಾಣಿಗಳಿಂದ ಬಂದವು.","sw.f.wing":"ಕೀಟಗಳ ರೆಕ್ಕೆಗಳು ಮತ್ತು ಹಕ್ಕಿಗಳ ರೆಕ್ಕೆಗಳು ಒಂದೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಆದರೆ ಅವುಗಳ ರಚನೆ ಬೇರೆ.","sw.f.embryo":"ಮೀನು, ಕೋಳಿಮರಿ, ಹಂದಿ ಮತ್ತು ಮಾನವನ ಆರಂಭಿಕ ಭ್ರೂಣಗಳು ಒಂದೇ ರೀತಿ ಕಾಣುತ್ತವೆ: ಇದು ಒಂದೇ ಪೂರ್ವಜನ ಸೂಚನೆ.","sw.note":"(ನಿಜವಾಗಿ ಕೆಸರು ಯಾವಾಗಲೂ ಒಂದೇ ವೇಗದಲ್ಲಿ ಶೇಖರವಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ವಿಜ್ಞಾನಿಗಳು ವಯಸ್ಸನ್ನು ಬೇರೆ ವಿಧಾನಗಳಿಂದಲೂ ಪರೀಕ್ಷಿಸುತ್ತಾರೆ.)","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಆಳದ ಸ್ಲೈಡರ್ ಅನ್ನು ಎಳೆದು, ಪಳೆಯುಳಿಕೆ ಹಳೆಯ ಪದರಗಳೊಳಗೆ ಇಳಿಯುವುದನ್ನು ಮತ್ತು ವಯಸ್ಸಿನ ಗುರುತು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಪಳೆಯುಳಿಕೆಗಳು ಮತ್ತು ವಿಕಾಸದ ಪುರಾವೆಗಳು",
  "fsub":"t = ವಯಸ್ಸು, d = ಪಳೆಯುಳಿಕೆಯ ಆಳ, r = ಕೆಸರು ಶೇಖರಣೆಯ ದರ (ವರ್ಷಕ್ಕೆ ಮಿ.ಮೀ); ಕೆಳಗಿನ ಪದರಗಳು ಹಳೆಯವು",
  "idea":"ಬಂಡೆಗಳಲ್ಲಿ ಸಂರಕ್ಷಿತವಾದ ಜೀವಿಗಳ ಅವಶೇಷಗಳು ಅಥವಾ ಗುರುತುಗಳೇ ಪಳೆಯುಳಿಕೆಗಳು. ಕೆಸರು ಪದರಗಳಾಗಿ ಶೇಖರವಾಗುವುದರಿಂದ ಆಳದ ಪದರಗಳು ಹಳೆಯವು (ಅಧ್ಯಾರೋಪಣ ನಿಯಮ). ಬೇರೆ ಬೇರೆ ವಯಸ್ಸಿನ ಪದರಗಳ ಪಳೆಯುಳಿಕೆಗಳು ಕಾಲಾನಂತರದಲ್ಲಿ ಜೀವಿಗಳು ಬದಲಾಗುವುದನ್ನು ತೋರಿಸುತ್ತವೆ: ಇದೇ ವಿಕಾಸದ ಪುರಾವೆ.",
  "p.d":"ಪಳೆಯುಳಿಕೆಯ ಆಳ d","p.r":"ಕೆಸರಿನ ದರ r",
  "ex.dino":"🦖 ಮರುಭೂಮಿಯ ಉತ್ಖನನದಲ್ಲಿ ಡೈನೋಸಾರ್ ಮೂಳೆಗಳು","ex.horse":"🐎 ವಸ್ತುಸಂಗ್ರಹಾಲಯದಲ್ಲಿ ಕುದುರೆಯ ವಿಕಾಸ","ex.layer":"🐚 ರಸ್ತೆ ಕಡಿತದಲ್ಲಿ ಚಿಪ್ಪಿನ ಪಳೆಯುಳಿಕೆ","ex.archae":"🪶 ಸುಣ್ಣದಕಲ್ಲಿನ ಕ್ವಾರಿಯಲ್ಲಿ ಆರ್ಕಿಯಾಪ್ಟೆರಿಕ್ಸ್",
  "u.my":"ಮಿಲಿಯನ್ ವರ್ಷಗಳು","u.ky":"ಸಾವಿರ ವರ್ಷಗಳು","u.y":"ವರ್ಷಗಳು","u.age":"ವಯಸ್ಸು {a} ಮಿಲಿಯನ್ ವರ್ಷಗಳು",
  "v.ty":"ವಯಸ್ಸು t","v.age":"ವಯಸ್ಸು (ಸುಮಾರು)","v.era":"ಮಹಾಯುಗ / ಯುಗ","v.k":"1000 ವರ್ಷಗಳಲ್ಲಿ ಶೇಖರವಾದ ಬಂಡೆ",
  "e.ceno":"ಸಿನೋಜೋಯಿಕ್ (ಸಸ್ತನಿಗಳು)","e.cret":"ಕ್ರಿಟೇಶಿಯಸ್","e.jur":"ಜುರಾಸಿಕ್","e.tri":"ಟ್ರಯಾಸಿಕ್","e.pal":"ಪೇಲಿಯೋಜೋಯಿಕ್","e.pre":"ಪ್ರೀಕೇಂಬ್ರಿಯನ್",
  "c.ex.dino":"ಮರುಭೂಮಿ ಉತ್ಖನನ","c.ex.horse":"ವಸ್ತುಸಂಗ್ರಹಾಲಯ ಪ್ರದರ್ಶನ","c.ex.layer":"ರಸ್ತೆ ಕಡಿತ","c.ex.archae":"ಸುಣ್ಣದಕಲ್ಲಿನ ಕ್ವಾರಿ",
  "c.fossil.dino":"ಡೈನೋಸಾರ್ ಮೂಳೆ","c.fossil.horse":"ಕುದುರೆಯ ಕಾಲು, 4 ಬೆರಳು","c.fossil.layer":"ಕಡಲ ಚಿಪ್ಪು","c.fossil.archae":"ಆರ್ಕಿಯಾಪ್ಟೆರಿಕ್ಸ್",
  "c.scan":"ಇಲ್ಲಿ: {a}","c.res":"t ≈ {a}","c.tl":"ಎಷ್ಟು ಹಿಂದೆ (ಮಿಲಿಯನ್ ವರ್ಷ)","c.now":"ಇಂದು","c.young":"ಹೊಸವು","c.old":"ಹಳೆಯವು",
  "t1":"ಪಳೆಯುಳಿಕೆ {d} m ಕೆಳಗಿದೆ. ಕೆಸರು ವರ್ಷಕ್ಕೆ {r} ಮಿ.ಮೀ ಶೇಖರವಾದರೆ, {d} m ÷ {r} ಮಿ.ಮೀ/ವರ್ಷ = {y} ವರ್ಷಗಳು, ಅಂದರೆ ಸುಮಾರು {a} ಬೇಕಾಯಿತು.",
  "t2":"ಕೆಳಗಿನ ಪದರಗಳು ಮೊದಲು ರೂಪುಗೊಂಡವು, ಆದ್ದರಿಂದ ಅವು ಹಳೆಯವು (ಅಧ್ಯಾರೋಪಣ ನಿಯಮ). ಈ ಪಳೆಯುಳಿಕೆ ಸುಮಾರು {a} ಹಳೆಯದು: {e}.",
  "t3.dino":"ಖನಿಜಗಳು ನಿಧಾನವಾಗಿ ಮೂಳೆಯ ಜಾಗ ತುಂಬುವುದರಿಂದ ಡೈನೋಸಾರ್ ಮೂಳೆಗಳು ಕಲ್ಲಾಗುತ್ತವೆ. ಹಕ್ಕಿಗಳಲ್ಲದ ಡೈನೋಸಾರ್‌ಗಳು ಸುಮಾರು 6.6 ಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ಅಳಿದುಹೋದವು, ಆದ್ದರಿಂದ ಅವುಗಳ ಪಳೆಯುಳಿಕೆಗಳು ಆ ಪದರದ ಕೆಳಗಿವೆ.",
  "t3.horse":"ಬೇರೆ ಬೇರೆ ವಯಸ್ಸಿನ ಪದರಗಳ ಕುದುರೆ ಪಳೆಯುಳಿಕೆಗಳು ಬದಲಾವಣೆ ತೋರಿಸುತ್ತವೆ: ಸುಮಾರು 5.5 ಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ನರಿಯಷ್ಟು ಗಾತ್ರದ ಕುದುರೆಯ ಮುಂಗಾಲುಗಳಲ್ಲಿ 4 ಬೆರಳುಗಳಿದ್ದವು; ನಂತರದ ಕುದುರೆಗಳು ದೊಡ್ಡವು, 3 ಬೆರಳುಗಳವು; ಇಂದಿನ ಕುದುರೆ ಒಂದೇ ಗೊರಸಿನ ಮೇಲೆ ನಡೆಯುತ್ತದೆ.",
  "t3.layer":"ರಸ್ತೆ ಕಡಿತಗಳು ಮತ್ತು ನದಿ ದಡದ ಕಡಿದಾದ ಬಂಡೆಗಳು ಪುಸ್ತಕದ ಪುಟಗಳಂತೆ ಬಂಡೆ ಪದರಗಳನ್ನು ತೋರಿಸುತ್ತವೆ. ಬೆಟ್ಟದ ಮೇಲೆ ಎತ್ತರದಲ್ಲಿ ಚಿಪ್ಪಿನ ಪಳೆಯುಳಿಕೆ ಇದ್ದರೆ ಆ ಬಂಡೆ ಸಮುದ್ರದಡಿ ರೂಪುಗೊಂಡು ನಂತರ ಮೇಲೆದ್ದಿದೆ ಎಂದರ್ಥ.",
  "t3.archae":"ಸುಮಾರು 15 ಕೋಟಿ ವರ್ಷ ಹಳೆಯ ಆರ್ಕಿಯಾಪ್ಟೆರಿಕ್ಸ್‌ಗೆ ಹಕ್ಕಿಯಂತೆ ಗರಿಗಳು ಮತ್ತು ರೆಕ್ಕೆಗಳಿದ್ದವು, ಆದರೆ ಸರೀಸೃಪದಂತೆ ಹಲ್ಲುಗಳು, ಉಗುರುಗಳು ಮತ್ತು ಮೂಳೆಗಳಿರುವ ಉದ್ದ ಬಾಲವೂ ಇತ್ತು: ಸರೀಸೃಪಗಳು ಮತ್ತು ಹಕ್ಕಿಗಳ ನಡುವಿನ ಕೊಂಡಿ.",
  "t4":"ಕೇಳಿ: ಲಕ್ಷಾಂತರ ವರ್ಷ ಕೆಸರು ನಿಜವಾಗಿ ಒಂದೇ ದರದಲ್ಲಿ ಶೇಖರವಾಯಿತೇ? ವಿಜ್ಞಾನಿಗಳು ಪದರಗಳ ವಯಸ್ಸನ್ನು ವಿಕಿರಣಶೀಲ ಕಾಲನಿರ್ಣಯ ಮತ್ತು ಸೂಚಕ ಪಳೆಯುಳಿಕೆಗಳಿಂದ ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: ಒಂದು ಪಳೆಯುಳಿಕೆ ({f}) {d} m ಕೆಳಗಿದೆ, ಕೆಸರು ವರ್ಷಕ್ಕೆ {r} ಮಿ.ಮೀ ಶೇಖರವಾಯಿತು. ಅದರ ವಯಸ್ಸು ಸುಮಾರು ಎಷ್ಟು?",
  "a1":"ಸುಮಾರು {a} ({e})",
  "q2":"ಕೆರೆಯ ತಳದಲ್ಲಿ ಕೆಸರು ವರ್ಷಕ್ಕೆ {r} ಮಿ.ಮೀ ಶೇಖರವಾಗುತ್ತದೆ. {d} m ಬಂಡೆ ರೂಪುಗೊಳ್ಳಲು ಎಷ್ಟು ಕಾಲ ಬೇಕು?",
  "a2":"{y} ವರ್ಷಗಳು",
  "q3":"ಒಂದು ಕಡಿದಾದ ಬಂಡೆಯಲ್ಲಿ ಪಳೆಯುಳಿಕೆ A {a} m ಕೆಳಗೆ, ಪಳೆಯುಳಿಕೆ B {b} m ಕೆಳಗೆ ಇವೆ. ಕೆಸರು ವರ್ಷಕ್ಕೆ {r} ಮಿ.ಮೀ ಶೇಖರವಾಯಿತು. ಯಾವುದು ಹಳೆಯದು, ಎಷ್ಟು ವರ್ಷ?",
  "s3a":"ಕೆಳಗಿನದು ಹಳೆಯದು: {b} m ನಲ್ಲಿರುವ ಪಳೆಯುಳಿಕೆ B ಹಳೆಯದು.",
  "a3":"ಪಳೆಯುಳಿಕೆ B, {y} ವರ್ಷ ಹಳೆಯದು",
  "q4":"ಒಂದು ಪಳೆಯುಳಿಕೆ {m} ಮಿಲಿಯನ್ ವರ್ಷ ಹಳೆಯದು, ಕೆಸರು ವರ್ಷಕ್ಕೆ {r} ಮಿ.ಮೀ ಶೇಖರವಾಯಿತು. ಅದು ಸುಮಾರು ಎಷ್ಟು ಆಳದಲ್ಲಿರಬೇಕು?",
  "a4":"ಸುಮಾರು {d} m ಆಳದಲ್ಲಿ",
  "ex.whale":"🐋 ಹಿಂಗಾಲಿನ ಮೂಳೆಗಳಿದ್ದ ತಿಮಿಂಗಿಲ","ex.wing":"🦋 ಕೀಟದ ರೆಕ್ಕೆಯ ಪಳೆಯುಳಿಕೆ",
  "c.ex.whale":"ತಿಮಿಂಗಿಲ ಪಳೆಯುಳಿಕೆಗಳ ಮರುಭೂಮಿ ಕಣಿವೆ","c.ex.wing":"ಕಲ್ಲಿದ್ದಲು ಗಣಿ",
  "c.fossil.whale":"ಆದಿಮ ತಿಮಿಂಗಿಲ","c.fossil.wing":"ಏರೋಪ್ಲೇನ್ ಚಿಟ್ಟೆ ರೆಕ್ಕೆ",
  "t3.whale":"ಸುಮಾರು 4 ಕೋಟಿ ವರ್ಷ ಹಳೆಯ ಪಳೆಯುಳಿಕೆ ತಿಮಿಂಗಿಲಗಳಿಗೆ ಇನ್ನೂ ಸಣ್ಣ ಹಿಂಗಾಲಿನ ಮೂಳೆಗಳಿದ್ದವು: ತಿಮಿಂಗಿಲಗಳು ನೆಲವಾಸಿ ಸಸ್ತನಿಗಳ ವಂಶಜರು. ತಿಮಿಂಗಿಲದ ಈಜುರೆಕ್ಕೆ, ಬಾವಲಿಯ ರೆಕ್ಕೆ, ಚಿರತೆಯ ಕಾಲು ಮತ್ತು ನಿಮ್ಮ ಕೈಯಲ್ಲಿ ಅವೇ ಮೂಳೆಗಳು (ಸಮರೂಪ ಅಂಗಗಳು): ಅಪಸರಣ ವಿಕಾಸ.","t3.wing":"ಸುಮಾರು 30 ಕೋಟಿ ವರ್ಷಗಳ ಹಿಂದೆ ಕಲ್ಲಿದ್ದಲು ರೂಪುಗೊಂಡ ಜೌಗು ಪ್ರದೇಶಗಳಲ್ಲಿ ದೈತ್ಯ ಏರೋಪ್ಲೇನ್ ಚಿಟ್ಟೆಗಳು ಬದುಕಿದ್ದವು. ಕೀಟಗಳ ರೆಕ್ಕೆಗಳು ಮತ್ತು ಹಕ್ಕಿಗಳ ರೆಕ್ಕೆಗಳು ಒಂದೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಆದರೆ ರಚನೆ ಬೇರೆ (ಸಮವೃತ್ತಿ ಅಂಗಗಳು): ಅಭಿಸರಣ ವಿಕಾಸ. ಇತರ ಉದಾಹರಣೆಗಳು: ಆಕ್ಟೋಪಸ್ ಮತ್ತು ಸಸ್ತನಿಯ ಕಣ್ಣು; ಪೆಂಗ್ವಿನ್ ಮತ್ತು ಡಾಲ್ಫಿನ್ ಈಜುರೆಕ್ಕೆಗಳು.",
  "ex.embryo":"🐣 ಭ್ರೂಣಗಳ ಹೋಲಿಕೆ: ಮೀನು, ಕೋಳಿಮರಿ, ಹಂದಿ, ಮಾನವ","t3.embryo":"ಭ್ರೂಣಶಾಸ್ತ್ರ ಒಂದು ಪುರಾವೆ: ಮೀನು, ಕೋಳಿ, ಹಂದಿ ಮತ್ತು ಮಾನವರ ಆರಂಭಿಕ ಭ್ರೂಣಗಳು ತುಂಬಾ ಹೋಲುತ್ತವೆ: ಎಲ್ಲದರಲ್ಲೂ ಗಂಟಲಿನ (ಕಿವಿರು) ಸೀಳುಗಳು, ಬಾಲ ಮತ್ತು ಬೆನ್ನುಹುರಿ ಇವೆ. ನಂತರ ಅವು ಬೇರೆಯಾಗುತ್ತವೆ (ಮೀನಿನಲ್ಲಿ ಮಾತ್ರ ಕಿವಿರುಗಳು ಉಳಿಯುತ್ತವೆ). ಇಂತಹ ಹಂಚಿಕೊಂಡ ಆರಂಭಿಕ ಹಂತಗಳು ಒಂದೇ ಪೂರ್ವಜನಿಂದ ಬಂದಿವೆ ಎಂಬುದರಿಂದ ಉತ್ತಮವಾಗಿ ವಿವರಿಸಲ್ಪಡುತ್ತವೆ; ಬಂಡೆಯಲ್ಲಿನ ಪಳೆಯುಳಿಕೆ ಮೀನು ಆ ಗುಂಪು ಬಹಳ ಹಿಂದೆ ಬದುಕಿತ್ತು ಎಂದು ತೋರಿಸುತ್ತದೆ.","c.ex.embryo":"ವಸ್ತುಸಂಗ್ರಹಾಲಯ: ಪಳೆಯುಳಿಕೆ ಮೀನು","c.fossil.embryo":"ಆದಿಮ ಮೀನು","c.embt":"ಭ್ರೂಣಗಳು: ಮೊದಲು ಒಂದೇ, ನಂತರ ಬೇರೆ","an.fish":"ಮೀನು","an.chick":"ಕೋಳಿಮರಿ","an.pig":"ಹಂದಿ","c.early":"ಆರಂಭಿಕ ಹಂತ","c.late":"ನಂತರದ ಹಂತ","c.emb1":"ಮೊದಲು: ನಾಲ್ಕರಲ್ಲೂ ಕಿವಿರು ಸೀಳು, ಬಾಲ","c.emb2":"ನಂತರ: ಪ್ರತಿಯೊಂದೂ ತನ್ನ ಜಾತಿಯಂತೆ","q7":"ಒಂದು ತರಗತಿ ಕೋಳಿಮರಿ ಮತ್ತು ಮಾನವ ಆರಂಭಿಕ ಭ್ರೂಣಗಳ {n} ಲಕ್ಷಣಗಳನ್ನು ಹೋಲಿಸಿ {a} ಒಂದೇ ಎಂದು ಕಂಡುಕೊಳ್ಳುತ್ತದೆ. ನಂತರದ ಹಂತದಲ್ಲಿ {b} ಮಾತ್ರ ಒಂದೇ. ಎರಡನ್ನೂ ಶೇಕಡಾದಲ್ಲಿ ಬರೆಯಿರಿ. ಆರಂಭಿಕ ಹೋಲಿಕೆ ಏನನ್ನು ಸೂಚಿಸುತ್ತದೆ?","a7":"ಮೊದಲು {p} %, ನಂತರ {q} %: ಹಂಚಿಕೊಂಡ ಆರಂಭಿಕ ಹಂತಗಳು ಸಾಮಾನ್ಯ ಪೂರ್ವಜನನ್ನು ಸೂಚಿಸುತ್ತವೆ",
  "t5":"ಭ್ರೂಣಶಾಸ್ತ್ರ: ಎಲ್ಲಾ ಕಶೇರುಕ ಭ್ರೂಣಗಳಲ್ಲಿ ಪ್ರೌಢರಲ್ಲಿ ಇಲ್ಲದ ಕಿವಿರು ಸೀಳುಗಳಿವೆ ಎಂದು ಅರ್ನ್‌ಸ್ಟ್ ಹೆಕೆಲ್ ಗಮನಿಸಿದರು. ಭ್ರೂಣಗಳು ಇತರ ಪ್ರಾಣಿಗಳ ಪ್ರೌಢ ಹಂತಗಳನ್ನು ಎಂದಿಗೂ ದಾಟುವುದಿಲ್ಲ ಎಂದು ಕಾರ್ಲ್ ಅರ್ನ್‌ಸ್ಟ್ ವಾನ್ ಬೇರ್ ತೋರಿಸಿದರು, ಆದ್ದರಿಂದ ಈ ಪುರಾವೆ ದುರ್ಬಲ.","t6":"ಆಣ್ವಿಕ ಪುರಾವೆ: ಬೇರೆ ಬೇರೆ ಜೀವಿಗಳಲ್ಲಿ ಒಂದೇ ಕೆಲಸ ಮಾಡುವ ಹೋಲುವ ಪ್ರೋಟೀನ್‌ಗಳು ಮತ್ತು ಜೀನ್‌ಗಳು (ಡಿಎನ್ಎ) ಸಾಮಾನ್ಯ ಪೂರ್ವಜನನ್ನು ಸೂಚಿಸುತ್ತವೆ; ಅನುಕ್ರಮಗಳು ಹೆಚ್ಚು ಹೋಲಿದಷ್ಟೂ ಜೀವಿಗಳು ಹತ್ತಿರದ ಸಂಬಂಧಿಗಳು.",
  "c.era":"ಈ ಪಳೆಯುಳಿಕೆ: {e}","c.hom":"ಸಮರೂಪ: ಅದೇ ಮೂಳೆಗಳು, ಬೇರೆ ಕೆಲಸ",
  "c.ana":"ಸಮವೃತ್ತಿ: ಒಂದೇ ಕೆಲಸ, ಬೇರೆ ರಚನೆ","an.hum":"ಮನುಷ್ಯ",
  "an.chee":"ಚಿರತೆ","an.whale":"ತಿಮಿಂಗಿಲ",
  "an.bat":"ಬಾವಲಿ","an.bird":"ಹಕ್ಕಿ",
  "an.ins":"ಕೀಟ","b.h":"ಮೇಲ್ತೋಳಿನ ಮೂಳೆ (ಹ್ಯೂಮರಸ್)",
  "b.r":"ಮುಂದೋಳಿನ ಮೂಳೆಗಳು (ರೇಡಿಯಸ್, ಅಲ್ನಾ)","b.c":"ಮಣಿಕಟ್ಟಿನ ಮೂಳೆಗಳು (ಕಾರ್ಪಲ್‌ಗಳು)",
  "b.p":"ಬೆರಳಿನ ಮೂಳೆಗಳು (ಫ್ಯಾಲಂಜಸ್)","c.bone":"ಮೂಳೆಗಳು + ಗರಿಗಳು",
  "c.memb":"ತೆಳು ಪೊರೆ + ನಾಳಗಳು","c.same":"ಎರಡೂ ಹಾರಲು ಬಳಸುವ ರೆಕ್ಕೆಗಳು",
  "c.diff":"ಆದರೆ ಅವುಗಳ ರಚನೆ ಮತ್ತು ಮೂಲ ಬೇರೆ","q5":"ಸಮರೂಪವೇ ಸಮವೃತ್ತಿಯೇ? {a}",
  "s5a":"ಸಮರೂಪ ಅಂಗಗಳ ಮೂಲ ರಚನೆ ಮತ್ತು ಉಗಮ ಒಂದೇ, ಕೆಲಸ ಬೇರೆಯಾದರೂ. ಸಮವೃತ್ತಿ ಅಂಗಗಳು ಒಂದೇ ಕೆಲಸ ಮಾಡುತ್ತವೆ, ಆದರೆ ರಚನೆ ಬೇರೆ.","s5.hom":"ಸಾಮಾನ್ಯ ಪೂರ್ವಜನಿಂದ ಅದೇ ಮೂಲ ಯೋಜನೆ → ಅಪಸರಣ ವಿಕಾಸ.",
  "s5.ana":"ಒಂದೇ ಕೆಲಸ, ಬೇರೆ ರಚನೆ → ಅಭಿಸರಣ ವಿಕಾಸ.","a5.hom":"ಸಮರೂಪ",
  "a5.ana":"ಸಮವೃತ್ತಿ","pr.0":"ತಿಮಿಂಗಿಲ ಮತ್ತು ಬಾವಲಿಯ ಮುಂಗಾಲುಗಳು",
  "pr.1":"ಮೀನು ಮತ್ತು ಮನುಷ್ಯನ ಮಿದುಳುಗಳು","pr.2":"ಬೊಗನ್‌ವಿಲ್ಲಾ ಮುಳ್ಳು ಮತ್ತು ಕುಕುರ್ಬಿಟಾ ಸುರುಳಿಬಳ್ಳಿ",
  "pr.3":"ಕಪ್ಪೆ ಮತ್ತು ಹಸುವಿನ ಹೃದಯಗಳು","pr.4":"ಚಿಟ್ಟೆ ಮತ್ತು ಹಕ್ಕಿಯ ರೆಕ್ಕೆಗಳು",
  "pr.5":"ಆಕ್ಟೋಪಸ್ ಮತ್ತು ಸಸ್ತನಿಯ ಕಣ್ಣುಗಳು","pr.6":"ಪೆಂಗ್ವಿನ್ ಮತ್ತು ಡಾಲ್ಫಿನ್ ಈಜುರೆಕ್ಕೆಗಳು",
  "pr.7":"ಸಿಹಿಗೆಣಸು (ಬೇರು) ಮತ್ತು ಆಲೂಗಡ್ಡೆ (ಕಾಂಡ)","q6":"ಆಣ್ವಿಕ ಪುರಾವೆ: ಎರಡು ಪ್ರಭೇದಗಳ {n} ಡಿಎನ್ಎ ಪ್ರತ್ಯಾಮ್ಲಗಳ ಭಾಗ {k} ಕಡೆ ಬೇರೆಯಾಗಿದೆ. ಎಷ್ಟು ಶೇಕಡಾ ಪ್ರತ್ಯಾಮ್ಲಗಳು ಹೊಂದುತ್ತವೆ?",
  "s6c":"ಹೆಚ್ಚು ಪ್ರತ್ಯಾಮ್ಲಗಳು ಹೊಂದಿದಷ್ಟೂ, ಎರಡು ಪ್ರಭೇದಗಳ ಸಾಮಾನ್ಯ ಪೂರ್ವಜ ಅಷ್ಟು ಇತ್ತೀಚಿನವನು."
 }
},
// law = the topic, ex.<id> = each example, param = "double the …" words, fs = route-boost words (with the route regex, which skips "fossil fuel");
// kmw / mmw / cmw / myw = after a number: kilometres (depth), mm or cm per year (rate), million years (age)
kw:{
  en:{law:["fossils","fossil record","fossilis","fossiliz","superposition","rock layers","strata","evidence of evolution","palaeontolog","paleontolog","homologous organ","analogous organ","homologous forelimb","comparative anatomy","molecular evidence","embryological"],
    ex:{dino:["dinosaur","dig site","t. rex"],horse:["horse","hoof","toes"],layer:["road cutting","road cut","seashell","ammonite","cliff"],archae:["archaeopteryx","first bird","feathered","limestone quarry"],whale:["whale"],wing:["dragonfly","insect wing"],embryo:["embryo","embryos","gill slits"]},
    param:{d:["depth"],r:["rate"]},
    fs:["embryo comparison","gill slits","fossils","fossil record","superposition","strata","evidence of evolution","palaeontolog","paleontolog","archaeopteryx","dinosaur","homologous organ","analogous organ","homologous forelimb","comparative anatomy","molecular evidence","embryological"],
    kmw:["km","kilomet"],mmw:["mm","millimet"],cmw:["cm","centimet"],myw:["million year","my ","mya","ma "]},
  es:{law:["fósiles","registro fósil","superposición","estratos","capas de roca","pruebas de la evolución","paleontolog","órganos homólogos","órganos análogos","anatomía comparada","evidencia molecular"],
    ex:{dino:["dinosaurio","excavación"],horse:["caballo","casco","pezuña"],layer:["talud","corte de carretera","concha","amonite","acantilado"],archae:["archaeopteryx","arqueoptérix","primera ave","cantera"],whale:["ballena"],wing:["libélula"],embryo:["embrión","embriones","hendiduras branquiales"]},
    param:{d:["profundidad"],r:["ritmo"]},
    fs:["comparación de embriones","embriones","fósiles","registro fósil","superposición","estratos","pruebas de la evolución","paleontolog","arqueoptérix","dinosaurio","órganos homólogos","órganos análogos","anatomía comparada","evidencia molecular"],
    kmw:["km","kilómetro"],mmw:["mm","milímetro"],cmw:["cm","centímetro"],myw:["millones de años","millón de años"]},
  hi:{law:["जीवाश्मों","अध्यारोपण","चट्टान की परतें","विकास के प्रमाण","जीवाश्म विज्ञान","समजात अंग","समवृत्ति अंग","तुलनात्मक शारीरिकी","आण्विक प्रमाण"],
    ex:{dino:["डायनासोर","खुदाई"],horse:["घोड़","खुर"],layer:["सड़क की कटाई","सीपी"],archae:["आर्कियोप्टेरिक्स","पहला पक्षी","चूना पत्थर"],whale:["व्हेल"],wing:["ड्रैगनफ़्लाई","व्याध पतंग"],embryo:["भ्रूण"]},
    param:{d:["गहराई"],r:["दर"]},
    fs:["भ्रूणों की तुलना","भ्रूण","जीवाश्मों","अध्यारोपण","विकास के प्रमाण","आर्कियोप्टेरिक्स","डायनासोर","समजात अंग","समवृत्ति अंग","तुलनात्मक शारीरिकी","आण्विक प्रमाण"],
    kmw:["किमी","किलोमीटर"],mmw:["मिमी","मि.मी","मिलीमीटर"],cmw:["सेमी","सेंटीमीटर"],myw:["मिलियन वर्ष","मिलियन साल"]},
  te:{law:["శిలాజాలు","అధ్యారోపణ","రాతి పొరలు","పరిణామానికి ఆధార","సమజాత అవయవ","సమవృత్తి అవయవ","తులనాత్మక శరీర","అణు ఆధార"],
    ex:{dino:["డైనోసార్","తవ్వకం"],horse:["గుర్రం","గుర్రపు","డెక్క"],layer:["రోడ్డు కోత","గవ్వ"],archae:["ఆర్కియోప్టెరిక్స్","తొలి పక్షి","సున్నపురాయి"],whale:["తిమింగల"],wing:["తూనీగ"],embryo:["పిండాల పోలిక","పిండ దశ","తొలి పిండ"]},
    param:{d:["లోతు"],r:["రేటు"]},
    fs:["పిండాల పోలిక","శిలాజాలు","అధ్యారోపణ","పరిణామానికి ఆధార","ఆర్కియోప్టెరిక్స్","డైనోసార్","సమజాత అవయవ","సమవృత్తి అవయవ","తులనాత్మక శరీర","అణు ఆధార"],
    kmw:["కి.మీ","కిలోమీటర్"],mmw:["మి.మీ","మిల్లీమీటర్"],cmw:["సెం.మీ","సెంటీమీటర్"],myw:["మిలియన్ సంవత్సర","మిలియన్ ఏళ్ల"]},
  ta:{law:["புதைபடிவங்கள்","மேலடுக்கு விதி","பாறை அடுக்கு","பரிணாமத்தின் சான்று","அமைப்பொத்த உறுப்பு","செயலொத்த உறுப்பு","ஒப்பீட்டு உள்ளமைப்பி","மூலக்கூறு சான்று"],
    ex:{dino:["டைனோசர்","அகழ்வு"],horse:["குதிரை","குளம்பு"],layer:["சாலை வெட்டு","சிப்பி"],archae:["ஆர்க்கியாப்டெரிக்ஸ்","முதல் பறவை","சுண்ணாம்புக்கல்"],whale:["திமிங்கல"],wing:["தட்டாம்பூச்சி"],embryo:["கருக்களின்","கரு ஒப்பீடு","முளையம்"]},
    param:{d:["ஆழம்"],r:["வீதம்"]},
    fs:["கருக்களின் ஒப்பீடு","கருக்கள்","புதைபடிவங்கள்","மேலடுக்கு","பரிணாமத்தின் சான்று","ஆர்க்கியாப்டெரிக்ஸ்","டைனோசர்","அமைப்பொத்த உறுப்பு","செயலொத்த உறுப்பு","ஒப்பீட்டு உள்ளமைப்பி","மூலக்கூறு சான்று"],
    kmw:["கி.மீ","கிலோமீட்டர்"],mmw:["மி.மீ","மில்லிமீட்டர்"],cmw:["செ.மீ","சென்டிமீட்டர்"],myw:["மில்லியன் ஆண்டு"]},
  kn:{law:["ಪಳೆಯುಳಿಕೆಗಳು","ಅಧ್ಯಾರೋಪಣ","ಬಂಡೆ ಪದರ","ವಿಕಾಸದ ಪುರಾವೆ","ಸಮರೂಪ ಅಂಗ","ಸಮವೃತ್ತಿ ಅಂಗ","ತುಲನಾತ್ಮಕ ಅಂಗರಚನ","ಆಣ್ವಿಕ ಪುರಾವೆ"],
    ex:{dino:["ಡೈನೋಸಾರ್","ಉತ್ಖನನ"],horse:["ಕುದುರೆ","ಗೊರಸು"],layer:["ರಸ್ತೆ ಕಡಿತ","ಚಿಪ್ಪಿನ"],archae:["ಆರ್ಕಿಯಾಪ್ಟೆರಿಕ್ಸ್","ಮೊದಲ ಹಕ್ಕಿ","ಸುಣ್ಣದಕಲ್ಲು"],whale:["ತಿಮಿಂಗಿಲ"],wing:["ಏರೋಪ್ಲೇನ್ ಚಿಟ್ಟೆ","ಚಿಟ್ಟೆ ರೆಕ್ಕೆ"],embryo:["ಭ್ರೂಣ"]},
    param:{d:["ಆಳ"],r:["ದರ"]},
    fs:["ಭ್ರೂಣಗಳ ಹೋಲಿಕೆ","ಭ್ರೂಣ","ಪಳೆಯುಳಿಕೆಗಳು","ಅಧ್ಯಾರೋಪಣ","ವಿಕಾಸದ ಪುರಾವೆ","ಆರ್ಕಿಯಾಪ್ಟೆರಿಕ್ಸ್","ಡೈನೋಸಾರ್","ಸಮರೂಪ ಅಂಗ","ಸಮವೃತ್ತಿ ಅಂಗ","ತುಲನಾತ್ಮಕ ಅಂಗರಚನ","ಆಣ್ವಿಕ ಪುರಾವೆ"],
    kmw:["ಕಿ.ಮೀ","ಕಿಲೋಮೀಟರ್"],mmw:["ಮಿ.ಮೀ","ಮಿಲಿಮೀಟರ್"],cmw:["ಸೆಂ.ಮೀ","ಸೆಂಟಿಮೀಟರ್"],myw:["ಮಿಲಿಯನ್ ವರ್ಷ"]}
}
});
})(window.TB);
