// Networks and the Internet (packets, routing, protocols, bandwidth) — STEM Arcade Teacher Board topic. One file = one topic.
// How to build one: /home/claude/t/TEACH_TOPIC_BRIEF.md. After editing, run teach-manifest.js to rebuild teach/index.js.
(function(TB){
'use strict';
const {fmt,clamp,CF,THEME,arrow,label,rr,sky,readout,pick,rint}=TB;
const ID='networks', tx=TB.tr(ID);
const PK=1500; // bytes of data in one packet (about)
const txt=(c,s,x,y,col,size,al,mw)=>{ c.fillStyle=col; c.font='800 '+size+'px '+CF; c.textAlign=al||'center'; c.textBaseline='middle'; c.fillText(s,x,y,mw); };
// network map: 0 sender, 1-4 routers, 5 receiver
const NODE=[[60,270],[200,160],[200,380],[380,160],[380,380],[520,270]];
const LINK=[[0,1],[0,2],[1,3],[1,4],[2,3],[2,4],[3,5],[4,5],[1,2],[3,4]];
const PATHS=[[0,1,3,5],[0,2,4,5],[0,1,4,5],[0,2,3,5],[0,1,2,4,5],[0,2,1,3,5]];
const BROKEN=[1,3];
const LG=r=>{ const U=30, D=U*2, rho=D/r.B, share=r.B/U, lat=40, q=rho<0.95?lat/(1-rho):Infinity, tdl=lat/1000+8*r.S/share; return {U,D,rho,share,lat,q,tdl}; };
TB.topic({
id:ID, subj:'phy', ord:30.1, short:'t = 8 × S ÷ B',
hint:[],
route:[{kw:'net',s:8}],
formula:'t = 8 × S ÷ B',
params:{ S:{l:'p.S',u:'MB',min:0.1,max:2000,step:0.1}, B:{l:'p.B',u:'Mb/s',min:1,max:1000,step:1} },
examples:[
  {id:'photo',set:{S:3,B:20}},
  {id:'video',set:{S:600,B:50}},
  {id:'route',set:{S:12,B:100}},
  {id:'web',set:{S:2,B:10}},
  {id:'lag',set:{S:5,B:100}}
],
calc(p){ const S=clamp(+p.S||0.1,0.1,2000), B=clamp(+p.B||1,1,1000), bits=8*S; return {S,B,bits,t:bits/B,n:Math.ceil(S*1e6/PK)}; },
vals(p,r,ex){ if(ex.id==='lag'){ const g=LG(r); return [[tx('p.B'),fmt(r.B)+' Mb/s'],[tx('lg.load'),fmt(g.rho*100)+' %'],[tx('lg.share'),fmt(g.share,2)+' Mb/s'],[tx('lg.delay'),isFinite(g.q)?fmt(g.q)+' ms':tx('lg.jam')],[tx('v.t'),fmt(g.tdl,2)+' s']]; }
  return [[tx('p.S'),fmt(r.S)+' MB'],[tx('v.bits'),fmt(r.bits)+' Mb'],[tx('p.B'),fmt(r.B)+' Mb/s'],[tx('v.t'),fmt(r.t,r.t<10?2:0)+' s'],[tx('v.n'),fmt(r.n)]]; },
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
// "In simple words" for students (English): short steps, everyday words, the board's live numbers. Shown above the full explanation.
simpleL:['en','es','hi','te','ta','kn'],
simple(p,r,ex){ const S=fmt(r.S), B=fmt(r.B), out=[], Sw=(k,v)=>tx('sw.'+k,v);
  // Every sentence is a translatable key "sw.*" in i18n (all 6 languages); numbers are filled in with {placeholders}.
  if(ex.id==='lag'){ const g=LG(r), o={S,B,load:fmt(g.rho*100),share:fmt(g.share,2),q:fmt(g.q),t:fmt(g.tdl,2)};
    out.push(Sw('lag1',o));
    out.push(Sw('lag2'));
    out.push(Sw('lag3',o));
    out.push(Sw(g.rho<0.95?'lagOk':'lagJam',o));
    out.push(Sw('lagTry')); return out; }
  const o={S,B,bits:fmt(r.bits),t:fmt(r.t,r.t<10?2:0),n:fmt(r.n)};
  out.push(Sw('ex.'+ex.id,o));
  out.push(Sw('packets'));
  out.push(Sw('bytes',o));
  out.push(Sw('end.'+ex.id,o));
  out.push(Sw('try'));
  return out; },
talk(p,r,ex){ if(ex.id==='lag'){ const g=LG(r), o={B:fmt(r.B),l:fmt(g.rho*100),s:fmt(g.share,2),q:isFinite(g.q)?fmt(g.q)+' ms':tx('lg.jam'),S:fmt(r.S),t:fmt(g.tdl,2)}; return [tx('t1.lag',o),tx(g.rho<0.95?'t2.lag':'t2.jam',o),tx('t3.lag'),tx('t4.lag'),tx('t5')]; }
  const o={S:fmt(r.S),b:fmt(r.bits),B:fmt(r.B),t:fmt(r.t,r.t<10?2:0),n:fmt(r.n)};
  return [tx('t1',o),tx('t2',o),tx('t3.'+ex.id),tx('t4.'+ex.id),tx('t5')]; },
draw(c,W,H,p,r,t,ex){
  const id=ex.id, done=t>=999, ink=THEME.ink, T=done?0:t;
  sky(c,W,H);
  label(c,tx('ex.'+id),300,28,THEME.gold,17);
  if(id==='lag'){ const g=LG(r), pw=clamp(6+r.B/1000*60,6,66), busy=Math.min(1,g.rho);
    for(let i=0;i<30;i++){ const x=40+(i%6)*34, y=90+Math.floor(i/6)*42; txt(c,'📱',x,y,ink,18); }
    c.fillStyle=THEME.panel; c.beginPath(); c.arc(300,200,34,0,7); c.fill(); txt(c,'📶',300,200,ink,26); txt(c,tx('lg.router'),300,250,THEME.muted,12,'center',140);
    c.fillStyle='rgba(57,208,255,0.25)'; c.fillRect(340,200-pw/2,200,pw); txt(c,'🌐',565,200,ink,26);
    const nq=Math.min(14,Math.round(busy*14)); for(let i=0;i<nq;i++){ c.fillStyle=g.rho>=0.95?THEME.force:THEME.fric; c.fillRect(296-i*10,236+((i%2)*0),8,8); }
    if(!done) for(let j=0;j<6;j++){ const ph=((t*0.6+j/6)%1), x=340+ph*200; c.fillStyle=THEME.gold; c.fillRect(x,196,8,8); }
    c.fillStyle=THEME.panel; c.fillRect(40,330,520,26); c.fillStyle=g.rho>=0.95?THEME.force:g.rho>0.7?THEME.fric:THEME.good; c.fillRect(40,330,520*Math.min(1,g.rho),26);
    txt(c,tx('lg.load')+' '+fmt(g.rho*100)+' %',300,343,ink,13,'center',500);
    txt(c,tx('lg.formula'),300,390,THEME.gold,15,'center',540);
    readout(c,[tx('lg.users'),tx('lg.share')+' = '+fmt(r.B)+' ÷ 30 = '+fmt(g.share,2)+' Mb/s',tx('lg.delay')+' = '+(isFinite(g.q)?fmt(g.q)+' ms':tx('lg.jam')),tx('v.t')+' = 0.04 + 8 × '+fmt(r.S)+' ÷ '+fmt(g.share,2)+' = '+fmt(g.tdl,2)+' s'],600,70);
    txt(c,tx('lg.tip'),770,300,THEME.good,14,'center',330); return; }
  const broken=id==='route';
  LINK.forEach(([a,b])=>{ const br=broken&&a===BROKEN[0]&&b===BROKEN[1]; c.strokeStyle=br?THEME.force:THEME.muted; c.lineWidth=br?3:4; if(br) c.setLineDash([8,8]);
    c.beginPath(); c.moveTo(...NODE[a]); c.lineTo(...NODE[b]); c.stroke(); c.setLineDash([]);
    if(br){ const mx=(NODE[a][0]+NODE[b][0])/2, my=(NODE[a][1]+NODE[b][1])/2; txt(c,'✘',mx,my,THEME.force,30); label(c,tx('c.broken'),mx,my-34,THEME.force,13); } });
  const nm=id==='web'?['c.you','c.r','c.dns','c.r','c.r','c.server']:id==='video'?['c.server','c.r','c.r','c.r','c.r','c.class']:['c.you','c.r','c.r','c.r','c.r','c.friend'];
  const ic=id==='web'?['💻','📶','📖','📶','📶','🗄️']:id==='video'?['🗄️','📶','📶','📶','📶','🏫']:['📱','📶','📶','📶','📶','📱'];
  NODE.forEach(([x,y],i)=>{ c.fillStyle=THEME.panel; c.beginPath(); c.arc(x,y,30,0,7); c.fill(); c.strokeStyle=i===0||i===5?THEME.gold:THEME.vel; c.lineWidth=3; c.stroke();
    c.font='26px '+CF; c.textAlign='center'; c.textBaseline='middle'; c.fillText(ic[i],x,y+1); txt(c,tx(nm[i]),x,y+(i===2||i===4?50:-48),THEME.muted,13,'center',150); });
  // packets: 6 numbered packets, each on its own path, at its own start time
  const paths=PATHS.map(P=>broken?P.map((v,i)=>v):P).map(P=>{ if(!broken) return P; for(let i=0;i<P.length-1;i++){ const a=P[i],b=P[i+1]; if((a===1&&b===3)||(a===3&&b===1)) return [0,1,4,5]; } return P; });
  const cyc=7, ph=done?cyc:(T%cyc);
  const arr=[];
  paths.forEach((P,k)=>{ const st=k*0.45+(k%2)*0.3, sp=1.1+0.25*((k*7)%3), seg=(ph-st)*sp;
    if(seg<0) return; if(seg>=P.length-1){ arr.push([seg-(P.length-1)+ (6-P.length)*0.2,k+1]); return; }
    const i=Math.floor(seg), f=seg-i, A=NODE[P[i]], Bn=NODE[P[i+1]], x=A[0]+(Bn[0]-A[0])*f, y=A[1]+(Bn[1]-A[1])*f;
    c.fillStyle=THEME.gold; rr(c,x-13,y-11,26,22,5); c.fill(); txt(c,String(k+1),x,y,'#1e2240',13); });
  // receiver: arrived order, then put back in order
  const got=arr.sort((a,b)=>b[0]-a[0]).map(a=>a[1]);
  c.fillStyle=THEME.panel; rr(c,20,450,560,70,12); c.fill();
  txt(c,tx('c.arrived'),34,470,THEME.muted,13,'left',240);
  got.forEach((n,i)=>{ c.fillStyle=THEME.gold; rr(c,34+i*34,484,28,24,5); c.fill(); txt(c,String(n),48+i*34,496,'#1e2240',13); });
  if(got.length===6){ txt(c,tx('c.order'),300,470,THEME.good,13,'left',270); [1,2,3,4,5,6].forEach((n,i)=>{ c.fillStyle=THEME.good; rr(c,300+i*34,484,28,24,5); c.fill(); txt(c,String(n),314+i*34,496,'#1e2240',13); }); }
  // right: the numbers
  readout(c,['t = 8 × S ÷ B','= 8 × '+fmt(r.S)+' ÷ '+fmt(r.B),'= '+fmt(r.t,r.t<10?2:0)+' s',tx('c.packets',{n:fmt(r.n)})],620,60);
  c.fillStyle=THEME.panel; rr(c,620,200,325,320,14); c.fill();
  const fr=done?1:clamp((T%cyc)/cyc*1.15,0,1);
  txt(c,tx('c.dl'),782,222,THEME.muted,14,'center',300); c.fillStyle=THEME.grid; c.fillRect(640,240,285,22); c.fillStyle=THEME.good; c.fillRect(640,240,285*fr,22);
  txt(c,fmt(r.S*fr,1)+' / '+fmt(r.S)+' MB',782,280,ink,14,'center',300);
  const L=id==='web'?['c.w1','c.w2','c.w3','c.w4']:id==='route'?['c.r1','c.r2','c.r3','c.r4']:id==='video'?['c.v1','c.v2','c.v3','c.v4']:['c.p1','c.p2','c.p3','c.p4'];
  const on=done?3:Math.floor(T*0.7)%4;
  L.forEach((k,i)=>{ txt(c,(i+1)+'. '+tx(k),636,318+i*48,i===on?THEME.gold:ink,14,'left',300); });
},
problems(p,r,ex){
  if(ex.id==='lag'){ const g=LG(r); const B2=pick([60,100,200,400]), S2=pick([2,5,10]), sh2=B2/30;
    return [{from:true,q:tx('q1.lag',{B:fmt(r.B),S:fmt(r.S)}),steps:[`${fmt(r.B)} ÷ 30 = ${fmt(g.share,2)} Mb/s`,`0.04 + 8 × ${fmt(r.S)} ÷ ${fmt(g.share,2)} = ${fmt(g.tdl,2)} s`,tx('s1.lag',{l:fmt(g.rho*100)})],ans:fmt(g.tdl,2)+' s'},
      {q:tx('q1.lag',{B:B2,S:S2}),steps:[`${B2} ÷ 30 = ${fmt(sh2,2)} Mb/s`,`0.04 + 8 × ${S2} ÷ ${fmt(sh2,2)} = ${fmt(0.04+8*S2/sh2,2)} s`],ans:fmt(0.04+8*S2/sh2,2)+' s'},
      {q:tx('q2.lag',{B:B2}),steps:[`30 × 2 = 60 Mb/s`,`60 ÷ ${B2} = ${fmt(60/B2*100)} %`],ans:tx(60/B2>=0.95?'a2.jam':'a2.ok',{l:fmt(60/B2*100)})},
      {q:tx('q3.lag'),steps:[tx('s3.lag'),tx('s3b.lag')],ans:tx('a3.lag')}]; }
  const cur={from:true,q:tx('q1',{S:fmt(r.S),B:fmt(r.B)}),steps:[tx('s1a',{S:fmt(r.S),b:fmt(r.bits)}),`t = ${fmt(r.bits)} ÷ ${fmt(r.B)} = ${fmt(r.t,r.t<10?2:1)} s`,tx('s1c',{S:fmt(r.S),n:fmt(r.n)})],ans:tx('a1',{t:fmt(r.t,r.t<10?2:1),n:fmt(r.n)})};
  const k2=pick([3,6,15,30]), n2=k2*1000;
  const q2={q:tx('q2',{k:k2*1.5}),steps:[`${fmt(k2*1.5)} MB = ${fmt(k2*1.5*1e6)} B`,`${fmt(k2*1.5*1e6)} ÷ 1500 = ${n2}`],ans:tx('a2',{n:n2})};
  const n3=pick([4,5,6,8,10]);
  const q3={q:tx('q3',{n:n3}),steps:[tx('s3a',{n:n3,s:n3-1}),`${n3} × ${n3-1} ÷ 2 = ${n3*(n3-1)/2}`],ans:tx('a3',{n:n3,m:n3*(n3-1)/2})};
  const S4=pick([100,200,400]), b1=pick([10,20]), b2=pick([50,100]);
  const q4={q:tx('q4',{S:S4,a:b1,b:b2}),steps:[`8 × ${S4} ÷ ${b1} = ${8*S4/b1} s`,`8 × ${S4} ÷ ${b2} = ${8*S4/b2} s`],ans:tx('a4',{d:8*S4/b1-8*S4/b2})};
  const d5=pick([1000,2000,4000,8000,12000]);
  const q5={q:tx('q5',{d:d5}),steps:[tx('s5a',{d:2*d5}),`${2*d5} ÷ 200 000 = ${fmt(2*d5/200000,3)} s`],ans:tx('a5',{ms:fmt(2*d5/200)})};
  const ord=pick([[3,1,4,2],[2,4,1,3],[4,3,1,2],[1,3,2,4]]);
  const q6={q:tx('q6',{o:ord.join(', ')}),steps:[tx('s6a'),'1, 2, 3, 4'],ans:tx('a6')};
  return [cur,q2,q3,q4,q5,q6];
},
parse(q,nums,setP,x){ const low=x.raw.toLowerCase();
  nums.filter(n=>!n.kind).forEach(n=>{ const a=low.slice(n.at).replace(/^-?\d+(?:\.\d+)?/,'').trim();
    if(/^(mbps|mbit|mb\/s|megabit|मेगाबिट|ಮೆಗಾಬಿಟ್|మెగాబిట్|மெகாபிட்)/.test(a)){ setP('B',n.v); n.kind='used'; }
    else if(/^(mb|megabyte|मेगाबाइट|ಮೆಗಾಬೈಟ್|మెగాబైట్|மெகாபைட்)/.test(a)){ setP('S',n.v); n.kind='used'; } }); },
tests:[
  ["en","sending a 3 MB photo to a friend over the internet at 20 Mbps: how many packets?","photo",{"S":3,"B":20}],
  ["en","streaming a 600 MB video lesson on a 50 Mbps internet connection","video",{"S":600,"B":50}],
  ["en","a router fails: packets take another path, 12 MB file at 100 Mbps network","route",{"S":12,"B":100}],
  ["en","opening a website: DNS, IP address and HTTP request, 2 MB page at 10 Mbps","web",{"S":2,"B":10}],
  ["es","enviar una foto de 3 MB a un amigo por internet a 20 Mbps, paquetes de datos","photo",{"S":3,"B":20}],
  ["es","abrir una página web: DNS y petición HTTP, página de 2 MB con 10 Mbps","web",{"S":2,"B":10}],
  ["hi","इंटरनेट पर दोस्त को 3 MB की फ़ोटो भेजना, 20 Mbps, डेटा पैकेट","photo",{"S":3,"B":20}],
  ["hi","राउटर खराब, पैकेट दूसरा रास्ता लेते हैं, 12 MB फ़ाइल, 100 Mbps नेटवर्क","route",{"S":12,"B":100}],
  ["te","ఇంటర్నెట్‌లో 600 MB వీడియో పాఠం స్ట్రీమింగ్, 50 Mbps","video",{"S":600,"B":50}],
  ["te","స్నేహితుడికి 3 MB ఫోటో పంపడం, ఇంటర్నెట్ 20 Mbps","photo",{"S":3,"B":20}],
  ["ta","இணையத்தில் 2 MB வலைப்பக்கம் திறத்தல், 10 Mbps, நெறிமுறை","web",{"S":2,"B":10}],
  ["ta","திசைவி பழுது: தரவுப் பொதிகள் வேறு வழியில், 12 MB, 100 Mbps","route",{"S":12,"B":100}],
  ["kn","ಇಂಟರ್ನೆಟ್‌ನಲ್ಲಿ ಸ್ನೇಹಿತನಿಗೆ 3 MB ಫೋಟೋ ಕಳಿಸುವುದು, 20 Mbps","photo",{"S":3,"B":20}],
  ["kn","ಇಂಟರ್ನೆಟ್ ವೀಡಿಯೊ ಪಾಠ 600 MB, 50 Mbps","video",{"S":600,"B":50}],
  ["en", "network latency and load: lag on school Wi-Fi, 100 Mb/s shared, 5 MB file", "lag", {"B": 100, "S": 5}],
  ["es", "latencia y congestión en el wi-fi escolar", "lag", {}],
  ["hi", "नेटवर्क भार और विलंब: स्कूल वाई-फ़ाई", "lag", {}],
  ["te", "జాప్యం, నెట్‌వర్క్ భారం: పాఠశాల వై-ఫై", "lag", {}],
  ["ta", "காலதாமதம், வலையமைப்புச் சுமை: பள்ளி வைஃபை", "lag", {}],
  ["kn", "ವಿಳಂಬ ಮತ್ತು ಜಾಲದ ಹೊರೆ: ಶಾಲಾ ವೈ-ಫೈ", "lag", {}]
],
i18n:{
 en:{
  "sw.lag1":"30 students share one school Wi-Fi link of {B} Mb/s (megabits per second: how much data it can carry each second). Each wants 2 Mb/s.","sw.lag2":"<b>Bandwidth</b> is how much data flows each second, like the width of a road. <b>Latency</b> is the waiting time before data arrives. When too many share a road, queues form.","sw.lag3":"They want 30 × 2 = 60 Mb/s in total, which is {load}% of the link. Each gets {B} ÷ 30 = {share} Mb/s.","sw.lagOk":"Packets wait about <b>{q} ms</b> (thousandths of a second) in the queue. A {S} MB file takes about <b>{t} s</b>.","sw.lagJam":"The link cannot carry it all: it is <b>jammed</b>. Packets queue, some get lost and are sent again, so everything feels slow. A {S} MB file takes about {t} s.","sw.lagTry":"Try it: raise the bandwidth slider and watch the load fall and the queue delay shrink.","sw.ex.photo":"You send a {S} MB (megabyte) photo to a friend over a {B} Mb/s link (megabits per second: how much data it carries each second).","sw.ex.video":"A {S} MB (megabyte) video lesson streams to class over a {B} Mb/s link (megabits per second: how much data it carries each second).","sw.ex.route":"A {S} MB (megabyte) file travels over a {B} Mb/s network (megabits per second: how much data it carries each second), but one link is broken.","sw.ex.web":"You open a {S} MB (megabyte) web page over a {B} Mb/s link (megabits per second: how much data it carries each second).","sw.packets":"Data is cut into small <b>packets</b>. Each has addresses and a number, hops from router to router (boxes that pass packets on), and is put back in order at the end.","sw.bytes":"File sizes use bytes, but speeds use bits, and 1 byte = 8 bits. So {S} MB = 8 × {S} = {bits} megabits. Time = {bits} ÷ {B} = <b>{t} s</b> (seconds).","sw.end.photo":"The photo travels as about {n} packets. They may arrive out of order; the phone puts them back together.","sw.end.video":"The video plays while the {n} or so packets are still arriving. If the link is too slow, it stops to buffer.","sw.end.route":"The routers notice the broken link and send the {n} or so packets along another path.","sw.end.web":"First the name is turned into a number address (DNS), then the page arrives in about {n} packets.","sw.try":"Try it: raise the bandwidth slider and watch the time to send in \"t = 8 × S ÷ B\" drop.",
  "name":"Networks and the Internet: Packets, Routing & Protocols",
  "fsub":"t = time (s), S = file size (MB), B = bandwidth (Mb/s); 1 byte = 8 bits; data travels in packets of about 1500 bytes",
  "idea":"The Internet is a network of networks. A file is cut into small packets; each packet carries addresses and a number, travels from router to router by any free path, and the receiver puts the packets back in order. Shared rules called protocols (IP, TCP, HTTP) let every device understand every other.",
  "p.S":"file size S","p.B":"bandwidth B",
  "ex.photo":"📷 Sending a photo to a friend","ex.video":"📺 Streaming a video lesson to class","ex.route":"🗺️ A link breaks: packets find another path","ex.web":"🌐 Opening a website",
  "v.bits":"size in megabits (× 8)","v.t":"time to send","v.n":"packets (about 1500 bytes each)",
  "t1":"{S} MB is {b} megabits. At {B} Mb/s it takes about {t} s to send.",
  "t2":"The file is cut into about {n} packets. Each one carries the sender's and receiver's addresses and a number, so they can travel separately and be put back in order.",
  "t3.photo":"Packets 1 to 6 take different paths and may arrive out of order; TCP numbers them, asks again for any lost packet, and the phone rebuilds the photo.",
  "t3.video":"Streaming plays the video while packets are still arriving: the bandwidth must be faster than the video's bit rate, or the picture stops to buffer.",
  "t3.route":"The broken link is avoided automatically: routers share information about working paths. A mesh with many links keeps working when one fails; a star depends on its centre.",
  "t3.web":"Typing an address: DNS (the Internet's phone book) turns the name into an IP address, then your browser sends an HTTP request and the server replies with the page, in packets.",
  "t4.photo":"Ask: why not send the whole photo as one big piece? (One lost bit would mean sending everything again, and one big piece would block the line for everyone else.)",
  "t4.video":"Ask: why does a video call get blurry instead of stopping? (It lowers the quality so fewer bits per second are needed.)",
  "t4.route":"Ask: how many links does a full mesh of 5 routers need? (5 × 4 ÷ 2 = 10.) What is the trade-off between reliability and cost?",
  "t4.web":"Ask: what does the padlock and 'https' mean? (The packets are encrypted, so others on the network cannot read them.)",
  "t5":"Bandwidth is how many bits per second a link can carry; latency is how long one bit takes to arrive. A fast download needs bandwidth; a smooth online game needs low latency.",
  "q1":"On the board: a {S} MB file is sent over a {B} Mb/s connection. How long does it take, and about how many 1500-byte packets are needed?",
  "s1a":"Change bytes to bits: {S} MB × 8 = {b} Mb",
  "s1c":"packets = {S} MB ÷ 1500 bytes ≈ {n}",
  "a1":"about {t} s; about {n} packets",
  "q2":"A {k} MB file is cut into packets that carry 1500 bytes of data each. How many packets?",
  "a2":"{n} packets",
  "q3":"A school joins {n} computers. A star network links each to one central switch; a full mesh links every pair. How many links does each need?",
  "s3a":"Star: one link per computer to the centre = {n} links if the switch is separate ({s} if one computer is the centre). Mesh: every pair:",
  "a3":"star: {n} links (switch in the centre); mesh: {m} links",
  "q4":"A {S} MB game update downloads at {a} Mb/s or at {b} Mb/s. How many seconds does the faster connection save?",
  "a4":"{d} s saved",
  "q5":"A signal in an optical fibre travels about 200 000 km per second. A server is {d} km away. How long does a message take to go there and back?",
  "s5a":"There and back = {d} km",
  "a5":"about {ms} ms (plus time inside the routers)",
  "q6":"Four packets of a message arrive in the order {o}. How does the receiver rebuild the message?",
  "s6a":"Each packet carries a sequence number (TCP); sort by the number:",
  "a6":"put them in order 1, 2, 3, 4 using their numbers; ask again for any missing packet",
  "c.you":"you","c.friend":"friend","c.r":"router","c.dns":"address book (DNS)","c.server":"server","c.class":"classroom","c.broken":"link broken",
  "c.arrived":"arrived in this order:","c.order":"put in order ✔","c.packets":"packets ≈ {n}","c.dl":"received",
  "c.p1":"cut the photo into packets","c.p2":"add addresses and numbers","c.p3":"routers pass them on","c.p4":"rebuild in order",
  "c.v1":"server sends packets","c.v2":"play while arriving","c.v3":"bit rate < bandwidth","c.v4":"else: buffering…",
  "c.r1":"a link breaks","c.r2":"routers notice","c.r3":"choose another path","c.r4":"packets still arrive",
  "c.w1":"name → DNS → IP address","c.w2":"HTTP request to server","c.w3":"server replies in packets","c.w4":"browser shows the page",
  "ex.lag":"⏱️ Lag on school Wi-Fi: latency and load",
  "lg.load":"network load",
  "lg.share":"bandwidth per user",
  "lg.delay":"queue delay",
  "lg.jam":"congested",
  "lg.router":"school router",
  "lg.users":"30 users, each wants 2 Mb/s",
  "lg.formula":"time = latency + size ÷ (bandwidth per user)",
  "lg.tip":"more users on the same link → longer queues",
  "t1.lag":"30 students share a {B} Mb/s link: load {l} %, so each gets about {s} Mb/s. A {S} MB file takes {t} s, and packets wait {q} in the router queue.",
  "t2.lag":"Latency is the delay before data starts to arrive; bandwidth is how fast it flows. As load nears 100 %, queues grow and delay shoots up even if bandwidth looks large.",
  "t2.jam":"Demand is at least the link's bandwidth: the network is congested. Packets queue, some are dropped and resent, and everything feels slow.",
  "t3.lag":"Ask: video calls feel bad with high latency even when downloads are fine. Why? (Every word waits for the delay.)",
  "t4.lag":"Network performance depends on bandwidth, latency, load and topology: a more direct route or a second link can cut delay and share the load.",
  "q1.lag":"On the board: 30 users share a {B} Mb/s link and the latency is 40 ms. How long does one user take to download {S} MB?",
  "s1.lag":"network load is {l} %",
  "q2.lag":"30 users each want 2 Mb/s on a {B} Mb/s link. What is the load, and is the link congested?",
  "a2.jam":"load {l} %: congested",
  "a2.ok":"load {l} %: not congested",
  "q3.lag":"Name two ways a school can reduce lag at lunchtime.",
  "s3.lag":"raise bandwidth or reduce load",
  "s3b.lag":"or shorten the route (lower latency)",
  "a3.lag":"a faster link, limits on large downloads, or a closer server"
 },
 es:{
  "sw.lag1":"30 estudiantes comparten un enlace Wi-Fi escolar de {B} Mb/s (megabits por segundo: cuántos datos puede llevar cada segundo). Cada uno quiere 2 Mb/s.","sw.lag2":"El <b>ancho de banda</b> es cuántos datos pasan cada segundo, como el ancho de una carretera. La <b>latencia</b> es el tiempo de espera hasta que llegan los datos. Cuando demasiados comparten la carretera, se forman colas.","sw.lag3":"Quieren 30 × 2 = 60 Mb/s en total, que es el {load}% del enlace. A cada uno le tocan {B} ÷ 30 = {share} Mb/s.","sw.lagOk":"Los paquetes esperan unos <b>{q} ms</b> (milésimas de segundo) en la cola. Un archivo de {S} MB tarda unos <b>{t} s</b>.","sw.lagJam":"El enlace no puede con todo: está <b>atascado</b>. Los paquetes hacen cola, algunos se pierden y se envían otra vez, así que todo va lento. Un archivo de {S} MB tarda unos {t} s.","sw.lagTry":"Pruébalo: sube el control de ancho de banda y mira cómo baja la carga y se acorta el retraso de la cola.","sw.ex.photo":"Envías una foto de {S} MB (megabytes) a un amigo por un enlace de {B} Mb/s (megabits por segundo: cuántos datos lleva cada segundo).","sw.ex.video":"Una clase en video de {S} MB (megabytes) se transmite al aula por un enlace de {B} Mb/s (megabits por segundo: cuántos datos lleva cada segundo).","sw.ex.route":"Un archivo de {S} MB (megabytes) viaja por una red de {B} Mb/s (megabits por segundo: cuántos datos lleva cada segundo), pero un enlace está roto.","sw.ex.web":"Abres una página web de {S} MB (megabytes) por un enlace de {B} Mb/s (megabits por segundo: cuántos datos lleva cada segundo).","sw.packets":"Los datos se cortan en <b>paquetes</b> pequeños. Cada uno lleva direcciones y un número, salta de router en router (cajas que pasan los paquetes) y al final se vuelve a poner en orden.","sw.bytes":"Los tamaños de archivo usan bytes, pero las velocidades usan bits, y 1 byte = 8 bits. Así que {S} MB = 8 × {S} = {bits} megabits. Tiempo = {bits} ÷ {B} = <b>{t} s</b> (segundos).","sw.end.photo":"La foto viaja en unos {n} paquetes. Pueden llegar desordenados; el teléfono los vuelve a juntar.","sw.end.video":"El video se reproduce mientras siguen llegando los {n} paquetes más o menos. Si el enlace es demasiado lento, se detiene a cargar.","sw.end.route":"Los routers notan el enlace roto y mandan los {n} paquetes más o menos por otro camino.","sw.end.web":"Primero el nombre se convierte en una dirección de números (DNS), y luego la página llega en unos {n} paquetes.","sw.try":"Pruébalo: sube el control de ancho de banda y mira cómo baja el tiempo de envío en \"t = 8 × S ÷ B\".",
  "name":"Redes e Internet: paquetes, enrutamiento y protocolos",
  "fsub":"t = tiempo (s), S = tamaño del archivo (MB), B = ancho de banda (Mb/s); 1 byte = 8 bits; los datos viajan en paquetes de unos 1500 bytes",
  "idea":"Internet es una red de redes. Un archivo se corta en paquetes pequeños; cada paquete lleva direcciones y un número, viaja de router en router por cualquier camino libre y el receptor los vuelve a ordenar. Reglas compartidas llamadas protocolos (IP, TCP, HTTP) permiten que todos los dispositivos se entiendan.",
  "p.S":"tamaño del archivo S","p.B":"ancho de banda B",
  "ex.photo":"📷 Enviar una foto a un amigo","ex.video":"📺 Transmitir un video a la clase","ex.route":"🗺️ Se rompe un enlace: los paquetes buscan otro camino","ex.web":"🌐 Abrir una página web",
  "v.bits":"tamaño en megabits (× 8)","v.t":"tiempo de envío","v.n":"paquetes (unos 1500 bytes cada uno)",
  "t1":"{S} MB son {b} megabits. A {B} Mb/s se tarda unos {t} s en enviarlo.",
  "t2":"El archivo se corta en unos {n} paquetes. Cada uno lleva la dirección del emisor y del receptor y un número, para viajar por separado y volver a ordenarse.",
  "t3.photo":"Los paquetes 1 a 6 toman caminos distintos y pueden llegar desordenados; TCP los numera, vuelve a pedir los perdidos y el teléfono reconstruye la foto.",
  "t3.video":"La transmisión reproduce el video mientras siguen llegando paquetes: el ancho de banda debe superar la tasa de bits del video, o la imagen se detiene a cargar.",
  "t3.route":"El enlace roto se evita automáticamente: los routers comparten información sobre los caminos que funcionan. Una malla con muchos enlaces sigue funcionando si uno falla; una estrella depende de su centro.",
  "t3.web":"Al escribir una dirección, el DNS (la guía telefónica de Internet) convierte el nombre en una dirección IP; luego el navegador envía una petición HTTP y el servidor responde con la página, en paquetes.",
  "t4.photo":"Pregunta: ¿por qué no enviar la foto entera en un solo trozo? (Un bit perdido obligaría a reenviarlo todo, y un trozo enorme bloquearía la línea para los demás.)",
  "t4.video":"Pregunta: ¿por qué una videollamada se ve borrosa en vez de detenerse? (Baja la calidad para necesitar menos bits por segundo.)",
  "t4.route":"Pregunta: ¿cuántos enlaces necesita una malla completa de 5 routers? (5 × 4 ÷ 2 = 10.) ¿Cuál es el equilibrio entre fiabilidad y costo?",
  "t4.web":"Pregunta: ¿qué significan el candado y «https»? (Los paquetes van cifrados, así que otros en la red no pueden leerlos.)",
  "t5":"El ancho de banda es cuántos bits por segundo lleva un enlace; la latencia es cuánto tarda en llegar un bit. Una descarga rápida necesita ancho de banda; un juego en línea fluido necesita baja latencia.",
  "q1":"En la pizarra: se envía un archivo de {S} MB por una conexión de {B} Mb/s. ¿Cuánto tarda y cuántos paquetes de 1500 bytes hacen falta aproximadamente?",
  "s1a":"Pasa de bytes a bits: {S} MB × 8 = {b} Mb",
  "s1c":"paquetes = {S} MB ÷ 1500 bytes ≈ {n}",
  "a1":"unos {t} s; unos {n} paquetes",
  "q2":"Un archivo de {k} MB se corta en paquetes que llevan 1500 bytes de datos cada uno. ¿Cuántos paquetes?",
  "a2":"{n} paquetes",
  "q3":"Una escuela conecta {n} computadoras. Una red en estrella une cada una a un conmutador central; una malla completa une cada par. ¿Cuántos enlaces necesita cada una?",
  "s3a":"Estrella: un enlace por computadora al centro = {n} enlaces si el conmutador es aparte ({s} si una computadora es el centro). Malla: cada par:",
  "a3":"estrella: {n} enlaces (conmutador al centro); malla: {m} enlaces",
  "q4":"Una actualización de juego de {S} MB se descarga a {a} Mb/s o a {b} Mb/s. ¿Cuántos segundos ahorra la conexión más rápida?",
  "a4":"{d} s ahorrados",
  "q5":"Una señal en fibra óptica viaja unos 200 000 km por segundo. Un servidor está a {d} km. ¿Cuánto tarda un mensaje en ir y volver?",
  "s5a":"Ida y vuelta = {d} km",
  "a5":"unos {ms} ms (más el tiempo dentro de los routers)",
  "q6":"Cuatro paquetes de un mensaje llegan en el orden {o}. ¿Cómo reconstruye el receptor el mensaje?",
  "s6a":"Cada paquete lleva un número de secuencia (TCP); ordénalos por número:",
  "a6":"ordenarlos 1, 2, 3, 4 con sus números; volver a pedir cualquier paquete que falte",
  "c.you":"tú","c.friend":"amigo","c.r":"router","c.dns":"guía de direcciones (DNS)","c.server":"servidor","c.class":"aula","c.broken":"enlace roto",
  "c.arrived":"llegaron en este orden:","c.order":"ordenados ✔","c.packets":"paquetes ≈ {n}","c.dl":"recibido",
  "c.p1":"cortar la foto en paquetes","c.p2":"añadir direcciones y números","c.p3":"los routers los pasan","c.p4":"reordenar",
  "c.v1":"el servidor envía paquetes","c.v2":"reproducir mientras llegan","c.v3":"tasa de bits < ancho de banda","c.v4":"si no: cargando…",
  "c.r1":"se rompe un enlace","c.r2":"los routers lo notan","c.r3":"eligen otro camino","c.r4":"los paquetes llegan igual",
  "c.w1":"nombre → DNS → dirección IP","c.w2":"petición HTTP al servidor","c.w3":"el servidor responde en paquetes","c.w4":"el navegador muestra la página",
  "ex.lag":"⏱️ Retraso en el Wi-Fi escolar: latencia y carga",
  "lg.load":"carga de la red",
  "lg.share":"ancho de banda por usuario",
  "lg.delay":"espera en cola",
  "lg.jam":"congestionada",
  "lg.router":"router escolar",
  "lg.users":"30 usuarios, cada uno quiere 2 Mb/s",
  "lg.formula":"tiempo = latencia + tamaño ÷ (ancho por usuario)",
  "lg.tip":"más usuarios en el mismo enlace → colas más largas",
  "t1.lag":"30 alumnos comparten un enlace de {B} Mb/s: carga {l} %, así que cada uno recibe unos {s} Mb/s. Un archivo de {S} MB tarda {t} s y los paquetes esperan {q} en la cola del router.",
  "t2.lag":"La latencia es el retraso hasta que empiezan a llegar los datos; el ancho de banda es lo rápido que fluyen. Cuando la carga se acerca al 100 %, las colas crecen y el retraso se dispara aunque el ancho de banda parezca grande.",
  "t2.jam":"La demanda alcanza el ancho de banda del enlace: la red está congestionada. Los paquetes hacen cola, algunos se pierden y se reenvían, y todo va lento.",
  "t3.lag":"Pregunta: las videollamadas van mal con mucha latencia aunque las descargas vayan bien. ¿Por qué? (Cada palabra espera el retraso.)",
  "t4.lag":"El rendimiento de la red depende del ancho de banda, la latencia, la carga y la topología: una ruta más directa o un segundo enlace reducen el retraso y reparten la carga.",
  "q1.lag":"En la pizarra: 30 usuarios comparten un enlace de {B} Mb/s y la latencia es 40 ms. ¿Cuánto tarda un usuario en descargar {S} MB?",
  "s1.lag":"la carga de la red es {l} %",
  "q2.lag":"30 usuarios quieren 2 Mb/s cada uno en un enlace de {B} Mb/s. ¿Cuál es la carga y está congestionado?",
  "a2.jam":"carga {l} %: congestionado",
  "a2.ok":"carga {l} %: no congestionado",
  "q3.lag":"Di dos formas en que una escuela puede reducir el retraso a la hora del almuerzo.",
  "s3.lag":"subir el ancho de banda o bajar la carga",
  "s3b.lag":"o acortar la ruta (menos latencia)",
  "a3.lag":"un enlace más rápido, limitar descargas grandes o un servidor más cercano"
 },
 hi:{
  "sw.lag1":"30 विद्यार्थी स्कूल की एक वाई-फ़ाई कड़ी बाँटते हैं जो {B} Mb/s (मेगाबिट प्रति सेकंड: हर सेकंड कितने आँकड़े ले जा सकती है) की है। हर एक को 2 Mb/s चाहिए।","sw.lag2":"<b>बैंडविड्थ</b> बताती है कि हर सेकंड कितने आँकड़े बहते हैं, जैसे सड़क की चौड़ाई। <b>विलंब</b> आँकड़े पहुँचने से पहले का इंतज़ार है। जब बहुत लोग एक सड़क बाँटते हैं, तो कतारें लगती हैं।","sw.lag3":"उन्हें कुल 30 × 2 = 60 Mb/s चाहिए, जो कड़ी का {load}% है। हर एक को {B} ÷ 30 = {share} Mb/s मिलता है।","sw.lagOk":"पैकेट कतार में लगभग <b>{q} ms</b> (सेकंड का हज़ारवाँ भाग) इंतज़ार करते हैं। {S} MB की फ़ाइल में लगभग <b>{t} s</b> लगते हैं।","sw.lagJam":"कड़ी सब कुछ नहीं ले जा सकती: वह <b>जाम</b> है। पैकेट कतार में लगते हैं, कुछ खो जाते हैं और दोबारा भेजे जाते हैं, इसलिए सब धीमा लगता है। {S} MB की फ़ाइल में लगभग {t} s लगते हैं।","sw.lagTry":"करके देखिए: बैंडविड्थ का स्लाइडर बढ़ाइए और भार को घटते और कतार की देरी को छोटा होते देखिए।","sw.ex.photo":"आप एक दोस्त को {B} Mb/s (मेगाबिट प्रति सेकंड: हर सेकंड कितने आँकड़े ले जाती है) की कड़ी से {S} MB (मेगाबाइट) की फ़ोटो भेजते हैं।","sw.ex.video":"{S} MB (मेगाबाइट) का एक वीडियो पाठ {B} Mb/s (मेगाबिट प्रति सेकंड: हर सेकंड कितने आँकड़े ले जाती है) की कड़ी से कक्षा में चलता है।","sw.ex.route":"{S} MB (मेगाबाइट) की एक फ़ाइल {B} Mb/s (मेगाबिट प्रति सेकंड: हर सेकंड कितने आँकड़े ले जाता है) के नेटवर्क से जाती है, पर एक कड़ी टूटी है।","sw.ex.web":"आप {B} Mb/s (मेगाबिट प्रति सेकंड: हर सेकंड कितने आँकड़े ले जाती है) की कड़ी से {S} MB (मेगाबाइट) का एक वेब पेज खोलते हैं।","sw.packets":"आँकड़े छोटे-छोटे <b>पैकेटों</b> में काटे जाते हैं। हर पैकेट में पते और एक क्रमांक होता है, वह राउटर-दर-राउटर (पैकेट आगे बढ़ाने वाले डिब्बे) कूदता है, और अंत में फिर से क्रम में जोड़ा जाता है।","sw.bytes":"फ़ाइल का आकार बाइट में होता है, पर चाल बिट में, और 1 बाइट = 8 बिट। इसलिए {S} MB = 8 × {S} = {bits} मेगाबिट। समय = {bits} ÷ {B} = <b>{t} s</b> (सेकंड)।","sw.end.photo":"फ़ोटो लगभग {n} पैकेटों में जाती है। वे आगे-पीछे पहुँच सकते हैं; फ़ोन उन्हें फिर से जोड़ देता है।","sw.end.video":"वीडियो चलता रहता है जबकि लगभग {n} पैकेट अभी पहुँच रहे होते हैं। अगर कड़ी बहुत धीमी हो, तो वह रुककर लोड होता है।","sw.end.route":"राउटर टूटी कड़ी को पहचान लेते हैं और लगभग {n} पैकेटों को दूसरे रास्ते से भेजते हैं।","sw.end.web":"पहले नाम को संख्या वाले पते (DNS) में बदला जाता है, फिर पेज लगभग {n} पैकेटों में पहुँचता है।","sw.try":"करके देखिए: बैंडविड्थ का स्लाइडर बढ़ाइए और \"t = 8 × S ÷ B\" में भेजने का समय घटते देखिए।",
  "name":"नेटवर्क और इंटरनेट: पैकेट, मार्ग-निर्धारण और प्रोटोकॉल",
  "fsub":"t = समय (s), S = फ़ाइल का आकार (MB), B = बैंडविड्थ (Mb/s); 1 बाइट = 8 बिट; आँकड़े लगभग 1500 बाइट के पैकेटों में चलते हैं",
  "idea":"इंटरनेट नेटवर्कों का नेटवर्क है। फ़ाइल छोटे पैकेटों में कटती है; हर पैकेट पते और एक क्रमांक ले जाता है, किसी भी खाली रास्ते से राउटर-दर-राउटर चलता है, और प्राप्तकर्ता पैकेटों को फिर क्रम में जोड़ता है। प्रोटोकॉल नाम के साझा नियम हर युक्ति को दूसरी युक्ति की बात समझने देते हैं।",
  "p.S":"फ़ाइल का आकार S","p.B":"बैंडविड्थ B",
  "ex.photo":"📷 दोस्त को फ़ोटो भेजना","ex.video":"📺 कक्षा में वीडियो पाठ चलाना","ex.route":"🗺️ कड़ी टूटी: पैकेट दूसरा रास्ता खोजते हैं","ex.web":"🌐 वेबसाइट खोलना",
  "v.bits":"मेगाबिट में आकार (× 8)","v.t":"भेजने का समय","v.n":"पैकेट (हर एक लगभग 1500 बाइट)",
  "t1":"{S} MB = {b} मेगाबिट। {B} Mb/s पर भेजने में लगभग {t} s लगते हैं।",
  "t2":"फ़ाइल लगभग {n} पैकेटों में कटती है। हर पैकेट भेजने और पाने वाले का पता और एक क्रमांक ले जाता है, ताकि अलग-अलग चलकर फिर क्रम में जुड़ सकें।",
  "t3.photo":"पैकेट 1 से 6 अलग रास्ते लेते हैं और उलटे क्रम में पहुँच सकते हैं; टीसीपी उन्हें क्रमांक देता है, खोया पैकेट फिर माँगता है, और फ़ोन फ़ोटो फिर बनाता है।",
  "t3.video":"स्ट्रीमिंग में पैकेट आते रहते हैं और वीडियो चलता रहता है: बैंडविड्थ वीडियो की बिट दर से तेज़ होनी चाहिए, वरना चित्र रुककर लोड होता है।",
  "t3.route":"टूटी कड़ी अपने-आप टल जाती है: राउटर चालू रास्तों की जानकारी बाँटते हैं। कई कड़ियों वाला जाल एक कड़ी टूटने पर भी चलता है; तारा-जाल अपने केंद्र पर निर्भर है।",
  "t3.web":"पता लिखने पर डीएनएस (इंटरनेट की पता-पुस्तिका) नाम को आईपी पते में बदलता है, फिर ब्राउज़र एचटीटीपी अनुरोध भेजता है और सर्वर पेज को पैकेटों में लौटाता है।",
  "t4.photo":"पूछो: पूरी फ़ोटो एक बड़े टुकड़े में क्यों नहीं भेजते? (एक बिट खोने पर सब फिर भेजना पड़ता, और बड़ा टुकड़ा बाकी सबके लिए लाइन रोक देता।)",
  "t4.video":"पूछो: वीडियो कॉल रुकने के बजाय धुँधली क्यों हो जाती है? (गुणवत्ता घटाकर प्रति सेकंड कम बिट चाहिए होते हैं।)",
  "t4.route":"पूछो: 5 राउटरों के पूरे जाल में कितनी कड़ियाँ? (5 × 4 ÷ 2 = 10।) विश्वसनीयता और लागत में क्या संतुलन है?",
  "t4.web":"पूछो: ताला और 'एचटीटीपीएस' का क्या अर्थ है? (पैकेट कूटबद्ध हैं, नेटवर्क पर दूसरे उन्हें पढ़ नहीं सकते।)",
  "t5":"बैंडविड्थ बताती है कि कड़ी प्रति सेकंड कितने बिट ले जाती है; विलंब (लेटेंसी) बताता है कि एक बिट पहुँचने में कितना समय लेता है। तेज़ डाउनलोड को बैंडविड्थ चाहिए; सहज ऑनलाइन खेल को कम विलंब।",
  "q1":"बोर्ड पर: {S} MB की फ़ाइल {B} Mb/s कनेक्शन से भेजी जाती है। कितना समय लगेगा और लगभग कितने 1500-बाइट पैकेट चाहिए?",
  "s1a":"बाइट को बिट में बदलो: {S} MB × 8 = {b} Mb",
  "s1c":"पैकेट = {S} MB ÷ 1500 बाइट ≈ {n}",
  "a1":"लगभग {t} s; लगभग {n} पैकेट",
  "q2":"{k} MB की फ़ाइल ऐसे पैकेटों में कटती है जिनमें हर एक में 1500 बाइट आँकड़े हैं। कितने पैकेट?",
  "a2":"{n} पैकेट",
  "q3":"एक विद्यालय {n} कंप्यूटर जोड़ता है। तारा-जाल हर कंप्यूटर को एक केंद्रीय स्विच से जोड़ता है; पूरा जाल हर जोड़ी को जोड़ता है। हर एक में कितनी कड़ियाँ?",
  "s3a":"तारा: हर कंप्यूटर से केंद्र तक एक कड़ी = {n} कड़ियाँ यदि स्विच अलग है ({s} यदि एक कंप्यूटर ही केंद्र है)। जाल: हर जोड़ी:",
  "a3":"तारा: {n} कड़ियाँ (केंद्र में स्विच); जाल: {m} कड़ियाँ",
  "q4":"{S} MB का खेल अद्यतन {a} Mb/s या {b} Mb/s पर डाउनलोड होता है। तेज़ कनेक्शन कितने सेकंड बचाता है?",
  "a4":"{d} s की बचत",
  "q5":"प्रकाशीय तंतु में संकेत लगभग 200 000 km प्रति सेकंड चलता है। सर्वर {d} km दूर है। संदेश को जाकर लौटने में कितना समय लगेगा?",
  "s5a":"जाना और लौटना = {d} km",
  "a5":"लगभग {ms} ms (राउटरों के अंदर का समय अलग)",
  "q6":"किसी संदेश के चार पैकेट {o} क्रम में पहुँचे। प्राप्तकर्ता संदेश फिर कैसे बनाएगा?",
  "s6a":"हर पैकेट पर क्रमांक होता है (टीसीपी); क्रमांक से सजाओ:",
  "a6":"क्रमांकों से 1, 2, 3, 4 क्रम में लगाओ; कोई पैकेट न मिले तो फिर माँगो",
  "c.you":"तुम","c.friend":"दोस्त","c.r":"राउटर","c.dns":"पता-पुस्तिका (डीएनएस)","c.server":"सर्वर","c.class":"कक्षा","c.broken":"कड़ी टूटी",
  "c.arrived":"इस क्रम में पहुँचे:","c.order":"क्रम में लगाए ✔","c.packets":"पैकेट ≈ {n}","c.dl":"प्राप्त",
  "c.p1":"फ़ोटो को पैकेटों में काटो","c.p2":"पते और क्रमांक जोड़ो","c.p3":"राउटर आगे भेजते हैं","c.p4":"क्रम में फिर जोड़ो",
  "c.v1":"सर्वर पैकेट भेजता है","c.v2":"आते-आते चलाओ","c.v3":"बिट दर < बैंडविड्थ","c.v4":"वरना: लोड हो रहा…",
  "c.r1":"एक कड़ी टूटी","c.r2":"राउटर पहचानते हैं","c.r3":"दूसरा रास्ता चुनते हैं","c.r4":"पैकेट फिर भी पहुँचते हैं",
  "c.w1":"नाम → डीएनएस → आईपी पता","c.w2":"सर्वर को एचटीटीपी अनुरोध","c.w3":"सर्वर पैकेटों में उत्तर देता है","c.w4":"ब्राउज़र पेज दिखाता है",
  "ex.lag":"⏱️ स्कूल वाई-फ़ाई में देरी: विलंब और भार",
  "lg.load":"नेटवर्क भार",
  "lg.share":"प्रति उपयोगकर्ता बैंडविड्थ",
  "lg.delay":"कतार में प्रतीक्षा",
  "lg.jam":"जाम",
  "lg.router":"स्कूल राउटर",
  "lg.users":"30 उपयोगकर्ता, हर एक 2 Mb/s चाहता है",
  "lg.formula":"समय = विलंब + आकार ÷ (प्रति उपयोगकर्ता बैंडविड्थ)",
  "lg.tip":"एक ही कड़ी पर अधिक उपयोगकर्ता → लंबी कतारें",
  "t1.lag":"30 विद्यार्थी {B} Mb/s की कड़ी बाँटते हैं: भार {l} %, इसलिए हर एक को लगभग {s} Mb/s। {S} MB फ़ाइल {t} s लेती है, और पैकेट राउटर की कतार में {q} रुकते हैं।",
  "t2.lag":"विलंब वह देरी है जिसके बाद आँकड़े पहुँचने लगते हैं; बैंडविड्थ बताती है वे कितनी तेज़ी से बहते हैं। भार 100 % के पास पहुँचे तो कतारें बढ़ती हैं और देरी बहुत बढ़ जाती है, भले बैंडविड्थ बड़ी लगे।",
  "t2.jam":"माँग कड़ी की बैंडविड्थ के बराबर या अधिक है: नेटवर्क जाम है। पैकेट कतार में रुकते हैं, कुछ खो जाते हैं और फिर भेजे जाते हैं, सब धीमा लगता है।",
  "t3.lag":"पूछो: डाउनलोड ठीक हों तब भी अधिक विलंब से वीडियो कॉल ख़राब क्यों लगती है? (हर शब्द देरी का इंतज़ार करता है।)",
  "t4.lag":"नेटवर्क का प्रदर्शन बैंडविड्थ, विलंब, भार और संरचना पर निर्भर है: सीधा मार्ग या दूसरी कड़ी देरी घटाकर भार बाँट सकती है।",
  "q1.lag":"बोर्ड पर: 30 उपयोगकर्ता {B} Mb/s कड़ी बाँटते हैं और विलंब 40 ms है। एक उपयोगकर्ता को {S} MB डाउनलोड में कितना समय?",
  "s1.lag":"नेटवर्क भार {l} % है",
  "q2.lag":"{B} Mb/s कड़ी पर 30 उपयोगकर्ता 2-2 Mb/s चाहते हैं। भार कितना है और क्या कड़ी जाम है?",
  "a2.jam":"भार {l} %: जाम",
  "a2.ok":"भार {l} %: जाम नहीं",
  "q3.lag":"दोपहर के भोजन के समय स्कूल देरी घटाने के दो तरीके बताओ।",
  "s3.lag":"बैंडविड्थ बढ़ाओ या भार घटाओ",
  "s3b.lag":"या मार्ग छोटा करो (कम विलंब)",
  "a3.lag":"तेज़ कड़ी, बड़े डाउनलोड पर सीमा, या पास का सर्वर"
 },
 te:{
  "sw.lag1":"30 మంది విద్యార్థులు {B} Mb/s (మెగాబిట్స్ ప్రతి సెకనుకు: ప్రతి సెకనుకు ఎంత దత్తాంశం మోయగలదు) ఉన్న ఒకే పాఠశాల వై-ఫై లింక్‌ను పంచుకుంటారు. ఒక్కొక్కరికి 2 Mb/s కావాలి.","sw.lag2":"<b>బ్యాండ్‌విడ్త్</b> అంటే ప్రతి సెకనుకు ఎంత దత్తాంశం ప్రవహిస్తుందో, రోడ్డు వెడల్పు లాగా. <b>జాప్యం</b> అంటే దత్తాంశం చేరే ముందు ఎదురుచూపు. చాలామంది ఒకే రోడ్డు పంచుకుంటే వరుసలు ఏర్పడతాయి.","sw.lag3":"వారికి మొత్తం 30 × 2 = 60 Mb/s కావాలి, అది లింక్‌లో {load}%. ఒక్కొక్కరికి {B} ÷ 30 = {share} Mb/s వస్తుంది.","sw.lagOk":"ప్యాకెట్లు వరుసలో సుమారు <b>{q} ms</b> (సెకనులో వెయ్యో వంతు) వేచి ఉంటాయి. {S} MB ఫైల్‌కు సుమారు <b>{t} s</b> పడుతుంది.","sw.lagJam":"లింక్ అంతా మోయలేదు: అది <b>జామ్</b> అయింది. ప్యాకెట్లు వరుస కడతాయి, కొన్ని పోయి మళ్లీ పంపబడతాయి, కాబట్టి అంతా నెమ్మదిగా అనిపిస్తుంది. {S} MB ఫైల్‌కు సుమారు {t} s పడుతుంది.","sw.lagTry":"ప్రయత్నించండి: బ్యాండ్‌విడ్త్ స్లైడర్ పెంచి భారం తగ్గడం, వరుస ఆలస్యం తగ్గడం చూడండి.","sw.ex.photo":"మీరు {B} Mb/s (మెగాబిట్స్ ప్రతి సెకనుకు: ప్రతి సెకనుకు ఎంత దత్తాంశం మోస్తుంది) లింక్ ద్వారా స్నేహితుడికి {S} MB (మెగాబైట్) ఫోటో పంపుతారు.","sw.ex.video":"{S} MB (మెగాబైట్) వీడియో పాఠం {B} Mb/s (మెగాబిట్స్ ప్రతి సెకనుకు: ప్రతి సెకనుకు ఎంత దత్తాంశం మోస్తుంది) లింక్ ద్వారా తరగతికి స్ట్రీమ్ అవుతుంది.","sw.ex.route":"{S} MB (మెగాబైట్) ఫైల్ {B} Mb/s (మెగాబిట్స్ ప్రతి సెకనుకు: ప్రతి సెకనుకు ఎంత దత్తాంశం మోస్తుంది) నెట్‌వర్క్‌లో ప్రయాణిస్తుంది, కానీ ఒక లింక్ తెగిపోయింది.","sw.ex.web":"మీరు {B} Mb/s (మెగాబిట్స్ ప్రతి సెకనుకు: ప్రతి సెకనుకు ఎంత దత్తాంశం మోస్తుంది) లింక్ ద్వారా {S} MB (మెగాబైట్) వెబ్ పేజీ తెరుస్తారు.","sw.packets":"దత్తాంశం చిన్న <b>ప్యాకెట్లుగా</b> కోయబడుతుంది. ప్రతిదానికీ చిరునామాలు, ఒక సంఖ్య ఉంటాయి, అది రౌటర్ నుంచి రౌటర్‌కు (ప్యాకెట్లను ముందుకు పంపే పెట్టెలు) దూకుతుంది, చివర్లో మళ్లీ క్రమంలో అమర్చబడుతుంది.","sw.bytes":"ఫైల్ పరిమాణాలు బైట్లలో ఉంటాయి, వేగాలు బిట్లలో, 1 బైట్ = 8 బిట్లు. కాబట్టి {S} MB = 8 × {S} = {bits} మెగాబిట్స్. కాలం = {bits} ÷ {B} = <b>{t} s</b> (సెకన్లు).","sw.end.photo":"ఫోటో సుమారు {n} ప్యాకెట్లుగా ప్రయాణిస్తుంది. అవి క్రమం తప్పి రావచ్చు; ఫోన్ వాటిని మళ్లీ కలుపుతుంది.","sw.end.video":"సుమారు {n} ప్యాకెట్లు ఇంకా వస్తుండగానే వీడియో నడుస్తుంది. లింక్ మరీ నెమ్మదిగా ఉంటే అది ఆగి లోడ్ అవుతుంది.","sw.end.route":"రౌటర్లు తెగిన లింక్‌ను గమనించి సుమారు {n} ప్యాకెట్లను మరో దారిలో పంపుతాయి.","sw.end.web":"ముందు పేరు సంఖ్యల చిరునామాగా (DNS) మారుతుంది, తర్వాత పేజీ సుమారు {n} ప్యాకెట్లలో వస్తుంది.","sw.try":"ప్రయత్నించండి: బ్యాండ్‌విడ్త్ స్లైడర్ పెంచి \"t = 8 × S ÷ B\" లో పంపే కాలం తగ్గడం చూడండి.",
  "name":"నెట్‌వర్క్‌లు, ఇంటర్నెట్: ప్యాకెట్లు, మార్గనిర్ణయం, ప్రోటోకాల్‌లు",
  "fsub":"t = సమయం (s), S = ఫైల్ పరిమాణం (MB), B = బ్యాండ్‌విడ్త్ (Mb/s); 1 బైట్ = 8 బిట్లు; డేటా సుమారు 1500 బైట్ల ప్యాకెట్లలో ప్రయాణిస్తుంది",
  "idea":"ఇంటర్నెట్ అనేది నెట్‌వర్క్‌ల నెట్‌వర్క్. ఫైల్ చిన్న ప్యాకెట్లుగా కోయబడుతుంది; ప్రతి ప్యాకెట్ చిరునామాలు, ఒక సంఖ్య మోసుకెళ్తుంది, ఖాళీ దారిలో రౌటర్ నుంచి రౌటర్‌కి వెళ్తుంది, అందుకునేవారు ప్యాకెట్లను మళ్ళీ క్రమంలో పెడతారు. ప్రోటోకాల్‌లు అనే ఉమ్మడి నియమాలు ప్రతి పరికరం మరో పరికరాన్ని అర్థం చేసుకునేలా చేస్తాయి.",
  "p.S":"ఫైల్ పరిమాణం S","p.B":"బ్యాండ్‌విడ్త్ B",
  "ex.photo":"📷 స్నేహితుడికి ఫోటో పంపడం","ex.video":"📺 తరగతికి వీడియో పాఠం స్ట్రీమింగ్","ex.route":"🗺️ ఒక లింక్ తెగింది: ప్యాకెట్లు మరో దారి వెతుకుతాయి","ex.web":"🌐 వెబ్‌సైట్ తెరవడం",
  "v.bits":"మెగాబిట్లలో పరిమాణం (× 8)","v.t":"పంపే సమయం","v.n":"ప్యాకెట్లు (ఒక్కోటి సుమారు 1500 బైట్లు)",
  "t1":"{S} MB = {b} మెగాబిట్లు. {B} Mb/s వద్ద పంపడానికి సుమారు {t} s పడుతుంది.",
  "t2":"ఫైల్ సుమారు {n} ప్యాకెట్లుగా కోయబడుతుంది. ప్రతి ప్యాకెట్ పంపేవారి, అందుకునేవారి చిరునామాలు, ఒక సంఖ్య మోస్తుంది — విడివిడిగా ప్రయాణించి మళ్ళీ క్రమంలో చేరడానికి.",
  "t3.photo":"ప్యాకెట్లు 1 నుంచి 6 వేర్వేరు దారుల్లో వెళ్లి క్రమం తప్పి రావచ్చు; టీసీపీ వాటికి సంఖ్యలు ఇస్తుంది, పోయిన ప్యాకెట్‌ని మళ్ళీ అడుగుతుంది, ఫోన్ ఫోటోను మళ్ళీ కూర్చుతుంది.",
  "t3.video":"స్ట్రీమింగ్‌లో ప్యాకెట్లు వస్తూ ఉండగానే వీడియో నడుస్తుంది: బ్యాండ్‌విడ్త్ వీడియో బిట్ రేటు కంటే వేగంగా ఉండాలి, లేకపోతే చిత్రం ఆగి లోడ్ అవుతుంది.",
  "t3.route":"తెగిన లింక్‌ను ఆటోమేటిక్‌గా తప్పించుకుంటారు: రౌటర్లు పనిచేసే దారుల సమాచారం పంచుకుంటాయి. చాలా లింక్‌ల వల ఒకటి పోయినా పనిచేస్తుంది; నక్షత్ర నెట్‌వర్క్ తన కేంద్రంపై ఆధారపడుతుంది.",
  "t3.web":"చిరునామా టైప్ చేస్తే డీఎన్ఎస్ (ఇంటర్నెట్ చిరునామా పుస్తకం) పేరును ఐపీ చిరునామాగా మారుస్తుంది, తర్వాత బ్రౌజర్ హెచ్‌టీటీపీ అభ్యర్థన పంపుతుంది, సర్వర్ పేజీని ప్యాకెట్లలో పంపుతుంది.",
  "t4.photo":"అడగండి: మొత్తం ఫోటోను ఒకే పెద్ద ముక్కగా ఎందుకు పంపరు? (ఒక బిట్ పోతే అంతా మళ్ళీ పంపాలి, పెద్ద ముక్క మిగతా అందరికీ దారిని అడ్డుకుంటుంది.)",
  "t4.video":"అడగండి: వీడియో కాల్ ఆగిపోకుండా మసకగా ఎందుకు అవుతుంది? (నాణ్యత తగ్గించి సెకనుకు తక్కువ బిట్లు సరిపోయేలా చేస్తుంది.)",
  "t4.route":"అడగండి: 5 రౌటర్ల పూర్తి వలకు ఎన్ని లింక్‌లు? (5 × 4 ÷ 2 = 10.) విశ్వసనీయత, ఖర్చుల మధ్య సమతుల్యత ఏమిటి?",
  "t4.web":"అడగండి: తాళం గుర్తు, 'హెచ్‌టీటీపీఎస్' అంటే ఏమిటి? (ప్యాకెట్లు రహస్య సంకేతంలో ఉంటాయి, నెట్‌వర్క్‌లో ఇతరులు చదవలేరు.)",
  "t5":"బ్యాండ్‌విడ్త్ అంటే లింక్ సెకనుకు ఎన్ని బిట్లు మోస్తుంది; జాప్యం (లేటెన్సీ) అంటే ఒక బిట్ చేరడానికి పట్టే సమయం. వేగమైన డౌన్‌లోడ్‌కు బ్యాండ్‌విడ్త్, సాఫీగా ఆన్‌లైన్ ఆటకు తక్కువ జాప్యం కావాలి.",
  "q1":"బోర్డుపై: {S} MB ఫైల్‌ను {B} Mb/s కనెక్షన్‌తో పంపుతారు. ఎంత సమయం పడుతుంది, సుమారు ఎన్ని 1500-బైట్ ప్యాకెట్లు కావాలి?",
  "s1a":"బైట్లను బిట్లుగా మార్చు: {S} MB × 8 = {b} Mb",
  "s1c":"ప్యాకెట్లు = {S} MB ÷ 1500 బైట్లు ≈ {n}",
  "a1":"సుమారు {t} s; సుమారు {n} ప్యాకెట్లు",
  "q2":"{k} MB ఫైల్‌ను ఒక్కోటి 1500 బైట్ల డేటా మోసే ప్యాకెట్లుగా కోస్తారు. ఎన్ని ప్యాకెట్లు?",
  "a2":"{n} ప్యాకెట్లు",
  "q3":"ఒక బడి {n} కంప్యూటర్లను కలుపుతుంది. నక్షత్ర నెట్‌వర్క్ ప్రతిదాన్ని ఒక కేంద్ర స్విచ్‌కి కలుపుతుంది; పూర్తి వల ప్రతి జంటను కలుపుతుంది. ఒక్కోదానికి ఎన్ని లింక్‌లు?",
  "s3a":"నక్షత్రం: ప్రతి కంప్యూటర్ నుంచి కేంద్రానికి ఒక లింక్ = స్విచ్ వేరుగా ఉంటే {n} లింక్‌లు (ఒక కంప్యూటరే కేంద్రమైతే {s}). వల: ప్రతి జంట:",
  "a3":"నక్షత్రం: {n} లింక్‌లు (కేంద్రంలో స్విచ్); వల: {m} లింక్‌లు",
  "q4":"{S} MB ఆట నవీకరణ {a} Mb/s లేదా {b} Mb/s వద్ద డౌన్‌లోడ్ అవుతుంది. వేగమైన కనెక్షన్ ఎన్ని సెకన్లు ఆదా చేస్తుంది?",
  "a4":"{d} s ఆదా",
  "q5":"ఆప్టికల్ ఫైబర్‌లో సంకేతం సెకనుకు సుమారు 200 000 km వెళ్తుంది. సర్వర్ {d} km దూరంలో ఉంది. సందేశం వెళ్లి తిరిగి రావడానికి ఎంత సమయం?",
  "s5a":"వెళ్లి రావడం = {d} km",
  "a5":"సుమారు {ms} ms (రౌటర్ల లోపలి సమయం అదనం)",
  "q6":"ఒక సందేశపు నాలుగు ప్యాకెట్లు {o} క్రమంలో వచ్చాయి. అందుకునేవారు సందేశాన్ని ఎలా తిరిగి కూర్చుతారు?",
  "s6a":"ప్రతి ప్యాకెట్‌పై క్రమ సంఖ్య ఉంటుంది (టీసీపీ); సంఖ్యల ప్రకారం సర్దు:",
  "a6":"సంఖ్యలతో 1, 2, 3, 4 క్రమంలో పెట్టు; తప్పిపోయిన ప్యాకెట్‌ని మళ్ళీ అడుగు",
  "c.you":"మీరు","c.friend":"స్నేహితుడు","c.r":"రౌటర్","c.dns":"చిరునామా పుస్తకం (డీఎన్ఎస్)","c.server":"సర్వర్","c.class":"తరగతి గది","c.broken":"లింక్ తెగింది",
  "c.arrived":"ఈ క్రమంలో వచ్చాయి:","c.order":"క్రమంలో పెట్టారు ✔","c.packets":"ప్యాకెట్లు ≈ {n}","c.dl":"అందినది",
  "c.p1":"ఫోటోను ప్యాకెట్లుగా కోయి","c.p2":"చిరునామాలు, సంఖ్యలు జోడించు","c.p3":"రౌటర్లు ముందుకు పంపుతాయి","c.p4":"క్రమంలో మళ్ళీ కూర్చు",
  "c.v1":"సర్వర్ ప్యాకెట్లు పంపుతుంది","c.v2":"వస్తుండగానే నడుపు","c.v3":"బిట్ రేటు < బ్యాండ్‌విడ్త్","c.v4":"లేకపోతే: లోడ్ అవుతోంది…",
  "c.r1":"ఒక లింక్ తెగుతుంది","c.r2":"రౌటర్లు గమనిస్తాయి","c.r3":"మరో దారి ఎంచుకుంటాయి","c.r4":"ప్యాకెట్లు అయినా చేరతాయి",
  "c.w1":"పేరు → డీఎన్ఎస్ → ఐపీ చిరునామా","c.w2":"సర్వర్‌కి హెచ్‌టీటీపీ అభ్యర్థన","c.w3":"సర్వర్ ప్యాకెట్లలో జవాబు","c.w4":"బ్రౌజర్ పేజీ చూపిస్తుంది",
  "ex.lag":"⏱️ పాఠశాల వై-ఫైలో ఆలస్యం: జాప్యం, భారం",
  "lg.load":"నెట్‌వర్క్ భారం",
  "lg.share":"ఒక్కొక్కరికి బ్యాండ్‌విడ్త్",
  "lg.delay":"వరుసలో నిరీక్షణ",
  "lg.jam":"రద్దీ",
  "lg.router":"పాఠశాల రౌటర్",
  "lg.users":"30 వినియోగదారులు, ఒక్కొక్కరికి 2 Mb/s కావాలి",
  "lg.formula":"సమయం = జాప్యం + పరిమాణం ÷ (ఒక్కొక్కరి బ్యాండ్‌విడ్త్)",
  "lg.tip":"ఒకే లంకెపై ఎక్కువ మంది → పొడవైన వరుసలు",
  "t1.lag":"30 విద్యార్థులు {B} Mb/s లంకెను పంచుకుంటారు: భారం {l} %, కాబట్టి ఒక్కొక్కరికి సుమారు {s} Mb/s. {S} MB ఫైల్‌కు {t} s, పాకెట్లు రౌటర్ వరుసలో {q} వేచి ఉంటాయి.",
  "t2.lag":"జాప్యం అంటే దత్తాంశం రావడం మొదలయ్యే ముందు ఆలస్యం; బ్యాండ్‌విడ్త్ అది ఎంత వేగంగా ప్రవహిస్తుందో. భారం 100 % కి చేరితే వరుసలు పెరిగి ఆలస్యం బాగా పెరుగుతుంది, బ్యాండ్‌విడ్త్ పెద్దగా కనిపించినా.",
  "t2.jam":"డిమాండ్ లంకె బ్యాండ్‌విడ్త్‌కు సమానం లేదా ఎక్కువ: నెట్‌వర్క్ రద్దీగా ఉంది. పాకెట్లు వరుసలో వేచి, కొన్ని పోయి మళ్లీ పంపబడతాయి, అన్నీ నెమ్మదిగా అనిపిస్తాయి.",
  "t3.lag":"అడుగు: డౌన్‌లోడ్‌లు బాగున్నా ఎక్కువ జాప్యంతో వీడియో కాల్ ఎందుకు బాగుండదు? (ప్రతి మాటా ఆలస్యం కోసం వేచి ఉంటుంది.)",
  "t4.lag":"నెట్‌వర్క్ పనితీరు బ్యాండ్‌విడ్త్, జాప్యం, భారం, నిర్మాణంపై ఆధారపడుతుంది: నేరుగా దారి లేదా రెండో లంకె ఆలస్యం తగ్గించి భారం పంచుతుంది.",
  "q1.lag":"బోర్డుపై: 30 మంది {B} Mb/s లంకె పంచుకుంటారు, జాప్యం 40 ms. ఒకరికి {S} MB డౌన్‌లోడ్‌కు ఎంత సమయం?",
  "s1.lag":"నెట్‌వర్క్ భారం {l} %",
  "q2.lag":"{B} Mb/s లంకెపై 30 మంది తలా 2 Mb/s కోరుతున్నారు. భారం ఎంత, లంకె రద్దీగా ఉందా?",
  "a2.jam":"భారం {l} %: రద్దీ",
  "a2.ok":"భారం {l} %: రద్దీ లేదు",
  "q3.lag":"మధ్యాహ్న భోజన సమయంలో పాఠశాల ఆలస్యం తగ్గించే రెండు మార్గాలు చెప్పు.",
  "s3.lag":"బ్యాండ్‌విడ్త్ పెంచు లేదా భారం తగ్గించు",
  "s3b.lag":"లేదా దారి కుదించు (తక్కువ జాప్యం)",
  "a3.lag":"వేగవంతమైన లంకె, పెద్ద డౌన్‌లోడ్‌లపై పరిమితి, లేదా దగ్గరి సర్వర్"
 },
 ta:{
  "sw.lag1":"30 மாணவர்கள் {B} Mb/s (மெகாபிட் ஒரு விநாடிக்கு: ஒவ்வொரு விநாடியும் எவ்வளவு தரவைச் சுமக்கும்) கொண்ட ஒரே பள்ளி வைஃபை இணைப்பைப் பகிர்கின்றனர். ஒவ்வொருவருக்கும் 2 Mb/s தேவை.","sw.lag2":"<b>அலைக்கற்றை</b> என்பது ஒவ்வொரு விநாடியும் எவ்வளவு தரவு பாய்கிறது என்பது, சாலையின் அகலம் போல. <b>காலதாமதம்</b> என்பது தரவு வருவதற்கு முன் காத்திருக்கும் நேரம். பலர் ஒரே சாலையைப் பகிர்ந்தால் வரிசைகள் உருவாகும்.","sw.lag3":"அவர்களுக்கு மொத்தம் 30 × 2 = 60 Mb/s வேண்டும், அது இணைப்பின் {load}%. ஒவ்வொருவருக்கும் {B} ÷ 30 = {share} Mb/s கிடைக்கிறது.","sw.lagOk":"பொதிகள் வரிசையில் சுமார் <b>{q} ms</b> (விநாடியின் ஆயிரத்தில் ஒரு பங்கு) காத்திருக்கின்றன. {S} MB கோப்புக்குச் சுமார் <b>{t} s</b> ஆகும்.","sw.lagJam":"இணைப்பால் எல்லாவற்றையும் சுமக்க முடியாது: அது <b>நெரிசலில்</b> உள்ளது. பொதிகள் வரிசையில் நிற்கின்றன, சில தொலைந்து மீண்டும் அனுப்பப்படுகின்றன, எனவே எல்லாம் மெதுவாகத் தெரிகிறது. {S} MB கோப்புக்குச் சுமார் {t} s ஆகும்.","sw.lagTry":"முயன்று பாருங்கள்: அலைக்கற்றை நகர்த்தியை உயர்த்தி, சுமை குறைவதையும் வரிசைத் தாமதம் சுருங்குவதையும் பாருங்கள்.","sw.ex.photo":"நீங்கள் {B} Mb/s (மெகாபிட் ஒரு விநாடிக்கு: ஒவ்வொரு விநாடியும் எவ்வளவு தரவைச் சுமக்கிறது) இணைப்பு வழியே நண்பருக்கு {S} MB (மெகாபைட்) புகைப்படம் அனுப்புகிறீர்கள்.","sw.ex.video":"{S} MB (மெகாபைட்) காணொளிப் பாடம் {B} Mb/s (மெகாபிட் ஒரு விநாடிக்கு: ஒவ்வொரு விநாடியும் எவ்வளவு தரவைச் சுமக்கிறது) இணைப்பு வழியே வகுப்புக்கு ஒளிபரப்பாகிறது.","sw.ex.route":"{S} MB (மெகாபைட்) கோப்பு {B} Mb/s (மெகாபிட் ஒரு விநாடிக்கு: ஒவ்வொரு விநாடியும் எவ்வளவு தரவைச் சுமக்கிறது) வலையமைப்பில் பயணிக்கிறது, ஆனால் ஓர் இணைப்பு உடைந்துள்ளது.","sw.ex.web":"நீங்கள் {B} Mb/s (மெகாபிட் ஒரு விநாடிக்கு: ஒவ்வொரு விநாடியும் எவ்வளவு தரவைச் சுமக்கிறது) இணைப்பு வழியே {S} MB (மெகாபைட்) இணையப் பக்கத்தைத் திறக்கிறீர்கள்.","sw.packets":"தரவு சிறு <b>பொதிகளாக</b> வெட்டப்படுகிறது. ஒவ்வொன்றிலும் முகவரிகளும் ஓர் எண்ணும் உள்ளன; அது திசைவியிலிருந்து திசைவிக்கு (பொதிகளை முன்னே அனுப்பும் பெட்டிகள்) தாவுகிறது, இறுதியில் மீண்டும் வரிசைப்படுத்தப்படுகிறது.","sw.bytes":"கோப்பு அளவுகள் பைட்டுகளில், வேகங்கள் பிட்களில், 1 பைட் = 8 பிட். எனவே {S} MB = 8 × {S} = {bits} மெகாபிட். நேரம் = {bits} ÷ {B} = <b>{t} s</b> (விநாடி).","sw.end.photo":"புகைப்படம் சுமார் {n} பொதிகளாகப் பயணிக்கிறது. அவை வரிசை மாறி வரலாம்; கைபேசி அவற்றை மீண்டும் இணைக்கிறது.","sw.end.video":"சுமார் {n} பொதிகள் இன்னும் வந்துகொண்டிருக்கும்போதே காணொளி ஓடுகிறது. இணைப்பு மிக மெதுவாக இருந்தால் அது நின்று ஏற்றுகிறது.","sw.end.route":"திசைவிகள் உடைந்த இணைப்பைக் கவனித்து, சுமார் {n} பொதிகளை வேறு வழியில் அனுப்புகின்றன.","sw.end.web":"முதலில் பெயர் எண் முகவரியாக (DNS) மாற்றப்படுகிறது, பிறகு பக்கம் சுமார் {n} பொதிகளில் வருகிறது.","sw.try":"முயன்று பாருங்கள்: அலைக்கற்றை நகர்த்தியை உயர்த்தி, \"t = 8 × S ÷ B\" இல் அனுப்பும் நேரம் குறைவதைப் பாருங்கள்.",
  "name":"வலையமைப்புகளும் இணையமும்: பொதிகள், வழிச்செலுத்தல், நெறிமுறைகள்",
  "fsub":"t = நேரம் (s), S = கோப்பு அளவு (MB), B = அலைக்கற்றை (Mb/s); 1 பைட் = 8 பிட்கள்; தரவு சுமார் 1500 பைட் பொதிகளில் பயணிக்கிறது",
  "idea":"இணையம் என்பது வலையமைப்புகளின் வலையமைப்பு. ஒரு கோப்பு சிறு பொதிகளாக வெட்டப்படுகிறது; ஒவ்வொரு பொதியும் முகவரிகளையும் ஒரு எண்ணையும் சுமந்து, காலியான வழியில் திசைவியிலிருந்து திசைவிக்குச் செல்கிறது; பெறுநர் பொதிகளை மீண்டும் வரிசைப்படுத்துகிறார். நெறிமுறைகள் எனப்படும் பொது விதிகள் ஒவ்வொரு கருவியும் மற்றதைப் புரிந்துகொள்ள உதவுகின்றன.",
  "p.S":"கோப்பு அளவு S","p.B":"அலைக்கற்றை B",
  "ex.photo":"📷 நண்பருக்குப் புகைப்படம் அனுப்புதல்","ex.video":"📺 வகுப்புக்குக் காணொளிப் பாடம் ஒளிபரப்பு","ex.route":"🗺️ ஓர் இணைப்பு உடைந்தது: பொதிகள் வேறு வழி தேடுகின்றன","ex.web":"🌐 இணையதளம் திறத்தல்",
  "v.bits":"மெகாபிட்களில் அளவு (× 8)","v.t":"அனுப்பும் நேரம்","v.n":"பொதிகள் (ஒவ்வொன்றும் சுமார் 1500 பைட்)",
  "t1":"{S} MB = {b} மெகாபிட்கள். {B} Mb/s இல் அனுப்ப சுமார் {t} s ஆகும்.",
  "t2":"கோப்பு சுமார் {n} பொதிகளாக வெட்டப்படுகிறது. ஒவ்வொன்றும் அனுப்புநர், பெறுநர் முகவரிகளையும் ஓர் எண்ணையும் சுமக்கிறது — தனித்தனியாகப் பயணித்து மீண்டும் வரிசையில் சேர.",
  "t3.photo":"பொதிகள் 1 முதல் 6 வெவ்வேறு வழிகளில் சென்று வரிசை மாறி வரலாம்; டிசிபி அவற்றுக்கு எண் தருகிறது, தொலைந்ததை மீண்டும் கேட்கிறது, கைபேசி புகைப்படத்தை மீண்டும் உருவாக்குகிறது.",
  "t3.video":"ஒளிபரப்பில் பொதிகள் வந்துகொண்டிருக்கும்போதே காணொளி ஓடுகிறது: அலைக்கற்றை காணொளியின் பிட் வீதத்தை விட வேகமாக இருக்க வேண்டும், இல்லையெனில் படம் நின்று ஏற்றப்படும்.",
  "t3.route":"உடைந்த இணைப்பு தானாகத் தவிர்க்கப்படுகிறது: திசைவிகள் இயங்கும் வழிகள் பற்றிய தகவலைப் பகிர்கின்றன. பல இணைப்புகள் கொண்ட வலை ஒன்று உடைந்தாலும் இயங்கும்; நட்சத்திர அமைப்பு தன் மையத்தைச் சார்ந்தது.",
  "t3.web":"முகவரியைத் தட்டச்சு செய்தால், டிஎன்எஸ் (இணையத்தின் முகவரிப் புத்தகம்) பெயரை ஐபி முகவரியாக மாற்றுகிறது; பிறகு உலாவி எச்டிடிபி கோரிக்கை அனுப்ப, சேவையகம் பக்கத்தைப் பொதிகளில் அனுப்புகிறது.",
  "t4.photo":"கேளுங்கள்: முழுப் புகைப்படத்தையும் ஒரே பெரிய துண்டாக ஏன் அனுப்புவதில்லை? (ஒரு பிட் தொலைந்தால் எல்லாவற்றையும் மீண்டும் அனுப்ப வேண்டும்; பெரிய துண்டு மற்றவர்களுக்கு வழியை அடைக்கும்.)",
  "t4.video":"கேளுங்கள்: காணொளி அழைப்பு நிற்காமல் மங்கலாவது ஏன்? (தரத்தைக் குறைத்து நொடிக்குக் குறைந்த பிட்கள் போதுமாறு செய்கிறது.)",
  "t4.route":"கேளுங்கள்: 5 திசைவிகளின் முழு வலைக்கு எத்தனை இணைப்புகள்? (5 × 4 ÷ 2 = 10.) நம்பகத்தன்மைக்கும் செலவுக்கும் இடையிலான சமநிலை என்ன?",
  "t4.web":"கேளுங்கள்: பூட்டுக் குறியும் 'எச்டிடிபிஎஸ்' உம் எதைக் குறிக்கின்றன? (பொதிகள் மறைகுறியாக்கப்பட்டுள்ளன, வலையமைப்பில் மற்றவர்கள் படிக்க முடியாது.)",
  "t5":"அலைக்கற்றை என்பது இணைப்பு நொடிக்கு எத்தனை பிட்கள் சுமக்கும் என்பது; தாமதம் என்பது ஒரு பிட் வந்துசேர ஆகும் நேரம். வேகப் பதிவிறக்கத்துக்கு அலைக்கற்றை, சீரான இணைய விளையாட்டுக்குக் குறைந்த தாமதம் தேவை.",
  "q1":"பலகையில்: {S} MB கோப்பு {B} Mb/s இணைப்பில் அனுப்பப்படுகிறது. எவ்வளவு நேரம் ஆகும், சுமார் எத்தனை 1500-பைட் பொதிகள் தேவை?",
  "s1a":"பைட்டுகளைப் பிட்களாக மாற்று: {S} MB × 8 = {b} Mb",
  "s1c":"பொதிகள் = {S} MB ÷ 1500 பைட் ≈ {n}",
  "a1":"சுமார் {t} s; சுமார் {n} பொதிகள்",
  "q2":"{k} MB கோப்பு, ஒவ்வொன்றும் 1500 பைட் தரவு சுமக்கும் பொதிகளாக வெட்டப்படுகிறது. எத்தனை பொதிகள்?",
  "a2":"{n} பொதிகள்",
  "q3":"ஒரு பள்ளி {n} கணினிகளை இணைக்கிறது. நட்சத்திர அமைப்பு ஒவ்வொன்றையும் ஒரு மைய இணைப்பியுடன் இணைக்கிறது; முழு வலை ஒவ்வொரு இணையையும் இணைக்கிறது. ஒவ்வொன்றுக்கும் எத்தனை இணைப்புகள்?",
  "s3a":"நட்சத்திரம்: ஒவ்வொரு கணினியிலிருந்தும் மையத்துக்கு ஓர் இணைப்பு = இணைப்பி தனியாக இருந்தால் {n} இணைப்புகள் (ஒரு கணினியே மையமானால் {s}). வலை: ஒவ்வொரு இணையும்:",
  "a3":"நட்சத்திரம்: {n} இணைப்புகள் (மையத்தில் இணைப்பி); வலை: {m} இணைப்புகள்",
  "q4":"{S} MB விளையாட்டுப் புதுப்பிப்பு {a} Mb/s அல்லது {b} Mb/s இல் பதிவிறங்குகிறது. வேகமான இணைப்பு எத்தனை நொடிகள் மிச்சப்படுத்தும்?",
  "a4":"{d} s மிச்சம்",
  "q5":"ஒளியிழையில் சமிக்ஞை நொடிக்குச் சுமார் 200 000 km பயணிக்கிறது. சேவையகம் {d} km தொலைவில் உள்ளது. செய்தி சென்று திரும்ப எவ்வளவு நேரம்?",
  "s5a":"சென்று திரும்புதல் = {d} km",
  "a5":"சுமார் {ms} ms (திசைவிகளுக்குள் ஆகும் நேரம் கூடுதல்)",
  "q6":"ஒரு செய்தியின் நான்கு பொதிகள் {o} வரிசையில் வந்தன. பெறுநர் செய்தியை எப்படி மீண்டும் உருவாக்குவார்?",
  "s6a":"ஒவ்வொரு பொதியிலும் வரிசை எண் உண்டு (டிசிபி); எண்ணின்படி அடுக்கு:",
  "a6":"எண்களைக் கொண்டு 1, 2, 3, 4 வரிசையில் வை; காணாமல் போன பொதியை மீண்டும் கேள்",
  "c.you":"நீங்கள்","c.friend":"நண்பர்","c.r":"திசைவி","c.dns":"முகவரிப் புத்தகம் (டிஎன்எஸ்)","c.server":"சேவையகம்","c.class":"வகுப்பறை","c.broken":"இணைப்பு உடைந்தது",
  "c.arrived":"இந்த வரிசையில் வந்தன:","c.order":"வரிசைப்படுத்தப்பட்டது ✔","c.packets":"பொதிகள் ≈ {n}","c.dl":"பெறப்பட்டது",
  "c.p1":"படத்தைப் பொதிகளாக வெட்டு","c.p2":"முகவரி, எண் சேர்","c.p3":"திசைவிகள் கடத்துகின்றன","c.p4":"வரிசையில் மீண்டும் சேர்",
  "c.v1":"சேவையகம் பொதிகளை அனுப்புகிறது","c.v2":"வரும்போதே இயக்கு","c.v3":"பிட் வீதம் < அலைக்கற்றை","c.v4":"இல்லையெனில்: ஏற்றுகிறது…",
  "c.r1":"ஓர் இணைப்பு உடைகிறது","c.r2":"திசைவிகள் கவனிக்கின்றன","c.r3":"வேறு வழி தேர்கின்றன","c.r4":"பொதிகள் வந்துசேர்கின்றன",
  "c.w1":"பெயர் → டிஎன்எஸ் → ஐபி முகவரி","c.w2":"சேவையகத்துக்கு எச்டிடிபி கோரிக்கை","c.w3":"சேவையகம் பொதிகளில் பதில்","c.w4":"உலாவி பக்கத்தைக் காட்டுகிறது",
  "ex.lag":"⏱️ பள்ளி வைஃபையில் தாமதம்: காலதாமதமும் சுமையும்",
  "lg.load":"வலையமைப்புச் சுமை",
  "lg.share":"ஒருவருக்கான அலைவரிசை",
  "lg.delay":"வரிசைக் காத்திருப்பு",
  "lg.jam":"நெரிசல்",
  "lg.router":"பள்ளி வழிச்செலுத்தி",
  "lg.users":"30 பயனர்கள், ஒவ்வொருவருக்கும் 2 Mb/s",
  "lg.formula":"நேரம் = காலதாமதம் + அளவு ÷ (ஒருவருக்கான அலைவரிசை)",
  "lg.tip":"ஒரே இணைப்பில் அதிகப் பயனர்கள் → நீண்ட வரிசைகள்",
  "t1.lag":"30 மாணவர்கள் {B} Mb/s இணைப்பைப் பகிர்கின்றனர்: சுமை {l} %, எனவே ஒவ்வொருவருக்கும் சுமார் {s} Mb/s. {S} MB கோப்புக்கு {t} s, பொதிகள் வழிச்செலுத்தி வரிசையில் {q} காத்திருக்கும்.",
  "t2.lag":"காலதாமதம் என்பது தரவு வரத் தொடங்கும் முன் உள்ள தாமதம்; அலைவரிசை அது எவ்வளவு வேகமாகப் பாயும் என்பது. சுமை 100 % ஐ நெருங்கினால் வரிசைகள் வளர்ந்து தாமதம் மிகக் கூடும், அலைவரிசை பெரிதாகத் தோன்றினாலும்.",
  "t2.jam":"தேவை இணைப்பின் அலைவரிசைக்குச் சமம் அல்லது அதிகம்: வலையமைப்பில் நெரிசல். பொதிகள் வரிசையில் நிற்கும், சில இழந்து மீண்டும் அனுப்பப்படும், எல்லாம் மெதுவாகத் தோன்றும்.",
  "t3.lag":"கேள்: பதிவிறக்கம் சரியாக இருந்தாலும் அதிகக் காலதாமதத்தில் காணொளி அழைப்பு ஏன் மோசம்? (ஒவ்வொரு சொல்லும் தாமதத்துக்குக் காத்திருக்கும்.)",
  "t4.lag":"வலையமைப்புச் செயல்திறன் அலைவரிசை, காலதாமதம், சுமை, அமைப்பு ஆகியவற்றைச் சார்ந்தது: நேரடிப் பாதை அல்லது இரண்டாம் இணைப்பு தாமதத்தைக் குறைத்துச் சுமையைப் பகிரும்.",
  "q1.lag":"பலகையில்: 30 பயனர்கள் {B} Mb/s இணைப்பைப் பகிர்கின்றனர், காலதாமதம் 40 ms. ஒருவர் {S} MB பதிவிறக்க எவ்வளவு நேரம்?",
  "s1.lag":"வலையமைப்புச் சுமை {l} %",
  "q2.lag":"{B} Mb/s இணைப்பில் 30 பயனர்கள் தலா 2 Mb/s கேட்கின்றனர். சுமை என்ன, நெரிசலா?",
  "a2.jam":"சுமை {l} %: நெரிசல்",
  "a2.ok":"சுமை {l} %: நெரிசல் இல்லை",
  "q3.lag":"மதிய உணவு நேரத்தில் பள்ளி தாமதத்தைக் குறைக்க இரு வழிகள் சொல்.",
  "s3.lag":"அலைவரிசையைக் கூட்டு அல்லது சுமையைக் குறை",
  "s3b.lag":"அல்லது பாதையைச் சுருக்கு (குறைந்த காலதாமதம்)",
  "a3.lag":"வேகமான இணைப்பு, பெரிய பதிவிறக்கங்களுக்கு வரம்பு, அல்லது அருகிலுள்ள சேவையகம்"
 },
 kn:{
  "sw.lag1":"30 ವಿದ್ಯಾರ್ಥಿಗಳು {B} Mb/s (ಮೆಗಾಬಿಟ್ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ದತ್ತಾಂಶ ಹೊರಬಲ್ಲದು) ಇರುವ ಒಂದೇ ಶಾಲಾ ವೈ-ಫೈ ಕೊಂಡಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ. ಪ್ರತಿಯೊಬ್ಬರಿಗೆ 2 Mb/s ಬೇಕು.","sw.lag2":"<b>ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್</b> ಎಂದರೆ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ದತ್ತಾಂಶ ಹರಿಯುತ್ತದೆ, ರಸ್ತೆಯ ಅಗಲದಂತೆ. <b>ವಿಳಂಬ</b> ಎಂದರೆ ದತ್ತಾಂಶ ಬರುವ ಮುನ್ನ ಕಾಯುವ ಸಮಯ. ತುಂಬಾ ಜನ ಒಂದೇ ರಸ್ತೆ ಹಂಚಿಕೊಂಡರೆ ಸರತಿಗಳು ಉಂಟಾಗುತ್ತವೆ.","sw.lag3":"ಅವರಿಗೆ ಒಟ್ಟು 30 × 2 = 60 Mb/s ಬೇಕು, ಅದು ಕೊಂಡಿಯ {load}%. ಪ್ರತಿಯೊಬ್ಬರಿಗೆ {B} ÷ 30 = {share} Mb/s ಸಿಗುತ್ತದೆ.","sw.lagOk":"ಪ್ಯಾಕೆಟ್‌ಗಳು ಸರತಿಯಲ್ಲಿ ಸುಮಾರು <b>{q} ms</b> (ಸೆಕೆಂಡಿನ ಸಾವಿರದ ಒಂದು ಭಾಗ) ಕಾಯುತ್ತವೆ. {S} MB ಕಡತಕ್ಕೆ ಸುಮಾರು <b>{t} s</b> ಬೇಕು.","sw.lagJam":"ಕೊಂಡಿ ಎಲ್ಲವನ್ನೂ ಹೊರಲಾರದು: ಅದು <b>ಜಾಮ್</b> ಆಗಿದೆ. ಪ್ಯಾಕೆಟ್‌ಗಳು ಸರತಿ ನಿಲ್ಲುತ್ತವೆ, ಕೆಲವು ಕಳೆದುಹೋಗಿ ಮತ್ತೆ ಕಳಿಸಲ್ಪಡುತ್ತವೆ, ಆದ್ದರಿಂದ ಎಲ್ಲವೂ ನಿಧಾನವೆನಿಸುತ್ತದೆ. {S} MB ಕಡತಕ್ಕೆ ಸುಮಾರು {t} s ಬೇಕು.","sw.lagTry":"ಪ್ರಯತ್ನಿಸಿ: ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ಸ್ಲೈಡರ್ ಏರಿಸಿ ಹೊರೆ ಇಳಿಯುವುದನ್ನು ಮತ್ತು ಸರತಿಯ ತಡ ಕುಗ್ಗುವುದನ್ನು ನೋಡಿ.","sw.ex.photo":"ನೀವು {B} Mb/s (ಮೆಗಾಬಿಟ್ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ದತ್ತಾಂಶ ಹೊರುತ್ತದೆ) ಕೊಂಡಿಯ ಮೂಲಕ ಸ್ನೇಹಿತನಿಗೆ {S} MB (ಮೆಗಾಬೈಟ್) ಫೋಟೋ ಕಳಿಸುತ್ತೀರಿ.","sw.ex.video":"{S} MB (ಮೆಗಾಬೈಟ್) ವೀಡಿಯೊ ಪಾಠ {B} Mb/s (ಮೆಗಾಬಿಟ್ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ದತ್ತಾಂಶ ಹೊರುತ್ತದೆ) ಕೊಂಡಿಯ ಮೂಲಕ ತರಗತಿಗೆ ಪ್ರಸಾರವಾಗುತ್ತದೆ.","sw.ex.route":"{S} MB (ಮೆಗಾಬೈಟ್) ಕಡತ {B} Mb/s (ಮೆಗಾಬಿಟ್ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ದತ್ತಾಂಶ ಹೊರುತ್ತದೆ) ಜಾಲದಲ್ಲಿ ಪ್ರಯಾಣಿಸುತ್ತದೆ, ಆದರೆ ಒಂದು ಕೊಂಡಿ ಮುರಿದಿದೆ.","sw.ex.web":"ನೀವು {B} Mb/s (ಮೆಗಾಬಿಟ್ ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ: ಪ್ರತಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ದತ್ತಾಂಶ ಹೊರುತ್ತದೆ) ಕೊಂಡಿಯ ಮೂಲಕ {S} MB (ಮೆಗಾಬೈಟ್) ವೆಬ್ ಪುಟ ತೆರೆಯುತ್ತೀರಿ.","sw.packets":"ದತ್ತಾಂಶವನ್ನು ಸಣ್ಣ <b>ಪ್ಯಾಕೆಟ್‌ಗಳಾಗಿ</b> ಕತ್ತರಿಸಲಾಗುತ್ತದೆ. ಪ್ರತಿಯೊಂದಕ್ಕೂ ವಿಳಾಸಗಳು ಮತ್ತು ಒಂದು ಸಂಖ್ಯೆ ಇರುತ್ತದೆ, ಅದು ರೌಟರ್‌ನಿಂದ ರೌಟರ್‌ಗೆ (ಪ್ಯಾಕೆಟ್‌ಗಳನ್ನು ಮುಂದೆ ಸಾಗಿಸುವ ಪೆಟ್ಟಿಗೆಗಳು) ಜಿಗಿಯುತ್ತದೆ, ಕೊನೆಯಲ್ಲಿ ಮತ್ತೆ ಕ್ರಮವಾಗಿ ಜೋಡಿಸಲ್ಪಡುತ್ತದೆ.","sw.bytes":"ಕಡತದ ಗಾತ್ರ ಬೈಟ್‌ಗಳಲ್ಲಿ, ವೇಗ ಬಿಟ್‌ಗಳಲ್ಲಿ, ಮತ್ತು 1 ಬೈಟ್ = 8 ಬಿಟ್. ಆದ್ದರಿಂದ {S} MB = 8 × {S} = {bits} ಮೆಗಾಬಿಟ್. ಸಮಯ = {bits} ÷ {B} = <b>{t} s</b> (ಸೆಕೆಂಡು).","sw.end.photo":"ಫೋಟೋ ಸುಮಾರು {n} ಪ್ಯಾಕೆಟ್‌ಗಳಾಗಿ ಪ್ರಯಾಣಿಸುತ್ತದೆ. ಅವು ಕ್ರಮ ತಪ್ಪಿ ಬರಬಹುದು; ಫೋನ್ ಅವನ್ನು ಮತ್ತೆ ಜೋಡಿಸುತ್ತದೆ.","sw.end.video":"ಸುಮಾರು {n} ಪ್ಯಾಕೆಟ್‌ಗಳು ಇನ್ನೂ ಬರುತ್ತಿರುವಾಗಲೇ ವೀಡಿಯೊ ಓಡುತ್ತದೆ. ಕೊಂಡಿ ತುಂಬಾ ನಿಧಾನವಾಗಿದ್ದರೆ ಅದು ನಿಂತು ಲೋಡ್ ಆಗುತ್ತದೆ.","sw.end.route":"ರೌಟರ್‌ಗಳು ಮುರಿದ ಕೊಂಡಿಯನ್ನು ಗಮನಿಸಿ ಸುಮಾರು {n} ಪ್ಯಾಕೆಟ್‌ಗಳನ್ನು ಬೇರೆ ದಾರಿಯಲ್ಲಿ ಕಳಿಸುತ್ತವೆ.","sw.end.web":"ಮೊದಲು ಹೆಸರನ್ನು ಸಂಖ್ಯೆಯ ವಿಳಾಸವಾಗಿ (DNS) ಬದಲಿಸಲಾಗುತ್ತದೆ, ನಂತರ ಪುಟ ಸುಮಾರು {n} ಪ್ಯಾಕೆಟ್‌ಗಳಲ್ಲಿ ಬರುತ್ತದೆ.","sw.try":"ಪ್ರಯತ್ನಿಸಿ: ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ಸ್ಲೈಡರ್ ಏರಿಸಿ \"t = 8 × S ÷ B\" ನಲ್ಲಿ ಕಳಿಸುವ ಸಮಯ ಇಳಿಯುವುದನ್ನು ನೋಡಿ.",
  "name":"ಜಾಲಗಳು ಮತ್ತು ಇಂಟರ್ನೆಟ್: ಪ್ಯಾಕೆಟ್‌ಗಳು, ಮಾರ್ಗನಿರ್ಧಾರ, ಶಿಷ್ಟಾಚಾರಗಳು",
  "fsub":"t = ಸಮಯ (s), S = ಕಡತದ ಗಾತ್ರ (MB), B = ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ (Mb/s); 1 ಬೈಟ್ = 8 ಬಿಟ್; ದತ್ತಾಂಶ ಸುಮಾರು 1500 ಬೈಟ್‌ನ ಪ್ಯಾಕೆಟ್‌ಗಳಲ್ಲಿ ಚಲಿಸುತ್ತದೆ",
  "idea":"ಇಂಟರ್ನೆಟ್ ಎಂದರೆ ಜಾಲಗಳ ಜಾಲ. ಕಡತವನ್ನು ಸಣ್ಣ ಪ್ಯಾಕೆಟ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗುತ್ತದೆ; ಪ್ರತಿ ಪ್ಯಾಕೆಟ್ ವಿಳಾಸಗಳು ಮತ್ತು ಒಂದು ಸಂಖ್ಯೆ ಹೊತ್ತು, ಖಾಲಿ ದಾರಿಯಲ್ಲಿ ರೌಟರ್‌ನಿಂದ ರೌಟರ್‌ಗೆ ಹೋಗುತ್ತದೆ; ಸ್ವೀಕರಿಸುವವರು ಪ್ಯಾಕೆಟ್‌ಗಳನ್ನು ಮತ್ತೆ ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸುತ್ತಾರೆ. ಶಿಷ್ಟಾಚಾರಗಳು ಎಂಬ ಸಾಮಾನ್ಯ ನಿಯಮಗಳು ಪ್ರತಿ ಸಾಧನವೂ ಇನ್ನೊಂದನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವಂತೆ ಮಾಡುತ್ತವೆ.",
  "p.S":"ಕಡತದ ಗಾತ್ರ S","p.B":"ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ B",
  "ex.photo":"📷 ಸ್ನೇಹಿತನಿಗೆ ಫೋಟೋ ಕಳಿಸುವುದು","ex.video":"📺 ತರಗತಿಗೆ ವೀಡಿಯೊ ಪಾಠ ಪ್ರಸಾರ","ex.route":"🗺️ ಒಂದು ಕೊಂಡಿ ಮುರಿಯಿತು: ಪ್ಯಾಕೆಟ್‌ಗಳು ಬೇರೆ ದಾರಿ ಹುಡುಕುತ್ತವೆ","ex.web":"🌐 ಜಾಲತಾಣ ತೆರೆಯುವುದು",
  "v.bits":"ಮೆಗಾಬಿಟ್‌ನಲ್ಲಿ ಗಾತ್ರ (× 8)","v.t":"ಕಳಿಸುವ ಸಮಯ","v.n":"ಪ್ಯಾಕೆಟ್‌ಗಳು (ಪ್ರತಿಯೊಂದೂ ಸುಮಾರು 1500 ಬೈಟ್)",
  "t1":"{S} MB = {b} ಮೆಗಾಬಿಟ್. {B} Mb/s ನಲ್ಲಿ ಕಳಿಸಲು ಸುಮಾರು {t} s ಬೇಕು.",
  "t2":"ಕಡತ ಸುಮಾರು {n} ಪ್ಯಾಕೆಟ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಲ್ಪಡುತ್ತದೆ. ಪ್ರತಿಯೊಂದೂ ಕಳಿಸುವವರ, ಸ್ವೀಕರಿಸುವವರ ವಿಳಾಸ ಮತ್ತು ಒಂದು ಸಂಖ್ಯೆ ಹೊತ್ತಿರುತ್ತದೆ — ಬೇರೆ ಬೇರೆಯಾಗಿ ಚಲಿಸಿ ಮತ್ತೆ ಕ್ರಮದಲ್ಲಿ ಸೇರಲು.",
  "t3.photo":"ಪ್ಯಾಕೆಟ್ 1 ರಿಂದ 6 ಬೇರೆ ಬೇರೆ ದಾರಿಯಲ್ಲಿ ಹೋಗಿ ಕ್ರಮ ತಪ್ಪಿ ಬರಬಹುದು; ಟಿಸಿಪಿ ಅವುಗಳಿಗೆ ಸಂಖ್ಯೆ ಕೊಡುತ್ತದೆ, ಕಳೆದುಹೋದದ್ದನ್ನು ಮತ್ತೆ ಕೇಳುತ್ತದೆ, ಫೋನ್ ಫೋಟೋವನ್ನು ಮತ್ತೆ ರಚಿಸುತ್ತದೆ.",
  "t3.video":"ಪ್ರಸಾರದಲ್ಲಿ ಪ್ಯಾಕೆಟ್‌ಗಳು ಬರುತ್ತಿರುವಾಗಲೇ ವೀಡಿಯೊ ಓಡುತ್ತದೆ: ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ವೀಡಿಯೊದ ಬಿಟ್ ದರಕ್ಕಿಂತ ವೇಗವಾಗಿರಬೇಕು, ಇಲ್ಲದಿದ್ದರೆ ಚಿತ್ರ ನಿಂತು ಲೋಡ್ ಆಗುತ್ತದೆ.",
  "t3.route":"ಮುರಿದ ಕೊಂಡಿಯನ್ನು ತಾನಾಗಿ ತಪ್ಪಿಸಲಾಗುತ್ತದೆ: ರೌಟರ್‌ಗಳು ಕೆಲಸ ಮಾಡುವ ದಾರಿಗಳ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳುತ್ತವೆ. ಅನೇಕ ಕೊಂಡಿಗಳ ಬಲೆ ಒಂದು ಮುರಿದರೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ; ನಕ್ಷತ್ರ ಜಾಲ ತನ್ನ ಕೇಂದ್ರವನ್ನು ಅವಲಂಬಿಸಿದೆ.",
  "t3.web":"ವಿಳಾಸ ಬರೆದಾಗ ಡಿಎನ್‌ಎಸ್ (ಇಂಟರ್ನೆಟ್‌ನ ವಿಳಾಸ ಪುಸ್ತಕ) ಹೆಸರನ್ನು ಐಪಿ ವಿಳಾಸವಾಗಿ ಬದಲಿಸುತ್ತದೆ; ನಂತರ ಬ್ರೌಸರ್ ಎಚ್‌ಟಿಟಿಪಿ ವಿನಂತಿ ಕಳಿಸುತ್ತದೆ, ಸರ್ವರ್ ಪುಟವನ್ನು ಪ್ಯಾಕೆಟ್‌ಗಳಲ್ಲಿ ಕಳಿಸುತ್ತದೆ.",
  "t4.photo":"ಕೇಳಿ: ಇಡೀ ಫೋಟೋವನ್ನು ಒಂದೇ ದೊಡ್ಡ ತುಂಡಾಗಿ ಏಕೆ ಕಳಿಸುವುದಿಲ್ಲ? (ಒಂದು ಬಿಟ್ ಕಳೆದರೆ ಎಲ್ಲವನ್ನೂ ಮತ್ತೆ ಕಳಿಸಬೇಕು; ದೊಡ್ಡ ತುಂಡು ಉಳಿದವರಿಗೆ ದಾರಿ ಮುಚ್ಚುತ್ತದೆ.)",
  "t4.video":"ಕೇಳಿ: ವೀಡಿಯೊ ಕರೆ ನಿಲ್ಲುವ ಬದಲು ಮಸುಕಾಗುವುದು ಏಕೆ? (ಗುಣಮಟ್ಟ ಇಳಿಸಿ ಸೆಕೆಂಡಿಗೆ ಕಡಿಮೆ ಬಿಟ್ ಸಾಕಾಗುವಂತೆ ಮಾಡುತ್ತದೆ.)",
  "t4.route":"ಕೇಳಿ: 5 ರೌಟರ್‌ಗಳ ಪೂರ್ಣ ಬಲೆಗೆ ಎಷ್ಟು ಕೊಂಡಿಗಳು? (5 × 4 ÷ 2 = 10.) ವಿಶ್ವಾಸಾರ್ಹತೆ ಮತ್ತು ವೆಚ್ಚದ ನಡುವಿನ ಸಮತೋಲನ ಏನು?",
  "t4.web":"ಕೇಳಿ: ಬೀಗದ ಚಿಹ್ನೆ ಮತ್ತು 'ಎಚ್‌ಟಿಟಿಪಿಎಸ್' ಎಂದರೇನು? (ಪ್ಯಾಕೆಟ್‌ಗಳು ಗೂಢಲಿಪಿಯಲ್ಲಿವೆ, ಜಾಲದಲ್ಲಿ ಇತರರು ಓದಲಾರರು.)",
  "t5":"ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ಎಂದರೆ ಕೊಂಡಿ ಸೆಕೆಂಡಿಗೆ ಎಷ್ಟು ಬಿಟ್ ಹೊರುತ್ತದೆ; ವಿಳಂಬ (ಲೇಟೆನ್ಸಿ) ಎಂದರೆ ಒಂದು ಬಿಟ್ ತಲುಪಲು ಬೇಕಾದ ಸಮಯ. ವೇಗದ ಡೌನ್‌ಲೋಡ್‌ಗೆ ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್, ಸುಗಮ ಆನ್‌ಲೈನ್ ಆಟಕ್ಕೆ ಕಡಿಮೆ ವಿಳಂಬ ಬೇಕು.",
  "q1":"ಫಲಕದಲ್ಲಿ: {S} MB ಕಡತವನ್ನು {B} Mb/s ಸಂಪರ್ಕದಲ್ಲಿ ಕಳಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು ಸಮಯ ಬೇಕು, ಸುಮಾರು ಎಷ್ಟು 1500-ಬೈಟ್ ಪ್ಯಾಕೆಟ್ ಬೇಕು?",
  "s1a":"ಬೈಟ್‌ಗಳನ್ನು ಬಿಟ್‌ಗಳಾಗಿ ಬದಲಿಸಿ: {S} MB × 8 = {b} Mb",
  "s1c":"ಪ್ಯಾಕೆಟ್‌ಗಳು = {S} MB ÷ 1500 ಬೈಟ್ ≈ {n}",
  "a1":"ಸುಮಾರು {t} s; ಸುಮಾರು {n} ಪ್ಯಾಕೆಟ್‌ಗಳು",
  "q2":"{k} MB ಕಡತವನ್ನು ಪ್ರತಿಯೊಂದೂ 1500 ಬೈಟ್ ದತ್ತಾಂಶ ಹೊರುವ ಪ್ಯಾಕೆಟ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಲಾಗುತ್ತದೆ. ಎಷ್ಟು ಪ್ಯಾಕೆಟ್‌ಗಳು?",
  "a2":"{n} ಪ್ಯಾಕೆಟ್‌ಗಳು",
  "q3":"ಒಂದು ಶಾಲೆ {n} ಕಂಪ್ಯೂಟರ್‌ಗಳನ್ನು ಜೋಡಿಸುತ್ತದೆ. ನಕ್ಷತ್ರ ಜಾಲ ಪ್ರತಿಯೊಂದನ್ನೂ ಒಂದು ಕೇಂದ್ರ ಸ್ವಿಚ್‌ಗೆ ಜೋಡಿಸುತ್ತದೆ; ಪೂರ್ಣ ಬಲೆ ಪ್ರತಿ ಜೋಡಿಯನ್ನೂ ಜೋಡಿಸುತ್ತದೆ. ಪ್ರತಿಯೊಂದಕ್ಕೆ ಎಷ್ಟು ಕೊಂಡಿಗಳು?",
  "s3a":"ನಕ್ಷತ್ರ: ಪ್ರತಿ ಕಂಪ್ಯೂಟರ್‌ನಿಂದ ಕೇಂದ್ರಕ್ಕೆ ಒಂದು ಕೊಂಡಿ = ಸ್ವಿಚ್ ಬೇರೆಯಿದ್ದರೆ {n} ಕೊಂಡಿಗಳು (ಒಂದು ಕಂಪ್ಯೂಟರೇ ಕೇಂದ್ರವಾದರೆ {s}). ಬಲೆ: ಪ್ರತಿ ಜೋಡಿ:",
  "a3":"ನಕ್ಷತ್ರ: {n} ಕೊಂಡಿಗಳು (ಕೇಂದ್ರದಲ್ಲಿ ಸ್ವಿಚ್); ಬಲೆ: {m} ಕೊಂಡಿಗಳು",
  "q4":"{S} MB ಆಟದ ನವೀಕರಣ {a} Mb/s ಅಥವಾ {b} Mb/s ನಲ್ಲಿ ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತದೆ. ವೇಗದ ಸಂಪರ್ಕ ಎಷ್ಟು ಸೆಕೆಂಡು ಉಳಿಸುತ್ತದೆ?",
  "a4":"{d} s ಉಳಿತಾಯ",
  "q5":"ಆಪ್ಟಿಕಲ್ ಫೈಬರ್‌ನಲ್ಲಿ ಸಂಕೇತ ಸೆಕೆಂಡಿಗೆ ಸುಮಾರು 200 000 km ಚಲಿಸುತ್ತದೆ. ಸರ್ವರ್ {d} km ದೂರದಲ್ಲಿದೆ. ಸಂದೇಶ ಹೋಗಿ ಬರಲು ಎಷ್ಟು ಸಮಯ?",
  "s5a":"ಹೋಗಿ ಬರುವುದು = {d} km",
  "a5":"ಸುಮಾರು {ms} ms (ರೌಟರ್‌ಗಳ ಒಳಗಿನ ಸಮಯ ಹೆಚ್ಚುವರಿ)",
  "q6":"ಒಂದು ಸಂದೇಶದ ನಾಲ್ಕು ಪ್ಯಾಕೆಟ್‌ಗಳು {o} ಕ್ರಮದಲ್ಲಿ ಬಂದವು. ಸ್ವೀಕರಿಸುವವರು ಸಂದೇಶವನ್ನು ಹೇಗೆ ಮತ್ತೆ ರಚಿಸುತ್ತಾರೆ?",
  "s6a":"ಪ್ರತಿ ಪ್ಯಾಕೆಟ್‌ನಲ್ಲಿ ಕ್ರಮ ಸಂಖ್ಯೆ ಇದೆ (ಟಿಸಿಪಿ); ಸಂಖ್ಯೆಯ ಪ್ರಕಾರ ಜೋಡಿಸಿ:",
  "a6":"ಸಂಖ್ಯೆಗಳಿಂದ 1, 2, 3, 4 ಕ್ರಮದಲ್ಲಿ ಇಡಿ; ಕಾಣೆಯಾದ ಪ್ಯಾಕೆಟ್ ಮತ್ತೆ ಕೇಳಿ",
  "c.you":"ನೀವು","c.friend":"ಸ್ನೇಹಿತ","c.r":"ರೌಟರ್","c.dns":"ವಿಳಾಸ ಪುಸ್ತಕ (ಡಿಎನ್‌ಎಸ್)","c.server":"ಸರ್ವರ್","c.class":"ತರಗತಿ","c.broken":"ಕೊಂಡಿ ಮುರಿದಿದೆ",
  "c.arrived":"ಈ ಕ್ರಮದಲ್ಲಿ ಬಂದವು:","c.order":"ಕ್ರಮದಲ್ಲಿ ಜೋಡಿಸಲಾಗಿದೆ ✔","c.packets":"ಪ್ಯಾಕೆಟ್‌ಗಳು ≈ {n}","c.dl":"ಸ್ವೀಕರಿಸಿದ್ದು",
  "c.p1":"ಫೋಟೋವನ್ನು ಪ್ಯಾಕೆಟ್‌ಗಳಾಗಿ ಕತ್ತರಿಸಿ","c.p2":"ವಿಳಾಸ, ಸಂಖ್ಯೆ ಸೇರಿಸಿ","c.p3":"ರೌಟರ್‌ಗಳು ಮುಂದೆ ಕಳಿಸುತ್ತವೆ","c.p4":"ಕ್ರಮದಲ್ಲಿ ಮತ್ತೆ ಜೋಡಿಸಿ",
  "c.v1":"ಸರ್ವರ್ ಪ್ಯಾಕೆಟ್ ಕಳಿಸುತ್ತದೆ","c.v2":"ಬರುತ್ತಿರುವಾಗಲೇ ನಡೆಸಿ","c.v3":"ಬಿಟ್ ದರ < ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್","c.v4":"ಇಲ್ಲದಿದ್ದರೆ: ಲೋಡ್ ಆಗುತ್ತಿದೆ…",
  "c.r1":"ಒಂದು ಕೊಂಡಿ ಮುರಿಯುತ್ತದೆ","c.r2":"ರೌಟರ್‌ಗಳು ಗಮನಿಸುತ್ತವೆ","c.r3":"ಬೇರೆ ದಾರಿ ಆರಿಸುತ್ತವೆ","c.r4":"ಪ್ಯಾಕೆಟ್‌ಗಳು ತಲುಪುತ್ತವೆ",
  "c.w1":"ಹೆಸರು → ಡಿಎನ್‌ಎಸ್ → ಐಪಿ ವಿಳಾಸ","c.w2":"ಸರ್ವರ್‌ಗೆ ಎಚ್‌ಟಿಟಿಪಿ ವಿನಂತಿ","c.w3":"ಸರ್ವರ್ ಪ್ಯಾಕೆಟ್‌ಗಳಲ್ಲಿ ಉತ್ತರ","c.w4":"ಬ್ರೌಸರ್ ಪುಟ ತೋರಿಸುತ್ತದೆ",
  "ex.lag":"⏱️ ಶಾಲಾ ವೈ-ಫೈನಲ್ಲಿ ತಡ: ವಿಳಂಬ ಮತ್ತು ಹೊರೆ",
  "lg.load":"ಜಾಲದ ಹೊರೆ",
  "lg.share":"ಪ್ರತಿ ಬಳಕೆದಾರನ ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್",
  "lg.delay":"ಸರತಿಯಲ್ಲಿ ಕಾಯುವಿಕೆ",
  "lg.jam":"ದಟ್ಟಣೆ",
  "lg.router":"ಶಾಲಾ ರೂಟರ್",
  "lg.users":"30 ಬಳಕೆದಾರರು, ತಲಾ 2 Mb/s ಬೇಕು",
  "lg.formula":"ಸಮಯ = ವಿಳಂಬ + ಗಾತ್ರ ÷ (ಪ್ರತಿ ಬಳಕೆದಾರನ ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್)",
  "lg.tip":"ಒಂದೇ ಕೊಂಡಿಯಲ್ಲಿ ಹೆಚ್ಚು ಜನ → ಉದ್ದ ಸರತಿ",
  "t1.lag":"30 ವಿದ್ಯಾರ್ಥಿಗಳು {B} Mb/s ಕೊಂಡಿ ಹಂಚುತ್ತಾರೆ: ಹೊರೆ {l} %, ಆದ್ದರಿಂದ ತಲಾ ಸುಮಾರು {s} Mb/s. {S} MB ಕಡತಕ್ಕೆ {t} s, ಪ್ಯಾಕೆಟ್‌ಗಳು ರೂಟರ್ ಸರತಿಯಲ್ಲಿ {q} ಕಾಯುತ್ತವೆ.",
  "t2.lag":"ವಿಳಂಬ ಎಂದರೆ ದತ್ತಾಂಶ ಬರಲು ಶುರುವಾಗುವ ಮುನ್ನಿನ ತಡ; ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ಅದು ಎಷ್ಟು ವೇಗವಾಗಿ ಹರಿಯುತ್ತದೆ ಎಂಬುದು. ಹೊರೆ 100 % ಹತ್ತಿರವಾದರೆ ಸರತಿ ಬೆಳೆದು ತಡ ತುಂಬಾ ಏರುತ್ತದೆ, ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ದೊಡ್ಡದಾಗಿ ಕಂಡರೂ.",
  "t2.jam":"ಬೇಡಿಕೆ ಕೊಂಡಿಯ ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್‌ಗೆ ಸಮ ಅಥವಾ ಹೆಚ್ಚು: ಜಾಲದಲ್ಲಿ ದಟ್ಟಣೆ. ಪ್ಯಾಕೆಟ್‌ಗಳು ಸರತಿಯಲ್ಲಿ ನಿಲ್ಲುತ್ತವೆ, ಕೆಲವು ಕಳೆದು ಮತ್ತೆ ಕಳುಹಿಸಲ್ಪಡುತ್ತವೆ, ಎಲ್ಲವೂ ನಿಧಾನ.",
  "t3.lag":"ಕೇಳು: ಡೌನ್‌ಲೋಡ್ ಸರಿಯಿದ್ದರೂ ಹೆಚ್ಚು ವಿಳಂಬದಲ್ಲಿ ವೀಡಿಯೊ ಕರೆ ಏಕೆ ಕೆಟ್ಟದು? (ಪ್ರತಿ ಮಾತೂ ತಡಕ್ಕಾಗಿ ಕಾಯುತ್ತದೆ.)",
  "t4.lag":"ಜಾಲದ ಸಾಧನೆ ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್, ವಿಳಂಬ, ಹೊರೆ, ರಚನೆಯನ್ನು ಅವಲಂಬಿಸುತ್ತದೆ: ನೇರ ದಾರಿ ಅಥವಾ ಎರಡನೇ ಕೊಂಡಿ ತಡ ಕಡಿಮೆ ಮಾಡಿ ಹೊರೆ ಹಂಚುತ್ತದೆ.",
  "q1.lag":"ಫಲಕದಲ್ಲಿ: 30 ಬಳಕೆದಾರರು {B} Mb/s ಕೊಂಡಿ ಹಂಚುತ್ತಾರೆ, ವಿಳಂಬ 40 ms. ಒಬ್ಬರಿಗೆ {S} MB ಡೌನ್‌ಲೋಡ್‌ಗೆ ಎಷ್ಟು ಸಮಯ?",
  "s1.lag":"ಜಾಲದ ಹೊರೆ {l} %",
  "q2.lag":"{B} Mb/s ಕೊಂಡಿಯಲ್ಲಿ 30 ಜನ ತಲಾ 2 Mb/s ಕೇಳುತ್ತಿದ್ದಾರೆ. ಹೊರೆ ಎಷ್ಟು, ದಟ್ಟಣೆಯೇ?",
  "a2.jam":"ಹೊರೆ {l} %: ದಟ್ಟಣೆ",
  "a2.ok":"ಹೊರೆ {l} %: ದಟ್ಟಣೆ ಇಲ್ಲ",
  "q3.lag":"ಮಧ್ಯಾಹ್ನದ ಊಟದ ವೇಳೆ ಶಾಲೆ ತಡ ಕಡಿಮೆ ಮಾಡುವ ಎರಡು ದಾರಿ ಹೇಳು.",
  "s3.lag":"ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ಹೆಚ್ಚಿಸು ಅಥವಾ ಹೊರೆ ಇಳಿಸು",
  "s3b.lag":"ಅಥವಾ ದಾರಿ ಚಿಕ್ಕದಾಗಿಸು (ಕಡಿಮೆ ವಿಳಂಬ)",
  "a3.lag":"ವೇಗದ ಕೊಂಡಿ, ದೊಡ್ಡ ಡೌನ್‌ಲೋಡ್‌ಗೆ ಮಿತಿ, ಅಥವಾ ಹತ್ತಿರದ ಸರ್ವರ್"
 }
},
kw:{
  en:{law:["internet","network","data packet","packets of data","router","routing","bandwidth","protocol","tcp","ip address","http","latency","mbps","mb/s"],
    ex:{lag:["latency", "lag", "network load", "congestion", "school wi-fi"],photo:["send a photo","sending a","photo to a friend"],video:["streaming","stream a","video lesson","video call"],route:["router fails","broken link","another path","topology","mesh network","star network"],web:["website","web page","dns","http request","browser"]},
    net:["internet","network","router","packet","bandwidth","protocol","mbps","dns","ip address"],
    param:{S:["file"],B:["bandwidth"]}},
  es:{law:["internet","red de computadoras","paquete de datos","paquetes de datos","router","enrutamiento","ancho de banda","protocolo","dirección ip"],
    ex:{lag:["latencia", "congestión", "wi-fi escolar", "retraso"],photo:["enviar una foto","foto a un amigo"],video:["transmitir","video para la clase","videollamada"],route:["otro camino","enlace roto","topología","malla"],web:["página web","sitio web","navegador","petición http"]},
    net:["internet","router","ancho de banda","paquetes","protocolo"],
    param:{S:["archivo"],B:["ancho de banda"]}},
  hi:{law:["इंटरनेट","नेटवर्क","डेटा पैकेट","राउटर","बैंडविड्थ","प्रोटोकॉल","आईपी पता"],
    ex:{lag:["विलंब", "नेटवर्क भार", "जाम", "स्कूल वाई-फ़ाई"],photo:["फ़ोटो भेज","फोटो भेज","दोस्त को"],video:["वीडियो पाठ","स्ट्रीमिंग"],route:["दूसरा रास्ता","राउटर खराब","कड़ी टूटी"],web:["वेबसाइट","वेब पेज","ब्राउज़र"]},
    net:["इंटरनेट","नेटवर्क","राउटर","डेटा पैकेट","बैंडविड्थ"],
    param:{S:["फ़ाइल"],B:["बैंडविड्थ"]}},
  te:{law:["ఇంటర్నెట్","నెట్‌వర్క్","ప్యాకెట్","రౌటర్","బ్యాండ్‌విడ్త్","ప్రోటోకాల్"],
    ex:{lag:["జాప్యం", "నెట్‌వర్క్ భారం", "రద్దీ", "పాఠశాల వై-ఫై"],photo:["ఫోటో పంప","స్నేహితుడికి"],video:["వీడియో పాఠం","స్ట్రీమింగ్"],route:["మరో దారి","లింక్ తెగ","రౌటర్ పాడై"],web:["వెబ్‌సైట్","వెబ్ పేజీ","బ్రౌజర్"]},
    net:["ఇంటర్నెట్","నెట్‌వర్క్","రౌటర్","ప్యాకెట్"],
    param:{S:["ఫైల్"],B:["బ్యాండ్‌విడ్త్"]}},
  ta:{law:["இணையம்","இணைய","வலையமைப்பு","தரவுப் பொதி","திசைவி","அலைக்கற்றை","நெறிமுறை"],
    ex:{lag:["காலதாமதம்", "வலையமைப்புச் சுமை", "நெரிசல்", "பள்ளி வைஃபை"],photo:["புகைப்படம் அனுப்","நண்பருக்கு"],video:["காணொளிப் பாடம்","ஒளிபரப்பு"],route:["வேறு வழி","திசைவி பழுது","இணைப்பு உடை"],web:["வலைப்பக்கம்","இணையதளம்","உலாவி"]},
    net:["இணைய","வலையமைப்பு","திசைவி","பொதி"],
    param:{S:["கோப்பு"],B:["அலைக்கற்றை"]}},
  kn:{law:["ಇಂಟರ್ನೆಟ್","ಅಂತರ್ಜಾಲ","ಪ್ಯಾಕೆಟ್","ರೌಟರ್","ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್","ಶಿಷ್ಟಾಚಾರ"],
    ex:{lag:["ವಿಳಂಬ", "ಜಾಲದ ಹೊರೆ", "ದಟ್ಟಣೆ", "ಶಾಲಾ ವೈ-ಫೈ"],photo:["ಫೋಟೋ ಕಳಿಸ","ಸ್ನೇಹಿತನಿಗೆ"],video:["ವೀಡಿಯೊ ಪಾಠ","ಪ್ರಸಾರ"],route:["ಬೇರೆ ದಾರಿ","ಕೊಂಡಿ ಮುರಿ","ರೌಟರ್ ಕೆಟ್ಟ"],web:["ಜಾಲತಾಣ","ವೆಬ್ ಪುಟ","ಬ್ರೌಸರ್"]},
    net:["ಇಂಟರ್ನೆಟ್","ಅಂತರ್ಜಾಲ","ರೌಟರ್","ಪ್ಯಾಕೆಟ್"],
    param:{S:["ಕಡತ"],B:["ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್"]}}
}
});
})(window.TB);
