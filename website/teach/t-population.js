// Population Growth (exponential & logistic) — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,label,rr,sky,readout,pick}=TB;
const ID='population', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)

// G3-GB additions (US 11-12)  GB3_DONE
const GBJ='⁠', gbz=s=>String(s).replace(/([A-Za-z])(?=[A-Z])/g,'$1'+GBJ);

function GBT(p,r,ex){ return [tx('gb.d1')]; }
function GBP(p,r,ex){ const {fmt,pick,rint}=TB; return []; }
// J-curve: N = N₀(1 + r)^t.  S-curve (logistic): N = K ÷ (1 + (K − N₀)/N₀ · (1 + r)^(−t)) — same start, levels off at K
const jN=(p,t)=>p.n0*Math.pow(1+p.r/100,t);
const sN=(p,t)=>p.K/(1+(p.K-p.n0)/p.n0*Math.pow(1+p.r/100,-t));
// disturbance mode (MS-LS2-4): halfway through, a drought (🌵) or an invasive species (🐍) cuts the carrying capacity
const DK={'—':1,'🌵':0.5,'🐍':0.35}, DN={'🌵':'dr','🐍':'inv'}, dk=p=>DK[p.dist]||1;
const nAt=(p,t)=>{ const f=dk(p), t1=p.T/2; if(f===1||t<=t1) return sN(p,t); const N1=sN(p,t1), K2=p.K*f; return K2/(1+(K2-N1)/N1*Math.pow(1+p.r/100,-(t-t1))); };
const H=i=>{ const s=Math.sin(i*127.1+311.7)*43758.5453; return s-Math.floor(s); };   // fixed scatter for the icons
TB.topic({
id:ID, subj:'bio', ord:15, short:'ΔN = r·N·(1 − N/K)',
hint:[],
route:[{kw:'pop',s:6}],   // carrying capacity / logistic / J- and S-curve words
formula:'ΔN = r·N·(1 − N/K)',
params:{ n0:{l:'p.n0',u:'',min:1,max:5000,step:1}, r:{l:'p.r',u:'%',min:1,max:100,step:1}, K:{l:'p.K',u:'',min:50,max:100000,step:50}, T:{l:'p.T',u:'',min:1,max:50,step:1}, dist:{l:'p.dist',choice:['—','🌵','🐍']} },
examples:[
  {id:'milk',set:{n0:100,r:100,K:100000,T:12,dist:'—'},step:'m20'},
  {id:'deer',set:{n0:50,r:30,K:600,T:15,dist:'—'},step:'yr'},
  {id:'fish',set:{n0:20,r:50,K:400,T:10,dist:'—'},step:'mo'},
  {id:'city',set:{n0:500,r:4,K:5000,T:40,dist:'—'},step:'yr'},
  {id:'drought',set:{n0:50,r:30,K:600,T:30,dist:'🌵'},step:'yr'}
],
calc(p){ const Ke=p.K*dk(p), n=nAt(p,p.T), e=jN(p,p.T), d=p.r/100*n*(1-n/Ke), g=p.r/100*p.K/4;
  const tH=p.n0<p.K/2?Math.log((p.K-p.n0)/p.n0)/Math.log(1+p.r/100):0;
  return {n,e,d,g,h:p.K/2,tH,Ke,n1:sN(p,p.T/2)}; },
vals(p,r,ex){ const u=tx('u.'+ex.id), st=tx('st.'+ex.step);
  return [[tx('p.n0'),fmt(p.n0)+' '+u],[tx('p.r'),fmt(p.r)+' % / '+st],[tx('p.K'),fmt(p.K)+' '+u],[tx('p.T'),fmt(p.T)+' × '+st],[tx('v.n'),fmt(r.n,0)+' '+u],[tx('v.e'),fmt(r.e,0)+' '+u],[tx('v.d'),fmt(r.d,1)+' / '+st],[tx('v.half'),tx('v.halfv',{h:fmt(r.h,0),t:fmt(r.tH,1)})]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const u=tx('u.'+ex.id), st=tx('st.'+ex.step), out=[], g=1+p.r/100, T=fmt(p.T), S=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and words from the board are filled in with {placeholders}.
  const span=ex.step==='m20'?S('spMin',{m:fmt(p.T*20)}):S((ex.step==='mo'?'spMo':'spYr')+(p.T===1?'1':''),{T});
  const e=r.e>=1e12?S('huge'):r.e>=1e9?S('bil',{b:fmt(r.e/1e9,1),cr:fmt(r.e/1e7,0)}):fmt(r.e,0);
  const v={u,st,T,span,n0:fmt(p.n0),r:fmt(p.r),K:fmt(p.K),g:fmt(g,2),e,h:fmt(p.T/2),Ke:fmt(r.Ke,0),n:fmt(r.n,0)};
  out.push(S('who.'+(['milk','deer','fish','city','drought'].includes(ex.id)?ex.id:'any'),v)+' '+S('every',v)+' '+S(p.T===1?'look1':'look',v));
  out.push(S('pop',v));
  out.push(S('J',v));
  if(dk(p)<1) out.push(S(p.n0>p.K?'dFall':'dS')+' '+S(p.dist==='🌵'?'dDr':'dInv',v)+' '+S('dEnd',v));
  else if(p.n0>p.K) out.push(S('fall',v));
  else out.push(S(r.n>=0.99*p.K?'sK':'s',v));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ return this._gbt0(p,r,ex).concat(GBT(p,r,ex)); },
_gbt0(p,r,ex){ const u=tx('u.'+ex.id), st=tx('st.'+ex.step);
  return [tx('t1',{n0:fmt(p.n0),u,r:fmt(p.r),st,T:fmt(p.T),e:fmt(r.e,0)}),tx('t2',{K:fmt(p.K),u,T:fmt(p.T),n:fmt(r.n,0)}),tx('t3.'+ex.id),tx('t4',{h:fmt(r.h,0),g:fmt(r.g,1),st}),tx('t5'),tx('t6',{u}),dk(p)<1?tx('t7d',{t:fmt(p.T/2),c:tx('dist.'+DN[p.dist]),K:fmt(p.K),K2:fmt(r.Ke),n1:fmt(r.n1,0),n:fmt(r.n,0),u}):tx('t7')]; },
draw(c,W,H0,p,r,t,ex){
  sky(c,W,H0,THEME.sky2,THEME.sky);
  const id=ex.id, fin=t>=999, tau=fin?p.T:p.T*clamp((t%7)/5,0,1), nt=nAt(p,tau), top=Math.max(p.K,p.n0), u=tx('u.'+id);
  // ---- left: the habitat; the number of icons follows N at the time shown
  c.save(); rr(c,10,60,440,470,14); c.clip();
  const icons=(max,f)=>{ const k=Math.round(clamp(nt/top,0,1)*max); for(let i=0;i<k;i++) f(i); };
  if(id==='milk'){ c.fillStyle='#d7ccc8'; c.fillRect(10,60,440,470); c.fillStyle='#8d6e63'; c.fillRect(10,470,440,60);
    c.fillStyle='#fffde7'; rr(c,110,130,240,340,18); c.fill(); c.strokeStyle='#90a4ae'; c.lineWidth=4; c.stroke();
    icons(160,i=>{ const x=128+H(i)*204, y=150+H(i+500)*300, a=H(i+900)*3+t*0.3; c.save(); c.translate(x,y); c.rotate(a); c.fillStyle='#43a047'; rr(c,-6,-2.5,12,5,2.5); c.fill(); c.restore(); }); }
  else if(id==='deer'||id==='drought'){ c.fillStyle=dk(p)<1&&tau>p.T/2?(p.dist==='🌵'?'#d7c27a':'#c5e1a5'):'#a5d6a7'; c.fillRect(10,60,440,470); c.fillStyle='#2e7d32'; for(let i=0;i<7;i++){ const x=30+i*65; c.beginPath(); c.moveTo(x,150); c.lineTo(x+28,80); c.lineTo(x+56,150); c.fill(); }
    icons(60,i=>{ const x=40+H(i)*370+Math.sin(t*0.6+i)*6, y=180+H(i+40)*320; c.fillStyle='#a1662f'; c.beginPath(); c.ellipse(x,y,14,8,0,0,7); c.fill(); c.fillRect(x-10,y+4,3,12); c.fillRect(x+8,y+4,3,12); c.beginPath(); c.arc(x+14,y-9,5,0,7); c.fill(); c.strokeStyle='#5d4037'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x+14,y-13); c.lineTo(x+11,y-22); c.moveTo(x+16,y-13); c.lineTo(x+20,y-22); c.stroke(); }); }
  else if(id==='fish'){ c.fillStyle='#c5e1a5'; c.fillRect(10,60,440,470); c.fillStyle='#4fc3f7'; c.beginPath(); c.ellipse(230,310,200,200,0,0,7); c.fill(); c.strokeStyle='#0288d1'; c.lineWidth=3; c.stroke();
    icons(70,i=>{ const a=H(i)*6.28+t*0.4*(i%2?1:-1), rr0=30+H(i+70)*150, x=230+Math.cos(a)*rr0, y=310+Math.sin(a)*rr0*0.9, d=i%2?1:-1; c.fillStyle='#ff8f00'; c.beginPath(); c.ellipse(x,y,10,5,0,0,7); c.fill(); c.beginPath(); c.moveTo(x-8*d,y); c.lineTo(x-15*d,y-5); c.lineTo(x-15*d,y+5); c.fill(); }); }
  else { c.fillStyle='#b0bec5'; c.fillRect(10,60,440,470); c.fillStyle='#78909c'; c.fillRect(10,440,440,90);
    const nb=Math.round(clamp(nt/top,0,1)*28);   // later buildings are taller and stand behind: draw them first
    for(let i=nb-1;i>=0;i--){ const col=i%7, lay=Math.floor(i/7), x=22+col*61+lay*14, h=60+lay*70+H(i)*40; c.fillStyle=['#5c6bc0','#26a69a','#8d6e63','#7e57c2'][lay];
      c.fillRect(x,440-h,46,h); c.fillStyle='rgba(255,255,255,0.6)'; for(let k=0;k<3;k++) for(let j=0;j<Math.floor(h/30);j++) c.fillRect(x+8+k*12,450-h+j*30,6,8); }
    c.fillStyle='#37474f'; for(let i=0;i<12;i++){ const x=20+((t*40+i*37)%420); c.beginPath(); c.arc(x,470+(i%3)*18,4,0,7); c.fill(); } }
  c.restore();
  label(c,tx('c.now',{t:fmt(tau,1),n:fmt(nt,0),u}),230,36,THEME.ink,15);
  // ---- right: J-curve (no limit) and S-curve (levels off at K)
  readout(c,['ΔN = r·N·(1 − N/K)',tx('c.s',{n:fmt(r.n,0)}),tx('c.j',{n:fmt(r.e,0)})],470,10);
  const gx=540, gw=380, gt=150, gh=300, gb=gt+gh, ym=top*1.25, X=v=>gx+gw*v/p.T, Y=v=>gb-gh*clamp(v/ym,0,1.04);
  c.fillStyle=THEME.panel; rr(c,465,gt-26,485,gh+90,12); c.fill();
  c.setLineDash([7,5]); c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.moveTo(gx,Y(p.K)); c.lineTo(gx+gw,Y(p.K)); c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.force; c.lineWidth=2.5; c.setLineDash([4,4]); c.beginPath(); let jx=gx+gw, jy=Y(jN(p,p.T));
  for(let i=0;i<=80;i++){ const v=p.T*i/80, n=jN(p,v); if(n>ym){ jx=X(v); jy=Y(ym); c.lineTo(jx,jy); break; } i?c.lineTo(X(v),Y(n)):c.moveTo(X(v),Y(n)); } c.stroke(); c.setLineDash([]);
  c.strokeStyle=THEME.vel; c.lineWidth=3.5; c.beginPath(); for(let i=0;i<=80;i++){ const v=p.T*i/80; i?c.lineTo(X(v),Y(nAt(p,v))):c.moveTo(X(v),Y(nAt(p,v))); } c.stroke();
  if(dk(p)<1){ const xd=X(p.T/2); c.setLineDash([3,4]); c.strokeStyle=THEME.fric; c.lineWidth=2; c.beginPath(); c.moveTo(xd,gt); c.lineTo(xd,gb); c.moveTo(xd,Y(r.Ke)); c.lineTo(gx+gw,Y(r.Ke)); c.stroke(); c.setLineDash([]); label(c,p.dist+' '+tx('dist.'+DN[p.dist]),clamp(xd,gx+60,gx+gw-60),gt+8,THEME.fric,13); }
  c.fillStyle=THEME.gold; c.beginPath(); c.arc(X(tau),Y(nt),7,0,7); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(gx,gt-10); c.lineTo(gx,gb); c.lineTo(gx+gw,gb); c.stroke();
  c.fillStyle=THEME.muted; c.font='700 11px '+CF; c.textAlign='right'; c.fillText('0',gx-5,gb+4); c.fillText(fmt(ym,0),gx-5,gt+4,70);
  c.textAlign='center'; c.fillText('0',gx,gb+15); c.fillText(fmt(p.T),gx+gw,gb+15);
  c.fillStyle=THEME.ink; c.font='800 12px '+CF; c.fillText(tx('c.time',{st:tx('st.'+ex.step)}),gx+gw/2,gb+32,gw);
  label(c,tx('c.K',{K:fmt(p.K)}),gx+gw-70,clamp(Y(p.K)-14,gt-6,gb-30),THEME.gold,13);
  label(c,tx('c.jl'),clamp(jx-30,gx+40,gx+gw-40),clamp(jy+18,gt,gb-60),THEME.force,13);
  label(c,tx('c.sl'),gx+gw*0.8,clamp(Y(nAt(p,p.T*0.8))+22,gt+20,gb-12),THEME.vel,13);
},
problems(p,r,ex){
  const u=tx('u.'+ex.id), st=tx('st.'+ex.step), f=1-r.n/r.Ke;
  const cur={from:true,q:tx('q1',{n:fmt(r.n,0),u,K:fmt(r.Ke),r:fmt(p.r),st}),steps:[tx('s1a',{n:fmt(r.n,0),K:fmt(r.Ke),f:fmt(f,3)}),`ΔN = ${fmt(p.r/100,2)} × ${fmt(r.n,0)} × ${fmt(f,3)} = ${fmt(r.d,1)}`],ans:tx('a1',{d:fmt(r.d,1),u,st})};
  const n2=pick([50,100,200,500]), h2=pick([1,2,3]), k2=3*h2, e2=n2*Math.pow(2,k2);
  const q2={q:tx('q2',{n:n2,h:h2}),steps:[tx('s2a',{h:h2,k:k2}),`${n2} × 2^${k2} = ${n2} × ${fmt(Math.pow(2,k2))} = ${fmt(e2)}`],ans:tx('a2',{n:fmt(e2)})};
  const r3=pick([20,30,40]), K3=pick([400,600,800,1000]), N3=K3*pick([0.25,0.5,0.75]), d3=r3/100*N3*(1-N3/K3);
  const q3={q:tx('q3',{r:r3,K:K3,n:N3}),steps:[`1 − ${N3}/${K3} = ${fmt(1-N3/K3,2)}`,`ΔN = ${fmt(r3/100,2)} × ${N3} × ${fmt(1-N3/K3,2)} = ${fmt(d3,1)}`],ans:tx('a3',{d:fmt(d3,1)})};
  const K4=pick([200,400,600,1000]), r4=pick([20,40,50]), g4=r4/100*K4/4;
  const q4={q:tx('q4',{K:K4,r:r4}),steps:[tx('s4a',{h:K4/2}),`ΔN = ${fmt(r4/100,2)} × ${K4/2} × (1 − ½) = ${fmt(g4,1)}`],ans:tx('a4',{h:K4/2,g:fmt(g4,1)})};
  const N5=pick([80,120,200,250]), B5=pick([30,40,60]), I5=pick([5,10,15]), D5=pick([20,25,35]), E5=pick([4,8,12]), x5=N5+B5+I5-D5-E5;
  const q5={q:tx('q5',{N:N5,B:B5,I:I5,D:D5,E:E5}),steps:[tx('s5a'),`${N5} + (${B5} + ${I5}) − (${D5} + ${E5}) = ${x5}`],ans:tx('a5',{x:x5})};
  const N6=pick([2000,4000,5000,8000]), B6=N6*pick([12,18,24])/1000, D6=N6*pick([8,12,15])/1000, b6=B6/N6*1000, d6=D6/N6*1000;
  const q6={q:tx('q6',{N:N6,B:fmt(B6),D:fmt(D6)}),steps:[tx('s6a',{B:fmt(B6),N:N6,b:fmt(b6)}),tx('s6b',{D:fmt(D6),N:N6,d:fmt(d6)})],ans:tx('a6',{b:fmt(b6),d:fmt(d6),grow:tx(b6>d6?'gr.up':b6<d6?'gr.down':'gr.same')})};
  const N7=pick([100,150,200,300]), F7=N7*pick([40,50,60,70])/100, M7=N7-F7;
  const q7={q:tx('q7',{N:N7,F:F7}),steps:[tx('s7a',{N:N7,F:F7,M:M7}),`${F7} ÷ ${M7} × 1000 = ${fmt(F7/M7*1000,0)} · ${F7} ÷ ${N7} × 100 = ${fmt(F7/N7*100,0)} %`],ans:tx('a7',{r:fmt(F7/M7*1000,0),p:fmt(F7/N7*100,0)})};
  const K8=pick([400,600,800,1000]), f8=pick([25,40,50,60]), k8=K8*(100-f8)/100;
  const q8={q:tx('q8',{K:K8,f:f8}),steps:[`K₂ = ${K8} × (1 − ${fmt(f8/100,2)}) = ${fmt(k8)}`,`${K8} − ${fmt(k8)} = ${fmt(K8-k8)}`],ans:tx('a8',{K:fmt(k8),d:fmt(K8-k8)})};
  return [cur,q2,q3,q4,q5,q6,q7,q8];
},
pickEx(x){ const K=this.kw||{}, w=[].concat(...Object.keys(K).map(l=>(K[l].drw||[]).concat(K[l].inv||[]))); return w.some(v=>x.q.includes(v.toLowerCase()))?this.examples.find(e=>e.id==='drought'):null; },
parse(q,nums,setP,x){
  const low=x.raw.toLowerCase(), step=x.ex.step, K=x.KW;
  const aft=n=>low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim().slice(0,14), bef=n=>low.slice(Math.max(0,n.at-26),n.at);
  const per={m20:{hr:3,min:1/20,yr:0,mo:0},yr:{hr:0,min:0,yr:1,mo:1/12},mo:{hr:0,min:0,yr:12,mo:1}}[step||'yr'];
  const sw=(a,l)=>(l||[]).some(w=>a.startsWith(w));   // the word right after the number
  nums.forEach(n=>{ if(n.kind) return; const a=aft(n);
    if(/^%/.test(a)||sw(a,K.pctw)){ setP('r',n.v); n.kind='used'; return; }
    for(const [w,k] of [['hourw','hr'],['minw','min'],['yearw','yr'],['monthw','mo'],['stepw','st']]) if(sw(a,K[w])){ const f=k==='st'?1:per[k]; if(f) setP('T',Math.round(n.v*f)); n.kind='used'; return; } });
  nums.forEach(n=>{ if(n.kind) return; if(x.has(bef(n),K.capw)){ setP('K',n.v); n.kind='used'; } });
  const rest=nums.filter(n=>!n.kind); if(rest.length){ setP('n0',rest[0].v); rest[0].kind='used'; }
  if(x.has(q,K.drw)) setP('dist','🌵',tx('p.dist')+': 🌵 '+tx('dist.dr')); else if(x.has(q,K.inv)) setP('dist','🐍',tx('p.dist')+': 🐍 '+tx('dist.inv')); },
tests:[
  ["en","bacteria in milk: start 100, growth 100% per step, carrying capacity 100000, after 4 hours","milk",{"n0":100,"r":100,"K":100000,"T":12}],
  ["en","deer in a wildlife reserve: 50 deer, grow 30% a year, carrying capacity 600, after 15 years","deer",{"n0":50,"r":30,"K":600,"T":15}],
  ["en","logistic growth of fish in a village pond: 20 fish, 50% per month, the pond can hold 400, after 10 months","fish",{"n0":20,"r":50,"K":400,"T":10}],
  ["en","city population growth: 500 thousand people, 4% a year, carrying capacity 5000 thousand, after 40 years","city",{"n0":500,"r":4,"K":5000,"T":40}],
  ["es","ciervos en una reserva: 50 ciervos, crecen 30% al año, capacidad de carga 600, después de 15 años","deer",{"n0":50,"r":30,"K":600,"T":15}],
  ["es","bacterias en la leche: curva S, empiezan 100, 100% por paso, capacidad de carga 100000, 4 horas","milk",{"n0":100,"r":100,"K":100000,"T":12}],
  ["hi","गाँव के तालाब में मछलियाँ: 20 मछलियाँ, हर महीने 50%, वहन क्षमता 400, 10 महीने बाद","fish",{"n0":20,"r":50,"K":400,"T":10}],
  ["hi","शहर की जनसंख्या वृद्धि: 500 हज़ार लोग, हर साल 4%, वहन क्षमता 5000, 40 साल बाद","city",{"n0":500,"r":4,"K":5000,"T":40}],
  ["te","నగర జనాభా పెరుగుదల: 500 వేల మంది, ఏటా 4%, వాహక సామర్థ్యం 5000, 40 సంవత్సరాల తర్వాత","city",{"n0":500,"r":4,"K":5000,"T":40}],
  ["te","చెరువులో చేపల జనాభా: 20 చేపలు, నెలకు 50%, వాహక సామర్థ్యం 400, 10 నెలల తర్వాత","fish",{"n0":20,"r":50,"K":400,"T":10}],
  ["ta","பாலில் பாக்டீரியா இனத்தொகை: தொடக்கம் 100, ஒவ்வொரு படிக்கும் 100%, தாங்குதிறன் 100000, 4 மணி நேரம் கழித்து","milk",{"n0":100,"r":100,"K":100000,"T":12}],
  ["ta","சரணாலயத்தில் மான்கள் இனத்தொகை: 50 மான்கள், ஆண்டுக்கு 30%, தாங்குதிறன் 600, 15 ஆண்டுகள் கழித்து","deer",{"n0":50,"r":30,"K":600,"T":15}],
  ["kn","ಅಭಯಾರಣ್ಯದಲ್ಲಿ ಜಿಂಕೆಗಳ ಸಮಷ್ಟಿ: 50 ಜಿಂಕೆ, ವರ್ಷಕ್ಕೆ 30%, ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ 600, 15 ವರ್ಷಗಳ ನಂತರ","deer",{"n0":50,"r":30,"K":600,"T":15}],
  ["kn","ನಗರದ ಜನಸಂಖ್ಯೆ ಬೆಳವಣಿಗೆ: 500 ಸಾವಿರ ಜನ, ವರ್ಷಕ್ಕೆ 4%, ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ 5000, 40 ವರ್ಷಗಳ ನಂತರ","city",{"n0":500,"r":4,"K":5000,"T":40}],
  ["en","drought disturbance: deer herd of 50, grows 30% a year, carrying capacity 600, after 30 years","drought",{"n0":50,"r":30,"K":600,"T":30,"dist":"🌵"}],
  ["en","an invasive species arrives in the reserve: 50 deer, 30% a year, carrying capacity 600, after 30 years","drought",{"n0":50,"r":30,"K":600,"T":30,"dist":"🐍"}],
  ["es","sequía en la reserva: 50 ciervos, 30% al año, capacidad de carga 600, después de 30 años","drought",{"n0":50,"r":30,"K":600,"T":30,"dist":"🌵"}],
  ["hi","सूखे का प्रभाव: 50 हिरण, हर साल 30%, वहन क्षमता 600, 30 साल बाद","drought",{"n0":50,"r":30,"K":600,"T":30,"dist":"🌵"}],
  ["te","కరువు ప్రభావం: 50 జింకలు, ఏటా 30%, వాహక సామర్థ్యం 600, 30 సంవత్సరాల తర్వాత","drought",{"n0":50,"r":30,"K":600,"T":30,"dist":"🌵"}],
  ["ta","வறட்சியின் தாக்கம்: 50 மான்கள், ஆண்டுக்கு 30%, தாங்குதிறன் 600, 30 ஆண்டுகள் கழித்து","drought",{"n0":50,"r":30,"K":600,"T":30,"dist":"🌵"}],
  ["kn","ಬರಗಾಲದ ಪರಿಣಾಮ: 50 ಜಿಂಕೆ, ವರ್ಷಕ್ಕೆ 30%, ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ 600, 30 ವರ್ಷಗಳ ನಂತರ","drought",{"n0":50,"r":30,"K":600,"T":30,"dist":"🌵"}]
],
i18n:{
 en:{
  "sw.who.milk":"{n0} bacteria (germs too small to see) get into a jug of milk.","sw.who.deer":"{n0} deer live in a nature reserve.","sw.who.drought":"{n0} deer live in a nature reserve.","sw.who.fish":"{n0} fish are put in a village pond.","sw.who.city":"A city has {n0} thousand people.","sw.who.any":"{n0} {u} live here.","sw.every":"Every {st} their number grows by {r} %.","sw.look1":"We look again after {T} step ({span}).","sw.look":"We look again after {T} steps ({span}).","sw.spMin":"{m} minutes","sw.spMo1":"{T} month","sw.spMo":"{T} months","sw.spYr1":"{T} year","sw.spYr":"{T} years","sw.huge":"more than a million million","sw.bil":"{b} billion","sw.pop":"A <b>population</b> is all the living things of one kind in one place. But a place has only so much food and space: the most it can feed is its <b>carrying capacity</b>, here {K} {u}.","sw.J":"With no limit: multiply by {g} each step. {n0} × {g}, {T} times ≈ <b>{e}</b> {u}. This shoots up like the letter J.","sw.dFall":"With limits it falls towards the carrying capacity.","sw.dS":"With limits it grows like an S.","sw.dDr":"But halfway (step {h}), a drought halves the food: the carrying capacity falls from {K} to {Ke}.","sw.dInv":"But halfway (step {h}), an invasive species moves in and takes food: the carrying capacity falls from {K} to {Ke}.","sw.dEnd":"So the population ends at <b>{n}</b> {u}.","sw.fall":"It starts with more than the place can feed, so with limits the number <b>falls</b> towards {K}: after {T} steps, <b>{n}</b> {u}.","sw.s":"With limits, growth slows as food runs short and levels off like an S: after {T} steps there are <b>{n}</b> {u}.","sw.sK":"With limits, growth slows as food runs short and levels off like an S: after {T} steps there are <b>{n}</b> {u}, almost the carrying capacity.","sw.try":"Try it: lower the carrying capacity slider and watch the blue S-curve level off lower, while the red J-curve keeps climbing.",
  "gb.d1":"Density-dependent factors (food, space, disease, predators) bite harder as the population gets crowded, so they pull it toward the carrying capacity K. Density-independent factors (drought, frost, fire, floods) kill the same fraction whatever the density.",
  "t5":"Population attributes: natality (birth rate) and mortality (death rate) per individual, the sex ratio (e.g. 60 % females, 40 % males) and the age structure. An age pyramid of pre-reproductive, reproductive and post-reproductive groups shows the future: a wide base = expanding, a bell shape = stable, a narrow base = declining.",
  "t6":"Density changes by four processes: Nₜ₊₁ = Nₜ + (B + I) − (D + E) — births and immigration add, deaths and emigration remove. The growth rate r on this board is the net result (births − deaths per individual) for {u}.",
  "p.dist":"disturbance (halfway)","dist.dr":"drought: food halves","dist.inv":"invasive species takes food","ex.drought":"🌵 Drought hits a deer reserve","u.drought":"deer","t3.drought":"Halfway through, a drought halves the grass, so K falls from 600 to 300 deer. Ask: which deer die first, and what happens when the rains return?","t7":"Ask: what would a drought, a new predator or an invasive species do to K? Choose 🌵 or 🐍 under 'disturbance' to see the curve change.","t7d":"At step {t} the habitat changes ({c}): the carrying capacity drops from {K} to {K2} {u}. The population was {n1} and moves towards the new limit, reaching about {n}. Changes to physical parts (water, temperature) or living parts (food, predators, disease, invasive species) of an ecosystem change K, and so the size of populations.","q8":"A lake supports {K} fish. An invasive species takes {f}% of their food, so the carrying capacity falls by the same share. What is the new K, and how many fish will the lake lose if the population was at K?","a8":"K₂ = {K}; about {d} fish lost",
  "q5":"A pond has {N} frogs. In a year there are {B} births, {I} frogs arrive (immigration), {D} die and {E} leave (emigration). What is the population next year?",
  "s5a":"Nₜ₊₁ = Nₜ + (B + I) − (D + E)",
  "a5":"{x} frogs",
  "q6":"A village of {N} people records {B} births and {D} deaths in a year. What are the birth rate and death rate per 1000 people, and is the population growing?",
  "s6a":"Birth rate = {B} ÷ {N} × 1000 = {b} per 1000",
  "s6b":"Death rate = {D} ÷ {N} × 1000 = {d} per 1000",
  "a6":"{b} and {d} per 1000: {grow}",
  "gr.up":"growing",
  "gr.down":"shrinking",
  "gr.same":"steady",
  "q7":"A herd of {N} deer has {F} females. What is the sex ratio (females per 1000 males), and what percentage are females?",
  "s7a":"Males = {N} − {F} = {M}",
  "a7":"{r} females per 1000 males ({p} % females)",
  "name":"Population Growth",
  "fsub":"growth each step = growth rate × population × (1 − population ÷ carrying capacity K)",
  "idea":"With plenty of food and space a population grows by the same percentage every step: a J-shaped curve that shoots up. Real habitats have limits, so growth slows as N gets near the carrying capacity K: an S-shaped curve.",
  "p.n0":"starting population N₀","p.r":"growth rate r","p.K":"carrying capacity K","p.T":"time",
  "ex.milk":"🥛 Bacteria in milk","ex.deer":"🦌 Deer in a reserve","ex.fish":"🐟 Fish in a village pond","ex.city":"🏙️ A growing city",
  "u.milk":"bacteria","u.deer":"deer","u.fish":"fish","u.city":"thousand people",
  "st.m20":"20 min","st.yr":"year","st.mo":"month",
  "v.n":"population now (S-curve)","v.e":"with no limit (J-curve)","v.d":"growth now","v.half":"fastest growth at","v.halfv":"N = {h} (after {t} steps)",
  "c.now":"step {t}: {n} {u}","c.s":"S-curve: N = {n}","c.j":"J-curve: N = {n}","c.time":"time (steps of {st})","c.K":"K = {K}","c.jl":"J: no limit","c.sl":"S: levels off",
  "t1":"Start with {n0} {u}, growing {r} % every {st}. With no limit, after {T} steps there would be {e} — the J-curve.",
  "t2":"Food and space are limited (K = {K} {u}), so growth slows down: after {T} steps there are {n} — the S-curve.",
  "t3.milk":"Bacteria can double every 20 minutes in warm milk. That is why milk goes sour on the table but lasts days in the fridge.",
  "t3.deer":"With no tigers and little grass, deer numbers level off near K. Ask: what happens to K if half the grassland is lost?",
  "t3.fish":"A pond has only so much food and oxygen. Fish farmers stock fewer fish than K so that they grow well.",
  "t3.city":"A city grows fast at first; later water, housing and jobs limit it. Ask: what is the carrying capacity of your town?",
  "t4":"Growth is fastest at N = K/2 = {h}: about {g} per {st}. Near K, births and deaths balance.",
  "q1":"On the board: N = {n} {u}, K = {K}, growth rate {r} % per {st}. How much does the population grow in the next step?",
  "s1a":"1 − N/K = 1 − {n}/{K} = {f}",
  "a1":"about {d} {u} per {st}",
  "q2":"{n} bacteria are left in warm milk. They double every 20 minutes. How many are there after {h} hours (no limit)?",
  "s2a":"{h} hours = {k} doublings",
  "a2":"{n} bacteria",
  "q3":"A deer population grows at {r} % a year. The reserve's carrying capacity is {K}. There are {n} deer now. How many more deer next year?",
  "a3":"about {d} deer",
  "q4":"A pond can hold {K} fish (K). The growth rate is {r} % a month. At what population is growth fastest, and how fast?",
  "s4a":"Fastest growth at N = K/2 = {h}",
  "a4":"at N = {h}: about {g} fish a month"
 },
 es:{
  "sw.who.milk":"{n0} bacterias (microbios demasiado pequeños para verlos) entran en una jarra de leche.","sw.who.deer":"{n0} ciervos viven en una reserva natural.","sw.who.drought":"{n0} ciervos viven en una reserva natural.","sw.who.fish":"Se echan {n0} peces en el estanque de un pueblo.","sw.who.city":"Una ciudad tiene {n0} mil personas.","sw.who.any":"Aquí viven {n0} {u}.","sw.every":"Cada {st} su número crece un {r} %.","sw.look1":"Volvemos a mirar después de {T} paso ({span}).","sw.look":"Volvemos a mirar después de {T} pasos ({span}).","sw.spMin":"{m} minutos","sw.spMo1":"{T} mes","sw.spMo":"{T} meses","sw.spYr1":"{T} año","sw.spYr":"{T} años","sw.huge":"más de un billón","sw.bil":"{b} mil millones","sw.pop":"Una <b>población</b> son todos los seres vivos de una misma clase en un lugar. Pero un lugar tiene comida y espacio limitados: lo máximo que puede alimentar es su <b>capacidad de carga</b>, aquí {K} {u}.","sw.J":"Sin límite: se multiplica por {g} en cada paso. {n0} × {g}, {T} veces ≈ <b>{e}</b> {u}. Esto se dispara como la letra J.","sw.dFall":"Con límites, baja hacia la capacidad de carga.","sw.dS":"Con límites, crece como una S.","sw.dDr":"Pero a mitad de camino (paso {h}), una sequía reduce la comida a la mitad: la capacidad de carga baja de {K} a {Ke}.","sw.dInv":"Pero a mitad de camino (paso {h}), llega una especie invasora y se lleva comida: la capacidad de carga baja de {K} a {Ke}.","sw.dEnd":"Así que la población termina en <b>{n}</b> {u}.","sw.fall":"Empieza con más de lo que el lugar puede alimentar, así que con límites el número <b>baja</b> hacia {K}: después de {T} pasos, <b>{n}</b> {u}.","sw.s":"Con límites, el crecimiento se frena al faltar comida y se aplana como una S: después de {T} pasos hay <b>{n}</b> {u}.","sw.sK":"Con límites, el crecimiento se frena al faltar comida y se aplana como una S: después de {T} pasos hay <b>{n}</b> {u}, casi la capacidad de carga.","sw.try":"Pruébalo: baja el control de capacidad de carga y mira cómo la curva S azul se aplana más abajo, mientras la curva J roja sigue subiendo.",
  "gb.d1":"Los factores dependientes de la densidad (alimento, espacio, enfermedades, depredadores) actúan con más fuerza cuanto más llena está la población, y la llevan hacia la capacidad de carga K. Los independientes de la densidad (sequía, heladas, incendios, inundaciones) matan la misma fracción sea cual sea la densidad.",
  "t5":"Atributos de una población: natalidad (tasa de nacimientos) y mortalidad (tasa de muertes) por individuo, la proporción de sexos (p. ej. 60 % hembras, 40 % machos) y la estructura de edades. Una pirámide de edades con grupos prerreproductivo, reproductivo y posreproductivo muestra el futuro: base ancha = en expansión, forma de campana = estable, base estrecha = en declive.",
  "t6":"La densidad cambia por cuatro procesos: Nₜ₊₁ = Nₜ + (B + I) − (D + E): nacimientos e inmigración suman; muertes y emigración restan. La tasa de crecimiento r de esta pizarra es el resultado neto (nacimientos − muertes por individuo) para {u}.",
  "p.dist":"perturbación (a mitad)","dist.dr":"sequía: la comida se reduce a la mitad","dist.inv":"especie invasora quita comida","ex.drought":"🌵 Sequía en una reserva de ciervos","u.drought":"ciervos","t3.drought":"A mitad del tiempo una sequía reduce el pasto a la mitad, y K baja de 600 a 300 ciervos. Pregunta: ¿qué ciervos mueren primero y qué pasa cuando vuelven las lluvias?","t7":"Pregunta: ¿qué haría con K una sequía, un nuevo depredador o una especie invasora? Elige 🌵 o 🐍 en «perturbación» para ver cómo cambia la curva.","t7d":"En el paso {t} cambia el hábitat ({c}): la capacidad de carga baja de {K} a {K2} {u}. La población era {n1} y se acerca al nuevo límite, hasta unos {n}. Los cambios en las partes físicas (agua, temperatura) o vivas (alimento, depredadores, enfermedades, especies invasoras) de un ecosistema cambian K y con ello el tamaño de las poblaciones.","q8":"Un lago mantiene {K} peces. Una especie invasora se come el {f}% de su alimento, así que la capacidad de carga baja en la misma proporción. ¿Cuál es la nueva K y cuántos peces perderá el lago si la población estaba en K?","a8":"K₂ = {K}; se pierden unos {d} peces",
  "q5":"Un estanque tiene {N} ranas. En un año hay {B} nacimientos, llegan {I} ranas (inmigración), mueren {D} y se van {E} (emigración). ¿Cuál es la población al año siguiente?",
  "s5a":"Nₜ₊₁ = Nₜ + (B + I) − (D + E)",
  "a5":"{x} ranas",
  "q6":"Un pueblo de {N} personas registra {B} nacimientos y {D} muertes en un año. ¿Cuáles son las tasas de natalidad y de mortalidad por 1000 personas? ¿Crece la población?",
  "s6a":"Natalidad = {B} ÷ {N} × 1000 = {b} por 1000",
  "s6b":"Mortalidad = {D} ÷ {N} × 1000 = {d} por 1000",
  "a6":"{b} y {d} por 1000: {grow}",
  "gr.up":"crece",
  "gr.down":"disminuye",
  "gr.same":"se mantiene",
  "q7":"Una manada de {N} ciervos tiene {F} hembras. ¿Cuál es la proporción de sexos (hembras por 1000 machos) y qué porcentaje son hembras?",
  "s7a":"Machos = {N} − {F} = {M}",
  "a7":"{r} hembras por 1000 machos ({p} % hembras)",
  "name":"Crecimiento de la población",
  "fsub":"crecimiento en cada paso = tasa de crecimiento × población × (1 − población ÷ capacidad de carga K)",
  "idea":"Con mucha comida y espacio, una población crece el mismo porcentaje en cada paso: una curva en forma de J que se dispara. Los hábitats reales tienen límites, así que el crecimiento se frena cuando N se acerca a la capacidad de carga K: una curva en forma de S.",
  "p.n0":"población inicial N₀","p.r":"tasa de crecimiento r","p.K":"capacidad de carga K","p.T":"tiempo",
  "ex.milk":"🥛 Bacterias en la leche","ex.deer":"🦌 Ciervos en una reserva","ex.fish":"🐟 Peces en un estanque","ex.city":"🏙️ Una ciudad que crece",
  "u.milk":"bacterias","u.deer":"ciervos","u.fish":"peces","u.city":"miles de personas",
  "st.m20":"20 minutos","st.yr":"año","st.mo":"mes",
  "v.n":"población ahora (curva S)","v.e":"sin límite (curva J)","v.d":"crecimiento ahora","v.half":"crecimiento más rápido en","v.halfv":"N = {h} (tras {t} pasos)",
  "c.now":"paso {t}: {n} {u}","c.s":"curva S: N = {n}","c.j":"curva J: N = {n}","c.time":"tiempo (pasos de {st})","c.K":"K = {K}","c.jl":"J: sin límite","c.sl":"S: se estabiliza",
  "t1":"Empezamos con {n0} {u}, que crecen un {r} % cada {st}. Sin límite, tras {T} pasos habría {e}: la curva J.",
  "t2":"La comida y el espacio son limitados (K = {K} {u}), así que el crecimiento se frena: tras {T} pasos hay {n}, la curva S.",
  "t3.milk":"Las bacterias pueden duplicarse cada 20 minutos en leche tibia. Por eso la leche se agria en la mesa pero dura días en la nevera.",
  "t3.deer":"Sin tigres y con poca hierba, el número de ciervos se estabiliza cerca de K. Pregunta: ¿qué pasa con K si se pierde la mitad del pastizal?",
  "t3.fish":"Un estanque solo tiene cierta cantidad de comida y oxígeno. Los piscicultores ponen menos peces que K para que crezcan bien.",
  "t3.city":"Una ciudad crece rápido al principio; después el agua, la vivienda y el empleo la limitan. Pregunta: ¿cuál es la capacidad de carga de tu pueblo?",
  "t4":"El crecimiento es máximo en N = K/2 = {h}: unos {g} por {st}. Cerca de K, nacimientos y muertes se equilibran.",
  "q1":"En la pizarra: N = {n} {u}, K = {K}, tasa de crecimiento {r} % por {st}. ¿Cuánto crece la población en el siguiente paso?",
  "s1a":"1 − N/K = 1 − {n}/{K} = {f}",
  "a1":"unos {d} {u} por {st}",
  "q2":"Quedan {n} bacterias en leche tibia. Se duplican cada 20 minutos. ¿Cuántas hay después de {h} horas (sin límite)?",
  "s2a":"{h} horas = {k} duplicaciones",
  "a2":"{n} bacterias",
  "q3":"Una población de ciervos crece un {r} % al año. La capacidad de carga de la reserva es {K}. Ahora hay {n} ciervos. ¿Cuántos ciervos más habrá el próximo año?",
  "a3":"unos {d} ciervos",
  "q4":"Un estanque puede mantener {K} peces (K). La tasa de crecimiento es {r} % al mes. ¿Con qué población el crecimiento es más rápido, y cuánto es?",
  "s4a":"Crecimiento máximo en N = K/2 = {h}",
  "a4":"con N = {h}: unos {g} peces al mes"
 },
 hi:{
  "sw.who.milk":"दूध के एक जग में {n0} जीवाणु (इतने छोटे रोगाणु कि दिखते नहीं) पहुँच जाते हैं।","sw.who.deer":"एक अभयारण्य में {n0} हिरण रहते हैं।","sw.who.drought":"एक अभयारण्य में {n0} हिरण रहते हैं।","sw.who.fish":"गाँव के एक तालाब में {n0} मछलियाँ डाली जाती हैं।","sw.who.city":"एक शहर में {n0} हज़ार लोग रहते हैं।","sw.who.any":"यहाँ {n0} {u} रहते हैं।","sw.every":"हर चरण ({st}) में उनकी संख्या {r} % बढ़ती है।","sw.look1":"हम {T} चरण ({span}) बाद फिर देखते हैं।","sw.look":"हम {T} चरणों ({span}) बाद फिर देखते हैं।","sw.spMin":"{m} मिनट","sw.spMo1":"{T} महीना","sw.spMo":"{T} महीने","sw.spYr1":"{T} वर्ष","sw.spYr":"{T} वर्ष","sw.huge":"एक लाख करोड़ से भी ज़्यादा","sw.bil":"{cr} करोड़","sw.pop":"एक जगह पर एक ही प्रकार के सभी जीव मिलकर <b>समष्टि</b> बनाते हैं। पर किसी जगह में भोजन और जगह सीमित होती है: वह जितने जीवों को अधिक से अधिक पाल सकती है, वह उसकी <b>वहन क्षमता</b> है, यहाँ {K} {u}।","sw.J":"बिना सीमा के: हर चरण में {g} से गुणा कीजिए। {n0} × {g}, {T} बार ≈ <b>{e}</b> {u}। यह J अक्षर की तरह तेज़ी से ऊपर जाता है।","sw.dFall":"सीमाओं के साथ यह वहन क्षमता की ओर घटती है।","sw.dS":"सीमाओं के साथ यह S की तरह बढ़ती है।","sw.dDr":"पर बीच में (चरण {h} पर) सूखा भोजन आधा कर देता है: वहन क्षमता {K} से घटकर {Ke} रह जाती है।","sw.dInv":"पर बीच में (चरण {h} पर) एक आक्रामक प्रजाति आकर भोजन ले लेती है: वहन क्षमता {K} से घटकर {Ke} रह जाती है।","sw.dEnd":"इसलिए अंत में समष्टि <b>{n}</b> {u} रह जाती है।","sw.fall":"शुरुआत में जीव उस जगह की क्षमता से ज़्यादा हैं, इसलिए सीमाओं के साथ संख्या {K} की ओर <b>घटती</b> है: {T} चरणों बाद <b>{n}</b> {u}।","sw.s":"सीमाओं के साथ भोजन कम पड़ने पर वृद्धि धीमी होती है और S की तरह स्थिर हो जाती है: {T} चरणों बाद <b>{n}</b> {u} हैं।","sw.sK":"सीमाओं के साथ भोजन कम पड़ने पर वृद्धि धीमी होती है और S की तरह स्थिर हो जाती है: {T} चरणों बाद <b>{n}</b> {u} हैं, लगभग वहन क्षमता जितने।","sw.try":"करके देखिए: वहन क्षमता का स्लाइडर घटाइए और देखिए कि नीला S-वक्र नीचे ही स्थिर हो जाता है, जबकि लाल J-वक्र ऊपर चढ़ता रहता है।",
  "gb.d1":"घनत्व-आश्रित कारक (भोजन, स्थान, रोग, शिकारी) समष्टि जितनी भीड़भाड़ वाली हो उतना अधिक असर करते हैं, इसलिए वे उसे वहन क्षमता K की ओर खींचते हैं। घनत्व-स्वतंत्र कारक (सूखा, पाला, आग, बाढ़) घनत्व कुछ भी हो, उतना ही भाग मारते हैं।",
  "t5":"समष्टि के गुण: प्रति व्यष्टि जन्म दर और मृत्यु दर, लिंग अनुपात (जैसे 60 % मादा, 40 % नर) और आयु संरचना। जनन-पूर्व, जननक्षम और जनन-पश्च वर्गों का आयु पिरैमिड भविष्य बताता है: चौड़ा आधार = बढ़ती, घंटी आकार = स्थिर, सँकरा आधार = घटती समष्टि।",
  "t6":"घनत्व चार प्रक्रियाओं से बदलता है: Nₜ₊₁ = Nₜ + (B + I) − (D + E) — जन्म और आप्रवासन जोड़ते हैं, मृत्यु और उत्प्रवासन घटाते हैं। इस बोर्ड की वृद्धि दर r, {u} के लिए शुद्ध परिणाम है (प्रति व्यष्टि जन्म − मृत्यु)।",
  "p.dist":"विक्षोभ (बीच में)","dist.dr":"सूखा: भोजन आधा","dist.inv":"आक्रामक प्रजाति भोजन छीनती","ex.drought":"🌵 हिरण अभयारण्य में सूखा","u.drought":"हिरण","t3.drought":"आधे समय पर सूखा घास आधी कर देता है, इसलिए K 600 से घटकर 300 हिरण रह जाती है। पूछिए: पहले कौन-से हिरण मरते हैं, और वर्षा लौटने पर क्या होता है?","t7":"पूछिए: सूखा, नया शिकारी या आक्रामक प्रजाति K के साथ क्या करेंगे? 'विक्षोभ' में 🌵 या 🐍 चुनकर वक्र का बदलाव देखिए।","t7d":"चरण {t} पर आवास बदलता है ({c}): वहन क्षमता {K} से घटकर {K2} {u} हो जाती है। जनसंख्या {n1} थी और नई सीमा की ओर बढ़कर लगभग {n} तक पहुँचती है। पारितंत्र के भौतिक भागों (पानी, ताप) या जैविक भागों (भोजन, शिकारी, रोग, आक्रामक प्रजातियाँ) में बदलाव K को और इसलिए जनसंख्या के आकार को बदलता है।","q8":"एक झील {K} मछलियों को पाल सकती है। एक आक्रामक प्रजाति उनके भोजन का {f}% ले लेती है, इसलिए वहन क्षमता उसी अनुपात में घटती है। नई K क्या है, और यदि जनसंख्या K पर थी तो झील कितनी मछलियाँ खोएगी?","a8":"K₂ = {K}; लगभग {d} मछलियाँ घटेंगी",
  "q5":"एक तालाब में {N} मेंढक हैं। एक वर्ष में {B} जन्म होते हैं, {I} मेंढक आते हैं (आप्रवासन), {D} मरते हैं और {E} चले जाते हैं (उत्प्रवासन)। अगले वर्ष समष्टि कितनी होगी?",
  "s5a":"Nₜ₊₁ = Nₜ + (B + I) − (D + E)",
  "a5":"{x} मेंढक",
  "q6":"{N} लोगों के एक गाँव में एक वर्ष में {B} जन्म और {D} मृत्यु दर्ज होती हैं। प्रति 1000 लोगों पर जन्म दर और मृत्यु दर क्या है, और क्या जनसंख्या बढ़ रही है?",
  "s6a":"जन्म दर = {B} ÷ {N} × 1000 = {b} प्रति 1000",
  "s6b":"मृत्यु दर = {D} ÷ {N} × 1000 = {d} प्रति 1000",
  "a6":"{b} और {d} प्रति 1000: {grow}",
  "gr.up":"बढ़ रही है",
  "gr.down":"घट रही है",
  "gr.same":"स्थिर है",
  "q7":"{N} हिरणों के झुंड में {F} मादाएँ हैं। लिंग अनुपात (प्रति 1000 नर पर मादाएँ) क्या है, और कितने प्रतिशत मादाएँ हैं?",
  "s7a":"नर = {N} − {F} = {M}",
  "a7":"प्रति 1000 नर पर {r} मादाएँ ({p} % मादा)",
  "name":"समष्टि (जनसंख्या) वृद्धि",
  "fsub":"हर चरण में वृद्धि = वृद्धि दर × समष्टि × (1 − समष्टि ÷ वहन क्षमता K)",
  "idea":"भरपूर भोजन और स्थान हो तो समष्टि हर चरण में उतने ही प्रतिशत बढ़ती है: तेज़ी से ऊपर जाता J-आकार का वक्र। असली आवासों की सीमा होती है, इसलिए N के वहन क्षमता K के पास पहुँचने पर वृद्धि धीमी हो जाती है: S-आकार का वक्र।",
  "p.n0":"आरंभिक समष्टि N₀","p.r":"वृद्धि दर r","p.K":"वहन क्षमता K","p.T":"समय",
  "ex.milk":"🥛 दूध में जीवाणु","ex.deer":"🦌 अभयारण्य में हिरण","ex.fish":"🐟 गाँव के तालाब में मछलियाँ","ex.city":"🏙️ बढ़ता हुआ शहर",
  "u.milk":"जीवाणु","u.deer":"हिरण","u.fish":"मछलियाँ","u.city":"हज़ार लोग",
  "st.m20":"20 मिनट","st.yr":"वर्ष","st.mo":"महीना",
  "v.n":"अभी समष्टि (S-वक्र)","v.e":"बिना सीमा के (J-वक्र)","v.d":"अभी वृद्धि","v.half":"सबसे तेज़ वृद्धि","v.halfv":"N = {h} पर ({t} चरणों बाद)",
  "c.now":"चरण {t}: {n} {u}","c.s":"S-वक्र: N = {n}","c.j":"J-वक्र: N = {n}","c.time":"समय ({st} के चरण)","c.K":"K = {K}","c.jl":"J: कोई सीमा नहीं","c.sl":"S: स्थिर हो जाता है",
  "t1":"शुरुआत {n0} {u} से, हर {st} में {r} % वृद्धि। बिना सीमा के {T} चरणों बाद {e} हो जाते — यह J-वक्र है।",
  "t2":"भोजन और स्थान सीमित हैं (K = {K} {u}), इसलिए वृद्धि धीमी होती है: {T} चरणों बाद {n} हैं — यह S-वक्र है।",
  "t3.milk":"गुनगुने दूध में जीवाणु हर 20 मिनट में दोगुने हो सकते हैं। इसीलिए मेज़ पर रखा दूध खट्टा हो जाता है पर फ्रिज में कई दिन चलता है।",
  "t3.deer":"बाघ न हों और घास कम हो तो हिरणों की संख्या K के पास स्थिर हो जाती है। पूछिए: आधा घास का मैदान नष्ट हो जाए तो K का क्या होगा?",
  "t3.fish":"तालाब में भोजन और ऑक्सीजन सीमित होते हैं। मछली पालक K से कम मछलियाँ डालते हैं ताकि वे अच्छी तरह बढ़ें।",
  "t3.city":"शहर पहले तेज़ी से बढ़ता है; बाद में पानी, मकान और रोज़गार उसे सीमित करते हैं। पूछिए: आपके नगर की वहन क्षमता क्या है?",
  "t4":"वृद्धि सबसे तेज़ N = K/2 = {h} पर होती है: हर {st} लगभग {g}। K के पास जन्म और मृत्यु बराबर हो जाते हैं।",
  "q1":"बोर्ड पर: N = {n} {u}, K = {K}, वृद्धि दर हर {st} {r} %। अगले चरण में समष्टि कितनी बढ़ेगी?",
  "s1a":"1 − N/K = 1 − {n}/{K} = {f}",
  "a1":"हर {st} लगभग {d} {u}",
  "q2":"गुनगुने दूध में {n} जीवाणु हैं। वे हर 20 मिनट में दोगुने होते हैं। {h} घंटे बाद (बिना सीमा के) कितने होंगे?",
  "s2a":"{h} घंटे = {k} बार दोगुना",
  "a2":"{n} जीवाणु",
  "q3":"हिरणों की समष्टि हर वर्ष {r} % बढ़ती है। अभयारण्य की वहन क्षमता {K} है। अभी {n} हिरण हैं। अगले वर्ष कितने हिरण बढ़ेंगे?",
  "a3":"लगभग {d} हिरण",
  "q4":"एक तालाब में {K} मछलियाँ रह सकती हैं (K)। वृद्धि दर हर महीने {r} % है। किस समष्टि पर वृद्धि सबसे तेज़ होगी, और कितनी?",
  "s4a":"सबसे तेज़ वृद्धि N = K/2 = {h} पर",
  "a4":"N = {h} पर: हर महीने लगभग {g} मछलियाँ"
 },
 te:{
  "sw.who.milk":"ఒక పాల జగ్గులోకి {n0} బ్యాక్టీరియా (కంటికి కనిపించనంత చిన్న సూక్ష్మజీవులు) చేరతాయి.","sw.who.deer":"ఒక అభయారణ్యంలో {n0} జింకలు ఉన్నాయి.","sw.who.drought":"ఒక అభయారణ్యంలో {n0} జింకలు ఉన్నాయి.","sw.who.fish":"ఊరి చెరువులో {n0} చేపలను వదులుతారు.","sw.who.city":"ఒక నగరంలో {n0} వేల మంది ఉన్నారు.","sw.who.any":"ఇక్కడ {n0} {u} ఉన్నాయి.","sw.every":"ప్రతి దశలో ({st}) వాటి సంఖ్య {r} % పెరుగుతుంది.","sw.look1":"దశలు: {T} ({span}). ఆ తర్వాత మళ్లీ చూస్తాం.","sw.look":"దశలు: {T} ({span}). ఆ తర్వాత మళ్లీ చూస్తాం.","sw.spMin":"{m} నిమిషాలు","sw.spMo1":"{T} నెల","sw.spMo":"{T} నెలలు","sw.spYr1":"{T} సంవత్సరం","sw.spYr":"{T} సంవత్సరాలు","sw.huge":"లక్ష కోట్లకు పైగా","sw.bil":"{cr} కోట్లు","sw.pop":"ఒక చోట ఉండే ఒకే రకమైన జీవులన్నీ కలిసి ఒక <b>జనాభా</b>. కానీ ఒక చోట ఆహారం, స్థలం పరిమితంగా ఉంటాయి: అది గరిష్ఠంగా పోషించగలిగేది దాని <b>వాహక సామర్థ్యం</b>, ఇక్కడ {K} {u}.","sw.J":"పరిమితి లేకుంటే: ప్రతి దశలో {g} తో గుణించండి. {n0} × {g}, {T} సార్లు ≈ <b>{e}</b> {u}. ఇది J అక్షరంలా పైకి దూసుకుపోతుంది.","sw.dFall":"పరిమితులతో ఇది వాహక సామర్థ్యం వైపు తగ్గుతుంది.","sw.dS":"పరిమితులతో ఇది S ఆకారంలో పెరుగుతుంది.","sw.dDr":"కానీ మధ్యలో (దశ {h} వద్ద) కరువు ఆహారాన్ని సగం చేస్తుంది: వాహక సామర్థ్యం {K} నుంచి {Ke} కి తగ్గుతుంది.","sw.dInv":"కానీ మధ్యలో (దశ {h} వద్ద) ఒక ఆక్రమణ జాతి వచ్చి ఆహారాన్ని తీసుకుంటుంది: వాహక సామర్థ్యం {K} నుంచి {Ke} కి తగ్గుతుంది.","sw.dEnd":"కాబట్టి చివరికి జనాభా <b>{n}</b> {u}.","sw.fall":"మొదట్లోనే ఆ చోటు పోషించగలిగే దానికంటే ఎక్కువ ఉన్నాయి, కాబట్టి పరిమితులతో సంఖ్య {K} వైపు <b>తగ్గుతుంది</b>: {T} దశల తర్వాత <b>{n}</b> {u}.","sw.s":"పరిమితులతో ఆహారం తగ్గే కొద్దీ పెరుగుదల నెమ్మదించి S లాగా స్థిరపడుతుంది: {T} దశల తర్వాత <b>{n}</b> {u} ఉన్నాయి.","sw.sK":"పరిమితులతో ఆహారం తగ్గే కొద్దీ పెరుగుదల నెమ్మదించి S లాగా స్థిరపడుతుంది: {T} దశల తర్వాత <b>{n}</b> {u} ఉన్నాయి, దాదాపు వాహక సామర్థ్యమంత.","sw.try":"ప్రయత్నించండి: వాహక సామర్థ్యం స్లైడర్‌ను తగ్గించి, నీలి S-వక్రం కిందే స్థిరపడటం, ఎరుపు J-వక్రం పైకి ఎక్కుతూనే ఉండటం చూడండి.",
  "gb.d1":"సాంద్రత-ఆధారిత కారకాలు (ఆహారం, స్థలం, వ్యాధి, భక్షకాలు) జనాభా ఎంత కిక్కిరిసితే అంత బలంగా పనిచేసి దాన్ని మోసే సామర్థ్యం K వైపు లాగుతాయి. సాంద్రత-స్వతంత్ర కారకాలు (కరువు, మంచు, అగ్ని, వరదలు) సాంద్రత ఎంతైనా అదే భాగాన్ని చంపుతాయి.",
  "t5":"జనాభా లక్షణాలు: ఒక్కో జీవికి జనన రేటు, మరణ రేటు, లింగ నిష్పత్తి (ఉదా. 60 % ఆడ, 40 % మగ), వయో నిర్మాణం. ప్రత్యుత్పత్తి-పూర్వ, ప్రత్యుత్పత్తి, ప్రత్యుత్పత్తి-అనంతర సమూహాల వయో పిరమిడ్ భవిష్యత్తును చూపుతుంది: వెడల్పాటి అడుగు = పెరుగుతున్న, గంట ఆకారం = స్థిరమైన, సన్నని అడుగు = తగ్గుతున్న జనాభా.",
  "t6":"సాంద్రత నాలుగు ప్రక్రియలతో మారుతుంది: Nₜ₊₁ = Nₜ + (B + I) − (D + E) — జననాలు, వలస రాక కలుపుతాయి; మరణాలు, వలస పోక తీసివేస్తాయి. ఈ బోర్డులోని పెరుగుదల రేటు r, {u} కోసం నికర ఫలితం (ఒక్కో జీవికి జననాలు − మరణాలు).",
  "p.dist":"అంతరాయం (మధ్యలో)","dist.dr":"కరువు: ఆహారం సగం","dist.inv":"ఆక్రమణ జాతి ఆహారం లాక్కుంటుంది","ex.drought":"🌵 జింకల అభయారణ్యంలో కరువు","u.drought":"జింకలు","t3.drought":"సగం సమయానికి కరువు గడ్డిని సగం చేస్తుంది, కాబట్టి K 600 నుండి 300 జింకలకు పడిపోతుంది. అడగండి: ఏ జింకలు ముందు చనిపోతాయి, వానలు తిరిగి వస్తే ఏమవుతుంది?","t7":"అడగండి: కరువు, కొత్త వేటాడే జంతువు లేదా ఆక్రమణ జాతి K ను ఏం చేస్తాయి? 'అంతరాయం' లో 🌵 లేదా 🐍 ఎంచుకుని వక్రం మార్పు చూడండి.","t7d":"దశ {t} వద్ద ఆవాసం మారుతుంది ({c}): వాహక సామర్థ్యం {K} నుండి {K2} {u} కు తగ్గుతుంది. జనాభా {n1} ఉండి కొత్త పరిమితి వైపు కదిలి సుమారు {n} కు చేరుతుంది. ఆవరణ వ్యవస్థలోని భౌతిక భాగాలు (నీరు, ఉష్ణోగ్రత) లేదా జీవ భాగాలు (ఆహారం, వేటాడేవి, వ్యాధులు, ఆక్రమణ జాతులు) మారితే K మారుతుంది, దాంతో జనాభా పరిమాణం మారుతుంది.","q8":"ఒక సరస్సు {K} చేపలను పోషించగలదు. ఒక ఆక్రమణ జాతి వాటి ఆహారంలో {f}% తీసుకుంటుంది, కాబట్టి వాహక సామర్థ్యం అదే నిష్పత్తిలో తగ్గుతుంది. కొత్త K ఎంత, జనాభా K వద్ద ఉంటే సరస్సు ఎన్ని చేపలను కోల్పోతుంది?","a8":"K₂ = {K}; సుమారు {d} చేపలు తగ్గుతాయి",
  "q5":"ఒక చెరువులో {N} కప్పలు ఉన్నాయి. ఒక సంవత్సరంలో {B} జననాలు, {I} కప్పలు వస్తాయి (వలస రాక), {D} చనిపోతాయి, {E} వెళ్ళిపోతాయి (వలస పోక). వచ్చే సంవత్సరం జనాభా ఎంత?",
  "s5a":"Nₜ₊₁ = Nₜ + (B + I) − (D + E)",
  "a5":"{x} కప్పలు",
  "q6":"{N} మంది ఉన్న గ్రామంలో ఒక సంవత్సరంలో {B} జననాలు, {D} మరణాలు నమోదయ్యాయి. 1000 మందికి జనన రేటు, మరణ రేటు ఎంత, జనాభా పెరుగుతోందా?",
  "s6a":"జనన రేటు = {B} ÷ {N} × 1000 = 1000కి {b}",
  "s6b":"మరణ రేటు = {D} ÷ {N} × 1000 = 1000కి {d}",
  "a6":"1000కి {b}, {d}: {grow}",
  "gr.up":"పెరుగుతోంది",
  "gr.down":"తగ్గుతోంది",
  "gr.same":"స్థిరంగా ఉంది",
  "q7":"{N} జింకల మందలో {F} ఆడవి ఉన్నాయి. లింగ నిష్పత్తి (1000 మగవాటికి ఆడవి) ఎంత, ఆడవి ఎంత శాతం?",
  "s7a":"మగవి = {N} − {F} = {M}",
  "a7":"1000 మగవాటికి {r} ఆడవి ({p} % ఆడవి)",
  "name":"జనాభా పెరుగుదల",
  "fsub":"ప్రతి దశలో పెరుగుదల = పెరుగుదల రేటు × జనాభా × (1 − జనాభా ÷ వాహక సామర్థ్యం K)",
  "idea":"ఆహారం, స్థలం పుష్కలంగా ఉంటే జనాభా ప్రతి దశలో అదే శాతం పెరుగుతుంది: వేగంగా పైకి లేచే J-ఆకార వక్రం. నిజమైన ఆవాసాలకు పరిమితులు ఉంటాయి, కాబట్టి N వాహక సామర్థ్యం K కి దగ్గరయ్యే కొద్దీ పెరుగుదల తగ్గుతుంది: S-ఆకార వక్రం.",
  "p.n0":"ప్రారంభ జనాభా N₀","p.r":"పెరుగుదల రేటు r","p.K":"వాహక సామర్థ్యం K","p.T":"కాలం",
  "ex.milk":"🥛 పాలలో బ్యాక్టీరియా","ex.deer":"🦌 అభయారణ్యంలో జింకలు","ex.fish":"🐟 ఊరి చెరువులో చేపలు","ex.city":"🏙️ పెరుగుతున్న నగరం",
  "u.milk":"బ్యాక్టీరియా","u.deer":"జింకలు","u.fish":"చేపలు","u.city":"వేల మంది",
  "st.m20":"20 నిమిషాలు","st.yr":"సంవత్సరం","st.mo":"నెల",
  "v.n":"ఇప్పటి జనాభా (S-వక్రం)","v.e":"పరిమితి లేకుంటే (J-వక్రం)","v.d":"ఇప్పటి పెరుగుదల","v.half":"అత్యధిక పెరుగుదల","v.halfv":"N = {h} వద్ద ({t} దశల తర్వాత)",
  "c.now":"దశ {t}: {n} {u}","c.s":"S-వక్రం: N = {n}","c.j":"J-వక్రం: N = {n}","c.time":"కాలం ({st} దశలు)","c.K":"K = {K}","c.jl":"J: పరిమితి లేదు","c.sl":"S: స్థిరపడుతుంది",
  "t1":"{n0} {u} తో మొదలై, ప్రతి {st} కి {r} % పెరుగుతుంది. పరిమితి లేకపోతే {T} దశల తర్వాత {e} అవుతాయి — ఇది J-వక్రం.",
  "t2":"ఆహారం, స్థలం పరిమితం (K = {K} {u}), కాబట్టి పెరుగుదల తగ్గుతుంది: {T} దశల తర్వాత {n} ఉన్నాయి — ఇది S-వక్రం.",
  "t3.milk":"గోరువెచ్చని పాలలో బ్యాక్టీరియా ప్రతి 20 నిమిషాలకు రెట్టింపు కావచ్చు. అందుకే బల్లపై పాలు పుల్లబడతాయి, ఫ్రిజ్‌లో రోజుల పాటు నిలుస్తాయి.",
  "t3.deer":"పులులు లేక, గడ్డి తక్కువైతే జింకల సంఖ్య K దగ్గర స్థిరపడుతుంది. అడగండి: సగం గడ్డి మైదానం పోతే K ఏమవుతుంది?",
  "t3.fish":"చెరువులో ఆహారం, ఆక్సిజన్ పరిమితం. చేపలు బాగా పెరగాలని చేపల పెంపకందారులు K కంటే తక్కువ చేపలను వేస్తారు.",
  "t3.city":"నగరం మొదట వేగంగా పెరుగుతుంది; తర్వాత నీరు, ఇళ్ళు, ఉద్యోగాలు దాన్ని పరిమితం చేస్తాయి. అడగండి: మీ ఊరి వాహక సామర్థ్యం ఎంత?",
  "t4":"N = K/2 = {h} వద్ద పెరుగుదల అత్యధికం: ప్రతి {st} కి సుమారు {g}. K దగ్గర జననాలు, మరణాలు సమానమవుతాయి.",
  "q1":"బోర్డుపై: N = {n} {u}, K = {K}, పెరుగుదల రేటు ప్రతి {st} కి {r} %. తర్వాతి దశలో జనాభా ఎంత పెరుగుతుంది?",
  "s1a":"1 − N/K = 1 − {n}/{K} = {f}",
  "a1":"ప్రతి {st} కి సుమారు {d} {u}",
  "q2":"గోరువెచ్చని పాలలో {n} బ్యాక్టీరియా ఉన్నాయి. అవి ప్రతి 20 నిమిషాలకు రెట్టింపవుతాయి. {h} గంటల తర్వాత (పరిమితి లేకుండా) ఎన్ని ఉంటాయి?",
  "s2a":"{h} గంటలు = {k} సార్లు రెట్టింపు",
  "a2":"{n} బ్యాక్టీరియా",
  "q3":"జింకల జనాభా ఏటా {r} % పెరుగుతుంది. అభయారణ్యం వాహక సామర్థ్యం {K}. ఇప్పుడు {n} జింకలు ఉన్నాయి. వచ్చే ఏడాది ఎన్ని జింకలు పెరుగుతాయి?",
  "a3":"సుమారు {d} జింకలు",
  "q4":"ఒక చెరువులో {K} చేపలు ఉండగలవు (K). పెరుగుదల రేటు నెలకు {r} %. ఏ జనాభా వద్ద పెరుగుదల అత్యధికం, ఎంత?",
  "s4a":"అత్యధిక పెరుగుదల N = K/2 = {h} వద్ద",
  "a4":"N = {h} వద్ద: నెలకు సుమారు {g} చేపలు"
 },
 ta:{
  "sw.who.milk":"ஒரு குடம் பாலில் {n0} பாக்டீரியா (கண்ணுக்குத் தெரியாத அளவு சிறிய கிருமிகள்) நுழைகின்றன.","sw.who.deer":"ஒரு சரணாலயத்தில் {n0} மான்கள் வாழ்கின்றன.","sw.who.drought":"ஒரு சரணாலயத்தில் {n0} மான்கள் வாழ்கின்றன.","sw.who.fish":"ஒரு கிராமக் குளத்தில் {n0} மீன்கள் விடப்படுகின்றன.","sw.who.city":"ஒரு நகரத்தில் {n0} ஆயிரம் பேர் உள்ளனர்.","sw.who.any":"இங்கே {n0} {u} வாழ்கின்றன.","sw.every":"ஒவ்வொரு படியிலும் ({st}) அவற்றின் எண்ணிக்கை {r} % கூடுகிறது.","sw.look1":"படிகள்: {T} ({span}). அதன் பிறகு மீண்டும் பார்க்கிறோம்.","sw.look":"படிகள்: {T} ({span}). அதன் பிறகு மீண்டும் பார்க்கிறோம்.","sw.spMin":"{m} நிமிடங்கள்","sw.spMo1":"{T} மாதம்","sw.spMo":"{T} மாதங்கள்","sw.spYr1":"{T} ஆண்டு","sw.spYr":"{T} ஆண்டுகள்","sw.huge":"ஒரு லட்சம் கோடிக்கும் மேல்","sw.bil":"{cr} கோடி","sw.pop":"ஓர் இடத்தில் உள்ள ஒரே வகை உயிரினங்கள் அனைத்தும் சேர்ந்தது ஓர் <b>இனத்தொகை</b>. ஆனால் ஓர் இடத்தில் உணவும் இடமும் குறைவாகவே உள்ளன: அது அதிகபட்சம் தாங்கக்கூடியது அதன் <b>தாங்குதிறன்</b>, இங்கே {K} {u}.","sw.J":"வரம்பு இல்லையெனில்: ஒவ்வொரு படியிலும் {g} ஆல் பெருக்குங்கள். {n0} × {g}, {T} முறை ≈ <b>{e}</b> {u}. இது J எழுத்து போலச் சீறிப் பாய்கிறது.","sw.dFall":"வரம்புகளுடன் இது தாங்குதிறனை நோக்கிக் குறைகிறது.","sw.dS":"வரம்புகளுடன் இது S போல வளர்கிறது.","sw.dDr":"ஆனால் பாதியில் (படி {h} இல்) வறட்சி உணவைப் பாதியாக்குகிறது: தாங்குதிறன் {K} இலிருந்து {Ke} ஆகக் குறைகிறது.","sw.dInv":"ஆனால் பாதியில் (படி {h} இல்) ஓர் ஆக்கிரமிப்பு இனம் வந்து உணவை எடுத்துக்கொள்கிறது: தாங்குதிறன் {K} இலிருந்து {Ke} ஆகக் குறைகிறது.","sw.dEnd":"எனவே இறுதியில் இனத்தொகை <b>{n}</b> {u}.","sw.fall":"தொடக்கத்திலேயே அந்த இடம் தாங்கக்கூடியதை விட அதிகம் உள்ளன, எனவே வரம்புகளுடன் எண்ணிக்கை {K} ஐ நோக்கிக் <b>குறைகிறது</b>: {T} படிகளுக்குப் பின் <b>{n}</b> {u}.","sw.s":"வரம்புகளுடன் உணவு குறையக் குறைய வளர்ச்சி மெதுவாகி S போல நிலைபெறுகிறது: {T} படிகளுக்குப் பின் <b>{n}</b> {u} உள்ளன.","sw.sK":"வரம்புகளுடன் உணவு குறையக் குறைய வளர்ச்சி மெதுவாகி S போல நிலைபெறுகிறது: {T} படிகளுக்குப் பின் <b>{n}</b> {u} உள்ளன, கிட்டத்தட்ட தாங்குதிறன் அளவு.","sw.try":"முயன்று பாருங்கள்: தாங்குதிறன் நகர்த்தியைக் குறைத்து, நீல S-வளைவு கீழேயே நிலைபெறுவதையும் சிவப்பு J-வளைவு ஏறிக்கொண்டே இருப்பதையும் பாருங்கள்.",
  "gb.d1":"அடர்த்தி சார்ந்த காரணிகள் (உணவு, இடம், நோய், கொன்றுண்ணிகள்) தொகை நெருக்கமாகும் அளவுக்கு வலுவாகச் செயல்பட்டு அதைத் தாங்குதிறன் K நோக்கி இழுக்கின்றன. அடர்த்தி சாரா காரணிகள் (வறட்சி, உறைபனி, தீ, வெள்ளம்) அடர்த்தி எதுவானாலும் அதே பங்கைக் கொல்கின்றன.",
  "t5":"இனத்தொகையின் பண்புகள்: ஒவ்வொரு உயிருக்கும் பிறப்பு வீதம், இறப்பு வீதம், பால் விகிதம் (எ.கா. 60 % பெண், 40 % ஆண்), வயது அமைப்பு. இனப்பெருக்கத்துக்கு முந்தைய, இனப்பெருக்க, இனப்பெருக்கத்துக்குப் பிந்தைய குழுக்களின் வயதுக் கூம்பகம் எதிர்காலத்தைக் காட்டுகிறது: அகன்ற அடி = பெருகும், மணி வடிவம் = நிலையான, குறுகிய அடி = குறையும் இனத்தொகை.",
  "t6":"அடர்த்தி நான்கு செயல்முறைகளால் மாறுகிறது: Nₜ₊₁ = Nₜ + (B + I) − (D + E) — பிறப்பும் உள்வருகையும் கூட்டுகின்றன, இறப்பும் வெளியேற்றமும் குறைக்கின்றன. இந்தப் பலகையின் வளர்ச்சி வீதம் r, {u} க்கான நிகர விளைவு (ஒவ்வொரு உயிருக்கும் பிறப்பு − இறப்பு).",
  "p.dist":"இடையூறு (பாதியில்)","dist.dr":"வறட்சி: உணவு பாதி","dist.inv":"ஆக்கிரமிப்பு இனம் உணவைப் பறிக்கும்","ex.drought":"🌵 மான் சரணாலயத்தில் வறட்சி","u.drought":"மான்கள்","t3.drought":"பாதி நேரத்தில் வறட்சி புல்லைப் பாதியாக்குகிறது, எனவே K 600 இலிருந்து 300 மான்களாகக் குறைகிறது. கேளுங்கள்: எந்த மான்கள் முதலில் இறக்கும், மழை திரும்பினால் என்ன நடக்கும்?","t7":"கேளுங்கள்: வறட்சி, புதிய வேட்டையாடி அல்லது ஆக்கிரமிப்பு இனம் K ஐ என்ன செய்யும்? 'இடையூறு' இல் 🌵 அல்லது 🐍 தேர்ந்தெடுத்து வளைவு மாறுவதைப் பாருங்கள்.","t7d":"படி {t} இல் வாழிடம் மாறுகிறது ({c}): தாங்குதிறன் {K} இலிருந்து {K2} {u} ஆகக் குறைகிறது. இனத்தொகை {n1} ஆக இருந்து புதிய வரம்பை நோக்கி நகர்ந்து சுமார் {n} ஐ அடைகிறது. சூழல் மண்டலத்தின் இயற்பியல் பகுதிகள் (நீர், வெப்பநிலை) அல்லது உயிர்ப் பகுதிகள் (உணவு, வேட்டையாடிகள், நோய், ஆக்கிரமிப்பு இனங்கள்) மாறினால் K மாறுகிறது, அதனால் இனத்தொகையின் அளவும் மாறுகிறது.","q8":"ஒரு ஏரி {K} மீன்களைத் தாங்கும். ஓர் ஆக்கிரமிப்பு இனம் அவற்றின் உணவில் {f}% எடுத்துக்கொள்கிறது, எனவே தாங்குதிறன் அதே விகிதத்தில் குறைகிறது. புதிய K என்ன, இனத்தொகை K இல் இருந்தால் ஏரி எத்தனை மீன்களை இழக்கும்?","a8":"K₂ = {K}; சுமார் {d} மீன்கள் இழப்பு",
  "q5":"ஒரு குளத்தில் {N} தவளைகள் உள்ளன. ஒரு ஆண்டில் {B} பிறப்புகள், {I} தவளைகள் வருகின்றன (உள்வருகை), {D} இறக்கின்றன, {E} வெளியேறுகின்றன (வெளியேற்றம்). அடுத்த ஆண்டு இனத்தொகை எவ்வளவு?",
  "s5a":"Nₜ₊₁ = Nₜ + (B + I) − (D + E)",
  "a5":"{x} தவளைகள்",
  "q6":"{N} பேர் உள்ள ஒரு கிராமத்தில் ஒரு ஆண்டில் {B} பிறப்புகளும் {D} இறப்புகளும் பதிவாகின்றன. 1000 பேருக்குப் பிறப்பு வீதம், இறப்பு வீதம் என்ன, மக்கள்தொகை பெருகுகிறதா?",
  "s6a":"பிறப்பு வீதம் = {B} ÷ {N} × 1000 = 1000க்கு {b}",
  "s6b":"இறப்பு வீதம் = {D} ÷ {N} × 1000 = 1000க்கு {d}",
  "a6":"1000க்கு {b}, {d}: {grow}",
  "gr.up":"பெருகுகிறது",
  "gr.down":"குறைகிறது",
  "gr.same":"நிலையாக உள்ளது",
  "q7":"{N} மான்கள் கொண்ட மந்தையில் {F} பெண் மான்கள் உள்ளன. பால் விகிதம் (1000 ஆண்களுக்குப் பெண்கள்) என்ன, பெண்கள் எத்தனை சதவீதம்?",
  "s7a":"ஆண்கள் = {N} − {F} = {M}",
  "a7":"1000 ஆண்களுக்கு {r} பெண்கள் ({p} % பெண்கள்)",
  "name":"இனத்தொகை வளர்ச்சி",
  "fsub":"ஒவ்வொரு படியிலும் வளர்ச்சி = வளர்ச்சி வீதம் × இனத்தொகை × (1 − இனத்தொகை ÷ தாங்குதிறன் K)",
  "idea":"நிறைய உணவும் இடமும் இருந்தால் இனத்தொகை ஒவ்வொரு படியிலும் அதே சதவீதம் வளர்கிறது: வேகமாக உயரும் J-வடிவ வளைவு. உண்மையான வாழிடங்களுக்கு வரம்புகள் உண்டு, எனவே N தாங்குதிறன் K ஐ நெருங்கும்போது வளர்ச்சி குறைகிறது: S-வடிவ வளைவு.",
  "p.n0":"தொடக்க இனத்தொகை N₀","p.r":"வளர்ச்சி வீதம் r","p.K":"தாங்குதிறன் K","p.T":"காலம்",
  "ex.milk":"🥛 பாலில் பாக்டீரியா","ex.deer":"🦌 சரணாலயத்தில் மான்கள்","ex.fish":"🐟 கிராமக் குளத்தில் மீன்கள்","ex.city":"🏙️ வளரும் நகரம்",
  "u.milk":"பாக்டீரியா","u.deer":"மான்கள்","u.fish":"மீன்கள்","u.city":"ஆயிரம் பேர்",
  "st.m20":"20 நிமிடம்","st.yr":"ஆண்டு","st.mo":"மாதம்",
  "v.n":"இப்போதைய இனத்தொகை (S-வளைவு)","v.e":"வரம்பு இல்லையெனில் (J-வளைவு)","v.d":"இப்போதைய வளர்ச்சி","v.half":"அதிவேக வளர்ச்சி","v.halfv":"N = {h} இல் ({t} படிகளுக்குப் பின்)",
  "c.now":"படி {t}: {n} {u}","c.s":"S-வளைவு: N = {n}","c.j":"J-வளைவு: N = {n}","c.time":"காலம் ({st} படிகள்)","c.K":"K = {K}","c.jl":"J: வரம்பு இல்லை","c.sl":"S: நிலைபெறுகிறது",
  "t1":"{n0} {u} உடன் தொடங்கி, ஒவ்வொரு {st} க்கும் {r} % வளர்கிறது. வரம்பு இல்லையெனில் {T} படிகளுக்குப் பின் {e} ஆகும் — இது J-வளைவு.",
  "t2":"உணவும் இடமும் குறைவு (K = {K} {u}), எனவே வளர்ச்சி குறைகிறது: {T} படிகளுக்குப் பின் {n} உள்ளன — இது S-வளைவு.",
  "t3.milk":"வெதுவெதுப்பான பாலில் பாக்டீரியா ஒவ்வொரு 20 நிமிடமும் இரட்டிப்பாகலாம். அதனால்தான் மேசையில் பால் புளிக்கிறது, குளிர்சாதனப் பெட்டியில் பல நாள் இருக்கிறது.",
  "t3.deer":"புலிகள் இல்லாமல், புல் குறைவாக இருந்தால் மான்களின் எண்ணிக்கை K அருகே நிலைபெறுகிறது. கேளுங்கள்: பாதி புல்வெளி அழிந்தால் K என்னவாகும்?",
  "t3.fish":"குளத்தில் உணவும் ஆக்சிஜனும் குறைவு. மீன்கள் நன்கு வளர மீன் வளர்ப்போர் K ஐ விடக் குறைவான மீன்களை விடுகிறார்கள்.",
  "t3.city":"நகரம் முதலில் வேகமாக வளர்கிறது; பின்னர் நீர், வீடு, வேலை ஆகியவை அதைக் கட்டுப்படுத்துகின்றன. கேளுங்கள்: உங்கள் ஊரின் தாங்குதிறன் என்ன?",
  "t4":"N = K/2 = {h} இல் வளர்ச்சி அதிகம்: ஒவ்வொரு {st} க்கும் சுமார் {g}. K அருகே பிறப்பும் இறப்பும் சமமாகின்றன.",
  "q1":"பலகையில்: N = {n} {u}, K = {K}, வளர்ச்சி வீதம் ஒவ்வொரு {st} க்கும் {r} %. அடுத்த படியில் இனத்தொகை எவ்வளவு வளரும்?",
  "s1a":"1 − N/K = 1 − {n}/{K} = {f}",
  "a1":"ஒவ்வொரு {st} க்கும் சுமார் {d} {u}",
  "q2":"வெதுவெதுப்பான பாலில் {n} பாக்டீரியா உள்ளன. அவை ஒவ்வொரு 20 நிமிடமும் இரட்டிப்பாகின்றன. {h} மணி நேரத்துக்குப் பின் (வரம்பு இல்லாமல்) எத்தனை இருக்கும்?",
  "s2a":"{h} மணி நேரம் = {k} இரட்டிப்புகள்",
  "a2":"{n} பாக்டீரியா",
  "q3":"மான்களின் இனத்தொகை ஆண்டுக்கு {r} % வளர்கிறது. சரணாலயத்தின் தாங்குதிறன் {K}. இப்போது {n} மான்கள் உள்ளன. அடுத்த ஆண்டு எத்தனை மான்கள் கூடும்?",
  "a3":"சுமார் {d} மான்கள்",
  "q4":"ஒரு குளம் {K} மீன்களைத் தாங்கும் (K). வளர்ச்சி வீதம் மாதத்துக்கு {r} %. எந்த இனத்தொகையில் வளர்ச்சி அதிகம், எவ்வளவு?",
  "s4a":"அதிக வளர்ச்சி N = K/2 = {h} இல்",
  "a4":"N = {h} இல்: மாதத்துக்கு சுமார் {g} மீன்கள்"
 },
 kn:{
  "sw.who.milk":"ಒಂದು ಜಗ್ ಹಾಲಿಗೆ {n0} ಬ್ಯಾಕ್ಟೀರಿಯಾ (ಕಣ್ಣಿಗೆ ಕಾಣದಷ್ಟು ಚಿಕ್ಕ ರೋಗಾಣುಗಳು) ಸೇರುತ್ತವೆ.","sw.who.deer":"ಒಂದು ಅಭಯಾರಣ್ಯದಲ್ಲಿ {n0} ಜಿಂಕೆಗಳು ವಾಸಿಸುತ್ತವೆ.","sw.who.drought":"ಒಂದು ಅಭಯಾರಣ್ಯದಲ್ಲಿ {n0} ಜಿಂಕೆಗಳು ವಾಸಿಸುತ್ತವೆ.","sw.who.fish":"ಹಳ್ಳಿಯ ಕೆರೆಗೆ {n0} ಮೀನುಗಳನ್ನು ಬಿಡಲಾಗುತ್ತದೆ.","sw.who.city":"ಒಂದು ನಗರದಲ್ಲಿ {n0} ಸಾವಿರ ಜನರಿದ್ದಾರೆ.","sw.who.any":"ಇಲ್ಲಿ {n0} {u} ವಾಸಿಸುತ್ತವೆ.","sw.every":"ಪ್ರತಿ ಹಂತದಲ್ಲಿ ({st}) ಅವುಗಳ ಸಂಖ್ಯೆ {r} % ಹೆಚ್ಚುತ್ತದೆ.","sw.look1":"ಹಂತಗಳು: {T} ({span}). ನಂತರ ಮತ್ತೆ ನೋಡುತ್ತೇವೆ.","sw.look":"ಹಂತಗಳು: {T} ({span}). ನಂತರ ಮತ್ತೆ ನೋಡುತ್ತೇವೆ.","sw.spMin":"{m} ನಿಮಿಷಗಳು","sw.spMo1":"{T} ತಿಂಗಳು","sw.spMo":"{T} ತಿಂಗಳುಗಳು","sw.spYr1":"{T} ವರ್ಷ","sw.spYr":"{T} ವರ್ಷಗಳು","sw.huge":"ಒಂದು ಲಕ್ಷ ಕೋಟಿಗಿಂತ ಹೆಚ್ಚು","sw.bil":"{cr} ಕೋಟಿ","sw.pop":"ಒಂದು ಸ್ಥಳದಲ್ಲಿರುವ ಒಂದೇ ಬಗೆಯ ಎಲ್ಲ ಜೀವಿಗಳು ಸೇರಿ ಒಂದು <b>ಸಮಷ್ಟಿ</b>. ಆದರೆ ಒಂದು ಸ್ಥಳದಲ್ಲಿ ಆಹಾರ ಮತ್ತು ಜಾಗ ಸೀಮಿತ: ಅದು ಗರಿಷ್ಠ ಪೋಷಿಸಬಲ್ಲದ್ದು ಅದರ <b>ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ</b>, ಇಲ್ಲಿ {K} {u}.","sw.J":"ಮಿತಿ ಇಲ್ಲದಿದ್ದರೆ: ಪ್ರತಿ ಹಂತದಲ್ಲಿ {g} ರಿಂದ ಗುಣಿಸಿ. {n0} × {g}, {T} ಬಾರಿ ≈ <b>{e}</b> {u}. ಇದು J ಅಕ್ಷರದಂತೆ ಮೇಲಕ್ಕೆ ಚಿಮ್ಮುತ್ತದೆ.","sw.dFall":"ಮಿತಿಗಳೊಂದಿಗೆ ಇದು ಧಾರಣಾ ಸಾಮರ್ಥ್ಯದ ಕಡೆಗೆ ಇಳಿಯುತ್ತದೆ.","sw.dS":"ಮಿತಿಗಳೊಂದಿಗೆ ಇದು S ನಂತೆ ಬೆಳೆಯುತ್ತದೆ.","sw.dDr":"ಆದರೆ ಅರ್ಧದಲ್ಲಿ (ಹಂತ {h} ರಲ್ಲಿ) ಬರಗಾಲ ಆಹಾರವನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ: ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ {K} ರಿಂದ {Ke} ಗೆ ಇಳಿಯುತ್ತದೆ.","sw.dInv":"ಆದರೆ ಅರ್ಧದಲ್ಲಿ (ಹಂತ {h} ರಲ್ಲಿ) ಒಂದು ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದ ಬಂದು ಆಹಾರವನ್ನು ಕಸಿಯುತ್ತದೆ: ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ {K} ರಿಂದ {Ke} ಗೆ ಇಳಿಯುತ್ತದೆ.","sw.dEnd":"ಆದ್ದರಿಂದ ಕೊನೆಗೆ ಸಮಷ್ಟಿ <b>{n}</b> {u}.","sw.fall":"ಆರಂಭದಲ್ಲೇ ಆ ಸ್ಥಳ ಪೋಷಿಸಬಲ್ಲದ್ದಕ್ಕಿಂತ ಹೆಚ್ಚು ಇವೆ, ಆದ್ದರಿಂದ ಮಿತಿಗಳೊಂದಿಗೆ ಸಂಖ್ಯೆ {K} ಕಡೆಗೆ <b>ಇಳಿಯುತ್ತದೆ</b>: {T} ಹಂತಗಳ ನಂತರ <b>{n}</b> {u}.","sw.s":"ಮಿತಿಗಳೊಂದಿಗೆ ಆಹಾರ ಕಡಿಮೆಯಾದಂತೆ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗಿ S ನಂತೆ ಸ್ಥಿರವಾಗುತ್ತದೆ: {T} ಹಂತಗಳ ನಂತರ <b>{n}</b> {u} ಇವೆ.","sw.sK":"ಮಿತಿಗಳೊಂದಿಗೆ ಆಹಾರ ಕಡಿಮೆಯಾದಂತೆ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗಿ S ನಂತೆ ಸ್ಥಿರವಾಗುತ್ತದೆ: {T} ಹಂತಗಳ ನಂತರ <b>{n}</b> {u} ಇವೆ, ಬಹುತೇಕ ಧಾರಣಾ ಸಾಮರ್ಥ್ಯದಷ್ಟು.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಧಾರಣಾ ಸಾಮರ್ಥ್ಯದ ಸ್ಲೈಡರ್ ಕಡಿಮೆ ಮಾಡಿ, ನೀಲಿ S-ವಕ್ರ ಕೆಳಗೇ ಸ್ಥಿರವಾಗುವುದನ್ನು ಮತ್ತು ಕೆಂಪು J-ವಕ್ರ ಏರುತ್ತಲೇ ಇರುವುದನ್ನು ನೋಡಿ.",
  "gb.d1":"ಸಾಂದ್ರತೆ-ಅವಲಂಬಿತ ಅಂಶಗಳು (ಆಹಾರ, ಸ್ಥಳ, ರೋಗ, ಪರಭಕ್ಷಕಗಳು) ಸಮುದಾಯ ಎಷ್ಟು ಕಿಕ್ಕಿರಿದರೆ ಅಷ್ಟು ಬಲವಾಗಿ ಕೆಲಸ ಮಾಡಿ ಅದನ್ನು ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ K ಕಡೆಗೆ ಎಳೆಯುತ್ತವೆ. ಸಾಂದ್ರತೆ-ಸ್ವತಂತ್ರ ಅಂಶಗಳು (ಬರ, ಹಿಮ, ಬೆಂಕಿ, ಪ್ರವಾಹ) ಸಾಂದ್ರತೆ ಎಷ್ಟೇ ಇರಲಿ ಅದೇ ಭಾಗವನ್ನು ಕೊಲ್ಲುತ್ತವೆ.",
  "t5":"ಸಮಷ್ಟಿಯ ಲಕ್ಷಣಗಳು: ಪ್ರತಿ ಜೀವಿಗೆ ಜನನ ದರ, ಮರಣ ದರ, ಲಿಂಗ ಅನುಪಾತ (ಉದಾ. 60 % ಹೆಣ್ಣು, 40 % ಗಂಡು) ಮತ್ತು ವಯೋ ರಚನೆ. ಸಂತಾನೋತ್ಪತ್ತಿ-ಪೂರ್ವ, ಸಂತಾನೋತ್ಪತ್ತಿ, ಸಂತಾನೋತ್ಪತ್ತಿ-ನಂತರದ ಗುಂಪುಗಳ ವಯೋ ಪಿರಮಿಡ್ ಭವಿಷ್ಯ ತೋರಿಸುತ್ತದೆ: ಅಗಲ ತಳ = ಬೆಳೆಯುತ್ತಿರುವ, ಗಂಟೆ ಆಕಾರ = ಸ್ಥಿರ, ಕಿರಿದಾದ ತಳ = ಕುಗ್ಗುತ್ತಿರುವ ಸಮಷ್ಟಿ.",
  "t6":"ಸಾಂದ್ರತೆ ನಾಲ್ಕು ಪ್ರಕ್ರಿಯೆಗಳಿಂದ ಬದಲಾಗುತ್ತದೆ: Nₜ₊₁ = Nₜ + (B + I) − (D + E) — ಜನನ ಮತ್ತು ವಲಸೆ ಬರುವಿಕೆ ಸೇರಿಸುತ್ತವೆ, ಮರಣ ಮತ್ತು ವಲಸೆ ಹೋಗುವಿಕೆ ಕಳೆಯುತ್ತವೆ. ಈ ಫಲಕದ ಬೆಳವಣಿಗೆ ದರ r, {u} ಗೆ ನಿವ್ವಳ ಫಲಿತಾಂಶ (ಪ್ರತಿ ಜೀವಿಗೆ ಜನನ − ಮರಣ).",
  "p.dist":"ಅಡಚಣೆ (ಮಧ್ಯದಲ್ಲಿ)","dist.dr":"ಬರಗಾಲ: ಆಹಾರ ಅರ್ಧ","dist.inv":"ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದ ಆಹಾರ ಕಸಿಯುತ್ತದೆ","ex.drought":"🌵 ಜಿಂಕೆ ಅಭಯಾರಣ್ಯದಲ್ಲಿ ಬರಗಾಲ","u.drought":"ಜಿಂಕೆಗಳು","t3.drought":"ಅರ್ಧ ಸಮಯದಲ್ಲಿ ಬರಗಾಲ ಹುಲ್ಲನ್ನು ಅರ್ಧ ಮಾಡುತ್ತದೆ, ಆದ್ದರಿಂದ K 600 ರಿಂದ 300 ಜಿಂಕೆಗಳಿಗೆ ಇಳಿಯುತ್ತದೆ. ಕೇಳಿ: ಯಾವ ಜಿಂಕೆಗಳು ಮೊದಲು ಸಾಯುತ್ತವೆ, ಮಳೆ ಮರಳಿದಾಗ ಏನಾಗುತ್ತದೆ?","t7":"ಕೇಳಿ: ಬರಗಾಲ, ಹೊಸ ಬೇಟೆಗಾರ ಅಥವಾ ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದ K ಗೆ ಏನು ಮಾಡುತ್ತವೆ? 'ಅಡಚಣೆ' ಯಲ್ಲಿ 🌵 ಅಥವಾ 🐍 ಆರಿಸಿ ವಕ್ರ ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","t7d":"ಹಂತ {t} ರಲ್ಲಿ ಆವಾಸ ಬದಲಾಗುತ್ತದೆ ({c}): ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ {K} ರಿಂದ {K2} {u} ಗೆ ಇಳಿಯುತ್ತದೆ. ಸಮಷ್ಟಿ {n1} ಇದ್ದು ಹೊಸ ಮಿತಿಯತ್ತ ಸಾಗಿ ಸುಮಾರು {n} ತಲುಪುತ್ತದೆ. ಪರಿಸರ ವ್ಯವಸ್ಥೆಯ ಭೌತಿಕ ಭಾಗಗಳು (ನೀರು, ತಾಪ) ಅಥವಾ ಜೈವಿಕ ಭಾಗಗಳು (ಆಹಾರ, ಬೇಟೆಗಾರರು, ರೋಗ, ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದ) ಬದಲಾದರೆ K ಬದಲಾಗುತ್ತದೆ, ಅದರಿಂದ ಸಮಷ್ಟಿಯ ಗಾತ್ರವೂ ಬದಲಾಗುತ್ತದೆ.","q8":"ಒಂದು ಕೆರೆ {K} ಮೀನುಗಳನ್ನು ಪೋಷಿಸಬಲ್ಲದು. ಒಂದು ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದ ಅವುಗಳ ಆಹಾರದ {f}% ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ, ಆದ್ದರಿಂದ ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ ಅದೇ ಪ್ರಮಾಣದಲ್ಲಿ ಇಳಿಯುತ್ತದೆ. ಹೊಸ K ಎಷ್ಟು, ಸಮಷ್ಟಿ K ಯಲ್ಲಿದ್ದರೆ ಕೆರೆ ಎಷ್ಟು ಮೀನು ಕಳೆದುಕೊಳ್ಳುತ್ತದೆ?","a8":"K₂ = {K}; ಸುಮಾರು {d} ಮೀನು ನಷ್ಟ",
  "q5":"ಒಂದು ಕೊಳದಲ್ಲಿ {N} ಕಪ್ಪೆಗಳಿವೆ. ಒಂದು ವರ್ಷದಲ್ಲಿ {B} ಜನನ, {I} ಕಪ್ಪೆಗಳು ಬರುತ್ತವೆ (ವಲಸೆ ಬರುವಿಕೆ), {D} ಸಾಯುತ್ತವೆ, {E} ಹೊರಹೋಗುತ್ತವೆ (ವಲಸೆ ಹೋಗುವಿಕೆ). ಮುಂದಿನ ವರ್ಷ ಸಮಷ್ಟಿ ಎಷ್ಟು?",
  "s5a":"Nₜ₊₁ = Nₜ + (B + I) − (D + E)",
  "a5":"{x} ಕಪ್ಪೆಗಳು",
  "q6":"{N} ಜನರ ಒಂದು ಹಳ್ಳಿಯಲ್ಲಿ ಒಂದು ವರ್ಷದಲ್ಲಿ {B} ಜನನ ಮತ್ತು {D} ಮರಣ ದಾಖಲಾಗಿವೆ. 1000 ಜನರಿಗೆ ಜನನ ದರ, ಮರಣ ದರ ಎಷ್ಟು, ಜನಸಂಖ್ಯೆ ಬೆಳೆಯುತ್ತಿದೆಯೇ?",
  "s6a":"ಜನನ ದರ = {B} ÷ {N} × 1000 = 1000ಕ್ಕೆ {b}",
  "s6b":"ಮರಣ ದರ = {D} ÷ {N} × 1000 = 1000ಕ್ಕೆ {d}",
  "a6":"1000ಕ್ಕೆ {b} ಮತ್ತು {d}: {grow}",
  "gr.up":"ಬೆಳೆಯುತ್ತಿದೆ",
  "gr.down":"ಕುಗ್ಗುತ್ತಿದೆ",
  "gr.same":"ಸ್ಥಿರವಾಗಿದೆ",
  "q7":"{N} ಜಿಂಕೆಗಳ ಹಿಂಡಿನಲ್ಲಿ {F} ಹೆಣ್ಣುಗಳಿವೆ. ಲಿಂಗ ಅನುಪಾತ (1000 ಗಂಡುಗಳಿಗೆ ಹೆಣ್ಣುಗಳು) ಎಷ್ಟು, ಹೆಣ್ಣುಗಳು ಶೇಕಡಾ ಎಷ್ಟು?",
  "s7a":"ಗಂಡುಗಳು = {N} − {F} = {M}",
  "a7":"1000 ಗಂಡುಗಳಿಗೆ {r} ಹೆಣ್ಣುಗಳು ({p} % ಹೆಣ್ಣು)",
  "name":"ಸಮಷ್ಟಿ (ಜನಸಂಖ್ಯೆ) ಬೆಳವಣಿಗೆ",
  "fsub":"ಪ್ರತಿ ಹಂತದ ಬೆಳವಣಿಗೆ = ಬೆಳವಣಿಗೆ ದರ × ಸಮಷ್ಟಿ × (1 − ಸಮಷ್ಟಿ ÷ ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ K)",
  "idea":"ಸಾಕಷ್ಟು ಆಹಾರ ಮತ್ತು ಸ್ಥಳ ಇದ್ದರೆ ಸಮಷ್ಟಿ ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಅದೇ ಶೇಕಡಾ ಬೆಳೆಯುತ್ತದೆ: ವೇಗವಾಗಿ ಏರುವ J-ಆಕಾರದ ವಕ್ರ. ನಿಜವಾದ ಆವಾಸಗಳಿಗೆ ಮಿತಿ ಇದೆ, ಆದ್ದರಿಂದ N ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ K ಸಮೀಪಿಸಿದಂತೆ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗುತ್ತದೆ: S-ಆಕಾರದ ವಕ್ರ.",
  "p.n0":"ಆರಂಭಿಕ ಸಮಷ್ಟಿ N₀","p.r":"ಬೆಳವಣಿಗೆ ದರ r","p.K":"ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ K","p.T":"ಸಮಯ",
  "ex.milk":"🥛 ಹಾಲಿನಲ್ಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ","ex.deer":"🦌 ಅಭಯಾರಣ್ಯದಲ್ಲಿ ಜಿಂಕೆಗಳು","ex.fish":"🐟 ಹಳ್ಳಿಯ ಕೆರೆಯಲ್ಲಿ ಮೀನುಗಳು","ex.city":"🏙️ ಬೆಳೆಯುತ್ತಿರುವ ನಗರ",
  "u.milk":"ಬ್ಯಾಕ್ಟೀರಿಯಾ","u.deer":"ಜಿಂಕೆಗಳು","u.fish":"ಮೀನುಗಳು","u.city":"ಸಾವಿರ ಜನರು",
  "st.m20":"20 ನಿಮಿಷ","st.yr":"ವರ್ಷ","st.mo":"ತಿಂಗಳು",
  "v.n":"ಈಗಿನ ಸಮಷ್ಟಿ (S-ವಕ್ರ)","v.e":"ಮಿತಿ ಇಲ್ಲದಿದ್ದರೆ (J-ವಕ್ರ)","v.d":"ಈಗಿನ ಬೆಳವಣಿಗೆ","v.half":"ಅತಿ ವೇಗದ ಬೆಳವಣಿಗೆ","v.halfv":"N = {h} ನಲ್ಲಿ ({t} ಹಂತಗಳ ನಂತರ)",
  "c.now":"ಹಂತ {t}: {n} {u}","c.s":"S-ವಕ್ರ: N = {n}","c.j":"J-ವಕ್ರ: N = {n}","c.time":"ಸಮಯ ({st} ಹಂತಗಳು)","c.K":"K = {K}","c.jl":"J: ಮಿತಿ ಇಲ್ಲ","c.sl":"S: ಸ್ಥಿರವಾಗುತ್ತದೆ",
  "t1":"{n0} {u} ಇಂದ ಆರಂಭಿಸಿ, ಪ್ರತಿ {st} ಗೆ {r} % ಬೆಳೆಯುತ್ತದೆ. ಮಿತಿ ಇಲ್ಲದಿದ್ದರೆ {T} ಹಂತಗಳ ನಂತರ {e} ಆಗುತ್ತಿತ್ತು — ಇದು J-ವಕ್ರ.",
  "t2":"ಆಹಾರ ಮತ್ತು ಸ್ಥಳ ಸೀಮಿತ (K = {K} {u}), ಆದ್ದರಿಂದ ಬೆಳವಣಿಗೆ ನಿಧಾನವಾಗುತ್ತದೆ: {T} ಹಂತಗಳ ನಂತರ {n} ಇವೆ — ಇದು S-ವಕ್ರ.",
  "t3.milk":"ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿನಲ್ಲಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳಬಹುದು. ಅದಕ್ಕೇ ಮೇಜಿನ ಮೇಲಿನ ಹಾಲು ಹುಳಿಯಾಗುತ್ತದೆ, ಫ್ರಿಜ್‌ನಲ್ಲಿ ದಿನಗಟ್ಟಲೆ ಉಳಿಯುತ್ತದೆ.",
  "t3.deer":"ಹುಲಿಗಳಿಲ್ಲದೆ, ಹುಲ್ಲು ಕಡಿಮೆ ಇದ್ದರೆ ಜಿಂಕೆಗಳ ಸಂಖ್ಯೆ K ಹತ್ತಿರ ಸ್ಥಿರವಾಗುತ್ತದೆ. ಕೇಳಿ: ಅರ್ಧ ಹುಲ್ಲುಗಾವಲು ನಾಶವಾದರೆ K ಏನಾಗುತ್ತದೆ?",
  "t3.fish":"ಕೆರೆಯಲ್ಲಿ ಆಹಾರ ಮತ್ತು ಆಮ್ಲಜನಕ ಸೀಮಿತ. ಮೀನುಗಳು ಚೆನ್ನಾಗಿ ಬೆಳೆಯಲೆಂದು ಮೀನು ಸಾಕಣೆದಾರರು K ಗಿಂತ ಕಡಿಮೆ ಮೀನು ಬಿಡುತ್ತಾರೆ.",
  "t3.city":"ನಗರ ಮೊದಲು ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ; ನಂತರ ನೀರು, ಮನೆ, ಉದ್ಯೋಗ ಅದನ್ನು ಮಿತಿಗೊಳಿಸುತ್ತವೆ. ಕೇಳಿ: ನಿಮ್ಮ ಊರಿನ ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ ಎಷ್ಟು?",
  "t4":"N = K/2 = {h} ನಲ್ಲಿ ಬೆಳವಣಿಗೆ ಅತಿ ವೇಗ: ಪ್ರತಿ {st} ಗೆ ಸುಮಾರು {g}. K ಹತ್ತಿರ ಜನನ ಮತ್ತು ಮರಣ ಸಮವಾಗುತ್ತವೆ.",
  "q1":"ಫಲಕದ ಮೇಲೆ: N = {n} {u}, K = {K}, ಬೆಳವಣಿಗೆ ದರ ಪ್ರತಿ {st} ಗೆ {r} %. ಮುಂದಿನ ಹಂತದಲ್ಲಿ ಸಮಷ್ಟಿ ಎಷ್ಟು ಬೆಳೆಯುತ್ತದೆ?",
  "s1a":"1 − N/K = 1 − {n}/{K} = {f}",
  "a1":"ಪ್ರತಿ {st} ಗೆ ಸುಮಾರು {d} {u}",
  "q2":"ಉಗುರುಬೆಚ್ಚಗಿನ ಹಾಲಿನಲ್ಲಿ {n} ಬ್ಯಾಕ್ಟೀರಿಯಾ ಇವೆ. ಅವು ಪ್ರತಿ 20 ನಿಮಿಷಕ್ಕೆ ದ್ವಿಗುಣಗೊಳ್ಳುತ್ತವೆ. {h} ಗಂಟೆಗಳ ನಂತರ (ಮಿತಿ ಇಲ್ಲದೆ) ಎಷ್ಟು ಇರುತ್ತವೆ?",
  "s2a":"{h} ಗಂಟೆ = {k} ಬಾರಿ ದ್ವಿಗುಣ",
  "a2":"{n} ಬ್ಯಾಕ್ಟೀರಿಯಾ",
  "q3":"ಜಿಂಕೆಗಳ ಸಮಷ್ಟಿ ವರ್ಷಕ್ಕೆ {r} % ಬೆಳೆಯುತ್ತದೆ. ಅಭಯಾರಣ್ಯದ ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ {K}. ಈಗ {n} ಜಿಂಕೆಗಳಿವೆ. ಮುಂದಿನ ವರ್ಷ ಎಷ್ಟು ಜಿಂಕೆಗಳು ಹೆಚ್ಚುತ್ತವೆ?",
  "a3":"ಸುಮಾರು {d} ಜಿಂಕೆಗಳು",
  "q4":"ಒಂದು ಕೆರೆ {K} ಮೀನುಗಳನ್ನು ಧರಿಸಬಲ್ಲದು (K). ಬೆಳವಣಿಗೆ ದರ ತಿಂಗಳಿಗೆ {r} %. ಯಾವ ಸಮಷ್ಟಿಯಲ್ಲಿ ಬೆಳವಣಿಗೆ ಅತಿ ವೇಗ, ಎಷ್ಟು?",
  "s4a":"ಅತಿ ವೇಗದ ಬೆಳವಣಿಗೆ N = K/2 = {h} ನಲ್ಲಿ",
  "a4":"N = {h} ನಲ್ಲಿ: ತಿಂಗಳಿಗೆ ಸುಮಾರು {g} ಮೀನುಗಳು"
 }
},
// words a teacher may type, by language: law = the topic, ex.<id> = each example, param = "double the …" words, pop = route-boost words;
// pctw = "per cent"; hourw / minw / yearw / monthw / stepw = time words after a number; capw = words before the carrying capacity
kw:{
  en:{law:["population growth","carrying capacity","logistic","exponential growth","j-curve","j curve","s-curve","s curve","growth curve"],
    ex:{milk:["milk","goes sour","spoil","fridge"],deer:["deer","reserve","sanctuary","national park"],fish:["fish","fish pond","fishpond"],city:["city","urban","census"],drought:["drought","dry year","invasive","disturbance"]},
    param:{n0:["start"],r:["rate"],K:["capacity"],T:["time"]},
    pop:["carrying capacity","logistic","j-curve","s-curve","j curve","s curve","exponential growth"],
    drw:["drought","dry year","dry season","rains fail","disturbance"],inv:["invasive","new predator","alien species","introduced species"],pctw:["percent","per cent"],hourw:["hour"],minw:["min"],yearw:["year"],monthw:["month"],stepw:["step","generation"],capw:["capacity","can hold","can support","limit","maximum","k ="]},
  es:{law:["crecimiento de la población","capacidad de carga","logístic","crecimiento exponencial","curva j","curva s"],
    ex:{milk:["leche","se agria"],deer:["ciervo","venado","reserva"],fish:["pez","peces","estanque"],city:["ciudad","urbana"],drought:["sequía","especie invasora","perturbación"]},
    param:{n0:["inicial"],r:["tasa"],K:["capacidad"],T:["tiempo"]},
    pop:["capacidad de carga","logístic","curva j","curva s"],
    drw:["sequía","año seco"],inv:["invasora","invasor","nuevo depredador","especie introducida"],pctw:["por ciento"],hourw:["hora"],minw:["minuto"],yearw:["año"],monthw:["mes"],stepw:["paso","generación"],capw:["capacidad","máximo","límite"]},
  hi:{law:["जनसंख्या वृद्धि","समष्टि","वहन क्षमता","धारण क्षमता","चरघातांकी","लॉजिस्टिक","j-वक्र","s-वक्र"],
    ex:{milk:["दूध","खट्टा"],deer:["हिरण","अभयारण्य"],fish:["मछली","मछलियाँ","तालाब"],city:["शहर","नगर"],drought:["सूखा","आक्रामक प्रजाति"]},
    param:{K:["वहन क्षमता"],r:["वृद्धि दर"]},
    pop:["वहन क्षमता","धारण क्षमता","समष्टि"],
    drw:["सूखा","सूखे"],inv:["आक्रामक प्रजाति","विदेशी प्रजाति","नया शिकारी"],pctw:["प्रतिशत"],hourw:["घंटे","घंटा"],minw:["मिनट"],yearw:["साल","वर्ष"],monthw:["महीने","महीना"],stepw:["चरण","पीढ़ी"],capw:["क्षमता","अधिकतम"]},
  te:{law:["జనాభా పెరుగుదల","వాహక సామర్థ్యం","ఘాతీయ పెరుగుదల","లాజిస్టిక్","j-వక్రం","s-వక్రం"],
    ex:{milk:["పాలు","పాలలో"],deer:["జింక","అభయారణ్య"],fish:["చేప","చెరువు"],city:["నగర"],drought:["కరువు","ఆక్రమణ జాతి"]},
    param:{K:["వాహక సామర్థ్యం"],r:["పెరుగుదల రేటు"]},
    pop:["వాహక సామర్థ్యం"],
    drw:["కరువు"],inv:["ఆక్రమణ జాతి","కొత్త వేటాడే","విదేశీ జాతి"],pctw:["శాతం"],hourw:["గంట"],minw:["నిమిష"],yearw:["సంవత్సర","ఏళ్ల"],monthw:["నెల"],stepw:["దశ","తరం"],capw:["సామర్థ్యం","గరిష్ఠ"]},
  ta:{law:["இனத்தொகை","மக்கள்தொகை வளர்ச்சி","தாங்குதிறன்","அடுக்குக்குறி வளர்ச்சி","லாஜிஸ்டிக்","j-வளைவு","s-வளைவு"],
    ex:{milk:["பாலில்","பால் புளி"],deer:["மான்கள்","சரணாலய"],fish:["மீன்","குளத்தில்"],city:["நகர"],drought:["வறட்சி","ஆக்கிரமிப்பு இனம்"]},
    param:{K:["தாங்குதிறன்"],r:["வளர்ச்சி வீத"]},
    pop:["தாங்குதிறன்","இனத்தொகை"],
    drw:["வறட்சி"],inv:["ஆக்கிரமிப்பு","புதிய வேட்டையாடி","அயல் இனம்"],pctw:["சதவீத"],hourw:["மணி"],minw:["நிமிட"],yearw:["ஆண்டு","வருட"],monthw:["மாத"],stepw:["படி","தலைமுறை"],capw:["திறன்","அதிகபட்ச"]},
  kn:{law:["ಜನಸಂಖ್ಯೆ ಬೆಳವಣಿಗೆ","ಸಮಷ್ಟಿ","ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ","ಘಾತೀಯ","ಲಾಜಿಸ್ಟಿಕ್","j-ವಕ್ರ","s-ವಕ್ರ"],
    ex:{milk:["ಹಾಲು","ಹಾಲಿನ"],deer:["ಜಿಂಕೆ","ಅಭಯಾರಣ್ಯ"],fish:["ಮೀನು","ಕೆರೆ"],city:["ನಗರ"],drought:["ಬರಗಾಲ","ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದ"]},
    param:{K:["ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ"],r:["ಬೆಳವಣಿಗೆ ದರ"]},
    pop:["ಧಾರಣಾ ಸಾಮರ್ಥ್ಯ","ಸಮಷ್ಟಿ"],
    drw:["ಬರಗಾಲ","ಬರ "],inv:["ಆಕ್ರಮಣಕಾರಿ","ಹೊಸ ಬೇಟೆಗಾರ","ಅನ್ಯ ಪ್ರಭೇದ"],pctw:["ಶೇಕಡ"],hourw:["ಗಂಟೆ"],minw:["ನಿಮಿಷ"],yearw:["ವರ್ಷ"],monthw:["ತಿಂಗಳ"],stepw:["ಹಂತ","ಪೀಳಿಗೆ"],capw:["ಸಾಮರ್ಥ್ಯ","ಗರಿಷ್ಠ"]}
}
});
})(window.TB);
