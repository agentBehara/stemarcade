// Meiosis & Gamete Formation — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing
// and every string in 6 languages. General, scientific education only. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,person,pick,exT}=TB;
const ID='meiosis', tx=TB.tr(ID);
const CO=['✓','✗'], MODES=['2n → n','I → II'];   // overview, or the detailed stages of meiosis I and II
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹', sup=n=>String(n).split('').map(d=>SUP[+d]||'').join('');
const sci=x=>{ if(!isFinite(x)) return '—'; if(x<1e6) return fmt(x); const e=Math.floor(Math.log10(x)); return fmt(x/Math.pow(10,e),1)+' × 10'+sup(e); };
// unknown or missing values fall back to the default (crossing over on, 2n = 46)
const fix=p=>{ if(!CO.includes(p.co)) p.co=CO[0]; if(!MODES.includes(p.mode)) p.mode=MODES[0]; let d=+p.dip; if(!isFinite(d)) d=46; d=clamp(2*Math.round(d/2),2,80); p.dip=d; return p; };
const MC='#ef5350', PC='#42a5f5', LEN=[74,56,40];
// one chromosome: 1 or 2 chromatids [{c, tip}], vertical, centred at (x,y)
function chrom(c,x,y,len,cts){ const n=cts.length; cts.forEach((ct,i)=>{ const cx=x+(n>1?(i?5:-5):0);
    c.fillStyle=ct.c; rr(c,cx-4,y-len/2,8,len,4); c.fill(); if(ct.tip){ c.fillStyle=ct.tip; rr(c,cx-4,y+len*0.18,8,len*0.32,4); c.fill(); } });
  c.fillStyle='rgba(30,30,30,0.55)'; c.beginPath(); c.arc(x,y,3.2,0,7); c.fill(); }
function cell(c,x,y,R){ c.fillStyle='rgba(129,199,132,0.16)'; c.strokeStyle=THEME.muted; c.lineWidth=3; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.stroke(); }
// a long, thin chromatin thread (leptotene / zygotene)
function thread(c,x,y,len,col,w,ph){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); for(let j=0;j<=14;j++){ const yy=y-len/2+len*j/14, xx=x+5*Math.sin(j*1.1+ph); j?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); }
function fibres(c,px,py,pts,a){ c.globalAlpha=a; c.strokeStyle=THEME.muted; c.lineWidth=1.2; c.beginPath(); pts.forEach(([x,y])=>{ c.moveTo(px,py); c.lineTo(x,y); }); c.stroke();
  c.fillStyle=THEME.muted; c.beginPath(); c.arc(px,py,5,0,7); c.fill(); c.globalAlpha=1; }
// the detailed stages: leptotene → zygotene → pachytene → diplotene → diakinesis → metaphase I … telophase II (12 steps of 1.6 s)
const NS=12, DT=1.6;
function stages(c,r,t,fin){
  const T=fin?NS*DT-0.01:t%(NS*DT), s=Math.min(NS-1,Math.floor(T/DT)), f=fin?1:(T%DT)/DT, cyc=fin?0:Math.floor(t/(NS*DT)), tt=fin?0:t;
  const k=Math.min(r.n,2), co=r.co, CY=296, ys=i=>k===1?CY:CY-62+i*124, Ls=i=>LEN[i]*1.15;
  c.fillStyle=THEME.panel; rr(c,340,76,610,408,14); c.fill();
  label(c,tx('ms.'+s),645,98,THEME.gold,16); label(c,tx(s===2&&!co?'md.2n':'md.'+s),645,124,THEME.ink,13);
  const sw=co&&(s>2||(s===2&&f>0.5)), M=[{c:MC,tip:null},{c:MC,tip:sw?PC:null}], P=[{c:PC,tip:sw?MC:null},{c:PC,tip:null}];
  const left=i=>((cyc+i)%2===1)?P:M, right=i=>((cyc+i)%2===1)?M:P;   // which partner goes to which pole changes from cycle to cycle
  const X=(xa,xb,y,cy)=>{ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(xa,cy-8); c.lineTo(xb,cy+8); c.moveTo(xa,cy+8); c.lineTo(xb,cy-8); c.stroke(); };
  if(s<=4){ cell(c,645,CY,158);
    c.globalAlpha=s===4?1-f:1; c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.arc(645,CY,122,0,7); c.stroke(); c.setLineDash([]); c.globalAlpha=1;
    for(let i=0;i<k;i++){ const y=ys(i), L=Ls(i);
      if(s<=1){ const d=s===0?62-12*i:8+(54-12*i)*(1-f), ph=tt*2+i;
        thread(c,645-d,y,L*1.2,MC,1.5+(s===0?f:1)*1.5,ph); thread(c,645+d,y,L*1.2,PC,1.5+(s===0?f:1)*1.5,ph+1);
        if(s===1&&d<30){ const n=Math.floor(f*10); c.strokeStyle=THEME.gold; c.lineWidth=1.5; c.beginPath(); for(let j=0;j<n;j++){ const yy=y-L*0.6+L*1.2*j/10; c.moveTo(645-d+5*Math.sin(j*1.1*14/10+ph),yy); c.lineTo(645+d+5*Math.sin(j*1.1*14/10+ph+1),yy); } c.stroke(); } }
      else if(s===2){ chrom(c,636,y,L,M); chrom(c,654,y,L,P);
        if(co){ c.fillStyle=THEME.gold; c.beginPath(); c.arc(645,y+L*0.25,4+2*Math.abs(Math.sin(tt*5)),0,7); c.fill(); } }
      else { const L2=s===4?L*(1-0.25*f):L, g=s===3?2+16*f:18, cy=y+L2*(s===4?0.25+0.2*f:0.25);
        chrom(c,636-g,y,L2,M); chrom(c,654+g,y,L2,P); if(co) X(641-g,649+g,y,cy); } }
    if(s===1&&f>0.4) label(c,tx('c.sc'),815,ys(0)-40,THEME.gold,12);
    if(s===2&&co) label(c,tx('c.nod'),815,ys(0)+Ls(0)*0.25,THEME.gold,12);
    if((s===3||s===4)&&co) label(c,tx('c.chi'),815,ys(0)+Ls(0)*0.3,THEME.gold,12);
    if(s===4){ fibres(c,500,CY,[],f); fibres(c,790,CY,[],f); }
    label(c,'2n = '+r.d+' · 4C',645,472,THEME.ink,14); }
  else if(s<=6){ cell(c,645,CY,158); c.strokeStyle=THEME.grid; c.lineWidth=2; c.setLineDash([4,5]); c.beginPath(); c.moveTo(645,150); c.lineTo(645,442); c.stroke(); c.setLineDash([]);
    const mv=s===6?118*f:0, pl=[], pr=[];
    for(let i=0;i<k;i++){ const y=ys(i), L=Ls(i)*0.75, xl=627-mv, xr=663+mv; chrom(c,xl,y,L,left(i)); chrom(c,xr,y,L,right(i)); pl.push([xl,y]); pr.push([xr,y]); }
    fibres(c,500,CY,pl,1); fibres(c,790,CY,pr,1);
    label(c,'2n = '+r.d+' · 4C',645,472,THEME.ink,14); }
  else if(s<=10){ const cs=[[490,'L'],[800,'R']];
    cs.forEach(([cx,side])=>{ cell(c,cx,CY,118); const pts=[];
      if(s===8){ c.globalAlpha=1-f; c.strokeStyle=THEME.muted; c.lineWidth=2; c.setLineDash([6,6]); c.beginPath(); c.arc(cx,CY,82,0,7); c.stroke(); c.setLineDash([]); c.globalAlpha=1; }
      for(let i=0;i<k;i++){ const y=ys(i)*0.8+CY*0.2, L=Ls(i)*0.62, hom=side==='L'?left(i):right(i), jx=s===7||s===8?14*Math.sin(i*2.3+(side==='L'?0:1.7)):0;
        if(s===10){ chrom(c,cx-8-60*f,y,L,[hom[0]]); chrom(c,cx+8+60*f,y,L,[hom[1]]); pts.push([cx-8-60*f,y],[cx+8+60*f,y]); }
        else { chrom(c,cx+jx,y,L,hom); pts.push([cx+jx,y]); } }
      if(s>=8){ const a=s===8?f:1; fibres(c,cx-98,CY,s===8?[]:pts.filter(q=>q[0]<=cx),a); fibres(c,cx+98,CY,s===8?[]:pts.filter(q=>q[0]>=cx),a); } });
    label(c,tx('c.two',{n:r.n}),645,472,THEME.ink,14); }
  else { [[415,'L',0],[565,'L',1],[725,'R',0],[875,'R',1]].forEach(([cx,side,h])=>{ cell(c,cx,CY,64);
      for(let i=0;i<k;i++){ const y=k===1?CY:CY-26+i*52, hom=side==='L'?left(i):right(i); chrom(c,cx,y,Ls(i)*0.5,[hom[h]]); }
      label(c,'n = '+r.n,cx,CY+82,THEME.ink,13); });
    label(c,tx('c.four',{n:r.n}),645,472,THEME.ink,14); }
  for(let i=0;i<NS;i++){ c.fillStyle=i===s?THEME.gold:i<5?THEME.vel:THEME.muted; c.beginPath(); c.arc(380+i*49,500,i===s?8:5,0,7); c.fill(); }
}
TB.topic({
id:ID, subj:'bio', ord:60, short:'2n → n',
hint:[],
// meiosis / gamete / haploid / crossing-over words beat cell division by mitosis (whose law words include "meiosis")
route:[{kw:'mei',s:12}],
formula:'n = 2n ÷ 2,  kinds = 2ⁿ',
params:{ dip:{l:'p.dip',min:2,max:80,step:2}, co:{l:'p.co',choice:CO}, mode:{l:'p.mode',choice:MODES} },
examples:[
  {id:'siblings',set:{dip:46,co:'✓',mode:MODES[0]}},
  {id:'pollen',set:{dip:20,co:'✓',mode:MODES[0]}},
  {id:'frog',set:{dip:26,co:'✓',mode:MODES[0]}},
  {id:'onion',set:{dip:16,co:'✗',mode:MODES[0]}},
  {id:'lily',set:{dip:24,co:'✓',mode:MODES[1]}}
],
calc(p){ fix(p); const n=p.dip/2, G0=Math.pow(2,n), G1=Math.pow(4,n), G=p.co==='✓'?G1:G0; return {n,d:p.dip,G0,G1,G,Z:G0*G0,co:p.co==='✓'}; },
vals(p,r,ex){ return [[tx('v.org'),exT(this,ex,'org')],[tx('p.dip'),'2n = '+r.d],[tx('v.n'),'n = '+r.n],[tx('v.ia'),'2'+sup(r.n)+' = '+sci(r.G0)],
  [tx('v.kinds'),r.co?'≥ 4'+sup(r.n)+' = '+sci(r.G1):sci(r.G0)],[tx('v.zyg'),sci(r.Z)],[tx('v.dna'),'2C → 4C → 2C → 1C']]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], org=exT(this,ex,'org'), S=(k,v)=>tx('sw.'+k,v), id=['siblings','pollen','frog','onion','lily'].includes(ex.id)?ex.id:'siblings';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+id)+' '+S('body',{org,d:r.d}));
  out.push(S('idea'));
  out.push(S('half',{d:r.d,n:r.n}));
  out.push(S(r.n===1?'mix1':'mixN',{n:r.n,sup:sup(r.n),G0:sci(r.G0)})+' '+(r.co?S('coOn',{G1:sci(r.G1)}):S('coOff')));
  out.push(S('join',{n:r.n,d:r.d})+' '+S('j_'+id));
  out.push(S(p.mode===MODES[1]?'tryStages':'tryCo'));
  return out; },
talk(p,r,ex){ const org=exT(this,ex,'org');
  return [tx('t1',{org,d:r.d,n:r.n}),r.co?tx('t2.co',{n:r.n,pw:'2'+sup(r.n),g:sci(r.G0),g2:sci(r.G1)}):tx('t2.no',{n:r.n,pw:'2'+sup(r.n),g:sci(r.G0)}),tx('t3.'+ex.id),tx('t4',{n:r.n,d:r.d}),tx('t5',{n:r.n}),tx('t6'),tx('t7'),tx('t8')]; },
draw(c,W,H,p,r,t,ex){ fix(p);
  const id=ex.id, fin=t>=999, T=fin?13.99:t%14, stg=Math.min(6,Math.floor(T/2)), f=fin?1:(T%2)/2, tt=fin?0:t;
  sky(c,W,H,THEME.sky2,THEME.sky);
  // ---- left: the setting
  c.save(); rr(c,10,64,320,466,14); c.clip();
  if(id==='siblings'){ c.fillStyle='#fff8e1'; c.fillRect(10,64,320,466); c.fillStyle='#d7ccc8'; c.fillRect(10,430,320,100);
    c.fillStyle='#a1887f'; c.beginPath(); c.moveTo(40,170); c.lineTo(170,90); c.lineTo(300,170); c.fill(); c.fillStyle='#ffe0b2'; c.fillRect(55,170,230,260);
    [[90,'#8e24aa',1.15],[170,'#00897b',1.4],[250,'#f4511e',0.95]].forEach(([x,col,s],i)=>{ person(c,x,430,s,col);
      for(let k=0;k<6;k++){ const m=Math.sin((i+1)*12.9898+k*78.233)*43758.5; const red=(m-Math.floor(m))>0.5; c.fillStyle=red?MC:PC; c.fillRect(x-27+k*9,450,8,26); }
      if(!fin&&Math.floor(tt*1.5)%3===i){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.strokeRect(x-30,446,60,34); } }); }
  else if(id==='pollen'){ c.fillStyle='#e8f5e9'; c.fillRect(10,64,320,466); c.fillStyle='#8d6e63'; c.fillRect(10,470,320,60);
    c.strokeStyle='#558b2f'; c.lineWidth=8; c.beginPath(); c.moveTo(120,470); c.lineTo(120,150); c.stroke();
    c.fillStyle='#7cb342'; [[300,-1],[350,1],[260,1],[400,-1]].forEach(([y,s])=>{ c.beginPath(); c.ellipse(120+s*45,y,55,9,s*0.5,0,7); c.fill(); });
    c.strokeStyle='#c0a060'; c.lineWidth=3; for(let k=-3;k<=3;k++){ c.beginPath(); c.moveTo(120,150); c.lineTo(120+k*14,100+Math.abs(k)*10); c.stroke(); }
    c.fillStyle='#fdd835'; for(let k=0;k<14;k++){ const fx=((tt*0.25+k/14)%1); c.beginPath(); c.arc(130+fx*170,120+fx*150+12*Math.sin(k+tt*2),3.5,0,7); c.fill(); }
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(250,380,48,0,7); c.stroke();
    [[-14,-14],[14,-14],[-14,14],[14,14]].forEach(([a,b])=>{ c.fillStyle='#fff59d'; c.beginPath(); c.arc(250+a,380+b,12,0,7); c.fill(); c.strokeStyle='#f9a825'; c.lineWidth=2; c.stroke(); }); }
  else if(id==='frog'){ c.fillStyle='#b3e5fc'; c.fillRect(10,64,320,466); c.fillStyle='#4fc3f7'; c.fillRect(10,250,320,280);
    c.strokeStyle='rgba(255,255,255,0.7)'; c.lineWidth=2; for(let k=0;k<3;k++){ const R=10+((tt*25+k*30)%90); c.beginPath(); c.ellipse(230,300,R,R*0.3,0,0,7); c.stroke(); }
    c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(100,250,60,14,0,0,7); c.fill();
    c.fillStyle='#388e3c'; c.beginPath(); c.ellipse(100,232,34,20,0,0,7); c.fill(); c.fillStyle='#fff'; [86,114].forEach(x=>{ c.beginPath(); c.arc(x,214,7,0,7); c.fill(); });
    c.fillStyle='#111'; [86,114].forEach(x=>{ c.beginPath(); c.arc(x,214,3,0,7); c.fill(); });
    c.fillStyle='rgba(255,255,255,0.45)'; c.beginPath(); c.ellipse(200,400,95,55,0,0,7); c.fill();
    for(let i=0;i<30;i++){ const a=i*2.399, rd=80*Math.sqrt((i+0.5)/30); c.fillStyle='rgba(255,255,255,0.8)'; c.beginPath(); c.arc(200+Math.cos(a)*rd,400+Math.sin(a)*rd*0.6,7,0,7); c.fill();
      c.fillStyle='#212121'; c.beginPath(); c.arc(200+Math.cos(a)*rd,400+Math.sin(a)*rd*0.6,3,0,7); c.fill(); } }
  else if(id==='lily'){ c.fillStyle='#fff3e0'; c.fillRect(10,64,320,466); c.fillStyle='#a1887f'; c.fillRect(10,480,320,50);
    c.strokeStyle='#558b2f'; c.lineWidth=6; c.beginPath(); c.moveTo(100,480); c.lineTo(100,215); c.stroke(); c.fillStyle='#7cb342';
    [[400,1],[340,-1]].forEach(([y,sd])=>{ c.beginPath(); c.ellipse(100+sd*36,y,44,8,sd*0.6,0,7); c.fill(); });
    for(let q=0;q<6;q++){ const a=q/6*Math.PI*2-Math.PI/2; c.fillStyle='#ffffff'; c.strokeStyle='#f48fb1'; c.lineWidth=2; c.save(); c.translate(100+Math.cos(a)*34,190+Math.sin(a)*34); c.rotate(a); c.beginPath(); c.ellipse(0,0,36,13,0,0,7); c.fill(); c.stroke(); c.restore(); }
    for(let q=0;q<6;q++){ const a=q/6*Math.PI*2+0.5+0.06*Math.sin(tt*2+q), ex2=100+Math.cos(a)*48, ey=190+Math.sin(a)*48; c.strokeStyle='#9ccc65'; c.lineWidth=2; c.beginPath(); c.moveTo(100,190); c.lineTo(ex2,ey); c.stroke();
      c.fillStyle='#8d4f2c'; c.beginPath(); c.ellipse(ex2,ey,9,4,a,0,7); c.fill(); }
    c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.arc(235,360,70,0,7); c.stroke(); c.fillStyle='rgba(255,255,255,0.7)'; c.beginPath(); c.arc(235,360,68,0,7); c.fill();
    for(let q=0;q<5;q++){ const cx=205+(q%3)*30, cy=335+Math.floor(q/3)*45; c.strokeStyle='#8e24aa'; c.lineWidth=1.5; c.beginPath(); c.arc(cx,cy,14,0,7); c.stroke();
      c.strokeStyle=q%2?MC:PC; c.lineWidth=2; c.beginPath(); for(let j=0;j<=6;j++){ const yy=cy-9+j*3, xx=cx-4+3*Math.sin(j*1.4+tt*1.5+q); j?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke(); }
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(128,212); c.lineTo(180,310); c.stroke(); }
  else { c.fillStyle='#ede7f6'; c.fillRect(10,64,320,466); c.fillStyle='#bcaaa4'; c.fillRect(10,470,320,60);
    c.fillStyle='#607d8b'; rr(c,150,440,130,22,6); c.fill(); c.fillRect(205,200,22,240); c.save(); c.translate(216,170); c.rotate(-0.35); c.fillRect(-14,-70,28,110); c.restore();
    c.fillStyle='#cfd8dc'; c.fillRect(170,350,100,8); c.fillStyle='#ffffff'; c.fillRect(190,346,60,4);
    c.fillStyle='#d1c4e9'; c.beginPath(); c.ellipse(80,420,40,48,0,0,7); c.fill(); c.strokeStyle='#558b2f'; c.lineWidth=4; c.beginPath(); c.moveTo(80,372); c.lineTo(80,180); c.stroke();
    for(let k=0;k<12;k++){ const a=k/12*Math.PI*2+tt*0.3; c.strokeStyle='#7cb342'; c.lineWidth=2; c.beginPath(); c.moveTo(80,180); c.lineTo(80+Math.cos(a)*34,150+Math.sin(a)*30); c.stroke();
      c.fillStyle='#f3e5f5'; c.beginPath(); c.arc(80+Math.cos(a)*34,150+Math.sin(a)*30,5,0,7); c.fill(); } }
  c.restore();
  label(c,tx('c.set.'+id),170,36,THEME.gold,15);
  // ---- right: the stages of meiosis (overview), or the detailed stages of meiosis I and II
  if(p.mode===MODES[1]) stages(c,r,t,fin); else {
  c.fillStyle=THEME.panel; rr(c,340,76,610,408,14); c.fill();
  label(c,tx('st.'+stg),645,102,THEME.gold,16);
  const k=Math.min(r.n,3), cyc=fin?0:Math.floor(t/14);
  const M=i=>[{c:MC,tip:null},{c:MC,tip:r.co&&stg>=1&&(stg>1||f>0.5)?PC:null}], P=i=>[{c:PC,tip:r.co&&stg>=1&&(stg>1||f>0.5)?MC:null},{c:PC,tip:null}];
  const flip=i=>((cyc+i)%3===1);
  const ys=i=>180+i*90, cnt=(x,y,s)=>label(c,s,x,y,THEME.ink,15);
  if(stg<=1){ cell(c,645,290,160);
    for(let i=0;i<k;i++){ const two=stg===1||f>0.45, mx=stg===0?560+i*70:620+i*14, px=stg===0?600+i*85:633+i*14, y=stg===0?ys(i)+(i%2?20:-10):ys(i);
      const mc=M(i), pc=P(i); chrom(c,mx-(stg===1?i*0:0),y,LEN[i],two?mc:[mc[0]]); chrom(c,px,stg===0?y+40:y,LEN[i],two?pc:[pc[0]]);
      if(stg===1&&r.co&&f>0.3){ c.fillStyle=THEME.gold; c.font='900 18px '+CF; c.textAlign='center'; c.fillText('✕',(mx+px)/2,y+LEN[i]*0.18); } }
    cnt(645,466,'2n = '+r.d+(stg===0?' · 2C → 4C':' · 4C')); }
  else if(stg<=3){ cell(c,645,290,160); c.strokeStyle=THEME.grid; c.lineWidth=2; c.setLineDash([4,5]); c.beginPath(); c.moveTo(645,140); c.lineTo(645,440); c.stroke(); c.setLineDash([]);
    const sp=stg===3?110*f:0;
    for(let i=0;i<k;i++){ const y=ys(i), L=flip(i)?P(i):M(i), R=flip(i)?M(i):P(i), xl=629-sp, xr=661+sp;
      c.strokeStyle=THEME.muted; c.lineWidth=1.2; c.beginPath(); c.moveTo(500,290); c.lineTo(xl,y); c.moveTo(790,290); c.lineTo(xr,y); c.stroke();
      chrom(c,xl,y,LEN[i],L); chrom(c,xr,y,LEN[i],R); }
    cnt(645,466,'2n = '+r.d+' · 4C'); }
  else { const four=stg===6, sep=stg===5?f:four?1:0;
    const cells=four?[[480,205,'L',0],[480,378,'L',1],[810,205,'R',0],[810,378,'R',1]]:[[515,290,'L',-1],[775,290,'R',-1]];
    cells.forEach(([cx,cy,side,half])=>{ cell(c,cx,cy,four?78:120);
      for(let i=0;i<k;i++){ const hom=(side==='L')===!flip(i)?M(i):P(i), y=four?cy-50+i*48:cy-75+i*75, len=four?LEN[i]*0.62:LEN[i];
        if(four) chrom(c,cx,y,len,[hom[half]]);
        else if(sep>0){ chrom(c,cx-8-30*sep,y,len,[hom[0]]); chrom(c,cx+8+30*sep,y,len,[hom[1]]); }
        else chrom(c,cx,y,len,hom); }
      cnt(cx,cy+(four?68:108),'n = '+r.n); });
    cnt(645,466,four?tx('c.four',{n:r.n}):tx('c.two',{n:r.n})); }
  // progress dots
  for(let i=0;i<7;i++){ c.fillStyle=i===stg?THEME.gold:THEME.muted; c.beginPath(); c.arc(420+i*75,500,i===stg?8:5,0,7); c.fill(); }
  }
  readout(c,['2n = '+r.d+'  →  n = '+r.n,tx('c.kinds',{x:r.co?'≥ '+sci(r.G1):sci(r.G0)})],560,8);
  label(c,'■ '+tx('c.mom'),120,520,MC,12,'left'); label(c,'■ '+tx('c.dad'),245,520,PC,12,'left');
  const kk=Math.min(r.n,p.mode===MODES[1]?2:3); if(r.n>kk) label(c,tx('c.show',{k:kk,n:r.n}),645,526,THEME.muted,12);
},
problems(p,r,ex){ fix(p); const org=exT(this,ex,'org');
  const cur={from:true,q:tx('q1',{org,d:r.d}),steps:[tx('s1a',{d:r.d,n:r.n}),tx('s1b',{pw:'2'+sup(r.n),g:sci(r.G0)})],ans:tx('a1',{n:r.n,g:sci(r.G0)})};
  const m=pick([10,25,40,50,100,250]);
  const q2={q:tx('q2',{m}),steps:[tx('s2a'),`${m} × 4 = ${m*4}`],ans:tx('a2',{x:m*4})};
  const n3=pick([2,3,4,5,6]), g3=Math.pow(2,n3);
  const q3={q:tx('q3',{d:2*n3}),steps:[tx('s3a',{n:n3,pw:'2'+sup(n3),g:g3}),tx('s3b',{g:g3,z:g3*g3})],ans:tx('a3',{g:g3,z:g3*g3})};
  const x=pick([3,3.5,5,6.5,7]);
  const q4={q:tx('q4',{x:fmt(x)}),steps:[tx('s4a',{a:fmt(2*x),b:fmt(4*x)}),tx('s4b',{a:fmt(2*x),x:fmt(x)})],ans:tx('a4',{a:fmt(2*x),b:fmt(4*x)})};
  const k5=pick([2,3,4,5,6]), g5=Math.pow(2,k5);
  const q5={q:tx('q5',{k:k5}),steps:[tx('s5a'),`2${sup(k5)} = ${g5}`],ans:tx('a5',{g:g5})};
  const i6=pick([0,1,2,3,4,5]), st6=[2,1,3,4,10,6][i6];
  const q6={q:tx('q6',{x:tx('qx.'+i6)}),steps:[tx('s6a'),tx('ms.'+st6)+': '+tx('md.'+st6)],ans:tx('ms.'+st6)};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const raw=(x.raw||'').toLowerCase(), K=x.KW||{};
  const m2=raw.match(/2\s*n\s*[=:]\s*(\d+)/), m1=m2?null:raw.match(/(^|[^0-9a-z\u0900-\u0dff])n\s*[=:]\s*(\d+)/);
  let done=false;
  if(m2){ setP('dip',+m2[1]); done=true; } else if(m1){ setP('dip',2*m1[2],'n = '+m1[2]+' → 2n = '+(2*m1[2])); done=true; }
  const free=nums.filter(n=>!n.kind);
  nums.forEach(n=>{ if(n.u==='n'){ n.kind='used'; return; }
    if(done){ if(m2&&+m2[1]===n.v||m1&&+m1[2]===n.v) n.kind='used'; return; }
    if(!n.kind&&n.v>=2&&n.v<=80&&(x.has(raw.slice(n.at,n.at+40),K.chrom||[])||free.length===1)){ setP('dip',n.v); n.kind='used'; done=true; } });
  if(x.has(q,K.noco||[])) setP('co','✗'); else if(x.has(q,K.coW||[])) setP('co','✓');
  if(x.has(q,K.stw||[])) setP('mode',MODES[1],tx('und.st')); },
tests:[
  ["en","stages of meiosis I and II on a lily slide: leptotene, zygotene, pachytene, diplotene, diakinesis, 2n = 24","lily",{"dip":24,"mode":"I → II"}],
  ["en","meiosis stages from leptotene to telophase II in frog eggs and sperm, 26 chromosomes","frog",{"dip":26,"mode":"I → II"}],
  ["es","etapas de la meiosis I y II en el lirio: leptoteno, cigoteno, paquiteno, diploteno, diacinesis, 2n = 24","lily",{"dip":24,"mode":"I → II"}],
  ["hi","लिली में अर्धसूत्री विभाजन I और II की अवस्थाएँ: तनुपट्ट, युग्मपट्ट, स्थूलपट्ट, 2n = 24","lily",{"dip":24,"mode":"I → II"}],
  ["te","లిల్లీ పువ్వులో క్షయకరణ విభజన I, II దశలు: లెప్టోటీన్, జైగోటీన్, పాకిటీన్, 2n = 24","lily",{"dip":24,"mode":"I → II"}],
  ["ta","லில்லி மலரில் குன்றல் பகுப்பு I, II நிலைகள்: லெப்டோடீன், சைகோடீன், பாக்கிடீன், 2n = 24","lily",{"dip":24,"mode":"I → II"}],
  ["kn","ಲಿಲ್ಲಿ ಹೂವಿನಲ್ಲಿ ಊನ ವಿಭಜನೆ I ಮತ್ತು II ಹಂತಗಳು: ಲೆಪ್ಟೋಟೀನ್, ಜೈಗೋಟೀನ್, ಪ್ಯಾಕಿಟೀನ್, 2n = 24","lily",{"dip":24,"mode":"I → II"}],
  ["en","meiosis: why brothers and sisters look different, 2n = 46 with crossing over","siblings",{"dip":46,"co":"✓"}],
  ["en","pollen formation in a maize tassel by meiosis, 20 chromosomes","pollen",{"dip":20}],
  ["en","frog eggs and sperm (gametes) in a pond: 26 chromosomes, haploid gametes","frog",{"dip":26}],
  ["en","onion flower bud under the microscope: meiosis halves 16 chromosomes, no crossing over","onion",{"dip":16,"co":"✗"}],
  ["es","meiosis: por qué los hermanos son diferentes, 2n = 46, con entrecruzamiento","siblings",{"dip":46,"co":"✓"}],
  ["es","formación del polen en la flor del maíz, meiosis con 20 cromosomas","pollen",{"dip":20}],
  ["hi","अर्धसूत्री विभाजन: मेंढक के अंड और शुक्राणु, 26 गुणसूत्र","frog",{"dip":26}],
  ["hi","भाई-बहन अलग क्यों दिखते हैं: अर्धसूत्री विभाजन, 2n = 46","siblings",{"dip":46}],
  ["te","క్షయకరణ విభజన: మొక్కజొన్న పుప్పొడి రేణువులు, 20 క్రోమోజోములు","pollen",{"dip":20}],
  ["te","ఉల్లి పూమొగ్గలో క్షయకరణ విభజన, 16 క్రోమోజోములు, వినిమయం లేకుండా","onion",{"dip":16,"co":"✗"}],
  ["ta","குன்றல் பகுப்பு: உடன்பிறந்தவர்கள் ஏன் வேறுபடுகிறார்கள், 2n = 46","siblings",{"dip":46}],
  ["ta","தவளையின் அண்டம் மற்றும் விந்து செல், குன்றல் பகுப்பு, 26 குரோமோசோம்கள்","frog",{"dip":26}],
  ["kn","ಊನ ವಿಭಜನೆ: ಈರುಳ್ಳಿ ಹೂಮೊಗ್ಗು, 16 ವರ್ಣತಂತುಗಳು","onion",{"dip":16}],
  ["kn","ಮೆಕ್ಕೆಜೋಳದ ಪರಾಗ ಕಣಗಳ ರಚನೆ, ಊನ ವಿಭಜನೆ, 2n = 20","pollen",{"dip":20}]
],
i18n:{
 en:{
   "sw.ex_siblings":"Brothers and sisters have the same parents, but they do not look exactly alike.","sw.ex_pollen":"A maize tassel is making pollen.","sw.ex_frog":"Frogs lay eggs in a pond.","sw.ex_onion":"Students look at a young onion flower bud under a microscope.","sw.ex_lily":"Students look at a lily anther (the pollen-making part) under a microscope.","sw.body":"A {org} body cell has 2n = {d} <b>chromosomes</b> (packages of DNA, in pairs).","sw.idea":"<b>Meiosis</b> is the cell division that makes sex cells (<b>gametes</b>: egg, sperm or pollen). One cell divides twice into 4 cells, each with <b>half</b> the chromosomes.","sw.half":"{d} ÷ 2 = <b>{n}</b> chromosomes in each gamete: one from each pair.","sw.mix1":"The one pair is shared out at random, so there are 2{sup} = <b>{G0}</b> kinds of gamete.","sw.mixN":"Each of the {n} pairs is shared out at random, so there are 2{sup} = <b>{G0}</b> kinds of gamete.","sw.coOn":"<b>Crossing over</b> (partners swap pieces) makes at least {G1} kinds.","sw.coOff":"Crossing over (partners swapping pieces) is off here; it would make more kinds.","sw.join":"When two gametes join, {n} + {n} = {d}: the full number comes back.","sw.j_siblings":"That is why each child gets a different mix.","sw.j_pollen":"Each pollen mother cell gives a group of 4 pollen grains.","sw.j_frog":"The joined cell grows into a tadpole.","sw.j_onion":"Look for cells in groups of four.","sw.j_lily":"One slide shows every stage.","sw.tryStages":"Try it: watch the dots at the bottom step through the stages, and the gold name at the top change.","sw.tryCo":"Try it: switch \"crossing over\" to ✗ and watch the number of kinds of gamete drop.",
  "p.mode":"view","ex.lily":"🌷 Lily anther slide: stages of meiosis","lily.org":"lily plant","c.set.lily":"Lab: lily anther squash","t3.lily":"A lily anther is the classic slide for meiosis: its pollen mother cells are large, and one slide shows leptotene threads, pachytene pairs, chiasmata at diplotene and tetrads of four cells.","t7":"Prophase I is long and has five substages: leptotene (threads condense), zygotene (homologues pair: synapsis, with the synaptonemal complex), pachytene (bivalent of four chromatids; crossing over at recombination nodules), diplotene (homologues separate but stay joined at X-shaped chiasmata) and diakinesis (chiasmata move to the ends, the nuclear envelope breaks).","t8":"Meiosis I is the reduction division: whole homologues separate at anaphase I, so 2n → n. Meiosis II is like mitosis: centromeres split at anaphase II and sister chromatids separate, giving four haploid cells.","ms.0":"Prophase I · Leptotene","ms.1":"Prophase I · Zygotene","ms.2":"Prophase I · Pachytene","ms.3":"Prophase I · Diplotene","ms.4":"Prophase I · Diakinesis","ms.5":"Metaphase I","ms.6":"Anaphase I","ms.7":"Telophase I","ms.8":"Prophase II","ms.9":"Metaphase II","ms.10":"Anaphase II","ms.11":"Telophase II","md.0":"Chromosomes condense into long threads","md.1":"Homologues pair up: synapsis","md.2":"Crossing over at recombination nodules","md.2n":"Bivalents form; no crossing over here","md.3":"Homologues part; chiasmata hold them","md.4":"Chiasmata move to the ends; envelope breaks","md.5":"Bivalents line up on the equator","md.6":"Homologues go to opposite poles","md.7":"Two cells (dyad); short interkinesis","md.8":"Chromosomes condense again; new spindles","md.9":"Chromosomes line up in each cell","md.10":"Centromeres split; sister chromatids separate","md.11":"Four haploid cells (tetrad)","c.sc":"synaptonemal complex","c.nod":"recombination nodule","c.chi":"chiasma","q6":"In which stage of meiosis {x}?","qx.0":"does crossing over take place","qx.1":"does synapsis (pairing of homologues) begin","qx.2":"do chiasmata first become visible","qx.3":"do chiasmata move to the ends while the nuclear envelope breaks down","qx.4":"do sister chromatids separate","qx.5":"do homologous chromosomes separate","s6a":"Order: leptotene → zygotene → pachytene → diplotene → diakinesis (prophase I) → metaphase I → anaphase I → telophase I → prophase II → metaphase II → anaphase II → telophase II.","und.st":"view: stages of meiosis I and II",
  "t5":"Chromosomal theory of inheritance (Sutton and Boveri, 1902): chromosomes behave just like Mendel's factors. They come in pairs; the two of a pair separate at anaphase I (segregation); and each of the {n} pairs lines up at metaphase I independently of the others (independent assortment). So genes are carried on chromosomes.",
  "t6":"Morgan's fruit-fly crosses then showed that genes on the same chromosome tend to stay together (linkage) unless crossing over in prophase I swaps them (recombination) — the proof that genes really sit on chromosomes.",
  "q5":"A plant is heterozygous for {k} genes, each on a different chromosome pair. Using the chromosomal theory of inheritance, how many kinds of gametes does it make, and what fraction of the gametes is each kind?",
  "s5a":"Each chromosome pair lines up at metaphase I independently of the others, so every gene pair segregates on its own.",
  "a5":"{g} kinds, each 1/{g} of the gametes",
  "name":"Meiosis & Gamete Formation",
  "fsub":"meiosis halves the chromosome number (2n → n); independent assortment gives 2ⁿ kinds of gametes, crossing over many more",
  "idea":"Meiosis is the cell division that makes gametes (egg and sperm cells in animals, pollen and egg cells in plants). One diploid cell divides twice to give four haploid cells. Homologous chromosomes pair up, swap pieces (crossing over) and are shared out at random, so every gamete is different. Fertilisation then restores the full number.",
  "p.dip":"chromosomes in a body cell (2n)","p.co":"crossing over",
  "ex.siblings":"👨‍👩‍👧‍👦 Why brothers and sisters differ","ex.pollen":"🌽 Pollen forming in a maize tassel","ex.frog":"🐸 Frog eggs and sperm in a pond","ex.onion":"🔬 Onion flower bud under a microscope",
  "siblings.org":"human","pollen.org":"maize plant","frog.org":"frog","onion.org":"onion plant",
  "v.org":"organism","v.n":"chromosomes in each gamete","v.ia":"kinds from independent assortment","v.kinds":"kinds of gamete","v.zyg":"combinations in a zygote","v.dna":"DNA per cell",
  "st.0":"Interphase: DNA is copied","st.1":"Prophase I: pairs join, crossing over","st.2":"Metaphase I: pairs on the equator","st.3":"Anaphase I: partners separate","st.4":"Telophase I: two cells","st.5":"Meiosis II: chromatids separate","st.6":"Four haploid cells (gametes)",
  "t1":"A {org} has 2n = {d} chromosomes in each body cell. Meiosis halves this: every gamete gets n = {n}, one chromosome from each pair.",
  "t2.co":"The {n} pairs line up independently, giving {pw} = {g} kinds of gametes. Crossing over swaps pieces between partners, so there are at least {g2} kinds.",
  "t2.no":"Even without crossing over, the way the {n} pairs line up gives {pw} = {g} kinds of gametes. Crossing over would add far more.",
  "t3.siblings":"Children of the same parents get a different mix of their parents' chromosomes, so brothers and sisters look alike but not the same (only identical twins come from one fertilised egg).",
  "t3.pollen":"In the anthers of the maize tassel, each pollen mother cell divides by meiosis into a group of four haploid cells (a tetrad) that become pollen grains.",
  "t3.frog":"A female frog lays eggs in water and a male releases sperm over them. Each egg and each sperm is haploid; when they fuse, the zygote has the full diploid number again.",
  "t3.onion":"Onion root tips show mitosis; young flower buds show meiosis. Under a microscope, students can find pairs of chromosomes and cells in groups of four.",
  "t4":"Ask: at fertilisation n + n = {n} + {n} = {d}. What would happen to the chromosome number in each generation if gametes were made by mitosis instead?",
  "c.set.siblings":"Home: one family","c.set.pollen":"Field: maize tassel","c.set.frog":"Pond: frog eggs","c.set.onion":"School lab: onion bud",
  "c.two":"2 cells, n = {n} each","c.four":"4 gametes, n = {n} each","c.kinds":"kinds of gamete: {x}","c.mom":"from mother","c.dad":"from father","c.show":"showing {k} of {n} pairs",
  "q1":"On the board: a {org} cell with 2n = {d}. How many chromosomes are in each gamete, and how many kinds of gamete can independent assortment alone produce?",
  "s1a":"n = 2n ÷ 2 = {d} ÷ 2 = {n}",
  "s1b":"kinds = 2ⁿ = {pw} = {g}",
  "a1":"{n} chromosomes; {g} kinds of gamete",
  "q2":"In an anther, {m} pollen mother cells divide by meiosis. How many pollen grains are formed?",
  "s2a":"Each meiosis gives four haploid cells",
  "a2":"{x} pollen grains",
  "q3":"An organism has 2n = {d}. How many kinds of gamete can it make by independent assortment, and how many chromosome combinations can a zygote of two such parents have?",
  "s3a":"n = {n}, so kinds = {pw} = {g}",
  "s3b":"zygote combinations = {g} × {g} = {z}",
  "a3":"{g} kinds of gamete; {z} combinations",
  "q4":"A gamete nucleus holds {x} pg of DNA (1C). How much DNA is in the cell at prophase I, and in each cell after meiosis I?",
  "s4a":"Body cell = 2C = {a} pg; DNA is copied before meiosis: 4C = {b} pg",
  "s4b":"After meiosis I: 2C = {a} pg; after meiosis II: 1C = {x} pg",
  "a4":"{b} pg at prophase I; {a} pg after meiosis I"
 },
 es:{
   "sw.ex_siblings":"Los hermanos tienen los mismos padres, pero no son exactamente iguales.","sw.ex_pollen":"Una espiga de maíz está produciendo polen.","sw.ex_frog":"Las ranas ponen huevos en una charca.","sw.ex_onion":"Unos alumnos miran un botón floral joven de cebolla al microscopio.","sw.ex_lily":"Unos alumnos miran una antera de lirio (la parte que hace el polen) al microscopio.","sw.body":"Una célula del cuerpo de {org} tiene 2n = {d} <b>cromosomas</b> (paquetes de ADN, en parejas).","sw.idea":"La <b>meiosis</b> es la división celular que forma las células sexuales (<b>gametos</b>: óvulo, espermatozoide o polen). Una célula se divide dos veces en 4 células, cada una con la <b>mitad</b> de los cromosomas.","sw.half":"{d} ÷ 2 = <b>{n}</b> cromosomas en cada gameto: uno de cada pareja.","sw.mix1":"La única pareja se reparte al azar, así que hay 2{sup} = <b>{G0}</b> tipos de gameto.","sw.mixN":"Cada una de las {n} parejas se reparte al azar, así que hay 2{sup} = <b>{G0}</b> tipos de gameto.","sw.coOn":"El <b>entrecruzamiento</b> (las parejas intercambian trozos) forma al menos {G1} tipos.","sw.coOff":"El entrecruzamiento (parejas que intercambian trozos) está apagado aquí; formaría más tipos.","sw.join":"Cuando se unen dos gametos, {n} + {n} = {d}: vuelve el número completo.","sw.j_siblings":"Por eso cada hijo recibe una mezcla distinta.","sw.j_pollen":"Cada célula madre del polen da un grupo de 4 granos de polen.","sw.j_frog":"La célula unida crece hasta ser un renacuajo.","sw.j_onion":"Busca células en grupos de cuatro.","sw.j_lily":"Un solo portaobjetos muestra todas las etapas.","sw.tryStages":"Pruébalo: mira cómo los puntos de abajo avanzan por las etapas y cambia el nombre dorado de arriba.","sw.tryCo":"Pruébalo: pon \"entrecruzamiento\" en ✗ y mira cómo baja el número de tipos de gameto.",
  "p.mode":"vista","ex.lily":"🌷 Antera de lirio al microscopio: etapas de la meiosis","lily.org":"lirio","c.set.lily":"Laboratorio: antera de lirio","t3.lily":"La antera del lirio es la preparación clásica de la meiosis: sus células madre del polen son grandes, y una sola preparación muestra hilos de leptoteno, parejas de paquiteno, quiasmas en el diploteno y tétradas de cuatro células.","t7":"La profase I es larga y tiene cinco subetapas: leptoteno (los hilos se condensan), cigoteno (los homólogos se aparean: sinapsis, con el complejo sinaptonémico), paquiteno (bivalente de cuatro cromátidas; entrecruzamiento en los nódulos de recombinación), diploteno (los homólogos se separan pero siguen unidos por quiasmas en forma de X) y diacinesis (los quiasmas se desplazan a los extremos y se rompe la envoltura nuclear).","t8":"La meiosis I es la división reduccional: en la anafase I se separan los homólogos completos, así que 2n → n. La meiosis II se parece a la mitosis: los centrómeros se dividen en la anafase II y se separan las cromátidas hermanas, dando cuatro células haploides.","ms.0":"Profase I · Leptoteno","ms.1":"Profase I · Cigoteno","ms.2":"Profase I · Paquiteno","ms.3":"Profase I · Diploteno","ms.4":"Profase I · Diacinesis","ms.5":"Metafase I","ms.6":"Anafase I","ms.7":"Telofase I","ms.8":"Profase II","ms.9":"Metafase II","ms.10":"Anafase II","ms.11":"Telofase II","md.0":"Los cromosomas se condensan en hilos","md.1":"Los homólogos se aparean: sinapsis","md.2":"Entrecruzamiento en nódulos de recombinación","md.2n":"Se forman bivalentes; aquí sin entrecruzamiento","md.3":"Los homólogos se separan; los quiasmas los unen","md.4":"Los quiasmas van a los extremos; se rompe la envoltura","md.5":"Los bivalentes se alinean en el ecuador","md.6":"Los homólogos van a polos opuestos","md.7":"Dos células (díada); breve intercinesis","md.8":"Los cromosomas se condensan otra vez; nuevos husos","md.9":"Los cromosomas se alinean en cada célula","md.10":"Se dividen los centrómeros; se separan las cromátidas","md.11":"Cuatro células haploides (tétrada)","c.sc":"complejo sinaptonémico","c.nod":"nódulo de recombinación","c.chi":"quiasma","q6":"¿En qué etapa de la meiosis {x}?","qx.0":"ocurre el entrecruzamiento","qx.1":"comienza la sinapsis (apareamiento de homólogos)","qx.2":"se ven por primera vez los quiasmas","qx.3":"los quiasmas se desplazan a los extremos mientras se rompe la envoltura nuclear","qx.4":"se separan las cromátidas hermanas","qx.5":"se separan los cromosomas homólogos","s6a":"Orden: leptoteno → cigoteno → paquiteno → diploteno → diacinesis (profase I) → metafase I → anafase I → telofase I → profase II → metafase II → anafase II → telofase II.","und.st":"vista: etapas de la meiosis I y II",
  "t5":"Teoría cromosómica de la herencia (Sutton y Boveri, 1902): los cromosomas se comportan igual que los factores de Mendel. Van en pares; los dos de un par se separan en la anafase I (segregación); y cada uno de los {n} pares se coloca en la metafase I sin depender de los demás (distribución independiente). Por tanto, los genes están en los cromosomas.",
  "t6":"Después, los cruces de Morgan con moscas de la fruta mostraron que los genes del mismo cromosoma tienden a heredarse juntos (ligamiento) salvo que el entrecruzamiento de la profase I los intercambie (recombinación): la prueba de que los genes están en los cromosomas.",
  "q5":"Una planta es heterocigota para {k} genes, cada uno en un par de cromosomas distinto. Según la teoría cromosómica de la herencia, ¿cuántos tipos de gametos forma y qué fracción de los gametos es cada tipo?",
  "s5a":"Cada par de cromosomas se coloca en la metafase I sin depender de los demás, así que cada par de genes segrega por su cuenta.",
  "a5":"{g} tipos, cada uno 1/{g} de los gametos",
  "name":"Meiosis y formación de gametos",
  "fsub":"la meiosis reduce a la mitad el número de cromosomas (2n → n); la distribución independiente da 2ⁿ tipos de gametos y el entrecruzamiento muchos más",
  "idea":"La meiosis es la división celular que forma los gametos (óvulos y espermatozoides en animales, polen y óvulos en plantas). Una célula diploide se divide dos veces y da cuatro células haploides. Los cromosomas homólogos se emparejan, intercambian trozos (entrecruzamiento) y se reparten al azar, así que cada gameto es distinto. La fecundación recupera el número completo.",
  "p.dip":"cromosomas en una célula del cuerpo (2n)","p.co":"entrecruzamiento",
  "ex.siblings":"👨‍👩‍👧‍👦 Por qué los hermanos son distintos","ex.pollen":"🌽 Polen formándose en la flor del maíz","ex.frog":"🐸 Óvulos y espermatozoides de rana en un estanque","ex.onion":"🔬 Botón floral de cebolla al microscopio",
  "siblings.org":"ser humano","pollen.org":"planta de maíz","frog.org":"rana","onion.org":"planta de cebolla",
  "v.org":"organismo","v.n":"cromosomas en cada gameto","v.ia":"tipos por distribución independiente","v.kinds":"tipos de gameto","v.zyg":"combinaciones en un cigoto","v.dna":"ADN por célula",
  "st.0":"Interfase: se copia el ADN","st.1":"Profase I: parejas y entrecruzamiento","st.2":"Metafase I: parejas en el ecuador","st.3":"Anafase I: se separan las parejas","st.4":"Telofase I: dos células","st.5":"Meiosis II: se separan las cromátidas","st.6":"Cuatro células haploides (gametos)",
  "t1":"Un(a) {org} tiene 2n = {d} cromosomas en cada célula del cuerpo. La meiosis lo reduce a la mitad: cada gameto recibe n = {n}, un cromosoma de cada pareja.",
  "t2.co":"Las {n} parejas se colocan de forma independiente y dan {pw} = {g} tipos de gametos. El entrecruzamiento intercambia trozos entre homólogos, así que hay al menos {g2} tipos.",
  "t2.no":"Aun sin entrecruzamiento, la forma en que se colocan las {n} parejas da {pw} = {g} tipos de gametos. El entrecruzamiento añadiría muchísimos más.",
  "t3.siblings":"Los hijos de los mismos padres reciben una mezcla distinta de los cromosomas de sus padres; por eso los hermanos se parecen pero no son iguales (solo los gemelos idénticos vienen de un mismo óvulo fecundado).",
  "t3.pollen":"En las anteras de la flor masculina del maíz, cada célula madre del polen se divide por meiosis en un grupo de cuatro células haploides (una tétrada) que se convierten en granos de polen.",
  "t3.frog":"La rana hembra pone los óvulos en el agua y el macho libera espermatozoides sobre ellos. Cada óvulo y cada espermatozoide es haploide; al unirse, el cigoto vuelve a tener el número diploide.",
  "t3.onion":"Las puntas de la raíz de la cebolla muestran mitosis; los botones florales jóvenes muestran meiosis. Al microscopio se ven parejas de cromosomas y células en grupos de cuatro.",
  "t4":"Pregunta: en la fecundación n + n = {n} + {n} = {d}. ¿Qué pasaría con el número de cromosomas en cada generación si los gametos se formaran por mitosis?",
  "c.set.siblings":"Casa: una familia","c.set.pollen":"Campo: flor del maíz","c.set.frog":"Estanque: huevos de rana","c.set.onion":"Laboratorio: botón de cebolla",
  "c.two":"2 células, n = {n} cada una","c.four":"4 gametos, n = {n} cada uno","c.kinds":"tipos de gameto: {x}","c.mom":"de la madre","c.dad":"del padre","c.show":"se ven {k} de {n} parejas",
  "q1":"En la pizarra: una célula de {org} con 2n = {d}. ¿Cuántos cromosomas hay en cada gameto y cuántos tipos de gameto puede dar solo la distribución independiente?",
  "s1a":"n = 2n ÷ 2 = {d} ÷ 2 = {n}",
  "s1b":"tipos = 2ⁿ = {pw} = {g}",
  "a1":"{n} cromosomas; {g} tipos de gameto",
  "q2":"En una antera, {m} células madre del polen se dividen por meiosis. ¿Cuántos granos de polen se forman?",
  "s2a":"Cada meiosis da cuatro células haploides",
  "a2":"{x} granos de polen",
  "q3":"Un organismo tiene 2n = {d}. ¿Cuántos tipos de gameto puede formar por distribución independiente y cuántas combinaciones de cromosomas puede tener un cigoto de dos padres así?",
  "s3a":"n = {n}, así que tipos = {pw} = {g}",
  "s3b":"combinaciones en el cigoto = {g} × {g} = {z}",
  "a3":"{g} tipos de gameto; {z} combinaciones",
  "q4":"El núcleo de un gameto tiene {x} pg de ADN (1C). ¿Cuánto ADN hay en la célula en la profase I y en cada célula tras la meiosis I?",
  "s4a":"Célula del cuerpo = 2C = {a} pg; el ADN se copia antes de la meiosis: 4C = {b} pg",
  "s4b":"Tras la meiosis I: 2C = {a} pg; tras la meiosis II: 1C = {x} pg",
  "a4":"{b} pg en la profase I; {a} pg tras la meiosis I"
 },
 hi:{
   "sw.ex_siblings":"भाई-बहनों के माता-पिता एक ही होते हैं, पर वे बिल्कुल एक जैसे नहीं दिखते।","sw.ex_pollen":"मक्के का नर पुष्पगुच्छ परागकण बना रहा है।","sw.ex_frog":"मेंढक तालाब में अंडे देते हैं।","sw.ex_onion":"विद्यार्थी सूक्ष्मदर्शी से प्याज़ की एक नई फूल-कली देखते हैं।","sw.ex_lily":"विद्यार्थी सूक्ष्मदर्शी से लिली का परागकोश (परागकण बनाने वाला भाग) देखते हैं।","sw.body":"{org} की एक शरीर कोशिका में 2n = {d} <b>गुणसूत्र</b> (DNA के पैकेट, जोड़ों में) होते हैं।","sw.idea":"<b>अर्धसूत्री विभाजन</b> वह कोशिका विभाजन है जो लैंगिक कोशिकाएँ (<b>युग्मक</b>: अंडाणु, शुक्राणु या परागकण) बनाता है। एक कोशिका दो बार बँटकर 4 कोशिकाएँ बनाती है, हर एक में <b>आधे</b> गुणसूत्र।","sw.half":"{d} ÷ 2 = हर युग्मक में <b>{n}</b> गुणसूत्र: हर जोड़े से एक।","sw.mix1":"एकमात्र जोड़ा संयोग से बँटता है, इसलिए 2{sup} = <b>{G0}</b> प्रकार के युग्मक बनते हैं।","sw.mixN":"{n} जोड़ों में से हर एक संयोग से बँटता है, इसलिए 2{sup} = <b>{G0}</b> प्रकार के युग्मक बनते हैं।","sw.coOn":"<b>जीन विनिमय</b> (जोड़ीदार टुकड़े बदलते हैं) कम से कम {G1} प्रकार बनाता है।","sw.coOff":"जीन विनिमय (जोड़ीदारों का टुकड़े बदलना) यहाँ बंद है; यह और प्रकार बनाता।","sw.join":"जब दो युग्मक मिलते हैं, {n} + {n} = {d}: पूरी संख्या वापस आ जाती है।","sw.j_siblings":"इसीलिए हर बच्चे को अलग मिश्रण मिलता है।","sw.j_pollen":"हर पराग मातृ कोशिका 4 परागकणों का एक समूह देती है।","sw.j_frog":"जुड़ी हुई कोशिका बढ़कर टैडपोल बनती है।","sw.j_onion":"चार-चार के समूहों में कोशिकाएँ खोजो।","sw.j_lily":"एक ही स्लाइड हर अवस्था दिखाती है।","sw.tryStages":"करके देखो: नीचे के बिंदुओं को अवस्थाओं से गुज़रते और ऊपर के सुनहरे नाम को बदलते देखो।","sw.tryCo":"करके देखो: \"जीन विनिमय\" को ✗ करो और युग्मकों के प्रकारों की संख्या घटते देखो।",
  "p.mode":"दृश्य","ex.lily":"🌷 लिली का परागकोश: अर्धसूत्री विभाजन की अवस्थाएँ","lily.org":"लिली का पौधा","c.set.lily":"प्रयोगशाला: लिली परागकोश","t3.lily":"लिली का परागकोश अर्धसूत्री विभाजन की पारंपरिक स्लाइड है: इसकी पराग मातृ कोशिकाएँ बड़ी होती हैं, और एक ही स्लाइड में तनुपट्ट के धागे, स्थूलपट्ट के जोड़े, द्विपट्ट में काइऐज़्मेटा और चार कोशिकाओं के चतुष्क दिखते हैं।","t7":"पूर्वावस्था I लंबी होती है और इसकी पाँच उप-अवस्थाएँ हैं: तनुपट्ट (धागे संघनित होते हैं), युग्मपट्ट (समजात जोड़े बनाते हैं: सूत्रयुग्मन, सिनैप्टोनीमल सम्मिश्र के साथ), स्थूलपट्ट (चार अर्धगुणसूत्रों का द्विसंयोजक; पुनर्योजन ग्रंथिकाओं पर जीन विनिमय), द्विपट्ट (समजात अलग होते हैं पर X आकार के काइऐज़्मेटा पर जुड़े रहते हैं) और पारगतिक्रम (काइऐज़्मेटा सिरों की ओर खिसकते हैं, केंद्रक आवरण टूटता है)।","t8":"अर्धसूत्री I न्यूनीकरण विभाजन है: पश्चावस्था I में पूरे समजात अलग होते हैं, इसलिए 2n → n। अर्धसूत्री II समसूत्री जैसा है: पश्चावस्था II में गुणसूत्रबिंदु बँटते हैं और सहोदर अर्धगुणसूत्र अलग होते हैं, जिससे चार अगुणित कोशिकाएँ बनती हैं।","ms.0":"पूर्वावस्था I · तनुपट्ट","ms.1":"पूर्वावस्था I · युग्मपट्ट","ms.2":"पूर्वावस्था I · स्थूलपट्ट","ms.3":"पूर्वावस्था I · द्विपट्ट","ms.4":"पूर्वावस्था I · पारगतिक्रम","ms.5":"मध्यावस्था I","ms.6":"पश्चावस्था I","ms.7":"अंत्यावस्था I","ms.8":"पूर्वावस्था II","ms.9":"मध्यावस्था II","ms.10":"पश्चावस्था II","ms.11":"अंत्यावस्था II","md.0":"गुणसूत्र लंबे धागों में संघनित","md.1":"समजात जोड़े बनाते हैं: सूत्रयुग्मन","md.2":"पुनर्योजन ग्रंथिकाओं पर जीन विनिमय","md.2n":"द्विसंयोजक बने; यहाँ विनिमय नहीं","md.3":"समजात अलग; काइऐज़्मेटा जोड़े रखते हैं","md.4":"काइऐज़्मेटा सिरों पर; आवरण टूटता है","md.5":"द्विसंयोजक मध्य रेखा पर","md.6":"समजात विपरीत ध्रुवों की ओर","md.7":"दो कोशिकाएँ (द्विक); छोटा अंतरालावस्था","md.8":"गुणसूत्र फिर संघनित; नए तर्कु","md.9":"हर कोशिका में गुणसूत्र मध्य रेखा पर","md.10":"गुणसूत्रबिंदु बँटे; अर्धगुणसूत्र अलग","md.11":"चार अगुणित कोशिकाएँ (चतुष्क)","c.sc":"सिनैप्टोनीमल सम्मिश्र","c.nod":"पुनर्योजन ग्रंथिका","c.chi":"काइऐज़्मा","q6":"अर्धसूत्री विभाजन की किस अवस्था में {x}?","qx.0":"जीन विनिमय होता है","qx.1":"सूत्रयुग्मन (समजातों का जोड़ा बनना) शुरू होता है","qx.2":"काइऐज़्मेटा पहली बार दिखते हैं","qx.3":"काइऐज़्मेटा सिरों की ओर खिसकते हैं और केंद्रक आवरण टूटता है","qx.4":"सहोदर अर्धगुणसूत्र अलग होते हैं","qx.5":"समजात गुणसूत्र अलग होते हैं","s6a":"क्रम: तनुपट्ट → युग्मपट्ट → स्थूलपट्ट → द्विपट्ट → पारगतिक्रम (पूर्वावस्था I) → मध्यावस्था I → पश्चावस्था I → अंत्यावस्था I → पूर्वावस्था II → मध्यावस्था II → पश्चावस्था II → अंत्यावस्था II।","und.st":"दृश्य: अर्धसूत्री I और II की अवस्थाएँ",
  "t5":"वंशागति का गुणसूत्रीय सिद्धांत (सटन और बोवेरी, 1902): गुणसूत्र ठीक मेंडल के कारकों जैसा व्यवहार करते हैं। वे जोड़ों में होते हैं; एक जोड़े के दोनों पश्चावस्था I में अलग होते हैं (पृथक्करण); और {n} जोड़ों में से हर जोड़ा मध्यावस्था I में दूसरों से स्वतंत्र रूप से सजता है (स्वतंत्र अपव्यूहन)। इसलिए जीन गुणसूत्रों पर होते हैं।",
  "t6":"बाद में मॉर्गन के फल मक्खी संकरणों ने दिखाया कि एक ही गुणसूत्र के जीन साथ-साथ जाते हैं (सहलग्नता), जब तक पूर्वावस्था I का जीन विनिमय उन्हें बदल न दे (पुनर्योजन) — यही प्रमाण है कि जीन सचमुच गुणसूत्रों पर हैं।",
  "q5":"एक पौधा {k} जीनों के लिए विषमयुग्मजी है, हर जीन अलग गुणसूत्र जोड़े पर। वंशागति के गुणसूत्रीय सिद्धांत से बताइए: वह कितने प्रकार के युग्मक बनाता है, और हर प्रकार युग्मकों का कितना भाग है?",
  "s5a":"हर गुणसूत्र जोड़ा मध्यावस्था I में दूसरों से स्वतंत्र सजता है, इसलिए हर जीन जोड़ा अपने आप पृथक होता है।",
  "a5":"{g} प्रकार, हर एक युग्मकों का 1/{g}",
  "name":"अर्धसूत्री विभाजन और युग्मक निर्माण",
  "fsub":"अर्धसूत्री विभाजन गुणसूत्रों की संख्या आधी कर देता है (2n → n); स्वतंत्र अपव्यूहन से 2ⁿ प्रकार के युग्मक बनते हैं, जीन विनिमय से और भी अधिक",
  "idea":"अर्धसूत्री विभाजन वह कोशिका विभाजन है जिससे युग्मक बनते हैं (जंतुओं में अंड और शुक्राणु, पौधों में परागकण और अंड कोशिका)। एक द्विगुणित कोशिका दो बार विभाजित होकर चार अगुणित कोशिकाएँ बनाती है। समजात गुणसूत्र जोड़े बनाते हैं, टुकड़ों का आदान-प्रदान करते हैं (जीन विनिमय) और यादृच्छिक रूप से बँटते हैं, इसलिए हर युग्मक अलग होता है। निषेचन से पूरी संख्या फिर बन जाती है।",
  "p.dip":"शरीर की कोशिका में गुणसूत्र (2n)","p.co":"जीन विनिमय",
  "ex.siblings":"👨‍👩‍👧‍👦 भाई-बहन अलग क्यों दिखते हैं","ex.pollen":"🌽 मक्का के नर पुष्पगुच्छ में परागकण","ex.frog":"🐸 तालाब में मेंढक के अंड और शुक्राणु","ex.onion":"🔬 सूक्ष्मदर्शी में प्याज़ की पुष्प कली",
  "siblings.org":"मनुष्य","pollen.org":"मक्का का पौधा","frog.org":"मेंढक","onion.org":"प्याज़ का पौधा",
  "v.org":"जीव","v.n":"हर युग्मक में गुणसूत्र","v.ia":"स्वतंत्र अपव्यूहन से प्रकार","v.kinds":"युग्मकों के प्रकार","v.zyg":"युग्मनज में संयोजन","v.dna":"प्रति कोशिका डीएनए",
  "st.0":"अंतरावस्था: डीएनए की प्रतिलिपि","st.1":"पूर्वावस्था I: जोड़े, जीन विनिमय","st.2":"मध्यावस्था I: जोड़े मध्य रेखा पर","st.3":"पश्चावस्था I: जोड़े अलग होते हैं","st.4":"अंत्यावस्था I: दो कोशिकाएँ","st.5":"अर्धसूत्री II: अर्धगुणसूत्र अलग","st.6":"चार अगुणित कोशिकाएँ (युग्मक)",
  "t1":"{org} की हर शरीर कोशिका में 2n = {d} गुणसूत्र होते हैं। अर्धसूत्री विभाजन इसे आधा करता है: हर युग्मक को n = {n} मिलते हैं, हर जोड़े से एक।",
  "t2.co":"{n} जोड़े स्वतंत्र रूप से पंक्ति में लगते हैं, जिससे {pw} = {g} प्रकार के युग्मक बनते हैं। जीन विनिमय समजातों के बीच टुकड़े बदलता है, इसलिए कम से कम {g2} प्रकार बनते हैं।",
  "t2.no":"जीन विनिमय के बिना भी, {n} जोड़ों के पंक्ति में लगने के ढंग से {pw} = {g} प्रकार के युग्मक बनते हैं। जीन विनिमय इससे कहीं अधिक प्रकार जोड़ देता।",
  "t3.siblings":"एक ही माता-पिता के बच्चों को उनके गुणसूत्रों का अलग-अलग मेल मिलता है, इसलिए भाई-बहन मिलते-जुलते हैं पर एक जैसे नहीं (केवल समरूप जुड़वाँ एक ही निषेचित अंड से बनते हैं)।",
  "t3.pollen":"मक्का के नर पुष्पगुच्छ के परागकोशों में हर पराग मातृ कोशिका अर्धसूत्री विभाजन से चार अगुणित कोशिकाओं का समूह (चतुष्क) बनाती है, जो परागकण बनती हैं।",
  "t3.frog":"मादा मेंढक पानी में अंडे देती है और नर उन पर शुक्राणु छोड़ता है। हर अंड और हर शुक्राणु अगुणित होता है; उनके मिलने पर युग्मनज में फिर से द्विगुणित संख्या होती है।",
  "t3.onion":"प्याज़ की जड़ के सिरे में समसूत्री विभाजन दिखता है, नई पुष्प कलियों में अर्धसूत्री विभाजन। सूक्ष्मदर्शी में गुणसूत्रों के जोड़े और चार-चार के समूह में कोशिकाएँ दिखती हैं।",
  "t4":"पूछिए: निषेचन में n + n = {n} + {n} = {d}। यदि युग्मक समसूत्री विभाजन से बनते, तो हर पीढ़ी में गुणसूत्रों की संख्या का क्या होता?",
  "c.set.siblings":"घर: एक परिवार","c.set.pollen":"खेत: मक्का का पुष्पगुच्छ","c.set.frog":"तालाब: मेंढक के अंडे","c.set.onion":"विद्यालय प्रयोगशाला: प्याज़ की कली",
  "c.two":"2 कोशिकाएँ, हर एक में n = {n}","c.four":"4 युग्मक, हर एक में n = {n}","c.kinds":"युग्मकों के प्रकार: {x}","c.mom":"माता से","c.dad":"पिता से","c.show":"{n} में से {k} जोड़े दिखाए",
  "q1":"बोर्ड पर: {org} की एक कोशिका, 2n = {d}। हर युग्मक में कितने गुणसूत्र होंगे, और केवल स्वतंत्र अपव्यूहन से कितने प्रकार के युग्मक बन सकते हैं?",
  "s1a":"n = 2n ÷ 2 = {d} ÷ 2 = {n}",
  "s1b":"प्रकार = 2ⁿ = {pw} = {g}",
  "a1":"{n} गुणसूत्र; {g} प्रकार के युग्मक",
  "q2":"एक परागकोश में {m} पराग मातृ कोशिकाएँ अर्धसूत्री विभाजन करती हैं। कितने परागकण बनेंगे?",
  "s2a":"हर अर्धसूत्री विभाजन से चार अगुणित कोशिकाएँ बनती हैं",
  "a2":"{x} परागकण",
  "q3":"एक जीव में 2n = {d} है। स्वतंत्र अपव्यूहन से वह कितने प्रकार के युग्मक बना सकता है, और ऐसे दो जनकों के युग्मनज में गुणसूत्रों के कितने संयोजन हो सकते हैं?",
  "s3a":"n = {n}, इसलिए प्रकार = {pw} = {g}",
  "s3b":"युग्मनज संयोजन = {g} × {g} = {z}",
  "a3":"{g} प्रकार के युग्मक; {z} संयोजन",
  "q4":"एक युग्मक के केंद्रक में {x} pg डीएनए (1C) है। पूर्वावस्था I में कोशिका में कितना डीएनए होगा, और अर्धसूत्री I के बाद हर कोशिका में कितना?",
  "s4a":"शरीर कोशिका = 2C = {a} pg; विभाजन से पहले डीएनए की प्रतिलिपि: 4C = {b} pg",
  "s4b":"अर्धसूत्री I के बाद: 2C = {a} pg; अर्धसूत्री II के बाद: 1C = {x} pg",
  "a4":"पूर्वावस्था I में {b} pg; अर्धसूत्री I के बाद {a} pg"
 },
 te:{
   "sw.ex_siblings":"అన్నదమ్ములు, అక్కచెల్లెళ్లకు ఒకే తల్లిదండ్రులు ఉంటారు, కానీ వారు సరిగ్గా ఒకేలా కనిపించరు.","sw.ex_pollen":"మొక్కజొన్న కంకి పుప్పొడిని తయారు చేస్తోంది.","sw.ex_frog":"కప్పలు చెరువులో గుడ్లు పెడతాయి.","sw.ex_onion":"విద్యార్థులు సూక్ష్మదర్శినిలో ఉల్లి లేత పూమొగ్గను చూస్తారు.","sw.ex_lily":"విద్యార్థులు సూక్ష్మదర్శినిలో లిల్లీ పరాగకోశాన్ని (పుప్పొడి తయారు చేసే భాగం) చూస్తారు.","sw.body":"{org} శరీర కణంలో 2n = {d} <b>క్రోమోజోములు</b> (DNA పొట్లాలు, జతలుగా) ఉంటాయి.","sw.idea":"<b>క్షయకరణ విభజన</b> లైంగిక కణాలను (<b>సంయోగబీజాలు</b>: అండం, శుక్రకణం లేదా పుప్పొడి) తయారు చేసే కణ విభజన. ఒక కణం రెండుసార్లు విభజించబడి 4 కణాలు అవుతుంది, ప్రతిదానిలో <b>సగం</b> క్రోమోజోములు.","sw.half":"{d} ÷ 2 = ప్రతి సంయోగబీజంలో <b>{n}</b> క్రోమోజోములు: ప్రతి జత నుంచి ఒకటి.","sw.mix1":"ఉన్న ఒక్క జత యాదృచ్ఛికంగా పంచబడుతుంది, కాబట్టి 2{sup} = <b>{G0}</b> రకాల సంయోగబీజాలు ఉంటాయి.","sw.mixN":"{n} జతల్లో ప్రతిదీ యాదృచ్ఛికంగా పంచబడుతుంది, కాబట్టి 2{sup} = <b>{G0}</b> రకాల సంయోగబీజాలు ఉంటాయి.","sw.coOn":"<b>వినిమయం</b> (జతలు ముక్కలను మార్చుకుంటాయి) కనీసం {G1} రకాలను చేస్తుంది.","sw.coOff":"వినిమయం (జతలు ముక్కలు మార్చుకోవడం) ఇక్కడ ఆపివేయబడింది; అది మరిన్ని రకాలను చేసేది.","sw.join":"రెండు సంయోగబీజాలు కలిసినప్పుడు, {n} + {n} = {d}: పూర్తి సంఖ్య తిరిగి వస్తుంది.","sw.j_siblings":"అందుకే ప్రతి బిడ్డకు వేరే మిశ్రమం వస్తుంది.","sw.j_pollen":"ప్రతి పుప్పొడి మాతృకణం 4 పుప్పొడి రేణువుల సమూహాన్ని ఇస్తుంది.","sw.j_frog":"కలిసిన కణం పెరిగి తోకకప్ప అవుతుంది.","sw.j_onion":"నాలుగు నాలుగుగా ఉన్న కణ సమూహాల కోసం చూడు.","sw.j_lily":"ఒకే స్లైడ్ ప్రతి దశనూ చూపుతుంది.","sw.tryStages":"ప్రయత్నించు: కింది చుక్కలు దశల గుండా కదలడం, పైన బంగారు పేరు మారడం చూడు.","sw.tryCo":"ప్రయత్నించు: \"వినిమయం\" ను ✗ కి మార్చి, సంయోగబీజ రకాల సంఖ్య తగ్గడం చూడు.",
  "p.mode":"దృశ్యం","ex.lily":"🌷 లిల్లీ పరాగకోశం: క్షయకరణ విభజన దశలు","lily.org":"లిల్లీ మొక్క","c.set.lily":"ప్రయోగశాల: లిల్లీ పరాగకోశం","t3.lily":"లిల్లీ పరాగకోశం క్షయకరణ విభజనకు సంప్రదాయ స్లైడ్: దాని పుప్పొడి మాతృకణాలు పెద్దవి, ఒకే స్లైడ్‌లో లెప్టోటీన్ దారాలు, పాకిటీన్ జతలు, డిప్లోటీన్‌లో కయాస్మేటా, నాలుగు కణాల చతుష్కాలు కనిపిస్తాయి.","t7":"ప్రథమ దశ I పొడవైనది, దానికి ఐదు ఉపదశలు: లెప్టోటీన్ (దారాలు సాంద్రమవుతాయి), జైగోటీన్ (సమజాతాలు జతకడతాయి: సూత్రయుగ్మనం, సినాప్టోనీమల్ సంక్లిష్టంతో), పాకిటీన్ (నాలుగు క్రొమాటిడ్‌ల ద్విసంయోజకం; పునఃసంయోజన గ్రంథుల వద్ద వినిమయం), డిప్లోటీన్ (సమజాతాలు విడిపోతాయి కానీ X ఆకార కయాస్మేటా వద్ద కలిసే ఉంటాయి), డయాకైనెసిస్ (కయాస్మేటా చివర్లకు జరుగుతాయి, కేంద్రక త్వచం విచ్ఛిన్నమవుతుంది).","t8":"క్షయకరణ విభజన I తగ్గింపు విభజన: చలన దశ I లో పూర్తి సమజాతాలు విడిపోతాయి, కాబట్టి 2n → n. క్షయకరణ విభజన II సమవిభజన లాంటిది: చలన దశ II లో సెంట్రోమియర్‌లు చీలి సోదర క్రొమాటిడ్‌లు విడిపోతాయి, నాలుగు ఏకస్థితిక కణాలు ఏర్పడతాయి.","ms.0":"ప్రథమ దశ I · లెప్టోటీన్","ms.1":"ప్రథమ దశ I · జైగోటీన్","ms.2":"ప్రథమ దశ I · పాకిటీన్","ms.3":"ప్రథమ దశ I · డిప్లోటీన్","ms.4":"ప్రథమ దశ I · డయాకైనెసిస్","ms.5":"మధ్యస్థ దశ I","ms.6":"చలన దశ I","ms.7":"అంత్య దశ I","ms.8":"ప్రథమ దశ II","ms.9":"మధ్యస్థ దశ II","ms.10":"చలన దశ II","ms.11":"అంత్య దశ II","md.0":"క్రోమోజోములు పొడవైన దారాలుగా","md.1":"సమజాతాలు జతకడతాయి: సూత్రయుగ్మనం","md.2":"పునఃసంయోజన గ్రంథుల వద్ద వినిమయం","md.2n":"ద్విసంయోజకాలు; ఇక్కడ వినిమయం లేదు","md.3":"సమజాతాలు విడిపోతాయి; కయాస్మేటా కలుపుతాయి","md.4":"కయాస్మేటా చివర్లకు; త్వచం విచ్ఛిన్నం","md.5":"ద్విసంయోజకాలు మధ్యరేఖపై","md.6":"సమజాతాలు వ్యతిరేక ధ్రువాలకు","md.7":"రెండు కణాలు (ద్వికం); చిన్న అంతర దశ","md.8":"క్రోమోజోములు మళ్లీ సాంద్రం; కొత్త కండెలు","md.9":"ప్రతి కణంలో క్రోమోజోములు మధ్యరేఖపై","md.10":"సెంట్రోమియర్‌లు చీలుతాయి; క్రొమాటిడ్‌లు విడిపోతాయి","md.11":"నాలుగు ఏకస్థితిక కణాలు (చతుష్కం)","c.sc":"సినాప్టోనీమల్ సంక్లిష్టం","c.nod":"పునఃసంయోజన గ్రంథి","c.chi":"కయాస్మా","q6":"క్షయకరణ విభజనలో ఏ దశలో {x}?","qx.0":"వినిమయం జరుగుతుంది","qx.1":"సూత్రయుగ్మనం (సమజాతాల జత కట్టడం) మొదలవుతుంది","qx.2":"కయాస్మేటా మొదటిసారి కనిపిస్తాయి","qx.3":"కయాస్మేటా చివర్లకు జరిగి కేంద్రక త్వచం విచ్ఛిన్నమవుతుంది","qx.4":"సోదర క్రొమాటిడ్‌లు విడిపోతాయి","qx.5":"సమజాత క్రోమోజోములు విడిపోతాయి","s6a":"క్రమం: లెప్టోటీన్ → జైగోటీన్ → పాకిటీన్ → డిప్లోటీన్ → డయాకైనెసిస్ (ప్రథమ దశ I) → మధ్యస్థ దశ I → చలన దశ I → అంత్య దశ I → ప్రథమ దశ II → మధ్యస్థ దశ II → చలన దశ II → అంత్య దశ II.","und.st":"దృశ్యం: క్షయకరణ విభజన I, II దశలు",
  "t5":"అనువంశికత క్రోమోజోమ్ సిద్ధాంతం (సట్టన్, బొవేరి, 1902): క్రోమోజోములు మెండెల్ కారకాల్లాగే ప్రవర్తిస్తాయి. అవి జంటలుగా ఉంటాయి; ఒక జంటలోని రెండూ చలనావస్థ I లో విడిపోతాయి (పృథక్కరణం); {n} జంటల్లో ప్రతిదీ మధ్యస్థావస్థ I లో మిగతావాటితో సంబంధం లేకుండా అమరుతుంది (స్వతంత్ర వ్యూహనం). కాబట్టి జన్యువులు క్రోమోజోముల పైనే ఉంటాయి.",
  "t6":"తర్వాత మోర్గాన్ పండు ఈగల సంకరణాలు చూపాయి: ఒకే క్రోమోజోమ్‌పై ఉన్న జన్యువులు కలిసే వెళ్తాయి (సహలగ్నత), పూర్వదశ I లో వినిమయం వాటిని మార్చితే తప్ప (పునఃసంయోజనం) — జన్యువులు నిజంగా క్రోమోజోములపై ఉన్నాయనడానికి ఇదే రుజువు.",
  "q5":"ఒక మొక్క {k} జన్యువులకు విషమయుగ్మజం, ఒక్కో జన్యువు వేరే క్రోమోజోమ్ జంటపై ఉంది. అనువంశికత క్రోమోజోమ్ సిద్ధాంతం ప్రకారం అది ఎన్ని రకాల సంయోగబీజాలను ఏర్పరుస్తుంది, ఒక్కో రకం సంయోగబీజాల్లో ఎంత భాగం?",
  "s5a":"ప్రతి క్రోమోజోమ్ జంట మధ్యస్థావస్థ I లో మిగతావాటితో సంబంధం లేకుండా అమరుతుంది, కాబట్టి ప్రతి జన్యు జంట స్వతంత్రంగా విడిపోతుంది.",
  "a5":"{g} రకాలు, ఒక్కోటి సంయోగబీజాల్లో 1/{g}",
  "name":"క్షయకరణ విభజన, సంయోగబీజాల ఏర్పాటు",
  "fsub":"క్షయకరణ విభజన క్రోమోజోముల సంఖ్యను సగం చేస్తుంది (2n → n); స్వతంత్ర వ్యూహనం వల్ల 2ⁿ రకాల సంయోగబీజాలు, వినిమయం వల్ల ఇంకా ఎన్నో",
  "idea":"సంయోగబీజాలను (జంతువుల్లో అండం, శుక్రకణం; మొక్కల్లో పుప్పొడి, అండకణం) తయారుచేసే కణ విభజనే క్షయకరణ విభజన. ఒక ద్వయస్థితిక కణం రెండుసార్లు విభజన చెంది నాలుగు ఏకస్థితిక కణాలను ఇస్తుంది. సమజాత క్రోమోజోములు జతకట్టి, ముక్కలను మార్చుకుని (వినిమయం), యాదృచ్ఛికంగా పంచబడతాయి; అందుకే ప్రతి సంయోగబీజం వేరు. ఫలదీకరణంతో పూర్తి సంఖ్య మళ్ళీ వస్తుంది.",
  "p.dip":"దేహకణంలో క్రోమోజోములు (2n)","p.co":"వినిమయం",
  "ex.siblings":"👨‍👩‍👧‍👦 అన్నదమ్ములు, అక్కచెల్లెళ్లు ఎందుకు వేరుగా ఉంటారు","ex.pollen":"🌽 మొక్కజొన్న పుష్పగుచ్ఛంలో పుప్పొడి","ex.frog":"🐸 చెరువులో కప్ప అండాలు, శుక్రకణాలు","ex.onion":"🔬 సూక్ష్మదర్శినిలో ఉల్లి పూమొగ్గ",
  "siblings.org":"మనిషి","pollen.org":"మొక్కజొన్న మొక్క","frog.org":"కప్ప","onion.org":"ఉల్లి మొక్క",
  "v.org":"జీవి","v.n":"ప్రతి సంయోగబీజంలో క్రోమోజోములు","v.ia":"స్వతంత్ర వ్యూహనంతో రకాలు","v.kinds":"సంయోగబీజ రకాలు","v.zyg":"సంయుక్త బీజంలో కలయికలు","v.dna":"ప్రతి కణంలో డీఎన్ఏ",
  "st.0":"అంతర్దశ: డీఎన్ఏ ప్రతికృతి","st.1":"ప్రథమ దశ I: జతలు, వినిమయం","st.2":"మధ్యస్థ దశ I: జతలు మధ్యరేఖపై","st.3":"చలన దశ I: జతలు విడిపోతాయి","st.4":"అంత్య దశ I: రెండు కణాలు","st.5":"క్షయకరణ II: క్రొమాటిడ్‌లు విడిపోతాయి","st.6":"నాలుగు ఏకస్థితిక కణాలు (సంయోగబీజాలు)",
  "t1":"{org} ప్రతి దేహకణంలో 2n = {d} క్రోమోజోములు ఉంటాయి. క్షయకరణ విభజన దీన్ని సగం చేస్తుంది: ప్రతి సంయోగబీజానికి n = {n}, ప్రతి జత నుండి ఒకటి.",
  "t2.co":"{n} జతలు స్వతంత్రంగా వరుసలో నిలుస్తాయి, కాబట్టి {pw} = {g} రకాల సంయోగబీజాలు. వినిమయం సమజాతాల మధ్య ముక్కలను మారుస్తుంది, కనుక కనీసం {g2} రకాలు.",
  "t2.no":"వినిమయం లేకపోయినా, {n} జతలు వరుసలో నిలిచే విధానం వల్లే {pw} = {g} రకాల సంయోగబీజాలు వస్తాయి. వినిమయం ఇంకా ఎన్నో రకాలను చేర్చేది.",
  "t3.siblings":"ఒకే తల్లిదండ్రుల పిల్లలకు వారి క్రోమోజోముల వేర్వేరు కలయిక వస్తుంది; అందుకే తోబుట్టువులు ఒకేలా కనిపించినా ఒకటి కారు (సమరూప కవలలు మాత్రమే ఒకే ఫలదీకరణ అండం నుండి వస్తారు).",
  "t3.pollen":"మొక్కజొన్న పురుష పుష్పగుచ్ఛంలోని పరాగకోశాలలో ప్రతి పుప్పొడి మాతృకణం క్షయకరణ విభజనతో నాలుగు ఏకస్థితిక కణాల సమూహాన్ని (చతుష్కం) ఇస్తుంది; అవే పుప్పొడి రేణువులు.",
  "t3.frog":"ఆడ కప్ప నీటిలో గుడ్లు పెడుతుంది, మగ కప్ప వాటిపై శుక్రకణాలను విడుదల చేస్తుంది. ప్రతి అండం, శుక్రకణం ఏకస్థితికం; అవి కలిసినప్పుడు సంయుక్త బీజంలో మళ్ళీ ద్వయస్థితిక సంఖ్య ఉంటుంది.",
  "t3.onion":"ఉల్లి వేరు కొనలో సమవిభజన, లేత పూమొగ్గల్లో క్షయకరణ విభజన కనిపిస్తాయి. సూక్ష్మదర్శినిలో క్రోమోజోముల జతలు, నాలుగేసి కణాల సమూహాలు కనిపిస్తాయి.",
  "t4":"అడగండి: ఫలదీకరణంలో n + n = {n} + {n} = {d}. సంయోగబీజాలు సమవిభజనతో ఏర్పడితే ప్రతి తరంలో క్రోమోజోముల సంఖ్య ఏమవుతుంది?",
  "c.set.siblings":"ఇల్లు: ఒక కుటుంబం","c.set.pollen":"పొలం: మొక్కజొన్న కంకి పూత","c.set.frog":"చెరువు: కప్ప గుడ్లు","c.set.onion":"పాఠశాల ప్రయోగశాల: ఉల్లి మొగ్గ",
  "c.two":"2 కణాలు, ఒక్కోదానిలో n = {n}","c.four":"4 సంయోగబీజాలు, ఒక్కోదానిలో n = {n}","c.kinds":"సంయోగబీజ రకాలు: {x}","c.mom":"తల్లి నుండి","c.dad":"తండ్రి నుండి","c.show":"{n} జతల్లో {k} చూపబడ్డాయి",
  "q1":"బోర్డుపై: {org} కణం, 2n = {d}. ప్రతి సంయోగబీజంలో ఎన్ని క్రోమోజోములు ఉంటాయి, స్వతంత్ర వ్యూహనం ఒక్కటే ఎన్ని రకాల సంయోగబీజాలను ఇవ్వగలదు?",
  "s1a":"n = 2n ÷ 2 = {d} ÷ 2 = {n}",
  "s1b":"రకాలు = 2ⁿ = {pw} = {g}",
  "a1":"{n} క్రోమోజోములు; {g} రకాల సంయోగబీజాలు",
  "q2":"ఒక పరాగకోశంలో {m} పుప్పొడి మాతృకణాలు క్షయకరణ విభజన చెందుతాయి. ఎన్ని పుప్పొడి రేణువులు ఏర్పడతాయి?",
  "s2a":"ప్రతి క్షయకరణ విభజన నాలుగు ఏకస్థితిక కణాలను ఇస్తుంది",
  "a2":"{x} పుప్పొడి రేణువులు",
  "q3":"ఒక జీవిలో 2n = {d}. స్వతంత్ర వ్యూహనంతో అది ఎన్ని రకాల సంయోగబీజాలను ఇవ్వగలదు, అలాంటి ఇద్దరు తల్లిదండ్రుల సంయుక్త బీజంలో ఎన్ని క్రోమోజోము కలయికలు ఉండవచ్చు?",
  "s3a":"n = {n}, కాబట్టి రకాలు = {pw} = {g}",
  "s3b":"సంయుక్త బీజ కలయికలు = {g} × {g} = {z}",
  "a3":"{g} రకాల సంయోగబీజాలు; {z} కలయికలు",
  "q4":"ఒక సంయోగబీజ కేంద్రకంలో {x} pg డీఎన్ఏ (1C) ఉంది. ప్రథమ దశ I లో కణంలో ఎంత డీఎన్ఏ ఉంటుంది, క్షయకరణ I తర్వాత ప్రతి కణంలో ఎంత?",
  "s4a":"దేహకణం = 2C = {a} pg; విభజనకు ముందు డీఎన్ఏ ప్రతికృతి: 4C = {b} pg",
  "s4b":"క్షయకరణ I తర్వాత: 2C = {a} pg; క్షయకరణ II తర్వాత: 1C = {x} pg",
  "a4":"ప్రథమ దశ I లో {b} pg; క్షయకరణ I తర్వాత {a} pg"
 },
 ta:{
   "sw.ex_siblings":"உடன்பிறந்தவர்களுக்கு ஒரே பெற்றோர், ஆனால் அவர்கள் சரியாக ஒரே மாதிரி இருப்பதில்லை.","sw.ex_pollen":"மக்காச்சோளக் குஞ்சம் மகரந்தத்தை உருவாக்குகிறது.","sw.ex_frog":"தவளைகள் குளத்தில் முட்டையிடுகின்றன.","sw.ex_onion":"மாணவர்கள் நுண்ணோக்கியில் இளம் வெங்காயப் பூ மொட்டைப் பார்க்கிறார்கள்.","sw.ex_lily":"மாணவர்கள் நுண்ணோக்கியில் லில்லி மகரந்தப் பையை (மகரந்தம் உருவாக்கும் பகுதி) பார்க்கிறார்கள்.","sw.body":"{org} உடல் செல்லில் 2n = {d} <b>குரோமோசோம்கள்</b> (DNA பொதிகள், இணைகளாக) உள்ளன.","sw.idea":"<b>குன்றல் பகுப்பு</b> என்பது இனச் செல்களை (<b>இனச்செல்கள்</b>: முட்டை, விந்து அல்லது மகரந்தம்) உருவாக்கும் செல் பகுப்பு. ஒரு செல் இருமுறை பிரிந்து 4 செல்களாகிறது, ஒவ்வொன்றிலும் <b>பாதி</b> குரோமோசோம்கள்.","sw.half":"{d} ÷ 2 = ஒவ்வொரு இனச்செல்லிலும் <b>{n}</b> குரோமோசோம்கள்: ஒவ்வொரு இணையிலிருந்தும் ஒன்று.","sw.mix1":"அந்த ஒரே இணை சீரற்ற முறையில் பகிரப்படுகிறது, எனவே 2{sup} = <b>{G0}</b> வகை இனச்செல்கள் உள்ளன.","sw.mixN":"{n} இணைகளில் ஒவ்வொன்றும் சீரற்ற முறையில் பகிரப்படுகிறது, எனவே 2{sup} = <b>{G0}</b> வகை இனச்செல்கள் உள்ளன.","sw.coOn":"<b>குறுக்கே கலத்தல்</b> (இணைகள் துண்டுகளை மாற்றிக்கொள்கின்றன) குறைந்தது {G1} வகைகளை உருவாக்குகிறது.","sw.coOff":"குறுக்கே கலத்தல் (இணைகள் துண்டுகளை மாற்றுவது) இங்கே அணைக்கப்பட்டுள்ளது; அது மேலும் வகைகளை உருவாக்கும்.","sw.join":"இரண்டு இனச்செல்கள் இணையும்போது, {n} + {n} = {d}: முழு எண்ணிக்கை திரும்ப வருகிறது.","sw.j_siblings":"அதனால்தான் ஒவ்வொரு குழந்தைக்கும் வேறு கலவை கிடைக்கிறது.","sw.j_pollen":"ஒவ்வொரு மகரந்தத் தாய்ச் செல்லும் 4 மகரந்தத் துகள்களின் தொகுப்பைத் தருகிறது.","sw.j_frog":"இணைந்த செல் வளர்ந்து தலைப்பிரட்டை ஆகிறது.","sw.j_onion":"நான்கு நான்காக உள்ள செல் தொகுப்புகளைத் தேடு.","sw.j_lily":"ஒரே வில்லை ஒவ்வொரு நிலையையும் காட்டுகிறது.","sw.tryStages":"செய்து பார்: கீழே உள்ள புள்ளிகள் நிலைகளைக் கடப்பதையும் மேலே உள்ள தங்கப் பெயர் மாறுவதையும் பார்.","sw.tryCo":"செய்து பார்: \"குறுக்கே கலத்தல்\" ஐ ✗ ஆக மாற்றி, இனச்செல் வகைகளின் எண்ணிக்கை குறைவதைப் பார்.",
  "p.mode":"காட்சி","ex.lily":"🌷 லில்லி மகரந்தப்பை: குன்றல் பகுப்பு நிலைகள்","lily.org":"லில்லிச் செடி","c.set.lily":"ஆய்வகம்: லில்லி மகரந்தப்பை","t3.lily":"லில்லி மகரந்தப்பை குன்றல் பகுப்புக்கான பாரம்பரிய நழுவம்: அதன் மகரந்தத் தாய் செல்கள் பெரியவை; ஒரே நழுவத்தில் லெப்டோடீன் இழைகள், பாக்கிடீன் இணைகள், டிப்ளோடீனில் கயாஸ்மாக்கள், நான்கு செல் நான்மங்கள் தெரியும்.","t7":"முன்நிலை I நீண்டது; அதற்கு ஐந்து உட்பிரிவுகள்: லெப்டோடீன் (இழைகள் சுருங்குகின்றன), சைகோடீன் (ஒத்த குரோமோசோம்கள் இணைகின்றன: சினாப்சிஸ், சினாப்டோனிமல் கூட்டமைப்புடன்), பாக்கிடீன் (நான்கு குரோமாட்டிடுகளின் இருவலம்; மறுசேர்க்கை முடிச்சுகளில் குறுக்கே கலத்தல்), டிப்ளோடீன் (ஒத்தவை பிரிகின்றன, ஆனால் X வடிவ கயாஸ்மாக்களில் இணைந்திருக்கின்றன), டயாகைனசிஸ் (கயாஸ்மாக்கள் முனைகளுக்கு நகர்கின்றன, உட்கரு உறை சிதைகிறது).","t8":"குன்றல் பகுப்பு I குறைப்புப் பகுப்பு: பின்நிலை I இல் முழு ஒத்த குரோமோசோம்கள் பிரிகின்றன, எனவே 2n → n. குன்றல் பகுப்பு II சமப்பகுப்பைப் போன்றது: பின்நிலை II இல் சென்ட்ரோமியர்கள் பிளந்து சகோதரக் குரோமாட்டிடுகள் பிரிகின்றன; நான்கு ஒருமடிய செல்கள் உருவாகின்றன.","ms.0":"முன்நிலை I · லெப்டோடீன்","ms.1":"முன்நிலை I · சைகோடீன்","ms.2":"முன்நிலை I · பாக்கிடீன்","ms.3":"முன்நிலை I · டிப்ளோடீன்","ms.4":"முன்நிலை I · டயாகைனசிஸ்","ms.5":"மையநிலை I","ms.6":"பின்நிலை I","ms.7":"இறுதிநிலை I","ms.8":"முன்நிலை II","ms.9":"மையநிலை II","ms.10":"பின்நிலை II","ms.11":"இறுதிநிலை II","md.0":"குரோமோசோம்கள் நீண்ட இழைகளாக","md.1":"ஒத்தவை இணைகின்றன: சினாப்சிஸ்","md.2":"மறுசேர்க்கை முடிச்சுகளில் குறுக்கே கலத்தல்","md.2n":"இருவலங்கள்; இங்கு கலத்தல் இல்லை","md.3":"ஒத்தவை பிரிகின்றன; கயாஸ்மாக்கள் பிடிக்கின்றன","md.4":"கயாஸ்மாக்கள் முனைகளுக்கு; உறை சிதைகிறது","md.5":"இருவலங்கள் நடுக்கோட்டில்","md.6":"ஒத்தவை எதிர் துருவங்களுக்கு","md.7":"இரண்டு செல்கள்; குறுகிய இடைநிலை","md.8":"மீண்டும் சுருங்குதல்; புதிய கதிர்கள்","md.9":"ஒவ்வொரு செல்லிலும் நடுக்கோட்டில்","md.10":"சென்ட்ரோமியர் பிளவு; குரோமாட்டிடுகள் பிரிவு","md.11":"நான்கு ஒருமடிய செல்கள் (நான்மம்)","c.sc":"சினாப்டோனிமல் கூட்டமைப்பு","c.nod":"மறுசேர்க்கை முடிச்சு","c.chi":"கயாஸ்மா","q6":"குன்றல் பகுப்பின் எந்த நிலையில் {x}?","qx.0":"குறுக்கே கலத்தல் நடக்கிறது","qx.1":"சினாப்சிஸ் (ஒத்தவை இணைதல்) தொடங்குகிறது","qx.2":"கயாஸ்மாக்கள் முதன்முதலில் தெரிகின்றன","qx.3":"கயாஸ்மாக்கள் முனைகளுக்கு நகர்ந்து உட்கரு உறை சிதைகிறது","qx.4":"சகோதரக் குரோமாட்டிடுகள் பிரிகின்றன","qx.5":"ஒத்த குரோமோசோம்கள் பிரிகின்றன","s6a":"வரிசை: லெப்டோடீன் → சைகோடீன் → பாக்கிடீன் → டிப்ளோடீன் → டயாகைனசிஸ் (முன்நிலை I) → மையநிலை I → பின்நிலை I → இறுதிநிலை I → முன்நிலை II → மையநிலை II → பின்நிலை II → இறுதிநிலை II.","und.st":"காட்சி: குன்றல் பகுப்பு I, II நிலைகள்",
  "t5":"பாரம்பரியத்தின் குரோமோசோம் கொள்கை (சட்டன், போவேரி, 1902): குரோமோசோம்கள் மெண்டலின் காரணிகளைப் போலவே நடந்துகொள்கின்றன. அவை இணைகளாக உள்ளன; ஒரு இணையின் இரண்டும் அனாஃபேஸ் I இல் பிரிகின்றன (தனித்துப் பிரிதல்); {n} இணைகளில் ஒவ்வொன்றும் மெட்டாஃபேஸ் I இல் மற்றவற்றைச் சாராமல் வரிசையாகிறது (சார்பின்றி ஒதுங்குதல்). எனவே மரபணுக்கள் குரோமோசோம்களில் உள்ளன.",
  "t6":"பின்னர் மார்கனின் பழ ஈ கலப்புகள் காட்டின: ஒரே குரோமோசோமில் உள்ள மரபணுக்கள் சேர்ந்தே செல்கின்றன (பிணைப்பு), புரோஃபேஸ் I இல் குறுக்கேற்றம் அவற்றை மாற்றினால் தவிர (மறுசேர்க்கை) — மரபணுக்கள் உண்மையில் குரோமோசோம்களில் உள்ளன என்பதற்கான சான்று.",
  "q5":"ஒரு தாவரம் {k} மரபணுக்களுக்கு மாறுபட்ட இணைகளைக் கொண்டது, ஒவ்வொரு மரபணுவும் வேறு குரோமோசோம் இணையில். குரோமோசோம் கொள்கைப்படி அது எத்தனை வகை கேமீட்டுகளை உருவாக்கும், ஒவ்வொரு வகையும் கேமீட்டுகளில் எவ்வளவு பங்கு?",
  "s5a":"ஒவ்வொரு குரோமோசோம் இணையும் மெட்டாஃபேஸ் I இல் மற்றவற்றைச் சாராமல் வரிசையாகிறது, எனவே ஒவ்வொரு மரபணு இணையும் தனித்தே பிரிகிறது.",
  "a5":"{g} வகைகள், ஒவ்வொன்றும் கேமீட்டுகளில் 1/{g}",
  "name":"குன்றல் பகுப்பு மற்றும் இனச்செல் உருவாக்கம்",
  "fsub":"குன்றல் பகுப்பு குரோமோசோம் எண்ணிக்கையைப் பாதியாக்குகிறது (2n → n); தனித்துப் பிரிதலால் 2ⁿ வகை இனச்செல்கள், குறுக்கே கலத்தலால் இன்னும் பல",
  "idea":"இனச்செல்களை (விலங்குகளில் அண்டம், விந்து செல்; தாவரங்களில் மகரந்தம், அண்ட செல்) உருவாக்கும் செல் பகுப்பே குன்றல் பகுப்பு. ஓர் இருமடிய செல் இருமுறை பகுந்து நான்கு ஒருமடிய செல்களைத் தருகிறது. ஒத்த குரோமோசோம்கள் இணைந்து, துண்டுகளைப் பரிமாறி (குறுக்கே கலத்தல்), தற்செயலாகப் பகிரப்படுகின்றன; எனவே ஒவ்வொரு இனச்செல்லும் வேறுபட்டது. கருவுறுதல் முழு எண்ணிக்கையை மீட்டுத் தருகிறது.",
  "p.dip":"உடல் செல்லில் குரோமோசோம்கள் (2n)","p.co":"குறுக்கே கலத்தல்",
  "ex.siblings":"👨‍👩‍👧‍👦 உடன்பிறந்தவர்கள் ஏன் வேறுபடுகிறார்கள்","ex.pollen":"🌽 மக்காச்சோள ஆண் மஞ்சரியில் மகரந்தம்","ex.frog":"🐸 குளத்தில் தவளையின் அண்டமும் விந்து செல்லும்","ex.onion":"🔬 நுண்ணோக்கியில் வெங்காய மலர் மொட்டு",
  "siblings.org":"மனிதர்","pollen.org":"மக்காச்சோளச் செடி","frog.org":"தவளை","onion.org":"வெங்காயச் செடி",
  "v.org":"உயிரினம்","v.n":"ஒவ்வொரு இனச்செல்லிலும் குரோமோசோம்கள்","v.ia":"தனித்துப் பிரிதலால் வகைகள்","v.kinds":"இனச்செல் வகைகள்","v.zyg":"கருமுட்டையில் சேர்க்கைகள்","v.dna":"ஒரு செல்லில் டிஎன்ஏ",
  "st.0":"இடைநிலை: டிஎன்ஏ இரட்டிப்பு","st.1":"முன்நிலை I: இணைகள், குறுக்கே கலத்தல்","st.2":"மையநிலை I: இணைகள் நடுக்கோட்டில்","st.3":"பின்நிலை I: இணைகள் பிரிகின்றன","st.4":"இறுதிநிலை I: இரண்டு செல்கள்","st.5":"குன்றல் பகுப்பு II: குரோமாட்டிடுகள் பிரிகின்றன","st.6":"நான்கு ஒருமடிய செல்கள் (இனச்செல்கள்)",
  "t1":"{org} ஒவ்வொரு உடல் செல்லிலும் 2n = {d} குரோமோசோம்கள் உள்ளன. குன்றல் பகுப்பு இதைப் பாதியாக்குகிறது: ஒவ்வொரு இனச்செல்லுக்கும் n = {n}, ஒவ்வொரு இணையிலிருந்தும் ஒன்று.",
  "t2.co":"{n} இணைகள் தனித்தனியே வரிசையில் நிற்பதால் {pw} = {g} வகை இனச்செல்கள். குறுக்கே கலத்தல் ஒத்த குரோமோசோம்களிடையே துண்டுகளை மாற்றுவதால் குறைந்தது {g2} வகைகள்.",
  "t2.no":"குறுக்கே கலத்தல் இல்லாவிட்டாலும், {n} இணைகள் வரிசையில் நிற்கும் விதத்தாலேயே {pw} = {g} வகை இனச்செல்கள் உருவாகின்றன. குறுக்கே கலத்தல் இன்னும் பல வகைகளைச் சேர்க்கும்.",
  "t3.siblings":"ஒரே பெற்றோரின் குழந்தைகளுக்குப் பெற்றோரின் குரோமோசோம்களின் வேறுபட்ட கலவை கிடைக்கிறது; எனவே உடன்பிறந்தவர்கள் ஒத்திருந்தாலும் ஒன்றாக இருப்பதில்லை (ஒத்த இரட்டையர் மட்டுமே ஒரே கருவுற்ற அண்டத்திலிருந்து வருகின்றனர்).",
  "t3.pollen":"மக்காச்சோள ஆண் மஞ்சரியின் மகரந்தப் பைகளில் ஒவ்வொரு மகரந்தத் தாய் செல்லும் குன்றல் பகுப்பால் நான்கு ஒருமடிய செல்களின் தொகுப்பைத் (நான்மம்) தருகிறது; அவை மகரந்தத் துகள்களாகின்றன.",
  "t3.frog":"பெண் தவளை நீரில் முட்டையிடுகிறது; ஆண் தவளை அவற்றின் மீது விந்து செல்களை வெளியிடுகிறது. ஒவ்வொரு அண்டமும் விந்து செல்லும் ஒருமடியம்; அவை இணையும்போது கருமுட்டையில் மீண்டும் இருமடிய எண்ணிக்கை வருகிறது.",
  "t3.onion":"வெங்காய வேர் நுனியில் சமபகுப்பும், இளம் மலர் மொட்டுகளில் குன்றல் பகுப்பும் தெரியும். நுண்ணோக்கியில் குரோமோசோம் இணைகளையும் நான்கு நான்காக உள்ள செல்களையும் காணலாம்.",
  "t4":"கேளுங்கள்: கருவுறுதலில் n + n = {n} + {n} = {d}. இனச்செல்கள் சமபகுப்பால் உருவானால் ஒவ்வொரு தலைமுறையிலும் குரோமோசோம் எண்ணிக்கை என்னவாகும்?",
  "c.set.siblings":"வீடு: ஒரு குடும்பம்","c.set.pollen":"வயல்: மக்காச்சோள மஞ்சரி","c.set.frog":"குளம்: தவளை முட்டைகள்","c.set.onion":"பள்ளி ஆய்வகம்: வெங்காய மொட்டு",
  "c.two":"2 செல்கள், ஒவ்வொன்றிலும் n = {n}","c.four":"4 இனச்செல்கள், ஒவ்வொன்றிலும் n = {n}","c.kinds":"இனச்செல் வகைகள்: {x}","c.mom":"தாயிடமிருந்து","c.dad":"தந்தையிடமிருந்து","c.show":"{n} இணைகளில் {k} காட்டப்பட்டுள்ளன",
  "q1":"பலகையில்: {org} செல், 2n = {d}. ஒவ்வொரு இனச்செல்லிலும் எத்தனை குரோமோசோம்கள், தனித்துப் பிரிதல் மட்டுமே எத்தனை வகை இனச்செல்களைத் தரும்?",
  "s1a":"n = 2n ÷ 2 = {d} ÷ 2 = {n}",
  "s1b":"வகைகள் = 2ⁿ = {pw} = {g}",
  "a1":"{n} குரோமோசோம்கள்; {g} வகை இனச்செல்கள்",
  "q2":"ஒரு மகரந்தப் பையில் {m} மகரந்தத் தாய் செல்கள் குன்றல் பகுப்பு அடைகின்றன. எத்தனை மகரந்தத் துகள்கள் உருவாகும்?",
  "s2a":"ஒவ்வொரு குன்றல் பகுப்பும் நான்கு ஒருமடிய செல்களைத் தரும்",
  "a2":"{x} மகரந்தத் துகள்கள்",
  "q3":"ஓர் உயிரினத்தில் 2n = {d}. தனித்துப் பிரிதலால் அது எத்தனை வகை இனச்செல்களைத் தரும், அத்தகைய இரு பெற்றோரின் கருமுட்டையில் எத்தனை குரோமோசோம் சேர்க்கைகள் இருக்கலாம்?",
  "s3a":"n = {n}, எனவே வகைகள் = {pw} = {g}",
  "s3b":"கருமுட்டைச் சேர்க்கைகள் = {g} × {g} = {z}",
  "a3":"{g} வகை இனச்செல்கள்; {z} சேர்க்கைகள்",
  "q4":"ஓர் இனச்செல் உட்கருவில் {x} pg டிஎன்ஏ (1C) உள்ளது. முன்நிலை I இல் செல்லில் எவ்வளவு டிஎன்ஏ, குன்றல் பகுப்பு I க்குப் பின் ஒவ்வொரு செல்லிலும் எவ்வளவு?",
  "s4a":"உடல் செல் = 2C = {a} pg; பகுப்புக்கு முன் டிஎன்ஏ இரட்டிப்பு: 4C = {b} pg",
  "s4b":"பகுப்பு I க்குப் பின்: 2C = {a} pg; பகுப்பு II க்குப் பின்: 1C = {x} pg",
  "a4":"முன்நிலை I இல் {b} pg; பகுப்பு I க்குப் பின் {a} pg"
 },
 kn:{
   "sw.ex_siblings":"ಸಹೋದರ ಸಹೋದರಿಯರಿಗೆ ಒಂದೇ ಪೋಷಕರು, ಆದರೆ ಅವರು ನಿಖರವಾಗಿ ಒಂದೇ ರೀತಿ ಕಾಣುವುದಿಲ್ಲ.","sw.ex_pollen":"ಮೆಕ್ಕೆಜೋಳದ ತೆನೆಗೊಂಚಲು ಪರಾಗ ತಯಾರಿಸುತ್ತಿದೆ.","sw.ex_frog":"ಕಪ್ಪೆಗಳು ಕೊಳದಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತವೆ.","sw.ex_onion":"ವಿದ್ಯಾರ್ಥಿಗಳು ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಈರುಳ್ಳಿಯ ಎಳೆಯ ಹೂಮೊಗ್ಗನ್ನು ನೋಡುತ್ತಾರೆ.","sw.ex_lily":"ವಿದ್ಯಾರ್ಥಿಗಳು ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಲಿಲ್ಲಿಯ ಪರಾಗಕೋಶವನ್ನು (ಪರಾಗ ತಯಾರಿಸುವ ಭಾಗ) ನೋಡುತ್ತಾರೆ.","sw.body":"{org} ದೇಹದ ಕೋಶದಲ್ಲಿ 2n = {d} <b>ವರ್ಣತಂತುಗಳು</b> (DNA ಪೊಟ್ಟಣಗಳು, ಜೋಡಿಗಳಾಗಿ) ಇವೆ.","sw.idea":"<b>ಅರ್ಧಸೂತ್ರ ವಿಭಜನೆ</b> ಲಿಂಗ ಕೋಶಗಳನ್ನು (<b>ಲಿಂಗಾಣುಗಳು</b>: ಅಂಡ, ವೀರ್ಯಾಣು ಅಥವಾ ಪರಾಗ) ತಯಾರಿಸುವ ಕೋಶ ವಿಭಜನೆ. ಒಂದು ಕೋಶ ಎರಡು ಬಾರಿ ವಿಭಜಿಸಿ 4 ಕೋಶಗಳಾಗುತ್ತದೆ, ಪ್ರತಿಯೊಂದರಲ್ಲೂ <b>ಅರ್ಧ</b> ವರ್ಣತಂತುಗಳು.","sw.half":"{d} ÷ 2 = ಪ್ರತಿ ಲಿಂಗಾಣುವಿನಲ್ಲಿ <b>{n}</b> ವರ್ಣತಂತುಗಳು: ಪ್ರತಿ ಜೋಡಿಯಿಂದ ಒಂದು.","sw.mix1":"ಇರುವ ಒಂದೇ ಜೋಡಿ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಹಂಚಲ್ಪಡುತ್ತದೆ, ಆದ್ದರಿಂದ 2{sup} = <b>{G0}</b> ಬಗೆಯ ಲಿಂಗಾಣುಗಳಿವೆ.","sw.mixN":"{n} ಜೋಡಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಯಾದೃಚ್ಛಿಕವಾಗಿ ಹಂಚಲ್ಪಡುತ್ತದೆ, ಆದ್ದರಿಂದ 2{sup} = <b>{G0}</b> ಬಗೆಯ ಲಿಂಗಾಣುಗಳಿವೆ.","sw.coOn":"<b>ಅಡ್ಡ ಹಾಯುವಿಕೆ</b> (ಜೋಡಿಗಳು ತುಂಡುಗಳನ್ನು ಬದಲಿಸಿಕೊಳ್ಳುತ್ತವೆ) ಕನಿಷ್ಠ {G1} ಬಗೆಗಳನ್ನು ಮಾಡುತ್ತದೆ.","sw.coOff":"ಅಡ್ಡ ಹಾಯುವಿಕೆ (ಜೋಡಿಗಳು ತುಂಡು ಬದಲಿಸುವುದು) ಇಲ್ಲಿ ಆರಿಸಲಾಗಿದೆ; ಅದು ಇನ್ನಷ್ಟು ಬಗೆಗಳನ್ನು ಮಾಡುತ್ತಿತ್ತು.","sw.join":"ಎರಡು ಲಿಂಗಾಣುಗಳು ಸೇರಿದಾಗ, {n} + {n} = {d}: ಪೂರ್ಣ ಸಂಖ್ಯೆ ಮರಳಿ ಬರುತ್ತದೆ.","sw.j_siblings":"ಅದಕ್ಕೇ ಪ್ರತಿ ಮಗುವಿಗೆ ಬೇರೆ ಮಿಶ್ರಣ ಸಿಗುತ್ತದೆ.","sw.j_pollen":"ಪ್ರತಿ ಪರಾಗ ಮಾತೃಕೋಶ 4 ಪರಾಗ ಕಣಗಳ ಗುಂಪನ್ನು ಕೊಡುತ್ತದೆ.","sw.j_frog":"ಸೇರಿದ ಕೋಶ ಬೆಳೆದು ಗೊದಮೊಟ್ಟೆಯಾಗುತ್ತದೆ.","sw.j_onion":"ನಾಲ್ಕರ ಗುಂಪುಗಳಲ್ಲಿರುವ ಕೋಶಗಳನ್ನು ಹುಡುಕು.","sw.j_lily":"ಒಂದೇ ಸ್ಲೈಡ್ ಪ್ರತಿ ಹಂತವನ್ನೂ ತೋರಿಸುತ್ತದೆ.","sw.tryStages":"ಮಾಡಿ ನೋಡು: ಕೆಳಗಿನ ಚುಕ್ಕೆಗಳು ಹಂತಗಳ ಮೂಲಕ ಸಾಗುವುದನ್ನು ಮತ್ತು ಮೇಲಿನ ಚಿನ್ನದ ಹೆಸರು ಬದಲಾಗುವುದನ್ನು ನೋಡು.","sw.tryCo":"ಮಾಡಿ ನೋಡು: \"ಅಡ್ಡ ಹಾಯುವಿಕೆ\" ಯನ್ನು ✗ ಗೆ ಬದಲಿಸಿ, ಲಿಂಗಾಣು ಬಗೆಗಳ ಸಂಖ್ಯೆ ಇಳಿಯುವುದನ್ನು ನೋಡು.",
  "p.mode":"ನೋಟ","ex.lily":"🌷 ಲಿಲ್ಲಿ ಪರಾಗಕೋಶ: ಊನ ವಿಭಜನೆಯ ಹಂತಗಳು","lily.org":"ಲಿಲ್ಲಿ ಸಸ್ಯ","c.set.lily":"ಪ್ರಯೋಗಾಲಯ: ಲಿಲ್ಲಿ ಪರಾಗಕೋಶ","t3.lily":"ಲಿಲ್ಲಿ ಪರಾಗಕೋಶ ಊನ ವಿಭಜನೆಯ ಸಾಂಪ್ರದಾಯಿಕ ಸ್ಲೈಡ್: ಅದರ ಪರಾಗ ಮಾತೃಕೋಶಗಳು ದೊಡ್ಡವು; ಒಂದೇ ಸ್ಲೈಡ್‌ನಲ್ಲಿ ಲೆಪ್ಟೋಟೀನ್ ಎಳೆಗಳು, ಪ್ಯಾಕಿಟೀನ್ ಜೋಡಿಗಳು, ಡಿಪ್ಲೋಟೀನ್‌ನಲ್ಲಿ ಕಯಾಸ್ಮಾಗಳು ಮತ್ತು ನಾಲ್ಕು ಕೋಶಗಳ ಚತುಷ್ಕಗಳು ಕಾಣುತ್ತವೆ.","t7":"ಪೂರ್ವಾವಸ್ಥೆ I ದೀರ್ಘ; ಅದಕ್ಕೆ ಐದು ಉಪಹಂತಗಳು: ಲೆಪ್ಟೋಟೀನ್ (ಎಳೆಗಳು ಸಾಂದ್ರವಾಗುತ್ತವೆ), ಜೈಗೋಟೀನ್ (ಸಮರೂಪಿಗಳು ಜೋಡಿಯಾಗುತ್ತವೆ: ಸೈನ್ಯಾಪ್ಸಿಸ್, ಸೈನ್ಯಾಪ್ಟೋನಿಮಲ್ ಸಂಕೀರ್ಣದೊಂದಿಗೆ), ಪ್ಯಾಕಿಟೀನ್ (ನಾಲ್ಕು ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳ ದ್ವಿಸಂಯೋಜಕ; ಪುನಸ್ಸಂಯೋಜನಾ ಗಂಟುಗಳಲ್ಲಿ ಅಡ್ಡ ಹಾಯುವಿಕೆ), ಡಿಪ್ಲೋಟೀನ್ (ಸಮರೂಪಿಗಳು ಬೇರ್ಪಡುತ್ತವೆ ಆದರೆ X ಆಕಾರದ ಕಯಾಸ್ಮಾಗಳಲ್ಲಿ ಜೋಡಿಸಿರುತ್ತವೆ), ಡಯಾಕೈನೆಸಿಸ್ (ಕಯಾಸ್ಮಾಗಳು ತುದಿಗಳಿಗೆ ಸರಿಯುತ್ತವೆ, ಕೋಶಕೇಂದ್ರ ಪೊರೆ ಒಡೆಯುತ್ತದೆ).","t8":"ಊನ ವಿಭಜನೆ I ಇಳಿಕೆ ವಿಭಜನೆ: ಪಶ್ಚಾವಸ್ಥೆ I ರಲ್ಲಿ ಪೂರ್ಣ ಸಮರೂಪಿಗಳು ಬೇರ್ಪಡುತ್ತವೆ, ಆದ್ದರಿಂದ 2n → n. ಊನ ವಿಭಜನೆ II ಸಮವಿಭಜನೆಯಂತೆ: ಪಶ್ಚಾವಸ್ಥೆ II ರಲ್ಲಿ ಸೆಂಟ್ರೋಮಿಯರ್ ಸೀಳಿ ಸಹೋದರ ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳು ಬೇರ್ಪಡುತ್ತವೆ; ನಾಲ್ಕು ಏಕಗುಣಿತ ಕೋಶಗಳು ಉಂಟಾಗುತ್ತವೆ.","ms.0":"ಪೂರ್ವಾವಸ್ಥೆ I · ಲೆಪ್ಟೋಟೀನ್","ms.1":"ಪೂರ್ವಾವಸ್ಥೆ I · ಜೈಗೋಟೀನ್","ms.2":"ಪೂರ್ವಾವಸ್ಥೆ I · ಪ್ಯಾಕಿಟೀನ್","ms.3":"ಪೂರ್ವಾವಸ್ಥೆ I · ಡಿಪ್ಲೋಟೀನ್","ms.4":"ಪೂರ್ವಾವಸ್ಥೆ I · ಡಯಾಕೈನೆಸಿಸ್","ms.5":"ಮಧ್ಯಾವಸ್ಥೆ I","ms.6":"ಪಶ್ಚಾವಸ್ಥೆ I","ms.7":"ಅಂತ್ಯಾವಸ್ಥೆ I","ms.8":"ಪೂರ್ವಾವಸ್ಥೆ II","ms.9":"ಮಧ್ಯಾವಸ್ಥೆ II","ms.10":"ಪಶ್ಚಾವಸ್ಥೆ II","ms.11":"ಅಂತ್ಯಾವಸ್ಥೆ II","md.0":"ವರ್ಣತಂತುಗಳು ಉದ್ದ ಎಳೆಗಳಾಗಿ","md.1":"ಸಮರೂಪಿಗಳು ಜೋಡಿ: ಸೈನ್ಯಾಪ್ಸಿಸ್","md.2":"ಪುನಸ್ಸಂಯೋಜನಾ ಗಂಟುಗಳಲ್ಲಿ ಅಡ್ಡ ಹಾಯುವಿಕೆ","md.2n":"ದ್ವಿಸಂಯೋಜಕಗಳು; ಇಲ್ಲಿ ಅಡ್ಡ ಹಾಯುವಿಕೆ ಇಲ್ಲ","md.3":"ಸಮರೂಪಿಗಳು ಬೇರೆ; ಕಯಾಸ್ಮಾ ಹಿಡಿದಿಡುತ್ತದೆ","md.4":"ಕಯಾಸ್ಮಾ ತುದಿಗಳಿಗೆ; ಪೊರೆ ಒಡೆಯುತ್ತದೆ","md.5":"ದ್ವಿಸಂಯೋಜಕಗಳು ಮಧ್ಯರೇಖೆಯಲ್ಲಿ","md.6":"ಸಮರೂಪಿಗಳು ವಿರುದ್ಧ ಧ್ರುವಗಳಿಗೆ","md.7":"ಎರಡು ಕೋಶಗಳು; ಚಿಕ್ಕ ಅಂತರಾವಸ್ಥೆ","md.8":"ಮತ್ತೆ ಸಾಂದ್ರೀಕರಣ; ಹೊಸ ತಕಲಿಗಳು","md.9":"ಪ್ರತಿ ಕೋಶದಲ್ಲಿ ಮಧ್ಯರೇಖೆಗೆ","md.10":"ಸೆಂಟ್ರೋಮಿಯರ್ ಸೀಳು; ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳು ಬೇರೆ","md.11":"ನಾಲ್ಕು ಏಕಗುಣಿತ ಕೋಶಗಳು (ಚತುಷ್ಕ)","c.sc":"ಸೈನ್ಯಾಪ್ಟೋನಿಮಲ್ ಸಂಕೀರ್ಣ","c.nod":"ಪುನಸ್ಸಂಯೋಜನಾ ಗಂಟು","c.chi":"ಕಯಾಸ್ಮಾ","q6":"ಊನ ವಿಭಜನೆಯ ಯಾವ ಹಂತದಲ್ಲಿ {x}?","qx.0":"ಅಡ್ಡ ಹಾಯುವಿಕೆ ನಡೆಯುತ್ತದೆ","qx.1":"ಸೈನ್ಯಾಪ್ಸಿಸ್ (ಸಮರೂಪಿಗಳ ಜೋಡಣೆ) ಆರಂಭವಾಗುತ್ತದೆ","qx.2":"ಕಯಾಸ್ಮಾಗಳು ಮೊದಲ ಬಾರಿಗೆ ಕಾಣುತ್ತವೆ","qx.3":"ಕಯಾಸ್ಮಾಗಳು ತುದಿಗಳಿಗೆ ಸರಿದು ಕೋಶಕೇಂದ್ರ ಪೊರೆ ಒಡೆಯುತ್ತದೆ","qx.4":"ಸಹೋದರ ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳು ಬೇರ್ಪಡುತ್ತವೆ","qx.5":"ಸಮರೂಪಿ ವರ್ಣತಂತುಗಳು ಬೇರ್ಪಡುತ್ತವೆ","s6a":"ಕ್ರಮ: ಲೆಪ್ಟೋಟೀನ್ → ಜೈಗೋಟೀನ್ → ಪ್ಯಾಕಿಟೀನ್ → ಡಿಪ್ಲೋಟೀನ್ → ಡಯಾಕೈನೆಸಿಸ್ (ಪೂರ್ವಾವಸ್ಥೆ I) → ಮಧ್ಯಾವಸ್ಥೆ I → ಪಶ್ಚಾವಸ್ಥೆ I → ಅಂತ್ಯಾವಸ್ಥೆ I → ಪೂರ್ವಾವಸ್ಥೆ II → ಮಧ್ಯಾವಸ್ಥೆ II → ಪಶ್ಚಾವಸ್ಥೆ II → ಅಂತ್ಯಾವಸ್ಥೆ II.","und.st":"ನೋಟ: ಊನ ವಿಭಜನೆ I ಮತ್ತು II ಹಂತಗಳು",
  "t5":"ಅನುವಂಶೀಯತೆಯ ವರ್ಣತಂತು ಸಿದ್ಧಾಂತ (ಸಟನ್ ಮತ್ತು ಬೊವೆರಿ, 1902): ವರ್ಣತಂತುಗಳು ಮೆಂಡಲ್‌ನ ಅಂಶಗಳಂತೆಯೇ ವರ್ತಿಸುತ್ತವೆ. ಅವು ಜೋಡಿಗಳಾಗಿರುತ್ತವೆ; ಜೋಡಿಯ ಎರಡೂ ಪಶ್ಚಾವಸ್ಥೆ I ರಲ್ಲಿ ಬೇರ್ಪಡುತ್ತವೆ (ಪ್ರತ್ಯೇಕತೆ); {n} ಜೋಡಿಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಮಧ್ಯಾವಸ್ಥೆ I ರಲ್ಲಿ ಇತರವನ್ನು ಅವಲಂಬಿಸದೆ ಸಾಲಾಗುತ್ತದೆ (ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆ). ಆದ್ದರಿಂದ ಜೀನ್‌ಗಳು ವರ್ಣತಂತುಗಳ ಮೇಲಿವೆ.",
  "t6":"ನಂತರ ಮಾರ್ಗನ್‌ನ ಹಣ್ಣಿನ ನೊಣದ ಸಂಕರಣಗಳು ತೋರಿಸಿದವು: ಒಂದೇ ವರ್ಣತಂತುವಿನ ಜೀನ್‌ಗಳು ಜೊತೆಯಾಗಿಯೇ ಹೋಗುತ್ತವೆ (ಸಹಲಗ್ನತೆ), ಪೂರ್ವಾವಸ್ಥೆ I ರ ಅಡ್ಡಹಾಯುವಿಕೆ ಅವನ್ನು ಬದಲಿಸಿದರೆ ಹೊರತು (ಪುನಸ್ಸಂಯೋಜನೆ) — ಜೀನ್‌ಗಳು ನಿಜವಾಗಿ ವರ್ಣತಂತುಗಳ ಮೇಲಿವೆ ಎಂಬುದಕ್ಕೆ ಪುರಾವೆ.",
  "q5":"ಒಂದು ಸಸ್ಯ {k} ಜೀನ್‌ಗಳಿಗೆ ವಿಷಮಯುಗ್ಮಜೀಯ, ಪ್ರತಿ ಜೀನ್ ಬೇರೆ ವರ್ಣತಂತು ಜೋಡಿಯ ಮೇಲೆ. ವರ್ಣತಂತು ಸಿದ್ಧಾಂತದ ಪ್ರಕಾರ ಅದು ಎಷ್ಟು ಬಗೆಯ ಲಿಂಗಾಣುಗಳನ್ನು ಮಾಡುತ್ತದೆ, ಪ್ರತಿ ಬಗೆ ಲಿಂಗಾಣುಗಳ ಎಷ್ಟು ಭಾಗ?",
  "s5a":"ಪ್ರತಿ ವರ್ಣತಂತು ಜೋಡಿ ಮಧ್ಯಾವಸ್ಥೆ I ರಲ್ಲಿ ಇತರವನ್ನು ಅವಲಂಬಿಸದೆ ಸಾಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಪ್ರತಿ ಜೀನ್ ಜೋಡಿ ತನ್ನಷ್ಟಕ್ಕೆ ಬೇರ್ಪಡುತ್ತದೆ.",
  "a5":"{g} ಬಗೆಗಳು, ಪ್ರತಿಯೊಂದೂ ಲಿಂಗಾಣುಗಳ 1/{g}",
  "name":"ಊನ ವಿಭಜನೆ ಮತ್ತು ಲಿಂಗಾಣು ರಚನೆ",
  "fsub":"ಊನ ವಿಭಜನೆ ವರ್ಣತಂತುಗಳ ಸಂಖ್ಯೆಯನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ (2n → n); ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆಯಿಂದ 2ⁿ ಬಗೆಯ ಲಿಂಗಾಣುಗಳು, ಅಡ್ಡ ಹಾಯುವಿಕೆಯಿಂದ ಇನ್ನೂ ಹೆಚ್ಚು",
  "idea":"ಲಿಂಗಾಣುಗಳನ್ನು (ಪ್ರಾಣಿಗಳಲ್ಲಿ ಅಂಡಾಣು, ವೀರ್ಯಾಣು; ಸಸ್ಯಗಳಲ್ಲಿ ಪರಾಗ, ಅಂಡಕೋಶ) ಮಾಡುವ ಜೀವಕೋಶ ವಿಭಜನೆಯೇ ಊನ ವಿಭಜನೆ. ಒಂದು ದ್ವಿಗುಣಿತ ಜೀವಕೋಶ ಎರಡು ಬಾರಿ ವಿಭಜಿಸಿ ನಾಲ್ಕು ಏಕಗುಣಿತ ಜೀವಕೋಶಗಳನ್ನು ಕೊಡುತ್ತದೆ. ಸಮರೂಪ ವರ್ಣತಂತುಗಳು ಜೋಡಿಯಾಗಿ, ತುಂಡುಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಿ (ಅಡ್ಡ ಹಾಯುವಿಕೆ), ಯಾದೃಚ್ಛಿಕವಾಗಿ ಹಂಚಲ್ಪಡುತ್ತವೆ; ಹಾಗಾಗಿ ಪ್ರತಿ ಲಿಂಗಾಣು ಬೇರೆ. ನಿಷೇಚನದಿಂದ ಪೂರ್ಣ ಸಂಖ್ಯೆ ಮರಳಿ ಬರುತ್ತದೆ.",
  "p.dip":"ದೇಹದ ಜೀವಕೋಶದಲ್ಲಿ ವರ್ಣತಂತುಗಳು (2n)","p.co":"ಅಡ್ಡ ಹಾಯುವಿಕೆ",
  "ex.siblings":"👨‍👩‍👧‍👦 ಒಡಹುಟ್ಟಿದವರು ಏಕೆ ಬೇರೆಯಾಗಿರುತ್ತಾರೆ","ex.pollen":"🌽 ಮೆಕ್ಕೆಜೋಳದ ಗಂಡು ಹೂಗೊಂಚಲಿನಲ್ಲಿ ಪರಾಗ","ex.frog":"🐸 ಕೊಳದಲ್ಲಿ ಕಪ್ಪೆಯ ಅಂಡಾಣು ಮತ್ತು ವೀರ್ಯಾಣು","ex.onion":"🔬 ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ಈರುಳ್ಳಿ ಹೂಮೊಗ್ಗು",
  "siblings.org":"ಮಾನವ","pollen.org":"ಮೆಕ್ಕೆಜೋಳದ ಸಸ್ಯ","frog.org":"ಕಪ್ಪೆ","onion.org":"ಈರುಳ್ಳಿ ಸಸ್ಯ",
  "v.org":"ಜೀವಿ","v.n":"ಪ್ರತಿ ಲಿಂಗಾಣುವಿನಲ್ಲಿ ವರ್ಣತಂತುಗಳು","v.ia":"ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆಯಿಂದ ಬಗೆಗಳು","v.kinds":"ಲಿಂಗಾಣುಗಳ ಬಗೆಗಳು","v.zyg":"ಯುಗ್ಮಜದಲ್ಲಿ ಸಂಯೋಜನೆಗಳು","v.dna":"ಪ್ರತಿ ಜೀವಕೋಶದಲ್ಲಿ ಡಿಎನ್ಎ",
  "st.0":"ಅಂತರಾವಸ್ಥೆ: ಡಿಎನ್ಎ ನಕಲು","st.1":"ಪೂರ್ವಾವಸ್ಥೆ I: ಜೋಡಿಗಳು, ಅಡ್ಡ ಹಾಯುವಿಕೆ","st.2":"ಮಧ್ಯಾವಸ್ಥೆ I: ಜೋಡಿಗಳು ಮಧ್ಯರೇಖೆಯಲ್ಲಿ","st.3":"ಪಶ್ಚಾವಸ್ಥೆ I: ಜೋಡಿಗಳು ಬೇರ್ಪಡುತ್ತವೆ","st.4":"ಅಂತ್ಯಾವಸ್ಥೆ I: ಎರಡು ಜೀವಕೋಶಗಳು","st.5":"ಊನ ವಿಭಜನೆ II: ಕ್ರೊಮ್ಯಾಟಿಡ್‌ಗಳು ಬೇರ್ಪಡುತ್ತವೆ","st.6":"ನಾಲ್ಕು ಏಕಗುಣಿತ ಜೀವಕೋಶಗಳು (ಲಿಂಗಾಣುಗಳು)",
  "t1":"{org} ಪ್ರತಿ ದೇಹ ಜೀವಕೋಶದಲ್ಲಿ 2n = {d} ವರ್ಣತಂತುಗಳಿವೆ. ಊನ ವಿಭಜನೆ ಇದನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ: ಪ್ರತಿ ಲಿಂಗಾಣುವಿಗೆ n = {n}, ಪ್ರತಿ ಜೋಡಿಯಿಂದ ಒಂದು.",
  "t2.co":"{n} ಜೋಡಿಗಳು ಸ್ವತಂತ್ರವಾಗಿ ಸಾಲಾಗಿ ನಿಲ್ಲುವುದರಿಂದ {pw} = {g} ಬಗೆಯ ಲಿಂಗಾಣುಗಳು. ಅಡ್ಡ ಹಾಯುವಿಕೆ ಸಮರೂಪಗಳ ನಡುವೆ ತುಂಡುಗಳನ್ನು ಬದಲಿಸುವುದರಿಂದ ಕನಿಷ್ಠ {g2} ಬಗೆಗಳು.",
  "t2.no":"ಅಡ್ಡ ಹಾಯುವಿಕೆ ಇಲ್ಲದಿದ್ದರೂ, {n} ಜೋಡಿಗಳು ಸಾಲಾಗುವ ರೀತಿಯಿಂದಲೇ {pw} = {g} ಬಗೆಯ ಲಿಂಗಾಣುಗಳು ಬರುತ್ತವೆ. ಅಡ್ಡ ಹಾಯುವಿಕೆ ಇನ್ನೂ ಬಹಳಷ್ಟು ಸೇರಿಸುತ್ತದೆ.",
  "t3.siblings":"ಒಂದೇ ತಂದೆತಾಯಿಯ ಮಕ್ಕಳಿಗೆ ಅವರ ವರ್ಣತಂತುಗಳ ಬೇರೆ ಬೇರೆ ಮಿಶ್ರಣ ಸಿಗುತ್ತದೆ; ಹಾಗಾಗಿ ಒಡಹುಟ್ಟಿದವರು ಹೋಲುತ್ತಾರೆ ಆದರೆ ಒಂದೇ ಆಗಿರುವುದಿಲ್ಲ (ಸಮರೂಪ ಅವಳಿಗಳು ಮಾತ್ರ ಒಂದೇ ನಿಷೇಚಿತ ಅಂಡಾಣುವಿನಿಂದ ಬರುತ್ತಾರೆ).",
  "t3.pollen":"ಮೆಕ್ಕೆಜೋಳದ ಗಂಡು ಹೂಗೊಂಚಲಿನ ಪರಾಗಕೋಶಗಳಲ್ಲಿ ಪ್ರತಿ ಪರಾಗ ಮಾತೃಕೋಶ ಊನ ವಿಭಜನೆಯಿಂದ ನಾಲ್ಕು ಏಕಗುಣಿತ ಜೀವಕೋಶಗಳ ಗುಂಪನ್ನು (ಚತುಷ್ಕ) ಕೊಡುತ್ತದೆ; ಅವು ಪರಾಗ ಕಣಗಳಾಗುತ್ತವೆ.",
  "t3.frog":"ಹೆಣ್ಣು ಕಪ್ಪೆ ನೀರಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ, ಗಂಡು ಕಪ್ಪೆ ಅವುಗಳ ಮೇಲೆ ವೀರ್ಯಾಣುಗಳನ್ನು ಬಿಡುತ್ತದೆ. ಪ್ರತಿ ಅಂಡಾಣು ಮತ್ತು ವೀರ್ಯಾಣು ಏಕಗುಣಿತ; ಅವು ಸೇರಿದಾಗ ಯುಗ್ಮಜದಲ್ಲಿ ಮತ್ತೆ ದ್ವಿಗುಣಿತ ಸಂಖ್ಯೆ ಇರುತ್ತದೆ.",
  "t3.onion":"ಈರುಳ್ಳಿ ಬೇರಿನ ತುದಿಯಲ್ಲಿ ಸಮವಿಭಜನೆ, ಎಳೆಯ ಹೂಮೊಗ್ಗುಗಳಲ್ಲಿ ಊನ ವಿಭಜನೆ ಕಾಣುತ್ತದೆ. ಸೂಕ್ಷ್ಮದರ್ಶಕದಲ್ಲಿ ವರ್ಣತಂತು ಜೋಡಿಗಳು ಮತ್ತು ನಾಲ್ಕು ನಾಲ್ಕರ ಗುಂಪಿನ ಜೀವಕೋಶಗಳು ಕಾಣುತ್ತವೆ.",
  "t4":"ಕೇಳಿ: ನಿಷೇಚನದಲ್ಲಿ n + n = {n} + {n} = {d}. ಲಿಂಗಾಣುಗಳು ಸಮವಿಭಜನೆಯಿಂದ ಆದರೆ ಪ್ರತಿ ಪೀಳಿಗೆಯಲ್ಲಿ ವರ್ಣತಂತುಗಳ ಸಂಖ್ಯೆ ಏನಾಗುತ್ತಿತ್ತು?",
  "c.set.siblings":"ಮನೆ: ಒಂದು ಕುಟುಂಬ","c.set.pollen":"ಹೊಲ: ಮೆಕ್ಕೆಜೋಳದ ಹೂಗೊಂಚಲು","c.set.frog":"ಕೊಳ: ಕಪ್ಪೆಯ ಮೊಟ್ಟೆಗಳು","c.set.onion":"ಶಾಲಾ ಪ್ರಯೋಗಾಲಯ: ಈರುಳ್ಳಿ ಮೊಗ್ಗು",
  "c.two":"2 ಜೀವಕೋಶಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ n = {n}","c.four":"4 ಲಿಂಗಾಣುಗಳು, ಪ್ರತಿಯೊಂದರಲ್ಲಿ n = {n}","c.kinds":"ಲಿಂಗಾಣುಗಳ ಬಗೆಗಳು: {x}","c.mom":"ತಾಯಿಯಿಂದ","c.dad":"ತಂದೆಯಿಂದ","c.show":"{n} ಜೋಡಿಗಳಲ್ಲಿ {k} ತೋರಿಸಲಾಗಿದೆ",
  "q1":"ಫಲಕದಲ್ಲಿ: {org} ಜೀವಕೋಶ, 2n = {d}. ಪ್ರತಿ ಲಿಂಗಾಣುವಿನಲ್ಲಿ ಎಷ್ಟು ವರ್ಣತಂತುಗಳು, ಮತ್ತು ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆ ಮಾತ್ರ ಎಷ್ಟು ಬಗೆಯ ಲಿಂಗಾಣುಗಳನ್ನು ಕೊಡಬಹುದು?",
  "s1a":"n = 2n ÷ 2 = {d} ÷ 2 = {n}",
  "s1b":"ಬಗೆಗಳು = 2ⁿ = {pw} = {g}",
  "a1":"{n} ವರ್ಣತಂತುಗಳು; {g} ಬಗೆಯ ಲಿಂಗಾಣುಗಳು",
  "q2":"ಒಂದು ಪರಾಗಕೋಶದಲ್ಲಿ {m} ಪರಾಗ ಮಾತೃಕೋಶಗಳು ಊನ ವಿಭಜನೆಗೊಳ್ಳುತ್ತವೆ. ಎಷ್ಟು ಪರಾಗ ಕಣಗಳು ಆಗುತ್ತವೆ?",
  "s2a":"ಪ್ರತಿ ಊನ ವಿಭಜನೆ ನಾಲ್ಕು ಏಕಗುಣಿತ ಜೀವಕೋಶಗಳನ್ನು ಕೊಡುತ್ತದೆ",
  "a2":"{x} ಪರಾಗ ಕಣಗಳು",
  "q3":"ಒಂದು ಜೀವಿಯಲ್ಲಿ 2n = {d}. ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆಯಿಂದ ಅದು ಎಷ್ಟು ಬಗೆಯ ಲಿಂಗಾಣುಗಳನ್ನು ಕೊಡಬಹುದು, ಅಂಥ ಇಬ್ಬರು ಪೋಷಕರ ಯುಗ್ಮಜದಲ್ಲಿ ಎಷ್ಟು ವರ್ಣತಂತು ಸಂಯೋಜನೆಗಳು ಇರಬಹುದು?",
  "s3a":"n = {n}, ಹಾಗಾಗಿ ಬಗೆಗಳು = {pw} = {g}",
  "s3b":"ಯುಗ್ಮಜ ಸಂಯೋಜನೆಗಳು = {g} × {g} = {z}",
  "a3":"{g} ಬಗೆಯ ಲಿಂಗಾಣುಗಳು; {z} ಸಂಯೋಜನೆಗಳು",
  "q4":"ಒಂದು ಲಿಂಗಾಣುವಿನ ಕೋಶಕೇಂದ್ರದಲ್ಲಿ {x} pg ಡಿಎನ್ಎ (1C) ಇದೆ. ಪೂರ್ವಾವಸ್ಥೆ I ರಲ್ಲಿ ಜೀವಕೋಶದಲ್ಲಿ ಎಷ್ಟು ಡಿಎನ್ಎ, ಊನ ವಿಭಜನೆ I ರ ನಂತರ ಪ್ರತಿ ಜೀವಕೋಶದಲ್ಲಿ ಎಷ್ಟು?",
  "s4a":"ದೇಹ ಜೀವಕೋಶ = 2C = {a} pg; ವಿಭಜನೆಗೆ ಮೊದಲು ಡಿಎನ್ಎ ನಕಲು: 4C = {b} pg",
  "s4b":"ವಿಭಜನೆ I ರ ನಂತರ: 2C = {a} pg; ವಿಭಜನೆ II ರ ನಂತರ: 1C = {x} pg",
  "a4":"ಪೂರ್ವಾವಸ್ಥೆ I ರಲ್ಲಿ {b} pg; ವಿಭಜನೆ I ರ ನಂತರ {a} pg"
 }
},
kw:{
  en:{law:["meiosis","meiotic","gamete","haploid","diploid","crossing over","crossing-over","reduction division","independent assortment"],
    ex:{siblings:["sibling","brothers and sisters","brother","sister","family"],pollen:["pollen","tassel","anther","pollen mother"],frog:["frog","egg and sperm","eggs and sperm","pond","sperm"],onion:["onion","flower bud","microscope"],lily:["lily","lilium"]},
    param:{dip:["chromosomes"]},
    mei:["leptotene","zygotene","pachytene","diplotene","diakinesis","synaptonemal","recombination nodule","meiosis","meiotic","gamete","haploid","crossing over","crossing-over","reduction division","pollen mother","tetrad"],
    chrom:["chromosom"],stw:["leptotene","zygotene","pachytene","diplotene","diakinesis","stages of meiosis","meiosis stages","meiosis i and ii","meiosis 1 and 2","recombination nodule","synaptonemal","chiasma","telophase ii","anaphase ii"],noco:["no crossing","without crossing"],coW:["crossing over","crossing-over","with crossing"]},
  es:{law:["meiosis","meiótic","gameto","haploide","diploide","entrecruzamiento","división reduccional","distribución independiente"],
    ex:{siblings:["hermanos","hermano","hermana","familia"],pollen:["polen","antera","flor del maíz","espiga"],frog:["rana","óvulo","espermatozoide","estanque"],onion:["cebolla","botón floral","microscopio"],lily:["lirio","azucena"]},
    param:{dip:["cromosomas"]},
    mei:["leptoteno","cigoteno","paquiteno","diploteno","diacinesis","sinaptonémico","meiosis","meiótic","gameto","haploide","entrecruzamiento","división reduccional","tétrada"],
    chrom:["cromosoma"],stw:["leptoteno","cigoteno","paquiteno","diploteno","diacinesis","etapas de la meiosis","fases de la meiosis","meiosis i y ii","nódulo de recombinación","sinaptonémico","quiasma"],noco:["sin entrecruzamiento"],coW:["entrecruzamiento"]},
  hi:{law:["अर्धसूत्री","युग्मक","अगुणित","द्विगुणित","जीन विनिमय","क्रॉसिंग ओवर","स्वतंत्र अपव्यूहन"],
    ex:{siblings:["भाई-बहन","भाई बहन","परिवार"],pollen:["परागकण","पराग","परागकोश","पुष्पगुच्छ"],frog:["मेंढक","शुक्राणु","अंड","तालाब"],onion:["प्याज़","प्याज","पुष्प कली","सूक्ष्मदर्शी"],lily:["लिली"]},
    param:{dip:["गुणसूत्र"]},
    mei:["तनुपट्ट","युग्मपट्ट","स्थूलपट्ट","द्विपट्ट","पारगतिक्रम","अर्धसूत्री","युग्मक","अगुणित","जीन विनिमय","क्रॉसिंग ओवर","चतुष्क"],
    chrom:["गुणसूत्र"],stw:["तनुपट्ट","युग्मपट्ट","स्थूलपट्ट","द्विपट्ट","पारगतिक्रम","की अवस्थाएँ","काइऐज़्मा","पुनर्योजन ग्रंथिका","सिनैप्टोनीमल"],noco:["विनिमय के बिना","विनिमय नहीं"],coW:["विनिमय","क्रॉसिंग ओवर"]},
  te:{law:["క్షయకరణ విభజన","సంయోగబీజ","ఏకస్థితిక","ద్వయస్థితిక","వినిమయం","క్రాసింగ్ ఓవర్","స్వతంత్ర వ్యూహన"],
    ex:{siblings:["తోబుట్టువు","అన్నదమ్ము","అక్కచెల్లె","కుటుంబ"],pollen:["పుప్పొడి","పరాగకోశ","పుష్పగుచ్ఛ"],frog:["కప్ప","శుక్రకణ","అండం","అండాల","చెరువు"],onion:["ఉల్లి","పూమొగ్గ","సూక్ష్మదర్శిని"],lily:["లిల్లీ"]},
    param:{dip:["క్రోమోజోము"]},
    mei:["లెప్టోటీన్","జైగోటీన్","పాకిటీన్","డిప్లోటీన్","డయాకైనెసిస్","క్షయకరణ విభజన","సంయోగబీజ","ఏకస్థితిక","వినిమయం","క్రాసింగ్ ఓవర్","చతుష్క"],
    chrom:["క్రోమోజోము","క్రోమోజోమ"],stw:["లెప్టోటీన్","జైగోటీన్","పాకిటీన్","డిప్లోటీన్","డయాకైనెసిస్","దశలు","కయాస్మా","పునఃసంయోజన గ్రంథి"],noco:["వినిమయం లేకుండా","వినిమయం లేని"],coW:["వినిమయం","క్రాసింగ్ ఓవర్"]},
  ta:{law:["குன்றல் பகுப்பு","மியாசிஸ்","இனச்செல்","ஒருமடிய","இருமடிய","குறுக்கே கலத்தல்","ஒத்த குரோமோசோம்","தனித்துப் பிரிதல்"],
    ex:{siblings:["உடன்பிறந்த","சகோதர","குடும்ப"],pollen:["மகரந்த","மஞ்சரி"],frog:["தவளை","விந்து","அண்டம்","குளம்"],onion:["வெங்காய","மலர் மொட்டு","நுண்ணோக்கி"],lily:["லில்லி"]},
    param:{dip:["குரோமோசோம்"]},
    mei:["லெப்டோடீன்","சைகோடீன்","பாக்கிடீன்","டிப்ளோடீன்","டயாகைனசிஸ்","குன்றல் பகுப்பு","மியாசிஸ்","இனச்செல்","ஒருமடிய","குறுக்கே கலத்தல்","நான்மம்"],
    chrom:["குரோமோசோம்"],stw:["லெப்டோடீன்","சைகோடீன்","பாக்கிடீன்","டிப்ளோடீன்","டயாகைனசிஸ்","நிலைகள்","கயாஸ்மா","மறுசேர்க்கை முடிச்சு"],noco:["குறுக்கே கலத்தல் இல்லாமல்","கலத்தல் இன்றி"],coW:["குறுக்கே கலத்தல்"]},
  kn:{law:["ಊನ ವಿಭಜನೆ","ಅರೆವಿದಳನ","ಲಿಂಗಾಣು","ಏಕಗುಣಿತ","ದ್ವಿಗುಣಿತ","ಅಡ್ಡ ಹಾಯುವಿಕೆ","ಕ್ರಾಸಿಂಗ್ ಓವರ್","ಸ್ವತಂತ್ರ ವಿಂಗಡಣೆ"],
    ex:{siblings:["ಒಡಹುಟ್ಟಿದ","ಸಹೋದರ","ಕುಟುಂಬ"],pollen:["ಪರಾಗ","ಹೂಗೊಂಚಲು"],frog:["ಕಪ್ಪೆ","ವೀರ್ಯಾಣು","ಅಂಡಾಣು","ಕೊಳ"],onion:["ಈರುಳ್ಳಿ","ಹೂಮೊಗ್ಗು","ಸೂಕ್ಷ್ಮದರ್ಶಕ"],lily:["ಲಿಲ್ಲಿ"]},
    param:{dip:["ವರ್ಣತಂತು"]},
    mei:["ಲೆಪ್ಟೋಟೀನ್","ಜೈಗೋಟೀನ್","ಪ್ಯಾಕಿಟೀನ್","ಡಿಪ್ಲೋಟೀನ್","ಡಯಾಕೈನೆಸಿಸ್","ಊನ ವಿಭಜನೆ","ಅರೆವಿದಳನ","ಲಿಂಗಾಣು","ಏಕಗುಣಿತ","ಅಡ್ಡ ಹಾಯುವಿಕೆ","ಕ್ರಾಸಿಂಗ್ ಓವರ್","ಚತುಷ್ಕ"],
    chrom:["ವರ್ಣತಂತು"],stw:["ಲೆಪ್ಟೋಟೀನ್","ಜೈಗೋಟೀನ್","ಪ್ಯಾಕಿಟೀನ್","ಡಿಪ್ಲೋಟೀನ್","ಡಯಾಕೈನೆಸಿಸ್","ಹಂತಗಳು","ಕಯಾಸ್ಮಾ","ಪುನಸ್ಸಂಯೋಜನಾ ಗಂಟು"],noco:["ಅಡ್ಡ ಹಾಯುವಿಕೆ ಇಲ್ಲದೆ"],coW:["ಅಡ್ಡ ಹಾಯುವಿಕೆ","ಕ್ರಾಸಿಂಗ್ ಓವರ್"]}
}
});
})(window.TB);
