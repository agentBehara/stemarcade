// Cybersecurity: password strength (entropy), ciphers, phishing awareness, two-factor login — STEM Arcade Teacher Board topic.
// Protective framing only. One file = one topic. How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='cyber', tx=TB.tr(ID);
const RATE=1e9; // guesses a second for the comparison (one fast computer)
const CH='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&*+-=?@^_~.,:;<>()[]{}/|';
const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
const pow10=lg=>lg<9?fmt(Math.round(Math.pow(10,lg))):'10^'+Math.floor(lg);
const human=(lg)=>{ // lg = log10(seconds)
  if(lg<0) return tx('u.less'); const s=Math.pow(10,lg);
  if(s<60) return fmt(s,1)+' s'; if(s<3600) return fmt(s/60,1)+' '+tx('u.min'); if(s<86400) return fmt(s/3600,1)+' '+tx('u.h');
  if(s<3.156e7) return fmt(s/86400,0)+' '+tx('u.d'); const y=lg-Math.log10(3.156e7); return (y<6?fmt(Math.pow(10,y),0):'10^'+Math.floor(y))+' '+tx('u.y'); };
const PH={prize:['f1','f3','f4'],bank:['f1','f2','f4'],friend:['f2','f3','f4']};
const pm=(b,e,m)=>{ let x=1; for(let i=0;i<e;i++) x=(x*b)%m; return x; };
const RS=r=>{ const m=Math.min(r.L,32), c=pm(m,3,33); return {m,c,d:pm(c,7,33)}; };
TB.topic({
id:ID, subj:'math', ord:123, short:'H = L × log₂ N',
hint:[],
route:[{kw:'cy',s:10}],
formula:'H = L × log₂ N  ·  N^L',
params:{ L:{l:'p.L',u:'',min:1,max:24,step:1}, N:{l:'p.N',u:'',min:2,max:95,step:1} },
examples:[
  {id:'pin',set:{L:4,N:10}},
  {id:'school',set:{L:8,N:62}},
  {id:'phrase',set:{L:20,N:26}},
  {id:'caesar',set:{L:3,N:26}},
  {id:'phish',set:{L:10,N:62}},
  {id:'twofa',set:{L:8,N:62}},
  {id:'pubkey',set:{L:7,N:62}}
],
calc(p){ const L=Math.round(clamp(+p.L||1,1,24)), N=Math.round(clamp(+p.N||2,2,95)), H=L*Math.log2(N), lg=L*Math.log10(N), H2=H+Math.log2(1e6);
  return {L,N,H,lg,tlg:lg-Math.log10(RATE),H2,k:((L%26)+26)%26}; },
vals(p,r,ex){ if(ex.id==='pubkey'){ const k=RS(r); return [['m',String(k.m)],['c = m³ % 33',String(k.c)],[tx('v.pub'),'(3, 33)'],[tx('v.priv'),'7']]; }
  if(ex.id==='caesar') return [[tx('v.key'),String(r.k)],[tx('v.keys'),'25'],[tx('v.sub'),'26! ≈ 4 × 10^26']];
  const v=[[tx('p.L'),fmt(r.L)],[tx('p.N'),fmt(r.N)],[tx('v.comb'),'N^L = '+pow10(r.lg)],[tx('v.H'),fmt(r.H,1)+' '+tx('u.bits')],[tx('v.t'),human(r.tlg)]];
  if(ex.id==='twofa') v.push([tx('v.H2'),fmt(r.H2,1)+' '+tx('u.bits')]); return v; },
simpleL:['en','es','hi','te','ta','kn'], // languages that have the simple steps
simple(p,r,ex){ const S=(k,v)=>tx('sw.'+k,v), out=[], id=ex.id, L=fmt(r.L), N=fmt(r.N), big=r.lg>=15, pl=(n,w)=>S(w+(n===1?'1':''),{n:fmt(n)});
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}; the time words come from the board's u.* keys.
  const cnt=big?S('cntBig',{e:Math.floor(r.lg)}):fmt(Math.round(Math.pow(10,r.lg))), tm=human(r.tlg), tm2=tm.replace(/10\^(\d+)/,(m,e)=>+e<=9?fmt(10**+e):S('zeros',{e}));
  if(id==='caesar'){ const k=r.k, A=AZ[k], Z=AZ[(25+k)%26];
    out.push(S(k===1?'cz01':'cz0',{k}));
    out.push(S('cz1',{A,B:AZ[(1+k)%26],Z,k}));
    out.push(S('cz2'));
    out.push(S('cz3'));
    out.push(S('czTry')); return out; }
  if(id==='pubkey'){ const k=RS(r);
    out.push(S('pk0',{m:k.m}));
    out.push(S('pk1'));
    out.push(S('pk2',{m:k.m,m3:fmt(k.m**3),c:k.c}));
    out.push(S('pk3',{m:k.m,c:k.c}));
    out.push(S('pk4'));
    out.push(S('pkTry')); return out; }
  const len=id==='pin'?pl(r.L,'plc'):id==='phrase'?pl(r.L,'let'):pl(r.L,'chr'), note=w=>' '+S(w);
  const st={pin:()=>S('st_pin',{len,N,x:r.N===10?note('n10'):''}),school:()=>S('st_school',{len,N,x:r.N===62?note('n62'):''}),phrase:()=>S('st_phrase',{len,N,x:r.N===26?note('n26'):''}),
    phish:()=>S('st_phish',{len,N}),twofa:()=>S('st_twofa',{len,N})}[id];
  out.push(st?st():S('st_other',{L,N}));
  out.push(S('strong'));
  out.push(S(r.L===1?'mult1':'mult',{N,L,cnt,H:fmt(r.H,1)}));
  out.push((r.tlg<0?S('gUnder'):S('gAbout',{t:tm2}))+(r.tlg<Math.log10(86400)?' '+S('weak'):''));
  if(id==='pin') out.push(S('aPin'));
  else if(id==='phish') out.push(S('aPhish'));
  else if(id==='twofa') out.push(S('aTwofa',{H:fmt(r.H2,1)}));
  else out.push(S('aOther'));
  out.push(S('try'));
  return out; },
talk(p,r,ex){ const id=ex.id, o={L:fmt(r.L),N:fmt(r.N),H:fmt(r.H,1),c:pow10(r.lg),t:human(r.tlg),k:String(r.k),H2:fmt(r.H2,1)};
  if(id==='pubkey'){ const k=RS(r); o.m=String(k.m); o.c=String(k.c); return [tx('t1.pubkey',o),tx('t2.pubkey'),tx('t3.pubkey'),tx('t4'),tx('t5'),tx('t6'),tx('t7')]; }
  return [tx(id==='caesar'?'t1c':'t1',o),tx('t2.'+id,o),tx('t3.'+id),tx('t4'),tx('t5'),tx('t6'),tx('t7')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, T=done?0:t;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,28,THEME.gold,17);
  if(id==='pubkey'){ const k=RS(r), ph=done?4:Math.floor(T*0.8)%5, bx=80+Math.min(ph,3)*130;
    txt(c,'👧 A',70,120,ink,26); txt(c,'👦 B',530,120,ink,26);
    c.fillStyle='#8d6e63'; rr(c,bx,200,90,70,10); c.fill(); txt(c,ph>=1&&ph<4?'🔒':'🔓',bx+45,180,ink,30); txt(c,ph>=1?'c = '+k.c:'m = '+k.m,bx+45,236,'#fff',16);
    [[tx('pk.s1'),0],[tx('pk.s2'),1],[tx('pk.s3'),2],[tx('pk.s4'),3]].forEach(([l,i])=>txt(c,(i+1)+'. '+l,40,320+i*36,i===Math.min(ph,3)?THEME.gold:THEME.muted,15,'left',540));
    label(c,'🔑 '+tx('v.pub')+' (3, 33)',150,480,THEME.good,14); label(c,'🗝️ '+tx('v.priv')+' 7',450,480,THEME.force,14);
    readout(c,['m = '+k.m,'c = m³ % 33 = '+k.m+'³ % 33 = '+k.c,'c⁷ % 33 = '+k.d+(k.d===k.m?' ✔':''),tx('pk.pct')],620,90);
    txt(c,tx('pk.tip'),782,320,THEME.good,14,'center',320); return; }
  if(id==='caesar'){
    const k=r.k, sh=done?k:Math.min(k,(T*2)%(k+3));
    txt(c,tx('c.plain'),40,120,THEME.muted,13,'left'); txt(c,tx('c.secret'),40,250,THEME.muted,13,'left');
    for(let i=0;i<26;i++){ const x=40+i*21.5; txt(c,AZ[i],x+10,150,ink,16); const j=(i+Math.round(sh))%26; txt(c,AZ[j],x+10,220,THEME.vel,16); if(i<6) arrow(c,x+10,162,x+10,206,THEME.muted,'',2); }
    const msg='HELLO'; label(c,tx('c.msg'),300,300,THEME.muted,13);
    for(let i=0;i<msg.length;i++){ const a=AZ.indexOf(msg[i]), b=AZ[(a+k)%26], x=180+i*54;
      c.fillStyle=THEME.panel; rr(c,x,320,44,44,8); c.fill(); txt(c,msg[i],x+22,342,ink,22);
      c.fillStyle=THEME.panel; rr(c,x,400,44,44,8); c.fill(); txt(c,done||T%4>1.5?b:'?',x+22,422,THEME.vel,22); arrow(c,x+22,366,x+22,396,THEME.muted,'',2); }
    label(c,tx('c.shift',{k:String(k)}),300,480,THEME.gold,15);
    readout(c,[tx('c.keys1'),tx('c.keys2'),tx('c.keys3')],620,70);
    const bars=[[25,'c.k25'],[4e26,'c.k26']]; bars.forEach(([v,kk],i)=>{ const w=Math.max(8,300*Math.log10(v)/27); c.fillStyle=i?THEME.good:THEME.force; rr(c,630,250+i*70,w,26,6); c.fill(); txt(c,tx(kk),630,240+i*70,ink,13,'left',310); });
    return;
  }
  if(id==='phish'){
    c.fillStyle='#263238'; rr(c,60,60,280,440,26); c.fill(); c.fillStyle='#eceff1'; rr(c,74,90,252,380,10); c.fill();
    const msgs=['c.m1','c.m2','c.m3','c.m4'], flags=['c.f1','c.f2','c.f3','c.f4'];
    msgs.forEach((m,i)=>{ c.fillStyle='#ffffff'; rr(c,86,110+i*86,228,70,10); c.fill(); txt(c,tx(m),200,145+i*86,'#1e2240',14,'center',212); });
    const shown=done?4:Math.floor(T*0.8)%6;
    flags.forEach((f,i)=>{ if(i>=shown) return; c.strokeStyle=THEME.force; c.lineWidth=3; rr(c,82,106+i*86,236,78,12); c.stroke(); arrow(c,330,145+i*86,380,145+i*86,THEME.force,'',3); label(c,'🚩 '+tx(f),390,145+i*86,THEME.force,14,'left'); });
    readout(c,[tx('c.do1'),tx('c.do2'),tx('c.do3')],620,380);
    readout(c,[tx('c.pw',{H:fmt(r.H,1)}),tx('c.pw2')],620,60);
    return;
  }
  // password lock: L slots spinning through the N symbols
  const n=Math.min(r.L,16), sw=Math.min(34,520/n), x0=300-n*sw/2;
  c.fillStyle=THEME.panel; rr(c,x0-20,90,n*sw+40,90,14); c.fill();
  for(let i=0;i<n;i++){ const j=done?(i*17+3)%r.N:Math.floor(T*12+i*7)%r.N; txt(c,CH[j%CH.length],x0+i*sw+sw/2,135,THEME.gold,Math.min(28,sw*0.8)); }
  if(r.L>16) txt(c,'… +'+(r.L-16),300,200,THEME.muted,13);
  // shackle of the padlock
  c.strokeStyle=THEME.muted; c.lineWidth=10; c.beginPath(); c.arc(300,90,46,Math.PI,0); c.stroke();
  // strength bar (bits)
  const lev=r.H<28?0:r.H<36?1:r.H<60?2:3, cols=[THEME.force,THEME.fric,THEME.gold,THEME.good];
  txt(c,tx('c.strength'),40,240,THEME.muted,13,'left'); c.fillStyle=THEME.grid; c.fillRect(40,256,520,26);
  const g=done?1:clamp((T%5)/2,0,1); c.fillStyle=cols[lev]; c.fillRect(40,256,520*Math.min(1,r.H/128)*g,26);
  [28,36,60].forEach(b=>{ c.fillStyle=ink; c.fillRect(40+520*b/128,252,2,34); });
  label(c,fmt(r.H,1)+' '+tx('u.bits')+' · '+tx('lv'+lev),300,306,cols[lev],15);
  // comparison bars
  const C=[[13.3,'c.cpin'],[47.6,'c.cschool'],[94,'c.cphrase'],[r.H,'c.cnow']];
  C.forEach(([b,k],i)=>{ const y=350+i*44; txt(c,tx(k),40,y,i===3?THEME.gold:THEME.muted,13,'left',250); c.fillStyle=i===3?THEME.gold:THEME.vel; c.fillRect(300,y-9,Math.max(3,260*Math.min(1,b/128)),18); txt(c,fmt(b,0),300+Math.max(3,260*Math.min(1,b/128))+18,y,ink,12); });
  if(id==='twofa'){ c.fillStyle='#263238'; rr(c,640,330,110,190,16); c.fill(); c.fillStyle='#e3f2fd'; rr(c,650,350,90,140,8); c.fill();
    const code=String(100000+((r.L*7919+r.N*104729)%900000)); txt(c,code.slice(0,3)+' '+code.slice(3),695,410,'#1e2240',18); txt(c,'⏱',695,450,'#1e2240',18);
    const st=done?2:Math.floor(T*0.8)%3; ['c.s1','c.s2','c.s3'].forEach((k,i)=>txt(c,(i<=st?'✔ ':'· ')+tx(k),770,360+i*40,i<=st?THEME.good:THEME.muted,13,'left',180)); }
  readout(c,['H = L × log₂ N','= '+fmt(r.L)+' × log₂ '+fmt(r.N)+' = '+fmt(r.H,1),'N^L = '+pow10(r.lg),tx('c.time'),human(r.tlg)].concat(id==='twofa'?['+ '+tx('c.code')+' ≈ '+fmt(r.H2,1)]:[]),620,60);
},
problems(p,r,ex){
  const id=ex.id;
  if(id==='pubkey'){ const k=RS(r); const L2=pick([2,4,5,8,10]), c2=pm(L2,3,33);
    return [{from:true,q:tx('q1.pubkey',{m:String(k.m)}),steps:[`${k.m}³ = ${k.m*k.m*k.m};  ${k.m*k.m*k.m} % 33 = ${k.c}`,`${k.c}⁷ % 33 = ${k.d}`,tx('s1.pubkey')],ans:tx('a1.pubkey',{c:String(k.c),m:String(k.d)})},
      {q:tx('q1.pubkey',{m:String(L2)}),steps:[`${L2}³ % 33 = ${c2}`,`${c2}⁷ % 33 = ${pm(c2,7,33)}`],ans:tx('a1.pubkey',{c:String(c2),m:String(pm(c2,7,33))})},
      {q:tx('q2.pubkey'),steps:[tx('s2.pubkey'),tx('s2b.pubkey')],ans:tx('a2.pubkey')},
      {q:tx('q7.'+pick([0,1,2])),steps:[tx('s7a'),tx('s7b')],ans:tx('a7')}]; }
  const cur=id==='caesar'?{from:true,q:tx('q1c',{k:String(r.k)}),steps:[tx('s1c',{k:String(r.k)}),'A → '+AZ[r.k]+' ,  B → '+AZ[(1+r.k)%26]],ans:'A → '+AZ[r.k]}
    :{from:true,q:tx('q1',{L:fmt(r.L),N:fmt(r.N)}),steps:['N^L = '+fmt(r.N)+'^'+fmt(r.L)+' = '+pow10(r.lg),'H = '+fmt(r.L)+' × log₂ '+fmt(r.N)+' = '+fmt(r.H,1),tx('s1t',{t:human(r.tlg)})],ans:tx('a1',{c:pow10(r.lg),H:fmt(r.H,1)})};
  const L2=pick([4,5,6]);
  const q2={q:tx('q2',{L:L2}),steps:['10^'+L2+' = '+fmt(Math.pow(10,L2)),'10^6 ÷ 10^4 = 100'],ans:tx('a2',{n:fmt(Math.pow(10,L2))})};
  const N3=pick([26,52,62,94]), L3=pick([8,12,16]);
  const q3={q:tx('q3',{N:N3,L:L3}),steps:['log₂ '+N3+' ≈ '+fmt(Math.log2(N3),2),'H = '+L3+' × '+fmt(Math.log2(N3),2)+' ≈ '+fmt(L3*Math.log2(N3),1)],ans:tx('a3',{H:fmt(L3*Math.log2(N3),1)})};
  const W=pick(['CAT','SUN','SAFE','CODE']), k4=pick([1,2,3,5]), E=W.split('').map(ch=>AZ[(AZ.indexOf(ch)+k4)%26]);
  const q4={q:tx('q4',{w:W.split('').join(' '),k:k4}),steps:[tx('s4',{k:k4}),W.split('').map((ch,i)=>ch+'→'+E[i]).join(', ')],ans:E.join(' ')};
  const sc=pick(['prize','bank','friend']);
  const q5={q:tx('q5.'+sc),steps:PH[sc].map(f=>'🚩 '+tx('c.'+f)),ans:tx('a5')};
  const b6=pick([30,40,50]);
  const q6={q:tx('q6',{b:b6}),steps:['log₂ 1 000 000 ≈ 20',tx('s6',{b:b6,c:b6+20})],ans:tx('a6')};
  const q7={q:tx('q7.'+pick([0,1,2])),steps:[tx('s7a'),tx('s7b')],ans:tx('a7')};
  return [cur,q2,q3,q4,q5,q6,q7];
},
parse(q,nums,setP,x){ const low=x.raw.toLowerCase(), K=x.KW, st=(s,l)=>(l||[]).some(w=>s.startsWith(w)), en=(s,l)=>(l||[]).some(w=>s.endsWith(w));
  nums.filter(n=>!n.kind).forEach(n=>{ const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim(), b=low.slice(Math.max(0,n.at-24),n.at).trim();
    if(st(a,K.sym)||(!st(a,K.len)&&en(b,K.symb))){ setP('N',n.v); n.kind='used'; }
    else if(st(a,K.len)||en(b,K.lenb)){ setP('L',n.v); n.kind='used'; } });
  const left=nums.filter(n=>!n.kind); if(left[0]){ setP('L',left[0].v); left[0].kind='used'; } },
tests:[
  ["en","password strength of a 4 digit phone PIN: 10 symbols","pin",{"L":4,"N":10}],
  ["en","school login password: 8 characters from 62 symbols, password strength","school",{"L":8,"N":62}],
  ["en","passphrase of 20 lowercase letters, 26 symbols, password entropy","phrase",{"L":20,"N":26}],
  ["en","caesar cipher with shift 3","caesar",{"L":3}],
  ["en","spot the phishing message, password of 10 characters","phish",{"L":10}],
  ["en","two-factor login: password of 8 characters from 62 symbols plus a one-time code","twofa",{"L":8,"N":62}],
  ["es","contraseña escolar de 8 caracteres con 62 símbolos, seguridad de la contraseña","school",{"L":8,"N":62}],
  ["es","cifrado césar con desplazamiento 5","caesar",{"L":5}],
  ["hi","फ़ोन का 4 अंकों का पिन, 10 चिह्न, पासवर्ड की मज़बूती","pin",{"L":4,"N":10}],
  ["hi","फ़िशिंग संदेश पहचानो, पासवर्ड 10 अक्षर","phish",{"L":10}],
  ["te","పాఠశాల పాస్‌వర్డ్ 8 అక్షరాలు, 62 గుర్తులు, పాస్‌వర్డ్ బలం","school",{"L":8,"N":62}],
  ["te","సీజర్ సాంకేతిక లిపి, మార్పు 3","caesar",{"L":3}],
  ["ta","இரு-படி உள்நுழைவு: கடவுச்சொல் 8 எழுத்துகள், 62 குறியீடுகள்","twofa",{"L":8,"N":62}],
  ["ta","கைபேசி பின்: 4 இலக்கம், 10 குறியீடுகள், கடவுச்சொல் வலிமை","pin",{"L":4,"N":10}],
  ["kn","ಪಾಸ್‌ವರ್ಡ್ ವಾಕ್ಯ 20 ಅಕ್ಷರ, 26 ಚಿಹ್ನೆ, ಪಾಸ್‌ವರ್ಡ್ ಬಲ","phrase",{"L":20,"N":26}],
  ["kn","ಫಿಶಿಂಗ್ ಸಂದೇಶ ಗುರುತಿಸಿ, ಪಾಸ್‌ವರ್ಡ್ 10 ಅಕ್ಷರ","phish",{"L":10}],
  ["en", "public-key encryption: the open padlock, encrypt the number 7", "pubkey", {"L": 7}],
  ["es", "cifrado de clave pública: el candado abierto", "pubkey", {}],
  ["hi", "सार्वजनिक कुंजी कूटलेखन: खुला ताला", "pubkey", {}],
  ["te", "పబ్లిక్ కీ గూఢలేఖనం: తెరిచిన తాళం", "pubkey", {}],
  ["ta", "பொதுச் சாவி மறையாக்கம்: திறந்த பூட்டு", "pubkey", {}],
  ["kn", "ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಗೂಢಲಿಪೀಕರಣ: ತೆರೆದ ಬೀಗ", "pubkey", {}]
],
i18n:{
 en:{
  "sw.cntBig":"about 1 followed by {e} zeros","sw.zeros":"1 followed by {e} zeros","sw.cz0":"A secret note uses a <b>Caesar cipher</b>: every letter moves {k} places along the alphabet (the \"key\" is {k}).","sw.cz01":"A secret note uses a <b>Caesar cipher</b>: every letter moves {k} place along the alphabet (the \"key\" is {k}).","sw.cz1":"So A becomes {A}, B becomes {B}, and the alphabet wraps round: Z becomes {Z}. To read it, move each letter {k} back.","sw.cz2":"But there are only <b>25</b> possible shifts. Anyone can try them all by hand in a few minutes, so this code is <b>weak</b>.","sw.cz3":"Real codes use keys with so many possibilities that even the fastest computers could never try them all.","sw.czTry":"Try it: move the length L slider (here it sets the shift) and watch the blue secret letters change.","sw.pk0":"A wants to send the secret number {m} to B. B has posted an open padlock for everyone: the <b>public key</b> (3, 33).","sw.pk1":"<b>Public-key</b> codes use two keys: the public one can only lock, and only the private one, kept secret, can unlock.","sw.pk2":"Lock: {m} × {m} × {m} = {m3}. Divide by 33 and keep the remainder (what is left over): <b>{c}</b>. Anyone can see {c}.","sw.pk3":"Unlock: B multiplies 7 copies of {c} together (7 is the private key) and keeps the remainder after dividing by 33. Out comes {m} again.","sw.pk4":"Real keys are hundreds of digits long, so nobody can work out the private key from the public one.","sw.pkTry":"Try it: move the length L slider to change the secret number and watch the locked number c change.","sw.plc":"{n} places","sw.plc1":"1 place","sw.chr":"{n} characters","sw.chr1":"1 character","sw.let":"{n} letters","sw.let1":"1 letter","sw.st_pin":"A phone PIN is {len} long, and each place can be any of {N} symbols{x}.","sw.n10":"(the digits 0 to 9)","sw.st_school":"A school login password is {len} long, and each can be any of {N} symbols{x}.","sw.n62":"(small letters, capitals and digits)","sw.st_phrase":"A passphrase is {len} long, and each place can be any of {N} symbols{x}.","sw.n26":"(the small letters a to z)","sw.st_phish":"A trick message (phishing) wants your password: {len}, each one of {N} symbols.","sw.st_twofa":"To log in you need a password, {len} from {N} symbols, plus a 6-digit code from your phone.","sw.st_other":"A password is {L} long with {N} symbols per place.","sw.strong":"A password is strong when there are <b>too many</b> possible passwords to try. Each extra place multiplies the number of possibilities.","sw.mult":"{N} multiplied by itself {L} times = <b>{cnt}</b> possible passwords. That is a strength of {H} bits (every extra bit doubles the guesses needed).","sw.mult1":"{N} multiplied by itself {L} time = <b>{cnt}</b> possible passwords. That is a strength of {H} bits (every extra bit doubles the guesses needed).","sw.gUnder":"A computer guessing a billion times a second would need <b>under 1 second</b> to try them all.","sw.gAbout":"A computer guessing a billion times a second would need about <b>{t}</b> to try them all.","sw.weak":"That is <b>weak</b>.","sw.aPin":"That is why phones lock after a few wrong PINs. Never use a birthday.","sw.aPhish":"But even a strong password is useless if you type it into a fake page. Stop, check another way, and tell an adult.","sw.aTwofa":"With the code it becomes about {H} bits, and a stolen password alone is not enough.","sw.aOther":"Use a different password for each account, so one leak does not open them all.","sw.try":"Try it: make the length L longer and watch the strength bar grow much faster than adding more symbols.",
  "name":"Cybersecurity: Strong Passwords, Ciphers & Staying Safe Online",
  "fsub":"H = strength in bits, L = length, N = number of possible symbols for each place; N^L = number of possible passwords — every extra bit doubles the guesses needed",
  "idea":"A password is strong when there are too many possibilities to try. Each place can hold N symbols, so a password of length L has N^L possibilities, or H = L × log₂ N bits. Length helps most. Strong passwords, two-factor login, updates and careful clicking together keep accounts and personal data safe.",
  "p.L":"length L","p.N":"symbols per place N",
  "ex.pin":"🔢 Phone PIN","ex.school":"🔑 School login password","ex.phrase":"📝 Long passphrase","ex.caesar":"🔐 Caesar cipher secret note","ex.phish":"🎣 Spot the phishing message","ex.twofa":"📲 Two-factor login",
  "v.comb":"possible passwords","v.H":"strength H","v.t":"time to try them all (10^9 a second)","v.H2":"with a 6-digit code","v.key":"shift key","v.keys":"possible Caesar keys","v.sub":"keys of a full letter swap",
  "u.bits":"bits","u.less":"under 1 s","u.min":"min","u.h":"hours","u.d":"days","u.y":"years",
  "lv0":"weak","lv1":"fair","lv2":"good","lv3":"strong",
  "t1":"Length {L} with {N} symbols per place gives N^L = {c} possible passwords, a strength of {H} bits.",
  "t1c":"A Caesar cipher shifts every letter by the same key: with key {k}, A becomes the letter {k} places later.",
  "t2.pin":"A computer trying a billion guesses a second would need about {t}; that is why phones lock or slow down after a few wrong PINs.",
  "t2.school":"Trying every one of them at a billion a second takes about {t}. Adding length beats adding odd symbols: each extra character multiplies the possibilities by {N}.",
  "t2.phrase":"Long and easy to remember: about {t} to try them all. Several random, unrelated words make a passphrase that is both strong and memorable.",
  "t2.caesar":"There are only 25 possible shifts, so anyone can try them all by hand in minutes. A full letter swap has 26! ≈ 4 × 10^26 keys, and modern encryption uses keys of 128 bits or more.",
  "t2.phish":"Even a {H}-bit password is useless if you type it into a fake page. Phishing tricks people, not computers, so the defence is to pause and check.",
  "t2.twofa":"The password alone is {H} bits; with a 6-digit code that changes every 30 s it becomes about {H2} bits, and a stolen password alone is not enough.",
  "t3.pin":"Ask: how many times more PINs are there with 6 digits than with 4? (10 × 10 = 100 times.) Why should a PIN not be a birthday?",
  "t3.school":"Ask: why should each account have a different password? (If one site leaks, the others stay safe.) A password manager can remember them.",
  "t3.phrase":"Ask: which is stronger, 'Tr0ub!e' or four random words? Count: length usually wins.",
  "t3.caesar":"Ask: how could you break a Caesar cipher without the key? (Try all 25 shifts, or look for the most common letter.) This is why real encryption uses huge key spaces.",
  "t3.phish":"Ask: a message says your account will close in 10 minutes unless you click. What are the red flags, and who could you check with?",
  "t3.twofa":"Ask: what is the trade-off? (One more step each login and a phone to carry, for much better security.) Security choices always balance safety, cost and ease of use.",
  "t4":"Protect data three ways: physical (lock the screen, keep devices with you), digital (updates, antivirus, backups, two-factor login) and behaviour (don't share passwords, think before you click, tell an adult).",
  "t5":"Malware is harmful software, such as viruses or ransomware, that can steal or lock files. Install apps only from official stores, keep updates on and back up important work. Share less personal information online: public posts can stay forever.",
  "q1":"On the board: a password has length {L} and each place can be one of {N} symbols. How many passwords are possible, and what is its strength in bits?",
  "s1t":"At a billion guesses a second, trying them all takes about {t}.",
  "a1":"N^L = {c} passwords; H = {H} bits",
  "q1c":"On the board: a Caesar cipher uses shift {k}. What does the letter A become? How many different shifts are there to try?",
  "s1c":"Move {k} places along the alphabet:",
  "q2":"How many different {L}-digit PINs are there? How many times more does a 6-digit PIN have than a 4-digit PIN?",
  "a2":"{n} PINs; a 6-digit PIN has 100 times more than a 4-digit PIN",
  "q3":"A password uses {N} possible symbols for each of its {L} places. What is its strength H in bits?",
  "a3":"{H} bits of strength",
  "q4":"Encrypt the word {w} with a Caesar shift of {k}.",
  "s4":"Move each letter {k} places forward in the alphabet:",
  "q5.prize":"A message says: 'You won a free phone! Click this link in 10 minutes and enter your password.' What are the warning signs, and what should you do?",
  "q5.bank":"An email that looks like it is from a bank says: 'Problem with your account. Reply with your PIN and the code we send you.' What are the warning signs, and what should you do?",
  "q5.friend":"A friend's account suddenly messages: 'I'm stuck, send me money at this strange link.' What are the warning signs, and what should you do?",
  "a5":"don't click or reply; check with the person or company in another way (call them, use the official app); tell an adult; report and delete the message",
  "q6":"A password has a strength of {b} bits. Two-factor login adds a 6-digit code. About how much stronger is the login?",
  "s6":"{b} + 20 = {c} bits; each bit doubles the guesses, and 2^20 ≈ 1 000 000",
  "a6":"about 20 bits more: about a million times more guesses",
  "c.plain":"plain","c.secret":"secret","c.msg":"message","c.shift":"shift = {k}","c.keys1":"Caesar: 25 keys","c.keys2":"try all by hand","c.keys3":"→ weak",
  "c.k25":"Caesar: 25 keys","c.k26":"letter swap: 26! ≈ 4 × 10^26 keys",
  "c.m1":"🎉 You won a prize!","c.m2":"⏰ Answer in 10 minutes!","c.m3":"🔗 unknown link","c.m4":"🔑 send password and code",
  "c.f1":"rush and pressure","c.f2":"unexpected sender","c.f3":"strange link","c.f4":"asks for secrets",
  "c.do1":"✋ stop: don't click","c.do2":"📞 check another way","c.do3":"🧑‍🏫 tell an adult",
  "c.pw":"your password: {H} bits","c.pw2":"useless if you give it away",
  "c.strength":"strength in bits","c.cpin":"4-digit PIN","c.cschool":"8 letters and digits","c.cphrase":"20 lower-case letters","c.cnow":"on the board",
  "c.time":"time to try all:","c.code":"6-digit code","c.s1":"password ✔","c.s2":"code from phone","c.s3":"logged in",
  "ex.pubkey":"🔐 Public-key encryption: the open padlock",
  "v.pub":"public key",
  "v.priv":"private key",
  "pk.s1":"B sends A an open padlock (public key)",
  "pk.s2":"A locks the message: c = m³ % 33",
  "pk.s3":"the locked box travels; anyone may see it",
  "pk.s4":"only B's private key 7 opens it",
  "pk.pct":"% = remainder after dividing",
  "pk.tip":"lock with the public key, open with the private one",
  "t1.pubkey":"A wants to send the number {m}. She locks it with B's public key: c = {m}³ % 33 = {c}. Anyone can see {c}, but only B's private key turns it back into {m}.",
  "t2.pubkey":"Public-key encryption uses a key pair: the public key locks, the private key unlocks. Real keys use numbers hundreds of digits long, so working out the private key would take far too long.",
  "t3.pubkey":"Ask: why can B post the open padlock for the whole world, but must never share the private key?",
  "t6":"Programs must validate input: check that an age is a number from 0 to 120, limit text length and reject unexpected characters. Unchecked input is how many attacks on programs begin.",
  "t7":"Compare protections: encryption hides data, authentication (passwords, 2FA) proves who you are, access control limits what each user may do, and updates fix known holes.",
  "q1.pubkey":"Public key (e = 3, n = 33), private key d = 7. Encrypt m = {m}, then decrypt the result.",
  "s1.pubkey":"decrypting gives the original message back",
  "a1.pubkey":"c = {c}; decrypted m = {m}",
  "q2.pubkey":"Why is it safe to share a public key but not a private key?",
  "s2.pubkey":"the public key can only lock (encrypt)",
  "s2b.pubkey":"the private key unlocks; anyone holding it can read the messages",
  "a2.pubkey":"the public key only locks; keep the private key secret",
  "q7.0":"A form asks for age. Which input should the program reject: 15, −4 or 300?",
  "q7.1":"A name box allows 10 000 characters. What check should be added?",
  "q7.2":"Which protects stolen data that someone copies: a strong password or encryption?",
  "s7a":"Validate: type, range and length before using any input.",
  "s7b":"Layers of protection work together; each stops a different attack.",
  "a7":"reject −4 and 300 · limit the length · encryption (in the order of the questions)"
 },
 es:{
  "sw.cntBig":"un 1 seguido de unos {e} ceros","sw.zeros":"un 1 seguido de {e} ceros","sw.cz0":"Una nota secreta usa un <b>cifrado César</b>: cada letra avanza {k} lugares en el alfabeto (la \"clave\" es {k}).","sw.cz01":"Una nota secreta usa un <b>cifrado César</b>: cada letra avanza {k} lugar en el alfabeto (la \"clave\" es {k}).","sw.cz1":"Así la A se vuelve {A}, la B se vuelve {B}, y el alfabeto da la vuelta: la Z se vuelve {Z}. Para leerla, mueve cada letra {k} hacia atrás.","sw.cz2":"Pero solo hay <b>25</b> desplazamientos posibles. Cualquiera puede probarlos todos a mano en pocos minutos, así que este código es <b>débil</b>.","sw.cz3":"Los códigos de verdad usan claves con tantas posibilidades que ni las computadoras más rápidas podrían probarlas todas.","sw.czTry":"Pruébalo: mueve el control de la longitud L (aquí fija el desplazamiento) y mira cómo cambian las letras secretas azules.","sw.pk0":"A quiere enviar el número secreto {m} a B. B ha dejado un candado abierto para todos: la <b>clave pública</b> (3, 33).","sw.pk1":"Los códigos de <b>clave pública</b> usan dos claves: la pública solo puede cerrar, y solo la privada, que se guarda en secreto, puede abrir.","sw.pk2":"Cerrar: {m} × {m} × {m} = {m3}. Divide entre 33 y quédate con el resto (lo que sobra): <b>{c}</b>. Cualquiera puede ver {c}.","sw.pk3":"Abrir: B multiplica 7 copias de {c} (7 es la clave privada) y se queda con el resto al dividir entre 33. Sale otra vez {m}.","sw.pk4":"Las claves reales tienen cientos de cifras, así que nadie puede sacar la clave privada a partir de la pública.","sw.pkTry":"Pruébalo: mueve el control de la longitud L para cambiar el número secreto y mira cómo cambia el número cerrado c.","sw.plc":"{n} lugares","sw.plc1":"1 lugar","sw.chr":"{n} caracteres","sw.chr1":"1 carácter","sw.let":"{n} letras","sw.let1":"1 letra","sw.st_pin":"El PIN de un teléfono tiene {len}, y cada lugar puede ser cualquiera de {N} símbolos{x}.","sw.n10":"(los dígitos del 0 al 9)","sw.st_school":"La contraseña de la escuela tiene {len}, y cada uno puede ser cualquiera de {N} símbolos{x}.","sw.n62":"(minúsculas, mayúsculas y dígitos)","sw.st_phrase":"Una frase de contraseña tiene {len}, y cada lugar puede ser cualquiera de {N} símbolos{x}.","sw.n26":"(las minúsculas de la a a la z)","sw.st_phish":"Un mensaje trampa (phishing) quiere tu contraseña: {len}, cada uno de {N} símbolos.","sw.st_twofa":"Para entrar necesitas una contraseña, {len} de {N} símbolos, más un código de 6 dígitos de tu teléfono.","sw.st_other":"Una contraseña tiene longitud {L} con {N} símbolos por lugar.","sw.strong":"Una contraseña es fuerte cuando hay <b>demasiadas</b> contraseñas posibles para probar. Cada lugar extra multiplica el número de posibilidades.","sw.mult":"{N} multiplicado por sí mismo {L} veces = <b>{cnt}</b> contraseñas posibles. Eso es una fuerza de {H} bits (cada bit extra duplica los intentos necesarios).","sw.mult1":"{N} multiplicado por sí mismo {L} vez = <b>{cnt}</b> contraseñas posibles. Eso es una fuerza de {H} bits (cada bit extra duplica los intentos necesarios).","sw.gUnder":"Una computadora que adivina mil millones de veces por segundo necesitaría <b>menos de 1 segundo</b> para probarlas todas.","sw.gAbout":"Una computadora que adivina mil millones de veces por segundo necesitaría unos <b>{t}</b> para probarlas todas.","sw.weak":"Eso es <b>débil</b>.","sw.aPin":"Por eso los teléfonos se bloquean tras unos pocos PIN equivocados. Nunca uses una fecha de cumpleaños.","sw.aPhish":"Pero hasta una contraseña fuerte no sirve si la escribes en una página falsa. Detente, comprueba de otra forma y avisa a una persona adulta.","sw.aTwofa":"Con el código llega a unos {H} bits, y una contraseña robada sola no basta.","sw.aOther":"Usa una contraseña distinta para cada cuenta, así una filtración no las abre todas.","sw.try":"Pruébalo: haz más larga la longitud L y mira cómo la barra de fuerza crece mucho más rápido que al añadir más símbolos.",
  "name":"Ciberseguridad: contraseñas fuertes, cifrados y seguridad en línea",
  "fsub":"H = fuerza en bits, L = longitud, N = número de símbolos posibles en cada lugar; N^L = número de contraseñas posibles: cada bit extra duplica los intentos necesarios",
  "idea":"Una contraseña es fuerte cuando hay demasiadas posibilidades para probarlas todas. Cada lugar puede tener N símbolos, así que una contraseña de longitud L tiene N^L posibilidades, o H = L × log₂ N bits. La longitud es lo que más ayuda. Contraseñas fuertes, verificación en dos pasos, actualizaciones y cuidado al hacer clic protegen las cuentas y los datos personales.",
  "p.L":"longitud L","p.N":"símbolos por lugar N",
  "ex.pin":"🔢 PIN del teléfono","ex.school":"🔑 Contraseña de la escuela","ex.phrase":"📝 Frase de contraseña larga","ex.caesar":"🔐 Nota secreta con cifrado César","ex.phish":"🎣 Detecta el mensaje de phishing","ex.twofa":"📲 Inicio de sesión en dos pasos",
  "v.comb":"contraseñas posibles","v.H":"fuerza H","v.t":"tiempo para probarlas todas (10^9 por segundo)","v.H2":"con un código de 6 dígitos","v.key":"clave de desplazamiento","v.keys":"claves César posibles","v.sub":"claves de un cambio total de letras",
  "u.bits":"bits","u.less":"menos de 1 s","u.min":"min","u.h":"horas","u.d":"días","u.y":"años",
  "lv0":"débil","lv1":"regular","lv2":"buena","lv3":"fuerte",
  "t1":"Longitud {L} con {N} símbolos por lugar da N^L = {c} contraseñas posibles, una fuerza de {H} bits.",
  "t1c":"El cifrado César desplaza cada letra con la misma clave: con clave {k}, la A pasa a ser la letra {k} lugares después.",
  "t2.pin":"Una computadora que prueba mil millones por segundo tardaría unos {t}; por eso los teléfonos se bloquean tras varios PIN erróneos.",
  "t2.school":"Probarlas todas a mil millones por segundo lleva unos {t}. Alargar gana a añadir símbolos raros: cada carácter extra multiplica las posibilidades por {N}.",
  "t2.phrase":"Larga y fácil de recordar: unos {t} para probarlas todas. Varias palabras al azar y sin relación forman una frase fuerte y memorable.",
  "t2.caesar":"Solo hay 25 desplazamientos posibles, así que cualquiera los prueba a mano en minutos. Un cambio total de letras tiene 26! ≈ 4 × 10^26 claves, y el cifrado moderno usa claves de 128 bits o más.",
  "t2.phish":"Incluso una contraseña de {H} bits no sirve si la escribes en una página falsa. El phishing engaña a personas, no a computadoras: la defensa es parar y comprobar.",
  "t2.twofa":"La contraseña sola tiene {H} bits; con un código de 6 dígitos que cambia cada 30 s llega a unos {H2} bits, y una contraseña robada sola no basta.",
  "t3.pin":"Pregunta: ¿cuántas veces más PIN hay con 6 dígitos que con 4? (10 × 10 = 100 veces.) ¿Por qué un PIN no debe ser una fecha de cumpleaños?",
  "t3.school":"Pregunta: ¿por qué cada cuenta debe tener una contraseña distinta? (Si un sitio se filtra, los demás siguen seguros.) Un gestor de contraseñas puede recordarlas.",
  "t3.phrase":"Pregunta: ¿qué es más fuerte, «Tr0ub!e» o cuatro palabras al azar? Cuenta: normalmente gana la longitud.",
  "t3.caesar":"Pregunta: ¿cómo romper un cifrado César sin la clave? (Probar los 25 desplazamientos o buscar la letra más común.) Por eso el cifrado real usa espacios de claves enormes.",
  "t3.phish":"Pregunta: un mensaje dice que tu cuenta se cerrará en 10 minutos si no haces clic. ¿Cuáles son las señales de alerta y con quién podrías comprobarlo?",
  "t3.twofa":"Pregunta: ¿cuál es el equilibrio? (Un paso más en cada inicio y llevar el teléfono, a cambio de mucha más seguridad.) Las decisiones de seguridad siempre equilibran protección, costo y facilidad de uso.",
  "t4":"Protege los datos de tres formas: física (bloquear la pantalla, no dejar los dispositivos), digital (actualizaciones, antivirus, copias de seguridad, verificación en dos pasos) y de conducta (no compartir contraseñas, pensar antes de hacer clic, avisar a un adulto).",
  "t5":"El malware es software dañino, como virus o ransomware, que puede robar o bloquear archivos. Instala apps solo de tiendas oficiales, mantén las actualizaciones y haz copias del trabajo importante. Comparte menos información personal en línea: lo público puede quedarse para siempre.",
  "q1":"En la pizarra: una contraseña tiene longitud {L} y cada lugar puede ser uno de {N} símbolos. ¿Cuántas contraseñas son posibles y cuál es su fuerza en bits?",
  "s1t":"A mil millones de intentos por segundo, probarlas todas lleva unos {t}.",
  "a1":"N^L = {c} contraseñas; H = {H} bits",
  "q1c":"En la pizarra: un cifrado César usa desplazamiento {k}. ¿En qué se convierte la letra A? ¿Cuántos desplazamientos distintos hay que probar?",
  "s1c":"Avanza {k} lugares en el alfabeto:",
  "q2":"¿Cuántos PIN distintos de {L} dígitos hay? ¿Cuántas veces más tiene un PIN de 6 dígitos que uno de 4?",
  "a2":"{n} PIN; un PIN de 6 dígitos tiene 100 veces más que uno de 4",
  "q3":"Una contraseña usa {N} símbolos posibles en cada uno de sus {L} lugares. ¿Cuál es su fuerza H en bits?",
  "a3":"{H} bits de fuerza",
  "q4":"Cifra la palabra {w} con un desplazamiento César de {k}.",
  "s4":"Avanza cada letra {k} lugares en el alfabeto:",
  "q5.prize":"Un mensaje dice: «¡Ganaste un teléfono gratis! Haz clic en este enlace en 10 minutos y escribe tu contraseña.» ¿Cuáles son las señales de alerta y qué debes hacer?",
  "q5.bank":"Un correo que parece de un banco dice: «Problema con tu cuenta. Responde con tu PIN y el código que te enviaremos.» ¿Cuáles son las señales de alerta y qué debes hacer?",
  "q5.friend":"La cuenta de un amigo escribe de repente: «Estoy en apuros, envíame dinero en este enlace raro.» ¿Cuáles son las señales de alerta y qué debes hacer?",
  "a5":"no hagas clic ni respondas; comprueba con la persona o la empresa por otra vía (llamar, usar la app oficial); avisa a un adulto; denuncia y borra el mensaje",
  "q6":"Una contraseña tiene una fuerza de {b} bits. La verificación en dos pasos añade un código de 6 dígitos. ¿Cuánto más fuerte es el inicio de sesión?",
  "s6":"{b} + 20 = {c} bits; cada bit duplica los intentos, y 2^20 ≈ 1 000 000",
  "a6":"unos 20 bits más: cerca de un millón de veces más intentos",
  "c.plain":"normal","c.secret":"secreto","c.msg":"mensaje","c.shift":"desplazamiento = {k}","c.keys1":"César: 25 claves","c.keys2":"se prueban a mano","c.keys3":"→ débil",
  "c.k25":"César: 25 claves","c.k26":"cambio de letras: 26! ≈ 4 × 10^26 claves",
  "c.m1":"🎉 ¡Ganaste un premio!","c.m2":"⏰ ¡Responde en 10 minutos!","c.m3":"🔗 enlace desconocido","c.m4":"🔑 envía contraseña y código",
  "c.f1":"prisa y presión","c.f2":"remitente inesperado","c.f3":"enlace extraño","c.f4":"pide secretos",
  "c.do1":"✋ para: no hagas clic","c.do2":"📞 comprueba por otra vía","c.do3":"🧑‍🏫 avisa a un adulto",
  "c.pw":"tu contraseña: {H} bits","c.pw2":"no sirve si la entregas",
  "c.strength":"fuerza en bits","c.cpin":"PIN de 4 dígitos","c.cschool":"8 letras y dígitos","c.cphrase":"20 letras minúsculas","c.cnow":"en la pizarra",
  "c.time":"tiempo para probar todas:","c.code":"código de 6 dígitos","c.s1":"contraseña ✔","c.s2":"código del teléfono","c.s3":"sesión iniciada",
  "ex.pubkey":"🔐 Cifrado de clave pública: el candado abierto",
  "v.pub":"clave pública",
  "v.priv":"clave privada",
  "pk.s1":"B envía a A un candado abierto (clave pública)",
  "pk.s2":"A cierra el mensaje: c = m³ % 33",
  "pk.s3":"la caja cerrada viaja; cualquiera la ve",
  "pk.s4":"solo la clave privada 7 de B la abre",
  "pk.pct":"% = resto de la división",
  "pk.tip":"cierra con la pública, abre con la privada",
  "t1.pubkey":"A quiere enviar el número {m}. Lo cierra con la clave pública de B: c = {m}³ % 33 = {c}. Cualquiera puede ver {c}, pero solo la clave privada de B lo convierte otra vez en {m}.",
  "t2.pubkey":"El cifrado de clave pública usa un par de claves: la pública cierra, la privada abre. Las claves reales tienen cientos de cifras, así que calcular la privada llevaría demasiado tiempo.",
  "t3.pubkey":"Pregunta: ¿por qué B puede publicar el candado abierto para todo el mundo pero nunca debe compartir la clave privada?",
  "t6":"Los programas deben validar la entrada: comprobar que una edad es un número de 0 a 120, limitar la longitud del texto y rechazar caracteres inesperados. Muchos ataques empiezan por entradas sin comprobar.",
  "t7":"Compara protecciones: el cifrado oculta los datos, la autenticación (contraseñas, 2FA) prueba quién eres, el control de acceso limita lo que puede hacer cada usuario y las actualizaciones tapan agujeros conocidos.",
  "q1.pubkey":"Clave pública (e = 3, n = 33), clave privada d = 7. Cifra m = {m} y luego descifra el resultado.",
  "s1.pubkey":"al descifrar vuelve el mensaje original",
  "a1.pubkey":"c = {c}; descifrado m = {m}",
  "q2.pubkey":"¿Por qué es seguro compartir la clave pública pero no la privada?",
  "s2.pubkey":"la clave pública solo cierra (cifra)",
  "s2b.pubkey":"la privada abre; quien la tenga lee los mensajes",
  "a2.pubkey":"la pública solo cierra; guarda en secreto la privada",
  "q7.0":"Un formulario pide la edad. ¿Qué entrada debe rechazar el programa: 15, −4 o 300?",
  "q7.1":"Una casilla de nombre admite 10 000 caracteres. ¿Qué comprobación hay que añadir?",
  "q7.2":"¿Qué protege los datos robados que alguien copia: una contraseña fuerte o el cifrado?",
  "s7a":"Valida tipo, rango y longitud antes de usar una entrada.",
  "s7b":"Las capas de protección trabajan juntas; cada una frena un ataque distinto.",
  "a7":"rechazar −4 y 300 · limitar la longitud · el cifrado (en el orden de las preguntas)"
 },
 hi:{
  "sw.cntBig":"लगभग 1 के बाद {e} शून्य","sw.zeros":"1 के बाद {e} शून्य","sw.cz0":"एक गुप्त चिट्ठी में <b>सीज़र कूट-लेख</b> है: हर अक्षर वर्णमाला में {k} स्थान आगे खिसकता है (\"कुंजी\" {k} है)।","sw.cz01":"एक गुप्त चिट्ठी में <b>सीज़र कूट-लेख</b> है: हर अक्षर वर्णमाला में {k} स्थान आगे खिसकता है (\"कुंजी\" {k} है)।","sw.cz1":"तो A बनता है {A}, B बनता है {B}, और वर्णमाला घूमकर फिर शुरू होती है: Z बनता है {Z}। पढ़ने के लिए हर अक्षर को {k} पीछे खिसकाओ।","sw.cz2":"पर सिर्फ़ <b>25</b> संभव खिसकाव हैं। कोई भी कुछ मिनटों में हाथ से सब आज़मा सकता है, इसलिए यह कूट <b>कमज़ोर</b> है।","sw.cz3":"असली कूट ऐसी कुंजियाँ लेते हैं जिनकी इतनी संभावनाएँ हैं कि सबसे तेज़ कंप्यूटर भी सब कभी नहीं आज़मा सकते।","sw.czTry":"करके देखो: लंबाई L वाला स्लाइडर खिसकाओ (यहाँ यह खिसकाव तय करता है) और नीले गुप्त अक्षरों को बदलते देखो।","sw.pk0":"A, B को गुप्त संख्या {m} भेजना चाहता है। B ने सबके लिए एक खुला ताला रखा है: <b>सार्वजनिक कुंजी</b> (3, 33)।","sw.pk1":"<b>सार्वजनिक कुंजी</b> वाले कूट दो कुंजियाँ लेते हैं: सार्वजनिक कुंजी सिर्फ़ बंद कर सकती है, और सिर्फ़ गुप्त रखी निजी कुंजी खोल सकती है।","sw.pk2":"बंद करना: {m} × {m} × {m} = {m3}। 33 से भाग दो और शेष (जो बचता है) रखो: <b>{c}</b>। {c} कोई भी देख सकता है।","sw.pk3":"खोलना: B, {c} की 7 प्रतियों को आपस में गुणा करता है (7 निजी कुंजी है) और 33 से भाग देने पर शेष रखता है। फिर से {m} निकलता है।","sw.pk4":"असली कुंजियाँ सैकड़ों अंकों की होती हैं, इसलिए सार्वजनिक कुंजी से कोई निजी कुंजी नहीं निकाल सकता।","sw.pkTry":"करके देखो: गुप्त संख्या बदलने के लिए लंबाई L वाला स्लाइडर खिसकाओ और बंद संख्या c को बदलते देखो।","sw.plc":"{n} स्थान","sw.plc1":"1 स्थान","sw.chr":"{n} अक्षर-चिह्न","sw.chr1":"1 अक्षर-चिह्न","sw.let":"{n} अक्षर","sw.let1":"1 अक्षर","sw.st_pin":"फ़ोन का पिन {len} लंबा है, और हर स्थान पर {N} चिह्नों में से कोई भी हो सकता है{x}।","sw.n10":"(अंक 0 से 9)","sw.st_school":"विद्यालय लॉगिन पासवर्ड {len} लंबा है, और हर एक {N} चिह्नों में से कोई भी हो सकता है{x}।","sw.n62":"(छोटे अक्षर, बड़े अक्षर और अंक)","sw.st_phrase":"एक पासवर्ड-वाक्य {len} लंबा है, और हर स्थान पर {N} चिह्नों में से कोई भी हो सकता है{x}।","sw.n26":"(छोटे अक्षर a से z)","sw.st_phish":"एक धोखे वाला संदेश (फ़िशिंग) आपका पासवर्ड चाहता है: {len}, हर एक {N} चिह्नों में से।","sw.st_twofa":"लॉगिन के लिए आपको एक पासवर्ड चाहिए, {N} चिह्नों में से {len}, और साथ में आपके फ़ोन से 6 अंकों का कोड।","sw.st_other":"एक पासवर्ड की लंबाई {L} है, हर स्थान पर {N} चिह्न।","sw.strong":"पासवर्ड तब मज़बूत होता है जब आज़माने के लिए <b>बहुत ज़्यादा</b> संभव पासवर्ड हों। हर अतिरिक्त स्थान संभावनाओं की संख्या को गुणा कर देता है।","sw.mult":"{N} को खुद से {L} बार गुणा = <b>{cnt}</b> संभव पासवर्ड। यानी {H} बिट की मज़बूती (हर अतिरिक्त बिट ज़रूरी अनुमानों को दोगुना करता है)।","sw.mult1":"{N} को खुद से {L} बार गुणा = <b>{cnt}</b> संभव पासवर्ड। यानी {H} बिट की मज़बूती (हर अतिरिक्त बिट ज़रूरी अनुमानों को दोगुना करता है)।","sw.gUnder":"एक सेकंड में एक अरब अनुमान लगाने वाले कंप्यूटर को सब आज़माने में <b>1 सेकंड से कम</b> लगेगा।","sw.gAbout":"एक सेकंड में एक अरब अनुमान लगाने वाले कंप्यूटर को सब आज़माने में लगभग <b>{t}</b> लगेंगे।","sw.weak":"यह <b>कमज़ोर</b> है।","sw.aPin":"इसीलिए कुछ गलत पिन के बाद फ़ोन बंद हो जाते हैं। जन्मदिन कभी मत रखो।","sw.aPhish":"पर मज़बूत पासवर्ड भी बेकार है अगर आप उसे नकली पेज पर लिख दो। रुको, किसी और तरीके से जाँचो, और किसी बड़े को बताओ।","sw.aTwofa":"कोड के साथ यह लगभग {H} बिट हो जाता है, और सिर्फ़ चुराया हुआ पासवर्ड काफ़ी नहीं होता।","sw.aOther":"हर खाते के लिए अलग पासवर्ड रखो, ताकि एक लीक होने से सब न खुल जाएँ।","sw.try":"करके देखो: लंबाई L बढ़ाओ और देखो कि मज़बूती की पट्टी ज़्यादा चिह्न जोड़ने से कहीं ज़्यादा तेज़ी से बढ़ती है।",
  "name":"साइबर सुरक्षा: मज़बूत पासवर्ड, कूट-लेख और ऑनलाइन सुरक्षित रहना",
  "fsub":"H = बिट में मज़बूती, L = लंबाई, N = हर स्थान पर संभव चिह्नों की संख्या; N^L = संभव पासवर्डों की संख्या — हर अतिरिक्त बिट ज़रूरी अनुमान दोगुने कर देता है",
  "idea":"पासवर्ड तब मज़बूत है जब आज़माने के लिए बहुत अधिक संभावनाएँ हों। हर स्थान पर N चिह्न हो सकते हैं, इसलिए L लंबाई के पासवर्ड की N^L संभावनाएँ हैं, यानी H = L × log₂ N बिट। लंबाई सबसे ज़्यादा मदद करती है। मज़बूत पासवर्ड, दो-चरण लॉगिन, अद्यतन और सोच-समझकर क्लिक करना मिलकर खाते और निजी जानकारी सुरक्षित रखते हैं।",
  "p.L":"लंबाई L","p.N":"हर स्थान पर चिह्न N",
  "ex.pin":"🔢 फ़ोन का पिन","ex.school":"🔑 विद्यालय लॉगिन पासवर्ड","ex.phrase":"📝 लंबा पासवर्ड-वाक्य","ex.caesar":"🔐 सीज़र कूट-लेख वाली गुप्त चिट्ठी","ex.phish":"🎣 फ़िशिंग संदेश पहचानो","ex.twofa":"📲 दो-चरण लॉगिन",
  "v.comb":"संभव पासवर्ड","v.H":"मज़बूती H","v.t":"सब आज़माने का समय (प्रति सेकंड 10^9)","v.H2":"6 अंकों के कोड के साथ","v.key":"खिसकाव कुंजी","v.keys":"संभव सीज़र कुंजियाँ","v.sub":"पूरे अक्षर-बदलाव की कुंजियाँ",
  "u.bits":"बिट","u.less":"1 s से कम","u.min":"मिनट","u.h":"घंटे","u.d":"दिन","u.y":"वर्ष",
  "lv0":"कमज़ोर","lv1":"ठीक-ठाक","lv2":"अच्छा","lv3":"मज़बूत",
  "t1":"लंबाई {L} और हर स्थान पर {N} चिह्न से N^L = {c} संभव पासवर्ड बनते हैं, मज़बूती {H} बिट।",
  "t1c":"सीज़र कूट-लेख हर अक्षर को एक ही कुंजी से खिसकाता है: कुंजी {k} पर A, {k} स्थान आगे वाला अक्षर बन जाता है।",
  "t2.pin":"प्रति सेकंड एक अरब अनुमान लगाने वाले कंप्यूटर को लगभग {t} लगेंगे; इसीलिए कुछ गलत पिन के बाद फ़ोन बंद या धीमा हो जाता है।",
  "t2.school":"एक अरब प्रति सेकंड की दर से सब आज़माने में लगभग {t}। लंबाई बढ़ाना अजीब चिह्न जोड़ने से बेहतर है: हर अतिरिक्त अक्षर संभावनाओं को {N} गुना करता है।",
  "t2.phrase":"लंबा और याद रखने में आसान: सब आज़माने में लगभग {t}। कई बेतरतीब, असंबंधित शब्द मिलकर मज़बूत और याद रहने वाला वाक्य बनाते हैं।",
  "t2.caesar":"केवल 25 संभव खिसकाव हैं, इसलिए कोई भी सब हाथ से मिनटों में आज़मा सकता है। पूरे अक्षर-बदलाव में 26! ≈ 4 × 10^26 कुंजियाँ हैं, और आधुनिक कूटलेखन 128 बिट या उससे बड़ी कुंजियाँ इस्तेमाल करता है।",
  "t2.phish":"{H} बिट का पासवर्ड भी बेकार है अगर तुम उसे नकली पेज पर लिख दो। फ़िशिंग लोगों को ठगती है, कंप्यूटर को नहीं, इसलिए बचाव है: रुको और जाँचो।",
  "t2.twofa":"अकेला पासवर्ड {H} बिट है; हर 30 s बदलने वाले 6 अंकों के कोड के साथ यह लगभग {H2} बिट हो जाता है, और चोरी हुआ पासवर्ड अकेले काफ़ी नहीं।",
  "t3.pin":"पूछो: 6 अंकों में 4 अंकों से कितने गुना ज़्यादा पिन हैं? (10 × 10 = 100 गुना।) पिन जन्मदिन क्यों नहीं होना चाहिए?",
  "t3.school":"पूछो: हर खाते का पासवर्ड अलग क्यों हो? (एक जगह से लीक हो तो बाकी सुरक्षित रहें।) पासवर्ड प्रबंधक उन्हें याद रख सकता है।",
  "t3.phrase":"पूछो: कौन ज़्यादा मज़बूत है, छोटा अजीब-सा पासवर्ड या चार बेतरतीब शब्द? गिनो: आमतौर पर लंबाई जीतती है।",
  "t3.caesar":"पूछो: बिना कुंजी के सीज़र कूट-लेख कैसे खोलें? (सभी 25 खिसकाव आज़माओ, या सबसे आम अक्षर देखो।) इसीलिए असली कूटलेखन बहुत बड़े कुंजी-समूह इस्तेमाल करता है।",
  "t3.phish":"पूछो: संदेश कहता है कि क्लिक न करने पर 10 मिनट में खाता बंद हो जाएगा। ख़तरे के संकेत क्या हैं, और किससे पुष्टि कर सकते हो?",
  "t3.twofa":"पूछो: संतुलन क्या है? (हर लॉगिन में एक और कदम और फ़ोन साथ रखना, बदले में कहीं ज़्यादा सुरक्षा।) सुरक्षा के फ़ैसले हमेशा सुरक्षा, लागत और आसानी में संतुलन बनाते हैं।",
  "t4":"आँकड़ों की रक्षा तीन तरह से: भौतिक (स्क्रीन लॉक करो, युक्ति साथ रखो), डिजिटल (अद्यतन, वायरस-रोधी, बैकअप, दो-चरण लॉगिन) और व्यवहार (पासवर्ड साझा मत करो, क्लिक से पहले सोचो, किसी बड़े को बताओ)।",
  "t5":"मैलवेयर हानिकारक सॉफ़्टवेयर है, जैसे वायरस या फिरौती-वेयर, जो फ़ाइलें चुरा या बंद कर सकता है। ऐप केवल आधिकारिक स्टोर से लो, अद्यतन चालू रखो और ज़रूरी काम का बैकअप रखो। ऑनलाइन कम निजी जानकारी साझा करो: सार्वजनिक पोस्ट हमेशा रह सकती हैं।",
  "q1":"बोर्ड पर: पासवर्ड की लंबाई {L} है और हर स्थान पर {N} में से एक चिह्न हो सकता है। कितने पासवर्ड संभव हैं, और बिट में मज़बूती कितनी है?",
  "s1t":"प्रति सेकंड एक अरब अनुमान पर सब आज़माने में लगभग {t}।",
  "a1":"N^L = {c} पासवर्ड; H = {H} बिट",
  "q1c":"बोर्ड पर: सीज़र कूट-लेख खिसकाव {k} इस्तेमाल करता है। अक्षर A क्या बनेगा? आज़माने के लिए कितने अलग खिसकाव हैं?",
  "s1c":"वर्णमाला में {k} स्थान आगे बढ़ो:",
  "q2":"{L} अंकों के कितने अलग पिन हैं? 6 अंकों के पिन 4 अंकों से कितने गुना ज़्यादा हैं?",
  "a2":"{n} पिन; 6 अंकों के पिन 4 अंकों से 100 गुना",
  "q3":"एक पासवर्ड के {L} स्थानों में से हर एक पर {N} संभव चिह्न हैं। बिट में इसकी मज़बूती H क्या है?",
  "a3":"मज़बूती {H} बिट",
  "q4":"शब्द {w} को सीज़र खिसकाव {k} से कूटबद्ध करो।",
  "s4":"हर अक्षर को वर्णमाला में {k} स्थान आगे करो:",
  "q5.prize":"एक संदेश कहता है: 'तुमने मुफ़्त फ़ोन जीता! 10 मिनट में इस कड़ी पर क्लिक करो और पासवर्ड लिखो।' ख़तरे के संकेत क्या हैं, और क्या करना चाहिए?",
  "q5.bank":"बैंक जैसा दिखने वाला ईमेल कहता है: 'आपके खाते में समस्या है। अपना पिन और हमारा भेजा कोड उत्तर में भेजें।' ख़तरे के संकेत क्या हैं, और क्या करना चाहिए?",
  "q5.friend":"किसी दोस्त के खाते से अचानक संदेश आता है: 'मैं फँस गया हूँ, इस अजीब कड़ी पर पैसे भेजो।' ख़तरे के संकेत क्या हैं, और क्या करना चाहिए?",
  "a5":"क्लिक या उत्तर मत करो; उस व्यक्ति या कंपनी से दूसरे तरीके से पुष्टि करो (फ़ोन करो, आधिकारिक ऐप से); किसी बड़े को बताओ; संदेश की शिकायत करके मिटा दो",
  "q6":"एक पासवर्ड की मज़बूती {b} बिट है। दो-चरण लॉगिन 6 अंकों का कोड जोड़ता है। लॉगिन लगभग कितना मज़बूत होता है?",
  "s6":"{b} + 20 = {c} बिट; हर बिट अनुमान दोगुने करता है, और 2^20 ≈ 1 000 000",
  "a6":"लगभग 20 बिट ज़्यादा: लगभग दस लाख गुना ज़्यादा अनुमान",
  "c.plain":"सादा","c.secret":"गुप्त","c.msg":"संदेश","c.shift":"खिसकाव = {k}","c.keys1":"सीज़र: 25 कुंजियाँ","c.keys2":"हाथ से सब आज़मा लो","c.keys3":"→ कमज़ोर",
  "c.k25":"सीज़र: 25 कुंजियाँ","c.k26":"अक्षर-बदलाव: 26! ≈ 4 × 10^26 कुंजियाँ",
  "c.m1":"🎉 तुमने इनाम जीता!","c.m2":"⏰ 10 मिनट में उत्तर दो!","c.m3":"🔗 अनजानी कड़ी","c.m4":"🔑 पासवर्ड और कोड भेजो",
  "c.f1":"जल्दबाज़ी और दबाव","c.f2":"अनपेक्षित भेजने वाला","c.f3":"अजीब कड़ी","c.f4":"गुप्त बातें माँगता है",
  "c.do1":"✋ रुको: क्लिक मत करो","c.do2":"📞 दूसरे तरीके से जाँचो","c.do3":"🧑‍🏫 किसी बड़े को बताओ",
  "c.pw":"तुम्हारा पासवर्ड: {H} बिट","c.pw2":"बता दिया तो बेकार",
  "c.strength":"बिट में मज़बूती","c.cpin":"4 अंकों का पिन","c.cschool":"8 अक्षर और अंक","c.cphrase":"20 छोटे अक्षर","c.cnow":"बोर्ड पर",
  "c.time":"सब आज़माने का समय:","c.code":"6 अंकों का कोड","c.s1":"पासवर्ड ✔","c.s2":"फ़ोन से कोड","c.s3":"लॉगिन हुआ",
  "ex.pubkey":"🔐 सार्वजनिक कुंजी कूटलेखन: खुला ताला",
  "v.pub":"सार्वजनिक कुंजी",
  "v.priv":"निजी कुंजी",
  "pk.s1":"ख, क को खुला ताला भेजता है (सार्वजनिक कुंजी)",
  "pk.s2":"क संदेश बंद करती है: c = m³ % 33",
  "pk.s3":"बंद डिब्बा जाता है; कोई भी देख सकता है",
  "pk.s4":"केवल ख की निजी कुंजी 7 खोलती है",
  "pk.pct":"% = भाग देने पर शेषफल",
  "pk.tip":"सार्वजनिक कुंजी से बंद, निजी से खोलो",
  "t1.pubkey":"क संख्या {m} भेजना चाहती है। वह ख की सार्वजनिक कुंजी से बंद करती है: c = {m}³ % 33 = {c}। {c} कोई भी देख सकता है, पर केवल ख की निजी कुंजी उसे फिर {m} बनाती है।",
  "t2.pubkey":"सार्वजनिक कुंजी कूटलेखन में कुंजी-जोड़ी होती है: सार्वजनिक कुंजी बंद करती है, निजी कुंजी खोलती है। असली कुंजियाँ सैकड़ों अंकों की होती हैं, इसलिए निजी कुंजी निकालने में बहुत अधिक समय लगेगा।",
  "t3.pubkey":"पूछो: ख खुला ताला पूरी दुनिया को क्यों दिखा सकता है, पर निजी कुंजी कभी क्यों नहीं बाँटनी चाहिए?",
  "t6":"प्रोग्राम को इनपुट की जाँच करनी चाहिए: आयु 0 से 120 के बीच की संख्या हो, पाठ की लंबाई सीमित हो, अनपेक्षित अक्षर अस्वीकार हों। बिना जाँचा इनपुट कई हमलों की शुरुआत है।",
  "t7":"सुरक्षाओं की तुलना: कूटलेखन आँकड़े छिपाता है, प्रमाणीकरण (पासवर्ड, दो-चरण) बताता है कि तुम कौन हो, पहुँच नियंत्रण तय करता है कि कौन क्या करे, और अद्यतन ज्ञात छेद भरते हैं।",
  "q1.pubkey":"सार्वजनिक कुंजी (e = 3, n = 33), निजी कुंजी d = 7। m = {m} को कूटलेखित करो, फिर परिणाम खोलो।",
  "s1.pubkey":"खोलने पर मूल संदेश वापस मिलता है",
  "a1.pubkey":"c = {c}; खोलने पर m = {m}",
  "q2.pubkey":"सार्वजनिक कुंजी बाँटना सुरक्षित क्यों है पर निजी कुंजी नहीं?",
  "s2.pubkey":"सार्वजनिक कुंजी केवल बंद करती है",
  "s2b.pubkey":"निजी कुंजी खोलती है; जिसके पास हो वह संदेश पढ़ सकता है",
  "a2.pubkey":"सार्वजनिक कुंजी केवल बंद करती है; निजी कुंजी गुप्त रखो",
  "q7.0":"एक फ़ॉर्म आयु पूछता है। प्रोग्राम कौन-सा इनपुट अस्वीकार करे: 15, −4 या 300?",
  "q7.1":"नाम का खाना 10 000 अक्षर तक लेता है। कौन-सी जाँच जोड़नी चाहिए?",
  "q7.2":"चुराकर नक़ल किए गए आँकड़ों की रक्षा कौन करता है: मज़बूत पासवर्ड या कूटलेखन?",
  "s7a":"किसी भी इनपुट को उपयोग से पहले प्रकार, परास और लंबाई से जाँचो।",
  "s7b":"सुरक्षा की परतें मिलकर काम करती हैं; हर एक अलग हमला रोकती है।",
  "a7":"−4 और 300 अस्वीकार · लंबाई सीमित करो · कूटलेखन (प्रश्नों के क्रम में)"
 },
 te:{
  "sw.cntBig":"సుమారు 1 తర్వాత {e} సున్నాలు","sw.zeros":"1 తర్వాత {e} సున్నాలు","sw.cz0":"ఒక రహస్య చీటీ <b>సీజర్ లిపి</b> వాడుతుంది: ప్రతి అక్షరం వర్ణమాలలో {k} స్థానాలు ముందుకు జరుగుతుంది (\"కీ\" {k}).","sw.cz01":"ఒక రహస్య చీటీ <b>సీజర్ లిపి</b> వాడుతుంది: ప్రతి అక్షరం వర్ణమాలలో {k} స్థానం ముందుకు జరుగుతుంది (\"కీ\" {k}).","sw.cz1":"కాబట్టి A కాస్తా {A}, B కాస్తా {B} అవుతాయి, వర్ణమాల చుట్టూ తిరుగుతుంది: Z కాస్తా {Z}. చదవడానికి ప్రతి అక్షరాన్ని {k} వెనక్కి జరపండి.","sw.cz2":"కానీ సాధ్యమైన జరుపులు <b>25</b> మాత్రమే. ఎవరైనా కొన్ని నిమిషాల్లో చేతితో అన్నీ ప్రయత్నించగలరు, కాబట్టి ఈ లిపి <b>బలహీనం</b>.","sw.cz3":"నిజమైన లిపులు ఎంత ఎక్కువ అవకాశాలున్న కీలు వాడతాయంటే, అత్యంత వేగవంతమైన కంప్యూటర్లు కూడా అన్నీ ఎప్పటికీ ప్రయత్నించలేవు.","sw.czTry":"ప్రయత్నించండి: పొడవు L స్లైడర్‌ను కదిలించి (ఇక్కడ అది జరుపును నిర్ణయిస్తుంది), నీలి రహస్య అక్షరాలు మారడం చూడండి.","sw.pk0":"A, B కి రహస్య సంఖ్య {m} పంపాలనుకుంటోంది. B అందరి కోసం తెరిచిన తాళం పెట్టింది: <b>పబ్లిక్ కీ</b> (3, 33).","sw.pk1":"<b>పబ్లిక్ కీ</b> లిపులు రెండు కీలు వాడతాయి: పబ్లిక్ కీ తాళం మాత్రమే వేయగలదు, రహస్యంగా ఉంచిన ప్రైవేట్ కీ మాత్రమే తెరవగలదు.","sw.pk2":"తాళం: {m} × {m} × {m} = {m3}. 33 తో భాగించి శేషం (మిగిలినది) ఉంచండి: <b>{c}</b>. {c} ని ఎవరైనా చూడొచ్చు.","sw.pk3":"తెరవడం: B, {c} ని 7 సార్లు గుణిస్తుంది (7 ప్రైవేట్ కీ), 33 తో భాగించిన శేషం ఉంచుతుంది. మళ్ళీ {m} వస్తుంది.","sw.pk4":"నిజమైన కీలు వందల అంకెల పొడవు ఉంటాయి, కాబట్టి పబ్లిక్ కీ నుంచి ప్రైవేట్ కీని ఎవరూ కనుగొనలేరు.","sw.pkTry":"ప్రయత్నించండి: రహస్య సంఖ్యను మార్చడానికి పొడవు L స్లైడర్‌ను కదిలించి, తాళం వేసిన సంఖ్య c మారడం చూడండి.","sw.plc":"{n} స్థానాలు","sw.plc1":"1 స్థానం","sw.chr":"{n} అక్షర గుర్తులు","sw.chr1":"1 అక్షర గుర్తు","sw.let":"{n} అక్షరాలు","sw.let1":"1 అక్షరం","sw.st_pin":"ఫోన్ పిన్ పొడవు {len}, ప్రతి స్థానంలో {N} గుర్తుల్లో ఏదైనా ఉండొచ్చు{x}.","sw.n10":"(అంకెలు 0 నుంచి 9)","sw.st_school":"పాఠశాల లాగిన్ పాస్‌వర్డ్ పొడవు {len}, ఒక్కోటి {N} గుర్తుల్లో ఏదైనా కావచ్చు{x}.","sw.n62":"(చిన్న అక్షరాలు, పెద్ద అక్షరాలు, అంకెలు)","sw.st_phrase":"ఒక పాస్‌వర్డ్ వాక్యం పొడవు {len}, ప్రతి స్థానంలో {N} గుర్తుల్లో ఏదైనా ఉండొచ్చు{x}.","sw.n26":"(చిన్న అక్షరాలు a నుంచి z)","sw.st_phish":"ఒక మోసపు సందేశం (ఫిషింగ్) మీ పాస్‌వర్డ్ కోరుతుంది: {len}, ఒక్కోటి {N} గుర్తుల్లో ఒకటి.","sw.st_twofa":"లాగిన్ కావడానికి మీకు పాస్‌వర్డ్ కావాలి, {N} గుర్తుల నుంచి {len}, దానితో పాటు మీ ఫోన్‌కు వచ్చే 6 అంకెల కోడ్.","sw.st_other":"ఒక పాస్‌వర్డ్ పొడవు {L}, ప్రతి స్థానానికి {N} గుర్తులు.","sw.strong":"ప్రయత్నించడానికి <b>చాలా ఎక్కువ</b> పాస్‌వర్డ్‌లు సాధ్యమైనప్పుడు పాస్‌వర్డ్ బలంగా ఉంటుంది. ప్రతి అదనపు స్థానం అవకాశాల సంఖ్యను గుణిస్తుంది.","sw.mult":"{N} ని దానితోనే {L} సార్లు గుణిస్తే = <b>{cnt}</b> సాధ్యమైన పాస్‌వర్డ్‌లు. అంటే బలం {H} బిట్లు (ప్రతి అదనపు బిట్ అవసరమైన ఊహలను రెట్టింపు చేస్తుంది).","sw.mult1":"{N} ని దానితోనే {L} సారి గుణిస్తే = <b>{cnt}</b> సాధ్యమైన పాస్‌వర్డ్‌లు. అంటే బలం {H} బిట్లు (ప్రతి అదనపు బిట్ అవసరమైన ఊహలను రెట్టింపు చేస్తుంది).","sw.gUnder":"సెకనుకు వంద కోట్ల సార్లు ఊహించే కంప్యూటర్‌కు అన్నీ ప్రయత్నించడానికి <b>1 సెకను కంటే తక్కువ</b> పడుతుంది.","sw.gAbout":"సెకనుకు వంద కోట్ల సార్లు ఊహించే కంప్యూటర్‌కు అన్నీ ప్రయత్నించడానికి సుమారు <b>{t}</b> పడుతుంది.","sw.weak":"అది <b>బలహీనం</b>.","sw.aPin":"అందుకే కొన్ని తప్పు పిన్‌ల తర్వాత ఫోన్లు లాక్ అవుతాయి. పుట్టినరోజును ఎప్పుడూ వాడకండి.","sw.aPhish":"కానీ బలమైన పాస్‌వర్డ్ కూడా నకిలీ పేజీలో టైప్ చేస్తే పనికిరాదు. ఆగండి, వేరే విధంగా తనిఖీ చేయండి, ఒక పెద్దవారికి చెప్పండి.","sw.aTwofa":"కోడ్‌తో అది సుమారు {H} బిట్లు అవుతుంది, దొంగిలించిన పాస్‌వర్డ్ ఒక్కటే చాలదు.","sw.aOther":"ప్రతి ఖాతాకు వేరే పాస్‌వర్డ్ వాడండి, ఒకటి బయటపడితే అన్నీ తెరుచుకోకుండా.","sw.try":"ప్రయత్నించండి: పొడవు L ని పెంచి, ఎక్కువ గుర్తులు కలపడం కంటే బలం పట్టీ చాలా వేగంగా పెరగడం చూడండి.",
  "name":"సైబర్ భద్రత: బలమైన పాస్‌వర్డ్‌లు, సాంకేతిక లిపులు, ఆన్‌లైన్ రక్షణ",
  "fsub":"H = బిట్లలో బలం, L = పొడవు, N = ప్రతి స్థానంలో సాధ్యమైన గుర్తుల సంఖ్య; N^L = సాధ్యమైన పాస్‌వర్డ్‌ల సంఖ్య — ప్రతి అదనపు బిట్ అవసరమైన ఊహలను రెట్టింపు చేస్తుంది",
  "idea":"ప్రయత్నించడానికి చాలా ఎక్కువ అవకాశాలు ఉంటే పాస్‌వర్డ్ బలంగా ఉంటుంది. ప్రతి స్థానంలో N గుర్తులు ఉండవచ్చు, కాబట్టి L పొడవు పాస్‌వర్డ్‌కు N^L అవకాశాలు, అంటే H = L × log₂ N బిట్లు. పొడవే ఎక్కువ సహాయం చేస్తుంది. బలమైన పాస్‌వర్డ్‌లు, రెండు-దశల లాగిన్, నవీకరణలు, జాగ్రత్తగా క్లిక్ చేయడం కలిసి ఖాతాలను, వ్యక్తిగత సమాచారాన్ని కాపాడతాయి.",
  "p.L":"పొడవు L","p.N":"ప్రతి స్థానంలో గుర్తులు N",
  "ex.pin":"🔢 ఫోన్ పిన్","ex.school":"🔑 పాఠశాల లాగిన్ పాస్‌వర్డ్","ex.phrase":"📝 పొడవైన పాస్‌వర్డ్ వాక్యం","ex.caesar":"🔐 సీజర్ లిపిలో రహస్య చీటీ","ex.phish":"🎣 ఫిషింగ్ సందేశాన్ని గుర్తించు","ex.twofa":"📲 రెండు-దశల లాగిన్",
  "v.comb":"సాధ్యమైన పాస్‌వర్డ్‌లు","v.H":"బలం H","v.t":"అన్నీ ప్రయత్నించే సమయం (సెకనుకు 10^9)","v.H2":"6 అంకెల కోడ్‌తో","v.key":"జరుపు కీ","v.keys":"సాధ్యమైన సీజర్ కీలు","v.sub":"పూర్తి అక్షర మార్పిడి కీలు",
  "u.bits":"బిట్లు","u.less":"1 s కంటే తక్కువ","u.min":"నిమి","u.h":"గంటలు","u.d":"రోజులు","u.y":"సంవత్సరాలు",
  "lv0":"బలహీనం","lv1":"పర్వాలేదు","lv2":"మంచిది","lv3":"బలమైనది",
  "t1":"పొడవు {L}, ప్రతి స్థానంలో {N} గుర్తులతో N^L = {c} సాధ్యమైన పాస్‌వర్డ్‌లు, బలం {H} బిట్లు.",
  "t1c":"సీజర్ లిపి ప్రతి అక్షరాన్ని ఒకే కీతో జరుపుతుంది: కీ {k} అయితే A, {k} స్థానాలు ముందున్న అక్షరం అవుతుంది.",
  "t2.pin":"సెకనుకు వంద కోట్ల ఊహలు చేసే కంప్యూటర్‌కు సుమారు {t} పడుతుంది; అందుకే కొన్ని తప్పు పిన్‌ల తర్వాత ఫోన్ తాళం పడుతుంది లేదా నెమ్మదిస్తుంది.",
  "t2.school":"సెకనుకు వంద కోట్ల చొప్పున అన్నీ ప్రయత్నించడానికి సుమారు {t}. వింత గుర్తులు చేర్చడం కంటే పొడవు పెంచడం మేలు: ప్రతి అదనపు అక్షరం అవకాశాలను {N} రెట్లు చేస్తుంది.",
  "t2.phrase":"పొడవుగా, గుర్తుంచుకోవడానికి సులభంగా: అన్నీ ప్రయత్నించడానికి సుమారు {t}. సంబంధం లేని కొన్ని యాదృచ్ఛిక పదాలు బలమైన, గుర్తుండే వాక్యం అవుతాయి.",
  "t2.caesar":"కేవలం 25 జరుపులే ఉన్నాయి, కాబట్టి ఎవరైనా నిమిషాల్లో చేతితో అన్నీ ప్రయత్నించగలరు. పూర్తి అక్షర మార్పిడికి 26! ≈ 4 × 10^26 కీలు, ఆధునిక సాంకేతిక లిపి 128 బిట్లు లేదా అంతకంటే పెద్ద కీలను వాడుతుంది.",
  "t2.phish":"{H} బిట్ల పాస్‌వర్డ్ కూడా నకిలీ పేజీలో టైప్ చేస్తే వ్యర్థం. ఫిషింగ్ మనుషులను మోసం చేస్తుంది, కంప్యూటర్లను కాదు — కాబట్టి రక్షణ: ఆగి, తనిఖీ చేయండి.",
  "t2.twofa":"పాస్‌వర్డ్ ఒక్కటే {H} బిట్లు; ప్రతి 30 s మారే 6 అంకెల కోడ్‌తో అది సుమారు {H2} బిట్లు అవుతుంది, దొంగిలించిన పాస్‌వర్డ్ ఒక్కటే సరిపోదు.",
  "t3.pin":"అడగండి: 4 అంకెల కంటే 6 అంకెల పిన్‌లు ఎన్ని రెట్లు ఎక్కువ? (10 × 10 = 100 రెట్లు.) పిన్ పుట్టినరోజు ఎందుకు కాకూడదు?",
  "t3.school":"అడగండి: ప్రతి ఖాతాకు వేరే పాస్‌వర్డ్ ఎందుకు? (ఒక సైట్ నుంచి బయటపడినా మిగతావి సురక్షితం.) పాస్‌వర్డ్ నిర్వాహకం వాటిని గుర్తుంచుకోగలదు.",
  "t3.phrase":"అడగండి: ఏది బలమైనది, చిన్న వింత పాస్‌వర్డా లేక నాలుగు యాదృచ్ఛిక పదాలా? లెక్కించండి: సాధారణంగా పొడవు గెలుస్తుంది.",
  "t3.caesar":"అడగండి: కీ లేకుండా సీజర్ లిపిని ఎలా విప్పాలి? (25 జరుపులూ ప్రయత్నించండి, లేదా ఎక్కువగా వచ్చే అక్షరం చూడండి.) అందుకే నిజమైన సాంకేతిక లిపి చాలా పెద్ద కీ సమూహాలు వాడుతుంది.",
  "t3.phish":"అడగండి: క్లిక్ చేయకపోతే 10 నిమిషాల్లో ఖాతా మూసేస్తామని సందేశం వచ్చింది. హెచ్చరిక సంకేతాలు ఏమిటి, ఎవరితో నిర్ధారించుకోవచ్చు?",
  "t3.twofa":"అడగండి: సమతుల్యత ఏమిటి? (ప్రతి లాగిన్‌కు ఒక అదనపు అడుగు, ఫోన్ వెంట ఉంచడం — బదులుగా చాలా ఎక్కువ భద్రత.) భద్రతా నిర్ణయాలు ఎప్పుడూ రక్షణ, ఖర్చు, సౌలభ్యాల మధ్య సమతుల్యత.",
  "t4":"డేటాను మూడు విధాలుగా కాపాడండి: భౌతికం (తెరకు తాళం, పరికరాలు దగ్గర ఉంచడం), డిజిటల్ (నవీకరణలు, వైరస్ నిరోధకం, బ్యాకప్, రెండు-దశల లాగిన్), ప్రవర్తన (పాస్‌వర్డ్ పంచుకోకండి, క్లిక్ ముందు ఆలోచించండి, పెద్దవారికి చెప్పండి).",
  "t5":"మాల్‌వేర్ అంటే హానికర సాఫ్ట్‌వేర్ — వైరస్‌లు, విమోచన-వేర్ వంటివి — ఫైళ్లను దొంగిలించగలవు లేదా తాళం వేయగలవు. యాప్‌లను అధికారిక దుకాణాల నుంచే తీసుకోండి, నవీకరణలు ఆన్‌లో ఉంచండి, ముఖ్యమైన పని బ్యాకప్ చేయండి. ఆన్‌లైన్‌లో వ్యక్తిగత సమాచారం తక్కువ పంచుకోండి: బహిరంగ పోస్టులు శాశ్వతంగా ఉండొచ్చు.",
  "q1":"బోర్డుపై: పాస్‌వర్డ్ పొడవు {L}, ప్రతి స్థానంలో {N} గుర్తుల్లో ఒకటి ఉండవచ్చు. ఎన్ని పాస్‌వర్డ్‌లు సాధ్యం, బిట్లలో బలం ఎంత?",
  "s1t":"సెకనుకు వంద కోట్ల ఊహలతో అన్నీ ప్రయత్నించడానికి సుమారు {t}.",
  "a1":"N^L = {c} పాస్‌వర్డ్‌లు; H = {H} బిట్లు",
  "q1c":"బోర్డుపై: సీజర్ లిపి జరుపు {k} వాడుతుంది. అక్షరం A ఏమవుతుంది? ప్రయత్నించడానికి ఎన్ని వేర్వేరు జరుపులు ఉన్నాయి?",
  "s1c":"వర్ణమాలలో {k} స్థానాలు ముందుకు జరుపు:",
  "q2":"{L} అంకెల వేర్వేరు పిన్‌లు ఎన్ని? 4 అంకెల పిన్ కంటే 6 అంకెల పిన్‌లు ఎన్ని రెట్లు?",
  "a2":"{n} పిన్‌లు; 6 అంకెల పిన్‌లు 4 అంకెల కంటే 100 రెట్లు",
  "q3":"ఒక పాస్‌వర్డ్ తన {L} స్థానాల్లో ప్రతిదానికి {N} సాధ్యమైన గుర్తులు వాడుతుంది. బిట్లలో దాని బలం H ఎంత?",
  "a3":"బలం {H} బిట్లు",
  "q4":"{w} పదాన్ని సీజర్ జరుపు {k} తో రహస్య లిపిలోకి మార్చండి.",
  "s4":"ప్రతి అక్షరాన్ని వర్ణమాలలో {k} స్థానాలు ముందుకు జరపండి:",
  "q5.prize":"ఒక సందేశం: 'మీరు ఉచిత ఫోన్ గెలిచారు! 10 నిమిషాల్లో ఈ లింక్ నొక్కి పాస్‌వర్డ్ రాయండి.' హెచ్చరిక సంకేతాలు ఏమిటి, ఏం చేయాలి?",
  "q5.bank":"బ్యాంకు నుంచి వచ్చినట్లున్న ఈమెయిల్: 'మీ ఖాతాలో సమస్య. మీ పిన్, మేము పంపే కోడ్ జవాబుగా పంపండి.' హెచ్చరిక సంకేతాలు ఏమిటి, ఏం చేయాలి?",
  "q5.friend":"స్నేహితుడి ఖాతా నుంచి హఠాత్తుగా సందేశం: 'నేను ఇరుక్కుపోయాను, ఈ వింత లింక్‌లో డబ్బు పంపు.' హెచ్చరిక సంకేతాలు ఏమిటి, ఏం చేయాలి?",
  "a5":"క్లిక్ చేయకండి, జవాబివ్వకండి; ఆ వ్యక్తి లేదా సంస్థతో వేరే దారిలో నిర్ధారించుకోండి (ఫోన్ చేయండి, అధికారిక యాప్ వాడండి); పెద్దవారికి చెప్పండి; సందేశాన్ని ఫిర్యాదు చేసి తొలగించండి",
  "q6":"ఒక పాస్‌వర్డ్ బలం {b} బిట్లు. రెండు-దశల లాగిన్ 6 అంకెల కోడ్ కలుపుతుంది. లాగిన్ సుమారు ఎంత బలపడుతుంది?",
  "s6":"{b} + 20 = {c} బిట్లు; ప్రతి బిట్ ఊహలను రెట్టింపు చేస్తుంది, 2^20 ≈ 1 000 000",
  "a6":"సుమారు 20 బిట్లు ఎక్కువ: సుమారు పది లక్షల రెట్లు ఎక్కువ ఊహలు",
  "c.plain":"సాధారణ","c.secret":"రహస్య","c.msg":"సందేశం","c.shift":"జరుపు = {k}","c.keys1":"సీజర్: 25 కీలు","c.keys2":"చేతితో అన్నీ ప్రయత్నించవచ్చు","c.keys3":"→ బలహీనం",
  "c.k25":"సీజర్: 25 కీలు","c.k26":"అక్షర మార్పిడి: 26! ≈ 4 × 10^26 కీలు",
  "c.m1":"🎉 మీరు బహుమతి గెలిచారు!","c.m2":"⏰ 10 నిమిషాల్లో జవాబివ్వండి!","c.m3":"🔗 తెలియని లింక్","c.m4":"🔑 పాస్‌వర్డ్, కోడ్ పంపండి",
  "c.f1":"తొందర, ఒత్తిడి","c.f2":"ఊహించని పంపినవారు","c.f3":"వింత లింక్","c.f4":"రహస్యాలు అడుగుతోంది",
  "c.do1":"✋ ఆగండి: క్లిక్ వద్దు","c.do2":"📞 వేరే దారిలో తనిఖీ","c.do3":"🧑‍🏫 పెద్దవారికి చెప్పండి",
  "c.pw":"మీ పాస్‌వర్డ్: {H} బిట్లు","c.pw2":"ఇచ్చేస్తే వ్యర్థం",
  "c.strength":"బిట్లలో బలం","c.cpin":"4 అంకెల పిన్","c.cschool":"8 అక్షరాలు, అంకెలు","c.cphrase":"20 చిన్న అక్షరాలు","c.cnow":"బోర్డుపై",
  "c.time":"అన్నీ ప్రయత్నించే సమయం:","c.code":"6 అంకెల కోడ్","c.s1":"పాస్‌వర్డ్ ✔","c.s2":"ఫోన్ నుంచి కోడ్","c.s3":"లాగిన్ అయింది",
  "ex.pubkey":"🔐 పబ్లిక్ కీ గూఢలేఖనం: తెరిచిన తాళం",
  "v.pub":"బహిరంగ కీ",
  "v.priv":"రహస్య కీ",
  "pk.s1":"ఆ, అ కి తెరిచిన తాళం పంపుతాడు (బహిరంగ కీ)",
  "pk.s2":"అ సందేశాన్ని తాళం వేస్తుంది: c = m³ % 33",
  "pk.s3":"తాళం వేసిన పెట్టె ప్రయాణిస్తుంది; ఎవరైనా చూడొచ్చు",
  "pk.s4":"ఆ రహస్య కీ 7 మాత్రమే తెరుస్తుంది",
  "pk.pct":"% = భాగించిన తర్వాత శేషం",
  "pk.tip":"బహిరంగ కీతో తాళం, రహస్య కీతో తెరువు",
  "t1.pubkey":"అ సంఖ్య {m} పంపాలనుకుంటుంది. ఆ బహిరంగ కీతో తాళం వేస్తుంది: c = {m}³ % 33 = {c}. {c} ఎవరైనా చూడొచ్చు, కానీ ఆ రహస్య కీ మాత్రమే దాన్ని మళ్లీ {m} చేస్తుంది.",
  "t2.pubkey":"బహిరంగ కీ గూఢలేఖనంలో కీ జత ఉంటుంది: బహిరంగ కీ తాళం వేస్తుంది, రహస్య కీ తెరుస్తుంది. నిజమైన కీలు వందల అంకెలవి, కాబట్టి రహస్య కీ కనుగొనడానికి చాలా ఎక్కువ సమయం పడుతుంది.",
  "t3.pubkey":"అడుగు: ఆ తెరిచిన తాళాన్ని ప్రపంచమంతా ఎందుకు చూపవచ్చు, కానీ రహస్య కీని ఎప్పుడూ ఎందుకు పంచకూడదు?",
  "t6":"ప్రోగ్రామ్‌లు ఇన్‌పుట్ తనిఖీ చేయాలి: వయసు 0 నుంచి 120 సంఖ్యా, పాఠ్యం పొడవు పరిమితి, అనుకోని అక్షరాల తిరస్కరణ. తనిఖీ చేయని ఇన్‌పుట్‌తో చాలా దాడులు మొదలవుతాయి.",
  "t7":"రక్షణల పోలిక: గూఢలేఖనం దత్తాంశాన్ని దాస్తుంది, ప్రమాణీకరణ (పాస్‌వర్డ్‌లు, రెండు దశలు) నువ్వెవరో రుజువు చేస్తుంది, ప్రవేశ నియంత్రణ ఎవరు ఏం చేయొచ్చో పరిమితం చేస్తుంది, నవీకరణలు తెలిసిన రంధ్రాలను మూస్తాయి.",
  "q1.pubkey":"బహిరంగ కీ (e = 3, n = 33), రహస్య కీ d = 7. m = {m} ను గూఢలేఖనం చేసి, ఫలితాన్ని తిరిగి తెరువు.",
  "s1.pubkey":"తెరిస్తే అసలు సందేశం తిరిగి వస్తుంది",
  "a1.pubkey":"c = {c}; తెరిచిన m = {m}",
  "q2.pubkey":"బహిరంగ కీ పంచడం ఎందుకు సురక్షితం, రహస్య కీ ఎందుకు కాదు?",
  "s2.pubkey":"బహిరంగ కీ తాళం మాత్రమే వేస్తుంది",
  "s2b.pubkey":"రహస్య కీ తెరుస్తుంది; అది ఉన్నవారు సందేశాలు చదవగలరు",
  "a2.pubkey":"బహిరంగ కీ తాళం మాత్రమే; రహస్య కీ దాచు",
  "q7.0":"ఒక ఫారం వయసు అడుగుతుంది. ప్రోగ్రామ్ ఏ ఇన్‌పుట్ తిరస్కరించాలి: 15, −4, 300?",
  "q7.1":"పేరు పెట్టె 10 000 అక్షరాలు అనుమతిస్తుంది. ఏ తనిఖీ జోడించాలి?",
  "q7.2":"దొంగిలించి నకలు చేసిన దత్తాంశాన్ని ఏది కాపాడుతుంది: బలమైన పాస్‌వర్డా, గూఢలేఖనమా?",
  "s7a":"ఏ ఇన్‌పుట్‌నైనా వాడే ముందు రకం, పరిధి, పొడవు తనిఖీ చెయ్యి.",
  "s7b":"రక్షణ పొరలు కలిసి పనిచేస్తాయి; ప్రతిదీ వేరే దాడిని ఆపుతుంది.",
  "a7":"−4, 300 తిరస్కరించు · పొడవు పరిమితి · గూఢలేఖనం (ప్రశ్నల క్రమంలో)"
 },
 ta:{
  "sw.cntBig":"சுமார் 1 க்குப் பின் {e} பூஜ்ஜியங்கள்","sw.zeros":"1 க்குப் பின் {e} பூஜ்ஜியங்கள்","sw.cz0":"ஒரு ரகசியக் குறிப்பு <b>சீசர் மறைகுறியீட்டைப்</b> பயன்படுத்துகிறது: ஒவ்வோர் எழுத்தும் எழுத்து வரிசையில் {k} இடங்கள் முன்னே நகர்கிறது (\"சாவி\" {k}).","sw.cz01":"ஒரு ரகசியக் குறிப்பு <b>சீசர் மறைகுறியீட்டைப்</b> பயன்படுத்துகிறது: ஒவ்வோர் எழுத்தும் எழுத்து வரிசையில் {k} இடம் முன்னே நகர்கிறது (\"சாவி\" {k}).","sw.cz1":"எனவே A ஆனது {A}, B ஆனது {B} ஆகின்றன, எழுத்து வரிசை சுற்றி வருகிறது: Z ஆனது {Z}. படிக்க, ஒவ்வோர் எழுத்தையும் {k} பின்னே நகர்த்துங்கள்.","sw.cz2":"ஆனால் சாத்தியமான நகர்வுகள் <b>25</b> மட்டுமே. யாரும் சில நிமிடங்களில் கையால் எல்லாவற்றையும் முயலலாம், எனவே இந்தக் குறியீடு <b>வலுவற்றது</b>.","sw.cz3":"உண்மையான குறியீடுகள் மிக அதிக வாய்ப்புகள் உள்ள சாவிகளைப் பயன்படுத்துகின்றன, அதிவேகக் கணினிகளாலும் எல்லாவற்றையும் ஒருபோதும் முயல முடியாது.","sw.czTry":"முயன்று பாருங்கள்: நீளம் L நகர்த்தியை நகர்த்தி (இங்கே அது நகர்வை அமைக்கிறது), நீல ரகசிய எழுத்துகள் மாறுவதைப் பாருங்கள்.","sw.pk0":"A, B க்கு ரகசிய எண் {m} ஐ அனுப்ப விரும்புகிறது. B எல்லோருக்கும் ஒரு திறந்த பூட்டை வைத்துள்ளது: <b>பொதுச் சாவி</b> (3, 33).","sw.pk1":"<b>பொதுச் சாவி</b> குறியீடுகள் இரண்டு சாவிகளைப் பயன்படுத்துகின்றன: பொதுச் சாவியால் பூட்ட மட்டுமே முடியும், ரகசியமாக வைத்த தனிச் சாவியால் மட்டுமே திறக்க முடியும்.","sw.pk2":"பூட்டுதல்: {m} × {m} × {m} = {m3}. 33 ஆல் வகுத்து மீதியை (மிஞ்சுவதை) வைத்துக்கொள்ளுங்கள்: <b>{c}</b>. {c} ஐ யார் வேண்டுமானாலும் பார்க்கலாம்.","sw.pk3":"திறத்தல்: B, {c} இன் 7 நகல்களைப் பெருக்குகிறது (7 என்பது தனிச் சாவி), 33 ஆல் வகுத்த மீதியை வைத்துக்கொள்கிறது. மீண்டும் {m} வருகிறது.","sw.pk4":"உண்மையான சாவிகள் நூற்றுக்கணக்கான இலக்கங்கள் நீளம், எனவே பொதுச் சாவியிலிருந்து தனிச் சாவியை யாராலும் கண்டுபிடிக்க முடியாது.","sw.pkTry":"முயன்று பாருங்கள்: ரகசிய எண்ணை மாற்ற நீளம் L நகர்த்தியை நகர்த்தி, பூட்டிய எண் c மாறுவதைப் பாருங்கள்.","sw.plc":"{n} இடங்கள்","sw.plc1":"1 இடம்","sw.chr":"{n} எழுத்துக்குறிகள்","sw.chr1":"1 எழுத்துக்குறி","sw.let":"{n} எழுத்துகள்","sw.let1":"1 எழுத்து","sw.st_pin":"கைபேசி பின்னின் நீளம் {len}, ஒவ்வோர் இடத்திலும் {N} குறிகளில் எதுவும் இருக்கலாம்{x}.","sw.n10":"(இலக்கங்கள் 0 முதல் 9)","sw.st_school":"பள்ளி உள்நுழைவுக் கடவுச்சொல்லின் நீளம் {len}, ஒவ்வொன்றும் {N} குறிகளில் எதுவாகவும் இருக்கலாம்{x}.","sw.n62":"(சிறிய எழுத்துகள், பெரிய எழுத்துகள், இலக்கங்கள்)","sw.st_phrase":"ஒரு கடவுத்தொடரின் நீளம் {len}, ஒவ்வோர் இடத்திலும் {N} குறிகளில் எதுவும் இருக்கலாம்{x}.","sw.n26":"(சிறிய எழுத்துகள் a முதல் z)","sw.st_phish":"ஒரு மோசடிச் செய்தி (ஃபிஷிங்) உங்கள் கடவுச்சொல்லைக் கேட்கிறது: {len}, ஒவ்வொன்றும் {N} குறிகளில் ஒன்று.","sw.st_twofa":"உள்நுழைய உங்களுக்குக் கடவுச்சொல் வேண்டும், {N} குறிகளிலிருந்து {len}, அதோடு உங்கள் கைபேசிக்கு வரும் 6 இலக்கக் குறியீடு.","sw.st_other":"ஒரு கடவுச்சொல்லின் நீளம் {L}, ஒவ்வோர் இடத்துக்கும் {N} குறிகள்.","sw.strong":"முயல <b>மிக அதிகமான</b> கடவுச்சொற்கள் சாத்தியமாக இருக்கும்போது கடவுச்சொல் வலுவானது. ஒவ்வொரு கூடுதல் இடமும் வாய்ப்புகளின் எண்ணிக்கையைப் பெருக்குகிறது.","sw.mult":"{N} ஐ அதனாலேயே {L} முறை பெருக்கினால் = <b>{cnt}</b> சாத்தியமான கடவுச்சொற்கள். அதாவது வலிமை {H} பிட்கள் (ஒவ்வொரு கூடுதல் பிட்டும் தேவையான ஊகங்களை இரட்டிப்பாக்குகிறது).","sw.mult1":"{N} ஐ அதனாலேயே {L} முறை பெருக்கினால் = <b>{cnt}</b> சாத்தியமான கடவுச்சொற்கள். அதாவது வலிமை {H} பிட்கள் (ஒவ்வொரு கூடுதல் பிட்டும் தேவையான ஊகங்களை இரட்டிப்பாக்குகிறது).","sw.gUnder":"வினாடிக்கு நூறு கோடி முறை ஊகிக்கும் கணினிக்கு எல்லாவற்றையும் முயல <b>1 வினாடிக்கும் குறைவு</b> போதும்.","sw.gAbout":"வினாடிக்கு நூறு கோடி முறை ஊகிக்கும் கணினிக்கு எல்லாவற்றையும் முயலச் சுமார் <b>{t}</b> ஆகும்.","sw.weak":"அது <b>வலுவற்றது</b>.","sw.aPin":"அதனால்தான் சில தவறான பின்களுக்குப் பிறகு கைபேசிகள் பூட்டிக்கொள்கின்றன. பிறந்தநாளை ஒருபோதும் பயன்படுத்தாதீர்கள்.","sw.aPhish":"ஆனால் வலுவான கடவுச்சொல்லும் போலிப் பக்கத்தில் தட்டச்சு செய்தால் பயனில்லை. நில்லுங்கள், வேறு வழியில் சரிபாருங்கள், ஒரு பெரியவரிடம் சொல்லுங்கள்.","sw.aTwofa":"குறியீட்டுடன் அது சுமார் {H} பிட்கள் ஆகிறது, திருடிய கடவுச்சொல் மட்டும் போதாது.","sw.aOther":"ஒவ்வொரு கணக்குக்கும் வேறு கடவுச்சொல் பயன்படுத்துங்கள், ஒன்று கசிந்தாலும் எல்லாம் திறக்காதபடி.","sw.try":"முயன்று பாருங்கள்: நீளம் L ஐ அதிகரித்து, அதிகக் குறிகளைச் சேர்ப்பதை விட வலிமைப் பட்டை மிக வேகமாக வளர்வதைப் பாருங்கள்.",
  "name":"இணையப் பாதுகாப்பு: வலுவான கடவுச்சொற்கள், மறைகுறியீடுகள், பாதுகாப்பாக இருத்தல்",
  "fsub":"H = பிட்களில் வலிமை, L = நீளம், N = ஒவ்வொரு இடத்திலும் இருக்கக்கூடிய குறியீடுகளின் எண்ணிக்கை; N^L = சாத்தியமான கடவுச்சொற்கள் — ஒவ்வொரு கூடுதல் பிட்டும் தேவையான ஊகங்களை இரு மடங்காக்கும்",
  "idea":"முயன்று பார்க்க மிக அதிக வாய்ப்புகள் இருந்தால் கடவுச்சொல் வலுவானது. ஒவ்வொரு இடத்திலும் N குறியீடுகள் இருக்கலாம், எனவே L நீளக் கடவுச்சொல்லுக்கு N^L வாய்ப்புகள், அதாவது H = L × log₂ N பிட்கள். நீளமே அதிகம் உதவுகிறது. வலுவான கடவுச்சொற்கள், இரு-படி உள்நுழைவு, புதுப்பிப்புகள், கவனமான சொடுக்கல் சேர்ந்து கணக்குகளையும் தனிப்பட்ட தரவையும் காக்கின்றன.",
  "p.L":"நீளம் L","p.N":"ஒரு இடத்துக்குக் குறியீடுகள் N",
  "ex.pin":"🔢 கைபேசி பின்","ex.school":"🔑 பள்ளி உள்நுழைவுக் கடவுச்சொல்","ex.phrase":"📝 நீண்ட கடவுத்தொடர்","ex.caesar":"🔐 சீசர் மறைகுறியீட்டில் ரகசியக் குறிப்பு","ex.phish":"🎣 மோசடிச் செய்தியைக் கண்டறி","ex.twofa":"📲 இரு-படி உள்நுழைவு",
  "v.comb":"சாத்தியமான கடவுச்சொற்கள்","v.H":"வலிமை H","v.t":"அனைத்தையும் முயல நேரம் (நொடிக்கு 10^9)","v.H2":"6 இலக்கக் குறியுடன்","v.key":"நகர்வுச் சாவி","v.keys":"சாத்தியமான சீசர் சாவிகள்","v.sub":"முழு எழுத்து மாற்றச் சாவிகள்",
  "u.bits":"பிட்கள்","u.less":"1 s க்குக் குறைவு","u.min":"நிமி","u.h":"மணி","u.d":"நாட்கள்","u.y":"ஆண்டுகள்",
  "lv0":"பலவீனம்","lv1":"சுமார்","lv2":"நல்லது","lv3":"வலுவானது",
  "t1":"நீளம் {L}, ஒவ்வொரு இடத்திலும் {N} குறியீடுகள் என்றால் N^L = {c} சாத்தியமான கடவுச்சொற்கள், வலிமை {H} பிட்கள்.",
  "t1c":"சீசர் மறைகுறியீடு ஒவ்வொரு எழுத்தையும் ஒரே சாவியால் நகர்த்துகிறது: சாவி {k} என்றால் A, {k} இடங்கள் தள்ளியுள்ள எழுத்தாகிறது.",
  "t2.pin":"நொடிக்கு நூறு கோடி ஊகங்கள் செய்யும் கணினிக்குச் சுமார் {t} ஆகும்; அதனால்தான் சில தவறான பின்களுக்குப் பின் கைபேசி பூட்டிக்கொள்கிறது அல்லது மெதுவாகிறது.",
  "t2.school":"நொடிக்கு நூறு கோடி வீதம் அனைத்தையும் முயலச் சுமார் {t}. விசித்திரக் குறியீடுகளைச் சேர்ப்பதை விட நீளத்தைக் கூட்டுவது சிறந்தது: ஒவ்வொரு கூடுதல் எழுத்தும் வாய்ப்புகளை {N} மடங்காக்கும்.",
  "t2.phrase":"நீளமானது, நினைவில் வைக்க எளிது: அனைத்தையும் முயலச் சுமார் {t}. தொடர்பில்லாத சில சீரற்ற சொற்கள் வலுவான, நினைவில் நிற்கும் தொடராகும்.",
  "t2.caesar":"25 நகர்வுகள் மட்டுமே உள்ளன, எனவே யாரும் கையால் நிமிடங்களில் அனைத்தையும் முயலலாம். முழு எழுத்து மாற்றத்துக்கு 26! ≈ 4 × 10^26 சாவிகள்; நவீன மறைகுறியாக்கம் 128 பிட் அல்லது அதற்கு மேற்பட்ட சாவிகளைப் பயன்படுத்துகிறது.",
  "t2.phish":"{H} பிட் கடவுச்சொல்லும் போலிப் பக்கத்தில் தட்டச்சு செய்தால் பயனில்லை. மோசடிச் செய்தி மனிதர்களை ஏமாற்றுகிறது, கணினிகளை அல்ல — எனவே பாதுகாப்பு: நின்று சரிபாருங்கள்.",
  "t2.twofa":"கடவுச்சொல் மட்டும் {H} பிட்கள்; ஒவ்வொரு 30 s க்கும் மாறும் 6 இலக்கக் குறியுடன் அது சுமார் {H2} பிட்கள் ஆகிறது, திருடப்பட்ட கடவுச்சொல் மட்டும் போதாது.",
  "t3.pin":"கேளுங்கள்: 4 இலக்கத்தை விட 6 இலக்கப் பின்கள் எத்தனை மடங்கு அதிகம்? (10 × 10 = 100 மடங்கு.) பின் ஏன் பிறந்தநாளாக இருக்கக் கூடாது?",
  "t3.school":"கேளுங்கள்: ஒவ்வொரு கணக்குக்கும் ஏன் வேறு கடவுச்சொல்? (ஒரு தளத்தில் கசிந்தாலும் மற்றவை பாதுகாப்பாக இருக்கும்.) கடவுச்சொல் மேலாளர் அவற்றை நினைவில் வைக்கலாம்.",
  "t3.phrase":"கேளுங்கள்: எது வலுவானது, சிறிய விசித்திரக் கடவுச்சொல்லா அல்லது நான்கு சீரற்ற சொற்களா? எண்ணுங்கள்: பொதுவாக நீளமே வெல்லும்.",
  "t3.caesar":"கேளுங்கள்: சாவி இல்லாமல் சீசர் மறைகுறியீட்டை எப்படி உடைப்பது? (25 நகர்வுகளையும் முயலுங்கள், அல்லது அதிகம் வரும் எழுத்தைப் பாருங்கள்.) அதனால்தான் உண்மையான மறைகுறியாக்கம் மிகப் பெரிய சாவித் தொகுப்புகளைப் பயன்படுத்துகிறது.",
  "t3.phish":"கேளுங்கள்: சொடுக்காவிட்டால் 10 நிமிடத்தில் கணக்கு மூடப்படும் என்று செய்தி வருகிறது. எச்சரிக்கை அறிகுறிகள் என்ன, யாரிடம் சரிபார்க்கலாம்?",
  "t3.twofa":"கேளுங்கள்: சமநிலை என்ன? (ஒவ்வொரு உள்நுழைவுக்கும் ஒரு கூடுதல் படி, கைபேசியை உடன் வைத்தல் — பதிலுக்கு மிக அதிகப் பாதுகாப்பு.) பாதுகாப்பு முடிவுகள் எப்போதும் பாதுகாப்பு, செலவு, எளிமை இடையே சமநிலை.",
  "t4":"தரவை மூன்று வழிகளில் காக்கவும்: பௌதிகம் (திரையைப் பூட்டு, கருவிகளை உடன் வை), இலக்கமுறை (புதுப்பிப்புகள், நச்சுநிரல் தடுப்பு, காப்புப்பிரதி, இரு-படி உள்நுழைவு), நடத்தை (கடவுச்சொல்லைப் பகிராதே, சொடுக்கும் முன் யோசி, பெரியவரிடம் சொல்).",
  "t5":"தீம்பொருள் என்பது வைரஸ், பிணைத்தொகைப் பொருள் போன்ற தீங்கான மென்பொருள்; அது கோப்புகளைத் திருடலாம் அல்லது பூட்டலாம். செயலிகளை அதிகாரப்பூர்வக் கடைகளிலிருந்து மட்டும் பெறுங்கள், புதுப்பிப்புகளை இயக்கத்தில் வையுங்கள், முக்கிய வேலையைக் காப்புப்பிரதி எடுங்கள். இணையத்தில் தனிப்பட்ட தகவலைக் குறைவாகப் பகிருங்கள்: பொதுப் பதிவுகள் என்றும் நிலைக்கலாம்.",
  "q1":"பலகையில்: கடவுச்சொல் நீளம் {L}, ஒவ்வொரு இடமும் {N} குறியீடுகளில் ஒன்றாக இருக்கலாம். எத்தனை கடவுச்சொற்கள் சாத்தியம், பிட்களில் வலிமை என்ன?",
  "s1t":"நொடிக்கு நூறு கோடி ஊகங்களில் அனைத்தையும் முயலச் சுமார் {t}.",
  "a1":"N^L = {c} கடவுச்சொற்கள்; H = {H} பிட்கள்",
  "q1c":"பலகையில்: சீசர் மறைகுறியீடு நகர்வு {k} ஐப் பயன்படுத்துகிறது. A எந்த எழுத்தாகும்? முயல எத்தனை நகர்வுகள் உள்ளன?",
  "s1c":"எழுத்து வரிசையில் {k} இடங்கள் முன்னே நகர்த்து:",
  "q2":"{L} இலக்க வெவ்வேறு பின்கள் எத்தனை? 4 இலக்கத்தை விட 6 இலக்கப் பின்கள் எத்தனை மடங்கு?",
  "a2":"{n} பின்கள்; 6 இலக்கப் பின்கள் 4 இலக்கத்தை விட 100 மடங்கு",
  "q3":"ஒரு கடவுச்சொல்லின் {L} இடங்கள் ஒவ்வொன்றிலும் {N} சாத்தியமான குறியீடுகள். பிட்களில் அதன் வலிமை H என்ன?",
  "a3":"வலிமை {H} பிட்கள்",
  "q4":"{w} என்ற சொல்லைச் சீசர் நகர்வு {k} மூலம் மறைகுறியாக்குக.",
  "s4":"ஒவ்வொரு எழுத்தையும் எழுத்து வரிசையில் {k} இடங்கள் முன்னே நகர்த்து:",
  "q5.prize":"ஒரு செய்தி: 'நீங்கள் இலவசக் கைபேசி வென்றீர்கள்! 10 நிமிடத்தில் இந்த இணைப்பைச் சொடுக்கிக் கடவுச்சொல்லை உள்ளிடுங்கள்.' எச்சரிக்கை அறிகுறிகள் என்ன, என்ன செய்ய வேண்டும்?",
  "q5.bank":"வங்கியிலிருந்து வந்தது போன்ற மின்னஞ்சல்: 'உங்கள் கணக்கில் சிக்கல். உங்கள் பின்னையும் நாங்கள் அனுப்பும் குறியையும் பதிலாக அனுப்புங்கள்.' எச்சரிக்கை அறிகுறிகள் என்ன, என்ன செய்ய வேண்டும்?",
  "q5.friend":"நண்பரின் கணக்கிலிருந்து திடீர்ச் செய்தி: 'நான் சிக்கியுள்ளேன், இந்த விசித்திர இணைப்பில் பணம் அனுப்பு.' எச்சரிக்கை அறிகுறிகள் என்ன, என்ன செய்ய வேண்டும்?",
  "a5":"சொடுக்காதே, பதில் அனுப்பாதே; அந்த நபர் அல்லது நிறுவனத்துடன் வேறு வழியில் சரிபார் (அழை, அதிகாரப்பூர்வச் செயலியைப் பயன்படுத்து); பெரியவரிடம் சொல்; செய்தியைப் புகாரளித்து நீக்கு",
  "q6":"ஒரு கடவுச்சொல்லின் வலிமை {b} பிட்கள். இரு-படி உள்நுழைவு 6 இலக்கக் குறியைச் சேர்க்கிறது. உள்நுழைவு சுமார் எவ்வளவு வலுவாகிறது?",
  "s6":"{b} + 20 = {c} பிட்கள்; ஒவ்வொரு பிட்டும் ஊகங்களை இரு மடங்காக்கும், 2^20 ≈ 1 000 000",
  "a6":"சுமார் 20 பிட்கள் அதிகம்: சுமார் பத்து லட்சம் மடங்கு அதிக ஊகங்கள்",
  "c.plain":"சாதாரணம்","c.secret":"ரகசியம்","c.msg":"செய்தி","c.shift":"நகர்வு = {k}","c.keys1":"சீசர்: 25 சாவிகள்","c.keys2":"கையாலேயே முயலலாம்","c.keys3":"→ பலவீனம்",
  "c.k25":"சீசர்: 25 சாவிகள்","c.k26":"எழுத்து மாற்றம்: 26! ≈ 4 × 10^26 சாவிகள்",
  "c.m1":"🎉 நீங்கள் பரிசு வென்றீர்கள்!","c.m2":"⏰ 10 நிமிடத்தில் பதிலளி!","c.m3":"🔗 தெரியாத இணைப்பு","c.m4":"🔑 கடவுச்சொல், குறி அனுப்பு",
  "c.f1":"அவசரம், அழுத்தம்","c.f2":"எதிர்பாராத அனுப்புநர்","c.f3":"விசித்திர இணைப்பு","c.f4":"ரகசியங்களைக் கேட்கிறது",
  "c.do1":"✋ நில்: சொடுக்காதே","c.do2":"📞 வேறு வழியில் சரிபார்","c.do3":"🧑‍🏫 பெரியவரிடம் சொல்",
  "c.pw":"உங்கள் கடவுச்சொல்: {H} பிட்கள்","c.pw2":"கொடுத்துவிட்டால் பயனில்லை",
  "c.strength":"பிட்களில் வலிமை","c.cpin":"4 இலக்கப் பின்","c.cschool":"8 எழுத்துகள், இலக்கங்கள்","c.cphrase":"20 சிற்றெழுத்துகள்","c.cnow":"பலகையில்",
  "c.time":"அனைத்தையும் முயல நேரம்:","c.code":"6 இலக்கக் குறி","c.s1":"கடவுச்சொல் ✔","c.s2":"கைபேசியிலிருந்து குறி","c.s3":"உள்நுழைந்தது",
  "ex.pubkey":"🔐 பொதுச் சாவி மறையாக்கம்: திறந்த பூட்டு",
  "v.pub":"பொதுச் சாவி",
  "v.priv":"தனிச் சாவி",
  "pk.s1":"ஆ, அ வுக்குத் திறந்த பூட்டை அனுப்புகிறார் (பொதுச் சாவி)",
  "pk.s2":"அ செய்தியைப் பூட்டுகிறார்: c = m³ % 33",
  "pk.s3":"பூட்டிய பெட்டி பயணிக்கும்; யாரும் பார்க்கலாம்",
  "pk.s4":"ஆ வின் தனிச் சாவி 7 மட்டுமே திறக்கும்",
  "pk.pct":"% = வகுத்த பின் மீதி",
  "pk.tip":"பொதுச் சாவியால் பூட்டு, தனிச் சாவியால் திற",
  "t1.pubkey":"அ எண் {m} ஐ அனுப்ப விரும்புகிறார். ஆ வின் பொதுச் சாவியால் பூட்டுகிறார்: c = {m}³ % 33 = {c}. {c} ஐ யாரும் பார்க்கலாம், ஆனால் ஆ வின் தனிச் சாவி மட்டுமே அதை மீண்டும் {m} ஆக்கும்.",
  "t2.pubkey":"பொதுச் சாவி மறையாக்கத்தில் சாவி இணை உண்டு: பொதுச் சாவி பூட்டும், தனிச் சாவி திறக்கும். உண்மைச் சாவிகள் நூற்றுக்கணக்கான இலக்கங்கள் கொண்டவை; எனவே தனிச் சாவியைக் கணிக்க மிக அதிக நேரம் ஆகும்.",
  "t3.pubkey":"கேள்: ஆ திறந்த பூட்டை உலகம் முழுவதும் ஏன் காட்டலாம், ஆனால் தனிச் சாவியை ஏன் ஒருபோதும் பகிரக்கூடாது?",
  "t6":"நிரல்கள் உள்ளீட்டைச் சரிபார்க்க வேண்டும்: வயது 0 முதல் 120 வரையான எண்ணா, உரை நீள வரம்பு, எதிர்பாராத எழுத்துகள் மறுப்பு. சரிபார்க்காத உள்ளீட்டில் பல தாக்குதல்கள் தொடங்குகின்றன.",
  "t7":"பாதுகாப்புகளை ஒப்பிடு: மறையாக்கம் தரவை மறைக்கும், அடையாளச் சரிபார்ப்பு (கடவுச்சொல், இருபடிச் சரிபார்ப்பு) நீ யார் என நிரூபிக்கும், அணுகல் கட்டுப்பாடு யார் என்ன செய்யலாம் என வரம்பிடும், புதுப்பிப்புகள் தெரிந்த ஓட்டைகளை அடைக்கும்.",
  "q1.pubkey":"பொதுச் சாவி (e = 3, n = 33), தனிச் சாவி d = 7. m = {m} ஐ மறையாக்கி, பின் விளைவைத் திற.",
  "s1.pubkey":"திறந்தால் மூலச் செய்தி திரும்பக் கிடைக்கும்",
  "a1.pubkey":"c = {c}; திறந்த m = {m}",
  "q2.pubkey":"பொதுச் சாவியைப் பகிர்வது ஏன் பாதுகாப்பானது, தனிச் சாவியை ஏன் அல்ல?",
  "s2.pubkey":"பொதுச் சாவி பூட்ட மட்டுமே முடியும்",
  "s2b.pubkey":"தனிச் சாவி திறக்கும்; அதை வைத்திருப்பவர் செய்திகளைப் படிக்கலாம்",
  "a2.pubkey":"பொதுச் சாவி பூட்ட மட்டும்; தனிச் சாவியை மறைவாக வை",
  "q7.0":"ஒரு படிவம் வயதைக் கேட்கிறது. நிரல் எந்த உள்ளீட்டை மறுக்க வேண்டும்: 15, −4, 300?",
  "q7.1":"பெயர்ப் பெட்டி 10 000 எழுத்துகளை ஏற்கிறது. என்ன சோதனை சேர்க்க வேண்டும்?",
  "q7.2":"திருடி நகலெடுத்த தரவை எது காக்கும்: வலுவான கடவுச்சொல்லா, மறையாக்கமா?",
  "s7a":"எந்த உள்ளீட்டையும் பயன்படுத்தும் முன் வகை, வீச்சு, நீளம் சரிபார்.",
  "s7b":"பாதுகாப்பு அடுக்குகள் சேர்ந்து வேலை செய்யும்; ஒவ்வொன்றும் வேறு தாக்குதலைத் தடுக்கும்.",
  "a7":"−4, 300 ஐ மறு · நீளத்தை வரம்பிடு · மறையாக்கம் (கேள்விகளின் வரிசையில்)"
 },
 kn:{
  "sw.cntBig":"ಸುಮಾರು 1 ರ ನಂತರ {e} ಸೊನ್ನೆಗಳು","sw.zeros":"1 ರ ನಂತರ {e} ಸೊನ್ನೆಗಳು","sw.cz0":"ಒಂದು ರಹಸ್ಯ ಚೀಟಿ <b>ಸೀಸರ್ ಗೂಢಲಿಪಿ</b> ಬಳಸುತ್ತದೆ: ಪ್ರತಿ ಅಕ್ಷರ ವರ್ಣಮಾಲೆಯಲ್ಲಿ {k} ಸ್ಥಾನ ಮುಂದೆ ಸರಿಯುತ್ತದೆ (\"ಕೀಲಿ\" {k}).","sw.cz01":"ಒಂದು ರಹಸ್ಯ ಚೀಟಿ <b>ಸೀಸರ್ ಗೂಢಲಿಪಿ</b> ಬಳಸುತ್ತದೆ: ಪ್ರತಿ ಅಕ್ಷರ ವರ್ಣಮಾಲೆಯಲ್ಲಿ {k} ಸ್ಥಾನ ಮುಂದೆ ಸರಿಯುತ್ತದೆ (\"ಕೀಲಿ\" {k}).","sw.cz1":"ಆದ್ದರಿಂದ A ಯು {A}, B ಯು {B} ಆಗುತ್ತವೆ, ವರ್ಣಮಾಲೆ ಸುತ್ತಿ ಬರುತ್ತದೆ: Z ಯು {Z}. ಓದಲು ಪ್ರತಿ ಅಕ್ಷರವನ್ನು {k} ಹಿಂದಕ್ಕೆ ಸರಿಸಿ.","sw.cz2":"ಆದರೆ ಸಾಧ್ಯವಿರುವ ಸರಿತಗಳು <b>25</b> ಮಾತ್ರ. ಯಾರಾದರೂ ಕೆಲವು ನಿಮಿಷಗಳಲ್ಲಿ ಕೈಯಿಂದ ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಬಹುದು, ಆದ್ದರಿಂದ ಈ ಲಿಪಿ <b>ದುರ್ಬಲ</b>.","sw.cz3":"ನಿಜವಾದ ಲಿಪಿಗಳು ಎಷ್ಟು ಹೆಚ್ಚು ಸಾಧ್ಯತೆಗಳ ಕೀಲಿಗಳನ್ನು ಬಳಸುತ್ತವೆಯೆಂದರೆ, ಅತಿ ವೇಗದ ಕಂಪ್ಯೂಟರ್‌ಗಳೂ ಎಲ್ಲವನ್ನೂ ಎಂದಿಗೂ ಪ್ರಯತ್ನಿಸಲಾರವು.","sw.czTry":"ಪ್ರಯತ್ನಿಸಿ: ಉದ್ದ L ಸ್ಲೈಡರ್ ಸರಿಸಿ (ಇಲ್ಲಿ ಅದು ಸರಿತವನ್ನು ನಿರ್ಧರಿಸುತ್ತದೆ), ನೀಲಿ ರಹಸ್ಯ ಅಕ್ಷರಗಳು ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.pk0":"A, B ಗೆ ರಹಸ್ಯ ಸಂಖ್ಯೆ {m} ಕಳುಹಿಸಲು ಬಯಸುತ್ತದೆ. B ಎಲ್ಲರಿಗಾಗಿ ತೆರೆದ ಬೀಗ ಇಟ್ಟಿದೆ: <b>ಸಾರ್ವಜನಿಕ ಕೀಲಿ</b> (3, 33).","sw.pk1":"<b>ಸಾರ್ವಜನಿಕ ಕೀಲಿ</b> ಲಿಪಿಗಳು ಎರಡು ಕೀಲಿಗಳನ್ನು ಬಳಸುತ್ತವೆ: ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಬೀಗ ಹಾಕಲು ಮಾತ್ರ ಸಾಧ್ಯ, ರಹಸ್ಯವಾಗಿಟ್ಟ ಖಾಸಗಿ ಕೀಲಿ ಮಾತ್ರ ತೆರೆಯಬಲ್ಲದು.","sw.pk2":"ಬೀಗ: {m} × {m} × {m} = {m3}. 33 ರಿಂದ ಭಾಗಿಸಿ ಶೇಷ (ಉಳಿದದ್ದು) ಇಟ್ಟುಕೊಳ್ಳಿ: <b>{c}</b>. {c} ಅನ್ನು ಯಾರು ಬೇಕಾದರೂ ನೋಡಬಹುದು.","sw.pk3":"ತೆರೆಯುವುದು: B, {c} ಯ 7 ಪ್ರತಿಗಳನ್ನು ಗುಣಿಸುತ್ತದೆ (7 ಖಾಸಗಿ ಕೀಲಿ), 33 ರಿಂದ ಭಾಗಿಸಿದ ಶೇಷ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ. ಮತ್ತೆ {m} ಬರುತ್ತದೆ.","sw.pk4":"ನಿಜವಾದ ಕೀಲಿಗಳು ನೂರಾರು ಅಂಕಿಗಳಷ್ಟು ಉದ್ದ, ಆದ್ದರಿಂದ ಸಾರ್ವಜನಿಕ ಕೀಲಿಯಿಂದ ಖಾಸಗಿ ಕೀಲಿಯನ್ನು ಯಾರೂ ಕಂಡುಹಿಡಿಯಲಾರರು.","sw.pkTry":"ಪ್ರಯತ್ನಿಸಿ: ರಹಸ್ಯ ಸಂಖ್ಯೆ ಬದಲಿಸಲು ಉದ್ದ L ಸ್ಲೈಡರ್ ಸರಿಸಿ, ಬೀಗ ಹಾಕಿದ ಸಂಖ್ಯೆ c ಬದಲಾಗುವುದನ್ನು ನೋಡಿ.","sw.plc":"{n} ಸ್ಥಾನಗಳು","sw.plc1":"1 ಸ್ಥಾನ","sw.chr":"{n} ಅಕ್ಷರ ಚಿಹ್ನೆಗಳು","sw.chr1":"1 ಅಕ್ಷರ ಚಿಹ್ನೆ","sw.let":"{n} ಅಕ್ಷರಗಳು","sw.let1":"1 ಅಕ್ಷರ","sw.st_pin":"ಫೋನ್ ಪಿನ್‌ನ ಉದ್ದ {len}, ಪ್ರತಿ ಸ್ಥಾನದಲ್ಲೂ {N} ಚಿಹ್ನೆಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಇರಬಹುದು{x}.","sw.n10":"(ಅಂಕಿಗಳು 0 ಯಿಂದ 9)","sw.st_school":"ಶಾಲಾ ಲಾಗಿನ್ ಪಾಸ್‌ವರ್ಡ್‌ನ ಉದ್ದ {len}, ಪ್ರತಿಯೊಂದೂ {N} ಚಿಹ್ನೆಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಆಗಬಹುದು{x}.","sw.n62":"(ಸಣ್ಣ ಅಕ್ಷರಗಳು, ದೊಡ್ಡ ಅಕ್ಷರಗಳು ಮತ್ತು ಅಂಕಿಗಳು)","sw.st_phrase":"ಒಂದು ಪಾಸ್‌ವರ್ಡ್ ವಾಕ್ಯದ ಉದ್ದ {len}, ಪ್ರತಿ ಸ್ಥಾನದಲ್ಲೂ {N} ಚಿಹ್ನೆಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಇರಬಹುದು{x}.","sw.n26":"(ಸಣ್ಣ ಅಕ್ಷರಗಳು a ಯಿಂದ z)","sw.st_phish":"ಒಂದು ಮೋಸದ ಸಂದೇಶ (ಫಿಶಿಂಗ್) ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುತ್ತದೆ: {len}, ಪ್ರತಿಯೊಂದೂ {N} ಚಿಹ್ನೆಗಳಲ್ಲಿ ಒಂದು.","sw.st_twofa":"ಲಾಗಿನ್ ಆಗಲು ನಿಮಗೆ ಪಾಸ್‌ವರ್ಡ್ ಬೇಕು, {N} ಚಿಹ್ನೆಗಳಿಂದ {len}, ಜೊತೆಗೆ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬರುವ 6 ಅಂಕಿಯ ಕೋಡ್.","sw.st_other":"ಒಂದು ಪಾಸ್‌ವರ್ಡ್‌ನ ಉದ್ದ {L}, ಪ್ರತಿ ಸ್ಥಾನಕ್ಕೆ {N} ಚಿಹ್ನೆಗಳು.","sw.strong":"ಪ್ರಯತ್ನಿಸಲು <b>ತುಂಬಾ ಹೆಚ್ಚು</b> ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಸಾಧ್ಯವಿದ್ದಾಗ ಪಾಸ್‌ವರ್ಡ್ ಬಲವಾಗಿರುತ್ತದೆ. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಸ್ಥಾನ ಸಾಧ್ಯತೆಗಳ ಸಂಖ್ಯೆಯನ್ನು ಗುಣಿಸುತ್ತದೆ.","sw.mult":"{N} ಅನ್ನು ಅದರಿಂದಲೇ {L} ಬಾರಿ ಗುಣಿಸಿದರೆ = <b>{cnt}</b> ಸಾಧ್ಯ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು. ಅಂದರೆ ಬಲ {H} ಬಿಟ್ (ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಬಿಟ್ ಬೇಕಾದ ಊಹೆಗಳನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡುತ್ತದೆ).","sw.mult1":"{N} ಅನ್ನು ಅದರಿಂದಲೇ {L} ಬಾರಿ ಗುಣಿಸಿದರೆ = <b>{cnt}</b> ಸಾಧ್ಯ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು. ಅಂದರೆ ಬಲ {H} ಬಿಟ್ (ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಬಿಟ್ ಬೇಕಾದ ಊಹೆಗಳನ್ನು ಎರಡು ಪಟ್ಟು ಮಾಡುತ್ತದೆ).","sw.gUnder":"ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿ ಬಾರಿ ಊಹಿಸುವ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಲು <b>1 ಸೆಕೆಂಡಿಗಿಂತ ಕಡಿಮೆ</b> ಸಾಕು.","sw.gAbout":"ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿ ಬಾರಿ ಊಹಿಸುವ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಲು ಸುಮಾರು <b>{t}</b> ಬೇಕು.","sw.weak":"ಅದು <b>ದುರ್ಬಲ</b>.","sw.aPin":"ಅದಕ್ಕಾಗಿಯೇ ಕೆಲವು ತಪ್ಪು ಪಿನ್‌ಗಳ ನಂತರ ಫೋನ್‌ಗಳು ಲಾಕ್ ಆಗುತ್ತವೆ. ಹುಟ್ಟುಹಬ್ಬವನ್ನು ಎಂದಿಗೂ ಬಳಸಬೇಡಿ.","sw.aPhish":"ಆದರೆ ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್ ಕೂಡ ನಕಲಿ ಪುಟದಲ್ಲಿ ಟೈಪ್ ಮಾಡಿದರೆ ಉಪಯೋಗವಿಲ್ಲ. ನಿಲ್ಲಿ, ಬೇರೆ ರೀತಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ, ಮತ್ತು ಒಬ್ಬ ಹಿರಿಯರಿಗೆ ತಿಳಿಸಿ.","sw.aTwofa":"ಕೋಡ್ ಜೊತೆಗೆ ಅದು ಸುಮಾರು {H} ಬಿಟ್ ಆಗುತ್ತದೆ, ಕದ್ದ ಪಾಸ್‌ವರ್ಡ್ ಒಂದೇ ಸಾಕಾಗುವುದಿಲ್ಲ.","sw.aOther":"ಪ್ರತಿ ಖಾತೆಗೂ ಬೇರೆ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ, ಒಂದು ಸೋರಿಕೆಯಾದರೂ ಎಲ್ಲವೂ ತೆರೆಯದಂತೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಉದ್ದ L ಹೆಚ್ಚಿಸಿ, ಹೆಚ್ಚು ಚಿಹ್ನೆಗಳನ್ನು ಸೇರಿಸುವುದಕ್ಕಿಂತ ಬಲದ ಪಟ್ಟಿ ಬಹಳ ವೇಗವಾಗಿ ಬೆಳೆಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಸೈಬರ್ ಭದ್ರತೆ: ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್, ಗೂಢಲಿಪಿ, ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತೆ",
  "fsub":"H = ಬಿಟ್‌ಗಳಲ್ಲಿ ಬಲ, L = ಉದ್ದ, N = ಪ್ರತಿ ಸ್ಥಾನದಲ್ಲಿ ಸಾಧ್ಯವಿರುವ ಚಿಹ್ನೆಗಳ ಸಂಖ್ಯೆ; N^L = ಸಾಧ್ಯವಿರುವ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು — ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಬಿಟ್ ಬೇಕಾದ ಊಹೆಗಳನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ",
  "idea":"ಪ್ರಯತ್ನಿಸಲು ತುಂಬಾ ಹೆಚ್ಚು ಸಾಧ್ಯತೆಗಳಿದ್ದರೆ ಪಾಸ್‌ವರ್ಡ್ ಬಲವಾಗಿರುತ್ತದೆ. ಪ್ರತಿ ಸ್ಥಾನದಲ್ಲಿ N ಚಿಹ್ನೆಗಳಿರಬಹುದು, ಆದ್ದರಿಂದ L ಉದ್ದದ ಪಾಸ್‌ವರ್ಡ್‌ಗೆ N^L ಸಾಧ್ಯತೆಗಳು, ಅಂದರೆ H = L × log₂ N ಬಿಟ್. ಉದ್ದವೇ ಹೆಚ್ಚು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಬಲವಾದ ಪಾಸ್‌ವರ್ಡ್, ಎರಡು-ಹಂತದ ಲಾಗಿನ್, ನವೀಕರಣಗಳು, ಎಚ್ಚರಿಕೆಯ ಕ್ಲಿಕ್ ಸೇರಿ ಖಾತೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಕಾಪಾಡುತ್ತವೆ.",
  "p.L":"ಉದ್ದ L","p.N":"ಪ್ರತಿ ಸ್ಥಾನಕ್ಕೆ ಚಿಹ್ನೆಗಳು N",
  "ex.pin":"🔢 ಫೋನ್ ಪಿನ್","ex.school":"🔑 ಶಾಲಾ ಲಾಗಿನ್ ಪಾಸ್‌ವರ್ಡ್","ex.phrase":"📝 ಉದ್ದದ ಪಾಸ್‌ವರ್ಡ್ ವಾಕ್ಯ","ex.caesar":"🔐 ಸೀಸರ್ ಗೂಢಲಿಪಿಯ ರಹಸ್ಯ ಚೀಟಿ","ex.phish":"🎣 ಫಿಶಿಂಗ್ ಸಂದೇಶ ಗುರುತಿಸಿ","ex.twofa":"📲 ಎರಡು-ಹಂತದ ಲಾಗಿನ್",
  "v.comb":"ಸಾಧ್ಯವಿರುವ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು","v.H":"ಬಲ H","v.t":"ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸುವ ಸಮಯ (ಸೆಕೆಂಡಿಗೆ 10^9)","v.H2":"6 ಅಂಕಿಯ ಸಂಕೇತದೊಂದಿಗೆ","v.key":"ಸರಿಸುವ ಕೀಲಿ","v.keys":"ಸಾಧ್ಯವಿರುವ ಸೀಸರ್ ಕೀಲಿಗಳು","v.sub":"ಪೂರ್ಣ ಅಕ್ಷರ ಬದಲಾವಣೆಯ ಕೀಲಿಗಳು",
  "u.bits":"ಬಿಟ್","u.less":"1 s ಕ್ಕಿಂತ ಕಡಿಮೆ","u.min":"ನಿಮಿಷ","u.h":"ಗಂಟೆ","u.d":"ದಿನಗಳು","u.y":"ವರ್ಷಗಳು",
  "lv0":"ದುರ್ಬಲ","lv1":"ಸಾಧಾರಣ","lv2":"ಒಳ್ಳೆಯದು","lv3":"ಬಲವಾದದ್ದು",
  "t1":"ಉದ್ದ {L}, ಪ್ರತಿ ಸ್ಥಾನದಲ್ಲಿ {N} ಚಿಹ್ನೆಗಳಿಂದ N^L = {c} ಸಾಧ್ಯ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು, ಬಲ {H} ಬಿಟ್.",
  "t1c":"ಸೀಸರ್ ಗೂಢಲಿಪಿ ಪ್ರತಿ ಅಕ್ಷರವನ್ನು ಒಂದೇ ಕೀಲಿಯಿಂದ ಸರಿಸುತ್ತದೆ: ಕೀಲಿ {k} ಆದರೆ A, {k} ಸ್ಥಾನ ಮುಂದಿನ ಅಕ್ಷರವಾಗುತ್ತದೆ.",
  "t2.pin":"ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿ ಊಹೆ ಮಾಡುವ ಕಂಪ್ಯೂಟರ್‌ಗೆ ಸುಮಾರು {t} ಬೇಕು; ಅದಕ್ಕೇ ಕೆಲವು ತಪ್ಪು ಪಿನ್ ನಂತರ ಫೋನ್ ಬೀಗ ಹಾಕಿಕೊಳ್ಳುತ್ತದೆ ಅಥವಾ ನಿಧಾನವಾಗುತ್ತದೆ.",
  "t2.school":"ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿಯಂತೆ ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಲು ಸುಮಾರು {t}. ವಿಚಿತ್ರ ಚಿಹ್ನೆ ಸೇರಿಸುವುದಕ್ಕಿಂತ ಉದ್ದ ಹೆಚ್ಚಿಸುವುದು ಉತ್ತಮ: ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ಅಕ್ಷರ ಸಾಧ್ಯತೆಗಳನ್ನು {N} ರಷ್ಟು ಮಾಡುತ್ತದೆ.",
  "t2.phrase":"ಉದ್ದ ಮತ್ತು ನೆನಪಿಡಲು ಸುಲಭ: ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಲು ಸುಮಾರು {t}. ಸಂಬಂಧವಿಲ್ಲದ ಕೆಲವು ಯಾದೃಚ್ಛಿಕ ಪದಗಳು ಬಲವಾದ, ನೆನಪಿನಲ್ಲಿ ಉಳಿಯುವ ವಾಕ್ಯವಾಗುತ್ತವೆ.",
  "t2.caesar":"ಕೇವಲ 25 ಸರಿಸುವಿಕೆಗಳಿವೆ, ಆದ್ದರಿಂದ ಯಾರಾದರೂ ಕೈಯಿಂದ ನಿಮಿಷಗಳಲ್ಲಿ ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಬಹುದು. ಪೂರ್ಣ ಅಕ್ಷರ ಬದಲಾವಣೆಗೆ 26! ≈ 4 × 10^26 ಕೀಲಿಗಳು; ಆಧುನಿಕ ಗೂಢಲಿಪಿ 128 ಬಿಟ್ ಅಥವಾ ಹೆಚ್ಚಿನ ಕೀಲಿಗಳನ್ನು ಬಳಸುತ್ತದೆ.",
  "t2.phish":"{H} ಬಿಟ್ ಪಾಸ್‌ವರ್ಡ್ ಕೂಡ ನಕಲಿ ಪುಟದಲ್ಲಿ ಬರೆದರೆ ನಿಷ್ಪ್ರಯೋಜಕ. ಫಿಶಿಂಗ್ ಜನರನ್ನು ಮೋಸಗೊಳಿಸುತ್ತದೆ, ಕಂಪ್ಯೂಟರ್‌ಗಳನ್ನಲ್ಲ — ಆದ್ದರಿಂದ ರಕ್ಷಣೆ: ನಿಲ್ಲಿ, ಪರಿಶೀಲಿಸಿ.",
  "t2.twofa":"ಪಾಸ್‌ವರ್ಡ್ ಮಾತ್ರ {H} ಬಿಟ್; ಪ್ರತಿ 30 s ಬದಲಾಗುವ 6 ಅಂಕಿಯ ಸಂಕೇತದೊಂದಿಗೆ ಅದು ಸುಮಾರು {H2} ಬಿಟ್ ಆಗುತ್ತದೆ, ಕದ್ದ ಪಾಸ್‌ವರ್ಡ್ ಮಾತ್ರ ಸಾಕಾಗದು.",
  "t3.pin":"ಕೇಳಿ: 4 ಅಂಕಿಗಿಂತ 6 ಅಂಕಿಯ ಪಿನ್‌ಗಳು ಎಷ್ಟು ಪಟ್ಟು ಹೆಚ್ಚು? (10 × 10 = 100 ಪಟ್ಟು.) ಪಿನ್ ಹುಟ್ಟುಹಬ್ಬ ಏಕೆ ಆಗಬಾರದು?",
  "t3.school":"ಕೇಳಿ: ಪ್ರತಿ ಖಾತೆಗೆ ಬೇರೆ ಪಾಸ್‌ವರ್ಡ್ ಏಕೆ? (ಒಂದು ತಾಣದಿಂದ ಸೋರಿಕೆಯಾದರೂ ಉಳಿದವು ಸುರಕ್ಷಿತ.) ಪಾಸ್‌ವರ್ಡ್ ನಿರ್ವಾಹಕ ಅವನ್ನು ನೆನಪಿಡಬಹುದು.",
  "t3.phrase":"ಕೇಳಿ: ಯಾವುದು ಬಲವಾದದ್ದು, ಚಿಕ್ಕ ವಿಚಿತ್ರ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ನಾಲ್ಕು ಯಾದೃಚ್ಛಿಕ ಪದಗಳು? ಎಣಿಸಿ: ಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದ ಗೆಲ್ಲುತ್ತದೆ.",
  "t3.caesar":"ಕೇಳಿ: ಕೀಲಿ ಇಲ್ಲದೆ ಸೀಸರ್ ಗೂಢಲಿಪಿ ಹೇಗೆ ಬಿಡಿಸುವುದು? (25 ಸರಿಸುವಿಕೆಗಳನ್ನೂ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ ಹೆಚ್ಚು ಬರುವ ಅಕ್ಷರ ನೋಡಿ.) ಅದಕ್ಕೇ ನಿಜವಾದ ಗೂಢಲಿಪಿ ಬಹಳ ದೊಡ್ಡ ಕೀಲಿ ಸಮೂಹಗಳನ್ನು ಬಳಸುತ್ತದೆ.",
  "t3.phish":"ಕೇಳಿ: ಕ್ಲಿಕ್ ಮಾಡದಿದ್ದರೆ 10 ನಿಮಿಷದಲ್ಲಿ ಖಾತೆ ಮುಚ್ಚುತ್ತೇವೆ ಎಂದು ಸಂದೇಶ ಬಂದಿದೆ. ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳೇನು, ಯಾರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಬಹುದು?",
  "t3.twofa":"ಕೇಳಿ: ಸಮತೋಲನ ಏನು? (ಪ್ರತಿ ಲಾಗಿನ್‌ಗೆ ಇನ್ನೊಂದು ಹೆಜ್ಜೆ, ಫೋನ್ ಜೊತೆಗಿಡುವುದು — ಬದಲಿಗೆ ತುಂಬಾ ಹೆಚ್ಚು ಭದ್ರತೆ.) ಭದ್ರತಾ ನಿರ್ಧಾರಗಳು ಯಾವಾಗಲೂ ಸುರಕ್ಷತೆ, ವೆಚ್ಚ, ಸುಲಭತೆಗಳ ಸಮತೋಲನ.",
  "t4":"ದತ್ತಾಂಶವನ್ನು ಮೂರು ರೀತಿ ಕಾಪಾಡಿ: ಭೌತಿಕ (ಪರದೆಗೆ ಬೀಗ, ಸಾಧನ ಜೊತೆಗಿಡಿ), ಡಿಜಿಟಲ್ (ನವೀಕರಣ, ವೈರಸ್ ನಿರೋಧಕ, ಬ್ಯಾಕಪ್, ಎರಡು-ಹಂತದ ಲಾಗಿನ್), ನಡವಳಿಕೆ (ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಬೇಡಿ, ಕ್ಲಿಕ್ ಮೊದಲು ಯೋಚಿಸಿ, ದೊಡ್ಡವರಿಗೆ ತಿಳಿಸಿ).",
  "t5":"ಮಾಲ್‌ವೇರ್ ಎಂದರೆ ವೈರಸ್, ಸುಲಿಗೆ-ವೇರ್‌ನಂತಹ ಹಾನಿಕಾರಕ ತಂತ್ರಾಂಶ; ಅದು ಕಡತಗಳನ್ನು ಕದಿಯಬಹುದು ಅಥವಾ ಬೀಗ ಹಾಕಬಹುದು. ಆ್ಯಪ್‌ಗಳನ್ನು ಅಧಿಕೃತ ಅಂಗಡಿಗಳಿಂದ ಮಾತ್ರ ಪಡೆಯಿರಿ, ನವೀಕರಣ ಚಾಲೂ ಇಡಿ, ಮುಖ್ಯ ಕೆಲಸದ ಬ್ಯಾಕಪ್ ಇಡಿ. ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಕಡಿಮೆ ಹಂಚಿ: ಸಾರ್ವಜನಿಕ ಪೋಸ್ಟ್‌ಗಳು ಶಾಶ್ವತವಾಗಿ ಉಳಿಯಬಹುದು.",
  "q1":"ಫಲಕದಲ್ಲಿ: ಪಾಸ್‌ವರ್ಡ್ ಉದ್ದ {L}, ಪ್ರತಿ ಸ್ಥಾನ {N} ಚಿಹ್ನೆಗಳಲ್ಲಿ ಒಂದಾಗಿರಬಹುದು. ಎಷ್ಟು ಪಾಸ್‌ವರ್ಡ್ ಸಾಧ್ಯ, ಬಿಟ್‌ಗಳಲ್ಲಿ ಬಲ ಎಷ್ಟು?",
  "s1t":"ಸೆಕೆಂಡಿಗೆ ನೂರು ಕೋಟಿ ಊಹೆಯಲ್ಲಿ ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸಲು ಸುಮಾರು {t}.",
  "a1":"N^L = {c} ಪಾಸ್‌ವರ್ಡ್‌ಗಳು; H = {H} ಬಿಟ್",
  "q1c":"ಫಲಕದಲ್ಲಿ: ಸೀಸರ್ ಗೂಢಲಿಪಿ ಸರಿಸುವಿಕೆ {k} ಬಳಸುತ್ತದೆ. ಅಕ್ಷರ A ಏನಾಗುತ್ತದೆ? ಪ್ರಯತ್ನಿಸಲು ಎಷ್ಟು ಸರಿಸುವಿಕೆಗಳಿವೆ?",
  "s1c":"ವರ್ಣಮಾಲೆಯಲ್ಲಿ {k} ಸ್ಥಾನ ಮುಂದೆ ಸರಿಸಿ:",
  "q2":"{L} ಅಂಕಿಯ ಬೇರೆ ಬೇರೆ ಪಿನ್‌ಗಳು ಎಷ್ಟು? 4 ಅಂಕಿಗಿಂತ 6 ಅಂಕಿಯ ಪಿನ್‌ಗಳು ಎಷ್ಟು ಪಟ್ಟು?",
  "a2":"{n} ಪಿನ್‌ಗಳು; 6 ಅಂಕಿಯವು 4 ಅಂಕಿಗಿಂತ 100 ಪಟ್ಟು",
  "q3":"ಒಂದು ಪಾಸ್‌ವರ್ಡ್‌ನ {L} ಸ್ಥಾನಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದಕ್ಕೂ {N} ಸಾಧ್ಯ ಚಿಹ್ನೆಗಳು. ಬಿಟ್‌ಗಳಲ್ಲಿ ಅದರ ಬಲ H ಎಷ್ಟು?",
  "a3":"ಬಲ {H} ಬಿಟ್",
  "q4":"{w} ಪದವನ್ನು ಸೀಸರ್ ಸರಿಸುವಿಕೆ {k} ಇಂದ ಗೂಢಲಿಪಿಗೆ ಬದಲಿಸಿ.",
  "s4":"ಪ್ರತಿ ಅಕ್ಷರವನ್ನು ವರ್ಣಮಾಲೆಯಲ್ಲಿ {k} ಸ್ಥಾನ ಮುಂದೆ ಸರಿಸಿ:",
  "q5.prize":"ಒಂದು ಸಂದೇಶ: 'ನೀವು ಉಚಿತ ಫೋನ್ ಗೆದ್ದಿದ್ದೀರಿ! 10 ನಿಮಿಷದಲ್ಲಿ ಈ ಕೊಂಡಿ ಒತ್ತಿ ಪಾಸ್‌ವರ್ಡ್ ಬರೆಯಿರಿ.' ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳೇನು, ಏನು ಮಾಡಬೇಕು?",
  "q5.bank":"ಬ್ಯಾಂಕಿನಿಂದ ಬಂದಂತೆ ಕಾಣುವ ಇಮೇಲ್: 'ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಸಮಸ್ಯೆ. ನಿಮ್ಮ ಪಿನ್ ಮತ್ತು ನಾವು ಕಳಿಸುವ ಸಂಕೇತವನ್ನು ಉತ್ತರವಾಗಿ ಕಳಿಸಿ.' ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳೇನು, ಏನು ಮಾಡಬೇಕು?",
  "q5.friend":"ಸ್ನೇಹಿತನ ಖಾತೆಯಿಂದ ಇದ್ದಕ್ಕಿದ್ದಂತೆ ಸಂದೇಶ: 'ನಾನು ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಿದ್ದೇನೆ, ಈ ವಿಚಿತ್ರ ಕೊಂಡಿಯಲ್ಲಿ ಹಣ ಕಳಿಸು.' ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳೇನು, ಏನು ಮಾಡಬೇಕು?",
  "a5":"ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, ಉತ್ತರಿಸಬೇಡಿ; ಆ ವ್ಯಕ್ತಿ ಅಥವಾ ಸಂಸ್ಥೆಯೊಂದಿಗೆ ಬೇರೆ ದಾರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿ (ಕರೆ ಮಾಡಿ, ಅಧಿಕೃತ ಆ್ಯಪ್ ಬಳಸಿ); ದೊಡ್ಡವರಿಗೆ ತಿಳಿಸಿ; ಸಂದೇಶವನ್ನು ವರದಿ ಮಾಡಿ ಅಳಿಸಿ",
  "q6":"ಒಂದು ಪಾಸ್‌ವರ್ಡ್‌ನ ಬಲ {b} ಬಿಟ್. ಎರಡು-ಹಂತದ ಲಾಗಿನ್ 6 ಅಂಕಿಯ ಸಂಕೇತ ಸೇರಿಸುತ್ತದೆ. ಲಾಗಿನ್ ಸುಮಾರು ಎಷ್ಟು ಬಲವಾಗುತ್ತದೆ?",
  "s6":"{b} + 20 = {c} ಬಿಟ್; ಪ್ರತಿ ಬಿಟ್ ಊಹೆಗಳನ್ನು ಎರಡರಷ್ಟು ಮಾಡುತ್ತದೆ, 2^20 ≈ 1 000 000",
  "a6":"ಸುಮಾರು 20 ಬಿಟ್ ಹೆಚ್ಚು: ಸುಮಾರು ಹತ್ತು ಲಕ್ಷ ಪಟ್ಟು ಹೆಚ್ಚು ಊಹೆಗಳು",
  "c.plain":"ಸಾಮಾನ್ಯ","c.secret":"ರಹಸ್ಯ","c.msg":"ಸಂದೇಶ","c.shift":"ಸರಿಸುವಿಕೆ = {k}","c.keys1":"ಸೀಸರ್: 25 ಕೀಲಿಗಳು","c.keys2":"ಕೈಯಿಂದಲೇ ಪ್ರಯತ್ನಿಸಬಹುದು","c.keys3":"→ ದುರ್ಬಲ",
  "c.k25":"ಸೀಸರ್: 25 ಕೀಲಿಗಳು","c.k26":"ಅಕ್ಷರ ಬದಲಾವಣೆ: 26! ≈ 4 × 10^26 ಕೀಲಿಗಳು",
  "c.m1":"🎉 ನೀವು ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ!","c.m2":"⏰ 10 ನಿಮಿಷದಲ್ಲಿ ಉತ್ತರಿಸಿ!","c.m3":"🔗 ಅಪರಿಚಿತ ಕೊಂಡಿ","c.m4":"🔑 ಪಾಸ್‌ವರ್ಡ್, ಸಂಕೇತ ಕಳಿಸಿ",
  "c.f1":"ಆತುರ, ಒತ್ತಡ","c.f2":"ಅನಿರೀಕ್ಷಿತ ಕಳಿಸುವವರು","c.f3":"ವಿಚಿತ್ರ ಕೊಂಡಿ","c.f4":"ರಹಸ್ಯಗಳನ್ನು ಕೇಳುತ್ತದೆ",
  "c.do1":"✋ ನಿಲ್ಲಿ: ಕ್ಲಿಕ್ ಬೇಡ","c.do2":"📞 ಬೇರೆ ದಾರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ","c.do3":"🧑‍🏫 ದೊಡ್ಡವರಿಗೆ ತಿಳಿಸಿ",
  "c.pw":"ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್: {H} ಬಿಟ್","c.pw2":"ಕೊಟ್ಟುಬಿಟ್ಟರೆ ನಿಷ್ಪ್ರಯೋಜಕ",
  "c.strength":"ಬಿಟ್‌ಗಳಲ್ಲಿ ಬಲ","c.cpin":"4 ಅಂಕಿಯ ಪಿನ್","c.cschool":"8 ಅಕ್ಷರ ಮತ್ತು ಅಂಕಿ","c.cphrase":"20 ಸಣ್ಣ ಅಕ್ಷರಗಳು","c.cnow":"ಫಲಕದಲ್ಲಿ",
  "c.time":"ಎಲ್ಲವನ್ನೂ ಪ್ರಯತ್ನಿಸುವ ಸಮಯ:","c.code":"6 ಅಂಕಿಯ ಸಂಕೇತ","c.s1":"ಪಾಸ್‌ವರ್ಡ್ ✔","c.s2":"ಫೋನ್‌ನಿಂದ ಸಂಕೇತ","c.s3":"ಲಾಗಿನ್ ಆಯಿತು",
  "ex.pubkey":"🔐 ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಗೂಢಲಿಪೀಕರಣ: ತೆರೆದ ಬೀಗ",
  "v.pub":"ಸಾರ್ವಜನಿಕ ಕೀಲಿ",
  "v.priv":"ಖಾಸಗಿ ಕೀಲಿ",
  "pk.s1":"ಆ, ಅ ಗೆ ತೆರೆದ ಬೀಗ ಕಳುಹಿಸುತ್ತಾನೆ (ಸಾರ್ವಜನಿಕ ಕೀಲಿ)",
  "pk.s2":"ಅ ಸಂದೇಶಕ್ಕೆ ಬೀಗ ಹಾಕುತ್ತಾಳೆ: c = m³ % 33",
  "pk.s3":"ಬೀಗ ಹಾಕಿದ ಪೆಟ್ಟಿಗೆ ಪ್ರಯಾಣಿಸುತ್ತದೆ; ಯಾರಾದರೂ ನೋಡಬಹುದು",
  "pk.s4":"ಆ ಯ ಖಾಸಗಿ ಕೀಲಿ 7 ಮಾತ್ರ ತೆರೆಯುತ್ತದೆ",
  "pk.pct":"% = ಭಾಗಿಸಿದ ನಂತರ ಶೇಷ",
  "pk.tip":"ಸಾರ್ವಜನಿಕ ಕೀಲಿಯಿಂದ ಬೀಗ, ಖಾಸಗಿಯಿಂದ ತೆರೆ",
  "t1.pubkey":"ಅ ಸಂಖ್ಯೆ {m} ಕಳುಹಿಸಲು ಬಯಸುತ್ತಾಳೆ. ಆ ಯ ಸಾರ್ವಜನಿಕ ಕೀಲಿಯಿಂದ ಬೀಗ ಹಾಕುತ್ತಾಳೆ: c = {m}³ % 33 = {c}. {c} ಯಾರಾದರೂ ನೋಡಬಹುದು, ಆದರೆ ಆ ಯ ಖಾಸಗಿ ಕೀಲಿ ಮಾತ್ರ ಅದನ್ನು ಮತ್ತೆ {m} ಮಾಡುತ್ತದೆ.",
  "t2.pubkey":"ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಗೂಢಲಿಪೀಕರಣದಲ್ಲಿ ಕೀಲಿ ಜೋಡಿ ಇರುತ್ತದೆ: ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಬೀಗ ಹಾಕುತ್ತದೆ, ಖಾಸಗಿ ಕೀಲಿ ತೆರೆಯುತ್ತದೆ. ನಿಜ ಕೀಲಿಗಳು ನೂರಾರು ಅಂಕಿಗಳವು, ಆದ್ದರಿಂದ ಖಾಸಗಿ ಕೀಲಿ ಲೆಕ್ಕಿಸಲು ತುಂಬಾ ಸಮಯ ಬೇಕು.",
  "t3.pubkey":"ಕೇಳು: ಆ ತೆರೆದ ಬೀಗವನ್ನು ಜಗತ್ತಿಗೆಲ್ಲ ಏಕೆ ತೋರಿಸಬಹುದು, ಆದರೆ ಖಾಸಗಿ ಕೀಲಿಯನ್ನು ಎಂದಿಗೂ ಏಕೆ ಹಂಚಬಾರದು?",
  "t6":"ಪ್ರೋಗ್ರಾಂಗಳು ಒಳಹರಿವು ಪರಿಶೀಲಿಸಬೇಕು: ವಯಸ್ಸು 0 ರಿಂದ 120 ರ ಸಂಖ್ಯೆಯೇ, ಪಠ್ಯದ ಉದ್ದದ ಮಿತಿ, ಅನಿರೀಕ್ಷಿತ ಅಕ್ಷರಗಳ ತಿರಸ್ಕಾರ. ಪರಿಶೀಲಿಸದ ಒಳಹರಿವಿನಿಂದ ಅನೇಕ ದಾಳಿಗಳು ಶುರುವಾಗುತ್ತವೆ.",
  "t7":"ರಕ್ಷಣೆಗಳ ಹೋಲಿಕೆ: ಗೂಢಲಿಪೀಕರಣ ದತ್ತಾಂಶ ಮರೆಮಾಡುತ್ತದೆ, ದೃಢೀಕರಣ (ಗುಪ್ತಪದ, ಎರಡು ಹಂತ) ನೀನು ಯಾರೆಂದು ಸಾಬೀತುಪಡಿಸುತ್ತದೆ, ಪ್ರವೇಶ ನಿಯಂತ್ರಣ ಯಾರು ಏನು ಮಾಡಬಹುದು ಎಂದು ಮಿತಿಗೊಳಿಸುತ್ತದೆ, ನವೀಕರಣಗಳು ತಿಳಿದ ರಂಧ್ರ ಮುಚ್ಚುತ್ತವೆ.",
  "q1.pubkey":"ಸಾರ್ವಜನಿಕ ಕೀಲಿ (e = 3, n = 33), ಖಾಸಗಿ ಕೀಲಿ d = 7. m = {m} ಅನ್ನು ಗೂಢಲಿಪೀಕರಿಸಿ, ನಂತರ ಫಲಿತಾಂಶ ತೆರೆ.",
  "s1.pubkey":"ತೆರೆದರೆ ಮೂಲ ಸಂದೇಶ ಮರಳಿ ಸಿಗುತ್ತದೆ",
  "a1.pubkey":"c = {c}; ತೆರೆದ m = {m}",
  "q2.pubkey":"ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಹಂಚುವುದು ಏಕೆ ಸುರಕ್ಷಿತ, ಖಾಸಗಿ ಕೀಲಿ ಏಕೆ ಅಲ್ಲ?",
  "s2.pubkey":"ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಬೀಗ ಮಾತ್ರ ಹಾಕುತ್ತದೆ",
  "s2b.pubkey":"ಖಾಸಗಿ ಕೀಲಿ ತೆರೆಯುತ್ತದೆ; ಅದು ಇರುವವರು ಸಂದೇಶ ಓದಬಹುದು",
  "a2.pubkey":"ಸಾರ್ವಜನಿಕ ಕೀಲಿ ಬೀಗ ಮಾತ್ರ; ಖಾಸಗಿ ಕೀಲಿ ರಹಸ್ಯವಾಗಿಡು",
  "q7.0":"ಒಂದು ನಮೂನೆ ವಯಸ್ಸು ಕೇಳುತ್ತದೆ. ಪ್ರೋಗ್ರಾಂ ಯಾವ ಒಳಹರಿವು ತಿರಸ್ಕರಿಸಬೇಕು: 15, −4, 300?",
  "q7.1":"ಹೆಸರಿನ ಪೆಟ್ಟಿಗೆ 10 000 ಅಕ್ಷರ ಒಪ್ಪುತ್ತದೆ. ಯಾವ ಪರಿಶೀಲನೆ ಸೇರಿಸಬೇಕು?",
  "q7.2":"ಕದ್ದು ನಕಲು ಮಾಡಿದ ದತ್ತಾಂಶವನ್ನು ಯಾವುದು ರಕ್ಷಿಸುತ್ತದೆ: ಬಲವಾದ ಗುಪ್ತಪದವೇ, ಗೂಢಲಿಪೀಕರಣವೇ?",
  "s7a":"ಯಾವುದೇ ಒಳಹರಿವು ಬಳಸುವ ಮುನ್ನ ಬಗೆ, ವ್ಯಾಪ್ತಿ, ಉದ್ದ ಪರಿಶೀಲಿಸು.",
  "s7b":"ರಕ್ಷಣೆಯ ಪದರಗಳು ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ; ಪ್ರತಿಯೊಂದೂ ಬೇರೆ ದಾಳಿ ತಡೆಯುತ್ತದೆ.",
  "a7":"−4, 300 ತಿರಸ್ಕರಿಸು · ಉದ್ದ ಮಿತಿ · ಗೂಢಲಿಪೀಕರಣ (ಪ್ರಶ್ನೆಗಳ ಕ್ರಮದಲ್ಲಿ)"
 }
},
kw:{
  en:{law:["password","cybersecurity","cyber security","password entropy","phishing","two-factor","2fa","encryption","malware","online safety"],
    ex:{pubkey:["public key", "public-key", "private key", "padlock", "asymmetric"],pin:["phone pin","pin code","phone lock"],school:["school login","login password","8 characters"],phrase:["passphrase","pass phrase","lowercase"],caesar:["caesar","caesar shift","secret note"],phish:["phishing","scam","fake message","spot the"],twofa:["two-factor","2fa","one-time code","otp"]},
    cy:["password strength","strong password","cybersecurity","phishing","caesar cipher","two-factor","passphrase","malware"],
    sym:["symbols","symbol","characters to choose","choices","letters to choose"],symb:["from","out of"],len:["characters","character","digits","digit","letters","letter","long"],lenb:["length","shift"],
    param:{L:["length"],N:["symbols"]}},
  es:{law:["contraseña","ciberseguridad","phishing","dos pasos","cifrado","malware","seguridad en línea"],
    ex:{pubkey:["clave pública", "clave privada", "candado"],pin:["pin del teléfono","4 dígitos"],school:["contraseña escolar","de la escuela"],phrase:["frase de contraseña","minúsculas"],caesar:["césar","cesar","desplazamiento"],phish:["phishing","estafa","mensaje falso"],twofa:["dos pasos","código de un solo uso"]},
    cy:["seguridad de la contraseña","ciberseguridad","phishing","cifrado césar","dos pasos"],
    sym:["símbolos","símbolo"],symb:["con"],len:["caracteres","dígitos","letras"],lenb:["longitud","desplazamiento"],
    param:{L:["longitud"],N:["símbolos"]}},
  hi:{law:["पासवर्ड","साइबर सुरक्षा","फ़िशिंग","फिशिंग","दो-चरण","कूट-लेख","कूटलेखन","मैलवेयर"],
    ex:{pubkey:["सार्वजनिक कुंजी", "निजी कुंजी", "खुला ताला"],pin:["पिन","4 अंकों"],school:["विद्यालय लॉगिन","स्कूल पासवर्ड"],phrase:["पासवर्ड-वाक्य","लंबा पासवर्ड"],caesar:["सीज़र","सीजर","खिसकाव"],phish:["फ़िशिंग","फिशिंग","ठगी","नकली संदेश"],twofa:["दो-चरण","ओटीपी"]},
    cy:["पासवर्ड की मज़बूती","साइबर","फ़िशिंग","फिशिंग","सीज़र"],
    sym:["चिह्न"],symb:[],len:["अक्षर","अंकों"],lenb:["लंबाई","खिसकाव"],
    param:{L:["लंबाई"],N:["चिह्न"]}},
  te:{law:["పాస్‌వర్డ్","సైబర్ భద్రత","ఫిషింగ్","రెండు-దశల","సాంకేతిక లిపి","మాల్‌వేర్"],
    ex:{pubkey:["బహిరంగ కీ", "రహస్య కీ", "పబ్లిక్ కీ", "తెరిచిన తాళం"],pin:["పిన్","4 అంకెల"],school:["పాఠశాల పాస్‌వర్డ్","పాఠశాల లాగిన్"],phrase:["పాస్‌వర్డ్ వాక్యం"],caesar:["సీజర్","జరుపు","మార్పు"],phish:["ఫిషింగ్","మోసం","నకిలీ సందేశం"],twofa:["రెండు-దశల","ఓటీపీ"]},
    cy:["పాస్‌వర్డ్ బలం","సైబర్","ఫిషింగ్","సీజర్"],
    sym:["గుర్తులు"],symb:[],len:["అక్షరాలు","అంకెల"],lenb:["పొడవు","మార్పు","జరుపు"],
    param:{L:["పొడవు"],N:["గుర్తులు"]}},
  ta:{law:["கடவுச்சொல்","இணையப் பாதுகாப்பு","மோசடிச் செய்தி","இரு-படி","மறைகுறியீ","தீம்பொருள்"],
    ex:{pubkey:["பொதுச் சாவி", "தனிச் சாவி", "திறந்த பூட்டு"],pin:["கைபேசி பின்","இலக்கப் பின்"],school:["பள்ளி உள்நுழைவு","பள்ளிக் கடவுச்சொல்"],phrase:["கடவுத்தொடர்"],caesar:["சீசர்","நகர்வு"],phish:["மோசடி","போலிச் செய்தி","ஃபிஷிங்"],twofa:["இரு-படி","ஒருமுறைக் குறி"]},
    cy:["கடவுச்சொல் வலிமை","இணையப் பாதுகாப்பு","மோசடிச் செய்தி","சீசர்"],
    sym:["குறியீடுகள்"],symb:[],len:["எழுத்துகள்","இலக்க"],lenb:["நீளம்","நகர்வு"],
    param:{L:["நீளம்"],N:["குறியீடுகள்"]}},
  kn:{law:["ಪಾಸ್‌ವರ್ಡ್","ಸೈಬರ್ ಭದ್ರತೆ","ಫಿಶಿಂಗ್","ಎರಡು-ಹಂತ","ಗೂಢಲಿಪಿ","ಮಾಲ್‌ವೇರ್"],
    ex:{pubkey:["ಸಾರ್ವಜನಿಕ ಕೀಲಿ", "ಖಾಸಗಿ ಕೀಲಿ", "ತೆರೆದ ಬೀಗ"],pin:["ಪಿನ್","4 ಅಂಕಿ"],school:["ಶಾಲಾ ಲಾಗಿನ್","ಶಾಲಾ ಪಾಸ್‌ವರ್ಡ್"],phrase:["ಪಾಸ್‌ವರ್ಡ್ ವಾಕ್ಯ"],caesar:["ಸೀಸರ್","ಸರಿಸುವಿಕೆ"],phish:["ಫಿಶಿಂಗ್","ವಂಚನೆ","ನಕಲಿ ಸಂದೇಶ"],twofa:["ಎರಡು-ಹಂತ","ಒಟಿಪಿ"]},
    cy:["ಪಾಸ್‌ವರ್ಡ್ ಬಲ","ಸೈಬರ್","ಫಿಶಿಂಗ್","ಸೀಸರ್"],
    sym:["ಚಿಹ್ನೆ"],symb:[],len:["ಅಕ್ಷರ","ಅಂಕಿ"],lenb:["ಉದ್ದ","ಸರಿಸುವಿಕೆ"],
    param:{L:["ಉದ್ದ"],N:["ಚಿಹ್ನೆ"]}}
}
});
})(window.TB);
