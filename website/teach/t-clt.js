// Sampling Distributions & the Central Limit Theorem — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points,
// problems, prompt parsing and every string in 6 languages. Brief: /home/claude/t/TEACH_TOPIC_BRIEF.md.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='clt', tx=TB.tr(ID);
const fr=x=>x-Math.floor(x), hu=(i,k)=>fr(Math.sin(i*12.9898+k*78.233+0.5)*43758.5453);
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const SD6=Math.sqrt(35/12);
const val=(id,i,p)=>{ const u=hu(i,7); if(id==='dice') return 1+Math.floor(u*6); if(id==='wait') return -10*Math.log(1-u*0.9999); return u<p?1:0; };
const RNG={dice:[1,6],wait:[0,30],poll:[0,1],archery:[0,1]};
let memo={key:'',S:null};
function sim(id,n,k,p){ const key=id+'|'+n+'|'+k+'|'+p; if(memo.key===key) return memo.S;
  const S=[]; for(let j=0;j<k;j++){ let s=0; for(let i=0;i<n;i++) s+=val(id==='archery'?'poll':id,j*101+i+1,p); S.push(s/n); }
  const m=S.reduce((a,b)=>a+b,0)/k, sd=Math.sqrt(S.reduce((a,b)=>a+(b-m)*(b-m),0)/Math.max(1,k-1));
  memo={key,S:{S,m,sd}}; return memo.S; }
const pc=v=>fmt(v*100,1)+' %';
TB.topic({
id:ID, subj:'math', ord:10.85, short:"SE = σ ÷ √n",
hint:[],
route:[{re:'central limit|sampling distribution|standard error|distribution of (the )?sample (mean|proportion)s?|unbiased estimator|bias (and|vs) variability|teorema (del )?l[ií]mite central|distribuci[oó]n muestral|error est[aá]ndar|केंद्रीय सीमा प्रमेय|प्रतिदर्शी बंटन|मानक त्रुटि|కేంద్ర అవధి సిద్ధాంత|నమూనా విభాజన|ప్రామాణిక దోష|மைய எல்லைத் தேற்ற|மாதிரிப் பரவல்|திட்டப் பிழை|ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯ|ಮಾದರಿ ವಿತರಣೆ|ಪ್ರಮಾಣಿತ ದೋಷ|नमूना अनुपात|प्रतिदर्श अनुपात का बंटन|నమూనా అనుపాత|மாதிரி விகிதப் பரவல்|ಮಾದರಿ ಅನುಪಾತದ ವಿತರಣೆ|अभिनति और विचलन|పక్షపాతం, చలనశీలత|பக்கச்சார்பும் மாறுபாடும்|ಪಕ್ಷಪಾತ ಮತ್ತು ಚಲನಶೀಲತೆ',s:16}],
formula:'μ(x̄) = μ,  SE(x̄) = σ ÷ √n;  SE(p̂) = √(p(1 − p) ÷ n)',
params:{ n:{l:'p.n',u:'',min:1,max:100,step:1}, k:{l:'p.k',u:'',min:10,max:400,step:10}, P:{l:'p.P',u:'%',min:1,max:99,step:1}, b:{l:'p.b',u:'%',min:-20,max:20,step:1} },
examples:[
  {id:'dice',set:{n:5,k:200,P:50,b:0}},
  {id:'wait',set:{n:30,k:200,P:50,b:0}},
  {id:'poll',set:{n:50,k:200,P:62,b:0}},
  {id:'archery',set:{n:40,k:40,P:62,b:8}}
],
calc(p){ const n=clamp(Math.round(+p.n||1),1,100), k=clamp(Math.round(+p.k||10),10,400), P=clamp(Math.round(+p.P||50),1,99), b=clamp(Math.round(+p.b||0),-20,20);
  const pp=P/100, pb=clamp(P+b,1,99)/100;
  return {n,k,P,b,pp,pb,seD:SD6/Math.sqrt(n),seW:10/Math.sqrt(n),seP:Math.sqrt(pp*(1-pp)/n),seB:Math.sqrt(pb*(1-pb)/n),np:n*pp,nq:n*(1-pp)}; },
vals(p,r,ex){ const id=ex.id;
  if(id==='dice') return [[tx('v.mu'),'3.5'],[tx('v.sd'),fmt(SD6,2)],['n',fmt(r.n)],[tx('v.se'),fmt(r.seD,3)]];
  if(id==='wait') return [[tx('v.mu'),'10 '+tx('c.min')],[tx('v.sd'),'10 '+tx('c.min')],['n',fmt(r.n)],[tx('v.se'),fmt(r.seW,2)+' '+tx('c.min')]];
  if(id==='poll') return [[tx('v.p'),pc(r.pp)],['n',fmt(r.n)],[tx('v.se'),pc(r.seP)],['np · n(1 − p)',fmt(r.np,1)+' · '+fmt(r.nq,1)]];
  return [[tx('v.p'),pc(r.pp)],[tx('v.b'),(r.b>0?'+':'')+fmt(r.b)+' %'],['n',fmt(r.n)],[tx('v.se'),pc(r.seB)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const id=ex.id, S=sim(id,r.n,r.k,id==='archery'?r.pb:r.pp), n=fmt(r.n), k=fmt(r.k), out=[], pp=id==='poll'||id==='archery', W=(q,v)=>tx('sw.'+q,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  const m=pp?pc(S.m):fmt(S.m,2), s=pp?pc(S.sd):fmt(S.sd,2), v={n,k,m,s,t:pc(r.pp),sg:r.b>0?'+':'',b:fmt(r.b),np:fmt(r.np,1),nq:fmt(r.nq,1)};
  out.push(W(id==='archery'?'archery':id+(r.n===1?'1':'N'),v));
  out.push(W('idea'));
  out.push(id==='dice'?W('diceC',v):id==='wait'?W('waitC',v):id==='poll'?W('pollC',v):r.b===0?W('fair',v):W('bias',v));
  out.push(id==='archery'?W('archB',v):id==='poll'?W(r.np>=10&&r.nq>=10?'pollBell':'pollLumpy',v)
    :r.n>=30?W('big',v):W(id==='wait'?'smallWait':'small',v));
  out.push(W(id==='archery'?'tryA':'try'));
  return out; },
talk(p,r,ex){ const id=ex.id, S=sim(id,r.n,r.k,id==='archery'?r.pb:r.pp);
  const v={n:fmt(r.n),k:fmt(r.k),m:id==='poll'||id==='archery'?pc(S.m):fmt(S.m,2),s:id==='poll'||id==='archery'?pc(S.sd):fmt(S.sd,2),
    se:id==='dice'?fmt(r.seD,2):id==='wait'?fmt(r.seW,2):id==='poll'?pc(r.seP):pc(r.seB),p:pc(r.pp),a:fmt(r.np,1),c:fmt(r.nq,1),b:(r.b>0?'+':'')+fmt(r.b)+' %',e:pc(r.pb)};
  const okP=r.np>=10&&r.nq>=10;
  const t2=id==='poll'?tx(okP?'t2.pollok':'t2.pollno',v):id==='archery'?tx(r.b===0?'t2.arch0':'t2.arch',v):tx(r.n>=30?'t2.big':'t2.small',v);
  return [tx('t1.'+id,v),t2,tx('t5'),tx('t3'),tx('t4.'+id)]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, prop=id==='poll'||id==='archery';
  sky(c,W,H);
  label(c,tx('ex.'+id),300,26,THEME.gold,17);
  const S=sim(id,r.n,r.k,id==='archery'?r.pb:r.pp), k=r.k;
  const m=done?k:Math.max(1,Math.min(k,Math.floor(((t%10)/8)*k)));
  if(id==='archery'){
    const cx=300, cy=300, R=210, sc=700;
    [[R,'#e53935'],[R*0.8,'#fafafa'],[R*0.6,'#1e88e5'],[R*0.4,'#fafafa'],[R*0.2,'#fdd835']].forEach(([rad,col])=>{ c.fillStyle=col; c.beginPath(); c.arc(cx,cy,rad,0,7); c.fill(); });
    c.strokeStyle='#263238'; c.lineWidth=2; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke();
    const shown=Math.min(m,60);
    for(let j=0;j<shown;j++){ const dx=clamp((S.S[j]-r.pp)*sc,-R+6,R-6), dy=clamp((S.S[(j*7+3)%k]-S.m)*sc,-R+6,R-6);
      c.fillStyle=j===shown-1&&!done?THEME.force:'#212121'; c.beginPath(); c.arc(cx+dx,cy+dy,5,0,7); c.fill(); }
    const mx=clamp((S.m-r.pp)*sc,-R,R);
    c.strokeStyle=THEME.good; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy-R-8); c.lineTo(cx,cy+R+8); c.stroke();
    c.strokeStyle=THEME.force; c.setLineDash([6,5]); c.beginPath(); c.moveTo(cx+mx,cy-R-8); c.lineTo(cx+mx,cy+R+8); c.stroke(); c.setLineDash([]);
    label(c,tx('c.true')+' p = '+pc(r.pp),cx-10,cy-R-22,THEME.good,15,'right');
    label(c,tx('c.centre')+' '+pc(S.m),cx+20,cy+R+22,THEME.force,15,'left');
    const unb=Math.abs(r.b)<1, low=r.seB<0.05;
    readout(c,[tx('v.b')+' = '+(r.b>0?'+':'')+fmt(r.b)+' %','SE = √(p(1 − p) ÷ n) = '+pc(r.seB),tx('c.shots',{m:fmt(shown)})],600,80);
    label(c,unb?tx('c.unb'):tx('c.biased'),770,250,unb?THEME.good:THEME.force,18);
    label(c,low?tx('c.lowv'):tx('c.highv'),770,295,low?THEME.good:THEME.fric,18);
    label(c,tx('c.nbig'),770,360,THEME.muted,14);
    return;
  }
  // population panel
  const x0=40, w=520;
  c.fillStyle=THEME.panel; rr(c,x0-14,52,w+28,152,12); c.fill();
  txt(c,tx('c.pop'),x0,66,THEME.muted,14,'left',260);
  if(id==='dice'){ for(let i=0;i<6;i++){ const bw=w/6; c.fillStyle='#ff8a65'; c.fillRect(x0+i*bw+6,110,bw-12,80); txt(c,String(i+1),x0+(i+0.5)*bw,100,ink,14); } }
  else if(id==='wait'){ for(let i=0;i<20;i++){ const bw=w/20, h=110*Math.exp(-(i+0.5)*2/10); c.fillStyle='#4fc3f7'; c.fillRect(x0+i*bw+1,190-h,bw-2,h); }
    [0,10,20,30,40].forEach(v=>txt(c,String(v),x0+v/40*w,198,THEME.muted,11)); }
  else { const bw=w/2; c.fillStyle=THEME.good; c.fillRect(x0+20,190-110*r.pp,bw-40,110*r.pp); c.fillStyle=THEME.fric; c.fillRect(x0+bw+20,190-110*(1-r.pp),bw-40,110*(1-r.pp));
    txt(c,tx('c.yes')+' '+fmt(r.P)+' %',x0+bw/2,82,THEME.good,14,'center',bw-20); txt(c,tx('c.no')+' '+fmt(100-r.P)+' %',x0+bw*1.5,82,THEME.fric,14,'center',bw-20); }
  const mu=id==='dice'?3.5:id==='wait'?10:r.pp, sig=id==='dice'?SD6:id==='wait'?10:Math.sqrt(r.pp*(1-r.pp)), se=sig/Math.sqrt(r.n);
  txt(c,'μ = '+(prop?pc(mu):fmt(mu,2))+'   σ = '+(prop?pc(sig):fmt(sig,2)),x0+w,66,ink,14,'right',260);
  // the current sample as dots
  const cur=Math.min(m,k)-1, nd=Math.min(r.n,40);
  for(let i=0;i<nd;i++){ const v=val(id==='archery'?'poll':id,cur*101+i+1,r.pp), x=x0+8+i*(w-16)/Math.max(1,nd-1||1);
    c.fillStyle=id==='poll'?(v?THEME.good:THEME.fric):'#ffb74d'; c.beginPath(); c.arc(x,224,5,0,7); c.fill(); }
  if(r.n>40) txt(c,'… n = '+fmt(r.n),x0+w,240,THEME.muted,12,'right');
  // sampling distribution histogram
  const [lo,hi]=RNG[id], NB=30, bw=(hi-lo)/NB, cnt=new Array(NB).fill(0);
  for(let j=0;j<m;j++){ const b=clamp(Math.floor((S.S[j]-lo)/bw),0,NB-1); cnt[b]++; }
  const full=new Array(NB).fill(0); for(let j=0;j<k;j++){ full[clamp(Math.floor((S.S[j]-lo)/bw),0,NB-1)]++; }
  const peak=k*bw/(se*Math.sqrt(2*Math.PI)), top=Math.max(...full,Math.min(peak,k), 1), base=495, HH=190;
  c.fillStyle=THEME.panel; rr(c,x0-14,262,w+28,256,12); c.fill();
  txt(c,tx('c.samp'),x0,278,THEME.muted,14,'left',300);
  for(let i=0;i<NB;i++){ const h=HH*cnt[i]/top; c.fillStyle=THEME.vel; c.fillRect(x0+i*w/NB+1,base-h,w/NB-2,h); }
  c.strokeStyle=THEME.gold; c.lineWidth=3; c.beginPath();
  for(let i=0;i<=120;i++){ const x=lo+(hi-lo)*i/120, d=Math.exp(-0.5*Math.pow((x-mu)/se,2))*peak, y=base-Math.min(HH+10,HH*d/top); if(i) c.lineTo(x0+i*w/120,y); else c.moveTo(x0,y); }
  c.stroke();
  const mxp=x0+(mu-lo)/(hi-lo)*w; c.strokeStyle=THEME.good; c.lineWidth=2; c.beginPath(); c.moveTo(mxp,300); c.lineTo(mxp,base); c.stroke();
  c.strokeStyle=THEME.muted; c.beginPath(); c.moveTo(x0,base); c.lineTo(x0+w,base); c.stroke();
  const ticks=id==='dice'?[1,2,3,4,5,6]:id==='wait'?[0,10,20,30]:[0,0.25,0.5,0.75,1];
  ticks.forEach(v=>txt(c,prop?fmt(v*100)+' %':String(v),x0+(v-lo)/(hi-lo)*w,base+12,THEME.muted,11));
  if(!done&&m<k){ const xv=x0+(clamp(S.S[cur],lo,hi)-lo)/(hi-lo)*w; arrow(c,xv,250,xv,base-HH*cnt[clamp(Math.floor((S.S[cur]-lo)/bw),0,NB-1)]/top-4,THEME.force,'',3); }
  const L=[(prop?'SE = √(p(1 − p) ÷ n)':'SE = σ ÷ √n')+' = '+(prop?pc(se):fmt(se,3)),
    tx('c.simm')+' '+(prop?pc(S.m):fmt(S.m,3)),tx('c.sims')+' '+(prop?pc(S.sd):fmt(S.sd,3)),tx('c.shown',{m:fmt(m),k:fmt(k)})];
  readout(c,L,600,70);
  let ok, why;
  if(prop){ ok=r.np>=10&&r.nq>=10; why='np = '+fmt(r.np,1)+',  n(1 − p) = '+fmt(r.nq,1); }
  else if(id==='dice'){ ok=r.n>=5; why='n = '+fmt(r.n); } else { ok=r.n>=30; why='n = '+fmt(r.n); }
  label(c,why,770,230,ink,15);
  label(c,ok?tx('c.norm'):tx('c.skew'),770,272,ok?THEME.good:THEME.fric,16);
  txt(c,'— '+tx('c.curve'),770,320,THEME.gold,14,'center',320);
},
problems(p,r,ex){
  const id=ex.id; let cur;
  if(id==='dice'||id==='wait'){ const mu=id==='dice'?'3.5':'10', sd=id==='dice'?fmt(SD6,2):'10', se=id==='dice'?r.seD:r.seW;
    cur={from:true,q:tx('q1.mean',{mu,sd,n:fmt(r.n)}),steps:[tx('s1a',{mu}),`SE = σ ÷ √n = ${sd} ÷ √${fmt(r.n)} = ${fmt(se,3)}`,tx(r.n>=30?'s1big':'s1small')],ans:tx('a1',{mu,se:fmt(se,3)})}; }
  else if(id==='poll') cur={from:true,q:tx('q1.poll',{p:pc(r.pp),n:fmt(r.n)}),steps:[tx('s1p',{p:pc(r.pp)}),`SE = √(${fmt(r.pp,2)} × ${fmt(1-r.pp,2)} ÷ ${fmt(r.n)}) = ${fmt(r.seP,4)}`,`np = ${fmt(r.np,1)},  n(1 − p) = ${fmt(r.nq,1)}`],ans:tx(r.np>=10&&r.nq>=10?'a1pok':'a1pno',{p:pc(r.pp),se:pc(r.seP)})};
  else cur={from:true,q:tx('q1.arch',{p:pc(r.pp),b:(r.b>0?'+':'')+fmt(r.b)+' %',n:fmt(r.n)}),steps:[tx('s1b',{e:pc(r.pb)}),`SE = √(${fmt(r.pb,2)} × ${fmt(1-r.pb,2)} ÷ ${fmt(r.n)}) = ${fmt(r.seB,4)}`,tx('s1c')],ans:tx('a1b',{e:pc(r.pb),se:pc(r.seB)})};
  const sd2=pick([8,12,15,20,30]), n2=pick([16,25,36,64,100]), mu2=pick([150,250,500,75]);
  const q2={q:tx('q2',{mu:mu2,sd:sd2,n:n2}),steps:[tx('s1a',{mu:mu2}),`SE = ${sd2} ÷ √${n2} = ${sd2} ÷ ${Math.sqrt(n2)} = ${fmt(sd2/Math.sqrt(n2),2)}`],ans:tx('a1',{mu:mu2,se:fmt(sd2/Math.sqrt(n2),2)})};
  const p3=pick([0.2,0.3,0.4,0.5,0.6]), n3=pick([50,100,400,900]), se3=Math.sqrt(p3*(1-p3)/n3);
  const q3={q:tx('q3',{p:fmt(p3*100)+' %',n:n3}),steps:[`SE = √(${p3} × ${fmt(1-p3,1)} ÷ ${n3}) = ${fmt(se3,4)}`,`np = ${fmt(n3*p3)},  n(1 − p) = ${fmt(n3*(1-p3))} ≥ 10 ✔`],ans:'SE = '+pc(se3)};
  const mu4=pick([40,50,60]), sd4=pick([6,8,10]), n4=pick([16,25,64]), dz=pick([-3,-2.5,-1,1,1.5,2.5]), se4=sd4/Math.sqrt(n4), x4=+(mu4+dz*se4).toFixed(2), z4=(x4-mu4)/se4;
  const q4={q:tx('q4',{mu:mu4,sd:sd4,n:n4,x:fmt(x4,2)}),steps:[`SE = ${sd4} ÷ √${n4} = ${fmt(se4,2)}`,`z = (${fmt(x4,2)} − ${mu4}) ÷ ${fmt(se4,2)} = ${fmt(z4,2)}`],ans:tx(Math.abs(z4)>2?'a4u':'a4n',{z:fmt(z4,2)})};
  const f5=pick([2,3,4,5]);
  const q5={q:tx('q5',{f:f5}),steps:['SE = σ ÷ √n',`√(${f5*f5}n) = ${f5}√n → SE ÷ ${f5}`],ans:tx('a5',{g:f5*f5})};
  return [cur,q2,q3,q4,q5];
},
parse(q,nums,setP,x){ const K=x.KW, low=x.raw.toLowerCase(), last=(s,list)=>Math.max(-1,...(list||[]).map(w=>s.lastIndexOf(w)));
  nums.forEach(n=>{ if(n.kind) return; const bef=low.slice(Math.max(0,n.at-18),n.at), aft=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').slice(0,14);
    if(/^\s*%/.test(aft)){ n.kind='used'; if(last(bef,K.bw)>=0) setP('b',n.v); else setP('P',n.v); return; }
    if(x.has(aft,K.many)){ n.kind='used'; setP('k',n.v); return; }
    n.kind='used'; setP('n',n.v); }); },
tests:[
  ["en","central limit theorem with dice: average of 5 dice, 200 samples","dice",{"n":5,"k":200}],
  ["en","sampling distribution of sample mean waiting times at a clinic, n = 30","wait",{"n":30}],
  ["en","sampling distribution of the sample proportion: canteen poll, p = 62%, n = 50","poll",{"P":62,"n":50}],
  ["en","bias and variability of an estimator: archery target, bias 8%","archery",{"b":8}],
  ["es","teorema del límite central con dados: promedio de 10 dados","dice",{"n":10}],
  ["es","distribución muestral de la proporción: encuesta del comedor, 40 %","poll",{"P":40}],
  ["hi","केंद्रीय सीमा प्रमेय: क्लिनिक में प्रतीक्षा समय, n = 40","wait",{"n":40}],
  ["hi","अभिनति और विचलन: तीरंदाज़ी निशाना","archery",{}],
  ["te","కేంద్ర అవధి సిద్ధాంతం: 5 పాచికల సగటు","dice",{"n":5}],
  ["te","నమూనా అనుపాతం విభాజనం: క్యాంటీన్ సర్వే 62 %","poll",{"P":62}],
  ["ta","மைய எல்லைத் தேற்றம்: மருத்துவமனை காத்திருப்பு நேரம்","wait",{}],
  ["ta","பக்கச்சார்பும் மாறுபாடும்: வில்வித்தை இலக்கு","archery",{}],
  ["kn","ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯ: 5 ದಾಳಗಳ ಸರಾಸರಿ","dice",{"n":5}],
  ["kn","ಮಾದರಿ ಅನುಪಾತದ ವಿತರಣೆ: ಕ್ಯಾಂಟೀನ್ ಸಮೀಕ್ಷೆ","poll",{}]
],
i18n:{
 en:{
  "sw.dice1":"Each group rolls {n} die and works out the average. We repeat this {k} times.","sw.diceN":"Each group rolls {n} dice and works out the average. We repeat this {k} times.","sw.wait1":"We record how long {n} patient waits at a clinic and take the average wait. We repeat this {k} times.","sw.waitN":"We record how long {n} patients wait at a clinic and take the average wait. We repeat this {k} times.","sw.poll1":"In the whole school, {t} of students like the new menu. We ask {n} random student and find the share who like it, {k} times.","sw.pollN":"In the whole school, {t} of students like the new menu. We ask {n} random students and find the share who like it, {k} times.","sw.archery":"We guess the share of fans (truly {t}) with a survey of {n} people, {k} times. Each guess is like an arrow at a target.","sw.idea":"<b>Central Limit Theorem</b>: the averages of many samples pile up around the true value in a <b>bell shape</b>, and bigger samples make the pile narrower.","sw.diceC":"One die averages 3.5. Our {k} averages centre at <b>{m}</b>, with a typical spread of {s}.","sw.waitC":"The true average wait is 10 minutes. Our {k} averages centre at <b>{m} min</b>, with a typical spread of {s} min.","sw.pollC":"Our {k} polls centre at <b>{m}</b>, close to the true {t}, with a typical spread of {s}.","sw.fair":"The survey is fair (no bias), so the guesses centre at <b>{m}</b>, close to the true {t}.","sw.bias":"The survey is unfair by {sg}{b} % (<b>bias</b>: it always leans one way), so the guesses centre at {m}, not at {t}.","sw.archB":"A bigger sample makes the arrows land <b>closer together</b>, but it cannot fix a bias. Spread now: {s}.","sw.pollBell":"Check: we expect {np} \"yes\" and {nq} \"no\" in each poll. Both are 10 or more, so the bars form a smooth <b>bell</b>.","sw.pollLumpy":"Check: we expect {np} \"yes\" and {nq} \"no\" in each poll. One is below 10, so the bars look lumpy, not like a bell yet.","sw.big":"With {n} in each sample (30 or more), the bars look like a smooth <b>bell</b>.","sw.smallWait":"With only {n} in each sample, the bars still lean to one side. Use 30 or more.","sw.small":"With only {n} in each sample, the bars are not quite a smooth bell yet. Use 30 or more.","sw.tryA":"Try it: set the bias to 0 and watch the arrows centre on the bullseye; then raise the sample size and watch them bunch closer.","sw.try":"Try it: move the \"sample size n\" slider up and watch the blue bars get narrower.",
  "name":"Sampling Distributions & the Central Limit Theorem",
  "fsub":"the sample mean x̄ centres on μ with standard error σ ÷ √n; the sample proportion p̂ centres on p with SE √(p(1 − p) ÷ n); for large n both are close to normal",
  "idea":"Take many random samples and work out the mean of each. Those means pile up into a new distribution, the sampling distribution. It centres on the true value, it gets narrower as n grows, and for large samples it is close to a normal curve even when the population is skewed. That is the Central Limit Theorem.",
  "p.n":"sample size n","p.k":"number of samples","p.P":"population proportion p","p.b":"bias of the method",
  "ex.dice":"🎲 Averages of dice in class","ex.wait":"⏱️ Clinic waiting times","ex.poll":"🍱 Canteen poll: p̂","ex.archery":"🎯 Bias vs variability",
  "v.mu":"population mean μ","v.sd":"population SD σ","v.se":"standard error SE","v.p":"true proportion p","v.b":"bias",
  "c.pop":"population","c.samp":"sampling distribution","c.shown":"samples drawn: {m} of {k}","c.simm":"mean of the samples:","c.sims":"spread of the samples:",
  "c.norm":"close to normal ✔","c.skew":"not yet normal: use a bigger n","c.curve":"normal curve with SE","c.min":"min","c.yes":"yes","c.no":"no",
  "c.true":"true","c.centre":"centre of estimates","c.shots":"estimates shown: {m}","c.unb":"unbiased ✔","c.biased":"biased: centre is off","c.lowv":"low variability","c.highv":"high variability","c.nbig":"bigger n → tighter, not less biased",
  "t1.dice":"Each sample is {n} dice; its mean x̄ is one dot in the lower graph. After {k} samples the dots centre at {m} (μ = 3.5) with spread {s}, close to σ ÷ √n = {se}.",
  "t1.wait":"Waiting times are skewed: most people wait a little, a few wait very long. Yet the means of {k} samples of {n} centre at {m} min with spread {s} min ≈ 10 ÷ √n = {se} min.",
  "t1.poll":"In the whole school p = {p} like the new menu. Each poll of {n} students gives a p̂; {k} polls centre at {m} with spread {s} ≈ √(p(1 − p) ÷ n) = {se}.",
  "t1.archery":"The method has bias {b}, so the estimates centre at {e}, not at p = {p}. Their spread is SE = {se}: that is variability, a different idea from bias.",
  "t2.big":"Central Limit Theorem: with n = {n} (30 or more) the distribution of x̄ is close to normal, whatever shape the population has.",
  "t2.small":"With only n = {n} the sampling distribution still shows the population's shape. The Central Limit Theorem needs a large n (about 30 or more) for skewed populations.",
  "t2.pollok":"Large-counts check: np = {a} and n(1 − p) = {c} are both at least 10, so p̂ is close to normal.",
  "t2.pollno":"Large-counts check fails: np = {a}, n(1 − p) = {c}. One is below 10, so p̂ is lumpy and skewed; take a bigger sample.",
  "t2.arch":"A bigger sample makes the shots tighter (less variability) but it does not move the centre: bias {b} comes from the method, such as a voluntary-response poll.",
  "t2.arch0":"With bias 0 the estimates centre on the true value: the method is unbiased. A random sample gives an unbiased estimator; n only controls the spread.",
  "t3":"Ask the class: to halve the standard error, how many times bigger must the sample be? (4 times, because √4 = 2.)",
  "t5":"x̄ and p̂ are unbiased estimators: their sampling distributions centre on μ and p. Larger samples lower the variability; they do not fix a biased method.",
  "t4.dice":"Try it in class: each group rolls 5 dice, works out the mean and adds a sticker to a shared dot plot. The bell shape appears within one lesson.",
  "t4.wait":"Hospitals plan staff from average waiting times. One patient's wait is unpredictable, but the mean over 30 patients is stable and nearly normal.",
  "t4.poll":"Election polls and school surveys report p̂ with a margin of error built from this standard error.",
  "t4.archery":"Archery picture: bias = arrows centred away from the bullseye; variability = how scattered they are. A good survey aims for low bias and low variability.",
  "q1.mean":"On the board: population μ = {mu}, σ = {sd}, samples of n = {n}. Find the centre and the standard error of the sampling distribution of x̄.",
  "s1a":"The mean of the sampling distribution equals the population mean: μ(x̄) = {mu}.","s1big":"n ≥ 30, so by the Central Limit Theorem x̄ is close to normal.","s1small":"n is small, so x̄ is only close to normal if the population is.",
  "a1":"μ(x̄) = {mu}, SE = {se}",
  "q1.poll":"On the board: p = {p} in the population, samples of n = {n}. Find the centre and standard error of p̂ and check if p̂ is close to normal.",
  "s1p":"Centre: μ(p̂) = p = {p}.","a1pok":"centre {p}, SE = {se}; close to normal","a1pno":"centre {p}, SE = {se}; not close to normal (counts below 10)",
  "q1.arch":"On the board: true p = {p}, the method has bias {b}, n = {n}. Where do the estimates centre and what is their standard error?",
  "s1b":"Centre = p + bias = {e}.","s1c":"A bigger n lowers SE but the centre stays off by the bias.","a1b":"centre {e}, SE = {se}",
  "q2":"A machine fills bags: μ = {mu} g, σ = {sd} g. For random samples of {n} bags, find the centre and standard error of x̄.",
  "q3":"{p} of students walk to school. For random samples of {n} students, find the standard error of p̂ and check the large-counts condition.",
  "q4":"Battery life: μ = {mu} h, σ = {sd} h. A random sample of {n} batteries has x̄ = {x} h. Find z for this x̄. Is it unusual?",
  "a4u":"z = {z}: unusual (more than 2 SE from μ)","a4n":"z = {z}: not unusual (within 2 SE)",
  "q5":"How many times bigger must n be to make the standard error {f} times smaller?","a5":"{g} times bigger"
 },
 es:{
  "sw.dice1":"Cada grupo lanza {n} dado y calcula la media. Lo repetimos {k} veces.","sw.diceN":"Cada grupo lanza {n} dados y calcula la media. Lo repetimos {k} veces.","sw.wait1":"Anotamos cuánto espera {n} paciente en una clínica y sacamos la espera media. Lo repetimos {k} veces.","sw.waitN":"Anotamos cuánto esperan {n} pacientes en una clínica y sacamos la espera media. Lo repetimos {k} veces.","sw.poll1":"En todo el colegio, al {t} de los alumnos le gusta el menú nuevo. Preguntamos a {n} alumno al azar y hallamos la proporción a la que le gusta, {k} veces.","sw.pollN":"En todo el colegio, al {t} de los alumnos le gusta el menú nuevo. Preguntamos a {n} alumnos al azar y hallamos la proporción a la que le gusta, {k} veces.","sw.archery":"Estimamos la proporción de aficionados (en realidad {t}) con una encuesta a {n} personas, {k} veces. Cada estimación es como una flecha lanzada a una diana.","sw.idea":"<b>Teorema del límite central</b>: las medias de muchas muestras se amontonan alrededor del valor verdadero con <b>forma de campana</b>, y las muestras más grandes hacen el montón más estrecho.","sw.diceC":"Un dado da de media 3.5. Nuestras {k} medias se centran en <b>{m}</b>, con una dispersión típica de {s}.","sw.waitC":"La espera media verdadera es de 10 minutos. Nuestras {k} medias se centran en <b>{m} min</b>, con una dispersión típica de {s} min.","sw.pollC":"Nuestras {k} encuestas se centran en <b>{m}</b>, cerca del verdadero {t}, con una dispersión típica de {s}.","sw.fair":"La encuesta es justa (sin sesgo), así que las estimaciones se centran en <b>{m}</b>, cerca del verdadero {t}.","sw.bias":"La encuesta está desviada en {sg}{b} % (<b>sesgo</b>: siempre se inclina hacia un lado), así que las estimaciones se centran en {m}, no en {t}.","sw.archB":"Una muestra más grande hace que las flechas caigan <b>más juntas</b>, pero no puede corregir un sesgo. Dispersión ahora: {s}.","sw.pollBell":"Comprobación: esperamos {np} \"sí\" y {nq} \"no\" en cada encuesta. Los dos son 10 o más, así que las barras forman una <b>campana</b> suave.","sw.pollLumpy":"Comprobación: esperamos {np} \"sí\" y {nq} \"no\" en cada encuesta. Uno es menor que 10, así que las barras salen irregulares, todavía no como una campana.","sw.big":"Con {n} en cada muestra (30 o más), las barras parecen una <b>campana</b> suave.","sw.smallWait":"Con solo {n} en cada muestra, las barras todavía se inclinan hacia un lado. Usa 30 o más.","sw.small":"Con solo {n} en cada muestra, las barras todavía no son del todo una campana suave. Usa 30 o más.","sw.tryA":"Pruébalo: pon el sesgo en 0 y mira cómo las flechas se centran en la diana; luego sube el tamaño de muestra y mira cómo se juntan.","sw.try":"Pruébalo: sube el control \"tamaño de muestra n\" y mira cómo las barras azules se estrechan.",
  "name":"Distribuciones muestrales y teorema del límite central",
  "fsub":"la media muestral x̄ se centra en μ con error estándar σ ÷ √n; la proporción muestral p̂ se centra en p con SE √(p(1 − p) ÷ n); con n grande ambas son casi normales",
  "idea":"Toma muchas muestras aleatorias y calcula la media de cada una. Esas medias forman una nueva distribución, la distribución muestral. Se centra en el valor verdadero, se estrecha al crecer n y, con muestras grandes, es casi normal aunque la población sea asimétrica. Eso es el teorema del límite central.",
  "p.n":"tamaño de muestra n","p.k":"número de muestras","p.P":"proporción en la población p","p.b":"sesgo del método",
  "ex.dice":"🎲 Promedios de dados en clase","ex.wait":"⏱️ Tiempos de espera en la clínica","ex.poll":"🍱 Encuesta del comedor: p̂","ex.archery":"🎯 Sesgo frente a variabilidad",
  "v.mu":"media de la población μ","v.sd":"desviación típica σ","v.se":"error estándar SE","v.p":"proporción verdadera p","v.b":"sesgo",
  "c.pop":"población","c.samp":"distribución muestral","c.shown":"muestras tomadas: {m} de {k}","c.simm":"media de las muestras:","c.sims":"dispersión de las muestras:",
  "c.norm":"casi normal ✔","c.skew":"aún no es normal: usa un n mayor","c.curve":"curva normal con SE","c.min":"min","c.yes":"sí","c.no":"no",
  "c.true":"verdadero","c.centre":"centro de las estimaciones","c.shots":"estimaciones: {m}","c.unb":"insesgado ✔","c.biased":"sesgado: el centro se desvía","c.lowv":"poca variabilidad","c.highv":"mucha variabilidad","c.nbig":"n mayor → más juntas, no menos sesgo",
  "t1.dice":"Cada muestra son {n} dados; su media x̄ es un punto del gráfico de abajo. Tras {k} muestras los puntos se centran en {m} (μ = 3.5) con dispersión {s}, cerca de σ ÷ √n = {se}.",
  "t1.wait":"Los tiempos de espera son asimétricos: casi todos esperan poco y unos pocos mucho. Aun así, las medias de {k} muestras de {n} se centran en {m} min con dispersión {s} min ≈ 10 ÷ √n = {se} min.",
  "t1.poll":"En toda la escuela p = {p} quiere el menú nuevo. Cada encuesta a {n} alumnos da un p̂; {k} encuestas se centran en {m} con dispersión {s} ≈ √(p(1 − p) ÷ n) = {se}.",
  "t1.archery":"El método tiene sesgo {b}, así que las estimaciones se centran en {e}, no en p = {p}. Su dispersión es SE = {se}: eso es variabilidad, otra idea distinta del sesgo.",
  "t2.big":"Teorema del límite central: con n = {n} (30 o más) la distribución de x̄ es casi normal, tenga la forma que tenga la población.",
  "t2.small":"Con solo n = {n} la distribución muestral aún muestra la forma de la población. Para poblaciones asimétricas el teorema necesita un n grande (unos 30 o más).",
  "t2.pollok":"Condición de conteos grandes: np = {a} y n(1 − p) = {c} son al menos 10, así que p̂ es casi normal.",
  "t2.pollno":"Falla la condición: np = {a}, n(1 − p) = {c}. Uno es menor que 10, así que p̂ es irregular y asimétrica; toma una muestra mayor.",
  "t2.arch":"Una muestra mayor junta más los tiros (menos variabilidad) pero no mueve el centro: el sesgo {b} viene del método, como una encuesta de respuesta voluntaria.",
  "t2.arch0":"Con sesgo 0 las estimaciones se centran en el valor verdadero: el método es insesgado. Una muestra aleatoria da un estimador insesgado; n solo controla la dispersión.",
  "t3":"Pregunta a la clase: para reducir a la mitad el error estándar, ¿cuántas veces mayor debe ser la muestra? (4 veces, porque √4 = 2.)",
  "t5":"x̄ y p̂ son estimadores insesgados: sus distribuciones muestrales se centran en μ y en p. Las muestras grandes bajan la variabilidad; no arreglan un método sesgado.",
  "t4.dice":"Pruébalo en clase: cada grupo lanza 5 dados, calcula la media y pega una etiqueta en un diagrama de puntos común. La campana aparece en una sola clase.",
  "t4.wait":"Los hospitales organizan al personal con tiempos medios de espera. La espera de un paciente es impredecible, pero la media de 30 pacientes es estable y casi normal.",
  "t4.poll":"Las encuestas electorales y escolares dan p̂ con un margen de error construido con este error estándar.",
  "t4.archery":"Imagen del tiro con arco: sesgo = flechas centradas lejos del blanco; variabilidad = cuánto se dispersan. Una buena encuesta busca poco sesgo y poca variabilidad.",
  "q1.mean":"En la pizarra: población μ = {mu}, σ = {sd}, muestras de n = {n}. Halla el centro y el error estándar de la distribución muestral de x̄.",
  "s1a":"La media de la distribución muestral es la media de la población: μ(x̄) = {mu}.","s1big":"n ≥ 30, así que por el teorema del límite central x̄ es casi normal.","s1small":"n es pequeño: x̄ solo es casi normal si la población lo es.",
  "a1":"μ(x̄) = {mu}, SE = {se}",
  "q1.poll":"En la pizarra: p = {p} en la población, muestras de n = {n}. Halla el centro y el error estándar de p̂ y comprueba si p̂ es casi normal.",
  "s1p":"Centro: μ(p̂) = p = {p}.","a1pok":"centro {p}, SE = {se}; casi normal","a1pno":"centro {p}, SE = {se}; no es casi normal (conteos menores que 10)",
  "q1.arch":"En la pizarra: p verdadera = {p}, el método tiene sesgo {b}, n = {n}. ¿Dónde se centran las estimaciones y cuál es su error estándar?",
  "s1b":"Centro = p + sesgo = {e}.","s1c":"Un n mayor baja el SE, pero el centro sigue desviado por el sesgo.","a1b":"centro {e}, SE = {se}",
  "q2":"Una máquina llena bolsas: μ = {mu} g, σ = {sd} g. Para muestras aleatorias de {n} bolsas, halla el centro y el error estándar de x̄.",
  "q3":"El {p} de los alumnos va a pie a la escuela. Para muestras aleatorias de {n} alumnos, halla el error estándar de p̂ y comprueba la condición de conteos grandes.",
  "q4":"Duración de pilas: μ = {mu} h, σ = {sd} h. Una muestra aleatoria de {n} pilas tiene x̄ = {x} h. Halla z para esta x̄. ¿Es inusual?",
  "a4u":"z = {z}: inusual (a más de 2 SE de μ)","a4n":"z = {z}: no es inusual (dentro de 2 SE)",
  "q5":"¿Cuántas veces mayor debe ser n para que el error estándar sea {f} veces menor?","a5":"{g} veces mayor"
 },
 hi:{
  "sw.dice1":"हर समूह {n} पासा फेंकता है और औसत निकालता है। हम यह {k} बार दोहराते हैं।","sw.diceN":"हर समूह {n} पासे फेंकता है और औसत निकालता है। हम यह {k} बार दोहराते हैं।","sw.wait1":"हम लिखते हैं कि क्लिनिक में {n} मरीज़ कितनी देर इंतज़ार करता है, और औसत इंतज़ार निकालते हैं। हम यह {k} बार दोहराते हैं।","sw.waitN":"हम लिखते हैं कि क्लिनिक में {n} मरीज़ कितनी देर इंतज़ार करते हैं, और औसत इंतज़ार निकालते हैं। हम यह {k} बार दोहराते हैं।","sw.poll1":"पूरे स्कूल में {t} विद्यार्थियों को नया मेन्यू पसंद है। हम यादृच्छिक रूप से चुने {n} विद्यार्थी से पूछते हैं और पसंद करने वालों का हिस्सा निकालते हैं, {k} बार।","sw.pollN":"पूरे स्कूल में {t} विद्यार्थियों को नया मेन्यू पसंद है। हम यादृच्छिक रूप से चुने {n} विद्यार्थियों से पूछते हैं और पसंद करने वालों का हिस्सा निकालते हैं, {k} बार।","sw.archery":"हम {n} लोगों के सर्वे से प्रशंसकों का हिस्सा (असल में {t}) अनुमान लगाते हैं, {k} बार। हर अनुमान निशाने पर चलाए गए एक तीर जैसा है।","sw.idea":"<b>केंद्रीय सीमा प्रमेय</b>: बहुत-से प्रतिदर्शों के औसत असली मान के आसपास <b>घंटी के आकार</b> में इकट्ठे होते हैं, और बड़े प्रतिदर्श इस ढेर को पतला करते हैं।","sw.diceC":"एक पासे का औसत 3.5 है। हमारे {k} औसतों का केंद्र <b>{m}</b> पर है, और सामान्य फैलाव {s} है।","sw.waitC":"असली औसत इंतज़ार 10 मिनट है। हमारे {k} औसतों का केंद्र <b>{m} मिनट</b> पर है, और सामान्य फैलाव {s} मिनट है।","sw.pollC":"हमारे {k} सर्वेक्षणों का केंद्र <b>{m}</b> पर है, असली मान {t} के पास, और सामान्य फैलाव {s} है।","sw.fair":"सर्वे निष्पक्ष है (कोई अभिनति नहीं), इसलिए अनुमानों का केंद्र <b>{m}</b> पर है, असली मान {t} के पास।","sw.bias":"सर्वे {sg}{b} % से पक्षपाती है (<b>अभिनति</b>: यह हमेशा एक ओर झुकता है), इसलिए अनुमानों का केंद्र {m} पर है, असली मान {t} पर नहीं।","sw.archB":"बड़ा प्रतिदर्श तीरों को <b>पास-पास</b> गिराता है, पर अभिनति को ठीक नहीं कर सकता। अभी फैलाव: {s}।","sw.pollBell":"जाँच: हर सर्वे में हम {np} \"हाँ\" और {nq} \"नहीं\" की उम्मीद करते हैं। दोनों 10 या ज़्यादा हैं, इसलिए पट्टियाँ एक चिकनी <b>घंटी</b> बनाती हैं।","sw.pollLumpy":"जाँच: हर सर्वे में हम {np} \"हाँ\" और {nq} \"नहीं\" की उम्मीद करते हैं। एक 10 से कम है, इसलिए पट्टियाँ ऊबड़-खाबड़ दिखती हैं, अभी घंटी जैसी नहीं।","sw.big":"हर प्रतिदर्श में {n} होने पर (30 या ज़्यादा), पट्टियाँ एक चिकनी <b>घंटी</b> जैसी दिखती हैं।","sw.smallWait":"हर प्रतिदर्श में केवल {n} होने पर पट्टियाँ अब भी एक ओर झुकी रहती हैं। 30 या ज़्यादा लीजिए।","sw.small":"हर प्रतिदर्श में केवल {n} होने पर पट्टियाँ अभी पूरी तरह चिकनी घंटी नहीं बनातीं। 30 या ज़्यादा लीजिए।","sw.tryA":"करके देखिए: अभिनति 0 कीजिए और तीरों को निशाने के बीच में आते देखिए; फिर प्रतिदर्श आकार बढ़ाइए और उन्हें पास-पास सिमटते देखिए।","sw.try":"करके देखिए: \"प्रतिदर्श आकार n\" स्लाइडर ऊपर खिसकाइए और नीली पट्टियों को पतला होते देखिए।",
  "name":"प्रतिदर्शी बंटन और केंद्रीय सीमा प्रमेय",
  "fsub":"प्रतिदर्श माध्य x̄ का केंद्र μ, मानक त्रुटि σ ÷ √n; प्रतिदर्श अनुपात p̂ का केंद्र p, SE √(p(1 − p) ÷ n); बड़े n पर दोनों लगभग प्रसामान्य",
  "idea":"कई यादृच्छिक प्रतिदर्श लो और हर एक का माध्य निकालो। ये माध्य मिलकर एक नया बंटन बनाते हैं: प्रतिदर्शी बंटन। इसका केंद्र सही मान पर होता है, n बढ़ने पर यह पतला होता है, और बड़े प्रतिदर्श में यह लगभग प्रसामान्य वक्र बन जाता है, चाहे समष्टि तिरछी हो। यही केंद्रीय सीमा प्रमेय है।",
  "p.n":"प्रतिदर्श आकार n","p.k":"प्रतिदर्शों की संख्या","p.P":"समष्टि अनुपात p","p.b":"विधि की अभिनति",
  "ex.dice":"🎲 कक्षा में पासों का औसत","ex.wait":"⏱️ क्लिनिक में प्रतीक्षा समय","ex.poll":"🍱 कैंटीन सर्वे: p̂","ex.archery":"🎯 अभिनति बनाम विचलनशीलता",
  "v.mu":"समष्टि माध्य μ","v.sd":"समष्टि मानक विचलन σ","v.se":"मानक त्रुटि SE","v.p":"सही अनुपात p","v.b":"अभिनति",
  "c.pop":"समष्टि","c.samp":"प्रतिदर्शी बंटन","c.shown":"लिए गए प्रतिदर्श: {m} / {k}","c.simm":"प्रतिदर्शों का माध्य:","c.sims":"प्रतिदर्शों का फैलाव:",
  "c.norm":"लगभग प्रसामान्य ✔","c.skew":"अभी प्रसामान्य नहीं: बड़ा n लो","c.curve":"SE वाला प्रसामान्य वक्र","c.min":"मिनट","c.yes":"हाँ","c.no":"नहीं",
  "c.true":"सही","c.centre":"अनुमानों का केंद्र","c.shots":"दिखाए अनुमान: {m}","c.unb":"अनभिनत ✔","c.biased":"अभिनत: केंद्र हटा हुआ","c.lowv":"कम विचलनशीलता","c.highv":"अधिक विचलनशीलता","c.nbig":"बड़ा n → पास-पास, अभिनति कम नहीं",
  "t1.dice":"हर प्रतिदर्श {n} पासे है; उसका माध्य x̄ नीचे के ग्राफ़ में एक बिंदु है। {k} प्रतिदर्शों के बाद बिंदुओं का केंद्र {m} (μ = 3.5) और फैलाव {s} है, जो σ ÷ √n = {se} के पास है।",
  "t1.wait":"प्रतीक्षा समय तिरछा है: ज़्यादातर लोग थोड़ा रुकते हैं, कुछ बहुत देर। फिर भी {n} के {k} प्रतिदर्शों के माध्यों का केंद्र {m} मिनट और फैलाव {s} मिनट ≈ 10 ÷ √n = {se} मिनट है।",
  "t1.poll":"पूरे स्कूल में p = {p} नया मेनू चाहते हैं। {n} विद्यार्थियों का हर सर्वे एक p̂ देता है; {k} सर्वे का केंद्र {m}, फैलाव {s} ≈ √(p(1 − p) ÷ n) = {se}।",
  "t1.archery":"विधि में अभिनति {b} है, इसलिए अनुमानों का केंद्र {e} है, p = {p} नहीं। उनका फैलाव SE = {se} है: यह विचलनशीलता है, अभिनति से अलग विचार।",
  "t2.big":"केंद्रीय सीमा प्रमेय: n = {n} (30 या अधिक) पर x̄ का बंटन लगभग प्रसामान्य है, समष्टि का आकार कुछ भी हो।",
  "t2.small":"केवल n = {n} पर प्रतिदर्शी बंटन में अभी समष्टि का आकार दिखता है। तिरछी समष्टि के लिए प्रमेय को बड़ा n (लगभग 30 या अधिक) चाहिए।",
  "t2.pollok":"बड़ी गिनती की जाँच: np = {a} और n(1 − p) = {c} दोनों कम से कम 10 हैं, इसलिए p̂ लगभग प्रसामान्य है।",
  "t2.pollno":"जाँच विफल: np = {a}, n(1 − p) = {c}। एक 10 से कम है, इसलिए p̂ ऊबड़-खाबड़ और तिरछा है; बड़ा प्रतिदर्श लो।",
  "t2.arch":"बड़ा प्रतिदर्श तीरों को पास-पास लाता है (कम विचलनशीलता) पर केंद्र नहीं हिलाता: अभिनति {b} विधि से आती है, जैसे स्वैच्छिक उत्तर वाला सर्वे।",
  "t2.arch0":"अभिनति 0 पर अनुमानों का केंद्र सही मान पर है: विधि अनभिनत है। यादृच्छिक प्रतिदर्श अनभिनत आकलक देता है; n केवल फैलाव तय करता है।",
  "t3":"कक्षा से पूछो: मानक त्रुटि आधी करने के लिए प्रतिदर्श कितने गुना बड़ा चाहिए? (4 गुना, क्योंकि √4 = 2।)",
  "t5":"x̄ और p̂ अनभिनत आकलक हैं: उनके प्रतिदर्शी बंटन का केंद्र μ और p पर है। बड़े प्रतिदर्श विचलनशीलता घटाते हैं; अभिनत विधि को ठीक नहीं करते।",
  "t4.dice":"कक्षा में करके देखो: हर समूह 5 पासे फेंके, माध्य निकाले और साझा बिंदु आलेख पर निशान लगाए। एक ही पीरियड में घंटी का आकार दिखने लगता है।",
  "t4.wait":"अस्पताल औसत प्रतीक्षा समय से कर्मचारी तय करते हैं। एक रोगी की प्रतीक्षा का अनुमान कठिन है, पर 30 रोगियों का माध्य स्थिर और लगभग प्रसामान्य है।",
  "t4.poll":"चुनावी सर्वे और स्कूल सर्वे p̂ को इसी मानक त्रुटि से बनी त्रुटि सीमा के साथ बताते हैं।",
  "t4.archery":"तीरंदाज़ी चित्र: अभिनति = तीर निशाने के केंद्र से हटकर; विचलनशीलता = तीर कितने बिखरे। अच्छा सर्वे कम अभिनति और कम विचलनशीलता चाहता है।",
  "q1.mean":"बोर्ड पर: समष्टि μ = {mu}, σ = {sd}, प्रतिदर्श n = {n}। x̄ के प्रतिदर्शी बंटन का केंद्र और मानक त्रुटि ज्ञात करो।",
  "s1a":"प्रतिदर्शी बंटन का माध्य समष्टि माध्य के बराबर: μ(x̄) = {mu}।","s1big":"n ≥ 30, इसलिए केंद्रीय सीमा प्रमेय से x̄ लगभग प्रसामान्य है।","s1small":"n छोटा है, इसलिए x̄ तभी लगभग प्रसामान्य है जब समष्टि हो।",
  "a1":"μ(x̄) = {mu}, SE = {se}",
  "q1.poll":"बोर्ड पर: समष्टि में p = {p}, प्रतिदर्श n = {n}। p̂ का केंद्र और मानक त्रुटि ज्ञात करो और जाँचो कि p̂ लगभग प्रसामान्य है या नहीं।",
  "s1p":"केंद्र: μ(p̂) = p = {p}।","a1pok":"केंद्र {p}, SE = {se}; लगभग प्रसामान्य","a1pno":"केंद्र {p}, SE = {se}; प्रसामान्य नहीं (गिनती 10 से कम)",
  "q1.arch":"बोर्ड पर: सही p = {p}, विधि की अभिनति {b}, n = {n}। अनुमानों का केंद्र कहाँ है और मानक त्रुटि कितनी है?",
  "s1b":"केंद्र = p + अभिनति = {e}।","s1c":"बड़ा n मानक त्रुटि घटाता है, पर केंद्र अभिनति जितना हटा रहता है।","a1b":"केंद्र {e}, SE = {se}",
  "q2":"एक मशीन थैले भरती है: μ = {mu} g, σ = {sd} g। {n} थैलों के यादृच्छिक प्रतिदर्शों के लिए x̄ का केंद्र और मानक त्रुटि ज्ञात करो।",
  "q3":"{p} विद्यार्थी पैदल स्कूल आते हैं। {n} विद्यार्थियों के यादृच्छिक प्रतिदर्शों के लिए p̂ की मानक त्रुटि ज्ञात करो और बड़ी गिनती की शर्त जाँचो।",
  "q4":"बैटरी की आयु: μ = {mu} घंटे, σ = {sd} घंटे। {n} बैटरियों के यादृच्छिक प्रतिदर्श में x̄ = {x} घंटे। इस x̄ का z ज्ञात करो। क्या यह असामान्य है?",
  "a4u":"z = {z}: असामान्य (μ से 2 SE से अधिक)","a4n":"z = {z}: असामान्य नहीं (2 SE के भीतर)",
  "q5":"मानक त्रुटि {f} गुना छोटी करने के लिए n कितने गुना बड़ा करना होगा?","a5":"{g} गुना बड़ा"
 },
 te:{
  "sw.dice1":"ప్రతి బృందం {n} పాచికను వేసి సగటు లెక్కిస్తుంది. దీన్ని {k} సార్లు మళ్లీ చేస్తాం.","sw.diceN":"ప్రతి బృందం {n} పాచికలను వేసి సగటు లెక్కిస్తుంది. దీన్ని {k} సార్లు మళ్లీ చేస్తాం.","sw.wait1":"క్లినిక్‌లో {n} రోగి ఎంతసేపు ఎదురుచూస్తారో రాసుకుని, సగటు ఎదురుచూపు లెక్కిస్తాం. దీన్ని {k} సార్లు మళ్లీ చేస్తాం.","sw.waitN":"క్లినిక్‌లో {n} మంది రోగులు ఎంతసేపు ఎదురుచూస్తారో రాసుకుని, సగటు ఎదురుచూపు లెక్కిస్తాం. దీన్ని {k} సార్లు మళ్లీ చేస్తాం.","sw.poll1":"పాఠశాల మొత్తంలో {t} విద్యార్థులకు కొత్త మెనూ నచ్చింది. యాదృచ్ఛికంగా ఎంచుకున్న {n} విద్యార్థిని అడిగి, నచ్చినవారి వాటా లెక్కిస్తాం, {k} సార్లు.","sw.pollN":"పాఠశాల మొత్తంలో {t} విద్యార్థులకు కొత్త మెనూ నచ్చింది. యాదృచ్ఛికంగా ఎంచుకున్న {n} మంది విద్యార్థులను అడిగి, నచ్చినవారి వాటా లెక్కిస్తాం, {k} సార్లు.","sw.archery":"{n} మందితో సర్వే చేసి అభిమానుల వాటాను (నిజానికి {t}) అంచనా వేస్తాం, {k} సార్లు. ప్రతి అంచనా లక్ష్యం వైపు వేసిన బాణం లాంటిది.","sw.idea":"<b>కేంద్ర అవధి సిద్ధాంతం</b>: చాలా నమూనాల సగటులు నిజమైన విలువ చుట్టూ <b>గంట ఆకారంలో</b> పోగవుతాయి, పెద్ద నమూనాలు ఆ పోగును సన్నగా చేస్తాయి.","sw.diceC":"ఒక పాచిక సగటు 3.5. మన {k} సగటుల కేంద్రం <b>{m}</b>, సాధారణ వ్యాప్తి {s}.","sw.waitC":"నిజమైన సగటు ఎదురుచూపు 10 నిమిషాలు. మన {k} సగటుల కేంద్రం <b>{m} నిమిషాలు</b>, సాధారణ వ్యాప్తి {s} నిమిషాలు.","sw.pollC":"మన {k} సర్వేల కేంద్రం <b>{m}</b>, నిజమైన విలువకు దగ్గరగా (నిజమైన విలువ = {t}), సాధారణ వ్యాప్తి {s}.","sw.fair":"సర్వే న్యాయంగా ఉంది (పక్షపాతం లేదు), కాబట్టి అంచనాల కేంద్రం <b>{m}</b>, నిజమైన విలువకు దగ్గరగా (నిజమైన విలువ = {t}).","sw.bias":"సర్వేలో {sg}{b} % పక్షపాతం ఉంది (<b>పక్షపాతం</b>: అది ఎప్పుడూ ఒకవైపు వాలుతుంది), కాబట్టి అంచనాల కేంద్రం {m}; నిజమైన విలువ {t} కాదు.","sw.archB":"పెద్ద నమూనా బాణాలను <b>దగ్గర దగ్గరగా</b> పడేలా చేస్తుంది, కానీ పక్షపాతాన్ని సరిచేయలేదు. ఇప్పటి వ్యాప్తి: {s}.","sw.pollBell":"సరిచూడండి: ప్రతి సర్వేలో {np} \"అవును\", {nq} \"కాదు\" ఆశిస్తాం. రెండూ 10 లేదా అంతకంటే ఎక్కువ, కాబట్టి కడ్డీలు నునుపైన <b>గంట</b> ఆకారం ఏర్పరుస్తాయి.","sw.pollLumpy":"సరిచూడండి: ప్రతి సర్వేలో {np} \"అవును\", {nq} \"కాదు\" ఆశిస్తాం. ఒకటి 10 కంటే తక్కువ, కాబట్టి కడ్డీలు ఎగుడుదిగుడుగా కనిపిస్తాయి, ఇంకా గంట లాగా లేవు.","sw.big":"ప్రతి నమూనాలో {n} ఉంటే (30 లేదా ఎక్కువ), కడ్డీలు నునుపైన <b>గంట</b> లాగా కనిపిస్తాయి.","sw.smallWait":"ప్రతి నమూనాలో {n} మాత్రమే ఉంటే, కడ్డీలు ఇంకా ఒకవైపు వాలి ఉంటాయి. 30 లేదా ఎక్కువ వాడండి.","sw.small":"ప్రతి నమూనాలో {n} మాత్రమే ఉంటే, కడ్డీలు ఇంకా పూర్తిగా నునుపైన గంట కావు. 30 లేదా ఎక్కువ వాడండి.","sw.tryA":"ప్రయత్నించండి: పక్షపాతాన్ని 0 చేసి, బాణాలు లక్ష్యం మధ్యలో కేంద్రీకృతమవడం చూడండి; తర్వాత నమూనా పరిమాణం పెంచి అవి దగ్గరగా గుమిగూడడం చూడండి.","sw.try":"ప్రయత్నించండి: \"నమూనా పరిమాణం n\" స్లైడర్‌ను పెంచి, నీలి కడ్డీలు సన్నబడడం చూడండి.",
  "name":"నమూనా విభాజనాలు, కేంద్ర అవధి సిద్ధాంతం",
  "fsub":"నమూనా సగటు x̄ కేంద్రం μ, ప్రామాణిక దోషం σ ÷ √n; నమూనా అనుపాతం p̂ కేంద్రం p, SE √(p(1 − p) ÷ n); పెద్ద n కి రెండూ దాదాపు సాధారణం",
  "idea":"చాలా యాదృచ్ఛిక నమూనాలు తీసుకుని ప్రతి దాని సగటు లెక్కించు. ఆ సగటులు కలిసి కొత్త విభాజనం ఏర్పరుస్తాయి: నమూనా విభాజనం. దాని కేంద్రం నిజ విలువ వద్ద ఉంటుంది, n పెరిగితే అది సన్నబడుతుంది, పెద్ద నమూనాలకు జనాభా వక్రంగా ఉన్నా అది దాదాపు సాధారణ వక్రం అవుతుంది. ఇదే కేంద్ర అవధి సిద్ధాంతం.",
  "p.n":"నమూనా పరిమాణం n","p.k":"నమూనాల సంఖ్య","p.P":"జనాభా అనుపాతం p","p.b":"పద్ధతి పక్షపాతం",
  "ex.dice":"🎲 తరగతిలో పాచికల సగటు","ex.wait":"⏱️ క్లినిక్‌లో వేచి ఉండే సమయం","ex.poll":"🍱 క్యాంటీన్ సర్వే: p̂","ex.archery":"🎯 పక్షపాతం, చలనశీలత",
  "v.mu":"జనాభా సగటు μ","v.sd":"జనాభా ప్రామాణిక విచలనం σ","v.se":"ప్రామాణిక దోషం SE","v.p":"నిజ అనుపాతం p","v.b":"పక్షపాతం",
  "c.pop":"జనాభా","c.samp":"నమూనా విభాజనం","c.shown":"తీసిన నమూనాలు: {m} / {k}","c.simm":"నమూనాల సగటు:","c.sims":"నమూనాల వ్యాప్తి:",
  "c.norm":"దాదాపు సాధారణం ✔","c.skew":"ఇంకా సాధారణం కాదు: పెద్ద n వాడు","c.curve":"SE తో సాధారణ వక్రం","c.min":"నిమి","c.yes":"అవును","c.no":"కాదు",
  "c.true":"నిజ","c.centre":"అంచనాల కేంద్రం","c.shots":"చూపిన అంచనాలు: {m}","c.unb":"పక్షపాతం లేదు ✔","c.biased":"పక్షపాతం: కేంద్రం జరిగింది","c.lowv":"తక్కువ చలనశీలత","c.highv":"ఎక్కువ చలనశీలత","c.nbig":"పెద్ద n → దగ్గరగా, పక్షపాతం తగ్గదు",
  "t1.dice":"ప్రతి నమూనా {n} పాచికలు; దాని సగటు x̄ కింది గ్రాఫ్‌లో ఒక చుక్క. {k} నమూనాల తర్వాత చుక్కల కేంద్రం {m} (μ = 3.5), వ్యాప్తి {s}, ఇది σ ÷ √n = {se} కి దగ్గర.",
  "t1.wait":"వేచి ఉండే సమయం వక్రంగా ఉంటుంది: చాలామంది కొంచెం, కొందరు చాలా సేపు. అయినా {n} చొప్పున {k} నమూనాల సగటుల కేంద్రం {m} నిమి, వ్యాప్తి {s} నిమి ≈ 10 ÷ √n = {se} నిమి.",
  "t1.poll":"పాఠశాల మొత్తంలో p = {p} కొత్త మెనూ కోరుకుంటున్నారు. {n} విద్యార్థుల ప్రతి సర్వే ఒక p̂ ఇస్తుంది; {k} సర్వేల కేంద్రం {m}, వ్యాప్తి {s} ≈ √(p(1 − p) ÷ n) = {se}.",
  "t1.archery":"పద్ధతికి పక్షపాతం {b} ఉంది, అందుకే అంచనాల కేంద్రం {e}, p = {p} కాదు. వాటి వ్యాప్తి SE = {se}: ఇది చలనశీలత, పక్షపాతం కంటే వేరే భావన.",
  "t2.big":"కేంద్ర అవధి సిద్ధాంతం: n = {n} (30 లేదా ఎక్కువ) అయితే జనాభా ఆకారం ఏదైనా x̄ విభాజనం దాదాపు సాధారణం.",
  "t2.small":"n = {n} మాత్రమే అయితే నమూనా విభాజనంలో ఇంకా జనాభా ఆకారం కనిపిస్తుంది. వక్ర జనాభాలకు సిద్ధాంతానికి పెద్ద n (సుమారు 30 పైగా) కావాలి.",
  "t2.pollok":"పెద్ద లెక్కల తనిఖీ: np = {a}, n(1 − p) = {c} రెండూ కనీసం 10, కాబట్టి p̂ దాదాపు సాధారణం.",
  "t2.pollno":"తనిఖీ విఫలం: np = {a}, n(1 − p) = {c}. ఒకటి 10 కంటే తక్కువ, కాబట్టి p̂ వంకరగా ఉంటుంది; పెద్ద నమూనా తీసుకో.",
  "t2.arch":"పెద్ద నమూనా బాణాలను దగ్గర చేస్తుంది (తక్కువ చలనశీలత) కానీ కేంద్రాన్ని కదపదు: పక్షపాతం {b} పద్ధతి వల్ల వస్తుంది, ఇష్టపూర్వక స్పందన సర్వే లాగా.",
  "t2.arch0":"పక్షపాతం 0 అయితే అంచనాల కేంద్రం నిజ విలువ వద్ద: పద్ధతి నిష్పక్షపాతం. యాదృచ్ఛిక నమూనా నిష్పక్షపాత అంచనాకారిని ఇస్తుంది; n వ్యాప్తిని మాత్రమే నియంత్రిస్తుంది.",
  "t3":"తరగతిని అడుగు: ప్రామాణిక దోషం సగం చేయాలంటే నమూనా ఎన్ని రెట్లు పెద్దది కావాలి? (4 రెట్లు, ఎందుకంటే √4 = 2.)",
  "t5":"x̄, p̂ నిష్పక్షపాత అంచనాకారులు: వాటి నమూనా విభాజనాల కేంద్రం μ, p వద్ద. పెద్ద నమూనాలు చలనశీలతను తగ్గిస్తాయి; పక్షపాత పద్ధతిని సరిచేయవు.",
  "t4.dice":"తరగతిలో చేసి చూడు: ప్రతి బృందం 5 పాచికలు వేసి సగటు లెక్కించి ఉమ్మడి చుక్కల పటంలో గుర్తు పెట్టాలి. ఒక్క పీరియడ్‌లోనే గంట ఆకారం కనిపిస్తుంది.",
  "t4.wait":"ఆసుపత్రులు సగటు వేచి ఉండే సమయంతో సిబ్బందిని నిర్ణయిస్తాయి. ఒక రోగి నిరీక్షణ ఊహించలేం, కానీ 30 మంది సగటు స్థిరంగా, దాదాపు సాధారణంగా ఉంటుంది.",
  "t4.poll":"ఎన్నికల సర్వేలు, పాఠశాల సర్వేలు ఈ ప్రామాణిక దోషంతో కట్టిన దోష పరిమితితో p̂ ను చెబుతాయి.",
  "t4.archery":"విలువిద్య చిత్రం: పక్షపాతం = బాణాలు గురి కేంద్రం నుంచి దూరంగా; చలనశీలత = అవి ఎంత చెల్లాచెదురు. మంచి సర్వే తక్కువ పక్షపాతం, తక్కువ చలనశీలత కోరుతుంది.",
  "q1.mean":"బోర్డుపై: జనాభా μ = {mu}, σ = {sd}, నమూనాలు n = {n}. x̄ నమూనా విభాజనం కేంద్రం, ప్రామాణిక దోషం కనుగొను.",
  "s1a":"నమూనా విభాజనం సగటు = జనాభా సగటు: μ(x̄) = {mu}.","s1big":"n ≥ 30, కాబట్టి కేంద్ర అవధి సిద్ధాంతం ప్రకారం x̄ దాదాపు సాధారణం.","s1small":"n చిన్నది, జనాభా సాధారణమైతేనే x̄ దాదాపు సాధారణం.",
  "a1":"μ(x̄) = {mu}, SE = {se}",
  "q1.poll":"బోర్డుపై: జనాభాలో p = {p}, నమూనాలు n = {n}. p̂ కేంద్రం, ప్రామాణిక దోషం కనుగొని p̂ దాదాపు సాధారణమా తనిఖీ చెయ్యి.",
  "s1p":"కేంద్రం: μ(p̂) = p = {p}.","a1pok":"కేంద్రం {p}, SE = {se}; దాదాపు సాధారణం","a1pno":"కేంద్రం {p}, SE = {se}; సాధారణం కాదు (లెక్కలు 10 కంటే తక్కువ)",
  "q1.arch":"బోర్డుపై: నిజ p = {p}, పద్ధతి పక్షపాతం {b}, n = {n}. అంచనాల కేంద్రం ఎక్కడ, ప్రామాణిక దోషం ఎంత?",
  "s1b":"కేంద్రం = p + పక్షపాతం = {e}.","s1c":"పెద్ద n ప్రామాణిక దోషం తగ్గిస్తుంది, కానీ కేంద్రం పక్షపాతం అంత జరిగే ఉంటుంది.","a1b":"కేంద్రం {e}, SE = {se}",
  "q2":"ఒక యంత్రం సంచులు నింపుతుంది: μ = {mu} g, σ = {sd} g. {n} సంచుల యాదృచ్ఛిక నమూనాలకు x̄ కేంద్రం, ప్రామాణిక దోషం కనుగొను.",
  "q3":"{p} విద్యార్థులు నడిచి పాఠశాలకు వస్తారు. {n} విద్యార్థుల యాదృచ్ఛిక నమూనాలకు p̂ ప్రామాణిక దోషం కనుగొని పెద్ద లెక్కల షరతు తనిఖీ చెయ్యి.",
  "q4":"బ్యాటరీ జీవితం: μ = {mu} గం, σ = {sd} గం. {n} బ్యాటరీల యాదృచ్ఛిక నమూనాలో x̄ = {x} గం. ఈ x̄ కి z కనుగొను. ఇది అసాధారణమా?",
  "a4u":"z = {z}: అసాధారణం (μ నుంచి 2 SE కంటే దూరం)","a4n":"z = {z}: అసాధారణం కాదు (2 SE లోపల)",
  "q5":"ప్రామాణిక దోషం {f} రెట్లు తగ్గాలంటే n ఎన్ని రెట్లు పెరగాలి?","a5":"{g} రెట్లు పెద్దది"
 },
 ta:{
  "sw.dice1":"ஒவ்வொரு குழுவும் {n} பகடையை உருட்டிச் சராசரியைக் கணக்கிடுகிறது. இதை {k} முறை திரும்பச் செய்கிறோம்.","sw.diceN":"ஒவ்வொரு குழுவும் {n} பகடைகளை உருட்டிச் சராசரியைக் கணக்கிடுகிறது. இதை {k} முறை திரும்பச் செய்கிறோம்.","sw.wait1":"மருத்துவமனையில் {n} நோயாளி எவ்வளவு நேரம் காத்திருக்கிறார் என்று பதிவுசெய்து, சராசரிக் காத்திருப்பைக் கணக்கிடுகிறோம். இதை {k} முறை திரும்பச் செய்கிறோம்.","sw.waitN":"மருத்துவமனையில் {n} நோயாளிகள் எவ்வளவு நேரம் காத்திருக்கிறார்கள் என்று பதிவுசெய்து, சராசரிக் காத்திருப்பைக் கணக்கிடுகிறோம். இதை {k} முறை திரும்பச் செய்கிறோம்.","sw.poll1":"பள்ளி முழுவதிலும் {t} மாணவர்களுக்குப் புதிய உணவுப் பட்டியல் பிடித்திருக்கிறது. சமவாய்ப்பாகத் தேர்ந்த {n} மாணவரிடம் கேட்டு, பிடித்தவர்களின் பங்கைக் கணக்கிடுகிறோம், {k} முறை.","sw.pollN":"பள்ளி முழுவதிலும் {t} மாணவர்களுக்குப் புதிய உணவுப் பட்டியல் பிடித்திருக்கிறது. சமவாய்ப்பாகத் தேர்ந்த {n} மாணவர்களிடம் கேட்டு, பிடித்தவர்களின் பங்கைக் கணக்கிடுகிறோம், {k} முறை.","sw.archery":"{n} பேரிடம் கணக்கெடுப்பு நடத்தி ரசிகர்களின் பங்கை (உண்மையில் {t}) மதிப்பிடுகிறோம், {k} முறை. ஒவ்வொரு மதிப்பீடும் இலக்கை நோக்கி எய்த அம்பு போன்றது.","sw.idea":"<b>மைய எல்லைத் தேற்றம்</b>: பல மாதிரிகளின் சராசரிகள் உண்மையான மதிப்பைச் சுற்றி <b>மணி வடிவில்</b> குவிகின்றன; பெரிய மாதிரிகள் அந்தக் குவியலைக் குறுகலாக்குகின்றன.","sw.diceC":"ஒரு பகடையின் சராசரி 3.5. நம் {k} சராசரிகளின் மையம் <b>{m}</b>, வழக்கமான பரவல் {s}.","sw.waitC":"உண்மையான சராசரிக் காத்திருப்பு 10 நிமிடம். நம் {k} சராசரிகளின் மையம் <b>{m} நிமிடம்</b>, வழக்கமான பரவல் {s} நிமிடம்.","sw.pollC":"நம் {k} கணக்கெடுப்புகளின் மையம் <b>{m}</b>, உண்மையான மதிப்புக்கு அருகில் (உண்மையான மதிப்பு = {t}); வழக்கமான பரவல் {s}.","sw.fair":"கணக்கெடுப்பு நியாயமானது (பக்கச்சார்பு இல்லை), எனவே மதிப்பீடுகளின் மையம் <b>{m}</b>, உண்மையான மதிப்புக்கு அருகில் (உண்மையான மதிப்பு = {t}).","sw.bias":"கணக்கெடுப்பில் {sg}{b} % பக்கச்சார்பு உள்ளது (<b>பக்கச்சார்பு</b>: அது எப்போதும் ஒரு பக்கம் சாய்கிறது), எனவே மதிப்பீடுகளின் மையம் {m}; உண்மையான மதிப்பு {t} அல்ல.","sw.archB":"பெரிய மாதிரி அம்புகளை <b>நெருக்கமாக</b> விழச் செய்கிறது, ஆனால் பக்கச்சார்பைச் சரிசெய்ய முடியாது. இப்போதைய பரவல்: {s}.","sw.pollBell":"சரிபார்ப்பு: ஒவ்வொரு கணக்கெடுப்பிலும் {np} \"ஆம்\", {nq} \"இல்லை\" என்று எதிர்பார்க்கிறோம். இரண்டும் 10 அல்லது அதற்கு மேல், எனவே பட்டைகள் மென்மையான <b>மணி</b> வடிவம் பெறுகின்றன.","sw.pollLumpy":"சரிபார்ப்பு: ஒவ்வொரு கணக்கெடுப்பிலும் {np} \"ஆம்\", {nq} \"இல்லை\" என்று எதிர்பார்க்கிறோம். ஒன்று 10 க்குக் குறைவு, எனவே பட்டைகள் மேடுபள்ளமாகத் தெரிகின்றன, இன்னும் மணி போல இல்லை.","sw.big":"ஒவ்வொரு மாதிரியிலும் {n} இருந்தால் (30 அல்லது மேல்), பட்டைகள் மென்மையான <b>மணி</b> போலத் தெரிகின்றன.","sw.smallWait":"ஒவ்வொரு மாதிரியிலும் {n} மட்டுமே இருந்தால், பட்டைகள் இன்னும் ஒரு பக்கம் சாய்ந்திருக்கின்றன. 30 அல்லது மேல் பயன்படுத்துங்கள்.","sw.small":"ஒவ்வொரு மாதிரியிலும் {n} மட்டுமே இருந்தால், பட்டைகள் இன்னும் முழுமையான மென்மையான மணி ஆகவில்லை. 30 அல்லது மேல் பயன்படுத்துங்கள்.","sw.tryA":"முயன்று பாருங்கள்: பக்கச்சார்பை 0 ஆக்கி, அம்புகள் இலக்கின் நடுவில் குவிவதைப் பாருங்கள்; பிறகு மாதிரி அளவை உயர்த்தி அவை நெருங்குவதைப் பாருங்கள்.","sw.try":"முயன்று பாருங்கள்: \"மாதிரி அளவு n\" நகர்த்தியை மேலே நகர்த்தி, நீலப் பட்டைகள் குறுகுவதைப் பாருங்கள்.",
  "name":"மாதிரிப் பரவல்களும் மைய எல்லைத் தேற்றமும்",
  "fsub":"மாதிரிச் சராசரி x̄ இன் மையம் μ, திட்டப் பிழை σ ÷ √n; மாதிரி விகிதம் p̂ இன் மையம் p, SE √(p(1 − p) ÷ n); பெரிய n இல் இரண்டும் ஏறக்குறைய இயல்நிலை",
  "idea":"பல சமவாய்ப்பு மாதிரிகளை எடுத்து ஒவ்வொன்றின் சராசரியைக் கணக்கிடு. அந்தச் சராசரிகள் ஒரு புதிய பரவலை உருவாக்கும்: மாதிரிப் பரவல். அதன் மையம் உண்மை மதிப்பில் இருக்கும், n கூடினால் அது குறுகும், பெரிய மாதிரிகளுக்கு முழுமைத்தொகுதி சாய்ந்திருந்தாலும் அது ஏறக்குறைய இயல்நிலை வளைவரை ஆகும். இதுவே மைய எல்லைத் தேற்றம்.",
  "p.n":"மாதிரி அளவு n","p.k":"மாதிரிகளின் எண்ணிக்கை","p.P":"முழுமைத்தொகுதி விகிதம் p","p.b":"முறையின் பக்கச்சார்பு",
  "ex.dice":"🎲 வகுப்பில் பகடைச் சராசரி","ex.wait":"⏱️ மருத்துவமனை காத்திருப்பு நேரம்","ex.poll":"🍱 சிற்றுண்டிச்சாலை கணக்கெடுப்பு: p̂","ex.archery":"🎯 பக்கச்சார்பும் மாறுபாடும்",
  "v.mu":"முழுமைத்தொகுதி சராசரி μ","v.sd":"திட்ட விலக்கம் σ","v.se":"திட்டப் பிழை SE","v.p":"உண்மை விகிதம் p","v.b":"பக்கச்சார்பு",
  "c.pop":"முழுமைத்தொகுதி","c.samp":"மாதிரிப் பரவல்","c.shown":"எடுத்த மாதிரிகள்: {m} / {k}","c.simm":"மாதிரிகளின் சராசரி:","c.sims":"மாதிரிகளின் பரவல்:",
  "c.norm":"ஏறக்குறைய இயல்நிலை ✔","c.skew":"இன்னும் இயல்நிலை இல்லை: பெரிய n","c.curve":"SE உடன் இயல்நிலை வளைவரை","c.min":"நிமி","c.yes":"ஆம்","c.no":"இல்லை",
  "c.true":"உண்மை","c.centre":"மதிப்பீடுகளின் மையம்","c.shots":"காட்டிய மதிப்பீடுகள்: {m}","c.unb":"பக்கச்சார்பற்றது ✔","c.biased":"பக்கச்சார்புடையது: மையம் விலகியது","c.lowv":"குறைந்த மாறுபாடு","c.highv":"அதிக மாறுபாடு","c.nbig":"பெரிய n → நெருக்கம், பக்கச்சார்பு குறையாது",
  "t1.dice":"ஒவ்வொரு மாதிரியும் {n} பகடைகள்; அதன் சராசரி x̄ கீழ் வரைபடத்தில் ஒரு புள்ளி. {k} மாதிரிகளுக்குப் பின் புள்ளிகளின் மையம் {m} (μ = 3.5), பரவல் {s}; இது σ ÷ √n = {se} க்கு அருகில்.",
  "t1.wait":"காத்திருப்பு நேரம் சாய்ந்தது: பலர் சிறிது நேரம், சிலர் நீண்ட நேரம். ஆனாலும் {n} அளவுள்ள {k} மாதிரிகளின் சராசரிகளின் மையம் {m} நிமி, பரவல் {s} நிமி ≈ 10 ÷ √n = {se} நிமி.",
  "t1.poll":"பள்ளி முழுவதிலும் p = {p} புதிய உணவுப்பட்டியலை விரும்புகின்றனர். {n} மாணவர்களின் ஒவ்வொரு கணக்கெடுப்பும் ஒரு p̂ தரும்; {k} கணக்கெடுப்புகளின் மையம் {m}, பரவல் {s} ≈ √(p(1 − p) ÷ n) = {se}.",
  "t1.archery":"முறைக்குச் பக்கச்சார்பு {b} உள்ளது, எனவே மதிப்பீடுகளின் மையம் {e}, p = {p} அல்ல. அவற்றின் பரவல் SE = {se}: இது மாறுபாடு, பக்கச்சார்பிலிருந்து வேறான கருத்து.",
  "t2.big":"மைய எல்லைத் தேற்றம்: n = {n} (30 அல்லது அதிகம்) எனில் முழுமைத்தொகுதியின் வடிவம் எதுவாயினும் x̄ இன் பரவல் ஏறக்குறைய இயல்நிலை.",
  "t2.small":"n = {n} மட்டும் எனில் மாதிரிப் பரவலில் இன்னும் முழுமைத்தொகுதியின் வடிவம் தெரியும். சாய்ந்த தொகுதிகளுக்குப் பெரிய n (சுமார் 30 மேல்) தேவை.",
  "t2.pollok":"பெரிய எண்ணிக்கைச் சோதனை: np = {a}, n(1 − p) = {c} இரண்டும் குறைந்தது 10, எனவே p̂ ஏறக்குறைய இயல்நிலை.",
  "t2.pollno":"சோதனை தோல்வி: np = {a}, n(1 − p) = {c}. ஒன்று 10 க்குக் கீழ், எனவே p̂ சீரற்றும் சாய்ந்தும் இருக்கும்; பெரிய மாதிரி எடு.",
  "t2.arch":"பெரிய மாதிரி அம்புகளை நெருக்கமாக்கும் (குறைந்த மாறுபாடு), ஆனால் மையத்தை நகர்த்தாது: பக்கச்சார்பு {b} முறையிலிருந்து வருகிறது, தன்விருப்பப் பதில் கணக்கெடுப்பு போல.",
  "t2.arch0":"பக்கச்சார்பு 0 எனில் மதிப்பீடுகளின் மையம் உண்மை மதிப்பில்: முறை பக்கச்சார்பற்றது. சமவாய்ப்பு மாதிரி பக்கச்சார்பற்ற மதிப்பீட்டியைத் தரும்; n பரவலை மட்டும் கட்டுப்படுத்தும்.",
  "t3":"வகுப்பிடம் கேள்: திட்டப் பிழையைப் பாதியாக்க மாதிரி எத்தனை மடங்கு பெரிதாக வேண்டும்? (4 மடங்கு, ஏனெனில் √4 = 2.)",
  "t5":"x̄, p̂ பக்கச்சார்பற்ற மதிப்பீட்டிகள்: அவற்றின் மாதிரிப் பரவல்களின் மையம் μ, p. பெரிய மாதிரிகள் மாறுபாட்டைக் குறைக்கும்; பக்கச்சார்புடைய முறையைச் சரிசெய்யாது.",
  "t4.dice":"வகுப்பில் செய்து பார்: ஒவ்வொரு குழுவும் 5 பகடைகளை உருட்டி, சராசரி கண்டு, பொதுப் புள்ளி வரைபடத்தில் குறியிடட்டும். ஒரே பாடவேளையில் மணி வடிவம் தோன்றும்.",
  "t4.wait":"மருத்துவமனைகள் சராசரி காத்திருப்பு நேரத்தைக் கொண்டு பணியாளர்களைத் திட்டமிடுகின்றன. ஒருவரின் காத்திருப்பைக் கணிக்க முடியாது; 30 பேரின் சராசரி நிலையானது, ஏறக்குறைய இயல்நிலை.",
  "t4.poll":"தேர்தல், பள்ளிக் கணக்கெடுப்புகள் இந்தத் திட்டப் பிழையால் அமைந்த பிழை வரம்புடன் p̂ ஐத் தருகின்றன.",
  "t4.archery":"வில்வித்தைப் படம்: பக்கச்சார்பு = அம்புகள் இலக்கு மையத்திலிருந்து விலகி; மாறுபாடு = எவ்வளவு சிதறியுள்ளன. நல்ல கணக்கெடுப்பு குறைந்த பக்கச்சார்பும் குறைந்த மாறுபாடும் நாடும்.",
  "q1.mean":"பலகையில்: முழுமைத்தொகுதி μ = {mu}, σ = {sd}, மாதிரிகள் n = {n}. x̄ இன் மாதிரிப் பரவலின் மையத்தையும் திட்டப் பிழையையும் காண்க.",
  "s1a":"மாதிரிப் பரவலின் சராசரி = முழுமைத்தொகுதிச் சராசரி: μ(x̄) = {mu}.","s1big":"n ≥ 30, எனவே மைய எல்லைத் தேற்றப்படி x̄ ஏறக்குறைய இயல்நிலை.","s1small":"n சிறியது; தொகுதி இயல்நிலையானால் மட்டுமே x̄ இயல்நிலைக்கு அருகில்.",
  "a1":"μ(x̄) = {mu}, SE = {se}",
  "q1.poll":"பலகையில்: தொகுதியில் p = {p}, மாதிரிகள் n = {n}. p̂ இன் மையம், திட்டப் பிழை காண்க; p̂ ஏறக்குறைய இயல்நிலையா எனச் சோதி.",
  "s1p":"மையம்: μ(p̂) = p = {p}.","a1pok":"மையம் {p}, SE = {se}; ஏறக்குறைய இயல்நிலை","a1pno":"மையம் {p}, SE = {se}; இயல்நிலை இல்லை (எண்ணிக்கை 10 க்குக் கீழ்)",
  "q1.arch":"பலகையில்: உண்மை p = {p}, முறையின் பக்கச்சார்பு {b}, n = {n}. மதிப்பீடுகளின் மையம் எங்கே, திட்டப் பிழை என்ன?",
  "s1b":"மையம் = p + பக்கச்சார்பு = {e}.","s1c":"பெரிய n திட்டப் பிழையைக் குறைக்கும்; மையம் பக்கச்சார்பு அளவு விலகியே இருக்கும்.","a1b":"மையம் {e}, SE = {se}",
  "q2":"ஓர் இயந்திரம் பைகளை நிரப்புகிறது: μ = {mu} g, σ = {sd} g. {n} பைகளின் சமவாய்ப்பு மாதிரிகளுக்கு x̄ இன் மையம், திட்டப் பிழை காண்க.",
  "q3":"{p} மாணவர்கள் பள்ளிக்கு நடந்து வருகின்றனர். {n} மாணவர்களின் சமவாய்ப்பு மாதிரிகளுக்கு p̂ இன் திட்டப் பிழை கண்டு பெரிய எண்ணிக்கை நிபந்தனையைச் சோதி.",
  "q4":"மின்கல ஆயுள்: μ = {mu} மணி, σ = {sd} மணி. {n} மின்கலங்களின் சமவாய்ப்பு மாதிரியில் x̄ = {x} மணி. இந்த x̄ க்கு z காண்க. இது வழக்கத்துக்கு மாறானதா?",
  "a4u":"z = {z}: வழக்கத்துக்கு மாறானது (μ இலிருந்து 2 SE க்கு மேல்)","a4n":"z = {z}: வழக்கமானது (2 SE க்குள்)",
  "q5":"திட்டப் பிழை {f} மடங்கு குறைய n எத்தனை மடங்கு பெரிதாக வேண்டும்?","a5":"{g} மடங்கு பெரியது"
 },
 kn:{
  "sw.dice1":"ಪ್ರತಿ ಗುಂಪು {n} ದಾಳವನ್ನು ಉರುಳಿಸಿ ಸರಾಸರಿ ಲೆಕ್ಕಿಸುತ್ತದೆ. ಇದನ್ನು {k} ಬಾರಿ ಪುನರಾವರ್ತಿಸುತ್ತೇವೆ.","sw.diceN":"ಪ್ರತಿ ಗುಂಪು {n} ದಾಳಗಳನ್ನು ಉರುಳಿಸಿ ಸರಾಸರಿ ಲೆಕ್ಕಿಸುತ್ತದೆ. ಇದನ್ನು {k} ಬಾರಿ ಪುನರಾವರ್ತಿಸುತ್ತೇವೆ.","sw.wait1":"ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ {n} ರೋಗಿ ಎಷ್ಟು ಹೊತ್ತು ಕಾಯುತ್ತಾರೆ ಎಂದು ದಾಖಲಿಸಿ, ಸರಾಸರಿ ಕಾಯುವಿಕೆ ಲೆಕ್ಕಿಸುತ್ತೇವೆ. ಇದನ್ನು {k} ಬಾರಿ ಪುನರಾವರ್ತಿಸುತ್ತೇವೆ.","sw.waitN":"ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ {n} ರೋಗಿಗಳು ಎಷ್ಟು ಹೊತ್ತು ಕಾಯುತ್ತಾರೆ ಎಂದು ದಾಖಲಿಸಿ, ಸರಾಸರಿ ಕಾಯುವಿಕೆ ಲೆಕ್ಕಿಸುತ್ತೇವೆ. ಇದನ್ನು {k} ಬಾರಿ ಪುನರಾವರ್ತಿಸುತ್ತೇವೆ.","sw.poll1":"ಇಡೀ ಶಾಲೆಯಲ್ಲಿ {t} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಹೊಸ ಮೆನು ಇಷ್ಟ. ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಿದ {n} ವಿದ್ಯಾರ್ಥಿಯನ್ನು ಕೇಳಿ, ಇಷ್ಟಪಡುವವರ ಪಾಲು ಲೆಕ್ಕಿಸುತ್ತೇವೆ, {k} ಬಾರಿ.","sw.pollN":"ಇಡೀ ಶಾಲೆಯಲ್ಲಿ {t} ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಹೊಸ ಮೆನು ಇಷ್ಟ. ಯಾದೃಚ್ಛಿಕವಾಗಿ ಆರಿಸಿದ {n} ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಕೇಳಿ, ಇಷ್ಟಪಡುವವರ ಪಾಲು ಲೆಕ್ಕಿಸುತ್ತೇವೆ, {k} ಬಾರಿ.","sw.archery":"{n} ಜನರ ಸಮೀಕ್ಷೆಯಿಂದ ಅಭಿಮಾನಿಗಳ ಪಾಲನ್ನು (ನಿಜವಾಗಿ {t}) ಅಂದಾಜಿಸುತ್ತೇವೆ, {k} ಬಾರಿ. ಪ್ರತಿ ಅಂದಾಜೂ ಗುರಿಯತ್ತ ಬಿಟ್ಟ ಬಾಣದಂತೆ.","sw.idea":"<b>ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯ</b>: ಅನೇಕ ಮಾದರಿಗಳ ಸರಾಸರಿಗಳು ನಿಜವಾದ ಮೌಲ್ಯದ ಸುತ್ತ <b>ಗಂಟೆಯ ಆಕಾರದಲ್ಲಿ</b> ರಾಶಿಯಾಗುತ್ತವೆ; ದೊಡ್ಡ ಮಾದರಿಗಳು ಆ ರಾಶಿಯನ್ನು ಕಿರಿದಾಗಿಸುತ್ತವೆ.","sw.diceC":"ಒಂದು ದಾಳದ ಸರಾಸರಿ 3.5. ನಮ್ಮ {k} ಸರಾಸರಿಗಳ ಕೇಂದ್ರ <b>{m}</b>, ಸಾಮಾನ್ಯ ಹರಡಿಕೆ {s}.","sw.waitC":"ನಿಜವಾದ ಸರಾಸರಿ ಕಾಯುವಿಕೆ 10 ನಿಮಿಷ. ನಮ್ಮ {k} ಸರಾಸರಿಗಳ ಕೇಂದ್ರ <b>{m} ನಿಮಿಷ</b>, ಸಾಮಾನ್ಯ ಹರಡಿಕೆ {s} ನಿಮಿಷ.","sw.pollC":"ನಮ್ಮ {k} ಸಮೀಕ್ಷೆಗಳ ಕೇಂದ್ರ <b>{m}</b>, ನಿಜವಾದ ಮೌಲ್ಯದ ಹತ್ತಿರ (ನಿಜವಾದ ಮೌಲ್ಯ = {t}); ಸಾಮಾನ್ಯ ಹರಡಿಕೆ {s}.","sw.fair":"ಸಮೀಕ್ಷೆ ನ್ಯಾಯಯುತ (ಪಕ್ಷಪಾತವಿಲ್ಲ), ಆದ್ದರಿಂದ ಅಂದಾಜುಗಳ ಕೇಂದ್ರ <b>{m}</b>, ನಿಜವಾದ ಮೌಲ್ಯದ ಹತ್ತಿರ (ನಿಜವಾದ ಮೌಲ್ಯ = {t}).","sw.bias":"ಸಮೀಕ್ಷೆಯಲ್ಲಿ {sg}{b} % ಪಕ್ಷಪಾತವಿದೆ (<b>ಪಕ್ಷಪಾತ</b>: ಅದು ಯಾವಾಗಲೂ ಒಂದು ಕಡೆ ವಾಲುತ್ತದೆ), ಆದ್ದರಿಂದ ಅಂದಾಜುಗಳ ಕೇಂದ್ರ {m}; ನಿಜವಾದ ಮೌಲ್ಯ {t} ಅಲ್ಲ.","sw.archB":"ದೊಡ್ಡ ಮಾದರಿ ಬಾಣಗಳನ್ನು <b>ಹತ್ತಿರ ಹತ್ತಿರ</b> ಬೀಳಿಸುತ್ತದೆ, ಆದರೆ ಪಕ್ಷಪಾತವನ್ನು ಸರಿಪಡಿಸಲಾರದು. ಈಗಿನ ಹರಡಿಕೆ: {s}.","sw.pollBell":"ಪರಿಶೀಲನೆ: ಪ್ರತಿ ಸಮೀಕ್ಷೆಯಲ್ಲಿ {np} \"ಹೌದು\" ಮತ್ತು {nq} \"ಇಲ್ಲ\" ನಿರೀಕ್ಷಿಸುತ್ತೇವೆ. ಎರಡೂ 10 ಅಥವಾ ಹೆಚ್ಚು, ಆದ್ದರಿಂದ ಪಟ್ಟಿಗಳು ನಯವಾದ <b>ಗಂಟೆ</b> ಆಕಾರ ಪಡೆಯುತ್ತವೆ.","sw.pollLumpy":"ಪರಿಶೀಲನೆ: ಪ್ರತಿ ಸಮೀಕ್ಷೆಯಲ್ಲಿ {np} \"ಹೌದು\" ಮತ್ತು {nq} \"ಇಲ್ಲ\" ನಿರೀಕ್ಷಿಸುತ್ತೇವೆ. ಒಂದು 10 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ ಪಟ್ಟಿಗಳು ಏರುಪೇರಾಗಿ ಕಾಣುತ್ತವೆ, ಇನ್ನೂ ಗಂಟೆಯಂತಿಲ್ಲ.","sw.big":"ಪ್ರತಿ ಮಾದರಿಯಲ್ಲಿ {n} ಇದ್ದರೆ (30 ಅಥವಾ ಹೆಚ್ಚು), ಪಟ್ಟಿಗಳು ನಯವಾದ <b>ಗಂಟೆ</b>ಯಂತೆ ಕಾಣುತ್ತವೆ.","sw.smallWait":"ಪ್ರತಿ ಮಾದರಿಯಲ್ಲಿ {n} ಮಾತ್ರ ಇದ್ದರೆ, ಪಟ್ಟಿಗಳು ಇನ್ನೂ ಒಂದು ಕಡೆ ವಾಲಿರುತ್ತವೆ. 30 ಅಥವಾ ಹೆಚ್ಚು ಬಳಸಿ.","sw.small":"ಪ್ರತಿ ಮಾದರಿಯಲ್ಲಿ {n} ಮಾತ್ರ ಇದ್ದರೆ, ಪಟ್ಟಿಗಳು ಇನ್ನೂ ಸಂಪೂರ್ಣ ನಯವಾದ ಗಂಟೆಯಾಗಿಲ್ಲ. 30 ಅಥವಾ ಹೆಚ್ಚು ಬಳಸಿ.","sw.tryA":"ಪ್ರಯತ್ನಿಸಿ: ಪಕ್ಷಪಾತವನ್ನು 0 ಮಾಡಿ, ಬಾಣಗಳು ಗುರಿಯ ಮಧ್ಯಕ್ಕೆ ಕೇಂದ್ರೀಕರಿಸುವುದನ್ನು ನೋಡಿ; ನಂತರ ಮಾದರಿ ಗಾತ್ರ ಹೆಚ್ಚಿಸಿ ಅವು ಹತ್ತಿರ ಸೇರುವುದನ್ನು ನೋಡಿ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: \"ಮಾದರಿ ಗಾತ್ರ n\" ಸ್ಲೈಡರ್ ಅನ್ನು ಮೇಲೆ ಸರಿಸಿ, ನೀಲಿ ಪಟ್ಟಿಗಳು ಕಿರಿದಾಗುವುದನ್ನು ನೋಡಿ.",
  "name":"ಮಾದರಿ ವಿತರಣೆಗಳು ಮತ್ತು ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯ",
  "fsub":"ಮಾದರಿ ಸರಾಸರಿ x̄ ಕೇಂದ್ರ μ, ಪ್ರಮಾಣಿತ ದೋಷ σ ÷ √n; ಮಾದರಿ ಅನುಪಾತ p̂ ಕೇಂದ್ರ p, SE √(p(1 − p) ÷ n); ದೊಡ್ಡ n ಗೆ ಎರಡೂ ಬಹುತೇಕ ಸಾಮಾನ್ಯ",
  "idea":"ಅನೇಕ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಗಳನ್ನು ತೆಗೆದು ಪ್ರತಿಯೊಂದರ ಸರಾಸರಿ ಲೆಕ್ಕಿಸು. ಆ ಸರಾಸರಿಗಳು ಒಂದು ಹೊಸ ವಿತರಣೆಯನ್ನು ರೂಪಿಸುತ್ತವೆ: ಮಾದರಿ ವಿತರಣೆ. ಅದರ ಕೇಂದ್ರ ನಿಜ ಮೌಲ್ಯದಲ್ಲಿರುತ್ತದೆ, n ಹೆಚ್ಚಿದಂತೆ ಕಿರಿದಾಗುತ್ತದೆ, ದೊಡ್ಡ ಮಾದರಿಗಳಲ್ಲಿ ಸಮಷ್ಟಿ ಓರೆಯಾಗಿದ್ದರೂ ಬಹುತೇಕ ಸಾಮಾನ್ಯ ವಕ್ರವಾಗುತ್ತದೆ. ಇದೇ ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯ.",
  "p.n":"ಮಾದರಿ ಗಾತ್ರ n","p.k":"ಮಾದರಿಗಳ ಸಂಖ್ಯೆ","p.P":"ಸಮಷ್ಟಿ ಅನುಪಾತ p","p.b":"ವಿಧಾನದ ಪಕ್ಷಪಾತ",
  "ex.dice":"🎲 ತರಗತಿಯಲ್ಲಿ ದಾಳಗಳ ಸರಾಸರಿ","ex.wait":"⏱️ ಕ್ಲಿನಿಕ್‌ನಲ್ಲಿ ಕಾಯುವ ಸಮಯ","ex.poll":"🍱 ಕ್ಯಾಂಟೀನ್ ಸಮೀಕ್ಷೆ: p̂","ex.archery":"🎯 ಪಕ್ಷಪಾತ ಮತ್ತು ಚಲನಶೀಲತೆ",
  "v.mu":"ಸಮಷ್ಟಿ ಸರಾಸರಿ μ","v.sd":"ಸಮಷ್ಟಿ ಪ್ರಮಾಣಿತ ವಿಚಲನ σ","v.se":"ಪ್ರಮಾಣಿತ ದೋಷ SE","v.p":"ನಿಜ ಅನುಪಾತ p","v.b":"ಪಕ್ಷಪಾತ",
  "c.pop":"ಸಮಷ್ಟಿ","c.samp":"ಮಾದರಿ ವಿತರಣೆ","c.shown":"ತೆಗೆದ ಮಾದರಿಗಳು: {m} / {k}","c.simm":"ಮಾದರಿಗಳ ಸರಾಸರಿ:","c.sims":"ಮಾದರಿಗಳ ಹರಡುವಿಕೆ:",
  "c.norm":"ಬಹುತೇಕ ಸಾಮಾನ್ಯ ✔","c.skew":"ಇನ್ನೂ ಸಾಮಾನ್ಯವಲ್ಲ: ದೊಡ್ಡ n ಬಳಸು","c.curve":"SE ಇರುವ ಸಾಮಾನ್ಯ ವಕ್ರ","c.min":"ನಿಮಿ","c.yes":"ಹೌದು","c.no":"ಇಲ್ಲ",
  "c.true":"ನಿಜ","c.centre":"ಅಂದಾಜುಗಳ ಕೇಂದ್ರ","c.shots":"ತೋರಿಸಿದ ಅಂದಾಜುಗಳು: {m}","c.unb":"ಪಕ್ಷಪಾತರಹಿತ ✔","c.biased":"ಪಕ್ಷಪಾತ: ಕೇಂದ್ರ ಸರಿದಿದೆ","c.lowv":"ಕಡಿಮೆ ಚಲನಶೀಲತೆ","c.highv":"ಹೆಚ್ಚು ಚಲನಶೀಲತೆ","c.nbig":"ದೊಡ್ಡ n → ಹತ್ತಿರ, ಪಕ್ಷಪಾತ ಕಡಿಮೆಯಾಗದು",
  "t1.dice":"ಪ್ರತಿ ಮಾದರಿ {n} ದಾಳಗಳು; ಅದರ ಸರಾಸರಿ x̄ ಕೆಳಗಿನ ಆಲೇಖದಲ್ಲಿ ಒಂದು ಚುಕ್ಕೆ. {k} ಮಾದರಿಗಳ ನಂತರ ಚುಕ್ಕೆಗಳ ಕೇಂದ್ರ {m} (μ = 3.5), ಹರಡುವಿಕೆ {s}; ಇದು σ ÷ √n = {se} ಹತ್ತಿರ.",
  "t1.wait":"ಕಾಯುವ ಸಮಯ ಓರೆಯಾಗಿದೆ: ಹೆಚ್ಚಿನವರು ಸ್ವಲ್ಪ, ಕೆಲವರು ತುಂಬಾ ಹೊತ್ತು. ಆದರೂ {n} ಗಾತ್ರದ {k} ಮಾದರಿಗಳ ಸರಾಸರಿಗಳ ಕೇಂದ್ರ {m} ನಿಮಿ, ಹರಡುವಿಕೆ {s} ನಿಮಿ ≈ 10 ÷ √n = {se} ನಿಮಿ.",
  "t1.poll":"ಇಡೀ ಶಾಲೆಯಲ್ಲಿ p = {p} ಹೊಸ ಮೆನು ಬಯಸುತ್ತಾರೆ. {n} ವಿದ್ಯಾರ್ಥಿಗಳ ಪ್ರತಿ ಸಮೀಕ್ಷೆ ಒಂದು p̂ ಕೊಡುತ್ತದೆ; {k} ಸಮೀಕ್ಷೆಗಳ ಕೇಂದ್ರ {m}, ಹರಡುವಿಕೆ {s} ≈ √(p(1 − p) ÷ n) = {se}.",
  "t1.archery":"ವಿಧಾನಕ್ಕೆ ಪಕ್ಷಪಾತ {b} ಇದೆ, ಆದ್ದರಿಂದ ಅಂದಾಜುಗಳ ಕೇಂದ್ರ {e}, p = {p} ಅಲ್ಲ. ಅವುಗಳ ಹರಡುವಿಕೆ SE = {se}: ಇದು ಚಲನಶೀಲತೆ, ಪಕ್ಷಪಾತಕ್ಕಿಂತ ಬೇರೆ ಕಲ್ಪನೆ.",
  "t2.big":"ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯ: n = {n} (30 ಅಥವಾ ಹೆಚ್ಚು) ಆದರೆ ಸಮಷ್ಟಿಯ ಆಕಾರ ಯಾವುದೇ ಇರಲಿ x̄ ವಿತರಣೆ ಬಹುತೇಕ ಸಾಮಾನ್ಯ.",
  "t2.small":"n = {n} ಮಾತ್ರ ಇದ್ದರೆ ಮಾದರಿ ವಿತರಣೆಯಲ್ಲಿ ಇನ್ನೂ ಸಮಷ್ಟಿಯ ಆಕಾರ ಕಾಣುತ್ತದೆ. ಓರೆಯಾದ ಸಮಷ್ಟಿಗಳಿಗೆ ದೊಡ್ಡ n (ಸುಮಾರು 30 ಮೇಲೆ) ಬೇಕು.",
  "t2.pollok":"ದೊಡ್ಡ ಎಣಿಕೆಯ ಪರೀಕ್ಷೆ: np = {a}, n(1 − p) = {c} ಎರಡೂ ಕನಿಷ್ಠ 10, ಆದ್ದರಿಂದ p̂ ಬಹುತೇಕ ಸಾಮಾನ್ಯ.",
  "t2.pollno":"ಪರೀಕ್ಷೆ ವಿಫಲ: np = {a}, n(1 − p) = {c}. ಒಂದು 10 ಕ್ಕಿಂತ ಕಡಿಮೆ, ಆದ್ದರಿಂದ p̂ ಅಸಮ ಮತ್ತು ಓರೆ; ದೊಡ್ಡ ಮಾದರಿ ತೆಗೆದುಕೊ.",
  "t2.arch":"ದೊಡ್ಡ ಮಾದರಿ ಬಾಣಗಳನ್ನು ಹತ್ತಿರ ತರುತ್ತದೆ (ಕಡಿಮೆ ಚಲನಶೀಲತೆ) ಆದರೆ ಕೇಂದ್ರವನ್ನು ಸರಿಸುವುದಿಲ್ಲ: ಪಕ್ಷಪಾತ {b} ವಿಧಾನದಿಂದ ಬರುತ್ತದೆ, ಸ್ವಯಂಪ್ರೇರಿತ ಉತ್ತರದ ಸಮೀಕ್ಷೆಯಂತೆ.",
  "t2.arch0":"ಪಕ್ಷಪಾತ 0 ಆದರೆ ಅಂದಾಜುಗಳ ಕೇಂದ್ರ ನಿಜ ಮೌಲ್ಯದಲ್ಲಿ: ವಿಧಾನ ಪಕ್ಷಪಾತರಹಿತ. ಯಾದೃಚ್ಛಿಕ ಮಾದರಿ ಪಕ್ಷಪಾತರಹಿತ ಅಂದಾಜುಕಾರಕ ಕೊಡುತ್ತದೆ; n ಹರಡುವಿಕೆಯನ್ನು ಮಾತ್ರ ನಿಯಂತ್ರಿಸುತ್ತದೆ.",
  "t3":"ತರಗತಿಯನ್ನು ಕೇಳು: ಪ್ರಮಾಣಿತ ದೋಷವನ್ನು ಅರ್ಧ ಮಾಡಲು ಮಾದರಿ ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದಾಗಬೇಕು? (4 ಪಟ್ಟು, ಏಕೆಂದರೆ √4 = 2.)",
  "t5":"x̄, p̂ ಪಕ್ಷಪಾತರಹಿತ ಅಂದಾಜುಕಾರಕಗಳು: ಅವುಗಳ ಮಾದರಿ ವಿತರಣೆಗಳ ಕೇಂದ್ರ μ, p. ದೊಡ್ಡ ಮಾದರಿಗಳು ಚಲನಶೀಲತೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ; ಪಕ್ಷಪಾತದ ವಿಧಾನವನ್ನು ಸರಿಪಡಿಸುವುದಿಲ್ಲ.",
  "t4.dice":"ತರಗತಿಯಲ್ಲಿ ಮಾಡಿ ನೋಡು: ಪ್ರತಿ ಗುಂಪು 5 ದಾಳ ಎಸೆದು ಸರಾಸರಿ ಲೆಕ್ಕಿಸಿ ಹಂಚಿದ ಚುಕ್ಕೆ ಆಲೇಖದಲ್ಲಿ ಗುರುತು ಹಾಕಲಿ. ಒಂದೇ ಅವಧಿಯಲ್ಲಿ ಗಂಟೆಯಾಕಾರ ಕಾಣುತ್ತದೆ.",
  "t4.wait":"ಆಸ್ಪತ್ರೆಗಳು ಸರಾಸರಿ ಕಾಯುವ ಸಮಯದಿಂದ ಸಿಬ್ಬಂದಿಯನ್ನು ಯೋಜಿಸುತ್ತವೆ. ಒಬ್ಬ ರೋಗಿಯ ಕಾಯುವಿಕೆ ಊಹಿಸಲಾಗದು, ಆದರೆ 30 ಜನರ ಸರಾಸರಿ ಸ್ಥಿರ ಮತ್ತು ಬಹುತೇಕ ಸಾಮಾನ್ಯ.",
  "t4.poll":"ಚುನಾವಣಾ ಮತ್ತು ಶಾಲಾ ಸಮೀಕ್ಷೆಗಳು ಈ ಪ್ರಮಾಣಿತ ದೋಷದಿಂದ ಕಟ್ಟಿದ ದೋಷದ ಅಂಚಿನೊಂದಿಗೆ p̂ ಹೇಳುತ್ತವೆ.",
  "t4.archery":"ಬಿಲ್ಲುಗಾರಿಕೆ ಚಿತ್ರ: ಪಕ್ಷಪಾತ = ಬಾಣಗಳು ಗುರಿಯ ಕೇಂದ್ರದಿಂದ ದೂರ; ಚಲನಶೀಲತೆ = ಎಷ್ಟು ಚದುರಿವೆ. ಒಳ್ಳೆಯ ಸಮೀಕ್ಷೆ ಕಡಿಮೆ ಪಕ್ಷಪಾತ, ಕಡಿಮೆ ಚಲನಶೀಲತೆ ಬಯಸುತ್ತದೆ.",
  "q1.mean":"ಫಲಕದಲ್ಲಿ: ಸಮಷ್ಟಿ μ = {mu}, σ = {sd}, ಮಾದರಿಗಳು n = {n}. x̄ ಮಾದರಿ ವಿತರಣೆಯ ಕೇಂದ್ರ ಮತ್ತು ಪ್ರಮಾಣಿತ ದೋಷ ಕಂಡುಹಿಡಿ.",
  "s1a":"ಮಾದರಿ ವಿತರಣೆಯ ಸರಾಸರಿ = ಸಮಷ್ಟಿ ಸರಾಸರಿ: μ(x̄) = {mu}.","s1big":"n ≥ 30, ಆದ್ದರಿಂದ ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯದಿಂದ x̄ ಬಹುತೇಕ ಸಾಮಾನ್ಯ.","s1small":"n ಚಿಕ್ಕದು; ಸಮಷ್ಟಿ ಸಾಮಾನ್ಯವಾಗಿದ್ದರೆ ಮಾತ್ರ x̄ ಸಾಮಾನ್ಯಕ್ಕೆ ಹತ್ತಿರ.",
  "a1":"μ(x̄) = {mu}, SE = {se}",
  "q1.poll":"ಫಲಕದಲ್ಲಿ: ಸಮಷ್ಟಿಯಲ್ಲಿ p = {p}, ಮಾದರಿಗಳು n = {n}. p̂ ಕೇಂದ್ರ, ಪ್ರಮಾಣಿತ ದೋಷ ಕಂಡು p̂ ಬಹುತೇಕ ಸಾಮಾನ್ಯವೇ ಪರೀಕ್ಷಿಸು.",
  "s1p":"ಕೇಂದ್ರ: μ(p̂) = p = {p}.","a1pok":"ಕೇಂದ್ರ {p}, SE = {se}; ಬಹುತೇಕ ಸಾಮಾನ್ಯ","a1pno":"ಕೇಂದ್ರ {p}, SE = {se}; ಸಾಮಾನ್ಯವಲ್ಲ (ಎಣಿಕೆ 10 ಕ್ಕಿಂತ ಕಡಿಮೆ)",
  "q1.arch":"ಫಲಕದಲ್ಲಿ: ನಿಜ p = {p}, ವಿಧಾನದ ಪಕ್ಷಪಾತ {b}, n = {n}. ಅಂದಾಜುಗಳ ಕೇಂದ್ರ ಎಲ್ಲಿ, ಪ್ರಮಾಣಿತ ದೋಷ ಎಷ್ಟು?",
  "s1b":"ಕೇಂದ್ರ = p + ಪಕ್ಷಪಾತ = {e}.","s1c":"ದೊಡ್ಡ n ಪ್ರಮಾಣಿತ ದೋಷ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ; ಕೇಂದ್ರ ಪಕ್ಷಪಾತದಷ್ಟು ಸರಿದೇ ಇರುತ್ತದೆ.","a1b":"ಕೇಂದ್ರ {e}, SE = {se}",
  "q2":"ಒಂದು ಯಂತ್ರ ಚೀಲಗಳನ್ನು ತುಂಬುತ್ತದೆ: μ = {mu} g, σ = {sd} g. {n} ಚೀಲಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಗಳಿಗೆ x̄ ಕೇಂದ್ರ, ಪ್ರಮಾಣಿತ ದೋಷ ಕಂಡುಹಿಡಿ.",
  "q3":"{p} ವಿದ್ಯಾರ್ಥಿಗಳು ನಡೆದು ಶಾಲೆಗೆ ಬರುತ್ತಾರೆ. {n} ವಿದ್ಯಾರ್ಥಿಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಗಳಿಗೆ p̂ ಪ್ರಮಾಣಿತ ದೋಷ ಕಂಡು ದೊಡ್ಡ ಎಣಿಕೆಯ ಷರತ್ತು ಪರೀಕ್ಷಿಸು.",
  "q4":"ಬ್ಯಾಟರಿ ಬಾಳಿಕೆ: μ = {mu} ಗಂ, σ = {sd} ಗಂ. {n} ಬ್ಯಾಟರಿಗಳ ಯಾದೃಚ್ಛಿಕ ಮಾದರಿಯಲ್ಲಿ x̄ = {x} ಗಂ. ಈ x̄ ಗೆ z ಕಂಡುಹಿಡಿ. ಇದು ಅಸಾಮಾನ್ಯವೇ?",
  "a4u":"z = {z}: ಅಸಾಮಾನ್ಯ (μ ನಿಂದ 2 SE ಗಿಂತ ದೂರ)","a4n":"z = {z}: ಅಸಾಮಾನ್ಯವಲ್ಲ (2 SE ಒಳಗೆ)",
  "q5":"ಪ್ರಮಾಣಿತ ದೋಷ {f} ಪಟ್ಟು ಕಡಿಮೆಯಾಗಲು n ಎಷ್ಟು ಪಟ್ಟು ದೊಡ್ಡದಾಗಬೇಕು?","a5":"{g} ಪಟ್ಟು ದೊಡ್ಡದು"
 }
},
kw:{
  en:{law:["central limit","sampling distribution","standard error","distribution of sample means","distribution of the sample mean","unbiased estimator","bias and variability","bias vs variability"],
    ex:{dice:["average of 5 dice","averages of dice","dice average","mean of dice","with dice"],wait:["waiting time","waiting times","clinic","skewed population"],poll:["sample proportion","canteen poll","p hat","p̂"],archery:["archery","bias and variability","bias vs variability","estimator"]},
    param:{n:["sample"],k:["samples"]},
    bw:["bias","biased"],many:["samples","times"]},
  es:{law:["límite central","limite central","distribución muestral","error estándar","estimador insesgado","sesgo y variabilidad"],
    ex:{dice:["dados","promedio de dados"],wait:["tiempo de espera","tiempos de espera","clínica"],poll:["proporción muestral","de la proporción","encuesta del comedor"],archery:["tiro con arco","diana","sesgo y variabilidad","estimador"]},
    param:{n:["tamaño de muestra"]},bw:["sesgo"],many:["muestras","veces"]},
  hi:{law:["केंद्रीय सीमा प्रमेय","प्रतिदर्शी बंटन","मानक त्रुटि","अनभिनत आकलक","अभिनति और विचलन"],
    ex:{dice:["पासों","पासे"],wait:["प्रतीक्षा समय","क्लिनिक"],poll:["प्रतिदर्श अनुपात","कैंटीन सर्वे"],archery:["तीरंदाज़ी","निशाना","अभिनति"]},
    param:{n:["प्रतिदर्श आकार"]},bw:["अभिनति"],many:["बार"]},
  te:{law:["కేంద్ర అవధి సిద్ధాంత","నమూనా విభాజన","ప్రామాణిక దోష","నిష్పక్షపాత అంచనా"],
    ex:{dice:["పాచికల","పాచికలు"],wait:["వేచి ఉండే సమయం","క్లినిక్"],poll:["నమూనా అనుపాతం","క్యాంటీన్ సర్వే"],archery:["విలువిద్య","గురి","పక్షపాతం"]},
    param:{n:["నమూనా పరిమాణం"]},bw:["పక్షపాతం"],many:["సార్లు"]},
  ta:{law:["மைய எல்லைத் தேற்ற","மாதிரிப் பரவல்","திட்டப் பிழை","பக்கச்சார்பற்ற மதிப்பீட்டி"],
    ex:{dice:["பகடை"],wait:["காத்திருப்பு நேரம்","மருத்துவமனை காத்திருப்பு"],poll:["மாதிரி விகிதம்","சிற்றுண்டிச்சாலை கணக்கெடுப்பு"],archery:["வில்வித்தை","பக்கச்சார்பும் மாறுபாடும்"]},
    param:{n:["மாதிரி அளவு"]},bw:["பக்கச்சார்பு"],many:["முறை"]},
  kn:{law:["ಕೇಂದ್ರ ಮಿತಿ ಪ್ರಮೇಯ","ಮಾದರಿ ವಿತರಣೆ","ಪ್ರಮಾಣಿತ ದೋಷ","ಪಕ್ಷಪಾತರಹಿತ ಅಂದಾಜು"],
    ex:{dice:["ದಾಳಗಳ","ದಾಳ"],wait:["ಕಾಯುವ ಸಮಯ","ಕ್ಲಿನಿಕ್"],poll:["ಮಾದರಿ ಅನುಪಾತ","ಕ್ಯಾಂಟೀನ್ ಸಮೀಕ್ಷೆ"],archery:["ಬಿಲ್ಲುಗಾರಿಕೆ","ಗುರಿ","ಪಕ್ಷಪಾತ"]},
    param:{n:["ಮಾದರಿ ಗಾತ್ರ"]},bw:["ಪಕ್ಷಪಾತ"],many:["ಬಾರಿ"]}
}
});
})(window.TB);
