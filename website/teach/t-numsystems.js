// Number Systems: Place Value, Lakh/Crore & Numerals in History — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers,
// talk points, problems, prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='numsystems', tx=TB.tr(ID);
const WJ='⁠';   // word joiner: Roman numerals are letters, so they are joined invisibly (no Latin "word" in the Indian-language boards)
const MIN='m'+WJ+'i'+WJ+'n';
const sg=v=>v>=0.01?fmt(v,v<10?3:2):v>0?'< 0.01':'0';
const N=v=>Math.max(0,Math.round(+v||0));
const intl=n=>String(N(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const ind=n=>{ const s=String(N(n)); if(s.length<=3) return s; return s.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+s.slice(-3); };
const RM=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const romanParts=n=>{ const out=[]; let v=N(n); for(const [k,s] of RM) while(v>=k){ out.push([k,s]); v-=k; } return out; };
const roman=n=>N(n)>=1&&N(n)<=3999?romanParts(n).map(x=>x[1]).join('').split('').join(WJ):null;
const fromRoman=s=>{ const V={i:1,v:5,x:10,l:50,c:100,d:500,m:1000}; let t=0; for(let i=0;i<s.length;i++){ const a=V[s[i]], b=V[s[i+1]]||0; t+=a<b?-a:a; } return t; };
const digits=(n,b)=>{ let v=N(n); const d=[]; if(!v) return [0]; while(v>0){ d.unshift(v%b); v=Math.floor(v/b); } return d; };
const MODE={census:'place',compare:'cmp',tally:'tally',roman:'roman',clock:'base'};
// Egyptian hieroglyphs for 1, 10, 100 … 1 000 000 (simple line drawings)
function glyph(c,k,x,y,s,col){ c.save(); c.strokeStyle=col; c.fillStyle=col; c.lineWidth=2.5; c.beginPath();
  if(k===0){ c.moveTo(x,y-s*0.45); c.lineTo(x,y+s*0.45); }
  else if(k===1){ c.moveTo(x-s*0.3,y+s*0.45); c.lineTo(x-s*0.3,y-s*0.1); c.arc(x,y-s*0.1,s*0.3,Math.PI,0); c.lineTo(x+s*0.3,y+s*0.45); }
  else if(k===2){ for(let i=0;i<=40;i++){ const a=i*0.45, rr0=s*0.05+s*0.011*i; const px=x+rr0*Math.cos(a), py=y+rr0*Math.sin(a); i?c.lineTo(px,py):c.moveTo(px,py); } }
  else if(k===3){ c.moveTo(x,y+s*0.45); c.lineTo(x,y-s*0.05); c.stroke(); c.beginPath(); c.ellipse(x,y-s*0.22,s*0.14,s*0.22,0,0,7); c.fill(); c.beginPath(); c.moveTo(x,y+s*0.2); c.lineTo(x+s*0.25,y-s*0.05); }
  else if(k===4){ c.moveTo(x-s*0.05,y+s*0.45); c.lineTo(x-s*0.05,y-s*0.3); c.quadraticCurveTo(x+s*0.25,y-s*0.5,x+s*0.2,y-s*0.15); }
  else if(k===5){ c.ellipse(x,y-s*0.1,s*0.2,s*0.14,0,0,7); c.fill(); c.beginPath(); c.moveTo(x,y+s*0.04); c.quadraticCurveTo(x+s*0.3,y+s*0.25,x-s*0.05,y+s*0.45); }
  else { c.arc(x,y-s*0.32,s*0.1,0,7); c.fill(); c.beginPath(); c.moveTo(x,y-s*0.2); c.lineTo(x,y+s*0.15); c.lineTo(x-s*0.2,y+s*0.45); c.moveTo(x,y+s*0.15); c.lineTo(x+s*0.2,y+s*0.45); c.moveTo(x,y-s*0.1); c.lineTo(x-s*0.28,y-s*0.42); c.moveTo(x,y-s*0.1); c.lineTo(x+s*0.28,y-s*0.42); }
  c.stroke(); c.restore(); }
TB.topic({
id:ID, subj:'math', ord:130, short:"1,00,00,000 = 10,000,000",
hint:[],
route:[{kw:'nb',s:16}],   // shepherd / early counting / Roman / base-60 words beat the tally-chart (bar graph) topic
formula:'1 lakh = 1,00,000;  1 crore = 1,00,00,000',
params:{ n:{l:'p.n',u:'',min:1,max:999999999,step:1}, m:{l:'p.m',u:'',min:1,max:999999999,step:1}, b:{l:'p.b',u:'',min:2,max:60,step:1} },
examples:[
  {id:'census',set:{n:12345678,m:4576890,b:10}},
  {id:'compare',set:{n:4567890,m:4576890,b:10}},
  {id:'tally',set:{n:27,m:30,b:10}},
  {id:'roman',set:{n:2026,m:1999,b:10}},
  {id:'clock',set:{n:3725,m:100,b:60}}
],
calc(p){ const n=N(p.n)||1, m=N(p.m)||1, b=clamp(Math.round(p.b)||10,2,60), md=MODE[(p._ex||'')]||'place';
  const dn=String(n), dm=String(m), L=Math.max(dn.length,dm.length), pn=dn.padStart(L,' '), pm=dm.padStart(L,' ');
  let first=-1; for(let i=0;i<L;i++) if(pn[i]!==pm[i]){ first=i; break; }
  const th=Math.round(n/1000)*1000, lk=Math.round(n/1e5)*1e5, lo=Math.floor(n/1e5)*1e5;
  const eg=digits(n,10).reverse(); return {n,m,b,L,pn,pm,first,sign:n>m?'>':n<m?'<':'=',diff:Math.abs(n-m),th,lk,lo,hi:lo+1e5,
    lakh:n/1e5,crore:n/1e7,mil:n/1e6,ro:roman(n),bd:digits(n,b),eg,q5:Math.floor(n/5),r5:n%5,
    hms:[Math.floor(n/3600),Math.floor(n/60)%60,n%60]}; },
vals(p,r,ex){ const md=MODE[ex.id];
  if(md==='cmp') return [[tx('v.a'),intl(r.n)],[tx('v.b'),intl(r.m)],[tx('v.cmp'),ind(r.n)+' '+r.sign+' '+ind(r.m)],[tx('v.diff'),intl(r.diff)],[tx('v.th'),intl(r.th)],[tx('v.lk'),ind(r.lk)]];
  if(md==='tally') return [[tx('v.num'),String(r.n)],[tx('v.groups'),r.q5+' × 5 + '+r.r5],[tx('v.roman'),r.ro||'—'],[tx('v.eg'),r.eg.map((d,k)=>d?d+'×10'+(k?'^'+k:'⁰'):'').filter(Boolean).reverse().join(' + ').replace(/\^(\d)/g,(a,d)=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])]];
  if(md==='roman') return [[tx('v.num'),intl(r.n)],[tx('v.roman'),r.ro||tx('c.noroman')],[tx('v.parts'),r.ro?romanParts(r.n).map(x=>x[0]).join(' + '):'—']];
  if(md==='base') return [[tx('v.num'),intl(r.n)],[tx('v.base'),String(r.b)],[tx('v.digits'),'('+r.bd.join(r.b>10?' ; ':' ')+')'+'₍'+String(r.b).split('').map(d=>'₀₁₂₃₄₅₆₇₈₉'[d]).join('')+'₎'],[tx('v.hms'),r.hms[0]+' h '+r.hms[1]+' '+MIN+' '+r.hms[2]+' s']];
  return [[tx('v.in'),ind(r.n)],[tx('v.us'),intl(r.n)],[tx('v.lakh'),fmt(r.lakh,2)],[tx('v.crore'),fmt(r.crore,3)],[tx('v.mil'),fmt(r.mil,3)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], md=MODE[ex.id], S=(k,o)=>tx('sw.'+k,o);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(md==='cmp'){ const dl=String(r.n).length, ml=String(r.m).length, o={n:intl(r.n),m:intl(r.m),dl,ml};
    out.push(S('cmp1',o));
    out.push(S('cmp2'));
    out.push(dl!==ml?S('cmpLen',Object.assign({big:dl>ml?intl(r.n):intl(r.m)},o))
      :r.first<0?S('cmpEq'):S(r.sign==='>'?'cmpBig':'cmpSmall',Object.assign({a:r.pn[r.first],b:r.pm[r.first]},o)));
    if(r.first>=0||dl!==ml) out.push(S('diff',{big:intl(Math.max(r.n,r.m)),small:intl(Math.min(r.n,r.m)),d:intl(r.diff)}));
    out.push(S('round',{n:intl(r.n),th:intl(r.th),lk:ind(r.lk)}));
    out.push(S('tryCmp')); return out; }
  if(md==='tally'){ const o={n:intl(r.n),q:r.q5,r:r.r5,ro:r.ro};
    out.push(S('tally1',o));
    out.push(S('tally2'));
    out.push(S(r.q5===1?'tally3one':'tally3',o));
    out.push(r.ro?S('tallyRo',o):S('tallyNoRo'));
    out.push(S('tryTally')); return out; }
  if(md==='roman'){
    out.push(S('rom1',{n:intl(r.n)}));
    out.push(S('rom2'));
    out.push(r.ro?S('romParts',{parts:romanParts(r.n).map(x=>x[0]).join(' + '),n:intl(r.n),ro:r.ro}):S('romImp',{n:intl(r.n)}));
    out.push(S('rom4'));
    out.push(S('tryRom')); return out; }
  if(md==='base'){ const dg=r.bd.join(r.b>10?' ; ':' '), o={n:intl(r.n),b:r.b,dg};
    out.push(S('base1',o));
    out.push(S('base2',o));
    out.push(S(r.b>10?'base3s':'base3',o)+(r.bd.length>1&&r.bd.length<=3?' '+S('baseCheck',{chk:r.bd.map((d,i)=>d+(r.bd.length-1-i?' × '+r.b+(r.bd.length-1-i>1?' × '+r.b:''):'')).join(' + '),n:intl(r.n)}):''));
    out.push(S('base4',{n:intl(r.n),h:r.hms[0],mi:r.hms[1],s:r.hms[2]}));
    out.push(S('tryBase')); return out; }
  out.push(S(r.n===1?'cen1one':'cen1',{ind:ind(r.n),intl:intl(r.n)}));
  out.push(S('cen2'));
  out.push(S('cen3'));
  out.push(r.n<1e5?S('cenSmall',{ind:ind(r.n)}):S('cenBig',{ind:ind(r.n),lakh:sg(r.lakh),crore:sg(r.crore),mil:sg(r.mil)}));
  out.push(S('tryCen'));
  return out; },
talk(p,r,ex){ const md=MODE[ex.id];
  const o={i:ind(r.n),u:intl(r.n),l:sg(r.lakh),c:sg(r.crore),mi:sg(r.mil),a:intl(r.n),b:intl(r.m),s:r.sign,d:intl(r.diff),th:intl(r.th),lk:ind(r.lk),
    n:intl(r.n),q:r.q5,r:r.r5,ro:r.ro||'—',bs:r.b,dg:r.bd.join(r.b>10?' ; ':' '),h:r.hms[0],mn:r.hms[1],sc:r.hms[2]};
  if(md==='cmp') return [tx('t1.cmp',o),tx(r.first<0?'t2.eq':'t2.cmp',o),tx('t3.cmp',o),tx('t4')];
  if(md==='tally') return [tx('t1.tally',o),tx('t2.tally',o),tx('t3.tally'),tx('t4'),tx('t5')];
  if(md==='roman') return [tx(r.ro?'t1.roman':'t1.big',o),tx('t2.roman'),tx('t3.roman'),tx('t4')];
  if(md==='base') return [tx('t1.base',o),tx('t2.base',o),tx('t3.base'),tx('t4'),tx('t5')];
  return [tx('t1.place',o),tx('t2.place',o),tx('t3.place'),tx('t4'),tx('t5')]; },
draw(c,W,H,p,r0,t,ex){
  const md=MODE[ex.id], r=this.calc(Object.assign({},p,{_ex:ex.id})), fin=t>=999, ph=fin?1:(t%8)/8, k=clamp(ph/0.6,0,1);
  sky(c,W,H); c.save(); c.textAlign='center'; c.textBaseline='middle';
  const chart=(rows,y0,names,cw)=>{ // place-value chart: header names + rows of digits (strings padded to 9)
    const x0=W/2-4.5*cw; c.font='700 12px '+CF;
    names.forEach((nm,i)=>{ c.fillStyle=THEME.panel; c.fillRect(x0+i*cw+2,y0,cw-4,30); c.fillStyle=THEME.muted; c.fillText(nm,x0+i*cw+cw/2,y0+15,cw-8); });
    rows.forEach(([s,col,show],j)=>{ const y=y0+52+j*46; for(let i=0;i<9;i++){ const ch=s[i]; c.strokeStyle=THEME.grid; c.strokeRect(x0+i*cw+2,y-20,cw-4,40);
      if(ch&&ch!==' '&&i<show){ c.fillStyle=col; c.font='800 26px '+CF; c.fillText(ch,x0+i*cw+cw/2,y); } } });
    return x0; };
  if(md==='place'||md==='cmp'){
    const s9=String(r.n).padStart(9,' ').slice(-9), m9=String(r.m).padStart(9,' ').slice(-9);
    const nIn=tx('pl.in').split('|'), nUs=tx('pl.us').split('|');
    if(md==='place'){
      const show=Math.ceil(k*9);
      const grpIn=[0,1,1,2,2,3,3,3,3].reverse(), grpUs=[0,0,0,1,1,1,2,2,2].reverse(), G=['#ff7043','#26a69a','#ab47bc','#42a5f5'];
      label(c,tx('c.in')+':  '+ind(r.n),W/2-200,48,THEME.gold,24); label(c,tx('c.us')+':  '+intl(r.n),W/2-200,96,THEME.vel,24);
      const cw=98, x0=chart([],140,nIn,cw); chart([],300,nUs,cw);
      [[grpIn,170+22],[grpUs,330+22]].forEach(([g,y])=>{ for(let i=0;i<9;i++){ const ch=s9[i]; c.fillStyle=G[g[i]]; c.globalAlpha=0.22; c.fillRect(x0+i*cw+2,y+10,cw-4,40); c.globalAlpha=1;
        if(ch!==' '&&i<show){ c.fillStyle=THEME.ink; c.font='800 28px '+CF; c.fillText(ch,x0+i*cw+cw/2,y+30); } } });
      readout(c,[tx('c.r1'),tx('c.r2'),tx('c.r3'),tx('c.r4',{l:sg(r.lakh),m:sg(r.mil)})],W-330,418);
    } else {
      const cw=98, x0=chart([[s9,THEME.gold,9],[m9,THEME.vel,9]],150,nIn,cw);
      const L9=9-r.L, stop=r.first<0?8:L9+r.first, scan=Math.min(L9+Math.floor(k*(r.L+1)),stop);
      c.strokeStyle=THEME.good; c.lineWidth=4; c.strokeRect(x0+scan*cw,180,cw,96);
      if(k>=1||scan>=stop){ label(c,ind(r.n)+'  '+r.sign+'  '+ind(r.m),W/2,330,THEME.good,26); }
      // nearest neighbours on a number line (nearest lakh)
      const lx=140, lw=680, ly=430, f=clamp((r.n-r.lo)/1e5,0,1);
      c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(lx,ly); c.lineTo(lx+lw,ly); c.stroke();
      [[0,ind(r.lo)],[1,ind(r.hi)]].forEach(([u,s])=>{ c.beginPath(); c.moveTo(lx+u*lw,ly-10); c.lineTo(lx+u*lw,ly+10); c.stroke(); label(c,s,lx+u*lw,ly+34,THEME.muted,15); });
      c.fillStyle=THEME.gold; c.beginPath(); c.arc(lx+f*lw*Math.min(1,k*1.5),ly,10,0,7); c.fill();
      label(c,tx('c.near')+' '+ind(r.lk),lx+lw/2,ly-40,THEME.gold,16);
      readout(c,[intl(r.n)+' '+r.sign+' '+intl(r.m),'|'+intl(r.n)+' − '+intl(r.m)+'| = '+intl(r.diff)],W-330,24);
    }
  } else if(md==='tally'){
    const shown=Math.min(r.n,100), now=fin?shown:Math.floor(k*shown), gw=62, x0=W/2-5*gw;
    for(let i=0;i<now;i++){ const g=Math.floor(i/5), j=i%5, gx=x0+(g%10)*gw, gy=70+Math.floor(g/10)*92;
      c.strokeStyle=THEME.ink; c.lineWidth=4; c.beginPath(); if(j<4){ c.moveTo(gx+8+j*11,gy); c.lineTo(gx+8+j*11,gy+60); } else { c.moveTo(gx,gy+50); c.lineTo(gx+48,gy+8); } c.stroke(); }
    if(r.n>100) label(c,tx('c.more',{k:r.n-100}),W/2,262,THEME.muted,15);
    label(c,tx('c.hindu')+': '+r.n,200,310,THEME.gold,24); label(c,tx('c.roman')+': '+(r.ro||'—'),620,310,THEME.vel,22);
    // Egyptian
    let gx=80; label(c,tx('c.egypt'),120,370,THEME.muted,15);
    for(let pw=Math.min(6,r.eg.length-1);pw>=0;pw--){ const cnt=pw===6?r.eg.slice(6).reduce((s,d,i)=>s+d*Math.pow(10,i),0):r.eg[pw]; if(!cnt) continue;
      const vis=Math.min(cnt,9); for(let i=0;i<vis;i++){ glyph(c,pw,gx+(i%5)*22,430+Math.floor(i/5)*44,38,THEME.gold); } gx+=Math.min(vis,5)*22+22; if(cnt>9){ label(c,'× '+cnt,gx,430,THEME.gold,14); gx+=60; } if(gx>900) break; }
    readout(c,[r.n+' = '+r.q5+' × 5 + '+r.r5],W-300,400);
  } else if(md==='roman'){
    c.fillStyle='#d7ccc8'; c.fillRect(150,70,660,260); c.fillStyle='#bcaaa4'; c.beginPath(); c.moveTo(120,70); c.lineTo(480,10); c.lineTo(840,70); c.closePath(); c.fill();
    for(let i=0;i<6;i++){ c.fillStyle='#efebe9'; c.fillRect(175+i*110,190,40,140); }
    if(r.ro){ const parts=romanParts(r.n), syms=parts.map(x=>x[1]).join('').split(''), show=fin?syms.length:Math.ceil(k*syms.length), cw=Math.min(54,600/syms.length);
      const x0=W/2-syms.length*cw/2; c.fillStyle='#4e342e'; c.fillRect(x0-12,100,syms.length*cw+24,64);
      for(let i=0;i<show;i++){ c.fillStyle='#ffe082'; c.font='800 '+Math.round(cw*0.9)+'px serif'; c.fillText(syms[i],x0+i*cw+cw/2,134); }
      let px=W/2-parts.length*44; parts.forEach(([v,s],i)=>{ if(i<Math.ceil(k*parts.length)) label(c,String(v),px+i*88+44,370,THEME.gold,16); });
    } else label(c,tx('c.noroman'),W/2,134,THEME.force,20);
    let gx=90; label(c,tx('c.egypt'),130,420,THEME.muted,15);
    for(let pw=Math.min(6,r.eg.length-1);pw>=0;pw--){ const cnt=pw===6?r.eg.slice(6).reduce((s,d,i)=>s+d*Math.pow(10,i),0):r.eg[pw]; if(!cnt) continue;
      const vis=Math.min(cnt,9); for(let i=0;i<vis;i++) glyph(c,pw,gx+i*26,480,36,THEME.vel); gx+=vis*26+26; if(cnt>9){ label(c,'× '+cnt,gx,480,THEME.vel,14); gx+=60; } if(gx>900) break; }
    readout(c,[intl(r.n)+' = '+(r.ro||'—')],W-280,400);
  } else {
    const d=r.bd, Ld=d.length, bw=Math.min(120,820/Ld), x0=W/2-Ld*bw/2, hi=fin?Ld:Math.ceil(k*Ld);
    for(let i=0;i<Ld;i++){ const x=x0+i*bw, pw=Ld-1-i; c.fillStyle=i<hi?THEME.panel:THEME.grid; rr(c,x+3,110,bw-6,130,10); c.fill();
      if(i<hi){ if(r.b===20){ const v=d[i], bars=Math.floor(v/5), dots=v%5; c.fillStyle=THEME.gold;
          if(!v){ c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.ellipse(x+bw/2,175,bw*0.3,14,0,0,7); c.stroke(); }
          for(let j=0;j<bars;j++) c.fillRect(x+bw*0.18,205-j*16,bw*0.64,9); for(let j=0;j<dots;j++){ c.beginPath(); c.arc(x+bw/2+(j-(dots-1)/2)*Math.min(14,bw/6),205-bars*16-6,Math.min(5,bw/14),0,7); c.fill(); } }
        else { c.fillStyle=THEME.gold; c.font='800 '+Math.round(Math.min(40,bw*0.55))+'px '+CF; c.fillText(String(d[i]),x+bw/2,175,bw-8); }
        if(bw>=44){ c.fillStyle=THEME.muted; c.font='700 13px '+CF; c.fillText(pw<4?fmt(Math.pow(r.b,pw)):r.b+'^'+pw,x+bw/2,260,bw-6); } } }
    label(c,tx('c.base',{b:r.b}),W/2,70,THEME.vel,20);
    if(r.b===60) label(c,r.hms[0]+' h  '+r.hms[1]+' '+MIN+'  '+r.hms[2]+' s',W/2,320,THEME.good,22);
    const terms=d.map((v,i)=>v+'×'+fmt(Math.pow(r.b,Ld-1-i))).slice(0,4);
    readout(c,[intl(r.n)+' = '+terms.join(' + ')+(Ld>4?' + …':''),tx('c.digits',{n:Ld})],W-560,380);
  }
  c.restore(); },
problems(p,r0,ex){ const md=MODE[ex.id], r=this.calc(Object.assign({},p,{_ex:ex.id})); let cur;
  if(md==='cmp') cur={from:true,q:tx('q1.cmp',{a:intl(r.n),b:intl(r.m)}),steps:[tx('s1.cmp',{l1:String(r.n).length,l2:String(r.m).length}),tx(r.first<0?'s1.eq':'s1.cmp2'),intl(r.n)+' − '+intl(r.m)+' = '+(r.n>=r.m?'':'−')+intl(r.diff)],ans:intl(r.n)+' '+r.sign+' '+intl(r.m)};
  else if(md==='tally') cur={from:true,q:tx('q1.tally',{n:r.n}),steps:[r.n+' ÷ 5 = '+r.q5+' r '+r.r5,tx('s1.tally',{q:r.q5,r:r.r5})],ans:tx('a1.tally',{q:r.q5,r:r.r5})};
  else if(md==='roman') cur={from:true,q:tx('q1.roman',{n:intl(r.n)}),steps:r.ro?[romanParts(r.n).map(x=>x[0]).join(' + '),romanParts(r.n).map(x=>x[1].split('').join(WJ)).join(' + ')]:[tx('s1.big'),tx('s1.big2')],ans:r.ro||tx('c.noroman')};
  else if(md==='base') cur={from:true,q:tx('q1.base',{n:intl(r.n),b:r.b}),steps:[tx('s1.base',{b:r.b}),r.bd.map((v,i)=>v+'×'+r.b+(r.bd.length-1-i>1?'^'+(r.bd.length-1-i):r.bd.length-1-i===1?'':'⁰')).join(' + ').replace(/\^(\d+)/g,(a,d)=>d.split('').map(x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[x]).join(''))],ans:'('+r.bd.join(r.b>10?' ; ':' ')+') '+tx('c.base',{b:r.b})};
  else cur={from:true,q:tx('q1.place',{n:intl(r.n)}),steps:[tx('s1.place',{i:ind(r.n)}),tx('s1.place2',{u:intl(r.n)}),`${intl(r.n)} ÷ 1,00,000 = ${fmt(r.lakh,2)}`],ans:tx('a1.place',{i:ind(r.n),l:fmt(r.lakh,2)})};
  const RO=pick([['XLIV',44],['MCMXCIX',1999],['CDXC',490],['LXXVII',77],['MMXXIV',2024],['XCIX',99]]), rv=romanParts(RO[1]);
  const q2={q:tx('q2',{r:RO[0].split('').join(WJ)}),steps:[rv.map(x=>x[1].split('').join(WJ)+' = '+x[0]).join(', '),rv.map(x=>x[0]).join(' + ')+' = '+RO[1]],ans:String(RO[1])};
  const v3=rint(11,98)*1e6+rint(101,989)*1e3+rint(101,989);
  const q3={q:tx('q3',{n:String(v3)}),steps:[tx('s1.place',{i:ind(v3)}),tx('s1.place2',{u:intl(v3)})],ans:ind(v3)+'  |  '+intl(v3)};
  const h=rint(1,3), mi=rint(2,58), se=rint(2,58), S=h*3600+mi*60+se;
  const q4={q:tx('q4',{s:intl(S)}),steps:[`${intl(S)} ÷ 3600 = ${h} r ${mi*60+se}`,`${mi*60+se} ÷ 60 = ${mi} r ${se}`],ans:`${h} h ${mi} ${MIN} ${se} s  =  (${h} ; ${mi} ; ${se})₆₀`};
  const km=pick([2,5,7,25]);
  const q5={q:tx('q5',{k:km}),steps:[tx('s5a'),`${km} × 10 = ${km*10}`],ans:tx('a5',{l:km*10,c:fmt(km/10,1)})};
  return [cur,q2,q3,q4,q5]; },
parse(q,nums,setP,x){ const ex=x.ex, K=x.KW, raw=x.raw.toLowerCase();
  nums.forEach(n=>{ if(!n.kind) n.kind='used'; });
  const vals=[]; const re=/(\d[\d,]*\d|\d)(\s*)([^\s\d,.;:]*)/g; let m;
  while((m=re.exec(raw))){ let v=+m[1].replace(/,/g,''); const w=raw.slice(m.index+m[1].length).trim();
    const mul=[['crore',1e7],['lakh',1e5],['million',1e6],['thousand',1e3]].find(([g])=>(K[g]||[]).some(s=>w.startsWith(s)));
    if(mul) v*=mul[1]; vals.push(v); }
  if(ex.id==='roman'){ const rm=raw.match(/\b(m{0,3}(?:cm|cd|d?c{0,3})(?:xc|xl|l?x{0,3})(?:ix|iv|v?i{0,3}))\b/g); const tok=(rm||[]).filter(s=>s.length>=2)[0];
    if(tok){ setP('n',fromRoman(tok),tx('u.roman',{r:tok.toUpperCase().split('').join(WJ),n:fromRoman(tok)})); return; } }
  if(ex.id==='clock'){ const small=vals.filter(v=>v>=2&&v<=60), big=vals.filter(v=>!(v>=2&&v<=60)||vals.length===1);
    if(small.length&&vals.length>1){ const b=small[small.length-1]; setP('b',b); const rest=vals.filter(v=>v!==b); if(rest[0]!=null) setP('n',rest[0]); }
    else if(vals[0]!=null) setP('n',vals[0]); return; }
  if(vals[0]!=null) setP('n',vals[0]); if(vals[1]!=null&&ex.id==='compare') setP('m',vals[1]); },
tests:[
  ["en","write 12345678 in lakh and crore, indian and international place value","census",{"n":12345678}],
  ["en","compare 4567890 and 4576890: which large number is greater?","compare",{"n":4567890,"m":4576890}],
  ["en","a shepherd counts 27 sheep with tally marks","tally",{"n":27}],
  ["en","roman numeral for the year 2026","roman",{"n":2026}],
  ["en","roman numeral mcmxcix to hindu-arabic","roman",{"n":1999}],
  ["en","write 3725 seconds in base 60 like the babylonians","clock",{"n":3725,"b":60}],
  ["en","mayan numerals: 400 in base 20","clock",{"n":400,"b":20}],
  ["es","escribe 12345678 en lakh y crore, sistema indio e internacional","census",{"n":12345678}],
  ["es","números romanos del año 1987","roman",{"n":1987}],
  ["es","compara los números grandes 4567890 y 4576890","compare",{"n":4567890,"m":4576890}],
  ["hi","12345678 को लाख और करोड़ में लिखिए, भारतीय और अंतर्राष्ट्रीय पद्धति","census",{"n":12345678}],
  ["hi","चरवाहा मिलान चिह्न से 23 भेड़ें गिनता है","tally",{"n":23}],
  ["te","12345678 ను లక్షలు, కోట్లలో రాయండి, భారతీయ, అంతర్జాతీయ పద్ధతి","census",{"n":12345678}],
  ["te","3725 సెకన్లను ఆధారం 60 లో రాయండి","clock",{"n":3725,"b":60}],
  ["ta","2026 ஆம் ஆண்டை ரோமன் எண்ணுருவில் எழுதுக","roman",{"n":2026}],
  ["ta","4567890, 4576890 பெரிய எண்களை ஒப்பிடுக","compare",{"n":4567890,"m":4576890}],
  ["kn","12345678 ಅನ್ನು ಲಕ್ಷ, ಕೋಟಿಗಳಲ್ಲಿ ಬರೆಯಿರಿ, ಭಾರತೀಯ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಪದ್ಧತಿ","census",{"n":12345678}],
  ["kn","ಕುರುಬನು ಗೆರೆ ಗುರುತುಗಳಿಂದ 27 ಕುರಿಗಳನ್ನು ಎಣಿಸುತ್ತಾನೆ","tally",{"n":27}]
],
i18n:{
 en:{
  "name":"Number Systems: Place Value & Numerals",
  "fsub":"Indian system: lakh, crore · international: thousand, million · Roman, Egyptian, base 60, base 20",
  "idea":"A place-value system with a zero writes any number with ten digits; older systems repeated symbols or used other bases.",
  "p.n":"number n","p.m":"second number","p.b":"base",
  "ex.census":"🏙️ City population: lakh and crore","ex.compare":"📊 Which number is bigger?","ex.tally":"🐑 Shepherd's tally marks","ex.roman":"🏛️ Roman and Egyptian numerals","ex.clock":"⏱️ Base 60 and base 20",
  "v.in":"Indian system","v.us":"international system","v.lakh":"in lakh","v.crore":"in crore","v.mil":"in million","v.a":"first number","v.b":"second number","v.cmp":"comparison","v.diff":"difference",
  "v.th":"nearest thousand","v.lk":"nearest lakh","v.num":"number","v.groups":"groups of five","v.roman":"Roman numeral","v.eg":"Egyptian symbols","v.parts":"value of each part","v.base":"base","v.digits":"digits","v.hms":"as time",
  "pl.in":"ten crores|crores|ten lakhs|lakhs|ten thousands|thousands|hundreds|tens|ones",
  "pl.us":"hundred millions|ten millions|millions|hundred thousands|ten thousands|thousands|hundreds|tens|ones",
  "t1.place":"In India we write {i} and read it with lakh and crore; internationally it is {u}, read with thousand and million.",
  "t2.place":"Commas mark the groups: Indian groups are 3 digits, then 2, 2 …; international groups are always 3. Here: {l} lakh = {c} crore = {mi} million.",
  "t3.place":"Ask: how many lakh make one million, and how many million make one crore? (10 and 10.)",
  "t4":"Our digits come from India: place value (a digit's value depends on its position) plus a symbol for zero, written about 1,500 years ago (Aryabhata, Brahmagupta).",
  "t5":"Older systems had no zero: Egyptians repeated a symbol for each power of 10; Romans used letters; Babylonians counted in 60s; the Maya counted in 20s.",
  "t1.cmp":"Compare {a} and {b}: first count the digits; more digits means bigger.",
  "t2.cmp":"Same number of digits, so compare from the left: the first digit that differs decides. {a} {s} {b}, a difference of {d}.",
  "t2.eq":"Every digit is the same, so the numbers are equal.",
  "t3.cmp":"Nearest neighbours: {a} is about {th} to the nearest thousand and about {lk} to the nearest lakh.",
  "t1.tally":"{n} tally marks = {q} groups of five and {r} more. Grouping in fives makes counting fast.",
  "t2.tally":"Tally marks are the oldest way to count: one stroke for each sheep, like counting on fingers or body parts. In Roman numerals {n} is {ro}.",
  "t3.tally":"Ask: why is a tally bad for writing 10,000? (Too many strokes: a place-value system needs only 5 digits.)",
  "t1.roman":"{n} in Roman numerals is {ro}. I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
  "t1.big":"{n} has no ordinary Roman numeral: the system stops at 3999 (MMMCMXCIX).",
  "t2.roman":"A smaller symbol before a bigger one is subtracted: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.",
  "t3.roman":"Ask: Roman numerals have no zero and no place value. Try adding CXLVII + LXXVIII without changing to our digits!",
  "t1.base":"In base {bs} each place is worth {bs} times the place to its right. {n} = ({dg}) in base {bs}.",
  "t2.base":"Base 60 lives on in clocks: {n} s = {h} h {mn} min {sc} s. Babylonians wrote it about 4,000 years ago.",
  "t3.base":"The Maya used base 20 (count fingers and toes): a dot is 1, a bar is 5 and a shell is zero.",
  "q1.place":"On the board: write {n} with Indian and international commas. How many lakh is it?",
  "s1.place":"Indian: put a comma after 3 digits from the right, then after every 2: {i}","s1.place2":"International: a comma after every 3 digits: {u}",
  "a1.place":"{i}, which is {l} lakh",
  "q1.cmp":"On the board: which is greater, {a} or {b}, and by how much?",
  "s1.cmp":"Count digits: {l1} and {l2}","s1.cmp2":"Equal lengths: compare digit by digit from the left","s1.eq":"All digits match",
  "q1.tally":"On the board: a shepherd made {n} tally marks in groups of five. How many full groups, and how many marks left over?",
  "s1.tally":"{q} full groups, {r} single marks","a1.tally":"{q} groups and {r} marks",
  "q1.roman":"On the board: write {n} in Roman numerals.","s1.big":"Roman numerals use M = 1000 as the largest symbol","s1.big2":"The largest ordinary Roman numeral is 3999",
  "q1.base":"On the board: write {n} in base {b}.","s1.base":"Divide by {b} again and again; the remainders are the digits",
  "q2":"A building says it was built in {r}. Which year is that?",
  "q3":"Write {n} using the Indian and the international place-value systems.",
  "q4":"A race took {s} seconds. Write it in hours, minutes and seconds (base 60).",
  "q5":"How many lakh make {k} million? How many crore is that?",
  "s5a":"1 million = 10,00,000 = 10 lakh","a5":"{l} lakh = {c} crore",
  "c.in":"Indian","c.us":"International","c.near":"nearest lakh:","c.more":"+ {k} more marks","c.hindu":"our digits","c.roman":"Roman","c.egypt":"Egyptian",
  "c.noroman":"Roman numerals stop at 3999","c.base":"base {b}","c.digits":"{n} digits",
  "u.roman":"{r} = {n}",
  "c.r1":"1 lakh = 1,00,000 = 100,000","c.r2":"10 lakh = 1 million","c.r3":"1 crore = 10 million","c.r4":"{l} lakh = {m} million",
  "sw.cmp1":"Two numbers: {n} and {m}. Which is bigger?",
  "sw.cmp2":"First count the <b>digits</b>: more digits means a bigger number. If the count is the same, compare digit by digit <b>from the left</b>.",
  "sw.cmpLen":"{n} has {dl} digits and {m} has {ml}, so {big} is bigger.",
  "sw.cmpEq":"Every digit is the same, so the two numbers are <b>equal</b>.",
  "sw.cmpBig":"Both have {dl} digits. The first digit that differs is {a} against {b}, so {n} is <b>bigger</b>.",
  "sw.cmpSmall":"Both have {dl} digits. The first digit that differs is {a} against {b}, so {n} is <b>smaller</b>.",
  "sw.diff":"The difference (bigger minus smaller): {big} − {small} = <b>{d}</b>.",
  "sw.round":"Rounded: {n} is about {th} to the nearest thousand, and {lk} to the nearest lakh (1 lakh = 1,00,000 = 100,000).",
  "sw.tryCmp":"Try it: change the second number by one digit and watch which digit decides.",
  "sw.tally1":"A shepherd makes one stroke for each sheep: {n} strokes in all.",
  "sw.tally2":"<b>Tally marks</b> are the oldest way to count. Every fifth stroke crosses the four before it, making easy <b>groups of five</b>.",
  "sw.tally3one":"{n} ÷ 5 = {q} group of five, with {r} left over: {q} × 5 + {r} = {n}.",
  "sw.tally3":"{n} ÷ 5 = {q} groups of five, with {r} left over: {q} × 5 + {r} = {n}.",
  "sw.tallyRo":"In Roman numerals (letters as numbers) {n} is {ro}.",
  "sw.tallyNoRo":"Roman numerals stop at 3,999, so this number has no ordinary Roman numeral.",
  "sw.tryTally":"Try it: make the number big and see why tallies are slow: our place-value digits need just a few symbols.",
  "sw.rom1":"Write {n} the Roman way, with letters as numbers.",
  "sw.rom2":"Roman letters: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. A smaller letter <b>before</b> a bigger one is taken away: IV = 4, IX = 9, XL = 40, XC = 90.",
  "sw.romParts":"Break it into parts: {parts} = {n}, so it is <b>{ro}</b>.",
  "sw.romImp":"<b>Impossible</b>: Roman numerals stop at 3,999 (MMMCMXCIX), so {n} has no ordinary Roman numeral.",
  "sw.rom4":"Romans had no zero and no place value, so sums were hard. Our digits, with zero, came from India.",
  "sw.tryRom":"Try it: set the number to 4, 9, 40 and 90 and watch the \"take away\" pairs appear.",
  "sw.base1":"Write {n} in <b>base {b}</b>: counting in groups of {b} instead of groups of 10.",
  "sw.base2":"In base {b}, each place is worth {b} times the place to its right (in base 10: ones, tens, hundreds).",
  "sw.base3":"{n} becomes ({dg}) in base {b}.",
  "sw.base3s":"{n} becomes ({dg}) in base {b} (each number between \";\" is one place).",
  "sw.baseCheck":"Check: {chk} = {n}.",
  "sw.base4":"Base 60 lives on in clocks: {n} seconds = {h} h {mi} min {s} s. The Maya counted in base 20 (fingers and toes).",
  "sw.tryBase":"Try it: change the base to 2 and see how many places the number needs.",
  "sw.cen1one":"A city has {ind} person, written the Indian way. Internationally it is {intl}.",
  "sw.cen1":"A city has {ind} people, written the Indian way. Internationally it is {intl}.",
  "sw.cen2":"<b>Place value</b>: a digit's worth depends on where it stands. Commas split the digits into groups so we can read big numbers.",
  "sw.cen3":"The Indian way groups 3 digits on the right, then 2 at a time (thousand, lakh, crore). The international way always groups 3 (thousand, million).",
  "sw.cenSmall":"{ind} is less than 1 lakh (100,000), so lakh, crore and million are not needed yet. 1 lakh = 100,000; 1 crore = 10,000,000 = 10 million.",
  "sw.cenBig":"So {ind} = {lakh} lakh = {crore} crore = {mil} million. 1 lakh = 100,000; 1 crore = 10,000,000 = 10 million.",
  "sw.tryCen":"Try it: add a zero to the number and watch the commas jump to new places in both ways."
 },
 es:{
  "name":"Sistemas de numeración: valor posicional y numerales",
  "fsub":"sistema indio: lakh, crore · internacional: mil, millón · romano, egipcio, base 60, base 20",
  "idea":"Un sistema posicional con cero escribe cualquier número con diez cifras; los sistemas antiguos repetían símbolos o usaban otras bases.",
  "p.n":"número n","p.m":"segundo número","p.b":"base",
  "ex.census":"🏙️ Población de una ciudad: lakh y crore","ex.compare":"📊 ¿Qué número es mayor?","ex.tally":"🐑 Marcas de conteo del pastor","ex.roman":"🏛️ Numerales romanos y egipcios","ex.clock":"⏱️ Base 60 y base 20",
  "v.in":"sistema indio","v.us":"sistema internacional","v.lakh":"en lakh","v.crore":"en crore","v.mil":"en millones","v.a":"primer número","v.b":"segundo número","v.cmp":"comparación","v.diff":"diferencia",
  "v.th":"millar más cercano","v.lk":"lakh más cercano","v.num":"número","v.groups":"grupos de cinco","v.roman":"numeral romano","v.eg":"símbolos egipcios","v.parts":"valor de cada parte","v.base":"base","v.digits":"cifras","v.hms":"como tiempo",
  "pl.in":"decenas de crore|crores|decenas de lakh|lakhs|decenas de mil|millares|centenas|decenas|unidades",
  "pl.us":"centenas de millón|decenas de millón|millones|centenas de mil|decenas de mil|millares|centenas|decenas|unidades",
  "t1.place":"En la India se escribe {i} y se lee con lakh y crore; en el sistema internacional es {u}, leído con miles y millones.",
  "t2.place":"Las comas marcan los grupos: en el sistema indio son 3 cifras y luego 2, 2…; en el internacional siempre 3. Aquí: {l} lakh = {c} crore = {mi} millones.",
  "t3.place":"Pregunta: ¿cuántos lakh forman un millón y cuántos millones forman un crore? (10 y 10.)",
  "t4":"Nuestras cifras vienen de la India: valor posicional (el valor de una cifra depende de su lugar) y un símbolo para el cero, hace unos 1500 años (Aryabhata, Brahmagupta).",
  "t5":"Los sistemas antiguos no tenían cero: los egipcios repetían un símbolo por cada potencia de 10; los romanos usaban letras; los babilonios contaban de 60 en 60; los mayas, de 20 en 20.",
  "t1.cmp":"Compara {a} y {b}: primero cuenta las cifras; más cifras significa mayor.",
  "t2.cmp":"Tienen las mismas cifras, así que compara desde la izquierda: decide la primera cifra distinta. {a} {s} {b}, con una diferencia de {d}.",
  "t2.eq":"Todas las cifras coinciden: los números son iguales.",
  "t3.cmp":"Vecinos más cercanos: {a} es unos {th} redondeado al millar y unos {lk} redondeado al lakh.",
  "t1.tally":"{n} marcas = {q} grupos de cinco y {r} más. Agrupar de cinco en cinco hace rápido el conteo.",
  "t2.tally":"Las marcas de conteo son la forma más antigua de contar: un trazo por oveja, como contar con los dedos o partes del cuerpo. En números romanos {n} es {ro}.",
  "t3.tally":"Pregunta: ¿por qué las marcas son malas para escribir 10 000? (Demasiados trazos: el sistema posicional solo necesita 5 cifras.)",
  "t1.roman":"{n} en números romanos es {ro}. I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
  "t1.big":"{n} no tiene numeral romano común: el sistema llega hasta 3999 (MMMCMXCIX).",
  "t2.roman":"Un símbolo menor antes de uno mayor se resta: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.",
  "t3.roman":"Pregunta: los números romanos no tienen cero ni valor posicional. ¡Intenta sumar CXLVII + LXXVIII sin pasar a nuestras cifras!",
  "t1.base":"En base {bs} cada lugar vale {bs} veces el lugar de su derecha. {n} = ({dg}) en base {bs}.",
  "t2.base":"La base 60 sigue en los relojes: {n} s = {h} h {mn} min {sc} s. Los babilonios la usaban hace unos 4000 años.",
  "t3.base":"Los mayas usaban base 20 (dedos de manos y pies): un punto es 1, una barra es 5 y una concha es cero.",
  "q1.place":"En la pizarra: escribe {n} con comas del sistema indio y del internacional. ¿Cuántos lakh son?",
  "s1.place":"Indio: coma tras 3 cifras desde la derecha y luego cada 2: {i}","s1.place2":"Internacional: coma cada 3 cifras: {u}",
  "a1.place":"{i}, es decir {l} lakh",
  "q1.cmp":"En la pizarra: ¿cuál es mayor, {a} o {b}, y por cuánto?",
  "s1.cmp":"Cuenta las cifras: {l1} y {l2}","s1.cmp2":"Misma cantidad de cifras: compara cifra a cifra desde la izquierda","s1.eq":"Todas las cifras coinciden",
  "q1.tally":"En la pizarra: un pastor hizo {n} marcas en grupos de cinco. ¿Cuántos grupos completos y cuántas marcas sueltas?",
  "s1.tally":"{q} grupos completos, {r} marcas sueltas","a1.tally":"{q} grupos y {r} marcas",
  "q1.roman":"En la pizarra: escribe {n} en números romanos.","s1.big":"El símbolo romano mayor es M = 1000","s1.big2":"El mayor numeral romano común es 3999",
  "q1.base":"En la pizarra: escribe {n} en base {b}.","s1.base":"Divide entre {b} una y otra vez; los restos son las cifras",
  "q2":"Un edificio dice que se construyó en {r}. ¿Qué año es?",
  "q3":"Escribe {n} con el sistema indio y con el internacional.",
  "q4":"Una carrera duró {s} segundos. Escríbelo en horas, minutos y segundos (base 60).",
  "q5":"¿Cuántos lakh forman {k} millones? ¿Cuántos crore son?",
  "s5a":"1 millón = 10,00,000 = 10 lakh","a5":"{l} lakh, es decir {c} crore",
  "c.in":"Indio","c.us":"Internacional","c.near":"lakh más cercano:","c.more":"+ {k} marcas más","c.hindu":"nuestras cifras","c.roman":"Romano","c.egypt":"Egipcio",
  "c.noroman":"Los romanos llegan a 3999","c.base":"en base {b}","c.digits":"{n} cifras",
  "u.roman":"{r} = {n}",
  "c.r1":"1 lakh = 1,00,000 = 100 000","c.r2":"10 lakh = 1 millón","c.r3":"1 crore = 10 millones","c.r4":"{l} lakh = {m} millones",
  "sw.cmp1":"Dos números: {n} y {m}. ¿Cuál es mayor?",
  "sw.cmp2":"Primero cuenta las <b>cifras</b>: más cifras significa un número mayor. Si tienen las mismas, compara cifra a cifra <b>desde la izquierda</b>.",
  "sw.cmpLen":"{n} tiene {dl} cifras y {m} tiene {ml}, así que {big} es mayor.",
  "sw.cmpEq":"Todas las cifras son iguales, así que los dos números son <b>iguales</b>.",
  "sw.cmpBig":"Los dos tienen {dl} cifras. La primera cifra distinta es {a} frente a {b}, así que {n} es <b>mayor</b>.",
  "sw.cmpSmall":"Los dos tienen {dl} cifras. La primera cifra distinta es {a} frente a {b}, así que {n} es <b>menor</b>.",
  "sw.diff":"La diferencia (mayor menos menor): {big} − {small} = <b>{d}</b>.",
  "sw.round":"Redondeado: {n} es unos {th} al millar más cercano y {lk} al lakh más cercano (1 lakh = 1,00,000 = 100,000).",
  "sw.tryCmp":"Pruébalo: cambia una cifra del segundo número y mira qué cifra decide.",
  "sw.tally1":"Un pastor hace una raya por cada oveja: {n} rayas en total.",
  "sw.tally2":"Las <b>marcas de conteo</b> son la forma más antigua de contar. Cada quinta raya cruza las cuatro anteriores y forma <b>grupos de cinco</b> fáciles de ver.",
  "sw.tally3one":"{n} ÷ 5 = {q} grupo de cinco y sobran {r}: {q} × 5 + {r} = {n}.",
  "sw.tally3":"{n} ÷ 5 = {q} grupos de cinco y sobran {r}: {q} × 5 + {r} = {n}.",
  "sw.tallyRo":"En números romanos (letras como números) {n} es {ro}.",
  "sw.tallyNoRo":"Los números romanos llegan solo hasta 3,999, así que este número no tiene un número romano normal.",
  "sw.tryTally":"Pruébalo: haz el número grande y verás por qué las marcas son lentas: nuestras cifras con valor posicional necesitan pocos símbolos.",
  "sw.rom1":"Escribe {n} a la manera romana, con letras como números.",
  "sw.rom2":"Letras romanas: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Una letra menor <b>delante</b> de una mayor se resta: IV = 4, IX = 9, XL = 40, XC = 90.",
  "sw.romParts":"Divídelo en partes: {parts} = {n}, así que es <b>{ro}</b>.",
  "sw.romImp":"<b>Imposible</b>: los números romanos llegan solo hasta 3,999 (MMMCMXCIX), así que {n} no tiene un número romano normal.",
  "sw.rom4":"Los romanos no tenían cero ni valor posicional, así que las cuentas eran difíciles. Nuestras cifras, con el cero, vinieron de la India.",
  "sw.tryRom":"Pruébalo: pon el número en 4, 9, 40 y 90 y mira cómo aparecen las parejas que «restan».",
  "sw.base1":"Escribe {n} en <b>base {b}</b>: contando en grupos de {b} en vez de grupos de 10.",
  "sw.base2":"En base {b}, cada posición vale {b} veces la posición de su derecha (en base 10: unidades, decenas, centenas).",
  "sw.base3":"{n} se escribe ({dg}) en base {b}.",
  "sw.base3s":"{n} se escribe ({dg}) en base {b} (cada número entre \";\" es una posición).",
  "sw.baseCheck":"Comprueba: {chk} = {n}.",
  "sw.base4":"La base 60 sigue viva en los relojes: {n} segundos = {h} h {mi} min {s} s. Los mayas contaban en base 20 (dedos de manos y pies).",
  "sw.tryBase":"Pruébalo: cambia la base a 2 y mira cuántas posiciones necesita el número.",
  "sw.cen1one":"Una ciudad tiene {ind} habitante, escrito a la manera india. A la manera internacional es {intl}.",
  "sw.cen1":"Una ciudad tiene {ind} habitantes, escrito a la manera india. A la manera internacional es {intl}.",
  "sw.cen2":"<b>Valor posicional</b>: lo que vale una cifra depende de dónde está. Las comas separan las cifras en grupos para poder leer números grandes.",
  "sw.cen3":"La manera india agrupa 3 cifras a la derecha y luego de 2 en 2 (mil, lakh, crore). La manera internacional siempre agrupa de 3 en 3 (mil, millón).",
  "sw.cenSmall":"{ind} es menos de 1 lakh (100,000), así que todavía no hacen falta lakh, crore ni millón. 1 lakh = 100,000; 1 crore = 10,000,000 = 10 millones.",
  "sw.cenBig":"Así que {ind} = {lakh} lakh = {crore} crore = {mil} millones. 1 lakh = 100,000; 1 crore = 10,000,000 = 10 millones.",
  "sw.tryCen":"Pruébalo: añade un cero al número y mira cómo las comas saltan a nuevos sitios en las dos maneras."
 },
 hi:{
  "name":"संख्या पद्धतियाँ: स्थानीय मान और अंक",
  "fsub":"भारतीय पद्धति: लाख, करोड़ · अंतर्राष्ट्रीय: हज़ार, मिलियन · रोमन, मिस्री, आधार 60, आधार 20",
  "idea":"शून्य वाली स्थानीय मान पद्धति दस अंकों से कोई भी संख्या लिख देती है; पुरानी पद्धतियाँ चिह्न दोहराती थीं या दूसरे आधार लेती थीं।",
  "p.n":"संख्या n","p.m":"दूसरी संख्या","p.b":"आधार",
  "ex.census":"🏙️ शहर की जनसंख्या: लाख और करोड़","ex.compare":"📊 कौन-सी संख्या बड़ी है?","ex.tally":"🐑 चरवाहे के मिलान चिह्न","ex.roman":"🏛️ रोमन और मिस्री अंक","ex.clock":"⏱️ आधार 60 और आधार 20",
  "v.in":"भारतीय पद्धति","v.us":"अंतर्राष्ट्रीय पद्धति","v.lakh":"लाख में","v.crore":"करोड़ में","v.mil":"मिलियन में","v.a":"पहली संख्या","v.b":"दूसरी संख्या","v.cmp":"तुलना","v.diff":"अंतर",
  "v.th":"निकटतम हज़ार","v.lk":"निकटतम लाख","v.num":"संख्या","v.groups":"पाँच के समूह","v.roman":"रोमन अंक","v.eg":"मिस्री चिह्न","v.parts":"हर भाग का मान","v.base":"आधार","v.digits":"अंक","v.hms":"समय के रूप में",
  "pl.in":"दस करोड़|करोड़|दस लाख|लाख|दस हज़ार|हज़ार|सैकड़ा|दहाई|इकाई",
  "pl.us":"सौ मिलियन|दस मिलियन|मिलियन|सौ हज़ार|दस हज़ार|हज़ार|सैकड़ा|दहाई|इकाई",
  "t1.place":"भारत में हम {i} लिखते हैं और लाख-करोड़ में पढ़ते हैं; अंतर्राष्ट्रीय पद्धति में यह {u} है, जिसे हज़ार और मिलियन में पढ़ते हैं।",
  "t2.place":"अल्पविराम समूह दिखाते हैं: भारतीय समूह पहले 3 अंक, फिर 2, 2 …; अंतर्राष्ट्रीय समूह हमेशा 3 अंक। यहाँ: {l} लाख = {c} करोड़ = {mi} मिलियन।",
  "t3.place":"पूछिए: एक मिलियन में कितने लाख, और एक करोड़ में कितने मिलियन? (10 और 10।)",
  "t4":"हमारे अंक भारत से आए: स्थानीय मान (अंक का मान उसके स्थान पर निर्भर) और शून्य का चिह्न, लगभग 1500 वर्ष पहले (आर्यभट, ब्रह्मगुप्त)।",
  "t5":"पुरानी पद्धतियों में शून्य नहीं था: मिस्री 10 की हर घात का चिह्न दोहराते थे; रोमन अक्षर लेते थे; बेबीलोनी 60-60 में और माया लोग 20-20 में गिनते थे।",
  "t1.cmp":"{a} और {b} की तुलना: पहले अंक गिनिए; अधिक अंक मतलब बड़ी संख्या।",
  "t2.cmp":"अंकों की संख्या समान है, इसलिए बाएँ से तुलना कीजिए: पहला अलग अंक फ़ैसला करता है। {a} {s} {b}, अंतर {d}।",
  "t2.eq":"हर अंक समान है, इसलिए संख्याएँ बराबर हैं।",
  "t3.cmp":"निकटतम पड़ोसी: {a} निकटतम हज़ार तक लगभग {th} और निकटतम लाख तक लगभग {lk} है।",
  "t1.tally":"{n} मिलान चिह्न = पाँच के {q} समूह और {r} और। पाँच-पाँच के समूह से गिनती तेज़ होती है।",
  "t2.tally":"मिलान चिह्न गिनने का सबसे पुराना तरीका है: हर भेड़ के लिए एक रेखा, जैसे उँगलियों या शरीर के अंगों पर गिनना। रोमन अंकों में {n} = {ro}।",
  "t3.tally":"पूछिए: 10,000 लिखने के लिए मिलान चिह्न अच्छे क्यों नहीं? (बहुत सारी रेखाएँ: स्थानीय मान पद्धति में केवल 5 अंक चाहिए।)",
  "t1.roman":"रोमन अंकों में {n} = {ro}। I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000।",
  "t1.big":"{n} का सामान्य रोमन अंक नहीं होता: पद्धति 3999 (M⁠M⁠M⁠C⁠M⁠X⁠C⁠I⁠X) पर रुकती है।",
  "t2.roman":"बड़े चिह्न से पहले छोटा चिह्न घटाया जाता है: I⁠V = 4, I⁠X = 9, X⁠L = 40, X⁠C = 90, C⁠D = 400, C⁠M = 900।",
  "t3.roman":"पूछिए: रोमन अंकों में न शून्य है, न स्थानीय मान। हमारे अंकों में बदले बिना C⁠X⁠L⁠V⁠I⁠I + L⁠X⁠X⁠V⁠I⁠I⁠I जोड़कर देखिए!",
  "t1.base":"आधार {bs} में हर स्थान अपने दाएँ स्थान का {bs} गुना होता है। {n} = आधार {bs} में ({dg})।",
  "t2.base":"आधार 60 आज भी घड़ी में है: {n} s = {h} h {mn} m⁠i⁠n {sc} s। बेबीलोनी लोग इसे लगभग 4000 वर्ष पहले लिखते थे।",
  "t3.base":"माया लोग आधार 20 लेते थे (हाथ-पैर की उँगलियाँ): बिंदु = 1, डंडा = 5 और सीप = शून्य।",
  "q1.place":"बोर्ड पर: {n} को भारतीय और अंतर्राष्ट्रीय अल्पविराम से लिखिए। यह कितने लाख है?",
  "s1.place":"भारतीय: दाएँ से 3 अंकों के बाद अल्पविराम, फिर हर 2 के बाद: {i}","s1.place2":"अंतर्राष्ट्रीय: हर 3 अंकों के बाद अल्पविराम: {u}",
  "a1.place":"{i}, यानी {l} लाख",
  "q1.cmp":"बोर्ड पर: {a} और {b} में कौन बड़ा है, और कितना?",
  "s1.cmp":"अंक गिनिए: {l1} और {l2}","s1.cmp2":"अंक बराबर: बाएँ से एक-एक अंक की तुलना कीजिए","s1.eq":"सभी अंक समान हैं",
  "q1.tally":"बोर्ड पर: एक चरवाहे ने पाँच-पाँच के समूहों में {n} मिलान चिह्न बनाए। कितने पूरे समूह और कितने चिह्न बचे?",
  "s1.tally":"{q} पूरे समूह, {r} अकेले चिह्न","a1.tally":"{q} समूह और {r} चिह्न",
  "q1.roman":"बोर्ड पर: {n} को रोमन अंकों में लिखिए।","s1.big":"रोमन अंकों का सबसे बड़ा चिह्न M = 1000 है","s1.big2":"सबसे बड़ा सामान्य रोमन अंक 3999 है",
  "q1.base":"बोर्ड पर: {n} को आधार {b} में लिखिए।","s1.base":"बार-बार {b} से भाग दीजिए; शेषफल ही अंक हैं",
  "q2":"एक इमारत पर लिखा है कि वह {r} में बनी। वह कौन-सा वर्ष है?",
  "q3":"{n} को भारतीय और अंतर्राष्ट्रीय स्थानीय मान पद्धति में लिखिए।",
  "q4":"एक दौड़ {s} सेकंड चली। इसे घंटे, मिनट और सेकंड (आधार 60) में लिखिए।",
  "q5":"{k} मिलियन में कितने लाख होते हैं? यह कितने करोड़ है?",
  "s5a":"1 मिलियन = 10,00,000 = 10 लाख","a5":"{l} लाख = {c} करोड़",
  "c.in":"भारतीय","c.us":"अंतर्राष्ट्रीय","c.near":"निकटतम लाख:","c.more":"+ {k} और चिह्न","c.hindu":"हमारे अंक","c.roman":"रोमन","c.egypt":"मिस्री",
  "c.noroman":"रोमन अंक 3999 तक ही","c.base":"आधार {b}","c.digits":"{n} अंक",
  "u.roman":"{r} = {n}",
  "c.r1":"1 लाख = 1,00,000 = 100 हज़ार","c.r2":"10 लाख = 1 मिलियन","c.r3":"1 करोड़ = 10 मिलियन","c.r4":"{l} लाख = {m} मिलियन",
  "sw.cmp1":"दो संख्याएँ: {n} और {m}। कौन-सी बड़ी है?",
  "sw.cmp2":"पहले <b>अंक</b> गिनिए: ज़्यादा अंक मतलब बड़ी संख्या। अगर अंक बराबर हों, तो <b>बाईं ओर से</b> एक-एक अंक की तुलना कीजिए।",
  "sw.cmpLen":"{n} में {dl} अंक हैं और {m} में {ml}, इसलिए {big} बड़ी है।",
  "sw.cmpEq":"हर अंक एक जैसा है, इसलिए दोनों संख्याएँ <b>बराबर</b> हैं।",
  "sw.cmpBig":"दोनों में {dl} अंक हैं। पहला अलग अंक {a} बनाम {b} है, इसलिए {n} <b>बड़ी</b> है।",
  "sw.cmpSmall":"दोनों में {dl} अंक हैं। पहला अलग अंक {a} बनाम {b} है, इसलिए {n} <b>छोटी</b> है।",
  "sw.diff":"अंतर (बड़ी घटा छोटी): {big} − {small} = <b>{d}</b>।",
  "sw.round":"पूर्णांकन: {n} निकटतम हज़ार तक लगभग {th} है, और निकटतम लाख तक {lk} (1 लाख = 1,00,000 = 100,000)।",
  "sw.tryCmp":"करके देखिए: दूसरी संख्या का एक अंक बदलिए और देखिए कि कौन-सा अंक फ़ैसला करता है।",
  "sw.tally1":"एक चरवाहा हर भेड़ के लिए एक लकीर खींचता है: कुल {n} लकीरें।",
  "sw.tally2":"<b>मिलान चिह्न</b> गिनने का सबसे पुराना तरीका है। हर पाँचवीं लकीर पहले की चार को काटती है, जिससे पाँच-पाँच के आसान <b>समूह</b> बनते हैं।",
  "sw.tally3one":"{n} ÷ 5 = पाँच का {q} समूह, और {r} बचे: {q} × 5 + {r} = {n}।",
  "sw.tally3":"{n} ÷ 5 = पाँच के {q} समूह, और {r} बचे: {q} × 5 + {r} = {n}।",
  "sw.tallyRo":"रोमन अंकों में (अक्षर संख्याओं की तरह) {n} = {ro}।",
  "sw.tallyNoRo":"रोमन अंक 3,999 पर रुक जाते हैं, इसलिए इस संख्या का कोई सामान्य रोमन अंक नहीं है।",
  "sw.tryTally":"करके देखिए: संख्या बड़ी कीजिए और देखिए कि मिलान चिह्न धीमे क्यों हैं: हमारे स्थानीय मान वाले अंकों को बस कुछ ही चिह्न चाहिए।",
  "sw.rom1":"{n} को रोमन तरीके से लिखिए, अक्षरों को संख्याओं की तरह।",
  "sw.rom2":"रोमन अक्षर: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000। बड़े अक्षर से <b>पहले</b> आया छोटा अक्षर घटाया जाता है: IV = 4, IX = 9, XL = 40, XC = 90।",
  "sw.romParts":"इसे भागों में तोड़िए: {parts} = {n}, इसलिए यह <b>{ro}</b> है।",
  "sw.romImp":"<b>असंभव</b>: रोमन अंक 3,999 (MMMCMXCIX) पर रुक जाते हैं, इसलिए {n} का कोई सामान्य रोमन अंक नहीं है।",
  "sw.rom4":"रोमन लोगों के पास न शून्य था, न स्थानीय मान, इसलिए हिसाब कठिन था। शून्य वाले हमारे अंक भारत से आए।",
  "sw.tryRom":"करके देखिए: संख्या 4, 9, 40 और 90 कीजिए और \"घटाने\" वाले जोड़े बनते देखिए।",
  "sw.base1":"{n} को <b>आधार {b}</b> में लिखिए: 10 के समूहों की जगह {b} के समूहों में गिनना।",
  "sw.base2":"आधार {b} में हर स्थान अपने दाईं ओर वाले स्थान का {b} गुना होता है (आधार 10 में: इकाई, दहाई, सैकड़ा)।",
  "sw.base3":"आधार {b} में {n} बन जाता है ({dg})।",
  "sw.base3s":"आधार {b} में {n} बन जाता है ({dg}) (\";\" के बीच की हर संख्या एक स्थान है)।",
  "sw.baseCheck":"जाँच: {chk} = {n}।",
  "sw.base4":"आधार 60 घड़ियों में आज भी है: {n} सेकंड = {h} h {mi} min {s} s। माया लोग आधार 20 में गिनते थे (हाथ-पैर की उँगलियाँ)।",
  "sw.tryBase":"करके देखिए: आधार को 2 कीजिए और देखिए कि संख्या को कितने स्थान चाहिए।",
  "sw.cen1one":"एक शहर में {ind} व्यक्ति है, भारतीय तरीके से लिखा। अंतर्राष्ट्रीय तरीके से यह {intl} है।",
  "sw.cen1":"एक शहर में {ind} लोग हैं, भारतीय तरीके से लिखा। अंतर्राष्ट्रीय तरीके से यह {intl} है।",
  "sw.cen2":"<b>स्थानीय मान</b>: किसी अंक का मान इस पर निर्भर है कि वह कहाँ खड़ा है। अल्पविराम अंकों को समूहों में बाँटते हैं ताकि हम बड़ी संख्याएँ पढ़ सकें।",
  "sw.cen3":"भारतीय तरीका दाईं ओर 3 अंकों का समूह बनाता है, फिर 2-2 का (हज़ार, लाख, करोड़)। अंतर्राष्ट्रीय तरीका हमेशा 3-3 का समूह बनाता है (हज़ार, मिलियन)।",
  "sw.cenSmall":"{ind} 1 लाख (100,000) से कम है, इसलिए अभी लाख, करोड़ और मिलियन की ज़रूरत नहीं। 1 लाख = 100,000; 1 करोड़ = 10,000,000 = 10 मिलियन।",
  "sw.cenBig":"तो {ind} = {lakh} लाख = {crore} करोड़ = {mil} मिलियन। 1 लाख = 100,000; 1 करोड़ = 10,000,000 = 10 मिलियन।",
  "sw.tryCen":"करके देखिए: संख्या में एक शून्य जोड़िए और दोनों तरीकों में अल्पविरामों को नई जगह कूदते देखिए।"
 },
 te:{
  "name":"సంఖ్యా పద్ధతులు: స్థాన విలువ, అంకెలు",
  "fsub":"భారతీయ పద్ధతి: లక్ష, కోటి · అంతర్జాతీయ: వేయి, మిలియన్ · రోమన్, ఈజిప్టు, ఆధారం 60, ఆధారం 20",
  "idea":"సున్నా ఉన్న స్థాన విలువ పద్ధతి పది అంకెలతో ఏ సంఖ్యనైనా రాస్తుంది; పాత పద్ధతులు గుర్తులను పునరావృతం చేసేవి లేదా వేరే ఆధారాలు వాడేవి.",
  "p.n":"సంఖ్య n","p.m":"రెండో సంఖ్య","p.b":"ఆధారం",
  "ex.census":"🏙️ నగర జనాభా: లక్షలు, కోట్లు","ex.compare":"📊 ఏ సంఖ్య పెద్దది?","ex.tally":"🐑 గొర్రెల కాపరి గీత గుర్తులు","ex.roman":"🏛️ రోమన్, ఈజిప్టు అంకెలు","ex.clock":"⏱️ ఆధారం 60, ఆధారం 20",
  "v.in":"భారతీయ పద్ధతి","v.us":"అంతర్జాతీయ పద్ధతి","v.lakh":"లక్షలలో","v.crore":"కోట్లలో","v.mil":"మిలియన్లలో","v.a":"మొదటి సంఖ్య","v.b":"రెండో సంఖ్య","v.cmp":"పోలిక","v.diff":"తేడా",
  "v.th":"సమీప వేయి","v.lk":"సమీప లక్ష","v.num":"సంఖ్య","v.groups":"ఐదేసి గుంపులు","v.roman":"రోమన్ అంకె","v.eg":"ఈజిప్టు గుర్తులు","v.parts":"ప్రతి భాగం విలువ","v.base":"ఆధారం","v.digits":"అంకెలు","v.hms":"సమయంగా",
  "pl.in":"పది కోట్లు|కోట్లు|పది లక్షలు|లక్షలు|పదివేలు|వేలు|వందలు|పదులు|ఒకట్లు",
  "pl.us":"వంద మిలియన్లు|పది మిలియన్లు|మిలియన్లు|లక్షలు|పదివేలు|వేలు|వందలు|పదులు|ఒకట్లు",
  "t1.place":"భారతదేశంలో మనం {i} అని రాసి లక్షలు, కోట్లతో చదువుతాం; అంతర్జాతీయంగా ఇది {u}, వేలు, మిలియన్లతో చదువుతారు.",
  "t2.place":"కామాలు గుంపులను చూపుతాయి: భారతీయ గుంపులు ముందు 3 అంకెలు, తర్వాత 2, 2 …; అంతర్జాతీయ గుంపులు ఎప్పుడూ 3. ఇక్కడ: {l} లక్షలు = {c} కోట్లు = {mi} మిలియన్లు.",
  "t3.place":"అడగండి: ఒక మిలియన్‌లో ఎన్ని లక్షలు, ఒక కోటిలో ఎన్ని మిలియన్లు? (10, 10.)",
  "t4":"మన అంకెలు భారతదేశం నుండి వచ్చాయి: స్థాన విలువ (అంకె విలువ దాని స్థానంపై ఆధారపడుతుంది), సున్నాకు గుర్తు, సుమారు 1500 ఏళ్ల క్రితం (ఆర్యభట, బ్రహ్మగుప్త).",
  "t5":"పాత పద్ధతుల్లో సున్నా లేదు: ఈజిప్షియన్లు 10 యొక్క ప్రతి ఘాతానికి ఒక గుర్తును పునరావృతం చేశారు; రోమన్లు అక్షరాలు వాడారు; బాబిలోనియన్లు 60లలో, మాయన్లు 20లలో లెక్కించారు.",
  "t1.cmp":"{a}, {b} లను పోల్చండి: ముందు అంకెలను లెక్కించండి; ఎక్కువ అంకెలు అంటే పెద్ద సంఖ్య.",
  "t2.cmp":"అంకెల సంఖ్య సమానం, కాబట్టి ఎడమ నుండి పోల్చండి: మొదట వేరుగా ఉన్న అంకె నిర్ణయిస్తుంది. {a} {s} {b}, తేడా {d}.",
  "t2.eq":"ప్రతి అంకె ఒకటే, కాబట్టి సంఖ్యలు సమానం.",
  "t3.cmp":"సమీప పొరుగులు: {a} సమీప వేయికి సుమారు {th}, సమీప లక్షకు సుమారు {lk}.",
  "t1.tally":"{n} గీత గుర్తులు = ఐదేసి {q} గుంపులు, ఇంకా {r}. ఐదేసిగా గుంపులు చేస్తే లెక్కింపు వేగంగా అవుతుంది.",
  "t2.tally":"గీత గుర్తులు లెక్కించే అతి పాత పద్ధతి: ప్రతి గొర్రెకు ఒక గీత, వేళ్లపై లేదా శరీర భాగాలపై లెక్కించినట్లు. రోమన్ అంకెల్లో {n} = {ro}.",
  "t3.tally":"అడగండి: 10,000 రాయడానికి గీత గుర్తులు ఎందుకు బాగోవు? (చాలా గీతలు: స్థాన విలువ పద్ధతికి 5 అంకెలు చాలు.)",
  "t1.roman":"రోమన్ అంకెల్లో {n} = {ro}. I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
  "t1.big":"{n} కు సాధారణ రోమన్ అంకె లేదు: పద్ధతి 3999 (M⁠M⁠M⁠C⁠M⁠X⁠C⁠I⁠X) వద్ద ఆగుతుంది.",
  "t2.roman":"పెద్ద గుర్తుకు ముందు చిన్న గుర్తు ఉంటే తీసివేస్తారు: I⁠V = 4, I⁠X = 9, X⁠L = 40, X⁠C = 90, C⁠D = 400, C⁠M = 900.",
  "t3.roman":"అడగండి: రోమన్ అంకెల్లో సున్నా, స్థాన విలువ లేవు. మన అంకెల్లోకి మార్చకుండా C⁠X⁠L⁠V⁠I⁠I + L⁠X⁠X⁠V⁠I⁠I⁠I కూడి చూడండి!",
  "t1.base":"ఆధారం {bs} లో ప్రతి స్థానం దాని కుడి స్థానానికి {bs} రెట్లు. {n} = ఆధారం {bs} లో ({dg}).",
  "t2.base":"ఆధారం 60 ఇప్పటికీ గడియారాల్లో ఉంది: {n} s = {h} h {mn} m⁠i⁠n {sc} s. బాబిలోనియన్లు దీనిని సుమారు 4000 ఏళ్ల క్రితం రాశారు.",
  "t3.base":"మాయన్లు ఆధారం 20 వాడారు (చేతి, కాలి వేళ్లు): చుక్క = 1, గీత = 5, గవ్వ = సున్నా.",
  "q1.place":"బోర్డుపై: {n} ను భారతీయ, అంతర్జాతీయ కామాలతో రాయండి. ఇది ఎన్ని లక్షలు?",
  "s1.place":"భారతీయ: కుడి నుండి 3 అంకెల తర్వాత కామా, తర్వాత ప్రతి 2 కి: {i}","s1.place2":"అంతర్జాతీయ: ప్రతి 3 అంకెలకు కామా: {u}",
  "a1.place":"{i}, అంటే {l} లక్షలు",
  "q1.cmp":"బోర్డుపై: {a}, {b} లలో ఏది పెద్దది, ఎంత ఎక్కువ?",
  "s1.cmp":"అంకెలు లెక్కించండి: {l1}, {l2}","s1.cmp2":"అంకెల సంఖ్య సమానం: ఎడమ నుండి ఒక్కో అంకె పోల్చండి","s1.eq":"అన్ని అంకెలు ఒకటే",
  "q1.tally":"బోర్డుపై: ఒక కాపరి ఐదేసి గుంపులుగా {n} గీత గుర్తులు వేశాడు. ఎన్ని పూర్తి గుంపులు, ఎన్ని గుర్తులు మిగిలాయి?",
  "s1.tally":"{q} పూర్తి గుంపులు, {r} ఒంటరి గీతలు","a1.tally":"{q} గుంపులు, {r} గీతలు",
  "q1.roman":"బోర్డుపై: {n} ను రోమన్ అంకెల్లో రాయండి.","s1.big":"రోమన్ అంకెల్లో అతిపెద్ద గుర్తు M = 1000","s1.big2":"అతిపెద్ద సాధారణ రోమన్ అంకె 3999",
  "q1.base":"బోర్డుపై: {n} ను ఆధారం {b} లో రాయండి.","s1.base":"మళ్లీ మళ్లీ {b} తో భాగించండి; శేషాలే అంకెలు",
  "q2":"ఒక భవనంపై అది {r} లో కట్టినట్లు ఉంది. అది ఏ సంవత్సరం?",
  "q3":"{n} ను భారతీయ, అంతర్జాతీయ స్థాన విలువ పద్ధతుల్లో రాయండి.",
  "q4":"ఒక పరుగు పందెం {s} సెకన్లు పట్టింది. దానిని గంటలు, నిమిషాలు, సెకన్లలో (ఆధారం 60) రాయండి.",
  "q5":"{k} మిలియన్లలో ఎన్ని లక్షలు? అది ఎన్ని కోట్లు?",
  "s5a":"1 మిలియన్ = 10,00,000 = 10 లక్షలు","a5":"{l} లక్షలు = {c} కోట్లు",
  "c.in":"భారతీయ","c.us":"అంతర్జాతీయ","c.near":"సమీప లక్ష:","c.more":"+ ఇంకా {k} గీతలు","c.hindu":"మన అంకెలు","c.roman":"రోమన్","c.egypt":"ఈజిప్టు",
  "c.noroman":"రోమన్ అంకెలు 3999 వరకే","c.base":"ఆధారం {b}","c.digits":"{n} అంకెలు",
  "u.roman":"{r} = {n}",
  "c.r1":"1 లక్ష = 1,00,000 = 100 వేలు","c.r2":"10 లక్షలు = 1 మిలియన్","c.r3":"1 కోటి = 10 మిలియన్లు","c.r4":"{l} లక్షలు = {m} మిలియన్లు",
  "sw.cmp1":"రెండు సంఖ్యలు: {n}, {m}. ఏది పెద్దది?",
  "sw.cmp2":"ముందు <b>అంకెలను</b> లెక్కించండి: ఎక్కువ అంకెలు అంటే పెద్ద సంఖ్య. అంకెల సంఖ్య సమానమైతే, <b>ఎడమ నుంచి</b> ఒక్కో అంకెను పోల్చండి.",
  "sw.cmpLen":"{n} అనే సంఖ్యలో అంకెలు {dl}, {m} అనే సంఖ్యలో అంకెలు {ml}; కాబట్టి {big} పెద్దది.",
  "sw.cmpEq":"ప్రతి అంకె ఒకటే, కాబట్టి రెండు సంఖ్యలూ <b>సమానం</b>.",
  "sw.cmpBig":"రెండింటిలోనూ అంకెలు {dl}. మొదటగా తేడా వచ్చే అంకెలు {a}, {b}; కాబట్టి {n} <b>పెద్దది</b>.",
  "sw.cmpSmall":"రెండింటిలోనూ అంకెలు {dl}. మొదటగా తేడా వచ్చే అంకెలు {a}, {b}; కాబట్టి {n} <b>చిన్నది</b>.",
  "sw.diff":"తేడా (పెద్దది తీసివేత చిన్నది): {big} − {small} = <b>{d}</b>.",
  "sw.round":"సన్నిహితంగా: దగ్గరి వేలకు {n} సుమారు {th}, దగ్గరి లక్షకు {lk} (1 లక్ష = 1,00,000 = 100,000).",
  "sw.tryCmp":"ప్రయత్నించండి: రెండో సంఖ్యలో ఒక అంకెను మార్చి, ఏ అంకె నిర్ణయిస్తుందో చూడండి.",
  "sw.tally1":"ఒక గొర్రెల కాపరి ప్రతి గొర్రెకు ఒక గీత గీస్తాడు: మొత్తం గీతలు {n}.",
  "sw.tally2":"<b>గీతల లెక్క</b> లెక్కపెట్టడానికి అతి పాత పద్ధతి. ప్రతి ఐదో గీత ముందున్న నాలుగింటినీ అడ్డంగా కొడుతుంది, దాంతో సులభంగా కనిపించే <b>ఐదేసి గుంపులు</b> ఏర్పడతాయి.",
  "sw.tally3one":"{n} ÷ 5 = ఐదేసి గుంపులు {q}, మిగిలినవి {r}: {q} × 5 + {r} = {n}.",
  "sw.tally3":"{n} ÷ 5 = ఐదేసి గుంపులు {q}, మిగిలినవి {r}: {q} × 5 + {r} = {n}.",
  "sw.tallyRo":"రోమన్ సంఖ్యల్లో (అక్షరాలే సంఖ్యలు) {n} = {ro}.",
  "sw.tallyNoRo":"రోమన్ సంఖ్యలు 3,999 వద్ద ఆగిపోతాయి, కాబట్టి ఈ సంఖ్యకు సాధారణ రోమన్ రూపం లేదు.",
  "sw.tryTally":"ప్రయత్నించండి: సంఖ్యను పెద్దది చేసి, గీతల లెక్క ఎందుకు నెమ్మదో చూడండి: మన స్థాన విలువ అంకెలకు కొన్ని గుర్తులే చాలు.",
  "sw.rom1":"{n} అనే సంఖ్యను రోమన్ పద్ధతిలో, అక్షరాలను సంఖ్యలుగా వాడి రాయండి.",
  "sw.rom2":"రోమన్ అక్షరాలు: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. పెద్ద అక్షరం <b>ముందు</b> వచ్చే చిన్న అక్షరాన్ని తీసివేస్తారు: IV = 4, IX = 9, XL = 40, XC = 90.",
  "sw.romParts":"భాగాలుగా విడగొట్టండి: {parts} = {n}, కాబట్టి ఇది <b>{ro}</b>.",
  "sw.romImp":"<b>అసాధ్యం</b>: రోమన్ సంఖ్యలు 3,999 (MMMCMXCIX) వద్ద ఆగిపోతాయి, కాబట్టి {n} అనే సంఖ్యకు సాధారణ రోమన్ రూపం లేదు.",
  "sw.rom4":"రోమన్లకు సున్నా గానీ, స్థాన విలువ గానీ లేవు, కాబట్టి లెక్కలు కష్టంగా ఉండేవి. సున్నాతో కూడిన మన అంకెలు భారతదేశం నుంచి వచ్చాయి.",
  "sw.tryRom":"ప్రయత్నించండి: సంఖ్యను 4, 9, 40, 90 చేసి \"తీసివేత\" జతలు కనిపించడం చూడండి.",
  "sw.base1":"{n} అనే సంఖ్యను <b>ఆధారం {b}</b> పద్ధతిలో రాయండి: 10 గుంపుల బదులు {b} గుంపులుగా లెక్కించడం.",
  "sw.base2":"ఆధారం {b} పద్ధతిలో ప్రతి స్థానం దాని కుడి వైపు స్థానానికి {b} రెట్లు విలువ (ఆధారం 10 లో: ఒకట్లు, పదులు, వందలు).",
  "sw.base3":"ఆధారం {b} పద్ధతిలో {n} అనే సంఖ్య ({dg}) అవుతుంది.",
  "sw.base3s":"ఆధారం {b} పద్ధతిలో {n} అనే సంఖ్య ({dg}) అవుతుంది (\";\" మధ్య ఉన్న ప్రతి సంఖ్య ఒక స్థానం).",
  "sw.baseCheck":"సరిచూడండి: {chk} = {n}.",
  "sw.base4":"ఆధారం 60 గడియారాల్లో ఇంకా బతికే ఉంది: {n} సెకన్లు = {h} h {mi} min {s} s. మాయన్లు ఆధారం 20 లో లెక్కించారు (చేతి, కాలి వేళ్లు).",
  "sw.tryBase":"ప్రయత్నించండి: ఆధారాన్ని 2 చేసి, సంఖ్యకు ఎన్ని స్థానాలు కావాలో చూడండి.",
  "sw.cen1one":"ఒక నగర జనాభా భారతీయ పద్ధతిలో {ind}. అంతర్జాతీయ పద్ధతిలో ఇది {intl}.",
  "sw.cen1":"ఒక నగర జనాభా భారతీయ పద్ధతిలో {ind}. అంతర్జాతీయ పద్ధతిలో ఇది {intl}.",
  "sw.cen2":"<b>స్థాన విలువ</b>: ఒక అంకె విలువ అది ఎక్కడ ఉందో దానిపై ఆధారపడుతుంది. పెద్ద సంఖ్యలు చదవడానికి కామాలు అంకెలను గుంపులుగా విడదీస్తాయి.",
  "sw.cen3":"భారతీయ పద్ధతి కుడి వైపు 3 అంకెల గుంపు చేసి, తర్వాత రెండేసి చొప్పున గుంపులు చేస్తుంది (వేలు, లక్షలు, కోట్లు). అంతర్జాతీయ పద్ధతి ఎప్పుడూ మూడేసి చొప్పున గుంపులు చేస్తుంది (వేలు, మిలియన్లు).",
  "sw.cenSmall":"{ind} అనేది 1 లక్ష (100,000) కంటే తక్కువ, కాబట్టి లక్ష, కోటి, మిలియన్ ఇంకా అవసరం లేదు. 1 లక్ష = 100,000; 1 కోటి = 10,000,000 = 10 మిలియన్లు.",
  "sw.cenBig":"కాబట్టి {ind} = {lakh} లక్షలు = {crore} కోట్లు = {mil} మిలియన్లు. 1 లక్ష = 100,000; 1 కోటి = 10,000,000 = 10 మిలియన్లు.",
  "sw.tryCen":"ప్రయత్నించండి: సంఖ్యకు ఒక సున్నా కలిపి, రెండు పద్ధతుల్లోనూ కామాలు కొత్త చోట్లకు దూకడం చూడండి."
 },
 ta:{
  "name":"எண் முறைகள்: இட மதிப்பும் எண்ணுருக்களும்",
  "fsub":"இந்திய முறை: லட்சம், கோடி · பன்னாட்டு முறை: ஆயிரம், மில்லியன் · ரோமன், எகிப்திய, அடிமானம் 60, அடிமானம் 20",
  "idea":"பூஜ்ஜியம் உள்ள இட மதிப்பு முறை பத்து இலக்கங்களால் எந்த எண்ணையும் எழுதும்; பழைய முறைகள் குறியீடுகளை மீண்டும் எழுதின அல்லது வேறு அடிமானங்களைப் பயன்படுத்தின.",
  "p.n":"எண் n","p.m":"இரண்டாம் எண்","p.b":"அடிமானம்",
  "ex.census":"🏙️ நகர மக்கள்தொகை: லட்சம், கோடி","ex.compare":"📊 எந்த எண் பெரியது?","ex.tally":"🐑 இடையனின் கணக்குக் கோடுகள்","ex.roman":"🏛️ ரோமன், எகிப்திய எண்ணுருக்கள்","ex.clock":"⏱️ அடிமானம் 60, அடிமானம் 20",
  "v.in":"இந்திய முறை","v.us":"பன்னாட்டு முறை","v.lakh":"லட்சத்தில்","v.crore":"கோடியில்","v.mil":"மில்லியனில்","v.a":"முதல் எண்","v.b":"இரண்டாம் எண்","v.cmp":"ஒப்பீடு","v.diff":"வேறுபாடு",
  "v.th":"அருகிலுள்ள ஆயிரம்","v.lk":"அருகிலுள்ள லட்சம்","v.num":"எண்","v.groups":"ஐந்தின் குழுக்கள்","v.roman":"ரோமன் எண்ணுரு","v.eg":"எகிப்தியக் குறியீடுகள்","v.parts":"ஒவ்வொரு பகுதியின் மதிப்பு","v.base":"அடிமானம்","v.digits":"இலக்கங்கள்","v.hms":"நேரமாக",
  "pl.in":"பத்துக் கோடி|கோடி|பத்து லட்சம்|லட்சம்|பத்தாயிரம்|ஆயிரம்|நூறு|பத்து|ஒன்று",
  "pl.us":"நூறு மில்லியன்|பத்து மில்லியன்|மில்லியன்|நூறாயிரம்|பத்தாயிரம்|ஆயிரம்|நூறு|பத்து|ஒன்று",
  "t1.place":"இந்தியாவில் நாம் {i} என எழுதி லட்சம், கோடி கொண்டு படிக்கிறோம்; பன்னாட்டு முறையில் இது {u}, ஆயிரம், மில்லியன் கொண்டு படிக்கப்படும்.",
  "t2.place":"காற்புள்ளிகள் குழுக்களைக் காட்டும்: இந்தியக் குழுக்கள் முதலில் 3 இலக்கம், பிறகு 2, 2 …; பன்னாட்டுக் குழுக்கள் எப்போதும் 3. இங்கே: {l} லட்சம் = {c} கோடி = {mi} மில்லியன்.",
  "t3.place":"கேளுங்கள்: ஒரு மில்லியனில் எத்தனை லட்சம், ஒரு கோடியில் எத்தனை மில்லியன்? (10, 10.)",
  "t4":"நம் இலக்கங்கள் இந்தியாவிலிருந்து வந்தவை: இட மதிப்பு (இலக்கத்தின் மதிப்பு அதன் இடத்தைப் பொறுத்தது), பூஜ்ஜியக் குறியீடு, சுமார் 1500 ஆண்டுகளுக்கு முன் (ஆரியபட்டர், பிரம்மகுப்தர்).",
  "t5":"பழைய முறைகளில் பூஜ்ஜியம் இல்லை: எகிப்தியர் 10-இன் ஒவ்வொரு அடுக்குக்கும் ஒரு குறியை மீண்டும் எழுதினர்; ரோமானியர் எழுத்துகளைப் பயன்படுத்தினர்; பாபிலோனியர் 60-களாகவும், மாயர் 20-களாகவும் எண்ணினர்.",
  "t1.cmp":"{a}, {b} ஒப்பிடுக: முதலில் இலக்கங்களை எண்ணுங்கள்; அதிக இலக்கம் என்றால் பெரிய எண்.",
  "t2.cmp":"இலக்க எண்ணிக்கை சமம், எனவே இடமிருந்து ஒப்பிடுங்கள்: முதலில் வேறுபடும் இலக்கமே முடிவு செய்யும். {a} {s} {b}, வேறுபாடு {d}.",
  "t2.eq":"எல்லா இலக்கங்களும் ஒன்றே, எனவே எண்கள் சமம்.",
  "t3.cmp":"அருகிலுள்ள அண்டை எண்கள்: {a} அருகிலுள்ள ஆயிரத்துக்கு சுமார் {th}, அருகிலுள்ள லட்சத்துக்கு சுமார் {lk}.",
  "t1.tally":"{n} கணக்குக் கோடுகள் = ஐந்தின் {q} குழுக்கள், மேலும் {r}. ஐந்தாகக் குழுவாக்கினால் எண்ணுவது விரைவு.",
  "t2.tally":"கணக்குக் கோடுகள் எண்ணுவதன் மிகப் பழைய வழி: ஒவ்வொரு ஆட்டுக்கும் ஒரு கோடு, விரல்களிலோ உடல் பாகங்களிலோ எண்ணுவது போல. ரோமன் எண்ணுருவில் {n} = {ro}.",
  "t3.tally":"கேளுங்கள்: 10,000 எழுத கணக்குக் கோடுகள் ஏன் ஏற்றதல்ல? (மிக அதிகக் கோடுகள்: இட மதிப்பு முறைக்கு 5 இலக்கங்கள் போதும்.)",
  "t1.roman":"ரோமன் எண்ணுருவில் {n} = {ro}. I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
  "t1.big":"{n} க்கு வழக்கமான ரோமன் எண்ணுரு இல்லை: முறை 3999 (M⁠M⁠M⁠C⁠M⁠X⁠C⁠I⁠X) இல் நிற்கும்.",
  "t2.roman":"பெரிய குறிக்கு முன் சிறிய குறி இருந்தால் கழிக்கப்படும்: I⁠V = 4, I⁠X = 9, X⁠L = 40, X⁠C = 90, C⁠D = 400, C⁠M = 900.",
  "t3.roman":"கேளுங்கள்: ரோமன் எண்ணுருக்களில் பூஜ்ஜியமும் இட மதிப்பும் இல்லை. நம் இலக்கங்களுக்கு மாற்றாமல் C⁠X⁠L⁠V⁠I⁠I + L⁠X⁠X⁠V⁠I⁠I⁠I கூட்டிப் பாருங்கள்!",
  "t1.base":"அடிமானம் {bs} இல் ஒவ்வோர் இடமும் அதன் வலப்பக்க இடத்தின் {bs} மடங்கு. {n} = அடிமானம் {bs} இல் ({dg}).",
  "t2.base":"அடிமானம் 60 இன்றும் கடிகாரத்தில் உள்ளது: {n} s = {h} h {mn} m⁠i⁠n {sc} s. பாபிலோனியர் இதை சுமார் 4000 ஆண்டுகளுக்கு முன் எழுதினர்.",
  "t3.base":"மாயர் அடிமானம் 20 பயன்படுத்தினர் (கை, கால் விரல்கள்): புள்ளி = 1, கோடு = 5, சிப்பி = பூஜ்ஜியம்.",
  "q1.place":"பலகையில்: {n} ஐ இந்திய, பன்னாட்டுக் காற்புள்ளிகளுடன் எழுதுக. இது எத்தனை லட்சம்?",
  "s1.place":"இந்திய முறை: வலமிருந்து 3 இலக்கங்களுக்குப் பின் காற்புள்ளி, பிறகு ஒவ்வொரு 2-க்கும்: {i}","s1.place2":"பன்னாட்டு முறை: ஒவ்வொரு 3 இலக்கத்துக்கும் காற்புள்ளி: {u}",
  "a1.place":"{i}, அதாவது {l} லட்சம்",
  "q1.cmp":"பலகையில்: {a}, {b} இல் எது பெரியது, எவ்வளவு அதிகம்?",
  "s1.cmp":"இலக்கங்களை எண்ணுக: {l1}, {l2}","s1.cmp2":"இலக்க எண்ணிக்கை சமம்: இடமிருந்து ஒவ்வொரு இலக்கமாக ஒப்பிடுக","s1.eq":"எல்லா இலக்கங்களும் ஒன்றே",
  "q1.tally":"பலகையில்: ஓர் இடையன் ஐந்தாகக் குழுவாக்கி {n} கணக்குக் கோடுகள் போட்டான். எத்தனை முழுக் குழுக்கள், எத்தனை கோடுகள் மீதம்?",
  "s1.tally":"{q} முழுக் குழுக்கள், {r} தனிக் கோடுகள்","a1.tally":"{q} குழுக்கள், {r} கோடுகள்",
  "q1.roman":"பலகையில்: {n} ஐ ரோமன் எண்ணுருவில் எழுதுக.","s1.big":"ரோமன் எண்ணுருவின் மிகப்பெரிய குறி M = 1000","s1.big2":"மிகப்பெரிய வழக்கமான ரோமன் எண்ணுரு 3999",
  "q1.base":"பலகையில்: {n} ஐ அடிமானம் {b} இல் எழுதுக.","s1.base":"மீண்டும் மீண்டும் {b} ஆல் வகுக்க; மீதிகளே இலக்கங்கள்",
  "q2":"ஒரு கட்டடத்தில் அது {r} இல் கட்டப்பட்டது என உள்ளது. அது எந்த ஆண்டு?",
  "q3":"{n} ஐ இந்திய, பன்னாட்டு இட மதிப்பு முறைகளில் எழுதுக.",
  "q4":"ஓர் ஓட்டப் பந்தயம் {s} வினாடிகள் ஆனது. அதை மணி, நிமிடம், வினாடியாக (அடிமானம் 60) எழுதுக.",
  "q5":"{k} மில்லியனில் எத்தனை லட்சம்? அது எத்தனை கோடி?",
  "s5a":"1 மில்லியன் = 10,00,000 = 10 லட்சம்","a5":"{l} லட்சம் = {c} கோடி",
  "c.in":"இந்திய","c.us":"பன்னாட்டு","c.near":"அருகிலுள்ள லட்சம்:","c.more":"+ மேலும் {k} கோடுகள்","c.hindu":"நம் இலக்கங்கள்","c.roman":"ரோமன்","c.egypt":"எகிப்திய",
  "c.noroman":"ரோமன் எண்ணுரு 3999 வரை","c.base":"அடிமானம் {b}","c.digits":"{n} இலக்கங்கள்",
  "u.roman":"{r} = {n}",
  "c.r1":"1 லட்சம் = 1,00,000 = 100 ஆயிரம்","c.r2":"10 லட்சம் = 1 மில்லியன்","c.r3":"1 கோடி = 10 மில்லியன்","c.r4":"{l} லட்சம் = {m} மில்லியன்",
  "sw.cmp1":"இரண்டு எண்கள்: {n}, {m}. எது பெரியது?",
  "sw.cmp2":"முதலில் <b>இலக்கங்களை</b> எண்ணுங்கள்: அதிக இலக்கங்கள் என்றால் பெரிய எண். இலக்கங்களின் எண்ணிக்கை சமமானால், <b>இடமிருந்து</b> ஒவ்வோர் இலக்கமாக ஒப்பிடுங்கள்.",
  "sw.cmpLen":"{n} என்ற எண்ணில் இலக்கங்கள் {dl}, {m} என்ற எண்ணில் இலக்கங்கள் {ml}; எனவே {big} பெரியது.",
  "sw.cmpEq":"ஒவ்வோர் இலக்கமும் ஒன்றே, எனவே இரு எண்களும் <b>சமம்</b>.",
  "sw.cmpBig":"இரண்டிலும் இலக்கங்கள் {dl}. முதலில் வேறுபடும் இலக்கங்கள் {a}, {b}; எனவே {n} <b>பெரியது</b>.",
  "sw.cmpSmall":"இரண்டிலும் இலக்கங்கள் {dl}. முதலில் வேறுபடும் இலக்கங்கள் {a}, {b}; எனவே {n} <b>சிறியது</b>.",
  "sw.diff":"வித்தியாசம் (பெரியது கழித்தல் சிறியது): {big} − {small} = <b>{d}</b>.",
  "sw.round":"முழுமையாக்கல்: அருகிலுள்ள ஆயிரத்துக்கு {n} சுமார் {th}, அருகிலுள்ள லட்சத்துக்கு {lk} (1 லட்சம் = 1,00,000 = 100,000).",
  "sw.tryCmp":"முயன்று பாருங்கள்: இரண்டாவது எண்ணில் ஓர் இலக்கத்தை மாற்றி, எந்த இலக்கம் முடிவு செய்கிறது என்று பாருங்கள்.",
  "sw.tally1":"ஓர் ஆடு மேய்ப்பவர் ஒவ்வோர் ஆட்டுக்கும் ஒரு கோடு போடுகிறார்: மொத்தக் கோடுகள் {n}.",
  "sw.tally2":"<b>எண்ணிக்கைக் கோடுகள்</b> எண்ணுவதற்கான மிகப் பழைய வழி. ஒவ்வோர் ஐந்தாவது கோடும் முந்தைய நான்கையும் குறுக்காக வெட்டுகிறது, இதனால் எளிதான <b>ஐந்து ஐந்து குழுக்கள்</b> உருவாகின்றன.",
  "sw.tally3one":"{n} ÷ 5 = ஐந்து ஐந்தான குழுக்கள் {q}, மீதி {r}: {q} × 5 + {r} = {n}.",
  "sw.tally3":"{n} ÷ 5 = ஐந்து ஐந்தான குழுக்கள் {q}, மீதி {r}: {q} × 5 + {r} = {n}.",
  "sw.tallyRo":"ரோமன் எண்ணுருக்களில் (எழுத்துகளே எண்கள்) {n} = {ro}.",
  "sw.tallyNoRo":"ரோமன் எண்ணுருக்கள் 3,999 வரை மட்டுமே, எனவே இந்த எண்ணுக்குச் சாதாரண ரோமன் வடிவம் இல்லை.",
  "sw.tryTally":"முயன்று பாருங்கள்: எண்ணைப் பெரிதாக்கி, எண்ணிக்கைக் கோடுகள் ஏன் மெதுவானவை என்று பாருங்கள்: நம் இட மதிப்பு இலக்கங்களுக்குச் சில குறியீடுகளே போதும்.",
  "sw.rom1":"{n} என்பதை ரோமன் முறையில், எழுத்துகளை எண்களாகக் கொண்டு எழுதுங்கள்.",
  "sw.rom2":"ரோமன் எழுத்துகள்: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. பெரிய எழுத்துக்கு <b>முன்</b> வரும் சிறிய எழுத்து கழிக்கப்படும்: IV = 4, IX = 9, XL = 40, XC = 90.",
  "sw.romParts":"பகுதிகளாகப் பிரியுங்கள்: {parts} = {n}, எனவே இது <b>{ro}</b>.",
  "sw.romImp":"<b>இயலாது</b>: ரோமன் எண்ணுருக்கள் 3,999 (MMMCMXCIX) வரை மட்டுமே, எனவே {n} என்பதற்குச் சாதாரண ரோமன் வடிவம் இல்லை.",
  "sw.rom4":"ரோமானியர்களிடம் பூஜ்ஜியமும் இல்லை, இட மதிப்பும் இல்லை, எனவே கணக்குகள் கடினமாக இருந்தன. பூஜ்ஜியத்துடன் கூடிய நம் இலக்கங்கள் இந்தியாவிலிருந்து வந்தவை.",
  "sw.tryRom":"முயன்று பாருங்கள்: எண்ணை 4, 9, 40, 90 ஆக்கி, \"கழித்தல்\" ஜோடிகள் தோன்றுவதைப் பாருங்கள்.",
  "sw.base1":"{n} என்பதை <b>அடிமானம் {b}</b> முறையில் எழுதுங்கள்: 10 குழுக்களுக்குப் பதிலாக {b} குழுக்களாக எண்ணுவது.",
  "sw.base2":"அடிமானம் {b} முறையில் ஒவ்வோர் இடமும் அதன் வலப்பக்க இடத்தைப் போல {b} மடங்கு மதிப்புடையது (அடிமானம் 10 இல்: ஒன்றுகள், பத்துகள், நூறுகள்).",
  "sw.base3":"அடிமானம் {b} முறையில் {n} என்பது ({dg}) ஆகிறது.",
  "sw.base3s":"அடிமானம் {b} முறையில் {n} என்பது ({dg}) ஆகிறது (\";\" இடையே உள்ள ஒவ்வோர் எண்ணும் ஓர் இடம்).",
  "sw.baseCheck":"சரிபாருங்கள்: {chk} = {n}.",
  "sw.base4":"அடிமானம் 60 கடிகாரங்களில் இன்னும் வாழ்கிறது: {n} விநாடிகள் = {h} h {mi} min {s} s. மாயா மக்கள் அடிமானம் 20 இல் எண்ணினர் (கை, கால் விரல்கள்).",
  "sw.tryBase":"முயன்று பாருங்கள்: அடிமானத்தை 2 ஆக்கி, எண்ணுக்கு எத்தனை இடங்கள் தேவை என்று பாருங்கள்.",
  "sw.cen1one":"ஒரு நகரின் மக்கள்தொகை இந்திய முறையில் {ind}. பன்னாட்டு முறையில் இது {intl}.",
  "sw.cen1":"ஒரு நகரின் மக்கள்தொகை இந்திய முறையில் {ind}. பன்னாட்டு முறையில் இது {intl}.",
  "sw.cen2":"<b>இட மதிப்பு</b>: ஓர் இலக்கத்தின் மதிப்பு அது எங்கே நிற்கிறது என்பதைப் பொறுத்தது. பெரிய எண்களைப் படிக்க, காற்புள்ளிகள் இலக்கங்களைக் குழுக்களாகப் பிரிக்கின்றன.",
  "sw.cen3":"இந்திய முறை வலப்பக்கம் 3 இலக்கக் குழு அமைத்து, பிறகு இரண்டு இரண்டாகக் குழுக்கள் அமைக்கிறது (ஆயிரம், லட்சம், கோடி). பன்னாட்டு முறை எப்போதும் மூன்று மூன்றாகக் குழுக்கள் அமைக்கிறது (ஆயிரம், மில்லியன்).",
  "sw.cenSmall":"{ind} என்பது 1 லட்சத்தை (100,000) விடக் குறைவு, எனவே லட்சம், கோடி, மில்லியன் இன்னும் தேவையில்லை. 1 லட்சம் = 100,000; 1 கோடி = 10,000,000 = 10 மில்லியன்.",
  "sw.cenBig":"எனவே {ind} = {lakh} லட்சம் = {crore} கோடி = {mil} மில்லியன். 1 லட்சம் = 100,000; 1 கோடி = 10,000,000 = 10 மில்லியன்.",
  "sw.tryCen":"முயன்று பாருங்கள்: எண்ணில் ஒரு பூஜ்ஜியம் சேர்த்து, இரு முறைகளிலும் காற்புள்ளிகள் புதிய இடங்களுக்குத் தாவுவதைப் பாருங்கள்."
 },
 kn:{
  "name":"ಸಂಖ್ಯಾ ಪದ್ಧತಿಗಳು: ಸ್ಥಾನ ಬೆಲೆ ಮತ್ತು ಅಂಕಿಗಳು",
  "fsub":"ಭಾರತೀಯ ಪದ್ಧತಿ: ಲಕ್ಷ, ಕೋಟಿ · ಅಂತರರಾಷ್ಟ್ರೀಯ: ಸಾವಿರ, ಮಿಲಿಯನ್ · ರೋಮನ್, ಈಜಿಪ್ಟ್, ಆಧಾರ 60, ಆಧಾರ 20",
  "idea":"ಸೊನ್ನೆ ಇರುವ ಸ್ಥಾನ ಬೆಲೆ ಪದ್ಧತಿ ಹತ್ತು ಅಂಕಿಗಳಿಂದ ಯಾವುದೇ ಸಂಖ್ಯೆಯನ್ನು ಬರೆಯುತ್ತದೆ; ಹಳೆಯ ಪದ್ಧತಿಗಳು ಚಿಹ್ನೆಗಳನ್ನು ಪುನರಾವರ್ತಿಸುತ್ತಿದ್ದವು ಅಥವಾ ಬೇರೆ ಆಧಾರ ಬಳಸುತ್ತಿದ್ದವು.",
  "p.n":"ಸಂಖ್ಯೆ n","p.m":"ಎರಡನೇ ಸಂಖ್ಯೆ","p.b":"ಆಧಾರ",
  "ex.census":"🏙️ ನಗರದ ಜನಸಂಖ್ಯೆ: ಲಕ್ಷ ಮತ್ತು ಕೋಟಿ","ex.compare":"📊 ಯಾವ ಸಂಖ್ಯೆ ದೊಡ್ಡದು?","ex.tally":"🐑 ಕುರುಬನ ಗೆರೆ ಗುರುತುಗಳು","ex.roman":"🏛️ ರೋಮನ್ ಮತ್ತು ಈಜಿಪ್ಟ್ ಅಂಕಿಗಳು","ex.clock":"⏱️ ಆಧಾರ 60 ಮತ್ತು ಆಧಾರ 20",
  "v.in":"ಭಾರತೀಯ ಪದ್ಧತಿ","v.us":"ಅಂತರರಾಷ್ಟ್ರೀಯ ಪದ್ಧತಿ","v.lakh":"ಲಕ್ಷಗಳಲ್ಲಿ","v.crore":"ಕೋಟಿಗಳಲ್ಲಿ","v.mil":"ಮಿಲಿಯನ್‌ಗಳಲ್ಲಿ","v.a":"ಮೊದಲ ಸಂಖ್ಯೆ","v.b":"ಎರಡನೇ ಸಂಖ್ಯೆ","v.cmp":"ಹೋಲಿಕೆ","v.diff":"ವ್ಯತ್ಯಾಸ",
  "v.th":"ಹತ್ತಿರದ ಸಾವಿರ","v.lk":"ಹತ್ತಿರದ ಲಕ್ಷ","v.num":"ಸಂಖ್ಯೆ","v.groups":"ಐದರ ಗುಂಪುಗಳು","v.roman":"ರೋಮನ್ ಅಂಕಿ","v.eg":"ಈಜಿಪ್ಟ್ ಚಿಹ್ನೆಗಳು","v.parts":"ಪ್ರತಿ ಭಾಗದ ಬೆಲೆ","v.base":"ಆಧಾರ","v.digits":"ಅಂಕಿಗಳು","v.hms":"ಸಮಯವಾಗಿ",
  "pl.in":"ಹತ್ತು ಕೋಟಿ|ಕೋಟಿ|ಹತ್ತು ಲಕ್ಷ|ಲಕ್ಷ|ಹತ್ತು ಸಾವಿರ|ಸಾವಿರ|ನೂರು|ಹತ್ತು|ಬಿಡಿ",
  "pl.us":"ನೂರು ಮಿಲಿಯನ್|ಹತ್ತು ಮಿಲಿಯನ್|ಮಿಲಿಯನ್|ನೂರು ಸಾವಿರ|ಹತ್ತು ಸಾವಿರ|ಸಾವಿರ|ನೂರು|ಹತ್ತು|ಬಿಡಿ",
  "t1.place":"ಭಾರತದಲ್ಲಿ ನಾವು {i} ಎಂದು ಬರೆದು ಲಕ್ಷ, ಕೋಟಿಗಳಲ್ಲಿ ಓದುತ್ತೇವೆ; ಅಂತರರಾಷ್ಟ್ರೀಯವಾಗಿ ಇದು {u}, ಸಾವಿರ ಮತ್ತು ಮಿಲಿಯನ್‌ಗಳಲ್ಲಿ ಓದುತ್ತಾರೆ.",
  "t2.place":"ಅಲ್ಪವಿರಾಮಗಳು ಗುಂಪುಗಳನ್ನು ತೋರಿಸುತ್ತವೆ: ಭಾರತೀಯ ಗುಂಪುಗಳು ಮೊದಲು 3 ಅಂಕಿ, ನಂತರ 2, 2 …; ಅಂತರರಾಷ್ಟ್ರೀಯ ಗುಂಪುಗಳು ಯಾವಾಗಲೂ 3. ಇಲ್ಲಿ: {l} ಲಕ್ಷ = {c} ಕೋಟಿ = {mi} ಮಿಲಿಯನ್.",
  "t3.place":"ಕೇಳಿ: ಒಂದು ಮಿಲಿಯನ್‌ನಲ್ಲಿ ಎಷ್ಟು ಲಕ್ಷ, ಒಂದು ಕೋಟಿಯಲ್ಲಿ ಎಷ್ಟು ಮಿಲಿಯನ್? (10 ಮತ್ತು 10.)",
  "t4":"ನಮ್ಮ ಅಂಕಿಗಳು ಭಾರತದಿಂದ ಬಂದವು: ಸ್ಥಾನ ಬೆಲೆ (ಅಂಕಿಯ ಬೆಲೆ ಅದರ ಸ್ಥಾನವನ್ನು ಅವಲಂಬಿಸಿದೆ) ಮತ್ತು ಸೊನ್ನೆಯ ಚಿಹ್ನೆ, ಸುಮಾರು 1500 ವರ್ಷಗಳ ಹಿಂದೆ (ಆರ್ಯಭಟ, ಬ್ರಹ್ಮಗುಪ್ತ).",
  "t5":"ಹಳೆಯ ಪದ್ಧತಿಗಳಲ್ಲಿ ಸೊನ್ನೆ ಇರಲಿಲ್ಲ: ಈಜಿಪ್ಟಿನವರು 10ರ ಪ್ರತಿ ಘಾತಕ್ಕೆ ಒಂದು ಚಿಹ್ನೆಯನ್ನು ಪುನರಾವರ್ತಿಸಿದರು; ರೋಮನ್ನರು ಅಕ್ಷರಗಳನ್ನು ಬಳಸಿದರು; ಬ್ಯಾಬಿಲೋನಿಯನ್ನರು 60ರಲ್ಲಿ, ಮಾಯನ್ನರು 20ರಲ್ಲಿ ಎಣಿಸಿದರು.",
  "t1.cmp":"{a} ಮತ್ತು {b} ಹೋಲಿಸಿ: ಮೊದಲು ಅಂಕಿಗಳನ್ನು ಎಣಿಸಿ; ಹೆಚ್ಚು ಅಂಕಿಗಳು ಎಂದರೆ ದೊಡ್ಡ ಸಂಖ್ಯೆ.",
  "t2.cmp":"ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ಸಮ, ಆದ್ದರಿಂದ ಎಡದಿಂದ ಹೋಲಿಸಿ: ಮೊದಲು ಬೇರೆಯಾಗುವ ಅಂಕಿಯೇ ನಿರ್ಧರಿಸುತ್ತದೆ. {a} {s} {b}, ವ್ಯತ್ಯಾಸ {d}.",
  "t2.eq":"ಪ್ರತಿ ಅಂಕಿಯೂ ಒಂದೇ, ಆದ್ದರಿಂದ ಸಂಖ್ಯೆಗಳು ಸಮ.",
  "t3.cmp":"ಹತ್ತಿರದ ನೆರೆಯವರು: {a} ಹತ್ತಿರದ ಸಾವಿರಕ್ಕೆ ಸುಮಾರು {th}, ಹತ್ತಿರದ ಲಕ್ಷಕ್ಕೆ ಸುಮಾರು {lk}.",
  "t1.tally":"{n} ಗೆರೆ ಗುರುತುಗಳು = ಐದರ {q} ಗುಂಪುಗಳು ಮತ್ತು ಇನ್ನೂ {r}. ಐದರ ಗುಂಪು ಮಾಡಿದರೆ ಎಣಿಕೆ ವೇಗವಾಗುತ್ತದೆ.",
  "t2.tally":"ಗೆರೆ ಗುರುತುಗಳು ಎಣಿಸುವ ಅತ್ಯಂತ ಹಳೆಯ ವಿಧಾನ: ಪ್ರತಿ ಕುರಿಗೆ ಒಂದು ಗೆರೆ, ಬೆರಳುಗಳು ಅಥವಾ ದೇಹದ ಭಾಗಗಳ ಮೇಲೆ ಎಣಿಸಿದಂತೆ. ರೋಮನ್ ಅಂಕಿಗಳಲ್ಲಿ {n} = {ro}.",
  "t3.tally":"ಕೇಳಿ: 10,000 ಬರೆಯಲು ಗೆರೆ ಗುರುತುಗಳು ಏಕೆ ಸರಿಯಲ್ಲ? (ತುಂಬಾ ಗೆರೆಗಳು: ಸ್ಥಾನ ಬೆಲೆ ಪದ್ಧತಿಗೆ 5 ಅಂಕಿಗಳು ಸಾಕು.)",
  "t1.roman":"ರೋಮನ್ ಅಂಕಿಗಳಲ್ಲಿ {n} = {ro}. I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
  "t1.big":"{n} ಗೆ ಸಾಮಾನ್ಯ ರೋಮನ್ ಅಂಕಿ ಇಲ್ಲ: ಪದ್ಧತಿ 3999 (M⁠M⁠M⁠C⁠M⁠X⁠C⁠I⁠X) ರಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ.",
  "t2.roman":"ದೊಡ್ಡ ಚಿಹ್ನೆಗೆ ಮೊದಲು ಸಣ್ಣ ಚಿಹ್ನೆ ಇದ್ದರೆ ಕಳೆಯಲಾಗುತ್ತದೆ: I⁠V = 4, I⁠X = 9, X⁠L = 40, X⁠C = 90, C⁠D = 400, C⁠M = 900.",
  "t3.roman":"ಕೇಳಿ: ರೋಮನ್ ಅಂಕಿಗಳಲ್ಲಿ ಸೊನ್ನೆಯೂ ಸ್ಥಾನ ಬೆಲೆಯೂ ಇಲ್ಲ. ನಮ್ಮ ಅಂಕಿಗಳಿಗೆ ಬದಲಿಸದೆ C⁠X⁠L⁠V⁠I⁠I + L⁠X⁠X⁠V⁠I⁠I⁠I ಕೂಡಿಸಿ ನೋಡಿ!",
  "t1.base":"ಆಧಾರ {bs} ನಲ್ಲಿ ಪ್ರತಿ ಸ್ಥಾನವು ಅದರ ಬಲದ ಸ್ಥಾನದ {bs} ಪಟ್ಟು. {n} = ಆಧಾರ {bs} ನಲ್ಲಿ ({dg}).",
  "t2.base":"ಆಧಾರ 60 ಇಂದಿಗೂ ಗಡಿಯಾರದಲ್ಲಿದೆ: {n} s = {h} h {mn} m⁠i⁠n {sc} s. ಬ್ಯಾಬಿಲೋನಿಯನ್ನರು ಇದನ್ನು ಸುಮಾರು 4000 ವರ್ಷಗಳ ಹಿಂದೆ ಬರೆದರು.",
  "t3.base":"ಮಾಯನ್ನರು ಆಧಾರ 20 ಬಳಸಿದರು (ಕೈ, ಕಾಲು ಬೆರಳುಗಳು): ಚುಕ್ಕೆ = 1, ಪಟ್ಟಿ = 5, ಚಿಪ್ಪು = ಸೊನ್ನೆ.",
  "q1.place":"ಫಲಕದಲ್ಲಿ: {n} ಅನ್ನು ಭಾರತೀಯ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಅಲ್ಪವಿರಾಮಗಳೊಂದಿಗೆ ಬರೆಯಿರಿ. ಇದು ಎಷ್ಟು ಲಕ್ಷ?",
  "s1.place":"ಭಾರತೀಯ: ಬಲದಿಂದ 3 ಅಂಕಿಗಳ ನಂತರ ಅಲ್ಪವಿರಾಮ, ನಂತರ ಪ್ರತಿ 2 ಕ್ಕೆ: {i}","s1.place2":"ಅಂತರರಾಷ್ಟ್ರೀಯ: ಪ್ರತಿ 3 ಅಂಕಿಗೆ ಅಲ್ಪವಿರಾಮ: {u}",
  "a1.place":"{i}, ಅಂದರೆ {l} ಲಕ್ಷ",
  "q1.cmp":"ಫಲಕದಲ್ಲಿ: {a} ಮತ್ತು {b} ಗಳಲ್ಲಿ ಯಾವುದು ದೊಡ್ಡದು, ಎಷ್ಟು ಹೆಚ್ಚು?",
  "s1.cmp":"ಅಂಕಿಗಳನ್ನು ಎಣಿಸಿ: {l1} ಮತ್ತು {l2}","s1.cmp2":"ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ಸಮ: ಎಡದಿಂದ ಒಂದೊಂದೇ ಅಂಕಿ ಹೋಲಿಸಿ","s1.eq":"ಎಲ್ಲಾ ಅಂಕಿಗಳು ಒಂದೇ",
  "q1.tally":"ಫಲಕದಲ್ಲಿ: ಒಬ್ಬ ಕುರುಬನು ಐದರ ಗುಂಪುಗಳಲ್ಲಿ {n} ಗೆರೆ ಗುರುತು ಹಾಕಿದನು. ಎಷ್ಟು ಪೂರ್ಣ ಗುಂಪುಗಳು, ಎಷ್ಟು ಗೆರೆಗಳು ಉಳಿದವು?",
  "s1.tally":"{q} ಪೂರ್ಣ ಗುಂಪುಗಳು, {r} ಒಂಟಿ ಗೆರೆಗಳು","a1.tally":"{q} ಗುಂಪುಗಳು, {r} ಗೆರೆಗಳು",
  "q1.roman":"ಫಲಕದಲ್ಲಿ: {n} ಅನ್ನು ರೋಮನ್ ಅಂಕಿಗಳಲ್ಲಿ ಬರೆಯಿರಿ.","s1.big":"ರೋಮನ್ ಅಂಕಿಗಳ ಅತಿ ದೊಡ್ಡ ಚಿಹ್ನೆ M = 1000","s1.big2":"ಅತಿ ದೊಡ್ಡ ಸಾಮಾನ್ಯ ರೋಮನ್ ಅಂಕಿ 3999",
  "q1.base":"ಫಲಕದಲ್ಲಿ: {n} ಅನ್ನು ಆಧಾರ {b} ನಲ್ಲಿ ಬರೆಯಿರಿ.","s1.base":"ಮತ್ತೆ ಮತ್ತೆ {b} ಇಂದ ಭಾಗಿಸಿ; ಶೇಷಗಳೇ ಅಂಕಿಗಳು",
  "q2":"ಒಂದು ಕಟ್ಟಡದ ಮೇಲೆ ಅದನ್ನು {r} ರಲ್ಲಿ ಕಟ್ಟಲಾಯಿತು ಎಂದಿದೆ. ಅದು ಯಾವ ವರ್ಷ?",
  "q3":"{n} ಅನ್ನು ಭಾರತೀಯ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಸ್ಥಾನ ಬೆಲೆ ಪದ್ಧತಿಗಳಲ್ಲಿ ಬರೆಯಿರಿ.",
  "q4":"ಒಂದು ಓಟ {s} ಸೆಕೆಂಡ್ ತೆಗೆದುಕೊಂಡಿತು. ಅದನ್ನು ಗಂಟೆ, ನಿಮಿಷ, ಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ (ಆಧಾರ 60) ಬರೆಯಿರಿ.",
  "q5":"{k} ಮಿಲಿಯನ್‌ನಲ್ಲಿ ಎಷ್ಟು ಲಕ್ಷ? ಅದು ಎಷ್ಟು ಕೋಟಿ?",
  "s5a":"1 ಮಿಲಿಯನ್ = 10,00,000 = 10 ಲಕ್ಷ","a5":"{l} ಲಕ್ಷ = {c} ಕೋಟಿ",
  "c.in":"ಭಾರತೀಯ","c.us":"ಅಂತರರಾಷ್ಟ್ರೀಯ","c.near":"ಹತ್ತಿರದ ಲಕ್ಷ:","c.more":"+ ಇನ್ನೂ {k} ಗೆರೆಗಳು","c.hindu":"ನಮ್ಮ ಅಂಕಿಗಳು","c.roman":"ರೋಮನ್","c.egypt":"ಈಜಿಪ್ಟ್",
  "c.noroman":"ರೋಮನ್ ಅಂಕಿಗಳು 3999 ರವರೆಗೆ","c.base":"ಆಧಾರ {b}","c.digits":"{n} ಅಂಕಿಗಳು",
  "u.roman":"{r} = {n}",
  "c.r1":"1 ಲಕ್ಷ = 1,00,000 = 100 ಸಾವಿರ","c.r2":"10 ಲಕ್ಷ = 1 ಮಿಲಿಯನ್","c.r3":"1 ಕೋಟಿ = 10 ಮಿಲಿಯನ್","c.r4":"{l} ಲಕ್ಷ = {m} ಮಿಲಿಯನ್",
  "sw.cmp1":"ಎರಡು ಸಂಖ್ಯೆಗಳು: {n} ಮತ್ತು {m}. ಯಾವುದು ದೊಡ್ಡದು?",
  "sw.cmp2":"ಮೊದಲು <b>ಅಂಕಿಗಳನ್ನು</b> ಎಣಿಸಿ: ಹೆಚ್ಚು ಅಂಕಿಗಳು ಎಂದರೆ ದೊಡ್ಡ ಸಂಖ್ಯೆ. ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ಸಮವಾದರೆ, <b>ಎಡದಿಂದ</b> ಒಂದೊಂದೇ ಅಂಕಿಯನ್ನು ಹೋಲಿಸಿ.",
  "sw.cmpLen":"{n} ಎಂಬುದರಲ್ಲಿ ಅಂಕಿಗಳು {dl}, {m} ಎಂಬುದರಲ್ಲಿ ಅಂಕಿಗಳು {ml}; ಆದ್ದರಿಂದ {big} ದೊಡ್ಡದು.",
  "sw.cmpEq":"ಪ್ರತಿ ಅಂಕಿಯೂ ಒಂದೇ, ಆದ್ದರಿಂದ ಎರಡೂ ಸಂಖ್ಯೆಗಳು <b>ಸಮ</b>.",
  "sw.cmpBig":"ಎರಡರಲ್ಲೂ ಅಂಕಿಗಳು {dl}. ಮೊದಲು ಬೇರೆಯಾಗುವ ಅಂಕಿಗಳು {a} ಮತ್ತು {b}; ಆದ್ದರಿಂದ {n} <b>ದೊಡ್ಡದು</b>.",
  "sw.cmpSmall":"ಎರಡರಲ್ಲೂ ಅಂಕಿಗಳು {dl}. ಮೊದಲು ಬೇರೆಯಾಗುವ ಅಂಕಿಗಳು {a} ಮತ್ತು {b}; ಆದ್ದರಿಂದ {n} <b>ಚಿಕ್ಕದು</b>.",
  "sw.diff":"ವ್ಯತ್ಯಾಸ (ದೊಡ್ಡದು ಕಳೆ ಚಿಕ್ಕದು): {big} − {small} = <b>{d}</b>.",
  "sw.round":"ಪೂರ್ಣಾಂಕಗೊಳಿಸಿದಾಗ: ಹತ್ತಿರದ ಸಾವಿರಕ್ಕೆ {n} ಸುಮಾರು {th}, ಹತ್ತಿರದ ಲಕ್ಷಕ್ಕೆ {lk} (1 ಲಕ್ಷ = 1,00,000 = 100,000).",
  "sw.tryCmp":"ಪ್ರಯತ್ನಿಸಿ: ಎರಡನೇ ಸಂಖ್ಯೆಯ ಒಂದು ಅಂಕಿಯನ್ನು ಬದಲಿಸಿ, ಯಾವ ಅಂಕಿ ನಿರ್ಧರಿಸುತ್ತದೆ ಎಂದು ನೋಡಿ.",
  "sw.tally1":"ಒಬ್ಬ ಕುರುಬ ಪ್ರತಿ ಕುರಿಗೆ ಒಂದು ಗೆರೆ ಎಳೆಯುತ್ತಾನೆ: ಒಟ್ಟು ಗೆರೆಗಳು {n}.",
  "sw.tally2":"<b>ಎಣಿಕೆಯ ಗೆರೆಗಳು</b> ಎಣಿಸುವ ಅತಿ ಹಳೆಯ ವಿಧಾನ. ಪ್ರತಿ ಐದನೇ ಗೆರೆ ಹಿಂದಿನ ನಾಲ್ಕನ್ನೂ ಅಡ್ಡಲಾಗಿ ಕತ್ತರಿಸುತ್ತದೆ, ಇದರಿಂದ ಸುಲಭವಾದ <b>ಐದೈದರ ಗುಂಪುಗಳು</b> ಆಗುತ್ತವೆ.",
  "sw.tally3one":"{n} ÷ 5 = ಐದೈದರ ಗುಂಪುಗಳು {q}, ಉಳಿದವು {r}: {q} × 5 + {r} = {n}.",
  "sw.tally3":"{n} ÷ 5 = ಐದೈದರ ಗುಂಪುಗಳು {q}, ಉಳಿದವು {r}: {q} × 5 + {r} = {n}.",
  "sw.tallyRo":"ರೋಮನ್ ಅಂಕಿಗಳಲ್ಲಿ (ಅಕ್ಷರಗಳೇ ಸಂಖ್ಯೆಗಳು) {n} = {ro}.",
  "sw.tallyNoRo":"ರೋಮನ್ ಅಂಕಿಗಳು 3,999 ರವರೆಗೆ ಮಾತ್ರ, ಆದ್ದರಿಂದ ಈ ಸಂಖ್ಯೆಗೆ ಸಾಮಾನ್ಯ ರೋಮನ್ ರೂಪವಿಲ್ಲ.",
  "sw.tryTally":"ಪ್ರಯತ್ನಿಸಿ: ಸಂಖ್ಯೆಯನ್ನು ದೊಡ್ಡದಾಗಿಸಿ, ಎಣಿಕೆಯ ಗೆರೆಗಳು ಏಕೆ ನಿಧಾನ ಎಂದು ನೋಡಿ: ನಮ್ಮ ಸ್ಥಾನ ಬೆಲೆಯ ಅಂಕಿಗಳಿಗೆ ಕೆಲವೇ ಚಿಹ್ನೆಗಳು ಸಾಕು.",
  "sw.rom1":"{n} ಎಂಬುದನ್ನು ರೋಮನ್ ರೀತಿಯಲ್ಲಿ, ಅಕ್ಷರಗಳನ್ನು ಸಂಖ್ಯೆಗಳಾಗಿ ಬಳಸಿ ಬರೆಯಿರಿ.",
  "sw.rom2":"ರೋಮನ್ ಅಕ್ಷರಗಳು: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. ದೊಡ್ಡ ಅಕ್ಷರದ <b>ಮೊದಲು</b> ಬರುವ ಚಿಕ್ಕ ಅಕ್ಷರವನ್ನು ಕಳೆಯಲಾಗುತ್ತದೆ: IV = 4, IX = 9, XL = 40, XC = 90.",
  "sw.romParts":"ಭಾಗಗಳಾಗಿ ಒಡೆಯಿರಿ: {parts} = {n}, ಆದ್ದರಿಂದ ಇದು <b>{ro}</b>.",
  "sw.romImp":"<b>ಅಸಾಧ್ಯ</b>: ರೋಮನ್ ಅಂಕಿಗಳು 3,999 (MMMCMXCIX) ರವರೆಗೆ ಮಾತ್ರ, ಆದ್ದರಿಂದ {n} ಎಂಬುದಕ್ಕೆ ಸಾಮಾನ್ಯ ರೋಮನ್ ರೂಪವಿಲ್ಲ.",
  "sw.rom4":"ರೋಮನ್ನರ ಬಳಿ ಸೊನ್ನೆಯೂ ಇರಲಿಲ್ಲ, ಸ್ಥಾನ ಬೆಲೆಯೂ ಇರಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಲೆಕ್ಕಗಳು ಕಷ್ಟವಾಗಿದ್ದವು. ಸೊನ್ನೆಯಿರುವ ನಮ್ಮ ಅಂಕಿಗಳು ಭಾರತದಿಂದ ಬಂದವು.",
  "sw.tryRom":"ಪ್ರಯತ್ನಿಸಿ: ಸಂಖ್ಯೆಯನ್ನು 4, 9, 40 ಮತ್ತು 90 ಮಾಡಿ, \"ಕಳೆಯುವ\" ಜೋಡಿಗಳು ಕಾಣುವುದನ್ನು ನೋಡಿ.",
  "sw.base1":"{n} ಎಂಬುದನ್ನು <b>ಆಧಾರ {b}</b> ಪದ್ಧತಿಯಲ್ಲಿ ಬರೆಯಿರಿ: 10 ರ ಗುಂಪುಗಳ ಬದಲು {b} ಸಂಖ್ಯೆಯ ಗುಂಪುಗಳಲ್ಲಿ ಎಣಿಸುವುದು.",
  "sw.base2":"ಆಧಾರ {b} ಪದ್ಧತಿಯಲ್ಲಿ ಪ್ರತಿ ಸ್ಥಾನದ ಬೆಲೆ ಅದರ ಬಲಗಡೆಯ ಸ್ಥಾನದ {b} ಪಟ್ಟು (ಆಧಾರ 10 ರಲ್ಲಿ: ಬಿಡಿ, ಹತ್ತು, ನೂರು).",
  "sw.base3":"ಆಧಾರ {b} ಪದ್ಧತಿಯಲ್ಲಿ {n} ಎಂಬುದು ({dg}) ಆಗುತ್ತದೆ.",
  "sw.base3s":"ಆಧಾರ {b} ಪದ್ಧತಿಯಲ್ಲಿ {n} ಎಂಬುದು ({dg}) ಆಗುತ್ತದೆ (\";\" ನಡುವಿನ ಪ್ರತಿ ಸಂಖ್ಯೆ ಒಂದು ಸ್ಥಾನ).",
  "sw.baseCheck":"ಪರಿಶೀಲಿಸಿ: {chk} = {n}.",
  "sw.base4":"ಆಧಾರ 60 ಗಡಿಯಾರಗಳಲ್ಲಿ ಇನ್ನೂ ಬದುಕಿದೆ: {n} ಸೆಕೆಂಡುಗಳು = {h} h {mi} min {s} s. ಮಾಯಾ ಜನರು ಆಧಾರ 20 ರಲ್ಲಿ ಎಣಿಸುತ್ತಿದ್ದರು (ಕೈ ಮತ್ತು ಕಾಲಿನ ಬೆರಳುಗಳು).",
  "sw.tryBase":"ಪ್ರಯತ್ನಿಸಿ: ಆಧಾರವನ್ನು 2 ಮಾಡಿ, ಸಂಖ್ಯೆಗೆ ಎಷ್ಟು ಸ್ಥಾನಗಳು ಬೇಕು ಎಂದು ನೋಡಿ.",
  "sw.cen1one":"ಒಂದು ನಗರದ ಜನಸಂಖ್ಯೆ ಭಾರತೀಯ ರೀತಿಯಲ್ಲಿ {ind}. ಅಂತರರಾಷ್ಟ್ರೀಯ ರೀತಿಯಲ್ಲಿ ಇದು {intl}.",
  "sw.cen1":"ಒಂದು ನಗರದ ಜನಸಂಖ್ಯೆ ಭಾರತೀಯ ರೀತಿಯಲ್ಲಿ {ind}. ಅಂತರರಾಷ್ಟ್ರೀಯ ರೀತಿಯಲ್ಲಿ ಇದು {intl}.",
  "sw.cen2":"<b>ಸ್ಥಾನ ಬೆಲೆ</b>: ಒಂದು ಅಂಕಿಯ ಬೆಲೆ ಅದು ಎಲ್ಲಿ ನಿಂತಿದೆ ಎಂಬುದನ್ನು ಅವಲಂಬಿಸಿದೆ. ದೊಡ್ಡ ಸಂಖ್ಯೆಗಳನ್ನು ಓದಲು ಅಲ್ಪವಿರಾಮಗಳು ಅಂಕಿಗಳನ್ನು ಗುಂಪುಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತವೆ.",
  "sw.cen3":"ಭಾರತೀಯ ರೀತಿ ಬಲಗಡೆ 3 ಅಂಕಿಗಳ ಗುಂಪು ಮಾಡಿ, ನಂತರ ಎರಡೆರಡರ ಗುಂಪು ಮಾಡುತ್ತದೆ (ಸಾವಿರ, ಲಕ್ಷ, ಕೋಟಿ). ಅಂತರರಾಷ್ಟ್ರೀಯ ರೀತಿ ಯಾವಾಗಲೂ ಮೂರುಮೂರರ ಗುಂಪು ಮಾಡುತ್ತದೆ (ಸಾವಿರ, ಮಿಲಿಯನ್).",
  "sw.cenSmall":"{ind} ಎಂಬುದು 1 ಲಕ್ಷಕ್ಕಿಂತ (100,000) ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಲಕ್ಷ, ಕೋಟಿ ಮತ್ತು ಮಿಲಿಯನ್ ಇನ್ನೂ ಬೇಕಿಲ್ಲ. 1 ಲಕ್ಷ = 100,000; 1 ಕೋಟಿ = 10,000,000 = 10 ಮಿಲಿಯನ್.",
  "sw.cenBig":"ಆದ್ದರಿಂದ {ind} = {lakh} ಲಕ್ಷ = {crore} ಕೋಟಿ = {mil} ಮಿಲಿಯನ್. 1 ಲಕ್ಷ = 100,000; 1 ಕೋಟಿ = 10,000,000 = 10 ಮಿಲಿಯನ್.",
  "sw.tryCen":"ಪ್ರಯತ್ನಿಸಿ: ಸಂಖ್ಯೆಗೆ ಒಂದು ಸೊನ್ನೆ ಸೇರಿಸಿ, ಎರಡೂ ರೀತಿಗಳಲ್ಲಿ ಅಲ್ಪವಿರಾಮಗಳು ಹೊಸ ಜಾಗಗಳಿಗೆ ಜಿಗಿಯುವುದನ್ನು ನೋಡಿ."
 }
},
kw:{
  en:{law:["lakh and crore","place value","place-value","numeral","number system","indian system","international system","hindu-arabic","tally mark"],
    nb:["shepherd","early counting","body counting","roman numeral","egyptian numeral","base 60","base-60","mayan"],
    ex:{census:["lakh and crore","in lakh","population","indian and international","indian system","international system"],compare:["compare","which is greater","greater","bigger number","nearest thousand","nearest lakh","ascending","descending"],
      tally:["tally","shepherd","sheep","counting marks","body counting"],roman:["roman","egyptian","hieroglyph","mcm","year on a building"],clock:["base 60","base-60","base 20","base-20","babylon","mayan","sexagesimal","in base","base 2","binary"]},
    param:{n:["number"]},
    crore:["crore"],lakh:["lakh"],million:["million"],thousand:["thousand"]},
  es:{law:["lakh y crore","valor posicional","sistema de numeración","numeración","numeral","sistema indio","indoarábig"],
    nb:["pastor","números romanos","numerales romanos","egipci","base 60","maya"],
    ex:{census:["lakh y crore","población","sistema indio","sistema internacional"],compare:["compara","cuál es mayor","mayor","menor","redondea"],tally:["marcas de conteo","pastor","ovejas","conteo"],
      roman:["romano","romanos","egipci","jeroglífic"],clock:["base 60","base 20","babilon","maya","binario","en base"]},
    param:{n:["número"]},
    crore:["crore"],lakh:["lakh"],million:["millón","millones"],thousand:["mil "]},
  hi:{law:["लाख और करोड़","स्थानीय मान","संख्या पद्धति","अंक पद्धति","रोमन","मिलान चिह्न"],
    nb:["चरवाहा","चरवाहे","रोमन","मिस्री","आधार 60"],
    ex:{census:["जनसंख्या","भारतीय और अंतर्राष्ट्रीय","करोड़ में","भारतीय पद्धति"],compare:["तुलना","बड़ी","बड़ा","छोटी","निकटतम"],tally:["मिलान चिह्न","चरवाहा","भेड़","गिनती"],
      roman:["रोमन","मिस्री","चित्रलिपि"],clock:["आधार 60","आधार 20","बेबीलोन","माया","द्विआधारी"]},
    param:{n:["संख्या"]},
    crore:["करोड़","करोड"],lakh:["लाख"],million:["मिलियन"],thousand:["हज़ार","हजार"]},
  te:{law:["లక్షలు, కోట్ల","స్థాన విలువ","సంఖ్యా పద్ధతి","రోమన్","గీత గుర్తు"],
    nb:["కాపరి","రోమన్","ఈజిప్టు","ఆధారం 60"],
    ex:{census:["జనాభా","భారతీయ, అంతర్జాతీయ","కోట్లలో"],compare:["పోల్చ","పెద్దది","చిన్నది","సమీప"],tally:["గీత గుర్తు","కాపరి","గొర్రె","లెక్కింపు"],
      roman:["రోమన్","ఈజిప్టు"],clock:["ఆధారం 60","ఆధారం 20","బాబిలోన్","మాయన్","ద్విసంఖ్యా"]},
    param:{n:["సంఖ్య"]},
    crore:["కోటి","కోట్ల"],lakh:["లక్ష"],million:["మిలియన్"],thousand:["వేల","వేయి"]},
  ta:{law:["லட்சம், கோடி","இட மதிப்பு","எண் முறை","எண்ணுரு","ரோமன்","கணக்குக் கோடு"],
    nb:["இடையன்","ரோமன்","எகிப்திய","அடிமானம் 60"],
    ex:{census:["மக்கள்தொகை","இந்திய முறை","பன்னாட்டு","லட்சத்தில்","கோடியில்"],compare:["ஒப்பிடு","பெரியது","பெரிய எண்","சிறியது","அருகிலுள்ள"],tally:["கணக்குக் கோடு","இடையன்","ஆடு","ஆடுகள்"],
      roman:["ரோமன்","எகிப்திய"],clock:["அடிமானம் 60","அடிமானம் 20","பாபிலோன்","மாயர்","இரும"]},
    param:{n:["எண்"]},
    crore:["கோடி"],lakh:["லட்ச"],million:["மில்லியன்"],thousand:["ஆயிர"]},
  kn:{law:["ಲಕ್ಷ, ಕೋಟಿ","ಸ್ಥಾನ ಬೆಲೆ","ಸಂಖ್ಯಾ ಪದ್ಧತಿ","ರೋಮನ್","ಗೆರೆ ಗುರುತು"],
    nb:["ಕುರುಬ","ರೋಮನ್","ಈಜಿಪ್ಟ್","ಆಧಾರ 60"],
    ex:{census:["ಜನಸಂಖ್ಯೆ","ಭಾರತೀಯ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ","ಕೋಟಿಗಳಲ್ಲಿ","ಲಕ್ಷಗಳಲ್ಲಿ"],compare:["ಹೋಲಿಸಿ","ದೊಡ್ಡದು","ಸಣ್ಣದು","ಹತ್ತಿರದ"],tally:["ಗೆರೆ ಗುರುತು","ಕುರುಬ","ಕುರಿ","ಎಣಿಕೆ"],
      roman:["ರೋಮನ್","ಈಜಿಪ್ಟ್"],clock:["ಆಧಾರ 60","ಆಧಾರ 20","ಬ್ಯಾಬಿಲೋನ್","ಮಾಯನ್","ದ್ವಿಮಾನ"]},
    param:{n:["ಸಂಖ್ಯೆ"]},
    crore:["ಕೋಟಿ"],lakh:["ಲಕ್ಷ"],million:["ಮಿಲಿಯನ್"],thousand:["ಸಾವಿರ"]}
}
});
})(window.TB);
