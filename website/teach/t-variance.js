// Variance & Standard Deviation (σ² = Σ(x − μ)² ÷ n) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems,
// prompt parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='variance', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const K=['x1','x2','x3','x4','x5'];
const sgn=v=>(v>0?'+':v<0?'−':'')+fmt(Math.abs(v));
function stats(xs){ const n=xs.length, mu=xs.reduce((a,b)=>a+b,0)/n, d=xs.map(v=>v-mu), sq=d.map(v=>v*v), ss=sq.reduce((a,b)=>a+b,0), v=ss/n, sd=Math.sqrt(v);
  return {n,sum:mu*n,mu,d,sq,ss,v,sd,s2:ss/(n-1),cv:mu!==0?sd/Math.abs(mu)*100:NaN,lo:Math.min(...xs),hi:Math.max(...xs)}; }
// four measures (choice param; anything unknown → σ of the raw data): SD or mean deviation, of the raw data or of a frequency table
const MODES=['σ = √(Σ(x − μ)² ÷ n)','σ = √(Σf(x − μ)² ÷ Σf)','MD = Σ|x − μ| ÷ n','MD = Σf|x − μ| ÷ Σf'];
const mi=v=>Math.max(0,MODES.indexOf(v)), FK=['f1','f2','f3','f4','f5'];
// weighted stats: mean, variance, SD, mean deviation about the mean and about the median
function wst(xs,fs){ const N=fs.reduce((a,b)=>a+b,0), sfx=xs.reduce((a,x,i)=>a+fs[i]*x,0), mu=sfx/N, dev=xs.map(x=>x-mu), sfd2=dev.reduce((a,d,i)=>a+fs[i]*d*d,0), sad=dev.reduce((a,d,i)=>a+fs[i]*Math.abs(d),0);
  const o=xs.map((x,i)=>[x,fs[i]]).sort((a,b)=>a[0]-b[0]); let cf=0, med=o[o.length-1][0]; for(const [x,f] of o){ cf+=f; if(cf>=N/2){ med=x; break; } }
  const sam=xs.reduce((a,x,i)=>a+fs[i]*Math.abs(x-med),0);
  return {N,sfx,mu,dev,sfd2,v:sfd2/N,sd:Math.sqrt(sfd2/N),sad,md:sad/N,med,sam,mdm:sam/N}; }
const P1=[[-3,-1,0,1,3],[-4,1,1,1,1],[1,-3,3,0,-1],[1,1,-4,1,1]];   // deviation patterns with Σd = 0 and Σd² = 20 (σ = 2 × scale)
TB.topic({
id:ID, subj:'math', ord:89, short:"σ² = Σ(x − μ)² ÷ n",
hint:[],
route:[{kw:'vrb',s:14},{re:'^(?=.*(frequenc|frecuenc|बारंबारता|పౌనఃపున్య|நிகழ்வெண்|ಆವೃತ್ತಿ))(?=.*(deviation|desviaci|विचलन|విచలన|விலக்க|ವಿಚಲನ|variance|varianza|प्रसरण|విస్తృతి|பரவற்படி|ಪ್ರಸರಣ))',s:20}],   // + a frequency table with a spread word beats the Normal Distribution   // variance / consistency / coefficient-of-variation words beat Mean-Median-Mode and the Normal Distribution
formula:'σ² = Σ(x − μ)² ÷ n · σ = √σ² · CV = σ ÷ μ × 100%',
params:{ x1:{l:'p.x1',u:'',min:0,max:200,step:0.1}, x2:{l:'p.x2',u:'',min:0,max:200,step:0.1}, x3:{l:'p.x3',u:'',min:0,max:200,step:0.1},
         x4:{l:'p.x4',u:'',min:0,max:200,step:0.1}, x5:{l:'p.x5',u:'',min:0,max:200,step:0.1}, m:{l:'p.m',choice:MODES},
         f1:{l:'p.f1',u:'',min:1,max:60,step:1}, f2:{l:'p.f2',u:'',min:1,max:60,step:1}, f3:{l:'p.f3',u:'',min:1,max:60,step:1}, f4:{l:'p.f4',u:'',min:1,max:60,step:1}, f5:{l:'p.f5',u:'',min:1,max:60,step:1} },
examples:[
  {id:'cricket',set:{x1:45,x2:52,x3:48,x4:50,x5:55,m:MODES[0],f1:3,f2:5,f3:8,f4:6,f5:2},cmp:[10,95,30,88,27],ico:'🏏'},
  {id:'marks',set:{x1:62,x2:75,x3:88,x4:70,x5:55,m:MODES[0],f1:4,f2:8,f3:6,f4:10,f5:2},cmp:[70,72,68,71,69],ico:'📝'},
  {id:'bolts',set:{x1:49.8,x2:50.1,x3:50,x4:50.3,x5:49.8,m:MODES[0],f1:6,f2:14,f3:20,f4:12,f5:8},cmp:[48.9,51.2,50.4,49.1,50.4],ico:'🔩'},
  {id:'weather',set:{x1:31,x2:33,x3:32,x4:34,x5:30,m:MODES[0],f1:5,f2:7,f3:8,f4:6,f5:4},cmp:[22,41,25,39,33],ico:'🌡️'}
],
calc(p){ const xs=K.map(k=>{ const v=+p[k]; return isFinite(v)?v:0; }); const r=stats(xs); r.xs=xs;
  r.fs=FK.map(k=>{ const v=Math.round(+p[k]); return isFinite(v)&&v>=1?v:1; }); r.k=mi(p.m); r.fr=r.k===1||r.k===3; r.mdm_=r.k>=2;
  r.U=wst(xs,[1,1,1,1,1]); r.F=wst(xs,r.fs); r.W=r.fr?r.F:r.U; return r; },
vals(p,r,ex){ const u=' '+exT(this,ex,'u'), c=stats(ex.cmp||[0,0,0,0,0]), W=r.W;
  if(r.k) return (r.fr?[[tx('v.tab'),r.xs.map((x,i)=>fmt(x)+' × '+r.fs[i]).join(', ')],['N = Σf',String(W.N)]]:[]).concat([[tx('v.mu'),fmt(W.mu)+u]],
    r.mdm_?[[tx('v.md'),fmt(W.md)+u],[tx('v.med'),fmt(W.med)+u],[tx('v.mdm'),fmt(W.mdm)+u],[tx('v.sd'),fmt(W.sd)+u]]:[[tx('v.var'),fmt(W.v)],[tx('v.sd'),fmt(W.sd)+u],[tx('v.md'),fmt(W.md)+u]],
    [[exT(this,ex,'B')+': μ, σ',fmt(c.mu)+', '+fmt(c.sd)+u]]);
  return [[tx('v.mu'),fmt(r.mu)+u],[tx('v.var'),fmt(r.v)],[tx('v.sd'),fmt(r.sd)+u],[tx('v.cv'),fmt(r.cv)+'%'],[tx('v.s2'),fmt(r.s2)],
    [tx('v.rng'),fmt(r.hi-r.lo)+u],[exT(this,ex,'B')+': μ, σ',fmt(c.mu)+', '+fmt(c.sd)+u]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const out=[], id=['cricket','marks','bolts','weather'].includes(ex.id)?ex.id:'', W=r.W, c=stats(ex.cmp||[0,0,0,0,0]), cmd=c.d.reduce((a,v)=>a+Math.abs(v),0)/c.n, S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const V=x=>id?S('val_'+id,{x}):x, A=id?S('A_'+id):'', B=id?S('B_'+id):'';
  const list=r.xs.map(v=>fmt(v)).join(', '), q=v=>Math.abs(parseFloat(fmt(v).replace(/,/g,''))-v)<1e-9?'=':'≈', f=v=>fmt(v);
  out.push(r.fr?S('freq',{A,w:id?S('what_'+id):'',l:r.xs.map((v,i)=>S(r.fs[i]===1?'item1':'itemN',{v:fmt(v),n:r.fs[i]})).join(', ')})
    :id?S('ex_'+id,{A,l:list}):undefined);
  const sd=!r.mdm_;
  out.push(S(sd?'ideaSd':'ideaMd'));
  if(r.k===0){ out.push(S('k0a',{s:f(r.sum),q:q(r.mu),mu:f(r.mu),d:r.d.map(v=>sgn(+v.toFixed(3))).join(', ')}));
    out.push(S('k0b',{ss:f(r.ss),qv:q(r.v),v:f(r.v),qs:q(r.sd),sd:V(f(r.sd))})); }
  else if(r.k===1){ out.push(S('k1a',{N:W.N,s:f(W.sfx),q:q(W.mu),mu:f(W.mu)}));
    out.push(S('k1b',{s:f(W.sfd2),N:W.N,qv:q(W.v),v:f(W.v),qs:q(W.sd),sd:V(f(W.sd))})); }
  else if(r.k===2){ out.push(S(q(W.mu)==='='?'k2a':'k2aAbout',{mu:f(W.mu),d:W.dev.map(v=>fmt(Math.abs(+v.toFixed(3)))).join(', ')}));
    out.push(S('k2b',{s:f(W.sad),q:q(W.md),md:V(f(W.md))})); }
  else { out.push(S('k3a',{N:W.N,q:q(W.mu),mu:f(W.mu),s:f(W.sad)}));
    out.push(S('k3b',{s:f(W.sad),N:W.N,q:q(W.md),md:V(f(W.md))})); }
  const mine=sd?W.sd:W.md, other=sd?c.sd:cmd;
  out.push(S(sd?'cmpSd':'cmpMd',{B,mu:f(c.mu),o:V(f(other))})+' '+(Math.abs(mine-other)<1e-9?S('same'):S('steady',{X:mine<other?A:B})));
  out.push(S(sd?'trySd':'tryMd'));
  return out.map(t=>t.replace(/(^|[^\w])-(?=\d)/g,'$1−')); },
talk(p,r,ex){ const u=exT(this,ex,'u'), c=stats(ex.cmp||[0,0,0,0,0]), W=r.W;
  const t3=tx('t3',{A:exT(this,ex,'A'),B:exT(this,ex,'B'),mu:fmt(r.mu),sd:fmt(r.sd),mu2:fmt(c.mu),sd2:fmt(c.sd),cv:fmt(r.cv),cv2:fmt(c.cv)});
  const o={u,mu:fmt(W.mu),N:W.N,sfx:fmt(W.sfx),sfd:fmt(W.sfd2),v:fmt(W.v),sd:fmt(W.sd),md:fmt(W.md),s:fmt(W.sad),M:fmt(W.med),mdm:fmt(W.mdm),n:5,
    list:r.xs.map(v=>fmt(v)).join(', '),flist:r.fs.join(', '),devs:W.dev.map(v=>fmt(Math.abs(+v.toFixed(3)))).join(', ')};
  if(r.k===1) return [tx('t1f',o),tx('t2f',o),t3,tx('t4.'+ex.id)];
  if(r.k===2) return [tx('t1m',o),tx('t2m',o),t3,tx('t4.'+ex.id),tx('t5m')];
  if(r.k===3) return [tx('t1mf',o),tx('t2mf',o),t3,tx('t4.'+ex.id),tx('t5m')];
  return [tx('t1',{sum:fmt(r.sum),mu:fmt(r.mu),u,devs:r.d.map(v=>sgn(+v.toFixed(3))).join(', ')}),
    tx('t2',{ss:fmt(r.ss),v:fmt(r.v),sd:fmt(r.sd),u,s2:fmt(r.s2)}),
    tx('t3',{A:exT(this,ex,'A'),B:exT(this,ex,'B'),mu:fmt(r.mu),sd:fmt(r.sd),mu2:fmt(c.mu),sd2:fmt(c.sd),cv:fmt(r.cv),cv2:fmt(c.cv)}),
    tx('t4.'+ex.id),tx('t5',{md:fmt(r.U.md),u})]; },
draw(c,W,H,p,r,t,ex){
  const tt=t>=999?99:t%9, xs=r.xs, cmp=ex.cmp||[0,0,0,0,0], cs=stats(cmp), u=exT(this,ex,'u'), Q=r.W, dv=Q.dev;
  sky(c,W,H);
  c.save();
  let lo=Math.min(...xs,...cmp), hi=Math.max(...xs,...cmp); if(hi-lo<1e-6){ lo-=1; hi+=1; } const pad=(hi-lo)*0.1; lo-=pad; hi+=pad;
  const X0=110, X1=900, Sx=(X1-X0)/(hi-lo), X=v=>X0+(v-lo)*Sx, yA=345, yB=480;
  // number lines with ticks
  const step=Math.pow(10,Math.floor(Math.log10((hi-lo)/4))), st=(hi-lo)/step>8?step*2:step;
  [yA,yB].forEach(y=>{ c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X0-10,y); c.lineTo(X1+10,y); c.stroke(); });
  c.font='700 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='center'; c.textBaseline='top';
  for(let v=Math.ceil(lo/st)*st;v<=hi+1e-9;v+=st){ c.fillRect(X(v)-1,yB-5,2,10); c.fillText(fmt(+v.toFixed(6)),X(v),yB+10); c.fillRect(X(v)-1,yA-4,2,8); }
  // σ bands
  const band=(s,y,col)=>{ c.fillStyle=col; c.fillRect(X(s.mu-s.sd),y-10,Math.max(2,2*s.sd*Sx),20); };
  band(r.mdm_?{mu:Q.mu,sd:Q.md}:Q,yA,'rgba(255,201,77,0.28)'); band(cs,yB,'rgba(154,163,212,0.25)');
  // squares of the deviations (row A), growing after the dots land; the dashed square is their average, σ²
  const kd=clamp((tt-1.8)/1.5,0,1), md=Math.max(...dv.map(Math.abs),1e-9), f=Math.min(6,165/(Sx*md));
  if(r.mdm_){ // mean deviation: the distances |x − μ| (× f) laid end to end, then shared out equally
    const tot=Q.sad*Sx, sc=Math.min(1,(X1-X0-40)/Math.max(tot,1e-9)), y0=200, cols=['#ff5fa8','#39d0ff','#3ddc97','#ffb347','#b48cff']; let x=X0;
    dv.forEach((d,i)=>{ const w=Math.abs(d)*(r.fr?r.fs[i]:1)*Sx*sc*kd; if(w<0.5) return; c.fillStyle=cols[i]; c.fillRect(x,y0,w,14); x+=w; });
    if(kd>=1){ const w=Q.sad*Sx*sc/Q.N; c.fillStyle=THEME.gold; c.fillRect(X0,y0+34,w,14); label(c,'÷ '+Q.N+'  →  MD = '+fmt(Q.md)+' '+u,X0+w+12,y0+41,THEME.gold,14,'left'); }
    label(c,'Σ'+(r.fr?'f':'')+'|x − μ| = '+fmt(Q.sad),X0+10,y0-16,THEME.force,14,'left'); }
  else dv.forEach((d,i)=>{ const s=Math.abs(d)*Sx*f*kd; if(s<0.5) return; const x0=d>=0?X(r.mu):X(r.mu)-s;
    c.fillStyle=['rgba(255,95,168,0.22)','rgba(57,208,255,0.22)','rgba(61,220,151,0.22)','rgba(255,179,71,0.22)','rgba(180,140,255,0.22)'][i]; c.fillRect(x0,yA-s,s,s);
    c.strokeStyle=['#ff5fa8','#39d0ff','#3ddc97','#ffb347','#b48cff'][i]; c.lineWidth=1.5; c.strokeRect(x0,yA-s,s,s); });
  if(kd>=1&&!r.mdm_){ const s=Q.sd*Sx*f; c.strokeStyle=THEME.gold; c.lineWidth=3; c.setLineDash([7,5]); c.strokeRect(X(r.mu)-s/2,yA-s,s,s); c.setLineDash([]);
    label(c,tx('c.avg'),X(r.mu),clamp(yA-s-18,150,yA-30),THEME.gold,14); }
  // the dots drop in one by one; deviation arrows from the mean
  xs.forEach((v,i)=>{ const k=clamp((tt-i*0.3)/0.4,0,1), y=yA-(1-k)*120; if(k<=0) return;
    c.fillStyle=THEME.vel; c.beginPath(); c.arc(X(v),y,8,0,7); c.fill();
    if(k>=1&&Math.abs(v-Q.mu)*Sx>4){ c.strokeStyle=dv[i]>=0?THEME.good:THEME.force; c.lineWidth=2.5; c.beginPath(); c.moveTo(X(Q.mu),yA+16+i*5); c.lineTo(X(v),yA+16+i*5); c.stroke(); }
    if(r.fr&&k>=1) label(c,'×'+r.fs[i],X(v),yA-22-(i%2)*20,THEME.vel,12); });
  cmp.forEach(v=>{ c.fillStyle=THEME.muted; c.beginPath(); c.arc(X(v),yB,7,0,7); c.fill(); });
  // mean markers
  [[Q,yA,THEME.gold],[cs,yB,THEME.muted]].forEach(([s,y,col])=>{ c.fillStyle=col; c.beginPath(); c.moveTo(X(s.mu),y+6); c.lineTo(X(s.mu)-8,y+20); c.lineTo(X(s.mu)+8,y+20); c.closePath(); c.fill(); });
  // labels
  c.font='34px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ex.ico||'📊',50,yA-30); c.fillText(ex.ico||'📊',50,yB-30);
  label(c,exT(this,ex,'A'),X0,yA-48,THEME.vel,15,'left');
  label(c,'μ = '+fmt(Q.mu)+'   '+(r.mdm_?'MD = '+fmt(Q.md):'σ = '+fmt(Q.sd))+' '+u,X(Q.mu),yA+52,THEME.gold,15);
  label(c,exT(this,ex,'B'),X0,yB-30,THEME.muted,15,'left');
  label(c,'μ = '+fmt(cs.mu)+'   σ = '+fmt(cs.sd)+' '+u,X1-60,yB-30,THEME.muted,14,'right');
  const dn=r.fr?Q.N:5, fx=r.fr?'Σfx':'Σx';
  readout(c,r.k===0?['μ = '+fmt(r.sum)+' ÷ 5 = '+fmt(r.mu)+' '+u,'σ² = '+fmt(r.ss)+' ÷ 5 = '+fmt(r.v),'σ = √'+fmt(r.v)+' = '+fmt(r.sd)+' '+u,'CV = σ ÷ μ × 100 = '+fmt(r.cv)+'%']
    :r.k===1?['μ = Σfx ÷ Σf = '+fmt(Q.sfx)+' ÷ '+Q.N+' = '+fmt(Q.mu)+' '+u,'σ² = Σf(x − μ)² ÷ Σf = '+fmt(Q.sfd2)+' ÷ '+Q.N+' = '+fmt(Q.v),'σ = '+fmt(Q.sd)+' '+u]
    :['μ = '+fx+' ÷ '+dn+' = '+fmt(Q.mu)+' '+u,'MD = '+(r.fr?'Σf':'Σ')+'|x − μ| ÷ '+dn+' = '+fmt(Q.sad)+' ÷ '+dn+' = '+fmt(Q.md)+' '+u,'M = '+fmt(Q.med)+',  MD(M) = '+fmt(Q.mdm)+' '+u],16,12);
  label(c,tx(r.mdm_?'c.abs':'c.sq'),960-180,40,THEME.force,14);
  c.restore();
},
problems(p,r,ex){ const u=exT(this,ex,'u'), W=r.W, L=r.xs.map(v=>fmt(v)).join(', '), FL=r.fs.join(', ');
  let cur={from:true,q:tx('q1',{list:r.xs.map(v=>fmt(v)).join(', '),u}),
    steps:[`μ = (${r.xs.map(v=>fmt(v)).join(' + ')}) ÷ 5 = ${fmt(r.mu)}`,tx('s1b',{sq:r.sq.map(v=>fmt(v)).join(', '),ss:fmt(r.ss)}),`σ² = ${fmt(r.ss)} ÷ 5 = ${fmt(r.v)},  σ = √${fmt(r.v)} = ${fmt(r.sd)} ${u}`],
    ans:`μ = ${fmt(r.mu)}, σ² = ${fmt(r.v)}, σ = ${fmt(r.sd)} ${u}`};
  const pat=pick(P1), k=pick([1,2,3,5]), m2=rint(20,80), xs2=pat.map(d=>m2+k*d), sd2=2*k;
  if(r.k===1) cur={from:true,q:tx('q1f',{list:L,flist:FL,u}),steps:[`N = Σf = ${FL.replace(/, /g,' + ')} = ${W.N}`,`Σfx = ${fmt(W.sfx)}  ⇒  μ = ${fmt(W.sfx)} ÷ ${W.N} = ${fmt(W.mu)}`,`Σf(x − μ)² = ${fmt(W.sfd2)}  ⇒  σ² = ${fmt(W.v)},  σ = ${fmt(W.sd)} ${u}`],ans:`μ = ${fmt(W.mu)}, σ² = ${fmt(W.v)}, σ = ${fmt(W.sd)} ${u}`};
  else if(r.k===2) cur={from:true,q:tx('q1m',{list:L,u}),steps:[`μ = ${fmt(r.sum)} ÷ 5 = ${fmt(W.mu)}`,`|x − μ| = ${W.dev.map(v=>fmt(Math.abs(v))).join(', ')}  ⇒  MD(μ) = ${fmt(W.sad)} ÷ 5 = ${fmt(W.md)} ${u}`,`M = ${fmt(W.med)}:  MD(M) = ${fmt(W.sam)} ÷ 5 = ${fmt(W.mdm)} ${u}`],ans:`MD(μ) = ${fmt(W.md)} ${u}, MD(M) = ${fmt(W.mdm)} ${u}`};
  else if(r.k===3) cur={from:true,q:tx('q1mf',{list:L,flist:FL,u}),steps:[`N = ${W.N},  μ = Σfx ÷ N = ${fmt(W.sfx)} ÷ ${W.N} = ${fmt(W.mu)}`,`Σf|x − μ| = ${W.dev.map((v,i)=>r.fs[i]+' × '+fmt(Math.abs(v))).join(' + ')} = ${fmt(W.sad)}`,`MD = ${fmt(W.sad)} ÷ ${W.N} = ${fmt(W.md)} ${u}`],ans:`MD = ${fmt(W.md)} ${u}`};
  let q2={q:tx('q2',{list:xs2.join(', ')}),steps:[`μ = ${xs2.reduce((a,b)=>a+b,0)} ÷ 5 = ${m2}`,`(x − μ)² = ${pat.map(d=>k*k*d*d).join(', ')}  →  Σ = ${20*k*k}`,`σ² = ${20*k*k} ÷ 5 = ${4*k*k},  σ = ${sd2}`],ans:`σ = ${sd2}`};
  const m1=pick([40,50,60]), s1=pick([8,10,12,15]), mm=pick([30,45,55]), s2=pick([5,9,14]), c1=s1/m1*100, c2=s2/mm*100, w=c1<=c2?'P':'Q';
  const q3={q:tx('q3',{m1,s1,m2:mm,s2}),steps:[tx('s3a'),`CV(P) = ${s1} ÷ ${m1} × 100 = ${fmt(c1)}%,  CV(Q) = ${s2} ÷ ${mm} × 100 = ${fmt(c2)}%`],ans:tx('a3',{w,cv:fmt(Math.min(c1,c2))})};
  const n4=pick([5,10,20]), mu4=pick([12,20,25,40]), sg4=pick([2,3,4,5]), sx=n4*mu4, sxx=n4*(sg4*sg4+mu4*mu4);
  let q4={q:tx('q4',{n:n4,sx,sxx}),steps:[tx('s4a'),`μ = ${sx} ÷ ${n4} = ${mu4},  σ² = ${sxx} ÷ ${n4} − ${mu4}² = ${sxx/n4} − ${mu4*mu4} = ${sg4*sg4}`,`σ = √${sg4*sg4} = ${sg4}`],ans:`σ² = ${sg4*sg4}, σ = ${sg4}`};
  if(r.mdm_){ // the same deviation patterns: Σ|d| = 8 for each, so MD = 8k ÷ 5
    q2={q:tx('q5',{list:xs2.join(', ')}),steps:[`μ = ${xs2.reduce((a,b)=>a+b,0)} ÷ 5 = ${m2}`,`|x − μ| = ${pat.map(d=>k*Math.abs(d)).join(', ')}  →  Σ = ${8*k}`,`MD = ${8*k} ÷ 5 = ${fmt(8*k/5)}`],ans:`MD = ${fmt(8*k/5)}`}; }
  if(r.fr){ // a frequency table: x = a, a + d, …, a + 4d
    const a6=pick([10,20,40,150]), d6=pick([2,5,10]), f6=pick([[1,2,4,2,1],[1,4,6,4,1],[2,3,10,3,2],[3,2,5,2,3],[1,3,2,3,1]]), x6=[0,1,2,3,4].map(i=>a6+i*d6), N6=f6.reduce((a,b)=>a+b,0), mu6=a6+2*d6;
    const s2=f6.reduce((a,f,i)=>a+f*(i-2)*(i-2),0)*d6*d6, sa=f6.reduce((a,f,i)=>a+f*Math.abs(i-2),0)*d6;
    q4=r.mdm_?{q:tx('q6m',{x:x6.join(', '),f:f6.join(', ')}),steps:[`N = ${N6},  μ = Σfx ÷ N = ${f6.reduce((a,f,i)=>a+f*x6[i],0)} ÷ ${N6} = ${mu6}`,`Σf|x − μ| = ${f6.map((f,i)=>f+' × '+Math.abs(x6[i]-mu6)).join(' + ')} = ${sa}`,`MD = ${sa} ÷ ${N6} = ${fmt(sa/N6)}`],ans:`MD = ${fmt(sa/N6)}`}
      :{q:tx('q6',{x:x6.join(', '),f:f6.join(', ')}),steps:[`N = ${N6},  μ = Σfx ÷ N = ${f6.reduce((a,f,i)=>a+f*x6[i],0)} ÷ ${N6} = ${mu6}`,`Σf(x − μ)² = ${f6.map((f,i)=>f+' × '+(x6[i]-mu6)*(x6[i]-mu6)).join(' + ')} = ${s2}`,`σ² = ${s2} ÷ ${N6} = ${fmt(s2/N6)},  σ = ${fmt(Math.sqrt(s2/N6))}`],ans:`σ² = ${fmt(s2/N6)}, σ = ${fmt(Math.sqrt(s2/N6))}`}; }
  return [cur,q2,q3,q4]; },
parse(q,nums,setP,x){ const vs=nums.filter(n=>n.kind==null||n.kind==='length'||n.kind==='angle'||n.kind==='mass'), KW=x.KW, md=x.has(q,KW.mdw||[]), fr=x.has(q,KW.frw||[]);
  if(md||fr) setP('m',MODES[(md?2:0)+(fr?1:0)],tx('und.m'+((md?2:0)+(fr?1:0))));
  if(fr&&vs.length>=10){ vs.slice(0,5).forEach((n,i)=>{ setP(K[i],n.v,null); n.kind='used'; }); vs.slice(5,10).forEach((n,i)=>{ setP(FK[i],n.v,i===4?'f = '+vs.slice(5,10).map(m=>fmt(m.v)).join(', '):null); n.kind='used'; });
    setP('x5',vs[4].v,'x = '+vs.slice(0,5).map(m=>fmt(m.v)).join(', ')); return; }
  if(vs.length>=5){ vs.slice(0,5).forEach((n,i)=>{ setP(K[i],n.v,i===4?'x = '+vs.slice(0,5).map(m=>fmt(m.v)).join(', '):null); n.kind='used'; }); }
  else if(vs.length>=2){ const v=vs.map(n=>n.v); for(let i=0;i<5;i++) setP(K[i],v[i%v.length],i===4?'x = '+K.map((k,j)=>fmt(v[j%v.length])).join(', '):null); vs.forEach(n=>n.kind='used'); } },
// prompts that must route here: [language, prompt, example id, expected slider values] (run in order by teachtopic.js)
tests:[
  ["en","batsman's scores 30, 40, 50, 60, 70 with frequencies 2, 3, 5, 3, 2: standard deviation from the frequency table","cricket",{"m":"σ = √(Σf(x − μ)² ÷ Σf)","x1":30,"x5":70,"f1":2,"f3":5,"f5":2}],
  ["en","mean deviation of exam marks 62, 75, 88, 70, 55","marks",{"m":"MD = Σ|x − μ| ÷ n","x1":62,"x5":55}],
  ["en","factory bolts: mean deviation from the frequency table","bolts",{"m":"MD = Σf|x − μ| ÷ Σf"}],
  ["es","bateador: puntos 30, 40, 50, 60, 70 con frecuencias 2, 3, 5, 3, 2, desviación típica","cricket",{"m":"σ = √(Σf(x − μ)² ÷ Σf)","x1":30,"f3":5}],
  ["es","desviación media de las notas del examen 60, 70, 80, 90, 100","marks",{"m":"MD = Σ|x − μ| ÷ n","x1":60,"x5":100}],
  ["es","tornillos de fábrica: desviación media de la tabla de frecuencias","bolts",{"m":"MD = Σf|x − μ| ÷ Σf"}],
  ["hi","बल्लेबाज़ के रन 30, 40, 50, 60, 70, बारंबारता 2, 3, 5, 3, 2, मानक विचलन","cricket",{"m":"σ = √(Σf(x − μ)² ÷ Σf)","x1":30,"f3":5}],
  ["hi","परीक्षा के अंक 62, 75, 88, 70, 55 का माध्य विचलन","marks",{"m":"MD = Σ|x − μ| ÷ n","x1":62,"x5":55}],
  ["hi","बोल्ट की बारंबारता सारणी से माध्य विचलन","bolts",{"m":"MD = Σf|x − μ| ÷ Σf"}],
  ["te","బ్యాట్స్‌మన్ పరుగులు 30, 40, 50, 60, 70, పౌనఃపున్యాలు 2, 3, 5, 3, 2, ప్రామాణిక విచలనం","cricket",{"m":"σ = √(Σf(x − μ)² ÷ Σf)","x1":30,"f3":5}],
  ["te","పరీక్ష మార్కులు 62, 75, 88, 70, 55 సగటు విచలనం","marks",{"m":"MD = Σ|x − μ| ÷ n","x1":62,"x5":55}],
  ["te","బోల్టుల పౌనఃపున్య పట్టిక నుండి సగటు విచలనం","bolts",{"m":"MD = Σf|x − μ| ÷ Σf"}],
  ["ta","மட்டையாளர் ஓட்டங்கள் 30, 40, 50, 60, 70, நிகழ்வெண்கள் 2, 3, 5, 3, 2, திட்ட விலக்கம்","cricket",{"m":"σ = √(Σf(x − μ)² ÷ Σf)","x1":30,"f3":5}],
  ["ta","தேர்வு மதிப்பெண்கள் 62, 75, 88, 70, 55 இன் சராசரி விலக்கம்","marks",{"m":"MD = Σ|x − μ| ÷ n","x1":62,"x5":55}],
  ["ta","போல்ட் நிகழ்வெண் அட்டவணையின் சராசரி விலக்கம்","bolts",{"m":"MD = Σf|x − μ| ÷ Σf"}],
  ["kn","ಬ್ಯಾಟ್ಸ್‌ಮನ್ ರನ್‌ಗಳು 30, 40, 50, 60, 70, ಆವೃತ್ತಿಗಳು 2, 3, 5, 3, 2, ಮಾನಕ ವಿಚಲನೆ","cricket",{"m":"σ = √(Σf(x − μ)² ÷ Σf)","x1":30,"f3":5}],
  ["kn","ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು 62, 75, 88, 70, 55 ರ ಸರಾಸರಿ ವಿಚಲನೆ","marks",{"m":"MD = Σ|x − μ| ÷ n","x1":62,"x5":55}],
  ["kn","ಬೋಲ್ಟ್ ಆವೃತ್ತಿ ಕೋಷ್ಟಕದಿಂದ ಸರಾಸರಿ ವಿಚಲನೆ","bolts",{"m":"MD = Σf|x − μ| ÷ Σf"}],
  ["en","which batsman is more consistent? scores 45, 52, 48, 50, 55: variance and standard deviation","cricket",{"x1":45,"x2":52,"x3":48,"x4":50,"x5":55}],
  ["en","variance of exam marks 62, 75, 88, 70, 55","marks",{"x1":62,"x2":75,"x3":88,"x4":70,"x5":55}],
  ["en","factory bolt lengths 49.8, 50.1, 50, 50.3, 49.8 mm: standard deviation and variance","bolts",{"x1":49.8,"x2":50.1,"x3":50,"x4":50.3,"x5":49.8}],
  ["en","daily temperatures 31, 33, 32, 34, 30 °C: how spread out? variance","weather",{"x1":31,"x5":30}],
  ["es","varianza y desviación típica de las notas del examen: 60, 70, 80, 90, 100","marks",{"x1":60,"x5":100}],
  ["hi","बल्लेबाज़ के रन 40, 50, 60, 50, 50 का प्रसरण और मानक विचलन","cricket",{"x1":40,"x3":60}],
  ["te","కర్మాగారం బోల్టుల పొడవులు 50, 51, 49, 50, 50 మి.మీ. విస్తృతి, ప్రామాణిక విచలనం","bolts",{"x2":51,"x3":49}],
  ["ta","தினசரி வெப்பநிலை 30, 32, 34, 36, 38 பரவற்படி","weather",{"x1":30,"x5":38}],
  ["kn","ಪರೀಕ್ಷೆಯ ಅಂಕಗಳು 55, 65, 75, 85, 95 ಪ್ರಸರಣ ಮತ್ತು ಮಾನಕ ವಿಚಲನೆ","marks",{"x1":55,"x5":95}]
],
i18n:{
 en:{
   "sw.val_cricket":"{x} runs","sw.val_marks":"{x} marks","sw.val_bolts":"{x} mm","sw.val_weather":"{x} °C","sw.A_cricket":"Batsman A","sw.B_cricket":"Batsman B","sw.A_marks":"Section A","sw.B_marks":"Section B","sw.A_bolts":"Machine A","sw.B_bolts":"Machine B","sw.A_weather":"A coastal city","sw.B_weather":"A desert city","sw.what_cricket":"scores (runs)","sw.what_marks":"marks","sw.what_bolts":"bolt lengths (mm, millimetres)","sw.what_weather":"temperatures (°C)","sw.freq":"{A}'s {w}, with how many times each happened: {l}.","sw.item1":"{v} ({n} time)","sw.itemN":"{v} ({n} times)","sw.ex_cricket":"{A} scored {l} runs in five innings.","sw.ex_marks":"{A}'s five test marks are {l}.","sw.ex_bolts":"{A} made bolts that measure {l} mm (millimetres).","sw.ex_weather":"{A} had temperatures of {l} °C over five days.","sw.ideaSd":"The <b>mean</b> (average) is the centre. The <b>standard deviation</b> is the usual distance of the values from the mean: small means steady, big means spread out.","sw.ideaMd":"The <b>mean</b> (average) is the centre. The <b>mean deviation</b> is the average distance of the values from it, ignoring minus signs.","sw.k0a":"Mean: {s} ÷ 5 {q} {mu}. Distances from it: {d}. They always add to 0, so we square them.","sw.k0b":"Average of the squares: {ss} ÷ 5 {qv} {v}. Its square root (the number that times itself gives it): standard deviation {qs} <b>{sd}</b>.","sw.k1a":"Total count N = {N}. Mean: each value × its count, added = {s}; ÷ {N} {q} {mu}.","sw.k1b":"Square each distance from the mean, × its count, add: {s}; ÷ {N} {qv} {v}. Square root: standard deviation {qs} <b>{sd}</b>.","sw.k2a":"Mean: {mu}. Distances from it, without minus signs: {d}.","sw.k2aAbout":"Mean: about {mu}. Distances from it, without minus signs: {d}.","sw.k2b":"Average distance: {s} ÷ 5 {q} <b>{md}</b>.","sw.k3a":"Total count N = {N}. Mean {q} {mu}. Each distance from the mean (no minus signs) × its count, added: {s}.","sw.k3b":"Average distance: {s} ÷ {N} {q} <b>{md}</b>.","sw.cmpSd":"{B} has mean {mu} and standard deviation {o}.","sw.cmpMd":"{B} has mean {mu} and mean deviation {o}.","sw.same":"Both are equally steady.","sw.steady":"{X} is <b>steadier</b>.","sw.trySd":"Try it: set all five values the same. The standard deviation drops to 0: no spread at all.","sw.tryMd":"Try it: set all five values the same. The mean deviation drops to 0: no spread at all.",
  "name":"Variance & Standard Deviation",
  "fsub":"μ = Σx ÷ n; variance σ² = Σ(x − μ)² ÷ n; standard deviation σ = √σ²; coefficient of variation CV = σ ÷ μ × 100%",
  "idea":"The mean tells you the centre; the standard deviation tells you how far the values usually sit from it. Square each deviation, average the squares (the variance), then take the square root.",
  "p.x1":"x₁","p.x2":"x₂","p.x3":"x₃","p.x4":"x₄","p.x5":"x₅",
  "ex.cricket":"🏏 Two batsmen's consistency","ex.marks":"📝 Spread of exam marks","ex.bolts":"🔩 Factory bolt lengths","ex.weather":"🌡️ Daily temperatures in two cities",
  "cricket.u":"runs","cricket.A":"batsman A","cricket.B":"batsman B","marks.u":"marks","marks.A":"section A","marks.B":"section B",
  "bolts.u":"mm","bolts.A":"machine A","bolts.B":"machine B","weather.u":"°C","weather.A":"coastal city","weather.B":"desert city",
  "v.mu":"mean μ","v.var":"variance σ²","v.sd":"standard deviation σ","v.cv":"coefficient of variation","v.s2":"sample variance s² (÷ (n − 1))","v.rng":"range",
  "t1":"Mean μ = {sum} ÷ 5 = {mu} {u}. The deviations x − μ are {devs}: they always add up to 0, so we square them.",
  "t2":"Variance σ² = (sum of the squares) ÷ n = {ss} ÷ 5 = {v}, and σ = √{v} = {sd} {u}, back in the data's own unit. (For a sample, divide by n − 1: s² = {s2}.)",
  "t3":"Ask: {A} has μ = {mu}, σ = {sd}; {B} has μ = {mu2}, σ = {sd2}. Which is more consistent? (The one with the smaller CV = σ ÷ μ × 100: {cv}% against {cv2}%.)",
  "t4.cricket":"Selectors look at consistency as well as the average: a small σ means the batsman scores near the average in almost every innings.",
  "t4.marks":"A teacher reads σ to see whether the whole class understood (small σ) or the class is split into high and low scorers (large σ).",
  "t4.bolts":"Factories keep σ of bolt lengths tiny: if σ grows, bolts stop fitting their nuts. Quality charts watch the band μ ± 3σ.",
  "t4.weather":"Two cities can share a mean temperature but have very different σ: a coastal city stays mild, a desert city swings from cool nights to hot days.",
  "q1":"On the board: {list} {u}. Find the mean, the variance and the standard deviation.",
  "s1b":"Squares of the deviations: {sq}; their sum is {ss}.",
  "q2":"Five friends scored {list} in a quiz. Find the standard deviation.",
  "q3":"Batsman P averages {m1} runs with σ = {s1}; batsman Q averages {m2} runs with σ = {s2}. Who is more consistent?",
  "s3a":"Compare the coefficients of variation CV = σ ÷ μ × 100: the smaller CV is more consistent.",
  "a3":"{w} is more consistent (CV = {cv}%)",
  "q4":"{n} readings of a sensor have Σx = {sx} and Σx² = {sxx}. Find the variance and the standard deviation.",
  "s4a":"Shortcut: σ² = Σx² ÷ n − μ², with μ = Σx ÷ n.",
  "c.sq":"squares of the deviations","c.avg":"average square = σ²",
  "p.m":"measure","p.f1":"f₁","p.f2":"f₂","p.f3":"f₃","p.f4":"f₄","p.f5":"f₅","v.tab":"table: x × f","v.md":"mean deviation about the mean","v.med":"median M","v.mdm":"mean deviation about the median","t5":"Another measure: the mean deviation Σ|x − μ| ÷ n = {md} {u}. It uses the distances without squaring them; pick it in the list.","t1f":"Frequency table: the values {list} occur {flist} times, so N = Σf = {N}. Mean μ = Σfx ÷ N = {sfx} ÷ {N} = {mu} {u}.","t2f":"Variance σ² = Σf(x − μ)² ÷ N = {sfd} ÷ {N} = {v}, so σ = {sd} {u}. For a grouped (continuous) table, use each class's mid-point as x.","t1m":"Mean μ = {mu} {u}. The distances |x − μ| are {devs}; their mean is the mean deviation MD = {s} ÷ {n} = {md} {u}.","t2m":"About the median M = {M} {u}: MD(M) = {mdm} {u}. The mean deviation about the median is never larger than about the mean.","t1mf":"With frequencies {flist} (N = {N}): μ = {mu} {u}, and MD = Σf|x − μ| ÷ N = {s} ÷ {N} = {md} {u}.","t2mf":"Median of the table M = {M} {u} (where the running total of f first reaches N ÷ 2); MD about the median = {mdm} {u}.","t5m":"Why not just average x − μ? The signed deviations always add to 0, so we drop the signs (mean deviation) or square them (variance).","c.abs":"distances |x − μ|","q1f":"On the board: values {list} {u} with frequencies {flist}. Find the mean, the variance and the standard deviation.","q1m":"On the board: {list} {u}. Find the mean deviation about the mean and about the median.","q1mf":"On the board: values {list} {u} with frequencies {flist}. Find the mean deviation about the mean.","q5":"Five friends scored {list} in a quiz. Find the mean deviation about the mean.","q6":"Find the variance and the standard deviation of this table: x = {x}, f = {f}.","q6m":"Find the mean deviation about the mean of this table: x = {x}, f = {f}.","und.m1":"σ from a frequency table","und.m2":"mean deviation","und.m3":"mean deviation from a frequency table"
 },
 es:{
   "sw.val_cricket":"{x} carreras","sw.val_marks":"{x} puntos","sw.val_bolts":"{x} mm","sw.val_weather":"{x} °C","sw.A_cricket":"Bateador A","sw.B_cricket":"Bateador B","sw.A_marks":"Grupo A","sw.B_marks":"Grupo B","sw.A_bolts":"Máquina A","sw.B_bolts":"Máquina B","sw.A_weather":"Ciudad costera","sw.B_weather":"Ciudad del desierto","sw.what_cricket":"puntuaciones (carreras)","sw.what_marks":"notas","sw.what_bolts":"longitudes de tornillo (mm, milímetros)","sw.what_weather":"temperaturas (°C)","sw.freq":"{w} de {A}, con cuántas veces ocurrió cada una: {l}.","sw.item1":"{v} ({n} vez)","sw.itemN":"{v} ({n} veces)","sw.ex_cricket":"{A} hizo {l} carreras en cinco entradas.","sw.ex_marks":"Las cinco notas de examen de {A} son {l}.","sw.ex_bolts":"{A} fabricó tornillos que miden {l} mm (milímetros).","sw.ex_weather":"{A} tuvo temperaturas de {l} °C durante cinco días.","sw.ideaSd":"La <b>media</b> (promedio) es el centro. La <b>desviación típica</b> es la distancia habitual de los valores a la media: pequeña significa constante, grande significa disperso.","sw.ideaMd":"La <b>media</b> (promedio) es el centro. La <b>desviación media</b> es la distancia promedio de los valores a ella, sin tener en cuenta los signos menos.","sw.k0a":"Media: {s} ÷ 5 {q} {mu}. Distancias a ella: {d}. Siempre suman 0, así que las elevamos al cuadrado.","sw.k0b":"Promedio de los cuadrados: {ss} ÷ 5 {qv} {v}. Su raíz cuadrada (el número que multiplicado por sí mismo lo da): desviación típica {qs} <b>{sd}</b>.","sw.k1a":"Recuento total N = {N}. Media: cada valor × su frecuencia, sumados = {s}; ÷ {N} {q} {mu}.","sw.k1b":"Eleva al cuadrado cada distancia a la media, × su frecuencia, y suma: {s}; ÷ {N} {qv} {v}. Raíz cuadrada: desviación típica {qs} <b>{sd}</b>.","sw.k2a":"Media: {mu}. Distancias a ella, sin signos menos: {d}.","sw.k2aAbout":"Media: unos {mu}. Distancias a ella, sin signos menos: {d}.","sw.k2b":"Distancia media: {s} ÷ 5 {q} <b>{md}</b>.","sw.k3a":"Recuento total N = {N}. Media {q} {mu}. Cada distancia a la media (sin signos menos) × su frecuencia, sumadas: {s}.","sw.k3b":"Distancia media: {s} ÷ {N} {q} <b>{md}</b>.","sw.cmpSd":"{B} tiene media {mu} y desviación típica {o}.","sw.cmpMd":"{B} tiene media {mu} y desviación media {o}.","sw.same":"Los dos son igual de constantes.","sw.steady":"{X} es <b>más constante</b>.","sw.trySd":"Pruébalo: pon los cinco valores iguales. La desviación típica baja a 0: nada de dispersión.","sw.tryMd":"Pruébalo: pon los cinco valores iguales. La desviación media baja a 0: nada de dispersión.",
  "name":"Varianza y desviación típica",
  "fsub":"μ = Σx ÷ n; varianza σ² = Σ(x − μ)² ÷ n; desviación típica σ = √σ²; coeficiente de variación CV = σ ÷ μ × 100%",
  "idea":"La media dice dónde está el centro; la desviación típica dice cuánto se alejan normalmente los valores de él. Eleva al cuadrado cada desviación, promedia los cuadrados (la varianza) y saca la raíz cuadrada.",
  "p.x1":"x₁","p.x2":"x₂","p.x3":"x₃","p.x4":"x₄","p.x5":"x₅",
  "ex.cricket":"🏏 Regularidad de dos bateadores","ex.marks":"📝 Dispersión de las notas de un examen","ex.bolts":"🔩 Longitud de tornillos en una fábrica","ex.weather":"🌡️ Temperaturas diarias en dos ciudades",
  "cricket.u":"carreras","cricket.A":"bateador A","cricket.B":"bateador B","marks.u":"puntos","marks.A":"grupo A","marks.B":"grupo B",
  "bolts.u":"mm","bolts.A":"máquina A","bolts.B":"máquina B","weather.u":"°C","weather.A":"ciudad costera","weather.B":"ciudad del desierto",
  "v.mu":"media μ","v.var":"varianza σ²","v.sd":"desviación típica σ","v.cv":"coeficiente de variación","v.s2":"varianza muestral s² (÷ (n − 1))","v.rng":"rango",
  "t1":"Media μ = {sum} ÷ 5 = {mu} {u}. Las desviaciones x − μ son {devs}: siempre suman 0, por eso las elevamos al cuadrado.",
  "t2":"Varianza σ² = (suma de los cuadrados) ÷ n = {ss} ÷ 5 = {v}, y σ = √{v} = {sd} {u}, otra vez en la unidad de los datos. (Para una muestra, divide entre n − 1: s² = {s2}.)",
  "t3":"Pregunta: {A} tiene μ = {mu}, σ = {sd}; {B} tiene μ = {mu2}, σ = {sd2}. ¿Cuál es más regular? (El de menor CV = σ ÷ μ × 100: {cv}% frente a {cv2}%.)",
  "t4.cricket":"Los seleccionadores miran la regularidad además de la media: una σ pequeña significa que el bateador anota cerca de su media casi siempre.",
  "t4.marks":"Un docente mira σ para saber si toda la clase entendió (σ pequeña) o si está dividida entre notas altas y bajas (σ grande).",
  "t4.bolts":"Las fábricas mantienen muy pequeña la σ de la longitud de los tornillos: si crece, dejan de encajar en sus tuercas. Los gráficos de calidad vigilan la banda μ ± 3σ.",
  "t4.weather":"Dos ciudades pueden tener la misma temperatura media y σ muy distintas: una ciudad costera es templada, una del desierto pasa de noches frías a días calurosos.",
  "q1":"En la pizarra: {list} {u}. Halla la media, la varianza y la desviación típica.",
  "s1b":"Cuadrados de las desviaciones: {sq}; su suma es {ss}.",
  "q2":"Cinco amigos sacaron {list} en un concurso de preguntas. Halla la desviación típica.",
  "q3":"El bateador P promedia {m1} carreras con σ = {s1}; el bateador Q promedia {m2} carreras con σ = {s2}. ¿Quién es más regular?",
  "s3a":"Compara los coeficientes de variación CV = σ ÷ μ × 100: el menor CV es el más regular.",
  "a3":"{w} es más regular (CV = {cv}%)",
  "q4":"{n} lecturas de un sensor tienen Σx = {sx} y Σx² = {sxx}. Halla la varianza y la desviación típica.",
  "s4a":"Atajo: σ² = Σx² ÷ n − μ², con μ = Σx ÷ n.",
  "c.sq":"cuadrados de las desviaciones","c.avg":"cuadrado medio = σ²",
  "p.m":"medida","p.f1":"f₁","p.f2":"f₂","p.f3":"f₃","p.f4":"f₄","p.f5":"f₅","v.tab":"tabla: x × f","v.md":"desviación media respecto a la media","v.med":"mediana M","v.mdm":"desviación media respecto a la mediana","t5":"Otra medida: la desviación media Σ|x − μ| ÷ n = {md} {u}. Usa las distancias sin elevarlas al cuadrado; elígela en la lista.","t1f":"Tabla de frecuencias: los valores {list} aparecen {flist} veces, así que N = Σf = {N}. Media μ = Σfx ÷ N = {sfx} ÷ {N} = {mu} {u}.","t2f":"Varianza σ² = Σf(x − μ)² ÷ N = {sfd} ÷ {N} = {v}, así que σ = {sd} {u}. En una tabla agrupada (continua), usa la marca de clase de cada intervalo como x.","t1m":"Media μ = {mu} {u}. Las distancias |x − μ| son {devs}; su media es la desviación media DM = {s} ÷ {n} = {md} {u}.","t2m":"Respecto a la mediana M = {M} {u}: DM(M) = {mdm} {u}. La desviación media respecto a la mediana nunca es mayor que respecto a la media.","t1mf":"Con frecuencias {flist} (N = {N}): μ = {mu} {u}, y DM = Σf|x − μ| ÷ N = {s} ÷ {N} = {md} {u}.","t2mf":"Mediana de la tabla M = {M} {u} (donde la frecuencia acumulada alcanza N ÷ 2); desviación media respecto a la mediana = {mdm} {u}.","t5m":"¿Por qué no promediar x − μ sin más? Las desviaciones con signo siempre suman 0; por eso quitamos el signo (desviación media) o las elevamos al cuadrado (varianza).","c.abs":"distancias |x − μ|","q1f":"En la pizarra: valores {list} {u} con frecuencias {flist}. Halla la media, la varianza y la desviación típica.","q1m":"En la pizarra: {list} {u}. Halla la desviación media respecto a la media y respecto a la mediana.","q1mf":"En la pizarra: valores {list} {u} con frecuencias {flist}. Halla la desviación media respecto a la media.","q5":"Cinco amigos sacaron {list} en un concurso. Halla la desviación media respecto a la media.","q6":"Halla la varianza y la desviación típica de esta tabla: x = {x}, f = {f}.","q6m":"Halla la desviación media respecto a la media de esta tabla: x = {x}, f = {f}.","und.m1":"σ de una tabla de frecuencias","und.m2":"desviación media","und.m3":"desviación media de una tabla de frecuencias"
 },
 hi:{
   "sw.val_cricket":"{x} रन","sw.val_marks":"{x} अंक","sw.val_bolts":"{x} mm","sw.val_weather":"{x} °C","sw.A_cricket":"बल्लेबाज़ A","sw.B_cricket":"बल्लेबाज़ B","sw.A_marks":"वर्ग A","sw.B_marks":"वर्ग B","sw.A_bolts":"मशीन A","sw.B_bolts":"मशीन B","sw.A_weather":"एक तटीय शहर","sw.B_weather":"एक रेगिस्तानी शहर","sw.what_cricket":"स्कोर (रन)","sw.what_marks":"अंक","sw.what_bolts":"बोल्ट की लंबाइयाँ (mm, मिलीमीटर)","sw.what_weather":"तापमान (°C)","sw.freq":"{A}: {w}, और हर एक कितनी बार आया: {l}।","sw.item1":"{v} ({n} बार)","sw.itemN":"{v} ({n} बार)","sw.ex_cricket":"{A} ने पाँच पारियों में {l} रन बनाए।","sw.ex_marks":"{A} के पाँच परीक्षा अंक हैं {l}।","sw.ex_bolts":"{A} ने ऐसे बोल्ट बनाए जिनकी माप {l} mm (मिलीमीटर) है।","sw.ex_weather":"{A} में पाँच दिनों में तापमान {l} °C रहा।","sw.ideaSd":"<b>माध्य</b> (औसत) केंद्र है। <b>मानक विचलन</b> मानों की माध्य से सामान्य दूरी है: छोटा मतलब स्थिर, बड़ा मतलब बिखरा हुआ।","sw.ideaMd":"<b>माध्य</b> (औसत) केंद्र है। <b>माध्य विचलन</b> मानों की उससे औसत दूरी है, ऋण चिह्नों को छोड़कर।","sw.k0a":"माध्य: {s} ÷ 5 {q} {mu}। उससे दूरियाँ: {d}। इनका योग हमेशा 0 होता है, इसलिए हम इनका वर्ग करते हैं।","sw.k0b":"वर्गों का औसत: {ss} ÷ 5 {qv} {v}। उसका वर्गमूल (वह संख्या जिसे उसी से गुणा करने पर यह मिले): मानक विचलन {qs} <b>{sd}</b>।","sw.k1a":"कुल गिनती N = {N}। माध्य: हर मान × उसकी गिनती, जोड़कर = {s}; ÷ {N} {q} {mu}।","sw.k1b":"माध्य से हर दूरी का वर्ग करो, × उसकी गिनती, जोड़ो: {s}; ÷ {N} {qv} {v}। वर्गमूल: मानक विचलन {qs} <b>{sd}</b>।","sw.k2a":"माध्य: {mu}। उससे दूरियाँ, ऋण चिह्नों के बिना: {d}।","sw.k2aAbout":"माध्य: लगभग {mu}। उससे दूरियाँ, ऋण चिह्नों के बिना: {d}।","sw.k2b":"औसत दूरी: {s} ÷ 5 {q} <b>{md}</b>।","sw.k3a":"कुल गिनती N = {N}। माध्य {q} {mu}। माध्य से हर दूरी (ऋण चिह्न के बिना) × उसकी गिनती, जोड़कर: {s}।","sw.k3b":"औसत दूरी: {s} ÷ {N} {q} <b>{md}</b>।","sw.cmpSd":"{B}: माध्य {mu} और मानक विचलन {o}।","sw.cmpMd":"{B}: माध्य {mu} और माध्य विचलन {o}।","sw.same":"दोनों बराबर स्थिर हैं।","sw.steady":"{X} <b>ज़्यादा स्थिर</b> है।","sw.trySd":"करके देखो: पाँचों मान बराबर करो। मानक विचलन 0 हो जाता है: बिल्कुल कोई बिखराव नहीं।","sw.tryMd":"करके देखो: पाँचों मान बराबर करो। माध्य विचलन 0 हो जाता है: बिल्कुल कोई बिखराव नहीं।",
  "name":"प्रसरण और मानक विचलन",
  "fsub":"μ = Σx ÷ n; प्रसरण σ² = Σ(x − μ)² ÷ n; मानक विचलन σ = √σ²; विचरण गुणांक = σ ÷ μ × 100%",
  "idea":"माध्य केंद्र बताता है; मानक विचलन बताता है कि मान आमतौर पर उससे कितनी दूर रहते हैं। हर विचलन का वर्ग कीजिए, वर्गों का औसत लीजिए (प्रसरण), फिर वर्गमूल लीजिए।",
  "p.x1":"x₁","p.x2":"x₂","p.x3":"x₃","p.x4":"x₄","p.x5":"x₅",
  "ex.cricket":"🏏 दो बल्लेबाज़ों की स्थिरता","ex.marks":"📝 परीक्षा अंकों का फैलाव","ex.bolts":"🔩 कारखाने में बोल्ट की लंबाई","ex.weather":"🌡️ दो शहरों का दैनिक तापमान",
  "cricket.u":"रन","cricket.A":"बल्लेबाज़ A","cricket.B":"बल्लेबाज़ B","marks.u":"अंक","marks.A":"वर्ग A","marks.B":"वर्ग B",
  "bolts.u":"mm","bolts.A":"मशीन A","bolts.B":"मशीन B","weather.u":"°C","weather.A":"तटीय शहर","weather.B":"रेगिस्तानी शहर",
  "v.mu":"माध्य μ","v.var":"प्रसरण σ²","v.sd":"मानक विचलन σ","v.cv":"विचरण गुणांक","v.s2":"प्रतिदर्श प्रसरण s² (÷ (n − 1))","v.rng":"परिसर",
  "t1":"माध्य μ = {sum} ÷ 5 = {mu} {u}। विचलन x − μ हैं {devs}: इनका योग हमेशा 0 होता है, इसलिए हम इनका वर्ग करते हैं।",
  "t2":"प्रसरण σ² = (वर्गों का योग) ÷ n = {ss} ÷ 5 = {v}, और σ = √{v} = {sd} {u}, फिर से आँकड़ों की अपनी इकाई में। (प्रतिदर्श के लिए n − 1 से भाग दें: s² = {s2}।)",
  "t3":"पूछिए: {A} का μ = {mu}, σ = {sd}; {B} का μ = {mu2}, σ = {sd2}। कौन अधिक स्थिर है? (जिसका विचरण गुणांक σ ÷ μ × 100 कम है: {cv}% और {cv2}%।)",
  "t4.cricket":"चयनकर्ता औसत के साथ स्थिरता भी देखते हैं: छोटा σ यानी बल्लेबाज़ लगभग हर पारी में औसत के आसपास रन बनाता है।",
  "t4.marks":"शिक्षक σ देखकर जानते हैं कि पूरी कक्षा समझी (छोटा σ) या कक्षा ऊँचे और नीचे अंकों में बँटी है (बड़ा σ)।",
  "t4.bolts":"कारखाने बोल्ट की लंबाई का σ बहुत छोटा रखते हैं: σ बढ़े तो बोल्ट नट में ठीक नहीं बैठते। गुणवत्ता चार्ट μ ± 3σ की पट्टी पर नज़र रखते हैं।",
  "t4.weather":"दो शहरों का औसत तापमान एक जैसा हो सकता है पर σ बहुत अलग: तटीय शहर सम रहता है, रेगिस्तानी शहर ठंडी रातों से गर्म दिनों तक झूलता है।",
  "q1":"बोर्ड पर: {list} {u}। माध्य, प्रसरण और मानक विचलन ज्ञात कीजिए।",
  "s1b":"विचलनों के वर्ग: {sq}; इनका योग {ss} है।",
  "q2":"पाँच मित्रों ने एक प्रश्नोत्तरी में {list} अंक पाए। मानक विचलन ज्ञात कीजिए।",
  "q3":"बल्लेबाज़ P का औसत {m1} रन, σ = {s1}; बल्लेबाज़ Q का औसत {m2} रन, σ = {s2}। कौन अधिक स्थिर है?",
  "s3a":"विचरण गुणांक σ ÷ μ × 100 की तुलना करें: जिसका कम है, वह अधिक स्थिर है।",
  "a3":"{w} अधिक स्थिर है (गुणांक = {cv}%)",
  "q4":"एक संवेदक की {n} पाठ्यांकों में Σx = {sx} और Σx² = {sxx} है। प्रसरण और मानक विचलन ज्ञात कीजिए।",
  "s4a":"लघु विधि: σ² = Σx² ÷ n − μ², जहाँ μ = Σx ÷ n।",
  "c.sq":"विचलनों के वर्ग","c.avg":"औसत वर्ग = σ²",
  "p.m":"माप","p.f1":"f₁","p.f2":"f₂","p.f3":"f₃","p.f4":"f₄","p.f5":"f₅","v.tab":"सारणी: x × f","v.md":"माध्य के सापेक्ष माध्य विचलन","v.med":"माध्यिका M","v.mdm":"माध्यिका के सापेक्ष माध्य विचलन","t5":"एक और माप: माध्य विचलन Σ|x − μ| ÷ n = {md} {u}। इसमें दूरियों का वर्ग नहीं किया जाता; इसे सूची से चुनिए।","t1f":"बारंबारता सारणी: मान {list} क्रमशः {flist} बार आते हैं, इसलिए N = Σf = {N}। माध्य μ = Σfx ÷ N = {sfx} ÷ {N} = {mu} {u}।","t2f":"प्रसरण σ² = Σf(x − μ)² ÷ N = {sfd} ÷ {N} = {v}, इसलिए σ = {sd} {u}। वर्गीकृत (सतत) सारणी में हर वर्ग का मध्य-बिंदु x लीजिए।","t1m":"माध्य μ = {mu} {u}। दूरियाँ |x − μ| हैं {devs}; इनका माध्य ही माध्य विचलन है: {s} ÷ {n} = {md} {u}।","t2m":"माध्यिका M = {M} {u} के सापेक्ष: माध्य विचलन = {mdm} {u}। माध्यिका के सापेक्ष माध्य विचलन, माध्य के सापेक्ष से कभी अधिक नहीं होता।","t1mf":"बारंबारताएँ {flist} (N = {N}): μ = {mu} {u}, और माध्य विचलन = Σf|x − μ| ÷ N = {s} ÷ {N} = {md} {u}।","t2mf":"सारणी की माध्यिका M = {M} {u} (जहाँ संचयी बारंबारता पहली बार N ÷ 2 तक पहुँचती है); माध्यिका के सापेक्ष माध्य विचलन = {mdm} {u}।","t5m":"सीधे x − μ का औसत क्यों नहीं? चिह्न सहित विचलनों का योग हमेशा 0 होता है; इसलिए चिह्न हटाते हैं (माध्य विचलन) या वर्ग करते हैं (प्रसरण)।","c.abs":"दूरियाँ |x − μ|","q1f":"बोर्ड पर: मान {list} {u}, बारंबारताएँ {flist}। माध्य, प्रसरण और मानक विचलन ज्ञात कीजिए।","q1m":"बोर्ड पर: {list} {u}। माध्य और माध्यिका के सापेक्ष माध्य विचलन ज्ञात कीजिए।","q1mf":"बोर्ड पर: मान {list} {u}, बारंबारताएँ {flist}। माध्य के सापेक्ष माध्य विचलन ज्ञात कीजिए।","q5":"पाँच मित्रों ने एक प्रश्नोत्तरी में {list} अंक पाए। माध्य के सापेक्ष माध्य विचलन ज्ञात कीजिए।","q6":"इस सारणी का प्रसरण और मानक विचलन ज्ञात कीजिए: x = {x}, f = {f}।","q6m":"इस सारणी का माध्य के सापेक्ष माध्य विचलन ज्ञात कीजिए: x = {x}, f = {f}।","und.m1":"बारंबारता सारणी से σ","und.m2":"माध्य विचलन","und.m3":"बारंबारता सारणी से माध्य विचलन"
 },
 te:{
   "sw.val_cricket":"{x} పరుగులు","sw.val_marks":"{x} మార్కులు","sw.val_bolts":"{x} mm","sw.val_weather":"{x} °C","sw.A_cricket":"బ్యాట్స్‌మన్ A","sw.B_cricket":"బ్యాట్స్‌మన్ B","sw.A_marks":"సెక్షన్ A","sw.B_marks":"సెక్షన్ B","sw.A_bolts":"యంత్రం A","sw.B_bolts":"యంత్రం B","sw.A_weather":"ఒక తీర నగరం","sw.B_weather":"ఒక ఎడారి నగరం","sw.what_cricket":"స్కోర్లు (పరుగులు)","sw.what_marks":"మార్కులు","sw.what_bolts":"బోల్టుల పొడవులు (mm, మిల్లీమీటర్లు)","sw.what_weather":"ఉష్ణోగ్రతలు (°C)","sw.freq":"{A}: {w}, ప్రతిదీ ఎన్నిసార్లు వచ్చిందో: {l}.","sw.item1":"{v} ({n} సారి)","sw.itemN":"{v} ({n} సార్లు)","sw.ex_cricket":"{A} ఐదు ఇన్నింగ్స్‌లో {l} పరుగులు చేశాడు.","sw.ex_marks":"{A} ఐదు పరీక్ష మార్కులు: {l}.","sw.ex_bolts":"{A} తయారుచేసిన బోల్టుల కొలతలు {l} mm (మిల్లీమీటర్లు).","sw.ex_weather":"{A} లో ఐదు రోజుల్లో ఉష్ణోగ్రతలు {l} °C.","sw.ideaSd":"<b>సగటు</b> కేంద్రం. <b>ప్రామాణిక విచలనం</b> అంటే విలువలు సగటు నుంచి సాధారణంగా ఉండే దూరం: చిన్నదైతే స్థిరం, పెద్దదైతే చెదిరి ఉన్నాయి.","sw.ideaMd":"<b>సగటు</b> కేంద్రం. <b>సగటు విచలనం</b> అంటే రుణ గుర్తులను పట్టించుకోకుండా విలువలు దాని నుంచి ఉండే సగటు దూరం.","sw.k0a":"సగటు: {s} ÷ 5 {q} {mu}. దాని నుంచి దూరాలు: {d}. వాటి మొత్తం ఎప్పుడూ 0, కాబట్టి వాటిని వర్గం చేస్తాం.","sw.k0b":"వర్గాల సగటు: {ss} ÷ 5 {qv} {v}. దాని వర్గమూలం (తనతో తాను గుణిస్తే దీన్ని ఇచ్చే సంఖ్య): ప్రామాణిక విచలనం {qs} <b>{sd}</b>.","sw.k1a":"మొత్తం లెక్క N = {N}. సగటు: ప్రతి విలువ × దాని లెక్క, కలిపితే = {s}; ÷ {N} {q} {mu}.","sw.k1b":"సగటు నుంచి ప్రతి దూరాన్ని వర్గం చేసి, × దాని లెక్క, కలుపు: {s}; ÷ {N} {qv} {v}. వర్గమూలం: ప్రామాణిక విచలనం {qs} <b>{sd}</b>.","sw.k2a":"సగటు: {mu}. దాని నుంచి దూరాలు, రుణ గుర్తులు లేకుండా: {d}.","sw.k2aAbout":"సగటు: సుమారు {mu}. దాని నుంచి దూరాలు, రుణ గుర్తులు లేకుండా: {d}.","sw.k2b":"సగటు దూరం: {s} ÷ 5 {q} <b>{md}</b>.","sw.k3a":"మొత్తం లెక్క N = {N}. సగటు {q} {mu}. సగటు నుంచి ప్రతి దూరం (రుణ గుర్తులు లేకుండా) × దాని లెక్క, కలిపితే: {s}.","sw.k3b":"సగటు దూరం: {s} ÷ {N} {q} <b>{md}</b>.","sw.cmpSd":"{B}: సగటు {mu}, ప్రామాణిక విచలనం {o}.","sw.cmpMd":"{B}: సగటు {mu}, సగటు విచలనం {o}.","sw.same":"రెండూ సమానంగా స్థిరంగా ఉన్నాయి.","sw.steady":"{X} <b>ఎక్కువ స్థిరంగా</b> ఉంది.","sw.trySd":"ప్రయత్నించు: ఐదు విలువలనూ సమానం చేయి. ప్రామాణిక విచలనం 0 కి పడిపోతుంది: అసలు విస్తరణ లేదు.","sw.tryMd":"ప్రయత్నించు: ఐదు విలువలనూ సమానం చేయి. సగటు విచలనం 0 కి పడిపోతుంది: అసలు విస్తరణ లేదు.",
  "name":"విస్తృతి, ప్రామాణిక విచలనం",
  "fsub":"μ = Σx ÷ n; విస్తృతి σ² = Σ(x − μ)² ÷ n; ప్రామాణిక విచలనం σ = √σ²; విచలన గుణకం = σ ÷ μ × 100%",
  "idea":"సగటు కేంద్రాన్ని చెబుతుంది; ప్రామాణిక విచలనం విలువలు సాధారణంగా దాని నుండి ఎంత దూరంలో ఉంటాయో చెబుతుంది. ప్రతి విచలనాన్ని వర్గం చేసి, వర్గాల సగటు (విస్తృతి) తీసుకొని, వర్గమూలం తీసుకోండి.",
  "p.x1":"x₁","p.x2":"x₂","p.x3":"x₃","p.x4":"x₄","p.x5":"x₅",
  "ex.cricket":"🏏 ఇద్దరు బ్యాట్స్‌మెన్ల నిలకడ","ex.marks":"📝 పరీక్ష మార్కుల వ్యాప్తి","ex.bolts":"🔩 కర్మాగారంలో బోల్టుల పొడవులు","ex.weather":"🌡️ రెండు నగరాల రోజువారీ ఉష్ణోగ్రతలు",
  "cricket.u":"పరుగులు","cricket.A":"బ్యాట్స్‌మన్ A","cricket.B":"బ్యాట్స్‌మన్ B","marks.u":"మార్కులు","marks.A":"సెక్షన్ A","marks.B":"సెక్షన్ B",
  "bolts.u":"mm","bolts.A":"యంత్రం A","bolts.B":"యంత్రం B","weather.u":"°C","weather.A":"తీర నగరం","weather.B":"ఎడారి నగరం",
  "v.mu":"సగటు μ","v.var":"విస్తృతి σ²","v.sd":"ప్రామాణిక విచలనం σ","v.cv":"విచలన గుణకం","v.s2":"నమూనా విస్తృతి s² (÷ (n − 1))","v.rng":"వ్యాప్తి",
  "t1":"సగటు μ = {sum} ÷ 5 = {mu} {u}. విచలనాలు x − μ: {devs}. వీటి మొత్తం ఎప్పుడూ 0, అందుకే వీటిని వర్గం చేస్తాం.",
  "t2":"విస్తృతి σ² = (వర్గాల మొత్తం) ÷ n = {ss} ÷ 5 = {v}, σ = √{v} = {sd} {u}, మళ్లీ దత్తాంశపు సొంత ప్రమాణంలో. (నమూనాకు n − 1 తో భాగించండి: s² = {s2}.)",
  "t3":"అడగండి: {A}: μ = {mu}, σ = {sd}; {B}: μ = {mu2}, σ = {sd2}. ఎవరు ఎక్కువ నిలకడగా ఉన్నారు? (విచలన గుణకం σ ÷ μ × 100 తక్కువ ఉన్నవారు: {cv}%, {cv2}%.)",
  "t4.cricket":"ఎంపికదారులు సగటుతో పాటు నిలకడను కూడా చూస్తారు: చిన్న σ అంటే బ్యాట్స్‌మన్ దాదాపు ప్రతి ఇన్నింగ్స్‌లో సగటు దగ్గర పరుగులు చేస్తాడు.",
  "t4.marks":"తరగతి అంతా అర్థం చేసుకుందా (చిన్న σ), లేక ఎక్కువ, తక్కువ మార్కుల వారిగా చీలిందా (పెద్ద σ) అని ఉపాధ్యాయులు σ చూసి తెలుసుకుంటారు.",
  "t4.bolts":"కర్మాగారాలు బోల్టుల పొడవుల σ ను చాలా చిన్నగా ఉంచుతాయి: σ పెరిగితే బోల్టులు నట్లలో సరిపోవు. నాణ్యత పటాలు μ ± 3σ పట్టీని గమనిస్తాయి.",
  "t4.weather":"రెండు నగరాల సగటు ఉష్ణోగ్రత ఒకటే కావచ్చు, కానీ σ చాలా భిన్నం: తీర నగరం సమంగా ఉంటుంది, ఎడారి నగరం చల్లని రాత్రుల నుండి వేడి పగళ్లకు ఊగుతుంది.",
  "q1":"బోర్డుపై: {list} {u}. సగటు, విస్తృతి, ప్రామాణిక విచలనం కనుగొనండి.",
  "s1b":"విచలనాల వర్గాలు: {sq}; వాటి మొత్తం {ss}.",
  "q2":"ఐదుగురు స్నేహితులు ఒక క్విజ్‌లో {list} సాధించారు. ప్రామాణిక విచలనం కనుగొనండి.",
  "q3":"బ్యాట్స్‌మన్ P సగటు {m1} పరుగులు, σ = {s1}; బ్యాట్స్‌మన్ Q సగటు {m2} పరుగులు, σ = {s2}. ఎవరు ఎక్కువ నిలకడగా ఉన్నారు?",
  "s3a":"విచలన గుణకాలు σ ÷ μ × 100 పోల్చండి: తక్కువ గుణకం ఉన్నవారు ఎక్కువ నిలకడ.",
  "a3":"{w} ఎక్కువ నిలకడ (గుణకం = {cv}%)",
  "q4":"ఒక సెన్సార్ యొక్క {n} రీడింగులకు Σx = {sx}, Σx² = {sxx}. విస్తృతి, ప్రామాణిక విచలనం కనుగొనండి.",
  "s4a":"సులభ పద్ధతి: σ² = Σx² ÷ n − μ², ఇక్కడ μ = Σx ÷ n.",
  "c.sq":"విచలనాల వర్గాలు","c.avg":"సగటు వర్గం = σ²",
  "p.m":"కొలత","p.f1":"f₁","p.f2":"f₂","p.f3":"f₃","p.f4":"f₄","p.f5":"f₅","v.tab":"పట్టిక: x × f","v.md":"సగటు దృష్ట్యా సగటు విచలనం","v.med":"మధ్యగతం M","v.mdm":"మధ్యగతం దృష్ట్యా సగటు విచలనం","t5":"మరో కొలత: సగటు విచలనం Σ|x − μ| ÷ n = {md} {u}. ఇందులో దూరాలను వర్గం చేయరు; జాబితాలో దీన్ని ఎంచుకోండి.","t1f":"పౌనఃపున్య పట్టిక: విలువలు {list} వరుసగా {flist} సార్లు వస్తాయి, కాబట్టి N = Σf = {N}. సగటు μ = Σfx ÷ N = {sfx} ÷ {N} = {mu} {u}.","t2f":"విస్తృతి σ² = Σf(x − μ)² ÷ N = {sfd} ÷ {N} = {v}, కాబట్టి σ = {sd} {u}. వర్గీకృత (అవిచ్ఛిన్న) పట్టికలో ప్రతి తరగతి మధ్య విలువను x గా తీసుకోండి.","t1m":"సగటు μ = {mu} {u}. దూరాలు |x − μ|: {devs}; వాటి సగటే సగటు విచలనం = {s} ÷ {n} = {md} {u}.","t2m":"మధ్యగతం M = {M} {u} దృష్ట్యా: సగటు విచలనం = {mdm} {u}. మధ్యగతం దృష్ట్యా సగటు విచలనం, సగటు దృష్ట్యా దానికంటే ఎప్పుడూ ఎక్కువ కాదు.","t1mf":"పౌనఃపున్యాలు {flist} (N = {N}): μ = {mu} {u}, సగటు విచలనం = Σf|x − μ| ÷ N = {s} ÷ {N} = {md} {u}.","t2mf":"పట్టిక మధ్యగతం M = {M} {u} (సంచిత పౌనఃపున్యం మొదటిసారి N ÷ 2 చేరే చోట); మధ్యగతం దృష్ట్యా సగటు విచలనం = {mdm} {u}.","t5m":"x − μ ల సగటు నేరుగా ఎందుకు తీసుకోం? గుర్తులతో ఉన్న విచలనాల మొత్తం ఎప్పుడూ 0; అందుకే గుర్తులు తీసేస్తాం (సగటు విచలనం) లేదా వర్గం చేస్తాం (విస్తృతి).","c.abs":"దూరాలు |x − μ|","q1f":"బోర్డుపై: విలువలు {list} {u}, పౌనఃపున్యాలు {flist}. సగటు, విస్తృతి, ప్రామాణిక విచలనం కనుగొనండి.","q1m":"బోర్డుపై: {list} {u}. సగటు, మధ్యగతం దృష్ట్యా సగటు విచలనాలు కనుగొనండి.","q1mf":"బోర్డుపై: విలువలు {list} {u}, పౌనఃపున్యాలు {flist}. సగటు దృష్ట్యా సగటు విచలనం కనుగొనండి.","q5":"ఐదుగురు స్నేహితులు ఒక క్విజ్‌లో {list} సాధించారు. సగటు దృష్ట్యా సగటు విచలనం కనుగొనండి.","q6":"ఈ పట్టిక విస్తృతి, ప్రామాణిక విచలనం కనుగొనండి: x = {x}, f = {f}.","q6m":"ఈ పట్టిక సగటు దృష్ట్యా సగటు విచలనం కనుగొనండి: x = {x}, f = {f}.","und.m1":"పౌనఃపున్య పట్టిక నుండి σ","und.m2":"సగటు విచలనం","und.m3":"పౌనఃపున్య పట్టిక నుండి సగటు విచలనం"
 },
 ta:{
   "sw.val_cricket":"{x} ஓட்டங்கள்","sw.val_marks":"{x} மதிப்பெண்கள்","sw.val_bolts":"{x} mm","sw.val_weather":"{x} °C","sw.A_cricket":"மட்டையாளர் A","sw.B_cricket":"மட்டையாளர் B","sw.A_marks":"பிரிவு A","sw.B_marks":"பிரிவு B","sw.A_bolts":"இயந்திரம் A","sw.B_bolts":"இயந்திரம் B","sw.A_weather":"ஒரு கடலோர நகரம்","sw.B_weather":"ஒரு பாலைவன நகரம்","sw.what_cricket":"ஓட்ட எண்ணிக்கைகள்","sw.what_marks":"மதிப்பெண்கள்","sw.what_bolts":"மரையாணி நீளங்கள் (mm, மில்லிமீட்டர்)","sw.what_weather":"வெப்பநிலைகள் (°C)","sw.freq":"{A}: {w}, ஒவ்வொன்றும் எத்தனை முறை நடந்தது: {l}.","sw.item1":"{v} ({n} முறை)","sw.itemN":"{v} ({n} முறை)","sw.ex_cricket":"{A} ஐந்து இன்னிங்ஸ்களில் {l} ஓட்டங்கள் எடுத்தார்.","sw.ex_marks":"{A} இன் ஐந்து தேர்வு மதிப்பெண்கள்: {l}.","sw.ex_bolts":"{A} செய்த மரையாணிகளின் அளவுகள் {l} mm (மில்லிமீட்டர்).","sw.ex_weather":"{A} இல் ஐந்து நாள்களில் வெப்பநிலைகள் {l} °C.","sw.ideaSd":"<b>சராசரி</b> மையம். <b>திட்ட விலக்கம்</b> என்பது மதிப்புகள் சராசரியிலிருந்து வழக்கமாக இருக்கும் தொலைவு: சிறியது என்றால் நிலையானது, பெரியது என்றால் பரவியது.","sw.ideaMd":"<b>சராசரி</b> மையம். <b>சராசரி விலக்கம்</b> என்பது கழித்தல் குறிகளைப் புறக்கணித்து மதிப்புகள் அதிலிருந்து இருக்கும் சராசரித் தொலைவு.","sw.k0a":"சராசரி: {s} ÷ 5 {q} {mu}. அதிலிருந்து தொலைவுகள்: {d}. அவற்றின் கூட்டுத்தொகை எப்போதும் 0, எனவே அவற்றை வர்க்கப்படுத்துகிறோம்.","sw.k0b":"வர்க்கங்களின் சராசரி: {ss} ÷ 5 {qv} {v}. அதன் வர்க்கமூலம் (தன்னைத் தானே பெருக்கினால் இதைத் தரும் எண்): திட்ட விலக்கம் {qs} <b>{sd}</b>.","sw.k1a":"மொத்த எண்ணிக்கை N = {N}. சராசரி: ஒவ்வொரு மதிப்பு × அதன் எண்ணிக்கை, கூட்டினால் = {s}; ÷ {N} {q} {mu}.","sw.k1b":"சராசரியிலிருந்து ஒவ்வொரு தொலைவையும் வர்க்கப்படுத்தி, × அதன் எண்ணிக்கை, கூட்டு: {s}; ÷ {N} {qv} {v}. வர்க்கமூலம்: திட்ட விலக்கம் {qs} <b>{sd}</b>.","sw.k2a":"சராசரி: {mu}. அதிலிருந்து தொலைவுகள், கழித்தல் குறிகள் இல்லாமல்: {d}.","sw.k2aAbout":"சராசரி: சுமார் {mu}. அதிலிருந்து தொலைவுகள், கழித்தல் குறிகள் இல்லாமல்: {d}.","sw.k2b":"சராசரித் தொலைவு: {s} ÷ 5 {q} <b>{md}</b>.","sw.k3a":"மொத்த எண்ணிக்கை N = {N}. சராசரி {q} {mu}. சராசரியிலிருந்து ஒவ்வொரு தொலைவும் (கழித்தல் குறி இல்லாமல்) × அதன் எண்ணிக்கை, கூட்டினால்: {s}.","sw.k3b":"சராசரித் தொலைவு: {s} ÷ {N} {q} <b>{md}</b>.","sw.cmpSd":"{B}: சராசரி {mu}, திட்ட விலக்கம் {o}.","sw.cmpMd":"{B}: சராசரி {mu}, சராசரி விலக்கம் {o}.","sw.same":"இரண்டும் சம அளவில் நிலையானவை.","sw.steady":"{X} <b>அதிக நிலையானது</b>.","sw.trySd":"செய்து பார்: ஐந்து மதிப்புகளையும் சமமாக்கு. திட்ட விலக்கம் 0 ஆகிறது: பரவலே இல்லை.","sw.tryMd":"செய்து பார்: ஐந்து மதிப்புகளையும் சமமாக்கு. சராசரி விலக்கம் 0 ஆகிறது: பரவலே இல்லை.",
  "name":"பரவற்படி, திட்ட விலக்கம்",
  "fsub":"μ = Σx ÷ n; பரவற்படி σ² = Σ(x − μ)² ÷ n; திட்ட விலக்கம் σ = √σ²; மாறுபாட்டுக் கெழு = σ ÷ μ × 100%",
  "idea":"சராசரி மையத்தைச் சொல்கிறது; திட்ட விலக்கம் மதிப்புகள் வழக்கமாக அதிலிருந்து எவ்வளவு தொலைவில் உள்ளன என்று சொல்கிறது. ஒவ்வொரு விலக்கத்தையும் வர்க்கப்படுத்தி, வர்க்கங்களின் சராசரியை (பரவற்படி) எடுத்து, வர்க்கமூலம் காணுங்கள்.",
  "p.x1":"x₁","p.x2":"x₂","p.x3":"x₃","p.x4":"x₄","p.x5":"x₅",
  "ex.cricket":"🏏 இரு மட்டையாளர்களின் நிலைத்தன்மை","ex.marks":"📝 தேர்வு மதிப்பெண்களின் பரவல்","ex.bolts":"🔩 தொழிற்சாலை மரையாணிகளின் நீளம்","ex.weather":"🌡️ இரு நகரங்களின் தினசரி வெப்பநிலை",
  "cricket.u":"ஓட்டங்கள்","cricket.A":"மட்டையாளர் A","cricket.B":"மட்டையாளர் B","marks.u":"மதிப்பெண்கள்","marks.A":"பிரிவு A","marks.B":"பிரிவு B",
  "bolts.u":"mm","bolts.A":"இயந்திரம் A","bolts.B":"இயந்திரம் B","weather.u":"°C","weather.A":"கடலோர நகரம்","weather.B":"பாலைவன நகரம்",
  "v.mu":"சராசரி μ","v.var":"பரவற்படி σ²","v.sd":"திட்ட விலக்கம் σ","v.cv":"மாறுபாட்டுக் கெழு","v.s2":"கூறு பரவற்படி s² (÷ (n − 1))","v.rng":"வீச்சு",
  "t1":"சராசரி μ = {sum} ÷ 5 = {mu} {u}. விலக்கங்கள் x − μ: {devs}. இவற்றின் கூடுதல் எப்போதும் 0, எனவே இவற்றை வர்க்கப்படுத்துகிறோம்.",
  "t2":"பரவற்படி σ² = (வர்க்கங்களின் கூடுதல்) ÷ n = {ss} ÷ 5 = {v}; σ = √{v} = {sd} {u}, மீண்டும் தரவின் சொந்த அலகில். (கூறுக்கு n − 1-ஆல் வகுக்க: s² = {s2}.)",
  "t3":"கேளுங்கள்: {A}: μ = {mu}, σ = {sd}; {B}: μ = {mu2}, σ = {sd2}. யார் அதிக நிலைத்தன்மை உடையவர்? (மாறுபாட்டுக் கெழு σ ÷ μ × 100 குறைவானவர்: {cv}%, {cv2}%.)",
  "t4.cricket":"தேர்வாளர்கள் சராசரியுடன் நிலைத்தன்மையையும் பார்க்கிறார்கள்: சிறிய σ என்றால் மட்டையாளர் ஏறக்குறைய ஒவ்வொரு ஆட்டத்திலும் சராசரிக்கு அருகில் ஓட்டங்கள் எடுக்கிறார்.",
  "t4.marks":"வகுப்பு முழுவதும் புரிந்ததா (சிறிய σ), அல்லது அதிக, குறைந்த மதிப்பெண்களாகப் பிரிந்ததா (பெரிய σ) என்று ஆசிரியர் σ பார்த்து அறிகிறார்.",
  "t4.bolts":"தொழிற்சாலைகள் மரையாணி நீளத்தின் σ-ஐ மிகச் சிறியதாக வைக்கின்றன: σ பெரிதானால் மரையாணிகள் திருகுகளில் பொருந்தாது. தரக் கட்டுப்பாட்டு வரைபடங்கள் μ ± 3σ பட்டையைக் கவனிக்கின்றன.",
  "t4.weather":"இரு நகரங்களுக்கு ஒரே சராசரி வெப்பநிலை இருக்கலாம், ஆனால் σ மிக வேறுபடும்: கடலோர நகரம் மிதமாக இருக்கும், பாலைவன நகரம் குளிர்ந்த இரவிலிருந்து வெப்பமான பகலுக்கு மாறும்.",
  "q1":"பலகையில்: {list} {u}. சராசரி, பரவற்படி, திட்ட விலக்கம் காண்க.",
  "s1b":"விலக்கங்களின் வர்க்கங்கள்: {sq}; அவற்றின் கூடுதல் {ss}.",
  "q2":"ஐந்து நண்பர்கள் ஒரு வினாடி வினாவில் {list} பெற்றனர். திட்ட விலக்கம் காண்க.",
  "q3":"மட்டையாளர் P சராசரி {m1} ஓட்டங்கள், σ = {s1}; மட்டையாளர் Q சராசரி {m2} ஓட்டங்கள், σ = {s2}. யார் அதிக நிலைத்தன்மை உடையவர்?",
  "s3a":"மாறுபாட்டுக் கெழுக்கள் σ ÷ μ × 100-ஐ ஒப்பிடுக: குறைந்த கெழு உடையவர் அதிக நிலைத்தன்மை உடையவர்.",
  "a3":"{w} அதிக நிலைத்தன்மை உடையவர் (கெழு = {cv}%)",
  "q4":"ஓர் உணரியின் {n} அளவீடுகளுக்கு Σx = {sx}, Σx² = {sxx}. பரவற்படி, திட்ட விலக்கம் காண்க.",
  "s4a":"குறுக்கு வழி: σ² = Σx² ÷ n − μ², இங்கு μ = Σx ÷ n.",
  "c.sq":"விலக்கங்களின் வர்க்கங்கள்","c.avg":"சராசரி வர்க்கம் = σ²",
  "p.m":"அளவை","p.f1":"f₁","p.f2":"f₂","p.f3":"f₃","p.f4":"f₄","p.f5":"f₅","v.tab":"அட்டவணை: x × f","v.md":"சராசரியைப் பொறுத்த சராசரி விலக்கம்","v.med":"இடைநிலை M","v.mdm":"இடைநிலையைப் பொறுத்த சராசரி விலக்கம்","t5":"இன்னொரு அளவை: சராசரி விலக்கம் Σ|x − μ| ÷ n = {md} {u}. இதில் தூரங்களை வர்க்கப்படுத்துவதில்லை; பட்டியலில் இதைத் தேர்ந்தெடுங்கள்.","t1f":"நிகழ்வெண் அட்டவணை: மதிப்புகள் {list} முறையே {flist} முறை வருகின்றன; எனவே N = Σf = {N}. சராசரி μ = Σfx ÷ N = {sfx} ÷ {N} = {mu} {u}.","t2f":"பரவற்படி σ² = Σf(x − μ)² ÷ N = {sfd} ÷ {N} = {v}; எனவே σ = {sd} {u}. தொகுக்கப்பட்ட (தொடர்) அட்டவணையில் ஒவ்வொரு பிரிவின் நடு மதிப்பை x ஆகக் கொள்க.","t1m":"சராசரி μ = {mu} {u}. தூரங்கள் |x − μ|: {devs}; அவற்றின் சராசரியே சராசரி விலக்கம் = {s} ÷ {n} = {md} {u}.","t2m":"இடைநிலை M = {M} {u} ஐப் பொறுத்து: சராசரி விலக்கம் = {mdm} {u}. இடைநிலையைப் பொறுத்த சராசரி விலக்கம், சராசரியைப் பொறுத்ததை விட ஒருபோதும் அதிகமாகாது.","t1mf":"நிகழ்வெண்கள் {flist} (N = {N}): μ = {mu} {u}; சராசரி விலக்கம் = Σf|x − μ| ÷ N = {s} ÷ {N} = {md} {u}.","t2mf":"அட்டவணையின் இடைநிலை M = {M} {u} (குவிவு நிகழ்வெண் முதலில் N ÷ 2 ஐ அடையும் இடம்); இடைநிலையைப் பொறுத்த சராசரி விலக்கம் = {mdm} {u}.","t5m":"x − μ இன் சராசரியை நேரடியாக ஏன் எடுப்பதில்லை? குறியுடன் கூடிய விலக்கங்களின் கூடுதல் எப்போதும் 0; எனவே குறியை நீக்குகிறோம் (சராசரி விலக்கம்) அல்லது வர்க்கப்படுத்துகிறோம் (பரவற்படி).","c.abs":"தூரங்கள் |x − μ|","q1f":"பலகையில்: மதிப்புகள் {list} {u}, நிகழ்வெண்கள் {flist}. சராசரி, பரவற்படி, திட்ட விலக்கம் காண்க.","q1m":"பலகையில்: {list} {u}. சராசரி, இடைநிலை ஆகியவற்றைப் பொறுத்த சராசரி விலக்கங்களைக் காண்க.","q1mf":"பலகையில்: மதிப்புகள் {list} {u}, நிகழ்வெண்கள் {flist}. சராசரியைப் பொறுத்த சராசரி விலக்கம் காண்க.","q5":"ஐந்து நண்பர்கள் ஒரு வினாடி வினாவில் {list} பெற்றனர். சராசரியைப் பொறுத்த சராசரி விலக்கம் காண்க.","q6":"இந்த அட்டவணையின் பரவற்படி, திட்ட விலக்கம் காண்க: x = {x}, f = {f}.","q6m":"இந்த அட்டவணையின் சராசரியைப் பொறுத்த சராசரி விலக்கம் காண்க: x = {x}, f = {f}.","und.m1":"நிகழ்வெண் அட்டவணையிலிருந்து σ","und.m2":"சராசரி விலக்கம்","und.m3":"நிகழ்வெண் அட்டவணையிலிருந்து சராசரி விலக்கம்"
 },
 kn:{
   "sw.val_cricket":"{x} ರನ್","sw.val_marks":"{x} ಅಂಕಗಳು","sw.val_bolts":"{x} mm","sw.val_weather":"{x} °C","sw.A_cricket":"ಬ್ಯಾಟ್ಸ್‌ಮನ್ A","sw.B_cricket":"ಬ್ಯಾಟ್ಸ್‌ಮನ್ B","sw.A_marks":"ವಿಭಾಗ A","sw.B_marks":"ವಿಭಾಗ B","sw.A_bolts":"ಯಂತ್ರ A","sw.B_bolts":"ಯಂತ್ರ B","sw.A_weather":"ಒಂದು ಕರಾವಳಿ ನಗರ","sw.B_weather":"ಒಂದು ಮರುಭೂಮಿ ನಗರ","sw.what_cricket":"ಸ್ಕೋರ್‌ಗಳು (ರನ್)","sw.what_marks":"ಅಂಕಗಳು","sw.what_bolts":"ಬೋಲ್ಟ್ ಉದ್ದಗಳು (mm, ಮಿಲಿಮೀಟರ್)","sw.what_weather":"ತಾಪಮಾನಗಳು (°C)","sw.freq":"{A}: {w}, ಪ್ರತಿಯೊಂದೂ ಎಷ್ಟು ಬಾರಿ ಬಂತು: {l}.","sw.item1":"{v} ({n} ಬಾರಿ)","sw.itemN":"{v} ({n} ಬಾರಿ)","sw.ex_cricket":"{A} ಐದು ಇನ್ನಿಂಗ್ಸ್‌ಗಳಲ್ಲಿ {l} ರನ್ ಗಳಿಸಿದರು.","sw.ex_marks":"{A} ಯ ಐದು ಪರೀಕ್ಷಾ ಅಂಕಗಳು: {l}.","sw.ex_bolts":"{A} ತಯಾರಿಸಿದ ಬೋಲ್ಟ್‌ಗಳ ಅಳತೆ {l} mm (ಮಿಲಿಮೀಟರ್).","sw.ex_weather":"{A} ದಲ್ಲಿ ಐದು ದಿನಗಳಲ್ಲಿ ತಾಪಮಾನ {l} °C.","sw.ideaSd":"<b>ಸರಾಸರಿ</b> ಕೇಂದ್ರ. <b>ಮಾನಕ ವಿಚಲನೆ</b> ಎಂದರೆ ಮೌಲ್ಯಗಳು ಸರಾಸರಿಯಿಂದ ಸಾಮಾನ್ಯವಾಗಿ ಇರುವ ದೂರ: ಚಿಕ್ಕದಾದರೆ ಸ್ಥಿರ, ದೊಡ್ಡದಾದರೆ ಹರಡಿದೆ.","sw.ideaMd":"<b>ಸರಾಸರಿ</b> ಕೇಂದ್ರ. <b>ಸರಾಸರಿ ವಿಚಲನೆ</b> ಎಂದರೆ ಋಣ ಚಿಹ್ನೆಗಳನ್ನು ಬಿಟ್ಟು ಮೌಲ್ಯಗಳು ಅದರಿಂದ ಇರುವ ಸರಾಸರಿ ದೂರ.","sw.k0a":"ಸರಾಸರಿ: {s} ÷ 5 {q} {mu}. ಅದರಿಂದ ದೂರಗಳು: {d}. ಅವುಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 0, ಆದ್ದರಿಂದ ಅವುಗಳ ವರ್ಗ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ.","sw.k0b":"ವರ್ಗಗಳ ಸರಾಸರಿ: {ss} ÷ 5 {qv} {v}. ಅದರ ವರ್ಗಮೂಲ (ತನ್ನನ್ನು ತಾನೇ ಗುಣಿಸಿದರೆ ಇದನ್ನು ಕೊಡುವ ಸಂಖ್ಯೆ): ಮಾನಕ ವಿಚಲನೆ {qs} <b>{sd}</b>.","sw.k1a":"ಒಟ್ಟು ಎಣಿಕೆ N = {N}. ಸರಾಸರಿ: ಪ್ರತಿ ಮೌಲ್ಯ × ಅದರ ಎಣಿಕೆ, ಕೂಡಿಸಿದರೆ = {s}; ÷ {N} {q} {mu}.","sw.k1b":"ಸರಾಸರಿಯಿಂದ ಪ್ರತಿ ದೂರದ ವರ್ಗ ತೆಗೆದು, × ಅದರ ಎಣಿಕೆ, ಕೂಡಿಸು: {s}; ÷ {N} {qv} {v}. ವರ್ಗಮೂಲ: ಮಾನಕ ವಿಚಲನೆ {qs} <b>{sd}</b>.","sw.k2a":"ಸರಾಸರಿ: {mu}. ಅದರಿಂದ ದೂರಗಳು, ಋಣ ಚಿಹ್ನೆಗಳಿಲ್ಲದೆ: {d}.","sw.k2aAbout":"ಸರಾಸರಿ: ಸುಮಾರು {mu}. ಅದರಿಂದ ದೂರಗಳು, ಋಣ ಚಿಹ್ನೆಗಳಿಲ್ಲದೆ: {d}.","sw.k2b":"ಸರಾಸರಿ ದೂರ: {s} ÷ 5 {q} <b>{md}</b>.","sw.k3a":"ಒಟ್ಟು ಎಣಿಕೆ N = {N}. ಸರಾಸರಿ {q} {mu}. ಸರಾಸರಿಯಿಂದ ಪ್ರತಿ ದೂರ (ಋಣ ಚಿಹ್ನೆಗಳಿಲ್ಲದೆ) × ಅದರ ಎಣಿಕೆ, ಕೂಡಿಸಿದರೆ: {s}.","sw.k3b":"ಸರಾಸರಿ ದೂರ: {s} ÷ {N} {q} <b>{md}</b>.","sw.cmpSd":"{B}: ಸರಾಸರಿ {mu} ಮತ್ತು ಮಾನಕ ವಿಚಲನೆ {o}.","sw.cmpMd":"{B}: ಸರಾಸರಿ {mu} ಮತ್ತು ಸರಾಸರಿ ವಿಚಲನೆ {o}.","sw.same":"ಎರಡೂ ಸಮಾನವಾಗಿ ಸ್ಥಿರ.","sw.steady":"{X} <b>ಹೆಚ್ಚು ಸ್ಥಿರ</b>.","sw.trySd":"ಮಾಡಿ ನೋಡು: ಐದೂ ಮೌಲ್ಯಗಳನ್ನು ಸಮ ಮಾಡು. ಮಾನಕ ವಿಚಲನೆ 0 ಗೆ ಇಳಿಯುತ್ತದೆ: ಹರಡುವಿಕೆಯೇ ಇಲ್ಲ.","sw.tryMd":"ಮಾಡಿ ನೋಡು: ಐದೂ ಮೌಲ್ಯಗಳನ್ನು ಸಮ ಮಾಡು. ಸರಾಸರಿ ವಿಚಲನೆ 0 ಗೆ ಇಳಿಯುತ್ತದೆ: ಹರಡುವಿಕೆಯೇ ಇಲ್ಲ.",
  "name":"ಪ್ರಸರಣ ಮತ್ತು ಮಾನಕ ವಿಚಲನೆ",
  "fsub":"μ = Σx ÷ n; ಪ್ರಸರಣ σ² = Σ(x − μ)² ÷ n; ಮಾನಕ ವಿಚಲನೆ σ = √σ²; ವ್ಯತ್ಯಾಸ ಗುಣಾಂಕ = σ ÷ μ × 100%",
  "idea":"ಸರಾಸರಿ ಕೇಂದ್ರವನ್ನು ಹೇಳುತ್ತದೆ; ಮಾನಕ ವಿಚಲನೆ ಮೌಲ್ಯಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಅದರಿಂದ ಎಷ್ಟು ದೂರ ಇರುತ್ತವೆ ಎಂದು ಹೇಳುತ್ತದೆ. ಪ್ರತಿ ವಿಚಲನೆಯ ವರ್ಗ ಮಾಡಿ, ವರ್ಗಗಳ ಸರಾಸರಿ (ಪ್ರಸರಣ) ತೆಗೆದು, ವರ್ಗಮೂಲ ತೆಗೆಯಿರಿ.",
  "p.x1":"x₁","p.x2":"x₂","p.x3":"x₃","p.x4":"x₄","p.x5":"x₅",
  "ex.cricket":"🏏 ಇಬ್ಬರು ಬ್ಯಾಟ್ಸ್‌ಮನ್‌ಗಳ ಸ್ಥಿರತೆ","ex.marks":"📝 ಪರೀಕ್ಷೆಯ ಅಂಕಗಳ ಹರಡುವಿಕೆ","ex.bolts":"🔩 ಕಾರ್ಖಾನೆಯ ಬೋಲ್ಟ್ ಉದ್ದಗಳು","ex.weather":"🌡️ ಎರಡು ನಗರಗಳ ದೈನಂದಿನ ತಾಪಮಾನ",
  "cricket.u":"ರನ್","cricket.A":"ಬ್ಯಾಟ್ಸ್‌ಮನ್ A","cricket.B":"ಬ್ಯಾಟ್ಸ್‌ಮನ್ B","marks.u":"ಅಂಕಗಳು","marks.A":"ವಿಭಾಗ A","marks.B":"ವಿಭಾಗ B",
  "bolts.u":"mm","bolts.A":"ಯಂತ್ರ A","bolts.B":"ಯಂತ್ರ B","weather.u":"°C","weather.A":"ಕರಾವಳಿ ನಗರ","weather.B":"ಮರುಭೂಮಿ ನಗರ",
  "v.mu":"ಸರಾಸರಿ μ","v.var":"ಪ್ರಸರಣ σ²","v.sd":"ಮಾನಕ ವಿಚಲನೆ σ","v.cv":"ವ್ಯತ್ಯಾಸ ಗುಣಾಂಕ","v.s2":"ಮಾದರಿ ಪ್ರಸರಣ s² (÷ (n − 1))","v.rng":"ವ್ಯಾಪ್ತಿ",
  "t1":"ಸರಾಸರಿ μ = {sum} ÷ 5 = {mu} {u}. ವಿಚಲನೆಗಳು x − μ: {devs}. ಅವುಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 0, ಆದ್ದರಿಂದ ಅವುಗಳ ವರ್ಗ ಮಾಡುತ್ತೇವೆ.",
  "t2":"ಪ್ರಸರಣ σ² = (ವರ್ಗಗಳ ಮೊತ್ತ) ÷ n = {ss} ÷ 5 = {v}, ಮತ್ತು σ = √{v} = {sd} {u}, ಮತ್ತೆ ದತ್ತಾಂಶದ ಸ್ವಂತ ಏಕಮಾನದಲ್ಲಿ. (ಮಾದರಿಗೆ n − 1 ರಿಂದ ಭಾಗಿಸಿ: s² = {s2}.)",
  "t3":"ಕೇಳಿ: {A}: μ = {mu}, σ = {sd}; {B}: μ = {mu2}, σ = {sd2}. ಯಾರು ಹೆಚ್ಚು ಸ್ಥಿರ? (ವ್ಯತ್ಯಾಸ ಗುಣಾಂಕ σ ÷ μ × 100 ಕಡಿಮೆ ಇರುವವರು: {cv}% ಮತ್ತು {cv2}%.)",
  "t4.cricket":"ಆಯ್ಕೆಗಾರರು ಸರಾಸರಿಯ ಜೊತೆಗೆ ಸ್ಥಿರತೆಯನ್ನೂ ನೋಡುತ್ತಾರೆ: ಸಣ್ಣ σ ಎಂದರೆ ಬ್ಯಾಟ್ಸ್‌ಮನ್ ಬಹುತೇಕ ಪ್ರತಿ ಇನ್ನಿಂಗ್ಸ್‌ನಲ್ಲೂ ಸರಾಸರಿಯ ಹತ್ತಿರ ರನ್ ಗಳಿಸುತ್ತಾನೆ.",
  "t4.marks":"ಇಡೀ ತರಗತಿ ಅರ್ಥಮಾಡಿಕೊಂಡಿತೇ (ಸಣ್ಣ σ), ಅಥವಾ ಹೆಚ್ಚು, ಕಡಿಮೆ ಅಂಕಗಳಾಗಿ ಒಡೆದಿದೆಯೇ (ದೊಡ್ಡ σ) ಎಂದು ಶಿಕ್ಷಕರು σ ನೋಡಿ ತಿಳಿಯುತ್ತಾರೆ.",
  "t4.bolts":"ಕಾರ್ಖಾನೆಗಳು ಬೋಲ್ಟ್ ಉದ್ದಗಳ σ ಅನ್ನು ತುಂಬಾ ಚಿಕ್ಕದಾಗಿ ಇಡುತ್ತವೆ: σ ಹೆಚ್ಚಿದರೆ ಬೋಲ್ಟ್‌ಗಳು ನಟ್‌ಗಳಿಗೆ ಹೊಂದುವುದಿಲ್ಲ. ಗುಣಮಟ್ಟ ನಕ್ಷೆಗಳು μ ± 3σ ಪಟ್ಟಿಯನ್ನು ಗಮನಿಸುತ್ತವೆ.",
  "t4.weather":"ಎರಡು ನಗರಗಳ ಸರಾಸರಿ ತಾಪಮಾನ ಒಂದೇ ಇರಬಹುದು, ಆದರೆ σ ತುಂಬಾ ಬೇರೆ: ಕರಾವಳಿ ನಗರ ಹಿತವಾಗಿರುತ್ತದೆ, ಮರುಭೂಮಿ ನಗರ ತಂಪಾದ ರಾತ್ರಿಯಿಂದ ಬಿಸಿ ಹಗಲಿಗೆ ಬದಲಾಗುತ್ತದೆ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {list} {u}. ಸರಾಸರಿ, ಪ್ರಸರಣ ಮತ್ತು ಮಾನಕ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s1b":"ವಿಚಲನೆಗಳ ವರ್ಗಗಳು: {sq}; ಅವುಗಳ ಮೊತ್ತ {ss}.",
  "q2":"ಐವರು ಸ್ನೇಹಿತರು ಒಂದು ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ {list} ಗಳಿಸಿದರು. ಮಾನಕ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "q3":"ಬ್ಯಾಟ್ಸ್‌ಮನ್ P ಸರಾಸರಿ {m1} ರನ್, σ = {s1}; ಬ್ಯಾಟ್ಸ್‌ಮನ್ Q ಸರಾಸರಿ {m2} ರನ್, σ = {s2}. ಯಾರು ಹೆಚ್ಚು ಸ್ಥಿರ?",
  "s3a":"ವ್ಯತ್ಯಾಸ ಗುಣಾಂಕಗಳು σ ÷ μ × 100 ಹೋಲಿಸಿ: ಕಡಿಮೆ ಗುಣಾಂಕ ಇರುವವರು ಹೆಚ್ಚು ಸ್ಥಿರ.",
  "a3":"{w} ಹೆಚ್ಚು ಸ್ಥಿರ (ಗುಣಾಂಕ = {cv}%)",
  "q4":"ಒಂದು ಸಂವೇದಕದ {n} ಓದುವಿಕೆಗಳಿಗೆ Σx = {sx}, Σx² = {sxx}. ಪ್ರಸರಣ ಮತ್ತು ಮಾನಕ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s4a":"ಸುಲಭ ವಿಧಾನ: σ² = Σx² ÷ n − μ², ಇಲ್ಲಿ μ = Σx ÷ n.",
  "c.sq":"ವಿಚಲನೆಗಳ ವರ್ಗಗಳು","c.avg":"ಸರಾಸರಿ ವರ್ಗ = σ²",
  "p.m":"ಅಳತೆ","p.f1":"f₁","p.f2":"f₂","p.f3":"f₃","p.f4":"f₄","p.f5":"f₅","v.tab":"ಕೋಷ್ಟಕ: x × f","v.md":"ಸರಾಸರಿಯ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ","v.med":"ಮಧ್ಯಾಂಕ M","v.mdm":"ಮಧ್ಯಾಂಕದ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ","t5":"ಇನ್ನೊಂದು ಅಳತೆ: ಸರಾಸರಿ ವಿಚಲನೆ Σ|x − μ| ÷ n = {md} {u}. ಇದರಲ್ಲಿ ದೂರಗಳನ್ನು ವರ್ಗ ಮಾಡುವುದಿಲ್ಲ; ಪಟ್ಟಿಯಲ್ಲಿ ಇದನ್ನು ಆರಿಸಿ.","t1f":"ಆವೃತ್ತಿ ಕೋಷ್ಟಕ: ಮೌಲ್ಯಗಳು {list} ಕ್ರಮವಾಗಿ {flist} ಬಾರಿ ಬರುತ್ತವೆ; ಆದ್ದರಿಂದ N = Σf = {N}. ಸರಾಸರಿ μ = Σfx ÷ N = {sfx} ÷ {N} = {mu} {u}.","t2f":"ಪ್ರಸರಣ σ² = Σf(x − μ)² ÷ N = {sfd} ÷ {N} = {v}; ಆದ್ದರಿಂದ σ = {sd} {u}. ವರ್ಗೀಕೃತ (ಅವಿಚ್ಛಿನ್ನ) ಕೋಷ್ಟಕದಲ್ಲಿ ಪ್ರತಿ ವರ್ಗದ ಮಧ್ಯಬಿಂದುವನ್ನು x ಆಗಿ ತೆಗೆದುಕೊಳ್ಳಿ.","t1m":"ಸರಾಸರಿ μ = {mu} {u}. ದೂರಗಳು |x − μ|: {devs}; ಅವುಗಳ ಸರಾಸರಿಯೇ ಸರಾಸರಿ ವಿಚಲನೆ = {s} ÷ {n} = {md} {u}.","t2m":"ಮಧ್ಯಾಂಕ M = {M} {u} ಸುತ್ತ: ಸರಾಸರಿ ವಿಚಲನೆ = {mdm} {u}. ಮಧ್ಯಾಂಕದ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ ಸರಾಸರಿಯ ಸುತ್ತದ್ದಕ್ಕಿಂತ ಎಂದಿಗೂ ಹೆಚ್ಚಾಗುವುದಿಲ್ಲ.","t1mf":"ಆವೃತ್ತಿಗಳು {flist} (N = {N}): μ = {mu} {u}; ಸರಾಸರಿ ವಿಚಲನೆ = Σf|x − μ| ÷ N = {s} ÷ {N} = {md} {u}.","t2mf":"ಕೋಷ್ಟಕದ ಮಧ್ಯಾಂಕ M = {M} {u} (ಸಂಚಿತ ಆವೃತ್ತಿ ಮೊದಲು N ÷ 2 ತಲುಪುವಲ್ಲಿ); ಮಧ್ಯಾಂಕದ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ = {mdm} {u}.","t5m":"x − μ ಗಳ ಸರಾಸರಿಯನ್ನು ನೇರವಾಗಿ ಏಕೆ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ? ಚಿಹ್ನೆಯಿರುವ ವಿಚಲನೆಗಳ ಮೊತ್ತ ಯಾವಾಗಲೂ 0; ಆದ್ದರಿಂದ ಚಿಹ್ನೆ ತೆಗೆಯುತ್ತೇವೆ (ಸರಾಸರಿ ವಿಚಲನೆ) ಅಥವಾ ವರ್ಗ ಮಾಡುತ್ತೇವೆ (ಪ್ರಸರಣ).","c.abs":"ದೂರಗಳು |x − μ|","q1f":"ಫಲಕದಲ್ಲಿ: ಮೌಲ್ಯಗಳು {list} {u}, ಆವೃತ್ತಿಗಳು {flist}. ಸರಾಸರಿ, ಪ್ರಸರಣ ಮತ್ತು ಮಾನಕ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.","q1m":"ಫಲಕದಲ್ಲಿ: {list} {u}. ಸರಾಸರಿ ಮತ್ತು ಮಧ್ಯಾಂಕದ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.","q1mf":"ಫಲಕದಲ್ಲಿ: ಮೌಲ್ಯಗಳು {list} {u}, ಆವೃತ್ತಿಗಳು {flist}. ಸರಾಸರಿಯ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.","q5":"ಐದು ಗೆಳೆಯರು ಒಂದು ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ {list} ಗಳಿಸಿದರು. ಸರಾಸರಿಯ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ.","q6":"ಈ ಕೋಷ್ಟಕದ ಪ್ರಸರಣ ಮತ್ತು ಮಾನಕ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ: x = {x}, f = {f}.","q6m":"ಈ ಕೋಷ್ಟಕದ ಸರಾಸರಿಯ ಸುತ್ತ ಸರಾಸರಿ ವಿಚಲನೆ ಕಂಡುಹಿಡಿಯಿರಿ: x = {x}, f = {f}.","und.m1":"ಆವೃತ್ತಿ ಕೋಷ್ಟಕದಿಂದ σ","und.m2":"ಸರಾಸರಿ ವಿಚಲನೆ","und.m3":"ಆವೃತ್ತಿ ಕೋಷ್ಟಕದಿಂದ ಸರಾಸರಿ ವಿಚಲನೆ"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, vrb = route-boost words
kw:{
  en:{law:["variance","standard deviation","dispersion","coefficient of variation","consistent","consistency","spread out","mean deviation","frequency table"],
    ex:{cricket:["batsman","batsmen","innings","cricket"],marks:["exam marks","test marks","marks of","class marks"],bolts:["bolt","bolts","quality control"],weather:["temperatures","daily temperature","weather"]},
    param:{},
    vrb:["variance","coefficient of variation","consistent","consistency","how spread","spread out","dispersion","mean deviation"],mdw:["mean deviation"],frw:["frequency table","frequencies","grouped data","class interval"]},
  es:{law:["varianza","desviación típica","desviación estándar","dispersión","coeficiente de variación","regularidad","más regular","desviación media","tabla de frecuencias"],
    ex:{cricket:["bateador","críquet","cricket"],marks:["notas del examen","notas de","calificaciones"],bolts:["tornillo","tornillos","control de calidad"],weather:["temperaturas","temperatura diaria","clima"]},
    param:{},
    vrb:["varianza","coeficiente de variación","regularidad","más regular","dispersión","desviación media"],mdw:["desviación media"],frw:["frecuencias","tabla de frecuencias","datos agrupados"]},
  hi:{law:["प्रसरण","मानक विचलन","विचरण गुणांक","स्थिरता","अधिक स्थिर","माध्य विचलन","बारंबारता सारणी"],
    ex:{cricket:["बल्लेबाज़","बल्लेबाज","क्रिकेट"],marks:["परीक्षा अंक","परीक्षा के अंक"],bolts:["बोल्ट"],weather:["तापमान","मौसम"]},
    param:{},
    vrb:["प्रसरण","विचरण गुणांक","अधिक स्थिर","माध्य विचलन"],mdw:["माध्य विचलन"],frw:["बारंबारता","वर्गीकृत आँकड़"]},
  te:{law:["విస్తృతి","ప్రామాణిక విచలనం","విచలన గుణకం","నిలకడ","సగటు విచలనం","పౌనఃపున్య పట్టిక"],
    ex:{cricket:["బ్యాట్స్‌మన్","బ్యాట్స్‌మెన్","క్రికెట్"],marks:["పరీక్ష మార్కులు","మార్కుల"],bolts:["బోల్టు","బోల్ట్"],weather:["ఉష్ణోగ్రత","వాతావరణ"]},
    param:{},
    vrb:["విస్తృతి","విచలన గుణకం","నిలకడ","సగటు విచలనం"],mdw:["సగటు విచలన"],frw:["పౌనఃపున్య","వర్గీకృత దత్తాంశ"]},
  ta:{law:["பரவற்படி","திட்ட விலக்கம்","மாறுபாட்டுக் கெழு","நிலைத்தன்மை","சராசரி விலக்கம்","நிகழ்வெண் அட்டவணை"],
    ex:{cricket:["மட்டையாளர்","கிரிக்கெட்"],marks:["தேர்வு மதிப்பெண்","மதிப்பெண்கள்"],bolts:["மரையாணி","போல்ட்"],weather:["வெப்பநிலை","வானிலை"]},
    param:{},
    vrb:["பரவற்படி","மாறுபாட்டுக் கெழு","நிலைத்தன்மை","சராசரி விலக்கம்"],mdw:["சராசரி விலக்க"],frw:["நிகழ்வெண்","தொகுக்கப்பட்ட"]},
  kn:{law:["ಪ್ರಸರಣ","ಮಾನಕ ವಿಚಲನೆ","ವ್ಯತ್ಯಾಸ ಗುಣಾಂಕ","ಸ್ಥಿರತೆ","ಸರಾಸರಿ ವಿಚಲನೆ","ಆವೃತ್ತಿ ಕೋಷ್ಟಕ"],
    ex:{cricket:["ಬ್ಯಾಟ್ಸ್‌ಮನ್","ಕ್ರಿಕೆಟ್"],marks:["ಪರೀಕ್ಷೆಯ ಅಂಕ","ಅಂಕಗಳು"],bolts:["ಬೋಲ್ಟ್"],weather:["ತಾಪಮಾನ","ಹವಾಮಾನ"]},
    param:{},
    vrb:["ಪ್ರಸರಣ","ವ್ಯತ್ಯಾಸ ಗುಣಾಂಕ","ಸ್ಥಿರತೆ","ಸರಾಸರಿ ವಿಚಲನೆ"],mdw:["ಸರಾಸರಿ ವಿಚಲನೆ"],frw:["ಆವೃತ್ತಿ","ವರ್ಗೀಕೃತ ದತ್ತಾಂಶ"]}
}
});
})(window.TB);
