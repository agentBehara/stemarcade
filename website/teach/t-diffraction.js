// Diffraction & Gratings — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt parsing and
// every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick}=TB;
const ID='diffraction', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
const UF={nm:1e-9,'µm':1e-6,mm:1e-3,m:1}, UL=['m','mm','µm','nm'];
const un=p=>UF[p.u]?p.u:'';   // any unknown unit choice: show no unit (the angle only needs the ratio)
const isGr=p=>p.k==='N';      // 'N' = grating (many slits); anything else = one gap
const HUE=[[380,275],[440,245],[490,185],[530,120],[575,60],[600,32],[645,0]];
const visCol=nm=>{ let h=0; for(let i=0;i<HUE.length-1;i++){ const [a,ha]=HUE[i],[b,hb]=HUE[i+1]; if(nm<b){ h=ha+(hb-ha)*clamp((nm-a)/(b-a),0,1); break; } } return `hsl(${h},95%,58%)`; };
const lightNm=p=>{ const f=UF[p.u]; if(!f) return 0; const nm=p.lam*f*1e9; return nm>=380&&nm<=750?nm:0; };
const N='(\\d+(?:\\.\\d+)?)';
const LEN=new RegExp(N+'\\s*(nm(?![a-z])|nanom\\S*|नैनोमीटर|నానోమీటర్|நானோமீட்டர்|ನ್ಯಾನೋಮೀಟರ್|µm|μm|microm\\S*|micrón|micras?|माइक्रोमीटर|మైక్రోమీటర్|மைக்ரோமீட்டர்|ಮೈಕ್ರೋಮೀಟರ್|mm(?![a-z])|millim\\S*|milím\\S*|मिलीमीटर|मिमी|మిల్లీమీటర్|మి\\.మీ|மில்லிமீட்டர்|மி\\.மீ|ಮಿಲಿಮೀಟರ್|ಮಿ\\.ಮೀ|cm(?![a-z])|centím\\S*|सेंटीमीटर|सेमी|సెంటీమీటర్|సెం\\.మీ|சென்டிமீட்டர்|செ\\.மீ|ಸೆಂಟಿಮೀಟರ್|ಸೆಂ\\.ಮೀ)','g');
const LPM=new RegExp(N+'\\s*(lines?|líneas|रेखा|रेखाएँ|గీతలు|గీతల|கோடுகள்|வரிகள்|ಗೆರೆಗಳು|ರೇಖೆಗಳು)\\s*(per|por|/|प्रति)?\\s*(mm|cm|मिमी|सेमी|మి\\.మీ|సెం\\.మీ|மி\\.மீ|செ\\.மீ|ಮಿ\\.ಮೀ|ಸೆಂ\\.ಮೀ)');
const HZ=new RegExp(N+'\\s*(khz|hz|hertz|hercios?|हर्ट्ज|హెర్ట్జ్|ஹெர்ட்ஸ்|ಹರ್ಟ್ಜ್)');
const ORD=/(?:n\s*=\s*|\border\s*|\borden\s*|कोटि\s*|క్రమం\s*|வரிசை\s*|ಕ್ರಮ\s*)(\d)(?![\d.])|(\d)\s*(?:st|nd|rd|th)?\s*(?:order|orden|कोटि|క్రమ|வரிசை|ಕ್ರಮ)/;
const lf=w=>/^n|^न|^న|^ந|^ನ/.test(w)?1e-9:/^(µ|μ|micr|मा|మై|மை|ಮೈ)/.test(w)?1e-6:/^(c|से|సె|செ|ಸೆ)/.test(w)?1e-2:1e-3;
function decor(c,W,H,ex,t){
  if(ex.id==='door'){ sky(c,W,H); c.fillStyle='rgba(120,144,156,0.18)'; for(let x=0;x<W;x+=60) for(let y=0;y<H;y+=60) if((x+y)/60%2===0) c.fillRect(x,y,60,60);
    c.font='40px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🔊',70,270); return; }
  if(ex.id==='harbour'){ sky(c,W,H,'#0d47a1','#1565c0'); c.fillStyle='#e0c58f'; c.fillRect(860,0,100,H);
    c.font='30px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText('⛵',800,160+6*Math.sin(t)); c.fillText('🚤',780,400); return; }
  if(ex.id==='cd'){ sky(c,W,H,'#141018','#1f1a26'); const g=c.createLinearGradient(30,420,150,520); ['#ef5350','#ffee58','#66bb6a','#42a5f5','#ab47bc'].forEach((k,i)=>g.addColorStop(i/4,k));
    c.fillStyle='#cfd8dc'; c.beginPath(); c.arc(90,470,54,0,7); c.fill(); c.globalAlpha=0.55; c.fillStyle=g; c.beginPath(); c.arc(90,470,54,0,7); c.fill(); c.globalAlpha=1; c.fillStyle='#141018'; c.beginPath(); c.arc(90,470,10,0,7); c.fill(); return; }
  sky(c,W,H,'#0e1a1f','#16262d'); }
TB.topic({
id:ID, subj:'phy', ord:11.35, short:"d sin θ = nλ",
hint:["length"],
route:[{re:"diffract|difracci|grating|rejilla de difracci|red de difracci|lines per (mm|cm)|bends? (round|around)|spread\\w* (out )?through", kw:'db', s:12}],
formula:'d sin θ = n λ',
params:{ k:{l:'p.k',choice:['1','N']}, u:{l:'p.u',choice:['nm','µm','mm','m']},
  lam:{l:'p.lam',u:'',min:0.01,max:1000,step:0.01}, d:{l:'p.d',u:'',min:0.01,max:1000,step:0.01}, n:{l:'p.n',u:'',min:1,max:5,step:1} },
examples:[
  {id:'door',set:{k:'1',u:'m',lam:0.68,d:0.9,n:1}},
  {id:'harbour',set:{k:'1',u:'m',lam:20,d:30,n:1}},
  {id:'cd',set:{k:'N',u:'µm',lam:0.53,d:1.6,n:1}},
  {id:'xray',set:{k:'N',u:'nm',lam:0.154,d:0.4,n:1}}
],
calc(p){ const s=p.n*p.lam/p.d, ok=s<=1, th=ok?Math.asin(s)*180/Math.PI:NaN, ratio=p.d/p.lam, nmax=Math.floor(ratio+1e-9);
  return {s,ok,th,ratio,nmax,th1:ratio>1?Math.asin(1/ratio)*180/Math.PI:90}; },
vals(p,r,ex){ const u=un(p); return [[tx('v.lam'),fmt(p.lam)+' '+u],[tx(isGr(p)?'v.dg':'v.dd'),fmt(p.d)+' '+u],['n',String(p.n)],[tx('v.th'),r.ok?fmt(r.th,1)+'°':tx('c.none')],
  [tx('v.ratio'),fmt(r.ratio)],[tx(isGr(p)?'v.nmax':'v.dark'),String(r.nmax)]]; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const u=un(p), g=isGr(p), lam=fmt(p.lam), d=fmt(p.d), out=[], S=(k,v)=>tx('sw.'+k,v), id=['door','harbour','cd','xray'].includes(ex.id)?ex.id:'door';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers and units are filled in with {placeholders}.
  const uw={nm:'uw_nm','µm':'uw_um',mm:'uw_mm',m:'uw_m'}[p.u], uwT=uw?S(uw):u;
  out.push(S('ex_'+id)+' '+S(g?'sizeG':'sizeS',{lam,uw:uwT,d,u}));
  out.push(S('idea'));
  out.push(S('cmp',{d,lam,r:fmt(r.ratio)})+' '+(g?S('cmpG',{r:fmt(r.ratio)}):S(r.ratio<=1?'cmp1':r.ratio<10?'cmpFew':'cmpMany')));
  if(g) out.push(S(r.nmax===1?'ord1':'ordN',{k:r.nmax})+' '+(r.ok?S('gOk',{n:p.n,th:fmt(r.th,1)}):S('gNo',{n:p.n})));
  else if(r.ratio>1&&!r.ok) out.push(S('qNo',{n:p.n,k:r.nmax}));
  else if(r.ratio>1) out.push(S('qAt',{n:p.n,th:fmt(r.th,1)}));
  out.push(S('x_'+id));
  out.push(S(g?'tryG':'tryS'));
  return out; },
talk(p,r,ex){ const u=un(p), g=isGr(p), v={lam:fmt(p.lam),d:fmt(p.d),u,n:p.n,th:fmt(r.th,1),nmax:r.nmax,ratio:fmt(r.ratio),th1:fmt(r.th1,1)};
  return [tx(!r.ok?(r.nmax<1&&!g?'t1all':'t1none'):g?'t1g':'t1d',v), tx(g?'t2g':r.ratio<=1?'t2all':r.ratio<10?'t2mid':'t2wide',v), tx('t3'), tx('t4.'+ex.id), tx(r.ratio>1?'t5':'t5all',{w:fmt(2*r.th1,1),u,lam:fmt(p.lam),d:fmt(p.d)})]; },
draw(c,W,H,p,r,t,ex){
  const done=t>=999, g=isGr(p), u=un(p), cy=270, xb=380, L=24, ink=THEME.ink;
  decor(c,W,H,ex,done?0:t);
  const nm=lightNm(p), col=ex.id==='harbour'?'#bbdefb':nm?visCol(nm):THEME.vel, ph=done?0:(t*36)%L;
  // incoming plane waves
  c.strokeStyle=col; c.lineWidth=2.5; c.globalAlpha=0.7; for(let x=150+ph;x<xb;x+=L){ c.beginPath(); c.moveTo(x,70); c.lineTo(x,470); c.stroke(); } c.globalAlpha=1;
  // barrier with one gap or a grating
  const gp=clamp(L*p.d/p.lam,4,g?60:300), opens=g?[-3,-2,-1,0,1,2,3].map(i=>cy+i*gp):[cy];
  const barCol=ex.id==='harbour'?'#8d8d8d':ex.id==='door'?'#90a4ae':'#b0bec5';
  c.fillStyle=barCol; let y0=40; const ow=g?Math.min(4,gp*0.4):gp;
  opens.forEach(y=>{ const a=y-ow/2; if(a>y0) c.fillRect(xb-7,y0,14,a-y0); y0=Math.max(y0,y+ow/2); }); if(y0<500) c.fillRect(xb-7,y0,14,500-y0);
  if(ex.id==='xray'){ c.fillStyle='#ffcc80'; for(let i=-4;i<=4;i++) for(let j=-1;j<=1;j++){ c.beginPath(); c.arc(xb+j*gp,cy+(i+0.5)*gp,clamp(gp/4,2,7),0,7); c.fill(); }
    c.fillStyle='#37474f'; c.fillRect(912,40,18,460); }
  // spreading waves: brightness follows the gap (or grating) pattern
  const R0=ph, wide=!g&&p.d/p.lam>=10;
  c.save(); c.beginPath(); c.rect(xb+7,30,W-xb-7,480); c.clip(); c.strokeStyle=col; c.lineWidth=2.5;
  if(wide){ c.globalAlpha=0.7; for(let x=xb+R0;x<W;x+=L){ c.beginPath(); c.moveTo(x,cy-gp/2); c.lineTo(x,cy+gp/2); c.stroke(); } }
  else { const A=[]; for(let f=-87;f<=87;f+=6){ const sn=Math.sin(f*Math.PI/180); let I;
      if(g){ const al=Math.PI*p.d/p.lam*sn, s7=Math.sin(al); I=Math.abs(s7)<1e-6?1:Math.pow(Math.sin(7*al)/(7*s7),2); }
      else { const b=Math.PI*p.d/p.lam*sn; I=Math.abs(b)<1e-6?1:Math.pow(Math.sin(b)/b,2); } A.push([f,I]); }
    for(let R=R0+L;R<620;R+=L) for(const [f,I] of A){ c.globalAlpha=(0.06+0.9*I)*clamp(1.2-R/700,0.2,1); c.beginPath(); c.arc(xb,cy,R,(f-3)*Math.PI/180,(f+3)*Math.PI/180); c.stroke(); } }
  c.restore(); c.globalAlpha=1;
  // single gap: shade the central maximum between the first dark directions ±θ₁
  if(!g&&r.ratio>1){ const a1=r.th1*Math.PI/180; c.save(); c.globalAlpha=0.13; c.fillStyle=col; c.beginPath(); c.moveTo(xb,cy); c.arc(xb,cy,520,-a1,a1); c.closePath(); c.fill(); c.restore();
    label(c,tx('c.cmax',{w:fmt(2*r.th1,1)}),clamp(xb+300,xb+60,760),cy+(r.th1<12?Math.min(150,300*Math.sin(a1)+34):0),THEME.good,14); }
  // orders (grating) or dark directions (gap)
  const ray=(deg,cl,w,dash)=>{ const a=deg*Math.PI/180, Lr=clamp(Math.min((W-20-xb)/Math.max(Math.cos(a),0.05),(cy-40)/Math.max(Math.abs(Math.sin(a)),0.05)),60,560);
    c.save(); c.strokeStyle=cl; c.lineWidth=w; if(dash) c.setLineDash([8,6]); c.beginPath(); c.moveTo(xb,cy); c.lineTo(xb+Lr*Math.cos(a),cy-Lr*Math.sin(a)); c.stroke(); c.restore(); };
  if(g){ for(let k=1;k<=Math.min(r.nmax,6);k++){ const a=Math.asin(Math.min(1,k/r.ratio))*180/Math.PI; ray(a,col,3); ray(-a,col,3); } ray(0,col,3); }
  if(r.ok){ ray(r.th,THEME.gold,3,!g);
    c.strokeStyle=THEME.gold; c.lineWidth=2; c.beginPath(); c.arc(xb,cy,90,-r.th*Math.PI/180,0); c.stroke();
    const la=r.th/2*Math.PI/180; label(c,'θ = '+fmt(r.th,1)+'°',xb+150*Math.cos(la)+40,cy-150*Math.sin(la)-6,THEME.gold,17);
    label(c,tx(g?'c.order':'c.dark',{n:p.n}),clamp(xb+260*Math.cos(r.th*Math.PI/180),xb+60,880),clamp(cy-260*Math.sin(r.th*Math.PI/180)-26,46,440),THEME.gold,15); }
  else label(c,tx(!g&&r.nmax<1?'c.all':'c.none'),xb+250,cy-150,THEME.gold,17);
  label(c,'λ = '+fmt(p.lam)+' '+u,230,500,col,16); label(c,tx(g?'c.dg':'c.dd')+' = '+fmt(p.d)+' '+u,xb+20,520,ink,15);
  readout(c,['λ = '+fmt(p.lam)+' '+u,'d = '+fmt(p.d)+' '+u,'n = '+p.n,'sin θ = nλ ÷ d = '+(r.ok?fmt(r.s,3):'> 1'),'θ = '+(r.ok?fmt(r.th,1)+'°':'—')],14,10);
},
problems(p,r,ex){
  const u=un(p), g=isGr(p);
  const cur={from:true,q:tx(g?'q1g':'q1d',{lam:fmt(p.lam),d:fmt(p.d),u,n:p.n}),steps:['sin θ = n λ ÷ d',`sin θ = ${p.n} × ${fmt(p.lam)} ÷ ${fmt(p.d)} = ${r.ok?fmt(r.s,3):fmt(r.s,3)+' > 1'}`],ans:r.ok?`θ = ${fmt(r.th,1)}°`:tx('a.none')};
  const N2=pick([300,500,600]), l2=pick([450,500,600,650]), n2=pick([1,2]), d2=1e6/N2, s2=n2*l2/d2;
  const q2={q:tx('q2',{N:N2,lam:l2,n:n2}),steps:[`d = 1 ÷ ${N2} mm = ${fmt(d2)} nm`,`sin θ = ${n2} × ${l2} ÷ ${fmt(d2)} = ${fmt(s2,3)}`],ans:`θ = ${fmt(Math.asin(s2)*180/Math.PI,1)}°`};
  const d3=pick([0.8,0.9,1,1.2,1.5]), l3=d3/2;
  const q3={q:tx('q3',{d:d3}),steps:['λ = d sin θ = '+d3+' × sin 30°',`λ = ${fmt(l3)} m`,`f = v ÷ λ = 340 ÷ ${fmt(l3)}`],ans:`λ = ${fmt(l3)} m, f ≈ ${fmt(340/l3)} Hz`};
  const N4=pick([200,300,400,500,600,800]), l4=pick([450,500,550,600,650]), d4=1e6/N4;
  const q4={q:tx('q4',{N:N4,lam:l4}),steps:[`d = 1 ÷ ${N4} mm = ${fmt(d4)} nm`,`n ≤ d ÷ λ = ${fmt(d4)} ÷ ${l4} = ${fmt(d4/l4,2)}`],ans:'n = '+Math.floor(d4/l4+1e-9)};
  const l5=pick([500,600,650]), a5=pick([0.1,0.2,0.5]), D5=pick([1,2]), w5=2*l5*D5/a5/1000;
  const q5={q:tx('q5',{lam:l5,a:a5,D:D5}),steps:[tx('s5'),'w = 2 λ D ÷ a',`w = 2 × ${l5} × 10⁻⁹ × ${D5} ÷ (${a5} × 10⁻³) m`],ans:`w = ${fmt(w5,2)} mm`};
  const [a6,b6]=pick([[0.2,0.1],[0.4,0.2],[0.1,0.2],[0.3,0.1],[0.2,0.4]]), w6=pick([4,6,8]);
  const q6={q:tx('q6',{w:w6,a:a6,b:b6}),steps:['w = 2 λ D ÷ a  →  w ∝ 1/a',`w₂ = ${w6} × ${a6} ÷ ${b6}`],ans:`w₂ = ${fmt(w6*a6/b6,2)} mm`};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const take=v=>{ const n=nums.find(n=>n.kind!=='used'&&n.v===v); if(n) n.kind='used'; };
  const K=x.KW||{}, items=[]; let m, dM=null, lM=null;
  if((m=LPM.exec(q))){ const per=+m[1]*(/^(c|से|సె|செ|ಸೆ)/.test(m[4])?0.1:1); if(per>0) dM=1e-3/per; take(+m[1]); setP('k','N'); }
  if((m=HZ.exec(q))){ const f=+m[1]*(m[2]==='khz'?1000:1); if(f>0) lM=340/f; take(+m[1]); }
  LEN.lastIndex=0; while((m=LEN.exec(q))){ items.push({v:+m[1]*lf(m[2]),at:m.index}); take(+m[1]); }
  x.byKind('length').forEach(n=>{ items.push({v:n.v*n.f,at:n.at+1}); n.kind='used'; });
  items.sort((a,b)=>a.at-b.at);
  if(lM==null&&items.length){ const wp=[]; (K.lamw||[]).forEach(w=>{ const i=q.indexOf(w); if(i>=0) wp.push(i); });
    let li=0; if(wp.length){ let best=1e9; items.forEach((it,i)=>{ const dd=Math.min(...wp.map(a=>Math.abs(a-it.at))); if(dd<best){ best=dd; li=i; } }); }
    else if(dM==null&&items.length>1) li=items[0].v<=items[1].v?0:1;
    if(dM==null&&items.length===1&&!wp.length) li=-1;
    if(li>=0){ lM=items[li].v; items.splice(li,1); } }
  if(dM==null&&items.length) dM=items[0].v;
  if(lM==null&&dM==null) return;
  const vals=[lM,dM].filter(v=>v!=null&&v>0), lo=Math.min(...vals), hi=Math.max(...vals);
  const unit=UL.find(k=>lo/UF[k]>=0.01&&hi/UF[k]<=1000)||(hi>=1?'m':'nm'); setP('u',unit,tx('und.u',{u:unit}));
  if(lM!=null) setP('lam',lM/UF[unit],'λ = '+fmt(lM/UF[unit])+' '+unit); if(dM!=null) setP('d',dM/UF[unit],'d = '+fmt(dM/UF[unit])+' '+unit);
  if((m=ORD.exec(q))){ const v=+(m[1]||m[2]); setP('n',v); take(v); }
  if(x.has(q,K.grat||[])) setP('k','N');
},
tests:[
  ["en","diffraction: 500 Hz music through a classroom door 0.9 m wide, how much does the sound spread?","door",{"k":"1","u":"m","lam":0.68,"d":0.9,"n":1}],
  ["en","sea waves of wavelength 20 m pass through a 30 m harbour entrance: diffraction angle","harbour",{"k":"1","u":"m","lam":20,"d":30,"n":1}],
  ["en","CD rainbow: tracks 1.6 µm apart act as a diffraction grating for green light of 530 nm, first order angle","cd",{"k":"N","u":"µm","lam":0.53,"d":1.6,"n":1}],
  ["en","x-ray diffraction: wavelength 0.154 nm on rows of atoms 0.4 nm apart in a crystal, order 2","xray",{"k":"N","u":"nm","lam":0.154,"d":0.4,"n":2}],
  ["es","difracción: olas del mar de 20 m de longitud de onda entran por la bocana de un puerto de 30 m","harbour",{"k":"1","u":"m","lam":20,"d":30,"n":1}],
  ["es","red de difracción de un CD con pistas a 1.6 µm y luz verde de 530 nm","cd",{"k":"N","u":"µm","lam":0.53,"d":1.6,"n":1}],
  ["hi","विवर्तन: कक्षा के 0.9 मीटर चौड़े दरवाज़े से 500 Hz का संगीत","door",{"k":"1","u":"m","lam":0.68,"d":0.9,"n":1}],
  ["hi","सीडी पर इंद्रधनुष: 1.6 µm दूर पटरियाँ, 530 nm का हरा प्रकाश, विवर्तन ग्रेटिंग","cd",{"k":"N","u":"µm","lam":0.53,"d":1.6,"n":1}],
  ["te","వివర్తనం: 20 మీటర్ తరంగదైర్ఘ్యం గల సముద్ర అలలు 30 మీటర్ల ఓడరేవు ద్వారం గుండా","harbour",{"k":"1","u":"m","lam":20,"d":30,"n":1}],
  ["te","ఎక్స్-కిరణ వివర్తనం: స్ఫటికంలో 0.4 nm దూరంలో పరమాణువుల వరుసలు, తరంగదైర్ఘ్యం 0.154 nm","xray",{"k":"N","u":"nm","lam":0.154,"d":0.4,"n":1}],
  ["ta","விளிம்பு விளைவு: வகுப்பறையின் 0.9 மீட்டர் அகல கதவு வழியே 500 Hz இசை","door",{"k":"1","u":"m","lam":0.68,"d":0.9,"n":1}],
  ["ta","குறுந்தட்டு வானவில்: 1.6 µm இடைவெளி தடங்கள், 530 nm பச்சை ஒளி, கீற்றணி","cd",{"k":"N","u":"µm","lam":0.53,"d":1.6,"n":1}],
  ["kn","ಎಕ್ಸ್-ಕಿರಣ ವಿವರ್ತನೆ: ಹರಳಿನಲ್ಲಿ 0.4 nm ಅಂತರದ ಪರಮಾಣು ಸಾಲುಗಳು, ತರಂಗದೂರ 0.154 nm","xray",{"k":"N","u":"nm","lam":0.154,"d":0.4,"n":1}],
  ["kn","ವಿವರ್ತನೆ: 20 ಮೀಟರ್ ತರಂಗದೂರದ ಸಮುದ್ರದ ಅಲೆಗಳು 30 ಮೀಟರ್ ಬಂದರಿನ ಬಾಯಿಯ ಮೂಲಕ","harbour",{"k":"1","u":"m","lam":20,"d":30,"n":1}]
],
i18n:{
 en:{
   "sw.ex_door":"Sound waves from a classroom pass through an open door.","sw.ex_harbour":"Sea waves reach a gap in a harbour wall.","sw.ex_cd":"White light shines on a CD, whose tiny tracks act like many thin slits.","sw.ex_xray":"X-rays pass through a crystal, whose rows of atoms act like many thin slits.","sw.uw_nm":"nm (nanometres: billionths of a metre)","sw.uw_um":"µm (micrometres: millionths of a metre)","sw.uw_mm":"mm (millimetres)","sw.uw_m":"m (metres)","sw.sizeG":"The wavelength (length of one wave) is {lam} {uw}; the slits are {d} {u} apart.","sw.sizeS":"The wavelength (length of one wave) is {lam} {uw}; the gap is {d} {u} wide.","sw.idea":"Waves <b>spread out</b> when they pass through a gap or round an edge: <b>diffraction</b>. They spread most when the gap is about one wavelength wide.","sw.cmp":"Compare the sizes: {d} ÷ {lam} = <b>{r}</b>.","sw.cmpG":"The slits are {r} wavelengths apart.","sw.cmp1":"The gap is not wider than one wave, so the waves spread out in <b>every direction</b>.","sw.cmpFew":"The gap is only a few waves wide, so the waves <b>fan out</b> clearly.","sw.cmpMany":"The gap is many waves wide, so the waves go <b>almost straight</b> through.","sw.ord1":"With many slits, the waves add up only in certain directions, the <b>orders</b>. Here {k} order fits on each side.","sw.ordN":"With many slits, the waves add up only in certain directions, the <b>orders</b>. Here {k} orders fit on each side.","sw.gOk":"Order {n} leaves at <b>{th}°</b> (the board works out the angle).","sw.gNo":"Order {n} does <b>not exist</b> here: it would need to bend more than sideways.","sw.qNo":"Quiet direction number {n} does not exist here: only {k} fit on each side.","sw.qAt":"Quiet (dark) direction number {n} is at <b>{th}°</b> from straight on.","sw.x_door":"That is why you can hear someone round a corner but not see them: light waves are far smaller than a door.","sw.x_harbour":"Waves spread into the harbour behind the wall, so engineers plan the entrance to keep boats calm.","sw.x_cd":"Each colour has its own wavelength, so it leaves at its own angle: white light splits into a <b>rainbow</b>.","sw.x_xray":"Scientists read these angles to find how the atoms are arranged.","sw.tryG":"Try it: make the slit spacing smaller and watch the waves spread out more.","sw.tryS":"Try it: make the gap smaller and watch the waves spread out more.",
  "name":"Diffraction & Gratings",
  "fsub":"one gap of width d: dark directions at d sin θ = nλ · grating with lines d apart: bright orders at d sin θ = nλ",
  "idea":"Waves bend and spread out when they pass through a gap or round an edge. The spreading is biggest when the gap is about one wavelength wide. A grating has many equal slits: the waves from all of them add only in certain directions, the orders.",
  "p.k":"openings (1 gap or N slits)","p.u":"unit","p.lam":"wavelength λ","p.d":"gap or slit spacing d","p.n":"order n",
  "ex.door":"🚪 Sound through a classroom door","ex.harbour":"🌊 Sea waves through a harbour gap","ex.cd":"💿 Rainbow on a CD (grating)","ex.xray":"🔬 X-rays through a crystal (general)",
  "v.lam":"wavelength","v.dd":"gap width","v.dg":"slit spacing","v.th":"angle θ","v.ratio":"d ÷ λ","v.nmax":"orders on each side","v.dark":"dark directions on each side",
  "t1d":"Waves of λ = {lam} {u} pass a gap {d} {u} wide. Dark direction n = {n} is at θ = {th}° on each side of the straight-on line.",
  "t1g":"Slits {d} {u} apart, λ = {lam} {u}: order n = {n} leaves at θ = {th}°. Orders up to n = {nmax} exist on each side.",
  "t1none":"No order n = {n} here: n λ ÷ d would be more than 1. With d ÷ λ = {ratio}, only orders up to n = {nmax} exist.",
  "t1all":"The gap ({d} {u}) is not wider than the wavelength ({lam} {u}), so there is no dark direction: the waves spread out in every direction.",
  "t2all":"Gap about one wavelength or less (d ÷ λ = {ratio}): the strongest spreading of all.",
  "t2mid":"d ÷ λ = {ratio}: the gap is a few wavelengths wide, so the waves fan out clearly (first dark at about {th1}°).",
  "t2wide":"d ÷ λ = {ratio}: the gap is many wavelengths wide, so the waves go almost straight through (first dark at only {th1}°).",
  "t2g":"Closer lines (smaller d) send the orders out at bigger angles. Here d ÷ λ = {ratio}, so {nmax} orders fit on each side.",
  "t3":"Ask: why can you hear a friend round a corner but not see them? (Sound wavelengths are about a metre, like the doorway; light's are under a micrometre.)",
  "t4.door":"A doorway is close to the wavelength of speech and music, so sound bends round it and fills the corridor. Light goes straight and casts a sharp shadow.",
  "t4.harbour":"Waves spread into the harbour behind the wall. Engineers plan the entrance and the breakwaters so that boats at the quay stay in calmer water.",
  "t4.cd":"A CD's tracks are 1.6 µm apart (a DVD's 0.74 µm). Each colour leaves at its own angle, red the most, so white light splits into a rainbow.",
  "t4.xray":"Rows of atoms a fraction of a nanometre apart act like a grating for X-rays. Scientists use the layer form, Bragg's law 2d sin θ = nλ, to work out how the atoms are arranged.",
  "q1d":"On the board: waves of λ = {lam} {u} pass a gap {d} {u} wide. At what angle is dark direction n = {n}?",
  "q1g":"On the board: a grating with slits {d} {u} apart, λ = {lam} {u}. At what angle is order n = {n}?",
  "q2":"A grating has {N} lines per mm. Light of {lam} nm falls on it straight on. At what angle is order {n}?",
  "q3":"Sound passes a doorway {d} m wide, and its first dark direction is at 30°. Find the wavelength and the frequency (v = 340 m/s).",
  "q4":"A grating has {N} lines per mm. For light of {lam} nm, what is the highest order you can see on each side?",
  "a.none":"no such order (sin θ would be more than 1)","und.u":"unit: {u}",
  "c.dg":"slit spacing d","c.dd":"gap d","c.order":"order n = {n}","c.dark":"dark, n = {n}","c.none":"no such order","c.all":"spreads in every direction",
  "c.cmax":"central max: 2θ₁ = {w}°",
  "t5":"Width of the central maximum (one gap): the first dark lines are at sin θ₁ = λ/a on each side, so the central bright band spreads over 2θ₁ = {w}° here. On a screen at distance D it is 2λD/a wide, twice as wide as the other bright bands. A narrower gap gives a wider central maximum.",
  "t5all":"Here λ ({lam} {u}) is at least as big as the gap ({d} {u}), so there is no dark line at all: the central maximum fills the whole space behind the gap.",
  "q5":"Light of wavelength {lam} nm passes through a single slit {a} mm wide. The screen is {D} m away. How wide is the central bright band?",
  "s5":"the first minima are at y = ±λD/a, and the central maximum lies between them",
  "q6":"With a slit {a} mm wide the central maximum on a screen is {w} mm wide. The slit is changed to {b} mm, with the same light and screen. How wide is the central maximum now?"
 },
 es:{
   "sw.ex_door":"Las ondas de sonido de un aula pasan por una puerta abierta.","sw.ex_harbour":"Las olas del mar llegan a una abertura en el muro de un puerto.","sw.ex_cd":"La luz blanca ilumina un CD, cuyas pistas diminutas actúan como muchas rendijas finas.","sw.ex_xray":"Los rayos X atraviesan un cristal, cuyas filas de átomos actúan como muchas rendijas finas.","sw.uw_nm":"nm (nanómetros: milmillonésimas de metro)","sw.uw_um":"µm (micrómetros: millonésimas de metro)","sw.uw_mm":"mm (milímetros)","sw.uw_m":"m (metros)","sw.sizeG":"La longitud de onda (largo de una onda) es {lam} {uw}; las rendijas están a {d} {u} una de otra.","sw.sizeS":"La longitud de onda (largo de una onda) es {lam} {uw}; la abertura mide {d} {u} de ancho.","sw.idea":"Las ondas se <b>abren</b> al pasar por una abertura o rodear un borde: <b>difracción</b>. Se abren más cuando la abertura mide más o menos una longitud de onda.","sw.cmp":"Compara los tamaños: {d} ÷ {lam} = <b>{r}</b>.","sw.cmpG":"Las rendijas están separadas {r} longitudes de onda.","sw.cmp1":"La abertura no es más ancha que una onda, así que las ondas se abren en <b>todas las direcciones</b>.","sw.cmpFew":"La abertura mide solo unas pocas ondas, así que las ondas se <b>abren en abanico</b> claramente.","sw.cmpMany":"La abertura mide muchas ondas, así que las ondas pasan <b>casi rectas</b>.","sw.ord1":"Con muchas rendijas, las ondas se suman solo en ciertas direcciones, los <b>órdenes</b>. Aquí cabe {k} orden a cada lado.","sw.ordN":"Con muchas rendijas, las ondas se suman solo en ciertas direcciones, los <b>órdenes</b>. Aquí caben {k} órdenes a cada lado.","sw.gOk":"El orden {n} sale a <b>{th}°</b> (la pizarra calcula el ángulo).","sw.gNo":"El orden {n} <b>no existe</b> aquí: tendría que desviarse más que de lado.","sw.qNo":"La dirección silenciosa número {n} no existe aquí: solo caben {k} a cada lado.","sw.qAt":"La dirección silenciosa (oscura) número {n} está a <b>{th}°</b> de la recta.","sw.x_door":"Por eso puedes oír a alguien tras una esquina pero no verlo: las ondas de luz son muchísimo más pequeñas que una puerta.","sw.x_harbour":"Las olas se abren dentro del puerto detrás del muro, así que los ingenieros diseñan la entrada para que los barcos estén tranquilos.","sw.x_cd":"Cada color tiene su propia longitud de onda, así que sale con su propio ángulo: la luz blanca se separa en un <b>arcoíris</b>.","sw.x_xray":"Los científicos leen estos ángulos para averiguar cómo están ordenados los átomos.","sw.tryG":"Pruébalo: haz más pequeña la separación de las rendijas y mira cómo las ondas se abren más.","sw.tryS":"Pruébalo: haz más pequeña la abertura y mira cómo las ondas se abren más.",
  "name":"Difracción y redes de difracción",
  "fsub":"una abertura de ancho d: direcciones oscuras en d sen θ = nλ · red con rendijas a d: órdenes brillantes en d sen θ = nλ",
  "idea":"Las ondas se curvan y se abren al pasar por una abertura o rodear un borde. Se abren más cuando la abertura mide más o menos una longitud de onda. Una red tiene muchas rendijas iguales: sus ondas solo se suman en ciertas direcciones, los órdenes.",
  "p.k":"aberturas (1 hueco o N rendijas)","p.u":"unidad","p.lam":"longitud de onda λ","p.d":"ancho o separación d","p.n":"orden n",
  "ex.door":"🚪 Sonido por la puerta del aula","ex.harbour":"🌊 Olas por la bocana de un puerto","ex.cd":"💿 Arcoíris en un CD (red)","ex.xray":"🔬 Rayos X en un cristal (general)",
  "v.lam":"longitud de onda","v.dd":"ancho de la abertura","v.dg":"separación de rendijas","v.th":"ángulo θ","v.ratio":"d ÷ λ","v.nmax":"órdenes a cada lado","v.dark":"direcciones oscuras a cada lado",
  "t1d":"Ondas de λ = {lam} {u} pasan por una abertura de {d} {u}. La dirección oscura n = {n} está a θ = {th}° a cada lado de la línea recta.",
  "t1g":"Rendijas a {d} {u}, λ = {lam} {u}: el orden n = {n} sale a θ = {th}°. Hay órdenes hasta n = {nmax} a cada lado.",
  "t1none":"Aquí no hay orden n = {n}: n λ ÷ d sería mayor que 1. Con d ÷ λ = {ratio} solo hay órdenes hasta n = {nmax}.",
  "t1all":"La abertura ({d} {u}) no es más ancha que la longitud de onda ({lam} {u}), así que no hay dirección oscura: las ondas se abren en todas direcciones.",
  "t2all":"Abertura de una longitud de onda o menos (d ÷ λ = {ratio}): la mayor apertura de todas.",
  "t2mid":"d ÷ λ = {ratio}: la abertura mide pocas longitudes de onda, así que las ondas se abren claramente (primer oscuro a unos {th1}°).",
  "t2wide":"d ÷ λ = {ratio}: la abertura mide muchas longitudes de onda, así que las ondas pasan casi rectas (primer oscuro a solo {th1}°).",
  "t2g":"Rendijas más juntas (d menor) envían los órdenes a ángulos mayores. Aquí d ÷ λ = {ratio}, así que caben {nmax} órdenes a cada lado.",
  "t3":"Pregunta: ¿por qué oyes a un amigo tras una esquina pero no lo ves? (El sonido tiene longitudes de onda de un metro, como la puerta; la luz, menos de un micrómetro.)",
  "t4.door":"Una puerta mide casi lo mismo que la longitud de onda de la voz y la música, así que el sonido la rodea y llena el pasillo. La luz va recta y deja una sombra nítida.",
  "t4.harbour":"Las olas se abren dentro del puerto tras el muro. Los ingenieros diseñan la bocana y los rompeolas para que los barcos del muelle estén en aguas más tranquilas.",
  "t4.cd":"Las pistas de un CD están a 1.6 µm (las de un DVD, a 0.74 µm). Cada color sale con su propio ángulo, el rojo el mayor, y la luz blanca se abre en arcoíris.",
  "t4.xray":"Filas de átomos separadas una fracción de nanómetro actúan como una red para los rayos X. Los científicos usan la forma por capas, la ley de Bragg 2d sen θ = nλ, para saber cómo están ordenados los átomos.",
  "q1d":"En la pizarra: ondas de λ = {lam} {u} pasan por una abertura de {d} {u}. ¿A qué ángulo está la dirección oscura n = {n}?",
  "q1g":"En la pizarra: una red con rendijas a {d} {u}, λ = {lam} {u}. ¿A qué ángulo está el orden n = {n}?",
  "q2":"Una red tiene {N} líneas por mm. Le llega de frente luz de {lam} nm. ¿A qué ángulo está el orden {n}?",
  "q3":"Un sonido pasa por una puerta de {d} m y su primera dirección oscura está a 30°. Halla la longitud de onda y la frecuencia (v = 340 m/s).",
  "q4":"Una red tiene {N} líneas por mm. Con luz de {lam} nm, ¿cuál es el orden más alto que se ve a cada lado?",
  "a.none":"no existe ese orden (sen θ sería mayor que 1)","und.u":"unidad: {u}",
  "c.dg":"separación d","c.dd":"abertura d","c.order":"orden n = {n}","c.dark":"oscuro, n = {n}","c.none":"no existe ese orden","c.all":"se abre en todas direcciones",
  "c.cmax":"máximo central: 2θ₁ = {w}°",
  "t5":"Anchura del máximo central (una abertura): las primeras líneas oscuras están en sen θ₁ = λ/a a cada lado, así que la banda brillante central ocupa 2θ₁ = {w}°. En una pantalla a distancia D mide 2λD/a, el doble que las otras bandas brillantes. Una abertura más estrecha da un máximo central más ancho.",
  "t5all":"Aquí λ ({lam} {u}) es al menos tan grande como la abertura ({d} {u}), así que no hay ninguna línea oscura: el máximo central llena todo el espacio detrás de la abertura.",
  "q5":"Luz de {lam} nm pasa por una rendija de {a} mm de ancho. La pantalla está a {D} m. ¿Qué anchura tiene la banda brillante central?",
  "s5":"los primeros mínimos están en y = ±λD/a, y el máximo central queda entre ellos",
  "q6":"Con una rendija de {a} mm el máximo central en la pantalla mide {w} mm. La rendija se cambia a {b} mm, con la misma luz y pantalla. ¿Cuánto mide ahora el máximo central?"
 },
 hi:{
   "sw.ex_door":"कक्षा से ध्वनि तरंगें खुले दरवाज़े से निकलती हैं।","sw.ex_harbour":"समुद्र की लहरें बंदरगाह की दीवार के एक खुले भाग तक पहुँचती हैं।","sw.ex_cd":"सफ़ेद प्रकाश एक CD पर पड़ता है, जिसकी बारीक पटरियाँ कई पतली झिरियों की तरह काम करती हैं।","sw.ex_xray":"एक्स-किरणें एक क्रिस्टल से गुज़रती हैं, जिसकी परमाणुओं की पंक्तियाँ कई पतली झिरियों की तरह काम करती हैं।","sw.uw_nm":"nm (नैनोमीटर: मीटर का अरबवाँ भाग)","sw.uw_um":"µm (माइक्रोमीटर: मीटर का दस लाखवाँ भाग)","sw.uw_mm":"mm (मिलीमीटर)","sw.uw_m":"m (मीटर)","sw.sizeG":"तरंगदैर्ध्य (एक तरंग की लंबाई) {lam} {uw} है; झिरियाँ एक-दूसरे से {d} {u} दूर हैं।","sw.sizeS":"तरंगदैर्ध्य (एक तरंग की लंबाई) {lam} {uw} है; खुला भाग {d} {u} चौड़ा है।","sw.idea":"तरंगें किसी खुले भाग से गुज़रते या किनारे के चारों ओर मुड़ते समय <b>फैलती</b> हैं: <b>विवर्तन</b>। जब खुला भाग लगभग एक तरंगदैर्ध्य चौड़ा हो, तब वे सबसे ज़्यादा फैलती हैं।","sw.cmp":"आकारों की तुलना करो: {d} ÷ {lam} = <b>{r}</b>।","sw.cmpG":"झिरियाँ {r} तरंगदैर्ध्य दूर हैं।","sw.cmp1":"खुला भाग एक तरंग से ज़्यादा चौड़ा नहीं है, इसलिए तरंगें <b>हर दिशा</b> में फैलती हैं।","sw.cmpFew":"खुला भाग केवल कुछ तरंगों जितना चौड़ा है, इसलिए तरंगें साफ़ <b>पंखे की तरह फैलती</b> हैं।","sw.cmpMany":"खुला भाग कई तरंगों जितना चौड़ा है, इसलिए तरंगें <b>लगभग सीधी</b> निकल जाती हैं।","sw.ord1":"कई झिरियों के साथ, तरंगें केवल कुछ दिशाओं में जुड़ती हैं, जिन्हें <b>कोटियाँ</b> कहते हैं। यहाँ हर ओर {k} कोटि आती है।","sw.ordN":"कई झिरियों के साथ, तरंगें केवल कुछ दिशाओं में जुड़ती हैं, जिन्हें <b>कोटियाँ</b> कहते हैं। यहाँ हर ओर {k} कोटियाँ आती हैं।","sw.gOk":"कोटि {n} <b>{th}°</b> पर निकलती है (बोर्ड कोण निकालता है)।","sw.gNo":"कोटि {n} यहाँ <b>मौजूद नहीं</b> है: इसके लिए तरंग को बग़ल से भी ज़्यादा मुड़ना पड़ता।","sw.qNo":"शांत दिशा संख्या {n} यहाँ मौजूद नहीं है: हर ओर केवल {k} आती हैं।","sw.qAt":"शांत (अदीप्त) दिशा संख्या {n} सीधी दिशा से <b>{th}°</b> पर है।","sw.x_door":"इसीलिए तुम कोने के पीछे किसी को सुन सकते हो पर देख नहीं सकते: प्रकाश तरंगें दरवाज़े से बहुत छोटी हैं।","sw.x_harbour":"लहरें दीवार के पीछे बंदरगाह में फैल जाती हैं, इसलिए इंजीनियर प्रवेश द्वार ऐसा बनाते हैं कि नावें शांत रहें।","sw.x_cd":"हर रंग की अपनी तरंगदैर्ध्य है, इसलिए वह अपने कोण पर निकलता है: सफ़ेद प्रकाश <b>इंद्रधनुष</b> में बँट जाता है।","sw.x_xray":"वैज्ञानिक इन कोणों को पढ़कर पता लगाते हैं कि परमाणु कैसे जमे हैं।","sw.tryG":"करके देखो: झिरियों की दूरी कम करो और तरंगों को और फैलते देखो।","sw.tryS":"करके देखो: खुले भाग को छोटा करो और तरंगों को और फैलते देखो।",
  "name":"विवर्तन और ग्रेटिंग",
  "fsub":"d चौड़ी एक झिरी: अदीप्त दिशाएँ d sin θ = nλ पर · d दूरी वाली रेखाओं की ग्रेटिंग: दीप्त कोटियाँ d sin θ = nλ पर",
  "idea":"तरंगें किसी झिरी से गुज़रते समय या किनारे के पास मुड़कर फैल जाती हैं। झिरी की चौड़ाई तरंगदैर्ध्य के लगभग बराबर हो तो फैलाव सबसे अधिक होता है। ग्रेटिंग में कई समान झिरियाँ होती हैं: सबकी तरंगें केवल कुछ दिशाओं में जुड़ती हैं, जिन्हें कोटियाँ कहते हैं।",
  "p.k":"छिद्र (1 झिरी या अनेक)","p.u":"मात्रक","p.lam":"तरंगदैर्ध्य λ","p.d":"झिरी चौड़ाई या दूरी d","p.n":"कोटि n",
  "ex.door":"🚪 कक्षा के दरवाज़े से ध्वनि","ex.harbour":"🌊 बंदरगाह के द्वार से समुद्री लहरें","ex.cd":"💿 सीडी पर इंद्रधनुष (ग्रेटिंग)","ex.xray":"🔬 क्रिस्टल से एक्स-किरणें (सामान्य)",
  "v.lam":"तरंगदैर्ध्य","v.dd":"झिरी की चौड़ाई","v.dg":"झिरियों की दूरी","v.th":"कोण θ","v.ratio":"d ÷ λ","v.nmax":"हर ओर कोटियाँ","v.dark":"हर ओर अदीप्त दिशाएँ",
  "t1d":"λ = {lam} {u} की तरंगें {d} {u} चौड़ी झिरी से गुज़रती हैं। अदीप्त दिशा n = {n} सीधी रेखा के दोनों ओर θ = {th}° पर है।",
  "t1g":"झिरियाँ {d} {u} दूर, λ = {lam} {u}: कोटि n = {n} θ = {th}° पर निकलती है। हर ओर n = {nmax} तक कोटियाँ बनती हैं।",
  "t1none":"यहाँ कोटि n = {n} नहीं बनती: n λ ÷ d का मान 1 से अधिक होगा। d ÷ λ = {ratio} होने से केवल n = {nmax} तक कोटियाँ हैं।",
  "t1all":"झिरी ({d} {u}) तरंगदैर्ध्य ({lam} {u}) से चौड़ी नहीं है, इसलिए कोई अदीप्त दिशा नहीं: तरंगें हर दिशा में फैल जाती हैं।",
  "t2all":"झिरी लगभग एक तरंगदैर्ध्य या उससे कम (d ÷ λ = {ratio}): सबसे अधिक फैलाव।",
  "t2mid":"d ÷ λ = {ratio}: झिरी कुछ ही तरंगदैर्ध्य चौड़ी है, इसलिए तरंगें साफ़ फैलती हैं (पहली अदीप्त दिशा लगभग {th1}° पर)।",
  "t2wide":"d ÷ λ = {ratio}: झिरी कई तरंगदैर्ध्य चौड़ी है, इसलिए तरंगें लगभग सीधी निकलती हैं (पहली अदीप्त दिशा केवल {th1}° पर)।",
  "t2g":"रेखाएँ पास-पास हों (छोटा d) तो कोटियाँ बड़े कोणों पर निकलती हैं। यहाँ d ÷ λ = {ratio} है, इसलिए हर ओर {nmax} कोटियाँ बनती हैं।",
  "t3":"पूछिए: कोने के पीछे खड़ा मित्र सुनाई देता है पर दिखता क्यों नहीं? (ध्वनि का तरंगदैर्ध्य दरवाज़े जितना, लगभग एक मीटर है; प्रकाश का एक माइक्रोमीटर से भी कम।)",
  "t4.door":"दरवाज़ा बोली और संगीत के तरंगदैर्ध्य जितना चौड़ा है, इसलिए ध्वनि मुड़कर गलियारे में भर जाती है। प्रकाश सीधा चलता है और तीखी छाया बनाता है।",
  "t4.harbour":"लहरें दीवार के पीछे बंदरगाह में फैलती हैं। अभियंता द्वार और तरंग-रोधी दीवारें ऐसे बनाते हैं कि घाट पर नावें शांत पानी में रहें।",
  "t4.cd":"सीडी की पटरियाँ 1.6 µm दूर होती हैं (डीवीडी की 0.74 µm)। हर रंग अपने कोण पर निकलता है, लाल सबसे अधिक मुड़ता है, इसलिए श्वेत प्रकाश इंद्रधनुष में बँट जाता है।",
  "t4.xray":"नैनोमीटर से भी कम दूरी पर स्थित परमाणुओं की पंक्तियाँ एक्स-किरणों के लिए ग्रेटिंग जैसा काम करती हैं। वैज्ञानिक परतों वाला रूप, ब्रैग का नियम 2d sin θ = nλ, उपयोग करके परमाणुओं की व्यवस्था जानते हैं।",
  "q1d":"बोर्ड पर: λ = {lam} {u} की तरंगें {d} {u} चौड़ी झिरी से गुज़रती हैं। अदीप्त दिशा n = {n} किस कोण पर है?",
  "q1g":"बोर्ड पर: ग्रेटिंग की झिरियाँ {d} {u} दूर, λ = {lam} {u}। कोटि n = {n} किस कोण पर है?",
  "q2":"एक ग्रेटिंग में प्रति मिमी {N} रेखाएँ हैं। उस पर {lam} nm का प्रकाश सीधा पड़ता है। कोटि {n} किस कोण पर है?",
  "q3":"ध्वनि {d} m चौड़े दरवाज़े से गुज़रती है और पहली अदीप्त दिशा 30° पर है। तरंगदैर्ध्य और आवृत्ति ज्ञात कीजिए (v = 340 m/s)।",
  "q4":"एक ग्रेटिंग में प्रति मिमी {N} रेखाएँ हैं। {lam} nm के प्रकाश के लिए हर ओर अधिकतम कोटि कितनी दिखेगी?",
  "a.none":"ऐसी कोटि नहीं बनती (sin θ का मान 1 से अधिक होगा)","und.u":"मात्रक: {u}",
  "c.dg":"झिरी दूरी d","c.dd":"झिरी d","c.order":"कोटि n = {n}","c.dark":"अदीप्त, n = {n}","c.none":"ऐसी कोटि नहीं","c.all":"हर दिशा में फैलाव",
  "c.cmax":"केंद्रीय उच्चिष्ठ: 2θ₁ = {w}°",
  "t5":"केंद्रीय उच्चिष्ठ की चौड़ाई (एक झिरी): पहली अदीप्त रेखाएँ दोनों ओर sin θ₁ = λ/a पर हैं, इसलिए यहाँ केंद्रीय दीप्त पट्टी 2θ₁ = {w}° में फैली है। D दूरी के पर्दे पर इसकी चौड़ाई 2λD/a है, बाकी दीप्त पट्टियों से दोगुनी। झिरी जितनी संकरी, केंद्रीय उच्चिष्ठ उतना चौड़ा।",
  "t5all":"यहाँ λ ({lam} {u}) झिरी ({d} {u}) जितना या उससे बड़ा है, इसलिए कोई अदीप्त रेखा नहीं बनती: केंद्रीय उच्चिष्ठ झिरी के पीछे पूरी जगह भर देता है।",
  "q5":"{lam} nm तरंगदैर्ध्य का प्रकाश {a} mm चौड़ी एकल झिरी से गुजरता है। पर्दा {D} m दूर है। केंद्रीय दीप्त पट्टी कितनी चौड़ी है?",
  "s5":"पहले निम्निष्ठ y = ±λD/a पर हैं, और केंद्रीय उच्चिष्ठ उनके बीच है",
  "q6":"{a} mm चौड़ी झिरी से पर्दे पर केंद्रीय उच्चिष्ठ {w} mm चौड़ा है। वही प्रकाश और पर्दा रखकर झिरी {b} mm कर दी गई। अब केंद्रीय उच्चिष्ठ कितना चौड़ा है?"
 },
 te:{
   "sw.ex_door":"తరగతి గది నుంచి ధ్వని తరంగాలు తెరిచిన తలుపు గుండా వెళ్తాయి.","sw.ex_harbour":"సముద్ర అలలు ఓడరేవు గోడలోని ఒక ఖాళీని చేరుతాయి.","sw.ex_cd":"తెల్లని కాంతి ఒక CD పై పడుతుంది, దాని చిన్న గీతలు చాలా సన్నని చీలికల్లా పనిచేస్తాయి.","sw.ex_xray":"ఎక్స్-కిరణాలు ఒక స్ఫటికం గుండా వెళ్తాయి, దానిలోని పరమాణువుల వరుసలు చాలా సన్నని చీలికల్లా పనిచేస్తాయి.","sw.uw_nm":"nm (నానోమీటర్లు: మీటరులో వంద కోట్ల వంతు)","sw.uw_um":"µm (మైక్రోమీటర్లు: మీటరులో పది లక్షల వంతు)","sw.uw_mm":"mm (మిల్లీమీటర్లు)","sw.uw_m":"m (మీటర్లు)","sw.sizeG":"తరంగదైర్ఘ్యం (ఒక తరంగం పొడవు) {lam} {uw}; చీలికల మధ్య దూరం {d} {u}.","sw.sizeS":"తరంగదైర్ఘ్యం (ఒక తరంగం పొడవు) {lam} {uw}; ఖాళీ వెడల్పు {d} {u}.","sw.idea":"తరంగాలు ఒక ఖాళీ గుండా లేదా అంచు చుట్టూ వెళ్లినప్పుడు <b>వ్యాపిస్తాయి</b>: <b>వివర్తనం</b>. ఖాళీ వెడల్పు సుమారు ఒక తరంగదైర్ఘ్యం ఉన్నప్పుడు అవి అత్యధికంగా వ్యాపిస్తాయి.","sw.cmp":"పరిమాణాలను పోల్చు: {d} ÷ {lam} = <b>{r}</b>.","sw.cmpG":"చీలికల మధ్య దూరం {r} తరంగదైర్ఘ్యాలు.","sw.cmp1":"ఖాళీ ఒక తరంగం కంటే వెడల్పు కాదు, కాబట్టి తరంగాలు <b>అన్ని దిశల్లో</b> వ్యాపిస్తాయి.","sw.cmpFew":"ఖాళీ కొన్ని తరంగాల వెడల్పే ఉంది, కాబట్టి తరంగాలు స్పష్టంగా <b>విసనకర్రలా విస్తరిస్తాయి</b>.","sw.cmpMany":"ఖాళీ చాలా తరంగాల వెడల్పు ఉంది, కాబట్టి తరంగాలు <b>దాదాపు నేరుగా</b> వెళ్లిపోతాయి.","sw.ord1":"చాలా చీలికలతో, తరంగాలు కొన్ని దిశల్లో మాత్రమే కలుస్తాయి, అవే <b>క్రమాలు</b>. ఇక్కడ ప్రతి వైపు {k} క్రమం సరిపోతుంది.","sw.ordN":"చాలా చీలికలతో, తరంగాలు కొన్ని దిశల్లో మాత్రమే కలుస్తాయి, అవే <b>క్రమాలు</b>. ఇక్కడ ప్రతి వైపు {k} క్రమాలు సరిపోతాయి.","sw.gOk":"క్రమం {n} <b>{th}°</b> వద్ద బయటికి వస్తుంది (బోర్డు కోణాన్ని లెక్కిస్తుంది).","sw.gNo":"క్రమం {n} ఇక్కడ <b>ఉండదు</b>: దానికి తరంగం పక్కకు కంటే ఎక్కువగా వంగాలి.","sw.qNo":"నిశ్శబ్ద దిశ సంఖ్య {n} ఇక్కడ ఉండదు: ప్రతి వైపు {k} మాత్రమే సరిపోతాయి.","sw.qAt":"నిశ్శబ్ద (చీకటి) దిశ సంఖ్య {n} నేరు దిశ నుంచి <b>{th}°</b> వద్ద ఉంది.","sw.x_door":"అందుకే మూల వెనుక ఉన్నవారిని నువ్వు వినగలవు కానీ చూడలేవు: కాంతి తరంగాలు తలుపు కంటే చాలా చిన్నవి.","sw.x_harbour":"అలలు గోడ వెనుక ఓడరేవులోకి వ్యాపిస్తాయి, కాబట్టి పడవలు ప్రశాంతంగా ఉండేలా ఇంజనీర్లు ప్రవేశ మార్గాన్ని రూపొందిస్తారు.","sw.x_cd":"ప్రతి రంగుకు దాని సొంత తరంగదైర్ఘ్యం ఉంటుంది, కాబట్టి అది తన సొంత కోణంలో బయటికి వస్తుంది: తెల్లని కాంతి <b>ఇంద్రధనుస్సుగా</b> విడిపోతుంది.","sw.x_xray":"పరమాణువులు ఎలా అమరి ఉన్నాయో తెలుసుకోవడానికి శాస్త్రవేత్తలు ఈ కోణాలను చదువుతారు.","sw.tryG":"ప్రయత్నించు: చీలికల మధ్య దూరాన్ని తగ్గించి, తరంగాలు ఇంకా ఎక్కువగా వ్యాపించడం చూడు.","sw.tryS":"ప్రయత్నించు: ఖాళీని చిన్నది చేసి, తరంగాలు ఇంకా ఎక్కువగా వ్యాపించడం చూడు.",
  "name":"వివర్తనం, గ్రేటింగ్‌లు",
  "fsub":"d వెడల్పు గల ఒక చీలిక: చీకటి దిశలు d sin θ = nλ వద్ద · d దూరంలో గీతలు గల గ్రేటింగ్: ప్రకాశవంత క్రమాలు d sin θ = nλ వద్ద",
  "idea":"తరంగాలు చీలిక గుండా వెళ్ళినప్పుడు లేదా అంచు చుట్టూ వంగి విస్తరిస్తాయి. చీలిక వెడల్పు సుమారు ఒక తరంగదైర్ఘ్యం ఉంటే విస్తరణ అత్యధికం. గ్రేటింగ్‌లో ఎన్నో సమాన చీలికలు ఉంటాయి: వాటి తరంగాలు కొన్ని దిశల్లో మాత్రమే కలుస్తాయి, వాటినే క్రమాలు అంటారు.",
  "p.k":"రంధ్రాలు (1 చీలిక లేదా అనేకం)","p.u":"ప్రమాణం","p.lam":"తరంగదైర్ఘ్యం λ","p.d":"చీలిక వెడల్పు లేదా దూరం d","p.n":"క్రమం n",
  "ex.door":"🚪 తరగతి గది తలుపు గుండా ధ్వని","ex.harbour":"🌊 ఓడరేవు ద్వారం గుండా సముద్ర అలలు","ex.cd":"💿 సీడీపై ఇంద్రధనుస్సు (గ్రేటింగ్)","ex.xray":"🔬 స్ఫటికం గుండా ఎక్స్-కిరణాలు (సాధారణ)",
  "v.lam":"తరంగదైర్ఘ్యం","v.dd":"చీలిక వెడల్పు","v.dg":"చీలికల మధ్య దూరం","v.th":"కోణం θ","v.ratio":"d ÷ λ","v.nmax":"ప్రతి వైపు క్రమాలు","v.dark":"ప్రతి వైపు చీకటి దిశలు",
  "t1d":"λ = {lam} {u} తరంగాలు {d} {u} వెడల్పు గల చీలిక గుండా వెళ్తాయి. చీకటి దిశ n = {n} తిన్నని రేఖకు రెండు వైపులా θ = {th}° వద్ద ఉంది.",
  "t1g":"చీలికల మధ్య {d} {u}, λ = {lam} {u}: క్రమం n = {n} θ = {th}° వద్ద బయటకు వస్తుంది. ప్రతి వైపు n = {nmax} వరకు క్రమాలు ఉంటాయి.",
  "t1none":"ఇక్కడ క్రమం n = {n} ఏర్పడదు: n λ ÷ d విలువ 1 కంటే ఎక్కువ అవుతుంది. d ÷ λ = {ratio} కాబట్టి n = {nmax} వరకే క్రమాలు ఉంటాయి.",
  "t1all":"చీలిక ({d} {u}) తరంగదైర్ఘ్యం ({lam} {u}) కంటే వెడల్పు కాదు, కాబట్టి చీకటి దిశ లేదు: తరంగాలు అన్ని దిశల్లో విస్తరిస్తాయి.",
  "t2all":"చీలిక సుమారు ఒక తరంగదైర్ఘ్యం లేదా తక్కువ (d ÷ λ = {ratio}): అత్యధిక విస్తరణ.",
  "t2mid":"d ÷ λ = {ratio}: చీలిక కొన్ని తరంగదైర్ఘ్యాల వెడల్పే, కాబట్టి తరంగాలు స్పష్టంగా విస్తరిస్తాయి (మొదటి చీకటి సుమారు {th1}° వద్ద).",
  "t2wide":"d ÷ λ = {ratio}: చీలిక ఎన్నో తరంగదైర్ఘ్యాల వెడల్పు, కాబట్టి తరంగాలు దాదాపు తిన్నగా వెళ్తాయి (మొదటి చీకటి కేవలం {th1}° వద్ద).",
  "t2g":"గీతలు దగ్గరగా ఉంటే (చిన్న d) క్రమాలు పెద్ద కోణాల్లో బయటకు వస్తాయి. ఇక్కడ d ÷ λ = {ratio}, కాబట్టి ప్రతి వైపు {nmax} క్రమాలు ఉంటాయి.",
  "t3":"అడగండి: మూలలో ఉన్న స్నేహితుడు వినిపిస్తాడు కానీ కనిపించడు, ఎందుకు? (ధ్వని తరంగదైర్ఘ్యం తలుపంత, సుమారు ఒక మీటర్; కాంతిది ఒక మైక్రోమీటర్ కంటే తక్కువ.)",
  "t4.door":"తలుపు వెడల్పు మాట, సంగీతం తరంగదైర్ఘ్యానికి దగ్గరగా ఉంటుంది, కాబట్టి ధ్వని వంగి వరండా అంతా నిండుతుంది. కాంతి తిన్నగా వెళ్ళి స్పష్టమైన నీడను ఏర్పరుస్తుంది.",
  "t4.harbour":"అలలు గోడ వెనుక ఓడరేవులోకి విస్తరిస్తాయి. రేవులోని పడవలు ప్రశాంత నీటిలో ఉండేలా ఇంజనీర్లు ద్వారాన్ని, అల నిరోధక గోడలను రూపొందిస్తారు.",
  "t4.cd":"సీడీ గీతలు 1.6 µm దూరంలో ఉంటాయి (డీవీడీవి 0.74 µm). ప్రతి రంగు తన కోణంలో బయటకు వస్తుంది, ఎరుపు అత్యధికంగా, కాబట్టి తెల్లని కాంతి ఇంద్రధనుస్సుగా విడిపోతుంది.",
  "t4.xray":"నానోమీటర్ కంటే తక్కువ దూరంలో ఉన్న పరమాణువుల వరుసలు ఎక్స్-కిరణాలకు గ్రేటింగ్‌లా పనిచేస్తాయి. శాస్త్రవేత్తలు పొరల రూపం, బ్రాగ్ నియమం 2d sin θ = nλ, వాడి పరమాణువుల అమరికను తెలుసుకుంటారు.",
  "q1d":"బోర్డుపై: λ = {lam} {u} తరంగాలు {d} {u} వెడల్పు చీలిక గుండా వెళ్తాయి. చీకటి దిశ n = {n} ఏ కోణంలో ఉంది?",
  "q1g":"బోర్డుపై: గ్రేటింగ్ చీలికల మధ్య {d} {u}, λ = {lam} {u}. క్రమం n = {n} ఏ కోణంలో ఉంది?",
  "q2":"ఒక గ్రేటింగ్‌లో ఒక మి.మీ.కు {N} గీతలు ఉన్నాయి. దానిపై {lam} nm కాంతి నేరుగా పడుతుంది. క్రమం {n} ఏ కోణంలో ఉంది?",
  "q3":"ధ్వని {d} m వెడల్పు గల తలుపు గుండా వెళ్తుంది, మొదటి చీకటి దిశ 30° వద్ద ఉంది. తరంగదైర్ఘ్యం, పౌనఃపున్యం కనుగొనండి (v = 340 m/s).",
  "q4":"ఒక గ్రేటింగ్‌లో ఒక మి.మీ.కు {N} గీతలు ఉన్నాయి. {lam} nm కాంతికి ప్రతి వైపు కనిపించే అత్యధిక క్రమం ఎంత?",
  "a.none":"అటువంటి క్రమం ఏర్పడదు (sin θ విలువ 1 కంటే ఎక్కువ అవుతుంది)","und.u":"ప్రమాణం: {u}",
  "c.dg":"చీలికల దూరం d","c.dd":"చీలిక d","c.order":"క్రమం n = {n}","c.dark":"చీకటి, n = {n}","c.none":"అటువంటి క్రమం లేదు","c.all":"అన్ని దిశల్లో విస్తరణ",
  "c.cmax":"కేంద్ర గరిష్ఠం: 2θ₁ = {w}°",
  "t5":"కేంద్ర గరిష్ఠం వెడల్పు (ఒక చీలిక): మొదటి చీకటి రేఖలు రెండు వైపులా sin θ₁ = λ/a వద్ద ఉంటాయి, కాబట్టి ఇక్కడ కేంద్ర ప్రకాశవంత పట్టీ 2θ₁ = {w}° వ్యాపిస్తుంది. D దూరంలోని తెరపై దాని వెడల్పు 2λD/a, మిగతా ప్రకాశవంత పట్టీలకు రెట్టింపు. చీలిక ఇరుకైతే కేంద్ర గరిష్ఠం వెడల్పవుతుంది.",
  "t5all":"ఇక్కడ λ ({lam} {u}) చీలిక ({d} {u}) కన్నా తక్కువ కాదు, కాబట్టి ఏ చీకటి రేఖా ఏర్పడదు: కేంద్ర గరిష్ఠం చీలిక వెనుక మొత్తం స్థలాన్ని నింపుతుంది.",
  "q5":"{lam} nm తరంగదైర్ఘ్యం గల కాంతి {a} mm వెడల్పు గల ఒంటి చీలిక గుండా వెళ్తుంది. తెర {D} m దూరంలో ఉంది. కేంద్ర ప్రకాశవంత పట్టీ వెడల్పు ఎంత?",
  "s5":"మొదటి కనిష్ఠాలు y = ±λD/a వద్ద ఉంటాయి, కేంద్ర గరిష్ఠం వాటి మధ్య ఉంటుంది",
  "q6":"{a} mm వెడల్పు చీలికతో తెరపై కేంద్ర గరిష్ఠం {w} mm వెడల్పు ఉంది. అదే కాంతి, తెరతో చీలికను {b} mm కి మార్చారు. ఇప్పుడు కేంద్ర గరిష్ఠం వెడల్పు ఎంత?"
 },
 ta:{
   "sw.ex_door":"வகுப்பறையிலிருந்து ஒலி அலைகள் திறந்த கதவு வழியே செல்கின்றன.","sw.ex_harbour":"கடல் அலைகள் துறைமுகச் சுவரில் உள்ள ஒரு இடைவெளியை அடைகின்றன.","sw.ex_cd":"வெண்ணொளி ஒரு CD மீது விழுகிறது, அதன் சிறு தடங்கள் பல மெல்லிய பிளவுகள் போலச் செயல்படுகின்றன.","sw.ex_xray":"எக்ஸ்-கதிர்கள் ஒரு படிகத்தின் வழியே செல்கின்றன, அதன் அணு வரிசைகள் பல மெல்லிய பிளவுகள் போலச் செயல்படுகின்றன.","sw.uw_nm":"nm (நானோமீட்டர்: மீட்டரில் நூறு கோடியில் ஒரு பங்கு)","sw.uw_um":"µm (மைக்ரோமீட்டர்: மீட்டரில் பத்து லட்சத்தில் ஒரு பங்கு)","sw.uw_mm":"mm (மில்லிமீட்டர்)","sw.uw_m":"m (மீட்டர்)","sw.sizeG":"அலைநீளம் (ஒரு அலையின் நீளம்) {lam} {uw}; பிளவுகளுக்கு இடையே {d} {u} இடைவெளி.","sw.sizeS":"அலைநீளம் (ஒரு அலையின் நீளம்) {lam} {uw}; இடைவெளியின் அகலம் {d} {u}.","sw.idea":"அலைகள் ஒரு இடைவெளி வழியே அல்லது ஒரு விளிம்பைச் சுற்றிச் செல்லும்போது <b>பரவுகின்றன</b>: <b>விளிம்பு விளைவு</b>. இடைவெளி சுமார் ஒரு அலைநீள அகலம் இருக்கும்போது அவை மிக அதிகமாகப் பரவுகின்றன.","sw.cmp":"அளவுகளை ஒப்பிடு: {d} ÷ {lam} = <b>{r}</b>.","sw.cmpG":"பிளவுகளுக்கு இடையே {r} அலைநீளங்கள் இடைவெளி.","sw.cmp1":"இடைவெளி ஒரு அலையை விட அகலமானதல்ல, எனவே அலைகள் <b>எல்லாத் திசைகளிலும்</b> பரவுகின்றன.","sw.cmpFew":"இடைவெளி சில அலைகள் அகலமே உள்ளது, எனவே அலைகள் தெளிவாக <b>விசிறி போல விரிகின்றன</b>.","sw.cmpMany":"இடைவெளி பல அலைகள் அகலம், எனவே அலைகள் <b>கிட்டத்தட்ட நேராக</b> செல்கின்றன.","sw.ord1":"பல பிளவுகளுடன், அலைகள் சில திசைகளில் மட்டுமே கூடுகின்றன, அவை <b>வரிசைகள்</b>. இங்கே ஒவ்வொரு பக்கமும் {k} வரிசை பொருந்துகிறது.","sw.ordN":"பல பிளவுகளுடன், அலைகள் சில திசைகளில் மட்டுமே கூடுகின்றன, அவை <b>வரிசைகள்</b>. இங்கே ஒவ்வொரு பக்கமும் {k} வரிசைகள் பொருந்துகின்றன.","sw.gOk":"வரிசை {n} <b>{th}°</b> இல் வெளியேறுகிறது (பலகை கோணத்தைக் கணக்கிடுகிறது).","sw.gNo":"வரிசை {n} இங்கே <b>இல்லை</b>: அதற்கு அலை பக்கவாட்டை விட அதிகமாக வளைய வேண்டும்.","sw.qNo":"அமைதித் திசை எண் {n} இங்கே இல்லை: ஒவ்வொரு பக்கமும் {k} மட்டுமே பொருந்தும்.","sw.qAt":"அமைதி (இருள்) திசை எண் {n} நேர் திசையிலிருந்து <b>{th}°</b> இல் உள்ளது.","sw.x_door":"அதனால்தான் மூலைக்கு அப்பால் உள்ளவரைக் கேட்க முடியும், பார்க்க முடியாது: ஒளி அலைகள் கதவை விட மிகச் சிறியவை.","sw.x_harbour":"அலைகள் சுவருக்குப் பின்னால் துறைமுகத்துக்குள் பரவுகின்றன, எனவே படகுகள் அமைதியாக இருக்கப் பொறியாளர்கள் நுழைவாயிலைத் திட்டமிடுகிறார்கள்.","sw.x_cd":"ஒவ்வொரு நிறத்துக்கும் அதன் சொந்த அலைநீளம் உண்டு, எனவே அது தன் சொந்தக் கோணத்தில் வெளியேறுகிறது: வெண்ணொளி <b>வானவில்லாக</b> பிரிகிறது.","sw.x_xray":"அணுக்கள் எப்படி அமைந்துள்ளன என்று அறிய அறிவியலாளர்கள் இந்தக் கோணங்களைப் படிக்கிறார்கள்.","sw.tryG":"செய்து பார்: பிளவு இடைவெளியைக் குறைத்து, அலைகள் மேலும் பரவுவதைப் பார்.","sw.tryS":"செய்து பார்: இடைவெளியைச் சிறிதாக்கி, அலைகள் மேலும் பரவுவதைப் பார்.",
  "name":"விளிம்பு விளைவு, கீற்றணி",
  "fsub":"d அகல ஒரு பிளவு: இருள் திசைகள் d sin θ = nλ இல் · d இடைவெளிக் கோடுகள் கொண்ட கீற்றணி: ஒளிர் வரிசைகள் d sin θ = nλ இல்",
  "idea":"அலைகள் ஒரு பிளவு வழியே செல்லும்போது அல்லது விளிம்பைச் சுற்றி வளைந்து விரிகின்றன. பிளவின் அகலம் சுமார் ஒரு அலைநீளம் இருந்தால் விரிவு மிக அதிகம். கீற்றணியில் பல சமமான பிளவுகள் உள்ளன: அவற்றின் அலைகள் சில திசைகளில் மட்டுமே கூடுகின்றன; அவையே வரிசைகள்.",
  "p.k":"திறப்புகள் (1 பிளவு அல்லது பல)","p.u":"அலகு","p.lam":"அலைநீளம் λ","p.d":"பிளவு அகலம் அல்லது இடைவெளி d","p.n":"வரிசை n",
  "ex.door":"🚪 வகுப்பறைக் கதவு வழியே ஒலி","ex.harbour":"🌊 துறைமுக வாயில் வழியே கடல் அலைகள்","ex.cd":"💿 குறுந்தட்டில் வானவில் (கீற்றணி)","ex.xray":"🔬 படிகம் வழியே எக்ஸ்-கதிர்கள் (பொது)",
  "v.lam":"அலைநீளம்","v.dd":"பிளவு அகலம்","v.dg":"பிளவுகளின் இடைவெளி","v.th":"கோணம் θ","v.ratio":"d ÷ λ","v.nmax":"ஒவ்வொரு பக்கமும் வரிசைகள்","v.dark":"ஒவ்வொரு பக்கமும் இருள் திசைகள்",
  "t1d":"λ = {lam} {u} அலைகள் {d} {u} அகலப் பிளவு வழியே செல்கின்றன. இருள் திசை n = {n} நேர்க்கோட்டின் இருபுறமும் θ = {th}° இல் உள்ளது.",
  "t1g":"பிளவுகள் {d} {u} இடைவெளி, λ = {lam} {u}: வரிசை n = {n} θ = {th}° இல் வெளியேறுகிறது. ஒவ்வொரு பக்கமும் n = {nmax} வரை வரிசைகள் உள்ளன.",
  "t1none":"இங்கே வரிசை n = {n} இல்லை: n λ ÷ d மதிப்பு 1 ஐ விட அதிகமாகும். d ÷ λ = {ratio} என்பதால் n = {nmax} வரை மட்டுமே வரிசைகள் உள்ளன.",
  "t1all":"பிளவு ({d} {u}) அலைநீளத்தை ({lam} {u}) விட அகலமில்லை, எனவே இருள் திசை இல்லை: அலைகள் எல்லாத் திசைகளிலும் விரிகின்றன.",
  "t2all":"பிளவு சுமார் ஒரு அலைநீளம் அல்லது குறைவு (d ÷ λ = {ratio}): மிக அதிக விரிவு.",
  "t2mid":"d ÷ λ = {ratio}: பிளவு சில அலைநீளங்கள் மட்டுமே அகலம், எனவே அலைகள் தெளிவாக விரிகின்றன (முதல் இருள் சுமார் {th1}° இல்).",
  "t2wide":"d ÷ λ = {ratio}: பிளவு பல அலைநீளங்கள் அகலம், எனவே அலைகள் கிட்டத்தட்ட நேராகச் செல்கின்றன (முதல் இருள் வெறும் {th1}° இல்).",
  "t2g":"கோடுகள் நெருக்கமாக இருந்தால் (சிறிய d) வரிசைகள் பெரிய கோணங்களில் வெளியேறும். இங்கே d ÷ λ = {ratio}, எனவே ஒவ்வொரு பக்கமும் {nmax} வரிசைகள் உள்ளன.",
  "t3":"கேளுங்கள்: மூலையில் நிற்கும் நண்பரின் குரல் கேட்கிறது, ஆனால் அவர் தெரிவதில்லை, ஏன்? (ஒலியின் அலைநீளம் கதவு அளவு, சுமார் ஒரு மீட்டர்; ஒளியினுடையது ஒரு மைக்ரோமீட்டருக்கும் குறைவு.)",
  "t4.door":"கதவின் அகலம் பேச்சு, இசையின் அலைநீளத்துக்கு அருகில் உள்ளது; எனவே ஒலி வளைந்து தாழ்வாரம் முழுவதும் பரவுகிறது. ஒளி நேராகச் சென்று கூர்மையான நிழலை உண்டாக்குகிறது.",
  "t4.harbour":"அலைகள் சுவருக்குப் பின்னால் துறைமுகத்துக்குள் விரிகின்றன. கப்பல்துறையில் படகுகள் அமைதியான நீரில் இருக்கும்படி பொறியாளர்கள் வாயிலையும் அலைதடுப்புச் சுவர்களையும் அமைக்கின்றனர்.",
  "t4.cd":"குறுந்தட்டின் தடங்கள் 1.6 µm இடைவெளியில் உள்ளன (டிவிடியில் 0.74 µm). ஒவ்வொரு நிறமும் தன் கோணத்தில் வெளியேறுகிறது, சிவப்பு மிக அதிகமாக; எனவே வெள்ளை ஒளி வானவில்லாகப் பிரிகிறது.",
  "t4.xray":"நானோமீட்டரை விடக் குறைந்த இடைவெளியில் உள்ள அணு வரிசைகள் எக்ஸ்-கதிர்களுக்குக் கீற்றணி போலச் செயல்படுகின்றன. அறிவியலாளர்கள் அடுக்கு வடிவமான பிராக் விதி 2d sin θ = nλ ஐப் பயன்படுத்தி அணுக்களின் அமைப்பைக் கண்டறிகின்றனர்.",
  "q1d":"பலகையில்: λ = {lam} {u} அலைகள் {d} {u} அகலப் பிளவு வழியே செல்கின்றன. இருள் திசை n = {n} எந்தக் கோணத்தில் உள்ளது?",
  "q1g":"பலகையில்: கீற்றணியின் பிளவுகள் {d} {u} இடைவெளி, λ = {lam} {u}. வரிசை n = {n} எந்தக் கோணத்தில் உள்ளது?",
  "q2":"ஒரு கீற்றணியில் ஒரு மி.மீ.க்கு {N} கோடுகள் உள்ளன. அதன் மீது {lam} nm ஒளி நேராக விழுகிறது. வரிசை {n} எந்தக் கோணத்தில் உள்ளது?",
  "q3":"ஒலி {d} m அகலக் கதவு வழியே செல்கிறது; முதல் இருள் திசை 30° இல் உள்ளது. அலைநீளத்தையும் அதிர்வெண்ணையும் காண்க (v = 340 m/s).",
  "q4":"ஒரு கீற்றணியில் ஒரு மி.மீ.க்கு {N} கோடுகள் உள்ளன. {lam} nm ஒளிக்கு ஒவ்வொரு பக்கமும் தெரியும் மிக உயர்ந்த வரிசை எது?",
  "a.none":"அந்த வரிசை இல்லை (sin θ மதிப்பு 1 ஐ விட அதிகமாகும்)","und.u":"அலகு: {u}",
  "c.dg":"பிளவு இடைவெளி d","c.dd":"பிளவு d","c.order":"வரிசை n = {n}","c.dark":"இருள், n = {n}","c.none":"அந்த வரிசை இல்லை","c.all":"எல்லாத் திசையிலும் விரிவு",
  "c.cmax":"மைய பெருமம்: 2θ₁ = {w}°",
  "t5":"மைய பெருமத்தின் அகலம் (ஒரு பிளவு): முதல் இருள் கோடுகள் இருபுறமும் sin θ₁ = λ/a இல் உள்ளன; எனவே இங்கு மைய ஒளிர் பட்டை 2θ₁ = {w}° பரவியுள்ளது. D தொலைவுத் திரையில் அதன் அகலம் 2λD/a, மற்ற ஒளிர் பட்டைகளைவிட இருமடங்கு. பிளவு குறுகினால் மைய பெருமம் அகலமாகும்.",
  "t5all":"இங்கு λ ({lam} {u}) பிளவை ({d} {u}) விடக் குறைவல்ல; எனவே இருள் கோடே இல்லை: மைய பெருமம் பிளவுக்குப் பின்னால் முழு இடத்தையும் நிரப்புகிறது.",
  "q5":"{lam} nm அலைநீள ஒளி {a} mm அகலமுள்ள ஒற்றைப் பிளவு வழியே செல்கிறது. திரை {D} m தொலைவில் உள்ளது. மைய ஒளிர் பட்டையின் அகலம் என்ன?",
  "s5":"முதல் சிறுமங்கள் y = ±λD/a இல் உள்ளன, மைய பெருமம் அவற்றுக்கு இடையே உள்ளது",
  "q6":"{a} mm அகலப் பிளவால் திரையில் மைய பெருமம் {w} mm அகலம். அதே ஒளியும் திரையும் வைத்து பிளவு {b} mm ஆக மாற்றப்பட்டது. இப்போது மைய பெருமத்தின் அகலம் என்ன?"
 },
 kn:{
   "sw.ex_door":"ತರಗತಿಯಿಂದ ಧ್ವನಿ ಅಲೆಗಳು ತೆರೆದ ಬಾಗಿಲಿನ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತವೆ.","sw.ex_harbour":"ಸಮುದ್ರದ ಅಲೆಗಳು ಬಂದರಿನ ಗೋಡೆಯ ಒಂದು ತೆರಪನ್ನು ತಲುಪುತ್ತವೆ.","sw.ex_cd":"ಬಿಳಿ ಬೆಳಕು ಒಂದು CD ಮೇಲೆ ಬೀಳುತ್ತದೆ, ಅದರ ಸಣ್ಣ ಗೆರೆಗಳು ಅನೇಕ ತೆಳು ಸೀಳುಗಳಂತೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.","sw.ex_xray":"ಎಕ್ಸ್-ಕಿರಣಗಳು ಒಂದು ಹರಳಿನ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತವೆ, ಅದರ ಪರಮಾಣುಗಳ ಸಾಲುಗಳು ಅನೇಕ ತೆಳು ಸೀಳುಗಳಂತೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.","sw.uw_nm":"nm (ನ್ಯಾನೋಮೀಟರ್: ಮೀಟರ್‌ನ ನೂರು ಕೋಟಿಯ ಒಂದು ಭಾಗ)","sw.uw_um":"µm (ಮೈಕ್ರೋಮೀಟರ್: ಮೀಟರ್‌ನ ಹತ್ತು ಲಕ್ಷದ ಒಂದು ಭಾಗ)","sw.uw_mm":"mm (ಮಿಲಿಮೀಟರ್)","sw.uw_m":"m (ಮೀಟರ್)","sw.sizeG":"ತರಂಗಾಂತರ (ಒಂದು ಅಲೆಯ ಉದ್ದ) {lam} {uw}; ಸೀಳುಗಳ ನಡುವಿನ ಅಂತರ {d} {u}.","sw.sizeS":"ತರಂಗಾಂತರ (ಒಂದು ಅಲೆಯ ಉದ್ದ) {lam} {uw}; ತೆರಪಿನ ಅಗಲ {d} {u}.","sw.idea":"ಅಲೆಗಳು ಒಂದು ತೆರಪಿನ ಮೂಲಕ ಅಥವಾ ಅಂಚಿನ ಸುತ್ತ ಹೋದಾಗ <b>ಹರಡುತ್ತವೆ</b>: <b>ವಿವರ್ತನೆ</b>. ತೆರಪಿನ ಅಗಲ ಸುಮಾರು ಒಂದು ತರಂಗಾಂತರ ಇದ್ದಾಗ ಅವು ಅತಿ ಹೆಚ್ಚು ಹರಡುತ್ತವೆ.","sw.cmp":"ಗಾತ್ರಗಳನ್ನು ಹೋಲಿಸು: {d} ÷ {lam} = <b>{r}</b>.","sw.cmpG":"ಸೀಳುಗಳ ನಡುವಿನ ಅಂತರ {r} ತರಂಗಾಂತರಗಳು.","sw.cmp1":"ತೆರಪು ಒಂದು ಅಲೆಗಿಂತ ಅಗಲವಿಲ್ಲ, ಆದ್ದರಿಂದ ಅಲೆಗಳು <b>ಎಲ್ಲಾ ದಿಕ್ಕುಗಳಲ್ಲಿ</b> ಹರಡುತ್ತವೆ.","sw.cmpFew":"ತೆರಪು ಕೆಲವೇ ಅಲೆಗಳಷ್ಟು ಅಗಲ, ಆದ್ದರಿಂದ ಅಲೆಗಳು ಸ್ಪಷ್ಟವಾಗಿ <b>ಬೀಸಣಿಗೆಯಂತೆ ಹರಡುತ್ತವೆ</b>.","sw.cmpMany":"ತೆರಪು ಅನೇಕ ಅಲೆಗಳಷ್ಟು ಅಗಲ, ಆದ್ದರಿಂದ ಅಲೆಗಳು <b>ಬಹುತೇಕ ನೇರವಾಗಿ</b> ಹಾದುಹೋಗುತ್ತವೆ.","sw.ord1":"ಅನೇಕ ಸೀಳುಗಳೊಂದಿಗೆ, ಅಲೆಗಳು ಕೆಲವು ದಿಕ್ಕುಗಳಲ್ಲಿ ಮಾತ್ರ ಕೂಡುತ್ತವೆ, ಅವೇ <b>ಕ್ರಮಗಳು</b>. ಇಲ್ಲಿ ಪ್ರತಿ ಬದಿಗೆ {k} ಕ್ರಮ ಹಿಡಿಸುತ್ತದೆ.","sw.ordN":"ಅನೇಕ ಸೀಳುಗಳೊಂದಿಗೆ, ಅಲೆಗಳು ಕೆಲವು ದಿಕ್ಕುಗಳಲ್ಲಿ ಮಾತ್ರ ಕೂಡುತ್ತವೆ, ಅವೇ <b>ಕ್ರಮಗಳು</b>. ಇಲ್ಲಿ ಪ್ರತಿ ಬದಿಗೆ {k} ಕ್ರಮಗಳು ಹಿಡಿಸುತ್ತವೆ.","sw.gOk":"ಕ್ರಮ {n} <b>{th}°</b> ನಲ್ಲಿ ಹೊರಡುತ್ತದೆ (ಫಲಕ ಕೋನವನ್ನು ಲೆಕ್ಕ ಹಾಕುತ್ತದೆ).","sw.gNo":"ಕ್ರಮ {n} ಇಲ್ಲಿ <b>ಇಲ್ಲ</b>: ಅದಕ್ಕೆ ಅಲೆ ಪಕ್ಕಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾಗಬೇಕಾಗುತ್ತದೆ.","sw.qNo":"ಶಾಂತ ದಿಕ್ಕು ಸಂಖ್ಯೆ {n} ಇಲ್ಲಿ ಇಲ್ಲ: ಪ್ರತಿ ಬದಿಗೆ {k} ಮಾತ್ರ ಹಿಡಿಸುತ್ತವೆ.","sw.qAt":"ಶಾಂತ (ಅದೀಪ್ತ) ದಿಕ್ಕು ಸಂಖ್ಯೆ {n} ನೇರ ದಿಕ್ಕಿನಿಂದ <b>{th}°</b> ನಲ್ಲಿದೆ.","sw.x_door":"ಅದಕ್ಕೇ ಮೂಲೆಯ ಆಚೆ ಇರುವವರನ್ನು ನೀನು ಕೇಳಬಲ್ಲೆ, ಆದರೆ ನೋಡಲಾರೆ: ಬೆಳಕಿನ ಅಲೆಗಳು ಬಾಗಿಲಿಗಿಂತ ತುಂಬಾ ಚಿಕ್ಕವು.","sw.x_harbour":"ಅಲೆಗಳು ಗೋಡೆಯ ಹಿಂದೆ ಬಂದರಿನೊಳಗೆ ಹರಡುತ್ತವೆ, ಆದ್ದರಿಂದ ದೋಣಿಗಳು ಶಾಂತವಾಗಿರುವಂತೆ ಎಂಜಿನಿಯರ್‌ಗಳು ಪ್ರವೇಶದ್ವಾರವನ್ನು ಯೋಜಿಸುತ್ತಾರೆ.","sw.x_cd":"ಪ್ರತಿ ಬಣ್ಣಕ್ಕೂ ತನ್ನದೇ ತರಂಗಾಂತರವಿದೆ, ಆದ್ದರಿಂದ ಅದು ತನ್ನದೇ ಕೋನದಲ್ಲಿ ಹೊರಡುತ್ತದೆ: ಬಿಳಿ ಬೆಳಕು <b>ಕಾಮನಬಿಲ್ಲಾಗಿ</b> ಒಡೆಯುತ್ತದೆ.","sw.x_xray":"ಪರಮಾಣುಗಳು ಹೇಗೆ ಜೋಡಣೆಯಾಗಿವೆ ಎಂದು ತಿಳಿಯಲು ವಿಜ್ಞಾನಿಗಳು ಈ ಕೋನಗಳನ್ನು ಓದುತ್ತಾರೆ.","sw.tryG":"ಮಾಡಿ ನೋಡು: ಸೀಳುಗಳ ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ಅಲೆಗಳು ಇನ್ನಷ್ಟು ಹರಡುವುದನ್ನು ನೋಡು.","sw.tryS":"ಮಾಡಿ ನೋಡು: ತೆರಪನ್ನು ಚಿಕ್ಕದು ಮಾಡಿ, ಅಲೆಗಳು ಇನ್ನಷ್ಟು ಹರಡುವುದನ್ನು ನೋಡು.",
  "name":"ವಿವರ್ತನೆ ಮತ್ತು ಗ್ರೇಟಿಂಗ್",
  "fsub":"d ಅಗಲದ ಒಂದು ಸೀಳು: ಅದೀಪ್ತ ದಿಕ್ಕುಗಳು d sin θ = nλ ನಲ್ಲಿ · d ಅಂತರದ ಗೆರೆಗಳ ಗ್ರೇಟಿಂಗ್: ದೀಪ್ತ ಕ್ರಮಗಳು d sin θ = nλ ನಲ್ಲಿ",
  "idea":"ತರಂಗಗಳು ಸೀಳಿನ ಮೂಲಕ ಹಾದುಹೋಗುವಾಗ ಅಥವಾ ಅಂಚಿನ ಸುತ್ತ ಬಾಗಿ ಹರಡುತ್ತವೆ. ಸೀಳಿನ ಅಗಲ ಸುಮಾರು ಒಂದು ತರಂಗದೂರ ಇದ್ದಾಗ ಹರಡುವಿಕೆ ಅತಿ ಹೆಚ್ಚು. ಗ್ರೇಟಿಂಗ್‌ನಲ್ಲಿ ಅನೇಕ ಸಮಾನ ಸೀಳುಗಳಿವೆ: ಅವುಗಳ ತರಂಗಗಳು ಕೆಲವು ದಿಕ್ಕುಗಳಲ್ಲಿ ಮಾತ್ರ ಕೂಡುತ್ತವೆ; ಅವೇ ಕ್ರಮಗಳು.",
  "p.k":"ರಂಧ್ರಗಳು (1 ಸೀಳು ಅಥವಾ ಅನೇಕ)","p.u":"ಏಕಮಾನ","p.lam":"ತರಂಗದೂರ λ","p.d":"ಸೀಳಿನ ಅಗಲ ಅಥವಾ ಅಂತರ d","p.n":"ಕ್ರಮ n",
  "ex.door":"🚪 ತರಗತಿಯ ಬಾಗಿಲಿನ ಮೂಲಕ ಧ್ವನಿ","ex.harbour":"🌊 ಬಂದರಿನ ಬಾಯಿಯ ಮೂಲಕ ಸಮುದ್ರದ ಅಲೆಗಳು","ex.cd":"💿 ಸಿಡಿ ಮೇಲೆ ಕಾಮನಬಿಲ್ಲು (ಗ್ರೇಟಿಂಗ್)","ex.xray":"🔬 ಹರಳಿನ ಮೂಲಕ ಎಕ್ಸ್-ಕಿರಣಗಳು (ಸಾಮಾನ್ಯ)",
  "v.lam":"ತರಂಗದೂರ","v.dd":"ಸೀಳಿನ ಅಗಲ","v.dg":"ಸೀಳುಗಳ ಅಂತರ","v.th":"ಕೋನ θ","v.ratio":"d ÷ λ","v.nmax":"ಪ್ರತಿ ಬದಿಯ ಕ್ರಮಗಳು","v.dark":"ಪ್ರತಿ ಬದಿಯ ಅದೀಪ್ತ ದಿಕ್ಕುಗಳು",
  "t1d":"λ = {lam} {u} ತರಂಗಗಳು {d} {u} ಅಗಲದ ಸೀಳಿನ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತವೆ. ಅದೀಪ್ತ ದಿಕ್ಕು n = {n} ನೇರ ರೇಖೆಯ ಎರಡೂ ಬದಿಯಲ್ಲಿ θ = {th}° ನಲ್ಲಿದೆ.",
  "t1g":"ಸೀಳುಗಳ ಅಂತರ {d} {u}, λ = {lam} {u}: ಕ್ರಮ n = {n} θ = {th}° ನಲ್ಲಿ ಹೊರಬರುತ್ತದೆ. ಪ್ರತಿ ಬದಿಯಲ್ಲಿ n = {nmax} ವರೆಗೆ ಕ್ರಮಗಳಿವೆ.",
  "t1none":"ಇಲ್ಲಿ ಕ್ರಮ n = {n} ಇಲ್ಲ: n λ ÷ d ಬೆಲೆ 1 ಕ್ಕಿಂತ ಹೆಚ್ಚಾಗುತ್ತದೆ. d ÷ λ = {ratio} ಆದ್ದರಿಂದ n = {nmax} ವರೆಗೆ ಮಾತ್ರ ಕ್ರಮಗಳಿವೆ.",
  "t1all":"ಸೀಳು ({d} {u}) ತರಂಗದೂರಕ್ಕಿಂತ ({lam} {u}) ಅಗಲವಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದೀಪ್ತ ದಿಕ್ಕು ಇಲ್ಲ: ತರಂಗಗಳು ಎಲ್ಲ ದಿಕ್ಕುಗಳಲ್ಲೂ ಹರಡುತ್ತವೆ.",
  "t2all":"ಸೀಳು ಸುಮಾರು ಒಂದು ತರಂಗದೂರ ಅಥವಾ ಕಡಿಮೆ (d ÷ λ = {ratio}): ಅತಿ ಹೆಚ್ಚು ಹರಡುವಿಕೆ.",
  "t2mid":"d ÷ λ = {ratio}: ಸೀಳು ಕೆಲವೇ ತರಂಗದೂರಗಳಷ್ಟು ಅಗಲ, ಆದ್ದರಿಂದ ತರಂಗಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಹರಡುತ್ತವೆ (ಮೊದಲ ಅದೀಪ್ತ ಸುಮಾರು {th1}° ನಲ್ಲಿ).",
  "t2wide":"d ÷ λ = {ratio}: ಸೀಳು ಅನೇಕ ತರಂಗದೂರಗಳಷ್ಟು ಅಗಲ, ಆದ್ದರಿಂದ ತರಂಗಗಳು ಬಹುತೇಕ ನೇರವಾಗಿ ಹೋಗುತ್ತವೆ (ಮೊದಲ ಅದೀಪ್ತ ಕೇವಲ {th1}° ನಲ್ಲಿ).",
  "t2g":"ಗೆರೆಗಳು ಹತ್ತಿರವಿದ್ದರೆ (ಚಿಕ್ಕ d) ಕ್ರಮಗಳು ದೊಡ್ಡ ಕೋನಗಳಲ್ಲಿ ಹೊರಬರುತ್ತವೆ. ಇಲ್ಲಿ d ÷ λ = {ratio}, ಆದ್ದರಿಂದ ಪ್ರತಿ ಬದಿಯಲ್ಲಿ {nmax} ಕ್ರಮಗಳಿವೆ.",
  "t3":"ಕೇಳಿ: ಮೂಲೆಯ ಹಿಂದಿನ ಸ್ನೇಹಿತನ ಧ್ವನಿ ಕೇಳುತ್ತದೆ ಆದರೆ ಅವನು ಕಾಣುವುದಿಲ್ಲ, ಏಕೆ? (ಧ್ವನಿಯ ತರಂಗದೂರ ಬಾಗಿಲಿನಷ್ಟು, ಸುಮಾರು ಒಂದು ಮೀಟರ್; ಬೆಳಕಿನದು ಒಂದು ಮೈಕ್ರೋಮೀಟರ್‌ಗಿಂತ ಕಡಿಮೆ.)",
  "t4.door":"ಬಾಗಿಲಿನ ಅಗಲ ಮಾತು ಮತ್ತು ಸಂಗೀತದ ತರಂಗದೂರಕ್ಕೆ ಹತ್ತಿರ, ಆದ್ದರಿಂದ ಧ್ವನಿ ಬಾಗಿ ಹಜಾರವನ್ನು ತುಂಬುತ್ತದೆ. ಬೆಳಕು ನೇರವಾಗಿ ಹೋಗಿ ಸ್ಪಷ್ಟ ನೆರಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.",
  "t4.harbour":"ಅಲೆಗಳು ಗೋಡೆಯ ಹಿಂದೆ ಬಂದರಿನೊಳಗೆ ಹರಡುತ್ತವೆ. ಜೆಟ್ಟಿಯ ದೋಣಿಗಳು ಶಾಂತ ನೀರಿನಲ್ಲಿರುವಂತೆ ಎಂಜಿನಿಯರ್‌ಗಳು ಬಾಯಿ ಮತ್ತು ಅಲೆತಡೆ ಗೋಡೆಗಳನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸುತ್ತಾರೆ.",
  "t4.cd":"ಸಿಡಿಯ ಹಾದಿಗಳು 1.6 µm ಅಂತರದಲ್ಲಿವೆ (ಡಿವಿಡಿಯದು 0.74 µm). ಪ್ರತಿ ಬಣ್ಣ ತನ್ನದೇ ಕೋನದಲ್ಲಿ ಹೊರಬರುತ್ತದೆ, ಕೆಂಪು ಅತಿ ಹೆಚ್ಚು; ಆದ್ದರಿಂದ ಬಿಳಿ ಬೆಳಕು ಕಾಮನಬಿಲ್ಲಾಗಿ ಒಡೆಯುತ್ತದೆ.",
  "t4.xray":"ನ್ಯಾನೋಮೀಟರ್‌ಗಿಂತ ಕಡಿಮೆ ಅಂತರದ ಪರಮಾಣು ಸಾಲುಗಳು ಎಕ್ಸ್-ಕಿರಣಗಳಿಗೆ ಗ್ರೇಟಿಂಗ್‌ನಂತೆ ವರ್ತಿಸುತ್ತವೆ. ವಿಜ್ಞಾನಿಗಳು ಪದರಗಳ ರೂಪವಾದ ಬ್ರ್ಯಾಗ್ ನಿಯಮ 2d sin θ = nλ ಬಳಸಿ ಪರಮಾಣುಗಳ ಜೋಡಣೆಯನ್ನು ಕಂಡುಹಿಡಿಯುತ್ತಾರೆ.",
  "q1d":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: λ = {lam} {u} ತರಂಗಗಳು {d} {u} ಅಗಲದ ಸೀಳಿನ ಮೂಲಕ ಹೋಗುತ್ತವೆ. ಅದೀಪ್ತ ದಿಕ್ಕು n = {n} ಯಾವ ಕೋನದಲ್ಲಿದೆ?",
  "q1g":"ಬೋರ್ಡ್‌ನಲ್ಲಿ: ಗ್ರೇಟಿಂಗ್ ಸೀಳುಗಳ ಅಂತರ {d} {u}, λ = {lam} {u}. ಕ್ರಮ n = {n} ಯಾವ ಕೋನದಲ್ಲಿದೆ?",
  "q2":"ಒಂದು ಗ್ರೇಟಿಂಗ್‌ನಲ್ಲಿ ಪ್ರತಿ ಮಿ.ಮೀ.ಗೆ {N} ಗೆರೆಗಳಿವೆ. ಅದರ ಮೇಲೆ {lam} nm ಬೆಳಕು ನೇರವಾಗಿ ಬೀಳುತ್ತದೆ. ಕ್ರಮ {n} ಯಾವ ಕೋನದಲ್ಲಿದೆ?",
  "q3":"ಧ್ವನಿ {d} m ಅಗಲದ ಬಾಗಿಲಿನ ಮೂಲಕ ಹೋಗುತ್ತದೆ, ಮೊದಲ ಅದೀಪ್ತ ದಿಕ್ಕು 30° ನಲ್ಲಿದೆ. ತರಂಗದೂರ ಮತ್ತು ಆವೃತ್ತಿ ಕಂಡುಹಿಡಿಯಿರಿ (v = 340 m/s).",
  "q4":"ಒಂದು ಗ್ರೇಟಿಂಗ್‌ನಲ್ಲಿ ಪ್ರತಿ ಮಿ.ಮೀ.ಗೆ {N} ಗೆರೆಗಳಿವೆ. {lam} nm ಬೆಳಕಿಗೆ ಪ್ರತಿ ಬದಿಯಲ್ಲಿ ಕಾಣುವ ಅತಿ ಹೆಚ್ಚಿನ ಕ್ರಮ ಯಾವುದು?",
  "a.none":"ಅಂತಹ ಕ್ರಮ ಇಲ್ಲ (sin θ ಬೆಲೆ 1 ಕ್ಕಿಂತ ಹೆಚ್ಚಾಗುತ್ತದೆ)","und.u":"ಏಕಮಾನ: {u}",
  "c.dg":"ಸೀಳುಗಳ ಅಂತರ d","c.dd":"ಸೀಳು d","c.order":"ಕ್ರಮ n = {n}","c.dark":"ಅದೀಪ್ತ, n = {n}","c.none":"ಅಂತಹ ಕ್ರಮ ಇಲ್ಲ","c.all":"ಎಲ್ಲ ದಿಕ್ಕಿನಲ್ಲೂ ಹರಡುವಿಕೆ",
  "c.cmax":"ಕೇಂದ್ರ ಗರಿಷ್ಠ: 2θ₁ = {w}°",
  "t5":"ಕೇಂದ್ರ ಗರಿಷ್ಠದ ಅಗಲ (ಒಂದು ಸೀಳು): ಮೊದಲ ಕಪ್ಪು ರೇಖೆಗಳು ಎರಡೂ ಬದಿಗೆ sin θ₁ = λ/a ನಲ್ಲಿವೆ; ಆದ್ದರಿಂದ ಇಲ್ಲಿ ಕೇಂದ್ರ ಪ್ರಕಾಶಮಾನ ಪಟ್ಟಿ 2θ₁ = {w}° ಹರಡಿದೆ. D ದೂರದ ಪರದೆಯ ಮೇಲೆ ಅದರ ಅಗಲ 2λD/a, ಇತರ ಪ್ರಕಾಶಮಾನ ಪಟ್ಟಿಗಳ ಎರಡರಷ್ಟು. ಸೀಳು ಕಿರಿದಾದಷ್ಟೂ ಕೇಂದ್ರ ಗರಿಷ್ಠ ಅಗಲವಾಗುತ್ತದೆ.",
  "t5all":"ಇಲ್ಲಿ λ ({lam} {u}) ಸೀಳಿಗಿಂತ ({d} {u}) ಕಡಿಮೆಯಿಲ್ಲ; ಆದ್ದರಿಂದ ಯಾವ ಕಪ್ಪು ರೇಖೆಯೂ ಇಲ್ಲ: ಕೇಂದ್ರ ಗರಿಷ್ಠ ಸೀಳಿನ ಹಿಂದಿನ ಇಡೀ ಜಾಗವನ್ನು ತುಂಬುತ್ತದೆ.",
  "q5":"{lam} nm ತರಂಗದೂರದ ಬೆಳಕು {a} mm ಅಗಲದ ಏಕ ಸೀಳಿನ ಮೂಲಕ ಹಾದುಹೋಗುತ್ತದೆ. ಪರದೆ {D} m ದೂರದಲ್ಲಿದೆ. ಕೇಂದ್ರ ಪ್ರಕಾಶಮಾನ ಪಟ್ಟಿಯ ಅಗಲ ಎಷ್ಟು?",
  "s5":"ಮೊದಲ ಕನಿಷ್ಠಗಳು y = ±λD/a ನಲ್ಲಿವೆ, ಕೇಂದ್ರ ಗರಿಷ್ಠ ಅವುಗಳ ನಡುವೆ ಇದೆ",
  "q6":"{a} mm ಅಗಲದ ಸೀಳಿನಿಂದ ಪರದೆಯ ಮೇಲೆ ಕೇಂದ್ರ ಗರಿಷ್ಠ {w} mm ಅಗಲವಿದೆ. ಅದೇ ಬೆಳಕು, ಪರದೆ ಇಟ್ಟು ಸೀಳನ್ನು {b} mm ಗೆ ಬದಲಿಸಲಾಗಿದೆ. ಈಗ ಕೇಂದ್ರ ಗರಿಷ್ಠದ ಅಗಲ ಎಷ್ಟು?"
 }
},
kw:{
  en:{law:["central maximum","single slit","width of central","diffraction","diffract","grating","spreading","bends round","bends around","lines per mm"],
    ex:{door:["door","doorway","corridor","classroom","round a corner","around the corner"],harbour:["harbour","harbor","sea wave","breakwater","port entrance"],cd:["cd","dvd","rainbow","cd tracks"],xray:["x-ray","xray","crystal","atoms"]},
    param:{lam:["wavelength"],d:["gap","spacing","width"],n:["order"]},db:["diffraction","grating"],
    lamw:["wavelength","λ","lambda","light of","waves of"],grat:["grating","lines per","tracks","rows of atoms"]},
  es:{law:["máximo central","rendija simple","difracción","difracta","red de difracción","rejilla","se abren","líneas por mm"],
    ex:{door:["puerta","pasillo","aula","esquina"],harbour:["puerto","bocana","olas del mar","rompeolas"],cd:["cd","dvd","arcoíris","pistas"],xray:["rayos x","cristal","átomos"]},
    param:{lam:["longitud de onda"],d:["abertura"],n:["orden"]},db:["difracción","red de difracción"],
    lamw:["longitud de onda","luz de","ondas de"],grat:["red de difracción","rejilla","líneas por","pistas","filas de átomos"]},
  hi:{law:["केंद्रीय उच्चिष्ठ","एकल झिरी","विवर्तन","ग्रेटिंग","कोटि","मुड़कर फैल"],
    ex:{door:["दरवाज़","दरवाज","गलियार","कक्षा"],harbour:["बंदरगाह","समुद्री लहर","समुद्र की लहर","तरंग-रोधी"],cd:["सीडी","डीवीडी","इंद्रधनुष","पटरियाँ"],xray:["एक्स-किरण","एक्स किरण","क्रिस्टल","परमाणु"]},
    param:{lam:["तरंगदैर्ध्य"],d:["झिरी चौड़ाई"],n:["कोटि"]},db:["विवर्तन","ग्रेटिंग"],
    lamw:["तरंगदैर्ध्य","प्रकाश"],grat:["ग्रेटिंग","पटरियाँ","रेखाएँ"]},
  te:{law:["కేంద్ర గరిష్ఠ","ఒంటి చీలిక","వివర్తన","గ్రేటింగ్","క్రమం","వంగి విస్తర"],
    ex:{door:["తలుపు","వరండా","తరగతి గది"],harbour:["ఓడరేవు","సముద్ర అల","అల నిరోధక"],cd:["సీడీ","డీవీడీ","ఇంద్రధనుస్సు","గీతలు"],xray:["ఎక్స్-కిరణ","ఎక్స్ కిరణ","స్ఫటిక","పరమాణువుల వరుస"]},
    param:{lam:["తరంగదైర్ఘ్య"],d:["చీలిక వెడల్పు"],n:["క్రమం"]},db:["వివర్తన","గ్రేటింగ్"],
    lamw:["తరంగదైర్ఘ్య","కాంతి"],grat:["గ్రేటింగ్","గీతలు","పరమాణువుల వరుస"]},
  ta:{law:["மைய பெரும","ஒற்றைப் பிளவு","விளிம்பு விளைவு","கீற்றணி","வளைந்து விரி"],
    ex:{door:["கதவு","தாழ்வார","வகுப்பறை"],harbour:["துறைமுக","கடல் அலை","அலைதடுப்பு"],cd:["குறுந்தட்டு","சிடி","டிவிடி","வானவில்"],xray:["எக்ஸ்-கதிர்","எக்ஸ் கதிர்","படிக","அணு வரிசை"]},
    param:{lam:["அலைநீள"],d:["பிளவு அகல"],n:["வரிசை"]},db:["விளிம்பு விளைவு","கீற்றணி"],
    lamw:["அலைநீள","ஒளி"],grat:["கீற்றணி","தடங்கள்","அணு வரிசை"]},
  kn:{law:["ಕೇಂದ್ರ ಗರಿಷ್ಠ","ಏಕ ಸೀಳು","ವಿವರ್ತನ","ಗ್ರೇಟಿಂಗ್","ಬಾಗಿ ಹರಡ"],
    ex:{door:["ಬಾಗಿಲ","ಹಜಾರ","ತರಗತಿ"],harbour:["ಬಂದರ","ಸಮುದ್ರದ ಅಲೆ","ಅಲೆತಡೆ"],cd:["ಸಿಡಿ","ಡಿವಿಡಿ","ಕಾಮನಬಿಲ್ಲ","ಹಾದಿಗಳು"],xray:["ಎಕ್ಸ್-ಕಿರಣ","ಎಕ್ಸ್ ಕಿರಣ","ಹರಳ","ಪರಮಾಣು ಸಾಲು"]},
    param:{lam:["ತರಂಗದೂರ"],d:["ಸೀಳಿನ ಅಗಲ"],n:["ಕ್ರಮ"]},db:["ವಿವರ್ತನ","ಗ್ರೇಟಿಂಗ್"],
    lamw:["ತರಂಗದೂರ","ಬೆಳಕು"],grat:["ಗ್ರೇಟಿಂಗ್","ಗೆರೆಗಳು","ಪರಮಾಣು ಸಾಲು"]}
}
});
})(window.TB);
