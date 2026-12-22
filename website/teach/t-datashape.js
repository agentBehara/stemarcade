// Data Displays & Spread (dot plots, histograms, box plots, IQR, MAD) — STEM Arcade Teacher Board topic. One file = one topic: scene,
// numbers, talk points, problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='datashape', tx=TB.tr(ID);
const IQR='I\u2060Q\u2060R', MAD='M\u2060A\u2060D';
const V=['•••','▇▅▂','├▭┤','⇅'];   // dot plot, histogram, box plot, compare two groups
const vi=v=>Math.max(0,V.indexOf(v));
const qz=p=>4.91*(Math.pow(p,0.14)-Math.pow(1-p,0.14));   // normal quantile (Tukey approximation): data are spread evenly, no randomness
const nice=v=>{ if(!(v>0)) return 1; const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
function gen(n,c,s,k,off){ const a=k*0.3, out=[]; for(let i=0;i<n;i++){ const z=qz((i+0.5)/n), y=Math.abs(a)<1e-6?z:(Math.exp(a*z)-1)/a; out.push(Math.max(0,Math.round(c+off+s*y))); } return out; }
const medOf=s=>{ const n=s.length; return n?(n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2):0; };
function summ(a){ const s=a.slice().sort((x,y)=>x-y), n=s.length, mean=s.reduce((x,y)=>x+y,0)/n, med=medOf(s);
  const lo=s.slice(0,Math.floor(n/2)), hi=s.slice(Math.ceil(n/2)), q1=medOf(lo), q3=medOf(hi), iqr=q3-q1;
  const mad=s.reduce((x,v)=>x+Math.abs(v-mean),0)/n, sd=Math.sqrt(s.reduce((x,v)=>x+(v-mean)*(v-mean),0)/n), f1=q1-1.5*iqr, f2=q3+1.5*iqr, out=s.filter(v=>v<f1||v>f2), inn=s.filter(v=>v>=f1&&v<=f2);
  const sk=(mean-med)/(mad||1), shape=sk>0.12?'r':sk<-0.12?'l':'s';
  return {s,n,mean,med,q1,q3,iqr,mad,sd,f1,f2,out,wlo:inn.length?inn[0]:s[0],whi:inn.length?inn[inn.length-1]:s[n-1],min:s[0],max:s[n-1],shape}; }
const STEM=a=>{ const unit=(a.max-a.min)/10<=14?10:100, rows=new Map(); a.s.forEach(v=>{ const st=Math.floor(v/unit), lf=Math.floor((v%unit)/(unit/10)); if(!rows.has(st)) rows.set(st,[]); rows.get(st).push(lf); });
  const lo=Math.floor(a.min/unit), hi=Math.floor(a.max/unit), out=[]; for(let st=lo;st<=hi&&out.length<16;st++) out.push([st,rows.get(st)||[]]); return {unit,out}; };
const txs=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
TB.topic({
id:ID, subj:'math', ord:10.2, short:IQR+" = Q₃ − Q₁",
hint:[],
route:[{re:'stem[- ]?and[- ]?leaf|stem ?plot|tallo y hojas|तना-पत्ती|కాండం-ఆకు|தண்டு-இலை|ಕಾಂಡ-ಎಲೆ|dot ?plot|box ?plot|box[- ]and[- ]whisker|histogram|interquartile|\\biqr\\b|mean absolute deviation|\\bmad\\b|quartile|five[- ]number|statistical question|diagrama de (puntos|caja)|histograma|cuartil|बिंदु आलेख|बॉक्स आलेख|आयतचित्र|चतुर्थक|బిందు చిత్ర|పెట్టె చిత్ర|సోపాన చిత్ర|చతుర్థాంశ|புள்ளி வரைபட|பெட்டி வரைபட|செவ்வக வரைபட|கால்மான|ಬಿಂದು ನಕ್ಷೆ|ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ|ಆಯತಚಿತ್ರ|ಚತುರ್ಥಕ',s:14}],
formula:IQR+' = Q₃ − Q₁ · '+MAD+' = Σ|x − x̄| ÷ n',
params:{ v:{l:'p.v',choice:V}, c:{l:'p.c',u:'',min:1,max:500,step:1}, s:{l:'p.s',u:'',min:0.5,max:100,step:0.5}, k:{l:'p.k',u:'',min:-3,max:3,step:0.5},
  n:{l:'p.n',u:'',min:8,max:40,step:1}, o:{l:'p.o',u:'',min:0,max:900,step:1}, d:{l:'p.d',u:'',min:-100,max:100,step:1} },
examples:[
  {id:'plants',set:{v:V[0],c:24,s:4,k:0,n:20,o:0,d:0},col:'#43a047'},
  {id:'bus',set:{v:V[1],c:20,s:7,k:1.5,n:30,o:0,d:0},col:'#fb8c00'},
  {id:'jump',set:{v:V[2],c:320,s:35,k:-0.5,n:24,o:0,d:0},col:'#8e24aa'},
  {id:'clinic',set:{v:V[3],c:25,s:6,k:0.5,n:20,o:0,d:9},col:'#1e88e5'},
  {id:'stem',set:{v:V[0],c:72,s:12,k:-0.5,n:24,o:0,d:0},col:'#e53935'}
],
calc(p){ const n=clamp(Math.round(p.n),8,40), c=+p.c||0, s=Math.max(0.5,+p.s||0.5), k=clamp(+p.k||0,-3,3), o=Math.max(0,Math.round(+p.o||0)), d=Math.round(+p.d||0);
  const A=gen(n,c,s,k,0); if(o>0) A.push(o); const B=gen(n,c,s,k,d);
  const a=summ(A), b=summ(B), view=vi(p.v), madP=(a.mad+b.mad)/2, diff=b.mean-a.mean;
  const w=Math.max(1,nice((a.max-a.min)/8)), b0=Math.floor(a.min/w)*w, nb=Math.max(1,Math.floor((a.max-b0)/w)+1), bins=new Array(nb).fill(0);
  a.s.forEach(v=>{ bins[clamp(Math.floor((v-b0)/w),0,nb-1)]++; });
  const top=bins.indexOf(Math.max(...bins));
  return {A,B,a,b,view,diff,madP,kM:madP>0?Math.abs(diff)/madP:0,w,b0,nb,bins,top}; },
shapeT(sh){ return tx('sh.'+sh); },
vals(p,r,ex){ const u=exT(this,ex,'u'), w=v=>fmt(v)+u, a=r.a;
  if(ex.id==='stem') return [['n',String(a.n)],[tx('st.min'),fmt(a.min)],['Q₁',fmt(a.q1)],[tx('st.med'),fmt(a.med)],['Q₃',fmt(a.q3)],[tx('st.max'),fmt(a.max)]];
  const rows=[[tx('v.n'),String(a.n)],[tx('v.mean')+' x̄',w(a.mean)],[tx('v.med'),w(a.med)],['Q₁ · Q₃',w(a.q1)+' · '+w(a.q3)],[tx('v.iqr'),w(a.iqr)],[tx('v.mad'),w(a.mad)],[tx('v.range'),w(a.min)+' – '+w(a.max)],[tx('v.shape'),this.shapeT(a.shape)],[tx('v.out'),a.out.length?a.out.map(fmt).join(', ')+u:tx('none')]];
  rows.push([tx('v.sd')+' σ',w(a.sd)]);
  if(r.view===3) rows.push([tx('v.bmean'),w(r.b.mean)],[tx('v.sd')+' σ (B)',w(r.b.sd)],[tx('v.diff'),fmt(r.kM,2)+' × '+tx('v.madu')]);
  return rows; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const T=(k,v)=>tx('sw.'+k,v), f=fmt, u=exT(this,ex,'u'), a=r.a, out=[], w=v=>f(v)+u;
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and units are filled in with {placeholders}.
  out.push(T('s_'+(['plants','bus','jump','clinic','stem'].includes(ex.id)?ex.id:'plants'),{n:a.n}));
  if(ex.id==='stem'){ const S=STEM(a), lu=S.unit/10;
    out.push(T(lu===1?'st1':'st1s',{d:T(S.unit===10?'tens':'hund'),lu:f(lu),x:f(7*S.unit+2*lu)}));
    out.push(T('st2',{lo:f(a.min),hi:f(a.max),m:f(a.med)}));
    out.push(T('st3',{q1:f(a.q1),q3:f(a.q3)}));
    out.push(T('stTry')); return out; }
  out.push(T('v'+r.view));
  out.push(T('ctr',{mn:w(a.mean),md:w(a.med)})+' '+T(a.shape==='s'?'sym':a.shape==='r'?'skR':'skL'));
  if(r.view===1) out.push(T('bin',{w:w(r.w),lo:f(r.b0+r.top*r.w),hi:w(r.b0+(r.top+1)*r.w)}));
  else if(r.view===3){ const z=Math.abs(r.diff)<1e-9, G=T(ex.id==='clinic'?'clinicB':'groupB');
    out.push(T(z?'cmp0':r.diff<0?'cmpLow':'cmpGap',{G,bm:w(r.b.mean),gap:w(Math.abs(r.diff))})+' '+T('mad',{m:w(r.madP)})+' '+(z?'':T('times',{k:f(r.kM,2)})+' ')+T(r.kM<1?'kLow':r.kM>2?'kHigh':'kMid')); }
  else out.push(T('iqr',{q1:f(a.q1,1),q3:f(a.q3,1)+u,i:w(a.iqr)}));
  if(a.out.length) out.push(T('out',{v:a.out.map(f).join(', ')+u}));
  out.push(T(r.view===3?'tryB':'tryO'));
  return out; },
talk(p,r,ex){ if(ex.id==='stem'){ const a=r.a, S=STEM(a), o={n:String(a.n),m:fmt(a.med),lo:fmt(a.min),hi:fmt(a.max),k:String(S.out.length),u:String(S.unit/10)}; return [tx('t1.stem',o),tx('t2.stem',o),tx('t3.stem'),tx('t4.stem')]; }
  const u=exT(this,ex,'u'), a=r.a, o={mean:fmt(a.mean),med:fmt(a.med),u,shape:this.shapeT(a.shape),q1:fmt(a.q1),q3:fmt(a.q3),iqr:fmt(a.iqr),mad:fmt(a.mad),n:a.n,
    w:fmt(r.w),lo:fmt(r.b0+r.top*r.w),hi:fmt(r.b0+(r.top+1)*r.w),f1:fmt(a.f1),f2:fmt(a.f2),diff:fmt(Math.abs(r.diff)),k:fmt(r.kM,2),list:a.out.map(fmt).join(', ')};
  return [tx('t1',o),tx('t2',o),tx('t3.'+r.view,o),tx(a.out.length?'t5.out':'t5.none',o),tx('t4.'+ex.id,o),tx('t6',o),tx(r.view===3?'t7.b':'t7',{sd:fmt(a.sd),sdb:fmt(r.b.sd),mad:fmt(a.mad),u})]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, ph=t>=999?1:(t%7)/7, u=exT(this,ex,'u'), view=r.view, a=r.a;
  sky(c,W,H); c.save();
  if(id==='stem'){ const S=STEM(a), rows=S.out, rh=Math.min(30,400/Math.max(1,rows.length)), shown=t>=999?a.n:Math.max(1,Math.floor(((t%8)/6)*a.n)); let cnt=0;
    label(c,tx('ex.stem'),300,26,THEME.gold,17); txs(c,tx('st.stem'),120,70,THEME.muted,13,'right',110); txs(c,tx('st.leaf'),150,70,THEME.muted,13,'left',200);
    c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(135,82); c.lineTo(135,90+rows.length*rh); c.stroke();
    rows.forEach(([st,lv],i)=>{ const y=96+i*rh; txs(c,String(st),120,y,THEME.ink,Math.min(18,rh*0.7),'right');
      lv.forEach((d,j)=>{ cnt++; if(cnt<=shown) txs(c,String(d),150+j*20,y,THEME.vel,Math.min(18,rh*0.7),'left'); }); });
    readout(c,[tx('st.key',{a:String(rows.length?rows[0][0]:0),b:String(rows.length&&rows[0][1].length?rows[0][1][0]:0),v:fmt(rows.length?rows[0][0]*S.unit+(rows[0][1][0]||0)*S.unit/10:0)}),'n = '+a.n,tx('st.med')+' = '+fmt(a.med),'Q₁ = '+fmt(a.q1)+'   Q₃ = '+fmt(a.q3)],600,80);
    txs(c,tx('st.tip'),770,320,THEME.good,14,'center',330); c.restore(); return; }
  // scenery strip
  if(id==='plants'){ c.fillStyle='#6d4c41'; c.fillRect(0,500,W,40); for(let i=0;i<12;i++){ const x=40+i*80, h=14+((i*7)%5)*4+Math.sin(t*2+i)*2; c.fillStyle='#8d6e63'; c.fillRect(x-12,488,24,14); c.strokeStyle='#43a047'; c.lineWidth=3; c.beginPath(); c.moveTo(x,488); c.lineTo(x,488-h); c.stroke(); c.fillStyle='#66bb6a'; c.beginPath(); c.ellipse(x+6,488-h,7,4,-0.5,0,7); c.fill(); } }
  else if(id==='bus'){ c.fillStyle='#546e7a'; c.fillRect(0,500,W,40); c.fillStyle='#fff'; for(let x=0;x<W;x+=60) c.fillRect(x+10,518,30,4); const bx=((t*90)%(W+160))-160; c.fillStyle='#fbc02d'; rr(c,bx,478,130,36,8); c.fill(); c.fillStyle='#90caf9'; for(let i=0;i<4;i++) c.fillRect(bx+10+i*28,484,20,12); c.fillStyle='#263238'; c.beginPath(); c.arc(bx+28,516,8,0,7); c.arc(bx+102,516,8,0,7); c.fill(); }
  else if(id==='jump'){ c.fillStyle='#e6c78a'; c.fillRect(0,500,W,40); c.fillStyle='#d32f2f'; c.fillRect(60,500,8,40); const jx=80+((t*120)%300); person(c,jx,500-Math.max(0,Math.sin(((t*120)%300)/300*Math.PI))*30,0.45,'#8e24aa'); }
  else { c.fillStyle=THEME.panel; c.fillRect(0,500,W,40); for(let i=0;i<6;i++){ const x=80+i*160; c.fillStyle='#e53935'; c.fillRect(x-3,506,6,20); c.fillRect(x-10,513,20,6); c.fillStyle='#90a4ae'; rr(c,x+20,508,60,18,5); c.fill(); } }
  label(c,exT(this,ex,'what'),70,28,THEME.ink,16,'left');
  label(c,tx('c.v'+view),70,60,THEME.gold,15,'left');
  // axis range (both groups in compare view)
  let lo=a.min, hi=a.max; if(view===3){ lo=Math.min(lo,r.b.min); hi=Math.max(hi,r.b.max); }
  if(view===1){ lo=Math.min(lo,r.b0); hi=Math.max(hi,r.b0+r.nb*r.w); }
  if(hi-lo<1e-9){ lo-=1; hi+=1; } const st=nice((hi-lo)/8); lo=Math.floor(lo/st)*st; hi=Math.ceil(hi/st)*st; if(hi-lo<st) hi=lo+st;
  const X0=70, X1=890, X=v=>X0+(v-lo)/(hi-lo)*(X1-X0);
  const axis=(y,ticks)=>{ c.strokeStyle=THEME.ink; c.lineWidth=2.5; c.beginPath(); c.moveTo(X0-10,y); c.lineTo(X1+10,y); c.stroke();
    if(!ticks) return; c.fillStyle=THEME.ink; c.font='700 13px '+CF; c.textAlign='center'; c.lineWidth=1.5;
    for(let v=lo;v<=hi+1e-9;v+=st){ c.beginPath(); c.moveTo(X(v),y); c.lineTo(X(v),y+7); c.stroke(); c.fillText(fmt(v),X(v),y+22); } };
  const dots=(arr,base,col,avail,k0)=>{ const seen={}; let top=1; arr.forEach(v=>{ seen[v]=(seen[v]||0)+1; top=Math.max(top,seen[v]); });
    const sp=Math.min(18,avail/top), rad=Math.max(2,Math.min(7.5,sp/2-0.5)), cnt={};
    arr.forEach((v,i)=>{ const j=cnt[v]=(cnt[v]||0)+1, kk=clamp((ph*1.6-(k0+i/arr.length)*0.8)/0.12,0,1); if(kk<=0) return;
      const fy=base-rad-2-(j-1)*sp, y=base-avail-20+(fy-(base-avail-20))*(1-(1-kk)*(1-kk));
      const isO=a.out.includes(v)&&arr===r.A; c.fillStyle=isO?THEME.force:col; c.beginPath(); c.arc(X(v),y,rad,0,7); c.fill(); }); };
  const meanMark=(v,y,col,txt)=>{ c.fillStyle=col; c.beginPath(); c.moveTo(X(v),y); c.lineTo(X(v)-8,y+13); c.lineTo(X(v)+8,y+13); c.closePath(); c.fill(); if(txt) label(c,txt,X(v),y+30,col,13); };
  if(view===0){ const base=400; dots(r.A,base,ex.col,200,0); axis(base,true);
    meanMark(a.mean,base+30,THEME.gold,'x̄ = '+fmt(a.mean)); c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(X(a.med),base); c.lineTo(X(a.med),196); c.stroke(); c.setLineDash([]);
    label(c,tx('c.med',{m:fmt(a.med)}),X(a.med),186,THEME.vel,14);
    const mx=X(a.mean), mw=Math.max(2,X(a.mean+a.mad)-mx); c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(mx-mw,470); c.lineTo(mx+mw,470); c.stroke();
    [mx-mw,mx+mw].forEach(x=>{ c.beginPath(); c.moveTo(x,463); c.lineTo(x,477); c.stroke(); }); label(c,'± '+tx('c.mad')+' '+fmt(a.mad),mx+mw+10,470,THEME.good,13,'left'); }
  else if(view===1){ const base=400, mxC=Math.max(...r.bins), hS=200/mxC; axis(base,false);
    c.font='700 13px '+CF; c.textAlign='center'; c.fillStyle=THEME.ink; c.strokeStyle=THEME.ink; c.lineWidth=1.5;
    for(let i=0;i<=r.nb;i++){ const v=r.b0+i*r.w; c.beginPath(); c.moveTo(X(v),base); c.lineTo(X(v),base+7); c.stroke(); if(r.nb<=12||i%2===0) c.fillText(fmt(v),X(v),base+22); }
    r.bins.forEach((f,i)=>{ const kk=clamp(ph*1.5-i*0.06,0,1), h=f*hS*kk, x0=X(r.b0+i*r.w), x1=X(r.b0+(i+1)*r.w);
      c.fillStyle=i===r.top?THEME.gold:ex.col; c.globalAlpha=0.85; c.fillRect(x0,base-h,x1-x0,h); c.globalAlpha=1; c.strokeStyle=THEME.ink; c.lineWidth=1.5; c.strokeRect(x0,base-h,x1-x0,h);
      if(f>0&&kk>=1){ c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.fillText(String(f),(x0+x1)/2,base-h-8,x1-x0+20); } });
    label(c,tx('c.width',{w:fmt(r.w)+u}),X0,450,THEME.muted,14,'left'); meanMark(a.mean,base+30,THEME.gold,'x̄ = '+fmt(a.mean)); }
  else if(view===2){ const base=400, yc=300, bh=40; dots(r.A,236,ex.col,40,0); axis(base,true);
    const kk=clamp(ph*1.4,0,1), sx=(v,w)=>X(a.med)+(X(v)-X(a.med))*w;
    c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(sx(a.wlo,kk),yc); c.lineTo(X(a.q1),yc); c.moveTo(X(a.q3),yc); c.lineTo(sx(a.whi,kk),yc);
    c.moveTo(sx(a.wlo,kk),yc-16); c.lineTo(sx(a.wlo,kk),yc+16); c.moveTo(sx(a.whi,kk),yc-16); c.lineTo(sx(a.whi,kk),yc+16); c.stroke();
    c.fillStyle='rgba(142,36,170,0.25)'; c.fillRect(X(a.q1),yc-bh,X(a.q3)-X(a.q1),2*bh); c.strokeStyle=ex.col; c.lineWidth=3; c.strokeRect(X(a.q1),yc-bh,X(a.q3)-X(a.q1),2*bh);
    c.strokeStyle=THEME.vel; c.lineWidth=4; c.beginPath(); c.moveTo(X(a.med),yc-bh); c.lineTo(X(a.med),yc+bh); c.stroke();
    a.out.forEach(v=>{ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(X(v),yc,7,0,7); c.stroke(); });
    label(c,'Q₁ = '+fmt(a.q1),X(a.q1),yc+bh+18,THEME.ink,13); label(c,'Q₃ = '+fmt(a.q3),X(a.q3),yc+bh+44,THEME.ink,13); label(c,tx('c.med',{m:fmt(a.med)}),X(a.med),yc-bh-14,THEME.vel,13);
    if(kk>=1) label(c,tx('c.iqr')+' = '+fmt(a.iqr)+u,(X(a.q1)+X(a.q3))/2,452,THEME.good,14);
    label(c,tx('c.fence',{f1:fmt(a.f1),f2:fmt(a.f2)}),X1,476,THEME.force,13,'right'); }
  else { const bA=300, bB=420, b=r.b; dots(r.A,bA,ex.col,92,0); dots(r.B,bB,THEME.force,92,0.5); axis(bA,false); axis(bB,true);
    label(c,exT(this,ex,'a'),X0-6,bA+18,ex.col,13,'left'); label(c,exT(this,ex,'b'),X0-6,bB+42,THEME.force,13,'left');
    meanMark(a.mean,bA+4,ex.col,''); meanMark(b.mean,bB+4,THEME.force,'');
    const y=468, xa=X(a.mean), xb=X(b.mean); c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(xa,y); c.lineTo(xb,y); c.moveTo(xa,y-8); c.lineTo(xa,y+8); c.moveTo(xb,y-8); c.lineTo(xb,y+8); c.stroke();
    label(c,tx('c.gap',{d:fmt(Math.abs(r.diff))+u,k:fmt(r.kM,1)}),(xa+xb)/2,y+20,THEME.gold,14); }
  // readout
  const L=[tx('c.mean')+' x̄ = '+fmt(a.mean)+u,tx('c.med',{m:fmt(a.med)+u}),'Q₁ = '+fmt(a.q1)+' · Q₃ = '+fmt(a.q3),tx('c.iqr')+' = '+fmt(a.iqr)+u,tx('c.mad')+' = '+fmt(a.mad)+u];
  if(view===3) L.push(tx('c.bmean')+' = '+fmt(r.b.mean)+u);
  readout(c,L,W-300,14);
  c.restore();
},
problems(p,r,ex){ const u=exT(this,ex,'u'), a=r.a, w=v=>fmt(v)+u;
  if(ex.id==='stem'){ const S=STEM(a), L=pick([[41,45,52,56,58,63,67,67,70,74,79],[12,15,18,21,23,23,27,30,34,36,38],[60,62,65,71,73,78,80,84,86,91,95]]), mid=L[5];
    return [{from:true,q:tx('q1.stem',{n:String(a.n)}),steps:[tx('s1.stem',{h:String((a.n+1)/2)}),tx('st.med')+' = '+fmt(a.med)],ans:tx('st.med')+' = '+fmt(a.med)},
      {q:tx('q2.stem',{l:L.join(', ')}),steps:[[...new Set(L.map(v=>Math.floor(v/10)))].map(st=>st+' | '+L.filter(v=>Math.floor(v/10)===st).map(v=>v%10).join(' ')).join(';  '),tx('s2.stem')],ans:tx('st.med')+' = '+mid},
      {q:tx('q3.stem',{a:String(S.out.length?S.out[0][0]:0)}),steps:[tx('s3.stem'),tx('s3b.stem')],ans:tx('a3.stem')},
      {q:tx('q4.stem'),steps:[tx('s4.stem'),tx('s4b.stem')],ans:tx('a4.stem')}]; }
  const outT=a.out.length?tx('s1o',{list:a.out.map(fmt).join(', ')}):tx('s1n');
  const cur={from:true,q:tx('q1',{what:exT(this,ex,'what'),min:w(a.min),q1:w(a.q1),med:w(a.med),q3:w(a.q3),max:w(a.max)}),
    steps:[`${IQR} = Q₃ − Q₁ = ${fmt(a.q3)} − ${fmt(a.q1)} = ${fmt(a.iqr)}`,tx('s1f',{q1:fmt(a.q1),q3:fmt(a.q3),iqr:fmt(a.iqr),f1:fmt(a.f1),f2:fmt(a.f2)}),outT],ans:tx('a1',{iqr:w(a.iqr),f1:fmt(a.f1),f2:fmt(a.f2)})};
  // 2: seven values → median, quartiles, IQR
  const d2=[]; for(let i=0;i<7;i++) d2.push(rint(10,60)); const s2=d2.slice().sort((x,y)=>x-y);
  const q2={q:tx('q2',{list:d2.join(', ')}),steps:[tx('s.sort',{list:s2.join(', ')}),tx('s2',{m:s2[3],q1:s2[1],q3:s2[5]}),`${IQR} = ${s2[5]} − ${s2[1]} = ${s2[5]-s2[1]}`],ans:`Q₁ = ${s2[1]}, ${tx('c.med',{m:s2[3]})}, Q₃ = ${s2[5]}, ${IQR} = ${s2[5]-s2[1]}`};
  // 3: MAD of five values with a whole-number mean
  const m3=rint(10,30), dv=pick([[-4,-2,0,2,4],[-6,-1,0,3,4],[-5,-3,1,2,5],[-8,-2,1,4,5],[-3,-3,0,2,4]]), d3=dv.map(v=>m3+v), ad=dv.map(Math.abs), sa=ad.reduce((x,y)=>x+y,0);
  const q3={q:tx('q3',{list:d3.join(', ')}),steps:[`x̄ = ${d3.reduce((x,y)=>x+y,0)} ÷ 5 = ${m3}`,tx('s3',{list:ad.join(', ')}),`${MAD} = ${sa} ÷ 5 = ${fmt(sa/5)}`],ans:`${MAD} = ${fmt(sa/5)}`};
  // 4: clean a typing error, then find the median and mean
  const base=rint(20,30), d4=[base-3,base-1,base,base+1,base+2,base+4], bad=base*10+pick([0,1,2]), all=d4.concat([bad]), sm=all.reduce((x,y)=>x+y,0), sc=d4.reduce((x,y)=>x+y,0);
  const q4={q:tx('q4',{list:[d4[2],bad,d4[0],d4[4],d4[1],d4[5],d4[3]].join(', ')}),steps:[tx('s4a',{bad,mean:fmt(sm/7),med:base+1}),tx('s4b',{mean:fmt(sc/6),med:fmt((base+base+1)/2)})],ans:tx('a4',{bad,mean:fmt(sc/6),med:fmt((base+base+1)/2)})};
  // 5: compare two groups by the gap between means in MAD units
  const ma=rint(20,40), md=pick([2,3,4,5]), kk=pick([1,1.5,2,2.5,3]), mb=ma+md*kk;
  const q5={q:tx('q5',{a:ma,b:fmt(mb),m:md}),steps:[`${fmt(mb)} − ${ma} = ${fmt(mb-ma)}`,`${fmt(mb-ma)} ÷ ${md} = ${fmt(kk)}`,tx(kk>=2?'s5b':'s5a')],ans:tx('a5',{k:fmt(kk)})};
  // 6: same mean, different standard deviation
  const m6=rint(10,40), P6=pick([[[-2,-1,0,1,2],[-4,-2,0,2,4]],[[-1,-1,0,1,1],[-3,-3,0,3,3]],[[-2,0,0,0,2],[-4,-1,0,1,4]]]), A6=P6[0].map(v=>m6+v), B6=P6[1].map(v=>m6+v);
  const ss=d=>d.reduce((x,v)=>x+v*v,0), sA=Math.sqrt(ss(P6[0])/5), sB=Math.sqrt(ss(P6[1])/5);
  const q6={q:tx('q6',{a:A6.join(', '),b:B6.join(', ')}),steps:[tx('s6a',{m:m6}),`σA = √((${P6[0].map(v=>v*v).join(' + ')}) ÷ 5) = √${fmt(ss(P6[0])/5)} ≈ ${fmt(sA,2)}`,`σB = √((${P6[1].map(v=>v*v).join(' + ')}) ÷ 5) = √${fmt(ss(P6[1])/5)} ≈ ${fmt(sB,2)}`],ans:tx('a6',{a:fmt(sA,2),b:fmt(sB,2)})};
  return [cur,q2,q3,q4,q5,q6]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase();
  if(x.has(q,K.vbox)) setP('v',V[2],tx('c.v2')); else if(x.has(q,K.vhist)) setP('v',V[1],tx('c.v1')); else if(x.has(q,K.vcmp)) setP('v',V[3],tx('c.v3')); else if(x.has(q,K.vdot)) setP('v',V[0],tx('c.v0'));
  const last=(s,list)=>Math.max(-1,...(list||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ const bef=low.slice(Math.max(0,n.at-24),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'').slice(0,16);
    if(x.has(aft,K.countw)){ n.kind='used'; setP('n',n.v); return; }
    const sc={c:last(bef,K.cw),s:last(bef,K.sw),o:last(bef,K.ow),d:x.has(aft,K.dwa)?99:last(bef,K.dw),n:last(bef,K.nw)};
    const k=Object.keys(sc).filter(k=>sc[k]>=0).sort((a,b)=>sc[b]-sc[a])[0]; if(!k) return; n.kind='used'; setP(k,n.v); }); },
tests:[
  ["en","dot plot of bean plant heights, centre 24 cm, spread 4, 20 plants","plants",{"v":"•••","c":24,"s":4,"n":20}],
  ["en","histogram of bus travel times to school, 30 students, skewed right","bus",{"v":"▇▅▂","n":30}],
  ["en","box plot of long jump distances, median 320 cm, find the IQR","jump",{"v":"├▭┤","c":320}],
  ["en","compare wait times at two clinics: clinic B is 9 minutes longer, mean absolute deviation","clinic",{"v":"⇅","d":9}],
  ["en","long jump box plot with an outlier of 450 cm","jump",{"v":"├▭┤","o":450}],
  ["es","diagrama de puntos de la altura de las plantas de frijol, centro 30 cm","plants",{"v":"•••","c":30}],
  ["es","diagrama de caja del salto de longitud: rango intercuartílico","jump",{"v":"├▭┤"}],
  ["hi","सेम के पौधों की ऊँचाई का बिंदु आलेख, 25 पौधे","plants",{"v":"•••","n":25}],
  ["hi","बस से स्कूल जाने के समय का आयतचित्र","bus",{"v":"▇▅▂"}],
  ["te","రెండు ఆసుపత్రుల్లో వేచి ఉండే సమయం పోల్చండి, సగటు పరమ విచలనం","clinic",{"v":"⇅"}],
  ["te","లాంగ్ జంప్ దూరాల పెట్టె చిత్రం, చతుర్థాంశాలు","jump",{"v":"├▭┤"}],
  ["ta","பள்ளிப் பேருந்து பயண நேரங்களின் செவ்வக வரைபடம், 30 மாணவர்கள்","bus",{"v":"▇▅▂","n":30}],
  ["ta","அவரைச் செடிகளின் உயரம் புள்ளி வரைபடம்","plants",{"v":"•••"}],
  ["kn","ಉದ್ದ ಜಿಗಿತದ ದೂರಗಳ ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ, ಚತುರ್ಥಕಗಳು","jump",{"v":"├▭┤"}],
  ["kn","ಎರಡು ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಕಾಯುವ ಸಮಯ ಹೋಲಿಸಿ, ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನ","clinic",{"v":"⇅"}],
  ["en", "stemplot of 24 class test marks: stem-and-leaf plot", "stem", {"n": 24}],
  ["es", "diagrama de tallo y hojas de las notas de clase", "stem", {}],
  ["hi", "कक्षा परीक्षा अंकों का तना-पत्ती आलेख", "stem", {}],
  ["te", "తరగతి పరీక్ష మార్కుల కాండం-ఆకు పటం", "stem", {}],
  ["ta", "தேர்வு மதிப்பெண்களின் தண்டு-இலை வரைபடம்", "stem", {}],
  ["kn", "ಪರೀಕ್ಷಾ ಅಂಕಗಳ ಕಾಂಡ-ಎಲೆ ಆಲೇಖ", "stem", {}]
],
i18n:{
 en:{
  "sw.s_plants":"The class measured {n} bean plants after 2 weeks, in cm.","sw.s_bus":"{n} students timed their trip to school, in minutes.","sw.s_jump":"{n} long jumps were measured, in cm.","sw.s_clinic":"People waited at two clinics, A and B; we note {n} wait times (in minutes) at clinic A.","sw.s_stem":"A class wrote a test. Here are {n} marks.","sw.tens":"tens digit","sw.hund":"hundreds digit","sw.st1":"A <b>stemplot</b> sorts numbers into rows. The <b>stem</b> (left) is the {d}; each <b>leaf</b> (right) is the next digit. So \"7 | 2\" means {x}.","sw.st1s":"A <b>stemplot</b> sorts numbers into rows. The <b>stem</b> (left) is the {d}; each <b>leaf</b> (right) is the next digit, in steps of {lu}. So \"7 | 2\" means {x}.","sw.st2":"The marks run from {lo} to {hi}. Count to the middle: the <b>median</b> (middle mark) is <b>{m}</b>.","sw.st3":"The middle half of the class scored between {q1} and {q3}. The longest row shows the most common tens group.","sw.stTry":"Try it: move the spread slider. The rows get longer or shorter, and every mark stays visible.","sw.v0":"A <b>dot plot</b> puts one dot above a number line for each value, so piles show what is common.","sw.v1":"A <b>histogram</b> groups values into equal ranges (bins) and draws a bar for how many fall in each.","sw.v2":"A <b>box plot</b> shows the middle half of the data as a box, with the median (middle value) as a line inside.","sw.v3":"To <b>compare two groups</b>, look at how far apart their middles are, and how spread out each group is.","sw.ctr":"Centre: the mean (share equally) is {mn} and the median (middle value) is {md}.","sw.sym":"They are close, so the data is <b>balanced</b> (symmetric).","sw.skR":"The mean is higher: a few big values make a long tail to the right (<b>skewed right</b>).","sw.skL":"The mean is lower: a few small values make a long tail to the left (<b>skewed left</b>).","sw.bin":"Each bar covers {w}. The tallest bar is {lo}–{hi}: the most common range.","sw.clinicB":"Clinic B","sw.groupB":"Group B","sw.cmp0":"{G}'s mean is {bm}, no gap at all: the two groups match.","sw.cmpGap":"{G}'s mean is {bm}, a gap of {gap}.","sw.cmpLow":"{G}'s mean is {bm}, a gap of {gap} (B is lower).","sw.mad":"A typical value sits about {m} from its group's mean.","sw.times":"The gap is {k} times that.","sw.kLow":"Under 1: the groups overlap a lot.","sw.kHigh":"Over 2: the groups are clearly different.","sw.kMid":"Between 1 and 2: some real difference, with overlap.","sw.iqr":"Spread: the middle half of the values lies between {q1} and {q3}, a width of <b>{i}</b> (the IQR, interquartile range). Bigger width means more spread out.","sw.out":"The far value {v} is an <b>outlier</b>. It pulls the mean, but the median hardly moves, so the median is fairer here.","sw.tryB":"Try it: change \"group B is higher by\". The two piles slide apart or together.","sw.tryO":"Try it: add an outlier with the slider and watch the mean move while the median stays.",
  "v.sd":"standard deviation",
  "t7":"Standard deviation σ = √(Σ(x − x̄)² ÷ n) = {sd}{u}: like the MAD ({mad}{u}) it measures spread around the mean, but it squares the gaps, so far-away values count more.",
  "t7.b":"Compare spread with the standard deviation: group A has σ = {sd}{u}, group B has σ = {sdb}{u}. The larger σ means the values are more spread out; compare centres with the mean or median.",
  "q6":"Two groups have the same mean. A: {a}. B: {b}. Find the standard deviation of each and say which group is more spread out.",
  "s6a":"Both means are {m}; find each value's gap from {m}, square, average, then take the square root.",
  "a6":"σA ≈ {a}, σB ≈ {b}: group B is more spread out",
  "name":"Data Displays & Spread: Dot Plots, Histograms, Box Plots",
  "fsub":"Q₁, Q₃ = medians of the lower and upper halves;  MAD = mean distance from the mean;  outlier: below Q₁ − 1.5·IQR or above Q₃ + 1.5·IQR",
  "idea":"A statistical question expects answers that vary. Show the data (dot plot, histogram or box plot), then describe its centre, its spread and its shape.",
  "p.v":"display","p.c":"centre of the data","p.s":"spread","p.k":"skew (− left, + right)","p.n":"how many values","p.o":"add an outlier (0 = none)","p.d":"group B is higher by",
  "ex.plants":"🌱 Bean plant heights","ex.bus":"🚌 Travel time to school","ex.jump":"🏃 Long jump distances","ex.clinic":"🏥 Wait times at two clinics",
  "plants.what":"🌱 bean plant heights after 2 weeks (cm)","bus.what":"🚌 minutes from home to school","jump.what":"🏃 long jump distances (cm)","clinic.what":"🏥 minutes waited at two clinics",
  "plants.u":" cm","bus.u":" min","jump.u":" cm","clinic.u":" min","plants.a":"A","plants.b":"B","bus.a":"A","bus.b":"B","jump.a":"A","jump.b":"B","clinic.a":"Clinic A","clinic.b":"Clinic B",
  "v.n":"values","v.mean":"mean","v.med":"median","v.iqr":"IQR (Q₃ − Q₁)","v.mad":"MAD","v.range":"min – max","v.shape":"shape","v.out":"outliers","v.bmean":"mean of group B","v.diff":"gap between means","v.madu":"MAD",
  "none":"none","sh.s":"roughly symmetric","sh.r":"skewed right (long tail of high values)","sh.l":"skewed left (long tail of low values)",
  "t1":"Centre: mean = {mean}{u}, median = {med}{u}. Shape: {shape}.",
  "t2":"Spread: Q₁ = {q1}, Q₃ = {q3}, so IQR = {iqr}{u}: the middle half of the data. MAD = {mad}{u}: on average a value lies that far from the mean.",
  "t3.0":"Dot plot: each of the {n} dots is one value. Stacks show clusters, gaps and peaks at a glance.",
  "t3.1":"Histogram: values are grouped in equal intervals of width {w}{u}; the bars touch because the intervals touch. The tallest bar is {lo}–{hi}{u}.",
  "t3.2":"Box plot: the box runs from Q₁ to Q₃ with the median inside; the whiskers reach the lowest and highest values that are not outliers. Outlier fences: {f1} and {f2}{u}.",
  "t3.3":"The two means are {diff}{u} apart, about {k} MADs. Under 1 MAD the groups overlap a lot; above 2 MADs they are clearly different.",
  "t5.out":"Outlier {list}{u}: it pulls the mean ({mean}) but hardly moves the median ({med}). For skewed data or outliers report the median and IQR.",
  "t5.none":"No outliers now. Add one with the slider: the mean moves, the median and IQR barely change. For symmetric data the mean and MAD work well.",
  "t4.plants":"Statistical question: 'How tall are the bean plants in our class?' — answers vary. 'How tall is my plant?' has one answer, so it is not a statistical question.",
  "t4.bus":"Travel times are skewed right: a few students live far away. The median ({med}{u}) describes a typical student better than the mean ({mean}{u}).",
  "t4.jump":"Coaches use box plots to compare athletes: a short box means the jumps are consistent.",
  "t4.clinic":"To compare two groups, look at the gap between the centres and at the spread: a small gap with a big spread may be just chance.",
  "t6":"Before plotting, clean the data: sort it, fix typing errors (a 250 among values near 25), and keep only the group the question asks about.",
  "q1":"On the board ({what}): min = {min}, Q₁ = {q1}, median = {med}, Q₃ = {q3}, max = {max}. Find the IQR and the outlier fences. Are there outliers?",
  "s1f":"Fences: {q1} − 1.5 × {iqr} = {f1} and {q3} + 1.5 × {iqr} = {f2}","s1o":"Outside the fences: {list}","s1n":"No value lies outside the fences: no outliers",
  "a1":"IQR = {iqr}; fences {f1} and {f2}",
  "q2":"Seven students' scores are {list}. Find the median, Q₁, Q₃ and the IQR.","s.sort":"Sort: {list}","s2":"Median = 4th value = {m}; Q₁ = middle of the lower three = {q1}; Q₃ = middle of the upper three = {q3}",
  "q3":"Find the mean absolute deviation (MAD) of {list}.","s3":"Distances from the mean: {list}",
  "q4":"A class typed its pulse rates: {list}. One value is a typing error. Clean the data, then find the mean and the median.",
  "s4a":"{bad} is far from the rest (a missing decimal point). With it: mean = {mean}, median = {med}","s4b":"Without it: mean = {mean}, median = {med}","a4":"remove {bad}: mean = {mean}, median = {med}",
  "q5":"Class A's mean is {a}, class B's mean is {b}, and both have MAD = {m}. How many MADs apart are the means?","s5a":"Under 2 MADs: the groups overlap a lot","s5b":"2 MADs or more: a clear difference","a5":"{k} MADs",
  "c.v0":"dot plot","c.v1":"histogram","c.v2":"box plot","c.v3":"compare two groups","c.med":"median = {m}","c.mean":"mean","c.iqr":"IQR","c.mad":"MAD","c.bmean":"mean B",
  "c.width":"interval width {w}","c.fence":"fences {f1} and {f2}","c.gap":"gap {d} ≈ {k} MAD",
  "ex.stem":"🌿 Stemplot of class test marks",
  "stem.u":"",
  "st.min":"minimum",
  "st.max":"maximum",
  "st.med":"median",
  "st.stem":"stem",
  "st.leaf":"leaves",
  "st.key":"key: {a} | {b} = {v}",
  "st.tip":"keeps every value and shows the shape",
  "t1.stem":"{n} marks in a stemplot: each stem is the tens digit, each leaf the units digit. Values run from {lo} to {hi}; the median is {m}.",
  "t2.stem":"Reading the stemplot sideways shows the shape like a histogram, but every original value stays visible. Here there are {k} stems.",
  "t3.stem":"Ask: which mark is most common? Where is the gap? Is the shape skewed?",
  "t4.stem":"Stemplots suit small data sets (about 15 to 50 values). For bigger sets use a histogram or a box plot.",
  "q1.stem":"On the board: a stemplot of {n} marks. How do you find the median from it?",
  "s1.stem":"count leaves from the smallest to position {h}",
  "q2.stem":"Make a stemplot of these marks: {l}. What is the median?",
  "s2.stem":"order the leaves on each stem, then count to the middle value",
  "q3.stem":"In a stemplot the first row is \"{a} | 2 5\". What do the leaves mean?",
  "s3.stem":"stem = leading digit(s), leaf = last digit",
  "s3b.stem":"each leaf is one value",
  "a3.stem":"two values with that stem, ending in 2 and 5",
  "q4.stem":"Why might a teacher choose a stemplot instead of a histogram for 20 test marks?",
  "s4.stem":"a histogram groups values into bars and hides each one",
  "s4b.stem":"a stemplot keeps each value and still shows the shape",
  "a4.stem":"it shows the shape and keeps every individual mark"
 },
 es:{
  "sw.s_plants":"La clase midió {n} plantas de frijol después de 2 semanas, en cm.","sw.s_bus":"{n} estudiantes cronometraron su viaje a la escuela, en minutos.","sw.s_jump":"Se midieron {n} saltos de longitud, en cm.","sw.s_clinic":"La gente esperó en dos clínicas, A y B; anotamos {n} tiempos de espera (en minutos) en la clínica A.","sw.s_stem":"Una clase hizo un examen. Aquí hay {n} notas.","sw.tens":"dígito de las decenas","sw.hund":"dígito de las centenas","sw.st1":"Un <b>diagrama de tallo y hojas</b> ordena los números en filas. El <b>tallo</b> (izquierda) es el {d}; cada <b>hoja</b> (derecha) es el dígito siguiente. Así, \"7 | 2\" significa {x}.","sw.st1s":"Un <b>diagrama de tallo y hojas</b> ordena los números en filas. El <b>tallo</b> (izquierda) es el {d}; cada <b>hoja</b> (derecha) es el dígito siguiente, en pasos de {lu}. Así, \"7 | 2\" significa {x}.","sw.st2":"Las notas van de {lo} a {hi}. Cuenta hasta el medio: la <b>mediana</b> (la nota del medio) es <b>{m}</b>.","sw.st3":"La mitad central de la clase sacó entre {q1} y {q3}. La fila más larga muestra el grupo de decenas más frecuente.","sw.stTry":"Pruébalo: mueve el control de la dispersión. Las filas se alargan o se acortan, y todas las notas siguen a la vista.","sw.v0":"Un <b>diagrama de puntos</b> pone un punto sobre una recta numérica por cada valor, así los montones muestran lo más frecuente.","sw.v1":"Un <b>histograma</b> agrupa los valores en intervalos iguales y dibuja una barra con cuántos caen en cada uno.","sw.v2":"Un <b>diagrama de caja</b> muestra la mitad central de los datos como una caja, con la mediana (el valor del medio) como una línea dentro.","sw.v3":"Para <b>comparar dos grupos</b>, mira qué tan separados están sus centros y qué tan dispersos están los datos de cada grupo.","sw.ctr":"Centro: la media (repartir por igual) es {mn} y la mediana (el valor del medio) es {md}.","sw.sym":"Están cerca, así que los datos están <b>equilibrados</b> (simétricos).","sw.skR":"La media es mayor: unos pocos valores grandes forman una cola larga a la derecha (<b>sesgo a la derecha</b>).","sw.skL":"La media es menor: unos pocos valores pequeños forman una cola larga a la izquierda (<b>sesgo a la izquierda</b>).","sw.bin":"Cada barra cubre {w}. La barra más alta es {lo}–{hi}: el intervalo más frecuente.","sw.clinicB":"la clínica B","sw.groupB":"el grupo B","sw.cmp0":"La media de {G} es {bm}, sin ninguna diferencia: los dos grupos coinciden.","sw.cmpGap":"La media de {G} es {bm}, una diferencia de {gap}.","sw.cmpLow":"La media de {G} es {bm}, una diferencia de {gap} (B es menor).","sw.mad":"Un valor típico está a unos {m} de la media de su grupo.","sw.times":"La diferencia es {k} veces eso.","sw.kLow":"Menos de 1: los grupos se solapan mucho.","sw.kHigh":"Más de 2: los grupos son claramente distintos.","sw.kMid":"Entre 1 y 2: hay una diferencia real, con solapamiento.","sw.iqr":"Dispersión: la mitad central de los valores está entre {q1} y {q3}, un ancho de <b>{i}</b> (el RIC, rango intercuartílico). Más ancho significa más disperso.","sw.out":"El valor lejano {v} es un <b>valor atípico</b>. Tira de la media, pero la mediana casi no se mueve, así que aquí la mediana es más justa.","sw.tryB":"Pruébalo: cambia \"el grupo B es mayor en\". Los dos montones se separan o se juntan.","sw.tryO":"Pruébalo: añade un valor atípico con el control y mira cómo se mueve la media mientras la mediana se queda.",
  "v.sd":"desviación típica",
  "t7":"Desviación típica σ = √(Σ(x − x̄)² ÷ n) = {sd}{u}: como la DMA ({mad}{u}) mide la dispersión alrededor de la media, pero eleva al cuadrado las distancias, así que los valores lejanos pesan más.",
  "t7.b":"Compara la dispersión con la desviación típica: el grupo A tiene σ = {sd}{u} y el B, σ = {sdb}{u}. Una σ mayor significa datos más dispersos; el centro se compara con la media o la mediana.",
  "q6":"Dos grupos tienen la misma media. A: {a}. B: {b}. Halla la desviación típica de cada uno y di cuál está más disperso.",
  "s6a":"Las dos medias son {m}; resta {m} a cada valor, eleva al cuadrado, promedia y saca la raíz cuadrada.",
  "a6":"σA ≈ {a}, σB ≈ {b}: el grupo B está más disperso",
  "name":"Representación y dispersión de datos: puntos, histogramas, cajas",
  "fsub":"Q₁, Q₃ = medianas de la mitad inferior y superior;  DMA = distancia media a la media;  atípico: bajo Q₁ − 1,5·RIC o sobre Q₃ + 1,5·RIC",
  "idea":"Una pregunta estadística espera respuestas que varían. Muestra los datos (diagrama de puntos, histograma o diagrama de caja) y describe su centro, su dispersión y su forma.",
  "p.v":"representación","p.c":"centro de los datos","p.s":"dispersión","p.k":"sesgo (− izquierda, + derecha)","p.n":"cuántos datos","p.o":"añadir un valor atípico (0 = ninguno)","p.d":"el grupo B es mayor en",
  "ex.plants":"🌱 Altura de plantas de frijol","ex.bus":"🚌 Tiempo de viaje a la escuela","ex.jump":"🏃 Saltos de longitud","ex.clinic":"🏥 Espera en dos clínicas",
  "plants.what":"🌱 altura de plantas de frijol a las 2 semanas (cm)","bus.what":"🚌 minutos de casa a la escuela","jump.what":"🏃 saltos de longitud (cm)","clinic.what":"🏥 minutos de espera en dos clínicas",
  "plants.u":" cm","bus.u":" minutos","jump.u":" cm","clinic.u":" minutos","plants.a":"A","plants.b":"B","bus.a":"A","bus.b":"B","jump.a":"A","jump.b":"B","clinic.a":"Clínica A","clinic.b":"Clínica B",
  "v.n":"datos","v.mean":"media","v.med":"mediana","v.iqr":"RIC (Q₃ − Q₁)","v.mad":"DMA","v.range":"mín – máx","v.shape":"forma","v.out":"valores atípicos","v.bmean":"media del grupo B","v.diff":"distancia entre medias","v.madu":"DMA",
  "none":"ninguno","sh.s":"casi simétrica","sh.r":"sesgada a la derecha (cola larga de valores altos)","sh.l":"sesgada a la izquierda (cola larga de valores bajos)",
  "t1":"Centro: media = {mean}{u}, mediana = {med}{u}. Forma: {shape}.",
  "t2":"Dispersión: Q₁ = {q1}, Q₃ = {q3}, así que RIC = {iqr}{u}: la mitad central de los datos. DMA = {mad}{u}: en promedio un dato está a esa distancia de la media.",
  "t3.0":"Diagrama de puntos: cada uno de los {n} puntos es un dato. Las pilas muestran grupos, huecos y picos de un vistazo.",
  "t3.1":"Histograma: los datos se agrupan en intervalos iguales de ancho {w}{u}; las barras se tocan porque los intervalos se tocan. La barra más alta es {lo}–{hi}{u}.",
  "t3.2":"Diagrama de caja: la caja va de Q₁ a Q₃ con la mediana dentro; los bigotes llegan al menor y al mayor dato que no son atípicos. Límites de atípicos: {f1} y {f2}{u}.",
  "t3.3":"Las dos medias están a {diff}{u}, unas {k} DMA. Con menos de 1 DMA los grupos se solapan mucho; con más de 2 son claramente distintos.",
  "t5.out":"Valor atípico {list}{u}: arrastra la media ({mean}) pero casi no mueve la mediana ({med}). Con datos sesgados o atípicos, usa la mediana y el RIC.",
  "t5.none":"Ahora no hay atípicos. Añade uno con el deslizador: la media se mueve, la mediana y el RIC casi no cambian. Con datos simétricos, la media y la DMA funcionan bien.",
  "t4.plants":"Pregunta estadística: «¿Cuánto miden las plantas de frijol de la clase?» — las respuestas varían. «¿Cuánto mide mi planta?» tiene una sola respuesta: no es estadística.",
  "t4.bus":"Los tiempos de viaje están sesgados a la derecha: unos pocos viven lejos. La mediana ({med}{u}) describe mejor al estudiante típico que la media ({mean}{u}).",
  "t4.jump":"Los entrenadores comparan atletas con diagramas de caja: una caja corta significa saltos constantes.",
  "t4.clinic":"Para comparar dos grupos mira la distancia entre los centros y la dispersión: una distancia pequeña con mucha dispersión puede ser casualidad.",
  "t6":"Antes de graficar, limpia los datos: ordénalos, corrige errores de escritura (un 250 entre datos cerca de 25) y quédate solo con el grupo de la pregunta.",
  "q1":"En la pizarra ({what}): mín = {min}, Q₁ = {q1}, mediana = {med}, Q₃ = {q3}, máx = {max}. Halla el RIC y los límites de atípicos. ¿Hay atípicos?",
  "s1f":"Límites: {q1} − 1,5 × {iqr} = {f1} y {q3} + 1,5 × {iqr} = {f2}","s1o":"Fuera de los límites: {list}","s1n":"Ningún dato queda fuera: no hay atípicos",
  "a1":"RIC = {iqr}; límites {f1} y {f2}",
  "q2":"Las notas de siete estudiantes son {list}. Halla la mediana, Q₁, Q₃ y el RIC.","s.sort":"Ordena: {list}","s2":"Mediana = 4.º dato = {m}; Q₁ = centro de los tres menores = {q1}; Q₃ = centro de los tres mayores = {q3}",
  "q3":"Halla la desviación media absoluta (DMA) de {list}.","s3":"Distancias a la media: {list}",
  "q4":"Una clase escribió sus pulsaciones: {list}. Un dato es un error de escritura. Limpia los datos y halla la media y la mediana.",
  "s4a":"{bad} está muy lejos del resto (falta una coma decimal). Con él: media = {mean}, mediana = {med}","s4b":"Sin él: media = {mean}, mediana = {med}","a4":"quitar {bad}: media = {mean}, mediana = {med}",
  "q5":"La media de la clase A es {a}, la de la clase B es {b}, y ambas tienen DMA = {m}. ¿A cuántas DMA están las medias?","s5a":"Menos de 2 DMA: los grupos se solapan mucho","s5b":"2 DMA o más: diferencia clara","a5":"{k} DMA",
  "c.v0":"diagrama de puntos","c.v1":"histograma","c.v2":"diagrama de caja","c.v3":"comparar dos grupos","c.med":"mediana = {m}","c.mean":"media","c.iqr":"RIC","c.mad":"DMA","c.bmean":"media B",
  "c.width":"ancho del intervalo {w}","c.fence":"límites {f1} y {f2}","c.gap":"distancia {d} ≈ {k} DMA",
  "ex.stem":"🌿 Diagrama de tallo y hojas de notas",
  "stem.u":"",
  "st.min":"mínimo",
  "st.max":"máximo",
  "st.med":"mediana",
  "st.stem":"tallo",
  "st.leaf":"hojas",
  "st.key":"clave: {a} | {b} = {v}",
  "st.tip":"guarda cada valor y muestra la forma",
  "t1.stem":"{n} notas en un diagrama de tallo y hojas: cada tallo es la cifra de las decenas y cada hoja la de las unidades. Los valores van de {lo} a {hi}; la mediana es {m}.",
  "t2.stem":"Mirado de lado, muestra la forma como un histograma, pero se ven todos los valores originales. Aquí hay {k} tallos.",
  "t3.stem":"Pregunta: ¿qué nota es la más frecuente? ¿Dónde hay un hueco? ¿La forma es asimétrica?",
  "t4.stem":"Sirve para conjuntos pequeños (unos 15 a 50 valores). Para más datos, usa un histograma o un diagrama de caja.",
  "q1.stem":"En la pizarra: un diagrama de tallo y hojas de {n} notas. ¿Cómo hallas la mediana?",
  "s1.stem":"cuenta hojas desde la menor hasta la posición {h}",
  "q2.stem":"Haz un diagrama de tallo y hojas con estas notas: {l}. ¿Cuál es la mediana?",
  "s2.stem":"ordena las hojas de cada tallo y cuenta hasta el valor central",
  "q3.stem":"En un diagrama de tallo y hojas la primera fila es «{a} | 2 5». ¿Qué significan las hojas?",
  "s3.stem":"tallo = cifra(s) inicial(es), hoja = última cifra",
  "s3b.stem":"cada hoja es un valor",
  "a3.stem":"dos valores con ese tallo, terminados en 2 y 5",
  "q4.stem":"¿Por qué un profesor elegiría tallo y hojas en vez de histograma para 20 notas?",
  "s4.stem":"el histograma agrupa en barras y oculta cada valor",
  "s4b.stem":"el tallo y hojas guarda cada valor y muestra la forma",
  "a4.stem":"muestra la forma y conserva cada nota"
 },
 hi:{
  "sw.s_plants":"कक्षा ने 2 हफ़्ते बाद सेम के {n} पौधों को cm में मापा।","sw.s_bus":"{n} विद्यार्थियों ने स्कूल पहुँचने का समय मिनटों में नापा।","sw.s_jump":"{n} लंबी कूदें cm में मापी गईं।","sw.s_clinic":"लोगों ने दो दवाखानों, A और B, में प्रतीक्षा की; हम दवाखाना A के {n} प्रतीक्षा समय (मिनट में) लिखते हैं।","sw.s_stem":"एक कक्षा ने परीक्षा दी। ये हैं {n} अंक।","sw.tens":"दहाई का अंक","sw.hund":"सैकड़े का अंक","sw.st1":"<b>तना-पत्ती आलेख</b> संख्याओं को पंक्तियों में छाँटता है। <b>तना</b> (बाएँ) {d} है; हर <b>पत्ती</b> (दाएँ) अगला अंक है। तो \"7 | 2\" का अर्थ है {x}।","sw.st1s":"<b>तना-पत्ती आलेख</b> संख्याओं को पंक्तियों में छाँटता है। <b>तना</b> (बाएँ) {d} है; हर <b>पत्ती</b> (दाएँ) अगला अंक है, {lu} के कदमों में। तो \"7 | 2\" का अर्थ है {x}।","sw.st2":"अंक {lo} से {hi} तक हैं। बीच तक गिनो: <b>माध्यक</b> (बीच वाला अंक) <b>{m}</b> है।","sw.st3":"कक्षा के बीच वाले आधे विद्यार्थियों के अंक {q1} और {q3} के बीच हैं। सबसे लंबी पंक्ति सबसे आम दहाई समूह दिखाती है।","sw.stTry":"करके देखो: फैलाव वाला स्लाइडर खिसकाओ। पंक्तियाँ लंबी या छोटी होती हैं, और हर अंक दिखता रहता है।","sw.v0":"<b>बिंदु आलेख</b> हर मान के लिए संख्या रेखा के ऊपर एक बिंदु लगाता है, इसलिए ढेर दिखाते हैं कि क्या आम है।","sw.v1":"<b>आयतचित्र</b> मानों को बराबर परिसरों (वर्गों) में बाँटता है और हर एक में कितने आए उसका दंड बनाता है।","sw.v2":"<b>बॉक्स आलेख</b> आँकड़ों के बीच वाले आधे हिस्से को एक डिब्बे के रूप में दिखाता है, और माध्यक (बीच वाला मान) अंदर एक रेखा है।","sw.v3":"<b>दो समूहों की तुलना</b> के लिए देखो कि उनके बीच के मान कितने दूर हैं, और हर समूह कितना फैला है।","sw.ctr":"केंद्र: माध्य (बराबर बाँटना) {mn} है और माध्यक (बीच वाला मान) {md} है।","sw.sym":"दोनों पास हैं, इसलिए आँकड़े <b>संतुलित</b> (सममित) हैं।","sw.skR":"माध्य बड़ा है: कुछ बड़े मान दाईं ओर लंबी पूँछ बनाते हैं (<b>दाईं ओर विषम</b>)।","sw.skL":"माध्य छोटा है: कुछ छोटे मान बाईं ओर लंबी पूँछ बनाते हैं (<b>बाईं ओर विषम</b>)।","sw.bin":"हर दंड {w} घेरता है। सबसे ऊँचा दंड {lo}–{hi} है: सबसे आम परिसर।","sw.clinicB":"दवाखाना B","sw.groupB":"समूह B","sw.cmp0":"{G} का माध्य {bm} है, कोई अंतर नहीं: दोनों समूह बराबर हैं।","sw.cmpGap":"{G} का माध्य {bm} है, यानी {gap} का अंतर।","sw.cmpLow":"{G} का माध्य {bm} है, यानी {gap} का अंतर (B कम है)।","sw.mad":"एक सामान्य मान अपने समूह के माध्य से लगभग {m} दूर होता है।","sw.times":"अंतर इसका {k} गुना है।","sw.kLow":"1 से कम: समूह बहुत हद तक एक-दूसरे पर चढ़े हुए हैं।","sw.kHigh":"2 से ज़्यादा: समूह साफ़ अलग हैं।","sw.kMid":"1 और 2 के बीच: कुछ असली अंतर, पर कुछ मेल भी।","sw.iqr":"फैलाव: बीच वाले आधे मान {q1} और {q3} के बीच हैं, यानी चौड़ाई <b>{i}</b> (अंतर-चतुर्थक परिसर)। ज़्यादा चौड़ाई का अर्थ है ज़्यादा फैलाव।","sw.out":"दूर वाला मान {v} एक <b>बाह्य मान</b> है। यह माध्य को खींचता है, पर माध्यक मुश्किल से हिलता है, इसलिए यहाँ माध्यक ज़्यादा ठीक है।","sw.tryB":"करके देखो: \"समूह B कितना अधिक\" बदलो। दोनों ढेर दूर या पास खिसकते हैं।","sw.tryO":"करके देखो: स्लाइडर से एक बाह्य मान जोड़ो और देखो कि माध्य हिलता है जबकि माध्यक वहीं रहता है।",
  "v.sd":"मानक विचलन",
  "t7":"मानक विचलन σ = √(Σ(x − x̄)² ÷ n) = {sd}{u}: माध्य निरपेक्ष विचलन ({mad}{u}) की तरह यह माध्य के चारों ओर फैलाव मापता है, पर अंतरों का वर्ग लेता है, इसलिए दूर के मान अधिक गिने जाते हैं।",
  "t7.b":"मानक विचलन से फैलाव की तुलना: समूह A का σ = {sd}{u}, समूह B का σ = {sdb}{u}। बड़ा σ यानी मान अधिक फैले हैं; केंद्र की तुलना माध्य या माध्यिका से कीजिए।",
  "q6":"दो समूहों का माध्य समान है। A: {a}। B: {b}। हर एक का मानक विचलन ज्ञात कीजिए और बताइए कौन-सा अधिक फैला है।",
  "s6a":"दोनों माध्य {m} हैं; हर मान का {m} से अंतर लीजिए, वर्ग कीजिए, औसत लीजिए, फिर वर्गमूल।",
  "a6":"σA ≈ {a}, σB ≈ {b}: समूह B अधिक फैला है",
  "name":"आँकड़ों का प्रदर्शन और फैलाव: बिंदु आलेख, आयतचित्र, बॉक्स आलेख",
  "fsub":"Q₁, Q₃ = निचले और ऊपरी आधे भाग के माध्यक;  माध्य निरपेक्ष विचलन = माध्य से औसत दूरी;  बाह्य मान: Q₁ − 1.5 × परिसर से नीचे या Q₃ + 1.5 × परिसर से ऊपर",
  "idea":"सांख्यिकीय प्रश्न के उत्तर अलग-अलग होते हैं। आँकड़ों को दिखाइए (बिंदु आलेख, आयतचित्र या बॉक्स आलेख), फिर उनका केंद्र, फैलाव और आकार बताइए।",
  "p.v":"प्रदर्शन","p.c":"आँकड़ों का केंद्र","p.s":"फैलाव","p.k":"विषमता (− बाएँ, + दाएँ)","p.n":"कितने मान","p.o":"एक बाह्य मान जोड़ें (0 = कोई नहीं)","p.d":"समूह B कितना अधिक",
  "ex.plants":"🌱 सेम के पौधों की ऊँचाई","ex.bus":"🚌 स्कूल पहुँचने का समय","ex.jump":"🏃 लंबी कूद की दूरियाँ","ex.clinic":"🏥 दो दवाखानों में प्रतीक्षा",
  "plants.what":"🌱 2 सप्ताह बाद सेम के पौधों की ऊँचाई (cm)","bus.what":"🚌 घर से स्कूल तक के मिनट","jump.what":"🏃 लंबी कूद की दूरियाँ (cm)","clinic.what":"🏥 दो दवाखानों में प्रतीक्षा के मिनट",
  "plants.u":" cm","bus.u":" मिनट","jump.u":" cm","clinic.u":" मिनट","plants.a":"A","plants.b":"B","bus.a":"A","bus.b":"B","jump.a":"A","jump.b":"B","clinic.a":"दवाखाना A","clinic.b":"दवाखाना B",
  "v.n":"मान","v.mean":"माध्य","v.med":"माध्यक","v.iqr":"अंतर-चतुर्थक परिसर (Q₃ − Q₁)","v.mad":"माध्य निरपेक्ष विचलन","v.range":"न्यूनतम – अधिकतम","v.shape":"आकार","v.out":"बाह्य मान","v.bmean":"समूह B का माध्य","v.diff":"माध्यों का अंतर","v.madu":"निरपेक्ष विचलन",
  "none":"कोई नहीं","sh.s":"लगभग सममित","sh.r":"दाईं ओर विषम (बड़े मानों की लंबी पूँछ)","sh.l":"बाईं ओर विषम (छोटे मानों की लंबी पूँछ)",
  "t1":"केंद्र: माध्य = {mean}{u}, माध्यक = {med}{u}। आकार: {shape}।",
  "t2":"फैलाव: Q₁ = {q1}, Q₃ = {q3}, इसलिए अंतर-चतुर्थक परिसर = {iqr}{u}: आँकड़ों का बीच का आधा भाग। माध्य निरपेक्ष विचलन = {mad}{u}: औसतन एक मान माध्य से इतनी दूर है।",
  "t3.0":"बिंदु आलेख: {n} बिंदुओं में से हर बिंदु एक मान है। ढेर से समूह, खाली जगहें और शिखर तुरंत दिखते हैं।",
  "t3.1":"आयतचित्र: मानों को {w}{u} चौड़ाई के बराबर अंतरालों में बाँटा जाता है; अंतराल जुड़े हैं, इसलिए दंड भी जुड़े हैं। सबसे ऊँचा दंड {lo}–{hi}{u} है।",
  "t3.2":"बॉक्स आलेख: बॉक्स Q₁ से Q₃ तक है और माध्यक उसके अंदर; मूँछें बाह्य मानों को छोड़कर सबसे छोटे और सबसे बड़े मान तक जाती हैं। सीमाएँ: {f1} और {f2}{u}।",
  "t3.3":"दोनों माध्यों में {diff}{u} का अंतर है, लगभग {k} निरपेक्ष विचलन। 1 से कम पर समूह बहुत मिलते हैं; 2 से अधिक पर साफ़ अलग हैं।",
  "t5.out":"बाह्य मान {list}{u}: यह माध्य ({mean}) को खींचता है पर माध्यक ({med}) लगभग नहीं बदलता। विषम आँकड़ों या बाह्य मानों में माध्यक और अंतर-चतुर्थक परिसर बताइए।",
  "t5.none":"अभी कोई बाह्य मान नहीं है। स्लाइडर से एक जोड़िए: माध्य हिलता है, माध्यक और अंतर-चतुर्थक परिसर लगभग नहीं बदलते। सममित आँकड़ों में माध्य और निरपेक्ष विचलन ठीक हैं।",
  "t4.plants":"सांख्यिकीय प्रश्न: 'हमारी कक्षा के सेम के पौधे कितने ऊँचे हैं?' — उत्तर अलग-अलग हैं। 'मेरा पौधा कितना ऊँचा है?' का एक ही उत्तर है, इसलिए वह सांख्यिकीय प्रश्न नहीं।",
  "t4.bus":"यात्रा के समय दाईं ओर विषम हैं: कुछ विद्यार्थी दूर रहते हैं। सामान्य विद्यार्थी के लिए माध्यक ({med}{u}) माध्य ({mean}{u}) से बेहतर है।",
  "t4.jump":"प्रशिक्षक खिलाड़ियों की तुलना बॉक्स आलेख से करते हैं: छोटा बॉक्स मतलब कूदें एक जैसी हैं।",
  "t4.clinic":"दो समूहों की तुलना में केंद्रों का अंतर और फैलाव दोनों देखिए: बड़े फैलाव के साथ छोटा अंतर संयोग भी हो सकता है।",
  "t6":"आलेख से पहले आँकड़े साफ़ कीजिए: क्रम में रखिए, लिखने की गलती सुधारिए (25 के पास के मानों में 250), और केवल प्रश्न वाला समूह रखिए।",
  "q1":"बोर्ड पर ({what}): न्यूनतम = {min}, Q₁ = {q1}, माध्यक = {med}, Q₃ = {q3}, अधिकतम = {max}। अंतर-चतुर्थक परिसर और सीमाएँ ज्ञात कीजिए। क्या कोई बाह्य मान है?",
  "s1f":"सीमाएँ: {q1} − 1.5 × {iqr} = {f1} और {q3} + 1.5 × {iqr} = {f2}","s1o":"सीमाओं के बाहर: {list}","s1n":"कोई मान सीमाओं के बाहर नहीं: कोई बाह्य मान नहीं",
  "a1":"परिसर = {iqr}; सीमाएँ {f1} और {f2}",
  "q2":"सात विद्यार्थियों के अंक {list} हैं। माध्यक, Q₁, Q₃ और अंतर-चतुर्थक परिसर ज्ञात कीजिए।","s.sort":"क्रम में: {list}","s2":"माध्यक = चौथा मान = {m}; Q₁ = निचले तीन का बीच = {q1}; Q₃ = ऊपरी तीन का बीच = {q3}",
  "q3":"{list} का माध्य निरपेक्ष विचलन ज्ञात कीजिए।","s3":"माध्य से दूरियाँ: {list}",
  "q4":"एक कक्षा ने अपनी नाड़ी गति लिखी: {list}। एक मान लिखने की गलती है। आँकड़े साफ़ कीजिए, फिर माध्य और माध्यक ज्ञात कीजिए।",
  "s4a":"{bad} बाकी से बहुत दूर है (दशमलव बिंदु छूट गया)। इसके साथ: माध्य = {mean}, माध्यक = {med}","s4b":"इसके बिना: माध्य = {mean}, माध्यक = {med}","a4":"{bad} हटाइए: माध्य = {mean}, माध्यक = {med}",
  "q5":"कक्षा A का माध्य {a}, कक्षा B का माध्य {b}, और दोनों का माध्य निरपेक्ष विचलन = {m}। माध्यों में कितने विचलनों का अंतर है?","s5a":"2 से कम: समूह बहुत मिलते हैं","s5b":"2 या अधिक: साफ़ अंतर","a5":"{k} विचलन",
  "c.v0":"बिंदु आलेख","c.v1":"आयतचित्र","c.v2":"बॉक्स आलेख","c.v3":"दो समूहों की तुलना","c.med":"माध्यक = {m}","c.mean":"माध्य","c.iqr":"चतुर्थक परिसर","c.mad":"निरपेक्ष विचलन","c.bmean":"माध्य B",
  "c.width":"अंतराल चौड़ाई {w}","c.fence":"सीमाएँ {f1} और {f2}","c.gap":"अंतर {d} ≈ {k} विचलन",
  "ex.stem":"🌿 कक्षा परीक्षा अंकों का तना-पत्ती आलेख",
  "stem.u":"",
  "st.min":"न्यूनतम",
  "st.max":"अधिकतम",
  "st.med":"माध्यिका",
  "st.stem":"तना",
  "st.leaf":"पत्तियाँ",
  "st.key":"कुंजी: {a} | {b} = {v}",
  "st.tip":"हर मान रखता है और आकार दिखाता है",
  "t1.stem":"तना-पत्ती आलेख में {n} अंक: हर तना दहाई का अंक, हर पत्ती इकाई का अंक। मान {lo} से {hi} तक; माध्यिका {m} है।",
  "t2.stem":"तिरछा देखने पर यह आयतचित्र जैसा आकार दिखाता है, पर हर मूल मान दिखता रहता है। यहाँ {k} तने हैं।",
  "t3.stem":"पूछो: कौन-सा अंक सबसे अधिक बार है? खाली जगह कहाँ है? आकार तिरछा है?",
  "t4.stem":"तना-पत्ती छोटे आँकड़ों (लगभग 15 से 50 मान) के लिए ठीक है। बड़े आँकड़ों में आयतचित्र या बॉक्स आलेख लो।",
  "q1.stem":"बोर्ड पर: {n} अंकों का तना-पत्ती आलेख। इससे माध्यिका कैसे निकालोगे?",
  "s1.stem":"सबसे छोटे से स्थान {h} तक पत्तियाँ गिनो",
  "q2.stem":"इन अंकों का तना-पत्ती आलेख बनाओ: {l}। माध्यिका क्या है?",
  "s2.stem":"हर तने की पत्तियाँ क्रम में रखो, फिर बीच के मान तक गिनो",
  "q3.stem":"तना-पत्ती आलेख की पहली पंक्ति \"{a} | 2 5\" है। पत्तियों का क्या अर्थ है?",
  "s3.stem":"तना = आगे के अंक, पत्ती = अंतिम अंक",
  "s3b.stem":"हर पत्ती एक मान है",
  "a3.stem":"उस तने के दो मान, जो 2 और 5 पर ख़त्म होते हैं",
  "q4.stem":"20 परीक्षा अंकों के लिए शिक्षक आयतचित्र के बजाय तना-पत्ती क्यों चुनें?",
  "s4.stem":"आयतचित्र मानों को दंडों में समूहित कर छिपा देता है",
  "s4b.stem":"तना-पत्ती हर मान रखता है और आकार भी दिखाता है",
  "a4.stem":"आकार दिखता है और हर अंक बना रहता है"
 },
 te:{
  "sw.s_plants":"తరగతి 2 వారాల తర్వాత {n} చిక్కుడు మొక్కలను cm లో కొలిచింది.","sw.s_bus":"విద్యార్థులు బడికి ప్రయాణ సమయాన్ని నిమిషాల్లో కొలిచారు, మొత్తం {n} మంది.","sw.s_jump":"లాంగ్ జంప్‌లను cm లో కొలిచారు, మొత్తం {n}.","sw.s_clinic":"ప్రజలు A, B అనే రెండు ఆసుపత్రుల్లో వేచి ఉన్నారు; ఆసుపత్రి A లో {n} వేచి ఉండే సమయాలు (నిమిషాల్లో) నమోదు చేస్తాం.","sw.s_stem":"ఒక తరగతి పరీక్ష రాసింది. ఇవీ {n} మార్కులు.","sw.tens":"పదుల అంకె","sw.hund":"వందల అంకె","sw.st1":"<b>కాండం-ఆకు చిత్రం</b> సంఖ్యలను వరుసలుగా అమరుస్తుంది. <b>కాండం</b> (ఎడమ) అంటే {d}; ప్రతి <b>ఆకు</b> (కుడి) తర్వాతి అంకె. కాబట్టి \"7 | 2\" అంటే {x}.","sw.st1s":"<b>కాండం-ఆకు చిత్రం</b> సంఖ్యలను వరుసలుగా అమరుస్తుంది. <b>కాండం</b> (ఎడమ) అంటే {d}; ప్రతి <b>ఆకు</b> (కుడి) తర్వాతి అంకె, {lu} అడుగులతో. కాబట్టి \"7 | 2\" అంటే {x}.","sw.st2":"మార్కులు {lo} నుంచి {hi} వరకు ఉన్నాయి. మధ్య వరకు లెక్కించండి: <b>మధ్యగతం</b> (మధ్య మార్కు) <b>{m}</b>.","sw.st3":"తరగతిలో మధ్య సగం మంది {q1}, {q3} మధ్య మార్కులు తెచ్చుకున్నారు. అత్యంత పొడవైన వరుస ఎక్కువగా వచ్చే పదుల గుంపును చూపిస్తుంది.","sw.stTry":"ప్రయత్నించండి: విస్తరణ స్లైడర్‌ను కదిలించండి. వరుసలు పొడవవుతాయి లేదా పొట్టివవుతాయి, ప్రతి మార్కూ కనిపిస్తూనే ఉంటుంది.","sw.v0":"<b>బిందు చిత్రం</b> ప్రతి విలువకు సంఖ్యా రేఖపై ఒక చుక్క పెడుతుంది, కాబట్టి కుప్పలు ఏది ఎక్కువగా వస్తుందో చూపిస్తాయి.","sw.v1":"<b>సోపాన చిత్రం</b> విలువలను సమాన అంతరాలుగా (తరగతులుగా) విభజించి, ప్రతి దానిలో ఎన్ని పడ్డాయో కమ్మీగా గీస్తుంది.","sw.v2":"<b>పెట్టె చిత్రం</b> దత్తాంశంలో మధ్య సగాన్ని ఒక పెట్టెగా చూపిస్తుంది, మధ్యగతం (మధ్య విలువ) లోపల ఒక గీతగా ఉంటుంది.","sw.v3":"<b>రెండు సమూహాలను పోల్చడానికి</b>, వాటి మధ్య విలువలు ఎంత దూరంలో ఉన్నాయో, ప్రతి సమూహం ఎంత విస్తరించిందో చూడండి.","sw.ctr":"కేంద్రం: సగటు (సమానంగా పంచడం) {mn}, మధ్యగతం (మధ్య విలువ) {md}.","sw.sym":"రెండూ దగ్గరగా ఉన్నాయి, కాబట్టి దత్తాంశం <b>సమతుల్యంగా</b> (సౌష్ఠవంగా) ఉంది.","sw.skR":"సగటు ఎక్కువ: కొన్ని పెద్ద విలువలు కుడివైపు పొడవైన తోకను చేస్తాయి (<b>కుడి వక్రత</b>).","sw.skL":"సగటు తక్కువ: కొన్ని చిన్న విలువలు ఎడమవైపు పొడవైన తోకను చేస్తాయి (<b>ఎడమ వక్రత</b>).","sw.bin":"ప్రతి కమ్మీ {w} కవర్ చేస్తుంది. అత్యంత ఎత్తైన కమ్మీ {lo}–{hi}: ఎక్కువగా వచ్చే అంతరం.","sw.clinicB":"ఆసుపత్రి B","sw.groupB":"సమూహం B","sw.cmp0":"{G} సగటు {bm}, తేడా ఏమీ లేదు: రెండు సమూహాలూ సరిపోలుతాయి.","sw.cmpGap":"{G} సగటు {bm}, తేడా {gap}.","sw.cmpLow":"{G} సగటు {bm}, తేడా {gap} (B తక్కువ).","sw.mad":"ఒక సాధారణ విలువ తన సమూహపు సగటు నుంచి సుమారు {m} దూరంలో ఉంటుంది.","sw.times":"తేడా దానికి {k} రెట్లు.","sw.kLow":"1 కంటే తక్కువ: సమూహాలు చాలావరకు ఒకదానిపై ఒకటి పడతాయి.","sw.kHigh":"2 కంటే ఎక్కువ: సమూహాలు స్పష్టంగా వేర్వేరు.","sw.kMid":"1, 2 మధ్య: కొంత నిజమైన తేడా ఉంది, కొంత కలయికతో.","sw.iqr":"విస్తరణ: మధ్య సగం విలువలు {q1}, {q3} మధ్య ఉంటాయి, వెడల్పు <b>{i}</b> (అంతర చతుర్థాంశ వ్యాప్తి). వెడల్పు ఎక్కువైతే విస్తరణ ఎక్కువ.","sw.out":"దూరంగా ఉన్న విలువ {v} ఒక <b>బాహ్య విలువ</b>. అది సగటును లాగుతుంది, కానీ మధ్యగతం దాదాపు కదలదు, కాబట్టి ఇక్కడ మధ్యగతం న్యాయమైనది.","sw.tryB":"ప్రయత్నించండి: \"సమూహం B ఎంత ఎక్కువ\" మార్చండి. రెండు కుప్పలు దూరంగా లేదా దగ్గరగా జరుగుతాయి.","sw.tryO":"ప్రయత్నించండి: స్లైడర్‌తో ఒక బాహ్య విలువ చేర్చి, మధ్యగతం అక్కడే ఉండగా సగటు కదలడం చూడండి.",
  "v.sd":"ప్రామాణిక విచలనం",
  "t7":"ప్రామాణిక విచలనం σ = √(Σ(x − x̄)² ÷ n) = {sd}{u}: సగటు పరమ విచలనం ({mad}{u}) లాగే ఇది సగటు చుట్టూ విస్తరణను కొలుస్తుంది, కానీ తేడాలను వర్గం చేస్తుంది, కాబట్టి దూరపు విలువలు ఎక్కువగా లెక్కకు వస్తాయి.",
  "t7.b":"ప్రామాణిక విచలనంతో విస్తరణ పోలిక: సమూహం A కి σ = {sd}{u}, సమూహం B కి σ = {sdb}{u}. పెద్ద σ అంటే విలువలు ఎక్కువ విస్తరించి ఉన్నాయి; కేంద్రాన్ని సగటు లేదా మధ్యగతంతో పోల్చండి.",
  "q6":"రెండు సమూహాల సగటు ఒకటే. A: {a}. B: {b}. ఒక్కోదాని ప్రామాణిక విచలనం కనుగొని, ఏది ఎక్కువ విస్తరించిందో చెప్పండి.",
  "s6a":"రెండు సగటులూ {m}; ప్రతి విలువకు {m} నుండి తేడా తీసి, వర్గం చేసి, సగటు తీసి, వర్గమూలం తీసుకోండి.",
  "a6":"σA ≈ {a}, σB ≈ {b}: సమూహం B ఎక్కువ విస్తరించింది",
  "name":"దత్తాంశ ప్రదర్శన, విస్తరణ: బిందు చిత్రం, సోపాన చిత్రం, పెట్టె చిత్రం",
  "fsub":"Q₁, Q₃ = కింది, పై సగాల మధ్యగతాలు;  సగటు పరమ విచలనం = సగటు నుండి సగటు దూరం;  బాహ్య విలువ: Q₁ − 1.5 × వ్యాప్తి కంటే తక్కువ లేదా Q₃ + 1.5 × వ్యాప్తి కంటే ఎక్కువ",
  "idea":"సాంఖ్యక ప్రశ్నకు జవాబులు మారుతూ ఉంటాయి. దత్తాంశాన్ని చూపండి (బిందు చిత్రం, సోపాన చిత్రం లేదా పెట్టె చిత్రం), తర్వాత దాని కేంద్రం, విస్తరణ, ఆకారం చెప్పండి.",
  "p.v":"ప్రదర్శన","p.c":"దత్తాంశ కేంద్రం","p.s":"విస్తరణ","p.k":"వక్రత (− ఎడమ, + కుడి)","p.n":"ఎన్ని విలువలు","p.o":"ఒక బాహ్య విలువ చేర్చండి (0 = లేదు)","p.d":"సమూహం B ఎంత ఎక్కువ",
  "ex.plants":"🌱 చిక్కుడు మొక్కల ఎత్తులు","ex.bus":"🚌 బడికి ప్రయాణ సమయం","ex.jump":"🏃 లాంగ్ జంప్ దూరాలు","ex.clinic":"🏥 రెండు ఆసుపత్రుల్లో వేచి ఉండే సమయం",
  "plants.what":"🌱 2 వారాల తర్వాత చిక్కుడు మొక్కల ఎత్తు (cm)","bus.what":"🚌 ఇంటి నుండి బడికి నిమిషాలు","jump.what":"🏃 లాంగ్ జంప్ దూరాలు (cm)","clinic.what":"🏥 రెండు ఆసుపత్రుల్లో వేచి ఉన్న నిమిషాలు",
  "plants.u":" cm","bus.u":" ని.","jump.u":" cm","clinic.u":" ని.","plants.a":"A","plants.b":"B","bus.a":"A","bus.b":"B","jump.a":"A","jump.b":"B","clinic.a":"ఆసుపత్రి A","clinic.b":"ఆసుపత్రి B",
  "v.n":"విలువలు","v.mean":"సగటు","v.med":"మధ్యగతం","v.iqr":"అంతర చతుర్థాంశ వ్యాప్తి (Q₃ − Q₁)","v.mad":"సగటు పరమ విచలనం","v.range":"కనిష్ఠ – గరిష్ఠ","v.shape":"ఆకారం","v.out":"బాహ్య విలువలు","v.bmean":"సమూహం B సగటు","v.diff":"సగటుల మధ్య దూరం","v.madu":"పరమ విచలనం",
  "none":"లేవు","sh.s":"దాదాపు సౌష్ఠవం","sh.r":"కుడికి వక్రం (పెద్ద విలువల పొడవాటి తోక)","sh.l":"ఎడమకు వక్రం (చిన్న విలువల పొడవాటి తోక)",
  "t1":"కేంద్రం: సగటు = {mean}{u}, మధ్యగతం = {med}{u}. ఆకారం: {shape}.",
  "t2":"విస్తరణ: Q₁ = {q1}, Q₃ = {q3}, కాబట్టి అంతర చతుర్థాంశ వ్యాప్తి = {iqr}{u}: దత్తాంశంలో మధ్య సగం. సగటు పరమ విచలనం = {mad}{u}: సగటున ఒక విలువ సగటు నుండి అంత దూరంలో ఉంటుంది.",
  "t3.0":"బిందు చిత్రం: {n} బిందువుల్లో ప్రతిదీ ఒక విలువ. దొంతరలు గుంపులు, ఖాళీలు, శిఖరాలను వెంటనే చూపుతాయి.",
  "t3.1":"సోపాన చిత్రం: విలువలను {w}{u} వెడల్పు గల సమాన తరగతులుగా విభజిస్తాం; తరగతులు ఆనుకొని ఉంటాయి కాబట్టి దీర్ఘచతురస్రాలూ ఆనుకొని ఉంటాయి. ఎత్తైనది {lo}–{hi}{u}.",
  "t3.2":"పెట్టె చిత్రం: పెట్టె Q₁ నుండి Q₃ వరకు, లోపల మధ్యగతం; మీసాలు బాహ్య విలువలు కాని కనిష్ఠ, గరిష్ఠ విలువల వరకు. హద్దులు: {f1}, {f2}{u}.",
  "t3.3":"రెండు సగటుల మధ్య దూరం {diff}{u}, దాదాపు {k} పరమ విచలనాలు. 1 కంటే తక్కువైతే సమూహాలు బాగా కలిసిపోతాయి; 2 కంటే ఎక్కువైతే స్పష్టంగా వేరు.",
  "t5.out":"బాహ్య విలువ {list}{u}: ఇది సగటు ({mean}) ను లాగుతుంది కానీ మధ్యగతం ({med}) దాదాపు మారదు. వక్ర దత్తాంశంలో మధ్యగతం, అంతర చతుర్థాంశ వ్యాప్తి చెప్పండి.",
  "t5.none":"ఇప్పుడు బాహ్య విలువలు లేవు. స్లైడర్‌తో ఒకటి చేర్చండి: సగటు కదులుతుంది, మధ్యగతం, అంతర చతుర్థాంశ వ్యాప్తి దాదాపు మారవు. సౌష్ఠవ దత్తాంశానికి సగటు, పరమ విచలనం సరిపోతాయి.",
  "t4.plants":"సాంఖ్యక ప్రశ్న: 'మన తరగతి చిక్కుడు మొక్కలు ఎంత ఎత్తు?' — జవాబులు మారతాయి. 'నా మొక్క ఎంత ఎత్తు?' కి ఒకే జవాబు, కాబట్టి అది సాంఖ్యక ప్రశ్న కాదు.",
  "t4.bus":"ప్రయాణ సమయాలు కుడికి వక్రం: కొద్దిమంది దూరంగా ఉంటారు. సాధారణ విద్యార్థికి మధ్యగతం ({med}{u}) సగటు ({mean}{u}) కంటే బాగా సరిపోతుంది.",
  "t4.jump":"శిక్షకులు ఆటగాళ్లను పెట్టె చిత్రాలతో పోలుస్తారు: చిన్న పెట్టె అంటే దూకులు స్థిరంగా ఉన్నాయి.",
  "t4.clinic":"రెండు సమూహాలను పోల్చడానికి కేంద్రాల దూరం, విస్తరణ రెండూ చూడండి: పెద్ద విస్తరణతో చిన్న దూరం యాదృచ్ఛికం కావచ్చు.",
  "t6":"చిత్రం గీసే ముందు దత్తాంశాన్ని శుభ్రం చేయండి: క్రమంలో పెట్టండి, రాత తప్పులు సరిచేయండి (25 దగ్గరి విలువల్లో 250), ప్రశ్న అడిగిన సమూహాన్నే ఉంచండి.",
  "q1":"బోర్డుపై ({what}): కనిష్ఠ = {min}, Q₁ = {q1}, మధ్యగతం = {med}, Q₃ = {q3}, గరిష్ఠ = {max}. అంతర చతుర్థాంశ వ్యాప్తి, హద్దులు కనుగొనండి. బాహ్య విలువలు ఉన్నాయా?",
  "s1f":"హద్దులు: {q1} − 1.5 × {iqr} = {f1}, {q3} + 1.5 × {iqr} = {f2}","s1o":"హద్దుల బయట: {list}","s1n":"ఏ విలువా హద్దుల బయట లేదు: బాహ్య విలువలు లేవు",
  "a1":"వ్యాప్తి = {iqr}; హద్దులు {f1}, {f2}",
  "q2":"ఏడుగురు విద్యార్థుల మార్కులు {list}. మధ్యగతం, Q₁, Q₃, అంతర చతుర్థాంశ వ్యాప్తి కనుగొనండి.","s.sort":"క్రమంలో: {list}","s2":"మధ్యగతం = 4వ విలువ = {m}; Q₁ = కింది మూడింటి మధ్యది = {q1}; Q₃ = పై మూడింటి మధ్యది = {q3}",
  "q3":"{list} యొక్క సగటు పరమ విచలనం కనుగొనండి.","s3":"సగటు నుండి దూరాలు: {list}",
  "q4":"ఒక తరగతి తమ నాడి రేట్లు రాసింది: {list}. ఒక విలువ రాత తప్పు. దత్తాంశాన్ని శుభ్రం చేసి సగటు, మధ్యగతం కనుగొనండి.",
  "s4a":"{bad} మిగతా వాటికి చాలా దూరం (దశాంశ బిందువు పోయింది). దానితో: సగటు = {mean}, మధ్యగతం = {med}","s4b":"అది లేకుండా: సగటు = {mean}, మధ్యగతం = {med}","a4":"{bad} తీసివేయండి: సగటు = {mean}, మధ్యగతం = {med}",
  "q5":"తరగతి A సగటు {a}, తరగతి B సగటు {b}, రెండింటికీ సగటు పరమ విచలనం = {m}. సగటుల మధ్య ఎన్ని విచలనాల దూరం?","s5a":"2 కంటే తక్కువ: సమూహాలు బాగా కలిసిపోతాయి","s5b":"2 లేదా ఎక్కువ: స్పష్టమైన తేడా","a5":"{k} విచలనాలు",
  "c.v0":"బిందు చిత్రం","c.v1":"సోపాన చిత్రం","c.v2":"పెట్టె చిత్రం","c.v3":"రెండు సమూహాల పోలిక","c.med":"మధ్యగతం = {m}","c.mean":"సగటు","c.iqr":"చతుర్థాంశ వ్యాప్తి","c.mad":"పరమ విచలనం","c.bmean":"సగటు B",
  "c.width":"తరగతి వెడల్పు {w}","c.fence":"హద్దులు {f1}, {f2}","c.gap":"దూరం {d} ≈ {k} విచలనాలు",
  "ex.stem":"🌿 తరగతి పరీక్ష మార్కుల కాండం-ఆకు పటం",
  "stem.u":"",
  "st.min":"కనిష్ఠం",
  "st.max":"గరిష్ఠం",
  "st.med":"మధ్యగతం",
  "st.stem":"కాండం",
  "st.leaf":"ఆకులు",
  "st.key":"కీ: {a} | {b} = {v}",
  "st.tip":"ప్రతి విలువను ఉంచి ఆకారం చూపుతుంది",
  "t1.stem":"కాండం-ఆకు పటంలో {n} మార్కులు: ప్రతి కాండం పదుల స్థానం, ప్రతి ఆకు ఒకట్ల స్థానం. విలువలు {lo} నుంచి {hi}; మధ్యగతం {m}.",
  "t2.stem":"పక్కకు తిప్పి చూస్తే సోపాన చిత్రంలా ఆకారం కనిపిస్తుంది, కానీ ప్రతి అసలు విలువ కనిపిస్తూనే ఉంటుంది. ఇక్కడ {k} కాండాలు.",
  "t3.stem":"అడుగు: ఏ మార్కు ఎక్కువసార్లు వచ్చింది? ఖాళీ ఎక్కడ? ఆకారం వక్రంగా ఉందా?",
  "t4.stem":"కాండం-ఆకు పటం చిన్న దత్తాంశానికి (సుమారు 15 నుంచి 50 విలువలు) సరిపోతుంది. పెద్దవాటికి సోపాన చిత్రం లేదా బాక్స్ పటం వాడు.",
  "q1.stem":"బోర్డుపై: {n} మార్కుల కాండం-ఆకు పటం. దాని నుంచి మధ్యగతం ఎలా కనుగొంటావు?",
  "s1.stem":"చిన్నదాని నుంచి స్థానం {h} వరకు ఆకులు లెక్కించు",
  "q2.stem":"ఈ మార్కులకు కాండం-ఆకు పటం గీయి: {l}. మధ్యగతం ఎంత?",
  "s2.stem":"ప్రతి కాండంలో ఆకులను క్రమంలో పెట్టి మధ్య విలువ వరకు లెక్కించు",
  "q3.stem":"కాండం-ఆకు పటంలో మొదటి వరుస \"{a} | 2 5\". ఆకుల అర్థం ఏమిటి?",
  "s3.stem":"కాండం = ముందు అంకె(లు), ఆకు = చివరి అంకె",
  "s3b.stem":"ప్రతి ఆకు ఒక విలువ",
  "a3.stem":"ఆ కాండంతో రెండు విలువలు, 2, 5 తో ముగిసేవి",
  "q4.stem":"20 పరీక్ష మార్కులకు ఉపాధ్యాయుడు సోపాన చిత్రం బదులు కాండం-ఆకు ఎందుకు ఎంచుకుంటాడు?",
  "s4.stem":"సోపాన చిత్రం విలువలను కమ్మీలుగా గుంపు చేసి దాస్తుంది",
  "s4b.stem":"కాండం-ఆకు ప్రతి విలువను ఉంచి ఆకారమూ చూపుతుంది",
  "a4.stem":"ఆకారం కనిపిస్తుంది, ప్రతి మార్కూ ఉంటుంది"
 },
 ta:{
  "sw.s_plants":"வகுப்பு 2 வாரங்களுக்குப் பிறகு {n} அவரைச் செடிகளை cm இல் அளந்தது.","sw.s_bus":"மாணவர்கள் பள்ளிக்கு வரும் பயண நேரத்தை நிமிடங்களில் அளந்தனர், மொத்தம் {n} பேர்.","sw.s_jump":"நீளம் தாண்டுதல்கள் cm இல் அளக்கப்பட்டன, மொத்தம் {n}.","sw.s_clinic":"மக்கள் A, B என்ற இரண்டு மருத்துவமனைகளில் காத்திருந்தனர்; மருத்துவமனை A இல் {n} காத்திருப்பு நேரங்களை (நிமிடங்களில்) குறிக்கிறோம்.","sw.s_stem":"ஒரு வகுப்பு தேர்வு எழுதியது. இதோ {n} மதிப்பெண்கள்.","sw.tens":"பத்துகள் இலக்கம்","sw.hund":"நூறுகள் இலக்கம்","sw.st1":"<b>தண்டு-இலை வரைபடம்</b> எண்களை நிரைகளாக அடுக்குகிறது. <b>தண்டு</b> (இடம்) என்பது {d}; ஒவ்வொரு <b>இலையும்</b> (வலம்) அடுத்த இலக்கம். எனவே \"7 | 2\" என்றால் {x}.","sw.st1s":"<b>தண்டு-இலை வரைபடம்</b> எண்களை நிரைகளாக அடுக்குகிறது. <b>தண்டு</b> (இடம்) என்பது {d}; ஒவ்வொரு <b>இலையும்</b> (வலம்) அடுத்த இலக்கம், {lu} படிகளில். எனவே \"7 | 2\" என்றால் {x}.","sw.st2":"மதிப்பெண்கள் {lo} முதல் {hi} வரை உள்ளன. நடு வரை எண்ணுங்கள்: <b>இடைநிலை</b> (நடு மதிப்பெண்) <b>{m}</b>.","sw.st3":"வகுப்பின் நடுப் பாதி மாணவர்கள் {q1} க்கும் {q3} க்கும் இடையே பெற்றனர். மிக நீண்ட நிரை அதிகம் வரும் பத்துகள் குழுவைக் காட்டுகிறது.","sw.stTry":"முயன்று பாருங்கள்: பரவல் நகர்த்தியை நகர்த்துங்கள். நிரைகள் நீள்கின்றன அல்லது குறுகுகின்றன, ஒவ்வொரு மதிப்பெண்ணும் தெரிந்துகொண்டே இருக்கிறது.","sw.v0":"<b>புள்ளி வரைபடம்</b> ஒவ்வொரு மதிப்புக்கும் எண்கோட்டின் மேல் ஒரு புள்ளி வைக்கிறது, எனவே குவியல்கள் எது அதிகம் என்று காட்டுகின்றன.","sw.v1":"<b>செவ்வக வரைபடம்</b> மதிப்புகளைச் சம இடைவெளிகளாகப் (வகுப்புகளாகப்) பிரித்து, ஒவ்வொன்றிலும் எத்தனை விழுகின்றன எனப் பட்டை வரைகிறது.","sw.v2":"<b>பெட்டி வரைபடம்</b> தரவின் நடுப் பாதியை ஒரு பெட்டியாகக் காட்டுகிறது, இடைநிலை (நடு மதிப்பு) உள்ளே ஒரு கோடாக இருக்கிறது.","sw.v3":"<b>இரண்டு குழுக்களை ஒப்பிட</b>, அவற்றின் நடுக்கள் எவ்வளவு தொலைவில் உள்ளன, ஒவ்வொரு குழுவும் எவ்வளவு பரவியுள்ளது என்று பாருங்கள்.","sw.ctr":"மையம்: சராசரி (சமமாகப் பகிர்தல்) {mn}, இடைநிலை (நடு மதிப்பு) {md}.","sw.sym":"இரண்டும் அருகில் உள்ளன, எனவே தரவு <b>சமநிலையில்</b> (சமச்சீராக) உள்ளது.","sw.skR":"சராசரி அதிகம்: சில பெரிய மதிப்புகள் வலப்புறம் நீண்ட வாலை உண்டாக்குகின்றன (<b>வலக் கோட்டம்</b>).","sw.skL":"சராசரி குறைவு: சில சிறிய மதிப்புகள் இடப்புறம் நீண்ட வாலை உண்டாக்குகின்றன (<b>இடக் கோட்டம்</b>).","sw.bin":"ஒவ்வொரு பட்டையும் {w} உள்ளடக்குகிறது. மிக உயரமான பட்டை {lo}–{hi}: அதிகம் வரும் இடைவெளி.","sw.clinicB":"மருத்துவமனை B","sw.groupB":"குழு B","sw.cmp0":"{G}: சராசரி {bm}, வேறுபாடே இல்லை: இரண்டு குழுக்களும் ஒத்துப்போகின்றன.","sw.cmpGap":"{G}: சராசரி {bm}, வேறுபாடு {gap}.","sw.cmpLow":"{G}: சராசரி {bm}, வேறுபாடு {gap} (B குறைவு).","sw.mad":"ஒரு வழக்கமான மதிப்பு தன் குழுவின் சராசரியிலிருந்து சுமார் {m} தொலைவில் இருக்கும்.","sw.times":"வேறுபாடு அதன் {k} மடங்கு.","sw.kLow":"1 க்குக் கீழ்: குழுக்கள் பெரிதும் ஒன்றின் மேல் ஒன்று படிகின்றன.","sw.kHigh":"2 க்கு மேல்: குழுக்கள் தெளிவாக வேறுபடுகின்றன.","sw.kMid":"1 க்கும் 2 க்கும் இடையே: சற்று உண்மையான வேறுபாடு, சிறிது ஒன்றுதலுடன்.","sw.iqr":"பரவல்: நடுப் பாதி மதிப்புகள் {q1} க்கும் {q3} க்கும் இடையே உள்ளன, அகலம் <b>{i}</b> (கால்மான இடைவீச்சு). அகலம் அதிகமானால் பரவல் அதிகம்.","sw.out":"தொலைவில் உள்ள மதிப்பு {v} ஒரு <b>விலகல் மதிப்பு</b>. அது சராசரியை இழுக்கிறது, ஆனால் இடைநிலை அரிதாகவே நகர்கிறது, எனவே இங்கே இடைநிலை நியாயமானது.","sw.tryB":"முயன்று பாருங்கள்: \"குழு B எவ்வளவு அதிகம்\" ஐ மாற்றுங்கள். இரண்டு குவியல்களும் விலகுகின்றன அல்லது நெருங்குகின்றன.","sw.tryO":"முயன்று பாருங்கள்: நகர்த்தியால் ஒரு விலகல் மதிப்பைச் சேர்த்து, இடைநிலை அப்படியே இருக்கச் சராசரி நகர்வதைப் பாருங்கள்.",
  "v.sd":"திட்ட விலக்கம்",
  "t7":"திட்ட விலக்கம் σ = √(Σ(x − x̄)² ÷ n) = {sd}{u}: சராசரி தனி விலக்கம் ({mad}{u}) போலவே இது சராசரியைச் சுற்றிய பரவலை அளக்கிறது; ஆனால் வேறுபாடுகளை வர்க்கப்படுத்துவதால் தொலைவிலுள்ள மதிப்புகள் அதிகம் கணக்கில் வரும்.",
  "t7.b":"திட்ட விலக்கத்தால் பரவலை ஒப்பிடுக: குழு A க்கு σ = {sd}{u}, குழு B க்கு σ = {sdb}{u}. பெரிய σ என்றால் மதிப்புகள் அதிகம் பரவியுள்ளன; மையத்தைச் சராசரி அல்லது இடைநிலையால் ஒப்பிடுக.",
  "q6":"இரண்டு குழுக்களின் சராசரி ஒன்றே. A: {a}. B: {b}. ஒவ்வொன்றின் திட்ட விலக்கத்தைக் கண்டு எது அதிகம் பரவியுள்ளது எனக் கூறுக.",
  "s6a":"இரண்டு சராசரிகளும் {m}; ஒவ்வொரு மதிப்புக்கும் {m} இலிருந்து வேறுபாடு எடுத்து, வர்க்கப்படுத்தி, சராசரி எடுத்து, வர்க்கமூலம் காண்க.",
  "a6":"σA ≈ {a}, σB ≈ {b}: குழு B அதிகம் பரவியுள்ளது",
  "name":"தரவுக் காட்சியும் பரவலும்: புள்ளி வரைபடம், செவ்வக வரைபடம், பெட்டி வரைபடம்",
  "fsub":"Q₁, Q₃ = கீழ், மேல் பாதிகளின் இடைநிலைகள்;  சராசரி தனி விலக்கம் = சராசரியிலிருந்து சராசரித் தொலைவு;  விலகல் மதிப்பு: Q₁ − 1.5 × வீச்சுக்குக் கீழ் அல்லது Q₃ + 1.5 × வீச்சுக்கு மேல்",
  "idea":"புள்ளியியல் கேள்விக்கு விடைகள் மாறுபடும். தரவைக் காட்டுங்கள் (புள்ளி வரைபடம், செவ்வக வரைபடம் அல்லது பெட்டி வரைபடம்), பின் அதன் மையம், பரவல், வடிவம் சொல்லுங்கள்.",
  "p.v":"காட்சி","p.c":"தரவின் மையம்","p.s":"பரவல்","p.k":"கோட்டம் (− இடம், + வலம்)","p.n":"எத்தனை மதிப்புகள்","p.o":"ஒரு விலகல் மதிப்பைச் சேர் (0 = இல்லை)","p.d":"குழு B எவ்வளவு அதிகம்",
  "ex.plants":"🌱 அவரைச் செடிகளின் உயரம்","ex.bus":"🚌 பள்ளிக்குப் பயண நேரம்","ex.jump":"🏃 நீளம் தாண்டுதல் தொலைவுகள்","ex.clinic":"🏥 இரண்டு மருத்துவமனைகளில் காத்திருப்பு",
  "plants.what":"🌱 2 வாரங்களுக்குப் பின் அவரைச் செடி உயரம் (cm)","bus.what":"🚌 வீட்டிலிருந்து பள்ளிக்கு நிமிடங்கள்","jump.what":"🏃 நீளம் தாண்டுதல் தொலைவுகள் (cm)","clinic.what":"🏥 இரண்டு மருத்துவமனைகளில் காத்திருந்த நிமிடங்கள்",
  "plants.u":" cm","bus.u":" நிமி","jump.u":" cm","clinic.u":" நிமி","plants.a":"A","plants.b":"B","bus.a":"A","bus.b":"B","jump.a":"A","jump.b":"B","clinic.a":"மருத்துவமனை A","clinic.b":"மருத்துவமனை B",
  "v.n":"மதிப்புகள்","v.mean":"சராசரி","v.med":"இடைநிலை","v.iqr":"கால்மான இடைவீச்சு (Q₃ − Q₁)","v.mad":"சராசரி தனி விலக்கம்","v.range":"சிறியது – பெரியது","v.shape":"வடிவம்","v.out":"விலகல் மதிப்புகள்","v.bmean":"குழு B சராசரி","v.diff":"சராசரிகளுக்கு இடையேயான தொலைவு","v.madu":"தனி விலக்கம்",
  "none":"இல்லை","sh.s":"ஏறக்குறையச் சமச்சீர்","sh.r":"வலக் கோட்டம் (பெரிய மதிப்புகளின் நீண்ட வால்)","sh.l":"இடக் கோட்டம் (சிறிய மதிப்புகளின் நீண்ட வால்)",
  "t1":"மையம்: சராசரி = {mean}{u}, இடைநிலை = {med}{u}. வடிவம்: {shape}.",
  "t2":"பரவல்: Q₁ = {q1}, Q₃ = {q3}, எனவே கால்மான இடைவீச்சு = {iqr}{u}: தரவின் நடுப் பாதி. சராசரி தனி விலக்கம் = {mad}{u}: சராசரியாக ஒரு மதிப்பு சராசரியிலிருந்து அவ்வளவு தொலைவில் உள்ளது.",
  "t3.0":"புள்ளி வரைபடம்: {n} புள்ளிகளில் ஒவ்வொன்றும் ஒரு மதிப்பு. அடுக்குகள் கொத்துகள், இடைவெளிகள், உச்சங்களை உடனே காட்டும்.",
  "t3.1":"செவ்வக வரைபடம்: மதிப்புகள் {w}{u} அகலமுள்ள சம இடைவெளிகளாகப் பிரிக்கப்படுகின்றன; இடைவெளிகள் ஒட்டியிருப்பதால் செவ்வகங்களும் ஒட்டியுள்ளன. உயரமானது {lo}–{hi}{u}.",
  "t3.2":"பெட்டி வரைபடம்: பெட்டி Q₁ முதல் Q₃ வரை, உள்ளே இடைநிலை; மீசைகள் விலகல் அல்லாத சிறிய, பெரிய மதிப்புகள் வரை. எல்லைகள்: {f1}, {f2}{u}.",
  "t3.3":"இரண்டு சராசரிகளுக்கு இடையே {diff}{u}, சுமார் {k} தனி விலக்கங்கள். 1-க்குக் குறைவெனில் குழுக்கள் நிறைய ஒன்றின் மேல் ஒன்று; 2-க்கு மேல் தெளிவாக வேறுபடும்.",
  "t5.out":"விலகல் மதிப்பு {list}{u}: இது சராசரியை ({mean}) இழுக்கிறது, ஆனால் இடைநிலை ({med}) அரிதாகவே மாறுகிறது. கோட்டமான தரவுக்கு இடைநிலையும் கால்மான இடைவீச்சும் சொல்லுங்கள்.",
  "t5.none":"இப்போது விலகல் மதிப்பு இல்லை. நழுவியால் ஒன்றைச் சேருங்கள்: சராசரி நகரும், இடைநிலையும் கால்மான இடைவீச்சும் அரிதாகவே மாறும். சமச்சீர் தரவுக்குச் சராசரியும் தனி விலக்கமும் பொருந்தும்.",
  "t4.plants":"புள்ளியியல் கேள்வி: 'நம் வகுப்பின் அவரைச் செடிகள் எவ்வளவு உயரம்?' — விடைகள் மாறும். 'என் செடி எவ்வளவு உயரம்?' ஒரே விடை உடையது; அது புள்ளியியல் கேள்வி அல்ல.",
  "t4.bus":"பயண நேரங்கள் வலக் கோட்டம்: சிலர் தொலைவில் வசிக்கிறார்கள். வழக்கமான மாணவருக்கு இடைநிலை ({med}{u}) சராசரியை ({mean}{u}) விடப் பொருத்தம்.",
  "t4.jump":"பயிற்சியாளர்கள் விளையாட்டு வீரர்களைப் பெட்டி வரைபடங்களால் ஒப்பிடுகிறார்கள்: சிறிய பெட்டி என்றால் தாண்டல்கள் சீரானவை.",
  "t4.clinic":"இரண்டு குழுக்களை ஒப்பிட மையங்களின் இடைவெளியையும் பரவலையும் பாருங்கள்: பெரிய பரவலுடன் சிறிய இடைவெளி தற்செயலாக இருக்கலாம்.",
  "t6":"வரையும் முன் தரவைச் சுத்தம் செய்யுங்கள்: வரிசைப்படுத்துங்கள், எழுத்துப் பிழைகளைத் திருத்துங்கள் (25 அருகிலான மதிப்புகளில் 250), கேள்வி கேட்கும் குழுவை மட்டும் வையுங்கள்.",
  "q1":"பலகையில் ({what}): சிறியது = {min}, Q₁ = {q1}, இடைநிலை = {med}, Q₃ = {q3}, பெரியது = {max}. கால்மான இடைவீச்சையும் எல்லைகளையும் காண்க. விலகல் மதிப்புகள் உண்டா?",
  "s1f":"எல்லைகள்: {q1} − 1.5 × {iqr} = {f1}, {q3} + 1.5 × {iqr} = {f2}","s1o":"எல்லைகளுக்கு வெளியே: {list}","s1n":"எந்த மதிப்பும் எல்லைக்கு வெளியே இல்லை: விலகல் மதிப்பு இல்லை",
  "a1":"இடைவீச்சு = {iqr}; எல்லைகள் {f1}, {f2}",
  "q2":"ஏழு மாணவர்களின் மதிப்பெண்கள் {list}. இடைநிலை, Q₁, Q₃, கால்மான இடைவீச்சு காண்க.","s.sort":"வரிசையில்: {list}","s2":"இடைநிலை = 4ஆவது மதிப்பு = {m}; Q₁ = கீழ் மூன்றின் நடு = {q1}; Q₃ = மேல் மூன்றின் நடு = {q3}",
  "q3":"{list} இன் சராசரி தனி விலக்கம் காண்க.","s3":"சராசரியிலிருந்து தொலைவுகள்: {list}",
  "q4":"ஒரு வகுப்பு தங்கள் நாடித் துடிப்பை எழுதியது: {list}. ஒரு மதிப்பு எழுத்துப் பிழை. தரவைச் சுத்தம் செய்து சராசரி, இடைநிலை காண்க.",
  "s4a":"{bad} மற்றவற்றிலிருந்து வெகு தொலைவு (தசமப் புள்ளி விடுபட்டது). அதனுடன்: சராசரி = {mean}, இடைநிலை = {med}","s4b":"அது இல்லாமல்: சராசரி = {mean}, இடைநிலை = {med}","a4":"{bad} ஐ நீக்கு: சராசரி = {mean}, இடைநிலை = {med}",
  "q5":"வகுப்பு A சராசரி {a}, வகுப்பு B சராசரி {b}, இரண்டுக்கும் சராசரி தனி விலக்கம் = {m}. சராசரிகள் எத்தனை விலக்கங்கள் தொலைவில்?","s5a":"2-க்குக் குறைவு: குழுக்கள் நிறைய ஒன்றுகின்றன","s5b":"2 அல்லது அதிகம்: தெளிவான வேறுபாடு","a5":"{k} விலக்கங்கள்",
  "c.v0":"புள்ளி வரைபடம்","c.v1":"செவ்வக வரைபடம்","c.v2":"பெட்டி வரைபடம்","c.v3":"இரு குழு ஒப்பீடு","c.med":"இடைநிலை = {m}","c.mean":"சராசரி","c.iqr":"கால்மான இடைவீச்சு","c.mad":"தனி விலக்கம்","c.bmean":"சராசரி B",
  "c.width":"இடைவெளி அகலம் {w}","c.fence":"எல்லைகள் {f1}, {f2}","c.gap":"இடைவெளி {d} ≈ {k} விலக்கம்",
  "ex.stem":"🌿 வகுப்புத் தேர்வு மதிப்பெண்களின் தண்டு-இலை வரைபடம்",
  "stem.u":"",
  "st.min":"மீச்சிறு",
  "st.max":"மீப்பெரு",
  "st.med":"இடைநிலை",
  "st.stem":"தண்டு",
  "st.leaf":"இலைகள்",
  "st.key":"குறிப்பு: {a} | {b} = {v}",
  "st.tip":"ஒவ்வொரு மதிப்பையும் காத்து வடிவைக் காட்டும்",
  "t1.stem":"தண்டு-இலை வரைபடத்தில் {n} மதிப்பெண்கள்: ஒவ்வொரு தண்டும் பத்தின் இலக்கம், ஒவ்வொரு இலையும் ஒன்றின் இலக்கம். மதிப்புகள் {lo} முதல் {hi}; இடைநிலை {m}.",
  "t2.stem":"பக்கவாட்டில் பார்த்தால் செவ்வக வரைபடம் போல் வடிவம் தெரியும், ஆனால் ஒவ்வொரு மூல மதிப்பும் தெரிந்தபடியே இருக்கும். இங்கே {k} தண்டுகள்.",
  "t3.stem":"கேள்: எந்த மதிப்பெண் அடிக்கடி வருகிறது? இடைவெளி எங்கே? வடிவம் சாய்ந்துள்ளதா?",
  "t4.stem":"தண்டு-இலை வரைபடம் சிறிய தரவுக்கு (சுமார் 15 முதல் 50 மதிப்புகள்) ஏற்றது. பெரியவற்றுக்கு செவ்வக வரைபடம் அல்லது பெட்டி வரைபடம்.",
  "q1.stem":"பலகையில்: {n} மதிப்பெண்களின் தண்டு-இலை வரைபடம். அதிலிருந்து இடைநிலையை எப்படிக் காண்பாய்?",
  "s1.stem":"சிறியதிலிருந்து நிலை {h} வரை இலைகளை எண்ணு",
  "q2.stem":"இந்த மதிப்பெண்களுக்குத் தண்டு-இலை வரைபடம் வரை: {l}. இடைநிலை என்ன?",
  "s2.stem":"ஒவ்வொரு தண்டிலும் இலைகளை வரிசைப்படுத்தி நடு மதிப்பு வரை எண்ணு",
  "q3.stem":"தண்டு-இலை வரைபடத்தின் முதல் வரிசை \"{a} | 2 5\". இலைகளின் பொருள் என்ன?",
  "s3.stem":"தண்டு = முன் இலக்கம், இலை = கடைசி இலக்கம்",
  "s3b.stem":"ஒவ்வொரு இலையும் ஒரு மதிப்பு",
  "a3.stem":"அந்தத் தண்டுடன் இரு மதிப்புகள், 2, 5 இல் முடிபவை",
  "q4.stem":"20 தேர்வு மதிப்பெண்களுக்கு ஆசிரியர் செவ்வக வரைபடத்துக்குப் பதில் தண்டு-இலையை ஏன் தேர்வார்?",
  "s4.stem":"செவ்வக வரைபடம் மதிப்புகளைப் பட்டைகளாகக் குழுவாக்கி மறைக்கும்",
  "s4b.stem":"தண்டு-இலை ஒவ்வொரு மதிப்பையும் காத்து வடிவையும் காட்டும்",
  "a4.stem":"வடிவம் தெரியும், ஒவ்வொரு மதிப்பெண்ணும் இருக்கும்"
 },
 kn:{
  "sw.s_plants":"ತರಗತಿ 2 ವಾರಗಳ ನಂತರ {n} ಅವರೆ ಸಸಿಗಳನ್ನು cm ನಲ್ಲಿ ಅಳೆಯಿತು.","sw.s_bus":"ವಿದ್ಯಾರ್ಥಿಗಳು ಶಾಲೆಗೆ ಪ್ರಯಾಣದ ಸಮಯವನ್ನು ನಿಮಿಷಗಳಲ್ಲಿ ಅಳೆದರು, ಒಟ್ಟು {n} ಜನ.","sw.s_jump":"ಉದ್ದ ಜಿಗಿತಗಳನ್ನು cm ನಲ್ಲಿ ಅಳೆಯಲಾಯಿತು, ಒಟ್ಟು {n}.","sw.s_clinic":"ಜನರು A ಮತ್ತು B ಎಂಬ ಎರಡು ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಕಾದರು; ಆಸ್ಪತ್ರೆ A ಯ {n} ಕಾಯುವ ಸಮಯಗಳನ್ನು (ನಿಮಿಷಗಳಲ್ಲಿ) ಬರೆಯುತ್ತೇವೆ.","sw.s_stem":"ಒಂದು ತರಗತಿ ಪರೀಕ್ಷೆ ಬರೆಯಿತು. ಇಲ್ಲಿವೆ {n} ಅಂಕಗಳು.","sw.tens":"ಹತ್ತರ ಅಂಕಿ","sw.hund":"ನೂರರ ಅಂಕಿ","sw.st1":"<b>ಕಾಂಡ-ಎಲೆ ನಕ್ಷೆ</b> ಸಂಖ್ಯೆಗಳನ್ನು ಸಾಲುಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ. <b>ಕಾಂಡ</b> (ಎಡ) ಎಂದರೆ {d}; ಪ್ರತಿ <b>ಎಲೆ</b> (ಬಲ) ಮುಂದಿನ ಅಂಕಿ. ಆದ್ದರಿಂದ \"7 | 2\" ಎಂದರೆ {x}.","sw.st1s":"<b>ಕಾಂಡ-ಎಲೆ ನಕ್ಷೆ</b> ಸಂಖ್ಯೆಗಳನ್ನು ಸಾಲುಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ. <b>ಕಾಂಡ</b> (ಎಡ) ಎಂದರೆ {d}; ಪ್ರತಿ <b>ಎಲೆ</b> (ಬಲ) ಮುಂದಿನ ಅಂಕಿ, {lu} ಹೆಜ್ಜೆಗಳಲ್ಲಿ. ಆದ್ದರಿಂದ \"7 | 2\" ಎಂದರೆ {x}.","sw.st2":"ಅಂಕಗಳು {lo} ಯಿಂದ {hi} ವರೆಗೆ ಇವೆ. ಮಧ್ಯದವರೆಗೆ ಎಣಿಸಿ: <b>ಮಧ್ಯಾಂಕ</b> (ಮಧ್ಯದ ಅಂಕ) <b>{m}</b>.","sw.st3":"ತರಗತಿಯ ಮಧ್ಯದ ಅರ್ಧ ವಿದ್ಯಾರ್ಥಿಗಳು {q1} ಮತ್ತು {q3} ನಡುವೆ ಅಂಕ ಪಡೆದರು. ಅತಿ ಉದ್ದದ ಸಾಲು ಹೆಚ್ಚಾಗಿ ಬರುವ ಹತ್ತರ ಗುಂಪನ್ನು ತೋರಿಸುತ್ತದೆ.","sw.stTry":"ಪ್ರಯತ್ನಿಸಿ: ಹರಡಿಕೆಯ ಸ್ಲೈಡರ್ ಸರಿಸಿ. ಸಾಲುಗಳು ಉದ್ದ ಅಥವಾ ಗಿಡ್ಡವಾಗುತ್ತವೆ, ಪ್ರತಿ ಅಂಕವೂ ಕಾಣುತ್ತಲೇ ಇರುತ್ತದೆ.","sw.v0":"<b>ಬಿಂದು ನಕ್ಷೆ</b> ಪ್ರತಿ ಮೌಲ್ಯಕ್ಕೆ ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ಒಂದು ಚುಕ್ಕೆ ಇಡುತ್ತದೆ, ಆದ್ದರಿಂದ ರಾಶಿಗಳು ಯಾವುದು ಸಾಮಾನ್ಯ ಎಂದು ತೋರಿಸುತ್ತವೆ.","sw.v1":"<b>ಆಯತಚಿತ್ರ</b> ಮೌಲ್ಯಗಳನ್ನು ಸಮ ಅಂತರಗಳಾಗಿ (ವರ್ಗಗಳಾಗಿ) ಗುಂಪು ಮಾಡಿ, ಪ್ರತಿಯೊಂದರಲ್ಲಿ ಎಷ್ಟು ಬೀಳುತ್ತವೆ ಎಂದು ಪಟ್ಟಿ ಎಳೆಯುತ್ತದೆ.","sw.v2":"<b>ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ</b> ದತ್ತಾಂಶದ ಮಧ್ಯದ ಅರ್ಧವನ್ನು ಒಂದು ಪೆಟ್ಟಿಗೆಯಾಗಿ ತೋರಿಸುತ್ತದೆ, ಮಧ್ಯಾಂಕ (ಮಧ್ಯದ ಮೌಲ್ಯ) ಒಳಗೆ ಒಂದು ಗೆರೆಯಾಗಿರುತ್ತದೆ.","sw.v3":"<b>ಎರಡು ಗುಂಪುಗಳನ್ನು ಹೋಲಿಸಲು</b>, ಅವುಗಳ ಮಧ್ಯಗಳು ಎಷ್ಟು ದೂರ ಇವೆ, ಪ್ರತಿ ಗುಂಪು ಎಷ್ಟು ಹರಡಿದೆ ಎಂದು ನೋಡಿ.","sw.ctr":"ಕೇಂದ್ರ: ಸರಾಸರಿ (ಸಮವಾಗಿ ಹಂಚುವುದು) {mn}, ಮಧ್ಯಾಂಕ (ಮಧ್ಯದ ಮೌಲ್ಯ) {md}.","sw.sym":"ಎರಡೂ ಹತ್ತಿರವಿವೆ, ಆದ್ದರಿಂದ ದತ್ತಾಂಶ <b>ಸಮತೋಲನ</b>ದಲ್ಲಿದೆ (ಸಮಮಿತೀಯ).","sw.skR":"ಸರಾಸರಿ ಹೆಚ್ಚು: ಕೆಲವು ದೊಡ್ಡ ಮೌಲ್ಯಗಳು ಬಲಕ್ಕೆ ಉದ್ದದ ಬಾಲ ಮಾಡುತ್ತವೆ (<b>ಬಲಕ್ಕೆ ಓರೆ</b>).","sw.skL":"ಸರಾಸರಿ ಕಡಿಮೆ: ಕೆಲವು ಚಿಕ್ಕ ಮೌಲ್ಯಗಳು ಎಡಕ್ಕೆ ಉದ್ದದ ಬಾಲ ಮಾಡುತ್ತವೆ (<b>ಎಡಕ್ಕೆ ಓರೆ</b>).","sw.bin":"ಪ್ರತಿ ಪಟ್ಟಿ {w} ಆವರಿಸುತ್ತದೆ. ಅತಿ ಎತ್ತರದ ಪಟ್ಟಿ {lo}–{hi}: ಹೆಚ್ಚಾಗಿ ಬರುವ ಅಂತರ.","sw.clinicB":"ಆಸ್ಪತ್ರೆ B","sw.groupB":"ಗುಂಪು B","sw.cmp0":"{G}: ಸರಾಸರಿ {bm}, ವ್ಯತ್ಯಾಸವೇ ಇಲ್ಲ: ಎರಡೂ ಗುಂಪುಗಳು ಹೊಂದುತ್ತವೆ.","sw.cmpGap":"{G}: ಸರಾಸರಿ {bm}, ವ್ಯತ್ಯಾಸ {gap}.","sw.cmpLow":"{G}: ಸರಾಸರಿ {bm}, ವ್ಯತ್ಯಾಸ {gap} (B ಕಡಿಮೆ).","sw.mad":"ಒಂದು ಸಾಮಾನ್ಯ ಮೌಲ್ಯ ತನ್ನ ಗುಂಪಿನ ಸರಾಸರಿಯಿಂದ ಸುಮಾರು {m} ದೂರದಲ್ಲಿರುತ್ತದೆ.","sw.times":"ವ್ಯತ್ಯಾಸ ಅದರ {k} ಪಟ್ಟು.","sw.kLow":"1 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಗುಂಪುಗಳು ಬಹಳಷ್ಟು ಒಂದರ ಮೇಲೊಂದು ಬೀಳುತ್ತವೆ.","sw.kHigh":"2 ಕ್ಕಿಂತ ಹೆಚ್ಚು: ಗುಂಪುಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಬೇರೆ.","sw.kMid":"1 ಮತ್ತು 2 ರ ನಡುವೆ: ಸ್ವಲ್ಪ ನಿಜವಾದ ವ್ಯತ್ಯಾಸ, ಕೊಂಚ ಸೇರಿಕೆಯೊಂದಿಗೆ.","sw.iqr":"ಹರಡಿಕೆ: ಮಧ್ಯದ ಅರ್ಧ ಮೌಲ್ಯಗಳು {q1} ಮತ್ತು {q3} ನಡುವೆ ಇವೆ, ಅಗಲ <b>{i}</b> (ಅಂತರ-ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ). ಅಗಲ ಹೆಚ್ಚಾದರೆ ಹರಡಿಕೆ ಹೆಚ್ಚು.","sw.out":"ದೂರದ ಮೌಲ್ಯ {v} ಒಂದು <b>ಹೊರಗಿನ ಮೌಲ್ಯ</b>. ಅದು ಸರಾಸರಿಯನ್ನು ಎಳೆಯುತ್ತದೆ, ಆದರೆ ಮಧ್ಯಾಂಕ ಅಷ್ಟೇನೂ ಸರಿಯುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಮಧ್ಯಾಂಕ ಹೆಚ್ಚು ನ್ಯಾಯಯುತ.","sw.tryB":"ಪ್ರಯತ್ನಿಸಿ: \"ಗುಂಪು B ಎಷ್ಟು ಹೆಚ್ಚು\" ಬದಲಿಸಿ. ಎರಡು ರಾಶಿಗಳು ದೂರ ಅಥವಾ ಹತ್ತಿರ ಸರಿಯುತ್ತವೆ.","sw.tryO":"ಪ್ರಯತ್ನಿಸಿ: ಸ್ಲೈಡರ್‌ನಿಂದ ಒಂದು ಹೊರಗಿನ ಮೌಲ್ಯ ಸೇರಿಸಿ, ಮಧ್ಯಾಂಕ ಅಲ್ಲೇ ಇರುವಾಗ ಸರಾಸರಿ ಸರಿಯುವುದನ್ನು ನೋಡಿ.",
  "v.sd":"ಮಾನಕ ವಿಚಲನೆ",
  "t7":"ಮಾನಕ ವಿಚಲನೆ σ = √(Σ(x − x̄)² ÷ n) = {sd}{u}: ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನೆಯಂತೆ ({mad}{u}) ಇದು ಸರಾಸರಿಯ ಸುತ್ತಲಿನ ಹರಡುವಿಕೆಯನ್ನು ಅಳೆಯುತ್ತದೆ, ಆದರೆ ಅಂತರಗಳ ವರ್ಗ ತೆಗೆದುಕೊಳ್ಳುವುದರಿಂದ ದೂರದ ಮೌಲ್ಯಗಳು ಹೆಚ್ಚು ಲೆಕ್ಕಕ್ಕೆ ಬರುತ್ತವೆ.",
  "t7.b":"ಮಾನಕ ವಿಚಲನೆಯಿಂದ ಹರಡುವಿಕೆ ಹೋಲಿಕೆ: ಗುಂಪು A ಗೆ σ = {sd}{u}, ಗುಂಪು B ಗೆ σ = {sdb}{u}. ದೊಡ್ಡ σ ಎಂದರೆ ಮೌಲ್ಯಗಳು ಹೆಚ್ಚು ಹರಡಿವೆ; ಕೇಂದ್ರವನ್ನು ಸರಾಸರಿ ಅಥವಾ ಮಧ್ಯಾಂಕದಿಂದ ಹೋಲಿಸಿ.",
  "q6":"ಎರಡು ಗುಂಪುಗಳ ಸರಾಸರಿ ಒಂದೇ. A: {a}. B: {b}. ಪ್ರತಿಯೊಂದರ ಮಾನಕ ವಿಚಲನೆ ಕಂಡುಹಿಡಿದು ಯಾವುದು ಹೆಚ್ಚು ಹರಡಿದೆ ಎಂದು ತಿಳಿಸಿ.",
  "s6a":"ಎರಡೂ ಸರಾಸರಿಗಳು {m}; ಪ್ರತಿ ಮೌಲ್ಯಕ್ಕೆ {m} ನಿಂದ ಅಂತರ ತೆಗೆದು, ವರ್ಗ ಮಾಡಿ, ಸರಾಸರಿ ತೆಗೆದು, ವರ್ಗಮೂಲ ತೆಗೆದುಕೊಳ್ಳಿ.",
  "a6":"σA ≈ {a}, σB ≈ {b}: ಗುಂಪು B ಹೆಚ್ಚು ಹರಡಿದೆ",
  "name":"ದತ್ತಾಂಶ ಪ್ರದರ್ಶನ ಮತ್ತು ಹರಡಿಕೆ: ಬಿಂದು ನಕ್ಷೆ, ಆಯತಚಿತ್ರ, ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ",
  "fsub":"Q₁, Q₃ = ಕೆಳ ಮತ್ತು ಮೇಲಿನ ಅರ್ಧಗಳ ಮಧ್ಯಾಂಕಗಳು;  ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನ = ಸರಾಸರಿಯಿಂದ ಸರಾಸರಿ ದೂರ;  ಹೊರಗಿನ ಮೌಲ್ಯ: Q₁ − 1.5 × ವ್ಯಾಪ್ತಿಗಿಂತ ಕೆಳಗೆ ಅಥವಾ Q₃ + 1.5 × ವ್ಯಾಪ್ತಿಗಿಂತ ಮೇಲೆ",
  "idea":"ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಗಳು ಬದಲಾಗುತ್ತವೆ. ದತ್ತಾಂಶವನ್ನು ತೋರಿಸಿ (ಬಿಂದು ನಕ್ಷೆ, ಆಯತಚಿತ್ರ ಅಥವಾ ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ), ನಂತರ ಅದರ ಕೇಂದ್ರ, ಹರಡಿಕೆ ಮತ್ತು ಆಕಾರ ಹೇಳಿ.",
  "p.v":"ಪ್ರದರ್ಶನ","p.c":"ದತ್ತಾಂಶದ ಕೇಂದ್ರ","p.s":"ಹರಡಿಕೆ","p.k":"ಓರೆ (− ಎಡ, + ಬಲ)","p.n":"ಎಷ್ಟು ಮೌಲ್ಯಗಳು","p.o":"ಒಂದು ಹೊರಗಿನ ಮೌಲ್ಯ ಸೇರಿಸಿ (0 = ಇಲ್ಲ)","p.d":"ಗುಂಪು B ಎಷ್ಟು ಹೆಚ್ಚು",
  "ex.plants":"🌱 ಅವರೆ ಸಸಿಗಳ ಎತ್ತರ","ex.bus":"🚌 ಶಾಲೆಗೆ ಪ್ರಯಾಣದ ಸಮಯ","ex.jump":"🏃 ಉದ್ದ ಜಿಗಿತದ ದೂರಗಳು","ex.clinic":"🏥 ಎರಡು ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಕಾಯುವಿಕೆ",
  "plants.what":"🌱 2 ವಾರಗಳ ನಂತರ ಅವರೆ ಸಸಿಗಳ ಎತ್ತರ (cm)","bus.what":"🚌 ಮನೆಯಿಂದ ಶಾಲೆಗೆ ನಿಮಿಷಗಳು","jump.what":"🏃 ಉದ್ದ ಜಿಗಿತದ ದೂರಗಳು (cm)","clinic.what":"🏥 ಎರಡು ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ಕಾಯ್ದ ನಿಮಿಷಗಳು",
  "plants.u":" cm","bus.u":" ನಿ.","jump.u":" cm","clinic.u":" ನಿ.","plants.a":"A","plants.b":"B","bus.a":"A","bus.b":"B","jump.a":"A","jump.b":"B","clinic.a":"ಆಸ್ಪತ್ರೆ A","clinic.b":"ಆಸ್ಪತ್ರೆ B",
  "v.n":"ಮೌಲ್ಯಗಳು","v.mean":"ಸರಾಸರಿ","v.med":"ಮಧ್ಯಾಂಕ","v.iqr":"ಅಂತರ-ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ (Q₃ − Q₁)","v.mad":"ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನ","v.range":"ಕನಿಷ್ಠ – ಗರಿಷ್ಠ","v.shape":"ಆಕಾರ","v.out":"ಹೊರಗಿನ ಮೌಲ್ಯಗಳು","v.bmean":"ಗುಂಪು B ಸರಾಸರಿ","v.diff":"ಸರಾಸರಿಗಳ ನಡುವಿನ ದೂರ","v.madu":"ನಿರಪೇಕ್ಷ ವಿಚಲನ",
  "none":"ಇಲ್ಲ","sh.s":"ಸುಮಾರು ಸಮಮಿತ","sh.r":"ಬಲಕ್ಕೆ ಓರೆ (ದೊಡ್ಡ ಮೌಲ್ಯಗಳ ಉದ್ದ ಬಾಲ)","sh.l":"ಎಡಕ್ಕೆ ಓರೆ (ಚಿಕ್ಕ ಮೌಲ್ಯಗಳ ಉದ್ದ ಬಾಲ)",
  "t1":"ಕೇಂದ್ರ: ಸರಾಸರಿ = {mean}{u}, ಮಧ್ಯಾಂಕ = {med}{u}. ಆಕಾರ: {shape}.",
  "t2":"ಹರಡಿಕೆ: Q₁ = {q1}, Q₃ = {q3}, ಆದ್ದರಿಂದ ಅಂತರ-ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ = {iqr}{u}: ದತ್ತಾಂಶದ ಮಧ್ಯದ ಅರ್ಧ. ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನ = {mad}{u}: ಸರಾಸರಿಯಾಗಿ ಒಂದು ಮೌಲ್ಯ ಸರಾಸರಿಯಿಂದ ಅಷ್ಟು ದೂರದಲ್ಲಿದೆ.",
  "t3.0":"ಬಿಂದು ನಕ್ಷೆ: {n} ಬಿಂದುಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದೂ ಒಂದು ಮೌಲ್ಯ. ರಾಶಿಗಳು ಗುಂಪುಗಳು, ಖಾಲಿ ಜಾಗಗಳು ಮತ್ತು ಶಿಖರಗಳನ್ನು ತಕ್ಷಣ ತೋರಿಸುತ್ತವೆ.",
  "t3.1":"ಆಯತಚಿತ್ರ: ಮೌಲ್ಯಗಳನ್ನು {w}{u} ಅಗಲದ ಸಮ ವರ್ಗಾಂತರಗಳಲ್ಲಿ ಗುಂಪು ಮಾಡುತ್ತೇವೆ; ವರ್ಗಾಂತರಗಳು ತಾಗಿರುವುದರಿಂದ ಸ್ತಂಭಗಳೂ ತಾಗಿವೆ. ಎತ್ತರದ ಸ್ತಂಭ {lo}–{hi}{u}.",
  "t3.2":"ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ: ಪೆಟ್ಟಿಗೆ Q₁ ರಿಂದ Q₃ ವರೆಗೆ, ಒಳಗೆ ಮಧ್ಯಾಂಕ; ಮೀಸೆಗಳು ಹೊರಗಿನವಲ್ಲದ ಕನಿಷ್ಠ ಮತ್ತು ಗರಿಷ್ಠ ಮೌಲ್ಯಗಳವರೆಗೆ. ಮಿತಿಗಳು: {f1} ಮತ್ತು {f2}{u}.",
  "t3.3":"ಎರಡು ಸರಾಸರಿಗಳ ನಡುವೆ {diff}{u}, ಸುಮಾರು {k} ನಿರಪೇಕ್ಷ ವಿಚಲನಗಳು. 1 ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ಗುಂಪುಗಳು ತುಂಬಾ ಬೆರೆಯುತ್ತವೆ; 2 ಕ್ಕಿಂತ ಹೆಚ್ಚಾದರೆ ಸ್ಪಷ್ಟವಾಗಿ ಬೇರೆ.",
  "t5.out":"ಹೊರಗಿನ ಮೌಲ್ಯ {list}{u}: ಇದು ಸರಾಸರಿಯನ್ನು ({mean}) ಎಳೆಯುತ್ತದೆ, ಆದರೆ ಮಧ್ಯಾಂಕ ({med}) ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ. ಓರೆ ದತ್ತಾಂಶಕ್ಕೆ ಮಧ್ಯಾಂಕ ಮತ್ತು ಅಂತರ-ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ ಹೇಳಿ.",
  "t5.none":"ಈಗ ಹೊರಗಿನ ಮೌಲ್ಯಗಳಿಲ್ಲ. ಜಾರುಕದಿಂದ ಒಂದನ್ನು ಸೇರಿಸಿ: ಸರಾಸರಿ ಚಲಿಸುತ್ತದೆ, ಮಧ್ಯಾಂಕ ಮತ್ತು ಅಂತರ-ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ ಬಹುತೇಕ ಬದಲಾಗುವುದಿಲ್ಲ. ಸಮಮಿತ ದತ್ತಾಂಶಕ್ಕೆ ಸರಾಸರಿ ಮತ್ತು ನಿರಪೇಕ್ಷ ವಿಚಲನ ಸೂಕ್ತ.",
  "t4.plants":"ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಪ್ರಶ್ನೆ: 'ನಮ್ಮ ತರಗತಿಯ ಅವರೆ ಸಸಿಗಳು ಎಷ್ಟು ಎತ್ತರ?' — ಉತ್ತರಗಳು ಬದಲಾಗುತ್ತವೆ. 'ನನ್ನ ಸಸಿ ಎಷ್ಟು ಎತ್ತರ?' ಗೆ ಒಂದೇ ಉತ್ತರ, ಆದ್ದರಿಂದ ಅದು ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಪ್ರಶ್ನೆಯಲ್ಲ.",
  "t4.bus":"ಪ್ರಯಾಣದ ಸಮಯಗಳು ಬಲಕ್ಕೆ ಓರೆ: ಕೆಲವರು ದೂರದಲ್ಲಿ ವಾಸಿಸುತ್ತಾರೆ. ಸಾಮಾನ್ಯ ವಿದ್ಯಾರ್ಥಿಗೆ ಮಧ್ಯಾಂಕ ({med}{u}) ಸರಾಸರಿಗಿಂತ ({mean}{u}) ಉತ್ತಮ.",
  "t4.jump":"ತರಬೇತುದಾರರು ಆಟಗಾರರನ್ನು ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆಗಳಿಂದ ಹೋಲಿಸುತ್ತಾರೆ: ಚಿಕ್ಕ ಪೆಟ್ಟಿಗೆ ಎಂದರೆ ಜಿಗಿತಗಳು ಸ್ಥಿರ.",
  "t4.clinic":"ಎರಡು ಗುಂಪುಗಳನ್ನು ಹೋಲಿಸಲು ಕೇಂದ್ರಗಳ ನಡುವಿನ ದೂರ ಮತ್ತು ಹರಡಿಕೆ ಎರಡನ್ನೂ ನೋಡಿ: ದೊಡ್ಡ ಹರಡಿಕೆಯೊಂದಿಗೆ ಸಣ್ಣ ದೂರ ಆಕಸ್ಮಿಕವಾಗಿರಬಹುದು.",
  "t6":"ನಕ್ಷೆ ಬರೆಯುವ ಮೊದಲು ದತ್ತಾಂಶ ಶುದ್ಧಗೊಳಿಸಿ: ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿ, ಬರವಣಿಗೆ ತಪ್ಪು ಸರಿಪಡಿಸಿ (25 ರ ಹತ್ತಿರದ ಮೌಲ್ಯಗಳಲ್ಲಿ 250), ಪ್ರಶ್ನೆ ಕೇಳುವ ಗುಂಪನ್ನು ಮಾತ್ರ ಇಡಿ.",
  "q1":"ಫಲಕದಲ್ಲಿ ({what}): ಕನಿಷ್ಠ = {min}, Q₁ = {q1}, ಮಧ್ಯಾಂಕ = {med}, Q₃ = {q3}, ಗರಿಷ್ಠ = {max}. ಅಂತರ-ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಮಿತಿಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. ಹೊರಗಿನ ಮೌಲ್ಯಗಳಿವೆಯೇ?",
  "s1f":"ಮಿತಿಗಳು: {q1} − 1.5 × {iqr} = {f1} ಮತ್ತು {q3} + 1.5 × {iqr} = {f2}","s1o":"ಮಿತಿಗಳ ಹೊರಗೆ: {list}","s1n":"ಯಾವ ಮೌಲ್ಯವೂ ಮಿತಿಗಳ ಹೊರಗಿಲ್ಲ: ಹೊರಗಿನ ಮೌಲ್ಯಗಳಿಲ್ಲ",
  "a1":"ವ್ಯಾಪ್ತಿ = {iqr}; ಮಿತಿಗಳು {f1} ಮತ್ತು {f2}",
  "q2":"ಏಳು ವಿದ್ಯಾರ್ಥಿಗಳ ಅಂಕಗಳು {list}. ಮಧ್ಯಾಂಕ, Q₁, Q₃ ಮತ್ತು ಅಂತರ-ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ.","s.sort":"ಕ್ರಮವಾಗಿ: {list}","s2":"ಮಧ್ಯಾಂಕ = 4ನೇ ಮೌಲ್ಯ = {m}; Q₁ = ಕೆಳಗಿನ ಮೂರರ ಮಧ್ಯ = {q1}; Q₃ = ಮೇಲಿನ ಮೂರರ ಮಧ್ಯ = {q3}",
  "q3":"{list} ರ ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನ ಕಂಡುಹಿಡಿಯಿರಿ.","s3":"ಸರಾಸರಿಯಿಂದ ದೂರಗಳು: {list}",
  "q4":"ಒಂದು ತರಗತಿ ತಮ್ಮ ನಾಡಿ ಬಡಿತ ಬರೆಯಿತು: {list}. ಒಂದು ಮೌಲ್ಯ ಬರವಣಿಗೆ ತಪ್ಪು. ದತ್ತಾಂಶ ಶುದ್ಧಗೊಳಿಸಿ, ನಂತರ ಸರಾಸರಿ ಮತ್ತು ಮಧ್ಯಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"{bad} ಉಳಿದವುಗಳಿಂದ ತುಂಬಾ ದೂರ (ದಶಮಾಂಶ ಬಿಂದು ಬಿಟ್ಟುಹೋಗಿದೆ). ಅದರೊಂದಿಗೆ: ಸರಾಸರಿ = {mean}, ಮಧ್ಯಾಂಕ = {med}","s4b":"ಅದಿಲ್ಲದೆ: ಸರಾಸರಿ = {mean}, ಮಧ್ಯಾಂಕ = {med}","a4":"{bad} ತೆಗೆಯಿರಿ: ಸರಾಸರಿ = {mean}, ಮಧ್ಯಾಂಕ = {med}",
  "q5":"ತರಗತಿ A ಸರಾಸರಿ {a}, ತರಗತಿ B ಸರಾಸರಿ {b}, ಎರಡಕ್ಕೂ ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನ = {m}. ಸರಾಸರಿಗಳು ಎಷ್ಟು ವಿಚಲನಗಳಷ್ಟು ದೂರ?","s5a":"2 ಕ್ಕಿಂತ ಕಡಿಮೆ: ಗುಂಪುಗಳು ತುಂಬಾ ಬೆರೆಯುತ್ತವೆ","s5b":"2 ಅಥವಾ ಹೆಚ್ಚು: ಸ್ಪಷ್ಟ ವ್ಯತ್ಯಾಸ","a5":"{k} ವಿಚಲನಗಳು",
  "c.v0":"ಬಿಂದು ನಕ್ಷೆ","c.v1":"ಆಯತಚಿತ್ರ","c.v2":"ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ","c.v3":"ಎರಡು ಗುಂಪುಗಳ ಹೋಲಿಕೆ","c.med":"ಮಧ್ಯಾಂಕ = {m}","c.mean":"ಸರಾಸರಿ","c.iqr":"ಚತುರ್ಥಕ ವ್ಯಾಪ್ತಿ","c.mad":"ನಿರಪೇಕ್ಷ ವಿಚಲನ","c.bmean":"ಸರಾಸರಿ B",
  "c.width":"ವರ್ಗಾಂತರ ಅಗಲ {w}","c.fence":"ಮಿತಿಗಳು {f1}, {f2}","c.gap":"ದೂರ {d} ≈ {k} ವಿಚಲನ",
  "ex.stem":"🌿 ತರಗತಿ ಪರೀಕ್ಷಾ ಅಂಕಗಳ ಕಾಂಡ-ಎಲೆ ಆಲೇಖ",
  "stem.u":"",
  "st.min":"ಕನಿಷ್ಠ",
  "st.max":"ಗರಿಷ್ಠ",
  "st.med":"ಮಧ್ಯಾಂಕ",
  "st.stem":"ಕಾಂಡ",
  "st.leaf":"ಎಲೆಗಳು",
  "st.key":"ಕೀಲಿ: {a} | {b} = {v}",
  "st.tip":"ಪ್ರತಿ ಮೌಲ್ಯ ಉಳಿಸಿ ಆಕಾರ ತೋರಿಸುತ್ತದೆ",
  "t1.stem":"ಕಾಂಡ-ಎಲೆ ಆಲೇಖದಲ್ಲಿ {n} ಅಂಕಗಳು: ಪ್ರತಿ ಕಾಂಡ ಹತ್ತರ ಅಂಕಿ, ಪ್ರತಿ ಎಲೆ ಬಿಡಿ ಅಂಕಿ. ಮೌಲ್ಯಗಳು {lo} ರಿಂದ {hi}; ಮಧ್ಯಾಂಕ {m}.",
  "t2.stem":"ಪಕ್ಕಕ್ಕೆ ತಿರುಗಿಸಿ ನೋಡಿದರೆ ಸ್ತಂಭಾಲೇಖದಂತೆ ಆಕಾರ ಕಾಣುತ್ತದೆ, ಆದರೆ ಪ್ರತಿ ಮೂಲ ಮೌಲ್ಯವೂ ಕಾಣುತ್ತಿರುತ್ತದೆ. ಇಲ್ಲಿ {k} ಕಾಂಡಗಳು.",
  "t3.stem":"ಕೇಳು: ಯಾವ ಅಂಕ ಹೆಚ್ಚು ಬಾರಿ? ಖಾಲಿ ಎಲ್ಲಿ? ಆಕಾರ ಓರೆಯೇ?",
  "t4.stem":"ಕಾಂಡ-ಎಲೆ ಚಿಕ್ಕ ದತ್ತಾಂಶಕ್ಕೆ (ಸುಮಾರು 15 ರಿಂದ 50 ಮೌಲ್ಯ) ಹೊಂದುತ್ತದೆ. ದೊಡ್ಡದಕ್ಕೆ ಸ್ತಂಭಾಲೇಖ ಅಥವಾ ಪೆಟ್ಟಿಗೆ ಆಲೇಖ.",
  "q1.stem":"ಫಲಕದಲ್ಲಿ: {n} ಅಂಕಗಳ ಕಾಂಡ-ಎಲೆ ಆಲೇಖ. ಅದರಿಂದ ಮಧ್ಯಾಂಕ ಹೇಗೆ ಕಂಡುಹಿಡಿಯುವೆ?",
  "s1.stem":"ಚಿಕ್ಕದರಿಂದ ಸ್ಥಾನ {h} ವರೆಗೆ ಎಲೆ ಎಣಿಸು",
  "q2.stem":"ಈ ಅಂಕಗಳ ಕಾಂಡ-ಎಲೆ ಆಲೇಖ ಬಿಡಿಸು: {l}. ಮಧ್ಯಾಂಕ ಎಷ್ಟು?",
  "s2.stem":"ಪ್ರತಿ ಕಾಂಡದ ಎಲೆಗಳನ್ನು ಕ್ರಮಗೊಳಿಸಿ ಮಧ್ಯ ಮೌಲ್ಯದವರೆಗೆ ಎಣಿಸು",
  "q3.stem":"ಕಾಂಡ-ಎಲೆ ಆಲೇಖದ ಮೊದಲ ಸಾಲು \"{a} | 2 5\". ಎಲೆಗಳ ಅರ್ಥ ಏನು?",
  "s3.stem":"ಕಾಂಡ = ಮುಂದಿನ ಅಂಕಿ, ಎಲೆ = ಕೊನೆಯ ಅಂಕಿ",
  "s3b.stem":"ಪ್ರತಿ ಎಲೆ ಒಂದು ಮೌಲ್ಯ",
  "a3.stem":"ಆ ಕಾಂಡದ ಎರಡು ಮೌಲ್ಯ, 2 ಮತ್ತು 5 ರಲ್ಲಿ ಮುಗಿಯುವವು",
  "q4.stem":"20 ಪರೀಕ್ಷಾ ಅಂಕಗಳಿಗೆ ಶಿಕ್ಷಕರು ಸ್ತಂಭಾಲೇಖದ ಬದಲು ಕಾಂಡ-ಎಲೆ ಏಕೆ ಆರಿಸಬಹುದು?",
  "s4.stem":"ಸ್ತಂಭಾಲೇಖ ಮೌಲ್ಯಗಳನ್ನು ಪಟ್ಟಿಗಳಲ್ಲಿ ಗುಂಪಿಸಿ ಮರೆಮಾಡುತ್ತದೆ",
  "s4b.stem":"ಕಾಂಡ-ಎಲೆ ಪ್ರತಿ ಮೌಲ್ಯ ಉಳಿಸಿ ಆಕಾರವೂ ತೋರಿಸುತ್ತದೆ",
  "a4.stem":"ಆಕಾರ ಕಾಣುತ್ತದೆ, ಪ್ರತಿ ಅಂಕವೂ ಉಳಿಯುತ್ತದೆ"
 }
},
kw:{
  en:{law:["dot plot","box plot","box-and-whisker","histogram","interquartile","iqr","quartile","mean absolute deviation","five-number summary","statistical question","distribution shape","skewed","outlier"],
    ex:{stem:["stemplot", "stem-and-leaf", "stem and leaf"],plants:["bean plant","plant heights"],bus:["travel time","commute","bus travel"],jump:["long jump"],clinic:["clinic","wait time","waiting time","two clinics"]},
    vdot:["dot plot"],vhist:["histogram"],vbox:["box plot","box-and-whisker","whisker"],vcmp:["compare","two groups","two clinics"],
    cw:["centre","center","median","mean"],sw:["spread","mad "],ow:["outlier of","outlier"],dw:["higher by","shift"],dwa:["minutes longer","longer","higher","more"],nw:["n =","n="],countw:["students","plants","values","patients","jumps","people"],param:{s:["spread"]}},
  es:{law:["diagrama de puntos","diagrama de caja","caja y bigotes","histograma","rango intercuartílico","cuartil","desviación media absoluta","pregunta estadística","sesgada","valor atípico"],
    ex:{stem:["tallo y hojas"],plants:["frijol","altura de las plantas"],bus:["tiempo de viaje","en autobús a la escuela"],jump:["salto de longitud"],clinic:["clínica","clínicas","tiempo de espera"]},
    vdot:["diagrama de puntos"],vhist:["histograma"],vbox:["diagrama de caja","bigotes"],vcmp:["comparar","dos grupos","dos clínicas"],
    cw:["centro","mediana","media"],sw:["dispersión"],ow:["atípico"],dw:["mayor en"],dwa:["más","minutos más"],nw:[],countw:["estudiantes","alumnos","plantas","datos","pacientes"],param:{s:["dispersión"]}},
  hi:{law:["बिंदु आलेख","बॉक्स आलेख","आयतचित्र","चतुर्थक","अंतर-चतुर्थक","माध्य निरपेक्ष विचलन","सांख्यिकीय प्रश्न","बाह्य मान"],
    ex:{stem:["तना-पत्ती", "तना पत्ती"],plants:["सेम","पौधों की ऊँचाई"],bus:["बस से स्कूल","स्कूल जाने का समय","यात्रा का समय"],jump:["लंबी कूद"],clinic:["दवाखान","अस्पताल","प्रतीक्षा"]},
    vdot:["बिंदु आलेख"],vhist:["आयतचित्र"],vbox:["बॉक्स आलेख"],vcmp:["तुलना","दो समूह"],
    cw:["केंद्र","माध्यक"],sw:["फैलाव"],ow:["बाह्य मान"],dw:[],dwa:[],nw:[],countw:["पौधे","विद्यार्थी","छात्र","मरीज़"],param:{s:["फैलाव"]}},
  te:{law:["బిందు చిత్రం","పెట్టె చిత్రం","సోపాన చిత్రం","చతుర్థాంశ","సగటు పరమ విచలనం","సాంఖ్యక ప్రశ్న","బాహ్య విలువ"],
    ex:{stem:["కాండం-ఆకు", "కాండం ఆకు"],plants:["చిక్కుడు","మొక్కల ఎత్తు"],bus:["బస్సులో బడికి","బడికి ప్రయాణ","ప్రయాణ సమయం"],jump:["లాంగ్ జంప్"],clinic:["ఆసుపత్రు","ఆసుపత్రి","వేచి ఉండే"]},
    vdot:["బిందు చిత్రం"],vhist:["సోపాన చిత్రం"],vbox:["పెట్టె చిత్రం"],vcmp:["పోల్చ","రెండు సమూహాల","రెండు ఆసుపత్రు"],
    cw:["కేంద్రం","మధ్యగతం"],sw:["విస్తరణ"],ow:["బాహ్య విలువ"],dw:[],dwa:[],nw:[],countw:["మొక్కలు","విద్యార్థులు","రోగులు"],param:{s:["విస్తరణ"]}},
  ta:{law:["புள்ளி வரைபடம்","பெட்டி வரைபடம்","செவ்வக வரைபடம்","கால்மான","சராசரி தனி விலக்கம்","புள்ளியியல் கேள்வி","விலகல் மதிப்பு"],
    ex:{stem:["தண்டு-இலை", "தண்டு இலை"],plants:["அவரை","செடிகளின் உயரம்"],bus:["பள்ளிப் பேருந்து","பயண நேர"],jump:["நீளம் தாண்டுதல்"],clinic:["மருத்துவமனை","காத்திருப்பு"]},
    vdot:["புள்ளி வரைபடம்"],vhist:["செவ்வக வரைபடம்"],vbox:["பெட்டி வரைபடம்"],vcmp:["ஒப்பிடு","இரு குழு","இரண்டு மருத்துவமனை"],
    cw:["மையம்","இடைநிலை"],sw:["பரவல்"],ow:["விலகல் மதிப்பு"],dw:[],dwa:[],nw:[],countw:["மாணவர்கள்","செடிகள்","நோயாளிகள்"],param:{s:["பரவல்"]}},
  kn:{law:["ಬಿಂದು ನಕ್ಷೆ","ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ","ಆಯತಚಿತ್ರ","ಚತುರ್ಥಕ","ಸರಾಸರಿ ನಿರಪೇಕ್ಷ ವಿಚಲನ","ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಪ್ರಶ್ನೆ","ಹೊರಗಿನ ಮೌಲ್ಯ"],
    ex:{stem:["ಕಾಂಡ-ಎಲೆ", "ಕಾಂಡ ಎಲೆ"],plants:["ಅವರೆ","ಸಸಿಗಳ ಎತ್ತರ"],bus:["ಬಸ್ ಪ್ರಯಾಣ","ಶಾಲೆಗೆ ಪ್ರಯಾಣ"],jump:["ಉದ್ದ ಜಿಗಿತ"],clinic:["ಆಸ್ಪತ್ರೆ","ಕಾಯುವ"]},
    vdot:["ಬಿಂದು ನಕ್ಷೆ"],vhist:["ಆಯತಚಿತ್ರ"],vbox:["ಪೆಟ್ಟಿಗೆ ನಕ್ಷೆ"],vcmp:["ಹೋಲಿಸಿ","ಎರಡು ಗುಂಪು","ಎರಡು ಆಸ್ಪತ್ರೆ"],
    cw:["ಕೇಂದ್ರ","ಮಧ್ಯಾಂಕ"],sw:["ಹರಡಿಕೆ"],ow:["ಹೊರಗಿನ ಮೌಲ್ಯ"],dw:[],dwa:[],nw:[],countw:["ಸಸಿಗಳು","ವಿದ್ಯಾರ್ಥಿಗಳು","ರೋಗಿಗಳು"],param:{s:["ಹರಡಿಕೆ"]}}
}
});
})(window.TB);
