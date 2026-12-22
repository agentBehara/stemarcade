// Bar Graphs, Pictographs & Pie Charts — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='bargraph', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language
const VIEWS=['▮','☺','◔','||||','📈','▤','▙','🧾'], KS=[1,2,4,5,10,20,25,50,100];
const COLS={fruits:['#ff9800','#e53935','#fdd835','#8e24aa'],rain:['#90caf9','#1e88e5','#42a5f5','#bbdefb'],sports:['#e53935','#1e88e5','#43a047','#fdd835'],budget:['#ff7043','#5c6bc0','#26a69a','#ffca28'],pets:['#8d6e63','#ff9800','#29b6f6','#bdbdbd'],temp:['#ef5350','#ef5350','#ef5350','#ef5350'],classes:['#42a5f5','#ec407a','#1e88e5','#d81b60'],marks:['#7e57c2','#7e57c2','#7e57c2','#7e57c2']};
const ICON={fruits:['🥭','🍎','🍌','🍇'],rain:['💧','💧','💧','💧'],sports:['⭐','⭐','⭐','⭐'],budget:['🍚','🏠','🚌','💰'],pets:['🐶','🐱','🐟','🐰'],temp:['🌅','☀️','🌞','🌇'],classes:['👦','👧','👦','👧'],marks:['📝','📝','📝','📝']};
const UNIT={rain:' mm',temp:' °C'}, IV={marks:[0,25,50,75,100]};
const VKEY={'▮':'b','☺':'p','◔':'c','||||':'t','📈':'l','▤':'s','▙':'h','🧾':'i'};
const niceMax=m=>{ if(m<=0) return 10; const p=Math.pow(10,Math.floor(Math.log10(m))); for(const s of [1,2,2.5,5,10]) if(s*p>=m) return s*p; return 10*p; };
TB.topic({
id:ID, subj:'math', ord:65, short:"θ = v ÷ T × 360°",
hint:[],
// bar graph / pictograph / pie chart words (any language): this topic, not mean–median–mode (stats) on the same rainfall or marks data
route:[{kw:'bgw',s:9},{re:'histogram.*(interval|\\d\\s*[-–]\\s*\\d)|class intervals?|tally (chart|table)|tally marks? (for|of) (a |the )?(class |pet )*survey|line graph|stacked bar|intervalos de clase|marcas de conteo de la encuesta|tabla de conteo|gráfico de líneas|barras apiladas|सर्वेक्षण के मिलान चिह्न|मिलान सारणी|रेखा आलेख|गणन चिह्न|రేఖా చిత్ర|సర్వే గణన గుర్తు|గణన పట్టిక|கோட்டு வரைபட|கணக்கெடுப்பு நேர்க்கோட்டுக் குறி|நேர்க்கோட்டுக் குறி அட்டவணை|ರೇಖಾ ನಕ್ಷೆ|ಸಮೀಕ್ಷೆಯ ಗೆರೆ ಗುರುತು|ಗೆರೆ ಗುರುತು ಕೋಷ್ಟಕ|वर्ग अंतराल|తరగతి అంతరాల|வகுப்பு இடைவெளி|ವರ್ಗಾಂತರ|खंडित दंड|పేర్చిన కమ్మీ|அடுக்கு பட்டை|ಪೇರಿಸಿದ ಸ್ತಂಭ|ಹಿಸ್ಟೋಗ್ರಾಂ',s:18}],
formula:'θ = v ÷ T × 360°',
params:{ v:{l:'p.v',choice:VIEWS}, a:{l:'p.a',u:'',min:0,max:400,step:1}, b:{l:'p.b',u:'',min:0,max:400,step:1}, c:{l:'p.c',u:'',min:0,max:400,step:1}, d:{l:'p.d',u:'',min:0,max:400,step:1} },
examples:[
  {id:'fruits',set:{v:'☺',a:12,b:8,c:6,d:4}},
  {id:'rain',set:{v:'▮',a:120,b:250,c:180,d:60}},
  {id:'sports',set:{v:'▮',a:45,b:30,c:60,d:25}},
  {id:'budget',set:{v:'◔',a:200,b:150,c:100,d:50}},
  {id:'pets',set:{v:'||||',a:9,b:7,c:4,d:3}},
  {id:'temp',set:{v:'📈',a:18,b:24,c:31,d:29}},
  {id:'classes',set:{v:'▤',a:18,b:14,c:15,d:19},pairs:true},
  {id:'marks',set:{v:'▙',a:3,b:8,c:14,d:9}}
],
calc(p){ const view=VIEWS.includes(p.v)?p.v:'▮', V=['a','b','c','d'].map(k=>clamp(Math.round(+p[k]||0),0,400)), T=V.reduce((s,x)=>s+x,0), mx=Math.max(...V), bi=V.indexOf(mx), mi=V.indexOf(Math.min(...V));
  const key=KS.find(k=>mx/k<=10)||100, ang=V.map(x=>T?x/T*360:0), pc=V.map(x=>T?x/T*100:0);
  return {view,V,T,mx,bi,mi,key,ang,pc,mean:T/4}; },
vals(p,r,ex){ const u=UNIT[ex.id]||'', nm=i=>tx(ex.id+'.c'+(i+1));
  const o=r.V.map((x,i)=>[ICON[ex.id][i]+' '+nm(i),fmt(x,0)+u+(r.view==='◔'?' · '+fmt(r.ang[i],1)+'°':'')]);
  o.push([tx('v.T'),fmt(r.T,0)+u],[tx('v.big'),nm(r.bi)],[tx(r.view==='☺'?'v.key':'v.pc'),r.view==='☺'?ICON[ex.id][0]+' = '+r.key:nm(0)+' '+fmt(r.pc[0],1)+' %']); return o; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const out=[], S=(k,v)=>tx('sw.'+k,v), u=UNIT[ex.id]||'', nm=i=>tx(ex.id+'.c'+(i+1)), V=r.V, f0=v=>fmt(v,0), list=V.map((x,i)=>`${nm(i)}: ${f0(x)}${u}`).join(', '), C=s=>s.charAt(0).toUpperCase()+s.slice(1);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and the board's item names are filled in with {placeholders}.
  out.push(S('intro',{w:S('w_'+ex.id),l:C(list)}));
  if(!r.T){ out.push(S('zero')); out.push(S('zeroTry')); return out; }
  const v=VKEY[r.view], iv=IV[ex.id]||[0,10,20,30,40], n0=nm(0), N0=C(nm(0));
  out.push(S('v_'+v));
  if(v==='p'){ const s=V[0]/r.key; out.push(S(s===1?'pic1':'pics',{ic:ICON[ex.id][0],k:r.key,N:N0,n:n0,v:f0(V[0]),s:fmt(s,1),x:Number.isInteger(s)?'':' '+S('picPart')})); }
  else if(v==='c') out.push(S('slice',{N:N0,n:n0,v:f0(V[0]),T:f0(r.T),eq:Number.isInteger(r.ang[0]*10)?'=':'≈',a:fmt(r.ang[0],1),pc:fmt(r.pc[0],1)}));
  else if(v==='t'){ const g=Math.floor(V[0]/5); out.push(S(g===1?'tally1':'tally',{N:N0,n:n0,g,m:V[0]%5,v:f0(V[0])})); }
  else if(v==='l'){ const dl=[1,2,3].map(i=>V[i]-V[i-1]), si=dl.indexOf(Math.max(...dl)); out.push(dl[si]>0?S('climb',{a:nm(si),b:nm(si+1),d:f0(dl[si])+u}):S('flat')); }
  else if(v==='s'&&ex.pairs){ const g1=V[0]+V[1], g2=V[2]+V[3]; out.push(S('stack',{a:f0(g1),b:f0(g2),pa:fmt(g1?V[1]/g1*100:0,1),pb:fmt(g2?V[3]/g2*100:0,1)})); }
  else if(v==='h') out.push(S('hist',{w:fmt(iv[1]-iv[0]),lo:fmt(iv[r.bi]),hi:fmt(iv[r.bi+1])}));
  else if(v==='i') out.push(S('sheet',{T:f0(r.T),v:f0(V[0]),pc:fmt(r.pc[0],1)}));
  else out.push(S('tall',{big:nm(r.bi),bv:f0(r.mx)+u,small:nm(r.mi),sv:f0(V[r.mi])+u}));
  out.push(S('all',{sum:V.map(f0).join(' + '),T:f0(r.T)+(ex.id==='temp'?'':u)})+' '+(ex.id==='temp'?S('allTemp',{m:fmt(r.mean,1)}):S('allBig',{N:C(nm(r.bi)),n:nm(r.bi),pc:fmt(r.pc[r.bi],1)})));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const nm=i=>tx(ex.id+'.c'+(i+1)), u=UNIT[ex.id]||'';
  const o={n1:nm(0),v1:fmt(r.V[0],0)+u,big:nm(r.bi),vb:fmt(r.mx,0)+u,k:r.key,icon:ICON[ex.id][0],s1:fmt(r.V[0]/r.key,1),T:fmt(r.T,0),a1:fmt(r.ang[0],1),pb:fmt(r.pc[r.bi],1),
    n4:nm(3),d:fmt(r.V[0]-r.V[3],0),mean:fmt(r.mean,1),d2:fmt(r.mx-r.V[3],0),p1:fmt(r.pc[0],1)};
  const iv=IV[ex.id]||[0,10,20,30,40], dl=[1,2,3].map(i=>r.V[i]-r.V[i-1]), si=dl.indexOf(Math.max(...dl));
  Object.assign(o,{g:Math.floor(r.V[0]/5),rr:r.V[0]%5,n2:nm(1),n3:nm(2),v4:fmt(r.V[3],0)+u,sa:nm(si),sb:nm(si+1),dd:fmt(dl[si],0)+u,cls:fmt(iv[r.bi])+'–'+fmt(iv[r.bi+1]),w:fmt(iv[1]-iv[0]),g1:fmt(r.V[0]+r.V[1],0),g2:fmt(r.V[2]+r.V[3],0),pa:fmt((r.V[0]+r.V[1])?r.V[0]/(r.V[0]+r.V[1])*100:0,1),pc2:fmt((r.V[2]+r.V[3])?r.V[2]/(r.V[2]+r.V[3])*100:0,1)});
  const k1='t1'+VKEY[r.view]+(r.view==='▤'&&ex.pairs?'2':'');
  return [tx(k1,o),tx('t2',o),tx('t3',o),tx('t4.'+ex.id,o),tx('t5',o)]; },
draw(c,W,H,p,r,t,ex){
  sky(c,W,H);
  const fin=t>=999, ph=fin?1:(t%8)/8, C=COLS[ex.id]||COLS.fruits, I=ICON[ex.id]||ICON.fruits, nm=i=>tx(ex.id+'.c'+(i+1)), u=UNIT[ex.id]||'';
  const X0=70, Y0=440, CH=340;
  c.save();
  if(r.view==='▮'){ const top=niceMax(r.mx), bw=78;
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle';
    for(let j=0;j<=5;j++){ const y=Y0-CH*j/5; c.beginPath(); c.moveTo(X0,y); c.lineTo(X0+500,y); c.stroke(); c.fillText(fmt(top*j/5),X0-8,y); }
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(X0,Y0-CH-10); c.lineTo(X0,Y0); c.lineTo(X0+510,Y0); c.stroke();
    r.V.forEach((v,i)=>{ const g=fin?1:clamp((ph-i*0.07)/0.3,0,1), e=g*g*(3-2*g), h=CH*v/top*e, x=X0+35+i*120;
      c.fillStyle=C[i]; c.fillRect(x,Y0-h,bw,h); c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=2; c.strokeRect(x,Y0-h,bw,h);
      if(i===r.bi&&g>=1&&v>0){ c.strokeStyle=THEME.gold; c.lineWidth=3+2*(fin?0:0.5+0.5*Math.sin(t*5)); c.strokeRect(x-4,Y0-h-4,bw+8,h+8); }
      label(c,fmt(Math.round(v*e),0),x+bw/2,Y0-h-16,THEME.ink,15);
      c.fillStyle=THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(I[i]+' '+nm(i),x+bw/2,Y0+8,112); }); }
  else if(r.view==='☺'){ const sz=34;
    r.V.forEach((v,i)=>{ const y=95+i*88, s=v/r.key, shown=fin?s:Math.min(s,Math.max(0,(ph-0.05)/0.6)*10);
      c.fillStyle=THEME.panel; rr(c,X0-20,y-34,570,68,10); c.fill();
      c.fillStyle=C[i]; c.fillRect(X0-20,y-34,8,68);
      c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(nm(i),X0,y,120);
      c.font=sz+'px '+CF; c.textAlign='left';
      for(let k=0;k<Math.ceil(shown-1e-9);k++){ const part=Math.min(1,shown-k), x=X0+130+k*36; c.save(); c.beginPath(); c.rect(x-2,y-30,(sz+4)*part,60); c.clip(); c.fillText(I[i],x,y+2); c.restore(); }
      c.fillStyle=THEME.muted; c.font='700 14px '+CF; c.textAlign='right'; c.fillText('= '+fmt(v,0),X0+545,y); });
    label(c,tx('c.key',{icon:I[0],k:r.key}),X0+250,Y0+60,THEME.gold,17); }
  else if(r.view==='||||'){ // tally table: strokes in groups of five
    c.fillStyle=THEME.panel; rr(c,X0-20,70,560,370,12); c.fill();
    c.fillStyle=THEME.muted; c.font='800 15px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx('c.cat'),X0,95,150); c.fillText(tx('c.tally'),X0+170,95,250); c.textAlign='right'; c.fillText(tx('c.freq'),X0+530,95,110);
    r.V.forEach((v,i)=>{ const y=150+i*76, cap=Math.min(v,45), shown=fin?cap:Math.min(cap,Math.floor(clamp((ph-i*0.08)/0.55,0,1)*cap+1e-9));
      c.fillStyle=THEME.ink; c.font='800 16px '+CF; c.textAlign='left'; c.fillText(I[i]+' '+nm(i),X0,y,160);
      c.strokeStyle=C[i]==='#bdbdbd'?THEME.ink:C[i]; c.lineWidth=3; c.lineCap='round';
      for(let k=0;k<shown;k++){ const g=Math.floor(k/5), m=k%5, gx=X0+170+g*48+(g>=6?-6*48:0), gy=y+(g>=6?22:0)-(g>=6?11:0);
        if(m<4){ c.beginPath(); c.moveTo(gx+m*9,gy-16); c.lineTo(gx+m*9,gy+16); c.stroke(); } else { c.beginPath(); c.moveTo(gx-5,gy+12); c.lineTo(gx+33,gy-12); c.stroke(); } }
      if(v>45&&fin){ c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='left'; c.fillText('…',X0+470,y); }
      c.fillStyle=THEME.ink; c.font='900 18px '+CF; c.textAlign='right'; c.fillText(fmt(v,0),X0+530,y); }); }
  else if(r.view==='📈'){ // line graph: points in order joined by straight lines
    const top=niceMax(r.mx), xs=i=>X0+60+i*140, ys=v=>Y0-CH*v/top;
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle';
    for(let j=0;j<=5;j++){ const y=Y0-CH*j/5; c.beginPath(); c.moveTo(X0,y); c.lineTo(X0+520,y); c.stroke(); c.fillText(fmt(top*j/5),X0-8,y); }
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(X0,Y0-CH-10); c.lineTo(X0,Y0); c.lineTo(X0+530,Y0); c.stroke();
    const seg=fin?3:clamp(ph*1.6,0,1)*3; c.strokeStyle=C[0]; c.lineWidth=4; c.beginPath(); c.moveTo(xs(0),ys(r.V[0]));
    for(let i=1;i<=3;i++){ const f=clamp(seg-(i-1),0,1); if(f<=0) break; c.lineTo(xs(i-1)+(xs(i)-xs(i-1))*f,ys(r.V[i-1])+(ys(r.V[i])-ys(r.V[i-1]))*f); } c.stroke();
    r.V.forEach((v,i)=>{ c.fillStyle=C[i]; c.beginPath(); c.arc(xs(i),ys(v),8,0,7); c.fill(); label(c,fmt(v,0)+u,xs(i),ys(v)-22,THEME.ink,14);
      c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(I[i]+' '+nm(i),xs(i),Y0+8,130); }); }
  else if(r.view==='▤'){ // stacked bars
    const groups=ex.pairs?[[0,1],[2,3]]:[[0,1,2,3]], bw=110;
    const tot=g=>g.reduce((a,i)=>a+r.V[i],0), top=niceMax(Math.max(...groups.map(tot)));
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle';
    for(let j=0;j<=5;j++){ const y=Y0-CH*j/5; c.beginPath(); c.moveTo(X0,y); c.lineTo(X0+290,y); c.stroke(); c.fillText(fmt(top*j/5),X0-8,y); }
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(X0,Y0-CH-10); c.lineTo(X0,Y0); c.lineTo(X0+300,Y0); c.stroke();
    const g0=fin?1:clamp(ph*1.5,0,1);
    groups.forEach((g,gi)=>{ const x=X0+30+gi*140; let y=Y0;
      g.forEach(i=>{ const h=CH*r.V[i]/top*g0; c.fillStyle=C[i]; c.fillRect(x,y-h,bw,h); c.strokeStyle=THEME.sky; c.lineWidth=2; c.strokeRect(x,y-h,bw,h); if(h>22){ c.fillStyle='#ffffff'; c.font='900 15px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(fmt(r.V[i],0),x+bw/2,y-h/2); } y-=h; });
      label(c,fmt(tot(g),0)+u,x+bw/2,y-16,THEME.ink,14);
      c.fillStyle=THEME.ink; c.font='800 13px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(ex.pairs?tx(ex.id+'.g'+(gi+1)):tx('c.total'),x+bw/2,Y0+8,130); });
    // the same groups as 100 % bars
    const x2=X0+330; label(c,tx('c.pct'),x2+40,Y0-CH-14,THEME.muted,13);
    groups.forEach((g,gi)=>{ const x=x2+gi*70, T=tot(g); let y=Y0; g.forEach(i=>{ const h=T?CH*r.V[i]/T*g0:0; c.fillStyle=C[i]; c.fillRect(x,y-h,52,h); c.strokeStyle=THEME.sky; c.lineWidth=2; c.strokeRect(x,y-h,52,h); y-=h; }); }); }
  else if(r.view==='🧾'){ // spreadsheet (cells, formulas) on top, an infographic made from the same data below
    const cx=[40,80,270,390,510], rh=33, y0=52, rows=[['','A','B','C'],['1',tx('c.cat'),tx('c.val')+(u?' ('+u.trim()+')':''),'%']].concat(r.V.map((v,i)=>[String(i+2),I[i]+' '+nm(i),fmt(v,0),fmt(r.pc[i],1)])).concat([['6',tx('v.T'),fmt(r.T,0),'100']]);
    const shown=fin?rows.length:Math.min(rows.length,2+Math.floor(ph*1.6*(rows.length-1))), hi=fin?3:Math.floor(t*0.7)%4;
    rows.forEach((row,ri)=>{ if(ri>=shown) return; const y=y0+ri*rh;
      for(let ci=0;ci<4;ci++){ const x=cx[ci], w=cx[ci+1]-x, head=ri===0||ci===0, sel=ri===hi+2&&ci===3;
        c.fillStyle=head?THEME.grid:sel?'rgba(255,193,7,0.35)':THEME.panel; c.fillRect(x,y,w,rh); c.strokeStyle=THEME.muted; c.lineWidth=1; c.strokeRect(x,y,w,rh);
        c.fillStyle=ri===6?THEME.gold:THEME.ink; c.font=(head||ri===1?'800 ':'700 ')+'15px '+CF; c.textAlign=ci===1?'left':'center'; c.textBaseline='middle'; c.fillText(row[ci],ci===1?x+8:x+w/2,y+rh/2,w-10); } });
    label(c,`C${hi+2} = B${hi+2} ÷ B6 × 100 = ${fmt(r.pc[hi],1)}`,320,y0+7*rh+16,THEME.vel,15);
    // infographic: headline total, a 10 × 10 waffle of the shares, units and source
    const iy=y0+7*rh+38; c.fillStyle=THEME.panel; rr(c,40,iy,560,528-iy,12); c.fill();
    label(c,fmt(r.T,0)+u,120,iy+42,THEME.gold,26); label(c,tx('c.total'),120,iy+80,THEME.muted,13);
    let k=0; const cut=r.pc.map((x,i)=>r.pc.slice(0,i+1).reduce((a,b)=>a+b,0)), fill=fin?100:Math.floor(clamp(ph*1.5,0,1)*100);
    for(let j=0;j<100;j++){ while(k<3&&j>=Math.round(cut[k])) k++; const gx=230+(j%10)*13, gy=iy+12+Math.floor(j/10)*13; c.fillStyle=j<fill&&r.T>0?C[k]:THEME.grid; c.fillRect(gx,gy,11,11); }
    label(c,tx('c.waffle'),295,iy+150<528?iy+148:520,THEME.muted,12);
    c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='left'; c.textBaseline='middle'; c.fillText(tx('c.src'),380,iy+40,210); c.fillText(tx('c.chk'),380,iy+70,210); }
  else if(r.view==='▙'){ // histogram: touching bars over class intervals
    const iv=IV[ex.id]||[0,10,20,30,40], top=niceMax(r.mx), bw=110, xs=i=>X0+20+i*bw;
    c.strokeStyle=THEME.grid; c.lineWidth=1; c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.textAlign='right'; c.textBaseline='middle';
    for(let j=0;j<=5;j++){ const y=Y0-CH*j/5; c.beginPath(); c.moveTo(X0,y); c.lineTo(X0+480,y); c.stroke(); c.fillText(fmt(top*j/5),X0-8,y); }
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(X0,Y0-CH-10); c.lineTo(X0,Y0); c.lineTo(X0+490,Y0); c.stroke();
    r.V.forEach((v,i)=>{ const g=fin?1:clamp((ph-i*0.07)/0.3,0,1), h=CH*v/top*g; c.fillStyle=i===r.bi?THEME.gold:C[i]; c.globalAlpha=0.85; c.fillRect(xs(i),Y0-h,bw,h); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=2; c.strokeRect(xs(i),Y0-h,bw,h);
      label(c,fmt(Math.round(v*g),0),xs(i)+bw/2,Y0-h-16,THEME.ink,15); });
    c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='top'; iv.forEach((b,i)=>c.fillText(fmt(b),xs(i),Y0+8));
    c.fillText(tx(ex.id==='marks'?'marks.ax':'c.cls'),X0+240,Y0+30,400); }
  else { const cx=300, cy=265, R=165, sweep=fin?1:clamp(ph/0.5,0,1)*1;
    if(!r.T){ c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); label(c,tx('c.empty'),cx,cy,THEME.muted,16); }
    else { let a0=-Math.PI/2; const lim=-Math.PI/2+sweep*2*Math.PI;
      r.V.forEach((v,i)=>{ const a1=a0+v/r.T*2*Math.PI, e=Math.min(a1,lim); if(e>a0){ c.fillStyle=C[i]; c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,e); c.closePath(); c.fill();
          c.strokeStyle=THEME.sky; c.lineWidth=2; c.stroke(); }
        if(sweep>=1&&v>0){ const m=(a0+a1)/2; c.strokeStyle=THEME.muted; c.lineWidth=1.5; c.beginPath(); c.moveTo(cx+Math.cos(m)*R*0.9,cy+Math.sin(m)*R*0.9); c.lineTo(cx+Math.cos(m)*(R+22),cy+Math.sin(m)*(R+22)); c.stroke();
          label(c,I[i]+' '+fmt(r.pc[i],0)+'% · '+fmt(r.ang[i],0)+'°',cx+Math.cos(m)*(R+52),cy+Math.sin(m)*(R+40),C[i],15); }
        a0=a1; }); }
    c.fillStyle=THEME.ink; c.beginPath(); c.arc(cx,cy,4,0,7); c.fill(); }
  // right panel: totals and legend
  readout(c,[tx('v.T')+': '+fmt(r.T,0)+u,tx('v.big')+': '+nm(r.bi),r.view==='☺'?tx('c.key',{icon:I[0],k:r.key}):r.view==='||||'?tx('c.five'):r.view==='◔'?`${fmt(r.V[0],0)} ÷ ${fmt(r.T,0)} × 360° = ${fmt(r.ang[0],1)}°`:tx('c.mean',{m:fmt(r.mean,1)+u})],640,40);
  r.V.forEach((v,i)=>{ const y=200+i*40; c.fillStyle=C[i]; rr(c,650,y-12,24,24,5); c.fill(); label(c,nm(i)+': '+fmt(v,0)+u,684,y,THEME.ink,15,'left'); });
  label(c,tx('ex.'+ex.id),650,380,THEME.gold,17,'left');
  label(c,tx('c.v'+VKEY[r.view]),650,420,THEME.vel,15,'left');
  c.restore();
},
problems(p,r,ex){
  const nm=i=>tx(ex.id+'.c'+(i+1)), u=UNIT[ex.id]||'';
  const cur={from:true,q:tx('q1',{n1:nm(0),list:r.V.map(x=>fmt(x,0)).join(', ')}),steps:[`${r.V.map(x=>fmt(x,0)).join(' + ')} = ${fmt(r.T,0)}`,tx('s1b',{big:nm(r.bi),v:fmt(r.mx,0)+u}),`${fmt(r.V[0],0)} ÷ ${fmt(r.T,0)} × 360° = ${fmt(r.ang[0],1)}°`],
    ans:tx('a1',{T:fmt(r.T,0)+u,big:nm(r.bi),a:fmt(r.ang[0],1)})};
  const k=pick([2,4,10,20]), s=rint(2,8), hf=pick([0,1]), val=s*k+hf*k/2;
  const q2={q:tx(hf?'q2h':'q2',{k,s}),steps:[`${s} × ${k} = ${s*k}`+(hf?`,  ½ × ${k} = ${k/2}`:''),`${s*k}`+(hf?` + ${k/2}`:'')+` = ${val}`],ans:String(val)};
  const N=pick([120,240,360,720]), a=pick([30,45,60,90,120,150]), n3=N*a/360;
  const q3={q:tx('q3',{N,a}),steps:[tx('s3a'),`${a}° ÷ 360° × ${N} = ${fmt(n3,1)}`],ans:fmt(n3,1)};
  const x=rint(8,60)*5, y=rint(4,40)*5;
  const q4={q:tx('q4',{x,y}),steps:[`${Math.max(x,y)} − ${Math.min(x,y)} = ${Math.abs(x-y)} mm`,`${x} + ${y} = ${x+y} mm`],ans:tx('a4',{d:Math.abs(x-y),s:x+y})};
  const g5=rint(2,6), r5=rint(0,4);
  const q5={q:tx('q5',{g:g5,r:r5}),steps:[`${g5} × 5 = ${g5*5}`,`${g5*5} + ${r5} = ${g5*5+r5}`],ans:String(g5*5+r5)};
  const t6=rint(14,24), h6=pick([2,3]), d6=rint(3,9);
  const q6={q:tx('q6',{a:t6,b:t6+d6,h:h6}),steps:[`${t6+d6} − ${t6} = ${d6} °C`,`${d6} ÷ ${h6} = ${fmt(d6/h6,2)} °C`],ans:tx('a6',{d:d6,r:fmt(d6/h6,2)})};
  const f7=[rint(2,8),rint(5,12),rint(8,16),rint(3,10)], w7=pick([10,20,25]), b7=f7.indexOf(Math.max(...f7));
  const q7={q:tx('q7',{w:w7,f:f7.join(', '),e:4*w7}),steps:[`${f7.join(' + ')} = ${f7.reduce((a,b)=>a+b,0)}`,tx('s7',{c:`${b7*w7}–${(b7+1)*w7}`,f:f7[b7]})],ans:tx('a7',{n:f7.reduce((a,b)=>a+b,0),c:`${b7*w7}–${(b7+1)*w7}`})};
  // reading a spreadsheet: cells, a total formula and a percentage formula
  const L8=[rint(10,60),rint(10,60),rint(10,60),rint(10,60)], T8=L8.reduce((a,b)=>a+b,0), j8=rint(2,5);
  const q8={q:tx('q8',{list:L8.join(', '),j:j8}),steps:[`B6 = ${L8.join(' + ')} = ${T8}`,`C${j8} = B${j8} ÷ B6 × 100 = ${L8[j8-2]} ÷ ${T8} × 100 = ${fmt(L8[j8-2]/T8*100,1)}`],ans:tx('a8',{T:T8,p:fmt(L8[j8-2]/T8*100,1),j:j8})};
  return [cur,q2,q3,q4,q5,q6,q7,q8]; },
parse(q,nums,setP,x){ const K=x.KW;
  if(x.has(q,K.info)) setP('v','🧾'); else if(x.has(q,K.tally)) setP('v','||||'); else if(x.has(q,K.lineg)) setP('v','📈'); else if(x.has(q,K.stack)) setP('v','▤'); else if(x.has(q,K.hist)) setP('v','▙'); else if(x.has(q,K.pie)) setP('v','◔'); else if(x.has(q,K.pict)) setP('v','☺'); else if(x.has(q,K.bar)) setP('v','▮');
  const cut=x.raw.indexOf(':'), ok=nums.filter(n=>(cut<0||n.at>cut)&&n.kind!=='angle'&&isFinite(n.v)&&n.v>=0&&n.v<=400&&Math.abs(n.v-Math.round(n.v))<1e-9).slice(0,4);
  ok.forEach((n,i)=>{ n.kind='used'; setP(['a','b','c','d'][i],n.v); }); },
tests:[
  ["en","spreadsheet of the class pet survey: dogs 9, cats 7, fish 4, rabbits 3","pets",{"v":"🧾","a":9,"b":7,"c":4,"d":3}],
  ["en","make an infographic of the family budget: food 200, rent 150, travel 100, savings 50","budget",{"v":"🧾","a":200,"b":150,"c":100,"d":50}],
  ["es","hoja de cálculo de la encuesta de mascotas: 9, 7, 4, 3","pets",{"v":"🧾","a":9,"b":7,"c":4,"d":3}],
  ["hi","पालतू जानवरों के सर्वे की स्प्रेडशीट: 9, 7, 4, 3","pets",{"v":"🧾","a":9,"b":7,"c":4,"d":3}],
  ["te","పెంపుడు జంతువుల సర్వే స్ప్రెడ్‌షీట్: 9, 7, 4, 3","pets",{"v":"🧾","a":9,"b":7,"c":4,"d":3}],
  ["ta","செல்லப்பிராணிகள் கணக்கெடுப்பு விரிதாள்: 9, 7, 4, 3","pets",{"v":"🧾","a":9,"b":7,"c":4,"d":3}],
  ["kn","ಸಾಕುಪ್ರಾಣಿಗಳ ಸಮೀಕ್ಷೆಯ ಸ್ಪ್ರೆಡ್‌ಶೀಟ್: 9, 7, 4, 3","pets",{"v":"🧾","a":9,"b":7,"c":4,"d":3}],
  ["en","pictograph of class favourite fruits: mango 12, apple 8, banana 6, grapes 4","fruits",{"v":"☺","a":12,"b":8,"c":6,"d":4}],
  ["en","bar graph of rainfall by month: June 120 mm, July 250 mm, August 180 mm, September 60 mm","rain",{"v":"▮","a":120,"b":250,"c":180,"d":60}],
  ["en","sports day results bar chart: red house 45, blue 30, green 60, yellow 25 points","sports",{"v":"▮","a":45,"b":30,"c":60,"d":25}],
  ["en","family budget pie chart: food 200, rent 150, travel 100, savings 50","budget",{"v":"◔","a":200,"b":150,"c":100,"d":50}],
  ["en","now show it as a pictograph","budget",{"v":"☺","a":200}],
  ["es","gráfico de barras de las frutas favoritas de la clase: 12, 8, 6, 4","fruits",{"v":"▮","a":12,"b":8,"c":6,"d":4}],
  ["es","gráfico circular del presupuesto familiar: comida 200, alquiler 150","budget",{"v":"◔","a":200,"b":150}],
  ["hi","परिवार का बजट पाई चार्ट: भोजन 200, किराया 150, यात्रा 100, बचत 50","budget",{"v":"◔","a":200,"b":150,"c":100,"d":50}],
  ["te","కమ్మీ రేఖాచిత్రం: నెలవారీ వర్షపాతం 120, 250, 180, 60","rain",{"v":"▮","a":120,"b":250,"c":180,"d":60}],
  ["ta","பட விளக்கப்படம்: வகுப்பின் விருப்பப் பழங்கள் 12, 8, 6, 4","fruits",{"v":"☺","a":12,"b":8,"c":6,"d":4}],
  ["kn","ಕ್ರೀಡಾ ದಿನದ ಫಲಿತಾಂಶ ಸ್ತಂಭಾಲೇಖ: 45, 30, 60, 25","sports",{"v":"▮","a":45,"b":30,"c":60,"d":25}],
  ["en","tally marks for a class pet survey: dog 9, cat 7, fish 4, rabbit 3","pets",{"v":"||||","a":9,"b":7,"c":4,"d":3}],
  ["en","line graph of the temperature during a day: 18, 24, 31, 29","temp",{"v":"📈","a":18,"b":24,"c":31,"d":29}],
  ["en","stacked bar graph of boys and girls in two classes: 18, 14, 15, 19","classes",{"v":"▤","a":18,"b":14,"c":15,"d":19}],
  ["en","histogram of test marks in class intervals of 25: 3, 8, 14, 9","marks",{"v":"▙","a":3,"b":8,"c":14,"d":9}],
  ["en","rainfall by month as a line graph","rain",{"v":"📈"}],
  ["es","marcas de conteo de la encuesta de mascotas: 9, 7, 4, 3","pets",{"v":"||||","a":9,"b":7,"c":4,"d":3}],
  ["es","gráfico de líneas de la temperatura durante un día: 18, 24, 31, 29","temp",{"v":"📈","a":18}],
  ["es","barras apiladas de niños y niñas en dos clases: 18, 14, 15, 19","classes",{"v":"▤","a":18}],
  ["es","histograma de notas en intervalos de clase: 3, 8, 14, 9","marks",{"v":"▙","a":3}],
  ["hi","कक्षा के पालतू जानवर सर्वेक्षण के मिलान चिह्न: 9, 7, 4, 3","pets",{"v":"||||","a":9}],
  ["hi","दिन भर के तापमान का रेखा आलेख: 18, 24, 31, 29","temp",{"v":"📈","a":18}],
  ["hi","दो कक्षाओं में लड़के और लड़कियाँ, खंडित दंड आलेख: 18, 14, 15, 19","classes",{"v":"▤","a":18}],
  ["hi","वर्ग अंतरालों में अंकों का आयतचित्र: 3, 8, 14, 9","marks",{"v":"▙","a":3}],
  ["te","పెంపుడు జంతువుల సర్వే గణన గుర్తులు: 9, 7, 4, 3","pets",{"v":"||||","a":9}],
  ["te","రోజంతా ఉష్ణోగ్రత రేఖా చిత్రం: 18, 24, 31, 29","temp",{"v":"📈","a":18}],
  ["te","రెండు తరగతుల్లో బాలురు, బాలికలు పేర్చిన కమ్మీ రేఖాచిత్రం: 18, 14, 15, 19","classes",{"v":"▤","a":18}],
  ["te","తరగతి అంతరాల్లో మార్కుల సోపాన చిత్రం: 3, 8, 14, 9","marks",{"v":"▙","a":3}],
  ["ta","செல்லப்பிராணி கணக்கெடுப்பு நேர்க்கோட்டுக் குறிகள்: 9, 7, 4, 3","pets",{"v":"||||","a":9}],
  ["ta","ஒரு நாளின் வெப்பநிலை கோட்டு வரைபடம்: 18, 24, 31, 29","temp",{"v":"📈","a":18}],
  ["ta","இரண்டு வகுப்புகளில் சிறுவர் சிறுமியர் அடுக்கு பட்டை வரைபடம்: 18, 14, 15, 19","classes",{"v":"▤","a":18}],
  ["ta","வகுப்பு இடைவெளிகளில் மதிப்பெண் செவ்வக வரைபடம்: 3, 8, 14, 9","marks",{"v":"▙","a":3}],
  ["kn","ಸಾಕುಪ್ರಾಣಿ ಸಮೀಕ್ಷೆಯ ಗೆರೆ ಗುರುತುಗಳು: 9, 7, 4, 3","pets",{"v":"||||","a":9}],
  ["kn","ದಿನವಿಡೀ ತಾಪಮಾನದ ರೇಖಾ ನಕ್ಷೆ: 18, 24, 31, 29","temp",{"v":"📈","a":18}],
  ["kn","ಎರಡು ತರಗತಿಗಳಲ್ಲಿ ಹುಡುಗರು ಮತ್ತು ಹುಡುಗಿಯರು, ಪೇರಿಸಿದ ಸ್ತಂಭಾಲೇಖ: 18, 14, 15, 19","classes",{"v":"▤","a":18}],
  ["kn","ವರ್ಗಾಂತರಗಳಲ್ಲಿ ಅಂಕಗಳ ಆಯತಚಿತ್ರ: 3, 8, 14, 9","marks",{"v":"▙","a":3}]
],
i18n:{
 en:{
  "sw.intro":"{w}. {l}.","sw.w_fruits":"Favourite fruits of a class","sw.w_rain":"Rain each month, in mm (millimetres)","sw.w_sports":"Points for each house on sports day","sw.w_budget":"How a family spends its money each month","sw.w_pets":"Pets the students have","sw.w_temp":"Temperature through one day, in °C","sw.w_classes":"Boys and girls in two classes","sw.w_marks":"How many students scored in each range of marks","sw.zero":"Every value is 0, so there is nothing to draw yet.","sw.zeroTry":"Try it: raise one value slider.","sw.v_b":"A <b>bar graph</b> draws one bar per item; the taller the bar, the bigger the number.","sw.v_p":"A <b>pictograph</b> uses a picture for a fixed number of things (the <b>key</b>), so big numbers fit.","sw.v_c":"A <b>pie chart</b> is a circle cut into slices; each slice shows a share of the whole. The full circle is 360° (degrees).","sw.v_t":"A <b>tally</b> counts with strokes: one stroke per item, and the 5th stroke crosses the other four.","sw.v_l":"A <b>line graph</b> joins the points in order, so you see how a value changes over time.","sw.v_s":"A <b>stacked bar</b> piles parts on top of each other, so the whole bar is the total.","sw.v_h":"A <b>histogram</b> is a bar graph for number ranges (intervals); the bars touch because the ranges touch.","sw.v_i":"A <b>spreadsheet</b> keeps the data in boxes (cells) in rows and columns, and can do the sums for you.","sw.pics":"Key: one {ic} = {k}. {N}: {v} ÷ {k} = {s} pictures{x}.","sw.pic1":"Key: one {ic} = {k}. {N}: {v} ÷ {k} = {s} picture{x}.","sw.picPart":"(a part picture shows the leftover)","sw.slice":"{N}'s slice: {v} ÷ {T} × 360 {eq} <b>{a}°</b>, which is {pc}% of the whole.","sw.tally":"{N}: {g} groups of five and {m} more = <b>{v}</b>.","sw.tally1":"{N}: {g} group of five and {m} more = <b>{v}</b>.","sw.climb":"The steepest climb is from {a} to {b}: up <b>{d}</b>.","sw.flat":"The line never goes up: every step stays level or falls.","sw.stack":"Class 8 has {a}, Class 9 has {b}. Girls make {pa}% of Class 8 and {pb}% of Class 9.","sw.hist":"Each bar covers a range {w} wide. The tallest is <b>{lo}–{hi}</b>: the most common range.","sw.sheet":"The total cell adds the column: {T}. A share cell divides: {v} ÷ {T} × 100 ≈ {pc}%.","sw.tall":"The tallest bar is <b>{big}</b> ({bv}). The shortest is {small} ({sv}).","sw.all":"All together: {sum} = <b>{T}</b>.","sw.allTemp":"(Adding temperatures has no real meaning; the average, {m} °C, does.)","sw.allBig":"{N} is the biggest part: {pc}%.","sw.try":"Try it: switch the chart type. The same numbers, drawn a different way.",
  "t1i":"A spreadsheet keeps the data in cells: B2 = {v1} for {n1}, B6 adds the column ({T}), and C2 = B2 ÷ B6 × 100 = {p1}%. The infographic below shows the same numbers as a headline and a 10 × 10 picture of the shares.",
  "c.vi":"🧾 spreadsheet + infographic",
  "c.cat":"item",
  "c.val":"value",
  "c.total":"total",
  "c.waffle":"1 square = 1%",
  "c.src":"source: class survey",
  "c.chk":"check: scale, units, source",
  "q8":"In a spreadsheet, cells B2 to B5 hold {list}. B6 = B2 + B3 + B4 + B5 and C{j} = B{j} ÷ B6 × 100. Find B6 and C{j}.",
  "a8":"B6 = {T}; C{j} = {p}%",
  "name":"Bar Graphs, Pictographs & Pie Charts",
  "fsub":"v = value, T = total · bar graph: height = value · pictograph: symbols = value ÷ key · pie chart: sector angle θ = value ÷ total × 360°",
  "idea":"The same data can be drawn three ways. Bars compare amounts, a pictograph uses a key so one symbol stands for several, and a pie chart shows each part as a share of the whole 360°.",
  "p.v":"chart type","p.a":"value 1","p.b":"value 2","p.c":"value 3","p.d":"value 4",
  "ex.fruits":"🍎 Class favourite fruits","ex.rain":"🌧️ Rainfall by month","ex.sports":"🏅 Sports day results","ex.budget":"🏠 Family budget",
  "fruits.c1":"mango","fruits.c2":"apple","fruits.c3":"banana","fruits.c4":"grapes",
  "rain.c1":"June","rain.c2":"July","rain.c3":"August","rain.c4":"September",
  "sports.c1":"Red house","sports.c2":"Blue house","sports.c3":"Green house","sports.c4":"Yellow house",
  "budget.c1":"food","budget.c2":"rent","budget.c3":"travel","budget.c4":"savings",
  "v.T":"total","v.big":"biggest","v.key":"key","v.pc":"share",
  "t1b":"Each bar's height shows its value: {n1} = {v1}. The tallest bar is {big} ({vb}).",
  "t1p":"Key: one {icon} = {k}. {n1} has {s1} symbols, so {s1} × {k} = {v1}.",
  "t1c":"The whole circle (360°) stands for the total {T}: {n1} gets {v1} ÷ {T} × 360° = {a1}°.",
  "t2":"Total = {T}. {big} is the biggest part: {pb} % of the whole.",
  "t3":"Ask: which chart suits this data best? Bars compare amounts, a pictograph is quick to read, a pie shows parts of one whole.",
  "t4.fruits":"Ask: how many more students chose {n1} than {n4}? ({d})",
  "t4.rain":"Real life: weather offices draw monthly rainfall as bars; the mean here is {mean} mm a month.",
  "t4.sports":"Ask: how many points is {n4} behind the leader? ({d2})",
  "t4.budget":"Real life: a pie chart shows at a glance that {n1} takes {p1} % of the family budget.",
  "q1":"From the chart on the board ({list}): find the total, the biggest group, and the pie-chart angle for {n1}.","s1b":"The biggest is {big} ({v})","a1":"total {T}, biggest {big}, angle {a}°",
  "q2":"In a pictograph one 🍎 = {k} apples. A row shows {s} symbols. How many apples is that?",
  "q2h":"In a pictograph one 🍎 = {k} apples. A row shows {s} and a half symbols. How many apples is that?",
  "q3":"A pie chart shows the favourite games of {N} students. One sector has an angle of {a}°. How many students chose that game?","s3a":"Students = angle ÷ 360° × total",
  "q4":"A bar graph shows {x} mm of rain in one month and {y} mm in the next. Find the difference and the total.","a4":"difference {d} mm, total {s} mm",
  "c.key":"key: {icon} = {k}","c.empty":"no data","c.mean":"mean: {m}","c.vb":"▮ bar graph","c.vp":"☺ pictograph","c.vc":"◔ pie chart",
  "t1t":"Tally: one stroke for each item, and every fifth stroke crosses the other four. {n1}: {g} groups of five and {rr} more = {v1}.",
  "t1l":"Line graph: the points are joined in order, so the slope of each piece shows the change. The biggest rise is from {sa} to {sb} ({dd}).",
  "t1s":"Stacked bar: the parts sit on top of each other, so the height of the whole bar is the total {T}. The 100 % bar shows each share: {n1} is {p1} %.",
  "t1s2":"Stacked bars: {g1} in the first group, {g2} in the second. In the 100 % bars, {n1} make {pa} % of the first group and {n3} make {pc2} % of the second.",
  "t1h":"Histogram: the bars touch because the class intervals (width {w}) touch. The tallest bar shows the modal class {cls}.",
  "t5":"Infographics mix pictures, numbers and charts; spreadsheets keep the same data in rows and columns. Always check the scale, the units and where the data came from.",
  "ex.pets":"🐶 Class pet survey (tally)","ex.temp":"🌡️ Temperature during a day","ex.classes":"👧 Boys and girls in two classes","ex.marks":"📝 Test marks in class intervals",
  "pets.c1":"dog","pets.c2":"cat","pets.c3":"fish","pets.c4":"rabbit","temp.c1":"6 am","temp.c2":"9 am","temp.c3":"noon","temp.c4":"3 pm",
  "classes.c1":"Class 8 boys","classes.c2":"Class 8 girls","classes.c3":"Class 9 boys","classes.c4":"Class 9 girls","classes.g1":"Class 8","classes.g2":"Class 9",
  "marks.c1":"0–25","marks.c2":"25–50","marks.c3":"50–75","marks.c4":"75–100","marks.ax":"marks (class intervals)",
  "t4.pets":"Tally marks make counting a survey quick. Ask: how many students answered in total? ({T})",
  "t4.temp":"A line graph suits data that change over time, like the temperature during a day: it rose fastest between {sa} and {sb}.",
  "t4.classes":"Ask: which class has a bigger share of girls? Compare the 100 % bars, not only the heights.",
  "t4.marks":"The modal class here is {cls}. A histogram is for grouped numbers; a bar graph is for separate categories, with gaps between the bars.",
  "q5":"A tally shows {g} groups of five strokes and {r} more strokes. What number is that?",
  "q6":"A line graph shows {a} °C at 9 am and {b} °C {h} hours later. Find the rise and the average rise per hour.","a6":"rise {d} °C, about {r} °C per hour",
  "q7":"A histogram of marks has class width {w} from 0 to {e}, with frequencies {f}. Find the number of students and the modal class.","s7":"Modal class = the tallest bar: {c} ({f} students)","a7":"{n} students, modal class {c}",
  "c.cat":"category","c.tally":"tally marks","c.freq":"frequency","c.five":"tally: 4 strokes + 1 across = 5","c.total":"total","c.pct":"100 % bars","c.cls":"class intervals",
  "c.vt":"|||| tally table","c.vl":"📈 line graph","c.vs":"▤ stacked bar graph","c.vh":"▙ histogram"
 },
 es:{
  "sw.intro":"{w}. {l}.","sw.w_fruits":"Frutas favoritas de una clase","sw.w_rain":"Lluvia de cada mes, en mm (milímetros)","sw.w_sports":"Puntos de cada equipo en el día deportivo","sw.w_budget":"Cómo gasta su dinero una familia cada mes","sw.w_pets":"Mascotas que tienen los estudiantes","sw.w_temp":"Temperatura a lo largo de un día, en °C","sw.w_classes":"Niños y niñas en dos clases","sw.w_marks":"Cuántos estudiantes sacaron notas en cada intervalo","sw.zero":"Todos los valores son 0, así que todavía no hay nada que dibujar.","sw.zeroTry":"Pruébalo: sube un control de valor.","sw.v_b":"Un <b>gráfico de barras</b> dibuja una barra por cada cosa; cuanto más alta la barra, mayor el número.","sw.v_p":"Un <b>pictograma</b> usa un dibujo para un número fijo de cosas (la <b>clave</b>), así caben los números grandes.","sw.v_c":"Un <b>gráfico circular</b> es un círculo cortado en porciones; cada porción muestra una parte del total. El círculo completo son 360° (grados).","sw.v_t":"Un <b>conteo con palitos</b> cuenta con rayas: una raya por cosa, y la 5.ª raya cruza las otras cuatro.","sw.v_l":"Un <b>gráfico de líneas</b> une los puntos en orden, así ves cómo cambia un valor con el tiempo.","sw.v_s":"Una <b>barra apilada</b> pone las partes una encima de otra, así la barra entera es el total.","sw.v_h":"Un <b>histograma</b> es un gráfico de barras para intervalos de números; las barras se tocan porque los intervalos se tocan.","sw.v_i":"Una <b>hoja de cálculo</b> guarda los datos en casillas (celdas) en filas y columnas, y puede hacer las cuentas por ti.","sw.pics":"Clave: un {ic} = {k}. {N}: {v} ÷ {k} = {s} dibujos{x}.","sw.pic1":"Clave: un {ic} = {k}. {N}: {v} ÷ {k} = {s} dibujo{x}.","sw.picPart":"(un trozo de dibujo muestra lo que sobra)","sw.slice":"Porción de {n}: {v} ÷ {T} × 360 {eq} <b>{a}°</b>, que es el {pc}% del total.","sw.tally":"{N}: {g} grupos de cinco y {m} más = <b>{v}</b>.","sw.tally1":"{N}: {g} grupo de cinco y {m} más = <b>{v}</b>.","sw.climb":"La subida más empinada va de {a} a {b}: sube <b>{d}</b>.","sw.flat":"La línea nunca sube: cada tramo se queda igual o baja.","sw.stack":"La clase 8 tiene {a} y la clase 9 tiene {b}. Las niñas son el {pa}% de la clase 8 y el {pb}% de la clase 9.","sw.hist":"Cada barra cubre un intervalo de {w} de ancho. La más alta es <b>{lo}–{hi}</b>: el intervalo más frecuente.","sw.sheet":"La celda del total suma la columna: {T}. Una celda de porcentaje divide: {v} ÷ {T} × 100 ≈ {pc}%.","sw.tall":"La barra más alta es <b>{big}</b> ({bv}). La más baja es {small} ({sv}).","sw.all":"Todo junto: {sum} = <b>{T}</b>.","sw.allTemp":"(Sumar temperaturas no tiene sentido real; el promedio, {m} °C, sí lo tiene.)","sw.allBig":"{N} es la parte más grande: {pc}%.","sw.try":"Pruébalo: cambia el tipo de gráfico. Los mismos números, dibujados de otra manera.",
  "t1i":"Una hoja de cálculo guarda los datos en celdas: B2 = {v1} para {n1}, B6 suma la columna ({T}) y C2 = B2 ÷ B6 × 100 = {p1}%. La infografía de abajo muestra los mismos números como titular y como un dibujo de 10 × 10 con las partes.",
  "c.vi":"🧾 hoja de cálculo + infografía",
  "c.cat":"elemento",
  "c.val":"valor",
  "c.total":"total",
  "c.waffle":"1 cuadro = 1%",
  "c.src":"fuente: encuesta de la clase",
  "c.chk":"revisa: escala, unidades, fuente",
  "q8":"En una hoja de cálculo, las celdas B2 a B5 tienen {list}. B6 = B2 + B3 + B4 + B5 y C{j} = B{j} ÷ B6 × 100. Halla B6 y C{j}.",
  "a8":"B6 = {T}; C{j} = {p}%",
  "name":"Gráficos de barras, pictogramas y gráficos circulares",
  "fsub":"v = valor, T = total · barras: altura = valor · pictograma: símbolos = valor ÷ clave · circular: ángulo del sector θ = valor ÷ total × 360°",
  "idea":"Los mismos datos se pueden dibujar de tres formas. Las barras comparan cantidades, el pictograma usa una clave para que un símbolo valga varios, y el gráfico circular muestra cada parte como fracción de los 360° del total.",
  "p.v":"tipo de gráfico","p.a":"valor 1","p.b":"valor 2","p.c":"valor 3","p.d":"valor 4",
  "ex.fruits":"🍎 Frutas favoritas de la clase","ex.rain":"🌧️ Lluvia por mes","ex.sports":"🏅 Resultados del día deportivo","ex.budget":"🏠 Presupuesto familiar",
  "fruits.c1":"mangos","fruits.c2":"manzanas","fruits.c3":"plátanos","fruits.c4":"uvas",
  "rain.c1":"junio","rain.c2":"julio","rain.c3":"agosto","rain.c4":"septiembre",
  "sports.c1":"Equipo rojo","sports.c2":"Equipo azul","sports.c3":"Equipo verde","sports.c4":"Equipo amarillo",
  "budget.c1":"comida","budget.c2":"alquiler","budget.c3":"transporte","budget.c4":"ahorro",
  "v.T":"total","v.big":"el mayor","v.key":"clave","v.pc":"porcentaje",
  "t1b":"La altura de cada barra muestra su valor: {n1} = {v1}. La barra más alta es {big} ({vb}).",
  "t1p":"Clave: un {icon} = {k}. {n1} tiene {s1} símbolos, así que {s1} × {k} = {v1}.",
  "t1c":"El círculo entero (360°) representa el total {T}: a {n1} le tocan {v1} ÷ {T} × 360° = {a1}°.",
  "t2":"Total = {T}. {big} es la parte mayor: {pb} % del total.",
  "t3":"Pregunta: ¿qué gráfico conviene más para estos datos? Las barras comparan, el pictograma se lee rápido y el circular muestra partes de un todo.",
  "t4.fruits":"Pregunta: ¿cuántos alumnos más eligieron {n1} que {n4}? ({d})",
  "t4.rain":"En la vida real: los servicios meteorológicos dibujan la lluvia mensual con barras; la media aquí es {mean} mm al mes.",
  "t4.sports":"Pregunta: ¿cuántos puntos le faltan a {n4} para alcanzar al líder? ({d2})",
  "t4.budget":"En la vida real: un gráfico circular muestra de un vistazo que {n1} se lleva el {p1} % del presupuesto familiar.",
  "q1":"Con el gráfico de la pizarra ({list}): halla el total, el grupo mayor y el ángulo de {n1} en un gráfico circular.","s1b":"El mayor es {big} ({v})","a1":"total {T}, mayor {big}, ángulo {a}°",
  "q2":"En un pictograma un 🍎 = {k} manzanas. Una fila muestra {s} símbolos. ¿Cuántas manzanas son?",
  "q2h":"En un pictograma un 🍎 = {k} manzanas. Una fila muestra {s} símbolos y medio. ¿Cuántas manzanas son?",
  "q3":"Un gráfico circular muestra los juegos favoritos de {N} alumnos. Un sector mide {a}°. ¿Cuántos alumnos eligieron ese juego?","s3a":"Alumnos = ángulo ÷ 360° × total",
  "q4":"Un gráfico de barras muestra {x} mm de lluvia en un mes y {y} mm en el siguiente. Halla la diferencia y el total.","a4":"diferencia {d} mm, total {s} mm",
  "c.key":"clave: {icon} = {k}","c.empty":"sin datos","c.mean":"media: {m}","c.vb":"▮ gráfico de barras","c.vp":"☺ pictograma","c.vc":"◔ gráfico circular",
  "t1t":"Conteo: un palito por cada dato, y cada quinto palito cruza los otros cuatro. {n1}: {g} grupos de cinco y {rr} más = {v1}.",
  "t1l":"Gráfico de líneas: los puntos se unen en orden, así la inclinación de cada tramo muestra el cambio. La mayor subida es de {sa} a {sb} ({dd}).",
  "t1s":"Barra apilada: las partes van una encima de otra, así la altura de toda la barra es el total {T}. La barra del 100 % muestra cada parte: {n1} es el {p1} %.",
  "t1s2":"Barras apiladas: {g1} en el primer grupo y {g2} en el segundo. En las barras del 100 %, {n1} son el {pa} % del primer grupo y {n3} el {pc2} % del segundo.",
  "t1h":"Histograma: las barras se tocan porque los intervalos de clase (ancho {w}) se tocan. La barra más alta muestra la clase modal {cls}.",
  "t5":"Las infografías mezclan imágenes, números y gráficos; las hojas de cálculo guardan los mismos datos en filas y columnas. Revisa siempre la escala, las unidades y de dónde salen los datos.",
  "ex.pets":"🐶 Encuesta de mascotas (conteo)","ex.temp":"🌡️ Temperatura durante un día","ex.classes":"👧 Niños y niñas en dos clases","ex.marks":"📝 Notas en intervalos de clase",
  "pets.c1":"perro","pets.c2":"gato","pets.c3":"pez","pets.c4":"conejo","temp.c1":"6 h","temp.c2":"9 h","temp.c3":"12 h","temp.c4":"15 h",
  "classes.c1":"8.º niños","classes.c2":"8.º niñas","classes.c3":"9.º niños","classes.c4":"9.º niñas","classes.g1":"8.º grado","classes.g2":"9.º grado",
  "marks.c1":"0–25","marks.c2":"25–50","marks.c3":"50–75","marks.c4":"75–100","marks.ax":"notas (intervalos de clase)",
  "t4.pets":"Las marcas de conteo agilizan una encuesta. Pregunta: ¿cuántos estudiantes respondieron en total? ({T})",
  "t4.temp":"Un gráfico de líneas sirve para datos que cambian con el tiempo, como la temperatura de un día: subió más rápido entre {sa} y {sb}.",
  "t4.classes":"Pregunta: ¿qué clase tiene mayor proporción de niñas? Compara las barras del 100 %, no solo las alturas.",
  "t4.marks":"La clase modal aquí es {cls}. Un histograma es para números agrupados; un gráfico de barras es para categorías separadas, con huecos entre barras.",
  "q5":"Un conteo muestra {g} grupos de cinco palitos y {r} palitos más. ¿Qué número es?",
  "q6":"Un gráfico de líneas muestra {a} °C a las 9 h y {b} °C {h} horas después. Halla la subida y la subida media por hora.","a6":"subida de {d} °C, unos {r} °C por hora",
  "q7":"Un histograma de notas tiene ancho de clase {w} de 0 a {e}, con frecuencias {f}. Halla el número de estudiantes y la clase modal.","s7":"Clase modal = la barra más alta: {c} ({f} estudiantes)","a7":"{n} estudiantes, clase modal {c}",
  "c.cat":"categoría","c.tally":"marcas de conteo","c.freq":"frecuencia","c.five":"conteo: 4 palitos + 1 cruzado = 5","c.total":"total","c.pct":"barras del 100 %","c.cls":"intervalos de clase",
  "c.vt":"|||| tabla de conteo","c.vl":"📈 gráfico de líneas","c.vs":"▤ barras apiladas","c.vh":"▙ histograma"
 },
 hi:{
  "sw.intro":"{w}। {l}।","sw.w_fruits":"एक कक्षा के पसंदीदा फल","sw.w_rain":"हर महीने की वर्षा, mm (मिलीमीटर) में","sw.w_sports":"खेल दिवस पर हर दल के अंक","sw.w_budget":"एक परिवार हर महीने अपना पैसा कैसे खर्च करता है","sw.w_pets":"विद्यार्थियों के पालतू जानवर","sw.w_temp":"एक दिन भर का तापमान, °C में","sw.w_classes":"दो कक्षाओं में लड़के और लड़कियाँ","sw.w_marks":"अंकों के हर अंतराल में कितने विद्यार्थी आए","sw.zero":"हर मान 0 है, इसलिए अभी बनाने को कुछ नहीं है।","sw.zeroTry":"करके देखो: किसी एक मान का स्लाइडर बढ़ाओ।","sw.v_b":"<b>दंड आलेख</b> हर चीज़ के लिए एक दंड बनाता है; दंड जितना ऊँचा, संख्या उतनी बड़ी।","sw.v_p":"<b>चित्रालेख</b> तय संख्या की चीज़ों के लिए एक चित्र लेता है (<b>कुंजी</b>), जिससे बड़ी संख्याएँ भी समा जाती हैं।","sw.v_c":"<b>पाई चार्ट</b> टुकड़ों में कटा एक वृत्त है; हर टुकड़ा पूरे का एक हिस्सा दिखाता है। पूरा वृत्त 360° (डिग्री) है।","sw.v_t":"<b>मिलान चिह्न</b> लकीरों से गिनते हैं: हर चीज़ के लिए एक लकीर, और 5वीं लकीर बाकी चारों को काटती है।","sw.v_l":"<b>रेखा आलेख</b> बिंदुओं को क्रम से जोड़ता है, जिससे दिखता है कि समय के साथ मान कैसे बदलता है।","sw.v_s":"<b>खड़ा जुड़ा दंड</b> हिस्सों को एक के ऊपर एक रखता है, इसलिए पूरा दंड कुल होता है।","sw.v_h":"<b>आयतचित्र</b> संख्याओं के अंतरालों के लिए दंड आलेख है; दंड आपस में सटे रहते हैं क्योंकि अंतराल सटे होते हैं।","sw.v_i":"<b>स्प्रेडशीट</b> आँकड़ों को पंक्तियों और स्तंभों के खानों (सेल) में रखती है, और जोड़ आपके लिए कर सकती है।","sw.pics":"कुंजी: एक {ic} = {k}। {N}: {v} ÷ {k} = {s} चित्र{x}।","sw.pic1":"कुंजी: एक {ic} = {k}। {N}: {v} ÷ {k} = {s} चित्र{x}।","sw.picPart":"(अधूरा चित्र बचा हुआ हिस्सा दिखाता है)","sw.slice":"{N} का टुकड़ा: {v} ÷ {T} × 360 {eq} <b>{a}°</b>, जो पूरे का {pc}% है।","sw.tally":"{N}: पाँच-पाँच के {g} समूह और {m} और = <b>{v}</b>।","sw.tally1":"{N}: पाँच का {g} समूह और {m} और = <b>{v}</b>।","sw.climb":"सबसे तेज़ चढ़ाई {a} से {b} तक है: <b>{d}</b> ऊपर।","sw.flat":"रेखा कभी ऊपर नहीं जाती: हर कदम बराबर रहता है या नीचे जाता है।","sw.stack":"कक्षा 8 में {a} हैं, कक्षा 9 में {b}। कक्षा 8 में लड़कियाँ {pa}% हैं और कक्षा 9 में {pb}%।","sw.hist":"हर दंड {w} चौड़ा अंतराल घेरता है। सबसे ऊँचा <b>{lo}–{hi}</b> है: सबसे आम अंतराल।","sw.sheet":"कुल वाला सेल स्तंभ को जोड़ता है: {T}। हिस्से वाला सेल भाग देता है: {v} ÷ {T} × 100 ≈ {pc}%।","sw.tall":"सबसे ऊँचा दंड <b>{big}</b> ({bv}) है। सबसे छोटा {small} ({sv}) है।","sw.all":"सब मिलाकर: {sum} = <b>{T}</b>।","sw.allTemp":"(तापमानों को जोड़ने का कोई असली अर्थ नहीं; उनके औसत, {m} °C, का अर्थ है।)","sw.allBig":"{N} सबसे बड़ा हिस्सा है: {pc}%।","sw.try":"करके देखो: चार्ट का प्रकार बदलो। वही संख्याएँ, दूसरे ढंग से बनी हुई।",
  "t1i":"स्प्रेडशीट आँकड़ों को खानों में रखती है: {n1} के लिए B2 = {v1}, B6 पूरे स्तंभ का योग ({T}) है, और C2 = B2 ÷ B6 × 100 = {p1}%। नीचे का इन्फोग्राफ़िक वही संख्याएँ एक मुख्य संख्या और 10 × 10 चित्र के रूप में दिखाता है।",
  "c.vi":"🧾 स्प्रेडशीट + इन्फोग्राफ़िक",
  "c.cat":"वस्तु",
  "c.val":"मान",
  "c.total":"कुल",
  "c.waffle":"1 खाना = 1%",
  "c.src":"स्रोत: कक्षा का सर्वे",
  "c.chk":"जाँचें: पैमाना, इकाई, स्रोत",
  "q8":"एक स्प्रेडशीट में खाने B2 से B5 में {list} हैं। B6 = B2 + B3 + B4 + B5 और C{j} = B{j} ÷ B6 × 100। B6 और C{j} ज्ञात कीजिए।",
  "a8":"B6 = {T}; C{j} = {p}%",
  "name":"दंड आलेख, चित्रालेख और पाई चार्ट",
  "fsub":"v = मान, T = कुल · दंड आलेख: ऊँचाई = मान · चित्रालेख: चिह्न = मान ÷ कुंजी · पाई चार्ट: त्रिज्यखंड का कोण θ = मान ÷ कुल × 360°",
  "idea":"एक ही आँकड़ों को तीन तरह से दिखाया जा सकता है। दंड मात्राओं की तुलना करते हैं, चित्रालेख में कुंजी से एक चिह्न कई के बराबर होता है, और पाई चार्ट हर भाग को पूरे 360° का हिस्सा दिखाता है।",
  "p.v":"आलेख का प्रकार","p.a":"मान 1","p.b":"मान 2","p.c":"मान 3","p.d":"मान 4",
  "ex.fruits":"🍎 कक्षा के पसंदीदा फल","ex.rain":"🌧️ महीनेवार वर्षा","ex.sports":"🏅 खेल दिवस के परिणाम","ex.budget":"🏠 परिवार का बजट",
  "fruits.c1":"आम","fruits.c2":"सेब","fruits.c3":"केला","fruits.c4":"अंगूर",
  "rain.c1":"जून","rain.c2":"जुलाई","rain.c3":"अगस्त","rain.c4":"सितंबर",
  "sports.c1":"लाल सदन","sports.c2":"नीला सदन","sports.c3":"हरा सदन","sports.c4":"पीला सदन",
  "budget.c1":"भोजन","budget.c2":"किराया","budget.c3":"यात्रा","budget.c4":"बचत",
  "v.T":"कुल","v.big":"सबसे बड़ा","v.key":"कुंजी","v.pc":"हिस्सा",
  "t1b":"हर दंड की ऊँचाई उसका मान दिखाती है: {n1} = {v1}। सबसे ऊँचा दंड {big} ({vb}) है।",
  "t1p":"कुंजी: एक {icon} = {k}। {n1} के {s1} चिह्न हैं, इसलिए {s1} × {k} = {v1}।",
  "t1c":"पूरा वृत्त (360°) कुल {T} को दिखाता है: {n1} को {v1} ÷ {T} × 360° = {a1}° मिलता है।",
  "t2":"कुल = {T}। {big} सबसे बड़ा भाग है: पूरे का {pb} %।",
  "t3":"पूछिए: इन आँकड़ों के लिए कौन-सा आलेख सबसे अच्छा है? दंड तुलना करते हैं, चित्रालेख जल्दी पढ़ा जाता है, पाई चार्ट एक पूरे के भाग दिखाता है।",
  "t4.fruits":"पूछिए: {n1} चुनने वाले छात्र {n4} से कितने अधिक हैं? ({d})",
  "t4.rain":"वास्तविक जीवन: मौसम विभाग महीनेवार वर्षा दंड आलेख में दिखाता है; यहाँ माध्य {mean} mm प्रति माह है।",
  "t4.sports":"पूछिए: {n4} सबसे आगे वाले से कितने अंक पीछे है? ({d2})",
  "t4.budget":"वास्तविक जीवन: पाई चार्ट एक नज़र में दिखाता है कि {n1} पर परिवार के बजट का {p1} % जाता है।",
  "q1":"बोर्ड के आलेख से ({list}): कुल, सबसे बड़ा समूह और पाई चार्ट में {n1} का कोण ज्ञात कीजिए।","s1b":"सबसे बड़ा {big} ({v}) है","a1":"कुल {T}, सबसे बड़ा {big}, कोण {a}°",
  "q2":"एक चित्रालेख में एक 🍎 = {k} सेब। एक पंक्ति में {s} चिह्न हैं। कितने सेब हुए?",
  "q2h":"एक चित्रालेख में एक 🍎 = {k} सेब। एक पंक्ति में {s} और आधा चिह्न हैं। कितने सेब हुए?",
  "q3":"एक पाई चार्ट {N} छात्रों के पसंदीदा खेल दिखाता है। एक त्रिज्यखंड का कोण {a}° है। कितने छात्रों ने वह खेल चुना?","s3a":"छात्र = कोण ÷ 360° × कुल",
  "q4":"एक दंड आलेख एक महीने में {x} mm और अगले महीने {y} mm वर्षा दिखाता है। अंतर और कुल ज्ञात कीजिए।","a4":"अंतर {d} mm, कुल {s} mm",
  "c.key":"कुंजी: {icon} = {k}","c.empty":"कोई आँकड़ा नहीं","c.mean":"माध्य: {m}","c.vb":"▮ दंड आलेख","c.vp":"☺ चित्रालेख","c.vc":"◔ पाई चार्ट",
  "t1t":"मिलान चिह्न: हर वस्तु के लिए एक रेखा, और हर पाँचवीं रेखा बाकी चार को काटती है। {n1}: पाँच के {g} समूह और {rr} और = {v1}।",
  "t1l":"रेखा आलेख: बिंदु क्रम से जोड़े जाते हैं, इसलिए हर टुकड़े का ढाल परिवर्तन दिखाता है। सबसे बड़ी वृद्धि {sa} से {sb} तक है ({dd})।",
  "t1s":"खंडित दंड: भाग एक के ऊपर एक रखे हैं, इसलिए पूरे दंड की ऊँचाई कुल {T} है। 100 % दंड हर भाग का हिस्सा दिखाता है: {n1} = {p1} %।",
  "t1s2":"खंडित दंड: पहले समूह में {g1}, दूसरे में {g2}। 100 % दंडों में {n1} पहले समूह का {pa} % और {n3} दूसरे का {pc2} % हैं।",
  "t1h":"आयतचित्र: वर्ग अंतराल (चौड़ाई {w}) जुड़े हैं, इसलिए दंड भी जुड़े हैं। सबसे ऊँचा दंड बहुलक वर्ग {cls} दिखाता है।",
  "t5":"इन्फ़ोग्राफ़िक चित्र, संख्याएँ और आलेख मिलाते हैं; स्प्रेडशीट वही आँकड़े पंक्तियों और स्तंभों में रखती है। हमेशा पैमाना, इकाइयाँ और आँकड़ों का स्रोत जाँचिए।",
  "ex.pets":"🐶 कक्षा का पालतू जानवर सर्वेक्षण (मिलान चिह्न)","ex.temp":"🌡️ दिन भर का तापमान","ex.classes":"👧 दो कक्षाओं में लड़के और लड़कियाँ","ex.marks":"📝 वर्ग अंतरालों में अंक",
  "pets.c1":"कुत्ता","pets.c2":"बिल्ली","pets.c3":"मछली","pets.c4":"खरगोश","temp.c1":"सुबह 6","temp.c2":"सुबह 9","temp.c3":"दोपहर 12","temp.c4":"दोपहर 3",
  "classes.c1":"कक्षा 8 लड़के","classes.c2":"कक्षा 8 लड़कियाँ","classes.c3":"कक्षा 9 लड़के","classes.c4":"कक्षा 9 लड़कियाँ","classes.g1":"कक्षा 8","classes.g2":"कक्षा 9",
  "marks.c1":"0–25","marks.c2":"25–50","marks.c3":"50–75","marks.c4":"75–100","marks.ax":"अंक (वर्ग अंतराल)",
  "t4.pets":"मिलान चिह्नों से सर्वेक्षण की गिनती जल्दी होती है। पूछिए: कुल कितने विद्यार्थियों ने उत्तर दिया? ({T})",
  "t4.temp":"समय के साथ बदलने वाले आँकड़ों, जैसे दिन भर के तापमान, के लिए रेखा आलेख ठीक है: यह {sa} और {sb} के बीच सबसे तेज़ बढ़ा।",
  "t4.classes":"पूछिए: किस कक्षा में लड़कियों का हिस्सा अधिक है? केवल ऊँचाई नहीं, 100 % दंडों की तुलना कीजिए।",
  "t4.marks":"यहाँ बहुलक वर्ग {cls} है। आयतचित्र वर्गीकृत संख्याओं के लिए है; दंड आलेख अलग-अलग श्रेणियों के लिए, जिसमें दंडों के बीच जगह होती है।",
  "q5":"मिलान चिह्नों में पाँच रेखाओं के {g} समूह और {r} और रेखाएँ हैं। यह कौन-सी संख्या है?",
  "q6":"एक रेखा आलेख सुबह 9 बजे {a} °C और {h} घंटे बाद {b} °C दिखाता है। वृद्धि और प्रति घंटा औसत वृद्धि ज्ञात कीजिए।","a6":"वृद्धि {d} °C, लगभग {r} °C प्रति घंटा",
  "q7":"अंकों के एक आयतचित्र में 0 से {e} तक वर्ग चौड़ाई {w} है, बारंबारताएँ {f} हैं। विद्यार्थियों की संख्या और बहुलक वर्ग ज्ञात कीजिए।","s7":"बहुलक वर्ग = सबसे ऊँचा दंड: {c} ({f} विद्यार्थी)","a7":"{n} विद्यार्थी, बहुलक वर्ग {c}",
  "c.cat":"श्रेणी","c.tally":"मिलान चिह्न","c.freq":"बारंबारता","c.five":"मिलान: 4 रेखाएँ + 1 तिरछी = 5","c.total":"कुल","c.pct":"100 % दंड","c.cls":"वर्ग अंतराल",
  "c.vt":"|||| मिलान सारणी","c.vl":"📈 रेखा आलेख","c.vs":"▤ खंडित दंड आलेख","c.vh":"▙ आयतचित्र"
 },
 te:{
  "sw.intro":"{w}. {l}.","sw.w_fruits":"ఒక తరగతికి ఇష్టమైన పండ్లు","sw.w_rain":"ప్రతి నెల వర్షం, mm (మిల్లీమీటర్లు) లో","sw.w_sports":"క్రీడా దినోత్సవంలో ప్రతి జట్టుకు పాయింట్లు","sw.w_budget":"ఒక కుటుంబం ప్రతి నెల తన డబ్బు ఎలా ఖర్చు చేస్తుంది","sw.w_pets":"విద్యార్థుల పెంపుడు జంతువులు","sw.w_temp":"ఒక రోజంతా ఉష్ణోగ్రత, °C లో","sw.w_classes":"రెండు తరగతుల్లో బాలురు, బాలికలు","sw.w_marks":"ప్రతి మార్కుల అంతరంలో ఎంతమంది విద్యార్థులు","sw.zero":"ప్రతి విలువా 0, కాబట్టి ఇంకా గీయడానికి ఏమీ లేదు.","sw.zeroTry":"ప్రయత్నించండి: ఏదైనా ఒక విలువ స్లైడర్‌ను పెంచండి.","sw.v_b":"<b>కమ్మీ రేఖాచిత్రం</b> ప్రతి అంశానికి ఒక కమ్మీ గీస్తుంది; కమ్మీ ఎంత ఎత్తైతే సంఖ్య అంత పెద్దది.","sw.v_p":"<b>చిత్ర రేఖాచిత్రం</b> నిర్ణీత సంఖ్యలో వస్తువులకు ఒక బొమ్మ వాడుతుంది (<b>సూచిక</b>), అందుకే పెద్ద సంఖ్యలూ పడతాయి.","sw.v_c":"<b>వృత్త రేఖాచిత్రం</b> ముక్కలుగా కోసిన వృత్తం; ప్రతి ముక్క మొత్తంలో ఒక వాటాను చూపిస్తుంది. పూర్తి వృత్తం 360° (డిగ్రీలు).","sw.v_t":"<b>గణన గుర్తులు</b> గీతలతో లెక్కిస్తాయి: ప్రతి అంశానికి ఒక గీత, 5వ గీత మిగతా నాలుగింటినీ అడ్డంగా కొడుతుంది.","sw.v_l":"<b>రేఖా చిత్రం</b> బిందువులను క్రమంగా కలుపుతుంది, దాంతో కాలంతో పాటు విలువ ఎలా మారుతుందో కనిపిస్తుంది.","sw.v_s":"<b>పేర్చిన కమ్మీ</b> భాగాలను ఒకదానిపై ఒకటి పేరుస్తుంది, కాబట్టి మొత్తం కమ్మీయే మొత్తం విలువ.","sw.v_h":"<b>సోపాన రేఖాచిత్రం</b> సంఖ్యల అంతరాలకు కమ్మీ రేఖాచిత్రం; అంతరాలు ఆనుకుని ఉంటాయి కాబట్టి కమ్మీలూ ఆనుకుని ఉంటాయి.","sw.v_i":"<b>స్ప్రెడ్‌షీట్</b> దత్తాంశాన్ని అడ్డు వరుసలు, నిలువు వరుసల్లోని గళ్లలో (సెల్స్) ఉంచుతుంది, కూడికలు మీ కోసం చేయగలదు.","sw.pics":"సూచిక: ఒక {ic} = {k}. {N}: {v} ÷ {k} = {s} బొమ్మలు{x}.","sw.pic1":"సూచిక: ఒక {ic} = {k}. {N}: {v} ÷ {k} = {s} బొమ్మ{x}.","sw.picPart":"(అసంపూర్ణ బొమ్మ మిగిలినదాన్ని చూపిస్తుంది)","sw.slice":"ముక్క: {N}. {v} ÷ {T} × 360 {eq} <b>{a}°</b>, అంటే మొత్తంలో {pc}%.","sw.tally":"{N}: ఐదేసి ఉన్న గుంపులు {g}, ఇంకా {m} = <b>{v}</b>.","sw.tally1":"{N}: ఐదు ఉన్న గుంపు {g}, ఇంకా {m} = <b>{v}</b>.","sw.climb":"అత్యంత నిటారైన పెరుగుదల: {a} → {b}, <b>{d}</b> పెరిగింది.","sw.flat":"రేఖ ఎప్పుడూ పైకి వెళ్ళదు: ప్రతి అడుగూ సమంగా ఉంటుంది లేదా తగ్గుతుంది.","sw.stack":"తరగతి 8 లో {a}, తరగతి 9 లో {b}. బాలికలు తరగతి 8 లో {pa}%, తరగతి 9 లో {pb}%.","sw.hist":"ప్రతి కమ్మీ {w} వెడల్పు ఉన్న అంతరాన్ని కవర్ చేస్తుంది. అత్యంత ఎత్తైనది <b>{lo}–{hi}</b>: ఎక్కువగా వచ్చే అంతరం.","sw.sheet":"మొత్తం గడి నిలువు వరుసను కూడుతుంది: {T}. వాటా గడి భాగిస్తుంది: {v} ÷ {T} × 100 ≈ {pc}%.","sw.tall":"అత్యంత ఎత్తైన కమ్మీ: <b>{big}</b> ({bv}). అత్యంత పొట్టిది: {small} ({sv}).","sw.all":"అన్నీ కలిపి: {sum} = <b>{T}</b>.","sw.allTemp":"(ఉష్ణోగ్రతలను కలపడానికి నిజమైన అర్థం లేదు; వాటి సగటు {m} °C కు అర్థం ఉంది.)","sw.allBig":"అతి పెద్ద భాగం: {N}, {pc}%.","sw.try":"ప్రయత్నించండి: చిత్రం రకాన్ని మార్చండి. అవే సంఖ్యలు, వేరే విధంగా గీసినవి.",
  "t1i":"స్ప్రెడ్‌షీట్ దత్తాంశాన్ని గడుల్లో ఉంచుతుంది: {n1} కు B2 = {v1}, B6 నిలువు వరుస మొత్తం ({T}), C2 = B2 ÷ B6 × 100 = {p1}%. కింది ఇన్ఫోగ్రాఫిక్ అవే సంఖ్యలను ముఖ్య సంఖ్యగా, 10 × 10 చిత్రంగా చూపుతుంది.",
  "c.vi":"🧾 స్ప్రెడ్‌షీట్ + ఇన్ఫోగ్రాఫిక్",
  "c.cat":"అంశం",
  "c.val":"విలువ",
  "c.total":"మొత్తం",
  "c.waffle":"1 గడి = 1%",
  "c.src":"మూలం: తరగతి సర్వే",
  "c.chk":"చూడండి: స్కేలు, ప్రమాణం, మూలం",
  "q8":"ఒక స్ప్రెడ్‌షీట్‌లో B2 నుండి B5 గడుల్లో {list} ఉన్నాయి. B6 = B2 + B3 + B4 + B5, C{j} = B{j} ÷ B6 × 100. B6, C{j} కనుగొనండి.",
  "a8":"B6 = {T}; C{j} = {p}%",
  "name":"కమ్మీ రేఖాచిత్రాలు, చిత్ర రేఖాచిత్రాలు, వృత్త రేఖాచిత్రాలు",
  "fsub":"v = విలువ, T = మొత్తం · కమ్మీ రేఖాచిత్రం: ఎత్తు = విలువ · చిత్ర రేఖాచిత్రం: గుర్తులు = విలువ ÷ సూచిక · వృత్త రేఖాచిత్రం: సెక్టారు కోణం θ = విలువ ÷ మొత్తం × 360°",
  "idea":"ఒకే దత్తాంశాన్ని మూడు విధాలుగా చూపవచ్చు. కమ్మీలు పరిమాణాలను పోలుస్తాయి, చిత్ర రేఖాచిత్రంలో సూచిక వల్ల ఒక గుర్తు చాలా వాటికి సమానం, వృత్త రేఖాచిత్రం ప్రతి భాగాన్ని మొత్తం 360° లో వాటాగా చూపుతుంది.",
  "p.v":"రేఖాచిత్ర రకం","p.a":"విలువ 1","p.b":"విలువ 2","p.c":"విలువ 3","p.d":"విలువ 4",
  "ex.fruits":"🍎 తరగతికి ఇష్టమైన పండ్లు","ex.rain":"🌧️ నెలవారీ వర్షపాతం","ex.sports":"🏅 క్రీడా దినోత్సవ ఫలితాలు","ex.budget":"🏠 కుటుంబ బడ్జెట్",
  "fruits.c1":"మామిడి","fruits.c2":"ఆపిల్","fruits.c3":"అరటి","fruits.c4":"ద్రాక్ష",
  "rain.c1":"జూన్","rain.c2":"జూలై","rain.c3":"ఆగస్టు","rain.c4":"సెప్టెంబర్",
  "sports.c1":"ఎరుపు జట్టు","sports.c2":"నీలం జట్టు","sports.c3":"ఆకుపచ్చ జట్టు","sports.c4":"పసుపు జట్టు",
  "budget.c1":"ఆహారం","budget.c2":"అద్దె","budget.c3":"ప్రయాణం","budget.c4":"పొదుపు",
  "v.T":"మొత్తం","v.big":"అతి పెద్దది","v.key":"సూచిక","v.pc":"వాటా",
  "t1b":"ప్రతి కమ్మీ ఎత్తు దాని విలువను చూపుతుంది: {n1} = {v1}. అతి ఎత్తైన కమ్మీ {big} ({vb}).",
  "t1p":"సూచిక: ఒక {icon} = {k}. {n1} కు {s1} గుర్తులు ఉన్నాయి, కాబట్టి {s1} × {k} = {v1}.",
  "t1c":"మొత్తం వృత్తం (360°) మొత్తం {T} ను సూచిస్తుంది: {n1} కు {v1} ÷ {T} × 360° = {a1}° వస్తుంది.",
  "t2":"మొత్తం = {T}. {big} అతి పెద్ద భాగం: మొత్తంలో {pb} %.",
  "t3":"అడగండి: ఈ దత్తాంశానికి ఏ రేఖాచిత్రం బాగుంటుంది? కమ్మీలు పోలుస్తాయి, చిత్ర రేఖాచిత్రం త్వరగా చదవొచ్చు, వృత్తం ఒక మొత్తంలోని భాగాలను చూపుతుంది.",
  "t4.fruits":"అడగండి: {n4} కంటే {n1} ఎంచుకున్న విద్యార్థులు ఎంత మంది ఎక్కువ? ({d})",
  "t4.rain":"నిజ జీవితంలో: వాతావరణ శాఖ నెలవారీ వర్షపాతాన్ని కమ్మీలతో చూపుతుంది; ఇక్కడ సగటు నెలకు {mean} mm.",
  "t4.sports":"అడగండి: {n4} ముందున్న జట్టు కంటే ఎన్ని పాయింట్లు వెనుక ఉంది? ({d2})",
  "t4.budget":"నిజ జీవితంలో: కుటుంబ బడ్జెట్‌లో {n1} కు {p1} % పోతుందని వృత్త రేఖాచిత్రం ఒక్క చూపులో చూపుతుంది.",
  "q1":"బోర్డుపై రేఖాచిత్రం నుండి ({list}): మొత్తం, అతి పెద్ద సమూహం, వృత్త రేఖాచిత్రంలో {n1} కోణం కనుగొనండి.","s1b":"అతి పెద్దది {big} ({v})","a1":"మొత్తం {T}, అతి పెద్దది {big}, కోణం {a}°",
  "q2":"ఒక చిత్ర రేఖాచిత్రంలో ఒక 🍎 = {k} ఆపిల్స్. ఒక వరుసలో {s} గుర్తులు ఉన్నాయి. ఎన్ని ఆపిల్స్?",
  "q2h":"ఒక చిత్ర రేఖాచిత్రంలో ఒక 🍎 = {k} ఆపిల్స్. ఒక వరుసలో {s}న్నర గుర్తులు ఉన్నాయి. ఎన్ని ఆపిల్స్?",
  "q3":"ఒక వృత్త రేఖాచిత్రం {N} విద్యార్థుల ఇష్టమైన ఆటలను చూపుతుంది. ఒక సెక్టారు కోణం {a}°. ఆ ఆటను ఎంత మంది ఎంచుకున్నారు?","s3a":"విద్యార్థులు = కోణం ÷ 360° × మొత్తం",
  "q4":"ఒక కమ్మీ రేఖాచిత్రం ఒక నెలలో {x} mm, తర్వాతి నెలలో {y} mm వర్షం చూపుతుంది. తేడా, మొత్తం కనుగొనండి.","a4":"తేడా {d} mm, మొత్తం {s} mm",
  "c.key":"సూచిక: {icon} = {k}","c.empty":"దత్తాంశం లేదు","c.mean":"సగటు: {m}","c.vb":"▮ కమ్మీ రేఖాచిత్రం","c.vp":"☺ చిత్ర రేఖాచిత్రం","c.vc":"◔ వృత్త రేఖాచిత్రం",
  "t1t":"గణన గుర్తులు: ప్రతి అంశానికి ఒక గీత, ప్రతి ఐదో గీత మిగతా నాలుగింటిని అడ్డంగా కోస్తుంది. {n1}: ఐదేసి {g} గుంపులు, ఇంకా {rr} = {v1}.",
  "t1l":"రేఖా చిత్రం: బిందువులను క్రమంలో కలుపుతాం, కాబట్టి ప్రతి ముక్క వాలు మార్పును చూపుతుంది. అత్యధిక పెరుగుదల {sa} నుండి {sb} వరకు ({dd}).",
  "t1s":"పేర్చిన కమ్మీ: భాగాలు ఒకదానిపై ఒకటి ఉంటాయి, కాబట్టి మొత్తం కమ్మీ ఎత్తే మొత్తం {T}. 100 % కమ్మీ ప్రతి భాగం వాటాను చూపుతుంది: {n1} = {p1} %.",
  "t1s2":"పేర్చిన కమ్మీలు: మొదటి సమూహంలో {g1}, రెండో దానిలో {g2}. 100 % కమ్మీల్లో {n1} మొదటి సమూహంలో {pa} %, {n3} రెండో దానిలో {pc2} %.",
  "t1h":"సోపాన చిత్రం: తరగతి అంతరాలు (వెడల్పు {w}) ఆనుకొని ఉంటాయి కాబట్టి కమ్మీలూ ఆనుకొని ఉంటాయి. ఎత్తైన కమ్మీ బాహుళక తరగతి {cls} ని చూపుతుంది.",
  "t5":"ఇన్ఫోగ్రాఫిక్‌లు చిత్రాలు, సంఖ్యలు, రేఖాచిత్రాలను కలుపుతాయి; స్ప్రెడ్‌షీట్‌లు అదే దత్తాంశాన్ని అడ్డు, నిలువు వరుసల్లో ఉంచుతాయి. స్కేలు, ప్రమాణాలు, దత్తాంశ మూలం ఎప్పుడూ చూడండి.",
  "ex.pets":"🐶 తరగతి పెంపుడు జంతువుల సర్వే (గణన గుర్తులు)","ex.temp":"🌡️ రోజంతా ఉష్ణోగ్రత","ex.classes":"👧 రెండు తరగతుల్లో బాలురు, బాలికలు","ex.marks":"📝 తరగతి అంతరాల్లో మార్కులు",
  "pets.c1":"కుక్క","pets.c2":"పిల్లి","pets.c3":"చేప","pets.c4":"కుందేలు","temp.c1":"ఉదయం 6","temp.c2":"ఉదయం 9","temp.c3":"మధ్యాహ్నం 12","temp.c4":"మధ్యాహ్నం 3",
  "classes.c1":"8వ తరగతి బాలురు","classes.c2":"8వ తరగతి బాలికలు","classes.c3":"9వ తరగతి బాలురు","classes.c4":"9వ తరగతి బాలికలు","classes.g1":"8వ తరగతి","classes.g2":"9వ తరగతి",
  "marks.c1":"0–25","marks.c2":"25–50","marks.c3":"50–75","marks.c4":"75–100","marks.ax":"మార్కులు (తరగతి అంతరాలు)",
  "t4.pets":"గణన గుర్తులతో సర్వే లెక్కింపు వేగంగా జరుగుతుంది. అడగండి: మొత్తం ఎంతమంది విద్యార్థులు జవాబిచ్చారు? ({T})",
  "t4.temp":"రోజంతా ఉష్ణోగ్రత లాగా కాలంతో మారే దత్తాంశానికి రేఖా చిత్రం సరిపోతుంది: {sa}, {sb} మధ్య అత్యంత వేగంగా పెరిగింది.",
  "t4.classes":"అడగండి: ఏ తరగతిలో బాలికల వాటా ఎక్కువ? ఎత్తులు మాత్రమే కాదు, 100 % కమ్మీలను పోల్చండి.",
  "t4.marks":"ఇక్కడ బాహుళక తరగతి {cls}. సోపాన చిత్రం వర్గీకృత సంఖ్యలకు; కమ్మీ రేఖాచిత్రం వేర్వేరు వర్గాలకు, కమ్మీల మధ్య ఖాళీతో.",
  "q5":"గణన గుర్తుల్లో ఐదేసి గీతల {g} గుంపులు, ఇంకా {r} గీతలు ఉన్నాయి. ఆ సంఖ్య ఎంత?",
  "q6":"ఒక రేఖా చిత్రం ఉదయం 9 కి {a} °C, {h} గంటల తర్వాత {b} °C చూపుతుంది. పెరుగుదల, గంటకు సగటు పెరుగుదల కనుగొనండి.","a6":"పెరుగుదల {d} °C, గంటకు దాదాపు {r} °C",
  "q7":"మార్కుల సోపాన చిత్రంలో 0 నుండి {e} వరకు తరగతి వెడల్పు {w}, పౌనఃపున్యాలు {f}. విద్యార్థుల సంఖ్య, బాహుళక తరగతి కనుగొనండి.","s7":"బాహుళక తరగతి = ఎత్తైన కమ్మీ: {c} ({f} మంది)","a7":"{n} మంది, బాహుళక తరగతి {c}",
  "c.cat":"వర్గం","c.tally":"గణన గుర్తులు","c.freq":"పౌనఃపున్యం","c.five":"గణన: 4 గీతలు + 1 అడ్డం = 5","c.total":"మొత్తం","c.pct":"100 % కమ్మీలు","c.cls":"తరగతి అంతరాలు",
  "c.vt":"|||| గణన పట్టిక","c.vl":"📈 రేఖా చిత్రం","c.vs":"▤ పేర్చిన కమ్మీ రేఖాచిత్రం","c.vh":"▙ సోపాన చిత్రం"
 },
 ta:{
  "sw.intro":"{w}. {l}.","sw.w_fruits":"ஒரு வகுப்பின் விருப்பப் பழங்கள்","sw.w_rain":"ஒவ்வொரு மாத மழை, mm (மில்லிமீட்டர்) இல்","sw.w_sports":"விளையாட்டு நாளில் ஒவ்வோர் அணிக்கும் புள்ளிகள்","sw.w_budget":"ஒரு குடும்பம் ஒவ்வொரு மாதமும் தன் பணத்தை எப்படிச் செலவிடுகிறது","sw.w_pets":"மாணவர்களின் செல்லப்பிராணிகள்","sw.w_temp":"ஒரு நாள் முழுவதும் வெப்பநிலை, °C இல்","sw.w_classes":"இரண்டு வகுப்புகளில் சிறுவர், சிறுமியர்","sw.w_marks":"ஒவ்வொரு மதிப்பெண் இடைவெளியிலும் எத்தனை மாணவர்கள்","sw.zero":"ஒவ்வொரு மதிப்பும் 0, எனவே வரைய இன்னும் எதுவும் இல்லை.","sw.zeroTry":"முயன்று பாருங்கள்: ஏதாவது ஒரு மதிப்பு நகர்த்தியை உயர்த்துங்கள்.","sw.v_b":"<b>பட்டை வரைபடம்</b> ஒவ்வொரு பொருளுக்கும் ஒரு பட்டை வரைகிறது; பட்டை எவ்வளவு உயரமோ எண் அவ்வளவு பெரியது.","sw.v_p":"<b>பட விளக்கப்படம்</b> ஒரு குறிப்பிட்ட எண்ணிக்கைப் பொருள்களுக்கு ஒரு படத்தைப் பயன்படுத்துகிறது (<b>குறிப்பு</b>), எனவே பெரிய எண்களும் பொருந்தும்.","sw.v_c":"<b>வட்ட வரைபடம்</b> துண்டுகளாக வெட்டப்பட்ட வட்டம்; ஒவ்வொரு துண்டும் முழுமையின் ஒரு பங்கைக் காட்டுகிறது. முழு வட்டம் 360° (பாகைகள்).","sw.v_t":"<b>நேர்க்கோட்டுக் குறிகள்</b> கோடுகளால் எண்ணுகின்றன: ஒவ்வொரு பொருளுக்கும் ஒரு கோடு, 5ஆவது கோடு மற்ற நான்கையும் குறுக்காக வெட்டுகிறது.","sw.v_l":"<b>கோட்டு வரைபடம்</b> புள்ளிகளை வரிசையாக இணைக்கிறது, எனவே காலப்போக்கில் ஒரு மதிப்பு எப்படி மாறுகிறது எனத் தெரிகிறது.","sw.v_s":"<b>அடுக்குப் பட்டை</b> பகுதிகளை ஒன்றன் மேல் ஒன்றாக அடுக்குகிறது, எனவே முழுப் பட்டையே மொத்தம்.","sw.v_h":"<b>செவ்வக வரைபடம்</b> எண் இடைவெளிகளுக்கான பட்டை வரைபடம்; இடைவெளிகள் ஒட்டியிருப்பதால் பட்டைகளும் ஒட்டியிருக்கின்றன.","sw.v_i":"<b>விரிதாள்</b> தரவுகளை நிரைகள், நிரல்களில் உள்ள கட்டங்களில் (கலங்கள்) வைக்கிறது, கூட்டல்களை உங்களுக்காகச் செய்யும்.","sw.pics":"குறிப்பு: ஒரு {ic} = {k}. {N}: {v} ÷ {k} = {s} படங்கள்{x}.","sw.pic1":"குறிப்பு: ஒரு {ic} = {k}. {N}: {v} ÷ {k} = {s} படம்{x}.","sw.picPart":"(முழுமையில்லாத படம் மீதியைக் காட்டுகிறது)","sw.slice":"துண்டு: {N}. {v} ÷ {T} × 360 {eq} <b>{a}°</b>, அதாவது முழுமையில் {pc}%.","sw.tally":"{N}: ஐந்து ஐந்தாக உள்ள குழுக்கள் {g}, மேலும் {m} = <b>{v}</b>.","sw.tally1":"{N}: ஐந்து உள்ள குழு {g}, மேலும் {m} = <b>{v}</b>.","sw.climb":"மிகச் செங்குத்தான ஏற்றம்: {a} → {b}, <b>{d}</b> ஏற்றம்.","sw.flat":"கோடு ஒருபோதும் மேலே போவதில்லை: ஒவ்வொரு படியும் சமமாக இருக்கிறது அல்லது இறங்குகிறது.","sw.stack":"வகுப்பு 8 இல் {a}, வகுப்பு 9 இல் {b}. சிறுமியர் வகுப்பு 8 இல் {pa}%, வகுப்பு 9 இல் {pb}%.","sw.hist":"ஒவ்வொரு பட்டையும் {w} அகல இடைவெளியை உள்ளடக்குகிறது. மிக உயரமானது <b>{lo}–{hi}</b>: அதிகம் வரும் இடைவெளி.","sw.sheet":"மொத்தக் கலம் நிரலைக் கூட்டுகிறது: {T}. பங்குக் கலம் வகுக்கிறது: {v} ÷ {T} × 100 ≈ {pc}%.","sw.tall":"மிக உயரமான பட்டை: <b>{big}</b> ({bv}). மிகக் குட்டையானது: {small} ({sv}).","sw.all":"எல்லாம் சேர்த்து: {sum} = <b>{T}</b>.","sw.allTemp":"(வெப்பநிலைகளைக் கூட்டுவதில் உண்மையான பொருள் இல்லை; அவற்றின் சராசரி {m} °C க்குப் பொருள் உண்டு.)","sw.allBig":"மிகப் பெரிய பங்கு: {N}, {pc}%.","sw.try":"முயன்று பாருங்கள்: வரைபட வகையை மாற்றுங்கள். அதே எண்கள், வேறு விதமாக வரையப்பட்டவை.",
  "t1i":"விரிதாள் தரவைக் கலங்களில் வைக்கிறது: {n1} க்கு B2 = {v1}, B6 நிரலின் கூட்டுத்தொகை ({T}), C2 = B2 ÷ B6 × 100 = {p1}%. கீழே உள்ள தகவல் வரைகலை அதே எண்களை முதன்மை எண்ணாகவும் 10 × 10 படமாகவும் காட்டுகிறது.",
  "c.vi":"🧾 விரிதாள் + தகவல் வரைகலை",
  "c.cat":"பொருள்",
  "c.val":"மதிப்பு",
  "c.total":"மொத்தம்",
  "c.waffle":"1 சதுரம் = 1%",
  "c.src":"மூலம்: வகுப்புக் கணக்கெடுப்பு",
  "c.chk":"சரிபார்: அளவுகோல், அலகு, மூலம்",
  "q8":"ஒரு விரிதாளில் B2 முதல் B5 வரையான கலங்களில் {list} உள்ளன. B6 = B2 + B3 + B4 + B5, C{j} = B{j} ÷ B6 × 100. B6, C{j} ஐக் காண்க.",
  "a8":"B6 = {T}; C{j} = {p}%",
  "name":"பட்டை வரைபடம், பட விளக்கப்படம், வட்ட வரைபடம்",
  "fsub":"v = மதிப்பு, T = மொத்தம் · பட்டை வரைபடம்: உயரம் = மதிப்பு · பட விளக்கப்படம்: குறியீடுகள் = மதிப்பு ÷ திறவுகோல் · வட்ட வரைபடம்: வட்டக்கோணப்பகுதியின் கோணம் θ = மதிப்பு ÷ மொத்தம் × 360°",
  "idea":"ஒரே தரவை மூன்று வழிகளில் வரையலாம். பட்டைகள் அளவுகளை ஒப்பிடுகின்றன, பட விளக்கப்படத்தில் திறவுகோல் மூலம் ஒரு குறியீடு பலவற்றைக் குறிக்கிறது, வட்ட வரைபடம் ஒவ்வொரு பகுதியையும் முழு 360°-இல் ஒரு பங்காகக் காட்டுகிறது.",
  "p.v":"வரைபட வகை","p.a":"மதிப்பு 1","p.b":"மதிப்பு 2","p.c":"மதிப்பு 3","p.d":"மதிப்பு 4",
  "ex.fruits":"🍎 வகுப்பின் விருப்பப் பழங்கள்","ex.rain":"🌧️ மாதவாரி மழையளவு","ex.sports":"🏅 விளையாட்டு நாள் முடிவுகள்","ex.budget":"🏠 குடும்ப வரவுசெலவு",
  "fruits.c1":"மாம்பழம்","fruits.c2":"ஆப்பிள்","fruits.c3":"வாழைப்பழம்","fruits.c4":"திராட்சை",
  "rain.c1":"ஜூன்","rain.c2":"ஜூலை","rain.c3":"ஆகஸ்ட்","rain.c4":"செப்டம்பர்",
  "sports.c1":"சிவப்பு அணி","sports.c2":"நீல அணி","sports.c3":"பச்சை அணி","sports.c4":"மஞ்சள் அணி",
  "budget.c1":"உணவு","budget.c2":"வாடகை","budget.c3":"பயணம்","budget.c4":"சேமிப்பு",
  "v.T":"மொத்தம்","v.big":"மிகப் பெரியது","v.key":"திறவுகோல்","v.pc":"பங்கு",
  "t1b":"ஒவ்வொரு பட்டையின் உயரமும் அதன் மதிப்பைக் காட்டுகிறது: {n1} = {v1}. மிக உயரமான பட்டை {big} ({vb}).",
  "t1p":"திறவுகோல்: ஒரு {icon} = {k}. {n1}-க்கு {s1} குறியீடுகள், எனவே {s1} × {k} = {v1}.",
  "t1c":"முழு வட்டம் (360°) மொத்தம் {T}-ஐக் குறிக்கிறது: {n1}-க்கு {v1} ÷ {T} × 360° = {a1}°.",
  "t2":"மொத்தம் = {T}. {big} மிகப் பெரிய பகுதி: முழுமையில் {pb} %.",
  "t3":"கேளுங்கள்: இந்தத் தரவுக்கு எந்த வரைபடம் சிறந்தது? பட்டைகள் ஒப்பிடுகின்றன, பட விளக்கப்படம் விரைவாகப் படிக்கலாம், வட்டம் ஒரு முழுமையின் பகுதிகளைக் காட்டும்.",
  "t4.fruits":"கேளுங்கள்: {n4}-ஐ விட {n1}-ஐத் தேர்ந்தெடுத்த மாணவர்கள் எத்தனை பேர் அதிகம்? ({d})",
  "t4.rain":"நிஜ வாழ்வில்: வானிலை மையம் மாதவாரி மழையைப் பட்டைகளாக வரைகிறது; இங்கே சராசரி மாதத்திற்கு {mean} mm.",
  "t4.sports":"கேளுங்கள்: முன்னணி அணியை விட {n4} எத்தனை புள்ளிகள் பின்தங்கியுள்ளது? ({d2})",
  "t4.budget":"நிஜ வாழ்வில்: குடும்ப வரவுசெலவில் {n1}-க்கு {p1} % செல்கிறது என்பதை வட்ட வரைபடம் ஒரே பார்வையில் காட்டுகிறது.",
  "q1":"பலகையிலுள்ள வரைபடத்திலிருந்து ({list}): மொத்தம், மிகப் பெரிய குழு, வட்ட வரைபடத்தில் {n1}-இன் கோணம் காண்க.","s1b":"மிகப் பெரியது {big} ({v})","a1":"மொத்தம் {T}, மிகப் பெரியது {big}, கோணம் {a}°",
  "q2":"ஒரு பட விளக்கப்படத்தில் ஒரு 🍎 = {k} ஆப்பிள்கள். ஒரு வரிசையில் {s} குறியீடுகள். எத்தனை ஆப்பிள்கள்?",
  "q2h":"ஒரு பட விளக்கப்படத்தில் ஒரு 🍎 = {k} ஆப்பிள்கள். ஒரு வரிசையில் {s} மற்றும் அரை குறியீடுகள். எத்தனை ஆப்பிள்கள்?",
  "q3":"ஒரு வட்ட வரைபடம் {N} மாணவர்களின் விருப்ப விளையாட்டுகளைக் காட்டுகிறது. ஒரு பகுதியின் கோணம் {a}°. அந்த விளையாட்டை எத்தனை பேர் தேர்ந்தெடுத்தனர்?","s3a":"மாணவர்கள் = கோணம் ÷ 360° × மொத்தம்",
  "q4":"ஒரு பட்டை வரைபடம் ஒரு மாதத்தில் {x} mm, அடுத்த மாதத்தில் {y} mm மழையைக் காட்டுகிறது. வித்தியாசம், மொத்தம் காண்க.","a4":"வித்தியாசம் {d} mm, மொத்தம் {s} mm",
  "c.key":"திறவுகோல்: {icon} = {k}","c.empty":"தரவு இல்லை","c.mean":"சராசரி: {m}","c.vb":"▮ பட்டை வரைபடம்","c.vp":"☺ பட விளக்கப்படம்","c.vc":"◔ வட்ட வரைபடம்",
  "t1t":"நேர்க்கோட்டுக் குறிகள்: ஒவ்வொரு பொருளுக்கும் ஒரு கோடு, ஒவ்வொரு ஐந்தாவது கோடும் மற்ற நான்கையும் குறுக்காக வெட்டும். {n1}: ஐந்து கொண்ட {g} தொகுதிகள், மேலும் {rr} = {v1}.",
  "t1l":"கோட்டு வரைபடம்: புள்ளிகள் வரிசையாக இணைக்கப்படுகின்றன; ஒவ்வொரு பகுதியின் சாய்வும் மாற்றத்தைக் காட்டும். அதிக உயர்வு {sa} முதல் {sb} வரை ({dd}).",
  "t1s":"அடுக்கு பட்டை: பகுதிகள் ஒன்றன் மேல் ஒன்றாக உள்ளன; முழுப் பட்டையின் உயரமே மொத்தம் {T}. 100 % பட்டை ஒவ்வொரு பங்கையும் காட்டும்: {n1} = {p1} %.",
  "t1s2":"அடுக்கு பட்டைகள்: முதல் குழுவில் {g1}, இரண்டாவதில் {g2}. 100 % பட்டைகளில் {n1} முதல் குழுவின் {pa} %, {n3} இரண்டாவதின் {pc2} %.",
  "t1h":"செவ்வக வரைபடம்: வகுப்பு இடைவெளிகள் (அகலம் {w}) ஒட்டியிருப்பதால் பட்டைகளும் ஒட்டியுள்ளன. உயரமான பட்டை முகட்டு வகுப்பு {cls} ஐக் காட்டும்.",
  "t5":"தகவல் வரைகலைகள் படங்கள், எண்கள், வரைபடங்களைக் கலக்கின்றன; விரிதாள்கள் அதே தரவை நிரைகளிலும் நிரல்களிலும் வைக்கின்றன. அளவுகோல், அலகுகள், தரவின் மூலம் ஆகியவற்றை எப்போதும் சரிபாருங்கள்.",
  "ex.pets":"🐶 வகுப்பு செல்லப்பிராணி கணக்கெடுப்பு (நேர்க்கோட்டுக் குறிகள்)","ex.temp":"🌡️ ஒரு நாளின் வெப்பநிலை","ex.classes":"👧 இரண்டு வகுப்புகளில் சிறுவர், சிறுமியர்","ex.marks":"📝 வகுப்பு இடைவெளிகளில் மதிப்பெண்",
  "pets.c1":"நாய்","pets.c2":"பூனை","pets.c3":"மீன்","pets.c4":"முயல்","temp.c1":"காலை 6","temp.c2":"காலை 9","temp.c3":"நண்பகல் 12","temp.c4":"மதியம் 3",
  "classes.c1":"8ஆம் வகுப்புச் சிறுவர்","classes.c2":"8ஆம் வகுப்புச் சிறுமியர்","classes.c3":"9ஆம் வகுப்புச் சிறுவர்","classes.c4":"9ஆம் வகுப்புச் சிறுமியர்","classes.g1":"8ஆம் வகுப்பு","classes.g2":"9ஆம் வகுப்பு",
  "marks.c1":"0–25","marks.c2":"25–50","marks.c3":"50–75","marks.c4":"75–100","marks.ax":"மதிப்பெண் (வகுப்பு இடைவெளிகள்)",
  "t4.pets":"நேர்க்கோட்டுக் குறிகள் கணக்கெடுப்பை விரைவாக எண்ண உதவும். கேளுங்கள்: மொத்தம் எத்தனை மாணவர்கள் பதிலளித்தனர்? ({T})",
  "t4.temp":"ஒரு நாளின் வெப்பநிலை போல நேரத்துடன் மாறும் தரவுக்குக் கோட்டு வரைபடம் பொருத்தம்: {sa}, {sb} இடையே மிக வேகமாக உயர்ந்தது.",
  "t4.classes":"கேளுங்கள்: எந்த வகுப்பில் சிறுமியர் பங்கு அதிகம்? உயரங்களை மட்டுமல்ல, 100 % பட்டைகளை ஒப்பிடுங்கள்.",
  "t4.marks":"இங்கே முகட்டு வகுப்பு {cls}. செவ்வக வரைபடம் தொகுக்கப்பட்ட எண்களுக்கு; பட்டை வரைபடம் தனித்தனி வகைகளுக்கு, பட்டைகளுக்கு இடையே இடைவெளியுடன்.",
  "q5":"நேர்க்கோட்டுக் குறிகளில் ஐந்து கோடுகள் கொண்ட {g} தொகுதிகளும் மேலும் {r} கோடுகளும் உள்ளன. அந்த எண் என்ன?",
  "q6":"ஒரு கோட்டு வரைபடம் காலை 9 மணிக்கு {a} °C, {h} மணிநேரம் கழித்து {b} °C எனக் காட்டுகிறது. உயர்வையும் மணிக்குச் சராசரி உயர்வையும் காண்க.","a6":"உயர்வு {d} °C, மணிக்குச் சுமார் {r} °C",
  "q7":"மதிப்பெண்களின் செவ்வக வரைபடத்தில் 0 முதல் {e} வரை வகுப்பு அகலம் {w}, நிகழ்வெண்கள் {f}. மாணவர் எண்ணிக்கையையும் முகட்டு வகுப்பையும் காண்க.","s7":"முகட்டு வகுப்பு = உயரமான பட்டை: {c} ({f} மாணவர்கள்)","a7":"{n} மாணவர்கள், முகட்டு வகுப்பு {c}",
  "c.cat":"வகை","c.tally":"நேர்க்கோட்டுக் குறிகள்","c.freq":"நிகழ்வெண்","c.five":"குறி: 4 கோடுகள் + 1 குறுக்கு = 5","c.total":"மொத்தம்","c.pct":"100 % பட்டைகள்","c.cls":"வகுப்பு இடைவெளிகள்",
  "c.vt":"|||| நேர்க்கோட்டுக் குறி அட்டவணை","c.vl":"📈 கோட்டு வரைபடம்","c.vs":"▤ அடுக்கு பட்டை வரைபடம்","c.vh":"▙ செவ்வக வரைபடம்"
 },
 kn:{
  "sw.intro":"{w}. {l}.","sw.w_fruits":"ಒಂದು ತರಗತಿಯ ನೆಚ್ಚಿನ ಹಣ್ಣುಗಳು","sw.w_rain":"ಪ್ರತಿ ತಿಂಗಳ ಮಳೆ, mm (ಮಿಲಿಮೀಟರ್) ನಲ್ಲಿ","sw.w_sports":"ಕ್ರೀಡಾ ದಿನದಂದು ಪ್ರತಿ ತಂಡದ ಅಂಕಗಳು","sw.w_budget":"ಒಂದು ಕುಟುಂಬ ಪ್ರತಿ ತಿಂಗಳು ತನ್ನ ಹಣವನ್ನು ಹೇಗೆ ಖರ್ಚು ಮಾಡುತ್ತದೆ","sw.w_pets":"ವಿದ್ಯಾರ್ಥಿಗಳ ಸಾಕುಪ್ರಾಣಿಗಳು","sw.w_temp":"ಒಂದು ದಿನವಿಡೀ ತಾಪಮಾನ, °C ನಲ್ಲಿ","sw.w_classes":"ಎರಡು ತರಗತಿಗಳಲ್ಲಿ ಹುಡುಗರು ಮತ್ತು ಹುಡುಗಿಯರು","sw.w_marks":"ಪ್ರತಿ ಅಂಕಗಳ ಅಂತರದಲ್ಲಿ ಎಷ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು","sw.zero":"ಪ್ರತಿ ಮೌಲ್ಯವೂ 0, ಆದ್ದರಿಂದ ಇನ್ನೂ ಚಿತ್ರಿಸಲು ಏನೂ ಇಲ್ಲ.","sw.zeroTry":"ಪ್ರಯತ್ನಿಸಿ: ಯಾವುದಾದರೂ ಒಂದು ಮೌಲ್ಯದ ಸ್ಲೈಡರ್ ಏರಿಸಿ.","sw.v_b":"<b>ಸ್ತಂಭಾಲೇಖ</b> ಪ್ರತಿ ವಸ್ತುವಿಗೆ ಒಂದು ಸ್ತಂಭ ಎಳೆಯುತ್ತದೆ; ಸ್ತಂಭ ಎಷ್ಟು ಎತ್ತರವೋ ಸಂಖ್ಯೆ ಅಷ್ಟು ದೊಡ್ಡದು.","sw.v_p":"<b>ಚಿತ್ರಾಲೇಖ</b> ನಿಗದಿತ ಸಂಖ್ಯೆಯ ವಸ್ತುಗಳಿಗೆ ಒಂದು ಚಿತ್ರ ಬಳಸುತ್ತದೆ (<b>ಸೂಚಿ</b>), ಆದ್ದರಿಂದ ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳೂ ಹಿಡಿಸುತ್ತವೆ.","sw.v_c":"<b>ವೃತ್ತಾಲೇಖ</b> ತುಂಡುಗಳಾಗಿ ಕತ್ತರಿಸಿದ ವೃತ್ತ; ಪ್ರತಿ ತುಂಡು ಪೂರ್ಣದ ಒಂದು ಪಾಲನ್ನು ತೋರಿಸುತ್ತದೆ. ಪೂರ್ಣ ವೃತ್ತ 360° (ಡಿಗ್ರಿ).","sw.v_t":"<b>ಗೆರೆ ಗುರುತುಗಳು</b> ಗೆರೆಗಳಿಂದ ಎಣಿಸುತ್ತವೆ: ಪ್ರತಿ ವಸ್ತುವಿಗೆ ಒಂದು ಗೆರೆ, 5ನೇ ಗೆರೆ ಉಳಿದ ನಾಲ್ಕನ್ನೂ ಅಡ್ಡವಾಗಿ ಕಾಟುತ್ತದೆ.","sw.v_l":"<b>ರೇಖಾ ನಕ್ಷೆ</b> ಬಿಂದುಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸಮಯದೊಂದಿಗೆ ಮೌಲ್ಯ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ ಎಂದು ಕಾಣುತ್ತದೆ.","sw.v_s":"<b>ಪೇರಿಸಿದ ಸ್ತಂಭ</b> ಭಾಗಗಳನ್ನು ಒಂದರ ಮೇಲೊಂದು ಪೇರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಇಡೀ ಸ್ತಂಭವೇ ಒಟ್ಟು.","sw.v_h":"<b>ಆಯತಚಿತ್ರ</b> ಸಂಖ್ಯಾ ಅಂತರಗಳಿಗಾಗಿ ಸ್ತಂಭಾಲೇಖ; ಅಂತರಗಳು ಅಂಟಿಕೊಂಡಿರುವುದರಿಂದ ಸ್ತಂಭಗಳೂ ಅಂಟಿಕೊಂಡಿರುತ್ತವೆ.","sw.v_i":"<b>ಸ್ಪ್ರೆಡ್‌ಶೀಟ್</b> ದತ್ತಾಂಶವನ್ನು ಸಾಲು ಮತ್ತು ಕಾಲಮ್‌ಗಳ ಪೆಟ್ಟಿಗೆಗಳಲ್ಲಿ (ಸೆಲ್‌ಗಳು) ಇಡುತ್ತದೆ, ಮೊತ್ತಗಳನ್ನು ನಿಮಗಾಗಿ ಮಾಡಬಲ್ಲದು.","sw.pics":"ಸೂಚಿ: ಒಂದು {ic} = {k}. {N}: {v} ÷ {k} = {s} ಚಿತ್ರಗಳು{x}.","sw.pic1":"ಸೂಚಿ: ಒಂದು {ic} = {k}. {N}: {v} ÷ {k} = {s} ಚಿತ್ರ{x}.","sw.picPart":"(ಅಪೂರ್ಣ ಚಿತ್ರ ಉಳಿದದ್ದನ್ನು ತೋರಿಸುತ್ತದೆ)","sw.slice":"ತುಂಡು: {N}. {v} ÷ {T} × 360 {eq} <b>{a}°</b>, ಅಂದರೆ ಪೂರ್ಣದ {pc}%.","sw.tally":"{N}: ಐದೈದರ ಗುಂಪುಗಳು {g}, ಇನ್ನೂ {m} = <b>{v}</b>.","sw.tally1":"{N}: ಐದರ ಗುಂಪು {g}, ಇನ್ನೂ {m} = <b>{v}</b>.","sw.climb":"ಅತ್ಯಂತ ಕಡಿದಾದ ಏರಿಕೆ: {a} → {b}, <b>{d}</b> ಏರಿಕೆ.","sw.flat":"ರೇಖೆ ಎಂದೂ ಮೇಲೆ ಹೋಗುವುದಿಲ್ಲ: ಪ್ರತಿ ಹೆಜ್ಜೆಯೂ ಸಮವಾಗಿರುತ್ತದೆ ಅಥವಾ ಇಳಿಯುತ್ತದೆ.","sw.stack":"ತರಗತಿ 8 ರಲ್ಲಿ {a}, ತರಗತಿ 9 ರಲ್ಲಿ {b}. ಹುಡುಗಿಯರು ತರಗತಿ 8 ರಲ್ಲಿ {pa}%, ತರಗತಿ 9 ರಲ್ಲಿ {pb}%.","sw.hist":"ಪ್ರತಿ ಸ್ತಂಭ {w} ಅಗಲದ ಅಂತರವನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ. ಅತಿ ಎತ್ತರದ್ದು <b>{lo}–{hi}</b>: ಹೆಚ್ಚಾಗಿ ಬರುವ ಅಂತರ.","sw.sheet":"ಒಟ್ಟು ಸೆಲ್ ಕಾಲಮ್ ಅನ್ನು ಕೂಡಿಸುತ್ತದೆ: {T}. ಪಾಲಿನ ಸೆಲ್ ಭಾಗಿಸುತ್ತದೆ: {v} ÷ {T} × 100 ≈ {pc}%.","sw.tall":"ಅತಿ ಎತ್ತರದ ಸ್ತಂಭ: <b>{big}</b> ({bv}). ಅತಿ ಗಿಡ್ಡದ್ದು: {small} ({sv}).","sw.all":"ಎಲ್ಲ ಸೇರಿ: {sum} = <b>{T}</b>.","sw.allTemp":"(ತಾಪಮಾನಗಳನ್ನು ಕೂಡಿಸುವುದಕ್ಕೆ ನಿಜವಾದ ಅರ್ಥವಿಲ್ಲ; ಅವುಗಳ ಸರಾಸರಿ {m} °C ಗೆ ಅರ್ಥವಿದೆ.)","sw.allBig":"ಅತಿ ದೊಡ್ಡ ಭಾಗ: {N}, {pc}%.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ನಕ್ಷೆಯ ಬಗೆಯನ್ನು ಬದಲಿಸಿ. ಅದೇ ಸಂಖ್ಯೆಗಳು, ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಚಿತ್ರಿಸಿದವು.",
  "t1i":"ಸ್ಪ್ರೆಡ್‌ಶೀಟ್ ದತ್ತಾಂಶವನ್ನು ಕೋಶಗಳಲ್ಲಿ ಇಡುತ್ತದೆ: {n1} ಗೆ B2 = {v1}, B6 ಕಂಬಸಾಲಿನ ಮೊತ್ತ ({T}), C2 = B2 ÷ B6 × 100 = {p1}%. ಕೆಳಗಿನ ಇನ್ಫೋಗ್ರಾಫಿಕ್ ಅದೇ ಸಂಖ್ಯೆಗಳನ್ನು ಮುಖ್ಯ ಸಂಖ್ಯೆಯಾಗಿ ಮತ್ತು 10 × 10 ಚಿತ್ರವಾಗಿ ತೋರಿಸುತ್ತದೆ.",
  "c.vi":"🧾 ಸ್ಪ್ರೆಡ್‌ಶೀಟ್ + ಇನ್ಫೋಗ್ರಾಫಿಕ್",
  "c.cat":"ವಸ್ತು",
  "c.val":"ಮೌಲ್ಯ",
  "c.total":"ಒಟ್ಟು",
  "c.waffle":"1 ಚೌಕ = 1%",
  "c.src":"ಮೂಲ: ತರಗತಿ ಸಮೀಕ್ಷೆ",
  "c.chk":"ಪರಿಶೀಲಿಸಿ: ಮಾಪಕ, ಏಕಮಾನ, ಮೂಲ",
  "q8":"ಒಂದು ಸ್ಪ್ರೆಡ್‌ಶೀಟ್‌ನಲ್ಲಿ B2 ರಿಂದ B5 ಕೋಶಗಳಲ್ಲಿ {list} ಇವೆ. B6 = B2 + B3 + B4 + B5 ಮತ್ತು C{j} = B{j} ÷ B6 × 100. B6 ಮತ್ತು C{j} ಕಂಡುಹಿಡಿಯಿರಿ.",
  "a8":"B6 = {T}; C{j} = {p}%",
  "name":"ಸ್ತಂಭಾಲೇಖ, ಚಿತ್ರಾಲೇಖ ಮತ್ತು ವೃತ್ತಾಲೇಖ",
  "fsub":"v = ಬೆಲೆ, T = ಒಟ್ಟು · ಸ್ತಂಭಾಲೇಖ: ಎತ್ತರ = ಬೆಲೆ · ಚಿತ್ರಾಲೇಖ: ಚಿಹ್ನೆಗಳು = ಬೆಲೆ ÷ ಸೂಚಿ · ವೃತ್ತಾಲೇಖ: ತ್ರಿಜ್ಯಾಂತರ ಖಂಡದ ಕೋನ θ = ಬೆಲೆ ÷ ಒಟ್ಟು × 360°",
  "idea":"ಒಂದೇ ದತ್ತಾಂಶವನ್ನು ಮೂರು ರೀತಿಯಲ್ಲಿ ತೋರಿಸಬಹುದು. ಸ್ತಂಭಗಳು ಪ್ರಮಾಣಗಳನ್ನು ಹೋಲಿಸುತ್ತವೆ, ಚಿತ್ರಾಲೇಖದಲ್ಲಿ ಸೂಚಿಯಿಂದ ಒಂದು ಚಿಹ್ನೆ ಹಲವಕ್ಕೆ ಸಮ, ವೃತ್ತಾಲೇಖ ಪ್ರತಿ ಭಾಗವನ್ನು ಪೂರ್ಣ 360° ರಲ್ಲಿ ಪಾಲಾಗಿ ತೋರಿಸುತ್ತದೆ.",
  "p.v":"ನಕ್ಷೆಯ ಬಗೆ","p.a":"ಬೆಲೆ 1","p.b":"ಬೆಲೆ 2","p.c":"ಬೆಲೆ 3","p.d":"ಬೆಲೆ 4",
  "ex.fruits":"🍎 ತರಗತಿಯ ನೆಚ್ಚಿನ ಹಣ್ಣುಗಳು","ex.rain":"🌧️ ತಿಂಗಳುವಾರು ಮಳೆ","ex.sports":"🏅 ಕ್ರೀಡಾ ದಿನದ ಫಲಿತಾಂಶ","ex.budget":"🏠 ಕುಟುಂಬದ ಆಯವ್ಯಯ",
  "fruits.c1":"ಮಾವು","fruits.c2":"ಸೇಬು","fruits.c3":"ಬಾಳೆ","fruits.c4":"ದ್ರಾಕ್ಷಿ",
  "rain.c1":"ಜೂನ್","rain.c2":"ಜುಲೈ","rain.c3":"ಆಗಸ್ಟ್","rain.c4":"ಸೆಪ್ಟೆಂಬರ್",
  "sports.c1":"ಕೆಂಪು ತಂಡ","sports.c2":"ನೀಲಿ ತಂಡ","sports.c3":"ಹಸಿರು ತಂಡ","sports.c4":"ಹಳದಿ ತಂಡ",
  "budget.c1":"ಆಹಾರ","budget.c2":"ಬಾಡಿಗೆ","budget.c3":"ಪ್ರಯಾಣ","budget.c4":"ಉಳಿತಾಯ",
  "v.T":"ಒಟ್ಟು","v.big":"ಅತಿ ದೊಡ್ಡದು","v.key":"ಸೂಚಿ","v.pc":"ಪಾಲು",
  "t1b":"ಪ್ರತಿ ಸ್ತಂಭದ ಎತ್ತರ ಅದರ ಬೆಲೆಯನ್ನು ತೋರಿಸುತ್ತದೆ: {n1} = {v1}. ಅತಿ ಎತ್ತರದ ಸ್ತಂಭ {big} ({vb}).",
  "t1p":"ಸೂಚಿ: ಒಂದು {icon} = {k}. {n1} ಗೆ {s1} ಚಿಹ್ನೆಗಳು, ಆದ್ದರಿಂದ {s1} × {k} = {v1}.",
  "t1c":"ಪೂರ್ಣ ವೃತ್ತ (360°) ಒಟ್ಟು {T} ಅನ್ನು ಸೂಚಿಸುತ್ತದೆ: {n1} ಗೆ {v1} ÷ {T} × 360° = {a1}°.",
  "t2":"ಒಟ್ಟು = {T}. {big} ಅತಿ ದೊಡ್ಡ ಭಾಗ: ಪೂರ್ಣದ {pb} %.",
  "t3":"ಕೇಳಿ: ಈ ದತ್ತಾಂಶಕ್ಕೆ ಯಾವ ಆಲೇಖ ಉತ್ತಮ? ಸ್ತಂಭಗಳು ಹೋಲಿಸುತ್ತವೆ, ಚಿತ್ರಾಲೇಖ ಬೇಗ ಓದಬಹುದು, ವೃತ್ತಾಲೇಖ ಒಂದು ಪೂರ್ಣದ ಭಾಗಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.",
  "t4.fruits":"ಕೇಳಿ: {n4} ಗಿಂತ {n1} ಆರಿಸಿದ ವಿದ್ಯಾರ್ಥಿಗಳು ಎಷ್ಟು ಹೆಚ್ಚು? ({d})",
  "t4.rain":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಹವಾಮಾನ ಇಲಾಖೆ ತಿಂಗಳುವಾರು ಮಳೆಯನ್ನು ಸ್ತಂಭಗಳಲ್ಲಿ ತೋರಿಸುತ್ತದೆ; ಇಲ್ಲಿ ಸರಾಸರಿ ತಿಂಗಳಿಗೆ {mean} mm.",
  "t4.sports":"ಕೇಳಿ: ಮುಂದಿರುವ ತಂಡಕ್ಕಿಂತ {n4} ಎಷ್ಟು ಅಂಕ ಹಿಂದಿದೆ? ({d2})",
  "t4.budget":"ನಿಜ ಜೀವನದಲ್ಲಿ: ಕುಟುಂಬದ ಆಯವ್ಯಯದಲ್ಲಿ {n1} ಗೆ {p1} % ಹೋಗುತ್ತದೆ ಎಂದು ವೃತ್ತಾಲೇಖ ಒಂದೇ ನೋಟದಲ್ಲಿ ತೋರಿಸುತ್ತದೆ.",
  "q1":"ಫಲಕದ ಆಲೇಖದಿಂದ ({list}): ಒಟ್ಟು, ಅತಿ ದೊಡ್ಡ ಗುಂಪು ಮತ್ತು ವೃತ್ತಾಲೇಖದಲ್ಲಿ {n1} ಯ ಕೋನ ಕಂಡುಹಿಡಿಯಿರಿ.","s1b":"ಅತಿ ದೊಡ್ಡದು {big} ({v})","a1":"ಒಟ್ಟು {T}, ಅತಿ ದೊಡ್ಡದು {big}, ಕೋನ {a}°",
  "q2":"ಒಂದು ಚಿತ್ರಾಲೇಖದಲ್ಲಿ ಒಂದು 🍎 = {k} ಸೇಬುಗಳು. ಒಂದು ಸಾಲಿನಲ್ಲಿ {s} ಚಿಹ್ನೆಗಳಿವೆ. ಎಷ್ಟು ಸೇಬುಗಳು?",
  "q2h":"ಒಂದು ಚಿತ್ರಾಲೇಖದಲ್ಲಿ ಒಂದು 🍎 = {k} ಸೇಬುಗಳು. ಒಂದು ಸಾಲಿನಲ್ಲಿ {s} ಮತ್ತು ಅರ್ಧ ಚಿಹ್ನೆಗಳಿವೆ. ಎಷ್ಟು ಸೇಬುಗಳು?",
  "q3":"ಒಂದು ವೃತ್ತಾಲೇಖ {N} ವಿದ್ಯಾರ್ಥಿಗಳ ನೆಚ್ಚಿನ ಆಟಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ಒಂದು ಖಂಡದ ಕೋನ {a}°. ಆ ಆಟವನ್ನು ಎಷ್ಟು ಮಂದಿ ಆರಿಸಿದರು?","s3a":"ವಿದ್ಯಾರ್ಥಿಗಳು = ಕೋನ ÷ 360° × ಒಟ್ಟು",
  "q4":"ಒಂದು ಸ್ತಂಭಾಲೇಖ ಒಂದು ತಿಂಗಳಲ್ಲಿ {x} mm, ಮುಂದಿನ ತಿಂಗಳಲ್ಲಿ {y} mm ಮಳೆ ತೋರಿಸುತ್ತದೆ. ವ್ಯತ್ಯಾಸ ಮತ್ತು ಒಟ್ಟು ಕಂಡುಹಿಡಿಯಿರಿ.","a4":"ವ್ಯತ್ಯಾಸ {d} mm, ಒಟ್ಟು {s} mm",
  "c.key":"ಸೂಚಿ: {icon} = {k}","c.empty":"ದತ್ತಾಂಶ ಇಲ್ಲ","c.mean":"ಸರಾಸರಿ: {m}","c.vb":"▮ ಸ್ತಂಭಾಲೇಖ","c.vp":"☺ ಚಿತ್ರಾಲೇಖ","c.vc":"◔ ವೃತ್ತಾಲೇಖ",
  "t1t":"ಗೆರೆ ಗುರುತುಗಳು: ಪ್ರತಿ ವಸ್ತುವಿಗೆ ಒಂದು ಗೆರೆ, ಪ್ರತಿ ಐದನೇ ಗೆರೆ ಉಳಿದ ನಾಲ್ಕನ್ನು ಅಡ್ಡವಾಗಿ ಕತ್ತರಿಸುತ್ತದೆ. {n1}: ಐದರ {g} ಗುಂಪುಗಳು ಮತ್ತು ಇನ್ನೂ {rr} = {v1}.",
  "t1l":"ರೇಖಾ ನಕ್ಷೆ: ಬಿಂದುಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸಲಾಗುತ್ತದೆ; ಪ್ರತಿ ತುಂಡಿನ ಇಳಿಜಾರು ಬದಲಾವಣೆ ತೋರಿಸುತ್ತದೆ. ಅತಿ ಹೆಚ್ಚು ಏರಿಕೆ {sa} ರಿಂದ {sb} ವರೆಗೆ ({dd}).",
  "t1s":"ಪೇರಿಸಿದ ಸ್ತಂಭ: ಭಾಗಗಳು ಒಂದರ ಮೇಲೊಂದು ಇವೆ; ಇಡೀ ಸ್ತಂಭದ ಎತ್ತರವೇ ಒಟ್ಟು {T}. 100 % ಸ್ತಂಭ ಪ್ರತಿ ಪಾಲು ತೋರಿಸುತ್ತದೆ: {n1} = {p1} %.",
  "t1s2":"ಪೇರಿಸಿದ ಸ್ತಂಭಗಳು: ಮೊದಲ ಗುಂಪಿನಲ್ಲಿ {g1}, ಎರಡನೆಯದರಲ್ಲಿ {g2}. 100 % ಸ್ತಂಭಗಳಲ್ಲಿ {n1} ಮೊದಲ ಗುಂಪಿನ {pa} %, {n3} ಎರಡನೆಯದರ {pc2} %.",
  "t1h":"ಆಯತಚಿತ್ರ: ವರ್ಗಾಂತರಗಳು (ಅಗಲ {w}) ತಾಗಿರುವುದರಿಂದ ಸ್ತಂಭಗಳೂ ತಾಗಿವೆ. ಎತ್ತರದ ಸ್ತಂಭ ಬಹುಲಕ ವರ್ಗ {cls} ತೋರಿಸುತ್ತದೆ.",
  "t5":"ಮಾಹಿತಿ ಚಿತ್ರಗಳು ಚಿತ್ರ, ಸಂಖ್ಯೆ ಮತ್ತು ನಕ್ಷೆಗಳನ್ನು ಬೆರೆಸುತ್ತವೆ; ಸ್ಪ್ರೆಡ್‌ಶೀಟ್‌ಗಳು ಅದೇ ದತ್ತಾಂಶವನ್ನು ಸಾಲು, ಕಾಲಂಗಳಲ್ಲಿ ಇಡುತ್ತವೆ. ಮಾಪಕ, ಏಕಮಾನ ಮತ್ತು ದತ್ತಾಂಶದ ಮೂಲವನ್ನು ಯಾವಾಗಲೂ ಪರಿಶೀಲಿಸಿ.",
  "ex.pets":"🐶 ತರಗತಿಯ ಸಾಕುಪ್ರಾಣಿ ಸಮೀಕ್ಷೆ (ಗೆರೆ ಗುರುತು)","ex.temp":"🌡️ ದಿನವಿಡೀ ತಾಪಮಾನ","ex.classes":"👧 ಎರಡು ತರಗತಿಗಳಲ್ಲಿ ಹುಡುಗರು ಮತ್ತು ಹುಡುಗಿಯರು","ex.marks":"📝 ವರ್ಗಾಂತರಗಳಲ್ಲಿ ಅಂಕಗಳು",
  "pets.c1":"ನಾಯಿ","pets.c2":"ಬೆಕ್ಕು","pets.c3":"ಮೀನು","pets.c4":"ಮೊಲ","temp.c1":"ಬೆಳಿಗ್ಗೆ 6","temp.c2":"ಬೆಳಿಗ್ಗೆ 9","temp.c3":"ಮಧ್ಯಾಹ್ನ 12","temp.c4":"ಮಧ್ಯಾಹ್ನ 3",
  "classes.c1":"8ನೇ ತರಗತಿ ಹುಡುಗರು","classes.c2":"8ನೇ ತರಗತಿ ಹುಡುಗಿಯರು","classes.c3":"9ನೇ ತರಗತಿ ಹುಡುಗರು","classes.c4":"9ನೇ ತರಗತಿ ಹುಡುಗಿಯರು","classes.g1":"8ನೇ ತರಗತಿ","classes.g2":"9ನೇ ತರಗತಿ",
  "marks.c1":"0–25","marks.c2":"25–50","marks.c3":"50–75","marks.c4":"75–100","marks.ax":"ಅಂಕಗಳು (ವರ್ಗಾಂತರಗಳು)",
  "t4.pets":"ಗೆರೆ ಗುರುತುಗಳು ಸಮೀಕ್ಷೆಯ ಎಣಿಕೆಯನ್ನು ವೇಗಗೊಳಿಸುತ್ತವೆ. ಕೇಳಿ: ಒಟ್ಟು ಎಷ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು ಉತ್ತರಿಸಿದರು? ({T})",
  "t4.temp":"ದಿನವಿಡೀ ತಾಪಮಾನದಂತೆ ಕಾಲದೊಂದಿಗೆ ಬದಲಾಗುವ ದತ್ತಾಂಶಕ್ಕೆ ರೇಖಾ ನಕ್ಷೆ ಸೂಕ್ತ: {sa} ಮತ್ತು {sb} ನಡುವೆ ಅತಿ ವೇಗವಾಗಿ ಏರಿತು.",
  "t4.classes":"ಕೇಳಿ: ಯಾವ ತರಗತಿಯಲ್ಲಿ ಹುಡುಗಿಯರ ಪಾಲು ಹೆಚ್ಚು? ಎತ್ತರ ಮಾತ್ರವಲ್ಲ, 100 % ಸ್ತಂಭಗಳನ್ನು ಹೋಲಿಸಿ.",
  "t4.marks":"ಇಲ್ಲಿ ಬಹುಲಕ ವರ್ಗ {cls}. ಆಯತಚಿತ್ರ ವರ್ಗೀಕೃತ ಸಂಖ್ಯೆಗಳಿಗೆ; ಸ್ತಂಭಾಲೇಖ ಪ್ರತ್ಯೇಕ ವರ್ಗಗಳಿಗೆ, ಸ್ತಂಭಗಳ ನಡುವೆ ಅಂತರದೊಂದಿಗೆ.",
  "q5":"ಗೆರೆ ಗುರುತುಗಳಲ್ಲಿ ಐದು ಗೆರೆಗಳ {g} ಗುಂಪುಗಳು ಮತ್ತು ಇನ್ನೂ {r} ಗೆರೆಗಳಿವೆ. ಆ ಸಂಖ್ಯೆ ಯಾವುದು?",
  "q6":"ಒಂದು ರೇಖಾ ನಕ್ಷೆ ಬೆಳಿಗ್ಗೆ 9 ಕ್ಕೆ {a} °C ಮತ್ತು {h} ಗಂಟೆಗಳ ನಂತರ {b} °C ತೋರಿಸುತ್ತದೆ. ಏರಿಕೆ ಮತ್ತು ಗಂಟೆಗೆ ಸರಾಸರಿ ಏರಿಕೆ ಕಂಡುಹಿಡಿಯಿರಿ.","a6":"ಏರಿಕೆ {d} °C, ಗಂಟೆಗೆ ಸುಮಾರು {r} °C",
  "q7":"ಅಂಕಗಳ ಆಯತಚಿತ್ರದಲ್ಲಿ 0 ರಿಂದ {e} ವರೆಗೆ ವರ್ಗದ ಅಗಲ {w}, ಆವರ್ತನಗಳು {f}. ವಿದ್ಯಾರ್ಥಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಬಹುಲಕ ವರ್ಗ ಕಂಡುಹಿಡಿಯಿರಿ.","s7":"ಬಹುಲಕ ವರ್ಗ = ಎತ್ತರದ ಸ್ತಂಭ: {c} ({f} ವಿದ್ಯಾರ್ಥಿಗಳು)","a7":"{n} ವಿದ್ಯಾರ್ಥಿಗಳು, ಬಹುಲಕ ವರ್ಗ {c}",
  "c.cat":"ವರ್ಗ","c.tally":"ಗೆರೆ ಗುರುತುಗಳು","c.freq":"ಆವರ್ತನ","c.five":"ಗುರುತು: 4 ಗೆರೆ + 1 ಅಡ್ಡ = 5","c.total":"ಒಟ್ಟು","c.pct":"100 % ಸ್ತಂಭಗಳು","c.cls":"ವರ್ಗಾಂತರಗಳು",
  "c.vt":"|||| ಗೆರೆ ಗುರುತು ಕೋಷ್ಟಕ","c.vl":"📈 ರೇಖಾ ನಕ್ಷೆ","c.vs":"▤ ಪೇರಿಸಿದ ಸ್ತಂಭಾಲೇಖ","c.vh":"▙ ಆಯತಚಿತ್ರ"
 }
},
kw:{
  en:{law:["bar graph","bar chart","pictograph","pictogram","pie chart","pie diagram","picture graph"],
    ex:{pets:["pet survey","favourite pet","favorite pet","pets"],temp:["temperature during","temperature through the day","during a day"],classes:["boys and girls","girls and boys"],marks:["class intervals","marks in intervals"],fruits:["favourite fruit","favorite fruit","fruits","mango","apple"],rain:["by month","monthly rain","june","july"],sports:["sports day","house points","red house","houses"],budget:["budget","rent","savings","expenses"]},
    tally:["tally chart","tally table","tally marks for a class"],lineg:["line graph","line chart"],stack:["stacked"],hist:["histogram"],bgw:["infographic", "spreadsheet","bar graph","bar chart","pictograph","pictogram","pie chart","pie diagram","picture graph"],
    pie:["pie"],info:["infographic", "spreadsheet"],pict:["pictograph","pictogram","picture graph"],bar:["bar graph","bar chart","bars"]},
  es:{law:["gráfico de barras","gráfica de barras","pictograma","gráfico circular","diagrama de sectores","gráfico de sectores"],
    ex:{pets:["encuesta de mascotas","mascota favorita"],temp:["temperatura durante","durante un día"],classes:["niños y niñas"],marks:["intervalos de clase"],fruits:["frutas favoritas","fruta","frutas"],rain:["por mes","lluvia mensual","junio"],sports:["día deportivo","equipos","puntos por equipo"],budget:["presupuesto","alquiler","gastos"]},
    tally:["marcas de conteo de la encuesta","tabla de conteo"],lineg:["gráfico de líneas","gráfica de líneas"],stack:["apiladas","apilado"],hist:["histograma"],bgw:["infografía", "hoja de cálculo","gráfico de barras","gráfica de barras","pictograma","gráfico circular","diagrama de sectores","gráfico de sectores"],
    pie:["circular","sectores"],info:["infografía", "hoja de cálculo"],pict:["pictograma"],bar:["barras"]},
  hi:{law:["दंड आलेख","स्तंभ आलेख","चित्रालेख","पाई चार्ट","वृत्त आलेख","बार ग्राफ"],
    ex:{pets:["पालतू जानवर","पालतू"],temp:["दिन भर के तापमान","दिन भर का तापमान"],classes:["लड़के और लड़कियाँ","लड़कियाँ और लड़के"],marks:["वर्ग अंतराल"],fruits:["पसंदीदा फल","फल"],rain:["महीनेवार","मासिक वर्षा"],sports:["खेल दिवस","सदन"],budget:["बजट","किराया","खर्च"]},
    tally:["सर्वेक्षण के मिलान चिह्न","मिलान सारणी"],lineg:["रेखा आलेख"],stack:["खंडित दंड","संचित दंड"],hist:["आयतचित्र"],bgw:["इन्फोग्राफ़िक", "इन्फोग्राफिक", "स्प्रेडशीट","दंड आलेख","स्तंभ आलेख","चित्रालेख","पाई चार्ट","वृत्त आलेख","बार ग्राफ"],
    pie:["पाई","वृत्त आलेख"],info:["इन्फोग्राफ़िक", "इन्फोग्राफिक", "स्प्रेडशीट"],pict:["चित्रालेख"],bar:["दंड","स्तंभ","बार ग्राफ"]},
  te:{law:["కమ్మీ రేఖాచిత్ర","చిత్ర రేఖాచిత్ర","వృత్త రేఖాచిత్ర","బార్ గ్రాఫ్","పై చార్ట్"],
    ex:{pets:["పెంపుడు జంతువు"],temp:["రోజంతా ఉష్ణోగ్రత"],classes:["బాలురు, బాలికలు","బాలురు బాలికలు"],marks:["తరగతి అంతరాల"],fruits:["ఇష్టమైన పండ్ల","పండ్లు"],rain:["నెలవారీ","జూన్"],sports:["క్రీడా దినోత్సవ","జట్టు"],budget:["బడ్జెట్","అద్దె","ఖర్చు"]},
    tally:["సర్వే గణన గుర్తు","గణన పట్టిక"],lineg:["రేఖా చిత్ర"],stack:["పేర్చిన"],hist:["సోపాన చిత్ర"],bgw:["ఇన్ఫోగ్రాఫిక్", "స్ప్రెడ్‌షీట్", "స్ప్రెడ్ షీట్","కమ్మీ రేఖాచిత్ర","చిత్ర రేఖాచిత్ర","వృత్త రేఖాచిత్ర","బార్ గ్రాఫ్","పై చార్ట్"],
    pie:["వృత్త రేఖాచిత్ర","పై చార్ట్"],info:["ఇన్ఫోగ్రాఫిక్", "స్ప్రెడ్‌షీట్", "స్ప్రెడ్ షీట్"],pict:["చిత్ర రేఖాచిత్ర"],bar:["కమ్మీ","బార్ గ్రాఫ్"]},
  ta:{law:["பட்டை வரைபட","பட விளக்கப்பட","வட்ட வரைபட","வட்ட விளக்கப்பட"],
    ex:{pets:["செல்லப்பிராணி"],temp:["நாளின் வெப்பநிலை"],classes:["சிறுவர், சிறுமியர்","சிறுவர் சிறுமியர்"],marks:["வகுப்பு இடைவெளி"],fruits:["விருப்பப் பழ","பழங்கள்"],rain:["மாதவாரி","ஜூன்"],sports:["விளையாட்டு நாள்","அணி"],budget:["வரவுசெலவு","வாடகை","செலவு"]},
    tally:["கணக்கெடுப்பு நேர்க்கோட்டுக் குறி","குறி அட்டவணை"],lineg:["கோட்டு வரைபட"],stack:["அடுக்கு பட்டை"],hist:["செவ்வக வரைபட"],bgw:["தகவல் வரைகலை", "விரிதாள்","பட்டை வரைபட","பட விளக்கப்பட","வட்ட வரைபட","வட்ட விளக்கப்பட"],
    pie:["வட்ட வரைபட","வட்ட விளக்கப்பட"],info:["தகவல் வரைகலை", "விரிதாள்"],pict:["பட விளக்கப்பட"],bar:["பட்டை"]},
  kn:{law:["ಸ್ತಂಭಾಲೇಖ","ಚಿತ್ರಾಲೇಖ","ವೃತ್ತಾಲೇಖ","ಪೈ ನಕ್ಷೆ","ಬಾರ್ ಗ್ರಾಫ್"],
    ex:{pets:["ಸಾಕುಪ್ರಾಣಿ"],temp:["ದಿನವಿಡೀ ತಾಪಮಾನ"],classes:["ಹುಡುಗರು ಮತ್ತು ಹುಡುಗಿಯರು"],marks:["ವರ್ಗಾಂತರ"],fruits:["ನೆಚ್ಚಿನ ಹಣ್ಣು","ಹಣ್ಣುಗಳು"],rain:["ತಿಂಗಳುವಾರು","ಜೂನ್"],sports:["ಕ್ರೀಡಾ ದಿನ","ತಂಡ"],budget:["ಆಯವ್ಯಯ","ಬಜೆಟ್","ಬಾಡಿಗೆ"]},
    tally:["ಸಮೀಕ್ಷೆಯ ಗೆರೆ ಗುರುತು","ಗೆರೆ ಗುರುತು ಕೋಷ್ಟಕ"],lineg:["ರೇಖಾ ನಕ್ಷೆ"],stack:["ಪೇರಿಸಿದ"],hist:["ಆಯತಚಿತ್ರ"],bgw:["ಇನ್ಫೋಗ್ರಾಫಿಕ್", "ಸ್ಪ್ರೆಡ್‌ಶೀಟ್", "ಸ್ಪ್ರೆಡ್ ಶೀಟ್","ಸ್ತಂಭಾಲೇಖ","ಚಿತ್ರಾಲೇಖ","ವೃತ್ತಾಲೇಖ","ಪೈ ನಕ್ಷೆ","ಬಾರ್ ಗ್ರಾಫ್"],
    pie:["ವೃತ್ತಾಲೇಖ","ಪೈ"],info:["ಇನ್ಫೋಗ್ರಾಫಿಕ್", "ಸ್ಪ್ರೆಡ್‌ಶೀಟ್", "ಸ್ಪ್ರೆಡ್ ಶೀಟ್"],pict:["ಚಿತ್ರಾಲೇಖ"],bar:["ಸ್ತಂಭ","ಬಾರ್ ಗ್ರಾಫ್"]}
}
});
})(window.TB);
