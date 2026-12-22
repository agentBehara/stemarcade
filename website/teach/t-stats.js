// Mean, Median & Mode — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='stats', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const VK=['v1','v2','v3','v4','v5','v6','v7','v8'];
const nice=v=>{ const e=Math.pow(10,Math.floor(Math.log10(v))), f=v/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; };
const VR=p=>VK.slice(0,clamp(Math.round(p.n),3,8)).map(k=>p[k]);
const list=a=>a.map(v=>fmt(v)).join(', ');
const VS=['•••','x·f','▥'];   // list of values (dot plot), frequency table (also weighted mean), grouped data (class intervals)
const vsi=v=>Math.max(0,VS.indexOf(v));
// frequency table / grouped data: v1…vn are the frequencies of x = s0, s0 + w, …  or of the classes s0–(s0 + w), …
function grp(p){ const n=clamp(Math.round(p.n),3,8), w=Math.max(0.5,+p.w||1), s0=+p.s0||0, mode=vsi(p.m);
  const f=VK.slice(0,n).map(k=>Math.max(0,Math.round(+p[k]||0))), x=f.map((_,i)=>mode===2?s0+i*w+w/2:s0+i*w), lo=f.map((_,i)=>s0+i*w);
  const N=f.reduce((a,b)=>a+b,0), fx=f.map((v,i)=>v*x[i]), sfx=fx.reduce((a,b)=>a+b,0), cf=[]; f.reduce((a,v,i)=>(cf[i]=a+v),0);
  const mean=N?sfx/N:NaN, top=Math.max(...f), mi=f.indexOf(top), plain=x.reduce((a,b)=>a+b,0)/n;
  let med=NaN, k=-1;
  if(N){ if(mode===2){ k=cf.findIndex(c=>c>=N/2); const cb=k>0?cf[k-1]:0; med=lo[k]+(N/2-cb)/f[k]*w; }
    else { const at=q=>x[cf.findIndex(c=>c>=q)]; med=N%2?at((N+1)/2):(at(N/2)+at(N/2+1))/2; k=cf.findIndex(c=>c>=N/2); } }
  const f1=top, f0=mi>0?f[mi-1]:0, f2=mi<n-1?f[mi+1]:0, den=2*f1-f0-f2, gmode=den>0?lo[mi]+(f1-f0)/den*w:lo[mi]+w/2;
  return {n,w,s0,mode,f,x,lo,N,fx,sfx,cf,mean,med,k,top,mi,f0,f1,f2,den,gmode,plain}; }
TB.topic({
id:ID, subj:'math', ord:10, short:"x̄ = Σx ÷ n",
hint:[],
route:[{re:'frequency table|frequency distribution|grouped data|modal class|ogive|weighted (average|mean)|tabla de frecuencias|datos agrupados|media ponderada|बारंबारता सारणी|वर्गीकृत आँकड़|भारित माध्य|పౌనఃపున్య పట్టిక|వర్గీకృత దత్తాంశ|భారిత సగటు|நிகழ்வெண் அட்டவணை|தொகுக்கப்பட்ட தரவு|நிறையிட்ட சராசரி|ಆವೃತ್ತಿ ಕೋಷ್ಟಕ|ವರ್ಗೀಕೃತ ದತ್ತಾಂಶ|ತೂಕದ ಸರಾಸರಿ',s:16}],
formula:'x̄ = Σx ÷ n',
params:{ m:{l:'p.m',choice:VS}, s0:{l:'p.s0',u:'',min:0,max:500,step:0.5}, w:{l:'p.w',u:'',min:0.5,max:100,step:0.5}, n:{l:'p.n',u:'',min:3,max:8,step:1},
  v1:{l:'p.v1',u:'',min:0,max:200,step:0.5}, v2:{l:'p.v2',u:'',min:0,max:200,step:0.5}, v3:{l:'p.v3',u:'',min:0,max:200,step:0.5}, v4:{l:'p.v4',u:'',min:0,max:200,step:0.5},
  v5:{l:'p.v5',u:'',min:0,max:200,step:0.5}, v6:{l:'p.v6',u:'',min:0,max:200,step:0.5}, v7:{l:'p.v7',u:'',min:0,max:200,step:0.5}, v8:{l:'p.v8',u:'',min:0,max:200,step:0.5} },
examples:[
  {id:'marks',set:{m:'•••',s0:0,w:1,n:8,v1:72,v2:85,v3:64,v4:85,v5:90,v6:58,v7:85,v8:77},u:'',col:'#5c6bc0'},
  {id:'cricket',set:{m:'•••',s0:0,w:1,n:8,v1:45,v2:12,v3:0,v4:88,v5:34,v6:12,v7:102,v8:27},u:'',col:'#d32f2f'},
  {id:'rain',set:{m:'•••',s0:0,w:1,n:7,v1:0,v2:12.5,v3:30,v4:0,v5:8,v6:0,v7:54.5,v8:5},u:' mm',col:'#29b6f6'},
  {id:'shoe',set:{m:'•••',s0:0,w:1,n:8,v1:7,v2:8,v3:8,v4:9,v5:6,v6:8,v7:10,v8:7},u:'',col:'#ff9800'},
  {id:'sleep',set:{m:'x·f',s0:6,w:1,n:5,v1:3,v2:8,v3:12,v4:6,v5:1,v6:0,v7:0,v8:0},u:' h',col:'#7e57c2'},
  {id:'heights',set:{m:'▥',s0:140,w:5,n:6,v1:4,v2:7,v3:12,v4:9,v5:5,v6:3,v7:0,v8:0},u:' cm',col:'#26a69a'},
  {id:'juice',set:{m:'x·f',s0:20,w:5,n:4,v1:10,v2:6,v3:3,v4:1,v5:0,v6:0,v7:0,v8:0},u:'',col:'#ffa726'}
],
calc(p){ const a=VR(p), n=a.length, s=a.slice().sort((x,y)=>x-y), sum=a.reduce((x,y)=>x+y,0), mean=sum/n;
  const med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
  const cnt={}; a.forEach(v=>{ cnt[v]=(cnt[v]||0)+1; }); const top=Math.max(...Object.values(cnt));
  const modes=top>1?Object.keys(cnt).filter(k=>cnt[k]===top).map(Number).sort((x,y)=>x-y):[];
  return {a,n,s,sum,mean,med,modes,top,cnt,range:s[n-1]-s[0],view:vsi(p.m),g:grp(p)}; },
modeStr(r){ return r.modes.length?r.modes.map(v=>fmt(v)).join(', '):tx('none'); },
vals(p,r,ex){ const u=ex.u; if(r.view) return this.gvals(r.g,ex);
  return [[tx('v.data'),list(r.a)+u],['n',String(r.n)],[tx('v.sum')+' Σx',fmt(r.sum)+u],[tx('v.mean')+' x̄',fmt(r.mean)+u],[tx('v.med'),fmt(r.med)+u],[tx('v.mode'),this.modeStr(r)+(r.modes.length?u:'')],[tx('v.range'),fmt(r.range)+u]]; },
gvals(g,ex){ const u=ex.u;
  return [[tx('v.N')+' Σf',String(g.N)],['Σfx',fmt(g.sfx)],[tx('v.mean')+' x̄ = Σfx ÷ Σf',fmt(g.mean)+u],[tx('v.med'),fmt(g.med)+u],
    [tx(g.mode===2?'v.mclass':'v.mode'),g.mode===2?fmt(g.lo[g.mi])+'–'+fmt(g.lo[g.mi]+g.w)+u:fmt(g.x[g.mi])+u],g.mode===2?[tx('v.mode'),fmt(g.gmode)+u]:[tx('v.plain'),fmt(g.plain)+u]]; },
gtalk(g,ex){ const u=ex.u, k=Math.max(0,g.k), o={N:g.N,sfx:fmt(g.sfx),mean:fmt(g.mean),u,med:fmt(g.med),mode:fmt(g.mode===2?g.gmode:g.x[g.mi]),f:g.top,plain:fmt(g.plain),
    pos:g.N%2?fmt((g.N+1)/2):fmt(g.N/2)+', '+fmt(g.N/2+1),h:fmt(g.N/2),lc:fmt(g.lo[k]),uc:fmt(g.lo[k]+g.w),l:fmt(g.lo[k]),cf:fmt(k>0?g.cf[k-1]:0),fk:g.f[k]||0,w:fmt(g.w),
    ml:fmt(g.lo[g.mi]),mu:fmt(g.lo[g.mi]+g.w),f0:g.f0,f1:g.f1,f2:g.f2,emp:fmt(3*g.med-2*g.mean)};
  if(!g.N) return [tx('g.empty'),tx('t6'),tx('t4.'+ex.id,o),tx('t5f',o)];
  return g.mode===2?[tx('t1g',o),tx('t2g',o),tx('t3g',o),tx('t4.'+ex.id,o),tx('t5g',o),tx('t6')]:[tx('t1f',o),tx('t2f',o),tx('t3f',o),tx('t4.'+ex.id,o),tx('t5f',o),tx('t6')]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const f=fmt, u=ex.u||'', out=[], N=v=>+String(f(v)).replace(/,/g,''), eq=(x,res)=>Math.abs(x-N(res))<=1e-9*Math.max(1,Math.abs(x))?'=':'≈', S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(!r.view){
    out.push(S('data.'+(['marks','cricket','rain','shoe'].includes(ex.id)?ex.id:'other'),{n:r.n,list:list(r.a)}));
    out.push(S('avg'));
    out.push(S('mean',{sum:f(r.sum),u,n:r.n,e:eq(N(r.sum)/r.n,r.mean),m:f(r.mean)}));
    out.push(r.n%2?S('medOdd',{s:list(r.s),m:f(r.med),u}):S('medEven',{s:list(r.s),a:f(r.s[r.n/2-1]),b:f(r.s[r.n/2]),m:f(r.med),u}));
    out.push(r.modes.length?S(r.top===1?'mode1':'modeN',{m:this.modeStr(r),u,k:r.top})+(ex.id==='shoe'?' '+S('shoeStock'):''):S('noMode'));
    out.push(S(ex.id==='cricket'||ex.id==='rain'?'tryBig':'tryZero'));
    return out; }
  const G=r.g, cls=G.mode===2;
  if(!G.N){ out.push(S('empty')); out.push(S('emptyTry')); return out; }
  const own={sleep:1,juice:1,heights:2}[ex.id]===G.mode;
  const row=G.f.map((v,i)=>cls?`${f(G.lo[i])}–${f(G.lo[i]+G.w)}: ${v}`:`${f(G.x[i])}: ${v}`).join(', ');
  out.push(S(own?'tbl.'+ex.id:cls?'tblCls':'tblVal',{row}));
  if(!cls){
    out.push(S('freq'));
    out.push(S('freqMean',{sfx:f(G.sfx),N:G.N,e:eq(N(G.sfx)/G.N,G.mean),m:f(G.mean),u}));
    out.push(S(G.top===1?'freqMode1':'freqModeN',{x:f(G.x[G.mi]),u,k:G.top,med:f(G.med)}));
    out.push(S(ex.id==='juice'?'freqTryJuice':'freqTry')); }
  else {
    const k=Math.max(0,G.k);
    out.push(S('cls1',{a:f(G.lo[0]),b:f(G.lo[0]+G.w),c:f(G.x[0],2)}));
    out.push(S('cls2',{sfx:f(G.sfx),N:G.N,e:eq(N(G.sfx)/G.N,G.mean),m:f(G.mean),u}));
    out.push(S(own?'cls3own':'cls3val',{lo:f(G.lo[G.mi]),hi:f(G.lo[G.mi]+G.w),u,h:f(G.N/2),klo:f(G.lo[k]),khi:f(G.lo[k]+G.w),med:f(G.med)}));
    out.push(S(own?'clsTryOwn':'clsTryVal')); }
  return out; },
talk(p,r,ex){ if(r.view) return this.gtalk(r.g,ex); const n=r.n, u=ex.u;
  const t1=tx('t1',{n,sum:fmt(r.sum),mean:fmt(r.mean),u});
  const t2=n%2?tx('t2.odd',{n,pos:(n+1)/2,med:fmt(r.med),u}):tx('t2.even',{n,i:n/2,j:n/2+1,x:fmt(r.s[n/2-1]),y:fmt(r.s[n/2]),med:fmt(r.med),u});
  const t3=r.modes.length?tx('t3',{mode:this.modeStr(r),f:r.top,range:fmt(r.range),u}):tx('t3.none',{range:fmt(r.range),u});
  return [t1,t2,t3,tx('t4.'+ex.id,{mean:fmt(r.mean),med:fmt(r.med),mode:this.modeStr(r),u}),tx('t5l'),tx('t6')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, ph=t>=999?1:(t%8)/8, ax=70, aw=820, ay=330;
  sky(c,W,H,THEME.sky,THEME.sky);
  if(r.view){ this.gdraw(c,W,H,r.g,t,ex); return; }
  c.save();
  // example scenery
  if(id==='marks'){ c.strokeStyle='rgba(92,107,192,0.18)'; c.lineWidth=1; for(let y=60;y<540;y+=28){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); } c.strokeStyle='rgba(229,57,53,0.35)'; c.beginPath(); c.moveTo(48,0); c.lineTo(48,H); c.stroke(); }
  else if(id==='cricket'){ c.fillStyle='#4caf50'; c.fillRect(0,470,W,70); c.fillStyle='#d7c08a'; c.fillRect(W/2-170,480,340,50); c.fillStyle='#f5f5f5'; [W/2-150,W/2+150].forEach(x=>{ for(let i=-1;i<=1;i++) c.fillRect(x+i*6-1,482,3,22); }); }
  else if(id==='rain'){ c.strokeStyle='rgba(41,182,246,0.45)'; c.lineWidth=2; for(let i=0;i<40;i++){ const x=(i*97)%W, y=((i*53)+t*220)%540; c.beginPath(); c.moveTo(x,y); c.lineTo(x-4,y+14); c.stroke(); } }
  else { c.fillStyle='#8d6e63'; c.fillRect(0,476,W,64); for(let i=0;i<10;i++){ c.fillStyle=i%2?'#ffcc80':'#ffb74d'; c.fillRect(20+i*94,484,80,46); c.fillStyle='#6d4c41'; c.font='800 14px '+CF; c.textAlign='center'; c.fillText(String(5+i),60+i*94,512); } }
  label(c,exT(this,ex,'what'),ax+6,30,THEME.ink,16,'left'); label(c,tx('c.dot'),ax+6,62,THEME.gold,14,'left');
  // number line
  let lo=r.s[0], hi=r.s[r.n-1]; if(hi-lo<1e-9){ lo-=1; hi+=1; } const st=nice((hi-lo)/8); lo=Math.floor(lo/st)*st; hi=Math.ceil(hi/st)*st; if(hi-lo<st) hi=lo+st;
  const X=v=>ax+20+(v-lo)/(hi-lo)*(aw-40);
  c.strokeStyle=THEME.ink; c.lineWidth=3; c.beginPath(); c.moveTo(ax,ay); c.lineTo(ax+aw,ay); c.stroke();
  c.fillStyle=THEME.ink; c.font='700 14px '+CF; c.textAlign='center'; c.lineWidth=2;
  for(let v=lo;v<=hi+1e-9;v+=st){ c.beginPath(); c.moveTo(X(v),ay); c.lineTo(X(v),ay+8); c.stroke(); c.fillText(fmt(v),X(v),ay+26); }
  // markers: mean and median (always shown)
  const ml=(v,col,txt,y)=>{ c.strokeStyle=col; c.lineWidth=2.5; c.setLineDash([7,6]); c.beginPath(); c.moveTo(X(v),ay); c.lineTo(X(v),y+12); c.stroke(); c.setLineDash([]); label(c,txt,X(v),y,col,16); };
  ml(r.mean,THEME.gold,'x̄ = '+fmt(r.mean),132); ml(r.med,THEME.vel,tx('c.med',{m:fmt(r.med)}),164);
  // the dots fall in one by one, stacking on equal values
  const sp=Math.min(24,140/r.top), rad=Math.min(11,sp/2-1), seen={};
  r.a.forEach((v,i)=>{ const j=seen[v]=(seen[v]||0)+1, fy=ay-rad-3-(j-1)*sp, k=clamp((ph-i*0.25/r.n)/0.06,0,1), y=k<=0?-50:110+(fy-110)*(1-(1-k)*(1-k));
    if(k<=0) return; const isMode=r.modes.includes(v);
    c.fillStyle=ex.col; c.beginPath(); c.arc(X(v),y,rad,0,7); c.fill();
    if(id==='cricket'){ c.strokeStyle='#ffffff'; c.lineWidth=1.5; c.beginPath(); c.arc(X(v),y,rad*0.6,-1,1); c.stroke(); }
    if(isMode){ c.strokeStyle=THEME.force; c.lineWidth=3; c.beginPath(); c.arc(X(v),y,rad+3,0,7); c.stroke(); } });
  if(r.modes.length) r.modes.slice(0,3).forEach((m,i)=>label(c,(i?'':tx('c.mode')+' ')+fmt(m),X(m),ay+52+i*0,THEME.force,15));
  else label(c,tx('c.nomode'),ax+aw/2,ay+52,THEME.force,15);
  // the sorted list with the middle value(s)
  const n=r.n, bw=Math.min(64,560/n), x0=ax+aw/2-bw*n/2+40;
  label(c,tx('c.sorted'),x0-12,428,THEME.muted,14,'right');
  r.s.forEach((v,i)=>{ const mid=n%2?i===(n-1)/2:(i===n/2-1||i===n/2); c.fillStyle=mid?THEME.vel:THEME.panel; rr(c,x0+i*bw+2,410,bw-4,36,7); c.fill();
    c.fillStyle=mid?'#ffffff':THEME.ink; c.font='800 15px '+CF; c.textAlign='center'; c.fillText(fmt(v),x0+i*bw+bw/2,433,bw-8); });
  readout(c,[`x̄ = ${fmt(r.sum)} ÷ ${n} = ${fmt(r.mean)}`,tx('c.med',{m:fmt(r.med)}),tx('c.mode')+' '+this.modeStr(r)],W-300,24);
  c.restore();
},
gdraw(c,W,H,g,t,ex){ const ph=t>=999?1:(t%8)/8, u=ex.u, G=g.mode===2;
  c.save(); label(c,exT(this,ex,'what'),40,28,THEME.ink,16,'left'); label(c,tx(G?'c.grp':'c.freq'),40,60,THEME.gold,14,'left');
  // the table: x (or class) | f | fx | cf
  const cw=[130,70,100,80], x0=40, y0=86, rh=Math.min(40,330/(g.n+1)), heads=[tx(G?'c.cls':'c.x'),'f','f × x','cf'];
  let xx=x0; heads.forEach((h,i)=>{ c.fillStyle=THEME.panel; c.fillRect(xx+1,y0,cw[i]-2,rh-2); c.fillStyle=THEME.ink; c.font='800 14px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(h,xx+cw[i]/2,y0+rh/2,cw[i]-8); xx+=cw[i]; });
  const rows=t>=999?g.n:Math.min(g.n,Math.floor(ph*1.6*(g.n+1)));
  for(let i=0;i<rows;i++){ const y=y0+(i+1)*rh, hot=G?i===g.k:false, cells=[G?fmt(g.lo[i])+'–'+fmt(g.lo[i]+g.w):fmt(g.x[i]),String(g.f[i]),fmt(g.fx[i]),String(g.cf[i])];
    xx=x0; cells.forEach((v,j)=>{ c.fillStyle=i===g.mi&&j<2?'rgba(255,95,168,0.25)':hot&&j===3?'rgba(57,208,255,0.3)':'rgba(57,208,255,0.08)'; c.fillRect(xx+1,y,cw[j]-2,rh-2); c.fillStyle=THEME.ink; c.font='700 15px '+CF; c.textAlign='center'; c.fillText(v,xx+cw[j]/2,y+rh/2,cw[j]-8); xx+=cw[j]; }); }
  const yt=y0+(g.n+1)*rh; xx=x0; ['Σ',String(g.N),fmt(g.sfx),''].forEach((v,j)=>{ c.fillStyle=THEME.panel; c.fillRect(xx+1,yt,cw[j]-2,rh-2); c.fillStyle=THEME.gold; c.font='900 15px '+CF; c.textAlign='center'; c.fillText(v,xx+cw[j]/2,yt+rh/2,cw[j]-8); xx+=cw[j]; });
  // the chart: bars of f and the cumulative frequency (ogive) line
  const X0=500, X1=920, Y0=470, Y1=200, top=Math.max(1,g.N), mf=Math.max(1,g.top), bw=(X1-X0)/g.n, kk=clamp(ph*1.4,0,1);
  c.strokeStyle=THEME.ink; c.lineWidth=2; c.beginPath(); c.moveTo(X0,Y1-10); c.lineTo(X0,Y0); c.lineTo(X1+8,Y0); c.stroke();
  g.f.forEach((v,i)=>{ const h=(Y0-Y1)*0.55*v/mf*kk, xb=X0+i*bw+(G?0:bw*0.15), wb=G?bw:bw*0.7; c.fillStyle=i===g.mi?THEME.force:ex.col; c.globalAlpha=0.7; c.fillRect(xb,Y0-h,wb,h); c.globalAlpha=1;
    c.fillStyle=THEME.ink; c.font='700 12px '+CF; c.textAlign='center'; c.textBaseline='top'; c.fillText(G?fmt(g.lo[i]):fmt(g.x[i]),G?X0+i*bw:X0+i*bw+bw/2,Y0+6,bw); });
  if(G){ c.fillText(fmt(g.lo[g.n-1]+g.w),X1,Y0+6,bw); }
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath(); c.moveTo(X0,Y0); g.cf.forEach((v,i)=>{ const px=G?X0+(i+1)*bw:X0+i*bw+bw/2, py=Y0-(Y0-Y1)*v/top*kk; c.lineTo(px,py); }); c.stroke();
  label(c,tx('c.ogive'),X1,Y1-14,THEME.gold,13,'right');
  if(g.N&&isFinite(g.med)&&kk>=1){ const yh=Y0-(Y0-Y1)*0.5, xm=G?X0+(g.med-g.s0)/g.w*bw:X0+clamp(g.cf.findIndex(c=>c>=g.N/2),0,g.n-1)*bw+bw/2;
    c.strokeStyle=THEME.vel; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.moveTo(X0,yh); c.lineTo(xm,yh); c.lineTo(xm,Y0); c.stroke(); c.setLineDash([]);
    label(c,'N/2 = '+fmt(g.N/2),X0+6,yh-14,THEME.vel,13,'left'); }
  readout(c,['x̄ = '+fmt(g.sfx)+' ÷ '+g.N+' = '+fmt(g.mean)+u,tx('c.med',{m:fmt(g.med)+u}),tx('c.mode')+' '+(G?fmt(g.gmode):fmt(g.x[g.mi]))+u],W-330,14);
  c.restore(); },
gprob(g,ex){ const u=ex.u, G=g.mode===2, k=Math.max(0,g.k), tb=g.f.map((v,i)=>(G?fmt(g.lo[i])+'–'+fmt(g.lo[i]+g.w):fmt(g.x[i]))+': '+v).join(', ');
  const st=[`Σf = ${g.N}, Σfx = ${g.fx.map(fmt).join(' + ')} = ${fmt(g.sfx)}`,`x̄ = ${fmt(g.sfx)} ÷ ${g.N} = ${fmt(g.mean)}`];
  if(G){ st.push(tx('s.gmed',{h:fmt(g.N/2),l:fmt(g.lo[k]),cf:fmt(k>0?g.cf[k-1]:0),f:g.f[k]||0,w:fmt(g.w),m:fmt(g.med)})); st.push(tx('s.gmode',{l:fmt(g.lo[g.mi]),f0:g.f0,f1:g.f1,f2:g.f2,w:fmt(g.w),m:fmt(g.gmode)})); }
  else st.push(tx('s.fmed',{m:fmt(g.med)}),tx('s.mode',{m:fmt(g.x[g.mi]),f:g.top}));
  return {from:true,q:tx(G?'q1g':'q1f',{what:exT(this,ex,'what'),t:tb}),steps:st,ans:tx('a1',{m:fmt(g.mean)+u,md:fmt(g.med)+u,mo:fmt(G?g.gmode:g.x[g.mi])+u})}; },
problems(p,r,ex){ const n=r.n, u=ex.u;
  const medStep=n%2?tx('s.odd',{pos:(n+1)/2,m:fmt(r.med)}):tx('s.even',{x:fmt(r.s[n/2-1]),y:fmt(r.s[n/2]),m:fmt(r.med)});
  const cur=r.view?null:{from:true,q:tx('q1.'+ex.id,{list:list(r.a)}),steps:[`x̄ = Σx ÷ n = ${fmt(r.sum)} ÷ ${n} = ${fmt(r.mean)}`,tx('s.sort',{list:list(r.s)}),medStep,r.modes.length?tx('s.mode',{m:this.modeStr(r),f:r.top}):tx('none')],
    ans:tx('a1',{m:fmt(r.mean)+u,md:fmt(r.med)+u,mo:this.modeStr(r)})};
  const d2=[rint(20,60),rint(20,60),rint(20,60),rint(20,60),rint(20,60)], s2=d2.slice().sort((a,b)=>a-b), sum2=d2.reduce((a,b)=>a+b,0);
  const q2={q:tx('q2',{list:d2.join(', ')}),steps:[`x̄ = ${sum2} ÷ 5 = ${fmt(sum2/5)}`,tx('s.sort',{list:s2.join(', ')}),tx('s.odd',{pos:3,m:s2[2]})],ans:tx('a2',{m:fmt(sum2/5),md:s2[2]})};
  const m3=rint(20,40), a3=rint(10,m3), b3=rint(10,m3), c3=rint(10,m3), d3=4*m3-a3-b3-c3;
  const q3={q:tx('q3',{m:m3,a:a3,b:b3,c:c3}),steps:[tx('s3',{m:m3,t:4*m3}),`${4*m3} − (${a3} + ${b3} + ${c3}) = ${d3}`],ans:String(d3)};
  const fr=pick([[2,5,3,1],[1,3,6,2],[4,2,1,3],[3,1,2,6],[2,6,4,1]]), sz=[6,7,8,9], sfx=fr.reduce((a,f,i)=>a+f*sz[i],0), sf=fr.reduce((a,b)=>a+b,0), mo=sz[fr.indexOf(Math.max(...fr))];
  const q4={q:tx('q4',{f6:fr[0],f7:fr[1],f8:fr[2],f9:fr[3]}),steps:[`Σfx = ${fr.map((f,i)=>f+' × '+sz[i]).join(' + ')} = ${sfx}`,`Σf = ${sf}`,`x̄ = Σfx ÷ Σf = ${sfx} ÷ ${sf} = ${fmt(sfx/sf)}`,tx('s4',{m:mo})],ans:tx('a4',{m:fmt(sfx/sf),mo})};
  // grouped data (NCERT Class 10): mean, median, mode with class width 10
  const fq=[rint(2,6),rint(4,9),rint(8,14),rint(4,9),rint(1,5)], st=pick([0,10,20,30]), Nq=fq.reduce((a,b)=>a+b,0), mid=fq.map((_,i)=>st+i*10+5), sfx5=fq.reduce((a,f,i)=>a+f*mid[i],0), cl=i=>`${st+i*10}–${st+i*10+10}`;
  const tbl=fq.map((f,i)=>cl(i)+': '+f).join(', ');
  const q5={q:tx('q5',{t:tbl}),steps:[tx('s5',{m:mid.join(', ')}),`Σfx = ${sfx5}, Σf = ${Nq}`,`x̄ = ${sfx5} ÷ ${Nq} = ${fmt(sfx5/Nq)}`],ans:fmt(sfx5/Nq)};
  const cq=[]; fq.reduce((a,v,i)=>(cq[i]=a+v),0); const kq=cq.findIndex(c=>c>=Nq/2), cbq=kq>0?cq[kq-1]:0, mdq=st+kq*10+(Nq/2-cbq)/fq[kq]*10;
  const q6={q:tx('q6',{t:tbl}),steps:[tx('s6a',{cf:cq.join(', '),h:fmt(Nq/2),c:cl(kq)}),tx('s.gmed',{h:fmt(Nq/2),l:st+kq*10,cf:cbq,f:fq[kq],w:10,m:fmt(mdq)})],ans:fmt(mdq)};
  const mq=fq.indexOf(Math.max(...fq)), f0q=mq>0?fq[mq-1]:0, f2q=mq<4?fq[mq+1]:0, dq=2*fq[mq]-f0q-f2q, moq=dq>0?st+mq*10+(fq[mq]-f0q)/dq*10:st+mq*10+5;
  const q7={q:tx('q7',{t:tbl}),steps:[tx('s7a',{c:cl(mq),f:fq[mq]}),tx('s.gmode',{l:st+mq*10,f0:f0q,f1:fq[mq],f2:f2q,w:10,m:fmt(moq)})],ans:fmt(moq)};
  const w1=pick([20,30,40]), a8=rint(50,80), b8=rint(55,95);
  const q8={q:tx('q8',{w1,w2:100-w1,a:a8,b:b8}),steps:[`${a8} × ${w1} + ${b8} × ${100-w1} = ${a8*w1+b8*(100-w1)}`,`${a8*w1+b8*(100-w1)} ÷ 100 = ${fmt((a8*w1+b8*(100-w1))/100)}`],ans:fmt((a8*w1+b8*(100-w1))/100)};
  return [r.view?this.gprob(r.g,ex):cur,q2,q3,q4,q5,q6,q7,q8]; },
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), data=[];
  // grouped classes "140-145: 4, 145-150: 7 …" or a frequency table "6 h: 3, 7 h: 8 …"
  const cls=[...x.raw.matchAll(/(\d+(?:\.\d+)?)\s*[-–]\s*(\d+(?:\.\d+)?)\s*[:=→]\s*(\d+)/g)];
  const prs=[...x.raw.matchAll(/(\d+(?:\.\d+)?)\s*(?:[a-z\u0900-\u0dff.]{0,6})\s*[:=→]\s*(\d+)/gi)];
  if(cls.length>=3){ nums.forEach(n=>{ n.kind='used'; }); const k=Math.min(8,cls.length); setP('m','▥',tx('c.grp')); setP('s0',+cls[0][1]); setP('w',+cls[0][2]-(+cls[0][1]));
    for(let i=0;i<k;i++) setP(VK[i],+cls[i][3],tx('p.v'+(i+1))+' = '+cls[i][3]);
    setP('n',clamp(k,3,8),'n = '+k); return; }
  if(prs.length>=3&&!x.has(q,K.listw)){ nums.forEach(n=>{ n.kind='used'; }); const k=Math.min(8,prs.length); setP('m','x·f',tx('c.freq')); setP('s0',+prs[0][1]); setP('w',Math.max(0.5,(+prs[1][1])-(+prs[0][1])));
    for(let i=0;i<k;i++) setP(VK[i],+prs[i][2],tx('p.v'+(i+1))+' = '+prs[i][2]);
    setP('n',clamp(k,3,8),'n = '+k); return; }
  if(x.has(q,K.grpw)) setP('m','▥',tx('c.grp')); else if(x.has(q,K.freqw)) setP('m','x·f',tx('c.freq')); else if(x.has(q,K.dotw)) setP('m','•••',tx('c.dot'));
  nums.forEach(n=>{ const before=low.slice(Math.max(0,n.at-14),n.at), after=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?\s*/,'');
    n.kind='used'; if(x.has(before,K.outof)) return; if((K.countw||[]).some(w=>after.startsWith(w))) return; if(data.length<8) data.push(n.v); });
  if(data.length<2) return;
  if(!x.has(q,K.grpw)&&!x.has(q,K.freqw)) setP('m','•••',tx('c.dot'));
  data.forEach((v,i)=>setP(VK[i],v,tx('p.v'+(i+1))+' = '+fmt(v)));
  const n=clamp(data.length,3,8); setP('n',n,'n = '+n); },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","class test marks: 72, 85, 64, 85, 90, 58, 85, 77 — find the mean, median and mode","marks",{"n":8,"v1":72,"v2":85,"v3":64,"v4":85,"v5":90,"v6":58,"v7":85,"v8":77}],
  ["en","batting average: runs 45, 12, 0, 88, 34, 12, 102, 27","cricket",{"n":8,"v1":45,"v2":12,"v3":0,"v4":88,"v5":34,"v6":12,"v7":102,"v8":27}],
  ["en","rainfall this week in mm: 0, 12.5, 30, 0, 8, 0, 54.5 — mean and median","rain",{"n":7,"v1":0,"v2":12.5,"v3":30,"v4":0,"v5":8,"v6":0,"v7":54.5}],
  ["en","shoe sizes sold today: 7, 8, 8, 9, 6, 8, 10, 7 — which size is the mode?","shoe",{"n":8,"v1":7,"v2":8,"v3":8,"v4":9,"v5":6,"v6":8,"v7":10,"v8":7}],
  ["es","notas del examen: 6, 8, 7, 9, 8 — media, mediana y moda","marks",{"n":5,"v1":6,"v2":8,"v3":7,"v4":9,"v5":8}],
  ["es","tallas de zapatos vendidas: 38, 40, 39, 40, 41, 40","shoe",{"n":6,"v1":38,"v2":40,"v3":39,"v4":40,"v5":41,"v6":40}],
  ["hi","परीक्षा के अंक 45, 38, 50, 38, 42 का माध्य, माध्यक और बहुलक","marks",{"n":5,"v1":45,"v2":38,"v3":50,"v4":38,"v5":42}],
  ["hi","बल्लेबाज़ के रन 20, 55, 0, 31, 74, 20 का औसत","cricket",{"n":6,"v1":20,"v2":55,"v3":0,"v4":31,"v5":74,"v6":20}],
  ["te","వర్షపాతం (mm): 10, 0, 25, 5, 0, 40, 0 సగటు, మధ్యగతం","rain",{"n":7,"v1":10,"v2":0,"v3":25,"v4":5,"v5":0,"v6":40,"v7":0}],
  ["te","మార్కులు 72, 85, 64, 85, 90 బాహుళకం","marks",{"n":5,"v1":72,"v2":85,"v3":64,"v4":85,"v5":90}],
  ["ta","கிரிக்கெட் ஓட்டங்கள் 45, 12, 0, 88, 34 சராசரி, இடைநிலை அளவு","cricket",{"n":5,"v1":45,"v2":12,"v3":0,"v4":88,"v5":34}],
  ["ta","காலணி அளவுகள் 7, 8, 8, 9, 6, 8 முகடு","shoe",{"n":6,"v1":7,"v2":8,"v3":8,"v4":9,"v5":6,"v6":8}],
  ["kn","ಮಳೆ (mm) 12, 0, 6, 30, 0 ಸರಾಸರಿ ಮತ್ತು ಮಧ್ಯಾಂಕ","rain",{"n":5,"v1":12,"v2":0,"v3":6,"v4":30,"v5":0}],
  ["kn","ಶೂ ಗಾತ್ರಗಳು 6, 7, 7, 8, 9 ಬಹುಲಕ","shoe",{"n":5,"v1":6,"v2":7,"v3":7,"v4":8,"v5":9}],
  ["en","frequency table of hours of sleep in our class: 6 h: 3, 7 h: 8, 8 h: 12, 9 h: 6, 10 h: 1","sleep",{"m":"x·f","s0":6,"w":1,"n":5,"v1":3,"v2":8,"v3":12,"v4":6,"v5":1}],
  ["en","grouped data: heights 140-145: 4, 145-150: 7, 150-155: 12, 155-160: 9, 160-165: 5, 165-170: 3 — mean, median and modal class","heights",{"m":"▥","s0":140,"w":5,"n":6,"v1":4,"v2":7,"v3":12,"v4":9,"v5":5,"v6":3}],
  ["en","weighted average price of juice: 20: 10, 25: 6, 30: 3, 35: 1","juice",{"m":"x·f","s0":20,"w":5,"n":4,"v1":10,"v2":6,"v3":3,"v4":1}],
  ["es","tabla de frecuencias de horas de sueño: 6 h: 3, 7 h: 8, 8 h: 12, 9 h: 6","sleep",{"m":"x·f","s0":6,"n":4,"v1":3}],
  ["es","datos agrupados de estaturas 140-145: 4, 145-150: 7, 150-155: 12, 155-160: 9","heights",{"m":"▥","s0":140,"w":5,"n":4}],
  ["es","media ponderada del precio del jugo: 20: 10, 25: 6, 30: 3","juice",{"m":"x·f","s0":20,"w":5}],
  ["hi","नींद के घंटे की बारंबारता सारणी: 6: 3, 7: 8, 8: 12, 9: 6","sleep",{"m":"x·f","s0":6,"n":4}],
  ["hi","लंबाई के वर्गीकृत आँकड़े 140-145: 4, 145-150: 7, 150-155: 12","heights",{"m":"▥","s0":140,"w":5,"n":3}],
  ["hi","जूस के दाम का भारित माध्य: 20: 10, 25: 6, 30: 3","juice",{"m":"x·f","s0":20}],
  ["te","నిద్ర గంటల పౌనఃపున్య పట్టిక: 6: 3, 7: 8, 8: 12, 9: 6","sleep",{"m":"x·f","s0":6}],
  ["te","ఎత్తుల వర్గీకృత దత్తాంశం 140-145: 4, 145-150: 7, 150-155: 12","heights",{"m":"▥","s0":140}],
  ["te","రసం ధరల భారిత సగటు: 20: 10, 25: 6, 30: 3","juice",{"m":"x·f","s0":20}],
  ["ta","தூக்க நேர நிகழ்வெண் அட்டவணை: 6: 3, 7: 8, 8: 12, 9: 6","sleep",{"m":"x·f","s0":6}],
  ["ta","உயரங்கள் தொகுக்கப்பட்ட தரவு 140-145: 4, 145-150: 7, 150-155: 12","heights",{"m":"▥","s0":140}],
  ["ta","பழச்சாறு விலை நிறையிட்ட சராசரி: 20: 10, 25: 6, 30: 3","juice",{"m":"x·f","s0":20}],
  ["kn","ನಿದ್ರೆಯ ಗಂಟೆಗಳ ಆವೃತ್ತಿ ಕೋಷ್ಟಕ: 6: 3, 7: 8, 8: 12, 9: 6","sleep",{"m":"x·f","s0":6}],
  ["kn","ಎತ್ತರಗಳ ವರ್ಗೀಕೃತ ದತ್ತಾಂಶ 140-145: 4, 145-150: 7, 150-155: 12","heights",{"m":"▥","s0":140}],
  ["kn","ಜ್ಯೂಸ್ ಬೆಲೆಗಳ ತೂಕದ ಸರಾಸರಿ: 20: 10, 25: 6, 30: 3","juice",{"m":"x·f","s0":20}]
],
// every string, by language; keys are written without the "stats." prefix
i18n:{
 en:{
   "sw.data.marks":"These are {n} students' test marks: {list}.","sw.data.cricket":"These are a batter's runs in {n} innings (one turn at batting each): {list}.","sw.data.rain":"This is the rain each day for {n} days, in mm (millimetres of water): {list}.","sw.data.shoe":"These are the sizes of {n} pairs of shoes sold today: {list}.","sw.data.other":"Here are {n} numbers: {list}.","sw.avg":"An <b>average</b> is one number that stands for the whole list. There are three kinds: the <b>mean</b> (share the total equally), the <b>median</b> (the middle one) and the <b>mode</b> (the most common one).","sw.mean":"Mean: add them all: {sum}{u}. Share among {n}: {sum} ÷ {n} {e} <b>{m}{u}</b>.","sw.medOdd":"Median: sort them: {s}. The middle one is <b>{m}{u}</b>.","sw.medEven":"Median: sort them: {s}. Two are in the middle, {a} and {b}, so take halfway: <b>{m}{u}</b>.","sw.mode1":"Mode: <b>{m}{u}</b> appears most (1 time).","sw.modeN":"Mode: <b>{m}{u}</b> appears most ({k} times).","sw.shoeStock":"That is the size the shop should stock most.","sw.noMode":"Mode: no value repeats, so there is <b>no mode</b>.","sw.tryBig":"Try it: make one value very big. The mean jumps, but the median hardly moves.","sw.tryZero":"Try it: drag one value down to 0. Watch which average changes more: mean or median.","sw.empty":"Every count (frequency) is 0, so there is no data to average yet.","sw.emptyTry":"Try it: raise a frequency slider above 0.","sw.tbl.sleep":"A class said how many hours they sleep. The table shows hours and how many students said each: {row}.","sw.tbl.juice":"A shop sold juice at different prices. The table shows each price and how many bottles sold at it: {row}.","sw.tbl.heights":"Students were measured in cm and put into groups (class intervals) by height. The table shows each group and how many students are in it: {row}.","sw.tblCls":"The sliders now count how many values fall in each group (class interval): {row}.","sw.tblVal":"The sliders now count how many times each value appears: {row}.","sw.freq":"When values repeat, a <b>frequency table</b> (frequency = how many times) saves writing. For the mean, multiply each value by its count, add up, then divide by the total count.","sw.freqMean":"Total of value × count: {sfx}. Total count: {N}. Mean: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.freqMode1":"The most common value (mode) is <b>{x}{u}</b> (1 time). The middle one in order (median) is <b>{med}{u}</b>.","sw.freqModeN":"The most common value (mode) is <b>{x}{u}</b> ({k} times). The middle one in order (median) is <b>{med}{u}</b>.","sw.freqTryJuice":"Try it: raise the count of the most expensive bottle. The average price moves up toward it.","sw.freqTry":"Try it: raise one count. The mean slides toward that value.","sw.cls1":"We do not know each exact value, so we use the <b>middle of each group</b> (class mark) for everyone in it: for {a}–{b} that is {c}.","sw.cls2":"Middle × count, all added: {sfx}. Total count: {N}. Mean: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.cls3own":"The biggest group (modal class) is <b>{lo}–{hi}{u}</b>. The middle student (number {h} in order) is in {klo}–{khi}, so the median is about <b>{med}{u}</b>.","sw.cls3val":"The biggest group (modal class) is <b>{lo}–{hi}{u}</b>. The middle value (number {h} in order) is in {klo}–{khi}, so the median is about <b>{med}{u}</b>.","sw.clsTryOwn":"Try it: add more students to one group. The mean and median slide toward that group.","sw.clsTryVal":"Try it: add more values to one group. The mean and median slide toward that group.",
  "name":"Mean, Median & Mode",
  "fsub":"mean = sum ÷ number of values;  median = middle value after sorting;  mode = most frequent value",
  "idea":"Three kinds of average: the mean shares the total equally, the median is the middle value, and the mode is the value that occurs most often.",
  "p.n":"n: how many values","p.v1":"value 1","p.v2":"value 2","p.v3":"value 3","p.v4":"value 4","p.v5":"value 5","p.v6":"value 6","p.v7":"value 7","p.v8":"value 8",
  "ex.marks":"📝 Class test marks","ex.cricket":"🏏 Cricket batting scores","ex.rain":"🌧️ Rainfall in a week","ex.shoe":"👟 Shoe sizes in a shop",
  "marks.what":"📝 class test marks","cricket.what":"🏏 runs in each innings","rain.what":"🌧️ rain each day (mm)","shoe.what":"👟 shoe sizes sold today",
  "v.data":"data","v.sum":"sum","v.mean":"mean","v.med":"median","v.mode":"mode","v.range":"range (max − min)",
  "none":"no mode (every value occurs once)",
  "t1":"Mean: add all {n} values ({sum}{u}) and share equally: x̄ = {sum} ÷ {n} = {mean}{u}.",
  "t2.odd":"Median: sort the {n} values; the middle one (number {pos}) is {med}{u}.",
  "t2.even":"Median: sort the {n} values; there are two middle ones (numbers {i} and {j}): ({x} + {y}) ÷ 2 = {med}{u}.",
  "t3":"Mode: {mode}{u} occurs most often ({f} times). Range = largest − smallest = {range}{u}.",
  "t3.none":"No value repeats, so there is no mode. Range = largest − smallest = {range}{u}.",
  "t4.marks":"Ask: one student was absent and got 0. Drag a value to 0: which average changes more, the mean or the median?",
  "t4.cricket":"One big innings pulls the mean ({mean}) above the median ({med}). A real batting average divides runs by the times out, so not-outs raise it.",
  "t4.rain":"A few very wet days pull the mean ({mean}{u}) far above the median ({med}{u}): for a typical day the median is fairer.",
  "t4.shoe":"The shop restocks the mode, size {mode}: a mean size of {mean} is not on any shelf!",
  "q1.marks":"On the board: a class scored {list} in a test. Find the mean, median and mode.",
  "q1.cricket":"On the board: a batter scored {list} runs. Find the mean, median and mode.",
  "q1.rain":"On the board: daily rainfall (mm) was {list}. Find the mean, median and mode.",
  "q1.shoe":"On the board: a shop sold shoes of sizes {list}. Find the mean, median and mode.",
  "s.sort":"Sort: {list}","s.odd":"Odd count: the middle value (number {pos}) = {m}","s.even":"Even count: ({x} + {y}) ÷ 2 = {m}","s.mode":"Most frequent: {m} ({f} times)",
  "a1":"mean = {m}, median = {md}, mode = {mo}",
  "q2":"The heights (cm) of 5 plants are {list}. Find the mean and the median.","a2":"mean = {m} cm, median = {md} cm",
  "q3":"The mean of 4 numbers is {m}. Three of them are {a}, {b} and {c}. Find the fourth number.","s3":"Total = 4 × {m} = {t}",
  "q4":"Shoe sizes sold: size 6 → {f6} pairs, size 7 → {f7}, size 8 → {f8}, size 9 → {f9}. Find the mean size and the mode.","s4":"Mode = the size with the most pairs = {m}","a4":"mean = {m}, mode = {mo}",
  "c.med":"median = {m}","c.mode":"mode","c.nomode":"no mode","c.sorted":"sorted",
  "p.m":"display","p.s0":"first value (or first class starts at)","p.w":"step (or class width)",
  "ex.sleep":"😴 Hours of sleep (class survey)","ex.heights":"📏 Heights in class intervals","ex.juice":"🧃 Juice prices: weighted average",
  "sleep.what":"😴 hours of sleep: how many students?","heights.what":"📏 student heights (cm) in classes","juice.what":"🧃 price per bottle and bottles sold",
  "v.N":"number of values N","v.plain":"plain average of the x values","v.mclass":"modal class",
  "t1f":"Frequency table: each value x appears f times, so Σfx = {sfx} and Σf = {N}. Mean = Σfx ÷ Σf = {mean}{u}.",
  "t2f":"Median: with N = {N} values, find value number {pos} in the cumulative frequency (cf) column: median = {med}{u}.",
  "t3f":"Mode: {mode}{u} has the highest frequency ({f}).",
  "t5f":"Weighted mean: the frequencies act as weights, so the mean ({mean}) is not just the plain average of the x values ({plain}).",
  "t1g":"Grouped data: use each class mark (mid-point) as x. Mean = Σfx ÷ Σf = {sfx} ÷ {N} = {mean}{u}.",
  "t2g":"Median class: N/2 = {h} falls in {lc}–{uc}. Median = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {fk} × {w} = {med}{u}.",
  "t3g":"Modal class {ml}–{mu} (f₁ = {f1}, f₀ = {f0}, f₂ = {f2}). Mode = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {mode}{u}.",
  "t5g":"Check: mode ≈ 3 × median − 2 × mean = {emp}. The ogive (cumulative frequency curve) crosses N/2 at the median.",
  "t5l":"This picture is a dot plot: one dot per value above a number line; stacked dots show repeated values.",
  "t6":"An investigation: ask a statistical question, collect data (survey or measure), organise it in a table, draw a graph, then interpret it.",
  "g.empty":"All frequencies are 0: add some data.",
  "t4.sleep":"Statistical question: 'How many hours do students in our class sleep?' — answers vary, so we ask everyone and make a frequency table.",
  "t4.heights":"Heights are grouped in class intervals of equal width; the class mark (mid-point) stands for every student in that class.",
  "t4.juice":"Average price per bottle sold = Σ(price × bottles) ÷ bottles = {mean}: a weighted mean, because the cheaper bottles sold more.",
  "q1f":"On the board ({what}): {t}. Find the mean, median and mode.","q1g":"On the board ({what}): {t}. Find the mean, the median and the mode.",
  "s.gmed":"Median = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {f} × {w} = {m}","s.gmode":"Mode = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {l} + ({f1} − {f0}) ÷ (2 × {f1} − {f0} − {f2}) × {w} = {m}","s.fmed":"Median from the cf column = {m}",
  "q5":"Find the mean of the grouped data: {t}.","s5":"Class marks (mid-points): {m}",
  "q6":"Find the median of the grouped data: {t}.","s6a":"Cumulative frequencies: {cf}; N/2 = {h} falls in the class {c}",
  "q7":"Find the mode of the grouped data: {t}.","s7a":"Modal class = {c} (highest frequency {f})",
  "q8":"A course grade counts the project as {w1} % and the exam as {w2} %. A student scores {a} in the project and {b} in the exam. Find the weighted average.",
  "c.dot":"dot plot","c.grp":"grouped data: class intervals","c.freq":"frequency table","c.cls":"class","c.x":"value x","c.ogive":"cumulative frequency (ogive)",
  "q1.sleep":"On the board: the values are {list}. Find the mean, median and mode.","q1.heights":"On the board: the values are {list}. Find the mean, median and mode.","q1.juice":"On the board: the values are {list}. Find the mean, median and mode."
 },
 es:{
   "sw.data.marks":"Estas son las notas de examen de {n} estudiantes: {list}.","sw.data.cricket":"Estas son las carreras de un bateador en {n} entradas (un turno de bateo cada una): {list}.","sw.data.rain":"Esta es la lluvia de cada día durante {n} días, en mm (milímetros de agua): {list}.","sw.data.shoe":"Estas son las tallas de {n} pares de zapatos vendidos hoy: {list}.","sw.data.other":"Aquí hay {n} números: {list}.","sw.avg":"Un <b>promedio</b> es un solo número que representa toda la lista. Hay tres tipos: la <b>media</b> (repartir el total por igual), la <b>mediana</b> (el del medio) y la <b>moda</b> (el más frecuente).","sw.mean":"Media: súmalos todos: {sum}{u}. Reparte entre {n}: {sum} ÷ {n} {e} <b>{m}{u}</b>.","sw.medOdd":"Mediana: ordénalos: {s}. El del medio es <b>{m}{u}</b>.","sw.medEven":"Mediana: ordénalos: {s}. Hay dos en el medio, {a} y {b}, así que toma el punto medio: <b>{m}{u}</b>.","sw.mode1":"Moda: <b>{m}{u}</b> es el que más aparece (1 vez).","sw.modeN":"Moda: <b>{m}{u}</b> es el que más aparece ({k} veces).","sw.shoeStock":"Esa es la talla que la tienda debería tener en mayor cantidad.","sw.noMode":"Moda: ningún valor se repite, así que <b>no hay moda</b>.","sw.tryBig":"Pruébalo: haz un valor muy grande. La media salta, pero la mediana casi no se mueve.","sw.tryZero":"Pruébalo: baja un valor hasta 0. Mira qué promedio cambia más: la media o la mediana.","sw.empty":"Todas las cantidades (frecuencias) son 0, así que todavía no hay datos para promediar.","sw.emptyTry":"Pruébalo: sube un control de frecuencia por encima de 0.","sw.tbl.sleep":"Una clase dijo cuántas horas duerme. La tabla muestra las horas y cuántos estudiantes dijeron cada una: {row}.","sw.tbl.juice":"Una tienda vendió jugo a distintos precios. La tabla muestra cada precio y cuántas botellas se vendieron a ese precio: {row}.","sw.tbl.heights":"Se midió a los estudiantes en cm y se les agrupó por estatura (intervalos de clase). La tabla muestra cada grupo y cuántos estudiantes hay en él: {row}.","sw.tblCls":"Ahora los controles cuentan cuántos valores caen en cada grupo (intervalo de clase): {row}.","sw.tblVal":"Ahora los controles cuentan cuántas veces aparece cada valor: {row}.","sw.freq":"Cuando los valores se repiten, una <b>tabla de frecuencias</b> (frecuencia = cuántas veces) ahorra escritura. Para la media, multiplica cada valor por su cantidad, suma y divide entre la cantidad total.","sw.freqMean":"Total de valor × cantidad: {sfx}. Cantidad total: {N}. Media: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.freqMode1":"El valor más frecuente (moda) es <b>{x}{u}</b> (1 vez). El del medio en orden (mediana) es <b>{med}{u}</b>.","sw.freqModeN":"El valor más frecuente (moda) es <b>{x}{u}</b> ({k} veces). El del medio en orden (mediana) es <b>{med}{u}</b>.","sw.freqTryJuice":"Pruébalo: sube la cantidad de la botella más cara. El precio promedio sube hacia ella.","sw.freqTry":"Pruébalo: sube una cantidad. La media se desliza hacia ese valor.","sw.cls1":"No conocemos cada valor exacto, así que usamos el <b>centro de cada grupo</b> (marca de clase) para todos los que están en él: para {a}–{b} es {c}.","sw.cls2":"Centro × cantidad, todo sumado: {sfx}. Cantidad total: {N}. Media: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.cls3own":"El grupo más grande (clase modal) es <b>{lo}–{hi}{u}</b>. El estudiante del medio (el número {h} en orden) está en {klo}–{khi}, así que la mediana es más o menos <b>{med}{u}</b>.","sw.cls3val":"El grupo más grande (clase modal) es <b>{lo}–{hi}{u}</b>. El valor del medio (el número {h} en orden) está en {klo}–{khi}, así que la mediana es más o menos <b>{med}{u}</b>.","sw.clsTryOwn":"Pruébalo: añade más estudiantes a un grupo. La media y la mediana se deslizan hacia ese grupo.","sw.clsTryVal":"Pruébalo: añade más valores a un grupo. La media y la mediana se deslizan hacia ese grupo.",
  "name":"Media, mediana y moda",
  "fsub":"media = suma ÷ número de datos;  mediana = valor central tras ordenar;  moda = valor más frecuente",
  "idea":"Tres tipos de promedio: la media reparte el total por igual, la mediana es el valor central y la moda es el valor que más se repite.",
  "p.n":"n: cuántos datos","p.v1":"dato 1","p.v2":"dato 2","p.v3":"dato 3","p.v4":"dato 4","p.v5":"dato 5","p.v6":"dato 6","p.v7":"dato 7","p.v8":"dato 8",
  "ex.marks":"📝 Notas de un examen","ex.cricket":"🏏 Carreras de un bateador de críquet","ex.rain":"🌧️ Lluvia de una semana","ex.shoe":"👟 Tallas de zapatos en una tienda",
  "marks.what":"📝 notas del examen","cricket.what":"🏏 carreras por entrada","rain.what":"🌧️ lluvia por día (mm)","shoe.what":"👟 tallas vendidas hoy",
  "v.data":"datos","v.sum":"suma","v.mean":"media","v.med":"mediana","v.mode":"moda","v.range":"rango (máx − mín)",
  "none":"no hay moda (cada valor aparece una vez)",
  "t1":"Media: suma los {n} datos ({sum}{u}) y reparte por igual: x̄ = {sum} ÷ {n} = {mean}{u}.",
  "t2.odd":"Mediana: ordena los {n} datos; el del centro (el número {pos}) es {med}{u}.",
  "t2.even":"Mediana: ordena los {n} datos; hay dos centrales (los números {i} y {j}): ({x} + {y}) ÷ 2 = {med}{u}.",
  "t3":"Moda: {mode}{u} es el que más se repite ({f} veces). Rango = mayor − menor = {range}{u}.",
  "t3.none":"Ningún valor se repite, así que no hay moda. Rango = mayor − menor = {range}{u}.",
  "t4.marks":"Pregunta: un estudiante faltó y sacó 0. Lleva un dato a 0: ¿qué promedio cambia más, la media o la mediana?",
  "t4.cricket":"Una entrada muy grande sube la media ({mean}) por encima de la mediana ({med}). El promedio real de bateo divide las carreras entre las veces eliminado, así que los «no out» lo suben.",
  "t4.rain":"Unos pocos días muy lluviosos suben la media ({mean}{u}) muy por encima de la mediana ({med}{u}): para un día típico la mediana es más justa.",
  "t4.shoe":"La tienda repone la moda, la talla {mode}: ¡una talla media de {mean} no está en ningún estante!",
  "q1.marks":"En la pizarra: una clase sacó {list} en un examen. Halla la media, la mediana y la moda.",
  "q1.cricket":"En la pizarra: un bateador anotó {list} carreras. Halla la media, la mediana y la moda.",
  "q1.rain":"En la pizarra: la lluvia diaria (mm) fue {list}. Halla la media, la mediana y la moda.",
  "q1.shoe":"En la pizarra: una tienda vendió zapatos de tallas {list}. Halla la media, la mediana y la moda.",
  "s.sort":"Ordena: {list}","s.odd":"Cantidad impar: el valor central (el número {pos}) = {m}","s.even":"Cantidad par: ({x} + {y}) ÷ 2 = {m}","s.mode":"El más frecuente: {m} ({f} veces)",
  "a1":"media = {m}, mediana = {md}, moda = {mo}",
  "q2":"Las alturas (cm) de 5 plantas son {list}. Halla la media y la mediana.","a2":"media = {m} cm, mediana = {md} cm",
  "q3":"La media de 4 números es {m}. Tres de ellos son {a}, {b} y {c}. Halla el cuarto número.","s3":"Suma = 4 × {m} = {t}",
  "q4":"Tallas vendidas: talla 6 → {f6} pares, talla 7 → {f7}, talla 8 → {f8}, talla 9 → {f9}. Halla la talla media y la moda.","s4":"Moda = la talla con más pares = {m}","a4":"media = {m}, moda = {mo}",
  "c.med":"mediana = {m}","c.mode":"moda","c.nomode":"sin moda","c.sorted":"ordenados",
  "p.m":"representación","p.s0":"primer valor (o inicio de la primera clase)","p.w":"paso (o ancho de clase)",
  "ex.sleep":"😴 Horas de sueño (encuesta de clase)","ex.heights":"📏 Estaturas en intervalos de clase","ex.juice":"🧃 Precios de jugo: media ponderada",
  "sleep.what":"😴 horas de sueño: ¿cuántos estudiantes?","heights.what":"📏 estaturas de estudiantes (cm) por clases","juice.what":"🧃 precio por botella y botellas vendidas",
  "v.N":"número de datos N","v.plain":"promedio simple de los valores x","v.mclass":"clase modal",
  "t1f":"Tabla de frecuencias: cada valor x aparece f veces, así que Σfx = {sfx} y Σf = {N}. Media = Σfx ÷ Σf = {mean}{u}.",
  "t2f":"Mediana: con N = {N} datos, busca el dato número {pos} en la columna de frecuencia acumulada (fa): mediana = {med}{u}.",
  "t3f":"Moda: {mode}{u} tiene la mayor frecuencia ({f}).",
  "t5f":"Media ponderada: las frecuencias actúan como pesos, así que la media ({mean}) no es el promedio simple de los valores x ({plain}).",
  "t1g":"Datos agrupados: usa la marca de clase (punto medio) como x. Media = Σfx ÷ Σf = {sfx} ÷ {N} = {mean}{u}.",
  "t2g":"Clase mediana: N/2 = {h} cae en {lc}–{uc}. Mediana = l + (N/2 − fa) ÷ f × h = {l} + ({h} − {cf}) ÷ {fk} × {w} = {med}{u}.",
  "t3g":"Clase modal {ml}–{mu} (f₁ = {f1}, f₀ = {f0}, f₂ = {f2}). Moda = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {mode}{u}.",
  "t5g":"Comprobación: moda ≈ 3 × mediana − 2 × media = {emp}. La ojiva (curva de frecuencia acumulada) cruza N/2 en la mediana.",
  "t5l":"Este dibujo es un diagrama de puntos: un punto por dato sobre una recta numérica; los puntos apilados muestran valores repetidos.",
  "t6":"Una investigación: plantea una pregunta estadística, recoge datos (encuesta o medida), organízalos en una tabla, haz un gráfico e interprétalo.",
  "g.empty":"Todas las frecuencias son 0: añade datos.",
  "t4.sleep":"Pregunta estadística: «¿Cuántas horas duermen los estudiantes de la clase?» — las respuestas varían, así que preguntamos a todos y hacemos una tabla de frecuencias.",
  "t4.heights":"Las estaturas se agrupan en intervalos de clase del mismo ancho; la marca de clase (punto medio) representa a todos los de esa clase.",
  "t4.juice":"Precio medio por botella vendida = Σ(precio × botellas) ÷ botellas = {mean}: una media ponderada, porque se vendieron más botellas baratas.",
  "q1f":"En la pizarra ({what}): {t}. Halla la media, la mediana y la moda.","q1g":"En la pizarra ({what}): {t}. Halla la media, la mediana y la moda de los datos agrupados.",
  "s.gmed":"Mediana = l + (N/2 − fa) ÷ f × h = {l} + ({h} − {cf}) ÷ {f} × {w} = {m}","s.gmode":"Moda = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {l} + ({f1} − {f0}) ÷ (2 × {f1} − {f0} − {f2}) × {w} = {m}","s.fmed":"Mediana según la columna fa = {m}",
  "q5":"Halla la media de los datos agrupados: {t}.","s5":"Marcas de clase (puntos medios): {m}",
  "q6":"Halla la mediana de los datos agrupados: {t}.","s6a":"Frecuencias acumuladas: {cf}; N/2 = {h} cae en la clase {c}",
  "q7":"Halla la moda de los datos agrupados: {t}.","s7a":"Clase modal = {c} (mayor frecuencia {f})",
  "q8":"Una nota cuenta el proyecto un {w1} % y el examen un {w2} %. Un estudiante saca {a} en el proyecto y {b} en el examen. Halla la media ponderada.",
  "c.dot":"diagrama de puntos","c.grp":"datos agrupados: intervalos de clase","c.freq":"tabla de frecuencias","c.cls":"clase","c.x":"valor x","c.ogive":"frecuencia acumulada (ojiva)",
  "q1.sleep":"En la pizarra: los datos son {list}. Halla la media, la mediana y la moda.","q1.heights":"En la pizarra: los datos son {list}. Halla la media, la mediana y la moda.","q1.juice":"En la pizarra: los datos son {list}. Halla la media, la mediana y la moda."
 },
 hi:{
   "sw.data.marks":"ये {n} विद्यार्थियों के टेस्ट के अंक हैं: {list}।","sw.data.cricket":"ये एक बल्लेबाज़ के {n} पारियों के रन हैं (हर पारी में एक बार बल्लेबाज़ी): {list}।","sw.data.rain":"यह {n} दिनों तक हर दिन की वर्षा है, mm में (पानी के मिलीमीटर): {list}।","sw.data.shoe":"ये आज बिके {n} जोड़ी जूतों के नाप हैं: {list}।","sw.data.other":"ये {n} संख्याएँ हैं: {list}।","sw.avg":"<b>औसत</b> एक ऐसी संख्या है जो पूरी सूची की जगह खड़ी होती है। यह तीन तरह का होता है: <b>माध्य</b> (कुल को बराबर बाँटना), <b>माध्यक</b> (बीच वाला) और <b>बहुलक</b> (सबसे ज़्यादा आने वाला)।","sw.mean":"माध्य: सबको जोड़िए: {sum}{u}। {n} में बाँटिए: {sum} ÷ {n} {e} <b>{m}{u}</b>।","sw.medOdd":"माध्यक: क्रम में लगाइए: {s}। बीच वाला <b>{m}{u}</b> है।","sw.medEven":"माध्यक: क्रम में लगाइए: {s}। बीच में दो हैं, {a} और {b}, इसलिए उनका आधा-आधा लीजिए: <b>{m}{u}</b>।","sw.mode1":"बहुलक: <b>{m}{u}</b> सबसे ज़्यादा आता है (1 बार)।","sw.modeN":"बहुलक: <b>{m}{u}</b> सबसे ज़्यादा आता है ({k} बार)।","sw.shoeStock":"दुकान को यही नाप सबसे ज़्यादा रखना चाहिए।","sw.noMode":"बहुलक: कोई मान दोहराया नहीं जाता, इसलिए <b>कोई बहुलक नहीं</b> है।","sw.tryBig":"करके देखिए: किसी एक मान को बहुत बड़ा कीजिए। माध्य उछल जाता है, पर माध्यक मुश्किल से हिलता है।","sw.tryZero":"करके देखिए: किसी एक मान को 0 तक नीचे लाइए। देखिए कौन-सा औसत ज़्यादा बदलता है: माध्य या माध्यक।","sw.empty":"हर गिनती (बारंबारता) 0 है, इसलिए अभी औसत निकालने के लिए कोई आँकड़ा नहीं है।","sw.emptyTry":"करके देखिए: किसी बारंबारता स्लाइडर को 0 से ऊपर कीजिए।","sw.tbl.sleep":"एक कक्षा ने बताया कि वे कितने घंटे सोते हैं। सारणी घंटे और हर घंटे के लिए कितने विद्यार्थियों ने बताया, यह दिखाती है: {row}।","sw.tbl.juice":"एक दुकान ने अलग-अलग दाम पर जूस बेचा। सारणी हर दाम और उस दाम पर कितनी बोतलें बिकीं, यह दिखाती है: {row}।","sw.tbl.heights":"विद्यार्थियों की लंबाई cm में नापकर उन्हें समूहों (वर्ग अंतरालों) में रखा गया। सारणी हर समूह और उसमें कितने विद्यार्थी हैं, यह दिखाती है: {row}।","sw.tblCls":"अब स्लाइडर गिनते हैं कि हर समूह (वर्ग अंतराल) में कितने मान आते हैं: {row}।","sw.tblVal":"अब स्लाइडर गिनते हैं कि हर मान कितनी बार आता है: {row}।","sw.freq":"जब मान दोहराए जाते हैं, तो <b>बारंबारता सारणी</b> (बारंबारता = कितनी बार) लिखना बचाती है। माध्य के लिए हर मान को उसकी गिनती से गुणा कीजिए, जोड़िए, फिर कुल गिनती से भाग दीजिए।","sw.freqMean":"मान × गिनती का योग: {sfx}। कुल गिनती: {N}। माध्य: {sfx} ÷ {N} {e} <b>{m}{u}</b>।","sw.freqMode1":"सबसे ज़्यादा आने वाला मान (बहुलक) <b>{x}{u}</b> है (1 बार)। क्रम में बीच वाला (माध्यक) <b>{med}{u}</b> है।","sw.freqModeN":"सबसे ज़्यादा आने वाला मान (बहुलक) <b>{x}{u}</b> है ({k} बार)। क्रम में बीच वाला (माध्यक) <b>{med}{u}</b> है।","sw.freqTryJuice":"करके देखिए: सबसे महँगी बोतल की गिनती बढ़ाइए। औसत दाम उसकी ओर ऊपर खिसकता है।","sw.freqTry":"करके देखिए: कोई एक गिनती बढ़ाइए। माध्य उस मान की ओर खिसकता है।","sw.cls1":"हमें हर सही मान नहीं पता, इसलिए समूह के सभी लोगों के लिए <b>समूह का बीच</b> (वर्ग चिह्न) लेते हैं: {a}–{b} के लिए यह {c} है।","sw.cls2":"बीच × गिनती, सब जोड़कर: {sfx}। कुल गिनती: {N}। माध्य: {sfx} ÷ {N} {e} <b>{m}{u}</b>।","sw.cls3own":"सबसे बड़ा समूह (बहुलक वर्ग) <b>{lo}–{hi}{u}</b> है। बीच वाला विद्यार्थी (क्रम में संख्या {h}) {klo}–{khi} में है, इसलिए माध्यक लगभग <b>{med}{u}</b> है।","sw.cls3val":"सबसे बड़ा समूह (बहुलक वर्ग) <b>{lo}–{hi}{u}</b> है। बीच वाला मान (क्रम में संख्या {h}) {klo}–{khi} में है, इसलिए माध्यक लगभग <b>{med}{u}</b> है।","sw.clsTryOwn":"करके देखिए: किसी एक समूह में और विद्यार्थी जोड़िए। माध्य और माध्यक उस समूह की ओर खिसकते हैं।","sw.clsTryVal":"करके देखिए: किसी एक समूह में और मान जोड़िए। माध्य और माध्यक उस समूह की ओर खिसकते हैं।",
  "name":"माध्य, माध्यक और बहुलक",
  "fsub":"माध्य = योग ÷ आँकड़ों की संख्या;  माध्यक = क्रम में रखने पर बीच का मान;  बहुलक = सबसे अधिक बार आने वाला मान",
  "idea":"औसत के तीन रूप: माध्य कुल को बराबर बाँटता है, माध्यक बीच का मान है, और बहुलक वह मान है जो सबसे अधिक बार आता है।",
  "p.n":"n: कितने आँकड़े","p.v1":"आँकड़ा 1","p.v2":"आँकड़ा 2","p.v3":"आँकड़ा 3","p.v4":"आँकड़ा 4","p.v5":"आँकड़ा 5","p.v6":"आँकड़ा 6","p.v7":"आँकड़ा 7","p.v8":"आँकड़ा 8",
  "ex.marks":"📝 कक्षा टेस्ट के अंक","ex.cricket":"🏏 क्रिकेट में बल्लेबाज़ के रन","ex.rain":"🌧️ एक सप्ताह की वर्षा","ex.shoe":"👟 दुकान में जूतों के नाप",
  "marks.what":"📝 कक्षा टेस्ट के अंक","cricket.what":"🏏 हर पारी के रन","rain.what":"🌧️ हर दिन की वर्षा (mm)","shoe.what":"👟 आज बिके जूतों के नाप",
  "v.data":"आँकड़े","v.sum":"योग","v.mean":"माध्य","v.med":"माध्यक","v.mode":"बहुलक","v.range":"परिसर (अधिकतम − न्यूनतम)",
  "none":"कोई बहुलक नहीं (हर मान एक बार आता है)",
  "t1":"माध्य: सभी {n} आँकड़े जोड़िए ({sum}{u}) और बराबर बाँटिए: x̄ = {sum} ÷ {n} = {mean}{u}।",
  "t2.odd":"माध्यक: {n} आँकड़ों को क्रम में रखिए; बीच वाला ({pos}वाँ) {med}{u} है।",
  "t2.even":"माध्यक: {n} आँकड़ों को क्रम में रखिए; बीच में दो हैं ({i}वाँ और {j}वाँ): ({x} + {y}) ÷ 2 = {med}{u}।",
  "t3":"बहुलक: {mode}{u} सबसे अधिक बार ({f} बार) आता है। परिसर = सबसे बड़ा − सबसे छोटा = {range}{u}।",
  "t3.none":"कोई मान दोहराया नहीं गया, इसलिए कोई बहुलक नहीं। परिसर = सबसे बड़ा − सबसे छोटा = {range}{u}।",
  "t4.marks":"पूछिए: एक विद्यार्थी अनुपस्थित था और उसे 0 मिला। एक मान को 0 कीजिए: कौन-सा औसत अधिक बदलता है, माध्य या माध्यक?",
  "t4.cricket":"एक बड़ी पारी माध्य ({mean}) को माध्यक ({med}) से ऊपर खींच लेती है। असली बल्लेबाज़ी औसत में रनों को आउट होने की संख्या से भाग देते हैं, इसलिए नाबाद पारियाँ औसत बढ़ाती हैं।",
  "t4.rain":"कुछ बहुत बारिश वाले दिन माध्य ({mean}{u}) को माध्यक ({med}{u}) से बहुत ऊपर ले जाते हैं: सामान्य दिन के लिए माध्यक अधिक उचित है।",
  "t4.shoe":"दुकान बहुलक नाप {mode} के जूते फिर से मँगाती है: {mean} का माध्य नाप किसी शेल्फ़ पर नहीं मिलता!",
  "q1.marks":"बोर्ड पर: एक कक्षा के टेस्ट में अंक {list} आए। माध्य, माध्यक और बहुलक ज्ञात कीजिए।",
  "q1.cricket":"बोर्ड पर: एक बल्लेबाज़ ने {list} रन बनाए। माध्य, माध्यक और बहुलक ज्ञात कीजिए।",
  "q1.rain":"बोर्ड पर: दैनिक वर्षा (mm) {list} थी। माध्य, माध्यक और बहुलक ज्ञात कीजिए।",
  "q1.shoe":"बोर्ड पर: एक दुकान ने {list} नाप के जूते बेचे। माध्य, माध्यक और बहुलक ज्ञात कीजिए।",
  "s.sort":"क्रम में: {list}","s.odd":"संख्या विषम: बीच का मान ({pos}वाँ) = {m}","s.even":"संख्या सम: ({x} + {y}) ÷ 2 = {m}","s.mode":"सबसे अधिक बार: {m} ({f} बार)",
  "a1":"माध्य = {m}, माध्यक = {md}, बहुलक = {mo}",
  "q2":"5 पौधों की ऊँचाइयाँ (cm) {list} हैं। माध्य और माध्यक ज्ञात कीजिए।","a2":"माध्य = {m} cm, माध्यक = {md} cm",
  "q3":"4 संख्याओं का माध्य {m} है। उनमें से तीन {a}, {b} और {c} हैं। चौथी संख्या ज्ञात कीजिए।","s3":"योग = 4 × {m} = {t}",
  "q4":"बिके जूतों के नाप: नाप 6 → {f6} जोड़े, नाप 7 → {f7}, नाप 8 → {f8}, नाप 9 → {f9}। माध्य नाप और बहुलक ज्ञात कीजिए।","s4":"बहुलक = सबसे अधिक जोड़ों वाला नाप = {m}","a4":"माध्य = {m}, बहुलक = {mo}",
  "c.med":"माध्यक = {m}","c.mode":"बहुलक","c.nomode":"कोई बहुलक नहीं","c.sorted":"क्रम में",
  "p.m":"प्रदर्शन","p.s0":"पहला मान (या पहले वर्ग की शुरुआत)","p.w":"अंतर (या वर्ग की चौड़ाई)",
  "ex.sleep":"😴 नींद के घंटे (कक्षा सर्वेक्षण)","ex.heights":"📏 वर्ग अंतरालों में लंबाई","ex.juice":"🧃 जूस के दाम: भारित माध्य",
  "sleep.what":"😴 नींद के घंटे: कितने विद्यार्थी?","heights.what":"📏 विद्यार्थियों की लंबाई (cm) वर्गों में","juice.what":"🧃 प्रति बोतल दाम और बिकी बोतलें",
  "v.N":"मानों की संख्या N","v.plain":"x मानों का साधारण औसत","v.mclass":"बहुलक वर्ग",
  "t1f":"बारंबारता सारणी: हर मान x, f बार आता है, इसलिए Σfx = {sfx} और Σf = {N}। माध्य = Σfx ÷ Σf = {mean}{u}।",
  "t2f":"माध्यक: N = {N} मानों में संचयी बारंबारता स्तंभ से {pos}वाँ मान ढूँढिए: माध्यक = {med}{u}।",
  "t3f":"बहुलक: {mode}{u} की बारंबारता सबसे अधिक ({f}) है।",
  "t5f":"भारित माध्य: बारंबारताएँ भार का काम करती हैं, इसलिए माध्य ({mean}) x मानों का साधारण औसत ({plain}) नहीं है।",
  "t1g":"वर्गीकृत आँकड़े: हर वर्ग चिह्न (मध्य-बिंदु) को x लीजिए। माध्य = Σfx ÷ Σf = {sfx} ÷ {N} = {mean}{u}।",
  "t2g":"माध्यक वर्ग: N/2 = {h}, वर्ग {lc}–{uc} में है। माध्यक = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {fk} × {w} = {med}{u}।",
  "t3g":"बहुलक वर्ग {ml}–{mu} (f₁ = {f1}, f₀ = {f0}, f₂ = {f2})। बहुलक = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {mode}{u}।",
  "t5g":"जाँच: बहुलक ≈ 3 × माध्यक − 2 × माध्य = {emp}। तोरण (संचयी बारंबारता वक्र) N/2 को माध्यक पर काटता है।",
  "t5l":"यह चित्र बिंदु आलेख है: संख्या रेखा के ऊपर हर मान के लिए एक बिंदु; एक के ऊपर एक बिंदु दोहराए मान दिखाते हैं।",
  "t6":"एक अन्वेषण: सांख्यिकीय प्रश्न पूछिए, आँकड़े इकट्ठा कीजिए (सर्वेक्षण या माप), सारणी में व्यवस्थित कीजिए, आलेख बनाइए, फिर निष्कर्ष निकालिए।",
  "g.empty":"सभी बारंबारताएँ 0 हैं: कुछ आँकड़े जोड़िए।",
  "t4.sleep":"सांख्यिकीय प्रश्न: 'हमारी कक्षा के विद्यार्थी कितने घंटे सोते हैं?' — उत्तर अलग-अलग हैं, इसलिए सबसे पूछकर बारंबारता सारणी बनाते हैं।",
  "t4.heights":"लंबाइयों को बराबर चौड़ाई के वर्ग अंतरालों में बाँटा गया है; वर्ग चिह्न (मध्य-बिंदु) उस वर्ग के हर विद्यार्थी का प्रतिनिधि है।",
  "t4.juice":"प्रति बिकी बोतल औसत दाम = Σ(दाम × बोतलें) ÷ बोतलें = {mean}: यह भारित माध्य है, क्योंकि सस्ती बोतलें अधिक बिकीं।",
  "q1f":"बोर्ड पर ({what}): {t}। माध्य, माध्यक और बहुलक ज्ञात कीजिए।","q1g":"बोर्ड पर ({what}): {t}। वर्गीकृत आँकड़ों का माध्य, माध्यक और बहुलक ज्ञात कीजिए।",
  "s.gmed":"माध्यक = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {f} × {w} = {m}","s.gmode":"बहुलक = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {l} + ({f1} − {f0}) ÷ (2 × {f1} − {f0} − {f2}) × {w} = {m}","s.fmed":"संचयी बारंबारता स्तंभ से माध्यक = {m}",
  "q5":"वर्गीकृत आँकड़ों का माध्य ज्ञात कीजिए: {t}।","s5":"वर्ग चिह्न (मध्य-बिंदु): {m}",
  "q6":"वर्गीकृत आँकड़ों का माध्यक ज्ञात कीजिए: {t}।","s6a":"संचयी बारंबारताएँ: {cf}; N/2 = {h} वर्ग {c} में है",
  "q7":"वर्गीकृत आँकड़ों का बहुलक ज्ञात कीजिए: {t}।","s7a":"बहुलक वर्ग = {c} (सबसे अधिक बारंबारता {f})",
  "q8":"एक ग्रेड में परियोजना का भार {w1} % और परीक्षा का {w2} % है। एक विद्यार्थी को परियोजना में {a} और परीक्षा में {b} मिले। भारित माध्य ज्ञात कीजिए।",
  "c.dot":"बिंदु आलेख","c.grp":"वर्गीकृत आँकड़े: वर्ग अंतराल","c.freq":"बारंबारता सारणी","c.cls":"वर्ग","c.x":"मान x","c.ogive":"संचयी बारंबारता (तोरण)",
  "q1.sleep":"बोर्ड पर: मान {list} हैं। माध्य, माध्यक और बहुलक ज्ञात कीजिए।","q1.heights":"बोर्ड पर: मान {list} हैं। माध्य, माध्यक और बहुलक ज्ञात कीजिए।","q1.juice":"बोर्ड पर: मान {list} हैं। माध्य, माध्यक और बहुलक ज्ञात कीजिए।"
 },
 te:{
   "sw.data.marks":"ఇవి {n} మంది విద్యార్థుల పరీక్ష మార్కులు: {list}.","sw.data.cricket":"ఇవి ఒక బ్యాటర్ {n} ఇన్నింగ్స్‌లో చేసిన పరుగులు (ప్రతిసారీ ఒక బ్యాటింగ్ అవకాశం): {list}.","sw.data.rain":"ఇది {n} రోజుల పాటు ప్రతి రోజు వర్షపాతం, mm లో (నీటి మిల్లీమీటర్లు): {list}.","sw.data.shoe":"ఇవి ఈ రోజు అమ్ముడైన {n} జతల చెప్పుల సైజులు: {list}.","sw.data.other":"ఇవి {n} సంఖ్యలు: {list}.","sw.avg":"<b>సగటు విలువ</b> అంటే మొత్తం జాబితాకు ప్రతినిధిగా నిలిచే ఒక సంఖ్య. ఇది మూడు రకాలు: <b>సగటు</b> (మొత్తాన్ని సమానంగా పంచడం), <b>మధ్యగతం</b> (మధ్యలో ఉన్నది), <b>బాహుళకం</b> (ఎక్కువసార్లు వచ్చేది).","sw.mean":"సగటు: అన్నీ కలపండి: {sum}{u}. {n} తో భాగించండి: {sum} ÷ {n} {e} <b>{m}{u}</b>.","sw.medOdd":"మధ్యగతం: వరుసలో పెట్టండి: {s}. మధ్యలో ఉన్నది <b>{m}{u}</b>.","sw.medEven":"మధ్యగతం: వరుసలో పెట్టండి: {s}. మధ్యలో రెండు ఉన్నాయి, {a}, {b}; కాబట్టి వాటి మధ్య విలువ తీసుకోండి: <b>{m}{u}</b>.","sw.mode1":"బాహుళకం: <b>{m}{u}</b> ఎక్కువసార్లు వస్తుంది (1 సారి).","sw.modeN":"బాహుళకం: <b>{m}{u}</b> ఎక్కువసార్లు వస్తుంది ({k} సార్లు).","sw.shoeStock":"దుకాణం ఎక్కువగా నిల్వ ఉంచాల్సిన సైజు అదే.","sw.noMode":"బాహుళకం: ఏ విలువా మళ్ళీ రాదు, కాబట్టి <b>బాహుళకం లేదు</b>.","sw.tryBig":"ప్రయత్నించండి: ఒక విలువను చాలా పెద్దది చేయండి. సగటు ఎగిరిపోతుంది, కానీ మధ్యగతం దాదాపు కదలదు.","sw.tryZero":"ప్రయత్నించండి: ఒక విలువను 0 కి లాగండి. ఏది ఎక్కువ మారుతుందో చూడండి: సగటా, మధ్యగతమా.","sw.empty":"ప్రతి లెక్క (పౌనఃపున్యం) 0, కాబట్టి సగటు తీయడానికి ఇంకా దత్తాంశం లేదు.","sw.emptyTry":"ప్రయత్నించండి: ఒక పౌనఃపున్య స్లైడర్‌ను 0 కంటే పైకి పెంచండి.","sw.tbl.sleep":"ఒక తరగతి తాము ఎన్ని గంటలు నిద్రపోతారో చెప్పింది. పట్టిక గంటలను, ఒక్కో గంటకు ఎంతమంది విద్యార్థులు చెప్పారో చూపుతుంది: {row}.","sw.tbl.juice":"ఒక దుకాణం వేర్వేరు ధరలకు రసం అమ్మింది. పట్టిక ప్రతి ధరను, ఆ ధరకు ఎన్ని సీసాలు అమ్ముడయ్యాయో చూపుతుంది: {row}.","sw.tbl.heights":"విద్యార్థుల ఎత్తును cm లో కొలిచి, ఎత్తు ప్రకారం గుంపులుగా (తరగతి అంతరాలు) విభజించారు. పట్టిక ప్రతి గుంపును, అందులో ఎంతమంది విద్యార్థులు ఉన్నారో చూపుతుంది: {row}.","sw.tblCls":"ఇప్పుడు స్లైడర్‌లు ప్రతి గుంపులో (తరగతి అంతరం) ఎన్ని విలువలు పడతాయో లెక్కిస్తాయి: {row}.","sw.tblVal":"ఇప్పుడు స్లైడర్‌లు ప్రతి విలువ ఎన్నిసార్లు వస్తుందో లెక్కిస్తాయి: {row}.","sw.freq":"విలువలు మళ్ళీ మళ్ళీ వస్తే, <b>పౌనఃపున్య పట్టిక</b> (పౌనఃపున్యం = ఎన్నిసార్లు) రాయడం తగ్గిస్తుంది. సగటు కోసం ప్రతి విలువను దాని లెక్కతో గుణించి, కలిపి, మొత్తం లెక్కతో భాగించండి.","sw.freqMean":"విలువ × లెక్కల మొత్తం: {sfx}. మొత్తం లెక్క: {N}. సగటు: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.freqMode1":"ఎక్కువసార్లు వచ్చే విలువ (బాహుళకం) <b>{x}{u}</b> (1 సారి). వరుసలో మధ్యలో ఉన్నది (మధ్యగతం) <b>{med}{u}</b>.","sw.freqModeN":"ఎక్కువసార్లు వచ్చే విలువ (బాహుళకం) <b>{x}{u}</b> ({k} సార్లు). వరుసలో మధ్యలో ఉన్నది (మధ్యగతం) <b>{med}{u}</b>.","sw.freqTryJuice":"ప్రయత్నించండి: అత్యంత ఖరీదైన సీసా లెక్కను పెంచండి. సగటు ధర దాని వైపు పైకి కదులుతుంది.","sw.freqTry":"ప్రయత్నించండి: ఒక లెక్కను పెంచండి. సగటు ఆ విలువ వైపు జారుతుంది.","sw.cls1":"ప్రతి ఖచ్చితమైన విలువ మనకు తెలియదు, కాబట్టి గుంపులోని అందరికీ <b>గుంపు మధ్య విలువను</b> (తరగతి మధ్య విలువ) వాడతాం: {a}–{b} కి అది {c}.","sw.cls2":"మధ్య విలువ × లెక్క, అన్నీ కలిపి: {sfx}. మొత్తం లెక్క: {N}. సగటు: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.cls3own":"అతి పెద్ద గుంపు (బాహుళక తరగతి) <b>{lo}–{hi}{u}</b>. మధ్య విద్యార్థి (వరుసలో సంఖ్య {h}) {klo}–{khi} లో ఉన్నారు, కాబట్టి మధ్యగతం సుమారు <b>{med}{u}</b>.","sw.cls3val":"అతి పెద్ద గుంపు (బాహుళక తరగతి) <b>{lo}–{hi}{u}</b>. మధ్య విలువ (వరుసలో సంఖ్య {h}) {klo}–{khi} లో ఉంది, కాబట్టి మధ్యగతం సుమారు <b>{med}{u}</b>.","sw.clsTryOwn":"ప్రయత్నించండి: ఒక గుంపులో ఇంకా విద్యార్థులను చేర్చండి. సగటు, మధ్యగతం ఆ గుంపు వైపు జారుతాయి.","sw.clsTryVal":"ప్రయత్నించండి: ఒక గుంపులో ఇంకా విలువలను చేర్చండి. సగటు, మధ్యగతం ఆ గుంపు వైపు జారుతాయి.",
  "name":"సగటు, మధ్యగతం, బాహుళకం",
  "fsub":"సగటు = మొత్తం ÷ రాశుల సంఖ్య;  మధ్యగతం = క్రమంలో అమర్చాక మధ్య విలువ;  బాహుళకం = ఎక్కువసార్లు వచ్చే విలువ",
  "idea":"మూడు రకాల సగటులు: అంకమధ్యమం మొత్తాన్ని సమానంగా పంచుతుంది, మధ్యగతం మధ్య విలువ, బాహుళకం ఎక్కువసార్లు వచ్చే విలువ.",
  "p.n":"n: రాశుల సంఖ్య","p.v1":"రాశి 1","p.v2":"రాశి 2","p.v3":"రాశి 3","p.v4":"రాశి 4","p.v5":"రాశి 5","p.v6":"రాశి 6","p.v7":"రాశి 7","p.v8":"రాశి 8",
  "ex.marks":"📝 తరగతి పరీక్ష మార్కులు","ex.cricket":"🏏 క్రికెట్ బ్యాటర్ పరుగులు","ex.rain":"🌧️ ఒక వారం వర్షపాతం","ex.shoe":"👟 దుకాణంలో చెప్పుల సైజులు",
  "marks.what":"📝 తరగతి పరీక్ష మార్కులు","cricket.what":"🏏 ప్రతి ఇన్నింగ్స్ పరుగులు","rain.what":"🌧️ రోజువారీ వర్షం (mm)","shoe.what":"👟 ఈరోజు అమ్మిన సైజులు",
  "v.data":"దత్తాంశం","v.sum":"మొత్తం","v.mean":"సగటు","v.med":"మధ్యగతం","v.mode":"బాహుళకం","v.range":"వ్యాప్తి (గరిష్ఠ − కనిష్ఠ)",
  "none":"బాహుళకం లేదు (ప్రతి విలువ ఒక్కసారే)",
  "t1":"సగటు: మొత్తం {n} రాశులను కలపండి ({sum}{u}), సమానంగా పంచండి: x̄ = {sum} ÷ {n} = {mean}{u}.",
  "t2.odd":"మధ్యగతం: {n} రాశులను క్రమంలో అమర్చండి; మధ్యది ({pos}వ రాశి) {med}{u}.",
  "t2.even":"మధ్యగతం: {n} రాశులను క్రమంలో అమర్చండి; మధ్యలో రెండు ({i}వ, {j}వ): ({x} + {y}) ÷ 2 = {med}{u}.",
  "t3":"బాహుళకం: {mode}{u} ఎక్కువసార్లు ({f} సార్లు) వచ్చింది. వ్యాప్తి = పెద్దది − చిన్నది = {range}{u}.",
  "t3.none":"ఏ విలువా మళ్ళీ రాలేదు, కాబట్టి బాహుళకం లేదు. వ్యాప్తి = పెద్దది − చిన్నది = {range}{u}.",
  "t4.marks":"అడగండి: ఒక విద్యార్థి గైర్హాజరై 0 వచ్చింది. ఒక విలువను 0 చేయండి: ఏ సగటు ఎక్కువ మారుతుంది, సగటా మధ్యగతమా?",
  "t4.cricket":"ఒక పెద్ద ఇన్నింగ్స్ సగటు ({mean}) ను మధ్యగతం ({med}) కంటే పైకి లాగుతుంది. అసలు బ్యాటింగ్ సగటులో పరుగులను ఔట్ అయిన సార్లతో భాగిస్తారు, కాబట్టి నాటౌట్‌లు దాన్ని పెంచుతాయి.",
  "t4.rain":"కొన్ని భారీ వర్ష దినాలు సగటు ({mean}{u}) ను మధ్యగతం ({med}{u}) కంటే చాలా పైకి తీసుకెళ్తాయి: సాధారణ రోజుకు మధ్యగతం సరైనది.",
  "t4.shoe":"దుకాణం బాహుళకం సైజు {mode} ను మళ్ళీ తెప్పిస్తుంది: {mean} సగటు సైజు ఏ అరలోనూ ఉండదు!",
  "q1.marks":"బోర్డుపై: ఒక తరగతి పరీక్షలో {list} మార్కులు వచ్చాయి. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.",
  "q1.cricket":"బోర్డుపై: ఒక బ్యాటర్ {list} పరుగులు చేశాడు. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.",
  "q1.rain":"బోర్డుపై: రోజువారీ వర్షపాతం (mm) {list}. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.",
  "q1.shoe":"బోర్డుపై: ఒక దుకాణం {list} సైజుల చెప్పులు అమ్మింది. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.",
  "s.sort":"క్రమంలో: {list}","s.odd":"రాశుల సంఖ్య బేసి: మధ్య విలువ ({pos}వది) = {m}","s.even":"రాశుల సంఖ్య సరి: ({x} + {y}) ÷ 2 = {m}","s.mode":"ఎక్కువసార్లు: {m} ({f} సార్లు)",
  "a1":"సగటు = {m}, మధ్యగతం = {md}, బాహుళకం = {mo}",
  "q2":"5 మొక్కల ఎత్తులు (cm) {list}. సగటు, మధ్యగతం కనుగొనండి.","a2":"సగటు = {m} cm, మధ్యగతం = {md} cm",
  "q3":"4 సంఖ్యల సగటు {m}. వాటిలో మూడు {a}, {b}, {c}. నాలుగో సంఖ్య కనుగొనండి.","s3":"మొత్తం = 4 × {m} = {t}",
  "q4":"అమ్మిన సైజులు: సైజు 6 → {f6} జతలు, సైజు 7 → {f7}, సైజు 8 → {f8}, సైజు 9 → {f9}. సగటు సైజు, బాహుళకం కనుగొనండి.","s4":"బాహుళకం = ఎక్కువ జతలు ఉన్న సైజు = {m}","a4":"సగటు = {m}, బాహుళకం = {mo}",
  "c.med":"మధ్యగతం = {m}","c.mode":"బాహుళకం","c.nomode":"బాహుళకం లేదు","c.sorted":"క్రమంలో",
  "p.m":"ప్రదర్శన","p.s0":"మొదటి విలువ (లేదా మొదటి తరగతి ప్రారంభం)","p.w":"అంతరం (లేదా తరగతి వెడల్పు)",
  "ex.sleep":"😴 నిద్ర గంటలు (తరగతి సర్వే)","ex.heights":"📏 తరగతి అంతరాల్లో ఎత్తులు","ex.juice":"🧃 రసం ధరలు: భారిత సగటు",
  "sleep.what":"😴 నిద్ర గంటలు: ఎంతమంది విద్యార్థులు?","heights.what":"📏 విద్యార్థుల ఎత్తులు (cm) తరగతుల్లో","juice.what":"🧃 సీసా ధర, అమ్మిన సీసాలు",
  "v.N":"విలువల సంఖ్య N","v.plain":"x విలువల సాధారణ సగటు","v.mclass":"బాహుళక తరగతి",
  "t1f":"పౌనఃపున్య పట్టిక: ప్రతి విలువ x, f సార్లు వస్తుంది, కాబట్టి Σfx = {sfx}, Σf = {N}. సగటు = Σfx ÷ Σf = {mean}{u}.",
  "t2f":"మధ్యగతం: N = {N} విలువల్లో సంచిత పౌనఃపున్య నిలువువరుసలో {pos}వ విలువ: మధ్యగతం = {med}{u}.",
  "t3f":"బాహుళకం: {mode}{u} కి అత్యధిక పౌనఃపున్యం ({f}).",
  "t5f":"భారిత సగటు: పౌనఃపున్యాలు భారాలుగా పనిచేస్తాయి, కాబట్టి సగటు ({mean}) x విలువల సాధారణ సగటు ({plain}) కాదు.",
  "t1g":"వర్గీకృత దత్తాంశం: ప్రతి తరగతి మధ్య విలువను x గా తీసుకోండి. సగటు = Σfx ÷ Σf = {sfx} ÷ {N} = {mean}{u}.",
  "t2g":"మధ్యగత తరగతి: N/2 = {h}, {lc}–{uc} లో ఉంది. మధ్యగతం = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {fk} × {w} = {med}{u}.",
  "t3g":"బాహుళక తరగతి {ml}–{mu} (f₁ = {f1}, f₀ = {f0}, f₂ = {f2}). బాహుళకం = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {mode}{u}.",
  "t5g":"సరిచూడండి: బాహుళకం ≈ 3 × మధ్యగతం − 2 × సగటు = {emp}. ఓజీవ్ (సంచిత పౌనఃపున్య వక్రం) N/2 ను మధ్యగతం వద్ద ఖండిస్తుంది.",
  "t5l":"ఈ చిత్రం బిందు చిత్రం: సంఖ్యారేఖపై ప్రతి విలువకు ఒక బిందువు; పేర్చిన బిందువులు పునరావృత విలువలను చూపుతాయి.",
  "t6":"ఒక పరిశోధన: సాంఖ్యక ప్రశ్న అడగండి, దత్తాంశం సేకరించండి (సర్వే లేదా కొలత), పట్టికలో అమర్చండి, చిత్రం గీయండి, తర్వాత విశ్లేషించండి.",
  "g.empty":"అన్ని పౌనఃపున్యాలు 0: కొంత దత్తాంశం చేర్చండి.",
  "t4.sleep":"సాంఖ్యక ప్రశ్న: 'మన తరగతి విద్యార్థులు ఎన్ని గంటలు నిద్రపోతారు?' — జవాబులు మారతాయి, కాబట్టి అందరినీ అడిగి పౌనఃపున్య పట్టిక తయారుచేస్తాం.",
  "t4.heights":"ఎత్తులను సమాన వెడల్పు గల తరగతి అంతరాల్లో వర్గీకరించాం; తరగతి మధ్య విలువ ఆ తరగతిలోని ప్రతి విద్యార్థికి ప్రతినిధి.",
  "t4.juice":"అమ్మిన ప్రతి సీసాకు సగటు ధర = Σ(ధర × సీసాలు) ÷ సీసాలు = {mean}: ఇది భారిత సగటు, ఎందుకంటే చౌక సీసాలు ఎక్కువ అమ్ముడయ్యాయి.",
  "q1f":"బోర్డుపై ({what}): {t}. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.","q1g":"బోర్డుపై ({what}): {t}. వర్గీకృత దత్తాంశ సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.",
  "s.gmed":"మధ్యగతం = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {f} × {w} = {m}","s.gmode":"బాహుళకం = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {l} + ({f1} − {f0}) ÷ (2 × {f1} − {f0} − {f2}) × {w} = {m}","s.fmed":"సంచిత పౌనఃపున్య నిలువువరుస నుండి మధ్యగతం = {m}",
  "q5":"వర్గీకృత దత్తాంశ సగటు కనుగొనండి: {t}.","s5":"తరగతి మధ్య విలువలు: {m}",
  "q6":"వర్గీకృత దత్తాంశ మధ్యగతం కనుగొనండి: {t}.","s6a":"సంచిత పౌనఃపున్యాలు: {cf}; N/2 = {h}, తరగతి {c} లో ఉంది",
  "q7":"వర్గీకృత దత్తాంశ బాహుళకం కనుగొనండి: {t}.","s7a":"బాహుళక తరగతి = {c} (అత్యధిక పౌనఃపున్యం {f})",
  "q8":"ఒక గ్రేడులో ప్రాజెక్టుకు {w1} %, పరీక్షకు {w2} % భారం. ఒక విద్యార్థికి ప్రాజెక్టులో {a}, పరీక్షలో {b} వచ్చాయి. భారిత సగటు కనుగొనండి.",
  "c.dot":"బిందు చిత్రం","c.grp":"వర్గీకృత దత్తాంశం: తరగతి అంతరాలు","c.freq":"పౌనఃపున్య పట్టిక","c.cls":"తరగతి","c.x":"విలువ x","c.ogive":"సంచిత పౌనఃపున్యం (ఓజీవ్)",
  "q1.sleep":"బోర్డుపై: విలువలు {list}. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.","q1.heights":"బోర్డుపై: విలువలు {list}. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి.","q1.juice":"బోర్డుపై: విలువలు {list}. సగటు, మధ్యగతం, బాహుళకం కనుగొనండి."
 },
 ta:{
   "sw.data.marks":"இவை {n} மாணவர்களின் தேர்வு மதிப்பெண்கள்: {list}.","sw.data.cricket":"இவை ஒரு மட்டையாளர் {n} இன்னிங்ஸ்களில் எடுத்த ஓட்டங்கள் (ஒவ்வொன்றிலும் ஒரு முறை மட்டையாட்டம்): {list}.","sw.data.rain":"இது {n} நாட்களில் ஒவ்வொரு நாளின் மழை, mm இல் (நீரின் மில்லிமீட்டர்): {list}.","sw.data.shoe":"இவை இன்று விற்ற {n} ஜோடி காலணிகளின் அளவுகள்: {list}.","sw.data.other":"இவை {n} எண்கள்: {list}.","sw.avg":"<b>சராசரி அளவு</b> என்பது முழுப் பட்டியலுக்கும் பதிலாக நிற்கும் ஓர் எண். அது மூன்று வகை: <b>சராசரி</b> (மொத்தத்தைச் சமமாகப் பகிர்தல்), <b>இடைநிலை அளவு</b> (நடுவில் உள்ளது), <b>முகடு</b> (அதிகம் வருவது).","sw.mean":"சராசரி: எல்லாவற்றையும் கூட்டுங்கள்: {sum}{u}. {n} ஆல் வகுங்கள்: {sum} ÷ {n} {e} <b>{m}{u}</b>.","sw.medOdd":"இடைநிலை அளவு: வரிசைப்படுத்துங்கள்: {s}. நடுவில் உள்ளது <b>{m}{u}</b>.","sw.medEven":"இடைநிலை அளவு: வரிசைப்படுத்துங்கள்: {s}. நடுவில் இரண்டு உள்ளன, {a}, {b}; எனவே அவற்றின் நடுப்பாதியை எடுங்கள்: <b>{m}{u}</b>.","sw.mode1":"முகடு: <b>{m}{u}</b> அதிகமாக வருகிறது (1 முறை).","sw.modeN":"முகடு: <b>{m}{u}</b> அதிகமாக வருகிறது ({k} முறை).","sw.shoeStock":"கடை அதிகமாக வைத்திருக்க வேண்டிய அளவு அதுவே.","sw.noMode":"முகடு: எந்த மதிப்பும் மீண்டும் வரவில்லை, எனவே <b>முகடு இல்லை</b>.","sw.tryBig":"முயன்று பாருங்கள்: ஒரு மதிப்பை மிகப் பெரியதாக்குங்கள். சராசரி தாவுகிறது, ஆனால் இடைநிலை அளவு அரிதாகவே நகர்கிறது.","sw.tryZero":"முயன்று பாருங்கள்: ஒரு மதிப்பை 0 வரை இழுங்கள். எது அதிகம் மாறுகிறது என்று பாருங்கள்: சராசரியா, இடைநிலை அளவா.","sw.empty":"ஒவ்வொரு எண்ணிக்கையும் (நிகழ்வெண்) 0, எனவே சராசரி காண இன்னும் தரவு இல்லை.","sw.emptyTry":"முயன்று பாருங்கள்: ஒரு நிகழ்வெண் நகர்த்தியை 0 க்கு மேல் உயர்த்துங்கள்.","sw.tbl.sleep":"ஒரு வகுப்பு தாங்கள் எத்தனை மணி நேரம் தூங்குகிறார்கள் என்று சொன்னது. அட்டவணை மணி நேரங்களையும் ஒவ்வொன்றையும் எத்தனை மாணவர்கள் சொன்னார்கள் என்பதையும் காட்டுகிறது: {row}.","sw.tbl.juice":"ஒரு கடை வெவ்வேறு விலைகளில் பழச்சாறு விற்றது. அட்டவணை ஒவ்வொரு விலையையும் அந்த விலையில் எத்தனை புட்டிகள் விற்றன என்பதையும் காட்டுகிறது: {row}.","sw.tbl.heights":"மாணவர்களின் உயரம் cm இல் அளக்கப்பட்டு, உயரத்தின்படி குழுக்களாக (வகுப்பு இடைவெளிகள்) பிரிக்கப்பட்டது. அட்டவணை ஒவ்வொரு குழுவையும் அதில் எத்தனை மாணவர்கள் உள்ளனர் என்பதையும் காட்டுகிறது: {row}.","sw.tblCls":"இப்போது நகர்த்திகள் ஒவ்வொரு குழுவிலும் (வகுப்பு இடைவெளி) எத்தனை மதிப்புகள் விழுகின்றன என்று எண்ணுகின்றன: {row}.","sw.tblVal":"இப்போது நகர்த்திகள் ஒவ்வொரு மதிப்பும் எத்தனை முறை வருகிறது என்று எண்ணுகின்றன: {row}.","sw.freq":"மதிப்புகள் மீண்டும் மீண்டும் வந்தால், <b>நிகழ்வெண் அட்டவணை</b> (நிகழ்வெண் = எத்தனை முறை) எழுதுவதைக் குறைக்கிறது. சராசரிக்கு, ஒவ்வொரு மதிப்பையும் அதன் எண்ணிக்கையால் பெருக்கி, கூட்டி, மொத்த எண்ணிக்கையால் வகுங்கள்.","sw.freqMean":"மதிப்பு × எண்ணிக்கை மொத்தம்: {sfx}. மொத்த எண்ணிக்கை: {N}. சராசரி: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.freqMode1":"அதிகம் வரும் மதிப்பு (முகடு) <b>{x}{u}</b> (1 முறை). வரிசையில் நடுவில் உள்ளது (இடைநிலை அளவு) <b>{med}{u}</b>.","sw.freqModeN":"அதிகம் வரும் மதிப்பு (முகடு) <b>{x}{u}</b> ({k} முறை). வரிசையில் நடுவில் உள்ளது (இடைநிலை அளவு) <b>{med}{u}</b>.","sw.freqTryJuice":"முயன்று பாருங்கள்: மிக விலை உயர்ந்த புட்டியின் எண்ணிக்கையை உயர்த்துங்கள். சராசரி விலை அதை நோக்கி மேலே நகர்கிறது.","sw.freqTry":"முயன்று பாருங்கள்: ஓர் எண்ணிக்கையை உயர்த்துங்கள். சராசரி அந்த மதிப்பை நோக்கி நகர்கிறது.","sw.cls1":"ஒவ்வொரு சரியான மதிப்பும் நமக்குத் தெரியாது, எனவே குழுவில் உள்ள அனைவருக்கும் <b>குழுவின் நடு மதிப்பை</b> (வகுப்பு நடு மதிப்பு) பயன்படுத்துகிறோம்: {a}–{b} க்கு அது {c}.","sw.cls2":"நடு மதிப்பு × எண்ணிக்கை, அனைத்தும் கூட்டி: {sfx}. மொத்த எண்ணிக்கை: {N}. சராசரி: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.cls3own":"மிகப் பெரிய குழு (முகட்டு வகுப்பு) <b>{lo}–{hi}{u}</b>. நடு மாணவர் (வரிசையில் எண் {h}) {klo}–{khi} இல் உள்ளார், எனவே இடைநிலை அளவு சுமார் <b>{med}{u}</b>.","sw.cls3val":"மிகப் பெரிய குழு (முகட்டு வகுப்பு) <b>{lo}–{hi}{u}</b>. நடு மதிப்பு (வரிசையில் எண் {h}) {klo}–{khi} இல் உள்ளது, எனவே இடைநிலை அளவு சுமார் <b>{med}{u}</b>.","sw.clsTryOwn":"முயன்று பாருங்கள்: ஒரு குழுவில் மேலும் மாணவர்களைச் சேருங்கள். சராசரியும் இடைநிலை அளவும் அந்தக் குழுவை நோக்கி நகர்கின்றன.","sw.clsTryVal":"முயன்று பாருங்கள்: ஒரு குழுவில் மேலும் மதிப்புகளைச் சேருங்கள். சராசரியும் இடைநிலை அளவும் அந்தக் குழுவை நோக்கி நகர்கின்றன.",
  "name":"சராசரி, இடைநிலை அளவு, முகடு",
  "fsub":"சராசரி = கூடுதல் ÷ மதிப்புகளின் எண்ணிக்கை;  இடைநிலை = வரிசைப்படுத்திய பின் நடு மதிப்பு;  முகடு = அதிக முறை வரும் மதிப்பு",
  "idea":"மூன்று வகைச் சராசரிகள்: சராசரி மொத்தத்தைச் சமமாகப் பங்கிடுகிறது, இடைநிலை நடு மதிப்பு, முகடு அதிக முறை வரும் மதிப்பு.",
  "p.n":"n: மதிப்புகளின் எண்ணிக்கை","p.v1":"மதிப்பு 1","p.v2":"மதிப்பு 2","p.v3":"மதிப்பு 3","p.v4":"மதிப்பு 4","p.v5":"மதிப்பு 5","p.v6":"மதிப்பு 6","p.v7":"மதிப்பு 7","p.v8":"மதிப்பு 8",
  "ex.marks":"📝 வகுப்புத் தேர்வு மதிப்பெண்கள்","ex.cricket":"🏏 கிரிக்கெட் மட்டையாளரின் ஓட்டங்கள்","ex.rain":"🌧️ ஒரு வாரத்தின் மழைப்பொழிவு","ex.shoe":"👟 கடையில் காலணி அளவுகள்",
  "marks.what":"📝 வகுப்புத் தேர்வு மதிப்பெண்கள்","cricket.what":"🏏 ஒவ்வொரு ஆட்டப்பகுதியின் ஓட்டங்கள்","rain.what":"🌧️ தினசரி மழை (mm)","shoe.what":"👟 இன்று விற்ற காலணி அளவுகள்",
  "v.data":"தரவு","v.sum":"கூடுதல்","v.mean":"சராசரி","v.med":"இடைநிலை அளவு","v.mode":"முகடு","v.range":"வீச்சு (பெரிய − சிறிய)",
  "none":"முகடு இல்லை (ஒவ்வொரு மதிப்பும் ஒருமுறையே)",
  "t1":"சராசரி: {n} மதிப்புகளையும் கூட்டி ({sum}{u}) சமமாகப் பங்கிடுங்கள்: x̄ = {sum} ÷ {n} = {mean}{u}.",
  "t2.odd":"இடைநிலை: {n} மதிப்புகளை வரிசைப்படுத்துங்கள்; நடுவில் உள்ளது ({pos}ஆவது) {med}{u}.",
  "t2.even":"இடைநிலை: {n} மதிப்புகளை வரிசைப்படுத்துங்கள்; நடுவில் இரண்டு ({i}ஆவது, {j}ஆவது): ({x} + {y}) ÷ 2 = {med}{u}.",
  "t3":"முகடு: {mode}{u} அதிக முறை ({f} முறை) வருகிறது. வீச்சு = பெரியது − சிறியது = {range}{u}.",
  "t3.none":"எந்த மதிப்பும் மீண்டும் வரவில்லை; எனவே முகடு இல்லை. வீச்சு = பெரியது − சிறியது = {range}{u}.",
  "t4.marks":"கேளுங்கள்: ஒரு மாணவர் வரவில்லை, 0 பெற்றார். ஒரு மதிப்பை 0 ஆக்குங்கள்: எந்தச் சராசரி அதிகம் மாறுகிறது, சராசரியா இடைநிலையா?",
  "t4.cricket":"ஒரு பெரிய ஆட்டப்பகுதி சராசரியை ({mean}) இடைநிலைக்கு ({med}) மேலே இழுக்கிறது. உண்மையான மட்டையாட்டச் சராசரியில் ஓட்டங்களை ஆட்டமிழந்த முறைகளால் வகுப்பார்கள்; எனவே ஆட்டமிழக்காத பகுதிகள் அதை உயர்த்தும்.",
  "t4.rain":"சில கனமழை நாட்கள் சராசரியை ({mean}{u}) இடைநிலைக்கு ({med}{u}) மிக மேலே கொண்டு செல்கின்றன: வழக்கமான நாளுக்கு இடைநிலையே பொருத்தம்.",
  "t4.shoe":"கடை முகடு அளவான {mode} ஐ மீண்டும் வாங்குகிறது: {mean} என்ற சராசரி அளவு எந்த அலமாரியிலும் இல்லை!",
  "q1.marks":"பலகையில்: ஒரு வகுப்பு தேர்வில் {list} மதிப்பெண்கள் பெற்றது. சராசரி, இடைநிலை, முகடு காண்க.",
  "q1.cricket":"பலகையில்: ஒரு மட்டையாளர் {list} ஓட்டங்கள் எடுத்தார். சராசரி, இடைநிலை, முகடு காண்க.",
  "q1.rain":"பலகையில்: தினசரி மழைப்பொழிவு (mm) {list}. சராசரி, இடைநிலை, முகடு காண்க.",
  "q1.shoe":"பலகையில்: ஒரு கடை {list} அளவுக் காலணிகளை விற்றது. சராசரி, இடைநிலை, முகடு காண்க.",
  "s.sort":"வரிசையில்: {list}","s.odd":"ஒற்றை எண்ணிக்கை: நடு மதிப்பு ({pos}ஆவது) = {m}","s.even":"இரட்டை எண்ணிக்கை: ({x} + {y}) ÷ 2 = {m}","s.mode":"அதிக முறை: {m} ({f} முறை)",
  "a1":"சராசரி = {m}, இடைநிலை = {md}, முகடு = {mo}",
  "q2":"5 செடிகளின் உயரங்கள் (cm) {list}. சராசரி, இடைநிலை காண்க.","a2":"சராசரி = {m} cm, இடைநிலை = {md} cm",
  "q3":"4 எண்களின் சராசரி {m}. அவற்றில் மூன்று {a}, {b}, {c}. நான்காவது எண்ணைக் காண்க.","s3":"கூடுதல் = 4 × {m} = {t}",
  "q4":"விற்ற காலணி அளவுகள்: அளவு 6 → {f6} ஜோடி, அளவு 7 → {f7}, அளவு 8 → {f8}, அளவு 9 → {f9}. சராசரி அளவு, முகடு காண்க.","s4":"முகடு = அதிக ஜோடிகள் உள்ள அளவு = {m}","a4":"சராசரி = {m}, முகடு = {mo}",
  "c.med":"இடைநிலை = {m}","c.mode":"முகடு","c.nomode":"முகடு இல்லை","c.sorted":"வரிசையில்",
  "p.m":"காட்சி","p.s0":"முதல் மதிப்பு (அல்லது முதல் வகுப்பின் தொடக்கம்)","p.w":"இடைவெளி (அல்லது வகுப்பு அகலம்)",
  "ex.sleep":"😴 தூக்க நேரம் (வகுப்புக் கணக்கெடுப்பு)","ex.heights":"📏 வகுப்பு இடைவெளிகளில் உயரங்கள்","ex.juice":"🧃 பழச்சாறு விலைகள்: நிறையிட்ட சராசரி",
  "sleep.what":"😴 தூக்க மணிநேரம்: எத்தனை மாணவர்கள்?","heights.what":"📏 மாணவர் உயரங்கள் (cm) வகுப்புகளில்","juice.what":"🧃 புட்டிக்கு விலை, விற்ற புட்டிகள்",
  "v.N":"மதிப்புகளின் எண்ணிக்கை N","v.plain":"x மதிப்புகளின் சாதாரண சராசரி","v.mclass":"முகட்டு வகுப்பு",
  "t1f":"நிகழ்வெண் அட்டவணை: ஒவ்வொரு மதிப்பு x உம் f முறை வருகிறது; எனவே Σfx = {sfx}, Σf = {N}. சராசரி = Σfx ÷ Σf = {mean}{u}.",
  "t2f":"இடைநிலை: N = {N} மதிப்புகளில் குவிவு நிகழ்வெண் நிரலில் {pos}ஆவது மதிப்பைக் காண்க: இடைநிலை = {med}{u}.",
  "t3f":"முகடு: {mode}{u} க்கு அதிக நிகழ்வெண் ({f}).",
  "t5f":"நிறையிட்ட சராசரி: நிகழ்வெண்கள் நிறைகளாகச் செயல்படுகின்றன; எனவே சராசரி ({mean}) x மதிப்புகளின் சாதாரண சராசரி ({plain}) அல்ல.",
  "t1g":"தொகுக்கப்பட்ட தரவு: ஒவ்வொரு வகுப்பு மையத்தையும் x ஆகக் கொள்க. சராசரி = Σfx ÷ Σf = {sfx} ÷ {N} = {mean}{u}.",
  "t2g":"இடைநிலை வகுப்பு: N/2 = {h}, {lc}–{uc} இல் உள்ளது. இடைநிலை = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {fk} × {w} = {med}{u}.",
  "t3g":"முகட்டு வகுப்பு {ml}–{mu} (f₁ = {f1}, f₀ = {f0}, f₂ = {f2}). முகடு = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {mode}{u}.",
  "t5g":"சரிபார்ப்பு: முகடு ≈ 3 × இடைநிலை − 2 × சராசரி = {emp}. குவிவு நிகழ்வெண் வளைவு N/2 ஐ இடைநிலையில் வெட்டுகிறது.",
  "t5l":"இந்தப் படம் புள்ளி வரைபடம்: எண்கோட்டின் மேல் ஒவ்வொரு மதிப்புக்கும் ஒரு புள்ளி; அடுக்கிய புள்ளிகள் மீண்டும் வரும் மதிப்புகளைக் காட்டும்.",
  "t6":"ஓர் ஆய்வு: புள்ளியியல் கேள்வி கேளுங்கள், தரவைச் சேகரியுங்கள் (கணக்கெடுப்பு அல்லது அளவீடு), அட்டவணையில் ஒழுங்குபடுத்துங்கள், வரைபடம் வரையுங்கள், பின் விளக்குங்கள்.",
  "g.empty":"எல்லா நிகழ்வெண்களும் 0: சில தரவைச் சேருங்கள்.",
  "t4.sleep":"புள்ளியியல் கேள்வி: 'நம் வகுப்பு மாணவர்கள் எத்தனை மணிநேரம் தூங்குகிறார்கள்?' — விடைகள் மாறும்; எனவே அனைவரிடமும் கேட்டு நிகழ்வெண் அட்டவணை அமைக்கிறோம்.",
  "t4.heights":"உயரங்கள் சம அகல வகுப்பு இடைவெளிகளாகத் தொகுக்கப்பட்டுள்ளன; வகுப்பு மையம் அந்த வகுப்பின் ஒவ்வொரு மாணவருக்கும் பிரதிநிதி.",
  "t4.juice":"விற்ற புட்டிக்குச் சராசரி விலை = Σ(விலை × புட்டிகள்) ÷ புட்டிகள் = {mean}: இது நிறையிட்ட சராசரி, ஏனெனில் மலிவான புட்டிகள் அதிகம் விற்றன.",
  "q1f":"பலகையில் ({what}): {t}. சராசரி, இடைநிலை, முகடு காண்க.","q1g":"பலகையில் ({what}): {t}. தொகுக்கப்பட்ட தரவின் சராசரி, இடைநிலை, முகடு காண்க.",
  "s.gmed":"இடைநிலை = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {f} × {w} = {m}","s.gmode":"முகடு = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {l} + ({f1} − {f0}) ÷ (2 × {f1} − {f0} − {f2}) × {w} = {m}","s.fmed":"குவிவு நிகழ்வெண் நிரலிலிருந்து இடைநிலை = {m}",
  "q5":"தொகுக்கப்பட்ட தரவின் சராசரி காண்க: {t}.","s5":"வகுப்பு மையங்கள்: {m}",
  "q6":"தொகுக்கப்பட்ட தரவின் இடைநிலை காண்க: {t}.","s6a":"குவிவு நிகழ்வெண்கள்: {cf}; N/2 = {h}, வகுப்பு {c} இல் உள்ளது",
  "q7":"தொகுக்கப்பட்ட தரவின் முகடு காண்க: {t}.","s7a":"முகட்டு வகுப்பு = {c} (அதிக நிகழ்வெண் {f})",
  "q8":"ஒரு மதிப்பீட்டில் செயல்திட்டத்துக்கு {w1} %, தேர்வுக்கு {w2} % நிறை. ஒரு மாணவர் செயல்திட்டத்தில் {a}, தேர்வில் {b} பெற்றார். நிறையிட்ட சராசரி காண்க.",
  "c.dot":"புள்ளி வரைபடம்","c.grp":"தொகுக்கப்பட்ட தரவு: வகுப்பு இடைவெளிகள்","c.freq":"நிகழ்வெண் அட்டவணை","c.cls":"வகுப்பு","c.x":"மதிப்பு x","c.ogive":"குவிவு நிகழ்வெண் வளைவு",
  "q1.sleep":"பலகையில்: மதிப்புகள் {list}. சராசரி, இடைநிலை, முகடு காண்க.","q1.heights":"பலகையில்: மதிப்புகள் {list}. சராசரி, இடைநிலை, முகடு காண்க.","q1.juice":"பலகையில்: மதிப்புகள் {list}. சராசரி, இடைநிலை, முகடு காண்க."
 },
 kn:{
   "sw.data.marks":"ಇವು {n} ವಿದ್ಯಾರ್ಥಿಗಳ ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು: {list}.","sw.data.cricket":"ಇವು ಒಬ್ಬ ಬ್ಯಾಟರ್ {n} ಇನ್ನಿಂಗ್ಸ್‌ಗಳಲ್ಲಿ ಗಳಿಸಿದ ರನ್‌ಗಳು (ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಒಂದು ಬಾರಿ ಬ್ಯಾಟಿಂಗ್): {list}.","sw.data.rain":"ಇದು {n} ದಿನಗಳ ಕಾಲ ಪ್ರತಿ ದಿನದ ಮಳೆ, mm ನಲ್ಲಿ (ನೀರಿನ ಮಿಲಿಮೀಟರ್): {list}.","sw.data.shoe":"ಇವು ಇಂದು ಮಾರಾಟವಾದ {n} ಜೊತೆ ಶೂಗಳ ಗಾತ್ರಗಳು: {list}.","sw.data.other":"ಇವು {n} ಸಂಖ್ಯೆಗಳು: {list}.","sw.avg":"<b>ಸರಾಸರಿ ಮೌಲ್ಯ</b> ಎಂದರೆ ಇಡೀ ಪಟ್ಟಿಯ ಪರವಾಗಿ ನಿಲ್ಲುವ ಒಂದು ಸಂಖ್ಯೆ. ಇದು ಮೂರು ಬಗೆ: <b>ಸರಾಸರಿ</b> (ಒಟ್ಟನ್ನು ಸಮವಾಗಿ ಹಂಚುವುದು), <b>ಮಧ್ಯಾಂಕ</b> (ಮಧ್ಯದಲ್ಲಿರುವುದು) ಮತ್ತು <b>ಬಹುಲಕ</b> (ಹೆಚ್ಚು ಬಾರಿ ಬರುವುದು).","sw.mean":"ಸರಾಸರಿ: ಎಲ್ಲವನ್ನೂ ಕೂಡಿಸಿ: {sum}{u}. {n} ರಲ್ಲಿ ಹಂಚಿ: {sum} ÷ {n} {e} <b>{m}{u}</b>.","sw.medOdd":"ಮಧ್ಯಾಂಕ: ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: {s}. ಮಧ್ಯದಲ್ಲಿರುವುದು <b>{m}{u}</b>.","sw.medEven":"ಮಧ್ಯಾಂಕ: ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಿ: {s}. ಮಧ್ಯದಲ್ಲಿ ಎರಡು ಇವೆ, {a} ಮತ್ತು {b}; ಆದ್ದರಿಂದ ಅವುಗಳ ನಡುವಿನ ಅರ್ಧ ತೆಗೆದುಕೊಳ್ಳಿ: <b>{m}{u}</b>.","sw.mode1":"ಬಹುಲಕ: <b>{m}{u}</b> ಹೆಚ್ಚು ಬಾರಿ ಬರುತ್ತದೆ (1 ಬಾರಿ).","sw.modeN":"ಬಹುಲಕ: <b>{m}{u}</b> ಹೆಚ್ಚು ಬಾರಿ ಬರುತ್ತದೆ ({k} ಬಾರಿ).","sw.shoeStock":"ಅಂಗಡಿ ಹೆಚ್ಚಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಬೇಕಾದ ಗಾತ್ರ ಅದೇ.","sw.noMode":"ಬಹುಲಕ: ಯಾವ ಮೌಲ್ಯವೂ ಪುನರಾವರ್ತನೆಯಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ <b>ಬಹುಲಕ ಇಲ್ಲ</b>.","sw.tryBig":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಮೌಲ್ಯವನ್ನು ತುಂಬಾ ದೊಡ್ಡದು ಮಾಡಿ. ಸರಾಸರಿ ಜಿಗಿಯುತ್ತದೆ, ಆದರೆ ಮಧ್ಯಾಂಕ ಅಷ್ಟೇನೂ ಸರಿಯುವುದಿಲ್ಲ.","sw.tryZero":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಮೌಲ್ಯವನ್ನು 0 ಗೆ ಎಳೆಯಿರಿ. ಯಾವುದು ಹೆಚ್ಚು ಬದಲಾಗುತ್ತದೆ ನೋಡಿ: ಸರಾಸರಿಯೋ ಮಧ್ಯಾಂಕವೋ.","sw.empty":"ಪ್ರತಿ ಎಣಿಕೆ (ಆವೃತ್ತಿ) 0, ಆದ್ದರಿಂದ ಸರಾಸರಿ ಮಾಡಲು ಇನ್ನೂ ದತ್ತಾಂಶ ಇಲ್ಲ.","sw.emptyTry":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಆವೃತ್ತಿ ಸ್ಲೈಡರ್ ಅನ್ನು 0 ಕ್ಕಿಂತ ಮೇಲೆ ಏರಿಸಿ.","sw.tbl.sleep":"ಒಂದು ತರಗತಿ ತಾವು ಎಷ್ಟು ಗಂಟೆ ನಿದ್ರಿಸುತ್ತೇವೆ ಎಂದು ಹೇಳಿತು. ಕೋಷ್ಟಕ ಗಂಟೆಗಳನ್ನು ಮತ್ತು ಪ್ರತಿಯೊಂದನ್ನು ಎಷ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು ಹೇಳಿದರು ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ: {row}.","sw.tbl.juice":"ಒಂದು ಅಂಗಡಿ ಬೇರೆ ಬೇರೆ ಬೆಲೆಗಳಲ್ಲಿ ಜ್ಯೂಸ್ ಮಾರಿತು. ಕೋಷ್ಟಕ ಪ್ರತಿ ಬೆಲೆಯನ್ನು ಮತ್ತು ಆ ಬೆಲೆಗೆ ಎಷ್ಟು ಬಾಟಲಿಗಳು ಮಾರಾಟವಾದವು ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ: {row}.","sw.tbl.heights":"ವಿದ್ಯಾರ್ಥಿಗಳ ಎತ್ತರವನ್ನು cm ನಲ್ಲಿ ಅಳೆದು ಎತ್ತರದ ಪ್ರಕಾರ ಗುಂಪುಗಳಾಗಿ (ವರ್ಗಾಂತರಗಳು) ವಿಂಗಡಿಸಲಾಯಿತು. ಕೋಷ್ಟಕ ಪ್ರತಿ ಗುಂಪನ್ನು ಮತ್ತು ಅದರಲ್ಲಿ ಎಷ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದಾರೆ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ: {row}.","sw.tblCls":"ಈಗ ಸ್ಲೈಡರ್‌ಗಳು ಪ್ರತಿ ಗುಂಪಿನಲ್ಲಿ (ವರ್ಗಾಂತರ) ಎಷ್ಟು ಮೌಲ್ಯಗಳು ಬರುತ್ತವೆ ಎಂದು ಎಣಿಸುತ್ತವೆ: {row}.","sw.tblVal":"ಈಗ ಸ್ಲೈಡರ್‌ಗಳು ಪ್ರತಿ ಮೌಲ್ಯ ಎಷ್ಟು ಬಾರಿ ಬರುತ್ತದೆ ಎಂದು ಎಣಿಸುತ್ತವೆ: {row}.","sw.freq":"ಮೌಲ್ಯಗಳು ಪುನರಾವರ್ತನೆಯಾದಾಗ <b>ಆವೃತ್ತಿ ಕೋಷ್ಟಕ</b> (ಆವೃತ್ತಿ = ಎಷ್ಟು ಬಾರಿ) ಬರೆಯುವುದನ್ನು ಉಳಿಸುತ್ತದೆ. ಸರಾಸರಿಗಾಗಿ ಪ್ರತಿ ಮೌಲ್ಯವನ್ನು ಅದರ ಎಣಿಕೆಯಿಂದ ಗುಣಿಸಿ, ಕೂಡಿಸಿ, ಒಟ್ಟು ಎಣಿಕೆಯಿಂದ ಭಾಗಿಸಿ.","sw.freqMean":"ಮೌಲ್ಯ × ಎಣಿಕೆಯ ಮೊತ್ತ: {sfx}. ಒಟ್ಟು ಎಣಿಕೆ: {N}. ಸರಾಸರಿ: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.freqMode1":"ಹೆಚ್ಚು ಬಾರಿ ಬರುವ ಮೌಲ್ಯ (ಬಹುಲಕ) <b>{x}{u}</b> (1 ಬಾರಿ). ಕ್ರಮದಲ್ಲಿ ಮಧ್ಯದ್ದು (ಮಧ್ಯಾಂಕ) <b>{med}{u}</b>.","sw.freqModeN":"ಹೆಚ್ಚು ಬಾರಿ ಬರುವ ಮೌಲ್ಯ (ಬಹುಲಕ) <b>{x}{u}</b> ({k} ಬಾರಿ). ಕ್ರಮದಲ್ಲಿ ಮಧ್ಯದ್ದು (ಮಧ್ಯಾಂಕ) <b>{med}{u}</b>.","sw.freqTryJuice":"ಪ್ರಯತ್ನಿಸಿ: ಅತಿ ದುಬಾರಿ ಬಾಟಲಿಯ ಎಣಿಕೆ ಹೆಚ್ಚಿಸಿ. ಸರಾಸರಿ ಬೆಲೆ ಅದರ ಕಡೆಗೆ ಮೇಲೆ ಸರಿಯುತ್ತದೆ.","sw.freqTry":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಎಣಿಕೆ ಹೆಚ್ಚಿಸಿ. ಸರಾಸರಿ ಆ ಮೌಲ್ಯದ ಕಡೆಗೆ ಜಾರುತ್ತದೆ.","sw.cls1":"ಪ್ರತಿ ನಿಖರ ಮೌಲ್ಯ ನಮಗೆ ಗೊತ್ತಿಲ್ಲ, ಆದ್ದರಿಂದ ಗುಂಪಿನ ಎಲ್ಲರಿಗೂ <b>ಗುಂಪಿನ ಮಧ್ಯಬಿಂದು</b> (ವರ್ಗ ಮಧ್ಯಬಿಂದು) ಬಳಸುತ್ತೇವೆ: {a}–{b} ಗೆ ಅದು {c}.","sw.cls2":"ಮಧ್ಯಬಿಂದು × ಎಣಿಕೆ, ಎಲ್ಲ ಕೂಡಿಸಿ: {sfx}. ಒಟ್ಟು ಎಣಿಕೆ: {N}. ಸರಾಸರಿ: {sfx} ÷ {N} {e} <b>{m}{u}</b>.","sw.cls3own":"ಅತಿ ದೊಡ್ಡ ಗುಂಪು (ಬಹುಲಕ ವರ್ಗ) <b>{lo}–{hi}{u}</b>. ಮಧ್ಯದ ವಿದ್ಯಾರ್ಥಿ (ಕ್ರಮದಲ್ಲಿ ಸಂಖ್ಯೆ {h}) {klo}–{khi} ರಲ್ಲಿದ್ದಾರೆ, ಆದ್ದರಿಂದ ಮಧ್ಯಾಂಕ ಸುಮಾರು <b>{med}{u}</b>.","sw.cls3val":"ಅತಿ ದೊಡ್ಡ ಗುಂಪು (ಬಹುಲಕ ವರ್ಗ) <b>{lo}–{hi}{u}</b>. ಮಧ್ಯದ ಮೌಲ್ಯ (ಕ್ರಮದಲ್ಲಿ ಸಂಖ್ಯೆ {h}) {klo}–{khi} ರಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಮಧ್ಯಾಂಕ ಸುಮಾರು <b>{med}{u}</b>.","sw.clsTryOwn":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಗುಂಪಿಗೆ ಇನ್ನಷ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಸೇರಿಸಿ. ಸರಾಸರಿ ಮತ್ತು ಮಧ್ಯಾಂಕ ಆ ಗುಂಪಿನ ಕಡೆಗೆ ಜಾರುತ್ತವೆ.","sw.clsTryVal":"ಪ್ರಯತ್ನಿಸಿ: ಒಂದು ಗುಂಪಿಗೆ ಇನ್ನಷ್ಟು ಮೌಲ್ಯಗಳನ್ನು ಸೇರಿಸಿ. ಸರಾಸರಿ ಮತ್ತು ಮಧ್ಯಾಂಕ ಆ ಗುಂಪಿನ ಕಡೆಗೆ ಜಾರುತ್ತವೆ.",
  "name":"ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ ಮತ್ತು ಬಹುಲಕ",
  "fsub":"ಸರಾಸರಿ = ಮೊತ್ತ ÷ ಅಂಕಿಗಳ ಸಂಖ್ಯೆ;  ಮಧ್ಯಾಂಕ = ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿದಾಗ ಮಧ್ಯದ ಬೆಲೆ;  ಬಹುಲಕ = ಹೆಚ್ಚು ಬಾರಿ ಬರುವ ಬೆಲೆ",
  "idea":"ಮೂರು ಬಗೆಯ ಸರಾಸರಿಗಳು: ಸರಾಸರಿ ಒಟ್ಟನ್ನು ಸಮವಾಗಿ ಹಂಚುತ್ತದೆ, ಮಧ್ಯಾಂಕ ಮಧ್ಯದ ಬೆಲೆ, ಬಹುಲಕ ಹೆಚ್ಚು ಬಾರಿ ಬರುವ ಬೆಲೆ.",
  "p.n":"n: ಅಂಕಿಗಳ ಸಂಖ್ಯೆ","p.v1":"ಅಂಕಿ 1","p.v2":"ಅಂಕಿ 2","p.v3":"ಅಂಕಿ 3","p.v4":"ಅಂಕಿ 4","p.v5":"ಅಂಕಿ 5","p.v6":"ಅಂಕಿ 6","p.v7":"ಅಂಕಿ 7","p.v8":"ಅಂಕಿ 8",
  "ex.marks":"📝 ತರಗತಿ ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು","ex.cricket":"🏏 ಕ್ರಿಕೆಟ್ ಬ್ಯಾಟರ್‌ನ ರನ್‌ಗಳು","ex.rain":"🌧️ ಒಂದು ವಾರದ ಮಳೆ","ex.shoe":"👟 ಅಂಗಡಿಯಲ್ಲಿ ಶೂ ಗಾತ್ರಗಳು",
  "marks.what":"📝 ತರಗತಿ ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು","cricket.what":"🏏 ಪ್ರತಿ ಇನ್ನಿಂಗ್ಸ್‌ನ ರನ್‌ಗಳು","rain.what":"🌧️ ದಿನದ ಮಳೆ (mm)","shoe.what":"👟 ಇಂದು ಮಾರಿದ ಶೂ ಗಾತ್ರಗಳು",
  "v.data":"ದತ್ತಾಂಶ","v.sum":"ಮೊತ್ತ","v.mean":"ಸರಾಸರಿ","v.med":"ಮಧ್ಯಾಂಕ","v.mode":"ಬಹುಲಕ","v.range":"ವ್ಯಾಪ್ತಿ (ಗರಿಷ್ಠ − ಕನಿಷ್ಠ)",
  "none":"ಬಹುಲಕ ಇಲ್ಲ (ಪ್ರತಿ ಬೆಲೆ ಒಮ್ಮೆ ಮಾತ್ರ)",
  "t1":"ಸರಾಸರಿ: ಎಲ್ಲಾ {n} ಅಂಕಿಗಳನ್ನು ಕೂಡಿಸಿ ({sum}{u}) ಸಮವಾಗಿ ಹಂಚಿ: x̄ = {sum} ÷ {n} = {mean}{u}.",
  "t2.odd":"ಮಧ್ಯಾಂಕ: {n} ಅಂಕಿಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿ; ಮಧ್ಯದ್ದು ({pos}ನೇ) {med}{u}.",
  "t2.even":"ಮಧ್ಯಾಂಕ: {n} ಅಂಕಿಗಳನ್ನು ಕ್ರಮವಾಗಿ ಜೋಡಿಸಿ; ಮಧ್ಯದಲ್ಲಿ ಎರಡು ({i}ನೇ ಮತ್ತು {j}ನೇ): ({x} + {y}) ÷ 2 = {med}{u}.",
  "t3":"ಬಹುಲಕ: {mode}{u} ಹೆಚ್ಚು ಬಾರಿ ({f} ಬಾರಿ) ಬರುತ್ತದೆ. ವ್ಯಾಪ್ತಿ = ದೊಡ್ಡದು − ಚಿಕ್ಕದು = {range}{u}.",
  "t3.none":"ಯಾವ ಬೆಲೆಯೂ ಪುನರಾವರ್ತನೆಯಾಗಿಲ್ಲ, ಆದ್ದರಿಂದ ಬಹುಲಕ ಇಲ್ಲ. ವ್ಯಾಪ್ತಿ = ದೊಡ್ಡದು − ಚಿಕ್ಕದು = {range}{u}.",
  "t4.marks":"ಕೇಳಿ: ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಗೈರುಹಾಜರಾಗಿ 0 ಪಡೆದ. ಒಂದು ಬೆಲೆಯನ್ನು 0 ಮಾಡಿ: ಯಾವುದು ಹೆಚ್ಚು ಬದಲಾಗುತ್ತದೆ, ಸರಾಸರಿಯೋ ಮಧ್ಯಾಂಕವೋ?",
  "t4.cricket":"ಒಂದು ದೊಡ್ಡ ಇನ್ನಿಂಗ್ಸ್ ಸರಾಸರಿಯನ್ನು ({mean}) ಮಧ್ಯಾಂಕಕ್ಕಿಂತ ({med}) ಮೇಲೆ ಎಳೆಯುತ್ತದೆ. ನಿಜವಾದ ಬ್ಯಾಟಿಂಗ್ ಸರಾಸರಿಯಲ್ಲಿ ರನ್‌ಗಳನ್ನು ಔಟಾದ ಬಾರಿಗಳಿಂದ ಭಾಗಿಸುತ್ತಾರೆ; ಆದ್ದರಿಂದ ನಾಟೌಟ್‌ಗಳು ಅದನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ.",
  "t4.rain":"ಕೆಲವು ಭಾರೀ ಮಳೆಯ ದಿನಗಳು ಸರಾಸರಿಯನ್ನು ({mean}{u}) ಮಧ್ಯಾಂಕಕ್ಕಿಂತ ({med}{u}) ಬಹಳ ಮೇಲೆ ಒಯ್ಯುತ್ತವೆ: ಸಾಮಾನ್ಯ ದಿನಕ್ಕೆ ಮಧ್ಯಾಂಕವೇ ಸೂಕ್ತ.",
  "t4.shoe":"ಅಂಗಡಿ ಬಹುಲಕ ಗಾತ್ರ {mode} ಅನ್ನು ಮತ್ತೆ ತರಿಸುತ್ತದೆ: {mean} ಎಂಬ ಸರಾಸರಿ ಗಾತ್ರ ಯಾವ ಕಪಾಟಿನಲ್ಲೂ ಇಲ್ಲ!",
  "q1.marks":"ಫಲಕದಲ್ಲಿ: ಒಂದು ತರಗತಿ ಪರೀಕ್ಷೆಯಲ್ಲಿ {list} ಅಂಕಗಳನ್ನು ಪಡೆಯಿತು. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.cricket":"ಫಲಕದಲ್ಲಿ: ಒಬ್ಬ ಬ್ಯಾಟರ್ {list} ರನ್ ಗಳಿಸಿದ. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.rain":"ಫಲಕದಲ್ಲಿ: ದಿನದ ಮಳೆ (mm) {list}. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q1.shoe":"ಫಲಕದಲ್ಲಿ: ಒಂದು ಅಂಗಡಿ {list} ಗಾತ್ರದ ಶೂಗಳನ್ನು ಮಾರಿತು. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.sort":"ಕ್ರಮವಾಗಿ: {list}","s.odd":"ಬೆಸ ಸಂಖ್ಯೆ: ಮಧ್ಯದ ಬೆಲೆ ({pos}ನೇ) = {m}","s.even":"ಸಮ ಸಂಖ್ಯೆ: ({x} + {y}) ÷ 2 = {m}","s.mode":"ಹೆಚ್ಚು ಬಾರಿ: {m} ({f} ಬಾರಿ)",
  "a1":"ಸರಾಸರಿ = {m}, ಮಧ್ಯಾಂಕ = {md}, ಬಹುಲಕ = {mo}",
  "q2":"5 ಸಸಿಗಳ ಎತ್ತರಗಳು (cm) {list}. ಸರಾಸರಿ ಮತ್ತು ಮಧ್ಯಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ.","a2":"ಸರಾಸರಿ = {m} cm, ಮಧ್ಯಾಂಕ = {md} cm",
  "q3":"4 ಸಂಖ್ಯೆಗಳ ಸರಾಸರಿ {m}. ಅವುಗಳಲ್ಲಿ ಮೂರು {a}, {b} ಮತ್ತು {c}. ನಾಲ್ಕನೇ ಸಂಖ್ಯೆ ಕಂಡುಹಿಡಿಯಿರಿ.","s3":"ಮೊತ್ತ = 4 × {m} = {t}",
  "q4":"ಮಾರಿದ ಶೂ ಗಾತ್ರಗಳು: ಗಾತ್ರ 6 → {f6} ಜೊತೆ, ಗಾತ್ರ 7 → {f7}, ಗಾತ್ರ 8 → {f8}, ಗಾತ್ರ 9 → {f9}. ಸರಾಸರಿ ಗಾತ್ರ ಮತ್ತು ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.","s4":"ಬಹುಲಕ = ಹೆಚ್ಚು ಜೊತೆಗಳಿರುವ ಗಾತ್ರ = {m}","a4":"ಸರಾಸರಿ = {m}, ಬಹುಲಕ = {mo}",
  "c.med":"ಮಧ್ಯಾಂಕ = {m}","c.mode":"ಬಹುಲಕ","c.nomode":"ಬಹುಲಕ ಇಲ್ಲ","c.sorted":"ಕ್ರಮವಾಗಿ",
  "p.m":"ಪ್ರದರ್ಶನ","p.s0":"ಮೊದಲ ಮೌಲ್ಯ (ಅಥವಾ ಮೊದಲ ವರ್ಗದ ಆರಂಭ)","p.w":"ಅಂತರ (ಅಥವಾ ವರ್ಗದ ಅಗಲ)",
  "ex.sleep":"😴 ನಿದ್ರೆಯ ಗಂಟೆಗಳು (ತರಗತಿ ಸಮೀಕ್ಷೆ)","ex.heights":"📏 ವರ್ಗಾಂತರಗಳಲ್ಲಿ ಎತ್ತರಗಳು","ex.juice":"🧃 ಜ್ಯೂಸ್ ಬೆಲೆಗಳು: ತೂಕದ ಸರಾಸರಿ",
  "sleep.what":"😴 ನಿದ್ರೆಯ ಗಂಟೆಗಳು: ಎಷ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು?","heights.what":"📏 ವಿದ್ಯಾರ್ಥಿಗಳ ಎತ್ತರ (cm) ವರ್ಗಗಳಲ್ಲಿ","juice.what":"🧃 ಪ್ರತಿ ಬಾಟಲಿ ಬೆಲೆ ಮತ್ತು ಮಾರಿದ ಬಾಟಲಿಗಳು",
  "v.N":"ಮೌಲ್ಯಗಳ ಸಂಖ್ಯೆ N","v.plain":"x ಮೌಲ್ಯಗಳ ಸಾಮಾನ್ಯ ಸರಾಸರಿ","v.mclass":"ಬಹುಲಕ ವರ್ಗ",
  "t1f":"ಆವೃತ್ತಿ ಕೋಷ್ಟಕ: ಪ್ರತಿ ಮೌಲ್ಯ x, f ಬಾರಿ ಬರುತ್ತದೆ; ಆದ್ದರಿಂದ Σfx = {sfx}, Σf = {N}. ಸರಾಸರಿ = Σfx ÷ Σf = {mean}{u}.",
  "t2f":"ಮಧ್ಯಾಂಕ: N = {N} ಮೌಲ್ಯಗಳಲ್ಲಿ ಸಂಚಿತ ಆವೃತ್ತಿ ಕಾಲಂನಲ್ಲಿ {pos}ನೇ ಮೌಲ್ಯ ಹುಡುಕಿ: ಮಧ್ಯಾಂಕ = {med}{u}.",
  "t3f":"ಬಹುಲಕ: {mode}{u} ಗೆ ಅತಿ ಹೆಚ್ಚು ಆವೃತ್ತಿ ({f}).",
  "t5f":"ತೂಕದ ಸರಾಸರಿ: ಆವೃತ್ತಿಗಳು ತೂಕಗಳಂತೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ; ಆದ್ದರಿಂದ ಸರಾಸರಿ ({mean}) x ಮೌಲ್ಯಗಳ ಸಾಮಾನ್ಯ ಸರಾಸರಿ ({plain}) ಅಲ್ಲ.",
  "t1g":"ವರ್ಗೀಕೃತ ದತ್ತಾಂಶ: ಪ್ರತಿ ವರ್ಗದ ಮಧ್ಯಬಿಂದುವನ್ನು x ಆಗಿ ತೆಗೆದುಕೊಳ್ಳಿ. ಸರಾಸರಿ = Σfx ÷ Σf = {sfx} ÷ {N} = {mean}{u}.",
  "t2g":"ಮಧ್ಯಾಂಕ ವರ್ಗ: N/2 = {h}, {lc}–{uc} ರಲ್ಲಿದೆ. ಮಧ್ಯಾಂಕ = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {fk} × {w} = {med}{u}.",
  "t3g":"ಬಹುಲಕ ವರ್ಗ {ml}–{mu} (f₁ = {f1}, f₀ = {f0}, f₂ = {f2}). ಬಹುಲಕ = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {mode}{u}.",
  "t5g":"ಪರಿಶೀಲನೆ: ಬಹುಲಕ ≈ 3 × ಮಧ್ಯಾಂಕ − 2 × ಸರಾಸರಿ = {emp}. ಸಂಚಿತ ಆವೃತ್ತಿ ವಕ್ರ N/2 ಅನ್ನು ಮಧ್ಯಾಂಕದಲ್ಲಿ ಛೇದಿಸುತ್ತದೆ.",
  "t5l":"ಈ ಚಿತ್ರ ಬಿಂದು ನಕ್ಷೆ: ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ಪ್ರತಿ ಮೌಲ್ಯಕ್ಕೆ ಒಂದು ಬಿಂದು; ಪೇರಿಸಿದ ಬಿಂದುಗಳು ಪುನರಾವರ್ತಿತ ಮೌಲ್ಯಗಳನ್ನು ತೋರಿಸುತ್ತವೆ.",
  "t6":"ಒಂದು ಅನ್ವೇಷಣೆ: ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಪ್ರಶ್ನೆ ಕೇಳಿ, ದತ್ತಾಂಶ ಸಂಗ್ರಹಿಸಿ (ಸಮೀಕ್ಷೆ ಅಥವಾ ಅಳತೆ), ಕೋಷ್ಟಕದಲ್ಲಿ ಜೋಡಿಸಿ, ನಕ್ಷೆ ಬರೆಯಿರಿ, ನಂತರ ವಿಶ್ಲೇಷಿಸಿ.",
  "g.empty":"ಎಲ್ಲ ಆವೃತ್ತಿಗಳೂ 0: ಸ್ವಲ್ಪ ದತ್ತಾಂಶ ಸೇರಿಸಿ.",
  "t4.sleep":"ಸಂಖ್ಯಾಶಾಸ್ತ್ರೀಯ ಪ್ರಶ್ನೆ: 'ನಮ್ಮ ತರಗತಿಯ ವಿದ್ಯಾರ್ಥಿಗಳು ಎಷ್ಟು ಗಂಟೆ ನಿದ್ರಿಸುತ್ತಾರೆ?' — ಉತ್ತರಗಳು ಬದಲಾಗುತ್ತವೆ; ಆದ್ದರಿಂದ ಎಲ್ಲರನ್ನೂ ಕೇಳಿ ಆವೃತ್ತಿ ಕೋಷ್ಟಕ ಮಾಡುತ್ತೇವೆ.",
  "t4.heights":"ಎತ್ತರಗಳನ್ನು ಸಮ ಅಗಲದ ವರ್ಗಾಂತರಗಳಲ್ಲಿ ವರ್ಗೀಕರಿಸಲಾಗಿದೆ; ವರ್ಗದ ಮಧ್ಯಬಿಂದು ಆ ವರ್ಗದ ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಯ ಪ್ರತಿನಿಧಿ.",
  "t4.juice":"ಮಾರಿದ ಪ್ರತಿ ಬಾಟಲಿಗೆ ಸರಾಸರಿ ಬೆಲೆ = Σ(ಬೆಲೆ × ಬಾಟಲಿಗಳು) ÷ ಬಾಟಲಿಗಳು = {mean}: ಇದು ತೂಕದ ಸರಾಸರಿ, ಏಕೆಂದರೆ ಅಗ್ಗದ ಬಾಟಲಿಗಳು ಹೆಚ್ಚು ಮಾರಾಟವಾದವು.",
  "q1f":"ಫಲಕದಲ್ಲಿ ({what}): {t}. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.","q1g":"ಫಲಕದಲ್ಲಿ ({what}): {t}. ವರ್ಗೀಕೃತ ದತ್ತಾಂಶದ ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s.gmed":"ಮಧ್ಯಾಂಕ = l + (N/2 − cf) ÷ f × h = {l} + ({h} − {cf}) ÷ {f} × {w} = {m}","s.gmode":"ಬಹುಲಕ = l + (f₁ − f₀) ÷ (2f₁ − f₀ − f₂) × h = {l} + ({f1} − {f0}) ÷ (2 × {f1} − {f0} − {f2}) × {w} = {m}","s.fmed":"ಸಂಚಿತ ಆವೃತ್ತಿ ಕಾಲಂನಿಂದ ಮಧ್ಯಾಂಕ = {m}",
  "q5":"ವರ್ಗೀಕೃತ ದತ್ತಾಂಶದ ಸರಾಸರಿ ಕಂಡುಹಿಡಿಯಿರಿ: {t}.","s5":"ವರ್ಗಗಳ ಮಧ್ಯಬಿಂದುಗಳು: {m}",
  "q6":"ವರ್ಗೀಕೃತ ದತ್ತಾಂಶದ ಮಧ್ಯಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ: {t}.","s6a":"ಸಂಚಿತ ಆವೃತ್ತಿಗಳು: {cf}; N/2 = {h}, ವರ್ಗ {c} ರಲ್ಲಿದೆ",
  "q7":"ವರ್ಗೀಕೃತ ದತ್ತಾಂಶದ ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ: {t}.","s7a":"ಬಹುಲಕ ವರ್ಗ = {c} (ಅತಿ ಹೆಚ್ಚು ಆವೃತ್ತಿ {f})",
  "q8":"ಒಂದು ಶ್ರೇಣಿಯಲ್ಲಿ ಯೋಜನೆಗೆ {w1} %, ಪರೀಕ್ಷೆಗೆ {w2} % ತೂಕ. ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಯೋಜನೆಯಲ್ಲಿ {a}, ಪರೀಕ್ಷೆಯಲ್ಲಿ {b} ಪಡೆದ. ತೂಕದ ಸರಾಸರಿ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "c.dot":"ಬಿಂದು ನಕ್ಷೆ","c.grp":"ವರ್ಗೀಕೃತ ದತ್ತಾಂಶ: ವರ್ಗಾಂತರಗಳು","c.freq":"ಆವೃತ್ತಿ ಕೋಷ್ಟಕ","c.cls":"ವರ್ಗ","c.x":"ಮೌಲ್ಯ x","c.ogive":"ಸಂಚಿತ ಆವೃತ್ತಿ ವಕ್ರ",
  "q1.sleep":"ಫಲಕದಲ್ಲಿ: ಮೌಲ್ಯಗಳು {list}. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.","q1.heights":"ಫಲಕದಲ್ಲಿ: ಮೌಲ್ಯಗಳು {list}. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ.","q1.juice":"ಫಲಕದಲ್ಲಿ: ಮೌಲ್ಯಗಳು {list}. ಸರಾಸರಿ, ಮಧ್ಯಾಂಕ, ಬಹುಲಕ ಕಂಡುಹಿಡಿಯಿರಿ."
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example; outof/countw: numbers parse() leaves out of the data
kw:{
  en:{law:["mean","median","mode","average","statistics","central tendency"],
    ex:{sleep:["hours of sleep","sleep"],heights:["heights in class","heights of students","heights"],juice:["weighted average","weighted mean","juice"],marks:["marks","test","exam","scores of","class of"],cricket:["runs","innings","batting","batter","cricket","century"],rain:["rainfall","rain","mm of"],shoe:["shoe","shoes","shoe size","sizes sold"]},
    grpw:["grouped","class interval","modal class","ogive","cumulative frequency"],freqw:["frequency table","frequency distribution","weighted"],dotw:["dot plot"],listw:["marks:","runs:","rainfall"],outof:["out of"],countw:["students","days","innings","matches","pairs","plants"]},
  es:{law:["media","mediana","moda","promedio","estadística"],
    ex:{sleep:["horas de sueño"],heights:["estaturas"],juice:["media ponderada","promedio ponderado","jugo"],marks:["notas","calificaciones","examen","prueba"],cricket:["carreras","entradas","críquet","bateador"],rain:["lluvia","precipitación"],shoe:["zapato","zapatos","talla","tallas","calzado"]},
    grpw:["agrupados","intervalos de clase","clase modal","ojiva"],freqw:["tabla de frecuencias","ponderad"],dotw:["diagrama de puntos"],listw:[],outof:["sobre","de un total de"],countw:["estudiantes","alumnos","días","entradas","partidos","pares"]},
  hi:{law:["माध्य","माध्यक","बहुलक","औसत","सांख्यिकी","केंद्रीय प्रवृत्ति"],
    ex:{sleep:["नींद के घंटे","नींद"],heights:["लंबाई","ऊँचाई के वर्ग"],juice:["भारित माध्य","जूस"],marks:["अंक","परीक्षा","टेस्ट"],cricket:[" रन","रन बना","पारी","बल्लेबाज़ी","बल्लेबाज़","क्रिकेट"],rain:["वर्षा","बारिश"],shoe:["जूते","जूता","जूतों"]},
    grpw:["वर्गीकृत","वर्ग अंतराल","बहुलक वर्ग","तोरण","संचयी बारंबारता"],freqw:["बारंबारता सारणी","भारित"],dotw:["बिंदु आलेख"],listw:[],outof:["में से"],countw:["विद्यार्थी","छात्र","दिन","पारियों","मैच","जोड़े"]},
  te:{law:["సగటు","మధ్యగతం","మధ్యగత","బాహుళకం","బాహుళక","అంకమధ్యమం","సాంఖ్యక"],
    ex:{sleep:["నిద్ర గంటలు","నిద్ర"],heights:["ఎత్తుల"],juice:["భారిత సగటు","రసం"],marks:["మార్కులు","పరీక్ష"],cricket:["పరుగులు","ఇన్నింగ్స్","క్రికెట్","బ్యాటర్"],rain:["వర్షపాతం","వర్షం"],shoe:["చెప్పుల","చెప్పులు","బూట్లు","షూ"]},
    grpw:["వర్గీకృత","తరగతి అంతరాల","బాహుళక తరగతి","ఓజీవ్","సంచిత పౌనఃపున్య"],freqw:["పౌనఃపున్య పట్టిక","భారిత"],dotw:["బిందు చిత్ర"],listw:[],outof:["కి గాను"],countw:["విద్యార్థులు","రోజులు","మ్యాచ్","జతలు"]},
  ta:{law:["சராசரி","இடைநிலை அளவு","புள்ளியியல்","மையப்போக்கு"],
    ex:{sleep:["தூக்க நேர","தூக்கம்"],heights:["உயரங்கள்"],juice:["நிறையிட்ட சராசரி","பழச்சாறு"],marks:["மதிப்பெண்","தேர்வு"],cricket:["ஓட்டங்கள்","கிரிக்கெட்","இன்னிங்ஸ்","மட்டையாளர்"],rain:["மழைப்பொழிவு","மழை"],shoe:["காலணி","ஷூ"]},
    grpw:["தொகுக்கப்பட்ட","வகுப்பு இடைவெளி","முகட்டு வகுப்பு","குவிவு நிகழ்வெண்"],freqw:["நிகழ்வெண் அட்டவணை","நிறையிட்ட"],dotw:["புள்ளி வரைபட"],listw:[],outof:[],countw:["மாணவர்","நாட்கள்","போட்டி","ஜோடி"]},
  kn:{law:["ಸರಾಸರಿ","ಮಧ್ಯಾಂಕ","ಬಹುಲಕ","ಸಂಖ್ಯಾಶಾಸ್ತ್ರ","ಕೇಂದ್ರೀಯ ಪ್ರವೃತ್ತಿ"],
    ex:{sleep:["ನಿದ್ರೆಯ ಗಂಟೆ","ನಿದ್ರೆ"],heights:["ಎತ್ತರಗಳ"],juice:["ತೂಕದ ಸರಾಸರಿ","ಜ್ಯೂಸ್"],marks:["ಅಂಕಗಳು","ಅಂಕ","ಪರೀಕ್ಷೆ"],cricket:[" ರನ್","ಇನ್ನಿಂಗ್ಸ್","ಕ್ರಿಕೆಟ್","ಬ್ಯಾಟರ್"],rain:["ಮಳೆ"],shoe:["ಶೂ","ಪಾದರಕ್ಷೆ","ಚಪ್ಪಲಿ"]},
    grpw:["ವರ್ಗೀಕೃತ","ವರ್ಗಾಂತರ","ಬಹುಲಕ ವರ್ಗ","ಸಂಚಿತ ಆವೃತ್ತಿ"],freqw:["ಆವೃತ್ತಿ ಕೋಷ್ಟಕ","ತೂಕದ"],dotw:["ಬಿಂದು ನಕ್ಷೆ"],listw:[],outof:[],countw:["ವಿದ್ಯಾರ್ಥಿ","ದಿನ","ಪಂದ್ಯ","ಜೊತೆ"]}
}
});
})(window.TB);
