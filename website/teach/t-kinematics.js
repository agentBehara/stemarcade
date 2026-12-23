// Motion Graphs & Equations of Motion — STEM Arcade Teacher Board topic. One file = one topic: scene, numbers, talk points, problems, prompt
// parsing and every string in 6 languages. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,RAD,CF,THEME,arrow,label,rr,sky,readout,person,pick,rint,exName,exT}=TB;
const ID='kinematics', tx=TB.tr(ID);   // tx('key') → this topic's string in the board's language (falls back to English, then to the shared strings)
// velocity and displacement after time τ; a braking object (u > 0, a < 0) stops and stays stopped
const mot=(p,tau)=>{ const te=(p.a<0&&p.u>0)?Math.min(tau,-p.u/p.a):tau; return [p.u+p.a*te,p.u*te+0.5*p.a*te*te]; };
const ACC=/(-?\d+(?:\.\d+)?)\s*(?:m\s*\/\s*s\s*(?:²|\^\s*2|2(?!\d)|\/\s*s)|मी\/से²|మీ\/సె²|மீ\/வி²|ಮೀ\/ಸೆ²)/i;
const SEC=/(\d+(?:\.\d+)?)\s*(?:s|sec|secs|seconds?|segundos?|सेकंड|सेकेंड|సెకన్ల|సెకను|సెకండ్ల|సెకండు|వినాడి|வினாடி|நொடி|ಸೆಕೆಂಡ)(?![a-z])/gi;
// one live graph: faint full line, bold line up to τ, a dot at τ, the final value always shown
function graph(c,x,y,w,h,f,T,tau,col,title,yl,endTxt){
  const N=48, pts=[]; let lo=0, hi=0; for(let i=0;i<=N;i++){ const v=f(T*i/N); pts.push(v); lo=Math.min(lo,v); hi=Math.max(hi,v); } if(hi-lo<1e-9) hi=lo+1;
  const X=tt=>x+44+(w-60)*tt/T, Y=v=>y+h-28-(h-58)*(v-lo)/(hi-lo);
  c.fillStyle=THEME.panel; rr(c,x,y,w,h,12); c.fill();
  c.strokeStyle=THEME.muted; c.lineWidth=2; c.beginPath(); c.moveTo(X(0),y+26); c.lineTo(X(0),y+h-28); c.lineTo(x+w-12,y+h-28); c.stroke();
  if(lo<0){ c.setLineDash([4,4]); c.beginPath(); c.moveTo(X(0),Y(0)); c.lineTo(x+w-12,Y(0)); c.stroke(); c.setLineDash([]); }
  c.strokeStyle=col; c.globalAlpha=0.3; c.lineWidth=3; c.beginPath(); pts.forEach((v,i)=>{ i?c.lineTo(X(T*i/N),Y(v)):c.moveTo(X(0),Y(v)); }); c.stroke(); c.globalAlpha=1;
  c.lineWidth=4; c.beginPath(); for(let i=0;i<=N;i++){ const tt=Math.min(T*i/N,tau); i?c.lineTo(X(tt),Y(f(tt))):c.moveTo(X(0),Y(f(0))); if(T*i/N>=tau) break; } c.stroke();
  c.fillStyle=col; c.beginPath(); c.arc(X(tau),Y(f(tau)),6,0,7); c.fill();
  c.save(); c.font='800 13px '+CF; c.fillStyle=THEME.muted; c.textAlign='left'; c.textBaseline='middle'; c.fillText(yl,x+8,y+16); c.textAlign='right'; c.fillText('t (s)',x+w-10,y+h-12); c.restore();
  label(c,title,x+w/2,y+16,THEME.ink,14); label(c,endTxt,Math.min(X(T),x+w-60),Y(pts[N])+(Y(pts[N])<y+50?18:-18),col,14);
}
TB.topic({
id:ID, subj:'phy', ord:1.5, short:"v = u + at · s = ut + ½at²",
hint:["speed"],
route:[{re:'\\d\\s*(m\\s*/\\s*s\\s*(²|\\^\\s*2|2\\b|/\\s*s)|मी/से²|మీ/సె²|மீ/வி²|ಮೀ/ಸೆ²)', s:6},{kw:'kb', s:4}],
formula:'v = u + at',
params:{ u:{l:'p.u',u:'m/s',min:0,max:60,step:0.5,kind:'speed'}, a:{l:'p.a',u:'m/s²',min:-10,max:10,step:0.1}, T:{l:'p.T',u:'s',min:0.5,max:60,step:0.5} },
examples:[
  {id:'bus',set:{u:0,a:1,T:10}},
  {id:'sprinter',set:{u:0,a:4,T:2.5}},
  {id:'car',set:{u:20,a:-5,T:4}},
  {id:'lift',set:{u:0,a:1.5,T:2}}
],
calc(p){ const [v,s]=mot(p,p.T), stop=p.a<0&&p.u>0&&p.u+p.a*p.T<0; return {v,s,stop,ts:stop?-p.u/p.a:p.T,avg:s/p.T,kmh:Math.abs(v)*3.6,uk:p.u*3.6}; },
vals(p,r,ex){ const o=[['u',fmt(p.u)+' m/s'],['a',fmt(p.a)+' m/s²'],['t',fmt(p.T)+' s'],[tx('v.v'),fmt(r.v)+' m/s ('+fmt(r.kmh)+' km/h)'],[tx('v.s'),fmt(r.s)+' m'],[tx('v.avg'),fmt(r.avg)+' m/s']];
  if(r.stop) o.push([tx('v.ts'),fmt(r.ts)+' s']); return o; },
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const u=fmt(p.u), a=fmt(p.a), T=fmt(p.T), v=fmt(r.v), pr=s=>+String(s).replace(/,/g,''), out=[], S=(k,v)=>tx('sw.'+k,v), id=['bus','sprinter','car','lift'].includes(ex.id)?ex.id:'bus';
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  out.push(S('ex_'+id,{u,a,T}));
  out.push(S(p.u<=0?'ideaBack':'idea'));
  if(r.stop){
    out.push(S('stop',{d:fmt(-p.a),u,ts:fmt(r.ts)}));
    out.push(S('brake',{u,h:fmt(p.u/2),ts:fmt(r.ts),q:Math.abs(pr(fmt(p.u/2))*pr(fmt(r.ts))-pr(fmt(r.s)))<1e-6?'=':'≈',s:fmt(r.s)})+(ex.id==='car'?' '+S('gap1'):''));
  } else {
    out.push(S('spd',{T,u,op:p.a<0?'− '+fmt(-p.a):'+ '+a,v,kmh:fmt(r.kmh)})+(p.a===0?' '+S('same'):r.v<0?' '+S('back'):'')+(ex.id==='car'&&p.a<0?' '+S('gap2'):''));
    out.push(S((r.avg<0?'distV':'distS')+(r.s<0?'B':''),{avg:fmt(r.avg),T,q:Math.abs(pr(fmt(r.avg))*p.T-pr(fmt(r.s)))<1e-6?'=':'≈',s:fmt(r.s)}));
  }
  if(Math.abs(p.a)>9.5&&ex.id!=='car') out.push(S('grav_'+id));
  out.push(S('try'));
  return out.map(t=>t.replace(/(^|[\s(>])-(\d)/g,'$1−$2')); },
talk(p,r,ex){ const o={u:fmt(p.u),a:fmt(p.a),T:fmt(p.T),v:fmt(r.v),s:fmt(r.s),ts:fmt(r.ts),kmh:fmt(r.kmh),uk:fmt(r.uk)};
  const o5={T:fmt(p.T),avg:fmt(r.avg),v:fmt(r.v),s:fmt(r.s)};
  return (r.stop?[tx('t1s',o),tx('t2s',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o)]:[tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id,o)]).concat([tx('t5',o5),tx('t6',o5),tx('t7'),tx('t8')]); },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, tau=done?p.T:p.T*clamp((t%6)/4.5,0,1), [vn,sn]=mot(p,tau);
  let smin=0, smax=0; for(let i=0;i<=24;i++){ const s=mot(p,p.T*i/24)[1]; smin=Math.min(smin,s); smax=Math.max(smax,s); }
  const fr=s=>smax-smin<1e-9?0:(s-smin)/(smax-smin), braking=p.a<0&&p.u>0&&vn>0;
  sky(c,W,H, id==='sprinter'?'#81d4fa':null, id==='sprinter'?'#e1f5fe':null);
  const vLab='v = '+fmt(vn)+' m/s', rd=['v = u + at = '+fmt(r.v)+' m/s','s = ut + ½at² = '+fmt(r.s)+' m','a = '+fmt(p.a)+' m/s²'];
  if(id==='lift'){
    c.fillStyle='#546e7a'; c.fillRect(50,30,180,500); c.fillStyle='#37474f'; c.fillRect(62,40,156,480);
    c.strokeStyle='#90a4ae'; c.lineWidth=2; for(let y=80;y<520;y+=88){ c.beginPath(); c.moveTo(62,y); c.lineTo(218,y); c.stroke(); }
    const cy=440-370*fr(sn); c.strokeStyle='#b0bec5'; c.lineWidth=3; c.beginPath(); c.moveTo(140,40); c.lineTo(140,cy); c.stroke();
    c.fillStyle='#ffca28'; rr(c,78,cy,124,80,8); c.fill(); c.fillStyle='#fff8e1'; rr(c,88,cy+8,104,64,6); c.fill(); person(c,140,cy+74,0.55,'#5c6bc0');
    if(Math.abs(p.a)>0.01) arrow(c,238,cy+40,238,cy+40-clamp(Math.abs(p.a)*14,26,70)*Math.sign(p.a),THEME.force,null,4);
    label(c,vLab,140,Math.max(20,cy-20),THEME.vel,15); label(c,'s = '+fmt(sn)+' m',140,Math.min(cy+100,525),THEME.gold,15);
    graph(c,280,30,420,240,tt=>mot(p,tt)[0],p.T,tau,THEME.vel,tx('c.vt'),'v (m/s)','v = '+fmt(r.v)+' m/s');
    graph(c,280,290,420,240,tt=>mot(p,tt)[1],p.T,tau,THEME.gold,tx('c.st'),'s (m)','s = '+fmt(r.s)+' m');
    readout(c,rd,712,30);
    return;
  }
  const x0=70, x1=820, yr=id==='sprinter'?250:255, X=x0+(x1-x0)*fr(sn);
  if(id==='sprinter'){ c.fillStyle='#c62828'; c.fillRect(0,170,W,95); c.strokeStyle='rgba(255,255,255,0.8)'; c.lineWidth=2; [170,200,232,265].forEach(y=>{ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); });
    c.fillStyle='#fff'; c.fillRect(x0-4,170,6,95); c.fillStyle='#424242'; c.fillRect(x0-30,238,22,10);
    const ph=done?0:t*(4+vn*0.8), lg=Math.sin(ph)*clamp(vn/4,0.2,1)*16, xr=X;
    c.save(); c.strokeStyle='#1565c0'; c.fillStyle='#1565c0'; c.lineWidth=5; c.lineCap='round'; const lean=clamp(p.a*2,0,14);
    c.beginPath(); c.arc(xr+lean+6,yr-72,10,0,7); c.fill(); c.beginPath(); c.moveTo(xr,yr-32); c.lineTo(xr+lean,yr-60); c.stroke();
    c.beginPath(); c.moveTo(xr,yr-32); c.lineTo(xr+lg,yr); c.moveTo(xr,yr-32); c.lineTo(xr-lg,yr); c.moveTo(xr+lean,yr-56); c.lineTo(xr+lean-lg,yr-38); c.moveTo(xr+lean,yr-56); c.lineTo(xr+lean+lg,yr-40); c.stroke(); c.restore();
    label(c,vLab,xr,yr-102,THEME.vel,15);
  } else {
    c.fillStyle='#616161'; c.fillRect(0,190,W,80); c.strokeStyle='#fff'; c.lineWidth=3; c.setLineDash([26,18]); c.beginPath(); c.moveTo(0,230); c.lineTo(W,230); c.stroke(); c.setLineDash([]);
    c.fillStyle='#7cb342'; c.fillRect(0,270,W,12);
    if(id==='bus'){ [x0-30,x1+90].forEach(xs=>{ c.fillStyle='#90a4ae'; c.fillRect(xs,120,5,70); c.fillStyle='#1e88e5'; rr(c,xs-14,110,32,22,4); c.fill(); });
      const bx=X; c.fillStyle='#f9a825'; rr(c,bx-120,150,130,58,8); c.fill(); c.fillStyle='#e3f2fd'; for(let k=0;k<4;k++) c.fillRect(bx-112+k*30,158,24,20);
      c.fillStyle='#212121'; [bx-92,bx-20].forEach(wx=>{ c.beginPath(); c.arc(wx,210,12,0,7); c.fill(); }); }
    else { const cx=X; if(p.a<0&&sn>0.5){ c.strokeStyle='rgba(20,20,20,0.6)'; c.lineWidth=5; const xs=x0+(x1-x0)*fr(Math.max(0,sn*0.4)); [238,212].forEach(y=>{ c.beginPath(); c.moveTo(Math.min(xs,cx-80),y); c.lineTo(cx-70,y); c.stroke(); }); }
      c.fillStyle='#1e88e5'; rr(c,cx-110,178,110,34,10); c.fill(); rr(c,cx-88,158,64,26,8); c.fill(); c.fillStyle='#e3f2fd'; c.fillRect(cx-80,163,22,16); c.fillRect(cx-54,163,22,16);
      c.fillStyle='#212121'; [cx-86,cx-24].forEach(wx=>{ c.beginPath(); c.arc(wx,214,12,0,7); c.fill(); });
      if(braking){ c.fillStyle='#ff1744'; c.fillRect(cx-114,184,6,10); } }
    label(c,vLab,X-55,128,THEME.vel,15);
    if(Math.abs(p.a)>0.01){ const ax=X-55, L=clamp(Math.abs(p.a)*14,26,80)*Math.sign(p.a); arrow(c,ax-L/2,100,ax+L/2,100,THEME.force,null,4); }
  }
  const xe=x0+(x1-x0)*fr(r.s); c.strokeStyle=THEME.gold; c.setLineDash([5,5]); c.lineWidth=2; c.beginPath(); c.moveTo(xe,165); c.lineTo(xe,285); c.stroke(); c.setLineDash([]);
  label(c,(r.stop?tx('c.stop')+' · ':'')+'s = '+fmt(r.s)+' m',xe,287,THEME.gold,15);
  graph(c,30,302,440,228,tt=>mot(p,tt)[0],p.T,tau,THEME.vel,tx('c.vt'),'v (m/s)','v = '+fmt(r.v)+' m/s');
  graph(c,490,302,440,228,tt=>mot(p,tt)[1],p.T,tau,THEME.gold,tx('c.st'),'s (m)','s = '+fmt(r.s)+' m');
  readout(c,rd,W-330,10);
},
problems(p,r,ex){
  const o={o:tx(ex.id+'.o'),u:fmt(p.u),a:fmt(p.a),T:fmt(p.T)};
  const cur=r.stop?{from:true,q:tx('q1',o),steps:[`v = u + at = ${fmt(p.u)} + (${fmt(p.a)} × ${fmt(p.T)}) < 0`,tx('s.stop',{ts:fmt(r.ts)}),`s = u² ÷ 2|a| = ${fmt(p.u)}² ÷ ${fmt(-2*p.a)}`],ans:`v = 0 m/s · s = ${fmt(r.s)} m`}
    :{from:true,q:tx('q1',o),steps:[`v = u + at = ${fmt(p.u)} + (${fmt(p.a)} × ${fmt(p.T)}) = ${fmt(r.v)} m/s`,`s = ut + ½at² = ${fmt(p.u)} × ${fmt(p.T)} + ½ × (${fmt(p.a)}) × ${fmt(p.T)}²`],ans:`v = ${fmt(r.v)} m/s · s = ${fmt(r.s)} m`};
  const a2=pick([2,3,4]), t2=pick([5,6,10]);
  const q2={q:tx('q2',{a:a2,t:t2}),steps:[`v = 0 + ${a2} × ${t2} = ${a2*t2} m/s`,`s = ½ × ${a2} × ${t2}² = ${fmt(0.5*a2*t2*t2)} m`],ans:`v = ${a2*t2} m/s · s = ${fmt(0.5*a2*t2*t2)} m`};
  const u3=pick([10,15,20]), a3=pick([4,5]);
  const q3={q:tx('q3',{u:u3,a:a3}),steps:['v² = u² + 2as, v = 0 → s = u² ÷ 2a',`s = ${u3}² ÷ (2 × ${a3}) = ${u3*u3} ÷ ${2*a3}`],ans:`s = ${fmt(u3*u3/(2*a3))} m`};
  const u4=pick([0,5,10]), v4=u4+pick([10,20]), t4=pick([10,20,25]);
  const q4={q:tx('q4',{u:u4,v:v4,t:t4}),steps:['a = (v − u) ÷ t',`a = (${v4} − ${u4}) ÷ ${t4}`],ans:`a = ${fmt((v4-u4)/t4)} m/s²`};
  const [x1,t1,x2,tb2]=pick([[100,20,200,20],[60,10,140,30],[150,30,250,20],[90,15,210,45]]);
  const q5={q:tx('q5',{x1,t1,x2,t2:tb2}),steps:[`v̄ = (${x1} + ${x2}) ÷ (${t1} + ${tb2}) = ${x1+x2} ÷ ${t1+tb2}`,tx('s5b')],ans:`v̄ = ${fmt((x1+x2)/(t1+tb2))} m/s`};
  const [e6,w6,t6]=pick([[40,30,50],[60,20,40],[80,50,65],[50,10,30]]), L6=e6+w6, d6=e6-w6;
  const q6={q:tx('q6',{e:e6,w:w6,t:t6}),steps:[tx('s6a',{e:e6,w:w6,L:L6,d:d6}),`${L6} ÷ ${t6} = ${fmt(L6/t6)} m/s ;  ${d6} ÷ ${t6} = ${fmt(d6/t6)} m/s`],ans:tx('a6',{L:L6,d:d6,vs:fmt(L6/t6),vv:fmt(d6/t6)})};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){
  const K=x.KW, raw=x.raw; let a=null, T=null, m=ACC.exec(raw);
  if(m){ a=+m[1]; nums.filter(n=>n.at===m.index||(n.v===Math.abs(a)&&n.kind==='speed'&&raw.slice(n.at).replace(/^-?[\d.]+\s*/,'').match(/^(m\s*\/\s*s\s*(²|\^|2|\/)|मी\/से²|మీ\/సె²|மீ\/வி²|ಮೀ\/ಸೆ²)/i))).forEach(n=>n.kind='used'); }
  SEC.lastIndex=0; let sm; while((sm=SEC.exec(raw))){ if(T==null) T=+sm[1]; const i=sm.index; nums.filter(n=>n.at===i&&!n.kind).forEach(n=>n.kind='used'); }
  const vs=x.byKind('speed').map(n=>n.v*n.f), ls=x.byKind('length'), rest=x.has(q,K.rest||[]), brake=x.has(q,K.brake||[]);
  if(a!=null&&brake&&a>0) a=-a;
  let u=null, v=null; if(rest){ u=0; if(vs[0]!=null) v=vs[0]; } else { if(vs[0]!=null) u=vs[0]; if(vs[1]!=null) v=vs[1]; }
  if(u!=null) setP('u',u); if(T!=null) setP('T',T);
  if(a!=null) setP('a',a);
  else if(v!=null&&T!=null&&T>0){ const aa=(v-(u||0))/T; setP('a',aa,tx('und.a',{u:fmt(u||0),v:fmt(v),t:fmt(T),a:fmt(aa)})); }
  else if(brake&&u>0&&ls[0]){ const s=ls[0].v*ls[0].f, aa=-u*u/(2*s); setP('a',aa,tx('und.bs',{u:fmt(u),s:fmt(s),a:fmt(aa)})); if(T==null) setP('T',Math.ceil(-u/aa*2)/2); }
  else if(brake&&u>0&&T!=null&&T>0){ const aa=-u/T; setP('a',aa,tx('und.bt',{u:fmt(u),t:fmt(T),a:fmt(aa)})); }
},
tests:[
  ["en","bus pulls away from the stop at 1 m/s² for 10 s","bus",{"u":0,"a":1,"T":10}],
  ["en","sprinter leaves the starting blocks at 4 m/s² for 2.5 s","sprinter",{"u":0,"a":4,"T":2.5}],
  ["en","a car at 72 km/h brakes at 5 m/s²","car",{"u":20,"a":-5}],
  ["en","car at 20 m/s brakes and stops in 4 s","car",{"u":20,"a":-5,"T":4}],
  ["en","lift goes up from rest at 1.5 m/s² for 2 s","lift",{"u":0,"a":1.5,"T":2}],
  ["es","el autobús sale de la parada desde el reposo con 1 m/s² durante 10 s","bus",{"u":0,"a":1,"T":10}],
  ["es","ascensor sube desde el reposo con 1.5 m/s² durante 2 segundos","lift",{"u":0,"a":1.5,"T":2}],
  ["hi","बस स्टॉप से विराम से 1 मी/से² त्वरण के साथ 10 सेकंड चलती है","bus",{"u":0,"a":1,"T":10}],
  ["hi","धावक स्टार्ट ब्लॉक से 4 मी/से² त्वरण से 2.5 सेकंड दौड़ता है","sprinter",{"u":0,"a":4,"T":2.5}],
  ["te","కారు 20 మీ/సె వేగంతో బ్రేక్ వేసి 4 సెకన్లలో ఆగుతుంది","car",{"u":20,"a":-5,"T":4}],
  ["te","లిఫ్ట్ నిశ్చల స్థితి నుండి 1.5 మీ/సె² త్వరణంతో 2 సెకన్లు పైకి వెళ్తుంది","lift",{"u":0,"a":1.5,"T":2}],
  ["ta","மின்தூக்கி ஓய்வு நிலையிலிருந்து 1.5 மீ/வி² முடுக்கத்துடன் 2 வினாடி மேலே செல்கிறது","lift",{"u":0,"a":1.5,"T":2}],
  ["ta","பேருந்து நிறுத்தத்திலிருந்து 1 மீ/வி² முடுக்கத்துடன் 10 வினாடி செல்கிறது","bus",{"u":0,"a":1,"T":10}],
  ["kn","ಬಸ್ ನಿಲ್ದಾಣದಿಂದ 1 ಮೀ/ಸೆ² ವೇಗೋತ್ಕರ್ಷದಲ್ಲಿ 10 ಸೆಕೆಂಡ್ ಚಲಿಸುತ್ತದೆ","bus",{"u":0,"a":1,"T":10}],
  ["kn","ಓಟಗಾರ 4 ಮೀ/ಸೆ² ವೇಗೋತ್ಕರ್ಷದಲ್ಲಿ 2.5 ಸೆಕೆಂಡ್ ಓಡುತ್ತಾನೆ","sprinter",{"u":0,"a":4,"T":2.5}]
],
i18n:{
 en:{
   "sw.ex_bus":"A bus pulls away from a stop. The bus starts at {u} m/s (metres each second), its <b>acceleration</b> is {a} m/s² (how much the speed changes every second), and we watch for {T} s.","sw.ex_sprinter":"A sprinter bursts off the starting blocks. The runner starts at {u} m/s (metres each second), its <b>acceleration</b> is {a} m/s² (how much the speed changes every second), and we watch for {T} s.","sw.ex_car":"A driver brakes hard. The car starts at {u} m/s (metres each second), its <b>acceleration</b> is {a} m/s² (how much the speed changes every second), and we watch for {T} s.","sw.ex_lift":"A lift starts moving. The lift starts at {u} m/s (metres each second), its <b>acceleration</b> is {a} m/s² (how much the speed changes every second), and we watch for {T} s.","sw.idea":"With a steady acceleration, the speed changes by the <b>same amount every second</b>. A minus sign means slowing down.","sw.ideaBack":"With a steady acceleration, the speed changes by the <b>same amount every second</b>. A minus sign means slowing down (or speeding up backwards).","sw.stop":"Speed drops by {d} m/s each second, so it stops after {u} ÷ {d} = <b>{ts} s</b>. After that it stays still: brakes do not make it go backwards.","sw.brake":"Average speed while braking is half of {u}, so the braking distance = {h} × {ts} {q} <b>{s} m</b>.","sw.gap1":"Twice the speed needs four times this distance, so keep a safe gap.","sw.spd":"Speed after {T} s = {u} {op} × {T} = <b>{v} m/s</b> ({kmh} km/h).","sw.same":"No acceleration: the speed stays the same.","sw.back":"The minus sign means it is now moving <b>backwards</b>.","sw.gap2":"Twice the speed needs four times the braking distance, so keep a safe gap.","sw.distS":"Distance = average speed × time = {avg} × {T} {q} <b>{s} m</b>.","sw.distSB":"Distance = average speed × time = {avg} × {T} {q} <b>{s} m</b> (minus: it ended up behind where it started).","sw.distV":"Distance = average velocity × time = {avg} × {T} {q} <b>{s} m</b>.","sw.distVB":"Distance = average velocity × time = {avg} × {T} {q} <b>{s} m</b> (minus: it ended up behind where it started).","sw.grav_bus":"That acceleration is about as strong as gravity: far more than a real bus could do.","sw.grav_sprinter":"That acceleration is about as strong as gravity: far more than a real runner could do.","sw.grav_lift":"That acceleration is about as strong as gravity: far more than a real lift could do.","sw.grav_car":"That acceleration is about as strong as gravity: far more than a real bus could do.","sw.try":"Try it: make the acceleration slider bigger and watch the velocity–time line get steeper.",
  "t5":"Average velocity over the whole {T} s = s ÷ t = {avg} m/s, but the instantaneous velocity at {T} s (the speedometer) is {v} m/s. Instantaneous velocity is the slope of the s–t graph at that moment; instantaneous acceleration is the slope of the v–t graph.",
  "t6":"Position x is measured from a chosen origin (here x = {s} m). Displacement is the change in position, with a direction; path length is the total distance travelled. They are equal here because it never turns back; a ball thrown up and caught has displacement 0 but path length 2h.",
  "q5":"A cyclist rides {x1} m in {t1} s, then {x2} m in {t2} s in the same direction. Find the average velocity. Is her speedometer reading always this value?",
  "s5b":"The speedometer shows the instantaneous velocity, which changes from moment to moment.",
  "q6":"A student walks {e} m east to the library, then {w} m west to the canteen, in {t} s. Find the path length, the displacement, the average speed and the average velocity.",
  "s6a":"Path length = {e} + {w} = {L} m; displacement = {e} − {w} = {d} m east",
  "a6":"path {L} m · displacement {d} m east · average speed {vs} m/s · average velocity {vv} m/s east",
  "name":"Motion Graphs & Equations of Motion",
  "t7":"Rest and motion depend on the reference point (frame of reference): a passenger sitting in a moving bus is at rest relative to the bus but moving relative to the road.","t8":"Uniform circular motion: a stone whirled on a string or a runner on a round track keeps the same speed, but the direction changes every moment, so the velocity changes: it is accelerating.",
  "fsub":"u = start velocity · v = velocity after time t · a = acceleration · s = displacement = ut + ½at² · slope of the v–t graph = a, area under it = s",
  "idea":"With a steady acceleration, velocity changes by the same amount every second, so the velocity–time graph is a straight line and the distance–time graph is a curve. The slope of the v–t graph is the acceleration; the area under it is the distance.",
  "p.u":"start velocity u","p.a":"acceleration a","p.T":"time t",
  "ex.bus":"🚌 Bus between stops","ex.sprinter":"🏃 Sprinter's start","ex.car":"🚗 Braking distance of a car","ex.lift":"🛗 Lift going up",
  "bus.o":"a bus","sprinter.o":"a sprinter","car.o":"a car","lift.o":"a lift",
  "v.v":"velocity at time t","v.s":"distance moved","v.avg":"average speed s ÷ t","v.ts":"stops after",
  "t1":"v = u + at = {u} + ({a} × {T}) = {v} m/s ({kmh} km/h).",
  "t2":"s = ut + ½at² = {u} × {T} + ½ × ({a}) × {T}² = {s} m. On the s–t graph this is a curve because the speed keeps changing.",
  "t1s":"Braking: it stops after t = u ÷ |a| = {ts} s, so at {T} s v = 0 m/s. It does not go backwards.",
  "t2s":"Braking distance s = u² ÷ 2|a| = {s} m: the area of the triangle under the v–t graph.",
  "t3.bus":"Ask: what does the v–t graph look like when the bus moves at a steady speed? (A flat line; the s–t graph becomes straight.)",
  "t3.sprinter":"Ask: the sprinter's v–t line is steep at first. What does a steeper line mean? (A bigger acceleration.)",
  "t3.car":"Ask: if the car goes twice as fast, how much longer is the braking distance? (Four times: s = u² ÷ 2a.)",
  "t3.lift":"Ask: why do you feel a little heavier when the lift starts going up?",
  "t4.bus":"A city bus pulls away gently, about 1 m/s², so standing passengers do not fall. After {T} s it is at {kmh} km/h.",
  "t4.sprinter":"Top sprinters push hard in the first seconds; they reach about 12 m/s near 60 m, then can only hold that speed.",
  "t4.car":"At {uk} km/h a driver also needs about 1 s to react, travelling {u} m more before the brakes even start. Keep a safe gap.",
  "t4.lift":"Lifts speed up and slow down gently (about 1 m/s²) and move at a steady speed in between, so the ride feels smooth.",
  "q1":"On the board: {o} starts at {u} m/s with an acceleration of {a} m/s². What is its velocity after {T} s, and how far has it gone?",
  "s.stop":"It stops first, after t = u ÷ |a| = {ts} s, so then v = 0",
  "q2":"A car starts from rest and accelerates at {a} m/s² for {t} s. How fast is it going, and how far has it gone?",
  "q3":"A scooter moving at {u} m/s brakes with a deceleration of {a} m/s². What is its braking distance?",
  "q4":"A train speeds up from {u} m/s to {v} m/s in {t} s. What is its acceleration?",
  "und.a":"from {u} to {v} m/s in {t} s → a = {a} m/s²","und.bt":"from {u} m/s to a stop in {t} s → a = {a} m/s²","und.bs":"from {u} m/s to a stop in {s} m → a = {a} m/s²",
  "c.vt":"velocity–time","c.st":"distance–time","c.stop":"stops"
 },
 es:{
   "sw.ex_bus":"Un autobús sale de una parada. El autobús empieza a {u} m/s (metros cada segundo), su <b>aceleración</b> es {a} m/s² (cuánto cambia la velocidad cada segundo), y lo observamos durante {T} s.","sw.ex_sprinter":"Un velocista sale disparado de los tacos. El corredor empieza a {u} m/s (metros cada segundo), su <b>aceleración</b> es {a} m/s² (cuánto cambia la velocidad cada segundo), y lo observamos durante {T} s.","sw.ex_car":"Un conductor frena fuerte. El coche empieza a {u} m/s (metros cada segundo), su <b>aceleración</b> es {a} m/s² (cuánto cambia la velocidad cada segundo), y lo observamos durante {T} s.","sw.ex_lift":"Un ascensor empieza a moverse. El ascensor empieza a {u} m/s (metros cada segundo), su <b>aceleración</b> es {a} m/s² (cuánto cambia la velocidad cada segundo), y lo observamos durante {T} s.","sw.idea":"Con una aceleración constante, la velocidad cambia <b>lo mismo cada segundo</b>. Un signo menos significa frenar.","sw.ideaBack":"Con una aceleración constante, la velocidad cambia <b>lo mismo cada segundo</b>. Un signo menos significa frenar (o acelerar hacia atrás).","sw.stop":"La velocidad baja {d} m/s cada segundo, así que se para tras {u} ÷ {d} = <b>{ts} s</b>. Después se queda quieto: los frenos no lo hacen ir hacia atrás.","sw.brake":"La velocidad media al frenar es la mitad de {u}, así que la distancia de frenado = {h} × {ts} {q} <b>{s} m</b>.","sw.gap1":"El doble de velocidad necesita cuatro veces esta distancia, así que deja una distancia segura.","sw.spd":"Velocidad tras {T} s = {u} {op} × {T} = <b>{v} m/s</b> ({kmh} km/h).","sw.same":"Sin aceleración: la velocidad no cambia.","sw.back":"El signo menos significa que ahora se mueve <b>hacia atrás</b>.","sw.gap2":"El doble de velocidad necesita cuatro veces la distancia de frenado, así que deja una distancia segura.","sw.distS":"Distancia = velocidad media × tiempo = {avg} × {T} {q} <b>{s} m</b>.","sw.distSB":"Distancia = velocidad media × tiempo = {avg} × {T} {q} <b>{s} m</b> (negativo: acabó detrás de donde empezó).","sw.distV":"Distancia = velocidad media (con signo) × tiempo = {avg} × {T} {q} <b>{s} m</b>.","sw.distVB":"Distancia = velocidad media (con signo) × tiempo = {avg} × {T} {q} <b>{s} m</b> (negativo: acabó detrás de donde empezó).","sw.grav_bus":"Esa aceleración es casi tan fuerte como la gravedad: mucho más de lo que podría un autobús real.","sw.grav_sprinter":"Esa aceleración es casi tan fuerte como la gravedad: mucho más de lo que podría un corredor real.","sw.grav_lift":"Esa aceleración es casi tan fuerte como la gravedad: mucho más de lo que podría un ascensor real.","sw.grav_car":"Esa aceleración es casi tan fuerte como la gravedad: mucho más de lo que podría un autobús real.","sw.try":"Pruébalo: aumenta el control de aceleración y mira cómo la recta velocidad–tiempo se hace más empinada.",
  "t5":"Velocidad media en los {T} s = s ÷ t = {avg} m/s, pero la velocidad instantánea a los {T} s (el velocímetro) es {v} m/s. La velocidad instantánea es la pendiente de la gráfica s–t en ese instante; la aceleración instantánea es la pendiente de la gráfica v–t.",
  "t6":"La posición x se mide desde un origen elegido (aquí x = {s} m). El desplazamiento es el cambio de posición, con dirección; la longitud de trayectoria es la distancia total recorrida. Aquí son iguales porque nunca regresa; una pelota lanzada hacia arriba y atrapada tiene desplazamiento 0 pero trayectoria 2h.",
  "q5":"Una ciclista recorre {x1} m en {t1} s y luego {x2} m en {t2} s en la misma dirección. Halla la velocidad media. ¿Su velocímetro marca siempre ese valor?",
  "s5b":"El velocímetro muestra la velocidad instantánea, que cambia de un momento a otro.",
  "q6":"Un estudiante camina {e} m al este hasta la biblioteca y luego {w} m al oeste hasta la cantina, en {t} s. Halla la longitud de trayectoria, el desplazamiento, la rapidez media y la velocidad media.",
  "s6a":"Trayectoria = {e} + {w} = {L} m; desplazamiento = {e} − {w} = {d} m al este",
  "a6":"trayectoria {L} m · desplazamiento {d} m al este · rapidez media {vs} m/s · velocidad media {vv} m/s al este",
  "name":"Gráficas del movimiento y ecuaciones del MRUA",
  "t7":"El reposo y el movimiento dependen del punto de referencia (sistema de referencia): un pasajero sentado en un autobús en marcha está en reposo respecto al autobús, pero se mueve respecto a la carretera.","t8":"Movimiento circular uniforme: una piedra que gira atada a una cuerda o un corredor en una pista redonda mantiene la misma rapidez, pero la dirección cambia a cada instante; así la velocidad cambia: hay aceleración.",
  "fsub":"u = velocidad inicial · v = velocidad tras un tiempo t · a = aceleración · s = desplazamiento = ut + ½at² · pendiente de la gráfica v–t = a, área bajo ella = s",
  "idea":"Con aceleración constante, la velocidad cambia lo mismo cada segundo: la gráfica velocidad–tiempo es una recta y la de distancia–tiempo es una curva. La pendiente de la gráfica v–t es la aceleración; el área bajo ella es la distancia.",
  "p.u":"velocidad inicial u","p.a":"aceleración a","p.T":"tiempo t",
  "ex.bus":"🚌 Autobús entre paradas","ex.sprinter":"🏃 Salida de un velocista","ex.car":"🚗 Distancia de frenado de un auto","ex.lift":"🛗 Ascensor que sube",
  "bus.o":"un autobús","sprinter.o":"un velocista","car.o":"un auto","lift.o":"un ascensor",
  "v.v":"velocidad en el instante t","v.s":"distancia recorrida","v.avg":"rapidez media s ÷ t","v.ts":"se detiene a los",
  "t1":"v = u + at = {u} + ({a} × {T}) = {v} m/s ({kmh} km/h).",
  "t2":"s = ut + ½at² = {u} × {T} + ½ × ({a}) × {T}² = {s} m. En la gráfica s–t es una curva porque la rapidez sigue cambiando.",
  "t1s":"Frenado: se detiene a los t = u ÷ |a| = {ts} s, así que a los {T} s v = 0 m/s. No retrocede.",
  "t2s":"Distancia de frenado s = u² ÷ 2|a| = {s} m: el área del triángulo bajo la gráfica v–t.",
  "t3.bus":"Pregunta: ¿cómo es la gráfica v–t cuando el autobús va a rapidez constante? (Una línea horizontal; la gráfica s–t se vuelve recta.)",
  "t3.sprinter":"Pregunta: al principio la recta v–t del velocista es muy inclinada. ¿Qué significa una recta más inclinada? (Mayor aceleración.)",
  "t3.car":"Pregunta: si el auto va al doble de rapidez, ¿cuánto más larga es la distancia de frenado? (Cuatro veces: s = u² ÷ 2a.)",
  "t3.lift":"Pregunta: ¿por qué te sientes un poco más pesado cuando el ascensor empieza a subir?",
  "t4.bus":"Un autobús urbano arranca suave, cerca de 1 m/s², para que los pasajeros de pie no se caigan. A los {T} s va a {kmh} km/h.",
  "t4.sprinter":"Los mejores velocistas empujan fuerte en los primeros segundos; llegan a unos 12 m/s cerca de los 60 m y luego solo mantienen esa rapidez.",
  "t4.car":"A {uk} km/h el conductor también tarda cerca de 1 s en reaccionar y recorre {u} m más antes de que empiecen los frenos. Guarda distancia.",
  "t4.lift":"Los ascensores aceleran y frenan con suavidad (cerca de 1 m/s²) y entre medio van a rapidez constante, así el viaje es cómodo.",
  "q1":"En la pizarra: {o} parte a {u} m/s con una aceleración de {a} m/s². ¿Cuál es su velocidad a los {T} s y qué distancia recorrió?",
  "s.stop":"Primero se detiene, a los t = u ÷ |a| = {ts} s; desde ahí v = 0",
  "q2":"Un auto parte del reposo y acelera a {a} m/s² durante {t} s. ¿Qué rapidez lleva y qué distancia recorrió?",
  "q3":"Una moto a {u} m/s frena con una desaceleración de {a} m/s². ¿Cuál es su distancia de frenado?",
  "q4":"Un tren pasa de {u} m/s a {v} m/s en {t} s. ¿Cuál es su aceleración?",
  "und.a":"de {u} a {v} m/s en {t} s → a = {a} m/s²","und.bt":"de {u} m/s a detenerse en {t} s → a = {a} m/s²","und.bs":"de {u} m/s a detenerse en {s} m → a = {a} m/s²",
  "c.vt":"velocidad–tiempo","c.st":"distancia–tiempo","c.stop":"se detiene"
 },
 hi:{
   "sw.ex_bus":"एक बस स्टॉप से चल पड़ती है। बस {u} m/s (मीटर प्रति सेकंड) से शुरू होती है, उसका <b>त्वरण</b> {a} m/s² है (हर सेकंड चाल कितनी बदलती है), और हम {T} s तक देखते हैं।","sw.ex_sprinter":"एक धावक शुरुआती ब्लॉक से तेज़ी से निकलता है। धावक {u} m/s (मीटर प्रति सेकंड) से शुरू होती है, उसका <b>त्वरण</b> {a} m/s² है (हर सेकंड चाल कितनी बदलती है), और हम {T} s तक देखते हैं।","sw.ex_car":"एक चालक ज़ोर से ब्रेक लगाता है। कार {u} m/s (मीटर प्रति सेकंड) से शुरू होती है, उसका <b>त्वरण</b> {a} m/s² है (हर सेकंड चाल कितनी बदलती है), और हम {T} s तक देखते हैं।","sw.ex_lift":"एक लिफ़्ट चलना शुरू करती है। लिफ़्ट {u} m/s (मीटर प्रति सेकंड) से शुरू होती है, उसका <b>त्वरण</b> {a} m/s² है (हर सेकंड चाल कितनी बदलती है), और हम {T} s तक देखते हैं।","sw.idea":"स्थिर त्वरण के साथ चाल <b>हर सेकंड उतनी ही</b> बदलती है। ऋण चिह्न का अर्थ है धीमा होना।","sw.ideaBack":"स्थिर त्वरण के साथ चाल <b>हर सेकंड उतनी ही</b> बदलती है। ऋण चिह्न का अर्थ है धीमा होना (या पीछे की ओर तेज़ होना)।","sw.stop":"चाल हर सेकंड {d} m/s घटती है, इसलिए यह {u} ÷ {d} = <b>{ts} s</b> बाद रुक जाती है। उसके बाद यह स्थिर रहती है: ब्रेक उसे पीछे नहीं चलाते।","sw.brake":"ब्रेक लगाते समय औसत चाल {u} की आधी है, इसलिए रुकने की दूरी = {h} × {ts} {q} <b>{s} m</b>।","sw.gap1":"दुगुनी चाल के लिए यह दूरी चार गुना चाहिए, इसलिए सुरक्षित दूरी रखो।","sw.spd":"{T} s बाद चाल = {u} {op} × {T} = <b>{v} m/s</b> ({kmh} km/h)।","sw.same":"कोई त्वरण नहीं: चाल वैसी ही रहती है।","sw.back":"ऋण चिह्न का अर्थ है कि अब यह <b>पीछे की ओर</b> चल रहा है।","sw.gap2":"दुगुनी चाल के लिए रुकने की दूरी चार गुना चाहिए, इसलिए सुरक्षित दूरी रखो।","sw.distS":"दूरी = औसत चाल × समय = {avg} × {T} {q} <b>{s} m</b>।","sw.distSB":"दूरी = औसत चाल × समय = {avg} × {T} {q} <b>{s} m</b> (ऋण: यह शुरुआत की जगह से पीछे पहुँच गया)।","sw.distV":"दूरी = औसत वेग × समय = {avg} × {T} {q} <b>{s} m</b>।","sw.distVB":"दूरी = औसत वेग × समय = {avg} × {T} {q} <b>{s} m</b> (ऋण: यह शुरुआत की जगह से पीछे पहुँच गया)।","sw.grav_bus":"यह त्वरण लगभग गुरुत्व जितना प्रबल है: किसी असली बस की क्षमता से बहुत ज़्यादा।","sw.grav_sprinter":"यह त्वरण लगभग गुरुत्व जितना प्रबल है: किसी असली धावक की क्षमता से बहुत ज़्यादा।","sw.grav_lift":"यह त्वरण लगभग गुरुत्व जितना प्रबल है: किसी असली लिफ़्ट की क्षमता से बहुत ज़्यादा।","sw.grav_car":"यह त्वरण लगभग गुरुत्व जितना प्रबल है: किसी असली बस की क्षमता से बहुत ज़्यादा।","sw.try":"करके देखो: त्वरण स्लाइडर बढ़ाओ और वेग–समय रेखा को और खड़ी होते देखो।",
  "t5":"पूरे {T} s में औसत वेग = s ÷ t = {avg} m/s, पर {T} s पर तात्क्षणिक वेग (चालमापी) {v} m/s है। तात्क्षणिक वेग उस क्षण पर s–t ग्राफ़ की ढाल है; तात्क्षणिक त्वरण v–t ग्राफ़ की ढाल है।",
  "t6":"स्थिति x चुने गए मूल बिंदु से मापी जाती है (यहाँ x = {s} m)। विस्थापन स्थिति में परिवर्तन है, दिशा सहित; पथ-लंबाई चली गई कुल दूरी है। यहाँ दोनों बराबर हैं क्योंकि वस्तु पीछे नहीं मुड़ती; ऊपर फेंकी और पकड़ी गई गेंद का विस्थापन 0 पर पथ-लंबाई 2h है।",
  "q5":"एक साइकिल सवार {t1} s में {x1} m, फिर उसी दिशा में {t2} s में {x2} m चलती है। औसत वेग ज्ञात कीजिए। क्या उसका चालमापी हमेशा यही मान दिखाता है?",
  "s5b":"चालमापी तात्क्षणिक वेग दिखाता है, जो हर क्षण बदलता है।",
  "q6":"एक छात्र {e} m पूर्व में पुस्तकालय तक, फिर {w} m पश्चिम में कैंटीन तक {t} s में चलता है। पथ-लंबाई, विस्थापन, औसत चाल और औसत वेग ज्ञात कीजिए।",
  "s6a":"पथ-लंबाई = {e} + {w} = {L} m; विस्थापन = {e} − {w} = {d} m पूर्व",
  "a6":"पथ {L} m · विस्थापन {d} m पूर्व · औसत चाल {vs} m/s · औसत वेग {vv} m/s पूर्व",
  "name":"गति के ग्राफ़ और गति के समीकरण",
  "t7":"विराम और गति संदर्भ बिंदु (निर्देश तंत्र) पर निर्भर करते हैं: चलती बस में बैठा यात्री बस के सापेक्ष विराम में है, पर सड़क के सापेक्ष गति में है।","t8":"एकसमान वृत्तीय गति: धागे से बँधा घुमाया गया पत्थर या गोल पथ पर दौड़ता धावक एक ही चाल रखता है, पर दिशा हर पल बदलती है; इसलिए वेग बदलता है: वह त्वरित है।",
  "fsub":"u = प्रारंभिक वेग · v = समय t के बाद वेग · a = त्वरण · s = विस्थापन = ut + ½at² · वेग-समय ग्राफ़ का ढाल = a, उसके नीचे का क्षेत्रफल = s",
  "idea":"एकसमान त्वरण में वेग हर सेकंड बराबर बदलता है, इसलिए वेग-समय ग्राफ़ एक सीधी रेखा और दूरी-समय ग्राफ़ एक वक्र होता है। वेग-समय ग्राफ़ का ढाल त्वरण है; उसके नीचे का क्षेत्रफल दूरी है।",
  "p.u":"प्रारंभिक वेग u","p.a":"त्वरण a","p.T":"समय t",
  "ex.bus":"🚌 दो स्टॉप के बीच बस","ex.sprinter":"🏃 धावक की शुरुआत","ex.car":"🚗 कार की ब्रेक लगाने की दूरी","ex.lift":"🛗 ऊपर जाती लिफ्ट",
  "bus.o":"एक बस","sprinter.o":"एक धावक","car.o":"एक कार","lift.o":"एक लिफ्ट",
  "v.v":"समय t पर वेग","v.s":"तय की गई दूरी","v.avg":"औसत चाल s ÷ t","v.ts":"रुकने का समय",
  "t1":"v = u + at = {u} + ({a} × {T}) = {v} m/s ({kmh} km/h)।",
  "t2":"s = ut + ½at² = {u} × {T} + ½ × ({a}) × {T}² = {s} m। दूरी-समय ग्राफ़ पर यह वक्र है क्योंकि चाल बदलती रहती है।",
  "t1s":"ब्रेक: यह t = u ÷ |a| = {ts} s बाद रुक जाती है, इसलिए {T} s पर v = 0 m/s। यह पीछे नहीं जाती।",
  "t2s":"ब्रेक लगाने की दूरी s = u² ÷ 2|a| = {s} m: वेग-समय ग्राफ़ के नीचे त्रिभुज का क्षेत्रफल।",
  "t3.bus":"पूछिए: जब बस एकसमान चाल से चलती है तो वेग-समय ग्राफ़ कैसा दिखता है? (क्षैतिज रेखा; दूरी-समय ग्राफ़ सीधी रेखा बन जाता है।)",
  "t3.sprinter":"पूछिए: शुरुआत में धावक की वेग-समय रेखा बहुत खड़ी है। ज़्यादा खड़ी रेखा का क्या अर्थ है? (अधिक त्वरण।)",
  "t3.car":"पूछिए: कार दोगुनी चाल से चले तो ब्रेक लगाने की दूरी कितनी बढ़ेगी? (चार गुनी: s = u² ÷ 2a।)",
  "t3.lift":"पूछिए: लिफ्ट ऊपर चलना शुरू करती है तो हम थोड़ा भारी क्यों महसूस करते हैं?",
  "t4.bus":"शहर की बस धीरे से चलना शुरू करती है, लगभग 1 m/s², ताकि खड़े यात्री गिरें नहीं। {T} s बाद उसकी चाल {kmh} km/h है।",
  "t4.sprinter":"अच्छे धावक पहले कुछ सेकंड में पूरा ज़ोर लगाते हैं; लगभग 60 m पर वे करीब 12 m/s तक पहुँचते हैं, फिर उसी चाल को बनाए रखते हैं।",
  "t4.car":"{uk} km/h पर चालक को प्रतिक्रिया में भी लगभग 1 s लगता है, यानी ब्रेक शुरू होने से पहले ही {u} m और। सुरक्षित दूरी रखें।",
  "t4.lift":"लिफ्ट धीरे-धीरे तेज़ और धीमी होती है (लगभग 1 m/s²) और बीच में एकसमान चाल से चलती है, इसलिए सफ़र आरामदायक लगता है।",
  "q1":"बोर्ड पर: {o} {u} m/s से चलना शुरू करती है और त्वरण {a} m/s² है। {T} s बाद उसका वेग कितना होगा और वह कितनी दूरी तय करेगी?",
  "s.stop":"पहले यह t = u ÷ |a| = {ts} s पर रुक जाती है, उसके बाद v = 0",
  "q2":"एक कार विराम से चलकर {t} s तक {a} m/s² से त्वरित होती है। उसकी चाल कितनी होगी और वह कितनी दूर जाएगी?",
  "q3":"{u} m/s से चलता स्कूटर {a} m/s² के मंदन से ब्रेक लगाता है। ब्रेक लगाने की दूरी कितनी होगी?",
  "q4":"एक रेलगाड़ी का वेग {t} s में {u} m/s से {v} m/s हो जाता है। उसका त्वरण कितना है?",
  "und.a":"{t} s में {u} से {v} m/s → a = {a} m/s²","und.bt":"{u} m/s से {t} s में रुकना → a = {a} m/s²","und.bs":"{u} m/s से {s} m में रुकना → a = {a} m/s²",
  "c.vt":"वेग-समय","c.st":"दूरी-समय","c.stop":"रुकती है"
 },
 te:{
   "sw.ex_bus":"ఒక బస్సు స్టాప్ నుంచి బయలుదేరుతుంది. బస్సు {u} m/s (సెకనుకు మీటర్లు) తో మొదలవుతుంది, దాని <b>త్వరణం</b> {a} m/s² (ప్రతి సెకనుకు వడి ఎంత మారుతుంది), మనం {T} s పాటు గమనిస్తాం.","sw.ex_sprinter":"ఒక పరుగుల వీరుడు ప్రారంభ దిమ్మల నుంచి దూసుకువస్తాడు. పరుగెత్తేవాడు {u} m/s (సెకనుకు మీటర్లు) తో మొదలవుతుంది, దాని <b>త్వరణం</b> {a} m/s² (ప్రతి సెకనుకు వడి ఎంత మారుతుంది), మనం {T} s పాటు గమనిస్తాం.","sw.ex_car":"ఒక డ్రైవర్ గట్టిగా బ్రేక్ వేస్తాడు. కారు {u} m/s (సెకనుకు మీటర్లు) తో మొదలవుతుంది, దాని <b>త్వరణం</b> {a} m/s² (ప్రతి సెకనుకు వడి ఎంత మారుతుంది), మనం {T} s పాటు గమనిస్తాం.","sw.ex_lift":"ఒక లిఫ్ట్ కదలడం మొదలుపెడుతుంది. లిఫ్ట్ {u} m/s (సెకనుకు మీటర్లు) తో మొదలవుతుంది, దాని <b>త్వరణం</b> {a} m/s² (ప్రతి సెకనుకు వడి ఎంత మారుతుంది), మనం {T} s పాటు గమనిస్తాం.","sw.idea":"స్థిర త్వరణంతో వడి <b>ప్రతి సెకనుకు అంతే మొత్తం</b> మారుతుంది. రుణ గుర్తు అంటే నెమ్మదించడం.","sw.ideaBack":"స్థిర త్వరణంతో వడి <b>ప్రతి సెకనుకు అంతే మొత్తం</b> మారుతుంది. రుణ గుర్తు అంటే నెమ్మదించడం (లేదా వెనక్కి వేగం పుంజుకోవడం).","sw.stop":"వడి ప్రతి సెకనుకు {d} m/s తగ్గుతుంది, కాబట్టి {u} ÷ {d} = <b>{ts} s</b> తర్వాత ఆగుతుంది. ఆ తర్వాత కదలకుండా ఉంటుంది: బ్రేకులు దాన్ని వెనక్కి నడపవు.","sw.brake":"బ్రేక్ వేస్తున్నప్పుడు సగటు వడి {u} లో సగం, కాబట్టి బ్రేకింగ్ దూరం = {h} × {ts} {q} <b>{s} m</b>.","sw.gap1":"రెట్టింపు వడికి ఈ దూరం నాలుగు రెట్లు కావాలి, కాబట్టి సురక్షిత దూరం ఉంచు.","sw.spd":"{T} s తర్వాత వడి = {u} {op} × {T} = <b>{v} m/s</b> ({kmh} km/h).","sw.same":"త్వరణం లేదు: వడి అలాగే ఉంటుంది.","sw.back":"రుణ గుర్తు అంటే ఇప్పుడు అది <b>వెనక్కి</b> కదులుతోంది.","sw.gap2":"రెట్టింపు వడికి బ్రేకింగ్ దూరం నాలుగు రెట్లు కావాలి, కాబట్టి సురక్షిత దూరం ఉంచు.","sw.distS":"దూరం = సగటు వడి × సమయం = {avg} × {T} {q} <b>{s} m</b>.","sw.distSB":"దూరం = సగటు వడి × సమయం = {avg} × {T} {q} <b>{s} m</b> (రుణం: అది మొదలైన చోటు కంటే వెనుక ముగిసింది).","sw.distV":"దూరం = సగటు వేగం × సమయం = {avg} × {T} {q} <b>{s} m</b>.","sw.distVB":"దూరం = సగటు వేగం × సమయం = {avg} × {T} {q} <b>{s} m</b> (రుణం: అది మొదలైన చోటు కంటే వెనుక ముగిసింది).","sw.grav_bus":"ఆ త్వరణం దాదాపు గురుత్వాకర్షణ అంత బలమైనది: నిజమైన బస్సు చేయగలిగే దానికంటే చాలా ఎక్కువ.","sw.grav_sprinter":"ఆ త్వరణం దాదాపు గురుత్వాకర్షణ అంత బలమైనది: నిజమైన పరుగెత్తేవాడు చేయగలిగే దానికంటే చాలా ఎక్కువ.","sw.grav_lift":"ఆ త్వరణం దాదాపు గురుత్వాకర్షణ అంత బలమైనది: నిజమైన లిఫ్ట్ చేయగలిగే దానికంటే చాలా ఎక్కువ.","sw.grav_car":"ఆ త్వరణం దాదాపు గురుత్వాకర్షణ అంత బలమైనది: నిజమైన బస్సు చేయగలిగే దానికంటే చాలా ఎక్కువ.","sw.try":"ప్రయత్నించు: త్వరణం స్లైడర్‌ను పెంచి, వేగం–సమయం రేఖ మరింత నిటారుగా మారడం చూడు.",
  "t5":"మొత్తం {T} s లో సగటు వేగం = s ÷ t = {avg} m/s, కానీ {T} s వద్ద తక్షణ వేగం (వేగమాపకం) {v} m/s. తక్షణ వేగం ఆ క్షణంలో s–t గ్రాఫ్ వాలు; తక్షణ త్వరణం v–t గ్రాఫ్ వాలు.",
  "t6":"స్థానం x ను ఎంచుకున్న మూలబిందువు నుండి కొలుస్తాం (ఇక్కడ x = {s} m). స్థానభ్రంశం అంటే స్థానంలో మార్పు, దిశతో సహా; పథ పొడవు ప్రయాణించిన మొత్తం దూరం. ఇక్కడ వెనక్కి తిరగదు కాబట్టి రెండూ సమానం; పైకి విసిరి పట్టుకున్న బంతి స్థానభ్రంశం 0, పథ పొడవు 2h.",
  "q5":"ఒక సైకిలిస్టు {t1} s లో {x1} m, తర్వాత అదే దిశలో {t2} s లో {x2} m ప్రయాణించింది. సగటు వేగం కనుగొనండి. ఆమె వేగమాపకం ఎప్పుడూ ఇదే విలువ చూపుతుందా?",
  "s5b":"వేగమాపకం తక్షణ వేగాన్ని చూపుతుంది, అది క్షణక్షణం మారుతుంది.",
  "q6":"ఒక విద్యార్థి {e} m తూర్పుకు గ్రంథాలయం వరకు, తర్వాత {w} m పడమరకు క్యాంటీన్ వరకు {t} s లో నడిచాడు. పథ పొడవు, స్థానభ్రంశం, సగటు వడి, సగటు వేగం కనుగొనండి.",
  "s6a":"పథ పొడవు = {e} + {w} = {L} m; స్థానభ్రంశం = {e} − {w} = {d} m తూర్పు",
  "a6":"పథం {L} m · స్థానభ్రంశం {d} m తూర్పు · సగటు వడి {vs} m/s · సగటు వేగం {vv} m/s తూర్పు",
  "name":"గమన గ్రాఫ్‌లు, గమన సమీకరణాలు",
  "t7":"నిశ్చలత, చలనం నిర్దేశ బిందువు (నిర్దేశ చట్రం) మీద ఆధారపడతాయి: కదిలే బస్సులో కూర్చున్న ప్రయాణికుడు బస్సుతో పోలిస్తే నిశ్చలంగా ఉన్నాడు, కానీ రోడ్డుతో పోలిస్తే కదులుతున్నాడు.","t8":"సమవృత్తాకార చలనం: దారానికి కట్టి తిప్పే రాయి లేదా గుండ్రటి ట్రాక్‌పై పరిగెత్తే ఆటగాడు ఒకే వడితో కదులుతాడు, కానీ దిశ ప్రతి క్షణం మారుతుంది; కాబట్టి వేగం మారుతుంది: త్వరణం ఉంది.",
  "fsub":"u = తొలి వేగం · v = t కాలం తర్వాత వేగం · a = త్వరణం · s = స్థానభ్రంశం = ut + ½at² · వేగ-కాల గ్రాఫ్ వాలు = a, దాని కింది వైశాల్యం = s",
  "idea":"సమత్వరణంలో వేగం ప్రతి సెకనుకు ఒకే మొత్తం మారుతుంది, కాబట్టి వేగ-కాల గ్రాఫ్ సరళరేఖ, దూర-కాల గ్రాఫ్ వక్రం. వేగ-కాల గ్రాఫ్ వాలు త్వరణం; దాని కింది వైశాల్యం దూరం.",
  "p.u":"తొలి వేగం u","p.a":"త్వరణం a","p.T":"కాలం t",
  "ex.bus":"🚌 రెండు స్టాపుల మధ్య బస్సు","ex.sprinter":"🏃 పరుగు వీరుడి ప్రారంభం","ex.car":"🚗 కారు బ్రేక్ దూరం","ex.lift":"🛗 పైకి వెళ్ళే లిఫ్ట్",
  "bus.o":"ఒక బస్సు","sprinter.o":"ఒక పరుగు వీరుడు","car.o":"ఒక కారు","lift.o":"ఒక లిఫ్ట్",
  "v.v":"t కాలం వద్ద వేగం","v.s":"ప్రయాణించిన దూరం","v.avg":"సగటు వడి s ÷ t","v.ts":"ఆగే కాలం",
  "t1":"v = u + at = {u} + ({a} × {T}) = {v} m/s ({kmh} km/h).",
  "t2":"s = ut + ½at² = {u} × {T} + ½ × ({a}) × {T}² = {s} m. వడి మారుతూ ఉండటం వల్ల దూర-కాల గ్రాఫ్‌పై ఇది వక్రంగా ఉంటుంది.",
  "t1s":"బ్రేక్: ఇది t = u ÷ |a| = {ts} s తర్వాత ఆగిపోతుంది, కాబట్టి {T} s వద్ద v = 0 m/s. వెనక్కి వెళ్ళదు.",
  "t2s":"బ్రేక్ దూరం s = u² ÷ 2|a| = {s} m: వేగ-కాల గ్రాఫ్ కింద త్రిభుజ వైశాల్యం.",
  "t3.bus":"అడగండి: బస్సు స్థిర వడితో వెళ్తుంటే వేగ-కాల గ్రాఫ్ ఎలా ఉంటుంది? (క్షితిజ సమాంతర రేఖ; దూర-కాల గ్రాఫ్ సరళరేఖ అవుతుంది.)",
  "t3.sprinter":"అడగండి: మొదట్లో పరుగు వీరుడి వేగ-కాల రేఖ నిటారుగా ఉంది. ఎక్కువ నిటారు రేఖ అంటే ఏమిటి? (ఎక్కువ త్వరణం.)",
  "t3.car":"అడగండి: కారు రెట్టింపు వడితో వెళ్తే బ్రేక్ దూరం ఎంత పెరుగుతుంది? (నాలుగు రెట్లు: s = u² ÷ 2a.)",
  "t3.lift":"అడగండి: లిఫ్ట్ పైకి కదలడం మొదలుపెట్టినప్పుడు మనం కొంచెం బరువుగా ఎందుకు అనిపిస్తాం?",
  "t4.bus":"నగర బస్సు నెమ్మదిగా బయలుదేరుతుంది, సుమారు 1 m/s², అందువల్ల నిలబడిన ప్రయాణికులు పడిపోరు. {T} s తర్వాత దాని వడి {kmh} km/h.",
  "t4.sprinter":"మేటి పరుగు వీరులు మొదటి సెకన్లలో గట్టిగా తోస్తారు; సుమారు 60 m వద్ద దాదాపు 12 m/s చేరుకుని, ఆ తర్వాత ఆ వడిని నిలుపుకుంటారు.",
  "t4.car":"{uk} km/h వద్ద డ్రైవర్ స్పందించడానికి కూడా సుమారు 1 s పడుతుంది, బ్రేకులు మొదలయ్యే ముందే {u} m ముందుకు వెళ్తుంది. సురక్షిత దూరం పాటించండి.",
  "t4.lift":"లిఫ్టులు నెమ్మదిగా వేగం పెంచి తగ్గిస్తాయి (సుమారు 1 m/s²), మధ్యలో స్థిర వడితో కదులుతాయి, కాబట్టి ప్రయాణం సాఫీగా ఉంటుంది.",
  "q1":"బోర్డుపై: {o} {u} m/s తో మొదలై {a} m/s² త్వరణంతో కదులుతుంది. {T} s తర్వాత దాని వేగం ఎంత, అది ఎంత దూరం వెళ్ళింది?",
  "s.stop":"ముందుగా t = u ÷ |a| = {ts} s వద్ద ఆగుతుంది, ఆ తర్వాత v = 0",
  "q2":"ఒక కారు నిశ్చల స్థితి నుండి బయలుదేరి {t} s పాటు {a} m/s² త్వరణంతో వెళ్తుంది. దాని వడి ఎంత, ఎంత దూరం వెళ్ళింది?",
  "q3":"{u} m/s తో వెళ్తున్న స్కూటర్ {a} m/s² ఋణ త్వరణంతో బ్రేక్ వేస్తుంది. దాని బ్రేక్ దూరం ఎంత?",
  "q4":"ఒక రైలు వేగం {t} s లో {u} m/s నుండి {v} m/s కి పెరుగుతుంది. దాని త్వరణం ఎంత?",
  "und.a":"{t} s లో {u} నుండి {v} m/s → a = {a} m/s²","und.bt":"{u} m/s నుండి {t} s లో ఆగడం → a = {a} m/s²","und.bs":"{u} m/s నుండి {s} m లో ఆగడం → a = {a} m/s²",
  "c.vt":"వేగ-కాల","c.st":"దూర-కాల","c.stop":"ఆగుతుంది"
 },
 ta:{
   "sw.ex_bus":"ஒரு பேருந்து நிறுத்தத்திலிருந்து புறப்படுகிறது. பேருந்து {u} m/s (வினாடிக்கு மீட்டர்) இல் தொடங்குகிறது, அதன் <b>முடுக்கம்</b> {a} m/s² (ஒவ்வொரு வினாடியும் வேகம் எவ்வளவு மாறுகிறது), நாம் {T} s கவனிக்கிறோம்.","sw.ex_sprinter":"ஒரு ஓட்டவீரர் தொடக்கக் கட்டைகளிலிருந்து பாய்கிறார். ஓட்டவீரர் {u} m/s (வினாடிக்கு மீட்டர்) இல் தொடங்குகிறது, அதன் <b>முடுக்கம்</b> {a} m/s² (ஒவ்வொரு வினாடியும் வேகம் எவ்வளவு மாறுகிறது), நாம் {T} s கவனிக்கிறோம்.","sw.ex_car":"ஓர் ஓட்டுநர் வலுவாக நிறுத்தியை அழுத்துகிறார். கார் {u} m/s (வினாடிக்கு மீட்டர்) இல் தொடங்குகிறது, அதன் <b>முடுக்கம்</b> {a} m/s² (ஒவ்வொரு வினாடியும் வேகம் எவ்வளவு மாறுகிறது), நாம் {T} s கவனிக்கிறோம்.","sw.ex_lift":"ஒரு மின்தூக்கி நகரத் தொடங்குகிறது. மின்தூக்கி {u} m/s (வினாடிக்கு மீட்டர்) இல் தொடங்குகிறது, அதன் <b>முடுக்கம்</b> {a} m/s² (ஒவ்வொரு வினாடியும் வேகம் எவ்வளவு மாறுகிறது), நாம் {T} s கவனிக்கிறோம்.","sw.idea":"நிலையான முடுக்கத்துடன், வேகம் <b>ஒவ்வொரு வினாடியும் அதே அளவு</b> மாறுகிறது. கழித்தல் குறி என்றால் மெதுவாதல்.","sw.ideaBack":"நிலையான முடுக்கத்துடன், வேகம் <b>ஒவ்வொரு வினாடியும் அதே அளவு</b> மாறுகிறது. கழித்தல் குறி என்றால் மெதுவாதல் (அல்லது பின்னோக்கி வேகமெடுத்தல்).","sw.stop":"வேகம் ஒவ்வொரு வினாடியும் {d} m/s குறைகிறது, எனவே {u} ÷ {d} = <b>{ts} s</b> பிறகு நிற்கிறது. அதன் பிறகு அசையாமல் இருக்கும்: நிறுத்திகள் அதைப் பின்னோக்கிச் செலுத்துவதில்லை.","sw.brake":"நிறுத்தும்போது சராசரி வேகம் {u} இல் பாதி, எனவே நிறுத்தும் தூரம் = {h} × {ts} {q} <b>{s} m</b>.","sw.gap1":"இரு மடங்கு வேகத்துக்கு இந்தத் தூரம் நான்கு மடங்கு தேவை, எனவே பாதுகாப்பான இடைவெளி வை.","sw.spd":"{T} s க்குப் பிறகு வேகம் = {u} {op} × {T} = <b>{v} m/s</b> ({kmh} km/h).","sw.same":"முடுக்கம் இல்லை: வேகம் அப்படியே இருக்கிறது.","sw.back":"கழித்தல் குறி என்றால் இப்போது அது <b>பின்னோக்கி</b> நகர்கிறது.","sw.gap2":"இரு மடங்கு வேகத்துக்கு நிறுத்தும் தூரம் நான்கு மடங்கு தேவை, எனவே பாதுகாப்பான இடைவெளி வை.","sw.distS":"தூரம் = சராசரி வேகம் × நேரம் = {avg} × {T} {q} <b>{s} m</b>.","sw.distSB":"தூரம் = சராசரி வேகம் × நேரம் = {avg} × {T} {q} <b>{s} m</b> (கழித்தல்: அது தொடங்கிய இடத்துக்குப் பின்னால் முடிந்தது).","sw.distV":"தூரம் = சராசரி திசைவேகம் × நேரம் = {avg} × {T} {q} <b>{s} m</b>.","sw.distVB":"தூரம் = சராசரி திசைவேகம் × நேரம் = {avg} × {T} {q} <b>{s} m</b> (கழித்தல்: அது தொடங்கிய இடத்துக்குப் பின்னால் முடிந்தது).","sw.grav_bus":"அந்த முடுக்கம் கிட்டத்தட்ட ஈர்ப்பு அளவு வலுவானது: உண்மையான பேருந்து செய்யக்கூடியதை விட மிக அதிகம்.","sw.grav_sprinter":"அந்த முடுக்கம் கிட்டத்தட்ட ஈர்ப்பு அளவு வலுவானது: உண்மையான ஓட்டவீரர் செய்யக்கூடியதை விட மிக அதிகம்.","sw.grav_lift":"அந்த முடுக்கம் கிட்டத்தட்ட ஈர்ப்பு அளவு வலுவானது: உண்மையான மின்தூக்கி செய்யக்கூடியதை விட மிக அதிகம்.","sw.grav_car":"அந்த முடுக்கம் கிட்டத்தட்ட ஈர்ப்பு அளவு வலுவானது: உண்மையான பேருந்து செய்யக்கூடியதை விட மிக அதிகம்.","sw.try":"செய்து பார்: முடுக்க நகர்த்தியைப் பெரிதாக்கி, திசைவேகம்–நேரம் கோடு மேலும் செங்குத்தாவதைப் பார்.",
  "t5":"முழு {T} s-இல் சராசரி திசைவேகம் = s ÷ t = {avg} m/s, ஆனால் {T} s-இல் கணத் திசைவேகம் (வேகமானி) {v} m/s. கணத் திசைவேகம் அந்தக் கணத்தில் s–t வரைபடத்தின் சாய்வு; கண முடுக்கம் v–t வரைபடத்தின் சாய்வு.",
  "t6":"நிலை x தேர்ந்தெடுத்த ஆதியிலிருந்து அளக்கப்படுகிறது (இங்கு x = {s} m). இடப்பெயர்ச்சி என்பது நிலையின் மாற்றம், திசையுடன்; பாதை நீளம் கடந்த மொத்தத் தொலைவு. இங்கு திரும்பாததால் இரண்டும் சமம்; மேலே எறிந்து பிடித்த பந்தின் இடப்பெயர்ச்சி 0, பாதை நீளம் 2h.",
  "q5":"ஒரு மிதிவண்டி ஓட்டுநர் {t1} s-இல் {x1} m, பின் அதே திசையில் {t2} s-இல் {x2} m செல்கிறார். சராசரி திசைவேகம் காண்க. அவரது வேகமானி எப்போதும் இதே மதிப்பைக் காட்டுமா?",
  "s5b":"வேகமானி கணத் திசைவேகத்தைக் காட்டும், அது கணத்துக்குக் கணம் மாறும்.",
  "q6":"ஒரு மாணவர் {e} m கிழக்கே நூலகம் வரை, பின் {w} m மேற்கே உணவகம் வரை {t} s-இல் நடக்கிறார். பாதை நீளம், இடப்பெயர்ச்சி, சராசரி வேகம், சராசரி திசைவேகம் காண்க.",
  "s6a":"பாதை நீளம் = {e} + {w} = {L} m; இடப்பெயர்ச்சி = {e} − {w} = {d} m கிழக்கு",
  "a6":"பாதை {L} m · இடப்பெயர்ச்சி {d} m கிழக்கு · சராசரி வேகம் {vs} m/s · சராசரி திசைவேகம் {vv} m/s கிழக்கு",
  "name":"இயக்க வரைபடங்களும் இயக்கச் சமன்பாடுகளும்",
  "t7":"ஓய்வும் இயக்கமும் குறிப்புப் புள்ளியை (குறிப்புச் சட்டம்) பொறுத்தவை: ஓடும் பேருந்தில் அமர்ந்துள்ள பயணி பேருந்தைப் பொறுத்து ஓய்வில் உள்ளார், ஆனால் சாலையைப் பொறுத்து இயங்குகிறார்.","t8":"சீரான வட்ட இயக்கம்: கயிற்றில் கட்டிச் சுழற்றும் கல் அல்லது வட்டப் பாதையில் ஓடும் வீரர் ஒரே வேகத்தில் செல்கிறார், ஆனால் திசை ஒவ்வொரு கணமும் மாறுகிறது; எனவே திசைவேகம் மாறுகிறது: முடுக்கம் உள்ளது.",
  "fsub":"u = தொடக்கத் திசைவேகம் · v = t நேரத்துக்குப் பின் திசைவேகம் · a = முடுக்கம் · s = இடப்பெயர்ச்சி = ut + ½at² · திசைவேகம்-நேரம் வரைபடச் சாய்வு = a, அதன் கீழ்ப் பரப்பு = s",
  "idea":"சீரான முடுக்கத்தில் திசைவேகம் ஒவ்வொரு வினாடியும் ஒரே அளவு மாறுவதால் திசைவேகம்-நேரம் வரைபடம் ஒரு நேர்கோடு; தொலைவு-நேரம் வரைபடம் ஒரு வளைகோடு. v–t வரைபடத்தின் சாய்வு முடுக்கம்; அதன் கீழ்ப் பரப்பு தொலைவு.",
  "p.u":"தொடக்கத் திசைவேகம் u","p.a":"முடுக்கம் a","p.T":"நேரம் t",
  "ex.bus":"🚌 இரு நிறுத்தங்களுக்கு இடையே பேருந்து","ex.sprinter":"🏃 ஓட்ட வீரரின் தொடக்கம்","ex.car":"🚗 காரின் நிறுத்தத் தொலைவு","ex.lift":"🛗 மேலே செல்லும் மின்தூக்கி",
  "bus.o":"ஒரு பேருந்து","sprinter.o":"ஒரு ஓட்ட வீரர்","car.o":"ஒரு கார்","lift.o":"ஒரு மின்தூக்கி",
  "v.v":"t நேரத்தில் திசைவேகம்","v.s":"கடந்த தொலைவு","v.avg":"சராசரி வேகம் s ÷ t","v.ts":"நிற்கும் நேரம்",
  "t1":"v = u + at = {u} + ({a} × {T}) = {v} m/s ({kmh} km/h).",
  "t2":"s = ut + ½at² = {u} × {T} + ½ × ({a}) × {T}² = {s} m. வேகம் மாறிக்கொண்டே இருப்பதால் தொலைவு-நேரம் வரைபடத்தில் இது வளைகோடு.",
  "t1s":"தடை: இது t = u ÷ |a| = {ts} s இல் நின்றுவிடுகிறது, எனவே {T} s இல் v = 0 m/s. பின்னோக்கிச் செல்லாது.",
  "t2s":"நிறுத்தத் தொலைவு s = u² ÷ 2|a| = {s} m: v–t வரைபடத்தின் கீழ் உள்ள முக்கோணத்தின் பரப்பு.",
  "t3.bus":"கேளுங்கள்: பேருந்து சீரான வேகத்தில் சென்றால் v–t வரைபடம் எப்படி இருக்கும்? (கிடைக்கோடு; s–t வரைபடம் நேர்கோடாகிறது.)",
  "t3.sprinter":"கேளுங்கள்: தொடக்கத்தில் ஓட்ட வீரரின் v–t கோடு செங்குத்தாக உள்ளது. அதிகச் சாய்வு என்றால் என்ன? (அதிக முடுக்கம்.)",
  "t3.car":"கேளுங்கள்: கார் இருமடங்கு வேகத்தில் சென்றால் நிறுத்தத் தொலைவு எவ்வளவு கூடும்? (நான்கு மடங்கு: s = u² ÷ 2a.)",
  "t3.lift":"கேளுங்கள்: மின்தூக்கி மேலே நகரத் தொடங்கும்போது நாம் சற்றுக் கனமாக உணர்வது ஏன்?",
  "t4.bus":"நகரப் பேருந்து மெதுவாகப் புறப்படுகிறது, சுமார் 1 m/s², அதனால் நிற்கும் பயணிகள் விழுவதில்லை. {T} s இல் அதன் வேகம் {kmh} km/h.",
  "t4.sprinter":"சிறந்த ஓட்ட வீரர்கள் முதல் சில வினாடிகளில் பலமாகத் தள்ளுகிறார்கள்; சுமார் 60 m இல் ஏறக்குறைய 12 m/s அடைந்து, பிறகு அந்த வேகத்தைத் தக்கவைக்கிறார்கள்.",
  "t4.car":"{uk} km/h இல் ஓட்டுநர் எதிர்வினையாற்றவும் சுமார் 1 s ஆகிறது; தடை தொடங்கும் முன்பே {u} m கூடுதலாகச் செல்கிறது. பாதுகாப்பான இடைவெளி வையுங்கள்.",
  "t4.lift":"மின்தூக்கிகள் மெதுவாக வேகம் கூட்டிக் குறைக்கின்றன (சுமார் 1 m/s²), இடையில் சீரான வேகத்தில் செல்கின்றன; அதனால் பயணம் சீராக இருக்கிறது.",
  "q1":"பலகையில்: {o} {u} m/s இல் தொடங்கி {a} m/s² முடுக்கத்துடன் இயங்குகிறது. {T} s பிறகு அதன் திசைவேகம் என்ன, எவ்வளவு தொலைவு சென்றது?",
  "s.stop":"முதலில் t = u ÷ |a| = {ts} s இல் நிற்கிறது, அதன் பிறகு v = 0",
  "q2":"ஒரு கார் ஓய்வு நிலையிலிருந்து {t} s நேரம் {a} m/s² முடுக்கத்துடன் செல்கிறது. அதன் வேகம் என்ன, எவ்வளவு தொலைவு சென்றது?",
  "q3":"{u} m/s இல் செல்லும் ஸ்கூட்டர் {a} m/s² எதிர்முடுக்கத்துடன் தடை இடுகிறது. அதன் நிறுத்தத் தொலைவு என்ன?",
  "q4":"ஒரு தொடர்வண்டியின் திசைவேகம் {t} s இல் {u} m/s இலிருந்து {v} m/s ஆகிறது. அதன் முடுக்கம் என்ன?",
  "und.a":"{t} s இல் {u} இலிருந்து {v} m/s → a = {a} m/s²","und.bt":"{u} m/s இலிருந்து {t} s இல் நிற்றல் → a = {a} m/s²","und.bs":"{u} m/s இலிருந்து {s} m இல் நிற்றல் → a = {a} m/s²",
  "c.vt":"திசைவேகம்-நேரம்","c.st":"தொலைவு-நேரம்","c.stop":"நிற்கிறது"
 },
 kn:{
   "sw.ex_bus":"ಒಂದು ಬಸ್ ನಿಲ್ದಾಣದಿಂದ ಹೊರಡುತ್ತದೆ. ಬಸ್ {u} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ನಿಂದ ಆರಂಭಿಸುತ್ತದೆ, ಅದರ <b>ವೇಗೋತ್ಕರ್ಷ</b> {a} m/s² (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ), ನಾವು {T} s ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.ex_sprinter":"ಒಬ್ಬ ಓಟಗಾರ ಆರಂಭದ ಬ್ಲಾಕ್‌ಗಳಿಂದ ಚಿಮ್ಮುತ್ತಾನೆ. ಓಟಗಾರ {u} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ನಿಂದ ಆರಂಭಿಸುತ್ತದೆ, ಅದರ <b>ವೇಗೋತ್ಕರ್ಷ</b> {a} m/s² (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ), ನಾವು {T} s ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.ex_car":"ಒಬ್ಬ ಚಾಲಕ ಜೋರಾಗಿ ಬ್ರೇಕ್ ಹಾಕುತ್ತಾನೆ. ಕಾರು {u} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ನಿಂದ ಆರಂಭಿಸುತ್ತದೆ, ಅದರ <b>ವೇಗೋತ್ಕರ್ಷ</b> {a} m/s² (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ), ನಾವು {T} s ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.ex_lift":"ಒಂದು ಲಿಫ್ಟ್ ಚಲಿಸಲು ಆರಂಭಿಸುತ್ತದೆ. ಲಿಫ್ಟ್ {u} m/s (ಸೆಕೆಂಡಿಗೆ ಮೀಟರ್) ನಿಂದ ಆರಂಭಿಸುತ್ತದೆ, ಅದರ <b>ವೇಗೋತ್ಕರ್ಷ</b> {a} m/s² (ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಜವ ಎಷ್ಟು ಬದಲಾಗುತ್ತದೆ), ನಾವು {T} s ಕಾಲ ಗಮನಿಸುತ್ತೇವೆ.","sw.idea":"ಸ್ಥಿರ ವೇಗೋತ್ಕರ್ಷದಲ್ಲಿ ಜವ <b>ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅಷ್ಟೇ ಪ್ರಮಾಣ</b> ಬದಲಾಗುತ್ತದೆ. ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ನಿಧಾನವಾಗುವುದು.","sw.ideaBack":"ಸ್ಥಿರ ವೇಗೋತ್ಕರ್ಷದಲ್ಲಿ ಜವ <b>ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅಷ್ಟೇ ಪ್ರಮಾಣ</b> ಬದಲಾಗುತ್ತದೆ. ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ನಿಧಾನವಾಗುವುದು (ಅಥವಾ ಹಿಂದಕ್ಕೆ ವೇಗ ಹೆಚ್ಚಿಸುವುದು).","sw.stop":"ಜವ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ {d} m/s ಇಳಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ {u} ÷ {d} = <b>{ts} s</b> ನಂತರ ನಿಲ್ಲುತ್ತದೆ. ನಂತರ ಅಲುಗಾಡದೆ ಇರುತ್ತದೆ: ಬ್ರೇಕ್‌ಗಳು ಅದನ್ನು ಹಿಂದಕ್ಕೆ ಓಡಿಸುವುದಿಲ್ಲ.","sw.brake":"ಬ್ರೇಕ್ ಹಾಕುವಾಗ ಸರಾಸರಿ ಜವ {u} ರ ಅರ್ಧ, ಆದ್ದರಿಂದ ನಿಲ್ಲುವ ದೂರ = {h} × {ts} {q} <b>{s} m</b>.","sw.gap1":"ಎರಡು ಪಟ್ಟು ಜವಕ್ಕೆ ಈ ದೂರದ ನಾಲ್ಕು ಪಟ್ಟು ಬೇಕು, ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತ ಅಂತರ ಇಡು.","sw.spd":"{T} s ನಂತರ ಜವ = {u} {op} × {T} = <b>{v} m/s</b> ({kmh} km/h).","sw.same":"ವೇಗೋತ್ಕರ್ಷ ಇಲ್ಲ: ಜವ ಹಾಗೆಯೇ ಇರುತ್ತದೆ.","sw.back":"ಋಣ ಚಿಹ್ನೆ ಎಂದರೆ ಈಗ ಅದು <b>ಹಿಂದಕ್ಕೆ</b> ಚಲಿಸುತ್ತಿದೆ.","sw.gap2":"ಎರಡು ಪಟ್ಟು ಜವಕ್ಕೆ ನಿಲ್ಲುವ ದೂರ ನಾಲ್ಕು ಪಟ್ಟು ಬೇಕು, ಆದ್ದರಿಂದ ಸುರಕ್ಷಿತ ಅಂತರ ಇಡು.","sw.distS":"ದೂರ = ಸರಾಸರಿ ಜವ × ಸಮಯ = {avg} × {T} {q} <b>{s} m</b>.","sw.distSB":"ದೂರ = ಸರಾಸರಿ ಜವ × ಸಮಯ = {avg} × {T} {q} <b>{s} m</b> (ಋಣ: ಅದು ಆರಂಭಿಸಿದ ಸ್ಥಳಕ್ಕಿಂತ ಹಿಂದೆ ಕೊನೆಗೊಂಡಿತು).","sw.distV":"ದೂರ = ಸರಾಸರಿ ವೇಗ × ಸಮಯ = {avg} × {T} {q} <b>{s} m</b>.","sw.distVB":"ದೂರ = ಸರಾಸರಿ ವೇಗ × ಸಮಯ = {avg} × {T} {q} <b>{s} m</b> (ಋಣ: ಅದು ಆರಂಭಿಸಿದ ಸ್ಥಳಕ್ಕಿಂತ ಹಿಂದೆ ಕೊನೆಗೊಂಡಿತು).","sw.grav_bus":"ಆ ವೇಗೋತ್ಕರ್ಷ ಬಹುತೇಕ ಗುರುತ್ವದಷ್ಟು ಬಲವಾದದ್ದು: ನಿಜವಾದ ಬಸ್ ಮಾಡಬಲ್ಲದ್ದಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು.","sw.grav_sprinter":"ಆ ವೇಗೋತ್ಕರ್ಷ ಬಹುತೇಕ ಗುರುತ್ವದಷ್ಟು ಬಲವಾದದ್ದು: ನಿಜವಾದ ಓಟಗಾರ ಮಾಡಬಲ್ಲದ್ದಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು.","sw.grav_lift":"ಆ ವೇಗೋತ್ಕರ್ಷ ಬಹುತೇಕ ಗುರುತ್ವದಷ್ಟು ಬಲವಾದದ್ದು: ನಿಜವಾದ ಲಿಫ್ಟ್ ಮಾಡಬಲ್ಲದ್ದಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು.","sw.grav_car":"ಆ ವೇಗೋತ್ಕರ್ಷ ಬಹುತೇಕ ಗುರುತ್ವದಷ್ಟು ಬಲವಾದದ್ದು: ನಿಜವಾದ ಬಸ್ ಮಾಡಬಲ್ಲದ್ದಕ್ಕಿಂತ ತುಂಬಾ ಹೆಚ್ಚು.","sw.try":"ಮಾಡಿ ನೋಡು: ವೇಗೋತ್ಕರ್ಷದ ಸ್ಲೈಡರ್ ಅನ್ನು ಹೆಚ್ಚಿಸಿ, ವೇಗ–ಸಮಯ ರೇಖೆ ಇನ್ನಷ್ಟು ಕಡಿದಾಗುವುದನ್ನು ನೋಡು.",
  "t5":"ಒಟ್ಟು {T} s ನಲ್ಲಿ ಸರಾಸರಿ ವೇಗ = s ÷ t = {avg} m/s, ಆದರೆ {T} s ನಲ್ಲಿ ತತ್ಕ್ಷಣ ವೇಗ (ವೇಗಮಾಪಕ) {v} m/s. ತತ್ಕ್ಷಣ ವೇಗ ಆ ಕ್ಷಣದಲ್ಲಿ s–t ನಕ್ಷೆಯ ಇಳಿಜಾರು; ತತ್ಕ್ಷಣ ವೇಗೋತ್ಕರ್ಷ v–t ನಕ್ಷೆಯ ಇಳಿಜಾರು.",
  "t6":"ಸ್ಥಾನ x ಅನ್ನು ಆಯ್ದ ಮೂಲಬಿಂದುವಿನಿಂದ ಅಳೆಯುತ್ತೇವೆ (ಇಲ್ಲಿ x = {s} m). ಸ್ಥಾನಪಲ್ಲಟ ಎಂದರೆ ಸ್ಥಾನದಲ್ಲಿನ ಬದಲಾವಣೆ, ದಿಕ್ಕಿನೊಂದಿಗೆ; ಪಥದ ಉದ್ದ ಕ್ರಮಿಸಿದ ಒಟ್ಟು ದೂರ. ಇಲ್ಲಿ ಹಿಂದಿರುಗದ ಕಾರಣ ಎರಡೂ ಸಮ; ಮೇಲೆ ಎಸೆದು ಹಿಡಿದ ಚೆಂಡಿನ ಸ್ಥಾನಪಲ್ಲಟ 0, ಪಥದ ಉದ್ದ 2h.",
  "q5":"ಒಬ್ಬ ಸೈಕಲ್ ಸವಾರಳು {t1} s ನಲ್ಲಿ {x1} m, ನಂತರ ಅದೇ ದಿಕ್ಕಿನಲ್ಲಿ {t2} s ನಲ್ಲಿ {x2} m ಸಾಗುತ್ತಾಳೆ. ಸರಾಸರಿ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ. ಅವಳ ವೇಗಮಾಪಕ ಯಾವಾಗಲೂ ಇದೇ ಮೌಲ್ಯ ತೋರಿಸುತ್ತದೆಯೇ?",
  "s5b":"ವೇಗಮಾಪಕ ತತ್ಕ್ಷಣ ವೇಗವನ್ನು ತೋರಿಸುತ್ತದೆ, ಅದು ಕ್ಷಣ ಕ್ಷಣಕ್ಕೂ ಬದಲಾಗುತ್ತದೆ.",
  "q6":"ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ {e} m ಪೂರ್ವಕ್ಕೆ ಗ್ರಂಥಾಲಯದವರೆಗೆ, ನಂತರ {w} m ಪಶ್ಚಿಮಕ್ಕೆ ಕ್ಯಾಂಟೀನ್‌ವರೆಗೆ {t} s ನಲ್ಲಿ ನಡೆಯುತ್ತಾನೆ. ಪಥದ ಉದ್ದ, ಸ್ಥಾನಪಲ್ಲಟ, ಸರಾಸರಿ ಜವ, ಸರಾಸರಿ ವೇಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
  "s6a":"ಪಥದ ಉದ್ದ = {e} + {w} = {L} m; ಸ್ಥಾನಪಲ್ಲಟ = {e} − {w} = {d} m ಪೂರ್ವ",
  "a6":"ಪಥ {L} m · ಸ್ಥಾನಪಲ್ಲಟ {d} m ಪೂರ್ವ · ಸರಾಸರಿ ಜವ {vs} m/s · ಸರಾಸರಿ ವೇಗ {vv} m/s ಪೂರ್ವ",
  "name":"ಚಲನೆಯ ನಕ್ಷೆಗಳು ಮತ್ತು ಚಲನೆಯ ಸಮೀಕರಣಗಳು",
  "t7":"ವಿರಾಮ ಮತ್ತು ಚಲನೆ ಉಲ್ಲೇಖ ಬಿಂದುವನ್ನು (ಉಲ್ಲೇಖ ಚೌಕಟ್ಟು) ಅವಲಂಬಿಸಿವೆ: ಚಲಿಸುವ ಬಸ್ಸಿನಲ್ಲಿ ಕುಳಿತ ಪ್ರಯಾಣಿಕ ಬಸ್ಸಿಗೆ ಹೋಲಿಸಿದರೆ ವಿರಾಮದಲ್ಲಿದ್ದಾನೆ, ಆದರೆ ರಸ್ತೆಗೆ ಹೋಲಿಸಿದರೆ ಚಲಿಸುತ್ತಿದ್ದಾನೆ.","t8":"ಏಕರೂಪ ವೃತ್ತೀಯ ಚಲನೆ: ದಾರಕ್ಕೆ ಕಟ್ಟಿ ತಿರುಗಿಸುವ ಕಲ್ಲು ಅಥವಾ ವೃತ್ತಾಕಾರದ ಹಾದಿಯಲ್ಲಿ ಓಡುವ ಓಟಗಾರ ಒಂದೇ ಜವದಲ್ಲಿ ಚಲಿಸುತ್ತಾನೆ, ಆದರೆ ದಿಕ್ಕು ಪ್ರತಿ ಕ್ಷಣ ಬದಲಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ವೇಗ ಬದಲಾಗುತ್ತದೆ: ವೇಗೋತ್ಕರ್ಷ ಇದೆ.",
  "fsub":"u = ಆರಂಭಿಕ ವೇಗ · v = t ಕಾಲದ ನಂತರದ ವೇಗ · a = ವೇಗೋತ್ಕರ್ಷ · s = ಸ್ಥಾನಪಲ್ಲಟ = ut + ½at² · ವೇಗ-ಕಾಲ ನಕ್ಷೆಯ ಇಳಿಜಾರು = a, ಅದರ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ = s",
  "idea":"ಏಕರೂಪ ವೇಗೋತ್ಕರ್ಷದಲ್ಲಿ ವೇಗ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಅಷ್ಟೇ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ವೇಗ-ಕಾಲ ನಕ್ಷೆ ಸರಳರೇಖೆ, ದೂರ-ಕಾಲ ನಕ್ಷೆ ವಕ್ರರೇಖೆ. ವೇಗ-ಕಾಲ ನಕ್ಷೆಯ ಇಳಿಜಾರು ವೇಗೋತ್ಕರ್ಷ; ಅದರ ಕೆಳಗಿನ ವಿಸ್ತೀರ್ಣ ದೂರ.",
  "p.u":"ಆರಂಭಿಕ ವೇಗ u","p.a":"ವೇಗೋತ್ಕರ್ಷ a","p.T":"ಕಾಲ t",
  "ex.bus":"🚌 ಎರಡು ನಿಲ್ದಾಣಗಳ ನಡುವೆ ಬಸ್","ex.sprinter":"🏃 ಓಟಗಾರನ ಆರಂಭ","ex.car":"🚗 ಕಾರಿನ ಬ್ರೇಕ್ ದೂರ","ex.lift":"🛗 ಮೇಲೆ ಹೋಗುವ ಲಿಫ್ಟ್",
  "bus.o":"ಒಂದು ಬಸ್","sprinter.o":"ಒಬ್ಬ ಓಟಗಾರ","car.o":"ಒಂದು ಕಾರು","lift.o":"ಒಂದು ಲಿಫ್ಟ್",
  "v.v":"t ಕಾಲದಲ್ಲಿ ವೇಗ","v.s":"ಕ್ರಮಿಸಿದ ದೂರ","v.avg":"ಸರಾಸರಿ ಜವ s ÷ t","v.ts":"ನಿಲ್ಲುವ ಕಾಲ",
  "t1":"v = u + at = {u} + ({a} × {T}) = {v} m/s ({kmh} km/h).",
  "t2":"s = ut + ½at² = {u} × {T} + ½ × ({a}) × {T}² = {s} m. ಜವ ಬದಲಾಗುತ್ತಲೇ ಇರುವುದರಿಂದ ದೂರ-ಕಾಲ ನಕ್ಷೆಯಲ್ಲಿ ಇದು ವಕ್ರರೇಖೆ.",
  "t1s":"ಬ್ರೇಕ್: ಇದು t = u ÷ |a| = {ts} s ನಂತರ ನಿಲ್ಲುತ್ತದೆ, ಆದ್ದರಿಂದ {T} s ನಲ್ಲಿ v = 0 m/s. ಹಿಂದಕ್ಕೆ ಹೋಗುವುದಿಲ್ಲ.",
  "t2s":"ಬ್ರೇಕ್ ದೂರ s = u² ÷ 2|a| = {s} m: ವೇಗ-ಕಾಲ ನಕ್ಷೆಯ ಕೆಳಗಿನ ತ್ರಿಭುಜದ ವಿಸ್ತೀರ್ಣ.",
  "t3.bus":"ಕೇಳಿ: ಬಸ್ ಏಕರೂಪ ಜವದಲ್ಲಿ ಹೋಗುವಾಗ ವೇಗ-ಕಾಲ ನಕ್ಷೆ ಹೇಗಿರುತ್ತದೆ? (ಅಡ್ಡ ರೇಖೆ; ದೂರ-ಕಾಲ ನಕ್ಷೆ ಸರಳರೇಖೆಯಾಗುತ್ತದೆ.)",
  "t3.sprinter":"ಕೇಳಿ: ಆರಂಭದಲ್ಲಿ ಓಟಗಾರನ ವೇಗ-ಕಾಲ ರೇಖೆ ಕಡಿದಾಗಿದೆ. ಹೆಚ್ಚು ಕಡಿದಾದ ರೇಖೆ ಎಂದರೇನು? (ಹೆಚ್ಚು ವೇಗೋತ್ಕರ್ಷ.)",
  "t3.car":"ಕೇಳಿ: ಕಾರು ಎರಡರಷ್ಟು ಜವದಲ್ಲಿ ಹೋದರೆ ಬ್ರೇಕ್ ದೂರ ಎಷ್ಟು ಹೆಚ್ಚುತ್ತದೆ? (ನಾಲ್ಕರಷ್ಟು: s = u² ÷ 2a.)",
  "t3.lift":"ಕೇಳಿ: ಲಿಫ್ಟ್ ಮೇಲೆ ಹೋಗಲು ಆರಂಭಿಸಿದಾಗ ನಾವು ಸ್ವಲ್ಪ ಭಾರವಾದಂತೆ ಏಕೆ ಅನಿಸುತ್ತದೆ?",
  "t4.bus":"ನಗರದ ಬಸ್ ನಿಧಾನವಾಗಿ ಹೊರಡುತ್ತದೆ, ಸುಮಾರು 1 m/s², ಹಾಗಾಗಿ ನಿಂತ ಪ್ರಯಾಣಿಕರು ಬೀಳುವುದಿಲ್ಲ. {T} s ನಂತರ ಅದರ ಜವ {kmh} km/h.",
  "t4.sprinter":"ಉತ್ತಮ ಓಟಗಾರರು ಮೊದಲ ಕೆಲವು ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಬಲವಾಗಿ ತಳ್ಳುತ್ತಾರೆ; ಸುಮಾರು 60 m ನಲ್ಲಿ ಸುಮಾರು 12 m/s ತಲುಪಿ ನಂತರ ಆ ಜವವನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತಾರೆ.",
  "t4.car":"{uk} km/h ನಲ್ಲಿ ಚಾಲಕನಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲೂ ಸುಮಾರು 1 s ಬೇಕು; ಬ್ರೇಕ್ ಆರಂಭವಾಗುವ ಮೊದಲೇ {u} m ಮುಂದೆ ಹೋಗುತ್ತದೆ. ಸುರಕ್ಷಿತ ಅಂತರ ಇಡಿ.",
  "t4.lift":"ಲಿಫ್ಟ್‌ಗಳು ನಿಧಾನವಾಗಿ ಜವ ಹೆಚ್ಚಿಸಿ ಕಡಿಮೆ ಮಾಡುತ್ತವೆ (ಸುಮಾರು 1 m/s²), ನಡುವೆ ಏಕರೂಪ ಜವದಲ್ಲಿ ಚಲಿಸುತ್ತವೆ; ಹಾಗಾಗಿ ಪ್ರಯಾಣ ಸುಗಮ.",
  "q1":"ಫಲಕದಲ್ಲಿ: {o} {u} m/s ನಿಂದ ಆರಂಭಿಸಿ {a} m/s² ವೇಗೋತ್ಕರ್ಷದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. {T} s ನಂತರ ಅದರ ವೇಗ ಎಷ್ಟು, ಅದು ಎಷ್ಟು ದೂರ ಹೋಗಿದೆ?",
  "s.stop":"ಮೊದಲು t = u ÷ |a| = {ts} s ನಲ್ಲಿ ನಿಲ್ಲುತ್ತದೆ, ಅದರ ನಂತರ v = 0",
  "q2":"ಒಂದು ಕಾರು ವಿರಾಮದಿಂದ ಹೊರಟು {t} s ಕಾಲ {a} m/s² ವೇಗೋತ್ಕರ್ಷದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಅದರ ಜವ ಎಷ್ಟು, ಎಷ್ಟು ದೂರ ಹೋಗಿದೆ?",
  "q3":"{u} m/s ನಲ್ಲಿ ಹೋಗುತ್ತಿರುವ ಸ್ಕೂಟರ್ {a} m/s² ಮಂದನದೊಂದಿಗೆ ಬ್ರೇಕ್ ಹಾಕುತ್ತದೆ. ಅದರ ಬ್ರೇಕ್ ದೂರ ಎಷ್ಟು?",
  "q4":"ಒಂದು ರೈಲಿನ ವೇಗ {t} s ನಲ್ಲಿ {u} m/s ನಿಂದ {v} m/s ಆಗುತ್ತದೆ. ಅದರ ವೇಗೋತ್ಕರ್ಷ ಎಷ್ಟು?",
  "und.a":"{t} s ನಲ್ಲಿ {u} ನಿಂದ {v} m/s → a = {a} m/s²","und.bt":"{u} m/s ನಿಂದ {t} s ನಲ್ಲಿ ನಿಲ್ಲುವುದು → a = {a} m/s²","und.bs":"{u} m/s ನಿಂದ {s} m ನಲ್ಲಿ ನಿಲ್ಲುವುದು → a = {a} m/s²",
  "c.vt":"ವೇಗ-ಕಾಲ","c.st":"ದೂರ-ಕಾಲ","c.stop":"ನಿಲ್ಲುತ್ತದೆ"
 }
},
kw:{
  en:{law:["kinematics","equations of motion","equation of motion","v = u + at","v=u+at","s = ut","s=ut","motion graph","velocity-time","velocity–time","distance-time","distance–time","v-t graph","s-t graph","initial velocity","final velocity","m/s²","m/s2"],
    ex:{bus:["bus","bus stop"],sprinter:["sprinter","starting blocks","starting block"],car:["braking","brakes","brake","stopping distance"],lift:["lift ","lift,","elevator"]},
    param:{u:["velocity"],a:["acceleration"],T:["time"]},kb:["from rest","pulls away","brakes","braking","starting blocks","stops in","elevator"],rest:["from rest","at rest","standstill","pulls away","starting blocks"],brake:["brake","braking","stops in","to a stop","comes to rest"]},
  es:{law:["cinemática","ecuaciones del movimiento","mrua","velocidad inicial","velocidad final","gráfica velocidad","gráfica distancia","velocidad-tiempo"],
    ex:{bus:["autobús","parada","camión urbano"],sprinter:["velocista","tacos de salida"],car:["frena","frenado","distancia de frenado"],lift:["ascensor"]},
    param:{u:["velocidad"],a:["aceleración"],T:["tiempo"]},kb:["desde el reposo","frena","frenado","tacos de salida","ascensor"],rest:["reposo","parado","parada"],brake:["frena","frenado","se detiene","detenerse"]},
  hi:{law:["गति के समीकरण","प्रारंभिक वेग","अंतिम वेग","वेग-समय","दूरी-समय","गति के ग्राफ"],
    ex:{bus:["बस"],sprinter:["धावक","स्टार्ट ब्लॉक"],car:["ब्रेक"],lift:["लिफ्ट"]},
    param:{u:["वेग"],a:["त्वरण"],T:["समय"]},kb:["त्वरण","विराम से","ब्रेक","धावक","लिफ्ट","मी/से"],rest:["विराम","रुकी हुई","स्टॉप से"],brake:["ब्रेक","रुक"]},
  te:{law:["గమన సమీకరణ","తొలి వేగం","తుది వేగం","వేగ-కాల","దూర-కాల","గమన గ్రాఫ"],
    ex:{bus:["బస్సు","బస్ "],sprinter:["పరుగు వీరు","స్ప్రింటర"],car:["బ్రేక"],lift:["లిఫ్ట"]},
    param:{u:["వేగం"],a:["త్వరణం"],T:["కాలం"]},kb:["త్వరణ","నిశ్చల స్థితి","బ్రేక","లిఫ్ట","మీ/సె"],rest:["నిశ్చల","విరామ స్థితి"],brake:["బ్రేక","ఆగుతుంది","ఆగిపో"]},
  ta:{law:["இயக்கச் சமன்பாடு","தொடக்கத் திசைவேகம்","இறுதித் திசைவேகம்","திசைவேகம்-நேரம்","தொலைவு-நேரம்","இயக்க வரைபட"],
    ex:{bus:["பேருந்து","பஸ்"],sprinter:["ஓட்ட வீரர","ஓட்டப்பந்தய"],car:["பிரேக","தடை இடு"],lift:["மின்தூக்கி","லிஃப்ட"]},
    param:{u:["திசைவேகம்"],a:["முடுக்கம்"],T:["நேரம்"]},kb:["முடுக்க","ஓய்வு நிலை","பிரேக","மின்தூக்கி","மீ/வி"],rest:["ஓய்வு நிலை","நிறுத்தத்திலிருந்து"],brake:["பிரேக","தடை இடு","நிற்கிறது","நின்றுவிடு"]},
  kn:{law:["ಚಲನೆಯ ಸಮೀಕರಣ","ಆರಂಭಿಕ ವೇಗ","ಅಂತಿಮ ವೇಗ","ವೇಗ-ಕಾಲ","ದೂರ-ಕಾಲ","ಚಲನೆಯ ನಕ್ಷೆ"],
    ex:{bus:["ಬಸ್"],sprinter:["ಓಟಗಾರ","ಸ್ಪ್ರಿಂಟರ"],car:["ಬ್ರೇಕ"],lift:["ಲಿಫ್ಟ"]},
    param:{u:["ವೇಗ"],a:["ವೇಗೋತ್ಕರ್ಷ"],T:["ಕಾಲ"]},kb:["ವೇಗೋತ್ಕರ್ಷ","ವಿರಾಮದಿಂದ","ಬ್ರೇಕ","ಓಟಗಾರ","ಲಿಫ್ಟ","ಮೀ/ಸೆ"],rest:["ವಿರಾಮ","ನಿಶ್ಚಲ","ನಿಲ್ದಾಣದಿಂದ"],brake:["ಬ್ರೇಕ","ನಿಲ್ಲುತ್ತ"]}
}
});
})(window.TB);
